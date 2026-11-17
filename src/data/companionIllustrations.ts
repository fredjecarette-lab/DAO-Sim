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
  village: "/src/assets/images/sect_village_vista_1794841687084.jpg",
  pavilion: "/src/assets/images/pavilion_lantern_hall_1794843101470.jpg",
  arena: "/src/assets/images/sect_arena_hall_1794843100248.jpg",
  garden: "/src/assets/images/spirit_herb_garden_1794843101433.jpg",
  abode: "/src/assets/images/abode_meditation_cave_1794843100710.jpg",
  alchemy: "/src/assets/images/alchemy_cauldron_hall_1794843100617.jpg",
  dragon: "/src/assets/images/expedition_dragon_inkwash_1794843255056.jpg",
} as const;

// Alternate portrait pairings so key companions swap distinct illustrated portraits across moods
const ALT_PORTRAITS: Record<string, Partial<Record<CharacterIllustrationMood, string>>> = {
  shenlian: {
    pavilion: "/src/assets/images/portrait_shen_lian_1794841688556.jpg",
    candlelight: "/src/assets/images/portrait_shen_lian_1794841688556.jpg",
  },
  ruoxi: {
    arena: "/src/assets/images/portrait_bai_ruoxi_1794841689504.jpg",
    candlelight: "/src/assets/images/portrait_bai_ruoxi_1794841689504.jpg",
  },
  qingcheng: {
    pavilion: "/src/assets/images/portrait_gu_qingcheng_1794841690972.jpg",
  },
  xinglan: {
    pavilion: "/src/assets/images/companion_qingcheng_gufeng_1794842364919.jpg",
  },
  waner: {
    candlelight: "/src/assets/images/portrait_ye_waner_1794841688090.jpg",
  },
  chiyue: {
    pavilion: "/src/assets/images/companion_waner_gufeng_1794842362941.jpg",
  },
  duguxue: {
    arena: "/src/assets/images/char_duguxue_bloodsword_1794843154412.jpg",
  },
};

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
 * Extra illustrations per companion for the chat screen. Empty for now — when real
 * art exists, list image URLs here (e.g. `shenlian: ["/src/assets/images/a.jpg", ...]`)
 * and the chat screen will rotate through them each time the companion is opened.
 */
export const COMPANION_ART_SETS: Partial<Record<string, string[]>> = {};

/**
 * Picks the chat-screen illustration for the Nth time a companion is opened, rotating
 * through their scene variants (and through COMPANION_ART_SETS portraits when provided).
 */
export function getRotatingIllustration(c: Companion, openCount: number): IllustrationVariant {
  const variants = getCharacterIllustrationSet(c);
  const n = Math.max(0, Math.floor(openCount));
  const variant = variants[n % variants.length];
  const extra = COMPANION_ART_SETS[c.id] ?? [];
  return extra.length > 0 ? { ...variant, portraitUrl: extra[n % extra.length] } : variant;
}
