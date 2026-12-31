// One thing for today, on the Abode (components/shell/TonightCard.tsx). The game holds far more than a player finds by
// themselves (owner's save, 31 Dec 2026: one Concord scene of 39 seen, seven petitions of 49 heard), so each day it
// opens one door: a Tale of the Reign that can go on, else something not yet seen or someone not sat with lately.
// Another is a tap away; nothing is ever missed by leaving it.
import { friendOf } from "../data/tables/friends";
import type { GameState } from "../types/game";
import { concordReady } from "./concord";
import { maidenRealm, tableOpen, tableProgress } from "./gameTable";
import { taleReady, type TaleNow } from "./reignTales";
import { audiencesWaiting } from "./throne";
import { featureOpen } from "./storyUnlocks";

export interface TonightState {
  day: string;
  /** Kinds done or put by today. */
  past: string[];
}

export type Tonight =
  | { kind: "tale"; key: string; tale: TaleNow }
  | { kind: "pastime"; key: string; companionId: string }
  | { kind: "table"; key: string; companionId: string }
  | { kind: "concord"; key: string; sceneId: string }
  | { kind: "petition"; key: string };

const dayKey = (now: number) => new Date(now).toDateString();
const past = (state: Pick<GameState, "tonight">, now: number): string[] => (state.tonight?.day === dayKey(now) ? state.tonight.past : []);

/** Days since you last sat with them; never is longest. */
const idle = (state: GameState, id: string, now: number) => (now - (tableProgress(state, id).lastAt ?? 0)) / 86_400_000;

/** Whoever has waited longest, a different one each day among those who have never been asked. */
function longest(state: GameState, ids: string[], now: number): string | undefined {
  const day = Math.floor(now / 86_400_000);
  const turn = (id: string) => (([...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) + day * 7919) >>> 0) % 997;
  return ids
    .map((id) => ({ id, away: Math.min(30, Math.floor(idle(state, id, now))), turn: turn(id) }))
    .filter((x) => x.away >= 1)
    .sort((a, b) => b.away - a.away || a.turn - b.turn)[0]?.id;
}

/** Everything that could be today's, the first the one to show. */
export function tonightDeck(state: GameState, now: number): Tonight[] {
  const gone = past(state, now);
  const out: Tonight[] = [];
  const tale = taleReady(state, now);
  const mine = state.companions.filter((c) => tableOpen(state, c.id)).map((c) => c.id);
  const friend = longest(state, mine.filter((id) => friendOf(id)), now);
  const maiden = longest(state, mine.filter((id) => maidenRealm(id)), now);
  if (friend) out.push({ kind: "pastime", key: `pastime:${friend}`, companionId: friend });
  const scene = concordReady(state, now)[0];
  if (scene) out.push({ kind: "concord", key: `concord:${scene.id}`, sceneId: scene.id });
  if (maiden) out.push({ kind: "table", key: `table:${maiden}`, companionId: maiden });
  if (featureOpen(state, "throne") && audiencesWaiting(state) > 0) out.push({ kind: "petition", key: "petition" });
  // A different kind leads each day; a tale that can go on always comes first.
  const day = Math.floor(now / 86_400_000);
  const turned = out.map((_, i) => out[(i + day) % out.length]);
  return [...(tale ? [{ kind: "tale", key: `tale:${tale.tale.id}:${tale.part}`, tale } as Tonight] : []), ...turned].filter((x) => !gone.includes(x.key) && !gone.includes(x.kind));
}

/** Done with, or put by for today. */
export function passTonight(state: GameState, x: Tonight, now: number, whole = false): GameState {
  const list = past(state, now);
  return { ...state, tonight: { day: dayKey(now), past: [...list, whole ? x.kind : x.key] } };
}
