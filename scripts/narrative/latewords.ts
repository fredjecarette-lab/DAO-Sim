// Late-plot terms against each text's earliest chapter, and bond steps / milestones that stage a
// main-story event after it has resolved.
//   LATE   a term the main story introduces later than this text can play (the Scribe is named in
//          ch10_b4, the Echoes appear in ch10_b5, the Pen of Heaven is the ch12 artifact…).
//          Echo talks (after a rebirth) and endings are skipped.
//   EVENT  a bond step or milestone that names its own chapter's Son of Destiny, or a set-piece
//          (tournament, grove, auction, banquet, duel), with an affection gate of 30+: by then the
//          main story has usually settled him. Make it path-neutral or the Script's second try.
//   PAST   text that looks back on a main-story set-piece ("after the Jade Hall", "since the
//          eclipse") but can play before that set-piece's chapter is over. Gate it to the next
//          chapter (minChapter) or reword.
// Usage: npx tsx scripts/narrative/latewords.ts [late|event|past] [ids…]
import { units, around } from "./lib";

const TERMS: [RegExp, number, string][] = [
  [/\bScribe\b/, 10, "the Scribe"],
  [/\bEchoe?s?\b(?! of)/, 10, "Echoes"],
  [/\bDaughter of Destiny\b/, 10, "Xing Lan's secret"],
  [/\bPen of Heaven\b/, 12, "the Pen as artifact"],
  [/\b(forgave|forgiven|devoured|swallowed) (Patriarch )?Cang\b|\bCang('s)? (fall|flight|fled)\b/, 10, "Cang's fate (ch9_b6)"],
  [/\bCardinal Yin('s)? (fell|fall|flight|fled|coup failed)\b/, 9, "the coup's end (ch8)"],
];
const SONS: Record<number, string[]> = { 2: ["Lin Feng", "Elder Mo"], 3: ["Chu Tianming"], 4: ["Fang Yi"], 5: ["Mu Qingyang"], 6: ["Qin Haoran"], 7: ["Duan Lie"], 8: ["Ye Xuan", "Cardinal Yin"], 9: ["Jiang Wuya", "Patriarch Cang"] };
const SET = /\b(tournament|grove|auction|banquet|duel)\b/i;
// set-pieces and the chapter whose end makes them safely past
const PAST: [RegExp, number][] = [
  [/tournament/i, 2], [/Elder Mo (woke|seized)|the ring went (quiet|silent)/i, 2],
  [/peach blossoms in the wrong season|Chu Tianming's (fall|end)/i, 3],
  [/Lot Forty-One|the auction|the heavenly eye (failed|saw nothing)/i, 4],
  [/Pill Conference|the cauldron (fell|cracked)|first great Correction/i, 5],
  [/frozen lake|the destined duel/i, 6],
  [/blood trial|Ashfall|Field of Empty Banners/i, 7],
  [/the eclipse|the coup/i, 8],
  [/Jade Hall|coronation|stopped clocks|hall of clocks|the Saint-Son('s)? (fall|duel)/i, 9],
  [/Starfall Court|the Oracle|the nameless page/i, 10],
  [/Echo war|the Echoes fell/i, 11],
];

async function main() {
  const [mode, ...ids] = process.argv.slice(2);
  const only = new Set(ids);
  for (const u of await units()) {
    if (only.size && !only.has(u.cid)) continue;
    if (mode !== "event" && mode !== "past") {
      if (u.src === "echo" || u.src === "ending") continue;
      for (const [rx, ch, what] of TERMS) {
        const m = u.text.match(rx);
        if (m && u.chapter < ch) console.log(`LATE\t${u.cid}\t${u.src}:${u.id}\tch${u.chapter}<${ch}\t${what}\t${around(u.text, m.index!, 80)}`);
      }
    }
    if (mode === "past" && !["echo", "ending", "backstory"].includes(u.src)) {
      for (const [rx, ch] of PAST) {
        const re = new RegExp(`\\b(after|since|the morning after|the night after|days after|ever since|remember(ed)?)\\b[^.]{0,40}(${rx.source})`, "i");
        const m = u.text.match(re);
        if (m && u.chapter <= ch) console.log(`PAST\t${u.cid}\t${u.src}:${u.id}\tch${u.chapter}<=${ch}\t${around(u.text, m.index!, 80)}`);
      }
    }
    if (mode !== "late" && mode !== "past" && (u.src === "bond" || u.src === "milestone") && u.aff >= 30) {
      const sons = SONS[u.chapter] ?? [];
      const son = sons.find((s) => u.text.includes(s));
      const set = u.text.match(SET);
      if (son || set) console.log(`EVENT\t${u.cid}\t${u.id}\taff${u.aff}\tch${u.chapter}\t${son ?? set![0]}\t${around(u.text, son ? u.text.indexOf(son) : set!.index!, 90)}`);
    }
  }
}
main();
