// Who needs you now, and for whom (Companions › Roster, components/companions/WaitsOnYou.tsx): the main story, somebody
// waiting on somebody else by way of you, what you are making and what they asked for once it is in your hands. Everyone
// else keeps: talks and rounds at the table save themselves up (game/socialClock.ts, game/gameTable.ts).
// Owner, 31 Dec 2026: “the pacing is kinda you talk to who you want when you want unless the story demands it or another
// character is waiting on someone else”.
import { MAIN_STORY_CHAPTERS, storyConditionStatus } from "../data/storyQuests";
import { undertakingOf } from "../data/undertakings";
import { visitOf } from "../data/visits";
import type { GameState } from "../types/game";
import { tieList, tieReady } from "./ties";
import { undertakingProgress, undertakingWaits } from "./undertakings";
import { favourList } from "./visits";

export interface Waits {
  key: string;
  kind: "story" | "tie" | "undertaking" | "favour";
  /** Whom to go to. */
  who: string;
  /** Who waits for you to have been there. */
  from?: string;
  /** What for, in a few words. */
  line: string;
  /** The tie's id. */
  tie?: string;
}

/** Whom the main story is waiting for: a scene that asks for someone's heart. */
export function storyAsksFor(state: GameState): string | undefined {
  const beat = MAIN_STORY_CHAPTERS[state.storyChapterIndex]?.beats[state.storyBeatIndex];
  if (!beat) return undefined;
  const open = storyConditionStatus(beat, state, 0).find((c) => !c.met && (c.objectiveType === "bond" || c.objectiveType === "bond_scenes") && state.companions.some((x) => x.id === c.targetId && (x.recruited || x.staysInDomain)));
  return open?.targetId;
}

export function waitsOnYou(state: GameState, now: number): Waits[] {
  const out: Waits[] = [];
  const story = storyAsksFor(state);
  if (story) out.push({ key: "story", kind: "story", who: story, line: MAIN_STORY_CHAPTERS[state.storyChapterIndex].beats[state.storyBeatIndex].title });
  for (const x of tieReady(state, now)) out.push({ key: `tie:${x.tie.id}`, kind: "tie", tie: x.tie.id, who: x.step.who, from: x.waits, line: x.step.wait });
  for (const c of state.companions)
    if (undertakingProgress(state, c.id) && undertakingWaits(state, c.id, now)) out.push({ key: `made:${c.id}`, kind: "undertaking", who: c.id, line: undertakingOf(c.id)?.title ?? "" });
  for (const f of favourList(state)) if (f.x.ready && visitOf(f.id)) out.push({ key: `favour:${f.id}`, kind: "favour", who: f.id, line: f.x.f.title });
  return out;
}
/** Someone else waits on them (a story under way, not one only offered): the roster marks them. */
export const waitedOn = (state: GameState, who: string, now: number): boolean => tieList(state, now).some((x) => x.at > 0 && x.step.who === who && x.from <= now);
