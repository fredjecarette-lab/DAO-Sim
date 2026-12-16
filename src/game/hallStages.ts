// A hall's restoration stages: its painting changes at Lv.1, 4, 7 and 10 (five looks from ruins to the last), and
// each new look past the first restoration comes with a moment and a gift of Dao Insight. Owner, Dec 2026: “we have
// 12 levels but only 3 visual changes, it feels a bit sad after Lv.4 and it's hard to know what upgrading is for.”
import type { GameState, PendingMoment } from "../types/game";

/** The level each stage starts at: ruins, restored, grand, and the two later looks. */
export const HALL_STAGE_LEVELS = [0, 1, 4, 7, 10] as const;
export type HallStage = 0 | 1 | 2 | 3 | 4;

/** Dao Insight given once when a hall reaches each stage (the first restoration has its memory instead). */
export const HALL_STAGE_GIFT: Record<HallStage, number> = { 0: 0, 1: 0, 2: 1, 3: 2, 4: 3 };

export function hallStageOf(level: number): HallStage {
  let s = 0;
  HALL_STAGE_LEVELS.forEach((l, i) => {
    if (level >= l) s = i;
  });
  return s as HallStage;
}

/** “Lv.4–6”, “Lv.10+”, “Lv.0”. */
export function hallStageRange(stage: HallStage, maxLevel: number): string {
  const from = HALL_STAGE_LEVELS[stage];
  if (stage === 0) return "Lv.0";
  const next = HALL_STAGE_LEVELS[stage + 1];
  if (next === undefined || from >= maxLevel) return from >= maxLevel ? `Lv.${from}` : `Lv.${from}+`;
  const to = Math.min(maxLevel, next - 1);
  return to > from ? `Lv.${from}–${to}` : `Lv.${from}`;
}

/** The stages a hall can reach (a hall that stops at Lv.10 still reaches the last look). */
export function hallStagesFor(maxLevel: number): HallStage[] {
  return HALL_STAGE_LEVELS.map((l, i) => i as HallStage).filter((s) => HALL_STAGE_LEVELS[s] <= maxLevel);
}

// Waiting hall moments share one queue (GameState.hallMemoryQueue): a plain id is the first restoration's memory,
// “id@stage” a new look.
export function hallStageEntry(buildingId: string, stage: HallStage): string {
  return `${buildingId}@${stage}`;
}

export function hallMomentFor(entry: string): PendingMoment {
  const [buildingId, stage] = entry.split("@");
  return stage ? { kind: "hallStage", buildingId, stage: Number(stage) } : { kind: "hall", buildingId };
}

/** Show a hall moment now, or queue it behind the one already waiting. */
export function queueHallMoment(state: GameState, entry: string): Partial<GameState> {
  return state.pendingMoment
    ? { hallMemoryQueue: [...(state.hallMemoryQueue ?? []), entry] }
    : { pendingMoment: hallMomentFor(entry) };
}
