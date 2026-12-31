// What you do side by side with each companion (words in data/tables/friends): one of the game's own minigames with them
// beside you, or a duet on the guqin (components/table/games/DuetGame.tsx).
import type { PastimeKind } from "../data/tables/friends/types";
import type { CraftIngredient, MinigameId, MinigameParams } from "../components/minigames/types";

export const PASTIME: Record<PastimeKind, { glyph: string; name: string; game: MinigameId | "duet" }> = {
  music: { glyph: "琴", name: "Music", game: "duet" },
  brew: { glyph: "丹", name: "Brewing", game: "craft" },
  cook: { glyph: "膳", name: "Cooking", game: "craft" },
  forge: { glyph: "鍛", name: "Smithing", game: "craft" },
  spar: { glyph: "武", name: "Sparring", game: "spar" },
  garden: { glyph: "苗", name: "Gardening", game: "garden" },
  forage: { glyph: "採", name: "Foraging", game: "forage" },
  fish: { glyph: "漁", name: "Fishing", game: "fish" },
  chop: { glyph: "伐", name: "Woodcutting", game: "chop" },
  build: { glyph: "築", name: "Building", game: "build" },
  bow: { glyph: "弓", name: "The hunt", game: "hunt" },
  study: { glyph: "星", name: "Star charts", game: "comprehend" },
  breath: { glyph: "息", name: "Breathing", game: "breath" },
};

const crop = (key: string, name: string): CraftIngredient => ({ id: `crop_${key}`, name, icon: "草", art: { kind: "crop", key } });
const res = (key: string, name: string): CraftIngredient => ({ id: `res_${key}`, name, icon: "材", art: { kind: "resource", key } });
const POTS: Record<"brew" | "cook" | "forge", CraftIngredient[]> = {
  brew: [crop("ginseng", "Ginseng"), crop("nightlotus", "Night Lotus"), crop("flameberry", "Flameberry"), crop("grass", "Spirit Grass"), res("snow_lotus", "Snow Lotus"), { id: "water", name: "Spring Water", icon: "水" }],
  cook: [res("jade_carp", "Jade Carp"), crop("pantao", "Peach"), crop("grass", "Greens"), { id: "rice", name: "Rice", icon: "米" }, { id: "salt", name: "Salt", icon: "鹽" }, { id: "wok", name: "Hot Oil", icon: "油" }],
  forge: [res("cold_iron", "Cold Iron"), res("spirit_crystal", "Spirit Crystal"), { id: "coal", name: "Coal", icon: "炭" }, { id: "blow", name: "Bellows", icon: "風" }, { id: "quench", name: "Quench Water", icon: "淬" }],
};
const FALSE_ONES: CraftIngredient[] = [
  { id: "decoy_ash", name: "Cold Ash", icon: "灰" },
  { id: "decoy_mud", name: "Swamp Mud", icon: "泥" },
];

/** A pastime is easy company: gentler than the same game at work. */
export function pastimeParams(kind: PastimeKind, roll: () => number = Math.random, with_: CraftIngredient[] = []): MinigameParams {
  if (kind !== "brew" && kind !== "cook" && kind !== "forge") return { difficulty: 0.2 };
  const pot = POTS[kind].filter((x) => !with_.some((w) => w.id === x.id));
  // What you brought for it goes in first (game/undertakings.ts), then what always does.
  const sequence: CraftIngredient[] = with_.slice(0, 3);
  while (sequence.length < 4) sequence.push(...pot.splice(Math.floor(roll() * pot.length), 1));
  return { sequence, decoys: [FALSE_ONES[Math.floor(roll() * FALSE_ONES.length)]], difficulty: 0.2, vessel: kind === "cook" ? "the pot" : kind === "forge" ? "the furnace" : undefined };
}

export type PastimeEnd = "splendid" | "fair" | "poor";
export const pastimeEnd = (success: boolean, quality: number): PastimeEnd => (success && quality >= 0.72 ? "splendid" : success ? "fair" : "poor");
