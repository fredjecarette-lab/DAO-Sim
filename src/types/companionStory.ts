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
export interface CompanionTalk {
  id: string;
  title: string;
  kind: "personal" | "lore" | "romance" | "brotherhood" | "reaction" | "quest" | "banter";
  unlock: {
    minChapter?: number;
    minAffection?: number;
    minTrust?: number;
    /** Requires she/he has joined the sect (default true; false = also while a visitor/domain sovereign). */
    recruited?: boolean;
    flag?: string;
    notFlag?: string;
    /** Another talk id that must be finished first. */
    afterTalk?: string;
    /** Personal bond-quest steps completed. */
    minQuestStage?: number;
    alignment?: AlignmentType[];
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
}
