// Where the main story first brings in each companion (playtest: "some arrive before the main story mentioned
// them"). A companion the story introduces reaches the Mountain Gate only once that scene has been read: opened
// in the story scroll (GameState.storyBeatsSeen) or already behind you. Companions the story never names keep
// their chapter rule (data/companionsRoster.ts companionGateReady).
import type { Companion, GameState } from "../types/game";
import { MAIN_STORY_CHAPTERS } from "./mainStory";

interface Intro {
  beatId: string;
  chapterIndex: number;
  beatIndex: number;
}
const INTRO = new Map<string, Intro | null>();
const OPENING = new Set(["linyue"]);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The scene that first names this companion, if the main story does (cached). */
export function introOf(c: Pick<Companion, "id" | "name">): Intro | undefined {
  if (!INTRO.has(c.id)) {
    // The personal name, as the scene cast reads it (story/storyShared.ts sceneCompanions).
    const personal = c.name.split(" ").slice(-2).join(" ");
    const rx = new RegExp(`(^|[^\\p{L}'])${esc(personal)}(?![\\p{L}])`, "u");
    let found: Intro | null = null;
    outer: for (const [ci, ch] of MAIN_STORY_CHAPTERS.entries()) {
      for (const [bi, b] of ch.beats.entries()) {
        if (rx.test(`${b.title} ${b.narrator} ${b.objectiveLabel}`)) {
          found = { beatId: b.id, chapterIndex: ci, beatIndex: bi };
          break outer;
        }
      }
    }
    INTRO.set(c.id, found);
  }
  return INTRO.get(c.id) ?? undefined;
}

export function storyIntroOf(companions: Companion[], id: string): Intro | undefined {
  const c = companions.find((x) => x.id === id);
  return c ? introOf(c) : undefined;
}

/** Does the main story bring this companion in (so she arrives with her scene, not on the visitor timer)? */
export function storyBringsIn(c: Pick<Companion, "id" | "name">): boolean {
  return !OPENING.has(c.id) && Boolean(introOf(c));
}

/** Where the story brings her in, for the "yet to meet" line. */
export function introLabel(c: Pick<Companion, "id" | "name">): string | null {
  const i = introOf(c);
  if (!i) return null;
  const ch = MAIN_STORY_CHAPTERS[i.chapterIndex];
  const beat = ch?.beats[i.beatIndex];
  return beat ? `Arrives with the main story: Chapter ${ch.chapterNum}, “${beat.title}”` : null;
}

/** Has the player read the scene that introduces this companion (or does the story never name her)? */
export function introRead(
  state: Pick<GameState, "companions" | "storyChapterIndex" | "storyBeatIndex"> & { storyBeatsSeen?: string[]; storyLog?: { beatId: string }[] },
  id: string
): boolean {
  // Lin Yue opens the game: the tutorial brings her to the gate (data/tutorialSteps.ts TUTORIAL_COMPANION_ID).
  if (OPENING.has(id)) return true;
  const intro = storyIntroOf(state.companions, id);
  if (!intro) return true;
  if (state.storyChapterIndex > intro.chapterIndex) return true;
  if (state.storyChapterIndex === intro.chapterIndex && state.storyBeatIndex > intro.beatIndex) return true;
  if (state.storyBeatsSeen?.includes(intro.beatId)) return true;
  return Boolean(state.storyLog?.some((e) => e.beatId === intro.beatId));
}
