// The crafting scene (a running job at the Spirit Kitchen, the Alchemy Cauldron, the Artifact Forge or the
// Talisman Desk): you at work in front of the hall, like the gathering scene, at a hand-drawn station.
//   Kitchen: a clay stove with live flames and a wok you toss; the ingredients leap and fall back, steam rises.
//   Alchemy: a bronze cauldron on its fire; your palm streams qi into it, it glows and its lid rattles.
//   Forge:   a glowing ingot on the anvil; your hammer rings on it in sparks, the furnace breathes behind.
//   Desk:    a talisman on the desk; your brush lays the vermilion script stroke by stroke.
// Each unit the job delivers (job count / duration) comes out as its own illustration: the dish leaps from
// the wok, the pill rises out of the cauldron in a column of light, the piece lifts from the anvil in a hiss
// of steam, the finished talisman flares; it lands, glints, and flies to the reward box.
// Everything runs on the Web Animations API and CSS loops against refs (transform and opacity only).

import React, { useEffect, useRef } from "react";
import type { GameState } from "../../types/game";
import { JobStation, TimedJob, jobUnitsDue, stationBuildingLevel } from "../../data/timedActions";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { STATION_BUILDING } from "../../data/timedActions";
import { FORGE_RECIPES } from "../../data/craftingData";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import { Seal, cx } from "../ui";
import { boxIn, dropItems, play, puffs, ring, sparks, spawn, removeOnEnd, swingTrail } from "./sceneFx";
import { TemperBack, TemperFront, temperBeat, temperDone, temperTheme, type TemperRefs } from "./temperScene";
import "../world/huntStage.css";
import "./gatherStage.css";
import "./craftStage.css";

export const SCENE_STATIONS: JobStation[] = ["cooking", "alchemy", "forge", "scribe", "tempering"];

/** The hall's painting is only the far atmosphere: framed on a quiet part of it (the alchemy hall's own
 *  cauldron stays out of shot), softened and washed out so the station in front leads. */
const BACKDROP_FRAME: Partial<Record<JobStation, React.CSSProperties>> = {
  cooking: { backgroundSize: "150%", backgroundPosition: "8% 30%" },
  alchemy: { backgroundSize: "175%", backgroundPosition: "0% 35%" },
  forge: { backgroundSize: "150%", backgroundPosition: "0% 30%" },
  scribe: { backgroundSize: "150%", backgroundPosition: "15% 40%" },
  tempering: { backgroundSize: "150%", backgroundPosition: "50% 40%" },
};

/** One beat of work (a toss, a palm push, a hammer blow, a brush stroke). */
const BEAT_MS: Partial<Record<JobStation, number>> = { cooking: 1500, alchemy: 1800, forge: 1100, scribe: 1300, tempering: 1700 };

const svgUrl = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
/** Until dishes and tools are painted: a steaming bowl, a forged tool head. */
const BOWL = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M22 14 q-4 -6 2 -10 M32 12 q-4 -6 2 -10 M42 14 q-4 -6 2 -10' fill='none' stroke='#ffffff' stroke-width='2' stroke-linecap='round' opacity='.8'/><ellipse cx='32' cy='30' rx='24' ry='7' fill='#c9813a'/><ellipse cx='26' cy='28' rx='6' ry='3' fill='#6fa860'/><ellipse cx='38' cy='29' rx='5' ry='2.6' fill='#e05a3a'/><path d='M8 30 Q10 52 32 54 Q54 52 56 30 Z' fill='#f2ead8' stroke='#1c1915' stroke-width='2'/><path d='M14 40 Q32 46 50 40' fill='none' stroke='#2f6fb8' stroke-width='2.4'/><ellipse cx='32' cy='56' rx='10' ry='2.4' fill='#1c1915' opacity='.5'/></svg>`
);
const TOOL_HEAD = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 58 L32 18' stroke='#4a3220' stroke-width='5' stroke-linecap='round'/><path d='M8 22 C 18 8, 46 8, 56 22 C 46 15, 18 15, 8 22 Z' fill='#aeb4c0' stroke='#1c1915' stroke-width='1.6'/><path d='M14 17 C 24 11, 40 11, 50 17' fill='none' stroke='#fff' stroke-width='1' opacity='.7'/></svg>`
);

/** The picture of what a job makes. */
function jobItemArt(job: TimedJob): string | undefined {
  switch (job.station) {
    case "alchemy":
      return resolveItemArt("pill", job.targetId).src;
    case "scribe":
      return resolveItemArt("scroll", job.targetId).src;
    case "cooking":
      return resolveItemArt("dish", job.targetId).src ?? BOWL;
    case "forge": {
      if (job.targetId.startsWith("tool_")) return resolveItemArt("tool", job.targetId).src ?? TOOL_HEAD;
      const r = FORGE_RECIPES.find((x) => x.id === job.targetId);
      return r ? resolveItemArt("gear", r.slot, r.id).src : TOOL_HEAD;
    }
    default:
      return undefined;
  }
}

function useReducedMotion(): boolean {
  const ref = useRef(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return ref.current;
}

const INK = "#1c1915";

// ------------------------------------------------------------------------------------------ the stations

/** A clay stove with a firebox and the wok on top (the wok is its own ref so it can be tossed). */
const Stove: React.FC<{ wokRef: (el: SVGGElement | null) => void; flameRef: (el: SVGGElement | null) => void }> = ({ wokRef, flameRef }) => (
  <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="cs-clay" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a8724c" />
        <stop offset="1" stopColor="#5a3826" />
      </linearGradient>
      <radialGradient id="cs-fire" cx="0.5" cy="0.8" r="0.7">
        <stop offset="0" stopColor="#fff2b0" />
        <stop offset="0.4" stopColor="#ff9a3a" />
        <stop offset="1" stopColor="#c0321a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="60" cy="98" rx="52" ry="4" fill="#000" opacity="0.26" />
    {/* The stove: a clay block on a stone footing, a stone slab on top, soot around the firebox mouth */}
    <path d="M14 98 L16 90 L104 90 L106 98 Z" fill="#6a6470" stroke={INK} strokeWidth="1.2" />
    <path d="M18 90 L21 58 Q22 52 28 52 L92 52 Q98 52 99 58 L102 90 Z" fill="url(#cs-clay)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 58 Q24 54 30 54 L40 54 L36 90 L20 90 Z" fill="#fff" opacity="0.09" />
    <path d="M78 54 L92 54 Q97 54 97 60 L100 90 L84 90 Z" fill="#000" opacity="0.16" />
    {[
      "M22 64 L44 64 M50 64 L76 64 M82 64 L99 64",
      "M21 76 L36 76 M42 76 L58 76 M64 76 L84 76 M90 76 L100 76",
      "M33 52 L31 64 M47 64 L45 76 M70 52 L69 64 M79 64 L80 76 M60 76 L61 90 M88 76 L89 90",
    ].map((d, i) => (
      <path key={i} d={d} stroke={INK} strokeWidth="0.8" opacity="0.32" strokeLinecap="round" />
    ))}
    <path d="M34 90 L34 78 Q60 58 86 78 L86 90 Z" fill="#000" opacity="0.28" />
    <path d="M40 90 L40 80 Q60 66 80 80 L80 90 Z" fill="#1a0e0a" stroke={INK} strokeWidth="1.2" />
    {/* Logs in the firebox */}
    <path d="M44 89 L58 85 M62 86 L76 89" stroke="#3a2418" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M18 52 L102 52 L100 47 L20 47 Z" fill="#7d7884" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M22 48 L98 48" stroke="#fff" strokeWidth="0.8" opacity="0.35" />
    <g ref={flameRef} style={{ transformOrigin: "60px 98px", transformBox: "view-box" }}>
      <ellipse cx="60" cy="90" rx="16" ry="12" fill="url(#cs-fire)" className="cs-flicker" />
      <path className="cs-flame" d="M52 98 C 50 90, 56 86, 55 80 C 60 86, 62 88, 60 98 Z" fill="#ffb347" />
      <path className="cs-flame cs-flame-b" d="M60 98 C 58 88, 66 84, 64 76 C 70 84, 72 90, 68 98 Z" fill="#ff7a2e" />
      <path className="cs-flame cs-flame-c" d="M56 98 C 56 92, 60 90, 60 86 C 63 90, 64 94, 63 98 Z" fill="#fff0a8" />
    </g>
    {/* The wok */}
    <g ref={wokRef} style={{ transformOrigin: "60px 48px", transformBox: "view-box" }}>
      <path d="M28 40 Q60 64 92 40 Z" fill="#2a2a30" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M34 42 Q60 56 86 42" fill="none" stroke="#6a6a74" strokeWidth="1" opacity="0.7" />
      <path d="M36 46 Q46 52 56 52" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" />
      <path d="M92 40 L112 34" stroke="#4a3220" strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="50" cy="42" rx="6" ry="2.2" fill="#6fa860" />
      <ellipse cx="64" cy="43" rx="5" ry="2" fill="#e05a3a" />
      <ellipse cx="74" cy="42" rx="4.5" ry="1.8" fill="#e8b444" />
    </g>
  </svg>
);

/** A bronze ding cauldron on three legs over its fire; the lid is its own ref. */
const Cauldron: React.FC<{ lidRef: (el: SVGGElement | null) => void; glowRef: (el: SVGEllipseElement | null) => void }> = ({ lidRef, glowRef }) => (
  <svg viewBox="0 0 120 110" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="cs-bronze" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3e3a22" />
        <stop offset="0.38" stopColor="#9a8a4a" />
        <stop offset="0.6" stopColor="#6a5e30" />
        <stop offset="1" stopColor="#2e2a18" />
      </linearGradient>
      <radialGradient id="cs-brew" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#f6ffd8" />
        <stop offset="0.5" stopColor="#7ae0a8" />
        <stop offset="1" stopColor="#2f9d7c" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="cs-fire2" cx="0.5" cy="0.8" r="0.7">
        <stop offset="0" stopColor="#fff2b0" />
        <stop offset="0.45" stopColor="#ff9a3a" />
        <stop offset="1" stopColor="#c0321a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="60" cy="108" rx="48" ry="4" fill="#000" opacity="0.26" />
    {/* Fire under the belly */}
    <ellipse cx="60" cy="100" rx="22" ry="10" fill="url(#cs-fire2)" className="cs-flicker" />
    <path className="cs-flame" d="M50 108 C 48 100, 54 96, 53 90 C 58 96, 60 100, 58 108 Z" fill="#ffb347" />
    <path className="cs-flame cs-flame-b" d="M60 108 C 58 98, 66 94, 64 86 C 70 94, 72 100, 68 108 Z" fill="#ff7a2e" />
    <path className="cs-flame cs-flame-c" d="M66 108 C 66 102, 70 100, 70 96 C 73 100, 74 104, 73 108 Z" fill="#fff0a8" />
    {/* Legs */}
    <path d="M36 84 L30 106 M84 84 L90 106 M60 90 L60 106" stroke="#3e3a22" strokeWidth="5" strokeLinecap="round" />
    {/* Belly with a band of cloud pattern */}
    <path d="M24 46 Q22 92 60 94 Q98 92 96 46 Z" fill="url(#cs-bronze)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M28 60 Q60 66 92 60" fill="none" stroke="#c9b36a" strokeWidth="1.2" opacity="0.6" />
    <path d="M36 70 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#2a2614" strokeWidth="1.2" opacity="0.55" />
    {/* Handles and rim */}
    <path d="M28 46 L24 30 L34 30 L36 44 M92 46 L96 30 L86 30 L84 44" fill="none" stroke="#5e542a" strokeWidth="3.4" strokeLinejoin="round" />
    <ellipse cx="60" cy="46" rx="36" ry="7" fill="#2a2614" stroke={INK} strokeWidth="1.4" />
    <ellipse ref={glowRef} cx="60" cy="45" rx="30" ry="5" fill="url(#cs-brew)" className="cs-brew" />
    {/* The lid (lifts and rattles) */}
    <g ref={lidRef} style={{ transformOrigin: "60px 44px", transformBox: "view-box" }}>
      <path d="M30 44 Q60 30 90 44 Z" fill="url(#cs-bronze)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="60" cy="33" r="4" fill="#9a8a4a" stroke={INK} strokeWidth="1" />
    </g>
  </svg>
);

/** The anvil on its stump, the ingot glowing on it; a furnace mouth glows behind. */
const Anvil: React.FC<{ ingotRef: (el: SVGGElement | null) => void }> = ({ ingotRef }) => (
  <svg viewBox="0 0 130 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="cs-iron" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6a6e78" />
        <stop offset="1" stopColor="#24262c" />
      </linearGradient>
      <radialGradient id="cs-hot" cx="0.5" cy="0.5" r="0.6">
        <stop offset="0" stopColor="#fffbe0" />
        <stop offset="0.45" stopColor="#ffb04a" />
        <stop offset="1" stopColor="#d0401a" />
      </radialGradient>
      <radialGradient id="cs-mouth" cx="0.5" cy="0.6" r="0.6">
        <stop offset="0" stopColor="#ffd27a" />
        <stop offset="0.6" stopColor="#e0541e" />
        <stop offset="1" stopColor="#2a0e08" />
      </radialGradient>
    </defs>
    {/* The furnace behind (right) */}
    <path d="M96 100 L98 30 Q110 18 122 30 L124 100 Z" fill="#4a3a30" stroke={INK} strokeWidth="1.3" />
    <path d="M100 46 L122 46 M99 66 L123 66 M99 84 L123 84" stroke={INK} strokeWidth="0.7" opacity="0.4" />
    <path d="M102 100 L102 72 Q110 62 118 72 L118 100 Z" fill="url(#cs-mouth)" className="cs-breathe" />
    <ellipse cx="60" cy="98" rx="46" ry="4" fill="#000" opacity="0.26" />
    {/* Stump and anvil */}
    <path d="M40 98 L42 68 L78 68 L80 98 Z" fill="#5a4230" stroke={INK} strokeWidth="1.3" />
    <ellipse cx="60" cy="68" rx="18" ry="3.4" fill="#b89a6c" stroke={INK} strokeWidth="0.9" />
    <path d="M22 50 L36 50 L42 46 L92 46 L92 56 L74 58 L72 66 L48 66 L46 58 Q30 58 22 50 Z" fill="url(#cs-iron)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M42 47 L90 47" stroke="#c9ced8" strokeWidth="1" opacity="0.7" />
    {/* The glowing ingot */}
    <g ref={ingotRef}>
      <ellipse cx="62" cy="42" rx="20" ry="7" fill="#ff9a3a" opacity="0.35" className="cs-breathe" />
      <path d="M48 46 L52 38 L76 38 L80 46 Z" fill="url(#cs-hot)" stroke="#7a2a10" strokeWidth="0.8" />
    </g>
  </svg>
);

/** A low desk with the talisman paper; the script is drawn in, stroke by stroke (refs). */
const Desk: React.FC<{ strokeRefs: React.MutableRefObject<(SVGPathElement | null)[]>; paperRef: (el: SVGGElement | null) => void }> = ({ strokeRefs, paperRef }) => {
  const script = [
    "M51 22 L65 22",
    "M58 19 L58 30",
    "M52 30 L64 30",
    "M53 35 Q58 32 63 35 Q61 40 55 42",
    "M51 46 L65 46",
    "M58 42 L58 60",
    "M53 51 Q58 48 63 51",
    "M52 57 L55 61 M64 57 L61 61",
  ];
  return (
    <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="cs-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#8a6414" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="52" ry="4" fill="#000" opacity="0.26" />
      {/* Desk */}
      <path d="M10 76 L110 76 L106 82 L14 82 Z" fill="#5a3826" stroke={INK} strokeWidth="1.3" />
      <path d="M20 82 L18 98 M100 82 L102 98" stroke="#3a2418" strokeWidth="4" strokeLinecap="round" />
      {/* Inkstone and a seal */}
      <ellipse cx="22" cy="73" rx="8" ry="3" fill="#1c1915" />
      <ellipse cx="21" cy="72" rx="4" ry="1.4" fill="#3a3540" />
      <rect x="92" y="66" width="8" height="9" rx="1.4" fill="#b02a1e" stroke={INK} strokeWidth="0.8" />
      {/* The talisman */}
      <g ref={paperRef} style={{ transformOrigin: "58px 74px", transformBox: "view-box" }}>
        <g transform="skewX(-8) translate(10 0)">
          <path d="M42 12 L74 12 L74 74 L42 74 Z" fill="#f2d478" stroke="#8a6414" strokeWidth="0.9" />
          <path d="M42 12 L74 12 L74 74 L42 74 Z" fill="url(#cs-paper)" />
          <rect x="45" y="15" width="26" height="56" fill="none" stroke="#b8241a" strokeWidth="0.9" opacity="0.7" />
          <rect x="47" y="17" width="22" height="52" fill="none" stroke="#b8241a" strokeWidth="0.5" opacity="0.6" />
          <circle cx="58" cy="66" r="3.2" fill="none" stroke="#b8241a" strokeWidth="0.8" opacity="0.7" />
        </g>
        <g transform="skewX(-8) translate(10 0)">
          {script.map((d, i) => (
            <path
              key={i}
              ref={(el) => void (strokeRefs.current[i] = el)}
              d={d}
              pathLength={1}
              fill="none"
              stroke="#b8241a"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            />
          ))}
        </g>
      </g>
    </svg>
  );
};

/** Tools in your hands (until the painted poses hold them). */
const HAMMER = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <path d="M30 57 L30 16" stroke="#4a3220" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M29 56 L29 17" stroke="#9a744a" strokeWidth="1.3" strokeLinecap="round" opacity=".9" />
    <rect x="16" y="6" width="28" height="13" rx="2" fill="#5a5e68" stroke="#141218" strokeWidth="1.2" />
    <path d="M18 9 L42 9" stroke="#c9ced8" strokeWidth="1" opacity=".7" />
  </svg>
);
const BRUSH = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <path d="M30 58 L30 14" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
    <path d="M30 14 C 26 8, 28 2, 30 0 C 32 2, 34 8, 30 14 Z" fill="#1c1915" />
    <path d="M28 56 L32 56" stroke="#b02a1e" strokeWidth="3" />
  </svg>
);

// ---------------------------------------------------------------------------------- the scene

export interface CraftStageProps {
  game: GameState;
  job: TimedJob;
  heroPortrait?: string;
  className?: string;
}

export const CraftStage: React.FC<CraftStageProps> = ({ game, job, heroPortrait, className }) => {
  const station = job.station;
  const reduced = useReducedMotion();
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const tool = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const wok = useRef<SVGGElement | null>(null);
  const flame = useRef<SVGGElement | null>(null);
  const lid = useRef<SVGGElement | null>(null);
  const brew = useRef<SVGEllipseElement | null>(null);
  const ingot = useRef<SVGGElement | null>(null);
  const paper = useRef<SVGGElement | null>(null);
  const strokes = useRef<(SVGPathElement | null)[]>([]);
  const temper = useRef<TemperRefs>({ prop: null, aura: null });
  const theme = temperTheme(job.targetId);

  const level = stationBuildingLevel(game, station);
  const building = STATION_BUILDING[station];
  const backdrop = building ? getBuildingStageArt(building, level).imageUrl : undefined;
  const art = jobItemArt(job);

  // The latest job (its end moves when you Focus it), read by the loop.
  const live = useRef(job);
  live.current = job;

  /** One beat of work. */
  const beat = (k: number) => {
    const w = world.current;
    if (!w) return;
    const sp = boxIn(spot.current, w);
    if (station === "cooking") {
      if (!reduced) {
        play(hero.current, [{ transform: "none" }, { transform: "translate3d(4px, -2px, 0) rotate(2deg)", offset: 0.3 }, { transform: "none" }], { duration: 600, easing: "ease-out" });
        play(wok.current, [
          { transform: "none", easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
          { transform: "translate3d(4px, -9px, 0) rotate(-9deg)", offset: 0.28, easing: "cubic-bezier(0.4, 0, 0.6, 1)" },
          { transform: "translate3d(-2px, 1px, 0) rotate(3deg)", offset: 0.6 },
          { transform: "none" },
        ], { duration: 720 });
      }
      play(flame.current, [{ transform: "scale(1)" }, { transform: "scale(1.25, 1.45)", offset: 0.3 }, { transform: "scale(1)" }], { duration: 700 });
      // The ingredients leap up out of the wok and fall back in.
      const cx = sp.x + sp.w * 0.5;
      const cy = sp.y + sp.h * 0.36;
      ["#6fa860", "#e05a3a", "#e8b444", "#f2ead8", "#6fa860"].forEach((c, i) => {
        const el = spawn(fx.current, "cs-bit", cx + (i - 2) * 6, cy, { background: c });
        if (!el) return;
        const up = 26 + Math.random() * 18;
        const dx = (Math.random() - 0.5) * 22;
        const a = el.animate(
          [
            { transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 1, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
            { transform: `translate3d(${dx * 0.6}px, ${-up}px, 0) rotate(${200 + i * 40}deg)`, offset: 0.45, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
            { transform: `translate3d(${dx * 0.3}px, 2px, 0) rotate(${360 + i * 50}deg)`, opacity: 1, offset: 0.92 },
            { transform: `translate3d(${dx * 0.3}px, 2px, 0)`, opacity: 0 },
          ],
          { duration: 780, delay: 120 + i * 30, fill: "backwards" }
        );
        removeOnEnd(a, el);
      });
      puffs(fx.current, cx, cy - 6, "mote", 3, "rgba(255,255,255,0.85)");
    } else if (station === "alchemy") {
      // Your palm streams qi into the cauldron; it glows, the lid rattles.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(6px, 0, 0)", offset: 0.35 }, { transform: "translate3d(6px, 0, 0)", offset: 0.7 }, { transform: "none" }], { duration: 1200, easing: "ease-in-out" });
      const h = boxIn(hero.current, w);
      const from = { x: h.x + h.w * 0.92, y: h.y + h.h * 0.48 };
      const to = { x: sp.x + sp.w * 0.5, y: sp.y + sp.h * 0.4 };
      for (let i = 0; i < 9; i++) {
        const el = spawn(fx.current, "cs-qi", from.x, from.y);
        if (!el) break;
        const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 16 - Math.random() * 14 };
        const a = el.animate(
          [
            { transform: "translate3d(0, 0, 0) scale(0.4)", opacity: 0 },
            { transform: `translate3d(${mid.x - from.x}px, ${mid.y - from.y + (Math.random() - 0.5) * 10}px, 0) scale(1)`, opacity: 1, offset: 0.5 },
            { transform: `translate3d(${to.x - from.x}px, ${to.y - from.y}px, 0) scale(0.5)`, opacity: 0 },
          ],
          { duration: 800, delay: 200 + i * 70, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "backwards" }
        );
        removeOnEnd(a, el);
      }
      window.setTimeout(() => {
        play(brew.current, [{ opacity: 0.7 }, { opacity: 1, offset: 0.3 }, { opacity: 0.7 }], { duration: 700 });
        if (!reduced) play(lid.current, [{ transform: "none" }, { transform: "translate3d(0, -3px, 0) rotate(-3deg)", offset: 0.2 }, { transform: "translate3d(0, -1px, 0) rotate(2deg)", offset: 0.45 }, { transform: "translate3d(0, -2px, 0) rotate(-1deg)", offset: 0.7 }, { transform: "none" }], { duration: 520 });
        puffs(fx.current, to.x, to.y - 6, "mote", 4, "#c9ffe0");
      }, 900);
    } else if (station === "forge") {
      if (!reduced) {
        play(hero.current, [
          { transform: "none", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
          { transform: "translate3d(-4px, -2px, 0) rotate(-3deg)", offset: 0.4, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
          { transform: "translate3d(8px, 2px, 0) rotate(3deg)", offset: 0.55 },
          { transform: "none" },
        ], { duration: 760 });
        play(tool.current, [
          { transform: "rotate(-20deg)", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
          { transform: "rotate(-95deg)", offset: 0.4, easing: "cubic-bezier(0.7, 0, 0.9, 0.4)" },
          { transform: "rotate(70deg)", offset: 0.55 },
          { transform: "rotate(62deg)", offset: 0.66, easing: "ease-out" },
          { transform: "rotate(-20deg)" },
        ], { duration: 760 });
        window.setTimeout(() => {
          const t = boxIn(tool.current, w);
          swingTrail(fx.current, t.x + t.w * 0.55, t.y + t.h * 0.75, "#ffd27a");
        }, 760 * 0.42);
      }
      window.setTimeout(() => {
        const ix = sp.x + sp.w * 0.48;
        const iy = sp.y + sp.h * 0.4;
        sparks(fx.current, ix, iy, "#ffd27a", 9);
        sparks(fx.current, ix, iy, "#ff8a3a", 5);
        ring(fx.current, ix, iy + 2);
        play(ingot.current, [{ filter: "brightness(1.6)" }, { filter: "brightness(1)" }], { duration: 260 });
        if (!reduced) play(spot.current, [{ transform: "none" }, { transform: "translate3d(0, 1.5px, 0)", offset: 0.2 }, { transform: "none" }], { duration: 180 });
      }, 760 * 0.55);
    } else if (station === "tempering") {
      temperBeat(temperTheme(live.current.targetId), fx.current, temper.current, w, hero.current, reduced);
    } else if (station === "scribe") {
      // One stroke of the script goes down.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(5px, 3px, 0) rotate(3deg)", offset: 0.4 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
      const list = strokes.current;
      const s = list[(k - 1) % list.length];
      play(s, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: 260, easing: "ease-in-out", fill: "forwards" });
    }
  };

  /** A unit is done: it comes out of the station and flies to the reward box. */
  const deliver = () => {
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const sp = boxIn(spot.current, w);
    const ground = w.clientHeight - 9;
    // The job's label is the item's name (with a batch count for some stations): keep just the name.
    const item = [{ src: art, name: live.current.label.replace(/\s*[×x]\s*\d+$/, ""), qty: 1 }];
    if (station === "cooking") {
      play(wok.current, [{ transform: "none" }, { transform: "translate3d(6px, -14px, 0) rotate(-14deg)", offset: 0.3 }, { transform: "none" }], { duration: 700 });
      dropItems({ fx: fx.current, world: w }, item, { x: sp.x + sp.w * 0.5, y: sp.y + sp.h * 0.3 }, ground, true, true, sp.x - 16);
    } else if (station === "alchemy") {
      if (!reduced) play(lid.current, [{ transform: "none" }, { transform: "translate3d(0, -16px, 0) rotate(-10deg)", offset: 0.25 }, { transform: "translate3d(0, -16px, 0) rotate(-10deg)", offset: 0.6 }, { transform: "none" }], { duration: 1400, easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" });
      const cx = sp.x + sp.w * 0.5;
      const cy = sp.y + sp.h * 0.36;
      const col = spawn(fx.current, "cs-column", cx, cy);
      if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 1, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1300, easing: "ease-out" }), col);
      ring(fx.current, cx, cy);
      puffs(fx.current, cx, cy - 10, "mote", 10, "#fff3c4");
      dropItems({ fx: fx.current, world: w }, item, { x: cx, y: cy - 10 }, ground, true, true, sp.x - 16);
    } else if (station === "forge") {
      const ix = sp.x + sp.w * 0.48;
      const iy = sp.y + sp.h * 0.4;
      puffs(fx.current, ix, iy, "mote", 8, "rgba(240,240,240,0.9)");
      play(ingot.current, [{ opacity: 1 }, { opacity: 0, offset: 0.2 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 1600 });
      dropItems({ fx: fx.current, world: w }, item, { x: ix, y: iy }, ground, true, false, sp.x - 16);
    } else if (station === "tempering") {
      temperDone(temperTheme(live.current.targetId), fx.current, temper.current, w, hero.current);
    } else if (station === "scribe") {
      play(paper.current, [{ filter: "brightness(1)" }, { filter: "brightness(1.5) drop-shadow(0 0 6px #ffe08a)", offset: 0.3 }, { filter: "brightness(1)" }], { duration: 900 });
      const px = sp.x + sp.w * 0.55;
      const py = sp.y + sp.h * 0.4;
      puffs(fx.current, px, py, "mote", 8, "#ffe08a");
      dropItems({ fx: fx.current, world: w }, item, { x: px, y: py }, ground, true, true, sp.x - 16);
      // A fresh sheet: the script fades and is drawn again from the first stroke.
      window.setTimeout(() => {
        for (const s of strokes.current) {
          s?.getAnimations().forEach((a) => a.cancel());
        }
      }, 900);
    }
  };

  // The rhythm: beats every BEAT_MS; a unit delivered when the job's own clock says so.
  useEffect(() => {
    let timer = 0;
    let lastBeat = performance.now();
    let k = 0;
    let lastUnits = jobUnitsDue(live.current);
    let lastJob = live.current.id;
    const every = BEAT_MS[station] ?? 1400;
    const loop = () => {
      const j = live.current;
      if (j.id !== lastJob) {
        lastJob = j.id;
        lastUnits = jobUnitsDue(j);
        k = 0;
      }
      const now = performance.now();
      if (now - lastBeat >= every && !document.hidden) {
        lastBeat = now;
        k += 1;
        beat(k);
      }
      const units = jobUnitsDue(j);
      if (units > lastUnits) {
        lastUnits = units;
        k = 0;
        window.setTimeout(deliver, 200);
      }
      timer = window.setTimeout(loop, 80);
    };
    timer = window.setTimeout(loop, 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station]);

  const handTool = station === "forge" ? HAMMER : station === "scribe" ? BRUSH : null;
  const SPOT: Record<string, React.CSSProperties> = {
    cooking: { right: "10%", bottom: 6, width: 126, height: 106 },
    alchemy: { right: "12%", bottom: 6, width: 116, height: 108 },
    forge: { right: "4%", bottom: 6, width: 150, height: 116 },
    scribe: { right: "12%", bottom: 6, width: 122, height: 102 },
    tempering: { left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 },
  };
  const HERO_LEFT: Record<string, string> = { cooking: "24%", alchemy: "20%", forge: "18%", scribe: "26%", tempering: "calc(50% - 40px)" };

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", className)} aria-hidden="true">
      <div ref={world} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky cs-sky" style={{ left: 0, width: "100%", backgroundImage: backdrop ? `url(${backdrop})` : undefined, ...BACKDROP_FRAME[station] }} />
        </div>
        <div className="hs-wash cs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        {/* Warm light from the fire or furnace */}
        {station !== "scribe" && (station !== "tempering" || theme.kind === "fire") && <div className="cs-warm absolute inset-0" />}
        <div className="hs-groundline absolute inset-x-0" />

        <div ref={spot} className="absolute z-[1]" style={{ ...SPOT[station], transformOrigin: "50% 100%" }}>
          {station === "cooking" ? (
            <Stove wokRef={(el) => void (wok.current = el)} flameRef={(el) => void (flame.current = el)} />
          ) : station === "alchemy" ? (
            <Cauldron lidRef={(el) => void (lid.current = el)} glowRef={(el) => void (brew.current = el)} />
          ) : station === "forge" ? (
            <Anvil ingotRef={(el) => void (ingot.current = el)} />
          ) : station === "tempering" ? (
            // The war drum stands behind you, off to your right; everything else surrounds you.
            <div className="absolute inset-0" style={theme.kind === "drum" ? { transform: "translate3d(46px, -6px, 0) scale(1.15)", transformOrigin: "50% 100%" } : undefined}>
              <TemperBack theme={theme} refs={temper} />
            </div>
          ) : (
            <Desk strokeRefs={strokes} paperRef={(el) => void (paper.current = el)} />
          )}
          {/* Steam and vapour rising (kitchen, cauldron) */}
          {(station === "cooking" || station === "alchemy") && (
            <div className="cs-steam pointer-events-none absolute left-1/2 top-[18%]">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>

        {/* You */}
        <div className="absolute z-[2]" style={{ left: HERO_LEFT[station], bottom: 8 }}>
          <div className="hs-shadow" style={{ width: 70 }} />
          <div ref={hero} style={{ transformOrigin: "50% 100%" }}>
            <div className="hs-idle">
              <div className="hs-vignette relative" style={{ width: 80, height: 112 }}>
                {heroPortrait ? (
                  <img src={heroPortrait} alt="" decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <Seal glyph="主" tone="vermilion" size={38} />
                  </div>
                )}
                {station === "tempering" && <div ref={(el) => void (temper.current.aura = el)} className="tm-aura absolute inset-0" />}
              </div>
            </div>
          </div>
          {handTool && (
            <div className="absolute" style={{ right: -10, bottom: station === "scribe" ? 34 : 50 }}>
              <div ref={tool} className="gs-tool" style={{ transform: station === "scribe" ? "rotate(28deg)" : "rotate(-20deg)" }}>
                {handTool}
              </div>
            </div>
          )}
        </div>

        {station === "tempering" && (
          <div className="pointer-events-none absolute z-[2]" style={{ left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 }}>
            <TemperFront theme={theme} refs={temper} />
          </div>
        )}

        <div ref={fx} className="pointer-events-none absolute inset-0 z-[3]" />
      </div>
    </div>
  );
};
