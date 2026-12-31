// Standing orders set once (owner's save, Dec 2026: 298 pieces on the racks, a Lv.99 shrine with no blessing lit):
// the Forge melts spares when the racks fill up, and the Shrine is fed from the surplus whenever its Devotion runs low.
import { BLESSINGS } from "../data/skills/inner";
import type { GameState, GearRarity } from "../types/game";
import { canSmelt, fusePlans, smeltGear, spareGear } from "./gearSmelt";
import { blessingSlots, devotionCap, itemOfferValue, offerItems, skillLevel } from "./skillsEngine";
import { surplusOf } from "./surplus";

export const ORDERS_TUNING = {
  /** The racks are cleared once they hold more than this, down to the second number (alike pieces gather for fusing until then). */
  racksFull: 60,
  racksAfter: 40,
  /** The shrine is fed when Devotion falls under this share of what it holds, up to the second. */
  devotionLow: 0.25,
  devotionFull: 0.9,
};

/** Racks looked at and found to have nothing to melt: not looked at again until they change. */
const LOOKED = new WeakMap<object, GearRarity>();

/** What the order would melt right now at this grade (none while the racks have room). */
export function autoSmeltPieces(state: GameState, upTo: GearRarity) {
  const over = state.inventoryGear.length - ORDERS_TUNING.racksAfter;
  if (state.inventoryGear.length <= ORDERS_TUNING.racksFull) return [];
  const fusing = new Set(fusePlans(state).flatMap((p) => p.pieces.map((g) => g.uid)));
  return spareGear(state, upTo).filter((g) => !fusing.has(g.uid) && canSmelt(state, g)).slice(0, over);
}

/** The Forge's standing order: spares up to the chosen grade are smelted, plainest first; never a worn, kept, legendary
 *  or masterwork piece, the best of a slot, or one that fuses now. */
export function stepAutoSmelt(state: GameState): GameState {
  const upTo = state.autoSmelt;
  const gear = state.inventoryGear;
  if (!upTo || gear.length <= ORDERS_TUNING.racksFull || LOOKED.get(gear) === upTo) return state;
  const melt = autoSmeltPieces(state, upTo);
  const next = melt.length ? smeltGear(state, melt.map((g) => g.uid)) : state;
  if (next === state) LOOKED.set(gear, upTo);
  return next;
}
export const setAutoSmelt = (state: GameState, upTo: GearRarity | null): GameState => stepAutoSmelt({ ...state, autoSmelt: upTo ?? undefined });

/** Feeds the shrine from the biggest piles above what you keep, until it is nearly full (the same state if nothing is spare). */
export function feedShrine(state: GameState): GameState {
  const keep = state.lifeSkills.standingOffer;
  if (keep === undefined) return state;
  const goal = devotionCap(state) * ORDERS_TUNING.devotionFull;
  let next = state;
  for (const l of surplusOf(state, keep)) {
    const room = goal - next.lifeSkills.devotion;
    if (room <= 0) break;
    next = offerItems(next, "resource", l.key, Math.min(l.n, Math.ceil(room / Math.max(1, itemOfferValue("resource", l.key))))) ?? next;
  }
  return next;
}

/** Sets the standing offering (what you keep of each material), or ends it. With no blessing chosen, the strongest you
 *  may invoke are lit. */
export function setStandingOffer(state: GameState, keep: number | null): GameState {
  const life = { ...state.lifeSkills, standingOffer: keep ?? undefined };
  if (keep !== null && !life.activeBlessings.length) {
    const lv = skillLevel(state, "rites");
    life.activeBlessings = BLESSINGS.filter((b) => lv >= b.reqLevel && state.realmIndex >= b.reqRealm)
      .sort((a, b) => b.reqLevel - a.reqLevel)
      .slice(0, blessingSlots(state))
      .map((b) => b.id);
  }
  const next = { ...state, lifeSkills: life };
  return next.lifeSkills.devotion < devotionCap(next) * ORDERS_TUNING.devotionLow ? feedShrine(next) : next;
}
