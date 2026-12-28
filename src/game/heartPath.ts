// Guiding a companion's heart (data/heart.ts): choose Light or Shadow once and the day's session happens by itself,
// away too. It was two buttons a day for every companion (Train, Truths), and a court of seventeen was never guided:
// a real save had four sessions in two weeks (Dec 2026). A session still gives a level, Awe, and Trust (Light) or
// Affection (Shadow).

import type { Companion, GameState } from "../types/game";
import { computeRomanceStage } from "../data/gameData";
import type { HeartSide } from "../data/heart";
import { dateKey } from "./socialClock";

export const HEART_PATH = {
  /** What a day moves the heart by. */
  perDay: { light: -5, shadow: 7 } as Record<HeartSide, number>,
  /** Your own lean from the day's first session (one a day, however many you guide). */
  yours: { light: 4, shadow: 5 } as Record<HeartSide, number>,
  /** Days of guidance made up after time away, at most. */
  maxDays: 7,
  maxLevel: 99,
} as const;

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));

/** Whole calendar days from one dateKey to another. */
function daysBetween(from: string, to: string): number {
  const at = (k: string) => {
    const [y, m, d] = k.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((at(to) - at(from)) / 86_400_000);
}

/** Can this companion be guided? At the sect, or ruling a realm that stands with you, once you are far enough. */
export function canGuide(state: Pick<GameState, "realmIndex" | "realmStatus">, c: Companion): boolean {
  const realm = state.realmStatus?.[c.homeRealmId];
  const near = c.recruited || (Boolean(c.staysInDomain) && (realm === "allied" || realm === "dominated"));
  return near && (state.realmIndex >= 2 || c.awe >= 40);
}

export function guided(c: Companion, side: HeartSide, days: number): Companion {
  const next: Companion = {
    ...c,
    level: Math.max(c.level, Math.min(HEART_PATH.maxLevel, c.level + days)),
    awe: clamp(c.awe + 2 * days),
    corruption: clamp(c.corruption + HEART_PATH.perDay[side] * days, -100, 100),
    ...(side === "light" ? { trust: clamp(c.trust + 2 * days) } : { affection: clamp(c.affection + 2 * days) }),
  };
  next.romanceStage = computeRomanceStage(next);
  return next;
}

/** The sessions due: everyone on a path not yet guided today. */
export function stepHeartPaths(state: GameState, now = Date.now()): GameState {
  const paths = state.heartPath;
  if (!paths) return state;
  const today = dateKey(now);
  const due = new Map<string, number>();
  for (const c of state.companions) {
    if (!paths[c.id] || !canGuide(state, c)) continue;
    const last = state.trainedOn?.[c.id];
    const days = last ? daysBetween(last, today) : 1;
    if (days >= 1) due.set(c.id, Math.min(HEART_PATH.maxDays, days));
  }
  if (due.size === 0) return state;
  const already = Object.values(state.trainedOn ?? {}).includes(today);
  const companions = state.companions.map((c) => (due.has(c.id) ? guided(c, paths[c.id]!, due.get(c.id)!) : c));
  const sides = new Set([...due.keys()].map((id) => paths[id]!));
  const names = state.companions.filter((c) => due.has(c.id)).map((c) => c.name);
  const who = names.length > 3 ? `${names.slice(0, 2).join(", ")} and ${names.length - 2} more` : names.join(", ");
  return {
    ...state,
    companions,
    righteous: state.righteous + (!already && sides.has("light") ? HEART_PATH.yours.light : 0),
    demon: state.demon + (!already && sides.has("shadow") ? HEART_PATH.yours.shadow : 0),
    trainedOn: { ...(state.trainedOn ?? {}), ...Object.fromEntries([...due.keys()].map((id) => [id, today])) },
    log: [`Day ${state.day}: Guided ${who}.`, ...state.log].slice(0, 30),
  };
}

/** Set (or lift, with null) the path a companion is guided on; the first session is today's, if it is still free. */
export function setHeartPath(state: GameState, companionId: string, side: HeartSide | null, now = Date.now()): GameState {
  const c = state.companions.find((x) => x.id === companionId);
  if (!c || !canGuide(state, c)) return state;
  const { [companionId]: was, ...rest } = state.heartPath ?? {};
  if ((was ?? null) === side) return state;
  if (!side) return { ...state, heartPath: rest };
  // Someone unguided for a while starts with today, not the days before the path was chosen.
  const { [companionId]: last, ...others } = state.trainedOn ?? {};
  const trainedOn = was || last === dateKey(now) ? state.trainedOn : others;
  return stepHeartPaths({ ...state, heartPath: { ...rest, [companionId]: side }, trainedOn }, now);
}
