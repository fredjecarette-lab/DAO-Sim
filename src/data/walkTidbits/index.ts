// Every companion's walk stories (types.ts), written in groups.
import type { WalkTidbit } from "./types";
import { TIDBITS as A } from "./groupA";
import { TIDBITS as B } from "./groupB";
import { TIDBITS as C } from "./groupC";
import { TIDBITS as D } from "./groupD";
import { TIDBITS as E } from "./groupE";
import { TIDBITS as F } from "./groupF";
import { TIDBITS as G } from "./groupG";

export const WALK_TIDBITS: Record<string, WalkTidbit[]> = { ...A, ...B, ...C, ...D, ...E, ...F, ...G };
