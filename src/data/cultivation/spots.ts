// Meditation spot gating and Qi density (the one spot list lives in data/skills/inner.ts).

import type { GameState } from "../../types/game";
import { MEDITATION_SPOTS, MeditationSpotDef, getMeditationSpot } from "../skills/inner";
import { levelForXp } from "../skills/xp";
import { REALM_NAMES_SHORT } from "./names";
import { ELEMENTS, rootPower } from "./roots";
import { CULTIVATION_TUNING as T } from "./tuning";

export type SpotLock =
  | { ok: true }
  | { ok: false; reason: string; needsAttune?: boolean };

const OUTPOST_NAMES: Record<string, string> = {
  azure_mist_valley: "Azure Mist Spirit Valley",
  frostveil_domain: "Frostveil Domain",
  ashen_blade_wastes: "Ashen Blade Wastes",
  starfall_celestial_court: "Starfall Celestial Court",
};

/** Can the player sit at this spot? (Attunement is the last step and is reported separately.) */
export function spotLock(state: GameState, spot: MeditationSpotDef): SpotLock {
  const lvl = levelForXp(state.skillXp?.meditation ?? 0);
  if (lvl < spot.reqLevel) return { ok: false, reason: `Meditation Lv.${spot.reqLevel}` };
  if (state.realmIndex < spot.reqRealm) return { ok: false, reason: REALM_NAMES_SHORT[spot.reqRealm] ?? `Realm ${spot.reqRealm + 1}` };
  if (spot.reqBuilding && (state.buildings?.[spot.reqBuilding.id] ?? 0) < spot.reqBuilding.level)
    return { ok: false, reason: `Spirit Vein Lv.${spot.reqBuilding.level}` };
  if (spot.reqOutpost) {
    const st = state.realmStatus?.[spot.reqOutpost];
    const opened = Boolean(state.realmOutposts?.[spot.reqOutpost]) || st === "allied" || st === "dominated" || st === "destroyed";
    if (!opened) return { ok: false, reason: `Claim ${OUTPOST_NAMES[spot.reqOutpost] ?? "the realm"}` };
  }
  if (spot.attune && !(state.cultivation?.attunedSpots ?? []).includes(spot.id))
    return { ok: false, reason: "Needs an offering to attune", needsAttune: true };
  return { ok: true };
}

/** Spirit Gathering Array perks (Spirit Vein upgrades) reached. */
export function arrayPerks(spiritVeinLevel: number): number {
  return T.arrayLevels.filter((l) => spiritVeinLevel >= l).length;
}

export interface DensityBreakdown {
  base: number;
  affinity: number;
  array: number;
  ward: number;
  total: number;
}

/** Qi density at your spot: base × (1 + root affinity + array + seclusion array). */
export function spotDensity(state: GameState, spot = getMeditationSpot(state.lifeSkills?.meditationSpot)): DensityBreakdown {
  const roots = state.cultivation?.roots ?? [];
  const affinity =
    T.spotAffinityPerPurity *
    rootPower(roots, (e) => spot.element === "all" || e === spot.element);
  const array = arrayPerks(state.buildings?.spirit_vein ?? 0) * T.arrayDensityPerPerk * (spot.id === "sect_vein" ? 2 : 1);
  const wards = state.cultivation?.seclusion?.wards ?? [];
  const ward = T.wardItems.filter((w) => wards.includes(w.key)).reduce((s, w) => s + (w.density ?? 0), 0);
  return { base: spot.density, affinity, array, ward, total: spot.density * (1 + affinity + array + ward) };
}

export function spotElementLabel(spot: MeditationSpotDef): string {
  return spot.element === "all" ? "All elements" : ELEMENTS[spot.element].name;
}

export { MEDITATION_SPOTS };
