// The books' spine (owner, Dec 2026: “ties together in the books in a chronological way that reads as a full novel”):
// each chapter whose time is known carries a dateline in the world's own calendar (the season of that week, its day,
// and the year counted from the save's first recorded moment), and between two such chapters, when the season turned
// or days went by, one sentence in the book's voice carries the reader across (data/companionBooks/bridges.ts).
// Also where the books decide how a picture sits on the page (`pictureLook`): printed with the book, or pasted in.

import { BOOK_BRIDGES, type BridgeBand } from "../data/companionBooks/bridges";
import type { GameState } from "../types/game";
import { SEASON_INFO, seasonNow, type Season } from "./seasons";

// ------------------------------------------------------------------------------------------------ pictures

/** Where a picture in a book comes from. */
export type PictureSource =
  /** Painted for the book alone (data/bookArt). */
  | "book"
  | "bond"
  | "tale"
  | "court"
  | "wedding"
  | "dream"
  | "night"
  | "arc"
  | "concord"
  /** The Chronicle's chapter paintings and plates. */
  | "chronicle"
  | "talk"
  | "walk"
  | "look"
  | "boudoir"
  | "season"
  | "gathering";

/**
 * How a picture sits in a book: “printed” with it (the book's own plates and the story's great paintings: full width,
 * a double rule, a numbered plate) or “pasted” in like a keepsake (a photo print, tilted a little, captioned in her
 * hand). The one place this is decided.
 */
export function pictureLook(source: PictureSource): "printed" | "pasted" {
  switch (source) {
    case "talk":
    case "walk":
    case "look":
    case "boudoir":
    case "season":
    case "gathering":
      return "pasted";
    default:
      return "printed";
  }
}

const ROMAN: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
/** A plate's number as a book prints it. */
export function romanNumeral(n: number): string {
  let out = "";
  let x = Math.max(1, Math.floor(n));
  for (const [v, s] of ROMAN) while (x >= v) (out += s), (x -= v);
  return out;
}

// ------------------------------------------------------------------------------------------------ the calendar

/** The save's first recorded moment: the start of its calendar (year one). */
export function bookEpoch(state: Pick<GameState, "storyLog" | "reign" | "bookLog" | "bookJournal" | "bookNotes">): number | undefined {
  let min = Infinity;
  const see = (t: number | undefined) => {
    if (typeof t === "number" && t > 0 && t < min) min = t;
  };
  for (const e of state.storyLog ?? []) see(e.at);
  for (const e of state.reign?.events ?? []) see(e.at);
  for (const by of Object.values(state.bookLog ?? {})) for (const t of Object.values(by)) see(t);
  for (const xs of Object.values(state.bookJournal ?? {})) for (const e of xs) see(e.at);
  for (const xs of Object.values(state.bookNotes ?? {})) for (const n of xs) see(n.at);
  return min === Infinity ? undefined : min;
}

const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth"];
const ordinal = (n: number) => ORDINALS[n - 1] ?? `${n}th`;

interface Day {
  season: Season;
  week: number;
  /** Local days since the first winter. */
  day: number;
  /** Day of the season, 1–7. */
  dayOf: number;
  hour: number;
}
const dayOf = (at: number): Day => {
  const s = seasonNow(at);
  return { season: s.season, week: s.week, day: s.week * 7 + s.day - 1, dayOf: s.day, hour: new Date(at).getHours() };
};

const partOfDay = (h: number) => (h < 5 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night");

/** Several chapters in one morning (or night…): said a different way each time. */
const SAME_PART = ["Later that {p}", "That same {p}", "Still that {p}", "Before the {p} was out", "Later again that {p}"];

/**
 * “Spring of the second year · the fourth day”; for a later chapter of the same day, “Evening of the same day”; and
 * within the same part of that day, “Later that evening”, “That same evening”… (`run`: how many came before it there).
 */
export function datelineOf(at: number, epoch: number, prevAt?: number, run = 0): string {
  const d = dayOf(at);
  const p = prevAt !== undefined ? dayOf(prevAt) : undefined;
  if (p && p.day === d.day) {
    const part = partOfDay(d.hour);
    // The season's day and the player's clock turn at different hours: past local midnight, a morning is the next one.
    if (part !== "night" && new Date(at).toDateString() !== new Date(prevAt!).toDateString()) return `The next ${part}`;
    return partOfDay(p.hour) === part ? SAME_PART[Math.max(0, run - 1) % SAME_PART.length].replace("{p}", part) : `${part[0].toUpperCase()}${part.slice(1)} of the same day`;
  }
  const year = Math.max(1, Math.floor((d.week - dayOf(epoch).week) / 4) + 1);
  return `${SEASON_INFO[d.season].name} of the ${ordinal(year)} year · the ${ordinal(d.dayOf)} day`;
}

// ------------------------------------------------------------------------------------------------ the bridges

/** A chapter as the spine sees it: its key, when it happened (if known), the part it falls in, how it is set. */
export interface SpineChapter {
  key: string;
  at?: number;
  part: number;
  variant?: string;
}

export interface SpineMark {
  dateline?: string;
  bridge?: string;
}

const hash = (s: string) => [...s].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);

function bandOf(part: number, he: boolean): BridgeBand {
  if (part <= 0) return "early";
  if (he) return part <= 2 ? "warm" : part <= 4 ? "brothers" : "sworn";
  return part === 1 ? "warm" : part <= 3 ? "kissed" : part === 4 ? "lovers" : "bound";
}

function fill(t: string, he: boolean, who: string, from: Season, to: Season): string {
  const w: Record<string, string> = he
    ? { she: "he", She: "He", her: "his", Her: "His", hers: "his", herself: "himself", obj: "him" }
    : { she: "she", She: "She", her: "her", Her: "Her", hers: "hers", herself: "herself", obj: "her" };
  return t.replace(/\{(\w+)\}/g, (m, k: string) =>
    k === "who" ? who : k === "from" ? SEASON_INFO[from].name.toLowerCase() : k === "to" ? SEASON_INFO[to].name.toLowerCase() : w[k] ?? m
  );
}

/**
 * The spine of one book: a dateline for each chapter with a known time and a bridge before each one that follows
 * another timed chapter across a turned season or two days and more. Bridges are picked by the chapter's key (the
 * same book always reads the same) and never repeat within a book. Chapters without a time get neither.
 */
export function spineOf(chapters: SpineChapter[], o: { id: string; he: boolean; name: string; epoch?: number }): Map<string, SpineMark> {
  const out = new Map<string, SpineMark>();
  const used = new Set<string>();
  const epoch = o.epoch ?? chapters.find((c) => c.at)?.at;
  let prev: SpineChapter | undefined;
  let rift = false;
  let run = 0;
  const pick = (pools: string[][], key: string): string | undefined => {
    for (const pool of pools) {
      const free = pool.filter((t) => !used.has(t));
      if (!free.length) continue;
      const t = free[hash(`${o.id}:${key}`) % free.length];
      used.add(t);
      return t;
    }
    return undefined;
  };
  for (const ch of chapters) {
    const riftBefore = rift;
    if (ch.variant === "rift") rift = true;
    else if (ch.variant === "mend") rift = false;
    if (!ch.at || epoch === undefined) {
      prev = undefined;
      continue;
    }
    // How many chapters before this one fell in the same part of the same day (for “Later that…”, said differently).
    const same = prev?.at !== undefined && dayOf(prev.at).day === dayOf(ch.at).day && partOfDay(dayOf(prev.at).hour) === partOfDay(dayOf(ch.at).hour);
    run = same ? run + 1 : 0;
    const mark: SpineMark = { dateline: datelineOf(ch.at, epoch, prev?.at, run) };
    if (prev?.at) {
      const a = dayOf(prev.at);
      const b = dayOf(ch.at);
      const weeks = b.week - a.week;
      const days = b.day - a.day;
      if (weeks > 0 || days >= 2) {
        const P = BOOK_BRIDGES;
        const gap = days >= 4 ? P.longer : P.days;
        const pools =
          riftBefore
            ? [P.rift, ...(weeks === 0 ? [gap] : [])]
            : weeks >= 4
            ? [P.year, P.seasons]
            : weeks >= 2
            ? [P.seasons]
            : weeks === 1
            ? [P.turn[`${a.season}_${b.season}` as keyof typeof P.turn] ?? [], P.seasons]
            : [[...P.band[bandOf(ch.part, o.he)], ...gap], P.days, P.longer];
        const t = pick(pools, ch.key);
        if (t) mark.bridge = fill(t, o.he, o.name, a.season, b.season);
      }
    }
    out.set(ch.key, mark);
    prev = ch;
  }
  return out;
}
