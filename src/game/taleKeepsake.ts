// A piece of her: the fourth chapter of a companion's tale, and a sovereign's court tale once she is sworn, leave
// a named keepsake forged from the story (“Lin Yue’s Jade Hairpin”). It is real gear, a weapon, robe or treasure,
// so you or a companion can wear it. Its tier follows the chapter's gate level (game/taleGates.ts; a court tale,
// its realm's level); Heaven grade from her tale, Immortal from her court. It comes kept (never smelted by
// accident) and once only: GameState.taleKeepsakes records "tale:<id>" and "court:<id>".

import type { Companion, ForgeRecipeDef, GameState, GearInstance, GearRarity } from "../types/game";
import type { CombatStyle } from "../types/martial";
import { createGearInstance } from "../data/craftingData";
import { GEAR_LINE_RECIPES } from "../data/martial/gearLines";
import { ZONES } from "../data/martial/zones";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { REALM_TARGETS } from "../data/gameData";
import { getCompanionBondQuest } from "../data/storyQuests";
import { tierForLevel } from "./combatMath";
import { taleStepGate } from "./taleGates";

export type KeepsakeSource = "tale" | "court";
/** The chapter of her tale that leaves it (1-based). A court tale leaves its own at its last stage (3). */
export const KEEPSAKE_CHAPTER = 4;
export const COURT_KEEPSAKE_STAGE = 3;

interface KeepsakeObject {
  object: string;
  slot: "weapon" | "armor" | "treasure";
  style?: CombatStyle;
}

/** What each companion's tale leaves (slots a companion can wear too: weapon, robe, treasure). */
const TALE_OBJECTS: Record<string, KeepsakeObject> = {
  linyue: { object: "Jade Hairpin", slot: "treasure" },
  waner: { object: "Crimson Moon Dancing Robe", slot: "armor" },
  qingxue: { object: "Frost-Jade Sword", slot: "weapon", style: "blade" },
  shenlian: { object: "Cinnabar Pendant", slot: "treasure" },
  ruoxi: { object: "Sparring Blade", slot: "weapon", style: "blade" },
  qingcheng: { object: "Ledger Brush", slot: "weapon", style: "spellcraft" },
  sutang: { object: "Peach-Blossom Hairpin", slot: "treasure" },
  luchen: { object: "Cloud-Steel Flying Sword", slot: "weapon", style: "flyingsword" },
  hanfeng: { object: "Wine Gourd", slot: "treasure" },
  yunxi: { object: "Mist-Veil Robe", slot: "armor" },
  mingyue: { object: "Star-Silk Robe", slot: "armor" },
  huaqian: { object: "Moonshadow Blade", slot: "weapon", style: "blade" },
  xiewuyou: { object: "Obsidian Fan", slot: "treasure" },
  chilian: { object: "Crimson Lotus Robe", slot: "armor" },
  zhaolinyu: { object: "Golden Vault Key", slot: "treasure" },
  liuqing: { object: "Silk Lantern", slot: "treasure" },
  baizhan: { object: "Gilded Escort Armour", slot: "armor" },
  fengzhi: { object: "Jade Hair-Comb", slot: "treasure" },
  yaoling: { object: "Spirit-Herb Robe", slot: "armor" },
  xiuyin: { object: "Bamboo Flute", slot: "treasure" },
  guwen: { object: "Emerald Cauldron Brush", slot: "weapon", style: "spellcraft" },
  xuanji: { object: "Sanctuary Bell", slot: "treasure" },
  qinshuang: { object: "Thunderblade", slot: "weapon", style: "blade" },
  yingxue: { object: "Winter-Plum Cloak", slot: "armor" },
  yanfeiyan: { object: "Vanguard Armour", slot: "armor" },
  lengshuang: { object: "Snowflake Circlet", slot: "treasure" },
  duguxue: { object: "Tomb Sword", slot: "weapon", style: "blade" },
  yanming: { object: "Furnace-Heart Pendant", slot: "treasure" },
  tieshan: { object: "Iron Mountain Armour", slot: "armor" },
  fengling: { object: "War Robe", slot: "armor" },
  meiying: { object: "Nine-Tails Charm", slot: "treasure" },
  shuyao: { object: "Red Bridal Robe", slot: "armor" },
  yanluo: { object: "Headsman’s Blade", slot: "weapon", style: "blade" },
  yemo: { object: "Velvet Robe", slot: "armor" },
  shenyi: { object: "Nine-Heavens Flying Sword", slot: "weapon", style: "flyingsword" },
  qingmo: { object: "Chronicler’s Brush", slot: "weapon", style: "spellcraft" },
  lingxiao: { object: "Cloud Legion Armour", slot: "armor" },
  moqing: { object: "Star-Silk Blindfold", slot: "treasure" },
  huaqing: { object: "Phoenix Crown", slot: "treasure" },
  xinglan: { object: "Destiny Pendant", slot: "treasure" },
  chiyue: { object: "Sky-Tearing Blade", slot: "weapon", style: "blade" },
};

/** What a sovereign's court tale leaves once she is sworn to you. */
const COURT_OBJECTS: Record<string, KeepsakeObject> = {
  yunxi: { object: "Lotus Pavilion Seal", slot: "treasure" },
  chilian: { object: "Throne-Spring Goblet", slot: "treasure" },
  fengzhi: { object: "Jade Capital Robe", slot: "armor" },
  xuanji: { object: "Sanctuary Robe", slot: "armor" },
  lengshuang: { object: "Frostveil Sword", slot: "weapon", style: "blade" },
  yemo: { object: "Abyss Seal", slot: "treasure" },
  fengling: { object: "Banner Blade", slot: "weapon", style: "blade" },
  huaqing: { object: "Upper Heavens Robe", slot: "armor" },
  xinglan: { object: "Starfall Flying Sword", slot: "weapon", style: "flyingsword" },
  chiyue: { object: "Eclipse Seal", slot: "treasure" },
};

const FALLBACK: Record<KeepsakeSource, KeepsakeObject> = {
  tale: { object: "Keepsake Pendant", slot: "treasure" },
  court: { object: "Court Seal", slot: "treasure" },
};

/** Every keepsake there is, for the art catalogue and the brief (gear/recipe/keepsake_<source>_<companion id>). */
export const KEEPSAKE_OBJECTS: Record<KeepsakeSource, Record<string, KeepsakeObject>> = { tale: TALE_OBJECTS, court: COURT_OBJECTS };

export const keepsakeKey = (source: KeepsakeSource, id: string) => `${source}:${id}`;

export function hasKeepsake(state: Pick<GameState, "taleKeepsakes">, source: KeepsakeSource, id: string): boolean {
  return (state.taleKeepsakes ?? []).includes(keepsakeKey(source, id));
}

export function keepsakeObject(id: string, source: KeepsakeSource): KeepsakeObject {
  return (source === "tale" ? TALE_OBJECTS[id] : COURT_OBJECTS[id]) ?? FALLBACK[source];
}

export const keepsakeRarity = (source: KeepsakeSource): GearRarity => (source === "court" ? "Immortal" : "Heaven");

/** The level the keepsake is made for: the gate of her tale's fourth chapter, or her realm's level. */
export function keepsakeLevel(state: GameState, comp: Companion, source: KeepsakeSource): number {
  if (source === "court") {
    const q = MAIDEN_QUESTLINES.find((x) => x.companionId === comp.id);
    const target = q ? REALM_TARGETS.find((t) => t.id === q.realmId) : undefined;
    return Math.max(1, target?.recommendedLevel ?? target?.recommendedPower ?? 1);
  }
  const step = getCompanionBondQuest(comp, state).steps[KEEPSAKE_CHAPTER - 1];
  return step ? taleStepGate(step).level : 1;
}

/** The hunting-ground line piece the keepsake is forged on (its stats and its picture). */
export function keepsakeRecipe(obj: KeepsakeObject, tier: number): ForgeRecipeDef | undefined {
  const zi = Math.max(0, Math.min(ZONES.length - 1, tier - 1));
  const id = `line_${ZONES[zi].id}_${obj.slot}${obj.slot === "weapon" ? `_${obj.style ?? "blade"}` : ""}`;
  return GEAR_LINE_RECIPES.find((r) => r.id === id);
}

const chapterTitle = (t: string) => t.replace(/^[IVXL]+\.\s*/, "");

/** Her keepsake as a piece of gear (not yet given). Null when no recipe fits. */
export function makeKeepsake(state: GameState, comp: Companion, source: KeepsakeSource, now = Date.now()): GearInstance | null {
  const obj = keepsakeObject(comp.id, source);
  const recipe = keepsakeRecipe(obj, tierForLevel(keepsakeLevel(state, comp, source)));
  if (!recipe) return null;
  const base = createGearInstance(recipe, keepsakeRarity(source));
  const title =
    source === "court"
      ? MAIDEN_QUESTLINES.find((q) => q.companionId === comp.id)?.title
      : getCompanionBondQuest(comp, state).steps[KEEPSAKE_CHAPTER - 1]?.title;
  const lore =
    source === "court"
      ? `Sworn at her court: ${comp.name}’s tale${title ? `, “${chapterTitle(title)}”` : ""}.`
      : `Forged from ${comp.name}’s tale${title ? `, “${chapterTitle(title)}”` : ""}.`;
  return {
    ...base,
    uid: `keepsake_${source}_${comp.id}_${now}`,
    name: `${comp.name}’s ${obj.object}`,
    baseName: recipe.name,
    masterLore: lore,
    locked: true,
    createdAt: now,
  };
}

/** Give the keepsake (once): into the bag, recorded, and a line in the log. */
export function grantKeepsake(state: GameState, companionId: string, source: KeepsakeSource, gear: GearInstance): GameState {
  if (hasKeepsake(state, source, companionId) || state.inventoryGear.some((g) => g.uid === gear.uid)) return state;
  return {
    ...state,
    inventoryGear: [gear, ...state.inventoryGear],
    taleKeepsakes: [...(state.taleKeepsakes ?? []), keepsakeKey(source, companionId)],
    log: [`Day ${state.day}: A keepsake: ${gear.name} (${gear.rarity}).`, ...state.log].slice(0, 30),
  };
}

/** Her tale (or court tale) has reached the chapter that leaves a keepsake. */
export function keepsakeEarned(state: GameState, id: string, source: KeepsakeSource): boolean {
  return source === "tale"
    ? (state.companionQuests?.[id] ?? 0) >= KEEPSAKE_CHAPTER
    : (state.maidenQuests?.[id] ?? 0) >= COURT_KEEPSAKE_STAGE;
}

/**
 * Saves from before keepsakes: tales already past their fourth chapter (and court tales already sworn) get their
 * keepsake once, on load, quietly in the bag with a line in the log.
 */
export function grantMissedKeepsakes(state: GameState, now = Date.now()): GameState {
  let next = state;
  for (const c of state.companions) {
    for (const source of ["tale", "court"] as const) {
      if (source === "court" && !MAIDEN_QUESTLINES.some((q) => q.companionId === c.id)) continue;
      if (!keepsakeEarned(next, c.id, source) || hasKeepsake(next, source, c.id)) continue;
      const g = makeKeepsake(next, c, source, now);
      if (g) next = grantKeepsake(next, c.id, source, g);
    }
  }
  return next;
}
