import type { Standing } from "./types";
import { STANDING_A } from "./standingA";
import { STANDING_B } from "./standingB";
import { STANDING_C } from "./standingC";
import { STANDING_D } from "./standingD";

export type { Standing, StandingSeen } from "./types";
/** Every finished undertaking, by its companion's id. */
export const STANDING: Record<string, Standing> = { ...STANDING_A, ...STANDING_B, ...STANDING_C, ...STANDING_D };
