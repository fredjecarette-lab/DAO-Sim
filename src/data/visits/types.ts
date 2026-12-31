// Visits (game/visits.ts, components/visit): what happens when you go to a companion yourself (owner, 31 Dec 2026: “it is nice
// to be able to interact with a companion … in chosen dialogue and she then responds and see something new rather than a list
// of preset responses”). You find them somewhere, in the middle of something (`scenes`), and then you choose what to bring up
// (`topics`: what you ask opens the next question) or do something small for them (`favours`: a dress wants making, and she
// needs the silk). Everything is told once, and your answers come back later.
//
// Topic lines and `back` are spoken by them: no quotation marks round them, at most one short *action*. `find`, `reply`,
// `asked` and `made` are prose: third person, present tense, you are “you”, “speech” in curly quotes.
import type { GossipWhen } from "../tables/gossip/types";
import type { UNeed } from "../undertakings/types";

export type Tone = "righteous" | "demon" | "neutral";
export interface VisitPlace {
  /** A painting without them in it: “spots/…”, “halls/…”, “realmplaces/…”, “cities/…”. */
  art: string;
  name: string;
}
export interface VisitAnswer {
  /** What you say or do: 2-9 words. */
  label: string;
  tone: Tone;
  /** What comes of THAT: 35-90 words. */
  reply: string;
  /** Their first words when you next come, remembering it: 8-30 words. */
  later?: string;
}

/** You come upon them at something. */
export interface VisitScene {
  /** `<companion id>_vs_<word>`. */
  id: string;
  place: VisitPlace;
  /** Only by day, or only from dusk on. Absent: any time. */
  hour?: "day" | "night";
  when?: GossipWhen;
  /** After their first night (women). */
  night?: boolean;
  /** What you find: 45-110 words, ending where you must do or say something. */
  find: string;
  answers: [VisitAnswer, VisitAnswer, VisitAnswer];
}

/** Something you can bring up. */
export interface VisitTopic {
  /** `<companion id>_v_<word>`. */
  id: string;
  /** What you say, in the player's voice: 3-11 words. */
  ask: string;
  /** Their answer, spoken: 30-85 words. */
  line: string;
  /** What you can say to that. */
  replies: {
    /** 2-9 words. */
    say: string;
    /** 15-60 words. */
    back: string;
    later?: string;
  }[];
  /** Only once this other topic has been talked of (what they said made you think to ask)… */
  after?: string;
  /** …and only if you gave this answer to it (0-2). */
  by?: number;
  when?: GossipWhen;
  night?: boolean;
}

/** A small thing they would like, and what you must bring for it. */
export interface VisitFavour {
  /** `<companion id>_vf_<word>`. */
  id: string;
  /** What it is, for a list: 2-5 words (“The peach-silk dress”). */
  title: string;
  glyph: string;
  /** What you say that gets it out of them: 3-11 words (“What’s that you keep hiding?”). */
  ask: string;
  /** They tell you, and it is not quite a request: 60-130 words. */
  asked: string;
  /** Your say in how it will be (a colour, a word, a plan): each changes `made`. 25-70 words each reply. */
  answers: [VisitAnswer, VisitAnswer, VisitAnswer];
  /** One to three goods, small amounts. */
  needs: UNeed[];
  /** The button when you have it all: 2-5 words (“Give her the silk”). */
  bring: string;
  /** You bring it, and it is made: by your answer, 60-140 words each. */
  made: [string, string, string];
  /** What you say to it. 25-80 words each reply. */
  thanks: [VisitAnswer, VisitAnswer, VisitAnswer];
  /** The outfit they stand there in at the end (a painting: `looks/<id>_<slot>`), and wear when you next sit down. */
  look?: "festival" | "winter" | "summer" | "travel" | "court" | "battle";
}

export interface VisitWords {
  id: string;
  /** Where you usually find them. */
  home: VisitPlace;
  /** A word as you come in, when there is no scene to walk in on: 5-25 words each. */
  hello: { morning: string[]; day: string[]; night: string[] };
  /** You have only just been here. */
  back: string[];
  scenes: VisitScene[];
  topics: VisitTopic[];
  favours: VisitFavour[];
  /** All you could ask has been asked, for now: they would sooner do something. 8-30 words each. */
  enough: string[];
  /** You go. 4-18 words each. */
  bye: string[];
}
