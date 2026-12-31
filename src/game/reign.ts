import type { GameState } from "../types/game";
import { ANNALS } from "../data/chronicleBook/annals";
import { personalize } from "./playerName";
import { taleEnding } from "./reignTales";
import { tieEnding } from "./ties";
import { undertakingEnding } from "./undertakings";
import { shadowDeeds, shadowKind, shadowText } from "./shadow";

/**
 * The annals of your reign, for the Chronicle: what you did as Sovereign (realms conquered, rulings given,
 * companions who came, offices sealed, weddings, breakthroughs), each with the time it happened, so the
 * Chronicle can set it between the story's scenes. Recorded by watching the state (`syncReign`), not by
 * each action, so nothing that changes these needs to know about it.
 *
 * Keys: `conquest:<realm>`, `ruling:<petition>:<index>`, `arrival:<companion>`, `wedding:principal|consort:<id>`,
 * `realm:<index>`, `office:<office>:<companion>`, `unwritten:<companion>`, `shadow:<at>` (a threat answered and won,
 * game/shadow.ts), `tale:<id>` (a Tale of the Reign told to its end), `made:<id>` (an undertaking finished, game/undertakings.ts). A save from before the annals starts with everything it
 * already holds known and no events (their times are lost), so its annals begin from the day it loads.
 */
export interface ReignEvent {
  key: string;
  at: number;
}
export interface ReignState {
  known: string[];
  events: ReignEvent[];
}

/** Every annal key the state holds now. */
export function reignKeys(state: GameState): string[] {
  const keys: string[] = [];
  for (const r of state.conqueredRealms ?? []) keys.push(`conquest:${r}`);
  for (const [pid, i] of Object.entries(state.throne?.rulings ?? {})) keys.push(`ruling:${pid}:${i}`);
  for (const c of state.companions ?? []) if (c.recruited) keys.push(`arrival:${c.id}`);
  const h = state.household;
  if (h?.principalId) keys.push(`wedding:principal:${h.principalId}`);
  for (const id of h?.consorts ?? []) keys.push(`wedding:consort:${id}`);
  for (let i = 1; i <= (state.realmIndex ?? 0); i++) keys.push(`realm:${i}`);
  for (const [office, id] of Object.entries(state.throne?.offices ?? {})) if (id) keys.push(`office:${office}:${id}`);
  for (const [id, p] of Object.entries(state.unwritten ?? {})) if (p.step >= 4) keys.push(`unwritten:${id}`);
  for (const r of shadowDeeds(state)) keys.push(`shadow:${r.at}`);
  for (const id of state.concord?.seen ?? []) if (ANNALS.concord?.[id]) keys.push(`concord:${id}`);
  for (const d of state.reignTales?.done ?? []) keys.push(`tale:${d.id}`);
  for (const [id, p] of Object.entries(state.undertakings ?? {})) if (p.doneAt) keys.push(`made:${id}`);
  for (const r of state.ties?.done ?? []) keys.push(`tie:${r.id}`);
  return keys;
}

/** Records what is new since the last look. Returns the same state when nothing is. */
export function syncReign(state: GameState, now: number): GameState {
  const keys = reignKeys(state);
  const prev = state.reign;
  if (!prev) return { ...state, reign: { known: keys, events: [] } };
  const known = new Set(prev.known);
  const fresh = keys.filter((k) => !known.has(k));
  if (!fresh.length) return state;
  return {
    ...state,
    reign: { known: [...prev.known, ...fresh], events: [...prev.events, ...fresh.map((key) => ({ key, at: now }))] },
  };
}

/** A cheap fingerprint of what the annals watch, for an effect's dependencies. */
export function reignSignature(state: GameState): string {
  return [
    (state.conqueredRealms ?? []).length,
    Object.keys(state.throne?.rulings ?? {}).length,
    (state.companions ?? []).filter((c) => c.recruited).length,
    state.household?.principalId ?? "",
    (state.household?.consorts ?? []).length,
    state.realmIndex,
    Object.entries(state.throne?.offices ?? {}).map(([o, id]) => `${o}=${id}`).join(","),
    Object.values(state.unwritten ?? {}).filter((p) => p.step >= 4).length,
    shadowDeeds(state).length,
    (state.concord?.seen ?? []).length,
    (state.reignTales?.done ?? []).length,
    Object.values(state.undertakings ?? {}).filter((p) => p.doneAt).length,
    (state.ties?.done ?? []).length,
  ].join("|");
}

/** One entry of the annals as the Chronicle prints it. */
export interface AnnalEntry {
  key: string;
  at: number;
  /** The seal beside it: 征 conquest, 判 ruling, 至 arrival, 婚 wedding, 境 breakthrough, 印 office. */
  glyph: string;
  text: string;
}

const GLYPH: Record<string, string> = { conquest: "征", ruling: "判", arrival: "至", wedding: "婚", realm: "境", office: "印", unwritten: "命", shadow: "護", concord: "和", tale: "話", made: "作", tie: "間" };

/** The annals' words for one recorded event ({who} named), or undefined when none are written. */
export function annalText(key: string, state: GameState): string | undefined {
  const [kind, a, b] = key.split(":");
  const nameOf = (id: string) => state.companions.find((c) => c.id === id)?.name ?? id;
  const seed = [...key].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  let t: string | undefined;
  if (kind === "conquest") t = ANNALS.conquest[a];
  else if (kind === "ruling") t = ANNALS.ruling[`${a}:${b}`];
  else if (kind === "arrival") t = ANNALS.arrival[a];
  else if (kind === "realm") t = ANNALS.realm[a];
  else if (kind === "office") t = ANNALS.office[a]?.replace(/\{who\}/g, nameOf(b));
  else if (kind === "unwritten") {
    const xs = ANNALS.unwritten ?? [];
    const own = ANNALS.unwrittenBy?.[a];
    t = (own ?? (xs.length ? xs[seed % xs.length] : undefined))?.replace(/\{who\}/g, nameOf(a));
  } else if (kind === "concord") {
    t = ANNALS.concord?.[a];
  } else if (kind === "tale") {
    t = taleEnding(state, a);
  } else if (kind === "tie") {
    t = tieEnding(state, a);
  } else if (kind === "made") {
    t = undertakingEnding(state, a);
  } else if (kind === "shadow") {
    const r = shadowDeeds(state).find((x) => String(x.at) === a);
    const k = r && shadowKind(r.kind);
    t = r && k ? shadowText(state, k.annal, r) : undefined;
  } else if (kind === "wedding") {
    const role = a === "principal" ? "principal" : "consort";
    const xs = ANNALS.wedding[role];
    const own = ANNALS.wedding.byCompanion?.[b]?.[role];
    t = (own ?? (xs.length ? xs[seed % xs.length] : undefined))?.replace(/\{who\}/g, nameOf(b));
  }
  return t ? personalize(t) : undefined;
}

/** The recorded annals with their words, oldest first. */
export function annalEntries(state: GameState): AnnalEntry[] {
  return (state.reign?.events ?? [])
    .map((e) => ({ key: e.key, at: e.at, glyph: GLYPH[e.key.split(":")[0]] ?? "史", text: annalText(e.key, state) ?? "" }))
    .filter((e) => e.text)
    .sort((x, y) => x.at - y.at);
}
