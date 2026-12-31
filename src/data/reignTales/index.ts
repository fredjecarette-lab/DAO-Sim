import type { ReignTale } from "./types";
import { REIGN_TALES_A } from "./talesA";
import { REIGN_TALES_B } from "./talesB";
import { REIGN_TALES_C } from "./talesC";

export type { ReignTale, TaleAnswer, TalePage, TalePart, TaleTone } from "./types";
/** In the order they are told, as far as their cast allows (game/reignTales.ts). */
export const REIGN_TALES: ReignTale[] = [...REIGN_TALES_A, ...REIGN_TALES_B, ...REIGN_TALES_C];
