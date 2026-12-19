// Gear sets for the Hero tab and auto-equip: a hunting ground's line (2 / 4 / 6 pieces) and a realm maiden's regalia
// (2 / 3 / 5). What you wear of each, what more you own, the next bonus, and a fight value to compare loadouts by
// (owner, Dec 2026: “I just press auto equip and forget about it”; sets and stats should be worth looking at).

import { SET_BONUS } from "../data/martial/gearLines";
import { REGALIA_SET, regaliaRealmOf } from "../data/martial/regalia";
import { HERO_POSITIONS, posSlot } from "../data/martial/slots";
import { ZONES } from "../data/martial/zones";
import { realmHall } from "../data/realmHalls";
import { calculateEconomyRates } from "../data/gameData";
import type { EquipPos, GameState, GearInstance } from "../types/game";
import { canWear, huntProfile, zoneIndexOf, type HuntProfile } from "./martialEngine";

export type SetKey = string;
export interface SetTier {
  pieces: number;
  text: string;
}

/** "line:3" for a hunting ground's line, "regalia:<realm>" for a maiden's regalia; none for other gear. */
export function setKeyOf(g: Pick<GearInstance, "line" | "recipeId">): SetKey | null {
  const realm = regaliaRealmOf(g.recipeId);
  if (realm) return `regalia:${realm}`;
  return g.line !== undefined ? `line:${g.line}` : null;
}

export function setName(key: SetKey): string {
  const [kind, id] = key.split(":");
  if (kind === "regalia") return realmHall(id)?.regalia.setName ?? "Regalia";
  const z = ZONES[Number(id)];
  return z?.gear?.setName ?? z?.name ?? "Set";
}

/** The set's short name for chips ("Mist-Fox"). */
export function setShortName(key: SetKey): string {
  const [kind, id] = key.split(":");
  if (kind === "regalia") return realmHall(id)?.regalia.setName.replace(/^Regalia of (the )?/, "") ?? "Regalia";
  const z = ZONES[Number(id)];
  return z?.gear?.prefix ?? z?.name ?? "Set";
}

const SHORT_LINE: Record<number, string> = { 2: "+6% Atk", 4: "+8% Def · +6% HP", 6: "+12% dmg · +15% spoils on its ground" };
const SHORT_REGALIA: Record<number, string> = { 2: "+5% Atk", 3: "+6% Def · +6% HP", 5: "+8% Atk · +8% HP" };

export function setTiers(key: SetKey): SetTier[] {
  return key.startsWith("regalia:")
    ? REGALIA_SET.map((b) => ({ pieces: b.pieces, text: SHORT_REGALIA[b.pieces] ?? b.text }))
    : SET_BONUS.map((b) => ({ pieces: b.pieces, text: SHORT_LINE[b.pieces] ?? b.text }));
}

export interface HeroSet {
  key: SetKey;
  name: string;
  short: string;
  /** Pieces of it you wear (that your level lets you wear). */
  worn: number;
  /** Pieces of it you could wear now: worn plus spare ones nobody else wears, one per slot position. */
  reach: number;
  /** Pieces needed for its last bonus. */
  full: number;
  tiers: SetTier[];
  /** The next bonus past what you wear, if any. */
  next: SetTier | null;
  /** The ground the line drops on (index), for a "hunt there" link; none for regalia. */
  zone?: number;
}

function heldByCompanions(state: GameState): Set<string> {
  const out = new Set<string>();
  Object.values(state.companionGear ?? {}).forEach((slots) => Object.values(slots ?? {}).forEach((uid) => uid && out.add(uid)));
  return out;
}

/** The pieces you could put on, by uid (yours or spare, wearable at your level). */
function wearable(state: GameState): GearInstance[] {
  const held = heldByCompanions(state);
  return state.inventoryGear.filter((g) => !held.has(g.uid) && canWear(state, g));
}

/** How many positions a set's pieces can fill at once (two rings fit, one of each other slot). */
function fillable(pieces: GearInstance[]): number {
  const bySlot = new Map<string, number>();
  pieces.forEach((g) => bySlot.set(g.slot, (bySlot.get(g.slot) ?? 0) + 1));
  let n = 0;
  bySlot.forEach((c, slot) => (n += Math.min(c, slot === "ring" ? 2 : 1)));
  return n;
}

/** Every set you wear or own a piece of, worn first, then the higher grounds. */
export function heroSets(state: GameState): HeroSet[] {
  const wornUids = new Set(Object.values(state.protagonistGear ?? {}).filter(Boolean) as string[]);
  const groups = new Map<SetKey, GearInstance[]>();
  for (const g of wearable(state)) {
    const key = setKeyOf(g);
    if (!key) continue;
    groups.set(key, [...(groups.get(key) ?? []), g]);
  }
  const out: HeroSet[] = [];
  groups.forEach((pieces, key) => {
    const tiers = setTiers(key);
    const full = tiers[tiers.length - 1].pieces;
    // Past its last bonus a set's extra pieces add nothing more, so the count stops there.
    const worn = Math.min(full, pieces.filter((g) => wornUids.has(g.uid)).length);
    const reach = Math.min(full, fillable(pieces));
    out.push({
      key,
      name: setName(key),
      short: setShortName(key),
      worn,
      reach,
      full,
      tiers,
      next: tiers.find((t) => t.pieces > worn) ?? null,
      zone: key.startsWith("line:") ? Number(key.slice(5)) : undefined,
    });
  });
  return out.sort((a, b) => b.worn - a.worn || (b.zone ?? 99) - (a.zone ?? 99) || b.reach - a.reach);
}

/** A set you could lift to its next bonus with pieces you already own. */
export const canRaise = (s: HeroSet) => Boolean(s.next && s.reach >= s.next.pieces);

/** One number for how well a loadout fights: blows × the square root of health and guard. The damage of a full
 *  set on the ground you hunt counts there. */
export function fightValue(p: HuntProfile, zone = -1): number {
  const zoneDmg = zone >= 0 ? p.zoneBonus[zone]?.dmg ?? 0 : 0;
  const crit = 1 + p.crit * (p.critMult - 1);
  return p.atk * crit * (1 + zoneDmg) * Math.sqrt(Math.max(1, p.maxHp)) * Math.sqrt(Math.max(1, p.def));
}

/** Your hunting stats if you wore this loadout instead. */
export function profileWith(state: GameState, gear: Partial<Record<EquipPos, string>>, rates = calculateEconomyRates(state)): HuntProfile {
  return huntProfile({ ...state, protagonistGear: gear }, rates);
}

/** The ground you are hunting now, if any. */
export function huntingZone(state: GameState): number {
  const t = state.activeTask?.kind === "hunt" ? state.activeTask : null;
  return t ? zoneIndexOf(t.zoneId) : -1;
}

/** `base` with `n` pieces of a set put on where they cost least, never another set piece already there. */
export function withSetPieces(
  state: GameState,
  base: Partial<Record<EquipPos, string>>,
  key: SetKey,
  n: number,
  score: (g: GearInstance) => number
): Partial<Record<EquipPos, string>> {
  const byUid = new Map(state.inventoryGear.map((g) => [g.uid, g]));
  const out = { ...base };
  const pieces = wearable(state).filter((g) => setKeyOf(g) === key);
  const placed = HERO_POSITIONS.filter((pos) => {
    const g = out[pos] ? byUid.get(out[pos]!) : undefined;
    return g && setKeyOf(g) === key;
  });
  let need = n - placed.length;
  if (need <= 0) return out;
  // Each candidate move: a set piece into a free position of its slot, cheapest loss first.
  const used = new Set(Object.values(out).filter(Boolean) as string[]);
  const moves: { pos: EquipPos; g: GearInstance; loss: number }[] = [];
  for (const g of pieces) {
    if (used.has(g.uid)) continue;
    for (const pos of HERO_POSITIONS) {
      if (posSlot(pos) !== g.slot || placed.includes(pos)) continue;
      const cur = out[pos] ? byUid.get(out[pos]!) : undefined;
      moves.push({ pos, g, loss: (cur ? score(cur) : 0) - score(g) });
    }
  }
  moves.sort((a, b) => a.loss - b.loss);
  const taken = new Set<EquipPos>();
  for (const m of moves) {
    if (need <= 0) break;
    if (taken.has(m.pos) || used.has(m.g.uid)) continue;
    out[m.pos] = m.g.uid;
    taken.add(m.pos);
    used.add(m.g.uid);
    need--;
  }
  return out;
}
