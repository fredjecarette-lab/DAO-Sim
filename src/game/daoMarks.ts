// Dao Marks: what a life is worth on the Wheel of Samsara. Once only the realm counted, so rebirth on reaching
// Soul Transformation, again and again, beat finishing the story about six to one, and the ending was worth
// nothing (review). Now the story you lived and each ending reached for the first time count too, and Marks
// past the first few give less, so looping early stops being the best way to play.

import type { GameState } from "../types/game";
import { ENDING_FLAGS } from "./consequences";

export const MARKS_TUNING = {
  /** Rebirth opens at this realm (Soul Transformation). */
  minRealm: 7,
  /** One more Mark per this many story chapters finished. */
  chaptersPerMark: 3,
  /** Reaching an ending you have not reached in an earlier life. */
  newEnding: 5,
  /** Marks up to this count work in full; beyond, each gives half, and past `halfUntil` a quarter. */
  fullUntil: 5,
  halfUntil: 15,
};

export interface MarksBreakdown {
  realm: number;
  story: number;
  ending: number;
  total: number;
  /** The ending flag that pays the bonus this life (null if none, or one already reached before). */
  newEnding: string | null;
}

/** The Marks this life would carry onto the Wheel now. */
export function computeMarks(state: Pick<GameState, "realmIndex" | "storyChapterIndex" | "storyFlags" | "endingsSeen">): MarksBreakdown {
  const realm = Math.max(1, state.realmIndex - (MARKS_TUNING.minRealm - 1));
  const story = Math.floor(Math.max(0, state.storyChapterIndex) / MARKS_TUNING.chaptersPerMark);
  const seen = new Set(state.endingsSeen ?? []);
  const newEnding = ENDING_FLAGS.find((f) => state.storyFlags.includes(f) && !seen.has(f)) ?? null;
  const ending = newEnding ? MARKS_TUNING.newEnding : 0;
  return { realm, story, ending, total: realm + story + ending, newEnding };
}

/** How many Marks' worth of power a stock of Marks gives (diminishing past the first few). */
export function effectiveMarks(marks: number): number {
  const { fullUntil, halfUntil } = MARKS_TUNING;
  const m = Math.max(0, marks);
  if (m <= fullUntil) return m;
  if (m <= halfUntil) return fullUntil + (m - fullUntil) * 0.5;
  return fullUntil + (halfUntil - fullUntil) * 0.5 + (m - halfUntil) * 0.25;
}

/** The three bonuses Marks give, in one place (economy and the Samsara screen read the same numbers). */
export function marksBonuses(marks: number) {
  const e = effectiveMarks(marks);
  return { qiPct: Math.round(e * 20), powerPct: Math.round(e * 15), gatherPct: Math.round(e * 12), qiMult: 1 + e * 0.2, powerMult: 1 + e * 0.15, gather: e * 0.12 };
}
