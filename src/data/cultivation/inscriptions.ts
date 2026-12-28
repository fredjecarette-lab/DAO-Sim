// The capstone of the path: at the peak of the last realm (Nameless Dao; Eternal Dao Monarch until Dec 2026) there is no realm left to break into, so the Qi
// you keep gathering (and the dantian reserve) writes pages of the Unwritten instead, each a small permanent gain
// (review: the last realm and its peak added no depth, and the reserve had no use at the top).

export const INSCRIPTION_TUNING = {
  max: 20,
  /** Each page costs this share of the realm's Qi, a little more for every page already written. */
  costOfRealm: 0.1,
  costGrowth: 0.1,
  qiPer: 0.03,
  powerPer: 0.02,
};

export function inscriptionBonus(pages: number | undefined): { qiMult: number; powerMult: number } {
  const n = Math.max(0, Math.min(INSCRIPTION_TUNING.max, pages ?? 0));
  return { qiMult: 1 + n * INSCRIPTION_TUNING.qiPer, powerMult: 1 + n * INSCRIPTION_TUNING.powerPer };
}

/** What each page says, in order (the log line when it is written). */
export const INSCRIPTION_LINES = [
  "You write the first line no Script ever held: your own name, in your own hand.",
  "A page for Cloudpeak, rebuilt. The ink takes the colour of the morning stair.",
  "A page for the girl on the broken stair, who lived. It is mostly about her terrace.",
  "Every black thread you ever cut gets a line of its own. The page runs over onto the next, and the next.",
  "A page for the boy with the torch. You leave the ending blank, on purpose.",
  "A page for the villains who were only ever cast. Some of them read it and laugh.",
  "A page for the heroes who were only ever borrowed. A few of them write back.",
  "A page for your court, all of them, in the order they arrived. It does not fit; you add another.",
  "The courts of the ten realms each ask for a line. You hand them the brush, and they write it themselves, in ten different hands.",
  "A page for the Scribe, who was tired. You write them a long rest.",
  "The Qingyun Border Market, where nothing important ever happens, gets a page all its own: the dumpling seller, the salt that lies about the sea, the boy who sells directions nobody needs.",
  "You write the seasons in. Spring takes most of the page; winter, being Frostveil’s, insists on the margins.",
  "A page for the sects that will rise after yours. You give them nothing but room.",
  "A page for the lives you remember from before. They sit quietly in the margin.",
  "A page for the Heart Demons, which turn out to have been you all along. You are kind about it.",
  "The sky has been very patient. You give it a page and ask nothing of it.",
  "Somewhere a child has not yet climbed your stair to be the first disciple of this life. You write their page anyway, and leave the name for them to fill.",
  "Laughter at the dinner table: the noisiest page in the book, and the only one with a soup stain.",
  "A page for nothing at all: a blank one, left for whoever comes next.",
  "The last page. You do not write an ending. You write: “And then…”",
];
