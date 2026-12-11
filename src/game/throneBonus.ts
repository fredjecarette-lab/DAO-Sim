// The Throne's lasting effects (game/throne.ts runs the audiences): what each filled office gives, and each
// region's Order. Pure: only types and the office data, so the economy, hunting and bonus code can call it freely.
import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { OfficeDef, OfficeId, ThroneState } from "../types/throne";
import { OFFICES, OFFICE_IDS, officeDef } from "../data/throne/offices";

export const THRONE_RULES = {
  /** A holder who isn't one of the office's best fits gives this share. */
  otherFit: 0.6,
  /** Audiences that can wait (one convenes each local day). */
  bankMax: 2,
  trustMin: 30,
  /** Bond scenes shared (Bond Ladder rungs) before someone can hold an office. */
  rungMin: 1,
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
  };
}

/** The companion holding an office, while they are at Cloudpeak. */
export function holderOf(state: Pick<GameState, "throne" | "companions">, office: OfficeId): Companion | undefined {
  const id = getThrone(state).offices[office];
  if (!id) return undefined;
  const c = state.companions.find((x) => x.id === id);
  return c && c.recruited && !c.staysInDomain ? c : undefined;
}

export const isFit = (office: OfficeId, companionId: string) => officeDef(office).fits.includes(companionId);
export const fitMult = (office: OfficeId, companionId: string) => (isFit(office, companionId) ? 1 : THRONE_RULES.otherFit);

/** How much of the office's effect applies now: 0 when empty, else 1 or 0.6. */
export function officeScale(state: Pick<GameState, "throne" | "companions">, office: OfficeId): number {
  const c = holderOf(state, office);
  return c ? fitMult(office, c.id) : 0;
}

const THRONE_KEYS = new Set(["tributeMult", "ventureMult", "renownMult", "dreadMult", "orderGuard"]);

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

type ThroneKey = "tributeMult" | "ventureMult" | "renownMult" | "dreadMult" | "orderGuard";
/** Sum of one throne-only effect over the filled offices (scaled by fit). */
export function throneValue(state: Pick<GameState, "throne" | "companions">, key: ThroneKey): number {
  if (!state.throne) return 0;
  return OFFICES.reduce((sum, o: OfficeDef) => sum + (o.effects[key] ?? 0) * officeScale(state, o.id), 0);
}

/** Spirit Stone income multiplier from the Chancellor. */
export const throneTributeMult = (state: GameState) => 1 + throneValue(state, "tributeMult");
/** Venture parcels' Spirit Stones multiplier. */
export const throneVentureMult = (state: GameState) => 1 + throneValue(state, "ventureMult");

/** A region's Order (0-100; 50 until a ruling moves it). */
export function regionOrder(state: Pick<GameState, "throne">, zi: number): number {
  return state.throne?.order?.[zi] ?? THRONE_RULES.orderBase;
}

/** +10% to a region's petition rewards and hunt spoils while its Order is high. */
export const orderBoost = (state: Pick<GameState, "throne">, zi: number) => (regionOrder(state, zi) >= THRONE_RULES.orderHigh ? THRONE_RULES.orderBoost : 0);
