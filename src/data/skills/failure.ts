// Failure that fades with level (RuneScape's burnt food; owner, Dec 2026). A new recipe often goes wrong: dishes burn,
// brews spoil, talismans smudge. Each level past the recipe's makes it rarer, until at its sure level it never happens.
// The materials of a failed unit are lost and it teaches nothing. A higher hall steadies the hands, and so does Focus.
import type { JobStation } from "../timedActions";

export interface FailRule {
  /** Chance at the recipe's own level. */
  base: number;
  /** Levels past the recipe's until it never fails. */
  span: number;
  /** “burnt”, “spoiled”, “smudged”. */
  word: string;
  /** “Burns”, “Spoils”, “Smudges” on a recipe line. */
  verb: string;
  /** “steady”, “sure”, “clean” on a recipe line (“steady at Lv.25”). */
  sure: string;
}

// Spans halved (week review, Dec 2026: working at the edge of your level lost a fifth of everything all week; now the
// risk is real at a new recipe and gone a dozen levels on).
export const FAIL_RULES: Partial<Record<JobStation, FailRule>> = {
  cooking: { base: 0.35, span: 12, word: "burnt", verb: "Burns", sure: "steady" },
  alchemy: { base: 0.22, span: 10, word: "spoiled", verb: "Spoils", sure: "sure" },
  scribe: { base: 0.18, span: 9, word: "smudged", verb: "Smudges", sure: "clean" },
};

/** Each level of the station's hall takes this share off the chance, down to hallFloor of it. */
export const FAIL_HALL_STEP = 0.03;
export const FAIL_HALL_FLOOR = 0.6;
/** A Focused job (you at the station) fails half as often. */
export const FAIL_FOCUS_MULT = 0.5;

/** Chance a unit fails for a cook (or brewer, or scribe) at `level` making a recipe of `req`. */
export function failChance(station: JobStation, level: number, req: number, hallLevel = 0, focused = false): number {
  const rule = FAIL_RULES[station];
  if (!rule) return 0;
  const left = 1 - (level - Math.max(1, req)) / rule.span;
  if (left <= 0) return 0;
  const hall = Math.max(FAIL_HALL_FLOOR, 1 - FAIL_HALL_STEP * hallLevel);
  return rule.base * Math.min(1, left) * hall * (focused ? FAIL_FOCUS_MULT : 1);
}

/** The level from which a recipe never fails. */
export const sureLevel = (station: JobStation, req: number) => Math.max(1, req) + (FAIL_RULES[station]?.span ?? 0);

/** The station hears of a failed unit (CraftStage plays its burnt, spoiled or smudged moment instead of the flourish). */
export const CRAFT_FAILED_EVENT = "dao:craft-failed";
