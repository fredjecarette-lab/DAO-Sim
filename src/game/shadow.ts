// Under your shadow (owner, Dec 2026: "showing others how powerful you are while protecting them"): now and then
// someone under your protection is threatened somewhere in the world: one of your companions on a road, a village,
// your disciples, a caravan under your seal. Word reaches you with the foe's real level; your real combat level
// settles it. Far stronger, and the foe flees at your name; close, and it is a real chance; weaker, and you are
// beaten back (they still saw you come). Or you let it be, and it happens without you.
// Won and fled threats go into the Chronicle (game/reign.ts, `shadow:<at>`) and the world's two tellings
// (game/rumours.ts). Words in data/shadow. Shown by components/shadow/ShadowCard.tsx.
import type { GameState } from "../types/game";
import { SHADOW_BY_ID, SHADOW_KINDS, type ShadowKind } from "../data/shadow";
import { ZONES } from "../data/martial/zones";
import { monsterLevel } from "../data/martial/tuning";
import { combatLevel, zoneUnlocked } from "./martialEngine";
import { featureOpen } from "./storyUnlocks";
import { appendLog } from "./engine";

export type ShadowOutcome = "won" | "fled" | "lost" | "left";

export interface ShadowThreat {
  kind: string;
  zi: number;
  /** The companion in danger (companion kinds). */
  ward?: string;
  foe: string;
  foeLevel: number;
  at: number;
  /** Unanswered by then, it happens without you. */
  until: number;
}

export interface ShadowRecord {
  kind: string;
  zi: number;
  ward?: string;
  foe: string;
  foeLevel: number;
  /** Your combat level when you went. */
  level?: number;
  outcome: ShadowOutcome;
  /** The telling of the fight (won: which of the two). */
  tale?: number;
  at: number;
  stones?: number;
}

export interface ShadowState {
  threat?: ShadowThreat | null;
  /** When the next may come. */
  next?: number;
  /** The last ones, newest last. */
  records?: ShadowRecord[];
  /** The answered threat whose outcome card is still open (its `at`). */
  showing?: number;
}

export const SHADOW_TUNING = {
  /** Combat level before the first. */
  minLevel: 5,
  /** Between two (hours), the gap picked between these. */
  gapHours: [4, 7] as const,
  /** It waits this long for you (hours). */
  waitHours: 10,
  /** At this many levels above the foe it flees at your name. */
  fleeGap: 10,
  /** Win chance: 55% when even, +7% a level, 5%..99%. */
  evenChance: 0.55,
  perLevel: 0.07,
  /** Stones per foe level when you win; renown 3 + level/15; dread +1 (the sects' telling). */
  stonesPerLevel: 150,
  /** A companion you saved: affection and trust. */
  wardBond: 3,
  /** A companion you left: affection lost. */
  leftBond: 2,
  /** Records kept (the Chronicle and the tellings read the won ones back). */
  kept: 200,
};

const hash = (s: string) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 2166136261);
const rand = (seed: string) => (hash(seed) % 10_000) / 10_000;

export const getShadow = (state: GameState): ShadowState => state.shadow ?? {};
export const shadowKind = (id: string): ShadowKind | undefined => SHADOW_BY_ID.get(id);

/** Your chance against a foe of this level, and whether it would flee at your name. */
export function shadowOdds(state: GameState, foeLevel: number): { level: number; gap: number; chance: number; flees: boolean } {
  const level = combatLevel(state);
  const gap = level - foeLevel;
  const chance = Math.max(0.05, Math.min(0.99, SHADOW_TUNING.evenChance + gap * SHADOW_TUNING.perLevel));
  return { level, gap, chance, flees: gap >= SHADOW_TUNING.fleeGap };
}

/** How the odds read at a glance. */
export function oddsWord(chance: number, flees: boolean): string {
  if (flees) return "They will flee";
  if (chance >= 0.9) return "Certain";
  if (chance >= 0.7) return "Likely";
  if (chance >= 0.45) return "Even";
  if (chance >= 0.2) return "Dire";
  return "Hopeless";
}

/** A new threat, if one comes now. */
export function nextThreat(state: GameState, now = Date.now()): ShadowThreat | null {
  const sh = getShadow(state);
  if (sh.threat || (sh.next && now < sh.next)) return null;
  if (!SHADOW_KINDS.length || !featureOpen(state, "hunt") || combatLevel(state) < SHADOW_TUNING.minLevel) return null;
  const open = ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(state, zi));
  if (!open.length) return null;
  const seed = `${now}:${(sh.records ?? []).length}`;
  // Mostly the farthest grounds you reach, sometimes an older one.
  const top = open.slice(-3);
  const zi = rand(seed + "z") < 0.75 ? top[Math.floor(rand(seed + "t") * top.length)] : open[Math.floor(rand(seed + "o") * open.length)];
  const people = state.companions.filter((c) => c.recruited && !c.strained);
  const recent = new Set((sh.records ?? []).slice(-4).map((r) => r.kind));
  const kinds = SHADOW_KINDS.filter((k) => (k.ward === "people" || people.length) && !recent.has(k.id));
  const pool = kinds.length ? kinds : SHADOW_KINDS.filter((k) => k.ward === "people" || people.length);
  if (!pool.length) return null;
  const kind = pool[Math.floor(rand(seed + "k") * pool.length)];
  const ward = kind.ward === "companion" ? people[Math.floor(rand(seed + "w") * people.length)]?.id : undefined;
  const foe = kind.foes[Math.floor(rand(seed + "f") * kind.foes.length)];
  const foeLevel = Math.max(1, Math.min(99, monsterLevel(zi, 9) + Math.floor(rand(seed + "l") * 8) - 3));
  return { kind: kind.id, zi, ward, foe, foeLevel, at: now, until: now + SHADOW_TUNING.waitHours * 3_600_000 };
}

export function arriveThreat(state: GameState, t: ShadowThreat): GameState {
  const [lo, hi] = SHADOW_TUNING.gapHours;
  const gap = (lo + rand(`${t.at}gap`) * (hi - lo)) * 3_600_000;
  return { ...state, shadow: { ...getShadow(state), threat: t, next: t.at + gap } };
}

function record(state: GameState, r: ShadowRecord): GameState {
  const sh = getShadow(state);
  return { ...state, shadow: { ...sh, threat: null, records: [...(sh.records ?? []), r].slice(-SHADOW_TUNING.kept), showing: r.at } };
}

const bond = (state: GameState, id: string | undefined, aff: number, trust: number): GameState =>
  id
    ? {
        ...state,
        companions: state.companions.map((c) =>
          c.id === id ? { ...c, affection: Math.max(0, Math.min(100, c.affection + aff)), trust: Math.max(0, Math.min(100, c.trust + trust)) } : c
        ),
      }
    : state;

/** You go yourself: your strength settles it (the roll is fixed by the threat, so it cannot be tried again). */
export function answerThreat(state: GameState): GameState {
  const t = getShadow(state).threat;
  if (!t) return state;
  const { level, chance, flees } = shadowOdds(state, t.foeLevel);
  const win = flees || rand(`${t.at}:${t.kind}:roll`) < chance;
  const outcome: ShadowOutcome = flees ? "fled" : win ? "won" : "lost";
  const place = ZONES[t.zi]?.name ?? "";
  const stones = win ? t.foeLevel * SHADOW_TUNING.stonesPerLevel : 0;
  let next = record(state, { kind: t.kind, zi: t.zi, ward: t.ward, foe: t.foe, foeLevel: t.foeLevel, level, outcome, tale: Math.floor(rand(`${t.at}tale`) * 2), at: t.at, stones });
  if (win) {
    const renown = 3 + Math.floor(t.foeLevel / 15);
    next = bond(next, t.ward, SHADOW_TUNING.wardBond, SHADOW_TUNING.wardBond);
    next = {
      ...next,
      stones: next.stones + stones,
      fame: { ...next.fame, renown: (next.fame?.renown ?? 0) + renown, dread: (next.fame?.dread ?? 0) + 1 },
      log: appendLog(next.log, next.day, flees ? `${t.foe} fled ${place} at your name.` : `You drove ${t.foe} out of ${place}.`),
    };
  } else {
    next = bond(next, t.ward, 0, 1);
    next = { ...next, log: appendLog(next.log, next.day, `${t.foe} beat you back in ${place}.`) };
  }
  return next;
}

/** You let it be. */
export function leaveThreat(state: GameState): GameState {
  const t = getShadow(state).threat;
  if (!t) return state;
  const next = record(state, { kind: t.kind, zi: t.zi, ward: t.ward, foe: t.foe, foeLevel: t.foeLevel, outcome: "left", at: t.at });
  return bond(next, t.ward, -SHADOW_TUNING.leftBond, 0);
}

/** Unanswered too long: it happened without you (quietly, no card). */
export function expireThreat(state: GameState, now = Date.now()): GameState {
  const t = getShadow(state).threat;
  if (!t || now < t.until) return state;
  const next = leaveThreat(state);
  return { ...next, shadow: { ...next.shadow, showing: undefined } };
}

/** The outcome card was closed. */
export const closeShadowOutcome = (state: GameState): GameState => ({ ...state, shadow: { ...getShadow(state), showing: undefined } });

/** Fill a line of a threat or its record. */
export function shadowText(state: GameState, line: string, r: { zi: number; ward?: string; foe: string }): string {
  const who = r.ward ? state.companions.find((c) => c.id === r.ward)?.name ?? "" : "";
  return line.replace(/\{region\}/g, ZONES[r.zi]?.name ?? "").replace(/\{foe\}/g, r.foe).replace(/\{who\}/g, who);
}

/** Threats you went to and won (the Chronicle and the tellings). */
export const shadowDeeds = (state: GameState): ShadowRecord[] => (getShadow(state).records ?? []).filter((r) => r.outcome === "won" || r.outcome === "fled");
