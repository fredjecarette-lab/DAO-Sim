// The builders' queue. One hall is raised at a time; the halls you name while the builders are busy wait their turn
// and start by themselves when the work before them ends, while you are away too (owner's save, Dec 2026: 3.5M stones
// in hand, every next level a few thousand, each taking 4 to 48 hours, and every other hall reading “Another hall
// restoring”: some 2,400 hours of upgrades started one tap at a time).
//
// A queued hall is paid for when its work starts, not when it is named: one that cannot be paid then keeps its place
// at the head and the queue waits for it (a hall short of materials can be queued with idle builders too: it starts
// when they are in). A hall stands in the queue once (one more level of it).

import type { GameState } from "../types/game";
import { BUILDINGS } from "../data/gameData";
import { canPay, getBuildingUpgradeCost, getCompanionHallFit, payCost } from "../data/sectBuildings";
import { buildDurationMs, createJob, getJob, hallBuildFactor } from "../data/timedActions";

/** The level a hall stands at once the work under way on it (if any) is done: what a queued order builds from. */
function levelAfterRunning(state: GameState, id: string): number {
  const lvl = state.buildings[id] ?? 0;
  return getJob(state, "build")?.targetId === id ? lvl + 1 : lvl;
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
  return Boolean(getJob(state, "build")) || !canPay(state, getBuildingUpgradeCost(id, state.buildings[id] ?? 0, state));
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

/** Pay for a hall's next level and set the builders to it. The same state back when they are busy, the hall is at
 *  its peak, or the materials are short. */
export function startBuild(state: GameState, id: string, now = Date.now()): GameState {
  const def = BUILDINGS.find((b) => b.id === id);
  if (!def || getJob(state, "build")) return state;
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

/** The builders are free: the hall at the head of the queue starts, as from `at` (the moment the work before it
 *  ended, so time away is not lost). The same state back when nothing waits or the head cannot be paid yet. */
export function startNextQueued(state: GameState, at = Date.now()): GameState {
  if (!state.buildQueue?.length || getJob(state, "build")) return state;
  const queue = buildQueue(state);
  if (queue.length !== state.buildQueue.length) state = { ...state, buildQueue: queue };
  return queue.length ? startBuild(state, queue[0], at) : state;
}

/** The head of the queue waits for materials (the builders are free and it cannot be paid). */
export function queueWaitsForMaterials(state: GameState): boolean {
  const head = buildQueue(state)[0];
  if (!head || getJob(state, "build")) return false;
  return !canPay(state, getBuildingUpgradeCost(head, state.buildings[head] ?? 0, state));
}
