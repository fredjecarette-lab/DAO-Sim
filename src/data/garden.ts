// Spirit Garden rules: growth stages, crop quality and plot (soil) upgrades.
// All numbers are meant to be tuned freely.

import { CropKey, PlotState, ResourceKey } from "../types/game";
import { CROP_DEFS, isCropKey } from "./skills/farming";
import { seasonHerbBonus } from "../game/seasons";

export const GARDEN_TUNING = {
  /** Quality points for a plot that was tended at all. */
  tendBase: 15,
  /** Extra quality points for a perfect tend (scaled by the minigame score 0..1). */
  tendPerCare: 45,
  /** Quality points per soil level of the plot. */
  perSoilLevel: 15,
  /** Quality points per Herb Terrace (Garden building) level, capped. */
  perTerraceLevel: 2,
  terraceCap: 20,
  /** Minimum minigame score that still counts as tending (speed bonus needs a full success). */
  minCareToCount: 0.3,
  /** Care given by the Garden Steward's automatic watering. */
  stewardCare: 0.3,
};

export type CropGrade = "Common" | "Fine" | "Superior" | "Perfect";

export interface GradeDef {
  grade: CropGrade;
  minScore: number;
  herbs: number;
  /** Seeds returned at harvest (good care makes the garden self-sustaining). */
  seedBack: number;
  color: string;
  short: string;
}

/** Highest grade first. */
export const CROP_GRADES: GradeDef[] = [
  { grade: "Perfect", minScore: 80, herbs: 6, seedBack: 2, color: "#a46a10", short: "S" },
  { grade: "Superior", minScore: 55, herbs: 4, seedBack: 1, color: "#593b8b", short: "A" },
  { grade: "Fine", minScore: 30, herbs: 3, seedBack: 1, color: "#1b7a58", short: "B" },
  { grade: "Common", minScore: 0, herbs: 2, seedBack: 0, color: "#7c6a52", short: "C" },
];

export type GrowthStage = "Empty" | "Seed" | "Sprout" | "Growing" | "Mature";

/** The garden has 9 plots; restoring the Herb Terrace clears them (4 open in the ruins, all 9 at Lv.5). */
export const TOTAL_PLOTS = 9;
export const BASE_OPEN_PLOTS = 4;
export function openPlotCount(terraceLevel: number): number {
  return Math.min(TOTAL_PLOTS, BASE_OPEN_PLOTS + Math.max(0, Math.floor(terraceLevel || 0)));
}
/** Herb Terrace level that clears plot `index` (0-based). */
export function plotUnlockTerrace(index: number): number {
  return Math.max(0, index + 1 - BASE_OPEN_PLOTS);
}
/** A plot can be planted when it is open; a crop already growing in a closed plot (old saves) still ripens. */
export function plotOpen(index: number, terraceLevel: number): boolean {
  return index < openPlotCount(terraceLevel);
}

export function getGrowthStage(plot: PlotState, now: number, totalMs: number): GrowthStage {
  if (!plot.crop) return "Empty";
  if (now >= plot.endTime) return "Mature";
  const remaining = plot.endTime - now;
  const progress = 1 - remaining / Math.max(1, totalMs);
  if (progress < 0.25) return "Seed";
  if (progress < 0.6) return "Sprout";
  return "Growing";
}

/** Care value of a plot, reading old saves' bonusYield when care is missing. */
export function plotCare(plot: PlotState): number {
  if (!plot.watered) return 0;
  if (typeof plot.care === "number") return Math.max(0, Math.min(1, plot.care));
  const legacy = plot.bonusYield ?? 0;
  return legacy >= 2 ? 1 : legacy === 1 ? 0.8 : 0.6;
}

export function plotQualityScore(plot: PlotState, terraceLevel: number): number {
  const care = plot.watered
    ? GARDEN_TUNING.tendBase + plotCare(plot) * GARDEN_TUNING.tendPerCare
    : 0;
  const soil = (plot.level ?? 0) * GARDEN_TUNING.perSoilLevel;
  const terrace = Math.min(GARDEN_TUNING.terraceCap, terraceLevel * GARDEN_TUNING.perTerraceLevel);
  return Math.min(100, Math.round(care + soil + terrace));
}

export function gradeForScore(score: number): GradeDef {
  return CROP_GRADES.find((g) => score >= g.minScore) ?? CROP_GRADES[CROP_GRADES.length - 1];
}

export function plotGrade(plot: PlotState, terraceLevel: number): GradeDef {
  const g = gradeForScore(plotQualityScore(plot, terraceLevel));
  if (!plot.handTended) return g;
  // Tended by hand (a won minigame): one grade higher.
  const i = CROP_GRADES.indexOf(g);
  return i > 0 ? CROP_GRADES[i - 1] : g;
}

/**
 * A slow crop pays off: a plot's herbs grow with how long the crop takes (×1 up to an hour, +1/3 for each hour
 * beyond, so a 16-hour Chaos Lotus gives ×6). Each tier then covers about a quarter to a third of what its pill
 * uses at a busy cauldron, as Spirit Grass does (playtest check, Nov 2026: the slow crops covered 5–12%).
 */
export function cropYieldFactor(crop: CropKey): number {
  const hours = (CROP_DEFS[crop]?.time ?? 0) / 3_600_000;
  return Math.max(1, 1 + (hours - 1) / 3);
}

/** Herbs a plot of this crop yields at this grade. */
export function herbsForGrade(crop: CropKey, grade: GradeDef): number {
  return Math.round(grade.herbs * cropYieldFactor(crop));
}

export interface HarvestResult {
  crop: CropKey;
  herbs: number;
  seedBack: number;
  grade: CropGrade;
  /** Of `herbs`, the ones the season added (an in-season herb, game/seasons.ts). */
  inSeason?: number;
}

/** Herbs (and seeds) from a ripe plot. `doubleChance` is the existing terrace/skill double-yield roll. */
export function harvestPlot(
  plot: PlotState,
  terraceLevel: number,
  doubleChance: number,
  now = Date.now()
): HarvestResult | null {
  if (!plot.crop) return null;
  const g = plotGrade(plot, terraceLevel);
  const extra = Math.random() < doubleChance ? 1 : 0;
  // Hand-tended past Perfect: the grade can't rise, so +2 herbs instead.
  const tendBonus = plot.handTended && gradeForScore(plotQualityScore(plot, terraceLevel)).grade === "Perfect" ? 2 : 0;
  const herbs = herbsForGrade(plot.crop, g) + extra + tendBonus;
  const inSeason = seasonHerbBonus(plot.crop, herbs, now);
  return { crop: plot.crop, herbs: herbs + inSeason, seedBack: g.seedBack, grade: g.grade, ...(inSeason ? { inSeason } : {}) };
}

/** A plot after harvest: empty, but it keeps its soil level. */
export function emptyPlot(plot: PlotState): PlotState {
  return { crop: null, endTime: 0, watered: false, level: plot.level ?? 0 };
}

export const MAX_SOIL_LEVEL = 3;

export interface SoilUpgradeDef {
  level: number;
  /** Herb Terrace (Garden) level needed. */
  reqTerrace: number;
  stones: number;
  materials: Partial<Record<ResourceKey, number>>;
  label: string;
}

export const SOIL_UPGRADES: SoilUpgradeDef[] = [
  { level: 1, reqTerrace: 1, stones: 40, materials: { spirit_bamboo: 3 }, label: "Tilled Soil" },
  { level: 2, reqTerrace: 3, stones: 120, materials: { ironwood: 3, beast_hide: 2 }, label: "Spirit Loam" },
  { level: 3, reqTerrace: 6, stones: 320, materials: { spirit_quartz: 4, ironwood: 4, runic_sand: 2 }, label: "Jade-Vein Bed" },
];

export function getSoilUpgrade(currentLevel: number): SoilUpgradeDef | null {
  return SOIL_UPGRADES.find((u) => u.level === currentLevel + 1) ?? null;
}

/** Makes a saved plot safe to use (missing or bad fields get defaults). */
export function normalizePlot(raw: unknown): PlotState {
  const p = (raw && typeof raw === "object" ? raw : {}) as Partial<PlotState>;
  const crop = isCropKey(p.crop) ? p.crop : null;
  const level =
    typeof p.level === "number" && Number.isFinite(p.level)
      ? Math.max(0, Math.min(MAX_SOIL_LEVEL, Math.floor(p.level)))
      : 0;
  const out: PlotState = {
    crop,
    endTime: crop && typeof p.endTime === "number" && Number.isFinite(p.endTime) ? p.endTime : 0,
    watered: crop ? Boolean(p.watered) : false,
    level,
  };
  if (crop && typeof p.care === "number" && Number.isFinite(p.care)) out.care = Math.max(0, Math.min(1, p.care));
  if (crop && p.handTended === true) out.handTended = true;
  if (crop && typeof p.bonusYield === "number") out.bonusYield = p.bonusYield;
  return out;
}
