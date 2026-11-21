// Reach-outs that talk about events that end (a Son of Destiny, a coup, a tournament, a duel…).
// A note arrives whenever affection allows, so a present- or future-tense line about a live event
// can come after the event is over. Fix with `maxChapter`, `flag`/`notFlag`, or the past tense.
// Lists every note that names a time-bound subject and has no upper gate.
// Usage: npx tsx scripts/narrative/reachouts.ts [ids…]
import { REACH_OUTS } from "../../src/data/companions/reachOuts";
import { COMPANION_PACKS } from "../../src/data/companions/index";

const SUBJECT = /\b(Lin Feng|Elder Mo|Chu Tianming|Fang Yi|Mu Qingyang|Qin Haoran|Duan Lie|Ye Xuan|Jiang Wuya|Cardinal Yin|Patriarch Cang|Cang|tournament|auction|coup|coronation|duel on the|Pill Conference|blood trial|tomorrow|tonight's|before the)\b/;
const LIVE = /\b(will|is going to|are going to|'ll|tomorrow|tonight|next|still|plans?|coming|waiting|wants|means to|hasn't yet|does not yet|doesn't yet|before he)\b/i;

const only = new Set(process.argv.slice(2));
for (const [cid, notes] of Object.entries(REACH_OUTS)) {
  if (only.size && !only.has(cid)) continue;
  const ch = (COMPANION_PACKS[cid] as any)?.chapter ?? 1;
  for (const n of notes) {
    const m = n.text.match(SUBJECT);
    if (!m || n.maxChapter || n.flag || n.notFlag) continue;
    const live = LIVE.test(n.text);
    console.log(`${live ? "LIVE" : "    "}\t${cid}\taff${n.minAffection}\tch${Math.max(ch, n.minChapter ?? 0)}\t${m[0]}\t${n.text.replace(/\s+/g, " ").slice(0, 200)}`);
  }
}
