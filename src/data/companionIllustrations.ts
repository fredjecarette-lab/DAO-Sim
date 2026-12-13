import { ChatMessage, Companion, DialogueTone, EquipSlot, GearInstance, GearRarity } from "../types/game";
import { artFor } from "./artRegistry";
import { BOUDOIR_THEMES, LOOK_OUTFITS, NIGHT_THEMES } from "./companionWardrobe";
import { levelForTier } from "../game/combatMath";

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
  /** A piece of gear the scene leaves (a tale's keepsake: game/taleKeepsake.ts), shown with its icon. */
  keepsake?: SceneKeepsake;
  /** Its grade gets its moment as the scene opens (not on a replay). */
  celebrate?: boolean;
  /** A way on from the scene (a sovereign sworn: to her court, for the pact). */
  action?: { label: string; run: () => void };
}

export interface SceneKeepsake {
  name: string;
  slot: EquipSlot;
  recipeId: string;
  rarity: GearRarity;
  /** "Heaven · Treasure · Lv 22 · +40 Power". */
  note: string;
}

const SLOT_WORD: Partial<Record<EquipSlot, string>> = { weapon: "Weapon", armor: "Robe", treasure: "Treasure" };
export function keepsakeOf(g: GearInstance): SceneKeepsake {
  return {
    name: g.name,
    slot: g.slot,
    recipeId: g.recipeId,
    rarity: g.rarity,
    note: `${g.rarity} · ${SLOT_WORD[g.slot] ?? g.slot} · Lv ${levelForTier(g.tier)} · +${g.stats.power} Power`,
  };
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
  lanternTerrace: "/src/assets/images/ms_lantern_terrace_1794996034684.webp",
  moonlitKiss: "/src/assets/images/cg_moonlit_kiss.webp",
  crimsonCanopy: "/src/assets/images/cg_crimson_canopy.webp",
  imperialConcubine: "/src/assets/images/cg_imperial_concubine.webp",
  daoPartner: "/src/assets/images/cg_dao_partner.webp",
  corruptedDevotee: "/src/assets/images/cg_corrupted_devotee.webp",
  bridalDawn: "/src/assets/images/cg_bridal_dawn.webp",
  brotherTavernSpar: "/src/assets/images/ms_brother_tavern_spar_1794996039409.webp",
  brotherBloodPact: "/src/assets/images/ms_brother_blood_pact_1794996038611.webp",
  jointCandlelight: "/src/assets/images/cg_joint_qingcheng_waner.webp",
  jointLotusBath: "/src/assets/images/cg_joint_chilian_mingyue.webp",
  jointWanerQingxue: "/src/assets/images/cg_joint_waner_qingxue.webp",
  jointMingyueLiuqing: "/src/assets/images/cg_joint_mingyue_liuqing.webp",
  jointMeiyingShuyao: "/src/assets/images/cg_joint_meiying_shuyao.webp",
  jointYaolingXiuyin: "/src/assets/images/cg_joint_yaoling_xiuyin.webp",
  jointSutangLinyue: "/src/assets/images/cg_joint_sutang_linyue.webp",
  jointShenlianYaoling: "/src/assets/images/cg_joint_shenlian_yaoling.webp",
  jointChiyueYemo: "/src/assets/images/cg_joint_chiyue_yemo.webp",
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
    subtitle: "Milestone II · Sovereign & Su Qingxue Under Petals",
    imageUrl: MILESTONE_SCENE_CGS.moonlitKiss,
  },
  {
    id: "cg_crimson_canopy",
    title: "Behind the Crimson Canopy",
    subtitle: "Milestone III · Sovereign & Ye Wan'er Lotus Chamber",
    imageUrl: MILESTONE_SCENE_CGS.crimsonCanopy,
  },
  {
    id: "cg_imperial_concubine",
    title: "Imperial Inner Palace",
    subtitle: "Milestone IV · Crowning Gu Qingcheng",
    imageUrl: MILESTONE_SCENE_CGS.imperialConcubine,
  },
  {
    id: "cg_dao_partner",
    title: "Starlit Dao Vow Terrace",
    subtitle: "Milestone IV · Eternal Covenant with Fairy Yun Xi",
    imageUrl: MILESTONE_SCENE_CGS.daoPartner,
  },
  {
    id: "cg_corrupted_devotee",
    title: "Obsidian Lotus Sanctum",
    subtitle: "Milestone IV · Demoness Chi Lian's Devotion",
    imageUrl: MILESTONE_SCENE_CGS.corruptedDevotee,
  },
  {
    id: "cg_bridal_dawn",
    title: "Bridal Dawn Sanctuary",
    subtitle: "Milestone V · Morning After with Lin Yue",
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
    title: "Terms and Conditions (Three-Way)",
    subtitle: "Shared Night · Gu Qingcheng & Ye Wan'er",
    imageUrl: MILESTONE_SCENE_CGS.jointCandlelight,
  },
  {
    id: "cg_joint_lotus_bath",
    title: "The Nightingale in the Steam (Three-Way)",
    subtitle: "Shared Night · Demoness Chi Lian & Ming Yue",
    imageUrl: MILESTONE_SCENE_CGS.jointLotusBath,
  },
  {
    id: "cg_joint_waner_qingxue",
    title: "Moon on the Railing (Three-Way)",
    subtitle: "Shared Night · Ye Wan'er & Su Qingxue",
    imageUrl: MILESTONE_SCENE_CGS.jointWanerQingxue,
  },
  {
    id: "cg_joint_mingyue_liuqing",
    title: "The Unsent Songs (Three-Way)",
    subtitle: "Shared Night · Ming Yue & Liu Qing",
    imageUrl: MILESTONE_SCENE_CGS.jointMingyueLiuqing,
  },
  {
    id: "cg_joint_meiying_shuyao",
    title: "Foxfire and Cold Hands (Three-Way)",
    subtitle: "Shared Night · Mei Ying & Shu Yao",
    imageUrl: MILESTONE_SCENE_CGS.jointMeiyingShuyao,
  },
  {
    id: "cg_joint_yaoling_xiuyin",
    title: "Rain on the Bamboo (Three-Way)",
    subtitle: "Shared Night · Yao Ling & Xiu Yin",
    imageUrl: MILESTONE_SCENE_CGS.jointYaolingXiuyin,
  },
  {
    id: "cg_joint_sutang_linyue",
    title: "The Kettle for Three (Three-Way)",
    subtitle: "Shared Night · Su Tang & Lin Yue",
    imageUrl: MILESTONE_SCENE_CGS.jointSutangLinyue,
  },
  {
    id: "cg_joint_shenlian_yaoling",
    title: "The Dual-Qi Lesson (Three-Way)",
    subtitle: "Shared Night · Shen Lian & Yao Ling",
    imageUrl: MILESTONE_SCENE_CGS.jointShenlianYaoling,
  },
  {
    id: "cg_joint_chiyue_yemo",
    title: "Only Chairs (Three-Way)",
    subtitle: "Shared Night · Matriarch Chi Yue & Empress Ye Mo",
    imageUrl: MILESTONE_SCENE_CGS.jointChiyueYemo,
  },
  ...(
    [
      ["two_who_walked_out", "Two Who Walked Out (Three-Way)", "Shared Night · Princess Feng Zhi & Gu Qingcheng"],
      ["two_furs_one_fire", "Two Furs, One Fire (Three-Way)", "Shared Night · Ying Xue & Qin Shuang"],
      ["first_snow_spar", "First Snow Spar (Three-Way)", "Shared Night · Bai Ruoxi & Su Qingxue"],
      ["sparks_off_the_anvil", "Sparks off the Anvil (Three-Way)", "Shared Night · Yan Ming & Dugu Xue"],
      ["tribute_on_the_tiger_pelt", "Tribute on the Tiger Pelt (Three-Way)", "Shared Night · War-Queen Feng Ling & Yan Ming"],
      ["nine_masks_at_the_lantern_festival", "Nine Masks at the Lantern Festival (Three-Way)", "Shared Night · Mei Ying & Ye Wan'er"],
      ["peaches_and_old_wine", "Peaches and Old Wine (Three-Way)", "Shared Night · Matron Xuan Ji & Shen Lian"],
      ["two_fated_brides", "Two Fated Brides (Three-Way)", "Shared Night · Shen Yi & Su Qingxue"],
      ["the_unwritten_page", "The Unwritten Page (Three-Way)", "Shared Night · Qing Mo & Saintess Xing Lan"],
      ["the_contract_she_bought", "The Contract She Bought (Three-Way)", "Shared Night II · Liu Qing & Ming Yue"],
      ["the_veil_lifted", "The Veil Lifted (Three-Way)", "Shared Night II · Shu Yao & Mei Ying"],
      ["leaves_and_ink", "Leaves and Ink (Three-Way)", "Shared Night II · Yao Ling & Xiu Yin"],
      ["the_saint_falls_on_purpose", "The Saint Falls on Purpose (Three-Way)", "Shared Night II · Su Qingxue & Ye Wan'er"],
      ["the_rematch", "The Rematch (Three-Way)", "Shared Night II · Qin Shuang & Ying Xue"],
    ] as const
  )
    .map(([sceneId, title, subtitle]): ArtGalleryPlate | null => {
      const imageUrl = artFor("joint", sceneId);
      return imageUrl ? { id: `cg_joint_${sceneId}`, title, subtitle, imageUrl } : null;
    })
    .filter((entry): entry is ArtGalleryPlate => entry !== null),
  ...(
    [
      ["linyue_m5", "A Thread No Script Can Read", "Milestone V · Lin Yue (Dao Partner)"],
      ["waner_m5", "The Devotee in Crimson", "Milestone V · Ye Wan'er (Corrupted Devotee)"],
      ["qingxue_m4", "Sword Set Aside", "Milestone IV · Su Qingxue (Intimate)"],
      ["qingxue_m5", "Two Swords, One Path", "Milestone V · Su Qingxue (Dao Partner)"],
      ["shenlian_m4", "Twin Cauldron, After Midnight", "Milestone IV · Shen Lian (Intimate)"],
      ["shenlian_m5", "Consort of the Nine Tripods", "Milestone V · Shen Lian (Imperial Concubine)"],
      ["ruoxi_m4", "Winner Chooses", "Milestone IV · Bai Ruoxi (Intimate)"],
      ["ruoxi_m5", "Right Flank", "Milestone V · Bai Ruoxi (Dao Partner)"],
      ["qingcheng_m4", "Clause Three", "Milestone IV · Gu Qingcheng (Intimate)"],
      ["yunxi_m4", "The Mist Bath Pavilion", "Milestone IV · Fairy Yun Xi (Intimate)"],
      ["fengzhi_m4", "The Observatory After Midnight", "Milestone IV · Princess Feng Zhi (Intimate)"],
      ["fengzhi_m5", "The Shadow Empress", "Milestone V · Princess Feng Zhi (Corrupted Devotee)"],
      ["xuanji_m4", "Warm Spring, Late Hour", "Milestone IV · Matron Xuan Ji (Intimate)"],
      ["xuanji_m5", "One Scandal, Allowed", "Milestone V · Matron Xuan Ji (Imperial Concubine)"],
      ["chilian_m4", "Crimson Silk, Rising Steam", "Milestone IV · Demoness Chi Lian (Intimate)"],
      ["huaqing_m4", "Crown Off", "Milestone IV · Empress Hua Qing (Intimate)"],
      ["huaqing_m5", "Two Thrones, One Gate", "Milestone V · Empress Hua Qing (Dao Partner)"],
      ["xinglan_m4", "Unforeseen", "Milestone IV · Saintess Xing Lan (Intimate)"],
      ["xinglan_m5", "A Story With Two Authors", "Milestone V · Saintess Xing Lan (Dao Partner)"],
      ["chiyue_m4", "Eclipse", "Milestone IV · Matriarch Chi Yue (Intimate)"],
      ["chiyue_m5", "Partner at the Edge of Heaven", "Milestone V · Matriarch Chi Yue (Dao Partner)"],
      ["fengling_m4", "The Tiger-Pelt Divan", "Milestone IV · War-Queen Feng Ling (Intimate)"],
      ["fengling_m5", "Thirteen Banners, One Oath", "Milestone V · War-Queen Feng Ling (Elevation)"],
      ["lengshuang_m4", "The Hearth in the Ice Palace", "Milestone IV · Queen Leng Shuang (Intimate)"],
      ["lengshuang_m5", "Two Thrones, One Winter", "Milestone V · Queen Leng Shuang (Elevation)"],
      ["yemo_m4", "The Empress Dismisses Her Court", "Milestone IV · Empress Ye Mo (Intimate)"],
      ["yemo_m5", "Consort, Both Ways", "Milestone V · Empress Ye Mo (Elevation)"],
      ["linyue_m1", "The Bitterest Tea in Cloudpeak", "Milestone I · Lin Yue"],
      ["linyue_m2", "Rain on the Herb Terrace", "Milestone II · Lin Yue (First Kiss)"],
      ["linyue_m3", "Night Watch in the Sickroom", "Milestone III · Lin Yue"],
      ["waner_m1", "Commentary From the Balcony", "Milestone I · Ye Wan'er"],
      ["waner_m2", "A Kiss for the Critic", "Milestone II · Ye Wan'er (First Kiss)"],
      ["waner_m3", "Without the Fan", "Milestone III · Ye Wan'er"],
      ["qingxue_m1", "The Inspection Notebook", "Milestone I · Su Qingxue"],
      ["qingxue_m3", "The Girl Under the Well-Lid", "Milestone III · Su Qingxue"],
      ["shenlian_m1", "A Thorough Examination", "Milestone I · Shen Lian"],
      ["shenlian_m2", "Taste Test", "Milestone II · Shen Lian (First Kiss)"],
      ["shenlian_m3", "How Old Are You, Really?", "Milestone III · Shen Lian"],
      ["ruoxi_m1", "Forty-Seven Marks on the Wall", "Milestone I · Bai Ruoxi"],
      ["ruoxi_m2", "The Prize for One Point", "Milestone II · Bai Ruoxi (First Kiss)"],
      ["ruoxi_m3", "Bandages", "Milestone III · Bai Ruoxi"],
      ["qingcheng_m1", "An Audit of the Sect", "Milestone I · Gu Qingcheng"],
      ["qingcheng_m2", "Terms of a Kiss", "Milestone II · Gu Qingcheng (First Kiss)"],
      ["qingcheng_m3", "A Gift at Sixteen", "Milestone III · Gu Qingcheng"],
      ["sutang_m1", "Gossip Hour", "Milestone I · Su Tang"],
      ["sutang_m2", "The Secret She Doesn't Sell", "Milestone II · Su Tang (First Kiss)"],
      ["sutang_m3", "What the Maid Remembers", "Milestone III · Su Tang"],
      ["sutang_m4", "The Kettle Can Wait", "Milestone IV · Su Tang (Intimate)"],
      ["sutang_m5", "Lady of the Teacup Court", "Milestone V · Su Tang (Imperial Concubine)"],
      ["yunxi_m1", "The Tea Ceremony Correction", "Milestone I · Fairy Yun Xi"],
      ["yunxi_m2", "A Hundred Years Without a Kiss", "Milestone II · Fairy Yun Xi (First Kiss)"],
      ["yunxi_m3", "The Orphans She Raised", "Milestone III · Fairy Yun Xi"],
      ["chilian_m1", "Whoever Looks Away Pours", "Milestone I · Demoness Chi Lian"],
      ["chilian_m2", "Kneel, Boy", "Milestone II · Demoness Chi Lian (First Kiss)"],
      ["chilian_m3", "Everyone in My Line Leaves", "Milestone III · Demoness Chi Lian"],
      ["fengzhi_m1", "Weiqi at Dusk", "Milestone I · Princess Feng Zhi"],
      ["fengzhi_m2", "The Seal Pressed Twice", "Milestone II · Princess Feng Zhi (First Kiss)"],
      ["fengzhi_m3", "Unpinned", "Milestone III · Princess Feng Zhi"],
    ] as const
  )
    .map(([milestoneId, title, subtitle]): ArtGalleryPlate | null => {
      const imageUrl = artFor("milestones", milestoneId);
      return imageUrl ? { id: `cg_ms_${milestoneId}`, title, subtitle, imageUrl } : null;
    })
    .filter((entry): entry is ArtGalleryPlate => entry !== null),
];

const JOINT_PAIR_CGS: Record<string, { url: string; badge: string }> = {
  "qingxue+waner": {
    url: MILESTONE_SCENE_CGS.jointWanerQingxue,
    badge: "Plum-Blossom Moon Terrace",
  },
  "liuqing+mingyue": {
    url: MILESTONE_SCENE_CGS.jointMingyueLiuqing,
    badge: "Lantern Lotus River Boat",
  },
  "meiying+shuyao": {
    url: MILESTONE_SCENE_CGS.jointMeiyingShuyao,
    badge: "Twilight Soul-Lantern Hall",
  },
  "xiuyin+yaoling": {
    url: MILESTONE_SCENE_CGS.jointYaolingXiuyin,
    badge: "Rain-Swept Bamboo Pavilion",
  },
  "linyue+sutang": {
    url: MILESTONE_SCENE_CGS.jointSutangLinyue,
    badge: "Hearth-Lit Tea Terrace Loft",
  },
  "shenlian+yaoling": {
    url: MILESTONE_SCENE_CGS.jointShenlianYaoling,
    badge: "Nine-Tripod Dual-Qi Hall",
  },
  "chilian+mingyue": {
    url: MILESTONE_SCENE_CGS.jointLotusBath,
    badge: "Lotus-Petal Hot Spring",
  },
  "qingcheng+waner": {
    url: MILESTONE_SCENE_CGS.jointCandlelight,
    badge: "Phoenix Pavilion Inner Chamber",
  },
  "chiyue+yemo": {
    url: MILESTONE_SCENE_CGS.jointChiyueYemo,
    badge: "Blood-Moon Eclipse Throne",
  },
};

export function resolveJointSceneCg(
  actorId: string,
  targetId: string,
  isBathOrWater: boolean,
  sceneId?: string,
  sceneTitle?: string
): { backdropUrl: string; sceneBadge: string } {
  if (sceneId) {
    const bespokeSceneCg = artFor("joint", sceneId);
    if (bespokeSceneCg) {
      return {
        backdropUrl: bespokeSceneCg,
        sceneBadge: sceneTitle || "Shared Night",
      };
    }
  }
  const key = [actorId, targetId].sort().join("+");
  const matched = JOINT_PAIR_CGS[key];
  if (matched) {
    return { backdropUrl: matched.url, sceneBadge: matched.badge };
  }
  return isBathOrWater
    ? {
        backdropUrl: MILESTONE_SCENE_CGS.jointLotusBath,
        sceneBadge: "Lotus-Petal Hot Spring",
      }
    : {
        backdropUrl: MILESTONE_SCENE_CGS.jointCandlelight,
        sceneBadge: "Candlelit Silk Pavilion",
      };
}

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
    subtitle: "Bagua Duelling Court & Forge Terrace",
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
  "Domain Sovereign",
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
    "/src/assets/images/linyue_healer_alt2_1794995943443.webp",
    "/src/assets/images/linyue_evening_alt3_1794995943942.webp",
    "/src/assets/images/linyue_lingerie_alt4.webp",
  ],
  waner: [
    "/src/assets/images/char_waner_base_1794906402409.webp",
    "/src/assets/images/char_waner_alt1_1794906627171.webp",
    "/src/assets/images/waner_shadow_alt2_1794995945314.webp",
    "/src/assets/images/waner_evening_alt3_1794995946921.webp",
    "/src/assets/images/waner_lingerie_alt4.webp",
  ],
  qingxue: [
    "/src/assets/images/char_qingxue_base_1794906492930.webp",
    "/src/assets/images/char_qingxue_alt1_1794906631592.webp",
    "/src/assets/images/qingxue_sword_alt2_1794995948738.webp",
    "/src/assets/images/qingxue_evening_alt3_1794995948846.webp",
    "/src/assets/images/qingxue_lingerie_alt4.webp",
  ],
  shenlian: [
    "/src/assets/images/char_shenlian_mature_1795075696432.webp",
    "/src/assets/images/char_shenlian_alt1_1794906628206.webp",
    "/src/assets/images/shenlian_alchemy_alt2_1794995950157.webp",
    "/src/assets/images/shenlian_evening_alt3_1794995952761.webp",
    "/src/assets/images/shenlian_lingerie_alt4.webp",
  ],
  ruoxi: [
    "/src/assets/images/char_ruoxi_base_1794906494014.webp",
    "/src/assets/images/char_ruoxi_alt1_1794906630066.webp",
    "/src/assets/images/ruoxi_arena_alt2_1794995954365.webp",
    "/src/assets/images/ruoxi_evening_alt3_1794995955597.webp",
    "/src/assets/images/ruoxi_lingerie_alt4.webp",
  ],
  qingcheng: [
    "/src/assets/images/char_qingcheng_mature_1795076763209.webp",
    "/src/assets/images/char_qingcheng_alt1_1794906632189.webp",
    "/src/assets/images/qingcheng_scheme_alt2_1794995957948.webp",
    "/src/assets/images/qingcheng_evening_alt3_1794996033162.webp",
    "/src/assets/images/qingcheng_lingerie_alt4.webp",
  ],
  sutang: [
    "/src/assets/images/char_sutang_base_1794906497247.webp",
    "/src/assets/images/char_sutang_alt1_1794906632438.webp",
    "/src/assets/images/sutang_flirty_alt2.webp",
    "/src/assets/images/sutang_bashful_alt3.webp",
    "/src/assets/images/sutang_lingerie_alt4.webp",
  ],
  yunxi: [
    "/src/assets/images/char_yunxi_base_1794906499492.webp",
    "/src/assets/images/char_yunxi_alt1_1794906634168.webp",
    "/src/assets/images/yunxi_flirty_alt2.webp",
    "/src/assets/images/yunxi_bashful_alt3.webp",
    "/src/assets/images/yunxi_lingerie_alt4.webp",
    "/src/assets/images/yunxi_sovereign_alt5.webp",
  ],
  chilian: [
    "/src/assets/images/char_chilian_base_1794906497864.webp",
    "/src/assets/images/char_chilian_alt1_1794906634554.webp",
    "/src/assets/images/chilian_flirty_alt2.webp",
    "/src/assets/images/chilian_bashful_alt3.webp",
    "/src/assets/images/chilian_lingerie_alt4.webp",
    "/src/assets/images/chilian_sovereign_alt5.webp",
  ],
  huaqing: [
    "/src/assets/images/char_huaqing_mature_1795075694013.webp",
    "/src/assets/images/char_huaqing_base_1794906406923.webp",
    "/src/assets/images/huaqing_flirty_alt2.webp",
    "/src/assets/images/huaqing_bashful_alt3.webp",
    "/src/assets/images/huaqing_lingerie_alt4.webp",
    "/src/assets/images/huaqing_sovereign_alt5.webp",
  ],
  xinglan: [
    "/src/assets/images/char_xinglan_base_1794906495925.webp",
    "/src/assets/images/char_xinglan_alt1_1794906637550.webp",
    "/src/assets/images/xinglan_flirty_alt2.webp",
    "/src/assets/images/xinglan_bashful_alt3.webp",
    "/src/assets/images/xinglan_lingerie_alt4.webp",
    "/src/assets/images/xinglan_sovereign_alt5.webp",
  ],
  chiyue: [
    "/src/assets/images/char_chiyue_mature_1795075694743.webp",
    "/src/assets/images/char_chiyue_alt1_1794906638184.webp",
    "/src/assets/images/chiyue_flirty_alt2.webp",
    "/src/assets/images/chiyue_bashful_alt3.webp",
    "/src/assets/images/chiyue_lingerie_alt4.webp",
    "/src/assets/images/chiyue_sovereign_alt5.webp",
  ],
  mingyue: [
    "/src/assets/images/char_mingyue_pipa_1794843147043.webp",
    "/src/assets/images/char_mingyue_alt1_1794906638935.webp",
    "/src/assets/images/mingyue_flirty_alt2.webp",
    "/src/assets/images/mingyue_bashful_alt3.webp",
    "/src/assets/images/mingyue_lingerie_alt4.webp",
  ],
  huaqian: [
    "/src/assets/images/char_huaqian_assassin_1794843149017.webp",
    "/src/assets/images/char_huaqian_alt1_1794906642234.webp",
    "/src/assets/images/huaqian_flirty_alt2.webp",
    "/src/assets/images/huaqian_bashful_alt3.webp",
    "/src/assets/images/huaqian_lingerie_alt4.webp",
  ],
  zhaolinyu: [
    "/src/assets/images/char_zhaolinyu_heiress_1794843147891.webp",
    "/src/assets/images/char_zhaolinyu_alt1_1794906881039.webp",
    "/src/assets/images/zhaolinyu_flirty_alt2.webp",
    "/src/assets/images/zhaolinyu_bashful_alt3.webp",
    "/src/assets/images/zhaolinyu_lingerie_alt4.webp",
  ],
  liuqing: [
    "/src/assets/images/char_liuqing_courtesan_1794843149745.webp",
    "/src/assets/images/char_liuqing_alt1_1794906881562.webp",
    "/src/assets/images/liuqing_flirty_alt2.webp",
    "/src/assets/images/liuqing_bashful_alt3.webp",
    "/src/assets/images/liuqing_lingerie_alt4.webp",
  ],
  fengzhi: [
    "/src/assets/images/char_fengzhi_princess_1794843150016.webp",
    "/src/assets/images/char_fengzhi_alt1_1794906883078.webp",
    "/src/assets/images/fengzhi_flirty_alt2.webp",
    "/src/assets/images/fengzhi_bashful_alt3.webp",
    "/src/assets/images/fengzhi_lingerie_alt4.webp",
    "/src/assets/images/fengzhi_sovereign_alt5.webp",
  ],
  yaoling: [
    "/src/assets/images/char_yaoling_herbfairy_1794843152426.webp",
    "/src/assets/images/char_yaoling_alt1_1794906882943.webp",
    "/src/assets/images/yaoling_flirty_alt2.webp",
    "/src/assets/images/yaoling_bashful_alt3.webp",
    "/src/assets/images/yaoling_lingerie_alt4.webp",
  ],
  xuanji: [
    "/src/assets/images/char_xuanji_matron_1794843149640.webp",
    "/src/assets/images/char_xuanji_alt1_1794906885662.webp",
    "/src/assets/images/xuanji_flirty_alt2.webp",
    "/src/assets/images/xuanji_bashful_alt3.webp",
    "/src/assets/images/xuanji_lingerie_alt4.webp",
    "/src/assets/images/xuanji_sovereign_alt5.webp",
  ],
  xiuyin: [
    "/src/assets/images/char_xiuyin_flute_1794843152350.webp",
    "/src/assets/images/xiuyin_pavilion_alt1_1795077999659.webp",
    "/src/assets/images/xiuyin_flirty_alt2.webp",
    "/src/assets/images/xiuyin_bashful_alt3.webp",
    "/src/assets/images/xiuyin_lingerie_alt4.webp",
  ],
  qinshuang: [
    "/src/assets/images/char_qinshuang_thunder_1794843151889.webp",
    "/src/assets/images/qinshuang_pavilion_alt1_1795078006632.webp",
    "/src/assets/images/qinshuang_flirty_alt2.webp",
    "/src/assets/images/qinshuang_bashful_alt3.webp",
    "/src/assets/images/qinshuang_lingerie_alt4.webp",
  ],
  yingxue: [
    "/src/assets/images/char_yingxue_ranger_1794843151059.webp",
    "/src/assets/images/yingxue_pavilion_alt1_1795078006672.webp",
    "/src/assets/images/yingxue_flirty_alt2_test.webp",
    "/src/assets/images/yingxue_bashful_alt3.webp",
    "/src/assets/images/yingxue_lingerie_alt4.webp",
  ],
  duguxue: [
    "/src/assets/images/char_duguxue_woman_1794843248970.webp",
    "/src/assets/images/duguxue_pavilion_alt1_1795078008059.webp",
    "/src/assets/images/duguxue_flirty_alt2.webp",
    "/src/assets/images/duguxue_bashful_alt3.webp",
    "/src/assets/images/duguxue_lingerie_alt4.webp",
  ],
  yanming: [
    "/src/assets/images/char_yanming_mature_1795076763928.webp",
    "/src/assets/images/yanming_pavilion_alt1_1795078007044.webp",
    "/src/assets/images/yanming_flirty_alt2.webp",
    "/src/assets/images/yanming_bashful_alt3.webp",
    "/src/assets/images/yanming_lingerie_alt4.webp",
  ],
  fengling: [
    "/src/assets/images/char_fengling_mature_1795076763391.webp",
    "/src/assets/images/fengling_fancy_alt1.webp",
    "/src/assets/images/fengling_flirty_alt2.webp",
    "/src/assets/images/fengling_bashful_alt3.webp",
    "/src/assets/images/fengling_lingerie_alt4_test.webp",
    "/src/assets/images/fengling_sovereign_alt5.webp",
  ],
  lengshuang: [
    "/src/assets/images/char_lengshuang_queen_1794843153139.webp",
    "/src/assets/images/lengshuang_fancy_alt1.webp",
    "/src/assets/images/lengshuang_flirty_alt2.webp",
    "/src/assets/images/lengshuang_bashful_v4.webp",
    "/src/assets/images/lengshuang_lingerie_alt4.webp",
    "/src/assets/images/lengshuang_sovereign_alt5.webp",
  ],
  yemo: [
    "/src/assets/images/char_yemo_mature_1795076764051.webp",
    "/src/assets/images/yemo_fancy_alt1.webp",
    "/src/assets/images/yemo_flirty_alt2.webp",
    "/src/assets/images/yemo_bashful_alt3.webp",
    "/src/assets/images/yemo_lingerie_alt4.webp",
    "/src/assets/images/yemo_sovereign_alt5.webp",
  ],
  shenyi: [
    "/src/assets/images/char_shenyi_fairy_1794843253223.webp",
    "/src/assets/images/shenyi_fancy_alt1.webp",
    "/src/assets/images/shenyi_flirty_alt2.webp",
    "/src/assets/images/shenyi_bashful_alt3.webp",
    "/src/assets/images/shenyi_lingerie_alt4.webp",
  ],
  qingmo: [
    "/src/assets/images/char_qingmo_scholar_1794843251487.webp",
    "/src/assets/images/qingmo_fancy_alt1.webp",
    "/src/assets/images/qingmo_flirty_alt2.webp",
    "/src/assets/images/qingmo_bashful_alt3.webp",
    "/src/assets/images/qingmo_lingerie_alt4.webp",
  ],
  meiying: [
    "/src/assets/images/char_meiying_fox_1794843250799.webp",
    "/src/assets/images/meiying_pavilion_alt1_1795078044342.webp",
    "/src/assets/images/meiying_flirty_alt2.webp",
    "/src/assets/images/meiying_bashful_alt3.webp",
    "/src/assets/images/meiying_lingerie_alt4.webp",
  ],
  shuyao: [
    "/src/assets/images/char_shuyao_ghost_1794843251126.webp",
    "/src/assets/images/shuyao_pavilion_alt1_1795078044470.webp",
    "/src/assets/images/shuyao_flirty_alt2.webp",
    "/src/assets/images/shuyao_bashful_alt3.webp",
    "/src/assets/images/shuyao_lingerie_alt4.webp",
  ],
  luchen: [
    "/src/assets/images/char_luchen_base_1794906499752.webp",
    "/src/assets/images/luchen_pavilion_alt1.webp",
    "/src/assets/images/luchen_martial_alt2.webp",
  ],
  hanfeng: [
    "/src/assets/images/char_hanfeng_base_1794906498030.webp",
    "/src/assets/images/hanfeng_pavilion_alt1.webp",
    "/src/assets/images/hanfeng_martial_alt2.webp",
  ],
  xiewuyou: [
    "/src/assets/images/char_xiewuyou_base_1794906501590.webp",
    "/src/assets/images/xiewuyou_pavilion_alt1.webp",
    "/src/assets/images/xiewuyou_martial_alt2.webp",
  ],
  baizhan: [
    "/src/assets/images/char_baizhan_spear_1794843254540.webp",
    "/src/assets/images/baizhan_pavilion_alt1.webp",
    "/src/assets/images/baizhan_martial_alt2.webp",
  ],
  guwen: [
    "/src/assets/images/char_guwen_mature_1795076764286.webp",
    "/src/assets/images/guwen_pavilion_alt1.webp",
    "/src/assets/images/guwen_martial_alt2.webp",
  ],
  yanfeiyan: [
    "/src/assets/images/char_yanfeiyan_base_1794906499912.webp",
    "/src/assets/images/yanfeiyan_pavilion_alt1.webp",
    "/src/assets/images/yanfeiyan_martial_alt2.webp",
  ],
  tieshan: [
    "/src/assets/images/char_tieshan_bastion_1794843254303.webp",
    "/src/assets/images/tieshan_pavilion_alt1.webp",
    "/src/assets/images/tieshan_martial_alt2.webp",
  ],
  yanluo: [
    "/src/assets/images/char_yanluo_mature_1795075694323.webp",
    "/src/assets/images/yanluo_pavilion_alt1.webp",
    "/src/assets/images/yanluo_martial_alt2.webp",
  ],
  lingxiao: [
    "/src/assets/images/char_lingxiao_marshal_1794843254553.webp",
    "/src/assets/images/lingxiao_pavilion_alt1.webp",
    "/src/assets/images/lingxiao_martial_alt2.webp",
  ],
  moqing: [
    "/src/assets/images/char_moqing_mature_1795075696556.webp",
    "/src/assets/images/moqing_pavilion_alt1.webp",
    "/src/assets/images/moqing_martial_alt2.webp",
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

// ----------------------------------------------------------------------------- lingerie (Candlelit Silk)
// A woman's pose ladder in COMPANION_ART_SETS is fixed: 0 Courtyard, 1 Pavilion, 2 Sect Craft,
// 3 Evening Glow, 4 Candlelit Silk (lingerie), and for domain sovereigns 5 Domain Sovereign.
// Extra lingerie portraits go in COMPANION_LINGERIE below, NEVER appended to COMPANION_ART_SETS
// (anything appended there is treated as an everyday pose and would show in ordinary talks).
// Instructions for image generators: GEMINI.md, "Adding lingerie portraits". (Session 7)

/** The lingerie pose's index in a woman's COMPANION_ART_SETS ladder (sets of 5 or more poses). */
export const LINGERIE_POSE_INDEX = 4;
/** Lingerie shows only after her first night: milestone 4 (bible §2, the order of firsts). */
export const LINGERIE_MIN_MILESTONES = 4;

/**
 * Extra lingerie portraits per woman (up to 3), rotated with her ladder's pose 4 in intimate moments.
 * Files: /src/assets/images/<id>_lingerie_<n>.webp, 3:4, women only.
 */
export const COMPANION_LINGERIE: Partial<Record<string, string[]>> = {
  chilian: ["/src/assets/images/chilian_lingerie_2.webp", "/src/assets/images/chilian_lingerie_v2.webp", "/src/assets/images/chilian_lingerie_3.webp"],
  chiyue: ["/src/assets/images/chiyue_lingerie_2.webp", "/src/assets/images/chiyue_lingerie_v2.webp", "/src/assets/images/chiyue_lingerie_3.webp"],
  duguxue: ["/src/assets/images/duguxue_lingerie_2.webp", "/src/assets/images/duguxue_lingerie_v2.webp", "/src/assets/images/duguxue_lingerie_3.webp"],
  fengling: ["/src/assets/images/fengling_lingerie_2.webp", "/src/assets/images/fengling_lingerie_v2.webp", "/src/assets/images/fengling_lingerie_3.webp"],
  fengzhi: ["/src/assets/images/fengzhi_lingerie_2.webp", "/src/assets/images/fengzhi_lingerie_v2.webp", "/src/assets/images/fengzhi_lingerie_3.webp"],
  huaqian: ["/src/assets/images/huaqian_lingerie_2.webp", "/src/assets/images/huaqian_lingerie_v2.webp", "/src/assets/images/huaqian_lingerie_3.webp"],
  huaqing: ["/src/assets/images/huaqing_lingerie_2.webp", "/src/assets/images/huaqing_lingerie_v2.webp", "/src/assets/images/huaqing_lingerie_3.webp"],
  lengshuang: ["/src/assets/images/lengshuang_lingerie_2.webp", "/src/assets/images/lengshuang_lingerie_v2.webp", "/src/assets/images/lengshuang_lingerie_3.webp"],
  linyue: ["/src/assets/images/linyue_lingerie_2.webp", "/src/assets/images/linyue_lingerie_v2.webp", "/src/assets/images/linyue_lingerie_3.webp"],
  liuqing: ["/src/assets/images/liuqing_lingerie_2.webp", "/src/assets/images/liuqing_lingerie_v2.webp", "/src/assets/images/liuqing_lingerie_3.webp"],
  meiying: ["/src/assets/images/meiying_lingerie_2.webp", "/src/assets/images/meiying_lingerie_v2.webp", "/src/assets/images/meiying_lingerie_3.webp"],
  mingyue: ["/src/assets/images/mingyue_lingerie_2.webp", "/src/assets/images/mingyue_lingerie_v2.webp", "/src/assets/images/mingyue_lingerie_3.webp"],
  qingcheng: ["/src/assets/images/qingcheng_lingerie_2.webp", "/src/assets/images/qingcheng_lingerie_v2.webp", "/src/assets/images/qingcheng_lingerie_3.webp"],
  qingmo: ["/src/assets/images/qingmo_lingerie_2.webp", "/src/assets/images/qingmo_lingerie_v2.webp", "/src/assets/images/qingmo_lingerie_3.webp"],
  qingxue: ["/src/assets/images/qingxue_lingerie_2.webp", "/src/assets/images/qingxue_lingerie_v2.webp", "/src/assets/images/qingxue_lingerie_3.webp"],
  qinshuang: ["/src/assets/images/qinshuang_lingerie_2.webp", "/src/assets/images/qinshuang_lingerie_v2.webp", "/src/assets/images/qinshuang_lingerie_3.webp"],
  ruoxi: ["/src/assets/images/ruoxi_lingerie_2.webp", "/src/assets/images/ruoxi_lingerie_v2.webp", "/src/assets/images/ruoxi_lingerie_3.webp"],
  shenlian: ["/src/assets/images/shenlian_lingerie_2.webp", "/src/assets/images/shenlian_lingerie_v2.webp", "/src/assets/images/shenlian_lingerie_3.webp"],
  shenyi: ["/src/assets/images/shenyi_lingerie_2.webp", "/src/assets/images/shenyi_lingerie_v2.webp", "/src/assets/images/shenyi_lingerie_3.webp"],
  shuyao: ["/src/assets/images/shuyao_lingerie_2.webp", "/src/assets/images/shuyao_lingerie_v2.webp", "/src/assets/images/shuyao_lingerie_3.webp"],
  sutang: ["/src/assets/images/sutang_lingerie_2.webp", "/src/assets/images/sutang_lingerie_v2.webp", "/src/assets/images/sutang_lingerie_3.webp"],
  waner: ["/src/assets/images/waner_lingerie_2.webp", "/src/assets/images/waner_lingerie_v2.webp", "/src/assets/images/waner_lingerie_3.webp"],
  xinglan: ["/src/assets/images/xinglan_lingerie_2.webp", "/src/assets/images/xinglan_lingerie_v2.webp", "/src/assets/images/xinglan_lingerie_3.webp"],
  xiuyin: ["/src/assets/images/xiuyin_lingerie_2.webp", "/src/assets/images/xiuyin_lingerie_v2.webp", "/src/assets/images/xiuyin_lingerie_3.webp"],
  xuanji: ["/src/assets/images/xuanji_lingerie_2.webp", "/src/assets/images/xuanji_lingerie_v2.webp", "/src/assets/images/xuanji_lingerie_3.webp"],
  yanming: ["/src/assets/images/yanming_lingerie_2.webp", "/src/assets/images/yanming_lingerie_v2.webp", "/src/assets/images/yanming_lingerie_3.webp"],
  yaoling: ["/src/assets/images/yaoling_lingerie_2.webp", "/src/assets/images/yaoling_lingerie_v2.webp", "/src/assets/images/yaoling_lingerie_3.webp"],
  yemo: ["/src/assets/images/yemo_lingerie_2.webp", "/src/assets/images/yemo_lingerie_v2.webp", "/src/assets/images/yemo_lingerie_3.webp"],
  yingxue: ["/src/assets/images/yingxue_lingerie_2.webp", "/src/assets/images/yingxue_lingerie_v2.webp", "/src/assets/images/yingxue_lingerie_3.webp"],
  yunxi: ["/src/assets/images/yunxi_lingerie_2.webp", "/src/assets/images/yunxi_lingerie_v2.webp", "/src/assets/images/yunxi_lingerie_3.webp"],
  zhaolinyu: ["/src/assets/images/zhaolinyu_lingerie_2.webp", "/src/assets/images/zhaolinyu_lingerie_v2.webp", "/src/assets/images/zhaolinyu_lingerie_3.webp"],
};

export function hasLingeriePose(c: Pick<Companion, "id" | "gender">): boolean {
  return c.gender === "female" && (COMPANION_ART_SETS[c.id]?.length ?? 0) > LINGERIE_POSE_INDEX;
}

/** True once her bond story has reached the first night (milestone 4). */
export function lingerieUnlocked(c: Pick<Companion, "id" | "gender" | "completedMilestones">): boolean {
  return hasLingeriePose(c) && (c.completedMilestones?.length ?? 0) >= LINGERIE_MIN_MILESTONES;
}

/** Every lingerie portrait she has: her ladder's pose 4, then the extra ones, then her painted boudoir portraits. */
export function lingeriePortraits(c: Pick<Companion, "id" | "gender">): string[] {
  if (c.gender !== "female") return [];
  const ladder = COMPANION_ART_SETS[c.id] ?? [];
  const base = ladder.length > LINGERIE_POSE_INDEX ? [ladder[LINGERIE_POSE_INDEX]] : [];
  return [...base, ...(COMPANION_LINGERIE[c.id] ?? []), ...boudoirPortraits(c).map((p) => p.url)];
}

// ----------------------------------------------------------------------------- more looks (companionWardrobe.ts)
type Plate = { url: string; label: string };
const painted = (category: string, id: string, slots: { id: string; name: string }[]): Plate[] =>
  slots.flatMap((s) => {
    const url = artFor(category, `${id}_${s.id}`);
    return url ? [{ url, label: s.name }] : [];
  });

/**
 * The character list's picture: one of the everyday looks the bond allows (her usual poses, never lingerie, and her
 * other outfits once painted), a different one each day, each companion on their own day. Outfits come as their
 * 1080 px copy (the list draws them small).
 */
export function rosterPortrait(c: Companion, day = Math.floor(Date.now() / 86_400_000)): string {
  if (!c.recruited) return c.portraitUrl;
  const ladder = COMPANION_ART_SETS[c.id] ?? [];
  const lingerieIdx = hasLingeriePose(c) ? LINGERIE_POSE_INDEX : -1;
  const cap = c.gender !== "female" ? Infinity : c.affection >= 55 && c.trust >= 45 ? Infinity : c.affection >= 35 && c.trust >= 25 ? 3 : 1;
  const pool = [
    ...ladder.filter((_, i) => i !== lingerieIdx && i <= cap),
    ...openLooks(c, "mid").map((p) => p.url),
  ];
  if (pool.length === 0) return c.portraitUrl;
  let h = 0;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[(day + h) % pool.length];
}

/** Every outfit painted for her (looks/<id>_<outfit>), ungated: use openLooks wherever she is shown. */
export const outfitLooks = (c: Pick<Companion, "id">): Plate[] => painted("looks", c.id, LOOK_OUTFITS);

/** Bond scenes after which she is raised in your court (her elevation, the scene a wedding also needs). */
const RAISED_SCENES = 5;

/**
 * The outfits she is seen in (owner, Dec 2026: ceremonial dress showed on a new game). None while you are strangers;
 * her everyday outfits once you are friends (Affection 35, Trust 25); Court Regalia, which reads as ceremony and
 * bridal dress, only once she is raised in your court (a formal rank, or her fifth bond scene).
 */
export function openLooks(c: Pick<Companion, "id" | "affection" | "trust" | "formalRank" | "completedMilestones">, size?: "mid"): Plate[] {
  if (!(c.affection >= 35 && c.trust >= 25)) return [];
  const raised = Boolean(c.formalRank) || (c.completedMilestones?.length ?? 0) >= RAISED_SCENES;
  return LOOK_OUTFITS.flatMap((o) => {
    if (o.id === "court" && !raised) return [];
    const url = artFor("looks", `${c.id}_${o.id}`, size);
    return url ? [{ url, label: o.name }] : [];
  });
}
/** Her boudoir portraits (boudoir/<id>_<theme>), women; shown with her lingerie after her first night. */
export const boudoirPortraits = (c: Pick<Companion, "id" | "gender">): Plate[] =>
  c.gender === "female" ? painted("boudoir", c.id, BOUDOIR_THEMES) : [];
/** Her night paintings with the Sovereign (nights/<id>_<theme>, 4:5), women, after her first night. */
export const nightPaintings = (c: Pick<Companion, "id" | "gender">): Plate[] =>
  c.gender === "female" ? painted("nights", c.id, NIGHT_THEMES) : [];
/** One night painting for a talk that draws the curtain, rotating by `seed`; none before her first night. */
export function nightPainting(c: Pick<Companion, "id" | "gender" | "completedMilestones">, seed: number): string | undefined {
  if (!lingerieUnlocked(c)) return undefined;
  const list = nightPaintings(c);
  return list.length ? list[Math.abs(Math.floor(seed)) % list.length].url : undefined;
}

/** One lingerie portrait, rotating by `seed` (e.g. turns in the talk, or nights shared). */
export function lingeriePortrait(c: Pick<Companion, "id" | "gender" | "portraitUrl">, seed: number): string {
  const list = lingeriePortraits(c);
  return list.length ? list[Math.abs(Math.floor(seed)) % list.length] : c.portraitUrl;
}

/**
 * Detects which Milestone Scene is occurring and pairs it with the dedicated 16:9 Event CG
 * and the companion's stage-matched portrait.
 */
export function resolveMilestoneIllustration(
  c: Companion,
  milestone: {
    id: string;
    title?: string;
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
  const customMilestoneCg = artFor("milestones", milestone.id);
  if (customMilestoneCg) {
    const stageIdx =
      c.gender === "male"
        ? milestone.elevationRank || milestone.id.endsWith("_m4") || milestone.id.endsWith("_m5")
          ? 2
          : milestone.id.endsWith("_m1")
          ? 0
          : 1
        : milestone.isFadeToBlack || milestone.id.endsWith("_m4")
        ? 4
        : milestone.elevationRank || milestone.id.endsWith("_m5")
        ? 5
        : milestone.id.endsWith("_m3")
        ? 3
        : milestone.id.endsWith("_m2")
        ? 2
        : 1;
    // The first night (milestone 4) shows lingerie (rotating); the ceremony (5) shows regalia or the
    // pavilion pose, never lingerie (Session 7).
    const ladderLen = COMPANION_ART_SETS[c.id]?.length ?? 1;
    const portrait =
      c.gender === "female" && stageIdx === 4
        ? lingeriePortrait(c, c.trystCount ?? 0)
        : c.gender === "female" && stageIdx === 5
        ? getCompanionArtByStage(c, ladderLen > 5 ? 5 : 1)
        : getCompanionArtByStage(c, stageIdx);
    return {
      backdropUrl: customMilestoneCg,
      companionPortrait: portrait,
      sceneBadge: milestone.title || "Fated Milestone",
      isFullEventCg: true,
    };
  }

  if (c.gender === "male") {
    const isWarPact =
      milestone.id === "m3" ||
      milestone.id === "m4_brother" ||
      milestone.id === "m4_marshal" ||
      milestone.id.endsWith("_m4") ||
      milestone.id.endsWith("_m5") ||
      Boolean(milestone.elevationRank);
    return {
      backdropUrl: isWarPact
        ? MILESTONE_SCENE_CGS.brotherBloodPact
        : MILESTONE_SCENE_CGS.brotherTavernSpar,
      companionPortrait: getCompanionArtByStage(c, isWarPact ? 2 : 1),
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

  // Evaluate Affection + Trust together so intimacy/candour visually feel earned
  const highBond = c.affection >= 60 && c.trust >= 50;
  const midBond = c.affection >= 35 && c.trust >= 30;
  const solidTrust = c.trust >= 45;
  const guardedBond = c.trust < 25 && c.affection < 35;

  let targetMood: CharacterIllustrationMood = "courtyard";
  let poseIndex = 0;
  let moodReason = "Morning Courtyard";

  // The sensual art (pose 4) only for intimacy the player chose: an intimate/sultry reply, a
  // fade to black or a covenant scene. Romantic-sounding words alone get the tender evening art.
  const chosenIntimacy =
    isFade || effectiveTone === "intimate" || effectiveTone === "sultry" || ctx.beatTheme === "covenant";
  if (c.gender === "female" && !chosenIntimacy && INTIMATE_CUES.test(combinedText) && midBond) {
    targetMood = "pavilion";
    poseIndex = 3;
    moodReason = "Warming Evening Glow";
  } else if (c.gender === "female" && chosenIntimacy) {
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
      targetMood = "pavilion";
      poseIndex = 3;
      moodReason = "Tender Devotion";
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

  // The pose ladder (Session 7): pose 4 is lingerie and is never an everyday pose. It shows only in an
  // intimacy the player chose, and only after her first night (milestone 4); before that the evening
  // pose (3) stands in. Everyday poses (every other index, incl. a sovereign's regalia at 5) unlock with
  // the bond.
  const female = c.gender === "female";
  const lingerieIdx = hasLingeriePose(c) ? LINGERIE_POSE_INDEX : -1;
  const canLingerie = lingerieUnlocked(c);
  const cap = !female ? Infinity : c.affection >= 55 && c.trust >= 45 ? Infinity : c.affection >= 35 && c.trust >= 25 ? 3 : 1;
  const allowed = [...Array(poseCount).keys()].filter((i) => i !== lingerieIdx && i <= cap);
  const nearestAllowed = (want: number) => [...allowed].reverse().find((i) => i <= want) ?? allowed[0] ?? 0;
  let useLingerie = false;
  let outfit: Plate | undefined;

  if (poseCount > 1 && allowed.length > 0) {
    if (female && (isFade || effectiveTone === "sultry")) {
      if (canLingerie) useLingerie = true;
      else poseIndex = nearestAllowed(3);
      targetMood = "candlelight";
      moodReason = isFade ? "Candlelit Intimacy" : "Sultry Candlelight";
    } else if (female && (effectiveTone === "intimate" || INTIMATE_CUES.test(combinedText)) && allowed.length >= 2) {
      const pool = chosenIntimacy && canLingerie ? [lingerieIdx, nearestAllowed(3), nearestAllowed(2)] : [nearestAllowed(3), nearestAllowed(2)];
      poseIndex = pool[companionTurns % pool.length];
      useLingerie = poseIndex === lingerieIdx;
    } else if (female && poseIndex === lingerieIdx) {
      // The mood above asked for candlelight (a deep, chosen intimacy).
      if (canLingerie) useLingerie = true;
      else poseIndex = nearestAllowed(3);
    } else {
      // Everyday: her usual poses, then the outfits the bond allows; a new one each day, not each line she says
      // (owner, Dec 2026: the portrait changed with every reply).
      const base = nearestAllowed(poseIndex);
      const looks = openLooks(c);
      const turn = allowed.indexOf(base) + Math.floor(Date.now() / 86_400_000);
      const k = turn % (allowed.length + looks.length);
      if (k >= allowed.length) outfit = looks[k - allowed.length];
      else poseIndex = allowed[k];
    }
  } else {
    poseIndex = Math.max(0, Math.min(poseCount - 1, poseIndex));
    if (poseIndex === lingerieIdx && !canLingerie) poseIndex = 0;
  }
  if (useLingerie) poseIndex = lingerieIdx;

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
  const resolvedUrl = useLingerie ? lingeriePortrait(c, companionTurns + (c.trystCount ?? 0)) : outfit?.url ?? getCompanionArtByStage(c, poseIndex);
  const clampedIdx = Math.max(0, Math.min(poseCount - 1, poseIndex));

  return {
    ...variant,
    portraitUrl: resolvedUrl,
    lookIndex: clampedIdx,
    lookLabel: outfit?.label ?? getCompanionLookLabel(clampedIdx, poseCount, c.gender),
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
  // Lingerie (pose 4) is not part of the rotation until her first night (Session 7).
  const ladder = COMPANION_ART_SETS[c.id] ?? [];
  const extra = hasLingeriePose(c) && !lingerieUnlocked(c) ? ladder.filter((_, i) => i !== LINGERIE_POSE_INDEX) : ladder;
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

