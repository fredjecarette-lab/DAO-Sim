// A station's standing order: what it makes by itself whenever its hands are free, while you are away too (owner's save,
// 28 Dec 2026: every station empty beside thousands of materials; an order ran twelve hours and then waited for a tap).
//
// It works in short orders, paid as each begins, so the materials stay in the bag for the halls and your own orders
// until they are used. An order of yours goes ahead of the next one. It rests at its stock mark, or while the
// materials are short, and takes up again by itself.

import type { GameState } from "../types/game";
import { SKILL_TUNING } from "../data/skills/tuning";
import { stationJobs, type JobStation, type TimedJob } from "../data/timedActions";
import { getTool } from "../data/skills/tools";
import { getBuildingUpgradeCost } from "../data/sectBuildings";
import { nextQueuedHall } from "./buildQueue";
import { affordableUnits, planCraft, startCraft } from "./skillsEngine";

export type StandingStation = Extract<JobStation, "alchemy" | "forge" | "scribe" | "cooking" | "tempering">;
export const STANDING_STATIONS: StandingStation[] = ["alchemy", "forge", "scribe", "cooking", "tempering"];

/** What to make, and the stock it stops at (none: it never stops). */
export interface StandingCraft {
  id: string;
  keep?: number;
}
export type StandingCrafts = Partial<Record<StandingStation, StandingCraft>>;

export const STANDING_RULES = {
  /** One order holds about this much work. */
  orderHours: 1,
  /** The forge always has a mark: each piece takes a place in the bag. */
  forgeKeep: 10,
} as const;

/** How many of what a job makes you hold (pills, talismans, dishes); null for a station that makes pieces. */
export function craftStock(state: GameState, job: Pick<TimedJob, "station" | "targetId">): number | null {
  if (job.station === "alchemy") return state.pills[job.targetId as keyof GameState["pills"]] ?? 0;
  if (job.station === "scribe") return state.scrolls[job.targetId as keyof GameState["scrolls"]] ?? 0;
  if (job.station === "cooking") return state.lifeSkills?.dishes?.[job.targetId] ?? 0;
  return null;
}

/** The stock a standing order counts against its mark: also the forge's pieces of this make in the bag. */
export const standingStock = (state: GameState, station: StandingStation, id: string): number =>
  station === "forge" ? state.inventoryGear.filter((g) => g.recipeId === id).length : craftStock(state, { station, targetId: id }) ?? 0;

/** Set a station's standing order, or lift it (null). A tool is made once, so it is never one. */
export function setStandingCraft(state: GameState, station: StandingStation, order: StandingCraft | null): GameState {
  const rest = { ...state.standingCraft };
  delete rest[station];
  if (!order) return state.standingCraft?.[station] ? { ...state, standingCraft: rest } : state;
  const plan = planCraft(state, station, order.id);
  if (!plan || plan.blocked || getTool(order.id)) return state;
  const keep = station === "tempering" ? undefined : order.keep && order.keep > 0 ? Math.floor(order.keep) : station === "forge" ? STANDING_RULES.forgeKeep : undefined;
  return { ...state, standingCraft: { ...rest, [station]: keep ? { id: order.id, keep } : { id: order.id } } };
}

/** How many of an order the materials cover once the hall next in the builders' queue has its own set aside: an order
 *  that used lotus as fast as it grew kept the Alchemy Hall waiting for ever. Its stones are not held back. */
function unitsLeft(state: GameState, cost: Parameters<typeof affordableUnits>[1]): number {
  const id = nextQueuedHall(state);
  if (!id) return affordableUnits(state, cost);
  const need = getBuildingUpgradeCost(id, state.buildings[id] ?? 0, state);
  const less = <T extends object>(have: T, n?: Partial<Record<string, number>>): T => {
    const out = { ...have } as Record<string, number>;
    for (const [k, v] of Object.entries(n ?? {})) out[k] = Math.max(0, (out[k] ?? 0) - (v ?? 0));
    return out as T;
  };
  return affordableUnits({ ...state, resources: less(state.resources, need.resources), herbs: less(state.herbs, need.herbs) }, cost);
}

/** Why a standing order rests now: its stock is full, or materials are short, or what is left is kept for the next hall; null while it
 *  can work. */
export function standingRests(state: GameState, station: StandingStation): "stocked" | "short" | "hall" | null {
  const order = state.standingCraft?.[station];
  if (!order) return null;
  if (order.keep && standingStock(state, station, order.id) >= order.keep) return "stocked";
  const plan = planCraft(state, station, order.id);
  if (!plan || plan.blocked || affordableUnits(state, plan.unitCost) < 1) return "short";
  return unitsLeft(state, plan.unitCost) < 1 ? "hall" : null;
}

/** Stations with a standing order and free hands start it, as from `at` (the moment the work before it ended, no
 *  further back than time away counts). The same state back when nothing starts. */
export function startStandingCrafts(state: GameState, now = Date.now(), only?: StandingStation, at = now): GameState {
  const orders = state.standingCraft;
  if (!orders) return state;
  for (const station of only ? [only] : STANDING_STATIONS) {
    const order = orders[station];
    if (!order || stationJobs(state, station).length > 0 || standingRests(state, station)) continue;
    const plan = planCraft(state, station, order.id)!;
    const byTime = Math.max(1, Math.floor((STANDING_RULES.orderHours * 3_600_000) / Math.max(1, plan.unitMs)));
    const room = order.keep ? order.keep - standingStock(state, station, order.id) : Infinity;
    const from = Math.min(now, Math.max(at, now - SKILL_TUNING.offlineCapHours * 3_600_000));
    state = startCraft(state, station, order.id, Math.min(byTime, room, unitsLeft(state, plan.unitCost)), from) ?? state;
  }
  return state;
}
