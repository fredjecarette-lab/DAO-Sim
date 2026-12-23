import type { UnwrittenNightDef } from "./types";
import { UNWRITTEN_NIGHTS_A } from "./nightsA";
import { UNWRITTEN_NIGHTS_B } from "./nightsB";
import { UNWRITTEN_NIGHTS_C } from "./nightsC";
import { UNWRITTEN_NIGHTS_D } from "./nightsD";

/** Each woman's Unwritten night (types.ts), by companion id. */
export const UNWRITTEN_NIGHTS: Record<string, UnwrittenNightDef> = Object.fromEntries(
  [...UNWRITTEN_NIGHTS_A, ...UNWRITTEN_NIGHTS_B, ...UNWRITTEN_NIGHTS_C, ...UNWRITTEN_NIGHTS_D].map((n) => [n.companionId, n])
);
export const unwrittenNightOf = (companionId: string): UnwrittenNightDef | undefined => UNWRITTEN_NIGHTS[companionId];
export type { UnwrittenNightDef } from "./types";
