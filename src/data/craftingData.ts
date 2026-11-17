import {
  Companion,
  EquipSlot,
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

export const RESOURCES: Record<ResourceKey, ResourceDef> = {
  copper_ore: {
    key: "copper_ore",
    name: "Spirit Copper Ore",
    category: "Ore",
    tier: 1,
    desc: "Ductile spirit-infused copper mined from shallow mountain veins.",
    color: "#b36b2c",
  },
  cold_iron: {
    key: "cold_iron",
    name: "Cold Iron Ore",
    category: "Ore",
    tier: 2,
    desc: "Frost-tempered ore prized by swordsmiths for flying blades.",
    color: "#4a6c7a",
  },
  starsteel: {
    key: "starsteel",
    name: "Astral Starsteel",
    category: "Ore",
    tier: 3,
    desc: "Meteoric alloy shimmering with condensed starlight Qi.",
    color: "#593b8b",
  },
  heaven_jade: {
    key: "heaven_jade",
    name: "Nine-Heavens Jade",
    category: "Ore",
    tier: 4,
    desc: "Immortal mineral crystallized inside ancient dragon veins.",
    color: "#1b7a58",
  },
  spirit_quartz: {
    key: "spirit_quartz",
    name: "Spirit Quartz",
    category: "Arcane",
    tier: 1,
    desc: "Translucent crystal used in talisman cores and jade pendants.",
    color: "#2d7888",
  },
  runic_sand: {
    key: "runic_sand",
    name: "Cinnabar Runic Sand",
    category: "Arcane",
    tier: 2,
    desc: "Ground crimson cinnabar mixed into talisman ink.",
    color: "#9e2433",
  },
  spirit_bamboo: {
    key: "spirit_bamboo",
    name: "Cloudpeak Bamboo",
    category: "Timber",
    tier: 1,
    desc: "Flexible emerald bamboo for scroll shafts and starter scabbards.",
    color: "#28784f",
  },
  ironwood: {
    key: "ironwood",
    name: "Black Ironwood",
    category: "Timber",
    tier: 2,
    desc: "Dense dark timber resilient enough to channel sword Qi.",
    color: "#5a4632",
  },
  thunder_wood: {
    key: "thunder_wood",
    name: "Thunder-Peach Wood",
    category: "Timber",
    tier: 3,
    desc: "Heartwood struck by heavenly lightning, brimming with yang fury.",
    color: "#a46a10",
  },
  immortal_wood: {
    key: "immortal_wood",
    name: "Immortal Mulberry",
    category: "Timber",
    tier: 4,
    desc: "Ancient spirit bark used for celestial scrolls and sovereign staves.",
    color: "#7a5218",
  },
  beast_hide: {
    key: "beast_hide",
    name: "Spirit Beast Hide",
    category: "Monster",
    tier: 1,
    desc: "Supple hide cured into combat robes and scroll bindings.",
    color: "#805a3b",
  },
  spirit_ink: {
    key: "spirit_ink",
    name: "Shadow-Fox Ink",
    category: "Arcane",
    tier: 1,
    desc: "Concentrated essence ground for talismans and sword manuals.",
    color: "#36302a",
  },
  beast_core: {
    key: "beast_core",
    name: "Demon-Beast Core",
    category: "Monster",
    tier: 2,
    desc: "Condensed inner core harvested from armored spirit beasts.",
    color: "#9e2433",
  },
  dragon_scale: {
    key: "dragon_scale",
    name: "Crimson Wyrm Scale",
    category: "Monster",
    tier: 3,
    desc: "Indestructible scale shed by subterranean flame wyrms.",
    color: "#9c2f24",
  },
  demon_core: {
    key: "demon_core",
    name: "Abyssal Fiend Core",
    category: "Monster",
    tier: 3,
    desc: "Pulsing dark core radiating ferocious demonic Qi.",
    color: "#593b8b",
  },
  void_essence: {
    key: "void_essence",
    name: "Void Crystal Essence",
    category: "Arcane",
    tier: 4,
    desc: "Rare spatial dust distilled from void-tier ruins.",
    color: "#452d6e",
  },
  refining_essence: {
    key: "refining_essence",
    name: "Refining Essence",
    category: "Arcane",
    tier: 2,
    desc: "Salvaged from dismantled gear to temper weapons (+1 to +10).",
    color: "#a46a10",
  },
};

export const RESOURCE_LIST: ResourceDef[] = Object.values(RESOURCES);

export const GATHERING_NODES: GatheringNodeDef[] = [
  // Mining
  {
    id: "mine_copper",
    skill: "mining",
    name: "Spirit Copper Seam",
    reqLevel: 1,
    durationMs: 3200,
    xp: 14,
    primaryDrop: { key: "copper_ore", min: 1, max: 3 },
    bonusDrop: { key: "spirit_quartz", chance: 0.25, min: 1, max: 1 },
    desc: "Shallow cliffside vein rich in Spirit Copper and stray quartz.",
  },
  {
    id: "mine_iron",
    skill: "mining",
    name: "Frost-Mist Cold Iron Vein",
    reqLevel: 4,
    durationMs: 4600,
    xp: 26,
    primaryDrop: { key: "cold_iron", min: 1, max: 2 },
    bonusDrop: { key: "runic_sand", chance: 0.3, min: 1, max: 2 },
    desc: "Chilled subterranean seam yielding Cold Iron and Cinnabar Sand.",
  },
  {
    id: "mine_starsteel",
    skill: "mining",
    name: "Astral Starsteel Crater",
    reqLevel: 10,
    durationMs: 6500,
    xp: 48,
    primaryDrop: { key: "starsteel", min: 1, max: 2 },
    bonusDrop: { key: "dragon_scale", chance: 0.16, min: 1, max: 1 },
    desc: "Fallen star-metal crater bathed in midnight celestial Qi.",
  },
  {
    id: "mine_heaven_jade",
    skill: "mining",
    name: "Nine-Heavens Dragon Vein",
    reqLevel: 18,
    durationMs: 8800,
    xp: 85,
    primaryDrop: { key: "heaven_jade", min: 1, max: 2 },
    bonusDrop: { key: "void_essence", chance: 0.22, min: 1, max: 1 },
    desc: "Ancestral spirit lode guarded by dense primordial pressure.",
  },

  // Logging
  {
    id: "log_bamboo",
    skill: "logging",
    name: "Cloudpeak Bamboo Grove",
    reqLevel: 1,
    durationMs: 2800,
    xp: 12,
    primaryDrop: { key: "spirit_bamboo", min: 1, max: 3 },
    bonusDrop: { key: "spirit_ink", chance: 0.2, min: 1, max: 1 },
    desc: "Verdant stalks ideal for talisman scroll rods and light gear.",
  },
  {
    id: "log_ironwood",
    skill: "logging",
    name: "Black Ironwood Ridge",
    reqLevel: 4,
    durationMs: 4400,
    xp: 24,
    primaryDrop: { key: "ironwood", min: 1, max: 2 },
    bonusDrop: { key: "spirit_quartz", chance: 0.22, min: 1, max: 1 },
    desc: "Ancient dark-barked trees harder than mortal bronze.",
  },
  {
    id: "log_thunderwood",
    skill: "logging",
    name: "Thunder-Peach Sanctuary",
    reqLevel: 10,
    durationMs: 6200,
    xp: 46,
    primaryDrop: { key: "thunder_wood", min: 1, max: 2 },
    bonusDrop: { key: "runic_sand", chance: 0.25, min: 1, max: 2 },
    desc: "Sacred peach-trees tempered by heavenly tribulation arcs.",
  },
  {
    id: "log_immortal",
    skill: "logging",
    name: "Immortal Mulberry Canopy",
    reqLevel: 18,
    durationMs: 8500,
    xp: 82,
    primaryDrop: { key: "immortal_wood", min: 1, max: 2 },
    bonusDrop: { key: "void_essence", chance: 0.2, min: 1, max: 1 },
    desc: "Golden-veined boughs humming with thousand-year spiritual vigor.",
  },

  // Hunting / Wilds Foraging
  {
    id: "hunt_fox",
    skill: "hunting",
    name: "Misty Valley Spirit Beasts",
    reqLevel: 1,
    durationMs: 3400,
    xp: 15,
    primaryDrop: { key: "beast_hide", min: 1, max: 2 },
    bonusDrop: { key: "spirit_ink", chance: 0.45, min: 1, max: 2 },
    desc: "Track agile mist-foxes and spirit stags for hides and ink glands.",
  },
  {
    id: "hunt_boar",
    skill: "hunting",
    name: "Iron-Back Beast Ravine",
    reqLevel: 5,
    durationMs: 4800,
    xp: 28,
    primaryDrop: { key: "beast_core", min: 1, max: 2 },
    bonusDrop: { key: "beast_hide", chance: 0.5, min: 1, max: 2 },
    desc: "Hunt armored spirit beasts bearing condensed inner cores.",
  },
  {
    id: "hunt_wyrm",
    skill: "hunting",
    name: "Crimson Wyrm Gorge",
    reqLevel: 11,
    durationMs: 6800,
    xp: 52,
    primaryDrop: { key: "dragon_scale", min: 1, max: 2 },
    bonusDrop: { key: "demon_core", chance: 0.35, min: 1, max: 1 },
    desc: "Skirmish lesser flame wyrms for scales and fiery cores.",
  },
  {
    id: "hunt_void",
    skill: "hunting",
    name: "Abyssal Rift Outskirts",
    reqLevel: 19,
    durationMs: 9000,
    xp: 90,
    primaryDrop: { key: "void_essence", min: 1, max: 2 },
    bonusDrop: { key: "demon_core", chance: 0.45, min: 1, max: 2 },
    desc: "Reap void-touched fiends prowling the fracture between realms.",
  },
];

export const FORGE_RECIPES: ForgeRecipeDef[] = [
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
    desc: "Lightweight bamboo-core sword inlaid with Spirit Copper.",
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
    desc: "Stitched spirit-beast hide offering steady Qi insulation.",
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
    desc: "Simple storage ring set with shimmering quartz.",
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
    desc: "Keen Cold-Iron sword humming with crisp frost intent.",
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
    desc: "Woven with Cold-Iron threads to deflect spirit backlash.",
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
    desc: "Carved hairpin favored by inner-court beauties and tacticians.",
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
    desc: "Heavy crescent polearm inlaid with a pulsing beast core.",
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
    desc: "Overlapping wyrm scales that drink ambient spirit fire.",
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
    desc: "Subtle bronze bell resonating with demonic and courtly intrigue.",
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
    desc: "Crackling heavenly sword forged from tribulation peachwood and starsteel.",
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
    desc: "Embroidered with lightning sigils that stabilize Nascent Soul tribulations.",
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
    desc: "A storm-forged glaive of thunder-struck peach wood bound in starsteel.",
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
    desc: "Sovereign seal radiating imperial majesty across nearby domains.",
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
    desc: "Immortal-tier divine blade capable of cleaving realm barriers.",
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
    desc: "Flowing immortal silk woven from mulberry essence and void dust.",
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
    desc: "Primordial chime echoing across cycles of reincarnation.",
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
    desc: "Qingyun Guild blueprint: an ivory-ribbed scholar fan hiding razor Qi threads.",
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
    desc: "Jade Harbor Guild blueprint: curved sea-iron blade favored by caravan marshals.",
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
    desc: "Cinnabar Valley blueprint: resonant bronze censer that purifies meridians and alchemy fumes.",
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
    desc: "Starfall Citadel blueprint: woven midnight silk threaded with meteorite dust.",
  },
];

export const SCROLL_RECIPES: ScrollDef[] = [
  {
    key: "shieldTalisman",
    name: "Jade Bell Shield Talisman",
    kind: "combat",
    minWorkshopLevel: 0,
    reqSkillLevel: 1,
    xp: 30,
    materials: { spirit_bamboo: 2, spirit_ink: 1 },
    costStones: 14,
    desc: "Combat: Absorbs the enemy's next strike and restores 18% Max HP.",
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
    desc: "Combat: Unleashes condensed sword-lightning for 1.65x Party Power damage.",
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
    desc: "Combat: Strikes for 1.25x Power and drains 35% of damage dealt as HP.",
  },
  {
    key: "breakTalisman",
    name: "Heaven-Stabilizing Ward",
    kind: "utility",
    minWorkshopLevel: 1,
    reqSkillLevel: 2,
    xp: 40,
    materials: { spirit_quartz: 2, spirit_ink: 2, runic_sand: 1 },
    costStones: 45,
    desc: "Utility: Adds +16% Breakthrough Success to your next ascension. One is also required for every breakthrough from Golden Core on.",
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
    desc: "Utility: Instantly channels +40% Max Qi and grants +1 Dao Insight Point.",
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
    desc: "Companion Gift: Grants +1 Companion Level, +6 Affection, and +5 Trust.",
  },
];

export const SECRET_GROVES: SecretGroveDef[] = [
  {
    id: "grove_mist_den",
    name: "Misty Bamboo Beast-Den",
    tierLabel: "Tier I · Repeatable Farm",
    enemyName: "Nine-Tail Ironclaw Fox",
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
    gearDropChance: 0.25,
    gearDropTier: 1,
    desc: "Repeatable beast lair ideal for farming early hides, ink, and copper ore.",
  },
  {
    id: "grove_cold_cavern",
    name: "Ancient Cold-Iron Cavern",
    tierLabel: "Tier II · Ore & Core Hunt",
    enemyName: "Frost-Armored Stone Golem",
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
    gearDropChance: 0.32,
    gearDropTier: 2,
    desc: "Frozen quarry guarding Cold Iron seams and Spirit-grade forged relics.",
  },
  {
    id: "grove_wyrm_trench",
    name: "Crimson Wyrm Trench",
    tierLabel: "Tier III · Scale & Starsteel",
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
    gearDropChance: 0.38,
    gearDropTier: 3,
    desc: "Molten fissure yielding Wyrm Scales, Starsteel, and Earth-grade gear.",
  },
  {
    id: "grove_immortal_ruins",
    name: "Nine-Heavens Relic Ruins",
    tierLabel: "Tier IV · Immortal Materials",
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
    gearDropChance: 0.45,
    gearDropTier: 4,
    desc: "Shattered celestial vault dropping Immortal-tier crafting treasures.",
  },
];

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
    desc: "Automatically harvests ripe herbs, replants your selected seed, and waters plots every cycle.",
  },
  {
    id: "mining",
    name: "Vein & Quarry Overseer",
    roleLabel: "Passive Ores",
    desc: "Collects bonus Copper, Cold Iron, and Quartz every 10s (scales with Mining level).",
  },
  {
    id: "wilds",
    name: "Bamboo & Hunt Warden",
    roleLabel: "Passive Timber/Hides",
    desc: "Gathers bonus Spirit Bamboo, Ironwood, Beast Hides, and Ink every 10s.",
  },
  {
    id: "workshop",
    name: "Forge & Scribe Steward",
    roleLabel: "+20% Speed & Quality",
    desc: "Speeds up active gathering by 20% and boosts Forge Quality & Double-Craft odds.",
  },
];

// XP Curve: Level 1 at 0 XP, smoothly rising
export function getIdleSkillLevel(xp: number): number {
  let lvl = 1;
  let threshold = 60;
  let remaining = Math.max(0, xp);
  while (remaining >= threshold && lvl < 99) {
    remaining -= threshold;
    lvl += 1;
    threshold = Math.round(60 * Math.pow(1.22, lvl - 1));
  }
  return lvl;
}

export function getIdleSkillProgress(xp: number): {
  level: number;
  currentXp: number;
  nextXp: number;
  pct: number;
} {
  let level = 1;
  let threshold = 60;
  let remaining = Math.max(0, xp);
  while (remaining >= threshold && level < 99) {
    remaining -= threshold;
    level += 1;
    threshold = Math.round(60 * Math.pow(1.22, level - 1));
  }
  return {
    level,
    currentXp: Math.floor(remaining),
    nextXp: threshold,
    pct: level >= 99 ? 100 : Math.min(100, (remaining / threshold) * 100),
  };
}

export const RARITY_MULT: Record<GearRarity, number> = {
  Common: 1.0,
  Spirit: 1.25,
  Earth: 1.55,
  Heaven: 2.0,
  Immortal: 2.6,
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
    badge: "border-[#d8c08a] bg-[#f9efdc] text-[#8a570b]",
    border: "#a46a10",
    text: "#a46a10",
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
};

export function rollGearRarity(
  forgeBuildingLvl: number,
  forgingSkillLvl: number,
  stewardActive: boolean,
  rareBonus = 0
): GearRarity {
  const luck =
    forgeBuildingLvl * 0.04 +
    forgingSkillLvl * 0.015 +
    (stewardActive ? 0.08 : 0) +
    rareBonus;
  const roll = Math.random();
  if (roll < Math.min(0.16, Math.max(0, luck - 0.36))) return "Immortal";
  if (roll < Math.min(0.32, Math.max(0.01, luck - 0.14))) return "Heaven";
  if (roll < Math.min(0.52, 0.06 + luck * 0.65)) return "Earth";
  if (roll < Math.min(0.78, 0.24 + luck * 0.8)) return "Spirit";
  return "Common";
}

export function createGearInstance(
  recipe: ForgeRecipeDef,
  rarity: GearRarity
): GearInstance {
  const mult = RARITY_MULT[rarity];
  return {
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
    },
    createdAt: Date.now(),
  };
}

export function getEffectiveGearStats(gear: GearInstance): GearStats {
  const temperMult = 1 + gear.temperLevel * 0.12;
  return {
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

export function computeProtagonistGearBonuses(
  protagonistGear: Partial<Record<EquipSlot, string>>,
  inventoryGear: GearInstance[]
): GearStats {
  const totals: GearStats = {
    power: 0,
    qiPerSecBonus: 0,
    tapQiBonus: 0,
    breakBonus: 0,
    critChanceBonus: 0,
    lifestealPct: 0,
    spoilsPct: 0,
  };
  (["weapon", "armor", "treasure"] as EquipSlot[]).forEach((slot) => {
    const uid = protagonistGear[slot];
    if (!uid) return;
    const item = inventoryGear.find((g) => g.uid === uid);
    if (!item) return;
    const s = getEffectiveGearStats(item);
    totals.power += s.power;
    totals.qiPerSecBonus += s.qiPerSecBonus;
    totals.tapQiBonus += s.tapQiBonus;
    totals.breakBonus += s.breakBonus;
    totals.critChanceBonus += s.critChanceBonus;
    totals.lifestealPct += s.lifestealPct;
    totals.spoilsPct += s.spoilsPct;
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

export const TOTAL_COMPENDIUM_TARGETS =
  RESOURCE_LIST.length + FORGE_RECIPES.length + SCROLL_RECIPES.length + SECRET_GROVES.length + 6; // +6 pills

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
  return {
    copper_ore: 0,
    cold_iron: 0,
    starsteel: 0,
    heaven_jade: 0,
    spirit_quartz: 0,
    runic_sand: 0,
    spirit_bamboo: 0,
    ironwood: 0,
    thunder_wood: 0,
    immortal_wood: 0,
    beast_hide: 0,
    spirit_ink: 0,
    beast_core: 0,
    dragon_scale: 0,
    demon_core: 0,
    void_essence: 0,
    refining_essence: 0,
  };
}

export function createInitialScrolls(): Record<ScrollKey, number> {
  return {
    shieldTalisman: 0,
    lightningScroll: 0,
    bloodSeal: 0,
    breakTalisman: 0,
    spiritArrayScroll: 0,
    companionManual: 0,
  };
}

export function createInitialSkillXp(): Record<IdleSkillId, number> {
  return {
    mining: 0,
    logging: 0,
    hunting: 0,
    forging: 0,
    scribing: 0,
  };
}
