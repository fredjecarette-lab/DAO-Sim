// Her story read back like a book (components/companions/CompanionBook.tsx): every scene you lived with a
// companion, in the order it happened, each headed by its painting, with your replies and hers, her notes as little
// quotes between the chapters, and the linking prose of data/companionBooks between the parts.
//
// Order: what happened after this feature came in carries a time (GameState.bookLog, recorded by bookEventsBetween);
// what happened before goes first, in story order (the order you heard the talks, with each bond scene, tale chapter,
// wedding and dream placed by the bond it waited for). Your replies come from GameState.talkReplies, or for older talks
// from the chat history still kept; when neither has them, the chapter shows her side alone.

import type { ChatMessage, Companion, GameState } from "../types/game";
import { COMPANION_MOMENTS, COMPANION_TALKS, JOINT_SCENES, getCompanionPack } from "../data/companions";
import { getCompanionBondQuest } from "../data/storyQuests";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { DREAMS, dreamFlag } from "../data/dreams";
import { dreamBeatById } from "./dreams";
import { WEDDING_LINES } from "../data/household";
import { SOVEREIGN_VOWS } from "../data/household/court";
import { getDomainCourtByCompanion } from "../data/domains";
import { COMPANION_BOOKS } from "../data/companionBooks";
import { artFor } from "../data/artRegistry";
import { personalize } from "./playerName";

export type BookBlock =
  | { kind: "prose"; text: string }
  | { kind: "you"; text: string }
  | { kind: "her"; text: string }
  | { kind: "thought"; text: string };

export interface BookChapter {
  key: string;
  /** Small caps over the title: “A talk”, “Bond scene II”, “Her tale · Chapter III”. */
  label: string;
  title: string;
  art?: string;
  /** A 16:9 painting (bond scenes, tales, shared nights); else 4:5. */
  wide?: boolean;
  blocks: BookBlock[];
}

export interface BookQuote {
  key: string;
  text: string;
  thought?: string;
}

export type BookItem = { type: "chapter"; chapter: BookChapter } | { type: "quote"; quote: BookQuote };

export interface BookPartView {
  index: number;
  title: string;
  text?: string;
  items: BookItem[];
}

export interface CompanionBookView {
  title: string;
  prologue?: string;
  parts: BookPartView[];
  /** Her story is complete: her fifth bond scene, her tale and her talks. */
  epilogue?: string;
  chapterCount: number;
}

/** A note she left you (a visit, a note under the door), kept for her book. */
export interface BookNote {
  text: string;
  thought?: string;
  at: number;
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const roman = (n: number) => ROMAN[n - 1] ?? String(n);
const BOOK_NOTE_CAP = 200;

// ------------------------------------------------------------------------------------------------ events

interface BookEvent {
  key: string;
  /** Story order for scenes without a recorded time: the bond each waited for. */
  gate: number;
  /** Ties: tale chapter, then talks, then the bond scene it led to. */
  rank: number;
  seq: number;
  /** The bond scene this event is (closes a part), 1–5. */
  bond?: number;
  build: () => BookChapter | null;
}

const milestoneDefs = (id: string) => getCompanionPack(id)?.milestones ?? [];

/** Every story event of hers that has happened, as keys (also what bookEventsBetween records times for). */
export function bookEventKeys(state: GameState, c: Companion): string[] {
  const id = c.id;
  const keys: string[] = [];
  for (const ep of state.companionStoryProgress?.[id]?.completedEpisodes ?? []) keys.push(`ep:${ep}`);
  for (const m of c.completedMilestones ?? []) keys.push(`bond:${m}`);
  for (let n = 1; n <= (state.companionQuests?.[id] ?? 0); n++) keys.push(`tale:${n}`);
  for (let n = 1; n <= (state.maidenQuests?.[id] ?? 0); n++) keys.push(`court:${n}`);
  const flags = state.storyFlags ?? [];
  if (flags.includes(`pact_${id}`)) keys.push("pact");
  if (DREAMS[id]) for (let s = 0; s <= 5; s++) if (flags.includes(dreamFlag(id, s))) keys.push(`dream:${s}`);
  if (isWed(state, id)) keys.push("wed");
  for (const js of JOINT_SCENES)
    if ((js.hostId === id || js.guestId === id) && (state.sceneLog?.[`joint_${js.id}`]?.count ?? 0) > 0) keys.push(`joint:${js.id}`);
  return keys;
}

function isWed(state: GameState, id: string): boolean {
  const h = state.household;
  return state.storyFlags.includes(`wed_${id}`) || state.storyFlags.includes(`consort_${id}`) || h?.principalId === id || Boolean(h?.consorts?.includes(id));
}

// ------------------------------------------------------------------------------------------------ replies

const norm = (s: string) =>
  personalize(s)
    .replace(/[*“”"‘’']/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .slice(0, 70);

/** Your reply in each part of a talk: recorded, or found in the chat history (older talks). */
function repliesFor(state: GameState, episodeId: string, stages: { options: { id: string; prompt?: string }[] }[], chat: ChatMessage[]): (string | undefined)[] {
  const recorded = state.talkReplies?.[episodeId];
  if (recorded) return stages.map((_, i) => recorded[i]);
  const said = new Set(chat.filter((m) => m.role === "user").map((m) => norm(m.text)));
  return stages.map((st) => st.options.find((o) => o.prompt && said.has(norm(o.prompt)))?.id);
}

// ------------------------------------------------------------------------------------------------ chapters

type Opt = { id: string; prompt?: string; localReply?: string; localThought?: string };
type Stage = { narrative: string; options: Opt[] };

function episodeChapter(state: GameState, c: Companion, epId: string, chat: ChatMessage[]): { chapter: BookChapter; gate: number } | null {
  const talk = (COMPANION_TALKS[c.id] ?? []).find((t) => t.id === epId);
  let stages: Stage[];
  let title: string;
  let conclusion: string | undefined;
  let gate = 0;
  let label = "A talk";
  if (talk) {
    stages = talk.stages as unknown as Stage[];
    title = talk.title;
    conclusion = talk.conclusion;
    gate = talk.unlock.minAffection ?? 0;
    if (talk.kind === "life") {
      label = c.gender === "male" ? "The sworn years" : "Married life";
      gate = 1000;
    } else if (talk.kind === "echo") label = "An echo";
  } else {
    const m = (COMPANION_MOMENTS[c.id] ?? []).find((x) => x.id === epId) ?? dreamBeatById(state, c.id, epId);
    if (!m) return null;
    stages = [{ narrative: m.scene, options: m.options.map((o, i) => ({ id: `${m.id}_o${i}`, prompt: o.prompt, localReply: o.reply, localThought: o.thought })) }];
    title = m.title;
    label = "A moment";
    gate = m.minAffection ?? 0;
    const minMs = (m as { minMilestones?: number }).minMilestones;
    if (minMs) gate = Math.max(gate, (milestoneDefs(c.id)[minMs - 1]?.reqAffection ?? 0) + 0.1);
    if ((m as { stage?: number }).stage !== undefined) gate = 900 + ((m as { stage?: number }).stage ?? 0);
  }
  const replies = repliesFor(state, epId, stages, chat);
  const blocks: BookBlock[] = [];
  stages.forEach((st, i) => {
    blocks.push({ kind: "prose", text: st.narrative });
    const opt = st.options.find((o) => o.id === replies[i]);
    if (opt) {
      if (opt.prompt) blocks.push({ kind: "you", text: opt.prompt });
      if (opt.localReply) blocks.push({ kind: "her", text: opt.localReply });
      if (opt.localThought) blocks.push({ kind: "thought", text: opt.localThought });
    }
  });
  if (conclusion) blocks.push({ kind: "prose", text: conclusion });
  return { chapter: { key: `ep:${epId}`, label, title, art: artFor("talks", epId), blocks: personalizeBlocks(blocks) }, gate };
}

function personalizeBlocks(blocks: BookBlock[]): BookBlock[] {
  return blocks.filter((b) => b.text?.trim()).map((b) => ({ ...b, text: personalize(b.text) }));
}

function chapterOf(key: string, label: string, title: string, blocks: BookBlock[], art?: string, wide = true): BookChapter {
  return { key, label, title, art, wide, blocks: personalizeBlocks(blocks) };
}

// ------------------------------------------------------------------------------------------------ the book

/** Her book as it stands in this save. */
/** A tale chapter's prompt without its task lines ("Bring Dew Grass…", "Fund the network…"): the book keeps the story. */
const TASK_LINE = /^(Bring|Supply|Gather|Fund|Prove|Re-arm|Reinforce|Craft|Brew|Forge|Deliver|Collect|Pay|Buy|You'll need|You will need)\b/;
export function taleProse(prompt: string): string {
  const sentences = prompt.match(/[^.!?…]+(?:[.!?…]+[”’)]*|$)\s*/g) ?? [prompt];
  const kept = sentences.filter((x) => !TASK_LINE.test(x.trim()));
  return (kept.length ? kept : sentences.slice(0, 1)).join("").trim();
}

export function buildCompanionBook(state: GameState, c: Companion): CompanionBookView {
  const id = c.id;
  const he = c.gender === "male";
  const text = COMPANION_BOOKS[id];
  const chat = state.chatHistory?.[id] ?? [];
  const times = state.bookLog?.[id] ?? {};
  const events: BookEvent[] = [];
  const ms = milestoneDefs(id);
  const keys = bookEventKeys(state, c);
  let seq = 0;
  let runningGate = 0;

  for (const key of keys) {
    const [kind, ref] = [key.slice(0, key.indexOf(":") < 0 ? key.length : key.indexOf(":")), key.slice(key.indexOf(":") + 1)];
    seq++;
    if (kind === "ep") {
      const built = episodeChapter(state, c, ref, chat);
      if (!built) continue;
      // Talks were heard in this order: none goes before one heard earlier.
      runningGate = Math.max(runningGate, built.gate);
      events.push({ key, gate: runningGate, rank: 1, seq, build: () => built.chapter });
    } else if (kind === "bond") {
      const m = ms.find((x) => x.id === ref);
      if (!m) continue;
      events.push({
        key,
        gate: m.reqAffection,
        rank: 2,
        seq,
        bond: m.stageNum,
        build: () =>
          chapterOf(key, `${he ? "Brotherhood" : "Bond"} scene ${roman(m.stageNum)}`, m.title, [
            { kind: "prose", text: m.sceneText },
            { kind: "thought", text: m.innerThought },
          ], artFor("milestones", m.id)),
      });
    } else if (kind === "tale") {
      const n = Number(ref);
      const step = getCompanionBondQuest(c, state).steps[n - 1];
      if (!step) continue;
      events.push({
        key,
        gate: step.reqAffection,
        rank: 0,
        seq,
        build: () =>
          chapterOf(key, `${he ? "His" : "Her"} tale · Chapter ${roman(n)}`, step.title.replace(/^[IVXL]+\.\s*/, ""), [
            { kind: "prose", text: taleProse(step.storyPrompt) },
            { kind: "her", text: step.completionReply },
            { kind: "thought", text: step.innerThought },
          ], artFor("tale", `${id}_${n}`) ?? artFor("milestones", `${id}_m${[1, 2, 3, 5][Math.min(3, n - 1)]}`)),
      });
    } else if (kind === "court") {
      const n = Number(ref);
      const q = MAIDEN_QUESTLINES.find((x) => x.companionId === id);
      const step = q?.steps[n - 1];
      if (!q || !step) continue;
      events.push({
        key,
        gate: step.reqAffection,
        rank: 0,
        seq,
        build: () =>
          chapterOf(key, `${q.title} · ${roman(n)}`, step.title.replace(/^[IVXL]+\.\s*/, ""), [
            { kind: "prose", text: step.desc },
            { kind: "prose", text: step.rewardText },
          ], artFor("tale", `${id}_court${n}`)),
      });
    } else if (kind === "pact") {
      const court = getDomainCourtByCompanion(id);
      if (!court) continue;
      events.push({
        key,
        gate: court.pact.req.affection,
        rank: 3,
        seq,
        build: () => chapterOf(key, "The pact", court.pact.name, [{ kind: "prose", text: court.pact.scene }, { kind: "her", text: court.pact.vowLine }], artFor("weddings", `${id}_proposal`), false),
      });
    } else if (kind === "wed") {
      events.push({ key, gate: (ms[4]?.reqAffection ?? 100) + 1, rank: 3, seq, build: () => weddingChapter(state, c) });
    } else if (kind === "dream") {
      const s = Number(ref);
      const d = DREAMS[id];
      if (!d) continue;
      events.push({
        key,
        gate: 800 + s,
        rank: 1,
        seq,
        build: () =>
          s === 0
            ? chapterOf(key, "Her dream", d.title, [{ kind: "prose", text: d.opening }], artFor("dreams", `${id}_told`), false)
            : s < 5
            ? chapterOf(key, `Her dream · ${roman(s)}`, d.steps[s - 1].title, [{ kind: "prose", text: d.steps[s - 1].scene }], artFor("dreams", `${id}_ch${s}`), false)
            : chapterOf(key, "Her dream comes true", d.celebration.title, [
                { kind: "prose", text: d.steps[4].scene },
                { kind: "prose", text: d.celebration.scene },
              ], artFor("dreams", id) ?? artFor("dreams", `${id}_ch5`), false),
      });
    } else if (kind === "joint") {
      const js = JOINT_SCENES.find((j) => j.id === ref);
      if (!js) continue;
      const other = state.companions.find((x) => x.id === (js.hostId === id ? js.guestId : js.hostId));
      events.push({
        key,
        gate: (ms[3]?.reqAffection ?? 80) + 0.5,
        rank: 1,
        seq,
        build: () =>
          chapterOf(key, other ? `A shared night · with ${other.name}` : "A shared night", js.title, [
            { kind: "prose", text: js.invitation },
            { kind: "her", text: js.hostLine },
            { kind: "her", text: js.guestLine },
            { kind: "prose", text: js.scene },
          ], artFor("joint", js.id)),
      });
    }
  }

  // Story order for what came before the book kept times; then what it timed, as it happened.
  const untimed = events.filter((e) => !times[e.key]).sort((a, b) => a.gate - b.gate || a.rank - b.rank || a.seq - b.seq);
  const timed = events.filter((e) => times[e.key]).sort((a, b) => times[a.key] - times[b.key] || a.gate - b.gate || a.rank - b.rank || a.seq - b.seq);
  const ordered = [...untimed, ...timed];

  // Her notes: those kept for the book, then what the visit log and the inbox still hold, without repeats.
  const seen = new Set<string>();
  const notes: (BookNote & { timed: boolean })[] = [];
  const addNote = (n: { text: string; thought?: string; at?: number }) => {
    const k = n.text.trim();
    if (!k || seen.has(k)) return;
    seen.add(k);
    notes.push({ text: n.text, thought: n.thought, at: n.at ?? 0, timed: Boolean(n.at) });
  };
  for (const n of state.bookNotes?.[id] ?? []) addNote(n);
  for (const n of state.visitLog?.[id] ?? []) addNote(n);
  for (const n of state.inbox ?? []) if ((n.kind === "note" || n.kind === "letter") && n.companionId === id) addNote({ text: n.text ?? "", thought: n.thought, at: n.at });
  // When she sought you out (her words that opened a visit).
  for (const m of chat) if (m.isProactive && m.role === "companion") addNote({ text: m.text, thought: m.innerThought, at: m.timestamp });
  for (const t of state.saidNotes?.[id] ?? []) addNote({ text: t });

  // Place each note: a timed one after the last chapter that happened before it (a chapter's time is its recorded time,
  // or for older ones the time its words appear in the chat); an untimed one spread through the older chapters.
  const chatTime = (ev: BookEvent): number | undefined => {
    if (times[ev.key]) return times[ev.key];
    if (ev.key.startsWith("joint:")) return state.sceneLog?.[`joint_${ev.key.slice(6)}`]?.last;
    return undefined;
  };
  const chapterTimes: number[] = [];
  let lastKnown = 0;
  for (const ev of ordered) {
    lastKnown = Math.max(lastKnown, chatTime(ev) ?? 0);
    chapterTimes.push(lastKnown);
  }
  const afterIndex = new Map<number, BookQuote[]>();
  const put = (i: number, q: BookQuote) => afterIndex.set(i, [...(afterIndex.get(i) ?? []), q]);
  const untimedNotes = notes.filter((n) => !n.timed);
  notes.forEach((n, ni) => {
    const q: BookQuote = { key: `note_${ni}`, text: personalize(n.text), thought: n.thought ? personalize(n.thought) : undefined };
    if (n.timed) {
      let i = -1;
      chapterTimes.forEach((t, ci) => {
        if (t && t <= n.at) i = ci;
      });
      if (i < 0 && chapterTimes.every((t) => !t)) i = Math.floor(((ni + 1) / (notes.length + 1)) * ordered.length) - 1;
      put(i, q);
    } else {
      const k = untimedNotes.indexOf(n);
      const span = Math.max(1, untimed.length || ordered.length);
      put(Math.floor(((k + 1) / (untimedNotes.length + 1)) * span) - 1, q);
    }
  });

  // Parts: a bond scene closes its part.
  const parts: BookPartView[] = Array.from({ length: 6 }, (_, i) => ({
    index: i,
    title: text?.parts[i]?.title ?? (i === 0 ? "First meeting" : `After the ${["first", "second", "third", "fourth", "fifth"][i - 1]} bond scene`),
    text: text?.parts[i]?.text ? personalize(text.parts[i].text) : undefined,
    items: [],
  }));
  let part = 0;
  for (const q of afterIndex.get(-1) ?? []) parts[0].items.push({ type: "quote", quote: q });
  ordered.forEach((ev, i) => {
    const chapter = ev.build();
    if (chapter) parts[part].items.push({ type: "chapter", chapter });
    for (const q of afterIndex.get(i) ?? []) parts[part].items.push({ type: "quote", quote: q });
    if (ev.bond) part = Math.min(5, Math.max(part, ev.bond));
  });

  const talks = (COMPANION_TALKS[id] ?? []).filter((t) => t.kind !== "life" && t.kind !== "echo");
  const heard = new Set(state.companionStoryProgress?.[id]?.completedEpisodes ?? []);
  const complete = (c.completedMilestones?.length ?? 0) >= 5 && (state.companionQuests?.[id] ?? 0) >= 4 && talks.every((t) => heard.has(t.id));
  const chapterCount = parts.reduce((s, p) => s + p.items.filter((x) => x.type === "chapter").length, 0);
  return {
    title: text?.title ? personalize(text.title) : `${c.name}`,
    prologue: text?.prologue ? personalize(text.prologue) : undefined,
    parts: parts.filter((p) => p.items.length > 0),
    epilogue: complete && text?.epilogue ? personalize(text.epilogue) : undefined,
    chapterCount,
  };
}

function weddingChapter(state: GameState, c: Companion): BookChapter | null {
  const id = c.id;
  const court = getDomainCourtByCompanion(id);
  if (court && state.storyFlags.includes(`wed_${id}`)) {
    return chapterOf("wed", "The wedding", court.wedding.name, [
      { kind: "prose", text: court.wedding.ceremony },
      { kind: "prose", text: court.wedding.night },
      { kind: "prose", text: court.wedding.morning ?? "" },
    ], artFor("weddings", `${id}_wedding`), false);
  }
  const lines = WEDDING_LINES[id];
  if (!lines) return null;
  const principal = state.household?.principalId === id;
  const vowPath = SOVEREIGN_VOWS.find((v) => state.storyFlags.includes(`household_vow_${v.path}`));
  const yours = principal && vowPath ? vowPath.vow.replace(/\{bride\}/g, c.name) : undefined;
  return chapterOf("wed", principal ? "The wedding" : "Joining the household", principal ? `The wedding of ${c.name}` : `${c.name} joins the household`, [
    ...(principal && lines.proposal ? [{ kind: "prose" as const, text: lines.proposal }] : []),
    ...(yours ? [{ kind: "you" as const, text: yours }] : []),
    { kind: "her", text: principal ? lines.vow : lines.consortVow ?? lines.vow },
    { kind: "prose", text: lines.night },
    { kind: "prose", text: lines.morning },
  ], artFor("weddings", `${id}_wedding`), false);
}

// ------------------------------------------------------------------------------------------------ recording

/**
 * What happened between two states, for the books: the time of each new story event and each new note she left.
 * Returns null when nothing did (the common case: called on every state change).
 */
export function bookEventsBetween(prev: GameState, next: GameState, now = Date.now()): Pick<GameState, "bookLog" | "bookNotes"> | null {
  if (
    prev.companionStoryProgress === next.companionStoryProgress &&
    prev.storyFlags === next.storyFlags &&
    prev.companionQuests === next.companionQuests &&
    prev.maidenQuests === next.maidenQuests &&
    prev.sceneLog === next.sceneLog &&
    prev.household === next.household &&
    prev.visitLog === next.visitLog &&
    prev.inbox === next.inbox &&
    prev.saidNotes === next.saidNotes &&
    prev.chatHistory === next.chatHistory &&
    prev.companions.every((c, i) => next.companions[i] === c || next.companions[i]?.completedMilestones === c.completedMilestones)
  )
    return null;
  let bookLog = next.bookLog;
  let bookNotes = next.bookNotes;
  for (const c of next.companions) {
    const before = prev.companions.find((x) => x.id === c.id);
    if (!before) continue;
    const had = new Set(bookEventKeys(prev, before));
    const fresh = bookEventKeys(next, c).filter((k) => !had.has(k) && !next.bookLog?.[c.id]?.[k]);
    if (fresh.length) {
      bookLog = { ...(bookLog ?? {}), [c.id]: { ...(bookLog?.[c.id] ?? {}), ...Object.fromEntries(fresh.map((k) => [k, now])) } };
    }
    const oldNotes = new Set([
      ...(prev.visitLog?.[c.id] ?? []).map((n) => n.text),
      ...(prev.inbox ?? []).filter((n) => (n.kind === "note" || n.kind === "letter") && n.companionId === c.id).map((n) => n.text ?? ""),
      ...(prev.saidNotes?.[c.id] ?? []),
      ...(prev.chatHistory?.[c.id] ?? []).filter((m) => m.isProactive).map((m) => m.text),
    ]);
    const kept = new Set((bookNotes?.[c.id] ?? []).map((n) => n.text));
    const newNotes: BookNote[] = [
      ...(next.visitLog?.[c.id] ?? []).map((n) => ({ text: n.text, thought: n.thought, at: n.at ?? now })),
      ...(next.inbox ?? []).filter((n) => (n.kind === "note" || n.kind === "letter") && n.companionId === c.id).map((n) => ({ text: n.text ?? "", thought: n.thought, at: n.at ?? now })),
      ...(next.saidNotes?.[c.id] ?? []).map((t) => ({ text: t, at: now })),
      ...(next.chatHistory?.[c.id] ?? []).filter((m) => m.isProactive && m.role === "companion").map((m) => ({ text: m.text, thought: m.innerThought, at: m.timestamp ?? now })),
    ].filter((n) => n.text && !oldNotes.has(n.text) && !kept.has(n.text));
    if (newNotes.length) {
      bookNotes = { ...(bookNotes ?? {}), [c.id]: [...(bookNotes?.[c.id] ?? []), ...newNotes].slice(-BOOK_NOTE_CAP) };
    }
  }
  return bookLog === next.bookLog && bookNotes === next.bookNotes ? null : { bookLog, bookNotes };
}
