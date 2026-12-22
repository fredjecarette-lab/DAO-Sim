import type { ConcordSceneDef } from "./types";
import { DUOS_A } from "./duosA";
import { DUOS_B } from "./duosB";
import { BATHS, TRIOS } from "./bathsTrios";
import { COUPLES_A } from "./couplesA";
import { COUPLES_B } from "./couplesB";
import { COURT } from "./court";

/** The five couples the Script never wrote (their arcs end in `kiss_<a>_<b>`). */
export const CONCORD_COUPLES: [string, string][] = [
  ["yunxi", "yemo"],
  ["chilian", "lengshuang"],
  ["fengzhi", "fengling"],
  ["xuanji", "huaqing"],
  ["xinglan", "chiyue"],
];

/** Every scene of the Concord, in the order the hall lists them. */
export const CONCORD_SCENES: ConcordSceneDef[] = [...DUOS_A, ...DUOS_B, ...BATHS, ...COUPLES_A, ...COUPLES_B, ...TRIOS, ...COURT];
