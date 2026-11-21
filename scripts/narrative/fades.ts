// Lists every main talk (t01–t10) with a fade-to-black option, and its unlock, so the order of
// firsts can be checked (milestone 2 = first kiss, milestone 4 = first night).
// Usage: npx tsx scripts/narrative/fades.ts
import { COMPANION_PACKS, COMPANION_TALKS, loadCompanionTalks } from "../../src/data/companions/index";

async function main() {
  await loadCompanionTalks();
  for (const id of Object.keys(COMPANION_PACKS)) {
    const fades = (COMPANION_TALKS[id] ?? []).filter((t) => /_t\d\d$/.test(t.id) && t.stages.some((s) => s.options.some((o) => o.isFadeToBlack)));
    if (!fades.length) continue;
    const bad = fades.filter((t) => (t.unlock.minMilestones ?? 0) < 4);
    console.log(`${bad.length ? "!" : " "} ${id}: ${fades.map((t) => `${t.id}[minMilestones ${t.unlock.minMilestones ?? 0}]`).join(" ")}`);
  }
}
main();
