// Milestone 5 against its t10: lists each companion's t10, its effective chapter and gates, and
// whether M5 waits for it (reqTalk). A t10 written as the eve of the ceremony should be heard
// first; only gate M5 on it when t10's chain has no chapter gate later than her own chapter.
// Usage: npx tsx scripts/narrative/eves.ts
import { COMPANION_PACKS } from "../../src/data/companions/index";
import { units } from "./lib";

async function main() {
  const all = await units();
  for (const [id, p] of Object.entries(COMPANION_PACKS) as [string, any][]) {
    const t = all.find((u) => u.cid === id && u.id === `${id}_t10`);
    const m5 = p.milestones.find((m: any) => m.stageNum === 5);
    if (!t) continue;
    const eve = /\b(tomorrow|the eve|night before|before the ceremony)\b/i.test(t.narr);
    console.log(`${m5?.reqTalk ? "✓" : eve ? "·" : " "} ${id}\tch${p.chapter}\tt10 eff ch${t.chapter} aff${t.aff} ms${t.minMs}${eve ? "\teve" : ""}${m5?.reqTalk ? `\tM5 waits for ${m5.reqTalk}` : ""}`);
  }
}
main();
