// How many of each item you have ever gathered, made or found (GameState.itemTally), for the item lore: past a fair
// number an item tells you a second note, past a great many a third (owner, Dec 2026: “if you have crafted or found
// over a certain amount of an item you unlock more lore”). Counted from what the time ticks bring in (gathering,
// hunting, crafting, the garden) and hand harvests, not from shop purchases. Keys "<kind>:<id>": resource, crop,
// pill, scroll, dish, gear (by recipe).

import type { GameState } from "../types/game";
import { RESOURCES } from "../data/craftingData";
import { ITEM_LORE } from "../data/itemLore";

export type LoreKind = "resource" | "crop" | "pill" | "scroll" | "dish" | "gear";

type Counts = Partial<Record<string, number>> | undefined;

function diff(prefix: string, a: Counts, b: Counts, bump: (k: string, n: number) => void) {
  if (a === b || !b) return;
  for (const k in b) {
    const d = (b[k] ?? 0) - (a?.[k] ?? 0);
    if (d > 0) bump(`${prefix}:${k}`, d);
  }
}

/** Adds what `after` holds more of than `before` to the tally. The same state back when nothing came in. */
export function tallyGains(before: GameState, after: GameState): GameState {
  if (before === after) return after;
  let add: Record<string, number> | null = null;
  const bump = (k: string, n: number) => {
    add ??= {};
    add[k] = (add[k] ?? 0) + n;
  };
  diff("resource", before.resources, after.resources, bump);
  diff("crop", before.herbs, after.herbs, bump);
  diff("pill", before.pills, after.pills, bump);
  diff("scroll", before.scrolls, after.scrolls, bump);
  diff("dish", before.lifeSkills?.dishes, after.lifeSkills?.dishes, bump);
  if (before.inventoryGear !== after.inventoryGear) {
    const had = new Set(before.inventoryGear.map((g) => g.uid));
    for (const g of after.inventoryGear) if (!had.has(g.uid) && g.recipeId) bump(`gear:${g.recipeId}`, 1);
  }
  if (!add) return after;
  const tally = { ...(after.itemTally ?? {}) };
  for (const [k, n] of Object.entries(add as Record<string, number>)) tally[k] = (tally[k] ?? 0) + n;
  return { ...after, itemTally: tally };
}

/** A save from before the tally starts from what it holds now. */
export function seedItemTally(state: GameState): GameState {
  if (state.itemTally && typeof state.itemTally === "object") return state;
  const tally: Record<string, number> = {};
  const put = (prefix: string, rec: Counts) => {
    for (const [k, n] of Object.entries(rec ?? {})) if ((n ?? 0) > 0) tally[`${prefix}:${k}`] = Math.floor(n ?? 0);
  };
  put("resource", state.resources);
  put("crop", state.herbs);
  put("pill", state.pills);
  put("scroll", state.scrolls);
  put("dish", state.lifeSkills?.dishes);
  for (const g of state.inventoryGear ?? []) if (g.recipeId) tally[`gear:${g.recipeId}`] = (tally[`gear:${g.recipeId}`] ?? 0) + 1;
  // Pieces the Collection Log saw you take (some may since be smelted).
  for (const [k, n] of Object.entries(state.collection?.got ?? {})) {
    if (k.startsWith("gear:") && typeof n === "number") tally[k] = Math.max(tally[k] ?? 0, n);
  }
  return { ...state, itemTally: tally };
}

/** How many you need for note II and note III. */
export function loreSteps(kind: LoreKind, id: string): [number, number] {
  if (kind === "gear") return [3, 10];
  if (kind === "pill" || kind === "scroll" || kind === "dish") return [10, 100];
  if (kind === "crop") return [100, 1000];
  const tier = RESOURCES[id as keyof typeof RESOURCES]?.tier ?? 1;
  return tier <= 2 ? [100, 1000] : tier <= 4 ? [50, 500] : [25, 250];
}

export interface ItemLoreView {
  /** Notes unlocked beyond the description (0-2), in order. */
  notes: string[];
  /** The next note's count, when one is still locked. */
  next?: { have: number; need: number };
  /** 0-2: how many notes are open. */
  tier: number;
}

/** The notes this item has given you so far, or null when it has none written. */
export function itemLoreView(state: Pick<GameState, "itemTally">, kind: LoreKind, id: string): ItemLoreView | null {
  const lore = ITEM_LORE[`${kind}:${id}`];
  if (!lore) return null;
  const have = state.itemTally?.[`${kind}:${id}`] ?? 0;
  const [a, b] = loreSteps(kind, id);
  const tier = have >= b ? 2 : have >= a ? 1 : 0;
  return { notes: lore.slice(0, tier), tier, next: tier < 2 ? { have, need: tier === 0 ? a : b } : undefined };
}

/** A note opened that you haven't read yet (a small mark on the Bag tile). */
export function hasNewLore(state: Pick<GameState, "itemTally" | "itemLoreSeen">, kind: LoreKind, id: string): boolean {
  const v = itemLoreView(state, kind, id);
  return Boolean(v && v.tier > (state.itemLoreSeen?.[`${kind}:${id}`] ?? 0));
}

/** Mark this item's open notes as read. */
export function markLoreSeen(state: GameState, kind: LoreKind, id: string): GameState {
  const v = itemLoreView(state, kind, id);
  const key = `${kind}:${id}`;
  if (!v || v.tier <= (state.itemLoreSeen?.[key] ?? 0)) return state;
  return { ...state, itemLoreSeen: { ...(state.itemLoreSeen ?? {}), [key]: v.tier } };
}
