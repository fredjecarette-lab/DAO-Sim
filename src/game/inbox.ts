// The Messages inbox (Journal › Messages): what used to pop up by itself and now waits quietly (playtest: the
// notifications felt overwhelming). Only story moments, gate visitors and a companion seeking you out still pop
// up; her dream's notes, a sovereign's letters from court and the cards about something newly unlocked arrive
// here instead, and the court's word after a breakthrough is read here too (GameState.companionWord).
import type { GameState } from "../types/game";

export interface InboxItem {
  id: string;
  at: number;
  /** letter: from a sovereign's court; note: from her at Cloudpeak; discovery: something newly unlocked;
   *  parcel: goods sent by a venture you fund (game/ventureReturns.ts), collected with a tap. */
  kind: "letter" | "note" | "discovery" | "parcel";
  companionId?: string;
  discoveryId?: string;
  /** A letter about a grave case waiting in the Hall of the Sovereign (game/throne.ts). */
  petitionId?: string;
  text?: string;
  thought?: string;
  read?: boolean;
  /** A parcel's goods (amounts already summed over its deliveries) and any gear in it. */
  goods?: { kind: import("../types/patronage").VentureGoodKind; id?: string; n: number }[];
  gear?: import("../types/game").GearInstance[];
  /** Deliveries gathered in this parcel. */
  count?: number;
  /** The goods have gone into your bag. */
  claimed?: boolean;
  /** A delivery with gear or a note in it still to be shown as a card (game/ventureReturns.ts queueParcelMoment). */
  momentDue?: boolean;
}

/** A parcel whose goods still wait to be collected (never pruned or cleared). */
export const uncollected = (m: InboxItem) => m.kind === "parcel" && !m.claimed;

export const INBOX_MAX = 50;

export function addToInbox(state: GameState, item: Omit<InboxItem, "id"> & { id?: string }): GameState {
  const full: InboxItem = { ...item, id: item.id ?? `${item.kind}_${item.at}_${Math.random().toString(36).slice(2, 7)}` };
  // Parcels not yet collected are kept even past the cap (their goods would be lost).
  const all = [full, ...(state.inbox ?? [])];
  const inbox = all.filter((m, i) => i < INBOX_MAX || uncollected(m));
  return { ...state, inbox };
}

/** Unread messages, the court's unread word after a breakthrough included; every parcel still to collect counts
 *  once together (they are one Deliveries block in Messages). */
export function unreadMessages(state: Pick<GameState, "inbox" | "companionWord">): number {
  const inbox = state.inbox ?? [];
  return (
    inbox.filter((m) => !m.read && m.kind !== "parcel").length +
    (inbox.some(uncollected) ? 1 : 0) +
    (state.companionWord && !state.companionWord.seen ? 1 : 0)
  );
}

const DAY = 24 * 3600 * 1000;
/** How long a message stays once read: a note about something newly open, a day; the court's word, three
 *  days; letters and notes, a week (they are kept for good on her page, History). Unread ones always stay. */
export const INBOX_KEEP = { discovery: DAY, word: 3 * DAY, letter: 7 * DAY, note: 7 * DAY, parcel: DAY };

/** Drops what has been read long enough (on opening Messages). */
export function pruneInbox(state: GameState, now = Date.now()): GameState {
  const inbox = (state.inbox ?? []).filter((m) => !m.read || uncollected(m) || now - m.at < INBOX_KEEP[m.kind]);
  const w = state.companionWord;
  const word = w && w.seen && now - w.at >= INBOX_KEEP.word ? null : w;
  if (inbox.length === (state.inbox ?? []).length && word === w) return state;
  return { ...state, inbox, companionWord: word };
}

/** Clear hints: the notes about something newly open go (read or not); letters and notes from your companions
 *  and the court's word stay (playtest: clearing should not take the companions' messages). */
export function clearInboxHints(state: GameState): GameState {
  const inbox = (state.inbox ?? []).filter((m) => m.kind !== "discovery");
  return inbox.length === (state.inbox ?? []).length ? state : { ...state, inbox };
}

/** Clear read: everything already read goes at once. */
export function clearReadInbox(state: GameState): GameState {
  return {
    ...state,
    inbox: (state.inbox ?? []).filter((m) => !m.read || uncollected(m)),
    companionWord: state.companionWord && state.companionWord.seen ? null : state.companionWord,
  };
}

/** Everything in the inbox read (on opening Messages). */
export function markInboxRead(state: GameState): GameState {
  const anyUnread = (state.inbox ?? []).some((m) => !m.read) || (state.companionWord && !state.companionWord.seen);
  if (!anyUnread) return state;
  return {
    ...state,
    inbox: (state.inbox ?? []).map((m) => (m.read ? m : { ...m, read: true })),
    companionWord: state.companionWord ? { ...state.companionWord, seen: true } : state.companionWord,
  };
}
