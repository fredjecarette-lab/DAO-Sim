// Production recipes added in Phase 7: Cooking dishes and Body Tempering sessions.
// (New pills live with PILLS in gameData.ts, new talismans with SCROLL_RECIPES and new gear /
//  tools with the forge in craftingData.ts / tools.ts.)

import type { CropKey, ResourceKey } from "../../types/game";
import type { ConsumableEffect } from "../../types/skills";
import { NODE_TIER_LEVELS, NODE_TIER_XP_PER_SEC } from "./nodes";

// --- Crafting XP rule -------------------------------------------------------------

/** Gathering XP per second at each node tier (from nodes.ts pacing). Crafting pays a bit more
 *  because it also needs materials. */
const GATHER_XP_PER_SEC = NODE_TIER_XP_PER_SEC;
const TIER_LEVELS = NODE_TIER_LEVELS;
export const CRAFT_XP_FACTOR = 1.2;

/** XP for a crafting job of `seconds` that needs `level`: matches gathering pace at that level. */
export function autoCraftXp(seconds: number, level: number): number {
  let i = 0;
  TIER_LEVELS.forEach((lvl, idx) => {
    if (level >= lvl) i = idx;
  });
  return Math.max(5, Math.round(seconds * GATHER_XP_PER_SEC[i] * CRAFT_XP_FACTOR));
}

// --- Cooking ------------------------------------------------------------------------

export interface DishDef {
  id: string;
  name: string;
  glyph: string;
  reqLevel: number;
  /** Time tier: seconds = cookBaseSec + cookPerTierSec × tier. */
  tier: number;
  materials: Partial<Record<ResourceKey, number>>;
  /** Garden herbs from Farming. */
  herbs?: Partial<Record<CropKey, number>>;
  /** Combat healing as a fraction of max health (eaten automatically when set as provisions). */
  heal: number;
  /** Eating from the bag: timed buff (one dish buff at a time). */
  effect?: ConsumableEffect;
  desc: string;
  /** Spirit Stones a merchant pays. */
  sellPrice: number;
}

export const COOK_TUNING = {
  cookBaseSec: 10,
  cookPerTierSec: 6,
  /** Each dish crafted: chance to cook one extra (per Cooking level). */
  extraDishPerLevel: 0.002,
};

const DISH_LIST: DishDef[] = [
  { id: "grilled_minnow", name: "Grilled Spirit Minnow", glyph: "烤", reqLevel: 1, tier: 0, materials: { silver_minnow: 2 }, heal: 0.15, sellPrice: 6, desc: "Crisp minnows on a bamboo skewer. Simple and warming." },
  { id: "dew_porridge", name: "Dew-Grass Porridge", glyph: "粥", reqLevel: 5, tier: 0, materials: { dew_grass: 2, fox_clover: 1 }, heal: 0.12, sellPrice: 7,
    effect: { buff: { effects: { meditationXp: 0.15 }, minutes: 15 } }, desc: "The light breakfast of monks before morning meditation." },
  { id: "cleansing_broth", name: "Cleansing Lotus Broth", glyph: "淨", reqLevel: 8, tier: 0, materials: { dew_grass: 1, silver_minnow: 1, mud_loach: 1 }, heal: 0.12, sellPrice: 9,
    effect: { toxicity: -25, buff: { effects: { detox: 0.5 }, minutes: 60 } }, desc: "A bitter broth that leaches pill poison: −25 toxicity, and it fades faster for an hour." },
  { id: "still_heart_tea", name: "Still-Heart Tea", glyph: "茶", reqLevel: 20, tier: 1, materials: { cloud_mushroom: 1, dew_grass: 1, river_pearl: 1, ravine_lichen: 1 }, heal: 0.1, sellPrice: 16,
    effect: { buff: { effects: { heartWard: 0.12, meditationXp: 0.1 }, minutes: 60 } }, desc: "Drink before a breakthrough: +12% to overcome a Heart Demon for an hour." },
  { id: "roast_game", name: "Roasted Spirit Game", glyph: "炙", reqLevel: 10, tier: 1, materials: { game_meat: 2 }, heal: 0.25, sellPrice: 10,
    effect: { buff: { effects: { powerMult: 0.05, huntAttack: 0.05 }, minutes: 15 } }, desc: "Hearty spit-roast for hunters and duellists." },
  { id: "jade_carp_soup", name: "Jade Carp Soup", glyph: "湯", reqLevel: 15, tier: 1, materials: { jade_carp: 1, dew_grass: 1, mist_mint: 1 }, heal: 0.2, sellPrice: 14,
    effect: { buff: { effects: { gatherSpeed: 0.1 }, minutes: 20 } }, desc: "Clear soup that sharpens hands and eyes." },
  { id: "cloudcap_skewers", name: "Cloudcap Skewers", glyph: "串", reqLevel: 22, tier: 2, materials: { cloud_mushroom: 1, game_meat: 1, thicket_crayfish: 1 }, heal: 0.25, sellPrice: 18,
    effect: { buff: { effects: { skillXp: 0.1 }, minutes: 20 } }, desc: "Cloudcaps and game meat grilled over bamboo coals." },
  { id: "mist_eel_rice", name: "Mist Eel Rice", glyph: "飯", reqLevel: 30, tier: 2, materials: { mist_eel: 1, spirit_ginseng: 1 }, heal: 0.3, sellPrice: 26,
    effect: { buff: { effects: { qiMult: 0.08 }, minutes: 30 } }, desc: "Glazed eel on ginseng rice. Qi flows easier after." },
  { id: "peach_dumplings", name: "Thunder-Peach Dumplings", glyph: "餃", reqLevel: 38, tier: 3, materials: { spirit_peach: 2, dew_grass: 2 }, heal: 0.3, sellPrice: 32,
    effect: { buff: { effects: { craftSpeed: 0.12 }, minutes: 30 } }, desc: "Sweet dumplings that crackle on the tongue." },
  { id: "sturgeon_hotpot", name: "Thunder Sturgeon Hotpot", glyph: "鍋", reqLevel: 45, tier: 3, materials: { thunder_sturgeon: 1, blind_cavefish: 1, wyrm_meat: 1, flame_lily: 1 }, heal: 0.4, sellPrice: 44,
    effect: { buff: { effects: { powerMult: 0.12, huntAttack: 0.12 }, minutes: 30 } }, desc: "A fiery pot for war councils." },
  { id: "frostfin_sashimi", name: "Frostfin Sashimi", glyph: "膾", reqLevel: 55, tier: 4, materials: { frostfin: 1, ice_whitefish: 1, snow_lotus: 1 }, heal: 0.4, sellPrice: 58,
    effect: { buff: { effects: { gatherSpeed: 0.15 }, minutes: 30 } }, desc: "Ice-cold slices laid on snow-lotus petals." },
  { id: "koi_banquet", name: "Dragon-Koi Banquet", glyph: "宴", reqLevel: 65, tier: 4, materials: { dragon_koi: 1, abyss_crab: 1, spirit_peach: 1, snow_lotus: 1 }, heal: 0.5, sellPrice: 80,
    effect: { buff: { effects: { qiMult: 0.15 }, minutes: 30 } }, desc: "A feast fit for a sect master's birthday." },
  { id: "star_ray_broth", name: "Starlit Ray Broth", glyph: "羹", reqLevel: 75, tier: 5, materials: { star_ray: 1, bloodvine: 1, cloud_mushroom: 1, flying_fish: 1 }, heal: 0.55, sellPrice: 105,
    effect: { buff: { effects: { skillXp: 0.2 }, minutes: 30 } }, desc: "A dark broth that tastes like starlight." },
  { id: "void_feast", name: "Void Angler Feast", glyph: "饗", reqLevel: 88, tier: 6, materials: { void_angler: 1, golden_arowana: 1, dao_fruit: 1, wyrm_meat: 1 }, heal: 0.6, sellPrice: 150,
    effect: { buff: { effects: { qiMult: 0.2, powerMult: 0.15, huntAttack: 0.1 }, minutes: 30 } }, desc: "A meal that feeds body, soul and Dao." },
  // --- One or two dishes per realm tier: that tier's fish, game, wild herbs and garden crops,
  //     with hunting-ground spoils for the fire. Many feed the hunt (attack, guard, health, spoils).
  { id: "herb_wrapped_game", name: "Spirit-Grass Wrapped Game", glyph: "裹", reqLevel: 3, tier: 0, materials: { game_meat: 1 }, herbs: { grass: 1 }, heal: 0.18, sellPrice: 8,
    effect: { buff: { effects: { huntAttack: 0.05 }, minutes: 20 } }, desc: "Game bound in spirit grass and baked in the coals. A hunter's first meal of the day." },
  { id: "ginseng_broth", name: "Golden Ginseng Hunter's Broth", glyph: "燉", reqLevel: 9, tier: 1, materials: { game_meat: 1, jade_carp: 1 }, herbs: { ginseng: 1 }, heal: 0.22, sellPrice: 14,
    effect: { buff: { effects: { huntHp: 0.08 }, minutes: 30 } }, desc: "Dragon ginseng simmered with game and carp until the broth turns gold." },
  { id: "dewflower_cakes", name: "Moon-Dewflower Mist Cakes", glyph: "糕", reqLevel: 16, tier: 1, materials: { cloud_mushroom: 1, dew_grass: 2 }, herbs: { dewflower: 1 }, heal: 0.2, sellPrice: 20,
    effect: { buff: { effects: { gatherSpeed: 0.1, doubleDrop: 0.03 }, minutes: 30 } }, desc: "Steamed at night so the dewflowers stay open. Light hands, lucky finds." },
  { id: "flameberry_ribs", name: "Flameberry-Glazed Wyrm Ribs", glyph: "排", reqLevel: 24, tier: 2, materials: { wyrm_meat: 1, spirit_ginseng: 1 }, herbs: { flameberry: 1 }, heal: 0.32, sellPrice: 30,
    effect: { buff: { effects: { huntAttack: 0.1 }, minutes: 30 } }, desc: "Sticky, scorching, glazed twice. Hunters lick their fingers and go looking for a fight." },
  { id: "sturgeon_lotus_rolls", name: "Jade-Lotus Sturgeon Rolls", glyph: "卷", reqLevel: 26, tier: 2, materials: { thunder_sturgeon: 1, lotus_seedpod: 1 }, herbs: { lotus: 1 }, heal: 0.3, sellPrice: 32,
    effect: { buff: { effects: { huntDefense: 0.08, huntHp: 0.05 }, minutes: 30 } }, desc: "Thunder sturgeon rolled in lotus leaves around a frost-lotus heart. It steadies a guard." },
  { id: "millet_congee", name: "Frostfin Golden Millet Congee", glyph: "糜", reqLevel: 29, tier: 3, materials: { marsh_snakehead: 1 }, herbs: { goldmillet: 2 }, heal: 0.35, sellPrice: 38,
    effect: { buff: { effects: { huntHp: 0.12 }, minutes: 45 } }, desc: "Thick golden congee under slices of ice-cold frostfin. It fills a hunter for a night in the caverns." },
  { id: "millet_cakes", name: "Flame-Lily Millet Cakes", glyph: "餅", reqLevel: 32, tier: 3, materials: { flame_lily: 1, glowcap: 1, game_meat: 1 }, herbs: { goldmillet: 1 }, heal: 0.3, sellPrice: 34,
    effect: { buff: { effects: { gatherSpeed: 0.12, craftSpeed: 0.06 }, minutes: 30 } }, desc: "Crisp cakes of golden millet and fire-lily petals. Miners eat them by the dozen." },
  { id: "frostplum_stew", name: "Frost-Plum Wyrm Stew", glyph: "燴", reqLevel: 36, tier: 3, materials: { wyrm_meat: 1, snow_lotus: 1 }, herbs: { frostplum: 1 }, heal: 0.38, sellPrice: 46,
    effect: { buff: { effects: { huntDefense: 0.12 }, minutes: 45 } }, desc: "Sour ice plums cut the fire of wyrm meat. Eat it and blows land softer." },
  { id: "ashpepper_jerky", name: "Ash-Pepper Wyrm Jerky", glyph: "脯", reqLevel: 43, tier: 4, materials: { wyrm_meat: 2, bloodvine: 1 }, herbs: { ashpepper: 1 }, heal: 0.4, sellPrice: 60,
    effect: { buff: { effects: { huntAttack: 0.14, huntSpoils: 0.05 }, minutes: 60 } }, desc: "Wyrm meat cured in battlefield-ash pepper. Chew it on the march and smell treasure on the wind." },
  { id: "ember_heart_roast", name: "Ember-Heart Wyrmfruit Roast", glyph: "燎", reqLevel: 50, tier: 5, materials: { void_angler: 1, wyrm_meat: 1, wyrm_ember_heart: 1 }, herbs: { wyrmfruit: 2 }, heal: 0.45, sellPrice: 80,
    effect: { buff: { effects: { huntHp: 0.16, huntDefense: 0.08 }, minutes: 60 } }, desc: "Roasted slowly over a trench wyrm's ember-heart, which never quite stops burning." },
  { id: "lantern_congee", name: "Lanternfish Night Congee", glyph: "糊", reqLevel: 57, tier: 5, materials: { lanternfish: 1, abyss_shrimp: 1, dreamshade: 1 }, herbs: { nightlotus: 1 }, heal: 0.42, sellPrice: 90,
    effect: { buff: { effects: { skillXp: 0.15, meditationXp: 0.15 }, minutes: 45 } }, desc: "Small lights still glow in the bowl. Eat it in the dark and the mind opens." },
  { id: "abyss_hotpot", name: "Velvet Abyss Hunter's Hotpot", glyph: "鼎", reqLevel: 60, tier: 5, materials: { lanternfish: 1, magma_eel: 1, wyrm_meat: 1 }, herbs: { ashpepper: 1, nightlotus: 1 }, heal: 0.48, sellPrice: 100,
    effect: { buff: { effects: { huntSpoils: 0.12, huntAttack: 0.08 }, minutes: 60 } }, desc: "A black broth that bubbles into faces. Whatever you hunt after it, you bring home more of." },
  { id: "thunder_haunch_roast", name: "Thunder-Haunch Bamboo Roast", glyph: "雷", reqLevel: 63, tier: 6, materials: { thunder_haunch: 2, thunder_moss: 1 }, herbs: { thundershoot: 1 }, heal: 0.5, sellPrice: 115,
    effect: { buff: { effects: { huntAttack: 0.18 }, minutes: 60 } }, desc: "Thunder-beast haunch stuffed with storm bamboo and moss. Every bite crackles." },
  { id: "storm_salmon_rice", name: "Storm-Pine Smoked Salmon Rice", glyph: "燻", reqLevel: 67, tier: 6, materials: { storm_salmon: 1, storm_pine: 1 }, herbs: { thundershoot: 1 }, heal: 0.45, sellPrice: 120,
    effect: { buff: { effects: { gatherSpeed: 0.18, doubleDrop: 0.05 }, minutes: 45 } }, desc: "Salmon smoked over lightning-scarred pine, laid on bamboo-shoot rice. Quick hands for a long day." },
  { id: "cloud_jelly_salad", name: "Cloud-Jelly and Fern Salad", glyph: "涼", reqLevel: 70, tier: 6, materials: { cloud_jelly: 2, cloud_fern: 1, heaven_dew_lily: 1 }, heal: 0.42, sellPrice: 125,
    effect: { buff: { effects: { craftSpeed: 0.18, skillXp: 0.08 }, minutes: 45 } }, desc: "Cold as a mountain morning. Alchemists swear their hands are steadier after." },
  { id: "cloudrice_banquet", name: "Cloud-Rice Hunters' Banquet", glyph: "席", reqLevel: 73, tier: 7, materials: { thunder_haunch: 1, cloud_manta: 1, cloud_fern: 1 }, herbs: { cloudrice: 2 }, heal: 0.55, sellPrice: 150,
    effect: { buff: { effects: { huntHp: 0.2, huntDefense: 0.12 }, minutes: 60 } }, desc: "Laid out on the cloud sea before a great hunt. No one leaves the table hungry or afraid." },
  { id: "star_carp_wine", name: "Star-Carp in Osmanthus Wine", glyph: "醉", reqLevel: 77, tier: 7, materials: { star_carp: 1, moon_osmanthus: 1 }, herbs: { chrysanthemum: 1 }, heal: 0.5, sellPrice: 160,
    effect: { buff: { effects: { qiMult: 0.15, skillXp: 0.15 }, minutes: 45 } }, desc: "Poached in moon-osmanthus wine with a chrysanthemum on top. The Starfall Court's favourite indulgence." },
  { id: "venison_skewers", name: "Constellation Venison Skewers", glyph: "簽", reqLevel: 80, tier: 7, materials: { celestial_venison: 2, star_grass: 1 }, herbs: { chrysanthemum: 1 }, heal: 0.56, sellPrice: 175,
    effect: { buff: { effects: { huntAttack: 0.2, huntSpoils: 0.1 }, minutes: 60 } }, desc: "Star-beast venison dusted with seven-star grass. The skewers point the way to the next kill." },
  { id: "kun_longevity_soup", name: "Kun-Fry Longevity Soup", glyph: "壽", reqLevel: 84, tier: 8, materials: { kun_fry: 1, nine_leaf_grass: 1 }, herbs: { pantao: 1 }, heal: 0.6, sellPrice: 200,
    effect: { buff: { effects: { huntHp: 0.24, huntDefense: 0.15 }, minutes: 60 } }, desc: "A fish that would have become a Peng, an immortal's herb and a peach of longevity. Very hard to kill after." },
  { id: "immortal_tart", name: "Immortal Peach Tart", glyph: "酥", reqLevel: 86, tier: 8, materials: { moon_osmanthus: 1, immortal_matsutake: 1 }, herbs: { pantao: 2, cloudrice: 1 }, heal: 0.48, sellPrice: 210,
    effect: { buff: { effects: { gatherSpeed: 0.2, craftSpeed: 0.2 }, minutes: 45 } }, desc: "Flaky pastry around peaches of immortality. The Queen Mother would not approve of the butter." },
  { id: "ink_koi_sashimi", name: "Ink-Koi Sashimi", glyph: "片", reqLevel: 91, tier: 8, materials: { ink_koi: 1, blank_blossom: 1 }, herbs: { cloudrice: 1 }, heal: 0.55, sellPrice: 240,
    effect: { buff: { effects: { skillXp: 0.25, meditationXp: 0.2 }, minutes: 45 } }, desc: "Slices of living ink on jade rice. Words you never learned settle on the tongue." },
  { id: "unwritten_banquet", name: "Banquet at the Edge of the Script", glyph: "筵", reqLevel: 95, tier: 8, materials: { celestial_venison: 2, ink_koi: 1, script_ash: 1 }, herbs: { chaoslotus: 1 }, heal: 0.62, sellPrice: 300,
    effect: { buff: { effects: { huntAttack: 0.25, huntDefense: 0.15, huntHp: 0.2, huntSpoils: 0.1 }, minutes: 60 } }, desc: "Seasoned with the ash of unfinished pages. Fate has no line written for whoever eats it." },
];

/** All dishes, in unlock order (the original 14 ids are unchanged). */
export const DISHES: DishDef[] = [...DISH_LIST].sort((a, b) => a.reqLevel - b.reqLevel);

export function getDish(id: string | null | undefined): DishDef | undefined {
  return id ? DISHES.find((d) => d.id === id) : undefined;
}

export function dishDurationSec(d: DishDef): number {
  return COOK_TUNING.cookBaseSec + COOK_TUNING.cookPerTierSec * d.tier;
}

export function dishXp(d: DishDef): number {
  return autoCraftXp(dishDurationSec(d), d.reqLevel);
}

// --- Body Tempering ------------------------------------------------------------------

export interface TemperingDef {
  id: string;
  name: string;
  reqLevel: number;
  tier: number;
  materials: Partial<Record<ResourceKey, number>>;
  stones: number;
  desc: string;
}

export const TEMPER_TUNING = {
  baseSec: 30,
  perTierSec: 12,
};

const TEMPERING_LIST: TemperingDef[] = [
  { id: "hide_scrub", name: "Beast-Hide Scrub", reqLevel: 1, tier: 0, materials: { beast_hide: 2, copper_ore: 1 }, stones: 4, desc: "Rough hide and copper filings scour the skin raw. Everyone starts here." },
  { id: "iron_sand_bath", name: "Cold-Iron Sand Bath", reqLevel: 8, tier: 1, materials: { cold_iron: 2, runic_sand: 1 }, stones: 10, desc: "Buried to the neck in freezing cold-iron sand until the bones stop shaking." },
  { id: "core_infusion", name: "Beast Core Infusion", reqLevel: 15, tier: 1, materials: { beast_core: 2, dew_grass: 2 }, stones: 16, desc: "Crushed beast cores and morning dew soaked into the meridians." },
  { id: "resin_steam", name: "Resin Steam Chamber", reqLevel: 25, tier: 2, materials: { pine_resin: 3, spirit_crystal: 1 }, stones: 30, desc: "Pine-amber steam opens every pore; spirit crystal drives the Qi in." },
  { id: "frost_trial", name: "Frost Wolf Ice Trial", reqLevel: 35, tier: 3, materials: { frost_wolf_pelt: 2, frost_lotus: 1 }, stones: 50, desc: "Meditate on the ice wrapped only in a frost wolf pelt." },
  { id: "cinnabar_baptism", name: "Cinnabar Fire Baptism", reqLevel: 45, tier: 3, materials: { cinnabar_ore: 3, flame_lily: 1 }, stones: 80, desc: "Walk through cinnabar flame without flinching." },
  { id: "qilin_marrow", name: "Qilin Horn Marrow Wash", reqLevel: 60, tier: 4, materials: { qilin_horn: 1, heaven_jade: 2 }, stones: 140, desc: "Qilin horn and heaven jade wash the marrow clean of mortal dross." },
  { id: "void_pressure", name: "Void-Pressure Trial", reqLevel: 75, tier: 5, materials: { void_essence: 2, demon_core: 2 }, stones: 240, desc: "Endure the crushing weight of the void while fiend cores burn." },
  // Gathering tiers 8-13: hides and ores of the high realms, bound with hunting-ground spoils.
  { id: "nether_needles", name: "Nether-Silver Needle Rite", reqLevel: 56, tier: 6, materials: { nether_silver: 2, nether_hide: 1, abyssal_silk: 1 },
    stones: 520, desc: "Silver needles threaded with abyssal silk, pressed into every acupoint while the panther hide drinks the pain." },
  { id: "kui_drum_trial", name: "Thunder-Kui Drum Trial", reqLevel: 64, tier: 6, materials: { kui_hide: 2, storm_iron: 2, storm_talon: 1 },
    stones: 700, desc: "Stand inside the war drum while it is beaten. Each boom hammers storm iron into the bone." },
  { id: "skystone_burial", name: "Skystone Burial", reqLevel: 72, tier: 7, materials: { skystone: 3, cloud_ambergris: 1, cloudsea_scale: 1 },
    stones: 950, desc: "Buried under floating stone on the cloud sea, you learn to weigh nothing and bear everything." },
  { id: "astral_horn_steeping", name: "Constellation Horn Steeping", reqLevel: 80, tier: 7, materials: { astral_horn: 2, profound_iron: 2, fallen_star_core: 1 },
    stones: 1300, desc: "Steep in star-horn broth over a profound-iron cauldron until your bones hold a constellation." },
  { id: "dragon_bone_forging", name: "Dragon-Bone Body Forging", reqLevel: 90, tier: 6, materials: { dragon_bone: 2, chaos_ore: 1 }, stones: 400, desc: "Reforge your skeleton on a true dragon's bones." },
  { id: "hundun_rebirth", name: "Hundun Heart Rebirth", reqLevel: 92, tier: 8, materials: { hundun_heart: 1, pixiu_claw: 1, pagoda_relic_shard: 1, script_ash: 1 },
    stones: 1800, desc: "Swallow the faceless beast's heartbeat and let it unmake you, then write yourself back stronger." },
];

/** Tempering sessions in unlock order. */
export const TEMPERING_SESSIONS: TemperingDef[] = [...TEMPERING_LIST].sort((a, b) => a.reqLevel - b.reqLevel);

export function temperingDurationSec(d: TemperingDef): number {
  return TEMPER_TUNING.baseSec + TEMPER_TUNING.perTierSec * d.tier;
}

export function temperingXp(d: TemperingDef): number {
  return autoCraftXp(temperingDurationSec(d), d.reqLevel);
}
