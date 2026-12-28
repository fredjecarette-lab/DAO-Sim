// Secret-Realm Expeditions: one journey at a time into a secret realm, paid for in Spirit Stones,
// with a squad of up to three companions. They come home with materials from the realm's loot table,
// a chance at its blueprint (city designs are learned; legendary pieces are rarely carried home
// whole) and at its spirit pet, and one short tale of how it went. Content: data/expeditions.ts.

import { withBond } from "./bond";
import type { Companion, GameState } from "../types/game";
import { EXPEDITIONS, type ExpeditionDraft } from "../data/expeditions";
import { FORGE_RECIPES, RESOURCES, createGearInstance } from "../data/craftingData";
import { SPIRIT_PETS } from "../data/skills/milestones";

export interface ActiveExpedition {
  id: string;
  squad: string[];
  startedAt: number;
  endsAt: number;
}

export interface ExpeditionReport {
  id: string;
  squad: string[];
  loot: Partial<Record<string, number>>;
  blueprint?: string;
  legendary?: string;
  pet?: string;
  tale: string;
  at: number;
}

export interface ExpeditionState {
  active: ActiveExpedition | null;
  /** The last return, shown until read. */
  report: ExpeditionReport | null;
  /** Times each expedition has been completed. */
  runs: Record<string, number>;
}

export const SQUAD_MAX = 3;
const BY_ID = new Map(EXPEDITIONS.map((e) => [e.id, e]));
const RECIPES = new Map(FORGE_RECIPES.map((r) => [r.id, r]));

export function expeditionDef(id: string): ExpeditionDraft | undefined {
  return BY_ID.get(id);
}

export function getExpeditions(state: GameState): ExpeditionState {
  return state.expeditions ?? { active: null, report: null, runs: {} };
}

/** Spirit Stones to set out: a real sink that grows steeply with the realm. */
export function expeditionCost(e: ExpeditionDraft): number {
  return Math.round((60 * Math.pow(e.minRealm + 1, 1.9)) / 10) * 10;
}

export function expeditionDurationMs(e: ExpeditionDraft, missionTimeMult = 1): number {
  return Math.round(e.durationMin * 60_000 * missionTimeMult);
}

/** Companions free to go: joined, not in your party, not on patrol or another expedition. */
export function freeCompanions(state: GameState): Companion[] {
  const busy = new Set([
    ...state.activeMissions.flatMap((m) => m.companionIds),
    ...(getExpeditions(state).active?.squad ?? []),
    ...state.partyIds,
  ]);
  return state.companions.filter((c) => c.recruited && !c.staysInDomain && !busy.has(c.id));
}

/** How well a companion suits this realm (0 none … 0.3 one of its favoured). */
export function suit(e: ExpeditionDraft, c: Companion): number {
  return (e.favouredCompanions.includes(c.id) ? 0.25 : 0) + (c.combatRole === e.favouredRole ? 0.1 : 0);
}

/** The best squad for this realm from whoever is free (favoured first, then role, then level). */
export function bestSquad(state: GameState, e: ExpeditionDraft): Companion[] {
  return freeCompanions(state)
    .sort((a, b) => suit(e, b) - suit(e, a) || b.level - a.level)
    .slice(0, SQUAD_MAX);
}

/** Squad fit, 0–1: raises the haul and the chance of the rare finds. */
export function squadFit(e: ExpeditionDraft, squad: Companion[]): number {
  return Math.min(1, squad.reduce((t, c) => t + suit(e, c), 0) + squad.length * 0.05);
}

export function expeditionAvailable(state: GameState, e: ExpeditionDraft): boolean {
  return state.realmIndex >= e.minRealm;
}

/** What the rare finds are, for the card: a learnable blueprint, a legendary piece, a pet. */
export function expeditionPrizes(state: GameState, e: ExpeditionDraft) {
  const recipe = e.blueprint ? RECIPES.get(e.blueprint) : undefined;
  const learnable = recipe?.cityExclusive && !state.unlockedRecipes.includes(recipe.id) ? recipe : undefined;
  const legendary = recipe && (recipe.legendary || recipe.dropOnly) ? recipe : undefined;
  const pet = e.pet && !state.lifeSkills?.pets.includes(e.pet) ? SPIRIT_PETS.find((p) => p.id === e.pet) : undefined;
  return { learnable, legendary, pet };
}

/** Start an expedition with the squad you chose (up to SQUAD_MAX of those free), or the best one if none given. */
export function startExpedition(state: GameState, id: string, missionTimeMult = 1, now = Date.now(), squadIds?: string[]): GameState | null {
  const e = expeditionDef(id);
  const ex = getExpeditions(state);
  if (!e || ex.active || !expeditionAvailable(state, e)) return null;
  const cost = expeditionCost(e);
  if (state.stones < cost) return null;
  const free = freeCompanions(state);
  const chosen = squadIds ? free.filter((c) => squadIds.includes(c.id)).slice(0, SQUAD_MAX) : null;
  const squad = chosen ?? bestSquad(state, e);
  return {
    ...state,
    stones: state.stones - cost,
    expeditions: {
      ...ex,
      active: { id, squad: squad.map((c) => c.id), startedAt: now, endsAt: now + expeditionDurationMs(e, missionTimeMult) },
    },
  };
}

const roll = (p: number) => Math.random() < p;
const randInt = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "The scouts";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** The squad comes home: loot, rare finds, a tale. */
export function claimExpedition(state: GameState, now = Date.now(), lootMult = 1): GameState | null {
  const ex = getExpeditions(state);
  const a = ex.active;
  const e = a && expeditionDef(a.id);
  if (!a || !e || now < a.endsAt) return null;
  const squad = state.companions.filter((c) => a.squad.includes(c.id));
  const fit = squadFit(e, squad);
  // Swift Banner March (Dao Tree) fills their packs too, as it says.
  const scale = (1 + e.minRealm * 0.12) * lootMult;

  // Materials: several draws from the loot table (more with a fitting squad).
  const loot: Record<string, number> = {};
  const draws = 3 + Math.floor(fit * 3);
  const weights = e.loot.map((l) => (l.weight === "common" ? 6 : l.weight === "uncommon" ? 3 : 1));
  const total = weights.reduce((t, w) => t + w, 0);
  for (let i = 0; i < draws; i++) {
    let r = Math.random() * total;
    const idx = Math.max(0, weights.findIndex((w) => (r -= w) <= 0));
    const l = e.loot[idx];
    if (!l || !(l.key in RESOURCES)) continue;
    const amt = l.weight === "common" ? randInt(3, 6) : l.weight === "uncommon" ? randInt(2, 3) : 1;
    loot[l.key] = (loot[l.key] ?? 0) + Math.max(1, Math.round(amt * (l.weight === "rare" ? 1 : scale)));
  }

  // Rare finds.
  const prizes = expeditionPrizes(state, e);
  const blueprint = prizes.learnable && roll(0.25 + fit * 0.15) ? prizes.learnable.id : undefined;
  const legendary = !blueprint && prizes.legendary && roll(0.05 + fit * 0.05) ? prizes.legendary : undefined;
  const pet = prizes.pet && roll(0.2 + fit * 0.1) ? prizes.pet.id : undefined;

  // The tale: a strange find when they bring something rare, else how well the squad suited it.
  // The strange-find tale describes the realm's creature, so it plays only when the creature really came home
  // (review: it played for blueprints and legendaries, and after the pet was owned). Relics get their own line,
  // and a closing line that changes keeps a familiar tale from reading word for word the same.
  const kind = pet ? "strangeFind" : fit >= 0.4 ? "triumph" : "closeCall";
  const outcome = e.outcomes.find((o) => o.kind === kind) ?? e.outcomes[0];
  const names = joinNames(squad.map((c) => c.name));
  const relic = blueprint
    ? ` Among the spoils is a weathered blueprint nobody can remember packing.`
    : legendary
    ? ` Wrapped in an old banner at the bottom of a pack: ${legendary.name}, as if it had been waiting for them.`
    : "";
  const runs = state.expeditions?.runs?.[e.id] ?? 0;
  const coda = [
    " They are already arguing about who led the way.",
    " Someone has brought back a stone from the road, for luck.",
    " By supper the story has grown in the telling.",
  ][runs % 3];
  const tale = (outcome?.text ?? "").replace(/\{squad\}/g, names) + relic + coda;

  const resources = { ...state.resources } as Record<string, number>;
  for (const [k, n] of Object.entries(loot)) resources[k] = (resources[k] ?? 0) + n;
  const gear = legendary ? [createGearInstance(legendary, "Legendary")] : [];

  return {
    ...state,
    resources: resources as GameState["resources"],
    unlockedRecipes: blueprint ? [...state.unlockedRecipes, blueprint] : state.unlockedRecipes,
    inventoryGear: [...state.inventoryGear, ...gear],
    lifeSkills: pet ? { ...state.lifeSkills, pets: [...state.lifeSkills.pets, pet] } : state.lifeSkills,
    // A shared journey brings the squad a little closer, and each of them comes home a level stronger (as the
    // companion page promises: "Expeditions: a level for everyone who returns").
    companions: state.companions.map((c) => (a.squad.includes(c.id) ? { ...withBond(c, { affection: 2 }), level: Math.min(99, c.level + 1) } : c)),
    expeditions: {
      active: null,
      runs: { ...ex.runs, [e.id]: (ex.runs[e.id] ?? 0) + 1 },
      report: { id: e.id, squad: a.squad, loot, blueprint, legendary: legendary?.id, pet, tale, at: now },
    },
  };
}

export function dismissExpeditionReport(state: GameState): GameState {
  const ex = getExpeditions(state);
  return ex.report ? { ...state, expeditions: { ...ex, report: null } } : state;
}
