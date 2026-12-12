// Skilling outfits (RuneScape's angler or prospector kit, owner Dec 2026): each of ten crafts has a garb of four pieces,
// found now and then while you work that craft (about one piece per four hours of fitting work). Every piece you own gives
// +1% experience in its craft, and the whole garb another +2%. Owned pieces count at once; nothing to put on.
// Pictures: src/art/gemini/outfits/<skill>_<piece>.webp (docs/gemini-content/OUTFITS_BRIEF.md); a seal stands in.
import type { GameState, IdleSkillId } from "../../types/game";

export type OutfitPiece = "head" | "body" | "sash" | "feet";
export const OUTFIT_PIECES: OutfitPiece[] = ["head", "body", "sash", "feet"];
export const OUTFIT_PIECE_LABEL: Record<OutfitPiece, string> = { head: "Head", body: "Robe", sash: "Sash", feet: "Feet" };

export interface OutfitDef {
  skill: IdleSkillId;
  /** “Mist Angler's Garb”. */
  name: string;
  pieces: Record<OutfitPiece, string>;
  /** One line, in-world. */
  flavour: string;
}

export const OUTFITS: OutfitDef[] = [
  { skill: "mining", name: "Deep-Vein Delver's Garb", flavour: "Worn thin at the knees by a hundred years of tunnels.", pieces: { head: "Lamp Hood", body: "Ore-Dust Jacket", sash: "Pick Sash", feet: "Iron-Toed Boots" } },
  { skill: "logging", name: "Bamboo Hermit's Garb", flavour: "It smells of sap and rain, and the forest lets it pass.", pieces: { head: "Rain Hat", body: "Bark-Cloth Robe", sash: "Rope Belt", feet: "Straw Sandals" } },
  { skill: "foraging", name: "Dew-Gatherer's Garb", flavour: "Herbs lean towards whoever wears it, as if to be picked.", pieces: { head: "Petal Veil", body: "Moss-Green Robe", sash: "Satchel Sash", feet: "Soft Slippers" } },
  { skill: "fishing", name: "Mist Angler's Garb", flavour: "Fish rise to its shadow and do not ask whose it is.", pieces: { head: "Reed Hat", body: "Oilcloth Cape", sash: "Net Sash", feet: "River Sandals" } },
  { skill: "hunting", name: "Moon Stalker's Garb", flavour: "Not a twig breaks under it, not a hare looks up.", pieces: { head: "Fur Hood", body: "Hide Coat", sash: "Snare Belt", feet: "Silent Boots" } },
  { skill: "farming", name: "Terrace Keeper's Garb", flavour: "Faded by the sun of a thousand harvests on Cloudpeak's terraces.", pieces: { head: "Sun Hat", body: "Linen Robe", sash: "Seed Pouch", feet: "Mud Clogs" } },
  { skill: "alchemy", name: "Cauldron Sage's Garb", flavour: "Singed at every hem, and still it smells faintly of cinnabar.", pieces: { head: "Smoke Cowl", body: "Cinnabar Robe", sash: "Vial Sash", feet: "Ash-Proof Shoes" } },
  { skill: "forging", name: "Starfire Smith's Garb", flavour: "Sparks slide off it like rain off lotus leaves.", pieces: { head: "Soot Headband", body: "Leather Apron", sash: "Tongs Belt", feet: "Ember Boots" } },
  { skill: "scribing", name: "Ink Hermit's Garb", flavour: "Every fold holds a stray character that never quite dried.", pieces: { head: "Scholar's Cap", body: "Ink-Stained Robe", sash: "Brush Sash", feet: "Paper Slippers" } },
  { skill: "cooking", name: "Palace Cook's Garb", flavour: "Steam has bleached it white; no stain has ever stayed.", pieces: { head: "Cook's Cap", body: "Steam-Proof Robe", sash: "Ladle Sash", feet: "Kitchen Clogs" } },
];

export const OUTFIT_BY_SKILL = new Map(OUTFITS.map((o) => [o.skill, o]));
export const OUTFIT_PIECE_XP = 0.01;
export const OUTFIT_SET_XP = 0.02;
/** Chance per second of the craft's work that a missing piece turns up: about one per twenty hours of fitting work
 *  (one per four hours found 38 of the 40 pieces in five days, as every station works around the clock: week review,
 *  Dec 2026; now spread over about three weeks). Outgrown work finds less, by the same share as its experience
 *  (skillsEngine.rollOutfit). */
export const OUTFIT_CHANCE_PER_SECOND = 1 / 72000;

/** The pieces of a craft's garb you own. */
export const outfitOwned = (state: GameState, skill: IdleSkillId): OutfitPiece[] =>
  (state.lifeSkills?.outfits?.[skill] ?? []) as OutfitPiece[];

/** The experience bonus from a craft's garb (0 to 6%). */
export function outfitXpBonus(state: GameState, skill: IdleSkillId): number {
  if (!OUTFIT_BY_SKILL.has(skill)) return 0;
  const n = outfitOwned(state, skill).length;
  return n * OUTFIT_PIECE_XP + (n >= OUTFIT_PIECES.length ? OUTFIT_SET_XP : 0);
}

/** Art id for a piece (artFor("outfits", id)). */
export const outfitArtId = (skill: IdleSkillId, piece: OutfitPiece) => `${skill}_${piece}`;
