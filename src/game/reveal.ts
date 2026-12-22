// The past-life reveal (STORY_BIBLE §2a): ancient beings sense it early, an ancient being bows to him mid-story
// (the Frost Emperor's shade, Chapter 6), and the full truth lands at the Upper Tribunal when Patriarch Cang, his
// first disciple, knows him (ch9_b6). Before that, no one in the sect is told “ten thousand years” and he deflects
// (“Older than I look.”); after it, everyone knows, and lines may say so.
import type { GameState } from "../types/game";

/** Chapter 9 (index 8), beat 6 (index 5): Cang knows him before the Tribunal. */
export const REVEAL_CHAPTER_INDEX = 8;
export const REVEAL_BEAT_INDEX = 5;
/** For data gated by `minChapter` (1-based): a line that states his age outright opens from this chapter. */
export const REVEAL_MIN_CHAPTER = 10;

/** The court knows who he was: Cang has named him at the Upper Tribunal. */
export function pastRevealed(state: Pick<GameState, "storyChapterIndex" | "storyBeatIndex">): boolean {
  return (
    state.storyChapterIndex > REVEAL_CHAPTER_INDEX ||
    (state.storyChapterIndex === REVEAL_CHAPTER_INDEX && (state.storyBeatIndex ?? 0) > REVEAL_BEAT_INDEX)
  );
}
