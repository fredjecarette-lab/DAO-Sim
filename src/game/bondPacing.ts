// Bond-scene pacing: the romance (or brotherhood) never runs ahead of the talks it is written to follow.
// Playtest (Dec 2026): stats alone opened the scenes, so a companion was crowned before the talk that still
// asked who you were sweet on, and one went from a first talk to a bond scene in five minutes.
// - Bond scene N waits until N talks' worth of her main story has been heard (scene 1 after talk 1,
//   scene 2 after talk 3, … scene 5 after talk 9: her talks are written in that order).
// - A real rest between two bond scenes, so they arrive over days, not in one sitting.
// - Early "getting to know you" talks are not offered once she is well past the stage they assume
//   (a save that raced ahead), and count as heard for the pacing above, as does a talk passed by for good
//   (its co-star never came in time, or a later talk was heard first: guidedDialogue talkPassed).
// No imports from gameData or guidedDialogue (both use this file).

import type { Companion, GameState, MilestoneSceneDef } from "../types/game";
import type { CompanionTalk } from "../types/companionStory";
import { COMPANION_TALKS } from "../data/companions";
import { missingCostars } from "../data/companions/costars";

export const BOND_PACING = {
  /** Real rest between two bond scenes with the same companion. */
  sceneGapMs: 10 * 3600 * 1000,
  /** Main-story talks heard before bond scene `n` (1-based) opens. */
  talksForScene: (n: number) => Math.max(1, 2 * n - 1),
  /** Main talks up to this number can be outgrown (the first meetings). */
  outgrowUpTo: 4,
};

/** "linyue_t03" → 3; null for any other talk (life together, echoes, moments). */
export function mainTalkNumber(companionId: string, talkId: string): number | null {
  const m = talkId.match(/^([a-z]+)_t(\d+)$/);
  return m && m[1] === companionId ? Number(m[2]) : null;
}

/** Bond scenes shared (a wedded domain maiden counts as all five), as guidedDialogue's milestonesDone. */
function scenesDone(c: Companion, state: GameState): number {
  const n = c.completedMilestones?.length ?? 0;
  return state.storyFlags?.includes(`wed_${c.id}`) ? Math.max(n, 5) : n;
}

/**
 * Has she outgrown this talk? An early main talk (first meetings, no story choice recorded in it) once she is
 * two bond scenes past the stage it was written for, or any talk past its own `maxMilestones`. Such a talk is
 * not offered, and the talks after it go on as if it had been heard.
 */
export function talkOutgrown(t: CompanionTalk, c: Companion, state: GameState): boolean {
  const done = scenesDone(c, state);
  if (t.unlock.maxMilestones !== undefined && done > t.unlock.maxMilestones) return true;
  const k = mainTalkNumber(c.id, t.id);
  if (k === null || k > BOND_PACING.outgrowUpTo) return false;
  // A talk that records a choice (a flag later scenes branch on) always plays.
  if (t.stages.some((s) => s.options.some((o) => o.setFlag))) return false;
  // With the pacing below, after k-1 talks at most floor(k/2) scenes are possible: one more is still in step.
  return done > Math.floor(k / 2) + 1;
}

/**
 * Is the talk waiting on something outside her own line: a companion in its scene who hasn't joined yet, or a
 * story flag named in `unlock.waitsFor`? Talks are placed so that, in a normal game, it never does.
 */
export function talkWaitsForCostar(t: CompanionTalk, c: Companion, state: GameState): boolean {
  if (t.unlock.waitsFor && !state.storyFlags?.includes(t.unlock.waitsFor)) return true;
  return missingCostars(`talk:${t.id}`, t.stages.map((st) => st.narrative).join("\n"), state.companions, [c.id], state.chatHistory);
}

/** Why a talk will never be offered now (guidedDialogue talkPassed, installed by that file, which imports this
 *  one); until it is installed only outgrown talks are known. */
export type TalkPassed = "outgrown" | "closed" | "lost" | "later" | null;
let talkPassedCheck: (t: CompanionTalk, c: Companion, state: GameState, heard: Set<string>) => TalkPassed = (t, c, state) =>
  talkOutgrown(t, c, state) ? "outgrown" : null;
export function installTalkPassedCheck(fn: typeof talkPassedCheck): void {
  talkPassedCheck = fn;
}

/**
 * Main-story talks heard with her. Outgrown ones count as heard, and so does one passed by for good (its
 * co-star never came in time, or a later talk was heard first). One closed by a choice does not: it was the
 * other road, and its twin has been or will be heard.
 */
export function mainTalksHeard(c: Companion, state: GameState): number {
  const heard = new Set(state.companionStoryProgress?.[c.id]?.completedEpisodes ?? []);
  const talks = COMPANION_TALKS[c.id] ?? [];
  if (talks.length === 0) return [...heard].filter((id) => mainTalkNumber(c.id, id) !== null).length;
  return talks.filter((t) => {
    if (mainTalkNumber(c.id, t.id) === null) return false;
    if (heard.has(t.id)) return true;
    const why = talkPassedCheck(t, c, state, heard);
    return why !== null && why !== "closed";
  }).length;
}

/** How many main talks she has in all (10 for every authored companion; 10 until the talks have loaded). A sovereign
 *  who has not wed you yet counts only the talks she has in her own court: the rest wait for the wedding, which
 *  waits for bond scene 4, so her scenes must not wait for them. */
function mainTalkTotal(c: Companion): number {
  const court = c.staysInDomain && !c.recruited;
  const n = (COMPANION_TALKS[c.id] ?? []).filter((t) => mainTalkNumber(c.id, t.id) !== null && (!court || t.unlock.recruited === false)).length;
  return n || 10;
}

/** When her latest bond scene played (0 = none, or before this was recorded). */
export function lastBondSceneAt(c: Companion, state: GameState, now = Date.now()): number {
  const n = c.completedMilestones?.length ?? 0;
  if (n === 0) return 0;
  const rec = state.bondSceneAt?.[c.id];
  if (!rec) return 0;
  // A scene just played and the stamp lands on the next render: treat it as now.
  return rec.count < n ? now : rec.at;
}

/**
 * What still holds a bond scene back besides its stats, in a compact line ("After her next talk",
 * "In about 6h"); null when the pacing lets it play.
 */
export function bondScenePace(m: MilestoneSceneDef, c: Companion, state: GameState, now = Date.now()): string | null {
  const n = Math.max(1, m.stageNum ?? 1);
  const need = Math.min(BOND_PACING.talksForScene(n), mainTalkTotal(c));
  const heard = mainTalksHeard(c, state);
  if (heard < need) {
    const left = need - heard;
    return left === 1 ? `After ${c.gender === "male" ? "his" : "her"} next talk` : `After ${left} more talks`;
  }
  const last = lastBondSceneAt(c, state, now);
  const wait = last ? last + BOND_PACING.sceneGapMs - now : 0;
  if (wait > 0) {
    const h = Math.ceil(wait / 3_600_000);
    return h <= 1 ? "Within the hour" : `In about ${h}h`;
  }
  return null;
}

/**
 * Records when each companion's bond scenes were shared: a new scene is stamped now, a companion's first one too;
 * a save from before this was tracked is stamped at 0, so nothing already earned is held back. Returns the same state
 * when nothing changed.
 */
export function stampBondScenes(state: GameState, now = Date.now()): GameState {
  let next: Record<string, { count: number; at: number }> | null = null;
  for (const c of state.companions) {
    const n = c.completedMilestones?.length ?? 0;
    const rec = state.bondSceneAt?.[c.id];
    if (rec ? rec.count === n : n === 0) continue;
    next ??= { ...(state.bondSceneAt ?? {}) };
    // No record yet: an older save that never tracked scenes is stamped at 0 (nothing earned is held back); a save
    // that already tracks them is seeing this companion's first scene, which starts the gap like any other.
    next[c.id] = { count: n, at: !rec ? (state.bondSceneAt ? now : 0) : n > rec.count ? now : rec.at };
  }
  return next ? { ...state, bondSceneAt: next } : state;
}
