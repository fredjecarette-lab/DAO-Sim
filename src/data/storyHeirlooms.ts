// Chapter heirlooms: closing a chapter of the main story leaves a named piece of gear, a thing that chapter put in your
// hands (game/storyHeirloom.ts grants it at the tier of your furthest hunting ground, so it is worth wearing whenever it
// comes). The story pays out in the chase for gear as well as in Insight and stones.
import type { EquipSlot } from "../types/game";

export interface StoryHeirloom {
  name: string;
  slot: EquipSlot;
  lore: string;
}

export const STORY_HEIRLOOMS: Record<string, StoryHeirloom> = {
  ch1_ashes_of_cloudpeak: {
    name: "Cloudpeak Ash-Sword",
    slot: "weapon",
    lore: "Dug from the ashes of the hall you founded ten thousand years ago; the blade remembered your hand before you did.",
  },
  ch2_exiled_genius: {
    name: "Tournament-Breaker's Bracers",
    slot: "hands",
    lore: "Worn the day Azure Mist watched the Script's humiliation fail to happen.",
  },
  ch3_lotus_and_lantern: {
    name: "Lantern of the Bleeding Moon",
    slot: "offhand",
    lore: "The assassin's lantern from Crimson Gorge, its flame now burning for the one it was sent to find.",
  },
  ch4_golden_ledger: {
    name: "Ledger-Seal Ring",
    slot: "ring",
    lore: "Bought at a Jade Metropolis auction for a sum the Golden Ledger still cannot balance.",
  },
  ch5_bamboo_and_cauldron: {
    name: "Correction-Scarred Robe",
    slot: "armor",
    lore: "It bears the burn of Heaven's first great Correction, and it held.",
  },
  ch6_frost_crown: {
    name: "Circlet of the Frost Crown",
    slot: "head",
    lore: "A shard of Frostveil's crown, cold enough to keep a clear head through any “destined” duel.",
  },
  ch7_ash_and_iron: {
    name: "War-God's Ash Greaves",
    slot: "legs",
    lore: "From the Ashen Wastes, where legions learned whose march to follow.",
  },
  ch8_velvet_throne: {
    name: "Velvet Abyss Mantle",
    slot: "cape",
    lore: "Taken from the throne room the night Cardinal Yin's coup came to nothing.",
  },
  ch9_upper_tribunal: {
    name: "Tribunal-Breaker's Sash",
    slot: "belt",
    lore: "Woven from the banners of the Upper Tribunal that once read out your sentence.",
  },
  ch10_starfall_oracle: {
    name: "Starfall Oracle's Eye",
    slot: "treasure",
    lore: "A star the Oracle let fall into your palm, showing the life the Scribe erased.",
  },
  ch11_crimson_eclipse: {
    name: "Eclipse-Walker Boots",
    slot: "feet",
    lore: "They crossed the sky Matriarch Chi Yue tore open, and every Echo Heaven sent after them.",
  },
  ch12_pen_of_heaven: {
    name: "Nib of the Pen of Heaven",
    slot: "weapon",
    lore: "The point of the pen that wrote every story, broken off in your hand. It writes now only what you will.",
  },
};
