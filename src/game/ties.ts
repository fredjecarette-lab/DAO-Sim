// Between them (words in data/ties, screens in components/ties): small stories you carry from one of your people to the
// next. One asks, somebody else has to do with it, and until you have been to them the first one waits: that is what
// calls you to someone, where before it was a list of everybody (owner, 31 Dec 2026: “another character is waiting on
// someone else, like they nudge you to talk to someone so their stuff progresses”). Two at once at most, nothing expires.
// What comes of one stands in the sect afterwards (game/standing.ts). GameState.ties (optional: saves keep loading).
import { TIES, tieOf, type Tie, type TiePage, type TieStep } from "../data/ties";
import type { TableTalk } from "../data/tables/types";
import { computeRomanceStage } from "../data/gameData";
import type { GameState } from "../types/game";
import { withBond, type BondDelta } from "./bond";
import { inYourCourt } from "./gossip";
import { seasonNow } from "./seasons";
import { scaleReward } from "./walkRewards";

export interface TieRun {
  id: string;
  /** Your answers, step by step. */
  answers: number[];
  /** When the last one was given. */
  at: number;
}
export interface TiesState {
  /** Under way: at least one step taken. */
  on: TieRun[];
  /** Brought home, oldest first. */
  done: TieRun[];
  /** When the last one began. */
  began?: number;
}

export const TIE_TUNING = {
  /** From this main-story chapter on (1-12). */
  fromChapter: 2,
  /** Under way at once. */
  hands: 2,
  /** Before the next one comes up, once one is under way or was brought home. */
  gapMs: 6 * 3_600_000,
  bond: { affection: 2, trust: 2 } as BondDelta,
  /** At the end, everybody who had a part. */
  home: { affection: 2, trust: 2 } as BondDelta,
  /** Written small (game/walkRewards.ts), at the end. */
  stones: 250,
};
const T = TIE_TUNING;

const NONE: TiesState = { on: [], done: [] };
export const tiesState = (state: Pick<GameState, "ties">): TiesState => state.ties ?? NONE;

/** Could it begin, with the people and the things you have? */
export function tieOpen(state: GameState, t: Tie, now: number): boolean {
  if (t.season && t.season !== seasonNow(now).season) return false;
  if (state.storyChapterIndex + 1 < T.fromChapter || !t.cast.every((id) => inYourCourt(state, id))) return false;
  if (t.from?.made && !state.undertakings?.[t.from.made]?.doneAt) return false;
  const f = t.from?.favour;
  return !f || Boolean(state.visits?.[f.split("_vf_")[0]]?.done?.[f]);
}

/** Somebody has something to ask you: the next to begin, or none while your hands are full or the last one is fresh. */
export function tieOffer(state: GameState, now: number): Tie | undefined {
  const s = tiesState(state);
  if (s.on.length >= T.hands || (s.began && now - s.began < T.gapMs)) return undefined;
  const past = new Set([...s.on, ...s.done].map((r) => r.id));
  const busy = new Set(s.on.flatMap((r) => tieOf(r.id)?.cast ?? []));
  const lastSeen = (id: string) => s.done.map((r) => Boolean(tieOf(r.id)?.cast.includes(id))).lastIndexOf(true);
  return TIES.filter((t) => !past.has(t.id) && !t.cast.some((c) => busy.has(c)) && tieOpen(state, t, now))
    // What grows out of something you made comes first; then whoever has been longest out of a story.
    .map((t, i) => ({ t, i, f: t.from ? -2 : Math.max(...t.cast.map(lastSeen)) }))
    .sort((a, b) => a.f - b.f || a.i - b.i)[0]?.t;
}

export interface TieNow {
  tie: Tie;
  at: number;
  step: TieStep;
  answers: number[];
  /** Whoever waits for you to have been there; none at the first step. */
  waits?: string;
  /** When it can be read (in the past: now). */
  from: number;
}
const nowOf = (t: Tie, r?: TieRun): TieNow => {
  const at = r?.answers.length ?? 0;
  const step = t.steps[at];
  return { tie: t, at, step, answers: r?.answers ?? [], waits: at ? t.steps[at - 1].who : undefined, from: r && step.rest ? r.at + step.rest * 3_600_000 : 0 };
};
/** Those under way, what you can do now first, and then the one that would begin. */
export function tieList(state: GameState, now: number): TieNow[] {
  const on = tiesState(state).on.flatMap((r) => {
    const t = tieOf(r.id);
    return t && t.steps[r.answers.length] ? [nowOf(t, r)] : [];
  });
  const offer = tieOffer(state, now);
  return [...on.sort((a, b) => Math.max(now, a.from) - Math.max(now, b.from)), ...(offer ? [nowOf(offer)] : [])];
}
export const tieReady = (state: GameState, now: number): TieNow[] => tieList(state, now).filter((x) => x.from <= now);
export const tieNow = (state: GameState, id: string, now: number): TieNow | undefined => tieList(state, now).find((x) => x.tie.id === id);
/** Whoever waits on this person, by way of you. */
export const tieWaitingOn = (state: GameState, who: string, now: number): TieNow | undefined => tieReady(state, now).find((x) => x.step.who === who);

export const tiePage = (p: TiePage, answers: readonly number[]): string => (typeof p === "string" ? p : p.say[answers[p.by] ?? 0]);
export const tieStones = (state: GameState): number => scaleReward(state, { stones: T.stones }).stones ?? T.stones;

/** You answered: the next one waits, or it is brought home. */
export function answerTie(state: GameState, id: string, answer: number, now: number): GameState {
  const x = tieNow(state, id, now);
  if (!x || x.from > now || !x.step.answers[answer]) return state;
  const s = tiesState(state);
  const run: TieRun = { id, answers: [...x.answers, answer], at: now };
  const last = run.answers.length >= x.tie.steps.length;
  const rest = s.on.filter((r) => r.id !== id);
  return {
    ...state,
    stones: state.stones + (last ? tieStones(state) : 0),
    companions: state.companions.map((c) => {
      let next = c.id === x.step.who ? withBond(c, T.bond) : c;
      if (last && x.tie.cast.includes(c.id)) next = withBond(next, T.home);
      return next === c ? c : { ...next, romanceStage: computeRomanceStage(next) };
    }),
    ties: { ...s, on: last ? rest : [...rest, run], done: last ? [...s.done, run] : s.done, began: x.at === 0 ? now : s.began },
  };
}

export const tieRun = (state: Pick<GameState, "ties">, id: string): TieRun | undefined => tiesState(state).done.find((r) => r.id === id);
export function tieEnding(state: Pick<GameState, "ties">, id: string): string | undefined {
  const r = tieRun(state, id);
  return r ? tieOf(id)?.ends[r.answers.at(-1) ?? 0] : undefined;
}
/** What someone has to say of those they had a part in (newest first). */
export const tieTalks = (state: Pick<GameState, "ties">, companionId: string): TableTalk[] =>
  [...tiesState(state).done].reverse().flatMap((r) => tieOf(r.id)?.later.filter((l) => l.who === companionId).map((l) => l.talk) ?? []);
export const tiesLeft = (state: Pick<GameState, "ties">): number => TIES.length - tiesState(state).done.length;
