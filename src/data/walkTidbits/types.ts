// A companion's own story, told on the ridge while they walk beside you (owner, Dec 2026: “extra tidbits of
// interesting personal stories for each character”). Four each: two from the start, one once you are friends
// (Affection or Brotherhood 35), one once you are close (60). Rewards are the base; the Walk scales them.
import type { SpiritWalkChoice } from "../../types/game";

export type WalkLook = "festival" | "winter" | "summer" | "travel" | "battle";

export interface WalkTidbit {
  /** `<companion id>_<short slug>`, unique. */
  id: string;
  /** Affection (Brotherhood for men) needed: 0, 35 or 60. */
  minAffection: 0 | 35 | 60;
  /** Their painted outfit that suits the scene (looks/<id>_<look>), shown once they are seen in it. */
  look?: WalkLook;
  title: string;
  text: string;
  /** Three, one of each tone. `companionId` is filled in for you. */
  choices: Omit<SpiritWalkChoice, "companionId">[];
}
