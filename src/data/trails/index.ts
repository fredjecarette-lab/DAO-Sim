// Treasure trails' words (game/trails.ts): the riddles and treasures, and each companion's lines on a trail.
import { TRAIL_LINES_A } from "./companionLinesA";
import { TRAIL_LINES_B } from "./companionLinesB";
import type { TrailCompanionLines } from "./types";

export type { TrailCompanionLines, TrailRiddles, TrailTier, TrailTreasure } from "./types";
export { TRAIL_RIDDLES, TRAIL_TREASURES } from "./riddles";

export const TRAIL_LINES: Record<string, TrailCompanionLines> = { ...TRAIL_LINES_A, ...TRAIL_LINES_B };
