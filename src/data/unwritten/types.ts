// “Unwritten” (owner, Dec 2026: “all realm maidens and companions should come to see your side and trust you, as in
// the fated-villain stories, but without crazy evil things”): each companion's turn from the role the Heavenly Script
// wrote for them to Mo Xuanye's side, seen through his Fate Sight as the colour of their fate thread. Four steps
// after the start (Doubting, Seeing, Choosing, Unwritten), each a short full-screen scene. Engine: game/unwritten.ts.
// Content: unwrittenA–H.ts, one arc per companion.

/** Fate Sight's colours (docs/STORY_BIBLE.md §1): gold = Heaven-favoured, red = bound to a Son of Destiny,
 *  grey = ordinary (a bit part), black = marked for Correction (written to die or fall). */
export type ThreadColour = "gold" | "red" | "grey" | "black";

export interface UnwrittenOption {
  tone: "noble" | "charm" | "villain" | "intimate";
  /** What you choose (max ~60 chars). */
  label: string;
  /** What you say, as spoken (1–2 sentences, in curly quotes). */
  prompt: string;
  /** Their answer, in their voice (1–3 sentences). */
  reply: string;
  /** Their private thought afterwards (one line, no quotes). */
  thought: string;
}

export interface UnwrittenStep {
  /** Short title (max ~40 chars). */
  title: string;
  /** What your Fate Sight shows of their thread now (max ~90 chars, present tense, no full stop needed).
   *  E.g. “Red still, but frayed where it meets Lin Feng's”. */
  sight: string;
  /** 140–240 words: the moment they turn a little further toward you. *Actions* in asterisks, “dialogue” in curly
   *  quotes, short paragraphs separated by a blank line (\n\n). */
  scene: string;
  /** Exactly three replies, three different tones. */
  options: [UnwrittenOption, UnwrittenOption, UnwrittenOption];
}

export interface UnwrittenArc {
  companionId: string;
  /** The colour the Script gave them (before any step). */
  start: ThreadColour;
  /** The Son of Destiny (or Script role) their thread was tied to, as a short phrase: “Lin Feng”, “the Script's
   *  tragedy for Lin Feng”, “a nameless sword in the Script's background”. */
  role: string;
  /** What your Fate Sight shows before the first step (max ~90 chars). */
  sight: string;
  /** The world's version of you, as they first believed it (one line in their voice, in curly quotes, max ~120 chars). */
  rumour: string;
  /** Doubting, Seeing, Choosing, Unwritten. */
  steps: [UnwrittenStep, UnwrittenStep, UnwrittenStep, UnwrittenStep];
}
