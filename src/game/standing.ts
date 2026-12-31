// What stands in your sect: everything you finished with your people (undertakings, and what was carried between them) has
// its place in a hall, at the Abode or in a maiden's own hall, looks as your answers left it, and others are at it when
// you look in (owner, 31 Dec 2026: “Seeing Bai Ruoxi's goose hanging in the gatehouse afterwards would make it feel lived
// in”). A hall its people have made something of works a little better. Nothing here is saved.
import { STANDING } from "../data/standing";
import { BUILDING_SHORT_NAME } from "../data/sectBuildings";
import { tieOf, type Tie } from "../data/ties";
import { undertakingOf } from "../data/undertakings";
import type { GameState } from "../types/game";
import { inYourCourt } from "./gossip";
import { maidenRealm } from "./gameTable";
import { thingLook, underWords } from "./undertakings";
import { standingPlaces } from "./standingWork";
import { tiePage, tiesState } from "./ties";

export interface StandingThing {
  key: string;
  /** Its story: an undertaking (by companion) or a tie. */
  from: { undertaking: string } | { tie: string };
  who: string[];
  name: string;
  glyph: string;
  look: string;
  /** Painted: `undertakings/<id>`, `ties/<id>`. */
  art: [string, string];
  /** What may be seen at it now. */
  seen: string[];
  at: number;
}

/** Everything that stands there (a hall, "abode", a realm's id), the newest first. */
export function standingAt(state: GameState, place: string): StandingThing[] {
  const here = (who: string[]) => who.every((w) => inYourCourt(state, w));
  return standingPlaces(state)
    .filter((p) => (p.place === "realm" ? maidenRealm(p.undertaking!) === place : p.place === place))
    .sort((a, b) => b.at - a.at)
    .flatMap((p): StandingThing[] => {
      if (p.undertaking) {
        const u = undertakingOf(p.undertaking)!;
        const run = state.undertakings![u.id];
        const seen = STANDING[u.id].seen.filter((s) => here(s.who) && (!s.by || run.answers[s.by[0]] === s.by[1])).map((s) => underWords(u, run.answers, s.line));
        return [{ key: `u:${u.id}`, from: { undertaking: u.id }, who: [u.id], name: u.thing.name, glyph: u.thing.glyph, look: underWords(u, run.answers, thingLook(u, run)), art: ["undertakings", u.id], seen, at: p.at }];
      }
      const t = tieOf(p.tie!)!;
      const run = tiesState(state).done.find((r) => r.id === t.id)!;
      const seen = t.mark.seen.filter((s) => here(s.who) && (!s.by || run.answers[s.by[0]] === s.by[1])).map((s) => s.line);
      return [{ key: `t:${t.id}`, from: { tie: t.id }, who: t.cast, name: t.mark.name, glyph: t.mark.glyph, look: t.mark.look.map((x) => tiePage(x, run.answers)).join(" "), art: ["ties", t.id], seen, at: p.at }];
    });
}

const PART_MS = 6 * 3_600_000;
const seed = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
/** Who is at it when you look in: another sight every six hours. */
export const seenNow = (x: StandingThing, now: number): string | undefined => (x.seen.length ? x.seen[(Math.floor(now / PART_MS) + seed(x.key)) % x.seen.length] : undefined);
/** The one your eye falls on: each has its turn, the newest first for its first day. */
export function standingFirst(list: StandingThing[], now: number): number {
  if (!list.length || now - list[0].at < 86_400_000) return 0;
  return Math.floor(now / PART_MS) % list.length;
}
/** “The Supper Bell · Spirit Kitchen”: what a tie leaves, and where its last answer puts it. */
export function standingName(t: Tie, lastAnswer: number): string {
  const at = Array.isArray(t.mark.at) ? t.mark.at[lastAnswer] : t.mark.at;
  return `${t.mark.name} · ${placeName(at)}`;
}
export const placeName = (place: string): string => (place === "abode" ? "The Abode" : place === "realm" ? "Her hall" : BUILDING_SHORT_NAME[place] ?? "Her hall");
