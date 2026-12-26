// Her story read back like a book (components/companions/CompanionBook.tsx): every scene you lived with a
// companion, in the order it happened, each headed by its painting, with your replies and hers, her notes as little
// quotes between the chapters, and the linking prose of data/companionBooks between the parts.
//
// Order: what happened after this feature came in carries a time (GameState.bookLog, recorded by bookEventsBetween);
// what happened before goes first, in story order (the order you heard the talks, with each bond scene, tale chapter,
// wedding and dream placed by the bond it waited for). Your replies come from GameState.talkReplies, or for older talks
// from the chat history still kept; when neither has them, the chapter shows her side alone.

import { maidenOath } from "../data/domains/oath";
import type { ChatMessage, Companion, GameState } from "../types/game";
import { COMPANION_MOMENTS, COMPANION_TALKS, JOINT_SCENES, PAIR_ARCS, getCompanionPack } from "../data/companions";
import { getCompanionBondQuest, laterText } from "../data/storyQuests";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { DREAMS, dreamFlag } from "../data/dreams";
import { dreamBeatById } from "./dreams";
import { WEDDING_LINES } from "../data/household";
import { SOVEREIGN_VOWS } from "../data/household/court";
import { courtProgress, getDomainCourtByCompanion } from "../data/domains";
import { realmHallOf } from "../data/realmHalls";
import { realmNightsOf } from "../data/realmNights";
import { unwrittenNightOf } from "../data/unwrittenNights";
import { concordScene } from "./concord";
import { BOOK_PLATES, bookPlateId } from "../data/bookArt";
import { CHOICE_PASSAGES, COMPANION_BOOKS, COMPANION_BOOK_EXTRAS, COMPANION_BOOK_FLAVOUR, type BookDesign } from "../data/companionBooks";
import { CONSEQUENCE_BY_FLAG, mendSceneFor } from "./consequences";
import { journalOf, type JournalEntry, type JournalLine } from "./bookJournal";
import { HANGOUTS } from "./livingTogether";
import { boudoirPortraits, nightPaintings, openLooks } from "../data/companionIllustrations";
import { artFor } from "../data/artRegistry";
import { seasonWriting } from "../data/seasons";
import { SEASON_INFO, seasonWeekTime } from "./seasons";
import { personalize } from "./playerName";
import { rumoursOf } from "./rumours";
import { bookEpoch, pictureLook, spineOf, type PictureSource } from "./bookSpine";
import { keepsakeSlotId, workDef } from "./workTogether";

export type BookBlock =
  | { kind: "prose"; text: string }
  | { kind: "you"; text: string }
  | { kind: "her"; text: string }
  | { kind: "thought"; text: string }
  /** Someone else speaking (in her scenes with the court): their name, then the line. */
  | { kind: "say"; who: string; name: string; text: string };

export interface BookChapter {
  key: string;
  /** Small caps over the title: “A talk”, “Bond scene II”, “Her tale · Chapter III”. */
  label: string;
  title: string;
  art?: string;
  /** A 16:9 painting (bond scenes, tales, shared nights); else 4:5. */
  wide?: boolean;
  /** A painting of another shape, shown whole: the Concord's 4:3 scenes, its 3:4 court portraits. */
  shape?: "4:3" | "3:4";
  /** How the chapter is set: a rift or its mending, her scenes with the court, a day together. */
  variant?: "rift" | "mend" | "court" | "together" | "gathering";
  /** Others in the chapter (their small portraits by the title). */
  with?: string[];
  blocks: BookBlock[];
  /** Where its painting comes from: whether it is printed with the book or pasted in (bookSpine.ts pictureLook). */
  artSource?: PictureSource;
  /** A printed painting's plate number in this book. */
  plateNo?: number;
  /** A pasted one's place among the book's pasted things (which way it leans). */
  paste?: number;
  /** When it happened, if the book knows. */
  at?: number;
  /** The book's spine (bookSpine.ts): its date in the world's calendar, and the line carrying you across from the last. */
  dateline?: string;
  bridge?: string;
}

/** How a small thing between chapters came to you, drawn as a piece pasted into the book (CompanionBook.tsx Scrap). */
export type ScrapKind = "letter" | "note" | "visit" | "sought" | "word" | "gift" | "said" | "rumour";

/**
 * What happened between two chapters: how she took a story choice (the book's prose), and the small things pasted in
 * among the pages (her letters, notes, visits, her word after your breakthrough, gifts and her thanks, keepsakes, what
 * the roads said of her), each led in by a line saying how it came.
 */
export type InterludePiece =
  | { kind: "prose"; text: string }
  | { kind: "quote"; lead?: string; text: string; thought?: string; src?: ScrapKind; items?: string[]; paste?: number }
  /** A thing she gave you to keep, as a tag (its picture if painted). */
  | { kind: "keepsake"; lead?: string; name: string; desc: string; art?: string; paste?: number };

export interface BookInterlude {
  key: string;
  pieces: InterludePiece[];
}

/** A full-page painting set between chapters (her in another outfit, a boudoir portrait). */
export interface BookPlate {
  key: string;
  url: string;
  caption: string;
  /** A painting made for her book alone (data/bookArt): drawn full height, with its title; it counts in the Gallery. */
  title?: string;
  /** Where it comes from (printed or pasted: bookSpine.ts pictureLook). */
  source: PictureSource;
  plateNo?: number;
  paste?: number;
}

export type BookItem = { type: "chapter"; chapter: BookChapter } | { type: "interlude"; interlude: BookInterlude } | { type: "plate"; plate: BookPlate };
/** While building: interlude pieces wait to be joined with their neighbours. */
type RawItem = BookItem | { type: "piece"; key: string; piece: InterludePiece };

export interface BookPartView {
  index: number;
  title: string;
  text?: string;
  /** The part's frontispiece: her in another outfit. */
  plate?: BookPlate;
  items: BookItem[];
}

export interface CompanionBookView {
  title: string;
  prologue?: string;
  parts: BookPartView[];
  /** Her story is complete: her fifth bond scene, her tale and her talks. */
  epilogue?: string;
  chapterCount: number;
  /** Her book's own ink, ornament and seal. */
  design?: BookDesign;
  /** A realm maiden's book opens on her realm. */
  cover?: string;
}

/** A note she left you (a visit, a note under the door), kept for her book. */
export interface BookNote {
  text: string;
  thought?: string;
  at: number;
  /** How it came: a visit, a letter or note, her word after a big moment, or she sought you out. */
  src?: NoteSource;
}

export type NoteSource = "visit" | "letter" | "note" | "word" | "sought" | "rumour";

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
  /** When it happened, if the journal says (else bookLog, else story order). */
  at?: number;
  build: () => BookChapter | null;
  /** Instead of one chapter: what it puts in the book (interlude pieces, a chapter and a plate…). */
  items?: () => RawItem[];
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
  for (const arc of PAIR_ARCS)
    if (arc.a === id || arc.b === id) for (let n = 0; n < (state.pairArcs?.[arc.id]?.step ?? 0); n++) keys.push(`arc:${arc.id}:${n}`);
  // The seasons: each Lantern Festival you kept with her, each Season's Eve you shared.
  for (const f of state.seasons?.festivals ?? []) if (f.id === id) keys.push(`lantern:${f.week}`);
  for (const n of state.seasons?.nights ?? []) if (n.id === id) keys.push(`eve:${n.week}`);
  // Side by side at their craft (game/workTogether.ts): each scene, the second with the keepsake you made.
  const worked = state.lifeSkills?.work?.scenes?.[id] ?? 0;
  for (let n = 0; n < worked; n++) keys.push(`work:${n}`);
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
  const art = artFor("talks", epId);
  return { chapter: { key: `ep:${epId}`, label, title, art, blocks: personalizeBlocks(blocks), ...(art ? { artSource: "talk" as const } : {}) }, gate };
}

function personalizeBlocks(blocks: BookBlock[]): BookBlock[] {
  return blocks.filter((b) => b.text?.trim()).map((b) => ({ ...b, text: personalize(b.text) }));
}

function chapterOf(key: string, label: string, title: string, blocks: BookBlock[], art?: string, wide = true, source?: PictureSource): BookChapter {
  return { key, label, title, art, wide, blocks: personalizeBlocks(blocks), ...(art && source ? { artSource: source } : {}) };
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
  const extras = COMPANION_BOOK_EXTRAS[id];
  let seq = 0;
  let runningGate = 0;
  const nameOf = (who: string) => state.companions.find((x) => x.id === who)?.name ?? who;
  // What another companion is to her, told before the first scene of the two of them in her book.
  const tied = new Set<string>();
  const tie = (other: string): BookBlock[] => {
    if (tied.has(other)) return [];
    tied.add(other);
    const t = extras?.ties?.[other];
    return t ? [{ kind: "prose", text: t }] : [];
  };
  const lineBlocks = (lines: JournalLine[] | undefined): BookBlock[] =>
    (lines ?? []).flatMap((l): BookBlock[] => [
      l.who === id ? { kind: "her", text: l.text } : l.who === "you" ? { kind: "you", text: l.text } : { kind: "say", who: l.who, name: l.name ?? nameOf(l.who), text: l.text },
      ...(l.who === id && l.thought ? [{ kind: "thought" as const, text: l.thought }] : []),
    ]);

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
          ], artFor("milestones", m.id), true, "bond"),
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
          ], artFor("tale", `${id}_${n}`) ?? artFor("milestones", `${id}_m${[1, 2, 3, 5][Math.min(3, n - 1)]}`), true, "tale"),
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
          chapterOf(
            key,
            `${q.title} · ${roman(n)}`,
            step.title.replace(/^[IVXL]+\.\s*/, ""),
            // Told as its scene where written (data/domains/oath), else the stage's summary.
            maidenOath(id)?.stages[n - 1]?.length
              ? maidenOath(id)!.stages[n - 1].flatMap((pg) => pg.text.split(/\n\n+/).map((t) => ({ kind: "prose" as const, text: t })))
              : [
                  { kind: "prose", text: step.desc },
                  { kind: "prose", text: step.rewardText },
                ],
            artFor("tale", `${id}_court${n}`),
            true,
            "court"
          ),
      });
    } else if (kind === "pact") {
      const court = getDomainCourtByCompanion(id);
      if (!court) continue;
      events.push({
        key,
        gate: court.pact.req.affection,
        rank: 3,
        seq,
        build: () => chapterOf(key, "The pact", court.pact.name, [{ kind: "prose", text: court.pact.scene }, { kind: "her", text: court.pact.vowLine }], artFor("weddings", `${id}_proposal`), false, "wedding"),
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
            ? chapterOf(key, "Her dream", d.title, [{ kind: "prose", text: d.opening }], artFor("dreams", `${id}_told`), false, "dream")
            : s < 5
            ? chapterOf(key, `Her dream · ${roman(s)}`, d.steps[s - 1].title, [{ kind: "prose", text: d.steps[s - 1].scene }], artFor("dreams", `${id}_ch${s}`), false, "dream")
            : chapterOf(key, "Her dream comes true", d.celebration.title, [
                { kind: "prose", text: d.steps[4].scene },
                { kind: "prose", text: d.celebration.scene },
              ], artFor("dreams", id) ?? artFor("dreams", `${id}_ch5`), false, "dream"),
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
            ...(other ? tie(other.id) : []),
            { kind: "prose", text: js.invitation },
            { kind: "her", text: js.hostLine },
            { kind: "her", text: js.guestLine },
            { kind: "prose", text: js.scene },
          ], artFor("joint", js.id), true, "night"),
      });
    } else if (kind === "arc") {
      const [arcId, nStr] = ref.split(":");
      const n = Number(nStr);
      const arc = PAIR_ARCS.find((x) => x.id === arcId);
      const step = arc?.steps[n];
      if (!arc || !step) continue;
      const other = arc.a === id ? arc.b : arc.a;
      const ch = step.choices[state.pairArcs?.[arc.id]?.choices?.[n] ?? -1];
      const last = n === arc.steps.length - 1;
      events.push({
        key,
        gate: Math.max(arc.minAffection ?? 0, step.req?.minAffection ?? 0),
        rank: 1,
        seq,
        build: () => ({
          ...chapterOf(key, `${arc.title} · ${roman(n + 1)}`, step.title, [
            ...(n === 0 ? tie(other) : []),
            { kind: "prose", text: step.scene },
            ...(ch ? [{ kind: "you" as const, text: ch.label }, { kind: "prose" as const, text: laterText(ch.outcome, ch.outcomeAfter, state.storyFlags) }] : []),
            ...(last ? [{ kind: "prose" as const, text: arc.epilogue }] : []),
          ], artFor("arcs", `${arc.id}_${n + 1}`) ?? artFor("arcs", arc.id), true, "arc"),
          variant: "court",
          with: [other],
        }),
      });
    }
  }

  // Side by side at their craft: the scene, and after the second the keepsake you made together, kept between the
  // pages like the lantern's (the log's find gives its time when the book has none).
  const work = workDef(id);
  for (const key of keys) {
    const [kind, ref] = key.split(":");
    if (kind !== "work" || !work) continue;
    const n = Number(ref);
    const scene = work.scenes[n];
    if (!scene) continue;
    const slot = keepsakeSlotId(id);
    const made = n >= 1 && (state.collection?.got?.[slot] ?? 0) > 0;
    const foundAt = made ? state.collection?.finds?.find((x) => x.id === slot)?.at : undefined;
    events.push({
      key,
      gate: 0,
      rank: 1,
      seq: ++seq,
      at: foundAt,
      build: () => null,
      items: () => [
        { type: "chapter", chapter: chapterOf(key, "Side by side", scene.title, [{ kind: "prose", text: scene.text }]) },
        ...(made
          ? [
              {
                type: "piece" as const,
                key: `${key}_keepsake`,
                piece: {
                  kind: "keepsake" as const,
                  lead: "Made together.",
                  name: personalize(work.keepsake.name),
                  desc: personalize(work.keepsake.line),
                  art: artFor("keepsakes", id, true),
                },
              },
            ]
          : []),
      ],
    });
  }

  // The seasons' chapters (game/seasons.ts): the lanterns, then her nights seeing a season in.
  for (const key of keys) {
    const [kind, ref] = key.split(":");
    if (kind !== "lantern" && kind !== "eve") continue;
    const week = Number(ref);
    const w = seasonWriting(id);
    if (!w) continue;
    if (kind === "lantern") {
      const rec = state.seasons?.festivals?.find((f) => f.week === week && f.id === id);
      if (!rec) continue;
      const f = w.festival;
      const wish = f.wishes[rec.wish];
      events.push({
        key,
        gate: 0,
        rank: 1,
        seq: ++seq,
        at: rec.at ?? seasonWeekTime(week, 6),
        build: () => null,
        items: () => [
          {
            type: "chapter",
            chapter: chapterOf(key, "The Lantern Festival", f.title, [
              ...f.pages.map((x) => ({ kind: "prose" as const, text: x })),
              { kind: "prose", text: f.ask },
              ...(wish ? [{ kind: "you" as const, text: wish.label }, { kind: "prose" as const, text: wish.reply }] : []),
              { kind: "prose", text: f.close },
            ], artFor("lantern", id), true, "season"),
          },
          // The keepsake from her lantern night, kept as a tag between the pages.
          {
            type: "piece",
            key: `${key}_keepsake`,
            piece: { kind: "keepsake", lead: `${he ? "He" : "She"} gave you something to keep.`, name: personalize(f.keepsake.name), desc: personalize(f.keepsake.desc), art: artFor("keepsakes", `lantern_${id}`, true) },
          },
        ],
      });
    } else {
      const rec = state.seasons?.nights?.find((n) => n.week === week && n.id === id);
      const night = rec ? w.nights?.[rec.season] : undefined;
      if (!rec || !night) continue;
      const answer = rec.answer !== undefined ? night.answers[rec.answer] : undefined;
      const [front, back] = [artFor("boudoir", `${id}_${rec.season}_1`), artFor("boudoir", `${id}_${rec.season}_2`)];
      const label = `${SEASON_INFO[rec.season].name}’s Eve`;
      events.push({
        key,
        gate: 0,
        rank: 1,
        seq: ++seq,
        at: rec.at ?? seasonWeekTime(week, 1),
        build: () => null,
        items: () => [
          {
            type: "chapter",
            chapter: chapterOf(key, label, night.title, [
              ...night.pages.map((x) => ({ kind: "prose" as const, text: x })),
              { kind: "prose", text: night.ask },
              ...(answer ? [{ kind: "you" as const, text: answer.label }, { kind: "prose" as const, text: answer.reply }] : []),
              { kind: "prose", text: night.close },
            ], front, false, "season"),
          },
          ...(back ? [{ type: "plate" as const, plate: { key: `${key}_plate`, url: back, caption: label, source: "season" as const } }] : []),
          ...dawnPlate(key, artFor("boudoir", `${id}_${rec.season}_dawn`), label, "season"),
        ],
      });
    }
  }

  // What the journal kept: the story choices that moved her, rifts and their mending, gifts, days together, her
  // scenes with the court, gatherings. Amends wait for the mending they led to; gifts given in a row go together.
  const journalEvents = bookFromJournal(state, c, withRealmBackfill(state, c, journalOf(state, id)), { tie, lineBlocks, nameOf, he });
  for (const ev of journalEvents) events.push({ ...ev, seq: ++seq });

  // Story order for what came before the book kept times; then what it timed, as it happened.
  const timeOf = (e: BookEvent) => e.at ?? times[e.key];
  const untimed = events.filter((e) => !timeOf(e)).sort((a, b) => a.gate - b.gate || a.rank - b.rank || a.seq - b.seq);
  const timed = events.filter((e) => timeOf(e)).sort((a, b) => timeOf(a)! - timeOf(b)! || a.gate - b.gate || a.rank - b.rank || a.seq - b.seq);
  const ordered = [...untimed, ...timed];

  // Her notes: those kept for the book, then what the visit log and the inbox still hold, without repeats. Her word
  // after a big moment is told from the journal (which knows the moment), so it is not repeated here.
  const seen = new Set<string>(journalOf(state, id).flatMap((e) => (e.k === "word" ? [e.text.trim()] : [])));
  const notes: (BookNote & { timed: boolean })[] = [];
  const addNote = (n: { text: string; thought?: string; at?: number; src?: NoteSource }) => {
    const k = n.text.trim();
    if (!k || seen.has(k)) return;
    seen.add(k);
    notes.push({ text: n.text, thought: n.thought, at: n.at ?? 0, src: n.src, timed: Boolean(n.at) });
  };
  for (const n of state.bookNotes?.[id] ?? []) addNote(n);
  for (const n of state.visitLog?.[id] ?? []) addNote({ ...n, src: "visit" });
  for (const n of state.inbox ?? []) if ((n.kind === "note" || n.kind === "letter") && n.companionId === id) addNote({ text: n.text ?? "", thought: n.thought, at: n.at, src: n.kind === "letter" ? "letter" : "note" });
  // When she sought you out (her words that opened a visit).
  for (const m of chat) if (m.isProactive && m.role === "companion") addNote({ text: m.text, thought: m.innerThought, at: m.timestamp, src: "sought" });
  for (const t of state.saidNotes?.[id] ?? []) addNote({ text: t, src: "word" });
  // What the roads said of her (game/rumours.ts): the people's telling of her coming, her wedding, her seal, her turn.
  for (const r of rumoursOf(state, 400)) {
    const parts = r.key.split(":");
    if (/^(arrival|wedding|office|unwritten)$/.test(parts[0]) && parts[parts.length - 1] === id && r.road) addNote({ text: r.road, at: r.at, src: "rumour" });
  }

  // Place each note: a timed one after the last chapter that happened before it (a chapter's time is its recorded time,
  // or for older ones the time its words appear in the chat); an untimed one spread through the older chapters.
  const chatTime = (ev: BookEvent): number | undefined => {
    if (timeOf(ev)) return timeOf(ev);
    if (ev.key.startsWith("joint:")) return state.sceneLog?.[`joint_${ev.key.slice(6)}`]?.last;
    return undefined;
  };
  const chapterTimes: number[] = [];
  let lastKnown = 0;
  for (const ev of ordered) {
    lastKnown = Math.max(lastKnown, chatTime(ev) ?? 0);
    chapterTimes.push(lastKnown);
  }
  const afterIndex = new Map<number, RawItem[]>();
  const put = (i: number, item: RawItem) => afterIndex.set(i, [...(afterIndex.get(i) ?? []), item]);
  const untimedNotes = notes.filter((n) => !n.timed);
  const leads = leadIns(he);
  notes.forEach((n, ni) => {
    const item: RawItem = {
      type: "piece",
      key: `note_${ni}`,
      piece: { kind: "quote", lead: pickLead(leads[n.src ?? "word"], ni), text: personalize(n.text), thought: n.thought ? personalize(n.thought) : undefined, src: n.src ?? "word" },
    };
    if (n.timed) {
      let i = -1;
      chapterTimes.forEach((t, ci) => {
        if (t && t <= n.at) i = ci;
      });
      if (i < 0 && chapterTimes.every((t) => !t)) i = Math.floor(((ni + 1) / (notes.length + 1)) * ordered.length) - 1;
      put(i, item);
    } else {
      const k = untimedNotes.indexOf(n);
      const span = Math.max(1, untimed.length || ordered.length);
      put(Math.floor(((k + 1) / (untimedNotes.length + 1)) * span) - 1, item);
    }
  });

  // Parts: a bond scene closes its part.
  const parts: BookPartView[] = Array.from({ length: 6 }, (_, i) => ({
    index: i,
    title: text?.parts[i]?.title ?? (i === 0 ? "First meeting" : `After the ${["first", "second", "third", "fourth", "fifth"][i - 1]} bond scene`),
    text: text?.parts[i]?.text ? personalize(text.parts[i].text) : undefined,
    items: [],
  }));
  // Each part after the first opens on her in another outfit (once you are friends; court dress once she is raised).
  const looks = openLooks(c);
  parts.forEach((p, i) => {
    const look = i > 0 ? looks[(i - 1) % Math.max(1, looks.length)] : undefined;
    if (look) p.plate = { key: `look_${i}`, url: look.url, caption: look.label, source: "look" };
  });
  let part = 0;
  const raw: RawItem[][] = parts.map(() => []);
  raw[0].push(...(afterIndex.get(-1) ?? []));
  ordered.forEach((ev, i) => {
    const at = timeOf(ev);
    if (ev.items) raw[part].push(...ev.items().map((it) => (it.type === "chapter" && at ? { ...it, chapter: { ...it.chapter, at } } : it)));
    else {
      const chapter = ev.build();
      if (chapter) raw[part].push({ type: "chapter", chapter: at ? { ...chapter, at } : chapter });
    }
    raw[part].push(...(afterIndex.get(i) ?? []));
    if (ev.bond) part = Math.min(5, Math.max(part, ev.bond));
  });
  // What happened between two chapters reads as one passage.
  parts.forEach((p, i) => {
    for (const it of raw[i]) {
      if (it.type !== "piece") p.items.push(it);
      else {
        const last = p.items[p.items.length - 1];
        if (last?.type === "interlude") last.interlude.pieces.push(it.piece);
        else p.items.push({ type: "interlude", interlude: { key: it.key, pieces: [it.piece] } });
      }
    }
  });

  // Her book's own paintings (data/bookArt): one tied to a moment stands right after its chapter once that moment is in
  // the book (bookArt/types.ts `after`); the rest close their part once you have read that far.
  const anchors = bookAnchors(parts, ms.map((m) => m.id));
  for (const spec of BOOK_PLATES[id] ?? []) {
    const url = artFor("books", bookPlateId(id, spec.n));
    if (!url) continue;
    const plate: BookItem = { type: "plate", plate: { key: `book_${spec.n}`, url, caption: personalize(spec.caption), title: spec.title, source: "book" } };
    if (spec.after) {
      if (spec.after === "open") {
        if (parts[0].items.length) parts[0].items.unshift(plate);
        continue;
      }
      const at = anchors.get(spec.after);
      if (!at) continue;
      const items = parts[at.part].items;
      let i = items.indexOf(at.item) + 1;
      while (items[i]?.type === "plate") i++;
      items.splice(i, 0, plate);
    } else {
      const p = parts[spec.part];
      if (p && p.items.some((x) => x.type === "chapter")) p.items.push(plate);
    }
  }

  const talks = (COMPANION_TALKS[id] ?? []).filter((t) => t.kind !== "life" && t.kind !== "echo");
  const heard = new Set(state.companionStoryProgress?.[id]?.completedEpisodes ?? []);
  const complete = (c.completedMilestones?.length ?? 0) >= 5 && (state.companionQuests?.[id] ?? 0) >= 4 && talks.every((t) => heard.has(t.id));
  const chapterCount = parts.reduce((s, p) => s + p.items.filter((x) => x.type === "chapter").length, 0);
  // A part with only its frontispiece (no chapter, no quote) stays out.
  for (const p of parts) if (p.items.length === 0) p.plate = undefined;
  bindBook(parts, { id, he, name: c.name, epoch: bookEpoch(state) });
  return {
    title: text?.title ? personalize(text.title) : `${c.name}`,
    prologue: text?.prologue ? personalize(text.prologue) : undefined,
    parts: parts.filter((p) => p.items.length > 0),
    epilogue: complete && text?.epilogue ? personalize(text.epilogue) : undefined,
    chapterCount,
    design: extras?.design,
    cover: extras?.design ? artFor("domains", c.homeRealmId, "mid") : undefined,
  };
}

/**
 * Binds the book as a novel (bookSpine.ts): each timed chapter's dateline and the bridge from the chapter before it;
 * plate numbers for the pictures printed with the book, counted from the first; and, for the things pasted in (photos,
 * letters, tags), their order, so they lean one way and then the other down the pages.
 */
function bindBook(parts: BookPartView[], o: { id: string; he: boolean; name: string; epoch?: number }) {
  const spine = spineOf(
    parts.flatMap((p) => p.items.flatMap((x) => (x.type === "chapter" ? [{ key: x.chapter.key, at: x.chapter.at, part: p.index, variant: x.chapter.variant }] : []))),
    o,
  );
  let plate = 0;
  let paste = 0;
  const placePlate = (pl: BookPlate) => {
    if (pictureLook(pl.source) === "printed") pl.plateNo = ++plate;
    else pl.paste = paste++;
  };
  for (const p of parts) {
    if (p.plate) placePlate(p.plate);
    for (const it of p.items) {
      if (it.type === "plate") placePlate(it.plate);
      else if (it.type === "chapter") {
        const ch = it.chapter;
        Object.assign(ch, spine.get(ch.key));
        if (ch.art && ch.artSource) {
          if (pictureLook(ch.artSource) === "printed") ch.plateNo = ++plate;
          else ch.paste = paste++;
        }
      } else for (const pc of it.interlude.pieces) if (pc.kind !== "prose") pc.paste = paste++;
    }
  }
}

/** Where each moment a painting can follow sits in her book (bookArt/types.ts `after`): bond scenes, tale chapters, the
 *  wedding, her dream, and the kisses, nights, shared nights and court nights in the order the book tells them. */
function bookAnchors(parts: BookPartView[], milestoneIds: string[]): Map<string, { part: number; item: BookItem }> {
  const out = new Map<string, { part: number; item: BookItem }>();
  const count: Record<string, number> = {};
  const mark = (k: string, part: number, item: BookItem) => {
    if (!out.has(k)) out.set(k, { part, item });
  };
  const next = (kind: string) => (count[kind] = (count[kind] ?? 0) + 1);
  parts.forEach((p, pi) =>
    p.items.forEach((item) => {
      if (item.type !== "chapter") return;
      const { key, label } = item.chapter;
      if (key.startsWith("bond:")) {
        const n = milestoneIds.indexOf(key.slice(5)) + 1;
        if (n > 0) mark(`bond:${n}`, pi, item);
      } else if (/^(tale|court|dream):\d+$/.test(key)) mark(key, pi, item);
      else if (key === "wed" || key === "pact") mark("wed", pi, item);
      else if (key.startsWith("joint:")) mark(`joint:${next("joint")}`, pi, item);
      else if (/kiss/i.test(label)) mark(`kiss:${next("kiss")}`, pi, item);
      else if (/^(The first night|A night together)$/.test(label)) mark(`night:${next("night")}`, pi, item);
      else if (label === GATHERING_LABEL.tryst) mark(`tryst:${next("tryst")}`, pi, item);
    }),
  );
  return out;
}

// ------------------------------------------------------------------------------------------------ the journal

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const counted = (n: number, one: string, many: string) => (n === 1 ? one : `${NUMBER_WORDS[n] ?? n} ${many}`);
const joinAnd = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const GATHERING_LABEL: Record<string, string> = {
  banquet: "A banquet",
  hotspring: "At the hot spring",
  council: "A council of the court",
  tryst: "A night with the court",
};
const tasteRank = (t: string) => (/lov|ador|treasur/i.test(t) ? 0 : /lik|enjoy|pleas|warm/i.test(t) ? 1 : 2);

/** How a note of hers came to you, said a few ways so a run of them doesn't read alike. */
function leadIns(he: boolean): Record<string, string[]> {
  const She = he ? "He" : "She";
  const she = he ? "he" : "she";
  const her = he ? "his" : "her";
  const him = he ? "him" : "her";
  return {
    visit: [`${She} came by without warning.`, `One afternoon ${she} sought you out.`, `${She} found you between one task and the next.`, `${She} stopped by, and lingered.`],
    sought: [`${She} came looking for you.`, `That day ${she} found you first.`, `${She} sought you out.`],
    letter: [`A letter came, in ${her} hand.`, `${She} wrote to you.`, `A folded letter waited on your desk.`],
    note: [`${She} left a note where you would find it.`, `A note, tucked under your door.`, `A few lines from ${him}, left on your desk.`],
    word: [`${She} sent word.`, `Word came from ${him}.`, `A message came from ${him}.`],
    breakthrough: [`When word of your breakthrough reached ${him}, ${she} wrote.`, `Your breakthrough had the court talking. From ${him}:`],
    breakthroughFailed: [`When your breakthrough failed, ${she} sent word.`, `The day your breakthrough slipped away, a few lines came from ${him}.`],
    welcomeBack: [`You came home after a long absence, and ${she} wrote.`, `You had been away a long while. ${She} sent word.`],
    guardianWon: [`Word of the guardian you brought down reached ${him}.`, `When you felled the guardian, ${she} sent word.`],
    rumour: [`Down on the roads, they told it like this.`, `The story went down the mountain ahead of you both, and came back changed.`, `In the teahouses below the gate, people had their own telling.`],
  };
}
const pickLead = (xs: string[], n: number) => xs[Math.abs(Math.floor(n)) % xs.length];

/** The book's own ways to say you brought her something, after her own (each told once in a book). */
function giftLeads(he: boolean, many: boolean): string[] {
  const [she, her, obj] = he ? ["he", "his", "him"] : ["she", "her", "her"];
  return many
    ? [
        `Over those days you brought ${obj} {items}, one after another, as though you were keeping a ledger of ${her} likes.`,
        `{items}: you brought them up the stairs on different mornings, and ${she} lined them up on ${her} sill.`,
        `There were gifts again in the days that followed, {items}, and ${she} pretended not to count them.`,
        `You sent {items} over those days, and ${she} kept the wrappings folded in a drawer.`,
      ]
    : [
        `You sent {item} up to ${her} rooms, without a note this time.`,
        `There was {item} on ${her} table the next morning, and ${she} knew whose hand had left it.`,
        `You brought ${obj} {item}, and stayed to see what ${she} made of it.`,
        `{item} went to ${obj} by a disciple’s hand, wrapped in plain paper.`,
        `You remembered what ${she} liked, and brought {item}.`,
        `Another gift, {item}, carried in your sleeve all through a council of the elders until you could give it to ${obj}.`,
      ];
}

/** A Concord scene's small caps in her book. */
const CONCORD_LABEL: Record<string, string> = {
  duo: "The Concord · a tie",
  bath: "The Concord · the spirit bath",
  couple: "The Concord · two thrones",
  kiss: "The Concord · a couple sealed",
  trio: "The Concord · three thrones",
  court: "The Concord · the whole court",
};

interface JournalHelpers {
  tie: (other: string) => BookBlock[];
  lineBlocks: (lines: JournalLine[] | undefined) => BookBlock[];
  nameOf: (id: string) => string;
  he: boolean;
}

/** The journal as book events, each at the time it happened. */
function bookFromJournal(state: GameState, c: Companion, entries: JournalEntry[], h: JournalHelpers): Omit<BookEvent, "seq">[] {
  const id = c.id;
  const extras = COMPANION_BOOK_EXTRAS[id];
  const she = h.he ? "he" : "she";
  const her = h.he ? "him" : "her";
  const wordLeads = leadIns(h.he);
  const flavour = COMPANION_BOOK_FLAVOUR[id];
  const out: Omit<BookEvent, "seq">[] = [];
  const push = (key: string, at: number, build: () => BookChapter | null, items?: () => RawItem[]) =>
    out.push({ key, gate: 0, rank: 1, at, build, items });
  let amends = { gift: 0, talk: 0, gathering: 0 };
  let gifts: Extract<JournalEntry, { k: "gift" }>[] = [];
  const nights = nightPaintings(c);
  const boudoir = boudoirPortraits(c);
  let nightCount = 0;

  // Gifts told once each way: her own lead-ins first (data/companionBooks/flavour*.ts), then the book's plain ones,
  // and a reply or a thought of hers already in the book is not told again (the tag alone stands for it).
  const usedLeads = new Set<string>();
  const usedWords = new Set<string>();
  const fresh = (t: string | undefined) => {
    if (!t || usedWords.has(t)) return undefined;
    usedWords.add(t);
    return t;
  };
  const flushGifts = () => {
    if (gifts.length === 0) return;
    const g = gifts;
    gifts = [];
    const best = [...g].sort((a, b) => tasteRank(a.taste) - tasteRank(b.taste))[0];
    const names = [...new Set(g.map((x) => x.item))];
    const key = `j:gift:${g[0].at}`;
    const own = flavour?.gifts[names.length > 1 ? "many" : "one"] ?? [];
    const pool = [...own, ...giftLeads(h.he, names.length > 1)];
    const free = pool.filter((t) => !usedLeads.has(t));
    const tpl = free.length ? pickLead(free, g[0].at) : undefined;
    if (tpl) usedLeads.add(tpl);
    const lead = tpl ? personalize(tpl.replace("{items}", joinAnd(names)).replace("{item}", names[0])) : undefined;
    const text = fresh(best.text ? personalize(best.text) : undefined);
    const thought = fresh(best.thought ? personalize(best.thought) : undefined);
    push(key, g[0].at, () => null, () => [{ type: "piece", key, piece: { kind: "quote", lead, text: text ?? "", thought, src: "gift", items: names } }]);
  };

  for (const e of entries) {
    if (e.k !== "gift") flushGifts();
    const key = `j:${e.k}:${e.at}`;
    if (e.k === "choice") {
      const cons = CONSEQUENCE_BY_FLAG.get(e.flag);
      const r = cons?.reactions.find((x) => x.companionId === id);
      if (!cons || !r) continue;
      // How she took it, told in her book's prose; without it, what you did and her own words.
      const passage = CHOICE_PASSAGES[e.flag]?.[id];
      if (e.strain) {
        amends = { gift: 0, talk: 0, gathering: 0 };
        push(key, e.at, () => ({
          ...chapterOf(key, "A rift", cons.title, [
            ...(passage ? [{ kind: "prose" as const, text: passage }] : [{ kind: "prose" as const, text: cons.ledger }, { kind: "her" as const, text: r.line }]),
            ...(extras?.rift ? [{ kind: "prose" as const, text: extras.rift }] : []),
          ], undefined, false),
          variant: "rift",
        }));
      } else {
        push(key, e.at, () => null, () => [
          { type: "piece", key, piece: passage ? { kind: "prose", text: personalize(passage) } : { kind: "quote", lead: personalize(cons.ledger), text: personalize(r.line), src: "said" } },
        ]);
      }
    } else if (e.k === "amend") {
      amends[e.how === "lovedGift" ? "gift" : e.how]++;
    } else if (e.k === "mend") {
      const scene = mendSceneFor(c);
      const opt = scene.options[e.option] ?? scene.options[0];
      const took = [
        amends.gift ? counted(amends.gift, "a gift", "gifts") : "",
        amends.talk ? counted(amends.talk, "a talk", "talks") : "",
        amends.gathering ? counted(amends.gathering, "an evening at the Pavilion", "evenings at the Pavilion") : "",
      ].filter(Boolean);
      amends = { gift: 0, talk: 0, gathering: 0 };
      push(key, e.at, () => ({
        ...chapterOf(key, "Making amends", "Making it right", [
          ...(took.length ? [{ kind: "prose" as const, text: `It took ${joinAnd(took)} before ${she} would hear you out.` }] : []),
          { kind: "prose", text: scene.opening },
          { kind: "you", text: opt.label },
          { kind: "her", text: opt.reply },
          ...(extras?.mended ? [{ kind: "prose" as const, text: extras.mended }] : []),
        ], undefined, false),
        variant: "mend",
      }));
    } else if (e.k === "gift") {
      gifts.push(e);
    } else if (e.k === "together") {
      const label =
        e.kind === "hangout"
          ? "A day together"
          : e.kind === "kiss"
          ? e.first ? "The first kiss" : "A kiss"
          : e.kind === "night"
          ? e.first ? "The first night" : "A night together"
          : e.first ? "Sworn brothers" : "A shared jar";
      const night = e.kind === "night" ? nightCount++ : -1;
      const art = night >= 0 && nights.length ? nights[night % nights.length].url : undefined;
      const plate = night >= 0 ? boudoir[night] : undefined;
      const chapter = (): BookChapter => ({
        ...chapterOf(key, label, e.title, [
          { kind: "prose", text: e.scene },
          ...(e.you ? [{ kind: "you" as const, text: e.you }] : []),
          ...(e.reply ? [{ kind: "her" as const, text: e.reply }] : []),
          ...(e.thought ? [{ kind: "thought" as const, text: e.thought }] : []),
        ], art, false, "night"),
        variant: "together",
      });
      push(key, e.at, chapter, () => [
        { type: "chapter", chapter: chapter() },
        ...(plate ? [{ type: "plate" as const, plate: { key: `${key}_plate`, url: plate.url, caption: plate.label, source: "boudoir" as const } }] : []),
      ]);
    } else if (e.k === "court") {
      push(key, e.at, () => ({
        ...chapterOf(key, `The inner court · with ${h.nameOf(e.otherId)}`, e.title, [
          ...h.tie(e.otherId),
          { kind: "prose", text: e.summary },
          ...h.lineBlocks(e.lines),
          ...(e.you ? [{ kind: "you" as const, text: e.you }] : []),
          { kind: "prose", text: e.outcome },
        ]),
        variant: "court",
        with: [e.otherId],
      }));
    } else if (e.k === "word") {
      push(key, e.at, () => null, () => [
        { type: "piece", key, piece: { kind: "quote", lead: pickLead(wordLeads[e.event] ?? wordLeads.word, e.at), text: personalize(e.text), thought: e.thought ? personalize(e.thought) : undefined, src: "word" } },
      ]);
    } else if (e.k === "walk") {
      // A moment on the ridge (data/walkMoments.ts), with the painting it showed; a memory's painting is already
      // in the book with the scene it remembers.
      const url = e.art && e.kind !== "memory" ? artFor(e.art.category, e.art.id) : undefined;
      const label =
        e.kind === "story" ? (h.he ? "On the ridge · his story" : "On the ridge · her story")
        : e.kind === "memory" ? "On the ridge · remembering"
        : e.kind === "intimate" ? "On the ridge · alone together"
        : e.kind === "together" ? "On the road together"
        : "On the ridge";
      const chapter = (): BookChapter => ({
        ...chapterOf(key, label, e.title, [
          { kind: "prose", text: e.scene },
          { kind: "you", text: e.you },
          { kind: "prose", text: e.outcome },
        ], url, Boolean(e.art?.wide), "walk"),
        variant: "together",
      });
      const gift = e.keepsake;
      // What she gave you to mark the road, kept as a tag between the pages (its picture once painted).
      push(key, e.at, chapter, () => [
        { type: "chapter", chapter: chapter() },
        ...(gift
          ? [{ type: "piece" as const, key: `${key}_keepsake`, piece: { kind: "keepsake" as const, lead: `To mark the road, ${h.he ? "he" : "she"} gave you something.`, name: personalize(gift.name), desc: personalize(gift.desc), art: e.kind === "together" ? artFor("roadgifts", id, true) : undefined } }]
          : []),
      ]);
    } else if (e.k === "realm") {
      // In her realm's hall (game/realmHall.ts): told from the hall's own words, with its paintings.
      const hall = realmHallOf(id);
      if (!hall || hall.realmId !== e.realmId) continue;
      const rkey = `j:realm:${e.kind}:${e.id}`;
      if (e.kind === "topic") {
        const t = hall.topics.find((x) => x.id === e.id);
        if (!t) continue;
        push(rkey, e.at, () => ({
          ...chapterOf(rkey, "In her hall", t.title, t.text.split(/\n\n+/).map((x) => ({ kind: "prose" as const, text: x }))),
          variant: "together",
        }));
      } else if (e.kind === "stroll") {
        const st = hall.strolls.find((x) => x.id === e.id);
        const place = st && hall.places.find((p) => p.id === st.placeId);
        if (!st || !place) continue;
        push(rkey, e.at, () => ({
          ...chapterOf(rkey, "Her realm · a walk", place.name, [
            { kind: "prose", text: place.desc },
            ...st.text.split(/\n\n+/).map((x) => ({ kind: "prose" as const, text: x })),
          ], artFor("realmplaces", `${e.realmId}_${place.id}`), true, "walk"),
          variant: "together",
        }));
      } else {
        const n = realmNightsOf(id).find((x) => x.id === e.id);
        if (!n) continue;
        const front = artFor("realmnights", `${id}_${n.set}_front`);
        const back = artFor("realmnights", `${id}_${n.set}_back`);
        const a = e.answer != null ? n.answers[e.answer] : undefined;
        const chapter = (): BookChapter => ({
          ...chapterOf(rkey, "Her chambers · a night", n.title, [
            ...n.pages.map((x) => ({ kind: "prose" as const, text: x })),
            ...(a ? [{ kind: "prose" as const, text: n.ask }, { kind: "you" as const, text: a.label }, { kind: "prose" as const, text: a.reply }] : []),
            { kind: "prose", text: n.close },
          ], front ?? back, false, "night"),
          variant: "together",
        });
        push(rkey, e.at, chapter, () => [
          { type: "chapter", chapter: chapter() },
          ...(front && back ? [{ type: "plate" as const, plate: { key: `${rkey}_plate`, url: back, caption: n.title, source: "night" as const } }] : []),
          ...dawnPlate(rkey, artFor("realmnights", `${n.id}_dawn`), n.title, "night"),
        ]);
      }
    } else if (e.k === "concord") {
      // A summit of the Concord of Thrones (game/concord.ts): told from its own words, under its painting, in each
      // member's book.
      const s = concordScene(e.id);
      if (!s || !s.members.includes(id)) continue;
      const ckey = `j:concord:${e.id}`;
      const a = e.answer != null ? s.answers[e.answer] : undefined;
      const art = artFor("concord", e.id);
      const others = s.members.filter((m) => m !== id);
      push(ckey, e.at, () => ({
        ...chapterOf(ckey, CONCORD_LABEL[s.id.startsWith("kiss_") ? "kiss" : s.kind], s.title, [
          ...s.pages.map((x) => ({ kind: "prose" as const, text: x })),
          ...(a ? [{ kind: "prose" as const, text: s.ask }, { kind: "you" as const, text: a.label }, { kind: "prose" as const, text: a.reply }] : []),
          { kind: "prose", text: s.close },
        ], art, false, "concord"),
        shape: art ? (e.id.startsWith("huddle") ? "3:4" : "4:3") : undefined,
        variant: "court",
        with: others,
      }));
    } else if (e.k === "unwrittenNight") {
      // Her Unwritten night (game/unwrittenNights.ts): its words under her front painting, the back one as a plate.
      const n = unwrittenNightOf(id);
      if (!n) continue;
      const ukey = `j:unwrittenNight:${id}`;
      const front = artFor("unwrittennights", `${id}_front`);
      const back = artFor("unwrittennights", `${id}_back`);
      const a = e.answer != null ? n.answers[e.answer] : undefined;
      const chapter = (): BookChapter => ({
        ...chapterOf(ukey, "Unwritten · a night", n.title, [
          ...n.pages.map((x) => ({ kind: "prose" as const, text: x })),
          ...(a ? [{ kind: "prose" as const, text: n.ask }, { kind: "you" as const, text: a.label }, { kind: "prose" as const, text: a.reply }] : []),
          { kind: "prose", text: n.close },
        ], front ?? back, false, "night"),
        variant: "together",
      });
      push(ukey, e.at, chapter, () => [
        { type: "chapter", chapter: chapter() },
        ...(front && back ? [{ type: "plate" as const, plate: { key: `${ukey}_plate`, url: back, caption: n.title, source: "night" as const } }] : []),
        ...dawnPlate(ukey, artFor("unwrittennights", `${id}_dawn`), n.title, "night"),
      ]);
    } else if (e.k === "gathering") {
      const others = e.guests.filter((g) => g !== id);
      const opener = flavour?.gatherings[e.occasion as keyof typeof flavour.gatherings];
      push(key, e.at, () => ({
        ...chapterOf(key, GATHERING_LABEL[e.occasion] ?? "A gathering", others.length ? `With ${joinAnd(others.map(h.nameOf))}` : "Just the two of you", [
          ...(opener ? [{ kind: "prose" as const, text: personalize(opener) }] : []),
          ...e.turns.flatMap((t): BookBlock[] => [
          ...(t.you ? [{ kind: "you" as const, text: t.you }] : []),
          ...(t.note ? [{ kind: "prose" as const, text: t.note }] : []),
          ...h.lineBlocks(t.lines),
          ]),
        ]),
        variant: "gathering",
        with: others,
      }));
    }
  }
  flushGifts();
  return out;
}

/** What was heard, walked and spent in her hall before the hall wrote to her book (Dec 2026): placed at the last
 * walk there, in the hall's order. */
function withRealmBackfill(state: GameState, c: Companion, entries: JournalEntry[]): JournalEntry[] {
  const hall = realmHallOf(c.id);
  if (!hall) return entries;
  const cp = courtProgress(state, hall.realmId);
  const kept = new Set(entries.flatMap((e) => (e.k === "realm" ? [`${e.kind}:${e.id}`] : [])));
  const at = cp.strollAt || Math.max(0, ...entries.map((e) => e.at));
  const add: JournalEntry[] = [];
  const back = (kind: "topic" | "stroll" | "night", ids: string[] | undefined) => {
    for (const x of ids ?? []) if (!kept.has(`${kind}:${x}`)) add.push({ k: "realm", kind, realmId: hall.realmId, id: x, at });
  };
  back("topic", cp.topicsHeard);
  back("stroll", cp.strollsTaken);
  back("night", cp.nightsSeen);
  if (!add.length) return entries;
  return [...entries, ...add].sort((a, b) => a.at - b.at);
}

function weddingChapter(state: GameState, c: Companion): BookChapter | null {
  const id = c.id;
  const court = getDomainCourtByCompanion(id);
  if (court && state.storyFlags.includes(`wed_${id}`)) {
    return chapterOf("wed", "The wedding", court.wedding.name, [
      { kind: "prose", text: court.wedding.ceremony },
      { kind: "prose", text: court.wedding.night },
      { kind: "prose", text: court.wedding.morning ?? "" },
    ], artFor("weddings", `${id}_wedding`), false, "wedding");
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
  ], artFor("weddings", `${id}_wedding`), false, "wedding");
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
    prev.pairArcs === next.pairArcs &&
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
      ...(next.visitLog?.[c.id] ?? []).map((n): BookNote => ({ text: n.text, thought: n.thought, at: n.at ?? now, src: "visit" })),
      ...(next.inbox ?? [])
        .filter((n) => (n.kind === "note" || n.kind === "letter") && n.companionId === c.id)
        .map((n): BookNote => ({ text: n.text ?? "", thought: n.thought, at: n.at ?? now, src: n.kind === "letter" ? "letter" : "note" })),
      ...(next.saidNotes?.[c.id] ?? []).map((t): BookNote => ({ text: t, at: now, src: "word" })),
      ...(next.chatHistory?.[c.id] ?? []).filter((m) => m.isProactive && m.role === "companion").map((m): BookNote => ({ text: m.text, thought: m.innerThought, at: m.timestamp ?? now, src: "sought" })),
    ].filter((n) => n.text && !oldNotes.has(n.text) && !kept.has(n.text));
    if (newNotes.length) {
      bookNotes = { ...(bookNotes ?? {}), [c.id]: [...(bookNotes?.[c.id] ?? []), ...newNotes].slice(-BOOK_NOTE_CAP) };
    }
  }
  return bookLog === next.bookLog && bookNotes === next.bookNotes ? null : { bookLog, bookNotes };
}

/** A night's dawn painting (an earlier painting of the same night, kept), as a plate after its second one. */
function dawnPlate(key: string, url: string | undefined, title: string, source: "night" | "season") {
  return url ? [{ type: "plate" as const, plate: { key: `${key}_dawn`, url, caption: `${title} · Dawn`, source } }] : [];
}
