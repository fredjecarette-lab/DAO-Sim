// Re-forging (a late-game Spirit Stone sink): re-roll a piece's random bonus stats, or raise its
// rarity one step (Common → Spirit → Earth → Heaven → Immortal). Costs grow with the piece's
// tier, so old gear is cheap to perfect and endgame gear stays a long-term project.

import type { ForgeRecipeDef, GameState, GearInstance, GearRarity, ResourceKey } from "../types/game";
import { asMasterwork } from "../data/masterworks";
import { FORGE_RECIPES, RARITY_MULT, rollAffixes } from "../data/craftingData";
import { ZONES } from "../data/martial/zones";
import { MARTIAL_TUNING as MT } from "../data/martial/tuning";

export const REFORGE_TUNING = {
  /** Stones for a re-roll = the piece's value × this. */
  rerollStones: 1.5,
  /** Stones to raise rarity = value × this × (step number). */
  upgradeStones: 2,
  /** Creature material (the piece's own zone) per re-roll / per rarity step. */
  rerollMaterial: 2,
  upgradeMaterial: 6,
  /** Refining Essence per action (from smelting gear). */
  rerollEssence: 4,
  upgradeEssence: 12,
};

export const RARITY_STEPS: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal"];

/** The zone a piece belongs to (its hunting-ground line, or its tier). */
export function zoneOf(g: GearInstance): number {
  if (g.line !== undefined) return Math.max(0, Math.min(ZONES.length - 1, g.line));
  return Math.max(0, Math.min(ZONES.length - 1, (g.tier ?? 1) - 1));
}

export function value(g: GearInstance): number {
  return MT.refPower[zoneOf(g)] ?? MT.refPower[0];
}

export interface ReforgeCost {
  stones: number;
  essence: number;
  material?: { key: ResourceKey; amount: number };
}

export function nextRarity(g: GearInstance): GearRarity | null {
  if (g.legendary || g.rarity === "Legendary") return null;
  const i = RARITY_STEPS.indexOf(g.rarity);
  return i >= 0 && i < RARITY_STEPS.length - 1 ? RARITY_STEPS[i + 1] : null;
}

export function reforgeCost(g: GearInstance, mode: "reroll" | "upgrade"): ReforgeCost {
  const T = REFORGE_TUNING;
  const mat = ZONES[zoneOf(g)]?.material;
  if (mode === "reroll") {
    return {
      stones: Math.round(value(g) * T.rerollStones),
      essence: T.rerollEssence,
      ...(mat ? { material: { key: mat, amount: T.rerollMaterial } } : {}),
    };
  }
  const step = Math.max(1, RARITY_STEPS.indexOf(g.rarity) + 1);
  return {
    stones: Math.round(value(g) * T.upgradeStones * step),
    essence: T.upgradeEssence * step,
    ...(mat ? { material: { key: mat, amount: T.upgradeMaterial * step } } : {}),
  };
}

export function canAfford(state: GameState, cost: ReforgeCost): boolean {
  if (state.stones < cost.stones) return false;
  if ((state.resources.refining_essence ?? 0) < cost.essence) return false;
  if (cost.material && (state.resources[cost.material.key] ?? 0) < cost.material.amount) return false;
  return true;
}

/** Can this piece roll bonus stats at all? (Common pieces have none.) */
export function canReroll(g: GearInstance): boolean {
  return g.rarity !== "Common";
}

function pay(state: GameState, cost: ReforgeCost): GameState {
  const resources = { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) - cost.essence };
  if (cost.material) resources[cost.material.key] = (resources[cost.material.key] ?? 0) - cost.material.amount;
  return { ...state, stones: state.stones - cost.stones, resources };
}

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...state.log].slice(0, 30);

/** New random bonus stats for this piece (same rarity). */
export function rerollGear(state: GameState, uid: string): GameState {
  const g = state.inventoryGear.find((x) => x.uid === uid);
  const recipe = g && FORGE_RECIPES.find((r) => r.id === g.recipeId);
  if (!g || !recipe || !canReroll(g)) return state;
  const cost = reforgeCost(g, "reroll");
  if (!canAfford(state, cost)) return state;
  const next = pay(state, cost);
  return {
    ...next,
    inventoryGear: next.inventoryGear.map((x) => (x.uid === uid ? { ...x, affixes: rollAffixes(recipe, g.rarity) } : x)),
    log: logLine(state, `Re-forged ${g.name}: new bonus stats.`),
  };
}

/** The piece one rarity step up: base stats grow, and it gains the bonus stats its new rarity allows. Raised to
 *  Immortal, it becomes a masterwork with a name of its own (data/masterworks.ts). Shared with fusing (gearSmelt.ts).
 *  `fresh` is the roll of new bonus stats; pass [] to see the piece before any is rolled. */
export function raisedPiece(g: GearInstance, recipe: ForgeRecipeDef, to: GearRarity, fresh = rollAffixes(recipe, to)): GearInstance {
  const k = RARITY_MULT[to] / RARITY_MULT[g.rarity];
  const scale = (v: number | undefined, dp = 0) => (v ? Number((v * k).toFixed(dp)) : v);
  const stats = {
    ...g.stats,
    power: Math.round(g.stats.power * k),
    qiPerSecBonus: scale(g.stats.qiPerSecBonus, 2) ?? 0,
    tapQiBonus: Math.round(g.stats.tapQiBonus * k),
    breakBonus: Math.round(g.stats.breakBonus * k),
    critChanceBonus: scale(g.stats.critChanceBonus, 3) ?? 0,
    lifestealPct: Math.round(g.stats.lifestealPct * k),
    spoilsPct: Math.round(g.stats.spoilsPct * k),
    ...(g.stats.attack ? { attack: Math.round(g.stats.attack * k) } : {}),
    ...(g.stats.defense ? { defense: Math.round(g.stats.defense * k) } : {}),
    ...(g.stats.hp ? { hp: Math.round(g.stats.hp * k) } : {}),
  };
  // Keep the bonus stats it has; add new ones up to what the new rarity rolls.
  const kept = g.affixes ?? [];
  const have = new Set(kept.map((a) => a.stat));
  const affixes = [...kept, ...fresh.filter((a) => !have.has(a.stat))].slice(0, Math.max(kept.length, fresh.length));
  return asMasterwork({ ...g, rarity: to, stats, affixes });
}

/** One rarity step up: base stats grow, and it gains the bonus stats its new rarity allows. */
export function upgradeGear(state: GameState, uid: string): GameState {
  const g = state.inventoryGear.find((x) => x.uid === uid);
  const recipe = g && FORGE_RECIPES.find((r) => r.id === g.recipeId);
  const to = g && nextRarity(g);
  if (!g || !recipe || !to) return state;
  const cost = reforgeCost(g, "upgrade");
  if (!canAfford(state, cost)) return state;
  const next = pay(state, cost);
  return {
    ...next,
    inventoryGear: next.inventoryGear.map((x) => (x.uid === uid ? raisedPiece(x, recipe, to) : x)),
    log: logLine(state, `Re-forged ${g.name} into ${to} quality!`),
    ...(to === "Immortal" && !g.legendary && !state.pendingMoment ? { pendingMoment: { kind: "masterwork" as const, gearUid: uid } } : {}),
  };
}
