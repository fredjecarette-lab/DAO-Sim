// The Training Grounds' drills (data/sectBuildings.ts TRAINING_DRILLS). A drill is a standing order of rounds: for one
// companion, or for the whole sect in turn (the lowest level first), running by itself, while you are away too
// (owner, Dec 2026: “I can't keep selecting a person to train every couple of minutes”). A round is battle experience
// on the same levels the hunt gives (companion.combatXp → level over XP_TABLE, to Lv.99). It used to be a flat level
// a round, which cost a pill for what the hunt takes days over and had no cap. Supplies are paid up front; stopping
// gives back the rounds not yet run.

import type { Companion, GameState } from "../types/game";
import { computeRomanceStage } from "../data/gameData";
import { TRAINING_DRILLS, canPay, costLines, hallWorkMult, payCost, type ItemCost, type TrainingDrillDef } from "../data/sectBuildings";
import { XP_TABLE } from "../data/skills/xp";
import { SKILL_TUNING } from "../data/skills/tuning";
import { createJob, getJob, jobUnitsDue, stationDurationMs, type TimedJob } from "../data/timedActions";

export const TRAINING_RULES = {
  /** A round gives this much more experience per level of the Grounds. */
  xpPerGroundsLevel: 0.1,
  maxLevel: 99,
  /** `subjectId` of an order for everyone: each round goes to whoever is lowest. */
  wholeSect: "sect",
  /** Battle experience a Dao-Heart Cultivation Manual gives its reader (it gave a flat level: free at Lv.5, worth
   *  170,000 experience at Lv.60). A level or more through Lv.18, most of one at Lv.20, a third at Lv.30. */
  manualXp: 8000,
} as const;

export const drillDef = (id: string): TrainingDrillDef | undefined => TRAINING_DRILLS.find((d) => d.id === id);

/** Battle experience one round gives at this Grounds level. */
export function drillXp(def: TrainingDrillDef, groundsLevel: number): number {
  return Math.round(def.xp * (1 + Math.max(0, groundsLevel - 1) * TRAINING_RULES.xpPerGroundsLevel));
}

/** Who can be trained: those who live at the sect and are not yet at the top. */
export function trainees(state: Pick<GameState, "companions">): Companion[] {
  return state.companions.filter((c) => c.recruited && !c.staysInDomain && c.level < TRAINING_RULES.maxLevel);
}

/** The lowest of them: who the whole sect's next round goes to. */
export function nextTrainee(state: Pick<GameState, "companions">): Companion | null {
  let best: Companion | null = null;
  for (const c of trainees(state)) if (!best || c.level < best.level || (c.level === best.level && xpOf(c) < xpOf(best))) best = c;
  return best;
}

/** Their experience, never below what their level stands for (a level once given flat came without any). */
export const xpOf = (c: Pick<Companion, "level" | "combatXp">): number => Math.max(c.combatXp ?? 0, XP_TABLE[Math.min(TRAINING_RULES.maxLevel, Math.max(1, c.level))] ?? 0);

/** A companion with `gain` more battle experience, and the level it brings them to. */
export function withBattleXp<C extends Pick<Companion, "level" | "combatXp">>(c: C, gain: number): C {
  const combatXp = xpOf(c) + Math.max(0, gain);
  let level = c.level;
  while (level < TRAINING_RULES.maxLevel && combatXp >= XP_TABLE[level + 1]) level += 1;
  return { ...c, combatXp, level };
}

/** A whole level's experience, to the top and no further (a realm taken). */
export const aLevelMore = <C extends Pick<Companion, "level" | "combatXp">>(c: C): C => withBattleXp(c, levelProgress(c).left);

/** Progress through their level, 0…1, and the experience still to go. */
export function levelProgress(c: Pick<Companion, "level" | "combatXp">): { ratio: number; left: number } {
  if (c.level >= TRAINING_RULES.maxLevel) return { ratio: 1, left: 0 };
  const from = XP_TABLE[c.level];
  const to = XP_TABLE[c.level + 1];
  const xp = xpOf(c);
  return { ratio: Math.min(1, Math.max(0, (xp - from) / Math.max(1, to - from))), left: Math.max(0, to - xp) };
}

/** One round's length: the hall's level and its master (data/sectBuildings.ts HALL_WORK). */
export const roundMs = (state: GameState, def: TrainingDrillDef): number =>
  Math.round(stationDurationMs(def.durationSec, state.buildings.martial_arena ?? 0) / hallWorkMult(state, "martial_arena"));

const scaled = (cost: ItemCost, n: number): ItemCost => {
  const each = <K extends string>(m?: Partial<Record<K, number>>) =>
    m ? (Object.fromEntries(Object.entries(m).map(([k, v]) => [k, (v as number) * n])) as Partial<Record<K, number>>) : undefined;
  return { stones: cost.stones ? cost.stones * n : undefined, resources: each(cost.resources), herbs: each(cost.herbs), pills: each(cost.pills), scrolls: each(cost.scrolls) };
};

/** Rounds the supplies on hand pay for. */
export function affordableRounds(state: GameState, def: TrainingDrillDef): number {
  let n = Infinity;
  for (const l of costLines(state, def.cost)) n = Math.min(n, Math.floor(l.have / Math.max(1, l.need)));
  return n === Infinity ? 0 : n;
}

/** The most rounds one order holds: what the supplies pay for, and no more than a night away covers. */
export function maxRounds(state: GameState, def: TrainingDrillDef): number {
  const unitMs = roundMs(state, def);
  const byTime = Math.max(1, Math.floor((SKILL_TUNING.offlineCapHours * 3_600_000) / unitMs));
  return Math.max(0, Math.min(affordableRounds(state, def), byTime));
}

/** Start an order of `count` rounds for a companion, or for the whole sect (`TRAINING_RULES.wholeSect`). */
export function startTraining(state: GameState, drillId: string, who: string, count: number, now = Date.now()): GameState {
  const def = drillDef(drillId);
  const lvl = state.buildings.martial_arena ?? 0;
  if (!def || lvl < def.minLevel || getJob(state, "training")) return state;
  const sect = who === TRAINING_RULES.wholeSect;
  const one = sect ? nextTrainee(state) : trainees(state).find((c) => c.id === who) ?? null;
  if (!one) return state;
  const n = Math.max(1, Math.min(Math.floor(count) || 1, maxRounds(state, def)));
  const cost = scaled(def.cost, n);
  if (!canPay(state, cost)) return state;
  const job = createJob("training", def.id, `${def.name}: ${sect ? "the whole sect" : one.name}`, roundMs(state, def), now, sect ? TRAINING_RULES.wholeSect : one.id, { count: n });
  return {
    ...payCost(state, cost),
    jobs: [...(state.jobs ?? []), job],
    log: [`Day ${state.day}: ${sect ? "The whole sect" : one.name} began ${def.name} at the Training Grounds${n > 1 ? ` (${n} rounds)` : ""}.`, ...state.log].slice(0, 30),
  };
}

/** One finished round: the experience goes to the trainee (the lowest of the sect for an order for everyone). A
 *  round with nobody left to train (all at the top, or gone) gives its supplies back. */
export function finishDrillRound(state: GameState, job: Pick<TimedJob, "targetId" | "subjectId">): GameState {
  const def = drillDef(job.targetId);
  if (!def) return state;
  const target = job.subjectId === TRAINING_RULES.wholeSect ? nextTrainee(state) : trainees(state).find((c) => c.id === job.subjectId) ?? null;
  if (!target) return payCost(state, scaled(def.cost, -1));
  const gain = drillXp(def, state.buildings.martial_arena ?? 0);
  const combatXp = xpOf(target) + gain;
  let level = target.level;
  while (level < TRAINING_RULES.maxLevel && combatXp >= XP_TABLE[level + 1]) level += 1;
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  return {
    ...state,
    companions: state.companions.map((c) => {
      if (c.id !== target.id) return c;
      const next = { ...c, combatXp, level, trust: clamp(c.trust + (def.trust ?? 0)), awe: clamp(c.awe + (def.awe ?? 0)) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    ...(level > target.level ? { log: [`Day ${state.day}: ${target.name} reached Lv.${level} at the Training Grounds.`, ...state.log].slice(0, 30) } : {}),
  };
}

/** Stop the order: rounds already run are kept, the rest of the supplies come back. */
export function stopTraining(state: GameState, jobId: string, now = Date.now()): GameState {
  const job = (state.jobs ?? []).find((j) => j.id === jobId && j.station === "training");
  const def = job && drillDef(job.targetId);
  if (!job || !def) return state;
  const count = job.count ?? 1;
  const due = Math.max(job.unitsDone ?? 0, job.startedAt > now ? 0 : count > 1 ? jobUnitsDue(job, now) : now >= job.endsAt ? 1 : 0);
  let next: GameState = state;
  for (let i = job.unitsDone ?? 0; i < due; i += 1) next = finishDrillRound(next, job);
  const back = count - due;
  if (back > 0) next = payCost(next, scaled(def.cost, -back));
  return { ...next, jobs: (next.jobs ?? []).filter((j) => j.id !== jobId) };
}
