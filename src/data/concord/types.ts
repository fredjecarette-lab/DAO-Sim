// The Concord of Thrones (owner, Dec 2026: “expand a bunch on the more intimate talks and story of the realm
// maidens… it also created actual couples within the realm maidens… make something high quality with it like the
// ultimate goals”). The ten realm maidens, won one by one, meet as one court around the Sovereign: two at a time at
// first (a summit), then in the spirit bath, then the five couples the Script never wrote, three together, and at the
// last all ten. Rules in game/concord.ts; the hall in components/concord/; paintings `concord/<scene id>`.

export type ConcordKind = "duo" | "bath" | "couple" | "trio" | "court";
export type ConcordTone = "righteous" | "demon" | "neutral";

export interface ConcordSceneDef {
  /**
   * duo_<a>_<b>, bath_<a>_<b>, couple_<a>_<b>_1 / _2 then kiss_<a>_<b> (the couple's third scene), trio_<a>_<b>_<c>,
   * and the court's banquet, throne, huddle, huddle_2. Painted scenes show `concord/<id>`.
   */
  id: string;
  kind: ConcordKind;
  /** Companion ids, in the order of the id. */
  members: string[];
  /** 2–5 words: “Fire Under the Snow”. */
  title: string;
  /** Where it happens, 2–6 words: “The Frostveil Spirit Bath”. */
  place: string;
  /**
   * Three or four passages, 90–160 words each, read one at a time over the painting. Second person (“you”, the
   * Sovereign), present tense, *actions* in asterisks and “dialogue” in curly quotes, each speaker plain from context.
   */
  pages: string[];
  /** The question at the heart of the scene, in one of their voices (or both, in turn): 1–2 sentences in curly quotes. */
  ask: string;
  /** Three ways to answer: righteous (warm, protective), demon (the bold renegade, never cruel), neutral (quiet, wry). */
  answers: [ConcordAnswer, ConcordAnswer, ConcordAnswer];
  /** How it ends: 50–90 words (the curtain drawn where it should be, fade to dawn). */
  close: string;
}

export interface ConcordAnswer {
  /** 2–7 words, what you say or do (a spoken line in curly quotes may serve). */
  label: string;
  tone: ConcordTone;
  /** Their reply: 70–130 words. */
  reply: string;
  /** The member whose heart this answer wins most, if one does. */
  warms?: string;
}
