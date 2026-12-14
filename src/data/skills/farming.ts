// Farming (planting): the Spirit Garden's crops and the Farming skill that grows from harvests.
// One crop per realm tier. The three founding crops (grass, lotus, orchid) are open from Lv.1,
// because early breakthroughs and old saves depend on them; every later tier
// (Lv.7 … Lv.91) unlocks a new seed. Garden rules (quality, soil) live in ../garden.ts.

import type { CropDef, CropKey, GameState } from "../../types/game";
import { getTool, toolSpeedOf } from "./tools";
import { autoCraftXp } from "./recipes";
import { levelForXp } from "./xp";

const MIN = 60000;
const HOUR = 60 * MIN;
// Grow times (playtest, Nov 2026): crops were seconds to minutes, so the garden never asked the
// player to come back. They now run from 10 minutes (Spirit Grass) to 16 hours (Chaos Lotus), so
// late crops stay overnight crops even after every speed-up (Gemini design review C1): a garden
// is something you plant before you leave. Crops from Ash-Ember Pepper on yield more (garden.ts). Harvests give more herbs per plot to match
// (CROP_GRADES in ../garden.ts), and harvest XP follows the grow time, so XP per hour is unchanged.

export const CROP_DEFS: Record<CropKey, CropDef> = {
  grass: {
    name: "Spirit Grass", tier: 0, reqLevel: 1, time: 10 * MIN, cost: 5, glyph: "草", color: "#4ad19e",
    desc: "Hardy Qi-bearing grass, the base of nearly every pill.",
    affinity: "Neutral", uses: "Pills, porridge, gifts",
  },
  lotus: {
    name: "Jade Lotus", tier: 0, reqLevel: 1, time: 18 * MIN, cost: 14, glyph: "蓮", color: "#5edbb1",
    desc: "A pure jade-white lotus for breakthrough elixirs. Each harvested plot: +2 Immortal.",
    affinity: "Immortal", uses: "Breakthrough elixirs, incense, broths, gifts",
  },
  orchid: {
    name: "Blood Orchid", tier: 0, reqLevel: 1, time: 25 * MIN, cost: 16, glyph: "蘭", color: "#cf364b",
    desc: "A crimson bloom for demonic pills and lotus incense. Each harvested plot: +2 Demon.",
    affinity: "Heavenly Demon", uses: "Demonic pills, incense, fury pills, gifts",
  },
  ginseng: {
    name: "Golden Dragon Ginseng", tier: 1, reqLevel: 7, time: 40 * MIN, cost: 24, glyph: "蔘", color: "#d1a23f",
    desc: "A gold-skinned root coiled like a sleeping dragon. Vanguards chew it raw before a fight.",
    affinity: "Neutral", uses: "Vigour pills, broths, a gift for warriors",
  },
  dewflower: {
    name: "Moonlight Dewflower", tier: 2, reqLevel: 14, time: 1 * HOUR, cost: 36, glyph: "曇", color: "#c9d6f0",
    desc: "Opens only under the moon and closes at dawn around a single drop of night dew.",
    affinity: "Neutral", uses: "Mist cakes, teas, a gift for gentle hearts",
  },
  flameberry: {
    name: "Phoenix Flameberry", tier: 3, reqLevel: 21, time: 90 * MIN, cost: 55, glyph: "莓", color: "#d8442c",
    desc: "A crimson berry that bursts hot on the tongue. Proud beauties pretend not to want one.",
    affinity: "Neutral", uses: "Fury pills, glazed ribs, a gift for fiery hearts",
  },
  goldmillet: {
    name: "Golden Spirit Millet", tier: 4, reqLevel: 28, time: 2 * HOUR, cost: 80, glyph: "粟", color: "#d9b24a",
    desc: "Heavy golden grain that has fed sects through sieges. Every grain holds a spark of Qi.",
    affinity: "Neutral", uses: "Congee, millet cakes, hunters' rations",
  },
  frostplum: {
    name: "Frostveil Ice Plum", tier: 5, reqLevel: 35, time: 150 * MIN, cost: 110, glyph: "梅", color: "#a9c8de",
    desc: "Plums that ripen under snow, sour and cold enough to steady a shaking sword hand.",
    affinity: "Neutral", uses: "Bastion pills, steppe stew",
  },
  ashpepper: {
    name: "Ash-Ember Pepper", tier: 6, reqLevel: 42, time: 3 * HOUR, cost: 150, glyph: "椒", color: "#b5432a",
    desc: "A pepper grown in battlefield ash. One bite and the blood runs hot for an hour.",
    affinity: "Neutral", uses: "Treasure-hound pills, jerky, hotpot",
  },
  wyrmfruit: {
    name: "Wyrm-Scale Dragonfruit", tier: 7, reqLevel: 49, time: 4 * HOUR, cost: 200, glyph: "鱗", color: "#c2305a",
    desc: "Scaled like a wyrm and sweet as a summer night. It thrives in heat that kills lesser vines.",
    affinity: "Neutral", uses: "Ember-heart roast, war pills",
  },
  nightlotus: {
    name: "Velvet Night Lotus", tier: 8, reqLevel: 56, time: 5 * HOUR, cost: 260, glyph: "夜", color: "#6a3a82",
    desc: "A black lotus of the Velvet Abyss that opens only in the dark. Its scent loosens tongues and sashes.",
    affinity: "Heavenly Demon", uses: "Dream pills, lantern congee",
  },
  thundershoot: {
    name: "Thunder-Shoot Bamboo", tier: 9, reqLevel: 63, time: 6 * HOUR, cost: 340, glyph: "筍", color: "#6e8a3c",
    desc: "Bamboo shoots that spring up after storms, still crackling with stray lightning.",
    affinity: "Neutral", uses: "War pills, bamboo rice, haunch roast",
  },
  cloudrice: {
    name: "Cloud-Sea Jade Rice", tier: 10, reqLevel: 70, time: 450 * MIN, cost: 440, glyph: "米", color: "#dfe8dc",
    desc: "Rice grown in paddies of cloud. Each grain is translucent as jade and light as breath.",
    affinity: "Neutral", uses: "Banquets, gathering pills, immortal tarts",
  },
  chrysanthemum: {
    name: "Starfall Chrysanthemum", tier: 11, reqLevel: 77, time: 9 * HOUR, cost: 560, glyph: "菊", color: "#d8c46a",
    desc: "Silver-gold blooms from the Starfall Court's gardens. Their tea washes poison from the meridians.",
    affinity: "Immortal", uses: "Purification pills, star-carp wine, skewers",
  },
  pantao: {
    name: "Peach of Immortality", tier: 12, reqLevel: 84, time: 12 * HOUR, cost: 720, glyph: "蟠", color: "#f0a0a0",
    desc: "A cutting from the Queen Mother's orchard. Here it fruits once a season, not once in three thousand years.",
    affinity: "Immortal", uses: "Longevity pills, Kun soup, immortal tarts",
  },
  chaoslotus: {
    name: "Chaos Green Lotus", tier: 13, reqLevel: 91, time: 16 * HOUR, cost: 950, glyph: "青", color: "#2f8a72",
    desc: "The lotus that bloomed before heaven and earth parted. Its seed pod holds a world not yet written.",
    affinity: "Neutral", uses: "Primordial pills, the last banquet",
  },
};

/** Every crop, in unlock order (garden, seed merchant, Bag). */
export const CROP_ORDER: CropKey[] = (Object.keys(CROP_DEFS) as CropKey[]).sort(
  (a, b) => CROP_DEFS[a].reqLevel - CROP_DEFS[b].reqLevel || CROP_DEFS[a].tier - CROP_DEFS[b].tier
);

export function isCropKey(v: unknown): v is CropKey {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(CROP_DEFS, v);
}

export const FARMING_TUNING = {
  /** Harvest XP = the crafting pace for the crop's grow time at its unlock level × this.
   *  Nine plots grow at once and growing needs no activity slot, so a plot pays a fraction. */
  xpFactor: 0.12,
  /** Better-tended crops teach more. */
  gradeXp: { Common: 1, Fine: 1.15, Superior: 1.3, Perfect: 1.5 } as Record<string, number>,
  /** The Garden Steward's harvests count for this share of the XP. */
  stewardXpShare: 0.5,
  /** Each Farming level above 1: crops grow this much faster (fraction). */
  growSpeedPerLevel: 0.002,
  /** The Farming spirit pet: crops grow this much faster. */
  petGrowSpeed: 0.05,
  /** Old saves (before Farming existed): XP credited per plot already harvested. */
  legacyXpPerHarvest: 20,
};

export const FARMING_PET_ID = "pet_farming";

export function cropUnlocked(key: CropKey, farmingLevel: number): boolean {
  return farmingLevel >= CROP_DEFS[key].reqLevel;
}

/** Farming XP for one harvested plot. */
export function farmingHarvestXp(key: CropKey, grade = "Common", steward = false): number {
  const c = CROP_DEFS[key];
  const base = autoCraftXp(c.time / 1000, c.reqLevel) * FARMING_TUNING.xpFactor;
  const share = steward ? FARMING_TUNING.stewardXpShare : 1;
  return Math.max(1, Math.round(base * (FARMING_TUNING.gradeXp[grade] ?? 1) * share));
}

/** Grow-time reduction from the Farming level and its spirit pet (fraction, 0.1 = 10% faster). */
export function farmingGrowBonus(state: Pick<GameState, "skillXp" | "lifeSkills">): number {
  const lvl = levelForXp(state.skillXp?.farming ?? 0);
  const pet = state.lifeSkills?.pets?.includes(FARMING_PET_ID) ? FARMING_TUNING.petGrowSpeed : 0;
  // An equipped Spirit Hoe: crops grow faster (60% of the tool's speed).
  const hoe = getTool(state.lifeSkills?.equippedTools?.farming);
  return (lvl - 1) * FARMING_TUNING.growSpeedPerLevel + pet + (hoe ? toolSpeedOf(state, hoe) * 0.6 : 0);
}

/** Credited XP for a save from before the Farming skill (past harvests count). */
export function legacyFarmingXp(harvested: number): number {
  return Math.max(0, Math.floor(harvested || 0)) * FARMING_TUNING.legacyXpPerHarvest;
}
