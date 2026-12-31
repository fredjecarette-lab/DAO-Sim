// Checks an undertaking (data/undertakings), a companion's talk at work (data/workTalk) and a maiden's pastime
// (data/tables/pastimes) against their formats: npx tsx scripts/story-check.ts <companion id> [...]. The engine tests run
// the same checks over everyone (scripts/test-engine.ts).
import { existsSync } from "node:fs";
import { GATHERING_NODES, RESOURCES, SCROLL_RECIPES } from "../src/data/craftingData";
import { CROPS, PILLS } from "../src/data/gameData";
import { DISHES } from "../src/data/skills/recipes";
import { placeArtExists } from "./story-check-art";
import type { PastimeWords } from "../src/data/tables/friends/types";
import type { TableTalk } from "../src/data/tables/types";
import type { Undertaking, UPage, UScene } from "../src/data/undertakings/types";
import type { WorkWords } from "../src/data/workTalk/types";

/** The highest level a chapter may ask of a gathering or a recipe: a maiden’s six, anyone else’s three. */
export const LEVEL_CAP = { maiden: [30, 37, 42, 49, 56, 63], friend: [30, 38, 46] };
// The realm maidens’ chambers and throne rooms are painted with them in it: she would stand there twice.
const holdsHer = (art: string) => /^realmhall\/.*_(chamber|throne)$/.test(art);
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function checkUndertaking(u: Undertaking, maiden: boolean, ids: ReadonlySet<string>): string[] {
  const out: string[] = [];
  const bad = (where: string, what: string) => out.push(`${u.id} ${where}: ${what}`);
  const size = (where: string, s: string, lo: number, hi: number) => {
    const n = words(s);
    if (n < lo || n > hi) bad(where, `${n} words (${lo}-${hi}): “${s.slice(0, 50)}…”`);
  };
  const cap = maiden ? LEVEL_CAP.maiden : LEVEL_CAP.friend;
  if (u.chapters.length !== cap.length) bad("chapters", `${u.chapters.length}, not ${cap.length}`);
  if (maiden && !u.evening) bad("evening", "missing");
  size("title", u.title, 2, 7);
  size("hook", u.hook, 5, 15);
  // A page may only turn on a question already answered.
  const seen = new Set<string>();
  const page = (where: string, p: UPage, lo: number, hi: number) => {
    for (const s of typeof p === "string" ? [p] : p.say) {
      size(where, s, lo, hi);
      if (s.includes("{nick}") && !(u.nick && seen.has(u.nick.by))) bad(where, "{nick} before it is given");
    }
    if (typeof p !== "string" && !seen.has(p.by)) bad(where, `turns on ${p.by}, not answered yet`);
  };
  const scene = (where: string, s: UScene, ref: string) => {
    if (s.pages.length < 2 || s.pages.length > 4) bad(where, `${s.pages.length} pages`);
    s.pages.forEach((p, i) => page(`${where} page ${i + 1}`, p, 28, 150));
    size(`${where} ask`, s.ask, 4, 60);
    s.answers.forEach((a, i) => {
      size(`${where} answer ${i + 1} label`, a.label, 1, 11);
      size(`${where} answer ${i + 1} reply`, a.reply, 25, 150);
    });
    if (new Set(s.answers.map((a) => a.tone)).size < 2) bad(where, "all three answers in one tone");
    if (s.place && !placeArtExists(s.place.art)) bad(where, `no painting ${s.place.art}`);
    if (s.place && holdsHer(s.place.art)) bad(where, `${s.place.art} already shows her: use another painting (the place may keep its name)`);
    seen.add(ref);
  };
  const talk = (where: string, t: TableTalk) => {
    size(`${where} ${t.id}`, t.line, 12, 62);
    if (t.replies.length < 2 || t.replies.length > 3) bad(where, `${t.replies.length} replies`);
    for (const r of t.replies) {
      size(`${where} ${t.id} say`, r.say, 1, 9);
      size(`${where} ${t.id} back`, r.back, 8, 62);
    }
  };
  if (!placeArtExists(u.place.art)) bad("place", `no painting ${u.place.art}`);
  if (holdsHer(u.place.art)) bad("place", `${u.place.art} already shows her: use another painting (the place may keep its name)`);
  const items = new Set<string>();
  u.chapters.forEach((c, i) => {
    const at = `chapter ${i + 1}`;
    size(`${at} title`, c.title, 1, 6);
    scene(`${at} open`, c.open, `${i + 1}o`);
    if (c.needs.length < 2 || c.needs.length > 4) bad(at, `${c.needs.length} needs`);
    for (const n of c.needs) {
      if (items.has(n.key)) bad(at, `${n.key} asked twice`);
      items.add(n.key);
      size(`${at} ${n.key} use`, n.use, 1, 8);
      const node = GATHERING_NODES.find((x) => x.primaryDrop.key === n.key);
      if (n.kind === "resource" && !(n.key in RESOURCES)) bad(at, `no material ${n.key}`);
      if (n.kind === "resource" && !node && !n.qty) bad(at, `${n.key} has no spot of its own: give a qty`);
      if (n.kind === "herb" && !(n.key in CROPS)) bad(at, `no crop ${n.key}`);
      if (n.kind === "dish" && !DISHES.some((d) => d.id === n.key)) bad(at, `no dish ${n.key}`);
      if (n.kind === "pill" && !PILLS.some((d) => d.key === n.key)) bad(at, `no pill ${n.key}`);
      if (n.kind === "scroll" && !SCROLL_RECIPES.some((d) => d.key === n.key)) bad(at, `no talisman ${n.key}`);
      if (n.kind !== "resource" && !n.qty) bad(at, `${n.key} needs a qty`);
      if (n.qty && n.qty > 12) bad(at, `${n.key}: ${n.qty} is too many`);
      const lvl =
        n.kind === "resource" ? node?.reqLevel ?? 0
        : n.kind === "herb" ? CROPS[n.key as keyof typeof CROPS]?.reqLevel ?? 0
        : n.kind === "dish" ? DISHES.find((d) => d.id === n.key)?.reqLevel ?? 0
        : n.kind === "pill" ? PILLS.find((d) => d.key === n.key)?.reqSkillLevel ?? 0
        : SCROLL_RECIPES.find((d) => d.key === n.key)?.reqSkillLevel ?? 0;
      if (lvl > cap[i]) bad(at, `${n.key} asks Lv.${lvl}, over ${cap[i]}`);
    }
    if (c.beside.minutes < 10 || c.beside.minutes > 40) bad(at, `beside ${c.beside.minutes} minutes`);
    if (!c.asides.length || c.asides.length > 3) bad(at, `${c.asides.length} asides`);
    c.asides.forEach((a, k) => {
      if (a.id !== `${u.id}_u${i + 1}${"abc"[k]}`) bad(at, `aside id ${a.id}`);
      talk(`${at} aside`, a);
    });
    size(`${at} make start`, c.make.start, 8, 40);
    if (c.make.mid.length < 3 || c.make.mid.length > 6) bad(at, `${c.make.mid.length} middle lines`);
    c.make.mid.forEach((m) => size(`${at} make mid`, m, 2, 20));
    for (const k of ["splendid", "fair", "poor"] as const) size(`${at} make ${k}`, c.make[k], 8, 42);
    scene(`${at} close`, c.close, `${i + 1}c`);
  });
  if (u.nick && !seen.has(u.nick.by)) bad("nick", "never answered");
  if (u.evening) scene("evening", u.evening, "eve");
  u.thing.look.forEach((p) => page("thing", p, 4, 60));
  if ([...u.thing.glyph].length !== 1) bad("thing", "one character for its seal");
  if (u.thing.lifts.length !== (maiden ? 2 : 1)) bad("thing", `lifts ${u.thing.lifts.length} crafts`);
  u.ends.forEach((e) => size("ends", e, 15, 55));
  if (u.later.length < (maiden ? 5 : 2)) bad("later", `${u.later.length} talks`);
  for (const { who, talk: t } of u.later) {
    if (!ids.has(who)) bad("later", `nobody called ${who}`);
    if (!t.id.startsWith(`${who}_ul_`)) bad("later", `id ${t.id}`);
    talk("later", t);
  }
  return out;
}

export function checkWorkTalk(w: WorkWords, maiden: boolean): string[] {
  const out: string[] = [];
  const bad = (what: string) => out.push(`${w.id} work talk: ${what}`);
  const size = (where: string, s: string, lo: number, hi: number) => {
    const n = words(s);
    if (n < lo || n > hi) bad(`${where}: ${n} words (${lo}-${hi}): “${s.slice(0, 50)}…”`);
  };
  if (w.threads.length < 2) bad(`${w.threads.length} conversations`);
  for (const t of w.threads) {
    if (!t.id.startsWith(`${w.id}_`) || t.id.includes(":")) bad(`conversation id ${t.id}`);
    if (t.parts.length < (maiden ? 5 : 4)) bad(`${t.id} has ${t.parts.length} parts`);
    t.parts.forEach((p, i) => {
      for (const s of typeof p.line === "string" ? [p.line] : p.line.say) size(`${t.id} part ${i + 1}`, s, 12, 66);
      if (typeof p.line !== "string" && !(p.line.by < i && t.parts[p.line.by].replies.length === 3)) bad(`${t.id} part ${i + 1} turns on part ${p.line.by + 1}, which must come before it and have three replies`);
      if (p.replies.length < 2 || p.replies.length > 3) bad(`${t.id} part ${i + 1}: ${p.replies.length} replies`);
      for (const r of p.replies) {
        size(`${t.id} say`, r.say, 1, 9);
        size(`${t.id} back`, r.back, 8, 72);
      }
    });
  }
  if (w.own.length < 5) bad(`${w.own.length} lines about their own craft`);
  if (Object.keys(w.crafts).length < 6) bad(`${Object.keys(w.crafts).length} other crafts`);
  for (const [k, list] of Object.entries({ own: w.own, crafts: Object.values(w.crafts), find: w.find, level: w.level, late: w.late, early: w.early })) {
    if (list.length < 2) bad(`${k}: ${list.length}`);
    for (const s of list) size(k, s!, 6, 38);
  }
  return out;
}

export function checkPastime(id: string, p: PastimeWords): string[] {
  const out: string[] = [];
  if (p.start.length < 3 || p.mid.length < 6 || p.splendid.length < 2 || p.fair.length < 2 || p.poor.length < 2 || p.talks.length < 5) out.push(`${id} pastime: too few lines`);
  for (const t of p.talks) if (!t.id.startsWith(`${id}_p_`)) out.push(`${id} pastime: id ${t.id}`);
  return out;
}

if (process.argv[1]?.endsWith("story-check.ts")) {
  const { DOMAIN_COURTS } = await import("../src/data/domains");
  const { TABLES } = await import("../src/data/tables");
  const ids = new Set(TABLES.map((t) => t.id));
  const maidens = new Set(Object.values(DOMAIN_COURTS).map((d) => d.companionId));
  let n = 0;
  for (const id of process.argv.slice(2)) {
    const maiden = maidens.has(id);
    const problems: string[] = [];
    const load = async (path: string) => (existsSync(new URL(`../src/data/${path}/${id}.ts`, import.meta.url)) ? Object.values(await import(`../src/data/${path}/${id}`))[0] : undefined);
    const u = (await load("undertakings")) as Undertaking | undefined;
    const w = (await load("workTalk")) as WorkWords | undefined;
    const p = maiden ? ((await load("tables/pastimes")) as PastimeWords | undefined) : undefined;
    problems.push(...(u ? checkUndertaking(u, maiden, ids) : [`${id}: no undertaking`]), ...(w ? checkWorkTalk(w, maiden) : [`${id}: no work talk`]), ...(maiden ? (p ? checkPastime(id, p) : [`${id}: no pastime`]) : []));
    n += problems.length;
    console.log(problems.length ? problems.join("\n") : `${id}: fine`);
  }
  process.exit(n ? 1 : 0);
}
