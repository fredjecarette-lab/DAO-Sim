// Under your shadow: the kinds of threat (types.ts). Written in shadowA/shadowB.
import { SHADOW_A } from "./shadowA";
import { SHADOW_B } from "./shadowB";
import type { ShadowKind } from "./types";

export type { ShadowKind } from "./types";
export const SHADOW_KINDS: ShadowKind[] = [...SHADOW_A, ...SHADOW_B];
export const SHADOW_BY_ID = new Map(SHADOW_KINDS.map((k) => [k.id, k]));
