// What waits with a companion on her Story page right now: a bond scene she is ready for, a chapter of her
// tale whose needs are all met, or a step of her Unwritten. The “seeks you out” card offers to go there only
// when one does (owner, Dec 2026: “Visit her” led to a page with nothing to continue); a note that asks you
// somewhere offers to go to her instead, and her arrival plays on the card (visitArrival).
import type { AlignmentInfo, Companion, GameState } from "../../types/game";
import { getCompanionMilestones } from "../../data/guidedDialogue";
import { getCompanionBondQuest } from "../../data/storyQuests";
import { taleRestLeft } from "../../game/taleRest";
import { unwrittenReady } from "../../game/unwritten";
import { unwrittenNightWaiting } from "../../game/unwrittenNights";
import { isMilestoneMet } from "./shared";
import { REACH_OUTS } from "../../data/companions";

/**
 * The note asks you somewhere (“Come to the spring”): what plays when you go to her, from the note's `arrive`
 * (data/companions/reachOuts.ts). The “seeks you out” card offers “Go to her” then, even with nothing else waiting.
 */
export function visitArrival(visit: { companionId: string; text: string } | null | undefined): string | undefined {
  if (!visit) return undefined;
  const t = visit.text.trim();
  return (REACH_OUTS[visit.companionId] ?? []).find((n) => n.arrive && n.text.trim() === t)?.arrive;
}

/** The next chapter of her tale can be completed now (the same needs her page checks). */
export function taleChapterReady(state: GameState, c: Companion, playerPower: number, now = Date.now()): boolean {
  if (!c.recruited || c.staysInDomain) return false;
  const quest = getCompanionBondQuest(c, state);
  const step = quest.steps[state.companionQuests?.[c.id] ?? 0];
  if (!step || taleRestLeft(state, c.id, now) > 0) return false;
  const forged = Math.max(state.counters?.forged ?? 0, state.inventoryGear?.length ?? 0);
  const enough = (have: Record<string, number | undefined> | undefined, need: Record<string, number> | undefined) =>
    Object.entries(need ?? {}).every(([k, n]) => (have?.[k] ?? 0) >= n);
  return (
    c.affection >= step.reqAffection &&
    c.trust >= (step.reqTrust ?? 0) &&
    state.stones >= (step.reqStones ?? 0) &&
    (state.pills.qiPill ?? 0) >= (step.reqPills ?? 0) &&
    (state.pills.lotusIncense ?? 0) >= (step.reqIncense ?? 0) &&
    playerPower >= (step.reqPower ?? 0) &&
    forged >= (step.reqForgedCount ?? 0) &&
    enough(state.herbs as Record<string, number>, step.reqHerbs as Record<string, number>) &&
    enough(state.resources as Record<string, number>, step.reqResources as Record<string, number>) &&
    enough(state.scrolls as Record<string, number>, step.reqScrolls as Record<string, number>)
  );
}

/** A story beat waits with her now. */
export function storyWaiting(state: GameState, c: Companion, alignment: AlignmentInfo, playerPower: number, now = Date.now()): boolean {
  const done = new Set(c.completedMilestones ?? []);
  const scene = getCompanionMilestones(c).some(
    (m) => !done.has(m.id) && !(m.elevationRank && c.formalRank) && isMilestoneMet(m, c, state, alignment)
  );
  return scene || taleChapterReady(state, c, playerPower, now) || unwrittenReady(state, c, now) !== null || unwrittenNightWaiting(state, c);
}
