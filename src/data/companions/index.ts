// All companion story packs, keyed by companion id.
import type { CompanionStoryPack, CompanionTalk } from "../../types/companionStory";
import { TALKS as TA } from "./talksA";
import { TALKS as TB } from "./talksB";
import { TALKS as TC } from "./talksC";
import { PACKS as A } from "./packA";
import { PACKS as B } from "./packB";
import { PACKS as C } from "./packC";

export const COMPANION_PACKS: Record<string, CompanionStoryPack> = Object.fromEntries(
  [...A, ...B, ...C].map((p) => [p.id, p])
);

export function getCompanionPack(id: string): CompanionStoryPack | undefined {
  return COMPANION_PACKS[id];
}

export { COURT_SCENES } from "./courtScenes";

/** Authored conversations per companion id. */
export const COMPANION_TALKS: Record<string, CompanionTalk[]> = { ...TA, ...TB, ...TC };

export { REACH_OUTS } from "./reachOuts";
export { JOINT_SCENES } from "./jointScenes";
