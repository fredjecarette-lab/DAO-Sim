// Repetition meter for the game's text: what a player keeps meeting twice.
// Reads every string literal in src/data/**/*.ts with a small scanner (nothing in the game runs) and reports
//   (a) sentences and clauses of 6+ words that appear in 3+ different strings, with where;
//   (b) openings (first 4 words) shared by several lines of the same pool (one array literal, one field name);
//   (c) crutch phrases ("for a moment", "a beat", "she swallows", …) by count and by file.
// Usage: npx tsx scripts/narrative/repeats.ts [--top N] [--only <path part>] [--skip a,b] [--min N] [--section a|b|c]
//   --only companions/      measure only files whose path contains this
//   --skip reactionNotes    leave out files whose path contains any of these (comma list)
//   --min 3                 how many strings a clause must appear in (a), or lines must share an opening (b)
//   --summary               print only the three totals (for before/after numbers)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const arg = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const TOP = Number(arg("--top") ?? 40);
const MIN = Number(arg("--min") ?? 3);
const ONLY = arg("--only");
const SKIP = (arg("--skip") ?? "").split(",").filter(Boolean);
const SECTION = arg("--section");
const SUMMARY = args.includes("--summary");

interface Str { file: string; line: number; text: string; pool: string }

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return /\.tsx?$/.test(d.name) ? [p] : [];
  });
}

/** The key before `pos` in `code` if it reads `key:` / `key =` / `"key":` (else ""). */
function keyBefore(code: string, pos: number): string {
  let j = pos - 1;
  while (j >= 0 && /\s/.test(code[j])) j--;
  if (code[j] !== ":" && code[j] !== "=") return "";
  j--;
  while (j >= 0 && /\s/.test(code[j])) j--;
  const end = j + 1;
  if (code[j] === '"' || code[j] === "'") { const q = code[j]; j--; while (j >= 0 && code[j] !== q) j--; return code.slice(j + 1, end - 1); }
  while (j >= 0 && /[\w$]/.test(code[j])) j--;
  return code.slice(j + 1, end);
}

/** Every prose string literal, with its pool: the innermost array it sits in plus its own field name. */
function strings(file: string): Str[] {
  const code = fs.readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file);
  const out: Str[] = [];
  const stack: { ch: string; line: number; key: string }[] = [];
  let line = 1;
  let i = 0;
  while (i < code.length) {
    const ch = code[i];
    if (ch === "\n") { line++; i++; continue; }
    if (ch === "/" && code[i + 1] === "/") { while (i < code.length && code[i] !== "\n") i++; continue; }
    if (ch === "/" && code[i + 1] === "*") { const e = code.indexOf("*/", i + 2); line += (code.slice(i, e).match(/\n/g) ?? []).length; i = e + 2; continue; }
    if (ch === "[" || ch === "{" || ch === "(") { stack.push({ ch, line, key: keyBefore(code, i) }); i++; continue; }
    if (ch === "]" || ch === "}" || ch === ")") { stack.pop(); i++; continue; }
    if (ch === '"' || ch === "'" || ch === "`") {
      const at = line;
      const start = i;
      let text = "";
      i++;
      while (i < code.length && code[i] !== ch) {
        if (code[i] === "\\") { const n = code[i + 1]; text += n === "n" ? "\n" : n; i += 2; continue; }
        if (ch === "`" && code[i] === "$" && code[i + 1] === "{") {
          let depth = 0;
          do { if (code[i] === "{") depth++; else if (code[i] === "}") depth--; if (code[i] === "\n") line++; i++; } while (i < code.length && depth > 0);
          text += "§";
          continue;
        }
        if (code[i] === "\n") line++;
        text += code[i++];
      }
      i++;
      if (/[A-Za-z]/.test(text) && / /.test(text) && !/^\/|\.(webp|png|jpg)$/.test(text)) {
        let arr = -1;
        for (let k = stack.length - 1; k >= 0; k--) if (stack[k].ch === "[") { arr = k; break; }
        const a = arr >= 0 ? stack[arr] : undefined;
        const own = keyBefore(code, start);
        out.push({ file: rel, line: at, text, pool: `${rel}:${a ? `${a.key || "[]"}@${a.line}` : "top"}${own ? "." + own : ""}` });
      }
      continue;
    }
    i++;
  }
  return out;
}

const files = walk(path.join(ROOT, "src/data")).filter((f) => (!ONLY || f.includes(ONLY)) && !SKIP.some((s) => f.includes(s)));
const all = files.flatMap(strings);

const norm = (s: string) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[*“”"_]/g, " ").replace(/\{[a-z]+\}|§/gi, "X").replace(/[^a-z' X]/g, " ").replace(/\s+/g, " ").trim();
const words = (s: string) => (s ? s.split(" ").length : 0);
const where = (xs: Str[]) => [...new Set(xs.map((x) => `${x.file}:${x.line}`))];

// ── (a) clauses that come back ──────────────────────────────────────────────────────────────────
const clauses = new Map<string, Str[]>();
for (const s of all) {
  const seen = new Set<string>();
  const parts = s.text.split(/[.!?…;:\n]+|[,—–]\s|[“”]/);
  for (const p of parts) {
    const n = norm(p);
    if (words(n) < 6 || seen.has(n)) continue;
    seen.add(n);
    clauses.set(n, [...(clauses.get(n) ?? []), s]);
  }
}
const repeated = [...clauses.entries()].filter(([, xs]) => where(xs).length >= MIN).sort((a, b) => where(b[1]).length - where(a[1]).length || words(b[0]) - words(a[0]));

// ── (b) openings shared inside a pool ───────────────────────────────────────────────────────────
const pools = new Map<string, Str[]>();
for (const s of all) pools.set(s.pool, [...(pools.get(s.pool) ?? []), s]);
const openings: { pool: string; open: string; n: number; size: number; at: string[] }[] = [];
for (const [pool, xs] of pools) {
  if (xs.length < MIN) continue;
  const by = new Map<string, Str[]>();
  for (const s of xs) {
    const n = norm(s.text).split(" ").slice(0, 4).join(" ");
    if (words(n) < 4) continue;
    by.set(n, [...(by.get(n) ?? []), s]);
  }
  for (const [open, ys] of by) if (ys.length >= MIN) openings.push({ pool, open, n: ys.length, size: xs.length, at: ys.map((y) => String(y.line)) });
}
openings.sort((a, b) => b.n - a.n);

// ── (c) crutch phrases ──────────────────────────────────────────────────────────────────────────
const CRUTCHES: [string, RegExp][] = [
  ["for a long time / a long time", /\b(for )?a long time\b/gi],
  ["a long moment", /\ba long moment\b/gi],
  ["for a moment", /\bfor a moment\b/gi],
  ["a beat", /\ba beat\b/gi],
  ["something in her/his", /\bsomething in (her|his)\b/gi],
  ["eyes soften", /\b(her|his) (eyes|gaze) soften/gi],
  ["swallows", /\b(she|he) swallows\b/gi],
  ["the corner of her/his mouth", /\bcorners? of (her|his) mouth/gi],
  ["goes very still / goes still", /\bgoes (very )?still\b/gi],
  ["a long pause", /\ba long pause\b/gi],
  ["the ghost of a smile", /\bghost of a smile\b/gi],
  ["barely a whisper", /\bbarely (above )?a whisper\b/gi],
  ["a breath she/he didn't know", /\ba breath (she|he) didn.t know/gi],
  ["something shifts", /\bsomething shifts\b/gi],
  ["nobody/no one has ever", /\b(nobody|no ?one)( has|'s|’s) ever\b/gi],
  ["breath catches", /\bbreath catches\b/gi],
  ["lets out a breath", /\blets out a (slow |long |soft )?breath\b/gi],
  ["a small smile", /\ba small smile\b/gi],
  ["doesn't look away", /\bdoesn[’']t look away\b/gi],
  ["for the first time in", /\bfor the first time in (years|centuries|a long)/gi],
];
const crutch = CRUTCHES.map(([label, re]) => {
  const byFile = new Map<string, number>();
  let n = 0;
  for (const s of all) { const m = s.text.match(re); if (m) { n += m.length; byFile.set(s.file, (byFile.get(s.file) ?? 0) + m.length); } }
  return { label, n, byFile: [...byFile.entries()].sort((a, b) => b[1] - a[1]) };
});

// ── report ──────────────────────────────────────────────────────────────────────────────────────
const totalCrutch = crutch.reduce((t, c) => t + c.n, 0);
const sharedOpenLines = openings.reduce((t, o) => t + o.n, 0);
console.log(`files ${files.length} · strings ${all.length}`);
console.log(`(a) clauses of 6+ words in ${MIN}+ strings: ${repeated.length} (strings touched: ${new Set(repeated.flatMap(([, xs]) => where(xs))).size})`);
console.log(`(b) shared openings (${MIN}+ lines of one pool): ${openings.length} groups, ${sharedOpenLines} lines`);
console.log(`(c) crutch phrases: ${totalCrutch}`);
if (SUMMARY) process.exit(0);

if (!SECTION || SECTION === "a") {
  console.log(`\n── (a) repeated clauses (top ${TOP}) ──`);
  for (const [c, xs] of repeated.slice(0, TOP)) console.log(`${where(xs).length}× “${c}”\n     ${where(xs).slice(0, 6).join("  ")}${where(xs).length > 6 ? " …" : ""}`);
}
if (!SECTION || SECTION === "b") {
  console.log(`\n── (b) shared openings (top ${TOP}) ──`);
  for (const o of openings.slice(0, TOP)) console.log(`${o.n}/${o.size} “${o.open} …”  ${o.pool}  lines ${o.at.slice(0, 8).join(",")}${o.at.length > 8 ? "…" : ""}`);
}
if (!SECTION || SECTION === "c") {
  console.log(`\n── (c) crutch phrases ──`);
  for (const c of crutch.filter((x) => x.n).sort((a, b) => b.n - a.n)) console.log(`${String(c.n).padStart(5)}  ${c.label}   ${c.byFile.slice(0, 5).map(([f, k]) => `${f.replace("src/data/", "")} ${k}`).join(", ")}`);
}
