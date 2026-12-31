// Checks the ties (data/ties) and what is seen of the finished undertakings (data/standing) against their formats:
// npx tsx scripts/tie-check.ts <file> [...] (“tiesA”, “standingA”). The engine tests run the same checks over all.
import { placeArtExists } from "./story-check-art";
import type { Seen, Tie, TiePage } from "../src/data/ties/types";
import type { Standing } from "../src/data/standing/types";
import type { Undertaking } from "../src/data/undertakings/types";

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const holdsHer = (art: string) => /^realmhall\/.*_(chamber|throne)$/.test(art);

export function checkTie(t: Tie, ids: ReadonlySet<string>): string[] {
  const out: string[] = [];
  const bad = (where: string, what: string) => out.push(`${t.id} ${where}: ${what}`);
  const size = (where: string, s: string, lo: number, hi: number) => {
    const n = words(s);
    if (n < lo || n > hi) bad(where, `${n} words (${lo}-${hi}): “${s.slice(0, 50)}…”`);
  };
  const page = (where: string, p: TiePage, lo: number, hi: number, before: number) => {
    for (const s of typeof p === "string" ? [p] : p.say) size(where, s, lo, hi);
    if (typeof p !== "string" && p.by >= before) bad(where, `turns on step ${p.by}, not answered yet`);
  };
  if (!/^tie_[a-z_]+$/.test(t.id)) bad("id", t.id);
  size("title", t.title, 2, 6);
  size("hook", t.hook, 4, 13);
  if (t.cast.length < 2 || t.cast.length > 3 || t.cast.some((c) => !ids.has(c))) bad("cast", t.cast.join());
  if (t.steps.length < 4 || t.steps.length > 5) bad("steps", `${t.steps.length}`);
  if (t.steps[0]?.who !== t.cast[0]) bad("steps", "the first of the cast asks first");
  for (const c of t.cast) if (!t.steps.some((s) => s.who === c)) bad("cast", `${c} is never gone to`);
  let turns = 0;
  t.steps.forEach((s, i) => {
    const at = `step ${i + 1}`;
    if (!t.cast.includes(s.who)) bad(at, `${s.who} is not in the cast`);
    if (i && t.steps[i - 1].who === s.who) bad(at, "the same one twice running");
    if (!placeArtExists(s.place.art) || holdsHer(s.place.art)) bad(at, `no painting to use: ${s.place.art}`);
    size(`${at} wait`, s.wait, 2, 10);
    if ((s.rest ?? 0) > 10) bad(at, "rests too long");
    if (s.pages.length < 1 || s.pages.length > 2) bad(at, `${s.pages.length} pages`);
    s.pages.forEach((p, k) => {
      page(`${at} page ${k + 1}`, p, 45, 135, i);
      if (typeof p !== "string") turns++;
    });
    size(`${at} ask`, s.ask, 4, 50);
    s.answers.forEach((a, k) => {
      size(`${at} answer ${k + 1} label`, a.label, 1, 11);
      size(`${at} answer ${k + 1} reply`, a.reply, 30, 110);
    });
    if (new Set(s.answers.map((a) => a.tone)).size < 2) bad(at, "all three answers in one tone");
  });
  if (turns < 2) bad("pages", "fewer than two turn on an answer");
  const m = t.mark;
  size("mark name", m.name, 1, 7);
  if ([...m.glyph].length !== 1) bad("mark", "one character for its seal");
  if (m.look.length < 2 || m.look.length > 4 || m.look.every((p) => typeof p === "string")) bad("mark", "look: 2-4 pieces, one by an answer");
  m.look.forEach((p) => page("mark look", p, 6, 55, t.steps.length));
  size("mark art", m.art, 30, 95);
  checkSeen(m.seen, ids, bad, size);
  for (const s of m.seen) if (s.by && !(s.by[0] < t.steps.length && s.by[1] < 3)) bad("seen", `by ${s.by}`);
  if (m.seen.filter((s) => s.who.some((w) => !t.cast.includes(w))).length < 2) bad("seen", "fewer than two with outsiders");
  t.ends.forEach((e) => size("ends", e, 15, 55));
  for (const c of t.cast) if (!t.later.some((l) => l.who === c)) bad("later", `nothing from ${c}`);
  for (const { who, talk } of t.later) {
    if (!talk.id.startsWith(`${who}_ti_`)) bad("later", `id ${talk.id}`);
    size(`later ${talk.id}`, talk.line, 12, 62);
    if (talk.replies.length < 2 || talk.replies.length > 3) bad("later", `${talk.id}: ${talk.replies.length} replies`);
    for (const r of talk.replies) {
      size(`${talk.id} say`, r.say, 1, 9);
      size(`${talk.id} back`, r.back, 8, 62);
    }
  }
  return out;
}
function checkSeen(seen: { who: string[]; line: string }[], ids: ReadonlySet<string>, bad: (w: string, x: string) => void, size: (w: string, s: string, lo: number, hi: number) => void) {
  if (seen.length < 4 || seen.length > 6) bad("seen", `${seen.length} lines`);
  if (seen.filter((s) => !(s as Seen).by).length < 2) bad("seen", "fewer than two that are always true");
  for (const s of seen) {
    size("seen", s.line, 10, 52);
    for (const w of s.who) if (!ids.has(w)) bad("seen", `nobody called ${w}`);
  }
}
export function checkStanding(id: string, x: Standing, u: Undertaking, ids: ReadonlySet<string>): string[] {
  const out: string[] = [];
  const bad = (where: string, what: string) => out.push(`${id} standing ${where}: ${what}`);
  const size = (where: string, s: string, lo: number, hi: number) => {
    const n = words(s);
    if (n < lo || n > hi) bad(where, `${n} words (${lo}-${hi}): “${s.slice(0, 50)}…”`);
  };
  checkSeen(x.seen as unknown as Seen[], ids, bad, size);
  if (x.seen.filter((s) => s.who.some((w) => w !== id)).length < 3) bad("seen", "fewer than three with others");
  for (const s of x.seen) {
    if (s.line.includes("{nick}") && !u.nick) bad("seen", "{nick} but none is given");
    if (s.by && s.by[0] !== "eve" && Number(s.by[0][0]) > u.chapters.length) bad("seen", `by ${s.by}`);
  }
  return out;
}

if (process.argv[1]?.endsWith("tie-check.ts")) {
  const { TABLES } = await import("../src/data/tables");
  const { undertakingOf } = await import("../src/data/undertakings");
  const ids = new Set(TABLES.map((t) => t.id));
  let n = 0;
  for (const f of process.argv.slice(2)) {
    const dir = f.startsWith("standing") ? "standing" : "ties";
    const x = Object.values(await import(`../src/data/${dir}/${f}`))[0];
    const problems = dir === "ties" ? (x as Tie[]).flatMap((t) => checkTie(t, ids)) : Object.entries(x as Record<string, Standing>).flatMap(([id, s]) => checkStanding(id, s, undertakingOf(id)!, ids));
    n += problems.length;
    console.log(problems.length ? problems.join("\n") : `${f}: fine`);
  }
  process.exit(n ? 1 : 0);
}
