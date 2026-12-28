// A speciality per craft (owner, Dec 2026: crafting was thin, every craft only levelled). The four station crafts
// (alchemy, forging, scribing, cooking) each take one of two ways to work at Lv.25 and one of two things to make at
// Lv.60. The first pick is free; the other can be taken instead for Spirit Stones that grow with the realm. Set once,
// it runs by itself, away too: every effect is read by the crafting engine (planCraft, craftFailChance, finishJob and
// the units they finish), never by the UI alone.

import type { GameState, GearRarity, IdleSkillId } from "../types/game";
import { levelForXp } from "../data/skills/xp";

export type SpecialityCraft = "alchemy" | "forging" | "scribing" | "cooking";
export type SpecialityTier = "t1" | "t2";
export type SpecialityId = "swift" | "thrifty" | "plenty" | "sure";
/** What a save keeps: the pick of each tier, by craft. */
export type SpecialityPicks = Partial<Record<IdleSkillId, { t1?: string; t2?: string }>>;

export const SPECIALITY_CRAFTS: SpecialityCraft[] = ["alchemy", "forging", "scribing", "cooking"];
export const SPECIALITY_TIERS: SpecialityTier[] = ["t1", "t2"];

export const SPECIALITY_RULES = {
  /** The craft's level at which each tier opens. */
  levels: { t1: 25, t2: 60 } as Record<SpecialityTier, number>,
  /** The two ways of each tier. */
  options: { t1: ["swift", "thrifty"], t2: ["plenty", "sure"] } as Record<SpecialityTier, [SpecialityId, SpecialityId]>,
  /** Swift: this share off the time of every round. */
  swiftTime: 0.12,
  /** Thrifty: this share of rounds give their materials back (herbs and materials, not the Spirit Stones). */
  thriftChance: 0.12,
  /** Plenty: the chance of a second pill, talisman or dish; at the forge, of a piece one grade finer (up to Immortal). */
  plentyChance: 0.12,
  /** Sure hand: the fail chance is multiplied by this (the forge has no failures: there, no piece comes out Common). */
  sureFailMult: 0.5,
  /** Sure hand: more experience in the craft. */
  sureXp: 0.1,
  /** Spirit Stones to take the other way instead, × (realm + 1), like the Household's preparations. */
  swapStonesPerRealm: 4000,
};

/** The grades a forged piece can roll, lowest first (a Legendary is never forged). */
const FORGE_GRADES: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal"];

export interface SpecialityText {
  /** In-world name, one or two words. */
  name: string;
  /** What it does, in two to four words. */
  effect: string;
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
const R = SPECIALITY_RULES;
const SWIFT = `Rounds ${pct(R.swiftTime)} faster`;
const THRIFT = `${pct(R.thriftChance)} return materials`;
const TWO = `${pct(R.plentyChance)} make two`;
const XP = `+${pct(R.sureXp)} XP`;

export const SPECIALITY_TEXT: Record<SpecialityCraft, Record<SpecialityId, SpecialityText>> = {
  alchemy: {
    swift: { name: "Quick Flame", effect: SWIFT },
    thrifty: { name: "Lean Furnace", effect: THRIFT },
    plenty: { name: "Twin Pills", effect: TWO },
    sure: { name: "Steady Fire", effect: `Spoils halved · ${XP}` },
  },
  forging: {
    swift: { name: "Swift Hammer", effect: SWIFT },
    thrifty: { name: "Spare Ore", effect: THRIFT },
    plenty: { name: "Fine Finish", effect: `${pct(R.plentyChance)} a grade finer` },
    sure: { name: "True Strike", effect: `No Common · ${XP}` },
  },
  scribing: {
    swift: { name: "Swift Brush", effect: SWIFT },
    thrifty: { name: "Spare Ink", effect: THRIFT },
    plenty: { name: "Twin Strokes", effect: TWO },
    sure: { name: "Steady Hand", effect: `Smudges halved · ${XP}` },
  },
  cooking: {
    swift: { name: "High Flame", effect: SWIFT },
    thrifty: { name: "Lean Larder", effect: THRIFT },
    plenty: { name: "Full Pot", effect: TWO },
    sure: { name: "Watchful Eye", effect: `Burns halved · ${XP}` },
  },
};

export const isSpecialityCraft = (skill: string): skill is SpecialityCraft => (SPECIALITY_CRAFTS as string[]).includes(skill);

const tierOf = (id: SpecialityId): SpecialityTier => (R.options.t1.includes(id) ? "t1" : "t2");
const craftLevel = (state: Pick<GameState, "skillXp">, skill: IdleSkillId) => levelForXp(state.skillXp?.[skill] ?? 0);

/** Whether this tier of the craft's speciality is open (its level reached). Never for another skill. */
export function specialityOpen(state: Pick<GameState, "skillXp">, skill: IdleSkillId, tier: SpecialityTier): boolean {
  return isSpecialityCraft(skill) && craftLevel(state, skill) >= R.levels[tier];
}

/** The way picked for this tier, or null: nothing picked, the tier not yet open, or a value the game doesn't know. */
export function specialityChosen(state: Pick<GameState, "skillXp" | "specialities">, skill: IdleSkillId, tier: SpecialityTier): SpecialityId | null {
  if (!specialityOpen(state, skill, tier)) return null;
  const pick = state.specialities?.[skill]?.[tier];
  return R.options[tier].find((id) => id === pick) ?? null;
}

/** Whether the craft works this way now. */
export function hasSpeciality(state: Pick<GameState, "skillXp" | "specialities">, skill: IdleSkillId, id: SpecialityId): boolean {
  return specialityChosen(state, skill, tierOf(id)) === id;
}

export interface SpecialityOffer {
  tier: SpecialityTier;
  /** The craft's level that opens it. */
  level: number;
  open: boolean;
  options: { id: SpecialityId; name: string; effect: string }[];
  chosen: SpecialityId | null;
}

/** Both tiers of a craft's speciality, open or not, for its record. Empty for a skill without one. */
export function specialityOffer(state: Pick<GameState, "skillXp" | "specialities">, skill: IdleSkillId): SpecialityOffer[] {
  if (!isSpecialityCraft(skill)) return [];
  return SPECIALITY_TIERS.map((tier) => ({
    tier,
    level: R.levels[tier],
    open: specialityOpen(state, skill, tier),
    options: R.options[tier].map((id) => ({ id, ...SPECIALITY_TEXT[skill][id] })),
    chosen: specialityChosen(state, skill, tier),
  }));
}

/** Tiers open and not yet chosen (the dot on the craft's card in the Life grid). */
export function specialityPending(state: Pick<GameState, "skillXp" | "specialities">, skill: IdleSkillId): number {
  return specialityOffer(state, skill).filter((t) => t.open && !t.chosen).length;
}

/** The names of what the craft has chosen, in tier order (“Quick Flame · Twin Pills”); empty when nothing is. */
export function specialityNames(state: Pick<GameState, "skillXp" | "specialities">, skill: IdleSkillId): string[] {
  if (!isSpecialityCraft(skill)) return [];
  return specialityOffer(state, skill).flatMap((t) => (t.chosen ? [SPECIALITY_TEXT[skill][t.chosen].name] : []));
}

/** Spirit Stones to take the other way of a tier already chosen. */
export function specialitySwapCost(state: Pick<GameState, "realmIndex">): number {
  return R.swapStonesPerRealm * (Math.max(0, state.realmIndex ?? 0) + 1);
}

/** What picking `id` would cost now: 0 for a first pick, the swap's stones otherwise; null when it can't be picked
 *  (not this craft's, its tier not open, or already the way chosen). */
export function specialityCost(state: GameState, skill: IdleSkillId, id: SpecialityId): number | null {
  const tier = tierOf(id);
  if (!specialityOpen(state, skill, tier)) return null;
  const chosen = specialityChosen(state, skill, tier);
  if (chosen === id) return null;
  return chosen ? specialitySwapCost(state) : 0;
}

/** Pick a way (free the first time) or swap to the other (for stones). Null when not allowed or not affordable. */
export function chooseSpeciality(state: GameState, skill: IdleSkillId, id: SpecialityId): GameState | null {
  const cost = specialityCost(state, skill, id);
  if (cost === null || !isSpecialityCraft(skill) || state.stones < cost) return null;
  const tier = tierOf(id);
  return {
    ...state,
    stones: state.stones - cost,
    specialities: { ...state.specialities, [skill]: { ...state.specialities?.[skill], [tier]: id } },
    log: [`Day ${state.day}: ${skill[0].toUpperCase()}${skill.slice(1)} speciality: ${SPECIALITY_TEXT[skill][id].name}.`, ...(state.log ?? [])].slice(0, 30),
  };
}

// ----------------------------------------------------------------------------- effects (read by the engine)

type Picks = Pick<GameState, "skillXp" | "specialities">;

/** Swift: × on the time of one round of this craft (1 without it). */
export function specialityTimeMult(state: Picks, skill: IdleSkillId): number {
  return hasSpeciality(state, skill, "swift") ? 1 - R.swiftTime : 1;
}

/** Thrifty: the chance a round of this craft gives its materials back (0 without it). */
export function specialityThrift(state: Picks, skill: IdleSkillId): number {
  return hasSpeciality(state, skill, "thrifty") ? R.thriftChance : 0;
}

/** Plenty: the chance a round of this craft makes a second pill, talisman or dish (0 without it, and at the forge,
 *  where it tilts the grade instead: specialityGearRarity). */
export function specialityPlenty(state: Picks, skill: IdleSkillId): number {
  return skill !== "forging" && hasSpeciality(state, skill, "plenty") ? R.plentyChance : 0;
}

/** Sure hand: × on the craft's fail chance (1 without it). */
export function specialityFailMult(state: Picks, skill: IdleSkillId): number {
  return hasSpeciality(state, skill, "sure") ? R.sureFailMult : 1;
}

/** Sure hand: extra experience in the craft, as a fraction (0 without it). */
export function specialityXp(state: Picks, skill: IdleSkillId): number {
  return hasSpeciality(state, skill, "sure") ? R.sureXp : 0;
}

/** One roll of Plenty for a finished round: 1 for a second output, else 0. Draws no number without the speciality. */
export function rollPlenty(state: Picks, skill: IdleSkillId, rnd: () => number = Math.random): number {
  const p = specialityPlenty(state, skill);
  return p > 0 && rnd() < p ? 1 : 0;
}

/** The forge's second tier, on a grade just rolled: Fine Finish lifts it one grade now and then (never past
 *  Immortal), True Strike never leaves a piece Common. Draws no number without Fine Finish. */
export function specialityGearRarity(state: Picks, rolled: GearRarity, rnd: () => number = Math.random): GearRarity {
  const at = FORGE_GRADES.indexOf(rolled);
  if (at < 0) return rolled;
  if (hasSpeciality(state, "forging", "plenty")) return at < FORGE_GRADES.length - 1 && rnd() < R.plentyChance ? FORGE_GRADES[at + 1] : rolled;
  if (hasSpeciality(state, "forging", "sure") && rolled === "Common") return "Spirit";
  return rolled;
}
