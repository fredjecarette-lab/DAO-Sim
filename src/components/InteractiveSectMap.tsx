import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { BUILDINGS } from "../data/gameData";
import { BUILDING_SHORT_NAME, BUILDING_WORKS_UNBUILT } from "../data/sectBuildings";
import { Companion, SectStyleId } from "../types/game";
import { DaoImg } from "./DaoImg";
import { InkIcon, cx } from "./ui";

interface InteractiveSectMapProps {
  sectStyle: SectStyleId;
  buildings: Record<string, number>;
  companions: Companion[];
  arrivedVisitorsCount: number;
  /** Buildings whose next upgrade is affordable (jade 升 seal on the plaque). */
  upgradeReady: Record<string, boolean>;
  /** Building currently under construction (gold 工 seal on the plaque). */
  constructingId: string | null;
  /** Tapping a building opens its own screen. */
  onOpenBuilding: (buildingId: string) => void;
  /** Opens the Sect style picker (small button on the map). */
  onOpenStyle?: () => void;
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
  spirit_kitchen: { xPct: 35, yPct: 66 },
};

const MOBILE_SHORT_LABEL: Record<string, string> = {
  herb_terrace: "Herb Terrace",
  spirit_vein: "Spirit Vein",
  artifact_forge: "Forge",
  shadow_hall: "Shadow Hall",
  martial_arena: "Training",
  talisman_pavilion: "Talismans",
  jade_pavilion: "Pavilion",
  alchemy_hall: "Alchemy",
  scripture_tower: "Archive",
  grand_gate: "Gate",
  spirit_kitchen: "Kitchen",
};

const STROLL_POSITIONS = [
  { xPct: 50, yPct: 65 },
  { xPct: 42, yPct: 31 },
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
          <path d="M12 43 Q32 37 52 43 L48 39 L16 39 Z" fill={roofAccent} stroke="#1b1c21" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15 30 Q32 24 49 30 L44 25 L20 25 Z" fill={roofAccent} stroke="#1b1c21" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M19 21 Q32 10 45 21 Z" fill="#a46a10" stroke="#1b1c21" strokeWidth="1.6" strokeLinejoin="round" />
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
          <path d="M10 31 Q32 16 54 31 L48 25 L16 25 Z" fill={roofAccent} stroke="#1b1c21" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M22 21 L32 11 L42 21 Z" fill="#d3962e" stroke="#1b1c21" strokeWidth="1.5" strokeLinejoin="round" />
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

    case "spirit_kitchen":
      return (
        <svg viewBox="0 0 64 64" className={className} style={{ opacity: op }} aria-hidden="true">
          {/* Kitchen hut with a smoking chimney beside a koi pond */}
          <ellipse cx="44" cy="52" rx="16" ry="5" fill="#6fa7b5" stroke="#2f5560" strokeWidth="1.4" />
          <path d="M40 51 q3 -3 6 0" stroke="#e07a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="10" y="30" width="28" height="20" fill="#e9dcc2" stroke="#3b2f24" strokeWidth="1.6" />
          <path d="M5 31 Q24 18 43 31 L37 25 L11 25 Z" fill={roofAccent} stroke="#1b1c21" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="30" y="13" width="5" height="11" fill="#7c4a22" stroke="#1b1c21" strokeWidth="1.2" />
          <path d="M33 11 q-3 -3 0 -6 q3 -3 0 -6" stroke="#b9ad9a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <rect x="20" y="38" width="8" height="12" rx="1" fill="#7c4a22" />
          <circle cx="15" cy="37" r="2.4" fill="#f6c95b" />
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
          <path d="M8 25 Q32 14 56 25 L50 19 L14 19 Z" fill={roofAccent} stroke="#1b1c21" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M18 19 Q32 10 46 19 Z" fill="#c48622" stroke="#1b1c21" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M22 52 L25 44 L39 44 L42 52 Z" fill="#cbc7be" stroke="#55555c" strokeWidth="1.3" />
        </svg>
      );
  }
};


/** Style choices for the Sect style picker (name + three swatch colours). */
export const SECT_STYLE_OPTIONS: { id: SectStyleId; name: string; swatch: [string, string, string] }[] = (
  Object.keys(STYLE_PRESETS) as SectStyleId[]
).map((id) => ({
  id,
  name: STYLE_PRESETS[id].name,
  swatch: [STYLE_PRESETS[id].skyTop, STYLE_PRESETS[id].midPeak, STYLE_PRESETS[id].roofAccent],
}));

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.6;
const ZOOM_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

type View = { s: number; x: number; y: number };
type Pt = { x: number; y: number };

/**
 * Pan & zoom for the painted map: pinch (touch), ctrl/trackpad wheel, double-tap and
 * the +/− buttons zoom; one finger drags once zoomed in. At 1× the page scrolls normally.
 * A drag never counts as a tap on a building.
 */
function usePanZoom() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const [gesturing, setGesturing] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointers = useRef(new Map<number, Pt>());
  const gesture = useRef<{
    mode: "none" | "pan" | "pinch";
    start: Pt;
    base: View;
    dist: number;
    moved: boolean;
  }>({ mode: "none", start: { x: 0, y: 0 }, base: view, dist: 1, moved: false });
  const suppressClick = useRef(false);

  const clampView = useCallback((v: View): View => {
    const el = ref.current;
    const w = el?.clientWidth ?? 0;
    const h = el?.clientHeight ?? 0;
    const s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.s));
    return {
      s,
      x: Math.min(0, Math.max(w - w * s, v.x)),
      y: Math.min(0, Math.max(h - h * s, v.y)),
    };
  }, []);

  /** Zoom to `s` keeping the map point under (cx, cy) in place. */
  const zoomAt = useCallback(
    (s: number, c: Pt, base: View = viewRef.current): View => {
      const target = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s));
      const k = target / base.s;
      return clampView({ s: target, x: c.x - (c.x - base.x) * k, y: c.y - (c.y - base.y) * k });
    },
    [clampView]
  );

  const local = (e: { clientX: number; clientY: number }): Pt => {
    const r = ref.current?.getBoundingClientRect();
    return { x: e.clientX - (r?.left ?? 0), y: e.clientY - (r?.top ?? 0) };
  };
  const center = (): Pt => ({ x: (ref.current?.clientWidth ?? 0) / 2, y: (ref.current?.clientHeight ?? 0) / 2 });

  const beginPinch = () => {
    const [a, b] = [...pointers.current.values()];
    gesture.current = {
      mode: "pinch",
      start: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      base: viewRef.current,
      dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
      moved: true,
    };
    setGesturing(true);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.current.set(e.pointerId, local(e));
    if (pointers.current.size === 1) {
      gesture.current = { mode: "pan", start: local(e), base: viewRef.current, dist: 1, moved: false };
    } else if (pointers.current.size === 2) {
      beginPinch();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    const p = local(e);
    pointers.current.set(e.pointerId, p);
    const g = gesture.current;
    if (g.mode === "pinch" && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, g.base.s * (Math.hypot(a.x - b.x, a.y - b.y) / g.dist)));
      // Keep the map point that was under the first midpoint under the current one.
      const mx = (g.start.x - g.base.x) / g.base.s;
      const my = (g.start.y - g.base.y) / g.base.s;
      setView(clampView({ s, x: mid.x - mx * s, y: mid.y - my * s }));
      return;
    }
    if (g.mode === "pan") {
      const dx = p.x - g.start.x;
      const dy = p.y - g.start.y;
      if (!g.moved) {
        // At 1× there is nothing to pan: let the page scroll instead.
        if (g.base.s <= 1.001 || Math.hypot(dx, dy) < 6) return;
        g.moved = true;
        setGesturing(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      }
      setView(clampView({ s: g.base.s, x: g.base.x + dx, y: g.base.y + dy }));
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(e.pointerId)) return;
    const g = gesture.current;
    if (g.moved) {
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 60);
    }
    if (pointers.current.size === 1) {
      const [rest] = [...pointers.current.values()];
      gesture.current = { mode: "pan", start: rest, base: viewRef.current, dist: 1, moved: true };
    } else if (pointers.current.size === 0) {
      gesture.current = { ...g, mode: "none" };
      setGesturing(false);
    }
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClick.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const onDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const v = viewRef.current;
    setView(v.s > 1.5 ? clampView({ s: 1, x: 0, y: 0 }) : zoomAt(2, local(e)));
  };

  // Trackpad pinch / ctrl+wheel (needs a non-passive listener to stop page zoom).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const v = viewRef.current;
      setView(zoomAt(v.s * Math.exp(-e.deltaY * 0.01), { x: e.clientX - r.left, y: e.clientY - r.top }, v));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Keep the view inside the frame when the phone rotates.
  useEffect(() => {
    const onResize = () => setView((v) => clampView(v));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clampView]);

  return {
    ref,
    view,
    gesturing,
    zoomIn: () => setView(zoomAt(viewRef.current.s * 1.45, center())),
    zoomOut: () => setView(zoomAt(viewRef.current.s / 1.45, center())),
    reset: () => setView({ s: 1, x: 0, y: 0 }),
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onClickCapture,
      onDoubleClick,
    },
  };
}

/** Round lacquer button used for the map's zoom / style controls. */
const MapControl: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, children, ...rest }) => (
  <button
    type="button"
    className={cx(
      "pressable grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-2 disabled:opacity-35 [&>*]:pointer-events-none",
      className
    )}
    {...rest}
  >
    <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/25 bg-paper-4/70">{children}</span>
  </button>
);

/** Small jade / gold seal pinned to a plaque corner. */
const PlaqueSeal: React.FC<{ glyph: string; tone: "jade" | "gold"; pulse?: boolean; label: string }> = ({
  glyph,
  tone,
  pulse,
  label,
}) => (
  <motion.span
    aria-label={label}
    role="img"
    className={cx(
      "font-seal grid h-[18px] w-[18px] place-items-center rounded-[3px] text-[12px] leading-none text-[#fff6e0] shadow-[0_0_0_1px_rgba(255,246,224,0.7),0_2px_4px_rgba(10,10,16,0.4)]",
      tone === "jade" ? "bg-jade" : "bg-gold"
    )}
    animate={pulse ? { scale: [1, 1.14, 1] } : undefined}
    transition={pulse ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : undefined}
  >
    {glyph}
  </motion.span>
);

export const InteractiveSectMap: React.FC<InteractiveSectMapProps> = ({
  sectStyle,
  buildings,
  companions,
  arrivedVisitorsCount,
  upgradeReady,
  constructingId,
  onOpenBuilding,
  onOpenStyle,
}) => {
  const theme = STYLE_PRESETS[sectStyle] ?? STYLE_PRESETS.inkwash;
  const { ref, view, gesturing, zoomIn, zoomOut, reset, handlers } = usePanZoom();
  const zoomed = view.s > 1.01;
  const transition = gesturing ? "none" : `transform 320ms ${ZOOM_EASE}`;
  // Plaques grow more slowly than the map so they stay neat when zoomed.
  const plaqueScale = 1 / Math.sqrt(view.s);

  const strollingCompanions = companions.filter((c) => c.recruited && !c.staysInDomain).slice(0, 6);

  return (
    <div>
    <div
      ref={ref}
      {...handlers}
      data-sect-map=""
      className="relative aspect-[1000/780] w-full select-none overflow-hidden"
      style={{ background: theme.skyTop, touchAction: zoomed ? "none" : "pan-y" }}
    >
      <div
        className="absolute inset-0 origin-top-left"
        style={{
          transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})`,
          transition,
          willChange: "transform",
        }}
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

          {/* Sky & mountain peaks */}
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

          {/* Three stepped terraces */}
          <path d="M0 245 Q240 205 500 205 Q760 205 1000 245 L1000 780 L0 780 Z" fill={theme.valleySlope} />
          <path d="M40 315 Q500 278 960 315 L985 525 Q500 555 15 525 Z" fill={theme.terraceFill} opacity="0.92" />
          <path d="M15 535 Q500 560 985 535 L1000 780 L0 780 Z" fill={theme.valleySlope} opacity="0.95" />

          {/* Spirit river from the vein past the garden */}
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

          {/* Paved paths between every terrace */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[
              { stroke: theme.pathStroke, width: 26, opacity: 0.65, dash: undefined },
              { stroke: theme.pathHighlight, width: 14, opacity: 0.88, dash: "16 6" },
            ].map((layer, li) => (
              <g key={li} stroke={layer.stroke} strokeWidth={layer.width} strokeDasharray={layer.dash} opacity={layer.opacity}>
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
            ))}
          </g>

          {/* Pine groves in the open spaces */}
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

          {/* Stone foundation plinths under each hall */}
          {Object.entries(BUILDING_COORDS).map(([id, pos]) => {
            const built = (buildings[id] ?? 0) > 0;
            return (
              <g key={id} transform={`translate(${pos.xPct * 10}, ${pos.yPct * 7.8})`}>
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
                <ellipse cx="0" cy="16" rx="43" ry="16" fill="none" stroke={theme.plinthRing} strokeWidth="1" opacity="0.35" />
              </g>
            );
          })}
        </svg>

        {/* Drifting ink-mist ribbons */}
        <div
          className="anim-mist pointer-events-none absolute inset-x-0 top-[27%] h-8 opacity-75"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.mistTint}, transparent)` }}
        />
        <div
          className="anim-mist pointer-events-none absolute inset-x-0 top-[60%] h-9 opacity-75"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.mistTint}, transparent)` }}
        />

        {/* Recruited companions strolling the courtyards */}
        {strollingCompanions.map((comp, idx) => {
          const pt = STROLL_POSITIONS[idx % STROLL_POSITIONS.length];
          return (
            <div
              key={comp.id}
              style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
              className="anim-stroll pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="h-6 w-6 overflow-hidden rounded-full border-2 border-paper-4 shadow-md ring-1 ring-gold sm:h-7 sm:w-7">
                <DaoImg src={comp.portraitUrl} alt={comp.name} className="h-full w-full object-cover object-top" />
              </div>
            </div>
          );
        })}

        {/* The ten halls: painted icon + lacquer name plaque */}
        {BUILDINGS.map((b) => {
          const pos = BUILDING_COORDS[b.id];
          if (!pos) return null;
          const lvl = buildings[b.id] ?? 0;
          const constructing = constructingId === b.id;
          const affordable = Boolean(upgradeReady[b.id]) && !constructing;
          const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id);
          const name = MOBILE_SHORT_LABEL[b.id] ?? BUILDING_SHORT_NAME[b.id] ?? b.name;
          const visitors = b.id === "grand_gate" ? arrivedVisitorsCount : 0;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => onOpenBuilding(b.id)}
              style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%`, touchAction: zoomed ? "none" : "manipulation" }}
              aria-label={`${b.name}, ${usable ? `level ${lvl}` : "in ruins"}${
                constructing ? ", restoring" : affordable ? ", upgrade available" : ""
              }`}
              className="group absolute z-20 flex min-h-[48px] min-w-[56px] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span className="relative block">
                <BuildingVectorIcon
                  buildingId={b.id}
                  roofAccent={theme.roofAccent}
                  dimmed={!usable}
                  className={cx(
                    "h-10 w-10 drop-shadow-[0_3px_3px_rgba(15,15,22,0.3)] transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95 sm:h-13 sm:w-13",
                    !usable && "grayscale-[0.6]"
                  )}
                />
                <span className="absolute -right-2.5 -top-1" style={{ transform: `scale(${plaqueScale})`, transition }}>
                  {constructing ? (
                    <PlaqueSeal glyph="工" tone="gold" label="Restoring" />
                  ) : affordable ? (
                    <PlaqueSeal glyph="升" tone="jade" pulse label="Upgrade available" />
                  ) : null}
                </span>
                {visitors > 0 && (
                  <span
                    className="absolute -left-2.5 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-vermilion px-1 text-[10px] font-bold tabular-nums text-white shadow-[0_0_0_1px_rgba(255,246,224,0.8)]"
                    style={{ transform: `scale(${plaqueScale})`, transition }}
                  >
                    {visitors > 99 ? "99+" : visitors}
                  </span>
                )}
              </span>
              <span
                className="-mt-1 block"
                style={{ transform: `scale(${plaqueScale})`, transformOrigin: "top center", transition }}
              >
                <span
                  className={cx(
                    "relative flex flex-col items-center whitespace-nowrap rounded-[5px] px-2 pb-[3px] pt-[3px] leading-none transition-transform duration-150 group-active:scale-95",
                    usable ? "text-[#f3f0e8]" : "text-[#dedad1]"
                  )}
                  style={{
                    background: usable
                      ? "linear-gradient(180deg, #2c2d34 0%, #1c1d22 100%)"
                      : "linear-gradient(180deg, #6e655b 0%, #4c443d 100%)",
                    boxShadow: usable
                      ? "0 0 0 1px #d9b465, inset 0 0 0 2px #1c1d22, inset 0 0 0 3px rgba(217,180,101,0.38), 0 3px 6px -2px rgba(10,10,16,0.55)"
                      : "0 0 0 1px #b3a690, inset 0 0 0 2px #4c443d, inset 0 0 0 3px rgba(227,216,198,0.22), 0 3px 6px -2px rgba(10,10,16,0.45)",
                  }}
                >
                  <span className="font-heading text-[10.5px] font-bold tracking-[0.02em] sm:text-[12px]">{name}</span>
                  <span
                    className={cx(
                      "mt-[2px] flex items-center gap-0.5 text-[9px] font-bold tabular-nums sm:text-[10px]",
                      usable ? "text-gold-2" : "text-[#cfc3ae]"
                    )}
                  >
                    {usable ? (
                      `Lv.${lvl}`
                    ) : (
                      <>
                        <InkIcon name="lock" size={9} />
                        Ruins
                      </>
                    )}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

    </div>

      {/* Toolbar under the painting: style, hint, zoom */}
      <div className="flex items-center gap-1.5 px-2 py-0.5">
        {onOpenStyle && (
          <button
            type="button"
            onClick={onOpenStyle}
            aria-label="Sect style"
            className="pressable flex min-h-[44px] shrink-0 items-center px-1"
          >
            <span className="flex h-8 items-center gap-1.5 rounded-full border border-ink/25 bg-paper-4/70 px-2.5 text-[12px] font-semibold text-ink-2">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/25"
                style={{ background: `linear-gradient(135deg, ${theme.skyTop} 0 45%, ${theme.roofAccent} 45% 100%)` }}
              />
              Style
            </span>
          </button>
        )}
        <span className="min-w-0 flex-1 truncate text-center text-[11px] text-ink-3">
          {zoomed ? "Drag to look around" : "Pinch or + to zoom"}
        </span>
        {zoomed && (
          <MapControl aria-label="Fit map" onClick={reset}>
            <InkIcon name="replay" size={16} />
          </MapControl>
        )}
        <MapControl aria-label="Zoom out" onClick={zoomOut} disabled={!zoomed}>
          <span aria-hidden="true" className="block h-[2px] w-3 rounded-full bg-current" />
        </MapControl>
        <MapControl aria-label="Zoom in" onClick={zoomIn} disabled={view.s >= MAX_ZOOM - 0.01}>
          <InkIcon name="plus" size={16} />
        </MapControl>
      </div>
    </div>
  );
};
