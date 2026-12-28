// The Throne Audience (design: owner-approved Dec 2026; phase 1). The Sovereign appoints companions to offices in
// the Hall of the Sovereign (restored when Chapter III begins). Once a real day an audience convenes (two can wait):
// a petitioner from one of the open regions brings a case, the office holders argue it, the Empress (the Principal
// Consort) has her say, and the player rules. A ruling moves Renown, Dread, Influence, stones, the region's Order and
// the holders' Trust, and sets flags (aud_<petition>_<ruling> and its own) that story, courts and epilogue can read.
// Lasting bonuses and Order live in game/throneBonus.ts.
// Phase 2-3: the Righteous Alliance's pressure (rulings, demonic story choices, the Envoy) brings its own cases;
// grave cases jump the queue and send a letter; a region in unrest sends an unrest case; the Empress can be left to
// decide, and once a chapter she may stay a grave ruling she disagrees with.
// The court is built around its women: most best fits are women (src/data/throne/offices.ts), and the realm maidens
// who keep their own domains sit at court on audience days once their realm is won (throneBonus.ts maidenAtCourt).
import { STONE_MINUTES, incomeStones } from "./incomeStones";
import type { Companion, GameState } from "../types/game";
import type { AudiencePetition, AudienceRuling, ClimaxScene, CourtVoice, OfficeDef, OfficeId, ThroneState } from "../types/throne";
import type { CompanionNature } from "../types/companionStory";
import { OFFICES, officeDef } from "../data/throne/offices";
import { PETITIONS } from "../data/throne/petitions";
import { CLIMAXES } from "../data/throne/climaxes";
import { ZONES } from "../data/martial/zones";
import { getCompanionPack } from "../data/companions";
import { bondRung } from "./bondLadder";
import { dateKey } from "./socialClock";
import { zoneUnlocked } from "./martialEngine";
import { getHousehold } from "./household";
import { addToInbox } from "./inbox";
import { computeRomanceStage } from "../data/gameData";
import { REALM_REGION } from "./realmCourts";
import { THRONE_RULES, atCourt, fitMult, getThrone, isRealmMaiden, maidenAtCourt, peakPressure, holderOf, isFit, pressureShown, regionOrder, throneValue, withPressure } from "./throneBonus";

export { THRONE_RULES, atCourt, getPressure, getThrone, holderOf, isFit, isRealmMaiden, maidenAtCourt, peakPressure, regionOrder } from "./throneBonus";

/** The story chapter, 1-based (“Chapter III” = 3). */
export const storyChapter = (state: Pick<GameState, "storyChapterIndex">) => (state.storyChapterIndex ?? 0) + 1;

/** The Hall of the Sovereign stands once Chapter III begins. */
export const hallRestored = (state: Pick<GameState, "storyChapterIndex">) => storyChapter(state) >= THRONE_RULES.hallChapter;

export const officeOpen = (state: GameState, office: OfficeId) => hallRestored(state) && storyChapter(state) >= officeDef(office).minChapter;
export const openOffices = (state: GameState): OfficeDef[] => OFFICES.filter((o) => officeOpen(state, o.id));

/** The office a companion holds, if any. */
export function officeOf(state: Pick<GameState, "throne">, companionId: string): OfficeId | undefined {
  const offices = getThrone(state).offices;
  return (Object.keys(offices) as OfficeId[]).find((k) => offices[k] === companionId);
}

/** Why a companion can't take an office now (short, for the picker), or null when they can. A realm maiden who keeps
 *  her domain may serve once she sits at court (her realm won or wed to you); the rest is the same. */
export function serveBlock(c: Companion, state?: { realmStatus?: GameState["realmStatus"] }): string | null {
  if (c.staysInDomain) {
    if (!isRealmMaiden(c)) return "In their domain";
    if (!maidenAtCourt(state, c)) return "Realm not won";
  } else if (!c.recruited) return "Not met";
  if (c.strained) return "Strained";
  if (bondRung(c) < THRONE_RULES.rungMin) return "Needs a bond scene";
  if (c.trust < THRONE_RULES.trustMin) return `Trust ${THRONE_RULES.trustMin}`;
  return null;
}

export interface Candidate {
  c: Companion;
  fit: boolean;
  /** Why they can't take it, or null. */
  block: string | null;
  /** Another office they hold already. */
  holds?: OfficeId;
}

/** Everyone at court who could be asked (realm maidens who sit at court too): best fits first, in the office's order
 *  (women first), then those who can serve, women before men where tied, then by Trust. */
export function candidates(state: GameState, office: OfficeId): Candidate[] {
  const fits = officeDef(office).fits;
  const rank = (x: Candidate) => (x.fit ? 2 : 0) + (x.block || x.holds ? 0 : 1);
  return state.companions
    .filter((c) => atCourt(state, c))
    .map((c) => {
      const holds = officeOf(state, c.id);
      return { c, fit: isFit(office, c.id), block: serveBlock(c, state), holds: holds && holds !== office ? holds : undefined };
    })
    .sort(
      (a, b) =>
        rank(b) - rank(a) ||
        (a.fit && b.fit ? fits.indexOf(a.c.id) - fits.indexOf(b.c.id) : 0) ||
        Number(b.c.gender === "female") - Number(a.c.gender === "female") ||
        b.c.trust - a.c.trust
    );
}

const bumpTrust = (companions: Companion[], deltas: Record<string, number>): Companion[] =>
  companions.map((c) => (deltas[c.id] ? { ...c, trust: Math.max(0, Math.min(100, c.trust + deltas[c.id])) } : c));

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...(state.log ?? [])].slice(0, 30);

/** Give a companion an office (the one holding it now steps down, at the usual cost). Unchanged if not allowed. */
export function appoint(state: GameState, office: OfficeId, companionId: string): GameState {
  const c = state.companions.find((x) => x.id === companionId);
  const t = getThrone(state);
  if (!c || !officeOpen(state, office) || serveBlock(c, state) || t.offices[office] === companionId) return state;
  const held = officeOf(state, companionId);
  if (held) return state;
  const prev = t.offices[office];
  return {
    ...state,
    throne: { ...t, offices: { ...t.offices, [office]: companionId } },
    companions: prev ? bumpTrust(state.companions, { [prev]: THRONE_RULES.dismissTrust }) : state.companions,
    log: logLine(state, `${c.name} took the seal of the ${officeDef(office).name}.`),
  };
}

/** Take an office back (−5 Trust). */
export function dismiss(state: GameState, office: OfficeId): GameState {
  const t = getThrone(state);
  const id = t.offices[office];
  if (!id) return state;
  const offices = { ...t.offices };
  delete offices[office];
  const c = state.companions.find((x) => x.id === id);
  return {
    ...state,
    throne: { ...t, offices },
    companions: bumpTrust(state.companions, { [id]: THRONE_RULES.dismissTrust }),
    log: logLine(state, `${c?.name ?? "A minister"} returned the seal of the ${officeDef(office).name}.`),
  };
}

/** One audience convenes each local day once the hall stands (two can wait); the Envoy eases the Alliance's
 *  pressure each new day; a grave case that has come sends its letter. Same state when nothing changes. */
export function stepThrone(state: GameState, now = Date.now(), pool: AudiencePetition[] = PETITIONS): GameState {
  if (!hallRestored(state)) return state;
  const t = getThrone(state);
  const today = dateKey(now);
  let next = state;
  if (t.day !== today) {
    const eased = withPressure(t, t.day ? throneValue(state, "pressurePerDay") : 0);
    next = { ...state, throne: { ...eased, day: today, banked: Math.min(THRONE_RULES.bankMax, t.banked + 1) } };
  }
  return sendGraveLetters(next, now, pool);
}

/** A letter to Messages for each grave case that has come and not yet written (once per case). */
export function sendGraveLetters(state: GameState, now = Date.now(), pool: AudiencePetition[] = PETITIONS): GameState {
  const sent = getThrone(state).letters ?? [];
  const due = pool.filter((p) => p.grave && !sent.includes(p.id) && petitionAvailable(state, p));
  if (!due.length) return state;
  let next: GameState = { ...state, throne: { ...getThrone(state), letters: [...sent, ...due.map((p) => p.id)] } };
  for (const p of due) next = addToInbox(next, { kind: "letter", petitionId: p.id, text: graveLetter(state, p), at: now });
  return next;
}

/** A grave case's letter: its own line, else a short generic one. */
export function graveLetter(state: GameState, p: AudiencePetition): string {
  const c = petitionCase(state, p);
  return c.letter ?? `${c.petitioner.name} waits at the doors of the Hall of the Sovereign with the case of ‘${c.title}’. It will not keep.`;
}

/** The region in the worst unrest (Order 30 or below, its ground open), lowest Order first; null when none. */
export function unrestRegion(state: GameState): number | null {
  let best: number | null = null;
  ZONES.forEach((_, zi) => {
    const o = regionOrder(state, zi);
    if (o > THRONE_RULES.orderLow || !zoneUnlocked(state, zi)) return;
    if (best === null || o < regionOrder(state, best)) best = zi;
  });
  return best;
}

/** The region a case is about: its own, or for an unrest case the region it came for (or would come for now). */
export function caseRegion(state: GameState, p: AudiencePetition): number {
  if (!p.unrest) return p.region;
  return getThrone(state).unrestFor?.[p.id] ?? unrestRegion(state) ?? p.region;
}

/** The case as it is heard: an unrest case set in its region, {region} in its texts read as the region's name. */
export function petitionCase(state: GameState, p: AudiencePetition): AudiencePetition {
  if (!p.unrest) return p;
  const region = caseRegion(state, p);
  const name = JSON.stringify(ZONES[region]?.name ?? "the valley").slice(1, -1);
  const local = JSON.parse(JSON.stringify(p).split("{region}").join(name)) as AudiencePetition;
  return { ...local, region };
}

/** Can this case come now? Its chapter, its region open (an Alliance case: the pressure instead; an unrest case: a
 *  region in unrest), who it needs, not heard yet. */
export function petitionAvailable(state: GameState, p: AudiencePetition): boolean {
  const t = getThrone(state);
  const chapter = storyChapter(state);
  if (t.heard.includes(p.id) || chapter < p.minChapter) return false;
  if (p.alliance !== undefined) {
    if (peakPressure(state) < p.alliance) return false;
    if (p.alliance >= THRONE_RULES.conclaveAt && chapter < THRONE_RULES.conclaveChapter) return false;
  } else if (p.unrest) {
    if (unrestRegion(state) === null) return false;
  } else if (!zoneUnlocked(state, p.region)) return false;
  const n = p.needs;
  if (n?.recruited?.some((id) => !state.companions.find((c) => c.id === id)?.recruited)) return false;
  if (n?.flag && !state.storyFlags.includes(n.flag)) return false;
  if (n?.notFlag && state.storyFlags.includes(n.notFlag)) return false;
  return true;
}

/** The next case: a grave one first, then the earliest chapter's, then by region. */
export function nextPetition(state: GameState, pool: AudiencePetition[] = PETITIONS): AudiencePetition | null {
  return (
    [...pool]
      .filter((p) => petitionAvailable(state, p))
      .sort((a, b) => Number(Boolean(b.grave)) - Number(Boolean(a.grave)) || a.minChapter - b.minChapter || caseRegion(state, a) - caseRegion(state, b))[0] ?? null
  );
}

/** Audiences waiting (0 when no case could come). */
export function audiencesWaiting(state: GameState, pool: AudiencePetition[] = PETITIONS): number {
  if (!hallRestored(state)) return 0;
  const banked = getThrone(state).banked;
  return banked > 0 && nextPetition(state, pool) ? banked : 0;
}

export interface CourtSay extends CourtVoice {
  office: OfficeId;
  c: Companion;
  /** Their own written line (a best fit), not the office's. */
  own: boolean;
}

/** Who speaks in this case: the filled offices it lists, in its order; a holder's own line if written. */
export function courtVoices(state: GameState, p: AudiencePetition): CourtSay[] {
  const out: CourtSay[] = [];
  for (const office of p.offices) {
    const c = holderOf(state, office);
    if (!c) continue;
    const own = p.overrides[c.id];
    const v = own ?? p.voices[office];
    if (!v) continue;
    out.push({ office, c, line: v.line, leans: v.leans, own: Boolean(own) });
  }
  return out;
}

/** The Empress: the Principal Consort. */
export function empressOf(state: Pick<GameState, "household" | "companions">): Companion | undefined {
  const id = getHousehold(state as GameState).principalId;
  return id ? state.companions.find((x) => x.id === id) : undefined;
}

export const natureOf = (c: Companion): CompanionNature => getCompanionPack(c.id)?.nature ?? "grey";

/** The Empress's say: her own line if written for her, else her nature's. */
export function empressSay(state: GameState, p: AudiencePetition): { c: Companion; line: string } | null {
  const c = empressOf(state);
  if (!c || !p.empress) return null;
  const line = p.empress.brides?.[c.id] ?? p.empress[natureOf(c)];
  return line ? { c, line } : null;
}

/** The paths each nature leans to, in order (undefined = a ruling with no path). */
const LEAN: Record<CompanionNature, (AudienceRuling["path"] | undefined)[]> = {
  pure: ["right", undefined, "villain", "demon"],
  grey: ["villain", undefined, "right", "demon"],
  wicked: ["demon", "villain", undefined, "right"],
};

/** The ruling the Empress would give (index into the case's rulings), or null with no Empress or no ruling she can give. */
export function empressLean(state: GameState, p: AudiencePetition): number | null {
  const c = empressOf(state);
  if (!c) return null;
  const open = rulingsShown(state, p).filter(({ r }) => rulingAffordable(state, r));
  for (const path of LEAN[natureOf(c)]) {
    const hit = open.find(({ r }) => r.path === path);
    if (hit) return hit.i;
  }
  return open[0]?.i ?? null;
}

/** Would the Empress stay this ruling? A grave case, a ruling against her lean, and not yet this chapter. */
export function vetoDue(state: GameState, p: AudiencePetition, i: number): boolean {
  if (!p.grave || getThrone(state).vetoChapter === storyChapter(state)) return false;
  const lean = empressLean(state, p);
  return lean !== null && lean !== i;
}

/** The rulings the throne may give: those needing an office show only while it is held. */
export function rulingsShown(state: GameState, p: AudiencePetition): { r: AudienceRuling; i: number }[] {
  return p.rulings.map((r, i) => ({ r, i })).filter(({ r }) => !r.req?.office || Boolean(holderOf(state, r.req.office)));
}

/** What a ruling costs or pays, grown to your income (game/incomeStones.ts). */
export const rulingStones = (state: GameState, r: AudienceRuling): number => incomeStones(state, r.stones ?? 0, STONE_MINUTES.ruling);

/** A ruling that costs stones can be given only when they are in the treasury. */
export const rulingAffordable = (state: GameState, r: AudienceRuling) => state.stones + rulingStones(state, r) >= 0;

export interface RulingResult {
  renown: number;
  dread: number;
  influence: number;
  stones: number;
  /** Change to the region's Order, after the Minister of Justice's guard. */
  order: number;
  /** Trust change by companion id. */
  trust: Record<string, number>;
  flags: string[];
  /** Change to the Righteous Alliance's pressure. */
  pressure: number;
  /** A realm maiden whose counsel you followed in her own realm's case warms to you. */
  affection: Record<string, number>;
}

/** What a ruling would do now, with the offices' effects applied. */
export function rulingResult(state: GameState, p: AudiencePetition, i: number): RulingResult {
  const r = p.rulings[i];
  const renown = r.renown ?? 0;
  const dread = r.dread ?? 0;
  const order = r.order ?? 0;
  const trust: Record<string, number> = {};
  const add = (id: string, n: number) => {
    if (n) trust[id] = (trust[id] ?? 0) + n;
  };
  for (const v of courtVoices(state, p)) if (v.leans !== undefined) add(v.c.id, v.leans === i ? THRONE_RULES.backedTrust : THRONE_RULES.overruledTrust);
  for (const [key, n] of Object.entries(r.trust ?? {})) {
    if (typeof n !== "number") continue;
    const holder = OFFICES.some((o) => o.id === key) ? holderOf(state, key as OfficeId) : state.companions.find((c) => c.id === key && c.recruited);
    if (holder) add(holder.id, n);
  }
  for (const k of Object.keys(trust)) if (!trust[k]) delete trust[k];
  // Her realm's case, her counsel followed: the realm maiden warms to you (her court lies in that region).
  const affection: Record<string, number> = {};
  const region = caseRegion(state, p);
  for (const v of courtVoices(state, p))
    if (v.leans === i && isRealmMaiden(v.c) && REALM_REGION[v.c.homeRealmId] === region) affection[v.c.id] = THRONE_RULES.counselAffection;
  return {
    renown: Math.round(renown > 0 ? renown * (1 + throneValue(state, "renownMult")) : renown),
    dread: Math.round(dread > 0 ? dread * (1 + throneValue(state, "dreadMult")) : dread),
    influence: r.influence ?? 0,
    stones: rulingStones(state, r),
    order: Math.round(order < 0 ? order * (1 - throneValue(state, "orderGuard")) : order),
    trust,
    flags: [`aud_${p.id}_${i}`, ...(r.setFlag ? [r.setFlag] : [])],
    pressure: r.pressure ?? (r.path === "demon" ? THRONE_RULES.demonRulingPressure : 0),
    affection,
  };
}

/** Rule on a case: spends a waiting audience; unchanged if none waits or the case can't be heard. */
export function holdAudience(state: GameState, petitionId: string, i: number, pool: AudiencePetition[] = PETITIONS): GameState {
  const p = pool.find((x) => x.id === petitionId);
  const t = getThrone(state);
  if (!p || t.banked < 1 || !petitionAvailable(state, p) || !rulingsShown(state, p).some((x) => x.i === i)) return state;
  if (!rulingAffordable(state, p.rulings[i])) return state;
  const res = rulingResult(state, p, i);
  const region = caseRegion(state, p);
  const order = [...(t.order ?? [])];
  while (order.length < ZONES.length) order.push(THRONE_RULES.orderBase);
  order[region] = Math.max(0, Math.min(100, regionOrder(state, region) + res.order));
  const throne: ThroneState = {
    ...withPressure(t, res.pressure),
    banked: t.banked - 1,
    heard: [...t.heard, p.id],
    rulings: { ...t.rulings, [p.id]: i },
    order,
    ...(p.unrest ? { unrestFor: { ...(t.unrestFor ?? {}), [p.id]: region } } : {}),
  };
  const ruled: GameState = {
    ...state,
    throne,
    stones: state.stones + res.stones,
    fame: {
      ...state.fame,
      renown: Math.max(0, state.fame.renown + res.renown),
      dread: Math.max(0, state.fame.dread + res.dread),
      influence: Math.max(0, state.fame.influence + res.influence),
    },
    companions: bumpTrust(state.companions, res.trust),
    storyFlags: [...state.storyFlags, ...res.flags.filter((f) => !state.storyFlags.includes(f))],
    log: logLine(state, `Audience: ${p.title}.`),
  };
  return Object.entries(res.affection).reduce((g, [id, n]) => bumpBond(g, id, { affection: n }), ruled);
}

/** A companion's Affection or Trust moved (the Empress's). */
function bumpBond(state: GameState, id: string, d: { affection?: number; trust?: number }): GameState {
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  return {
    ...state,
    companions: state.companions.map((c) => {
      if (c.id !== id) return c;
      const next = { ...c, affection: clamp(c.affection + (d.affection ?? 0)), trust: clamp(c.trust + (d.trust ?? 0)) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
  };
}

const markDeferred = (state: GameState, id: string): GameState => {
  const t = getThrone(state);
  return { ...state, throne: { ...t, deferred: [...(t.deferred ?? []).filter((x) => x !== id), id] } };
};

/** Let the Empress decide: she gives the ruling her nature leans to (+2 Affection); remembered as hers. */
export function deferToEmpress(state: GameState, petitionId: string, pool: AudiencePetition[] = PETITIONS): GameState {
  const p = pool.find((x) => x.id === petitionId);
  const c = empressOf(state);
  const i = p ? empressLean(state, p) : null;
  if (!p || !c || i === null) return state;
  const ruled = holdAudience(state, p.id, i, pool);
  if (ruled === state) return state;
  return markDeferred(bumpBond(ruled, c.id, { affection: THRONE_RULES.deferAffection }), p.id);
}

/** The Empress stayed a grave ruling: rule as you said (−3 Affection) or yield to her (her ruling, +3 Trust). */
export function answerVeto(state: GameState, petitionId: string, i: number, yieldToHer: boolean, pool: AudiencePetition[] = PETITIONS): GameState {
  const p = pool.find((x) => x.id === petitionId);
  const c = empressOf(state);
  const lean = p ? empressLean(state, p) : null;
  if (!p || !c || lean === null) return state;
  const ruled = holdAudience(state, p.id, yieldToHer ? lean : i, pool);
  if (ruled === state) return state;
  const t = getThrone(ruled);
  const marked: GameState = { ...ruled, throne: { ...t, vetoChapter: storyChapter(state) } };
  return yieldToHer
    ? markDeferred(bumpBond(marked, c.id, { trust: THRONE_RULES.yieldTrust }), p.id)
    : bumpBond(marked, c.id, { affection: THRONE_RULES.vetoAffection });
}

/** A demonic main-story choice: the Alliance's pressure rises. */
export function storyChoicePressure(state: GameState, type: "right" | "demon" | "neutral" | undefined): ThroneState | undefined {
  if (type !== "demon") return state.throne;
  return withPressure(getThrone(state), THRONE_RULES.demonStoryPressure);
}

/** The outcome's compact fact line: “Renown +4 · Misty Thickets Order +5 · Lu Chen Trust +2”. */
export function rulingFacts(state: GameState, p: AudiencePetition, res: RulingResult): string[] {
  const sign = (n: number) => (n > 0 ? `+${n.toLocaleString()}` : `−${Math.abs(n).toLocaleString()}`);
  const out: string[] = [];
  if (res.renown) out.push(`Renown ${sign(res.renown)}`);
  if (res.dread) out.push(`Dread ${sign(res.dread)}`);
  if (res.influence) out.push(`Influence ${sign(res.influence)}`);
  if (res.stones) out.push(`Stones ${sign(res.stones)}`);
  if (res.order) out.push(`${ZONES[caseRegion(state, p)]?.name ?? "Region"} Order ${sign(res.order)}`);
  if (res.pressure) out.push(`Alliance ${sign(res.pressure)}`);
  for (const [id, n] of Object.entries(res.trust)) {
    const c = state.companions.find((x) => x.id === id);
    if (c) out.push(`${c.name} Trust ${sign(n)}`);
  }
  for (const [id, n] of Object.entries(res.affection ?? {})) {
    const c = state.companions.find((x) => x.id === id);
    if (c) out.push(`${c.name} Affection ${sign(n)}`);
  }
  return out;
}

/** The hall's fact line: “2 waiting · Alliance 34 · Order ▲ 3 regions”. */
export function throneFacts(state: GameState, pool: AudiencePetition[] = PETITIONS): string {
  const waiting = audiencesWaiting(state, pool);
  const order = getThrone(state).order ?? [];
  const high = order.filter((n) => n >= THRONE_RULES.orderHigh).length;
  const low = order.filter((n) => n <= THRONE_RULES.orderLow).length;
  return [
    waiting > 0 ? `${waiting} waiting` : getThrone(state).heard.length ? `${getThrone(state).heard.length} heard` : "",
    // The Alliance has its own bar in the sheet; Order and unrest in words, not signs.
    high > 0 ? `${high} ${high === 1 ? "region" : "regions"} rising` : "",
    low > 0 ? `${low} in unrest` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

/** An office open, empty, and someone able to take it: the next-step slip says so. */
export function emptySeal(state: GameState): OfficeDef | undefined {
  if (!hallRestored(state)) return undefined;
  const t = getThrone(state);
  const able = state.companions.some((c) => !serveBlock(c, state) && !officeOf(state, c.id));
  return able ? openOffices(state).find((o) => !t.offices[o.id] || !holderOf(state, o.id)) : undefined;
}

/** The court scene played before a main-story beat, if it has one. */
export const climaxFor = (beatId: string, pool: ClimaxScene[] = CLIMAXES): ClimaxScene | undefined => pool.find((x) => x.beatId === beatId);

export interface ClimaxLine {
  /** Who speaks (none: narration). */
  c?: Companion;
  /** Their place at court: an office's name or “Empress”. */
  role?: string;
  text: string;
}

/** A climax's pages as they play now: an office speaks through its holder, "empress" through the Principal Consort,
 *  a companion id only once at court (recruited, or a realm maiden who sits at court); an empty seat reads its
 *  fallback narration, or is skipped without one. Two pages in a row from the same person (Qing Mo by name, then as
 *  Astrologer) become one. */
export function resolveClimax(state: GameState, scene: ClimaxScene): ClimaxLine[] {
  const out: ClimaxLine[] = [];
  for (const page of scene.pages) {
    let line: ClimaxLine | null = null;
    if (page.speaker === "narrator") line = { text: page.text };
    else {
      const office = OFFICES.find((o) => o.id === page.speaker);
      const c = office
        ? holderOf(state, office.id)
        : page.speaker === "empress"
          ? empressOf(state)
          : state.companions.find((x) => x.id === page.speaker && atCourt(state, x));
      if (c) line = { c, role: office ? office.name : page.speaker === "empress" ? "Empress" : undefined, text: page.text };
      else if (page.fallback) line = { text: page.fallback };
    }
    if (!line) continue;
    const prev = out[out.length - 1];
    if (prev?.c && line.c && prev.c.id === line.c.id) {
      out[out.length - 1] = { c: prev.c, role: prev.role ?? line.role, text: `${prev.text}\n\n${line.text}` };
    } else out.push(line);
  }
  return out;
}

/** Mark a climax as played. */
export function markClimaxSeen(state: GameState, beatId: string): GameState {
  const t = getThrone(state);
  if (t.climaxSeen?.includes(beatId)) return state;
  return { ...state, throne: { ...t, climaxSeen: [...(t.climaxSeen ?? []), beatId] } };
}

/** What a holder says on taking the seal. */
export function sealLine(office: OfficeId, companionId: string): string {
  const d = officeDef(office);
  return d.sealLines[companionId] ?? d.sealLines.generic;
}

export { fitMult };
