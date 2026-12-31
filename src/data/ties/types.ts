// Between them (game/ties.ts, components/ties): small stories that go from one of your people to the next, carried by you.
// One of them needs something only another has, who is waiting on a third; every step is a talk with somebody else, and at
// the end something stands in the sect that was not there before, where your answers put it (owner, 31 Dec 2026: “what one
// person makes or decides showing up in another's life … another character is waiting on someone else, like they nudge you
// to talk to someone so their stuff progresses”).
import type { Season } from "../seasons/types";
import type { TableTalk } from "../tables/types";
import type { VisitAnswer } from "../visits/types";

/** Where in the sect: a hall, or the Abode. */
export type StandId =
  | "grand_gate" | "martial_arena" | "spirit_kitchen" | "herb_terrace" | "alchemy_hall" | "artifact_forge"
  | "talisman_pavilion" | "spirit_vein" | "scripture_tower" | "jade_pavilion" | "shadow_hall" | "abode";

/** A page, or one of three by the answer you gave at an earlier step (0 is the first). */
export type TiePage = string | { by: number; say: [string, string, string] };

export interface TieStep {
  /** The one you go to. Never the same twice running. */
  who: string;
  /** A painting without them in it. */
  place: { art: string; name: string };
  /** What they have to do with it, 3-9 words, under “Su Tang waits on Ming Yue”: “She can hear which note it is”. The first
   *  step's: what they want of you, “Nobody comes when she calls”. */
  wait: string;
  /** Hours before it can be read, when the story needs a night to pass (0-10). Absent: you may go straight there. */
  rest?: number;
  /** One or two, 55-120 words each. */
  pages: TiePage[];
  /** 1-2 sentences that put it to you. */
  ask: string;
  /** `reply` 40-90 words; at every step but the last it sends you on to the next one, by name. `later` is not used. */
  answers: [VisitAnswer, VisitAnswer, VisitAnswer];
}

/** Someone at it, on a day you look in. */
export interface Seen {
  /** Everyone named in it (companion ids): shown only once all of them are with you. */
  who: string[];
  /** 14-45 words, present tense, prose. */
  line: string;
  /** Only after this answer: for a tie [step, answer], both from 0. */
  by?: [number, number];
}

export interface Tie {
  /** `tie_<word>`. */
  id: string;
  /** 2-5 words. */
  title: string;
  /** What makes you go and ask, 5-12 words. */
  hook: string;
  /** Two or three companions, the first the one who asks. */
  cast: string[];
  /** It grows out of something already made with you: a finished undertaking (companion id) or favour (favour id). */
  from?: { made?: string; favour?: string };
  /** It begins only in this season (each lasts a real week). */
  season?: Season;
  /** Four or five; the last brings it home to one of them. */
  steps: TieStep[];
  /** What stands there afterwards. */
  mark: {
    /** Where; or where your last answer put it. */
    at: StandId | [StandId, StandId, StandId];
    /** 2-6 words. */
    name: string;
    /** One CJK character for its seal until it is painted. */
    glyph: string;
    /** 2-4 pieces, 10-45 words each, at least one `by` an answer. */
    look: TiePage[];
    /** Four or five; at least two with people who had no part in the story, one or two `by` an answer. */
    seen: Seen[];
    /** For Gemini: the thing itself, 16:9, no people, no room that could be only one hall. 40-80 words. */
    art: string;
  };
  /** The Chronicle's line, by the last answer: 20-45 words, past tense, “the Sovereign” for you. */
  ends: [string, string, string];
  /** What each of the cast says of it at their table: `<companion id>_ti_<word>`. */
  later: { who: string; talk: TableTalk }[];
}
