// Gossip at a realm maiden's game table (owner, Dec 2026: “it is kinda gossip hour as well … hear what they did together
// or what they think of someone … so we keep things fresh every time with a big library. And it knows about what we did
// in the story”). One file per maiden (<id>.ts), read by game/gossip.ts. She only speaks of people you have in your
// court, and only of what has happened in this save: whatever a talk leans on goes in its `when`.
import type { DomainStage } from "../../../types/companionStory";
import type { OfficeId } from "../../../types/throne";
import type { TableTalk } from "../types";

export interface GossipWhen {
  /** From this main-story chapter on (1-12). */
  chapter?: number;
  /** This story scene has been lived (`ch6_b5`). */
  beat?: string;
  /** You made one of these choices (story flags: data/consequences/choices.ts). */
  flag?: string[];
  /** This summit of the Concord has been held (data/concord scene id). */
  concord?: string;
  /** This entwined story is woven to its end (PairArc id). */
  arc?: string;
  /** This shared night has happened (JointScene id). */
  joint?: string;
  /** The first two people in `about` (or she and the first, if there is only one) are lovers. */
  lovers?: boolean;
  /** You are married to this companion (her own id: to her). */
  wed?: string;
  /** This companion's thread has turned violet. */
  unwritten?: string;
  /** This office is held, by this companion if named. */
  office?: { id: OfficeId; by?: string };
  /** Her own realm has come at least this far with you. */
  stage?: DomainStage;
}

export interface GossipTalk extends TableTalk {
  /** Everyone it speaks of (companion ids, never her own): told only once all of them are yours. */
  about: string[];
  when?: GossipWhen;
}

/** What she says of something you did lately; no id, it is made from the deed. */
export type GossipLine = Pick<TableTalk, "line" | "replies">;

export interface TableGossip {
  id: string;
  talks: GossipTalk[];
  /** Your last deeds (game/reign.ts), told once each. {who}: the companion (a woman or a man: no he/she). {realm}: the realm. */
  news: {
    /** You took a realm: {realm}. */
    conquest: GossipLine[];
    /** Someone joined your court: {who}. */
    arrival: GossipLine[];
    /** You married another: {who} (always a woman). */
    wedding: GossipLine[];
    /** Someone's thread turned violet: {who}. */
    unwritten: GossipLine[];
    /** Two of the other maidens became a couple before the Concord: {who} is both, “Yun Xi and Ye Mo”. */
    couple: GossipLine[];
    /** You sealed an office on someone: {who}. */
    office: GossipLine[];
    /** You broke through to a new cultivation realm: {realm}. */
    realm: GossipLine[];
    /** You answered a threat under your shadow in person. */
    shadow: GossipLine[];
    /** You ruled on a petition at the Throne Audience. */
    ruling: GossipLine[];
  };
  /** You have just been at another woman's or man's table: {who}, and the game, {game}. */
  tables: {
    /** They beat you there. */
    lost: GossipLine[];
    /** You beat them. */
    won: GossipLine[];
  };
  /** Asked when you win, “About Lin Yue”: what she makes of each of the others, by companion id. 30-60 words. */
  views: Record<string, string>;
}
