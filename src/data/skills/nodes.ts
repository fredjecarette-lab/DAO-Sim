// Gathering locations: 14 per skill, one tier per major realm and hunting ground.
// Tiers unlock at Lv.1 / 7 / 14 / 21 / 28 / 35 / 42 / 49 / 56 / 63 / 70 / 77 / 84 / 91 and need the
// matching realm (tier n = realm n), so each realm opens a new vein, grove, meadow, water and hunt.
// durationMs = seconds per action, xp = skill XP per action.
// primaryDrop always drops; bonusDrop and extraDrops roll their chance each action;
// rareChance rolls the skill's rare treasure (RARE_FIND below).
// The original 40 locations keep their ids (tiers 0-7) so old saves keep running.

import type { GatheringNodeDef, GatheringSkillId, ResourceKey } from "../../types/game";
import { EARLY_SPOT_LEVELS, HIDDEN_SPOT_LEVELS, REGION_GATHERING, SECOND_SPOT_LEVELS, THIRD_SPOT_LEVELS, type SecondMaterial } from "./secondSpots";

/** Standard pacing per tier (index 0 = first location). Tweak a single node below to override. */
export const NODE_TIER_LEVELS = [1, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91];
/**
 * Each gathering action takes GATHER_PACE times as long as the first tuning and gives as much more XP and rare-find
 * chance per action, so XP, Mastery, pets and rare finds per hour are unchanged (the curve to 99 holds) while the
 * materials per hour fall to 1/GATHER_PACE (playtest: about 7× more than the crafts could use). Tools, level and
 * Mastery still speed actions up in the same proportion. Each action also shows more strokes before it yields.
 */
export const GATHER_PACE = 2.5;
const DUR = [3000, 3400, 3800, 4200, 4600, 5000, 5400, 5800, 6200, 6600, 7000, 7400, 7800, 8200].map((ms) => Math.round(ms * GATHER_PACE));
const XP = [6, 10, 14, 19, 25, 32, 39, 48, 58, 69, 80, 93, 107, 122].map((x) => Math.round(x * GATHER_PACE));
/** Realm needed per tier (index into REALMS): tier n opens with realm n, like hunting ground n. */
const REALM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
const RARE = [0.0002, 0.00021, 0.00022, 0.00024, 0.00025, 0.00026, 0.00028, 0.00029, 0.0003, 0.00031, 0.00033, 0.00034, 0.00035, 0.00036].map((r) => r * GATHER_PACE);

/** Skill XP per second of gathering at each tier (crafting XP follows this pace, see recipes.ts). */
export const NODE_TIER_XP_PER_SEC: number[] = XP.map((x, i) => x / (DUR[i] / 1000));

/** The rare treasure each gathering skill can find. */
export const RARE_FIND: Record<GatheringSkillId, { key: ResourceKey }> = {
  mining: { key: "earth_marrow" },
  logging: { key: "heartwood_seed" },
  foraging: { key: "ancient_lingzhi" },
  fishing: { key: "turtle_shell" },
  hunting: { key: "beast_egg" },
};

function node(
  skill: GatheringSkillId,
  tier: number,
  id: string,
  name: string,
  primary: [ResourceKey, number, number],
  desc: string,
  more: Partial<GatheringNodeDef> = {}
): GatheringNodeDef {
  return {
    id,
    skill,
    name,
    reqLevel: NODE_TIER_LEVELS[tier],
    reqRealm: REALM[tier] || undefined,
    durationMs: DUR[tier],
    xp: XP[tier],
    primaryDrop: { key: primary[0], min: primary[1], max: primary[2] },
    rareChance: RARE[tier],
    desc,
    ...more,
  };
}

const b = (key: ResourceKey, chance: number, min = 1, max = 1) => ({ key, chance, min, max });

/** The main spot of each craft in each region (one per tier). */
const MAIN_NODES: GatheringNodeDef[] = [
  // ---------------------------------------------------------------- Mining
  node("mining", 0, "mine_copper", "Spirit Copper Seam", ["copper_ore", 1, 2], "A shallow cliffside seam of Spirit Copper, flecked with quartz.", {
    bonusDrop: b("spirit_quartz", 0.2),
  }),
  node("mining", 1, "mine_iron", "Frost-Mist Cold Iron Vein", ["cold_iron", 1, 2], "A seam so cold the pick sticks to it. Cold Iron and runic sand.", {
    bonusDrop: b("runic_sand", 0.25),
  }),
  node("mining", 2, "mine_spirit_stone", "Spirit-Stone Vein", ["spirit_crystal", 1, 1], "A living vein of raw Spirit Stones. Pays the sect directly.", {
    extraDrops: [{ kind: "stones", min: 1, max: 2, chance: 0.5 }],
  }),
  node("mining", 3, "mine_starsteel", "Astral Starsteel Crater", ["starsteel", 1, 2], "A crater where a star fell, still bathed in midnight Qi.", {
    bonusDrop: b("spirit_crystal", 0.15),
  }),
  node("mining", 4, "mine_cinnabar", "Cinnabar Deep", ["cinnabar_ore", 1, 2], "Red tunnels where the earth-fire runs close to the stone.", {
    bonusDrop: b("runic_sand", 0.4, 1, 2),
  }),
  node("mining", 5, "mine_heaven_jade", "Nine-Heavens Dragon Vein", ["heaven_jade", 1, 2], "An ancestral dragon vein whose pressure crushes the unready.", {
    bonusDrop: b("spirit_crystal", 0.3),
  }),
  node("mining", 6, "mine_void", "Void Crystal Rift", ["void_essence", 1, 2], "A crack in the mountain that opens onto nothing.", {
    bonusDrop: b("heaven_jade", 0.15),
  }),
  node("mining", 7, "mine_chaos", "Primordial Chaos Lode", ["chaos_ore", 1, 1], "Ore from before heaven and earth parted.", {
    bonusDrop: b("void_essence", 0.25),
  }),
  node("mining", 8, "mine_nether_silver", "Velvet Abyss Silver Seam", ["nether_silver", 1, 2], "Black tunnels under the Velvet Abyss where silver grows like frost on the dark.", {
    bonusDrop: b("void_essence", 0.25),
  }),
  node("mining", 9, "mine_storm_iron", "Thunderhead Storm-Iron Crag", ["storm_iron", 1, 2], "A crag the thunder rocs strike every night. The iron remembers each bolt.", {
    bonusDrop: b("spirit_crystal", 0.3),
  }),
  node("mining", 10, "mine_skystone", "Cloud-Sea Skystone Reef", ["skystone", 1, 2], "Floating reefs of pale stone adrift on the sea of clouds. Mind the drop.", {
    bonusDrop: b("heaven_jade", 0.25),
  }),
  node("mining", 11, "mine_astral_gold", "Starfall Meteor Field", ["astral_gold", 1, 1], "Craters of the Starfall Court's fallen stars, veined with cold gold.", {
    bonusDrop: b("starsteel", 0.35, 1, 2),
  }),
  node("mining", 12, "mine_profound_iron", "Nine-Heavens Profound Vein", ["profound_iron", 1, 1], "The black iron vein that once anchored the Nine-Heavens pagoda to the earth.", {
    bonusDrop: b("chaos_ore", 0.2),
    extraDrops: [{ kind: "stones", min: 2, max: 5, chance: 0.4 }],
  }),
  node("mining", 13, "mine_origin_stone", "Unwritten Origin Quarry", ["origin_stone", 1, 1], "Where the Heavenly Script stops, the world is still raw stone waiting for a word.", {
    bonusDrop: b("chaos_ore", 0.3),
  }),

  // ---------------------------------------------------------------- Woodcutting
  node("logging", 0, "log_bamboo", "Cloudpeak Bamboo Grove", ["spirit_bamboo", 1, 2], "Cloudpeak's own bamboo, for scroll rods and light gear.", {
    bonusDrop: b("spirit_ink", 0.15),
  }),
  node("logging", 1, "log_ironwood", "Black Ironwood Ridge", ["ironwood", 1, 2], "Dark-barked trees harder than mortal bronze.", {
    bonusDrop: b("spirit_quartz", 0.15),
  }),
  node("logging", 2, "log_pine", "Resin-Pine Slope", ["pine_resin", 1, 2], "Old pines weeping golden amber down their bark.", {
    bonusDrop: b("ironwood", 0.25),
  }),
  node("logging", 3, "log_thunderwood", "Thunder-Peach Sanctuary", ["thunder_wood", 1, 2], "Sacred peach trees scarred by tribulation lightning.", {
    bonusDrop: b("spirit_peach", 0.25),
  }),
  node("logging", 4, "log_willow", "Ghost Willow Marsh", ["ghost_willow", 1, 2], "Pale willows that sway with no wind.", {
    bonusDrop: b("pine_resin", 0.3),
  }),
  node("logging", 5, "log_immortal", "Immortal Mulberry Canopy", ["immortal_wood", 1, 2], "Golden-veined boughs humming with a thousand years of life.", {
    bonusDrop: b("spirit_peach", 0.2),
  }),
  node("logging", 6, "log_wutong", "Phoenix Wutong Grove", ["wutong_wood", 1, 2], "Red-leaved trees where phoenixes once nested.", {
    bonusDrop: b("phoenix_feather", 0.06),
  }),
  node("logging", 7, "log_world_tree", "World-Tree Sapling", ["world_tree_bark", 1, 1], "A sapling of the tree that holds up heaven.", {
    bonusDrop: b("immortal_wood", 0.25),
  }),
  node("logging", 8, "log_nether_cypress", "Velvet Abyss Cypress Hollow", ["nether_cypress", 1, 2], "Cypresses that grow downward toward a sky that is not there.", {
    bonusDrop: b("ghost_willow", 0.3),
  }),
  node("logging", 9, "log_storm_pine", "Roc-Peak Storm Pines", ["storm_pine", 1, 2], "Pines that lean into the gale, their heartwood ringed with lightning.", {
    bonusDrop: b("thunder_wood", 0.3),
  }),
  node("logging", 10, "log_cloudwood", "Floating Cloudwood Isles", ["cloudwood", 1, 2], "Groves rooted in drifting cloud. The timber weighs less than its shadow.", {
    bonusDrop: b("immortal_wood", 0.25),
  }),
  node("logging", 11, "log_osmanthus", "Moon-Osmanthus Terrace", ["moon_osmanthus", 1, 2], "Osmanthus trees the Starfall Court planted to scent the moon.", {
    bonusDrop: b("spirit_peach", 0.3),
  }),
  node("logging", 12, "log_fusang", "Fusang Sun-Tree Grove", ["fusang_wood", 1, 1], "The tree where the ten suns once rested. Its bark is warm at midnight.", {
    bonusDrop: b("phoenix_feather", 0.08),
  }),
  node("logging", 13, "log_jianmu", "Jianmu Heaven-Ladder", ["jianmu_wood", 1, 1], "The ladder-tree gods climbed between worlds. Its top is still unwritten.", {
    bonusDrop: b("world_tree_bark", 0.3),
  }),

  // ---------------------------------------------------------------- Herb Foraging
  node("foraging", 0, "forage_meadow", "Misty Meadow", ["dew_grass", 1, 2], "Dewy slopes below the sect. Wild Spirit Grass seeds blow in.", {
    extraDrops: [{ kind: "seed", key: "grass", min: 1, max: 1, chance: 0.1 }],
  }),
  node("foraging", 1, "forage_mushroom", "Bamboo Shade Hollow", ["cloud_mushroom", 1, 2], "Damp hollows where cloudcaps grow.", {
    bonusDrop: b("dew_grass", 0.3),
    extraDrops: [{ kind: "seed", key: "ginseng", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 2, "forage_ginseng", "Cliffside Ginseng Ledge", ["spirit_ginseng", 1, 1], "Narrow ledges where the ginseng hides from greedy hands.", {
    extraDrops: [
      { kind: "seed", key: "lotus", min: 1, max: 1, chance: 0.06 },
      { kind: "seed", key: "dewflower", min: 1, max: 1, chance: 0.05 },
    ],
  }),
  node("foraging", 3, "forage_frost_lotus", "Frost Lotus Marsh", ["frost_lotus", 1, 2], "A frozen marsh under a cold moon.", {
    bonusDrop: b("cloud_mushroom", 0.25),
    extraDrops: [{ kind: "seed", key: "flameberry", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 4, "forage_flame_lily", "Flame Lily Crater", ["flame_lily", 1, 2], "Fire lilies bloom on the rim of a dormant volcano.", {
    extraDrops: [
      { kind: "seed", key: "orchid", min: 1, max: 1, chance: 0.08 },
      { kind: "seed", key: "goldmillet", min: 1, max: 1, chance: 0.05 },
    ],
  }),
  node("foraging", 5, "forage_snow_lotus", "Snow Lotus Peak", ["snow_lotus", 1, 1], "Above the cloud sea, where few cultivators dare to climb.", {
    bonusDrop: b("spirit_ginseng", 0.2),
    extraDrops: [{ kind: "seed", key: "frostplum", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 6, "forage_bloodvine", "Nether Bloodvine Gorge", ["bloodvine", 1, 2], "Red vines creep over an old battlefield, fat on its blood-Qi.", {
    bonusDrop: b("flame_lily", 0.2),
    extraDrops: [{ kind: "seed", key: "ashpepper", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 7, "forage_dao_fruit", "Dao Fruit Grove", ["dao_fruit", 1, 1], "A hidden grove where the Dao itself bears fruit.", {
    bonusDrop: b("snow_lotus", 0.25),
    extraDrops: [{ kind: "seed", key: "wyrmfruit", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 8, "forage_dreamshade", "Velvet Dreamshade Hollow", ["dreamshade", 1, 2], "Violet leaves that show each forager a different garden.", {
    bonusDrop: b("bloodvine", 0.25),
    extraDrops: [{ kind: "seed", key: "nightlotus", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 9, "forage_thunder_moss", "Roc-Nest Thunder Moss", ["thunder_moss", 1, 2], "Moss that grows only where lightning has struck twice.", {
    bonusDrop: b("flame_lily", 0.25),
    extraDrops: [{ kind: "seed", key: "thundershoot", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 10, "forage_cloud_fern", "Cloud-Sea Fern Banks", ["cloud_fern", 1, 2], "Ferns that root in cloud and drink the dew of heaven.", {
    bonusDrop: b("snow_lotus", 0.2),
    extraDrops: [{ kind: "seed", key: "cloudrice", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 11, "forage_star_grass", "Seven-Star Meadow", ["star_grass", 1, 2], "Each blade bears seven pale stars at its tip. They fall if you breathe wrong.", {
    bonusDrop: b("spirit_ginseng", 0.3),
    extraDrops: [{ kind: "seed", key: "chrysanthemum", min: 1, max: 1, chance: 0.05 }],
  }),
  node("foraging", 12, "forage_nine_leaf", "Ruined Immortal Herb Garden", ["nine_leaf_grass", 1, 1], "The overgrown garden of a vanished immortal, guarded by nothing but time.", {
    bonusDrop: b("dao_fruit", 0.08),
    extraDrops: [{ kind: "seed", key: "pantao", min: 1, max: 1, chance: 0.04 }],
  }),
  node("foraging", 13, "forage_blank_blossom", "Unwritten Blossom Field", ["blank_blossom", 1, 1], "Flowers with no colour yet. They wait for someone to decide what they are.", {
    bonusDrop: b("nine_leaf_grass", 0.2),
    extraDrops: [{ kind: "seed", key: "chaoslotus", min: 1, max: 1, chance: 0.03 }],
  }),

  // ---------------------------------------------------------------- Spirit Fishing
  node("fishing", 0, "fish_brook", "Clearbrook Shallows", ["silver_minnow", 1, 2], "A cold stream full of darting spirit minnows.", {
    bonusDrop: b("river_pearl", 0.04),
  }),
  node("fishing", 1, "fish_carp_pond", "Jade Carp Pond", ["jade_carp", 1, 1], "The old sect pond, green with lotus leaves.", {
    bonusDrop: b("river_pearl", 0.08),
  }),
  node("fishing", 2, "fish_mist_lake", "Mist Lake", ["mist_eel", 1, 1], "A lake that can only be found at dawn.", {
    bonusDrop: b("jade_shell", 0.1),
  }),
  node("fishing", 3, "fish_thunder_river", "Thunder River Rapids", ["thunder_sturgeon", 1, 1], "Rapids that crackle with stray lightning.", {
    bonusDrop: b("river_pearl", 0.15),
  }),
  node("fishing", 4, "fish_frost_abyss", "Frost Abyss Lake", ["frostfin", 1, 2], "A bottomless lake under ice that never thaws.", {
    bonusDrop: b("jade_shell", 0.18),
  }),
  node("fishing", 5, "fish_dragon_gate", "Dragon-Gate Falls", ["dragon_koi", 1, 1], "Koi leap the falls here, hoping to become dragons.", {
    bonusDrop: b("dragon_scale", 0.06),
  }),
  node("fishing", 6, "fish_starlit_sea", "Starlit Sea", ["star_ray", 1, 1], "A sea that reflects a sky no one has ever seen.", {
    bonusDrop: b("moon_pearl", 0.08),
  }),
  node("fishing", 7, "fish_void_tide", "Void Tide", ["void_angler", 1, 1], "Waves of nothing lap at a shore of glass.", {
    bonusDrop: b("moon_pearl", 0.15),
  }),
  node("fishing", 8, "fish_abyss_pool", "Abyss Lantern Pool", ["lanternfish", 1, 2], "A black pool where small lights rise to meet your line.", {
    bonusDrop: b("moon_pearl", 0.1),
  }),
  node("fishing", 9, "fish_storm_falls", "Storm-Leap Falls", ["storm_salmon", 1, 1], "Salmon leap the falls through lightning and come down shining.", {
    bonusDrop: b("river_pearl", 0.35),
  }),
  node("fishing", 10, "fish_cloud_sea", "Cloud-Sea Shallows", ["cloud_jelly", 1, 2], "Jellyfish drift through the cloud sea like lanterns no one lit.", {
    bonusDrop: b("moon_pearl", 0.15),
  }),
  node("fishing", 11, "fish_heaven_river", "Heavenly River Ford", ["star_carp", 1, 1], "The river of stars runs shallow here. The carp swim in constellations.", {
    bonusDrop: b("moon_pearl", 0.2),
  }),
  node("fishing", 12, "fish_north_dark", "Pool of the Northern Dark", ["kun_fry", 1, 1], "Kun fry circle in the deep. One day they will rise as Peng and cover the sky.", {
    bonusDrop: b("dragon_scale", 0.2),
  }),
  node("fishing", 13, "fish_ink_shore", "Shore of Spilled Ink", ["ink_koi", 1, 1], "Koi of living ink swim out of half-written pages into the dark.", {
    bonusDrop: b("spirit_ink", 0.5, 1, 2),
  }),

  // ---------------------------------------------------------------- Beast Hunting
  node("hunting", 0, "hunt_fox", "Misty Valley Spirit Beasts", ["beast_hide", 1, 2], "Track mist-foxes and spirit stags through the valley fog.", {
    bonusDrop: b("spirit_ink", 0.3),
    extraDrops: [{ key: "game_meat", min: 1, max: 1, chance: 0.6 }],
  }),
  node("hunting", 1, "hunt_boar", "Iron-Back Beast Ravine", ["beast_core", 1, 1], "Iron-backed boars that charge through shields. Cores inside.", {
    bonusDrop: b("beast_hide", 0.4),
    extraDrops: [{ key: "game_meat", min: 1, max: 2, chance: 0.7 }],
  }),
  node("hunting", 2, "hunt_wolf", "Frost Wolf Steppe", ["frost_wolf_pelt", 1, 1], "Frost wolves hunt the white steppe in silent packs.", {
    bonusDrop: b("beast_core", 0.25),
    extraDrops: [{ key: "game_meat", min: 1, max: 1, chance: 0.5 }],
  }),
  node("hunting", 3, "hunt_wyrm", "Crimson Wyrm Gorge", ["dragon_scale", 1, 1], "Lesser flame wyrms coil in the gorge vents. Mind the breath.", {
    bonusDrop: b("demon_core", 0.2),
    extraDrops: [{ key: "wyrm_meat", min: 1, max: 1, chance: 0.5 }],
  }),
  node("hunting", 4, "hunt_roc", "Thunder Roc Cliffs", ["roc_feather", 1, 1], "Thunder rocs nest on cliffs that ring with every storm.", {
    bonusDrop: b("beast_core", 0.4),
    extraDrops: [{ key: "wyrm_meat", min: 1, max: 1, chance: 0.4 }],
  }),
  node("hunting", 5, "hunt_qilin", "Qilin Highlands", ["qilin_horn", 1, 1], "Qilin graze the high plateau and fight only the unworthy.", {
    bonusDrop: b("dragon_scale", 0.2),
    extraDrops: [{ key: "wyrm_meat", min: 1, max: 1, chance: 0.3 }],
  }),
  node("hunting", 6, "hunt_void", "Abyssal Rift Outskirts", ["demon_core", 1, 2], "Void-touched fiends slip through the rift edge to feed.", {
    bonusDrop: b("void_essence", 0.3),
  }),
  node("hunting", 7, "hunt_dragon", "Ancient Dragon Graveyard", ["dragon_bone", 1, 1], "Bones of true dragons, guarded by their restless kin.", {
    bonusDrop: b("dragon_scale", 0.4),
    extraDrops: [{ key: "demon_core", min: 1, max: 1, chance: 0.3 }],
  }),
  node("hunting", 8, "hunt_nether_panther", "Abyss Panther Warrens", ["nether_hide", 1, 1], "Shadow panthers stalk the silk-hung tunnels below the Velvet Abyss.", {
    bonusDrop: b("demon_core", 0.3),
    extraDrops: [{ key: "wyrm_meat", min: 1, max: 1, chance: 0.4 }],
  }),
  node("hunting", 9, "hunt_kui", "Thunder Kui Plateau", ["kui_hide", 1, 1], "The one-legged Kui stamps and thunder answers. Its hide makes war drums.", {
    bonusDrop: b("beast_core", 0.4, 1, 2),
    extraDrops: [{ key: "thunder_haunch", min: 1, max: 1, chance: 0.6 }],
  }),
  node("hunting", 10, "hunt_cloud_whale", "Cloud-Whale Migration", ["cloud_ambergris", 1, 1], "Cloud whales sing as they pass. What they leave behind is worth a fortune.", {
    bonusDrop: b("roc_feather", 0.3),
    extraDrops: [{ key: "thunder_haunch", min: 1, max: 1, chance: 0.5 }],
  }),
  node("hunting", 11, "hunt_star_beast", "Constellation Beast Plains", ["astral_horn", 1, 1], "Beasts that stepped down from the star charts and kept their horns.", {
    bonusDrop: b("qilin_horn", 0.2),
    extraDrops: [{ key: "celestial_venison", min: 1, max: 1, chance: 0.6 }],
  }),
  node("hunting", 12, "hunt_pixiu", "Pixiu Treasure Den", ["pixiu_claw", 1, 1], "Pixiu eat gold and never give it back. Their claws are another matter.", {
    bonusDrop: b("dragon_bone", 0.2),
    extraDrops: [
      { key: "celestial_venison", min: 1, max: 1, chance: 0.5 },
      { kind: "stones", min: 3, max: 8, chance: 0.3 },
    ],
  }),
  node("hunting", 13, "hunt_hundun", "Hundun's Wandering Ground", ["hundun_heart", 1, 1], "Faceless Hundun roam where the Script forgot to draw them a face.", {
    bonusDrop: b("demon_core", 0.4, 1, 2),
    extraDrops: [{ key: "celestial_venison", min: 1, max: 1, chance: 0.5 }],
  }),
];

// Each region's extra spots per craft and its hidden spot (skills/secondSpots.ts). The first extra opens
// halfway to the next tier (two: at the tier + 2 and + 5), with time and XP to match. Both have a small chance
// of the region's main material, so the spots stay linked. A hidden spot is slow and yields one treasure.
const lerp = (arr: number[], t: number, step: number, f: number) => (t + 1 < arr.length ? arr[t] + (arr[t + 1] - arr[t]) * f : arr[t] + step * f);
function extraNode(skill: GatheringSkillId, t: number, m: SecondMaterial, index: number, of: number): GatheringNodeDef {
  const main = MAIN_NODES.find((n) => n.skill === skill && n.reqLevel === NODE_TIER_LEVELS[t]);
  const reqLevel = of === 1 ? SECOND_SPOT_LEVELS[t] : index === 0 ? EARLY_SPOT_LEVELS[t] : THIRD_SPOT_LEVELS[t];
  // Time and XP sit between this tier and the next, as far along as the level is.
  const f = Math.min(1, (reqLevel - NODE_TIER_LEVELS[t]) / 7);
  return {
    id: m.spot.id,
    skill,
    name: m.spot.name,
    reqLevel,
    reqRealm: REALM[t] || undefined,
    durationMs: Math.round(lerp(DUR, t, 400 * GATHER_PACE, f) / 100) * 100,
    xp: Math.round(lerp(XP, t, 16 * GATHER_PACE, f)),
    primaryDrop: { key: m.key as ResourceKey, min: 1, max: t % 3 === 2 ? 1 : 2 },
    bonusDrop: main ? b(main.primaryDrop.key, 0.15) : undefined,
    // Trapping still turns up meat for the kitchen, as the main grounds do.
    extraDrops: skill === "hunting" ? [{ key: t < 4 ? "game_meat" : t < 10 ? "wyrm_meat" : "celestial_venison", min: 1, max: 1, chance: 0.4 }] : undefined,
    rareChance: RARE[t],
    desc: m.spot.desc,
    secondSpot: true,
  };
}
function hiddenNode(skill: GatheringSkillId, t: number, m: SecondMaterial): GatheringNodeDef {
  return {
    id: m.spot.id,
    skill,
    name: m.spot.name,
    reqLevel: HIDDEN_SPOT_LEVELS[t],
    reqRealm: REALM[t] || undefined,
    durationMs: DUR[t] * 2,
    xp: Math.round(XP[t] * 2.2),
    primaryDrop: { key: m.key as ResourceKey, min: 1, max: 1 },
    rareChance: RARE[t] * 2,
    desc: m.spot.desc,
    secondSpot: true,
    hiddenSpot: true,
  };
}

const SKILL_ORDER: GatheringSkillId[] = ["mining", "logging", "foraging", "fishing", "hunting"];
/** Every gathering spot: per craft and region, the main spot, then its extra spots, then a hidden one. */
export const GATHERING_NODES: GatheringNodeDef[] = SKILL_ORDER.flatMap((skill) =>
  MAIN_NODES.filter((n) => n.skill === skill).flatMap((n) => {
    const t = NODE_TIER_LEVELS.indexOf(n.reqLevel);
    const region = REGION_GATHERING[t];
    if (t < 0 || !region) return [n];
    const list = region.extra[skill] ?? [];
    const extras = list.map((m, i) => extraNode(skill, t, m, i, list.length));
    const hidden = region.hidden?.skill === skill ? [hiddenNode(skill, t, region.hidden.material)] : [];
    return [n, ...extras, ...hidden];
  })
);

export function nodesForSkill(skill: GatheringSkillId): GatheringNodeDef[] {
  return GATHERING_NODES.filter((n) => n.skill === skill);
}
