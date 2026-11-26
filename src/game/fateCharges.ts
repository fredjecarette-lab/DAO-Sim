// Seek Fate (and the woven Encounter) draw on a small store of fate: three draws, one coming back every few
// hours (review: it was free and unlimited, paying stones and Qi on every tap).

import type { GameState } from "../types/game";

export const FATE_TUNING = { max: 3, regenHours: 4 };
const REGEN_MS = FATE_TUNING.regenHours * 3600_000;

/** Draws available now, and how long until the next one returns (0 when full). */
export function fateCharges(state: Pick<GameState, "fateCharge">, now = Date.now()): { have: number; nextInMs: number } {
  const c = state.fateCharge;
  if (!c) return { have: FATE_TUNING.max, nextInMs: 0 };
  const gained = Math.max(0, Math.floor((now - c.at) / REGEN_MS));
  const have = Math.min(FATE_TUNING.max, c.have + gained);
  if (have >= FATE_TUNING.max) return { have, nextInMs: 0 };
  return { have, nextInMs: REGEN_MS - ((now - c.at) % REGEN_MS) };
}

/** Spend one draw (the state unchanged if none is left). */
export function spendFate(state: GameState, now = Date.now()): GameState {
  const { have, nextInMs } = fateCharges(state, now);
  if (have <= 0) return state;
  // Keep the partial regeneration already under way.
  const at = have >= FATE_TUNING.max ? now : now - (REGEN_MS - nextInMs);
  return { ...state, fateCharge: { have: have - 1, at } };
}
