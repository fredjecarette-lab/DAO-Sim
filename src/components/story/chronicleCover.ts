import type { GameState } from "../../types/game";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import type { BookCoverProps } from "../companions/BookOpening";
import { chapterArt } from "./storyShared";

/** The Chronicle's binding: black cloth and gold, the chapter you are in let into the cover, and the 史 seal. */
export function chronicleCover(game: GameState): BookCoverProps {
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? MAIN_STORY_CHAPTERS[0];
  return { title: "The Chronicle", ink: "#2a221a", glyph: "史", painting: chapter ? chapterArt(chapter.id) : undefined };
}
