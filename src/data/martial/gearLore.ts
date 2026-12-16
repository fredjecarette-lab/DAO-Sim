// A gear piece's own words for the Bag: the hunting-ground pieces each have a line (gearLineLoreA/B), the rest
// their recipe's description.

import { FORGE_RECIPES } from "../craftingData";
import { GEAR_LINE_LORE_A } from "./gearLineLoreA";
import { GEAR_LINE_LORE_B } from "./gearLineLoreB";

export const GEAR_LINE_LORE: Record<string, string> = { ...GEAR_LINE_LORE_A, ...GEAR_LINE_LORE_B };

export function gearLore(recipeId?: string): string | undefined {
  if (!recipeId) return undefined;
  return GEAR_LINE_LORE[recipeId] ?? FORGE_RECIPES.find((r) => r.id === recipeId)?.desc;
}
