import { ChatMessage, Companion, DialogueTone } from "../types/game";

export type CharacterIllustrationMood =
  | "courtyard"
  | "pavilion"
  | "arena"
  | "candlelight";

export interface IllustrationVariant {
  mood: CharacterIllustrationMood;
  label: string;
  sceneName: string;
  backdropUrl: string;
  portraitUrl: string;
  imageClassName: string;
  imageFilter?: string;
  overlayGradient: string;
  accentHex: string;
  atmosphereNote: string;
  lookIndex?: number;
  lookLabel?: string;
}

export interface PivotalSceneData {
  id: string;
  kind:
    | "breakthrough"
    | "recruit"
    | "kiss"
    | "tryst"
    | "elevation"
    | "verdict"
    | "joint";
  title: string;
  subtitle: string;
  backdropUrl: string;
  isFullEventCg?: boolean;
  sceneBadge?: string;
  companionId?: string;
  companionName?: string;
  companionPortrait?: string;
  companionFilter?: string;
  secondCompanionId?: string;
  secondCompanionName?: string;
  secondCompanionPortrait?: string;
  secondCompanionFilter?: string;
  protagonistPortrait?: string;
  protagonistFilter?: string;
  protagonistName?: string;
  narrative: string;
  innerThought?: string;
  statLine?: string;
  sealText: string;
  isFadeToBlack?: boolean;
}

export const SCENE_BACKDROPS = {
  village: "/src/assets/images/sect_village_vista_1794841687084.webp",
  pavilion: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
  arena: "/src/assets/images/sect_arena_hall_1794843100248.webp",
  garden: "/src/assets/images/spirit_herb_garden_1794843101433.webp",
  abode: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
  alchemy: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
  dragon: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
} as const;

export const MILESTONE_SCENE_CGS = {
  lanternTerrace: "/src/assets/images/ms_lantern_terrace_1794996034684.jpg",
  moonlitKiss: "/src/assets/images/ms_moonlit_kiss_1794996034554.jpg",
  crimsonCanopy: "/src/assets/images/ms_crimson_canopy_1795077239853.jpg",
  imperialConcubine: "/src/assets/images/ms_imperial_concubine_1795077240489.jpg",
  daoPartner: "/src/assets/images/ms_dao_partner_1794996037687.jpg",
  corruptedDevotee: "/src/assets/images/ms_corrupted_devotee_1795077241095.jpg",
  bridalDawn: "/src/assets/images/ms_bridal_dawn_1795077240796.jpg",
  brotherTavernSpar: "/src/assets/images/ms_brother_tavern_spar_1794996039409.jpg",
  brotherBloodPact: "/src/assets/images/ms_brother_blood_pact_1794996038611.jpg",
  jointCandlelight: "/src/assets/images/ms_joint_candlelight_1795077240193.jpg",
  jointLotusBath: "/src/assets/images/ms_joint_lotus_bath_1795077240796.jpg",
} as const;

export interface ArtGalleryPlate {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export const MILESTONE_CG_GALLERY: ArtGalleryPlate[] = [
  {
    id: "cg_lantern_terrace",
    title: "Lantern Terrace Confidences",
    subtitle: "Milestone I · Tea & Evening Confidences",
    imageUrl: MILESTONE_SCENE_CGS.lanternTerrace,
  },
  {
    id: "cg_moonlit_kiss",
    title: "Cherry-Mist Bridge Kiss",
    subtitle: "Milestone II · First Kiss Under Petals",
    imageUrl: MILESTONE_SCENE_CGS.moonlitKiss,
  },
  {
    id: "cg_crimson_canopy",
    title: "Behind the Crimson Canopy",
    subtitle: "Milestone III · Intimate Lotus Chamber Tryst",
    imageUrl: MILESTONE_SCENE_CGS.crimsonCanopy,
  },
  {
    id: "cg_imperial_concubine",
    title: "Imperial Inner Palace",
    subtitle: "Milestone IV · Crowned Imperial Concubine",
    imageUrl: MILESTONE_SCENE_CGS.imperialConcubine,
  },
  {
    id: "cg_dao_partner",
    title: "Starlit Dao Vow Terrace",
    subtitle: "Milestone IV · Eternal Dao Partner Covenant",
    imageUrl: MILESTONE_SCENE_CGS.daoPartner,
  },
  {
    id: "cg_corrupted_devotee",
    title: "Obsidian Lotus Sanctum",
    subtitle: "Milestone IV · Corrupted Devotee",
    imageUrl: MILESTONE_SCENE_CGS.corruptedDevotee,
  },
  {
    id: "cg_bridal_dawn",
    title: "Bridal Dawn Sanctuary",
    subtitle: "Milestone V · Velvet Morning After",
    imageUrl: MILESTONE_SCENE_CGS.bridalDawn,
  },
  {
    id: "cg_brother_spar",
    title: "Moonlit Martial Terrace",
    subtitle: "Sworn Brotherhood · Wine & Blade Spar",
    imageUrl: MILESTONE_SCENE_CGS.brotherTavernSpar,
  },
  {
    id: "cg_brother_pact",
    title: "Blood-Banner War Altar",
    subtitle: "Sworn Brotherhood · Sovereign War Oath",
    imageUrl: MILESTONE_SCENE_CGS.brotherBloodPact,
  },
  {
    id: "cg_joint_candlelight",
    title: "Candlelit Silk Pavilion (Three-Way)",
    subtitle: "Inner Court · Shared Chamber Tryst",
    imageUrl: MILESTONE_SCENE_CGS.jointCandlelight,
  },
  {
    id: "cg_joint_lotus_bath",
    title: "Lotus-Petal Hot Spring (Three-Way)",
    subtitle: "Inner Court · Moonlit Bathhouse Night",
    imageUrl: MILESTONE_SCENE_CGS.jointLotusBath,
  },
];

export const SCENE_BACKDROP_GALLERY: ArtGalleryPlate[] = [
  {
    id: "scene_sect_panorama",
    title: "Cloudpeak Sanctuary Panorama",
    subtitle: "Nine Provinces · Sovereign Sect Seat",
    imageUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
  },
  {
    id: "scene_village",
    title: "Qingyun Gate & Courtyard",
    subtitle: "Cloudpeak Mountain Gate & Steps",
    imageUrl: SCENE_BACKDROPS.village,
  },
  {
    id: "scene_pavilion",
    title: "Crimson-Jade Inner Pavilion",
    subtitle: "Lantern Terrace & Private Chambers",
    imageUrl: SCENE_BACKDROPS.pavilion,
  },
  {
    id: "scene_garden",
    title: "Mystic Spirit Herb Terrace",
    subtitle: "Spring-Irrigated Botanical Beds",
    imageUrl: SCENE_BACKDROPS.garden,
  },
  {
    id: "scene_alchemy",
    title: "Nine-Tripod Alchemy Hall",
    subtitle: "Earth-Fire Pill Cauldron",
    imageUrl: SCENE_BACKDROPS.alchemy,
  },
  {
    id: "scene_arena",
    title: "Celestial Martial Arena",
    subtitle: "Bagua Dueling Court & Forge Terrace",
    imageUrl: SCENE_BACKDROPS.arena,
  },
  {
    id: "scene_abode",
    title: "Immortal Cave Abode",
    subtitle: "Meditation & Candlelight Retreat",
    imageUrl: SCENE_BACKDROPS.abode,
  },
  {
    id: "scene_dragon",
    title: "Mist Gorge & Dragon Frontier",
    subtitle: "Expeditions & Secret Grove Wilds",
    imageUrl: SCENE_BACKDROPS.dragon,
  },
];

export const COMPANION_LOOK_LABELS = [
  "Courtyard",
  "Pavilion",
  "Sect Craft",
  "Evening Glow",
  "Candlelit Silk",
] as const;

export function getCompanionLookLabel(index: number, total: number, gender?: "female" | "male"): string {
  if (total <= 1) return "Portrait";
  if (total === 2) return index === 0 ? "Courtyard" : "Pavilion";
  if (total === 3) {
    if (index === 0) return "Courtyard";
    if (index === 1) return "Pavilion";
    return gender === "male" ? "Martial Poise" : "Candlelit Silk";
  }
  return COMPANION_LOOK_LABELS[index % COMPANION_LOOK_LABELS.length] ?? `Look ${index + 1}`;
}

// Alternate portrait overrides (cleared so only cohesive gufeng art is shown)
const ALT_PORTRAITS: Record<string, Partial<Record<CharacterIllustrationMood, string>>> = {};

export function getDefaultMoodForCompanion(c: Companion): CharacterIllustrationMood {
  if (c.affection >= 65) return "candlelight";
  if (c.combatRole === "Vanguard") return "arena";
  if (c.staysInDomain) return "pavilion";
  return "courtyard";
}

export function getCharacterIllustrationSet(c: Companion): IllustrationVariant[] {
  const alts = ALT_PORTRAITS[c.id] ?? {};
  const isDemon = c.corruption >= 25;

  return [
    {
      mood: "courtyard",
      label: "Courtyard Mist",
      sceneName: "Cloudpeak Terrace",
      backdropUrl:
        c.id === "shenlian" || c.id === "yaoling" || c.id === "xuanji"
          ? SCENE_BACKDROPS.garden
          : SCENE_BACKDROPS.village,
      portraitUrl: alts.courtyard ?? c.portraitUrl,
      imageClassName: "object-cover object-top scale-100",
      imageFilter: "contrast(1.03) saturate(0.98)",
      overlayGradient:
        "linear-gradient(180deg, rgba(239,231,214,0.12) 0%, rgba(34,29,24,0.18) 65%, rgba(28,23,18,0.84) 100%)",
      accentHex: "#1b7a58",
      atmosphereNote: "Morning pine mist drifts quietly across the stone steps.",
    },
    {
      mood: "pavilion",
      label: "Tea & Scroll",
      sceneName: "Crimson-Jade Pavilion",
      backdropUrl:
        c.id === "shenlian" ? SCENE_BACKDROPS.alchemy : SCENE_BACKDROPS.pavilion,
      portraitUrl: alts.pavilion ?? c.portraitUrl,
      imageClassName: "object-cover object-[50%_15%] scale-[1.08]",
      imageFilter: "sepia(0.1) saturate(1.08) brightness(0.98)",
      overlayGradient:
        "linear-gradient(180deg, rgba(164,106,16,0.12) 0%, rgba(34,24,16,0.22) 60%, rgba(28,20,14,0.88) 100%)",
      accentHex: "#a46a10",
      atmosphereNote: "Warm lantern light reflects off jade tea cups and inked scrolls.",
    },
    {
      mood: "arena",
      label: "Martial Poise",
      sceneName: "Scripture & Blade Plaza",
      backdropUrl:
        c.combatRole === "Vanguard" ? SCENE_BACKDROPS.dragon : SCENE_BACKDROPS.arena,
      portraitUrl: alts.arena ?? c.portraitUrl,
      imageClassName: "object-cover object-top scale-[1.04]",
      imageFilter: "contrast(1.12) saturate(0.92)",
      overlayGradient:
        "linear-gradient(180deg, rgba(24,29,34,0.14) 0%, rgba(24,22,20,0.25) 60%, rgba(22,18,16,0.88) 100%)",
      accentHex: "#9e2433",
      atmosphereNote: "Sharp sword-wind stirs bamboo leaves along the high ridge.",
    },
    {
      mood: "candlelight",
      label: "Candlelight",
      sceneName: isDemon ? "Velvet Moon Chamber" : "Lotus Candle Abode",
      backdropUrl: isDemon ? SCENE_BACKDROPS.pavilion : SCENE_BACKDROPS.abode,
      portraitUrl: alts.candlelight ?? c.portraitUrl,
      imageClassName: "object-cover object-[50%_12%] scale-[1.12]",
      imageFilter: isDemon
        ? "contrast(1.08) saturate(1.14) brightness(0.94)"
        : "sepia(0.14) brightness(0.96) contrast(1.06)",
      overlayGradient:
        "linear-gradient(180deg, rgba(89,59,139,0.16) 0%, rgba(38,20,30,0.26) 60%, rgba(26,16,22,0.9) 100%)",
      accentHex: "#593b8b",
      atmosphereNote:
        "Soft lotus incense lingers behind lowered silk curtains.",
    },
  ];
}

/**
 * Multi-pose & alternate-outfit illustrations per companion for dialogue and profile previews.
 * Index 0: Base Courtyard · Index 1: Pavilion/Tea · Index 2: Sect Craft/Martial · Index 3: Tender Evening · Index 4: Candlelit Sensual.
 */
export const COMPANION_ART_SETS: Partial<Record<string, string[]>> = {
  linyue: [
    "/src/assets/images/char_linyue_base_1794906396551.webp",
    "/src/assets/images/char_linyue_alt1_1794906626971.webp",
    "/src/assets/images/linyue_healer_alt2_1794995943443.jpg",
    "/src/assets/images/linyue_evening_alt3_1794995943942.jpg",
    "/src/assets/images/linyue_candlelight_alt4_1794995945748.jpg",
  ],
  waner: [
    "/src/assets/images/char_waner_base_1794906402409.webp",
    "/src/assets/images/char_waner_alt1_1794906627171.webp",
    "/src/assets/images/waner_shadow_alt2_1794995945314.jpg",
    "/src/assets/images/waner_evening_alt3_1794995946921.jpg",
    "/src/assets/images/waner_candlelight_alt4_1794995948234.jpg",
  ],
  qingxue: [
    "/src/assets/images/char_qingxue_base_1794906492930.webp",
    "/src/assets/images/char_qingxue_alt1_1794906631592.webp",
    "/src/assets/images/qingxue_sword_alt2_1794995948738.jpg",
    "/src/assets/images/qingxue_evening_alt3_1794995948846.jpg",
    "/src/assets/images/qingxue_candlelight_alt4_1794995950469.jpg",
  ],
  shenlian: [
    "/src/assets/images/char_shenlian_mature_1795075696432.jpg",
    "/src/assets/images/char_shenlian_alt1_1794906628206.webp",
    "/src/assets/images/shenlian_alchemy_alt2_1794995950157.jpg",
    "/src/assets/images/shenlian_evening_alt3_1794995952761.jpg",
    "/src/assets/images/shenlian_candlelight_alt4_1794995953748.jpg",
  ],
  ruoxi: [
    "/src/assets/images/char_ruoxi_base_1794906494014.webp",
    "/src/assets/images/char_ruoxi_alt1_1794906630066.webp",
    "/src/assets/images/ruoxi_arena_alt2_1794995954365.jpg",
    "/src/assets/images/ruoxi_evening_alt3_1794995955597.jpg",
    "/src/assets/images/ruoxi_candlelight_alt4_1794995956160.jpg",
  ],
  qingcheng: [
    "/src/assets/images/char_qingcheng_mature_1795076763209.jpg",
    "/src/assets/images/char_qingcheng_alt1_1794906632189.webp",
    "/src/assets/images/qingcheng_scheme_alt2_1794995957948.jpg",
    "/src/assets/images/qingcheng_evening_alt3_1794996033162.jpg",
    "/src/assets/images/qingcheng_candlelight_alt4_1794996034622.jpg",
  ],
  sutang: [
    "/src/assets/images/char_sutang_base_1794906497247.webp",
    "/src/assets/images/char_sutang_alt1_1794906632438.webp",
    "/src/assets/images/sutang_lingerie_alt2_1795077240003.jpg",
  ],
  yunxi: [
    "/src/assets/images/char_yunxi_base_1794906499492.webp",
    "/src/assets/images/char_yunxi_alt1_1794906634168.webp",
    "/src/assets/images/yunxi_lingerie_alt2_1795077956723.jpg",
  ],
  chilian: [
    "/src/assets/images/char_chilian_base_1794906497864.webp",
    "/src/assets/images/char_chilian_alt1_1794906634554.webp",
    "/src/assets/images/chilian_lingerie_alt2_1795077240123.jpg",
  ],
  huaqing: [
    "/src/assets/images/char_huaqing_mature_1795075694013.jpg",
    "/src/assets/images/char_huaqing_base_1794906406923.webp",
    "/src/assets/images/huaqing_lingerie_alt2_1795077956666.jpg",
  ],
  xinglan: [
    "/src/assets/images/char_xinglan_base_1794906495925.webp",
    "/src/assets/images/char_xinglan_alt1_1794906637550.webp",
    "/src/assets/images/xinglan_lingerie_alt2_1795077956106.jpg",
  ],
  chiyue: [
    "/src/assets/images/char_chiyue_mature_1795075694743.jpg",
    "/src/assets/images/char_chiyue_alt1_1794906638184.webp",
    "/src/assets/images/chiyue_lingerie_alt2_1795077955684.jpg",
  ],
  mingyue: [
    "/src/assets/images/char_mingyue_pipa_1794843147043.webp",
    "/src/assets/images/char_mingyue_alt1_1794906638935.webp",
    "/src/assets/images/mingyue_lingerie_alt2_1795077242425.jpg",
  ],
  huaqian: [
    "/src/assets/images/char_huaqian_assassin_1794843149017.webp",
    "/src/assets/images/char_huaqian_alt1_1794906642234.webp",
    "/src/assets/images/huaqian_lingerie_alt2_1795077242118.jpg",
  ],
  zhaolinyu: [
    "/src/assets/images/char_zhaolinyu_heiress_1794843147891.webp",
    "/src/assets/images/char_zhaolinyu_alt1_1794906881039.webp",
    "/src/assets/images/zhaolinyu_lingerie_alt2_1795077956659.jpg",
  ],
  liuqing: [
    "/src/assets/images/char_liuqing_courtesan_1794843149745.webp",
    "/src/assets/images/char_liuqing_alt1_1794906881562.webp",
    "/src/assets/images/liuqing_lingerie_alt2_1795077956049.jpg",
  ],
  fengzhi: [
    "/src/assets/images/char_fengzhi_princess_1794843150016.webp",
    "/src/assets/images/char_fengzhi_alt1_1794906883078.webp",
    "/src/assets/images/fengzhi_lingerie_alt2_1795077955200.jpg",
  ],
  yaoling: [
    "/src/assets/images/char_yaoling_herbfairy_1794843152426.webp",
    "/src/assets/images/char_yaoling_alt1_1794906882943.webp",
    "/src/assets/images/yaoling_lingerie_alt2_1795077955504.jpg",
  ],
  xuanji: [
    "/src/assets/images/char_xuanji_matron_1794843149640.webp",
    "/src/assets/images/char_xuanji_alt1_1794906885662.webp",
    "/src/assets/images/xuanji_lingerie_alt2_1795077956379.jpg",
  ],
  xiuyin: [
    "/src/assets/images/char_xiuyin_flute_1794843152350.webp",
    "/src/assets/images/xiuyin_pavilion_alt1_1795077999659.jpg",
    "/src/assets/images/xiuyin_lingerie_alt2_1795078006244.jpg",
  ],
  qinshuang: [
    "/src/assets/images/char_qinshuang_thunder_1794843151889.webp",
    "/src/assets/images/qinshuang_pavilion_alt1_1795078006632.jpg",
    "/src/assets/images/qinshuang_lingerie_alt2_1795078007947.jpg",
  ],
  yingxue: [
    "/src/assets/images/char_yingxue_ranger_1794843151059.webp",
    "/src/assets/images/yingxue_pavilion_alt1_1795078006672.jpg",
  ],
  duguxue: [
    "/src/assets/images/char_duguxue_woman_1794843248970.webp",
    "/src/assets/images/duguxue_pavilion_alt1_1795078008059.jpg",
    "/src/assets/images/duguxue_lingerie_alt2_1795078007268.jpg",
  ],
  yanming: [
    "/src/assets/images/char_yanming_mature_1795076763928.jpg",
    "/src/assets/images/yanming_pavilion_alt1_1795078007044.jpg",
    "/src/assets/images/yanming_lingerie_alt2_1795078007150.jpg",
  ],
  lengshuang: [
    "/src/assets/images/char_lengshuang_queen_1794843153139.webp",
    "/src/assets/images/lengshuang_lingerie_alt2_1795078046164.jpg",
  ],
  meiying: [
    "/src/assets/images/char_meiying_fox_1794843250799.webp",
    "/src/assets/images/meiying_pavilion_alt1_1795078044342.jpg",
    "/src/assets/images/meiying_lingerie_alt2_1795078044647.jpg",
  ],
  shuyao: [
    "/src/assets/images/char_shuyao_ghost_1794843251126.webp",
    "/src/assets/images/shuyao_pavilion_alt1_1795078044470.jpg",
    "/src/assets/images/shuyao_lingerie_alt2_1795078046112.jpg",
  ],
};

export function getCompanionPoseCount(companionId: string): number {
  return COMPANION_ART_SETS[companionId]?.length ?? 1;
}

/**
 * Returns the companion portrait closest to the requested progression index (0..4),
 * gracefully falling back if a companion currently has fewer than 5 poses.
 */
export function getCompanionArtByStage(c: Companion, preferredIndex: number): string {
  const list = COMPANION_ART_SETS[c.id];
  if (!list || list.length === 0) return c.portraitUrl;
  const clamped = Math.max(0, Math.min(list.length - 1, preferredIndex));
  return list[clamped] ?? c.portraitUrl;
}

/**
 * Detects which Milestone Scene is occurring and pairs it with the dedicated 16:9 Event CG
 * and the companion's stage-matched portrait.
 */
export function resolveMilestoneIllustration(
  c: Companion,
  milestone: {
    id: string;
    kind: string;
    isFadeToBlack?: boolean;
    elevationRank?: string;
  }
): {
  backdropUrl: string;
  companionPortrait: string;
  sceneBadge: string;
  isFullEventCg: boolean;
} {
  if (c.gender === "male") {
    const isWarPact =
      milestone.id === "m3" ||
      milestone.id === "m4_brother" ||
      milestone.id === "m4_marshal" ||
      Boolean(milestone.elevationRank);
    return {
      backdropUrl: isWarPact
        ? MILESTONE_SCENE_CGS.brotherBloodPact
        : MILESTONE_SCENE_CGS.brotherTavernSpar,
      companionPortrait: getCompanionArtByStage(c, isWarPact ? 1 : 0),
      sceneBadge: isWarPact ? "Blood-Banner War Altar" : "Moonlit Martial Terrace",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m5_velvet_dawn") {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.bridalDawn,
      companionPortrait: getCompanionArtByStage(c, 4),
      sceneBadge: "Bridal Dawn Sanctuary",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m4_concubine" || milestone.elevationRank === "Imperial Concubine") {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.imperialConcubine,
      companionPortrait: getCompanionArtByStage(c, 3),
      sceneBadge: "Imperial Inner Palace",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m4_partner" || milestone.elevationRank === "Dao Partner") {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.daoPartner,
      companionPortrait: getCompanionArtByStage(c, 3),
      sceneBadge: "Starlit Dao Vow Terrace",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m4_devotee" || milestone.elevationRank === "Corrupted Devotee") {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.corruptedDevotee,
      companionPortrait: getCompanionArtByStage(c, 4),
      sceneBadge: "Obsidian Lotus Sanctum",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m3" || milestone.isFadeToBlack) {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.crimsonCanopy,
      companionPortrait: getCompanionArtByStage(c, 4),
      sceneBadge: "Behind the Crimson Canopy",
      isFullEventCg: true,
    };
  }

  if (milestone.id === "m2" || milestone.kind === "kiss") {
    return {
      backdropUrl: MILESTONE_SCENE_CGS.moonlitKiss,
      companionPortrait: getCompanionArtByStage(c, 3),
      sceneBadge: "Cherry-Mist Bridge",
      isFullEventCg: true,
    };
  }

  return {
    backdropUrl: MILESTONE_SCENE_CGS.lanternTerrace,
    companionPortrait: getCompanionArtByStage(c, 1),
    sceneBadge: "Lantern Terrace Confidences",
    isFullEventCg: true,
  };
}

export interface ConversationMoodContext {
  beatTitle?: string;
  beatNarrative?: string;
  beatTheme?: string;
  messages?: ChatMessage[];
  explicitTone?: DialogueTone | null;
  isFadeToBlack?: boolean;
}

const INTIMATE_CUES =
  /\b(kiss|embrace|lips|candle|candlelight|incense|silk|bed|chamber|blush|waist|touch|breath|closer|velvet|pillow|tryst|midnight|devoted|desire|caress|hold you|stay tonight)\b/i;
const MARTIAL_CRAFT_CUES =
  /\b(spar|sword|blade|duel|battle|enemy|crisis|ambush|alchemy|cauldron|herb|pill|forge|anvil|scheme|shadow|poison|guard|tribulation|arena|array|train|hunt|wound|heal)\b/i;
const EVENING_TENDER_CUES =
  /\b(moon|lantern|evening|sunset|wine|confide|secret|heart|yearn|fond|smile|promise|alone|quiet|night|walk together|stargaz)\b/i;
const PAVILION_TEA_CUES =
  /\b(tea|scroll|study|scripture|pavilion|library|advice|sect|council|ledger|cup)\b/i;

/**
 * Dynamically selects both the scenic mood and companion artwork pose based on the
 * companion's current Affection, Trust, and the tone of the ongoing conversation.
 */
export function resolveConversationMoodIllustration(
  c: Companion,
  ctx: ConversationMoodContext = {}
): IllustrationVariant & { moodReason: string } {
  const variants = getCharacterIllustrationSet(c);
  const messages = ctx.messages ?? [];
  const lastMsg = messages.length > 0 ? messages[messages.length - 1] : undefined;
  const lastToneMsg = [...messages].reverse().find((m) => Boolean(m.tone));
  const recentSnippet = messages
    .slice(-2)
    .map((m) => `${m.text} ${m.innerThought ?? ""}`)
    .join(" ");
  const beatSnippet = `${ctx.beatTitle ?? ""} ${ctx.beatNarrative ?? ""}`;
  const combinedText = `${recentSnippet} ${beatSnippet}`.trim();

  const effectiveTone = ctx.explicitTone ?? lastMsg?.tone ?? lastToneMsg?.tone ?? null;
  const isFade = Boolean(ctx.isFadeToBlack || lastMsg?.isFadeToBlack);

  // Evaluate Affection + Trust together so intimacy/candor visually feel earned
  const highBond = c.affection >= 60 && c.trust >= 50;
  const midBond = c.affection >= 35 && c.trust >= 30;
  const solidTrust = c.trust >= 45;
  const guardedBond = c.trust < 25 && c.affection < 35;

  let targetMood: CharacterIllustrationMood = "courtyard";
  let poseIndex = 0;
  let moodReason = "Morning Courtyard";

  if (
    c.gender === "female" &&
    (isFade ||
      effectiveTone === "intimate" ||
      effectiveTone === "sultry" ||
      ctx.beatTheme === "covenant" ||
      INTIMATE_CUES.test(combinedText))
  ) {
    if (effectiveTone === "sultry") {
      targetMood = "candlelight";
      poseIndex = 4;
      moodReason = isFade ? "Candlelit Intimacy" : "Sultry Candlelight";
    } else if (isFade || highBond) {
      targetMood = "candlelight";
      poseIndex = 4;
      moodReason = isFade ? "Candlelit Intimacy" : "Deep Intimate Trust";
    } else if (midBond) {
      targetMood = "pavilion";
      poseIndex = 3;
      moodReason = "Warming Evening Glow";
    } else {
      targetMood = "courtyard";
      poseIndex = c.trust >= 20 ? 1 : 0;
      moodReason = "Guarded Composure";
    }
  } else if (
    effectiveTone === "villain" ||
    ctx.beatTheme === "crisis" ||
    MARTIAL_CRAFT_CUES.test(combinedText)
  ) {
    targetMood = "arena";
    poseIndex = 2;
    moodReason =
      effectiveTone === "villain"
        ? guardedBond
          ? "Sharp Defiance"
          : "Dark Tension"
        : "Martial & Craft Poise";
  } else if (
    effectiveTone === "charm" ||
    EVENING_TENDER_CUES.test(combinedText)
  ) {
    if (c.gender === "female" && highBond && c.affection >= 75) {
      targetMood = "candlelight";
      poseIndex = 3;
      moodReason = "Tender Devotion";
    } else if (midBond) {
      targetMood = "pavilion";
      poseIndex = 3;
      moodReason = "Evening Glow";
    } else if (!guardedBond) {
      targetMood = "pavilion";
      poseIndex = 1;
      moodReason = "Tea & Courting";
    } else {
      targetMood = "courtyard";
      poseIndex = 0;
      moodReason = "Polite Distance";
    }
  } else if (
    effectiveTone === "noble" ||
    ctx.beatTheme === "duty" ||
    ctx.beatTheme === "courtyard" ||
    PAVILION_TEA_CUES.test(combinedText)
  ) {
    if (solidTrust) {
      targetMood = "pavilion";
      poseIndex = 1;
      moodReason = "Trusted Counsel";
    } else {
      targetMood = "courtyard";
      poseIndex = 0;
      moodReason = "Sect Etiquette";
    }
  } else {
    if (c.gender === "female" && c.affection >= 75 && c.trust >= 65) {
      targetMood = "candlelight";
      poseIndex = 4;
      moodReason = "Candlelit Devotion";
    } else if (highBond || (c.affection >= 50 && c.trust >= 40)) {
      targetMood = "pavilion";
      poseIndex = 3;
      moodReason = "Evening Glow";
    } else if (midBond || solidTrust) {
      targetMood = "pavilion";
      poseIndex = 1;
      moodReason = "Tea & Scroll";
    } else {
      targetMood = getDefaultMoodForCompanion(c);
      poseIndex =
        targetMood === "arena"
          ? 2
          : targetMood === "pavilion"
          ? 1
          : 0;
      moodReason = "Courtyard Mist";
    }
  }

  const poseCount = getCompanionPoseCount(c.id);
  const companionTurns = messages.filter((m) => m.role === "companion").length;

  // Determine how far up the pose ladder this companion's bond & moment unlock
  const maxStage =
    c.gender === "female"
      ? isFade ||
        effectiveTone === "intimate" ||
        effectiveTone === "sultry" ||
        (c.affection >= 55 && c.trust >= 45)
        ? poseCount - 1
        : c.affection >= 35 && c.trust >= 25
        ? Math.min(poseCount - 1, poseCount >= 4 ? 3 : 1)
        : Math.min(poseCount - 1, 1)
      : poseCount - 1;

  // Loop smoothly across unlocked poses across conversation turns while escalating spiciness for females
  if (poseCount > 1 && maxStage > 0) {
    if ((isFade || effectiveTone === "sultry") && c.gender === "female") {
      poseIndex = poseCount - 1;
      targetMood = "candlelight";
      moodReason = isFade ? "Candlelit Intimacy" : "Sultry Candlelight";
    } else if (c.gender === "female" && (effectiveTone === "intimate" || INTIMATE_CUES.test(combinedText)) && maxStage >= 2) {
      const spicyPool =
        maxStage >= 3
          ? [maxStage, maxStage - 1, Math.max(0, maxStage - 2)]
          : [maxStage, Math.max(0, maxStage - 1)];
      poseIndex = spicyPool[companionTurns % spicyPool.length];
    } else {
      const clampedBase = Math.max(0, Math.min(maxStage, poseIndex));
      poseIndex = (clampedBase + companionTurns) % (maxStage + 1);
    }
  } else {
    poseIndex = Math.max(0, Math.min(poseCount - 1, poseIndex));
  }

  // Align scene backdrop & lighting with the looped pose tier
  if (poseCount === 3 && poseIndex === 2 && c.gender === "female") {
    targetMood = "candlelight";
    if (!isFade && effectiveTone !== "sultry") moodReason = "Candlelit Silk";
  } else if (poseIndex >= 4 && c.gender === "female") {
    targetMood = "candlelight";
  } else if (poseIndex === 3) {
    targetMood = c.affection >= 70 ? "candlelight" : "pavilion";
  } else if (poseIndex === 2) {
    targetMood = "arena";
  } else if (poseIndex === 1) {
    targetMood = "pavilion";
  } else if (poseIndex === 0 && companionTurns > 0 && effectiveTone !== "sultry" && !isFade) {
    targetMood = "courtyard";
  }

  const variant = variants.find((v) => v.mood === targetMood) ?? variants[0];
  const resolvedUrl = getCompanionArtByStage(c, poseIndex);
  const clampedIdx = Math.max(0, Math.min(poseCount - 1, poseIndex));

  return {
    ...variant,
    portraitUrl: resolvedUrl,
    lookIndex: clampedIdx,
    lookLabel: getCompanionLookLabel(clampedIdx, poseCount, c.gender),
    moodReason,
  };
}

/**
 * Selects the companion overview card artwork dynamically from their latest conversation mood
 * and relationship bond (removing the need for manual flip buttons on the overview page).
 */
export function getDynamicCompanionOverviewArt(
  c: Companion,
  messages: ChatMessage[] = []
): { portraitUrl: string; moodLabel: string; mood: CharacterIllustrationMood } {
  const resolved = resolveConversationMoodIllustration(c, { messages });
  return {
    portraitUrl: resolved.portraitUrl,
    moodLabel: resolved.moodReason,
    mood: resolved.mood,
  };
}

/**
 * Picks the chat-screen illustration for the Nth time a companion is opened, rotating
 * through their scene variants and COMPANION_ART_SETS poses/outfits (mapping high-bond poses to warm evening/candlelight scenes).
 */
export function getRotatingIllustration(c: Companion, openCount: number): IllustrationVariant {
  const variants = getCharacterIllustrationSet(c);
  const extra = COMPANION_ART_SETS[c.id] ?? [];
  const totalPoses = extra.length > 0 ? extra.length : variants.length;
  const n = Math.max(0, Math.floor(openCount));
  const poseIdx = n % totalPoses;

  const moodByPoseIndex: CharacterIllustrationMood[] = [
    "courtyard",
    "pavilion",
    "arena",
    "pavilion",
    "candlelight",
  ];
  const targetMood =
    extra.length >= 4
      ? moodByPoseIndex[poseIdx % moodByPoseIndex.length]
      : variants[n % variants.length].mood;
  const variant = variants.find((v) => v.mood === targetMood) ?? variants[n % variants.length];

  return {
    ...variant,
    portraitUrl: extra.length > 0 ? extra[poseIdx] : variant.portraitUrl,
    lookIndex: poseIdx,
    lookLabel: getCompanionLookLabel(poseIdx, extra.length || 1),
  };
}

