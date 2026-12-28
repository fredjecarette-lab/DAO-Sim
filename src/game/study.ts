// The Archive's studies (data/sectBuildings.ts LIBRARY_STUDIES). A study is a standing order of rounds at the one desk,
// running by itself, while you are away too: it was a tap every 38 s to 1m 41s, and the save that prompted this
// (Dec 2026) had no study running at all. Supplies are paid up front; stopping gives back the rounds not yet run.
//
// What a round gives, and what keeps an order from being a tap on a mountain of ink:
// - mastery goes to the technique you cultivate, or, once that is mastered, to the next one you know that is not
//   (it used to take the herbs and add seconds past the cap); with every technique mastered the study rests;
// - craft experience grows with the craft's own level, so a manual is still worth reading at Lv.60;
// - Dao Insight has a daily measure that grows faster than the Archive's level (insightMeasure: 3, 8, 13, 20 … 80 at
//   Lv.10; it was a flat three a level, so a tall Archive was barely worth more than a low one): the tree's 849
//   Insight would otherwise fall to two nights of copying slips. The Spirit-Gathering Array's Insight comes out of the same measure
//   (game/consumables.ts): used in number, a thousand scrolls were the whole tree in one tap.

import type { GameState } from "../types/game";
import { TECHNIQUES, TECHNIQUE_MAX_MASTERY, getTechniqueMasteryLevel } from "../data/gameData";
import { LIBRARY_STUDIES, canPay, costLines, hallWorkMult, payCost, type ItemCost, type LibraryStudyDef } from "../data/sectBuildings";
import { levelForXp } from "../data/skills/xp";
import { SKILL_TUNING } from "../data/skills/tuning";
import { createJob, getJob, jobUnitsDue, stationDurationMs, type TimedJob } from "../data/timedActions";
import { addSkillXp } from "./skillsEngine";

export const STUDY_RULES = {
  /** Dao Insight the desk can yield in a day: this much per Archive level, and half the level squared on top. */
  insightPerDayPerLevel: 3,
  insightPerDayPerLevelSq: 0.5,
  /** A manual's experience grows by this much per level of its craft. */
  skillXpPerLevel: 0.05,
} as const;

export const studyDef = (id: string): LibraryStudyDef | undefined => LIBRARY_STUDIES.find((d) => d.id === id);

const dayKey = (now: number): string => {
  const d = new Date(now);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** Seconds of cultivation at which a technique is mastered (mastery Lv.10). A function: this module loads inside
 *  gameData's own import cycle, before its constants exist. */
export const masteredSec = (): number => 240 * (TECHNIQUE_MAX_MASTERY - 1) ** 2;
const mastered = (state: GameState, id: string): boolean => getTechniqueMasteryLevel(state.techniqueMastery?.[id] ?? 0) >= TECHNIQUE_MAX_MASTERY;

/** The technique a mastery study deepens: the one you cultivate, else the first you know that is not yet mastered. */
export function studyTechnique(state: GameState): string | null {
  if (state.activeTechniqueId && !mastered(state, state.activeTechniqueId)) return state.activeTechniqueId;
  const known = new Set(state.unlockedTechniques ?? []);
  return TECHNIQUES.find((t) => known.has(t.id) && !mastered(state, t.id))?.id ?? null;
}

/** Dao Insight the desk can yield in a day at this Archive level. */
export function insightMeasure(level: number): number {
  const L = Math.max(1, level);
  return L * STUDY_RULES.insightPerDayPerLevel + Math.floor(L * L * STUDY_RULES.insightPerDayPerLevelSq);
}

/** Dao Insight the desk may still yield today. */
export function insightLeftToday(state: GameState, now = Date.now()): number {
  const cap = insightMeasure(state.buildings.scripture_tower ?? 0);
  const used = state.studyInsight?.day === dayKey(now) ? state.studyInsight.n : 0;
  return Math.max(0, cap - used);
}

/** Dao Insight learned by rote (a study, a Spirit-Gathering Array unfurled) comes out of the one daily measure: as
 *  much of `want` as today still holds. */
export function gainMeasuredInsight(state: GameState, want: number, now = Date.now()): GameState {
  const got = Math.min(Math.max(0, want), insightLeftToday(state, now));
  if (got <= 0) return state;
  const today = dayKey(now);
  const used = state.studyInsight?.day === today ? state.studyInsight.n : 0;
  return { ...state, insightPoints: state.insightPoints + got, studyInsight: { day: today, n: used + got } };
}

/** Craft experience one round of a manual gives (before the skill bonuses every experience gain takes). */
export function studySkillXp(state: GameState, def: LibraryStudyDef): number {
  const r = def.reward.skillXp;
  if (!r) return 0;
  const lvl = levelForXp(state.skillXp?.[r.skill] ?? 0);
  return Math.round(r.amount * (1 + Math.max(0, lvl - 1) * STUDY_RULES.skillXpPerLevel));
}

/** Why a study cannot run now: every technique mastered, or today's Insight is taken. */
export function studyRests(state: GameState, def: LibraryStudyDef, now = Date.now()): "mastered" | "insight" | null {
  if (def.reward.masterySec && !studyTechnique(state)) return "mastered";
  if (def.reward.insight && insightLeftToday(state, now) < def.reward.insight) return "insight";
  return null;
}

/** One round's length: the hall's level and its master (data/sectBuildings.ts HALL_WORK). */
export const roundMs = (state: GameState, def: LibraryStudyDef): number =>
  Math.round(stationDurationMs(def.durationSec, state.buildings.scripture_tower ?? 0) / hallWorkMult(state, "scripture_tower"));

const scaled = (cost: ItemCost, n: number): ItemCost => {
  const each = <K extends string>(m?: Partial<Record<K, number>>) =>
    m ? (Object.fromEntries(Object.entries(m).map(([k, v]) => [k, (v as number) * n])) as Partial<Record<K, number>>) : undefined;
  return { stones: cost.stones ? cost.stones * n : undefined, resources: each(cost.resources), herbs: each(cost.herbs), pills: each(cost.pills), scrolls: each(cost.scrolls) };
};

/** The most rounds one order holds: what the supplies pay for, a night away, and what the study can still give. */
export function maxStudyRounds(state: GameState, def: LibraryStudyDef, now = Date.now()): number {
  if (studyRests(state, def, now)) return 0;
  let n = Infinity;
  for (const l of costLines(state, def.cost)) n = Math.min(n, Math.floor(l.have / Math.max(1, l.need)));
  if (n === Infinity) n = 1e9;
  const unitMs = roundMs(state, def);
  n = Math.min(n, Math.max(1, Math.floor((SKILL_TUNING.offlineCapHours * 3_600_000) / unitMs)));
  if (def.reward.insight) n = Math.min(n, Math.floor(insightLeftToday(state, now) / def.reward.insight));
  if (def.reward.masterySec) {
    // Enough to master every technique still open, and no more.
    const known = new Set(state.unlockedTechniques ?? []);
    if (state.activeTechniqueId) known.add(state.activeTechniqueId);
    let sec = 0;
    for (const id of known) sec += Math.max(0, masteredSec() - (state.techniqueMastery?.[id] ?? 0));
    n = Math.min(n, Math.ceil(sec / def.reward.masterySec));
  }
  return Math.max(0, n);
}

/** Start an order of `count` rounds at the desk. */
export function startStudy(state: GameState, studyId: string, count: number, now = Date.now()): GameState {
  const def = studyDef(studyId);
  const lvl = state.buildings.scripture_tower ?? 0;
  if (!def || lvl < def.minLevel || getJob(state, "library")) return state;
  const most = maxStudyRounds(state, def, now);
  if (most < 1) return state;
  const n = Math.max(1, Math.min(Math.floor(count) || 1, most));
  const cost = scaled(def.cost, n);
  if (!canPay(state, cost)) return state;
  const job = createJob("library", def.id, def.name, roundMs(state, def), now, undefined, { count: n });
  return {
    ...payCost(state, cost),
    jobs: [...(state.jobs ?? []), job],
    log: [`Day ${state.day}: Began studying ${def.name} in the Archive${n > 1 ? ` (${n} rounds)` : ""}.`, ...state.log].slice(0, 30),
  };
}

/** One finished round. A round that can give nothing (all mastered, today's Insight taken) returns its supplies. */
export function finishStudyRound(state: GameState, job: Pick<TimedJob, "targetId">, skillXpMult = 1, now = Date.now()): GameState {
  const def = studyDef(job.targetId);
  if (!def) return state;
  if (studyRests(state, def, now)) return payCost(state, scaled(def.cost, -1));
  const r = def.reward;
  let next: GameState = state;
  if (r.insight) next = gainMeasuredInsight(next, r.insight, now);
  if (r.masterySec) {
    const tech = studyTechnique(next);
    if (tech) next = { ...next, techniqueMastery: { ...next.techniqueMastery, [tech]: Math.min(masteredSec(), (next.techniqueMastery?.[tech] ?? 0) + r.masterySec) } };
  }
  // Through addSkillXp: added raw, a level it crossed was never announced nor its milestone paid.
  if (r.skillXp) next = addSkillXp(next, r.skillXp.skill, Math.round(studySkillXp(state, def) * skillXpMult));
  return next;
}

/** Stop the order: rounds already run are kept, the rest of the supplies come back. */
export function stopStudy(state: GameState, jobId: string, now = Date.now()): GameState {
  const job = (state.jobs ?? []).find((j) => j.id === jobId && j.station === "library");
  const def = job && studyDef(job.targetId);
  if (!job || !def) return state;
  const count = job.count ?? 1;
  const due = Math.max(job.unitsDone ?? 0, job.startedAt > now ? 0 : count > 1 ? jobUnitsDue(job, now) : now >= job.endsAt ? 1 : 0);
  let next: GameState = state;
  for (let i = job.unitsDone ?? 0; i < due; i += 1) next = finishStudyRound(next, job, 1, now);
  const back = count - due;
  if (back > 0) next = payCost(next, scaled(def.cost, -back));
  return { ...next, jobs: (next.jobs ?? []).filter((j) => j.id !== jobId) };
}
