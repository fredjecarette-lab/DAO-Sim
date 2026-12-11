// Surplus at the Shrine and the merchants: a hunter's plumes, hides and meat pile up by the ten thousand with
// nowhere to go (audit, Dec 2026: 52,667 Silver Pheasant Plumes). One tap offers every material above
// what you keep of it; treasures are never swept up.

import type { GameState, ResourceKey } from "../types/game";
import { RESOURCES } from "../data/craftingData";
import { itemOfferValue, itemSellPrice, offerItems } from "./skillsEngine";

/** How many of each material to keep back (the chips), and the one chosen first. */
export const SURPLUS_KEEP = [100, 1000, 5000] as const;
export const DEFAULT_SURPLUS_KEEP = 1000;

export interface SurplusLine {
  key: ResourceKey;
  n: number;
}

/** Every material held above `keep`, biggest pile first (treasures left alone). */
export function surplusOf(state: GameState, keep: number): SurplusLine[] {
  const out: SurplusLine[] = [];
  for (const [k, v] of Object.entries(state.resources ?? {})) {
    const def = RESOURCES[k as ResourceKey];
    if (!def || def.category === "Treasure") continue;
    const n = Math.floor(v ?? 0) - Math.max(0, keep);
    if (n > 0) out.push({ key: k as ResourceKey, n });
  }
  return out.sort((a, b) => b.n - a.n);
}

/** What the surplus comes to: pieces, kinds, offering value (before Rites bonuses) and the merchants' price. */
export function surplusTotals(state: GameState, keep: number): { pieces: number; kinds: number; value: number; stones: number } {
  const lines = surplusOf(state, keep);
  return {
    pieces: lines.reduce((t, l) => t + l.n, 0),
    kinds: lines.length,
    value: lines.reduce((t, l) => t + l.n * itemOfferValue("resource", l.key), 0),
    stones: lines.reduce((t, l) => t + l.n * itemSellPrice("resource", l.key), 0),
  };
}

/** Offer all the surplus at the Ancestral Shrine (Devotion + Dao Rites XP). */
export function offerSurplus(state: GameState, keep: number): GameState | null {
  const lines = surplusOf(state, keep);
  if (!lines.length) return null;
  let next = state;
  for (const l of lines) next = offerItems(next, "resource", l.key, l.n) ?? next;
  return next;
}

