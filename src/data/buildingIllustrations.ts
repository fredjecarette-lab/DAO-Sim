import { artFor } from "./artRegistry";
import { HALL_ASCENT } from "./hallAscent";
import { type HallStage, hallStageOf, hallStageRange, hallStagesFor } from "../game/hallStages";

export interface BuildingStageArt {
  stageIndex: HallStage;
  stageLabel: string;
  reqDesc: string;
  imageUrl: string;
  objectPosition?: string;
  imageFilter?: string;
  /** A later look (Lv.7, Lv.10) not painted yet: it shows the grand painting in a warmer light. */
  standIn?: boolean;
}

const BUILDING_STAGE_ART: Record<string, [BuildingStageArt, BuildingStageArt, BuildingStageArt]> = {
  spirit_vein: [
    {
      stageIndex: 0,
      stageLabel: "Overgrown Vein Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_vein_ruins_1794998411724.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Spirit Waterfall",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_vein_restored_1794998412382.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Grand Dragon-Vein Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_vein_grand_1794998411478.webp",
    },
  ],
  spirit_kitchen: [
    {
      stageIndex: 0,
      stageLabel: "Cold Hearth by the Pond",
      reqDesc: "Lv.0 (Cold)",
      imageUrl: "/src/assets/images/bldg_kitchen_ruins_1795076762180.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Smoke-Warm Spirit Kitchen",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_kitchen_restored_1795075699101.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Koi-Pond Banquet Hall",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_kitchen_grand_1795076765272.webp",
    },
  ],
  herb_terrace: [
    {
      stageIndex: 0,
      stageLabel: "Cracked Terrace Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_herb_ruins_1794998413753.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Irrigated Herb Terraces",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_herb_restored_1794998413376.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Celestial Lotus Sanctuary",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_herb_grand_1794998415197.webp",
    },
  ],
  alchemy_hall: [
    {
      stageIndex: 0,
      stageLabel: "Shattered Cauldron Ruins",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_alchemy_ruins_1794998414203.webp",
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
      imageUrl: "/src/assets/images/bldg_alchemy_grand_1794998413446.webp",
    },
  ],
  scripture_tower: [
    {
      stageIndex: 0,
      stageLabel: "Collapsed Archive Pagoda",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_archive_ruins_1794998415841.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Archive Pavilion",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_archive_restored.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Celestial Library",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_archive_grand.webp",
    },
  ],
  martial_arena: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Duelling Stones",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_arena_ruins.webp",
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
      imageUrl: "/src/assets/images/bldg_arena_grand_1794998418231.webp",
    },
  ],
  jade_pavilion: [
    {
      stageIndex: 0,
      stageLabel: "Faded Cliffside Pavilion",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_pavilion_ruins.webp",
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
      imageUrl: "/src/assets/images/bldg_pavilion_grand_1794998418477.webp",
    },
  ],
  shadow_hall: [
    {
      stageIndex: 0,
      stageLabel: "Mist-Shrouded Watchtower",
      reqDesc: "Lv.0 (In Ruins)",
      imageUrl: "/src/assets/images/bldg_shadow_ruins.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Shadow Cipher Courtyard",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_shadow_restored_1795075700241.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Obsidian Moon Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_shadow_grand.webp",
    },
  ],
  grand_gate: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Mountain Arch",
      reqDesc: "Lv.0 (Weathered)",
      imageUrl: "/src/assets/images/bldg_gate_ruins_1795075698551.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Paifang Gate",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_gate_restored_1795076764778.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Cloudpeak Gate",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_gate_grand_1795075700249.webp",
    },
  ],
  artifact_forge: [
    {
      stageIndex: 0,
      stageLabel: "Dormant Stone Smithy",
      reqDesc: "Lv.0 (Dormant)",
      imageUrl: "/src/assets/images/bldg_forge_ruins_1795076762191.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Spirit Anvil",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_forge_restored_1795075700063.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Heavenly Dragon-Kiln Hall",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_forge_grand_1795076763625.webp",
    },
  ],
  talisman_pavilion: [
    {
      stageIndex: 0,
      stageLabel: "Weathered Scribe Desk",
      reqDesc: "Lv.0 (Dormant)",
      imageUrl: "/src/assets/images/bldg_talisman_ruins_1794998422911.webp",
    },
    {
      stageIndex: 1,
      stageLabel: "Restored Rune Workshop",
      reqDesc: "Lv.1–3",
      imageUrl: "/src/assets/images/bldg_talisman_restored.webp",
    },
    {
      stageIndex: 2,
      stageLabel: "Imperial Ward Sanctum",
      reqDesc: "Lv.4+",
      imageUrl: "/src/assets/images/bldg_talisman_grand.webp",
    },
  ],
};

/** Each hall's last level (kept here so this file needs nothing from gameData). */
const HALL_MAX_LEVEL: Record<string, number> = {
  spirit_vein: 15, herb_terrace: 12, alchemy_hall: 12, scripture_tower: 12, martial_arena: 15, jade_pavilion: 12,
  shadow_hall: 12, grand_gate: 10, artifact_forge: 10, talisman_pavilion: 10, spirit_kitchen: 10,
};

/** Warmer, richer light on the grand painting while a later look waits for its own. */
const STAND_IN_FILTER: Partial<Record<HallStage, string>> = {
  3: "saturate(1.18) contrast(1.06) sepia(0.12)",
  4: "saturate(1.3) contrast(1.1) sepia(0.18) brightness(1.05)",
};

export function getBuildingStageIndex(level: number): HallStage {
  return hallStageOf(level);
}

function laterStage(buildingId: string, stage: 3 | 4, grand: BuildingStageArt): BuildingStageArt {
  const ascent = HALL_ASCENT[buildingId];
  const painted = artFor("halls", `${buildingId}_${stage}`, "mid");
  return {
    stageIndex: stage,
    stageLabel: (stage === 3 ? ascent?.label3 : ascent?.label4) ?? grand.stageLabel,
    reqDesc: hallStageRange(stage, HALL_MAX_LEVEL[buildingId] ?? 12),
    imageUrl: painted ?? grand.imageUrl,
    objectPosition: painted ? undefined : grand.objectPosition,
    imageFilter: painted ? undefined : [grand.imageFilter, STAND_IN_FILTER[stage]].filter(Boolean).join(" "),
    standIn: !painted,
  };
}

/** Every look a hall can reach, ruins to the last, with the level range of each. */
export function getAllBuildingStages(buildingId: string): BuildingStageArt[] | null {
  const base = BUILDING_STAGE_ART[buildingId];
  if (!base) return null;
  const max = HALL_MAX_LEVEL[buildingId] ?? 12;
  return hallStagesFor(max).map((st): BuildingStageArt =>
    st === 3 || st === 4
      ? laterStage(buildingId, st, base[2])
      : { ...base[st as 0 | 1 | 2], reqDesc: st === 0 ? base[0].reqDesc : hallStageRange(st, max) }
  );
}

export function getBuildingStageArt(buildingId: string, level: number): BuildingStageArt {
  const stages = getAllBuildingStages(buildingId);
  const stage = hallStageOf(level);
  if (!stages) {
    return {
      stageIndex: stage,
      stageLabel: level === 0 ? "In Ruins" : level < 4 ? "Restored" : "Grand Sanctum",
      reqDesc: `Lv.${level}`,
      imageUrl: "/src/assets/images/sect_village_vista_1794841687084.webp",
    };
  }
  return stages[Math.min(stage, stages.length - 1)];
}

export const BUILDING_GALLERY_PLATES: {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}[] = [
  {
    id: "bldg_vein_ruins",
    title: "Spirit Vein Pavilion · Ruins",
    subtitle: "Sect Architecture · Lv.0 Unawakened Cavern",
    imageUrl: "/src/assets/images/bldg_vein_ruins_1794998411724.webp",
  },
  {
    id: "bldg_vein_restored",
    title: "Spirit Vein Pavilion · Restored",
    subtitle: "Sect Architecture · Lv.1–3 Spirit Waterfall",
    imageUrl: "/src/assets/images/bldg_vein_restored_1794998412382.webp",
  },
  {
    id: "bldg_vein_grand",
    title: "Spirit Vein Pavilion · Grand Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Dragon-Vein Sanctum",
    imageUrl: "/src/assets/images/bldg_vein_grand_1794998411478.webp",
  },
  {
    id: "bldg_herb_ruins",
    title: "Mystic Herb Terrace · Ruins",
    subtitle: "Sect Architecture · Lv.0 Abandoned Terraces",
    imageUrl: "/src/assets/images/bldg_herb_ruins_1794998413753.webp",
  },
  {
    id: "bldg_herb_restored",
    title: "Mystic Herb Terrace · Restored",
    subtitle: "Sect Architecture · Lv.1–3 Irrigated Herb Beds",
    imageUrl: "/src/assets/images/bldg_herb_restored_1794998413376.webp",
  },
  {
    id: "bldg_herb_grand",
    title: "Mystic Herb Terrace · Grand Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Celestial Sanctuary",
    imageUrl: "/src/assets/images/bldg_herb_grand_1794998415197.webp",
  },
  {
    id: "bldg_alchemy_ruins",
    title: "Nine-Tripod Alchemy Hall · Ruins",
    subtitle: "Sect Architecture · Lv.0 Shattered Cauldron",
    imageUrl: "/src/assets/images/bldg_alchemy_ruins_1794998414203.webp",
  },
  {
    id: "bldg_alchemy_grand",
    title: "Nine-Tripod Alchemy Hall · Grand Palace",
    subtitle: "Sect Architecture · Lv.4+ Dragon-Fire Palace",
    imageUrl: "/src/assets/images/bldg_alchemy_grand_1794998413446.webp",
  },
  {
    id: "bldg_archive_ruins",
    title: "Archive Pavilion · Ruins",
    subtitle: "Sect Architecture · Lv.0 Collapsed Pagoda",
    imageUrl: "/src/assets/images/bldg_archive_ruins_1794998415841.webp",
  },
  {
    id: "bldg_arena_grand",
    title: "Celestial Martial Arena · Grand Colosseum",
    subtitle: "Sect Architecture · Lv.4+ Heavenly Array Plaza",
    imageUrl: "/src/assets/images/bldg_arena_grand_1794998418231.webp",
  },
  {
    id: "bldg_pavilion_grand",
    title: "Crimson-Jade Inner Pavilion · Grand Palace",
    subtitle: "Sect Architecture · Lv.4+ Imperial Lotus Sanctuary",
    imageUrl: "/src/assets/images/bldg_pavilion_grand_1794998418477.webp",
  },
  {
    id: "bldg_talisman_ruins",
    title: "Scribe & Talisman Workshop · Ruins",
    subtitle: "Sect Architecture · Lv.0 Weathered Inkstone Desk",
    imageUrl: "/src/assets/images/bldg_talisman_ruins_1794998422911.webp",
  },
  {
    id: "bldg_gate_ruins",
    title: "Grand Mountain Gate · Ruins",
    subtitle: "Sect Architecture · Lv.0 Weathered Stone Arch",
    imageUrl: "/src/assets/images/bldg_gate_ruins_1795075698551.webp",
  },
  {
    id: "bldg_gate_grand",
    title: "Grand Mountain Gate · Imperial Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Cloudpeak Paifang",
    imageUrl: "/src/assets/images/bldg_gate_grand_1795075700249.webp",
  },
  {
    id: "bldg_kitchen_restored",
    title: "Spirit Kitchen · Restored Hearth Hall",
    subtitle: "Sect Architecture · Lv.1–3 Lakeside Lotus Kitchen",
    imageUrl: "/src/assets/images/bldg_kitchen_restored_1795075699101.webp",
  },
  {
    id: "bldg_forge_restored",
    title: "Artifact Forge · Restored Spirit Anvil",
    subtitle: "Sect Architecture · Lv.1–3 Cliffside Starsteel Smithy",
    imageUrl: "/src/assets/images/bldg_forge_restored_1795075700063.webp",
  },
  {
    id: "bldg_shadow_restored",
    title: "Shadow Hall · Cipher Courtyard",
    subtitle: "Sect Architecture · Lv.1–3 Moonlit Gorge Watchtower",
    imageUrl: "/src/assets/images/bldg_shadow_restored_1795075700241.webp",
  },
  {
    id: "bldg_gate_restored",
    title: "Grand Mountain Gate · Restored Paifang",
    subtitle: "Sect Architecture · Lv.1–3 Lantern-Lit Stone Gate",
    imageUrl: "/src/assets/images/bldg_gate_restored_1795076764778.webp",
  },
  {
    id: "bldg_kitchen_ruins",
    title: "Spirit Kitchen · Cold Hearth Ruins",
    subtitle: "Sect Architecture · Lv.0 Moss-Grown Lakeside Kitchen",
    imageUrl: "/src/assets/images/bldg_kitchen_ruins_1795076762180.webp",
  },
  {
    id: "bldg_kitchen_grand",
    title: "Spirit Kitchen · Koi-Pond Banquet Hall",
    subtitle: "Sect Architecture · Lv.4+ Imperial Lakeside Pavilion",
    imageUrl: "/src/assets/images/bldg_kitchen_grand_1795076765272.webp",
  },
  {
    id: "bldg_forge_ruins",
    title: "Artifact Forge · Dormant Stone Smithy",
    subtitle: "Sect Architecture · Lv.0 Weathered Cliffside Kiln",
    imageUrl: "/src/assets/images/bldg_forge_ruins_1795076762191.webp",
  },
  {
    id: "bldg_forge_grand",
    title: "Artifact Forge · Heavenly Dragon-Kiln Hall",
    subtitle: "Sect Architecture · Lv.4+ Celestial Foundry",
    imageUrl: "/src/assets/images/bldg_forge_grand_1795076763625.webp",
  },
  {
    id: "bldg_archive_restored",
    title: "Archive Pavilion · Restored Pagoda",
    subtitle: "Sect Architecture · Lv.1–3 Cliffside Scripture Hall",
    imageUrl: "/src/assets/images/bldg_archive_restored.webp",
  },
  {
    id: "bldg_archive_grand",
    title: "Archive Pavilion · Imperial Celestial Library",
    subtitle: "Sect Architecture · Lv.4+ Seven-Tier Starlit Library",
    imageUrl: "/src/assets/images/bldg_archive_grand.webp",
  },
  {
    id: "bldg_arena_ruins",
    title: "Celestial Martial Arena · Weathered Ruins",
    subtitle: "Sect Architecture · Lv.0 Overgrown Duelling Stones",
    imageUrl: "/src/assets/images/bldg_arena_ruins.webp",
  },
  {
    id: "bldg_pavilion_ruins",
    title: "Crimson-Jade Inner Pavilion · Faded Ruins",
    subtitle: "Sect Architecture · Lv.0 Abandoned Cliffside Pavilion",
    imageUrl: "/src/assets/images/bldg_pavilion_ruins.webp",
  },
  {
    id: "bldg_shadow_ruins",
    title: "Shadow Hall · Mist-Shrouded Watchtower",
    subtitle: "Sect Architecture · Lv.0 Ruined Gorge Watchtower",
    imageUrl: "/src/assets/images/bldg_shadow_ruins.webp",
  },
  {
    id: "bldg_shadow_grand",
    title: "Shadow Hall · Obsidian Moon Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Moonlit Cipher Citadel",
    imageUrl: "/src/assets/images/bldg_shadow_grand.webp",
  },
  {
    id: "bldg_talisman_restored",
    title: "Talisman Pavilion · Restored Rune Workshop",
    subtitle: "Sect Architecture · Lv.1–3 Cinnabar Atelier",
    imageUrl: "/src/assets/images/bldg_talisman_restored.webp",
  },
  {
    id: "bldg_talisman_grand",
    title: "Talisman Pavilion · Imperial Ward Sanctum",
    subtitle: "Sect Architecture · Lv.4+ Radiant Formation Pagoda",
    imageUrl: "/src/assets/images/bldg_talisman_grand.webp",
  },
];
