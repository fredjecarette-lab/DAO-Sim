// Her book's journal (GameState.bookJournal): what happened with a companion that the story data alone can't tell
// afterwards, written down when it happens, for her book (game/companionBook.ts). A story choice that moved her (and
// whether it hurt), what you did to make it right and how you made amends, the gifts, the days together, the firsts,
// her scenes with the rest of the court and the gatherings she was at. Each entry keeps the words shown at the time
// (scenes chosen at random or woven by Gemini can't be found again later).

import type { GameState } from "../types/game";

export interface JournalLine {
  /** Companion id, or "you". */
  who: string;
  name?: string;
  text: string;
  thought?: string;
}

export type JournalEntry =
  /** A main-story choice of yours she reacted to (her line is in data/consequences/choices.ts). */
  | { k: "choice"; flag: string; strain?: boolean; at: number }
  /** Something you did while she was hurt that counted toward making it right. */
  | { k: "amend"; how: "gift" | "lovedGift" | "talk" | "gathering"; at: number }
  /** You made amends (her written scene, data/consequences/mends.ts; option is your choice in it). */
  | { k: "mend"; option: number; at: number }
  | { k: "gift"; item: string; taste: string; text?: string; thought?: string; at: number }
  /** A day spent together, or one of the firsts (first kiss, first night, the sworn oath) and the times after. */
  | { k: "together"; kind: "hangout" | "kiss" | "night" | "oath"; first?: boolean; title: string; scene: string; you?: string; reply?: string; thought?: string; at: number }
  /** A scene of hers with another companion in the inner court (the Pulse), with what you chose. */
  | { k: "court"; otherId: string; kind: string; title: string; summary: string; lines?: JournalLine[]; you?: string; outcome: string; at: number }
  /** Her word after a big moment of yours (a breakthrough, a guardian felled, coming home): the court's word. */
  | { k: "word"; event: string; text: string; thought?: string; at: number }
  /** A moment on the Spirit Walk with her at your side: her story, a memory, a romantic or a private hour. */
  | { k: "walk"; kind: "story" | "memory" | "everyday" | "romance" | "intimate" | "together"; title: string; scene: string; you: string; outcome: string; art?: { category: string; id: string; wide?: boolean }; keepsake?: { name: string; desc: string }; at: number }
  /** In her realm's hall (game/realmHall.ts): a thing you asked her, a walk through her realm, a night in her chambers
   * (with the answer you gave). Only ids: the words are in data/realmHalls and data/realmNights. */
  | { k: "realm"; kind: "topic" | "stroll" | "night"; realmId: string; id: string; answer?: number; at: number }
  /** Her Unwritten night (game/unwrittenNights.ts), with the answer you gave; the words are in data/unwrittenNights. */
  | { k: "unwrittenNight"; answer?: number; at: number }
  /** A Concord scene (game/concord.ts), in each member’s book. */
  | { k: "concord"; id: string; answer?: number; at: number }
  /** A gathering she was at: who came and what was said. */
  | { k: "gathering"; occasion: string; guests: string[]; turns: { you?: string; note?: string; lines: JournalLine[]; fade?: boolean }[]; at: number };

const JOURNAL_CAP = 400;

/** Write an entry into her book's journal. */
export function journal(state: GameState, companionId: string, entry: JournalEntry): GameState {
  const list = state.bookJournal?.[companionId] ?? [];
  return { ...state, bookJournal: { ...(state.bookJournal ?? {}), [companionId]: [...list, entry].slice(-JOURNAL_CAP) } };
}

export function journalOf(state: Pick<GameState, "bookJournal">, companionId: string): JournalEntry[] {
  return state.bookJournal?.[companionId] ?? [];
}

/** A gathering that ends goes into each guest's book: who came, what you said, what each of them said. */
export function journalGathering(state: GameState, now = Date.now()): GameState {
  const g = state.gathering;
  if (!g || g.turns.length === 0) return state;
  const turns = g.turns.map((t) => ({
    you: t.playerLine || undefined,
    note: t.narratorNote || undefined,
    fade: t.isFadeToBlack || undefined,
    lines: t.beats.map((b) => ({ who: b.speakerId, name: b.speakerName, text: b.text, thought: b.innerThought })),
  }));
  return g.invitedIds.reduce((s, id) => journal(s, id, { k: "gathering", occasion: g.occasion, guests: g.invitedIds, turns, at: now }), state);
}
