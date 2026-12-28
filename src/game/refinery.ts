// The Forge's Refinery (Forge › Refine): everything done to a piece after it is made. Temper, re-forge, raise, fuse
// and smelt live in reforge.ts and gearSmelt.ts; this adds what the Refinery brought (owner, Dec 2026: “a better
// fitting part of the game”):
// - Temper costs less at a higher Forge (−3% a level, to −30%); smelting gives more Essence (+6% a level).
// - Pass on temper (Forge Lv.3): fold a tempered piece into another; most of its temper carries over.
// - Hold a stat (Forge Lv.5): re-forge the bonus stats but keep one you like, at a higher price.
// - Break down: take a piece apart for some of the materials its blueprint cost, instead of Essence.

import type { GameState, GearAffixStat, GearInstance, GearRarity, ResourceKey } from "../types/game";
import { FORGE_RECIPES, RESOURCES, rollAffixes } from "../data/craftingData";
import { canAfford, canReroll, reforgeCost, value, type ReforgeCost } from "./reforge";
import { canSmelt, forgeLevelOf, smeltXpFor } from "./gearSmelt";
import { addSkillXp } from "./skillsEngine";

export const REFINE_TUNING = {
  /** Temper costs this much less per Forge level, up to `temperDiscountMax`. */
  temperDiscountPerLevel: 0.03,
  temperDiscountMax: 0.3,
  maxTemper: 10,
  /** Forge levels that open the Refinery's later arts. */
  passAt: 3,
  holdAt: 5,
  /** Share of the source's temper levels that carry over (rounded down). */
  passKeep: 0.8,
  /** Passing temper: Essence per level carried, Spirit Stones = the target's value × this. */
  passEssencePerLevel: 2,
  passStones: 0.5,
  /** Holding a stat: a re-roll's Spirit Stones × this, plus this much Essence. */
  holdStoneMult: 2,
  holdEssence: 6,
  /** Break down: the share of the blueprint's materials given back, by rarity; +2% a Forge level, never above 80%. */
  breakdownShare: { Common: 0.3, Spirit: 0.35, Earth: 0.4, Heaven: 0.45, Immortal: 0.55, Legendary: 0.6 } as Record<GearRarity, number>,
  breakdownPerLevel: 0.02,
  breakdownMax: 0.8,
};

const T = REFINE_TUNING;
const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...state.log].slice(0, 30);
const resName = (k: string) => RESOURCES[k as ResourceKey]?.name ?? k;

// ── Temper ────────────────────────────────────────────────────────────────────────────────────────────────

/** The share a Forge of this level takes off tempering. */
export const temperDiscount = (forgeLevel: number) => Math.min(T.temperDiscountMax, T.temperDiscountPerLevel * forgeLevel);

/** One more temper level on this piece, at this Forge. */
export function temperCostAt(state: Pick<GameState, "buildings">, g: GearInstance): { essence: number; stones: number } {
  const k = 1 - temperDiscount(forgeLevelOf(state));
  const next = (g.temperLevel ?? 0) + 1;
  return { essence: Math.max(1, Math.round(next * 2 * k)), stones: Math.max(1, Math.round(next * 25 * k)) };
}

export function canTemper(state: GameState, g: GearInstance): boolean {
  if ((g.temperLevel ?? 0) >= T.maxTemper) return false;
  const c = temperCostAt(state, g);
  return state.stones >= c.stones && (state.resources.refining_essence ?? 0) >= c.essence;
}

/** Temper a piece one level (+12% to its base stats). */
export function temperGear(state: GameState, uid: string): GameState {
  const g = state.inventoryGear.find((x) => x.uid === uid);
  if (!g || !canTemper(state, g)) return state;
  const c = temperCostAt(state, g);
  return {
    ...state,
    stones: state.stones - c.stones,
    resources: { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) - c.essence },
    inventoryGear: state.inventoryGear.map((x) => (x.uid === uid ? { ...x, temperLevel: (x.temperLevel ?? 0) + 1 } : x)),
    log: logLine(state, `Tempered ${g.name} to +${(g.temperLevel ?? 0) + 1}!`),
  };
}

// ── Pass on temper ────────────────────────────────────────────────────────────────────────────────────────

/** The temper a piece would take from another (0 when it gains nothing). */
export function passedTemper(from: GearInstance, to: GearInstance): number {
  const carried = Math.floor((from.temperLevel ?? 0) * T.passKeep);
  return carried > (to.temperLevel ?? 0) ? carried : 0;
}

export function passCost(from: GearInstance, to: GearInstance): ReforgeCost {
  const lv = passedTemper(from, to);
  return { essence: lv * T.passEssencePerLevel, stones: Math.round(value(to) * T.passStones) };
}

/** Pieces whose temper this one could take: smeltable (not worn or kept), not itself, and worth more than it has. */
export function passSources(state: GameState, to: GearInstance): GearInstance[] {
  return state.inventoryGear
    .filter((g) => g.uid !== to.uid && canSmelt(state, g) && passedTemper(g, to) > 0)
    .sort((a, b) => (b.temperLevel ?? 0) - (a.temperLevel ?? 0));
}

/** Why a pass can't happen yet, or null. */
export function passBlocker(state: GameState, from: GearInstance | undefined, to: GearInstance | undefined): string | null {
  if (forgeLevelOf(state) < T.passAt) return `Forge Lv.${T.passAt}`;
  if (!from || !to || from.uid === to.uid) return "Choose a piece";
  if (!canSmelt(state, from)) return "Worn or kept";
  if (passedTemper(from, to) <= 0) return "Nothing to gain";
  if (!canAfford(state, passCost(from, to))) return "Not enough";
  return null;
}

/** Fold `from` into `to`: `to` takes most of its temper and `from` is gone. */
export function passTemper(state: GameState, fromUid: string, toUid: string): GameState {
  const from = state.inventoryGear.find((g) => g.uid === fromUid);
  const to = state.inventoryGear.find((g) => g.uid === toUid);
  if (passBlocker(state, from, to) || !from || !to) return state;
  const lv = passedTemper(from, to);
  const cost = passCost(from, to);
  return {
    ...state,
    stones: state.stones - cost.stones,
    resources: { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) - cost.essence },
    inventoryGear: state.inventoryGear
      .filter((g) => g.uid !== fromUid)
      .map((g) => (g.uid === toUid ? { ...g, temperLevel: lv } : g)),
    log: logLine(state, `Folded ${from.name} into ${to.name}: tempered +${lv}.`),
  };
}

// ── Hold a stat ──────────────────────────────────────────────────────────────────────────────────────────

export function holdCost(g: GearInstance): ReforgeCost {
  const c = reforgeCost(g, "reroll");
  return { ...c, stones: Math.round(c.stones * T.holdStoneMult), essence: c.essence + T.holdEssence };
}

/** New bonus stats, keeping `hold` as it is. */
export function rerollHolding(state: GameState, uid: string, hold: GearAffixStat): GameState {
  const g = state.inventoryGear.find((x) => x.uid === uid);
  const recipe = g && FORGE_RECIPES.find((r) => r.id === g.recipeId);
  const kept = g?.affixes?.find((a) => a.stat === hold);
  if (!g || !recipe || !kept || !canReroll(g) || forgeLevelOf(state) < T.holdAt) return state;
  const cost = holdCost(g);
  if (!canAfford(state, cost)) return state;
  // As many bonus stats as the roll gives (the held one among them), never more.
  const rolled = rollAffixes(recipe, g.rarity);
  const affixes = [kept, ...rolled.filter((a) => a.stat !== hold)].slice(0, Math.max(1, rolled.length));
  const resources = { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) - cost.essence };
  if (cost.material) resources[cost.material.key] = (resources[cost.material.key] ?? 0) - cost.material.amount;
  return {
    ...state,
    stones: state.stones - cost.stones,
    resources,
    inventoryGear: state.inventoryGear.map((x) => (x.uid === uid ? { ...x, affixes } : x)),
    log: logLine(state, `Re-forged ${g.name}, holding its ${hold}.`),
  };
}

// ── Break down ───────────────────────────────────────────────────────────────────────────────────────────

/** The blueprint materials taking this piece apart gives back (empty when its blueprint cost none). */
export function breakdownYield(g: GearInstance, forgeLevel = 0): Partial<Record<ResourceKey, number>> {
  const recipe = FORGE_RECIPES.find((r) => r.id === g.recipeId);
  if (!recipe) return {};
  const share = Math.min(T.breakdownMax, (T.breakdownShare[g.rarity] ?? 0.3) + T.breakdownPerLevel * forgeLevel);
  const out: Partial<Record<ResourceKey, number>> = {};
  (Object.entries(recipe.materials) as [ResourceKey, number][]).forEach(([k, n]) => {
    const got = Math.max(1, Math.floor(n * share));
    if (n > 0) out[k] = got;
  });
  return out;
}

export const canBreakDown = (state: GameState, g: GearInstance) =>
  canSmelt(state, g) && Object.keys(breakdownYield(g)).length > 0;

/** Take these pieces apart (worn, kept and blueprint-less ones are skipped). One log line. */
export function breakDownGear(state: GameState, uids: string[]): GameState {
  const want = new Set(uids);
  const pieces = state.inventoryGear.filter((g) => want.has(g.uid) && canBreakDown(state, g));
  if (!pieces.length) return state;
  const lvl = forgeLevelOf(state);
  const got: Partial<Record<ResourceKey, number>> = {};
  for (const g of pieces) {
    (Object.entries(breakdownYield(g, lvl)) as [ResourceKey, number][]).forEach(([k, n]) => (got[k] = (got[k] ?? 0) + n));
  }
  const resources = { ...state.resources };
  (Object.entries(got) as [ResourceKey, number][]).forEach(([k, n]) => (resources[k] = (resources[k] ?? 0) + n));
  const gone = new Set(pieces.map((g) => g.uid));
  const what = pieces.length === 1 ? pieces[0].name : `${pieces.length} pieces`;
  const parts = (Object.entries(got) as [ResourceKey, number][]).map(([k, n]) => `+${n} ${resName(k)}`);
  // Taking a piece apart teaches what melting it does (gearSmelt.ts SMELT_TUNING.smeltXp).
  const xp = smeltXpFor(state, pieces);
  if (xp > 0) parts.push(`+${xp.toLocaleString()} Forging XP`);
  const next = addSkillXp({ ...state, resources, inventoryGear: state.inventoryGear.filter((g) => !gone.has(g.uid)) }, "forging", xp);
  return { ...next, log: logLine(next, `Broke down ${what}: ${parts.join(", ")}.`) };
}
