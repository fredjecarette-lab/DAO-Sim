// Smelting and fusing: what to do with the spare gear the forge and the hunt keep handing you.
// Smelt: melt a piece down for Refining Essence, its hunting ground's creature material and a few Spirit Stones
// (they feed Temper and Re-forge). Fuse: three alike pieces (same blueprint, same rarity) become one of the next
// rarity, built on the best of the three. Lock: a kept piece is never smelted or fused.

import type { GameState, GearAffix, GearInstance, GearRarity, ResourceKey } from "../types/game";
import { AFFIX_COUNT, FORGE_RECIPES, RESOURCES, getEffectiveGearStats, getGearSalvageEssence } from "../data/craftingData";
import { ZONES } from "../data/martial/zones";
import { RARITY_STEPS, nextRarity, raisedPiece, value, zoneOf } from "./reforge";
import { getMartial } from "./martialEngine";
import { addSkillXp, skillLevel, skillXpMult } from "./skillsEngine";
import { outgrownXpMult } from "../data/skills/xp";

export const SMELT_TUNING = {
  /** Creature material (the piece's own hunting ground) per smelt, by rarity. A re-roll costs 2, a rarity step 6×. */
  material: { Common: 1, Spirit: 2, Earth: 4, Heaven: 6, Immortal: 10, Legendary: 15 } as Record<GearRarity, number>,
  /** One more material per this many temper levels. */
  temperPerMaterial: 3,
  /** Spirit Stones = the piece's value × this × (rarity step, Common = 1). */
  stones: 0.1,
  /** Pieces that fuse into one of the next rarity. */
  fuseCount: 3,
  /** Forging experience, as a share of what forging the piece gives: the anvil's other work taught nothing (a save
   *  with 293 pieces forged and hundreds smelted sat at a Forging level far under its other crafts; Dec 2026).
   *  A smelt gives this share, more per rarity step; a fuse gives a whole forging of the piece it makes. */
  smeltXp: 0.25,
  smeltXpPerRarity: 0.25,
  fuseXp: 1,
};

/** Forging experience from melting this piece down (before the bonuses every experience gain takes). */
export function smeltXp(g: GearInstance): number {
  const recipe = FORGE_RECIPES.find((r) => r.id === g.recipeId);
  if (!recipe) return 0;
  const step = Math.max(0, RARITY_STEPS.indexOf(g.rarity));
  return recipe.xp * SMELT_TUNING.smeltXp * (1 + step * SMELT_TUNING.smeltXpPerRarity);
}

/** Forging experience from fusing three pieces into this one. */
export function fuseXp(made: GearInstance): number {
  const recipe = FORGE_RECIPES.find((r) => r.id === made.recipeId);
  if (!recipe) return 0;
  return recipe.xp * SMELT_TUNING.fuseXp * (1 + Math.max(0, RARITY_STEPS.indexOf(made.rarity)) * SMELT_TUNING.smeltXpPerRarity);
}

/** The anvil's experience as it is added: the bonuses forging takes, and less for work far below your level. */
export function anvilXp(state: GameState, raw: number, pieces: GearInstance[]): number {
  if (raw <= 0 || pieces.length === 0) return 0;
  const lv = skillLevel(state, "forging");
  const req = Math.max(...pieces.map((g) => FORGE_RECIPES.find((r) => r.id === g.recipeId)?.reqSkillLevel ?? 1));
  return Math.round(raw * skillXpMult(state, "forging") * outgrownXpMult(lv, req));
}

export interface SmeltYield {
  essence: number;
  stones: number;
  material?: { key: ResourceKey; amount: number };
}

/** Refining Essence from smelting grows with the Forge: +6% a level (game/refinery.ts). */
export const SMELT_ESSENCE_PER_FORGE_LEVEL = 0.06;
export const forgeLevelOf = (state: Pick<GameState, "buildings">) => state.buildings?.artifact_forge ?? 0;

/** What melting this piece gives back (at this Forge level). */
export function smeltYield(g: GearInstance, forgeLevel = 0): SmeltYield {
  const T = SMELT_TUNING;
  const mat = ZONES[zoneOf(g)]?.material;
  const step = Math.max(0, RARITY_STEPS.indexOf(g.rarity)) + (g.rarity === "Legendary" ? RARITY_STEPS.length : 1);
  const amount = (T.material[g.rarity] ?? 1) + Math.floor((g.temperLevel ?? 0) / T.temperPerMaterial);
  return {
    essence: Math.round(getGearSalvageEssence(g) * (1 + SMELT_ESSENCE_PER_FORGE_LEVEL * forgeLevel)),
    stones: Math.round(value(g) * T.stones * step),
    ...(mat ? { material: { key: mat, amount } } : {}),
  };
}

/** The yields of several pieces added together (materials by key). */
export function totalYield(pieces: GearInstance[], forgeLevel = 0): { essence: number; stones: number; materials: Partial<Record<ResourceKey, number>> } {
  const out = { essence: 0, stones: 0, materials: {} as Partial<Record<ResourceKey, number>> };
  for (const g of pieces) {
    const y = smeltYield(g, forgeLevel);
    out.essence += y.essence;
    out.stones += y.stones;
    if (y.material) out.materials[y.material.key] = (out.materials[y.material.key] ?? 0) + y.material.amount;
  }
  return out;
}

/** Pieces someone wears right now (the hero, any companion, any slot). */
export function wornUids(state: GameState): Set<string> {
  const s = new Set<string>();
  Object.values(state.protagonistGear ?? {}).forEach((u) => u && s.add(u));
  Object.values(state.companionGear ?? {}).forEach((cg) => Object.values(cg ?? {}).forEach((u) => u && s.add(u)));
  return s;
}

/** Worn pieces plus those saved in another fighting style's loadout (bulk smelting and fusing leave them be). */
function heldUids(state: GameState): Set<string> {
  const s = wornUids(state);
  Object.values(getMartial(state).loadouts ?? {}).forEach((l) => Object.values(l ?? {}).forEach((u) => u && s.add(u)));
  return s;
}

const isSpecial = (g: GearInstance) => Boolean(g.legendary || g.rarity === "Legendary" || g.masterLore);

/** Can this piece be smelted on its own? Never a worn or locked one. */
export function canSmelt(state: GameState, g: GearInstance): boolean {
  // A realm's regalia is hers to give, not ore (game/realmHall.ts).
  return !g.locked && !wornUids(state).has(g.uid) && !g.recipeId.startsWith("regalia_");
}

const power = (g: GearInstance) => getEffectiveGearStats(g).power;
/** Better first: higher power, then higher temper. */
const better = (a: GearInstance, b: GearInstance) => power(b) - power(a) || (b.temperLevel ?? 0) - (a.temperLevel ?? 0);
/** The base a fuse builds on: the strongest piece itself (temper doesn't count: the fused piece takes the highest
 *  temper of the three anyway), then the most bonus stats. */
const betterBase = (a: GearInstance, b: GearInstance) =>
  b.stats.power - a.stats.power || (b.affixes?.length ?? 0) - (a.affixes?.length ?? 0) || (b.temperLevel ?? 0) - (a.temperLevel ?? 0);
/** Each weapon style keeps its own spare; other slots one each. */
const spareKey = (g: GearInstance) => (g.slot === "weapon" ? `weapon:${g.style ?? ""}` : g.slot);

/** What "Smelt spares" would melt: unworn, unlocked, not legendary or masterwork, rarity up to `maxRarity`, and never
 *  the best unworn piece of a slot (so a spare is always left). */
export function spareGear(state: GameState, maxRarity: GearRarity): GearInstance[] {
  const held = heldUids(state);
  const top = RARITY_STEPS.indexOf(maxRarity);
  const free = state.inventoryGear.filter((g) => !held.has(g.uid));
  const keep = new Set<string>();
  const best = new Map<string, GearInstance>();
  for (const g of free) {
    const k = spareKey(g);
    const cur = best.get(k);
    if (!cur || better(g, cur) < 0) best.set(k, g);
  }
  best.forEach((g) => keep.add(g.uid));
  return free
    .filter((g) => !keep.has(g.uid) && !g.locked && !isSpecial(g))
    .filter((g) => {
      const i = RARITY_STEPS.indexOf(g.rarity);
      return i >= 0 && i <= top;
    })
    .sort((a, b) => -better(a, b));
}

/** Is `k` at least as good as `g` in every stat a piece carries (tempered, bonus stats counted) and of no lower grade?
 *  Then nothing is lost by melting `g`. Power alone is not enough: a copy with an Attack or Crit bonus fights better
 *  than a plain copy of the same Power (second quality check, Dec 2026). */
function covers(k: GearInstance, g: GearInstance): boolean {
  if (rarityRank(k) < rarityRank(g)) return false;
  const a = getEffectiveGearStats(k) as unknown as Record<string, number | undefined>;
  const b = getEffectiveGearStats(g) as unknown as Record<string, number | undefined>;
  return Object.keys(b).every((stat) => (a[stat] ?? 0) >= (b[stat] ?? 0));
}
const rarityRank = (g: GearInstance) => (g.rarity === "Legendary" ? RARITY_STEPS.length : RARITY_STEPS.indexOf(g.rarity));

/** What "Smelt duplicates" (Character › Bag) would melt: of each blueprint, every copy that another copy which stays
 *  matches or beats in every stat (the copy that stays may be worn or kept), never a worn, kept, saved-loadout,
 *  legendary, masterwork or regalia piece, never one of a higher grade than the one that covers it, rarity up to
 *  `maxRarity`. A copy better in any one stat stays. Plainest first. */
export function duplicateGear(state: GameState, maxRarity: GearRarity): GearInstance[] {
  const held = heldUids(state);
  const top = RARITY_STEPS.indexOf(maxRarity);
  const byRecipe = new Map<string, GearInstance[]>();
  for (const g of state.inventoryGear) byRecipe.set(g.recipeId, [...(byRecipe.get(g.recipeId) ?? []), g]);
  const out: GearInstance[] = [];
  byRecipe.forEach((list) => {
    if (list.length < 2) return;
    // Finest first, so a copy is only ever weighed against ones already staying.
    const order = [...list].sort((a, b) => rarityRank(b) - rarityRank(a) || better(a, b) || (b.affixes?.length ?? 0) - (a.affixes?.length ?? 0));
    const isSafe = (g: GearInstance) => {
      const i = RARITY_STEPS.indexOf(g.rarity);
      return held.has(g.uid) || g.locked || isSpecial(g) || g.recipeId.startsWith("regalia_") || i < 0 || i > top;
    };
    const stays: GearInstance[] = [];
    for (const g of order) {
      if (!isSafe(g) && stays.some((k) => covers(k, g))) out.push(g);
      else stays.push(g);
    }
    // A copy that stayed can still be covered by one weighed after it (equal rarity, the order is only a guess at
    // "better"): of two that cover each other the earlier stays.
    stays.forEach((g, gi) => {
      if (isSafe(g)) return;
      if (stays.some((k, ki) => ki !== gi && covers(k, g) && !(covers(g, k) && ki > gi))) out.push(g);
    });
  });
  return out.sort((a, b) => -better(a, b));
}

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...state.log].slice(0, 30);

/** Forging experience melting (or taking apart) these pieces gives now, as it will be added. */
export const smeltXpFor = (state: GameState, pieces: GearInstance[]): number => anvilXp(state, pieces.reduce((n, g) => n + smeltXp(g), 0), pieces);

/** Melt these pieces (worn and locked ones are skipped). One log line. */
export function smeltGear(state: GameState, uids: string[]): GameState {
  const want = new Set(uids);
  const pieces = state.inventoryGear.filter((g) => want.has(g.uid) && canSmelt(state, g));
  if (pieces.length === 0) return state;
  const y = totalYield(pieces, forgeLevelOf(state));
  const gone = new Set(pieces.map((g) => g.uid));
  const resources = { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) + y.essence };
  (Object.entries(y.materials) as [ResourceKey, number][]).forEach(([k, n]) => (resources[k] = (resources[k] ?? 0) + n));
  const parts = [
    `+${y.essence} Refining Essence`,
    ...(Object.entries(y.materials) as [ResourceKey, number][]).map(([k, n]) => `+${n} ${RESOURCES[k]?.name ?? k}`),
    y.stones ? `+${y.stones} Spirit Stones` : "",
  ].filter(Boolean);
  const what = pieces.length === 1 ? pieces[0].name : `${pieces.length} pieces`;
  const xp = smeltXpFor(state, pieces);
  if (xp > 0) parts.push(`+${xp.toLocaleString()} Forging XP`);
  // The experience first, so the work's own line stays on top of a level it crossed.
  const next = addSkillXp(
    { ...state, stones: state.stones + y.stones, resources, inventoryGear: state.inventoryGear.filter((g) => !gone.has(g.uid)) },
    "forging",
    xp
  );
  return { ...next, log: logLine(next, `Smelted ${what}: ${parts.join(", ")}.`) };
}

export interface FuseGroup {
  recipeId: string;
  rarity: GearRarity;
  /** Matching pieces, best first. */
  uids: string[];
  count: number;
}

/** Pieces that may go into a fuse: unworn, not in a saved loadout, unlocked, not legendary or masterwork, and below
 *  Immortal. */
function fusable(state: GameState): GearInstance[] {
  const held = heldUids(state);
  return state.inventoryGear.filter((g) => !held.has(g.uid) && !g.locked && !isSpecial(g) && nextRarity(g) !== null);
}

/** Every blueprint-and-rarity with at least three fusable pieces. */
export function fuseGroups(state: GameState): FuseGroup[] {
  const by = new Map<string, GearInstance[]>();
  for (const g of fusable(state)) {
    const k = `${g.recipeId}|${g.rarity}`;
    by.set(k, [...(by.get(k) ?? []), g]);
  }
  const out: FuseGroup[] = [];
  by.forEach((list) => {
    if (list.length < SMELT_TUNING.fuseCount) return;
    const sorted = [...list].sort(betterBase);
    out.push({ recipeId: sorted[0].recipeId, rarity: sorted[0].rarity, uids: sorted.map((g) => g.uid), count: sorted.length });
  });
  return out.sort((a, b) => RARITY_STEPS.indexOf(a.rarity) - RARITY_STEPS.indexOf(b.rarity) || b.count - a.count);
}

/** The pieces that fuse alike with this one (itself included, best first); empty when it can't fuse. */
export function fuseMatches(state: GameState, uid: string): string[] {
  const g = state.inventoryGear.find((x) => x.uid === uid);
  if (!g) return [];
  const list = fusable(state).filter((x) => x.recipeId === g.recipeId && x.rarity === g.rarity);
  return list.some((x) => x.uid === uid) ? list.sort(betterBase).map((x) => x.uid) : [];
}

/** Three pieces to fuse with this one: itself and the two plainest of the rest (your better spares stay). */
export function fusePickFor(state: GameState, uid: string): string[] {
  const m = fuseMatches(state, uid);
  if (m.length < SMELT_TUNING.fuseCount) return [];
  const rest = m.filter((u) => u !== uid);
  return [uid, ...rest.slice(rest.length - (SMELT_TUNING.fuseCount - 1))];
}

/** Which of these pieces the fused one is built on (the strongest; its uid carries on). */
export function fuseBase(state: GameState, uids: string[]): GearInstance | null {
  const pieces = state.inventoryGear.filter((g) => uids.includes(g.uid));
  return pieces.length ? [...pieces].sort(betterBase)[0] : null;
}

/** Fuse three pieces into one, without logging. Null when they can't fuse. */
function fuseOnce(state: GameState, uids: string[]): { state: GameState; to: GearRarity; piece: GearInstance } | null {
  if (new Set(uids).size !== SMELT_TUNING.fuseCount) return null;
  const ok = new Set(fusable(state).map((g) => g.uid));
  const pieces = state.inventoryGear.filter((g) => uids.includes(g.uid));
  if (pieces.length !== SMELT_TUNING.fuseCount || pieces.some((g) => !ok.has(g.uid))) return null;
  const [first] = pieces;
  if (pieces.some((g) => g.recipeId !== first.recipeId || g.rarity !== first.rarity)) return null;
  const recipe = FORGE_RECIPES.find((r) => r.id === first.recipeId);
  const to = nextRarity(first);
  if (!recipe || !to) return null;
  const base = [...pieces].sort(betterBase)[0];
  const temperLevel = Math.max(...pieces.map((g) => g.temperLevel ?? 0));
  const piece = raisedPiece({ ...base, temperLevel }, recipe, to);
  const gone = new Set(pieces.filter((g) => g.uid !== base.uid).map((g) => g.uid));
  const next: GameState = {
    ...state,
    inventoryGear: state.inventoryGear.filter((g) => !gone.has(g.uid)).map((g) => (g.uid === base.uid ? piece : g)),
    ...(to === "Immortal" && !state.pendingMoment ? { pendingMoment: { kind: "masterwork" as const, gearUid: base.uid } } : {}),
  };
  return { state: next, to, piece };
}

/** Fuse three alike pieces into one of the next rarity: the best of them as its base, the highest temper of the three. */
export function fuseGear(state: GameState, uids: string[]): GameState {
  const r = fuseOnce(state, uids);
  if (!r) return state;
  const xp = anvilXp(state, fuseXp(r.piece), [r.piece]);
  const next = addSkillXp(r.state, "forging", xp);
  return { ...next, log: logLine(next, `Fused three ${r.piece.baseName ?? r.piece.name} into one of ${r.to} quality!`) };
}

/** A fuse as it stands before the anvil falls: which three go in, which one it is built on, and what is sure of the
 *  piece that comes out. The new bonus stats are rolled only when it is fused, so they are a count here. */
export interface FusePlan {
  /** The three, the base first. */
  pieces: GearInstance[];
  base: GearInstance;
  to: GearRarity;
  /** The new piece without its new bonus stats. */
  made: GearInstance;
  /** Bonus stats it will carry, at least and at most. */
  bonus: [number, number];
  /** Bonus stats of the two that melt into it (gone). */
  lost: GearAffix[];
}

/** What fusing these three would do; null when they can't fuse. */
export function fusePlan(state: GameState, uids: string[]): FusePlan | null {
  if (new Set(uids).size !== SMELT_TUNING.fuseCount) return null;
  const pieces = fusable(state).filter((g) => uids.includes(g.uid)).sort(betterBase);
  if (pieces.length !== SMELT_TUNING.fuseCount) return null;
  const [base, ...rest] = pieces;
  if (rest.some((g) => g.recipeId !== base.recipeId || g.rarity !== base.rarity)) return null;
  const recipe = FORGE_RECIPES.find((r) => r.id === base.recipeId);
  const to = nextRarity(base);
  if (!recipe || !to) return null;
  const kept = base.affixes?.length ?? 0;
  const [lo, hi] = AFFIX_COUNT[to];
  return {
    pieces,
    base,
    to,
    made: raisedPiece({ ...base, temperLevel: Math.max(...pieces.map((g) => g.temperLevel ?? 0)) }, recipe, to, []),
    bonus: [Math.max(kept, lo), Math.max(kept, hi)],
    lost: rest.flatMap((g) => g.affixes ?? []),
  };
}

/** The sets "Fuse all" works through, in its order. */
function fuseSets(state: GameState): string[][] {
  const n = SMELT_TUNING.fuseCount;
  // Best three together, so the strongest pieces become the new one; the plainest leftovers wait.
  return fuseGroups(state).flatMap((grp) => Array.from({ length: Math.floor(grp.uids.length / n) }, (_, i) => grp.uids.slice(i * n, i * n + n)));
}

/** Every fuse "Fuse all" would make, as plans to look over first. */
export const fusePlans = (state: GameState): FusePlan[] => fuseSets(state).map((u) => fusePlan(state, u)).filter((p): p is FusePlan => p !== null);

/** Puts the pieces already shown to the player in place of the same ones rolled again (a state update may run on a
 *  newer state than the screen's: the piece celebrated must be the piece in the bag). */
export function settleMade(state: GameState, pieces: GearInstance[]): GameState {
  const by = new Map(pieces.map((g) => [g.uid, g]));
  return { ...state, inventoryGear: state.inventoryGear.map((g) => (by.get(g.uid)?.rarity === g.rarity ? by.get(g.uid)! : g)) };
}

/** What a fuse would make (nothing changes): the raised piece, or null. */
export function fuseOutcome(state: GameState, uids: string[]): GearInstance | null {
  return fuseOnce(state, uids)?.piece ?? null;
}

/** Fuse every group once over (pieces made now wait for the next call). One log line. */
export function fuseAll(state: GameState): GameState {
  return fuseAllWithPieces(state).state;
}

/** Fuse all, and the pieces it made (for the celebration). */
export function fuseAllWithPieces(state: GameState): { state: GameState; pieces: GearInstance[] } {
  const pieces: GearInstance[] = [];
  let next = state;
  let used = 0;
  const made: Partial<Record<GearRarity, number>> = {};
  for (const uids of fuseSets(state)) {
    const r = fuseOnce(next, uids);
    if (!r) continue;
    next = r.state;
    pieces.push(r.piece);
    used += SMELT_TUNING.fuseCount;
    made[r.to] = (made[r.to] ?? 0) + 1;
  }
  if (used === 0) return { state, pieces };
  const list = RARITY_STEPS.filter((k) => made[k]).map((k) => `${made[k]} ${k}`);
  const xp = anvilXp(state, pieces.reduce((n, g) => n + fuseXp(g), 0), pieces);
  const taught = addSkillXp(next, "forging", xp);
  return { state: { ...taught, log: logLine(taught, `Fused ${used} pieces into ${used / SMELT_TUNING.fuseCount}: ${list.join(", ")}.`) }, pieces };
}

/** Keep (lock) a piece, or let it go again. */
export function toggleGearLock(state: GameState, uid: string): GameState {
  if (!state.inventoryGear.some((g) => g.uid === uid)) return state;
  return {
    ...state,
    inventoryGear: state.inventoryGear.map((g) => {
      if (g.uid !== uid) return g;
      if (g.locked) {
        const { locked: _drop, ...rest } = g;
        return rest;
      }
      return { ...g, locked: true };
    }),
  };
}
