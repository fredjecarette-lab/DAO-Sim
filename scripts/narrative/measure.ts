// Session 6 measurements: how much of the text reacts to the player, how locked options explain
// themselves, how long the epilogue is, and how much content each system holds.
// Usage: npx tsx scripts/narrative/measure.ts
import { units, CORE } from "./lib";
import { MAIN_STORY_CHAPTERS, MAIN_STORY_FLAG_META } from "../../src/data/mainStory";
import { EPILOGUE_TEXT } from "../../src/data/consequences/epilogue";
import { COURT_SCENES, JOINT_SCENES, PAIR_ARCS } from "../../src/data/companions";
import { DISPATCH_TEMPLATES } from "../../src/data/storyQuests";
import { DOMAIN_COURTS } from "../../src/data/domains";
import { REACH_OUTS } from "../../src/data/companions/reachOuts";
import { getFlagDisplayName } from "../../src/data/guidedDialogue";
import { createFullCompanionRoster } from "../../src/data/companionsRoster";

const pct = (a: number, b: number) => `${a}/${b} (${b ? Math.round((100 * a) / b) : 0}%)`;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const IDLE = ["realmIndex", "renown", "dread", "influence", "minRenown", "minDread"];
const CHOICE = ["flag", "notFlag"];
const STATS = ["affection", "trust", "awe", "minAffection", "minCorruption"];

const us = await units();
const roster = createFullCompanionRoster() as any[];
const ids = roster.map((c) => c.id);

// ── 1. Talks: reactivity per scene and per option ───────────────────────────────────────────────
function talkStats(filter: (u: any) => boolean, label: string) {
  const talks = us.filter((u) => (u.src === "talk" || u.src === "life") && filter(u));
  let o = 0, oc = 0, oi = 0, os = 0, oa = 0, sc = 0, si = 0, any = 0;
  for (const t of talks) {
    const gateChoice = Boolean(t.gate?.flag || t.gate?.notFlag || t.gate?.waitsFor);
    let c = gateChoice, i = false;
    for (const op of t.opts ?? []) {
      o++;
      const k = Object.keys(op.req ?? {});
      if (k.some((x) => CHOICE.includes(x))) { oc++; c = true; }
      if (k.some((x) => IDLE.includes(x))) { oi++; i = true; }
      if (k.some((x) => STATS.includes(x))) os++;
      if (k.includes("alignment")) { oa++; i = true; }
    }
    if (c) sc++;
    if (i) si++;
    if (c || i) any++;
  }
  console.log(`  ${label}: ${talks.length} talks; remember a choice ${pct(sc, talks.length)}; react to the idle game or path ${pct(si, talks.length)}; either ${pct(any, talks.length)}`);
  console.log(`    options ${o}: choice-gated ${pct(oc, o)}, idle-gated ${pct(oi, o)}, path-gated ${pct(oa, o)}, bond-stat-gated ${pct(os, o)}`);
}
console.log("\n1. Talks");
talkStats((u) => CORE.has(u.cid) && u.src === "talk", "central ten, main talks");
talkStats((u) => CORE.has(u.cid) && u.src === "life", "central ten, life talks");
talkStats((u) => !CORE.has(u.cid), "other 31, all talks");
talkStats(() => true, "all companions");

// ── 2. Locked options: what the player is told ────────────────────────────────────────────────
console.log("\n2. Locked talk options (all are shown, greyed, with a reason)");
const reqKeys: Record<string, number> = {};
const flagNames = new Map<string, string>();
let flagOpts = 0, roadNotTaken = 0;
const setBy = new Map<string, string>(); // flag → talk id that sets it
for (const u of us) for (const op of u.opts ?? []) if (op.flag) setBy.set(op.flag, u.id);
for (const u of us) for (const op of u.opts ?? []) {
  for (const k of Object.keys(op.req ?? {})) reqKeys[k] = (reqKeys[k] ?? 0) + 1;
  const f = op.req?.flag;
  if (f) {
    flagOpts++;
    flagNames.set(f, getFlagDisplayName(f));
    // A callback to a choice made in an earlier talk: if the player chose otherwise, the lock can never open.
    if (setBy.has(f) && setBy.get(f) !== u.id) roadNotTaken++;
  }
}
console.log("  by gate:", JSON.stringify(reqKeys));
console.log(`  flag-gated options: ${flagOpts}; callbacks to a choice in an earlier talk (shown as "Req: <choice>" forever to a player who chose otherwise): ${roadNotTaken}`);
console.log("  sample reasons:", [...flagNames.values()].slice(0, 6).map((n) => `"Req: ${n}"`).join(", "));
let paIdle = 0, paHidden = 0, paAll = 0;
for (const a of PAIR_ARCS) for (const s of a.steps) for (const ch of s.choices) {
  paAll++;
  const r: any = ch.req ?? {};
  if (r.realmIndex !== undefined || r.minRenown !== undefined || r.minDread !== undefined) paIdle++;
  else if (Object.keys(r).length) paHidden++;
}
console.log(`  pair-arc choices: ${paAll}; idle-gated (shown locked with reason) ${paIdle}; other gates (hidden) ${paHidden}`);

// ── 3. Epilogue ───────────────────────────────────────────────────────────────────────────────
console.log("\n3. Epilogue");
const fates = EPILOGUE_TEXT.flagFates as Record<string, string>;
const mainFlags = new Set(Object.keys(MAIN_STORY_FLAG_META));
const fateKeys = Object.keys(fates);
const byComp = new Map<string, string[]>();
const mainFates: string[] = [];
const ownerOf = (f: string) => ids.filter((id) => f.startsWith(id + "_")).sort((a, b) => b.length - a.length)[0];
for (const f of fateKeys) {
  if (mainFlags.has(f)) { mainFates.push(f); continue; }
  const o = ownerOf(f) ?? "(other)";
  byComp.set(o, [...(byComp.get(o) ?? []), f]);
}
const avg = (ks: string[]) => Math.round(ks.reduce((n, k) => n + words(fates[k]), 0) / Math.max(1, ks.length));
console.log(`  flag fates: ${fateKeys.length} (${mainFates.length} main story, ${fateKeys.length - mainFates.length} companion); ~${avg(fateKeys)} words each`);
// Main-story decisions: count choice beats (one flag each).
let decisions = 0;
for (const ch of MAIN_STORY_CHAPTERS as any[]) for (const b of ch.beats) if (b.choices?.some((c: any) => c.setFlag && fates[c.setFlag])) decisions++;
const compChoices = (cid: string) => {
  // one choice per talk/life talk that sets a flag with a fate
  const ts = us.filter((u) => u.cid === cid && (u.opts ?? []).some((o) => o.flag && fates[o.flag]));
  return ts.length;
};
const core = [...CORE];
const coreFates = core.reduce((n, c) => n + compChoices(c), 0);
const typical = decisions + coreFates;
const endingWords = (k: string) => words((EPILOGUE_TEXT.pathIntro as any)[k] ?? "") + words((EPILOGUE_TEXT.closing as any)[k] ?? "");
console.log(`  a full run: ${decisions} main-story fates; the central ten add ${coreFates} if all are bonded through their life talks`);
const realmW = Object.values(EPILOGUE_TEXT.realmFates as Record<string, Record<string, string>>).flatMap((r) => Object.values(r)).map(words);
const endW = us.filter((u) => u.src === "ending").map((u) => words(u.text));
const mean = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length));
const court = 25; // chapter 12 asks for 25 recruited; every recruited companion gets an ending
const total = typical * avg(fateKeys) + 10 * mean(realmW) + court * mean(endW) + endingWords("ending_pen_broken");
console.log(`  typical screen: ${typical} fates (~${avg(fateKeys)} words) + 10 realm fates (~${mean(realmW)}) + ${court} court endings (~${mean(endW)}) + intro and closing = ~${total} words, ~${Math.round(total / 230)} minutes of reading on one scrolling page`);
console.log("  companion fates by owner:", [...byComp.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 12).map(([k, v]) => `${k} ${v.length}`).join(", "));

// ── 4. Main story memory ─────────────────────────────────────────────────────────────────────
console.log("\n4. Main story");
let beats = 0, choiceBeats = 0;
for (const ch of MAIN_STORY_CHAPTERS as any[]) for (const b of ch.beats) { beats++; if (b.choices?.length) choiceBeats++; }
console.log(`  ${MAIN_STORY_CHAPTERS.length} chapters, ${beats} beats, ${choiceBeats} with a choice, ${mainFlags.size} main-story flags; beats whose text reads a flag: 0 (no conditional text in mainStory.ts)`);

// ── 5. Content per system ─────────────────────────────────────────────────────────────────────
console.log("\n5. Content per system");
const count = (src: string) => us.filter((u) => u.src === src).length;
const dispFn = DISPATCH_TEMPLATES.filter((d: any) => typeof d.text === "function" && /storyFlags|flags/.test(String(d.text))).length;
const growth = DOMAIN_COURTS.reduce((n, c: any) => n + (c.growthGreetings?.length ?? 0), 0);
const rows: [string, string, string][] = [
  ["Main talks", `${count("talk")}`, "one per companion per 12 h (SOCIAL_PACING.conversationEveryMs), ~10 per companion"],
  ["Life talks", `${count("life")}`, "after milestone 5, 24–72 h rests"],
  ["Echo talks", `${count("echo")}`, "only after a rebirth"],
  ["Milestones", `${count("milestone")}`, "5 per companion, by affection"],
  ["Bond steps", `${count("bond")}`, "3–5 per companion"],
  ["Moments", `${count("moment")}`, "everyday scenes"],
  ["Living Together", `${count("living")}`, "one activity per companion per real day"],
  ["Reach-outs", `${Object.values(REACH_OUTS).flat().length}`, "up to 4 messages a day across the court"],
  ["Pair arcs", `${PAIR_ARCS.length} arcs, ${PAIR_ARCS.reduce((n, a) => n + a.steps.length, 0)} steps`, "20 h between steps, at most 3 at once"],
  ["Court scenes", `${COURT_SCENES.length}`, "2 whispers a day + 3 observed"],
  ["Joint scenes", `${JOINT_SCENES.length}`, "once each, after milestone 4 with both"],
  ["Dispatches", `${DISPATCH_TEMPLATES.length} (${dispFn} read the player's choices)`, "repeat once all are seen"],
  ["Domain courts", `${DOMAIN_COURTS.length} (${growth} growth greetings)`, "hold court once an hour; one news item per visit"],
];
for (const [a, b, c] of rows) console.log(`  ${a.padEnd(16)} ${b.padEnd(34)} ${c}`);
