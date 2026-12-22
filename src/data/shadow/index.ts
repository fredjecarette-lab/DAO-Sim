// Under your shadow: the kinds of threat (types.ts). Written in shadowA/shadowB; thanks.ts and echoes.ts add the
// rescued companion's own word and what else the threat touches in your life.
import { SHADOW_A } from "./shadowA";
import { SHADOW_B } from "./shadowB";
import type { ShadowKind } from "./types";

export type { ShadowKind } from "./types";
export { SHADOW_THANKS } from "./thanks";
export { SHADOW_ECHOES } from "./echoes";
export const SHADOW_KINDS: ShadowKind[] = [...SHADOW_A, ...SHADOW_B];
export const SHADOW_BY_ID = new Map(SHADOW_KINDS.map((k) => [k.id, k]));
