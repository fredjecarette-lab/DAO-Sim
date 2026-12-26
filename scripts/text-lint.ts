// Text lint (`npm run audit:text`): mechanical checks over every player-facing string in
// src/data — the cheap first pass of the narrative audit (docs/AUDIT_PLAN.md).
// It reads the source files with a small string-literal scanner, so nothing in the game has to run.
//
//   npx tsx scripts/text-lint.ts            summary + the first examples of each check
//   npx tsx scripts/text-lint.ts --all      every finding
//
// Checks: doubled words, unbalanced *actions* and “quotes”, straight quotes, spacing around punctuation,
// a missing space after a sentence, leftover placeholders, near-miss spellings of
// companion names, British/American spelling mixes (the house style is British) and menu talk
// that breaks immersion (“Req”, “Quest Ch.”).

import fs from "node:fs";
import path from "node:path";
import { defaultState } from "../src/data/gameData";

const ROOT = path.resolve(import.meta.dirname, "..");
const SHOW_ALL = process.argv.includes("--all");

interface Str {
  file: string;
  line: number;
  text: string;
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return /\.tsx?$/.test(d.name) ? [p] : [];
  });
}

/** Every string literal that looks like prose (has a space and a letter). */
function strings(file: string): Str[] {
  const code = fs.readFileSync(file, "utf8");
  const out: Str[] = [];
  let line = 1;
  let i = 0;
  const push = (text: string, at: number) => {
    if (/[A-Za-z]/.test(text) && / /.test(text) && !/^\/|\.(webp|png|jpg)$/.test(text)) out.push({ file: path.relative(ROOT, file), line: at, text });
  };
  while (i < code.length) {
    const ch = code[i];
    if (ch === "\n") { line++; i++; continue; }
    if (ch === "/" && code[i + 1] === "/") { while (i < code.length && code[i] !== "\n") i++; continue; }
    if (ch === "/" && code[i + 1] === "*") { const e = code.indexOf("*/", i + 2); line += (code.slice(i, e).match(/\n/g) ?? []).length; i = e + 2; continue; }
    if (ch === '"' || ch === "'" || ch === "`") {
      const at = line;
      let text = "";
      i++;
      while (i < code.length && code[i] !== ch) {
        if (code[i] === "\\") { const n = code[i + 1]; text += n === "n" ? "\n" : n; i += 2; continue; }
        if (ch === "`" && code[i] === "$" && code[i + 1] === "{") {
          // Skip the ${…} expression (balanced braces); mark it so checks can ignore it.
          let depth = 0;
          i++;
          do { if (code[i] === "{") depth++; else if (code[i] === "}") depth--; if (code[i] === "\n") line++; i++; } while (i < code.length && depth > 0);
          text += "§";
          continue;
        }
        if (code[i] === "\n") line++;
        text += code[i++];
      }
      i++;
      push(text, at);
      continue;
    }
    i++;
  }
  return out;
}

const all = walk(path.join(ROOT, "src/data")).flatMap(strings);

type Check = { id: string; about: string; test: (s: string) => string | null };

const NAMES = [...new Set(defaultState().companions.map((c) => c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch)\s+/, "")))];
const nameParts = new Set(NAMES.flatMap((n) => n.split(/\s+/)));

function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

const US_UK: [RegExp, string][] = [
  [/\bcolor(s|ed|ful)?\b/i, "colour"],
  [/\banymore\b/i, "any more"],
  [/\bhonor(s|ed|able)?\b/i, "honour"],
  [/\bfavor(s|ed|ite|ites)?\b/i, "favour"],
  [/\barmor(s|ed|y)?\b/i, "armour"],
  [/\bsavior(s)?\b/i, "saviour"],
  [/\bcenter(s|ed)?\b/i, "centre"],
  [/\bdefense(s)?\b/i, "defence"],
  [/\brealiz(e|ed|es|ing)\b/i, "realise"],
  [/\bgray\b/i, "grey"],
  [/\bmold(s|ed|ing)?\b/i, "mould"],
  [/\bjewelry\b/i, "jewellery"],
  [/\btheater\b/i, "theatre"],
  [/\brumor(s|ed)?\b/i, "rumour"],
  [/\bharbor(s|ed)?\b/i, "harbour"],
  [/\bhumor(s|ed|less)?\b/i, "humour"],
  [/\b(vigor|candor|labor|parlor|savor(s|ed|ing)?)\b/i, "vigour, candour, labour, parlour, savour"],
  [/\bplow(s|ed|ing|share|shares)?\b/i, "plough"],
  [/\bgrays\b/i, "greys"],
  [/\bjeweler(s)?\b/i, "jeweller"],
  [/\b(travel|duel)(ed|ing|er|ers|ist|ists)\b/i, "travelled, duelling, duellist"],
  [/\bfulfill(s)?\b/i, "fulfil"],
  [/\bskeptic(al|s)?\b/i, "sceptic"],
  [/\b(recogni|apologi|stabili|memori|scandali|crystalli|harmoni|summari|priori|personali|customi|organi|civili|sympathi|critici|emphasi|tantali|mesmeri|monopoli|weaponi|itemi|agoni|terrori|scrutini|patroni|characteri|immortali|neutrali|energi|visuali)z(e|ed|es|ing)\b/i, "-ise (recognise, apologise…)"],
];

const CHECKS: Check[] = [
  {
    id: "doubled-word",
    about: "The same word twice in a row (“the the”)",
    test: (s) => {
      const m = s.match(/\b([A-Za-z]{2,})\s+\1\b/i);
      // Deliberate stammers and echoes keep a comma or an ellipsis between the words.
      if (!m || /^(no|yes|very|so|ha|ah|oh|that|had|now|go|there|again|more|far|long|on|round|bye)$/i.test(m[1])) return null;
      return m[0];
    },
  },
  {
    id: "asterisks",
    about: "An *action* that never closes (odd number of asterisks)",
    test: (s) => ((s.match(/\*/g) ?? []).length % 2 ? s.slice(0, 70) : null),
  },
  {
    id: "curly-quotes",
    about: "Opening and closing “quotes” don't pair up",
    test: (s) => {
      const o = (s.match(/“/g) ?? []).length;
      const c = (s.match(/”/g) ?? []).length;
      return o !== c ? `${o} open / ${c} close: ${s.slice(0, 60)}` : null;
    },
  },
  {
    id: "straight-quotes",
    about: "Speech in straight \"quotes\" (the house style is “curly”; fix with scripts/narrative/quotes.ts --fix)",
    test: (s) => (/"/.test(s) && !/=>|\)\.\w+\(/.test(s) ? s.slice(0, 70) : null),
  },
  {
    id: "spacing",
    about: "Double space, or a space before , . ! ? ;",
    test: (s) => {
      const m = s.match(/\S {2,}\S|\w [,.!?;](?!\.)/);
      return m ? JSON.stringify(m[0]) : null;
    },
  },
  {
    id: "no-space-after-sentence",
    about: "A sentence runs into the next without a space (“end.Next”)",
    test: (s) => {
      const m = s.match(/[a-z]{2}[.!?][A-Z][a-z]/);
      return m ? m[0] : null;
    },
  },
  {
    id: "placeholder",
    about: "Leftover placeholder or code text",
    test: (s) => {
      const m = s.match(/\b(TODO|TBD|FIXME|lorem|undefined|NaN|null)\b|\{\{|\}\}|\[name\]|\$\{/);
      return m ? m[0] : null;
    },
  },
  {
    id: "player-name",
    about: "The Sovereign's name written out: use {name}, {fullName} or {surname} (it follows character creation)",
    test: (s) => {
      if (s === "Mo Xuanye") return null; // the default name itself
      const m = s.match(/\bXuanye\b|\b(Sect Master|Big Brother|Young Master|Sovereign) Mo\b|\{(Name|fullname|FullName|givenName|firstName|player|playerName|sovereign|Surname|lastName)\}/);
      return m ? m[0] : null;
    },
  },
  {
    id: "name-spelling",
    about: "Looks like a misspelt companion name",
    test: (s) => {
      for (const m of s.matchAll(/\b([A-Z][a-z]+(?:'[a-z]+)?) ([A-Z][a-z]+(?:'[a-z]+)?)\b/g)) {
        const pair = m[0];
        if (NAMES.includes(pair)) continue;
        if (nameParts.has(m[1]) && nameParts.has(m[2])) continue;
        const near = NAMES.find((n) => n.length > 5 && lev(n, pair) === 1);
        if (near) return `${pair} (→ ${near}?)`;
      }
      return null;
    },
  },
  {
    id: "us-spelling",
    about: "American spelling (the house style is British: colour, honour, armour…)",
    test: (s) => {
      for (const [re, uk] of US_UK) {
        const m = s.match(re);
        if (m) return `${m[0]} → ${uk}…`;
      }
      return null;
    },
  },
  {
    id: "em-dash",
    about: "An em dash (the house style has none: use a comma, colon, semicolon or full stop)",
    test: (s) => (/\S\s?—\s?\S/.test(s) ? s.slice(Math.max(0, s.indexOf("—") - 30), s.indexOf("—") + 30) : null),
  },
  {
    id: "straight-quote",
    about: "Dialogue quoted with straight single quotes (the house style uses curly ‘ ’ inside “ ”)",
    test: (s) => {
      const m = s.match(/(?:^|[\s*(“])'([A-Z][^'\n]{1,160}?[,.!?…])'(?=[\s*”),.;:!?]|$)/);
      return m ? m[0].trim() : null;
    },
  },
  {
    id: "game-lingo",
    about: "Menu talk instead of in-world wording (“Req 5♥”, “Quest Ch. II”, “Your turn”): say “at 5♥, after the second chapter of her tale”",
    test: (s) => {
      // “Your turn” is fine in a companion's mouth; only flag it as a bare label.
      if (/^(Your turn|Scene complete)[.!]?$/.test(s.trim())) return s.trim();
      const m = s.match(/\bReq\b|\bQuest Ch\.|\bWin for\b/);
      return m ? m[0] : null;
    },
  },
];

/** Reviewed by hand and correct as written (grammatical doubles, jokes, deliberate wording). */
const REVIEWED: Record<string, string[]> = {
  "doubled-word": ["her her", "for for", "it it", "Tap tap", "Excellent excellent", "is is", "you you", "in in"],
  placeholder: ["Stakes: undefined", "stakes undefined"],
  "name-spelling": ["Mei Yings", "Ruan Ji", "Hua Quing"],
};
const reviewed = (id: string, text: string, hit: string) =>
  (REVIEWED[id] ?? []).some((r) => hit.startsWith(r) || (id === "placeholder" && text.includes(r)));

let total = 0;
for (const c of CHECKS) {
  const hits = all.flatMap((s) => {
    const r = c.test(s.text);
    return r && !reviewed(c.id, s.text, r) ? [`  ${s.file}:${s.line}  ${r}`] : [];
  });
  total += hits.length;
  console.log(`${hits.length === 0 ? "✓" : "✗"} ${c.id}: ${hits.length} — ${c.about}`);
  for (const h of SHOW_ALL ? hits : hits.slice(0, 6)) console.log(h);
  if (!SHOW_ALL && hits.length > 6) console.log(`  … ${hits.length - 6} more (--all)`);
}
// Names (items, gear, sets, perks, keepsakes) sit beside one another on a screen, so they share one apostrophe:
// the curly ’ (“Jade Antler Wanderer's Garb” stood next to “Hua Qian’s Blade”). Wan'er is her name as written.
{
  const re = /\b(?:name|setName)\s*:\s*"([^"\n]*)"/g;
  const hits: string[] = [];
  for (const file of walk(path.join(ROOT, "src/data"))) {
    fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(re))
        if (/[A-Za-z]'[A-Za-z]/.test(m[1].replace(/Wan'er/g, ""))) hits.push(`  ${path.relative(ROOT, file)}:${i + 1}  ${m[1]}`);
    });
  }
  total += hits.length;
  console.log(`${hits.length === 0 ? "✓" : "✗"} name-apostrophe: ${hits.length} — A straight apostrophe in a name (use ’)`);
  for (const h of SHOW_ALL ? hits : hits.slice(0, 6)) console.log(h);
  if (!SHOW_ALL && hits.length > 6) console.log(`  … ${hits.length - 6} more (--all)`);
}
// A phrase set off in straight single quotes in a short UI string (a choice's tag, a label, a title: “Levy a courteous
// 'mountain fog toll'” on the first story event, audit Dec 2026); the house style is curly ‘ ’. The opening quote stands
// after a space or bracket and before a letter, the closing one after a letter and before a space, a stop or the string's
// end, with no other quote between, so apostrophes (Wan'er, the elders' hall, 'tis) never close a pair. (Prose in
// talks and scenes still has many; this guards the short strings shown as UI.)
{
  const re = /\b(?:tag|label|title|subtitle|objectiveLabel|name|hint|desc)\s*:\s*"([^"\n]*)"/g;
  const pair = /(?:^|[\s(\[“—])'([A-Za-z][^'\n“”]{0,60}?[A-Za-z])'(?=[\s”),.;:!?\]]|$)/;
  const hits: string[] = [];
  for (const file of walk(path.join(ROOT, "src/data"))) {
    fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(re)) {
        const hit = m[1].match(pair);
        if (hit) hits.push(`  ${path.relative(ROOT, file)}:${i + 1}  ${hit[0].trim()}`);
      }
    });
  }
  total += hits.length;
  console.log(`${hits.length === 0 ? "✓" : "✗"} scare-quote: ${hits.length} — A phrase in straight single quotes in a tag, label or title (use ‘ ’)`);
  for (const h of SHOW_ALL ? hits : hits.slice(0, 6)) console.log(h);
  if (!SHOW_ALL && hits.length > 6) console.log(`  … ${hits.length - 6} more (--all)`);
}
console.log(`\n${all.length} strings checked, ${total} finding(s).`);
