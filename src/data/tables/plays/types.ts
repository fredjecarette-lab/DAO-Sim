// What a realm maiden says about the very move just made (owner, 30 Dec 2026: “do they also comment on the game itself?
// … tease or strategise”), and the prizes she takes when she wins. One file per maiden (<id>.ts); the scene picks by cue
// (components/table/games/*: onBeat's third argument), falling back on her general remarks (quips).
//
// Here, unlike the quips, the game IS named: the column, the crown, the check. 4 to 22 words. `plan` lines give real advice
// or real scheming about that game, true to its rules as played here, and true before the first move as well (she says them while you think).

export interface TablePlays {
  four: {
    /** You have three with the fourth open; so has she. */
    three: string[];
    threeHers: string[];
    /** You stopped her three; she stopped yours. */
    block: string[];
    blockHers: string[];
    /** You could have won on the spot, and played elsewhere. */
    slip: string[];
    plan: string[];
  };
  draughts: {
    take: string[];
    takeHers: string[];
    /** Two or more taken in one move. */
    chain: string[];
    chainHers: string[];
    crown: string[];
    crownHers: string[];
    plan: string[];
  };
  shogi: {
    /** You put her king in check; she yours. */
    check: string[];
    checkHers: string[];
    /** A piece caught: it changes sides. */
    take: string[];
    takeHers: string[];
    plan: string[];
  };
  tiles: {
    /** The rare pair: her face and yours, worth 3. */
    rare: string[];
    rareHers: string[];
    /** Nothing matched, and the tiles were stirred. */
    stir: string[];
    plan: string[];
  };
  crane: {
    /** You flew past her mark; fell just short of it; fell at once. The line beneath her words is short: a flight goes on. */
    past: string[];
    near: string[];
    low: string[];
  };
  pitch: {
    /** In the mouth (2), through a narrow ear (3), on the floor. */
    in: string[];
    inHers: string[];
    ear: string[];
    earHers: string[];
    miss: string[];
    missHers: string[];
    plan: string[];
  };
}

/** Something she takes because she won. By day a forfeit; late at night she turns up one of her own cards for you. */
export interface TableClaim {
  /** What she claims, spoken (12–45 words, one *action* at most). */
  line: string;
  /** Your two answers. */
  pay: [string, string];
  /** What she says once it is paid (8–40 words). */
  back: string;
}

export interface MaidenPlays {
  id: string;
  plays: TablePlays;
  claims: { day: TableClaim[]; night: TableClaim[] };
}
