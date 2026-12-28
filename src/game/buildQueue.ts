// The builders' queue. Each crew raises one hall at a time (one crew at first; two more can be hired for good with
// Spirit Stones: CREW_COSTS); the halls you name while the builders are busy wait their turn
// and start by themselves when the work before them ends, while you are away too (owner's save, Dec 2026: 3.5M stones
// in hand, every next level a few thousand, each taking 4 to 48 hours, and every other hall reading “Another hall
// restoring”: some 2,400 hours of upgrades started one tap at a time).
//
// A queued hall is paid for when its work starts, not when it is named: one that cannot be paid then keeps its place
// at the head and the queue waits for it (a hall short of materials can be queued with idle builders too: it starts
// when they are in). A hall stands in the queue once (one more level of it), and only one crew works on it at a time.

import type { GameState } from "../types/game";
import { BUILDINGS } from "../data/gameData";
import { canPay, getBuildingUpgradeCost, getCompanionHallFit, payCost } from "../data/sectBuildings";
import { buildDurationMs, buildJobs, createJob, hallBuildFactor } from "../data/timedActions";

/** What each crew beside the first costs, hired for good (owner's save, 28 Dec 2026: 4.8M stones, most halls asking
 *  under 1,200, so the stones waited on the one crew's hours). */
export const CREW_COSTS = [300_000, 1_500_000] as const;

type Crewed = Pick<GameState, "builderCrews">;
/** Crews at work for you: one, and those hired. */
export const crews = (state: Crewed): number => 1 + Math.max(0, Math.min(CREW_COSTS.length, state.builderCrews ?? 0));
/** The next crew's price, or null when all are hired. */
export const nextCrewCost = (state: Crewed): number | null => CREW_COSTS[crews(state) - 1] ?? null;
/** Crews with nothing in hand. */
export const freeCrews = (state: Pick<GameState, "builderCrews" | "jobs">): number => Math.max(0, crews(state) - buildJobs(state).length);
/** Is a crew at work on this hall? */
export const underWork = (state: Pick<GameState, "jobs">, id: string): boolean => buildJobs(state).some((j) => j.targetId === id);

/** Hire the next crew: it takes up the queue at once. */
export function hireCrew(state: GameState, now = Date.now()): GameState {
  const cost = nextCrewCost(state);
  if (cost === null || state.stones < cost) return state;
  const next: GameState = {
    ...state,
    stones: state.stones - cost,
    builderCrews: crews(state),
    log: [`Day ${state.day}: A ${crews(state) === 1 ? "second" : "third"} crew of builders entered your service.`, ...state.log].slice(0, 30),
  };
  return startNextQueued(next, now);
}

/** The level a hall stands at once the work under way on it (if any) is done: what a queued order builds from. */
function levelAfterRunning(state: GameState, id: string): number {
  const lvl = state.buildings[id] ?? 0;
  return underWork(state, id) ? lvl + 1 : lvl;
}

/** The halls waiting for the builders, in order (halls that can go no higher are left out). */
export function buildQueue(state: Pick<GameState, "buildQueue" | "buildings" | "jobs">): string[] {
  return (state.buildQueue ?? []).filter((id, i, all) => {
    const def = BUILDINGS.find((b) => b.id === id);
    return Boolean(def) && all.indexOf(id) === i && levelAfterRunning(state as GameState, id) < def!.maxLevel;
  });
}

/** A hall's place in the queue, from 1; 0 when it is not waiting. */
export const queuePlace = (state: Pick<GameState, "buildQueue" | "buildings" | "jobs">, id: string): number => buildQueue(state).indexOf(id) + 1;

/** Can this hall be put in the queue now? For a level it still has, while its work cannot start at once: the
 *  builders are busy, or its materials are short (it then starts the moment they are in). */
export function canQueueBuild(state: GameState, id: string): boolean {
  const def = BUILDINGS.find((b) => b.id === id);
  if (!def || queuePlace(state, id) > 0 || levelAfterRunning(state, id) >= def.maxLevel) return false;
  return freeCrews(state) === 0 || underWork(state, id) || !canPay(state, getBuildingUpgradeCost(id, state.buildings[id] ?? 0, state));
}

export function queueBuild(state: GameState, id: string): GameState {
  return canQueueBuild(state, id) ? { ...state, buildQueue: [...buildQueue(state), id] } : state;
}

export function unqueueBuild(state: GameState, id: string): GameState {
  return (state.buildQueue ?? []).includes(id) ? { ...state, buildQueue: buildQueue(state).filter((x) => x !== id) } : state;
}

/** How long the next level of a hall takes with its Hall Master (none, once companions have joined, is slower). */
export function buildTimeMs(state: GameState, id: string, nextLevel: number): number {
  const slot = state.buildingMasters?.[id];
  const master = slot?.companionId ? state.companions.find((c) => c.id === slot.companionId) : null;
  const fit = master ? getCompanionHallFit(master, id, slot?.mode, nextLevel) : null;
  return Math.max(4000, Math.round(buildDurationMs(nextLevel) * hallBuildFactor(state, id, fit?.tier)));
}

/** Pay for a hall's next level and set a crew to it. The same state back when every crew is busy, one is on this hall
 *  already, the hall is at its peak, or the materials are short. */
export function startBuild(state: GameState, id: string, now = Date.now()): GameState {
  const def = BUILDINGS.find((b) => b.id === id);
  if (!def || freeCrews(state) === 0 || underWork(state, id)) return state;
  const lvl = state.buildings[id] ?? 0;
  if (lvl >= def.maxLevel) return state;
  const cost = getBuildingUpgradeCost(id, lvl, state);
  if (!canPay(state, cost)) return state;
  const nextLvl = lvl + 1;
  const slot = state.buildingMasters?.[id];
  const master = slot?.companionId ? state.companions.find((c) => c.id === slot.companionId) : null;
  const job = createJob("build", id, `${lvl === 0 ? "Restore" : "Reconstruct"} ${def.name} Lv.${nextLvl}`, buildTimeMs(state, id, nextLvl), now);
  const line = `Day ${state.day}: ${master ? master.name : "Workers"} began ${lvl === 0 ? "restoring the ruins of" : "reconstructing"} ${def.name} to Lv.${nextLvl}.`;
  return {
    ...payCost(state, cost),
    jobs: [...(state.jobs ?? []), job],
    ...(state.buildQueue ? { buildQueue: buildQueue(state).filter((x) => x !== id) } : {}),
    log: [line, ...state.log].slice(0, 30),
  };
}

/** The next hall in the queue a free crew can take: the first no crew is on yet. */
const nextInQueue = (state: GameState): string | undefined => buildQueue(state).find((id) => !underWork(state, id));

/** The hall the queue puts up next. */
export const nextQueuedHall = (state: GameState): string | undefined => (state.buildQueue?.length ? nextInQueue(state) : undefined);

/** Free crews take the halls at the head of the queue, as from `at` (the moment the work before them ended, so time
 *  away is not lost). The same state back when nothing waits or the next cannot be paid yet. */
export function startNextQueued(state: GameState, at = Date.now()): GameState {
  if (!state.buildQueue?.length || freeCrews(state) === 0) return state;
  const queue = buildQueue(state);
  if (queue.length !== state.buildQueue.length) state = { ...state, buildQueue: queue };
  while (freeCrews(state) > 0) {
    const id = nextInQueue(state);
    const next = id ? startBuild(state, id, at) : state;
    if (next === state) break;
    state = next;
  }
  return state;
}

/** The next hall in the queue waits for materials (a crew is free and it cannot be paid). */
export function queueWaitsForMaterials(state: GameState): boolean {
  const id = freeCrews(state) > 0 ? nextInQueue(state) : undefined;
  return Boolean(id) && !canPay(state, getBuildingUpgradeCost(id!, state.buildings[id!] ?? 0, state));
}
