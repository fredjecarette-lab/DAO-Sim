import React, { useEffect, useId, useState } from "react";
import { SEASON_INFO, cropInSeason, currentSeason } from "../game/seasons";
import { Lock } from "lucide-react";
import { formatNum } from "../utils/formatNum";
import { CROPS } from "../data/gameData";
import { CROP_ORDER, farmingHarvestXp } from "../data/skills/farming";
import { CropKey, PlotState, type GameState } from "../types/game";
import { GrowthStage, getGrowthStage, plotGrade, plotOpen, plotUnlockTerrace } from "../data/garden";
import { formatDuration } from "../data/timedActions";
import { Button, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, Stagger, cx } from "./ui";
import { AboutNote, LaterFold, StoneCoin, splitSoon } from "./sect/SectParts";
import { GardenStage } from "./sect/GardenStage";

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
  /** Your portrait, tending the beds in the scene above the plots. */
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

/**
 * Botanical growth-stage art embedded directly inside each garden planter bed:
 * Empty soil → Seed mound → Twin-leaf Sprout → Growing stem → Mature radiant bloom.
 */
function StageEmblem({
  crop,
  stage,
  previewCrop,
}: {
  crop: CropKey | null;
  stage: GrowthStage;
  previewCrop?: CropKey;
}) {
  if (!crop || stage === "Empty") {
    return (
      <div className="relative flex flex-col items-center justify-center">
        <svg viewBox="0 0 56 48" className="h-11 w-12 sm:h-12 sm:w-14" aria-hidden="true">
          {/* Tilled garden soil rows */}
          <ellipse cx="28" cy="34" rx="22" ry="7" fill="#634c33" opacity="0.7" />
          <path
            d="M11 33 Q28 28 45 33"
            fill="none"
            stroke="#463421"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M15 37 Q28 33 41 37"
            fill="none"
            stroke="#463421"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Subtle planting cue */}
          <circle cx="28" cy="21" r="7" fill="rgba(250, 245, 234, 0.22)" stroke="#dfd2b8" strokeWidth="1.2" strokeDasharray="2.5 2" />
          <path
            d="M28 17 L28 25 M24 21 L32 21"
            stroke="#f4f2ec"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        {previewCrop && (
          <span className="sr-only">Plant {CROPS[previewCrop].name}</span>
        )}
      </div>
    );
  }

  if (stage === "Seed") {
    const seedColor =
      crop === "lotus" ? "#7be3be" : crop === "orchid" ? "#e57382" : crop === "grass" ? "#d8b46e" : CROPS[crop].color;
    return (
      <svg viewBox="0 0 56 48" className="h-11 w-12 sm:h-12 sm:w-14" aria-hidden="true">
        <ellipse cx="28" cy="36" rx="20" ry="6.5" fill="#5b452d" />
        <ellipse cx="28" cy="33" rx="12" ry="4.5" fill="#73583b" />
        <ellipse cx="28" cy="29" rx="5" ry="3.8" fill={seedColor} stroke="#3b2b19" strokeWidth="1.2" />
        <circle cx="26.5" cy="27.8" r="1.1" fill="#fffdf8" opacity="0.75" />
      </svg>
    );
  }

  if (stage === "Sprout") {
    const leafA = crop === "orchid" ? "#d66879" : "#4ad19e";
    const leafB = crop === "orchid" ? "#ee8a98" : FOUNDING_CROPS.includes(crop) ? "#70e6ba" : CROPS[crop].color;
    const stemColor = crop === "orchid" ? "#5c2530" : "#1d6b4c";
    return (
      <svg viewBox="0 0 56 48" className="anim-sway h-11 w-12 sm:h-12 sm:w-14" aria-hidden="true">
        <ellipse cx="28" cy="38" rx="19" ry="5.5" fill="#5b452d" />
        <path d="M28 36 L28 22" stroke={stemColor} strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M28 25 C21 24 17 19 17 15 C22 15 26 19 28 25 Z"
          fill={leafA}
          stroke="#143d2b"
          strokeWidth="1.1"
        />
        <path
          d="M28 23 C35 22 39 17 39 13 C34 13 30 17 28 23 Z"
          fill={leafB}
          stroke="#143d2b"
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  return (
    <HerbBotanicalEmblem
      crop={crop}
      progress={stage === "Growing" ? 0.55 : 1}
      ready={stage === "Mature"}
      sizeClass="h-11 w-12 sm:h-12 sm:w-14"
    />
  );
}

function HerbBotanicalEmblem({
  crop,
  progress = 1,
  ready = true,
  sizeClass = "h-9 w-9",
}: {
  crop: CropKey | null;
  progress?: number;
  ready?: boolean;
  sizeClass?: string;
}) {
  const uid = useId().replace(/:/g, "");

  if (!crop) {
    return (
      <svg viewBox="0 0 48 48" className={sizeClass} aria-hidden="true">
        <ellipse cx="24" cy="31" rx="14" ry="5" fill="#7c6649" opacity="0.55" />
        <path
          d="M14 31 Q24 26 34 31"
          fill="none"
          stroke="#5c4a32"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="24" cy="22" r="2.2" fill="#8b7352" />
      </svg>
    );
  }

  const scale = ready ? 1.06 : 0.78 + progress * 0.22;

  if (crop === "grass") {
    const gradId = `grassLeaf-${uid}`;
    return (
      <svg
        viewBox="0 0 48 48"
        className={`anim-sway ${sizeClass}`}
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#145c42" />
            <stop offset="100%" stopColor="#4ad19e" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="39" rx="13" ry="3.6" fill="#24252b" opacity="0.32" />
        <path
          d="M24 38 C18 28 11 21 8 15 C14 18 20 26 24 38 Z"
          fill={`url(#${gradId})`}
          stroke="#10422f"
          strokeWidth="1"
        />
        <path
          d="M24 38 C30 28 37 21 40 15 C34 18 28 26 24 38 Z"
          fill={`url(#${gradId})`}
          stroke="#10422f"
          strokeWidth="1"
        />
        <path
          d="M24 38 C21 25 22 14 24 8 C26 14 27 25 24 38 Z"
          fill="#62dfb0"
          stroke="#10422f"
          strokeWidth="1"
        />
        <circle cx="24" cy="9" r="2.3" fill="#fff2ba" />
        <circle cx="12" cy="18" r="1.5" fill="#ffe699" />
      </svg>
    );
  }

  if (crop === "lotus") {
    const gradId = `lotusPetal-${uid}`;
    return (
      <svg
        viewBox="0 0 48 48"
        className={`anim-sway ${sizeClass}`}
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#1b7a58" />
            <stop offset="65%" stopColor="#5edbb1" />
            <stop offset="100%" stopColor="#e5fff4" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="36" rx="16" ry="5" fill="#1e6e53" stroke="#10422f" strokeWidth="1" />
        <path
          d="M24 34 C12 31 8 20 12 13 C17 17 21 25 24 34 Z"
          fill={`url(#${gradId})`}
          stroke="#134e39"
          strokeWidth="1"
        />
        <path
          d="M24 34 C36 31 40 20 36 13 C31 17 27 25 24 34 Z"
          fill={`url(#${gradId})`}
          stroke="#134e39"
          strokeWidth="1"
        />
        <path
          d="M24 34 C16 25 18 13 24 8 C30 13 32 25 24 34 Z"
          fill="#9bf2d1"
          stroke="#134e39"
          strokeWidth="1"
        />
        <circle cx="24" cy="20" r="3" fill="#ffdf80" />
      </svg>
    );
  }

  if (crop !== "orchid") {
    // Later crops: a bloom in the crop's own colour, with its glyph on the bud.
    const gradId = `cropPetal-${uid}`;
    const c = CROPS[crop];
    return (
      <svg
        viewBox="0 0 48 48"
        className={`anim-sway ${sizeClass}`}
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#1b5a40" />
            <stop offset="55%" stopColor={c.color} />
            <stop offset="100%" stopColor="#fffaf0" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="39" rx="13" ry="3.6" fill="#24252b" opacity="0.3" />
        <path d="M24 40 Q23 31 24 22" stroke="#1d5a3c" strokeWidth="2.2" fill="none" />
        <path d="M24 35 C17 34 12 29 10 25 C15 26 20 29 24 35 Z" fill="#2e6b4a" stroke="#1b3f2b" strokeWidth="0.9" />
        <path d="M24 33 C31 32 36 27 38 23 C33 24 28 27 24 33 Z" fill="#3a7d55" stroke="#1b3f2b" strokeWidth="0.9" />
        <path d="M24 25 C13 24 10 16 14 11 C19 14 22 19 24 25 Z" fill={`url(#${gradId})`} stroke="#3b2b19" strokeWidth="0.9" />
        <path d="M24 25 C35 24 38 16 34 11 C29 14 26 19 24 25 Z" fill={`url(#${gradId})`} stroke="#3b2b19" strokeWidth="0.9" />
        <path d="M24 25 C18 18 19 10 24 6 C29 10 30 18 24 25 Z" fill={c.color} stroke="#3b2b19" strokeWidth="0.9" />
        <circle cx="24" cy="17" r="2.6" fill="#ffe7a3" />
      </svg>
    );
  }

  const gradId = `orchidPetal-${uid}`;
  return (
    <svg
      viewBox="0 0 48 48"
      className={`anim-sway ${sizeClass}`}
      style={{ transform: `scale(${scale})` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#7a1624" />
          <stop offset="70%" stopColor="#cf364b" />
          <stop offset="100%" stopColor="#ff9ca6" />
        </linearGradient>
      </defs>
      <path d="M24 40 Q23 30 24 21" stroke="#4d141d" strokeWidth="2.4" fill="none" />
      <path
        d="M24 36 C17 35 12 30 10 26 C15 27 20 30 24 36 Z"
        fill="#2e6b4a"
        stroke="#1b3f2b"
        strokeWidth="0.9"
      />
      <path
        d="M24 25 C12 24 9 16 13 11 C18 14 22 19 24 25 Z"
        fill={`url(#${gradId})`}
        stroke="#59101a"
        strokeWidth="1"
      />
      <path
        d="M24 25 C36 24 39 16 35 11 C30 14 26 19 24 25 Z"
        fill={`url(#${gradId})`}
        stroke="#59101a"
        strokeWidth="1"
      />
      <path
        d="M24 25 C17 18 19 10 24 7 C29 10 31 18 24 25 Z"
        fill="#ea576c"
        stroke="#59101a"
        strokeWidth="1"
      />
      <circle cx="24" cy="17" r="2.8" fill="#ffd98a" />
    </svg>
  );
}


const GRADE_HELP =
  "Quality: C Common · B Fine · A Superior · S Perfect · raised by tending and soil";

const SOIL_BG = [
  "linear-gradient(180deg,#86704f,#6d563b)",
  "linear-gradient(180deg,#6f5c3f,#56452e)",
  "linear-gradient(180deg,#5f5038,#4a3c28)",
  "linear-gradient(180deg,#52634c,#3c4a39)",
];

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
        <div className={cx("min-w-0", !unlocked && "opacity-60")}>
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
      <GardenStage className="mb-2.5" plots={plots} herbs={herbs} terraceLevel={herbTerraceLevel} growTimeMult={growTimeMult} heroPortrait={heroPortrait} figure={tenderFigure} mateFigure={mateFigure} game={game} />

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
                !unlocked && "cursor-not-allowed opacity-55 grayscale"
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

      {/* The plots */}
      <Stagger className="mt-3 grid grid-cols-3 gap-2">
        {plots.map((plot, index) => {
          const crop = plot.crop ? CROPS[plot.crop] : null;
          const totalMs = crop ? Math.max(1000, crop.time * growTimeMult) : 1;
          const remMs = plot.crop ? Math.max(0, plot.endTime - now) : 0;
          const ready = Boolean(plot.crop && remMs <= 0);
          const frac = plot.crop ? (ready ? 1 : Math.min(0.98, Math.max(0.04, (totalMs - remMs) / totalMs))) : 0;
          const stage = getGrowthStage(plot, now, totalMs);
          const grade = plot.crop ? plotGrade(plot, herbTerraceLevel) : null;
          const soilLv = plot.level ?? 0;
          const needsCare = Boolean(plot.crop && !ready && !plot.watered);
          if (!plot.crop && !plotOpen(index, herbTerraceLevel)) {
            // Overgrown: cleared by restoring the Herb Terrace (4 plots in the ruins, 9 at Lv.5).
            return (
              <div
                key={index}
                aria-label={`Plot ${index + 1}: overgrown, cleared at Herb Terrace Lv.${plotUnlockTerrace(index)}`}
                className="relative flex min-h-[116px] flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-[#d6c3a0]/40 bg-[#3b3226]/55 p-1.5 text-center"
              >
                <Seal glyph="荒" tone="ink" size={26} />
                <span className="text-[11px] font-semibold leading-tight text-[#f1eee6]/80">
                  Overgrown
                  <br />
                  Herb Terrace Lv.{plotUnlockTerrace(index)}
                </span>
              </div>
            );
          }
          return (
            <button
              key={index}
              type="button"
              onClick={() => onTapPlot(index)}
              aria-label={`Plot ${index + 1}: ${
                !crop ? `empty, plant ${CROPS[selectedSeed].name}` : ready ? `${crop.name} ready to harvest` : `${crop.name}, ${stage}`
              }`}
              style={{ background: SOIL_BG[Math.min(3, soilLv)], touchAction: "manipulation" }}
              className={cx(
                "pressable relative flex min-h-[116px] flex-col overflow-hidden rounded-lg border-2 p-1.5 text-left",
                ready
                  ? "border-gold-2 shadow-[0_0_0_2px_rgba(217,180,101,0.45),0_0_14px_rgba(217,180,101,0.55)]"
                  : plot.crop
                  ? plot.watered
                    ? "border-jade-2/80"
                    : "border-[#c79a43]"
                  : "border-dashed border-[#d6c3a0]/70"
              )}
            >
              <span className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#f1eee6]/85">
                <span className="tabular-nums">
                  {index + 1}
                  {soilLv > 0 ? ` · S${soilLv}` : ""}
                </span>
                <span className="flex items-center gap-1">
                  {needsCare && <Seal glyph="水" tone="gold" size={16} label="Needs tending" />}
                  {grade && (
                    <span
                      title={`Expected quality: ${grade.grade}`}
                      className="grid h-4 min-w-4 place-items-center rounded-[3px] px-1 text-[9.5px] font-bold text-white"
                      style={{ background: grade.color }}
                    >
                      {grade.short}
                    </span>
                  )}
                </span>
              </span>
              <span className="flex flex-1 items-center justify-center">
                <StageEmblem crop={plot.crop} stage={stage} previewCrop={selectedSeed} />
              </span>
              {plot.crop && (
                <ProgressBar size="sm" tone={ready ? "gold" : "jade"} value={frac} className="mb-1" />
              )}
              <span
                className={cx(
                  "block truncate rounded-[4px] px-1 py-0.5 text-center text-[11px] font-bold leading-tight",
                  ready ? "bg-gold text-[#fffcf6]" : "bg-paper-4/92 text-ink"
                )}
              >
                {!crop ? `+ ${shortCropName(selectedSeed)}` : ready ? "Harvest" : formatDuration(remMs)}
              </span>
            </button>
          );
        })}
      </Stagger>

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
