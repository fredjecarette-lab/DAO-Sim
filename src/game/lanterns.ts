// Insight Lanterns (RuneScape's experience lamps, owner Dec 2026): light one and its glow pours experience into a skill
// of your choice. An Insight Lantern gives a tenth of the experience between your current level and the next, a Great
// one a third, so a lantern is worth the same effort at Lv.5 as at Lv.80. Earned from petitions and the gazetteers.
import type { GameState, IdleSkillId } from "../types/game";
import { XP_TABLE } from "../data/skills/xp";
import { SKILL_TUNING } from "../data/skills/tuning";
import { addSkillXp, skillLevel } from "./skillsEngine";

export type LanternSize = "insight" | "great";
export const LANTERN_SHARE: Record<LanternSize, number> = { insight: 0.1, great: 0.35 };
export const LANTERN_NAME: Record<LanternSize, string> = { insight: "Insight Lantern", great: "Great Insight Lantern" };

export const lanternCount = (state: GameState, size: LanternSize) => state.lanterns?.[size] ?? 0;

/** The experience a lantern of `size` would give `skill` now (0 at the summit). */
export function lanternXp(state: GameState, size: LanternSize, skill: IdleSkillId): number {
  const lvl = skillLevel(state, skill);
  if (lvl >= SKILL_TUNING.maxLevel) return 0;
  const gap = (XP_TABLE[lvl + 1] ?? 0) - (XP_TABLE[lvl] ?? 0);
  return Math.max(1, Math.round(gap * LANTERN_SHARE[size]));
}

/** Light a lantern for a skill: null if you have none or the skill is at its summit. */
export function lightLantern(state: GameState, size: LanternSize, skill: IdleSkillId, now = Date.now()): GameState | null {
  if (lanternCount(state, size) <= 0) return null;
  const xp = lanternXp(state, size, skill);
  if (xp <= 0) return null;
  const lit: GameState = { ...state, lanterns: { ...state.lanterns, [size]: lanternCount(state, size) - 1 } };
  return addSkillXp(lit, skill, xp, now);
}

/** Add lanterns (rewards). */
export function grantLanterns(state: GameState, gift: { insight?: number; great?: number }): GameState {
  if (!gift.insight && !gift.great) return state;
  return {
    ...state,
    lanterns: {
      ...state.lanterns,
      insight: lanternCount(state, "insight") + (gift.insight ?? 0),
      great: lanternCount(state, "great") + (gift.great ?? 0),
    },
  };
}
