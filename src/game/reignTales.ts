// Tales of the Reign (words in data/reignTales, scene in components/reign): small stories of your own court, two or
// three of your people at a time, in three parts with a rest between them. One is told at a time. Your answers turn the
// next parts, the last one decides how it ends; the Chronicle keeps that ending and the cast speak of it at their
// tables (game/gameTable.ts). They need nothing but their cast, so there is always one while the main story rests, and
// some wait for the time after its ending. GameState.reignTales (optional: saves keep loading).
import { REIGN_TALES, type ReignTale, type TalePage } from "../data/reignTales";
import type { TableTalk } from "../data/tables/types";
import type { GameState } from "../types/game";
import { computeRomanceStage } from "../data/gameData";
import { withBond, type BondDelta } from "./bond";
import { endingFlag } from "./consequences";
import { inYourCourt } from "./gossip";
import { scaleReward } from "./walkRewards";

export interface ReignTaleState {
  /** The one being told: the parts answered so far. */
  now?: { id: string; answers: number[] } | null;
  /** Told to the end, oldest first. */
  done: { id: string; answers: number[]; at: number }[];
  /** When the last part was read. */
  at?: number;
}

export const REIGN_TALE_TUNING = {
  /** From this main-story chapter on (1-12). */
  fromChapter: 3,
  /** Between two parts of a tale, and before the next tale. */
  partRestMs: 8 * 3_600_000,
  taleRestMs: 14 * 3_600_000,
  bond: { affection: 2, trust: 2 } as BondDelta,
  /** More for the one your answer pleased. */
  warmed: { affection: 3 } as BondDelta,
  /** Written small (game/walkRewards.ts), at the end of a tale. */
  stones: 300,
};
const T = REIGN_TALE_TUNING;

const NONE: ReignTaleState = { done: [] };
export const reignTaleState = (state: Pick<GameState, "reignTales">): ReignTaleState => state.reignTales ?? NONE;
export const reignTale = (id: string): ReignTale | undefined => REIGN_TALES.find((t) => t.id === id);

/** Could this be told in your court as it stands? */
export function taleTellable(state: GameState, t: ReignTale): boolean {
  if (t.after === "ending" && !endingFlag(state.storyFlags)) return false;
  if (state.storyChapterIndex + 1 < Math.max(T.fromChapter, t.chapter ?? 0)) return false;
  if (t.flag && !state.storyFlags.includes(t.flag)) return false;
  return t.cast.every((id) => inYourCourt(state, id));
}

/** The tale that begins next: its cast the longest unheard of, in the order written. */
export function nextReignTale(state: GameState): ReignTale | undefined {
  const s = reignTaleState(state);
  const told = new Set(s.done.map((d) => d.id));
  const lastSeen = (id: string) => s.done.map((d) => Boolean(reignTale(d.id)?.cast.includes(id))).lastIndexOf(true);
  const open = REIGN_TALES.filter((t) => !told.has(t.id) && taleTellable(state, t));
  const freshness = (t: ReignTale) => Math.max(...t.cast.map(lastSeen));
  return open.map((t, i) => ({ t, i, f: freshness(t) })).sort((a, b) => a.f - b.f || a.i - b.i)[0]?.t;
}

export interface TaleNow {
  tale: ReignTale;
  /** The part to read, 0-2, and the answers before it. */
  part: number;
  answers: number[];
  /** When it can be read (in the past: now). */
  at: number;
}
/** The tale being told, or the next to begin; null when none can be. */
export function taleNow(state: GameState): TaleNow | null {
  const s = reignTaleState(state);
  const on = s.now ? reignTale(s.now.id) : undefined;
  if (on && s.now) return { tale: on, part: s.now.answers.length, answers: s.now.answers, at: (s.at ?? 0) + T.partRestMs };
  const next = nextReignTale(state);
  return next ? { tale: next, part: 0, answers: [], at: s.done.length ? (s.at ?? 0) + T.taleRestMs : 0 } : null;
}
export const taleReady = (state: GameState, now: number): TaleNow | null => {
  const t = taleNow(state);
  return t && t.at <= now ? t : null;
};

/** A page as your earlier answers left it. */
export const pageText = (p: TalePage, answers: readonly number[]): string => (typeof p === "string" ? p : p.say[answers[p.by] ?? 0]);

/** What the last answer of a tale pays, in stones. */
export const taleStones = (state: GameState): number => scaleReward(state, { stones: T.stones }).stones ?? T.stones;

/** You answered the part's question: the bonds move, and the tale goes on (or ends). */
export function answerTale(state: GameState, id: string, answer: number, now: number): GameState {
  const cur = taleReady(state, now);
  const a = cur?.tale.id === id ? cur.tale.parts[cur.part]?.answers[answer] : undefined;
  if (!cur || !a) return state;
  const s = reignTaleState(state);
  const answers = [...cur.answers, answer];
  const last = answers.length >= cur.tale.parts.length;
  return {
    ...state,
    stones: state.stones + (last ? taleStones(state) : 0),
    companions: state.companions.map((c) => {
      if (!cur.tale.cast.includes(c.id)) return c;
      let next = withBond(c, T.bond);
      if (a.warms === c.id) next = withBond(next, T.warmed);
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    reignTales: { now: last ? null : { id, answers }, done: last ? [...s.done, { id, answers, at: now }] : s.done, at: now },
  };
}

/** How a told tale stands in the Chronicle. */
export function taleEnding(state: Pick<GameState, "reignTales">, id: string): string | undefined {
  const d = reignTaleState(state).done.find((x) => x.id === id);
  return d ? reignTale(id)?.ends[d.answers.at(-1) ?? 0] : undefined;
}

/** What someone has to say, at their table, of the tales they were in (newest first). */
export const taleTalks = (state: Pick<GameState, "reignTales">, companionId: string): TableTalk[] =>
  [...reignTaleState(state).done].reverse().flatMap((d) => reignTale(d.id)?.later.filter((l) => l.who === companionId).map((l) => l.talk) ?? []);

/** Tales still to be told in this save, whoever is yet to come. */
export const talesLeft = (state: Pick<GameState, "reignTales">): number => REIGN_TALES.length - reignTaleState(state).done.length;
