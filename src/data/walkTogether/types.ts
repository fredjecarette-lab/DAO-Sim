// Li walked together on the Spirit Walk (owner, Dec 2026): at 100, 300 and 1,000 li with the same companion,
// a scene of the road you have shared, full screen with their painting, written into their book; then at 3,000 and
// 10,000 li (far.ts), which a daily walker reaches in days and weeks.
import type { SpiritWalkChoice } from "../../types/game";

export interface RoadMilestone {
  li: 100 | 300 | 1000 | 3000 | 10000;
  title: string;
  /** 110-170 words. */
  text: string;
  /** Three, one of each tone. `companionId` is filled in for you. */
  choices: Omit<SpiritWalkChoice, "companionId">[];
  /** At 1,000 li only: what they give you to mark the road (described in words; no picture needed). */
  keepsake?: { name: string; desc: string };
}
