// Path-dependent wording that may ignore the player's choice.
//   SOD     a Son of Destiny written as broken, dead, crippled, harvested or freed in text that no
//           flag gates (the main story lets each one live, be harvested or be used);
//   PARTNER "your Dao Partner", "your partner", "your wife"… applied to another companion (her
//           elevation is the player's choice, not a fact).
// Gated talk options (req.flag) are skipped. Read each hit: many are rumour or conditional.
// Usage: npx tsx scripts/narrative/pathwords.ts [ids…]
import { roster, units, around } from "./lib";

const SONS = ["Lin Feng", "Chu Tianming", "Fang Yi", "Mu Qingyang", "Qin Haoran", "Duan Lie", "Ye Xuan", "Jiang Wuya"];
const FATE = /\b(broke|broken|breaking|dead|died|dies|killed|kill|corpse|grave|buried|cripple[ds]?|crippled|harvest(ed)?|drained|drank his|ate his|empty ring|husk|beggar|ruined|executed|freed|released|spared|let him go)\b/i;
const PARTNER = /\byour (Dao Partner|partner|wife|consort|bride|beloved|first wife|empress)\b/i;

async function main() {
  const only = new Set(process.argv.slice(2));
  const R = roster().filter((r) => !r.male);
  for (const u of await units()) {
    if (only.size && !only.has(u.cid)) continue;
    // pieces: ungated narration plus each option (gated ones dropped)
    const pieces: string[] = u.opts && u.opts.length ? [u.narr, ...u.opts.filter((o) => !o.req?.flag).map((o) => o.text)] : [u.text];
    for (const t of pieces) {
      for (const son of SONS) {
        let i = t.indexOf(son);
        while (i >= 0) {
          const win = t.slice(Math.max(0, i - 80), i + son.length + 80);
          const m = win.match(FATE);
          if (m) { console.log(`SOD\t${u.cid}\t${u.id}\tch${u.chapter}\t${son}~${m[0]}\t${around(t, i, 80)}`); break; }
          i = t.indexOf(son, i + 1);
        }
      }
      const re = new RegExp(PARTNER, "gi");
      let m: RegExpExecArray | null;
      while ((m = re.exec(t))) {
        const win = t.slice(Math.max(0, m.index - 120), m.index + 120);
        const other = R.find((r) => r.id !== u.cid && (r.rx.test(win) || win.includes(r.name.split(" ").slice(-1)[0])));
        if (other) console.log(`PARTNER\t${u.cid}\t${u.id}\t${other.id}\t${around(t, m.index, 90)}`);
      }
    }
  }
}
main();
