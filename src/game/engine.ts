// Pure game-logic helpers shared by the action hooks and App.
// Moved out of App.tsx unchanged.

import { rollSlipForCrafting } from "./trails";
import { syncCollection } from "./collectionLog";
import { HALL_MEMORIES } from "../data/hallMemories";
import { hallStageEntry, hallStageOf, queueHallMoment } from "./hallStages";
import { BUILDINGS, CROPS, PILLS, calculateEconomyRates, computeRomanceStage } from "../data/gameData";
import { admitGateVisitors } from "../data/companionsRoster";
import { FORGE_RECIPES, GATHERING_NODES, SCROLL_RECIPES, createGearInstance, getIdleSkillLevel, rollGearRarity } from "../data/craftingData";
import { SPECIALTY_BY_KEY, effectsText } from "../data/regionSpecialties";
import { REALM_OUTPOSTS, getLocationDisplayName } from "../data/worldData";
import { CropKey, DailyQuest, GameState, GearRarity, QuestActionType, ResourceKey } from "../types/game";
import { RewardBurstKind, captureRewardOrigin, emitRewardBurst, noteIncomingReward } from "../components/RewardFlyOverlay";
import { GARDEN_TUNING, emptyPlot, harvestPlot, plotOpen } from "../data/garden";
import { mandateStatus, tendGardenMandate } from "./gardenMandate";
import { LIBRARY_STUDIES, TRAINING_DRILLS } from "../data/sectBuildings";
import { TimedJob, jobUnitsDue } from "../data/timedActions";
import { outgrownXpMult, paceXpMult } from "../data/skills/xp";
import { addSkillXp, afterClassicCraftUnit, craftFailChance, finishLifeCraftUnit, gainFarmingHarvest, holdRates, stepLifeSkills } from "./skillsEngine";
import { collectLifeBonuses } from "../data/skills/bonuses";
import { getMeditationSpot } from "../data/skills/inner";
import { effectiveComprehension } from "../data/cultivation/bonuses";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";

export const DAILY_GIFT_LIMIT = 2;

export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Adds cultivation time to the active technique's mastery counter. */
export function addTechniqueMastery(prev: GameState, seconds: number): Record<string, number> {
  const id = prev.activeTechniqueId;
  const cur = prev.techniqueMastery ?? {};
  // Some meditation spots speed up technique mastery.
  const spotMult = prev.lifeSkills ? getMeditationSpot(prev.lifeSkills.meditationSpot).masteryMult ?? 1 : 1;
  // Phase 8: Comprehension speeds up technique mastery (+1% per point).
  const mult = spotMult * (1 + effectiveComprehension(prev) * CULTIVATION_TUNING.comprehensionMasteryPerPoint);
  return { ...cur, [id]: (cur[id] ?? 0) + seconds * mult };
}

/** Game time the 1 s tick covers (App.tsx): the real time since the last tick, not a flat second. A late tick (a busy
 *  frame, a scene loading) or a glance away under 20 s used to lose the difference, and the work bars, which read
 *  progress + (now - lastTickAt), jumped back. A clock set back keeps the old second; 20 s or more is a catch-up. */
export function tickStepMs(lastTickAt: number, now: number): number {
  return now >= lastTickAt ? now - lastTickAt : 1000;
}

export function clampStat(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, val));
}

export function appendLog(logs: string[], day: number, msg: string): string[] {
  const next = [`Day ${day}: ${msg}`, ...logs];
  return next.slice(0, 30);
}

export function advanceQuestProgress(
  quests: DailyQuest[],
  action: QuestActionType,
  amount = 1
): DailyQuest[] {
  return quests.map((q) => {
    if (q.action !== action || q.claimed) return q;
    return {
      ...q,
      progress: Math.min(q.target, q.progress + amount),
    };
  });
}

export function addDiscoveries(prevIds: string[], keys: string[]): string[] {
  const next = new Set(prevIds);
  let changed = false;
  keys.forEach((k) => {
    if (!next.has(k)) {
      next.add(k);
      changed = true;
    }
  });
  return changed ? Array.from(next) : prevIds;
}

export function stepGatheringAndStewards(
  prev: GameState,
  elapsedMs: number,
  runStewardPulse: boolean
): GameState {
  const rates = calculateEconomyRates(prev);
  let nextResources = prev.resources;
  let nextSkillXp = prev.skillXp;
  let nextActiveTask = prev.activeTask;
  let nextDiscovered = prev.discoveredIds;
  let nextPlots = prev.plots;
  let nextSeeds = prev.seeds;
  let nextHerbs = prev.herbs;
  let nextStones = prev.stones;
  let nextDailyQuests = prev.dailyQuests;
  let nextCounters = prev.counters;
  let nextLog = prev.log;

  // Garden Steward harvests train Farming (at the steward's share); applied to the result below.
  const stewardHarvests: { crop: CropKey; grade?: string }[] = [];
  // The garden mandate (S-rank Herb Terrace master): harvests and replants from her seed list, online on the
  // pulse and over the time away (elapsedMs is the capped gap then). It replaces the steward's garden round.
  const mandateOn = Boolean(prev.gardenMandate?.seeds.length) && mandateStatus(prev).ok;
  // A Garden Steward keeps the terraces over the time away too, the same way with your chosen seed (week review,
  // Dec 2026: the garden stood still offline, so Farming and the cauldron starved most of the day).
  const stewardAway = !mandateOn && !runStewardPulse && elapsedMs > 10_000 && Boolean(prev.stewards?.garden) && Boolean(CROPS[prev.selectedSeed]);
  if ((mandateOn && (runStewardPulse || elapsedMs > 10_000)) || stewardAway) {
    const now = Date.now();
    const terrace = prev.buildings.herb_terrace ?? 0;
    const doubleChance = Math.min(0.95, 0.25 + terrace * 0.12 + rates.skillBonuses.doubleHarvestBonus);
    const tended = stewardAway ? { ...prev, gardenMandate: { seeds: [prev.selectedSeed] } } : prev;
    const r = tendGardenMandate(tended, now, now - elapsedMs, rates.growTimeMult, doubleChance);
    if (r) {
      nextPlots = r.plots;
      nextHerbs = r.herbs;
      nextSeeds = r.seeds;
      nextStones = r.stones;
      stewardHarvests.push(...r.harvests);
      if (r.plotsHarvested > 0) {
        nextCounters = { ...nextCounters, harvested: (nextCounters?.harvested ?? 0) + r.plotsHarvested };
        nextDailyQuests = advanceQuestProgress(nextDailyQuests, "harvest", r.plotsHarvested);
      }
    }
  }
  if (runStewardPulse) {
    const now = Date.now();
    const stewardBonus = rates.skillBonuses.stewardBonusRank ?? 0;

    // Garden Steward: auto-harvest ripe plots & auto-replant/water
    if (prev.stewards?.garden && !mandateOn) {
      let harvestedAny = 0;
      let harvestedPlots = 0;
      const updatedHerbs = { ...nextHerbs };
      const updatedSeeds = { ...nextSeeds };
      const herbTerraceLvl = prev.buildings.herb_terrace ?? 0;
      const doubleChance = Math.min(
        0.95,
        0.25 + herbTerraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus
      );

      nextPlots = prev.plots.map((p, index) => {
        const soil = p.level ?? 0;
        const open = plotOpen(index, herbTerraceLvl);
        if (p.crop && now >= p.endTime) {
          const res = harvestPlot(p, herbTerraceLvl, doubleChance);
          if (res) {
            stewardHarvests.push({ crop: res.crop, grade: res.grade });
            updatedHerbs[res.crop] = (updatedHerbs[res.crop] ?? 0) + res.herbs;
            updatedSeeds[res.crop] = (updatedSeeds[res.crop] ?? 0) + res.seedBack;
            harvestedAny += res.herbs;
            harvestedPlots += 1;
          }
          // Replant selected seed if available
          const seedKey = prev.selectedSeed;
          if (open && (updatedSeeds[seedKey] ?? 0) > 0) {
            updatedSeeds[seedKey] -= 1;
            const growDur = Math.round(CROPS[seedKey].time * rates.growTimeMult * 0.7);
            return { crop: seedKey, endTime: now + growDur, watered: true, care: GARDEN_TUNING.stewardCare, level: soil };
          }
          return emptyPlot(p);
        }
        if (p.crop && !p.watered) {
          const remaining = Math.max(1000, p.endTime - now);
          return { ...p, watered: true, care: GARDEN_TUNING.stewardCare, endTime: now + Math.round(remaining * 0.7) };
        }
        if (open && !p.crop && (updatedSeeds[prev.selectedSeed] ?? 0) > 0) {
          const seedKey = prev.selectedSeed;
          updatedSeeds[seedKey] -= 1;
          const growDur = Math.round(CROPS[seedKey].time * rates.growTimeMult * 0.7);
          return { crop: seedKey, endTime: now + growDur, watered: true, care: GARDEN_TUNING.stewardCare, level: soil };
        }
        return p;
      });
      if (harvestedAny > 0) {
        nextHerbs = updatedHerbs;
        nextSeeds = updatedSeeds;
        nextCounters = {
          ...nextCounters,
          harvested: (nextCounters?.harvested ?? 0) + harvestedPlots,
        };
        nextDailyQuests = advanceQuestProgress(nextDailyQuests, "harvest", harvestedPlots);
        nextLog = appendLog(
          nextLog,
          prev.day,
          `Garden Steward tended terraces and stored +${harvestedAny} Spirit Herbs.`
        );
      } else {
        nextSeeds = updatedSeeds;
      }
      if (stewardBonus > 0) {
        nextStones += stewardBonus * 2;
      }
    }

  }

  // Phase 6: Completed Realm Outpost Idle Gathering (progresses online & offline)
  let nextOutposts = prev.realmOutposts ?? {};
  const activeOutpostEntries = Object.entries(nextOutposts).filter(
    ([rid, p]) => p?.active && Boolean(REALM_OUTPOSTS[rid])
  );
  if (activeOutpostEntries.length > 0) {
    nextOutposts = { ...nextOutposts };
    for (const [realmId, prog] of activeOutpostEntries) {
      const outpost = REALM_OUTPOSTS[realmId];
      if (!outpost) continue;
      const isDestroyed = prev.realmStatus?.[realmId] === "destroyed";
      const cycleMs = Math.round(
        outpost.gatherCycleSec * 1000 * (isDestroyed ? 1.8 : 1)
      );
      const totalMs = (prog.progressMs ?? 0) + elapsedMs;
      // Every cycle of the time away counts (the time away is already capped at the offline window): a cap of 300
      // cycles kept one hour of twelve and dropped the rest (save review, Dec 2026).
      const completedCycles = Math.floor(totalMs / cycleMs);
      const remMs = totalMs - completedCycles * cycleMs;

      if (completedCycles > 0) {
        if (nextResources === prev.resources) nextResources = { ...nextResources };
        const pKey = outpost.primaryDrop.key;
        nextResources[pKey] =
          (nextResources[pKey] ?? 0) + outpost.primaryDrop.qty * completedCycles;
        const foundKeys = [`res:${pKey}`];

        if (outpost.secondaryDrop) {
          let secEarned = 0;
          if (completedCycles <= 200) {
            for (let i = 0; i < completedCycles; i += 1) {
              if (Math.random() < outpost.secondaryDrop.chance) secEarned += outpost.secondaryDrop.qty;
            }
          } else {
            // A long time away: the expected share, its fraction rolled.
            const expected = completedCycles * outpost.secondaryDrop.chance;
            secEarned = (Math.floor(expected) + (Math.random() < expected % 1 ? 1 : 0)) * outpost.secondaryDrop.qty;
          }
          if (secEarned > 0) {
            if (outpost.secondaryDrop.kind === "herb") {
              if (nextHerbs === prev.herbs) nextHerbs = { ...nextHerbs };
              const hKey = outpost.secondaryDrop.key as CropKey;
              nextHerbs[hKey] = (nextHerbs[hKey] ?? 0) + secEarned;
            } else {
              const rKey = outpost.secondaryDrop.key as ResourceKey;
              nextResources[rKey] = (nextResources[rKey] ?? 0) + secEarned;
              foundKeys.push(`res:${rKey}`);
            }
          }
        }
        nextDiscovered = addDiscoveries(nextDiscovered, foundKeys);
      }

      nextOutposts[realmId] = {
        active: true,
        progressMs: remMs,
        totalCycles: (prog.totalCycles ?? 0) + completedCycles,
      };
    }
  }

  const merged: GameState = {
    ...prev,
    stones: nextStones,
    resources: nextResources,
    skillXp: nextSkillXp,
    activeTask: nextActiveTask,
    discoveredIds: nextDiscovered,
    plots: nextPlots,
    seeds: nextSeeds,
    herbs: nextHerbs,
    dailyQuests: nextDailyQuests,
    counters: nextCounters,
    realmOutposts: nextOutposts,
    log: nextLog,
  };
  // Phase 7: your gathering action, overseers, meditation, blessings and buffs.
  // Gear that fills a Collection Log slot counts as soon as it is in the bag (game/collectionLog.ts).
  return syncCollection(stepLifeSkills(gainFarmingHarvest(merged, stewardHarvests, true), elapsedMs));
}

/** Visitors trickle in to the Mountain Gate one at a time (see GATE_TUNING). */
export function stepGateVisitors(prev: GameState, now: number): GameState {
  const next = admitGateVisitors(prev, now);
  if (next === prev) return prev;
  const newId = Object.keys(next.gateArrivals ?? {}).find((id) => !(prev.gateArrivals ?? {})[id]);
  const comp = newId ? prev.companions.find((c) => c.id === newId) : undefined;
  return comp ? { ...next, log: appendLog(next.log, next.day, `${comp.name} has arrived at the Mountain Gate.`) } : next;
}

export function stepTravel(prev: GameState, now: number): GameState {
  if (!prev.activeTravel || prev.activeTravel.endsAt > now) return prev;
  const destId = prev.activeTravel.targetId;
  const destName = getLocationDisplayName(destId);
  return {
    ...prev,
    currentLocationId: destId,
    activeTravel: null,
    log: appendLog(prev.log, prev.day, `Arrived at ${destName}.`),
  };
}

// ---------------------------------------------------------------------------
// Timed actions: results are applied when a job's timer runs out (also offline).
// ---------------------------------------------------------------------------
/** Rates for a batch being finished in one go (completeFinishedJobs): computed once per job, not once per unit, so a
 *  big order caught up after time away doesn't stall (a 3,000-pill catch-up took 0.2 s). */
let batchRates: ReturnType<typeof calculateEconomyRates> | null = null;

export function finishJob(prev: GameState, job: TimedJob): GameState {
  // A unit can fail (burnt, spoiled, smudged) while the recipe is new to you: its materials are gone and it teaches
  // nothing (data/skills/failure.ts). Counted, so the station and the loot feed can show it.
  if (Math.random() < craftFailChance(prev, job.station, job.targetId, Boolean(job.focused))) {
    return { ...prev, counters: { ...prev.counters, failedCrafts: (prev.counters?.failedCrafts ?? 0) + 1 } };
  }
  const focusNote = job.focused ? " (Focused)" : "";
  // Phase 7 crafts (cooking, tempering, tools).
  const life = finishLifeCraftUnit(prev, job);
  if (life) return life;
  const classic = finishClassicJob(prev, job, focusNote);
  return classic === prev ? prev : afterClassicCraftUnit(classic, job);
}

function finishClassicJob(prev: GameState, job: TimedJob, focusNote: string): GameState {
  if (job.station === "alchemy") {
    const def = PILLS.find((p) => p.key === job.targetId);
    if (!def) return prev;
    const type = def.key;
    const rates = batchRates ?? calculateEconomyRates(prev);
    const bonusYield = Math.random() < rates.skillBonuses.bonusPillChance ? 1 : 0;
    const count = 1 + bonusYield;
    return {
      ...prev,
      pills: { ...prev.pills, [type]: (prev.pills[type] ?? 0) + count },
      counters: { ...prev.counters, brewed: (prev.counters?.brewed ?? 0) + 1 },
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "brew", 1),
      discoveredIds: addDiscoveries(prev.discoveredIds, [`pill:${type}`]),
      log: appendLog(
        prev.log,
        prev.day,
        bonusYield > 0
          ? `Masterwork alchemy! Refined 2x ${def.name}${focusNote}.`
          : `Refined ${def.name}${focusNote}.`
      ),
    };
  }
  if (job.station === "forge") {
    const recipe = FORGE_RECIPES.find((r) => r.id === job.targetId);
    if (!recipe) return prev;
    const rates = batchRates ?? calculateEconomyRates(prev);
    const forgeLvl = prev.buildings.artifact_forge ?? 0;
    const skillLvl = getIdleSkillLevel(prev.skillXp.forging ?? 0);
    const rarity = rollGearRarity(
      forgeLvl,
      skillLvl,
      Boolean(prev.stewards.workshop),
      rates.skillBonuses.rareForgeBonus
    );
    const item = createGearInstance(recipe, rarity);
    // Through addSkillXp with the pace curve, like every craft (it skipped both, and the level rewards with them).
    const forgeLv = getIdleSkillLevel(prev.skillXp.forging ?? 0);
    const forgeXp = Math.round(recipe.xp * rates.skillBonuses.skillXpMult * outgrownXpMult(forgeLv, recipe.reqSkillLevel) * paceXpMult("forging", forgeLv));
    return addSkillXp({
      ...prev,
      inventoryGear: [item, ...prev.inventoryGear],
      counters: { ...prev.counters, forged: (prev.counters?.forged ?? 0) + 1 },
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "forge", 1),
      discoveredIds: addDiscoveries(prev.discoveredIds, [`recipe:${recipe.id}`]),
      log: appendLog(
        prev.log,
        prev.day,
        item.masterLore
          ? `A masterwork: forged “${item.name}” (${item.baseName}, Immortal, +${item.stats.power} Power)${focusNote}!`
          : `Forged [${item.rarity}] ${item.name} (+${item.stats.power} Power)${focusNote}!`
      ),
      // A masterwork is shown as a moment of its own (MomentDialog).
      ...(item.masterLore && !prev.pendingMoment ? { pendingMoment: { kind: "masterwork" as const, gearUid: item.uid } } : {}),
    }, "forging", forgeXp);
  }
  if (job.station === "scribe") {
    const recipe = SCROLL_RECIPES.find((r) => r.key === job.targetId);
    if (!recipe) return prev;
    const key = recipe.key;
    const rates = batchRates ?? calculateEconomyRates(prev);
    // Workshop level: chance to get this talisman's materials back.
    const saveMats = Math.random() < (prev.buildings.talisman_pavilion ?? 0) * 0.05;
    const resources = { ...prev.resources };
    if (saveMats) {
      for (const [k, v] of Object.entries(recipe.materials) as [ResourceKey, number][]) {
        resources[k] = (resources[k] ?? 0) + v;
      }
    }
    // A regional specialty written for the first time keeps its permanent bonus.
    const spec = SPECIALTY_BY_KEY.get(key);
    const firstSpecialty = Boolean(spec) && !(prev.specialtiesMade ?? []).includes(key);
    const scribeLv = getIdleSkillLevel(prev.skillXp.scribing ?? 0);
    const scribeXp = Math.round(recipe.xp * rates.skillBonuses.skillXpMult * outgrownXpMult(scribeLv, recipe.reqSkillLevel) * paceXpMult("scribing", scribeLv));
    return addSkillXp({
      ...prev,
      resources,
      ...(firstSpecialty ? { specialtiesMade: [...(prev.specialtiesMade ?? []), key] } : null),
      scrolls: { ...prev.scrolls, [key]: (prev.scrolls[key] ?? 0) + 1 },
      counters: { ...prev.counters, scribed: (prev.counters?.scribed ?? 0) + 1 },
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "scribe", 1),
      discoveredIds: addDiscoveries(prev.discoveredIds, [`scroll:${key}`]),
      log: appendLog(
        prev.log,
        prev.day,
        `Scribed ${recipe.name}${focusNote}${saveMats ? " (materials preserved!)" : ""}.` +
          (firstSpecialty && spec ? ` The first of its kind: ${effectsText(spec.permanent)} for good.` : "")
      ),
    }, "scribing", scribeXp);
  }
  if (job.station === "library") {
    const def = LIBRARY_STUDIES.find((d) => d.id === job.targetId);
    if (!def) return prev;
    const rates = batchRates ?? calculateEconomyRates(prev);
    const r = def.reward;
    const techId = prev.activeTechniqueId;
    const parts: string[] = [];
    if (r.insight) parts.push(`+${r.insight} Dao Insight`);
    if (r.masterySec) parts.push(`+${Math.round(r.masterySec / 60)} min mastery`);
    if (r.skillXp) parts.push(`+${r.skillXp.amount} ${r.skillXp.skill} XP`);
    const studied: GameState = {
      ...prev,
      insightPoints: prev.insightPoints + (r.insight ?? 0),
      techniqueMastery: r.masterySec
        ? {
            ...prev.techniqueMastery,
            [techId]: (prev.techniqueMastery?.[techId] ?? 0) + r.masterySec,
          }
        : prev.techniqueMastery,
      log: appendLog(prev.log, prev.day, `Finished studying ${def.name} (${parts.join(", ")})${focusNote}.`),
    };
    // Through addSkillXp: added raw, a level it crossed was never announced nor its milestone paid.
    return r.skillXp ? addSkillXp(studied, r.skillXp.skill, Math.round(r.skillXp.amount * rates.skillBonuses.skillXpMult)) : studied;
  }
  if (job.station === "training") {
    const def = TRAINING_DRILLS.find((d) => d.id === job.targetId);
    const target = prev.companions.find((c) => c.id === job.subjectId);
    if (!def || !target) return prev;
    return {
      ...prev,
      companions: prev.companions.map((c) => {
        if (c.id !== target.id) return c;
        const next = {
          ...c,
          level: c.level + def.levels,
          trust: clampStat(c.trust + (def.trust ?? 0)),
          awe: clampStat(c.awe + (def.awe ?? 0)),
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      log: appendLog(
        prev.log,
        prev.day,
        `${target.name} completed ${def.name} (+${def.levels} Level${def.levels > 1 ? "s" : ""})${focusNote}.`
      ),
    };
  }
  if (job.station === "build") {
    const def = BUILDINGS.find((b) => b.id === job.targetId);
    if (!def) return prev;
    const lvl = prev.buildings[def.id] ?? 0;
    const nextLvl = Math.min(def.maxLevel, lvl + 1);
    // The first restoration brings back a memory of what the hall was (data/hallMemories.ts).
    const memory = lvl === 0 && HALL_MEMORIES[def.id];
    // A new look (Lv.4, 7, 10: game/hallStages.ts) shows its painting and gives a little Dao Insight.
    const stage = hallStageOf(nextLvl);
    const newLook = !memory && stage >= 2 && stage > hallStageOf(lvl);
    return {
      ...prev,
      ...(memory ? queueHallMoment(prev, def.id) : newLook ? queueHallMoment(prev, hallStageEntry(def.id, stage)) : {}),
      buildings: { ...prev.buildings, [def.id]: nextLvl },
      fame: { ...prev.fame, influence: prev.fame.influence + 4 },
      log: appendLog(prev.log, prev.day, `${def.name} ${lvl === 0 ? "constructed" : "upgraded"} to Lv.${nextLvl}${focusNote}.`),
    };
  }
  return prev;
}

/** Completes every job whose timer has run out. Returns the same object if nothing finished. */
/** Told when craft units finish while you are playing (App shows them flying into the loot feed). */
export type CraftLootListener = (job: TimedJob, qty: number, gear: { name: string; rarity: GearRarity; slot?: string; recipeId?: string }[], failed?: number) => void;
let craftLootListener: CraftLootListener | null = null;
export function setCraftLootListener(fn: CraftLootListener | null): void {
  craftLootListener = fn;
}
const LOOT_STATIONS = new Set(["alchemy", "forge", "scribe", "cooking"]);

const CRAFT_SKILL: Partial<Record<string, import("../types/game").IdleSkillId>> = { alchemy: "alchemy", forge: "forging", scribe: "scribing", cooking: "cooking" };

export function completeFinishedJobs(prev: GameState, now: number): GameState {
  const jobs = prev.jobs ?? [];
  // Batch jobs deliver their units one by one; everything else finishes at the end.
  const progressed = jobs.filter(
    (j) => j.endsAt <= now || ((j.count ?? 1) > 1 && j.startedAt <= now && jobUnitsDue(j, now) > (j.unitsDone ?? 0))
  );
  if (progressed.length === 0) return prev;
  let next: GameState = {
    ...prev,
    jobs: jobs
      .filter((j) => j.endsAt > now)
      .map((j) => ((j.count ?? 1) > 1 && j.startedAt <= now ? { ...j, unitsDone: jobUnitsDue(j, now) } : j)),
  };
  for (const job of progressed) {
    const due = job.endsAt <= now ? job.count ?? 1 : jobUnitsDue(job, now);
    // The pieces this job adds, by id (forged gear goes in at the front of the bag: a slice from the old end took the
    // oldest piece instead, so every forge celebrated the same old item; owner, Dec 2026).
    const gearBefore = job.station === "forge" ? new Set(next.inventoryGear.map((g) => g.uid)) : null;
    const failedBefore = next.counters?.failedCrafts ?? 0;
    batchRates = due - (job.unitsDone ?? 0) > 1 ? calculateEconomyRates(next) : null;
    holdRates(batchRates ? { rates: batchRates, bonuses: collectLifeBonuses(next, now) } : null);
    try {
      for (let i = job.unitsDone ?? 0; i < due; i += 1) next = finishJob(next, job);
    } finally {
      batchRates = null;
      holdRates(null);
    }
    const failed = (next.counters?.failedCrafts ?? 0) - failedBefore;
    // Now and then a sealed slip for a treasure trail (game/trails.ts), about once an hour of crafting.
    const craftSkill = CRAFT_SKILL[job.station];
    if (craftSkill && due > (job.unitsDone ?? 0)) next = rollSlipForCrafting(next, craftSkill, due - (job.unitsDone ?? 0), job.durationMs / Math.max(1, job.count ?? 1), now);
    // A running order keeps its tally of failures (the job card: "37 made · 5 burnt").
    if (failed > 0 && job.endsAt > now) {
      next = { ...next, jobs: (next.jobs ?? []).map((j) => (j.id === job.id ? { ...j, failed: (j.failed ?? 0) + failed } : j)) };
    }
    const gear = gearBefore ? next.inventoryGear.filter((g) => !gearBefore.has(g.uid)).map((g) => ({ name: g.name, rarity: g.rarity, slot: g.slot, recipeId: g.recipeId })) : [];
    // Just finished (not a catch-up after time away): show the pieces arriving. Async, as this runs inside a
    // state updater.
    const fresh = due - (job.unitsDone ?? 0);
    if (craftLootListener && fresh > 0 && LOOT_STATIONS.has(job.station) && (job.endsAt > now || now - job.endsAt < 5000)) {
      const fn = craftLootListener;
      window.setTimeout(() => fn(job, fresh - failed, gear, failed), 0);
    }
  }
  return next;
}

export function queueRewardBurst(kind: RewardBurstKind, amount: number, delayMs = 0) {
  if (amount <= 0) return;
  const origin = captureRewardOrigin();
  // Hold the counter until the particles land (set now, before the new total renders).
  noteIncomingReward(kind, delayMs);
  // Always async: this is often called inside a setGame updater, which React may run
  // during render; emitting synchronously would set RewardFlyOverlay state mid-render.
  window.setTimeout(() => emitRewardBurst(kind, amount, undefined, origin), Math.max(0, delayMs));
}
