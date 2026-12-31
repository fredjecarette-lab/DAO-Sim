import { getCompanionMilestones, getDynamicConversationBeat } from "../../data/guidedDialogue";
import { isMilestoneMet } from "./shared";
import type { Companion, GameState } from "../../types/game";

/** A talk of their own (or a bond scene) is ready: going to them opens it; else you choose what to bring up (game/visits.ts). */
export function talkWaits(state: GameState, c: Companion, alignment: Parameters<typeof isMilestoneMet>[3]): boolean {
  const done = c.completedMilestones ?? [];
  if (getCompanionMilestones(c).some((m) => !done.includes(m.id) && !(m.elevationRank && c.formalRank) && isMilestoneMet(m, c, state, alignment))) return true;
  return getDynamicConversationBeat(c, state, [], 0).options.length > 0;
}
