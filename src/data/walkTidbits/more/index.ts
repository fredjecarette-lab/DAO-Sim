// The four more walk stories per companion (Affection or Brotherhood 15, 45, 75 and 90), written in groups.
import type { WalkTidbit } from "../types";
import { TIDBITS_MORE as A } from "./groupA";
import { TIDBITS_MORE as B } from "./groupB";
import { TIDBITS_MORE as C } from "./groupC";
import { TIDBITS_MORE as D } from "./groupD";
import { TIDBITS_MORE as E } from "./groupE";
import { TIDBITS_MORE as F } from "./groupF";
import { TIDBITS_MORE as G } from "./groupG";

export const WALK_TIDBITS_MORE: Record<string, WalkTidbit[]> = { ...A, ...B, ...C, ...D, ...E, ...F, ...G };
