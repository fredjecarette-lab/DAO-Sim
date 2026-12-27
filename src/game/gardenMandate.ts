// Who keeps the garden, and what they plant. A Garden Keeper (a steward post, chosen under the plots) or the Herb
// Terrace's Hall Master under her mandate harvests ripe plots and replants them, also while you are away (up to the
// offline cap). What goes in the ground is the garden's plan (owner's save, Dec 2026: nine plots of one crop, ten of
// sixteen crops at no stock though recipes use them, and the seed list waited for Terrace Lv.8):
//   "low"  whatever of your seeds runs lowest in the storeroom, plot by plot (the default: no setup at all);
//   "list" up to four seeds you name, shared among the plots;
//   "one"  the one seed selected under Seeds.
// The mandate itself (playtest: "give her a mandate of select seeds and it auto plants and harvests") is what a Hall
// Master born for the garden (S fit), close to you (hearts), adds on well-grown terraces: she buys the seeds the plan
// runs out of with your stones, at the shop price, so the terraces never stand empty.
import type { Companion, CropKey, GameState, PlotState } from "../types/game";
import { CROPS, getCompanionCourtingProfile } from "../data/gameData";
import { getCompanionHallFit } from "../data/sectBuildings";
import { GARDEN_TUNING, emptyPlot, harvestPlot, plotOpen } from "../data/garden";
import { CROP_ORDER } from "../data/skills/farming";
import { levelForXp } from "../data/skills/xp";

export const GARDEN_MANDATE = {
  /** Hearts with her (of 10). */
  minHearts: 6,
  /** Herb Terrace level (of 12). */
  minTerrace: 8,
  /** Seed kinds on one mandate. */
  maxSeeds: 4,
  /** Grow cycles per plot in one catch-up, a safety cap. */
  cyclesCap: 2000,
};

export interface MandateNeed {
  label: string;
  met: boolean;
}

/** Who would tend under the mandate, and whether everything it needs is in place. */
export function mandateStatus(state: GameState): { ok: boolean; master: Companion | null; needs: MandateNeed[] } {
  const slot = state.buildingMasters?.herb_terrace ?? null;
  const master = slot ? state.companions.find((c) => c.id === slot.companionId && c.recruited) ?? null : null;
  const terrace = state.buildings.herb_terrace ?? 0;
  const tier = master && slot ? getCompanionHallFit(master, "herb_terrace", slot.mode, Math.max(1, terrace)).tier : null;
  const hearts = master ? getCompanionCourtingProfile(master, state).hearts : 0;
  const needs: MandateNeed[] = [
    { label: master ? `${master.name} as Hall Master` : "A Hall Master", met: Boolean(master) },
    { label: "S fit for the garden", met: tier === "S" },
    { label: `${GARDEN_MANDATE.minHearts}♥ with ${master?.gender === "male" ? "him" : "her"}`, met: hearts >= GARDEN_MANDATE.minHearts },
    { label: `Herb Terrace Lv.${GARDEN_MANDATE.minTerrace}`, met: terrace >= GARDEN_MANDATE.minTerrace },
  ];
  return { ok: needs.every((n) => n.met), master, needs };
}

export type GardenPlan = "low" | "list" | "one";

/** A plot already growing a crop counts as this much of it in the storeroom, so one pass spreads the plots. */
const GROWING_WORTH = 5;

/** Who tends the garden and by what plan: the Keeper (a steward post) or the mandated Hall Master. */
export function gardenPlan(state: GameState): { tends: boolean; plan: GardenPlan; seeds: CropKey[]; buys: boolean; keeper: Companion | null } {
  const keeperId = state.stewards?.garden ?? null;
  const keeper = keeperId ? state.companions.find((c) => c.id === keeperId) ?? null : null;
  const mandate = mandateStatus(state);
  const seeds = (state.gardenMandate?.seeds ?? []).filter((k) => CROPS[k]);
  // A save from before the plans: a list already handed over stays a list; otherwise the lowest stock leads.
  const stored = state.gardenMandate?.plan;
  const plan: GardenPlan = stored === "list" && seeds.length === 0 ? "low" : stored ?? (seeds.length ? "list" : "low");
  return { tends: Boolean(keeperId) || mandate.ok, plan, seeds, buys: mandate.ok, keeper: keeper ?? mandate.master };
}

/** The crops the Farming skill has opened, in their order. */
export function cropsOpen(state: Pick<GameState, "skillXp">): CropKey[] {
  const farming = levelForXp(state.skillXp.farming ?? 0);
  return CROP_ORDER.filter((k) => CROPS[k] && CROPS[k].reqLevel <= farming);
}

/** The lowest-stock plan's order right now: the crops it would plant next, lowest in the storeroom first. */
export function plantingOrder(state: GameState): CropKey[] {
  const { buys } = gardenPlan(state);
  const terrace = state.buildings.herb_terrace ?? 0;
  const growing: Partial<Record<CropKey, number>> = {};
  state.plots.forEach((p, i) => {
    if (p.crop && plotOpen(i, terrace)) growing[p.crop] = (growing[p.crop] ?? 0) + 1;
  });
  const score = (k: CropKey) => (state.herbs[k] ?? 0) + (growing[k] ?? 0) * GROWING_WORTH;
  const open = cropsOpen(state);
  return open
    .filter((k) => (state.seeds[k] ?? 0) > 0 || (buys && state.stones >= CROPS[k].cost))
    .sort((a, b) => score(a) - score(b) || open.indexOf(b) - open.indexOf(a));
}

export interface MandateResult {
  plots: PlotState[];
  herbs: Record<CropKey, number>;
  seeds: Record<CropKey, number>;
  harvests: { crop: CropKey; grade?: string }[];
  herbsGained: number;
  plotsHarvested: number;
  /** Stones after buying seeds she ran out of (the shop price). */
  stones: number;
  seedsBought: number;
}

/**
 * Tend every open plot up to `now`: harvest what is ripe and replant it by the garden's plan (lowest stock first; or
 * plot i takes list seed i mod n, or another list seed you still have; or the selected seed). Over a long gap a plot
 * can ripen several times; each replanting starts when the last crop ripened, but never before `windowStart` (the
 * offline cap). Null when nobody keeps the garden.
 */
export function tendGardenMandate(
  state: GameState,
  now: number,
  windowStart: number,
  growTimeMult: number,
  doubleChance: number
): MandateResult | null {
  const { tends, plan, seeds: listed, buys } = gardenPlan(state);
  if (!tends) return null;
  const open = cropsOpen(state);
  const chosen: CropKey[] = plan === "list" ? listed : plan === "one" ? (CROPS[state.selectedSeed] ? [state.selectedSeed] : []) : open;
  if (chosen.length === 0) return null;
  const terrace = state.buildings.herb_terrace ?? 0;
  const herbs = { ...state.herbs };
  const seeds = { ...state.seeds };
  const harvests: MandateResult["harvests"] = [];
  let herbsGained = 0;
  let plotsHarvested = 0;
  let stones = state.stones;
  let seedsBought = 0;
  // What grows now, by crop: the lowest-stock plan counts it, so nine plots do not all take the same seed.
  const growing: Partial<Record<CropKey, number>> = {};
  state.plots.forEach((p, i) => {
    if (p.crop && plotOpen(i, terrace)) growing[p.crop] = (growing[p.crop] ?? 0) + 1;
  });
  const pickSeed = (i: number): CropKey | null => {
    if (plan === "low") {
      // The crop the storeroom holds least of, among seeds in hand (the mandate also counts seeds it can buy).
      // Ties go to the later, rarer crop.
      let best: CropKey | null = null;
      let bestScore = Infinity;
      for (const key of chosen) {
        const has = (seeds[key] ?? 0) > 0;
        if (!has && !(buys && stones >= CROPS[key].cost)) continue;
        const score = (herbs[key] ?? 0) + (growing[key] ?? 0) * GROWING_WORTH;
        if (score <= bestScore) {
          best = key;
          bestScore = score;
        }
      }
      if (best && (seeds[best] ?? 0) <= 0) {
        stones -= CROPS[best].cost;
        seeds[best] = (seeds[best] ?? 0) + 1;
        seedsBought += 1;
      }
      return best;
    }
    for (let k = 0; k < chosen.length; k += 1) {
      const key = chosen[(i + k) % chosen.length];
      if ((seeds[key] ?? 0) > 0) return key;
    }
    if (!buys) return null;
    // Out of every chosen seed: the mandated master buys this plot's seed with your stones (the shop price), so
    // the terraces never stand empty (playtest).
    for (let k = 0; k < chosen.length; k += 1) {
      const key = chosen[(i + k) % chosen.length];
      const cost = CROPS[key].cost;
      if (stones >= cost) {
        stones -= cost;
        seeds[key] = (seeds[key] ?? 0) + 1;
        seedsBought += 1;
        return key;
      }
    }
    return null;
  };
  const plant = (p: PlotState, i: number, at: number): PlotState => {
    const key = pickSeed(i);
    if (!key) return emptyPlot(p);
    seeds[key] -= 1;
    growing[key] = (growing[key] ?? 0) + 1;
    // She waters as she plants (the steward's watering speed-up).
    const grow = Math.round(CROPS[key].time * growTimeMult * 0.7);
    return { crop: key, endTime: at + grow, watered: true, care: GARDEN_TUNING.stewardCare, level: p.level ?? 0 };
  };
  const plots = state.plots.map((p0, i) => {
    if (!plotOpen(i, terrace)) return p0;
    let p = p0;
    for (let cycle = 0; cycle < GARDEN_MANDATE.cyclesCap; cycle += 1) {
      if (!p.crop) {
        p = plant(p, i, windowStart);
        if (!p.crop) break;
        continue;
      }
      if (p.endTime > now) {
        if (!p.watered) p = { ...p, watered: true, care: GARDEN_TUNING.stewardCare, endTime: now + Math.round(Math.max(1000, p.endTime - now) * 0.7) };
        break;
      }
      const res = harvestPlot(p, terrace, doubleChance);
      const ripenedAt = Math.max(windowStart, p.endTime);
      if (p.crop) growing[p.crop] = Math.max(0, (growing[p.crop] ?? 0) - 1);
      if (res) {
        harvests.push({ crop: res.crop, grade: res.grade });
        herbs[res.crop] = (herbs[res.crop] ?? 0) + res.herbs;
        seeds[res.crop] = (seeds[res.crop] ?? 0) + res.seedBack;
        herbsGained += res.herbs;
        plotsHarvested += 1;
      }
      p = plant(p, i, ripenedAt);
      if (!p.crop) break;
    }
    return p;
  });
  return { plots, herbs, seeds, harvests, herbsGained, plotsHarvested, stones, seedsBought };
}
