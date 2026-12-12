// A chapter heirloom (data/storyHeirlooms.ts): closing a chapter of the main story leaves a named Immortal piece, made
// on the gear line of your furthest open hunting ground, so it is worth wearing whenever it comes. Once per chapter.
import type { GameState, GearInstance } from "../types/game";
import { STORY_HEIRLOOMS } from "../data/storyHeirlooms";
import { GEAR_LINE_RECIPES } from "../data/martial/gearLines";
import { FORGE_RECIPES, createGearInstance } from "../data/craftingData";
import { ZONES } from "../data/martial/zones";
import { getMartial, zoneUnlocked } from "./martialEngine";

/** The heirloom a finished chapter leaves, or null (no heirloom, or already given). */
export function chapterHeirloom(state: GameState, chapterId: string): GearInstance | null {
  const h = STORY_HEIRLOOMS[chapterId];
  if (!h || (state.storyHeirlooms ?? []).includes(chapterId)) return null;
  const zi = ZONES.reduce((best, _z, i) => (zoneUnlocked(state, i) ? i : best), 0);
  const style = getMartial(state).style;
  const fits = (r: (typeof GEAR_LINE_RECIPES)[number]) => r.slot === h.slot && (r.slot !== "weapon" || !r.style || r.style === style);
  const recipe =
    GEAR_LINE_RECIPES.find((r) => r.line === zi && fits(r)) ??
    FORGE_RECIPES.filter((r) => fits(r) && !r.legendary && !r.dropOnly).sort((a, b) => Math.abs(a.tier - (zi + 1)) - Math.abs(b.tier - (zi + 1)))[0];
  if (!recipe) return null;
  const g = createGearInstance(recipe, "Immortal");
  return { ...g, name: h.name, baseName: recipe.name, masterLore: h.lore };
}

/** Grants it: into the bag, the chapter marked as given. */
export function grantChapterHeirloom(state: GameState, chapterId: string, piece: GearInstance | null): GameState {
  if (!piece || (state.storyHeirlooms ?? []).includes(chapterId)) return state;
  return {
    ...state,
    inventoryGear: [...state.inventoryGear, piece],
    storyHeirlooms: [...(state.storyHeirlooms ?? []), chapterId],
  };
}
