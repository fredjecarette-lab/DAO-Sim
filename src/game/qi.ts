// Qi gain shared by every system: the realm's Qi, overflow into the dantian reserve,
// past a full reserve into Spirit Stones, and "X% of max Qi" rewards capped for the long late-game realms (Phase 8).

import { REALMS, calculateEconomyRates } from "../data/gameData";
import { CULTIVATION_TUNING as T } from "../data/cultivation/tuning";
import type { GameState } from "../types/game";

/** Adds Qi to the realm; past the peak it flows into the dantian reserve (up to its capacity). Qi you earn by the hour
 *  (idle, meditation, the Walk: `earned`) hardens into Spirit Stones past that; Qi bought or drunk does not, or stones
 *  and pills would turn back into stones. */
export function gainQi(state: GameState, amount: number, earned = false): GameState {
  if (!(amount > 0)) return state;
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const room = Math.max(0, realm.maxQi - state.qi);
  const toQi = Math.min(room, amount);
  const overflow = amount - toQi;
  let next: GameState = { ...state, qi: state.qi + toQi };
  if (overflow > 0 && next.cultivation) {
    const cap = calculateEconomyRates(next).cultivation.reserveCap;
    const reserve = Math.min(cap, next.cultivation.reserve + overflow);
    const spilt = earned ? overflow - Math.max(0, reserve - next.cultivation.reserve) : 0;
    if (reserve !== next.cultivation.reserve) next = { ...next, cultivation: { ...next.cultivation, reserve } };
    // Past the reserve too, it hardens into Spirit Stones (owner's save, Dec 2026: 4.8 full bars a day were lost).
    if (spilt > 0) {
      const stones = spilt * spillStonesPerQi(state) + (next.cultivation!.spill ?? 0);
      const whole = Math.floor(stones);
      next = { ...next, stones: next.stones + whole, cultivation: { ...next.cultivation!, spill: stones - whole } };
    }
  }
  return next;
}

/** Qi past a full reserve is worth this share of the stones you earn in the time that Qi takes to gather (a new game's
 *  realms fill in minutes, a late one's in hours: priced by the bar it would mint several times a new sect's income). */
export const SPILL_SHARE = 0.1;
const spillStonesPerQi = (state: GameState): number => {
  const r = calculateEconomyRates(state);
  return r.qiPerSec > 0 ? (r.stonesPerSec * SPILL_SHARE) / r.qiPerSec : 0;
};
/** Is Qi hardening into stones now, and how fast (stones an hour; 0 when there is still room). */
export function spillPerHour(state: GameState): number {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const rates = calculateEconomyRates(state);
  if (!state.cultivation || state.qi < realm.maxQi || state.cultivation.reserve < rates.cultivation.reserveCap - 1) return 0;
  return Math.round(rates.stonesPerSec * 3600 * SPILL_SHARE);
}

/** Pill / reward Qi given as "X% of max Qi", capped at X × N seconds of your idle Qi. */
export function qiFromPct(state: GameState, pct: number): number {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const rates = calculateEconomyRates(state);
  const idle = rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult);
  return Math.ceil(Math.min(realm.maxQi * pct, pct * 100 * T.pillPctSecondsCap * Math.max(1, idle)));
}

/** For object spreads: `{ ...prev, ...qiGainFields(prev, 120) }` (Qi + dantian reserve). */
export function qiGainFields(state: GameState, amount: number, earned = false): Pick<GameState, "qi" | "cultivation"> {
  const g = gainQi(state, amount, earned);
  // Stones hardened from the overflow wait in `spill` for the next gain: a caller's own `stones` must not be written over.
  const spilt = g.stones - state.stones;
  return { qi: g.qi, cultivation: spilt && g.cultivation ? { ...g.cultivation, spill: (g.cultivation.spill ?? 0) + spilt } : g.cultivation };
}
