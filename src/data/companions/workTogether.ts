// Working side by side (owner, Dec 2026: the RuneScape hybrid): every companion's favoured craft, what they say when
// you ask them to work beside you, the two scenes the shared hours bring and the keepsake you make together.
// Read by game/workTogether.ts, the craft pages' “Beside you” picker and the Collection Log's “Made Together” shelf.
import { WORK_TOGETHER_A } from "./workTogetherA";
import { WORK_TOGETHER_B } from "./workTogetherB";
import { WORK_TOGETHER_C } from "./workTogetherC";
import { WORK_TOGETHER_D } from "./workTogetherD";
import type { WorkTogetherDef } from "./workTogetherTypes";

export type { WorkScene, WorkTogetherDef } from "./workTogetherTypes";

export const WORK_TOGETHER: Record<string, WorkTogetherDef> = {
  ...WORK_TOGETHER_A,
  ...WORK_TOGETHER_B,
  ...WORK_TOGETHER_C,
  ...WORK_TOGETHER_D,
};

export const WORK_TOGETHER_IDS = Object.keys(WORK_TOGETHER);
