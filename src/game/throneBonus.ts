// The Throne's lasting effects (game/throne.ts runs the audiences): what each filled office gives, and each
// region's Order. Pure: only types and the office data, so the economy, hunting and bonus code can call it freely.
import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { OfficeDef, OfficeId, ThroneState } from "../types/throne";
import { OFFICES, OFFICE_IDS, REALM_MAIDENS, officeDef } from "../data/throne/offices";

export const THRONE_RULES = {
  /** A holder who isn't one of the office's best fits gives this share. */
  otherFit: 0.6,
  /** Audiences that can wait (one convenes each local day). */
  bankMax: 2,
  trustMin: 30,
  /** Bond scenes shared (Bond Ladder rungs) before someone can hold an office. */
  rungMin: 1,
  /** A realm maiden's counsel followed in her own realm's case. */
  counselAffection: 2,
  dismissTrust: -5,
  backedTrust: 2,
  overruledTrust: -1,
  orderBase: 50,
  /** At or above: +10% to that region's petition rewards and hunt spoils. At or below: unrest. */
  orderHigh: 70,
  orderLow: 30,
  orderBoost: 0.1,
  /** The Hall of the Sovereign is restored when this chapter begins (1-based). */
  hallChapter: 3,
  /** Righteous Alliance pressure: a Heavenly Demon ruling with no pressure of its own, a demonic story choice. */
  demonRulingPressure: 2,
  demonStoryPressure: 3,
  /** An Alliance case at this threshold (the Conclave) waits for this chapter too. */
  conclaveAt: 90,
  conclaveChapter: 9,
  /** The Empress: Affection when the throne defers to her; when her stay is overruled; Trust when you yield. */
  deferAffection: 2,
  vetoAffection: -3,
  yieldTrust: 3,
};

export const emptyThrone = (): ThroneState => ({ offices: {}, banked: 0, heard: [], rulings: {} });
export const getThrone = (s: Pick<GameState, "throne">): ThroneState => s.throne ?? emptyThrone();

/** A save's throne, made safe (older saves have none). */
export function normalizeThrone(raw: unknown): ThroneState {
  if (!raw || typeof raw !== "object") return emptyThrone();
  const t = raw as Partial<ThroneState>;
  const offices: ThroneState["offices"] = {};
  for (const id of OFFICE_IDS) {
    const v = t.offices?.[id];
    if (typeof v === "string" && v) offices[id] = v;
  }
  const rulings: Record<string, number> = {};
  for (const [k, v] of Object.entries(t.rulings ?? {})) if (typeof v === "number") rulings[k] = v;
  return {
    offices,
    ...(typeof t.day === "string" ? { day: t.day } : {}),
    banked: Math.max(0, Math.min(THRONE_RULES.bankMax, Math.floor(Number(t.banked) || 0))),
    heard: Array.isArray(t.heard) ? t.heard.filter((x): x is string => typeof x === "string") : [],
    rulings,
    ...(Array.isArray(t.order) ? { order: t.order.map((n) => (typeof n === "number" ? Math.max(0, Math.min(100, n)) : THRONE_RULES.orderBase)) } : {}),
    ...(typeof t.pressure === "number" && Number.isFinite(t.pressure) ? { pressure: clampPressure(t.pressure) } : {}),
    ...(typeof t.pressurePeak === "number" && Number.isFinite(t.pressurePeak) ? { pressurePeak: clampPressure(t.pressurePeak) } : {}),
    ...(typeof t.vetoChapter === "number" ? { vetoChapter: t.vetoChapter } : {}),
    ...(strings(t.deferred) ? { deferred: strings(t.deferred) } : {}),
    ...(strings(t.letters) ? { letters: strings(t.letters) } : {}),
    ...(strings(t.climaxSeen) ? { climaxSeen: strings(t.climaxSeen) } : {}),
    ...(t.unrestFor && typeof t.unrestFor === "object"
      ? { unrestFor: Object.fromEntries(Object.entries(t.unrestFor).filter(([, v]) => typeof v === "number")) as Record<string, number> }
      : {}),
  };
}

/** A list of strings from a save, or undefined when it isn't one. */
const strings = (v: unknown): string[] | undefined => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : undefined);

const clampPressure = (n: number) => Math.max(0, Math.min(100, n));

/** The Righteous Alliance's pressure on Cloudpeak (0-100). */
export const getPressure = (s: Pick<GameState, "throne">): number => s.throne?.pressure ?? 0;
/** The highest pressure ever reached (Alliance cases come by it). */
export const peakPressure = (s: Pick<GameState, "throne">): number => Math.max(s.throne?.pressurePeak ?? 0, getPressure(s));
/** The pressure shown (whole points). */
export const pressureShown = (s: Pick<GameState, "throne">): number => Math.round(getPressure(s));

/** The throne with the Alliance's pressure moved by `n` (kept within 0-100). */
export function withPressure(t: ThroneState, n: number): ThroneState {
  if (!n) return t;
  const pressure = clampPressure((t.pressure ?? 0) + n);
  const peak = Math.max(t.pressurePeak ?? 0, t.pressure ?? 0, pressure);
  return { ...t, pressure, ...(peak > 0 ? { pressurePeak: peak } : {}) };
}

/** What the court needs to know of the realms (who has been won). */
export type CourtState = Pick<GameState, "throne" | "companions"> & { realmStatus?: GameState["realmStatus"] };

export const isRealmMaiden = (c: Pick<Companion, "id">) => REALM_MAIDENS.includes(c.id);

/** A realm maiden who keeps her own domain still sits at Cloudpeak's court on audience days once her realm is won
 *  (allied or dominated) or she is wed to the Sovereign: her court and her seat at Cloudpeak open together. */
export function maidenAtCourt(state: { realmStatus?: GameState["realmStatus"] } | undefined, c: Companion): boolean {
  if (!isRealmMaiden(c)) return false;
  const st = state?.realmStatus?.[c.homeRealmId];
  return st === "allied" || st === "dominated" || c.recruited;
}

/** Can this companion take part in the court: living at Cloudpeak, or a realm maiden who sits at court. */
export function atCourt(state: { realmStatus?: GameState["realmStatus"] } | undefined, c: Companion): boolean {
  return c.staysInDomain ? maidenAtCourt(state, c) : c.recruited;
}

/** The companion holding an office, while they are at court. */
export function holderOf(state: CourtState, office: OfficeId): Companion | undefined {
  const id = getThrone(state).offices[office];
  if (!id) return undefined;
  const c = state.companions.find((x) => x.id === id);
  return c && atCourt(state, c) ? c : undefined;
}

export const isFit = (office: OfficeId, companionId: string) => officeDef(office).fits.includes(companionId);
export const fitMult = (office: OfficeId, companionId: string) => (isFit(office, companionId) ? 1 : THRONE_RULES.otherFit);

/** How much of the office's effect applies now: 0 when empty, else 1 or 0.6. */
export function officeScale(state: CourtState, office: OfficeId): number {
  const c = holderOf(state, office);
  return c ? fitMult(office, c.id) : 0;
}

const THRONE_KEYS = new Set(["tributeMult", "ventureMult", "renownMult", "dreadMult", "orderGuard", "campaignMult", "worksDiscount", "pressurePerDay"]);

/** The offices' ordinary bonuses (BuffEffects), scaled by fit; added in collectLifeBonuses. */
export function throneEffects(state: GameState): BuffEffects[] {
  if (!state.throne) return [];
  const out: BuffEffects[] = [];
  for (const o of OFFICES) {
    const k = officeScale(state, o.id);
    if (!k) continue;
    const e: BuffEffects = {};
    for (const [key, v] of Object.entries(o.effects)) if (!THRONE_KEYS.has(key) && typeof v === "number") e[key as keyof BuffEffects] = v * k;
    if (Object.keys(e).length) out.push(e);
  }
  return out;
}

type ThroneKey = "tributeMult" | "ventureMult" | "renownMult" | "dreadMult" | "orderGuard" | "campaignMult" | "worksDiscount" | "pressurePerDay";
/** Sum of one throne-only effect over the filled offices (scaled by fit). */
export function throneValue(state: CourtState, key: ThroneKey): number {
  if (!state.throne) return 0;
  return OFFICES.reduce((sum, o: OfficeDef) => sum + (o.effects[key] ?? 0) * officeScale(state, o.id), 0);
}

/** Spirit Stone income multiplier from the Chancellor. */
export const throneTributeMult = (state: GameState) => 1 + throneValue(state, "tributeMult");
/** Venture parcels' Spirit Stones multiplier. */
export const throneVentureMult = (state: GameState) => 1 + throneValue(state, "ventureMult");
/** The Marshal of Hosts' share of campaign power in the throne duel (0.08 = +8%). */
export const throneCampaignBonus = (state: CourtState) => throneValue(state, "campaignMult");
/** Hall upgrades' Spirit Stone cost multiplier (the Master of Works). */
export const throneWorksMult = (state: CourtState) => 1 - throneValue(state, "worksDiscount");

/** A region's Order (0-100; 50 until a ruling moves it). */
export function regionOrder(state: Pick<GameState, "throne">, zi: number): number {
  return state.throne?.order?.[zi] ?? THRONE_RULES.orderBase;
}

/** +10% to a region's petition rewards and hunt spoils while its Order is high. */
export const orderBoost = (state: Pick<GameState, "throne">, zi: number) => (regionOrder(state, zi) >= THRONE_RULES.orderHigh ? THRONE_RULES.orderBoost : 0);
