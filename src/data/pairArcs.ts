// Entwined Fates: questlines in which two companions' stories collide. Rules live here;
// the arcs themselves are in src/data/companions/pairArcsA.ts / pairArcsB.ts.

import type { Companion, GameState, ResourceKey } from "../types/game";
import type { PairArc, PairArcChoice, PairArcStep } from "../types/companionStory";
import { PAIR_ARCS } from "./companions";
import { getAlignmentTypeFromState } from "./guidedDialogue";

export const PAIR_ARC_TUNING = {
  /** Default real hours between two steps of the same arc. */
  restHours: 20,
  /** At most this many arcs can be in progress at once (keeps them spaced out). */
  maxActive: 3,
};

export function arcProgress(state: GameState, arcId: string) {
  return state.pairArcs?.[arcId] ?? { step: 0, lastAt: 0, choices: [] as number[] };
}

/** Both are in your sect (or sworn domain maidens). */
function present(c?: Companion) {
  return Boolean(c && c.recruited && !c.strained);
}

/** A bond scene or talk of this companion's that has played. */
function sceneDone(state: GameState, c: Companion, id: string): boolean {
  return (c.completedMilestones ?? []).includes(id) || (state.companionStoryProgress?.[c.id]?.completedEpisodes ?? []).includes(id);
}

export function arcDone(state: GameState, arc: PairArc) {
  return arcProgress(state, arc.id).step >= arc.steps.length;
}

/** Can this arc begin (or continue)? */
export function arcOpen(state: GameState, arc: PairArc): boolean {
  const a = state.companions.find((c) => c.id === arc.a);
  const b = state.companions.find((c) => c.id === arc.b);
  if (!present(a) || !present(b)) return false;
  if ((arc.minChapter ?? 0) > state.storyChapterIndex + 1) return false;
  if (arc.minAffection && (a!.affection < arc.minAffection || b!.affection < arc.minAffection)) return false;
  if (arc.flag && !state.storyFlags.includes(arc.flag)) return false;
  if (arc.afterScenes?.some((id) => !sceneDone(state, a!, id) && !sceneDone(state, b!, id))) return false;
  // A co-star who hasn't joined: the arc waits (others go ahead).
  if (arc.withCompanions?.some((id) => !state.companions.find((c) => c.id === id)?.recruited)) return false;
  return true;
}

export function activeArcs(state: GameState): PairArc[] {
  return PAIR_ARCS.filter((arc) => {
    const p = arcProgress(state, arc.id);
    return p.step > 0 && p.step < arc.steps.length;
  });
}

/** Arcs to show: in progress, plus new ones that may start (if there's room). */
export function visibleArcs(state: GameState): { arc: PairArc; status: "active" | "new" | "done" }[] {
  const active = activeArcs(state);
  const out: { arc: PairArc; status: "active" | "new" | "done" }[] = active.map((arc) => ({ arc, status: "active" }));
  if (active.length < PAIR_ARC_TUNING.maxActive) {
    PAIR_ARCS.filter((arc) => arcProgress(state, arc.id).step === 0 && arcOpen(state, arc))
      .slice(0, PAIR_ARC_TUNING.maxActive - active.length)
      .forEach((arc) => out.push({ arc, status: "new" }));
  }
  PAIR_ARCS.filter((arc) => arcDone(state, arc)).forEach((arc) => out.push({ arc, status: "done" }));
  return out;
}

/** Milliseconds until the next step may open (0 = now). */
export function arcRestRemaining(state: GameState, arc: PairArc, now = Date.now()): number {
  const p = arcProgress(state, arc.id);
  if (p.step === 0 || p.step >= arc.steps.length) return 0;
  const hours = arc.steps[p.step].restHours ?? PAIR_ARC_TUNING.restHours;
  return Math.max(0, p.lastAt + hours * 3_600_000 - now);
}

/** Unmet requirements for a step, as short labels (empty = ready). */
export function stepGaps(state: GameState, arc: PairArc, step: PairArcStep): { label: string; met: boolean }[] {
  const r = step.req ?? {};
  const a = state.companions.find((c) => c.id === arc.a);
  const b = state.companions.find((c) => c.id === arc.b);
  const out: { label: string; met: boolean }[] = [];
  if (r.minAffection)
    out.push({
      label: `Both at ${r.minAffection} ${a?.gender === "male" && b?.gender === "male" ? "Brotherhood" : "Affection"}`,
      met: (a?.affection ?? 0) >= r.minAffection && (b?.affection ?? 0) >= r.minAffection,
    });
  if (r.minChapter) out.push({ label: `Story chapter ${r.minChapter}`, met: state.storyChapterIndex + 1 >= r.minChapter });
  if (r.realmIndex) out.push({ label: `Realm ${r.realmIndex + 1}`, met: state.realmIndex >= r.realmIndex });
  if (r.stones) out.push({ label: `${r.stones.toLocaleString()} Stones`, met: state.stones >= r.stones });
  for (const [k, n] of Object.entries(r.resources ?? {}) as [ResourceKey, number][])
    out.push({ label: `${n} ${k.replace(/_/g, " ")}`, met: (state.resources[k] ?? 0) >= n });
  if (r.flag) out.push({ label: "A choice made elsewhere", met: state.storyFlags.includes(r.flag) });
  return out;
}

export function choiceVisible(state: GameState, arc: PairArc, ch: PairArcChoice): boolean {
  const r = ch.req;
  if (!r) return true;
  const a = state.companions.find((c) => c.id === arc.a);
  const b = state.companions.find((c) => c.id === arc.b);
  if (r.minAffection && Math.min(a?.affection ?? 0, b?.affection ?? 0) < r.minAffection) return false;
  if (r.minCorruption && Math.max(a?.corruption ?? 0, b?.corruption ?? 0) < r.minCorruption) return false;
  if (r.flag && !state.storyFlags.includes(r.flag)) return false;
  if (r.alignment && !r.alignment.includes(getAlignmentTypeFromState(state))) return false;
  if (r.notFlag && state.storyFlags.includes(r.notFlag)) return false;
  // Idle-game hooks: the Sovereign's realm and name
  if (r.realmIndex && state.realmIndex < r.realmIndex) return false;
  if (r.minRenown && (state.fame?.renown ?? 0) < r.minRenown) return false;
  if (r.minDread && (state.fame?.dread ?? 0) < r.minDread) return false;
  return true;
}

/**
 * When a choice is hidden only by an idle-game gate (realm, renown, dread), a short reason to show on
 * a locked button, so players learn the scene would react to a stronger Sovereign. Null otherwise.
 */
export function choiceLockHint(state: GameState, arc: PairArc, ch: PairArcChoice, realmName: (i: number) => string): string | null {
  const r = ch.req;
  if (!r || choiceVisible(state, arc, ch)) return null;
  const { realmIndex, minRenown, minDread, ...rest } = r;
  if (realmIndex === undefined && minRenown === undefined && minDread === undefined) return null;
  if (!choiceVisible(state, arc, { ...ch, req: rest })) return null; // something else hides it too
  if (realmIndex && state.realmIndex < realmIndex) return `Needs ${realmName(realmIndex)}`;
  if (minRenown && (state.fame?.renown ?? 0) < minRenown) return `Needs Renown ${minRenown}`;
  if (minDread && (state.fame?.dread ?? 0) < minDread) return `Needs Dread ${minDread}`;
  return null;
}

export function arcsFor(companionId: string): PairArc[] {
  return PAIR_ARCS.filter((arc) => arc.a === companionId || arc.b === companionId);
}
