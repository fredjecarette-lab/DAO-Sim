// Phase 8 cultivation methods: more arts per element and path, plus mastery tier effects.
// Added to TECHNIQUES in gameData.ts (after the original nine).

import type { AlignmentType, TechniqueDef } from "../../types/game";

/** The arts past the Script carry a part of what the Taiyi method makes of a devoted court (idle Qi per Affection), so
 *  with a full court each is a step up from it; without this the Taiyi method beat all four (Dec 2026). */
const BEYOND_COURT_QI = 0.0008;

export const PHASE8_TECHNIQUES: TechniqueDef[] = [
  { id: "mountain_bulwark", name: "Mountain-Bearing Bulwark Canon", path: "right", element: "Earth", desc: "The Righteous Alliance's foundation art: slow, heavy breaths that make the body a mountain. Earth arts soften the blows you take.", unlockRealm: 2, unlockTowerLevel: 1, qiPerSecMult: 1.35, tapMult: 1.25, powerBonus: 120, breakBonus: 6 },
  { id: "clear_lake_mirror", name: "Clear-Lake Mirror Heart", path: "right", element: "Water", desc: "Still the heart like a lake at dawn and heaven's Qi reflects into you. Water arts heal you as you strike.", unlockRealm: 2, unlockTowerLevel: 1, qiPerSecMult: 1.45, tapMult: 1.45, powerBonus: 70, breakBonus: 8 },
  { id: "evergreen_spring", name: "Evergreen Spring Sutra", path: "right", element: "Wood", desc: "Qi rises through you like spring sap, gentle on the meridians. Wood arts mend you each round of battle.", unlockRealm: 3, unlockTowerLevel: 2, qiPerSecMult: 1.75, tapMult: 1.6, powerBonus: 80, breakBonus: 10 },
  { id: "poison_peony", name: "Poison Peony Smiling Art", path: "villain", element: "Wood", desc: "A gentle smile over a venomous heart; the art feeds on the trust of those around you. Wood arts mend you each round.", unlockRealm: 4, unlockTowerLevel: 3, qiPerSecMult: 2.15, tapMult: 1.9, powerBonus: 160, breakBonus: 2 },
  { id: "corpse_earth", name: "Corpse-Earth Burial Art", path: "demon", element: "Earth", desc: "Sinks your breath into graveyard soil and devours the Qi of the long dead. Earth arts soften the blows you take.", unlockRealm: 5, unlockTowerLevel: 3, qiPerSecMult: 2.45, tapMult: 1.8, powerBonus: 240, breakBonus: 0 },
  { id: "blood_furnace", name: "Nine-Hells Blood Furnace", path: "demon", element: "Fire", desc: "Turns the dantian into a furnace fed with blood essence. Fast and ferocious; Fire arts empower your Martial Arts.", unlockRealm: 5, unlockTowerLevel: 4, qiPerSecMult: 2.6, tapMult: 2.2, powerBonus: 280, breakBonus: 0 },
  { id: "blade_devouring", name: "Ten-Thousand Blade Devouring", path: "demon", element: "Metal", desc: "Swallow the intent of every blade you break and make it your Qi. Metal arts add crits and sharper strikes.", unlockRealm: 6, unlockTowerLevel: 4, qiPerSecMult: 2.9, tapMult: 2.3, powerBonus: 340, breakBonus: 2 },
  { id: "frost_mirror_deceit", name: "Frost-Mirror Heart Deceit", path: "villain", element: "Ice", desc: "A rare Ice art: show the world a mirror while your true heart stays frozen and hidden.", unlockRealm: 6, unlockTowerLevel: 5, qiPerSecMult: 3.0, tapMult: 2.5, powerBonus: 300, breakBonus: 6 },
  { id: "purple_thunder", name: "Purple Thunder Heaven Canon", path: "right", element: "Thunder", desc: "The orthodox Thunder art. Every bolt of tribulation becomes a lesson.", unlockRealm: 7, unlockTowerLevel: 5, qiPerSecMult: 3.3, tapMult: 2.8, powerBonus: 380, breakBonus: 10 },
  { id: "calamity_thunder", name: "Calamity Thunder Devourer", path: "demon", element: "Thunder", desc: "Swallow heaven's lightning whole. Terrifying power for those who can stomach it.", unlockRealm: 8, unlockTowerLevel: 6, qiPerSecMult: 3.8, tapMult: 3.0, powerBonus: 520, breakBonus: 0 },
  { id: "moonfrost_lotus", name: "Moonfrost Lotus Scripture", path: "right", element: "Ice", desc: "A lotus blooms on a frozen lake under the moon: clarity without end.", unlockRealm: 9, unlockTowerLevel: 6, qiPerSecMult: 4.2, tapMult: 3.4, powerBonus: 480, breakBonus: 12 },
  { id: "phoenix_nirvana", name: "Phoenix Nirvana Scripture", path: "neutral", element: "Fire", desc: "Burn the old self to ash and rise again, a little closer to immortality each time. Fire arts empower your Martial Arts.", unlockRealm: 10, unlockTowerLevel: 7, qiPerSecMult: 4.8, tapMult: 3.9, powerBonus: 620, breakBonus: 8 },
  // Late realms (pacing check, Nov 2026: realms 11–13 brought no new art). One per path at the top.
  { id: "fate_mask_sutra", name: "Saint’s Mask of Ten Thousand Fates", path: "villain", element: "Water", desc: "Wear the saint's face so perfectly that Heaven itself writes you as its hero. Water arts heal you as you strike.", unlockRealm: 11, unlockTowerLevel: 8, qiPerSecMult: 5.3, tapMult: 4.3, powerBonus: 700, breakBonus: 10 },
  { id: "nine_heavens_sword_canon", name: "Nine Heavens Sword Canon", path: "right", element: "Metal", desc: "The last canon of the orthodox sword: one sword-heart for all nine heavens. Metal arts add crits and sharper strikes.", unlockRealm: 12, unlockTowerLevel: 9, qiPerSecMult: 5.9, tapMult: 4.8, powerBonus: 780, breakBonus: 14 },
  { id: "eclipse_devouring", name: "Eclipse-Devouring Scripture", path: "demon", element: "Fire", desc: "Swallow the sun at the Crimson Eclipse and burn with it. Fire arts empower your Martial Arts.", unlockRealm: 12, unlockTowerLevel: 9, qiPerSecMult: 6.1, tapMult: 4.6, powerBonus: 900, breakBonus: 2 },
  { id: "unwritten_heart_sutra", name: "Unwritten Heart Sutra", path: "neutral", element: "Earth", desc: "No Heaven wrote this art. You breathe as you chose in your first lesson, and the world breathes with you. Earth arts soften the blows you take.", unlockRealm: 13, unlockTowerLevel: 10, qiPerSecMult: 6.8, tapMult: 5.4, powerBonus: 950, breakBonus: 12 },
  // The Beyond stage: one art a realm, each past anything the Script allowed.
  { id: "open_sky_thunder", name: "Open Sky Thunder Canon", path: "right", element: "Thunder", desc: "Lightning that is nobody's sentence. With no Heaven left to throw it, the storm asks where you would like it to fall. Your court's Affection feeds its Qi.", unlockRealm: 14, unlockTowerLevel: 10, qiPerSecMult: 8.2, tapMult: 6.3, powerBonus: 1250, breakBonus: 14, courtQi: BEYOND_COURT_QI },
  { id: "inner_world_garden", name: "Garden Within the Sleeve", path: "villain", element: "Wood", desc: "A world folded small enough to smile over. It grows whatever you are too courteous to mention, and your court's Affection waters it. Wood arts mend you each round of battle.", unlockRealm: 15, unlockTowerLevel: 10, qiPerSecMult: 9.4, tapMult: 7.2, powerBonus: 1500, breakBonus: 12, courtQi: BEYOND_COURT_QI },
  { id: "origin_tide", name: "Origin Tide Devouring", path: "demon", element: "Water", desc: "Drink from the water that was there before the first word. It does not run lower, and your court's Affection sweetens it. Water arts heal you as you strike.", unlockRealm: 16, unlockTowerLevel: 11, qiPerSecMult: 10.8, tapMult: 8.2, powerBonus: 1900, breakBonus: 8, courtQi: BEYOND_COURT_QI },
  { id: "nameless_breath", name: "The Breath Without a Name", path: "neutral", element: "Ice", desc: "The first breath you were ever taught, with everything since let go of. A child could learn it. So far only you have, with your court's Affection in every breath.", unlockRealm: 17, unlockTowerLevel: 11, qiPerSecMult: 12.5, tapMult: 9.4, powerBonus: 2300, breakBonus: 16, courtQi: BEYOND_COURT_QI },
];

/** Mastery tiers (technique mastery level → tier). */
export const MASTERY_TIERS = [
  { level: 1, name: "Novice", text: "" },
  { level: 4, name: "Minor Mastery", text: "+3% breakthrough chance" },
  { level: 7, name: "Major Mastery", text: "Element resonance: counts as a Common root of its element" },
  { level: 10, name: "Perfect Mastery", text: "Pills 20% less toxic · +5% combat power" },
];

export function masteryTier(level: number) {
  return [...MASTERY_TIERS].reverse().find((t) => level >= t.level) ?? MASTERY_TIERS[0];
}

/** Effects unlocked by the active technique's mastery tier. */
export function masteryTierEffects(level: number) {
  return {
    breakBonus: level >= 4 ? 3 : 0,
    resonance: level >= 7,
    toxicityMult: level >= 10 ? 0.8 : 1,
    powerMult: level >= 10 ? 0.05 : 0,
  };
}

/** Walking the path your heart walks: +10% Qi when the technique's path matches your alignment. */
export function pathResonance(techPath: AlignmentType, alignment: AlignmentType): number {
  if (techPath === "neutral") return 0;
  if (techPath === alignment) return 0.1;
  if ((techPath === "right" && alignment === "demon") || (techPath === "demon" && alignment === "right")) return -0.1;
  return 0;
}
