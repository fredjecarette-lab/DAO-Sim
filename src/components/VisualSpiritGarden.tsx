import React, { useEffect, useId, useState } from "react";
import { Droplets, Sparkles } from "lucide-react";
import { CROPS } from "../data/gameData";
import { CropKey, PlotState } from "../types/game";
import { GrowthStage, getGrowthStage, plotGrade } from "../data/garden";
import { formatDuration } from "../data/timedActions";
import { DaoImg } from "./DaoImg";
import { getCropIllustration } from "../data/itemIllustrations";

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

const TERRACE_TIERS = [
  { label: "Upper Cloud Terrace", indices: [0, 1, 2] },
  { label: "Middle Jade Terrace", indices: [3, 4, 5] },
  { label: "Lower Spring Terrace", indices: [6, 7, 8] },
];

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
            stroke="#f5ecd9"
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
      crop === "lotus" ? "#7be3be" : crop === "orchid" ? "#e57382" : "#d8b46e";
    return (
      <svg viewBox="0 0 56 48" className="h-11 w-12 sm:h-12 sm:w-14" aria-hidden="true">
        <ellipse cx="28" cy="36" rx="20" ry="6.5" fill="#5b452d" />
        <ellipse cx="28" cy="33" rx="12" ry="4.5" fill="#73583b" />
        <ellipse cx="28" cy="29" rx="5" ry="3.8" fill={seedColor} stroke="#3b2b19" strokeWidth="1.2" />
        <circle cx="26.5" cy="27.8" r="1.1" fill="#fffaf0" opacity="0.75" />
      </svg>
    );
  }

  if (stage === "Sprout") {
    const leafA = crop === "orchid" ? "#d66879" : "#4ad19e";
    const leafB = crop === "orchid" ? "#ee8a98" : "#70e6ba";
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
        <ellipse cx="24" cy="39" rx="13" ry="3.6" fill="#2b2116" opacity="0.32" />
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

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const readyCount = plots.filter((p) => p.crop && now >= p.endTime).length;
  const unwateredCount = plots.filter(
    (p) => p.crop && now < p.endTime && !p.watered
  ).length;
  // Tutorial spotlight: only the first empty plot.
  const firstEmptyPlot = plots.findIndex((p) => !p.crop);

  return (
    <div className="space-y-5">
      {/* Garden Controls & Stepped Terrace Map */}
      {section === "plots" && (
        <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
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
                data-tutorial="garden-tend"
                onClick={onWaterAll}
                className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#e4f2eb] px-3 py-1.5 text-xs font-semibold text-[#145c42] hover:bg-[#d4ebe0] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Droplets className="h-3.5 w-3.5" />
                <span>Tend Garden ({unwateredCount})</span>
              </button>

              <button
                type="button"
                disabled={readyCount === 0}
                onClick={onHarvestAll}
                className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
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
                      ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42] ring-1 ring-[#1b7a58]/30"
                      : "border-[#d5c7ad] bg-[#f1e9d7] text-[#4a4033] hover:border-[#b39c74]"
                  }`}
                >
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#c9b99c] bg-[#faf5ea]">
                    <DaoImg
                      src={getCropIllustration(key)}
                      alt={crop.name}
                      className="h-full w-full object-cover"
                    />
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

          {/* Unified Terraced Garden Map — 3 Stone Tiers with 9 Dedicated Planter Beds */}
          <div className="mt-3 overflow-hidden rounded-xl border border-[#b8aa8d] bg-gradient-to-b from-[#d8e3cf] via-[#cfd9c1] to-[#c2ceaf] shadow-sm">
            {/* Scenic Springhead & Bamboo Aqueduct Banner */}
            <div className="relative h-14 w-full overflow-hidden border-b border-[#8fa687]/60 bg-gradient-to-b from-[#dce7da] to-[#c6d6be] sm:h-16">
              <svg
                viewBox="0 0 800 90"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none h-full w-full"
                aria-hidden="true"
              >
                {/* Distant misty hills */}
                <path d="M0 70 Q140 15 290 55 Q460 12 640 50 Q740 25 800 45 L800 90 L0 90 Z" fill="#89a38c" opacity="0.45" />
                <path d="M0 80 Q210 35 410 68 Q620 28 800 66 L800 90 L0 90 Z" fill="#68886e" opacity="0.38" />
                {/* Mountain Spring Cascade */}
                <path d="M385 18 Q400 45 395 88 L412 88 Q418 45 405 18 Z" fill="#77c3b5" opacity="0.85" />
                <path d="M394 22 L398 84" stroke="#e9fff9" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.8" />
                {/* Bamboo Water Distribution Trough */}
                <rect x="60" y="74" width="680" height="8" rx="4" fill="#6d8c54" stroke="#3c522c" strokeWidth="1.5" />
                <line x1="210" y1="74" x2="210" y2="82" stroke="#3c522c" strokeWidth="1.6" />
                <line x1="400" y1="74" x2="400" y2="82" stroke="#3c522c" strokeWidth="1.6" />
                <line x1="590" y1="74" x2="590" y2="82" stroke="#3c522c" strokeWidth="1.6" />
              </svg>
              <div className="pointer-events-none absolute inset-x-3 bottom-1.5 flex items-center justify-between text-[10.5px] font-semibold text-[#244132]">
                <span>Bamboo Spring Irrigation</span>
                <span>Tap any plot bed to plant, tend, or harvest</span>
              </div>
            </div>

            {/* 3 Stepped Garden Terraces */}
            <div className="space-y-2.5 p-2.5 sm:space-y-3 sm:p-3.5">
              {TERRACE_TIERS.map((tier, tierIdx) => (
                <div
                  key={tier.label}
                  className="rounded-xl border border-[#9ba68a] bg-[#dfe5cf]/80 p-2 shadow-inner sm:p-2.5"
                >
                  {/* Terrace Header + Bamboo Irrigation Stream */}
                  <div className="mb-2 flex items-center justify-between gap-2 px-1">
                    <span className="text-[10.5px] font-semibold text-[#314736]">
                      {tier.label}
                    </span>
                    <div className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-[#78b7a5]/70 via-[#9ad8c6]/80 to-[#78b7a5]/70" />
                    <span className="font-mono text-[10px] text-[#465e4c]">
                      Tier {tierIdx + 1}
                    </span>
                  </div>

                  {/* 3 Framed Planter Soil Beds */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                    {tier.indices.map((index) => {
                      const plot = plots[index];
                      if (!plot) return null;
                      const crop = plot.crop ? CROPS[plot.crop] : null;
                      const totalMs = crop ? Math.max(1000, crop.time * growTimeMult) : 1;
                      const remMs = plot.crop ? Math.max(0, plot.endTime - now) : 0;
                      const remSec = Math.ceil(remMs / 1000);
                      const ready = Boolean(plot.crop && remSec <= 0);
                      const progressPct = plot.crop
                        ? ready
                          ? 100
                          : Math.min(98, Math.max(6, Math.round(((totalMs - remMs) / totalMs) * 100)))
                        : 0;
                      const stage = getGrowthStage(plot, now, totalMs);
                      const grade = plot.crop ? plotGrade(plot, herbTerraceLevel) : null;
                      const soilLv = plot.level ?? 0;

                      // Visual soil color deepens & gains jade luster with soil upgrades
                      const soilBg =
                        soilLv >= 3
                          ? "from-[#4e5f4b] to-[#3c4a39]"
                          : soilLv >= 1
                          ? "from-[#6b593d] to-[#56452e]"
                          : "from-[#82694a] to-[#6d563b]";

                      return (
                        <button
                          key={index}
                          type="button"
                          data-tutorial={index === firstEmptyPlot ? "garden-plot-empty" : undefined}
                          onClick={() => onTapPlot(index)}
                          style={{ touchAction: "manipulation" }}
                          className={`group relative flex min-h-[118px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border-2 bg-gradient-to-b p-1.5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b7a58] active:scale-[0.98] sm:min-h-[132px] sm:p-2 ${soilBg} ${
                            ready
                              ? "border-[#f0ba4d] ring-2 ring-[#a46a10]/70"
                              : plot.crop
                              ? plot.watered
                                ? "border-[#5eb591]"
                                : "border-[#b59c72]"
                              : "border-dashed border-[#bfa982] hover:border-[#faf5ea]"
                          }`}
                        >
                          {/* Top Row: Plot index/soil & Care/Grade Indicators */}
                          <div className="flex w-full items-center justify-between gap-1 text-[9.5px] font-semibold">
                            <span className="font-mono text-[#efe4cf]/90">
                              #{index + 1}
                              {soilLv > 0 ? ` · S${soilLv}` : ""}
                            </span>
                            <div className="flex items-center gap-1">
                              {plot.crop && !ready && (
                                <span
                                  title={plot.watered ? "Tended" : "Tap to tend"}
                                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                                    plot.watered
                                      ? "bg-[#1b7a58] text-[#e7fff5]"
                                      : "bg-[#d98c2b] text-[#fffaf0]"
                                  }`}
                                >
                                  <Droplets className="h-2.5 w-2.5" />
                                </span>
                              )}
                              {grade && (
                                <span
                                  title={`Expected quality: ${grade.grade}`}
                                  className="flex h-4 min-w-[16px] items-center justify-center rounded px-1 text-[9px] font-bold text-white shadow-sm"
                                  style={{ background: grade.color }}
                                >
                                  {grade.short}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Center: Herb Growth-Stage Illustration inside the Planter Bed */}
                          <div className="my-0.5 flex flex-1 items-center justify-center">
                            <StageEmblem
                              crop={plot.crop}
                              stage={stage}
                              previewCrop={selectedSeed}
                            />
                          </div>

                          {/* Bottom: Progress Strip + Action / Stage Plaque */}
                          <div className="w-full space-y-1">
                            {plot.crop && (
                              <div className="h-1 w-full overflow-hidden rounded-full bg-[#2e2318]/45">
                                <div
                                  className={`h-full rounded-full transition-[width] duration-150 ease-out ${
                                    ready ? "bg-[#f5ca5c]" : "bg-[#5ad2a1]"
                                  }`}
                                  style={{ width: `${progressPct}%` }}
                                />
                              </div>
                            )}
                            <div
                              className={`w-full truncate rounded-md px-1.5 py-0.5 text-center text-[10px] font-bold leading-tight shadow-sm ${
                                ready
                                  ? "bg-[#a46a10] text-[#fffaf0]"
                                  : plot.crop
                                  ? "bg-[#faf5ea]/95 text-[#221d18]"
                                  : "bg-[#faf5ea]/88 text-[#4b4135]"
                              }`}
                            >
                              {!plot.crop
                                ? `+ ${CROPS[selectedSeed].name.split(" ").pop()}`
                                : ready
                                ? "Harvest!"
                                : `${stage} · ${formatDuration(remSec * 1000)}`}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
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
        <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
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
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#c9b99c] bg-[#faf5ea]">
                      <DaoImg
                        src={getCropIllustration(key)}
                        alt={crop.name}
                        className="h-full w-full object-cover"
                      />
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

const GRADE_HELP =
  "Quality: C Common · B Fine · A Superior · S Perfect. Tending well and better soil raise it.";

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
        <span className="text-[10px] text-[#5c5243]">
          Seed → Sprout → Growing → Mature
        </span>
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
              <span className="w-9 shrink-0 font-semibold text-[#5c5243]">
                #{i + 1}
              </span>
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
                {plot.crop
                  ? plot.watered
                    ? "Tended"
                    : stage === "Mature"
                    ? ""
                    : "Needs care"
                  : ""}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[#8f826d]">
                Soil {plot.level ?? 0}
              </span>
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
