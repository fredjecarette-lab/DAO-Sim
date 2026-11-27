// The Sovereign's household: one Principal Consort, wed in a storyline of her own (proposal, preparations, the
// court's reactions, the ceremony, the night and the morning), and Imperial Concubines taken with her blessing
// or over her objection. Domain sovereigns wed in their realms (useDomainActions) and count as consorts there.

import type { Companion, GameState } from "../types/game";
import { WEDDING_LINES } from "../data/household";
import { COURT_ON_WEDDING, HOUSEHOLD_MOMENTS, SOVEREIGN_VOWS } from "../data/household/court";
import { dateKey } from "./socialClock";

export interface HouseholdState {
  principalId?: string;
  consorts: string[];
  /** A wedding under way: proposed, then prepared (ready to hold once the sect has had its hours). */
  wedding?: { brideId: string; step: "proposed" | "prepared"; readyAt?: number };
  /** The day (dateKey) the last household moment was looked in on. */
  momentDay?: string;
  /** How the Principal Consort took each consort (her rite is replayed that way). */
  rites?: Record<string, "bless" | "grudging" | "object">;
}

export const HOUSEHOLD_TUNING = {
  /** Spirit Stones for the preparations, per realm (×(realm + 1)). */
  prepStonesPerRealm: 1500,
  prepLotus: 5,
  prepIncense: 2,
  /** Hours the sect takes to make ready once the preparations are paid. */
  prepHours: 6,
  /** Bonds needed to ask: her fifth bond scene. */
  bondScenes: 5,
  principalQi: 0.1,
  principalPower: 60,
  consortQi: 0.03,
  maxConsortBonus: 4,
};

export const getHousehold = (state: Pick<GameState, "household">): HouseholdState => state.household ?? { consorts: [] };

const logLine = (state: GameState, text: string) => [`Day ${state.day}: ${text}`, ...(state.log ?? [])].slice(0, 30);
const bump = (c: Companion, d: { affection?: number; trust?: number; jealousy?: number }): Companion => ({
  ...c,
  affection: Math.max(0, Math.min(100, c.affection + (d.affection ?? 0))),
  trust: Math.max(0, Math.min(100, c.trust + (d.trust ?? 0))),
  jealousy: Math.max(0, Math.min(100, (c.jealousy ?? 0) + (d.jealousy ?? 0))),
});

/** Domain sovereigns wed in their own realms (counted as consorts there). */
export const domainBrides = (state: GameState) =>
  state.companions.filter((c) => c.staysInDomain && state.storyFlags.includes(`wed_${c.id}`));

/** Sect women who could be asked now (her fifth bond scene, not yet wed, words written for her). */
export function eligibleBrides(state: GameState): Companion[] {
  const h = getHousehold(state);
  return state.companions.filter(
    (c) =>
      c.gender === "female" &&
      c.recruited &&
      !c.staysInDomain &&
      !c.strained &&
      (c.completedMilestones?.length ?? 0) >= HOUSEHOLD_TUNING.bondScenes &&
      c.id !== h.principalId &&
      !h.consorts.includes(c.id) &&
      Boolean(WEDDING_LINES[c.id])
  );
}

export function prepCost(state: GameState) {
  return { stones: HOUSEHOLD_TUNING.prepStonesPerRealm * (state.realmIndex + 1), lotus: HOUSEHOLD_TUNING.prepLotus, incense: HOUSEHOLD_TUNING.prepIncense };
}

/** Ask her to be the Principal Consort. */
export function propose(state: GameState, id: string): GameState | null {
  const h = getHousehold(state);
  if (h.principalId || h.wedding || !eligibleBrides(state).some((c) => c.id === id)) return null;
  const c = state.companions.find((x) => x.id === id)!;
  return {
    ...state,
    household: { ...h, wedding: { brideId: id, step: "proposed" } },
    companions: state.companions.map((x) => (x.id === id ? bump(x, { affection: 5, trust: 5 }) : x)),
    log: logLine(state, `You asked ${c.name} to be your Principal Consort. She said yes.`),
  };
}

/** Pay for the preparations; the sect needs a few hours to make ready. */
export function prepare(state: GameState, now = Date.now()): GameState | null {
  const h = getHousehold(state);
  if (h.wedding?.step !== "proposed") return null;
  const cost = prepCost(state);
  if (state.stones < cost.stones || (state.herbs.lotus ?? 0) < cost.lotus || (state.pills.lotusIncense ?? 0) < cost.incense) return null;
  return {
    ...state,
    stones: state.stones - cost.stones,
    herbs: { ...state.herbs, lotus: (state.herbs.lotus ?? 0) - cost.lotus },
    pills: { ...state.pills, lotusIncense: (state.pills.lotusIncense ?? 0) - cost.incense },
    household: { ...h, wedding: { ...h.wedding, step: "prepared", readyAt: now + HOUSEHOLD_TUNING.prepHours * 3600_000 } },
    log: logLine(state, "Cloudpeak begins to prepare a wedding: red silk on every gate, lanterns on every stair."),
  };
}

const relation = (a: Companion, b: Companion): "likes" | "dislikes" | "neutral" | "partner" | "male" => {
  if (a.gender === "male") return "male";
  if (a.interRomance?.partnerId === b.id || b.interRomance?.partnerId === a.id) return "partner";
  if (a.dislikes?.includes(b.id)) return "dislikes";
  if (a.likes?.includes(b.id)) return "likes";
  return "neutral";
};

/** How the court takes the news: up to four companions closest to you, each by how she feels about the bride. */
export function courtReactions(state: GameState, brideId: string): { id: string; name: string; text: string; kind: string }[] {
  const bride = state.companions.find((c) => c.id === brideId);
  if (!bride) return [];
  const court = state.companions
    .filter((c) => c.recruited && c.id !== brideId)
    .sort((a, b) => b.affection - a.affection)
    .slice(0, 4);
  return court.map((c, i) => {
    const kind = relation(c, bride);
    const pool = COURT_ON_WEDDING[kind];
    const line = pool[(i + c.id.length + brideId.length) % pool.length];
    return { id: c.id, name: c.name, kind, text: line.replace(/\{speaker\}/g, c.name).replace(/\{bride\}/g, bride.name) };
  });
}

/** Hold the wedding, with your vow (by path). Makes her the Principal Consort. */
export function holdWedding(state: GameState, vowIndex: number, now = Date.now()): GameState | null {
  const h = getHousehold(state);
  const w = h.wedding;
  if (!w || w.step !== "prepared" || (w.readyAt ?? 0) > now) return null;
  const bride = state.companions.find((c) => c.id === w.brideId);
  if (!bride) return null;
  const vow = SOVEREIGN_VOWS[vowIndex] ?? SOVEREIGN_VOWS[0];
  const flags = [...state.storyFlags];
  for (const f of [`wed_${bride.id}`, `principal_${bride.id}`, `household_vow_${vow.path}`]) if (!flags.includes(f)) flags.push(f);
  return {
    ...state,
    storyFlags: flags,
    household: { ...h, principalId: bride.id, wedding: undefined },
    companions: state.companions.map((c) => {
      if (c.id === bride.id) return bump(c, { affection: 10, trust: 10, jealousy: -30 });
      if (!c.recruited || c.gender !== "female") return c;
      const r = relation(c, bride);
      return bump(c, { jealousy: r === "dislikes" ? 10 : r === "likes" || r === "partner" ? -5 : 2 });
    }),
    log: logLine(state, `${bride.name} became your Principal Consort before all Cloudpeak.`),
  };
}

/** How the Principal Consort takes a new consort. */
export function consortReaction(state: GameState, id: string): "bless" | "grudging" | "object" {
  const h = getHousehold(state);
  const p = state.companions.find((c) => c.id === h.principalId);
  const c = state.companions.find((x) => x.id === id);
  if (!p || !c) return "grudging";
  const r = relation(p, c);
  return r === "likes" || r === "partner" ? "bless" : r === "dislikes" ? "object" : "grudging";
}

/** Take her as an Imperial Concubine (needs a Principal Consort; over her objection it costs her goodwill). */
export function takeConsort(state: GameState, id: string): GameState | null {
  const h = getHousehold(state);
  if (!h.principalId || !eligibleBrides(state).some((c) => c.id === id)) return null;
  const reaction = consortReaction(state, id);
  const c = state.companions.find((x) => x.id === id)!;
  const flags = state.storyFlags.includes(`consort_${id}`) ? state.storyFlags : [...state.storyFlags, `consort_${id}`];
  return {
    ...state,
    storyFlags: flags,
    household: { ...h, consorts: [...h.consorts, id], rites: { ...(h.rites ?? {}), [id]: reaction } },
    companions: state.companions.map((x) => {
      if (x.id === id) return bump(x, { affection: 8, trust: 5 });
      if (x.id === h.principalId)
        return bump(x, reaction === "object" ? { affection: -4, jealousy: 15 } : reaction === "bless" ? { affection: 3 } : { jealousy: 4 });
      return x;
    }),
    log: logLine(state, `${c.name} joined your household as an Imperial Concubine${reaction === "object" ? ", over the Principal Consort's objection" : ""}.`),
  };
}

/** Today's household moment (once a day, with a Principal Consort and a consort). */
export function householdMoment(state: GameState, now = Date.now()): { text: string; principal: Companion; consort: Companion } | null {
  const h = getHousehold(state);
  const p = state.companions.find((c) => c.id === h.principalId);
  const pool = [...h.consorts, ...domainBrides(state).map((c) => c.id)].map((id) => state.companions.find((c) => c.id === id)).filter(Boolean) as Companion[];
  if (!p || !pool.length) return null;
  const day = dateKey(now);
  const seed = [...day].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const consort = pool[seed % pool.length];
  const r = relation(p, consort);
  const lines = HOUSEHOLD_MOMENTS[r === "partner" || r === "likes" ? "likes" : r === "dislikes" ? "dislikes" : "neutral"];
  const text = lines[seed % lines.length].replace(/\{principal\}/g, p.name).replace(/\{consort\}/g, consort.name);
  return { text, principal: p, consort };
}

export const momentSeenToday = (state: GameState, now = Date.now()) => getHousehold(state).momentDay === dateKey(now);
export const markMomentSeen = (state: GameState, now = Date.now()): GameState => ({
  ...state,
  household: { ...getHousehold(state), momentDay: dateKey(now) },
});

/** Lasting gifts of the household (read by the economy). */
export function householdBonuses(state: Pick<GameState, "household" | "storyFlags" | "companions">): { qiMult: number; power: number } {
  const h = state.household;
  if (!h?.principalId) return { qiMult: 1, power: 0 };
  const consorts = Math.min(HOUSEHOLD_TUNING.maxConsortBonus, h.consorts.length);
  return { qiMult: 1 + HOUSEHOLD_TUNING.principalQi + consorts * HOUSEHOLD_TUNING.consortQi, power: HOUSEHOLD_TUNING.principalPower };
}

export { SOVEREIGN_VOWS };
export { CONSORT_RITE } from "../data/household/court";
