import { duelFoe } from "../game/combatMath";
import { GEAR_LINE_RECIPES, LEGENDARY_RECIPES, RELIC_RECIPES } from "./martial/gearLines";
import { REGALIA_RECIPES } from "./martial/regalia";
import { asMasterwork } from "./masterworks";
import {
  Companion,
  EquipPos,
  EquipSlot,
  GearAffix,
  GearAffixStat,
  ForgeRecipeDef,
  GatheringNodeDef,
  GearInstance,
  GearRarity,
  GearStats,
  IdleSkillId,
  ResourceDef,
  ResourceKey,
  ScrollDef,
  ScrollKey,
  SecretGroveDef,
  StewardStationId,
} from "../types/game";
import { NEW_RESOURCES } from "./skills/items";
import { LIFE_FORGE_RECIPES, LIFE_SCROLL_RECIPES } from "./skills/gear";
import { REGION_SPECIALTY_RECIPES } from "./regionSpecialties";
import { autoCraftXp } from "./skills/recipes";
import { levelForXp, levelProgress } from "./skills/xp";
import { forgeDurationMs, scribeDurationMs } from "./timedActions";

const LEGACY_RESOURCES = {
  copper_ore: {
    key: "copper_ore",
    name: "Spirit Copper Ore",
    category: "Ore",
    tier: 1,
    desc: "Soft, Qi-warm copper from shallow mountain seams; the first metal a sect smith learns on. For starter gear, tools and tempering.",
    color: "#b36b2c",
  },
  cold_iron: {
    key: "cold_iron",
    name: "Cold Iron Ore",
    category: "Ore",
    tier: 2,
    desc: "Ore that stays frost-cold even in the furnace, prized for flying swords. For gear, Cold Iron tools and tempering baths.",
    color: "#4a6c7a",
  },
  starsteel: {
    key: "starsteel",
    name: "Astral Starsteel",
    category: "Ore",
    tier: 3,
    desc: "Meteoric metal still humming with starlight Qi. For mid-tier weapons, armour and Starsteel tools.",
    color: "#593b8b",
  },
  heaven_jade: {
    key: "heaven_jade",
    name: "Nine-Heavens Jade",
    category: "Ore",
    tier: 4,
    desc: "Jade that crystallised for ages inside a dragon vein. For high-tier gear, Heaven Jade tools and marrow-washing.",
    color: "#1b7a58",
  },
  spirit_quartz: {
    key: "spirit_quartz",
    name: "Spirit Quartz",
    category: "Arcane",
    tier: 1,
    desc: "Clear crystal that holds a charge of Qi. Set into rings, talisman cores, herb sickles and garden beds.",
    color: "#2d7888",
  },
  runic_sand: {
    key: "runic_sand",
    name: "Cinnabar Runic Sand",
    category: "Arcane",
    tier: 2,
    desc: "Cinnabar ground fine and blessed for talisman ink. Used in talismans, gear, garden beds and tempering.",
    color: "#9e2433",
  },
  spirit_bamboo: {
    key: "spirit_bamboo",
    name: "Cloudpeak Bamboo",
    category: "Timber",
    tier: 1,
    desc: "Springy green bamboo from Cloudpeak's own slopes. Becomes scroll rods, starter blades, fishing rods and garden beds.",
    color: "#28784f",
  },
  ironwood: {
    key: "ironwood",
    name: "Black Ironwood",
    category: "Timber",
    tier: 2,
    desc: "Dark timber hard enough to carry sword Qi. For hafts, array scrolls, Cold Iron tools and garden beds.",
    color: "#5a4632",
  },
  thunder_wood: {
    key: "thunder_wood",
    name: "Thunder-Peach Wood",
    category: "Timber",
    tier: 3,
    desc: "Peach heartwood split by tribulation lightning, still crackling with yang Qi. For thunder gear, manuals and tools.",
    color: "#a46a10",
  },
  immortal_wood: {
    key: "immortal_wood",
    name: "Immortal Mulberry",
    category: "Timber",
    tier: 4,
    desc: "Golden-veined mulberry that has outlived empires. For celestial regalia, feather robes and Heaven Jade tools.",
    color: "#7a5218",
  },
  beast_hide: {
    key: "beast_hide",
    name: "Spirit Beast Hide",
    category: "Monster",
    tier: 1,
    desc: "Tough hide from Qi-fed beasts. Cured into coats, bow grips and drill weights; also a rough tempering scrub.",
    color: "#805a3b",
  },
  spirit_ink: {
    key: "spirit_ink",
    name: "Spirit Ink",
    category: "Arcane",
    tier: 1,
    desc: "Black ink pressed from mist-fox glands and bamboo soot; it holds a written seal. Needed for nearly every talisman.",
    color: "#36302a",
  },
  beast_core: {
    key: "beast_core",
    name: "Demon-Beast Core",
    category: "Monster",
    tier: 2,
    desc: "The hard Qi pearl that grows in a spirit beast's chest. Used in pills, talismans, gear, tempering and drills.",
    color: "#9e2433",
  },
  dragon_scale: {
    key: "dragon_scale",
    name: "Crimson Wyrm Scale",
    category: "Monster",
    tier: 3,
    desc: "A scale from the flame wyrms of the deep fissures; mortal blades cannot scratch it. For high-tier gear.",
    color: "#9c2f24",
  },
  demon_core: {
    key: "demon_core",
    name: "Abyssal Fiend Core",
    category: "Monster",
    tier: 3,
    desc: "A core torn from a rift fiend, still pulsing with demonic Qi. Used in pills, talismans, gear and forbidden study.",
    color: "#593b8b",
  },
  void_essence: {
    key: "void_essence",
    name: "Void Crystal Essence",
    category: "Arcane",
    tier: 4,
    desc: "Glittering dust from places where space has cracked. For void-tier gear, Void tools and void-pressure tempering.",
    color: "#452d6e",
  },
  refining_essence: {
    key: "refining_essence",
    name: "Refining Essence",
    category: "Arcane",
    tier: 2,
    desc: "Distilled from smelted gear. Spent at the Forge to temper any equipment from +1 up to +10.",
    color: "#a46a10",
  },
};

/** Every material: the original 17 plus the Phase 7 life-skill materials. */
export const RESOURCES = { ...LEGACY_RESOURCES, ...NEW_RESOURCES } as Record<ResourceKey, ResourceDef>;

/** The original materials (the Compendium bonus keeps counting only these, so old saves keep their bonus). */
export const LEGACY_RESOURCE_KEYS = Object.keys(LEGACY_RESOURCES) as ResourceKey[];

export const RESOURCE_LIST: ResourceDef[] = Object.values(RESOURCES);

// Gathering locations moved to src/data/skills/nodes.ts (Phase 7).
export { GATHERING_NODES } from "./skills/nodes";

const BASE_FORGE_RECIPES: ForgeRecipeDef[] = [
  // Tier 1 (Forge Lv. 0+)
  {
    id: "bamboo_sword",
    name: "Cloud-Bamboo Spirit Blade",
    slot: "weapon",
    tier: 1,
    minForgeLevel: 0,
    reqSkillLevel: 1,
    xp: 22,
    costStones: 18,
    materials: { copper_ore: 2, spirit_bamboo: 2 },
    baseStats: {
      power: 32,
      qiPerSecBonus: 0.2,
      tapQiBonus: 3,
      breakBonus: 0,
      critChanceBonus: 0.02,
      lifestealPct: 0,
      spoilsPct: 0,
    },
    affinityTag: "sword",
    desc: "A light bamboo-core blade edged with Spirit Copper, the sword every Cloudpeak disciple starts with. Quick, with a small crit edge.",
  },
  {
    id: "hide_vestment",
    name: "Mist-Hide Disciple Coat",
    slot: "armor",
    tier: 1,
    minForgeLevel: 0,
    reqSkillLevel: 1,
    xp: 22,
    costStones: 18,
    materials: { beast_hide: 2, spirit_bamboo: 1 },
    baseStats: {
      power: 24,
      qiPerSecBonus: 0.4,
      tapQiBonus: 2,
      breakBonus: 1,
      critChanceBonus: 0,
      lifestealPct: 0,
      spoilsPct: 0,
    },
    affinityTag: "robe",
    desc: "Stitched spirit-beast hide that keeps Qi from bleeding away. A steady first robe for cultivation.",
  },
  {
    id: "copper_ring",
    name: "Spirit-Quartz Ring",
    slot: "treasure",
    tier: 1,
    minForgeLevel: 0,
    reqSkillLevel: 1,
    xp: 24,
    costStones: 20,
    materials: { copper_ore: 2, spirit_quartz: 1 },
    baseStats: {
      power: 18,
      qiPerSecBonus: 0.6,
      tapQiBonus: 4,
      breakBonus: 2,
      critChanceBonus: 0.01,
      lifestealPct: 0,
      spoilsPct: 4,
    },
    affinityTag: "jade",
    desc: "A plain copper band set with spirit quartz. Small boosts to Qi and breakthroughs, and a little extra loot.",
  },

  // Tier 2 (Forge Lv. 1+)
  {
    id: "cold_iron_saber",
    name: "Frost-Mist Flying Sword",
    slot: "weapon",
    tier: 2,
    minForgeLevel: 1,
    reqSkillLevel: 3,
    xp: 44,
    costStones: 48,
    materials: { cold_iron: 3, ironwood: 2 },
    baseStats: {
      power: 85,
      qiPerSecBonus: 0.6,
      tapQiBonus: 8,
      breakBonus: 0,
      critChanceBonus: 0.04,
      lifestealPct: 0,
      spoilsPct: 0,
    },
    affinityTag: "sword",
    desc: "A cold-iron flying sword that leaves frost on the air behind it. A sharp step up in power and crits.",
  },
  {
    id: "iron_silk_robe",
    name: "Iron-Threaded Dao Robe",
    slot: "armor",
    tier: 2,
    minForgeLevel: 1,
    reqSkillLevel: 4,
    xp: 44,
    costStones: 48,
    materials: { cold_iron: 2, beast_hide: 3 },
    baseStats: {
      power: 68,
      qiPerSecBonus: 1.4,
      tapQiBonus: 5,
      breakBonus: 3,
      critChanceBonus: 0,
      lifestealPct: 2,
      spoilsPct: 0,
    },
    affinityTag: "robe",
    desc: "A Dao robe woven with cold-iron thread to turn aside spirit backlash. Good Qi flow and a touch of lifesteal.",
  },
  {
    id: "jade_hairpin",
    name: "Velvet Cloud Hairpin",
    slot: "treasure",
    tier: 2,
    minForgeLevel: 1,
    reqSkillLevel: 5,
    xp: 48,
    costStones: 55,
    materials: { spirit_quartz: 2, ironwood: 2, runic_sand: 1 },
    baseStats: {
      power: 52,
      qiPerSecBonus: 1.8,
      tapQiBonus: 10,
      breakBonus: 4,
      critChanceBonus: 0.02,
      lifestealPct: 0,
      spoilsPct: 8,
    },
    affinityTag: "silk",
    desc: "A carved cloud hairpin favoured by inner-court ladies and strategists alike. Rich in Qi, breakthrough luck and spoils.",
  },

  // Tier 3 (Forge Lv. 2+)
  {
    id: "blood_halberd",
    name: "Crimson-Core Crescent Halberd",
    slot: "weapon",
    tier: 3,
    minForgeLevel: 2,
    reqSkillLevel: 8,
    xp: 85,
    costStones: 120,
    materials: { starsteel: 2, cold_iron: 3, beast_core: 2 },
    baseStats: {
      power: 195,
      qiPerSecBonus: 1.2,
      tapQiBonus: 16,
      breakBonus: 1,
      critChanceBonus: 0.06,
      lifestealPct: 4,
      spoilsPct: 5,
    },
    affinityTag: "crimson",
    desc: "A heavy crescent halberd with a beast core pulsing in its socket. Hits hard and drinks a little blood.",
  },
  {
    id: "wyrmscale_mantle",
    name: "Crimson Wyrmscale Mantle",
    slot: "armor",
    tier: 3,
    minForgeLevel: 2,
    reqSkillLevel: 9,
    xp: 85,
    costStones: 120,
    materials: { dragon_scale: 2, beast_hide: 3, starsteel: 1 },
    baseStats: {
      power: 160,
      qiPerSecBonus: 3.2,
      tapQiBonus: 12,
      breakBonus: 5,
      critChanceBonus: 0.02,
      lifestealPct: 5,
      spoilsPct: 6,
    },
    affinityTag: "crimson",
    desc: "Overlapping wyrm scales that drink stray spirit fire. Strong Qi, breakthrough and lifesteal bonuses.",
  },
  {
    id: "blood_pendant",
    name: "Demon-Core Talisman Bell",
    slot: "treasure",
    tier: 3,
    minForgeLevel: 2,
    reqSkillLevel: 10,
    xp: 90,
    costStones: 135,
    materials: { beast_core: 2, runic_sand: 2, starsteel: 1 },
    baseStats: {
      power: 130,
      qiPerSecBonus: 4.0,
      tapQiBonus: 20,
      breakBonus: 6,
      critChanceBonus: 0.04,
      lifestealPct: 3,
      spoilsPct: 12,
    },
    affinityTag: "silk",
    desc: "A small bronze bell with a beast core for a clapper; only its wearer hears it ring. Strong Qi, meditation and spoils.",
  },

  // Tier 4 (Forge Lv. 3+)
  {
    id: "thunder_sword",
    name: "Thunder-Peach Sovereign Sword",
    slot: "weapon",
    tier: 4,
    minForgeLevel: 3,
    reqSkillLevel: 14,
    xp: 150,
    costStones: 280,
    materials: { starsteel: 3, thunder_wood: 3, dragon_scale: 2 },
    baseStats: {
      power: 410,
      qiPerSecBonus: 2.8,
      tapQiBonus: 35,
      breakBonus: 3,
      critChanceBonus: 0.09,
      lifestealPct: 5,
      spoilsPct: 8,
    },
    affinityTag: "sword",
    desc: "Starsteel folded around lightning-split peachwood. A sovereign's sword: high power and crits.",
  },
  {
    id: "thunder_robe",
    name: "Astral Thunder-Silk Vestments",
    slot: "armor",
    tier: 4,
    minForgeLevel: 3,
    reqSkillLevel: 12,
    xp: 150,
    costStones: 280,
    materials: { dragon_scale: 3, thunder_wood: 2, demon_core: 1 },
    baseStats: {
      power: 340,
      qiPerSecBonus: 7.5,
      tapQiBonus: 24,
      breakBonus: 8,
      critChanceBonus: 0.03,
      lifestealPct: 6,
      spoilsPct: 10,
    },
    affinityTag: "robe",
    desc: "Thunder-silk embroidered with lightning sigils that steady the wearer through tribulation. Strong Qi and breakthrough bonuses.",
  },
  {
    // Second Tier 4 option from earlier materials (Thunder-Peach Wood + Starsteel), so the
    // realm 11 artifact requirement isn't gated on a single rare-drop recipe.
    id: "thunder_glaive",
    name: "Thunder-Peach Storm Glaive",
    slot: "weapon",
    tier: 4,
    minForgeLevel: 3,
    reqSkillLevel: 12,
    xp: 140,
    costStones: 260,
    materials: { thunder_wood: 3, starsteel: 3, dragon_scale: 1 },
    baseStats: {
      power: 320,
      qiPerSecBonus: 3,
      tapQiBonus: 30,
      breakBonus: 5,
      critChanceBonus: 0.07,
      lifestealPct: 5,
      spoilsPct: 8,
    },
    affinityTag: "sword",
    desc: "Thunder-peach wood bound in starsteel, for smiths with few wyrm scales to spare. Reliable Tier 4 power.",
  },
  {
    id: "astral_crown",
    name: "Astral Phoenix Seal",
    slot: "treasure",
    tier: 4,
    minForgeLevel: 3,
    reqSkillLevel: 16,
    xp: 160,
    costStones: 310,
    materials: { demon_core: 2, starsteel: 2, runic_sand: 3 },
    baseStats: {
      power: 280,
      qiPerSecBonus: 9.0,
      tapQiBonus: 42,
      breakBonus: 9,
      critChanceBonus: 0.05,
      lifestealPct: 4,
      spoilsPct: 18,
    },
    affinityTag: "jade",
    desc: "A starsteel seal stamped with a phoenix and set with a fiend core. Imperial presence: strong Qi, breakthroughs and spoils.",
  },

  // Tier 5 (Forge Lv. 4+)
  {
    id: "immortal_blade",
    name: "Nine-Heavens Dragonbone Blade",
    slot: "weapon",
    tier: 5,
    minForgeLevel: 4,
    reqSkillLevel: 20,
    xp: 260,
    costStones: 620,
    materials: { heaven_jade: 3, dragon_scale: 3, void_essence: 2 },
    baseStats: {
      power: 860,
      qiPerSecBonus: 6.5,
      tapQiBonus: 75,
      breakBonus: 5,
      critChanceBonus: 0.12,
      lifestealPct: 8,
      spoilsPct: 15,
    },
    affinityTag: "sword",
    desc: "Heaven jade over a spine of wyrm scale and void essence, sharp enough to cut the seams between realms. Top power and crits.",
  },
  {
    id: "void_regalia",
    name: "Celestial Void-Silk Regalia",
    slot: "armor",
    tier: 5,
    minForgeLevel: 4,
    reqSkillLevel: 21,
    xp: 260,
    costStones: 620,
    materials: { immortal_wood: 3, void_essence: 2, heaven_jade: 2 },
    baseStats: {
      power: 720,
      qiPerSecBonus: 18.0,
      tapQiBonus: 55,
      breakBonus: 12,
      critChanceBonus: 0.05,
      lifestealPct: 9,
      spoilsPct: 15,
    },
    affinityTag: "robe",
    desc: "Immortal-mulberry silk shot with void dust: it flows like water and stops blades like a wall. Huge Qi and breakthrough bonuses.",
  },
  {
    id: "samsara_bell",
    name: "Samsara Dao-Origin Bell",
    slot: "treasure",
    tier: 5,
    minForgeLevel: 4,
    reqSkillLevel: 22,
    xp: 280,
    costStones: 680,
    materials: { heaven_jade: 2, void_essence: 3, demon_core: 2 },
    baseStats: {
      power: 610,
      qiPerSecBonus: 22.0,
      tapQiBonus: 90,
      breakBonus: 14,
      critChanceBonus: 0.07,
      lifestealPct: 6,
      spoilsPct: 25,
    },
    affinityTag: "jade",
    desc: "A bell whose chime is said to carry past death into the next life. The richest Qi, breakthrough and spoils of its tier.",
  },
  // City-Exclusive Blueprints (learned from City Guild Masters)
  {
    id: "qingyun_jade_fan",
    name: "Qingyun Cloud-Silk Folding Fan",
    slot: "weapon",
    tier: 1,
    minForgeLevel: 0,
    reqSkillLevel: 2,
    cityExclusive: "qingyun_market",
    xp: 32,
    costStones: 30,
    materials: { copper_ore: 2, spirit_bamboo: 2, spirit_quartz: 1 },
    baseStats: {
      power: 46,
      qiPerSecBonus: 0.7,
      tapQiBonus: 5,
      breakBonus: 2,
      critChanceBonus: 0.04,
      lifestealPct: 0,
      spoilsPct: 6,
    },
    affinityTag: "silk",
    desc: "Qingyun Border Market blueprint: a bamboo-ribbed scholar's fan hiding razor Qi threads. Outclasses any starter blade.",
  },
  {
    id: "harbor_gilded_saber",
    name: "Gilded Caravan Wave-Cleaver",
    slot: "weapon",
    tier: 2,
    minForgeLevel: 1,
    reqSkillLevel: 5,
    cityExclusive: "jade_harbor",
    xp: 58,
    costStones: 72,
    materials: { cold_iron: 3, starsteel: 1, ironwood: 2 },
    baseStats: {
      power: 120,
      qiPerSecBonus: 1.1,
      tapQiBonus: 10,
      breakBonus: 2,
      critChanceBonus: 0.05,
      lifestealPct: 2,
      spoilsPct: 10,
    },
    affinityTag: "sword",
    desc: "Jade Metropolis Harbour blueprint: a curved sea-iron cleaver carried by caravan marshals. Good power and spoils.",
  },
  {
    id: "cinnabar_pill_censer",
    name: "Cinnabar Nine-Flame Censer",
    slot: "treasure",
    tier: 3,
    minForgeLevel: 2,
    reqSkillLevel: 9,
    cityExclusive: "cinnabar_valley",
    xp: 98,
    costStones: 150,
    materials: { runic_sand: 3, spirit_quartz: 3, beast_core: 2 },
    baseStats: {
      power: 165,
      qiPerSecBonus: 5.2,
      tapQiBonus: 24,
      breakBonus: 8,
      critChanceBonus: 0.03,
      lifestealPct: 4,
      spoilsPct: 10,
    },
    affinityTag: "jade",
    desc: "Cinnabar Pill Valley blueprint: a nine-flame bronze censer that clears pill fumes from the meridians. Strong Qi and breakthroughs.",
  },
  {
    id: "starfall_astral_mantle",
    name: "Starfall Observatory Cloak",
    slot: "armor",
    tier: 4,
    minForgeLevel: 3,
    reqSkillLevel: 14,
    cityExclusive: "starfall_citadel",
    xp: 168,
    costStones: 315,
    materials: { starsteel: 3, void_essence: 1, dragon_scale: 2 },
    baseStats: {
      power: 390,
      qiPerSecBonus: 9.2,
      tapQiBonus: 30,
      breakBonus: 10,
      critChanceBonus: 0.05,
      lifestealPct: 6,
      spoilsPct: 14,
    },
    affinityTag: "robe",
    desc: "Starfall Citadel blueprint: midnight silk threaded with meteor dust, cut for the court's astronomers. Strong Qi, breakthroughs and spoils.",
  },  {
    id: "ashfall_cinder_greaves",
    name: "Ashfall Cinder Greaves",
    slot: "legs",
    tier: 5,
    minForgeLevel: 4,
    reqSkillLevel: 46,
    cityExclusive: "ashfall_waystation",
    xp: 240,
    costStones: 640,
    materials: { ash_obsidian: 4, demon_core: 2, dragon_scale: 2 },
    baseStats: {
      power: 640,
      qiPerSecBonus: 12,
      tapQiBonus: 50,
      breakBonus: 8,
      critChanceBonus: 0.08,
      lifestealPct: 7,
      spoilsPct: 18,
    },
    affinityTag: "crimson",
    desc: "Ashfall Waystation blueprint: legion greaves reforged in battlefield glass, still warm. Strong power, crits and spoils.",
  },
  {
    id: "cloudsea_skywhale_mantle",
    name: "Skywhale Mantle of the Cloud Sea",
    slot: "cape",
    tier: 6,
    minForgeLevel: 5,
    reqSkillLevel: 40,
    cityExclusive: "cloudsea_market",
    xp: 360,
    costStones: 1400,
    materials: { skystone: 4, cloud_ambergris: 3, heaven_jade: 3 },
    baseStats: {
      power: 920,
      qiPerSecBonus: 26,
      tapQiBonus: 95,
      breakBonus: 14,
      critChanceBonus: 0.06,
      lifestealPct: 7,
      spoilsPct: 24,
    },
    affinityTag: "silk",
    desc: "Cloud-Sea Market blueprint: a mantle that drifts a hand's width off the ground, woven with ambergris thread. Strong Qi, breakthroughs and spoils.",
  },
  {
    id: "willow_silkrunner_sash",
    name: "Silk-Runner’s Lantern Sash",
    slot: "belt",
    tier: 5,
    minForgeLevel: 4,
    reqSkillLevel: 21,
    cityExclusive: "willow_ferry",
    xp: 230,
    costStones: 600,
    materials: { golem_heartstone: 3, ghost_willow: 3, cinnabar_ore: 2 },
    baseStats: {
      power: 560,
      qiPerSecBonus: 11,
      tapQiBonus: 44,
      breakBonus: 6,
      critChanceBonus: 0.05,
      lifestealPct: 5,
      spoilsPct: 22,
      defense: 6,
      hp: 360,
    },
    affinityTag: "silk",
    desc: "Willow Lantern Ferry blueprint: a smuggler's sash of ghost-willow silk with a hidden pocket for every tide. Strong spoils, Qi and health.",
  },
  {
    id: "inkstone_vermilion_seal_ring",
    name: "Examiner’s Vermilion Seal Ring",
    slot: "ring",
    tier: 6,
    minForgeLevel: 5,
    reqSkillLevel: 26,
    cityExclusive: "inkstone_academy",
    xp: 300,
    costStones: 760,
    materials: { heaven_jade: 3, frostfang_ivory: 2, cinnabar_ore: 2 },
    baseStats: {
      power: 640,
      qiPerSecBonus: 24,
      tapQiBonus: 80,
      breakBonus: 16,
      critChanceBonus: 0.06,
      lifestealPct: 4,
      spoilsPct: 12,
      attack: 8,
    },
    affinityTag: "jade",
    desc: "Inkstone Academy blueprint: an ivory-and-jade seal ring cut for the examiners who fail a genius in one vermilion stroke. Strong Qi and breakthroughs.",
  },
  {
    id: "bell_stair_ward",
    name: "Ten-Thousand-Bell Ward",
    slot: "offhand",
    tier: 10,
    minForgeLevel: 7,
    reqSkillLevel: 47,
    cityExclusive: "thousand_bell_monastery",
    xp: 520,
    costStones: 2200,
    materials: { storm_iron: 4, storm_talon: 3, kui_hide: 2 },
    baseStats: {
      power: 1500,
      qiPerSecBonus: 30,
      tapQiBonus: 110,
      breakBonus: 12,
      critChanceBonus: 0.04,
      lifestealPct: 6,
      spoilsPct: 18,
      defense: 150,
      hp: 2650,
    },
    affinityTag: "jade",
    desc: "Thousand-Bell Monastery blueprint: a storm-iron bell rim worn on the forearm, cast to ring a heartbeat before the blow lands. Strong defence, health and Qi.",
  },
  {
    id: "moonwell_memory_lantern",
    name: "Moon-in-the-Well Memory Lantern",
    slot: "treasure",
    tier: 12,
    minForgeLevel: 8,
    reqSkillLevel: 58,
    cityExclusive: "moonwell_ghost_market",
    xp: 640,
    costStones: 3000,
    materials: { fallen_star_core: 3, astral_gold: 2, moon_osmanthus: 2 },
    baseStats: {
      power: 2100,
      qiPerSecBonus: 135,
      tapQiBonus: 160,
      breakBonus: 16,
      critChanceBonus: 0.05,
      lifestealPct: 6,
      spoilsPct: 30,
    },
    affinityTag: "crimson",
    desc: "Moonwell Ghost Market blueprint: a grave lantern of star core and astral gold that lights whatever a place remembers. Strong Qi, breakthroughs and spoils.",
  },

];

const BASE_SCROLL_RECIPES: ScrollDef[] = [
  {
    key: "shieldTalisman",
    name: "Jade Bell Shield Talisman",
    kind: "combat",
    minWorkshopLevel: 0,
    reqSkillLevel: 1,
    xp: 30,
    materials: { spirit_bamboo: 2, spirit_ink: 1 },
    costStones: 14,
    desc: "A bell-seal whose chime hardens the air. Battle: blocks the next strike and heals 18% HP. Seclusion: −3% deviation risk.",
  },
  {
    key: "lightningScroll",
    name: "Nine-Lightning Sword Scroll",
    kind: "combat",
    minWorkshopLevel: 1,
    reqSkillLevel: 3,
    xp: 34,
    materials: { spirit_bamboo: 2, runic_sand: 1, spirit_ink: 2 },
    costStones: 30,
    desc: "Nine sword-lightnings folded into one sheet of paper. Battle: strikes for about three and a half of your blows.",
  },
  {
    key: "bloodSeal",
    name: "Abyssal Blood-Siphon Seal",
    kind: "combat",
    minWorkshopLevel: 2,
    reqSkillLevel: 7,
    xp: 56,
    materials: { beast_core: 1, runic_sand: 2, spirit_ink: 2 },
    costStones: 55,
    desc: "An abyssal seal that drinks what it wounds. Battle: strikes for nearly three of your blows and heals 35% of the damage dealt.",
  },
  // Higher-tier fighting talismans: what Scribing gives campaigns and duels later on (game/duelSupplies.ts).
  {
    key: "mountainWard",
    name: "Mountain-Bell Ward",
    kind: "combat",
    minWorkshopLevel: 2,
    reqSkillLevel: 22,
    xp: 70,
    materials: { ironwood: 2, river_pearl: 1, spirit_ink: 2 },
    costStones: 45,
    desc: "An ironwood bell that rings like a mountain struck. Battle: blocks the next strike, heals 28% HP and the foe hits 8% softer for the rest of the duel.",
  },
  {
    key: "fiveThunderSeal",
    name: "Five-Thunder Heart Seal",
    kind: "combat",
    minWorkshopLevel: 3,
    reqSkillLevel: 40,
    xp: 110,
    materials: { thunder_wood: 2, cinnabar_ore: 2, spirit_ink: 3 },
    costStones: 120,
    desc: "Five thunders sealed in cinnabar on thunder-struck wood. Battle: strikes for about five of your blows.",
  },
  {
    key: "soulReaverSeal",
    name: "Nether Soul-Reaver Seal",
    kind: "combat",
    minWorkshopLevel: 4,
    reqSkillLevel: 58,
    xp: 160,
    materials: { nether_cypress: 1, nether_hide: 1, demon_core: 1, spirit_ink: 3 },
    costStones: 220,
    desc: "A seal of nether cypress that drinks a little of the soul. Battle: strikes for about three of your blows and heals half the damage dealt.",
  },
  {
    key: "heavenSwordEdict",
    name: "Heaven-Splitting Sword Edict",
    kind: "combat",
    minWorkshopLevel: 5,
    reqSkillLevel: 76,
    xp: 230,
    materials: { skystone: 1, storm_pine: 2, spirit_ink: 4 },
    costStones: 380,
    desc: "One sword stroke written on skystone, waiting to fall. Battle: strikes for about six of your blows and the foe hits 10% softer for the rest of the duel.",
  },
  {
    key: "breakTalisman",
    name: "Heaven-Stabilising Ward",
    kind: "utility",
    minWorkshopLevel: 1,
    reqSkillLevel: 2,
    xp: 40,
    materials: { spirit_quartz: 2, spirit_ink: 2, runic_sand: 1 },
    costStones: 45,
    desc: "A ward that pins heaven's pressure in place. Use: +16% on your next breakthrough. Every breakthrough from Golden Core on consumes one.",
  },
  {
    key: "spiritArrayScroll",
    name: "Spirit-Gathering Array Scroll",
    kind: "utility",
    minWorkshopLevel: 2,
    reqSkillLevel: 8,
    xp: 62,
    materials: { ironwood: 2, spirit_quartz: 2, runic_sand: 2 },
    costStones: 70,
    desc: "A pocket array on ironwood rods. Use: up to 80 min of idle Qi (never more than 40% of the realm) and +1 Dao Insight. Seclusion: −3% risk, +10% density.",
  },
  {
    key: "companionManual",
    name: "Dao-Heart Cultivation Manual",
    kind: "companion",
    minWorkshopLevel: 3,
    reqSkillLevel: 12,
    xp: 95,
    materials: { thunder_wood: 2, demon_core: 1, spirit_ink: 3 },
    costStones: 110,
    desc: "A cultivation manual annotated in your own hand. Give it to a companion: +8,000 battle experience, +6 Affection (Brotherhood for a man) and +5 Trust.",
  },
];

/** Forge recipes: original gear + Phase 7 gear. Crafting XP follows the shared crafting pace. */
export const FORGE_RECIPES: ForgeRecipeDef[] = [...BASE_FORGE_RECIPES, ...LIFE_FORGE_RECIPES, ...GEAR_LINE_RECIPES, ...LEGENDARY_RECIPES, ...RELIC_RECIPES, ...REGALIA_RECIPES].map((r) => ({
  ...r,
  xp: Math.max(r.xp, autoCraftXp(forgeDurationMs(r.minForgeLevel, 0) / 1000, r.reqSkillLevel)),
}));

export const SCROLL_RECIPES: ScrollDef[] = [...BASE_SCROLL_RECIPES, ...LIFE_SCROLL_RECIPES, ...REGION_SPECIALTY_RECIPES].map((r) => ({
  ...r,
  xp: Math.max(r.xp, autoCraftXp(scribeDurationMs(r.minWorkshopLevel, 0) / 1000, r.reqSkillLevel)),
}));

export const SECRET_GROVES: SecretGroveDef[] = [
  {
    id: "grove_mist_den",
    name: "Veiled Claw Den",
    tierLabel: "Tier I",
    enemyName: "Ironclaw Mist Fox",
    recommendedPower: 95,
    enemyMaxHp: 220,
    enemyAtk: 18,
    minGateLevel: 0,
    rewardStones: 35,
    drops: [
      { key: "beast_hide", min: 2, max: 3, chance: 1 },
      { key: "spirit_ink", min: 1, max: 3, chance: 0.9 },
      { key: "copper_ore", min: 2, max: 3, chance: 0.8 },
    ],
    gearDropChance: 0.05,
    gearDropTier: 1,
    desc: "Bamboo hollows below Cloudpeak where an Ironclaw Mist Fox leads her pack, weaving fog illusions around steel-hard claws.",
  },
  {
    id: "grove_cold_cavern",
    name: "Hoarstone Delve",
    tierLabel: "Tier II",
    enemyName: "Frost-Armoured Stone Golem",
    recommendedPower: 280,
    enemyMaxHp: 560,
    enemyAtk: 42,
    minGateLevel: 1,
    rewardStones: 85,
    drops: [
      { key: "cold_iron", min: 2, max: 4, chance: 1 },
      { key: "beast_core", min: 1, max: 2, chance: 0.85 },
      { key: "runic_sand", min: 1, max: 3, chance: 0.75 },
    ],
    gearDropChance: 0.06,
    gearDropTier: 2,
    desc: "A frozen quarry under Cloudpeak. Its golem of cold iron and quartz was raised as a sentry by the old sect and still obeys orders no one remembers.",
  },
  {
    id: "grove_wyrm_trench",
    name: "Smoulderscale Fissure",
    tierLabel: "Tier III",
    enemyName: "Subterranean Flame Wyrm",
    recommendedPower: 780,
    enemyMaxHp: 1380,
    enemyAtk: 96,
    minGateLevel: 2,
    rewardStones: 195,
    drops: [
      { key: "dragon_scale", min: 1, max: 3, chance: 1 },
      { key: "starsteel", min: 1, max: 3, chance: 0.85 },
      { key: "thunder_wood", min: 1, max: 2, chance: 0.7 },
    ],
    gearDropChance: 0.07,
    gearDropTier: 3,
    desc: "A magma fissure beneath the Crimson Lotus Gorge. A wingless flame wyrm has soaked in its earth-fire for four centuries; its breath melts bronze.",
  },
  {
    id: "grove_immortal_ruins",
    name: "Skychain Bastion",
    tierLabel: "Tier IV",
    enemyName: "Void-Bound Pagoda Guardian",
    recommendedPower: 1900,
    enemyMaxHp: 3200,
    enemyAtk: 215,
    minGateLevel: 4,
    rewardStones: 420,
    drops: [
      { key: "heaven_jade", min: 1, max: 3, chance: 1 },
      { key: "void_essence", min: 1, max: 2, chance: 0.85 },
      { key: "immortal_wood", min: 1, max: 2, chance: 0.75 },
    ],
    gearDropChance: 0.08,
    gearDropTier: 4,
    desc: "A celestial vault that fell in an older age's Correction. Its pagoda guardian, chained to the void, kills every visitor it cannot name.",
  },
];

// Grove beasts are duel foes with a Combat Level (the Martial overhaul; game/combatMath.ts): the Veiled Claw Den for
// the first ground, the Hoarstone Delve for the second, the Smoulderscale Fissure for the third and the Skychain
// Bastion for the fifth.
const GROVE_LEVELS: Record<string, number> = { grove_mist_den: 5, grove_cold_cavern: 14, grove_wyrm_trench: 24, grove_immortal_ruins: 38 };
for (const g of SECRET_GROVES) {
  const level = GROVE_LEVELS[g.id] ?? 10;
  const foe = duelFoe(level);
  g.recommendedPower = level;
  g.recommendedLevel = level;
  g.enemyMaxHp = foe.hp;
  g.enemyAtk = foe.atk;
}

export const STEWARD_STATIONS: {
  id: StewardStationId;
  name: string;
  roleLabel: string;
  desc: string;
}[] = [
  {
    id: "garden",
    name: "Spirit Garden Keeper",
    roleLabel: "Auto-Garden",
    desc: "A companion who tends the Mystic Herb Terrace: harvests ripe plots, replants by the garden’s plan and waters every cycle.",
  },
  {
    id: "workshop",
    name: "Forge & Work-Crew Steward",
    roleLabel: "+20% gathering · Forge: rarer gear",
    desc: "A companion who runs the work crews: +20% gathering speed, and at the Forge better odds of rare gear. Each gathering skill also has its own overseer.",
  },
];

// XP curve (Phase 7): see src/data/skills/xp.ts and SKILL_TUNING.
export function getIdleSkillLevel(xp: number): number {
  return levelForXp(xp);
}

export function getIdleSkillProgress(xp: number): {
  level: number;
  currentXp: number;
  nextXp: number;
  pct: number;
} {
  const p = levelProgress(xp);
  return { level: p.level, currentXp: p.currentXp, nextXp: p.nextXp, pct: p.pct };
}

export const RARITY_MULT: Record<GearRarity, number> = {
  Common: 1.0,
  Spirit: 1.25,
  Earth: 1.55,
  Heaven: 2.0,
  Immortal: 2.6,
  Legendary: 3.2,
};

export const RARITY_STYLE: Record<
  GearRarity,
  { badge: string; border: string; text: string }
> = {
  Common: {
    badge: "border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243]",
    border: "#c9b99c",
    text: "#5c5243",
  },
  Spirit: {
    badge: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]",
    border: "#1b7a58",
    text: "#1b7a58",
  },
  Earth: {
    badge: "border-[#a9c4e6] bg-[#e8f0fa] text-[#1f4f8a]",
    border: "#2f6fb8",
    text: "#2a5fa0",
  },
  Heaven: {
    badge: "border-[#c3b1e6] bg-[#efe9f7] text-[#492f75]",
    border: "#593b8b",
    text: "#593b8b",
  },
  Immortal: {
    badge: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]",
    border: "#9e2433",
    text: "#9e2433",
  },
  Legendary: {
    badge: "border-[#e8b768] bg-[#fdebcd] text-[#9a4f0a]",
    border: "#d07a12",
    text: "#b8620c",
  },
};

/**
 * The chance of each rarity for a given forge luck (forge hall level, forging skill, Hall Master, tools). Every
 * rarity is rarer than the one below it at every luck, and each grows slowly as you improve. (Playtest, Nov 2026:
 * “everything I crafted was blue or purple” on day one: the old thresholds let Heaven overtake Earth from a
 * modest luck, so early pieces were mostly purple.) Roughly: a new forge 76% Common, 20% Spirit, 4% Earth; a
 * day’s progress (luck ≈ 0.4) about 49 / 34 / 14 / 3; a master forge (luck ≈ 2) 6 / 34 / 30 / 20 / 10% Immortal.
 */
export function gearRarityOdds(luck: number): Record<Exclude<GearRarity, "Legendary">, number> {
  const L = Math.max(0, luck);
  const clamp = (v: number, hi: number) => Math.min(hi, Math.max(0, v));
  const immortal = clamp((L - 0.45) * 0.065, 0.11);
  const heaven = clamp((L - 0.15) * 0.12, 0.2);
  const earth = clamp(0.04 + L * 0.26, 0.3);
  const spirit = clamp(0.2 + L * 0.45, 0.34);
  return { Immortal: immortal, Heaven: heaven, Earth: earth, Spirit: spirit, Common: Math.max(0, 1 - immortal - heaven - earth - spirit) };
}

/** Forge luck: what tilts a finished piece toward a better rarity. */
export function forgeLuck(forgeBuildingLvl: number, forgingSkillLvl: number, stewardActive: boolean, rareBonus = 0): number {
  return forgeBuildingLvl * 0.04 + forgingSkillLvl * 0.015 + (stewardActive ? 0.08 : 0) + rareBonus;
}

export function rollGearRarity(
  forgeBuildingLvl: number,
  forgingSkillLvl: number,
  stewardActive: boolean,
  rareBonus = 0,
  rnd: () => number = Math.random
): GearRarity {
  const odds = gearRarityOdds(forgeLuck(forgeBuildingLvl, forgingSkillLvl, stewardActive, rareBonus));
  let roll = rnd();
  for (const r of ["Immortal", "Heaven", "Earth", "Spirit"] as const) {
    if (roll < odds[r]) return r;
    roll -= odds[r];
  }
  return "Common";
}

/**
 * Rarity of a piece found in a fight (hunts, elites, guardians, groves). Drops roll their own fixed table, never your
 * forge's luck, and never Immortal: the forge makes the best everyday pieces, while what only a fight gives is the
 * guardians' legendaries (owner, Dec 2026: “crafting should usually give better stuff of base items, epic special
 * things only found in fighting”).
 */
export const DROP_RARITY_ODDS: Record<"regular" | "elite" | "guardian" | "grove", Partial<Record<GearRarity, number>>> = {
  regular: { Heaven: 0, Earth: 0.02, Spirit: 0.18 },
  elite: { Heaven: 0.01, Earth: 0.09, Spirit: 0.35 },
  guardian: { Heaven: 0.05, Earth: 0.2, Spirit: 0.45 },
  grove: { Heaven: 0.02, Earth: 0.1, Spirit: 0.33 },
};
export function rollDropRarity(source: keyof typeof DROP_RARITY_ODDS, rnd: () => number = Math.random): GearRarity {
  const odds = DROP_RARITY_ODDS[source];
  let roll = rnd();
  for (const r of ["Heaven", "Earth", "Spirit"] as const) {
    const p = odds[r] ?? 0;
    if (roll < p) return r;
    roll -= p;
  }
  return "Common";
}

export function createGearInstance(
  recipe: ForgeRecipeDef,
  rarity: GearRarity
): GearInstance {
  const mult = RARITY_MULT[rarity];
  // An Immortal piece is a masterwork with a name and lore of its own (data/masterworks.ts).
  return asMasterwork({
    uid: `gear_${recipe.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    recipeId: recipe.id,
    name: recipe.name,
    slot: recipe.slot,
    tier: recipe.tier,
    rarity,
    temperLevel: 0,
    affinityTag: recipe.affinityTag,
    stats: {
      power: Math.round(recipe.baseStats.power * mult),
      qiPerSecBonus: Number((recipe.baseStats.qiPerSecBonus * mult).toFixed(2)),
      tapQiBonus: Math.round(recipe.baseStats.tapQiBonus * mult),
      breakBonus: Math.round(recipe.baseStats.breakBonus * mult),
      critChanceBonus: Number((recipe.baseStats.critChanceBonus * mult).toFixed(3)),
      lifestealPct: Math.round(recipe.baseStats.lifestealPct * mult),
      spoilsPct: Math.round(recipe.baseStats.spoilsPct * mult),
      ...(recipe.baseStats.attack ? { attack: Math.round(recipe.baseStats.attack * mult) } : {}),
      ...(recipe.baseStats.defense ? { defense: Math.round(recipe.baseStats.defense * mult) } : {}),
      ...(recipe.baseStats.hp ? { hp: Math.round(recipe.baseStats.hp * mult) } : {}),
    },
    createdAt: Date.now(),
    ...(recipe.style ? { style: recipe.style } : {}),
    ...(recipe.line !== undefined ? { line: recipe.line } : {}),
    ...(recipe.legendary ? { legendary: true } : {}),
    affixes: rollAffixes(recipe, rarity),
  });
}

/** How many random bonus stats each rarity rolls. */
export const AFFIX_COUNT: Record<GearRarity, [number, number]> = {
  Common: [0, 0],
  Spirit: [0, 1],
  Earth: [1, 1],
  Heaven: [1, 2],
  Immortal: [2, 3],
  Legendary: [3, 3],
};

/** Random bonus stats, sized to the piece's own budget (Power ≈ its strength). */
export function rollAffixes(recipe: ForgeRecipeDef, rarity: GearRarity): GearAffix[] {
  const [lo, hi] = AFFIX_COUNT[rarity];
  const n = lo + Math.floor(Math.random() * (hi - lo + 1));
  if (n <= 0) return [];
  const pool: GearAffixStat[] = ["attack", "defense", "hp", "critChanceBonus", "lifestealPct", "spoilsPct", "qiPerSecBonus", "breakBonus", "power"];
  const picks: GearAffix[] = [];
  const used = new Set<GearAffixStat>();
  while (picks.length < n && used.size < pool.length) {
    const stat = pool[Math.floor(Math.random() * pool.length)];
    if (used.has(stat)) continue;
    used.add(stat);
    const q = 0.6 + Math.random() * 0.6; // roll quality
    picks.push({ stat, value: affixValue(recipe, stat, q) });
  }
  return picks;
}

/** One bonus stat's size on a piece, at roll quality `q` (0.6-1.2 for a random roll). */
export function affixValue(recipe: ForgeRecipeDef, stat: GearAffixStat, q: number): number {
  const budget = Math.max(20, recipe.baseStats.power);
  const tierK = Math.max(1, recipe.tier);
  return stat === "attack" ? Math.round(budget * 0.12 * q)
    : stat === "defense" ? Math.round(budget * 0.1 * q)
    : stat === "hp" ? Math.round(budget * 0.6 * q)
    : stat === "critChanceBonus" ? Number((0.01 + 0.004 * tierK * q).toFixed(3))
    : stat === "lifestealPct" ? Math.max(1, Math.round((1 + tierK * 0.4) * q))
    : stat === "spoilsPct" ? Math.max(1, Math.round((2 + tierK) * q))
    : stat === "qiPerSecBonus" ? Number((budget * 0.004 * q).toFixed(2))
    : stat === "breakBonus" ? Math.max(1, Math.round((1 + tierK * 0.5) * q))
    : Math.round(budget * 0.15 * q);
}

export function getEffectiveGearStats(gear: GearInstance): GearStats {
  const temperMult = 1 + gear.temperLevel * 0.12;
  const base = getTemperedStats(gear, temperMult);
  for (const a of gear.affixes ?? []) {
    const cur = (base[a.stat] as number | undefined) ?? 0;
    (base as unknown as Record<string, number>)[a.stat] = a.stat === "critChanceBonus" || a.stat === "qiPerSecBonus"
      ? Number((cur + a.value).toFixed(3))
      : cur + a.value;
  }
  return base;
}

function getTemperedStats(gear: GearInstance, temperMult: number): GearStats {
  return {
    ...(gear.stats.attack ? { attack: Math.round(gear.stats.attack * temperMult) } : {}),
    ...(gear.stats.defense ? { defense: Math.round(gear.stats.defense * temperMult) } : {}),
    ...(gear.stats.hp ? { hp: Math.round(gear.stats.hp * temperMult) } : {}),
    power: Math.round(gear.stats.power * temperMult),
    qiPerSecBonus: Number((gear.stats.qiPerSecBonus * temperMult).toFixed(2)),
    tapQiBonus: Math.round(gear.stats.tapQiBonus * temperMult),
    breakBonus: Math.round(gear.stats.breakBonus * (1 + gear.temperLevel * 0.08)),
    critChanceBonus: Number(
      (gear.stats.critChanceBonus * (1 + gear.temperLevel * 0.06)).toFixed(3)
    ),
    lifestealPct: Math.round(gear.stats.lifestealPct * (1 + gear.temperLevel * 0.05)),
    spoilsPct: Math.round(gear.stats.spoilsPct * (1 + gear.temperLevel * 0.08)),
  };
}

export function getGearSalvageEssence(gear: GearInstance): number {
  const rarityBonus: Record<GearRarity, number> = {
    Common: 1,
    Spirit: 2,
    Earth: 4,
    Heaven: 7,
    Immortal: 12,
    Legendary: 20,
  };
  return gear.tier * rarityBonus[gear.rarity] + gear.temperLevel * 2;
}

export function isCompanionFavoredGear(
  companion: Companion,
  gear: GearInstance
): boolean {
  const tag = gear.affinityTag ?? "";
  if (companion.combatRole === "Vanguard" && (tag === "sword" || tag === "crimson")) {
    return true;
  }
  if (companion.combatRole === "Tactician" && (tag === "silk" || tag === "jade")) {
    return true;
  }
  if (companion.combatRole === "Support" && (tag === "robe" || tag === "jade")) {
    return true;
  }
  return false;
}

export interface ProtagonistGearBonus extends GearStats {
  /** Hunting attack from gear, per style (weapons count in their own style; other attack in all). */
  attackByStyle: Record<"blade" | "flyingsword" | "spellcraft", number>;
  defense: number;
  hp: number;
  /** Pieces worn per hunting-ground gear line (zone index) — set bonuses. */
  sets: Record<number, number>;
}

const ALL_POSITIONS: EquipPos[] = ["weapon", "offhand", "head", "treasure", "armor", "cape", "hands", "belt", "legs", "feet", "ring", "ring2"];

export function computeProtagonistGearBonuses(
  protagonistGear: Partial<Record<EquipPos, string>>,
  inventoryGear: GearInstance[]
): ProtagonistGearBonus {
  const totals: ProtagonistGearBonus = {
    power: 0,
    qiPerSecBonus: 0,
    tapQiBonus: 0,
    breakBonus: 0,
    critChanceBonus: 0,
    lifestealPct: 0,
    spoilsPct: 0,
    attackByStyle: { blade: 0, flyingsword: 0, spellcraft: 0 },
    defense: 0,
    hp: 0,
    sets: {},
  };
  const byUid = new Map(inventoryGear.map((g) => [g.uid, g]));
  ALL_POSITIONS.forEach((pos) => {
    const uid = protagonistGear[pos];
    if (!uid) return;
    const item = byUid.get(uid);
    if (!item) return;
    const s = getEffectiveGearStats(item);
    totals.power += s.power;
    totals.qiPerSecBonus += s.qiPerSecBonus;
    totals.tapQiBonus += s.tapQiBonus;
    totals.breakBonus += s.breakBonus;
    totals.critChanceBonus += s.critChanceBonus;
    totals.lifestealPct += s.lifestealPct;
    totals.spoilsPct += s.spoilsPct;
    totals.defense += s.defense ?? 0;
    totals.hp += s.hp ?? 0;
    const atk = s.attack ?? 0;
    if (item.slot === "weapon" && item.style) totals.attackByStyle[item.style] += atk;
    else (Object.keys(totals.attackByStyle) as (keyof typeof totals.attackByStyle)[]).forEach((k) => (totals.attackByStyle[k] += atk));
    if (item.line !== undefined) totals.sets[item.line] = (totals.sets[item.line] ?? 0) + 1;
  });
  return totals;
}

export function computeCompanionGearStats(
  companion: Companion,
  companionGear: Record<string, Partial<Record<EquipSlot, string>>>,
  inventoryGear: GearInstance[]
): { power: number; qiPerSecBonus: number; spoilsPct: number; favoredCount: number } {
  const slots = companionGear[companion.id];
  if (!slots) return { power: 0, qiPerSecBonus: 0, spoilsPct: 0, favoredCount: 0 };

  let power = 0;
  let qiPerSecBonus = 0;
  let spoilsPct = 0;
  let favoredCount = 0;

  (["weapon", "armor", "treasure"] as EquipSlot[]).forEach((slot) => {
    const uid = slots[slot];
    if (!uid) return;
    const item = inventoryGear.find((g) => g.uid === uid);
    if (!item) return;
    const s = getEffectiveGearStats(item);
    const favored = isCompanionFavoredGear(companion, item);
    if (favored) favoredCount += 1;
    const synMult = favored ? 1.15 : 1.0;
    power += Math.round(s.power * synMult);
    qiPerSecBonus += s.qiPerSecBonus * synMult;
    spoilsPct += s.spoilsPct;
  });

  return { power, qiPerSecBonus, spoilsPct, favoredCount };
}

/** Compendium bonus targets: the original items only, so new Phase 7 items never lower an old save's bonus. */
const LEGACY_FORGE_IDS = BASE_FORGE_RECIPES.map((r) => r.id);
const LEGACY_SCROLL_KEYS = BASE_SCROLL_RECIPES.map((r) => r.key);
const LEGACY_PILL_KEYS = ["qiPill", "breakPill", "demonPill", "meridianPill", "lotusIncense", "tribulationPill"];
export const LEGACY_COMPENDIUM_IDS = new Set<string>([
  ...LEGACY_RESOURCE_KEYS.map((k) => `res:${k}`),
  ...LEGACY_FORGE_IDS.map((k) => `recipe:${k}`),
  ...LEGACY_SCROLL_KEYS.map((k) => `scroll:${k}`),
  ...LEGACY_PILL_KEYS.map((k) => `pill:${k}`),
]);
export const TOTAL_COMPENDIUM_TARGETS =
  LEGACY_RESOURCE_KEYS.length + LEGACY_FORGE_IDS.length + LEGACY_SCROLL_KEYS.length + SECRET_GROVES.length + 6; // +6 pills

/** Discoveries that count toward the Compendium bonus (the original item set + groves etc.).
 *  Phase 7 items are tracked in the Journal's Life Skills collection instead. */
const counted = new WeakMap<string[], { of: number; n: number }>();
export function compendiumCount(discoveredIds: string[]): number {
  if (!discoveredIds) return 0;
  // Asked several times a tick, of a list that grows a few times a day.
  const known = counted.get(discoveredIds);
  if (known?.of === discoveredIds.length) return known.n;
  const n = discoveredIds.filter((id) => {
    const prefix = id.slice(0, id.indexOf(":"));
    if (prefix === "res" || prefix === "recipe" || prefix === "scroll" || prefix === "pill") {
      return LEGACY_COMPENDIUM_IDS.has(id);
    }
    // Only the counted set: the legacy items above and the Secret Groves (review: every hunted creature
    // counted too, so the bonus filled from hunting alone and the screen read "160/53").
    return prefix === "grove";
  }).length;
  counted.set(discoveredIds, { of: discoveredIds.length, n });
  return n;
}

export function getCompendiumMilestones(discoveredCount: number): {
  pct: number;
  powerMult: number;
  qiMult: number;
  gatherSpeedBonus: number;
} {
  const pct = Math.min(100, Math.round((discoveredCount / TOTAL_COMPENDIUM_TARGETS) * 100));
  const tiers = (pct >= 25 ? 1 : 0) + (pct >= 50 ? 1 : 0) + (pct >= 75 ? 1 : 0) + (pct >= 100 ? 1 : 0);
  return {
    pct,
    powerMult: 1 + tiers * 0.06,
    qiMult: 1 + tiers * 0.06,
    gatherSpeedBonus: tiers * 0.05,
  };
}

export function createInitialResources(): Record<ResourceKey, number> {
  return Object.fromEntries(Object.keys(RESOURCES).map((k) => [k, 0])) as Record<ResourceKey, number>;
}

export function createInitialScrolls(): Record<ScrollKey, number> {
  return Object.fromEntries(SCROLL_RECIPES.map((r) => [r.key, 0])) as Record<ScrollKey, number>;
}

export function createInitialSkillXp(): Record<IdleSkillId, number> {
  return {
    meditation: 0,
    tempering: 0,
    rites: 0,
    blade: 0,
    flyingsword: 0,
    spellcraft: 0,
    might: 0,
    ironbody: 0,
    vitality: 0,
    mining: 0,
    logging: 0,
    foraging: 0,
    fishing: 0,
    hunting: 0,
    alchemy: 0,
    forging: 0,
    scribing: 0,
    cooking: 0,
    farming: 0,
  };
}
