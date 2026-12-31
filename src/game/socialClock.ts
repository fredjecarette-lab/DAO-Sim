// The social clock: how fast companion content arrives, in REAL time (not sect days, which Seek
// Fate and breakthroughs can fast-forward). Written scenes then last weeks instead of an evening.

import type { GameState } from "../types/game";
import { talkEveryMs } from "./pavilion";

export const SOCIAL_PACING = {
  /** A new conversation with each companion at most this often: two check-ins a day even when the times
   *  drift (a morning and an evening session never miss one). The Inner Pavilion shortens it from Lv.5
   *  (game/pavilion.ts talkEveryMs, which the checks below read). */
  conversationEveryMs: 10 * 3600 * 1000,
  /** Court whispers that appear on their own each real day. */
  autoWhispersPerDay: 2,
  /** …and how many more the player can find by tapping Observe. */
  observedWhispersPerDay: 3,
  /** Messages companions send you each real day, at least this far apart. */
  messagesPerDay: 3,
  minMessageGapMs: 150 * 60 * 1000,
  /** At most this many court whispers waiting at once (never two with the same companion). */
  maxWaitingWhispers: 3,
  /** One story event waiting at a time: the next one only comes after you've resolved it. */
  maxWaitingRumors: 1,
  /** Story events that arrive on their own each real day (those you seek yourself: shadowNet.soughtPerDay). */
  rumorsPerDay: 1,
};

/** Local calendar day, e.g. "2026-11-20". */
export function dateKey(t = Date.now()): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export interface SocialDay {
  date: string;
  whispers: number;
  observed: number;
  messages: number;
  rumors?: number;
  /** Rumours you sought yourself today (the Shadow Hall sets how many: game/shadowNet.ts). */
  sought?: number;
  lastMessageAt?: number;
}

/** Today's counters (fresh at local midnight). */
export function socialToday(state: GameState, now = Date.now()): SocialDay {
  const s = state.socialDay;
  const today = dateKey(now);
  return s && s.date === today ? s : { date: today, whispers: 0, observed: 0, messages: 0, lastMessageAt: s?.lastMessageAt };
}

export function canAutoWhisper(state: GameState, now = Date.now()) {
  return socialToday(state, now).whispers < SOCIAL_PACING.autoWhispersPerDay;
}
export function canObserve(state: GameState, now = Date.now()) {
  return socialToday(state, now).observed < SOCIAL_PACING.observedWhispersPerDay;
}
export function canRumor(state: GameState, now = Date.now()) {
  return (socialToday(state, now).rumors ?? 0) < SOCIAL_PACING.rumorsPerDay;
}
export function canMessage(state: GameState, now = Date.now()) {
  const t = socialToday(state, now);
  return t.messages < SOCIAL_PACING.messagesPerDay && (!t.lastMessageAt || now - t.lastMessageAt >= SOCIAL_PACING.minMessageGapMs);
}

export function countSocial(state: GameState, kind: "whisper" | "observed" | "message" | "rumor" | "sought", now = Date.now()): GameState {
  const t = socialToday(state, now);
  const next: SocialDay =
    kind === "whisper"
      ? { ...t, whispers: t.whispers + 1 }
      : kind === "observed"
      ? { ...t, observed: t.observed + 1 }
      : kind === "rumor"
      ? { ...t, rumors: (t.rumors ?? 0) + 1 }
      : kind === "sought"
      ? { ...t, sought: (t.sought ?? 0) + 1 }
      : { ...t, messages: t.messages + 1, lastMessageAt: now };
  return { ...state, socialDay: next };
}

/**
 * What they saved up: a talk not had is not a talk lost. Their clock stands where the last talk left it, and moves on
 * one day's worth with each: whoever you have not been to for three days has up to three talks for you, one after the
 * other (owner, 31 Dec 2026: “I feel like I have to talk to each every day in fear of missing out”).
 */
export const TALK_BANK = { dayMs: 20 * 3600 * 1000, keep: 2 };
export const talkClock = (state: Pick<GameState, "companionStoryProgress">, companionId: string): number => {
  const p = state.companionStoryProgress?.[companionId];
  return p?.restFrom ?? p?.lastCompletedAt ?? 0;
};
/** Their clock after a talk that ends now. */
export function talkClockAfter(state: Pick<GameState, "companionStoryProgress">, companionId: string, now: number): number {
  const was = talkClock(state, companionId);
  return was ? Math.min(now, Math.max(was + TALK_BANK.dayMs, now - TALK_BANK.keep * TALK_BANK.dayMs)) : now;
}
/** A talk has only just ended and its last words are still on the page. */
export const talkJustEnded = (state: Pick<GameState, "companionStoryProgress">, companionId: string, now = Date.now()): boolean => {
  const p = state.companionStoryProgress?.[companionId];
  return Boolean(p?.lastCompletedAt && !p.inEpisode && now - p.lastCompletedAt < 30 * 60_000);
};

/** Has the player already had this companion's conversation for now? (real time) */
export function talkedRecently(state: GameState, companionId: string, now = Date.now()): boolean {
  const at = talkClock(state, companionId);
  return Boolean(at && now - at < talkEveryMs(state));
}

/** When their next conversation is ready, in plain words ("in about 5 hours"). */
export function nextTalkIn(state: GameState, companionId: string, now = Date.now()): string {
  const at = talkClock(state, companionId);
  const left = at + talkEveryMs(state) - now;
  if (left <= 0) return "now";
  const h = Math.ceil(left / 3600_000);
  return h <= 1 ? "within the hour" : `in about ${h} hours`;
}

/**
 * The real rest a talk asks after the previous one (its authored `restHours`), paced for one session a day:
 * "a day" is 20 hours (so playing at the same time tomorrow, a little earlier, still finds it), and no rest is
 * longer than 36 hours (a 72-hour wait read as the story stalling). The rest only starts when you finish a talk,
 * so leaving her alone pauses her story; what you did not come for is kept, two days of it (`TALK_BANK`).
 */
export function talkRestMs(restHours: number): number {
  const h = restHours <= 24 ? Math.min(restHours, 20) : Math.min(36, restHours * 0.6);
  return h * 3600 * 1000;
}
