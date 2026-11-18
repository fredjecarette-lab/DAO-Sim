// Spirit roots: the five phases plus rare Thunder and Ice. Chosen or rolled once.

import type { IdleSkillId } from "../../types/game";
import type { Element, SpiritRoot } from "../../types/cultivation";
import { CULTIVATION_TUNING as T } from "./tuning";

export interface ElementDef {
  id: Element;
  name: string;
  glyph: string;
  color: string;
  rare?: boolean;
  /** Life skills this root speeds up. */
  skills: IdleSkillId[];
  /** Signature effect, per purity point (× root strength). */
  signature: string;
  desc: string;
  /** Rare find used to purify this root. */
  purifyItem: string;
}

export const ELEMENTS: Record<Element, ElementDef> = {
  metal: { id: "metal", name: "Metal", glyph: "金", color: "#9a8a5c", skills: ["mining", "forging"], signature: "+2% combat power", desc: "Sharp and unyielding. Sword arts and ore answer you.", purifyItem: "earth_marrow" },
  wood: { id: "wood", name: "Wood", glyph: "木", color: "#3f7a4a", skills: ["logging", "foraging"], signature: "Pill toxicity fades 15% faster", desc: "Living Qi that heals and grows. Herbs and timber thrive in your hands.", purifyItem: "heartwood_seed" },
  water: { id: "water", name: "Water", glyph: "水", color: "#2f5f8a", skills: ["fishing"], signature: "+3% meditation Qi", desc: "Patient and deep. Your meditations flow without end.", purifyItem: "turtle_shell" },
  fire: { id: "fire", name: "Fire", glyph: "火", color: "#b8452c", skills: ["alchemy", "cooking"], signature: "Pills 4% stronger", desc: "Fierce and refining. The cauldron's flame obeys you.", purifyItem: "ancient_lingzhi" },
  earth: { id: "earth", name: "Earth", glyph: "土", color: "#a4772c", skills: ["tempering"], signature: "−1% Qi deviation risk", desc: "Steady as the mountain. Your foundation rarely cracks.", purifyItem: "beast_egg" },
  thunder: { id: "thunder", name: "Thunder", glyph: "雷", color: "#6d4fa3", rare: true, skills: ["hunting", "mining"], signature: "+2% breakthrough chance", desc: "A rare mutated root. Heaven's lightning recognises its own.", purifyItem: "dao_fruit" },
  ice: { id: "ice", name: "Ice", glyph: "冰", color: "#5f8fa8", rare: true, skills: ["scribing", "fishing"], signature: "+2 Comprehension", desc: "A rare mutated root. A cold, clear mind sees the Dao.", purifyItem: "dao_fruit" },
};

export const BASIC_ELEMENTS: Element[] = ["metal", "wood", "water", "fire", "earth"];

export const PURITY_NAMES = ["", "Turbid", "Common", "Refined", "Heavenly", "Primordial"];
export const MAX_PURITY = 5;

/** Fewer roots = purer cultivation. A single root is strongest. */
export function rootStrength(rootCount: number): number {
  return rootCount <= 1 ? 1.25 : rootCount === 2 ? 0.85 : 0.65;
}

/** Sum over roots: purity × strength for roots matching `match`. */
export function rootPower(roots: SpiritRoot[], match: (e: Element) => boolean): number {
  const s = rootStrength(roots.length);
  return roots.reduce((sum, r) => (match(r.element) ? sum + r.purity * s : sum), 0);
}

/** Technique element ("Metal") → Element id. */
export function elementOf(label: string | undefined): Element | null {
  if (!label) return null;
  const k = label.toLowerCase() as Element;
  return ELEMENTS[k] ? k : null;
}

/** What purifying a root to `toPurity` costs: rare finds + Spirit Stones (+ Dao Fruit from Heavenly on). */
export function purifyCost(root: SpiritRoot): { items: Record<string, number>; stones: number } | null {
  if (root.purity >= MAX_PURITY) return null;
  const to = root.purity + 1;
  const item = ELEMENTS[root.element].purifyItem;
  const items: Record<string, number> = { [item]: to - 1 };
  if (to >= 4 && item !== "dao_fruit") items.dao_fruit = to - 3;
  return { items, stones: Math.round(200 * Math.pow(3, to - 2)) };
}

/** "Choose" path: one root of your choice at Common purity. */
export function chosenRoot(element: Element): SpiritRoot[] {
  return [{ element, purity: 2 }];
}

/**
 * "Roll fate" path: 1–3 random roots. Fewer roots tend to be purer; 8% chance a rare
 * Thunder / Ice root replaces one. Average power is a little above the safe choice.
 */
export function rollRoots(rand: () => number = Math.random): SpiritRoot[] {
  const r = rand();
  const count = r < 0.3 ? 1 : r < 0.75 ? 2 : 3;
  const pool = [...BASIC_ELEMENTS];
  const roots: SpiritRoot[] = [];
  for (let i = 0; i < count; i += 1) {
    const idx = Math.floor(rand() * pool.length);
    const element = pool.splice(idx, 1)[0];
    const p = rand();
    const purity = count === 1 ? (p < 0.15 ? 4 : p < 0.6 ? 3 : 2) : count === 2 ? (p < 0.25 ? 3 : 2) : p < 0.12 ? 3 : p < 0.7 ? 2 : 1;
    roots.push({ element, purity });
  }
  if (rand() < 0.08) roots[0] = { element: rand() < 0.5 ? "thunder" : "ice", purity: Math.max(2, roots[0].purity) };
  return roots;
}

export function describeRoots(roots: SpiritRoot[]): string {
  if (roots.length === 0) return "Not yet awakened";
  return roots.map((r) => `${PURITY_NAMES[r.purity]} ${ELEMENTS[r.element].name}`).join(" · ");
}

/** Root bonuses used by the economy (fractions, chance points). */
export function rootBonuses(roots: SpiritRoot[]) {
  const p = (e: Element) => rootPower(roots, (x) => x === e);
  return {
    powerMult: 0.02 * p("metal"),
    toxicityDecay: 0.15 * p("wood"),
    tapQiMult: 0.03 * p("water"),
    pillPotency: 0.04 * p("fire"),
    deviationRisk: 0.01 * p("earth"),
    breakBonus: 2 * p("thunder"),
    comprehension: 2 * p("ice"),
  };
}

/** Life-skill speed from your roots for one skill. */
export function rootSkillSpeed(roots: SpiritRoot[], skill: IdleSkillId): number {
  return T.rootSkillSpeedPerPurity * rootPower(roots, (e) => ELEMENTS[e].skills.includes(skill));
}
