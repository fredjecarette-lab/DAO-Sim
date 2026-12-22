// A companion comes to you (game/callings.ts): asks you to work beside them at a craft you have let lie, asks to
// walk the roads with you, brings you the court's notes you left unread, or remarks on your record. Plus a line each for the
// Collection Log's milestones and the total level's. One set per companion, written in their own voice.

export interface CallingLines {
  /** Asks you to come and work with them at their favoured craft (the place named), 12–32 words. Not for realm sovereigns. */
  invite?: string;
  /** Asks to walk the roads with you, the road and the li, 12–32 words, in-world (never the menu’s name). Not for realm sovereigns. */
  walk?: string;
  /**
   * You haven't read the notes the court wrote after your breakthrough; they bring them to you, 12–32 words each, at
   * least three (they come in turn, so one breakthrough after another does not bring the same words). {realm}: the
   * realm you reached.
   */
  notes: string[];
  /** Remarks on your record, 10–30 words each, the number as {n} (written out by the game, e.g. 5,000). */
  notice: {
    /** {n} creatures fallen to you on the hunting grounds. */
    kills: string;
    /** {n} things gathered (ore, timber, herbs, fish, the garden's harvests). */
    gathered: string;
    /** {n} things made (pills, dishes, talismans, gear). */
    made: string;
    /** {skill} reached Lv.{n} (50, 75 or 99). */
    level: string;
    /** Every creature of {place} mastered (a hunting ground). */
    ground: string;
  };
  /** The Collection Log reaches {n} entries, 10–30 words. */
  log: string;
  /** A Collection Log page is complete: {page} (a hunting ground's or a craft's page), 10–30 words. */
  page: string;
  /** Your total level reaches {n}, 10–30 words. */
  total: string;
}
