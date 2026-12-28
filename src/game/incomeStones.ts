// Stones written small (a rumour's 70, a petition's 1,000), grown to what the sect earns: so many minutes of income for
// each stone written, never less than what is written. Costs grow the same way, so a paid choice stays a choice.
import type { GameState } from "../types/game";
import { calculateEconomyRates } from "../data/gameData";

/** Minutes of income per stone written, by what pays it. */
export const STONE_MINUTES = {
  /** Sect mandates: 35 is about 17 minutes, 85 about 42. */
  mandate: 0.5,
  /** Throne rulings, either way: 1,000 is 20 minutes. */
  ruling: 0.02,
  /** A foe driven off: 5,000 (about Lv.33) is 20 minutes. */
  shadow: 0.004,
  /** A realm's court petition, a whisper in the court: 100 is 10 minutes. */
  court: 0.1,
  /** A hall petition: 500 is 25 minutes. */
  hall: 0.05,
} as const;

export function incomeStones(state: GameState, written: number, minutesPerStone: number): number {
  if (!written) return 0;
  const size = Math.abs(written);
  const income = calculateEconomyRates(state).stonesPerSec * 60 * size * minutesPerStone;
  return Math.sign(written) * Math.max(size, Math.round(income / 5) * 5);
}
