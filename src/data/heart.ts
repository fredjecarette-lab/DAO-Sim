// A companion's heart, between Light and Shadow. The number is `companion.corruption` (−100 Light … +100 Shadow; the
// saved key stays). It moved with rulings, incense, scenes and two daily buttons, but nothing on screen showed it and
// at court it changed nothing but a title (owner, Dec 2026: “companions corrupt etc, not sure what it does”).
// Now it is shown on their page and each side gives something: Light a stronger hand in the hall they keep, Shadow
// more Power in your party. The daily guidance that moves it is game/heartPath.ts.

import type { Companion } from "../types/game";

export type HeartSide = "light" | "shadow";

export const HEART = {
  /** How far to a side the first and the second step lie. */
  steps: [25, 65],
  /** What each step gives: a share more, of the hall's gift (Light) or of their Power in the party (Shadow). */
  bonus: [0, 0.1, 0.2],
} as const;

/** Which side they lean to, and how far (0: neither yet). */
export function heartOf(c: Pick<Companion, "corruption">): { side: HeartSide | null; step: 0 | 1 | 2 } {
  const v = c.corruption ?? 0;
  const far = Math.abs(v);
  const step = far >= HEART.steps[1] ? 2 : far >= HEART.steps[0] ? 1 : 0;
  return { side: step === 0 ? null : v < 0 ? "light" : "shadow", step };
}

/** What a hall kept by them gives, times this (data/sectBuildings.ts getCompanionHallFit). */
export function heartHallMult(c: Pick<Companion, "corruption">): number {
  const h = heartOf(c);
  return h.side === "light" ? 1 + HEART.bonus[h.step] : 1;
}

/** Their Power in your party, times this (calculateEconomyRates). */
export function heartPowerMult(c: Pick<Companion, "corruption">): number {
  const h = heartOf(c);
  return h.side === "shadow" ? 1 + HEART.bonus[h.step] : 1;
}

/** How the lean is named on their page. */
export function heartName(c: Pick<Companion, "corruption">): string {
  const h = heartOf(c);
  if (!h.side) return "Between";
  return h.side === "light" ? (h.step === 2 ? "Pure Light" : "Light") : h.step === 2 ? "Deep Shadow" : "Shadow";
}

/** A change to it in a line of gains: “+15 Shadow”, “+6 Light”. */
export const heartDelta = (d: number): string => (d > 0 ? `+${d} Shadow` : `+${-d} Light`);
