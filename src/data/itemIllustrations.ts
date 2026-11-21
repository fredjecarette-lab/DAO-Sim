import {
  CropKey,
  EquipSlot,
  PillKey,
  ResourceDef,
  ResourceKey,
  ScrollKey,
} from "../types/game";

export const ITEM_ART = {
  grass: "/src/assets/images/item_spirit_grass_1794996991478.webp",
  lotus: "/src/assets/images/item_jade_lotus_1794996992006.webp",
  orchid: "/src/assets/images/item_blood_orchid_1794996993001.webp",
  qiPill: "/src/assets/images/item_qi_pill_1794996993262.webp",
  breakPill: "/src/assets/images/item_breakthrough_elixir_1794996993797.webp",
  demonPill: "/src/assets/images/item_blood_pill_1794996994141.webp",
  lotusIncense: "/src/assets/images/item_lotus_incense_1794996994467.webp",
  ore: "/src/assets/images/item_spirit_ore_1794996995928.webp",
  timber: "/src/assets/images/item_spirit_timber_1794996996257.webp",
  arcane: "/src/assets/images/item_arcane_crystal_1794996996059.webp",
  monster: "/src/assets/images/item_monster_core_1794996998523.webp",
  weapon: "/src/assets/images/item_spirit_sword_1794996998520.webp",
  armor: "/src/assets/images/item_dao_vestments_1794996998059.webp",
  talisman: "/src/assets/images/item_talisman_relic_1794997000052.webp",
} as const;

/**
 * Phase 7 items (life-skill materials, new pills/talismans, dishes, tools, spirit pets).
 * They show a parchment glyph tile until art exists: drop an image path here, e.g.
 *   "res:dew_grass": "/src/assets/images/item_dew_grass.jpg",
 *   "dish:jade_carp_soup": "...", "tool:tool_mining_1": "...", "pet:pet_mining": "..."
 * and it appears everywhere with no other change.
 */
export const NEW_ITEM_ART: Record<string, string> = {};

/** Original items that keep their illustrated art (everything else uses NEW_ITEM_ART / placeholders). */
const LEGACY_PILLS = new Set(["qiPill", "breakPill", "demonPill", "meridianPill", "lotusIncense", "tribulationPill"]);
const LEGACY_SCROLLS = new Set(["shieldTalisman", "lightningScroll", "bloodSeal", "breakTalisman", "spiritArrayScroll", "companionManual"]);
const LEGACY_RESOURCES = new Set([
  "copper_ore", "cold_iron", "starsteel", "heaven_jade", "spirit_quartz", "runic_sand", "spirit_bamboo", "ironwood",
  "thunder_wood", "immortal_wood", "beast_hide", "spirit_ink", "beast_core", "dragon_scale", "demon_core",
  "void_essence", "refining_essence",
]);

/** Art for an item id like "res:dew_grass", or undefined → placeholder tile. */
export function getNewItemArt(prefix: "res" | "pill" | "scroll" | "dish" | "tool" | "pet", key: string): string | undefined {
  return NEW_ITEM_ART[`${prefix}:${key}`];
}

export function isLegacyItem(prefix: "res" | "pill" | "scroll", key: string): boolean {
  if (prefix === "res") return LEGACY_RESOURCES.has(key);
  if (prefix === "pill") return LEGACY_PILLS.has(key);
  return LEGACY_SCROLLS.has(key);
}

export function getCropIllustration(key: CropKey): string {
  switch (key) {
    case "lotus":
      return ITEM_ART.lotus;
    case "orchid":
      return ITEM_ART.orchid;
    case "grass":
    default:
      return ITEM_ART.grass;
  }
}

export function getPillIllustration(key: PillKey): string {
  switch (key) {
    case "breakPill":
    case "tribulationPill":
      return ITEM_ART.breakPill;
    case "demonPill":
      return ITEM_ART.demonPill;
    case "lotusIncense":
      return ITEM_ART.lotusIncense;
    case "qiPill":
    case "meridianPill":
    default:
      return ITEM_ART.qiPill;
  }
}

export function getPillImageFilter(key: PillKey): string | undefined {
  if (key === "meridianPill") {
    return "hue-rotate(28deg) saturate(1.12) contrast(1.04)";
  }
  if (key === "tribulationPill") {
    return "hue-rotate(-14deg) saturate(1.15) contrast(1.06)";
  }
  return undefined;
}

export function getResourceIllustration(
  key: ResourceKey,
  category?: ResourceDef["category"]
): string {
  if (category === "Ore") return ITEM_ART.ore;
  if (category === "Timber") return ITEM_ART.timber;
  if (category === "Monster") return ITEM_ART.monster;
  if (category === "Arcane") return ITEM_ART.arcane;

  if (
    key === "copper_ore" ||
    key === "cold_iron" ||
    key === "starsteel" ||
    key === "heaven_jade"
  ) {
    return ITEM_ART.ore;
  }
  if (
    key === "spirit_bamboo" ||
    key === "ironwood" ||
    key === "thunder_wood" ||
    key === "immortal_wood"
  ) {
    return ITEM_ART.timber;
  }
  if (
    key === "beast_hide" ||
    key === "beast_core" ||
    key === "dragon_scale" ||
    key === "demon_core"
  ) {
    return ITEM_ART.monster;
  }
  return ITEM_ART.arcane;
}

export function getGearIllustration(slot: EquipSlot): string {
  switch (slot) {
    case "weapon":
      return ITEM_ART.weapon;
    case "armor":
      return ITEM_ART.armor;
    case "treasure":
    default:
      return ITEM_ART.talisman;
  }
}

export function getScrollIllustration(_key?: ScrollKey): string {
  return ITEM_ART.talisman;
}

export function getGiftIllustration(giftKey: string): string {
  switch (giftKey) {
    case "lotus":
      return ITEM_ART.lotus;
    case "orchid":
      return ITEM_ART.orchid;
    case "qiPill":
      return ITEM_ART.qiPill;
    case "lotusIncense":
      return ITEM_ART.lotusIncense;
    case "grass":
    default:
      return ITEM_ART.grass;
  }
}

export interface ItemArtPlate {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export const ITEM_GALLERY_PLATES: ItemArtPlate[] = [
  {
    id: "art_item_grass",
    title: "Spirit Grass",
    subtitle: "Mystic Herb Terrace · Tier 1 Flora",
    imageUrl: ITEM_ART.grass,
  },
  {
    id: "art_item_lotus",
    title: "Jade Lotus",
    subtitle: "Mystic Herb Terrace · Pure Aquatic Flora",
    imageUrl: ITEM_ART.lotus,
  },
  {
    id: "art_item_orchid",
    title: "Blood Orchid",
    subtitle: "Mystic Herb Terrace · Crimson Demon Flora",
    imageUrl: ITEM_ART.orchid,
  },
  {
    id: "art_item_qipill",
    title: "Jade Qi & Meridian Pills",
    subtitle: "Nine-Tripod Alchemy Hall · Bottled Elixirs",
    imageUrl: ITEM_ART.qiPill,
  },
  {
    id: "art_item_breakpill",
    title: "Golden Breakthrough Elixir",
    subtitle: "Nine-Tripod Alchemy Hall · Bottleneck Elixir",
    imageUrl: ITEM_ART.breakPill,
  },
  {
    id: "art_item_demonpill",
    title: "Blood-Marrow Pill",
    subtitle: "Nine-Tripod Alchemy Hall · Crimson Temper Pill",
    imageUrl: ITEM_ART.demonPill,
  },
  {
    id: "art_item_incense",
    title: "Velvet Lotus Incense",
    subtitle: "Inner Pavilion Offering · Consort Gift",
    imageUrl: ITEM_ART.lotusIncense,
  },
  {
    id: "art_item_ore",
    title: "Spirit Ores & Starsteel",
    subtitle: "Spirit Vein Mines · Forge Ingots",
    imageUrl: ITEM_ART.ore,
  },
  {
    id: "art_item_timber",
    title: "Spirit Bamboo & Immortal Timber",
    subtitle: "Cloudpeak Ridge · Logging Timber",
    imageUrl: ITEM_ART.timber,
  },
  {
    id: "art_item_arcane",
    title: "Arcane Quartz & Void Essence",
    subtitle: "Runic Crystals & Inscription Reagents",
    imageUrl: ITEM_ART.arcane,
  },
  {
    id: "art_item_monster",
    title: "Beast Cores & Dragon Scales",
    subtitle: "Secret Grove Spoils · Monster Materials",
    imageUrl: ITEM_ART.monster,
  },
  {
    id: "art_item_weapon",
    title: "Forged Spirit Blades",
    subtitle: "Celestial Artifact Forge · Weapon Slot",
    imageUrl: ITEM_ART.weapon,
  },
  {
    id: "art_item_armor",
    title: "Silk & Scale Dao Vestments",
    subtitle: "Celestial Artifact Forge · Armour Slot",
    imageUrl: ITEM_ART.armor,
  },
  {
    id: "art_item_talisman",
    title: "Vermilion Talismans & Relics",
    subtitle: "Scribe Workshop & Treasure Slot",
    imageUrl: ITEM_ART.talisman,
  },
];
