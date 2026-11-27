// Every sect woman's own words for the household storyline (weddingLinesA–C), in one map.
import type { WeddingLines } from "./types";
import { WEDDING_LINES_A } from "./weddingLinesA";
import { WEDDING_LINES_B } from "./weddingLinesB";
import { WEDDING_LINES_C } from "./weddingLinesC";

export const WEDDING_LINES: Record<string, WeddingLines> = { ...WEDDING_LINES_A, ...WEDDING_LINES_B, ...WEDDING_LINES_C };
export type { WeddingLines } from "./types";
