// Every companion's Unwritten arc (types.ts), by companion id.
import type { UnwrittenArc } from "./types";
import { UNWRITTEN_A } from "./unwrittenA";
import { UNWRITTEN_B } from "./unwrittenB";
import { UNWRITTEN_C } from "./unwrittenC";
import { UNWRITTEN_D } from "./unwrittenD";
import { UNWRITTEN_E } from "./unwrittenE";
import { UNWRITTEN_F } from "./unwrittenF";
import { UNWRITTEN_G } from "./unwrittenG";
import { UNWRITTEN_H } from "./unwrittenH";

export const UNWRITTEN: Record<string, UnwrittenArc> = Object.fromEntries(
  [...UNWRITTEN_A, ...UNWRITTEN_B, ...UNWRITTEN_C, ...UNWRITTEN_D, ...UNWRITTEN_E, ...UNWRITTEN_F, ...UNWRITTEN_G, ...UNWRITTEN_H].map((a) => [a.companionId, a])
);
export type { UnwrittenArc, UnwrittenStep, UnwrittenOption, ThreadColour } from "./types";
