// What a companion says while they work beside you (game/workTalk.ts, components/skills/WorkCompany.tsx): not remarks on a
// loop but conversations that go on from one day to the next, and remember what you said (owner, 31 Dec 2026: “go to
// companions and just do things for them and chat while also levelling up … not feel like they are just plain characters
// standing there waiting to be activated with a limited set of dialogue it loops”). One file per companion.
import type { IdleSkillId } from "../../types/game";
import type { Three } from "../undertakings/types";

export interface WorkReply {
  /** What you answer: 2-8 words. */
  say: string;
  /** What they say back: 10-45 words. */
  back: string;
}
/** One stretch of a conversation: the next comes another time, and may turn on what you answered before. */
export interface ThreadPart {
  /** 15-55 words; by the answer given in an earlier part (0-based) when `by` is set. */
  line: string | { by: number; say: Three };
  /** Always three when a later part turns on them; else two or three. */
  replies: WorkReply[];
}
export interface WorkThread {
  /** `<companion id>_<word>`. */
  id: string;
  /** 1-4 words, a seal of what it is about: “The wrong map”. */
  title: string;
  parts: ThreadPart[];
}
export interface WorkWords {
  id: string;
  /** Two or three long conversations, four or five parts each. */
  threads: WorkThread[];
  /** Of the work in hand, 8-28 words each: five about their own craft, then one for each of the others they would have something to say about (at least six crafts). */
  own: string[];
  crafts: Partial<Record<IdleSkillId, string>>;
  /** When something rare turns up; when your craft goes up a level; late at night; early in the morning (8-24 words). */
  find: string[];
  level: string[];
  late: string[];
  early: string[];
}
