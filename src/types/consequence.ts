// Consequences: what your story choices change in the world, how your companions take them,
// how to mend a strained bond (always possible), and the epilogue.

import type { BuffEffects } from "./skills";

/** A companion's reaction to a story choice. */
export interface ChoiceReaction {
  companionId: string;
  /** Affection change (−8..+8). */
  affection: number;
  /** What she says or does (1–2 sentences, *actions* allowed). */
  line: string;
  /**
   * The choice hurt her: her new conversations pause until you make amends (always possible).
   * Only with a negative affection change.
   */
  strain?: boolean;
}

/** One story choice's lasting weight (keyed by the flag the choice sets). */
export interface ChoiceConsequence {
  flag: string;
  /** Short title for the Fate Ledger, e.g. "Lin Feng's luck, harvested". */
  title: string;
  /** What changed in the world (1–2 sentences). */
  ledger: string;
  /** Permanent effect (small, with trade-offs). */
  effects?: BuffEffects;
  /** The effect in plain words, e.g. "+4% combat power, −2% breakthrough chance". */
  effectText?: string;
  reactions: ChoiceReaction[];
}

/** Making amends with a strained companion (always available). */
export interface MendScene {
  companionId: string;
  /** She meets you (2–4 sentences, *actions*). */
  opening: string;
  /** 2–3 ways to make it right; every one mends the bond. */
  options: { label: string; reply: string; affection: number }[];
}

/** How a companion's story ends, by how close you were. */
export type EndingTier = "devoted" | "bonded" | "friend" | "strained" | "absent";

export interface CompanionEnding {
  companionId: string;
  /** 2–4 sentences each. "absent" = never joined you. */
  endings: Record<EndingTier, string>;
}

export type EndingFlag = "ending_pen_broken" | "ending_script_devoured" | "ending_pen_kept";

export interface EpilogueText {
  /** Opening of the epilogue for each ending (3–5 sentences). */
  pathIntro: Record<EndingFlag, string>;
  /** One line per story-choice flag about where that fate led (e.g. what became of Lin Feng). */
  flagFates: Record<string, string>;
  /** What became of each of the ten realms. "ruled" = you married its ruler. */
  realmFates: Record<string, { ruled: string; allied: string; dominated: string; destroyed: string; untouched: string }>;
  /** The last lines (2–3 sentences) per ending, before the Samsara invitation. */
  closing: Record<EndingFlag, string>;
}
