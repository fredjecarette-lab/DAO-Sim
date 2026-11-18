// Travel between the Sect, cities and realm outposts (Phase 8 travel map).
// Walking takes time (also offline). From Foundation Establishment you fly on your sword
// (faster). The Dao Tree skill "Shrink the Earth to an Inch" lets you teleport for Qi.

import type { GameState } from "../types/game";
import { CITIES, REALM_OUTPOSTS, SECT_HOME_TRAVEL_SEC } from "./worldData";
import { mapDistance } from "../components/world/inkWorldMapGeometry";

export const TRAVEL_TUNING = {
  /** Walking seconds per unit of road on the ink travel map (sect → nearest city ≈ 1 min). */
  secPerMapUnit: 0.17,
  minSeconds: 30,
  /** Walking time = the location's base distance × this (base data is 8–35). */
  timeMult: 6,
  /** Between two places away from home: the longer leg × this. */
  crossMult: 0.75,
  /** Sword Flight unlocks at this realm and multiplies travel time. */
  swordFlightRealm: 4,
  swordFlightMult: 0.5,
  /** Dao Tree node that unlocks teleporting. */
  teleportSkill: "shrink_earth",
  /** Teleport Qi = seconds of idle Qi per second of (walking) travel. */
  teleportQiPerTravelSec: 4,
  /** Each rank of the skill above 1 lowers the Qi cost by this much. */
  teleportRankDiscount: 0.25,
};

/** Base distance from the Sect (the data's travelSec). */
export function baseDistance(id: string): number {
  if (id === "sect") return 0;
  const city = CITIES.find((c) => c.id === id);
  if (city) return city.travelSec;
  const outpost = REALM_OUTPOSTS[id];
  if (outpost) return outpost.travelSec;
  return SECT_HOME_TRAVEL_SEC;
}

/** Walking seconds from `from` to `to` (before Sword Flight). */
export function walkSeconds(from: string, to: string): number {
  if (from === to) return 0;
  // Roads on the travel map decide the distance; fall back to the old per-place data.
  const road = mapDistance(from, to);
  if (road > 0) return Math.max(TRAVEL_TUNING.minSeconds, Math.round(road * TRAVEL_TUNING.secPerMapUnit));
  const a = baseDistance(from);
  const b = baseDistance(to);
  const raw = from === "sect" || to === "sect" ? Math.max(a, b, SECT_HOME_TRAVEL_SEC) : Math.max(a, b) * TRAVEL_TUNING.crossMult;
  return Math.round(raw * TRAVEL_TUNING.timeMult);
}

export function hasSwordFlight(state: Pick<GameState, "realmIndex">): boolean {
  return state.realmIndex >= TRAVEL_TUNING.swordFlightRealm;
}

export interface TravelPlan {
  /** Seconds the journey takes (Sword Flight applied). */
  seconds: number;
  flight: boolean;
  /** Teleport: unlocked by the Dao Tree skill; costs Qi from your current layer. */
  teleport: { unlocked: boolean; qi: number };
}

/**
 * Plan a journey. `idleQiPerSec` is your normal idle Qi rate (without seclusion), used for
 * the teleport cost so it scales with your cultivation.
 */
export function travelPlan(state: GameState, targetId: string, idleQiPerSec: number): TravelPlan {
  const from = state.currentLocationId || "sect";
  const walk = walkSeconds(from, targetId);
  const flight = hasSwordFlight(state);
  const rank = state.skills?.[TRAVEL_TUNING.teleportSkill] ?? 0;
  const discount = Math.max(0, rank - 1) * TRAVEL_TUNING.teleportRankDiscount;
  return {
    seconds: Math.max(5, Math.round(walk * (flight ? TRAVEL_TUNING.swordFlightMult : 1))),
    flight,
    teleport: {
      unlocked: rank > 0,
      qi: Math.ceil(Math.max(1, idleQiPerSec) * walk * TRAVEL_TUNING.teleportQiPerTravelSec * (1 - discount)),
    },
  };
}
