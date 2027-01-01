// Pitch-pot: the vase's measures (fractions of the field's height) and how someone else throws at it.
import type { Rng } from "./types";

/** The mouth of the vase, its two ears (from its middle). */
export const MOUTH = 0.05;
export const EAR = 0.105;
export const EAR_HALF = 0.026;

/** What an arrow is worth that comes down `off` from the middle of the vase. */
export const pitchPoints = (off: number): 0 | 2 | 3 => (Math.abs(off) < MOUTH ? 2 : Math.abs(Math.abs(off) - EAR) < EAR_HALF ? 3 : 0);

/** Where their arrow comes down, from the middle of the vase. The better they play, the more often it goes in, and the
 *  more often they dare the ear. A miss goes wide of the ears: a shaky hand used to find the 3 by luck, and the worst
 *  throwers scored like the best. */
export function pitchThrow(skill: number, rng: Rng): number {
  const side = rng() < 0.5 ? 1 : -1;
  if (rng() < 0.24 + skill * 0.5) return rng() < 0.05 + skill * 0.25 ? side * (EAR + (rng() - 0.5) * EAR_HALF) : side * rng() * MOUTH * 0.8;
  return side * (EAR + EAR_HALF + 0.015 + rng() * (0.13 - skill * 0.08));
}
