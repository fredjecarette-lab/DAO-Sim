// What each companion says when they come to you (game/callings.ts). Written per companion in callingsA–D.
import { CALLINGS_A } from "./callingsA";
import { CALLINGS_B } from "./callingsB";
import { CALLINGS_C } from "./callingsC";
import { CALLINGS_D } from "./callingsD";
import type { CallingLines } from "./types";

export type { CallingLines } from "./types";

export const CALLINGS: Record<string, CallingLines> = { ...CALLINGS_A, ...CALLINGS_B, ...CALLINGS_C, ...CALLINGS_D };
