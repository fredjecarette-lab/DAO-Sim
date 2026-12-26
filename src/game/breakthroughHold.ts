import { MAIN_STORY_CHAPTERS } from "../data/mainStory";
import type { GameState } from "../types/game";

/**
 * In a story-led game the first breakthrough waits for the scene that tells it (“First Breath of Qi”): idle Qi filled
 * the mortal realm in a minute, and the tale then told the breakthrough twenty minutes after it happened (audit,
 * Dec 2026). Only the first realm is held, so no later goal can be stuck behind it. Returns the scene's title, or null.
 */
export function breakthroughHeld(state: Pick<GameState, "storyLed" | "realmIndex" | "storyChapterIndex" | "storyBeatIndex">): string | null {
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
