// Repeated pet phrases per companion: word sequences (4–7 words) that recur across many of the
// same companion's texts. Some are her voice (keep); many are tics that wear thin (trim).
// Usage: npx tsx scripts/narrative/petphrases.ts [--min N] [ids…]
import { units } from "./lib";

async function main() {
  const args = process.argv.slice(2);
  const mi = args.indexOf("--min");
  const min = mi >= 0 ? Number(args[mi + 1]) : 5;
  const ids = new Set(args.filter((a, i) => !a.startsWith("--") && i !== mi + 1));
  const all = await units();
  const by = new Map<string, Map<string, Set<string>>>();
  for (const u of all) {
    if (ids.size && !ids.has(u.cid)) continue;
    if (u.src === "ending") continue;
    const m = by.get(u.cid) ?? new Map<string, Set<string>>();
    by.set(u.cid, m);
    const w = u.text.replace(/\*/g, " ").toLowerCase().match(/[a-z']+/g) ?? [];
    for (let n = 4; n <= 7; n++) for (let i = 0; i + n <= w.length; i++) {
      const g = w.slice(i, i + n).join(" ");
      if (!m.has(g)) m.set(g, new Set());
      m.get(g)!.add(u.id);
    }
  }
  for (const [cid, m] of by) {
    let rows = [...m.entries()].filter(([, s]) => s.size >= min).map(([g, s]) => [g, s.size] as [string, number]);
    // keep the longest phrase of each overlapping family
    rows.sort((a, b) => b[0].length - a[0].length);
    const kept: [string, number][] = [];
    for (const r of rows) if (!kept.some((k) => k[0].includes(r[0]) && k[1] >= r[1])) kept.push(r);
    kept.sort((a, b) => b[1] - a[1]);
    if (kept.length) console.log(`\n## ${cid}\n` + kept.slice(0, 12).map(([g, n]) => `  ${n}\t${g}`).join("\n"));
  }
}
main();
