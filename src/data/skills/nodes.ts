// Gathering locations: 8 per skill, unlocking at Lv.1 / 10 / 20 / 30 / 40 / 55 / 70 / 85.
// durationMs = seconds per action, xp = skill XP per action.
// primaryDrop always drops; bonusDrop and extraDrops roll their chance each action;
// rareChance rolls the skill's rare treasure (RARE_FIND below).
// The 12 original locations keep their ids so old saves keep running.

import type { GatheringNodeDef, GatheringSkillId, ResourceKey } from "../../types/game";

/** Standard pacing per tier (index 0 = first location). Tweak a single node below to override. */
export const NODE_TIER_LEVELS = [1, 10, 20, 30, 40, 55, 70, 85];
const DUR = [3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200];
const XP = [6, 11, 18, 27, 38, 55, 75, 100];
/** Realm needed for the top locations (index into REALMS): Qi Condensation II / Foundation / Nascent Soul. */
const REALM = [0, 0, 0, 0, 0, 2, 4, 6];
const RARE = [0.0002, 0.00022, 0.00024, 0.00026, 0.00028, 0.0003, 0.00032, 0.00034];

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

export const GATHERING_NODES: GatheringNodeDef[] = [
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

  // ---------------------------------------------------------------- Herb Foraging
  node("foraging", 0, "forage_meadow", "Misty Meadow", ["dew_grass", 1, 2], "Dewy slopes below the sect. Wild Spirit Grass seeds blow in.", {
    extraDrops: [{ kind: "seed", key: "grass", min: 1, max: 1, chance: 0.1 }],
  }),
  node("foraging", 1, "forage_mushroom", "Bamboo Shade Hollow", ["cloud_mushroom", 1, 2], "Damp hollows where cloudcaps grow.", {
    bonusDrop: b("dew_grass", 0.3),
  }),
  node("foraging", 2, "forage_ginseng", "Cliffside Ginseng Ledge", ["spirit_ginseng", 1, 1], "Narrow ledges where the ginseng hides from greedy hands.", {
    extraDrops: [{ kind: "seed", key: "lotus", min: 1, max: 1, chance: 0.06 }],
  }),
  node("foraging", 3, "forage_frost_lotus", "Frost Lotus Marsh", ["frost_lotus", 1, 2], "A frozen marsh under a cold moon.", {
    bonusDrop: b("cloud_mushroom", 0.25),
  }),
  node("foraging", 4, "forage_flame_lily", "Flame Lily Crater", ["flame_lily", 1, 2], "Fire lilies bloom on the rim of a dormant volcano.", {
    extraDrops: [{ kind: "seed", key: "orchid", min: 1, max: 1, chance: 0.08 }],
  }),
  node("foraging", 5, "forage_snow_lotus", "Snow Lotus Peak", ["snow_lotus", 1, 1], "Above the cloud sea, where few cultivators dare to climb.", {
    bonusDrop: b("spirit_ginseng", 0.2),
  }),
  node("foraging", 6, "forage_bloodvine", "Nether Bloodvine Gorge", ["bloodvine", 1, 2], "Red vines creep over an old battlefield, fat on its blood-Qi.", {
    bonusDrop: b("flame_lily", 0.2),
  }),
  node("foraging", 7, "forage_dao_fruit", "Dao Fruit Grove", ["dao_fruit", 1, 1], "A hidden grove where the Dao itself bears fruit.", {
    bonusDrop: b("snow_lotus", 0.25),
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
];

export function nodesForSkill(skill: GatheringSkillId): GatheringNodeDef[] {
  return GATHERING_NODES.filter((n) => n.skill === skill);
}
