// Living Together (docs/LIVING_TOGETHER.md): spending the day with a companion, closeness that
// grows (after the bond story's firsts for the women, a shared jar for the men), and companions
// reacting to big moments in your life. Content lives in src/data/companions/living*.ts.

import type { ChatMessage, Companion, GameState } from "../types/game";
import type { CloseScene, HangoutId, HangoutScene, ReactionEvent, SceneOption, Vignette } from "../types/companionStory";
import { passesGate } from "./storyGate";
import { BREAKTHROUGH_NOTES, COMPANION_LIVING, REACTION_NOTES, getCompanionPack } from "../data/companions";
import { REALM_NAMES_SHORT } from "../data/cultivation/names";
import { getCompanionCourtingProfile } from "../data/gameData";
import { dateKey } from "./socialClock";
import { missingCostars } from "../data/companions/costars";
import { journal } from "./bookJournal";

export const HANGOUTS: { id: HangoutId; name: string; glyph: string; blurb: string }[] = [
  { id: "tea", name: "Tea", glyph: "茶", blurb: "On the terrace" },
  { id: "spar", name: "Sparring", glyph: "武", blurb: "In the arena" },
  { id: "herbwalk", name: "Herb walk", glyph: "草", blurb: "Along the ridge" },
  { id: "cooking", name: "Cooking", glyph: "膳", blurb: "In the kitchen" },
  { id: "stargazing", name: "Stargazing", glyph: "星", blurb: "From the rooftops" },
  { id: "market", name: "Market", glyph: "市", blurb: "Down in the valley" },
];

const hangoutName = (activity: HangoutId) => HANGOUTS.find((x) => x.id === activity)?.name ?? "";

/** The label beside a line in the talk log: its own, or for older saves an activity's scene it opens with. */
export function chatOrigin(companionId: string, msg: ChatMessage): string | undefined {
  if (msg.origin) return msg.origin;
  if (!msg.id.startsWith("living_") || msg.isFadeToBlack) return undefined;
  const h = livingPack(companionId)?.hangouts.find((x) => msg.text.startsWith(x.scene));
  return h ? hangoutName(h.activity) : undefined;
}

export const FEELING_LABEL = { loves: "Loves this", likes: "Enjoys this", dislikes: "Not their favourite" } as const;

export interface LivingProgress {
  /** Real day of the last activity together. */
  hangoutDate?: string;
  /** Activities tried (so their page remembers what they love). */
  tried?: HangoutId[];
  firstKiss?: boolean;
  firstNight?: boolean;
  firstOath?: boolean;
  kissDate?: string;
  nightDate?: string;
  drinkDate?: string;
  /** How many vignettes of each kind were played (they rotate). */
  kisses?: number;
  nights?: number;
  drinks?: number;
}

export type ClosenessKind = "kiss" | "night" | "oath";

export function livingPack(id: string) {
  return COMPANION_LIVING[id];
}

export function livingProgress(state: GameState, id: string): LivingProgress {
  return state.living?.[id] ?? {};
}

const withProgress = (state: GameState, id: string, patch: Partial<LivingProgress>): GameState => ({
  ...state,
  living: { ...(state.living ?? {}), [id]: { ...livingProgress(state, id), ...patch } },
});

const clamp = (v: number) => Math.max(0, Math.min(100, v));

function applyDeltas(state: GameState, id: string, d: SceneOption["deltas"] | undefined): GameState {
  if (!d) return state;
  return {
    ...state,
    companions: state.companions.map((c) =>
      c.id === id
        ? { ...c, affection: clamp(c.affection + (d.affection ?? 0)), trust: clamp(c.trust + (d.trust ?? 0)), awe: clamp(c.awe + (d.awe ?? 0)) }
        : c
    ),
  };
}

function remember(state: GameState, id: string, text: string, thought: string, now: number, extra?: Partial<ChatMessage>): GameState {
  const msg: ChatMessage = { id: `living_${now}`, role: "companion", text, innerThought: thought, timestamp: now, ...extra };
  return {
    ...state,
    chatHistory: { ...state.chatHistory, [id]: [...(state.chatHistory?.[id] ?? []), msg].slice(-60) },
  };
}

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...state.log].slice(0, 30);

// ---------------------------------------------------------------------------- spending the day

/** Who you can spend time with: they've joined (or rule an allied court and like you). */
export function canSpendTime(c: Companion): boolean {
  return Boolean(livingPack(c.id)) && (c.recruited || (Boolean(c.staysInDomain) && c.affection >= 30)) && !c.strained;
}

export function hangoutToday(state: GameState, id: string, now = Date.now()): boolean {
  return livingProgress(state, id).hangoutDate === dateKey(now);
}

export function hangoutScene(id: string, activity: HangoutId): HangoutScene | undefined {
  return livingPack(id)?.hangouts.find((h) => h.activity === activity);
}

/** Spend today's activity with them; the reply you chose decides how it goes. */
export function spendTime(state: GameState, id: string, activity: HangoutId, optionIndex: number, now = Date.now()): GameState {
  const c = state.companions.find((x) => x.id === id);
  const h = hangoutScene(id, activity);
  if (!c || !h || !canSpendTime(c) || hangoutToday(state, id, now)) return state;
  const o = h.options[optionIndex] ?? h.options[0];
  const tried = [...new Set([...(livingProgress(state, id).tried ?? []), activity])];
  let next = withProgress(state, id, { hangoutDate: dateKey(now), tried });
  next = applyDeltas(next, id, o.deltas);
  next = remember(next, id, `${h.scene}\n\n${o.reply}`, o.thought, now, { origin: hangoutName(activity) });
  next = journal(next, id, { k: "together", kind: "hangout", title: h.title, scene: h.scene, you: o.prompt, reply: o.reply, thought: o.thought, at: now });
  return { ...next, log: logLine(state, `${h.title}, with ${c.name}.`) };
}

// ---------------------------------------------------------------------------- closeness

/** Has her bond story reached this milestone (the canonical first kiss / first intimate scene)? */
export function milestoneDone(c: Companion, kind: "kiss" | "intimate"): boolean {
  const ms = (getCompanionPack(c.id)?.milestones ?? []).filter((x) => x.kind === kind);
  // Several bond stories tag a tender, non-romantic milestone "intimate" before the real first
  // night, so for "intimate" use the fade-to-black one (or the last one tagged so).
  const m = kind === "intimate" ? ms.find((x) => x.isFadeToBlack) ?? ms[ms.length - 1] : ms[0];
  return !m || Boolean(c.completedMilestones?.includes(m.id));
}

/** What closeness looks like with them right now (null if not yet). */
export function closenessKinds(state: GameState, c: Companion): ClosenessKind[] {
  const pack = livingPack(c.id);
  if (!pack || !c.recruited || c.strained) return [];
  if (c.gender === "male") return pack.firstOath && c.affection >= 50 && c.trust >= 40 ? ["oath"] : [];
  const court = getCompanionCourtingProfile(c, state);
  const out: ClosenessKind[] = [];
  // Her bond story owns the real firsts (the kiss and intimate milestones); these scenes are what
  // comes after, so they open once the matching milestone has happened.
  if (pack.firstKiss && court.kissUnlocked && milestoneDone(c, "kiss")) out.push("kiss");
  if (pack.firstNight && court.trystUnlocked && milestoneDone(c, "intimate") && livingProgress(state, c.id).firstKiss) out.push("night");
  return out;
}

const DATE_FIELD = { kiss: "kissDate", night: "nightDate", oath: "drinkDate" } as const;
const FIRST_FIELD = { kiss: "firstKiss", night: "firstNight", oath: "firstOath" } as const;
const COUNT_FIELD = { kiss: "kisses", night: "nights", oath: "drinks" } as const;

export function closenessUsedToday(state: GameState, id: string, kind: ClosenessKind, now = Date.now()): boolean {
  return livingProgress(state, id)[DATE_FIELD[kind]] === dateKey(now);
}

/** The first time: a turning-point scene with choices. After that: a short vignette (rotating). */
export function closenessContent(
  state: GameState,
  id: string,
  kind: ClosenessKind
): { first: true; scene: CloseScene } | { first: false; vignette: Vignette } | null {
  const pack = livingPack(id);
  if (!pack) return null;
  const p = livingProgress(state, id);
  const firstScene = kind === "kiss" ? pack.firstKiss : kind === "night" ? pack.firstNight : pack.firstOath;
  if (!p[FIRST_FIELD[kind]]) return firstScene ? { first: true, scene: firstScene } : null;
  const pool = (kind === "kiss" ? pack.kisses : kind === "night" ? pack.nights : pack.drinks) ?? [];
  if (pool.length === 0) return null;
  return { first: false, vignette: pool[(p[COUNT_FIELD[kind]] ?? 0) % pool.length] };
}

export function shareCloseness(state: GameState, id: string, kind: ClosenessKind, optionIndex = 0, now = Date.now()): GameState {
  const c = state.companions.find((x) => x.id === id);
  const content = closenessContent(state, id, kind);
  if (!c || !content || !closenessKinds(state, c).includes(kind) || closenessUsedToday(state, id, kind, now)) return state;
  const p = livingProgress(state, id);
  let next = withProgress(state, id, {
    [DATE_FIELD[kind]]: dateKey(now),
    [FIRST_FIELD[kind]]: true,
    ...(content.first ? {} : { [COUNT_FIELD[kind]]: (p[COUNT_FIELD[kind]] ?? 0) + 1 }),
  });
  if (content.first) {
    const o = content.scene.options[optionIndex] ?? content.scene.options[0];
    next = applyDeltas(next, id, { affection: (o.deltas?.affection ?? 0) + 3, trust: (o.deltas?.trust ?? 0) + 2, awe: o.deltas?.awe });
    next = remember(next, id, `${content.scene.scene}\n\n${o.reply}`, o.thought, now, { isFadeToBlack: kind === "night" });
    next = journal(next, id, { k: "together", kind, first: true, title: content.scene.title, scene: content.scene.scene, you: o.prompt, reply: o.reply, thought: o.thought, at: now });
  } else {
    next = applyDeltas(next, id, { affection: 1, trust: 1 });
    next = remember(next, id, content.vignette.text, content.vignette.thought, now, { isFadeToBlack: kind === "night" });
    next = journal(next, id, { k: "together", kind, title: content.vignette.title, scene: content.vignette.text, thought: content.vignette.thought, at: now });
  }
  if (kind === "kiss") next = { ...next, companions: next.companions.map((x) => (x.id === id ? { ...x, kissCount: (x.kissCount ?? 0) + 1 } : x)) };
  const title = content.first ? content.scene.title : content.vignette.title;
  return { ...next, log: logLine(state, `${title} (${c.name}).`) };
}

// ---------------------------------------------------------------------------- reactions

/**
 * Companions' word after a big moment (see queueReactions): short notes and letters, shown as their
 * own pop-up and then on the Cultivate dashboard. The chat stays for talks you answer.
 */
export interface CompanionWord {
  event: ReactionEvent;
  /** The realm reached (or attempted) by a breakthrough. */
  realm: string;
  at: number;
  /** Shown as a pop-up once; afterwards it waits on the Cultivate dashboard until put away. */
  seen: boolean;
  notes: { companionId: string; text: string; thought: string }[];
}

/** Everything this companion has already said to you (chat and earlier notes). */
const alreadySaid = (state: GameState, id: string) =>
  new Set([...(state.chatHistory?.[id] ?? []).map((m) => m.text), ...(state.saidNotes?.[id] ?? [])]);

/**
 * A congratulation that fits how high you've climbed (early / mid / late band) and that this
 * companion hasn't already sent; null when none is left (the pack's own reaction is used then).
 */

function freshBreakthroughNote(state: GameState, id: string): { text: string; thought: string } | null {
  const realm = state.realmIndex;
  const band = realm <= 4 ? "early" : realm <= 9 ? "mid" : "late";
  const realmName = REALM_NAMES_SHORT[realm] ?? "a new realm";
  const said = alreadySaid(state, id);
  // Compared by template, not by the filled text: the same note sent at an earlier realm (another {realm}
  // filled in) counts as said (playtest: one congratulation came back at every breakthrough).
  const saidTemplate = (tpl: string) =>
    !tpl.includes("{realm}") ? said.has(tpl) : [...REALM_NAMES_SHORT, "a new realm"].some((r) => said.has(tpl.replace(/\{realm\}/g, r)));
  const fresh = (BREAKTHROUGH_NOTES[id] ?? [])
    .filter((n) => n.band === band && passesGate(state, id, n) && !saidTemplate(n.text))
    .map((n) => ({ text: n.text.replace(/\{realm\}/g, realmName), thought: n.thought.replace(/\{realm\}/g, realmName) }))
    .filter((n) => !namesSomeoneUnmet(state, id, `${n.text}\n${n.thought}`));
  return fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : null;
}

/** A note that names a companion who hasn't joined yet waits (playtest: notes about people not yet met). */
function namesSomeoneUnmet(state: GameState, id: string, text: string): boolean {
  return missingCostars(`word:${id}:${text.slice(0, 60)}`, text, state.companions, [id], state.chatHistory);
}

/**
 * For the other big moments: her pack's own line and the newer variants, whichever she hasn't sent
 * yet (null when all have been said; the pack line is then used again).
 */
function freshReactionNote(state: GameState, id: string, event: ReactionEvent): { text: string; thought: string } | null {
  const said = alreadySaid(state, id);
  const own = livingPack(id)?.reactions?.[event];
  const options = [...(own && passesGate(state, id, own) ? [own] : []), ...(REACTION_NOTES[id] ?? []).filter((n) => n.event === event && passesGate(state, id, n))];
  const fresh = options.filter((n) => !said.has(n.text) && !namesSomeoneUnmet(state, id, `${n.text}\n${n.thought}`));
  return fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : null;
}

/**
 * After a big moment, a few companions send a short message in their own voice. It arrives as its
 * own pop-up (CompanionWord), not in the chat logs: a note landing on top of a waiting talk was easy
 * to miss, and the chat is for scenes you answer.
 * - Only people who have joined.
 * - At most one reaction note per companion per real day, so a busy evening never floods the court.
 * - Who writes is a weighted draw, not "the same top three every time": your Crowned Favourite and
 *   close companions are likelier, but anyone you've met can be the one who noticed.
 */
export function queueReactions(state: GameState, event: ReactionEvent, now = Date.now(), howMany = 3): GameState {
  const today = new Date(now).toDateString();
  const sentToday = state.reactionDay ?? {};
  const pool = state.companions.filter(
    (c) => c.recruited && !c.strained && sentToday[c.id] !== today && livingPack(c.id)?.reactions?.[event]
  );
  if (pool.length === 0) return state;
  // 1–3 writers (never more than asked for or available).
  const count = Math.min(howMany, pool.length, 1 + Math.floor(Math.random() * 3));
  const circle = state.innerCircle ?? [];
  const weight = (c: (typeof pool)[number]) =>
    1 + Math.max(0, c.affection) / 25 + (c.id === state.favoriteCompanionId ? 4 : 0) + (circle.includes(c.id) ? 8 : 0);
  const who: typeof pool = [];
  const left = [...pool];
  while (who.length < count && left.length) {
    const total = left.reduce((t, c) => t + weight(c), 0);
    let r = Math.random() * total;
    const i = Math.max(0, left.findIndex((c) => (r -= weight(c)) <= 0));
    who.push(left.splice(i, 1)[0]);
  }
  const pick = (s: GameState, id: string) => {
    const fresh = event === "breakthrough" ? freshBreakthroughNote(s, id) : freshReactionNote(s, id, event);
    if (fresh) return fresh;
    // Her pack's own line again, unless it names someone not yet met (then she stays quiet this time).
    const own = livingPack(id)!.reactions[event];
    return namesSomeoneUnmet(s, id, `${own.text}\n${own.thought}`) || !passesGate(s, id, own) ? null : own;
  };

  const notes = who
    .map((c) => ({ c, note: pick(state, c.id) }))
    .filter((x): x is { c: (typeof who)[number]; note: { text: string; thought: string } } => Boolean(x.note))
    .map(({ c, note }) => ({ companionId: c.id, ...note }));
  if (notes.length === 0) return state;
  const saidNotes = { ...(state.saidNotes ?? {}) };
  for (const n of notes) saidNotes[n.companionId] = [...(saidNotes[n.companionId] ?? []), n.text].slice(-40);
  // Her book tells it with the moment it answered.
  state = notes.reduce((s2, n) => journal(s2, n.companionId, { k: "word", event, text: n.text, thought: n.thought, at: now }), state);
  // Word not yet read keeps its place; the new notes join it (one per companion).
  const prev = state.companionWord && !state.companionWord.seen ? state.companionWord : null;
  const merged = prev ? [...prev.notes, ...notes.filter((n) => !prev.notes.some((o) => o.companionId === n.companionId))] : notes;
  return {
    ...state,
    saidNotes,
    reactionDay: { ...sentToday, ...Object.fromEntries(who.map((c) => [c.id, today])) },
    companionWord: prev
      ? { ...prev, notes: merged }
      : {
          event,
          // A failed attempt was aimed at the next realm.
          realm: REALM_NAMES_SHORT[state.realmIndex + (event === "breakthroughFailed" ? 1 : 0)] ?? "a new realm",
          at: now,
          seen: false,
          notes,
        },
  };
}
