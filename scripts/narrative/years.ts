// "N years" phrases per companion, with her canon age, so time spans can be checked against the
// bible (§7 ages and timelines). Prints each distinct phrase with its count and first location.
// Usage: npx tsx scripts/narrative/years.ts <id> [id…]
import { COMPANION_PACKS } from "../../src/data/companions/index";
import { units } from "./lib";

const NUM = "(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|\\d[\\d,]*)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine|hundred|thousand))*";
const RX = new RegExp(`\\b(${NUM}) (years?|centuries|century|decades?|winters|summers|springs)\\b`, "gi");

async function main() {
  const ids = process.argv.slice(2);
  const all = await units();
  for (const id of ids) {
    const p: any = COMPANION_PACKS[id];
    const seen = new Map<string, { n: number; where: string }>();
    for (const u of all.filter((x) => x.cid === id)) {
      let m: RegExpExecArray | null;
      const re = new RegExp(RX);
      while ((m = re.exec(u.text))) {
        const k = m[0].toLowerCase();
        const s = seen.get(k) ?? { n: 0, where: `${u.src}:${u.id}` };
        s.n++;
        seen.set(k, s);
      }
    }
    console.log(`\n## ${id} (age ${p?.age}, ${p?.ageText})`);
    for (const [k, v] of [...seen.entries()].sort((a, b) => b[1].n - a[1].n)) console.log(`  ${v.n}\t${k}\t(${v.where})`);
  }
}
main();
