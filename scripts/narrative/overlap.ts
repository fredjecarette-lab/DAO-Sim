// Lists talks that repeat a sentence from the same companion's milestone scene or bond-step
// completion reply (a replayed first kiss, first night, ceremony or bond beat).
// Usage: npx tsx scripts/narrative/overlap.ts [id...]
import { COMPANION_PACKS, COMPANION_TALKS, loadCompanionTalks } from "../../src/data/companions/index";

const sents = (s: string) =>
  s.replace(/\*/g, " ").split(/(?<=[.!?”])\s+|[“”]/)
    .map((x) => x.replace(/[^a-zA-Z' ]/g, " ").replace(/\s+/g, " ").trim().toLowerCase())
    .filter((x) => x.split(" ").length >= 6);

async function main() {
  await loadCompanionTalks();
  const only = new Set(process.argv.slice(2));
  let rows = 0;
  for (const [id, p] of Object.entries(COMPANION_PACKS)) {
    if (only.size && !only.has(id)) continue;
    const src: [string, string][] = [];
    for (const m of p.milestones) src.push([`M${m.stageNum}${m.kind === "intimate" ? "(intimate)" : m.kind === "kiss" ? "(kiss)" : ""}`, m.sceneText]);
    for (const s of p.bondQuest.steps) src.push([`bond ${s.id}`, s.completionReply]);
    for (const t of COMPANION_TALKS[id] ?? []) {
      const txt = t.stages.flatMap((s) => [s.narrative, ...s.options.map((o) => `${o.localReply} ${o.localThought}`)]).join(" ");
      const ts = new Set(sents(txt));
      for (const [lab, st] of src) {
        const hit = sents(st).filter((x) => ts.has(x));
        if (!hit.length) continue;
        const fade = t.stages.some((s) => s.options.some((o) => o.isFadeToBlack));
        console.log(`${id}\t${t.id}${fade ? "(FADE)" : ""}\t${lab}\t${hit.length}\t${hit[0].slice(0, 70)}`);
        rows++;
      }
    }
  }
  console.log(`${rows} overlap row(s)`);
}
main();
