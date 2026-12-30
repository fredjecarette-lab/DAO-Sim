// Gossip at the realm maidens' game tables (words in data/tables/gossip): what each knows of the others, and of you.
// Three kinds, all told between two moves like her own small talk (game/gameTable.ts `nextTableTalk`): the library
// (told once its people are in your court and what it leans on has happened in this save), news (your last deeds, from
// the reign's annals: at most one a sitting) and other tables (who beat you, whom you beat, within two days).
// Her views of everyone are asked when you win. Nothing here changes the state: what was told lives in GameState.tables.
import type { GameState } from "../types/game";
import { shortName, domainStage, stageAtLeast } from "../data/domains";
import { REALM_TARGETS, REALMS } from "../data/gameData";
import { PAIR_ARCS } from "../data/companions";
import { arcDone } from "../data/pairArcs";
import { gossipOf, type GossipLine, type GossipTalk, type GossipWhen, type TableGossip } from "../data/tables/gossip";
import { TABLE_GAMES, type TableAsk, type TableTalk } from "../data/tables";
import { DOMAIN_COURTS } from "../data/domains";
import { concordScene } from "./concord";

export const GOSSIP_TUNING = {
  /** A deed is news for this long. */
  newsMs: 7 * 86_400_000,
  /** A round at another table is talked about for this long. */
  tablesMs: 2 * 86_400_000,
};

const realmOf = (id: string) => DOMAIN_COURTS.find((d) => d.companionId === id)?.realmId;

/** Is this one of yours, so that she may speak of them? (A realm maiden: once her realm is yours.) */
export function inYourCourt(state: GameState, id: string): boolean {
  const realm = realmOf(id);
  if (realm) return Boolean(domainStage(state, realm));
  return Boolean(state.companions.find((c) => c.id === id)?.recruited);
}

const wedTo = (state: GameState, id: string) =>
  state.household?.principalId === id || (state.household?.consorts ?? []).includes(id) || (realmOf(id) ? domainStage(state, realmOf(id)!) === "wed" : false);

export function gossipReady(state: GameState, speaker: string, t: { about: string[]; when?: GossipWhen }): boolean {
  if (!t.about.every((id) => inYourCourt(state, id))) return false;
  const w = t.when;
  if (!w) return true;
  if (w.chapter && state.storyChapterIndex + 1 < w.chapter) return false;
  if (w.beat && !(state.storyLog ?? []).some((e) => e.beatId === w.beat) && !(state.storyBeatsSeen ?? []).includes(w.beat)) return false;
  if (w.flag && !w.flag.some((f) => state.storyFlags.includes(f))) return false;
  if (w.concord && !(state.concord?.seen ?? []).includes(w.concord)) return false;
  if (w.arc) {
    const arc = PAIR_ARCS.find((a) => a.id === w.arc);
    if (!arc || !arcDone(state, arc)) return false;
  }
  if (w.joint && !((state.sceneLog?.[`joint_${w.joint}`]?.count ?? 0) > 0)) return false;
  if (w.lovers) {
    const [a, b] = t.about.length > 1 ? t.about : [speaker, t.about[0]];
    const loves = (x: string, y: string) => state.companions.some((c) => c.id === x && c.interRomance?.partnerId === y && c.interRomance.status === "bonded");
    if (!loves(a, b) && !loves(b, a) && !(state.concord?.seen ?? []).some((s) => s === `kiss_${a}_${b}` || s === `kiss_${b}_${a}`)) return false;
  }
  if (w.wed && !wedTo(state, w.wed)) return false;
  if (w.unwritten && (state.unwritten?.[w.unwritten]?.step ?? 0) < 4) return false;
  if (w.office) {
    const by = state.throne?.offices?.[w.office.id];
    if (!by || (w.office.by && by !== w.office.by)) return false;
  }
  if (w.stage && !stageAtLeast(domainStage(state, realmOf(speaker) ?? ""), w.stage)) return false;
  return true;
}

/** The library's talks that may be told now. */
export const gossipTalks = (state: GameState, id: string, late: boolean): GossipTalk[] =>
  (gossipOf(id)?.talks ?? []).filter((t) => (late || !t.night) && gossipReady(state, id, t));

const seed = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** A pool's line for this deed, with its names filled in. */
function made(id: string, pool: readonly GossipLine[] | undefined, vars: Record<string, string>): TableTalk | undefined {
  if (!pool?.length) return undefined;
  const x = pool[seed(id) % pool.length];
  const fill = (s: string) =>
    s.replace(/\{(who|realm|game)\}/g, (m, k: string, at: number, all: string) => {
      const v = vars[k];
      if (!v) return m;
      return at === 0 || /[.!?…]\s+$/.test(all.slice(0, at)) ? upper(v) : v;
    });
  return { id, line: fill(x.line), replies: x.replies.map((r) => ({ say: fill(r.say), back: fill(r.back), ...(r.later ? { later: fill(r.later) } : {}) })) };
}

const nameOf = (state: GameState, id: string) => shortName(state.companions.find((c) => c.id === id)?.name ?? "");

/** The talk made from one deed of the annals, in her words; undefined when it isn't hers to tell. */
function newsOf(state: GameState, g: TableGossip, key: string): TableTalk | undefined {
  const [kind, a, b] = key.split(":");
  const id = `${g.id}_news_${key}`;
  const mine = realmOf(g.id);
  if (kind === "conquest") {
    const n = REALM_TARGETS.find((r) => r.id === a)?.name;
    return n && a !== mine ? made(id, g.news.conquest, { realm: /^the /i.test(n) ? n.replace(/^The /, "the ") : `the ${n}` }) : undefined;
  }
  if (kind === "arrival") return a !== g.id ? made(id, g.news.arrival, { who: nameOf(state, a) }) : undefined;
  if (kind === "wedding") return b !== g.id ? made(id, g.news.wedding, { who: nameOf(state, b) }) : undefined;
  if (kind === "unwritten") return a !== g.id ? made(id, g.news.unwritten, { who: nameOf(state, a) }) : undefined;
  if (kind === "office") return b !== g.id ? made(id, g.news.office, { who: nameOf(state, b) }) : undefined;
  if (kind === "realm") return made(id, g.news.realm, { realm: REALMS[Number(a)]?.name ?? "" });
  if (kind === "shadow") return made(id, g.news.shadow, {});
  if (kind === "ruling") return made(id, g.news.ruling, {});
  if (kind === "concord" && a.startsWith("kiss_")) {
    const m = concordScene(a)?.members ?? [];
    return m.length === 2 && !m.includes(g.id) ? made(id, g.news.couple, { who: m.map((x) => nameOf(state, x)).join(" and ") }) : undefined;
  }
  return undefined;
}

/** What weighs most is told first. */
const WEIGHT = ["wedding", "conquest", "concord", "unwritten", "arrival", "realm", "shadow", "office", "ruling"];

/** Your last deeds she has not yet spoken of, weightiest first, then newest. */
export function newsTalks(state: GameState, id: string, now: number): TableTalk[] {
  const g = gossipOf(id);
  if (!g) return [];
  const told = new Set(state.tables?.[id]?.told ?? []);
  const rank = (key: string) => WEIGHT.indexOf(key.split(":")[0]);
  return (state.reign?.events ?? [])
    .filter((e) => now - e.at < GOSSIP_TUNING.newsMs && rank(e.key) >= 0 && !told.has(`${id}_news_${e.key}`))
    .sort((x, y) => rank(x.key) - rank(y.key) || y.at - x.at)
    .map((e) => newsOf(state, g, e.key))
    .filter((t): t is TableTalk => Boolean(t));
}

/** You sat at someone else's table since you last sat at hers: word gets about. */
export function tablesTalk(state: GameState, id: string, now: number): TableTalk | undefined {
  const g = gossipOf(id);
  if (!g) return undefined;
  const mine = state.tables?.[id];
  const other = Object.entries(state.tables ?? {})
    .filter(([x, p]) => x !== id && p.last && now - p.last.at < GOSSIP_TUNING.tablesMs && p.last.at > (mine?.heardAt ?? 0) && p.last.end !== "drawn")
    .sort((x, y) => y[1].last!.at - x[1].last!.at)[0];
  if (!other) return undefined;
  const [who, p] = other;
  const { end, game, at } = p.last!;
  return made(`${id}_tables_${who}_${end}_${game}_${at}`, end === "lost" ? g.tables.lost : g.tables.won, {
    who: nameOf(state, who),
    game: TABLE_GAMES.find((x) => x.id === game)?.name ?? "",
  });
}

/** The words of a talk made from a deed or another table, by its id (for the answer you gave). */
export function madeTalk(state: GameState, id: string, talkId: string): TableTalk | undefined {
  const g = gossipOf(id);
  if (!g) return undefined;
  if (talkId.startsWith(`${id}_news_`)) return newsOf(state, g, talkId.slice(id.length + 6));
  if (talkId.startsWith(`${id}_tables_`)) {
    const [who, end, game] = talkId.slice(id.length + 8).split("_");
    return made(talkId, end === "lost" ? g.tables.lost : g.tables.won, { who: nameOf(state, who), game: TABLE_GAMES.find((x) => x.id === game)?.name ?? "" });
  }
  return undefined;
}

/** What you may ask her about the others: everyone in your court, in an order of her own. */
export function viewAsks(state: GameState, id: string): TableAsk[] {
  return Object.entries(gossipOf(id)?.views ?? {})
    .filter(([who]) => inYourCourt(state, who))
    .map(([who, text]) => ({ id: `${id}_view_${who}`, title: `About ${nameOf(state, who)}`, text }))
    .sort((x, y) => seed(x.id) - seed(y.id));
}

/** The next talk of a list: never told first (what leans on your deeds before the rest), never about the same person twice running. */
export function pickGossip(state: GameState, id: string, late: boolean, told: readonly string[], skip: readonly string[]): GossipTalk | undefined {
  const open = gossipTalks(state, id, late).filter((t) => !told.includes(t.id) && !skip.includes(t.id));
  const by = new Map((gossipOf(id)?.talks ?? []).map((t) => [t.id, t]));
  const last = [...told, ...skip].map((x) => by.get(x)).filter(Boolean).at(-1)?.about ?? [];
  const rank = (t: GossipTalk) => (t.about.some((x) => last.includes(x)) ? 4 : 0) + (late && t.night ? 0 : 2) + (t.when ? 0 : 1);
  return open.sort((x, y) => rank(x) - rank(y) || seed(x.id) - seed(y.id))[0];
}
