import React, { useEffect, useState } from "react";
import { SEASON_INFO, cropInSeason, currentSeason } from "../game/seasons";
import { Lock } from "lucide-react";
import { formatNum } from "../utils/formatNum";
import { CROPS } from "../data/gameData";
import { CROP_ORDER, farmingHarvestXp } from "../data/skills/farming";
import { CropKey, PlotState, type GameState } from "../types/game";
import { getGrowthStage, plotGrade, plotOpen } from "../data/garden";
import { formatDuration } from "../data/timedActions";
import { Button, ItemIcon, Panel, ScrollHeader, cx } from "./ui";
import { AboutNote, LaterFold, StoneCoin, splitSoon } from "./sect/SectParts";
import { GardenField } from "./sect/GardenField";

interface VisualSpiritGardenProps {
  /** "plots" = the garden field, "seeds" = the seed merchant. */
  section?: "plots" | "seeds";
  herbTerraceLevel: number;
  /** Farming skill level (unlocks seeds). */
  farmingLevel: number;
  selectedSeed: CropKey;
  seeds: Record<CropKey, number>;
  herbs: Record<CropKey, number>;
  stones: number;
  plots: PlotState[];
  growTimeMult: number;
  onSelectSeed: (key: CropKey) => void;
  onTapPlot: (index: number) => void;
  onWaterAll: () => void;
  onHarvestAll: () => void;
  onBuySeed: (key: CropKey) => void;
  /** Your portrait, tending the beds. */
  heroPortrait?: string;
  /** The painted cut-out of whoever tends the beds (Garden Steward, or you). */
  tenderFigure?: string;
  /** The companion working the beds beside you (game/workTogether.ts). */
  mateFigure?: string;
  /** Your save (the farming spirit pet in the scene). */
  game?: GameState;
}

/** Every crop in unlock order; the founding three are open from Farming Lv.1. */
const CROP_KEYS: CropKey[] = CROP_ORDER;
const FOUNDING_CROPS: CropKey[] = ["grass", "lotus", "orchid"];

const GRADE_HELP =
  "Quality: C Common · B Fine · A Superior · S Perfect · raised by tending and soil";

/** A crop's name on a small tile: its last word, or its last two where the last is shared ("Jade Lotus", "Night
 *  Lotus", "Green Lotus" all read "Lotus" before). */
const SHORT_CROP: Partial<Record<CropKey, string>> = { pantao: "Peach" };
const lastWords = (name: string, n: number) => name.split(" ").slice(-n).join(" ");
const shortCropName = (key: CropKey) => {
  const own = SHORT_CROP[key];
  if (own) return own;
  const name = CROPS[key].name;
  const last = lastWords(name, 1);
  const shared = (Object.keys(CROPS) as CropKey[]).some((k) => k !== key && lastWords(CROPS[k].name, 1) === last);
  return shared ? lastWords(name, 2) : last;
};

/** The count on a garden action, on the label's line ("Harvest 9"). */
const ActionCount: React.FC<{ n: number }> = ({ n }) => <span className="tabular-nums opacity-85">{n}</span>;

export const VisualSpiritGarden: React.FC<VisualSpiritGardenProps> = ({
  section = "plots",
  herbTerraceLevel,
  farmingLevel,
  selectedSeed,
  seeds,
  herbs,
  stones,
  plots,
  growTimeMult,
  onSelectSeed,
  onTapPlot,
  onWaterAll,
  onHarvestAll,
  onBuySeed,
  heroPortrait,
  tenderFigure,
  mateFigure,
  game,
}) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const readyCount = plots.filter((p) => p.crop && now >= p.endTime).length;
  const unwateredCount = plots.filter((p) => p.crop && now < p.endTime && !p.watered).length;
  // Plant all: the chosen seed in every empty open plot, as far as the seeds go (each is one plot tap).
  const emptyPlots = plots.map((p, i) => (!p.crop && plotOpen(i, herbTerraceLevel) ? i : -1)).filter((i) => i >= 0);
  const seedOpen = farmingLevel >= CROPS[selectedSeed].reqLevel;
  const plantable = seedOpen ? Math.min(emptyPlots.length, Math.max(0, Math.floor(seeds[selectedSeed] ?? 0))) : 0;
  const plantAll = () => emptyPlots.slice(0, plantable).forEach((i) => onTapPlot(i));
  // The seed picker: every open seed and the next one to open.
  const pickSeeds = splitSoon(CROP_KEYS, (k) => farmingLevel >= CROPS[k].reqLevel, 1).now;

  // The seed merchant: one aligned row per seed (owner, Dec 2026: “clearly aligned buttons and text”): the herb's
  // icon (a tap opens its sheet: what it is, what it is used for), the name and one fact line, and the price in a
  // button of one width; seeds not yet open fold away after the next one.
  const seedRows = splitSoon(CROP_KEYS, (k) => farmingLevel >= CROPS[k].reqLevel, 1);
  const seedRow = (key: CropKey) => {
    const crop = CROPS[key];
    const unlocked = farmingLevel >= crop.reqLevel;
    const affordable = unlocked && stones >= crop.cost;
    const owned = seeds[key] ?? 0;
    return (
      <li key={key} className="grid grid-cols-[44px_minmax(0,1fr)_76px] items-center gap-x-3 py-2.5 first:pt-1 last:pb-1">
        <span className={cx(!unlocked && "opacity-60 grayscale")}>
          <ItemIcon kind="crop" itemKey={key} size={44} info />
        </span>
        <div className={cx("min-w-0", !unlocked && "opacity-75")}>
          <div className="truncate text-[14px] font-semibold leading-tight text-ink">{crop.name}</div>
          <div className="mt-0.5 truncate text-[11.5px] tabular-nums text-ink-3">
            {cropInSeason(key) && <span className="font-semibold text-jade">{SEASON_INFO[currentSeason()].glyph} +25% · </span>}
            own {formatNum(owned)} · {formatDuration(crop.time * growTimeMult)} · +{formatNum(farmingHarvestXp(key))} XP
          </div>
        </div>
        {unlocked ? (
          <Button
            variant={affordable ? "jade" : "ghost"}
            size="sm"
            className="w-full gap-1 px-1.5"
            disabled={!affordable}
            onClick={() => onBuySeed(key)}
            aria-label={`Buy ${crop.name} seeds for ${crop.cost} spirit stones`}
            icon={<StoneCoin size={16} />}
          >
            <span className="tabular-nums">{formatNum(crop.cost)}</span>
          </Button>
        ) : (
          <span className="inline-flex min-h-[44px] items-center justify-end gap-1 text-[12px] font-semibold tabular-nums text-ink-3">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Lv.{crop.reqLevel}
          </span>
        )}
      </li>
    );
  };

  if (section === "seeds") {
    return (
      <Panel animate>
        <ScrollHeader
          title="Seed merchant"
          meta={
            <span className="inline-flex items-center gap-1 tabular-nums">
              <StoneCoin size={14} />
              {formatNum(Math.floor(stones))}
            </span>
          }
        />
        <ul className="divide-y divide-[color:var(--hairline)]">{seedRows.now.map(seedRow)}</ul>
        <LaterFold items={seedRows.later} render={seedRow} />
      </Panel>
    );
  }

  return (
    <Panel animate>
      <ScrollHeader title="Plots" meta={`${SEASON_INFO[currentSeason()].name} · Lv.${herbTerraceLevel} · ${Math.round(100 / growTimeMult)}% speed`} />
      {/* The garden itself: its beds are the plots. */}
      <div className="mb-3">
        <GardenField
          plots={plots}
          herbs={herbs}
          terraceLevel={herbTerraceLevel}
          growTimeMult={growTimeMult}
          now={now}
          seedName={shortCropName(selectedSeed)}
          onTapPlot={onTapPlot}
          heroPortrait={heroPortrait}
          figure={tenderFigure}
          mateFigure={mateFigure}
          game={game}
        />
      </div>

      {/* Main actions: tend, harvest and plant the empty plots; three equal buttons, each label on one line */}
      <div className="grid grid-cols-3 gap-2">
        <Button
          size="sm"
          className="gap-1.5 whitespace-nowrap px-2"
          variant={unwateredCount > 0 ? "jade" : "ghost"}
          disabled={unwateredCount === 0}
          onClick={onWaterAll}
        >
          Tend{unwateredCount > 0 && <ActionCount n={unwateredCount} />}
        </Button>
        <Button
          size="sm"
          className="gap-1.5 whitespace-nowrap px-2"
          fx={readyCount > 0 ? "shimmer" : undefined}
          variant={readyCount > 0 ? "gold" : "ghost"}
          disabled={readyCount === 0}
          onClick={onHarvestAll}
        >
          Harvest{readyCount > 0 && <ActionCount n={readyCount} />}
        </Button>
        <Button
          size="sm"
          className="gap-1.5 whitespace-nowrap px-2"
          variant={plantable > 0 ? "primary" : "ghost"}
          disabled={plantable === 0}
          onClick={plantAll}
          aria-label={`Plant ${CROPS[selectedSeed].name} in every empty plot`}
          title={emptyPlots.length > 0 && plantable === 0 ? `No ${CROPS[selectedSeed].name} seeds left` : undefined}
        >
          Plant{plantable > 0 && <ActionCount n={plantable} />}
        </Button>
      </div>

      {/* Seed to plant: the open seeds in a grid (icon, name, how many), the next one to open dimmed after them;
          the rest wait in the Seeds tab, so nothing scrolls sideways. */}
      <div role="radiogroup" aria-label="Seed to plant" className="mt-2.5 grid grid-cols-4 gap-2">
        {pickSeeds.map((key) => {
          const active = selectedSeed === key;
          const crop = CROPS[key];
          const unlocked = farmingLevel >= crop.reqLevel;
          const owned = seeds[key] ?? 0;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={active}
              aria-disabled={!unlocked}
              aria-label={unlocked ? `${crop.name}: ${owned} seeds` : `${crop.name}: needs Farming Lv.${crop.reqLevel}`}
              disabled={!unlocked}
              title={unlocked ? crop.name : `${crop.name}: needs Farming Lv.${crop.reqLevel}`}
              onClick={() => onSelectSeed(key)}
              className={cx(
                "pressable flex min-w-0 flex-col items-center gap-0.5 rounded-lg border px-0.5 pb-1 pt-1.5 transition-colors",
                active ? "border-jade bg-[#e3efe7] shadow-[inset_0_0_0_1px_var(--jade)]" : "border-ink-2/20 bg-paper-4/60",
                !unlocked && "cursor-not-allowed opacity-75 grayscale"
              )}
            >
              <ItemIcon kind="seed" itemKey={key} size={30} />
              <span className={cx("block w-full truncate text-center text-[11px] font-semibold leading-tight", active ? "text-jade" : "text-ink")}>
                {shortCropName(key)}
              </span>
              <span className="block text-[11px] font-semibold leading-tight tabular-nums text-ink-3">
                {unlocked ? formatNum(owned) : `Lv.${crop.reqLevel}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Herb store</div>
      {/* A fixed grid, so a long store ends in even columns (a wrapped right-aligned row ended ragged). */}
      <div className="mt-1.5 grid grid-cols-5 gap-x-2 gap-y-1.5">
        {CROP_KEYS.filter((k) => FOUNDING_CROPS.includes(k) || (herbs[k] ?? 0) > 0).map((k) => (
          <span key={k} title={CROPS[k].name} className="flex min-w-0 items-center gap-1 text-[12px] font-bold tabular-nums text-ink">
            <ItemIcon kind="crop" itemKey={k} size={22} className="shrink-0 rounded-full" />
            <span className="truncate">{formatNum(herbs[k] ?? 0)}</span>
          </span>
        ))}
      </div>

      <AboutNote className="mt-1" label="Plot details">
        <PlotStatusList plots={plots} now={now} growTimeMult={growTimeMult} herbTerraceLevel={herbTerraceLevel} />
      </AboutNote>
    </Panel>
  );
};

/** Readable list of every plot: crop, growth stage, time left, expected quality and care. */
function PlotStatusList({
  plots,
  now,
  growTimeMult,
  herbTerraceLevel,
}: {
  plots: PlotState[];
  now: number;
  growTimeMult: number;
  herbTerraceLevel: number;
}) {
  return (
    <div className="-ml-5">
      <ul className="divide-y divide-[color:var(--hairline)]">
        {plots.map((plot, i) => {
          const crop = plot.crop ? CROPS[plot.crop] : null;
          const totalMs = crop ? Math.max(1000, crop.time * growTimeMult) : 1;
          const stage = getGrowthStage(plot, now, totalMs);
          const grade = plot.crop ? plotGrade(plot, herbTerraceLevel) : null;
          const remMs = plot.crop ? Math.max(0, plot.endTime - now) : 0;
          return (
            <li key={i} className="flex items-center gap-2 py-1.5 text-[12px]">
              <span className="w-5 shrink-0 font-semibold tabular-nums text-ink-3">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate text-ink">
                {crop ? (
                  <>
                    <span className="font-semibold">{crop.name}</span> · {stage}
                    {stage !== "Mature" && ` · ${formatDuration(remMs)}`}
                    {!plot.watered && stage !== "Mature" ? " · needs care" : ""}
                  </>
                ) : (
                  <span className="text-ink-3">Empty</span>
                )}
              </span>
              <span className="shrink-0 text-[11px] tabular-nums text-ink-3">Soil {plot.level ?? 0}</span>
              {grade && (
                <span
                  className="shrink-0 rounded-[3px] px-1.5 py-0.5 text-[11px] font-bold text-white"
                  style={{ background: grade.color }}
                >
                  {grade.grade}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-1.5 text-[11px] leading-snug text-ink-3">{GRADE_HELP}</p>
    </div>
  );
}
