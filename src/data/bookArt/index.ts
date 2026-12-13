import type { BookPlateSpec, ChroniclePlateSpec } from "./types";
import { PLATES_1 } from "./plates1";
import { PLATES_2 } from "./plates2";
import { PLATES_3 } from "./plates3";
import { PLATES_4 } from "./plates4";
import { CHRONICLE_PLATES } from "./chronicle";
import { MORE_1 } from "./more1";
import { MORE_2 } from "./more2";
import { MORE_3 } from "./more3";
import { MORE_4 } from "./more4";
import { MORE_5 } from "./more5";
import { MORE_6 } from "./more6";
import { MORE_7 } from "./more7";
import { MORE_8 } from "./more8";

export type { BookPlateSpec, ChroniclePlateSpec } from "./types";
export { CHRONICLE_PLATES };

/** Every companion's book paintings, by companion id. */
export const BOOK_PLATES: Record<string, BookPlateSpec[]> = {};
for (const set of [PLATES_1, PLATES_2, PLATES_3, PLATES_4, MORE_1, MORE_2, MORE_3, MORE_4, MORE_5, MORE_6, MORE_7, MORE_8])
  for (const [id, ps] of Object.entries(set)) BOOK_PLATES[id] = [...(BOOK_PLATES[id] ?? []), ...ps].sort((a, b) => a.n - b.n);

export const bookPlateId = (companionId: string, n: number) => `${companionId}_${n}`;
export const chroniclePlateId = (p: ChroniclePlateSpec) => `chronicle_${p.id}`;
