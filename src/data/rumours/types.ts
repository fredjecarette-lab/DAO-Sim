// The world talks about you two ways (game/rumours.ts): every deed of your reign is retold twice: in the righteous
// sects' halls (the Fated Villain, a monster in a noble mask) and on the common people's roads (the one who actually
// came when no hero did). Each telling is overheard talk, 20-40 words, starting with who says it.
//
// Placeholders: {who} a companion's name; {realm} a realm or cultivation realm's name; {name} the player.

export interface Telling {
  /** The righteous sects' version: slanted, fearful or self-serving; the sects never admit he helped. */
  hall: string;
  /** The common people's version: plain, grateful, a little in awe; they saw what happened. */
  road: string;
}

/** Three tellings for each kind of deed. */
export interface RumourBook {
  /** A realm conquered: {realm} the realm's name. */
  conquest: [Telling, Telling, Telling];
  /** A ruling given at the Throne Audience (no detail: about him judging the people's cases). */
  ruling: [Telling, Telling, Telling];
  /** A companion came to his side: {who}. */
  arrival: [Telling, Telling, Telling];
  /** He married: {who}. */
  wedding: [Telling, Telling, Telling];
  /** A breakthrough to a new cultivation realm: {realm}. */
  realm: [Telling, Telling, Telling];
  /** He sealed an office on a companion: {who}. */
  office: [Telling, Telling, Telling];
  /** A companion turned from the part Heaven's Script wrote for her/him to his side: {who}. */
  unwritten: [Telling, Telling, Telling];
}
