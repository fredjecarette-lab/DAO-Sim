// The painting for a chapter of her tale (her personal quest): art/gemini/tale/<id>_<n> (n = 1–4, brief:
// scripts/scenes-brief.ts), else the bond scene closest to it in her own art (the first three rungs, then her
// crowning for the last chapter, never the night scene). Undefined only when she has no painted art at all.
import { artFor } from "../../data/artRegistry";
import type { Companion } from "../../types/game";

const NEAREST_BOND_SCENE = [1, 2, 3, 5];

export function taleArt(c: Pick<Companion, "id">, chapter: number): string | undefined {
  return artFor("tale", `${c.id}_${chapter}`) ?? artFor("milestones", `${c.id}_m${NEAREST_BOND_SCENE[Math.max(0, Math.min(3, chapter - 1))]}`);
}

/** A sovereign's court tale (3 stages, game/taleKeepsake.ts): art/gemini/tale/<id>_court<n>, else her bond scene
 *  nearest it (the first two rungs, then her crowning for her oath). Undefined when neither is painted: the scene
 *  then shows her domain's painting. */
const NEAREST_FOR_COURT = [1, 2, 5];
export function courtTaleArt(c: Pick<Companion, "id">, stage: number): string | undefined {
  return artFor("tale", `${c.id}_court${stage}`) ?? artFor("milestones", `${c.id}_m${NEAREST_FOR_COURT[Math.max(0, Math.min(2, stage - 1))]}`);
}
