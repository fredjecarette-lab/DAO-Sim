// The food a fight reaches for (the hunt's auto-eat and the duel share the rule: your chosen dish first while you
// hold it, else the best healer in the bag), and what a dish is worth to you: its heal as a share of your health.
// The picker showed a flat number ("Heals 208"), which said nothing at 8,088 health (owner's save, Dec 2026: a
// breakthrough tea healing 3% was eaten first while a dish healing 13% waited).

import { DISHES } from "../data/skills/recipes";
import { stanceArtTotals } from "../data/martial/stanceArts";
import { levelForXp } from "../data/skills/xp";
import type { GameState } from "../types/game";
import { dishHeal } from "./combatMath";

type Dish = (typeof DISHES)[number];

/** What one of this dish heals in a hunt: its fixed amount, and more with Vitality's arts (martialEngine.foodQueue). */
export function dishHealFor(state: GameState, dish: Dish): number {
  const vitality = levelForXp((state.skillXp as Record<string, number>)?.vitality ?? 0);
  return Math.round(dishHeal(dish) * (1 + stanceArtTotals(0, vitality).foodHeal));
}

/** Its heal as a whole percent of `maxHp` (never more than 100: a dish cannot overfill you). */
export function healShare(state: GameState, dish: Dish, maxHp: number): number {
  return maxHp > 0 ? Math.min(100, Math.round((dishHealFor(state, dish) / maxHp) * 100)) : 0;
}

/** The healing dishes in the bag, best first. */
export function heldFood(state: GameState): Dish[] {
  const owned = state.lifeSkills?.dishes ?? {};
  return DISHES.filter((d) => (owned[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => dishHeal(b) - dishHeal(a));
}

/** The dish eaten first: the one you chose while the bag holds it, else the best healer you hold. */
export function firstFood(state: GameState): Dish | undefined {
  const list = heldFood(state);
  return list.find((d) => d.id === state.lifeSkills?.provisionDishId) ?? list[0];
}

/** Whether the food is left to itself (no dish chosen, or the chosen one eaten up): best first. */
export function foodIsAuto(state: GameState): boolean {
  const chosen = state.lifeSkills?.provisionDishId;
  return !chosen || (state.lifeSkills?.dishes?.[chosen] ?? 0) <= 0;
}
