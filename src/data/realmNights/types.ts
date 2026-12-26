// Her nights in her realm (owner, Dec 2026: “more intimate moments that show the character and do a deep dive in
// them rather than just stay surface level”). Three per realm maiden, in her private chambers after court, each with
// two paintings of her (realmnights/<companion id>_<set>_<front|back>, 3:4). Played in Her Chambers
// (components/world/RealmHall.tsx); rules in game/realmHall.ts (realmNights, spendNight).

export type RealmNightSet = "robe" | "silk" | "couture" | "mirror" | "ledge";

export interface RealmNightDef {
  /** `<companion id>_<set>`. */
  id: string;
  /** robe: after she is sworn to you; silk: after the pact; couture: after the wedding (and after your first night);
   *  mirror: wed and Unwritten (her four steps away from the Script done), painted in oils before her mirror;
   *  ledge: Chi Yue alone, after her robe night: the face she wore before the grey (her earlier paintings, kept). */
  set: RealmNightSet;
  /** 2–5 words, her night's name: “What the Crown Weighs”. */
  title: string;
  /**
   * Four passages, 90–160 words each, read one at a time over her painting (the first two over the front painting,
   * the last two over the back one). Second person (“you”), present tense, *actions* in asterisks and “dialogue”
   * in curly quotes. The night goes deep: who she is when no one is watching.
   */
  pages: [string, string, string, string];
  /** Her question to you at the heart of the night: one or two sentences, in her voice, in curly quotes. */
  ask: string;
  /** Three ways to answer: a label (3–10 words, what you say or do) and her reply (70–130 words). */
  answers: [RealmNightAnswer, RealmNightAnswer, RealmNightAnswer];
  /** How the night ends: 50–90 words, the curtain drawn (tasteful, fade to dawn). */
  close: string;
}

export interface RealmNightAnswer {
  label: string;
  reply: string;
}
