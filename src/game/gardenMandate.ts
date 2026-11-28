// The garden mandate (playtest: "give her a mandate of select seeds and it auto plants and harvests"): once the
// Herb Terrace has a Hall Master born for it (S fit), close to you (hearts) and the terraces are well grown, you
// can hand her a list of seeds. She harvests ripe plots and replants them from that list, sharing the plots
// among the chosen seeds, and keeps doing it while you are away (up to the offline cap). Without the mandate,
// a Garden Steward still harvests and replants the one seed you have selected, while the app is open.
// When a chosen seed runs out she buys more with your stones at the shop price.
import type { Companion, CropKey, GameState, PlotState } from "../types/game";
import { CROPS, getCompanionCourtingProfile } from "../data/gameData";
import { getCompanionHallFit } from "../data/sectBuildings";
import { GARDEN_TUNING, emptyPlot, harvestPlot, plotOpen } from "../data/garden";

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
    { label: "Born for the garden (S)", met: tier === "S" },
    { label: `${GARDEN_MANDATE.minHearts}♥ with her`, met: hearts >= GARDEN_MANDATE.minHearts },
    { label: `Herb Terrace Lv.${GARDEN_MANDATE.minTerrace}`, met: terrace >= GARDEN_MANDATE.minTerrace },
  ];
  return { ok: needs.every((n) => n.met), master, needs };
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
 * Tend every open plot up to `now`: harvest what is ripe and replant it from the mandate (plot i takes seed
 * i mod n, or another mandate seed you still have). Over a long gap a plot can ripen several times; each
 * replanting starts when the last crop ripened, but never before `windowStart` (the offline cap).
 */
export function tendGardenMandate(
  state: GameState,
  now: number,
  windowStart: number,
  growTimeMult: number,
  doubleChance: number
): MandateResult | null {
  const chosen = (state.gardenMandate?.seeds ?? []).filter((k) => CROPS[k]);
  if (chosen.length === 0) return null;
  const terrace = state.buildings.herb_terrace ?? 0;
  const herbs = { ...state.herbs };
  const seeds = { ...state.seeds };
  const harvests: MandateResult["harvests"] = [];
  let herbsGained = 0;
  let plotsHarvested = 0;
  let stones = state.stones;
  let seedsBought = 0;
  const pickSeed = (i: number): CropKey | null => {
    for (let k = 0; k < chosen.length; k += 1) {
      const key = chosen[(i + k) % chosen.length];
      if ((seeds[key] ?? 0) > 0) return key;
    }
    // Out of every chosen seed: she buys this plot's seed with your stones (the shop price), so the
    // terraces never stand empty (playtest).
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
