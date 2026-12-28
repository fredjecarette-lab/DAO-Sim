// Timed actions: every crafting / building action takes real time.
//
// Idle mode:   the job runs on its own (also while the app is closed) at the base duration.
// Active mode: while the job runs the player can "Focus" by playing that station's minigame once.
//              Success applies ACTION_TUNING.activeBonus (+50% speed by default).
//
// All numbers here are meant to be tuned freely.

import { CropKey, GameState, ResourceKey } from "../types/game";
import { SKILL_TUNING } from "./skills/tuning";

export const ACTION_TUNING = {
  /** Crafting stations (alchemy, forge, scribe) hold this many jobs: 1 running + queued. */
  queueSize: 3,
  /** Bonus for winning a minigame. 0.5 = +50% speed (or +50% yield for meditation). */
  activeBonus: 0.5,
  /** Brewing: base seconds + seconds per required Alchemy Hall level. */
  brewBaseSec: 20,
  brewPerTierSec: 12,
  /** Forging: base seconds + seconds per required Forge level. */
  forgeBaseSec: 30,
  forgePerTierSec: 18,
  /** Scribing: base seconds + seconds per required Workshop level. */
  scribeBaseSec: 18,
  scribePerTierSec: 10,
  /**
   * Construction time to reach each level (seconds), an idle curve: a restore takes minutes,
   * mid levels a check-in, grand halls an overnight or two-day project (never a week-long wall).
   * Index = level being built. Overseers and the Reinforce minigame cut it (see overseerBuildFactor).
   */
  buildSec: [0, 180, 720, 2100, 5400, 14400, 28800, 57600, 86400, 129600, 172800, 172800, 172800, 172800, 172800, 172800],
  /** Each station level shaves this much off its own jobs (max 50%). */
  stationSpeedPerLevel: 0.04,
  /** Meditation: one session of the qi-meter minigame. Miss = base Qi, hit = +activeBonus. */
  meditatePerfectExtra: 0.25,
  /** Garden: tending (minigame) speeds remaining growth by this factor on success. */
  gardenTendSpeed: 1.5,
  /** Garden: chance for +1 herb on a tended plot (perfect tend doubles it). */
  gardenTendYieldChance: 0.5,
  /** Breakthrough failure: injury slows Qi gain for a while. */
  injuryQiMult: 0.5,
  injuryBaseSec: 90,
  injuryPerRealmSec: 30,
} as const;

export type JobStation =
  | "alchemy"
  | "forge"
  | "scribe"
  | "build"
  | "library"
  | "training"
  | "cooking"
  | "tempering";

/** What one unit of a crafting job cost (refunded for unfinished units if the job is cancelled). */
export interface JobUnitCost {
  stones?: number;
  resources?: Partial<Record<ResourceKey, number>>;
  herbs?: Partial<Record<CropKey, number>>;
}

export interface TimedJob {
  id: string;
  station: JobStation;
  /** pill key, forge recipe id, scroll key, or building id */
  targetId: string;
  label: string;
  startedAt: number;
  durationMs: number;
  endsAt: number;
  /** True once the player has won this job's minigame (bonus already applied). */
  focused?: boolean;
  /** Who the job is for (e.g. the companion being trained). */
  subjectId?: string;
  /** Batch size (crafting): this many units, finished one by one over the job's time. Default 1. */
  count?: number;
  /** Units already delivered. */
  unitsDone?: number;
  /** Of those, how many failed (burnt, spoiled, smudged: data/skills/failure.ts). */
  failed?: number;
  /** And how many gave their materials back (a Thrifty speciality: game/speciality.ts). */
  spared?: number;
  /** Cost of one unit, refunded for units not yet made when cancelled. */
  unitCost?: JobUnitCost;
}

export const STATION_LABELS: Record<JobStation, string> = {
  alchemy: "Alchemy Cauldron",
  forge: "Artifact Forge",
  scribe: "Talisman Desk",
  build: "Construction",
  library: "Library Study",
  training: "Training Grounds",
  cooking: "Spirit Kitchen",
  tempering: "Tempering Chamber",
};

export const STATION_MINIGAME: Record<JobStation, "craft" | "build" | "spar" | "comprehend"> = {
  alchemy: "craft",
  forge: "craft",
  scribe: "craft",
  build: "build",
  // A study is pondered, not brewed (halls audit, Dec 2026: Focus on a study opened the cauldron with Cracked Bone
  // and Swamp Mud).
  library: "comprehend",
  training: "spar",
  cooking: "craft",
  tempering: "spar",
};

/** Sect building that houses each crafting station (its level = speed, batch size, queue slots). */
export const STATION_BUILDING: Partial<Record<JobStation, string>> = {
  alchemy: "alchemy_hall",
  forge: "artifact_forge",
  scribe: "talisman_pavilion",
  cooking: "spirit_kitchen",
  tempering: "martial_arena",
};

export function stationLevelMult(level: number): number {
  return Math.max(0.5, 1 - level * ACTION_TUNING.stationSpeedPerLevel);
}

export function brewDurationMs(minAlchemyLevel: number, alchemyHallLevel: number): number {
  const sec =
    ACTION_TUNING.brewBaseSec + ACTION_TUNING.brewPerTierSec * minAlchemyLevel;
  return Math.round(sec * 1000 * stationLevelMult(alchemyHallLevel));
}

export function forgeDurationMs(minForgeLevel: number, forgeLevel: number): number {
  const sec =
    ACTION_TUNING.forgeBaseSec + ACTION_TUNING.forgePerTierSec * minForgeLevel;
  return Math.round(sec * 1000 * stationLevelMult(forgeLevel));
}

export function scribeDurationMs(minWorkshopLevel: number, workshopLevel: number): number {
  const sec =
    ACTION_TUNING.scribeBaseSec + ACTION_TUNING.scribePerTierSec * minWorkshopLevel;
  return Math.round(sec * 1000 * stationLevelMult(workshopLevel));
}

/** Library studies and training drills: base seconds, shortened by the building's level. */
export function stationDurationMs(baseSec: number, stationLevel: number): number {
  return Math.round(baseSec * 1000 * stationLevelMult(stationLevel));
}

/**
 * Hurrying the builders: the stones to finish a build now. For each hour still to go, three hours of your Stone income,
 * and never less than HURRY_FLOOR_PER_HOUR (growing with the hall's level), since most stones come from quests,
 * mandates and the hunt rather than idle income; and at least HURRY_MIN_PER_LEVEL × the level for a whole build
 * (owner, Dec 2026: “I rushed every hall with very little cost”; it was one hour of income per hour, at least 100).
 */
export const HURRY_INCOME_PER_HOUR = 3;
export const HURRY_FLOOR_PER_HOUR = 4000;
export const HURRY_FLOOR_GROWTH = 1.4;
export const HURRY_MIN_PER_LEVEL = 500;
export function hurryBuildCost(job: Pick<TimedJob, "endsAt" | "durationMs">, stonesPerSec: number, now = Date.now(), targetLevel = 1): number {
  const leftMs = Math.max(0, job.endsAt - now);
  const level = Math.max(1, targetLevel);
  const perHour = Math.max(Math.max(0, stonesPerSec) * 3600 * HURRY_INCOME_PER_HOUR, HURRY_FLOOR_PER_HOUR * HURRY_FLOOR_GROWTH ** (level - 1));
  const byTime = (leftMs / 3_600_000) * perHour;
  const minimum = (leftMs / Math.max(1, job.durationMs)) * HURRY_MIN_PER_LEVEL * level;
  return Math.max(100, Math.ceil(Math.max(byTime, minimum) / 50) * 50);
}

export function buildDurationMs(nextLevel: number): number {
  const table = ACTION_TUNING.buildSec;
  const sec = table[Math.max(1, Math.min(table.length - 1, nextLevel))];
  return Math.round(sec * 1000);
}

/**
 * How much an assigned Hall Master shortens construction (×duration). A good fit asked politely
 * saves about a quarter; ordering them works harder still. One formula for the preview and the job.
 */
/**
 * A hall rebuilt without a Hall Master (once companions have joined) takes this much longer. It used to be
 * impossible, which blocked most halls while the sect had fewer companions than halls (playtest save: six
 * companions, six halls stuck at Lv.1 and 119,000 stones with nothing to spend them on).
 */
export const UNMASTERED_BUILD_FACTOR = 1.4;

/** Build time factor for a hall: its master's fit, or the unmastered penalty once companions have joined. */
export function hallBuildFactor(state: GameState, buildingId: string, fitTier: "S" | "A" | "B" | null | undefined): number {
  const master = state.buildingMasters?.[buildingId];
  if (master?.companionId) return overseerBuildFactor(fitTier, master.mode);
  const hasCompanions = state.companions.some((c) => c.recruited && !c.staysInDomain);
  return hasCompanions ? UNMASTERED_BUILD_FACTOR : 1;
}

export function overseerBuildFactor(fitTier: "S" | "A" | "B" | null | undefined, mode: string | undefined): number {
  const base = fitTier === "S" ? 0.7 : fitTier === "A" ? 0.78 : fitTier === "B" ? 0.88 : 1;
  return fitTier && mode === "ordered" ? base - 0.06 : base;
}

export function getJob(state: GameState, station: JobStation): TimedJob | null {
  return state.jobs?.find((j) => j.station === station) ?? null;
}

/** Every hall under the builders now, first begun first (one per crew: game/buildQueue.ts). */
export const buildJobs = (state: Pick<GameState, "jobs">): TimedJob[] => (state.jobs ?? []).filter((j) => j.station === "build");

/** Stations that accept a small queue of jobs (others run one job at a time). */
export const QUEUED_STATIONS: JobStation[] = ["alchemy", "forge", "scribe", "cooking", "tempering"];

/** All jobs of one station, running job first, then the queue in order. */
export function stationJobs(state: GameState, station: JobStation): TimedJob[] {
  return (state.jobs ?? []).filter((j) => j.station === station);
}

export function stationBuildingLevel(state: GameState | undefined, station: JobStation): number {
  const b = STATION_BUILDING[station];
  return b && state ? state.buildings?.[b] ?? 0 : 0;
}

/** Queue slots: 3, +1 at the station building's Lv.5 and Lv.10. */
export function stationCapacity(station: JobStation, state?: GameState): number {
  if (!QUEUED_STATIONS.includes(station)) return 1;
  const lvl = stationBuildingLevel(state, station);
  return ACTION_TUNING.queueSize + SKILL_TUNING.queueBonusLevels.filter((l) => lvl >= l).length;
}

/** Stations of bulk work (dishes, pills, talismans, tempering): an order takes as many as your materials allow, up to
 *  bulkOrderHours of work (playtest: 17k fish and seven dishes an order). The forge keeps a size per order, growing with
 *  the hall: every piece rolls its own rarity. */
export const BULK_STATIONS: JobStation[] = ["alchemy", "scribe", "cooking", "tempering"];
export const isBulkStation = (station: JobStation) => BULK_STATIONS.includes(station);
/** "As many as you can" for a bulk station's order (startCraft trims it to materials and bulkOrderHours). */
export const BULK_ORDER = 1_000_000;

/** Most units one queued crafting job may hold (bulk stations: BULK_ORDER). */
export function stationBatchMax(station: JobStation, state?: GameState): number {
  if (isBulkStation(station)) return BULK_ORDER;
  return SKILL_TUNING.batchBase + SKILL_TUNING.batchPerBuildingLevel * stationBuildingLevel(state, station);
}

/** Most pieces of one forge order: the hall's ceiling, and no more than its share of the offline window (the queue's
 *  orders together fill the time away), so a long recipe isn't queued for days. */
export function forgeOrderUnits(unitMs: number, state?: GameState): number {
  const share = (SKILL_TUNING.offlineCapHours * 3_600_000) / stationCapacity("forge", state);
  return Math.max(1, Math.min(stationBatchMax("forge", state), Math.floor(share / Math.max(1, unitMs))));
}

/** Most units of one order at a bulk station: what it makes in bulkOrderHours (the offline window), so an order
 *  never outlasts time away and catching up stays quick. */
export const bulkOrderUnits = (unitMs: number) => Math.max(1, Math.floor((SKILL_TUNING.offlineCapHours * 3_600_000) / Math.max(1, unitMs)));

export function stationFull(state: GameState, station: JobStation): boolean {
  return stationJobs(state, station).length >= stationCapacity(station, state);
}

/** When a newly added job would start: right away, or when the station's last job ends. */
export function nextJobStart(state: GameState, station: JobStation, now = Date.now()): number {
  const js = stationJobs(state, station);
  return js.length === 0 ? now : Math.max(now, ...js.map((j) => j.endsAt));
}

/** Re-times a station's queued jobs back-to-back after the running job changed (e.g. Focus). */
export function rechainStation(jobs: TimedJob[], station: JobStation): TimedJob[] {
  let prevEnd: number | null = null;
  return jobs.map((j) => {
    if (j.station !== station) return j;
    if (prevEnd === null) {
      prevEnd = j.endsAt;
      return j;
    }
    const start = prevEnd;
    const next = { ...j, startedAt: start, endsAt: start + j.durationMs };
    prevEnd = next.endsAt;
    return next;
  });
}

export function createJob(
  station: JobStation,
  targetId: string,
  label: string,
  durationMs: number,
  now = Date.now(),
  subjectId?: string,
  batch?: { count: number; unitCost?: JobUnitCost }
): TimedJob {
  const count = Math.max(1, Math.floor(batch?.count ?? 1));
  const total = durationMs * count;
  return {
    id: `${station}_${targetId}_${now}_${Math.random().toString(36).slice(2, 6)}`,
    station,
    targetId,
    label: count > 1 ? `${label} ×${count}` : label,
    startedAt: now,
    durationMs: total,
    endsAt: now + total,
    ...(subjectId ? { subjectId } : {}),
    ...(count > 1 ? { count, unitsDone: 0 } : {}),
    ...(batch?.unitCost ? { unitCost: batch.unitCost } : {}),
  };
}

/** How many units of a (batch) job are finished by `now`. */
export function jobUnitsDue(job: TimedJob, now = Date.now()): number {
  const count = job.count ?? 1;
  if (now >= job.endsAt) return count;
  return Math.min(count, Math.floor(count * jobProgress(job, now) + 1e-9));
}

/** Focus is offered only while it saves real time: under this much left, the minigame costs more than it gives
 *  (halls audit, Dec 2026: about 34 s saved on a study). */
export const FOCUS_MIN_LEFT_MS = 5 * 60_000;

/** Is Focus worth offering on this job now? */
export function focusWorthwhile(job: TimedJob, now = Date.now()): boolean {
  return !job.focused && job.endsAt - now >= FOCUS_MIN_LEFT_MS;
}

/** Applies the active-mode speed bonus to the remaining time of a running job. */
export function focusJob(job: TimedJob, now = Date.now()): TimedJob {
  if (job.focused) return job;
  const remaining = Math.max(0, job.endsAt - now);
  const newRemaining = Math.round(remaining / (1 + ACTION_TUNING.activeBonus));
  return { ...job, focused: true, endsAt: now + newRemaining };
}

export function jobProgress(job: TimedJob, now = Date.now()): number {
  const total = Math.max(1, job.endsAt - job.startedAt);
  return Math.min(1, Math.max(0, (now - job.startedAt) / total));
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s.toString().padStart(2, "0")}s`;
  return `${s}s`;
}

export function isInjured(state: GameState, now = Date.now()): boolean {
  return (state.injuryUntil ?? 0) > now;
}

export function injuryDurationMs(realmIndex: number): number {
  return (
    (ACTION_TUNING.injuryBaseSec + ACTION_TUNING.injuryPerRealmSec * realmIndex) * 1000
  );
}
