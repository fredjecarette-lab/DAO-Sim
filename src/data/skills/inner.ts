// Inner Arts: Meditation spots and Dao Rites blessings.

import type { BuffEffects } from "../../types/skills";

// --- Meditation --------------------------------------------------------------------

export interface MeditationSpotDef {
  id: string;
  name: string;
  glyph: string;
  reqLevel: number;
  /** Realm index needed (REALMS). */
  reqRealm: number;
  /** Meditation XP per second while cultivating here (idle, also offline). */
  xpPerSec: number;
  /** What this spot adds while you sit here. */
  effects: BuffEffects;
  /** Technique mastery gain multiplier (1 = normal). */
  masteryMult?: number;
  /** Dao Insight every N hours spent here (also offline). */
  insightEveryHours?: number;
  effectText: string;
  desc: string;
}

export const MEDITATION_SPOTS: MeditationSpotDef[] = [
  { id: "quiet_cave", name: "Quiet Cave", glyph: "洞", reqLevel: 1, reqRealm: 0, xpPerSec: 2, effects: {}, effectText: "A calm place to begin.", desc: "Your old meditation cave behind the sect." },
  { id: "misty_waterfall", name: "Misty Waterfall", glyph: "瀑", reqLevel: 10, reqRealm: 1, xpPerSec: 3.2, effects: { qiMult: 0.05 }, effectText: "+5% idle Qi", desc: "The roar of water drowns out distraction." },
  { id: "moon_peak", name: "Moon-Gazing Peak", glyph: "月", reqLevel: 25, reqRealm: 2, xpPerSec: 4.6, effects: { qiMult: 0.05 }, masteryMult: 1.5, effectText: "+5% idle Qi · technique mastery 50% faster", desc: "Moonlight polishes your understanding of your art." },
  { id: "thunder_cliff", name: "Thunder-Struck Cliff", glyph: "雷", reqLevel: 40, reqRealm: 4, xpPerSec: 6.5, effects: { qiMult: 0.05, tapQiMult: 0.1, breakBonus: 5 }, effectText: "+5% idle Qi · +10% meditation Qi · +5% breakthrough", desc: "Lightning tempers the will before tribulation." },
  { id: "starlit_void", name: "Starlit Void Terrace", glyph: "星", reqLevel: 60, reqRealm: 6, xpPerSec: 9, effects: { qiMult: 0.1 }, insightEveryHours: 3, effectText: "+10% idle Qi · +1 Dao Insight every 3h", desc: "Between the stars, the Dao whispers." },
  { id: "dao_heart", name: "Heart of the Dao", glyph: "道", reqLevel: 85, reqRealm: 8, xpPerSec: 13, effects: { qiMult: 0.15, skillXp: 0.1 }, effectText: "+15% idle Qi · +10% all skill XP", desc: "Where heaven and earth meet in your own chest." },
];

export function getMeditationSpot(id: string | undefined): MeditationSpotDef {
  return MEDITATION_SPOTS.find((s) => s.id === id) ?? MEDITATION_SPOTS[0];
}

// --- Dao Rites ------------------------------------------------------------------------

export interface BlessingDef {
  id: string;
  name: string;
  glyph: string;
  reqLevel: number;
  reqRealm: number;
  /** Devotion used per minute while active (also offline). */
  costPerMin: number;
  effects: BuffEffects;
  effectText: string;
}

export const BLESSINGS: BlessingDef[] = [
  { id: "ancestor_breath", name: "Ancestors' Breath", glyph: "息", reqLevel: 1, reqRealm: 0, costPerMin: 0.5, effects: { qiMult: 0.04 }, effectText: "+4% idle Qi" },
  { id: "diligent_hands", name: "Diligent Hands", glyph: "勤", reqLevel: 5, reqRealm: 0, costPerMin: 0.5, effects: { gatherSpeed: 0.1 }, effectText: "+10% gathering speed" },
  { id: "iron_skin", name: "Iron Skin", glyph: "鐵", reqLevel: 15, reqRealm: 0, costPerMin: 0.8, effects: { powerMult: 0.08 }, effectText: "+8% combat power" },
  { id: "clear_mind", name: "Clear Mind", glyph: "明", reqLevel: 25, reqRealm: 0, costPerMin: 1, effects: { skillXp: 0.06 }, effectText: "+6% all skill XP" },
  { id: "heaven_favour", name: "Heaven's Favour", glyph: "天", reqLevel: 35, reqRealm: 2, costPerMin: 1.5, effects: { breakBonus: 8 }, effectText: "+8% breakthrough chance" },
  { id: "bountiful_earth", name: "Bountiful Earth", glyph: "豐", reqLevel: 50, reqRealm: 3, costPerMin: 2, effects: { doubleDrop: 0.08 }, effectText: "+8% double gathering drops" },
  { id: "thunder_ward", name: "Thunder Ward", glyph: "護", reqLevel: 65, reqRealm: 5, costPerMin: 3, effects: { breakBonus: 12, injuryReduce: 0.2 }, effectText: "+12% breakthrough · injuries 20% shorter" },
  { id: "sovereign_mandate", name: "Sovereign's Mandate", glyph: "君", reqLevel: 85, reqRealm: 8, costPerMin: 4, effects: { qiMult: 0.12, powerMult: 0.1 }, effectText: "+12% idle Qi · +10% combat power" },
];
