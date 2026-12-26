// Inner Arts: Meditation spots and Dao Rites blessings.

import type { BuffEffects } from "../../types/skills";
import type { Element } from "../../types/cultivation";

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
  /** Phase 8: Qi density (multiplies idle Qi while you sit here). Each spot on the open road sits about
   * 10–20% above the last (Dec 2026), so moving up is felt; realm Qi totals assume the best open spot. */
  density: number;
  /** Phase 8: the spot's element ("all" matches every root). Matching a root adds density. */
  element: Element | "all";
  /** Phase 8: a Sect building level needed (e.g. the Spirit Vein). */
  reqBuilding?: { id: string; level: number };
  /** Phase 8: a realm outpost you must have opened (REALM_OUTPOSTS id). */
  reqOutpost?: string;
  /** Phase 8: one-time item offering to attune the spot. */
  attune?: { key: string; qty: number }[];
}

/**
 * Meditation runs all the time (also offline) beside whatever else you do, so it is paced slower than the skills
 * that share your one activity: at a third of the first tuning, 99 takes about 50–60 days of meditation (2–3 months
 * of play) instead of 15–19 (playtest: "Meditation 41 after 2 or 3 days feels fast"). Better spots still open
 * around when your realm allows them (the realm is the later gate).
 */
export const MEDITATION_PACE = 1 / 3;

const SPOTS_AS_TUNED: MeditationSpotDef[] = [
  { id: "quiet_cave", name: "Quiet Cave", glyph: "洞", reqLevel: 1, reqRealm: 0, xpPerSec: 2, density: 1, element: "earth", effects: {}, effectText: "A calm place to begin.", desc: "Your old meditation cave behind the sect." },
  { id: "sect_vein", name: "Sect Spirit Vein", glyph: "脈", reqLevel: 5, reqRealm: 0, reqBuilding: { id: "spirit_vein", level: 2 }, xpPerSec: 2.6, density: 1.12, element: "earth", effects: {}, effectText: "Spirit Gathering Array perks add density", desc: "Sit directly on the dragon vein beneath Cloudpeak. Every Spirit Vein upgrade strengthens its array." },
  { id: "misty_waterfall", name: "Misty Waterfall", glyph: "瀑", reqLevel: 10, reqRealm: 1, xpPerSec: 3.2, density: 1.15, element: "water", effects: { qiMult: 0.05 }, effectText: "+5% idle Qi", desc: "The roar of water drowns out distraction." },
  { id: "pine_grove", name: "Whispering Pine Grove", glyph: "松", reqLevel: 15, reqRealm: 1, attune: [{ key: "pine_resin", qty: 8 }], xpPerSec: 3.6, density: 1.3, element: "wood", effects: { skillXp: 0.03 }, effectText: "+3% all skill XP", desc: "Burn pine resin to wake the grove's old spirit. It hums with living Qi." },
  { id: "moon_peak", name: "Moon-Gazing Peak", glyph: "月", reqLevel: 25, reqRealm: 2, xpPerSec: 4.6, density: 1.35, element: "ice", effects: { qiMult: 0.05 }, masteryMult: 1.5, effectText: "+5% idle Qi · technique mastery 50% faster", desc: "Moonlight polishes your understanding of your art." },
  { id: "azure_spring", name: "Azure Mist Spring", glyph: "泉", reqLevel: 30, reqRealm: 3, reqOutpost: "azure_mist_valley", xpPerSec: 5.2, density: 1.5, element: "wood", effects: { qiMult: 0.05 }, effectText: "+5% idle Qi", desc: "A hidden spring in the valley you claimed. The mist is half Qi." },
  { id: "thunder_cliff", name: "Thunder-Struck Cliff", glyph: "雷", reqLevel: 40, reqRealm: 4, xpPerSec: 6.5, density: 1.55, element: "thunder", effects: { qiMult: 0.05, tapQiMult: 0.1, breakBonus: 5 }, effectText: "+5% idle Qi · +10% meditation Qi · +5% breakthrough", desc: "Lightning tempers the will before tribulation." },
  { id: "frost_cave", name: "Frostveil Glacier Cave", glyph: "冰", reqLevel: 45, reqRealm: 5, reqOutpost: "frostveil_domain", xpPerSec: 7.2, density: 1.75, element: "ice", effects: {}, masteryMult: 1.3, effectText: "Technique mastery 30% faster", desc: "Inside the glacier, thought itself slows and sharpens." },
  { id: "ashen_pit", name: "Ashen Forge-Pit", glyph: "爐", reqLevel: 50, reqRealm: 5, reqOutpost: "ashen_blade_wastes", xpPerSec: 7.8, density: 1.8, element: "fire", effects: { craftSpeed: 0.05 }, effectText: "+5% crafting speed", desc: "Sit at the lip of a molten pit where ancient blades were born." },
  { id: "starlit_void", name: "Starlit Void Terrace", glyph: "星", reqLevel: 52, reqRealm: 6, xpPerSec: 9, density: 1.85, element: "metal", effects: { qiMult: 0.1 }, insightEveryHours: 3, effectText: "+10% idle Qi · +1 Dao Insight every 3h", desc: "Between the stars, the Dao whispers." },
  { id: "phoenix_roost", name: "Phoenix Wutong Roost", glyph: "鳳", reqLevel: 55, reqRealm: 7, attune: [{ key: "phoenix_feather", qty: 1 }, { key: "wutong_wood", qty: 4 }], xpPerSec: 10.5, density: 2.05, element: "fire", effects: { injuryReduce: 0.15 }, effectText: "Injuries 15% shorter", desc: "Offer a phoenix feather on the old wutong tree and the roost accepts you." },
  { id: "starfall_court", name: "Starfall Observatory", glyph: "觀", reqLevel: 60, reqRealm: 8, reqOutpost: "starfall_celestial_court", xpPerSec: 11.5, density: 2.15, element: "metal", effects: { qiMult: 0.05 }, insightEveryHours: 4, effectText: "+5% idle Qi · +1 Dao Insight every 4h", desc: "The celestial court's observatory, now yours." },
  { id: "dao_heart", name: "Heart of the Dao", glyph: "道", reqLevel: 65, reqRealm: 8, xpPerSec: 13, density: 2.3, element: "all", effects: { qiMult: 0.15, skillXp: 0.1 }, effectText: "+15% idle Qi · +10% all skill XP", desc: "Where heaven and earth meet in your own chest." },
  // Late realms (pacing check, Nov 2026: no new spot after realm 8). Levels near what an engaged player has on
  // arriving at each realm (review: Lv.78-99 lagged the realms by months).
  { id: "roc_eyrie", name: "Thunder Roc Eyrie", glyph: "霆", reqLevel: 68, reqRealm: 9, xpPerSec: 14, density: 2.5, element: "thunder", effects: { tapQiMult: 0.2, breakBonus: 6 }, effectText: "+20% meditation Qi · +6% breakthrough chance", desc: "A ledge among the roc nests, where every storm passes through you first." },
  { id: "cloud_whale_back", name: "Cloud-Whale’s Back", glyph: "鯨", reqLevel: 72, reqRealm: 10, xpPerSec: 15, density: 2.7, element: "water", effects: { qiMult: 0.1, detox: 0.3 }, effectText: "+10% idle Qi · pill toxicity fades 30% faster", desc: "Sit on a sleeping cloud whale as it drifts above the world. It does not mind." },
  { id: "fallen_star_crater", name: "Fallen-Star Crater", glyph: "隕", reqLevel: 76, reqRealm: 11, attune: [{ key: "fallen_star_core", qty: 2 }, { key: "astral_horn", qty: 2 }], xpPerSec: 16, density: 3.0, element: "metal", effects: { qiMult: 0.1, heartWard: 0.15 }, insightEveryHours: 3, effectText: "+10% idle Qi · +15% against Heart Demons · +1 Dao Insight every 3h", desc: "Offer star cores to the crater and the fallen star lets you sit in its warmth." },
  { id: "pagoda_summit", name: "Nine-Heavens Pagoda Summit", glyph: "塔", reqLevel: 80, reqRealm: 12, xpPerSec: 17, density: 3.1, element: "earth", effects: { qiMult: 0.15 }, masteryMult: 1.5, effectText: "+15% idle Qi · technique mastery 50% faster", desc: "The top floor of a pagoda older than the sects. The old masters left their silence behind." },
  { id: "unwritten_page", name: "The Unwritten Page", glyph: "白", reqLevel: 85, reqRealm: 13, xpPerSec: 18, density: 3.4, element: "all", effects: { qiMult: 0.2, skillXp: 0.15 }, effectText: "+20% idle Qi · +15% all skill XP", desc: "At the edge of the Heavenly Script a blank page waits. Sit on it and write yourself." },
];
export const MEDITATION_SPOTS: MeditationSpotDef[] = SPOTS_AS_TUNED.map((sp) => ({ ...sp, xpPerSec: Math.round(sp.xpPerSec * MEDITATION_PACE * 100) / 100 }));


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
  { id: "purifying_rite", name: "Purifying Rite", glyph: "淨", reqLevel: 20, reqRealm: 1, costPerMin: 0.8, effects: { detox: 1.5 }, effectText: "Pill toxicity fades 150% faster" },
  { id: "heaven_favour", name: "Heaven’s Favour", glyph: "天", reqLevel: 35, reqRealm: 2, costPerMin: 1.5, effects: { breakBonus: 8, heartWard: 0.05 }, effectText: "+8% breakthrough chance · +5% against Heart Demons" },
  { id: "bountiful_earth", name: "Bountiful Earth", glyph: "豐", reqLevel: 50, reqRealm: 3, costPerMin: 2, effects: { doubleDrop: 0.08 }, effectText: "+8% double gathering drops" },
  { id: "thunder_ward", name: "Thunder Ward", glyph: "護", reqLevel: 65, reqRealm: 5, costPerMin: 3, effects: { breakBonus: 12, injuryReduce: 0.2 }, effectText: "+12% breakthrough · injuries 20% shorter" },
  { id: "hearth_of_ancestors", name: "Hearth of the Ancestors", glyph: "爐", reqLevel: 75, reqRealm: 7, costPerMin: 3.5, effects: { skillXp: 0.08, craftSpeed: 0.06 }, effectText: "+8% all skill XP · +6% crafting speed" },
  { id: "sovereign_mandate", name: "Sovereign’s Mandate", glyph: "君", reqLevel: 85, reqRealm: 8, costPerMin: 4, effects: { qiMult: 0.12, powerMult: 0.1 }, effectText: "+12% idle Qi · +10% combat power" },
];
