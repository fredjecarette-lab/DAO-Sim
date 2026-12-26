// Stance arts: what Might and Vitality open as they rise (final checkup, Dec 2026: the two stance skills paid only
// Stones at their milestones, so their levels opened nothing). Every twelve levels a small named art: Might's sharpen
// your critical blows, Vitality's mend you between fights and make dishes heal more. They show on each skill's record
// and in the level-up news (data/skills/unlocks.ts) and count on the hunt (game/martialEngine.huntProfile).

export interface StanceArt {
  skill: "might" | "vitality";
  level: number;
  name: string;
  /** Short, for the record and the level-up news. */
  text: string;
  critChance?: number;
  critDamage?: number;
  /** Share of your health back after each kill. */
  regen?: number;
  /** Dishes heal this much more. */
  foodHeal?: number;
}

export const STANCE_ARTS: StanceArt[] = [
  { skill: "might", level: 10, name: "Ox-Hide Grip", text: "+1% critical blows", critChance: 0.01 },
  { skill: "might", level: 22, name: "Mountain-Splitting Swing", text: "critical blows 10% harder", critDamage: 0.1 },
  { skill: "might", level: 34, name: "Bull-Neck Stance", text: "+1% critical blows", critChance: 0.01 },
  { skill: "might", level: 46, name: "Falling-Boulder Strike", text: "critical blows 10% harder", critDamage: 0.1 },
  { skill: "might", level: 58, name: "Iron-Tide Fist", text: "+1% critical blows", critChance: 0.01 },
  { skill: "might", level: 70, name: "Peak-Cleaving Blow", text: "critical blows 10% harder", critDamage: 0.1 },
  { skill: "might", level: 82, name: "Titan’s Shoulder", text: "+1% critical blows", critChance: 0.01 },
  { skill: "might", level: 94, name: "Heaven-Toppling Force", text: "critical blows 10% harder", critDamage: 0.1 },
  { skill: "vitality", level: 12, name: "Warm Blood", text: "+0.5% health back after each kill", regen: 0.005 },
  { skill: "vitality", level: 24, name: "Strong Stomach", text: "dishes heal 5% more", foodHeal: 0.05 },
  { skill: "vitality", level: 36, name: "Deep Lungs", text: "+0.5% health back after each kill", regen: 0.005 },
  { skill: "vitality", level: 48, name: "Marrow Spring", text: "dishes heal 5% more", foodHeal: 0.05 },
  { skill: "vitality", level: 60, name: "Unbroken Breath", text: "+0.5% health back after each kill", regen: 0.005 },
  { skill: "vitality", level: 72, name: "Phoenix Pulse", text: "dishes heal 5% more", foodHeal: 0.05 },
  { skill: "vitality", level: 84, name: "Undying Ember", text: "+0.5% health back after each kill", regen: 0.005 },
  { skill: "vitality", level: 96, name: "Evergreen Body", text: "dishes heal 5% more", foodHeal: 0.05 },
];

/** What your stance arts add up to at these levels. */
export function stanceArtTotals(might: number, vitality: number) {
  const out = { critChance: 0, critDamage: 0, regen: 0, foodHeal: 0 };
  for (const a of STANCE_ARTS) {
    if (a.level > (a.skill === "might" ? might : vitality)) continue;
    out.critChance += a.critChance ?? 0;
    out.critDamage += a.critDamage ?? 0;
    out.regen += a.regen ?? 0;
    out.foodHeal += a.foodHeal ?? 0;
  }
  return out;
}
