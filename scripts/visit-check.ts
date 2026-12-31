// Checks a companion's visits (data/visits) against their format: npx tsx scripts/visit-check.ts <companion id> [...].
// The engine tests run the same over everyone.
import { existsSync } from "node:fs";
import { GATHERING_NODES, RESOURCES, SCROLL_RECIPES } from "../src/data/craftingData";
import { CROPS, PILLS } from "../src/data/gameData";
import { DISHES } from "../src/data/skills/recipes";
import type { Tone, VisitWords } from "../src/data/visits/types";
import { placeArtExists } from "./story-check-art";

export const VISIT_SIZE = { maiden: { scenes: 5, topics: 12, favours: 3 }, friend: { scenes: 4, topics: 9, favours: 2 } };
const LEVEL = 50;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const holdsHer = (art: string) => /^realmhall\/.*_(chamber|throne)$/.test(art);

export function checkVisits(v: VisitWords, maiden: boolean): string[] {
  const out: string[] = [];
  const bad = (where: string, what: string) => out.push(`${v.id} ${where}: ${what}`);
  const size = (where: string, s: string, lo: number, hi: number) => {
    const n = words(s);
    if (n < lo || n > hi) bad(where, `${n} words (${lo}-${hi}): “${s.slice(0, 50)}…”`);
  };
  const want = maiden ? VISIT_SIZE.maiden : VISIT_SIZE.friend;
  for (const k of ["scenes", "topics", "favours"] as const) if (v[k].length < want[k]) bad(k, `${v[k].length}, at least ${want[k]}`);
  const place = (where: string, p: { art: string; name: string }) => {
    if (!placeArtExists(p.art)) bad(where, `no painting ${p.art}`);
    if (holdsHer(p.art)) bad(where, `${p.art} already shows her`);
    size(`${where} place`, p.name, 1, 6);
  };
  place("home", v.home);
  const ids = new Set<string>();
  const id = (x: string, prefix: string) => {
    if (!x.startsWith(`${v.id}_${prefix}_`)) bad(x, `id should start with ${v.id}_${prefix}_`);
    if (ids.has(x)) bad(x, "id used twice");
    ids.add(x);
  };
  const answers = (where: string, list: readonly { label: string; tone: Tone; reply: string; later?: string }[], lo: number, hi: number) => {
    list.forEach((a, i) => {
      size(`${where} answer ${i + 1} label`, a.label, 1, 10);
      size(`${where} answer ${i + 1} reply`, a.reply, lo, hi);
      if (a.later) size(`${where} answer ${i + 1} later`, a.later, 6, 38);
    });
    if (new Set(list.map((a) => a.tone)).size < 3) bad(where, "one answer of each tone");
  };
  for (const s of v.scenes) {
    id(s.id, "vs");
    place(s.id, s.place);
    size(s.id, s.find, 40, 130);
    answers(s.id, s.answers, 30, 115);
  }
  if (!v.scenes.some((s) => s.hour !== "night" && !s.when && !s.night)) bad("scenes", "none open by day from the start");
  const byId = new Map(v.topics.map((t) => [t.id, t]));
  for (const t of v.topics) {
    id(t.id, "v");
    size(`${t.id} ask`, t.ask, 2, 12);
    size(`${t.id} line`, t.line, 22, 95);
    if (t.replies.length < 2 || t.replies.length > 3) bad(t.id, `${t.replies.length} replies`);
    t.replies.forEach((r) => {
      size(`${t.id} say`, r.say, 1, 11);
      size(`${t.id} back`, r.back, 12, 75);
      if (r.later) size(`${t.id} later`, r.later, 6, 38);
    });
    if (t.after && (!byId.get(t.after) || t.after === t.id)) bad(t.id, `after ${t.after}: no such topic`);
    if (t.by !== undefined && (!t.after || !byId.get(t.after)?.replies[t.by])) bad(t.id, `by ${t.by}: no such answer`);
  }
  if (v.topics.filter((t) => t.after).length < 2) bad("topics", "at least two that follow another");
  if (v.topics.filter((t) => !t.after && !t.when && !t.night).length < 5) bad("topics", "at least five open from the start");
  if (v.topics.filter((t) => t.replies.some((r) => r.later)).length < Math.floor(v.topics.length / 2)) bad("topics", "half of them should be remembered (later)");
  for (const f of v.favours) {
    id(f.id, "vf");
    size(`${f.id} title`, f.title, 1, 6);
    if ([...f.glyph].length !== 1) bad(f.id, "one character for its seal");
    size(`${f.id} ask`, f.ask, 2, 12);
    size(`${f.id} asked`, f.asked, 50, 150);
    answers(`${f.id} answers`, f.answers, 20, 90);
    answers(`${f.id} thanks`, f.thanks, 20, 100);
    f.made.forEach((m, i) => size(`${f.id} made ${i + 1}`, m, 50, 170));
    size(`${f.id} bring`, f.bring, 2, 6);
    if (f.needs.length < 1 || f.needs.length > 3) bad(f.id, `${f.needs.length} needs`);
    for (const n of f.needs) {
      if (!n.qty || n.qty > 20) bad(f.id, `${n.key}: give a qty of 1-20`);
      size(`${f.id} ${n.key} use`, n.use, 1, 10);
      const known =
        n.kind === "resource" ? n.key in RESOURCES : n.kind === "herb" ? n.key in CROPS : n.kind === "dish" ? DISHES.some((d) => d.id === n.key) : n.kind === "pill" ? PILLS.some((d) => d.key === n.key) : SCROLL_RECIPES.some((d) => d.key === n.key);
      if (!known) bad(f.id, `no ${n.kind} ${n.key}`);
      const lvl =
        n.kind === "resource" ? GATHERING_NODES.find((x) => x.primaryDrop.key === n.key)?.reqLevel ?? 0
        : n.kind === "herb" ? CROPS[n.key as keyof typeof CROPS]?.reqLevel ?? 0
        : n.kind === "dish" ? DISHES.find((d) => d.id === n.key)?.reqLevel ?? 0
        : n.kind === "pill" ? PILLS.find((d) => d.key === n.key)?.reqSkillLevel ?? 0
        : SCROLL_RECIPES.find((d) => d.key === n.key)?.reqSkillLevel ?? 0;
      if (lvl > LEVEL) bad(f.id, `${n.key} asks Lv.${lvl}, over ${LEVEL}`);
    }
    if (f.look && !existsSync(new URL(`../src/art/gemini/looks/${v.id}_${f.look}.webp`, import.meta.url))) bad(f.id, `no painting of ${f.look}`);
  }
  if (!v.favours.some((f) => f.look)) bad("favours", "one of them should end in an outfit (look)");
  for (const [k, list, n, lo, hi] of [["morning", v.hello.morning, 2, 3, 30], ["day", v.hello.day, 3, 3, 30], ["night", v.hello.night, 2, 3, 30], ["back", v.back, 2, 3, 30], ["enough", v.enough, 3, 6, 34], ["bye", v.bye, 4, 2, 20]] as const) {
    if (list.length < n) bad(k, `${list.length}, at least ${n}`);
    for (const s of list) size(k, s, lo, hi);
  }
  return out;
}

if (process.argv[1]?.endsWith("visit-check.ts")) {
  const { DOMAIN_COURTS } = await import("../src/data/domains");
  const maidens = new Set(Object.values(DOMAIN_COURTS).map((d) => d.companionId));
  let n = 0;
  for (const id of process.argv.slice(2)) {
    const v = existsSync(new URL(`../src/data/visits/${id}.ts`, import.meta.url)) ? (Object.values(await import(`../src/data/visits/${id}`))[0] as VisitWords) : undefined;
    const problems = v ? checkVisits(v, maidens.has(id)) : [`${id}: no visits`];
    n += problems.length;
    console.log(problems.length ? problems.join("\n") : `${id}: fine`);
  }
  process.exit(n ? 1 : 0);
}
