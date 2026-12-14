// Every companion's walk stories (types.ts), written in groups; four more each in more/.
import type { WalkTidbit } from "./types";
import { TIDBITS as A } from "./groupA";
import { TIDBITS as B } from "./groupB";
import { TIDBITS as C } from "./groupC";
import { TIDBITS as D } from "./groupD";
import { TIDBITS as E } from "./groupE";
import { TIDBITS as F } from "./groupF";
import { TIDBITS as G } from "./groupG";
import { WALK_TIDBITS_MORE } from "./more";

const FIRST: Record<string, WalkTidbit[]> = { ...A, ...B, ...C, ...D, ...E, ...F, ...G };

/** Eight each: the first four (0, 0, 35, 60) and four more (15, 45, 75, 90), in the order they open. */
export const WALK_TIDBITS: Record<string, WalkTidbit[]> = Object.fromEntries(
  [...new Set([...Object.keys(FIRST), ...Object.keys(WALK_TIDBITS_MORE)])].map((id) => [
    id,
    [...(FIRST[id] ?? []), ...(WALK_TIDBITS_MORE[id] ?? [])].sort((a, b) => a.minAffection - b.minAffection),
  ]),
);
