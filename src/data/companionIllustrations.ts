import { Companion } from "../types/game";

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
}

export interface PivotalSceneData {
  id: string;
  kind:
    | "breakthrough"
    | "recruit"
    | "kiss"
    | "tryst"
    | "elevation"
    | "verdict";
  title: string;
  subtitle: string;
  backdropUrl: string;
  companionId?: string;
  companionName?: string;
  companionPortrait?: string;
  companionFilter?: string;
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
 * Index 0 is the companion's primary portrait; subsequent entries are alternate poses/outfits.
 */
export const COMPANION_ART_SETS: Partial<Record<string, string[]>> = {
  linyue: [
    "/src/assets/images/char_linyue_base_1794906396551.webp",
    "/src/assets/images/char_linyue_alt1_1794906626971.webp",
  ],
  waner: [
    "/src/assets/images/char_waner_base_1794906402409.webp",
    "/src/assets/images/char_waner_alt1_1794906627171.webp",
  ],
  qingxue: [
    "/src/assets/images/char_qingxue_base_1794906492930.webp",
    "/src/assets/images/char_qingxue_alt1_1794906631592.webp",
  ],
  shenlian: [
    "/src/assets/images/char_shenlian_base_1794906494588.webp",
    "/src/assets/images/char_shenlian_alt1_1794906628206.webp",
  ],
  ruoxi: [
    "/src/assets/images/char_ruoxi_base_1794906494014.webp",
    "/src/assets/images/char_ruoxi_alt1_1794906630066.webp",
  ],
  qingcheng: [
    "/src/assets/images/char_qingcheng_base_1794906496558.webp",
    "/src/assets/images/char_qingcheng_alt1_1794906632189.webp",
  ],
  sutang: [
    "/src/assets/images/char_sutang_base_1794906497247.webp",
    "/src/assets/images/char_sutang_alt1_1794906632438.webp",
  ],
  yunxi: [
    "/src/assets/images/char_yunxi_base_1794906499492.webp",
    "/src/assets/images/char_yunxi_alt1_1794906634168.webp",
  ],
  chilian: [
    "/src/assets/images/char_chilian_base_1794906497864.webp",
    "/src/assets/images/char_chilian_alt1_1794906634554.webp",
  ],
  huaqing: [
    "/src/assets/images/char_huaqing_base_1794906406923.webp",
    "/src/assets/images/char_huaqing_alt1_1794906637152.webp",
  ],
  xinglan: [
    "/src/assets/images/char_xinglan_base_1794906495925.webp",
    "/src/assets/images/char_xinglan_alt1_1794906637550.webp",
  ],
  chiyue: [
    "/src/assets/images/char_chiyue_base_1794906499887.webp",
    "/src/assets/images/char_chiyue_alt1_1794906638184.webp",
  ],
  mingyue: [
    "/src/assets/images/char_mingyue_pipa_1794843147043.webp",
    "/src/assets/images/char_mingyue_alt1_1794906638935.webp",
  ],
  huaqian: [
    "/src/assets/images/char_huaqian_assassin_1794843149017.webp",
    "/src/assets/images/char_huaqian_alt1_1794906642234.webp",
  ],
  zhaolinyu: [
    "/src/assets/images/char_zhaolinyu_heiress_1794843147891.webp",
    "/src/assets/images/char_zhaolinyu_alt1_1794906881039.webp",
  ],
  liuqing: [
    "/src/assets/images/char_liuqing_courtesan_1794843149745.webp",
    "/src/assets/images/char_liuqing_alt1_1794906881562.webp",
  ],
  fengzhi: [
    "/src/assets/images/char_fengzhi_princess_1794843150016.webp",
    "/src/assets/images/char_fengzhi_alt1_1794906883078.webp",
  ],
  yaoling: [
    "/src/assets/images/char_yaoling_herbfairy_1794843152426.webp",
    "/src/assets/images/char_yaoling_alt1_1794906882943.webp",
  ],
  xuanji: [
    "/src/assets/images/char_xuanji_base_1794906520133.webp",
    "/src/assets/images/char_xuanji_alt1_1794906885662.webp",
  ],
};

export function getCompanionPoseCount(companionId: string): number {
  return COMPANION_ART_SETS[companionId]?.length ?? 1;
}

/**
 * Picks the chat-screen illustration for the Nth time a companion is opened, rotating
 * through their scene variants (and through COMPANION_ART_SETS poses/outfits when provided).
 */
export function getRotatingIllustration(c: Companion, openCount: number): IllustrationVariant {
  const variants = getCharacterIllustrationSet(c);
  const n = Math.max(0, Math.floor(openCount));
  const variant = variants[n % variants.length];
  const extra = COMPANION_ART_SETS[c.id] ?? [];
  return extra.length > 0 ? { ...variant, portraitUrl: extra[n % extra.length] } : variant;
}
