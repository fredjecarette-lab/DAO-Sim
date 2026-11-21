// Applies exact text patches and refuses any whose `old` string doesn't occur exactly once.
// Patch file: JSON Lines, one {"file": "src/…", "old": "…", "new": "…", "why": "…"} per line.
// Patches apply in order, so a later patch may match text an earlier one wrote.
// Usage: npx tsx scripts/narrative/apply-patches.ts <patches.jsonl> [--dry]
import { readFileSync, writeFileSync } from "fs";

const [file, flag] = process.argv.slice(2);
if (!file) throw new Error("Usage: apply-patches.ts <patches.jsonl> [--dry]");
const dry = flag === "--dry";
const lines = readFileSync(file, "utf8").split("\n").filter((l) => l.trim() && !l.trim().startsWith("//"));
const files = new Map<string, string>();
let ok = 0, bad = 0;
lines.forEach((line, i) => {
  let p: { file: string; old: string; new: string; why?: string };
  try { p = JSON.parse(line); } catch { console.log(`✗ line ${i + 1}: not JSON`); bad++; return; }
  const src = files.get(p.file) ?? readFileSync(p.file, "utf8");
  const n = src.split(p.old).length - 1;
  if (n !== 1 || !p.old) { console.log(`✗ line ${i + 1} (${p.file}): old found ${n}× — ${p.old.slice(0, 70)}`); bad++; return; }
  files.set(p.file, src.replace(p.old, () => p.new));
  ok++;
});
if (!dry) for (const [f, s] of files) writeFileSync(f, s);
console.log(`${ok} applied${dry ? " (dry run)" : ""}, ${bad} refused`);
if (bad) process.exitCode = 1;
