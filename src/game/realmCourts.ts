// The realm courts and the Throne (owner, Dec 2026: the realm maidens hold their own courts, which the Sovereign goes
// to help with): each realm sovereign's court (data/domains) lies in one of the Throne's regions. Judging a case beside
// her steadies that region's Order at Cloudpeak; the Throne hall shows each open court and what waits there.
import type { GameState } from "../types/game";
import { DOMAIN_COURTS, courtProgress, courtReadyIn, domainStage } from "../data/domains";
import { ZONES } from "../data/martial/zones";
import { THRONE_RULES, regionOrder } from "./throneBonus";

/** The Throne region (index into ZONES) each realm's court lies in. */
export const REALM_REGION: Record<string, number> = {
  emerald_bamboo_sanctuary: 0,
  azure_mist_valley: 1,
  crimson_lotus_gorge: 3,
  jade_merchant_city: 4,
  frostveil_domain: 5,
  ashen_blade_wastes: 6,
  velvet_abyss_citadel: 8,
  immortal_citadel: 10,
  starfall_celestial_court: 11,
  crimson_eclipse_abyss: 13,
};

/** Order a case judged at her court adds to the realm's region. */
export const COURT_ORDER_GAIN = 6;

/** The realm whose court lies in a Throne region, if any. */
export const realmOfRegion = (zi: number) => Object.keys(REALM_REGION).find((r) => REALM_REGION[r] === zi);

/** A case judged at a realm court: that region's Order rises (once the Throne holds audiences). */
export function withCourtOrder(state: GameState, realmId: string): GameState {
  const zi = REALM_REGION[realmId];
  if (zi === undefined || !state.throne) return state;
  const order = [...(state.throne.order ?? [])];
  while (order.length < ZONES.length) order.push(THRONE_RULES.orderBase);
  order[zi] = Math.min(100, regionOrder(state, zi) + COURT_ORDER_GAIN);
  return { ...state, throne: { ...state.throne, order } };
}

export type CourtWaiting = "case" | "court" | null;
export interface RealmCourtRow {
  realmId: string;
  companionId: string;
  courtName: string;
  region: number | undefined;
  /** "case": a petition waits for your judgment; "court": a session is ready (tribute, news, a new case). */
  waiting: CourtWaiting;
}

/** The realm courts open to you (realm aligned), in campaign order, and what waits at each. */
export function realmCourtsAtThrone(state: GameState, now: number): RealmCourtRow[] {
  return DOMAIN_COURTS.filter((d) => domainStage(state, d.realmId)).map((d) => {
    const p = courtProgress(state, d.realmId);
    const waiting: CourtWaiting = p.openPetition ? "case" : courtReadyIn(state, d.realmId, now) <= 0 ? "court" : null;
    return { realmId: d.realmId, companionId: d.companionId, courtName: d.courtName, region: REALM_REGION[d.realmId], waiting };
  });
}
