// What a sect mandate pays in Stones. The pool's flat prices (35-85) were nothing past the first realms (audit,
// Dec 2026), so each now pays minutes of your passive income in proportion to its old price, never less than that.

import { calculateEconomyRates } from "../data/gameData";
import type { DailyQuest, GameState } from "../types/game";

/** Minutes of income per Stone of the old flat price (35 → ~17 min, 85 → ~42 min). */
export const MANDATE_INCOME_MINUTES_PER_STONE = 0.5;

export function mandateStones(state: GameState, q: Pick<DailyQuest, "rewardStones">): number {
  const income = calculateEconomyRates(state).stonesPerSec * 60 * q.rewardStones * MANDATE_INCOME_MINUTES_PER_STONE;
  return Math.max(q.rewardStones, Math.round(income / 5) * 5);
}
