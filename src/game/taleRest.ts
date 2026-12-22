// A rest between the chapters of a companion's tale (owner, Dec 2026: “I could blast through all 4 because I
// already have the items”). Finishing a chapter stamps the time (GameState.taleFinishedAt); the next chapter
// opens once the rest has passed, real time, offline included. Gathering is never held back: only starting the
// chapter waits, so items already in the bag make it ready the moment the rest ends. An older save with no
// stamp counts as rested.

import type { Companion, GameState } from "../types/game";

export const TALE_REST = {
  /** Hours of rest after Tale I, II, III, IV (the rest before II, III, IV, V); later chapters sit longer. */
  hoursAfter: [8, 10, 12, 14],
};

const HOUR = 3_600_000;

/** How long the rest after a given chapter (1-based, the one just finished) lasts. */
export function taleRestMs(finished: number): number {
  const h = TALE_REST.hoursAfter;
  return (h[Math.min(Math.max(finished, 1), h.length) - 1] ?? h[h.length - 1]) * HOUR;
}

/** Milliseconds until her next tale chapter can start (0 = rested, or none finished yet). */
export function taleRestLeft(state: Pick<GameState, "companionQuests" | "taleFinishedAt">, id: string, now = Date.now()): number {
  const finished = state.companionQuests?.[id] ?? 0;
  const at = state.taleFinishedAt?.[id];
  if (finished <= 0 || !at) return 0;
  return Math.max(0, at + taleRestMs(finished) - now);
}

/** The wait as a compact clause: “in 5h”, “within the hour”. */
export function taleRestText(ms: number): string {
  const h = Math.ceil(ms / HOUR);
  return h <= 1 ? "within the hour" : `in ${h}h`;
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII"];
/** “Tale III · in 5h” for the chapter that is resting. */
export function taleRestLabel(state: Pick<GameState, "companionQuests" | "taleFinishedAt">, id: string, now = Date.now()): string | null {
  const ms = taleRestLeft(state, id, now);
  if (!ms) return null;
  const next = (state.companionQuests?.[id] ?? 0) + 1;
  return `Tale ${ROMAN[next] ?? next} · ${taleRestText(ms)}`;
}

const LINES = [
  "{they} needs a little time with what you shared.",
  "{they} is still turning the last chapter over.",
  "Give {them} a night with it.",
  "{they} has gone quiet, thinking it through.",
  "{they} walked the long stair twice tonight, thinking.",
  "{they} is writing it down somewhere you won’t find it.",
  "{they} is not avoiding you. Not exactly.",
  "Let it settle in {them}, like leaves in a cup.",
];

/** One short line of flavour for the wait (the same for a chapter, so it doesn't flicker). */
export function taleRestLine(c: Pick<Companion, "id" | "gender">, finished: number): string {
  const male = c.gender === "male";
  let h = finished;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const line = LINES[h % LINES.length];
  return line
    .replace("{they}", male ? "He" : "She")
    .replace("{them}", male ? "him" : "her");
}
