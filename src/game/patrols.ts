// What a quick patrol brings home: its written stones, or a third of what the sect earns meanwhile, whichever is more;
// and battle experience for the two who went, never more than a level (it was a flat level every 80 seconds, to no
// limit, which left the Training Grounds nothing to do).
import type { Companion, GameState, TrainingMissionDef } from "../types/game";
import { calculateEconomyRates } from "../data/gameData";
import { levelProgress, withBattleXp } from "./training";

export const PATROL_TUNING = { incomeShare: 1 / 3, xpPerSec: 15 };

export function patrolStones(state: GameState, def: TrainingMissionDef): number {
  const rates = calculateEconomyRates(state);
  return Math.round(Math.max(def.rewardStones, rates.stonesPerSec * def.durationSec * PATROL_TUNING.incomeShare) * rates.skillBonuses.missionLootMult);
}

export const patrolXp = (c: Companion, def: TrainingMissionDef): number => Math.min(levelProgress(c).left, def.durationSec * PATROL_TUNING.xpPerSec);
export const withPatrol = (c: Companion, def: TrainingMissionDef): Companion => withBattleXp(c, patrolXp(c, def));
