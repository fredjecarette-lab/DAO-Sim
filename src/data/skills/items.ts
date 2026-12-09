// Phase 7 materials from the new gathering skills, plus sell / offering values for every item.
// Each new item lists where it is used (`uses`) so nothing is a dead end.

import type { CropKey, PillKey, ResourceDef, ResourceKey, ScrollKey } from "../../types/game";
import { CROP_DEFS } from "./farming";
import { EXTRA_MATERIALS, SECOND_SPOT_TIERS } from "./secondSpots";

type NewDef = Omit<ResourceDef, "key"> & {
  /** Placeholder glyph until illustrated art exists. */
  glyph: string;
  /** Short "used for" line shown in the item sheet. */
  uses: string;
};

export const NEW_RESOURCE_DEFS: Partial<Record<ResourceKey, NewDef>> = {
  // --- Martial Path: hunting-ground materials (one per zone; forges that zone's gear line) ---
  mistfox_fang: { name: "Mist-Fox Fang", category: "Monster", tier: 1, color: "#8a8f96", glyph: "牙", desc: "A curved fang that leaves a curl of mist where it bites.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  jade_stag_antler: { name: "Jade Stag Antler", category: "Monster", tier: 1, color: "#4f9a7c", glyph: "角", desc: "Translucent antler shed by the stags of the valley fog.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  ironback_plate: { name: "Ironback Hide-Plate", category: "Monster", tier: 2, color: "#5d5a55", glyph: "甲", desc: "A plate of hide so dense it turns a novice's sword.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  bloodcrow_plume: { name: "Blood-Lotus Crow Plume", category: "Monster", tier: 2, color: "#8e2b2b", glyph: "翎", desc: "A crimson feather that smells faintly of lotus and rot.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  golem_heartstone: { name: "Golem Heartstone", category: "Monster", tier: 3, color: "#6b7b8a", glyph: "核", desc: "The cold, humming core that kept a stone guardian walking.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  frostfang_ivory: { name: "Frostfang Ivory", category: "Monster", tier: 3, color: "#a9c7d6", glyph: "冰", desc: "Ivory from the steppe's great frost wolves; it never warms.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  ashsteel_shard: { name: "Ash-Steel Shard", category: "Monster", tier: 4, color: "#4a4542", glyph: "鋼", desc: "A splinter of a blade from the old wars, quenched in ash.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  wyrm_ember_heart: { name: "Wyrm Ember-Heart", category: "Monster", tier: 5, color: "#c4421c", glyph: "焰", desc: "A coal that once beat inside a trench wyrm. Still warm.", uses: "Its ground’s gear line at the Forge, its region’s talisman" },
  abyssal_silk: { name: "Abyssal Silk", category: "Monster", tier: 5, color: "#4b2f5c", glyph: "絲", desc: "Night-black silk spun by things that live below the Velvet Abyss.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },
  storm_talon: { name: "Storm Talon", category: "Monster", tier: 6, color: "#5b6fa3", glyph: "爪", desc: "A roc talon that crackles when the weather turns.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },
  cloudsea_scale: { name: "Cloud-Sea Scale", category: "Monster", tier: 6, color: "#c9d4e0", glyph: "鱗", desc: "A pale scale from the creatures that swim the sea of clouds.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },
  fallen_star_core: { name: "Fallen-Star Core", category: "Monster", tier: 7, color: "#3c3f73", glyph: "星", desc: "A shard of a star that fell with the Starfall Court.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },
  pagoda_relic_shard: { name: "Pagoda Relic Shard", category: "Monster", tier: 8, color: "#a8853a", glyph: "塔", desc: "A fragment of the Nine-Heavens pagoda, inscribed with lost law.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },
  script_ash: { name: "Ash of Unwritten Pages", category: "Monster", tier: 8, color: "#2a2730", glyph: "燼", desc: "Grey ash from pages the Heavenly Script burned rather than finish.", uses: "Its ground’s gear line at the Forge, its region’s talisman, tempering" },

  // --- Mining ---------------------------------------------------------------
  spirit_crystal: { name: "Spirit Crystal", category: "Ore", tier: 3, color: "#2d7888", glyph: "晶", desc: "Spirit Stone essence pressed into clear crystal by the weight of the mountain.", uses: "Pills, gear, tools, tempering, acupoints" },
  cinnabar_ore: { name: "Cinnabar Ore", category: "Ore", tier: 5, color: "#9e2433", glyph: "丹", desc: "Blood-red ore from tunnels where the earth-fire runs close.", uses: "Gear, talismans, tempering" },
  chaos_ore: { name: "Primordial Chaos Ore", category: "Ore", tier: 8, color: "#3a2f4a", glyph: "混", desc: "Grey-violet ore from before heaven and earth parted, far heavier than it looks.", uses: "Chaos tools, top gear, tempering" },
  earth_marrow: { name: "Earth Marrow Gem", category: "Treasure", tier: 6, color: "#a46a10", glyph: "髓", desc: "Rare find: the golden marrow of a mountain, struck once in many thousand swings.", uses: "Chaos tools, acupoints, purifying a Metal root, offerings" },
  // --- Woodcutting ------------------------------------------------------------
  pine_resin: { name: "Resin-Pine Amber", category: "Timber", tier: 3, color: "#b0832b", glyph: "脂", desc: "Fragrant golden amber that binds talisman ink and opens the pores in steam.", uses: "Talismans, tempering, acupoints, Pine Grove spot" },
  spirit_peach: { name: "Thunder Spirit Peach", category: "Herb", tier: 4, color: "#c4646b", glyph: "桃", desc: "A peach ripened by lightning. Sweet, and it crackles on the tongue.", uses: "Cooking" },
  ghost_willow: { name: "Ghost Willow Bough", category: "Timber", tier: 5, color: "#6d7f78", glyph: "柳", desc: "Pale willow that sways without wind and whispers to the dead.", uses: "Gear, talismans" },
  wutong_wood: { name: "Phoenix Wutong Wood", category: "Timber", tier: 7, color: "#a4441a", glyph: "梧", desc: "Red-grained wood from the only tree a phoenix will rest upon.", uses: "Void tools, gear, talismans, Phoenix Roost spot" },
  phoenix_feather: { name: "Phoenix Tail Feather", category: "Treasure", tier: 7, color: "#d2541f", glyph: "羽", desc: "A feather still warm with rebirth flame. It never quite goes out.", uses: "Gear, talismans, Phoenix Roost spot" },
  world_tree_bark: { name: "World-Tree Bark", category: "Timber", tier: 8, color: "#55402a", glyph: "樹", desc: "Bark from a sapling of the tree said to hold up heaven.", uses: "Chaos tools, gear, talismans" },
  heartwood_seed: { name: "Heartwood Seed", category: "Treasure", tier: 6, color: "#3f6b3a", glyph: "種", desc: "Rare find: a seed with a slow green pulse, like a sleeping heart.", uses: "Purifying a Wood root, offerings, merchants" },
  // --- Herb Foraging ------------------------------------------------------------
  dew_grass: { name: "Morning Dew Grass", category: "Herb", tier: 1, color: "#5a9a5e", glyph: "露", desc: "Wild grass beaded at dawn with Qi-rich dew. The first herb a forager learns.", uses: "Pills, cooking, tempering, acupoints" },
  cloud_mushroom: { name: "Cloudcap Mushroom", category: "Herb", tier: 2, color: "#9b8a74", glyph: "菇", desc: "A soft white cap that grows where cloud mist settles on bamboo.", uses: "Pills, cooking, acupoints" },
  spirit_ginseng: { name: "Cliff Spirit Ginseng", category: "Herb", tier: 3, color: "#c49a5a", glyph: "參", desc: "Hundred-year ginseng clinging to sheer cliff ledges.", uses: "Pills, cooking, acupoints" },
  frost_lotus: { name: "Frost Lotus", category: "Herb", tier: 4, color: "#7fa9c4", glyph: "冰", desc: "A pale blue lotus that blooms only under ice.", uses: "Pills, talismans, tempering, acupoints" },
  flame_lily: { name: "Crater Flame Lily", category: "Herb", tier: 5, color: "#d2541f", glyph: "焰", desc: "A crater lily with petals of living fire.", uses: "Pills, cooking, tempering" },
  snow_lotus: { name: "Peak Snow Lotus", category: "Herb", tier: 6, color: "#dfe6ea", glyph: "雪", desc: "A sacred white lotus from above the cloud sea.", uses: "Pills, cooking, acupoints" },
  bloodvine: { name: "Nether Bloodvine", category: "Herb", tier: 7, color: "#7d2d37", glyph: "藤", desc: "A red vine that drinks blood-Qi from old battlefields.", uses: "Demonic pills, cooking" },
  dao_fruit: { name: "Dao Fruit", category: "Herb", tier: 8, color: "#d4a73a", glyph: "果", desc: "A golden fruit holding a sliver of the Great Dao. Most cultivators never taste one.", uses: "Pills, cooking, root purification" },
  ancient_lingzhi: { name: "Ten-Thousand-Year Lingzhi", category: "Treasure", tier: 6, color: "#8a3b2a", glyph: "芝", desc: "Rare find: the king of mushrooms, older than most sects.", uses: "Purifying a Fire root, offerings, merchants" },
  // --- Spirit Fishing -------------------------------------------------------------
  silver_minnow: { name: "Silver Spirit Minnow", category: "Fish", tier: 1, color: "#9fb3bd", glyph: "魚", desc: "A darting little fish that shimmers with Qi.", uses: "Cooking" },
  river_pearl: { name: "River Pearl", category: "Treasure", tier: 3, color: "#e8e1d0", glyph: "珠", desc: "A pearl from a spirit mussel, always cool to the touch.", uses: "Pills, gear, talismans, cooking" },
  jade_carp: { name: "Jade Carp", category: "Fish", tier: 2, color: "#3f9a7a", glyph: "鯉", desc: "Green-scaled carp from the old sect pond.", uses: "Cooking, acupoints" },
  mist_eel: { name: "Mist Lake Eel", category: "Fish", tier: 3, color: "#5b6670", glyph: "鰻", desc: "A slippery eel that breathes mist instead of water.", uses: "Pills, cooking" },
  jade_shell: { name: "Jade Clam Shell", category: "Treasure", tier: 3, color: "#68a58d", glyph: "貝", desc: "A clam shell layered like polished jade.", uses: "Talismans, merchants" },
  thunder_sturgeon: { name: "Thunder Sturgeon", category: "Fish", tier: 4, color: "#566a8a", glyph: "鱘", desc: "A huge fish that swims up lightning-struck rapids.", uses: "Cooking" },
  frostfin: { name: "Frostfin", category: "Fish", tier: 5, color: "#8fb8d6", glyph: "鱈", desc: "An ice-cold fish from a lake that never thaws.", uses: "Cooking" },
  dragon_koi: { name: "Dragon-Gate Koi", category: "Fish", tier: 6, color: "#c45a2a", glyph: "龍", desc: "A koi one leap away from becoming a dragon.", uses: "Cooking" },
  star_ray: { name: "Starlit Ray", category: "Fish", tier: 7, color: "#3d4a7a", glyph: "鰩", desc: "A ray whose back mirrors a night sky no one has charted.", uses: "Cooking, acupoints" },
  moon_pearl: { name: "Moonlight Pearl", category: "Treasure", tier: 7, color: "#e9e6f2", glyph: "月", desc: "A pearl that glows like the full moon, even at noon.", uses: "Pills, gear, talismans, acupoints" },
  void_angler: { name: "Void Angler", category: "Fish", tier: 8, color: "#2a2340", glyph: "淵", desc: "A fish that hunts in the gaps between realms.", uses: "Cooking" },
  turtle_shell: { name: "Ancient Turtle Shell", category: "Treasure", tier: 6, color: "#6b5a3a", glyph: "龜", desc: "Rare find: a shell that heaven itself carved with omens.", uses: "Purifying a Water root, offerings, merchants" },
  // --- Beast Hunting --------------------------------------------------------------
  game_meat: { name: "Spirit Game Meat", category: "Meat", tier: 1, color: "#9c4a3a", glyph: "肉", desc: "Lean, Qi-rich meat from spirit beasts.", uses: "Cooking" },
  frost_wolf_pelt: { name: "Frost Wolf Pelt", category: "Monster", tier: 3, color: "#c9d3d8", glyph: "狼", desc: "A thick white pelt that never thaws.", uses: "Gear, tempering" },
  wyrm_meat: { name: "Wyrm Haunch", category: "Meat", tier: 4, color: "#a43a24", glyph: "腿", desc: "Fiery wyrm meat that warms the dantian.", uses: "Cooking" },
  roc_feather: { name: "Thunder Roc Feather", category: "Monster", tier: 5, color: "#566a8a", glyph: "鵬", desc: "A storm-blue feather crackling with thunder Qi.", uses: "Gear, talismans" },
  qilin_horn: { name: "Qilin Horn", category: "Monster", tier: 6, color: "#b0832b", glyph: "麟", desc: "The auspicious horn of a highland qilin.", uses: "Gear, tempering, acupoints" },
  dragon_bone: { name: "Ancient Dragon Bone", category: "Monster", tier: 8, color: "#e3d6b8", glyph: "骨", desc: "Bone from the graveyard where true dragons go to die.", uses: "Gear, talismans, tempering, acupoints" },
  beast_egg: { name: "Spirit Beast Egg", category: "Treasure", tier: 6, color: "#d8c08a", glyph: "卵", desc: "Rare find: a spirit beast egg, warm to the touch; something inside stirs.", uses: "Purifying an Earth root, offerings, merchants" },

  // --- Gathering tiers 8-13: one new material per skill for each realm from Void Tribulation on ---
  // Mining
  nether_silver: { name: "Nether Silver", category: "Ore", tier: 6, color: "#6f6a86", glyph: "銀", desc: "Silver that grows like frost in the dark below the Velvet Abyss. It never tarnishes, only deepens.", uses: "Abyss gear line, Nether Silver tools, tempering" },
  storm_iron: { name: "Storm Iron", category: "Ore", tier: 6, color: "#4b5d7a", glyph: "霆", desc: "Iron from a crag the rocs strike nightly. Hammer it and it answers with a spark.", uses: "Roc Peaks gear line, tempering" },
  skystone: { name: "Cloud-Sea Skystone", category: "Ore", tier: 7, color: "#b9c6d3", glyph: "霄", desc: "Pale reef-stone that floats on cloud. Lighter than wood, harder than jade.", uses: "Skystone tools, talismans, tempering" },
  astral_gold: { name: "Starfall Astral Gold", category: "Ore", tier: 7, color: "#c9a64a", glyph: "金", desc: "Cold gold from the craters of fallen stars. It glows faintly when no one is looking.", uses: "Starfall gear line, talismans" },
  profound_iron: { name: "Nine-Heavens Profound Iron", category: "Ore", tier: 8, color: "#2f3138", glyph: "玄", desc: "Black iron that once anchored a pagoda to the earth. A thumb-sized lump weighs as much as a man.", uses: "Profound Iron tools, tempering" },
  origin_stone: { name: "Unwritten Origin Stone", category: "Ore", tier: 8, color: "#d8d2c4", glyph: "源", desc: "Raw stone from where the Heavenly Script stops. Nothing has been decided about it yet.", uses: "Unwritten gear line, Origin tools" },
  // Woodcutting
  nether_cypress: { name: "Nether Cypress", category: "Timber", tier: 6, color: "#3e3a4f", glyph: "柏", desc: "Cypress that grows downward toward an absent sky. Its smoke hides the living from the dead.", uses: "Nether Silver tools, talismans" },
  storm_pine: { name: "Storm Pine Heartwood", category: "Timber", tier: 6, color: "#6b6a4a", glyph: "松", desc: "Pine heartwood ringed with lightning scars, one for every storm it outlived.", uses: "Talismans, cooking smoke" },
  cloudwood: { name: "Floating Cloudwood", category: "Timber", tier: 7, color: "#dfe3e8", glyph: "雲", desc: "Timber from groves that root in drifting cloud. It weighs less than its own shadow.", uses: "Cloud Sea gear line, Skystone tools" },
  moon_osmanthus: { name: "Moon Osmanthus Bough", category: "Timber", tier: 7, color: "#d9b85c", glyph: "桂", desc: "A bough of the osmanthus planted to scent the moon. Its golden blossoms flavour wine and ink alike.", uses: "Cooking, talismans" },
  fusang_wood: { name: "Fusang Sunwood", category: "Timber", tier: 8, color: "#c4561e", glyph: "扶", desc: "Wood from the tree where the ten suns rested. Warm at midnight, hot at noon.", uses: "Relic Ruins gear line, Profound Iron tools" },
  jianmu_wood: { name: "Jianmu Ladder-Wood", category: "Timber", tier: 8, color: "#5a7a3a", glyph: "建", desc: "Wood from the ladder-tree the gods climbed between worlds. It still points up.", uses: "Origin tools, talismans" },
  // Herb Foraging
  dreamshade: { name: "Velvet Dreamshade", category: "Herb", tier: 6, color: "#7a4f8e", glyph: "夢", desc: "A violet leaf that shows each forager a different garden. Bitter, and full of visions.", uses: "Pills, cooking, talismans" },
  thunder_moss: { name: "Thunder Moss", category: "Herb", tier: 6, color: "#5f7d4a", glyph: "苔", desc: "Moss that grows only where lightning has struck twice. It tingles on the tongue.", uses: "Pills, cooking" },
  cloud_fern: { name: "Cloud-Sea Fern", category: "Herb", tier: 7, color: "#9cc7b4", glyph: "蕨", desc: "A fern rooted in cloud that drinks the dew of heaven. Crisp, cool, faintly sweet.", uses: "Cooking, pills" },
  star_grass: { name: "Seven-Star Grass", category: "Herb", tier: 7, color: "#8fa0d8", glyph: "斗", desc: "Each blade holds seven pale stars at its tip. Alchemists grind them; scribes mix them into ink.", uses: "Pills, talismans, cooking" },
  nine_leaf_grass: { name: "Nine-Leaf Immortal Grass", category: "Herb", tier: 8, color: "#3f9a5a", glyph: "九", desc: "An immortal's herb gone wild in a ruined garden. One leaf for each heaven.", uses: "Pills, cooking" },
  blank_blossom: { name: "Unwritten Blossom", category: "Herb", tier: 8, color: "#f1ede4", glyph: "白", desc: "A flower with no colour yet. Whatever you brew or write with it becomes a little more true.", uses: "Pills, talismans, cooking" },
  // Spirit Fishing
  lanternfish: { name: "Abyss Lanternfish", category: "Fish", tier: 6, color: "#4a5a8a", glyph: "燈", desc: "A small black fish with a light on its brow. It swims up to meet the hook.", uses: "Cooking" },
  storm_salmon: { name: "Storm-Leap Salmon", category: "Fish", tier: 6, color: "#c06e5a", glyph: "鮭", desc: "A salmon that leaps waterfalls through lightning and comes down shining.", uses: "Cooking" },
  cloud_jelly: { name: "Cloud-Sea Jellyfish", category: "Fish", tier: 7, color: "#cfdbe8", glyph: "蜇", desc: "A drifting jelly of cloud and Qi. Sliced thin, it is the Upper Realm's favourite cold dish.", uses: "Cooking" },
  star_carp: { name: "Heavenly River Star Carp", category: "Fish", tier: 7, color: "#6c7fc4", glyph: "辰", desc: "A carp from the river of stars. Its scales map a constellation no two alike.", uses: "Cooking" },
  kun_fry: { name: "Kun Fry", category: "Fish", tier: 8, color: "#2e4a6a", glyph: "鯤", desc: "A fish of the Northern Dark. Given ten thousand years it would rise as a Peng and darken the sky.", uses: "Cooking, pills" },
  ink_koi: { name: "Unwritten Ink Koi", category: "Fish", tier: 8, color: "#1f1c24", glyph: "墨", desc: "A koi of living ink that swam out of a half-written page. It leaves words where it passes.", uses: "Cooking, talismans" },
  // Beast Hunting
  nether_hide: { name: "Nether Panther Hide", category: "Monster", tier: 6, color: "#2d2633", glyph: "豹", desc: "Hide of a shadow panther. Hold it up and your hand vanishes.", uses: "Talismans, tempering" },
  kui_hide: { name: "Thunder Kui Hide", category: "Monster", tier: 6, color: "#5a5f6e", glyph: "夔", desc: "Hide of the one-legged Kui. Stretched on a drum, it can be heard five hundred li away.", uses: "Talismans, tempering" },
  cloud_ambergris: { name: "Cloud-Whale Ambergris", category: "Treasure", tier: 6, color: "#c8b48a", glyph: "涎", desc: "What the cloud whales leave behind. Its smoke steadies the hand and clears the mind.", uses: "Pills, talismans" },
  astral_horn: { name: "Constellation Beast Horn", category: "Monster", tier: 7, color: "#7b86c8", glyph: "宿", desc: "A horn shed by a beast that stepped down from the star charts.", uses: "Tempering" },
  pixiu_claw: { name: "Pixiu Treasure-Claw", category: "Monster", tier: 8, color: "#b8953a", glyph: "貔", desc: "A claw of the beast that eats gold and gives nothing back. Fortune clings to it.", uses: "Talismans, tempering" },
  hundun_heart: { name: "Hundun Heart", category: "Monster", tier: 8, color: "#4a3a5a", glyph: "沌", desc: "The heart of a faceless chaos beast. It beats in no rhythm anyone has written.", uses: "Pills, tempering" },
  thunder_haunch: { name: "Thunder-Beast Haunch", category: "Meat", tier: 6, color: "#8a4a3a", glyph: "膀", desc: "Dense meat that crackles on the grill. Hunters say it makes the arm stronger for a day.", uses: "Cooking" },
  celestial_venison: { name: "Celestial Venison", category: "Meat", tier: 7, color: "#b06a5a", glyph: "鹿", desc: "Meat of a star-born beast, rich enough to feed an immortal's banquet.", uses: "Cooking" },
  // --- Extra and hidden gathering spots, by region (skills/secondSpots.ts); hidden treasures one tier up ---
  ...Object.fromEntries(
    EXTRA_MATERIALS.map(({ region, hidden, material: m }) => [
      m.key,
      { name: m.name, category: m.category, tier: Math.min(8, SECOND_SPOT_TIERS[region] + (hidden ? 1 : 0)), color: m.color, glyph: m.glyph, desc: m.desc, uses: m.uses },
    ])
  ),
};

export const NEW_RESOURCES: Partial<Record<ResourceKey, ResourceDef>> = Object.fromEntries(
  (Object.entries(NEW_RESOURCE_DEFS) as [ResourceKey, NewDef][]).map(([key, d]) => [
    key,
    { key, name: d.name, category: d.category, tier: d.tier, desc: d.desc, color: d.color },
  ])
);

/** Placeholder glyph for an item without art yet. */
export function resourceGlyph(key: ResourceKey): string | undefined {
  return NEW_RESOURCE_DEFS[key]?.glyph;
}

// --- Values ---------------------------------------------------------------------

/** Spirit Stones a city merchant pays per item, by tier (index = tier). */
export const SELL_PRICE_BY_TIER = [0, 2, 4, 8, 14, 22, 34, 50, 75];
/** Devotion / Dao Rites XP per item offered, by tier. */
export const OFFER_VALUE_BY_TIER = [0, 3, 6, 10, 15, 22, 32, 45, 64];

/** Rare finds and treasures sell for more. */
const TREASURE_MULT = 3;

export function resourceSellPrice(def: ResourceDef | undefined): number {
  if (!def) return 1;
  const base = SELL_PRICE_BY_TIER[Math.max(1, Math.min(8, def.tier))] ?? 2;
  return def.category === "Treasure" ? base * TREASURE_MULT : base;
}

export function resourceOfferValue(def: ResourceDef | undefined): number {
  if (!def) return 1;
  const base = OFFER_VALUE_BY_TIER[Math.max(1, Math.min(8, def.tier))] ?? 3;
  return def.category === "Treasure" ? base * TREASURE_MULT : base;
}

/** Garden herbs: the founding three keep their old values; later crops follow their tier. */
const herbValue = (byTier: number[], founding: Partial<Record<CropKey, number>>) =>
  Object.fromEntries(
    (Object.keys(CROP_DEFS) as CropKey[]).map((k) => [
      k,
      founding[k] ?? byTier[Math.min(8, 1 + Math.round((CROP_DEFS[k].tier * 7) / 13))],
    ])
  ) as Record<CropKey, number>;
export const HERB_OFFER_VALUE: Record<CropKey, number> = herbValue(OFFER_VALUE_BY_TIER, { grass: 3, lotus: 8, orchid: 8 });
export const HERB_SELL_PRICE: Record<CropKey, number> = herbValue(SELL_PRICE_BY_TIER, { grass: 2, lotus: 6, orchid: 6 });

/** Pills and talismans offered at the shrine. */
export function pillOfferValue(_key: PillKey, reqSkillLevel: number): number {
  return 12 + Math.round(reqSkillLevel * 0.9);
}
export function scrollOfferValue(_key: ScrollKey, reqSkillLevel: number): number {
  return 10 + Math.round(reqSkillLevel * 0.8);
}
