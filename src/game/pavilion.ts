// The Inner Pavilion's later levels. Past Lv.4 a level gave only a little more of the same (audit, Dec 2026, and a
// court whose bonds were all full had nothing left to gain from it). From Lv.5 the hall does two standing things:
// - its burners make Lotus Incense by themselves, day by day, while you are away too (a bond step, a night and a
//   wedding's preparations all ask for it);
// - your companions come to talk sooner: half an hour less between a companion's talks per level, to six hours.

import type { GameState } from "../types/game";
import { hallWorkMult } from "../data/sectBuildings";

export const PAVILION_RULES = {
  /** The level at which the burners are lit and talks come sooner. */
  fromLevel: 5,
  /** One stick a day, and one more every second level after. */
  incenseEveryLevels: 2,
  /** A companion's next talk waits this long, less this much per level from `fromLevel`, never under the floor. */
  talkEveryMs: 10 * 3600_000,
  talkLessPerLevelMs: 30 * 60_000,
  talkFloorMs: 6 * 3600_000,
  /** Days of burning made up after time away, at most. */
  maxDays: 30,
} as const;

const DAY = 86_400_000;

export const pavilionLevel = (state: Pick<GameState, "buildings">): number => state.buildings?.jade_pavilion ?? 0;

/** Lotus Incense the burners make in a day. */
export const incensePerDay = (level: number): number =>
  level < PAVILION_RULES.fromLevel ? 0 : 1 + Math.floor((level - PAVILION_RULES.fromLevel) / PAVILION_RULES.incenseEveryLevels);

/** The wait between one companion's talks; the hall's master shortens it further (data/sectBuildings.ts HALL_WORK). */
export function talkEveryMs(state: Pick<GameState, "buildings" | "buildingMasters" | "companions">): number {
  const R = PAVILION_RULES;
  const past = Math.max(0, pavilionLevel(state) - (R.fromLevel - 1));
  const wait = Math.max(R.talkFloorMs, R.talkEveryMs - past * R.talkLessPerLevelMs) / hallWorkMult(state, "jade_pavilion");
  // In half hours, rounded down: any master makes it sooner.
  return Math.floor(wait / R.talkLessPerLevelMs) * R.talkLessPerLevelMs;
}

/** The same wait in hours, for a tile ("9½ h"). */
export function talkEveryLabel(state: Pick<GameState, "buildings" | "buildingMasters" | "companions">): string {
  const h = talkEveryMs(state) / 3600_000;
  return `${Math.floor(h)}${h % 1 ? "½" : ""} h`;
}

/** The burners' work since it was last counted: whole days of incense. */
export function stepPavilion(state: GameState, now = Date.now()): GameState {
  const perDay = incensePerDay(pavilionLevel(state));
  if (perDay <= 0) return state;
  const at = state.pavilion?.at;
  if (!at || at > now) return { ...state, pavilion: { ...state.pavilion, at: now } };
  const days = Math.floor((now - at) / DAY);
  if (days < 1) return state;
  const made = Math.min(days, PAVILION_RULES.maxDays) * perDay;
  return {
    ...state,
    pills: { ...state.pills, lotusIncense: (state.pills.lotusIncense ?? 0) + made },
    pavilion: { ...state.pavilion, at: at + days * DAY },
    log: [`Day ${state.day}: The Inner Pavilion's burners left ${made} Lotus Incense.`, ...state.log].slice(0, 30),
  };
}
