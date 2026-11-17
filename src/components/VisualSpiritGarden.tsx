import React, { useEffect, useRef, useState } from "react";
import {
  Droplets,
  Sparkles,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { CROPS } from "../data/gameData";
import { CropKey, PlotState } from "../types/game";
import { GrowthStage, getGrowthStage, plotGrade } from "../data/garden";
import { formatDuration } from "../data/timedActions";

const GARDEN_PANORAMA = "/src/assets/images/spirit_herb_garden_1794843101433.jpg";

interface VisualSpiritGardenProps {
  /** "plots" = the garden field, "seeds" = the seed merchant. */
  section?: "plots" | "seeds";
  herbTerraceLevel: number;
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
}

const CROP_KEYS: CropKey[] = ["grass", "lotus", "orchid"];

// Coordinates aligned over the stepped stone terraces & spirit pools of the illustrated garden
const PLOT_COORDS = [
  { xPct: 16, yPct: 31 },
  { xPct: 37, yPct: 39 },
  { xPct: 76, yPct: 24 },
  { xPct: 14, yPct: 58 },
  { xPct: 68, yPct: 37 },
  { xPct: 60, yPct: 51 },
  { xPct: 18, yPct: 80 },
  { xPct: 40, yPct: 75 },
  { xPct: 84, yPct: 72 },
];

/**
 * Placeholder growth-stage art: Seed (mound) → Sprout (two leaves) → Growing (small plant) → Mature (full bloom).
 * Swap these shapes for illustrations later.
 */
function StageEmblem({ crop, stage }: { crop: CropKey | null; stage: GrowthStage }) {
  if (!crop || stage === "Empty") return <HerbBotanicalEmblem crop={null} />;
  if (stage === "Seed") {
    return (
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
        <ellipse cx="24" cy="32" rx="13" ry="5" fill="#7c6649" />
        <ellipse cx="24" cy="29" rx="4" ry="3" fill="#c8a46a" stroke="#6d593e" strokeWidth="1" />
      </svg>
    );
  }
  if (stage === "Sprout") {
    return (
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
        <ellipse cx="24" cy="34" rx="13" ry="4.5" fill="#7c6649" />
        <path d="M24 33 L24 22" stroke="#2e7d5b" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M24 24 C19 23 16 19 16 16 C20 16 23 19 24 24 Z" fill="#4ad19e" stroke="#145c42" strokeWidth="0.9" />
        <path d="M24 22 C29 21 32 17 32 14 C28 14 25 17 24 22 Z" fill="#62dfb0" stroke="#145c42" strokeWidth="0.9" />
      </svg>
    );
  }
  return <HerbBotanicalEmblem crop={crop} progress={stage === "Growing" ? 0.45 : 1} ready={stage === "Mature"} />;
}

function HerbBotanicalEmblem({
  crop,
  progress = 1,
  ready = true,
}: {
  crop: CropKey | null;
  progress?: number;
  ready?: boolean;
}) {
  if (!crop) {
    return (
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
        <ellipse cx="24" cy="31" rx="14" ry="5" fill="#7c6649" opacity="0.55" />
        <path
          d="M14 31 Q24 26 34 31"
          fill="none"
          stroke="#5c4a32"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="24" cy="22" r="2.2" fill="#8b7352" />
        <path
          d="M24 22 L24 14 M21 17 L24 14 L27 17"
          fill="none"
          stroke="#6d593e"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  const scale = ready ? 1.06 : 0.72 + progress * 0.28;

  if (crop === "grass") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="anim-sway h-9 w-9"
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="grassLeafA" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#145c42" />
            <stop offset="100%" stopColor="#4ad19e" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="39" rx="11" ry="3.2" fill="#2e4f3f" opacity="0.28" />
        <path
          d="M24 38 C18 28 11 21 8 15 C14 18 20 26 24 38 Z"
          fill="url(#grassLeafA)"
          stroke="#10422f"
          strokeWidth="1"
        />
        <path
          d="M24 38 C30 28 37 21 40 15 C34 18 28 26 24 38 Z"
          fill="url(#grassLeafA)"
          stroke="#10422f"
          strokeWidth="1"
        />
        <path
          d="M24 38 C21 25 22 14 24 8 C26 14 27 25 24 38 Z"
          fill="#62dfb0"
          stroke="#10422f"
          strokeWidth="1"
        />
        <circle cx="24" cy="9" r="2.2" fill="#fff2ba" />
        <circle cx="12" cy="18" r="1.4" fill="#ffe699" />
      </svg>
    );
  }

  if (crop === "lotus") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="anim-sway h-9 w-9"
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lotusPetal" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#1b7a58" />
            <stop offset="65%" stopColor="#5edbb1" />
            <stop offset="100%" stopColor="#e5fff4" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="36" rx="16" ry="5" fill="#1e6e53" stroke="#10422f" strokeWidth="1" />
        <path
          d="M24 34 C12 31 8 20 12 13 C17 17 21 25 24 34 Z"
          fill="url(#lotusPetal)"
          stroke="#134e39"
          strokeWidth="1"
        />
        <path
          d="M24 34 C36 31 40 20 36 13 C31 17 27 25 24 34 Z"
          fill="url(#lotusPetal)"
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

  return (
    <svg
      viewBox="0 0 48 48"
      className="anim-sway h-9 w-9"
      style={{ transform: `scale(${scale})` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orchidPetal" x1="0" y1="1" x2="0" y2="0">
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
        fill="url(#orchidPetal)"
        stroke="#59101a"
        strokeWidth="1"
      />
      <path
        d="M24 25 C36 24 39 16 35 11 C30 14 26 19 24 25 Z"
        fill="url(#orchidPetal)"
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

export const VisualSpiritGarden: React.FC<VisualSpiritGardenProps> = ({
  section = "plots",
  herbTerraceLevel,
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
}) => {
  const [now, setNow] = useState(() => Date.now());
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [bgError, setBgError] = useState(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const readyCount = plots.filter((p) => p.crop && now >= p.endTime).length;
  const unwateredCount = plots.filter(
    (p) => p.crop && now < p.endTime && !p.watered
  ).length;

  const clampPan = (nx: number, ny: number) => ({
    x: Math.max(-200, Math.min(200, nx)),
    y: Math.max(-110, Math.min(110, ny)),
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true;
    setPan(clampPan(dragRef.current.origX + dx, dragRef.current.origY + dy));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setZoom((z) =>
      Math.max(1.0, Math.min(1.85, Number((z + (e.deltaY < 0 ? 0.12 : -0.12)).toFixed(2))))
    );
  };

  return (
    <div className="space-y-4">
      {/* Garden Controls & Seed Pouch */}
      {section === "plots" && (
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              className="text-base font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Mystic Herb Terraces (Lv.{herbTerraceLevel})
            </h3>
            <p className="text-[11px] text-[#5c5243]">
              Herbs feed pills in the Alchemy Hall, breakthroughs, Library studies and building upgrades.
            </p>
            <p className="text-xs text-[#5c5243]">
              Grow Speed {Math.round(100 / growTimeMult)}% · Herbs: Grass{" "}
              <span className="font-mono font-semibold tabular-nums">{herbs.grass}</span> · Lotus{" "}
              <span className="font-mono font-semibold tabular-nums">{herbs.lotus}</span> · Orchid{" "}
              <span className="font-mono font-semibold tabular-nums">{herbs.orchid}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={unwateredCount === 0}
              onClick={onWaterAll}
              className="flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#e4f2eb] px-3 py-1.5 text-xs font-semibold text-[#145c42] hover:bg-[#d4ebe0] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Droplets className="h-3.5 w-3.5" />
              <span>Tend Garden ({unwateredCount})</span>
            </button>

            <button
              type="button"
              disabled={readyCount === 0}
              onClick={onHarvestAll}
              className="flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Harvest Ready ({readyCount})</span>
            </button>
          </div>
        </div>

        {/* Seed Pouch */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {CROP_KEYS.map((key) => {
            const crop = CROPS[key];
            const active = selectedSeed === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectSeed(key)}
                className={`flex min-h-[54px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors ${
                  active
                    ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]"
                    : "border-[#d5c7ad] bg-[#f1e9d7] text-[#4a4033] hover:border-[#b39c74]"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c9b99c] bg-[#faf5ea]">
                  <HerbBotanicalEmblem crop={key} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">{crop.name}</div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums">
                    Seeds: {seeds[key]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Pan/Zoom Fully Illustrated Garden Terrace Canvas */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onWheel={handleWheel}
          className="relative mt-3 h-[370px] w-full cursor-grab select-none overflow-hidden rounded-xl border border-[#c9b99c] bg-[#dfd4bc] shadow-sm active:cursor-grabbing sm:h-[420px]"
        >
          <div className="absolute right-2.5 top-2.5 z-30 flex items-center gap-1 rounded-lg border border-[#cbbda2] bg-[#faf5ea]/95 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1.0, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out garden"
              className="flex h-7 w-7 items-center justify-center rounded text-[#221d18] hover:bg-[#ebe1cb]"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center font-mono text-[11px] tabular-nums text-[#5c5243]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in garden"
              className="flex h-7 w-7 items-center justify-center rounded text-[#221d18] hover:bg-[#ebe1cb]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1.0);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset garden view"
              className="flex h-7 w-7 items-center justify-center rounded text-[#221d18] hover:bg-[#ebe1cb]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="pointer-events-none absolute bottom-2.5 left-3 z-30 rounded-md border border-[#cbbda2] bg-[#faf5ea]/92 px-2.5 py-1 text-[11px] font-medium text-[#4a4033] shadow-sm">
            Tap a plot to plant, tend or harvest
          </div>

          <div
            className="relative h-full w-full origin-center transition-transform duration-100 ease-out"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
          >
            {!bgError ? (
              <img
                src={GARDEN_PANORAMA}
                alt="Hand-painted terraced spirit herb garden with glowing jade lotuses, bamboo water channels, and waterfalls"
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setBgError(true)}
                className="pointer-events-none h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7dec9] via-[#d2cbb0] to-[#b9c4ab] text-xs text-[#5c5243]">
                Spirit Herb Terraces
              </div>
            )}

            {/* Soft Morning Mountain Mist */}
            <div className="anim-mist pointer-events-none absolute inset-x-0 top-[15%] h-14 bg-gradient-to-r from-transparent via-[#fffcf0]/30 to-transparent blur-md" />

            {/* 9 Interactive Terraced Garden Plots */}
            {plots.map((plot, index) => {
              const pos = PLOT_COORDS[index] ?? { xPct: 50, yPct: 50 };
              const crop = plot.crop ? CROPS[plot.crop] : null;
              const totalMs = crop ? Math.max(1000, crop.time * growTimeMult) : 1;
              const remMs = plot.crop ? Math.max(0, plot.endTime - now) : 0;
              const remSec = Math.ceil(remMs / 1000);
              const ready = Boolean(plot.crop && remSec <= 0);
              const progress = plot.crop
                ? ready
                  ? 1
                  : Math.min(0.98, Math.max(0.08, (totalMs - remMs) / totalMs))
                : 0;
              const ringCircumference = 2 * Math.PI * 24;
              const ringOffset = ringCircumference * (1 - progress);
              const stage = getGrowthStage(plot, now, totalMs);
              const grade = plot.crop ? plotGrade(plot, herbTerraceLevel) : null;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!dragRef.current.moved) onTapPlot(index);
                  }}
                  style={{
                    left: `${pos.xPct}%`,
                    top: `${pos.yPct}%`,
                  }}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-150 hover:scale-105 focus:outline-none"
                >
                  {/* Terraced Stone Botanical Medallion + Circular Growth Ring */}
                  <div
                    className={`relative flex h-13 w-13 items-center justify-center rounded-full border-2 shadow-lg transition-all sm:h-14 sm:w-14 ${
                      ready
                        ? "border-[#f0ba4d] bg-[#fdf3d7] ring-2 ring-[#a46a10]"
                        : plot.crop
                        ? plot.watered
                          ? "border-[#54b891] bg-[#f4f7ef]"
                          : "border-[#c9b99c] bg-[#f7f0df]"
                        : "border-dashed border-[#c9b99c] bg-[#faf5ea]/90 group-hover:border-[#1b7a58]"
                    }`}
                  >
                    {plot.crop && (
                      <svg
                        viewBox="0 0 54 54"
                        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="27"
                          cy="27"
                          r="24"
                          fill="none"
                          stroke="#dfd5be"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="27"
                          cy="27"
                          r="24"
                          fill="none"
                          stroke={ready ? "#a46a10" : "#1b7a58"}
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                        />
                      </svg>
                    )}

                    <StageEmblem crop={plot.crop} stage={stage} />

                    {grade && (
                      <span
                        title={`Expected quality: ${grade.grade}`}
                        className="absolute -bottom-0.5 -left-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#faf5ea] text-[9px] font-bold text-white shadow"
                        style={{ background: grade.color }}
                      >
                        {grade.short}
                      </span>
                    )}

                    {plot.crop && plot.watered && !ready && (
                      <span
                        title="Watered"
                        className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#faf5ea] bg-[#1b7a58] text-white shadow"
                      >
                        <Droplets className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>

                  {/* Parchment Status Plaque */}
                  <div
                    className={`mt-1 whitespace-nowrap rounded border px-2 py-0.5 text-[10px] font-bold leading-tight shadow-sm ${
                      ready
                        ? "border-[#7c4d08] bg-[#a46a10] text-[#fffaf0]"
                        : plot.crop
                        ? "border-[#8b7857] bg-[#faf5ea]/95 text-[#221d18]"
                        : "border-[#b5a383] bg-[#faf5ea]/92 text-[#5c5243]"
                    }`}
                  >
                    {!plot.crop
                      ? `Plant ${CROPS[selectedSeed].name.split(" ").pop()}`
                      : ready
                      ? "Harvest!"
                      : `${stage} · ${formatDuration(remSec * 1000)}${plot.watered ? " ✓" : ""}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <PlotStatusList
          plots={plots}
          now={now}
          growTimeMult={growTimeMult}
          herbTerraceLevel={herbTerraceLevel}
        />
      </section>
      )}

      {/* Seed Merchant */}
      {section === "seeds" && (
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <h3
          className="text-base font-semibold text-[#221d18]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Pavilion Seed Merchant
        </h3>
        <div className="mt-2 divide-y divide-[#e4dac4]">
          {CROP_KEYS.map((key) => {
            const crop = CROPS[key];
            const affordable = stones >= crop.cost;
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d5c7ad] bg-[#f1e9d7]">
                    <HerbBotanicalEmblem crop={key} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#221d18]">
                      {crop.name}
                      <span className="ml-2 text-xs font-normal text-[#5c5243]">
                        · {Math.round((crop.time * growTimeMult) / 1000)}s · {crop.affinity}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5c5243]">{crop.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!affordable}
                  onClick={() => onBuySeed(key)}
                  className="min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3.5 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Buy ({crop.cost})
                </button>
              </div>
            );
          })}
        </div>
      </section>
      )}
    </div>
  );
};

const GRADE_HELP = "Quality: C Common · B Fine · A Superior · S Perfect. Tending well and better soil raise it.";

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
    <div className="mt-3 rounded-xl border border-[#dcd0b6] bg-[#f4ede0] p-2.5">
      <div className="flex items-baseline justify-between gap-2 px-1">
        <span className="text-xs font-semibold text-[#221d18]">Plots</span>
        <span className="text-[10px] text-[#5c5243]">Seed → Sprout → Growing → Mature</span>
      </div>
      <ul className="mt-1.5 grid grid-cols-1 gap-1">
        {plots.map((plot, i) => {
          const crop = plot.crop ? CROPS[plot.crop] : null;
          const totalMs = crop ? Math.max(1000, crop.time * growTimeMult) : 1;
          const stage = getGrowthStage(plot, now, totalMs);
          const grade = plot.crop ? plotGrade(plot, herbTerraceLevel) : null;
          const remMs = plot.crop ? Math.max(0, plot.endTime - now) : 0;
          return (
            <li
              key={i}
              className="flex items-center gap-2 rounded-lg bg-[#faf5ea] px-2 py-1.5 text-[11px]"
            >
              <span className="w-9 shrink-0 font-semibold text-[#5c5243]">#{i + 1}</span>
              <span className="min-w-0 flex-1 truncate text-[#221d18]">
                {crop ? (
                  <>
                    <span className="font-semibold">{crop.name}</span> · {stage}
                    {stage !== "Mature" && ` · ${formatDuration(remMs)}`}
                  </>
                ) : (
                  <span className="text-[#8f826d]">Empty</span>
                )}
              </span>
              <span className="shrink-0 text-[10px] text-[#5c5243]">
                {plot.crop ? (plot.watered ? "Tended" : stage === "Mature" ? "" : "Needs care") : ""}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[#8f826d]">Soil {plot.level ?? 0}</span>
              {grade ? (
                <span
                  className="w-16 shrink-0 rounded px-1 py-0.5 text-center text-[10px] font-bold text-white"
                  style={{ background: grade.color }}
                >
                  {grade.grade}
                </span>
              ) : (
                <span className="w-16 shrink-0" />
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-1.5 px-1 text-[10px] text-[#5c5243]">{GRADE_HELP}</p>
    </div>
  );
}
