// A realm sovereign's oath, written as scenes (owner, Dec 2026: winning a realm maiden should feel like a major,
// earned milestone, not a quest-log line). Each of her three court stages (MAIDEN_QUESTLINES) plays as pages over its
// painting (tale/<id>_court<n>); the third is her vow. Her voice after your verdict on her realm, and the words on the
// Sworn ceremony card, live here too. Prose: *actions* in asterisks, speech in curly quotes, paragraphs split by a
// blank line, the player as {name} / {surname} / {fullName}.

export interface OathPage {
  /** A short page title (1-4 words). */
  title: string;
  /** The page's prose (2-4 paragraphs). */
  text: string;
}

export interface MaidenOathWriting {
  /** Stages I and II: 3 pages each; stage III (the vow): 4 pages. */
  stages: [OathPage[], OathPage[], OathPage[]];
  /** What she says (and does) the moment you give your verdict on her realm, one per verdict. */
  verdict: { help: string; takeover: string; destroy: string };
  /** Her title once sworn, for the ceremony card (≤ 6 words), e.g. "Guardian of Azure Mist, in your name". */
  swornTitle: string;
  /** Her vow in one line, for the ceremony card (≤ 25 words, in curly quotes). */
  swornLine: string;
}
