// Her Unwritten night (owner, Dec 2026: Gemini painted every companion a boudoir pair “in that more fancy style, like
// the realm maidens”). One night for each woman outside the realm thrones, opened when her thread has turned violet
// (game/unwritten.ts, all four steps) and after your first night together: the realm maidens' mirror night in her
// own rooms. The Script drew her in ink, a part with its lines; tonight she is painted in oils, in her own colours.
// Paintings: unwrittennights/<companion id>_<front|back> (mostly 3:4; a few 4:3, shown whole). Rules in
// game/unwrittenNights.ts; played by components/companions/NightScene.tsx from her Story page.
import type { RealmNightAnswer } from "../realmNights/types";

export interface UnwrittenNightDef {
  /** Her companion id. */
  companionId: string;
  /** 2–5 words, the night's name. */
  title: string;
  /**
   * Four passages, 90–160 words each, read one at a time over her paintings (the first two over the front painting,
   * the last two over the back one). Second person (“you”), present tense, *actions* in asterisks and “dialogue”
   * in curly quotes. Who she is now that no part is written for her.
   */
  pages: [string, string, string, string];
  /** Her question to you at the heart of the night: one or two sentences, in her voice, in curly quotes. */
  ask: string;
  /** Three ways to answer: a label (3–10 words, what you say or do) and her reply (70–130 words). */
  answers: [RealmNightAnswer, RealmNightAnswer, RealmNightAnswer];
  /** How the night ends: 50–90 words, the curtain drawn (tasteful, fade to dawn). */
  close: string;
}
