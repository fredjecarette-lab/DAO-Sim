// What the Walk leaves you with for good (owner, Dec 2026: “rewards are not compelling”):
// - Roads walked to the end: a region's road is known once you have reached its end, read both its steles and seen
//   every creature of the region on the way. Each known road adds a little to your Qi and your gathering for good,
//   and the first time pays Dao Insight (game/walkEngine.ts, the arrival or the find that completes it).
// - The legs of the road: all the li you have ever walked raise your pace; you walk faster while away and draw more
//   Qi with each stride.
// Kept free of gameData imports: calculateEconomyRates reads it.
import type { GameState } from "../types/game";
import { ZONES } from "../data/martial/zones";
import { routeFor } from "../data/walkRoutes";

export const ROAD_MASTERY_TUNING = {
  /** Per road known: Qi ×(1 + this), gathering + this. */
  qiPerRoad: 0.015,
  gatherPerRoad: 0.01,
  /** Dao Insight the first time a road is known. */
  insight: 2,
};

/** How far along a region's road you are: arrived, steles read, creatures seen. */
export function roadProgress(state: Pick<GameState, "walkFinds">, zoneId: string) {
  const f = state.walkFinds ?? {};
  const zone = ZONES.find((z) => z.id === zoneId);
  const route = routeFor(zoneId);
  const steleKeys = (route?.steles ?? []).map((_, i) => `${zoneId}:${i}`);
  const beastIds = zone ? [...zone.monsters.map((m) => m.id), ...(zone.elite ? [zone.elite.id] : [])] : [];
  const read = new Set(f.steles ?? []);
  const seen = new Set(f.beasts ?? []);
  const arrived = (f.journeys?.[zoneId] ?? 0) > 0;
  const steles = steleKeys.filter((k) => read.has(k)).length;
  const beasts = beastIds.filter((id) => seen.has(id)).length;
  return {
    arrived,
    steles,
    totalSteles: steleKeys.length,
    beasts,
    totalBeasts: beastIds.length,
    known: Boolean(route) && arrived && steles >= steleKeys.length && beasts >= beastIds.length,
  };
}

/** The roads you know end to end. */
export function knownRoads(state: Pick<GameState, "walkFinds">): string[] {
  return ZONES.filter((z) => roadProgress(state, z.id).known).map((z) => z.id);
}

export function roadBonuses(state: Pick<GameState, "walkFinds">): { qiMult: number; gather: number; roads: number } {
  const n = knownRoads(state).length;
  return { qiMult: 1 + n * ROAD_MASTERY_TUNING.qiPerRoad, gather: n * ROAD_MASTERY_TUNING.gatherPerRoad, roads: n };
}

/** The legs of the road: total li walked → a pace (seconds per li while away) and a share more Qi per stride. */
export const WALK_RANKS = [
  { li: 0, name: "Pilgrim", msPerLi: 10_000, qi: 0 },
  { li: 1_000, name: "Wayfarer", msPerLi: 9_000, qi: 0.1 },
  { li: 3_000, name: "Roadwise", msPerLi: 8_000, qi: 0.2 },
  { li: 10_000, name: "Far-walker", msPerLi: 7_000, qi: 0.35 },
  { li: 30_000, name: "Cloud-strider", msPerLi: 6_000, qi: 0.5 },
] as const;

export function walkRank(steps: number) {
  let i = 0;
  while (i + 1 < WALK_RANKS.length && steps >= WALK_RANKS[i + 1].li) i += 1;
  return { ...WALK_RANKS[i], index: i, next: WALK_RANKS[i + 1] };
}
