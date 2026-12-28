import { PAIR_ARCS_A } from "./companions/pairArcsA";
import { STORY_VERSION, featureOpen, keptFeatures, migrateStoryPlace, type StoryFeature } from "../game/storyUnlocks";
import { BEAT_ORDER_V2, LEGACY_BEAT_ORDER } from "./story/legacyBeatOrder";
import { seedItemTally } from "../game/itemTally";
import { getCompanionPack } from "./companions";
import { MARTIAL_TUNING } from "./martial/tuning";
import { duelFoe } from "../game/combatMath";
import { marksBonuses } from "../game/daoMarks";
import { inscriptionBonus } from "./cultivation/inscriptions";
import { fameBonuses } from "./fameRanks";
import { householdBonuses } from "../game/household";
import { dreamBonuses } from "../game/dreams";
import { roadBonuses } from "../game/walkMastery";
import { bondEconomy, bondRung } from "../game/bondLadder";
import { normalizeThrone, throneTributeMult } from "../game/throneBonus";
import { PAIR_ARCS_B } from "./companions/pairArcsB";
import { defaultMartial, findMonster } from "../game/martialEngine";
import { domainRuleStonesPerSec } from "./domains";
import { DEFAULT_PLAYER_NAME, setPlayerName } from "../game/playerName";
import { WARDROBE_OUTFITS, isStanceId, stancePortraits, wardrobeEligible } from "./wardrobe";
import {
  AlignmentInfo,
  BuildingDef,
  ChatMessage,
  Companion,
  CostumeDef,
  CropDef,
  CropKey,
  DailyQuest,
  DialogueOption,
  Encounter,
  GameState,
  OriginDef,
  PillDef,
  PillKey,
  ProtagonistPoseId,
  Realm,
  RealmTarget,
  RomanceStage,
  TechniqueDef,
  TrainingMissionDef,
} from "../types/game";
import {
  computePartySynergy,
  createFullCompanionRoster,
  generateSectPulseEvent,
} from "./companionsRoster";
import { computeSkillBonuses } from "./skillsAndQuests";
import { CULTIVATION_TUNING } from "./cultivation/tuning";
import { PHASE8_TECHNIQUES } from "./cultivation/techniques";
import { defaultCultivation, migrateToCultivation, normalizeCultivation } from "./cultivation/state";
import { layerOf as layerOfQi } from "./cultivation/layers";
import { collectCultivationBonuses } from "./cultivation/bonuses";
import { ENCOUNTER_DECK } from "./guidedDialogue";
import {
  computeCompanionGearStats,
  computeProtagonistGearBonuses,
  createInitialResources,
  createInitialScrolls,
  RESOURCES,
  GATHERING_NODES,
  createInitialSkillXp,
  getCompendiumMilestones,
  compendiumCount,
  getIdleSkillLevel,
  FORGE_RECIPES,
  SCROLL_RECIPES,
} from "./craftingData";

export {
  generateSectPulseEvent,
  getCompanionArrivalInfo,
  getCompanionRecruitSteps,
} from "./companionsRoster";
export {
  STORY_FLAG_META,
  COMPANION_GIFT_CATALOG,
  getCompanionCourtingProfile,
  evaluateTailoredGift,
  getGuidedDialogueTopics,
  getDynamicConversationBeat,
  getCompanionMilestones,
  getPavilionGuidedChoices,
  checkOptionRequirements,
  getFlagDisplayName,
  generateProactiveReachOut,
} from "./guidedDialogue";
export type { TailoredGiftKey, CompanionCourtingProfile } from "./guidedDialogue";

import { ACTION_TUNING, brewDurationMs } from "./timedActions";
import { autoCraftXp } from "./skills/recipes";
import { collectLifeBonuses } from "./skills/bonuses";
import { GATHERING_SKILLS } from "./skills/skillDefs";
import { SKILL_TUNING } from "./skills/tuning";
import { createInitialSkillsState, migrateLegacySkills, normalizeSkillsState, validateActiveTask } from "./skills/state";
import { normalizePlot } from "./garden";
import { CROP_DEFS, CROP_ORDER, farmingGrowBonus, isCropKey, legacyFarmingXp } from "./skills/farming";

import { heartPowerMult } from "./heart";
import { computeAllHallMasterBonuses } from "./sectBuildings";

export const SAVE_STORAGE_KEY = "fated_dao_save_v2";

export const SECT_VILLAGE_IMAGE =
  "/src/assets/images/sect_village_vista_1794841687084.webp";

export const ORIGINS: OriginDef[] = [
  {
    id: "fallen_noble",
    name: "Fallen Immortal Clan Heir",
    desc: "Heir to a fallen immortal clan: court manners, a ruined name and an ambition that never cooled.",
    bonusLabel: "+10% Passive Qi · +20 Power · +10 Stones",
    startingRighteous: 5,
    startingDemon: 5,
    startingStones: 30,
    powerBonus: 20,
    qiMult: 1.1,
  },
  {
    id: "demon_vessel",
    name: "Hidden Heavenly Demon Vessel",
    desc: "A sealed abyssal core sleeps in your dantian while you bow politely to orthodox elders.",
    bonusLabel: "+15% Passive Qi · +35 Power · +8 Demon",
    startingRighteous: 0,
    startingDemon: 8,
    startingStones: 15,
    powerBonus: 35,
    qiMult: 1.15,
  },
  {
    id: "orthodox_genius",
    name: "Azure Peak Outer Prodigy",
    desc: "Once an outer disciple of Azure Peak, noted for clear sword meridians and spotless decorum.",
    bonusLabel: "+10% Passive Qi · +25 Power · +8 Immortal",
    startingRighteous: 8,
    startingDemon: 0,
    startingStones: 20,
    powerBonus: 25,
    qiMult: 1.1,
  },
  {
    id: "shadow_scion",
    name: "Velvet Pavilion Shadow Scion",
    desc: "Raised among merchants and spymasters, fluent in leverage, silk bribes and quiet knives.",
    bonusLabel: "+15% Passive Qi · +15 Power · +30 Stones",
    startingRighteous: 2,
    startingDemon: 6,
    startingStones: 50,
    powerBonus: 15,
    qiMult: 1.15,
  },
];

export const TRAITS: { id: string; name: string; desc: string }[] = [
  {
    id: "velvet_schemer",
    name: "Velvet Schemer",
    desc: "Hears every court rumour first and wears a saint's smile without effort.",
  },
  {
    id: "silver_tongue",
    name: "Silver Tongue",
    desc: "Turns suspicion into curiosity and rivalry into devotion.",
  },
  {
    id: "jade_meridian",
    name: "Jade-Vein Constitution",
    desc: "A body that drinks spirit Qi the way dry earth drinks rain.",
  },
  {
    id: "unbending_blade",
    name: "Unbending Sword Heart",
    desc: "A sword heart that never bends; rival sects feel it before you draw.",
  },
];

export const PROTAGONIST_POSES: {
  id: ProtagonistPoseId;
  name: string;
  desc: string;
}[] = [
  {
    id: "sovereign",
    name: "Sovereign Poise",
    desc: "Calm courtly composure overlooking Cloudpeak.",
  },
  {
    id: "blade",
    name: "Sword Stance",
    desc: "Drawn spirit-blade poised to cleave the heavens.",
  },
  {
    id: "ascend",
    name: "Dao Ascension",
    desc: "Robes swept amid swirling golden spirit Qi.",
  },
  {
    id: "tea",
    name: "Tea & Stillness",
    desc: "Seated cross-legged at a low table with rising steam and a quiet cup in hand, taking a calm breath between schemes.",
  },
  {
    id: "ease",
    name: "At Ease",
    desc: "Leaning off duty with loose outer robes and an unhurried smile, as though Heaven’s Script can wait until tomorrow.",
  },
];

/** The five outfits with stat blessings (the first Wardrobe row). */
const BLESSING_COSTUMES: CostumeDef[] = [
  {
    id: "novice_jade",
    name: "Cloudpeak Jade Vestments",
    subtitle: "Starter Disciple Attire",
    portraitUrl: "/src/assets/images/hero_jade_sovereign_1794906354874.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_jade_sovereign_1794906354874.webp",
      blade: "/src/assets/images/hero_jade_blade_1794906357124.webp",
      ascend: "/src/assets/images/hero_jade_ascend_1794906358730.webp",
      ...stancePortraits("jade"),
    },
    accentColor: "#1b7a58",
    unlockHint: "Unlocked from the beginning",
    bonusLabel: "Balanced starter robes",
    powerBonus: 0,
    qiMult: 1,
    tapMult: 1,
    breakBonus: 0,
  },
  {
    id: "crimson_marshal",
    name: "Crimson War-Marshal Scale",
    subtitle: "Battlefield Vanguard Mantle",
    portraitUrl: "/src/assets/images/hero_marshal_sovereign_1794906363182.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_marshal_sovereign_1794906363182.webp",
      blade: "/src/assets/images/hero_marshal_blade_1794906359908.webp",
      ascend: "/src/assets/images/hero_marshal_ascend_1794906358576.webp",
      ...stancePortraits("marshal"),
    },
    accentColor: "#9e2433",
    unlockHint: "Reach Qi Condensation I or 140 Party Power",
    bonusLabel: "+60 Power · +5% Passive Qi · +15% Meditate Qi",
    powerBonus: 60,
    qiMult: 1.05,
    tapMult: 1.15,
    breakBonus: 0,
  },
  {
    id: "snow_immortal",
    name: "Snow-Jade Immortal Robes",
    subtitle: "Orthodox Saint Vestments",
    portraitUrl: "/src/assets/images/hero_snow_sovereign_1794906359247.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_snow_sovereign_1794906359247.webp",
      blade: "/src/assets/images/hero_snow_blade_1794906359933.webp",
      ascend: "/src/assets/images/hero_snow_ascend_1794906359422.webp",
      ...stancePortraits("snow"),
    },
    accentColor: "#2d7888",
    unlockHint: "Reach 25 Immortal alignment or 35 Renown",
    bonusLabel: "+40 Power · +18% Passive Qi · +10% Meditate · +6% Breakthrough",
    powerBonus: 40,
    qiMult: 1.18,
    tapMult: 1.1,
    breakBonus: 6,
  },
  {
    id: "obsidian_villain",
    name: "Fated Sovereign Obsidian Cloak",
    subtitle: "Gilded Antagonist Mantle",
    portraitUrl: "/src/assets/images/hero_obsidian_sovereign_1794906361827.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_obsidian_sovereign_1794906361827.webp",
      blade: "/src/assets/images/hero_obsidian_blade_1794906368230.webp",
      ascend: "/src/assets/images/hero_obsidian_ascend_1794906362337.webp",
      ...stancePortraits("obsidian"),
    },
    accentColor: "#593b8b",
    unlockHint: "Reach 25 Heavenly Demon alignment, 25 Influence, or conquer 1 domain",
    bonusLabel: "+95 Power · +20% Passive Qi · +15% Meditate · +4% Breakthrough",
    powerBonus: 95,
    qiMult: 1.2,
    tapMult: 1.15,
    breakBonus: 4,
  },
  {
    id: "nine_heavens_monarch",
    name: "Nine-Heavens Imperial Silk",
    subtitle: "Supreme Sect Ruler Regalia",
    portraitUrl: "/src/assets/images/hero_monarch_sovereign_1794906363448.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_monarch_sovereign_1794906363448.webp",
      blade: "/src/assets/images/hero_monarch_blade_1794906364520.webp",
      ascend: "/src/assets/images/hero_monarch_ascend_1794906369378.webp",
      ...stancePortraits("monarch"),
    },
    accentColor: "#a46a10",
    unlockHint: "Reach Foundation Establishment or recruit 2 domain sovereigns",
    bonusLabel: "+180 Power · +30% Passive Qi · +25% Meditate · +8% Breakthrough",
    powerBonus: 180,
    qiMult: 1.3,
    tapMult: 1.25,
    breakBonus: 8,
  },
];

/** The Wardrobe's fifteen looks (data/wardrobe.ts): no stats of their own. */
const LOOK_COSTUMES: CostumeDef[] = WARDROBE_OUTFITS.map((o) => {
  const posePortraits = stancePortraits(o.artKey);
  return {
    id: o.id,
    name: o.name,
    subtitle: o.subtitle,
    portraitUrl: posePortraits.sovereign ?? BLESSING_COSTUMES[0].portraitUrl,
    posePortraits,
    accentColor: o.accentColor,
    unlockHint: o.unlockHint,
    bonusLabel: "A look for this life",
    cosmetic: true,
    flavour: o.flavour,
    firstThought: o.firstThought,
    powerBonus: 0,
    qiMult: 1,
    tapMult: 1,
    breakBonus: 0,
  };
});

/** Every outfit in the Wardrobe: the five blessings first, then the looks (test: all five stances painted). */
export const COSTUMES: CostumeDef[] = [...BLESSING_COSTUMES, ...LOOK_COSTUMES];

/**
 * The outfit whose blessing applies. A blessed outfit gives its own; a Wardrobe look keeps the blessing
 * of the last blessed outfit worn (protagonist.blessingCostumeId), so changing looks never changes stats.
 */
export function blessingCostume(state: Pick<GameState, "protagonist">): CostumeDef {
  const p = state.protagonist;
  const worn = BLESSING_COSTUMES.find((c) => c.id === p?.equippedCostumeId);
  if (worn) return worn;
  return BLESSING_COSTUMES.find((c) => c.id === p?.blessingCostumeId) ?? BLESSING_COSTUMES[0];
}

export function getProtagonistPortraitUrl(
  costumeId: string,
  poseId?: ProtagonistPoseId | string
): string {
  const costume = COSTUMES.find((c) => c.id === costumeId) ?? COSTUMES[0];
  const validPose: ProtagonistPoseId = isStanceId(poseId) ? poseId : "sovereign";
  return costume.posePortraits?.[validPose] ?? costume.portraitUrl;
}

/** Extra Affection (Brotherhood) per gift from the Inner Pavilion: +1 every three levels. */
export function pavilionGiftBonus(state: Pick<GameState, "buildings">): number {
  return Math.floor((state.buildings.jade_pavilion ?? 0) / 3);
}

/** Pavilion Gatherings seat two guests (owner, Dec 2026: “the third never reacts correctly”; a third guest's lines read
 *  as answers to nobody). The hall still warms the evenings: +4% Affection per level. */
export const PAVILION_SEATS = 2;
export function pavilionGatheringSeats(_state?: Pick<GameState, "buildings">): number {
  return PAVILION_SEATS;
}
export function pavilionGatheringWarmth(state: Pick<GameState, "buildings">): number {
  return 1 + (state.buildings.jade_pavilion ?? 0) * 0.04;
}

export function isCostumeEligible(costumeId: string, state: GameState): boolean {
  if (costumeId === "novice_jade") return true;
  if (costumeId.startsWith("wardrobe_")) return wardrobeEligible(costumeId, state);
  if (costumeId === "crimson_marshal") {
    return state.realmIndex >= 1 || calculateEconomyRates(state).playerPower >= 140;
  }
  if (costumeId === "snow_immortal") {
    return state.righteous >= 25 || state.fame.renown >= 35;
  }
  if (costumeId === "obsidian_villain") {
    return (
      state.demon >= 25 ||
      state.fame.influence >= 25 ||
      state.conqueredRealms.length >= 1
    );
  }
  if (costumeId === "nine_heavens_monarch") {
    return state.realmIndex >= 4 || state.recruitedRulers.length >= 2;
  }
  return false;
}

// Phase 8: each realm's total Qi (all 9 layers) lives in src/data/cultivation/tuning.ts.
export const REALMS: Realm[] = [
  { name: "Mortal Body", maxQi: CULTIVATION_TUNING.realmQi[0], baseGain: 8, passiveQi: 1.2, basePower: 40, titlePrefix: "Outer Novice" },
  { name: "Qi Condensation I", maxQi: CULTIVATION_TUNING.realmQi[1], baseGain: 15, passiveQi: 2.8, basePower: 95, titlePrefix: "Inner Disciple" },
  { name: "Qi Condensation II", maxQi: CULTIVATION_TUNING.realmQi[2], baseGain: 25, passiveQi: 5.0, basePower: 165, titlePrefix: "Core Disciple" },
  { name: "Qi Condensation III", maxQi: CULTIVATION_TUNING.realmQi[3], baseGain: 40, passiveQi: 8.5, basePower: 260, titlePrefix: "Peak Prodigy" },
  { name: "Foundation Establishment", maxQi: CULTIVATION_TUNING.realmQi[4], baseGain: 68, passiveQi: 15, basePower: 420, titlePrefix: "Sect Elder" },
  { name: "Golden Core", maxQi: CULTIVATION_TUNING.realmQi[5], baseGain: 120, passiveQi: 28, basePower: 720, titlePrefix: "Dao Master" },
  { name: "Nascent Soul", maxQi: CULTIVATION_TUNING.realmQi[6], baseGain: 210, passiveQi: 50, basePower: 1250, titlePrefix: "Venerable Sovereign" },
  { name: "Soul Transformation", maxQi: CULTIVATION_TUNING.realmQi[7], baseGain: 360, passiveQi: 90, basePower: 2100, titlePrefix: "Grand Patriarch" },
  { name: "Void Tribulation", maxQi: CULTIVATION_TUNING.realmQi[8], baseGain: 620, passiveQi: 165, basePower: 3500, titlePrefix: "Heavenly Overlord" },
  { name: "Dao Sovereign", maxQi: CULTIVATION_TUNING.realmQi[9], baseGain: 1100, passiveQi: 300, basePower: 5200, titlePrefix: "Nine-Heavens Sovereign" },
  { name: "Mahayana Ascension", maxQi: CULTIVATION_TUNING.realmQi[10], baseGain: 1950, passiveQi: 540, basePower: 7800, titlePrefix: "Mahayana Venerable" },
  { name: "Half-Step Immortal", maxQi: CULTIVATION_TUNING.realmQi[11], baseGain: 3400, passiveQi: 960, basePower: 11500, titlePrefix: "Quasi-Immortal" },
  { name: "True Immortal", maxQi: CULTIVATION_TUNING.realmQi[12], baseGain: 6000, passiveQi: 1700, basePower: 17000, titlePrefix: "Celestial Immortal" },
  { name: "Eternal Dao Monarch", maxQi: CULTIVATION_TUNING.realmQi[13], baseGain: 11000, passiveQi: 3100, basePower: 26000, titlePrefix: "Eternal Dao Monarch" },
  // The Beyond stage: past the Script, opened by the story's ending (game/breakthroughHold.ts).
  { name: "Unbound Heaven", maxQi: CULTIVATION_TUNING.realmQi[14], baseGain: 19000, passiveQi: 5400, basePower: 38000, titlePrefix: "Heaven’s Equal" },
  { name: "World Bearer", maxQi: CULTIVATION_TUNING.realmQi[15], baseGain: 32000, passiveQi: 9200, basePower: 54000, titlePrefix: "Bearer of Worlds" },
  { name: "Primordial Origin", maxQi: CULTIVATION_TUNING.realmQi[16], baseGain: 54000, passiveQi: 15500, basePower: 76000, titlePrefix: "Lord of the Origin" },
  { name: "Nameless Dao", maxQi: CULTIVATION_TUNING.realmQi[17], baseGain: 90000, passiveQi: 26000, basePower: 106000, titlePrefix: "The Nameless" },
];

export const TECHNIQUES: TechniqueDef[] = [
  {
    id: "basic_breath",
    name: "Primordial Breath Scripture",
    path: "neutral",
    element: "Earth",
    desc: "Cloudpeak's first lesson: slow, even breaths that gather Qi without strain. Earth arts soften the blows you take.",
    unlockRealm: 0,
    unlockTowerLevel: 0,
    qiPerSecMult: 1,
    tapMult: 1,
    powerBonus: 0,
    breakBonus: 0,
  },
  {
    id: "azure_sword_sutra",
    name: "Azure Sword Heart Sutra",
    path: "right",
    element: "Metal",
    desc: "The orthodox sword-heart art of Azure Peak. Clear breakthroughs and sharp strikes; Metal arts add crits.",
    unlockRealm: 1,
    unlockTowerLevel: 1,
    qiPerSecMult: 1.25,
    tapMult: 1.3,
    powerBonus: 85,
    breakBonus: 8,
  },
  {
    id: "nine_nether_art",
    name: "Nine-Nether Devouring Art",
    path: "demon",
    element: "Water",
    desc: "A forbidden vortex in the dantian that devours Qi greedily. Water arts heal you as you strike.",
    unlockRealm: 1,
    unlockTowerLevel: 1,
    qiPerSecMult: 1.6,
    tapMult: 1.15,
    powerBonus: 130,
    breakBonus: 0,
  },
  {
    id: "myriad_illusion",
    name: "Myriad Illusion Sovereign Mask",
    path: "villain",
    element: "Fire",
    desc: "Saintly radiance outside, demonic Qi within: the Fated Villain's own art. Fire arts empower your Martial Arts.",
    unlockRealm: 3,
    unlockTowerLevel: 2,
    qiPerSecMult: 1.8,
    tapMult: 1.65,
    powerBonus: 210,
    breakBonus: 10,
  },
  {
    id: "taiyi_harmony",
    name: "Taiyi Dual-Harmony Method",
    path: "neutral",
    element: "Wood",
    desc: "Cultivates through your bonds: each point of total companion Affection adds +0.4% idle Qi (on top of the Inner Pavilion aura).",
    unlockRealm: 4,
    unlockTowerLevel: 3,
    qiPerSecMult: 2.0,
    tapMult: 1.8,
    powerBonus: 280,
    breakBonus: 12,
    courtQi: 0.004,
  },
  {
    id: "qingyun_cloud_step",
    name: "Qingyun Mist-Step Art",
    path: "neutral",
    element: "Wood",
    desc: "Footwork and breath taught in the Qingyun Border Market. A strong early art for any path; Wood arts mend you each round.",
    unlockRealm: 0,
    unlockTowerLevel: 0,
    cityExclusive: "qingyun_market",
    qiPerSecMult: 1.32,
    tapMult: 1.35,
    powerBonus: 95,
    breakBonus: 6,
  },
  {
    id: "golden_abacus_sutra",
    name: "Golden Abacus Star-Sutra",
    path: "villain",
    element: "Metal",
    desc: "A merchant lord's inner art from Jade Metropolis Harbour: every breath counted like coin. Metal arts add crits.",
    unlockRealm: 1,
    unlockTowerLevel: 0,
    cityExclusive: "jade_harbor",
    qiPerSecMult: 1.55,
    tapMult: 1.45,
    powerBonus: 175,
    breakBonus: 7,
  },
  {
    id: "vermilion_cauldron_sutra",
    name: "Vermilion Furnace Heart Sutra",
    path: "right",
    element: "Fire",
    desc: "Taught in Cinnabar Pill Valley: the dantian refines Qi like a roaring cauldron. Fire arts empower your Martial Arts.",
    unlockRealm: 2,
    unlockTowerLevel: 0,
    cityExclusive: "cinnabar_valley",
    qiPerSecMult: 1.85,
    tapMult: 1.65,
    powerBonus: 245,
    breakBonus: 11,
  },
  {
    id: "astral_void_mirror",
    name: "Astral Void-Mirror Canon",
    path: "demon",
    element: "Water",
    desc: "A secret Starfall Citadel scripture that turns the dantian into a mirror of the night sky. Water arts heal you as you strike.",
    unlockRealm: 4,
    unlockTowerLevel: 0,
    cityExclusive: "starfall_citadel",
    qiPerSecMult: 2.25,
    tapMult: 1.9,
    powerBonus: 360,
    breakBonus: 13,
  },
  {
    id: "ashfall_cinder_canon",
    name: "Cinder-Road Canon",
    path: "neutral",
    element: "Fire",
    desc: "A deserters' scripture from the Ashfall Waystation: march through fire and keep the embers. Fire arts empower your Martial Arts.",
    unlockRealm: 7,
    unlockTowerLevel: 0,
    cityExclusive: "ashfall_waystation",
    qiPerSecMult: 3.45,
    tapMult: 2.9,
    powerBonus: 440,
    breakBonus: 9,
  },
  {
    id: "cloudsea_drifting_sutra",
    name: "Cloud-Sea Drifting Sutra",
    path: "right",
    element: "Water",
    desc: "The kite-fishers' old breathing art, taught on the floating isles: let the Qi drift like cloud and settle like rain. Water arts heal you as you strike.",
    unlockRealm: 10,
    unlockTowerLevel: 0,
    cityExclusive: "cloudsea_market",
    qiPerSecMult: 4.95,
    tapMult: 4.0,
    powerBonus: 600,
    breakBonus: 11,
  },
  {
    id: "willow_current_art",
    name: "Willow-Current Lantern Art",
    path: "neutral",
    element: "Wood",
    desc: "The ferrymen's breathing art, taught at Willow Lantern Ferry: bend like the willow, carry like the river, never stand against the current. Wood arts mend you each round.",
    unlockRealm: 5,
    unlockTowerLevel: 0,
    cityExclusive: "willow_ferry",
    qiPerSecMult: 2.75,
    tapMult: 2.35,
    powerBonus: 300,
    breakBonus: 9,
  },
  {
    id: "inkstone_burned_page_canon",
    name: "Burned-Page Canon",
    path: "villain",
    element: "Earth",
    desc: "The banned art of Inkstone Academy, failed out of every genius who wrote it down: grind your Qi as fine as inkstone and write your own fate with it. Earth arts soften the blows you take.",
    unlockRealm: 6,
    unlockTowerLevel: 0,
    cityExclusive: "inkstone_academy",
    qiPerSecMult: 3.15,
    tapMult: 2.6,
    powerBonus: 360,
    breakBonus: 14,
  },
  {
    id: "hour_bell_bronze_sutra",
    name: "Hour-Bell Bronze Sutra",
    path: "right",
    element: "Metal",
    desc: "The monks' art of the Thousand-Bell Monastery: strike the body like a bell and let each breath ring true through every meridian. Metal arts add crits.",
    unlockRealm: 11,
    unlockTowerLevel: 0,
    cityExclusive: "thousand_bell_monastery",
    qiPerSecMult: 5.6,
    tapMult: 4.5,
    powerBonus: 720,
    breakBonus: 13,
  },
  {
    id: "moonwell_sunken_moon_sutra",
    name: "Sunken-Moon Grave Sutra",
    path: "demon",
    element: "Earth",
    desc: "Pawned in the Moonwell Ghost Market by a fallen immortal: sink your Qi like the moon into a well and drink the years the dead left behind. Earth arts soften the blows you take.",
    unlockRealm: 13,
    unlockTowerLevel: 0,
    cityExclusive: "moonwell_ghost_market",
    qiPerSecMult: 7.2,
    tapMult: 5.6,
    powerBonus: 1000,
    breakBonus: 6,
  },
  // Phase 8: more arts per element and path (data/cultivation/techniques.ts).
  ...PHASE8_TECHNIQUES,
];

/** The highest tier of the Ladder of Arms a Forge of this level can make (the Forging skill gates each blueprint too).
 *  The hall's line said "Tier 5 Recipes" from Lv.4 on, whatever it had opened since. */
export const forgeTopTier = (forgeLevel: number): number =>
  FORGE_RECIPES.reduce((top, r) => (r.line !== undefined && !r.dropOnly && r.minForgeLevel <= forgeLevel ? Math.max(top, r.tier) : top), 1);

export const BUILDINGS: BuildingDef[] = [
  {
    id: "spirit_vein",
    name: "Spirit Vein Pavilion",
    category: "Resource",
    desc: "An ancient dragon-vein altar beneath Cloudpeak's ruins. Restoring its arrays brings a steady flow of Spirit Stones and denser Qi.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins (Unawakened)" : `+${(lvl * 0.45).toFixed(1)} Stones/s · +${lvl * 15}% Passive Qi`,
    baseCostStones: 25,
    costMult: 1.65,
    maxLevel: 15,
  },
  {
    id: "herb_terrace",
    name: "Herb Terrace",
    category: "Resource",
    desc: "Overgrown ancestral terraces watered by mountain mist. Restoring them speeds growth and raises the odds of a double harvest.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `−${Math.min(55, lvl * 6)}% Grow Time · +${lvl * 12}% Double Yield`,
    baseCostStones: 30,
    costMult: 1.65,
    maxLevel: 12,
  },
  {
    id: "alchemy_hall",
    name: "Nine-Tripod Alchemy Hall",
    category: "Arcane",
    desc: "Cracked bronze cauldrons over an ancient earth-fire vein. Restoring the hall makes every brew faster and lets you order larger batches.",
    effectSummary: (lvl) =>
      lvl === 0 ? "Cold Cauldrons (Lv.0)" : `Brewing ${Math.min(50, lvl * 4)}% faster · +${lvl * 2} per order`,
    baseCostStones: 40,
    costMult: 1.75,
    maxLevel: 12,
  },
  {
    id: "scripture_tower",
    name: "Scripture & Technique Tower",
    category: "Arcane",
    desc: "A collapsed seven-story pagoda of buried jade slips and forbidden manuals. Rebuilding it unlocks techniques and library studies.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `Tier ${lvl} Techniques · +${lvl * 10}% Meditate Qi`,
    baseCostStones: 45,
    costMult: 1.8,
    maxLevel: 12,
  },
  {
    id: "martial_arena",
    name: "Celestial Martial Arena",
    category: "Martial",
    desc: "Sword-scarred flagstones of the old sect's drill court. Restoring it strengthens your party, shortens expeditions and hosts Body Tempering.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `+${lvl * 45} Party Power · −${Math.min(50, lvl * 5)}% Mission Time`,
    baseCostStones: 45,
    costMult: 1.7,
    maxLevel: 15,
  },
  {
    id: "jade_pavilion",
    name: "Crimson-Jade Inner Pavilion",
    category: "Social",
    desc: "Silk-and-lantern chambers above the misted cliffs. Restoring it strengthens the companion aura that feeds your Qi and hosts Pavilion Gatherings.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `+${lvl * 8}% Passive Qi (Companion Aura)`,
    baseCostStones: 55,
    costMult: 1.75,
    maxLevel: 12,
  },
  {
    id: "shadow_hall",
    name: "Shadow Intelligence Hall",
    category: "Social",
    desc: "A hidden vault of cipher ledgers and spy owls. Restoring it widens your informant web: quieter regions, earlier warning, more rumours, richer campaign spoils.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `${1 + Math.floor(lvl / 2)} informants · threats wait +${lvl * 2}h · +${lvl * 15}% campaign spoils`,
    baseCostStones: 65,
    costMult: 1.8,
    maxLevel: 12,
  },
  {
    id: "grand_gate",
    name: "Grand Sect Mountain Gate",
    category: "Martial",
    desc: "A vine-draped stone arch bearing Cloudpeak Sect's broken plaque. Raising it anew carries your name across the Nine Provinces and opens stronger hunts.",
    effectSummary: (lvl) =>
      lvl === 0 ? "Weathered Arch (Lv.0)" : `Restored · +${lvl * 15}% Fame & Dread`,
    baseCostStones: 70,
    costMult: 1.85,
    maxLevel: 10,
  },
  {
    id: "artifact_forge",
    name: "Celestial Artifact Forge",
    category: "Martial",
    desc: "A dormant star-iron smithy where Cloudpeak's elders once forged spirit blades. Restoring it unlocks higher-tier recipes and rarer gear.",
    effectSummary: (lvl) =>
      lvl === 0
        ? "Dormant Anvil (Tier I)"
        : `Arms to tier ${forgeTopTier(lvl)} · +${lvl * 4}% rarer gear`,
    baseCostStones: 40,
    costMult: 1.75,
    maxLevel: 10,
  },
  {
    id: "talisman_pavilion",
    name: "Scribe & Talisman Workshop",
    category: "Arcane",
    desc: "A misted ink-and-jade pavilion of weathered rune tables. Restoring it unlocks stronger talismans and sometimes refunds their materials.",
    effectSummary: (lvl) =>
      lvl === 0
        ? "Weathered Desk (Tier I)"
        : `${SCROLL_RECIPES.filter((r) => r.minWorkshopLevel <= lvl).length}/${SCROLL_RECIPES.length} talismans · ${lvl * 5}% chance to keep materials`,
    baseCostStones: 42,
    costMult: 1.75,
    maxLevel: 10,
  },
  {
    id: "spirit_kitchen",
    name: "Spirit Kitchen & Koi Pond",
    category: "Resource",
    desc: "A smoke-blackened kitchen beside the old koi pond. Restoring it speeds Cooking and Spirit Fishing and lets you order more dishes at once.",
    effectSummary: (lvl) =>
      lvl === 0 ? "Cold Hearth (Lv.0)" : `Cooking ${Math.min(50, lvl * 4)}% faster · Fishing +${lvl * 3}%`,
    baseCostStones: 35,
    costMult: 1.7,
    maxLevel: 10,
  },
];

/** Garden crops, one per realm tier (data in skills/farming.ts). */
export const CROPS: Record<CropKey, CropDef> = CROP_DEFS;

/** Every crop key at 0 (seeds / herbs of a new or old save). */
export function emptyCropMap(): Record<CropKey, number> {
  return Object.fromEntries(CROP_ORDER.map((k) => [k, 0])) as Record<CropKey, number>;
}

const BASE_PILLS: Omit<PillDef, "xp">[] = [
  {
    key: "qiPill",
    name: "Spirit Qi Pill",
    desc: "Condensed spirit grass. Gives up to 90 min of idle Qi at once (never more than 45% of the realm); heals 45% HP in battle. Toxicity 6.",
    recipe: { grass: 2 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "jade",
  },
  {
    key: "breakPill",
    name: "Jade Breakthrough Elixir",
    desc: "A jade-green elixir that steadies the dantian. +25% on your next breakthrough, +3 Immortal. Toxicity 10.",
    recipe: { lotus: 1, grass: 1 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "gold",
  },
  {
    key: "demonPill",
    name: "Blood-Marrow Pill",
    desc: "Bone marrow and blood orchid boiled black. Gives up to 170 min of idle Qi at once (never more than 85% of the realm); +5 Demon. Toxicity 14.",
    recipe: { orchid: 1, grass: 1 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "demon",
  },
  {
    key: "meridianPill",
    name: "Nine-Star Meridian Pill",
    desc: "Nine star-points of medicine that force the channels open. Instantly opens your next 3 acupoints. Toxicity 8.",
    recipe: { lotus: 1, orchid: 1, grass: 2 },
    minAlchemyLevel: 1,
    reqSkillLevel: 3,
    tone: "jade",
  },
  {
    key: "lotusIncense",
    name: "Velvet Lotus Incense",
    desc: "Smoke of jade lotus and blood orchid. Burn it with a companion: +4 Affection, +2 Trust, +5 Corruption. Not toxic.",
    recipe: { orchid: 2, lotus: 1 },
    minAlchemyLevel: 2,
    reqSkillLevel: 7,
    tone: "violet",
  },
  {
    key: "tribulationPill",
    name: "Heaven-Defying Pill",
    desc: "Brewed to defy heaven's lightning. +50% on your next breakthrough and up to 40 min of idle Qi (never more than 20% of the realm). Toxicity 16.",
    recipe: { lotus: 2, orchid: 1, grass: 2 },
    minAlchemyLevel: 3,
    reqSkillLevel: 12,
    tone: "gold",
  },
  // --- Phase 7: pills from wild herbs, fish and beast parts ---
  {
    key: "gatheringPill",
    name: "Dew Qi-Gathering Powder",
    desc: "Dawn dew ground with spirit grass. +8% idle Qi for 20 minutes. Toxicity 4.",
    recipe: { grass: 1 },
    materials: { dew_grass: 3 },
    minAlchemyLevel: 1,
    reqSkillLevel: 8,
    tone: "jade",
    effect: { buff: { effects: { qiMult: 0.08 }, minutes: 20 } },
  },
  {
    key: "clarityPill",
    name: "Cloudcap Clarity Pill",
    desc: "Cloudcap spores that clear a fogged mind. +15% XP for all life skills for 20 minutes. Toxicity 4.",
    recipe: {},
    materials: { cloud_mushroom: 2, dew_grass: 2, bellflower_root: 1 },
    minAlchemyLevel: 2,
    reqSkillLevel: 18,
    tone: "violet",
    effect: { buff: { effects: { skillXp: 0.15 }, minutes: 20 } },
  },
  {
    key: "ginsengPill",
    name: "Thousand-Year Ginseng Pill",
    desc: "A thousand years of ginseng in one pill. Gives up to 2 h of idle Qi at once (never more than 60% of the realm) and +8% next breakthrough. Toxicity 10.",
    recipe: { lotus: 1 },
    materials: { spirit_ginseng: 2 },
    minAlchemyLevel: 2,
    reqSkillLevel: 25,
    tone: "gold",
    effect: { qiPctOfMax: 0.6, breakBonus: 8 },
  },
  {
    key: "frostMarrowPill",
    name: "Frost Lotus Marrow Pill",
    desc: "Frost lotus and eel marrow, cold as a glacier. Heals injuries and adds +12% to your next breakthrough. Toxicity 8.",
    recipe: {},
    materials: { frost_lotus: 2, pearl_mussel: 1 },
    minAlchemyLevel: 3,
    reqSkillLevel: 35,
    tone: "jade",
    effect: { healInjury: true, breakBonus: 12 },
  },
  {
    key: "flameCorePill",
    name: "Flame-Lily Core Pill",
    desc: "A lily-fire core that burns in the blood. +20% combat power for 30 minutes. Toxicity 6.",
    recipe: {},
    materials: { flame_lily: 2, beast_core: 2 },
    minAlchemyLevel: 3,
    reqSkillLevel: 45,
    tone: "demon",
    effect: { buff: { effects: { powerMult: 0.2 }, minutes: 30 } },
  },
  {
    key: "foundationPill",
    name: "Snow-Lotus Foundation Pill",
    desc: "Snow lotus folded around a spirit-crystal seed. +35% on your next breakthrough. Toxicity 14.",
    recipe: { lotus: 2 },
    materials: { snow_lotus: 2, spirit_crystal: 1 },
    minAlchemyLevel: 4,
    reqSkillLevel: 55,
    tone: "gold",
    effect: { breakBonus: 35 },
  },
  {
    key: "bloodvineElixir",
    name: "Nether Bloodvine Elixir",
    desc: "Bloodvine and a fiend's core, drunk hot. Gives up to 200 min of idle Qi at once (never more than 100% of the realm); +6 Demon. Toxicity 18.",
    recipe: { orchid: 2 },
    materials: { bloodvine: 2, demon_core: 1 },
    minAlchemyLevel: 5,
    reqSkillLevel: 70,
    tone: "demon",
    effect: { qiPctOfMax: 1, demon: 6 },
  },
  {
    key: "daoFruitPill",
    name: "Dao Fruit Ascension Pill",
    desc: "A Dao Fruit sealed in snow lotus and moonlight. +50% on your next breakthrough and +2 Dao Insight. Toxicity 12.",
    recipe: {},
    materials: { dao_fruit: 1, snow_lotus: 2, moon_pearl: 1 },
    minAlchemyLevel: 6,
    reqSkillLevel: 85,
    tone: "gold",
    effect: { breakBonus: 50, insight: 2 },
  },
  // --- Phase 8: clears pill toxicity ---
  {
    key: "purifyPill",
    name: "Clear-Spring Purification Pill",
    desc: "Clear spring water and a river pearl. Washes 45 toxicity out of your meridians and adds none of its own.",
    recipe: { grass: 1 },
    materials: { dew_grass: 4, river_pearl: 1 },
    minAlchemyLevel: 1,
    reqSkillLevel: 15,
    tone: "jade",
    effect: { toxicity: -45 },
  },
  // --- Life-skill depth: hunting pills (30-60 min) and higher-tier utility pills, one or two per
  //     realm tier, brewed from Farming crops, wild herbs and hunting spoils of that tier. ---
  {
    key: "ginsengVigorPill",
    name: "Golden Ginseng Vigour Pill",
    desc: "Dragon ginseng rolled around a beast core. +12% hunting health for 30 minutes. Toxicity 4.",
    recipe: { ginseng: 1, grass: 1 },
    materials: { beast_core: 1 },
    minAlchemyLevel: 1,
    reqSkillLevel: 10,
    tone: "gold",
    effect: { buff: { effects: { huntHp: 0.12 }, minutes: 30 } },
  },
  {
    key: "furyPill",
    name: "Flameberry Fury Pill",
    desc: "Flameberry and blood orchid, bitter and burning. +12% hunting attack for 30 minutes. Toxicity 6.",
    recipe: { flameberry: 1, orchid: 1 },
    materials: { beast_core: 2 },
    minAlchemyLevel: 2,
    reqSkillLevel: 22,
    tone: "demon",
    effect: { buff: { effects: { huntAttack: 0.12 }, minutes: 30 } },
  },
  {
    key: "bastionPill",
    name: "Frost-Plum Bastion Pill",
    desc: "Ice plum and frost lotus set hard as a city wall. +15% hunting defence and +8% health for 45 minutes. Toxicity 6.",
    recipe: { frostplum: 1, lotus: 1 },
    materials: { frost_lotus: 1, river_pearl: 1, blood_lotus_heart: 1 },
    minAlchemyLevel: 3,
    reqSkillLevel: 33,
    tone: "jade",
    effect: { buff: { effects: { huntDefense: 0.15, huntHp: 0.08 }, minutes: 45 } },
  },
  {
    key: "treasureHoundPill",
    name: "Ash-Pepper Treasure-Hound Pill",
    desc: "Battlefield pepper and a fiend's core sharpen the nose for loot. +15% hunting spoils for 60 minutes. Toxicity 6.",
    recipe: { ashpepper: 1 },
    materials: { bloodvine: 1, demon_core: 1, ember_thistle: 1 },
    minAlchemyLevel: 4,
    reqSkillLevel: 46,
    tone: "demon",
    effect: { buff: { effects: { huntSpoils: 0.15 }, minutes: 60 } },
  },
  {
    key: "dreamPill",
    name: "Velvet Dreamshade Pill",
    desc: "Night lotus and dreamshade: you learn in your sleep. +25% XP for all life skills and +15% Meditation XP for 45 minutes. Toxicity 6.",
    recipe: { nightlotus: 1 },
    materials: { dreamshade: 1, ghost_lantern: 1, moon_pearl: 1 },
    minAlchemyLevel: 5,
    reqSkillLevel: 58,
    tone: "violet",
    effect: { buff: { effects: { skillXp: 0.25, meditationXp: 0.15 }, minutes: 45 } },
  },
  {
    key: "thunderWarPill",
    name: "Thunder-Marrow War Pill",
    desc: "Storm bamboo, thunder moss and a roc's talon. +20% hunting attack and +10% defence for 45 minutes. Toxicity 8.",
    recipe: { thundershoot: 1, flameberry: 1 },
    materials: { thunder_moss: 1, edelweiss: 1, storm_talon: 1 },
    minAlchemyLevel: 5,
    reqSkillLevel: 64,
    tone: "demon",
    effect: { buff: { effects: { huntAttack: 0.2, huntDefense: 0.1 }, minutes: 45 } },
  },
  {
    key: "cloudGatherPill",
    name: "Cloud-Ambergris Gathering Pill",
    desc: "Cloud rice and whale ambergris: the Upper Realm's gathering powder. +18% idle Qi and +15% gathering speed for 45 minutes. Toxicity 6.",
    recipe: { cloudrice: 1 },
    materials: { cloud_fern: 2, cloud_ambergris: 1 },
    minAlchemyLevel: 6,
    reqSkillLevel: 71,
    tone: "jade",
    effect: { buff: { effects: { qiMult: 0.18, gatherSpeed: 0.15 }, minutes: 45 } },
  },
  {
    key: "starPurifyPill",
    name: "Star-Chrysanthemum Clearwater Pill",
    desc: "Starfall chrysanthemum washed in moonlight. Clears 70 toxicity and makes it fade twice as fast for an hour. Not toxic.",
    recipe: { chrysanthemum: 1 },
    materials: { star_grass: 1, moonflower: 1, moon_pearl: 1 },
    minAlchemyLevel: 6,
    reqSkillLevel: 78,
    tone: "jade",
    effect: { toxicity: -70, buff: { effects: { detox: 1 }, minutes: 60 } },
  },
  {
    key: "pantaoPill",
    name: "Peach of Immortality Pill",
    desc: "A peach of immortality folded around Kun fry and nine-leaf grass. Heals injuries, gives up to 2 h of idle Qi at once (never more than 60% of the realm) and +40% on your next breakthrough. Toxicity 12.",
    recipe: { pantao: 1, lotus: 2 },
    materials: { nine_leaf_grass: 1, lingxiao_vine: 1, kun_fry: 1 },
    minAlchemyLevel: 7,
    reqSkillLevel: 85,
    tone: "gold",
    effect: { healInjury: true, qiPctOfMax: 0.6, breakBonus: 40 },
  },
  {
    key: "chaosLotusPill",
    name: "Chaos Lotus Primordial Pill",
    desc: "A seed of the Chaos Green Lotus and a Hundun heart. +25% hunting attack and health, +20% defence, +15% spoils for 60 minutes, and +1 Dao Insight. Toxicity 14.",
    recipe: { chaoslotus: 1 },
    materials: { blank_blossom: 2, hundun_heart: 1 },
    minAlchemyLevel: 8,
    reqSkillLevel: 93,
    tone: "violet",
    effect: { insight: 1, buff: { effects: { huntAttack: 0.25, huntDefense: 0.2, huntHp: 0.25, huntSpoils: 0.15 }, minutes: 60 } },
  },
];

/** All pills. Alchemy XP per pill follows the shared crafting pace (brew time × level). */
export const PILLS: PillDef[] = BASE_PILLS.map((p) => ({
  ...p,
  xp: autoCraftXp(brewDurationMs(p.minAlchemyLevel, 0) / 1000, p.reqSkillLevel),
}));

export const TRAINING_MISSIONS: TrainingMissionDef[] = [
  {
    id: "mist_woods",
    name: "Spirit Beast Woods Patrol",
    location: "Outer Mountain Range",
    durationSec: 90,
    minPower: 40,
    rewardStones: 28,
    rewardGrass: 3,
    rewardFame: 6,
    desc: "Drive tusked boar-spirits out of the sect's outer woods and bring back wild herbs.",
  },
  {
    id: "sword_ruins",
    name: "Ancient Sword Ruins",
    location: "Azure Cloud Gorge",
    durationSec: 180,
    minPower: 180,
    rewardStones: 65,
    rewardGrass: 4,
    rewardSpecialHerb: { key: "lotus", count: 2 },
    rewardFame: 14,
    supplies: { pills: { qiPill: 1 } },
    desc: "Temper sword intent among the steles of fallen elders, where their sword-spirits still duel.",
  },
  {
    id: "blood_abyss",
    name: "Crimson Moon Abyss",
    location: "Forbidden Border",
    durationSec: 80,
    minPower: 420,
    rewardStones: 135,
    rewardGrass: 5,
    rewardSpecialHerb: { key: "orchid", count: 2 },
    rewardFame: 24,
    supplies: { pills: { qiPill: 1 }, scrolls: { shieldTalisman: 1 } },
    desc: "Hunt blood-winged bats and demonic remnants along the border and seize their cores.",
  },
  {
    id: "starfall_trial",
    name: "Starfall Meteor Ruins",
    location: "Upper Astral Rift",
    durationSec: 120,
    minPower: 1400,
    rewardStones: 310,
    rewardGrass: 7,
    rewardSpecialHerb: { key: "lotus", count: 4 },
    rewardFame: 42,
    supplies: { pills: { qiPill: 2 }, scrolls: { shieldTalisman: 1 } },
    desc: "Search drifting meteor vaults for starlight herbs before their star-iron sentinels wake.",
  },
  {
    id: "eclipse_hunting",
    name: "Eclipse Sovereign Gauntlet",
    location: "Crimson Eclipse Rim",
    durationSec: 165,
    minPower: 2900,
    rewardStones: 640,
    rewardGrass: 10,
    rewardSpecialHerb: { key: "orchid", count: 5 },
    rewardFame: 75,
    supplies: { pills: { qiPill: 2, demonPill: 1 }, scrolls: { lightningScroll: 1 } },
    desc: "Raid a dead demon king's hunting grounds on the Eclipse rim, where his scarlet hounds still run.",
  },
];

export const REALM_TARGETS: RealmTarget[] = [
  {
    id: "azure_mist_valley",
    name: "Azure Mist Spirit Valley",
    realmTier: "Qi Condensation Arc",
    enemyName: "Lin Feng",
    enemyTitle: "Exiled Genius of the Ring",
    rulerName: "Fairy Yun Xi",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "yunxi",
    minChapter: 2,
    miniStory:
      "Lin Feng, the exiled genius with an ancient soul sleeping in his ring, has come home to Azure Mist with Heaven's luck pouring off him. He has sealed the lotus springs for his followers and calls it destiny. Fairy Yun Xi, who raised him and his sister, cannot bring herself to stop him. Break his blockade, then decide what Azure Mist becomes.",
    recommendedPower: 110,
    enemyMaxHp: 210,
    enemyAtk: 22,
    minGateLevel: 0,
    rewardStones: 85,
    rewardFame: 20,
    rewardInfamy: 22,
    tributePerSec: 0.45,
    domainBenefitTitle: "Azure Dew & Spirit Herbs",
    domainBenefitDesc: "Visit Fairy Yun Xi's misted terrace for Spirit Grass, a Qi surge and Stones.",
    desc: "A serene valley of lotus springs and mountain mist, guarded by Fairy Yun Xi and home to wandering swordsmen.",
    outcomes: {
      help: {
        title: "Humble Lin Feng & Stand with Yun Xi",
        summary:
          "You break Lin Feng's blockade without breaking him, and reopen the springs to the valley. The valley keeps its guardian and its springs, and Azure Mist stays open to you as an honoured ally.",
        stones: 90,
        fame: 26,
        righteous: 14,
      },
      takeover: {
        title: "Outplay Lin Feng & Win Yun Xi's Trust",
        summary:
          "You let Lin Feng's own arrogance expose him before the valley elders, and stand smiling while his followers scatter. Fairy Yun Xi, who watched every move from the stands, chooses to pledge Azure Mist's tribute to Cloudpeak.",
        stones: 120,
        influence: 18,
        righteous: 4,
        demon: 12,
        persuadeNote: "Fairy Yun Xi opens Azure Mist to your visits (+0.45 Stones/s).",
      },
      destroy: {
        title: "Drain the Lotus Basin",
        summary:
          "You drain the sealed basin where the Script pooled Lin Feng’s luck and swallow the spring-core his followers hoarded, and the fortune pouring off him thins to a trickle. The valley’s own springs run on untouched; what you emptied was the Script’s well, not theirs.",
        stones: 195,
        herbs: 4,
        dread: 28,
        demon: 18,
        qiPct: 35,
      },
    },
  },
  {
    id: "crimson_lotus_gorge",
    name: "Crimson Lotus Gorge",
    realmTier: "Qi Condensation → Foundation Arc",
    enemyName: "Chu Tianming",
    enemyTitle: "Peach-Blossom Wanderer",
    rulerName: "Demoness Chi Lian",
    rulerArchetype: "Demoness",
    linkedCompanionId: "chilian",
    minChapter: 3,
    miniStory:
      "Chu Tianming, the charming 'flower-reaper's heir,' has drifted into the Crimson Lotus Gorge with peach blossoms in his wake and a Script that says he will tame its demoness. Demoness Chi Lian has other plans, and three hundred years of patience. Loosen his peach-blossom luck's grip on the Gorge, and see whom she decides to tame instead.",
    recommendedPower: 240,
    enemyMaxHp: 390,
    enemyAtk: 38,
    minGateLevel: 1,
    rewardStones: 165,
    rewardFame: 28,
    rewardInfamy: 34,
    tributePerSec: 0.85,
    domainBenefitTitle: "Blood Orchids & Lotus Incense",
    domainBenefitDesc: "Visit Demoness Chi Lian's hot-spring palace for Blood Orchids and Lotus Incense.",
    desc: "A red-misted canyon of hot springs, courtesans and shadow blades, ruled from Demoness Chi Lian's spring palace.",
    outcomes: {
      help: {
        title: "Unmask Chu Tianming & Stand with Chi Lian",
        summary:
          "You break the charm's hold on the Gorge ahead of the man himself: every guard and courtesan his luck has already turned learns to see through it. The Gorge stays Chi Lian’s, as it has been for three hundred years, and her steam has a little less pink in it.",
        stones: 165,
        fame: 32,
        righteous: 14,
      },
      takeover: {
        title: "Steal the Wanderer's Scene",
        summary:
          "You take the seat beside the demoness that the Script reserved for Chu Tianming and drink her wine in it, so that whenever he arrives for his fated meeting, he will find it filled. Chi Lian, amused beyond measure, rules the Gorge under Cloudpeak's banner.",
        stones: 220,
        influence: 26,
        righteous: 4,
        demon: 16,
        persuadeNote: "Chi Lian rules the Gorge as Cloudpeak's ally (+0.85 Stones/s & domain gifts).",
      },
      destroy: {
        title: "Shatter the Gorge & Plunder Its Veins",
        summary:
          "You collapse the tunnels Chu Tianming’s backers dug to feed his fortune and seize every Blood Orchid and Spirit Stone in their stores. His peach blossoms wilt on the branch; the Gorge’s people wake to find their springs still warm and his patrons’ purses empty.",
        stones: 350,
        herbs: 6,
        dread: 42,
        demon: 22,
        qiPct: 40,
      },
    },
  },
  {
    id: "jade_merchant_city",
    name: "Jade Merchant Metropolis",
    realmTier: "Foundation Arc",
    enemyName: "Fang Yi",
    enemyTitle: "Trash Young Master",
    rulerName: "Princess Feng Zhi",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "fengzhi",
    minChapter: 4,
    miniStory:
      "Fang Yi, the 'useless' third son of a fallen merchant clan, has a heavenly eye that sees treasure through rust and dust. Every auction in the Metropolis now ends with him walking out richer and heiress Zhao Linyu at his side. Princess Feng Zhi, the exiled royal who rules the city, can feel her treasury tilting toward him. Turn his auctions against him.",
    recommendedPower: 380,
    enemyMaxHp: 580,
    enemyAtk: 56,
    minGateLevel: 1,
    rewardStones: 250,
    rewardFame: 38,
    rewardInfamy: 44,
    tributePerSec: 1.25,
    domainBenefitTitle: "Guild Vault Dividends",
    domainBenefitDesc: "Visit Princess Feng Zhi's Jade Spire for Spirit Stones and Influence.",
    desc: "A lantern-lit trade capital of auction spires, merchant heiresses and caravan spears, ruled by an exiled princess.",
    outcomes: {
      help: {
        title: "Expose the Rigged Auctions & Free the Guilds",
        summary:
          "You bring the Metropolis's auctions into the open, where even a heavenly eye cannot buy cheap. The guilds cheer, and Princess Feng Zhi invites you back to her spire whenever you like.",
        stones: 260,
        fame: 45,
        righteous: 16,
      },
      takeover: {
        title: "Outbid Heaven & Win the Princess's Favour",
        summary:
          "You outbid Fang Yi lot after lot until the whole Golden Vault is laughing at him, and he walks out swearing the next auction will be different. Princess Feng Zhi, who has never been outbid in her own city, watches it happen to someone else with real pleasure, and opens the city's ledgers to you.",
        stones: 340,
        influence: 36,
        righteous: 5,
        demon: 15,
        persuadeNote: "Princess Feng Zhi routes Metropolis taxes to your sect (+1.25 Stones/s).",
      },
      destroy: {
        title: "Empty the Grand Auction Treasury",
        summary:
          "Your vanguard storms the Grand Auction’s sealed treasury, where the Script banked Fang Yi’s lucky windfalls, and carries it off in one night. The market stalls open at dawn as they always have; only the hero’s purse is gone.",
        stones: 560,
        herbs: 6,
        dread: 58,
        demon: 24,
        qiPct: 42,
      },
    },
  },
  {
    id: "emerald_bamboo_sanctuary",
    name: "Emerald Bamboo Sanctuary",
    realmTier: "Foundation → Golden Core Arc",
    enemyName: "Mu Qingyang",
    enemyTitle: "Heaven-Cauldron Alchemist",
    rulerName: "Matron Xuan Ji",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "xuanji",
    minChapter: 5,
    miniStory:
      "A falling star gave quiet alchemist Mu Qingyang a cauldron that refines pills by itself, and the Righteous Alliance has hailed him as the Sanctuary's saviour. But the springs of Emerald Bamboo Sanctuary are turning bitter wherever his cauldron drinks, and Matron Xuan Ji's old pill gardens are dying. Break the cauldron's hold on the Sanctuary.",
    recommendedPower: 620,
    enemyMaxHp: 920,
    enemyAtk: 84,
    minGateLevel: 2,
    rewardStones: 380,
    rewardFame: 52,
    rewardInfamy: 60,
    tributePerSec: 1.75,
    domainBenefitTitle: "Spirit Lotus & Elixirs",
    domainBenefitDesc: "Visit Matron Xuan Ji's bamboo pavilion for Jade Lotuses and Breakthrough Pills.",
    desc: "A tranquil sanctuary of emerald mist, spirit springs and patient alchemists, kept by the widowed Matron Xuan Ji.",
    outcomes: {
      help: {
        title: "Heal the Springs & Protect the Gardens",
        summary:
          "You prove the heaven-sent cauldron has been drinking the Sanctuary dry, and purify the springs with your own hands. Matron Xuan Ji's pavilion is open to you at any hour.",
        stones: 380,
        fame: 58,
        righteous: 18,
      },
      takeover: {
        title: "Out-Brew the Cauldron & Win the Matron",
        summary:
          "You out-brew Mu Qingyang's heavenly cauldron by hand in front of the whole Sanctuary, and show every elder what it costs the springs each time it hums. Matron Xuan Ji, who has seen many geniuses come and go, chooses the one who saved her gardens.",
        stones: 480,
        influence: 44,
        righteous: 5,
        demon: 18,
        persuadeNote: "Matron Xuan Ji brews tribute for your sect (+1.75 Stones/s).",
      },
      destroy: {
        title: "Uproot the Primordial Herb Vein",
        summary:
          "You uproot the vein Heaven planted to ripen its favourite’s pills and carry off a mountain of rare herbs from his terraces. Heaven’s cauldron rings like a struck bell and goes hungry; the village gardens below were never part of the vein, and you leave them be.",
        stones: 820,
        herbs: 11,
        dread: 76,
        demon: 26,
        qiPct: 50,
      },
    },
  },
  {
    id: "frostveil_domain",
    name: "Frostveil Shattered Star Domain",
    realmTier: "Golden Core Arc",
    enemyName: "Qin Haoran",
    enemyTitle: "The Destined Consort",
    rulerName: "Queen Leng Shuang",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "lengshuang",
    minChapter: 6,
    miniStory:
      "Star-readers have proclaimed the wandering swordsman Qin Haoran the 'destined consort' of Queen Leng Shuang, and half of Frostveil's nobles have rallied to him. The Snow Queen, who killed three treacherous uncles to keep her throne, was not consulted. Break the faction the Script built around him before the destined duel, and let the Queen choose for herself.",
    recommendedPower: 980,
    enemyMaxHp: 1400,
    enemyAtk: 118,
    minGateLevel: 2,
    rewardStones: 560,
    rewardFame: 74,
    rewardInfamy: 88,
    tributePerSec: 2.3,
    domainBenefitTitle: "Astral Frost Qi",
    domainBenefitDesc: "Visit Queen Leng Shuang's snow palace for a strong Qi surge and Spirit Stones.",
    desc: "A frozen astral expanse of glacier spires and fallen stars, ruled from Queen Leng Shuang's ice citadel.",
    outcomes: {
      help: {
        title: "Break the Prophecy & Honour the Snow Queen",
        summary:
          "You break the nobles who rallied to Qin Haoran and tear down the star-readers' proclamation before the court, so that the destined duel, when it comes, decides nothing the Queen has not already decided. Frostveil's gates stand open to you.",
        stones: 560,
        fame: 82,
        righteous: 20,
      },
      takeover: {
        title: "Win the Unwritten Duel & the Queen's Alliance",
        summary:
          "His champions are beaten on the lake of the ninth snowfall, before the frozen court, in a bout no star bothered to write, and Qin Haoran walks off the ice with his destined duel still ahead of him and half his nobles gone. When they turn to you instead, Queen Leng Shuang meets your eyes, decides she prefers an ally she chose to a consort she was assigned, and binds Frostveil to Cloudpeak.",
        stones: 720,
        influence: 52,
        righteous: 6,
        demon: 20,
        persuadeNote: "Queen Leng Shuang links Frostveil's astral mines to your sect (+2.3 Stones/s).",
      },
      destroy: {
        title: "Shatter the Astral Star-Vein",
        summary:
          "You break the star-vein altar that fed the frozen palace’s chosen son and harvest its radiant stones while the outer glaciers groan. No star chart predicted that. The steppe’s herders and the Queen’s court keep their hearths; it is the Script that has lost its grip on Frostveil.",
        stones: 1200,
        herbs: 12,
        dread: 98,
        demon: 28,
        qiPct: 60,
      },
    },
  },
  {
    id: "ashen_blade_wastes",
    name: "Ashen Blade Wastes",
    realmTier: "Nascent Soul Arc",
    enemyName: "Duan Lie",
    enemyTitle: "Reincarnated War-God",
    rulerName: "War-Queen Feng Ling",
    rulerArchetype: "Demoness",
    linkedCompanionId: "fengling",
    minChapter: 7,
    miniStory:
      "Duan Lie broke out of a slave pit remembering a past life as a god of war, and the Ashen Blade Wastes have not stopped burning since. He has camped his legion beneath War-Queen Feng Ling's volcanic fortress, certain the Script has promised him her surrender and her twelve banners. Feng Ling, conqueror of twelve mercenary banners, has never surrendered to anyone.",
    recommendedPower: 1450,
    enemyMaxHp: 2150,
    enemyAtk: 165,
    minGateLevel: 3,
    rewardStones: 840,
    rewardFame: 100,
    rewardInfamy: 120,
    tributePerSec: 3.0,
    domainBenefitTitle: "Forge Spoils & Demon Pills",
    domainBenefitDesc: "Visit War-Queen Feng Ling's fortress for Blood Orchids, Demon Pills and Stones.",
    desc: "Volcanic forge-cities, war banners and black sand, held by War-Queen Feng Ling's iron legions.",
    outcomes: {
      help: {
        title: "Break the Siege & Forge an Iron Pact",
        summary:
          "Side by side with Feng Ling's war-host you break the camp the war-god pitched beneath her walls, and his freed legion scatters back across the black sand. Her fortress feasts in your honour whenever you return.",
        stones: 840,
        fame: 112,
        righteous: 22,
      },
      takeover: {
        title: "Turn the War-God's Charge & Earn the War-Queen",
        summary:
          "You meet Duan Lie on the plain he was promised and turn his charge in front of his own legion, which his borrowed memories swear has never happened. Feng Ling, who respects nothing but strength, plants her banner beside yours of her own free will.",
        stones: 1100,
        influence: 68,
        righteous: 6,
        demon: 22,
        persuadeNote: "War-Queen Feng Ling delivers fortress tribute (+3.0 Stones/s).",
      },
      destroy: {
        title: "Raze the Forges & Melt the Treasury",
        summary:
          "You sack the forges the Script lit for the war-god’s legion and drain their vein in crimson flame. His legion leaves the promised plain with blunt blades and empty purses; the Wastes’ widows and smiths, who never wanted his war, keep their homes.",
        stones: 1850,
        herbs: 15,
        dread: 135,
        demon: 32,
        qiPct: 70,
      },
    },
  },
  {
    id: "velvet_abyss_citadel",
    name: "Velvet Abyss Citadel",
    realmTier: "Soul Transformation Arc",
    enemyName: "Ye Xuan",
    enemyTitle: "Demon-Blooded Hero",
    rulerName: "Empress Ye Mo",
    rulerArchetype: "Demoness",
    linkedCompanionId: "yemo",
    minChapter: 8,
    miniStory:
      "Behind violet mist, a demon-blooded young hero named Ye Xuan has risen to challenge Empress Ye Mo for the Velvet Abyss, and the Righteous Alliance cheers him on. Someone very high up has been clearing his path. Empress Ye Mo has ruled for twelve centuries and has no intention of being a stepping stone.",
    recommendedPower: 1950,
    enemyMaxHp: 2800,
    enemyAtk: 210,
    minGateLevel: 4,
    rewardStones: 1180,
    rewardFame: 125,
    rewardInfamy: 155,
    tributePerSec: 3.8,
    domainBenefitTitle: "Abyssal Vault & Incense",
    domainBenefitDesc: "Visit Empress Ye Mo's obsidian palace for Lotus Incense, Demon Pills and Stones.",
    desc: "An opulent violet citadel of fox illusionists, ghost lanterns and abyssal courts, ruled by Empress Ye Mo.",
    outcomes: {
      help: {
        title: "Break the Coup & Stabilise the Abyss",
        summary:
          "You trace the hand behind Ye Xuan's rise up to the clouds and lay the proof where Empress Ye Mo can read it. The rebellion that was meant to crown him ends at her feet instead, and the throne stays hers, and knows it.",
        stones: 1180,
        fame: 135,
        righteous: 24,
      },
      takeover: {
        title: "Set the Hero's Trap & Share the Abyss",
        summary:
          "You make sure the proof of who raised Ye Xuan, and why, will be in the right place on the right night, and let the Empress watch you place it. Empress Ye Mo laughs softly at the craftsmanship and, intrigued, chooses to rule the Abyss as Cloudpeak's partner.",
        stones: 1520,
        influence: 82,
        righteous: 6,
        demon: 26,
        persuadeNote: "Empress Ye Mo channels Abyssal vaults to your sect (+3.8 Stones/s).",
      },
      destroy: {
        title: "Consume the Abyssal Core",
        summary:
          "You ignite the violet spires where the Script stored Ye Xuan’s awakening and scatter the centuries of nether essence it hoarded for him, and the demon-blood in his veins burns low. The Citadel’s streets go on as before; only its chosen son is poorer.",
        stones: 2550,
        herbs: 18,
        dread: 175,
        demon: 35,
        qiPct: 78,
      },
    },
  },
  {
    id: "immortal_citadel",
    name: "Upper Realm Sovereign Citadel",
    realmTier: "Void Tribulation Arc",
    enemyName: "Cardinal Yin",
    enemyTitle: "Enforcer of the Upper Tribunal",
    rulerName: "Empress Hua Qing",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "huaqing",
    minChapter: 9,
    miniStory:
      "Above the clouds, the Upper Tribunal of Patriarch Cang has proclaimed his grandson Jiang Wuya the Saint-Son, Heaven's chosen hero for this era. Empress Hua Qing of the Upper Heavens has watched the Tribunal's power grow for three thousand years, and trusts none of it. Whatever became of the Saint-Son, the Tribunal still holds the Citadel: Cardinal Yin has drawn its guard up on the Verdict Stair. Break them, and the Patriarch stands alone.",
    recommendedPower: 2550,
    enemyMaxHp: 3650,
    enemyAtk: 260,
    minGateLevel: 5,
    rewardStones: 1600,
    rewardFame: 175,
    rewardInfamy: 200,
    tributePerSec: 5.0,
    domainBenefitTitle: "Tribulation Elixirs & Qi",
    domainBenefitDesc: "Visit Empress Hua Qing's cloud throne for Tribulation Pills and a supreme Qi surge.",
    desc: "The floating Citadel of the Upper Realm, where the Tribunal judges the Nine Provinces and Empress Hua Qing holds court.",
    outcomes: {
      help: {
        title: "Break the Tribunal & Restore the Empress",
        summary:
          "You scatter the Tribunal's guard on the Verdict Stair and break its grip on the Citadel; Cardinal Yin flees into the archives, and Patriarch Cang is left alone in his hall of stopped clocks. Empress Hua Qing receives you as an equal sovereign.",
        stones: 1600,
        fame: 185,
        righteous: 30,
      },
      takeover: {
        title: "Claim the Citadel beside Hua Qing",
        summary:
          "You take the Tribunal's seal while the ink on its verdict is still wet. Empress Hua Qing, who has waited three thousand years for someone to do it, chooses to share the Upper Heavens with you.",
        stones: 2150,
        influence: 105,
        righteous: 8,
        demon: 28,
        persuadeNote: "Empress Hua Qing links the Upper Realm treasury to your sect (+5.0 Stones/s).",
      },
      destroy: {
        title: "Devour the Citadel's Immortal Vein",
        summary:
          "You burn the Tribunal’s vein-ledgers in violet fire and seize the treasury that paid for three thousand years of verdicts. Every hero the Tribunal ever planted feels the draught; the Citadel’s people, who paid for those verdicts, feel lighter.",
        stones: 3600,
        herbs: 24,
        dread: 230,
        demon: 40,
        qiPct: 90,
      },
    },
  },
  {
    id: "starfall_celestial_court",
    name: "Starfall Celestial Court",
    realmTier: "Dao Sovereign Arc",
    enemyName: "Grand Astrologer Heng",
    enemyTitle: "Keeper of the Mandate Charts",
    rulerName: "Saintess Xing Lan",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "xinglan",
    minChapter: 10,
    miniStory:
      "On floating silver astrolabes, the Grand Astrologer Heng keeps the Starfall Court to the letter of Heaven's mandate, and keeps its Saintess, Xing Lan, confined to her observatory 'for her protection.' Xing Lan has read every chart he guards. She would like very much to stop.",
    recommendedPower: 3400,
    enemyMaxHp: 4950,
    enemyAtk: 325,
    minGateLevel: 6,
    rewardStones: 2200,
    rewardFame: 230,
    rewardInfamy: 260,
    tributePerSec: 6.5,
    domainBenefitTitle: "Starfall Lotuses & Astral Stones",
    domainBenefitDesc: "Visit Saintess Xing Lan's observatory for Jade Lotuses, a Qi surge and Stones.",
    desc: "Celestial spires of starlight and astrolabes, where Saintess Xing Lan reads the heavens.",
    outcomes: {
      help: {
        title: "Free the Observatory & Shield Xing Lan",
        summary:
          "You break the Grand Astrologer's charts before the whole Court. The observatory sealed ‘for her protection’ stands open, and so does Starfall to you.",
        stones: 2200,
        fame: 245,
        righteous: 34,
      },
      takeover: {
        title: "Rewrite the Charts & Win Xing Lan's Alliance",
        summary:
          "You take the Astrologer's mandate charts and redraw them in your own hand. The Court wakes to find that its Heaven has a new draughtsman, and Saintess Xing Lan places it beside Cloudpeak.",
        stones: 2900,
        influence: 135,
        righteous: 8,
        demon: 32,
        persuadeNote: "Saintess Xing Lan vows Starfall tribute (+6.5 Stones/s) & awaits your questline.",
      },
      destroy: {
        title: "Collapse the Astrolabe Pillars",
        summary:
          "You break the astrolabe pillars Heng used to bind the charts and wrench their stored essence out. Every chart in the Court goes dark at once. The stargazers who served it step out into an ordinary night, unharmed and, for the first time, unread.",
        stones: 4800,
        herbs: 30,
        dread: 290,
        demon: 45,
        qiPct: 95,
      },
    },
  },
  {
    id: "crimson_eclipse_abyss",
    name: "Crimson Eclipse Abyss",
    realmTier: "Mahayana & Immortal Arc",
    enemyName: "The Echo Legion",
    enemyTitle: "Heaven's Returning Host",
    rulerName: "Matriarch Chi Yue",
    rulerArchetype: "Demoness",
    linkedCompanionId: "chiyue",
    minChapter: 11,
    miniStory:
      "At the scar where the sky was torn open long ago, a legion of pale warriors with borrowed faces lays siege to Matriarch Chi Yue's scarlet palace. They do not bleed, and they do not stop. Chi Yue has outlived three Immortal Monarchs. She would prefer not to be the end of this story's last chapter.",
    recommendedPower: 4600,
    enemyMaxHp: 6800,
    enemyAtk: 420,
    minGateLevel: 7,
    rewardStones: 3100,
    rewardFame: 320,
    rewardInfamy: 360,
    tributePerSec: 8.5,
    domainBenefitTitle: "Eclipse Orchids & Tribulation Elixirs",
    domainBenefitDesc: "Visit Matriarch Chi Yue's scarlet throne for Tribulation Pills, Blood Orchids and Stones.",
    desc: "The scarlet scar beyond the sky, ruled for thirty thousand years by Matriarch Chi Yue.",
    outcomes: {
      help: {
        title: "Break the Siege & Stand beside Chi Yue",
        summary:
          "The siege breaks: the Echo Legion's front ranks come apart into ink and ash, and the rest fall back up the wound to wait for the heroes whose faces they wear. Matriarch Chi Yue seals a covenant with your sect before her whole court of exiles.",
        stones: 3100,
        fame: 340,
        righteous: 35,
      },
      takeover: {
        title: "Scatter the Echoes & Win the Eclipse Crown",
        summary:
          "You unmake the legion's vanguard before her walls, and the rest withdraw up the scar to wait for their heroes. Chi Yue chooses to share the Eclipse with the one rebel who might finish what she started.",
        stones: 4100,
        influence: 175,
        righteous: 10,
        demon: 38,
        persuadeNote: "Matriarch Chi Yue pledges the Eclipse treasury (+8.5 Stones/s).",
      },
      destroy: {
        title: "Swallow the Eclipse Core",
        summary:
          "You devour the blood-core the Script used to raise the Echo Legion, and its borrowed armies fall silent in their ranks. Terror echoes through every immortal court; the Abyss’s own people stand under a sky gone dull, free of a war that was written for them.",
        stones: 6800,
        herbs: 38,
        dread: 380,
        demon: 55,
        qiPct: 100,
      },
    },
  },
];

// Campaign climaxes follow the same power curve as the hunting grounds (review: fixed bosses fell in one or two
// rounds, so preparing for the climax did nothing). The realm a player usually holds when each campaign opens,
// by its chapter; the boss is a real duel for a player near the recommended Power, and the spoils grow with it.
const CAMPAIGN_REALM_BY_CHAPTER: Record<number, number> = { 2: 1, 3: 3, 4: 4, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10 };
export const CAMPAIGN_TUNING = { recOfRef: 0.8 };
const CAMPAIGN_LEVEL_BY_CHAPTER: Record<number, number> = { 2: 11, 3: 22, 4: 29, 5: 35, 6: 41, 7: 47 };
for (const t of REALM_TARGETS) {
  const r = CAMPAIGN_REALM_BY_CHAPTER[t.minChapter ?? 2] ?? 1;
  // The Martial overhaul: a campaign boss has a Combat Level (a few levels into the realm's hunting ground) and is a
  // duel foe of that level who faces your whole party (game/combatMath.ts). The spoils still grow with the realm.
  // Spaced one ground apart through the early chapters (week review, Dec 2026: chapters 4 and 5 shared a level, so the
  // Emerald Bamboo Sanctuary was a free claim), then a few levels into the realm's ground as before.
  const level = CAMPAIGN_LEVEL_BY_CHAPTER[t.minChapter ?? 2] ?? 4 + 7 * r;
  const foe = duelFoe(level, MARTIAL_TUNING.campaignRounds, 3, MARTIAL_TUNING.campaignHitsToFell);
  const pay = Math.max(1, (MARTIAL_TUNING.refPower[r] * CAMPAIGN_TUNING.recOfRef) / t.recommendedPower);
  t.recommendedPower = level;
  t.recommendedLevel = level;
  t.enemyMaxHp = foe.hp;
  t.enemyAtk = foe.atk;
  for (const o of Object.values(t.outcomes)) o.stones = Math.round((o.stones * pay) / 5) * 5;
}

export const ENCOUNTERS: Encounter[] = ENCOUNTER_DECK;

export const DIALOGUE_TOPICS: Record<
  string,
  { id: string; title: string; options: DialogueOption[] }[]
> = {
  default: [
    {
      id: "politics",
      title: "Sect Intrigue & Rivals",
      options: [
        {
          tone: "noble",
          label: "Protect the innocent from sect corruption",
          prompt: "The sect elders grow blind with pride. Stay beside me, and we will build an order worthy of the heavens.",
          localReply: "Your conviction burns brighter than most elders dare to admit. Very well. I will watch your back, so long as your blade never strays.",
          localThought: "Could someone in this ruthless world truly mean those words?",
          deltas: { trust: 5, awe: 3, corruption: -4, righteous: 3 },
        },
        {
          tone: "charm",
          label: "Tease her about watching you closely",
          prompt: "You keep finding excuses to linger near my pavilion. Should I be flattered, or worried you're trying to steal my secrets?",
          localReply: "Steal your secrets? Please. If I wanted something of yours, I wouldn't lurk in the shadows to take it.",
          localThought: "Annoyingly sharp... yet I didn't step away.",
          deltas: { affection: 5, trust: 2 },
        },
        {
          tone: "villain",
          label: "Outline how you'll dismantle the ‘Chosen’",
          prompt: "Heroes like Lin Feng always rely on luck and loud speeches. Give me three weeks, and the elders will beg us to take everything he owns.",
          localReply: "Cold, calculated, and smiling while you sharpen the knife... Careful. Speak like that again and I might never leave your side.",
          localThought: "He sees the chessboard ten moves ahead of everyone else.",
          deltas: { awe: 5, affection: 3, corruption: 6, demon: 3 },
        },
        {
          tone: "intimate",
          label: "Pull her closer & claim her allegiance",
          prompt: "Forget the sect's rules for tonight. Tell me: whose hand do you actually want to hold when the mountain falls silent?",
          localReply: "You speak with far too much certainty... Yet my pulse betrays me every time you step this close.",
          localThought: "If the others see us like this, there will be no turning back.",
          deltas: { affection: 7, corruption: 3 },
        },
      ],
    },
    {
      id: "cultivation",
      title: "Dual Cultivation & Dao Guidance",
      options: [
        {
          tone: "noble",
          label: "Share pure meridian insights",
          prompt: "Your Qi stagnates near your heart-meridian. Sit across from me; I will guide your circulation safely.",
          localReply: "Such gentle precision... Even the Grand Elders rarely explain the flow so clearly. Thank you.",
          localThought: "His palm was warm. I didn't want the session to end.",
          deltas: { trust: 6, awe: 4, affection: 3, corruption: -3 },
        },
        {
          tone: "charm",
          label: "Suggest moonlit dual-harmony meditation",
          prompt: "Solo meditation is tedious. Harmonise your Qi with mine tonight; we'll both break through faster.",
          localReply: "Bold as ever. Let's see if your control is truly as steady as your tongue claims.",
          localThought: "He doesn't even hide what he wants, and somehow that makes it harder to refuse.",
          deltas: { affection: 6, awe: 2 },
        },
        {
          tone: "villain",
          label: "Tempt her with forbidden shortcut arts",
          prompt: "Orthodox scriptures take decades. Submit to my technique, and I'll shatter your bottleneck before dawn.",
          localReply: "You're whispering poison wrapped in silk... And the worst part is, I know you actually have the power to do it.",
          localThought: "Walking into his trap willingly feels dangerously exhilarating.",
          deltas: { awe: 6, corruption: 7, affection: 3, demon: 4 },
        },
      ],
    },
    {
      id: "harem",
      title: "Other Companions & Jealousy",
      options: [
        {
          tone: "noble",
          label: "Assure her of her unique place in your Dao",
          prompt: "Whatever alliances I keep in the sect, none of them replace what you mean to me.",
          localReply: "Hmph. Pretty words are easy to spend; make sure your actions match them when the storms arrive.",
          localThought: "At least he spoke plainly instead of hiding behind lies.",
          deltas: { trust: 5, affection: 4, jealousy: -8 },
        },
        {
          tone: "charm",
          label: "Promise enough devotion for all who stand by you",
          prompt: "A sovereign does not abandon one star to admire another. Stand beside me, and neither of you will ever be neglected.",
          localReply: "Shameless... Truly shameless. Yet somehow, watching you try to tame us all is captivating.",
          localThought: "If he keeps looking at me like that, I might actually tolerate sharing the pavilion.",
          deltas: { affection: 5, awe: 4, jealousy: -4 },
        },
        {
          tone: "villain",
          label: "Stoke rivalry to prove her devotion",
          prompt: "The others compete tirelessly for my favour. Show me why you deserve the seat at my right hand.",
          localReply: "So that's the game you're playing? Fine. I'll make sure none of them can even see your shadow.",
          localThought: "I refuse to lose to those women.",
          deltas: { awe: 5, jealousy: 8, corruption: 4 },
        },
      ],
    },
  ],
  male: [
    {
      id: "brotherhood",
      title: "Brotherhood & Campaigns",
      options: [
        {
          tone: "noble",
          label: "Toast our sworn oath over spirit wine",
          prompt: "Through every ambush and tribulation ahead, you have my blade at your back, Brother.",
          localReply: "Ha! Say no more. Drink! With you leading our banner, there isn't a fortress in the Nine Provinces we can't breach.",
          localThought: "A true brother worth bleeding beside.",
          deltas: { affection: 6, trust: 6, awe: 3, corruption: -2 },
        },
        {
          tone: "charm",
          label: "Swap tavern legends & tease him over spirit liquor",
          prompt: "Half the outer camp swears you once broke three stone tables arm-wrestling a merchant caravan. Tell me the real story over this jar.",
          localReply: "*He bursts out laughing and nearly spills his cup.* Who told you that?! Fine. Pour another round and I'll tell you how I sent their strongest captain flying through the door!",
          localThought: "Good wine, loud laughter, and a brother who has my back.",
          deltas: { affection: 5, trust: 5 },
        },
        {
          tone: "villain",
          label: "Assign him to bury a rotten elder's reputation",
          prompt: "While the righteous elders preach virtue, take twenty shadow guards and plant their seal inside Lin Feng's camp.",
          localReply: "*He chuckles darkly, folding his arms.* Clean, ruthless, and profitable. Consider their reputation buried by sunrise.",
          localThought: "Serving a Sovereign who strikes first instead of whining about honour is refreshing.",
          deltas: { awe: 6, trust: 3, corruption: 6, demon: 4 },
        },
      ],
    },
    {
      id: "martial",
      title: "Martial Spar & Tactics",
      options: [
        {
          tone: "noble",
          label: "Spar ten stances & refine his footwork",
          prompt: "Your third strike leaves your ribs open by half an inch. Draw your weapon; let's drill until dusk.",
          localReply: "Sharp eyes! Watching your stance taught me more in ten breaths than three elders did all year.",
          localThought: "His martial foundation runs frighteningly deep.",
          deltas: { awe: 6, trust: 5, affection: 3 },
        },
        {
          tone: "villain",
          label: "Teach him ruthless realm-conquest tactics",
          prompt: "Never give a defeated enemy time to speechify. Break their spirit veins first, then ask for tribute.",
          localReply: "Brutal... yet every word rings true on a real battlefield. I'll remember that next raid.",
          localThought: "He fights to win, not to look noble in storybooks.",
          deltas: { awe: 6, corruption: 5, demon: 3 },
        },
      ],
    },
  ],
};

export function createInitialCompanions(): Companion[] {
  return createFullCompanionRoster();
}

/** The part of the game each mandate's action needs (a story-led game deals only what the tale has opened). */
const MANDATE_FEATURE: Record<string, StoryFeature> = {
  brew: "alchemy",
  scribe: "talisman",
  forge: "forge",
  gather: "gather",
  combat: "hunt",
  walk: "walk",
  harvest: "garden",
  chat: "companions",
};

const mandateOpen = (place: Parameters<typeof featureOpen>[0], q: DailyQuest) => !MANDATE_FEATURE[q.action] || featureOpen(place, MANDATE_FEATURE[q.action]);

/** A story-led save's mandates for a hall the tale hasn't opened, swapped for open ones (sets dealt before Dec 2026). */
function openMandates(state: GameState): GameState {
  if (!state.storyLed || state.dailyQuests.every((q) => q.claimed || mandateOpen(state, q))) return state;
  const spare = createDailyQuests(state.day, state).filter((q) => !state.dailyQuests.some((d) => d.action === q.action));
  const dailyQuests = state.dailyQuests.flatMap((q) => (q.claimed || mandateOpen(state, q) ? [q] : spare.length ? [spare.shift()!] : []));
  return { ...state, dailyQuests };
}

export function createDailyQuests(day = 1, place?: Parameters<typeof featureOpen>[0]): DailyQuest[] {
  const all: DailyQuest[] = [
    {
      id: "q_meditate",
      title: "Morning Qi Circulation",
      desc: "Meditate 5 times at the Cave Abode to stabilise your dantian.",
      action: "meditate",
      target: 5,
      progress: 0,
      claimed: false,
      rewardStones: 35,
      rewardQiPct: 20,
      rewardFame: 5,
    },
    {
      id: "q_harvest",
      title: "Spirit Garden Dew-Harvest",
      desc: "Harvest 2 mature spirit herbs from your terrace plots.",
      action: "harvest",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 48,
      rewardQiPct: 18,
      rewardFame: 6,
    },
    {
      id: "q_chat",
      title: "Heart-to-Heart Pavilion",
      desc: "Converse with your companions 2 times in their quarters.",
      action: "chat",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 45,
      rewardQiPct: 20,
      rewardFame: 8,
    },
    {
      id: "q_expedition",
      title: "Sect Vanguard Authority",
      desc: "Fell a beast on the hunt, finish a quick patrol or win a campaign battle.",
      action: "combat",
      target: 1,
      progress: 0,
      claimed: false,
      rewardStones: 80,
      rewardQiPct: 30,
      rewardFame: 15,
    },
    {
      id: "q_gather",
      title: "Nine-Peaks Resource Stockpile",
      desc: "Complete 6 gathering cycles in Mining, Woodcutting or Hunting.",
      action: "gather",
      target: 6,
      progress: 0,
      claimed: false,
      rewardStones: 60,
      rewardQiPct: 22,
      rewardFame: 8,
    },
    {
      id: "q_forge",
      title: "Celestial Hammer & Anvil",
      desc: "Forge 1 artifact at the Celestial Artifact Forge.",
      action: "forge",
      target: 1,
      progress: 0,
      claimed: false,
      rewardStones: 85,
      rewardQiPct: 25,
      rewardFame: 12,
    },
    {
      id: "q_scribe",
      title: "Vermilion Talisman Brush",
      desc: "Scribe 1 scroll or talisman in the Scribe Workshop.",
      action: "scribe",
      target: 1,
      progress: 0,
      claimed: false,
      rewardStones: 70,
      rewardQiPct: 22,
      rewardFame: 10,
    },
    {
      id: "q_brew",
      title: "Nine-Tripod Cauldron Smoke",
      desc: "Refine 2 pills or lotus incense in the Alchemy Hall.",
      action: "brew",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 65,
      rewardQiPct: 24,
      rewardFame: 10,
    },
    {
      id: "q_meditate_deep",
      title: "Starlight Meridian Tempering",
      desc: "Meditate 8 times to cycle pure astral Qi through your twelve meridians.",
      action: "meditate",
      target: 8,
      progress: 0,
      claimed: false,
      rewardStones: 55,
      rewardQiPct: 26,
      rewardFame: 8,
    },
    {
      id: "q_chat_harem",
      title: "Crimson-Jade Court Rounds",
      desc: "Visit and converse with companions 3 times to keep inner-court harmony high.",
      action: "chat",
      target: 3,
      progress: 0,
      claimed: false,
      rewardStones: 68,
      rewardQiPct: 24,
      rewardFame: 11,
    },
    {
      id: "q_harvest_bounty",
      title: "Apothecary Herb Tribute",
      desc: "Harvest 3 spirit herbs for Shen Lian's pill cauldrons.",
      action: "harvest",
      target: 3,
      progress: 0,
      claimed: false,
      rewardStones: 72,
      rewardQiPct: 24,
      rewardFame: 9,
    },
    {
      id: "q_combat_double",
      title: "Pacify the Outer Ridges",
      desc: "Defeat 2 foes on the hunt, in a Secret Grove or on campaign.",
      action: "combat",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 115,
      rewardQiPct: 35,
      rewardFame: 18,
    },
    {
      id: "q_gather_deep",
      title: "Deep-Vein Caravan Supply",
      desc: "Complete 10 gathering cycles across the mountain mines, woods, or hunting grounds.",
      action: "gather",
      target: 10,
      progress: 0,
      claimed: false,
      rewardStones: 88,
      rewardQiPct: 28,
      rewardFame: 12,
    },
    {
      id: "q_forge_master",
      title: "Armoring the Inner Vanguard",
      desc: "Forge 2 weapons, robes, or treasures in the Celestial Forge.",
      action: "forge",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 125,
      rewardQiPct: 30,
      rewardFame: 16,
    },
    {
      id: "q_scribe_array",
      title: "Sealing the Mountain Wards",
      desc: "Scribe 2 talismans or battle scrolls to reinforce Cloudpeak's perimeter.",
      action: "scribe",
      target: 2,
      progress: 0,
      claimed: false,
      rewardStones: 98,
      rewardQiPct: 28,
      rewardFame: 14,
    },
    {
      id: "q_brew_feast",
      title: "Fragrant Elixir Batch",
      desc: "Refine 3 pills or incense cones in the Nine-Tripod Alchemy Hall.",
      action: "brew",
      target: 3,
      progress: 0,
      claimed: false,
      rewardStones: 95,
      rewardQiPct: 28,
      rewardFame: 14,
    },
    {
      id: "q_walk",
      title: "The Ridge Road",
      desc: "Walk 30 li on the Spirit Walk, by your own feet or while away.",
      action: "walk",
      target: 30,
      progress: 0,
      claimed: false,
      rewardStones: 50,
      rewardQiPct: 22,
      rewardFame: 7,
    },
    {
      id: "q_walk_far",
      title: "A Long Way on Foot",
      desc: "Walk 80 li on the Spirit Walk; a road to a region counts.",
      action: "walk",
      target: 80,
      progress: 0,
      claimed: false,
      rewardStones: 90,
      rewardQiPct: 30,
      rewardFame: 12,
    },
  ];
  // Owner, Dec 2026: mandates asked to brew and scribe while the Alchemy Hall and Talisman Pavilion were still shut.
  const pool = place ? all.filter((q) => mandateOpen(place, q)) : all;

  if (day <= 1) {
    return pool.slice(0, 4);
  }
  const startIdx = (day * 3) % pool.length;
  const picked: DailyQuest[] = [];
  const usedActions = new Set<string>();
  for (let i = 0; i < pool.length && picked.length < 4; i++) {
    const candidate = pool[(startIdx + i) % pool.length];
    if (!usedActions.has(candidate.action)) {
      usedActions.add(candidate.action);
      picked.push(candidate);
    }
  }
  return picked;
}

export function defaultState(): GameState {
  return {
    realmIndex: 0,
    qi: 0,
    stones: 60,
    day: 1,
    righteous: 0,
    demon: 0,
    breakBonus: 0,
    meridianLevel: 0,
    cultivation: defaultCultivation(),
    insightPoints: 2,
    boughtInsight: 0,
    skills: {},
    maidenQuests: {},
    companionQuests: {},
    recruitProgress: {},
    storyChapterIndex: 0,
    storyVersion: STORY_VERSION,
    realmQiRev: 1,
    storyBeatIndex: 0,
    pendingDispatches: [],
    seenDispatchIds: [],
    autoStoryPopups: false,
    counters: {
      meditates: 0,
      forged: 0,
      scribed: 0,
      brewed: 0,
      harvested: 0,
      chats: 0,
      groves: 0,
    },
    sectStyle: "inkwash",
    activeTechniqueId: "basic_breath",
    unlockedTechniques: ["basic_breath"],
    buildings: {
      spirit_vein: 1,
      herb_terrace: 0,
      alchemy_hall: 0,
      scripture_tower: 0,
      martial_arena: 0,
      jade_pavilion: 0,
      shadow_hall: 0,
      grand_gate: 0,
      artifact_forge: 0,
      talisman_pavilion: 0,
      spirit_kitchen: 0,
    },
    selectedSeed: "grass",
    seeds: { ...emptyCropMap(), grass: 4, lotus: 1, orchid: 1 },
    herbs: { ...emptyCropMap(), grass: 2 },
    pills: { ...(Object.fromEntries(PILLS.map((p) => [p.key, 0])) as Record<PillKey, number>), qiPill: 1 },
    resources: createInitialResources(),
    scrolls: createInitialScrolls(),
    skillXp: createInitialSkillXp(),
    activeTask: null,
    inventoryGear: [],
    protagonistGear: {},
    companionGear: {},
    stewards: {},
    discoveredIds: [],
    samsaraCount: 0,
    martial: defaultMartial(),
    daoMarks: 0,
    plots: Array.from({ length: 9 }, () => ({ crop: null, endTime: 0, watered: false, level: 0 })),
    activeEvent: null,
    log: [
      "Reincarnated into a mortal vessel with your ancient Sovereign memories intact, your wandering steps lead you to the mist-shrouded, vine-choked ruins of Cloudpeak Sect. Claim its broken ancestral plaque, recruit companions at the Mountain Gate, and appoint them as Hall Masters to slowly restore every ruined hall to its former glory under your name.",
    ],
    companions: createInitialCompanions(),
    partyIds: [],
    activeMissions: [],
    activeCombat: null,
    conqueredRealms: [],
    destroyedRealms: [],
    recruitedRulers: [],
    realmStatus: {},
    domainBenefitCooldowns: {},
    fame: {
      renown: 5,
      dread: 0,
      influence: 5,
    },
    protagonist: {
      name: "Mo Xuanye",
      originId: "fallen_noble",
      traitId: "velvet_schemer",
      equippedCostumeId: "novice_jade",
      poseId: "sovereign",
      unlockedCostumes: ["novice_jade"],
      customized: false,
    },
    dailyQuests: createDailyQuests(),
    chatHistory: {},
    gathering: null,
    livingEvents: [],
    storyFlags: [],
    aiFreshProse: false,
    gatheringAiProse: true,
    techniqueMastery: {},
    companionChatMode: "scripted",
    companionArtRotation: {},
    spiritWalkSteps: 0,
    activeWalkEvent: null,
    jobs: [],
    lifeSkills: createInitialSkillsState(),
    injuryUntil: 0,
    aiChatStatQuota: {},
    favoriteCompanionId: null,
    unreadCompanionIds: [],
    lastReachOutAt: 0,
    lastPulseAt: 0,
    currentLocationId: "sect",
    activeTravel: null,
    unlockedRecipes: [],
    completedSideQuests: [],
    activeCampaign: null,
    realmOutposts: {},
    buildingMasters: {},
    activeHallPetition: null,
    lastTickAt: Date.now(),
  };
}

/**
 * The stage label follows the bond scenes actually shared (the Bond Ladder rung), not the stats alone, so it
 * never claims a step the romance hasn't reached (playtest: "Dao Companion" at five hearts with no kiss).
 * Women: Entangled after the first kiss (rung 2), Dao Companion after the first night (rung 4) or a crown.
 * Men: Sworn Brother and Blood General once the brotherhood has its scenes (rung 4) or a title.
 */
export function computeRomanceStage(c: Companion): RomanceStage {
  const rung = Math.max(bondRung(c), getCompanionPack(c.id) ? 0 : c.completedMilestones?.length ?? 0);
  const crowned = Boolean(c.formalRank);
  if (c.gender === "male") {
    const sworn = crowned || rung >= 4;
    if (sworn && c.awe >= 70 && (c.trust >= 50 || c.corruption >= 40)) {
      return "Blood General";
    }
    if (sworn && c.affection >= 65 && c.trust >= 50) {
      return "Sworn Brother";
    }
    if (c.trust >= 40 || c.affection >= 40) {
      return "Trusted Ally";
    }
    if (c.affection >= 18 || c.trust >= 20) return "Acquaintance";
    return "Stranger";
  }
  const kissed = crowned || rung >= 2 || (c.kissCount ?? 0) > 0;
  const night = crowned || rung >= 4 || (c.trystCount ?? 0) > 0;
  if (kissed && c.corruption >= 65 && (c.affection >= 55 || c.awe >= 65)) {
    return "Corrupted Thrall";
  }
  if (night && c.affection >= 80 && c.trust >= 50) {
    return "Dao Companion";
  }
  if (c.awe >= 70 && c.corruption <= -40) {
    return "Devoted Disciple";
  }
  if (kissed && c.affection >= 55) return "Entangled";
  if (c.affection >= 35 || c.trust >= 40) return "Confidant";
  if (c.affection >= 18 || c.trust >= 20) return "Acquaintance";
  return "Stranger";
}

/** Keeps only finite numeric entries of a saved record (safe default: {}). */
function sanitizeNumberRecord(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === "number" && Number.isFinite(v) && v >= 0) out[k] = v;
  }
  return out;
}

export const TECHNIQUE_MAX_MASTERY = 10;

/** Mastery level 1–10 from seconds cultivated with a technique (Lv2 after 4 min, Lv10 after ~5.4 h). */
export function getTechniqueMasteryLevel(seconds: number): number {
  let lvl = 1;
  while (lvl < TECHNIQUE_MAX_MASTERY && seconds >= 240 * lvl * lvl) lvl += 1;
  return lvl;
}

/** Idle Qi bonus per mastery level above Lv.1 (Lv.1 = +0%, Lv.10 = +27%). */
export const TECHNIQUE_MASTERY_QI_PER_LEVEL = 0.03;

export function getTechniqueMasteryQiBonus(level: number): number {
  return Math.max(0, level - 1) * TECHNIQUE_MASTERY_QI_PER_LEVEL;
}

/** Keeps only well-formed AI chat quota entries (safe default: {}). */
function sanitizeChatQuota(value: unknown): GameState["aiChatStatQuota"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: GameState["aiChatStatQuota"] = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    const e = v as { date?: unknown; count?: unknown } | null;
    if (e && typeof e.date === "string" && typeof e.count === "number" && Number.isFinite(e.count)) {
      out[k] = { date: e.date, count: Math.max(0, Math.floor(e.count)) };
    }
  }
  return out;
}

/** Seconds needed to reach the given mastery level. */
export function getTechniqueMasteryThreshold(level: number): number {
  return level <= 1 ? 0 : 240 * (level - 1) * (level - 1);
}

export const MAX_CHAT_HISTORY = 100;

export function trimChatHistory(list: ChatMessage[]): ChatMessage[] {
  return list.length > MAX_CHAT_HISTORY ? list.slice(-MAX_CHAT_HISTORY) : list;
}

/** Pairs a pair arc can bring together (besides each pack's own partner). */
const ROMANCE_ARC_PARTNERS: Map<string, Set<string>> = (() => {
  const m = new Map<string, Set<string>>();
  for (const arc of [...PAIR_ARCS_A, ...PAIR_ARCS_B]) {
    if (!/"romance":"(spark|deepen)"/.test(JSON.stringify(arc))) continue;
    if (!m.has(arc.a)) m.set(arc.a, new Set());
    if (!m.has(arc.b)) m.set(arc.b, new Set());
    m.get(arc.a)!.add(arc.b);
    m.get(arc.b)!.add(arc.a);
  }
  return m;
})();

/** NaN/Infinity can't be saved safely: top-level ones fall back to defaults, nested ones become 0. */
function scrubNonFinite(parsed: Partial<GameState>): Partial<GameState> {
  const fix = (v: unknown): unknown => {
    if (typeof v === "number") return Number.isFinite(v) ? v : 0;
    if (Array.isArray(v)) return v.map(fix);
    if (v && typeof v === "object") {
      const o: Record<string, unknown> = {};
      for (const [k, x] of Object.entries(v)) o[k] = fix(x);
      return o;
    }
    return v;
  };
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(parsed ?? {})) {
    if (typeof v === "number" && !Number.isFinite(v)) continue;
    out[k] = fix(v);
  }
  return out as Partial<GameState>;
}

/** A JSON object (not an array or null): the shape of the save's keyed records. */
function isPlainRecord<T>(v: T): v is T & Record<string, never> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function normalizeState(input: Partial<GameState>): GameState {
  const parsed = scrubNonFinite(input);
  // The story's name variables read the save's name, before any text is copied (Session 7).
  setPlayerName(parsed.protagonist?.name ?? DEFAULT_PLAYER_NAME);
  let next = normalizeStateCore(parsed);
  // Phase 8: saves from before Deeper Cultivation: Qi → layer, meridian ranks → acupoints.
  if (!parsed.cultivation || typeof parsed.cultivation !== "object") {
    const m = migrateToCultivation({
      realmIndex: next.realmIndex,
      qi: typeof parsed.qi === "number" ? parsed.qi : 0,
      meridianLevel: typeof parsed.meridianLevel === "number" ? parsed.meridianLevel : 0,
    });
    next = {
      ...next,
      qi: m.qi,
      meridianLevel: 0,
      stones: next.stones + m.refundStones,
      cultivation: { ...m.cultivation, layerSeen: next.realmIndex * 10 + layerOfQi(next.realmIndex, m.qi) },
    };
  } else {
    // Dec 2026 recalibration: a save from before it keeps the same fraction of its realm.
    const r = next.realmIndex;
    const was = CULTIVATION_TUNING.realmQiNov2026[r];
    const qi = (parsed.realmQiRev ?? 0) < 1 && was > 0 ? (next.qi / was) * CULTIVATION_TUNING.realmQi[r] : next.qi;
    next = {
      ...next,
      meridianLevel: 0,
      qi: Math.max(0, Math.min(REALMS[r]?.maxQi ?? 0, qi)),
      cultivation: normalizeCultivation(parsed.cultivation),
    };
  }
  next = { ...next, realmQiRev: 1 };
  // Phase 7: saves from before Life Skills get their skills migrated once.
  if (!parsed.lifeSkills || typeof parsed.lifeSkills !== "object") {
    next = migrateLegacySkills(next, parsed);
  }
  next = validateActiveTask(next);
  next = openMandates(next);
  // Phase 9: a hunt pointing at a creature that no longer exists is dropped.
  if (next.activeTask?.kind === "hunt" && !findMonster(next.activeTask.monsterId)) next = { ...next, activeTask: null };
  // A gathering spot that was reworked away: the idle job ends instead of sitting on a place that no longer exists.
  if (next.activeTask?.kind === "gather" && !GATHERING_NODES.some((n) => n.id === (next.activeTask as { nodeId: string }).nodeId)) next = { ...next, activeTask: null };
  // Combat skills on older saves.
  next = {
    ...next,
    skillXp: {
      ...next.skillXp,
      blade: next.skillXp.blade ?? 0,
      flyingsword: next.skillXp.flyingsword ?? 0,
      spellcraft: next.skillXp.spellcraft ?? 0,
      ironbody: next.skillXp.ironbody ?? 0,
      // Might and Vitality (the stances, Dec 2026) start where an older save's fighting stood: Might at your best
      // style, Vitality at your Iron Body, so nobody hits softer or holds less health than before.
      might:
        typeof parsed.skillXp?.might === "number"
          ? parsed.skillXp.might
          : Math.max(next.skillXp.blade ?? 0, next.skillXp.flyingsword ?? 0, next.skillXp.spellcraft ?? 0),
      vitality: typeof parsed.skillXp?.vitality === "number" ? parsed.skillXp.vitality : next.skillXp.ironbody ?? 0,
      // Farming (planting) on older saves: past harvests count.
      farming:
        typeof parsed.skillXp?.farming === "number"
          ? parsed.skillXp.farming
          : Math.max(next.skillXp.farming ?? 0, legacyFarmingXp(next.counters?.harvested ?? 0)),
    },
    selectedSeed: isCropKey(next.selectedSeed) ? next.selectedSeed : "grass",
  };
  // An older save's overseer who also worked beside you keeps the post and leaves your side (skills/state.ts). Say so
  // once: the craft's bonus dropped with no word (second quality check, Dec 2026).
  const sidesBefore = parsed.lifeSkills?.work;
  const sidesNow = next.lifeSkills.work;
  const kept = new Set([sidesNow?.mate, ...Object.values(sidesNow?.mates ?? {})]);
  const leftSide = [...new Set([sidesBefore?.mate, ...Object.values(sidesBefore?.mates ?? {})])]
    .filter((id): id is string => typeof id === "string" && !kept.has(id))
    .map((id) => next.companions.find((c) => c.id === id)?.name)
    .filter((n): n is string => Boolean(n));
  if (leftSide.length) {
    const who = leftSide.length > 1 ? `${leftSide.slice(0, -1).join(", ")} and ${leftSide[leftSide.length - 1]}` : leftSide[0];
    const line = `Day ${next.day}: ${who} ${leftSide.length > 1 ? "keep their overseer posts and no longer work" : "keeps the overseer post and no longer works"} beside you. Choose another for those crafts.`;
    next = { ...next, log: [line, ...next.log].slice(0, 30) };
  }
  // The item lore's tally (game/itemTally.ts): an older save starts from what it holds.
  return seedItemTally(next);
}

function normalizeStateCore(parsed: Partial<GameState>): GameState {
  const base = defaultState();
  const baseCompanions = createInitialCompanions();
  const parsedCompMap = new Map(
    Array.isArray(parsed.companions) ? parsed.companions.map((c) => [c.id, c]) : []
  );
  const maidenQuests = { ...(parsed.maidenQuests ?? {}) };

  const baseGenderMap = new Map(baseCompanions.map((c) => [c.id, c.gender]));

  const mergedCompanions = baseCompanions.map((def) => {
    const saved = parsedCompMap.get(def.id);
    const questCompleted = (maidenQuests[def.id] ?? 0) >= 3;
    if (!saved) {
      return questCompleted ? { ...def, recruited: true, staysInDomain: false } : def;
    }
    // The story bible decides who is with whom. Keep the save's romance only if it's that pair or
    // one a pair arc can create; null means a pair arc broke it up (stays broken).
    const savedInter = saved.interRomance;
    let candidateInter =
      savedInter === null
        ? undefined
        : savedInter === undefined
        ? def.interRomance
        : savedInter.partnerId === def.interRomance?.partnerId || ROMANCE_ARC_PARTNERS.get(def.id)?.has(savedInter.partnerId)
        ? savedInter
        : def.interRomance;
    // Ming Yue and Liu Qing are an open couple (old saves had her as a secret crush).
    if (def.id === "mingyue" && candidateInter?.partnerId === "liuqing" && candidateInter.status === "secret_crush") {
      candidateInter = { ...candidateInter, status: "courting", note: def.interRomance?.note ?? candidateInter.note };
    }
    // Enforce: male companions never romance anyone; female companions never romance males
    const cleanInterRomance =
      def.gender === "female" &&
      candidateInter &&
      baseGenderMap.get(candidateInter.partnerId) === "female"
        ? candidateInter
        : savedInter !== null &&
          def.gender === "female" &&
          def.interRomance &&
          baseGenderMap.get(def.interRomance.partnerId) === "female"
        ? def.interRomance
        : undefined;

    const merged: Companion = {
      ...def,
      ...saved,
      gender: def.gender,
      staysInDomain: questCompleted ? false : def.staysInDomain,
      recruited: questCompleted ? true : Boolean(saved.recruited ?? def.recruited),
      domainBenefitLabel: def.domainBenefitLabel,
      homeRealmId: def.homeRealmId,
      recruitCostStones: def.recruitCostStones,
      recruitHint: def.recruitHint,
      bio: def.bio,
      backstory: def.backstory,
      recruitSteps: def.recruitSteps,
      personalityTags: def.personalityTags,
      favoriteThings: def.favoriteThings,
      petPeeves: def.petPeeves,
      spicyQuirk: def.spicyQuirk,
      likes: def.likes,
      dislikes: def.dislikes,
      interRomance: cleanInterRomance,
      portraitUrl: def.portraitUrl,
    };
    merged.romanceStage = computeRomanceStage(merged);
    return merged;
  });

  const rawChat: Record<string, ChatMessage[]> = {
    ...base.chatHistory,
    ...(parsed.chatHistory ?? {}),
  };
  const mergedChat: Record<string, ChatMessage[]> = {};
  for (const [cid, list] of Object.entries(rawChat)) {
    mergedChat[cid] = Array.isArray(list) ? trimChatHistory(list) : [];
  }
  // Retired fields of older saves (the guided tutorial and its starter path, Dec 2026) are dropped.
  const { tutorial: _tutorial, tourDismissed: _tourDismissed, ...kept } = parsed as Partial<GameState> & {
    tutorial?: unknown;
    tourDismissed?: unknown;
  };

  return {
    ...base,
    ...kept,
    realmIndex: Math.min(REALMS.length - 1, Math.max(0, parsed.realmIndex ?? 0)),
    insightPoints: typeof parsed.insightPoints === "number" ? parsed.insightPoints : base.insightPoints,
    boughtInsight: typeof parsed.boughtInsight === "number" ? parsed.boughtInsight : 0,
    skills: { ...(parsed.skills ?? {}) },
    maidenQuests,
    companionQuests: { ...(parsed.companionQuests ?? {}) },
    recruitProgress: { ...(parsed.recruitProgress ?? {}) },
    // A save from before the story-led chapters (no storyVersion) is mapped to the same scene in today's order.
    ...(() => {
      const ch = typeof parsed.storyChapterIndex === "number" ? parsed.storyChapterIndex : 0;
      const bi = typeof parsed.storyBeatIndex === "number" ? parsed.storyBeatIndex : 0;
      if (parsed.storyVersion === STORY_VERSION) return { storyChapterIndex: ch, storyBeatIndex: bi, storyVersion: STORY_VERSION };
      const order = parsed.storyVersion === 2 ? BEAT_ORDER_V2 : LEGACY_BEAT_ORDER;
      const place = migrateStoryPlace(ch, bi, order);
      const now = { storyLed: parsed.storyLed, storyChapterIndex: place.chapterIndex, storyBeatIndex: place.beatIndex };
      // A story-led save keeps what it already had open where a scene moved further on.
      const kept = parsed.storyLed ? keptFeatures(ch, bi, order, now) : [];
      return {
        storyChapterIndex: place.chapterIndex,
        storyBeatIndex: place.beatIndex,
        storyVersion: STORY_VERSION,
        ...(kept.length ? { storyKept: [...new Set([...(parsed.storyKept ?? []), ...kept])] } : {}),
      };
    })(),
    // At most two waiting rumours (the newest); the others come back later as usual.
    pendingDispatches: Array.isArray(parsed.pendingDispatches) ? parsed.pendingDispatches.slice(-2) : [],
    seenDispatchIds: Array.isArray(parsed.seenDispatchIds)
      ? parsed.seenDispatchIds
      : [],
    autoStoryPopups:
      typeof parsed.autoStoryPopups === "boolean" ? parsed.autoStoryPopups : false,
    counters: {
      meditates: parsed.counters?.meditates ?? 0,
      forged: parsed.counters?.forged ?? (Array.isArray(parsed.inventoryGear) ? parsed.inventoryGear.length : 0),
      scribed: parsed.counters?.scribed ?? 0,
      brewed: parsed.counters?.brewed ?? 0,
      harvested: parsed.counters?.harvested ?? 0,
      chats: parsed.counters?.chats ?? 0,
      groves: parsed.counters?.groves ?? 0,
      gatherings:
        parsed.counters?.gatherings ?? (Array.isArray(parsed.storyFlags) && parsed.storyFlags.includes("secret_pavilion_pact") ? 1 : 0),
      failedCrafts: parsed.counters?.failedCrafts ?? 0,
    },
    sectStyle: parsed.sectStyle ?? "inkwash",
    buildings: { ...base.buildings, ...(parsed.buildings ?? {}) },
    seeds: { ...base.seeds, ...(parsed.seeds ?? {}) },
    herbs: { ...base.herbs, ...(parsed.herbs ?? {}) },
    pills: { ...base.pills, ...(parsed.pills ?? {}) },
    // Materials the game no longer has (a gathering spot reworked away) are dropped, so no bag row points at nothing.
    resources: Object.fromEntries(
      Object.entries({ ...base.resources, ...(parsed.resources ?? {}) }).filter(([k]) => k in RESOURCES)
    ) as GameState["resources"],
    scrolls: { ...base.scrolls, ...(parsed.scrolls ?? {}) },
    skillXp: { ...base.skillXp, ...(parsed.skillXp ?? {}) },
    activeTask: parsed.activeTask ?? null,
    inventoryGear: Array.isArray(parsed.inventoryGear)
      ? parsed.inventoryGear.map((g) => {
          // Rarity is case-sensitive everywhere ("Common", "Spirit"…); repair odd casing.
          const r = String(g.rarity ?? "Common");
          const fixed = (["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"] as const).find((x) => x.toLowerCase() === r.toLowerCase());
          // Names took curly apostrophes (Dec 2026: “Ink-Thief's Fang” beside “Hua Qian’s Blade”); older pieces follow.
          const curl = <T,>(n: T): T =>
            typeof n === "string" && n.includes("'") ? n.replace(/Wan'er/g, "\u0000").replace(/(?<=[A-Za-z])'(?=[A-Za-z])/g, "’").replace(/\u0000/g, "Wan'er") as T : n;
          const name = curl(g.name);
          const baseName = curl(g.baseName);
          const out = fixed && fixed !== g.rarity ? { ...g, rarity: fixed } : g;
          return name !== g.name || baseName !== g.baseName ? { ...out, name, ...(g.baseName !== undefined ? { baseName } : {}) } : out;
        })
      : [],
    protagonistGear: { ...(parsed.protagonistGear ?? {}) },
    companionGear: { ...(parsed.companionGear ?? {}) },
    stewards: { ...(parsed.stewards ?? {}) },
    discoveredIds: Array.isArray(parsed.discoveredIds) ? parsed.discoveredIds : [],
    samsaraCount: typeof parsed.samsaraCount === "number" ? parsed.samsaraCount : 0,
    daoMarks: typeof parsed.daoMarks === "number" ? parsed.daoMarks : 0,
    fame: { ...base.fame, ...(parsed.fame ?? {}) },
    realmStatus: { ...(parsed.realmStatus ?? {}) },
    domainBenefitCooldowns: { ...(parsed.domainBenefitCooldowns ?? {}) },
    protagonist: {
      ...base.protagonist,
      ...(parsed.protagonist ?? {}),
      poseId: isStanceId(parsed.protagonist?.poseId) ? parsed.protagonist.poseId : "sovereign",
      unlockedCostumes: Array.isArray(parsed.protagonist?.unlockedCostumes)
        ? parsed.protagonist.unlockedCostumes
        : base.protagonist.unlockedCostumes,
    },
    plots:
      Array.isArray(parsed.plots) && parsed.plots.length === 9
        ? parsed.plots.map(normalizePlot)
        : base.plots,
    log: Array.isArray(parsed.log) && parsed.log.length > 0 ? parsed.log : base.log,
    companions: mergedCompanions,
    partyIds: Array.isArray(parsed.partyIds)
      ? parsed.partyIds.slice(0, 4)
      : base.partyIds,
    activeMissions: Array.isArray(parsed.activeMissions) ? parsed.activeMissions : [],
    conqueredRealms: Array.isArray(parsed.conqueredRealms) ? parsed.conqueredRealms : [],
    destroyedRealms: Array.isArray(parsed.destroyedRealms) ? parsed.destroyedRealms : [],
    recruitedRulers: Array.isArray(parsed.recruitedRulers) ? parsed.recruitedRulers : [],
    dailyQuests:
      Array.isArray(parsed.dailyQuests) && parsed.dailyQuests.length > 0
        ? parsed.dailyQuests
        : base.dailyQuests,
    unlockedTechniques:
      Array.isArray(parsed.unlockedTechniques) && parsed.unlockedTechniques.length > 0
        ? parsed.unlockedTechniques
        : base.unlockedTechniques,
    chatHistory: mergedChat,
    gathering: parsed.gathering ?? null,
    // Drop repeated courtyard scenes left over from older versions (same scene, same pair).
    // Drop repeated courtyard scenes left over from older versions, and keep only the newest
    // unanswered one (nothing stacks up while you're away).
    livingEvents: Array.isArray(parsed.livingEvents)
      ? parsed.livingEvents
          .filter((e, i, all) => all.findIndex((x) => x.title === e.title && x.summary === e.summary) === i)
          .reduce<typeof parsed.livingEvents>((kept, e) => {
            if (e.resolved) return [...kept, e];
            // Newest first: keep up to 3 waiting scenes, never two with the same companion.
            const waiting = kept.filter((x) => !x.resolved);
            const busy = new Set(waiting.flatMap((x) => [x.actorId, x.targetId]));
            return waiting.length < 3 && !busy.has(e.actorId) && !busy.has(e.targetId) ? [...kept, e] : kept;
          }, [])
      : [],
    storyFlags: withMilestoneFlags(Array.isArray(parsed.storyFlags) ? parsed.storyFlags : [], mergedCompanions),
    // Saves from before the gallery filled up: count the portraits of everyone who has joined as seen.
    seenArt: Array.isArray(parsed.seenArt)
      ? parsed.seenArt.filter((x): x is string => typeof x === "string")
      : mergedCompanions.filter((c) => c.recruited).map((c) => c.portraitUrl),
    aiFreshProse: Boolean(parsed.aiFreshProse ?? false),
    // Her book (game/companionBook.ts): plain records, dropped if malformed.
    bookLog: isPlainRecord(parsed.bookLog) ? parsed.bookLog : undefined,
    bookNotes: isPlainRecord(parsed.bookNotes) ? parsed.bookNotes : undefined,
    talkReplies: isPlainRecord(parsed.talkReplies) ? parsed.talkReplies : undefined,
    bookJournal: isPlainRecord(parsed.bookJournal) ? parsed.bookJournal : undefined,
    gatheringAiProse: parsed.gatheringAiProse !== undefined ? Boolean(parsed.gatheringAiProse) : true,
    techniqueMastery: sanitizeNumberRecord(parsed.techniqueMastery),
    companionChatMode: parsed.companionChatMode === "ai" ? "ai" : "scripted",
    companionArtRotation: sanitizeNumberRecord(parsed.companionArtRotation),
    spiritWalkSteps: typeof parsed.spiritWalkSteps === "number" ? parsed.spiritWalkSteps : 0,
    activeWalkEvent: parsed.activeWalkEvent ?? null,
    jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
    lifeSkills: normalizeSkillsState(parsed.lifeSkills),
    injuryUntil: typeof parsed.injuryUntil === "number" ? parsed.injuryUntil : 0,
    aiChatStatQuota: sanitizeChatQuota(parsed.aiChatStatQuota),
    favoriteCompanionId:
      typeof parsed.favoriteCompanionId === "string" &&
      mergedCompanions.some(
        (c) => c.id === parsed.favoriteCompanionId && c.recruited && c.gender === "female"
      )
        ? parsed.favoriteCompanionId
        : null,
    unreadCompanionIds: Array.isArray(parsed.unreadCompanionIds)
      ? parsed.unreadCompanionIds.filter(
          (id): id is string => typeof id === "string" && baseGenderMap.has(id)
        )
      : [],
    lastReachOutAt: typeof parsed.lastReachOutAt === "number" ? parsed.lastReachOutAt : 0,
    lastPulseAt: typeof parsed.lastPulseAt === "number" ? parsed.lastPulseAt : 0,
    currentLocationId:
      typeof parsed.currentLocationId === "string" && parsed.currentLocationId
        ? parsed.currentLocationId
        : "sect",
    activeTravel:
      parsed.activeTravel &&
      typeof parsed.activeTravel === "object" &&
      typeof parsed.activeTravel.targetId === "string" &&
      typeof parsed.activeTravel.endsAt === "number"
        ? parsed.activeTravel
        : null,
    unlockedRecipes: Array.isArray(parsed.unlockedRecipes) ? parsed.unlockedRecipes : [],
    completedSideQuests: Array.isArray(parsed.completedSideQuests)
      ? parsed.completedSideQuests
      : [],
    activeCampaign:
      parsed.activeCampaign &&
      typeof parsed.activeCampaign === "object" &&
      typeof parsed.activeCampaign.realmId === "string"
        ? parsed.activeCampaign
        : null,
    realmOutposts:
      parsed.realmOutposts && typeof parsed.realmOutposts === "object" && !Array.isArray(parsed.realmOutposts)
        ? parsed.realmOutposts
        : {},
    buildingMasters:
      parsed.buildingMasters &&
      typeof parsed.buildingMasters === "object" &&
      !Array.isArray(parsed.buildingMasters)
        ? parsed.buildingMasters
        : {},
    activeHallPetition:
      parsed.activeHallPetition &&
      typeof parsed.activeHallPetition === "object" &&
      typeof parsed.activeHallPetition.companionId === "string"
        ? parsed.activeHallPetition
        : null,
    lastTickAt: typeof parsed.lastTickAt === "number" ? parsed.lastTickAt : Date.now(),
    gateArrivals: sanitizeNumberRecord(parsed.gateArrivals),
    domainCourts: parsed.domainCourts && typeof parsed.domainCourts === "object" ? parsed.domainCourts : {},
    sceneLog: parsed.sceneLog && typeof parsed.sceneLog === "object" ? parsed.sceneLog : {},
    pairArcs: parsed.pairArcs && typeof parsed.pairArcs === "object" ? parsed.pairArcs : {},
    pastLives: Array.isArray(parsed.pastLives) ? parsed.pastLives : [],
    patronage: parsed.patronage && typeof parsed.patronage === "object" ? parsed.patronage : {},
    ventures: parsed.ventures && typeof parsed.ventures === "object" ? parsed.ventures : {},
    throne: normalizeThrone(parsed.throne),
    seenDiscoveries: Array.isArray(parsed.seenDiscoveries) ? parsed.seenDiscoveries : [],
    recentEventIds: Array.isArray(parsed.recentEventIds) ? parsed.recentEventIds : [],
    socialDay: parsed.socialDay && typeof parsed.socialDay === "object" ? parsed.socialDay : undefined,
    living: parsed.living && typeof parsed.living === "object" ? parsed.living : {},
    lastDiscoveryAt: typeof parsed.lastDiscoveryAt === "number" ? parsed.lastDiscoveryAt : 0,
    martial: parsed.martial && typeof parsed.martial === "object" ? { ...defaultMartial(), ...parsed.martial } : defaultMartial(),
  };
}

const BACKUP_KEY = `${SAVE_STORAGE_KEY}_backup`;
const BACKUP_EVERY_MS = 5 * 60 * 1000;
let lastBackupAt = 0;
/** A second, slower copy (about a day old), so one bad session can't overwrite every copy. */
const DAILY_KEY = `${SAVE_STORAGE_KEY}_daily`;
const DAILY_EVERY_MS = 24 * 60 * 60 * 1000;
/** When the player last downloaded or copied a backup (kept outside the save itself). */
const EXPORT_KEY = `${SAVE_STORAGE_KEY}_exportedAt`;

export function markSaveExported(now = Date.now()): void {
  try {
    localStorage.setItem(EXPORT_KEY, String(now));
  } catch {
    // ignore
  }
}

/** Last time a backup left the device (0 = never). */
export function lastSaveExport(): number {
  try {
    return Number(localStorage.getItem(EXPORT_KEY)) || 0;
  } catch {
    return 0;
  }
}

/** `ms_<id>_<n>`: set when her n-th milestone is reached, so side scenes can follow the bond story. */
export const milestoneFlag = (companionId: string, n: number) => `ms_${companionId}_${n}`;

/** Older saves: derive the milestone flags from the milestones already completed (Session 6). */
export function withMilestoneFlags(flags: string[], companions: Companion[]): string[] {
  const have = new Set(flags);
  const add: string[] = [];
  for (const c of companions)
    for (let n = 1; n <= (c.completedMilestones?.length ?? 0); n++) {
      const f = milestoneFlag(c.id, n);
      if (!have.has(f)) add.push(f);
    }
  return add.length ? [...flags, ...add] : flags;
}

/** Re-copy the companion texts that carry the Sovereign's name, after a rename (Session 7). */
export function withFreshCompanionText(companions: Companion[]): Companion[] {
  const fresh = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
  return companions.map((c) => {
    const f = fresh.get(c.id);
    return f ? { ...c, bio: f.bio, backstory: f.backstory, recruitSteps: f.recruitSteps } : c;
  });
}

/** Start over: remove the save and every automatic copy of it (the 5-minute backup and the day-old one), so an old
 *  game can't come back through the fallback in loadState. Settings, theme and the Gemini key are not in the save. */
export function clearSavedGame(): void {
  for (const key of [SAVE_STORAGE_KEY, BACKUP_KEY, DAILY_KEY, `${DAILY_KEY}_at`]) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }
  lastBackupAt = 0;
}

export function loadState(): GameState {
  // Try the main save first, then the automatic backup copy (e.g. if the main save got corrupted).
  for (const key of [SAVE_STORAGE_KEY, BACKUP_KEY, DAILY_KEY]) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        return normalizeState(JSON.parse(raw));
      }
    } catch {
      // try the next copy
    }
  }
  return newGameState();
}

/** A brand-new game (no save, or the save reset): story-led from its first second, so the creator stands over the
 *  opening shell (not all six tabs, which vanished on “Begin Story”) and the first mandates are ones the tale has
 *  opened (a new game dealt “Converse with your companions” with nobody met; second quality check, Dec 2026).
 *  A rebirth starts from `defaultState()` and is never story-led. */
export function newGameState(): GameState {
  const fresh: GameState = { ...defaultState(), storyLed: true };
  return { ...fresh, dailyQuests: createDailyQuests(fresh.day, fresh) };
}

export function saveState(state: GameState): void {
  try {
    const raw = JSON.stringify(state);
    localStorage.setItem(SAVE_STORAGE_KEY, raw);
    const now = Date.now();
    if (now - lastBackupAt > BACKUP_EVERY_MS) {
      lastBackupAt = now;
      localStorage.setItem(BACKUP_KEY, raw);
      const daily = JSON.parse(localStorage.getItem(`${DAILY_KEY}_at`) ?? "0") as number;
      if (now - daily > DAILY_EVERY_MS) {
        localStorage.setItem(DAILY_KEY, raw);
        localStorage.setItem(`${DAILY_KEY}_at`, String(now));
      }
    }
  } catch {
    // Ignore quota limits
  }
}

/** Asks the browser not to evict this game's storage when the phone is low on space. */
export function requestPersistentStorage(): void {
  try {
    navigator.storage?.persist?.().catch(() => undefined);
  } catch {
    // unsupported
  }
}

export function getAlignment(righteous: number, demon: number): AlignmentInfo {
  const diff = righteous - demon;
  const total = righteous + demon;
  if (total < 10) return { label: "Uncharted Novice", type: "neutral" };
  if (righteous >= 25 && demon >= 25) {
    return { label: "Fated Villain (Noble Mask, Demon Heart)", type: "villain" };
  }
  if (diff >= 15) return { label: "Peerless Immortal Path", type: "right" };
  if (diff <= -15) return { label: "Heavenly Demon Inheritor", type: "demon" };
  return { label: "Pragmatic Rogue Cultivator", type: "neutral" };
}

export function getPublicFameTitle(state: GameState): string {
  const { renown, dread, influence } = state.fame;
  const align = getAlignment(state.righteous, state.demon);
  if (state.realmIndex >= 6 && align.type === "villain") {
    return "Beloved Saint · Hidden Demon Sovereign";
  }
  if (state.realmIndex >= 6 && align.type === "demon") {
    return "Supreme Heavenly Demon Lord";
  }
  if (state.realmIndex >= 6 && align.type === "right") {
    return "Grand Immortal Patriarch";
  }
  if (renown >= 120 && dread >= 100) return "Velvet Tyrant of the Nine Provinces";
  if (influence >= 90) return "Shadow Arbiter of the High Courts";
  if (dread >= 80) return "Dreaded Blood-Moon Prodigy";
  if (renown >= 80) return "Virtuous Pillar of the Righteous Sect";
  if (renown + dread >= 30) return "Rising Sect Star";
  return "Nameless Master of the Cloudpeak Ruins";
}

/**
 * The economy rates for a state, computed once per state object and reused for half a second (a phone profile,
 * Dec 2026: the screen asked for them dozens of times a tick, each call building fresh objects, and the garbage
 * collector's pauses made scrolling stutter). States are never changed in place, so a state's rates stay true; the
 * half second covers the one clock read inside (an injury wearing off).
 */
const RATES_CACHE = new WeakMap<GameState, { at: number; rates: ReturnType<typeof computeEconomyRates> }>();
export function calculateEconomyRates(state: GameState): ReturnType<typeof computeEconomyRates> {
  const now = Date.now();
  const hit = RATES_CACHE.get(state);
  if (hit && now - hit.at < 500) return hit.rates;
  const rates = computeEconomyRates(state);
  RATES_CACHE.set(state, { at: now, rates });
  return rates;
}

function computeEconomyRates(state: GameState) {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const tech =
    TECHNIQUES.find((t) => t.id === state.activeTechniqueId) ?? TECHNIQUES[0];
  const spiritVeinLvl = state.buildings.spirit_vein ?? 0;
  const scriptureLvl = state.buildings.scripture_tower ?? 0;
  const martialLvl = state.buildings.martial_arena ?? 0;
  const jadePavilionLvl = state.buildings.jade_pavilion ?? 0;
  const herbTerraceLvl = state.buildings.herb_terrace ?? 0;

  const highAffectionCount = state.companions.filter((c) => c.affection >= 40).length;
  const skillBonuses = computeSkillBonuses(state.skills ?? {}, highAffectionCount);
  // Bond Ladder perks that scale the economy (Spirit Stone income, Renown).
  const bondEco = bondEconomy(state);
  skillBonuses.stonesMult *= bondEco.stonesMult;
  skillBonuses.fameMult *= bondEco.fameMult;
  const hallMasterBonuses = computeAllHallMasterBonuses(state);

  // Passive Domain Sovereign bonuses for Allied or Dominated realms
  const activeDomains = REALM_TARGETS.filter((t) => {
    const st =
      state.realmStatus?.[t.id] ??
      (state.destroyedRealms?.includes(t.id)
        ? "destroyed"
        : state.recruitedRulers?.includes(t.id)
        ? "dominated"
        : state.conqueredRealms?.includes(t.id)
        ? "allied"
        : undefined);
    return st === "allied" || st === "dominated";
  });

  const domainScale = skillBonuses.domainBonusMult;
  const domainBonuses = {
    activeCount: activeDomains.length,
    qiMult: 1 + activeDomains.length * 0.08 * domainScale,
    powerBonus: Math.round(activeDomains.length * 55 * domainScale),
    breakBonus: Math.round(activeDomains.length * 2 * domainScale),
    growBonus: activeDomains.length * 0.03 * domainScale,
  };

  const totalAffection = state.companions.reduce((acc, c) => acc + c.affection, 0);
  const harmonyBonus =
    // The Inner Pavilion's aura adds to the Taiyi method instead of being replaced by it (review: for Taiyi
    // users, every Pavilion level did nothing).
    1 + jadePavilionLvl * 0.08 + totalAffection * (tech.courtQi ?? 0);

  const formalRankCounts = state.companions.reduce(
    (acc, c) => {
      if (c.formalRank === "Dao Partner") acc.partner += 1;
      else if (c.formalRank === "Imperial Concubine") acc.concubine += 1;
      else if (c.formalRank === "Corrupted Devotee") acc.devotee += 1;
      else if (c.formalRank === "Sworn Brother" || c.formalRank === "Blood Marshal") {
        acc.marshal += 1;
      }
      return acc;
    },
    { partner: 0, concubine: 0, devotee: 0, marshal: 0 }
  );
  const formalQiMult =
    1 +
    formalRankCounts.partner * 0.06 +
    formalRankCounts.concubine * 0.05 +
    formalRankCounts.devotee * 0.04;
  const formalPowerBonus =
    formalRankCounts.partner * 60 +
    formalRankCounts.concubine * 35 +
    formalRankCounts.devotee * 85 +
    formalRankCounts.marshal * 110;
  const formalStonesPerSec = formalRankCounts.concubine * 0.6;

  // Phase 8: meridian ranks became acupoints (see collectCultivationBonuses below).
  const veinMult = 1 + spiritVeinLvl * 0.15;

  const origin =
    ORIGINS.find((o) => o.id === state.protagonist?.originId) ?? ORIGINS[0];
  // The outfit worn (shown everywhere) and the blessing that applies (a Wardrobe look keeps the last one).
  const costume =
    COSTUMES.find((c) => c.id === state.protagonist?.equippedCostumeId) ??
    COSTUMES[0];
  const blessing = blessingCostume(state);

  const protoGearBonus = computeProtagonistGearBonuses(
    state.protagonistGear ?? {},
    state.inventoryGear ?? []
  );
  const compendiumBonus = getCompendiumMilestones(compendiumCount(state.discoveredIds ?? []));
  // Dao Marks, with diminishing returns past the first few (game/daoMarks.ts).
  const marks = marksBonuses(state.daoMarks ?? 0);
  // Pages of the Unwritten (the capstone of the last realm) stack on the Marks.
  const pages = inscriptionBonus(state.cultivation?.inscriptions);
  // A great name (Renown and Dread standings, data/fameRanks.ts) rides along with the Marks.
  const fameB = fameBonuses(state.fame);
  // The household: a Principal Consort and her consorts (game/household.ts).
  const homeB = householdBonuses(state);
  // Dreams come true (game/dreams.ts): each leaves a lasting gift.
  const dreamB = dreamBonuses(state);
  // Roads walked end to end (game/walkMastery.ts).
  const roadB = roadBonuses(state);
  const samsaraQiMult = marks.qiMult * pages.qiMult * fameB.qiMult * homeB.qiMult * dreamB.qiMult * roadB.qiMult;
  const samsaraPowerMult = marks.powerMult * pages.powerMult * fameB.powerMult;
  const samsaraGatherBonus = marks.gather + dreamB.gather;

  const partyCompanions = state.companions.filter((c) =>
    state.partyIds.includes(c.id)
  );
  const partyGearAggregate = partyCompanions.reduce(
    (acc, c) => {
      const g = computeCompanionGearStats(
        c,
        state.companionGear ?? {},
        state.inventoryGear ?? []
      );
      return {
        power: acc.power + g.power,
        qiPerSecBonus: acc.qiPerSecBonus + g.qiPerSecBonus,
        spoilsPct: acc.spoilsPct + g.spoilsPct,
      };
    },
    { power: 0, qiPerSecBonus: 0, spoilsPct: 0 }
  );

  const favoriteCompanion = state.favoriteCompanionId
    ? state.companions.find(
        (c) => c.id === state.favoriteCompanionId && c.recruited && c.gender === "female"
      ) ?? null
    : null;
  const favoriteQiMult = favoriteCompanion ? 1.16 : 1;
  const favoritePowerBonus = favoriteCompanion ? 85 : 0;
  const favoriteStonesPerSec = favoriteCompanion ? 0.8 : 0;

  // Phase 7: life-skill bonuses (buffs, blessings, meditation spot, pets, seals, Inner Arts levels).
  const lifeBonuses = collectLifeBonuses(state);

  const masteryLevel = getTechniqueMasteryLevel(state.techniqueMastery?.[tech.id] ?? 0);
  const masteryQiBonus = getTechniqueMasteryQiBonus(masteryLevel);
  // Phase 8: layer, acupoints, roots, spot density, core grade, seclusion…
  const cultivation = collectCultivationBonuses(
    state,
    { element: tech.element, path: tech.path, masteryLevel },
    getAlignment(state.righteous, state.demon).type,
    realm.maxQi
  );
  const qiPerSecRaw =
    (realm.passiveQi *
      tech.qiPerSecMult *
      (1 + masteryQiBonus) *
      veinMult *
      cultivation.qiMult *
      harmonyBonus *
      origin.qiMult *
      blessing.qiMult *
      skillBonuses.passiveQiMult *
      domainBonuses.qiMult *
      formalQiMult *
      favoriteQiMult *
      hallMasterBonuses.qiMult *
      compendiumBonus.qiMult *
      samsaraQiMult *
      (1 + lifeBonuses.qiMult)) +
    protoGearBonus.qiPerSecBonus +
    partyGearAggregate.qiPerSecBonus;
  const injuryMult = (state.injuryUntil ?? 0) > Date.now() ? ACTION_TUNING.injuryQiMult : 1;
  const qiPerSec = qiPerSecRaw * injuryMult * cultivation.seclusionMult;

  const tapQiWritten =
    (realm.baseGain *
      tech.tapMult *
      (1 + scriptureLvl * 0.1) *
      cultivation.tapMult *
      blessing.tapMult *
      skillBonuses.tapQiMult +
      protoGearBonus.tapQiBonus) *
    samsaraQiMult *
    (1 + lifeBonuses.tapQiMult) *
    injuryMult;
  // Most of what a late court gives lifts idle Qi alone, until a meditation was worth a hundredth of a second of it
  // (owner's save, Dec 2026). It never falls below a share of a second of idle Qi, raised by what speeds meditation.
  const tapQiFloor =
    qiPerSecRaw *
    injuryMult *
    CULTIVATION_TUNING.meditateIdleSec *
    cultivation.meditation *
    blessing.tapMult *
    skillBonuses.tapQiMult *
    (1 + lifeBonuses.tapQiMult);
  const tapQi = Math.round(Math.max(tapQiWritten, tapQiFloor));

  const realmTributePerSec = REALM_TARGETS.reduce(
    (sum, t) =>
      state.recruitedRulers?.includes(t.id) ? sum + t.tributePerSec : sum,
    0
  );

  const stonesPerSec =
    (spiritVeinLvl * 0.45 +
      realmTributePerSec +
      domainRuleStonesPerSec(state) +
      formalStonesPerSec +
      favoriteStonesPerSec +
      hallMasterBonuses.stonesPerSec) *
    skillBonuses.stonesMult *
    fameBonuses(state.fame).stonesMult *
    // The Grand Chancellor's tribute (game/throneBonus.ts).
    throneTributeMult(state);

  const rawCompanionPower = partyCompanions.reduce((sum, c) => {
    const cGear = computeCompanionGearStats(
      c,
      state.companionGear ?? {},
      state.inventoryGear ?? []
    );
    const hasEquippedGear =
      Boolean(state.companionGear?.[c.id]?.weapon) ||
      Boolean(state.companionGear?.[c.id]?.armor) ||
      Boolean(state.companionGear?.[c.id]?.treasure);
    return (
      sum +
      // A heart in Shadow fights harder at your side.
      Math.round(
        (c.basePower +
          c.level * 28 +
          Math.floor((c.affection + c.awe) * 0.8) +
          cGear.power +
          (hasEquippedGear ? skillBonuses.companionGearFlatBonus : 0)) *
          heartPowerMult(c)
      )
    );
  }, 0);
  const partySynergy = computePartySynergy(partyCompanions);
  const companionPower = Math.round(
    rawCompanionPower *
      (1 + partySynergy.bonusPct / 100) *
      skillBonuses.companionPowerMult
  );

  const playerPower = Math.round(
    (realm.basePower * cultivation.layerPowerMult +
      cultivation.flatPower +
      tech.powerBonus +
      homeB.power +
      dreamB.power +
      martialLvl * 45 +
      origin.powerBonus +
      blessing.powerBonus +
      skillBonuses.flatPowerBonus +
      domainBonuses.powerBonus +
      formalPowerBonus +
      favoritePowerBonus +
      hallMasterBonuses.powerBonus +
      protoGearBonus.power +
      companionPower) *
      compendiumBonus.powerMult *
      samsaraPowerMult *
      skillBonuses.keystonePowerMult *
      (1 + lifeBonuses.powerMult + cultivation.powerMult)
  );
  // Your own Power without the party: the hunt takes one hunting companion (whose perks count on their own), so
  // hunting attack and defence are built from this, not from the whole party's Power (playtest, Nov 2026: early
  // creatures fell to one blow because three companions' Power fed your hunting attack).
  const soloPower = Math.round(
    playerPower - companionPower * compendiumBonus.powerMult * samsaraPowerMult * skillBonuses.keystonePowerMult * (1 + lifeBonuses.powerMult + cultivation.powerMult)
  );
  /** Combat health at the start of a battle (Body Tempering raises it). */
  const playerMaxHp = Math.round(playerPower * 2.1 * lifeBonuses.hpMult);

  const growTimeMult = Math.max(
    0.35,
    1 - herbTerraceLvl * 0.06 - domainBonuses.growBonus - hallMasterBonuses.growSpeedBonus - farmingGrowBonus(state)
  );
  const missionTimeMult = Math.max(
    0.35,
    (1 - martialLvl * 0.05) * skillBonuses.missionTimeMult
  );

  const workshopSteward = Boolean(state.stewards?.workshop);
  const gatheringLevelSum = GATHERING_SKILLS.reduce(
    (sum, s) => sum + getIdleSkillLevel(state.skillXp?.[s] ?? 0),
    0
  );
  /** Global gathering speed (each location adds its own tool / mastery / building bonus on top). */
  // Each part named, for the gathering page's "what speeds you up" list (the multiplier is 1 + their sum).
  const gatherSpeedParts: { source: string; value: number }[] = [
    { source: "Workshop steward", value: workshopSteward ? 0.2 : 0 },
    { source: "Archive records", value: compendiumBonus.gatherSpeedBonus },
    { source: "Samsara marks", value: samsaraGatherBonus },
    { source: "Roads known", value: roadB.gather },
    { source: "Dao Tree", value: skillBonuses.gatherSpeedBonus },
    { source: "Hall overseers", value: hallMasterBonuses.gatherSpeedBonus },
    {
      source: "All your gathering crafts",
      value: Math.min(SKILL_TUNING.globalGatherMax, (gatheringLevelSum - GATHERING_SKILLS.length) * SKILL_TUNING.globalGatherPerLevel),
    },
  ];
  const gatherSpeedMult = 1 + gatherSpeedParts.reduce((sum, p) => sum + p.value, 0);

  return {
    qiPerSec,
    tapQi,
    stonesPerSec,
    playerPower,
    soloPower,
    partySynergy,
    skillBonuses,
    domainBonuses,
    hallMasterBonuses,
    favoriteCompanion,
    growTimeMult,
    missionTimeMult,
    gatherSpeedMult,
    gatherSpeedParts,
    lifeBonuses,
    playerMaxHp,
    protoGearBonus,
    partyGearAggregate,
    compendiumBonus,
    tech,
    masteryLevel,
    masteryQiBonus,
    origin,
    costume,
    blessing,
    cultivation,
  };
}

/** A realm maiden who keeps her own realm, in her own voice: allied to you, or paying you tribute. */
const MAIDEN_DOMAIN_LINES: Record<string, { allied: string; dominated: string }> = {
  yunxi: {
    allied: `“The mist has stopped hiding the terraces from you. I did not tell it to. Climb up when you can; I have saved you the fifty-fourth step.”`,
    dominated: `“Your seal hangs above mine on the gate, and the valley is fed. I keep telling the mist that is the same thing as being free. It does not believe me either.”`,
  },
  chilian: {
    allied: `“The Gorge drinks to your banner every night now, boy, and the Truth Spring hasn’t caught one of them lying. Come and sit in it. I dare you.”`,
    dominated: `“Tribute, he says, and then sends the stones back as wages for my girls.” *A grin.* “You’re a terrible conqueror. Come and be terrible at it closer.”`,
  },
  lengshuang: {
    allied: `“Frostveil holds the North Pass in your name and Ours. The hearth in the warm room is lit. That is all.”`,
    dominated: `“Your seal stands above Ours in the citadel, and no crew has gone hungry this winter. We have decided to permit it. Come north and be thanked properly.”`,
  },
  fengzhi: {
    allied: `“The Metropolis has entered your name in the Golden Ledger under ‘Assets, irreplaceable.’ We wrote it Ourself. Come and audit it.”`,
    dominated: `“Tribute is only a contract with worse manners, darling. We are renegotiating it every time you visit. Visit more.”`,
  },
  xuanji: {
    allied: `“Mm. The Sanctuary’s gate is open to you, young man, and so is the kettle. Nobody is judged before tea, not even you.”`,
    dominated: `“Your seal on our gate, and every orphan in the valley fed by it. I’ve stopped minding the seal. Come up; the second cup is yours.”`,
  },
  fengling: {
    allied: `“Banner beside banner, villain, and the Wastes still mine. Best terms I ever signed. Come and drink to them before I start counting what you owe me.”`,
    dominated: `“Tribute paid, counted twice, by me. You’re my creditor, not my master.” *A grin.* “Come collect in person. I’ll argue every coin.”`,
  },
  yemo: {
    allied: `“The Abyss is open to you, villain, every door and every knife. Do walk in it often; We have had your chair dusted.”`,
    dominated: `“Cloudpeak gets the vaults. It does not get Us.” *A slow smile.* “Come down and try anyway. We should enjoy watching.”`,
  },
  huaqing: {
    allied: `“The Cloud Throne has an ally who does not want its chair. It is so refreshing that I have had a second one built. Come and sit in it.”`,
    dominated: `“Tribute.” *Dry.* “I am counting it carefully, Sovereign. I am counting you more carefully still. Come up and be counted.”`,
  },
  xinglan: {
    allied: `“I read four hundred endings for us and none of them was this. I’ve stopped reading. Come up the stair and surprise me.”`,
    dominated: `“Your seal above mine, very well drafted. I resent that.” *Primly:* “Come and draft the next one in person. I have notes.”`,
  },
  chiyue: {
    allied: `“My exiles drink to you on every island, boy, and I’ve stopped telling them not to. Climb up. The wine is old and so am I.”`,
    dominated: `“Tribute, from me. Three Monarchs never dared ask.” *She laughs.* “Come and spend it where I can watch what you buy.”`,
  },
};

export function getCompanionLine(
  c: Companion,
  alignType: AlignmentInfo["type"],
  storyFlags: string[] = []
): string {
  if (c.gender === "male") {
    if (c.romanceStage === "Blood General") {
      return `“Point the banner at whichever Immortal Sect offends you, Brother; our blades will carve the path before sundown.”`;
    }
    if (c.romanceStage === "Sworn Brother") {
      return `“Wine in one hand, steel in the other. As long as we stand back to back, not even the Upper Heavens can touch us.”`;
    }
    return `“A man's oath isn't measured by pretty speeches. Call on me whenever the mountain storms gather.”`;
  }
  if (c.staysInDomain && c.domainStatus === "dominated") {
    return (
      MAIDEN_DOMAIN_LINES[c.id]?.dominated ??
      `“You took my realm, then gave it back to its people. I still haven’t decided whether to thank you or watch you more closely. Sit; I’ll do both.”`
    );
  }
  if (c.staysInDomain && c.domainStatus === "allied") {
    return MAIDEN_DOMAIN_LINES[c.id]?.allied ?? `“My realm owes its peace to your banner. Stay a while; the door is open to you.”`;
  }
  if (c.romanceStage === "Corrupted Thrall") {
    return `“Let the world call you whatever it likes. I chose you with my eyes open, and I would choose you again.”`;
  }
  if (c.romanceStage === "Dao Companion") {
    return `“No matter how fierce the tribulation ahead, my hand stays clasped in yours across every realm.”`;
  }
  if (c.id === "qingxue") {
    if (alignType === "villain") {
      return `“Your smile is immaculate, Senior Brother... yet whenever you look at me, I feel like prey in a silk trap.”`;
    }
    if (alignType === "demon") {
      return `“The demonic aura clinging to your robes disgusts me... Why can't I bring myself to draw my sword against you?”`;
    }
    if (c.affection >= 45) {
      return `“I brewed snow-petal tea in my pavilion. If you aren't busy cultivating... you may stay awhile.”`;
    }
    return `“Keep your mind pure and your blade sharp. Distractions only slow the Dao.”`;
  }
  if (c.id === "waner") {
    if (alignType === "villain" || alignType === "demon") {
      return `“Oh, how deliciously ruthless~ Watching you play the saint while you ruin every hero Heaven sends makes my heart race.”`;
    }
    if (alignType === "right") {
      return `“So noble and upright~ Tell me, little immortal, how hard would it be to make you fall from grace?”`;
    }
    return `“Cultivating alone in a garden all day? Come closer, let me teach you something far more intoxicating.”`;
  }
  if (c.id === "shenlian") {
    return `“The cauldron flame demands patience... yet whenever you step into my hall, my pulse beats faster than the fire.”`;
  }
  if (c.id === "ruoxi") {
    return `“Speak with your sword, not empty boasts. Though I admit: your shadow carries a weight few prodigies possess.”`;
  }
  if (c.id === "qingcheng") {
    return `“Half the elders think you're a meek scholar. Let them keep dreaming while we carve up their vaults.”`;
  }
  if (c.id === "linyue") {
    if (storyFlags.some((f) => f.startsWith("lin_feng_"))) {
      return `“Whatever happened between you and Brother... I'm still here. I keep deciding that, every morning.”`;
    }
    return `“Brother insists you're dangerous... yet you've only ever shown me warmth. Surely he's mistaken about you.”`;
  }
  if (c.affection >= 45) {
    return `“Every time you linger by my lantern window, my composure slips a little further...”`;
  }
  return `“The Nine Provinces murmur your name more boldly every week. Let's see how far your ambition reaches.”`;
}
