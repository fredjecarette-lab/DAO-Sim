// A realm campaign opens when the main story sends you there (playtest, Nov 2026: “if the story mentions it, that
// campaign should be locked until the story has you go for it”). Each realm belongs to a chapter (`minChapter`),
// and in that chapter one beat asks you to resolve it; the campaign waits for that beat, not just the chapter's
// first page. A realm already fought over, resolved or in progress stays open (older saves keep what they have).
import { MAIN_STORY_CHAPTERS } from "../data/mainStory";
import type { GameState, RealmTarget } from "../types/game";

/** The chapter index (0-based) and beat index whose goal is to resolve domains, for a realm's chapter. */
export function campaignCallBeat(t: Pick<RealmTarget, "minChapter">): { chapter: number; beat: number; title: string } | null {
  const chapter = (t.minChapter ?? 1) - 1;
  const beats = MAIN_STORY_CHAPTERS[chapter]?.beats ?? [];
  const beat = beats.findIndex((b) => b.objectiveType === "conquered");
  return beat >= 0 ? { chapter, beat, title: beats[beat].title } : null;
}

/** Has the story called you to this realm yet? */
export function campaignCalled(
  state: Pick<GameState, "storyChapterIndex" | "storyBeatIndex" | "conqueredRealms" | "realmStatus" | "activeCampaign">,
  t: RealmTarget
): boolean {
  if (state.conqueredRealms.includes(t.id) || state.realmStatus?.[t.id] || state.activeCampaign?.realmId === t.id) return true;
  const call = campaignCallBeat(t);
  if (!call) return state.storyChapterIndex + 1 >= (t.minChapter ?? 1);
  return state.storyChapterIndex > call.chapter || (state.storyChapterIndex === call.chapter && state.storyBeatIndex >= call.beat);
}
