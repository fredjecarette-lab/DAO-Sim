// The chance of a breakthrough before the tribulation: one sum for the roll, the breakthrough screen and the tests.
//
// A late court's standing bonuses (arts, Dao Tree, gear, domains, rites) added up to 162% on the owner's save against a
// 95% cap, so no pill, ward or strike could matter in the last realms (Dec 2026). The next realms stay as they were up to
// Half-Step Immortal; each realm past it asks `lateDropPerRealm` more. That extra weight never takes the standing chance
// under `lateFloor`, so a lighter save can still prepare its way through.

import { BREAKTHROUGH_TUNING } from "../data/breakthrough";
import { CULTIVATION_TUNING as T } from "../data/cultivation/tuning";
import { TECHNIQUES, calculateEconomyRates } from "../data/gameData";
import type { GameState } from "../types/game";

export interface BreakthroughOdds {
  /** Before the tribulation and the Heart Demon, uncapped (a surplus makes a flawless breakthrough). */
  base: number;
  /** What you always carry besides your cultivation: art, blessings, Dao Tree, domains, gear, crafts. */
  standing: number;
  /** Points the realm takes away (a positive number). */
  difficulty: number;
  /** Pills and wards taken for this attempt. */
  items: number;
  pity: number;
}

export function breakthroughOdds(state: GameState, targetRealm = state.realmIndex + 1): BreakthroughOdds {
  const rates = calculateEconomyRates(state);
  const art = TECHNIQUES.find((t) => t.id === state.activeTechniqueId) ?? TECHNIQUES[0];
  const standing =
    art.breakBonus +
    rates.blessing.breakBonus +
    rates.skillBonuses.breakBonus +
    rates.domainBonuses.breakBonus +
    rates.protoGearBonus.breakBonus +
    rates.lifeBonuses.breakBonus;
  const drop = Math.max(0, targetRealm - T.chanceDropFrom) * T.chanceDropPerRealm;
  const carried = BREAKTHROUGH_TUNING.baseChance + standing + rates.cultivation.breakBonus - drop;
  const late = Math.max(0, targetRealm - T.lateDropFrom) * T.lateDropPerRealm;
  const difficulty = drop + Math.min(late, Math.max(0, carried - T.lateFloor));
  const items = Math.min(BREAKTHROUGH_TUNING.itemBonusCap, state.breakBonus);
  const pity = state.breakPity ?? 0;
  return {
    base: Math.round(BREAKTHROUGH_TUNING.baseChance + standing + rates.cultivation.breakBonus - difficulty + items + pity),
    standing: Math.round(standing),
    difficulty: Math.round(difficulty),
    items,
    pity,
  };
}
