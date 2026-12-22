// Per-companion story packs: everything that makes one companion unique (age, origin, voice,
// relationships, arrival scene, recruit steps, personal bond quest, milestone scenes, idle thoughts).
// Written to match docs/STORY_BIBLE.md. Packs live in src/data/companions/*.ts and override the
// generic text in companionsRoster.ts / guidedDialogue.ts / storyQuests.ts.

import type {
  AlignmentType,
  CompanionBondQuestDef,
  DialogueOption,
  InterRomanceLink,
  MilestoneSceneDef,
  RecruitQuestStep,
  SectPulseChoice,
  SectPulseDialogueLine,
  SectPulseEvent,
} from "./game";

export type CompanionMaturity = "young" | "prime" | "mature" | "ancient";
export type CompanionNature = "pure" | "grey" | "wicked";
export type RelationKind = "sister" | "friend" | "rival" | "enemy" | "mentor" | "disciple" | "kin" | "liege" | "sworn" | "lover";

export interface CompanionRelation {
  id: string;
  kind: RelationKind;
  /** One line shown in her profile, e.g. "Taught her every pill she knows." */
  note: string;
}

/**
 * A recruit step as it reads once a story flag is set (e.g. how a main-story choice ended for her). The first
 * variant whose flag is set wins; the fields it leaves out keep the step's base text (src/game/stepVariants.ts).
 */
export interface RecruitStepVariant {
  flag: string;
  desc?: string;
  dialogueLine?: string;
  replyLine?: string;
  innerThought?: string;
}

/**
 * A tale step as it reads once a story flag is set (same rule as RecruitStepVariant). The flag `past_revealed`
 * (PAST_REVEALED) matches once the court knows who he was, for a step written twice: hinting before ch9_b6, open after.
 */
export interface BondStepVariant {
  flag: string;
  storyPrompt?: string;
  completionReply?: string;
  innerThought?: string;
}

/** The arrival scene as it reads once a story flag is set (first set flag wins). */
export interface ArrivalVariant {
  flag: string;
  text: string;
}

export interface CompanionStoryPack {
  id: string;
  /** Real age in years (all romanceable companions are adults). */
  age: number;
  /** Shown in the profile, e.g. "19", "Looks 35 · 230 years", "Ancient · 30,000 years". */
  ageText: string;
  maturity: CompanionMaturity;
  nature: CompanionNature;
  /** Story chapter (1–12) in which she or he first arrives / appears. */
  chapter: number;

  // --- Profile text (overrides the roster) ---
  title?: string;
  sectRole?: string;
  bio: string;
  backstory: string;
  personalityTags: string[];
  favoriteThings: string[];
  petPeeves: string[];
  /** Flirtatious or endearing habit (tasteful, never explicit). */
  spicyQuirk?: string;
  likes: string[];
  dislikes: string[];
  relations: CompanionRelation[];
  interRomance?: InterRomanceLink;
  /** Writing note for her voice (not shown in game). */
  voice: string;

  // --- Story ---
  /** Scene shown when she arrives at the Mountain Gate (2–4 sentences). */
  arrivalScene: string;
  /** The arrival scene after a main-story choice that changes how she comes (first set flag wins). */
  arrivalVariants?: ArrivalVariant[];
  /** Recruitment steps (same requirement fields as the roster). Omit for domain sovereigns. */
  recruitSteps?: RecruitQuestStep[];
  /** Personal story quest, 3–5 steps, unlocked after recruiting (or courting a sovereign). */
  bondQuest: CompanionBondQuestDef;
  /** Five unique milestone scenes (stageNum 1–5). Female: romance arc; male: brotherhood arc. */
  milestones: MilestoneSceneDef[];
  /** Short private thoughts shown on her card over time (6–10). */
  idleThoughts: string[];
}

/** An authored Inner Court scene between two specific companions. */
export interface CourtScene {
  id: string;
  actorId: string;
  targetId: string;
  kind: SectPulseEvent["kind"];
  title: string;
  summary: string;
  lines: SectPulseDialogueLine[];
  choices: SectPulseChoice[];
  /** Optional: only after this main-story chapter (1–12). */
  minChapter?: number;
  /** Optional: only once this story flag is set. */
  flag?: string;
}

/** One stage of an authored conversation: what is happening, then 2–4 things you can say. */
export interface TalkStage {
  /** Scene narration and/or her opening line (2–5 sentences, *actions* allowed). */
  narrative: string;
  /**
   * Player options. Use `req` for hidden/locked options (affection, trust, awe, renown, dread,
   * realmIndex, alignment, flag, notFlag) — like skill checks in an RPG. `localReply` is her
   * answer, `localThought` her private thought, `deltas` approval changes, `setFlag` a lasting
   * consequence other talks/quests can react to. Give every option a unique `id`.
   */
  options: DialogueOption[];
}

/**
 * An authored conversation (one per in-game day per companion, BG3 / Mass Effect style).
 * Three stages: opening → deepening → turning point. Later talks can require flags set
 * by earlier choices, main-story chapters, or bond-quest stages.
 */
/**
 * An everyday moment: a short, one-beat scene with a companion, written in their own voice.
 * Plays on days with no new authored talk; each is seen once.
 */
export interface CompanionMoment {
  /** `${companionId}_m01` … */
  id: string;
  /** Unlocks at this affection (0 / 35 / 60 tiers). */
  minAffection?: number;
  /** Optional: only from this main-story chapter. */
  minChapter?: number;
  /** Optional: only after this many bond scenes (2 = after the first kiss, 4 = after the first night). */
  minMilestones?: number;
  /** Short title, e.g. "Rain on the Herb Terrace" (max ~40 chars). */
  title: string;
  /** 2–4 sentences: where you find them and what they say. *Actions* in asterisks. */
  scene: string;
  /** Exactly three replies, one per tone. */
  options: {
    tone: "noble" | "charm" | "villain" | "intimate";
    /** What you choose (max ~60 chars). */
    label: string;
    /** What you say, as spoken. */
    prompt: string;
    /** Their answer, in their voice (1–3 sentences). */
    reply: string;
    /** Their private thought afterwards (one line). */
    thought: string;
    deltas?: { affection?: number; trust?: number; awe?: number };
  }[];
}

// ---------------------------------------------------------------- Living Together (docs/LIVING_TOGETHER.md)

export type HangoutId = "tea" | "spar" | "herbwalk" | "cooking" | "stargazing" | "market";

/** One reply in a short scene (same shape as an everyday moment's options). */
export interface SceneOption {
  tone: "noble" | "charm" | "villain" | "intimate";
  /** What you choose (max ~60 chars). */
  label: string;
  /** What you say, as spoken. */
  prompt: string;
  /** Their answer, in their voice (1–3 sentences). */
  reply: string;
  /** Their private thought afterwards (one line). */
  thought: string;
  deltas?: { affection?: number; trust?: number; awe?: number };
}

/** Spending the day on an activity together: one scene per companion per activity. */
export interface HangoutScene {
  activity: HangoutId;
  /** How they feel about this activity (2 loves, 1 dislikes, the rest likes). */
  feeling: "loves" | "likes" | "dislikes";
  /** Max ~40 chars. */
  title: string;
  /** 2–4 sentences, *actions* in asterisks, speech in “curly quotes”. */
  scene: string;
  /** Exactly three. */
  options: SceneOption[];
}

/** A one-time turning point (first kiss, first night, sworn-brother oath). */
export interface CloseScene {
  title: string;
  scene: string;
  options: SceneOption[];
}

/** A short repeatable moment (a kiss, a night, a shared jar). */
export interface Vignette {
  title: string;
  /** 2–4 sentences. */
  text: string;
  thought: string;
}

export type ReactionEvent = "breakthrough" | "breakthroughFailed" | "welcomeBack" | "guardianWon";

export interface LivingTogetherPack {
  companionId: string;
  /** Exactly six, one per HangoutId. */
  hangouts: HangoutScene[];
  /** Women: the first kiss, then three kiss vignettes; the first night, then two night vignettes. */
  firstKiss?: CloseScene;
  kisses?: Vignette[];
  firstNight?: CloseScene;
  nights?: Vignette[];
  /** Men: the sworn-brother scene, then three vignettes. */
  firstOath?: CloseScene;
  drinks?: Vignette[];
  /** Short messages after big moments in your life. */
  reactions: Record<ReactionEvent, { text: string; thought: string } & import("../game/storyGate").StoryGate>;
}

export interface CompanionTalk {
  id: string;
  title: string;
  kind: "personal" | "lore" | "romance" | "brotherhood" | "reaction" | "quest" | "banter" | "life" | "echo";
  unlock: {
    minChapter?: number;
    minAffection?: number;
    minTrust?: number;
    /** Requires she/he has joined the sect (default true; false = also while a visitor/domain sovereign). */
    recruited?: boolean;
    flag?: string;
    /** Closed for good once this flag (or any of these) is set; the talks after it go on. */
    notFlag?: string | string[];
    /**
     * A story flag this talk waits for WITHOUT holding up the talks after it (like a co-star who
     * hasn't joined yet): later talks go ahead, and this one plays once the flag is set.
     */
    waitsFor?: string;
    /** Another talk id that must be finished first. */
    afterTalk?: string;
    /** Personal bond-quest steps completed. */
    minQuestStage?: number;
    alignment?: AlignmentType[];
    /**
     * "Life together": number of her milestone (bond) scenes completed, e.g. 5 = after the final one.
     * Domain maidens also count as 5 once wed.
     */
    minMilestones?: number;
    /** Not offered once more than this many bond scenes are done (a talk written for an earlier stage). */
    maxMilestones?: number;
    /** Real hours that must pass since the previous authored talk with this companion. */
    restHours?: number;
    /** Samsara echoes: how close you were to her in your last life. */
    pastLife?: "met" | "bonded" | "elevated";
    /** Samsara echoes: a story flag from your last life (e.g. "spared_lin_feng"). */
    pastFlag?: string;
  };
  /** Shown after the conversation ends (1–2 sentences). */
  conclusion: string;
  stages: [TalkStage, TalkStage, TalkStage];
}

/** A message she or he sends unprompted (Living Pulse "reach out"), by closeness. */
export interface ReachOutNote {
  /** Shown once affection is at least this. */
  minAffection: number;
  /** What arrives (*actions* allowed), 1–3 sentences. May mention friends, rivals or the main story. */
  text: string;
  /** Private thought. */
  thought: string;
  /** Optional: only after this main-story chapter. */
  minChapter?: number;
  /** Optional: only up to this main-story chapter (for notes about events that end). */
  maxChapter?: number;
  /** Optional: only once this story flag is set. */
  flag?: string;
  /** Optional: only while this story flag (or none of these flags) is set. */
  notFlag?: string | string[];
  /** Optional: only once this many chapters of her own tale are done (game/storyGate.ts). */
  minTale?: number;
  /** Optional: not once her tale is past this chapter. */
  maxTale?: number;
  /** Optional: other companions it refers to without naming them; waits until each has joined. */
  needs?: string[];
  /** Her dream's messages (data/dreams): preferred over the affection bands while they are open. */
  priority?: boolean;
  /** A realm sovereign's: only while she rules in her realm ("domain", letters from her court) or lives at
   *  Cloudpeak with you ("sect"). */
  residence?: "domain" | "sect";
  /** Optional: the note asks you somewhere (“Come to the spring”). Going to her plays this, 2–3 sentences in her
   *  voice: you arrive (the “seeks you out” card, components/companions/VisitCard.tsx). */
  arrive?: string;
}

/**
 * Two women who are close (lovers, or close friends/sisters) and both deeply bonded with the
 * Sovereign: the host invites the guest to join them. Shown in the Inner Court as an invitation
 * the player can accept or decline. Adult and steamy, cut away at the explicit moment.
 * Male companions never take part.
 */
export interface JointScene {
  id: string;
  hostId: string;
  guestId: string;
  title: string;
  /** The invitation (1–2 sentences) shown in the Inner Court. */
  invitation: string;
  /** Host's spoken invitation line. */
  hostLine: string;
  /** Guest's reaction line. */
  guestLine: string;
  /** The scene if accepted (4–8 sentences, *actions*, cut away at the explicit moment). */
  scene: string;
  /** Shown if the player gently declines. */
  declineText: string;
  /** Both must have at least this affection with the Sovereign. */
  minAffection: number;
  minChapter?: number;
  /** "lovers": they are courting/bonded with each other; "close": friends/sisters (pack relations) or any romance. */
  requires: "lovers" | "close";
  /** Optional: a previous joint scene that must have happened. */
  afterScene?: string;
  /**
   * Bond scenes the Sovereign must have shared with each of the two (default 4: the first night,
   * bible §2). Set lower only for a scene that is not a night together.
   */
  minMilestones?: number;
  /** Optional: a story flag that must be set (e.g. the pair has made up in one of their own stories). */
  flag?: string;
  /**
   * Fresh wordings for when the invitation comes again (weeks later). Played in order, then cycled.
   * Without them the original scene is reused.
   */
  repeats?: { invitation: string; hostLine: string; guestLine: string; scene: string }[];
}

/* ------------------------------------------------------------------ Domain courts */

/**
 * How far the Sovereign has come with a domain maiden:
 * aligned = her realm is allied/dominated · sworn = her maiden questline is done ·
 * pact = a sworn pact binds her realm to you · wed = married, you rule her domain beside her.
 */
export type DomainStage = "aligned" | "sworn" | "pact" | "wed";

/** News and lore you hear when you hold court in her realm (one new item per visit, in order). */
export interface DomainNews {
  id: string;
  title: string;
  /** 2–4 sentences: what changed in the realm, a rumour, a piece of history, her people's customs. */
  text: string;
  minStage?: DomainStage;
  /** Told only until her bond passes this stage (news that a later stage makes stale, e.g. a wedding the stars scheduled). */
  maxStage?: DomainStage;
  minChapter?: number;
  /** Told only once one of these story flags is set (e.g. how her realm's Son of Destiny ended: `qin_haoran_exploited`). */
  anyFlag?: string[];
}

export interface DomainPetitionOption {
  label: string;
  /** What happens (2–3 sentences, may include her reaction). */
  outcome: string;
  /** A later outcome once a flag is set (e.g. `ms_<id>_2`, her milestone), so a near miss can land (Session 7). */
  outcomeAfter?: { flag: string; text: string };
  affection?: number;
  trust?: number;
  awe?: number;
  corruption?: number;
  righteous?: number;
  demon?: number;
  stones?: number;
  /** Lasting consequence (story flag) other content can react to. */
  setFlag?: string;
  /** Hidden option: only shown when met (like a skill check). */
  req?: { minAffection?: number; minCorruption?: number; minAwe?: number; flag?: string };
}

/** A matter brought before you and her when you hold court (RPG-style judgement). */
export interface DomainPetition {
  id: string;
  title: string;
  /** The case (2–4 sentences) and her view of it. */
  text: string;
  minStage?: DomainStage;
  minChapter?: number;
  /** Optional: only after another petition's flag. */
  flag?: string;
  options: DomainPetitionOption[];
}

export interface DomainGrowthGreeting {
  id: string;
  realmIndex?: number;
  minRenown?: number;
  minDread?: number;
  minStage?: DomainStage;
  /** Plays only once one of these story flags is set (her realm's Son of Destiny's fate, a wedding). */
  anyFlag?: string[];
  text: string;
}

export interface DomainCourtDef {
  realmId: string;
  companionId: string;
  /** Her seat, e.g. "The Lotus Pavilion of Azure Mist". */
  courtName: string;
  /** 2–3 sentences describing her court and people. */
  courtDesc: string;
  /** Your title once you wed her, e.g. "Lord-Consort of the Azure Mist". */
  playerTitle: string;
  /** Her title once wed, e.g. "Mist Queen of the Sovereign". */
  consortTitle: string;
  /** How she greets you when you arrive, by stage (2–3 each, *actions* allowed). */
  greetings: Record<DomainStage, string[]>;
  /**
   * Greetings that notice the Sovereign's growth (Session 6). Each plays once, in place of the stage
   * greeting, on the first visit at which its gate holds (realm index, renown or dread, and stage).
   */
  growthGreetings?: DomainGrowthGreeting[];
  /** Her goodbye when you leave (3–4). */
  farewells: string[];
  /** 8–10 news/lore items, unlocked one per visit. */
  news: DomainNews[];
  /** 5–6 petitions. */
  petitions: DomainPetition[];
  pact: {
    name: string;
    /** What the pact means (1–2 sentences). */
    desc: string;
    req: { affection: number; trust: number; stones: number; resources?: Partial<Record<import("./game").ResourceKey, number>> };
    /** The swearing scene (4–6 sentences). */
    scene: string;
    /** Her vow, one line. */
    vowLine: string;
  };
  wedding: {
    name: string;
    desc: string;
    req: {
      affection: number;
      trust: number;
      stones: number;
      resources?: Partial<Record<import("./game").ResourceKey, number>>;
      pills?: Partial<Record<import("./game").PillKey, number>>;
    };
    /** The ceremony (4–6 sentences). */
    ceremony: string;
    /** The wedding night (4–6 sentences, steamy, cut away at the explicit moment). */
    night: string;
    /** The morning after (110–170 words): it ends on the question of where you will live, so her stay or
     *  come-home line follows it. */
    morning?: string;
    /** Her line if you choose to rule beside her in her domain. */
    stayLine: string;
    /** Her line if you bring her home to Cloudpeak. */
    comeHomeLine: string;
  };
}

/* ------------------------------------------------------------------ Entwined Fates (pair arcs) */

export interface PairArcChoice {
  /** What you do or say (≤ 60 chars). */
  label: string;
  /** What happens (2–4 sentences, both companions react). */
  outcome: string;
  /** A later outcome once a flag is set (e.g. a milestone flag), so a near miss can land (Session 7). */
  outcomeAfter?: { flag: string; text: string };
  /** Approval changes for companion a and b. */
  aAff?: number;
  bAff?: number;
  aTrust?: number;
  bTrust?: number;
  righteous?: number;
  demon?: number;
  stones?: number;
  setFlag?: string;
  /**
   * Romance between the two (women only; ignored if either is male):
   * spark = secret crush begins, deepen = crush → courting → lovers, break = it ends.
   */
  romance?: "spark" | "deepen" | "break";
  /** Hidden option (skill-check style). */
  req?: {
    minAffection?: number;
    minCorruption?: number;
    flag?: string;
    /** Hidden unless this flag is NOT set (e.g. a romance broken in an earlier step). */
    notFlag?: string;
    alignment?: AlignmentType[];
    /** Idle-game hooks: the Sovereign's realm index, renown or dread. */
    realmIndex?: number;
    minRenown?: number;
    minDread?: number;
  };
}

export interface PairArcStep {
  title: string;
  /** Hook shown before it opens: what is going on and what is needed (1–2 sentences). */
  hook: string;
  /** The scene, with both of them (4–7 sentences, *actions*, dialogue). */
  scene: string;
  choices: PairArcChoice[];
  req?: {
    /** Both companions need at least this affection with you. */
    minAffection?: number;
    minChapter?: number;
    realmIndex?: number;
    stones?: number;
    resources?: Partial<Record<import("./game").ResourceKey, number>>;
    flag?: string;
  };
  /** Real hours after the previous step before this one opens (default 20). */
  restHours?: number;
}

/** A questline in which two companions' stories collide (rivals, sisters, lovers, comrades…). */
export interface PairArc {
  id: string;
  a: string;
  b: string;
  title: string;
  /** One line shown on the arc card. */
  summary: string;
  kind: "rivals" | "sisters" | "lovers" | "friends" | "mentor" | "brothers" | "comrades" | "enemies";
  /** Arc opens only from this main-story chapter. */
  minChapter?: number;
  /** Both companions need this much affection with you to start. */
  minAffection?: number;
  /** Optional: arc opens only after this story flag. */
  flag?: string;
  /**
   * Optional: arc opens only after each of these scenes of either companion: a bond scene (`baizhan_m3`) or a talk
   * (`baizhan_t09`), so an arc that builds on them never plays before them.
   */
  afterScenes?: string[];
  /** Other companions the scenes bring in: the arc waits until they have joined (Session 6). */
  withCompanions?: string[];
  /** 3–5 steps. */
  steps: PairArcStep[];
  /** Shown when the arc is complete (1–2 sentences). */
  epilogue: string;
}
