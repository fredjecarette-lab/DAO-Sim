// All companion story packs, keyed by companion id.
import type { CompanionStoryPack } from "../../types/companionStory";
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
