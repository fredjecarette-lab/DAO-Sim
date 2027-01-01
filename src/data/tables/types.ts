// The game table (game/gameTable.ts, components/table/): a companion across a board from you, talking while you play
// (owner, Dec 2026: “make them feel like humans, like checking in with your girl”). A realm maiden has a full table:
// six games, small talk, questions both ways, wishes you can grant, and a late-night table after her first night. Everyone else has a
// lighter one: pitch-pot, a few exchanges. One file per maiden (<id>.ts); the others in light*.ts.
//
// Spoken lines are plain speech in the companion's own voice: no quotation marks round them (the bubble is hers), and at
// most one short *action*. Everything is said across a table with a game on it, wherever that table stands.

export type TableGame = "tiles" | "four" | "draughts" | "shogi" | "crane" | "pitch";
export type TableMood = "good" | "tired" | "rough" | "missed";

export interface TableReply {
  /** What you answer: 2–8 words in the player's voice. */
  say: string;
  /** What they say back, about THAT answer: 10–40 words. */
  back: string;
  /** Said when you next sit down, remembering that answer (10–30 words). Give it to the answers worth remembering. */
  later?: string;
}

/** Something they say between two moves, with answers you may tap or leave. */
export interface TableTalk {
  /** `<companion id>_<short word>`, unique across the whole game's tables. */
  id: string;
  /** Said only at the late-night table (after their first night). Absent: any time. */
  night?: boolean;
  /** 12–45 words. */
  line: string;
  /** Two or three. */
  replies: TableReply[];
}

/** Something you may ask when you win. */
export interface TableAsk {
  id: string;
  /** The question as a short button, 2–6 words: “The first thing you stole”. */
  title: string;
  night?: boolean;
  /** Their answer, spoken: 55–110 words. *Actions* allowed (two at most). */
  text: string;
}

/** Something they want, learned at the table and granted with Spirit Stones. */
export interface TableWish {
  id: string;
  /** The wish in 2–5 words: “A boat of her own”. */
  title: string;
  /** How it slips out, spoken: 40–80 words. */
  text: string;
  /** The button that grants it, 2–4 words: “Buy the boat”. */
  gift: string;
  /** The moment it is given: 70–130 words, third person present tense, “speech” in curly quotes, *actions* in asterisks. */
  granted: string;
}

export interface TableWords {
  id: string;
  /** The games they play best (1–2), and the one they are hopeless at. A light table leaves both out (FRIEND_HAND in index.ts has them). */
  love?: TableGame[];
  poor?: TableGame;
  /** What they say when you pick each game (6–20 words). A light table has `pitch` alone. */
  pick: Partial<Record<TableGame, string>>;
  greet: {
    /** The very first time you sit down together (20–45 words). */
    first: string;
    /** An ordinary sitting (10–30 words each). */
    day: string[];
    /** The late-night table (women, after their first night): warm, unhurried, a little bold. */
    night?: string[];
    /** Back within a few hours. */
    soon: string[];
    /** Away for days. */
    missed: string[];
    /** You won, or lost, the last time you played. */
    afterWin: string[];
    afterLoss: string[];
  };
  /** They ask how you are, and answer what you say; `later` is their first line next time. */
  checkIn: {
    ask: string[];
    moods: Partial<Record<TableMood, { say: string; back: string; later: string }>>;
  };
  /** Short remarks during play, 3–16 words each, about any game (never name a piece or a board). */
  quips: {
    /** After a good move of yours. */
    yours: string[];
    /** After a good move of their own. */
    hers: string[];
    /** Waiting, thinking, looking at you. */
    think: string[];
    /** They are winning. */
    ahead: string[];
    /** They are losing. */
    behind: string[];
    /** Late night only. */
    night?: string[];
  };
  /** You won. */
  lost: string[];
  /** They won. */
  won: string[];
  /** Neither did. */
  draw: string[];
  talks: TableTalk[];
  /** You won: what you may ask. */
  asks: TableAsk[];
  /** They won: what they ask you. */
  hers: TableTalk[];
  wishes?: TableWish[];
  /** You won, and choose what they wear next time (8–25 words). */
  dress?: string[];
  /** Women, late night, after a win: she offers to show you something or put something on, and you pick by one of three hints (each a picture of hers). */
  peek?: { offer: string[]; hints?: string[]; after: string[] };
}
