// The Session 4 checks, run over the world around the companions (lib.ts `worldUnits`): pair arcs,
// court scenes, joint scenes, gathering lines, chapter echoes, domain courts, maiden questlines and
// dispatches. Read each hit; many are letters, rumours or a scene set at the co-star's own home.
//   COSTAR  a companion named who is not in the scene's cast: LATER if her chapter is after the
//           earliest chapter the text can play, MAYBE if she may simply not have joined
//           (domain sovereigns are skipped: they are named by reputation);
//   SOD     a Son of Destiny written as broken, dead, harvested or freed in ungated text;
//   PARTNER "your Dao Partner", "your wife"… next to a companion's name;
//   LATE    a late-plot term before its chapter (the Scribe ch10, the Echoes ch10…);
//   PAST    a look back at a set-piece that can play before its chapter is over;
//   KISS    a kiss in a pair arc, court scene, dispatch or court greeting (none has a milestone
//           gate, so a kiss with the Sovereign must be a near miss);
//   REUNION Ming Yue and Liu Qing together without `bond_mingyue_complete` (bible §7).
// Usage: npx tsx scripts/narrative/world.ts [TAG…] [--src pair,court,…]
import { roster, worldUnits, around } from "./lib";

const SONS = ["Lin Feng", "Chu Tianming", "Fang Yi", "Mu Qingyang", "Qin Haoran", "Duan Lie", "Ye Xuan", "Jiang Wuya"];
const FATE = /\b(broke|broken|dead|died|killed|corpse|grave|buried|cripple[ds]?|crippled|harvest(ed)?|drained|drank his|ate his|empty ring|husk|beggar|ruined|executed|freed|released|spared|let him go)\b/i;
const PARTNER = /\byour (Dao Partner|partner|wife|consort|bride|beloved|first wife|empress)\b/i;
const TERMS: [RegExp, number, string][] = [
  [/\bScribe\b/, 10, "the Scribe"],
  [/\bEchoe?s?\b(?! of)/, 10, "Echoes"],
  [/\bDaughter of Destiny\b/, 10, "Xing Lan's secret"],
  [/\bPen of Heaven\b/, 12, "the Pen as artifact"],
  [/\b(forgave|forgiven|devoured|swallowed) (Patriarch )?Cang\b|\bCang('s)? (fall|flight|fled)\b/, 10, "Cang's fate (ch9_b6)"],
];
const PAST: [RegExp, number][] = [
  [/tournament/i, 2], [/the auction|Lot Forty-One/i, 4], [/Pill Conference|the cauldron (fell|cracked)/i, 5],
  [/frozen lake|the destined duel/i, 6], [/blood trial|Ashfall|Field of Empty Banners/i, 7], [/the eclipse|the coup/i, 8],
  [/Jade Hall|coronation|hall of clocks/i, 9], [/Starfall Court|the nameless page/i, 10], [/Echo war|the Echoes fell/i, 11],
];
const KISS = /\b(kiss(es|ed|ing)?)\b(?![^.]{0,25}\b(hand|knuckles|fingers|palm|brow|forehead|wrist|hilt|blade|cheek)\b)/i;

async function main() {
  const args = process.argv.slice(2);
  const srcArg = args.indexOf("--src");
  const srcs = srcArg >= 0 ? new Set(args[srcArg + 1].split(",")) : null;
  const tags = new Set(args.filter((a, i) => !a.startsWith("--") && (srcArg < 0 || i !== srcArg + 1)));
  const want = (t: string) => !tags.size || tags.has(t);
  const R = roster();
  const count = new Map<string, number>();
  for (const r of R) for (const w of r.full.split(" ")) count.set(w, (count.get(w) ?? 0) + 1);
  const people = R.map((r) => {
    const s = r.name.split(" ").slice(-1)[0];
    const alias = r.name.includes(" ") && count.get(s) === 1 && s.length > 3 && s !== "Xiao" ? new RegExp(`\\b${s}\\b`) : null;
    return { ...r, alias };
  });
  const tally: Record<string, number> = {};
  const hit = (tag: string, u: { src: string; id: string; chapter: number }, what: string, ctx: string) => {
    tally[tag] = (tally[tag] ?? 0) + 1;
    console.log(`${tag}\t${u.src}:${u.id}\tch${u.chapter}\t${what}\t${ctx}`);
  };
  for (const u of await worldUnits()) {
    if (srcs && !srcs.has(u.src)) continue;
    const pieces = [u.narr, ...(u.opts ?? []).filter((o) => !o.req?.flag).map((o) => o.text)];
    if (want("COSTAR")) {
      for (const p of people) {
        if (u.cast.includes(p.id) || p.domain) continue;
        const i = u.text.search(p.rx), j = p.alias ? u.text.search(p.alias) : -1;
        if (i < 0 && j < 0) continue;
        hit("COSTAR", u, `${p.chapter > u.chapter ? "LATER" : "MAYBE"} ${p.id}(ch${p.chapter})`, around(u.text, i >= 0 ? i : j, 60));
      }
    }
    for (const t of pieces) {
      if (want("SOD")) for (const son of SONS) {
        const i = t.indexOf(son);
        if (i < 0) continue;
        const m = t.slice(Math.max(0, i - 80), i + son.length + 80).match(FATE);
        if (m) { hit("SOD", u, `${son}~${m[0]}`, around(t, i, 80)); break; }
      }
      if (want("PARTNER")) {
        const m = t.match(PARTNER);
        if (m) {
          const win = t.slice(Math.max(0, m.index! - 120), m.index! + 120);
          const other = R.find((r) => !r.male && (r.rx.test(win) || win.includes(r.name.split(" ").slice(-1)[0])));
          if (other) hit("PARTNER", u, other.id, around(t, m.index!, 90));
        }
      }
    }
    if (want("LATE") && u.src !== "chapterEcho") for (const [rx, ch, what] of TERMS) {
      const m = u.text.match(rx);
      if (m && u.chapter < ch) hit("LATE", u, `<${ch} ${what}`, around(u.text, m.index!, 80));
    }
    if (want("PAST")) for (const [rx, ch] of PAST) {
      const re = new RegExp(`\\b(after|since|the morning after|the night after|days after|ever since|remember(ed)?)\\b[^.]{0,40}(${rx.source})`, "i");
      const m = u.text.match(re);
      if (m && u.chapter <= ch) hit("PAST", u, `<=${ch}`, around(u.text, m.index!, 80));
    }
    if (want("KISS") && ["pair", "court", "dispatch", "domain", "maiden", "gather"].includes(u.src)) {
      const m = u.text.match(KISS);
      // A later outcome gated on her milestone 2+ (ms_<id>_N, Session 7) has its milestone gate.
      const msGate = /^ms_\w+_[2-5]$/.test(u.flag ?? "");
      if (m && !msGate && !/wedding|pact/.test(u.id)) hit("KISS", u, "", around(u.text, m.index!, 80));
    }
    if (want("REUNION")) {
      const both = ["mingyue", "liuqing"].every((id) => u.cast.includes(id) || R.find((r) => r.id === id)!.rx.test(u.text));
      if (both && u.flag !== "bond_mingyue_complete") hit("REUNION", u, u.flag ?? "no flag", around(u.text, 0, 80));
    }
  }
  console.log(`# ${JSON.stringify(tally)}`);
}
main();
