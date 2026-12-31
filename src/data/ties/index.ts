import type { Tie } from "./types";
import { TIES_A } from "./tiesA";
import { TIES_B } from "./tiesB";
import { TIES_C } from "./tiesC";
import { TIES_D } from "./tiesD";

export type { Seen, StandId, Tie, TiePage, TieStep } from "./types";
// The four files hold people from the whole of the court: taken in turn, whoever you have, there is variety.
const FILES = [TIES_A, TIES_B, TIES_C, TIES_D];
export const TIES: Tie[] = Array.from({ length: Math.max(...FILES.map((f) => f.length)) }, (_, i) => FILES.flatMap((f) => f[i] ?? [])).flat();
const BY_ID = new Map(TIES.map((t) => [t.id, t]));
export const tieOf = (id: string): Tie | undefined => BY_ID.get(id);
