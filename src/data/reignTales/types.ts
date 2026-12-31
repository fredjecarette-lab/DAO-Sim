// Tales of the Reign (game/reignTales.ts, components/reign): small stories of your court, two or three of your people at
// a time, in three parts a rest apart, turned by your answers and remembered afterwards (at their tables, in the
// Chronicle). They begin while the main story is still being told and go on after its ending (owner, 31 Dec 2026: “I am
// worried I am getting close to the end already and I am enjoying the game so I stall myself”).
import type { TableTalk } from "../tables/types";

export type TaleTone = "righteous" | "demon" | "neutral";

/** A page, or one of three by the answer you gave in the first (0) or second (1) part. */
export type TalePage = string | { by: 0 | 1; say: [string, string, string] };

export interface TaleAnswer {
  /** 2-8 words: what you say or do (a spoken line in curly quotes may serve). */
  label: string;
  tone: TaleTone;
  /** What comes of it at once: 50-90 words. */
  reply: string;
  /** The one of the cast this pleases most, if one does. */
  warms?: string;
}

export interface TalePart {
  /** 2-5 words. */
  title: string;
  /** Another place than the tale's own (art key and words). */
  place?: { art: string; name: string };
  /** Two or three, 60-120 words each. */
  pages: TalePage[];
  /** What they put to you: 1-2 sentences, in one of their voices (curly quotes) or told. */
  ask: string;
  answers: [TaleAnswer, TaleAnswer, TaleAnswer];
}

export interface ReignTale {
  /** `rt_<word>`. */
  id: string;
  title: string;
  place: { art: string; name: string };
  /** Two or three companion ids. */
  cast: string[];
  /** Only after the main story's ending. */
  after?: "ending";
  /** From this main-story chapter on (1-12), when the tale leans on it. */
  chapter?: number;
  /** Only once this story flag is set (two who are still apart in the main story must not sit together here). */
  flag?: string;
  /** One line that makes you want to open it, 5-10 words: “Han Feng has been banned from the kitchen”. */
  hook: string;
  parts: [TalePart, TalePart, TalePart];
  /** The Chronicle's line for it, by the last answer: 20-45 words, past tense, “the Sovereign” for you. */
  ends: [string, string, string];
  /** What each of the cast says of it at their table later: `<companion id>_rt_<word>`. */
  later: { who: string; talk: TableTalk }[];
}
