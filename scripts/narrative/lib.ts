// Shared loader for the narrative sweep scripts: every piece of companion text as a "unit", with
// where it lives, its effective chapter (pack chapter, minChapter, and the afterTalk chain) and its
// gates. Import `units()` and filter; nothing here edits the source.
import { COMPANION_LIVING, COMPANION_MOMENTS, COMPANION_PACKS, COMPANION_TALKS, loadCompanionTalks } from "../../src/data/companions/index";
import { REACH_OUTS } from "../../src/data/companions/reachOuts";
import { ECHO_ARRIVALS } from "../../src/data/companions/index";
import { createFullCompanionRoster } from "../../src/data/companionsRoster";
import { COMPANION_ENDINGS } from "../../src/data/consequences/endings";

export type Src = "talk" | "life" | "echo" | "milestone" | "bond" | "recruit" | "arrival" | "moment" | "living" | "reach" | "idle" | "ending" | "backstory";

export interface Unit {
  cid: string; // companion id
  src: Src;
  id: string; // talk id, "M3", bond step id, moment id…
  chapter: number; // earliest chapter it can play
  minMs: number; // milestones required before it plays
  aff: number; // affection gate
  fade: boolean; // has a fade-to-black option or scene
  narr: string; // narration (stage narrative / scene) — what the co-star rule reads for talks
  text: string; // everything, narration and options
  opts?: { text: string; req?: any; flag?: string }[]; // talk options with their gates
  gate?: any; // a talk's unlock
}

export const CORE = new Set(["linyue", "sutang", "mingyue", "ruoxi", "qingcheng", "waner", "shenlian", "qingxue", "hanfeng", "chilian"]);

let cache: Unit[] | null = null;

export async function units(): Promise<Unit[]> {
  if (cache) return cache;
  await loadCompanionTalks();
  const out: Unit[] = [];
  const optText = (o: any) => [o.label, o.prompt, o.localReply ?? o.reply, o.localThought ?? o.thought].filter(Boolean).join("\n");
  for (const [cid, p] of Object.entries(COMPANION_PACKS) as [string, any][]) {
    const ch = p.chapter ?? 1;
    out.push({ cid, src: "arrival", id: "arrival", chapter: ch, minMs: 0, aff: 0, fade: false, narr: p.arrivalScene, text: p.arrivalScene });
    if (ECHO_ARRIVALS[cid]) out.push({ cid, src: "echo", id: "echo-arrival", chapter: ch, minMs: 0, aff: 0, fade: false, narr: ECHO_ARRIVALS[cid], text: ECHO_ARRIVALS[cid] });
    out.push({ cid, src: "backstory", id: "backstory", chapter: ch, minMs: 0, aff: 0, fade: false, narr: p.backstory, text: [p.bio, p.backstory].join("\n") });
    (p.recruitSteps ?? []).forEach((r: any, i: number) => {
      const t = [r.title, r.desc, r.dialogueLine, r.replyLine, r.innerThought].join("\n");
      out.push({ cid, src: "recruit", id: `recruit${i + 1}`, chapter: ch, minMs: 0, aff: 0, fade: false, narr: t, text: t });
    });
    for (const s of p.bondQuest.steps) {
      const t = [s.title, s.storyPrompt, s.completionReply, s.innerThought].join("\n");
      out.push({ cid, src: "bond", id: s.id, chapter: ch, minMs: 0, aff: s.reqAffection, fade: false, narr: t, text: t });
    }
    for (const m of p.milestones) {
      const t = [m.title, m.subtitle, m.sceneText, m.innerThought, ...(m.options ?? []).map(optText)].join("\n");
      out.push({ cid, src: "milestone", id: `M${m.stageNum}`, chapter: ch, minMs: m.stageNum - 1, aff: m.reqAffection, fade: Boolean(m.isFadeToBlack), narr: m.sceneText, text: t });
    }
    (p.idleThoughts ?? []).forEach((t: string, i: number) => out.push({ cid, src: "idle", id: `idle${i + 1}`, chapter: ch, minMs: 0, aff: 0, fade: false, narr: t, text: t }));
    // talks: effective chapter through the afterTalk chain
    const talks = COMPANION_TALKS[cid] ?? [];
    const byId = new Map(talks.map((t) => [t.id, t]));
    const eff = new Map<string, { ch: number; ms: number }>();
    const effOf = (id: string, depth = 0): { ch: number; ms: number } => {
      if (eff.has(id)) return eff.get(id)!;
      const t = byId.get(id);
      if (!t || depth > 40) return { ch, ms: 0 };
      const prev = t.unlock.afterTalk ? effOf(t.unlock.afterTalk, depth + 1) : { ch, ms: 0 };
      const r = { ch: Math.max(ch, t.unlock.minChapter ?? 0, prev.ch), ms: Math.max(t.unlock.minMilestones ?? 0, prev.ms) };
      eff.set(id, r);
      return r;
    };
    for (const t of talks) {
      const e = effOf(t.id);
      const narr = t.stages.map((s) => s.narrative).join("\n");
      const text = [t.title, narr, ...t.stages.flatMap((s) => s.options.map(optText)), t.conclusion].join("\n");
      const src: Src = t.kind === "echo" ? "echo" : t.kind === "life" || /_life\d/.test(t.id) ? "life" : "talk";
      const opts = t.stages.flatMap((s) => s.options.map((o: any) => ({ text: optText(o), req: o.req, flag: o.setFlag })));
      out.push({ cid, src, id: t.id, chapter: e.ch, minMs: e.ms, aff: t.unlock.minAffection ?? 0, fade: t.stages.some((s) => s.options.some((o) => o.isFadeToBlack)), narr, text, opts, gate: t.unlock } as Unit);
    }
    for (const m of COMPANION_MOMENTS[cid] ?? []) {
      const t = [m.title, m.scene, ...m.options.map(optText)].join("\n");
      out.push({ cid, src: "moment", id: m.id, chapter: Math.max(ch, m.minChapter ?? 0), minMs: (m as any).minMilestones ?? 0, aff: m.minAffection ?? 0, fade: m.options.some((o: any) => o.isFadeToBlack), narr: m.scene, text: t });
    }
    const L: any = COMPANION_LIVING[cid];
    if (L) {
      for (const h of L.hangouts) out.push({ cid, src: "living", id: `hangout:${h.activity}`, chapter: ch, minMs: 0, aff: 0, fade: h.options.some((o: any) => o.isFadeToBlack), narr: h.scene, text: [h.title, h.scene, ...h.options.map(optText)].join("\n") });
      const gates: Record<string, number> = { firstKiss: 2, firstNight: 4, firstOath: 0, kisses: 2, nights: 4, drinks: 0 };
      for (const key of ["firstKiss", "firstNight", "firstOath"]) if (L[key]) out.push({ cid, src: "living", id: key, chapter: ch, minMs: gates[key], aff: 0, fade: L[key].options.some((o: any) => o.isFadeToBlack), narr: L[key].scene, text: [L[key].title, L[key].scene, ...L[key].options.map(optText)].join("\n") });
      for (const key of ["kisses", "nights", "drinks"]) (L[key] ?? []).forEach((v: any, i: number) => out.push({ cid, src: "living", id: `${key}${i + 1}`, chapter: ch, minMs: gates[key], aff: 0, fade: false, narr: v.text, text: [v.title, v.text, v.thought].join("\n") }));
      for (const [k, v] of Object.entries(L.reactions ?? {}) as [string, any][]) out.push({ cid, src: "living", id: `reaction:${k}`, chapter: ch, minMs: 0, aff: 0, fade: false, narr: v.text, text: [v.text, v.thought].join("\n") });
    }
    (REACH_OUTS[cid] ?? []).forEach((n, i) => out.push({ cid, src: "reach", id: `reach${i + 1}@${n.minAffection}`, chapter: Math.max(ch, n.minChapter ?? 0), minMs: 0, aff: n.minAffection, fade: false, narr: n.text, text: [n.text, n.thought].join("\n") }));
  }
  for (const e of COMPANION_ENDINGS) for (const [tier, t] of Object.entries(e.endings)) out.push({ cid: e.companionId, src: "ending", id: `ending:${tier}`, chapter: 12, minMs: 0, aff: 0, fade: false, narr: t as string, text: t as string });
  for (const u of out) if (!u.opts) u.opts = [];
  cache = out;
  return out;
}

/** Companion display names (titles stripped) for name matching, with chapter and domain flag. */
export function roster(): { id: string; name: string; full: string; chapter: number; domain: boolean; male: boolean; rx: RegExp }[] {
  const TITLES = /^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch)\s+/;
  return createFullCompanionRoster().map((c: any) => {
    const full: string = c.name;
    const name = full.replace(TITLES, "");
    const chapter = (COMPANION_PACKS[c.id] as any)?.chapter ?? 1;
    return { id: c.id, name, full, chapter, domain: Boolean(c.staysInDomain), male: c.gender === "male", rx: new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`) };
  });
}

export const short = (s: string, n = 110) => s.replace(/\s+/g, " ").slice(0, n);

/** The sentence around a match, for readable reports. */
export function around(text: string, idx: number, n = 90): string {
  const a = Math.max(0, idx - n), b = Math.min(text.length, idx + n);
  return (a > 0 ? "…" : "") + text.slice(a, b).replace(/\s+/g, " ") + (b < text.length ? "…" : "");
}
