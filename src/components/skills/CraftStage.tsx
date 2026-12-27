// The crafting scene (a running job at the Spirit Kitchen, the Alchemy Cauldron, the Artifact Forge or the
// Talisman Desk): you at work in front of the hall, like the gathering scene, at a hand-drawn station.
//   Kitchen: a clay stove with live flames and a wok you toss; the ingredients leap and fall back, steam rises.
//   Alchemy: a bronze cauldron on its fire; your palm streams qi into it, it glows and its lid rattles.
//   Forge:   a glowing ingot on the anvil; your hammer rings on it in sparks, the furnace breathes behind.
//   Desk:    a talisman on the desk; your brush lays the vermilion script stroke by stroke.
// Each unit the job delivers (job count / duration) comes out as its own illustration: the dish leaps from
// the wok, the pill rises out of the cauldron in a column of light, the piece lifts from the anvil in a hiss
// of steam, the finished talisman flares; it lands, glints, and flies into the loot feed.
// Everything runs on the Web Animations API and CSS loops against refs (transform and opacity only).

import { workmate } from "../../game/workTogether";
import React, { useEffect, useRef } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { JobStation, TimedJob, stationBuildingLevel } from "../../data/timedActions";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { STATION_BUILDING } from "../../data/timedActions";
import { FORGE_RECIPES } from "../../data/craftingData";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import { Seal, cx } from "../ui";
import { boxIn, dropItems, failWord, inkBlot, play, puffs, ring, smoke, sparks, spawn, removeOnEnd, swingTrail } from "./sceneFx";
import { CRAFT_FAILED_EVENT, FAIL_RULES } from "../../data/skills/failure";
import { TemperBack, TemperFront, temperBeat, temperDone, temperTheme, type TemperRefs } from "./temperScene";
import "../world/huntStage.css";
import "./gatherStage.css";
import "./craftStage.css";
import { GOLD } from "./gatherArt";
import { Grain } from "./grain";
import { artFor } from "../../data/artRegistry";
import { heroExtraPoses, mateWorkPoses } from "../../data/workPoses";
import { PET_CORNER, SpiritPetFigure } from "./SpiritPetFigure";

/** Gemini's cut-out poses at each station (figures/gather/<id>): the wind-up and the action, swapped on every
 *  beat as in the gathering scene. Until they are painted, your portrait stands in its vignette. */
const CRAFT_POSES: Partial<Record<JobStation, [string, string]>> = {
  cooking: ["cooking_stir", "cooking_toss"],
  alchemy: ["alchemy_channel", "alchemy_tend"],
  forge: ["forging_raise", "forging_strike"],
  scribe: ["scribing_dip", "scribing_write"],
  tempering: ["tempering_stance", "tempering_strike"],
};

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
/** Holding up the finished piece lasts this long, and comes at most this often. */
const YIELD_HOLD_MS = 1600;
const YIELD_EVERY_MS = 8000;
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
export function jobItemArt(job: TimedJob): string | undefined {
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

/** A lacquered clay stove (dark, hairline gold trim) with live flames in its mouth and the wok on top. */
/** What's in the wok: greens, chilli, carrot coins, mushroom, tofu, each edged in a pale hairline. */
const FOOD_EDGE = "rgba(255, 244, 220, 0.55)";
const WOK_FOOD: React.ReactNode[] = [
  <>
    <path d="M40 40.6 Q44 37.2 49 39 Q45 42 40 40.6 Z" fill="#4e8a46" stroke={FOOD_EDGE} strokeWidth="0.3" />
    <path d="M41.5 40.3 Q45 39.4 48 39.1" fill="none" stroke="#d8f0c0" strokeWidth="0.3" opacity="0.6" />
  </>,
  <ellipse cx="53" cy="40.4" rx="2.4" ry="1.2" fill="#d2612c" stroke={FOOD_EDGE} strokeWidth="0.3" />,
  <path d="M57 39.6 q2.6 -1.6 5.4 0.4 q-2.8 1.2 -5.4 -0.4 Z" fill="#b8321e" stroke={FOOD_EDGE} strokeWidth="0.3" />,
  <rect x="63.6" y="39" width="3.2" height="2.6" rx="0.5" fill="#efe2c2" stroke="rgba(120, 96, 60, 0.6)" strokeWidth="0.3" />,
  <path d="M69 41 q0 -2.6 2.6 -2.6 q2.6 0 2.6 2.6 Z" fill="#8a6a4a" stroke={FOOD_EDGE} strokeWidth="0.3" />,
  <path d="M74.5 40.4 Q78 37.4 82 39.2 Q78.4 41.6 74.5 40.4 Z" fill="#5e9a50" stroke={FOOD_EDGE} strokeWidth="0.3" />,
  <ellipse cx="48" cy="41.2" rx="1.8" ry="1" fill="#e6a43a" stroke={FOOD_EDGE} strokeWidth="0.3" />,
];
/** The food's toss: each piece leaps out of the wok (in its own time) and drops back in behind the front wall. */
/** On each painted station (props/craft, same proportions as its box): where the fires burn, the hot spot the
 *  effects fly from (sparks, qi, steam), and the glowing bits. Fractions of the box. */
type Box = { x: number; y: number; w: number; h: number };
type Fire = Box & { arch?: boolean };
const PAINTED: Record<string, { fires: Fire[]; hot: { x: number; y: number }; glow?: Box & { color: string }; steam?: { x: number; y: number } }> = {
  alchemy: { fires: [{ x: 0.24, y: 0.66, w: 0.52, h: 0.14 }], hot: { x: 0.5, y: 0.17 }, glow: { x: 0.24, y: 0.08, w: 0.52, h: 0.2, color: "rgba(120, 230, 170, 0.75)" }, steam: { x: 0.5, y: 0.04 } },
  cooking: { fires: [{ x: 0.27, y: 0.33, w: 0.2, h: 0.1 }, { x: 0.46, y: 0.55, w: 0.18, h: 0.18 }], hot: { x: 0.37, y: 0.3 }, steam: { x: 0.37, y: 0.16 } },
  // The fire burns inside the furnace's arched mouth (clipped to it), the glow sits on the ingot on the anvil.
  forge: { fires: [{ x: 0.355, y: 0.255, w: 0.15, h: 0.2, arch: true }], hot: { x: 0.68, y: 0.37 }, glow: { x: 0.585, y: 0.33, w: 0.19, h: 0.13, color: "rgba(255, 160, 70, 0.85)" } },
  scribe: { fires: [], hot: { x: 0.55, y: 0.42 }, glow: { x: 0.42, y: 0.25, w: 0.27, h: 0.34, color: "rgba(255, 224, 138, 0.8)" } },
};
const pct = (b: Box) => ({ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` });

/** Painted wok: the ingredients leap out of it and drop back in (they show only in the air). */
function tossBits(pieces: (HTMLElement | null)[]) {
  pieces.forEach((el, i) => {
    if (!el) return;
    const up = 16 + ((i * 7) % 5) * 3 + Math.random() * 5;
    const dx = (i - 2) * 2.2 + (Math.random() - 0.5) * 4;
    const spin = (i % 2 ? 1 : -1) * (160 + Math.random() * 200);
    play(el, [
      { opacity: 0, transform: "translate(0, 0) rotate(0deg)", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
      { opacity: 1, transform: `translate(${dx * 0.3}px, -4px) rotate(${spin * 0.1}deg)`, offset: 0.12 },
      { opacity: 1, transform: `translate(${dx}px, ${-up}px) rotate(${spin * 0.5}deg)`, offset: 0.46, easing: "cubic-bezier(0.6, 0, 0.85, 0.45)" },
      { opacity: 1, transform: `translate(${dx * 0.2}px, -2px) rotate(${spin}deg)`, offset: 0.88 },
      { opacity: 0, transform: "translate(0, 0) rotate(0deg)" },
    ], { duration: 680, delay: 150 + i * 26 });
  });
}

function tossFood(pieces: (SVGGElement | null)[]) {
  pieces.forEach((el, i) => {
    if (!el) return;
    const up = 14 + ((i * 7) % 5) * 2.6 + Math.random() * 4;
    const dx = (i - 3.5) * 0.9 + (Math.random() - 0.5) * 3;
    const spin = (i % 2 ? 1 : -1) * (160 + Math.random() * 200);
    play(el, [
      { transform: "translate(0, 0) rotate(0deg)", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
      { transform: `translate(${dx}px, ${-up}px) rotate(${spin * 0.5}deg)`, offset: 0.46, easing: "cubic-bezier(0.6, 0, 0.85, 0.45)" },
      { transform: `translate(${dx * 0.2}px, 0.8px) rotate(${spin}deg)`, offset: 0.9 },
      { transform: "translate(0, 0) rotate(0deg)" },
    ], { duration: 640, delay: 150 + i * 22 });
  });
}

const Stove: React.FC<{ wokRef: (el: SVGGElement | null) => void; flameRef: (el: SVGGElement | null) => void; foodRef: (i: number, el: SVGGElement | null) => void }> = ({ wokRef, flameRef, foodRef }) => (
  <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <Grain id="cs-grain" light={0.22} dark={0.3} />
      <linearGradient id="cs-clay" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4a3a32" />
        <stop offset="0.55" stopColor="#2c2420" />
        <stop offset="1" stopColor="#17131a" />
      </linearGradient>
      <radialGradient id="cs-fire" cx="0.5" cy="0.8" r="0.7">
        <stop offset="0" stopColor="#fff2b0" />
        <stop offset="0.4" stopColor="#ff9a3a" />
        <stop offset="1" stopColor="#c0321a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="cs-mouthglow" cx="0.5" cy="0.9" r="0.8">
        <stop offset="0" stopColor="#ffb35a" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffb35a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="cs-wok" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4a4e58" />
        <stop offset="1" stopColor="#141518" />
      </linearGradient>
      <linearGradient id="cs-wokin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0c0c0e" />
        <stop offset="1" stopColor="#3a3c44" />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="98" rx="50" ry="3.6" fill="#000" opacity="0.22" />
    {/* Footing and body */}
    <path filter="url(#cs-grain)" d="M14 98 L16 91 L104 91 L106 98 Z" fill="#1c1a1e" stroke={GOLD} strokeOpacity="0.4" strokeWidth="0.6" />
    <path filter="url(#cs-grain)" d="M18 91 L21 58 Q22 52 28 52 L92 52 Q98 52 99 58 L102 91 Z" fill="url(#cs-clay)" stroke={GOLD} strokeOpacity="0.6" strokeWidth="0.75" strokeLinejoin="round" />
    <path d="M22 60 Q24 55 30 55 L38 55 L34 90 L21 90 Z" fill="#fff4dc" opacity="0.05" />
    {["M22 64 L44 64 M50 64 L76 64 M82 64 L99 64", "M21 76 L36 76 M42 76 L58 76 M64 76 L84 76 M90 76 L100 76"].map((d, i) => (
      <path key={i} d={d} stroke={GOLD} strokeWidth="0.45" opacity="0.22" strokeLinecap="round" />
    ))}
    {/* The firebox mouth, its glow spilling out over the clay */}
    <ellipse cx="60" cy="84" rx="34" ry="16" fill="url(#cs-mouthglow)" />
    <path d="M40 91 L40 80 Q60 66 80 80 L80 91 Z" fill="#0e0808" stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.7" />
    <path d="M37 91 L37 79 Q60 62 83 79 L83 91" fill="none" stroke={GOLD} strokeOpacity="0.35" strokeWidth="0.5" />
    <path d="M44 90 L58 86 M62 87 L76 90" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" />
    <g ref={flameRef} style={{ transformOrigin: "60px 98px", transformBox: "view-box" }}>
      <ellipse cx="60" cy="88" rx="15" ry="10" fill="url(#cs-fire)" className="cs-flicker" />
      <path className="cs-flame" d="M52 90 C 50 83, 56 79, 55 73 C 60 79, 62 82, 60 90 Z" fill="#ffb347" />
      <path className="cs-flame cs-flame-b" d="M60 90 C 58 81, 66 77, 64 70 C 70 77, 72 83, 68 90 Z" fill="#ff7a2e" />
      <path className="cs-flame cs-flame-c" d="M56 90 C 56 85, 60 83, 60 79 C 63 83, 64 87, 63 90 Z" fill="#fff0a8" />
    </g>
    {/* The stone slab on top, gold-edged */}
    <path filter="url(#cs-grain)" d="M18 52 L102 52 L100 47.5 L20 47.5 Z" fill="#3a363e" stroke={GOLD} strokeOpacity="0.65" strokeWidth="0.6" strokeLinejoin="round" />
    <path d="M22 48.6 L98 48.6" stroke="#fff" strokeWidth="0.5" opacity="0.2" />
    {/* The wok: dark iron, a gold rim; the food sits inside, behind its front wall, and is tossed out of it */}
    <g ref={wokRef} style={{ transformOrigin: "60px 48px", transformBox: "view-box" }}>
      <path d="M92 40 L112 34" stroke="#2a1e16" strokeWidth="3" strokeLinecap="round" />
      <path d="M92.4 39 L111.6 33.4" stroke={GOLD} strokeWidth="0.4" opacity="0.45" strokeLinecap="round" />
      <path d="M104 36.4 L106 35.8" stroke={GOLD} strokeWidth="3" />
      {/* The inside, seen through the opening */}
      <ellipse cx="60" cy="40" rx="32" ry="5" fill="url(#cs-wokin)" />
      <path d="M28 40 A32 5 0 0 1 92 40" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.6" />
      <ellipse cx="60" cy="41.4" rx="22" ry="2.6" fill="#7a4a1e" opacity="0.35" />
      {WOK_FOOD.map((f, i) => (
        <g key={i} ref={(el) => foodRef(i, el)} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          {f}
        </g>
      ))}
      {/* The front wall, in front of the food */}
      <path filter="url(#cs-grain)" d="M28 40 A32 5 0 0 0 92 40 Q60 66 28 40 Z" fill="url(#cs-wok)" />
      <path d="M28 40 A32 5 0 0 0 92 40" fill="none" stroke={GOLD} strokeWidth="0.85" />
      <path d="M28 40 Q60 66 92 40" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.55" />
      <path d="M38 47.5 Q47 52 56 52.4" fill="none" stroke="#fff" strokeWidth="0.6" opacity="0.28" strokeLinecap="round" />
    </g>
  </svg>
);

/** A bronze ding on three legs over its fire, in dark bronze with hairline gold: rim, cloud band, handles. */
const Cauldron: React.FC<{ lidRef: (el: SVGGElement | null) => void; glowRef: (el: SVGEllipseElement | null) => void }> = ({ lidRef, glowRef }) => (
  <svg viewBox="0 0 120 110" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <Grain id="cs-grain" light={0.22} dark={0.3} />
      <linearGradient id="cs-bronze" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1e1c16" />
        <stop offset="0.35" stopColor="#4a4430" />
        <stop offset="0.6" stopColor="#2e2a1e" />
        <stop offset="1" stopColor="#141210" />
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
    <ellipse cx="60" cy="108" rx="46" ry="3.6" fill="#000" opacity="0.22" />
    {/* Fire under the belly */}
    <ellipse cx="60" cy="100" rx="22" ry="10" fill="url(#cs-fire2)" className="cs-flicker" />
    <path className="cs-flame" d="M50 108 C 48 100, 54 96, 53 90 C 58 96, 60 100, 58 108 Z" fill="#ffb347" />
    <path className="cs-flame cs-flame-b" d="M60 108 C 58 98, 66 94, 64 86 C 70 94, 72 100, 68 108 Z" fill="#ff7a2e" />
    <path className="cs-flame cs-flame-c" d="M66 108 C 66 102, 70 100, 70 96 C 73 100, 74 104, 73 108 Z" fill="#fff0a8" />
    {/* Legs, slender, with gold-tipped feet */}
    <path d="M37 84 L31 106 M83 84 L89 106 M60 90 L60 106" stroke="#24211a" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M31 106 l -2 0 M89 106 l 2 0 M58 106 l 4 0" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" />
    {/* The belly */}
    <path filter="url(#cs-grain)" d="M24 46 Q22 92 60 94 Q98 92 96 46 Z" fill="url(#cs-bronze)" stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.75" strokeLinejoin="round" />
    <path d="M30 52 Q28 80 44 88" fill="none" stroke="#fff4dc" strokeWidth="0.6" opacity="0.18" strokeLinecap="round" />
    {/* A band of cloud scrolls in gold hairline between two rules */}
    <path d="M27 58 Q60 64 93 58 M28 70 Q60 76 92 70" fill="none" stroke={GOLD} strokeWidth="0.55" opacity="0.65" />
    <path d="M33 64 q3 -3.4 6 0 q3 3.4 6 0 q3 -3.4 6 0 q3 3.4 6 0 q3 -3.4 6 0 q3 3.4 6 0 q3 -3.4 6 0 q3 3.4 6 0 q3 -3.4 6 0" fill="none" stroke={GOLD} strokeWidth="0.55" opacity="0.55" />
    {/* Handles and rim */}
    <path d="M28 46 L24 30 L34 30 L36 44 M92 46 L96 30 L86 30 L84 44" fill="none" stroke="#2e2a1e" strokeWidth="3" strokeLinejoin="round" />
    <path d="M28 46 L24 30 L34 30 L36 44 M92 46 L96 30 L86 30 L84 44" fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="0.5" strokeLinejoin="round" />
    <ellipse cx="60" cy="46" rx="36" ry="7" fill="#141210" stroke={GOLD} strokeWidth="0.8" />
    <ellipse ref={glowRef} cx="60" cy="45" rx="30" ry="5" fill="url(#cs-brew)" className="cs-brew" />
    {/* The lid (lifts and rattles) */}
    <g ref={lidRef} style={{ transformOrigin: "60px 44px", transformBox: "view-box" }}>
      <path filter="url(#cs-grain)" d="M30 44 Q60 30 90 44 Z" fill="url(#cs-bronze)" stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.6" strokeLinejoin="round" />
      <path d="M40 41 Q60 34 80 41" fill="none" stroke={GOLD} strokeWidth="0.45" opacity="0.5" />
      <circle cx="60" cy="33" r="3.4" fill="#2e2a1e" stroke={GOLD} strokeWidth="0.7" />
      <circle cx="59.2" cy="32.2" r="0.9" fill="#ecc66e" />
    </g>
  </svg>
);

/** The anvil on its stump, the ingot glowing on it; a furnace mouth glows behind. */
const Anvil: React.FC<{ ingotRef: (el: SVGGElement | null) => void }> = ({ ingotRef }) => (
  <svg viewBox="0 0 130 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <Grain id="cs-grain" light={0.22} dark={0.3} />
      <linearGradient id="cs-iron" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4e525c" />
        <stop offset="0.5" stopColor="#2a2c32" />
        <stop offset="1" stopColor="#141518" />
      </linearGradient>
      <linearGradient id="cs-brick" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3e322c" />
        <stop offset="1" stopColor="#17131a" />
      </linearGradient>
      <linearGradient id="cs-stump" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1e1612" />
        <stop offset="0.45" stopColor="#3e2c20" />
        <stop offset="1" stopColor="#17110e" />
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
    {/* The furnace behind (right): dark brick with gold trim, its mouth breathing light */}
    <path filter="url(#cs-grain)" d="M96 100 L98 30 Q110 18 122 30 L124 100 Z" fill="url(#cs-brick)" stroke={GOLD} strokeOpacity="0.55" strokeWidth="0.6" />
    <path d="M100 46 L122 46 M99 66 L123 66 M99 84 L123 84" stroke={GOLD} strokeWidth="0.4" opacity="0.25" />
    <path d="M110 46 L110 66 M104 66 L104 84 M116 66 L116 84" stroke={GOLD} strokeWidth="0.4" opacity="0.18" />
    <path d="M102 100 L102 72 Q110 62 118 72 L118 100 Z" fill="url(#cs-mouth)" className="cs-breathe" />
    <path d="M100 100 L100 71 Q110 58 120 71 L120 100" fill="none" stroke={GOLD} strokeOpacity="0.6" strokeWidth="0.5" />
    <ellipse cx="60" cy="98" rx="44" ry="3.4" fill="#000" opacity="0.22" />
    {/* Stump and anvil: dark wood with a pale cut top, dark iron edged in gold */}
    <path filter="url(#cs-grain)" d="M40 98 L42 68 L78 68 L80 98 Z" fill="url(#cs-stump)" stroke={GOLD} strokeOpacity="0.4" strokeWidth="0.5" />
    <path d="M47 76 C 48 84, 46 90, 47 96 M70 74 C 69 82, 71 88, 70 96" fill="none" stroke="#c9a878" strokeWidth="0.35" opacity="0.4" />
    <ellipse cx="60" cy="68" rx="18" ry="3.2" fill="#8a7050" stroke={GOLD} strokeOpacity="0.5" strokeWidth="0.45" />
    <ellipse cx="60" cy="68" rx="10" ry="1.6" fill="none" stroke="#5a4430" strokeWidth="0.4" />
    <path filter="url(#cs-grain)" d="M22 50 L36 50 L42 46 L92 46 L92 56 L74 58 L72 66 L48 66 L46 58 Q30 58 22 50 Z" fill="url(#cs-iron)" stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.65" strokeLinejoin="round" />
    <path d="M42 47.2 L90 47.2" stroke="#fff" strokeWidth="0.5" opacity="0.35" />
    <path d="M46 58 L74 58" stroke={GOLD} strokeWidth="0.4" opacity="0.4" />
    {/* The glowing ingot */}
    <g ref={ingotRef}>
      <ellipse cx="62" cy="42" rx="20" ry="7" fill="#ff9a3a" opacity="0.32" className="cs-breathe" />
      <path d="M48 46 L52 38 L76 38 L80 46 Z" fill="url(#cs-hot)" stroke="#ffe2a0" strokeWidth="0.45" />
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
        <Grain id="cs-grain" light={0.22} dark={0.3} />
        <linearGradient id="cs-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#8a6414" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="50" ry="3.4" fill="#000" opacity="0.22" />
      {/* A low lacquered desk with gold edging and slim cabriole legs */}
      <path filter="url(#cs-grain)" d="M10 76 L110 76 L106 82 L14 82 Z" fill="#241a18" stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.6" />
      <path d="M12 77.2 L108 77.2" stroke={GOLD} strokeWidth="0.4" opacity="0.5" />
      <path d="M20 82 C 19 88, 22 92, 18 98 M100 82 C 101 88, 98 92, 102 98" fill="none" stroke="#241a18" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20 82 C 19 88, 22 92, 18 98 M100 82 C 101 88, 98 92, 102 98" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.5" />
      {/* Inkstone, brush rest and a seal */}
      <ellipse cx="22" cy="73" rx="8" ry="3" fill="#141216" stroke={GOLD} strokeOpacity="0.5" strokeWidth="0.45" />
      <ellipse cx="21" cy="72.4" rx="4" ry="1.3" fill="#2a2830" />
      <path d="M30 75 q2 -3 4 0 q2 -3 4 0" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.7" />
      <rect x="92" y="66" width="8" height="9" rx="1.4" fill="#9a2418" stroke={GOLD} strokeWidth="0.5" />
      <path d="M93.5 67.5 h5" stroke="#f0c8a0" strokeWidth="0.4" opacity="0.7" />
      {/* The talisman */}
      <g ref={paperRef} style={{ transformOrigin: "58px 74px", transformBox: "view-box" }}>
        <g transform="skewX(-8) translate(10 0)">
          <path d="M42 12 L74 12 L74 74 L42 74 Z" fill="#ecd28a" stroke={GOLD} strokeWidth="0.5" />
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
              strokeWidth="2.1"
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
    <defs>
      <linearGradient id="cs-haft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1e1612" />
        <stop offset="0.45" stopColor="#4a3424" />
        <stop offset="1" stopColor="#1a1310" />
      </linearGradient>
      <linearGradient id="cs-head" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7c828c" />
        <stop offset="0.5" stopColor="#3e424a" />
        <stop offset="1" stopColor="#1e2026" />
      </linearGradient>
    </defs>
    <rect x="28.2" y="16" width="3.6" height="42" rx="1.6" fill="url(#cs-haft)" stroke={GOLD} strokeOpacity=".45" strokeWidth=".5" />
    <path d="M28 52 h4 M28 49.5 h4" stroke={GOLD} strokeWidth=".9" />
    <rect x="16" y="6" width="28" height="12" rx="1.6" fill="url(#cs-head)" stroke={GOLD} strokeOpacity=".75" strokeWidth=".6" />
    <path d="M18 8.4 L42 8.4" stroke="#fff" strokeWidth=".5" opacity=".5" />
    <path d="M22 6 V18 M38 6 V18" stroke={GOLD} strokeWidth=".4" opacity=".55" />
  </svg>
);
const BRUSH = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <path d="M30 58 L30 15" stroke="#3a2a1a" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M30 58 L30 15" stroke={GOLD} strokeWidth="0.4" opacity=".55" transform="translate(-0.6 0)" />
    <path d="M28.6 17 h2.8 M28.6 54 h2.8" stroke={GOLD} strokeWidth="1.2" />
    <path d="M30 15 C 26.6 9, 28.4 3, 30 0.6 C 31.6 3, 33.4 9, 30 15 Z" fill="#141216" stroke={GOLD} strokeOpacity=".5" strokeWidth=".4" />
    <path d="M30 1 C 29.6 3, 29.6 5, 30 7" stroke="#b02a1e" strokeWidth="0.9" strokeLinecap="round" />
    <circle cx="30" cy="58.2" r="1" fill="#b02a1e" />
  </svg>
);

// ---------------------------------------------------------------------------------- the scene

export interface CraftStageProps {
  game: GameState;
  /** The running job; null while the station is idle (the scene stays, at rest: playtest, the panel vanishing
   *  when a craft finished made the page jump). */
  job: TimedJob | null;
  /** The station, needed when there is no job. */
  station?: JobStation;
  heroPortrait?: string;
  className?: string;
}

/** Seated in a tempering tub: how far you sink, the step that centres the breather's stance on the tub (it is painted
 *  left of its picture's middle, its breath trailing right), a touch larger since only your head and shoulders show,
 *  and where the scene stops drawing you (px from its bottom: under the tub's rim, hidden by its staves). */
const SOAK = { dx: 15, sink: 27.5, scale: 1.12, clip: 30 } as const;

/** The skill each station trains (whose spirit pet keeps you company there). */
const STATION_SKILL: Record<string, IdleSkillId> = { cooking: "cooking", alchemy: "alchemy", forge: "forging", scribe: "scribing", tempering: "tempering" };
const MATE_CRAFT: Partial<Record<JobStation, IdleSkillId>> = { alchemy: "alchemy", forge: "forging", scribe: "scribing", cooking: "cooking" };

export const CraftStage: React.FC<CraftStageProps> = ({ game, job, station: idleStation, heroPortrait, className }) => {
  const station = (job?.station ?? idleStation) as JobStation;
  const reduced = useReducedMotion();
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const tool = useRef<HTMLDivElement>(null);
  const poseRefA = useRef<HTMLImageElement>(null);
  const poseRefB = useRef<HTMLImageElement>(null);
  const poseRefYield = useRef<HTMLImageElement>(null);
  const poseRefRest = useRef<HTMLImageElement>(null);
  const mateRefA = useRef<HTMLImageElement>(null);
  const mateRefB = useRef<HTMLImageElement>(null);
  /** The finished-piece stance is showing until then (the work waits meanwhile); and when it last did. */
  const holdUntil = useRef(0);
  const lastShown = useRef(0);
  const spot = useRef<HTMLDivElement>(null);
  const wok = useRef<SVGGElement | null>(null);
  const food = useRef<(SVGGElement | null)[]>([]);
  const flame = useRef<SVGGElement | null>(null);
  const lid = useRef<SVGGElement | null>(null);
  const brew = useRef<SVGEllipseElement | null>(null);
  const ingot = useRef<SVGGElement | null>(null);
  /** Painted stations: the fires (flare on each beat) and the wok's flying ingredients. */
  const fires = useRef<(HTMLDivElement | null)[]>([]);
  const bits = useRef<(HTMLSpanElement | null)[]>([]);
  // A painted station when one exists (src/art/gemini/props/craft/<station>.webp); tempering keeps its drawn ground.
  const stationArt = station === "tempering" ? undefined : artFor("props/craft", station, "mid");
  const painted = stationArt ? PAINTED[station] : undefined;
  /** Where an effect starts on the station: the painting's hot spot, else the drawing's (fractions given). */
  const hotIn = (sp: { x: number; y: number; w: number; h: number }, fx: number, fy: number) =>
    painted ? { x: sp.x + sp.w * painted.hot.x, y: sp.y + sp.h * painted.hot.y } : { x: sp.x + sp.w * fx, y: sp.y + sp.h * fy };
  /** The painted fires flare up (the fire being stoked), a little or a lot. */
  const flare = (k = 1) =>
    fires.current.forEach((el, i) => {
      if (el?.classList.contains("cs-pfire-arch")) {
        // A fire in an arched mouth flares inside it: the tongues leap (on top of their flicker), the mouth brightens.
        play(el, [{ filter: "brightness(1)" }, { filter: `brightness(${1 + 0.5 * k})`, offset: 0.3 }, { filter: "brightness(1)" }], { duration: 700, delay: i * 60 });
        for (const t of Array.from(el.querySelectorAll("i")))
          play(t, [{ transform: "scale(1)" }, { transform: `scale(${1 + 0.1 * k}, ${1 + 0.3 * k})`, offset: 0.3 }, { transform: "scale(1)" }], { duration: 700, delay: i * 60, composite: "add" });
        return;
      }
      play(el, [{ transform: "scale(1)", filter: "brightness(1)" }, { transform: `scale(${1 + 0.18 * k}, ${1 + 0.45 * k})`, filter: `brightness(${1 + 0.5 * k})`, offset: 0.3 }, { transform: "scale(1)", filter: "brightness(1)" }], { duration: 700, delay: i * 60 });
    });
  const paper = useRef<SVGGElement | null>(null);
  const strokes = useRef<(SVGPathElement | null)[]>([]);
  const temper = useRef<TemperRefs>({ prop: null, aura: null });
  const theme = temperTheme(job?.targetId ?? "");
  /** Soaking in a tub (set below, read by the beat): you sit in it, eyes closed, and no stance changes. */
  const soakRef = useRef(false);

  const level = stationBuildingLevel(game, station);
  const building = STATION_BUILDING[station];
  const backdrop = building ? getBuildingStageArt(building, level).imageUrl : undefined;

  // The latest job (its end moves when you Focus it), read by the loop.
  const live = useRef(job);
  live.current = job;

  /** One beat of work. */
  const beat = (k: number) => {
    const w = world.current;
    if (!w) return;
    // The companion beside you at their own craft, a little behind your beat.
    if (mateRefA.current && mateRefB.current && !reduced) {
      play(mateRefB.current, [{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1, offset: 0.32 }, { opacity: 1, offset: 0.75 }, { opacity: 0, offset: 0.82 }], { duration: 1000, delay: 300 });
      play(mateRefA.current, [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0, offset: 0.32 }, { opacity: 0, offset: 0.75 }, { opacity: 1, offset: 0.82 }], { duration: 1000, delay: 300 });
    }
    // The painted poses: the action pose shows through the middle of the beat.
    if (poseRefA.current && poseRefB.current && !reduced && !soakRef.current && performance.now() >= holdUntil.current) {
      play(poseRefB.current, [{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1, offset: 0.32 }, { opacity: 1, offset: 0.75 }, { opacity: 0, offset: 0.82 }], { duration: 1000 });
      play(poseRefA.current, [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0, offset: 0.32 }, { opacity: 0, offset: 0.75 }, { opacity: 1, offset: 0.82 }], { duration: 1000 });
    }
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
      if (!reduced) {
        if (painted) tossBits(bits.current);
        else tossFood(food.current);
      }
      flare(1);
      const { x: cx, y: cy } = hotIn(sp, 0.5, 0.36);
      puffs(fx.current, cx, cy - 6, "mote", 3, "rgba(255,255,255,0.85)");
      if (painted) sparks(fx.current, sp.x + sp.w * 0.37, sp.y + sp.h * 0.4, "#ffb050", 4);
    } else if (station === "alchemy") {
      // Your palm streams qi into the cauldron; it glows, the lid rattles.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(6px, 0, 0)", offset: 0.35 }, { transform: "translate3d(6px, 0, 0)", offset: 0.7 }, { transform: "none" }], { duration: 1200, easing: "ease-in-out" });
      const h = boxIn(hero.current, w);
      const from = { x: h.x + h.w * 0.92, y: h.y + h.h * 0.48 };
      const to = hotIn(sp, 0.5, 0.4);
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
        // A painted cauldron (its lid is part of the picture) rocks on its legs as the brew bubbles up.
        if (painted && !reduced) play(spot.current, [{ transform: "none" }, { transform: "rotate(-1.4deg)", offset: 0.2 }, { transform: "rotate(1.1deg)", offset: 0.45 }, { transform: "rotate(-0.6deg)", offset: 0.7 }, { transform: "none" }], { duration: 560 });
        puffs(fx.current, to.x, to.y - 6, "mote", 4, "#c9ffe0");
        flare(0.8);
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
        const { x: ix, y: iy } = hotIn(sp, 0.48, 0.4);
        sparks(fx.current, ix, iy, "#ffd27a", painted ? 12 : 9);
        flare(0.6);
        sparks(fx.current, ix, iy, "#ff8a3a", 5);
        ring(fx.current, ix, iy + 2);
        play(ingot.current, [{ filter: "brightness(1.6)" }, { filter: "brightness(1)" }], { duration: 260 });
        if (!reduced) play(spot.current, [{ transform: "none" }, { transform: "translate3d(0, 1.5px, 0)", offset: 0.2 }, { transform: "none" }], { duration: 180 });
      }, 760 * 0.55);
    } else if (station === "tempering") {
      temperBeat(temperTheme(live.current?.targetId ?? ""), fx.current, temper.current, w, hero.current, reduced);
    } else if (station === "scribe") {
      // One stroke of the script goes down.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(5px, 3px, 0) rotate(3deg)", offset: 0.4 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
      if (painted) {
        // Each stroke: the paper glows a little and qi rises off the fresh script in gold, with a fleck of cinnabar.
        const p = hotIn(sp, 0.55, 0.4);
        window.setTimeout(() => {
          play(paper.current, [{ opacity: 0 }, { opacity: 0.45, offset: 0.35 }, { opacity: 0 }], { duration: 700 });
          puffs(fx.current, p.x + (Math.random() - 0.5) * sp.w * 0.1, p.y, "mote", 5, "#ffe08a");
          puffs(fx.current, p.x, p.y + sp.h * 0.04, "mote", 2, "#e0503a");
        }, 320);
      }
      const list = strokes.current;
      const s = list[(k - 1) % list.length];
      play(s, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: 260, easing: "ease-in-out", fill: "forwards" });
    }
  };

  /** A unit is done: the station's finishing flourish (the piece flies to the loot feed from craftLoot.ts). */
  /** A failed unit (burnt, spoiled, smudged): its own small moment in place of the finishing flourish. */
  const fail = () => {
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const sp = boxIn(spot.current, w);
    const word = FAIL_RULES[station]?.word ?? "lost";
    const label = word[0].toUpperCase() + word.slice(1);
    if (station === "cooking") {
      const { x, y } = hotIn(sp, 0.42, 0.3);
      // The wok jerks off the flame, black smoke billows, a few embers spit.
      play(wok.current, [{ transform: "none" }, { transform: "translate3d(-5px, -4px, 0) rotate(8deg)", offset: 0.2 }, { transform: "translate3d(3px, 0, 0) rotate(-4deg)", offset: 0.45 }, { transform: "none" }], { duration: 700 });
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(-6px, 0, 0) rotate(-3deg)", offset: 0.3 }, { transform: "none" }], { duration: 700, easing: "ease-out" });
      smoke(fx.current, x, y, "rgba(78, 70, 62, 0.85)", reduced ? 3 : 7);
      puffs(fx.current, x, y + 4, "mote", 4, "#e0703a");
      failWord(fx.current, x, y - 26, label);
    } else if (station === "alchemy") {
      const { x, y } = hotIn(sp, 0.5, 0.36);
      // The lid rattles, a sour cloud coughs out, the brew sinks dull.
      if (!reduced) play(lid.current, [{ transform: "none" }, { transform: "translate3d(-2px, -5px, 0) rotate(-6deg)", offset: 0.15 }, { transform: "translate3d(2px, -3px, 0) rotate(5deg)", offset: 0.3 }, { transform: "translate3d(-1px, -4px, 0) rotate(-3deg)", offset: 0.45 }, { transform: "none" }], { duration: 900 });
      play(brew.current, [{ filter: "none" }, { filter: "brightness(0.55) saturate(0.4)", offset: 0.25 }, { filter: "none" }], { duration: 1500 });
      smoke(fx.current, x, y - 6, "rgba(108, 118, 84, 0.7)", reduced ? 3 : 6);
      failWord(fx.current, x, y - 30, label);
    } else if (station === "scribe") {
      const { x, y } = hotIn(sp, 0.55, 0.4);
      // The brush slips: a blot spreads on the sheet, which is crumpled away.
      inkBlot(fx.current, x, y);
      play(paper.current, [{ opacity: 1, transform: "none" }, { opacity: 1, transform: "none", offset: 0.55 }, { opacity: 0, transform: "translate3d(6px, 4px, 0) scale(0.92) rotate(4deg)" }], { duration: 1300 });
      failWord(fx.current, x, y - 26, label);
      window.setTimeout(() => {
        for (const s of strokes.current) s?.getAnimations().forEach((a) => a.cancel());
      }, 1300);
    }
  };
  /** Failed units the engine has told us of (craftLoot.CRAFT_FAILED_EVENT), played in place of the next flourishes. */
  const pendingFail = useRef(0);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ station: string; n: number }>).detail;
      if (d?.station === station) pendingFail.current += d.n;
    };
    window.addEventListener(CRAFT_FAILED_EVENT, on);
    return () => window.removeEventListener(CRAFT_FAILED_EVENT, on);
  }, [station]);

  /** `last`: the order's final piece, which you always hold up unless you just did. */
  const deliver = (last = false) => {
    if (pendingFail.current > 0) {
      pendingFail.current -= 1;
      fail();
      return;
    }
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const sp = boxIn(spot.current, w);
    // Now and then you hold up what you made (figures/gather/<skill>_yield), a moment before going on.
    const now = performance.now();
    const yp = poseRefYield.current;
    if (yp && poseRefA.current && !reduced && !soakRef.current && now - lastShown.current > (last ? YIELD_HOLD_MS + 1000 : YIELD_EVERY_MS)) {
      lastShown.current = now;
      holdUntil.current = now + YIELD_HOLD_MS;
      poseRefB.current?.getAnimations().forEach((a) => a.cancel());
      play(yp, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], { duration: YIELD_HOLD_MS });
      // Whichever stance shows (at work, or the breather once the order is done) steps aside for it and comes back
      // to what it was (no first or last keyframe: from and to its own value). It used to bring the work stance back
      // even when the order had ended, over the breather: two of you at once.
      for (const el of [poseRefA.current, poseRefRest.current])
        play(el, [{ opacity: 0, offset: 0.1 }, { opacity: 0, offset: 0.88 }], { duration: YIELD_HOLD_MS });
    }
    // The finished piece itself flies from the station into the loot feed (craftLoot.ts, raised by the engine
    // when the unit is done, so the last one shows too); here the station plays its finishing flourish.
    if (station === "cooking") {
      play(wok.current, [{ transform: "none" }, { transform: "translate3d(6px, -14px, 0) rotate(-14deg)", offset: 0.3 }, { transform: "none" }], { duration: 700 });
      if (!reduced) {
        if (painted) tossBits(bits.current);
        else tossFood(food.current);
      }
      flare(1.4);
    } else if (station === "alchemy") {
      if (!reduced) play(lid.current, [{ transform: "none" }, { transform: "translate3d(0, -16px, 0) rotate(-10deg)", offset: 0.25 }, { transform: "translate3d(0, -16px, 0) rotate(-10deg)", offset: 0.6 }, { transform: "none" }], { duration: 1400, easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" });
      const { x: cx, y: cy } = hotIn(sp, 0.5, 0.36);
      flare(1.4);
      const col = spawn(fx.current, "cs-column", cx, cy);
      if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 1, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1300, easing: "ease-out" }), col);
      ring(fx.current, cx, cy);
      puffs(fx.current, cx, cy - 10, "mote", 10, "#fff3c4");
    } else if (station === "forge") {
      const { x: ix, y: iy } = hotIn(sp, 0.48, 0.4);
      puffs(fx.current, ix, iy, "mote", 8, "rgba(240,240,240,0.9)");
      play(ingot.current, [{ opacity: 1 }, { opacity: 0, offset: 0.2 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 1600 });
    } else if (station === "tempering") {
      temperDone(temperTheme(live.current?.targetId ?? ""), fx.current, temper.current, w, hero.current);
    } else if (station === "scribe") {
      if (painted) play(paper.current, [{ opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { opacity: 0 }], { duration: 1000 });
      else play(paper.current, [{ filter: "brightness(1)" }, { filter: "brightness(1.5) drop-shadow(0 0 6px #ffe08a)", offset: 0.3 }, { filter: "brightness(1)" }], { duration: 900 });
      const { x: px, y: py } = hotIn(sp, 0.55, 0.4);
      puffs(fx.current, px, py, "mote", 8, "#ffe08a");
      // A fresh sheet: the script fades and is drawn again from the first stroke.
      window.setTimeout(() => {
        for (const s of strokes.current) {
          s?.getAnimations().forEach((a) => a.cancel());
        }
      }, 900);
    }
  };

  // The rhythm: beats every BEAT_MS; a unit delivered when the game has made it (the job's unitsDone, or the job gone
  // at its end). Not by the job's own clock: the game makes the piece on its next second, and only then says whether
  // it failed (CRAFT_FAILED_EVENT) and sends it flying to the loot feed; read ahead of it, a burnt dish showed as the
  // next one, and the last one's failure waited for the next order.
  const made = (j: TimedJob | null | undefined) => j?.unitsDone ?? 0;
  // A breath later, so the word of a failure sent with the same second (a timer of its own) is surely in.
  const deliverSoon = (last: boolean) => window.setTimeout(() => deliver(last), 60);
  useEffect(() => {
    let timer = 0;
    let lastBeat = performance.now();
    let k = 0;
    let lastUnits = made(live.current);
    let lastJob = live.current;
    const every = BEAT_MS[station] ?? 1400;
    const loop = () => {
      const j = live.current;
      if (j?.id !== lastJob?.id) {
        // The order ended: its last piece (a one-piece order's only one) is made as the game takes it away, and shown
        // now; a cancelled order shows nothing. (It used to be missed: the scene was rebuilt as the order ended.)
        if (lastJob && Date.now() >= lastJob.endsAt && lastUnits < (lastJob.count ?? 1)) deliverSoon(true);
        lastUnits = made(j);
        k = 0;
      }
      lastJob = j; // the latest copy (Focus moves its end)
      // Idle: the scene rests until the next order.
      if (!j) {
        timer = window.setTimeout(loop, 400);
        return;
      }
      const now = performance.now();
      // While you hold up a finished piece the work waits, and picks up as you lower it. Scrolled out of view
      // (utils/offscreenPause.ts marks the card), no beats either.
      if (now - lastBeat >= every && now >= holdUntil.current && !document.hidden && !world.current?.closest(".anim-off")) {
        lastBeat = now;
        k += 1;
        beat(k);
      }
      const units = made(j);
      if (units > lastUnits) {
        lastUnits = units;
        k = 0;
        deliverSoon(units >= (j.count ?? 1));
      }
      timer = window.setTimeout(loop, 80);
    };
    timer = window.setTimeout(loop, 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station]);

  const poseIds = CRAFT_POSES[station];
  const poseA = poseIds ? artFor("figures/gather", poseIds[0], "tile") : undefined;
  const poseB = poseIds ? artFor("figures/gather", poseIds[1], "tile") : undefined;
  // The painted poses hold their own hammer and brush.
  const handTool = poseA ? null : station === "forge" ? HAMMER : station === "scribe" ? BRUSH : null;
  const SPOT: Record<string, React.CSSProperties> = {
    cooking: { right: "10%", bottom: 6, width: 126, height: 106 },
    alchemy: { right: "12%", bottom: 6, width: 116, height: 108 },
    forge: { right: "4%", bottom: 6, width: 150, height: 116 },
    scribe: { right: "12%", bottom: 6, width: 122, height: 102 },
    tempering: { left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 },
  };
  const mateSkill = MATE_CRAFT[station];
  const mate = mateSkill ? workmate(game, mateSkill) : undefined;
  const mateFigure = mate ? artFor("figures/companions", mate.id, "tile") : undefined;
  // At their own craft, once painted, they work in their own two poses.
  const matePoses = mate ? mateWorkPoses(mate.id, mateSkill, "tile") : undefined;
  // Your breather while the station is idle, and the finished piece held up now and then.
  const extra = heroExtraPoses(STATION_SKILL[station]);
  // In a tempering tub you sit sunk to the chest in your breather's stance (eyes closed), between the tub's back and front.
  const soak = station === "tempering" && theme.kind === "tub" && !!extra.rest;
  soakRef.current = soak;
  // Tempering's breather is painted left of its picture's middle (his breath trails right): stood on the chamber's
  // spot, under the light and over his shadow, he is stepped across (the tub does its own centring).
  const restStyle = station === "tempering" && !soak ? { ...extra.restStyle, transform: `translate3d(22px, 0, 0) ${extra.restStyle?.transform ?? ""}` } : extra.restStyle;
  const resting = (!job || soak) && !!extra.rest;
  // The breather and the work stance cross-fade as an order ends or starts. With the Web Animations API, not a CSS
  // transition: a running transition outranks every animation, so the held-up piece could not hide them meanwhile.
  const wasResting = useRef(resting);
  useEffect(() => {
    if (wasResting.current === resting || reduced) return;
    wasResting.current = resting;
    // The beat's swing stops where it is (else its action stance stayed up over the breather for a moment).
    poseRefB.current?.getAnimations().forEach((a) => a.cancel());
    // Holding up the last piece: it already hands over to the right stance as it ends.
    if (performance.now() < holdUntil.current) return;
    poseRefA.current?.getAnimations().forEach((a) => a.cancel());
    play(poseRefA.current, [{ opacity: resting ? 1 : 0 }, { opacity: resting ? 0 : 1 }], { duration: 500, easing: "ease-in-out" });
    play(poseRefRest.current, [{ opacity: resting ? 0 : 1 }, { opacity: resting ? 1 : 0 }], { duration: 500, easing: "ease-in-out" });
  }, [resting, reduced]);
  const HERO_LEFT: Record<string, string> = { cooking: "24%", alchemy: "20%", forge: "18%", scribe: "26%", tempering: "calc(50% - 40px)" };

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", !job && "cs-resting", station === "tempering" && "cs-temper", className)} aria-hidden="true">
      <div ref={world} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky cs-sky" style={{ left: 0, width: "100%", backgroundImage: backdrop ? `url(${backdrop})` : undefined, ...BACKDROP_FRAME[station] }} />
        </div>
        <div className="hs-wash cs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        {/* Warm light from the fire or furnace */}
        {station !== "scribe" && (station !== "tempering" || theme.kind === "fire") && <div className="cs-warm absolute inset-0" />}
        <div className="hs-groundline absolute inset-x-0" />
        {/* The chamber: dim at the edges, a pool of lamplight on the floor where you stand. */}
        {station === "tempering" && (
          <>
            <div className="tm-vignette absolute inset-0" />
            <div className="tm-pool absolute" style={{ ["--tm-t" as string]: theme.kind === "rest" || theme.kind === "scrub" || theme.kind === "tub" || theme.kind === "drum" ? "#ffd9a0" : theme.light }} />
          </>
        )}

        <div ref={spot} data-craft-spot={station} className="absolute z-[1]" style={{ ...SPOT[station], transformOrigin: "50% 100%" }}>
          {stationArt && painted ? (
            // A painted station: the picture, with live fire, the brew's glow, the hot ingot or the paper's glow on
            // top, so the scene keeps its fire, sparks and flourishes.
            <>
              <img src={stationArt} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
              {painted.fires.map((b, i) => (
                <div key={i} ref={(el) => void (fires.current[i] = el)} className={cx("cs-pfire absolute", b.arch && "cs-pfire-arch")} style={{ ...pct(b), transformOrigin: "50% 100%" }}>
                  <i />
                  <i />
                  <i />
                  <b />
                  <b />
                </div>
              ))}
              {painted.glow && (
                <div
                  ref={(el) => {
                    if (station === "alchemy") brew.current = el as unknown as SVGEllipseElement;
                    else if (station === "forge") ingot.current = el as unknown as SVGGElement;
                    else if (station === "scribe") paper.current = el as unknown as SVGGElement;
                  }}
                  className="cs-painted-glow absolute rounded-full"
                  style={{ ...pct(painted.glow), ["--glow" as string]: painted.glow.color, opacity: station === "scribe" ? 0 : undefined }}
                />
              )}
              {station === "scribe" && (
                // The talisman's script lights up stroke by stroke as you write (the beat draws the next one), in
                // gold over the painted paper; a finished sheet flashes and the script fades for the next.
                <svg viewBox="0 0 40 60" className="cs-script pointer-events-none absolute" style={{ left: "45%", top: "26%", width: "22%", height: "31%", transform: "skewY(-4deg)" }} aria-hidden="true">
                  {[
                    "M10 8 L30 8",
                    "M20 8 L20 30",
                    "M8 18 C14 16 26 16 32 19",
                    "M12 30 C16 36 24 36 28 30",
                    "M20 36 L20 52",
                    "M10 44 L30 44",
                    "M12 52 C18 49 22 55 29 51",
                  ].map((d, i) => (
                    <path key={i} ref={(el) => void (strokes.current[i] = el)} d={d} pathLength={1} fill="none" stroke="#fff0b8" strokeWidth="3.6" strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
                  ))}
                </svg>
              )}
              {station === "cooking" &&
                ["#7fbf5a", "#e8a050", "#d8d0b8", "#c0503a", "#9ad070"].map((c, i) => (
                  <span
                    key={i}
                    ref={(el) => void (bits.current[i] = el)}
                    className="absolute h-[8px] w-[9px] rounded-[3px] opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                    style={{ left: `${(painted.hot.x - 0.03 + i * 0.015) * 100}%`, top: `${(painted.hot.y + 0.02) * 100}%`, background: c }}
                  />
                ))}
            </>
          ) : station === "cooking" ? (
            <Stove wokRef={(el) => void (wok.current = el)} flameRef={(el) => void (flame.current = el)} foodRef={(i, el) => void (food.current[i] = el)} />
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
            <div
              className="cs-steam pointer-events-none absolute left-1/2 top-[18%]"
              style={painted?.steam ? { left: `${painted.steam.x * 100}%`, top: `${painted.steam.y * 100}%` } : undefined}
            >
              <i />
              <i />
              <i />
            </div>
          )}
        </div>

        {/* The companion working beside you (game/workTogether.ts), a step behind */}
        {mateFigure && (
          <div className="pointer-events-none absolute z-[1]" style={{ left: `calc(${HERO_LEFT[station]} - 58px)`, bottom: 14 }}>
            <div className="hs-shadow" style={{ width: 52 }} />
            <div className="hs-idle" style={{ animationDelay: "-1.1s" }}>
              {matePoses ? (
                <div className="relative" style={{ height: 104, width: 104 * 0.8 }}>
                  <img ref={mateRefA} src={matePoses[0]} alt={mate?.name ?? ""} decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                  <img ref={mateRefB} src={matePoses[1]} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />
                </div>
              ) : (
                <img src={mateFigure} alt={mate?.name ?? ""} decoding="async" className="object-contain object-bottom" style={{ height: 100, width: 80 }} />
              )}
            </div>
          </div>
        )}

        {/* You */}
        <div className={cx("absolute z-[2]", soak && "overflow-hidden")} style={soak ? { left: 0, right: 0, top: 0, bottom: SOAK.clip } : { left: HERO_LEFT[station], bottom: 8 }}>
         <div style={soak ? { position: "absolute", left: HERO_LEFT[station], bottom: 8 - SOAK.clip, transform: `translate3d(${SOAK.dx}px, ${SOAK.sink}px, 0) scale(${SOAK.scale})`, transformOrigin: "50% 100%" } : undefined}>
          <div className="hs-shadow" style={{ width: station === "tempering" ? 88 : 70 }} />
          <div ref={hero} style={{ transformOrigin: "50% 100%" }}>
            <div className="hs-idle">
              {poseA ? (
                <div className="relative" style={{ height: 124, width: 124 * 0.8 }}>
                  <img ref={poseRefA} src={poseA} alt="" decoding="async" className={cx("absolute inset-0 h-full w-full object-contain object-bottom", resting && "opacity-0")} />
                  {poseB && <img ref={poseRefB} src={poseB} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
                  {extra.rest && <img ref={poseRefRest} src={extra.rest} alt="" decoding="async" className={cx("absolute inset-0 h-full w-full object-contain object-bottom", !resting && "opacity-0")} style={restStyle} />}
                  {extra.yield && <img ref={poseRefYield} src={extra.yield} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" style={extra.yieldStyle} />}
                  {station === "tempering" && <div ref={(el) => void (temper.current.aura = el)} className="tm-aura absolute inset-0" style={soak ? { transform: "translate3d(-24%, -12%, 0)" } : undefined} />}
                </div>
              ) : (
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
              )}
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
        </div>

        {station === "tempering" && (
          <div className="pointer-events-none absolute z-[2]" style={{ left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 }}>
            <TemperFront theme={theme} refs={temper} />
          </div>
        )}

        {/* Your spirit pet of this craft keeps watch from the corner (as on the meditation card) */}
        <SpiritPetFigure
          game={game}
          skill={STATION_SKILL[station]}
          className="z-[2]"
          style={PET_CORNER}
          size={44}
        />

        <div ref={fx} className="gs-fx pointer-events-none absolute inset-0 z-[3]" />
      </div>
    </div>
  );
};
