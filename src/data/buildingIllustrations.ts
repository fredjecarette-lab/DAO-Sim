export interface BuildingStageArt {
  stageIndex: 0 | 1 | 2;
  stageLabel: string;
  reqDesc: string;
  imageUrl: string;
  objectPosition?: string;
  imageFilter?: string;
}

const BUILDING_STAGE_ART: Record<
  string,
  [BuildingStageArt, BuildingStageArt, BuildingStageArt]
> = {
  spirit_vein: [
    {
      stageIndex: 0,
      stageLabel: "Overgrown Vein Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_vein_ruins_1794998411724.jpg",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Spirit Waterfall",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_vein_restored_1794998412382.jpg",
    },
    {
      stageIndex: 2,
      stageLabel: "Grand Dragon-Vein Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_vein_grand_1794998411478.jpg",
    },
  ],
  // Placeholder art for the Spirit Kitchen (reuses existing scenes with an ink tint; replace with real art later).
  spirit_kitchen: [
    {
      stageIndex: 0,
      stageLabel: "Cold Hearth by the Pond",
      reqDesc: "Lv.0 (Cold)",
      imageUrl: "/src/assets/images/bldg_herb_ruins_1794998413753.jpg",
      imageFilter: "sepia(0.35) hue-rotate(-12deg) saturate(0.9)",
    },
    {
      stageIndex: 1,
      stageLabel: "Smoke-Warm Spirit Kitchen",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/sect_village_vista_1794841687084.webp",
      imageFilter: "sepia(0.2) saturate(1.1)",
    },
    {
      stageIndex: 2,
      stageLabel: "Koi-Pond Banquet Hall",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/spirit_herb_garden_1794843101433.webp",
      imageFilter: "sepia(0.2) saturate(1.1)",
    },
  ],
  herb_terrace: [
    {
      stageIndex: 0,
      stageLabel: "Cracked Terrace Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_herb_ruins_1794998413753.jpg",
    },
    {
      stageIndex: 1,
      stageLabel: "Irrigated Herb Terraces",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_herb_restored_1794998413376.jpg",
    },
    {
      stageIndex: 2,
      stageLabel: "Celestial Lotus Sanctuary",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_herb_grand_1794998415197.jpg",
    },
  ],
  alchemy_hall: [
    {
      stageIndex: 0,
      stageLabel: "Shattered Cauldron Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_alchemy_ruins_1794998414203.jpg",
    },
    {
      stageIndex: 1,
      stageLabel: "Nine-Tripod Hearth Hall",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Dragon-Fire Palace",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_alchemy_grand_1794998413446.jpg",
    },
  ],
  scripture_tower: [
    {
      stageIndex: 0,
      stageLabel: "Collapsed Archive Pagoda",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_archive_ruins_1794998415841.jpg",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Archive Pavilion",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
      objectPosition: "64% 28%",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Celestial Library",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
      imageFilter: "brightness(1.06) saturate(1.12)",
    },
  ],
  martial_arena: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Dueling Stones",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/sect_arena_hall_1794843100248.webp",
      imageFilter: "grayscale(0.6) sepia(0.35) brightness(0.76) contrast(1.08)",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Bagua Arena",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/sect_arena_hall_1794843100248.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Heavenly Array Colosseum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_arena_grand_1794998418231.jpg",
    },
  ],
  jade_pavilion: [
    {
      stageIndex: 0,
      stageLabel: "Faded Cliffside Pavilion",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
      imageFilter: "grayscale(0.65) sepia(0.35) brightness(0.72) contrast(1.06)",
    },
    {
      stageIndex: 1,
      stageLabel: "Lantern Inner Pavilion",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Lotus Sanctuary",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_pavilion_grand_1794998418477.jpg",
    },
  ],
  shadow_hall: [
    {
      stageIndex: 0,
      stageLabel: "Mist-Shrouded Watchtower",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
      imageFilter: "grayscale(0.7) brightness(0.68) contrast(1.1)",
    },
    {
      stageIndex: 1,
      stageLabel: "Shadow Cipher Courtyard",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
      imageFilter: "contrast(1.06) saturate(1.08)",
    },
    {
      stageIndex: 2,
      stageLabel: "Obsidian Moon Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
      imageFilter: "hue-rotate(-25deg) saturate(1.22) contrast(1.08)",
    },
  ],
  grand_gate: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Mountain Arch",
      reqDesc: "Lv.0 (Weathered)",
      imageUrl: "/src/assets/images/sect_village_vista_1794841687084.webp",
      imageFilter: "grayscale(0.55) sepia(0.35) brightness(0.78)",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Paifang Gate",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/sect_village_vista_1794841687084.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Cloudpeak Gate",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
      objectPosition: "50% 60%",
      imageFilter: "saturate(1.15) contrast(1.06)",
    },
  ],
  artifact_forge: [
    {
      stageIndex: 0,
      stageLabel: "Dormant Stone Smithy",
      reqDesc: "Lv.0 (Dormant)",
      imageUrl: "/src/assets/images/bldg_alchemy_ruins_1794998414203.jpg",
      imageFilter: "hue-rotate(-15deg) grayscale(0.35) brightness(0.84)",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Spirit Anvil",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/sect_arena_hall_1794843100248.webp",
      objectPosition: "left center",
      imageFilter: "sepia(0.18) saturate(1.12)",
    },
    {
      stageIndex: 2,
      stageLabel: "Heavenly Dragon-Kiln Hall",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_arena_grand_1794998418231.jpg",
      imageFilter: "sepia(0.15) saturate(1.15)",
    },
  ],
  talisman_pavilion: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Scribe Desk",
      reqDesc: "Lv.0 (Dormant)",
      imageUrl: "/src/assets/images/bldg_talisman_ruins_1794998422911.jpg",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Rune Workshop",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
      objectPosition: "right center",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Ward Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_pavilion_grand_1794998418477.jpg",
      imageFilter: "saturate(1.12)",
    },
  ],
};

export function getBuildingStageIndex(level: number): 0 | 1 | 2 {
  if (level <= 0) return 0;
  if (level < 4) return 1;
  return 2;
}

export function getBuildingStageArt(
  buildingId: string,
  level: number
): BuildingStageArt {
  const stages = BUILDING_STAGE_ART[buildingId];
  if (!stages) {
    return {
      stageIndex: getBuildingStageIndex(level),
      stageLabel: level === 0 ? "In Ruins" : level < 4 ? "Restored" : "Grand Sanctum",
      reqDesc: `Lv.${level}`,
      imageUrl: "/src/assets/images/sect_village_vista_1794841687084.webp",
    };
  }
  return stages[getBuildingStageIndex(level)];
}

export function getAllBuildingStages(
  buildingId: string
): [BuildingStageArt, BuildingStageArt, BuildingStageArt] | null {
  return BUILDING_STAGE_ART[buildingId] ?? null;
}

export const BUILDING_GALLERY_PLATES: {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}[] = [
  {
    id: "bldg_vein_ruins",
    title: "Spirit Vein Pavilion — Ruins",
    subtitle: "Sect Architecture · Lv.0 Unawakened Cavern",
    imageUrl: "/src/assets/images/bldg_vein_ruins_1794998411724.jpg",
  },
  {
    id: "bldg_vein_restored",
    title: "Spirit Vein Pavilion — Restored",
    subtitle: "Sect Architecture · Lv.1–3 Spirit Waterfall",
    imageUrl: "/src/assets/images/bldg_vein_restored_1794998412382.jpg",
  },
  {
    id: "bldg_vein_grand",
    title: "Spirit Vein Pavilion — Grand Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Dragon-Vein Sanctum",
    imageUrl: "/src/assets/images/bldg_vein_grand_1794998411478.jpg",
  },
  {
    id: "bldg_herb_ruins",
    title: "Mystic Herb Terrace — Ruins",
    subtitle: "Sect Architecture · Lv.0 Abandoned Terraces",
    imageUrl: "/src/assets/images/bldg_herb_ruins_1794998413753.jpg",
  },
  {
    id: "bldg_herb_restored",
    title: "Mystic Herb Terrace — Restored",
    subtitle: "Sect Architecture · Lv.1–3 Irrigated Herb Beds",
    imageUrl: "/src/assets/images/bldg_herb_restored_1794998413376.jpg",
  },
  {
    id: "bldg_herb_grand",
    title: "Mystic Herb Terrace — Grand Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Celestial Sanctuary",
    imageUrl: "/src/assets/images/bldg_herb_grand_1794998415197.jpg",
  },
  {
    id: "bldg_alchemy_ruins",
    title: "Nine-Tripod Alchemy Hall — Ruins",
    subtitle: "Sect Architecture · Lv.0 Shattered Cauldron",
    imageUrl: "/src/assets/images/bldg_alchemy_ruins_1794998414203.jpg",
  },
  {
    id: "bldg_alchemy_grand",
    title: "Nine-Tripod Alchemy Hall — Grand Palace",
    subtitle: "Sect Architecture · Lv.4+ Dragon-Fire Palace",
    imageUrl: "/src/assets/images/bldg_alchemy_grand_1794998413446.jpg",
  },
  {
    id: "bldg_archive_ruins",
    title: "Archive Pavilion — Ruins",
    subtitle: "Sect Architecture · Lv.0 Collapsed Pagoda",
    imageUrl: "/src/assets/images/bldg_archive_ruins_1794998415841.jpg",
  },
  {
    id: "bldg_arena_grand",
    title: "Celestial Martial Arena — Grand Colosseum",
    subtitle: "Sect Architecture · Lv.4+ Heavenly Array Plaza",
    imageUrl: "/src/assets/images/bldg_arena_grand_1794998418231.jpg",
  },
  {
    id: "bldg_pavilion_grand",
    title: "Crimson-Jade Inner Pavilion — Grand Palace",
    subtitle: "Sect Architecture · Lv.4+ Imperial Lotus Sanctuary",
    imageUrl: "/src/assets/images/bldg_pavilion_grand_1794998418477.jpg",
  },
  {
    id: "bldg_talisman_ruins",
    title: "Scribe & Talisman Workshop — Ruins",
    subtitle: "Sect Architecture · Lv.0 Weathered Inkstone Desk",
    imageUrl: "/src/assets/images/bldg_talisman_ruins_1794998422911.jpg",
  },
];
