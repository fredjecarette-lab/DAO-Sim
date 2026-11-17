import { useEffect, useMemo, useState } from "react";
import {
  Flame,
  Castle,
  Swords,
  HeartHandshake,
  Settings,
  Volume2,
  VolumeX,
  X,
  BookOpen,
  UserRound,
  Gem,
} from "lucide-react";
import {
  BUILDINGS,
  COSTUMES,
  CROPS,
  ENCOUNTERS,
  ORIGINS,
  PILLS,
  REALMS,
  REALM_TARGETS,
  SAVE_STORAGE_KEY,
  TECHNIQUES,
  TRAITS,
  TRAINING_MISSIONS,
  calculateEconomyRates,
  checkOptionRequirements,
  computeRomanceStage,
  createDailyQuests,
  defaultState,
  generateSectPulseEvent,
  getAlignment,
  getCompanionArrivalInfo,
  getCompanionRecruitSteps,
  getFlagDisplayName,
  getProtagonistPortraitUrl,
  getPublicFameTitle,
  isCostumeEligible,
  loadState,
  normalizeState,
  saveState,
  trimChatHistory,
} from "./data/gameData";
import { buildLocalGatheringTurn } from "./data/companionsRoster";
import {
  DAO_SKILLS,
  MAIDEN_QUESTLINES,
  getInsightRefineCost,
} from "./data/skillsAndQuests";
import {
  COMPANION_BOND_QUESTS,
  MAIN_STORY_CHAPTERS,
  evaluateStoryObjective,
  pickEligibleDispatch,
} from "./data/storyQuests";
import {
  SCENE_BACKDROPS,
  PivotalSceneData,
} from "./data/companionIllustrations";
import {
  FORGE_RECIPES,
  GATHERING_NODES,
  RESOURCES,
  SCROLL_RECIPES,
  SECRET_GROVES,
  createGearInstance,
  createInitialResources,
  createInitialScrolls,
  getGearSalvageEssence,
  getIdleSkillLevel,
  isCompanionFavoredGear,
  rollGearRarity,
} from "./data/craftingData";
import { generateSpiritWalkEncounter } from "./data/spiritWalkData";
import {
  CITIES,
  MAX_ACTIVE_OUTPOSTS,
  REALM_OUTPOSTS,
  SECT_HOME_TRAVEL_SEC,
  evaluateCampaignPrep,
  getCampaignStages,
  getLocationDisplayName,
} from "./data/worldData";
import {
  ChatMessage,
  CombatState,
  Companion,
  CropKey,
  DailyQuest,
  DialogueOption,
  DialogueTone,
  EquipSlot,
  GameState,
  GatheringOccasion,
  IdleSkillId,
  MerchantStockItem,
  MilestoneSceneDef,
  PillKey,
  ProtagonistPoseId,
  QuestActionType,
  ResourceKey,
  ScrollKey,
  SectPulseChoice,
  SectStyleId,
  StewardStationId,
  StoryDispatchEvent,
  TabId,
} from "./types/game";
import { sound } from "./utils/sound";
import { StatusPanel } from "./components/StatusPanel";
import { ActionCompassStrip } from "./components/ActionCompassStrip";
import {
  CultivateView,
  CultivateSubView,
  StoryFlashNotice,
} from "./components/CultivateView";
import { SectAndAlchemyView, SectSubView } from "./components/SectAndAlchemyView";
import { ExpeditionsView, ExpSubView } from "./components/ExpeditionsView";
import {
  CompanionsView,
  CompSubTab,
  RosterFilter,
} from "./components/CompanionsView";
import { ChroniclePanel } from "./components/ChroniclePanel";
import { SettingsModal } from "./components/SettingsModal";
import { SamsaraModal } from "./components/SamsaraModal";
import {
  RewardBurstKind,
  RewardFlyOverlay,
  emitRewardBurst,
  useAnimatedNumber,
} from "./components/RewardFlyOverlay";
import { CharacterCreatorModal } from "./components/CharacterCreatorModal";
import {
  AiFollowUpChoice,
  FullscreenDialogueModal,
} from "./components/FullscreenDialogueModal";
import { PivotalSceneModal } from "./components/PivotalSceneModal";
import { GameplayGuideModal } from "./components/GameplayGuideModal";
import { StoryDispatchModal } from "./components/StoryDispatchModal";
import { GuidedTourCard } from "./components/GuidedTourCard";
import { CharacterView, CharacterSubView } from "./components/CharacterView";
import { MinigameHost } from "./components/minigames/MinigameHost";
import {
  BreakthroughModal,
  BreakthroughOutcome,
  BreakthroughPerformance,
} from "./components/BreakthroughModal";
import {
  BREAKTHROUGH_TUNING,
  checkBreakthrough,
  consumeBreakthroughItems,
  finalBreakthroughChance,
} from "./data/breakthrough";
import {
  GARDEN_TUNING,
  emptyPlot,
  getSoilUpgrade,
  harvestPlot,
} from "./data/garden";
import {
  LIBRARY_STUDIES,
  TRAINING_DRILLS,
  canPay,
  getBuildingUpgradeCost,
  payCost,
} from "./data/sectBuildings";
import { craftParamsForJob } from "./components/minigames/craftIngredients";
import {
  MinigameId,
  MinigameParams,
  MinigameResult,
} from "./components/minigames/types";
import { ActiveJobsStrip } from "./components/JobProgressCard";
import {
  ACTION_TUNING,
  JobStation,
  STATION_MINIGAME,
  TimedJob,
  brewDurationMs,
  buildDurationMs,
  createJob,
  focusJob,
  forgeDurationMs,
  formatDuration,
  getJob,
  injuryDurationMs,
  scribeDurationMs,
  stationDurationMs,
} from "./data/timedActions";

/** AI free chat: messages per companion per calendar day that can still change stats. */
const AI_CHAT_STAT_LIMIT = 10;

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Adds cultivation time to the active technique's mastery counter. */
function addTechniqueMastery(prev: GameState, seconds: number): Record<string, number> {
  const id = prev.activeTechniqueId;
  const cur = prev.techniqueMastery ?? {};
  return { ...cur, [id]: (cur[id] ?? 0) + seconds };
}

function clampStat(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, val));
}

function appendLog(logs: string[], day: number, msg: string): string[] {
  const next = [`Day ${day}: ${msg}`, ...logs];
  return next.slice(0, 30);
}

function advanceQuestProgress(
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

function addDiscoveries(prevIds: string[], keys: string[]): string[] {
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

function stepGatheringAndStewards(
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

  if (prev.activeTask) {
    const node = GATHERING_NODES.find((n) => n.id === prev.activeTask?.nodeId);
    if (node) {
      const effectiveDur = Math.max(800, Math.round(node.durationMs / rates.gatherSpeedMult));
      const totalMs = prev.activeTask.progressMs + elapsedMs;
      const completedCycles = Math.min(500, Math.floor(totalMs / effectiveDur));
      const remMs = totalMs % effectiveDur;

      if (completedCycles > 0) {
        nextResources = { ...nextResources };
        nextSkillXp = { ...nextSkillXp };
        const foundKeys: string[] = [];

        for (let i = 0; i < completedCycles; i++) {
          const span = node.primaryDrop.max - node.primaryDrop.min + 1;
          const amt = node.primaryDrop.min + Math.floor(Math.random() * span);
          nextResources[node.primaryDrop.key] =
            (nextResources[node.primaryDrop.key] ?? 0) + amt;
          foundKeys.push(`res:${node.primaryDrop.key}`);

          if (node.bonusDrop && Math.random() < node.bonusDrop.chance) {
            const bSpan = node.bonusDrop.max - node.bonusDrop.min + 1;
            const bAmt = node.bonusDrop.min + Math.floor(Math.random() * bSpan);
            nextResources[node.bonusDrop.key] =
              (nextResources[node.bonusDrop.key] ?? 0) + bAmt;
            foundKeys.push(`res:${node.bonusDrop.key}`);
          }
        }
        nextSkillXp[node.skill] =
          (nextSkillXp[node.skill] ?? 0) +
          Math.round(node.xp * completedCycles * rates.skillBonuses.skillXpMult);
        nextDiscovered = addDiscoveries(nextDiscovered, foundKeys);
        nextDailyQuests = advanceQuestProgress(nextDailyQuests, "gather", completedCycles);
      }

      nextActiveTask = { ...prev.activeTask, progressMs: remMs };
    }
  }

  if (runStewardPulse) {
    const now = Date.now();
    const stewardBonus = rates.skillBonuses.stewardBonusRank ?? 0;

    // Garden Steward: auto-harvest ripe plots & auto-replant/water
    if (prev.stewards?.garden) {
      let harvestedAny = 0;
      const updatedHerbs = { ...nextHerbs };
      const updatedSeeds = { ...nextSeeds };
      const herbTerraceLvl = prev.buildings.herb_terrace ?? 0;
      const doubleChance = herbTerraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus;

      nextPlots = prev.plots.map((p) => {
        const soil = p.level ?? 0;
        if (p.crop && now >= p.endTime) {
          const res = harvestPlot(p, herbTerraceLvl, doubleChance);
          if (res) {
            updatedHerbs[res.crop] = (updatedHerbs[res.crop] ?? 0) + res.herbs;
            updatedSeeds[res.crop] = (updatedSeeds[res.crop] ?? 0) + res.seedBack;
            harvestedAny += res.herbs;
          }
          // Replant selected seed if available
          const seedKey = prev.selectedSeed;
          if ((updatedSeeds[seedKey] ?? 0) > 0) {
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
        if (!p.crop && (updatedSeeds[prev.selectedSeed] ?? 0) > 0) {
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
          harvested: (nextCounters?.harvested ?? 0) + harvestedAny,
        };
        nextDailyQuests = advanceQuestProgress(nextDailyQuests, "harvest", harvestedAny);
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

    // Mining Overseer
    if (prev.stewards?.mining) {
      const miningLvl = getIdleSkillLevel(nextSkillXp.mining ?? 0);
      const oreKey: ResourceKey = miningLvl >= 5 ? "cold_iron" : "copper_ore";
      const extraOre = stewardBonus > 0 && Math.random() < stewardBonus * 0.25 ? 1 : 0;
      nextResources = {
        ...nextResources,
        [oreKey]: (nextResources[oreKey] ?? 0) + 1 + extraOre,
        ...(Math.random() < 0.35 + stewardBonus * 0.08
          ? { spirit_quartz: (nextResources.spirit_quartz ?? 0) + 1 }
          : {}),
      };
      nextDiscovered = addDiscoveries(nextDiscovered, [`res:${oreKey}`]);
    }

    // Wilds Warden
    if (prev.stewards?.wilds) {
      const loggingLvl = getIdleSkillLevel(nextSkillXp.logging ?? 0);
      const woodKey: ResourceKey = loggingLvl >= 5 ? "ironwood" : "spirit_bamboo";
      const extraWood = stewardBonus > 0 && Math.random() < stewardBonus * 0.25 ? 1 : 0;
      nextResources = {
        ...nextResources,
        [woodKey]: (nextResources[woodKey] ?? 0) + 1 + extraWood,
        ...(Math.random() < 0.45 + stewardBonus * 0.08
          ? { beast_hide: (nextResources.beast_hide ?? 0) + 1 }
          : {}),
        ...(Math.random() < 0.35 + stewardBonus * 0.08
          ? { spirit_ink: (nextResources.spirit_ink ?? 0) + 1 }
          : {}),
      };
      nextDiscovered = addDiscoveries(nextDiscovered, [`res:${woodKey}`]);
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
      const completedCycles = Math.min(300, Math.floor(totalMs / cycleMs));
      const remMs = totalMs % cycleMs;

      if (completedCycles > 0) {
        if (nextResources === prev.resources) nextResources = { ...nextResources };
        const pKey = outpost.primaryDrop.key;
        nextResources[pKey] =
          (nextResources[pKey] ?? 0) + outpost.primaryDrop.qty * completedCycles;
        const foundKeys = [`res:${pKey}`];

        if (outpost.secondaryDrop) {
          let secEarned = 0;
          for (let i = 0; i < completedCycles; i += 1) {
            if (Math.random() < outpost.secondaryDrop.chance) {
              secEarned += outpost.secondaryDrop.qty;
            }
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

  return {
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
}

function stepTravel(prev: GameState, now: number): GameState {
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
function finishJob(prev: GameState, job: TimedJob): GameState {
  const focusNote = job.focused ? " (Focused)" : "";
  if (job.station === "alchemy") {
    const def = PILLS.find((p) => p.key === job.targetId);
    if (!def) return prev;
    const type = def.key;
    const rates = calculateEconomyRates(prev);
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
    const rates = calculateEconomyRates(prev);
    const forgeLvl = prev.buildings.artifact_forge ?? 0;
    const skillLvl = getIdleSkillLevel(prev.skillXp.forging ?? 0);
    const rarity = rollGearRarity(
      forgeLvl,
      skillLvl,
      Boolean(prev.stewards.workshop),
      rates.skillBonuses.rareForgeBonus
    );
    const item = createGearInstance(recipe, rarity);
    return {
      ...prev,
      skillXp: {
        ...prev.skillXp,
        forging:
          (prev.skillXp.forging ?? 0) + Math.round(recipe.xp * rates.skillBonuses.skillXpMult),
      },
      inventoryGear: [item, ...prev.inventoryGear],
      counters: { ...prev.counters, forged: (prev.counters?.forged ?? 0) + 1 },
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "forge", 1),
      discoveredIds: addDiscoveries(prev.discoveredIds, [`recipe:${recipe.id}`]),
      log: appendLog(
        prev.log,
        prev.day,
        `Forged [${item.rarity}] ${item.name} (+${item.stats.power} Power)${focusNote}!`
      ),
    };
  }
  if (job.station === "scribe") {
    const recipe = SCROLL_RECIPES.find((r) => r.key === job.targetId);
    if (!recipe) return prev;
    const key = recipe.key;
    const rates = calculateEconomyRates(prev);
    return {
      ...prev,
      scrolls: { ...prev.scrolls, [key]: (prev.scrolls[key] ?? 0) + 1 },
      skillXp: {
        ...prev.skillXp,
        scribing:
          (prev.skillXp.scribing ?? 0) + Math.round(recipe.xp * rates.skillBonuses.skillXpMult),
      },
      counters: { ...prev.counters, scribed: (prev.counters?.scribed ?? 0) + 1 },
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "scribe", 1),
      discoveredIds: addDiscoveries(prev.discoveredIds, [`scroll:${key}`]),
      log: appendLog(prev.log, prev.day, `Scribed ${recipe.name}${focusNote}.`),
    };
  }
  if (job.station === "library") {
    const def = LIBRARY_STUDIES.find((d) => d.id === job.targetId);
    if (!def) return prev;
    const rates = calculateEconomyRates(prev);
    const r = def.reward;
    const techId = prev.activeTechniqueId;
    const skillXp = r.skillXp
      ? {
          ...prev.skillXp,
          [r.skillXp.skill]:
            (prev.skillXp[r.skillXp.skill] ?? 0) +
            Math.round(r.skillXp.amount * rates.skillBonuses.skillXpMult),
        }
      : prev.skillXp;
    const parts: string[] = [];
    if (r.insight) parts.push(`+${r.insight} Dao Insight`);
    if (r.masterySec) parts.push(`+${Math.round(r.masterySec / 60)} min mastery`);
    if (r.skillXp) parts.push(`+${r.skillXp.amount} ${r.skillXp.skill} XP`);
    return {
      ...prev,
      insightPoints: prev.insightPoints + (r.insight ?? 0),
      techniqueMastery: r.masterySec
        ? {
            ...prev.techniqueMastery,
            [techId]: (prev.techniqueMastery?.[techId] ?? 0) + r.masterySec,
          }
        : prev.techniqueMastery,
      skillXp,
      log: appendLog(prev.log, prev.day, `Finished studying ${def.name} (${parts.join(", ")})${focusNote}.`),
    };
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
    return {
      ...prev,
      buildings: { ...prev.buildings, [def.id]: nextLvl },
      fame: { ...prev.fame, influence: prev.fame.influence + 4 },
      log: appendLog(prev.log, prev.day, `${def.name} ${lvl === 0 ? "constructed" : "upgraded"} to Lv.${nextLvl}${focusNote}.`),
    };
  }
  return prev;
}

/** Completes every job whose timer has run out. Returns the same object if nothing finished. */
function completeFinishedJobs(prev: GameState, now: number): GameState {
  const jobs = prev.jobs ?? [];
  if (!jobs.some((j) => j.endsAt <= now)) return prev;
  let next: GameState = { ...prev, jobs: jobs.filter((j) => j.endsAt > now) };
  for (const job of jobs) {
    if (job.endsAt <= now) next = finishJob(next, job);
  }
  return next;
}

function queueRewardBurst(kind: RewardBurstKind, amount: number, delayMs = 0) {
  if (amount <= 0) return;
  window.setTimeout(() => emitRewardBurst(kind, amount), delayMs);
}

export default function App() {
  const [game, setGame] = useState<GameState>(() => loadState());
  const [currentTab, setCurrentTab] = useState<TabId>("cultivate");
  const [cultivateSubView, setCultivateSubView] =
    useState<CultivateSubView>("abode");
  const [sectSubView, setSectSubView] = useState<SectSubView>("city");
  const [characterSubView, setCharacterSubView] =
    useState<CharacterSubView>("profile");
  const [breakthroughOpen, setBreakthroughOpen] = useState(false);
  const [minigame, setMinigame] = useState<{
    id: MinigameId;
    title: string;
    bonusLabel: string;
    params?: MinigameParams;
    autoCloseMs?: number;
    onDone: (result: MinigameResult) => void;
  } | null>(null);
  const [compSubTab, setCompSubTab] = useState<CompSubTab>("roster");
  const [compRosterFilter, setCompRosterFilter] = useState<RosterFilter>(() =>
    game.companions.some((c) => c.recruited && !c.staysInDomain)
      ? "active"
      : "visitors"
  );
  const [expSubView, setExpSubView] = useState<ExpSubView>("raids");

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [samsaraOpen, setSamsaraOpen] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState<boolean>(
    () => !game.protagonist.customized
  );
  const [guideOpen, setGuideOpen] = useState(false);
  const [pivotalScene, setPivotalScene] = useState<PivotalSceneData | null>(null);
  const [muted, setMuted] = useState(false);

  const [offlineGainNotice, setOfflineGainNotice] = useState<{
    elapsedText: string;
    qiGained: number;
    stonesGained: number;
    combatSummary?: string;
  } | null>(null);

  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [companionPageId, setCompanionPageId] = useState<string | null>(null);
  const [aiFollowUps, setAiFollowUps] = useState<Record<string, AiFollowUpChoice[]>>({});

  // Reset open companion page when switching away from the Companions tab so returning lands on the roster.
  useEffect(() => {
    if (currentTab !== "companions") {
      setCompanionPageId(null);
    }
  }, [currentTab]);

  // Each time a companion's chat opens, advance their illustration rotation.
  useEffect(() => {
    if (!activeChatId) return;
    setGame((prev) => ({
      ...prev,
      companionArtRotation: {
        ...prev.companionArtRotation,
        [activeChatId]: (prev.companionArtRotation?.[activeChatId] ?? 0) + 1,
      },
    }));
  }, [activeChatId]);
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [isGeneratingFate, setIsGeneratingFate] = useState(false);
  const [fateError, setFateError] = useState<string | null>(null);
  const [isHostingGathering, setIsHostingGathering] = useState(false);
  const [gatheringError, setGatheringError] = useState<string | null>(null);
  const [activeDispatch, setActiveDispatch] = useState<StoryDispatchEvent | null>(null);
  const [storyFlash, setStoryFlash] = useState<StoryFlashNotice | null>(null);

  // Calculate offline idle gains (plus background idle combat) once on initial mount
  useEffect(() => {
    const now = Date.now();
    const elapsedSec = Math.floor((now - game.lastTickAt) / 1000);
    const hasIdleCombat =
      game.activeCombat?.outcome === "ongoing" &&
      game.activeCombat.autoBattle !== false;

    if (elapsedSec >= 20 || (hasIdleCombat && elapsedSec >= 2)) {
      const cappedSec = Math.min(elapsedSec, 8 * 3600);
      const rates = calculateEconomyRates(game);
      const realm = REALMS[game.realmIndex] ?? REALMS[0];
      const rawQi = Math.floor(rates.qiPerSec * cappedSec);
      const rawStones = Math.floor(rates.stonesPerSec * cappedSec);
      const qiGained = Math.min(realm.maxQi - game.qi, rawQi);

      const mins = Math.floor(cappedSec / 60);
      const elapsedText =
        mins >= 60
          ? `${Math.floor(mins / 60)}h ${mins % 60}m`
          : mins > 0
          ? `${mins}m`
          : `${cappedSec}s`;

      let combatSummary: string | undefined;
      if (hasIdleCombat && game.activeCombat) {
        const stepSec = (game.activeCombat.speed ?? 1) === 2 ? 0.5 : 0.95;
        const maxRounds = Math.min(180, Math.floor(cappedSec / stepSec));
        if (maxRounds > 0) {
          let sim: GameState = game;
          let roundsDone = 0;
          for (let i = 0; i < maxRounds; i += 1) {
            if (!sim.activeCombat || sim.activeCombat.outcome !== "ongoing") break;
            sim = runCombatRound(sim, undefined, true);
            roundsDone += 1;
          }
          if (roundsDone > 0) {
            combatSummary =
              sim.activeCombat?.outcome === "victory"
                ? `Idle battle won in ${roundsDone} background rounds!`
                : sim.activeCombat?.outcome === "defeat"
                ? `Idle battle ended in defeat after ${roundsDone} background rounds.`
                : `Idle battle advanced +${roundsDone} rounds.`;
          }
        }
      }

      if (qiGained > 0 || rawStones > 0 || combatSummary) {
        setOfflineGainNotice({
          elapsedText,
          qiGained: Math.max(0, qiGained),
          stonesGained: rawStones,
          combatSummary,
        });
      }

      setGame((prev) => {
        const r = REALMS[prev.realmIndex] ?? REALMS[0];
        let next: GameState = {
          ...prev,
          qi: Math.min(r.maxQi, prev.qi + Math.max(0, qiGained)),
          stones: prev.stones + rawStones,
          techniqueMastery: addTechniqueMastery(prev, cappedSec),
          lastTickAt: now,
        };
        next = stepGatheringAndStewards(next, cappedSec * 1000, false);
        if (next.activeCombat?.outcome === "ongoing" && next.activeCombat.autoBattle !== false) {
          const stepSec = (next.activeCombat.speed ?? 1) === 2 ? 0.5 : 0.95;
          const maxRounds = Math.min(180, Math.floor(cappedSec / stepSec));
          for (let i = 0; i < maxRounds; i += 1) {
            if (!next.activeCombat || next.activeCombat.outcome !== "ongoing") break;
            next = runCombatRound(next, undefined, true);
          }
        }
        return stepTravel(completeFinishedJobs(next, now), now);
      });
    } else {
      // Timed actions that finished while the app was closed
      setGame((prev) => stepTravel(completeFinishedJobs(prev, now), now));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real-time 1-second Idle Tick (Qi, Stones, Gathering Progress & 10s Steward Pulse)
  useEffect(() => {
    let secCount = 0;
    const id = window.setInterval(() => {
      secCount += 1;
      const runSteward = secCount % 10 === 0;
      const tickNow = Date.now();
      setGame((prev) => {
        const rates = calculateEconomyRates(prev);
        const r = REALMS[prev.realmIndex] ?? REALMS[0];
        const nextQi = Math.min(r.maxQi, prev.qi + rates.qiPerSec);
        const nextStones = prev.stones + rates.stonesPerSec;
        const baseTick: GameState = {
          ...prev,
          qi: nextQi,
          stones: nextStones,
          techniqueMastery: addTechniqueMastery(prev, 1),
          lastTickAt: tickNow,
        };
        return stepTravel(
          completeFinishedJobs(
            stepGatheringAndStewards(baseTick, 1000, runSteward),
            tickNow
          ),
          tickNow
        );
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    saveState(game);
  }, [game]);

  // Autonomous Living Sect Pulse events every 45s
  useEffect(() => {
    const id = window.setInterval(() => {
      setGame((prev) => {
        const unresolved = prev.livingEvents.filter((e) => !e.resolved).length;
        if (unresolved >= 2) return prev;
        const ev = generateSectPulseEvent(prev.companions, prev.day);
        if (!ev) return prev;
        return {
          ...prev,
          livingEvents: [ev, ...prev.livingEvents].slice(0, 10),
        };
      });
    }, 45000);
    return () => window.clearInterval(id);
  }, []);

  // Gentle Mountain Rumor dispatches every 3 minutes (never interrupts via auto-popup)
  useEffect(() => {
    const id = window.setInterval(() => {
      setGame((prev) => {
        if (!prev.protagonist.customized) return prev;
        if ((prev.pendingDispatches?.length ?? 0) >= 1) return prev;
        const ev = pickEligibleDispatch(prev);
        if (!ev) return prev;
        return {
          ...prev,
          pendingDispatches: [...(prev.pendingDispatches ?? []), ev],
        };
      });
    }, 180000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-dismiss chronicle blossom notice cleanly after 6.5s
  useEffect(() => {
    if (!storyFlash) return;
    const id = window.setTimeout(() => setStoryFlash(null), 6500);
    return () => window.clearTimeout(id);
  }, [storyFlash]);

  const realm = REALMS[game.realmIndex] ?? REALMS[0];
  const alignment = useMemo(
    () => getAlignment(game.righteous, game.demon),
    [game.righteous, game.demon]
  );
  const publicTitle = useMemo(() => getPublicFameTitle(game), [game]);
  const economy = useMemo(() => calculateEconomyRates(game), [game]);
  const animatedHeaderStones = useAnimatedNumber(Math.floor(game.stones), 460);
  const protagonistPortraitUrl = getProtagonistPortraitUrl(
    economy.costume.id,
    game.protagonist.poseId
  );

  // Organic Auto-Blossom for non-choice Main Story Stages (no dry tab-hunting required)
  useEffect(() => {
    const ch = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
    const bt = ch?.beats[game.storyBeatIndex];
    if (!ch || !bt) return;
    if (bt.choices && bt.choices.length > 0) return;
    if (!evaluateStoryObjective(bt, game, economy.playerPower).met) return;

    sound.breakthrough();
    queueRewardBurst("stones", bt.rewardStones, 0);
    queueRewardBurst("insight", bt.rewardInsight, 110);
    setStoryFlash({
      title: bt.title,
      chapterTitle: ch.title,
      text: bt.narrator,
      rewardLine: `+${bt.rewardInsight} Dao Insight · +${bt.rewardStones.toLocaleString()} Spirit Stones`,
    });

    setGame((prev) => {
      const pCh = MAIN_STORY_CHAPTERS[prev.storyChapterIndex];
      const pBt = pCh?.beats[prev.storyBeatIndex];
      if (!pCh || !pBt || (pBt.choices && pBt.choices.length > 0)) return prev;

      const nextHerbs = { ...prev.herbs };
      if (pBt.rewardHerbs) {
        (Object.entries(pBt.rewardHerbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] = (nextHerbs[k] ?? 0) + amt;
        });
      }
      const nextSeeds = { ...prev.seeds };
      if (pBt.rewardSeeds) {
        (Object.entries(pBt.rewardSeeds) as [CropKey, number][]).forEach(([k, amt]) => {
          nextSeeds[k] = (nextSeeds[k] ?? 0) + amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (pBt.rewardResources) {
        (Object.entries(pBt.rewardResources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] = (nextResources[k] ?? 0) + amt;
        });
      }
      const nextPills = { ...prev.pills };
      if (pBt.rewardPills) {
        (Object.entries(pBt.rewardPills) as [PillKey, number][]).forEach(([k, amt]) => {
          nextPills[k] = (nextPills[k] ?? 0) + amt;
        });
      }
      const nextScrolls = { ...prev.scrolls };
      if (pBt.rewardScrolls) {
        (Object.entries(pBt.rewardScrolls) as [ScrollKey, number][]).forEach(([k, amt]) => {
          nextScrolls[k] = (nextScrolls[k] ?? 0) + amt;
        });
      }

      let nextChapterIdx = prev.storyChapterIndex;
      let nextBeatIdx = prev.storyBeatIndex + 1;
      if (nextBeatIdx >= pCh.beats.length) {
        nextChapterIdx = prev.storyChapterIndex + 1;
        nextBeatIdx = 0;
      }

      return {
        ...prev,
        stones: prev.stones + pBt.rewardStones,
        insightPoints: prev.insightPoints + pBt.rewardInsight,
        herbs: nextHerbs,
        seeds: nextSeeds,
        resources: nextResources,
        pills: nextPills,
        scrolls: nextScrolls,
        storyChapterIndex: nextChapterIdx,
        storyBeatIndex: nextBeatIdx,
        log: appendLog(
          prev.log,
          prev.day,
          `Chronicle Blossomed [${pBt.title}]: +${pBt.rewardInsight} Dao Insight, +${pBt.rewardStones} Stones.`
        ),
      };
    });
  }, [
    game.storyChapterIndex,
    game.storyBeatIndex,
    game.realmIndex,
    game.counters,
    game.buildings,
    game.companions,
    game.realmStatus,
    game.inventoryGear.length,
    game.skillXp,
    economy.playerPower,
  ]);

  const toggleSound = () => {
    const next = !muted;
    sound.muted = next;
    setMuted(next);
  };

  const handleActionJump = (tab: TabId, subTab?: string) => {
    // Skill trees & techniques used to live under Cultivate; route old links to Character.
    if (tab === "cultivate" && (subTab === "skills" || subTab === "techniques")) {
      tab = "character";
    }
    setCurrentTab(tab);
    if (tab === "cultivate" && subTab) {
      setCultivateSubView(subTab as CultivateSubView);
    } else if (tab === "character" && subTab) {
      setCharacterSubView(subTab as CharacterSubView);
    } else if (tab === "sect" && subTab) {
      setSectSubView(subTab as SectSubView);
    } else if (tab === "expeditions" && subTab) {
      setExpSubView(subTab as ExpSubView);
    } else if (tab === "companions") {
      if (subTab === "pavilion" || subTab === "pulse") {
        setCompSubTab(subTab);
      } else {
        setCompSubTab("roster");
        if (subTab === "visitors" || subTab === "active" || subTab === "upcoming" || subTab === "domains") {
          setCompRosterFilter(subTab);
        }
      }
    }
  };

  const arrivedVisitorsCount = useMemo(
    () =>
      game.companions.filter(
        (c) =>
          getCompanionArrivalInfo(
            c,
            game.buildings,
            game.realmIndex,
            game.realmStatus
          ).arrived
      ).length,
    [game.companions, game.buildings, game.realmIndex, game.realmStatus]
  );

  // --- Cultivation Actions & Spirit Walk ---
  // Active cultivation: every meditation is a short qi-meter minigame.
  // A hit gives +activeBonus Qi (more for a perfect release); a miss still gives base Qi.
  const handleMeditate = () => {
    if (minigame) return;
    setMinigame({
      id: "cultivate",
      title: "Meditate",
      bonusLabel: `+${Math.round(ACTION_TUNING.activeBonus * 100)}% Qi from this meditation`,
      params: { difficulty: Math.min(0.8, game.realmIndex * 0.06) },
      autoCloseMs: 1100,
      onDone: (result) => {
        if (result.detail === "Cancelled") return;
        const mult = result.success
          ? 1 +
            ACTION_TUNING.activeBonus +
            (result.quality > 0.9 ? ACTION_TUNING.meditatePerfectExtra : 0)
          : 1;
        applyMeditation(mult);
      },
    });
  };

  const applyMeditation = (focusMult: number) => {
    sound.meditate();
    setGame((prev) => {
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const rates = calculateEconomyRates(prev);
      const isCrit = Math.random() < rates.skillBonuses.tapCritChance;
      const qiGain = Math.round((isCrit ? rates.tapQi * 3 : rates.tapQi) * focusMult);
      const foundStones = Math.random() < 0.25 ? 2 : 0;
      const nextMeditates = (prev.counters?.meditates ?? 0) + 1;
      queueRewardBurst("qi", qiGain, 0);
      queueRewardBurst("stones", foundStones, 100);

      let nextPending = prev.pendingDispatches ?? [];
      let storyNote = "";
      if (
        prev.protagonist.customized &&
        nextMeditates >= 4 &&
        nextPending.length < 1 &&
        Math.random() < 0.04
      ) {
        const ev = pickEligibleDispatch(prev);
        if (ev) {
          nextPending = [...nextPending, ev];
          storyNote = ` Mid-meditation resonance stirred a sect rumor (${ev.title}).`;
        }
      }

      return {
        ...prev,
        qi: Math.min(r.maxQi, prev.qi + qiGain),
        stones: prev.stones + foundStones,
        pendingDispatches: nextPending,
        counters: {
          ...prev.counters,
          meditates: nextMeditates,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "meditate", 1),
        log:
          isCrit || storyNote
            ? appendLog(
                prev.log,
                prev.day,
                `${
                  isCrit
                    ? `Epiphany! Lotus focus tripled your Qi gain (+${qiGain}).`
                    : `Meditation gathered +${qiGain} Qi.`
                }${storyNote}`
              )
            : prev.log,
      };
    });
  };

  const handleSpiritWalkStride = () => {
    sound.meditate();
    setGame((prev) => {
      if (prev.activeWalkEvent) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const rates = calculateEconomyRates(prev);
      const nextSteps = (prev.spiritWalkSteps ?? 0) + 1;
      const strideQi = Math.max(4, Math.round(rates.tapQi * 0.55));
      const foundStone = Math.random() < 0.35 ? 3 : 0;
      queueRewardBurst("qi", strideQi, 0);
      queueRewardBurst("stones", foundStone, 100);

      // Trigger a ridge encounter roughly every 3–4 strides
      const shouldEncounter = nextSteps % 3 === 0 || Math.random() < 0.28;
      const encounter = shouldEncounter ? generateSpiritWalkEncounter(prev) : null;
      if (encounter) {
        sound.message();
      }

      return {
        ...prev,
        qi: Math.min(r.maxQi, prev.qi + strideQi),
        stones: prev.stones + foundStone,
        spiritWalkSteps: nextSteps,
        activeWalkEvent: encounter,
        log: encounter
          ? appendLog(prev.log, prev.day, `Spirit Walk (${nextSteps} li): ${encounter.title}.`)
          : prev.log,
      };
    });
  };

  const handleResolveWalkEncounter = (choiceIdx: number) => {
    sound.harvest();
    setGame((prev) => {
      const ev = prev.activeWalkEvent;
      if (!ev) return prev;
      const ch = ev.choices[choiceIdx];
      if (!ch) return prev;

      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const nextHerbs = { ...prev.herbs };
      if (ch.herbs) {
        (Object.entries(ch.herbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] = (nextHerbs[k] ?? 0) + amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (ch.resources) {
        (Object.entries(ch.resources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] = (nextResources[k] ?? 0) + amt;
        });
      }
      const nextSkillXp = { ...prev.skillXp };
      if (ch.skillXp) {
        const sk: IdleSkillId = ch.skillXp.skill;
        nextSkillXp[sk] = (nextSkillXp[sk] ?? 0) + ch.skillXp.amount;
      }
      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;

      const nextCompanions = ch.companionId
        ? prev.companions.map((c) => {
            if (c.id !== ch.companionId) return c;
            const updated: Companion = {
              ...c,
              affection: clampStat(c.affection + (ch.affection ?? 0)),
              trust: clampStat(c.trust + (ch.trust ?? 0)),
              awe: clampStat(c.awe + (ch.awe ?? 0)),
            };
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          })
        : prev.companions;

      const herbSum = ch.herbs
        ? Object.values(ch.herbs).reduce((sum, n) => sum + (n ?? 0), 0)
        : 0;
      queueRewardBurst("stones", ch.stones ?? 0, 0);
      queueRewardBurst("qi", ch.qi ?? 0, 90);
      queueRewardBurst("herbs", herbSum, 170);

      return {
        ...prev,
        qi: Math.min(r.maxQi, prev.qi + (ch.qi ?? 0)),
        stones: prev.stones + (ch.stones ?? 0),
        righteous: prev.righteous + (ch.r ?? 0),
        demon: prev.demon + (ch.d ?? 0),
        herbs: nextHerbs,
        resources: nextResources,
        skillXp: nextSkillXp,
        storyFlags: nextFlags,
        companions: nextCompanions,
        activeWalkEvent: null,
        log: appendLog(prev.log, prev.day, `[Spirit Walk] ${ch.msg}`),
      };
    });
  };

  const computeBaseBreakChance = (g: GameState): number => {
    const rates = calculateEconomyRates(g);
    const tech = TECHNIQUES.find((t) => t.id === g.activeTechniqueId) ?? TECHNIQUES[0];
    return Math.min(
      BREAKTHROUGH_TUNING.maxChance,
      BREAKTHROUGH_TUNING.baseChance +
        g.breakBonus +
        tech.breakBonus +
        rates.costume.breakBonus +
        rates.skillBonuses.breakBonus +
        rates.domainBonuses.breakBonus +
        rates.protoGearBonus.breakBonus
    );
  };

  /** Opens the full-screen breakthrough event (requirements → challenge → result). */
  const handleBreakthrough = () => {
    if (game.realmIndex >= REALMS.length - 1) return;
    setBreakthroughOpen(true);
  };

  /** Rolls the breakthrough using the challenge performance and applies the outcome. */
  const performBreakthrough = (
    perf: BreakthroughPerformance
  ): BreakthroughOutcome | null => {
    const check = checkBreakthrough(game);
    if (!check.ready) return null;
    const r = REALMS[game.realmIndex] ?? REALMS[0];
    const rates = calculateEconomyRates(game);
    const chance = finalBreakthroughChance(
      computeBaseBreakChance(game),
      perf.blocked,
      perf.missed,
      perf.skipped
    );
    const succeeded = Math.random() * 100 < chance;
    const paid = consumeBreakthroughItems(game, check);
    const nextPills = paid.pills;
    const nextHerbs = paid.herbs;
    const nextScrolls = paid.scrolls;
    const injuryMs = injuryDurationMs(game.realmIndex);

    if (succeeded) {
      sound.breakthrough();
      queueRewardBurst("insight", 2, 120);
      const nextRealmIdx = game.realmIndex + 1;
      const nextRealm = REALMS[nextRealmIdx];
      setGame((prev) => {
        const nextDay = prev.day + 3;
        const nextState: GameState = {
          ...prev,
          realmIndex: nextRealmIdx,
          qi: 0,
          pills: nextPills,
          herbs: nextHerbs,
          scrolls: nextScrolls,
          breakBonus: 0,
          insightPoints: prev.insightPoints + 2,
          day: nextDay,
          fame: {
            ...prev.fame,
            renown: prev.fame.renown + Math.round(5 * rates.skillBonuses.fameMult),
            influence: prev.fame.influence + Math.round(3 * rates.skillBonuses.fameMult),
          },
          companions: prev.companions.map((c) => {
            const updated = {
              ...c,
              awe: clampStat(c.awe + 8),
            };
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          }),
          log: appendLog(
            prev.log,
            nextDay,
            `Heaven & Earth tremble! You broke through to ${nextRealm.name} (+2 Dao Insight).`
          ),
        };
        if ((nextState.pendingDispatches?.length ?? 0) < 3) {
          const ev = pickEligibleDispatch(nextState);
          if (ev) {
            nextState.pendingDispatches = [...(nextState.pendingDispatches ?? []), ev];
          }
        }
        return nextState;
      });
    } else {
      sound.backlash();
      setGame((prev) => {
        const nextDay = prev.day + 1;
        return {
          ...prev,
          qi: Math.floor(r.maxQi * BREAKTHROUGH_TUNING.failQiKeep),
          pills: nextPills,
          herbs: nextHerbs,
          scrolls: nextScrolls,
          injuryUntil: Date.now() + injuryMs,
          day: nextDay,
          log: appendLog(
            prev.log,
            nextDay,
            `Qi backlash! The breakthrough failed and left you injured (${formatDuration(injuryMs)}).`
          ),
        };
      });
    }
    return {
      success: succeeded,
      chance,
      fromRealmIndex: game.realmIndex,
      targetRealmIndex: game.realmIndex + 1,
      injuryMs,
      qiKeptPct: Math.round(BREAKTHROUGH_TUNING.failQiKeep * 100),
    };
  };

  const handleUpgradeSkill = (skillId: string) => {
    const def = DAO_SKILLS.find((s) => s.id === skillId);
    if (!def) return;
    setGame((prev) => {
      if (prev.insightPoints < 1) return prev;
      const curRank = prev.skills[skillId] ?? 0;
      if (curRank >= def.maxRank) return prev;
      if (def.requires && (prev.skills[def.requires.skillId] ?? 0) < def.requires.rank) {
        return prev;
      }
      sound.breakthrough();
      const nextRank = curRank + 1;
      return {
        ...prev,
        insightPoints: prev.insightPoints - 1,
        skills: {
          ...prev.skills,
          [skillId]: nextRank,
        },
        log: appendLog(
          prev.log,
          prev.day,
          `Dao Skill ascended: ${def.name} reached Rank ${nextRank}.`
        ),
      };
    });
  };

  const handleRefineInsight = () => {
    setGame((prev) => {
      const cost = getInsightRefineCost(prev.boughtInsight);
      if (prev.stones < cost) return prev;
      sound.harvest();
      queueRewardBurst("insight", 1, 0);
      return {
        ...prev,
        stones: prev.stones - cost,
        insightPoints: prev.insightPoints + 1,
        boughtInsight: prev.boughtInsight + 1,
        log: appendLog(
          prev.log,
          prev.day,
          `Refined Spirit Stones into +1 Dao Insight Point.`
        ),
      };
    });
  };

  const handleSelectTechnique = (techId: string) => {
    const tech = TECHNIQUES.find((t) => t.id === techId);
    if (!tech) return;
    setGame((prev) => {
      if (tech.cityExclusive && !prev.unlockedTechniques.includes(tech.id)) {
        return prev;
      }
      sound.harvest();
      return {
        ...prev,
        activeTechniqueId: techId,
        unlockedTechniques: prev.unlockedTechniques.includes(techId)
          ? prev.unlockedTechniques
          : [...prev.unlockedTechniques, techId],
        log: appendLog(
          prev.log,
          prev.day,
          `Switched primary cultivation method to ${tech.name}.`
        ),
      };
    });
  };

  const handleTemperMeridian = () => {
    setGame((prev) => {
      const cost = Math.round(35 * Math.pow(1.55, prev.meridianLevel));
      if (prev.stones < cost) return prev;
      sound.breakthrough();
      const nextLvl = prev.meridianLevel + 1;
      return {
        ...prev,
        stones: prev.stones - cost,
        meridianLevel: nextLvl,
        log: appendLog(
          prev.log,
          prev.day,
          `Tempered Meridians to Rank ${nextLvl} (+12% Qi Rate & +45 Power).`
        ),
      };
    });
  };

  const handleClaimQuest = (questId: string) => {
    sound.harvest();
    setGame((prev) => {
      const q = prev.dailyQuests.find((item) => item.id === questId);
      if (!q || q.claimed || q.progress < q.target) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const qiBonus = Math.ceil((r.maxQi * q.rewardQiPct) / 100);
      queueRewardBurst("stones", q.rewardStones, 0);
      queueRewardBurst("qi", qiBonus, 110);
      return {
        ...prev,
        stones: prev.stones + q.rewardStones,
        qi: Math.min(r.maxQi, prev.qi + qiBonus),
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + q.rewardFame,
        },
        dailyQuests: prev.dailyQuests.map((item) =>
          item.id === questId ? { ...item, claimed: true } : item
        ),
        log: appendLog(
          prev.log,
          prev.day,
          `Mandate completed: ${q.title} (+${q.rewardStones} Stones, +${qiBonus} Qi).`
        ),
      };
    });
  };

  const handleRefreshQuests = () => {
    sound.meditate();
    setGame((prev) => ({
      ...prev,
      day: prev.day + 1,
      dailyQuests: createDailyQuests(prev.day + 1),
      log: appendLog(
        prev.log,
        prev.day + 1,
        "Dawn breaks over the mountain peak. Fresh rotating daily mandates issued."
      ),
    }));
  };

  // --- Fate Encounters ---
  const handleSeekFate = () => {
    if (game.activeEvent) return;
    setFateError(null);
    const chosen = ENCOUNTERS[Math.floor(Math.random() * ENCOUNTERS.length)];
    setGame((prev) => ({ ...prev, activeEvent: chosen }));
  };

  const handleWeaveDynamicFate = async () => {
    if (game.activeEvent || isGeneratingFate) return;
    setIsGeneratingFate(true);
    setFateError(null);
    try {
      const response = await fetch("/api/encounter/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          realmName: realm.name,
          maxQi: realm.maxQi,
          alignmentLabel: alignment.label,
          righteous: game.righteous,
          demon: game.demon,
          day: game.day,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Failed to weave fate encounter.");
      }
      setGame((prev) => ({
        ...prev,
        activeEvent: {
          title: data.title,
          text: data.text,
          choices: data.choices,
          isDynamic: true,
        },
      }));
    } catch (err: unknown) {
      setFateError(
        err instanceof Error ? err.message : "Could not weave dynamic encounter."
      );
    } finally {
      setIsGeneratingFate(false);
    }
  };

  const handleResolveChoice = (idx: number) => {
    setGame((prev) => {
      if (!prev.activeEvent) return prev;
      const ch = prev.activeEvent.choices[idx];
      if (!ch) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const nextDay = prev.day + 1;

      const updatedCompanions = prev.companions.map((comp, cIdx) => {
        if (ch.type === "right" && (cIdx === 0 || cIdx === 5)) {
          const next = { ...comp, trust: clampStat(comp.trust + 4) };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        if (ch.type === "demon") {
          if (cIdx === 1 || cIdx === 4) {
            const next = {
              ...comp,
              affection: clampStat(comp.affection + 4),
              awe: clampStat(comp.awe + 3),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
          if (cIdx === 0) {
            const next = {
              ...comp,
              trust: clampStat(comp.trust - 3),
              awe: clampStat(comp.awe + 4),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
        }
        return comp;
      });

      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;

      queueRewardBurst("stones", ch.stones, 0);
      queueRewardBurst("qi", ch.qi, 100);

      return {
        ...prev,
        righteous: prev.righteous + ch.r,
        demon: prev.demon + ch.d,
        qi: Math.min(r.maxQi, prev.qi + ch.qi),
        stones: prev.stones + ch.stones,
        day: nextDay,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.infamy ?? 0),
        },
        storyFlags: nextFlags,
        companions: updatedCompanions,
        activeEvent: null,
        log: appendLog(prev.log, nextDay, ch.msg),
      };
    });
  };

  // --- Sect Buildings, Farm & Alchemy ---
  const handleUpgradeBuilding = (buildingId: string) => {
    const def = BUILDINGS.find((b) => b.id === buildingId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "build")) return prev;
      const lvl = prev.buildings[buildingId] ?? 0;
      if (lvl >= def.maxLevel) return prev;
      const cost = getBuildingUpgradeCost(buildingId, lvl);
      if (!canPay(prev, cost)) return prev;
      sound.meditate();
      const nextLvl = lvl + 1;
      const job = createJob(
        "build",
        buildingId,
        `${def.name} Lv.${nextLvl}`,
        buildDurationMs(nextLvl)
      );
      return {
        ...payCost(prev, cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(
          prev.log,
          prev.day,
          `Workers began ${lvl === 0 ? "constructing" : "upgrading"} ${def.name}.`
        ),
      };
    });
  };

  const openStationFocus = (station: JobStation) => {
    if (minigame) return;
    const job = getJob(game, station);
    if (!job || job.focused) return;
    setMinigame({
      id: STATION_MINIGAME[station],
      title: station === "build" ? `Reinforce: ${job.label}` : `Focus: ${job.label}`,
      bonusLabel: `+${Math.round(ACTION_TUNING.activeBonus * 100)}% speed on this job`,
      params: station === "build" ? { difficulty: 0.3 } : craftParamsForJob(job),
      onDone: (result) => handleFocusJob(station, result.success),
    });
  };

  /** Active mode: winning a station's minigame speeds up its running job once. */
  const handleFocusJob = (station: JobStation, success: boolean) => {
    if (!success) return;
    sound.harvest();
    setGame((prev) => {
      const job = getJob(prev, station);
      if (!job || job.focused) return prev;
      return {
        ...prev,
        jobs: (prev.jobs ?? []).map((j) => (j.id === job.id ? focusJob(j) : j)),
      };
    });
  };

  const handleChangeSectStyle = (style: SectStyleId) => {
    sound.harvest();
    setGame((prev) => ({
      ...prev,
      sectStyle: style,
      log: appendLog(prev.log, prev.day, `Refurbished Cloudpeak Sect architecture.`),
    }));
  };

  const handleSelectSeed = (key: CropKey) => {
    setGame((prev) => ({ ...prev, selectedSeed: key }));
  };

  const handleBuySeed = (key: CropKey) => {
    const crop = CROPS[key];
    setGame((prev) => {
      if (prev.stones < crop.cost) return prev;
      return {
        ...prev,
        stones: prev.stones - crop.cost,
        seeds: { ...prev.seeds, [key]: prev.seeds[key] + 1 },
        log: appendLog(prev.log, prev.day, `Purchased 1 ${crop.name} seed.`),
      };
    });
  };

  const handleTapPlot = (index: number) => {
    const now = Date.now();
    const tapped = game.plots[index];
    if (tapped?.crop && now < tapped.endTime && !tapped.watered) {
      openGardenTend();
      return;
    }
    setGame((prev) => {
      const plot = prev.plots[index];
      if (!plot) return prev;
      const rates = calculateEconomyRates(prev);
      const terraceLvl = prev.buildings.herb_terrace ?? 0;

      if (!plot.crop) {
        const key = prev.selectedSeed;
        if (prev.seeds[key] <= 0) {
          return {
            ...prev,
            log: appendLog(prev.log, prev.day, `Out of ${CROPS[key].name} seeds.`),
          };
        }
        const growDuration = Math.round(CROPS[key].time * rates.growTimeMult);
        const nextPlots = prev.plots.map((p, i) =>
          i === index
            ? { crop: key, watered: false, endTime: now + growDuration, level: p.level ?? 0 }
            : p
        );
        return {
          ...prev,
          seeds: { ...prev.seeds, [key]: prev.seeds[key] - 1 },
          plots: nextPlots,
        };
      }

      if (now >= plot.endTime) {
        sound.harvest();
        const harvested = plot.crop;
        const doubleChance = Math.min(
          0.95,
          0.25 + terraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus
        );
        const res = harvestPlot(plot, terraceLvl, doubleChance);
        const yieldCount = res?.herbs ?? 1;
        const seedBack = res?.seedBack ?? 0;
        queueRewardBurst("herbs", yieldCount, 0);
        const nextPlots = prev.plots.map((p, i) => (i === index ? emptyPlot(p) : p));
        return {
          ...prev,
          herbs: {
            ...prev.herbs,
            [harvested]: prev.herbs[harvested] + yieldCount,
          },
          seeds: { ...prev.seeds, [harvested]: (prev.seeds[harvested] ?? 0) + seedBack },
          righteous: prev.righteous + (harvested === "lotus" ? 2 : 0),
          demon: prev.demon + (harvested === "orchid" ? 2 : 0),
          plots: nextPlots,
          counters: {
            ...prev.counters,
            harvested: (prev.counters?.harvested ?? 0) + 1,
          },
          dailyQuests: advanceQuestProgress(prev.dailyQuests, "harvest", 1),
          log: appendLog(
            prev.log,
            prev.day,
            `Harvested ${yieldCount}x ${res?.grade ?? "Common"} ${CROPS[harvested].name}${seedBack > 0 ? ` (+${seedBack} seed)` : ""}.`
          ),
        };
      }

      return prev;
    });
  };

  // Gardening active mode: the tending minigame speeds up every growing, untended plot
  // and can add bonus herbs at harvest.
  const openGardenTend = () => {
    if (minigame) return;
    const now = Date.now();
    if (!game.plots.some((p) => p.crop && now < p.endTime && !p.watered)) return;
    setMinigame({
      id: "garden",
      title: "Tend the Herb Terraces",
      bonusLabel: `Better care = higher crop quality. Success also gives +${Math.round((ACTION_TUNING.gardenTendSpeed - 1) * 100)}% growth speed`,
      onDone: (result) => handleTendGarden(result),
    });
  };

  // Care (minigame score) sets crop quality; only a full success also speeds up growth.
  const handleTendGarden = (result: MinigameResult) => {
    if (result.quality < GARDEN_TUNING.minCareToCount) return;
    const now = Date.now();
    sound.harvest();
    setGame((prev) => {
      let tended = 0;
      const plots = prev.plots.map((p) => {
        if (!p.crop || p.watered || now >= p.endTime) return p;
        tended += 1;
        return {
          ...p,
          watered: true,
          care: Math.max(0, Math.min(1, result.quality)),
          bonusYield: undefined,
          endTime: result.success
            ? now + Math.floor((p.endTime - now) / ACTION_TUNING.gardenTendSpeed)
            : p.endTime,
        };
      });
      if (tended === 0) return prev;
      return {
        ...prev,
        plots,
        log: appendLog(
          prev.log,
          prev.day,
          `Tended ${tended} herb plot(s) (care ${Math.round(result.quality * 100)}%).`
        ),
      };
    });
  };

  const handleHarvestAllPlots = () => {
    const now = Date.now();
    sound.harvest();
    setGame((prev) => {
      const rates = calculateEconomyRates(prev);
      const terraceLvl = prev.buildings.herb_terrace ?? 0;
      const doubleChance = Math.min(
        0.95,
        0.25 + terraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus
      );
      const nextHerbs = { ...prev.herbs };
      const nextSeeds = { ...prev.seeds };
      let lotusGain = 0;
      let orchidGain = 0;
      let harvestedTotal = 0;
      let herbTotal = 0;
      let seedTotal = 0;
      const nextPlots = prev.plots.map((p) => {
        if (!p.crop || now < p.endTime) return p;
        harvestedTotal += 1;
        const res = harvestPlot(p, terraceLvl, doubleChance);
        if (res) {
          nextHerbs[res.crop] += res.herbs;
          nextSeeds[res.crop] = (nextSeeds[res.crop] ?? 0) + res.seedBack;
          herbTotal += res.herbs;
          seedTotal += res.seedBack;
        }
        if (p.crop === "lotus") lotusGain += 2;
        if (p.crop === "orchid") orchidGain += 2;
        return emptyPlot(p);
      });
      if (harvestedTotal === 0) return prev;
      queueRewardBurst("herbs", herbTotal, 0);
      return {
        ...prev,
        herbs: nextHerbs,
        seeds: nextSeeds,
        righteous: prev.righteous + lotusGain,
        demon: prev.demon + orchidGain,
        plots: nextPlots,
        counters: {
          ...prev.counters,
          harvested: (prev.counters?.harvested ?? 0) + harvestedTotal,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "harvest", harvestedTotal),
        log: appendLog(
          prev.log,
          prev.day,
          `Harvested ${harvestedTotal} plot(s): +${herbTotal} herbs${seedTotal > 0 ? `, +${seedTotal} seeds back` : ""}.`
        ),
      };
    });
  };

  /** Soil upgrade for one garden plot (raises crop quality). */
  const handleUpgradeSoil = (index: number) => {
    setGame((prev) => {
      const plot = prev.plots[index];
      if (!plot) return prev;
      const up = getSoilUpgrade(plot.level ?? 0);
      if (!up || (prev.buildings.herb_terrace ?? 0) < up.reqTerrace) return prev;
      const cost = { stones: up.stones, resources: up.materials };
      if (!canPay(prev, cost)) return prev;
      sound.harvest();
      return {
        ...payCost(prev, cost),
        plots: prev.plots.map((p, i) => (i === index ? { ...p, level: up.level } : p)),
        log: appendLog(prev.log, prev.day, `Plot ${index + 1} soil improved to ${up.label} (Lv.${up.level}).`),
      };
    });
  };

  const handleStartStudy = (studyId: string) => {
    const def = LIBRARY_STUDIES.find((d) => d.id === studyId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "library")) return prev;
      const lvl = prev.buildings.scripture_tower ?? 0;
      if (lvl < def.minLevel || !canPay(prev, def.cost)) return prev;
      sound.meditate();
      const job = createJob("library", def.id, def.name, stationDurationMs(def.durationSec, lvl));
      return {
        ...payCost(prev, def.cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `Began studying ${def.name} in the Library.`),
      };
    });
  };

  const handleStartDrill = (drillId: string, companionId: string) => {
    const def = TRAINING_DRILLS.find((d) => d.id === drillId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "training")) return prev;
      const lvl = prev.buildings.martial_arena ?? 0;
      const comp = prev.companions.find((c) => c.id === companionId);
      if (!comp || !comp.recruited || comp.staysInDomain) return prev;
      if (lvl < def.minLevel || !canPay(prev, def.cost)) return prev;
      sound.meditate();
      const job = createJob(
        "training",
        def.id,
        `${def.name}: ${comp.name}`,
        stationDurationMs(def.durationSec, lvl),
        Date.now(),
        comp.id
      );
      return {
        ...payCost(prev, def.cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `${comp.name} began ${def.name} at the Training Grounds.`),
      };
    });
  };

  const handleBrewPill = (type: PillKey) => {
    const def = PILLS.find((p) => p.key === type);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "alchemy")) return prev;
      const alchemyLvl = prev.buildings.alchemy_hall ?? 0;
      if (alchemyLvl < def.minAlchemyLevel) return prev;
      const entries = Object.entries(def.recipe) as [CropKey, number][];
      if (!entries.every(([k, req]) => prev.herbs[k] >= req)) return prev;

      sound.meditate();
      const nextHerbs = { ...prev.herbs };
      for (const [k, req] of entries) {
        nextHerbs[k] -= req;
      }
      const job = createJob(
        "alchemy",
        type,
        def.name,
        brewDurationMs(def.minAlchemyLevel, alchemyLvl)
      );
      return {
        ...prev,
        herbs: nextHerbs,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `Began refining ${def.name} in the cauldron.`),
      };
    });
  };

  const handleConsumePill = (type: PillKey) => {
    setGame((prev) => {
      if ((prev.pills[type] ?? 0) <= 0) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      sound.meditate();
      const nextPills = { ...prev.pills, [type]: prev.pills[type] - 1 };

      if (type === "qiPill") {
        const qiGain = Math.ceil(r.maxQi * 0.45);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          log: appendLog(prev.log, prev.day, "Consumed a Spirit Qi Pill."),
        };
      }
      if (type === "breakPill") {
        return {
          ...prev,
          pills: nextPills,
          breakBonus: prev.breakBonus + 25,
          righteous: prev.righteous + 3,
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed a Jade Breakthrough Elixir (+25% Breakthrough chance)."
          ),
        };
      }
      if (type === "demonPill") {
        const qiGain = Math.ceil(r.maxQi * 0.85);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          demon: prev.demon + 5,
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed a Blood-Marrow Pill. Dark Qi floods your meridians."
          ),
        };
      }
      if (type === "meridianPill") {
        const nextMeridian = prev.meridianLevel + 1;
        return {
          ...prev,
          pills: nextPills,
          meridianLevel: nextMeridian,
          log: appendLog(
            prev.log,
            prev.day,
            `Consumed Nine-Star Meridian Pill! Meridians reached Rank ${nextMeridian}.`
          ),
        };
      }
      if (type === "tribulationPill") {
        const qiGain = Math.ceil(r.maxQi * 0.2);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          breakBonus: prev.breakBonus + 50,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed Heaven-Defying Pill (+50% Breakthrough chance & +20% Qi)."
          ),
        };
      }
      return prev;
    });
  };

  // --- Party Combat, Idle Training & Fame ---
  const handleTogglePartyMember = (companionId: string) => {
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      const isBusy = prev.activeMissions.some((m) =>
        m.companionIds.includes(companionId)
      );
      if (isBusy) return prev;

      const exists = prev.partyIds.includes(companionId);
      if (exists) {
        return {
          ...prev,
          partyIds: prev.partyIds.filter((id) => id !== companionId),
        };
      }
      const maxParty = calculateEconomyRates(prev).skillBonuses.maxPartySize;
      const next = [...prev.partyIds, companionId].slice(-maxParty);
      return { ...prev, partyIds: next };
    });
  };

  const handleStartCombat = (targetId: string) => {
    const target = REALM_TARGETS.find((t) => t.id === targetId);
    if (!target) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = Math.round(rates.playerPower * 2.1);
      return {
        ...prev,
        activeCombat: {
          targetId,
          playerHp: maxHp,
          playerMaxHp: maxHp,
          enemyHp: target.enemyMaxHp,
          enemyMaxHp: target.enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          partyIds: prev.partyIds,
          comboReady: true,
          autoBattle: true,
          speed: 1,
          autoUseScrolls: true,
          activeActorId: "protagonist",
          heroSpirit: 25,
          palmCd: 0,
          guardCd: 0,
          dodgeCd: 0,
          counterReady: false,
          enemyTelegraph: false,
          lastPlayerDodged: false,
          lastActionKind: "strike",
          lastSkillText: `${prev.protagonist.name} draws their spirit blade against ${target.enemyName}!`,
          enemyWeakenPct: 0,
          battleLog: [
            `Engaged ${target.enemyName} inside ${target.name}. Idle Auto active — take control anytime with Dodge or Martial Arts!`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  // --- Phase 6: World Travel, Cities, Outposts & Multi-Stage Campaigns ---
  const handleStartTravel = (
    targetId: string,
    kind: "sect" | "city" | "realm"
  ) => {
    setGame((prev) => {
      if (prev.activeTravel || prev.currentLocationId === targetId) return prev;
      let travelSec = SECT_HOME_TRAVEL_SEC;
      if (kind === "city") {
        const city = CITIES.find((c) => c.id === targetId);
        if (!city || (prev.buildings.grand_gate ?? 0) < city.minGateLevel) return prev;
        travelSec = city.travelSec;
      } else if (kind === "realm") {
        const outpost = REALM_OUTPOSTS[targetId];
        const unlocked =
          prev.conqueredRealms.includes(targetId) ||
          Boolean(prev.realmStatus?.[targetId]);
        if (!outpost || !unlocked) return prev;
        travelSec = outpost.travelSec;
      }
      sound.meditate();
      const now = Date.now();
      return {
        ...prev,
        activeTravel: {
          targetId,
          kind,
          startedAt: now,
          endsAt: now + travelSec * 1000,
        },
        log: appendLog(
          prev.log,
          prev.day,
          `Set off toward ${getLocationDisplayName(targetId)} (${travelSec}s travel).`
        ),
      };
    });
  };

  const handleBuyMerchantItem = (item: MerchantStockItem) => {
    setGame((prev) => {
      if (prev.stones < item.costStones) return prev;
      sound.harvest();
      const nextResources = { ...prev.resources };
      const nextHerbs = { ...prev.herbs };
      const nextSeeds = { ...prev.seeds };
      const nextPills = { ...prev.pills };
      const nextScrolls = { ...prev.scrolls };
      let nextDisc = prev.discoveredIds;

      if (item.kind === "resource") {
        const k = item.itemKey as ResourceKey;
        nextResources[k] = (nextResources[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`res:${k}`]);
      } else if (item.kind === "herb") {
        const k = item.itemKey as CropKey;
        nextHerbs[k] = (nextHerbs[k] ?? 0) + item.qty;
      } else if (item.kind === "seed") {
        const k = item.itemKey as CropKey;
        nextSeeds[k] = (nextSeeds[k] ?? 0) + item.qty;
      } else if (item.kind === "pill") {
        const k = item.itemKey as PillKey;
        nextPills[k] = (nextPills[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`pill:${k}`]);
      } else if (item.kind === "scroll") {
        const k = item.itemKey as ScrollKey;
        nextScrolls[k] = (nextScrolls[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`scroll:${k}`]);
      }

      return {
        ...prev,
        stones: prev.stones - item.costStones,
        resources: nextResources,
        herbs: nextHerbs,
        seeds: nextSeeds,
        pills: nextPills,
        scrolls: nextScrolls,
        discoveredIds: nextDisc,
        log: appendLog(
          prev.log,
          prev.day,
          `Purchased ${item.qty}x ${item.name} in ${getLocationDisplayName(prev.currentLocationId)}.`
        ),
      };
    });
  };

  const handleBuyCityRecipe = (cityId: string) => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return;
    setGame((prev) => {
      if (prev.currentLocationId !== cityId) return prev;
      if (prev.unlockedRecipes.includes(city.exclusiveRecipeId)) return prev;
      if (prev.stones < city.exclusiveRecipeCost) return prev;
      sound.breakthrough();
      const recipe = FORGE_RECIPES.find((r) => r.id === city.exclusiveRecipeId);
      return {
        ...prev,
        stones: prev.stones - city.exclusiveRecipeCost,
        unlockedRecipes: [...prev.unlockedRecipes, city.exclusiveRecipeId],
        log: appendLog(
          prev.log,
          prev.day,
          `Acquired exclusive Forge Blueprint [${recipe?.name ?? city.exclusiveRecipeId}] in ${city.name}!`
        ),
      };
    });
  };

  const handleLearnCityTechnique = (cityId: string) => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return;
    const tech = TECHNIQUES.find((t) => t.id === city.exclusiveTechniqueId);
    if (!tech) return;
    setGame((prev) => {
      if (prev.currentLocationId !== cityId) return prev;
      if (prev.unlockedTechniques.includes(tech.id)) return prev;
      if (prev.realmIndex < tech.unlockRealm || prev.stones < city.exclusiveTechniqueCost) {
        return prev;
      }
      sound.breakthrough();
      return {
        ...prev,
        stones: prev.stones - city.exclusiveTechniqueCost,
        unlockedTechniques: [...prev.unlockedTechniques, tech.id],
        log: appendLog(
          prev.log,
          prev.day,
          `Learned exclusive cultivation scripture [${tech.name}] in ${city.name}!`
        ),
      };
    });
  };

  const handleCompleteSideQuest = (questId: string) => {
    const allNpcs = [
      ...CITIES.flatMap((c) => c.npcs),
      ...Object.values(REALM_OUTPOSTS).flatMap((o) => o.npcs),
    ];
    const npc = allNpcs.find((n) => n.quest?.id === questId);
    const q = npc?.quest;
    if (!q) return;

    setGame((prev) => {
      if (prev.completedSideQuests.includes(q.id)) return prev;
      if (q.reqStones && prev.stones < q.reqStones) return prev;
      for (const [k, amt] of Object.entries(q.reqResources ?? {})) {
        if ((prev.resources[k as ResourceKey] ?? 0) < (amt ?? 0)) return prev;
      }
      for (const [k, amt] of Object.entries(q.reqHerbs ?? {})) {
        if ((prev.herbs[k as CropKey] ?? 0) < (amt ?? 0)) return prev;
      }
      for (const [k, amt] of Object.entries(q.reqPills ?? {})) {
        if ((prev.pills[k as PillKey] ?? 0) < (amt ?? 0)) return prev;
      }

      const nextResources = { ...prev.resources };
      for (const [k, amt] of Object.entries(q.reqResources ?? {})) {
        nextResources[k as ResourceKey] =
          (nextResources[k as ResourceKey] ?? 0) - (amt ?? 0);
      }
      for (const [k, amt] of Object.entries(q.rewardResources ?? {})) {
        nextResources[k as ResourceKey] =
          (nextResources[k as ResourceKey] ?? 0) + (amt ?? 0);
      }

      const nextHerbs = { ...prev.herbs };
      for (const [k, amt] of Object.entries(q.reqHerbs ?? {})) {
        nextHerbs[k as CropKey] = (nextHerbs[k as CropKey] ?? 0) - (amt ?? 0);
      }

      const nextPills = { ...prev.pills };
      for (const [k, amt] of Object.entries(q.reqPills ?? {})) {
        nextPills[k as PillKey] = (nextPills[k as PillKey] ?? 0) - (amt ?? 0);
      }
      for (const [k, amt] of Object.entries(q.rewardPills ?? {})) {
        nextPills[k as PillKey] = (nextPills[k as PillKey] ?? 0) + (amt ?? 0);
      }

      sound.harvest();
      queueRewardBurst("stones", q.rewardStones ?? 0, 0);
      queueRewardBurst("insight", q.rewardInsight ?? 0, 110);
      return {
        ...prev,
        stones: prev.stones - (q.reqStones ?? 0) + (q.rewardStones ?? 0),
        insightPoints: prev.insightPoints + (q.rewardInsight ?? 0),
        resources: nextResources,
        herbs: nextHerbs,
        pills: nextPills,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (q.rewardRenown ?? 0),
          influence: prev.fame.influence + (q.rewardInfluence ?? 0),
        },
        completedSideQuests: [...prev.completedSideQuests, q.id],
        log: appendLog(
          prev.log,
          prev.day,
          `Completed side quest [${q.title}] for ${q.npcName}!`
        ),
      };
    });
  };

  const handleToggleRealmOutpost = (realmId: string) => {
    setGame((prev) => {
      const unlocked =
        prev.conqueredRealms.includes(realmId) || Boolean(prev.realmStatus?.[realmId]);
      if (!unlocked || !REALM_OUTPOSTS[realmId]) return prev;
      const cur = prev.realmOutposts?.[realmId] ?? {
        active: false,
        progressMs: 0,
        totalCycles: 0,
      };
      const activeCount = Object.values(prev.realmOutposts ?? {}).filter(
        (o) => o?.active
      ).length;
      if (!cur.active && activeCount >= MAX_ACTIVE_OUTPOSTS) return prev;
      sound.harvest();
      return {
        ...prev,
        realmOutposts: {
          ...prev.realmOutposts,
          [realmId]: { ...cur, active: !cur.active },
        },
        log: appendLog(
          prev.log,
          prev.day,
          `${!cur.active ? "Activated" : "Paused"} resource gathering outpost in ${getLocationDisplayName(realmId)}.`
        ),
      };
    });
  };

  const handleStartCampaign = (realmId: string) => {
    const target = REALM_TARGETS.find((t) => t.id === realmId);
    if (!target) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCampaign || prev.activeCombat) return prev;
      const rates = calculateEconomyRates(prev);
      const report = evaluateCampaignPrep(prev, target, rates.playerPower);
      const stageLog: string[] = report.unpreparedRisk
        ? [
            "Ambush on approach! Marching underprepared left your vanguard bruised (-25% HP, Enemy Boss +15%).",
          ]
        : [`Expedition marched into ${target.name} (${report.ratingLabel}).`];
      return {
        ...prev,
        activeCampaign: {
          realmId,
          stageIndex: 0,
          preparedScore: report.score,
          unpreparedPenalty: report.unpreparedRisk,
          heroHpPct: report.unpreparedRisk ? 75 : 100,
          heroAtkBuffPct: 0,
          bossWeakenPct: report.unpreparedRisk ? -15 : 0,
          bonusStones: 0,
          stageLog,
        },
      };
    });
  };

  const handleResolveCampaignChoice = (choiceIndex: number) => {
    setGame((prev) => {
      const camp = prev.activeCampaign;
      if (!camp || camp.stageIndex >= 2) return prev;
      const target = REALM_TARGETS.find((t) => t.id === camp.realmId);
      if (!target) return prev;
      const stages = getCampaignStages(target);
      const stage = stages[camp.stageIndex];
      const ch = stage?.choices[choiceIndex];
      if (!ch) return prev;

      const rates = calculateEconomyRates(prev);
      if (ch.reqPill && (prev.pills[ch.reqPill] ?? 0) <= 0) return prev;
      if (ch.reqScroll && (prev.scrolls[ch.reqScroll] ?? 0) <= 0) return prev;
      if (ch.reqPowerRatio && rates.playerPower < target.recommendedPower * ch.reqPowerRatio) {
        return prev;
      }

      const nextPills = { ...prev.pills };
      if (ch.reqPill) nextPills[ch.reqPill] = Math.max(0, (nextPills[ch.reqPill] ?? 0) - 1);
      const nextScrolls = { ...prev.scrolls };
      if (ch.reqScroll) nextScrolls[ch.reqScroll] = Math.max(0, (nextScrolls[ch.reqScroll] ?? 0) - 1);

      sound.harvest();
      const nextHpPct = Math.max(30, Math.min(120, camp.heroHpPct + (ch.hpDeltaPct ?? 0)));
      const nextAtkBuff = Math.min(35, camp.heroAtkBuffPct + (ch.heroAtkBuffPct ?? 0));
      const bossMod = (ch.bossAtkWeakenPct ?? 0) + Math.round((ch.bossHpDamagePct ?? 0) * 0.5);
      const nextBossWeaken = Math.max(-20, Math.min(40, camp.bossWeakenPct + bossMod));

      return {
        ...prev,
        pills: nextPills,
        scrolls: nextScrolls,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.dread ?? 0),
        },
        activeCampaign: {
          ...camp,
          stageIndex: camp.stageIndex + 1,
          heroHpPct: nextHpPct,
          heroAtkBuffPct: nextAtkBuff,
          bossWeakenPct: nextBossWeaken,
          bonusStones: camp.bonusStones + (ch.bonusStones ?? 0),
          stageLog: [...camp.stageLog, ch.resultText],
        },
      };
    });
  };

  const handleLaunchCampaignBoss = () => {
    setGame((prev) => {
      const camp = prev.activeCampaign;
      if (!camp || prev.activeCombat) return prev;
      const target = REALM_TARGETS.find((t) => t.id === camp.realmId);
      if (!target) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = Math.round(
        rates.playerPower * 2.1 * (1 + camp.heroAtkBuffPct * 0.008)
      );
      const startHp = Math.max(20, Math.round((maxHp * camp.heroHpPct) / 100));
      const enemyScale = 1 - camp.bossWeakenPct / 100;
      const enemyMaxHp = Math.max(80, Math.round(target.enemyMaxHp * enemyScale));
      sound.meditate();

      return {
        ...prev,
        activeCombat: {
          targetId: target.id,
          playerHp: startHp,
          playerMaxHp: maxHp,
          enemyHp: enemyMaxHp,
          enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          partyIds: prev.partyIds,
          comboReady: true,
          autoBattle: true,
          speed: 1,
          autoUseScrolls: true,
          activeActorId: "protagonist",
          heroSpirit: 25,
          palmCd: 0,
          guardCd: 0,
          dodgeCd: 0,
          counterReady: false,
          enemyTelegraph: false,
          lastPlayerDodged: false,
          lastActionKind: "strike",
          lastSkillText: `${prev.protagonist.name} confronts ${target.enemyName} in the throne hall!`,
          enemyWeakenPct: Math.max(-0.2, Math.min(0.4, camp.bossWeakenPct / 100)),
          battleLog: [
            `Final Stage vs ${target.enemyName} (Start HP ${camp.heroHpPct}% · Boss Scale ${Math.round(enemyScale * 100)}%).`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  const handleAbandonCampaign = () => {
    setGame((prev) => ({
      ...prev,
      activeCampaign: null,
      log: appendLog(prev.log, prev.day, "Withdrew expedition squad back to Cloudpeak Sect."),
    }));
  };

  const handleStartGroveCombat = (groveId: string) => {
    const grove = SECRET_GROVES.find((g) => g.id === groveId);
    if (!grove) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = Math.round(rates.playerPower * 2.1);
      return {
        ...prev,
        activeCombat: {
          targetId: groveId,
          mode: "grove",
          playerHp: maxHp,
          playerMaxHp: maxHp,
          enemyHp: grove.enemyMaxHp,
          enemyMaxHp: grove.enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          partyIds: prev.partyIds,
          comboReady: true,
          autoBattle: true,
          speed: 1,
          autoUseScrolls: true,
          activeActorId: "protagonist",
          heroSpirit: 25,
          palmCd: 0,
          guardCd: 0,
          dodgeCd: 0,
          counterReady: false,
          enemyTelegraph: false,
          lastPlayerDodged: false,
          lastActionKind: "strike",
          lastSkillText: `${prev.protagonist.name} stalks into ${grove.name} to duel ${grove.enemyName}!`,
          enemyWeakenPct: 0,
          battleLog: [
            `Entered ${grove.name} against ${grove.enemyName}! Idle Auto active — use Dodge or Martial Arts for extra edge.`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  const handleUseCombatItem = (
    item: "shieldTalisman" | "lightningScroll" | "bloodSeal" | "qiPill"
  ) => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat || combat.outcome !== "ongoing") return prev;
      const isGrove = combat.mode === "grove";
      const enemyName = isGrove
        ? SECRET_GROVES.find((g) => g.id === combat.targetId)?.enemyName ?? "Beast"
        : REALM_TARGETS.find((t) => t.id === combat.targetId)?.enemyName ?? "Guardian";
      const rates = calculateEconomyRates(prev);
      const stamp = Date.now();

      if (item === "qiPill") {
        if ((prev.pills.qiPill ?? 0) <= 0) return prev;
        const healAmt = Math.round(combat.playerMaxHp * 0.45);
        sound.harvest();
        return {
          ...prev,
          pills: { ...prev.pills, qiPill: prev.pills.qiPill - 1 },
          activeCombat: {
            ...combat,
            roundStamp: stamp,
            activeActorId: "protagonist",
            lastHealAmt: healAmt,
            lastHitDmg: 0,
            lastEnemyDmg: 0,
            wasCrit: false,
            lastPlayerDodged: false,
            lastActionKind: "item",
            lastSkillText: `Spirit Qi Pill restored +${healAmt} HP!`,
            playerHp: Math.min(combat.playerMaxHp, combat.playerHp + healAmt),
            battleLog: [
              `Consumed Spirit Qi Pill (+${healAmt} HP restored).`,
              ...combat.battleLog,
            ].slice(0, 12),
          },
        };
      }

      if ((prev.scrolls[item] ?? 0) <= 0) return prev;
      sound.breakthrough();

      if (item === "shieldTalisman") {
        const healAmt = Math.round(combat.playerMaxHp * 0.18);
        return {
          ...prev,
          scrolls: { ...prev.scrolls, shieldTalisman: prev.scrolls.shieldTalisman - 1 },
          activeCombat: {
            ...combat,
            roundStamp: stamp,
            activeActorId: "protagonist",
            lastHealAmt: healAmt,
            lastHitDmg: 0,
            lastEnemyDmg: 0,
            wasCrit: false,
            lastPlayerDodged: false,
            lastActionKind: "item",
            lastSkillText: `Jade Bell Shield raises an impenetrable golden ward (+${healAmt} HP)!`,
            shielded: true,
            playerHp: Math.min(combat.playerMaxHp, combat.playerHp + healAmt),
            battleLog: [
              `Activated Jade Bell Shield! Next attack absorbed (+${healAmt} HP).`,
              ...combat.battleLog,
            ].slice(0, 12),
          },
        };
      }

      const dmgMult = item === "lightningScroll" ? 1.65 : 1.25;
      const dmg = Math.round(rates.playerPower * dmgMult);
      const drain = item === "bloodSeal" ? Math.round(dmg * 0.35) : 0;
      const nextEnemyHp = Math.max(0, combat.enemyHp - dmg);
      const line =
        item === "lightningScroll"
          ? `Nine-Lightning Scroll blasts ${enemyName} for ${dmg} Qi damage!`
          : `Abyssal Blood-Siphon hits ${enemyName} for ${dmg} damage (+${drain} HP)!`;

      return {
        ...prev,
        scrolls: { ...prev.scrolls, [item]: prev.scrolls[item] - 1 },
        activeCombat: {
          ...combat,
          roundStamp: stamp,
          activeActorId: "protagonist",
          lastHitDmg: dmg,
          lastHealAmt: drain,
          lastEnemyDmg: 0,
          wasCrit: item === "lightningScroll",
          lastPlayerDodged: false,
          lastActionKind: "item",
          lastSkillText: line,
          enemyHp: nextEnemyHp,
          playerHp: Math.min(combat.playerMaxHp, combat.playerHp + drain),
          outcome: nextEnemyHp <= 0 ? "victory" : "ongoing",
          battleLog: [
            ...(nextEnemyHp <= 0 ? [`${enemyName} collapses!`] : []),
            line,
            ...combat.battleLog,
          ].slice(0, 12),
        },
      };
    });
  };

  const handleResolveGroveVictory = () => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat || combat.outcome !== "victory" || combat.mode !== "grove") return prev;
      const grove = SECRET_GROVES.find((g) => g.id === combat.targetId);
      if (!grove) return { ...prev, activeCombat: null };

      sound.harvest();
      const rates = calculateEconomyRates(prev);
      const spoilMult =
        1 + (rates.protoGearBonus.spoilsPct + rates.partyGearAggregate.spoilsPct) / 100;
      const stonesEarned = Math.round(grove.rewardStones * spoilMult);

      const nextResources = { ...prev.resources };
      const gainedNotes: string[] = [];
      const discKeys: string[] = [`grove:${grove.id}`];

      grove.drops.forEach((drop) => {
        if (Math.random() <= drop.chance) {
          const baseAmt =
            drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
          const amt = Math.max(
            1,
            Math.round(baseAmt * rates.skillBonuses.groveDropMult)
          );
          nextResources[drop.key] = (nextResources[drop.key] ?? 0) + amt;
          gainedNotes.push(`${amt}x ${RESOURCES[drop.key].name}`);
          discKeys.push(`res:${drop.key}`);
        }
      });

      let nextInv = prev.inventoryGear;
      let droppedGearName = "";
      if (Math.random() < grove.gearDropChance + rates.skillBonuses.groveGearBonus) {
        const tierCandidates = FORGE_RECIPES.filter(
          (r) => r.tier <= grove.gearDropTier + 1 && r.tier >= Math.max(1, grove.gearDropTier)
        );
        const picked =
          tierCandidates[Math.floor(Math.random() * tierCandidates.length)] ??
          FORGE_RECIPES[0];
        const rarity = rollGearRarity(
          prev.buildings.artifact_forge ?? 0,
          getIdleSkillLevel(prev.skillXp.forging ?? 0),
          Boolean(prev.stewards.workshop),
          rates.skillBonuses.rareForgeBonus
        );
        const gearItem = createGearInstance(picked, rarity);
        nextInv = [gearItem, ...prev.inventoryGear];
        droppedGearName = ` + Found [${gearItem.rarity}] ${gearItem.name}!`;
        discKeys.push(`recipe:${picked.id}`);
      }

      queueRewardBurst("stones", stonesEarned, 0);
      return {
        ...prev,
        stones: prev.stones + stonesEarned,
        resources: nextResources,
        inventoryGear: nextInv,
        counters: {
          ...prev.counters,
          groves: (prev.counters?.groves ?? 0) + 1,
        },
        discoveredIds: addDiscoveries(prev.discoveredIds, discKeys),
        activeCombat: null,
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          prev.log,
          prev.day,
          `Cleared ${grove.name}: +${stonesEarned} Stones${
            gainedNotes.length > 0 ? `, ${gainedNotes.join(", ")}` : ""
          }${droppedGearName}`
        ),
      };
    });
  };

  const runCombatRound = (
    prev: GameState,
    forcedAction?: "strike" | "palm" | "guard" | "dodge" | "combo",
    silent = false
  ): GameState => {
    const combat = prev.activeCombat;
    if (!combat || combat.outcome !== "ongoing") return prev;

    const isGrove = combat.mode === "grove";
    const target = !isGrove
      ? REALM_TARGETS.find((t) => t.id === combat.targetId) ?? null
      : null;
    const grove = isGrove
      ? SECRET_GROVES.find((g) => g.id === combat.targetId) ?? null
      : null;
    if (!target && !grove) return { ...prev, activeCombat: null };

    const enemyName = target ? target.enemyName : grove!.enemyName;
    const enemyAtk = target ? target.enemyAtk : grove!.enemyAtk;
    const rates = calculateEconomyRates(prev);
    const partyComps = prev.companions.filter((c) => combat.partyIds.includes(c.id));

    // Active Cultivation Technique + Mastery element resonance
    const techElem = rates.tech.element ?? "Earth";
    const masteryBonusSteps = Math.max(0, rates.masteryLevel - 1);
    const metalStrikeBonus = techElem === "Metal" ? 0.06 + masteryBonusSteps * 0.01 : 0;
    const metalCritBonus = techElem === "Metal" ? 0.04 + masteryBonusSteps * 0.008 : 0;
    const waterLeechBonus = techElem === "Water" ? 0.02 + masteryBonusSteps * 0.004 : 0;
    const waterCounterBonus = techElem === "Water" ? 0.08 : 0;
    const fireSkillBonus = techElem === "Fire" ? 0.08 + masteryBonusSteps * 0.012 : 0;
    const woodRegenPct = techElem === "Wood" ? 0.02 + masteryBonusSteps * 0.003 : 0;
    const earthDmgRedPct = techElem === "Earth" ? 0.06 + masteryBonusSteps * 0.008 : 0;

    let curHp = combat.playerHp;
    let curShield = Boolean(combat.shielded);
    let heroSpirit = combat.heroSpirit ?? 25;
    let palmCd = Math.max(0, (combat.palmCd ?? 0) - 1);
    let guardCd = Math.max(0, (combat.guardCd ?? 0) - 1);
    let dodgeCd = Math.max(0, (combat.dodgeCd ?? 0) - 1);

    const nextPills = { ...prev.pills };
    const nextScrolls = { ...prev.scrolls };
    const safetyLogs: string[] = [];
    let totalHeal = 0;

    if (woodRegenPct > 0) {
      totalHeal += Math.max(2, Math.round(combat.playerMaxHp * woodRegenPct));
    }

    // Auto-Consumable Safety when enabled
    if (combat.autoUseScrolls !== false) {
      if (curHp < combat.playerMaxHp * 0.42 && (nextPills.qiPill ?? 0) > 0) {
        nextPills.qiPill -= 1;
        const healAmt = Math.round(combat.playerMaxHp * 0.45);
        curHp = Math.min(combat.playerMaxHp, curHp + healAmt);
        totalHeal += healAmt;
        safetyLogs.push(`Auto-Pill: Spirit Qi Pill restored +${healAmt} HP.`);
      } else if (
        curHp < combat.playerMaxHp * 0.55 &&
        !curShield &&
        (nextScrolls.shieldTalisman ?? 0) > 0
      ) {
        nextScrolls.shieldTalisman -= 1;
        const wardHeal = Math.round(combat.playerMaxHp * 0.18);
        curShield = true;
        curHp = Math.min(combat.playerMaxHp, curHp + wardHeal);
        totalHeal += wardHeal;
        safetyLogs.push(`Auto-Ward: Jade Bell Shield absorbed next hit (+${wardHeal} HP).`);
      }
    }

    // Decide Protagonist Martial Art
    const canDodge = (combat.dodgeCd ?? 0) <= 0;
    const canGuard = heroSpirit >= 40 && (combat.guardCd ?? 0) <= 0;
    const canPalm = heroSpirit >= 50 && (combat.palmCd ?? 0) <= 0;

    let heroArt: "strike" | "palm" | "guard" | "dodge" = "strike";
    if (forcedAction === "dodge" && canDodge) {
      heroArt = "dodge";
    } else if (forcedAction === "guard" && canGuard) {
      heroArt = "guard";
    } else if (forcedAction === "palm" && canPalm) {
      heroArt = "palm";
    } else if (!forcedAction) {
      if (curHp < combat.playerMaxHp * 0.58 && !curShield && canGuard) {
        heroArt = "guard";
      } else if (canPalm && combat.enemyHp > rates.playerPower * 0.5) {
        heroArt = "palm";
      }
    }

    const campaignBaseWeaken =
      !isGrove && prev.activeCampaign
        ? (prev.activeCampaign.bossWeakenPct ?? 0) / 100
        : 0;
    let weakenPct = techElem === "Fire" ? 0.06 : 0;
    let heroDmgMult = 1 + metalStrikeBonus;
    let heroActionLabel = "Qi Sword Slash";
    let didDodge = false;
    let nextCounterReady = Boolean(combat.counterReady);
    let lastActionKind: CombatState["lastActionKind"] = "strike";

    if (heroArt === "dodge") {
      dodgeCd = 2;
      heroSpirit = Math.min(100, heroSpirit + 20);
      didDodge = true;
      nextCounterReady = true;
      heroDmgMult = 0;
      lastActionKind = "dodge";
      heroActionLabel = "Cloud-Step Dodge";
    } else if (heroArt === "guard") {
      heroSpirit = Math.max(0, heroSpirit - 40);
      guardCd = 3;
      const guardHeal = Math.round(combat.playerMaxHp * 0.2);
      totalHeal += guardHeal;
      curShield = true;
      heroDmgMult = 0.55;
      lastActionKind = "guard";
      heroActionLabel = "Jade Body Guard";
    } else if (heroArt === "palm") {
      heroSpirit = Math.max(0, heroSpirit - 50);
      palmCd = 2;
      heroDmgMult = 1.75 + fireSkillBonus;
      weakenPct = Math.min(0.45, weakenPct + 0.18);
      lastActionKind = "palm";
      heroActionLabel = "Azure Lotus Palm";
    } else {
      heroSpirit = Math.min(100, heroSpirit + 25);
    }

    // Active Focus bonus when player manually triggers an offensive action
    const activeFocusMult = forcedAction && !didDodge ? 1.15 : 1;
    // Counter bonus primed by a previous Dodge
    const counterMult = !didDodge && nextCounterReady ? 1.35 + waterCounterBonus : 1;
    if (!didDodge && nextCounterReady) {
      nextCounterReady = false;
    }

    let totalDmg = didDodge
      ? 0
      : Math.round(
          rates.playerPower *
            (0.34 + Math.random() * 0.12) *
            rates.skillBonuses.strikeDamageMult *
            heroDmgMult *
            activeFocusMult *
            counterMult
        );

    const effectiveCritChance =
      0.06 + rates.protoGearBonus.critChanceBonus + metalCritBonus;
    const critRoll =
      !didDodge && (heroArt === "palm" || Math.random() < effectiveCritChance);
    if (critRoll) totalDmg = Math.round(totalDmg * 1.45);

    const lifesteal =
      rates.skillBonuses.lifestealPct +
      rates.protoGearBonus.lifestealPct / 100 +
      waterLeechBonus;
    if (!didDodge && lifesteal > 0) {
      totalHeal += Math.round(combat.playerMaxHp * lifesteal);
    }

    // Deployed Companion Role Actions
    const compActions: string[] = [];
    let actingId = "protagonist";

    partyComps.forEach((c) => {
      if (c.combatRole === "Vanguard") {
        const burst = Math.round(rates.playerPower * (0.16 + Math.min(0.14, c.level * 0.015)));
        if (!didDodge) totalDmg += burst;
        compActions.push(`${c.name} [${c.signatureSkill}]${didDodge ? " covers" : ` +${burst}`}`);
      } else if (c.combatRole === "Tactician") {
        const strike = Math.round(rates.playerPower * 0.12);
        if (!didDodge) totalDmg += strike;
        weakenPct = Math.min(0.45, weakenPct + 0.18);
        compActions.push(`${c.name} weakens enemy (-18% ATK${didDodge ? "" : `, +${strike}`})`);
      } else {
        const wardHeal = Math.round(combat.playerMaxHp * 0.08);
        const bolt = Math.round(rates.playerPower * 0.08);
        totalHeal += wardHeal;
        if (!didDodge) totalDmg += bolt;
        compActions.push(`${c.name} heals +${wardHeal} HP${didDodge ? "" : ` & +${bolt}`}`);
      }
    });

    const totalWeakenPct = Math.max(-0.25, Math.min(0.6, campaignBaseWeaken + weakenPct));

    const useCombo =
      forcedAction === "combo" && combat.comboReady && partyComps.length > 0;

    let nextComboReady = !combat.comboReady ? combat.turn % 2 === 0 : true;
    let skillBanner = didDodge
      ? `${prev.protagonist.name} evades with ${heroActionLabel}! (+20 Spirit · Counter +35% Ready)`
      : `${critRoll ? "CRIT! " : ""}${counterMult > 1 ? "COUNTER! " : ""}${prev.protagonist.name} casts ${heroActionLabel} (${totalDmg} DMG)`;

    if (useCombo) {
      const multiplier =
        (1.45 + partyComps.length * 0.2) * rates.skillBonuses.comboBonusMult;
      totalDmg = Math.round(totalDmg * multiplier);
      const skillNames = partyComps.map((c) => c.signatureSkill).join(" + ");
      skillBanner = `Squad Combo [${skillNames}] deals ${totalDmg} DMG!`;
      actingId = partyComps[combat.turn % partyComps.length]?.id ?? "protagonist";
      nextComboReady = false;
      lastActionKind = "combo";
    } else if (heroArt === "strike" && partyComps.length > 0 && combat.turn % 2 === 0) {
      const rotComp = partyComps[(combat.turn - 1) % partyComps.length];
      actingId = rotComp.id;
      skillBanner = `${prev.protagonist.name} & ${rotComp.name} [${rotComp.signatureSkill}] deal ${totalDmg} DMG!`;
    }

    const roundLine = `R${combat.turn}: ${skillBanner}${
      compActions.length > 0 ? ` (${compActions.join("; ")})` : ""
    }${totalHeal > 0 ? ` · +${totalHeal} HP` : ""}`;

    const stamp = Date.now();
    const nextEnemyHp = Math.max(0, combat.enemyHp - totalDmg);
    if (nextEnemyHp <= 0) {
      if (!silent) sound.breakthrough();
      return {
        ...prev,
        pills: nextPills,
        scrolls: nextScrolls,
        activeCombat: {
          ...combat,
          roundStamp: stamp,
          lastHitDmg: totalDmg,
          lastEnemyDmg: 0,
          lastHealAmt: totalHeal,
          wasCrit: critRoll,
          lastPlayerDodged: didDodge,
          lastActionKind,
          counterReady: false,
          enemyTelegraph: false,
          heroSpirit,
          palmCd,
          guardCd,
          dodgeCd,
          enemyHp: 0,
          playerHp: Math.min(combat.playerMaxHp, curHp + totalHeal),
          activeActorId: actingId,
          lastSkillText: `${enemyName} falls before ${prev.protagonist.name}'s blade!`,
          enemyWeakenPct: totalWeakenPct,
          outcome: "victory",
          battleLog: [
            `${enemyName} collapses!`,
            roundLine,
            ...safetyLogs,
            ...combat.battleLog,
          ].slice(0, 14),
        },
      };
    }

    const wasTelegraphed = Boolean(combat.enemyTelegraph);
    const heavyMult = wasTelegraphed ? 1.6 : 1;
    const rawEnemyDmg = Math.max(
      6,
      Math.round(
        enemyAtk *
          heavyMult *
          (1 - totalWeakenPct) *
          (1 - earthDmgRedPct) *
          (0.85 + Math.random() * 0.3)
      )
    );
    const enemyDmg = didDodge || curShield ? 0 : rawEnemyDmg;
    const nextPlayerHp = Math.max(
      0,
      Math.min(combat.playerMaxHp, curHp + totalHeal) - enemyDmg
    );
    const counterLine = didDodge
      ? `Sidestepped ${enemyName}'s ${wasTelegraphed ? "Heavy Strike" : "attack"} completely!`
      : curShield
      ? `Jade Shield absorbs ${enemyName}'s ${rawEnemyDmg}-damage strike!`
      : `${enemyName}${wasTelegraphed ? " unleashes a Heavy Strike" : " strikes back"} for ${enemyDmg} damage.`;

    const nextTelegraph = (combat.turn + 1) % 3 === 0;

    if (nextPlayerHp <= 0) {
      if (!silent) sound.backlash();
      return {
        ...prev,
        pills: nextPills,
        scrolls: nextScrolls,
        activeCombat: {
          ...combat,
          roundStamp: stamp,
          lastHitDmg: totalDmg,
          lastEnemyDmg: enemyDmg,
          lastHealAmt: totalHeal,
          wasCrit: critRoll,
          lastPlayerDodged: didDodge,
          lastActionKind,
          counterReady: nextCounterReady,
          enemyTelegraph: false,
          heroSpirit,
          palmCd,
          guardCd,
          dodgeCd,
          playerHp: 0,
          enemyHp: nextEnemyHp,
          shielded: false,
          activeActorId: "enemy",
          lastSkillText: `${enemyName} overwhelmed your guard!`,
          enemyWeakenPct: totalWeakenPct,
          outcome: "defeat",
          battleLog: [
            "You were forced to fall back!",
            counterLine,
            roundLine,
            ...safetyLogs,
            ...combat.battleLog,
          ].slice(0, 14),
        },
      };
    }

    return {
      ...prev,
      pills: nextPills,
      scrolls: nextScrolls,
      activeCombat: {
        ...combat,
        roundStamp: stamp,
        lastHitDmg: totalDmg,
        lastEnemyDmg: enemyDmg,
        lastHealAmt: totalHeal,
        wasCrit: critRoll,
        lastPlayerDodged: didDodge,
        lastActionKind,
        counterReady: nextCounterReady,
        enemyTelegraph: nextTelegraph,
        heroSpirit,
        palmCd,
        guardCd,
        dodgeCd,
        playerHp: nextPlayerHp,
        enemyHp: nextEnemyHp,
        shielded: false,
        turn: combat.turn + 1,
        comboReady: nextComboReady,
        activeActorId: actingId,
        lastSkillText: skillBanner,
        enemyWeakenPct: totalWeakenPct,
        battleLog: [counterLine, roundLine, ...safetyLogs, ...combat.battleLog].slice(0, 14),
      },
    };
  };

  // Real Auto-Battle Interval (runs automatically while engaged)
  useEffect(() => {
    const combat = game.activeCombat;
    if (!combat || combat.outcome !== "ongoing" || combat.autoBattle === false) {
      return;
    }
    const intervalMs = (combat.speed ?? 1) === 2 ? 500 : 950;
    const id = window.setInterval(() => {
      setGame((prev) => runCombatRound(prev));
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [game.activeCombat?.outcome, game.activeCombat?.autoBattle, game.activeCombat?.speed]);

  const handleToggleAutoBattle = () => {
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              autoBattle: prev.activeCombat.autoBattle === false,
            },
          }
        : prev
    );
  };

  const handleToggleCombatSpeed = () => {
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              speed: (prev.activeCombat.speed ?? 1) === 1 ? 2 : 1,
            },
          }
        : prev
    );
  };

  const handleToggleAutoScrolls = () => {
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              autoUseScrolls: prev.activeCombat.autoUseScrolls === false,
            },
          }
        : prev
    );
  };

  const handleHuntGroveAgain = (groveId: string) => {
    handleResolveGroveVictory();
    window.setTimeout(() => {
      handleStartGroveCombat(groveId);
    }, 30);
  };

  const handleCombatAction = (
    action: "strike" | "palm" | "guard" | "dodge" | "combo" | "retreat"
  ) => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat) return prev;
      if (action === "retreat") {
        return {
          ...prev,
          activeCombat: null,
          log: appendLog(prev.log, prev.day, "Withdrew back to Cloudpeak Sect."),
        };
      }
      if (action === "palm" || action === "guard" || action === "combo" || action === "dodge") {
        sound.breakthrough();
      } else {
        sound.meditate();
      }
      return runCombatRound(prev, action);
    });
  };

  const handleResolveVictory = (verdict: "help" | "takeover" | "destroy") => {
    const combat = game.activeCombat;
    if (!combat || combat.outcome !== "victory") return;
    const target = REALM_TARGETS.find((t) => t.id === combat.targetId);
    if (!target) return;

    sound.harvest();
    const rulerComp = game.companions.find((c) => c.id === target.linkedCompanionId);
    const verdictText =
      verdict === "help"
        ? target.outcomes.help.summary
        : verdict === "takeover"
        ? target.outcomes.takeover.summary
        : target.outcomes.destroy.summary;
    const verdictTitle =
      verdict === "help"
        ? target.outcomes.help.title
        : verdict === "takeover"
        ? target.outcomes.takeover.title
        : target.outcomes.destroy.title;

    setGame((prev) => {
      const cbt = prev.activeCombat;
      if (!cbt || cbt.outcome !== "victory") return prev;

      const rates = calculateEconomyRates(prev);
      const shadowLvl = prev.buildings.shadow_hall ?? 0;
      const gateLvl = prev.buildings.grand_gate ?? 0;
      const spoilMult = (1 + shadowLvl * 0.15) * rates.skillBonuses.raidSpoilMult;
      const fameMult = (1 + gateLvl * 0.15) * rates.skillBonuses.fameMult;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const firstConquest = !prev.conqueredRealms.includes(target.id);

      let stonesEarned = 0;
      let nextQi = prev.qi;
      let nextRight = prev.righteous;
      let nextDemon = prev.demon;
      let nextHerbs = { ...prev.herbs };
      const nextFame = { ...prev.fame };
      let nextRecruited = [...prev.recruitedRulers];
      let nextDestroyed = [...prev.destroyedRealms];
      let verdictMsg = "";

      if (verdict === "help") {
        const out = target.outcomes.help;
        stonesEarned = Math.round(out.stones * spoilMult);
        const fameGain = Math.round(out.fame * fameMult);
        nextRight += out.righteous;
        nextFame.renown += fameGain;
        nextDestroyed = nextDestroyed.filter((id) => id !== target.id);
        verdictMsg = `Aided ${target.name} and supported ${target.rulerName} (+${stonesEarned} Stones, +${fameGain} Renown${firstConquest ? ", +2 Dao Insight" : ""}).`;
      } else if (verdict === "takeover") {
        const out = target.outcomes.takeover;
        stonesEarned = Math.round(out.stones * spoilMult);
        const infGain = Math.round((out.influence + shadowLvl * 2) * rates.skillBonuses.fameMult);
        nextRight += out.righteous;
        nextDemon += out.demon;
        nextFame.influence += infGain;
        if (!nextRecruited.includes(target.id)) {
          nextRecruited.push(target.id);
        }
        nextDestroyed = nextDestroyed.filter((id) => id !== target.id);
        verdictMsg = `Took over ${target.name} and persuaded ${target.rulerName} (+${stonesEarned} Stones, +${target.tributePerSec} Stones/s${firstConquest ? ", +2 Dao Insight" : ""}).`;
      } else {
        const out = target.outcomes.destroy;
        stonesEarned = Math.round(out.stones * spoilMult);
        const dreadGain = Math.round(out.dread * fameMult);
        const qiGain = Math.ceil((r.maxQi * out.qiPct) / 100);
        nextQi = Math.min(r.maxQi, prev.qi + qiGain);
        nextDemon += out.demon;
        nextFame.dread += dreadGain;
        nextHerbs = {
          ...nextHerbs,
          grass: nextHerbs.grass + out.herbs,
          lotus: nextHerbs.lotus + Math.max(1, Math.floor(out.herbs / 3)),
          orchid: nextHerbs.orchid + Math.max(1, Math.floor(out.herbs / 2)),
        };
        if (!nextDestroyed.includes(target.id)) {
          nextDestroyed.push(target.id);
        }
        nextRecruited = nextRecruited.filter((id) => id !== target.id);
        verdictMsg = `Destroyed ${target.name}'s spirit veins (+${stonesEarned} Stones, +${out.herbs} Herbs, +${dreadGain} Dread${firstConquest ? ", +2 Dao Insight" : ""}).`;
      }

      const nextRealmStatus: GameState["realmStatus"] = {
        ...prev.realmStatus,
        [target.id]:
          verdict === "help"
            ? "allied"
            : verdict === "takeover"
            ? "dominated"
            : "destroyed",
      };

      const nextFlags =
        verdict !== "destroy" && !prev.storyFlags.includes("conquered_first_realm")
          ? [...prev.storyFlags, "conquered_first_realm"]
          : prev.storyFlags;

      const campaignSpoils = prev.activeCampaign?.bonusStones ?? 0;
      queueRewardBurst("stones", stonesEarned + campaignSpoils, 0);
      if (firstConquest) {
        queueRewardBurst("insight", 2, 120);
      }
      if (nextQi > prev.qi) {
        queueRewardBurst("qi", nextQi - prev.qi, 180);
      }

      return {
        ...prev,
        stones: prev.stones + stonesEarned + campaignSpoils,
        qi: nextQi,
        herbs: nextHerbs,
        righteous: nextRight,
        demon: nextDemon,
        insightPoints: prev.insightPoints + (firstConquest ? 2 : 0),
        fame: nextFame,
        storyFlags: nextFlags,
        conqueredRealms: firstConquest
          ? [...prev.conqueredRealms, target.id]
          : prev.conqueredRealms,
        recruitedRulers: nextRecruited,
        destroyedRealms: nextDestroyed,
        realmStatus: nextRealmStatus,
        companions: prev.companions.map((c) => {
          const isRuler = c.id === target.linkedCompanionId;
          const inParty = cbt.partyIds.includes(c.id);
          if (!isRuler && !inParty) return c;

          const next = { ...c };
          if (inParty) {
            next.level += 1;
            next.awe = clampStat(next.awe + 5);
          }
          if (isRuler && verdict === "help") {
            next.domainStatus = "allied";
            next.trust = clampStat(next.trust + 12);
            next.affection = clampStat(next.affection + 8);
            next.corruption = clampStat(next.corruption - 6, -100, 100);
          } else if (isRuler && verdict === "takeover") {
            next.domainStatus = "dominated";
            next.affection = clampStat(next.affection + 14);
            next.awe = clampStat(next.awe + 14);
            next.corruption = clampStat(next.corruption + 15, -100, 100);
          } else if (isRuler && verdict === "destroy") {
            next.domainStatus = undefined;
            next.trust = clampStat(next.trust - 12);
            next.awe = clampStat(next.awe + 12);
          }
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        activeCombat: null,
        activeCampaign: null,
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          prev.log,
          prev.day,
          `${verdictMsg}${
            campaignSpoils > 0 ? ` (+${campaignSpoils} Campaign War-Spoils)` : ""
          }${firstConquest ? ` · ${target.name} unlocked as a World Destination & Idle Outpost!` : ""}`
        ),
      };
    });

    setPivotalScene({
      id: `verdict_${target.id}_${Date.now()}`,
      kind: "verdict",
      title: verdictTitle,
      subtitle: `${target.name} · Sovereign Verdict`,
      backdropUrl: SCENE_BACKDROPS.dragon,
      companionId: rulerComp?.id,
      companionName: target.rulerName,
      companionPortrait: rulerComp?.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: verdictText,
      statLine:
        verdict === "takeover"
          ? `Domain Dominated · ${target.rulerName} Pledges Tribute`
          : verdict === "help"
          ? `Domain Allied · ${target.rulerName} Opens Her Sanctuary`
          : "Spirit Veins Plundered",
      sealText: "Realm Verdict",
    });
  };

  const handleStartMission = (missionId: string) => {
    const def = TRAINING_MISSIONS.find((m) => m.id === missionId);
    if (!def) return;
    sound.meditate();
    setGame((prev) => {
      const busy = new Set(prev.activeMissions.flatMap((m) => m.companionIds));
      const available = prev.companions.filter(
        (c) =>
          c.recruited &&
          !c.staysInDomain &&
          !busy.has(c.id) &&
          !prev.partyIds.includes(c.id)
      );
      if (available.length === 0) return prev;
      const supplies = { pills: def.supplies?.pills, scrolls: def.supplies?.scrolls };
      if (!canPay(prev, supplies)) return prev;
      const chosen = available.slice(0, 2).map((c) => c.id);
      const rates = calculateEconomyRates(prev);
      const durationMs = Math.round(def.durationSec * rates.missionTimeMult * 1000);

      return {
        ...payCost(prev, supplies),
        activeMissions: [
          ...prev.activeMissions,
          {
            missionId,
            companionIds: chosen,
            endTime: Date.now() + durationMs,
          },
        ],
        log: appendLog(
          prev.log,
          prev.day,
          `Dispatched ${chosen.length} companion(s) to ${def.name}.`
        ),
      };
    });
  };

  const handleClaimMission = (missionIndex: number) => {
    sound.harvest();
    setGame((prev) => {
      const mission = prev.activeMissions[missionIndex];
      if (!mission || Date.now() < mission.endTime) return prev;
      const def = TRAINING_MISSIONS.find((m) => m.id === mission.missionId);
      if (!def) return prev;

      const rates = calculateEconomyRates(prev);
      const stonesEarned = Math.round(def.rewardStones * rates.skillBonuses.missionLootMult);
      const grassEarned = Math.round(def.rewardGrass * rates.skillBonuses.missionLootMult);
      const fameEarned = Math.round(def.rewardFame * rates.skillBonuses.fameMult);

      const nextHerbs = {
        ...prev.herbs,
        grass: prev.herbs.grass + grassEarned,
      };
      if (def.rewardSpecialHerb) {
        nextHerbs[def.rewardSpecialHerb.key] += def.rewardSpecialHerb.count;
      }

      const totalHerbReward = grassEarned + (def.rewardSpecialHerb?.count ?? 0);
      queueRewardBurst("stones", stonesEarned, 0);
      queueRewardBurst("herbs", totalHerbReward, 110);

      return {
        ...prev,
        stones: prev.stones + stonesEarned,
        herbs: nextHerbs,
        fame: { ...prev.fame, renown: prev.fame.renown + fameEarned },
        activeMissions: prev.activeMissions.filter((_, idx) => idx !== missionIndex),
        companions: prev.companions.map((c) => {
          if (!mission.companionIds.includes(c.id)) return c;
          const next = {
            ...c,
            level: c.level + 1,
            trust: clampStat(c.trust + 4),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          prev.log,
          prev.day,
          `Expedition returned from ${def.name} (+${stonesEarned} Stones, +${grassEarned} Herbs).`
        ),
      };
    });
  };

  // --- Companion Romance, Quests, Domains, Pavilion & Living Pulse ---
  const handleGiftPill = (companionId: string) => {
    setGame((prev) => {
      if (prev.pills.qiPill <= 0) return prev;
      const gifted = prev.companions.find((c) => c.id === companionId);
      if (!gifted) return prev;
      sound.harvest();
      const rates = calculateEconomyRates(prev);
      const jadeBonus = Math.floor((prev.buildings.jade_pavilion ?? 0) * 1.5);
      const affGain = Math.round((8 + jadeBonus) * rates.skillBonuses.affectionMult);
      const jealGain = Math.max(1, Math.round(4 * rates.skillBonuses.jealousyMult));

      const nextCompanions = prev.companions.map((c) => {
        if (c.id === companionId) {
          const next = {
            ...c,
            affection: clampStat(c.affection + affGain),
            trust: clampStat(c.trust + 5),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        if (c.recruited && c.gender === "female" && c.affection >= 20) {
          const next = { ...c, jealousy: clampStat(c.jealousy + jealGain) };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        return c;
      });

      return {
        ...prev,
        pills: { ...prev.pills, qiPill: prev.pills.qiPill - 1 },
        companions: nextCompanions,
        log: appendLog(prev.log, prev.day, `Gifted a Spirit Qi Pill to ${gifted.name}.`),
      };
    });
  };

  const handleUseIncense = (companionId: string) => {
    setGame((prev) => {
      if ((prev.pills.lotusIncense ?? 0) <= 0) return prev;
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      sound.message();
      const rates = calculateEconomyRates(prev);
      const affGain = Math.round(12 * rates.skillBonuses.affectionMult);

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next = {
          ...c,
          affection: clampStat(c.affection + affGain),
          corruption: clampStat(c.corruption + 8, -100, 100),
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      });
      return {
        ...prev,
        pills: { ...prev.pills, lotusIncense: prev.pills.lotusIncense - 1 },
        companions: nextCompanions,
        log: appendLog(
          prev.log,
          prev.day,
          `Lit Velvet Lotus Incense with ${target.name} in the Inner Pavilion.`
        ),
      };
    });
  };

  const handleMentorCompanion = (companionId: string, mode: "train" | "corrupt") => {
    sound.meditate();
    setGame((prev) => {
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      const rates = calculateEconomyRates(prev);
      const affGain = Math.round(5 * rates.skillBonuses.affectionMult);

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next =
          mode === "train"
            ? {
                ...c,
                level: c.level + 1,
                trust: clampStat(c.trust + 6),
                awe: clampStat(c.awe + 5),
                corruption: clampStat(c.corruption - 8, -100, 100),
              }
            : {
                ...c,
                level: c.level + 1,
                affection: clampStat(c.affection + affGain),
                awe: clampStat(c.awe + 6),
                corruption: clampStat(c.corruption + 12, -100, 100),
              };
        next.romanceStage = computeRomanceStage(next);
        return next;
      });

      return {
        ...prev,
        righteous: prev.righteous + (mode === "train" ? 4 : 0),
        demon: prev.demon + (mode === "corrupt" ? 5 : 0),
        companions: nextCompanions,
        log: appendLog(
          prev.log,
          prev.day,
          mode === "train"
            ? `Guided ${target.name}'s martial path (+Level, +Trust, +Immortal).`
            : `Whispered forbidden truths to ${target.name} (+Level, +Corruption, +Demon).`
        ),
      };
    });
  };

  const handleAdvanceRecruitQuest = (companionId: string) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || comp.recruited || comp.staysInDomain) return;
    const arrival = getCompanionArrivalInfo(
      comp,
      game.buildings,
      game.realmIndex,
      game.realmStatus
    );
    if (!arrival.arrived) return;

    const steps = getCompanionRecruitSteps(comp, game.realmStatus);
    const stepIdx = game.recruitProgress[companionId] ?? 0;
    const step = steps[stepIdx];
    if (!step) return;

    if (step.reqStones && game.stones < step.reqStones) return;
    if (step.reqPower && economy.playerPower < step.reqPower) return;
    if (step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills) return;
    if (step.reqHerbs) {
      const entries = Object.entries(step.reqHerbs) as [CropKey, number][];
      if (!entries.every(([k, req]) => (game.herbs[k] ?? 0) >= req)) return;
    }

    const isFinalStep = stepIdx + 1 >= steps.length;
    sound.breakthrough();

    const userBeat: ChatMessage = {
      id: `rec_u_${Date.now()}`,
      role: "user",
      text: step.dialogueLine,
      tone: "noble",
      timestamp: Date.now(),
    };
    const compBeat: ChatMessage = {
      id: `rec_c_${Date.now() + 1}`,
      role: "companion",
      text: step.replyLine,
      innerThought: step.innerThought,
      timestamp: Date.now() + 1,
      statSummary: isFinalStep
        ? `Inducted into Cloudpeak Sect`
        : `Gate Quest Step ${stepIdx + 1}/${steps.length} Complete`,
    };

    setGame((prev) => {
      const nextHerbs = { ...prev.herbs };
      if (step.reqHerbs) {
        for (const [k, req] of Object.entries(step.reqHerbs) as [
          CropKey,
          number
        ][]) {
          nextHerbs[k] -= req;
        }
      }
      const maxParty = calculateEconomyRates(prev).skillBonuses.maxPartySize;
      const nextPartyIds =
        isFinalStep && prev.partyIds.length < maxParty && !prev.partyIds.includes(companionId)
          ? [...prev.partyIds, companionId]
          : prev.partyIds;

      const nextState: GameState = {
        ...prev,
        stones: prev.stones - (step.reqStones ?? 0),
        herbs: nextHerbs,
        pills: step.reqPills
          ? { ...prev.pills, qiPill: (prev.pills.qiPill ?? 0) - step.reqPills }
          : prev.pills,
        recruitProgress: {
          ...prev.recruitProgress,
          [companionId]: stepIdx + 1,
        },
        partyIds: nextPartyIds,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            recruited: isFinalStep ? true : c.recruited,
            trust: clampStat(c.trust + (isFinalStep ? 6 : 3)),
            affection: clampStat(c.affection + (isFinalStep ? 6 : 3)),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), userBeat, compBeat]),
        },
        log: appendLog(
          prev.log,
          prev.day,
          isFinalStep
            ? `${comp.name} (${comp.title}) swore an oath at the Mountain Gate and joined Cloudpeak Sect!`
            : `Advanced gate audience with ${comp.name}: ${step.title}.`
        ),
      };

      if (isFinalStep && (nextState.pendingDispatches?.length ?? 0) < 3) {
        const ev = pickEligibleDispatch(nextState);
        if (ev) {
          nextState.pendingDispatches = [...(nextState.pendingDispatches ?? []), ev];
        }
      }
      return nextState;
    });

    if (isFinalStep) {
      setCompRosterFilter("active");
      setPivotalScene({
        id: `recruit_${comp.id}_${Date.now()}`,
        kind: "recruit",
        title: `${comp.name} Enters Cloudpeak Sect`,
        subtitle: `${comp.title} · Mountain Gate Oath`,
        backdropUrl: SCENE_BACKDROPS.village,
        companionId: comp.id,
        companionName: comp.name,
        companionPortrait: comp.portraitUrl,
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: game.protagonist.name,
        narrative: step.replyLine,
        innerThought: step.innerThought,
        statLine: `Joined Active Sect Roster · ${comp.combatRole} (${comp.signatureSkill})`,
        sealText: "Sect Oath",
      });
    }
  };

  const handleAdvanceMaidenQuest = (companionId: string) => {
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === companionId);
    if (!questDef) return;
    setGame((prev) => {
      const comp = prev.companions.find((c) => c.id === companionId);
      if (!comp) return prev;
      const rStatus = prev.realmStatus[questDef.realmId];
      if (rStatus !== "allied" && rStatus !== "dominated") return prev;

      const stage = prev.maidenQuests[companionId] ?? 0;
      if (stage >= 3) return prev;
      const step = questDef.steps[stage];
      if (!step) return prev;

      const rates = calculateEconomyRates(prev);
      if (comp.affection < step.reqAffection) return prev;
      if (step.reqStones && prev.stones < step.reqStones) return prev;
      if (step.reqIncense && (prev.pills.lotusIncense ?? 0) < step.reqIncense) return prev;
      if (step.reqPower && rates.playerPower < step.reqPower) return prev;
      if (step.reqHerbs) {
        const entries = Object.entries(step.reqHerbs) as [CropKey, number][];
        if (!entries.every(([k, req]) => (prev.herbs[k] ?? 0) >= req)) return prev;
      }

      sound.breakthrough();
      const nextHerbs = { ...prev.herbs };
      if (step.reqHerbs) {
        for (const [k, req] of Object.entries(step.reqHerbs) as [CropKey, number][]) {
          nextHerbs[k] -= req;
        }
      }
      const nextStage = stage + 1;
      const completed = nextStage >= 3;
      queueRewardBurst("insight", step.insightGain, 0);

      return {
        ...prev,
        stones: prev.stones - (step.reqStones ?? 0),
        herbs: nextHerbs,
        pills: step.reqIncense
          ? {
              ...prev.pills,
              lotusIncense: (prev.pills.lotusIncense ?? 0) - step.reqIncense,
            }
          : prev.pills,
        insightPoints: prev.insightPoints + step.insightGain,
        maidenQuests: {
          ...prev.maidenQuests,
          [companionId]: nextStage,
        },
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            affection: clampStat(c.affection + step.affGain),
            trust: clampStat(c.trust + (step.trustGain ?? 0)),
            awe: clampStat(c.awe + (step.aweGain ?? 0)),
            corruption: clampStat(c.corruption + (step.corruptionGain ?? 0), -100, 100),
            recruited: completed ? true : c.recruited,
            staysInDomain: completed ? false : c.staysInDomain,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        log: appendLog(
          prev.log,
          prev.day,
          completed
            ? `Maiden Quest Complete! ${comp.name} stepped out of her domain to join your Sect Party (+${step.insightGain} Dao Insight)!`
            : `Completed "${step.title}" for ${comp.name} (+${step.insightGain} Dao Insight).`
        ),
      };
    });
  };

  const handleVisitDomain = (companionId: string) => {
    setChatError(null);
    setActiveChatId(companionId);
    setCurrentTab("companions");
  };

  const handleReapDomainBenefit = (realmId: string) => {
    const now = Date.now();
    const target = REALM_TARGETS.find((t) => t.id === realmId);
    if (!target) return;
    setGame((prev) => {
      const rStatus = prev.realmStatus[realmId];
      if (rStatus !== "allied" && rStatus !== "dominated") return prev;
      if ((prev.domainBenefitCooldowns[realmId] ?? 0) > now) return prev;

      sound.harvest();
      const rates = calculateEconomyRates(prev);
      const scale = rates.skillBonuses.domainBonusMult;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const cooldownMs = Math.max(
        20000,
        (90 - rates.skillBonuses.domainCooldownReductionSec) * 1000
      );

      const stonesGift = Math.round(target.rewardStones * 0.45 * scale);
      const qiGift = Math.round(r.maxQi * 0.18 * scale);
      const nextHerbs = { ...prev.herbs };
      const nextPills = { ...prev.pills };
      let extraText = "";

      if (realmId === "azure_mist_valley") {
        nextHerbs.grass += Math.round(4 * scale);
        extraText = `+${Math.round(4 * scale)} Spirit Grass`;
      } else if (realmId === "crimson_lotus_gorge") {
        nextHerbs.orchid += Math.round(2 * scale);
        nextPills.lotusIncense += 1;
        extraText = `+${Math.round(2 * scale)} Blood Orchids, +1 Velvet Incense`;
      } else if (realmId === "jade_merchant_city") {
        extraText = `+${Math.round(10 * scale)} Court Influence`;
      } else if (realmId === "emerald_bamboo_sanctuary") {
        nextHerbs.lotus += Math.round(2 * scale);
        nextPills.breakPill += 1;
        extraText = `+${Math.round(2 * scale)} Jade Lotuses, +1 Breakthrough Elixir`;
      } else if (realmId === "frostveil_domain") {
        nextHerbs.lotus += Math.round(2 * scale);
        extraText = `+${Math.round(2 * scale)} Jade Lotuses & Astral Qi`;
      } else if (realmId === "ashen_blade_wastes") {
        nextHerbs.orchid += Math.round(3 * scale);
        nextPills.demonPill += 1;
        extraText = `+${Math.round(3 * scale)} Orchids, +1 Blood-Marrow Pill`;
      } else if (realmId === "velvet_abyss_citadel") {
        nextPills.lotusIncense += 1;
        nextPills.demonPill += 1;
        extraText = "+1 Velvet Incense, +1 Blood-Marrow Pill";
      } else {
        nextPills.tribulationPill += 1;
        extraText = "+1 Heaven-Defying Pill";
      }

      queueRewardBurst("stones", stonesGift, 0);
      queueRewardBurst("qi", qiGift, 110);

      return {
        ...prev,
        stones: prev.stones + stonesGift,
        qi: Math.min(r.maxQi, prev.qi + qiGift),
        herbs: nextHerbs,
        pills: nextPills,
        fame:
          realmId === "jade_merchant_city"
            ? { ...prev.fame, influence: prev.fame.influence + Math.round(10 * scale) }
            : prev.fame,
        domainBenefitCooldowns: {
          ...prev.domainBenefitCooldowns,
          [realmId]: now + cooldownMs,
        },
        companions: prev.companions.map((c) => {
          if (c.id !== target.linkedCompanionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + 3),
            trust: clampStat(c.trust + 2),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        log: appendLog(
          prev.log,
          prev.day,
          `Visited ${target.rulerName}'s Domain Sanctuary (+${stonesGift} Stones, +${qiGift} Qi, ${extraText}).`
        ),
      };
    });
  };

  const handleKissCompanion = (companionId: string) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || comp.gender !== "female" || comp.affection < 45) return;
    sound.message();

    const kissNarrative = `*Before she can finish her next sharp remark, you step inside her guard and capture her lips in a slow, lingering kiss. When you finally part, ${comp.name}'s lashes tremble and her palm rests flush against your chest.* "You—shameless as ever..."`;
    const kissThought = "My knees nearly gave out just from that...";

    const msg: ChatMessage = {
      id: `kiss_${Date.now()}`,
      role: "companion",
      text: kissNarrative,
      innerThought: kissThought,
      timestamp: Date.now(),
      statSummary: "+4 Affection · +2 Trust · -3 Jealousy",
    };

    setGame((prev) => ({
      ...prev,
      companions: prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next = {
          ...c,
          affection: clampStat(c.affection + 4),
          trust: clampStat(c.trust + 2),
          jealousy: clampStat(c.jealousy - 3),
          kissCount: (c.kissCount ?? 0) + 1,
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      chatHistory: {
        ...prev.chatHistory,
        [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), msg]),
      },
      log: appendLog(prev.log, prev.day, `Shared a lingering kiss with ${comp.name}.`),
    }));

    setPivotalScene({
      id: `kiss_${comp.id}_${Date.now()}`,
      kind: "kiss",
      title: `Beneath the Lanterns with ${comp.name}`,
      subtitle: `${comp.title} · Lingering Kiss`,
      backdropUrl: SCENE_BACKDROPS.pavilion,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: comp.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: kissNarrative,
      innerThought: kissThought,
      statLine: "+4 Affection · +2 Trust · -3 Jealousy",
      sealText: "Stolen Kiss",
    });
  };

  const handleFadeToBlackTryst = (companionId: string) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || comp.gender !== "female" || comp.affection < 65) return;
    sound.message();

    const trystNarrative = `*${comp.name} exhales softly as you untie the crimson silk canopy and draw the curtains shut against the moonlight. Heated kisses trail from her lips down to her bare shoulder while the lotus candles flicker low... Outside, night drifts peacefully across the eaves until dawn warms the chamber.*\n\n(Tryst Concluded — Fade to Black)`;
    const trystThought = "Not even heaven could tear me away from him after tonight.";

    const msg: ChatMessage = {
      id: `tryst_${Date.now()}`,
      role: "companion",
      isFadeToBlack: true,
      text: trystNarrative,
      innerThought: trystThought,
      timestamp: Date.now(),
      statSummary: "+8 Affection · +4 Trust · -6 Jealousy",
    };

    setGame((prev) => ({
      ...prev,
      companions: prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next = {
          ...c,
          affection: clampStat(c.affection + 8),
          trust: clampStat(c.trust + 4),
          jealousy: clampStat(c.jealousy - 6),
          trystCount: (c.trystCount ?? 0) + 1,
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      chatHistory: {
        ...prev.chatHistory,
        [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), msg]),
      },
      log: appendLog(
        prev.log,
        prev.day,
        `Spent a private moonlit night behind crimson curtains with ${comp.name}.`
      ),
    }));

    setPivotalScene({
      id: `tryst_${comp.id}_${Date.now()}`,
      kind: "tryst",
      title: `Velvet Night with ${comp.name}`,
      subtitle: `${comp.title} · Fade to Black`,
      backdropUrl: SCENE_BACKDROPS.pavilion,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: comp.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: trystNarrative,
      innerThought: trystThought,
      statLine: "+8 Affection · +4 Trust · -6 Jealousy",
      sealText: "Crimson Curtain",
      isFadeToBlack: true,
    });
  };

  const applyGatheringDeltas = (
    companions: Companion[],
    deltas: Record<string, { affection: number; trust: number; awe: number; jealousy: number }>,
    affectionMult: number,
    jealousyMult: number
  ) => {
    return companions.map((c) => {
      const d = deltas[c.id];
      if (!d) return c;
      const next = {
        ...c,
        affection: clampStat(c.affection + Math.round(d.affection * affectionMult)),
        trust: clampStat(c.trust + d.trust),
        awe: clampStat(c.awe + d.awe),
        jealousy: clampStat(
          c.jealousy + (d.jealousy > 0 ? Math.round(d.jealousy * jealousyMult) : d.jealousy)
        ),
      };
      next.romanceStage = computeRomanceStage(next);
      return next;
    });
  };

  const handleToggleAiFreshProse = () => {
    setGame((prev) => ({ ...prev, aiFreshProse: !prev.aiFreshProse }));
  };

  const handleStartGathering = async (
    invitedIds: string[],
    occasion: GatheringOccasion
  ) => {
    const invited = game.companions.filter((c) => invitedIds.includes(c.id));
    if (invited.length < 2 || isHostingGathering) return;
    setGatheringError(null);
    setIsHostingGathering(true);

    const recordPavilionFlag = (flags: string[]) =>
      flags.includes("secret_pavilion_pact") ? flags : [...flags, "secret_pavilion_pact"];

    try {
      if (!game.aiFreshProse) {
        throw new Error("Prebaked canon mode");
      }
      const res = await fetch("/api/companion/gathering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companions: invited,
          occasion,
          gameState: {
            protagonistName: game.protagonist.name,
            originName: economy.origin.name,
            costumeName: economy.costume.name,
            realmName: realm.name,
            alignmentLabel: alignment.label,
            renown: game.fame.renown,
            dread: game.fame.dread,
            influence: game.fame.influence,
            storyFlags: game.storyFlags,
          },
        }),
      });
      if (!res.ok) throw new Error("Falling back to local scene");
      const data = await res.json();
      const turn = {
        id: `turn_${Date.now()}`,
        narratorNote: data.narratorNote,
        isFadeToBlack: occasion === "tryst",
        beats: data.beats ?? [],
        timestamp: Date.now(),
      };
      sound.message();
      setGame((prev) => {
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          storyFlags: recordPavilionFlag(prev.storyFlags),
          companions: applyGatheringDeltas(
            prev.companions,
            data.deltas ?? {},
            rates.skillBonuses.affectionMult,
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            invitedIds,
            occasion,
            turns: [turn],
            followUpChoices: data.followUpChoices ?? [],
          },
        };
      });
    } catch {
      const local = buildLocalGatheringTurn(invited, occasion, undefined, alignment.type);
      sound.message();
      setGame((prev) => {
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          storyFlags: recordPavilionFlag(prev.storyFlags),
          companions: applyGatheringDeltas(
            prev.companions,
            local.deltas,
            rates.skillBonuses.affectionMult,
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            invitedIds,
            occasion,
            turns: [local.turn],
            followUpChoices: local.followUpChoices,
          },
        };
      });
    } finally {
      setIsHostingGathering(false);
    }
  };

  const handleAdvanceGathering = async (option: DialogueOption) => {
    if (!game.gathering || isHostingGathering) return;
    const invited = game.companions.filter((c) =>
      game.gathering?.invitedIds.includes(c.id)
    );
    const occasion = game.gathering.occasion;
    const isCurtainTurn = occasion === "tryst" || Boolean(option.isFadeToBlack);
    setGatheringError(null);
    setIsHostingGathering(true);

    try {
      if (!game.aiFreshProse) {
        throw new Error("Prebaked canon mode");
      }
      const res = await fetch("/api/companion/gathering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companions: invited,
          occasion: isCurtainTurn ? "tryst" : occasion,
          playerLine: option.prompt,
          previousTurns: game.gathering.turns.slice(-3),
          gameState: {
            protagonistName: game.protagonist.name,
            originName: economy.origin.name,
            costumeName: economy.costume.name,
            realmName: realm.name,
            alignmentLabel: alignment.label,
            renown: game.fame.renown,
            dread: game.fame.dread,
            influence: game.fame.influence,
            storyFlags: game.storyFlags,
          },
        }),
      });
      if (!res.ok) throw new Error("Falling back to local scene");
      const data = await res.json();
      const turn = {
        id: `turn_${Date.now()}`,
        playerLine: option.prompt,
        narratorNote: data.narratorNote,
        isFadeToBlack: isCurtainTurn,
        beats: data.beats ?? [],
        timestamp: Date.now(),
      };
      sound.message();
      setGame((prev) => {
        if (!prev.gathering) return prev;
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          companions: applyGatheringDeltas(
            prev.companions,
            data.deltas ?? {},
            rates.skillBonuses.affectionMult,
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            ...prev.gathering,
            turns: [...prev.gathering.turns, turn],
            followUpChoices: data.followUpChoices ?? [],
          },
        };
      });
    } catch {
      const local = buildLocalGatheringTurn(
        invited,
        isCurtainTurn ? "tryst" : occasion,
        option.prompt,
        alignment.type
      );
      sound.message();
      setGame((prev) => {
        if (!prev.gathering) return prev;
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          companions: applyGatheringDeltas(
            prev.companions,
            local.deltas,
            rates.skillBonuses.affectionMult,
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            ...prev.gathering,
            turns: [...prev.gathering.turns, local.turn],
            followUpChoices: local.followUpChoices,
          },
        };
      });
    } finally {
      setIsHostingGathering(false);
    }
  };

  const handleEndGathering = () => {
    setGatheringError(null);
    setGame((prev) => ({ ...prev, gathering: null }));
  };

  const handleGeneratePulse = () => {
    sound.message();
    setGame((prev) => {
      const ev = generateSectPulseEvent(prev.companions, prev.day);
      if (!ev) return prev;
      return {
        ...prev,
        livingEvents: [ev, ...prev.livingEvents].slice(0, 10),
      };
    });
  };

  const handleResolvePulse = (eventId: string, choice: SectPulseChoice) => {
    sound.harvest();
    setGame((prev) => {
      const ev = prev.livingEvents.find((e) => e.id === eventId);
      if (!ev || ev.resolved) return prev;
      return {
        ...prev,
        stones: prev.stones + (choice.stones ?? 0),
        righteous: prev.righteous + (choice.righteous ?? 0),
        demon: prev.demon + (choice.demon ?? 0),
        companions: prev.companions.map((c) => {
          if (c.id !== ev.actorId && c.id !== ev.targetId) return c;
          const isActor = c.id === ev.actorId;
          let nextInter = c.interRomance;
          if (choice.breakInterRomance) nextInter = undefined;
          if (choice.deepenInterRomance && nextInter) {
            nextInter = {
              ...nextInter,
              status: nextInter.status === "secret_crush" ? "courting" : "bonded",
            };
          }
          const next = {
            ...c,
            affection: clampStat(
              c.affection + (isActor ? choice.actorAff ?? 0 : choice.targetAff ?? 0)
            ),
            trust: clampStat(
              c.trust + (isActor ? choice.actorTrust ?? 0 : choice.targetTrust ?? 0)
            ),
            jealousy: clampStat(
              c.jealousy + (isActor ? choice.actorJeal ?? 0 : choice.targetJeal ?? 0)
            ),
            interRomance: nextInter,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        livingEvents: prev.livingEvents.map((e) =>
          e.id === eventId
            ? { ...e, resolved: true, resolutionText: choice.outcomeText }
            : e
        ),
        log: appendLog(prev.log, prev.day, `${ev.title}: ${choice.outcomeText}`),
      };
    });
  };

  const handleSelectDialogueOption = async (
    companionId: string,
    option: DialogueOption
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || isSendingChat) return;
    if (!checkOptionRequirements(option.req, comp, game).met) return;

    const rawDeltas = option.deltas ?? {};
    const isFemale = comp.gender === "female";
    const effAff =
      rawDeltas.affection && rawDeltas.affection > 0 && isFemale
        ? Math.max(1, Math.round(rawDeltas.affection * economy.skillBonuses.affectionMult))
        : rawDeltas.affection ?? 0;
    const effJeal =
      !isFemale
        ? 0
        : rawDeltas.jealousy && rawDeltas.jealousy > 0
        ? Math.max(1, Math.round(rawDeltas.jealousy * economy.skillBonuses.jealousyMult))
        : rawDeltas.jealousy ?? 0;
    const deltas = {
      ...rawDeltas,
      affection: effAff,
      jealousy: effJeal,
    };

    const affLabel = isFemale ? "Affection" : "Brotherhood";
    const statParts: string[] = [];
    if (deltas.affection) statParts.push(`${deltas.affection > 0 ? "+" : ""}${deltas.affection} ${affLabel}`);
    if (deltas.trust) statParts.push(`${deltas.trust > 0 ? "+" : ""}${deltas.trust} Trust`);
    if (deltas.awe) statParts.push(`${deltas.awe > 0 ? "+" : ""}${deltas.awe} Awe`);
    if (deltas.jealousy) statParts.push(`${deltas.jealousy > 0 ? "+" : ""}${deltas.jealousy} Jealousy`);
    if (deltas.corruption) statParts.push(`${deltas.corruption > 0 ? "+" : ""}${deltas.corruption} Corruption`);
    if (option.setFlag) statParts.push(`Flag: ${getFlagDisplayName(option.setFlag)}`);

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      text: option.prompt,
      tone: option.tone,
      timestamp: Date.now(),
    };

    let replyText =
      option.localReply ??
      "She meets your gaze for a long moment before answering softly.";
    let thoughtText = option.localThought;

    if (game.aiFreshProse) {
      setIsSendingChat(true);
      setChatError(null);
      try {
        const otherComps = game.companions.filter((c) => c.id !== companionId);
        const existingHistory = game.chatHistory[companionId] ?? [];
        const response = await fetch("/api/companion/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            companion: comp,
            otherCompanions: otherComps,
            tone: option.tone,
            guidedBeat: {
              prompt: option.prompt,
              canonicalReply: replyText,
              canonicalThought: thoughtText ?? "",
              setFlag: option.setFlag,
            },
            gameState: {
              realmName: realm.name,
              publicTitle,
              protagonistName: game.protagonist.name,
              originName: economy.origin.name,
              costumeName: economy.costume.name,
              day: game.day,
              righteous: game.righteous,
              demon: game.demon,
              renown: game.fame.renown,
              dread: game.fame.dread,
              influence: game.fame.influence,
              storyFlags: game.storyFlags,
              alignmentLabel: alignment.label,
              recentLogs: game.log.slice(0, 5),
            },
            history: existingHistory.slice(-8),
            message: option.prompt,
          }),
        });
        if (response.ok) {
          const data = await response.json();
          if (typeof data.reply === "string" && data.reply.trim()) {
            replyText = data.reply.trim();
          }
          if (typeof data.innerThought === "string" && data.innerThought.trim()) {
            thoughtText = data.innerThought.trim();
          }
        }
      } catch {
        // Fallback smoothly to canonical prebaked reply
      } finally {
        setIsSendingChat(false);
      }
    }

    sound.message();

    const replyMsg: ChatMessage = {
      id: `c_${Date.now() + 1}`,
      role: "companion",
      text: replyText,
      innerThought: thoughtText,
      isFadeToBlack: option.isFadeToBlack,
      timestamp: Date.now() + 1,
      statSummary: statParts.length > 0 ? statParts.join(" · ") : undefined,
    };

    setGame((prev) => {
      const nextFlags =
        option.setFlag && !prev.storyFlags.includes(option.setFlag)
          ? [...prev.storyFlags, option.setFlag]
          : prev.storyFlags;
      return {
        ...prev,
        righteous: prev.righteous + (deltas.righteous ?? 0),
        demon: prev.demon + (deltas.demon ?? 0),
        storyFlags: nextFlags,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + (deltas.affection ?? 0)),
            trust: clampStat(c.trust + (deltas.trust ?? 0)),
            awe: clampStat(c.awe + (deltas.awe ?? 0)),
            jealousy: clampStat(c.jealousy + (deltas.jealousy ?? 0)),
            corruption: clampStat(
              c.corruption + (deltas.corruption ?? 0),
              -100,
              100
            ),
            lastThought: thoughtText || c.lastThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        counters: {
          ...prev.counters,
          chats: (prev.counters?.chats ?? 0) + 1,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), userMsg, replyMsg]),
        },
      };
    });
  };

  const handleTriggerMilestone = (
    companionId: string,
    milestone: MilestoneSceneDef
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp) return;
    if ((comp.completedMilestones ?? []).includes(milestone.id)) return;
    if (milestone.elevationRank && comp.formalRank) return;
    if (comp.affection < milestone.reqAffection || comp.trust < milestone.reqTrust) {
      return;
    }

    sound.breakthrough();

    const d = milestone.deltas;
    const parts: string[] = [];
    if (d.affection) parts.push(`+${d.affection} Affection`);
    if (d.trust) parts.push(`+${d.trust} Trust`);
    if (d.awe) parts.push(`+${d.awe} Awe`);
    if (d.jealousy) parts.push(`${d.jealousy} Jealousy`);
    if (milestone.elevationRank) parts.push(`Crowned: ${milestone.elevationRank}`);

    const sceneMsg: ChatMessage = {
      id: `ms_${Date.now()}`,
      role: "companion",
      text: milestone.sceneText,
      innerThought: milestone.innerThought,
      isFadeToBlack: milestone.isFadeToBlack,
      timestamp: Date.now(),
      statSummary: parts.join(" · "),
    };

    const logMsg = milestone.elevationRank
      ? `Crowned ${comp.name} as ${milestone.elevationRank}!`
      : `Experienced "${milestone.title}" with ${comp.name}.`;

    setGame((prev) => ({
      ...prev,
      righteous: prev.righteous + (d.righteous ?? 0),
      demon: prev.demon + (d.demon ?? 0),
      companions: prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next: Companion = {
          ...c,
          affection: clampStat(c.affection + (d.affection ?? 0)),
          trust: clampStat(c.trust + (d.trust ?? 0)),
          awe: clampStat(c.awe + (d.awe ?? 0)),
          jealousy: clampStat(c.jealousy + (d.jealousy ?? 0)),
          corruption: clampStat(c.corruption + (d.corruption ?? 0), -100, 100),
          kissCount:
            milestone.kind === "kiss" ? (c.kissCount ?? 0) + 1 : c.kissCount,
          trystCount: milestone.isFadeToBlack
            ? (c.trystCount ?? 0) + 1
            : c.trystCount,
          formalRank: milestone.elevationRank ?? c.formalRank,
          completedMilestones: [...(c.completedMilestones ?? []), milestone.id],
          lastThought: milestone.innerThought,
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
      chatHistory: {
        ...prev.chatHistory,
        [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), sceneMsg]),
      },
      log: appendLog(prev.log, prev.day, logMsg),
    }));

    setPivotalScene({
      id: `ms_${comp.id}_${milestone.id}_${Date.now()}`,
      kind: milestone.elevationRank
        ? "elevation"
        : milestone.isFadeToBlack
        ? "tryst"
        : milestone.kind === "kiss"
        ? "kiss"
        : "recruit",
      title: milestone.title,
      subtitle: `${comp.name} · ${milestone.subtitle}`,
      backdropUrl: milestone.isFadeToBlack
        ? SCENE_BACKDROPS.pavilion
        : milestone.elevationRank
        ? SCENE_BACKDROPS.village
        : SCENE_BACKDROPS.pavilion,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: comp.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: milestone.sceneText,
      innerThought: milestone.innerThought,
      statLine: parts.join(" · "),
      sealText: milestone.elevationRank
        ? milestone.elevationRank
        : milestone.isFadeToBlack
        ? "Crimson Curtain"
        : milestone.kind === "kiss"
        ? "Stolen Kiss"
        : "Milestone",
      isFadeToBlack: milestone.isFadeToBlack,
    });
  };

  const handleReplayMilestone = (
    companionId: string,
    milestone: MilestoneSceneDef
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp) return;
    setPivotalScene({
      id: `replay_${comp.id}_${milestone.id}_${Date.now()}`,
      kind: milestone.elevationRank
        ? "elevation"
        : milestone.isFadeToBlack
        ? "tryst"
        : milestone.kind === "kiss"
        ? "kiss"
        : "recruit",
      title: milestone.title,
      subtitle: `${comp.name} · Memory Scroll`,
      backdropUrl: milestone.isFadeToBlack
        ? SCENE_BACKDROPS.pavilion
        : SCENE_BACKDROPS.village,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: comp.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: milestone.sceneText,
      innerThought: milestone.innerThought,
      sealText: milestone.elevationRank ?? "Memory Scroll",
      isFadeToBlack: milestone.isFadeToBlack,
    });
  };

  const handleClearChat = (companionId: string) => {
    setChatError(null);
    setAiFollowUps((prev) => ({ ...prev, [companionId]: [] }));
    setGame((prev) => ({
      ...prev,
      chatHistory: {
        ...prev.chatHistory,
        [companionId]: [],
      },
    }));
  };

  /** Free-typed AI chat (AI mode). Keeps the player's text on failure. */
  const handleSendFreeChat = async (
    companionId: string,
    text: string,
    tone: DialogueTone = "charm"
  ): Promise<boolean> => {
    const comp = game.companions.find((c) => c.id === companionId);
    const message = text.trim().slice(0, 400);
    if (!comp || !message || isSendingChat) return false;
    setIsSendingChat(true);
    setChatError(null);
    try {
      const response = await fetch("/api/companion/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companion: comp,
          otherCompanions: game.companions.filter((c) => c.id !== companionId),
          tone,
          gameState: {
            realmName: realm.name,
            publicTitle,
            protagonistName: game.protagonist.name,
            originName: economy.origin.name,
            costumeName: economy.costume.name,
            day: game.day,
            righteous: game.righteous,
            demon: game.demon,
            renown: game.fame.renown,
            dread: game.fame.dread,
            influence: game.fame.influence,
            storyFlags: game.storyFlags,
            alignmentLabel: alignment.label,
            recentLogs: game.log.slice(0, 5),
          },
          history: (game.chatHistory[companionId] ?? []).slice(-8),
          message,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.reply !== "string") {
        const reason = typeof data.error === "string" ? data.error : `HTTP ${response.status}`;
        setChatError(`AI chat is unavailable right now (${reason}). Try Scripted mode.`);
        return false;
      }

      // Daily limit: only the first AI_CHAT_STAT_LIMIT messages per companion per day change stats.
      const day = todayKey();
      const quota = game.aiChatStatQuota?.[companionId];
      const usedToday = quota && quota.date === day ? quota.count : 0;
      const statsAllowed = usedToday < AI_CHAT_STAT_LIMIT;
      const d = (statsAllowed ? data.deltas ?? {} : {}) as Partial<Record<"affection" | "trust" | "awe" | "jealousy" | "corruption", number>>;
      const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0);
      const isFemale = comp.gender === "female";
      const rawAff = num(d.affection);
      const rawJeal = isFemale ? num(d.jealousy) : 0;
      const deltas = {
        affection:
          rawAff > 0 && isFemale
            ? Math.max(1, Math.round(rawAff * economy.skillBonuses.affectionMult))
            : rawAff,
        trust: num(d.trust),
        awe: num(d.awe),
        jealousy:
          rawJeal > 0 && isFemale
            ? Math.max(1, Math.round(rawJeal * economy.skillBonuses.jealousyMult))
            : rawJeal,
        corruption: num(d.corruption),
      };
      const affLabel = comp.gender === "male" ? "Brotherhood" : "Affection";
      const statParts: string[] = [];
      const fmt = (v: number, label: string) => {
        if (v) statParts.push(`${v > 0 ? "+" : ""}${v} ${label}`);
      };
      fmt(deltas.affection, affLabel);
      fmt(deltas.trust, "Trust");
      fmt(deltas.awe, "Awe");
      fmt(deltas.jealousy, "Jealousy");
      fmt(deltas.corruption, "Corruption");

      const now = Date.now();
      const userMsg: ChatMessage = { id: `u_${now}`, role: "user", text: message, tone, timestamp: now };
      const replyText = data.reply.trim() || "A quiet pause settles beneath the lantern light.";
      const thought = typeof data.innerThought === "string" ? data.innerThought.trim() : "";
      const replyMsg: ChatMessage = {
        id: `c_${now + 1}`,
        role: "companion",
        text: replyText,
        innerThought: thought || undefined,
        timestamp: now + 1,
        statSummary: !statsAllowed
          ? `Daily limit reached: no stat changes from AI chat until tomorrow (${AI_CHAT_STAT_LIMIT}/${AI_CHAT_STAT_LIMIT})`
          : statParts.length > 0
          ? statParts.join(" · ")
          : undefined,
      };
      sound.message();
      setGame((prev) => ({
        ...prev,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + deltas.affection),
            trust: clampStat(c.trust + deltas.trust),
            awe: clampStat(c.awe + deltas.awe),
            jealousy: clampStat(c.jealousy + deltas.jealousy),
            corruption: clampStat(c.corruption + deltas.corruption, -100, 100),
            lastThought: thought || c.lastThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        counters: { ...prev.counters, chats: (prev.counters?.chats ?? 0) + 1 },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
        aiChatStatQuota: {
          ...(prev.aiChatStatQuota ?? {}),
          [companionId]: { date: day, count: Math.min(AI_CHAT_STAT_LIMIT, usedToday + 1) },
        },
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), userMsg, replyMsg]),
        },
      }));
      const followUps: AiFollowUpChoice[] = Array.isArray(data.followUpChoices)
        ? data.followUpChoices.slice(0, 3)
        : [];
      setAiFollowUps((prev) => ({ ...prev, [companionId]: followUps }));
      return true;
    } catch {
      setChatError("Could not reach the AI. Check your connection or use Scripted mode.");
      return false;
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleImportSave = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object") {
        return { ok: false, error: "Invalid JSON save object." };
      }
      setGame(normalizeState(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not parse backup text. Verify the full JSON string." };
    }
  };

  const handleSaveProfile = (name: string, originId: string, traitId: string) => {
    const cleanName = name.trim().slice(0, 28) || "Gu Changge";
    const origin = ORIGINS.find((o) => o.id === originId) ?? ORIGINS[0];
    const trait = TRAITS.find((t) => t.id === traitId) ?? TRAITS[0];
    const isOpeningCreation = !game.protagonist.customized;
    sound.harvest();
    setGame((prev) => {
      const firstCustom = !prev.protagonist.customized;
      return {
        ...prev,
        stones: firstCustom
          ? prev.stones + Math.max(0, origin.startingStones - 20)
          : prev.stones,
        righteous: firstCustom ? origin.startingRighteous : prev.righteous,
        demon: firstCustom ? origin.startingDemon : prev.demon,
        protagonist: {
          ...prev.protagonist,
          name: cleanName,
          originId: origin.id,
          traitId: trait.id,
          customized: true,
        },
        log: appendLog(
          prev.log,
          prev.day,
          firstCustom
            ? `Chronicle begins for ${cleanName}, ${origin.name} (${trait.name}). Cloudpeak Courtyard awaits your cultivation.`
            : `Dao Identity inscribed: ${cleanName} (${origin.name}).`
        ),
      };
    });

    if (isOpeningCreation) {
      setCreatorOpen(false);
      setCurrentTab("cultivate");
      setCultivateSubView("abode");
      const openingHooks: Record<string, string> = {
        fallen_noble:
          "Your ancestral banner was torn down years ago, yet the poise of an immortal house still rests in your bones. Today, you claim this mist-veiled mountain courtyard to rebuild a dynasty on your own terms.",
        demon_vessel:
          "Beneath a calm disciple's robe, an ancient abyssal seal beats quietly inside your dantian. To the mortal world you walk the path of Cloudpeak; in secret, every spirit vein you refine feeds a dormant sovereign.",
        orthodox_genius:
          "Your crystalline sword meridians once drew murmurs from outer elders, until fate sent you to this secluded peak. Here, tempered by silence and discipline, your true sword intent will soon shake the Nine Provinces.",
        shadow_scion:
          "Raised amid velvet ledger-rooms and whispered bargains, you know empires bow to leverage as much as blades. With a satchel of spirit stones and keen eyes, you step onto Cloudpeak ready to turn every sect debt into power.",
      };
      setPivotalScene({
        id: `prologue_${Date.now()}`,
        kind: "breakthrough",
        title: `Awakening at Cloudpeak`,
        subtitle: `${origin.name} · ${trait.name}`,
        backdropUrl: SCENE_BACKDROPS.abode,
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: cleanName,
        narrative: `${openingHooks[origin.id] ?? openingHooks.fallen_noble}\n\nYou stand alone in the quiet stone courtyard as morning mist coils around the spirit vein. No companions follow you yet—but as you cultivate Qi, tend your herb terraces, and raise your sect's halls, fated wanderers and proud maidens will soon knock upon the Mountain Gate.`,
        innerThought: `My name is ${cleanName}. From this single courtyard, all Nine Realms will remember my Dao.`,
        statLine: `${origin.bonusLabel} · Trait: ${trait.name}`,
        sealText: "Prologue Begins",
      });
    }
  };

  const handleEquipCostume = (costumeId: string) => {
    const costume = COSTUMES.find((c) => c.id === costumeId);
    if (!costume) return;
    sound.harvest();
    setGame((prev) => {
      const alreadyUnlocked = prev.protagonist.unlockedCostumes.includes(costumeId);
      const eligible = isCostumeEligible(costumeId, prev);
      if (!alreadyUnlocked && !eligible) return prev;
      const nextUnlocked = alreadyUnlocked
        ? prev.protagonist.unlockedCostumes
        : [...prev.protagonist.unlockedCostumes, costumeId];
      return {
        ...prev,
        protagonist: {
          ...prev.protagonist,
          equippedCostumeId: costumeId,
          unlockedCostumes: nextUnlocked,
        },
        log: appendLog(
          prev.log,
          prev.day,
          alreadyUnlocked
            ? `Changed vestments to ${costume.name}.`
            : `Unlocked & donned ${costume.name}!`
        ),
      };
    });
  };

  const handleSelectPose = (poseId: ProtagonistPoseId) => {
    sound.harvest();
    setGame((prev) => ({
      ...prev,
      protagonist: {
        ...prev.protagonist,
        poseId,
      },
    }));
  };

  const handleResetSave = () => {
    try {
      localStorage.removeItem(SAVE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    const fresh = defaultState();
    setActiveChatId(null);
    setChatError(null);
    setFateError(null);
    setGatheringError(null);
    setIsHostingGathering(false);
    setOfflineGainNotice(null);
    setPivotalScene(null);
    setActiveDispatch(null);
    setSettingsOpen(false);
    setCurrentTab("cultivate");
    setCultivateSubView("abode");
    setSectSubView("city");
    setCompSubTab("roster");
    setCompRosterFilter("visitors");
    setExpSubView("raids");
    setGame(fresh);
    setCreatorOpen(true);
  };

  // --- Main Story Saga, Companion Bond Questlines & Pop-Up Dispatches ---
  const handleClaimStoryBeat = (choiceIndex?: number) => {
    const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
    if (!chapter) return;
    const beat = chapter.beats[game.storyBeatIndex];
    if (!beat) return;
    if (!evaluateStoryObjective(beat, game, economy.playerPower).met) return;

    const chosen =
      beat.choices && choiceIndex !== undefined ? beat.choices[choiceIndex] : undefined;
    if (beat.choices && !chosen) return;

    sound.breakthrough();

    setGame((prev) => {
      const ch = MAIN_STORY_CHAPTERS[prev.storyChapterIndex];
      const bt = ch?.beats[prev.storyBeatIndex];
      if (!ch || !bt) return prev;

      const nextHerbs = { ...prev.herbs };
      if (bt.rewardHerbs) {
        (Object.entries(bt.rewardHerbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] = (nextHerbs[k] ?? 0) + amt;
        });
      }
      const nextSeeds = { ...prev.seeds };
      if (bt.rewardSeeds) {
        (Object.entries(bt.rewardSeeds) as [CropKey, number][]).forEach(([k, amt]) => {
          nextSeeds[k] = (nextSeeds[k] ?? 0) + amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (bt.rewardResources) {
        (Object.entries(bt.rewardResources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] = (nextResources[k] ?? 0) + amt;
        });
      }
      const nextPills = { ...prev.pills };
      if (bt.rewardPills) {
        (Object.entries(bt.rewardPills) as [PillKey, number][]).forEach(([k, amt]) => {
          nextPills[k] = (nextPills[k] ?? 0) + amt;
        });
      }
      const nextScrolls = { ...prev.scrolls };
      if (bt.rewardScrolls) {
        (Object.entries(bt.rewardScrolls) as [ScrollKey, number][]).forEach(([k, amt]) => {
          nextScrolls[k] = (nextScrolls[k] ?? 0) + amt;
        });
      }

      const nextFlags =
        chosen?.setFlag && !prev.storyFlags.includes(chosen.setFlag)
          ? [...prev.storyFlags, chosen.setFlag]
          : prev.storyFlags;

      let nextChapterIdx = prev.storyChapterIndex;
      let nextBeatIdx = prev.storyBeatIndex + 1;
      if (nextBeatIdx >= ch.beats.length) {
        nextChapterIdx = prev.storyChapterIndex + 1;
        nextBeatIdx = 0;
      }

      const summaryMsg = chosen
        ? `Story Saga [${ch.title} — ${bt.title}]: ${chosen.outcomeText} (+${bt.rewardInsight} Dao Insight, +${bt.rewardStones} Stones)`
        : `Story Stage Complete [${bt.title}]: +${bt.rewardInsight} Dao Insight, +${bt.rewardStones} Stones.`;

      queueRewardBurst("stones", bt.rewardStones, 0);
      queueRewardBurst("insight", bt.rewardInsight, 110);

      return {
        ...prev,
        stones: prev.stones + bt.rewardStones,
        insightPoints: prev.insightPoints + bt.rewardInsight,
        righteous: prev.righteous + (chosen?.r ?? 0),
        demon: prev.demon + (chosen?.d ?? 0),
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (chosen?.fame ?? 0),
          dread: prev.fame.dread + (chosen?.infamy ?? 0),
          influence: prev.fame.influence + (chosen?.influence ?? 0),
        },
        herbs: nextHerbs,
        seeds: nextSeeds,
        resources: nextResources,
        pills: nextPills,
        scrolls: nextScrolls,
        storyFlags: nextFlags,
        storyChapterIndex: nextChapterIdx,
        storyBeatIndex: nextBeatIdx,
        log: appendLog(prev.log, prev.day, summaryMsg),
      };
    });

    if (chosen) {
      setPivotalScene({
        id: `story_${beat.id}_${Date.now()}`,
        kind: "breakthrough",
        title: `${chapter.title} Complete`,
        subtitle: beat.title,
        backdropUrl: SCENE_BACKDROPS.dragon,
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: game.protagonist.name,
        narrative: `${beat.narrator}\n\n${chosen.outcomeText}`,
        statLine: `+${beat.rewardInsight} Dao Insight · +${beat.rewardStones} Spirit Stones${
          chosen.setFlag ? ` · Flag: ${getFlagDisplayName(chosen.setFlag)}` : ""
        }`,
        sealText: `Chapter ${chapter.chapterNum} Complete`,
      });
    }
  };

  const handleAdvanceCompanionBondQuest = (companionId: string) => {
    const questDef = COMPANION_BOND_QUESTS.find((q) => q.companionId === companionId);
    const comp = game.companions.find((c) => c.id === companionId);
    if (!questDef || !comp || !comp.recruited || comp.staysInDomain) return;

    const stage = game.companionQuests?.[companionId] ?? 0;
    if (stage >= 3) return;
    const step = questDef.steps[stage];
    if (!step) return;

    const forgedCount = Math.max(
      game.counters?.forged ?? 0,
      game.inventoryGear?.length ?? 0
    );
    if (comp.affection < step.reqAffection) return;
    if (step.reqTrust !== undefined && comp.trust < step.reqTrust) return;
    if (step.reqStones && game.stones < step.reqStones) return;
    if (step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills) return;
    if (step.reqIncense && (game.pills.lotusIncense ?? 0) < step.reqIncense) return;
    if (step.reqPower && economy.playerPower < step.reqPower) return;
    if (step.reqForgedCount && forgedCount < step.reqForgedCount) return;

    if (step.reqHerbs) {
      const ok = (Object.entries(step.reqHerbs) as [CropKey, number][]).every(
        ([k, amt]) => (game.herbs[k] ?? 0) >= amt
      );
      if (!ok) return;
    }
    if (step.reqResources) {
      const ok = (Object.entries(step.reqResources) as [ResourceKey, number][]).every(
        ([k, amt]) => (game.resources[k] ?? 0) >= amt
      );
      if (!ok) return;
    }
    if (step.reqScrolls) {
      const ok = (Object.entries(step.reqScrolls) as [ScrollKey, number][]).every(
        ([k, amt]) => (game.scrolls[k] ?? 0) >= amt
      );
      if (!ok) return;
    }

    sound.breakthrough();
    const stonesReward = Math.round(
      step.rewardStones * economy.skillBonuses.bondQuestStoneMult
    );
    queueRewardBurst("stones", stonesReward, 0);
    queueRewardBurst("insight", step.rewardInsight, 110);
    const nextStage = stage + 1;

    const sceneMsg: ChatMessage = {
      id: `bond_${companionId}_${Date.now()}`,
      role: "companion",
      text: step.completionReply,
      innerThought: step.innerThought,
      timestamp: Date.now(),
      statSummary: `Bond Stage ${nextStage}/3 · +${step.affGain} Affection · +${step.trustGain} Trust · +${step.rewardInsight} Dao Insight`,
    };

    setGame((prev) => {
      const nextHerbs = { ...prev.herbs };
      if (step.reqHerbs) {
        (Object.entries(step.reqHerbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] -= amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (step.reqResources) {
        (Object.entries(step.reqResources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] -= amt;
        });
      }
      const nextScrolls = { ...prev.scrolls };
      if (step.reqScrolls) {
        (Object.entries(step.reqScrolls) as [ScrollKey, number][]).forEach(([k, amt]) => {
          nextScrolls[k] -= amt;
        });
      }
      const nextPills = { ...prev.pills };
      if (step.reqPills) {
        nextPills.qiPill = Math.max(0, (nextPills.qiPill ?? 0) - step.reqPills);
      }
      if (step.reqIncense) {
        nextPills.lotusIncense = Math.max(
          0,
          (nextPills.lotusIncense ?? 0) - step.reqIncense
        );
      }
      const nextSkillXp = { ...prev.skillXp };
      if (step.xpBonus) {
        nextSkillXp[step.xpBonus.skill] =
          (nextSkillXp[step.xpBonus.skill] ?? 0) + step.xpBonus.amount;
      }
      const nextFlags =
        step.setFlag && !prev.storyFlags.includes(step.setFlag)
          ? [...prev.storyFlags, step.setFlag]
          : prev.storyFlags;

      return {
        ...prev,
        stones: prev.stones - (step.reqStones ?? 0) + stonesReward,
        herbs: nextHerbs,
        resources: nextResources,
        scrolls: nextScrolls,
        pills: nextPills,
        skillXp: nextSkillXp,
        insightPoints: prev.insightPoints + step.rewardInsight,
        storyFlags: nextFlags,
        companionQuests: {
          ...prev.companionQuests,
          [companionId]: nextStage,
        },
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            affection: clampStat(c.affection + step.affGain),
            trust: clampStat(c.trust + step.trustGain),
            awe: clampStat(c.awe + (step.aweGain ?? 0)),
            lastThought: step.innerThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), sceneMsg]),
        },
        log: appendLog(
          prev.log,
          prev.day,
          `${comp.name} Bond Quest (${nextStage}/3) "${step.title}" completed (+${step.rewardInsight} Dao Insight, +${stonesReward} Stones)!`
        ),
      };
    });

    setPivotalScene({
      id: `bond_scene_${companionId}_${Date.now()}`,
      kind: nextStage >= 3 ? "elevation" : "recruit",
      title: `${comp.name} · ${step.title}`,
      subtitle: `${questDef.title} (${nextStage}/3)`,
      backdropUrl: SCENE_BACKDROPS.pavilion,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: comp.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: step.completionReply,
      innerThought: step.innerThought,
      statLine: `+${step.rewardInsight} Dao Insight · +${stonesReward} Stones · +${step.affGain} Affection`,
      sealText: nextStage >= 3 ? "Bond Fulfilled" : `Bond Stage ${nextStage}/3`,
    });
  };

  const handleResolveDispatch = (dispatchId: string, choiceIndex: number) => {
    const dispatch =
      (activeDispatch?.id === dispatchId ? activeDispatch : null) ??
      game.pendingDispatches.find((d) => d.id === dispatchId);
    if (!dispatch) return;
    const ch = dispatch.choices[choiceIndex];
    if (!ch) return;

    sound.harvest();
    setActiveDispatch(null);

    setGame((prev) => {
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;
      const nextSeen = prev.seenDispatchIds.includes(dispatch.defId)
        ? prev.seenDispatchIds
        : [...prev.seenDispatchIds, dispatch.defId];

      queueRewardBurst("stones", ch.stones, 0);
      queueRewardBurst("qi", ch.qi, 100);

      return {
        ...prev,
        righteous: prev.righteous + ch.r,
        demon: prev.demon + ch.d,
        qi: Math.min(r.maxQi, prev.qi + ch.qi),
        stones: prev.stones + ch.stones,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.infamy ?? 0),
        },
        storyFlags: nextFlags,
        seenDispatchIds: nextSeen,
        pendingDispatches: prev.pendingDispatches.filter((d) => d.id !== dispatchId),
        companions: prev.companions.map((c) => {
          if (dispatch.speakerId && c.id === dispatch.speakerId) {
            const next = {
              ...c,
              affection: clampStat(c.affection + (ch.type === "demon" ? 5 : 4)),
              trust: clampStat(c.trust + (ch.type === "right" ? 5 : 2)),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
          return c;
        }),
        log: appendLog(prev.log, prev.day, `[${dispatch.title}] ${ch.msg}`),
      };
    });
  };

  const handleTriggerManualDispatch = () => {
    const existing = game.pendingDispatches[0];
    if (existing) {
      sound.message();
      setActiveDispatch(existing);
      return;
    }
    const ev = pickEligibleDispatch(game);
    if (!ev) return;
    sound.message();
    setGame((prev) => ({
      ...prev,
      pendingDispatches: [ev, ...prev.pendingDispatches].slice(0, 3),
    }));
    setActiveDispatch(ev);
  };

  // --- Melvor / Realm Idle Gathering, Forging, Scribing & Samsara ---
  const handleStartGather = (nodeId: string) => {
    const node = GATHERING_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    sound.meditate();
    setGame((prev) => ({
      ...prev,
      activeTask: { kind: "gather", nodeId, progressMs: 0 },
      log: appendLog(prev.log, prev.day, `Started idle gathering at ${node.name}.`),
    }));
  };

  const handleStopGather = () => {
    setGame((prev) => ({
      ...prev,
      activeTask: null,
    }));
  };

  const handleAssignSteward = (
    station: StewardStationId,
    companionId: string | null
  ) => {
    sound.harvest();
    setGame((prev) => {
      const nextStewards = { ...prev.stewards };
      if (companionId) {
        (Object.keys(nextStewards) as StewardStationId[]).forEach((k) => {
          if (nextStewards[k] === companionId) delete nextStewards[k];
        });
        nextStewards[station] = companionId;
      } else {
        delete nextStewards[station];
      }
      return {
        ...prev,
        stewards: nextStewards,
      };
    });
  };

  const handleForgeItem = (recipeId: string) => {
    const recipe = FORGE_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;
    setGame((prev) => {
      if (getJob(prev, "forge")) return prev;
      if (recipe.cityExclusive && !prev.unlockedRecipes.includes(recipe.id)) {
        return prev;
      }
      const forgeLvl = prev.buildings.artifact_forge ?? 0;
      const skillLvl = getIdleSkillLevel(prev.skillXp.forging ?? 0);
      if (forgeLvl < recipe.minForgeLevel || skillLvl < recipe.reqSkillLevel) {
        return prev;
      }
      if (prev.stones < recipe.costStones) return prev;
      const hasMats = Object.entries(recipe.materials).every(
        ([k, amt]) => (prev.resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
      );
      if (!hasMats) return prev;

      const nextResources = { ...prev.resources };
      Object.entries(recipe.materials).forEach(([k, amt]) => {
        nextResources[k as ResourceKey] -= amt ?? 0;
      });
      sound.meditate();
      const job = createJob(
        "forge",
        recipe.id,
        recipe.name,
        forgeDurationMs(recipe.minForgeLevel, forgeLvl)
      );
      return {
        ...prev,
        stones: prev.stones - recipe.costStones,
        resources: nextResources,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `The forge fires roar: crafting ${recipe.name}.`),
      };
    });
  };

  const handleEquipProtagonist = (slot: EquipSlot, uid: string | null) => {
    sound.harvest();
    setGame((prev) => {
      const nextProtoGear = { ...prev.protagonistGear };
      const nextCompGear = { ...prev.companionGear };
      if (uid) {
        // Unequip from any companion holding it first
        Object.keys(nextCompGear).forEach((cid) => {
          if (nextCompGear[cid]?.[slot] === uid) {
            nextCompGear[cid] = { ...nextCompGear[cid], [slot]: undefined };
          }
        });
        nextProtoGear[slot] = uid;
      } else {
        delete nextProtoGear[slot];
      }
      return {
        ...prev,
        protagonistGear: nextProtoGear,
        companionGear: nextCompGear,
      };
    });
  };

  const handleEquipCompanion = (
    companionId: string,
    slot: EquipSlot,
    uid: string | null
  ) => {
    sound.harvest();
    setGame((prev) => {
      const nextProtoGear = { ...prev.protagonistGear };
      const nextCompGear = { ...prev.companionGear };
      let favoredMsg = "";
      let nextCompanions = prev.companions;

      if (uid) {
        if (nextProtoGear[slot] === uid) delete nextProtoGear[slot];
        Object.keys(nextCompGear).forEach((cid) => {
          if (nextCompGear[cid]?.[slot] === uid) {
            nextCompGear[cid] = { ...nextCompGear[cid], [slot]: undefined };
          }
        });
        nextCompGear[companionId] = {
          ...(nextCompGear[companionId] ?? {}),
          [slot]: uid,
        };

        const item = prev.inventoryGear.find((g) => g.uid === uid);
        const comp = prev.companions.find((c) => c.id === companionId);
        if (item && comp && isCompanionFavoredGear(comp, item)) {
          favoredMsg = ` (${comp.name} delights in this favored gear: +2 Affection!)`;
          nextCompanions = prev.companions.map((c) => {
            if (c.id !== companionId) return c;
            const updated = { ...c, affection: clampStat(c.affection + 2) };
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          });
        }
      } else if (nextCompGear[companionId]) {
        nextCompGear[companionId] = {
          ...nextCompGear[companionId],
          [slot]: undefined,
        };
      }

      return {
        ...prev,
        protagonistGear: nextProtoGear,
        companionGear: nextCompGear,
        companions: nextCompanions,
        log: favoredMsg
          ? appendLog(prev.log, prev.day, `Equipped gear${favoredMsg}`)
          : prev.log,
      };
    });
  };

  const handleTemperGear = (uid: string) => {
    setGame((prev) => {
      const item = prev.inventoryGear.find((g) => g.uid === uid);
      if (!item || item.temperLevel >= 10) return prev;
      const essenceCost = (item.temperLevel + 1) * 2;
      const stoneCost = (item.temperLevel + 1) * 25;
      if (
        (prev.resources.refining_essence ?? 0) < essenceCost ||
        prev.stones < stoneCost
      ) {
        return prev;
      }
      sound.harvest();
      return {
        ...prev,
        stones: prev.stones - stoneCost,
        resources: {
          ...prev.resources,
          refining_essence: prev.resources.refining_essence - essenceCost,
        },
        inventoryGear: prev.inventoryGear.map((g) =>
          g.uid === uid ? { ...g, temperLevel: g.temperLevel + 1 } : g
        ),
        log: appendLog(
          prev.log,
          prev.day,
          `Tempered ${item.name} to +${item.temperLevel + 1}!`
        ),
      };
    });
  };

  const handleSalvageGear = (uid: string) => {
    setGame((prev) => {
      const item = prev.inventoryGear.find((g) => g.uid === uid);
      if (!item) return prev;
      const yieldEssence = getGearSalvageEssence(item);
      sound.harvest();
      return {
        ...prev,
        resources: {
          ...prev.resources,
          refining_essence: (prev.resources.refining_essence ?? 0) + yieldEssence,
        },
        inventoryGear: prev.inventoryGear.filter((g) => g.uid !== uid),
        log: appendLog(
          prev.log,
          prev.day,
          `Salvaged ${item.name} into +${yieldEssence} Refining Essence.`
        ),
      };
    });
  };

  const handleScribeScroll = (key: ScrollKey) => {
    const recipe = SCROLL_RECIPES.find((s) => s.key === key);
    if (!recipe) return;
    setGame((prev) => {
      if (getJob(prev, "scribe")) return prev;
      const workshopLvl = prev.buildings.talisman_pavilion ?? 0;
      const skillLvl = getIdleSkillLevel(prev.skillXp.scribing ?? 0);
      if (workshopLvl < recipe.minWorkshopLevel || skillLvl < recipe.reqSkillLevel) {
        return prev;
      }
      if (prev.stones < recipe.costStones) return prev;
      const hasMats = Object.entries(recipe.materials).every(
        ([k, amt]) => (prev.resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
      );
      if (!hasMats) return prev;

      const saveMats = Math.random() < workshopLvl * 0.05;
      const nextResources = { ...prev.resources };
      if (!saveMats) {
        Object.entries(recipe.materials).forEach(([k, amt]) => {
          nextResources[k as ResourceKey] -= amt ?? 0;
        });
      }
      sound.meditate();
      const job = createJob(
        "scribe",
        key,
        recipe.name,
        scribeDurationMs(recipe.minWorkshopLevel, workshopLvl)
      );
      return {
        ...prev,
        stones: prev.stones - recipe.costStones,
        resources: nextResources,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(
          prev.log,
          prev.day,
          `Began scribing ${recipe.name}${saveMats ? " (Materials Preserved!)" : ""}.`
        ),
      };
    });
  };

  const handleUseUtilityScroll = (key: ScrollKey, companionId?: string) => {
    setGame((prev) => {
      if ((prev.scrolls[key] ?? 0) <= 0) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      sound.breakthrough();

      if (key === "breakTalisman") {
        return {
          ...prev,
          scrolls: { ...prev.scrolls, breakTalisman: prev.scrolls.breakTalisman - 1 },
          breakBonus: prev.breakBonus + 16,
          log: appendLog(
            prev.log,
            prev.day,
            "Activated Heaven-Stabilizing Ward (+16% Breakthrough Chance)."
          ),
        };
      }
      if (key === "spiritArrayScroll") {
        const qiGain = Math.ceil(r.maxQi * 0.4);
        queueRewardBurst("qi", qiGain, 0);
        queueRewardBurst("insight", 1, 110);
        return {
          ...prev,
          scrolls: {
            ...prev.scrolls,
            spiritArrayScroll: prev.scrolls.spiritArrayScroll - 1,
          },
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          insightPoints: prev.insightPoints + 1,
          log: appendLog(
            prev.log,
            prev.day,
            `Unfurled Spirit-Gathering Array (+${qiGain} Qi, +1 Dao Insight).`
          ),
        };
      }
      if (key === "companionManual" && companionId) {
        const target = prev.companions.find((c) => c.id === companionId);
        if (!target) return prev;
        return {
          ...prev,
          scrolls: {
            ...prev.scrolls,
            companionManual: prev.scrolls.companionManual - 1,
          },
          companions: prev.companions.map((c) => {
            if (c.id !== companionId) return c;
            const next = {
              ...c,
              level: c.level + 1,
              affection: clampStat(c.affection + 6),
              trust: clampStat(c.trust + 5),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }),
          log: appendLog(
            prev.log,
            prev.day,
            `Bestowed Dao-Heart Manual on ${target.name} (+1 Level, +6 Affection, +5 Trust).`
          ),
        };
      }
      return prev;
    });
  };

  const handleTriggerSamsara = (heirloomUid?: string) => {
    setGame((prev) => {
      if (prev.realmIndex < 7) return prev;
      const marksEarned = Math.max(1, prev.realmIndex - 6);
      const heirloom = heirloomUid
        ? prev.inventoryGear.find((g) => g.uid === heirloomUid) ?? null
        : null;
      const fresh = defaultState();
      sound.breakthrough();

      return {
        ...fresh,
        protagonist: prev.protagonist,
        skillXp: prev.skillXp,
        discoveredIds: prev.discoveredIds,
        resources: createInitialResources(),
        scrolls: createInitialScrolls(),
        inventoryGear: heirloom ? [heirloom] : [],
        protagonistGear: heirloom ? { [heirloom.slot]: heirloom.uid } : {},
        samsaraCount: prev.samsaraCount + 1,
        daoMarks: prev.daoMarks + marksEarned,
        insightPoints: 3 + marksEarned,
        log: [
          `Entered Samsara Cycle ${prev.samsaraCount + 2}! Carried over +${marksEarned} Dao Marks${
            heirloom ? ` and heirloom ${heirloom.name}` : ""
          }.`,
        ],
      };
    });
  };

  const navItems: { id: TabId; label: string; icon: typeof Flame }[] = [
    { id: "cultivate", label: "Cultivate", icon: Flame },
    { id: "character", label: "Character", icon: UserRound },
    { id: "sect", label: "Sect & Garden", icon: Castle },
    { id: "expeditions", label: "Expeditions", icon: Swords },
    { id: "companions", label: "Companions", icon: HeartHandshake },
  ];

  const renderStatusPanel = (compact: boolean) => (
    <StatusPanel
      realm={realm}
      realmIndex={game.realmIndex}
      totalRealms={REALMS.length}
      qi={game.qi}
      stones={game.stones}
      day={game.day}
      righteous={game.righteous}
      demon={game.demon}
      alignment={alignment}
      qiPerSec={economy.qiPerSec}
      stonesPerSec={economy.stonesPerSec}
      playerPower={economy.playerPower}
      publicTitle={publicTitle}
      protagonistName={game.protagonist.name}
      origin={economy.origin}
      costume={economy.costume}
      poseId={game.protagonist.poseId}
      insightPoints={game.insightPoints}
      activeDomainsCount={economy.domainBonuses.activeCount}
      equippedGearSummary={(() => {
        const parts = (["weapon", "armor", "treasure"] as EquipSlot[])
          .map((s) => {
            const uid = game.protagonistGear[s];
            const item = uid
              ? game.inventoryGear.find((g) => g.uid === uid)
              : null;
            return item
              ? `${item.name}${item.temperLevel > 0 ? ` +${item.temperLevel}` : ""}`
              : null;
          })
          .filter(Boolean);
        return parts.length > 0 ? parts.join(" · ") : "No gear forged yet";
      })()}
      activeTaskLabel={
        game.activeTask
          ? GATHERING_NODES.find((n) => n.id === game.activeTask?.nodeId)?.name ?? null
          : null
      }
      onOpenCreator={() => setCreatorOpen(true)}
      onOpenForge={() => handleActionJump("sect", "forge")}
      compact={compact}
    />
  );

  const activeDialogueCompanion =
    game.companions.find((c) => c.id === activeChatId) ?? null;

  return (
    <div className="flex min-h-dvh flex-col bg-[#efe7d6] text-[#221d18]">
      {/* Top Bar: 3-Zone Header Contract */}
      <header className="sticky top-0 z-30 h-[52px] border-b border-[#d5c7ad] bg-[#faf5ea]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <span
            className="min-w-0 truncate whitespace-nowrap text-base font-semibold tracking-wide text-[#221d18] sm:text-lg"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="sm:hidden">Fated Dao</span>
            <span className="hidden sm:inline">Chronicles of the Fated Dao</span>
          </span>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentTab(item.id)}
                  className={`shrink-0 whitespace-nowrap border-b-2 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#a46a10] text-[#a46a10]"
                      : "border-transparent text-[#5c5243] hover:text-[#221d18]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <span
              data-reward-target="stones"
              title="Spirit Stones"
              className="flex min-h-[38px] items-center gap-1 rounded-lg border border-[#e2cfa3] bg-[#f9efdc] px-2.5 font-mono text-xs font-semibold tabular-nums text-[#a46a10]"
            >
              <Gem className="h-3.5 w-3.5" />
              {animatedHeaderStones.toLocaleString()}
            </span>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] px-2.5 py-1.5 text-xs font-semibold text-[#221d18] transition-colors hover:border-[#a46a10] hover:bg-[#e7dcc4]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#1b7a58]" />
              <span className="hidden sm:inline">Guide</span>
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#5c5243] transition-colors hover:border-[#a46a10] hover:text-[#221d18]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] px-3 py-1.5 text-xs font-semibold text-[#221d18] transition-colors hover:border-[#a46a10] hover:bg-[#e7dcc4]"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-20 pt-4 sm:px-6 md:pb-8 lg:pt-6">
        {offlineGainNotice && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] px-4 py-3 text-xs text-[#145c42]">
            <div>
              <span className="font-semibold text-[#1b7a58]">
                Idle Cultivation ({offlineGainNotice.elapsedText} away):
              </span>{" "}
              You refined{" "}
              <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                +{offlineGainNotice.qiGained.toLocaleString()} Qi
              </span>{" "}
              and{" "}
              <span className="font-mono font-semibold tabular-nums text-[#a46a10]">
                +{offlineGainNotice.stonesGained.toLocaleString()} Spirit Stones
              </span>
              {offlineGainNotice.combatSummary
                ? ` · ${offlineGainNotice.combatSummary}`
                : "."}
            </div>
            <button
              type="button"
              onClick={() => setOfflineGainNotice(null)}
              aria-label="Dismiss offline summary"
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-[#1b7a58] hover:bg-[#d2eadd]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Primary Game Column */}
          <div className="space-y-4 lg:col-span-8">
            {/* Character status: compact strip on action screens, full card lives in Character > Profile.
                Not shown on Sect & Garden (Phase 1 declutter). */}
            {(currentTab === "cultivate" ||
              currentTab === "expeditions" ||
              currentTab === "companions") &&
              renderStatusPanel(true)}

            {currentTab !== "expeditions" && game.activeCombat && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#deb1b7] bg-[#fae9ec] px-3.5 py-2 text-xs shadow-sm">
                <div className="flex items-center gap-2 text-[#851c29]">
                  <Swords className="h-4 w-4 shrink-0 text-[#9e2433]" />
                  <span>
                    <strong>
                      {game.activeCombat.outcome === "victory"
                        ? "Battle Victory Ready!"
                        : game.activeCombat.outcome === "defeat"
                        ? "Expedition Defeat"
                        : game.activeCombat.autoBattle !== false
                        ? "Background Idle Battle"
                        : "Paused Duel"}
                    </strong>{" "}
                    · Round {game.activeCombat.turn} · Hero{" "}
                    <span className="font-mono font-semibold">
                      {Math.max(
                        0,
                        Math.round(
                          (game.activeCombat.playerHp / game.activeCombat.playerMaxHp) * 100
                        )
                      )}
                      %
                    </span>{" "}
                    vs Enemy{" "}
                    <span className="font-mono font-semibold">
                      {Math.max(
                        0,
                        Math.round(
                          (game.activeCombat.enemyHp / game.activeCombat.enemyMaxHp) * 100
                        )
                      )}
                      %
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleActionJump("expeditions", game.activeCombat?.mode === "grove" ? "groves" : "raids")}
                  className="rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#7d1b27]"
                >
                  {game.activeCombat.outcome === "ongoing" ? "Watch Duel" : "Resolve"}
                </button>
              </div>
            )}

            {currentTab !== "sect" && (
              <ActiveJobsStrip
                jobs={game.jobs ?? []}
                onOpen={(station) =>
                  handleActionJump(
                    "sect",
                    station === "alchemy"
                      ? "alchemy"
                      : station === "forge"
                      ? "forge"
                      : station === "scribe"
                      ? "scrolls"
                      : station === "library"
                      ? "library"
                      : station === "training"
                      ? "training"
                      : "city"
                  )
                }
              />
            )}

            <GuidedTourCard
              game={game}
              onJump={handleActionJump}
              onDismiss={() => setGame((prev) => ({ ...prev, tourDismissed: true }))}
            />

            {(Boolean(game.tourDismissed) ||
              (game.realmIndex >= 1 &&
                ((game.buildings.grand_gate ?? 0) >= 1 ||
                  Object.values(game.buildings).reduce((a, b) => a + b, 0) >= 3 ||
                  Boolean(game.activeTask)) &&
                ((game.counters?.brewed ?? 0) >= 1 ||
                  (game.counters?.forged ?? 0) >= 1 ||
                  game.inventoryGear.length >= 1) &&
                game.companions.some((c) => c.recruited) &&
                ((game.counters?.groves ?? 0) >= 1 ||
                  game.conqueredRealms.length >= 1))) && (
              <ActionCompassStrip
                game={game}
                onJump={handleActionJump}
                onBreakthrough={handleBreakthrough}
                onOpenLatestDispatch={() => {
                  const latest = game.pendingDispatches[0];
                  if (latest) {
                    setActiveDispatch(latest);
                  } else {
                    handleTriggerManualDispatch();
                  }
                }}
              />
            )}

            {storyFlash && (
              <section className="anim-panel-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d9b97e] bg-[#f9efdc] px-4 py-3 shadow-sm">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a46a10]">
                    Chronicle Blossomed · {storyFlash.chapterTitle}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#221d18]">
                    {storyFlash.title} —{" "}
                    <span className="font-normal text-[#4a4033]">{storyFlash.text}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#1b7a58]">
                    {storyFlash.rewardLine}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStoryFlash(null)}
                  aria-label="Dismiss chronicle blossom notice"
                  className="shrink-0 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#5c5243] hover:text-[#221d18]"
                >
                  Dismiss
                </button>
              </section>
            )}

            {currentTab === "cultivate" && (
              <CultivateView
                gameState={game}
                protagonistCostume={economy.costume}
                playerPower={economy.playerPower}
                realm={realm}
                realmIndex={game.realmIndex}
                totalRealms={REALMS.length}
                qi={game.qi}
                stones={game.stones}
                tapQi={economy.tapQi}
                qiPerSec={economy.qiPerSec}
                breakBonus={
                  game.breakBonus +
                  economy.costume.breakBonus +
                  economy.skillBonuses.breakBonus +
                  economy.domainBonuses.breakBonus +
                  economy.protoGearBonus.breakBonus
                }
                activeTechniqueId={game.activeTechniqueId}
                activeEvent={game.activeEvent}
                dailyQuests={game.dailyQuests}
                isGeneratingFate={isGeneratingFate}
                fateError={fateError}
                domainQiMult={economy.domainBonuses.qiMult}
                domainPowerBonus={economy.domainBonuses.powerBonus}
                subView={cultivateSubView}
                onChangeSubView={setCultivateSubView}
                onMeditate={handleMeditate}
                onBreakthrough={handleBreakthrough}
                onSeekFate={handleSeekFate}
                onWeaveDynamicFate={handleWeaveDynamicFate}
                onResolveChoice={handleResolveChoice}
                onSpiritWalkStride={handleSpiritWalkStride}
                onResolveWalkEncounter={handleResolveWalkEncounter}
                onClaimQuest={handleClaimQuest}
                onRefreshQuests={handleRefreshQuests}
                onClaimStoryBeat={handleClaimStoryBeat}
                onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
                onOpenDispatch={(d) => setActiveDispatch(d)}
                onTriggerManualDispatch={handleTriggerManualDispatch}
                onOpenCompanionChat={(cid) => {
                  setChatError(null);
                  setActiveChatId(cid);
                  setCurrentTab("companions");
                }}
              />
            )}

            {currentTab === "character" && (
              <CharacterView
                subView={characterSubView}
                onChangeSubView={setCharacterSubView}
                profilePanel={renderStatusPanel(false)}
                realmIndex={game.realmIndex}
                stones={game.stones}
                meridianLevel={game.meridianLevel}
                insightPoints={game.insightPoints}
                boughtInsight={game.boughtInsight}
                skills={game.skills}
                activeTechniqueId={game.activeTechniqueId}
                unlockedTechniques={game.unlockedTechniques}
                techniqueMastery={game.techniqueMastery}
                scriptureTowerLevel={game.buildings.scripture_tower ?? 0}
                samsaraCount={game.samsaraCount}
                daoMarks={game.daoMarks}
                onOpenSamsara={() => setSamsaraOpen(true)}
                onSelectTechnique={handleSelectTechnique}
                onTemperMeridian={handleTemperMeridian}
                onUpgradeSkill={handleUpgradeSkill}
                onRefineInsight={handleRefineInsight}
              />
            )}

            {currentTab === "sect" && (
              <SectAndAlchemyView
                game={game}
                playerPower={economy.playerPower}
                stones={game.stones}
                buildings={game.buildings}
                sectStyle={game.sectStyle}
                companions={game.companions}
                arrivedVisitorsCount={arrivedVisitorsCount}
                selectedSeed={game.selectedSeed}
                seeds={game.seeds}
                herbs={game.herbs}
                pills={game.pills}
                plots={game.plots}
                growTimeMult={economy.growTimeMult}
                gatherSpeedMult={economy.gatherSpeedMult}
                subView={sectSubView}
                onChangeSubView={setSectSubView}
                jobs={game.jobs ?? []}
                onFocusJob={openStationFocus}
                onChangeSectStyle={handleChangeSectStyle}
                onUpgradeBuilding={handleUpgradeBuilding}
                onSelectSeed={handleSelectSeed}
                onTapPlot={handleTapPlot}
                onWaterAll={openGardenTend}
                onHarvestAll={handleHarvestAllPlots}
                onBuySeed={handleBuySeed}
                onUpgradeSoil={handleUpgradeSoil}
                onStartStudy={handleStartStudy}
                onStartDrill={handleStartDrill}
                onBrewPill={handleBrewPill}
                onConsumePill={handleConsumePill}
                onVisitGate={() => handleActionJump("companions", "visitors")}
                onStartGather={handleStartGather}
                onStopGather={handleStopGather}
                onAssignSteward={handleAssignSteward}
                onForgeItem={handleForgeItem}
                onEquipProtagonist={handleEquipProtagonist}
                onEquipCompanion={handleEquipCompanion}
                onTemperGear={handleTemperGear}
                onSalvageGear={handleSalvageGear}
                onScribeScroll={handleScribeScroll}
                onUseUtilityScroll={handleUseUtilityScroll}
                onOpenSamsara={() => setSamsaraOpen(true)}
                onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
                onOpenPavilion={() => handleActionJump("companions", "pavilion")}
                onOpenExpeditions={(view) => handleActionJump("expeditions", view)}
                onSeekRumor={handleTriggerManualDispatch}
              />
            )}

            {currentTab === "expeditions" && (
              <ExpeditionsView
                protagonistName={game.protagonist.name}
                protagonistPortrait={protagonistPortraitUrl}
                protagonistFilter={economy.costume.portraitFilter}
                protagonistCostumeId={economy.costume.id}
                protagonistWeaponName={(() => {
                  const uid = game.protagonistGear.weapon;
                  const item = uid
                    ? game.inventoryGear.find((g) => g.uid === uid)
                    : null;
                  return item ? item.name : "Bare Spirit Blade";
                })()}
                activeTechniqueName={economy.tech.name}
                activeTechniqueElement={economy.tech.element ?? "Earth"}
                activeTechniqueMasteryLevel={economy.masteryLevel}
                critChancePct={Math.round(
                  (0.06 +
                    economy.protoGearBonus.critChanceBonus +
                    ((economy.tech.element ?? "Earth") === "Metal"
                      ? 0.04 + Math.max(0, economy.masteryLevel - 1) * 0.008
                      : 0)) *
                    100
                )}
                lifestealPct={Math.round(
                  (economy.skillBonuses.lifestealPct * 100 +
                    economy.protoGearBonus.lifestealPct +
                    ((economy.tech.element ?? "Earth") === "Water"
                      ? 2 + Math.max(0, economy.masteryLevel - 1) * 0.4
                      : 0)) *
                    10
                ) / 10}
                companions={game.companions}
                partyIds={game.partyIds}
                maxPartySize={economy.skillBonuses.maxPartySize}
                playerPower={economy.playerPower}
                partySynergy={economy.partySynergy}
                grandGateLevel={game.buildings.grand_gate ?? 0}
                missionTimeMult={economy.missionTimeMult}
                activeMissions={game.activeMissions}
                activeCombat={game.activeCombat}
                conqueredRealms={game.conqueredRealms}
                destroyedRealms={game.destroyedRealms}
                recruitedRulers={game.recruitedRulers}
                realmStatus={game.realmStatus}
                domainBenefitCooldowns={game.domainBenefitCooldowns}
                maidenQuests={game.maidenQuests}
                domainBonuses={economy.domainBonuses}
                fame={game.fame}
                publicTitle={publicTitle}
                scrolls={game.scrolls}
                qiPillCount={game.pills.qiPill ?? 0}
                pills={game.pills}
                storyCombatHint={(() => {
                  const beat =
                    MAIN_STORY_CHAPTERS[game.storyChapterIndex]?.beats[
                      game.storyBeatIndex
                    ];
                  return beat &&
                    (beat.objectiveType === "conquered" || beat.objectiveType === "groves")
                    ? { title: beat.title, objectiveLabel: beat.objectiveLabel }
                    : null;
                })()}
                subView={expSubView}
                onChangeSubView={setExpSubView}
                onTogglePartyMember={handleTogglePartyMember}
                onStartCombat={handleStartCombat}
                onStartGroveCombat={handleStartGroveCombat}
                onCombatAction={handleCombatAction}
                onUseCombatItem={handleUseCombatItem}
                onToggleAutoBattle={handleToggleAutoBattle}
                onToggleCombatSpeed={handleToggleCombatSpeed}
                onToggleAutoScrolls={handleToggleAutoScrolls}
                onResolveVictory={handleResolveVictory}
                onResolveGroveVictory={handleResolveGroveVictory}
                onHuntGroveAgain={handleHuntGroveAgain}
                onStartMission={handleStartMission}
                onClaimMission={handleClaimMission}
                onVisitDomain={handleVisitDomain}
                onReapDomainBenefit={handleReapDomainBenefit}
                gameState={game}
                onStartTravel={handleStartTravel}
                onBuyMerchantItem={handleBuyMerchantItem}
                onBuyCityRecipe={handleBuyCityRecipe}
                onLearnCityTechnique={handleLearnCityTechnique}
                onCompleteSideQuest={handleCompleteSideQuest}
                onToggleRealmOutpost={handleToggleRealmOutpost}
                onStartCampaign={handleStartCampaign}
                onResolveCampaignChoice={handleResolveCampaignChoice}
                onLaunchCampaignBoss={handleLaunchCampaignBoss}
                onAbandonCampaign={handleAbandonCampaign}
              />
            )}

            {currentTab === "companions" && (
              <CompanionsView
                gameState={game}
                companions={game.companions}
                alignment={alignment}
                realmIndex={game.realmIndex}
                stones={game.stones}
                herbs={game.herbs}
                playerPower={economy.playerPower}
                qiPillCount={game.pills.qiPill ?? 0}
                incenseCount={game.pills.lotusIncense ?? 0}
                realmStatus={game.realmStatus}
                domainBenefitCooldowns={game.domainBenefitCooldowns}
                maidenQuests={game.maidenQuests}
                activeChatId={activeChatId}
                gathering={game.gathering}
                isHostingGathering={isHostingGathering}
                gatheringError={gatheringError}
                subTab={compSubTab}
                onChangeSubTab={setCompSubTab}
                rosterFilter={compRosterFilter}
                onChangeRosterFilter={setCompRosterFilter}
                onGiftPill={handleGiftPill}
                onUseIncense={handleUseIncense}
                onMentorCompanion={handleMentorCompanion}
                onKissCompanion={handleKissCompanion}
                onFadeToBlackTryst={handleFadeToBlackTryst}
                onAdvanceRecruitQuest={handleAdvanceRecruitQuest}
                onReapDomainBenefit={handleReapDomainBenefit}
                onAdvanceMaidenQuest={handleAdvanceMaidenQuest}
                onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
                onOpenChat={(id) => {
                  setChatError(null);
                  setActiveChatId(id);
                }}
                onToggleAiFreshProse={handleToggleAiFreshProse}
                onStartGathering={handleStartGathering}
                onAdvanceGathering={handleAdvanceGathering}
                onEndGathering={handleEndGathering}
                onGeneratePulse={handleGeneratePulse}
                onResolvePulse={handleResolvePulse}
                onEquipCompanionGear={handleEquipCompanion}
                openCompanionId={companionPageId}
                onOpenCompanion={setCompanionPageId}
                onTriggerMilestone={handleTriggerMilestone}
                onReplayMilestone={handleReplayMilestone}
              />
            )}

            {currentTab === "cultivate" && (
              <div className="lg:hidden">
                <ChroniclePanel logs={game.log} />
              </div>
            )}
          </div>

          {/* Desktop Sidebar: Dao Chronicle & Satchel Overview */}
          <aside className="hidden space-y-4 lg:col-span-4 lg:block">
            <ChroniclePanel logs={game.log} />

            <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
              <h3
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Satchel &amp; Cultivation Summary
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2">
                  <span className="text-[#5c5243]">Qi Pills</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#221d18]">
                    {game.pills.qiPill ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2">
                  <span className="text-[#5c5243]">Lotus Incense</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#593b8b]">
                    {game.pills.lotusIncense ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2">
                  <span className="text-[#5c5243]">Break Bonus</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#1b7a58]">
                    +{game.breakBonus + economy.costume.breakBonus}%
                  </div>
                </div>
                <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2">
                  <span className="text-[#5c5243]">Meridian Rank</span>
                  <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#a46a10]">
                    {game.meridianLevel}
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation (Deep Sumi-Wood Bar) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#3d3228] bg-[#26211c] md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid h-[58px] grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentTab(item.id)}
                className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? "text-[#e8b954]" : "text-[#cbbda2]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-[#e8b954]"
                  />
                )}
                <Icon className="h-[19px] w-[19px]" />
                <span className="text-[10.5px] font-medium leading-tight tracking-tight">
                  {item.id === "sect" ? "Sect" : item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {activeDialogueCompanion && (
        <FullscreenDialogueModal
          key={activeDialogueCompanion.id}
          companion={activeDialogueCompanion}
          gameState={game}
          alignment={alignment}
          messages={game.chatHistory[activeDialogueCompanion.id] ?? []}
          followUps={aiFollowUps[activeDialogueCompanion.id] ?? []}
          isSendingChat={isSendingChat}
          chatError={chatError}
          artIndex={game.companionArtRotation[activeDialogueCompanion.id] ?? 0}
          chatMode={game.companionChatMode}
          aiStatChatsLimit={AI_CHAT_STAT_LIMIT}
          aiStatChatsLeft={(() => {
            const q = game.aiChatStatQuota?.[activeDialogueCompanion.id];
            const used = q && q.date === todayKey() ? q.count : 0;
            return Math.max(0, AI_CHAT_STAT_LIMIT - used);
          })()}
          onChangeChatMode={(mode) => {
            setChatError(null);
            setGame((prev) => ({ ...prev, companionChatMode: mode }));
          }}
          onClose={() => setActiveChatId(null)}
          onOpenProfile={(cid) => {
            setActiveChatId(null);
            setCompanionPageId(cid);
            setCompSubTab("roster");
            setCurrentTab("companions");
          }}
          onSelectDialogueOption={handleSelectDialogueOption}
          onSendFreeMessage={handleSendFreeChat}
          onTriggerMilestone={handleTriggerMilestone}
          onToggleAiFreshProse={handleToggleAiFreshProse}
          onClearChat={handleClearChat}
        />
      )}

      {breakthroughOpen && (
        <BreakthroughModal
          game={game}
          baseChance={computeBaseBreakChance(game)}
          onAttempt={performBreakthrough}
          onGoTo={(source) => {
            setBreakthroughOpen(false);
            handleActionJump("sect", source);
          }}
          onClose={() => setBreakthroughOpen(false)}
        />
      )}

      {minigame && (
        <MinigameHost
          key={`${minigame.id}_${minigame.title}`}
          id={minigame.id}
          title={minigame.title}
          bonusLabel={minigame.bonusLabel}
          params={minigame.params}
          autoCloseMs={minigame.autoCloseMs}
          onFinish={(result) => {
            const done = minigame.onDone;
            setMinigame(null);
            done(result);
          }}
        />
      )}

      <PivotalSceneModal
        scene={pivotalScene}
        onClose={() => setPivotalScene(null)}
      />

      <StoryDispatchModal
        dispatch={activeDispatch}
        companions={game.companions}
        onResolve={handleResolveDispatch}
        onDefer={() => setActiveDispatch(null)}
      />

      <GameplayGuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
      />

      <SettingsModal
        isOpen={settingsOpen}
        serializedSave={JSON.stringify(game)}
        onClose={() => setSettingsOpen(false)}
        onImportSave={handleImportSave}
        onResetSave={handleResetSave}
      />

      {creatorOpen && (
        <CharacterCreatorModal
          isOpen={creatorOpen}
          game={game}
          onClose={() => setCreatorOpen(false)}
          onSaveProfile={handleSaveProfile}
          onEquipCostume={handleEquipCostume}
          onSelectPose={handleSelectPose}
        />
      )}

      {samsaraOpen && (
        <SamsaraModal
          game={game}
          onConfirmRebirth={(heirloomUid) => {
            handleTriggerSamsara(heirloomUid);
            setSamsaraOpen(false);
            setCurrentTab("cultivate");
            setCultivateSubView("abode");
          }}
          onClose={() => setSamsaraOpen(false)}
        />
      )}

      <RewardFlyOverlay />
    </div>
  );
}
