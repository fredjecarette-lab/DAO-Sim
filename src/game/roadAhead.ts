// How much of the game still lies ahead, in counts and without a word of what it is (owner, 31 Dec 2026: “the reason I
// have not done my next breakthrough is that I am worried I am getting close to the end already”). Shown on the Path and
// before a breakthrough (components/cultivation/RoadAhead.tsx).
import { UNDERTAKINGS } from "../data/undertakings";
import { REALM_TARGETS, REALMS } from "../data/gameData";
import { MAIN_STORY_CHAPTERS } from "../data/storyQuests";
import type { GameState } from "../types/game";
import { STORY_LAST_REALM } from "./breakthroughHold";
import { concordSeen, CONCORD_ORDER } from "./concord";
import { CONCORD_SCENES } from "../data/concord";
import { endingFlag } from "./consequences";
import { inYourCourt } from "./gossip";
import { talesLeft } from "./reignTales";
import { tiesLeft } from "./ties";

export interface RoadAhead {
  chapter: number;
  chapters: number;
  /** Main-story scenes not yet lived. */
  scenes: number;
  ended: boolean;
  /** People who have not come to you yet (a realm maiden: until her realm is yours). */
  people: number;
  /** Realms not yet won. */
  realms: number;
  /** Tales of the Reign and what is carried between them, and the Concord's scenes, not yet told. */
  tales: number;
  /** Undertakings not yet finished, with everyone who has one. */
  makes: number;
  concord: number;
  /** Cultivation realms above yours, and how many of those lie past the story's last. */
  above: number;
  beyond: number;
}

export function roadAhead(state: GameState): RoadAhead {
  const ended = Boolean(endingFlag(state.storyFlags));
  const at = state.storyChapterIndex;
  const scenes = ended ? 0 : MAIN_STORY_CHAPTERS.reduce((n, c, i) => n + (i < at ? 0 : c.beats.length - (i === at ? Math.min(state.storyBeatIndex, c.beats.length) : 0)), 0);
  const maidens = new Set<string>(CONCORD_ORDER);
  const last = REALMS.length - 1;
  return {
    chapter: Math.min(at + 1, MAIN_STORY_CHAPTERS.length),
    chapters: MAIN_STORY_CHAPTERS.length,
    scenes,
    ended,
    people: state.companions.filter((c) => (maidens.has(c.id) ? !inYourCourt(state, c.id) : !c.recruited)).length,
    realms: REALM_TARGETS.filter((r) => !(state.conqueredRealms ?? []).includes(r.id)).length,
    tales: talesLeft(state) + tiesLeft(state),
    makes: UNDERTAKINGS.filter((u) => !state.undertakings?.[u.id]?.doneAt).length,
    concord: CONCORD_SCENES.filter((s) => !concordSeen(state, s.id)).length,
    above: last - state.realmIndex,
    beyond: Math.min(last - STORY_LAST_REALM, last - state.realmIndex),
  };
}
