import React, { useRef, useState } from "react";
import { ZoomIn, ZoomOut, RotateCcw, Users, Lock, Hammer } from "lucide-react";
import { BUILDINGS } from "../data/gameData";
import { BUILDING_SHORT_NAME, BUILDING_WORKS_UNBUILT } from "../data/sectBuildings";
import { Companion, SectStyleId } from "../types/game";

export const BUILDING_ART: Record<
  string,
  { src: string; objectPos?: string; subtitle: string }
> = {
  spirit_vein: {
    src: "/src/assets/images/abode_meditation_cave_1794843100710.jpg",
    objectPos: "center",
    subtitle: "Jade Vein Nexus",
  },
  herb_terrace: {
    src: "/src/assets/images/spirit_herb_garden_1794843101433.jpg",
    objectPos: "left center",
    subtitle: "Spirit Flora Beds",
  },
  alchemy_hall: {
    src: "/src/assets/images/alchemy_cauldron_hall_1794843100617.jpg",
    objectPos: "center",
    subtitle: "Bronze Cauldron",
  },
  scripture_tower: {
    src: "/src/assets/images/sect_map_panorama_1794845936313.jpg",
    objectPos: "64% 28%",
    subtitle: "Dao Archives",
  },
  martial_arena: {
    src: "/src/assets/images/sect_arena_hall_1794843100248.jpg",
    objectPos: "center",
    subtitle: "Bagua Dueling Court",
  },
  jade_pavilion: {
    src: "/src/assets/images/pavilion_lantern_hall_1794843101470.jpg",
    objectPos: "center",
    subtitle: "Lantern Sanctuary",
  },
  shadow_hall: {
    src: "/src/assets/images/expedition_dragon_inkwash_1794843255056.jpg",
    objectPos: "center",
    subtitle: "Mist Intelligence",
  },
  grand_gate: {
    src: "/src/assets/images/sect_village_vista_1794841687084.jpg",
    objectPos: "center",
    subtitle: "Mountain Portal",
  },
  artifact_forge: {
    src: "/src/assets/images/sect_arena_hall_1794843100248.jpg",
    objectPos: "left center",
    subtitle: "Spirit Anvil & Forge",
  },
  talisman_pavilion: {
    src: "/src/assets/images/pavilion_lantern_hall_1794843101470.jpg",
    objectPos: "right center",
    subtitle: "Scroll & Talisman Desk",
  },
};

interface InteractiveSectMapProps {
  sectStyle: SectStyleId;
  buildings: Record<string, number>;
  companions: Companion[];
  arrivedVisitorsCount: number;
  onChangeStyle: (style: SectStyleId) => void;
  /** Buildings whose next upgrade is affordable (shows a "+" badge). */
  upgradeReady: Record<string, boolean>;
  /** Building currently under construction (shows a hammer badge). */
  constructingId: string | null;
  onVisitGate: () => void;
  /** Tapping a building opens its own screen. */
  onOpenBuilding: (buildingId: string) => void;
}

const STYLE_PRESETS: Record<
  SectStyleId,
  {
    name: string;
    backdropUrl: string;
    imgFilter?: string;
    tintOverlay: string;
    pinBorder: string;
  }
> = {
  inkwash: {
    name: "Ink-Wash Bamboo",
    backdropUrl: "/src/assets/images/sect_map_panorama_1794845936313.jpg",
    tintOverlay: "bg-gradient-to-t from-[#261f16]/25 via-transparent to-[#faf5ea]/10",
    pinBorder: "#1b7a58",
  },
  azure: {
    name: "Azure Cloudpeak",
    backdropUrl: "/src/assets/images/sect_village_vista_1794841687084.jpg",
    tintOverlay: "bg-gradient-to-t from-[#102026]/35 via-transparent to-[#d2e8ec]/10",
    pinBorder: "#2b8a99",
  },
  imperial: {
    name: "Gilded Imperial",
    backdropUrl: "/src/assets/images/sect_arena_hall_1794843100248.jpg",
    tintOverlay: "bg-gradient-to-t from-[#2a1d0b]/28 via-transparent to-[#fff4d6]/10",
    pinBorder: "#a46a10",
  },
  crimson: {
    name: "Crimson Abyss",
    backdropUrl: "/src/assets/images/sect_map_panorama_1794845936313.jpg",
    imgFilter: "sepia(0.28) hue-rotate(-34deg) saturate(1.26) contrast(1.06) brightness(0.9)",
    tintOverlay: "bg-gradient-to-t from-[#361018]/35 via-[#5c1a24]/10 to-transparent",
    pinBorder: "#9e2433",
  },
};

// Four rows; kept inside the frame at phone width (labels sit under each medallion).
const BUILDING_COORDS: Record<string, { xPct: number; yPct: number }> = {
  spirit_vein: { xPct: 17, yPct: 13 },
  scripture_tower: { xPct: 50, yPct: 13 },
  jade_pavilion: { xPct: 83, yPct: 13 },
  herb_terrace: { xPct: 17, yPct: 38 },
  alchemy_hall: { xPct: 50, yPct: 38 },
  talisman_pavilion: { xPct: 83, yPct: 38 },
  artifact_forge: { xPct: 30, yPct: 63 },
  shadow_hall: { xPct: 72, yPct: 63 },
  martial_arena: { xPct: 22, yPct: 87 },
  grand_gate: { xPct: 74, yPct: 87 },
};

const STROLL_POSITIONS = [
  { xPct: 31, yPct: 41 },
  { xPct: 45, yPct: 65 },
  { xPct: 71, yPct: 46 },
  { xPct: 33, yPct: 68 },
  { xPct: 64, yPct: 73 },
  { xPct: 38, yPct: 31 },
];

export const InteractiveSectMap: React.FC<InteractiveSectMapProps> = ({
  sectStyle,
  buildings,
  companions,
  arrivedVisitorsCount,
  onChangeStyle,
  upgradeReady,
  constructingId,
  onVisitGate,
  onOpenBuilding,
}) => {
  const [zoom, setZoom] = useState<number>(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [bgError, setBgError] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const palette = STYLE_PRESETS[sectStyle] ?? STYLE_PRESETS.inkwash;

  const strollingCompanions = companions
    .filter((c) => c.recruited && !c.staysInDomain)
    .slice(0, 6);

  const clampPan = (nx: number, ny: number) => ({
    x: Math.max(-240, Math.min(240, nx)),
    y: Math.max(-140, Math.min(140, ny)),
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
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    setPan(clampPan(dragRef.current.origX + dx, dragRef.current.origY + dy));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setZoom((z) =>
      Math.max(1.0, Math.min(2.0, Number((z + (e.deltaY < 0 ? 0.12 : -0.12)).toFixed(2))))
    );
  };

  return (
    <div className="space-y-3">
      {/* Architecture Style Switcher & Camera Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d5c7ad] bg-[#faf5ea] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-[#5c5243]">
            Sect Vista:
          </span>
          {(Object.keys(STYLE_PRESETS) as SectStyleId[]).map((styleId) => {
            const active = sectStyle === styleId;
            return (
              <button
                key={styleId}
                type="button"
                onClick={() => {
                  setBgError(false);
                  onChangeStyle(styleId);
                }}
                className={`min-h-[34px] whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                    : "border-[#d5c7ad] bg-[#f1e9d7] text-[#4b4135] hover:border-[#b39c74]"
                }`}
              >
                {STYLE_PRESETS[styleId].name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1.0, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out sect map"
            className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#221d18] hover:bg-[#e7dcc4]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="w-11 text-center font-mono text-[11px] tabular-nums text-[#5c5243]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.0, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in sect map"
            className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#221d18] hover:bg-[#e7dcc4]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1.0);
              setPan({ x: 0, y: 0 });
            }}
            aria-label="Reset camera"
            className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#221d18] hover:bg-[#e7dcc4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

        {/* Visitors At Gate Floating Callout */}
      {arrivedVisitorsCount > 0 && (
        <button
          type="button"
          onClick={onVisitGate}
          className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1.5 text-xs font-semibold text-[#fff5f7] shadow-md transition-transform hover:scale-[1.02]"
        >
          <Users className="h-3.5 w-3.5" />
          <span>
            {arrivedVisitorsCount} Gate Visitor{arrivedVisitorsCount > 1 ? "s" : ""} Waiting
          </span>
        </button>
      )}

      {/* Fully Illustrated Interactive Pan/Zoom Valley Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
        className="relative h-[400px] w-full cursor-grab select-none overflow-hidden rounded-xl border border-[#c9b99c] bg-[#e8dec9] shadow-sm active:cursor-grabbing sm:h-[460px]"
      >

        {/* Pan/Zoom Transform Stage */}
        <div
          className="relative h-full w-full origin-center transition-transform duration-100 ease-out"
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          }}
        >
          {/* Painted Panoramic Sect Art */}
          {!bgError ? (
            <img
              src={palette.backdropUrl}
              alt={`${palette.name} illustrated mountain sect vista`}
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setBgError(true)}
              style={palette.imgFilter ? { filter: palette.imgFilter } : undefined}
              className="pointer-events-none h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7dcc4] via-[#d9ccb0] to-[#c4b493] text-xs text-[#5c5243]">
              Cloudpeak Sect Panorama
            </div>
          )}

          <div className={`pointer-events-none absolute inset-0 ${palette.tintOverlay}`} />

          {/* Subtle Drifting Ink-Mist Layers */}
          <div className="anim-mist pointer-events-none absolute inset-x-0 top-[14%] h-14 bg-gradient-to-r from-transparent via-[#fffcf5]/30 to-transparent blur-md" />
          <div className="anim-mist pointer-events-none absolute inset-x-0 bottom-[22%] h-16 bg-gradient-to-r from-transparent via-[#fffcf5]/22 to-transparent blur-md" />

          {/* Strolling Recruited Companions (Real Portrait Medallions) */}
          {strollingCompanions.map((comp, idx) => {
            const pt = STROLL_POSITIONS[idx % STROLL_POSITIONS.length];
            return (
              <div
                key={comp.id}
                style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
                className="anim-stroll pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#faf5ea] shadow-md ring-1 ring-[#a46a10]">
                  <img
                    src={comp.portraitUrl}
                    alt={comp.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            );
          })}

          {/* 8 Illustrated Building Medallions */}
          {BUILDINGS.map((b) => {
            const pos = BUILDING_COORDS[b.id];
            if (!pos) return null;
            const art = BUILDING_ART[b.id] ?? BUILDING_ART.spirit_vein;
            const lvl = buildings[b.id] ?? 0;
            const affordable = Boolean(upgradeReady[b.id]);
            const constructing = constructingId === b.id;
            const built = lvl > 0;
            const usable = built || BUILDING_WORKS_UNBUILT.has(b.id);

            return (
              <button
                key={b.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!dragRef.current.moved) {
                    onOpenBuilding(b.id);
                  }
                }}
                style={{
                  left: `${pos.xPct}%`,
                  top: `${pos.yPct}%`,
                }}
                className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-transform duration-150 hover:scale-105 focus:outline-none"
              >
                {/* Illustrated Medallion Crest */}
                <div
                  className={`relative h-12 w-12 overflow-hidden rounded-full border-2 shadow-lg transition-all sm:h-14 sm:w-14 ${
                    built
                      ? "border-[#faf5ea] ring-1 ring-[#3d3326]/60"
                      : "border-dashed border-[#c9b99c] bg-[#e9dfc8] opacity-85"
                  }`}
                >
                  <img
                    src={art.src}
                    alt={b.name}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    style={{
                      objectPosition: art.objectPos ?? "center",
                      filter: !usable ? "grayscale(75%) sepia(30%) brightness(0.88)" : undefined,
                    }}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
                  />

                  {!usable && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#221d18]/35">
                      <Lock className="h-3.5 w-3.5 text-[#faf5ea]" />
                    </div>
                  )}

                  {constructing && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fffaf0] bg-[#a46a10] text-white shadow"
                    >
                      <Hammer className="h-2.5 w-2.5" />
                    </span>
                  )}
                  {affordable && !constructing && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fffaf0] bg-[#1b7a58] text-[9px] font-bold text-white shadow"
                    >
                      +
                    </span>
                  )}
                </div>

                {/* Parchment Scroll Plaque */}
                <div
                  className={`mt-1 whitespace-nowrap rounded border px-2 py-0.5 text-[10px] font-bold leading-tight shadow-sm transition-colors ${
                    built
                      ? "border-[#9b8663] bg-[#faf5ea]/95 text-[#221d18]"
                      : "border-[#b5a383] bg-[#efe7d6]/92 text-[#5c5243]"
                  }`}
                >
                  {BUILDING_SHORT_NAME[b.id] ?? b.name}
                  <span className="block text-center font-mono text-[9px] font-semibold opacity-80">
                    {usable ? `Lv.${lvl}` : "Not built"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
