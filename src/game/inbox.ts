// The Messages inbox (Journal › Messages): what used to pop up by itself and now waits quietly (playtest: the
// notifications felt overwhelming). Only story moments, gate visitors and a companion seeking you out still pop
// up; her dream's notes, a sovereign's letters from court and the cards about something newly unlocked arrive
// here instead, and the court's word after a breakthrough is read here too (GameState.companionWord).
import type { GameState } from "../types/game";

export interface InboxItem {
  id: string;
  at: number;
  /** letter: from a sovereign's court; note: from her at Cloudpeak; discovery: something newly unlocked. */
  kind: "letter" | "note" | "discovery";
  companionId?: string;
  discoveryId?: string;
  text?: string;
  thought?: string;
  read?: boolean;
}

export const INBOX_MAX = 50;

export function addToInbox(state: GameState, item: Omit<InboxItem, "id"> & { id?: string }): GameState {
  const full: InboxItem = { ...item, id: item.id ?? `${item.kind}_${item.at}_${Math.random().toString(36).slice(2, 7)}` };
  return { ...state, inbox: [full, ...(state.inbox ?? [])].slice(0, INBOX_MAX) };
}

/** Unread messages, the court's unread word after a breakthrough included. */
export function unreadMessages(state: Pick<GameState, "inbox" | "companionWord">): number {
  return (state.inbox ?? []).filter((m) => !m.read).length + (state.companionWord && !state.companionWord.seen ? 1 : 0);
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
