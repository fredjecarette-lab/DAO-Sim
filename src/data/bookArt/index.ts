import type { BookPlateSpec, ChroniclePlateSpec } from "./types";
import { PLATES_1 } from "./plates1";
import { PLATES_2 } from "./plates2";
import { PLATES_3 } from "./plates3";
import { PLATES_4 } from "./plates4";
import { CHRONICLE_PLATES } from "./chronicle";

export type { BookPlateSpec, ChroniclePlateSpec } from "./types";
export { CHRONICLE_PLATES };

/** Every companion's book paintings, by companion id. */
export const BOOK_PLATES: Record<string, BookPlateSpec[]> = { ...PLATES_1, ...PLATES_2, ...PLATES_3, ...PLATES_4 };

export const bookPlateId = (companionId: string, n: number) => `${companionId}_${n}`;
export const chroniclePlateId = (p: ChroniclePlateSpec) => `chronicle_${p.id}`;
