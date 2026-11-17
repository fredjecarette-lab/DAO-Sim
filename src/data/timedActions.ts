// Timed actions: every crafting / building action takes real time.
//
// Idle mode:   the job runs on its own (also while the app is closed) at the base duration.
// Active mode: while the job runs the player can "Focus" by playing that station's minigame once.
//              Success applies ACTION_TUNING.activeBonus (+50% speed by default).
//
// All numbers here are meant to be tuned freely.

import { GameState } from "../types/game";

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
  /** Construction: buildSecPerLevel * nextLevel^buildLevelExp, capped. */
  buildSecPerLevel: 10,
  buildLevelExp: 1.4,
  buildMaxSec: 15 * 60,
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

export type JobStation = "alchemy" | "forge" | "scribe" | "build" | "library" | "training";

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
}

export const STATION_LABELS: Record<JobStation, string> = {
  alchemy: "Alchemy Cauldron",
  forge: "Artifact Forge",
  scribe: "Talisman Desk",
  build: "Construction",
  library: "Library Study",
  training: "Training Grounds",
};

export const STATION_MINIGAME: Record<JobStation, "craft" | "build"> = {
  alchemy: "craft",
  forge: "craft",
  scribe: "craft",
  build: "build",
  library: "craft",
  training: "build",
};

function stationLevelMult(level: number): number {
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

export function buildDurationMs(nextLevel: number): number {
  const sec = Math.min(
    ACTION_TUNING.buildMaxSec,
    ACTION_TUNING.buildSecPerLevel * Math.pow(nextLevel, ACTION_TUNING.buildLevelExp)
  );
  return Math.round(sec * 1000);
}

export function getJob(state: GameState, station: JobStation): TimedJob | null {
  return state.jobs?.find((j) => j.station === station) ?? null;
}

/** Stations that accept a small queue of jobs (others run one job at a time). */
export const QUEUED_STATIONS: JobStation[] = ["alchemy", "forge", "scribe"];

/** All jobs of one station, running job first, then the queue in order. */
export function stationJobs(state: GameState, station: JobStation): TimedJob[] {
  return (state.jobs ?? []).filter((j) => j.station === station);
}

export function stationCapacity(station: JobStation): number {
  return QUEUED_STATIONS.includes(station) ? ACTION_TUNING.queueSize : 1;
}

export function stationFull(state: GameState, station: JobStation): boolean {
  return stationJobs(state, station).length >= stationCapacity(station);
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
  subjectId?: string
): TimedJob {
  return {
    id: `${station}_${targetId}_${now}`,
    station,
    targetId,
    label,
    startedAt: now,
    durationMs,
    endsAt: now + durationMs,
    ...(subjectId ? { subjectId } : {}),
  };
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
