// A companion's bond moved: Affection, Trust and Awe, each held to 0..100. What a full bond has no room for goes into
// battle experience, on the same levels the hunt and the Training Grounds give (owner's save, Dec 2026: sixteen hearts
// of seventeen at 100, so every gift, gathering and shared hour gave exactly nothing).
import type { Companion } from "../types/game";
import { formatNum } from "../utils/formatNum";
import { withBattleXp } from "./training";

/** Battle experience for each point a full bond could not hold. */
export const BOND_OVERFLOW_XP = 100;

export interface BondDelta {
  affection?: number;
  trust?: number;
  awe?: number;
}

type Bonded = Pick<Companion, "affection" | "trust" | "awe">;
const KEYS = ["affection", "trust", "awe"] as const;
const clamp = (n: number) => Math.max(0, Math.min(100, n));

/** Points of `d` past 100. */
const spill = (c: Bonded, d: BondDelta): number => KEYS.reduce((n, k) => n + ((d[k] ?? 0) > 0 ? Math.max(0, (c[k] ?? 0) + d[k]! - 100) : 0), 0);

/** Battle experience `d` would give, a full bond counted. */
export const bondOverflowXp = (c: Bonded, d: BondDelta): number => Math.round(spill(c, d) * BOND_OVERFLOW_XP);

export function withBond<C extends Companion>(c: C, d: BondDelta): C {
  const next = { ...c };
  for (const k of KEYS) if (d[k]) next[k] = clamp((c[k] ?? 0) + d[k]!);
  const xp = bondOverflowXp(c, d);
  return xp > 0 ? withBattleXp(next, xp) : next;
}

/** What `d` really gives: “+2 Affection · +4 Trust · +600 battle XP”. */
export function bondLine(c: Bonded & Pick<Companion, "gender">, d: BondDelta): string {
  const names = { affection: c.gender === "male" ? "Brotherhood" : "Affection", trust: "Trust", awe: "Awe" };
  const out: string[] = [];
  for (const k of KEYS) {
    const gain = clamp((c[k] ?? 0) + (d[k] ?? 0)) - (c[k] ?? 0);
    if (d[k] && gain) out.push(`${gain > 0 ? "+" : "−"}${Math.abs(gain)} ${names[k]}`);
  }
  const xp = bondOverflowXp(c, d);
  if (xp) out.push(`+${formatNum(xp)} battle XP`);
  return out.join(" · ");
}
