// Milestones that may retell an earlier talk in other words. overlap.ts only finds identical
// sentences; this compares the rare content words (words used in at most three of the
// companion's texts: names, objects, places) shared between each milestone and each main talk.
// A high score means "read both": the same props and people usually mean the same scene.
// Usage: npx tsx scripts/narrative/fuzzy.ts [--min N] [ids…]
import { units } from "./lib";

const STOP = new Set("about above after again against already always another because before being below between could didn't doesn't don't every first going little never other people really should something still their there these thing think those though three through today tonight under until while would years without yourself myself herself himself where which whole whose words world heart hands smile laugh looks voice quiet quietly softly sovereign cloudpeak thread threads script heaven".split(" "));

async function main() {
  const args = process.argv.slice(2);
  const mi = args.indexOf("--min");
  const min = mi >= 0 ? Number(args[mi + 1]) : 6;
  const ids = new Set(args.filter((a, i) => !a.startsWith("--") && i !== mi + 1));
  const all = await units();
  const byC = new Map<string, typeof all>();
  for (const u of all) if (!ids.size || ids.has(u.cid)) byC.set(u.cid, [...(byC.get(u.cid) ?? []), u]);
  for (const [cid, us] of byC) {
    const words = (t: string) => new Set((t.toLowerCase().match(/[a-z][a-z'-]{4,}/g) ?? []).filter((w) => !STOP.has(w)));
    const docs = us.filter((u) => ["talk", "milestone", "bond", "life"].includes(u.src)).map((u) => ({ u, w: words(u.text) }));
    const df = new Map<string, number>();
    for (const d of docs) for (const w of d.w) df.set(w, (df.get(w) ?? 0) + 1);
    const ms = docs.filter((d) => d.u.src === "milestone");
    const talks = docs.filter((d) => d.u.src === "talk");
    for (const m of ms) {
      for (const t of talks) {
        const shared = [...m.w].filter((w) => t.w.has(w) && (df.get(w) ?? 0) <= 3);
        if (shared.length >= min) console.log(`${cid}\t${m.u.id}\t${t.u.id}\t${shared.length}\t${shared.slice(0, 14).join(" ")}`);
      }
    }
  }
}
main();
