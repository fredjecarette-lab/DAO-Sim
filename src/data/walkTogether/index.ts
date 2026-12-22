// Li walked together (types.ts): three scenes per companion, written in groupA-E.ts.
import { TOGETHER as A } from "./groupA";
import { TOGETHER as B } from "./groupB";
import { TOGETHER as C } from "./groupC";
import { TOGETHER as D } from "./groupD";
import { TOGETHER as E } from "./groupE";
import type { RoadMilestone } from "./types";

export type { RoadMilestone } from "./types";

export const WALK_TOGETHER: Record<string, RoadMilestone[]> = { ...A, ...B, ...C, ...D, ...E };

/** The far marks (3,000 and 10,000 li), kept apart so each companion's first three stay the set the tests count. */
export { TOGETHER_FAR as WALK_TOGETHER_FAR } from "./far";
