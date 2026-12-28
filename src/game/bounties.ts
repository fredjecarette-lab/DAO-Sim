// Sect Bounties: three rotating commissions that give a short check-in a purpose
// (IdleMMO-style slayer/gather loop). Pool in data/bounties.ts.
//
// - Slay: counts kills of that creature from the moment the bounty appeared (martial kills).
// - Gather / craft / deliver: handed in from your stores when you claim it (resources, pills,
//   dishes, herbs or an unequipped forged piece), so nothing has to be tracked along the way.
// - A claimed bounty is replaced at once; one free swap per real day.
// - Only jobs you could take up now are offered (a craft you work at the level it asks, or the goods already half in
//   hand), and an offer left untouched for a day is replaced (audit, Dec 2026: a dewflower delivery sat for a week
//   in front of a player with no seeds and Foraging 2).

import { withBond } from "./bond";
import type { GameState, GearInstance, GearRarity, IdleSkillId } from "../types/game";
import { BOUNTY_POOL, type BountyDraft } from "../data/bounties";
import { FORGE_RECIPES, GATHERING_NODES, RESOURCES } from "../data/craftingData";
import { CROPS, PILLS, REALMS, calculateEconomyRates } from "../data/gameData";
import { DISHES } from "../data/skills/recipes";
import { MASTERY_KILLS, findMonster, getMartial, zoneUnlocked } from "./martialEngine";
import { ZONES } from "../data/martial/zones";
import { dateKey } from "./socialClock";
import { levelForXp } from "../data/skills/xp";

export interface ActiveBounty {
  id: string;
  /** Kills of the target when it appeared (slay bounties). */
  baseline: number;
  since: number;
}

export interface BountyState {
  slots: ActiveBounty[];
  /** Real day of the last free swap ("2026-11-22"). */
  swapDay?: string;
  completed: number;
  /** Recently finished ids, so the same job doesn't come straight back. */
  recent: string[];
}

export const BOUNTY_SLOTS = 3;
const BY_ID = new Map(BOUNTY_POOL.map((b) => [b.id, b]));
const PILL_KEYS = new Set(PILLS.map((p) => p.key as string));

export function bountyDef(id: string): BountyDraft | undefined {
  return BY_ID.get(id);
}

export function getBounties(state: GameState): BountyState {
  return state.bounties ?? { slots: [], completed: 0, recent: [] };
}

/** How many the bounty asks for (forged gear is always one piece). */
export function bountyAmount(b: BountyDraft): number {
  if (b.kind === "craft" && isGear(b.target)) return 1;
  return Math.max(1, Math.min(60, Math.round(b.amount)));
}

const DISH_IDS = new Set(DISHES.map((d) => d.id));
const GEAR_IDS = new Set(FORGE_RECIPES.map((r) => r.id));
const isGear = (key: string) => GEAR_IDS.has(key);

/** What you hold of a hand-in target right now. */
export function bountyHave(state: GameState, b: BountyDraft): number {
  const k = b.target;
  if (b.kind === "slay" || b.kind === "journey") return 0;
  if (k in RESOURCES) return Math.floor(state.resources?.[k as keyof typeof state.resources] ?? 0);
  if (PILL_KEYS.has(k)) return state.pills?.[k as keyof typeof state.pills] ?? 0;
  if (DISH_IDS.has(k)) return state.lifeSkills?.dishes?.[k] ?? 0;
  if (k in CROPS) return state.herbs?.[k as keyof typeof state.herbs] ?? 0;
  return bountySpareGear(state, k).length;
}

/** Rarity order, plainest first (matches `GearRarity`). */
const RARITY_ORDER: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"];
const rank = (g: GearInstance) => {
  const i = RARITY_ORDER.indexOf(g.rarity);
  return i < 0 ? RARITY_ORDER.length : i;
};
/** Plainer first: lower rarity, not a masterwork or legendary, lower tier, less temper, fewer bonus stats. */
const plainer = (a: GearInstance, b: GearInstance) =>
  rank(a) - rank(b) ||
  Number(Boolean(a.legendary || a.masterLore)) - Number(Boolean(b.legendary || b.masterLore)) ||
  (a.tier ?? 0) - (b.tier ?? 0) ||
  (a.temperLevel ?? 0) - (b.temperLevel ?? 0) ||
  (a.affixes?.length ?? 0) - (b.affixes?.length ?? 0) ||
  (a.stats?.power ?? 0) - (b.stats?.power ?? 0);

/** Unworn, unkept forged pieces of that blueprint, plainest first (the one you'd part with). */
export function bountySpareGear(state: GameState, recipeId: string): GearInstance[] {
  const worn = new Set<string>([
    ...Object.values(state.protagonistGear ?? {}).filter(Boolean) as string[],
    ...Object.values(state.companionGear ?? {}).flatMap((g) => Object.values(g ?? {}).filter(Boolean) as string[]),
    ...Object.values(getMartial(state).loadouts ?? {}).flatMap((l) => Object.values(l ?? {}).filter(Boolean)),
  ]);
  return (state.inventoryGear ?? [])
    .filter((g) => g.recipeId === recipeId && !worn.has(g.uid) && !g.locked)
    .sort(plainer);
}

/** Progress toward the bounty (kills since it appeared, or what you hold now). */
export function bountyProgress(state: GameState, slot: ActiveBounty): { done: number; need: number; ready: boolean } {
  const b = bountyDef(slot.id);
  if (!b) return { done: 0, need: 1, ready: false };
  const need = bountyAmount(b);
  const done =
    b.kind === "slay" ? Math.max(0, (getMartial(state).kills[b.target] ?? 0) - slot.baseline)
    : b.kind === "journey" ? Math.max(0, (state.walkFinds?.journeys?.[b.target] ?? 0) - slot.baseline)
    : bountyHave(state, b);
  return { done: Math.min(done, need), need, ready: done >= need };
}

export const BOUNTY_TUNING = { incomeMinutes: 75, insightEvery: 3, giverAffection: 3, staleMs: 24 * 3600_000 };

/** What a bounty pays: stones worth about an hour and a quarter of your passive income (never less than the old
 *  flat price; audit, Dec 2026: 25 minutes of it was not worth the trip), Renown, a Dao Insight on every third
 *  one, and Affection with the companion who asked. */
export function bountyReward(
  b: BountyDraft,
  state?: Pick<GameState, "bounties"> & Parameters<typeof calculateEconomyRates>[0]
): { stones: number; renown: number; insight: number; affection: number } {
  const tier = b.minRealm + 1;
  const kindMult = b.kind === "slay" ? 1 : b.kind === "gather" ? 1 : b.kind === "craft" ? 1.35 : b.kind === "journey" ? 1.25 : 1.2;
  const flat = (40 + 22 * Math.pow(tier, 1.8)) * kindMult;
  const income = state ? calculateEconomyRates(state).stonesPerSec * 60 * BOUNTY_TUNING.incomeMinutes * kindMult : 0;
  const done = state?.bounties?.completed ?? 0;
  return {
    stones: Math.round(Math.max(flat, income) / 5) * 5,
    renown: 2 + b.minRealm * 2,
    insight: (done + 1) % BOUNTY_TUNING.insightEvery === 0 ? 1 : 0,
    affection: b.giver !== "sect" ? BOUNTY_TUNING.giverAffection : 0,
  };
}

const lvl = (state: GameState, skill: IdleSkillId) => levelForXp(state.skillXp?.[skill] ?? 0);
const PILL_BY_KEY = new Map(PILLS.map((p) => [p.key as string, p]));
const DISH_BY_ID = new Map(DISHES.map((d) => [d.id, d]));
const GEAR_BY_ID = new Map(FORGE_RECIPES.map((r) => [r.id, r]));

/** Whether you could bring it in yourself now: a spot you can work that yields it, or the craft at the level it asks. */
function canMake(state: GameState, k: string): boolean {
  if (k in RESOURCES) {
    const spots = GATHERING_NODES.filter(
      (n) => n.primaryDrop.key === k || n.bonusDrop?.key === k || n.extraDrops?.some((d) => (d.kind ?? "resource") === "resource" && d.key === k)
    );
    // Not gathered (a hunting ground's drop, a hall's yield): nothing to judge by.
    if (!spots.length) return true;
    return spots.some((n) => (n.reqRealm ?? 0) <= state.realmIndex && lvl(state, n.skill as IdleSkillId) >= n.reqLevel);
  }
  const pill = PILL_BY_KEY.get(k);
  if (pill) return lvl(state, "alchemy") >= pill.reqSkillLevel;
  const dish = DISH_BY_ID.get(k);
  if (dish) return lvl(state, "cooking") >= dish.reqLevel;
  const crop = CROPS[k as keyof typeof CROPS];
  if (crop) return lvl(state, "farming") >= crop.reqLevel;
  const gear = GEAR_BY_ID.get(k);
  if (gear) return lvl(state, "forging") >= gear.reqSkillLevel;
  return true;
}

/** A bounty you could actually work on now: realm reached, its hunting ground open, or its goods within reach. */
export function bountyAvailable(state: GameState, b: BountyDraft): boolean {
  if (b.minRealm > state.realmIndex) return false;
  if (b.kind === "slay") {
    const m = findMonster(b.target);
    return Boolean(m && m.monster.rank <= 8 && zoneUnlocked(state, m.zi));
  }
  // A road on the Spirit Walk: it opens with the region's hunting ground.
  if (b.kind === "journey") {
    const zi = ZONES.findIndex((z) => z.id === b.target);
    return zi >= 0 && zoneUnlocked(state, zi);
  }
  return bountyHave(state, b) * 2 >= bountyAmount(b) || canMake(state, b.target);
}

/** An offer left a day without being met (or half met) gives way to another. */
export function bountyStale(state: GameState, slot: ActiveBounty, now = Date.now()): boolean {
  if (now - (slot.since ?? 0) < BOUNTY_TUNING.staleMs) return false;
  const p = bountyProgress(state, slot);
  return !p.ready && p.done * 2 < p.need;
}

/** Whether the board wants topping up (an empty place, or a stale offer). */
export function bountiesNeedRefill(state: GameState, now = Date.now()): boolean {
  const slots = getBounties(state).slots;
  return slots.length < BOUNTY_SLOTS || slots.some((s) => !bountyDef(s.id) || bountyStale(state, s, now));
}

function newSlot(state: GameState, b: BountyDraft, now: number): ActiveBounty {
  const baseline =
    b.kind === "slay" ? getMartial(state).kills[b.target] ?? 0
    : b.kind === "journey" ? state.walkFinds?.journeys?.[b.target] ?? 0
    : 0;
  return { id: b.id, baseline, since: now };
}

/** Pick a fresh bounty: something near your level, not on the board and not just finished. */
function drawBounty(state: GameState, taken: Set<string>, recent: string[]): BountyDraft | null {
  const ok = BOUNTY_POOL.filter((b) => !taken.has(b.id) && bountyAvailable(state, b));
  const fresh = ok.filter((b) => !recent.includes(b.id));
  const pool = fresh.length ? fresh : ok;
  if (!pool.length) return null;
  // Weighted toward your current realm (older jobs still turn up now and then).
  // A creature you have already mastered is drawn far less often (save review, Dec 2026: a slay job on a creature
  // with 2,000 kills asked for nothing new).
  const kills = getMartial(state).kills;
  const w = (b: BountyDraft) =>
    (1 + 4 / (1 + Math.max(0, state.realmIndex - b.minRealm))) *
    (b.kind === "slay" && (kills[b.target] ?? 0) >= MASTERY_KILLS ? 0.15 : 1);
  const total = pool.reduce((t, b) => t + w(b), 0);
  let r = Math.random() * total;
  for (const b of pool) if ((r -= w(b)) <= 0) return b;
  return pool[pool.length - 1];
}

/** Top the board up to three offers, replacing stale ones (call whenever the board is shown). */
export function refillBounties(state: GameState, now = Date.now()): GameState {
  const bs = getBounties(state);
  const stale = bs.slots.filter((s) => bountyDef(s.id) && bountyStale(state, s, now)).map((s) => s.id);
  const slots = bs.slots.filter((s) => bountyDef(s.id) && !stale.includes(s.id));
  if (slots.length >= BOUNTY_SLOTS && slots.length === bs.slots.length) return state;
  // Stale offers stay out of the draw this time (and are remembered as recent).
  const taken = new Set([...slots.map((s) => s.id), ...stale]);
  const recent = [...stale, ...bs.recent].slice(0, 12);
  while (slots.length < BOUNTY_SLOTS) {
    const b = drawBounty(state, taken, recent);
    if (!b) break;
    taken.add(b.id);
    slots.push(newSlot(state, b, now));
  }
  // Nothing else to offer: the stale ones stay another day.
  for (const id of stale) if (slots.length < BOUNTY_SLOTS) slots.push({ ...bs.slots.find((s) => s.id === id)!, since: now });
  return { ...state, bounties: { ...bs, slots, recent } };
}

/** Hand in a finished bounty: items are taken, the reward paid, and a new offer takes its place. */
export function claimBounty(state: GameState, index: number, now = Date.now()): GameState | null {
  const bs = getBounties(state);
  const slot = bs.slots[index];
  const b = slot && bountyDef(slot.id);
  if (!slot || !b || !bountyProgress(state, slot).ready) return null;
  const need = bountyAmount(b);
  let next: GameState = { ...state };
  const k = b.target;
  if (b.kind !== "slay" && b.kind !== "journey") {
    if (k in RESOURCES) next.resources = { ...next.resources, [k]: (next.resources[k as keyof typeof next.resources] ?? 0) - need };
    else if (PILL_KEYS.has(k)) next.pills = { ...next.pills, [k]: (next.pills[k as keyof typeof next.pills] ?? 0) - need };
    else if (DISH_IDS.has(k))
      next.lifeSkills = { ...next.lifeSkills, dishes: { ...next.lifeSkills.dishes, [k]: (next.lifeSkills.dishes[k] ?? 0) - need } };
    else if (k in CROPS) next.herbs = { ...next.herbs, [k]: (next.herbs[k as keyof typeof next.herbs] ?? 0) - need };
    else {
      const give = new Set(bountySpareGear(next, k).slice(0, need).map((g) => g.uid));
      next.inventoryGear = next.inventoryGear.filter((g) => !give.has(g.uid));
    }
  }
  const reward = bountyReward(b, state);
  next = {
    ...next,
    stones: next.stones + reward.stones,
    insightPoints: next.insightPoints + reward.insight,
    companions: reward.affection
      ? next.companions.map((c) => (c.id === b.giver && c.recruited ? withBond(c, { affection: reward.affection }) : c))
      : next.companions,
    fame: { ...next.fame, renown: next.fame.renown + reward.renown },
    bounties: {
      ...bs,
      slots: bs.slots.filter((_, i) => i !== index),
      completed: bs.completed + 1,
      recent: [b.id, ...bs.recent].slice(0, 12),
    },
  };
  return refillBounties(next, now);
}

/** Swap one offer for another, once per real day. */
export function swapBounty(state: GameState, index: number, now = Date.now()): GameState | null {
  const bs = getBounties(state);
  if (bs.swapDay === dateKey(now) || !bs.slots[index]) return null;
  const old = bs.slots[index];
  const taken = new Set(bs.slots.map((s) => s.id));
  const b = drawBounty(state, taken, [old.id, ...bs.recent]);
  if (!b) return null;
  const slots = bs.slots.map((s, i) => (i === index ? newSlot(state, b, now) : s));
  return { ...state, bounties: { ...bs, slots, swapDay: dateKey(now), recent: [old.id, ...bs.recent].slice(0, 12) } };
}

export function canSwapBounty(state: GameState, now = Date.now()): boolean {
  return getBounties(state).swapDay !== dateKey(now);
}

/** Bounties ready to hand in (for badges and the next-step hint). */
export function readyBountyCount(state: GameState): number {
  return getBounties(state).slots.filter((s) => bountyProgress(state, s).ready).length;
}

export function bountyRealmName(b: BountyDraft): string {
  return REALMS[b.minRealm]?.name ?? "";
}
