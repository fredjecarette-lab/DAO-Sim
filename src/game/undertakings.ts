// Undertakings (words in data/undertakings, screens in components/undertakings): the one great thing a companion wants
// made and cannot make alone. Chapter by chapter: she tells you (a scene), you bring what it takes and she works beside
// you at a craft (game/workTogether.ts), the two of you make it (a minigame with her at your shoulder), and then something
// happens (a scene). Your answers are kept, shape the thing and turn later pages. As many can be under way at once as you
// have companions; nothing expires. GameState.undertakings (optional: saves keep loading).
import { GATHERING_NODES } from "../data/craftingData";
import type { TableTalk } from "../data/tables/types";
import { UNDERTAKINGS, undertakingOf, type AnswerRef, type UAnswer, type UChapter, type UNeed, type Undertaking, type UPage, type UScene } from "../data/undertakings";
import { computeRomanceStage } from "../data/gameData";
import { levelForXp } from "../data/skills/xp";
import type { GameState, GatheringSkillId, IdleSkillId } from "../types/game";
import { withBond, type BondDelta } from "./bond";
import { maidenRealm, tableOpen } from "./gameTable";
import { inYourCourt } from "./gossip";
import { domainStage } from "../data/domains";
import { withFavour } from "./realmHall";
import { addSkillXp, assignOverseer, ownedCount, removeItems } from "./skillsEngine";
import { craftWorkedMs, overseerCraft, setWorkmate, workmate } from "./workTogether";

export type UPhase = "open" | "work" | "close";
export interface UndertakingProgress {
  /** The chapter in hand; one past the last is the evening, two past it is done. */
  at: number;
  /** To be heard; to be gathered and made; made, and what comes of it still to be read. */
  phase: UPhase;
  answers: Partial<Record<AnswerRef | "eve", number>>;
  /** Time she has worked beside you for this chapter. */
  besideMs?: number;
  /** How well each making went (0-1). */
  made?: number[];
  /** When the last chapter closed. */
  since?: number;
  doneAt?: number;
}

export const UNDERTAKING_TUNING = {
  /** She needs the night: between two chapters, and before the evening. */
  restMs: 5 * 3_600_000,
  eveningRestMs: 8 * 3_600_000,
  /** What a gathering comes to, in minutes at a spot's own pace. */
  effortMin: { 1: 10, 2: 20, 3: 35 } as Record<1 | 2 | 3, number>,
  /** Skill, tools and Mastery make you about this much quicker than the spot's own pace. */
  quicker: 1.35,
  bond: { affection: 3, trust: 3 } as BondDelta,
  eveningBond: { affection: 8, trust: 8 } as BondDelta,
  favour: 20,
  eveningFavour: 80,
  /** A making teaches as much as this many hours at the craft, by how well it went. */
  lesson: { poor: 0.4, fair: 0.6, splendid: 0.9 },
  /** XP for good at the crafts the finished thing lifts. */
  liftMaiden: 0.04,
  lift: 0.02,
};
const T = UNDERTAKING_TUNING;

export const undertakingProgress = (state: Pick<GameState, "undertakings">, id: string): UndertakingProgress | undefined => state.undertakings?.[id];
const chapterCount = (u: Undertaking) => u.chapters.length;
export const undertakingDone = (state: Pick<GameState, "undertakings">, id: string): boolean => Boolean(undertakingProgress(state, id)?.doneAt);

/** Would she tell you of it yet? A maiden once her realm is sworn to you, anyone else once they are fond of you. */
export function undertakingOpen(state: GameState, id: string): boolean {
  if (!undertakingOf(id) || !tableOpen(state, id)) return false;
  if (undertakingProgress(state, id)) return true;
  if (undertakingOf(id)?.with?.some((x) => !inYourCourt(state, x))) return false;
  const realm = maidenRealm(id);
  if (realm) return ["sworn", "pact", "wed"].includes(domainStage(state, realm) ?? "");
  return (state.companions.find((c) => c.id === id)?.affection ?? 0) >= 40;
}

// ---------- What a chapter asks ----------

const nodeOf = (key: string) => GATHERING_NODES.find((n) => n.primaryDrop.key === key);
/** How many: exactly as written, or a gathering of so many minutes at the spot that yields it. */
export function needQty(n: UNeed): number {
  return n.qty ?? gatherQty(n.key, T.effortMin[n.effort ?? 1]);
}
/** What so many minutes at the spot that yields it bring in. */
export function gatherQty(key: string, minutes: number): number {
  const node = nodeOf(key);
  if (!node) return 10;
  const each = node.durationMs / T.quicker / ((node.primaryDrop.min + node.primaryDrop.max) / 2 || 1);
  return Math.max(5, Math.round((minutes * 60_000) / each / 5) * 5);
}
export const needHave = (state: GameState, n: UNeed): number => Math.floor(ownedCount(state, n.kind, n.key));

export type UnderStep =
  /** She has something to tell you (or the evening waits); `at` in the future: not yet. */
  | { kind: "hear"; at: number }
  | { kind: "work"; needs: { need: UNeed; have: number; qty: number }[]; beside: number; besideOf: number; ready: boolean }
  /** Made: what comes of it is still to be read. */
  | { kind: "close" }
  | { kind: "done" };

export interface UnderNow {
  u: Undertaking;
  p: UndertakingProgress;
  /** Undefined in the evening and after it. */
  chapter?: UChapter;
  step: UnderStep;
}
const FRESH: UndertakingProgress = { at: 0, phase: "open", answers: {} };

/** Where it stands. */
export function undertakingNow(state: GameState, id: string): UnderNow | null {
  const u = undertakingOf(id);
  if (!u || !undertakingOpen(state, id)) return null;
  const p = undertakingProgress(state, id) ?? FRESH;
  const chapter = u.chapters[p.at];
  if (p.doneAt) return { u, p, step: { kind: "done" } };
  if (p.phase === "open") {
    const rest = p.at === 0 ? 0 : p.at >= chapterCount(u) ? T.eveningRestMs : T.restMs;
    return { u, p, chapter, step: { kind: "hear", at: (p.since ?? 0) + rest } };
  }
  if (p.phase === "close") return { u, p, chapter, step: { kind: "close" } };
  const needs = chapter.needs.map((need) => ({ need, have: needHave(state, need), qty: needQty(need) }));
  const besideOf = chapter.beside.minutes * 60_000;
  const beside = Math.min(besideOf, p.besideMs ?? 0);
  return { u, p, chapter, step: { kind: "work", needs, beside, besideOf, ready: beside >= besideOf && needs.every((n) => n.have >= n.qty) } };
}
/** Something waits for you there now: a scene to hear, or everything in hand to make it. */
export function undertakingWaits(state: GameState, id: string, now: number): boolean {
  const s = undertakingNow(state, id)?.step;
  return Boolean(s && ((s.kind === "hear" && s.at <= now) || s.kind === "close" || (s.kind === "work" && s.ready)));
}

/** Those under way (what waits for you first), then those still to be told of. */
export function undertakingList(state: GameState, now: number): UnderNow[] {
  const rank = (x: UnderNow) => (x.step.kind === "done" ? 9 : !undertakingProgress(state, x.u.id) ? 4 : undertakingWaits(state, x.u.id, now) ? 0 : x.step.kind === "work" ? 1 : 2);
  return UNDERTAKINGS.flatMap((u) => undertakingNow(state, u.id) ?? [])
    .map((x, i) => ({ x, i, r: rank(x) }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((k) => k.x);
}

// ---------- The scenes ----------

export type SceneRef = AnswerRef | "eve";
/** The scene to read now, and the name its answer is kept under. */
export function sceneNow(x: UnderNow): { ref: SceneRef; scene: UScene; title: string } | null {
  const n = x.p.at;
  if (x.p.doneAt) return null;
  if (!x.chapter) return x.u.evening ? { ref: "eve", scene: x.u.evening, title: x.u.evening.title } : null;
  if (x.p.phase === "open") return { ref: `${n + 1}o` as AnswerRef, scene: x.chapter.open, title: x.chapter.title };
  if (x.p.phase === "close") return { ref: `${n + 1}c` as AnswerRef, scene: x.chapter.close, title: x.chapter.title };
  return null;
}
export const underPage = (page: UPage, answers: UndertakingProgress["answers"]): string => (typeof page === "string" ? page : page.say[answers[page.by] ?? 0]);
/** What they came to call you (or the thing): {nick}, wherever it stands in the undertaking's words. */
export const underWords = (u: Undertaking, answers: UndertakingProgress["answers"], text: string): string => (u.nick ? text.replaceAll("{nick}", u.nick.say[answers[u.nick.by] ?? 0]) : text);
/** Every scene read so far, with your answer, to read again. */
export function scenesRead(u: Undertaking, p: UndertakingProgress): { ref: SceneRef; title: string; scene: UScene; answer: number }[] {
  const all = u.chapters.flatMap((c, i) => [
    { ref: `${i + 1}o` as SceneRef, title: c.title, scene: c.open },
    { ref: `${i + 1}c` as SceneRef, title: c.title, scene: c.close },
  ]);
  if (u.evening) all.push({ ref: "eve", title: u.evening.title, scene: u.evening });
  return all.flatMap((s) => (p.answers[s.ref] === undefined ? [] : [{ ...s, answer: p.answers[s.ref]! }]));
}

const put = (state: GameState, id: string, p: UndertakingProgress): GameState => ({ ...state, undertakings: { ...(state.undertakings ?? {}), [id]: p } });
function reward(state: GameState, id: string, bond: BondDelta, favour: number): GameState {
  const realm = maidenRealm(id);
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
export const sceneFavour = (id: string, ref: SceneRef): number => (!maidenRealm(id) || ref.endsWith("o") ? 0 : ref === "eve" ? T.eveningFavour : T.favour);
export const sceneBond = (ref: SceneRef): BondDelta | null => (ref.endsWith("o") ? null : ref === "eve" ? T.eveningBond : T.bond);

/** You answered the scene in hand: the chapter goes to work, or closes, or the whole is done. */
export function answerUndertaking(state: GameState, id: string, answer: number, now: number): GameState {
  const x = undertakingNow(state, id);
  const s = x && sceneNow(x);
  if (!x || !s || !s.scene.answers[answer] || (x.step.kind === "hear" && x.step.at > now)) return state;
  const answers = { ...x.p.answers, [s.ref]: answer };
  if (s.ref.endsWith("o")) return put(state, id, { ...x.p, answers, phase: "work", besideMs: 0 });
  const bond = sceneBond(s.ref);
  const next = bond ? reward(state, id, bond, sceneFavour(id, s.ref)) : state;
  const at = x.p.at + 1;
  const over = s.ref === "eve" || (at >= chapterCount(x.u) && !x.u.evening);
  return put(next, id, { ...x.p, answers, at, phase: "open", besideMs: 0, since: now, ...(over ? { doneAt: now } : {}) });
}

// ---------- The work ----------

/** She comes to work beside you at the chapter's craft: an overseer's post is given up for it. */
export function askBeside(state: GameState, id: string, skill: IdleSkillId): GameState {
  const o = overseerCraft(state, id);
  const free = o ? assignOverseer(state, o as GatheringSkillId, null) : state;
  return setWorkmate(free, skill, id);
}

/** She worked beside you at the chapter's craft: it counts (away too). */
export function stepUndertakings(state: GameState, elapsedMs: number, now: number): GameState {
  const all = state.undertakings;
  if (!all || elapsedMs <= 0) return state;
  let next = state;
  for (const [id, p] of Object.entries(all)) {
    if (p.phase !== "work" || p.doneAt) continue;
    const b = undertakingOf(id)?.chapters[p.at]?.beside;
    if (!b || (p.besideMs ?? 0) >= b.minutes * 60_000 || workmate(state, b.skill)?.id !== id) continue;
    const ms = craftWorkedMs(state, b.skill, elapsedMs, now);
    if (ms > 0) next = put(next, id, { ...p, besideMs: Math.min(b.minutes * 60_000, (p.besideMs ?? 0) + ms) });
  }
  return next;
}

export type MakeEnd = "splendid" | "fair" | "poor";
export const makeEnd = (quality: number): MakeEnd => (quality >= 0.72 ? "splendid" : quality >= 0.35 ? "fair" : "poor");
/** What the making teaches: hours at the craft, reckoned at the pace of a spot of your level. */
export function makeXp(state: GameState, skill: IdleSkillId, end: MakeEnd): number {
  const lvl = levelForXp(state.skillXp?.[skill] ?? 0);
  const spot = GATHERING_NODES.filter((n) => n.skill === "logging" && n.reqLevel <= lvl).sort((a, b) => b.reqLevel - a.reqLevel)[0];
  return spot ? Math.round((spot.xp / spot.durationMs) * 3_600_000 * T.lesson[end]) : 0;
}
/** Made, side by side: the goods go into it, the craft learns from it, and what comes of it can be read at once. */
export function makeUndertaking(state: GameState, id: string, quality: number, now: number): GameState {
  const x = undertakingNow(state, id);
  if (!x?.chapter || x.step.kind !== "work" || !x.step.ready) return state;
  let next = state;
  for (const { need, qty } of x.step.needs) next = removeItems(next, need.kind, need.key, qty);
  const made = [...(x.p.made ?? [])];
  made[x.p.at] = quality;
  next = addSkillXp(next, x.chapter.beside.skill, makeXp(state, x.chapter.beside.skill, makeEnd(quality)), now);
  return put(next, id, { ...x.p, phase: "close", made });
}

// ---------- What stays ----------

/** XP for good at a craft, from the things you have finished with them. */
export function undertakingXpBonus(state: Pick<GameState, "undertakings">, skill: IdleSkillId): number {
  let sum = 0;
  for (const [id, p] of Object.entries(state.undertakings ?? {})) if (p.doneAt && undertakingOf(id)?.thing.lifts.includes(skill)) sum += maidenRealm(id) ? T.liftMaiden : T.lift;
  return sum;
}
export const thingLift = (id: string): number => (maidenRealm(id) ? T.liftMaiden : T.lift);
/** The finished thing, as your answers made it. */
export const thingLook = (u: Undertaking, p: UndertakingProgress): string => u.thing.look.map((x) => underPage(x, p.answers)).join(" ");
/** The Chronicle's line. */
export function undertakingEnding(state: Pick<GameState, "undertakings">, id: string): string | undefined {
  const u = undertakingOf(id);
  const p = undertakingProgress(state, id);
  if (!u || !p?.doneAt) return undefined;
  const last = p.answers.eve ?? p.answers[`${chapterCount(u)}c` as AnswerRef] ?? 0;
  return u.ends[last];
}
/** What someone has to say, at their table, of the undertakings that are finished (newest first). */
export const undertakingTalks = (state: Pick<GameState, "undertakings">, companionId: string): TableTalk[] =>
  Object.entries(state.undertakings ?? {})
    .filter(([, p]) => p.doneAt)
    .sort((a, b) => (b[1].doneAt ?? 0) - (a[1].doneAt ?? 0))
    .flatMap(([id, p]) => {
      const u = undertakingOf(id);
      if (!u) return [];
      const w = (t: string) => underWords(u, p.answers, t);
      return u.later.filter((l) => l.who === companionId).map(({ talk: t }) => ({ ...t, line: w(t.line), replies: t.replies.map((r) => ({ ...r, back: w(r.back) })) }));
    });
/** What she talks of while you work for the chapter in hand. */
export function undertakingAsides(state: GameState, id: string): TableTalk[] {
  const x = undertakingNow(state, id);
  if (x?.step.kind !== "work") return [];
  const w = (t: string) => underWords(x.u, x.p.answers, t);
  return (x.chapter?.asides ?? []).map((a) => ({ ...a, line: w(a.line), replies: a.replies.map((r) => ({ ...r, say: w(r.say), back: w(r.back) })) }));
}
export type { UAnswer };
