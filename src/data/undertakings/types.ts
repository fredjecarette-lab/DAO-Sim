// Undertakings (game/undertakings.ts, components/undertakings): the one great thing a companion wants made and cannot make
// alone, done with you, over days (owner, 31 Dec 2026: “it is important it does not feel like radiant quests but actually
// stories that are substantially large and last for a while … make it personal”). A realm maiden's runs six chapters and an
// evening; everyone else's is shorter. Every chapter: she tells you what is wanted and why (`open`), you bring it and she
// comes to work beside you, talking (`asides`), you make it side by side (`make`), and then something happens (`close`).
// Your answers are remembered, shape the thing itself, and come back later, in its pages and at everyone's tables.
import type { IdleSkillId } from "../../types/game";
import type { PastimeKind } from "../tables/friends/types";
import type { TableTalk } from "../tables/types";

export type Three = [string, string, string];
/** An earlier question: chapter 1 to 6, `o` for the one that opened it, `c` for the one that closed it (“2c”). */
export type AnswerRef = `${1 | 2 | 3 | 4 | 5 | 6}${"o" | "c"}`;
/** A page, or one of three by an earlier answer. */
export type UPage = string | { by: AnswerRef | "eve"; say: Three };

export interface UAnswer {
  /** 2-9 words: what you say (curly quotes) or do. */
  label: string;
  tone: "righteous" | "demon" | "neutral";
  /** What comes of it: 30-90 words. */
  reply: string;
}

export interface UScene {
  /** Where: art key and words. Absent: the undertaking's own place. */
  place?: { art: string; name: string };
  /** Two to four, 60-130 words each. */
  pages: UPage[];
  /** What it comes down to: 1-2 sentences. */
  ask: string;
  answers: [UAnswer, UAnswer, UAnswer];
}

export interface UNeed {
  /** What to bring: a gathered material, a crop, a pill, a dish or a talisman. */
  kind: "resource" | "herb" | "pill" | "dish" | "scroll";
  key: string;
  /** Gathered materials: how long a gathering it is (1 short, 2 a good while, 3 long); the count follows from the spot's pace. */
  effort?: 1 | 2 | 3;
  /** Anything made, or dropped by a creature: exactly this many (1-12). */
  qty?: number;
  /** What it is for, 2-6 words: “glass for the lamp”. */
  use: string;
}

export interface UMake {
  /** Which of the game's minigames carries it (game/pastimes.ts). */
  kind: Exclude<PastimeKind, "music">;
  /** 2-5 words: “Caulking the hull”. */
  title: string;
  /** Said as you begin (8-26 words), in the middle (3-5 of 4-16 words), and of how it went (10-30 words each). */
  start: string;
  mid: string[];
  splendid: string;
  fair: string;
  poor: string;
}

export interface UChapter {
  /** 2-5 words. */
  title: string;
  open: UScene;
  needs: UNeed[];
  /** Time she spends at that craft beside you before the making: she comes along, and talks. */
  beside: { skill: IdleSkillId; minutes: number };
  /** What she talks about while you gather and work for this chapter: `<id>_u<chapter><a|b|c>`. */
  asides: TableTalk[];
  make: UMake;
  close: UScene;
}

export interface Undertaking {
  /** The companion's id. */
  id: string;
  /** 2-6 words, a story's title: “The Boat That Would Not Sink”. */
  title: string;
  /** Why you would open it, one line, 6-14 words. */
  hook: string;
  place: { art: string; name: string };
  /** Others with a real part in it: they must be with you too before it can begin. */
  with?: string[];
  /** What an earlier answer made them call you, or the thing: written {nick} in every page, line and talk after it. */
  nick?: { by: AnswerRef; say: Three };
  chapters: UChapter[];
  /** After the last chapter and a rest: a long quiet scene with the finished thing. A maiden's always; the others' may leave it out. */
  evening?: { title: string } & UScene;
  /** The thing itself, kept for good. */
  thing: {
    name: string;
    /** One CJK character for its seal until it is painted. */
    glyph: string;
    /** What it is, put together from what you chose: 2-5 sentences, the later ones often `by` an answer. */
    look: UPage[];
    /** The crafts it lifts for good (two for a maiden's, one for the others'). */
    lifts: IdleSkillId[];
    /** For Gemini: the thing in its place, 16:9, without people or with her small beside it. */
    art: string;
  };
  /** The Chronicle's line, by the last answer: 20-45 words, past tense, “the Sovereign” for you. */
  ends: Three;
  /** What she, and others, say of it at their tables afterwards: `<companion id>_ul_<word>`. */
  later: { who: string; talk: TableTalk }[];
}
