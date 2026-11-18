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
  TutorialState,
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
  createInitialSkillXp,
  getCompendiumMilestones,
  compendiumCount,
  getIdleSkillLevel,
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
import { computeAllHallMasterBonuses } from "./sectBuildings";

export const SAVE_STORAGE_KEY = "fated_dao_save_v2";

export const SECT_VILLAGE_IMAGE =
  "/src/assets/images/sect_village_vista_1794841687084.webp";

export const ORIGINS: OriginDef[] = [
  {
    id: "fallen_noble",
    name: "Fallen Immortal Clan Heir",
    desc: "Born to a shattered aristocratic house, carrying poised manners over simmering ambition.",
    bonusLabel: "+10% Passive Qi · +20 Power",
    startingRighteous: 5,
    startingDemon: 5,
    startingStones: 30,
    powerBonus: 20,
    qiMult: 1.1,
  },
  {
    id: "demon_vessel",
    name: "Hidden Heavenly Demon Vessel",
    desc: "A sealed abyssal core slumbers inside your dantian while you walk among orthodox elders.",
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
    desc: "Recognized for crystalline sword meridians and immaculate sect decorum.",
    bonusLabel: "+10% Passive Qi · +8 Immortal",
    startingRighteous: 8,
    startingDemon: 0,
    startingStones: 20,
    powerBonus: 25,
    qiMult: 1.1,
  },
  {
    id: "shadow_scion",
    name: "Velvet Pavilion Shadow Scion",
    desc: "Raised among merchants and spymasters, fluent in leverage, silk bribes, and quiet knives.",
    bonusLabel: "+50 Starting Stones · +15% Passive Qi",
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
    desc: "Reads every court rumor and wears a saint's smile effortlessly.",
  },
  {
    id: "silver_tongue",
    name: "Silver Tongue",
    desc: "Turns suspicion into intrigue and rivalry into devotion.",
  },
  {
    id: "jade_meridian",
    name: "Jade-Vein Constitution",
    desc: "Circulates ambient spirit veins smoothly day and night.",
  },
  {
    id: "unbending_blade",
    name: "Unbending Sword Heart",
    desc: "Commands natural martial awe across rival sects.",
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
];

export const COSTUMES: CostumeDef[] = [
  {
    id: "novice_jade",
    name: "Cloudpeak Jade Vestments",
    subtitle: "Starter Disciple Attire",
    portraitUrl: "/src/assets/images/hero_jade_sovereign_1794906354874.webp",
    posePortraits: {
      sovereign: "/src/assets/images/hero_jade_sovereign_1794906354874.webp",
      blade: "/src/assets/images/hero_jade_blade_1794906357124.webp",
      ascend: "/src/assets/images/hero_jade_ascend_1794906358730.webp",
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
    },
    accentColor: "#9e2433",
    unlockHint: "Reach Qi Condensation I or 140 Party Power",
    bonusLabel: "+60 Power · +15% Meditate Qi",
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
    },
    accentColor: "#2d7888",
    unlockHint: "Reach 25 Immortal or 35 Righteous Renown",
    bonusLabel: "+18% Passive Qi · +6% Breakthrough",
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
    },
    accentColor: "#593b8b",
    unlockHint: "Reach 25 Heavenly Demon, 25 Influence, or conquer 1 Realm",
    bonusLabel: "+95 Power · +20% Passive Qi · +15% Meditate",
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
    },
    accentColor: "#a46a10",
    unlockHint: "Reach Foundation Establishment or recruit 2 Realm Rulers",
    bonusLabel: "+180 Power · +30% Passive Qi · +8% Breakthrough",
    powerBonus: 180,
    qiMult: 1.3,
    tapMult: 1.25,
    breakBonus: 8,
  },
];

export function getProtagonistPortraitUrl(
  costumeId: string,
  poseId?: ProtagonistPoseId | string
): string {
  const costume = COSTUMES.find((c) => c.id === costumeId) ?? COSTUMES[0];
  const validPose: ProtagonistPoseId =
    poseId === "blade" || poseId === "ascend" ? poseId : "sovereign";
  return costume.posePortraits?.[validPose] ?? costume.portraitUrl;
}

export function isCostumeEligible(costumeId: string, state: GameState): boolean {
  if (costumeId === "novice_jade") return true;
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
];

export const TECHNIQUES: TechniqueDef[] = [
  {
    id: "basic_breath",
    name: "Primordial Breath Scripture",
    path: "neutral",
    element: "Earth",
    desc: "Steady breathing circulation balancing Qi gathering and meridian stability.",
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
    desc: "Righteous sword-intent circulation. Boosts breakthrough clarity and party strike power.",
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
    desc: "Forbidden abyssal vortex that greedily refines ambient Qi and empowers demonic raids.",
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
    desc: "Conceals demonic aura behind saintly radiance. Excels in schemes, influence, and dual growth.",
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
    desc: "Resonates with bonded Dao Companions—each point of total Affection amplifies passive Qi gain.",
    unlockRealm: 4,
    unlockTowerLevel: 3,
    qiPerSecMult: 2.0,
    tapMult: 1.8,
    powerBonus: 280,
    breakBonus: 12,
  },
  {
    id: "qingyun_cloud_step",
    name: "Qingyun Mist-Step Art",
    path: "neutral",
    element: "Wood",
    desc: "Border-town footwork & breath cycle that speeds meridian recovery and sharpens evasion.",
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
    desc: "Merchant-lord inner art forged at Jade Harbor; turns calculated precision into lethal crits.",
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
    desc: "Taught in Cinnabar Pill Valley; refines ambient Qi like a roaring alchemy tripod.",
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
    desc: "Secret Starfall Citadel scripture reflecting enemy strikes into stolen vitality.",
    unlockRealm: 4,
    unlockTowerLevel: 0,
    cityExclusive: "starfall_citadel",
    qiPerSecMult: 2.25,
    tapMult: 1.9,
    powerBonus: 360,
    breakBonus: 13,
  },
  // Phase 8: more arts per element and path (data/cultivation/techniques.ts).
  ...PHASE8_TECHNIQUES,
];

export const BUILDINGS: BuildingDef[] = [
  {
    id: "spirit_vein",
    name: "Spirit Vein Pavilion",
    category: "Resource",
    desc: "Ancient dragon-vein altar beneath Cloudpeak's ruins. Restoring its arrays channels steady Spirit Stones and denser ambient Qi.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins (Unawakened)" : `+${(lvl * 0.45).toFixed(1)} Stones/s · +${lvl * 15}% Passive Qi`,
    baseCostStones: 25,
    costMult: 1.65,
    maxLevel: 15,
  },
  {
    id: "herb_terrace",
    name: "Mystic Herb Terrace",
    category: "Resource",
    desc: "Overgrown ancestral terraces irrigated by mountain mist. Restoring them speeds growth and boosts harvest yields.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `-${Math.min(55, lvl * 6)}% Grow Time · +${lvl * 12}% Double Yield`,
    baseCostStones: 30,
    costMult: 1.65,
    maxLevel: 12,
  },
  {
    id: "alchemy_hall",
    name: "Nine-Tripod Alchemy Hall",
    category: "Arcane",
    desc: "Shattered bronze cauldrons over an ancient earth-fire vein. Restoring the hall unlocks supreme elixirs and incense.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `Tier ${Math.min(4, 1 + Math.floor(lvl / 2))} Pills Unlocked`,
    baseCostStones: 40,
    costMult: 1.75,
    maxLevel: 12,
  },
  {
    id: "scripture_tower",
    name: "Scripture & Technique Tower",
    category: "Arcane",
    desc: "Collapsed seven-story pagoda of buried jade slips and forbidden manuals. Rebuilding it unlocks ancient Cultivation Canons.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `Tier ${lvl} Techniques · +${lvl * 10}% Tap Qi`,
    baseCostStones: 45,
    costMult: 1.8,
    maxLevel: 12,
  },
  {
    id: "martial_arena",
    name: "Celestial Martial Arena",
    category: "Martial",
    desc: "Sword-scarred flagstones of the old sect's grand drill court. Restoring it tempers your vanguard and speeds expeditions.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `+${lvl * 45} Party Power · -${Math.min(50, lvl * 5)}% Mission Time`,
    baseCostStones: 45,
    costMult: 1.7,
    maxLevel: 15,
  },
  {
    id: "jade_pavilion",
    name: "Crimson-Jade Inner Pavilion",
    category: "Social",
    desc: "Secluded silk-and-lantern chambers overlooking the misted cliffside. Restoring it deepens consort bonds and dual-cultivation aura.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `+${lvl * 2} Romance Gain · +${lvl * 8}% Companion Aura`,
    baseCostStones: 55,
    costMult: 1.75,
    maxLevel: 12,
  },
  {
    id: "shadow_hall",
    name: "Shadow Intelligence Hall",
    category: "Social",
    desc: "Hidden subterranean vault of cipher ledgers and spy owls. Restoring it expands your informant web and raid plunder.",
    effectSummary: (lvl) =>
      lvl === 0 ? "In Ruins" : `+${lvl * 15}% Raid Spoils · +${lvl * 2} Influence/Raid`,
    baseCostStones: 65,
    costMult: 1.8,
    maxLevel: 12,
  },
  {
    id: "grand_gate",
    name: "Grand Sect Mountain Gate",
    category: "Martial",
    desc: "Vine-draped stone archway bearing the broken plaque of Cloudpeak Sect. Raising it anew projects your name across the Nine Provinces.",
    effectSummary: (lvl) =>
      lvl === 0 ? "Weathered Arch (Lv.0)" : `Restored Gate Lv.${lvl} · +${lvl * 15}% Fame & Dread`,
    baseCostStones: 70,
    costMult: 1.85,
    maxLevel: 10,
  },
  {
    id: "artifact_forge",
    name: "Celestial Artifact Forge",
    category: "Martial",
    desc: "Dormant star-iron smithy where ancient sect elders forged spirit blades. Restoring it unlocks Tier 1–5 Weapons, Robes, and Treasures.",
    effectSummary: (lvl) =>
      lvl === 0
        ? "Dormant Anvil (Tier I)"
        : `Tier ${Math.min(5, lvl + 1)} Recipes · +${lvl * 4}% Rare Quality`,
    baseCostStones: 40,
    costMult: 1.75,
    maxLevel: 10,
  },
  {
    id: "talisman_pavilion",
    name: "Scribe & Talisman Workshop",
    category: "Arcane",
    desc: "Misted ink-and-jade pavilion of weathered runic tables. Restoring it unlocks higher-tier Combat Scrolls and Breakthrough Wards.",
    effectSummary: (lvl) =>
      lvl === 0
        ? "Weathered Desk (Tier I)"
        : `Tier ${Math.min(4, lvl + 1)} Scrolls · +${lvl * 5}% Ink Save`,
    baseCostStones: 42,
    costMult: 1.75,
    maxLevel: 10,
  },
  {
    id: "spirit_kitchen",
    name: "Spirit Kitchen & Koi Pond",
    category: "Resource",
    desc: "A smoke-blackened kitchen beside the old koi pond. Restoring it speeds Cooking and Spirit Fishing and lets you queue more dishes.",
    effectSummary: (lvl) =>
      lvl === 0 ? "Cold Hearth (Lv.0)" : `Cooking ${Math.min(50, lvl * 4)}% faster · Fishing +${lvl * 3}%`,
    baseCostStones: 35,
    costMult: 1.7,
    maxLevel: 10,
  },
];

export const CROPS: Record<CropKey, CropDef> = {
  grass: {
    name: "Spirit Grass",
    time: 45000,
    cost: 5,
    desc: "Essential Qi herb used in nearly all pill refinements",
    affinity: "Neutral",
  },
  lotus: {
    name: "Jade Lotus",
    time: 90000,
    cost: 14,
    desc: "Pure blossom for breakthroughs & serene elixirs (+2 Immortal)",
    affinity: "Immortal",
  },
  orchid: {
    name: "Blood Orchid",
    time: 120000,
    cost: 16,
    desc: "Bewitching crimson bloom for demonic & heart-binding pills (+2 Demon)",
    affinity: "Heavenly Demon",
  },
};

const BASE_PILLS: Omit<PillDef, "xp">[] = [
  {
    key: "qiPill",
    name: "Spirit Qi Pill",
    desc: "Restores +45% Max Qi or serves as a warm companion gift.",
    recipe: { grass: 2 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "jade",
  },
  {
    key: "breakPill",
    name: "Jade Breakthrough Elixir",
    desc: "Grants +25% Breakthrough success and +3 Immortal standing.",
    recipe: { lotus: 1, grass: 1 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "gold",
  },
  {
    key: "demonPill",
    name: "Blood-Marrow Pill",
    desc: "Surges +85% Max Qi instantly while deepening Heavenly Demon Qi (+5).",
    recipe: { orchid: 1, grass: 1 },
    minAlchemyLevel: 0,
    reqSkillLevel: 1,
    tone: "demon",
  },
  {
    key: "meridianPill",
    name: "Nine-Star Meridian Pill",
    desc: "Permanently tempers 1 Meridian Rank (+Power & +Passive Qi).",
    recipe: { lotus: 1, orchid: 1, grass: 2 },
    minAlchemyLevel: 1,
    reqSkillLevel: 3,
    tone: "jade",
  },
  {
    key: "lotusIncense",
    name: "Velvet Lotus Incense",
    desc: "Intoxicating aroma for a chosen companion: +12 Affection & +8 Corruption/Devotion.",
    recipe: { orchid: 2, lotus: 1 },
    minAlchemyLevel: 2,
    reqSkillLevel: 7,
    tone: "violet",
  },
  {
    key: "tribulationPill",
    name: "Heaven-Defying Pill",
    desc: "Grants +50% Breakthrough chance and +20% Max Qi.",
    recipe: { lotus: 2, orchid: 1, grass: 2 },
    minAlchemyLevel: 3,
    reqSkillLevel: 12,
    tone: "gold",
  },
  // --- Phase 7: pills from wild herbs, fish and beast parts ---
  {
    key: "gatheringPill",
    name: "Dew Qi-Gathering Powder",
    desc: "+8% idle Qi for 20 minutes.",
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
    desc: "+15% XP for all skills for 20 minutes.",
    recipe: {},
    materials: { cloud_mushroom: 3, dew_grass: 2 },
    minAlchemyLevel: 2,
    reqSkillLevel: 18,
    tone: "violet",
    effect: { buff: { effects: { skillXp: 0.15 }, minutes: 20 } },
  },
  {
    key: "ginsengPill",
    name: "Thousand-Year Ginseng Pill",
    desc: "Fills +60% Max Qi and adds +8% to your next breakthrough.",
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
    desc: "Heals breakthrough injuries and adds +12% to your next breakthrough.",
    recipe: {},
    materials: { frost_lotus: 2, mist_eel: 1 },
    minAlchemyLevel: 3,
    reqSkillLevel: 35,
    tone: "jade",
    effect: { healInjury: true, breakBonus: 12 },
  },
  {
    key: "flameCorePill",
    name: "Flame-Lily Core Pill",
    desc: "+20% combat power for 30 minutes.",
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
    desc: "Adds +35% to your next breakthrough.",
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
    desc: "Fills +100% Max Qi instantly; deepens Heavenly Demon Qi (+6).",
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
    desc: "+50% to your next breakthrough and +2 Dao Insight.",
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
    desc: "Washes 45 pill toxicity out of your meridians. Adds no toxicity itself.",
    recipe: { grass: 1 },
    materials: { dew_grass: 4, river_pearl: 1 },
    minAlchemyLevel: 1,
    reqSkillLevel: 15,
    tone: "jade",
    effect: { toxicity: -45 },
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
    desc: "Sweep rogue spirit beasts and gather wild herbs.",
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
    desc: "Temper sword intent among fallen elders' blade monuments.",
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
    desc: "Hunt demonic remnants and seize forbidden spirit cores.",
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
    desc: "Chart drifting meteorite vaults for pristine spirit veins and starlight herbs.",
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
    desc: "Raid ancient demon-king hunting grounds with your seasoned vanguard.",
  },
];

export const REALM_TARGETS: RealmTarget[] = [
  {
    id: "azure_mist_valley",
    name: "Azure Mist Spirit Valley",
    realmTier: "Outer Qi Sect",
    enemyName: "Lin Feng",
    enemyTitle: "'Chosen' Ring Bearer",
    rulerName: "Fairy Yun Xi",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "yunxi",
    miniStory:
      "Arrogant prodigy Lin Feng has sealed off the Azure Mist lotus springs for himself, leaving Domain Saintess Fairy Yun Xi struggling to shield her valley elders. Break Lin Feng's luck—then decide whether to uphold her domain, claim her allegiance, or drain the valley dry.",
    recommendedPower: 110,
    enemyMaxHp: 210,
    enemyAtk: 22,
    minGateLevel: 0,
    rewardStones: 85,
    rewardFame: 20,
    rewardInfamy: 22,
    tributePerSec: 0.45,
    domainBenefitTitle: "Azure Dew & Spirit Herbs",
    domainBenefitDesc: "Visit Fairy Yun Xi's misted terrace for +Spirit Grass, +Qi Surge & Stones.",
    desc: "A serene valley ruled by Fairy Yun Xi, home to wandering swordsmen and outer prodigies.",
    outcomes: {
      help: {
        title: "Support Fairy Yun Xi & Humble Lin Feng",
        summary:
          "You break Lin Feng's blockade and heal the valley elders. Fairy Yun Xi bows gracefully—keeping her Azure Mist Domain open to your visits as an honored immortal ally.",
        stones: 90,
        fame: 26,
        righteous: 14,
      },
      takeover: {
        title: "Frame Lin Feng & Claim Yun Xi's Valley",
        summary:
          "You expose Lin Feng's hoarding while smiling like a saint. Grateful yet captivated by your authority, Fairy Yun Xi pledges her domain tribute and private chamber to you alone.",
        stones: 120,
        influence: 18,
        righteous: 4,
        demon: 12,
        persuadeNote: "Fairy Yun Xi opens her Azure Mist Domain to your visits (+0.45 Stones/s).",
      },
      destroy: {
        title: "Drain the Sacred Basin for Pure Qi",
        summary:
          "You uproot every ancient lotus and consume the valley's spring core, leaving smoking stone behind.",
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
    realmTier: "Qi Condensation Sect",
    enemyName: "Elder Zhou",
    enemyTitle: "Mutinous Blood Enforcer",
    rulerName: "Demoness Chi Lian",
    rulerArchetype: "Demoness",
    linkedCompanionId: "chilian",
    miniStory:
      "Inside the red-misted Crimson Lotus Gorge, alluring Demoness Chi Lian plays a deadly game against mutinous Elder Zhou. Crushing Zhou lets you either aid her court, bend the proud demoness to your velvet command, or plunder her spirit veins.",
    recommendedPower: 240,
    enemyMaxHp: 390,
    enemyAtk: 38,
    minGateLevel: 1,
    rewardStones: 165,
    rewardFame: 28,
    rewardInfamy: 34,
    tributePerSec: 0.85,
    domainBenefitTitle: "Blood Orchid & Velvet Incense",
    domainBenefitDesc: "Visit Demoness Chi Lian's hot spring palace for +Blood Orchids & Lotus Incense.",
    desc: "A crimson canyon of velvet courtesans, shadow blades, and Demoness Chi Lian's hot-spring palace.",
    outcomes: {
      help: {
        title: "Shield Chi Lian & Restore Gorge Order",
        summary:
          "You eliminate Elder Zhou cleanly. Chi Lian raises a crimson goblet—leaving her Gorge Domain open to welcome you whenever twilight falls.",
        stones: 165,
        fame: 32,
        righteous: 14,
      },
      takeover: {
        title: "Subjugate the Gorge & Tame Demoness Chi Lian",
        summary:
          "You execute Zhou and trap Chi Lian's chin between two fingers, offering protection in exchange for total obedience. Breathless, she surrenders her Gorge seal.",
        stones: 220,
        influence: 26,
        righteous: 4,
        demon: 16,
        persuadeNote: "Chi Lian rules the Gorge in your name (+0.85 Stones/s & domain gifts).",
      },
      destroy: {
        title: "Shatter the Gorge & Plunder Its Mines",
        summary:
          "You detonate the crimson tunnels, seizing every Blood Orchid and Spirit Stone amidst ashes.",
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
    realmTier: "Qi Condensation Hub",
    enemyName: "Magistrate Wei",
    enemyTitle: "Corrupt Guild Arbiter",
    rulerName: "Princess Feng Zhi",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "fengzhi",
    miniStory:
      "The lantern-lit markets of Jade Merchant City choke beneath Magistrate Wei's extortion tariffs. Princess Feng Zhi rules the central spire—deliver her from Wei, and gain access to the Nine Provinces' richest vaults.",
    recommendedPower: 380,
    enemyMaxHp: 580,
    enemyAtk: 56,
    minGateLevel: 1,
    rewardStones: 250,
    rewardFame: 38,
    rewardInfamy: 44,
    tributePerSec: 1.25,
    domainBenefitTitle: "Imperial Guild Vault Dividends",
    domainBenefitDesc: "Visit Princess Feng Zhi's Jade Spire for rich +Spirit Stones & Influence.",
    desc: "A prosperous trade capital filled with merchant heiresses, silk courtesans, and caravan spears.",
    outcomes: {
      help: {
        title: "Purge Magistrate Wei & Uphold Free Guilds",
        summary:
          "Merchant banners cheer your righteous arrival. Princess Feng Zhi invites you back to her private spire anytime for guild dividends and tea.",
        stones: 260,
        fame: 45,
        righteous: 16,
      },
      takeover: {
        title: "Seize Wei's Ledgers & Claim Feng Zhi's Crown",
        summary:
          "You confiscate the Magistrate's blackmail ledgers to bind every guild to your word. Princess Feng Zhi bends gracefully to share her throne and vaults with you.",
        stones: 340,
        influence: 36,
        righteous: 5,
        demon: 15,
        persuadeNote: "Princess Feng Zhi routes Jade City taxes to your sect (+1.25 Stones/s).",
      },
      destroy: {
        title: "Loot the Grand Auction Treasury",
        summary:
          "Your vanguard storms the vaults and empties centuries of mercantile wealth in one chaotic night.",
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
    realmTier: "Foundation Pill Realm",
    enemyName: "Poison Lord Gu",
    enemyTitle: "Blight Alchemist",
    rulerName: "Matron Xuan Ji",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "xuanji",
    miniStory:
      "Poison Lord Gu has corrupted the sacred springs of Emerald Bamboo Sanctuary, threatening Matron Xuan Ji's ancient pill gardens. Banish the blight and win the graceful Matron's eternal gratitude—or absolute submission.",
    recommendedPower: 620,
    enemyMaxHp: 920,
    enemyAtk: 84,
    minGateLevel: 2,
    rewardStones: 380,
    rewardFame: 52,
    rewardInfamy: 60,
    tributePerSec: 1.75,
    domainBenefitTitle: "Ancient Spirit Lotus & Elixirs",
    domainBenefitDesc: "Visit Matron Xuan Ji's bamboo pavilion for +Jade Lotuses & Breakthrough Pills.",
    desc: "A tranquil alchemy sanctuary of emerald mist, rare elixirs, and refined apothecaries.",
    outcomes: {
      help: {
        title: "Purify the Springs & Protect the Pill Gardens",
        summary:
          "Purity returns to the bamboo terraces. Matron Xuan Ji presses a jade pass into your palm, welcoming you to her sanctuary terrace anytime.",
        stones: 380,
        fame: 58,
        righteous: 18,
      },
      takeover: {
        title: "Absorb Gu's Blight & Claim the Matron's Seal",
        summary:
          "You refine Poison Lord Gu's cauldron right before Xuan Ji's startled eyes. Captivated by your alchemy mastery, she vows the Sanctuary's rarest pills to your sect.",
        stones: 480,
        influence: 44,
        righteous: 5,
        demon: 18,
        persuadeNote: "Matron Xuan Ji brews tributes for your sect (+1.75 Stones/s).",
      },
      destroy: {
        title: "Uproot the Primordial Herb Vein",
        summary:
          "You strip the emerald mountains bare, claiming colossal stores of rare herbs and spirit stones.",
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
    realmTier: "Foundation / Golden Core",
    enemyName: "Star Sovereign Mo",
    enemyTitle: "Usurping Regent",
    rulerName: "Queen Leng Shuang",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "lengshuang",
    miniStory:
      "Across a frozen astral expanse, icy Queen Leng Shuang defends her shattered throne from Regent Mo's coalition. Break the siege—then melt her proud reserve through honorable aid or commanding conquest.",
    recommendedPower: 980,
    enemyMaxHp: 1400,
    enemyAtk: 118,
    minGateLevel: 2,
    rewardStones: 560,
    rewardFame: 74,
    rewardInfamy: 88,
    tributePerSec: 2.3,
    domainBenefitTitle: "Astral Frost Qi & Meridian Surge",
    domainBenefitDesc: "Visit Queen Leng Shuang's snow palace for massive +Qi Surge & Spirit Stones.",
    desc: "An astral realm of fierce warriors, thunderblade duelists, and Queen Leng Shuang's frozen citadel.",
    outcomes: {
      help: {
        title: "Reinforce Frostveil & Honor the Snow Queen",
        summary:
          "Your vanguard smashes Regent Mo's banners. Queen Leng Shuang inclines her silver crown, granting you unrestricted entry to her frost palace.",
        stones: 560,
        fame: 82,
        righteous: 20,
      },
      takeover: {
        title: "Crush Mo & Bend Queen Leng Shuang to Your Banner",
        summary:
          "With Regent Mo defeated in three strikes, you offer Leng Shuang a single choice—stand beside a future Monarch or freeze alone. Flushed and proud, she kneels.",
        stones: 720,
        influence: 52,
        righteous: 6,
        demon: 20,
        persuadeNote: "Queen Leng Shuang links Frostveil's astral mines to your sect (+2.3 Stones/s).",
      },
      destroy: {
        title: "Shatter the Astral Star-Vein",
        summary:
          "You detonate the frozen palace's core altar, harvesting radiant stones amidst collapsing glaciers.",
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
    realmTier: "Golden Core Warfront",
    enemyName: "Iron-Blood Duke Lie",
    enemyTitle: "Siege Tyrant",
    rulerName: "Demoness Feng Ling",
    rulerArchetype: "Demoness",
    linkedCompanionId: "fengling",
    miniStory:
      "Amid volcanic forges and clashing war banners, fearless War-Queen Feng Ling holds the Ashen Wastes against Duke Lie's legions. Prove your martial supremacy to claim her fierce devotion and furnace wealth.",
    recommendedPower: 1450,
    enemyMaxHp: 2150,
    enemyAtk: 165,
    minGateLevel: 3,
    rewardStones: 840,
    rewardFame: 100,
    rewardInfamy: 120,
    tributePerSec: 3.0,
    domainBenefitTitle: "Molten Forge Spoils & Demon Pills",
    domainBenefitDesc: "Visit War-Queen Feng Ling's fortress for +Orchids, +Demon Pills & Battle Stones.",
    desc: "Volcanic forge-cities teeming with berserker swordswomen, iron shield generals, and molten wealth.",
    outcomes: {
      help: {
        title: "Break the Siege & Forge an Iron Pact",
        summary:
          "Side by side with Feng Ling's war-host, you shatter Duke Lie's iron chariots. Her fortress feasts in your honor whenever you return.",
        stones: 840,
        fame: 112,
        righteous: 22,
      },
      takeover: {
        title: "Seize the War-Banner & Claim Feng Ling",
        summary:
          "You cleave Duke Lie's chariot in half and plant your own banner before Feng Ling's tent. Thrilled by sheer dominance, she swears her blades and body to your cause.",
        stones: 1100,
        influence: 68,
        righteous: 6,
        demon: 22,
        persuadeNote: "Feng Ling delivers molten fortress tribute (+3.0 Stones/s).",
      },
      destroy: {
        title: "Raze the Forges & Melt the Treasury",
        summary:
          "You sack every forge and drain the volcanic spirit-vein dry in crimson flame.",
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
    realmTier: "Nascent Soul Domain",
    enemyName: "Abyssal Cardinal Yin",
    enemyTitle: "Blood-Covenant Regent",
    rulerName: "Empress Ye Mo",
    rulerArchetype: "Demoness",
    linkedCompanionId: "yemo",
    miniStory:
      "Hidden behind violet mist lies the decadent Velvet Abyss Citadel, where Empress Ye Mo contends with Cardinal Yin's coup. Dethrone the traitor and claim the seductive Empress's shadowy court.",
    recommendedPower: 1950,
    enemyMaxHp: 2800,
    enemyAtk: 210,
    minGateLevel: 4,
    rewardStones: 1180,
    rewardFame: 125,
    rewardInfamy: 155,
    tributePerSec: 3.8,
    domainBenefitTitle: "Abyssal Velvet Vault & Incense",
    domainBenefitDesc: "Visit Empress Ye Mo's obsidian palace for +Lotus Incense, +Demon Pills & Stones.",
    desc: "An opulent violet citadel of fox-spirit illusionists, ghost assassins, and abyssal sovereigns.",
    outcomes: {
      help: {
        title: "Crush Cardinal Yin & Stabilize the Abyss",
        summary:
          "Empress Ye Mo leans lazily upon her obsidian armrest as Yin falls, keeping her silk-curtained palace forever open to her favorite savior.",
        stones: 1180,
        fame: 135,
        righteous: 24,
      },
      takeover: {
        title: "Step onto the Abyss Throne Beside Ye Mo",
        summary:
          "Before Cardinal Yin's body cools, you take his crown and draw Ye Mo onto your lap. Laughing softly, the Abyss Empress surrenders her shadow empire to your fingertips.",
        stones: 1520,
        influence: 82,
        righteous: 6,
        demon: 26,
        persuadeNote: "Empress Ye Mo channels Abyssal vaults to your sect (+3.8 Stones/s).",
      },
      destroy: {
        title: "Consume the Abyssal Core",
        summary:
          "You ignite the violet spires and devour centuries of condensed nether essence.",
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
    realmTier: "Nascent Soul & Beyond",
    enemyName: "Patriarch Cang",
    enemyTitle: "Upper Realm Arbiter",
    rulerName: "Empress Hua Qing",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "huaqing",
    miniStory:
      "At the summit of the Upper Heavens, radiant Empress Hua Qing contends against Patriarch Cang's oppressive tribunal. Break Cang's iron decrees, and the supreme Empress of the Upper Heavens awaits your verdict.",
    recommendedPower: 2550,
    enemyMaxHp: 3650,
    enemyAtk: 260,
    minGateLevel: 5,
    rewardStones: 1600,
    rewardFame: 175,
    rewardInfamy: 200,
    tributePerSec: 5.0,
    domainBenefitTitle: "Supreme Tribulation Elixirs & Qi",
    domainBenefitDesc: "Visit Empress Hua Qing's cloud throne for +Tribulation Pills & Supreme Qi Surge.",
    desc: "The pinnacle citadel of the Upper Heavens ruled by Empress Hua Qing and golden marshals.",
    outcomes: {
      help: {
        title: "Reform the Citadel & Uphold Heavenly Order",
        summary:
          "You depose Patriarch Cang's corrupt tribunal and restore Empress Hua Qing's benevolent court. Her cloud palace welcomes you as Equal Sovereign.",
        stones: 1600,
        fame: 185,
        righteous: 30,
      },
      takeover: {
        title: "Usurp the Upper Heavens & Crown Hua Qing Beside You",
        summary:
          "You claim the Arbiter's seal before the ink dries on Cang's defeat. Empress Hua Qing's cheeks crimson beneath her golden crown as she places the Upper Heavens at your feet.",
        stones: 2150,
        influence: 105,
        righteous: 8,
        demon: 28,
        persuadeNote: "Empress Hua Qing links the Upper Realm treasury to your sect (+5.0 Stones/s).",
      },
      destroy: {
        title: "Devour the Citadel's Immortal Vein",
        summary:
          "You consume the Upper Realm's primordial vein in violet fire, rising in unmatched demonic dread.",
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
    realmTier: "Soul Transformation / Void",
    enemyName: "Star-Lord Xuan",
    enemyTitle: "False Mandate Usurper",
    rulerName: "Saintess Xing Lan",
    rulerArchetype: "Heavenly Maiden",
    linkedCompanionId: "xinglan",
    miniStory:
      "Atop floating silver astrolabes, Star-Lord Xuan exploits a stolen destiny halo to pressure Saintess Xing Lan's Celestial Court. Shatter his false mandate, then win the radiant Saintess's alliance or complete her questline to bring her into your vanguard.",
    recommendedPower: 3400,
    enemyMaxHp: 4950,
    enemyAtk: 325,
    minGateLevel: 6,
    rewardStones: 2200,
    rewardFame: 230,
    rewardInfamy: 260,
    tributePerSec: 6.5,
    domainBenefitTitle: "Starfall Jade Lotuses & Astral Stones",
    domainBenefitDesc: "Visit Saintess Xing Lan's observatory for +Jade Lotuses, +Qi Surge & Stones.",
    desc: "Celestial starlight spires ruled by prophetic Saintess Xing Lan.",
    outcomes: {
      help: {
        title: "Restore Starfall Court & Shield Xing Lan",
        summary:
          "You shatter Xuan's false halo before the tribunal. Saintess Xing Lan gazes up in luminous gratitude, opening her starlit court to your every visit.",
        stones: 2200,
        fame: 245,
        righteous: 34,
      },
      takeover: {
        title: "Seize the Destiny Halo & Claim Xing Lan's Court",
        summary:
          "You strip Star-Lord Xuan's stolen luck into your own dantian and trap Xing Lan beneath falling starlight. Flushed and breathless, she places the Celestial Court beneath your banner.",
        stones: 2900,
        influence: 135,
        righteous: 8,
        demon: 32,
        persuadeNote: "Saintess Xing Lan vows Starfall tribute (+6.5 Stones/s) & awaits your questline.",
      },
      destroy: {
        title: "Collapse the Astrolabe Pillars",
        summary:
          "You wrench cosmic essence straight from the shattered star-pillars, ascending amid fearful whispers.",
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
    realmTier: "Mahayana & Immortal Pinnacle",
    enemyName: "Blood-Monarch Yan",
    enemyTitle: "Rebel Abyss Overlord",
    rulerName: "Matriarch Chi Yue",
    rulerArchetype: "Demoness",
    linkedCompanionId: "chiyue",
    miniStory:
      "At the crimson horizon where eclipse moonlight never fades, Rebel Overlord Yan lays siege to Apex Matriarch Chi Yue's scarlet palace. Annihilate his legions—and decide how to share eternity with the Nine Provinces' most dangerous demon queen.",
    recommendedPower: 4600,
    enemyMaxHp: 6800,
    enemyAtk: 420,
    minGateLevel: 7,
    rewardStones: 3100,
    rewardFame: 320,
    rewardInfamy: 360,
    tributePerSec: 8.5,
    domainBenefitTitle: "Eclipse Orchids & Tribulation Elixirs",
    domainBenefitDesc: "Visit Matriarch Chi Yue's scarlet throne for +Tribulation Pills, +Blood Orchids & Stones.",
    desc: "The apex scarlet domain of Matriarch Chi Yue—wealthy beyond mortal measure.",
    outcomes: {
      help: {
        title: "Break the Eclipse Siege & Stand Equal Beside Chi Yue",
        summary:
          "Blood-Monarch Yan falls in three strokes. Matriarch Chi Yue raises a scarlet chalice from her throne, sealing an eternal covenant with your sect.",
        stones: 3100,
        fame: 340,
        righteous: 35,
      },
      takeover: {
        title: "Dethrone Yan & Claim Matriarch Chi Yue's Eclipse Crown",
        summary:
          "You crush the rebel host and lift Chi Yue's chin upon her own scarlet throne. Laughing softly, the Apex Matriarch surrenders the Abyssal Eclipse to your fingertips.",
        stones: 4100,
        influence: 175,
        righteous: 10,
        demon: 38,
        persuadeNote: "Matriarch Chi Yue pledges the Eclipse Abyss treasury (+8.5 Stones/s).",
      },
      destroy: {
        title: "Swallow the Eclipse Core Whole",
        summary:
          "You devour the Crimson Eclipse's ancient blood-core, echoing terror across every Immortal Court.",
        stones: 6800,
        herbs: 38,
        dread: 380,
        demon: 55,
        qiPct: 100,
      },
    },
  },
];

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
          localReply: "Your conviction burns brighter than most elders dare to admit. Very well—I will watch your back, so long as your blade never strays.",
          localThought: "Could someone in this ruthless world truly mean those words?",
          deltas: { trust: 5, awe: 3, corruption: -4, righteous: 3 },
        },
        {
          tone: "charm",
          label: "Tease her about watching you closely",
          prompt: "You keep finding excuses to linger near my pavilion. Should I be flattered, or worried you're trying to steal my secrets?",
          localReply: "Steal your secrets? Please—if I wanted something of yours, I wouldn't lurk in the shadows to take it.",
          localThought: "Annoyingly sharp... yet I didn't step away.",
          deltas: { affection: 5, trust: 2 },
        },
        {
          tone: "villain",
          label: "Outline how you'll dismantle the 'Chosen'",
          prompt: "Heroes like Lin Feng always rely on luck and loud speeches. Give me three weeks, and the elders will beg us to take everything he owns.",
          localReply: "Cold, calculated, and smiling while you sharpen the knife... Careful. Speak like that again and I might never leave your side.",
          localThought: "He sees the chessboard ten moves ahead of everyone else.",
          deltas: { awe: 5, affection: 3, corruption: 6, demon: 3 },
        },
        {
          tone: "intimate",
          label: "Pull her closer & claim her allegiance",
          prompt: "Forget the sect's rules for tonight. Tell me—whose hand do you actually want to hold when the mountain falls silent?",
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
          prompt: "Your Qi stagnates near your heart-meridian. Sit across from me—I will guide your circulation safely.",
          localReply: "Such gentle precision... Even the Grand Elders rarely explain the flow so clearly. Thank you.",
          localThought: "His palm was warm. I didn't want the session to end.",
          deltas: { trust: 6, awe: 4, affection: 3, corruption: -3 },
        },
        {
          tone: "charm",
          label: "Suggest moonlit dual-harmony meditation",
          prompt: "Solo meditation is tedious. Harmonize your Qi with mine tonight—we'll both break through faster.",
          localReply: "Bold as ever. Let's see if your control is truly as steady as your tongue claims.",
          localThought: "He doesn't even hide what he wants—and somehow that makes it harder to refuse.",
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
          localReply: "Hmph. Pretty words are easy to spend—make sure your actions match them when the storms arrive.",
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
          prompt: "The others compete tirelessly for my favor. Show me why you deserve the seat at my right hand.",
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
          localReply: "Ha! Say no more—drink! With you leading our banner, there isn't a fortress in the Nine Provinces we can't breach.",
          localThought: "A true brother worth bleeding beside.",
          deltas: { affection: 6, trust: 6, awe: 3, corruption: -2 },
        },
        {
          tone: "charm",
          label: "Swap tavern legends & tease him over spirit liquor",
          prompt: "Half the outer camp swears you once broke three stone tables arm-wrestling a merchant caravan. Tell me the real story over this jar.",
          localReply: "*He bursts out laughing and nearly spills his cup.* Who told you that?! Fine—pour another round and I'll tell you how I sent their strongest captain flying through the door!",
          localThought: "Good wine, loud laughter, and a brother who has my back.",
          deltas: { affection: 5, trust: 5 },
        },
        {
          tone: "villain",
          label: "Assign him to frame a rival elder",
          prompt: "While the righteous elders preach virtue, take twenty shadow guards and plant their seal inside Lin Feng's camp.",
          localReply: "*He chuckles darkly, folding his arms.* Clean, ruthless, and profitable. Consider their reputation buried by sunrise.",
          localThought: "Serving a Sovereign who strikes first instead of whining about honor is refreshing.",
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
          prompt: "Your third strike leaves your ribs open by half an inch. Draw your weapon—let's drill until dusk.",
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

export function createDailyQuests(day = 1): DailyQuest[] {
  const pool: DailyQuest[] = [
    {
      id: "q_meditate",
      title: "Morning Qi Circulation",
      desc: "Meditate 5 times at the Cave Abode to stabilize your dantian.",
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
      desc: "Complete a training mission, secret grove, or realm raid.",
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
      desc: "Complete 6 resource gathering cycles in Mining, Logging, or Hunting.",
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
      desc: "Triumph in 2 martial expeditions, Secret Groves, or Realm battles.",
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
  ];

  if (day <= 1) {
    return [pool[0], pool[1], pool[2], pool[3]];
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

/** Tutorial progress for a brand-new save: starts once the character creator closes. */
export function createTutorialState(): TutorialState {
  return {
    status: "pending",
    step: 0,
    startedStep: -1,
    base: 0,
    explainOnly: false,
    giftNote: "",
    replay: false,
    rewarded: false,
    fromOldSave: false,
  };
}

/**
 * Reads saved tutorial progress. Saves from before the tutorial existed that already made
 * progress are treated as completed so nobody is forced back through the basics.
 */
function normalizeTutorial(parsed: Partial<GameState>): TutorialState {
  const base = createTutorialState();
  const t = parsed.tutorial as Partial<TutorialState> | undefined;
  if (t && typeof t === "object" && !Array.isArray(t)) {
    const status =
      t.status === "active" || t.status === "done" || t.status === "pending" ? t.status : "done";
    const num = (v: unknown, d: number) =>
      typeof v === "number" && Number.isFinite(v) ? v : d;
    return {
      status,
      step: Math.max(0, Math.floor(num(t.step, 0))),
      startedStep: Math.floor(num(t.startedStep, -1)),
      base: num(t.base, 0),
      explainOnly: Boolean(t.explainOnly),
      giftNote: typeof t.giftNote === "string" ? t.giftNote : "",
      replay: Boolean(t.replay),
      rewarded: Boolean(t.rewarded),
      fromOldSave: Boolean(t.fromOldSave),
    };
  }
  const buildingLevels = Object.values(parsed.buildings ?? {}).reduce(
    (sum, lvl) => sum + (typeof lvl === "number" ? lvl : 0),
    0
  );
  const companionProgress =
    (Array.isArray(parsed.companions) && parsed.companions.some((c) => c?.recruited)) ||
    Object.keys(parsed.recruitProgress ?? {}).length > 0;
  const progressed =
    (parsed.realmIndex ?? 0) > 0 ||
    Boolean(parsed.tourDismissed) ||
    buildingLevels > 1 ||
    companionProgress ||
    (Array.isArray(parsed.jobs) && parsed.jobs.length > 0) ||
    (Array.isArray(parsed.inventoryGear) && parsed.inventoryGear.length > 0) ||
    (parsed.samsaraCount ?? 0) > 0;
  return progressed
    ? { ...base, status: "done", rewarded: true, fromOldSave: true }
    : base;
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
    seeds: { grass: 4, lotus: 1, orchid: 1 },
    herbs: { grass: 2, lotus: 0, orchid: 0 },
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
    techniqueMastery: {},
    companionChatMode: "scripted",
    companionArtRotation: {},
    spiritWalkSteps: 0,
    activeWalkEvent: null,
    tourDismissed: false,
    tutorial: createTutorialState(),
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

export function computeRomanceStage(c: Companion): RomanceStage {
  if (c.gender === "male") {
    if (c.awe >= 70 && (c.trust >= 50 || c.corruption >= 40)) {
      return "Blood General";
    }
    if (c.affection >= 65 && c.trust >= 50) {
      return "Sworn Brother";
    }
    if (c.trust >= 40 || c.affection >= 40) {
      return "Trusted Ally";
    }
    if (c.affection >= 18 || c.trust >= 20) return "Acquaintance";
    return "Stranger";
  }
  if (c.corruption >= 65 && (c.affection >= 55 || c.awe >= 65)) {
    return "Corrupted Thrall";
  }
  if (c.affection >= 80 && c.trust >= 50) {
    return "Dao Companion";
  }
  if (c.awe >= 70 && c.corruption <= -40) {
    return "Devoted Disciple";
  }
  if (c.affection >= 55) return "Entangled";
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

export function normalizeState(parsed: Partial<GameState>): GameState {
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
    next = {
      ...next,
      meridianLevel: 0,
      qi: Math.max(0, Math.min(REALMS[next.realmIndex]?.maxQi ?? 0, next.qi)),
      cultivation: normalizeCultivation(parsed.cultivation),
    };
  }
  // Phase 7: saves from before Life Skills get their skills migrated once.
  if (!parsed.lifeSkills || typeof parsed.lifeSkills !== "object") {
    next = migrateLegacySkills(next, parsed);
  }
  return validateActiveTask(next);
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
    const candidateInter =
      saved.interRomance === undefined ? def.interRomance : saved.interRomance;
    // Enforce: male companions never romance anyone; female companions never romance males
    const cleanInterRomance =
      def.gender === "female" &&
      candidateInter &&
      baseGenderMap.get(candidateInter.partnerId) === "female"
        ? candidateInter
        : def.gender === "female" &&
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
      backstory: def.backstory,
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

  return {
    ...base,
    ...parsed,
    realmIndex: Math.min(REALMS.length - 1, Math.max(0, parsed.realmIndex ?? 0)),
    insightPoints: typeof parsed.insightPoints === "number" ? parsed.insightPoints : base.insightPoints,
    boughtInsight: typeof parsed.boughtInsight === "number" ? parsed.boughtInsight : 0,
    skills: { ...(parsed.skills ?? {}) },
    maidenQuests,
    companionQuests: { ...(parsed.companionQuests ?? {}) },
    recruitProgress: { ...(parsed.recruitProgress ?? {}) },
    storyChapterIndex:
      typeof parsed.storyChapterIndex === "number" ? parsed.storyChapterIndex : 0,
    storyBeatIndex:
      typeof parsed.storyBeatIndex === "number" ? parsed.storyBeatIndex : 0,
    pendingDispatches: Array.isArray(parsed.pendingDispatches)
      ? parsed.pendingDispatches
      : [],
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
    },
    sectStyle: parsed.sectStyle ?? "inkwash",
    buildings: { ...base.buildings, ...(parsed.buildings ?? {}) },
    seeds: { ...base.seeds, ...(parsed.seeds ?? {}) },
    herbs: { ...base.herbs, ...(parsed.herbs ?? {}) },
    pills: { ...base.pills, ...(parsed.pills ?? {}) },
    resources: { ...base.resources, ...(parsed.resources ?? {}) },
    scrolls: { ...base.scrolls, ...(parsed.scrolls ?? {}) },
    skillXp: { ...base.skillXp, ...(parsed.skillXp ?? {}) },
    activeTask: parsed.activeTask ?? null,
    inventoryGear: Array.isArray(parsed.inventoryGear) ? parsed.inventoryGear : [],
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
      poseId:
        parsed.protagonist?.poseId === "blade" ||
        parsed.protagonist?.poseId === "ascend"
          ? parsed.protagonist.poseId
          : "sovereign",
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
    livingEvents: Array.isArray(parsed.livingEvents) ? parsed.livingEvents : [],
    storyFlags: Array.isArray(parsed.storyFlags) ? parsed.storyFlags : [],
    aiFreshProse: Boolean(parsed.aiFreshProse ?? false),
    techniqueMastery: sanitizeNumberRecord(parsed.techniqueMastery),
    companionChatMode: parsed.companionChatMode === "ai" ? "ai" : "scripted",
    companionArtRotation: sanitizeNumberRecord(parsed.companionArtRotation),
    spiritWalkSteps: typeof parsed.spiritWalkSteps === "number" ? parsed.spiritWalkSteps : 0,
    activeWalkEvent: parsed.activeWalkEvent ?? null,
    tourDismissed: Boolean(parsed.tourDismissed ?? false),
    tutorial: normalizeTutorial(parsed),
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
  };
}

const BACKUP_KEY = `${SAVE_STORAGE_KEY}_backup`;
const BACKUP_EVERY_MS = 5 * 60 * 1000;
let lastBackupAt = 0;

export function loadState(): GameState {
  // Try the main save first, then the automatic backup copy (e.g. if the main save got corrupted).
  for (const key of [SAVE_STORAGE_KEY, BACKUP_KEY]) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        return normalizeState(JSON.parse(raw));
      }
    } catch {
      // try the next copy
    }
  }
  return defaultState();
}

export function saveState(state: GameState): void {
  try {
    const raw = JSON.stringify(state);
    localStorage.setItem(SAVE_STORAGE_KEY, raw);
    const now = Date.now();
    if (now - lastBackupAt > BACKUP_EVERY_MS) {
      lastBackupAt = now;
      localStorage.setItem(BACKUP_KEY, raw);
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
  return "Reincarnated Sovereign of Ruined Cloudpeak";
}

export function calculateEconomyRates(state: GameState) {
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
    tech.id === "taiyi_harmony" ? 1 + totalAffection * 0.004 : 1 + jadePavilionLvl * 0.08;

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
  const costume =
    COSTUMES.find((c) => c.id === state.protagonist?.equippedCostumeId) ??
    COSTUMES[0];

  const protoGearBonus = computeProtagonistGearBonuses(
    state.protagonistGear ?? {},
    state.inventoryGear ?? []
  );
  const compendiumBonus = getCompendiumMilestones(compendiumCount(state.discoveredIds ?? []));
  const samsaraQiMult = 1 + (state.daoMarks ?? 0) * 0.2;
  const samsaraPowerMult = 1 + (state.daoMarks ?? 0) * 0.15;
  const samsaraGatherBonus = (state.daoMarks ?? 0) * 0.12;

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
      costume.qiMult *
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

  const tapQi = Math.round(
    (realm.baseGain *
      tech.tapMult *
      (1 + scriptureLvl * 0.1) *
      cultivation.tapMult *
      costume.tapMult *
      skillBonuses.tapQiMult +
      protoGearBonus.tapQiBonus) *
      samsaraQiMult *
      (1 + lifeBonuses.tapQiMult) *
      injuryMult
  );

  const realmTributePerSec = REALM_TARGETS.reduce(
    (sum, t) =>
      state.recruitedRulers?.includes(t.id) ? sum + t.tributePerSec : sum,
    0
  );

  const stonesPerSec =
    (spiritVeinLvl * 0.45 +
      realmTributePerSec +
      formalStonesPerSec +
      favoriteStonesPerSec +
      hallMasterBonuses.stonesPerSec) *
    skillBonuses.stonesMult;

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
      c.basePower +
      c.level * 28 +
      Math.floor((c.affection + c.awe) * 0.8) +
      cGear.power +
      (hasEquippedGear ? skillBonuses.companionGearFlatBonus : 0)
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
      martialLvl * 45 +
      origin.powerBonus +
      costume.powerBonus +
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
  /** Combat health at the start of a battle (Body Tempering raises it). */
  const playerMaxHp = Math.round(playerPower * 2.1 * lifeBonuses.hpMult);

  const growTimeMult = Math.max(
    0.35,
    1 - herbTerraceLvl * 0.06 - domainBonuses.growBonus - hallMasterBonuses.growSpeedBonus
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
  const gatherSpeedMult =
    1 +
    (workshopSteward ? 0.2 : 0) +
    compendiumBonus.gatherSpeedBonus +
    samsaraGatherBonus +
    skillBonuses.gatherSpeedBonus +
    hallMasterBonuses.gatherSpeedBonus +
    Math.min(
      SKILL_TUNING.globalGatherMax,
      (gatheringLevelSum - GATHERING_SKILLS.length) * SKILL_TUNING.globalGatherPerLevel
    );

  return {
    qiPerSec,
    tapQi,
    stonesPerSec,
    playerPower,
    partySynergy,
    skillBonuses,
    domainBonuses,
    hallMasterBonuses,
    favoriteCompanion,
    growTimeMult,
    missionTimeMult,
    gatherSpeedMult,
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
    cultivation,
  };
}

export function getCompanionLine(
  c: Companion,
  alignType: AlignmentInfo["type"]
): string {
  if (c.gender === "male") {
    if (c.romanceStage === "Blood General") {
      return `"Point the banner at whichever Immortal Sect offends you, Brother—our blades will carve the path before sundown."`;
    }
    if (c.romanceStage === "Sworn Brother") {
      return `"Wine in one hand, steel in the other. As long as we stand back to back, not even the Upper Heavens can touch us."`;
    }
    return `"A man's oath isn't measured by pretty speeches—call on me whenever the mountain storms gather."`;
  }
  if (c.staysInDomain && c.domainStatus === "dominated") {
    return `"You conquered my domain and still come back through my silk curtains... Very well, Master—what treasure or indulgence do you seek today?"`;
  }
  if (c.staysInDomain && c.domainStatus === "allied") {
    return `"My realm owes its peace to your banner. Stay awhile in my pavilion—the tea is warm, and my gratitude runs deeper still."`;
  }
  if (c.romanceStage === "Corrupted Thrall") {
    return `"Command me as you wish, Master. Whether we burn the heavens or rule them in shadow, I belong to your Dao alone."`;
  }
  if (c.romanceStage === "Dao Companion") {
    return `"No matter how fierce the tribulation ahead, my hand stays clasped in yours across every realm."`;
  }
  if (c.id === "qingxue") {
    if (alignType === "villain") {
      return `"Your smile is immaculate, Senior Brother... yet whenever you look at me, I feel like prey in a silk trap."`;
    }
    if (alignType === "demon") {
      return `"The demonic aura clinging to your robes disgusts me... Why can't I bring myself to draw my sword against you?"`;
    }
    if (c.affection >= 45) {
      return `"I brewed snow-petal tea in my pavilion. If you aren't busy cultivating... you may stay awhile."`;
    }
    return `"Keep your mind pure and your blade sharp. Distractions only slow the Dao."`;
  }
  if (c.id === "waner") {
    if (alignType === "villain" || alignType === "demon") {
      return `"Oh, how deliciously ruthless~ Watching you pretend to be a saint while ruining everyone else makes my heart race."`;
    }
    if (alignType === "right") {
      return `"So noble and upright~ Tell me, little immortal, how hard would it be to make you fall from grace?"`;
    }
    return `"Cultivating alone in a garden all day? Come closer, let me teach you something far more intoxicating."`;
  }
  if (c.id === "shenlian") {
    return `"The cauldron flame demands patience... yet whenever you step into my hall, my pulse beats faster than the fire."`;
  }
  if (c.id === "ruoxi") {
    return `"Speak with your sword, not empty boasts. Though I admit—your shadow carries a weight few prodigies possess."`;
  }
  if (c.id === "qingcheng") {
    return `"Half the elders think you're a meek scholar. Let them keep dreaming while we carve up their vaults."`;
  }
  if (c.id === "linyue") {
    return `"Brother insists you're dangerous... yet you've only ever shown me warmth. Surely he's mistaken about you."`;
  }
  if (c.affection >= 45) {
    return `"Every time you linger by my lantern window, my composure slips a little further..."`;
  }
  return `"The Nine Provinces murmur your name more boldly every week. Let's see how far your ambition reaches."`;
}
