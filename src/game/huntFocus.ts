// What you hunt a ground for, and the week's hunt. The hunt had one decision (which creature), made once and never
// again (audit, Dec 2026). Two standing things now, both set once and running while you are away:
// - a focus per ground: even, spoils, training or trophies. Each gives up some of the rest, so none is simply best;
//   the choice is kept for that ground until you change it.
// - the week's hunt: every open ground asks, each real week, for so many kills hunted a certain way (a stance, a
//   focus, or two pieces of its own gear worn). Kills made that way count by themselves; at the count the reward goes
//   to your stores. No claim, no card.
// Secret Groves keep their own spoils (game/groveSpoils.ts) and take neither.

import type { GameState, ResourceKey } from "../types/game";
import type { CombatStance, HuntFocus } from "../types/martial";
import { ZONES } from "../data/martial/zones";
import { MARTIAL_TUNING as T } from "../data/martial/tuning";

export interface FocusEffect {
  name: string;
  glyph: string;
  /** Multipliers on a kill's Spirit Stones, its drops, its experience, and the odds of gear, a keepsake or a cub. */
  stones: number;
  drops: number;
  xp: number;
  finds: number;
  /** The trade in a line, for the ground's card. */
  line: string;
}

export const HUNT_FOCUS: Record<HuntFocus, FocusEffect> = {
  even: { name: "Even", glyph: "衡", stones: 1, drops: 1, xp: 1, finds: 1, line: "No trade" },
  spoils: { name: "Spoils", glyph: "財", stones: 1.25, drops: 1.25, xp: 0.8, finds: 1, line: "Stones and drops +25% · XP −20%" },
  training: { name: "Training", glyph: "練", stones: 0.75, drops: 0.75, xp: 1.2, finds: 1, line: "XP +20% · stones and drops −25%" },
  trophies: { name: "Trophies", glyph: "珍", stones: 0.9, drops: 1, xp: 0.9, finds: 1.5, line: "Gear, keepsakes and cubs +50% · XP and stones −10%" },
};
export const FOCUS_ORDER: HuntFocus[] = ["even", "spoils", "training", "trophies"];

export const focusOf = (state: Pick<GameState, "martial">, zoneId: string): HuntFocus => {
  const f = state.martial?.focus?.[zoneId];
  return f && HUNT_FOCUS[f] ? f : "even";
};

/** Hunt this ground for something else (kept until changed). */
export function setHuntFocus(state: GameState, zoneId: string, focus: HuntFocus): GameState {
  if (!state.martial || !ZONES.some((z) => z.id === zoneId) || !HUNT_FOCUS[focus] || focusOf(state, zoneId) === focus) return state;
  const all = { ...(state.martial.focus ?? {}) };
  if (focus === "even") delete all[zoneId];
  else all[zoneId] = focus;
  return { ...state, martial: { ...state.martial, focus: all } };
}

/** A whole number of drops from a scaled quantity: the fraction is a chance of one more. */
export const scaledQty = (qty: number, mult: number, rnd: () => number = Math.random): number => {
  const v = qty * mult;
  const whole = Math.floor(v);
  return whole + (rnd() < v - whole ? 1 : 0);
};

// ----------------------------------------------------------------------------- the week's hunt

export const WEEKLY_HUNT = {
  /** Kills made the asked way. */
  kills: 300,
  /** Pieces of the ground's own gear a "set" week asks you to wear. */
  setPieces: 2,
  /** The reward: Spirit Stones worth this many guardian-rank kills, this much of the ground's creature material,
   *  and Refining Essence (more on a farther ground). */
  stonesKills: 150,
  material: 20,
  essence: 6,
  essencePerGround: 2,
} as const;

export type WeeklyAsk = { kind: "stance"; stance: CombatStance } | { kind: "focus"; focus: HuntFocus } | { kind: "set" };

const ASKS: WeeklyAsk[] = [
  { kind: "stance", stance: "fierce" },
  { kind: "focus", focus: "spoils" },
  { kind: "stance", stance: "guarded" },
  { kind: "set" },
  { kind: "focus", focus: "training" },
  { kind: "stance", stance: "precise" },
  { kind: "focus", focus: "trophies" },
];

/** Local weeks since Monday 5 January 1970 (the week turns at the player's Monday midnight, as the seasons do). */
export function weekOf(now = Date.now()): number {
  const d = new Date(now);
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
  return Math.floor((day - 4) / 7);
}

/** What a ground asks this week: it changes every week, and neighbouring grounds ask different things. */
export function weeklyAsk(week: number, zi: number): WeeklyAsk {
  const n = ASKS.length;
  let ask = ASKS[(((week + zi * 3) % n) + n) % n];
  // A ground with no gear of its own asks for the next thing on the list.
  if (ask.kind === "set" && !ZONES[zi]?.gear) ask = ASKS[(((week + zi * 3 + 1) % n) + n) % n];
  return ask;
}

const STANCE_NAME: Record<CombatStance, string> = { balanced: "Balanced", precise: "Precise", fierce: "Fierce", guarded: "Guarded" };

/** The ask in a few words ("Fierce stance", "Hunt for spoils", "2 of its gear worn"). */
export function askLabel(ask: WeeklyAsk): string {
  if (ask.kind === "stance") return `${STANCE_NAME[ask.stance]} stance`;
  if (ask.kind === "focus") return `Hunt for ${HUNT_FOCUS[ask.focus].name.toLowerCase()}`;
  return `${WEEKLY_HUNT.setPieces} of its gear worn`;
}

/** Are you hunting this ground the way its week asks? `sets` is the worn pieces per gear line (combatGear().sets). */
export function askMet(state: Pick<GameState, "martial">, zi: number, ask: WeeklyAsk, sets: Record<number, number>): boolean {
  if (ask.kind === "stance") return (state.martial?.stance ?? "balanced") === ask.stance;
  if (ask.kind === "focus") return focusOf(state, ZONES[zi]?.id ?? "") === ask.focus;
  return (sets[zi] ?? 0) >= WEEKLY_HUNT.setPieces;
}

export interface WeeklyReward {
  stones: number;
  essence: number;
  material: { key: ResourceKey; amount: number } | null;
}

export function weeklyReward(zi: number): WeeklyReward {
  const W = WEEKLY_HUNT;
  const mat = ZONES[zi]?.material as ResourceKey | undefined;
  return {
    stones: Math.round((T.refPower[zi] ?? T.refPower[0]) * T.stonesPerKill * 2 * W.stonesKills),
    essence: W.essence + W.essencePerGround * zi,
    material: mat ? { key: mat, amount: W.material } : null,
  };
}

export interface WeeklyProgress {
  ask: WeeklyAsk;
  kills: number;
  need: number;
  done: boolean;
}

/** This week's hunt on a ground, as it stands. */
export function weeklyProgress(state: Pick<GameState, "martial">, zi: number, now = Date.now()): WeeklyProgress {
  const week = weekOf(now);
  const w = state.martial?.weekly;
  const id = ZONES[zi]?.id ?? "";
  const live = w && w.week === week ? w : null;
  const done = Boolean(live?.paid.includes(id));
  return { ask: weeklyAsk(week, zi), kills: done ? WEEKLY_HUNT.kills : Math.min(WEEKLY_HUNT.kills, live?.kills[id] ?? 0), need: WEEKLY_HUNT.kills, done };
}

/** Count these kills toward the ground's week, if they were made the asked way; at the count, the reward is paid. */
export function countWeekly(state: GameState, zi: number, kills: number, sets: Record<number, number>, now = Date.now()): GameState {
  const zone = ZONES[zi];
  if (!zone || kills <= 0 || !state.martial) return state;
  const week = weekOf(now);
  const old = state.martial.weekly;
  // A clock set back over Monday pays nothing twice.
  if (old && old.week > week) return state;
  const w = old && old.week === week ? old : { week, kills: {} as Record<string, number>, paid: [] as string[] };
  if (w.paid.includes(zone.id)) return state;
  if (!askMet(state, zi, weeklyAsk(week, zi), sets)) return state;
  const count = (w.kills[zone.id] ?? 0) + kills;
  if (count < WEEKLY_HUNT.kills) return { ...state, martial: { ...state.martial, weekly: { ...w, kills: { ...w.kills, [zone.id]: count } } } };
  const r = weeklyReward(zi);
  const resources = { ...state.resources, refining_essence: (state.resources.refining_essence ?? 0) + r.essence };
  if (r.material) resources[r.material.key] = (resources[r.material.key] ?? 0) + r.material.amount;
  const text = `The week’s hunt in ${zone.name} is done: +${r.stones.toLocaleString()} Spirit Stones, +${r.essence} Refining Essence${r.material ? `, +${r.material.amount} of its spoils` : ""}.`;
  return {
    ...state,
    stones: state.stones + r.stones,
    resources,
    log: [`Day ${state.day}: ${text}`, ...state.log].slice(0, 30),
    martial: {
      ...state.martial,
      weekly: { ...w, kills: { ...w.kills, [zone.id]: WEEKLY_HUNT.kills }, paid: [...w.paid, zone.id] },
      recent: [{ at: now, monsterId: zone.monsters[0]?.id ?? "", text: `Week’s hunt done · ${zone.name}` }, ...state.martial.recent].slice(0, T.recentKept),
    },
  };
}
