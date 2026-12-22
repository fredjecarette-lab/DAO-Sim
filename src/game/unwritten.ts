// “Unwritten” (data/unwritten): each companion's turn from the part the Heavenly Script wrote for them to your side,
// seen through your Fate Sight as the colour of their fate thread. Four steps after the start, each a short
// full-screen scene: Doubting, Seeing, Choosing, Unwritten. A step opens with what you have already done together
// (her tale's chapters and bond scenes; for a realm sovereign, her realm won and her court oaths), so a save from
// before this starts at the right place, and plays once you open it on her page. A rest between one companion's
// steps keeps each turn its own day. Every thread turned violet (Unwritten) gives a small lasting bonus.
import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { UNWRITTEN, type ThreadColour, type UnwrittenArc } from "../data/unwritten";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { getDomainCourtByCompanion, isRealmAligned } from "../data/domains";
import { appendLog } from "./engine";

export interface UnwrittenProgress {
  /** Steps shared, 0–4. */
  step: number;
  /** When the last one was shared. */
  at?: number;
  /** The reply chosen at each step (for replays). */
  choices?: number[];
}

export const UNWRITTEN_STEPS = ["Doubting", "Seeing", "Choosing", "Unwritten"] as const;

export const UNWRITTEN_TUNING = {
  /** Real hours between one companion's steps. */
  restHours: 6,
  /** Bond gained at each step. */
  affection: 3,
  trust: 3,
  awe: 2,
  /** Each thread turned violet: this much Qi, skill XP and combat power (0.005 = +0.5%). */
  perThread: 0.005,
};

const HOUR = 3_600_000;

export const unwrittenArc = (id: string): UnwrittenArc | undefined => UNWRITTEN[id];
export const unwrittenProgress = (state: Pick<GameState, "unwritten">, id: string): UnwrittenProgress => state.unwritten?.[id] ?? { step: 0 };

/** How many steps what you have done together has opened (0–4), whatever has been shared yet. */
export function unwrittenEarned(state: GameState, c: Companion): number {
  if (!UNWRITTEN[c.id]) return 0;
  const court = c.staysInDomain ? getDomainCourtByCompanion(c.id) : undefined;
  if (court) {
    if (!isRealmAligned(state, court.realmId)) return 0;
    const oaths = state.maidenQuests?.[c.id] ?? 0;
    const total = MAIDEN_QUESTLINES.find((q) => q.companionId === c.id)?.steps.length ?? 3;
    // Doubting once her realm is won; Seeing and Choosing with her first two oaths; Unwritten when she is Sworn.
    return oaths >= total ? 4 : 1 + Math.min(2, oaths);
  }
  if (!c.recruited) return 0;
  const tale = state.companionQuests?.[c.id] ?? 0;
  const scenes = c.completedMilestones?.length ?? 0;
  let n = 0;
  for (let i = 0; i < 4 && tale >= i + 1 && scenes >= unwrittenScenesNeeded(c, i); i++) n = i + 1;
  return n;
}

/** Bond scenes step `i` (0–3) waits for: one per step before it, but a sworn brother's last step waits for his
 *  oath (his fourth scene), since it is where he first calls you “brother”. */
export const unwrittenScenesNeeded = (c: Pick<Companion, "gender">, i: number) => (i === 3 && c.gender === "male" ? 4 : i);

/** Real time until the next step may play (0: now). */
export function unwrittenRestLeft(state: GameState, id: string, now = Date.now()): number {
  const p = unwrittenProgress(state, id);
  if (!p.at) return 0;
  return Math.max(0, p.at + UNWRITTEN_TUNING.restHours * HOUR - now);
}

/** The step waiting to be shared now (0–3), or null. */
export function unwrittenReady(state: GameState, c: Companion, now = Date.now()): number | null {
  const p = unwrittenProgress(state, c.id);
  if (p.step >= 4 || unwrittenEarned(state, c) <= p.step) return null;
  return unwrittenRestLeft(state, c.id, now) > 0 ? null : p.step;
}

/** Companions with a step waiting now, for badges. */
export const unwrittenWaiting = (state: GameState, now = Date.now()) => state.companions.filter((c) => unwrittenReady(state, c, now) !== null);

/** The thread's colour now: the Script's until the last step, then violet. */
export function threadColour(state: Pick<GameState, "unwritten">, id: string): ThreadColour | "violet" | null {
  const arc = UNWRITTEN[id];
  if (!arc) return null;
  return unwrittenProgress(state, id).step >= 4 ? "violet" : arc.start;
}

/** What your Fate Sight shows of their thread now. */
export function threadSight(state: Pick<GameState, "unwritten">, id: string): string | undefined {
  const arc = UNWRITTEN[id];
  if (!arc) return undefined;
  const step = unwrittenProgress(state, id).step;
  return step <= 0 ? arc.sight : arc.steps[step - 1]?.sight;
}

/** Threads turned violet. */
export const threadsUnwritten = (state: Pick<GameState, "unwritten">) => Object.values(state.unwritten ?? {}).filter((p) => p.step >= 4).length;

/** The lasting bonus of every thread turned violet (collectLifeBonuses). */
export function unwrittenEffects(state: Pick<GameState, "unwritten">): BuffEffects | undefined {
  const n = threadsUnwritten(state);
  if (!n) return undefined;
  const b = n * UNWRITTEN_TUNING.perThread;
  return { qiMult: b, skillXp: b, powerMult: b };
}

/** Share the waiting step: the bond grows, and at the last the thread turns violet (an annal and a flag). */
export function shareUnwritten(state: GameState, id: string, choice: number, now = Date.now()): GameState {
  const c = state.companions.find((x) => x.id === id);
  const arc = UNWRITTEN[id];
  if (!c || !arc) return state;
  const step = unwrittenReady(state, c, now);
  if (step === null) return state;
  const p = unwrittenProgress(state, id);
  const T = UNWRITTEN_TUNING;
  const done = step + 1;
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  return {
    ...state,
    unwritten: { ...state.unwritten, [id]: { step: done, at: now, choices: [...(p.choices ?? []), choice] } },
    companions: state.companions.map((x) =>
      x.id === id ? { ...x, affection: clamp(x.affection + T.affection), trust: clamp(x.trust + T.trust), awe: clamp(x.awe + T.awe) } : x
    ),
    storyFlags: done >= 4 && !state.storyFlags.includes(`unwritten_${id}`) ? [...state.storyFlags, `unwritten_${id}`] : state.storyFlags,
    log: appendLog(state.log, state.day, done >= 4 ? `${c.name}'s fate thread turned violet: unwritten.` : `${c.name}: ${arc.steps[step].title}.`),
  };
}
