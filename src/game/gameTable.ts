// The game table (words in data/tables, scene in components/table): short games with a companion who talks while you
// play, asks how your day was and remembers what you said (owner, Dec 2026: “worth the time to be able to casually
// interact with them, make them feel like humans, like checking in with your girl”). A realm maiden has six games,
// wishes to grant and, after her first night, a late-night table; everyone else has a round of pitch-pot. There is no limit on playing and
// nothing is lost by losing: a win lets you ask, a loss lets them ask.
// Everything lives in GameState.tables (optional: saves keep loading).
import { artFor } from "../data/artRegistry";
import { claimsOf, type TableClaim } from "../data/tables/plays";
import type { Companion, GameState } from "../types/game";
import { COMPANION_ART_SETS, lingeriePortraits, lingerieUnlocked, looksNow, nightPaintings, openLooks, walkIntimatePaintings } from "../data/companionIllustrations";
import { DOMAIN_COURTS, domainStage } from "../data/domains";
import { computeRomanceStage } from "../data/gameData";
import { tableWords, TABLE_GAMES, type TableAsk, type TableGame, type TableMood, type TableTalk, type TableWish, type TableWords } from "../data/tables";
import { hasSeenArt } from "./artSeen";
import { gossipTalks, madeTalk, newsTalks, pickGossip, tablesTalk, viewAsks } from "./gossip";
import { bondLine, withBond, type BondDelta } from "./bond";
import { incomeStones } from "./incomeStones";
import { withFavour } from "./realmHall";
import { DAY_SEATS, NIGHT_SEATS, type Mien } from "../data/tableSeats";
import { gossipOf } from "../data/tables/gossip";
import { pastimeOf } from "../data/tables/pastimes";
import { taleTalks } from "./reignTales";
import { tieTalks } from "./ties";
import { undertakingTalks } from "./undertakings";
import type { PastimeEnd } from "./pastimes";

export interface TableProgress {
  /** Rounds played, and how they went. */
  won: number;
  lost: number;
  drawn: number;
  games?: Partial<Record<TableGame, [won: number, lost: number]>>;
  /** Wins (above 0) or losses (below 0) in a row, by game: they go a little easier on you, or a little harder. */
  run?: Partial<Record<TableGame, number>>;
  best?: Partial<Record<TableGame, number>>;
  lastAt?: number;
  /** The last round here, for the other maidens to talk about; and when this one last had such talk to hand. */
  last?: { game: TableGame; end: "won" | "lost" | "drawn"; at: number };
  heardAt?: number;
  /** How the last round went, until they have said something about it. */
  after?: "won" | "lost" | null;
  /** The last time they asked how you were, and what you said. */
  askedAt?: number;
  mood?: TableMood;
  /** What they will say first next time: a check-in answer, or a reply worth remembering (their own words). */
  recall?: string | null;
  /** Talks told, oldest first, and the answer given to each talk and question. */
  told?: string[];
  answers?: Record<string, number>;
  asked?: string[];
  wishHeard?: string[];
  wishGranted?: string[];
  /** The outfit you chose for her (a look's slot). */
  wear?: string;
  /** Pictures she has let you peek at (their Gallery keys). */
  peeks?: string[];
  /** Rounds paid today. */
  day?: string;
  paid?: number;
  /** Their own pastime with you: times, and the best it went (0..1). */
  pastime?: { n: number; best: number };
  /** Times you have sat down here: the dress changes with each. */
  sat?: number;
  /** Greetings and remarks used, so the same one does not come twice running. */
  turn?: number;
}

export const TABLE_TUNING = {
  /** Rounds a day that give something, with each companion. You may play on for as long as you like. */
  paidADay: 5,
  /** Days' measures kept while you are elsewhere: nobody has to be sat with every day (owner, 31 Dec 2026). */
  savedDays: 2,
  favour: { won: 6, lost: 3, drawn: 4 },
  bond: { won: { affection: 1, trust: 1 }, lost: { affection: 1 }, drawn: { affection: 1 } } as Record<"won" | "lost" | "drawn", BondDelta>,
  /** They ask how you are again after this long. */
  checkInMs: 6 * 3_600_000,
  soonMs: 3 * 3_600_000,
  missedMs: 40 * 3_600_000,
  /** Wins with her before each of her wishes slips out. */
  wishWins: [2, 6, 12],
  /** A wish's price: written small, in minutes of income (game/incomeStones.ts), and what it gives. */
  wishStones: [2_000, 5_000, 10_000],
  wishMinutes: 0.03,
  wishFavour: 40,
  wishBond: { affection: 5, trust: 5 } as BondDelta,
  /** One invitation a day waits on the Abode. */
};
const T = TABLE_TUNING;

const NONE: TableProgress = { won: 0, lost: 0, drawn: 0 };
export const tableProgress = (state: Pick<GameState, "tables">, id: string): TableProgress => state.tables?.[id] ?? NONE;
const put = (state: GameState, id: string, patch: Partial<TableProgress>): GameState => ({
  ...state,
  tables: { ...(state.tables ?? {}), [id]: { ...tableProgress(state, id), ...patch } },
});
const dayKey = (now: number) => new Date(now).toDateString();

export const maidenRealm = (id: string): string | undefined => DOMAIN_COURTS.find((d) => d.companionId === id)?.realmId;

/** A table stands with every companion of yours: a realm maiden once her realm is yours, anyone else once they have joined. */
export function tableOpen(state: GameState, id: string): boolean {
  if (!tableWords(id)) return false;
  const realm = maidenRealm(id);
  if (realm) return Boolean(domainStage(state, realm));
  return Boolean(state.companions.find((c) => c.id === id)?.recruited);
}

export const tableGames = (words: TableWords) => TABLE_GAMES.filter((g) => words.pick[g.id]);
/** The late-night table: women, after their first night. */
export const lateTable = (c: Companion): boolean => c.gender === "female" && lingerieUnlocked(c);
/** Late by the player's own clock. */
export const isLate = (now: number): boolean => {
  const h = new Date(now).getHours();
  return h >= 20 || h < 5;
};

/** Nobody plays alike twice: a sharp round, a dreamy one, in no order you would notice. */
const FORM = [0, 0.1, -0.12, 0.04, -0.08, 0.14, -0.04, 0.08, -0.14];
/** How well they play this game with you now (0..1): what they are good at, their form this round, easing after your
 *  losses (never in top form then), warming after wins. Owner, 1 Jan 2027: “sometimes difficult, sometimes I want to be
 *  able to win”; the odds this gives are measured in the tests. */
export function tableSkill(state: GameState, words: TableWords, game: TableGame): number {
  const base = words.love?.includes(game) ? 0.64 : words.poor === game ? 0.12 : 0.38;
  const p = tableProgress(state, words.id);
  const run = p.run?.[game] ?? 0;
  const form = FORM[(p.won + p.lost + p.drawn + words.id.length) % FORM.length];
  const now = run < 0 ? Math.min(0, form) + Math.max(-3, run) * 0.16 : form + Math.min(3, run) * 0.06;
  return Math.max(0, Math.min(0.9, base + now));
}

const nth = <X,>(list: readonly X[] | undefined, n: number): X | undefined => (list?.length ? list[((n % list.length) + list.length) % list.length] : undefined);

export interface TableGreeting {
  line: string;
  /** It remembers something you said. */
  remembers?: boolean;
}
/** Their first words as you sit down. */
export function tableGreeting(state: GameState, words: TableWords, late: boolean, now: number): TableGreeting {
  const p = tableProgress(state, words.id);
  const g = words.greet;
  const n = p.turn ?? 0;
  if (!p.lastAt && !p.askedAt) return { line: g.first };
  if (p.recall) return { line: p.recall, remembers: true };
  const away = now - Math.max(p.lastAt ?? 0, p.askedAt ?? 0);
  if (away >= T.missedMs) return { line: nth(g.missed, n) ?? g.first };
  if (p.after) return { line: nth(p.after === "won" ? g.afterWin : g.afterLoss, n) ?? g.first };
  if (away < T.soonMs) return { line: nth(g.soon, n) ?? g.first };
  return { line: nth(late && g.night?.length ? g.night : g.day, n) ?? g.first };
}
/** You have sat down: what was remembered has been said. */
export function satDown(state: GameState, id: string): GameState {
  const p = tableProgress(state, id);
  return put(state, id, { recall: null, after: null, turn: (p.turn ?? 0) + 1, sat: (p.sat ?? 0) + 1 });
}

/** Do they ask how you are now? */
export function checkInDue(state: GameState, id: string, now: number): boolean {
  const at = tableProgress(state, id).askedAt ?? 0;
  return now - at >= T.checkInMs;
}
export const checkInLine = (state: GameState, words: TableWords): string => nth(words.checkIn.ask, (tableProgress(state, words.id).turn ?? 0) + 1) ?? words.checkIn.ask[0];
/** The answers you may give: “I missed you” only where they have an answer to it. */
export const checkInMoods = (words: TableWords): { mood: TableMood; say: string }[] =>
  (["good", "tired", "rough", "missed"] as TableMood[]).flatMap((mood) => (words.checkIn.moods[mood] ? [{ mood, say: words.checkIn.moods[mood]!.say }] : []));

const bond = (state: GameState, id: string, d: BondDelta): GameState => ({
  ...state,
  companions: state.companions.map((c) => {
    if (c.id !== id) return c;
    const next = withBond(c, d);
    next.romanceStage = computeRomanceStage(next);
    return next;
  }),
});

export function answerCheckIn(state: GameState, id: string, mood: TableMood, now: number): GameState {
  const words = tableWords(id);
  const m = words?.checkIn.moods[mood];
  if (!m || !checkInDue(state, id, now)) return state;
  return put(bond(state, id, { trust: 1 }), id, { askedAt: now, mood, recall: m.later });
}

/** What they talk about next between two moves. A maiden first has news of you (one a sitting: your last deed, or whose
 *  table you have been at), then her own days and gossip about the others in turn (game/gossip.ts); everyone else, their
 *  own small talk. Something new first; once all of it is told, the oldest again. */
export function nextTableTalk(state: GameState, words: TableWords, late: boolean, skip: readonly string[] = [], now = Date.now()): TableTalk | undefined {
  const id = words.id;
  const told = tableProgress(state, id).told ?? [];
  const made = (x: string) => x.startsWith(`${id}_news_`) || x.startsWith(`${id}_tables_`);
  if (!skip.some(made)) {
    const news = tablesTalk(state, id, now) ?? newsTalks(state, id, now)[0];
    if (news) return news;
  }
  // A Tale of the Reign they were in: they have thought about it since.
  const tale = taleTalks(state, id).find((t) => !told.includes(t.id) && !skip.includes(t.id));
  if (tale && !skip.some((x) => /_rt_/.test(x))) return tale;
  // What you made with someone (game/undertakings.ts): she speaks of it, and so do the others.
  const thing = undertakingTalks(state, id).find((t) => !told.includes(t.id) && !skip.includes(t.id));
  if (thing && !skip.some((x) => /_ul_/.test(x))) return thing;
  // Something you carried between them and another (game/ties.ts).
  const tie = tieTalks(state, id).find((t) => !told.includes(t.id) && !skip.includes(t.id));
  if (tie && !skip.some((x) => /_ti_/.test(x))) return tie;
  const own = words.talks.filter((t) => (late || !t.night) && !skip.includes(t.id));
  // The late table opens with what is said only there.
  const freshOwn = own.filter((t) => !told.includes(t.id));
  const small = (late ? freshOwn.find((t) => t.night) : undefined) ?? freshOwn[0];
  const gossip = pickGossip(state, id, late, told, skip);
  if (small && gossip) {
    const last = [...told, ...skip].filter((x) => !made(x)).at(-1);
    return words.talks.some((t) => t.id === last) ? gossip : small;
  }
  if (small || gossip) return small ?? gossip;
  const open: TableTalk[] = [...own, ...gossipTalks(state, id, late).filter((t) => !skip.includes(t.id))];
  return told.map((x) => open.find((t) => t.id === x)).find(Boolean);
}
/** A talk by its id: her own, gossip, or one made from a deed of yours. */
const talkById = (state: GameState, words: TableWords, talkId: string): TableTalk | undefined =>
  [...words.talks, ...words.hers, ...(gossipOf(words.id)?.talks ?? []), ...(pastimeOf(words.id)?.talks ?? []), ...taleTalks(state, words.id), ...undertakingTalks(state, words.id), ...tieTalks(state, words.id)].find((x) => x.id === talkId) ?? madeTalk(state, words.id, talkId);
/** They said it, whether or not you answer: it is not told again until everything else has been. */
export function heardTalk(state: GameState, id: string, talkId: string, now: number): GameState {
  const told = tableProgress(state, id).told ?? [];
  return put(state, id, { told: [...told.filter((x) => x !== talkId), talkId], ...(talkId.startsWith(`${id}_tables_`) ? { heardAt: now } : {}) });
}
export function nextTheirQuestion(state: GameState, words: TableWords, late: boolean): TableTalk | undefined {
  const answers = tableProgress(state, words.id).answers ?? {};
  const open = words.hers.filter((t) => late || !t.night);
  return open.find((t) => answers[t.id] === undefined) ?? nth(open, tableProgress(state, words.id).lost);
}
/** They won: every other time they take a prize rather than ask (read after the round is counted). */
export function nextClaim(state: GameState, id: string, late: boolean): TableClaim | undefined {
  const list = claimsOf(id, late);
  const lost = tableProgress(state, id).lost;
  return list?.length && lost % 2 === 1 ? list[((lost - 1) / 2) % list.length] : undefined;
}
/** You answered (a talk between moves, or their question after a round). */
export function answerTalk(state: GameState, id: string, talkId: string, reply: number): GameState {
  const words = tableWords(id);
  const t = words && talkById(state, words, talkId);
  const r = t?.replies[reply];
  if (!t || !r) return state;
  const p = tableProgress(state, id);
  const first = p.answers?.[talkId] === undefined;
  const next = put(state, id, {
    told: [...(p.told ?? []).filter((x) => x !== talkId), talkId],
    answers: { ...(p.answers ?? {}), [talkId]: reply },
    recall: first && r.later ? r.later : p.recall,
  });
  return first ? bond(next, id, { affection: 1 }) : next;
}

/** Up to three things you may ask now: what you have not asked, then what you have (heard again for free). With a maiden
 *  one or two of them are what she thinks of the others. */
export function tableAsks(state: GameState, words: TableWords, late: boolean): (TableAsk & { heard: boolean })[] {
  const p = tableProgress(state, words.id);
  const asked = p.asked ?? [];
  const views = viewAsks(state, words.id);
  const newViews = views.filter((a) => !asked.includes(a.id));
  const open = words.asks.filter((a) => late || !a.night);
  const fresh = open.filter((a) => !asked.includes(a.id));
  const list = late ? [...fresh.filter((a) => a.night), ...fresh.filter((a) => !a.night)] : fresh;
  const some = list.slice(0, newViews.length ? 2 : 3);
  // Someone different to ask about after each win.
  const at = newViews.length ? p.won % newViews.length : 0;
  const about = [...newViews.slice(at), ...newViews.slice(0, at)].slice(0, 3 - some.length);
  const again = asked.map((id) => [...open, ...views].find((a) => a.id === id)).filter((a): a is TableAsk => Boolean(a));
  return [...[...some, ...about].map((a) => ({ ...a, heard: false })), ...again.map((a) => ({ ...a, heard: true }))].slice(0, 3);
}
export function askAtTable(state: GameState, id: string, askId: string): GameState {
  const p = tableProgress(state, id);
  if (!tableWords(id)?.asks.some((a) => a.id === askId) && !viewAsks(state, id).some((a) => a.id === askId)) return state;
  const first = !(p.asked ?? []).includes(askId);
  const next = put(state, id, { asked: [...(p.asked ?? []).filter((x) => x !== askId), askId] });
  return first ? bond(next, id, { affection: 1, trust: 1 }) : next;
}

// ---------- Wishes ----------

/** The wish that would slip out now: one at a time, the next only once the last is granted. */
export function nextWish(state: GameState, words: TableWords): TableWish | undefined {
  const p = tableProgress(state, words.id);
  const heard = p.wishHeard ?? [];
  if (heard.some((w) => !(p.wishGranted ?? []).includes(w))) return undefined;
  const w = words.wishes?.[heard.length];
  return w && p.won >= T.wishWins[heard.length] ? w : undefined;
}
export const hearWish = (state: GameState, id: string, wishId: string): GameState => {
  const heard = tableProgress(state, id).wishHeard ?? [];
  return heard.includes(wishId) ? state : put(state, id, { wishHeard: [...heard, wishId] });
};
/** The wish of theirs you know and have not granted. */
export function openWish(state: GameState, words: TableWords): TableWish | undefined {
  const p = tableProgress(state, words.id);
  return words.wishes?.find((w) => (p.wishHeard ?? []).includes(w.id) && !(p.wishGranted ?? []).includes(w.id));
}
export function wishCost(state: GameState, words: TableWords, wishId: string): number {
  const i = Math.max(0, words.wishes?.findIndex((w) => w.id === wishId) ?? 0);
  return incomeStones(state, T.wishStones[i] ?? T.wishStones[2], T.wishMinutes);
}
export function grantWish(state: GameState, id: string, wishId: string): GameState | null {
  const words = tableWords(id);
  const c = state.companions.find((x) => x.id === id);
  if (!words || !c || openWish(state, words)?.id !== wishId) return null;
  const cost = wishCost(state, words, wishId);
  if (state.stones < cost) return null;
  const realm = maidenRealm(id);
  let next: GameState = bond({ ...state, stones: state.stones - cost }, id, T.wishBond);
  if (realm) next = { ...next, domainCourts: withFavour(next, realm, T.wishFavour) };
  return put(next, id, { wishGranted: [...(tableProgress(state, id).wishGranted ?? []), wishId] });
}
export const wishGives = (c: Companion): string => [maidenRealm(c.id) ? `+${T.wishFavour} favour` : "", bondLine(c, T.wishBond)].filter(Boolean).join(" · ");

// ---------- A round ----------

export type RoundEnd = "won" | "lost" | "drawn";
/** Rounds paid of today's measure. Days you did not come are kept for you, two of them: then it starts below nought. */
function paidToday(p: TableProgress, now: number): number {
  if (!p.day) return 0;
  if (p.day === dayKey(now)) return p.paid ?? 0;
  const away = Math.round((new Date(dayKey(now)).getTime() - new Date(p.day).getTime()) / 86_400_000) - 1;
  return -T.paidADay * Math.max(0, Math.min(T.savedDays, away));
}
/** What a round gives now (null: today's are taken; the game is its own reward). */
export function roundPays(state: GameState, id: string, end: RoundEnd, now: number): { favour: number; bond: BondDelta } | null {
  const p = tableProgress(state, id);
  if (paidToday(p, now) >= T.paidADay) return null;
  return { favour: maidenRealm(id) ? T.favour[end] : 0, bond: T.bond[end] };
}
export function roundLine(state: GameState, id: string, end: RoundEnd, now: number): string {
  const pay = roundPays(state, id, end, now);
  const c = state.companions.find((x) => x.id === id);
  if (!pay || !c) return "";
  return [pay.favour ? `+${pay.favour} favour` : "", bondLine(c, pay.bond)].filter(Boolean).join(" · ");
}
export function finishRound(state: GameState, id: string, game: TableGame, end: RoundEnd, now: number, score?: number): GameState {
  const p = tableProgress(state, id);
  const pay = roundPays(state, id, end, now);
  const realm = maidenRealm(id);
  let next = state;
  if (pay) {
    next = bond(next, id, pay.bond);
    if (realm && pay.favour) next = { ...next, domainCourts: withFavour(next, realm, pay.favour) };
  }
  const [w, l] = p.games?.[game] ?? [0, 0];
  const run = p.run?.[game] ?? 0;
  return put(next, id, {
    won: p.won + (end === "won" ? 1 : 0),
    lost: p.lost + (end === "lost" ? 1 : 0),
    drawn: p.drawn + (end === "drawn" ? 1 : 0),
    games: { ...(p.games ?? {}), [game]: [w + (end === "won" ? 1 : 0), l + (end === "lost" ? 1 : 0)] },
    run: { ...(p.run ?? {}), [game]: end === "won" ? Math.max(0, run) + 1 : end === "lost" ? Math.min(0, run) - 1 : 0 },
    ...(score !== undefined ? { best: { ...(p.best ?? {}), [game]: Math.max(score, p.best?.[game] ?? 0) } } : {}),
    lastAt: now,
    last: { game, end, at: now },
    after: end === "won" ? "won" : end === "lost" ? "lost" : null,
    day: dayKey(now),
    paid: paidToday(p, now) + (pay ? 1 : 0),
  });
}

// ---------- Their own pastime ----------

export const PASTIME_BOND: Record<PastimeEnd, BondDelta> = { splendid: { affection: 2, trust: 1 }, fair: { affection: 1, trust: 1 }, poor: { affection: 1 } };
const pastimePays = (state: GameState, id: string, now: number): boolean => {
  const p = tableProgress(state, id);
  return paidToday(p, now) < T.paidADay;
};
export function pastimeLine(state: GameState, id: string, end: PastimeEnd, now: number): string {
  const c = state.companions.find((x) => x.id === id);
  return c && pastimePays(state, id, now) ? bondLine(c, PASTIME_BOND[end]) : "";
}
/** Something done side by side: counted with the day's rounds. */
export function finishPastime(state: GameState, id: string, end: PastimeEnd, quality: number, now: number): GameState {
  const p = tableProgress(state, id);
  const pays = pastimePays(state, id, now);
  return put(pays ? bond(state, id, PASTIME_BOND[end]) : state, id, {
    pastime: { n: (p.pastime?.n ?? 0) + 1, best: Math.max(quality, p.pastime?.best ?? 0) },
    lastAt: now,
    day: dayKey(now),
    paid: paidToday(p, now) + (pays ? 1 : 0),
  });
}
/** What they tell you while you put things away: something of this pastime's own first, else whatever is next at the table. */
export function pastimeTalk(state: GameState, words: TableWords, late: boolean, now: number): TableTalk | undefined {
  const told = tableProgress(state, words.id).told ?? [];
  return pastimeOf(words.id)?.talks.find((t) => (late || !t.night) && !told.includes(t.id)) ?? nextTableTalk(state, words, late, [], now);
}

// ---------- What she wears, and what she shows ----------

export interface TableDress {
  /** A look's slot, or "" for her everyday dress. */
  slot: string;
  url: string;
  label: string;
}
/** Two or three outfits to choose between when you win: other than what she has on, a new pair each time. */
export function dressChoices(state: GameState, c: Companion): TableDress[] {
  const p = tableProgress(state, c.id);
  const list = openLooks(c, "mid").map((l) => ({ slot: l.slot ?? "", url: l.url, label: l.label })).filter((l) => l.slot && l.slot !== p.wear);
  if (!list.length) return [];
  // Two she was painted in at this very table, and one of the others.
  const some = (of: TableDress[], n: number) => Array.from({ length: Math.min(n, of.length) }, (_, i) => of[(p.won * n + i) % of.length]);
  const here = list.filter((l) => seatOf(`${c.id}_${l.slot}`).length);
  const rest = list.filter((l) => !here.includes(l));
  return some(here, 3 - Math.min(1, rest.length)).concat(some(rest, 3 - Math.min(2, here.length)));
}
export const chooseDress = (state: GameState, id: string, slot: string): GameState => put(state, id, { wear: slot || undefined });

/** Plain, scowling or too close a picture for the table (every cut-out was looked over, Dec 2026). */
const NOT_AT_TABLE = new Set(["luchen:2", "xuanji:1", "huaqing:autumn2", "fengzhi:spring2", "chiyue:spring", "chiyue:winter2"]);
/** The portraits of COMPANION_ART_SETS they sit down in, the finest: base, second, playful, sovereign. */
const DAY_PORTRAITS = [2, 0, 5, 1];
/** Her late-night portraits: playful and bared-shoulder ones, where hers is one (else the bashful one takes its turn). */
const LATE_PORTRAITS: Record<string, number[]> = { xuanji: [2, 3], huaqing: [2, 3], chiyue: [2, 3] };

const turn = <T,>(pool: T[], c: Companion, seat: number): T | undefined => (pool.length ? pool[(seat + c.id.length) % pool.length] : undefined);
/** How many times you have sat down here: each sitting, the next dress. */
export const tableSeat = (state: GameState, id: string): number => tableProgress(state, id).sat ?? 0;

/** Every picture of the late-night table (after her first night). */
export const latePool = (c: Companion): { url: string; slot?: string }[] => {
  const set = COMPANION_ART_SETS[c.id] ?? [];
  return (LATE_PORTRAITS[c.id] ?? [2, 1]).flatMap((i) => (set[i] ? [{ url: set[i] }] : []));
};
/** At the late-night table: the next of those, and her bashful portrait when you have just won. */
export function lateDress(state: GameState, c: Companion, now: number, seat: number, beaten = false): { url: string; slot?: string } {
  const set = COMPANION_ART_SETS[c.id] ?? [];
  const next = turn(latePool(c), c, seat);
  if (!next) return tableDress(state, c, now, seat);
  return beaten && set[3] ? { url: next.url === set[3] ? set[2] : set[3] } : next;
}

/** Every picture they may sit down in today: the finest portraits, and for a maiden her outfits of the season and her regalia. */
export function dayPool(c: Companion, now: number): { url: string; slot?: string }[] {
  const set = COMPANION_ART_SETS[c.id] ?? [c.portraitUrl];
  const maiden = Boolean(maidenRealm(c.id));
  const portraits = (maiden ? DAY_PORTRAITS : [0, 1, 2]).filter((i) => set[i] && !NOT_AT_TABLE.has(`${c.id}:${i}`)).map((i) => ({ url: set[i], slot: undefined as string | undefined }));
  // No armour and no travelling hat at the table; those can still be chosen for her.
  const looks = maiden ? looksNow(c, "mid", now).filter((l) => l.slot !== "battle" && l.slot !== "travel" && !NOT_AT_TABLE.has(`${c.id}:${l.slot}`)) : [];
  // Portraits and outfits in turn, so two sittings never look alike.
  return Array.from({ length: Math.max(portraits.length, looks.length) }, (_, i) => [portraits[i], looks[i] && { url: looks[i].url, slot: looks[i].slot }]).flat().filter((x): x is { url: string; slot: string | undefined } => Boolean(x));
}
/** What they sit down in: the outfit you chose, else the next of today's at each sitting (owner, Dec 2026: “so it rotates a bit … the nicest looking ones”). */
export function tableDress(state: GameState, c: Companion, now: number, seat: number): { url: string; slot?: string } {
  const wear = tableProgress(state, c.id).wear;
  const chosen = wear && openLooks(c, "mid").find((l) => l.slot === wear);
  if (chosen) return { url: chosen.url, slot: chosen.slot };
  return turn(dayPool(c, now), c, seat) ?? { url: c.portraitUrl };
}

/** A picture painted for the table itself (data/tableSeats.ts): she leans on it, her hands over the edge. */
export interface TableSeat {
  url: string;
  slot?: string;
  /** Its key in data/tableFigures.json, when it is one of those. */
  seated?: string;
}
const seatOf = (key: string, slot?: string): TableSeat[] => {
  const url = artFor("tablefigures", key);
  return url ? [{ url, seated: key, slot }] : [];
};
/** Has she been painted for the table? */
export const paintedForTable = (id: string): boolean => seatOf(`${id}_${DAY_SEATS[0]}`).length > 0;
/** By day her own dresses and what is worn now (her regalia, the season's outfit, the festival's), in turn; late, her four for the night. */
function seatedPool(c: Companion, now: number, late: boolean): TableSeat[] {
  if (late) return NIGHT_SEATS.flatMap((s) => seatOf(`${c.id}_${s}`));
  const days = DAY_SEATS.flatMap((s) => seatOf(`${c.id}_${s}`));
  const worn = days.length ? looksNow(c, "mid", now).flatMap((l) => (l.slot ? seatOf(`${c.id}_${l.slot}`, l.slot) : [])) : [];
  return Array.from({ length: Math.max(days.length, worn.length) }, (_, i) => [days[i], worn[i]]).flat().filter(Boolean);
}
/**
 * What she sits down in at the game table: the outfit you chose for her, else the next of the pictures painted for it at each
 * sitting. Who has none sits in her portraits and outfits.
 */
export function seatAtTable(state: GameState, c: Companion, now: number, seat: number, late: boolean, beaten = false): TableSeat {
  const wear = late ? undefined : tableProgress(state, c.id).wear;
  if (wear && openLooks(c, "mid").some((l) => l.slot === wear)) return seatOf(`${c.id}_${wear}`, wear)[0] ?? tableDress(state, c, now, seat);
  const pool = seatedPool(c, now, late);
  if (pool.length) return pool[seat % pool.length];
  return late ? lateDress(state, c, now, seat, beaten) : tableDress(state, c, now, seat);
}
/** The same picture as a game's end leaves her, where that was painted. */
export function seatMien(seated: string | undefined, mien: Mien): { id: string; url: string } | undefined {
  const url = seated && artFor("tablefigures", `${seated}_${mien}`);
  return url ? { id: `${seated}_${mien}`, url } : undefined;
}

const PEEK_KEY = (url: string) => url.split("/").pop()!.replace(/(-[\w-]{8})?\.\w+$/, "");
/** Three of her boudoir pictures to choose between: ones you have not seen first (at the table, then anywhere). */
export function peekCards(state: GameState, c: Companion): { key: string; url: string }[] {
  if (!lateTable(c)) return [];
  const p = tableProgress(state, c.id);
  const all = [...new Set([...lingeriePortraits(c), ...walkIntimatePaintings(c).map((x) => x.url), ...nightPaintings(c).map((x) => x.url)])].map((url) => ({ key: PEEK_KEY(url), url }));
  const peeked = p.peeks ?? [];
  const rank = (x: { key: string; url: string }) => (hasSeenArt(x.url) ? 2 : 0) + (peeked.includes(x.key) ? 1 : 0);
  const spread = (x: { key: string }) => [...`${x.key}${p.won}`].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return all.sort((a, b) => rank(a) - rank(b) || spread(a) - spread(b)).slice(0, 3);
}
/** How she names the three: her own hints, the next ones each time. */
export function peekHints(words: TableWords, turn: number): string[] {
  const list = words.peek?.hints?.length ? words.peek.hints : ["Something new", "The one you like", "Let me surprise you"];
  return [0, 1, 2].map((i) => list[(turn * 3 + i) % list.length]);
}
export function tookPeek(state: GameState, id: string, key: string): GameState {
  const peeks = tableProgress(state, id).peeks ?? [];
  return peeks.includes(key) ? state : put(state, id, { peeks: [...peeks, key] });
}
