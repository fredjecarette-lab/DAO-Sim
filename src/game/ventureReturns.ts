// What a funded venture sends back (court patronage, game/patronage.ts): every PATRONAGE_RULES.returnEveryHours a
// delivery of goods that fit it (the house of healing sends pills, a trading house a share of stones, a foundry a
// piece of gear now and then), more at each tier, offline too. Deliveries gather in one parcel per venture in
// Messages until you collect it; once PATRONAGE_RULES.maxWaiting are waiting, her storeroom is full and the venture
// waits for you. Every third delivery carries a note from her. Kept well below what the venture cost: a sink with
// small, pleasant returns (scripts/test-engine.ts checks the value).

import type { CropKey, GameState, GearInstance, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { hallMomentFor } from "./hallStages";
import type { PatronageVenture, VentureGood, VentureState } from "../types/patronage";
import { PATRONAGE_RULES, patronageTier, stepTroubles, ventureFor } from "./patronage";
import { addToInbox, uncollected, type InboxItem } from "./inbox";
import { throneVentureMult } from "./throneBonus";
import { PILLS } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES, createGearInstance, rollDropRarity } from "../data/craftingData";
import { CROP_DEFS } from "../data/skills/farming";
import { DISHES } from "../data/skills/recipes";
import { gearDropRecipe } from "../data/martial/gearLines";
import { ZONES } from "../data/martial/zones";

const HOUR = 3600 * 1000;
export const RETURN_EVERY_MS = PATRONAGE_RULES.returnEveryHours * HOUR;

type Amount = { kind: VentureGood["kind"]; id?: string; n: number };

/** A good's name, e.g. "Qi Gathering Pill", "Spirit Stones". */
export function goodName(g: { kind: VentureGood["kind"]; id?: string }): string {
  switch (g.kind) {
    case "stones":
      return "Spirit Stones";
    case "insight":
      return "Dao Insight";
    case "gear":
      return "a piece of gear";
    case "pill":
      return PILLS.find((p) => p.key === g.id)?.name ?? g.id ?? "";
    case "resource":
      return RESOURCES[g.id as ResourceKey]?.name ?? g.id ?? "";
    case "herb":
      return CROP_DEFS[g.id as CropKey]?.name ?? g.id ?? "";
    case "seed":
      return `${CROP_DEFS[g.id as CropKey]?.name ?? g.id} seeds`;
    case "scroll":
      return SCROLL_RECIPES.find((s) => s.key === g.id)?.name ?? g.id ?? "";
    case "dish":
      return DISHES.find((d) => d.id === g.id)?.name ?? g.id ?? "";
  }
}

/** Does the good name a real item? (The test checks every venture's.) */
export function goodExists(g: VentureGood): boolean {
  switch (g.kind) {
    case "stones":
    case "insight":
    case "gear":
      return !g.id;
    case "pill":
      return PILLS.some((p) => p.key === g.id);
    case "resource":
      return Boolean(RESOURCES[g.id as ResourceKey]);
    case "herb":
    case "seed":
      return Boolean(CROP_DEFS[g.id as CropKey]);
    case "scroll":
      return SCROLL_RECIPES.some((s) => s.key === g.id);
    case "dish":
      return DISHES.some((d) => d.id === g.id);
  }
}

/** How much of each good one delivery holds at `tier` (1–3); chance goods count as their average. */
export function deliveryPreview(v: PatronageVenture, tier: number, paid = false): (Amount & { chance?: number })[] {
  if (tier < 1) return [];
  const tierMult = PATRONAGE_RULES.returnMult[Math.min(3, tier) - 1];
  const mult = tierMult * (paid ? PATRONAGE_RULES.payReturnsMult : 1);
  // Gear and Insight come one at a time, more often at higher tiers; everything else comes in larger amounts.
  return v.returns.goods.map((g) =>
    g.kind === "gear" || g.kind === "insight"
      ? { kind: g.kind, id: g.id, n: 1, chance: Math.min(1, (g.chance ?? 1) * tierMult) }
      : { kind: g.kind, id: g.id, n: Math.max(1, Math.round(g.n * mult)), ...(g.chance !== undefined ? { chance: g.chance } : {}) }
  );
}

/** "3 Qi Gathering Pill · 600◆" for one delivery (chance goods marked "now and then"). */
export function deliveryLine(v: PatronageVenture, tier: number, paid = false): string {
  return deliveryPreview(v, tier, paid)
    .map((g) =>
      g.kind === "stones"
        ? `${g.n.toLocaleString()}◆`
        : g.chance !== undefined && g.chance < 1
          ? `${g.kind === "gear" ? "gear" : `${g.n} ${goodName(g)}`} now and then`
          : `${g.n} ${goodName(g)}`
    )
    .join(" · ");
}

function paidOff(state: GameState, id: string): boolean {
  return state.ventures?.[id]?.trouble?.choice === "pay";
}

/** One delivery's goods (chance goods rolled). */
function rollDelivery(state: GameState, v: PatronageVenture, tier: number, rnd: () => number): { goods: Amount[]; gear: GearInstance[] } {
  const goods: Amount[] = [];
  const gear: GearInstance[] = [];
  for (const g of deliveryPreview(v, tier, paidOff(state, v.companionId))) {
    if (g.chance !== undefined && rnd() >= g.chance) continue;
    if (g.kind === "gear") {
      const zi = Math.max(0, Math.min(ZONES.length - 1, (state.realmIndex ?? 0) - 1));
      const rec = gearDropRecipe(zi);
      if (rec) gear.push(createGearInstance(rec, rollDropRarity(tier >= 3 ? "guardian" : tier === 2 ? "elite" : "regular", rnd)));
      continue;
    }
    goods.push({ kind: g.kind, id: g.id, n: g.n });
  }
  return { goods, gear };
}

function mergeGoods(a: Amount[], b: Amount[]): Amount[] {
  const out = a.map((x) => ({ ...x }));
  for (const g of b) {
    const same = out.find((x) => x.kind === g.kind && x.id === g.id);
    if (same) same.n += g.n;
    else out.push({ ...g });
  }
  return out;
}

const parcelOf = (state: GameState, id: string): InboxItem | undefined =>
  (state.inbox ?? []).find((m) => m.companionId === id && uncollected(m));

/** Deliveries waiting in this venture's parcel (0 when none). */
export function waitingDeliveries(state: GameState, id: string): number {
  return parcelOf(state, id)?.count ?? 0;
}

/** When the next delivery comes (ms), or null when nothing is funded or the storeroom is full. */
export function nextDeliveryAt(state: GameState, id: string): number | null {
  const vs = state.ventures?.[id];
  if (!vs || patronageTier(state, id) < 1 || waitingDeliveries(state, id) >= PATRONAGE_RULES.maxWaiting) return null;
  return vs.lastReturnAt + RETURN_EVERY_MS;
}

/**
 * Troubles whose time has come, then the deliveries due since each venture's last one (offline too). Deliveries
 * beyond what fits in the storeroom are skipped (the time still passes), so a long absence brings a full parcel,
 * not a flood.
 */
export function stepVentures(state: GameState, now = Date.now(), rnd: () => number = Math.random): GameState {
  let next = stepTroubles(state, now);
  for (const [id, vs] of Object.entries(next.ventures ?? {})) {
    const v = ventureFor(id);
    const tier = patronageTier(next, id);
    if (!v || tier < 1) continue;
    const due = Math.floor((now - vs.lastReturnAt) / RETURN_EVERY_MS);
    if (due < 1) continue;
    const parcel = parcelOf(next, id);
    const room = Math.max(0, PATRONAGE_RULES.maxWaiting - (parcel?.count ?? 0));
    const n = Math.min(due, room);
    let goods: Amount[] = parcel?.goods ? parcel.goods.map((g) => ({ ...g })) : [];
    let gear: GearInstance[] = parcel?.gear ? [...parcel.gear] : [];
    let deliveries = vs.deliveries ?? 0;
    let note: string | undefined;
    const gearBefore = gear.length;
    for (let i = 0; i < n; i++) {
      const d = rollDelivery(next, v, tier, rnd);
      goods = mergeGoods(goods, d.goods);
      gear = [...gear, ...d.gear];
      deliveries += 1;
      if (deliveries % PATRONAGE_RULES.noteEvery === 1) note = v.returns.notes[Math.floor(deliveries / PATRONAGE_RULES.noteEvery) % v.returns.notes.length];
    }
    const nextVs: VentureState = { ...vs, lastReturnAt: vs.lastReturnAt + due * RETURN_EVERY_MS, deliveries };
    next = { ...next, ventures: { ...(next.ventures ?? {}), [id]: nextVs } };
    if (n < 1) continue;
    // Gear or a note in it: it comes as a small card too (queueParcelMoment); plain goods wait in Messages.
    const worthACard = gear.length > gearBefore || Boolean(note);
    if (parcel) {
      next = {
        ...next,
        inbox: (next.inbox ?? []).map((m) =>
          m.id === parcel.id
            ? { ...m, at: now, read: false, goods, gear, count: (m.count ?? 0) + n, text: note ?? m.text, ...(worthACard ? { momentDue: true } : {}) }
            : m
        ),
      };
    } else {
      next = addToInbox(next, { kind: "parcel", companionId: id, at: now, goods, gear, count: n, ...(note ? { text: note } : {}), ...(worthACard ? { momentDue: true } : {}) });
    }
  }
  return queueParcelMoment(next);
}

/** One delivery card at a time, and only when no other moment waits: the first parcel with gear or a note in it
 *  becomes the waiting moment (MomentDialog); the rest wait their turn, and plain parcels stay in Messages. */
export function queueParcelMoment(state: GameState): GameState {
  if (state.pendingMoment) return state;
  const due = (state.inbox ?? []).find((m) => uncollected(m) && m.momentDue);
  if (!due) return state;
  return {
    ...state,
    pendingMoment: { kind: "parcel", itemId: due.id },
    inbox: (state.inbox ?? []).map((m) => (m.id === due.id ? { ...m, momentDue: false } : m)),
  };
}

/** Collect a parcel: its goods go into your bag (stones and Insight straight to you). */
export function collectParcel(state: GameState, itemId: string): GameState {
  const m = (state.inbox ?? []).find((x) => x.id === itemId);
  if (!m || !uncollected(m)) return state;
  let next: GameState = { ...state };
  const pills = { ...next.pills };
  const herbs = { ...next.herbs };
  const seeds = { ...next.seeds };
  const resources = { ...next.resources };
  const scrolls = { ...next.scrolls };
  const dishes = { ...(next.lifeSkills?.dishes ?? {}) };
  for (const g of m.goods ?? []) {
    // The Grand Chancellor keeps a sharper eye on the takings (game/throneBonus.ts).
    if (g.kind === "stones") next.stones += Math.round(g.n * throneVentureMult(state));
    else if (g.kind === "insight") next.insightPoints = (next.insightPoints ?? 0) + g.n;
    else if (g.kind === "pill") pills[g.id as PillKey] = (pills[g.id as PillKey] ?? 0) + g.n;
    else if (g.kind === "herb") herbs[g.id as CropKey] = (herbs[g.id as CropKey] ?? 0) + g.n;
    else if (g.kind === "seed") seeds[g.id as CropKey] = (seeds[g.id as CropKey] ?? 0) + g.n;
    else if (g.kind === "resource") resources[g.id as ResourceKey] = (resources[g.id as ResourceKey] ?? 0) + g.n;
    else if (g.kind === "scroll") scrolls[g.id as ScrollKey] = (scrolls[g.id as ScrollKey] ?? 0) + g.n;
    else if (g.kind === "dish" && g.id) dishes[g.id] = (dishes[g.id] ?? 0) + g.n;
  }
  next = {
    ...next,
    pills,
    herbs,
    seeds,
    resources,
    scrolls,
    lifeSkills: next.lifeSkills ? { ...next.lifeSkills, dishes } : next.lifeSkills,
    inventoryGear: [...(next.inventoryGear ?? []), ...(m.gear ?? [])],
    inbox: (next.inbox ?? []).map((x) => (x.id === itemId ? { ...x, claimed: true, read: true, momentDue: false } : x)),
  };
  // Collected from Messages while its card waited: the card goes (the next hall memory, if any, takes its place).
  const pm = next.pendingMoment;
  if (pm?.kind === "parcel" && pm.itemId === itemId) {
    const [nextHall, ...restHalls] = next.hallMemoryQueue ?? [];
    next = { ...next, pendingMoment: nextHall ? hallMomentFor(nextHall) : undefined, hallMemoryQueue: nextHall ? restHalls : next.hallMemoryQueue };
  }
  return next;
}

/** "4 Qi Gathering Pill · 1,200◆ · Iron Helm" for a parcel. */
export function parcelLine(m: InboxItem): string {
  const parts = (m.goods ?? []).map((g) => (g.kind === "stones" ? `${g.n.toLocaleString()}◆` : `${g.n} ${goodName(g)}`));
  for (const g of m.gear ?? []) parts.push(`${g.rarity} ${g.name}`);
  return parts.join(" · ");
}

/** Every parcel still waiting, and their goods summed (owner, Dec 2026: one row per venture made a huge list). */
export function waitingParcels(state: GameState): { parcels: InboxItem[]; deliveries: number; goods: Amount[]; gear: GearInstance[] } {
  const parcels = (state.inbox ?? []).filter(uncollected);
  let goods: Amount[] = [];
  const gear: GearInstance[] = [];
  let deliveries = 0;
  for (const m of parcels) {
    goods = mergeGoods(goods, m.goods ?? []);
    gear.push(...(m.gear ?? []));
    deliveries += m.count ?? 1;
  }
  // Stones as they will land (the Grand Chancellor’s share included) come first, then Insight, then the rest by amount.
  goods = goods.map((g) => (g.kind === "stones" ? { ...g, n: Math.round(g.n * throneVentureMult(state)) } : g));
  const order = (g: Amount) => (g.kind === "stones" ? 0 : g.kind === "insight" ? 1 : 2);
  goods.sort((a, b) => order(a) - order(b) || b.n - a.n);
  return { parcels, deliveries, goods, gear };
}

/** Collect every waiting parcel at once. */
export function collectAllParcels(state: GameState): GameState {
  let next = state;
  for (const m of (state.inbox ?? []).filter(uncollected)) next = collectParcel(next, m.id);
  return next;
}
