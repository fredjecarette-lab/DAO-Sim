import { MAIN_STORY_CHAPTERS } from "../data/mainStory";
import type { GameState } from "../types/game";
import { endingFlag } from "./consequences";

/** The story's last realm (Eternal Dao Monarch): past it lies the Beyond stage. */
export const STORY_LAST_REALM = 13;

/**
 * In a story-led game the first breakthrough waits for the scene that tells it (“First Breath of Qi”): idle Qi filled
 * the mortal realm in a minute, and the tale then told the breakthrough twenty minutes after it happened (audit,
 * Dec 2026). The realms past the Script wait, in every game, for the ending that opens them (its scene asks for
 * Eternal Dao Monarch, so it can always be read by then). No other realm is held. Returns the scene's title, or null.
 */
export function breakthroughHeld(
  state: Pick<GameState, "storyLed" | "realmIndex" | "storyChapterIndex" | "storyBeatIndex"> & Partial<Pick<GameState, "storyFlags">>
): string | null {
  if (state.realmIndex === STORY_LAST_REALM) {
    return endingFlag(state.storyFlags ?? []) ? null : MAIN_STORY_CHAPTERS.at(-1)?.beats.at(-1)?.title ?? null;
  }
  if (!state.storyLed || state.realmIndex !== 0) return null;
  for (let ch = 0; ch < MAIN_STORY_CHAPTERS.length; ch++) {
    const beats = MAIN_STORY_CHAPTERS[ch]?.beats ?? [];
    for (let b = 0; b < beats.length; b++) {
      const beat = beats[b];
      if (beat.objectiveType !== "realm" || (beat.target ?? 0) < 1) continue;
      const before = state.storyChapterIndex < ch || (state.storyChapterIndex === ch && state.storyBeatIndex < b);
      return before ? beat.title : null;
    }
  }
  return null;
}
