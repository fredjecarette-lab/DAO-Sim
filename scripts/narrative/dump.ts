// Readable dump of one or more companions' text, for reading audits.
// Usage: npx tsx scripts/narrative/dump.ts <outDir> <id> [id...]
// Writes <id>_1pack.txt (profile, recruitment, bond quest, milestones, idle thoughts),
// <id>_2talks.txt (echo, main and life talks with unlocks, options, gates, flags) and
// <id>_3daily.txt (moments and Living Together).
import { mkdirSync, writeFileSync } from "fs";
import { COMPANION_LIVING, COMPANION_MOMENTS, COMPANION_PACKS, COMPANION_TALKS, loadCompanionTalks } from "../../src/data/companions/index";

async function main() {
  const [out, ...ids] = process.argv.slice(2);
  if (!out || ids.length === 0) throw new Error("Usage: dump.ts <outDir> <id> [id...]");
  mkdirSync(out, { recursive: true });
  await loadCompanionTalks();
  const d = (x: any) => (x ? Object.entries(x).map(([k, v]) => `${k}${(v as number) >= 0 ? "+" : ""}${v}`).join(" ") : "");
  const opt = (o: any) =>
    `  [${o.tone}] ${o.label}${o.req ? "  REQ " + JSON.stringify(o.req) : ""}${o.setFlag ? "  SETFLAG " + o.setFlag : ""}${o.isFadeToBlack ? "  FADE" : ""}  (${d(o.deltas)})\n` +
    `    YOU: ${o.prompt}\n    THEY: ${o.localReply ?? o.reply}\n    THINKS: ${o.localThought ?? o.thought}\n`;
  for (const id of ids) {
    const p: any = COMPANION_PACKS[id];
    if (!p) { console.warn(`No pack for ${id}`); continue; }
    const { milestones, bondQuest, recruitSteps, idleThoughts, ...rest } = p;
    let t = `#### PACK ${id}\n`;
    for (const [k, v] of Object.entries(rest)) t += `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}\n`;
    t += `\n## RECRUIT\n` + (recruitSteps ?? []).map((r: any) => JSON.stringify(r)).join("\n") + "\n";
    t += `\n## BOND QUEST\n` + JSON.stringify(bondQuest, null, 1) + "\n\n## MILESTONES\n";
    for (const m of milestones) {
      const { stageNum, options, ...mr } = m as any;
      t += `\n# M${stageNum} ` + JSON.stringify(mr) + "\n";
      for (const o of options ?? []) t += opt(o);
    }
    t += `\n## IDLE THOUGHTS\n` + (idleThoughts ?? []).map((x: string) => "- " + x).join("\n") + "\n";
    writeFileSync(`${out}/${id}_1pack.txt`, t);
    t = "";
    for (const k of COMPANION_TALKS[id] ?? []) {
      t += `\n######## ${k.id} "${k.title}" kind=${k.kind} unlock=${JSON.stringify(k.unlock)}\n`;
      k.stages.forEach((s, i) => { t += `\n-- S${i + 1}: ${s.narrative}\n`; for (const o of s.options) t += opt(o); });
      t += `CONCLUSION: ${k.conclusion}\n`;
    }
    writeFileSync(`${out}/${id}_2talks.txt`, t);
    t = "";
    for (const m of COMPANION_MOMENTS[id] ?? []) { t += `\n#### ${m.id} "${m.title}" minAff=${m.minAffection ?? 0}\n${m.scene}\n`; for (const o of m.options) t += opt(o); }
    const L: any = COMPANION_LIVING[id];
    if (L) {
      t += `\n\n######## LIVING TOGETHER\n`;
      for (const h of L.hangouts) { t += `\n#### ${h.activity} (${h.feeling}) "${h.title}"\n${h.scene}\n`; for (const o of h.options) t += opt(o); }
      for (const key of ["firstKiss", "firstNight", "firstOath"]) if (L[key]) { t += `\n#### ${key} "${L[key].title}"\n${L[key].scene}\n`; for (const o of L[key].options) t += opt(o); }
      for (const key of ["kisses", "nights", "drinks"]) for (const v of L[key] ?? []) t += `\n# ${key}: "${v.title}" ${v.text}\n  THINKS: ${v.thought}\n`;
      for (const [k, v] of Object.entries(L.reactions)) t += `\n# reaction ${k}: ${(v as any).text}\n  THINKS: ${(v as any).thought}\n`;
    }
    writeFileSync(`${out}/${id}_3daily.txt`, t);
    console.log(`${id}: written to ${out}`);
  }
}
main();
