// Where each thing you finished with your people stands, and what a hall gains by it. Apart from game/standing.ts so that
// the halls' own numbers (data/sectBuildings.ts) can read it without the whole of the game behind it.
import { STANDING } from "../data/standing";
import { tieOf } from "../data/ties";
import type { GameState } from "../types/game";

export const STANDING_TUNING = { each: 0.02, most: 0.1 };
export type Made = Partial<Pick<GameState, "undertakings" | "ties">>;
export interface Place {
  /** A hall, "abode", or "realm" (its maker's own). */
  place: string;
  undertaking?: string;
  tie?: string;
  at: number;
}
export function standingPlaces(state: Made): Place[] {
  const out: Place[] = [];
  for (const [id, p] of Object.entries(state.undertakings ?? {})) {
    const at = STANDING[id]?.at;
    if (p.doneAt && at) out.push({ place: at, undertaking: id, at: p.doneAt });
  }
  for (const r of state.ties?.done ?? []) {
    const at = tieOf(r.id)?.mark.at;
    if (at) out.push({ place: Array.isArray(at) ? at[r.answers.at(-1) ?? 0] : at, tie: r.id, at: r.at });
  }
  return out;
}
/** What a hall works faster for the things its people have made (0-0.1). */
export const standingWork = (state: Made, hall: string): number =>
  Math.min(STANDING_TUNING.most, standingPlaces(state).filter((p) => p.place === hall).length * STANDING_TUNING.each);
