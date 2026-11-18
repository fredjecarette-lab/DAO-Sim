import React from "react";
import { Users, Lock, Hammer } from "lucide-react";
import { BUILDINGS } from "../data/gameData";
import { BUILDING_SHORT_NAME, BUILDING_WORKS_UNBUILT } from "../data/sectBuildings";
import { Companion, SectStyleId } from "../types/game";
import { DaoImg } from "./DaoImg";

export const BUILDING_ART: Record<
  string,
  { src: string; objectPos?: string; subtitle: string }
> = {
  spirit_vein: {
    src: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    objectPos: "center",
    subtitle: "Jade Vein Nexus",
  },
  herb_terrace: {
    src: "/src/assets/images/spirit_herb_garden_1794843101433.webp",
    objectPos: "left center",
    subtitle: "Spirit Flora Beds",
  },
  alchemy_hall: {
    src: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    objectPos: "center",
    subtitle: "Bronze Cauldron",
  },
  scripture_tower: {
    src: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    objectPos: "64% 28%",
    subtitle: "Dao Archives",
  },
  martial_arena: {
    src: "/src/assets/images/sect_arena_hall_1794843100248.webp",
    objectPos: "center",
    subtitle: "Bagua Dueling Court",
  },
  jade_pavilion: {
    src: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    objectPos: "center",
    subtitle: "Lantern Sanctuary",
  },
  shadow_hall: {
    src: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
    objectPos: "center",
    subtitle: "Mist Intelligence",
  },
  grand_gate: {
    src: "/src/assets/images/sect_village_vista_1794841687084.webp",
    objectPos: "center",
    subtitle: "Mountain Portal",
  },
  artifact_forge: {
    src: "/src/assets/images/sect_arena_hall_1794843100248.webp",
    objectPos: "left center",
    subtitle: "Spirit Anvil & Forge",
  },
  talisman_pavilion: {
    src: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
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

interface StyleTheme {
  name: string;
  skyTop: string;
  skyMid: string;
  skyLow: string;
  farPeak: string;
  midPeak: string;
  valleySlope: string;
  terraceFill: string;
  pathStroke: string;
  pathHighlight: string;
  plinthFill: string;
  plinthRing: string;
  riverColor: string;
  foliageDark: string;
  foliageLight: string;
  roofAccent: string;
  mistTint: string;
}

const STYLE_PRESETS: Record<SectStyleId, StyleTheme> = {
  inkwash: {
    name: "Ink-Wash Bamboo",
    skyTop: "#e9e3d2",
    skyMid: "#dfd6c0",
    skyLow: "#d2c7ae",
    farPeak: "#9ca89d",
    midPeak: "#748679",
    valleySlope: "#c5cfba",
    terraceFill: "#dad3bd",
    pathStroke: "#9d8d72",
    pathHighlight: "#efe6d2",
    plinthFill: "#e7decb",
    plinthRing: "#7b6c54",
    riverColor: "#78ab9f",
    foliageDark: "#244e3c",
    foliageLight: "#3b755b",
    roofAccent: "#1b7a58",
    mistTint: "rgba(255, 252, 244, 0.42)",
  },
  azure: {
    name: "Azure Cloudpeak",
    skyTop: "#dbe9ec",
    skyMid: "#cde0e4",
    skyLow: "#bfd6dc",
    farPeak: "#7ea1ad",
    midPeak: "#587f8d",
    valleySlope: "#b8cdd1",
    terraceFill: "#d7e2df",
    pathStroke: "#7f9296",
    pathHighlight: "#eef5f4",
    plinthFill: "#e6efee",
    plinthRing: "#4d747e",
    riverColor: "#53a7b8",
    foliageDark: "#1c4d52",
    foliageLight: "#2e737a",
    roofAccent: "#247d8c",
    mistTint: "rgba(232, 248, 252, 0.46)",
  },
  imperial: {
    name: "Gilded Imperial",
    skyTop: "#f3e8d0",
    skyMid: "#ead8b3",
    skyLow: "#dfc596",
    farPeak: "#b29c79",
    midPeak: "#8c7552",
    valleySlope: "#d9c8a3",
    terraceFill: "#eadcc0",
    pathStroke: "#a88b5b",
    pathHighlight: "#fbf2dc",
    plinthFill: "#f5ead2",
    plinthRing: "#966920",
    riverColor: "#6ca69a",
    foliageDark: "#2e5437",
    foliageLight: "#4c7d4d",
    roofAccent: "#b57614",
    mistTint: "rgba(255, 248, 224, 0.44)",
  },
  crimson: {
    name: "Crimson Abyss",
    skyTop: "#dfd0cd",
    skyMid: "#cfb8b5",
    skyLow: "#bfa19d",
    farPeak: "#866a6e",
    midPeak: "#63484e",
    valleySlope: "#b49c96",
    terraceFill: "#d4c2bb",
    pathStroke: "#806663",
    pathHighlight: "#eadad4",
    plinthFill: "#e4d5cf",
    plinthRing: "#7d2d37",
    riverColor: "#8a5a68",
    foliageDark: "#45232b",
    foliageLight: "#693540",
    roofAccent: "#9e2433",
    mistTint: "rgba(252, 232, 234, 0.36)",
  },
};

/**
 * Fixed architectural positions inside the 1000 x 780 mountain sanctuary map.
 * Every SVG stone foundation plinth and pathway connects to these exact coordinates.
 */
const BUILDING_COORDS: Record<string, { xPct: number; yPct: number }> = {
  spirit_vein: { xPct: 18, yPct: 19 },
  scripture_tower: { xPct: 50, yPct: 16 },
  jade_pavilion: { xPct: 82, yPct: 19 },
  herb_terrace: { xPct: 15, yPct: 49 },
  alchemy_hall: { xPct: 38, yPct: 48 },
  artifact_forge: { xPct: 61, yPct: 48 },
  talisman_pavilion: { xPct: 84, yPct: 49 },
  martial_arena: { xPct: 20, yPct: 81 },
  grand_gate: { xPct: 50, yPct: 82 },
  shadow_hall: { xPct: 80, yPct: 81 },
};

const MOBILE_SHORT_LABEL: Record<string, string> = {
  martial_arena: "Training",
  talisman_pavilion: "Talismans",
  jade_pavilion: "Pavilion",
  alchemy_hall: "Alchemy",
  scripture_tower: "Archive",
  grand_gate: "Gate",
};

const STROLL_POSITIONS = [
  { xPct: 50, yPct: 65 },
  { xPct: 33, yPct: 66 },
  { xPct: 67, yPct: 66 },
  { xPct: 32, yPct: 33 },
  { xPct: 68, yPct: 33 },
  { xPct: 50, yPct: 34 },
];

/** Dedicated hand-crafted architectural SVG icon for each sect building. */
export const BuildingVectorIcon: React.FC<{
  buildingId: string;
  roofAccent?: string;
  dimmed?: boolean;
  className?: string;
}> = ({ buildingId, roofAccent = "#1b7a58", dimmed = false, className = "h-12 w-12" }) => {
  const op = dimmed ? 0.68 : 1;

  switch (buildingId) {
    case "spirit_vein":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Jade Spirit Cavern & Crystals */}
          <path d="M8 52 L16 24 L28 14 L42 18 L54 34 L56 52 Z" fill="#5e6b66" stroke="#2d3834" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 52 C22 36 27 30 32 30 C37 30 42 36 42 52 Z" fill="#1b302b" stroke="#2d3834" strokeWidth="1.6" />
          <polygon points="32,20 37,32 32,37 27,32" fill="#53dfb0" stroke="#145c42" strokeWidth="1.4" />
          <polygon points="21,32 25,40 21,44 17,40" fill="#7ce8c3" stroke="#145c42" strokeWidth="1.2" />
          <polygon points="44,31 48,39 44,43 40,39" fill="#3fc799" stroke="#145c42" strokeWidth="1.2" />
          <ellipse cx="32" cy="52" rx="18" ry="3.5" fill="#4aa899" opacity="0.7" />
        </svg>
      );

    case "scripture_tower":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Multi-tier Pagoda Archive */}
          <rect x="20" y="42" width="24" height="12" fill="#e9dcc2" stroke="#3b2f24" strokeWidth="1.6" />
          <rect x="23" y="29" width="18" height="10" fill="#f3e9d2" stroke="#3b2f24" strokeWidth="1.6" />
          <path d="M12 43 Q32 37 52 43 L48 39 L16 39 Z" fill={roofAccent} stroke="#231c15" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15 30 Q32 24 49 30 L44 25 L20 25 Z" fill={roofAccent} stroke="#231c15" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M19 21 Q32 10 45 21 Z" fill="#a46a10" stroke="#231c15" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="32" y1="8" x2="32" y2="14" stroke="#a46a10" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="8" r="2.2" fill="#f6c95b" />
          <rect x="29" y="46" width="6" height="8" rx="1" fill="#7c4a22" />
        </svg>
      );

    case "jade_pavilion":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Octagonal Lantern Pavilion */}
          <rect x="16" y="49" width="32" height="5" rx="1.5" fill="#d9cbb0" stroke="#473a2b" strokeWidth="1.6" />
          <line x1="21" y1="30" x2="21" y2="49" stroke="#8a2c24" strokeWidth="3" />
          <line x1="43" y1="30" x2="43" y2="49" stroke="#8a2c24" strokeWidth="3" />
          <line x1="32" y1="31" x2="32" y2="49" stroke="#6d221c" strokeWidth="2.4" />
          <path d="M10 31 Q32 16 54 31 L48 25 L16 25 Z" fill={roofAccent} stroke="#231c15" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M22 21 L32 11 L42 21 Z" fill="#d3962e" stroke="#231c15" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="17" cy="35" r="3" fill="#e64545" stroke="#5c1313" strokeWidth="1" />
          <circle cx="47" cy="35" r="3" fill="#e64545" stroke="#5c1313" strokeWidth="1" />
          <circle cx="32" cy="10" r="2.2" fill="#ffdf80" />
        </svg>
      );

    case "herb_terrace":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Stepped Herb Planter Terrace & Sprouts */}
          <rect x="12" y="42" width="40" height="10" rx="3" fill="#7c6244" stroke="#3b2d1f" strokeWidth="1.6" />
          <rect x="16" y="32" width="32" height="9" rx="2.5" fill="#927553" stroke="#3b2d1f" strokeWidth="1.6" />
          <path d="M22 33 C18 25 14 21 12 17 C17 19 20 25 22 33 Z" fill="#46c995" stroke="#145c42" strokeWidth="1.2" />
          <path d="M22 33 C25 24 27 18 26 13 C23 19 21 25 22 33 Z" fill="#73e4b7" stroke="#145c42" strokeWidth="1.2" />
          <path d="M40 33 C36 27 36 20 40 16 C44 20 44 27 40 33 Z" fill="#5fd9ac" stroke="#145c42" strokeWidth="1.2" />
          <circle cx="40" cy="22" r="2.2" fill="#ffe48f" />
          <path d="M18 46 Q32 43 46 46" stroke="#48a885" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "alchemy_hall":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Bronze Pill Cauldron & Spirit Flame */}
          <path d="M22 50 L20 55 M42 50 L44 55 M32 50 L32 55" stroke="#5b3e1f" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="32" cy="40" rx="15" ry="11" fill="#c78a35" stroke="#472f13" strokeWidth="1.8" />
          <ellipse cx="32" cy="30" rx="11" ry="3.5" fill="#8f5c1a" stroke="#472f13" strokeWidth="1.5" />
          <path d="M26 26 Q24 19 28 14 Q32 19 30 26" fill="#4ad19e" opacity="0.85" />
          <path d="M36 25 Q39 17 35 12 Q32 17 34 25" fill="#ffe085" opacity="0.9" />
          <circle cx="32" cy="40" r="4" fill="#2e9d73" stroke="#145c42" strokeWidth="1.2" />
          <path d="M28 53 Q32 46 36 53" fill="#e8583c" />
        </svg>
      );

    case "talisman_pavilion":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Scroll & Golden Talisman Workshop */}
          <rect x="18" y="16" width="28" height="36" rx="2" fill="#f7e6b2" stroke="#6d4b18" strokeWidth="1.8" />
          <rect x="15" y="13" width="34" height="5" rx="2" fill="#8f5d24" stroke="#3b260c" strokeWidth="1.4" />
          <rect x="15" y="49" width="34" height="5" rx="2" fill="#8f5d24" stroke="#3b260c" strokeWidth="1.4" />
          <path d="M26 25 L38 25 M32 23 L32 43 M25 32 L39 32 M27 38 L37 42" stroke="#a6222c" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="46" cy="44" r="6" fill="#3a2c20" stroke="#e4b756" strokeWidth="1.5" />
          <path d="M44 46 L48 42" stroke="#ffe499" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "artifact_forge":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Spirit Kiln & Anvil */}
          <path d="M12 52 L16 24 L38 24 L42 52 Z" fill="#6f665d" stroke="#2d2721" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21 52 C21 41 33 41 33 52 Z" fill="#f0682c" stroke="#611d08" strokeWidth="1.5" />
          <path d="M25 52 C25 45 29 45 29 52 Z" fill="#ffe175" />
          {/* Anvil & Hammer */}
          <path d="M35 45 L54 45 L51 50 L39 50 Z" fill="#3e4752" stroke="#1b2026" strokeWidth="1.5" />
          <rect x="41" y="50" width="8" height="4" fill="#2d333b" />
          <line x1="41" y1="22" x2="53" y2="34" stroke="#7c522c" strokeWidth="3" strokeLinecap="round" />
          <rect x="37" y="18" width="10" height="6" rx="1" transform="rotate(-45 42 21)" fill="#4c5866" stroke="#1e242b" strokeWidth="1.3" />
        </svg>
      );

    case "shadow_hall":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Crescent Moon & Mist Observatory */}
          <circle cx="44" cy="18" r="8" fill="#dfd5f5" opacity="0.85" />
          <circle cx="47" cy="16" r="7" fill="#463a61" />
          <rect x="19" y="34" width="26" height="18" fill="#3e3352" stroke="#1e172b" strokeWidth="1.6" />
          <path d="M11 35 Q32 20 53 35 L46 28 L18 28 Z" fill="#593b8b" stroke="#1e172b" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="32" cy="43" r="4" fill="#b49cf2" stroke="#1e172b" strokeWidth="1.2" />
          <path d="M10 53 Q24 49 38 53 Q48 56 56 52" stroke="#b9add9" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "martial_arena":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Bagua Dueling Platform & Crossed Blades */}
          <ellipse cx="32" cy="44" rx="22" ry="9" fill="#d9cbb0" stroke="#4f4232" strokeWidth="1.8" />
          <ellipse cx="32" cy="43" rx="14" ry="5.5" fill="none" stroke="#8a7454" strokeWidth="1.3" strokeDasharray="3 2" />
          <line x1="18" y1="40" x2="46" y2="16" stroke="#4f5c6b" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="46" y1="40" x2="18" y2="16" stroke="#4f5c6b" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="16" y1="36" x2="22" y2="42" stroke="#a46a10" strokeWidth="3" strokeLinecap="round" />
          <line x1="48" y1="36" x2="42" y2="42" stroke="#a46a10" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="28" r="3" fill="#d63b4b" />
        </svg>
      );

    case "grand_gate":
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Monumental Paifang Mountain Gate */}
          <rect x="16" y="24" width="5" height="28" fill="#8f2d28" stroke="#2c1715" strokeWidth="1.5" />
          <rect x="43" y="24" width="5" height="28" fill="#8f2d28" stroke="#2c1715" strokeWidth="1.5" />
          <rect x="21" y="27" width="22" height="5" fill="#d4a448" stroke="#473314" strokeWidth="1.3" />
          <path d="M8 25 Q32 14 56 25 L50 19 L14 19 Z" fill={roofAccent} stroke="#231c15" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M18 19 Q32 10 46 19 Z" fill="#c48622" stroke="#231c15" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M22 52 L25 44 L39 44 L42 52 Z" fill="#cbbda2" stroke="#5c5243" strokeWidth="1.3" />
        </svg>
      );
  }
};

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
  const theme = STYLE_PRESETS[sectStyle] ?? STYLE_PRESETS.inkwash;

  const strollingCompanions = companions
    .filter((c) => c.recruited && !c.staysInDomain)
    .slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Architecture Style Switcher */}
      <div className="dao-scroll-panel flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 sm:px-5">
        <span className="text-xs font-semibold text-[#5c5243]">Sect Vista</span>
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(STYLE_PRESETS) as SectStyleId[]).map((styleId) => {
            const active = sectStyle === styleId;
            return (
              <button
                key={styleId}
                type="button"
                onClick={() => onChangeStyle(styleId)}
                className={`min-h-[34px] whitespace-nowrap rounded-xl px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "btn-amber-sheen border border-[#a46a10] bg-[#a46a10] text-[#fffaf0] shadow-xs"
                    : "dao-paper-btn text-[#4b4135]"
                }`}
              >
                {STYLE_PRESETS[styleId].name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visitors At Gate Alert */}
      {arrivedVisitorsCount > 0 && (
        <button
          type="button"
          onClick={onVisitGate}
          className="btn-cinnabar-sheen flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#9e2433] bg-[#9e2433] px-3 py-2 text-xs font-semibold text-[#fff5f7] shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          <Users className="h-3.5 w-3.5" />
          <span>
            {arrivedVisitorsCount} Gate Visitor{arrivedVisitorsCount > 1 ? "s" : ""} Waiting — Visit Grand Gate
          </span>
        </button>
      )}

      {/* Unified Architectural Mountain Sanctuary Map (zero scroll-hijack, aligned foundations) */}
      <div
        className="relative aspect-[1000/780] w-full select-none overflow-hidden rounded-xl border border-[#9b8056]/45 shadow-[0_12px_30px_-14px_rgba(42,31,18,0.34)]"
        style={{ background: theme.skyTop, touchAction: "pan-y" }}
      >
        <svg
          viewBox="0 0 1000 780"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`sect-sky-${sectStyle}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.skyTop} />
              <stop offset="55%" stopColor={theme.skyMid} />
              <stop offset="100%" stopColor={theme.skyLow} />
            </linearGradient>
          </defs>

          {/* Sky & Mountain Peaks */}
          <rect width="1000" height="780" fill={`url(#sect-sky-${sectStyle})`} />
          <path
            d="M0 240 L120 110 L260 190 L420 72 L570 155 L740 85 L890 175 L1000 115 L1000 780 L0 780 Z"
            fill={theme.farPeak}
            opacity="0.38"
          />
          <path
            d="M0 310 Q180 185 330 245 Q500 135 680 235 Q840 165 1000 265 L1000 780 L0 780 Z"
            fill={theme.midPeak}
            opacity="0.28"
          />

          {/* Three Stepped Mountain Terraces */}
          <path
            d="M0 245 Q240 205 500 205 Q760 205 1000 245 L1000 780 L0 780 Z"
            fill={theme.valleySlope}
          />
          <path
            d="M40 315 Q500 278 960 315 L985 525 Q500 555 15 525 Z"
            fill={theme.terraceFill}
            opacity="0.92"
          />
          <path
            d="M15 535 Q500 560 985 535 L1000 780 L0 780 Z"
            fill={theme.valleySlope}
            opacity="0.95"
          />

          {/* Spirit River flowing from Spirit Vein Waterfall past Herb Terrace */}
          <path
            d="M175 150 C165 230 95 275 110 345 C120 390 60 445 45 565"
            fill="none"
            stroke={theme.riverColor}
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M175 150 C165 230 95 275 110 345 C120 390 60 445 45 565"
            fill="none"
            stroke="#eaf9f6"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 14"
            opacity="0.55"
          />

          {/* Paved Mountain Paths connecting every single building terrace */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Base Stone Outer Shadows */}
            <g stroke={theme.pathStroke} strokeWidth="26" opacity="0.65">
              <path d="M500 755 L500 640" />
              <path d="M200 632 L500 640 L800 632" />
              <path d="M500 640 L500 500" />
              <path d="M150 382 L380 374 L610 374 L840 382" />
              <path d="M380 374 L500 500 L610 374" />
              <path d="M200 632 L150 382" />
              <path d="M800 632 L840 382" />
              <path d="M500 374 L500 125" />
              <path d="M180 148 L500 125 L820 148" />
              <path d="M380 374 L180 148" />
              <path d="M610 374 L820 148" />
            </g>
            {/* Inner Warm Flagstone Path */}
            <g stroke={theme.pathHighlight} strokeWidth="14" strokeDasharray="16 6" opacity="0.88">
              <path d="M500 755 L500 640" />
              <path d="M200 632 L500 640 L800 632" />
              <path d="M500 640 L500 500" />
              <path d="M150 382 L380 374 L610 374 L840 382" />
              <path d="M380 374 L500 500 L610 374" />
              <path d="M200 632 L150 382" />
              <path d="M800 632 L840 382" />
              <path d="M500 374 L500 125" />
              <path d="M180 148 L500 125 L820 148" />
              <path d="M380 374 L180 148" />
              <path d="M610 374 L820 148" />
            </g>
          </g>

          {/* Pine & Bamboo Groves tucked cleanly in negative spaces */}
          {[
            [62, 170],
            [335, 130],
            [665, 130],
            [935, 175],
            [50, 625],
            [940, 615],
            [355, 725],
            [645, 725],
          ].map(([tx, ty], i) => (
            <g key={i} transform={`translate(${tx}, ${ty})`}>
              <ellipse cx="0" cy="18" rx="18" ry="6" fill={theme.foliageDark} opacity="0.22" />
              <polygon points="0,-24 -16,6 16,6" fill={theme.foliageDark} />
              <polygon points="0,-34 -12,-8 12,-8" fill={theme.foliageLight} />
              <rect x="-2.5" y="6" width="5" height="10" fill="#5b432b" />
            </g>
          ))}

          {/* Fixed Stone Foundation Plinths matching BUILDING_COORDS 1:1 */}
          {Object.entries(BUILDING_COORDS).map(([id, pos]) => {
            const cx = pos.xPct * 10;
            const cy = pos.yPct * 7.8;
            const built = (buildings[id] ?? 0) > 0;
            return (
              <g key={id} transform={`translate(${cx}, ${cy})`}>
                <ellipse
                  cx="0"
                  cy="16"
                  rx="54"
                  ry="22"
                  fill={theme.plinthFill}
                  stroke={theme.plinthRing}
                  strokeWidth={built ? "2.5" : "1.8"}
                  strokeDasharray={built ? undefined : "6 4"}
                  opacity={built ? 0.96 : 0.72}
                />
                <ellipse
                  cx="0"
                  cy="16"
                  rx="43"
                  ry="16"
                  fill="none"
                  stroke={theme.plinthRing}
                  strokeWidth="1"
                  opacity="0.35"
                />
              </g>
            );
          })}
        </svg>

        {/* Subtle Drifting Ink-Mist Ribbons (compositor-only, zero blur filter) */}
        <div
          className="anim-mist pointer-events-none absolute inset-x-0 top-[27%] h-8 opacity-75"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.mistTint}, transparent)`,
          }}
        />
        <div
          className="anim-mist pointer-events-none absolute inset-x-0 top-[60%] h-9 opacity-75"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.mistTint}, transparent)`,
          }}
        />

        {/* Strolling Recruited Companions along Courtyard Paths */}
        {strollingCompanions.map((comp, idx) => {
          const pt = STROLL_POSITIONS[idx % STROLL_POSITIONS.length];
          return (
            <div
              key={comp.id}
              style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
              className="anim-stroll pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              title={`${comp.name} strolling the sect`}
            >
              <div className="h-6 w-6 overflow-hidden rounded-full border-2 border-[#faf5ea] shadow-md ring-1 ring-[#a46a10] sm:h-7 sm:w-7">
                <DaoImg
                  src={comp.portraitUrl}
                  alt={comp.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          );
        })}

        {/* 10 Fixed-Position Architectural Building Compounds */}
        {BUILDINGS.map((b) => {
          const pos = BUILDING_COORDS[b.id];
          if (!pos) return null;
          const lvl = buildings[b.id] ?? 0;
          const affordable = Boolean(upgradeReady[b.id]);
          const constructing = constructingId === b.id;
          const built = lvl > 0;
          const usable = built || BUILDING_WORKS_UNBUILT.has(b.id);

          return (
            <button
              key={b.id}
              type="button"
              onClick={() => onOpenBuilding(b.id)}
              style={{
                left: `${pos.xPct}%`,
                top: `${pos.yPct}%`,
                touchAction: "manipulation",
              }}
              aria-label={`${b.name} (${usable ? `Level ${lvl}` : "Not built"})`}
              className="group absolute z-20 flex min-h-[48px] min-w-[54px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-xl p-1 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a46a10] active:scale-95"
            >
              <div className="relative flex items-center justify-center">
                <BuildingVectorIcon
                  buildingId={b.id}
                  roofAccent={theme.roofAccent}
                  dimmed={!usable}
                  className="h-10 w-10 drop-shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5 sm:h-13 sm:w-13 md:h-14 md:w-14"
                />

                {!usable && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#faf5ea] bg-[#5c5243] text-[#faf5ea] shadow"
                  >
                    <Lock className="h-2.5 w-2.5" />
                  </span>
                )}

                {constructing && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fffaf0] bg-[#a46a10] text-white shadow"
                  >
                    <Hammer className="h-2.5 w-2.5" />
                  </span>
                )}

                {affordable && !constructing && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fffaf0] bg-[#1b7a58] text-[9px] font-bold text-white shadow"
                  >
                    +
                  </span>
                )}
              </div>

              {/* Sumi-Ink Brush Name & Level Plaque (inspired by classical shanshui scrolls) */}
              <div
                className={`-mt-0.5 flex flex-col items-center whitespace-nowrap rounded-full px-2 py-0.5 text-center leading-tight sm:flex-row sm:gap-1.5 sm:px-2.5 ${
                  built
                    ? "dao-ink-plaque text-[#faf5ea]"
                    : "dao-ink-plaque-unbuilt text-[#e6dac3]"
                }`}
              >
                <span className="text-[9px] font-semibold tracking-wide sm:hidden">
                  {MOBILE_SHORT_LABEL[b.id] ?? BUILDING_SHORT_NAME[b.id] ?? b.name}
                </span>
                <span className="hidden text-[10.5px] font-semibold tracking-wide sm:inline">
                  {BUILDING_SHORT_NAME[b.id] ?? b.name}
                </span>
                <span className="font-mono text-[8px] font-semibold text-[#f1cb72] sm:text-[9.5px]">
                  {usable ? `Lv.${lvl}` : "New"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
