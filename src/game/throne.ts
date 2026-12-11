// The Throne Audience (design: owner-approved Dec 2026; phase 1). The Sovereign appoints companions to offices in
// the Hall of the Sovereign (restored when Chapter III begins). Once a real day an audience convenes (two can wait):
// a petitioner from one of the open regions brings a case, the office holders argue it, the Empress (the Principal
// Consort) has her say, and the player rules. A ruling moves Renown, Dread, Influence, stones, the region's Order and
// the holders' Trust, and sets flags (aud_<petition>_<ruling> and its own) that story, courts and epilogue can read.
// Lasting bonuses and Order live in game/throneBonus.ts.
import type { Companion, GameState } from "../types/game";
import type { AudiencePetition, AudienceRuling, CourtVoice, OfficeDef, OfficeId, ThroneState } from "../types/throne";
import type { CompanionNature } from "../types/companionStory";
import { OFFICES, officeDef } from "../data/throne/offices";
import { PETITIONS } from "../data/throne/petitions";
import { ZONES } from "../data/martial/zones";
import { getCompanionPack } from "../data/companions";
import { bondRung } from "./bondLadder";
import { dateKey } from "./socialClock";
import { zoneUnlocked } from "./martialEngine";
import { getHousehold } from "./household";
import { THRONE_RULES, fitMult, getThrone, holderOf, isFit, regionOrder, throneValue } from "./throneBonus";

export { THRONE_RULES, getThrone, holderOf, isFit, regionOrder } from "./throneBonus";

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

/** Why a companion can't take an office now (short, for the picker), or null when they can. */
export function serveBlock(c: Companion): string | null {
  if (!c.recruited) return "Not met";
  if (c.staysInDomain) return "In their domain";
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

/** Everyone at Cloudpeak who could be asked, best fits first, then those who can serve, then by Trust. */
export function candidates(state: GameState, office: OfficeId): Candidate[] {
  return state.companions
    .filter((c) => c.recruited && !c.staysInDomain)
    .map((c) => {
      const holds = officeOf(state, c.id);
      return { c, fit: isFit(office, c.id), block: serveBlock(c), holds: holds && holds !== office ? holds : undefined };
    })
    .sort((a, b) => {
      const ra = (a.block || a.holds ? 0 : 2) + (a.fit ? 1 : 0);
      const rb = (b.block || b.holds ? 0 : 2) + (b.fit ? 1 : 0);
      return rb - ra || b.c.trust - a.c.trust;
    });
}

const bumpTrust = (companions: Companion[], deltas: Record<string, number>): Companion[] =>
  companions.map((c) => (deltas[c.id] ? { ...c, trust: Math.max(0, Math.min(100, c.trust + deltas[c.id])) } : c));

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...(state.log ?? [])].slice(0, 30);

/** Give a companion an office (the one holding it now steps down, at the usual cost). Unchanged if not allowed. */
export function appoint(state: GameState, office: OfficeId, companionId: string): GameState {
  const c = state.companions.find((x) => x.id === companionId);
  const t = getThrone(state);
  if (!c || !officeOpen(state, office) || serveBlock(c) || t.offices[office] === companionId) return state;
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

/** One audience convenes each local day once the hall stands (two can wait). Same state when nothing changes. */
export function stepThrone(state: GameState, now = Date.now()): GameState {
  if (!hallRestored(state)) return state;
  const t = getThrone(state);
  const today = dateKey(now);
  if (t.day === today) return state;
  return { ...state, throne: { ...t, day: today, banked: Math.min(THRONE_RULES.bankMax, t.banked + 1) } };
}

/** Can this case come now? Its chapter, its region open, who it needs, not heard yet. */
export function petitionAvailable(state: GameState, p: AudiencePetition): boolean {
  const t = getThrone(state);
  if (t.heard.includes(p.id) || storyChapter(state) < p.minChapter || !zoneUnlocked(state, p.region)) return false;
  const n = p.needs;
  if (n?.recruited?.some((id) => !state.companions.find((c) => c.id === id)?.recruited)) return false;
  if (n?.flag && !state.storyFlags.includes(n.flag)) return false;
  if (n?.notFlag && state.storyFlags.includes(n.notFlag)) return false;
  return true;
}

/** The next case: the earliest chapter's first, then by region. */
export function nextPetition(state: GameState, pool: AudiencePetition[] = PETITIONS): AudiencePetition | null {
  return [...pool].filter((p) => petitionAvailable(state, p)).sort((a, b) => a.minChapter - b.minChapter || a.region - b.region)[0] ?? null;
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

/** The Empress's say: her own line if written for her, else her nature's. */
export function empressSay(state: GameState, p: AudiencePetition): { c: Companion; line: string } | null {
  const id = getHousehold(state).principalId;
  const c = id ? state.companions.find((x) => x.id === id) : undefined;
  if (!c || !p.empress) return null;
  const nature: CompanionNature = getCompanionPack(c.id)?.nature ?? "grey";
  const line = p.empress.brides?.[c.id] ?? p.empress[nature];
  return line ? { c, line } : null;
}

/** The rulings the throne may give: those needing an office show only while it is held. */
export function rulingsShown(state: GameState, p: AudiencePetition): { r: AudienceRuling; i: number }[] {
  return p.rulings.map((r, i) => ({ r, i })).filter(({ r }) => !r.req?.office || Boolean(holderOf(state, r.req.office)));
}

/** A ruling that costs stones can be given only when they are in the treasury. */
export const rulingAffordable = (state: GameState, r: AudienceRuling) => state.stones + (r.stones ?? 0) >= 0;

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
  return {
    renown: Math.round(renown > 0 ? renown * (1 + throneValue(state, "renownMult")) : renown),
    dread: Math.round(dread > 0 ? dread * (1 + throneValue(state, "dreadMult")) : dread),
    influence: r.influence ?? 0,
    stones: r.stones ?? 0,
    order: Math.round(order < 0 ? order * (1 - throneValue(state, "orderGuard")) : order),
    trust,
    flags: [`aud_${p.id}_${i}`, ...(r.setFlag ? [r.setFlag] : [])],
  };
}

/** Rule on a case: spends a waiting audience; unchanged if none waits or the case can't be heard. */
export function holdAudience(state: GameState, petitionId: string, i: number, pool: AudiencePetition[] = PETITIONS): GameState {
  const p = pool.find((x) => x.id === petitionId);
  const t = getThrone(state);
  if (!p || t.banked < 1 || !petitionAvailable(state, p) || !rulingsShown(state, p).some((x) => x.i === i)) return state;
  if (!rulingAffordable(state, p.rulings[i])) return state;
  const res = rulingResult(state, p, i);
  const order = [...(t.order ?? [])];
  while (order.length < ZONES.length) order.push(THRONE_RULES.orderBase);
  order[p.region] = Math.max(0, Math.min(100, regionOrder(state, p.region) + res.order));
  const throne: ThroneState = {
    ...t,
    banked: t.banked - 1,
    heard: [...t.heard, p.id],
    rulings: { ...t.rulings, [p.id]: i },
    order,
  };
  return {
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
}

/** The outcome's compact fact line: “Renown +4 · Misty Thickets Order +5 · Lu Chen Trust +2”. */
export function rulingFacts(state: GameState, p: AudiencePetition, res: RulingResult): string[] {
  const sign = (n: number) => (n > 0 ? `+${n.toLocaleString()}` : `−${Math.abs(n).toLocaleString()}`);
  const out: string[] = [];
  if (res.renown) out.push(`Renown ${sign(res.renown)}`);
  if (res.dread) out.push(`Dread ${sign(res.dread)}`);
  if (res.influence) out.push(`Influence ${sign(res.influence)}`);
  if (res.stones) out.push(`Stones ${sign(res.stones)}`);
  if (res.order) out.push(`${ZONES[p.region]?.name ?? "Region"} Order ${sign(res.order)}`);
  for (const [id, n] of Object.entries(res.trust)) {
    const c = state.companions.find((x) => x.id === id);
    if (c) out.push(`${c.name} Trust ${sign(n)}`);
  }
  return out;
}

/** The hall's fact line: “2 waiting · Order ▲ 3 regions”. */
export function throneFacts(state: GameState, pool: AudiencePetition[] = PETITIONS): string {
  const waiting = audiencesWaiting(state, pool);
  const order = getThrone(state).order ?? [];
  const high = order.filter((n) => n >= THRONE_RULES.orderHigh).length;
  const low = order.filter((n) => n <= THRONE_RULES.orderLow).length;
  return [
    waiting > 0 ? `${waiting} waiting` : getThrone(state).heard.length ? `${getThrone(state).heard.length} heard` : "",
    high > 0 ? `Order ▲ ${high} ${high === 1 ? "region" : "regions"}` : "",
    low > 0 ? `Unrest ${low}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

/** An office open, empty, and someone able to take it: the next-step slip says so. */
export function emptySeal(state: GameState): OfficeDef | undefined {
  if (!hallRestored(state)) return undefined;
  const t = getThrone(state);
  const able = state.companions.some((c) => !serveBlock(c) && !officeOf(state, c.id));
  return able ? openOffices(state).find((o) => !t.offices[o.id] || !holderOf(state, o.id)) : undefined;
}

/** What a holder says on taking the seal. */
export function sealLine(office: OfficeId, companionId: string): string {
  const d = officeDef(office);
  return d.sealLines[companionId] ?? d.sealLines.generic;
}

export { fitMult };
