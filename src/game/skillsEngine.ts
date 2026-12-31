import { ORDERS_TUNING, feedShrine } from "./standingOrders";
import { regionIndexOf } from "../data/regions";
import { stepWalkTask } from "./walkEngine";
import { masteryTotals } from "../data/skills/mastery";
// Phase 7: Life Skills & Inner Arts — pure game logic.
// Every function takes a GameState and returns a new one (no React, no side effects
// except Math.random). Called from the 1-second tick, offline catch-up, and action hooks.

import { rollSlipForGathering, stepTrail } from "./trails";
import { REALMS, PILLS, calculateEconomyRates } from "../data/gameData";
import { climbAfterMastery, findMonster, stepHunt } from "./martialEngine";
import { gatherNodeId } from "../data/skills/state";
import { gainQi, qiFromPct } from "./qi";
import { pillEffectiveness } from "../data/cultivation/bonuses";
import { nextFreeAcupoints } from "../data/cultivation/meridians";
import { spotLock } from "../data/cultivation/spots";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";
import { FORGE_RECIPES, GATHERING_NODES, RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import {
  CraftingSkillId,
  CropKey,
  GameState,
  GatheringNodeDef,
  GatheringSkillId,
  IdleSkillId,
  PillKey,
  ResourceKey,
  ScrollKey,
} from "../types/game";
import type { BuffSource, ConsumableEffect, OverseerQueueEntry, OverseerSlot } from "../types/skills";
import { renewKeptBuffs } from "./consumables";
import {
  JobStation,
  JobUnitCost,
  TimedJob,
  brewDurationMs,
  createJob,
  forgeDurationMs,
  jobUnitsDue,
  nextJobStart,
  rechainStation,
  scribeDurationMs,
  stationBatchMax,
  stationBuildingLevel,
  isBulkStation,
  bulkOrderUnits,
  STATION_BUILDING,
  forgeOrderUnits,
  stationFull,
  stationLevelMult,
} from "../data/timedActions";
import { hallWorkMult } from "../data/sectBuildings";
import { SKILL_TUNING as T } from "../data/skills/tuning";
import { paceXpMult, levelForXp, outgrownDropMult, outgrownXpMult } from "../data/skills/xp";
import { FAIL_RULES, failChance, sureLevel } from "../data/skills/failure";
import { gazetteerRareMult } from "./gazetteerPerks";
import { OUTFIT_BY_SKILL, OUTFIT_CHANCE_PER_SECOND, OUTFIT_PIECES, outfitArtId, outfitOwned } from "../data/skills/outfits";
import {
  LifeBonuses,
  collectLifeBonuses,
  craftSpeedMult,
  gatherSpeedBreakdown,
  setLifeClock,
  skillOwnSpeed,
  skillOwnXpBonus,
} from "../data/skills/bonuses";
import { GATHER_PACE, RARE_FIND } from "../data/skills/nodes";
import { rollGatheringMoment } from "./gatheringLore";
import { mateCraft, stepWorkTogether } from "./workTogether";
import { stepUndertakings } from "./undertakings";
import { pickedForFavours } from "./visits";
import { rollPlenty, specialityFailMult, specialityThrift, specialityTimeMult, specialityXp } from "./speciality";
import { CROP_DEFS, cropUnlocked, farmingHarvestXp } from "../data/skills/farming";
import { BLESSINGS, MEDITATION_SPOTS, getMeditationSpot } from "../data/skills/inner";
import { milestoneReward, petForSkill } from "../data/skills/milestones";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { TOOLS, getTool, isOwnMake } from "../data/skills/tools";
import {
  DISHES,
  TEMPERING_SESSIONS,
  dishDurationSec,
  dishXp,
  getDish,
  temperingXp,
  temperingDurationSec,
} from "../data/skills/recipes";
import {
  HERB_OFFER_VALUE,
  HERB_SELL_PRICE,
  pillOfferValue,
  resourceOfferValue,
  resourceSellPrice,
  scrollOfferValue,
} from "../data/skills/items";

// Phase 8 helpers that live below cultivationEngine (which imports this file).
function pillStrengthOf(state: GameState): number {
  const tox = state.cultivation?.toxicity ?? 0;
  return pillEffectiveness(tox) * (1 + calculateEconomyRates(state).cultivation.pillPotency);
}

export function openFreeAcupoints(state: GameState, n: number, source: string): GameState {
  const c = state.cultivation;
  if (!c) return state;
  const ids = nextFreeAcupoints(c.acupoints, state.realmIndex, n).filter((id) => id !== c.opening?.id);
  const refund = (n - ids.length) * Math.round(CULTIVATION_TUNING.acupointStoneBase * Math.pow(CULTIVATION_TUNING.acupointStoneGrowth, c.acupoints.length));
  return {
    ...state,
    stones: state.stones + refund,
    cultivation: { ...c, acupoints: [...c.acupoints, ...ids] },
    log: log(state.log, state.day, `${source}: opened ${ids.length} acupoint${ids.length === 1 ? "" : "s"}${refund ? ` (+${refund} Stones for meridians not yet reachable)` : ""}.`),
  };
}

// Small local helpers (kept here to avoid an import cycle with engine.ts).
function log(logs: string[], day: number, msg: string): string[] {
  return [`Day ${day}: ${msg}`, ...logs].slice(0, 30);
}
function discover(ids: string[], keys: string[]): string[] {
  const set = new Set(ids);
  let changed = false;
  keys.forEach((k) => {
    if (!set.has(k)) {
      set.add(k);
      changed = true;
    }
  });
  return changed ? Array.from(set) : ids;
}
const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

export function skillLevel(state: GameState, skill: IdleSkillId): number {
  return levelForXp(state.skillXp?.[skill] ?? 0);
}

/** Total of all 12 skill levels. */
export function totalSkillLevel(state: GameState): number {
  return (Object.keys(SKILL_DEFS) as IdleSkillId[]).reduce((s, k) => s + skillLevel(state, k), 0);
}

/** Rates and bonuses held while many small steps run in one go: a batch of craft units (engine.ts
 *  completeFinishedJobs) or a piece of time away (stepLifeSkills). Each step makes a new state, so each recomputed the
 *  economy (a 12 h cooking order took 2 s to catch up on a desktop). */
let heldRates: { rates: ReturnType<typeof calculateEconomyRates>; bonuses: LifeBonuses } | null = null;
export function holdRates(ctx: typeof heldRates): void {
  heldRates = ctx;
}
const ratesOf = (state: GameState) => heldRates?.rates ?? calculateEconomyRates(state);

/** Multiplier on XP earned in `skill`. */
export function skillXpMult(state: GameState, skill: IdleSkillId, b?: LifeBonuses): number {
  const bonuses = b ?? heldRates?.bonuses ?? collectLifeBonuses(state);
  const rates = ratesOf(state);
  // A Sure hand speciality (game/speciality.ts) teaches a tenth more, on top of everything else.
  return rates.skillBonuses.skillXpMult * (1 + skillOwnXpBonus(state, skill, bonuses)) * paceXpMult(skill, skillLevel(state, skill)) * (1 + specialityXp(state, skill));
}

// -----------------------------------------------------------------------------
// XP, level-ups and milestone rewards
// -----------------------------------------------------------------------------

/** Adds skill XP and pays milestone rewards for every level crossed. */
export function addSkillXp(state: GameState, skill: IdleSkillId, amount: number, now = Date.now()): GameState {
  if (!(amount > 0)) return state;
  const before = skillLevel(state, skill);
  const skillXp = { ...state.skillXp, [skill]: (state.skillXp[skill] ?? 0) + amount };
  let next: GameState = { ...state, skillXp };
  const after = levelForXp(skillXp[skill]);
  if (after <= before) return next;

  const ls = { ...next.lifeSkills };
  const paidUpTo = ls.rewardedLevels[skill] ?? 1;
  let stones = 0;
  let insight = 0;
  let meridian = 0;
  const ups = [...ls.levelUps];
  for (let L = before + 1; L <= after; L += 1) {
    ups.unshift({ skill, level: L, at: now });
    if (L > paidUpTo) {
      const r = milestoneReward(L);
      if (r) {
        stones += r.stones;
        insight += r.insight ?? 0;
      }
      if (skill === "tempering" && (T.temperingMeridianLevels as readonly number[]).includes(L)) meridian += 1;
    }
  }
  ls.levelUps = ups.slice(0, 20);
  ls.rewardedLevels = { ...ls.rewardedLevels, [skill]: Math.max(paidUpTo, after) };
  const name = SKILL_DEFS[skill].name;
  const extras = [
    stones ? `+${stones} Stones` : "",
    insight ? `+${insight} Insight` : "",
    meridian ? `+${meridian * 3} acupoints` : "",
  ].filter(Boolean);
  next = {
    ...next,
    lifeSkills: ls,
    stones: next.stones + stones,
    insightPoints: next.insightPoints + insight,
    log: log(
      next.log,
      next.day,
      `${name} reached Lv.${after}${after >= T.maxLevel ? ": Dao Seal of Mastery earned!" : "!"}${extras.length ? ` (${extras.join(", ")})` : ""}`
    ),
  };
  // Phase 8: Body Tempering milestones open 3 acupoints each (was +1 meridian rank).
  if (meridian > 0) next = openFreeAcupoints(next, meridian * 3, `${name} Lv.${after}`);
  return next;
}

/** Rolls for the skill's spirit pet over `seconds` of activity. */
/** A missing piece of the craft's garb may turn up (data/skills/outfits.ts): about one per ninety minutes of work. */
function rollOutfit(state: GameState, skill: IdleSkillId, seconds: number, req?: number, now = Date.now()): GameState {
  const def = OUTFIT_BY_SKILL.get(skill);
  if (!def || seconds <= 0) return state;
  const owned = outfitOwned(state, skill);
  const missing = OUTFIT_PIECES.filter((p) => !owned.includes(p));
  if (missing.length === 0) return state;
  // Outgrown work finds less, by the same share as its experience.
  const perSecond = OUTFIT_CHANCE_PER_SECOND * (req === undefined ? 1 : outgrownXpMult(skillLevel(state, skill), req));
  if (Math.random() >= 1 - Math.pow(1 - perSecond, seconds)) return state;
  const piece = missing[Math.floor(Math.random() * missing.length)];
  return {
    ...state,
    lifeSkills: {
      ...state.lifeSkills,
      outfits: { ...state.lifeSkills.outfits, [skill]: [...owned, piece] },
      outfitFinds: [{ skill, piece, at: now }, ...(state.lifeSkills.outfitFinds ?? [])].slice(0, 10),
    },
    discoveredIds: discover(state.discoveredIds, [`outfit:${outfitArtId(skill, piece)}`]),
    log: log(state.log, state.day, `Found a piece of the ${def.name}: the ${def.pieces[piece]}.`),
  };
}

function rollPet(stateIn: GameState, skill: IdleSkillId, seconds: number, req?: number): GameState {
  const state = rollOutfit(stateIn, skill, seconds, req);
  const pet = petForSkill(skill);
  if (!pet || state.lifeSkills.pets.includes(pet.id) || seconds <= 0) return state;
  const p = 1 - Math.pow(1 - T.petChancePerSecond, seconds);
  if (Math.random() >= p) return state;
  return {
    ...state,
    lifeSkills: { ...state.lifeSkills, pets: [...state.lifeSkills.pets, pet.id] },
    discoveredIds: discover(state.discoveredIds, [`pet:${pet.id}`]),
    log: log(state.log, state.day, `A spirit pet appeared: ${pet.name} now follows you! (${pet.effectText})`),
  };
}

function countAction(state: GameState, skill: IdleSkillId, n: number): GameState {
  const actions = { ...state.lifeSkills.actions, [skill]: (state.lifeSkills.actions[skill] ?? 0) + n };
  return { ...state, lifeSkills: { ...state.lifeSkills, actions } };
}

// -----------------------------------------------------------------------------
// Farming (the Spirit Garden)
// -----------------------------------------------------------------------------

/** Whether the Farming level allows buying and planting this seed. */
export function canPlantCrop(state: GameState, key: CropKey): boolean {
  return cropUnlocked(key, skillLevel(state, "farming"));
}

/** Farming XP, action count and the pet roll for harvested plots (player or Garden Steward). */
export function gainFarmingHarvest(
  state: GameState,
  harvests: { crop: CropKey; grade?: string }[],
  steward = false
): GameState {
  if (harvests.length === 0 || !state.lifeSkills) return state;
  const xp = harvests.reduce((sum, h) => sum + farmingHarvestXp(h.crop, h.grade, steward), 0);
  const seconds = harvests.reduce((sum, h) => sum + CROP_DEFS[h.crop].time / 1000, 0);
  let next = countAction(state, "farming", harvests.length);
  next = addSkillXp(next, "farming", Math.round(xp * skillXpMult(next, "farming")));
  return rollPet(next, "farming", seconds);
}

// -----------------------------------------------------------------------------
// Gathering
// -----------------------------------------------------------------------------

export function canUseNode(state: GameState, node: GatheringNodeDef): boolean {
  return skillLevel(state, node.skill) >= node.reqLevel && state.realmIndex >= (node.reqRealm ?? 0);
}

/** Milliseconds per action at this location, with every bonus. */
export function gatherActionMs(state: GameState, node: GatheringNodeDef, b?: LifeBonuses): number {
  const bonuses = b ?? heldRates?.bonuses ?? collectLifeBonuses(state);
  const rates = ratesOf(state);
  const sp = gatherSpeedBreakdown(state, node.skill, node.id, rates.gatherSpeedMult, bonuses);
  return Math.max(600, Math.round(node.durationMs / sp.mult));
}

export interface GatherGains {
  resources: Partial<Record<ResourceKey, number>>;
  herbs: Partial<Record<CropKey, number>>;
  seeds: Partial<Record<CropKey, number>>;
  stones: number;
  xp: number;
  rare: number;
}

interface GatherOpts {
  /** Grant skill XP + mastery XP + pet rolls (the player's own action). False for overseers. */
  player: boolean;
  /** Extra rare-find rolls (live minigame). */
  extraRareRolls?: number;
}

/** Performs `count` gathering actions at `node` instantly. */
export function performGatherActions(
  state: GameState,
  node: GatheringNodeDef,
  count: number,
  opts: GatherOpts,
  now = Date.now()
): { state: GameState; gains: GatherGains } {
  const gains: GatherGains = { resources: {}, herbs: {}, seeds: {}, stones: 0, xp: 0, rare: 0 };
  if (count <= 0) return { state, gains };
  const b = heldRates?.bonuses ?? collectLifeBonuses(state, now);
  const rates = ratesOf(state);
  const sp = gatherSpeedBreakdown(state, node.skill, node.id, rates.gatherSpeedMult, b);
  const bonusMin = sp.masteryLevel >= T.masteryBonusMinLevel ? 1 : 0;
  const rareMult = (sp.masteryLevel >= T.masteryRareLevel ? 2 : 1) * gazetteerRareMult(state, node.id);
  const rareKey = RARE_FIND[node.skill].key;
  // Skill Mastery checkpoints: a flat extra chance of a rare find.
  const rareBonus = masteryTotals(state, node.skill).rare;
  const addRes = (k: ResourceKey, n: number) => {
    gains.resources[k] = (gains.resources[k] ?? 0) + n;
  };

  // Your own work at a spot far below your level brings materials less often (overseers keep their full yield).
  const yieldMult = opts.player ? outgrownDropMult(skillLevel(state, node.skill), node.reqLevel) : 1;
  for (let i = 0; i < count; i += 1) {
    if (yieldMult >= 1 || Math.random() < yieldMult) {
      let amt = randInt(node.primaryDrop.min, node.primaryDrop.max) + bonusMin;
      if (Math.random() < sp.doubleChance) amt *= 2;
      addRes(node.primaryDrop.key, amt);
      if (node.bonusDrop && Math.random() < node.bonusDrop.chance) {
        addRes(node.bonusDrop.key, randInt(node.bonusDrop.min, node.bonusDrop.max));
      }
      node.extraDrops?.forEach((d) => {
        if (Math.random() >= d.chance) return;
        const n = randInt(d.min, d.max);
        if (d.kind === "stones") gains.stones += n;
        else if (d.kind === "herb") gains.herbs[d.key as CropKey] = (gains.herbs[d.key as CropKey] ?? 0) + n;
        else if (d.kind === "seed") gains.seeds[d.key as CropKey] = (gains.seeds[d.key as CropKey] ?? 0) + n;
        else addRes(d.key as ResourceKey, n);
      });
    }
    if (node.rareChance && Math.random() < node.rareChance * rareMult + rareBonus) gains.rare += 1;
  }
  for (let i = 0; i < (opts.extraRareRolls ?? 0); i += 1) {
    if (node.rareChance && Math.random() < node.rareChance * rareMult * 10) gains.rare += 1;
  }
  if (gains.rare > 0) addRes(rareKey, gains.rare);

  const resources = { ...state.resources };
  for (const [k, n] of Object.entries(gains.resources) as [ResourceKey, number][]) {
    resources[k] = (resources[k] ?? 0) + n;
  }
  const herbs = { ...state.herbs };
  for (const [k, n] of Object.entries(gains.herbs) as [CropKey, number][]) herbs[k] = (herbs[k] ?? 0) + n;
  const seeds = { ...state.seeds };
  for (const [k, n] of Object.entries(gains.seeds) as [CropKey, number][]) seeds[k] = (seeds[k] ?? 0) + n;

  let next: GameState = {
    ...state,
    resources,
    herbs,
    seeds,
    stones: state.stones + gains.stones,
    discoveredIds: discover(
      state.discoveredIds,
      Object.keys(gains.resources).map((k) => `res:${k}`)
    ),
  };
  if (gains.rare > 0) {
    next = { ...next, log: log(next.log, next.day, `Rare find! ${RESOURCES[rareKey]?.name ?? rareKey} ×${gains.rare}.`) };
  }

  if (opts.player) {
    next = pickedForFavours(next, gains.resources);
    const xpMult = rates.skillBonuses.skillXpMult * (1 + skillOwnXpBonus(state, node.skill, b)) * paceXpMult(node.skill, skillLevel(state, node.skill));
    // The fraction is carried to the next completion: at ~1.5 s an action, the 1 s tick completes one at a time, and
    // rounding each one alone gave 1 XP for 1.29 (a quarter less than the same time away) or 2 for 1.54.
    const carry = next.lifeSkills.gatherXpCarry?.[node.skill] ?? 0;
    const rawXp = node.xp * count * xpMult * outgrownXpMult(skillLevel(state, node.skill), node.reqLevel) + carry;
    gains.xp = Math.floor(rawXp);
    const masteryXp = (node.durationMs / 1000) * T.masteryXpPerSec * count;
    next = {
      ...next,
      lifeSkills: {
        ...next.lifeSkills,
        mastery: { ...next.lifeSkills.mastery, [node.id]: (next.lifeSkills.mastery[node.id] ?? 0) + masteryXp },
        gatherXpCarry: { ...next.lifeSkills.gatherXpCarry, [node.skill]: rawXp - gains.xp },
      },
      dailyQuests: next.dailyQuests.map((q) =>
        q.action === "gather" && !q.claimed ? { ...q, progress: Math.min(q.target, q.progress + count) } : q
      ),
    };
    next = countAction(next, node.skill, count);
    next = addSkillXp(next, node.skill, gains.xp, now);
    next = rollPet(next, node.skill, (node.durationMs / 1000) * count, node.reqLevel);
  }
  return { state: next, gains };
}

/** Live minigame: a won round gives a burst of actions (more for better play). */
export function applyLiveGather(state: GameState, quality: number, now = Date.now()) {
  const node = state.activeTask ? GATHERING_NODES.find((n) => n.id === gatherNodeId(state.activeTask)) : null;
  if (!node) return { state, gains: null as GatherGains | null, actions: 0 };
  const q = Math.max(0, Math.min(1, quality));
  const actions = T.liveBaseActions + Math.round(T.liveQualityActions * q);
  const res = performGatherActions(state, node, actions, {
    player: true,
    extraRareRolls: q >= 0.95 ? T.livePerfectRareRolls : 0,
  }, now);
  return { ...res, actions };
}

// -----------------------------------------------------------------------------
// The tick: gathering task, overseers, meditation, blessings, buffs
// -----------------------------------------------------------------------------

/** Most gathering actions one step pays (a safety cap): the offline window at the fastest action, with room to spare. */
const GATHER_STEP_CAP = Math.ceil((T.offlineCapHours * 3_600_000) / 600) + 1000;

/** Time away is stepped in pieces this long (as stepCultivation does): the speed, XP pace and blessings are read once
 *  per step, so in one 12 h step the levels gained early in the absence never sped up the rest (a new player's time
 *  away paid a fifth less than the same time played) and blessings that ran dry an hour in sped up all twelve. */
const LIFE_STEP_CHUNK_MS = 600_000;

/** Advances every life-skill activity by `elapsedMs` (works for 1s ticks and the 12h offline catch-up). */
export function stepLifeSkills(prev: GameState, elapsedMs: number, now = Date.now()): GameState {
  if (elapsedMs <= LIFE_STEP_CHUNK_MS) return stepLifeSkillsOnce(prev, elapsedMs, now);
  let state = prev;
  const outer = heldRates;
  try {
    for (let t = now - elapsedMs; t < now; ) {
      const step = Math.min(LIFE_STEP_CHUNK_MS, now - t);
      t += step;
      // Buffs are read as of this piece (a buff that ran out an hour into the absence gave nothing to any of it,
      // and one renewed while away would have counted for nothing), and a kept buff is renewed before the piece.
      setLifeClock(t);
      if (state.lifeSkills?.keepUp) state = renewKeptBuffs(state, t);
      // Each piece reads the economy once (it changes little in ten minutes; levels show in the next piece).
      heldRates = state.lifeSkills ? { rates: calculateEconomyRates(state), bonuses: collectLifeBonuses(state, t) } : null;
      state = stepLifeSkillsOnce(state, step, t);
    }
  } finally {
    heldRates = outer;
    setLifeClock(null);
  }
  return state;
}

function stepLifeSkillsOnce(prev: GameState, elapsedMs: number, now: number): GameState {
  let state = prev;
  if (!state.lifeSkills || elapsedMs <= 0) return state;
  const b = collectLifeBonuses(state, now);

  // Phase 8: during Closed-door Seclusion your own gathering action pauses (overseers keep working).
  // Only the part of this step that overlaps the seclusion is paused (offline catch-up spans both).
  const sec = state.cultivation?.seclusion;
  const secludedMs = sec ? Math.max(0, Math.min(now, sec.endsAt) - Math.max(now - elapsedMs, sec.startedAt)) : 0;
  const playerMs = Math.max(0, elapsedMs - secludedMs);
  const secludedShare = elapsedMs > 0 ? secludedMs / elapsedMs : 0;

  // 1) Your one main action: hunting (Martial Path) or gathering.
  if (state.activeTask?.kind === "hunt" && playerMs > 0) {
    // A step stops at the kill that masters its creature, so the hunt can move on (climbAfterMastery) and spend the rest.
    let left = playerMs;
    for (let i = 0; i < 8 && left > 0 && state.activeTask?.kind === "hunt"; i += 1) {
      const r = stepHunt(state, left, now);
      state = r.report.kills > 0 ? climbAfterMastery(r.state, now) : r.state;
      left = r.report.leftMs ?? 0;
    }
  } else if (state.activeTask?.kind === "walk") {
    // Walking the Spirit Walk while away (game/walkEngine.ts).
    if (playerMs > 0) state = stepWalkTask(state, playerMs);
  } else if (state.activeTask && playerMs > 0) {
    const node = GATHERING_NODES.find((n) => n.id === gatherNodeId(state.activeTask));
    if (node) {
      const actionMs = gatherActionMs(state, node, b);
      const total = state.activeTask.progressMs + playerMs;
      // The cap covers the whole offline window at the fastest action (600 ms): a lower one (50,000) held back part of
      // a long absence and paid it on the next tick, after the welcome-back report.
      const cycles = Math.min(GATHER_STEP_CAP, Math.floor(total / actionMs));
      const rem = total - cycles * actionMs;
      if (cycles > 0) {
        const done = performGatherActions(state, node, cycles, { player: true }, now);
        const g = done.gains;
        state = {
          ...done.state,
          lifeSkills: {
            ...done.state.lifeSkills,
            lastGather: { at: now, nodeId: node.id, actions: cycles, resources: g.resources, herbs: g.herbs, seeds: g.seeds, stones: g.stones },
          },
        };
        // Once per region, something happens while you gather there (game/gatheringLore.ts).
        state = rollGatheringMoment(state, node, cycles);
        // Now and then a sealed slip for a treasure trail (game/trails.ts).
        state = rollSlipForGathering(state, regionIndexOf(node), cycles, actionMs, now, node.skill as IdleSkillId);
      }
      state = { ...state, activeTask: state.activeTask ? { ...state.activeTask, progressMs: Math.max(0, rem) } : null };
    } else {
      state = { ...state, activeTask: null };
    }
  }

  // 2) Overseers (companions working a location; drops only). With a queue, they work the first spot whose
  // material is below its cap, move on when it is stocked, and rest when all are (stepOverseerQueue).
  const overseers = state.lifeSkills.overseers;
  const entries = Object.entries(overseers) as [GatheringSkillId, NonNullable<(typeof overseers)[GatheringSkillId]>][];
  if (entries.length > 0) {
    const nextOverseers = { ...overseers };
    for (const [skill, slot] of entries) {
      const comp = state.companions.find((c) => c.id === slot.companionId && c.recruited);
      const node = GATHERING_NODES.find((n) => n.id === slot.nodeId && n.skill === skill);
      if (!comp || (!node && !slot.queue?.length)) {
        delete nextOverseers[skill];
        continue;
      }
      const speed = overseerSpeed(comp.level);
      if (slot.queue?.length) {
        const r = stepOverseerQueue(state, skill, slot, speed, elapsedMs, b, now);
        state = r.state;
        nextOverseers[skill] = r.slot;
        continue;
      }
      const actionMs = gatherActionMs(state, node!, b) / speed;
      const total = slot.progressMs + elapsedMs;
      const cycles = Math.min(GATHER_STEP_CAP, Math.floor(total / actionMs));
      if (cycles > 0) state = performGatherActions(state, node!, cycles, { player: false }, now).state;
      nextOverseers[skill] = { ...slot, progressMs: total - cycles * actionMs };
    }
    state = { ...state, lifeSkills: { ...state.lifeSkills, overseers: nextOverseers } };
  }

  // 2b) The companion working beside you: hours together, bond and their scenes (game/workTogether.ts).
  state = stepWorkTogether(state, elapsedMs, now);
  state = stepUndertakings(state, elapsedMs, now);
  // A treasure trail: time at the riddle's place finds the next one (game/trails.ts).
  state = stepTrail(state, elapsedMs, now);

  // 3) Meditation: always running while you cultivate.
  const secs = elapsedMs / 1000;
  const spot = getMeditationSpot(state.lifeSkills.meditationSpot);
  const medMult = skillXpMult(state, "meditation", b) * (1 + skillOwnSpeed(state, "meditation"));
  const secMult = 1 + secludedShare * (CULTIVATION_TUNING.seclusionMeditationXp - 1);
  const rawMedXp = spot.xpPerSec * secs * medMult * secMult + (state.lifeSkills.meditationXpCarry ?? 0);
  const medXp = Math.floor(rawMedXp);
  state = { ...state, lifeSkills: { ...state.lifeSkills, meditationXpCarry: rawMedXp - medXp } };
  if (medXp > 0) state = addSkillXp(state, "meditation", medXp, now);
  if (spot.insightEveryHours) {
    const carry = (state.lifeSkills.insightCarrySec ?? 0) + secs;
    const every = spot.insightEveryHours * 3600;
    const gained = Math.floor(carry / every);
    state = {
      ...state,
      insightPoints: state.insightPoints + gained,
      lifeSkills: { ...state.lifeSkills, insightCarrySec: carry - gained * every },
    };
  }
  state = rollPet(state, "meditation", secs);

  // 4) Dao Rites blessings use Devotion over time. Out of Devotion they go dormant: the chosen ones are kept and
  //    burn again as soon as an offering brings Devotion back (they used to be removed, to be invoked again one by one).
  //    A standing offering (game/standingOrders.ts) feeds the shrine from the surplus as it runs low, away too.
  if (state.lifeSkills.standingOffer !== undefined && state.lifeSkills.activeBlessings.length > 0) {
    let owed = (blessingDrain(state) * elapsedMs) / 60000;
    const low = devotionCap(state) * ORDERS_TUNING.devotionLow;
    for (let i = 0; i < 40; i++) {
      const pay = Math.min(owed, state.lifeSkills.devotion);
      owed -= pay;
      state = { ...state, lifeSkills: { ...state.lifeSkills, devotion: state.lifeSkills.devotion - pay } };
      if (state.lifeSkills.devotion >= low) break;
      const fed = feedShrine(state);
      if (fed === state) break;
      state = fed;
      if (owed <= 0) break;
    }
  } else if (state.lifeSkills.activeBlessings.length > 0 && state.lifeSkills.devotion > 0) {
    const cost = (blessingDrain(state) * elapsedMs) / 60000;
    const devotion = state.lifeSkills.devotion - cost;
    state =
      devotion <= 0
        ? {
            ...state,
            lifeSkills: { ...state.lifeSkills, devotion: 0 },
            log: log(state.log, state.day, "Your Devotion ran dry and the shrine’s blessings lie dormant."),
          }
        : { ...state, lifeSkills: { ...state.lifeSkills, devotion } };
  }

  // 5) Expired buffs. A kind told to keep its buff up uses the next one first, while the bag holds one
  //    (game/consumables.ts); what has lapsed for good is dropped.
  if (state.lifeSkills.keepUp) state = renewKeptBuffs(state, now);
  if (state.lifeSkills.buffs.some((x) => x.endsAt <= now)) {
    state = { ...state, lifeSkills: { ...state.lifeSkills, buffs: state.lifeSkills.buffs.filter((x) => x.endsAt > now) } };
  }
  return state;
}

/** Most spots an overseer's queue holds. */
export const OVERSEER_QUEUE_MAX = 5;

/** How much of a spot's material is in the bag (what a queue's cap is measured against). */
export function overseerStock(state: GameState, node: GatheringNodeDef): number {
  return state.resources[node.primaryDrop.key] ?? 0;
}

/** The overseer's spots in order: their queue, or the one spot they work for good (older saves). */
export function overseerQueue(state: GameState, skill: GatheringSkillId): OverseerQueueEntry[] {
  const slot = state.lifeSkills?.overseers?.[skill];
  if (!slot) return [];
  return slot.queue?.length ? slot.queue : [{ nodeId: slot.nodeId }];
}

/**
 * What the overseer works now. First the queue: its first spot below its cap. A queue all stocked no longer idles
 * them (owner's save, Dec 2026: four overseers “at rest”, every queued material over its 5,000): they move on to
 * whatever of their craft the storeroom holds least of (`spare`), and fill it to the queue's highest cap, so a cap
 * still ends the hoarding (a queued spot keeps its own), a stretch at a time at each spot. Null while they rest: every spot they can work is at its
 * mark (or there is no overseer).
 */
export function overseerWork(
  state: GameState,
  skill: GatheringSkillId,
  /** The spot worked a moment ago (the slot's, unless a step in progress knows better). */
  at: string | undefined = state.lifeSkills?.overseers?.[skill]?.nodeId
): { node: GatheringNodeDef; cap?: number; spare: boolean } | null {
  const queue = overseerQueue(state, skill);
  if (queue.length === 0) return null;
  let mark = 0;
  const queued = new Set<string>();
  for (const e of queue) {
    const node = GATHERING_NODES.find((n) => n.id === e.nodeId && n.skill === skill);
    if (!node) continue;
    if (e.cap == null || overseerStock(state, node) < e.cap) return { node, cap: e.cap, spare: false };
    mark = Math.max(mark, e.cap);
    queued.add(node.id);
  }
  let best: GatheringNodeDef | null = null;
  let bestStock = Infinity;
  for (const node of GATHERING_NODES) {
    // A queued spot keeps its own cap: it is stocked, so it is left alone.
    if (node.skill !== skill || queued.has(node.id) || !canUseNode(state, node)) continue;
    const stock = overseerStock(state, node);
    // Ties go to the later, rarer spot.
    if (stock < mark && stock <= bestStock) {
      best = node;
      bestStock = stock;
    }
  }
  if (!best) return null;
  // They stay at a spare spot for a good stretch (a twentieth of the mark) before moving to a lower one: hopping
  // after every find changed the spot on the page every few seconds.
  const here = at && at !== best.id ? GATHERING_NODES.find((n) => n.id === at && n.skill === skill && !queued.has(n.id)) : undefined;
  if (here && canUseNode(state, here)) {
    const stock = overseerStock(state, here);
    if (stock < mark && stock < bestStock + Math.max(10, Math.ceil(mark / 20))) return { node: here, cap: mark, spare: true };
  }
  return { node: best, cap: mark, spare: true };
}

/** The spot the overseer works now, or null while they rest (see overseerWork). */
export function overseerTarget(state: GameState, skill: GatheringSkillId): GatheringNodeDef | null {
  return overseerWork(state, skill)?.node ?? null;
}

/** Most passes over a queue in one step: each pass works one stretch at one spot (see stepOverseerQueue). */
const OVERSEER_QUEUE_PASSES = 96;

/**
 * An overseer with a queue, over `elapsedMs`. Time is worked in stretches: each pass picks the spot again
 * (overseerTarget) and, below a cap, works only about half of what is missing (at the spot's average yield, so even
 * a step where every find doubles lands on the cap), so a long absence closes in on a cap and stops there instead of
 * running far past it. The queue stocked, they work the lowest stock of their craft the same way (overseerWork).
 * Stocked everywhere: they rest, and the rest of the time is not banked.
 */
function stepOverseerQueue(
  state: GameState,
  skill: GatheringSkillId,
  slot: OverseerSlot,
  speed: number,
  elapsedMs: number,
  b: LifeBonuses,
  now: number
): { state: GameState; slot: OverseerSlot } {
  let nodeId = slot.nodeId;
  let progress = slot.progressMs;
  let left = elapsedMs;
  for (let pass = 0; pass < OVERSEER_QUEUE_PASSES && left > 0; pass += 1) {
    const work = overseerWork(state, skill, nodeId);
    if (!work) {
      left = 0;
      break;
    }
    const { node, cap } = work;
    if (node.id !== nodeId) {
      nodeId = node.id;
      progress = 0;
    }
    const actionMs = gatherActionMs(state, node, b) / speed;
    const total = progress + left;
    const can = Math.min(GATHER_STEP_CAP, Math.floor(total / actionMs));
    if (can <= 0) {
      progress = total;
      left = 0;
      break;
    }
    let cycles = can;
    if (cap != null) {
      const avg = (node.primaryDrop.min + node.primaryDrop.max) / 2;
      cycles = Math.min(can, Math.max(1, Math.ceil((cap - overseerStock(state, node)) / (2 * avg))));
    }
    state = performGatherActions(state, node, cycles, { player: false }, now).state;
    const spent = cycles * actionMs;
    left = Math.max(0, total - spent);
    progress = 0;
  }
  // The pass limit only stops an endless loop; any time it left is kept as progress on the spot.
  return { state, slot: { ...slot, nodeId, progressMs: progress + left } };
}

export function overseerSpeed(companionLevel: number): number {
  return Math.min(T.overseerMaxSpeed, T.overseerBaseSpeed + companionLevel * T.overseerSpeedPerLevel);
}

// -----------------------------------------------------------------------------
// Player actions (return null when not allowed)
// -----------------------------------------------------------------------------

export function startGathering(state: GameState, nodeId: string): GameState | null {
  const node = GATHERING_NODES.find((n) => n.id === nodeId);
  if (!node || !canUseNode(state, node)) return null;
  if (gatherNodeId(state.activeTask) === nodeId) return state;
  return {
    ...state,
    activeTask: { kind: "gather", nodeId, progressMs: 0 },
    log: log(state.log, state.day, `Started ${SKILL_DEFS[node.skill].verb.toLowerCase()} at ${node.name}.`),
  };
}

export function assignOverseer(
  state: GameState,
  skill: GatheringSkillId,
  companionId: string | null,
  nodeId?: string
): GameState {
  const overseers = { ...state.lifeSkills.overseers };
  if (!companionId) {
    delete overseers[skill];
  } else {
    // Each in one place at a time: someone working beside you stays there (ask them to step away first).
    if (mateCraft(state, companionId)) return state;
    // One job per companion: remove them from other overseer posts and the old stewards.
    (Object.keys(overseers) as GatheringSkillId[]).forEach((k) => {
      if (overseers[k]?.companionId === companionId) delete overseers[k];
    });
    const stewards = { ...state.stewards };
    (Object.keys(stewards) as (keyof typeof stewards)[]).forEach((k) => {
      if (stewards[k] === companionId) delete stewards[k];
    });
    const target =
      nodeId ??
      overseers[skill]?.nodeId ??
      GATHERING_NODES.filter((n) => n.skill === skill && canUseNode(state, n)).slice(-1)[0]?.id;
    if (!target) return state;
    // A new companion at the same post keeps its queue.
    const queue = nodeId ? undefined : state.lifeSkills.overseers[skill]?.queue;
    overseers[skill] = queue ? { companionId, nodeId: target, progressMs: 0, queue } : { companionId, nodeId: target, progressMs: 0 };
    state = { ...state, stewards };
  }
  return { ...state, lifeSkills: { ...state.lifeSkills, overseers } };
}

export function setOverseerNode(state: GameState, skill: GatheringSkillId, nodeId: string): GameState {
  const slot = state.lifeSkills.overseers[skill];
  const node = GATHERING_NODES.find((n) => n.id === nodeId && n.skill === skill);
  if (!slot || !node || !canUseNode(state, node)) return state;
  return {
    ...state,
    lifeSkills: { ...state.lifeSkills, overseers: { ...state.lifeSkills.overseers, [skill]: { ...slot, nodeId, progressMs: 0, queue: undefined } } },
  };
}

/**
 * Sets the overseer's queue: spots in order, each with an optional stock cap (spots you can't use yet, repeats and
 * anything past OVERSEER_QUEUE_MAX are dropped). A single spot without a cap is stored as the plain spot, as before.
 */
export function setOverseerQueue(state: GameState, skill: GatheringSkillId, queue: OverseerQueueEntry[]): GameState {
  const slot = state.lifeSkills.overseers[skill];
  if (!slot) return state;
  const seen = new Set<string>();
  const clean: OverseerQueueEntry[] = [];
  for (const e of queue) {
    const node = GATHERING_NODES.find((n) => n.id === e.nodeId && n.skill === skill);
    if (!node || seen.has(node.id) || !canUseNode(state, node)) continue;
    seen.add(node.id);
    const cap = typeof e.cap === "number" && Number.isFinite(e.cap) && e.cap > 0 ? Math.floor(e.cap) : undefined;
    clean.push(cap != null ? { nodeId: node.id, cap } : { nodeId: node.id });
    if (clean.length >= OVERSEER_QUEUE_MAX) break;
  }
  if (clean.length === 0) return state;
  if (clean.length === 1 && clean[0].cap == null) return setOverseerNode(state, skill, clean[0].nodeId);
  const next: OverseerSlot = { ...slot, queue: clean };
  // Their spot now: the progress made at the old one doesn't carry over.
  const now = overseerTarget({ ...state, lifeSkills: { ...state.lifeSkills, overseers: { ...state.lifeSkills.overseers, [skill]: next } } }, skill);
  if (now && now.id !== slot.nodeId) {
    next.nodeId = now.id;
    next.progressMs = 0;
  }
  return { ...state, lifeSkills: { ...state.lifeSkills, overseers: { ...state.lifeSkills.overseers, [skill]: next } } };
}

export function equipTool(state: GameState, toolId: string): GameState | null {
  const tool = getTool(toolId);
  if (!tool || !state.lifeSkills.toolsOwned.includes(toolId)) return null;
  if (skillLevel(state, tool.skill) < tool.reqSkill) return null;
  return {
    ...state,
    lifeSkills: { ...state.lifeSkills, equippedTools: { ...state.lifeSkills.equippedTools, [tool.skill]: toolId } },
  };
}

export function chooseMeditationSpot(state: GameState, spotId: string): GameState | null {
  const spot = MEDITATION_SPOTS.find((s) => s.id === spotId);
  if (!spot) return null;
  // Phase 8: also building / outpost / attunement gates.
  if (!spotLock(state, spot).ok) return null;
  return {
    ...state,
    lifeSkills: { ...state.lifeSkills, meditationSpot: spotId },
    log: log(state.log, state.day, `You now meditate at the ${spot.name}.`),
  };
}

export function blessingSlots(state: GameState): number {
  const lvl = skillLevel(state, "rites");
  return 1 + T.blessingSlotLevels.filter((l) => lvl >= l).length;
}

/** Devotion the shrine holds: more with each Dao Rites level. */
export function devotionCap(state: GameState): number {
  return T.devotionCap + T.devotionCapPerLevel * (skillLevel(state, "rites") - 1);
}

/** Devotion the chosen blessings use each minute while they burn. */
export function blessingDrain(state: Pick<GameState, "lifeSkills">): number {
  return state.lifeSkills.activeBlessings.reduce((s, id) => s + (BLESSINGS.find((x) => x.id === id)?.costPerMin ?? 0), 0);
}

/** The chosen blessings are kept without Devotion, but give nothing until an offering relights them. */
export function blessingsDormant(state: Pick<GameState, "lifeSkills">): boolean {
  return state.lifeSkills.activeBlessings.length > 0 && !(state.lifeSkills.devotion > 0);
}

/** Hours the Devotion on hand lasts at the chosen blessings' burn (null with none chosen). */
export function devotionLastsHours(state: Pick<GameState, "lifeSkills">): number | null {
  const drain = blessingDrain(state);
  return drain > 0 ? Math.max(0, state.lifeSkills.devotion) / drain / 60 : null;
}

export function toggleBlessing(state: GameState, id: string): GameState | null {
  const def = BLESSINGS.find((x) => x.id === id);
  if (!def) return null;
  const active = state.lifeSkills.activeBlessings;
  if (active.includes(id)) {
    return { ...state, lifeSkills: { ...state.lifeSkills, activeBlessings: active.filter((x) => x !== id) } };
  }
  if (skillLevel(state, "rites") < def.reqLevel || state.realmIndex < def.reqRealm) return null;
  // Chosen without Devotion too: it waits dormant and lights with the next offering.
  if (active.length >= blessingSlots(state)) return null;
  return {
    ...state,
    lifeSkills: { ...state.lifeSkills, activeBlessings: [...active, id] },
    log: log(state.log, state.day, `Invoked the blessing ${def.name} (${def.effectText}).`),
  };
}

/** Meditate button: the Meditation skill also gains XP (more when the minigame is won). */
export function meditationTapXp(state: GameState, success: boolean, quality: number): GameState {
  const base = T.meditateTapXp * (success ? 1 + Math.max(0, Math.min(1, quality)) : 1);
  const xp = Math.round(base * skillXpMult(state, "meditation"));
  return addSkillXp(state, "meditation", xp);
}

// --- Offerings & selling --------------------------------------------------------------

export type OfferKind = "resource" | "herb" | "pill" | "scroll" | "dish";

export function itemOfferValue(kind: OfferKind, key: string): number {
  if (kind === "resource") return resourceOfferValue(RESOURCES[key as ResourceKey]);
  if (kind === "herb") return HERB_OFFER_VALUE[key as CropKey] ?? 3;
  if (kind === "pill") return pillOfferValue(key as PillKey, PILLS.find((p) => p.key === key)?.reqSkillLevel ?? 1);
  if (kind === "scroll") return scrollOfferValue(key as ScrollKey, SCROLL_RECIPES.find((s) => s.key === key)?.reqSkillLevel ?? 1);
  const dish = getDish(key);
  return dish ? Math.round(6 + dish.reqLevel * 0.6) : 4;
}

export function itemSellPrice(kind: OfferKind, key: string): number {
  if (kind === "resource") return resourceSellPrice(RESOURCES[key as ResourceKey]);
  if (kind === "herb") return HERB_SELL_PRICE[key as CropKey] ?? 2;
  if (kind === "dish") return getDish(key)?.sellPrice ?? 4;
  if (kind === "pill") return Math.round(itemOfferValue("pill", key) * 1.2);
  return Math.round(itemOfferValue("scroll", key) * 1.2);
}

export function ownedCount(state: GameState, kind: OfferKind, key: string): number {
  if (kind === "resource") return state.resources[key as ResourceKey] ?? 0;
  if (kind === "herb") return state.herbs[key as CropKey] ?? 0;
  if (kind === "pill") return state.pills[key as PillKey] ?? 0;
  if (kind === "scroll") return state.scrolls[key as ScrollKey] ?? 0;
  return state.lifeSkills.dishes[key] ?? 0;
}

export function removeItems(state: GameState, kind: OfferKind, key: string, qty: number): GameState {
  if (kind === "resource") return { ...state, resources: { ...state.resources, [key]: (state.resources[key as ResourceKey] ?? 0) - qty } };
  if (kind === "herb") return { ...state, herbs: { ...state.herbs, [key]: (state.herbs[key as CropKey] ?? 0) - qty } };
  if (kind === "pill") return { ...state, pills: { ...state.pills, [key]: (state.pills[key as PillKey] ?? 0) - qty } };
  if (kind === "scroll") return { ...state, scrolls: { ...state.scrolls, [key]: (state.scrolls[key as ScrollKey] ?? 0) - qty } };
  return { ...state, lifeSkills: { ...state.lifeSkills, dishes: { ...state.lifeSkills.dishes, [key]: (state.lifeSkills.dishes[key] ?? 0) - qty } } };
}

/** Offer items at the Ancestral Shrine: Dao Rites XP + Devotion. */
export function offerItems(state: GameState, kind: OfferKind, key: string, qty: number): GameState | null {
  const n = Math.min(Math.floor(qty), ownedCount(state, kind, key));
  if (!(n > 0)) return null; // also refuses NaN, which would have made the stones NaN
  const lvl = skillLevel(state, "rites");
  const value = itemOfferValue(kind, key) * n * (1 + (lvl - 1) * 0.005) * (1 + skillOwnSpeed(state, "rites"));
  let next = removeItems(state, kind, key, n);
  next = {
    ...next,
    lifeSkills: {
      ...next.lifeSkills,
      devotion: Math.min(devotionCap(next), next.lifeSkills.devotion + value),
    },
  };
  next = countAction(next, "rites", n);
  // Materials come in at 1/GATHER_PACE of the first tuning, so each offering is worth that much more Rites XP:
  // offering what an hour of gathering brings still levels Rites about as fast as gathering (devotion unchanged).
  next = addSkillXp(next, "rites", Math.round(value * GATHER_PACE * skillXpMult(next, "rites")));
  next = rollPet(next, "rites", n * 3);
  return next;
}

/** Sell surplus to a city merchant. */
export function sellItems(state: GameState, kind: OfferKind, key: string, qty: number): GameState | null {
  const n = Math.min(Math.floor(qty), ownedCount(state, kind, key));
  if (!(n > 0)) return null; // also refuses NaN, which would have made the stones NaN
  const stones = itemSellPrice(kind, key) * n;
  const next = removeItems(state, kind, key, n);
  return { ...next, stones: next.stones + stones };
}

// --- Consumables -------------------------------------------------------------------------

/** Applies a dish / new pill / new talisman effect. */
export function applyConsumableEffect(
  state: GameState,
  effect: ConsumableEffect,
  source: BuffSource,
  itemId: string,
  label: string,
  now = Date.now()
): GameState {
  // Phase 8: pills are weakened by toxicity (and strengthened by a Fire root).
  const strength = source === "pill" ? pillStrengthOf(state) : 1;
  let next = { ...state };
  if (effect.qiPctOfMax) next = gainQi(next, Math.round(qiFromPct(state, effect.qiPctOfMax) * strength));
  if (effect.breakBonus) next.breakBonus = next.breakBonus + Math.round(effect.breakBonus * strength);
  if (effect.insight) next.insightPoints = next.insightPoints + effect.insight;
  const freeAcupoints = (effect.acupoints ?? 0) + (effect.meridian ?? 0) * 3;
  if (freeAcupoints > 0) next = openFreeAcupoints(next, freeAcupoints, label);
  if (effect.toxicity) {
    next = {
      ...next,
      cultivation: { ...next.cultivation, toxicity: Math.max(0, Math.min(100, next.cultivation.toxicity + effect.toxicity)) },
    };
  }
  if (effect.healInjury) next.injuryUntil = 0;
  if (effect.righteous) next.righteous = next.righteous + effect.righteous;
  if (effect.demon) next.demon = next.demon + effect.demon;
  if (effect.buff) {
    const buffs = next.lifeSkills.buffs.filter((x) => x.source !== source && x.endsAt > now);
    buffs.push({ source, itemId, label, effects: effect.buff.effects, endsAt: now + effect.buff.minutes * 60000 });
    next = { ...next, lifeSkills: { ...next.lifeSkills, buffs } };
  }
  return next;
}

export function eatDish(state: GameState, dishId: string): GameState | null {
  const dish = getDish(dishId);
  if (!dish || (state.lifeSkills.dishes[dishId] ?? 0) <= 0) return null;
  let next = removeItems(state, "dish", dishId, 1);
  if (dish.effect) next = applyConsumableEffect(next, dish.effect, "dish", dish.id, dish.name);
  return { ...next, log: log(next.log, next.day, `Ate ${dish.name}.`) };
}

export function setProvisionDish(state: GameState, dishId: string | null): GameState {
  return { ...state, lifeSkills: { ...state.lifeSkills, provisionDishId: dishId } };
}

// -----------------------------------------------------------------------------
// Production (timed jobs)
// -----------------------------------------------------------------------------

export interface CraftPlan {
  station: JobStation;
  skill: CraftingSkillId;
  label: string;
  /** Milliseconds per unit with every speed bonus. */
  unitMs: number;
  unitCost: JobUnitCost;
  xp: number;
  /** Null if allowed, otherwise why not (plain text). */
  blocked: string | null;
}

export const STATION_SKILL: Partial<Record<JobStation, CraftingSkillId>> = {
  alchemy: "alchemy",
  forge: "forging",
  scribe: "scribing",
  cooking: "cooking",
  tempering: "tempering",
};

export function planCraft(state: GameState, station: JobStation, targetId: string): CraftPlan | null {
  const skill = STATION_SKILL[station];
  if (!skill) return null;
  const b = heldRates?.bonuses ?? collectLifeBonuses(state);
  // A Swift speciality (game/speciality.ts) takes its share off every round of the craft, after every other bonus.
  // The hall's master speeds its own work (data/sectBuildings.ts HALL_WORK).
  const speed = (craftSpeedMult(state, skill, b) * hallWorkMult(state, STATION_BUILDING[station] ?? "")) / specialityTimeMult(state, skill);
  const lvl = skillLevel(state, skill);
  const need = (req: number) => (lvl < req ? `Needs ${SKILL_DEFS[skill].name} Lv.${req}` : null);
  const bld = (id: string) => state.buildings?.[id] ?? 0;
  // Outgrown recipes teach less (data/skills/xp.ts outgrownXpMult).
  const fade = (xp: number, req: number) => Math.max(1, Math.round(xp * outgrownXpMult(lvl, req)));

  if (station === "alchemy") {
    const p = PILLS.find((x) => x.key === targetId);
    if (!p) return null;
    return {
      station, skill, label: p.name,
      unitMs: Math.round(brewDurationMs(p.minAlchemyLevel, bld("alchemy_hall")) / speed),
      unitCost: { herbs: p.recipe, resources: p.materials },
      xp: fade(p.xp, p.reqSkillLevel),
      blocked: need(p.reqSkillLevel),
    };
  }
  if (station === "forge") {
    const tool = getTool(targetId);
    if (tool) {
      return {
        station, skill, label: tool.name,
        unitMs: Math.round(forgeDurationMs(Math.min(4, tool.tier - 1), bld("artifact_forge")) / speed),
        unitCost: { stones: tool.stones, resources: tool.materials },
        xp: fade(tool.xp, tool.reqForging),
        blocked: need(tool.reqForging) ?? (isOwnMake(state, tool.id) ? "Already owned" : null),
      };
    }
    const r = FORGE_RECIPES.find((x) => x.id === targetId);
    if (!r) return null;
    return {
      station, skill, label: r.name,
      unitMs: Math.round(forgeDurationMs(r.minForgeLevel, bld("artifact_forge")) / speed),
      unitCost: { stones: r.costStones, resources: r.materials },
      xp: fade(r.xp, r.reqSkillLevel),
      blocked:
        r.cityExclusive && !state.unlockedRecipes.includes(r.id)
          ? "Blueprint sold in a city"
          : bld("artifact_forge") < r.minForgeLevel
          ? `Needs Forge Lv.${r.minForgeLevel}`
          : need(r.reqSkillLevel),
    };
  }
  if (station === "scribe") {
    const r = SCROLL_RECIPES.find((x) => x.key === targetId);
    if (!r) return null;
    return {
      station, skill, label: r.name,
      unitMs: Math.round(scribeDurationMs(r.minWorkshopLevel, bld("talisman_pavilion")) / speed),
      unitCost: { stones: r.costStones, resources: r.materials },
      xp: fade(r.xp, r.reqSkillLevel),
      blocked: bld("talisman_pavilion") < r.minWorkshopLevel ? `Needs Workshop Lv.${r.minWorkshopLevel}` : need(r.reqSkillLevel),
    };
  }
  if (station === "cooking") {
    const d = DISHES.find((x) => x.id === targetId);
    if (!d) return null;
    return {
      station, skill, label: d.name,
      unitMs: Math.round((dishDurationSec(d) * 1000 * stationLevelMult(bld("spirit_kitchen"))) / speed),
      unitCost: { resources: d.materials, herbs: d.herbs },
      xp: fade(autoXpDish(d.id), d.reqLevel),
      blocked: need(d.reqLevel),
    };
  }
  if (station === "tempering") {
    const d = TEMPERING_SESSIONS.find((x) => x.id === targetId);
    if (!d) return null;
    return {
      station, skill, label: d.name,
      unitMs: Math.round((temperingDurationSec(d) * 1000 * stationLevelMult(bld("martial_arena"))) / speed),
      unitCost: { stones: d.stones, resources: d.materials },
      xp: fade(temperingXpFor(d.id), d.reqLevel),
      blocked: need(d.reqLevel),
    };
  }
  return null;
}

function autoXpDish(id: string): number {
  const d = DISHES.find((x) => x.id === id);
  return d ? dishXp(d) : 0;
}
function temperingXpFor(id: string): number {
  const d = TEMPERING_SESSIONS.find((x) => x.id === id);
  return d ? temperingXp(d) : 0;
}

/** Chance one unit of this recipe fails at this station right now (data/skills/failure.ts): never at
 *  stations without a failure rule. */
export function craftFailChance(state: GameState, station: JobStation, targetId: string, focused = false): number {
  const rule = FAIL_RULES[station];
  const skill = STATION_SKILL[station];
  if (!rule || !skill) return 0;
  const req =
    station === "cooking"
      ? DISHES.find((d) => d.id === targetId)?.reqLevel
      : station === "alchemy"
      ? PILLS.find((p) => p.key === targetId)?.reqSkillLevel
      : station === "scribe"
      ? SCROLL_RECIPES.find((r) => r.key === targetId)?.reqSkillLevel
      : undefined;
  if (req === undefined) return 0;
  // A Sure hand speciality (game/speciality.ts) halves it.
  return failChance(station, skillLevel(state, skill), req, stationBuildingLevel(state, station), focused) * specialityFailMult(state, skill);
}

/** A Thrifty speciality (game/speciality.ts): now and then a finished round gives its herbs and materials back (not
 *  its Spirit Stones). The same state when it doesn't; no number is drawn without the speciality. */
export function thriftReturn(state: GameState, job: Pick<TimedJob, "station" | "unitCost">): GameState {
  const skill = STATION_SKILL[job.station];
  const cost = job.unitCost;
  if (!skill || !cost || !(cost.resources || cost.herbs)) return state;
  const p = specialityThrift(state, skill);
  if (!(p > 0) || Math.random() >= p) return state;
  return payCost(state, { resources: cost.resources, herbs: cost.herbs }, 1, +1);
}

/** The level from which this recipe never fails, or null if it can't. */
export function craftSureLevel(station: JobStation, targetId: string): number | null {
  if (!FAIL_RULES[station]) return null;
  const req =
    station === "cooking"
      ? DISHES.find((d) => d.id === targetId)?.reqLevel
      : station === "alchemy"
      ? PILLS.find((p) => p.key === targetId)?.reqSkillLevel
      : SCROLL_RECIPES.find((r) => r.key === targetId)?.reqSkillLevel;
  return req === undefined ? null : sureLevel(station, req);
}

/** How many units of `cost` the player can pay for. */
export function affordableUnits(state: GameState, cost: JobUnitCost): number {
  let n = Infinity;
  if (cost.stones) n = Math.min(n, Math.floor(state.stones / cost.stones));
  for (const [k, v] of Object.entries(cost.resources ?? {}) as [ResourceKey, number][]) {
    if (v > 0) n = Math.min(n, Math.floor((state.resources[k] ?? 0) / v));
  }
  for (const [k, v] of Object.entries(cost.herbs ?? {}) as [CropKey, number][]) {
    if (v > 0) n = Math.min(n, Math.floor((state.herbs[k] ?? 0) / v));
  }
  return n === Infinity ? 999 : n;
}

function payCost(state: GameState, cost: JobUnitCost, times: number, sign = -1): GameState {
  const resources = { ...state.resources };
  for (const [k, v] of Object.entries(cost.resources ?? {}) as [ResourceKey, number][]) {
    resources[k] = (resources[k] ?? 0) + sign * v * times;
  }
  const herbs = { ...state.herbs };
  for (const [k, v] of Object.entries(cost.herbs ?? {}) as [CropKey, number][]) {
    herbs[k] = (herbs[k] ?? 0) + sign * v * times;
  }
  return { ...state, resources, herbs, stones: state.stones + sign * (cost.stones ?? 0) * times };
}

/** Queues a crafting job of `count` units. Returns null if not allowed / not affordable / queue full. */
export function startCraft(state: GameState, station: JobStation, targetId: string, count = 1, now = Date.now()): GameState | null {
  const plan = planCraft(state, station, targetId);
  if (!plan || plan.blocked) return null;
  if (stationFull(state, station)) return null;
  const isTool = station === "forge" && Boolean(getTool(targetId));
  const max = isTool ? 1 : isBulkStation(station) ? bulkOrderUnits(plan.unitMs) : station === "forge" ? forgeOrderUnits(plan.unitMs, state) : stationBatchMax(station, state);
  const n = Math.max(1, Math.min(Math.floor(count), max, affordableUnits(state, plan.unitCost)));
  if (affordableUnits(state, plan.unitCost) < 1) return null;
  // A tool already queued can't be queued twice.
  if (isTool && (state.jobs ?? []).some((j) => j.targetId === targetId)) return null;
  const startAt = nextJobStart(state, station, now);
  const job = createJob(station, targetId, plan.label, plan.unitMs, startAt, undefined, { count: n, unitCost: plan.unitCost });
  const paid = payCost(state, plan.unitCost, n);
  return {
    ...paid,
    jobs: [...(paid.jobs ?? []), job],
    log: log(
      paid.log,
      paid.day,
      `${startAt > Date.now() + 500 ? "Queued" : "Started"} ${plan.label}${n > 1 ? ` ×${n}` : ""}.`
    ),
  };
}

/** Cancels a crafting job: finished units are kept, the rest is refunded. */
export function cancelJob(
  state: GameState,
  jobId: string,
  finishUnit: (s: GameState, job: TimedJob) => GameState,
  now = Date.now()
): GameState {
  const job = (state.jobs ?? []).find((j) => j.id === jobId);
  if (!job) return state;
  const count = job.count ?? 1;
  const due = job.startedAt > now ? 0 : jobUnitsDue(job, now);
  let next: GameState = state;
  for (let i = job.unitsDone ?? 0; i < due; i += 1) next = finishUnit(next, job);
  const refundUnits = count - Math.max(due, job.unitsDone ?? 0);
  if (job.unitCost && refundUnits > 0) next = payCost(next, job.unitCost, refundUnits, +1);
  const remaining = (next.jobs ?? []).filter((j) => j.id !== jobId);
  // Re-time the station's queue so the next job starts now.
  const stationJobs = remaining.filter((j) => j.station === job.station);
  let rechained = remaining;
  if (stationJobs.length > 0) {
    const first = stationJobs[0];
    const shifted = first.startedAt > now ? { ...first, startedAt: now, endsAt: now + first.durationMs } : first;
    // Always re-chain: cancelling an order in the middle of the queue left the ones after it waiting out its time.
    rechained = rechainStation(
      remaining.map((j) => (j.id === first.id ? shifted : j)),
      job.station
    );
  }
  return { ...next, jobs: rechained, log: log(next.log, next.day, `Cancelled ${job.label}.`) };
}

/** Finishes one unit of a Phase 7 crafting job (cooking, tempering, tools) + skill XP for the
 *  older stations. Returns null when the station isn't handled here. */
export function finishLifeCraftUnit(prev: GameState, job: TimedJob): GameState | null {
  const plan = planCraftForFinish(prev, job);
  if (job.station === "cooking") {
    const d = DISHES.find((x) => x.id === job.targetId);
    if (!d) return prev;
    // A second helping now and then: the cook's level, and a Plenty speciality (game/speciality.ts).
    const extra = (Math.random() < skillLevel(prev, "cooking") * 0.002 ? 1 : 0) + rollPlenty(prev, "cooking");
    let next: GameState = {
      ...prev,
      lifeSkills: { ...prev.lifeSkills, dishes: { ...prev.lifeSkills.dishes, [d.id]: (prev.lifeSkills.dishes[d.id] ?? 0) + 1 + extra } },
      discoveredIds: discover(prev.discoveredIds, [`dish:${d.id}`]),
    };
    next = countAction(next, "cooking", 1);
    next = addSkillXp(next, "cooking", Math.round(plan.xp * skillXpMult(next, "cooking")));
    return rollPet(next, "cooking", plan.unitSec, d.reqLevel);
  }
  if (job.station === "tempering") {
    let next = countAction(prev, "tempering", 1);
    next = addSkillXp(next, "tempering", Math.round(plan.xp * skillXpMult(next, "tempering")));
    return rollPet(next, "tempering", plan.unitSec);
  }
  if (job.station === "forge") {
    const tool = getTool(job.targetId);
    if (!tool) return null;
    const owned = prev.lifeSkills.toolsOwned.includes(tool.id) ? prev.lifeSkills.toolsOwned : [...prev.lifeSkills.toolsOwned, tool.id];
    const cur = getTool(prev.lifeSkills.equippedTools[tool.skill]);
    const autoEquip = (!cur || cur.tier < tool.tier) && skillLevel(prev, tool.skill) >= tool.reqSkill;
    let next: GameState = {
      ...prev,
      lifeSkills: {
        ...prev.lifeSkills,
        toolsOwned: owned,
        toolsBought: (prev.lifeSkills.toolsBought ?? []).filter((id) => id !== tool.id),
        equippedTools: autoEquip ? { ...prev.lifeSkills.equippedTools, [tool.skill]: tool.id } : prev.lifeSkills.equippedTools,
      },
      discoveredIds: discover(prev.discoveredIds, [`tool:${tool.id}`]),
      log: log(prev.log, prev.day, `Forged ${/^[AEIOU]/.test(tool.name) ? "an" : "a"} ${tool.name}${autoEquip ? " and equipped it" : ""}.`),
    };
    next = countAction(next, "forging", 1);
    next = addSkillXp(next, "forging", Math.round(tool.xp * skillXpMult(next, "forging")));
    return rollPet(next, "forging", plan.unitSec);
  }
  return null;
}

/** Extra skill XP / pets / counters for the original stations (alchemy, forge gear, scribing). */
export function afterClassicCraftUnit(prev: GameState, job: TimedJob): GameState {
  const skill = STATION_SKILL[job.station];
  if (!skill) return prev;
  const plan = planCraftForFinish(prev, job);
  let next = countAction(prev, skill, 1);
  if (skill === "alchemy") next = addSkillXp(next, "alchemy", Math.round(plan.xp * skillXpMult(next, "alchemy")));
  return rollPet(next, skill, plan.unitSec, recipeReq(job.station, job.targetId));
}

/** The skill level a recipe asks (pills, gear, talismans), for the outgrown share of an outfit roll. */
function recipeReq(station: JobStation, targetId: string): number | undefined {
  if (station === "alchemy") return PILLS.find((p) => p.key === targetId)?.reqSkillLevel;
  if (station === "scribe") return SCROLL_RECIPES.find((r) => r.key === targetId)?.reqSkillLevel;
  if (station === "forge") return FORGE_RECIPES.find((r) => r.id === targetId)?.reqSkillLevel;
  return undefined;
}

function planCraftForFinish(state: GameState, job: TimedJob): { xp: number; unitSec: number } {
  const plan = planCraft(state, job.station, job.targetId);
  const units = job.count ?? 1;
  return { xp: plan?.xp ?? 0, unitSec: job.durationMs / units / 1000 };
}

/** Owned tool ids that are better than what is equipped (for a "new tool" badge). */
export function bestOwnedTool(state: GameState, skill: GatheringSkillId) {
  return TOOLS.filter((t) => t.skill === skill && state.lifeSkills.toolsOwned.includes(t.id)).sort((a, b) => b.tier - a.tier)[0];
}

/** For the UI: what a skill is doing right now. */
export function currentActivity(state: GameState, skill: IdleSkillId, now = Date.now()): string | null {
  if (skill === "meditation") return getMeditationSpot(state.lifeSkills.meditationSpot).name;
  if (skill === "farming") {
    const planted = (state.plots ?? []).filter((p) => p.crop);
    if (planted.length === 0) return null;
    const ready = planted.filter((p) => p.endTime <= now).length;
    return ready > 0 ? `${ready} plot${ready > 1 ? "s" : ""} ready` : `${planted.length} plot${planted.length > 1 ? "s" : ""} growing`;
  }
  if (skill === "rites") {
    const n = state.lifeSkills.activeBlessings.length;
    return n > 0 ? `${n} blessing${n > 1 ? "s" : ""} ${blessingsDormant(state) ? "dormant" : "active"}` : null;
  }
  if (state.activeTask?.kind === "hunt" && (skill === "ironbody" || skill === "might" || skill === "vitality" || skill === state.martial?.style)) {
    return `Hunting ${findMonster(state.activeTask.monsterId)?.monster.name ?? ""}`.trim();
  }
  const node = state.activeTask?.kind === "gather" ? GATHERING_NODES.find((n) => n.id === gatherNodeId(state.activeTask)) : null;
  // Named by what is being gathered (Cloudpeak Bamboo), not the place.
  if (node && node.skill === skill) return RESOURCES[node.primaryDrop.key]?.name ?? node.name;
  const over = (state.lifeSkills.overseers as Record<string, { nodeId: string } | undefined>)[skill];
  const station = (Object.keys(STATION_SKILL) as JobStation[]).find((s) => STATION_SKILL[s] === skill);
  const job = station ? (state.jobs ?? []).find((j) => j.station === station && j.startedAt <= now) : null;
  if (job) return job.label;
  if (over) {
    // Everything they can work is stocked: they rest, and the line says why ("Lin Yue at rest · all stocked").
    const at = overseerTarget(state, skill as GatheringSkillId);
    return at ? `Overseer at ${at.name}` : "Overseer at rest · all stocked";
  }
  return null;
}
