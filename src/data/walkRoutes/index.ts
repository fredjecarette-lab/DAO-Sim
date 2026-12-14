// The Walk's journeys: a road to each of the fourteen regions (types.ts), written in routesA.ts and routesB.ts.
import { ROUTES as ROUTES_A } from "./routesA";
import { ROUTES as ROUTES_B } from "./routesB";
import type { RouteLore } from "./types";

export type { RouteLore, RouteStele } from "./types";

export const WALK_ROUTES: RouteLore[] = [...ROUTES_A, ...ROUTES_B];
const BY_ZONE = new Map(WALK_ROUTES.map((r) => [r.zoneId, r]));
export const routeFor = (zoneId: string): RouteLore | undefined => BY_ZONE.get(zoneId);
