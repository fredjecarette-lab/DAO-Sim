// Skill XP curve (levels 1-99) and mastery curve (levels 1-20).
// Numbers come from SKILL_TUNING in ./tuning.ts.

import { SKILL_TUNING as T } from "./tuning";

/** XP_TABLE[L] = total XP needed to reach level L (XP_TABLE[1] = 0). */
export const XP_TABLE: number[] = (() => {
  const table = [0, 0];
  let total = 0;
  for (let L = 1; L < T.maxLevel; L += 1) {
    total += Math.round(T.xpBase * Math.pow(L, T.xpPower) * Math.pow(T.xpGrowth, L));
    table.push(total);
  }
  return table;
})();

export function xpForLevel(level: number): number {
  const L = Math.max(1, Math.min(T.maxLevel, Math.floor(level)));
  return XP_TABLE[L];
}

export function levelForXp(xp: number): number {
  const v = Math.max(0, xp || 0);
  let lo = 1;
  let hi = T.maxLevel;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (XP_TABLE[mid] <= v) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export interface LevelProgress {
  level: number;
  /** XP into the current level. */
  currentXp: number;
  /** XP needed for the whole current level. */
  nextXp: number;
  /** XP still missing to the next level. */
  toNext: number;
  /** 0..100 */
  pct: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelForXp(xp);
  if (level >= T.maxLevel) {
    return { level, currentXp: 0, nextXp: 0, toNext: 0, pct: 100 };
  }
  const floor = XP_TABLE[level];
  const span = XP_TABLE[level + 1] - floor;
  const cur = Math.max(0, Math.floor(xp - floor));
  return { level, currentXp: cur, nextXp: span, toNext: Math.max(0, span - cur), pct: Math.min(100, (cur / span) * 100) };
}

// --- Mastery ------------------------------------------------------------------

export const MASTERY_TABLE: number[] = (() => {
  const table = [0, 0];
  let total = 0;
  for (let L = 1; L < T.masteryMaxLevel; L += 1) {
    total += Math.round(T.masteryBase * Math.pow(L, T.masteryPower));
    table.push(total);
  }
  return table;
})();

export function masteryLevel(xp: number): number {
  let L = 1;
  while (L < T.masteryMaxLevel && (xp || 0) >= MASTERY_TABLE[L + 1]) L += 1;
  return L;
}

export function masteryProgress(xp: number): { level: number; pct: number; toNext: number } {
  const level = masteryLevel(xp);
  if (level >= T.masteryMaxLevel) return { level, pct: 100, toNext: 0 };
  const floor = MASTERY_TABLE[level];
  const span = MASTERY_TABLE[level + 1] - floor;
  const cur = Math.max(0, (xp || 0) - floor);
  return { level, pct: Math.min(100, (cur / span) * 100), toNext: Math.ceil(span - cur) };
}

// --- Old saves ------------------------------------------------------------------

/** The pre-Phase-7 curve (60 XP, ×1.22 per level). Only used to migrate old saves. */
export function legacyLevelProgress(xp: number): { level: number; frac: number } {
  let lvl = 1;
  let threshold = 60;
  let remaining = Math.max(0, xp || 0);
  while (remaining >= threshold && lvl < 99) {
    remaining -= threshold;
    lvl += 1;
    threshold = Math.round(60 * Math.pow(1.22, lvl - 1));
  }
  return { level: lvl, frac: Math.min(0.99, remaining / threshold) };
}

/** Converts old-curve XP so the player keeps (at least) their old level and progress. */
export function migrateLegacyXp(xp: number): number {
  const { level, frac } = legacyLevelProgress(xp);
  if (level >= T.maxLevel) return XP_TABLE[T.maxLevel];
  const floor = XP_TABLE[level];
  const span = XP_TABLE[level + 1] - floor;
  return Math.max(Math.round(floor + frac * span), Math.round(xp || 0));
}

/** XP share for work `req` levels deep at skill level `level`: full within T.outgrownGrace levels, then a
 *  twentieth less a level, to a quarter. */
/** The crafts and gathering skills whose opening levels teach slower (SKILL_TUNING.earlyXpStart). */
const EARLY_SLOW = new Set([
  "mining", "logging", "foraging", "fishing", "hunting", "farming", "alchemy", "forging", "scribing", "cooking",
  // The fighting arts too (owner, Dec 2026: “the same for hunting, I feel overpowered quickly”).
  "blade", "flyingsword", "spellcraft", "might", "ironbody", "vitality",
]);

/** XP share earned at `level` in `skill`: below SKILL_TUNING.earlyXpUntil the crafts and the fighting arts teach a little slower. */
export function earlyXpMult(skill: string, level: number): number {
  if (!EARLY_SLOW.has(skill) || level >= T.earlyXpUntil) return 1;
  const t = Math.max(0, level - 1) / Math.max(1, T.earlyXpUntil - 1);
  return T.earlyXpStart + (1 - T.earlyXpStart) * Math.pow(t, T.earlyXpEase);
}

export function outgrownXpMult(level: number, req: number): number {
  const over = level - Math.max(1, req) - T.outgrownGrace;
  return over <= 0 ? 1 : Math.max(T.outgrownFloor, 1 - over * T.outgrownStep);
}

/** The share of an outgrown spot's actions that still bring materials (SKILL_TUNING.outgrownDropFloor). */
export function outgrownDropMult(level: number, req: number): number {
  const m = outgrownXpMult(level, req);
  return m >= 1 ? 1 : Math.max(T.outgrownDropFloor, m);
}
