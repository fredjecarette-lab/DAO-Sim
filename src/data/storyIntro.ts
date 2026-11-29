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
let INTRO: Map<string, Intro> | null = null;
const OPENING = new Set(["linyue"]);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function intros(companions: Companion[]): Map<string, Intro> {
  if (INTRO) return INTRO;
  const map = new Map<string, Intro>();
  for (const c of companions) {
    // The personal name, as the scene cast reads it (story/storyShared.ts sceneCompanions).
    const personal = c.name.split(" ").slice(-2).join(" ");
    const rx = new RegExp(`(^|[^\\p{L}'])${esc(personal)}(?![\\p{L}])`, "u");
    outer: for (const [ci, ch] of MAIN_STORY_CHAPTERS.entries()) {
      for (const [bi, b] of ch.beats.entries()) {
        if (rx.test(`${b.title} ${b.narrator} ${b.objectiveLabel}`)) {
          map.set(c.id, { beatId: b.id, chapterIndex: ci, beatIndex: bi });
          break outer;
        }
      }
    }
  }
  INTRO = map;
  return map;
}

/** The scene that first names this companion, if the main story does. */
export function storyIntroOf(companions: Companion[], id: string): Intro | undefined {
  return intros(companions).get(id);
}

/** Has the player read the scene that introduces this companion (or does the story never name her)? */
export function introRead(
  state: Pick<GameState, "companions" | "storyChapterIndex" | "storyBeatIndex"> & { storyBeatsSeen?: string[]; storyLog?: { beatId: string }[] },
  id: string
): boolean {
  // Lin Yue opens the game: the tutorial brings her to the gate (data/tutorialSteps.ts TUTORIAL_COMPANION_ID).
  if (OPENING.has(id)) return true;
  const intro = intros(state.companions).get(id);
  if (!intro) return true;
  if (state.storyChapterIndex > intro.chapterIndex) return true;
  if (state.storyChapterIndex === intro.chapterIndex && state.storyBeatIndex > intro.beatIndex) return true;
  if (state.storyBeatsSeen?.includes(intro.beatId)) return true;
  return Boolean(state.storyLog?.some((e) => e.beatId === intro.beatId));
}
