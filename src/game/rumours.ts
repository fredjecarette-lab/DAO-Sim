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

function telling(state: GameState, key: string): Telling | undefined {
  const [kind, a, b] = key.split(":");
  const who = (id: string) => state.companions.find((c) => c.id === id)?.name ?? "";
  const pick = (xs: Telling[] | undefined, vars: Record<string, string>): Telling | undefined => {
    if (!xs?.length) return undefined;
    const t = xs[seedOf(key) % xs.length];
    const fill = (s: string) => s.replace(/\{(who|realm)\}/g, (m, k: string) => vars[k] ?? m);
    return { hall: fill(t.hall), road: fill(t.road) };
  };
  switch (kind) {
    case "conquest":
      return pick(RUMOURS.conquest, { realm: REALM_TARGETS.find((r) => r.id === a)?.name ?? "" });
    case "ruling":
      return pick(RUMOURS.ruling, {});
    case "arrival":
      return pick(RUMOURS.arrival, { who: who(a) });
    case "wedding":
      return pick(RUMOURS.wedding, { who: who(b) });
    case "realm":
      return pick(RUMOURS.realm, { realm: REALMS[Number(a)]?.name ?? "" });
    case "office":
      return pick(RUMOURS.office, { who: who(b) });
    case "unwritten":
      return pick(RUMOURS.unwritten, { who: who(a) });
    case "shadow": {
      const r = (getShadow(state).records ?? []).find((x) => String(x.at) === a);
      const k = r && shadowKind(r.kind);
      return r && k ? { hall: shadowText(state, k.hall, r), road: shadowText(state, k.road, r) } : undefined;
    }
  }
  return undefined;
}

/** What the world says of you, newest first. */
export function rumoursOf(state: GameState, limit = 40): Rumour[] {
  const out: Rumour[] = [];
  const events = [...(state.reign?.events ?? [])].sort((x, y) => y.at - x.at);
  for (const e of events) {
    const t = telling(state, e.key);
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
