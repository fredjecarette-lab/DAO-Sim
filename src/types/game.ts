export type CropKey =
  | "grass"
  | "lotus"
  | "orchid"
  // Farming tiers 1-13 (see src/data/skills/farming.ts)
  | "ginseng"
  | "dewflower"
  | "flameberry"
  | "goldmillet"
  | "frostplum"
  | "ashpepper"
  | "wyrmfruit"
  | "nightlotus"
  | "thundershoot"
  | "cloudrice"
  | "chrysanthemum"
  | "pantao"
  | "chaoslotus";

export type PillKey =
  | "qiPill"
  | "breakPill"
  | "demonPill"
  | "meridianPill"
  | "lotusIncense"
  | "tribulationPill"
  | "gatheringPill"
  | "clarityPill"
  | "ginsengPill"
  | "frostMarrowPill"
  | "flameCorePill"
  | "foundationPill"
  | "bloodvineElixir"
  | "daoFruitPill"
  | "purifyPill"
  // Life-skill depth: hunting pills and higher-tier utility pills
  | "ginsengVigorPill"
  | "furyPill"
  | "bastionPill"
  | "treasureHoundPill"
  | "dreamPill"
  | "thunderWarPill"
  | "cloudGatherPill"
  | "starPurifyPill"
  | "pantaoPill"
  | "chaosLotusPill";

export type TabId = "cultivate" | "sect" | "expeditions" | "sovereigns" | "companions" | "character";

/** Anything a link can open: a bottom-nav tab or the Dao Journal page. */
export type JumpTarget = TabId | "journal";

export type AlignmentType = "right" | "demon" | "villain" | "neutral";

export type DialogueTone = "noble" | "charm" | "villain" | "intimate" | "sultry";

export type RomanceStage =
  | "Stranger"
  | "Acquaintance"
  | "Confidant"
  | "Entangled"
  | "Dao Companion"
  | "Devoted Disciple"
  | "Corrupted Thrall"
  | "Trusted Ally"
  | "Sworn Brother"
  | "Blood General";

export type CompanionGender = "female" | "male";

export type CompanionFormalRank =
  | "Dao Partner"
  | "Imperial Concubine"
  | "Corrupted Devotee"
  | "Sworn Brother"
  | "Blood Marshal";

export interface InterRomanceLink {
  partnerId: string;
  status: "secret_crush" | "courting" | "bonded";
  note: string;
}

export interface Realm {
  name: string;
  maxQi: number;
  baseGain: number;
  passiveQi: number;
  basePower: number;
  titlePrefix: string;
}

export interface TechniqueDef {
  id: string;
  name: string;
  path: AlignmentType;
  /** Display element (five phases). Purely cosmetic label for the technique card. */
  element?: "Metal" | "Wood" | "Water" | "Fire" | "Earth" | "Thunder" | "Ice";
  desc: string;
  unlockRealm: number;
  unlockTowerLevel: number;
  /** If set, this technique is taught exclusively at the given city ID. */
  cityExclusive?: string;
  qiPerSecMult: number;
  tapMult: number;
  powerBonus: number;
  breakBonus: number;
  /** Idle Qi per point of Affection across the court, where it differs from COURT_QI (Taiyi: 0.004 = +0.4%). */
  courtQi?: number;
}

export interface BuildingDef {
  id: string;
  name: string;
  category: "Resource" | "Martial" | "Arcane" | "Social";
  desc: string;
  effectSummary: (level: number) => string;
  baseCostStones: number;
  costMult: number;
  maxLevel: number;
}

export interface CropDef {
  name: string;
  /** Grow time in ms (before Herb Terrace / Farming speed-ups). */
  time: number;
  /** Seed price in Spirit Stones. */
  cost: number;
  desc: string;
  affinity: string;
  /** Farming tier (0-13, one per realm): sets harvest XP. */
  tier: number;
  /** Farming level needed to buy and plant the seed. */
  reqLevel: number;
  /** Placeholder glyph until art exists. */
  glyph: string;
  /** Bloom colour in the garden. */
  color: string;
  /** Short "used for" line. */
  uses: string;
}

export interface PillDef {
  key: PillKey;
  name: string;
  desc: string;
  /** Garden herbs used. */
  recipe: Partial<Record<CropKey, number>>;
  /** Life-skill materials used (wild herbs, fish, cores…). */
  materials?: Partial<Record<ResourceKey, number>>;
  /** Brewing-time tier (0 = fastest). Historically the Alchemy Hall level. */
  minAlchemyLevel: number;
  /** Alchemy skill level needed to brew. */
  reqSkillLevel: number;
  /** Alchemy XP per pill. */
  xp: number;
  tone: "jade" | "gold" | "demon" | "violet";
  /** Effect of newer pills (older pills keep their hand-written effects). */
  effect?: import("./skills").ConsumableEffect;
}

export interface EncounterChoice {
  tag: string;
  type: "right" | "neutral" | "demon";
  r: number;
  d: number;
  qi: number;
  stones: number;
  fame?: number;
  infamy?: number;
  setFlag?: string;
  msg: string;
  /** A later outcome once a flag is set, e.g. her milestone (`ms_<id>_4`): the bond story has got there (Session 7). */
  msgAfter?: { flag: string; text: string };
}

export interface Encounter {
  title: string;
  text: string;
  choices: EncounterChoice[];
  isDynamic?: boolean;
}

export interface PlotState {
  crop: CropKey | null;
  endTime: number;
  /** True once the plot has been tended (gardening minigame). */
  watered: boolean;
  /** Legacy (pre-Phase 4): extra herbs from good tending. Read as care for old saves. */
  bonusYield?: number;
  /** 0..1 how well the plot was tended this growth (gardening minigame score). */
  care?: number;
  /** Soil upgrade level of this plot (0-3). Raises crop quality. */
  level?: number;
  /** Tended by hand with a won minigame: the harvest is one care grade higher (garden.ts). */
  handTended?: boolean;
}

export type SectStyleId = "inkwash" | "azure" | "crimson" | "imperial";

export interface ArrivalTrigger {
  minRealmIndex?: number;
  buildingId?: string;
  minBuildingLevel?: number;
  minFameTotal?: number;
  hint: string;
}

export interface RecruitQuestStep {
  title: string;
  desc: string;
  reqStones?: number;
  reqHerbs?: Partial<Record<CropKey, number>>;
  reqPills?: number;
  reqPower?: number;
  dialogueLine: string;
  replyLine: string;
  innerThought: string;
  /** The step as it reads once a story flag is set (first set flag wins; fields left out keep the text above). */
  variants?: import("./companionStory").RecruitStepVariant[];
}

export interface Companion {
  id: string;
  name: string;
  title: string;
  sectRole: string;
  gender: CompanionGender;
  recruited: boolean;
  staysInDomain?: boolean;
  domainStatus?: "allied" | "dominated";
  domainBenefitLabel?: string;
  homeRealmId: string;
  recruitCostStones: number;
  recruitHint: string;
  arrivalTrigger?: ArrivalTrigger;
  recruitSteps?: RecruitQuestStep[];
  portraitUrl: string;
  bg: string;
  combatRole: "Vanguard" | "Tactician" | "Support";
  signatureSkill: string;
  basePower: number;
  affection: number; // Romance / Brotherhood warmth (0..100)
  trust: number;
  awe: number;
  jealousy: number;
  corruption: number; // the heart: -100 Light to +100 Shadow (data/heart.ts)
  romanceStage: RomanceStage;
  level: number;
  bio: string;
  backstory?: string;
  personalityTags?: string[];
  favoriteThings?: string[];
  petPeeves?: string[];
  spicyQuirk?: string;
  likes: string[];
  dislikes: string[];
  /** null = a pair arc broke them up (kept on reload). */
  interRomance?: InterRomanceLink | null;
  kissCount?: number;
  trystCount?: number;
  formalRank?: CompanionFormalRank;
  completedMilestones?: string[];
  lastThought?: string;
  /** Phase 9: battle experience from hunting at your side (levels them up). */
  combatXp?: number;
  /** A story choice hurt her: new conversations pause until you make amends (always possible). */
  strained?: {
    flag?: string;
    line: string;
    since: number;
    /** Mending: progress toward reconciliation (0..need), from gifts, daily talks and gatherings. */
    progress?: number;
    need?: number;
    /** Day of the last mending action of each kind (one talk / gathering per day, two gifts). */
    day?: number;
    /** Real calendar day of the counts below. */
    date?: string;
    giftsToday?: number;
    talkedToday?: boolean;
    gatheredToday?: boolean;
  };
}

export interface DialogueRequirement {
  affection?: number;
  trust?: number;
  awe?: number;
  renown?: number;
  dread?: number;
  influence?: number;
  realmIndex?: number;
  alignment?: AlignmentType[];
  flag?: string;
  notFlag?: string;
}

export interface DialogueOption {
  id?: string;
  tone: DialogueTone;
  label: string;
  prompt: string;
  localReply?: string;
  localThought?: string;
  req?: DialogueRequirement;
  setFlag?: string;
  onceFlag?: string;
  isFadeToBlack?: boolean;
  deltas?: {
    affection?: number;
    trust?: number;
    awe?: number;
    jealousy?: number;
    corruption?: number;
    righteous?: number;
    demon?: number;
  };
}

export interface MilestoneSceneDef {
  id: string;
  stageNum: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  kind: "fun" | "kiss" | "intimate" | "elevation";
  reqAffection: number;
  reqTrust: number;
  reqQuestStage?: number;
  /** Waits until this talk has been heard (e.g. a t10 written as the eve of milestone 5). */
  reqTalk?: string;
  reqAwe?: number;
  reqRenown?: number;
  reqDread?: number;
  reqAlignment?: AlignmentType[];
  sceneText: string;
  innerThought: string;
  isFadeToBlack?: boolean;
  deltas: {
    affection?: number;
    trust?: number;
    awe?: number;
    jealousy?: number;
    corruption?: number;
    righteous?: number;
    demon?: number;
  };
  elevationRank?: CompanionFormalRank;
}

export interface ChatMessage {
  id: string;
  role: "user" | "companion";
  text: string;
  tone?: DialogueTone;
  innerThought?: string;
  timestamp: number;
  statSummary?: string;
  isFadeToBlack?: boolean;
  isProactive?: boolean;
  /** Where a line outside the talk itself came from, shown beside the name ("Herb walk"). */
  origin?: string;
}

export type GatheringOccasion = "banquet" | "hotspring" | "council" | "tryst";

export interface GatheringBeat {
  id: string;
  speakerId: string;
  speakerName: string;
  text: string;
  innerThought?: string;
  towardName?: string;
}

export interface GatheringTurn {
  id: string;
  playerLine?: string;
  narratorNote?: string;
  isFadeToBlack?: boolean;
  beats: GatheringBeat[];
  timestamp: number;
}

export interface GatheringSession {
  invitedIds: string[];
  occasion: GatheringOccasion;
  turns: GatheringTurn[];
  followUpChoices: DialogueOption[];
}

export interface SectPulseDialogueLine {
  speakerId: string;
  speakerName: string;
  text: string;
  emotion?: string;
}

export interface SectPulseChoice {
  label: string;
  outcomeText: string;
  actorAff?: number;
  targetAff?: number;
  actorTrust?: number;
  targetTrust?: number;
  actorAwe?: number;
  targetAwe?: number;
  actorJeal?: number;
  targetJeal?: number;
  righteous?: number;
  demon?: number;
  stones?: number;
  breakInterRomance?: boolean;
  deepenInterRomance?: boolean;
  /** Remember this choice (e.g. a joint scene happened). */
  setFlag?: string;
  /** Full scene text shown after choosing (e.g. an invitation accepted); cut away at the explicit moment. */
  sceneText?: string;
  isFadeToBlack?: boolean;
}

export interface SectPulseEvent {
  id: string;
  actorId: string;
  targetId: string;
  kind: "banter" | "spar" | "jealousy" | "crush" | "scheme" | "tea" | "harem";
  title: string;
  summary: string;
  bondContextTag?: string;
  dialogueLines?: SectPulseDialogueLine[];
  day: number;
  resolved: boolean;
  resolutionText?: string;
  choices: SectPulseChoice[];
  /** Authored scene id (court_<id> / joint_<id>) recorded in sceneLog when resolved. */
  sceneKey?: string;
}

export interface TrainingMissionDef {
  id: string;
  name: string;
  location: string;
  durationSec: number;
  minPower: number;
  rewardStones: number;
  rewardGrass: number;
  rewardSpecialHerb?: { key: CropKey; count: number };
  rewardFame: number;
  desc: string;
  /** Supplies consumed when the expedition is dispatched. */
  supplies?: {
    pills?: Partial<Record<PillKey, number>>;
    scrolls?: Partial<Record<ScrollKey, number>>;
  };
}

export interface ActiveMission {
  missionId: string;
  companionIds: string[];
  endTime: number;
}

export interface RealmTarget {
  id: string;
  name: string;
  realmTier: string;
  enemyName: string;
  enemyTitle: string;
  rulerName: string;
  rulerArchetype: "Heavenly Maiden" | "Demoness";
  linkedCompanionId: string;
  /**
   * The main-story chapter from which the realm can be fought (its sovereign's chapter), so her
   * court never opens before her story does (narrative audit, Session 5).
   */
  minChapter?: number;
  miniStory: string;
  recommendedPower: number;
  /** The Combat Level it is built for (the Martial overhaul; game/combatMath.ts). */
  recommendedLevel?: number;
  enemyMaxHp: number;
  enemyAtk: number;
  minGateLevel: number;
  rewardStones: number;
  rewardFame: number;
  rewardInfamy: number;
  tributePerSec: number;
  domainBenefitTitle?: string;
  domainBenefitDesc?: string;
  desc: string;
  outcomes: {
    help: {
      title: string;
      summary: string;
      stones: number;
      fame: number;
      righteous: number;
    };
    takeover: {
      title: string;
      summary: string;
      stones: number;
      influence: number;
      righteous: number;
      demon: number;
      persuadeNote: string;
    };
    destroy: {
      title: string;
      summary: string;
      stones: number;
      herbs: number;
      dread: number;
      demon: number;
      qiPct: number;
    };
  };
}

export interface CombatState {
  /** The last round's blows that missed (the Martial overhaul: both sides roll to land). */
  lastHeroMissed?: boolean;
  lastFoeMissed?: boolean;
  targetId: string;
  mode?: "realm" | "grove";
  /** A venture duel's foe level, set when it starts (martialEngine.ventureDuelDef). Optional: other duels. */
  foeLevel?: number;
  playerHp: number;
  playerMaxHp: number;
  enemyHp: number;
  enemyMaxHp: number;
  turn: number;
  partyIds: string[];
  comboReady: boolean;
  shielded?: boolean;
  autoBattle?: boolean;
  speed?: 1 | 2;
  autoUseScrolls?: boolean;
  activeActorId?: string;
  lastSkillText?: string;
  enemyWeakenPct?: number;
  /** The foe's attack, down this share for the rest of the duel (talismans: game/duelSupplies.ts). */
  supplyWeakenPct?: number;
  /** Meals, pills and talismans used this duel (a duel leaves time for a few of each: game/duelSupplies.ts). */
  suppliesUsed?: Partial<Record<"pill" | "scroll" | "dish", number>>;
  roundStamp?: number;
  lastHitDmg?: number;
  lastEnemyDmg?: number;
  lastHealAmt?: number;
  wasCrit?: boolean;
  heroSpirit?: number;
  palmCd?: number;
  guardCd?: number;
  dodgeCd?: number;
  counterReady?: boolean;
  enemyTelegraph?: boolean;
  lastPlayerDodged?: boolean;
  lastActionKind?: "strike" | "palm" | "guard" | "dodge" | "combo" | "item";
  /** A realm duel: the Son of Destiny's latest words over the stage (data/invaderLines.ts), keyed by when they came. */
  speech?: { kind: "taunt" | "surge" | "fall"; stamp: number; shrugged?: boolean; heal?: number };
  /** His luck has flared once this duel (game/invaderVoice.ts). */
  favourSpent?: boolean;
  battleLog: string[];
  outcome: "ongoing" | "victory" | "defeat";
  postResolved: boolean;
}

export interface SpiritWalkChoice {
  label: string;
  tone: "right" | "demon" | "neutral";
  r?: number;
  d?: number;
  qi?: number;
  stones?: number;
  herbs?: Partial<Record<CropKey, number>>;
  resources?: Partial<Record<ResourceKey, number>>;
  companionId?: string;
  affection?: number;
  trust?: number;
  awe?: number;
  skillXp?: { skill: IdleSkillId; amount: number };
  setFlag?: string;
  /** Dao Insight (not scaled): a stele read for the first time, a road's first arrival. */
  insight?: number;
  /** A sealed trail slip of this tier (if you could hold one). */
  trailSlip?: "bamboo" | "jade" | "gold";
  /** At a fork (game/walkEngine.ts): the kind of scene this path leads to, and what can be seen of it from here. */
  path?: WalkPath;
  hint?: string;
  msg: string;
}

/** What the walk leans toward with the one beside you (data/walkMoments.ts); unset: whatever the road brings. */
export type WalkMood = "stories" | "memories" | "romance";
export type WalkPath = WalkMood | "everyday";

/** What a journey's end gives (game/walkEngine.ts), rolled when you arrive so the card shows exactly that. */
export interface WalkSpoils {
  stones: number;
  chest: { key: ResourceKey; qty: number }[];
  gear?: GearInstance;
  /** The first arrival on this road: Dao Insight and a sealed slip. */
  insight?: number;
  slip?: "bamboo" | "jade" | "gold";
}

export interface SpiritWalkEncounter {
  id: string;
  /** Which kind of encounter it was (for "recently seen"). */
  templateKey?: string;
  kind: "companion" | "stele" | "forage" | "skirmish" | "omen" | "road" | "beast" | "together" | "fork";
  title: string;
  subtitle: string;
  speakerId?: string;
  text: string;
  choices: SpiritWalkChoice[];
  /** A moment with the companion walking beside you (data/walkMoments.ts): her id. */
  withId?: string;
  /** Its painting (drop-in art, resolved when shown so a new build's file names still match). Opens full screen. */
  art?: { category: string; id: string; wide?: boolean; cutout?: boolean };
  /** One of her intimate moments (after her first night). */
  intimate?: boolean;
  /** What the Walk notes as seen for this moment (GameState.walkSeen), when not its templateKey. */
  seenKey?: string;
  /** A moment with the one walking beside you, and what kind (written into their book when you choose). */
  moment?: "story" | "memory" | "everyday" | "romance" | "intimate" | "together";
  /** Words carved in stone (a stele), shown as an inscription. */
  inscription?: string;
  /** On a journey (game/walkEngine.ts): the region's zone id. */
  zoneId?: string;
  /** What it adds to the Road journal when you choose: a stele read, a creature seen. */
  find?: { stele?: string; beast?: string };
  /** A journey's end: its spoils, granted whichever way you choose. */
  spoils?: WalkSpoils;
  /** Li walked together: the milestone (“cid:li”, 100 to 10,000 li) and, at 1,000 li, what they give you. */
  milestone?: string;
  keepsake?: { name: string; desc: string };
}

/** A journey on foot to one of the fourteen regions (game/walkEngine.ts). */
export interface WalkJourney {
  zoneId: string;
  /** Li to go in all, and walked so far. */
  length: number;
  li: number;
  at: number;
  /** Who set out with you, and whether the road is their kind of country. */
  mate?: string;
  fit?: boolean;
  /** Waypoints passed (0-2). */
  stage: number;
  /** An old day has come up on this road already (one memory a journey). */
  remembered?: boolean;
}

/** What settled itself on the road while you walked on Auto or away (game/walkEngine.ts): the latest few, and how much
 *  of each has not been looked at yet. */
export interface WalkDigestEntry {
  title: string;
  kind: SpiritWalkEncounter["kind"];
  /** What was done, and how it went (the choice's message). */
  did: string;
  msg: string;
  /** “+1,200 Qi · +3 Iron Ore”. */
  gains: string;
  qi?: number;
  stones?: number;
  at: number;
}
export interface WalkDigest {
  entries: WalkDigestEntry[];
  /** Entries not yet looked at (the newest ones). */
  unread: number;
}

/** The Road journal: what the Walk has found. */
export interface WalkFinds {
  steles?: string[];
  beasts?: string[];
  /** Arrivals per region. */
  journeys?: Record<string, number>;
  /** Given at 1,000 li together. */
  keepsakes?: Record<string, { name: string; desc: string; at: number }>;
  /** Roads known end to end (game/walkMastery.ts), in the order they were. */
  known?: string[];
}

export type QuestActionType =
  | "meditate"
  | "harvest"
  | "brew"
  | "build"
  | "chat"
  | "combat"
  | "mission"
  | "forge"
  | "scribe"
  | "gather"
  | "walk";

export interface DailyQuest {
  id: string;
  title: string;
  desc: string;
  action: QuestActionType;
  target: number;
  progress: number;
  claimed: boolean;
  rewardStones: number;
  rewardQiPct: number;
  rewardFame: number;
}

export interface OriginDef {
  id: string;
  name: string;
  desc: string;
  bonusLabel: string;
  startingRighteous: number;
  startingDemon: number;
  startingStones: number;
  powerBonus: number;
  qiMult: number;
}

export type ProtagonistPoseId = "sovereign" | "blade" | "ascend" | "tea" | "ease";

export interface CostumeDef {
  id: string;
  name: string;
  subtitle: string;
  portraitUrl: string;
  posePortraits?: Partial<Record<ProtagonistPoseId, string>>;
  portraitFilter?: string;
  /** Wardrobe outfits (data/wardrobe.ts): a look only, its story, and his first thought in it. */
  cosmetic?: boolean;
  flavour?: string;
  firstThought?: string;
  accentColor?: string;
  unlockHint: string;
  bonusLabel: string;
  powerBonus: number;
  qiMult: number;
  tapMult: number;
  breakBonus: number;
}

export interface ProtagonistProfile {
  name: string;
  originId: string;
  traitId: string;
  equippedCostumeId: string;
  /** The blessed outfit whose bonus applies while a Wardrobe look is worn (the last one worn). */
  blessingCostumeId?: string;
  poseId?: ProtagonistPoseId;
  unlockedCostumes: string[];
  /** Wardrobe looks already announced as ready to claim (each is announced once). */
  wardrobeNoticed?: string[];
  customized: boolean;
}

export interface FameState {
  renown: number; // Righteous Heroic Fame
  dread: number; // Heavenly Demon Infamy
  influence: number; // Court & Sect Political Reach
}

export interface DaoSkillDef {
  id: string;
  branch: "qi" | "guile" | "martial" | "craft" | "inner";
  name: string;
  desc: string;
  effectPerRank: string;
  maxRank: number;
  requires?: { skillId: string; rank: number };
  /** Phase 8: realm index needed to learn it (defaults by tier, see daoSkillReqRealm). */
  reqRealm?: number;
  /** Placeholder seal glyph until node art exists. */
  glyph?: string;
}

export interface DaoKeystoneDef {
  id: string;
  reqRanks: number;
  title: string;
  effectSummary: string;
  desc: string;
}

export interface MaidenQuestStep {
  title: string;
  desc: string;
  reqAffection: number;
  reqStones?: number;
  reqHerbs?: Partial<Record<CropKey, number>>;
  reqIncense?: number;
  reqPower?: number;
  /** Set at play time by game/realmOath.ts (oathStep): her realm's materials, a dish, pills and talismans. */
  reqResources?: Partial<Record<ResourceKey, number>>;
  reqDishes?: Record<string, number>;
  reqPills?: Partial<Record<PillKey, number>>;
  reqScrolls?: Partial<Record<ScrollKey, number>>;
  rewardText: string;
  affGain: number;
  trustGain?: number;
  aweGain?: number;
  corruptionGain?: number;
  insightGain: number;
}

export interface MaidenQuestlineDef {
  companionId: string;
  realmId: string;
  title: string;
  steps: [MaidenQuestStep, MaidenQuestStep, MaidenQuestStep];
}

/** Gathering life skills ("logging" is shown to players as Woodcutting). */
export type GatheringSkillId = "mining" | "logging" | "foraging" | "fishing" | "hunting";
/** Production life skills (timed jobs with a queue). */
export type CraftingSkillId = "alchemy" | "forging" | "scribing" | "cooking" | "tempering";
/** Inner Arts: cultivation-side skills. */
export type InnerSkillId = "meditation" | "rites";
/** Planting: levelled by harvesting the Spirit Garden (shown with the gathering skills). */
export type FarmingSkillId = "farming";
/** Every levelled skill (1-99). Stored in GameState.skillXp. */
export type IdleSkillId = GatheringSkillId | FarmingSkillId | CraftingSkillId | InnerSkillId | import("./martial").CombatSkillId;
export type SkillId = IdleSkillId;

export type ResourceKey =
  | "copper_ore"
  | "cold_iron"
  | "starsteel"
  | "heaven_jade"
  | "spirit_quartz"
  | "runic_sand"
  | "spirit_bamboo"
  | "ironwood"
  | "thunder_wood"
  | "immortal_wood"
  | "beast_hide"
  | "spirit_ink"
  | "beast_core"
  | "dragon_scale"
  | "demon_core"
  | "void_essence"
  | "refining_essence"
  // Phase 7 life-skill materials (see src/data/skills/items.ts)
  | "spirit_crystal"
  | "cinnabar_ore"
  | "chaos_ore"
  | "earth_marrow"
  | "pine_resin"
  | "spirit_peach"
  | "ghost_willow"
  | "wutong_wood"
  | "phoenix_feather"
  | "world_tree_bark"
  | "mistfox_fang"
  | "jade_stag_antler"
  | "ironback_plate"
  | "bloodcrow_plume"
  | "golem_heartstone"
  | "frostfang_ivory"
  | "ashsteel_shard"
  | "wyrm_ember_heart"
  | "abyssal_silk"
  | "storm_talon"
  | "cloudsea_scale"
  | "fallen_star_core"
  | "pagoda_relic_shard"
  | "script_ash"
  | "heartwood_seed"
  | "dew_grass"
  | "cloud_mushroom"
  | "spirit_ginseng"
  | "frost_lotus"
  | "flame_lily"
  | "snow_lotus"
  | "bloodvine"
  | "dao_fruit"
  | "ancient_lingzhi"
  | "silver_minnow"
  | "river_pearl"
  | "jade_carp"
  | "mist_eel"
  | "jade_shell"
  | "thunder_sturgeon"
  | "frostfin"
  | "dragon_koi"
  | "star_ray"
  | "moon_pearl"
  | "void_angler"
  | "turtle_shell"
  | "game_meat"
  | "frost_wolf_pelt"
  | "wyrm_meat"
  | "roc_feather"
  | "qilin_horn"
  | "dragon_bone"
  | "beast_egg"
  // Life-skill depth: gathering tiers 8-13 (Void Tribulation to Eternal Dao Monarch)
  | "nether_silver"
  | "storm_iron"
  | "skystone"
  | "astral_gold"
  | "profound_iron"
  | "origin_stone"
  | "nether_cypress"
  | "storm_pine"
  | "cloudwood"
  | "moon_osmanthus"
  | "fusang_wood"
  | "jianmu_wood"
  | "dreamshade"
  | "thunder_moss"
  | "cloud_fern"
  | "star_grass"
  | "nine_leaf_grass"
  | "blank_blossom"
  | "lanternfish"
  | "storm_salmon"
  | "cloud_jelly"
  | "star_carp"
  | "kun_fry"
  | "ink_koi"
  | "nether_hide"
  | "kui_hide"
  | "cloud_ambergris"
  | "astral_horn"
  | "pixiu_claw"
  | "hundun_heart"
  | "thunder_haunch"
  | "celestial_venison"
  // Extra and hidden gathering spots (skills/secondSpots.ts), by region.
  | "purple_bamboo"
  | "bamboo_core"
  | "fox_clover"
  | "mud_loach"
  | "pheasant_plume"
  | "camphor_wood"
  | "mist_mint"
  | "bellflower_root"
  | "thicket_crayfish"
  | "fog_hare_fur"
  | "saltpetre"
  | "lodestone"
  | "ravine_oak"
  | "ravine_lichen"
  | "boar_tusk"
  | "mangrove_wood"
  | "lotus_seedpod"
  | "marsh_snakehead"
  | "pearl_mussel"
  | "heron_plume"
  | "blood_lotus_heart"
  | "cave_sulphur"
  | "galena"
  | "glowcap"
  | "blind_cavefish"
  | "bat_leather"
  | "frost_opal"
  | "ice_whitefish"
  | "yak_wool"
  | "snow_leopard_pelt"
  | "ash_obsidian"
  | "ember_thistle"
  | "vulture_quill"
  | "blade_shard_relic"
  | "wyrm_ruby"
  | "fire_agate"
  | "dragonblood_resin"
  | "magma_eel"
  | "salamander_skin"
  | "abyss_onyx"
  | "ghost_lantern"
  | "abyss_shrimp"
  | "abyss_crab"
  | "gloom_moth_wing"
  | "night_pearl"
  | "thunder_garnet"
  | "bolt_ash"
  | "edelweiss"
  | "ibex_horn"
  | "storm_weasel_pelt"
  | "roc_crown_plume"
  | "cloud_mulberry"
  | "heaven_dew_lily"
  | "cloud_manta"
  | "flying_fish"
  | "crane_down"
  | "meteor_iron"
  | "star_sapphire"
  | "star_willow"
  | "moonflower"
  | "star_owl_feather"
  | "seal_bronze"
  | "relic_sandalwood"
  | "lingxiao_vine"
  | "immortal_matsutake"
  | "golden_arowana"
  | "pagoda_heartbeam"
  | "blank_jade";

/** weapon · armor (robe) · treasure (jade pendant) + Phase 9 slots. */
export type EquipSlot =
  | "weapon"
  | "armor"
  | "treasure"
  | "offhand"
  | "head"
  | "cape"
  | "hands"
  | "belt"
  | "legs"
  | "feet"
  | "ring";
/** Where gear is worn (two ring fingers). */
export type EquipPos = EquipSlot | "ring2";

export type GearRarity =
  | "Common"
  | "Spirit"
  | "Earth"
  | "Heaven"
  | "Immortal"
  | "Legendary";

export type ScrollKey =
  | "shieldTalisman"
  | "lightningScroll"
  | "bloodSeal"
  // Higher-tier fighting talismans (duel supplies: game/duelSupplies.ts)
  | "mountainWard"
  | "fiveThunderSeal"
  | "soulReaverSeal"
  | "heavenSwordEdict"
  | "breakTalisman"
  | "spiritArrayScroll"
  | "companionManual"
  | "gatherWard"
  | "insightScroll"
  | "meditationScroll"
  | "thunderWard"
  | "phoenixScroll"
  | "worldTreeScroll"
  // Life-skill depth: hunting talismans and higher-tier utility talismans
  | "huntersMark"
  | "ironBellWard"
  | "bountySeal"
  | "ashenBanner"
  | "nightVeilTalisman"
  | "thunderDrumTalisman"
  | "cloudIncense"
  | "starCompass"
  | "pixiuSeal"
  | "jianmuLadder"
  | "unwrittenEdict"
  // Regional specialties (src/data/regionSpecialties.ts)
  | "spec_bamboo_hollows"
  | "spec_misty_thickets"
  | "spec_ironback_ravine"
  | "spec_lotus_marshes"
  | "spec_coldiron_caverns"
  | "spec_frostveil_steppe"
  | "spec_ashen_wastes"
  | "spec_wyrm_trench"
  | "spec_abyss_underways"
  | "spec_roc_peaks"
  | "spec_cloud_sea"
  | "spec_starfall_ruins"
  | "spec_relic_ruins"
  | "spec_unwritten_edge";

export type { SkillsState } from "./skills";

export type StewardStationId =
  | "garden"
  | "mining"
  | "wilds"
  | "workshop";

export interface ResourceDef {
  key: ResourceKey;
  name: string;
  category: "Ore" | "Timber" | "Monster" | "Arcane" | "Herb" | "Fish" | "Meat" | "Treasure";
  /** 1-8. Original materials use 1-4. */
  tier: number;
  desc: string;
  color: string;
}

export interface GatheringNodeDef {
  id: string;
  skill: GatheringSkillId;
  name: string;
  reqLevel: number;
  /** Optional cultivation realm needed (index into REALMS). */
  reqRealm?: number;
  durationMs: number;
  xp: number;
  primaryDrop: { key: ResourceKey; min: number; max: number };
  bonusDrop?: { key: ResourceKey; chance: number; min: number; max: number };
  /** Extra drop rolls (meat, garden seeds/herbs, stones…). */
  extraDrops?: import("./skills").DropRoll[];
  /** Rare find chance for the skill's rare treasure (per action). */
  rareChance?: number;
  desc: string;
  /** One of a region's extra spots for this craft (skills/secondSpots.ts), not its main one. */
  secondSpot?: boolean;
  /** A region's rare hidden spot: opens late, slow, one treasure per action. */
  hiddenSpot?: boolean;
}

export interface GearStats {
  power: number;
  qiPerSecBonus: number;
  tapQiBonus: number;
  breakBonus: number;
  critChanceBonus: number;
  lifestealPct: number;
  spoilsPct: number;
  /** Phase 9 hunting stats. `attack` counts fully only in the gear's own style. */
  attack?: number;
  defense?: number;
  hp?: number;
}

export type GearAffixStat = "attack" | "defense" | "hp" | "critChanceBonus" | "lifestealPct" | "spoilsPct" | "qiPerSecBonus" | "breakBonus" | "power";
/** A random bonus stat rolled when gear is made. */
export interface GearAffix {
  stat: GearAffixStat;
  value: number;
}

export interface GearInstance {
  uid: string;
  recipeId: string;
  name: string;
  slot: EquipSlot;
  tier: number;
  rarity: GearRarity;
  temperLevel: number;
  affinityTag?: string;
  stats: GearStats;
  createdAt: number;
  /** Phase 9: weapon style, hunting-ground gear line (zone index) for set bonuses, random bonus stats. */
  style?: import("./martial").CombatStyle;
  line?: number;
  affixes?: GearAffix[];
  legendary?: boolean;
  /** A masterwork (data/masterworks.ts): its own name is `name`; this is the recipe's plain name. */
  baseName?: string;
  /** A masterwork's line of lore. */
  masterLore?: string;
  /** Kept: never smelted or fused (game/gearSmelt.ts). Optional: older saves have none. */
  locked?: boolean;
}

export interface ForgeRecipeDef {
  id: string;
  name: string;
  slot: EquipSlot;
  tier: number;
  minForgeLevel: number;
  reqSkillLevel: number;
  /** If set, blueprint must first be learned/bought in this city ID. */
  cityExclusive?: string;
  xp: number;
  costStones: number;
  materials: Partial<Record<ResourceKey, number>>;
  baseStats: GearStats;
  affinityTag: string;
  desc: string;
  /** Phase 9: weapon style; hunting-ground gear line (zone index); legendary artifacts drop only. */
  style?: import("./martial").CombatStyle;
  line?: number;
  dropOnly?: boolean;
  legendary?: boolean;
  /** A Son of Destiny's Fated Relic: the realm whose first conquest gives it (data/martial/campaignRelics.ts). */
  relicOf?: string;
  /** A piece of a realm maiden's regalia (data/martial/regalia.ts): the realm, and its rank (1-3). */
  regaliaOf?: string;
  regaliaRank?: number;
}

export interface ScrollDef {
  /** Effect of newer scrolls (used from the Bag). */
  effect?: import("./skills").ConsumableEffect;
  key: ScrollKey;
  name: string;
  kind: "combat" | "utility" | "companion";
  minWorkshopLevel: number;
  reqSkillLevel: number;
  xp: number;
  materials: Partial<Record<ResourceKey, number>>;
  costStones: number;
  desc: string;
}

export interface SecretGroveDef {
  id: string;
  name: string;
  tierLabel: string;
  enemyName: string;
  recommendedPower: number;
  /** The Combat Level it is built for (the Martial overhaul; game/combatMath.ts). */
  recommendedLevel?: number;
  enemyMaxHp: number;
  enemyAtk: number;
  minGateLevel: number;
  rewardStones: number;
  drops: { key: ResourceKey; min: number; max: number; chance: number }[];
  gearDropChance: number;
  gearDropTier: number;
  desc: string;
}

export type ActiveIdleTask = GatherTask | import("./martial").HuntTask | WalkTask;

/** Walking the Spirit Walk while you do other things or are away (game/walkEngine.ts). */
export interface WalkTask {
  kind: "walk";
  progressMs: number;
}

export interface GatherTask {
  kind: "gather";
  nodeId: string;
  progressMs: number;
}

export type StoryObjectiveType =
  | "realm"
  | "power"
  | "building"
  | "recruited"
  | "forged"
  | "scribed"
  | "brewed"
  | "harvested"
  | "meditates"
  | "chats"
  | "conquered"
  | "groves"
  | "gather_level"
  | "affection"
  /** Phase 8: total layers climbed = realmIndex × 9 + layer (e.g. Golden Core layer 5 = 5×9+5 = 50). */
  | "layer"
  | "acupoints"
  /** Sum of all twelve life-skill levels. */
  | "life_total"
  /** Heart Demon trials passed. */
  | "heart_demons"
  /** Affection with one companion (targetId = companion id). */
  | "bond"
  /** A story flag is set (targetId = flag); target 1. */
  | "flag"
  /** Combat Level (World › Hunt). */
  | "combat_level"
  /** Bond scenes shared, all companions together (targetId = one companion's only). */
  | "bond_scenes"
  /** A system tried once (targetId = a StoryDeed, game/storyUnlocks.ts): the do-it task of a scene that opens it. */
  | "did";

/** One condition of a story scene. `more` (small deeds only: storyQuests REACHED_GOALS): it also asks this much progress made since the scene began
 *  (the target becomes the larger of the two), so a goal already passed still asks something when it is reached. */
export interface StoryCondition {
  objectiveType: StoryObjectiveType;
  target: number;
  targetId?: string;
  more?: number;
}

export interface MainStoryChoice {
  /** What you do (no path tag: the seal shows the path from `type`). Older text may still start with "[Immortal] ". */
  label: string;
  type: "right" | "demon" | "neutral";
  r: number;
  d: number;
  fame?: number;
  infamy?: number;
  influence?: number;
  setFlag?: string;
  outcomeText: string;
}

export interface MainStoryBeatDef {
  id: string;
  title: string;
  narrator: string;
  objectiveLabel: string;
  objectiveType: StoryObjectiveType;
  target: number;
  targetId?: string;
  rewardInsight: number;
  rewardStones: number;
  rewardHerbs?: Partial<Record<CropKey, number>>;
  rewardSeeds?: Partial<Record<CropKey, number>>;
  rewardResources?: Partial<Record<ResourceKey, number>>;
  rewardScrolls?: Partial<Record<ScrollKey, number>>;
  rewardPills?: Partial<Record<PillKey, number>>;
  choices?: MainStoryChoice[];
  /** Progress asked since the scene began, on top of the target (StoryCondition.more). */
  more?: number;
  /** Extra conditions that must also be met (shown as part of the objective label). */
  also?: StoryCondition[];
  /** Systems this scene brings into a story-led game (game/storyUnlocks.ts): they open as the scene begins. */
  opens?: import("../game/storyUnlocks").StoryFeature[];
  /** A scene that teaches a system: it needs no rest after the last scene. */
  quick?: boolean;
  /** The narration as an earlier choice left things: the first whose flag is set replaces `narrator`. */
  variants?: { flag: string; narrator: string }[];
}

export interface MainStoryChapterDef {
  id: string;
  chapterNum: number;
  title: string;
  realmTheme: string;
  unlockSummary: string;
  beats: MainStoryBeatDef[];
}

export interface CompanionBondStepDef {
  id: string;
  title: string;
  chapterTheme?: "arrival" | "duty" | "courtyard" | "crisis" | "covenant";
  storyPrompt: string;
  completionReply: string;
  innerThought: string;
  reqAffection: number;
  reqTrust?: number;
  reqStones?: number;
  reqHerbs?: Partial<Record<CropKey, number>>;
  reqResources?: Partial<Record<ResourceKey, number>>;
  reqScrolls?: Partial<Record<ScrollKey, number>>;
  reqPills?: number;
  reqIncense?: number;
  reqPower?: number;
  reqForgedCount?: number;
  rewardInsight: number;
  rewardStones: number;
  affGain: number;
  trustGain: number;
  aweGain?: number;
  xpBonus?: { skill: IdleSkillId; amount: number };
  setFlag?: string;
  /** The step as it reads once a story flag is set (first set flag wins; fields left out keep the text above). */
  variants?: import("./companionStory").BondStepVariant[];
}

export interface CompanionBondQuestDef {
  companionId: string;
  title: string;
  subtitle: string;
  steps: CompanionBondStepDef[];
}

export interface StoryDispatchEvent {
  id: string;
  defId: string;
  title: string;
  subtitle: string;
  category: "companion" | "sect" | "wilds" | "rival";
  speakerId?: string;
  text: string;
  choices: EncounterChoice[];
  triggeredAt: number;
}

export interface StoryCounters {
  meditates: number;
  forged: number;
  scribed: number;
  brewed: number;
  harvested: number;
  chats: number;
  groves: number;
  /** Pavilion gatherings hosted (the Host's robes in the Wardrobe). Optional: older saves. */
  gatherings?: number;
  /** Crafted units that failed (burnt, spoiled, smudged: data/skills/failure.ts). Optional: older saves. */
  failedCrafts?: number;
}

/** A story moment waiting to be shown: a region's gathering moment, or a masterwork just forged. */
export type PendingMoment =
  | { kind: "gather"; region: number; nodeId: string }
  | { kind: "masterwork"; gearUid: string }
  | { kind: "hall"; buildingId: string }
  /** A hall reached a new look (game/hallStages.ts): its painting and a gift of Dao Insight. */
  | { kind: "hallStage"; buildingId: string; stage: number }
  /** Hours worked side by side at a companion's favoured craft (game/workTogether.ts): scene 0 or 1. */
  | { kind: "work"; companionId: string; index: number }
  /** A treasure trail's casket, opened (game/trails.ts: the casket is in GameState.trails). */
  | { kind: "trail" }
  /** A venture's delivery with gear or a note in it (game/ventureReturns.ts): its parcel in the inbox. */
  | { kind: "parcel"; itemId: string };

export interface GameState {
  realmIndex: number;
  qi: number;
  stones: number;
  day: number;
  righteous: number;
  demon: number;
  breakBonus: number;
  /** Legacy meridian ranks (pre-Phase 8). Converted into opened acupoints on load; always 0 afterwards. */
  meridianLevel: number;
  insightPoints: number;
  /** Dao Insight the Archive's desk has yielded today (game/study.ts: a daily measure). */
  studyInsight?: { day: string; n: number };
  boughtInsight: number;
  skills: Record<string, number>;
  maidenQuests: Record<string, number>;
  companionQuests: Record<string, number>;
  /** When each companion's latest tale chapter was finished (ms): the next one opens after a rest (game/taleRest.ts). */
  taleFinishedAt?: Record<string, number>;
  /** Keepsakes given by tales ("tale:<id>", chapter IV) and court tales ("court:<id>", sworn): game/taleKeepsake.ts. */
  taleKeepsakes?: string[];
  recruitProgress: Record<string, number>;
  storyChapterIndex: number;
  storyBeatIndex: number;
  /** A game begun after the story-led restructure: tabs and systems open as the tale reaches them
   *  (game/storyUnlocks.ts). Unset on older saves, which keep everything open. */
  storyLed?: boolean;
  /** The beat order the story indices refer to (2 = story-led chapters; unset = the order before, mapped on load). */
  storyVersion?: number;
  /** Story-led parts a save had open before a later version moved their scene further on (they stay open). */
  storyKept?: string[];
  pendingDispatches: StoryDispatchEvent[];
  seenDispatchIds: string[];
  counters: StoryCounters;
  /** Petitions granted (data/petitions.ts ids: game/petitions.ts). Optional: older saves. */
  petitionsDone?: string[];
  /** Gazetteer chapters sealed per region (zone id → 0–3: game/gazetteers.ts). Optional: older saves. */
  gazetteers?: Record<string, number>;
  /** Insight Lanterns to light for experience in a skill of your choice (game/lanterns.ts). Optional: older saves. */
  lanterns?: { insight?: number; great?: number };
  sectStyle: SectStyleId;
  activeTechniqueId: string;
  unlockedTechniques: string[];
  /** Seconds spent cultivating with each technique (drives the mastery level shown on technique cards). */
  techniqueMastery: Record<string, number>;
  /** How many times each companion's chat has been opened; picks the rotating illustration. */
  companionArtRotation: Record<string, number>;
  buildings: Record<string, number>;
  selectedSeed: CropKey;
  /** The Herb Terrace master's mandate: seeds she replants, also while you are away (game/gardenMandate.ts). */
  gardenMandate?: { seeds: CropKey[]; /** What the Keeper plants: the lowest stock, the list, or the selected seed. */ plan?: "low" | "list" | "one" };
  seeds: Record<CropKey, number>;
  herbs: Record<CropKey, number>;
  pills: Record<PillKey, number>;
  resources: Record<ResourceKey, number>;
  scrolls: Record<ScrollKey, number>;
  /** Regional specialties written at least once (keys); each adds its permanent bonus. Optional: old saves. */
  specialtiesMade?: string[];
  skillXp: Record<IdleSkillId, number>;
  activeTask: ActiveIdleTask | null;
  /** Seek Fate draws left and when they were last counted (game/fateCharges.ts). */
  /** The epilogue has been opened (after an ending); until then the next-step card points to it. */
  epilogueSeen?: boolean;
  /** The Sovereign's household: Principal Consort, Imperial Concubines, a wedding under way (game/household.ts). */
  household?: import("../game/household").HouseholdState;
  /** Each station craft's speciality: the way picked at Lv.25 (t1) and at Lv.60 (t2) (game/speciality.ts). */
  specialities?: import("../game/speciality").SpecialityPicks;
  /** Each woman's dream, the life after max affection (game/dreams.ts), by companion id. */
  dreams?: Record<string, import("../game/dreams").DreamProgress>;
  /** Each companion's turn from the Script's part to your side, by companion id (game/unwritten.ts). */
  unwritten?: Record<string, import("../game/unwritten").UnwrittenProgress>;
  /** The women whose Unwritten night you have spent (game/unwrittenNights.ts), by companion id. */
  unwrittenNights?: string[];
  /** The Concord of Thrones (game/concord.ts): the realm maidens’ scenes together. */
  concord?: import("../game/concord").ConcordState;
  /** Companions coming to you (game/callings.ts): what has come, what is remarked on, a craft's invitation boost. */
  callings?: import("../game/callings").CallingsState;
  /** The one who has come to you, waiting for your answer (CallingCard). */
  pendingCalling?: import("../game/callings").PendingCalling | null;
  /** Under your shadow (game/shadow.ts): threats to those you protect, settled by your strength. */
  shadow?: import("../game/shadow").ShadowState;
  /** The Shadow Hall's informants (game/shadowNet.ts): when their days of watching were last counted. */
  shadowNet?: { at?: number };
  /** The Inner Pavilion's burners (game/pavilion.ts): when their days of incense were last counted. */
  pavilion?: { at?: number };
  /** The newest word of you already looked at (game/rumours.ts; the Abode's slip shows a dot past it). */
  rumoursSeen?: number;
  /** Times a companion sought you out (answered visit cards), newest last; kept out of her conversation. */
  visitLog?: Record<string, { text: string; thought?: string; at: number }[]>;
  /** The path each companion is guided on, set once (game/heartPath.ts). */
  heartPath?: Record<string, "light" | "shadow">;
  /** The day (dateKey) each companion was last guided: once a day. */
  trainedOn?: Record<string, string>;
  /** Journal › Messages (game/inbox.ts): dream notes, court letters, newly unlocked things. */
  inbox?: import("../game/inbox").InboxItem[];
  /** A spirit-root roll made but not yet accepted (fate's answer is final, even across a restart). */
  rootRoll?: import("./cultivation").SpiritRoot[];
  /** Halls restored while another moment was waiting: their memories come next. */
  hallMemoryQueue?: string[];
  /** Points added to the next breakthrough by earlier failures (reset on success). */
  breakPity?: number;
  /** Endings reached in any life (each pays its Dao Marks once; game/daoMarks.ts). */
  endingsSeen?: string[];
  fateCharge?: { have: number; at: number };
  /** Where each of the current story scene's goals stood when the scene began (data/storyQuests.ts syncStoryBase):
   *  `key` names the scene (beat id # life), `at` holds the values by condition, `stones` the Stones the scene promised
   *  when it began (they follow your income, and the number shown used to change before it was paid). Optional: older
   *  saves have none. */
  storyBase?: { key: string; at: Record<string, number>; stones?: number };
  /** When the last main story scene was written: the next one waits a rest after it (data/storyQuests.ts storyRestLeft). */
  storyBeatAt?: number;
  /** Realm Qi totals the save's Qi was measured against (1 = Dec 2026 recalibration). */
  realmQiRev?: number;
  /** Sect day each conquered realm was last patrolled (a return campaign: once a day, stones only). */
  patrolDays?: Record<string, number>;
  /** Hall appointments already rewarded, as "hallId:companionId" (the bond reward is paid once per pair). */
  hallAppointments?: string[];
  /** Sect day on which a hall petition was last asked for (one extra per day; the daily one comes by itself). */
  petitionAskedDay?: number;
  /** Regions whose gathering moment has happened (data/gatheringLore.ts). */
  gatherMomentsSeen?: number[];
  /** A moment waiting to be shown (game/gatheringLore.ts, data/masterworks.ts). */
  pendingMoment?: PendingMoment;
  /** Treasure trails: sealed slips held, the trail being followed, caskets opened (game/trails.ts). Optional: older saves. */
  trails?: import("../game/trails").TrailState;
  inventoryGear: GearInstance[];
  protagonistGear: Partial<Record<EquipPos, string>>;
  companionGear: Record<string, Partial<Record<EquipSlot, string>>>;
  stewards: Partial<Record<StewardStationId, string>>;
  discoveredIds: string[];
  samsaraCount: number;
  daoMarks: number;
  plots: PlotState[];
  activeEvent: Encounter | null;
  log: string[];
  companions: Companion[];
  partyIds: string[];
  activeMissions: ActiveMission[];
  activeCombat: CombatState | null;
  conqueredRealms: string[];
  destroyedRealms: string[];
  recruitedRulers: string[];
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  domainBenefitCooldowns: Record<string, number>;
  fame: FameState;
  protagonist: ProtagonistProfile;
  dailyQuests: DailyQuest[];
  chatHistory: Record<string, ChatMessage[]>;
  gathering: GatheringSession | null;
  livingEvents: SectPulseEvent[];
  storyFlags: string[];
  /** Chapters whose heirloom has been given (game/storyHeirloom.ts). Optional: older saves have none. */
  storyHeirlooms?: string[];
  /** Main-story scenes completed, with the choice made (index into the beat's choices), for the
   *  Chronicle. Optional: old saves (their earlier scenes are rebuilt from where the story stands). */
  storyLog?: { beatId: string; choice?: number; at: number }[];
  /** Main-story scenes opened in the story scroll (a companion the story introduces arrives once hers is read). */
  storyBeatsSeen?: string[];
  aiFreshProse: boolean;
  gatheringAiProse?: boolean;
  spiritWalkSteps?: number;
  activeWalkEvent?: SpiritWalkEncounter | null;
  /** Who walks the ridge with you (a companion id; none walks alone). Half the encounters are then with them. */
  walkWith?: string;
  /** The stride of the last ridge encounter: the next one comes some strides later. */
  walkLastEncounterAt?: number;
  /** Walk moments seen (stories told, paintings shown), so the untold and unshown come first. */
  walkSeen?: string[];
  /** The road you are on (game/walkEngine.ts); none on the ridge. */
  walkJourney?: WalkJourney | null;
  /** Li walked with each companion, and the milestones reached (“cid:li”). */
  walkTogether?: Record<string, number>;
  walkMilestones?: string[];
  /** The Road journal. */
  walkFinds?: WalkFinds;
  /** Finds that settled themselves on the road (Auto, walking while away). */
  walkDigest?: WalkDigest;
  /** Encounters waiting on the road (walking while away, or two at once). */
  walkQueue?: SpiritWalkEncounter[];
  /** Tales of the road: companions' moments that came on Auto or while away, kept to read whenever you like. */
  walkTales?: SpiritWalkEncounter[];
  /** The mood of the walk: which of their scenes come first. */
  walkMood?: WalkMood;
  /** Running timed actions (one per station). See data/timedActions.ts */
  jobs: import("../data/timedActions").TimedJob[];
  /** Halls waiting for the builders, in order (game/buildQueue.ts); each is paid for when its work starts. */
  buildQueue?: string[];
  /** Builder crews hired beside the first, for good (game/buildQueue.ts CREW_COSTS). */
  builderCrews?: number;
  /** The Forge smelts spares up to this grade once the racks fill (game/standingOrders.ts). Absent: never. */
  autoSmelt?: GearRarity;
  /** What each crafting station makes by itself while its hands are free (game/standingCraft.ts). */
  standingCraft?: import("../game/standingCraft").StandingCrafts;
  /** Breakthrough failure injury: Qi gain is slowed until this timestamp. */
  injuryUntil?: number;
  /** Real-world date (YYYY-MM-DD) the daily mandates were last refreshed. */
  lastMandateRefresh?: string;
  /** Daily gift quota per companion (max 2 tailored gifts per companion per sect day). */
  companionGiftQuota?: Record<string, { day: number; count: number }>;
  /** Gift keys tried with each companion: her loved / liked gifts show only once tried (giftKnowledge.ts). */
  giftsTried?: Record<string, string[]>;
  /** Gifts given to each companion in all (seeds her reply, so the same gift twice gets a new answer). */
  giftsGiven?: Record<string, number>;
  /** Her bond scenes shared so far and when the latest one played (real ms; game/bondPacing.ts). */
  bondSceneAt?: Record<string, { count: number; at: number }>;
  /** Real day ("2026-12-09") a sovereign's court-quest step was last done, per companion: one a day. */
  maidenQuestDay?: Record<string, string>;
  /** Completed scripted story episodes and last completed sect day per companion. */
  companionStoryProgress?: Record<
    string,
    {
      lastCompletedEpisodeDay: number;
      lastCompletedAt?: number;
      /** Their talks' own clock, which runs behind when you have been away: what they saved up (game/socialClock.ts). */
      restFrom?: number;
      completedEpisodes: string[];
      /** A talk left half-way: which one, how many of its parts are answered, and the replies used. */
      inEpisode?: { id: string; step: number; used: string[] };
    }
  >;
  /** Entwined Fates: questlines between two companions (arc id → progress). */
  pairArcs?: Record<string, PairArcProgress>;
  /** Gallery pictures shown to the player at least once (paths; see src/game/artSeen.ts). */
  seenArt?: string[];
  /** How many of each item you have ever gathered, made or found ("<kind>:<id>"), for its lore (game/itemTally.ts). */
  itemTally?: Record<string, number>;
  /** The lore notes read per item (0-2), so a newly opened one is marked in the Bag. */
  itemLoreSeen?: Record<string, number>;
  /** The annals of your reign, for the Chronicle (src/game/reign.ts). Optional: begins when a save first loads. */
  reign?: import("../game/reign").ReignState;
  /** Memories of earlier lives, saved at each Samsara (newest last). */
  pastLives?: PastLife[];
  /** Living Together progress per companion (see src/game/livingTogether.ts). */
  living?: Record<string, import("../game/livingTogether").LivingProgress>;
  /** Real-day counters for court whispers and companion messages (see src/game/socialClock.ts). */
  socialDay?: { date: string; whispers: number; observed: number; messages: number; rumors?: number; sought?: number; lastMessageAt?: number };
  /** Recently seen random events (Seek Fate, Spirit Walk…), so they don't come back too soon. */
  recentEventIds?: string[];
  /** First-time feature cards already shown, and when the last one was. */
  seenDiscoveries?: string[];
  lastDiscoveryAt?: number;
  /** Court patronage: tiers funded per companion venture (0–3). */
  patronage?: Record<string, number>;
  /** Court patronage: each funded venture's deliveries and trouble (game/patronage.ts). */
  ventures?: Record<string, import("./patronage").VentureState>;
  /** The Throne Audience: office holders, the daily audience, rulings heard, region Order (game/throne.ts). */
  throne?: import("./throne").ThroneState;
  /** Crowned Favorite Consort / Lady inside the Inner Court */
  favoriteCompanionId?: string | null;
  /** Companion IDs with unread proactive doorstep whispers/notes */
  unreadCompanionIds?: string[];
  /** A companion's spontaneous visit waiting to be shown as its own card (one at a time). */
  pendingVisit?: import("../components/companions/VisitCard").PendingVisit | null;
  /** The seasons (game/seasons.ts): the last season greeted (its week), Lantern Festivals taken, Season's Eves shared. */
  seasons?: {
    greeted?: number;
    festivals?: { week: number; id: string; wish: 0 | 1 | 2; at?: number }[];
    nights?: { week: number; id: string; season: import("../data/seasons/types").Season; answer?: number; at?: number }[];
  };
  /**
   * Companions' short notes after a big moment (breakthrough, guardian beaten, home again). Shown as its
   * own pop-up and kept on the Cultivate dashboard, never dropped into a chat log where it could bury a waiting talk.
   */
  companionWord?: import("../game/livingTogether").CompanionWord | null;
  /** Free talk threads per companion (src/ai/freeTalk.ts): kept apart from the story chat. */
  freeTalk?: Record<string, import("../ai/freeTalk").FreeTalkMessage[]>;
  /** Group Free talk threads, keyed by the members' ids (src/ai/groupTalk.ts). */
  groupTalk?: Record<string, import("../ai/freeTalk").FreeTalkMessage[]>;
  /** Her running summary of earlier free talks (older than the word-for-word window). */
  freeTalkMemory?: Record<string, import("../ai/freeTalk").FreeTalkMemory>;
  /** Notes each companion has already sent (so she never repeats one). */
  saidNotes?: Record<string, string[]>;
  /** Inner Circle: up to five pinned companions who get priority for visits, notes and badges. */
  innerCircle?: string[];
  /** Secret-Realm Expeditions (game/expeditions.ts). */
  expeditions?: import("../game/expeditions").ExpeditionState;
  /** Sect Bounties board (game/bounties.ts). */
  bounties?: import("../game/bounties").BountyState;
  /** Last real-day ("Mon Nov 23 2026") each companion sent a reaction note: at most one per companion per day. */
  reactionDay?: Record<string, string>;
  lastReachOutAt?: number;
  lastPulseAt?: number;
  /** Phase 6: World travel, cities, campaigns & realm outposts */
  currentLocationId: string;
  activeTravel: TravelState | null;
  unlockedRecipes: string[];
  completedSideQuests: string[];
  activeCampaign: CampaignState | null;
  realmOutposts: Record<string, RealmOutpostProgress>;
  /** Phase 7: life skills & inner arts (mastery, tools, dishes, buffs, pets, blessings…). */
  lifeSkills: import("./skills").SkillsState;
  /** Scenes you have seen (court scenes, invitations): how often and when last, so they rest before repeating. */
  sceneLog?: Record<string, { count: number; last: number }>;
  /** Her book (game/companionBook.ts): when each story event happened (companion id → event key → time). */
  bookLog?: Record<string, Record<string, number>>;
  /** Her book: the notes and letters she left you, kept for good (the visit log and inbox only keep the latest). */
  bookNotes?: Record<string, import("../game/companionBook").BookNote[]>;
  /** Her book's journal: choices that moved her, rifts and amends, gifts, days together, court scenes, gatherings. */
  bookJournal?: Record<string, import("../game/bookJournal").JournalEntry[]>;
  /** Your reply in each part of each talk you finished (talk id → option ids), for her book. */
  talkReplies?: Record<string, string[]>;
  /** How the court took your latest story choice (shown on the Dao Path until dismissed). */
  lastReactions?: { flag: string; at: number; reactions: { companionId: string; affection: number; line: string; strain?: boolean }[] } | null;
  /** Phase 9: the Martial Path (hunting grounds, bestiary, loadouts). */
  martial?: import("./martial").MartialState;
  /** The Collection Log (game/collectionLog.ts). Optional: older saves start with an empty log. */
  collection?: import("../game/collectionLog").CollectionState;
  /** Domain courts you have visited / sworn / married into (realm id → progress). */
  domainCourts?: Record<string, DomainCourtProgress>;
  /** The Tales of the Reign (game/reignTales.ts). */
  reignTales?: import("../game/reignTales").ReignTaleState;
  /** What you are making with each companion (game/undertakings.ts), by companion id. */
  undertakings?: Record<string, import("../game/undertakings").UndertakingProgress>;
  /** What you have talked of when you went to each companion, and the small thing they asked (game/visits.ts). */
  visits?: Record<string, import("../game/visits").VisitProgress>;
  /** What you carry between your people (game/ties.ts). */
  ties?: import("../game/ties").TiesState;
  /** What was said while they worked beside you (game/workTalk.ts), by companion id. */
  workTalk?: Record<string, import("../game/workTalk").WorkTalkProgress>;
  /** What the Abode suggested today and you have done or put by (game/tonight.ts). */
  tonight?: import("../game/tonight").TonightState;
  /** The game table with each companion (game/gameTable.ts). */
  tables?: Record<string, import("../game/gameTable").TableProgress>;
  /** Gate visitors who have arrived (companion id → time). Visitors trickle in one at a time. */
  gateArrivals?: Record<string, number>;
  /** Phase 8: layers, spirit roots, meridians, seclusion, toxicity, Dao Heart… */
  cultivation: import("./cultivation").CultivationState;
  /** Assigned Companion Hall Masters overseeing each restored Sect Hall */
  buildingMasters?: Record<string, HallMasterAssignment>;
  /** Active petition from a Companion requesting to oversee a specific Sect Hall */
  activeHallPetition?: HallPetition | null;
  lastTickAt: number;
}

export interface PairArcProgress {
  /** Steps completed. */
  step: number;
  /** When the last step was completed (steps rest before the next one opens). */
  lastAt: number;
  /** Choice index taken at each step. */
  choices: number[];
  /** Outcome text of the latest step, shown until the next one. */
  lastOutcome?: string;
}

/** What the soul remembers of a past life (Samsara). */
export interface PastLife {
  cycle: number;
  /** Per companion: how close you were. */
  bonds: Record<string, { affection: number; recruited: boolean; elevated: boolean; wed: boolean }>;
  /** Story flags of that life (who you spared, harvested, married…). */
  flags: string[];
  /** Highest main-story chapter reached (1-based). */
  chapter: number;
  /** The ending written in that life, and how close each companion ended (so its epilogue can be re-read). */
  ending?: string;
  endingTiers?: Record<string, string>;
}

export interface DomainCourtProgress {
  visits: number;
  lastVisitAt: number;
  pact: boolean;
  wed: boolean;
  newsRead: string[];
  /** Petition currently before the court (id), shown after holding court. */
  openPetition?: string | null;
  resolvedPetitions: string[];
  /** Last scene played at court (greeting + report, pact, wedding…), shown until the next one. */
  lastScene?: { title: string; text: string } | null;
  /** A court just held (game/realmHall.ts holdCourt): her greeting, the news, and the tribute waiting to be claimed. */
  pendingCourt?: {
    greeting: string;
    stones: number;
    resourceKey?: string;
    resourceQty?: number;
    favour: number;
    insight?: number;
    news?: { title: string; text: string };
    /** Affection she gives for having missed you. */
    missed?: number;
  } | null;
  /** Growth greetings already played (ids, see DomainCourtDef.growthGreetings). */
  growthSeen?: string[];
  /** Her hall (game/realmHall.ts): her favour to spend on her realm's regalia, and all ever earned. */
  favour?: number;
  favourEarned?: number;
  /** Notes read at each place of her realm (place id → 1-3). */
  placesRead?: Record<string, number>;
  /** Things she has told you about (topic ids). */
  topicsHeard?: string[];
  /** The last stroll through her realm with her, and the strolls taken (ids). */
  strollAt?: number;
  strollsTaken?: string[];
  /** Her nights in her chambers spent with you (data/realmNights ids). */
  nightsSeen?: string[];
  /** Chi Yue after her ledge night: "then" when she wears the face from before the grey (game/realmHall.ts faceOf). */
  face?: "then";
}

export interface HallMasterAssignment {
  companionId: string;
  mode: "asked" | "ordered";
  assignedDay: number;
}

export interface HallPetition {
  id: string;
  companionId: string;
  buildingId: string;
  pitch: string;
  rewardStones: number;
  rewardQiPct: number;
  affBonus: number;
  aweBonus: number;
}

export interface AlignmentInfo {
  label: string;
  type: AlignmentType;
}

export interface TravelState {
  targetId: string;
  kind: "sect" | "city" | "realm";
  startedAt: number;
  endsAt: number;
}

export interface MerchantStockItem {
  id: string;
  kind: "resource" | "herb" | "seed" | "pill" | "scroll" | "tool";
  itemKey: string;
  name: string;
  qty: number;
  costStones: number;
  desc: string;
}

export interface WorldSideQuestDef {
  id: string;
  npcName: string;
  title: string;
  prompt: string;
  reqStones?: number;
  reqResources?: Partial<Record<ResourceKey, number>>;
  reqHerbs?: Partial<Record<CropKey, number>>;
  reqPills?: Partial<Record<PillKey, number>>;
  rewardStones?: number;
  rewardInsight?: number;
  rewardRenown?: number;
  rewardInfluence?: number;
  rewardResources?: Partial<Record<ResourceKey, number>>;
  rewardPills?: Partial<Record<PillKey, number>>;
  completionLine: string;
}

export interface WorldNpcDef {
  id: string;
  name: string;
  title: string;
  greeting: string;
  lore: string;
  rumor: string;
  rumorRealmId?: string;
  quest?: WorldSideQuestDef;
}

export interface CityDef {
  id: string;
  name: string;
  subtitle: string;
  travelSec: number;
  minGateLevel: number;
  minRealmIndex?: number;
  accentColor: string;
  desc: string;
  /**
   * Later descriptions (Session 6): the last one whose gate holds replaces `desc`, so a city moves on
   * after its chapter. `minChapter` is 1-based; `flag` needs a story flag.
   */
  descLater?: { minChapter?: number; flag?: string; text: string }[];
  exclusiveRecipeId: string;
  exclusiveRecipeCost: number;
  exclusiveTechniqueId: string;
  exclusiveTechniqueCost: number;
  merchantName: string;
  merchantGreeting: string;
  merchantStock: MerchantStockItem[];
  npcs: WorldNpcDef[];
}

export interface CampaignPrepSpec {
  /** No longer read: the tier is the boss's (its Combat Level's tier: worldData.evaluateCampaignPrep). */
  minGearTier?: number;
  /** How many worn pieces (of twelve slots) must be of that tier or better. */
  minGearPieces?: number;
  /** Dishes of your chosen provision in the bag (they heal you in the duel). */
  minDishes: number;
  minPills: number;
  minScrolls: number;
}

export interface CampaignChoiceOutcome {
  label: string;
  hint: string;
  tone: "tactical" | "martial" | "mystic" | "risky";
  reqPill?: PillKey;
  reqScroll?: ScrollKey;
  reqPowerRatio?: number;
  /** Influence spent on this choice (the court favours a Sovereign can call in). */
  reqInfluence?: number;
  hpDeltaPct?: number;
  bossAtkWeakenPct?: number;
  bossHpDamagePct?: number;
  heroAtkBuffPct?: number;
  bonusStones?: number;
  fame?: number;
  dread?: number;
  resultText: string;
}

export interface CampaignStageDef {
  stageNum: 1 | 2;
  title: string;
  subtitle: string;
  narrative: string;
  choices: CampaignChoiceOutcome[];
}

/** A campaign stage as it was fought (game/campaignSkirmish.ts), played back before the march goes on. */
export interface CampaignSkirmish {
  at: number;
  stageIndex: number;
  /** The tactic chosen. */
  title: string;
  /** Squad health lost in the fight (before the tactic's own change). */
  loss: number;
  /** Squad health before and after the stage (the fight and the tactic together). */
  squad?: [number, number];
  lines: string[];
  /** Far above the campaign's level: the foe broke at once. */
  rout?: boolean;
}

export interface CampaignState {
  realmId: string;
  stageIndex: number; // 0 = Stage 1, 1 = Stage 2, 2 = Stage 3 (Boss duel)
  preparedScore: number; // 0..4 checks passed
  unpreparedPenalty: boolean;
  heroHpPct: number; // 35..120 carried into boss duel
  heroAtkBuffPct: number; // 0..30 bonus power into boss duel
  bossWeakenPct: number; // 0..35 boss atk & hp reduction
  bonusStones: number;
  stageLog: string[];
  /** The last stage fought, for its playback. */
  skirmish?: CampaignSkirmish;
}

export interface RealmOutpostProgress {
  active: boolean;
  progressMs: number;
  totalCycles: number;
}

export interface RealmOutpostDef {
  realmId: string;
  travelSec: number;
  outpostName: string;
  gatherCycleSec: number;
  primaryDrop: { key: ResourceKey; qty: number };
  secondaryDrop?: { kind: "resource" | "herb"; key: string; qty: number; chance: number };
  merchantName: string;
  merchantStock: MerchantStockItem[];
  npcs: WorldNpcDef[];
}



