// Going to a companion (words in data/visits, screen in components/visit): you find them in the middle of something, you
// choose what to bring up, they answer with something you have not heard, and what you said comes back the next time (owner,
// 31 Dec 2026: “it is more when I seek them out”). Now and then it turns out that they want something small: you bring the
// silk, they make the dress. Each thing is told once. GameState.visits (optional: saves keep loading).
import { computeRomanceStage } from "../data/gameData";
import type { TableTalk } from "../data/tables/types";
import { tableWords } from "../data/tables";
import { visitOf, type VisitFavour, type VisitScene, type VisitTopic, type VisitWords } from "../data/visits";
import type { UNeed } from "../data/undertakings/types";
import type { Companion, GameState } from "../types/game";
import { withBond, type BondDelta } from "./bond";
import { answerTalk, heardTalk, isLate, lateTable, maidenRealm, nextTableTalk, tableOpen, tableProgress } from "./gameTable";
import { gossipReady } from "./gossip";
import { withFavour } from "./realmHall";
import { GATHERING_NODES } from "../data/skills/nodes";
import { ownedCount, removeItems, skillLevel } from "./skillsEngine";
import { gatherQty } from "./undertakings";

export interface VisitProgress {
  /** Scenes lived and topics talked of, with the answer you gave. */
  answers: Record<string, number>;
  /** Their first words when you next come, from an answer they remember. */
  recall?: string;
  /** Times you have come. */
  n: number;
  lastAt?: number;
  /** The last scene you walked in on. */
  sceneAt?: number;
  /** Topics since `from`. */
  talked?: { from: number; n: number };
  /** The favour in hand: how you said it should be, and how much you have gathered for it yourself since. */
  favour?: { id: string; answer: number; picked?: number };
  /** Favours done, with what you said at the end. */
  done?: Record<string, { made: number; said: number; at: number }>;
  /** The last one done. */
  favourAt?: number;
}

export const VISIT_TUNING = {
  /** This many topics at a sitting; more after a rest. */
  topics: 5,
  topicsRestMs: 5 * 3_600_000,
  /** You walk in on something at most this often. */
  sceneRestMs: 7 * 3_600_000,
  /** Between two favours, and how many times you have come before the first. */
  favourRestMs: 16 * 3_600_000,
  /** How long the choosing of the main material takes at the spot's own pace (a late save gathers three times as fast). */
  pickMin: 10,
  /** They ask for nothing that lies more than this many levels past your craft. */
  reachLevels: 4,
  soonMs: 40 * 60_000,
  sceneBond: { affection: 2, trust: 1 } as BondDelta,
  topicBond: { affection: 1 } as BondDelta,
  favourBond: { affection: 5, trust: 4 } as BondDelta,
  favour: 30,
};
const T = VISIT_TUNING;

const NONE: VisitProgress = { answers: {}, n: 0 };
export const visitProgress = (state: Pick<GameState, "visits">, id: string): VisitProgress => state.visits?.[id] ?? NONE;
const put = (state: GameState, id: string, p: Partial<VisitProgress>): GameState => ({ ...state, visits: { ...(state.visits ?? {}), [id]: { ...visitProgress(state, id), ...p } } });
function reward(state: GameState, id: string, bond: BondDelta, favour = 0): GameState {
  const realm = favour ? maidenRealm(id) : undefined;
  const next: GameState = {
    ...state,
    companions: state.companions.map((c) => {
      if (c.id !== id) return c;
      const d = withBond(c, bond);
      d.romanceStage = computeRomanceStage(d);
      return d;
    }),
  };
  return realm ? { ...next, domainCourts: withFavour(next, realm, favour) } : next;
}

export const visitOpen = (state: GameState, id: string): boolean => Boolean(visitOf(id)) && tableOpen(state, id);
const companion = (state: GameState, id: string): Companion | undefined => state.companions.find((c) => c.id === id);
/** What is said only after her first night. */
const intimate = (state: GameState, id: string): boolean => {
  const c = companion(state, id);
  return Boolean(c && lateTable(c));
};
const isDark = (now: number): boolean => {
  const h = new Date(now).getHours();
  return h >= 18 || h < 6;
};
const ready = (state: GameState, id: string, x: { when?: VisitScene["when"]; night?: boolean }): boolean =>
  (!x.night || intimate(state, id)) && (!x.when || gossipReady(state, id, { about: [], when: x.when }));

/** What you walk in on, if they are at something you have not seen. */
export function visitScene(state: GameState, id: string, now: number): VisitScene | undefined {
  const w = visitOf(id);
  const p = visitProgress(state, id);
  if (!w || now - (p.sceneAt ?? 0) < T.sceneRestMs) return undefined;
  return w.scenes.find((s) => p.answers[s.id] === undefined && (!s.hour || (s.hour === "night") === isDark(now)) && ready(state, id, s));
}

const nth = <X,>(list: readonly X[], n: number): X => list[((n % list.length) + list.length) % list.length];
/** Their first words, when you have not walked in on anything. */
export function visitHello(state: GameState, id: string, now: number): string {
  const w = visitOf(id)!;
  const p = visitProgress(state, id);
  if (p.recall) return p.recall;
  if (p.lastAt && now - p.lastAt < T.soonMs) return nth(w.back, p.n);
  const h = new Date(now).getHours();
  return nth(h >= 5 && h < 11 ? w.hello.morning : h >= 11 && h < 18 ? w.hello.day : w.hello.night, p.n);
}
/** You came: what they remembered is said, and not again. */
export const came = (state: GameState, id: string, now: number): GameState => put(state, id, { n: visitProgress(state, id).n + 1, lastAt: now, recall: undefined });

const talkedNow = (p: VisitProgress, now: number): number => (p.talked && now - p.talked.from < T.topicsRestMs ? p.talked.n : 0);
/** All told for now: they would sooner do something. */
export const visitSpent = (state: GameState, id: string, now: number): boolean => talkedNow(visitProgress(state, id), now) >= T.topics;

/** What you could bring up, what the last answer made you think of first. */
export function visitTopics(state: GameState, id: string): VisitTopic[] {
  const w = visitOf(id);
  const p = visitProgress(state, id);
  if (!w) return [];
  const open = w.topics.filter((t) => p.answers[t.id] === undefined && ready(state, id, t) && (!t.after || (p.answers[t.after] !== undefined && (t.by === undefined || p.answers[t.after] === t.by))));
  return [...open.filter((t) => t.after), ...open.filter((t) => !t.after)];
}
/** What is on their mind that you have not heard: news of you, the others, their own days (the game table's store, never twice). */
export function visitTelling(state: GameState, id: string, now: number): TableTalk | undefined {
  const words = tableWords(id);
  if (!words) return undefined;
  const t = nextTableTalk(state, words, intimate(state, id) && isLate(now), [], now);
  return t && !(tableProgress(state, id).told ?? []).includes(t.id) ? t : undefined;
}
const spend = (state: GameState, id: string, now: number): GameState => {
  const p = visitProgress(state, id);
  const n = talkedNow(p, now);
  return put(state, id, { talked: { from: n ? p.talked!.from : now, n: n + 1 } });
};
export function answerTelling(state: GameState, id: string, talkId: string, reply: number, now: number): GameState {
  return spend(answerTalk(heardTalk(state, id, talkId, now), id, talkId, reply), id, now);
}

/** You answered a scene, or a topic: kept, and it may be their first words next time. */
export function answerVisit(state: GameState, id: string, ref: string, reply: number, now: number): GameState {
  const w = visitOf(id);
  const p = visitProgress(state, id);
  if (!w || p.answers[ref] !== undefined) return state;
  const scene = w.scenes.find((s) => s.id === ref);
  const topic = w.topics.find((t) => t.id === ref);
  const later = scene?.answers[reply]?.later ?? topic?.replies[reply]?.later;
  if (!(scene?.answers[reply] ?? topic?.replies[reply])) return state;
  const next = put(state, id, { answers: { ...p.answers, [ref]: reply }, recall: later ?? p.recall, ...(scene ? { sceneAt: now } : {}) });
  return reward(topic ? spend(next, id, now) : next, id, scene ? T.sceneBond : T.topicBond);
}

// ---------- Something small ----------

export interface FavourNow {
  f: VisitFavour;
  answer: number;
  /** `choice`: the main material, picked out by you since they asked (a full store does not answer it). */
  needs: { need: UNeed; have: number; qty: number; choice?: boolean }[];
  ready: boolean;
}
const nodeOf = (key: string) => GATHERING_NODES.find((n) => n.primaryDrop.key === key);
/** The one you go out for: the first of the goods that a spot yields. */
const choiceOf = (f: VisitFavour): UNeed | undefined => f.needs.find((n) => n.kind === "resource" && nodeOf(n.key));
/** So many gathered for each one good enough. */
const perChoice = (n: UNeed): number => Math.max(1, Math.round(gatherQty(n.key, T.pickMin) / (n.qty ?? 1)));
/** You gathered these yourself (skillsEngine performGatherActions): those they are waiting for count. */
export function pickedForFavours(state: GameState, got: Partial<Record<string, number>>): GameState {
  let next = state;
  for (const [id, p] of Object.entries(state.visits ?? {})) {
    const f = p.favour && visitOf(id)?.favours.find((x) => x.id === p.favour!.id);
    const c = f && choiceOf(f);
    const n = c ? got[c.key] : 0;
    if (!c || !n) continue;
    const most = perChoice(c) * (c.qty ?? 1);
    if ((p.favour!.picked ?? 0) < most) next = put(next, id, { favour: { ...p.favour!, picked: Math.min(most, (p.favour!.picked ?? 0) + n) } });
  }
  return next;
}
/** The one in hand. */
export function favourNow(state: GameState, id: string): FavourNow | null {
  const a = visitProgress(state, id).favour;
  const f = a && visitOf(id)?.favours.find((x) => x.id === a.id);
  if (!a || !f) return null;
  const c = choiceOf(f);
  const needs = f.needs.map((need) => {
    const own = Math.floor(ownedCount(state, need.kind, need.key));
    return need === c ? { need, qty: need.qty ?? 1, have: Math.min(own, Math.floor((a.picked ?? 0) / perChoice(need))), choice: true } : { need, qty: need.qty ?? 1, have: own };
  });
  return { f, answer: a.answer, needs, ready: needs.every((n) => n.have >= n.qty) };
}
/** One they have not told you of: one at a time, and a day or so between. */
export function nextFavour(state: GameState, id: string, now: number): VisitFavour | undefined {
  const p = visitProgress(state, id);
  if (p.favour || now - (p.favourAt ?? 0) < T.favourRestMs) return undefined;
  const within = (n: UNeed) => {
    const spot = n.kind === "resource" ? nodeOf(n.key) : undefined;
    return !spot || spot.reqLevel <= skillLevel(state, spot.skill) + T.reachLevels;
  };
  return visitOf(id)?.favours.find((f) => !p.done?.[f.id] && f.needs.every(within));
}
export const takeFavour = (state: GameState, id: string, favourId: string, answer: number): GameState =>
  visitProgress(state, id).favour || !visitOf(id)?.favours.some((f) => f.id === favourId) ? state : put(state, id, { favour: { id: favourId, answer } });
/** You brought it, it is made, and you said what you said. */
export function doneFavour(state: GameState, id: string, said: number, now: number): GameState {
  const x = favourNow(state, id);
  if (!x?.ready) return state;
  let next = state;
  for (const { need, qty } of x.needs) next = removeItems(next, need.kind, need.key, qty);
  const p = visitProgress(state, id);
  next = put(next, id, { favour: undefined, favourAt: now, done: { ...(p.done ?? {}), [x.f.id]: { made: x.answer, said, at: now } }, recall: x.f.thanks[said]?.later ?? p.recall });
  // The dress is what they wear when you next sit down together.
  if (x.f.look) next = { ...next, tables: { ...(next.tables ?? {}), [id]: { ...tableProgress(next, id), wear: x.f.look } } };
  return reward(next, id, T.favourBond, T.favour);
}
export const favourGives = (id: string): number => (maidenRealm(id) ? T.favour : 0);
export const favoursDone = (state: Pick<GameState, "visits">, id: string): VisitFavour[] => (visitOf(id)?.favours ?? []).filter((f) => visitProgress(state, id).done?.[f.id]);
/** Everyone with a favour in hand, those you can answer now first. */
export const favourList = (state: GameState): { id: string; x: FavourNow }[] =>
  Object.keys(state.visits ?? {})
    .flatMap((id) => {
      const x = visitOpen(state, id) ? favourNow(state, id) : null;
      return x ? [{ id, x }] : [];
    })
    .sort((a, b) => Number(b.x.ready) - Number(a.x.ready));

/** They have something for you that you have not seen: what the Abode's suggestion looks for. */
export const visitNew = (state: GameState, id: string, now: number): "favour" | "scene" | "ask" | undefined =>
  !visitOpen(state, id) ? undefined : favourNow(state, id)?.ready ? "favour" : visitScene(state, id, now) ? "scene" : nextFavour(state, id, now) ? "ask" : undefined;

/** How much is left unheard (tests, the checker). */
export const visitLeft = (state: GameState, w: VisitWords): number => w.scenes.length + w.topics.length + w.favours.length - Object.keys(visitProgress(state, w.id).answers).length - favoursDone(state, w.id).length;
