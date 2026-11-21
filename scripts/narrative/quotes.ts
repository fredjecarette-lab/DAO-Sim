// Straight double quotes in prose. The house style is “curly quotes” for speech (bible §2, AUDIT_PLAN).
// Walks every string literal in src/data (a small scanner, as in text-lint.ts), and reports or fixes the prose
// ones that contain a straight " (escaped \" in a double-quoted string, raw " elsewhere).
//
//   npx tsx scripts/narrative/quotes.ts            count per file, plus the strings it can't fix
//   npx tsx scripts/narrative/quotes.ts --fix      rewrite them in place
//
// A quote after the start, a space, *, ( or another opening mark opens (“); after a dash it follows
// the pairing; any other closes (”).
// A string whose result doesn't alternate open/close cleanly is left alone and listed (FIX BY HAND).
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "../..");
const FIX = process.argv.includes("--fix");

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return /\.tsx?$/.test(d.name) ? [p] : [];
  });
}

/** Curl the straight quotes in a piece of prose; null if the result isn't cleanly paired. */
export function curl(text: string): string | null {
  let out = "";
  let open = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c !== '"') { out += c; continue; }
    const prev = i === 0 ? "" : text[i - 1];
    // after a dash the quote can go either way ("Don't—" closes, —"No" opens): follow the pairing
    const opening: boolean = /[—–]/.test(prev) ? !open : prev === "" || /[\s*(\[“‘]/.test(prev);
    if (opening === open) return null; // two openings or two closings in a row
    out += opening ? "“" : "”";
    open = opening;
  }
  if (open) return null;
  // the curled text must also balance with any curly quotes it already had
  const o = (out.match(/“/g) ?? []).length, cl = (out.match(/”/g) ?? []).length;
  return o === cl ? out : null;
}

/**
 * Every string literal's body (raw source between the quotes) with its offsets. In a template the
 * ${…} expressions are blanked to § in `raw` (same length elsewhere is not kept, so `quotes` lists
 * the source offsets of the straight quotes in the static text).
 */
function literals(code: string): { q: string; raw: string; start: number; end: number; quotes: number[] }[] {
  const out: { q: string; raw: string; start: number; end: number; quotes: number[] }[] = [];
  let i = 0;
  while (i < code.length) {
    const ch = code[i];
    if (ch === "/" && code[i + 1] === "/") { while (i < code.length && code[i] !== "\n") i++; continue; }
    if (ch === "/" && code[i + 1] === "*") { i = code.indexOf("*/", i + 2) + 2; continue; }
    if (ch === '"' || ch === "'" || ch === "`") {
      const start = ++i;
      let raw = "";
      const quotes: number[] = [];
      while (i < code.length && code[i] !== ch) {
        if (code[i] === "\\") { if (code[i + 1] === '"') quotes.push(i); raw += code.slice(i, i + 2); i += 2; continue; }
        if (ch === "`" && code[i] === "$" && code[i + 1] === "{") {
          // skip the ${…} expression by balanced braces (it may hold strings and templates of its own)
          let depth = 0;
          i++; // onto the {
          do { if (code[i] === "{") depth++; else if (code[i] === "}") depth--; i++; } while (i < code.length && depth > 0);
          raw += "§";
          continue;
        }
        if (code[i] === '"') quotes.push(i);
        raw += code[i++];
      }
      out.push({ q: ch, raw, start, end: i, quotes });
      i++;
      continue;
    }
    i++;
  }
  return out;
}

const prose = (s: string) => !/=>|\)\.\w+\(/.test(s) && /[A-Za-z]/.test(s) && / /.test(s);

let total = 0;
const manual: string[] = [];
for (const file of walk(path.join(ROOT, "src/data"))) {
  const code = fs.readFileSync(file, "utf8");
  const edits: { start: number; end: number; text: string }[] = [];
  let n = 0;
  for (const lit of literals(code)) {
    const body = lit.q === '"' ? lit.raw.replace(/\\"/g, '"') : lit.raw;
    if (!body.includes('"') || !prose(body)) continue;
    n++;
    const line = code.slice(0, lit.start).split("\n").length;
    const fixed = curl(body);
    if (!fixed) { manual.push(`${path.relative(ROOT, file)}:${line}  ${body.replace(/\s+/g, " ").slice(0, 160)}`); continue; }
    // the curled marks, in order, replace the straight quotes (and their escapes) at their source offsets
    const marks = [...fixed].filter((c, k) => body[k] === '"' && (c === "“" || c === "”"));
    lit.quotes.forEach((pos, k) => edits.push({ start: pos, end: code[pos] === "\\" ? pos + 2 : pos + 1, text: marks[k] }));
  }
  if (n) {
    total += n;
    console.log(`${path.relative(ROOT, file)}: ${n} string(s) with straight quotes${FIX ? `, ${edits.length} fixed` : ""}`);
  }
  if (FIX && edits.length) {
    let out = code;
    for (const e of edits.sort((a, b) => b.start - a.start)) out = out.slice(0, e.start) + e.text + out.slice(e.end);
    fs.writeFileSync(file, out);
  }
}
console.log(`\n${total} string(s) in all.`);
if (manual.length) console.log(`\nFIX BY HAND (${manual.length}):\n` + manual.join("\n"));
