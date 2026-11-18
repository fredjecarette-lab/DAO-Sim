// Qi gain shared by every system: the realm's Qi, overflow into the dantian reserve,
// and "X% of max Qi" rewards capped for the long late-game realms (Phase 8).

import { REALMS, calculateEconomyRates } from "../data/gameData";
import { CULTIVATION_TUNING as T } from "../data/cultivation/tuning";
import type { GameState } from "../types/game";

/** Adds Qi to the realm; past the peak it flows into the dantian reserve (up to its capacity). */
export function gainQi(state: GameState, amount: number): GameState {
  if (!(amount > 0)) return state;
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const room = Math.max(0, realm.maxQi - state.qi);
  const toQi = Math.min(room, amount);
  const overflow = amount - toQi;
  let next: GameState = { ...state, qi: state.qi + toQi };
  if (overflow > 0 && next.cultivation) {
    const cap = calculateEconomyRates(next).cultivation.reserveCap;
    const reserve = Math.min(cap, next.cultivation.reserve + overflow);
    if (reserve !== next.cultivation.reserve) next = { ...next, cultivation: { ...next.cultivation, reserve } };
  }
  return next;
}

/** Pill / reward Qi given as "X% of max Qi", capped at X × N seconds of your idle Qi. */
export function qiFromPct(state: GameState, pct: number): number {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const rates = calculateEconomyRates(state);
  const idle = rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult);
  return Math.ceil(Math.min(realm.maxQi * pct, pct * 100 * T.pillPctSecondsCap * Math.max(1, idle)));
}

/** For object spreads: `{ ...prev, ...qiGainFields(prev, 120) }` (Qi + dantian reserve). */
export function qiGainFields(state: GameState, amount: number): Pick<GameState, "qi" | "cultivation"> {
  const g = gainQi(state, amount);
  return { qi: g.qi, cultivation: g.cultivation };
}
