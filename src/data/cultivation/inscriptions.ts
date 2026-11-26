// The capstone of the path: at the peak of Eternal Dao Monarch there is no realm left to break into, so the Qi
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
  "A page for every black thread you cut. It is a long page.",
  "A page for the boy with the torch. You leave the ending blank, on purpose.",
  "A page for the villains who were only ever cast. Some of them read it and laugh.",
  "A page for the heroes who were only ever borrowed. A few of them write back.",
  "A page for your court, all of them, in the order they arrived. It does not fit; you add another.",
  "A page for the courts of the ten realms, written in ten different hands.",
  "A page for the Scribe, who was tired. You write them a long rest.",
  "A page for the market at Qingyun, where nothing important ever happens.",
  "A page for the seasons. Spring gets most of it.",
  "A page for the sects that will rise after yours. You give them nothing but room.",
  "A page for the lives you remember from before. They sit quietly in the margin.",
  "A page for the Heart Demons, which turn out to have been you all along. You are kind about it.",
  "A page for the sky, which has been very patient.",
  "A page for the first disciple you will ever teach in this life. You haven't met them yet.",
  "A page for laughter at the dinner table. It is the noisiest page in the book.",
  "A page for nothing at all: a blank one, left for whoever comes next.",
  "The last page. You do not write an ending. You write: “And then…”",
];
