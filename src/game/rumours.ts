// The world talks about you two ways (owner, Dec 2026): every deed of your reign the Chronicle records (game/reign.ts:
// realms conquered, rulings, companions who came, weddings, breakthroughs, offices, threads turned, threats you
// answered under your shadow) is retold twice: in the righteous sects' halls, where you are the Fated Villain, and on
// the common people's roads, where you are the one who came. Read from the annals, so nothing else needs to know.
// Words in data/rumours (and each shadow kind's own `hall`/`road`). Shown by components/rumours/WordOfYou.tsx.
import type { GameState } from "../types/game";
import { RUMOURS, type Telling } from "../data/rumours";
import { REALM_TARGETS, REALMS } from "../data/gameData";
import { personalize } from "./playerName";
import { getShadow, shadowKind, shadowText } from "./shadow";

export interface Rumour {
  key: string;
  at: number;
  kind: string;
  /** The seal: 正 the sects' telling, 民 the people's; the deed's own glyph beside. */
  glyph: string;
  hall: string;
  road: string;
}

const GLYPH: Record<string, string> = { conquest: "征", ruling: "判", arrival: "至", wedding: "婚", realm: "境", office: "印", unwritten: "命", shadow: "護" };

const seedOf = (key: string) => [...key].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 11);

/** The realm sovereigns, who swore themselves to you from their own thrones and never came up the mountain. */
const SOVEREIGNS = new Set(["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"]);

/** A realm's name as a sentence carries it: “the Crimson Lotus Gorge” (capitalised where a sentence opens, below). */
const domainName = (id: string) => {
  const n = REALM_TARGETS.find((r) => r.id === id)?.name ?? "";
  return n && !/^the /i.test(n) ? `the ${n}` : n;
};

/** Which tellings fit a deed (the pool's name, so tellings are dealt in turn within it), and its words. */
function poolOf(state: GameState, key: string): { pool: string; xs: Telling[]; vars: Record<string, string> } | undefined {
  const [kind, a, b] = key.split(":");
  const comp = (id: string) => state.companions.find((c) => c.id === id);
  const who = (id: string) => comp(id)?.name ?? "";
  switch (kind) {
    case "conquest":
      return { pool: kind, xs: RUMOURS.conquest, vars: { realm: domainName(a) } };
    case "ruling":
      return { pool: kind, xs: RUMOURS.ruling, vars: {} };
    case "arrival": {
      const c = comp(a);
      if (c && (c.staysInDomain || SOVEREIGNS.has(c.id))) {
        return { pool: "arrival:sovereign", xs: RUMOURS.arrival.sovereign, vars: { who: c.name, home: domainName(c.homeRealmId) || "her realm" } };
      }
      const he = c?.gender === "male";
      return { pool: he ? "arrival:men" : "arrival:women", xs: [...RUMOURS.arrival.gate, ...(he ? RUMOURS.arrival.men : RUMOURS.arrival.women)], vars: { who: who(a) } };
    }
    case "wedding":
      return { pool: kind, xs: RUMOURS.wedding, vars: { who: who(b) } };
    case "realm": {
      const i = Number(a);
      const tier = i >= 9 ? "high" : i >= 5 ? "mid" : "low";
      return { pool: `realm:${tier}`, xs: RUMOURS.realm[tier], vars: { realm: REALMS[i]?.name ?? "" } };
    }
    case "office":
    case "unwritten": {
      // His seal or her turned thread: the halls and the roads speak of a woman and a man differently.
      const id = kind === "office" ? b : a;
      const side = comp(id)?.gender === "male" ? "men" : "women";
      return { pool: `${kind}:${side}`, xs: RUMOURS[kind][side], vars: { who: who(id) } };
    }
  }
  return undefined;
}

/**
 * The world's two tellings of one deed. `turn` is the deed's place among the deeds told from the same pool (oldest
 * first), so tellings are dealt in turn and a telling comes back only once all the others have been told.
 */
function telling(state: GameState, key: string, turn = 0): Telling | undefined {
  const [kind, a] = key.split(":");
  if (kind === "shadow") {
    const r = (getShadow(state).records ?? []).find((x) => String(x.at) === a);
    const k = r && shadowKind(r.kind);
    return r && k ? { hall: shadowText(state, k.hall, r), road: shadowText(state, k.road, r) } : undefined;
  }
  const p = poolOf(state, key);
  if (!p?.xs.length) return undefined;
  const t = p.xs[(seedOf(p.pool) + turn) % p.xs.length];
  const fill = (s: string) =>
    s.replace(/\{(who|realm|home)\}/g, (m, k: string, off: number, all: string) => {
      const v = p.vars[k];
      if (v === undefined) return m;
      // Opening a sentence (or a quotation), “The”.
      return /^the /.test(v) && (off === 0 || /[.!?…]\s+$|[“"]$/.test(all.slice(0, off))) ? `T${v.slice(1)}` : v;
    });
  return { hall: fill(t.hall), road: fill(t.road) };
}

/** What the world says of you, newest first. */
export function rumoursOf(state: GameState, limit = 40): Rumour[] {
  const out: Rumour[] = [];
  const asc = [...(state.reign?.events ?? [])].sort((x, y) => x.at - y.at);
  // Each deed's turn within its pool, counted from the oldest.
  const turns = new Map<string, number>();
  const seen = new Map<string, number>();
  for (const e of asc) {
    const pool = poolOf(state, e.key)?.pool;
    if (!pool) continue;
    const n = seen.get(pool) ?? 0;
    turns.set(e.key, n);
    seen.set(pool, n + 1);
  }
  for (const e of asc.reverse()) {
    const t = telling(state, e.key, turns.get(e.key) ?? 0);
    if (!t || !t.hall || !t.road) continue;
    const kind = e.key.split(":")[0];
    out.push({ key: e.key, at: e.at, kind, glyph: GLYPH[kind] ?? "聞", hall: personalize(t.hall), road: personalize(t.road) });
    if (out.length >= limit) break;
  }
  return out;
}

/** The two names the world has for you, by your renown and dread: how far each telling has spread. */
export function twoNames(state: GameState): { renown: number; dread: number; leaning: "road" | "hall" | "even" } {
  const renown = Math.round(state.fame?.renown ?? 0);
  const dread = Math.round(state.fame?.dread ?? 0);
  const leaning = renown > dread * 1.2 ? "road" : dread > renown * 1.2 ? "hall" : "even";
  return { renown, dread, leaning };
}
