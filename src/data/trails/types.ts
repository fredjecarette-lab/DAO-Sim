// Treasure trails (game/trails.ts): the shapes of their words. A sealed slip drops while you hunt, gather or craft;
// read it with a companion and follow its riddles (a place to hunt or gather, a skill to prove, something to bring)
// to a casket at the end.

export type TrailTier = "bamboo" | "jade" | "gold";

export interface TrailTreasure {
  id: string;
  tier: TrailTier;
  /** 2–5 words, title case. */
  name: string;
  /** One sentence, 10–24 words. */
  line: string;
  /** One CJK character for its seal until it has a picture. */
  glyph: string;
}

export interface TrailRiddles {
  /** Zone id → a riddle pointing at that hunting ground (“go and hunt there”). */
  hunt: Record<string, string>;
  /** Zone id → a riddle pointing at gathering in that region (its herbs, ores, waters). */
  gather: Record<string, string>;
  /** Skill id → a riddle asking you to prove that skill; {n} is the level asked. */
  skill: Record<string, string>;
  /** Resource key → a riddle asking you to bring some of it; {n} is how many. */
  item: Record<string, string>;
}

export interface TrailCompanionLines {
  /** When you break the seal together (one line, 8–24 words). */
  open: string;
  /** Two hints, each naming the answer as {place} (one line, 8–24 words each). */
  hints: [string, string];
  /** The casket at the end: 50–90 words, second person, present tense, the two of you opening it. */
  finish: string;
}
