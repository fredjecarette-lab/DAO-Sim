// The tables of everyone who is not a realm maiden, in full (owner, 31 Dec 2026: the oldest favourites had only
// pitch-pot once their tales were told). On top of their light table (light*.ts: greetings, small talk, questions):
// gossip and news of you, remarks on the very move, prizes they take, a second board game, and a pastime of their own
// you do side by side (one of the game's minigames, with them beside you). One file per companion (<id>.ts).
import type { GossipLine, GossipTalk, TableGossip } from "../gossip/types";
import type { TableClaim, TablePlays } from "../plays/types";
import type { TableGame, TableTalk } from "../types";

/** What you do together: which minigame carries it (game/pastimes.ts). */
export type PastimeKind = "music" | "brew" | "cook" | "forge" | "spar" | "garden" | "forage" | "fish" | "chop" | "build" | "bow" | "study" | "breath";

export interface PastimeWords {
  kind: PastimeKind;
  /** 1-3 words, on the tile and the title: “Soup for Forty”, “First Light Forms”. */
  title: string;
  /** Where it is, 2-5 words: “The kitchen, after dark”. */
  place: string;
  /** Said when you choose it, 8-24 words each. */
  start: string[];
  /** Said in the middle of it, 4-14 words each: encouragement, teasing, a true remark on this very work. */
  mid: string[];
  /** It went splendidly; well enough; badly (10-30 words each, about what the two of you just did). */
  splendid: string[];
  fair: string[];
  poor: string[];
  /** Told while you put things away afterwards, once each: like a table talk, `<id>_p_<word>`. */
  talks: TableTalk[];
}

export interface FriendWords {
  id: string;
  /** The second board game, and what they say when you pick it (6-20 words). */
  game: Exclude<TableGame, "pitch">;
  pick: string;
  plays: Pick<TablePlays, "pitch"> & Partial<Omit<TablePlays, "pitch">>;
  claims: { day: TableClaim[]; night?: TableClaim[] };
  gossip: {
    talks: GossipTalk[];
    news: Partial<Record<keyof TableGossip["news"], GossipLine[]>>;
    tables: TableGossip["tables"];
    /** What they make of the people they know best, by companion id. */
    views: Record<string, string>;
  };
  pastime: PastimeWords;
}
