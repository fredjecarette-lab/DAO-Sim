import type { DialogueTone } from "../../types/game";
import type { Face } from "../terrace/acting";

export const poses = ["pour", "cup", "steps", "rest"] as const;
export type Pose = (typeof poses)[number];
export type Outfit = "guardian" | "summer" | "moon";
// One direction per reply. The words supply the timing, so let her hold it.
type Direction = [face: Face, incline: number, gesture: number];
const quiet: Direction = ["watch", 0, 0];
const replies: Record<
  number,
  Record<"noble" | "charm" | "villain", Direction>
> = {
  1: {
    noble: ["smile", 1.3, 0], // Little Yue bandaged the wrong hand.
    charm: ["wry", -1, 0], // Granny Wen charges double.
    villain: ["surprise", -1.6, 0], // Recognizing the ancient form.
  },
  2: {
    noble: ["sad", 1.4, 0], // She hears her own name.
    charm: ["smile", -1.1, 0], // The joke about his posture.
    villain: ["cold", -0.65, 0], // The truth stings.
  },
  3: {
    noble: ["sad", 1.65, -1.4], // The difficulty of accepting help.
    charm: ["smile", 0.85, -1.6], // He remembered the seeds.
    villain: ["cold", -1.3, 1.3], // Resolve to deal with the ring.
  },
};
export function ease(t: number) {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
}
export function teaCue(step: number, tone: DialogueTone | null, age: number) {
  const reply =
    tone === "noble" || tone === "charm" || tone === "villain"
      ? replies[step]?.[tone]
      : undefined;
  const [face, angle, hand] = reply ?? quiet;
  let pose: Pose = "steps",
    pour = 0,
    raise = 0;
  if (step === 0) {
    pose = age < 4.2 ? "pour" : "rest";
    pour = ease((age - 0.5) / 1.22) * (1 - ease((age - 2.67) / 1.1));
  } else if (step === 1) pose = "rest";
  else if (step === 2 && age < 6.85 && reply) {
    // Take the cup or refill it, then go directly to the steps.
    if (tone === "villain") {
      pose = "pour";
      pour = ease((age - 1.08) / 1.35) * (1 - ease((age - 3.5) / 1.3));
    } else {
      pose = "cup";
      raise =
        (tone === "charm" ? 1 : 0.42) *
        ease((age - 1.2) / 1.65) *
        (1 - ease((age - 3.85) / 1.8));
    }
  }
  return { face, angle, hand, pose, pour, raise };
}
