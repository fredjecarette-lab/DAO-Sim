// A companion's own story, told on the ridge while they walk beside you (owner, Dec 2026: “extra tidbits of
// interesting personal stories for each character”). Eight each: two from the start, then one at Affection or
// Brotherhood 15, 35, 45, 60, 75 and 90 (the last four in more/). Rewards are the base; the Walk scales them.
import type { SpiritWalkChoice } from "../../types/game";

export type WalkLook = "festival" | "winter" | "summer" | "travel" | "battle";

export interface WalkTidbit {
  /** `<companion id>_<short slug>`, unique. */
  id: string;
  /** Affection (Brotherhood for men) needed: 0, 35 or 60 (the first four); 15, 45, 75, 90 (the four more, more/). */
  minAffection: 0 | 15 | 35 | 45 | 60 | 75 | 90;
  /** Their painted outfit that suits the scene (looks/<id>_<look>), shown once they are seen in it. */
  look?: WalkLook;
  title: string;
  text: string;
  /** Three, one of each tone. `companionId` is filled in for you. */
  choices: Omit<SpiritWalkChoice, "companionId">[];
}
