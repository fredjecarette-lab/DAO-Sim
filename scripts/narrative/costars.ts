// Companions named where the engine's co-star rule can't hold the scene back.
// The engine (src/data/companions/costars.ts) only reads a talk's stage narration, idle thoughts,
// reach-outs and court scenes, and only matches full names ("Su Qingxue", not "Qingxue"). This
// lists every other place a sect companion (not a domain sovereign) is named:
//   LATER  the co-star's chapter is after the earliest chapter this text can play (a real bug);
//   ALIAS  a talk narrative uses only a short name, so the engine doesn't wait for her;
//   MAYBE  milestones, bond steps, moments and Living Together: she may not have joined.
// Usage: npx tsx scripts/narrative/costars.ts [--later] [ids…]
import { roster, units, around, CORE } from "./lib";

async function main() {
  const args = process.argv.slice(2);
  const laterOnly = args.includes("--later");
  const only = new Set(args.filter((a) => !a.startsWith("--")));
  const R = roster();
  // unambiguous short names: the last word of a two-word name, unless two companions share it
  const last = (n: string) => n.split(" ").slice(-1)[0];
  const count = new Map<string, number>();
  for (const r of R) for (const w of r.full.split(" ")) count.set(w, (count.get(w) ?? 0) + 1);
  const people = R.map((r) => {
    const s = last(r.name);
    const alias = r.name.includes(" ") && count.get(s) === 1 && s.length > 3 && !["Xiao"].includes(s) ? new RegExp(`\\b${s.replace(/'/g, "'")}\\b`) : null;
    return { ...r, alias };
  });
  const tally: Record<string, number> = {};
  for (const u of await units()) {
    if (only.size && !only.has(u.cid)) continue;
    if (["ending", "backstory", "idle", "reach"].includes(u.src)) continue; // engine-gated or epilogue
    for (const p of people) {
      if (p.id === u.cid || p.domain) continue;
      const full = u.text.search(p.rx);
      const al = p.alias ? u.text.search(p.alias) : -1;
      if (full < 0 && al < 0) continue;
      const idx = full >= 0 ? full : al;
      const isTalk = u.src === "talk" || u.src === "life" || u.src === "echo";
      if (isTalk && p.rx.test(u.narr)) continue; // the engine waits for her (full name in the narration)
      let tag: string;
      if (p.chapter > u.chapter) tag = "LATER";
      else if (isTalk && p.alias?.test(u.narr)) tag = "ALIAS";
      else if (isTalk) continue; // option-only mention of someone from an earlier chapter
      else tag = "MAYBE";
      if (laterOnly && tag !== "LATER") continue;
      tally[tag] = (tally[tag] ?? 0) + 1;
      console.log(`${tag}\t${u.cid}${CORE.has(u.cid) ? "*" : ""}\t${u.id}\tch${u.chapter}\t${p.id}(ch${p.chapter})\t${around(u.text, idx, 60)}`);
    }
  }
  console.log(`# ${JSON.stringify(tally)}`);
}
main();
