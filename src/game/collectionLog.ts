// The Collection Log's state and rules (data/collection/index.ts holds its pages): what you have found and how often,
// the newest finds for the rare-find moment, your collector's rank and its bonus. Keepsakes are rolled in stepHunt
// (martialEngine.ts) and a guardian duel's spoils (groveSpoils.ts); gear fills its slot the moment it reaches your bag
// (syncCollection, every tick); pets and garb are read from the life skills.

import type { GameState, IdleSkillId } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { LOG_GEAR_IDS, LOG_PAGES, LOG_RANKS, LOG_SLOTS, LOG_SLOT_BY_ID, type LogPage, type LogRank, type LogSlot } from "../data/collection";
import { RARE_FIND_FALLBACK, RARE_FIND_LINES } from "../data/companions/rareFindLines";
import type { OutfitPiece } from "../data/skills/outfits";
import { CUB_HUNT_ATTACK, GUARDIAN_CUBS } from "../data/martial/guardianMarks";

export interface CollectionFind {
  /** Log slot id. */
  id: string;
  at: number;
  /** The companion hunting beside you, and what they said. */
  companionId?: string;
  line?: string;
  /** The creature it came from. */
  creature?: string;
  /** Already shown on the rare-find card. */
  shown?: boolean;
}

export interface CollectionState {
  /** Log slot id → times found (trophies and gear; pets and garb are read from the life skills). */
  got: Record<string, number>;
  /** Newest first: what the rare-find card shows (kept short). */
  finds?: CollectionFind[];
  /** Slot ids the log has shown you since they were found (the rest wear a small “new” mark). */
  seen?: string[];
}

const EMPTY: CollectionState = { got: {} };

export const getCollection = (state: GameState): CollectionState => state.collection ?? EMPTY;

/** How many times you have found this slot's thing (0: an empty slot). */
export function logCount(state: GameState, slot: LogSlot): number {
  if (slot.kind === "pet") return state.lifeSkills?.pets?.includes(slot.ref) ? 1 : 0;
  if (slot.kind === "outfit") {
    const [skill, piece] = slot.ref.split(":") as [IdleSkillId, OutfitPiece];
    return (state.lifeSkills?.outfits?.[skill] ?? []).includes(piece) ? 1 : 0;
  }
  if (slot.kind === "lantern") return (state.seasons?.festivals ?? []).filter((f) => f.id === slot.ref).length;
  if (slot.kind === "undertaking") return state.undertakings?.[slot.ref]?.doneAt ? 1 : 0;
  return getCollection(state).got[slot.id] ?? 0;
}

export interface CollectionProgress {
  got: number;
  total: number;
  rank: LogRank | null;
  next: LogRank | null;
  /** Slots found but not yet looked at in the log. */
  fresh: number;
}

export function collectionProgress(state: GameState): CollectionProgress {
  const seen = new Set(getCollection(state).seen ?? []);
  let got = 0;
  let fresh = 0;
  for (const s of LOG_SLOTS) {
    if (logCount(state, s) <= 0) continue;
    got += 1;
    if (!seen.has(s.id)) fresh += 1;
  }
  const reached = LOG_RANKS.filter((r) => got >= r.at);
  return { got, total: LOG_SLOTS.length, rank: reached[reached.length - 1] ?? null, next: LOG_RANKS.find((r) => got < r.at) ?? null, fresh };
}

export function pageProgress(state: GameState, page: LogPage): { got: number; total: number } {
  return { got: page.slots.filter((s) => logCount(state, s) > 0).length, total: page.slots.length };
}

// The bonuses are read many times a second (every rate calculation): count only when the log, pets or garb change.
let rankMemo: { c: unknown; pets: unknown; outfits: unknown; made: number; effects: BuffEffects[] } | null = null;

/** The lasting bonus of every collector's rank reached (collectLifeBonuses). */
export function collectionRankEffects(state: GameState): BuffEffects[] {
  const c = state.collection;
  const pets = state.lifeSkills?.pets;
  const outfits = state.lifeSkills?.outfits;
  const made = Object.values(state.undertakings ?? {}).filter((p) => p.doneAt).length + (state.seasons?.festivals ?? []).length;
  if (rankMemo && rankMemo.made === made && rankMemo.c === c && rankMemo.pets === pets && rankMemo.outfits === outfits) return rankMemo.effects;
  let got = 0;
  for (const s of LOG_SLOTS) if (logCount(state, s) > 0) got += 1;
  const effects = LOG_RANKS.filter((r) => got >= r.at).map((r) => r.effects);
  rankMemo = { c, pets, outfits, made, effects };
  return effects;
}

/** The guardians' cubs that follow you: hunting attack each (collectLifeBonuses). */
export function cubEffects(state: GameState): BuffEffects | undefined {
  const got = state.collection?.got;
  if (!got) return undefined;
  const n = GUARDIAN_CUBS.filter((c) => got[`cub:${c.zoneId}`] > 0).length;
  return n ? { huntAttack: n * CUB_HUNT_ATTACK } : undefined;
}

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(item|creature)\}/g, (_, k: string) => vars[k] ?? "");

/** What the companion beside you says about a find (its {name} stays for the screen to fill in). */
export function rareFindLine(companionId: string | undefined, item: string, creature: string): string | undefined {
  if (!companionId) return undefined;
  const pool = RARE_FIND_LINES[companionId] ?? RARE_FIND_FALLBACK;
  const line = pool[Math.floor(Math.random() * pool.length)];
  return line ? fill(line, { item, creature }) : undefined;
}

/**
 * Adds finds to the log. A slot found for the first time goes on the rare-find card (with the companion's line);
 * a repeat only counts. Returns the state and which ids were new.
 */
export function recordFinds(
  state: GameState,
  ids: string[],
  now: number,
  ctx: { companionId?: string; creature?: string } = {}
): { state: GameState; fresh: string[] } {
  if (ids.length === 0) return { state, fresh: [] };
  const c = getCollection(state);
  const got = { ...c.got };
  const fresh: string[] = [];
  for (const id of ids) {
    if (!(got[id] > 0) && !fresh.includes(id)) fresh.push(id);
    got[id] = (got[id] ?? 0) + 1;
  }
  const finds = fresh.map((id): CollectionFind => {
    const slot = LOG_SLOT_BY_ID.get(id);
    return {
      id,
      at: now,
      companionId: ctx.companionId,
      creature: ctx.creature,
      line: slot ? rareFindLine(ctx.companionId, slot.name, ctx.creature ?? "it") : undefined,
    };
  });
  return {
    state: { ...state, collection: { ...c, got, finds: finds.length ? [...finds, ...(c.finds ?? [])].slice(0, 12) : c.finds } },
    fresh,
  };
}

/** Gear that fills a slot counts the moment it is in your bag (forged, dropped, bought, from a realm). */
export function syncCollection(state: GameState): GameState {
  const got = getCollection(state).got;
  let missing: string[] | null = null;
  for (const g of state.inventoryGear) {
    if (!LOG_GEAR_IDS.has(g.recipeId)) continue;
    const id = `gear:${g.recipeId}`;
    if (got[id] > 0 || missing?.includes(id)) continue;
    (missing ??= []).push(id);
  }
  if (!missing) return state;
  const c = getCollection(state);
  const next = { ...c.got };
  for (const id of missing) next[id] = 1;
  return { ...state, collection: { ...c, got: next } };
}

/** The finds not yet shown on the rare-find card (newest first). */
export const unshownFinds = (state: GameState): CollectionFind[] => (getCollection(state).finds ?? []).filter((f) => !f.shown);

export function markFindsShown(state: GameState): GameState {
  const c = getCollection(state);
  if (!c.finds?.some((f) => !f.shown)) return state;
  return { ...state, collection: { ...c, finds: c.finds.map((f) => (f.shown ? f : { ...f, shown: true })) } };
}

/** Looking at a page clears the “new” marks on it. */
export function markPageSeen(state: GameState, page: LogPage): GameState {
  const c = getCollection(state);
  const seen = new Set(c.seen ?? []);
  let changed = false;
  for (const s of page.slots) {
    if (!seen.has(s.id) && logCount(state, s) > 0) {
      seen.add(s.id);
      changed = true;
    }
  }
  return changed ? { ...state, collection: { ...c, seen: Array.from(seen) } } : state;
}

export { LOG_PAGES };
