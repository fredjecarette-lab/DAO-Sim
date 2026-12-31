// What stands in the sect of the things you made with your people (game/standing.ts): where each finished undertaking is
// met, and who is at it on the day you look in. Others use it, quarrel over it, have grown used to it (owner, 31 Dec 2026).
import type { StandId } from "../ties/types";
import type { AnswerRef } from "../undertakings/types";

export interface StandingSeen {
  /** Everyone named in it (companion ids): shown only once all of them are with you. The maker need not be listed. */
  who: string[];
  /** 14-45 words, present tense, prose, `{nick}` allowed where the undertaking gives one. */
  line: string;
  /** Only after this answer of the undertaking: ["3c", 1]. */
  by?: [AnswerRef | "eve", 0 | 1 | 2];
}
export interface Standing {
  /** The hall it is met in, the Abode, or a realm maiden's own hall. */
  at: StandId | "realm";
  /** Five; at least three with somebody other than its maker. */
  seen: StandingSeen[];
}
