// When a companion's message may arrive (playtest: notes about things that happen later). Any authored note,
// letter or congratulation can carry these; all are optional.
//   minChapter / maxChapter: the main story chapter (1-based, the chapter you are on).
//   flag / notFlag: a story flag that must (not) be set.
//   minTale: how many chapters of her own tale are done (GameState.companionQuests[id]).
import type { GameState } from "../types/game";

export interface StoryGate {
  minChapter?: number;
  maxChapter?: number;
  flag?: string;
  notFlag?: string | string[];
  minTale?: number;
  /** Not once her tale is past this chapter (for notes about something in her tale still to come). */
  maxTale?: number;
  /** Other companions the line refers to without naming them ("the frost saintess"): it waits until each has
   *  joined (names are caught automatically, data/companions/costars.ts). */
  needs?: string[];
}

export function passesGate(
  state: Pick<GameState, "storyChapterIndex" | "storyFlags" | "companionQuests"> & Partial<Pick<GameState, "companions" | "chatHistory">>,
  companionId: string,
  g: StoryGate
): boolean {
  const chapter = state.storyChapterIndex + 1;
  if (g.minChapter && chapter < g.minChapter) return false;
  if (g.maxChapter && chapter > g.maxChapter) return false;
  if (g.flag && !state.storyFlags.includes(g.flag)) return false;
  if (g.notFlag && (Array.isArray(g.notFlag) ? g.notFlag : [g.notFlag]).some((f) => state.storyFlags.includes(f))) return false;
  if (g.minTale && (state.companionQuests?.[companionId] ?? 0) < g.minTale) return false;
  if (g.needs?.length && state.companions) {
    // Joined, or (a sovereign who stays in her domain) someone you have held court with.
    const met = (id: string) => {
      const c = state.companions!.find((x) => x.id === id);
      return Boolean(c && (c.recruited || (c.staysInDomain && (state.chatHistory?.[id]?.length ?? 0) > 0)));
    };
    if (!g.needs.every(met)) return false;
  }
  if (g.maxTale !== undefined && (state.companionQuests?.[companionId] ?? 0) > g.maxTale) return false;
  return true;
}
