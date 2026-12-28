// What a sect mandate pays in Stones. The pool's flat prices (35-85) were nothing past the first realms (audit,
// Dec 2026), so each now pays minutes of your passive income in proportion to its old price, never less than that.

import type { DailyQuest, GameState } from "../types/game";
import { STONE_MINUTES, incomeStones } from "./incomeStones";

export const mandateStones = (state: GameState, q: Pick<DailyQuest, "rewardStones">): number => incomeStones(state, q.rewardStones, STONE_MINUTES.mandate);
