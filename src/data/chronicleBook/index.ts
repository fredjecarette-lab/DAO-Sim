import type { ChronicleBookText } from "./types";
import type { MainStoryBeatDef } from "../../types/game";
import { CHRONICLE_1 } from "./chronicle1";
import { CHRONICLE_2 } from "./chronicle2";
import { CHRONICLE_3 } from "./chronicle3";
import { CHRONICLE_VARIANTS_A } from "./variantsA";
import { CHRONICLE_VARIANTS_B } from "./variantsB";

export type { ChronicleBookText } from "./types";

const parts = [CHRONICLE_1, CHRONICLE_2, CHRONICLE_3];
export const CHRONICLE_BOOK: Required<Pick<ChronicleBookText, "chapters" | "beats" | "choices" | "variants">> & { prologue?: string } = {
  prologue: CHRONICLE_1.prologue,
  chapters: Object.assign({}, ...parts.map((p) => p.chapters)),
  beats: Object.assign({}, ...parts.map((p) => p.beats)),
  choices: Object.assign({}, ...parts.map((p) => p.choices)),
  variants: { ...CHRONICLE_VARIANTS_A, ...CHRONICLE_VARIANTS_B },
};

/**
 * A scene as the book tells it: the retelling of the variant the story played (the first whose flag is set, as in
 * the scroll), else the scene's own retelling. Never the in-game narration, which speaks in the present and gives
 * instructions; a beat with no retelling at all falls back to it (a test keeps every beat covered).
 */
export function chronicleBeatText(beat: Pick<MainStoryBeatDef, "id" | "narrator" | "variants">, flags: readonly string[]): string {
  const played = beat.variants?.find((v) => flags.includes(v.flag));
  return (
    (played && CHRONICLE_BOOK.variants[`${beat.id}@${played.flag}`]) ??
    CHRONICLE_BOOK.beats[beat.id] ??
    beat.narrator
  );
}
