import type { ChronicleBookText } from "./types";
import { CHRONICLE_1 } from "./chronicle1";
import { CHRONICLE_2 } from "./chronicle2";
import { CHRONICLE_3 } from "./chronicle3";

export type { ChronicleBookText } from "./types";

const parts = [CHRONICLE_1, CHRONICLE_2, CHRONICLE_3];
export const CHRONICLE_BOOK: Required<Pick<ChronicleBookText, "chapters" | "beats" | "choices">> & { prologue?: string } = {
  prologue: CHRONICLE_1.prologue,
  chapters: Object.assign({}, ...parts.map((p) => p.chapters)),
  beats: Object.assign({}, ...parts.map((p) => p.beats)),
  choices: Object.assign({}, ...parts.map((p) => p.choices)),
};
