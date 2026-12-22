// The world talks about you two ways (game/rumours.ts): every deed of your reign is retold twice: in the righteous
// sects' halls (the Fated Villain, a monster in a noble mask) and on the common people's roads (the one who actually
// came when no hero did). Each telling is overheard talk, 20-40 words, starting with who says it.
//
// The hall's telling is propaganda the reader can see through: the speaker gives himself away (what he fears to
// lose, the fee he no longer collects, the order he was given). The road's is love, plain and specific: a door left
// unbarred, a child's game, a cake.
//
// Placeholders: {who} a companion's name; {realm} a realm or cultivation realm's name; {home} the realm a realm
// sovereign rules (arrival.sovereign only); {name} the player.

export interface Telling {
  /** The righteous sects' version: slanted, fearful or self-serving; the sects never admit he helped. */
  hall: string;
  /** The common people's version: plain, grateful, a little in awe; they saw what happened. */
  road: string;
}

/** Six to eight tellings for each kind of deed (the game deals them in turn, so the same one does not come back soon). */
export interface RumourBook {
  /** A realm conquered: {realm} the realm's name. */
  conquest: Telling[];
  /** A ruling given at the Throne Audience (no detail: about him judging the people's cases). */
  ruling: Telling[];
  /**
   * A companion came to his side: {who}. `gate`: anyone who came up the mountain to Cloudpeak; `women`/`men`: the
   * same, for one or the other; `sovereign`: a realm sovereign who swore herself to him from her own throne ({home}),
   * and never left it.
   */
  arrival: { gate: Telling[]; women: Telling[]; men: Telling[]; sovereign: Telling[] };
  /** He married: {who}. */
  wedding: Telling[];
  /**
   * A breakthrough to a new cultivation realm: {realm}. `low` (Qi Condensation to Foundation Establishment): village
   * talk, and sects who barely bother to sneer; `mid` (Golden Core to Void Tribulation): the sects afraid, heavy
   * tribulations; `high` (Dao Sovereign and beyond): the Upper Tribunal and Heaven itself.
   */
  realm: { low: Telling[]; mid: Telling[]; high: Telling[] };
  /** He sealed an office on a companion: {who}, a woman or a man (each pool dealt in turn on its own). */
  office: { women: Telling[]; men: Telling[] };
  /** A companion turned from the part Heaven's Script wrote for her/him to his side: {who}, a woman or a man. */
  unwritten: { women: Telling[]; men: Telling[] };
}
