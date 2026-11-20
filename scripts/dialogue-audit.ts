// Dialogue & event audit: plays every text-producing system the way a player would and reports
// repetition and jank. Run after adding content:  npx tsx scripts/dialogue-audit.ts
//
// For each system it reports:
//   repeats      how often the player sees something they saw within the last few draws
//   shared       one sentence said by many different companions (name-swapped templates)
//   jank         profile phrases pasted into prose, unfilled placeholders, undefined/NaN,
//                "she/her" written about a male companion

import { defaultState, normalizeState, ENCOUNTERS } from "../src/data/gameData";
import { loadCompanionTalks } from "../src/data/companions";
import { getDynamicConversationBeat, generateProactiveReachOut } from "../src/data/guidedDialogue";
import { generateSpiritWalkEncounter } from "../src/data/spiritWalkData";
import { generateHallPetition } from "../src/data/sectBuildings";
import { pickEligibleDispatch } from "../src/data/storyQuests";
import { buildLocalGatheringTurn, generateSectPulseEvent } from "../src/data/companionsRoster";
import type { Companion, GameState, SectPulseEvent } from "../src/types/game";

const VERBOSE = process.argv.includes("--verbose");
type Sample = { system: string; text: string; who?: string; draw: number };
const samples: Sample[] = [];
const add = (system: string, text: string | undefined, draw: number, who?: string) => {
  if (text && text.trim()) samples.push({ system, text: text.trim(), who, draw });
};

function court(n: number, affection = 66): GameState {
  const s = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const ids = s.companions.filter((c) => !c.staysInDomain).slice(0, n).map((c) => c.id);
  return {
    ...s,
    day: 12,
    realmIndex: 3,
    storyChapterIndex: 4,
    tutorial: { ...s.tutorial, status: "done" },
    companions: s.companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, affection, trust: 50 } : c)),
  };
}

async function main() {
  // ---------------------------------------------------------------- generic conversations (before talks load)
  // Authored talks load lazily; with none loaded, every conversation is a generic "episode".
  {
    const s = court(12);
    for (const c of s.companions.filter((x) => x.recruited)) {
      for (let day = 1; day <= 12; day++) {
        for (let step = 0; step < 3; step++) {
          const b = getDynamicConversationBeat(c, { ...s, day }, [], step);
          add("conversation (generic episodes)", b.sceneNarrative, day, c.id);
          for (const o of b.options) {
            add("conversation options", o.label, day, c.id);
            add("conversation replies", o.localReply, day, c.id);
          }
        }
      }
    }
  }
  await loadCompanionTalks();

  // ---------------------------------------------------------------- Seek Fate (Cultivate)
  for (let i = 0; i < 30; i++) {
    const e = ENCOUNTERS[Math.floor(Math.random() * ENCOUNTERS.length)];
    add("Seek Fate", `${e.title} :: ${e.text}`, i);
  }
  // ---------------------------------------------------------------- Spirit Walk
  {
    const s = court(4);
    for (let i = 0; i < 40; i++) {
      const e = generateSpiritWalkEncounter(s);
      add("Spirit Walk encounters", `${e.title} :: ${e.text}`, i);
    }
  }
  // ---------------------------------------------------------------- companion messages
  {
    let s = court(6);
    for (let i = 0; i < 40; i++) {
      const r = generateProactiveReachOut({ ...s, unreadCompanionIds: [] });
      if (!r) continue;
      add("companion messages", r.text, i, r.companionId);
      add("companion message thoughts", r.innerThought, i, r.companionId);
      s = {
        ...s,
        chatHistory: {
          ...s.chatHistory,
          [r.companionId]: [...(s.chatHistory?.[r.companionId] ?? []), { role: "model", text: r.text } as never],
        },
      };
    }
  }
  // ---------------------------------------------------------------- hall petitions
  {
    const s = court(6);
    for (let i = 0; i < 30; i++) {
      const p = generateHallPetition(s) as unknown as { title?: string; text?: string; plea?: string; summary?: string } | null;
      if (p) add("hall petitions", [p.title, p.plea ?? p.text ?? p.summary].filter(Boolean).join(" :: "), i);
    }
  }
  // ---------------------------------------------------------------- dispatches (rumours)
  {
    let s = court(6);
    for (let i = 0; i < 30; i++) {
      const d = pickEligibleDispatch(s);
      if (!d) break;
      add("story dispatches", `${d.title} :: ${d.text}`, i);
      s = { ...s, seenDispatchIds: [...(s.seenDispatchIds ?? []), d.defId] } as GameState;
    }
  }
  // ---------------------------------------------------------------- living pulse & gatherings (fixed earlier; regression check)
  {
    const s = court(5);
    let events: SectPulseEvent[] = [];
    let log: Record<string, { count: number; last: number }> = {};
    for (let i = 0; i < 25; i++) {
      const ev = generateSectPulseEvent(s.companions, 12, null, 5, [], log, events);
      if (!ev) break;
      add("living pulse", `${ev.title} :: ${ev.summary}`, i);
      ev.dialogueLines?.forEach((l) => add("living pulse lines", l.text, i, l.speakerId));
      events = [{ ...ev, resolved: true }, ...events].slice(0, 10);
      log = { ...log, [ev.sceneKey!]: { count: 1, last: Date.now() } };
    }
    const guests = s.companions.filter((c) => c.recruited).slice(0, 3);
    for (const occ of ["banquet", "hotspring", "council", "tryst"] as const) {
      const hist: string[] = [];
      for (let t = 0; t < 4; t++) {
        const { turn } = buildLocalGatheringTurn(guests, occ, undefined, "neutral", null, hist, t);
        turn.beats.forEach((b) => add(`gathering (${occ})`, b.text, t, b.speakerId));
        hist.push(...turn.beats.map((b) => b.text));
      }
    }
  }

  // ================================================================ analysis
  const all = defaultState().companions;
  const byId = new Map(all.map((c) => [c.id, c]));
  const profilePhrases = all.flatMap((c: Companion) => [...(c.favoriteThings ?? []), ...(c.petPeeves ?? [])]).filter((p) => p && p.length > 12);
  const names = all.map((c) => c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch)\s+/, ""));
  const normalise = (t: string) => names.reduce((acc, n) => acc.split(n).join("{N}"), t).replace(/\d+/g, "#");

  const systems = [...new Set(samples.map((s) => s.system))];
  let problems = 0;
  for (const sys of systems) {
    const xs = samples.filter((s) => s.system === sys);
    const out: string[] = [];
    // repeats: same text again within the next 5 draws
    let rep = 0;
    xs.forEach((x, i) => {
      const window = xs.slice(Math.max(0, i - 5), i);
      if (window.some((w) => w.text === x.text && w.who === x.who)) rep++;
    });
    const distinct = new Set(xs.map((x) => x.text)).size;
    // shared: same normalised sentence for many companions
    const groups = new Map<string, Set<string>>();
    for (const x of xs) if (x.who) groups.set(normalise(x.text), (groups.get(normalise(x.text)) ?? new Set()).add(x.who));
    const shared = [...groups.entries()].filter(([, w]) => w.size >= 4).sort((a, b) => b[1].size - a[1].size);
    // jank
    const jank: string[] = [];
    for (const x of new Set(xs.map((x) => x.text))) {
      if (/\{\w+\}|undefined|NaN|\bnull\b/.test(x)) jank.push(`placeholder/undefined: ${x.slice(0, 90)}`);
      const p = profilePhrases.find((ph) => x.includes(ph));
      if (p) jank.push(`profile phrase pasted in ("${p}"): ${x.slice(0, 90)}`);
    }
    for (const x of xs) {
      const c = x.who ? byId.get(x.who) : undefined;
      if (c?.gender === "male" && /\b(she|her|herself|lady|sister)\b/i.test(x.text) && !/\b(he|his|him)\b/i.test(x.text))
        jank.push(`female words for ${c.name}: ${x.text.slice(0, 90)}`);
    }
    const jankU = [...new Set(jank)];
    const repPct = xs.length ? Math.round((rep / xs.length) * 100) : 0;
    const flag = repPct > 10 || shared.length > 0 || jankU.length > 0;
    if (flag) problems++;
    out.push(`${flag ? "✗" : "✓"} ${sys}: ${xs.length} shown, ${distinct} distinct, ${repPct}% repeats within 5`);
    if (shared.length) out.push(`    shared by many companions: ${shared.length} template(s), worst used by ${shared[0][1].size}: "${shared[0][0].slice(0, 80)}"`);
    for (const j of jankU.slice(0, VERBOSE ? 50 : 4)) out.push(`    ${j}`);
    if (jankU.length > 4 && !VERBOSE) out.push(`    … ${jankU.length - 4} more (--verbose)`);
    console.log(out.join("\n"));
  }
  console.log(`\n${problems} system(s) need attention.`);
}

main();
