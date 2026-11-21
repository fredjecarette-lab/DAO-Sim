// The order of firsts outside the milestones (bible §2): a first kiss belongs to milestone 2, a
// first night to milestone 4. Lists moments, Living Together hangouts, echo talks and talks that
// fade to black, or kiss, while their gate lets them play before that milestone. Read each hit:
// a near miss, a past-life memory or a kiss on the hand is fine.
//   FADE  a fade-to-black that can play before milestone 4;
//   KISS  "kiss/kissed/kisses" on the lips in text that can play before milestone 2.
// Usage: npx tsx scripts/narrative/firsts.ts [ids…]
import { roster, units, around } from "./lib";

const KISS = /\b(kiss(es|ed|ing)?)\b(?![^.]{0,25}\b(hand|knuckles|fingers|palm|brow|forehead|wrist|hilt|blade|cheek)\b)/i;

async function main() {
  const only = new Set(process.argv.slice(2));
  const men = new Set(roster().filter((r) => r.male).map((r) => r.id));
  for (const u of await units()) {
    if (only.size && !only.has(u.cid)) continue;
    if (men.has(u.cid) || ["ending", "milestone", "backstory", "idle"].includes(u.src)) continue;
    if (u.fade && u.minMs < 4) console.log(`FADE\t${u.cid}\t${u.src}:${u.id}\tminMs${u.minMs}\taff${u.aff}`);
    else if (u.minMs < 2 && ["moment", "living", "echo"].includes(u.src)) {
      const m = u.text.match(KISS);
      if (m) console.log(`KISS\t${u.cid}\t${u.src}:${u.id}\tminMs${u.minMs}\taff${u.aff}\t${around(u.text, m.index!, 70)}`);
    }
  }
}
main();
