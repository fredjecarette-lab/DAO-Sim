import React, { memo, useEffect, useId, useRef } from "react";
import { tapThen } from "../ui/tapThen";
import { BUILDINGS } from "../../data/gameData";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { BUILDING_MAP_NAME, BUILDING_SHORT_NAME, BUILDING_WORKS_UNBUILT } from "../../data/sectBuildings";
import { Companion, SectStyleId } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { smallArt } from "../../utils/smallArt";
import { BuildingVectorIcon } from "../InteractiveSectMap";
import { InkIcon, cx } from "../ui";
import { MountainCalligraphy, MountainPainting, MAP_H, MAP_W, PAINT_THEMES } from "./mountainPainting";
import { BakedSvg } from "../ui/bakedSvg";
import { artFor } from "../../data/artRegistry";
import { MapAmbience } from "../ui/MapAmbience";
import "./mountainSectMap.css";

interface MountainSectMapProps {
  sectStyle: SectStyleId;
  buildings: Record<string, number>;
  companions: Companion[];
  arrivedVisitorsCount: number;
  /** Buildings whose next upgrade is affordable (jade 升 seal on the plaque). */
  upgradeReady: Record<string, boolean>;
  /** Building currently under construction (gold 工 seal on the plaque). */
  /** The halls under the builders, joined by commas. */
  constructing: string;
  /** Halls with an empty desk that could be working (ids joined by commas: a small 閒 seal on the medal). */
  idle?: string;
  /** Halls waiting for the builders, in order (ids joined by commas: their place on the medal). */
  queued?: string;
  /** Tapping a building opens its own screen. */
  onOpenBuilding: (buildingId: string) => void;
  /** Opens the Sect style picker (small button under the map). */
  onOpenStyle?: () => void;
  /** Halls the story hasn't reached yet (a story-led game): left off the mountain. */
  hidden?: ReadonlySet<string>;
  /** The Hall of the Sovereign (restored with Chapter III): audiences waiting, and what tapping it opens. */
  throne?: { waiting: number; onOpen: () => void } | null;
}

/**
 * Fixed spots on the mountain (painting units, viewBox 1000 x 1460): the centre of each
 * building's medallion. Three columns (left slope, central stair spine, right slope) with
 * rows staggered so medallions + plaques never collide, even at 328px wide.
 */
export const MOUNTAIN_SPOTS: Record<string, { x: number; y: number }> = {
  scripture_tower: { x: 500, y: 262 },
  shadow_hall: { x: 178, y: 410 },
  jade_pavilion: { x: 826, y: 400 },
  alchemy_hall: { x: 484, y: 668 },
  talisman_pavilion: { x: 158, y: 720 },
  spirit_vein: { x: 848, y: 712 },
  herb_terrace: { x: 172, y: 1030 },
  artifact_forge: { x: 830, y: 1024 },
  martial_arena: { x: 190, y: 1338 },
  grand_gate: { x: 500, y: 1350 },
  spirit_kitchen: { x: 814, y: 1332 },
};

/** The Hall of the Sovereign (game/throne.ts): Cloudpeak's old main hall, on the central stair. */
export const THRONE_SPOT = { x: 500, y: 1000 };
/** Its painting on the medallion until throne/hall is painted. */
export const THRONE_FALLBACK_ART = "/src/assets/images/bldg_pavilion_grand_1794998418477.webp";


/**
 * Where recruited companions stroll (decorative): routes traced along the painted stairs and bridges (painting
 * units, 1000 wide; every sect style shares the layout). Each walks its route at a walking pace, pauses at the
 * end, and walks back. Two routes take a second walker half a round behind. They stay clear of halls and plaques.
 */
type Pt = readonly [number, number];
const ROUTE_CENTRAL: Pt[] = [[530, 955], [515, 990], [485, 1030], [450, 1062], [432, 1100], [452, 1132], [490, 1150]];
const ROUTE_WEST: Pt[] = [[380, 358], [335, 381], [345, 410], [330, 445], [370, 480], [405, 497], [455, 520], [500, 512], [545, 522]];
export const STROLL_ROUTES: { pts: Pt[]; phase: number }[] = [
  { pts: ROUTE_CENTRAL, phase: 0 },
  { pts: [[625, 722], [652, 748], [620, 795], [595, 820], [570, 835], [530, 855], [500, 870]], phase: 0.3 },
  { pts: ROUTE_WEST, phase: 0.1 },
  { pts: [[675, 537], [700, 510], [722, 480]], phase: 0.6 },
  { pts: [[512, 1168], [532, 1200], [540, 1212]], phase: 0.2 },
  { pts: [[615, 560], [640, 585], [658, 605]], phase: 0.8 },
  { pts: ROUTE_CENTRAL, phase: 0.5 },
  { pts: ROUTE_WEST, phase: 0.6 },
];
/** Painting units walked per second, and the pause at each end. */
const WALK_SPEED = 9;
const WALK_PAUSE_MS = 3200;

/**
 * One companion's walk along a route, as a single looping compositor animation (transform only). Distances are
 * in container units of the map (1 painting unit = 0.1cqw), so the walk scales with the map and never needs JS
 * per frame.
 */
function walkRoute(el: HTMLElement, pts: Pt[], phase: number): Animation | null {
  if (typeof el.animate !== "function" || pts.length < 2) return null;
  const [x0, y0] = pts[0];
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const len = seg.reduce((a, b) => a + b, 0);
  const walkMs = (len / WALK_SPEED) * 1000;
  const total = 2 * walkMs + 2 * WALK_PAUSE_MS;
  const at = (p: Pt) => `translate3d(${((p[0] - x0) / 10).toFixed(2)}cqw, ${((p[1] - y0) / 10).toFixed(2)}cqw, 0)`;
  const frames: Keyframe[] = [];
  // Out (after a pause at the start), pause at the end, and back.
  frames.push({ transform: at(pts[0]), offset: 0 });
  let t = WALK_PAUSE_MS;
  frames.push({ transform: at(pts[0]), offset: t / total });
  pts.slice(1).forEach((p, i) => {
    t += (seg[i] / len) * walkMs;
    frames.push({ transform: at(p), offset: Math.min(1, t / total) });
  });
  t += WALK_PAUSE_MS;
  frames.push({ transform: at(pts[pts.length - 1]), offset: t / total });
  for (let i = pts.length - 2; i >= 0; i--) {
    t += (seg[i] / len) * walkMs;
    frames.push({ transform: at(pts[i]), offset: Math.min(1, t / total) });
  }
  frames[frames.length - 1].offset = 1;
  const anim = el.animate(frames, { duration: total, iterations: Infinity, easing: "linear" });
  anim.currentTime = phase * total;
  return anim;
}

const StrollWalker: React.FC<{ route: (typeof STROLL_ROUTES)[number]; delay: number; portrait: string; ring: string }> = ({ route, delay, portrait, ring }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const a = walkRoute(el, route.pts, route.phase);
    return () => a?.cancel();
  }, [route]);
  const [x, y] = route.pts[0];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute z-10 h-0 w-0"
      style={{ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%`, willChange: "transform" }}
    >
      {/* They fade in a moment after the map (playtest: the map first, the strollers can follow), and step as they walk. */}
      <div className="msm-step">
        <div
          className="msm-stroll-in -ml-[11px] -mt-[11px] h-[22px] w-[22px] overflow-hidden rounded-full sm:-ml-[13px] sm:-mt-[13px] sm:h-[26px] sm:w-[26px]"
          style={{ animationDelay: `${delay}ms`, boxShadow: ring }}
        >
          <DaoImg src={portrait} alt="" fetchPriority="low" className="h-full w-full object-cover object-top" />
        </div>
      </div>
    </div>
  );
};

/** Base medallion size: follows the map width (cqw), clamped for phones and tablets. */
const MEDAL_BASE = "clamp(56px, 19cqw, 74px)";

type Tier = "ruins" | "dormant" | "restored" | "grand" | "exalted" | "sovereign";


/** Brushed ink-wash medallion masks, baked from the original turbulence filter (scripts/bake-art.mjs). */
const BAKED_MASKS = import.meta.glob("../../art/masks/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

/** Soft, irregular medallion edge: the baked image, or a vector fallback for seeds that weren't baked. */
function brushMask(seed: number): string {
  const baked = BAKED_MASKS[`../../art/masks/medallion-${seed}.webp`];
  if (baked) return `url("${baked}")`;
  const pts: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    const wobble = Math.sin(a * 3 + seed) * 1.6 + Math.cos(a * 5 - seed * 0.7) * 1.1;
    const r = 42 + wobble;
    const x = (50 + Math.cos(a) * r).toFixed(1);
    const y = (50 + Math.sin(a) * r).toFixed(1);
    pts.push(`${i === 0 ? "M" : "L"}${x} ${y}`);
  }
  const d = `${pts.join(" ")} Z`;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>` +
    `<path d='${d}' fill='black'/></svg>`;
  return `url("data:image/svg+xml;utf8,${svg.replace(/</g, "%3C").replace(/>/g, "%3E").replace(/'/g, "%27")}")`;
}

const STATUS_SEAL =
  "font-seal grid h-[19px] w-[19px] place-items-center rounded-[3px] text-[12.5px] leading-none text-[#fffdf8] shadow-[0_0_0_1.5px_rgba(252,251,248,0.9),0_2px_4px_rgba(10,10,14,0.35)]";

/** Brush ring around the medallion: dashed for ruins, ensō for restored, gold for grand. */
const MedalRing: React.FC<{ tier: Tier; ink: string }> = ({ tier, ink }) => (
  <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
    {tier === "ruins" || tier === "dormant" ? (
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke={ink}
        strokeWidth="1.6"
        strokeDasharray="2.5 5"
        strokeLinecap="round"
        opacity={tier === "ruins" ? 0.45 : 0.6}
      />
    ) : (
      <>
        {/* ensō: one open brush circle, heavier where the brush lands */}
        <path d="M 73 10.2 A 46 46 0 1 1 58 4.7" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
        <path d="M 73 10.2 A 46 46 0 0 1 95.3 42" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <path d="M 12 74 A 46 46 0 0 0 34 93.2" fill="none" stroke={ink} strokeWidth="3.2" strokeLinecap="round" opacity="0.5" />
        {(tier === "grand" || tier === "exalted" || tier === "sovereign") && (
          <>
            <circle cx="50" cy="50" r="49.6" fill="none" style={{ stroke: "var(--gold-2, #d6bc7c)" }} strokeWidth={tier === "grand" ? 1.3 : 2} />
            <circle cx="50" cy="0.4" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
            <circle cx="50" cy="99.6" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
          </>
        )}
        {/* Lv.7: a second, jade ring and side studs; Lv.10: four gold studs and a vermilion inner line. */}
        {(tier === "exalted" || tier === "sovereign") && (
          <>
            <circle cx="50" cy="50" r="53" fill="none" style={{ stroke: "var(--jade, #2f7d62)" }} strokeWidth="1.2" opacity="0.85" />
            <circle cx="0.4" cy="50" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
            <circle cx="99.6" cy="50" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
          </>
        )}
        {tier === "sovereign" && (
          <>
            <circle cx="50" cy="50" r="47.4" fill="none" style={{ stroke: "var(--vermilion, #a8322a)" }} strokeWidth="1" opacity="0.8" />
            {[45, 135, 225, 315].map((a) => (
              <rect
                key={a}
                x={50 + 53 * Math.cos((a * Math.PI) / 180) - 2.2}
                y={50 + 53 * Math.sin((a * Math.PI) / 180) - 2.2}
                width="4.4"
                height="4.4"
                transform={`rotate(45 ${50 + 53 * Math.cos((a * Math.PI) / 180)} ${50 + 53 * Math.sin((a * Math.PI) / 180)})`}
                style={{ fill: "var(--gold-2, #d6bc7c)" }}
              />
            ))}
          </>
        )}
      </>
    )}
  </svg>
);

/**
 * Slow valley mist drifting between the terraces: soft gradient bands moved with transform only
 * (compositor work, nothing repainted), still under reduced motion.
 */
const MIST_BANDS = [
  { top: "30%", h: "9%", cls: "msm-mist-a", o: 0.55 },
  { top: "56%", h: "11%", cls: "msm-mist-b", o: 0.5 },
  { top: "80%", h: "10%", cls: "msm-mist-a", o: 0.45 },
];
const ValleyMist: React.FC<{ paper: string }> = memo(({ paper }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
    {MIST_BANDS.map((b, i) => (
      <div
        key={i}
        className={`msm-mist ${b.cls}`}
        style={{
          top: b.top,
          height: b.h,
          opacity: b.o,
          animationDelay: `${-i * 13}s`,
          background: `radial-gradient(ellipse 22% 50% at 20% 50%, ${paper}cc 0%, ${paper}00 100%), radial-gradient(ellipse 26% 45% at 58% 55%, ${paper}b0 0%, ${paper}00 100%), radial-gradient(ellipse 20% 50% at 88% 45%, ${paper}c0 0%, ${paper}00 100%)`,
        }}
      />
    ))}
  </div>
));

/** Gold stardust halo for Lv.8+ (very gentle twinkle, static under reduced motion). */
const StardustHalo: React.FC = () => {
  const stars = [
    { a: -128, r: 58, s: 1.1, d: 0 },
    { a: -52, r: 61, s: 0.8, d: 1.1 },
    { a: 8, r: 60, s: 0.95, d: 2.2 },
    { a: 154, r: 59, s: 0.75, d: 0.6 },
    { a: 196, r: 57, s: 0.9, d: 1.7 },
  ];
  return (
    <>
      <span
        aria-hidden="true"
        className="msm-halo pointer-events-none absolute -inset-[24%] rounded-full"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(214,188,124,0.55) 0%, rgba(214,188,124,0.28) 55%, rgba(214,188,124,0) 100%)",
        }}
      />
      {/* The stars twinkle together as one layer (an animation on each SVG star repainted the map every frame). */}
      <svg viewBox="0 0 100 100" className="msm-twinkle-group pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {stars.map((st, i) => {
          const x = 50 + st.r * Math.cos((st.a * Math.PI) / 180);
          const y = 50 + st.r * Math.sin((st.a * Math.PI) / 180);
          const k = 4.2 * st.s;
          return (
            <path
              key={i}
              style={{ fill: "var(--gold, #a8853a)" }}
              d={`M ${x} ${y - k} Q ${x + k * 0.18} ${y - k * 0.18} ${x + k} ${y} Q ${x + k * 0.18} ${y + k * 0.18} ${x} ${
                y + k
              } Q ${x - k * 0.18} ${y + k * 0.18} ${x - k} ${y} Q ${x - k * 0.18} ${y - k * 0.18} ${x} ${y - k} Z`}
            />
          );
        })}
      </svg>
    </>
  );
};

/**
 * The map redraws only when something on it changes. The game ticks every second and the parent
 * builds a new upgradeReady object and new callbacks each time, which made the memo useless and the
 * map re-render every tick (playtest: the sect map felt slow and glitchy). Callbacks only open a
 * hall or the style sheet, so their identity is ignored.
 */
function sameSectMap(a: MountainSectMapProps, b: MountainSectMapProps): boolean {
  if (a.sectStyle !== b.sectStyle || a.buildings !== b.buildings) return false;
  if (a.arrivedVisitorsCount !== b.arrivedVisitorsCount || a.constructing !== b.constructing) return false;
  if (a.idle !== b.idle || a.queued !== b.queued) return false;
  if (Boolean(a.throne) !== Boolean(b.throne) || a.throne?.waiting !== b.throne?.waiting) return false;
  if ([...(a.hidden ?? [])].join() !== [...(b.hidden ?? [])].join()) return false;
  const strollKey = (cs: MountainSectMapProps["companions"]) =>
    cs.filter((c) => c.recruited && !c.staysInDomain).map((c) => `${c.id}:${c.portraitUrl}`).join("|");
  if (a.companions !== b.companions && strollKey(a.companions) !== strollKey(b.companions)) return false;
  const ra = a.upgradeReady ?? {};
  const rb = b.upgradeReady ?? {};
  const keys = new Set([...Object.keys(ra), ...Object.keys(rb)]);
  for (const k of keys) if (Boolean((ra as Record<string, unknown>)[k]) !== Boolean((rb as Record<string, unknown>)[k])) return false;
  return true;
}

export const MountainSectMap: React.FC<MountainSectMapProps> = memo(({
  sectStyle,
  buildings,
  companions,
  arrivedVisitorsCount,
  upgradeReady,
  constructing: underBuilders,
  idle,
  queued,
  onOpenBuilding,
  onOpenStyle,
  throne,
  hidden,
}) => {
  const idleHalls = idle ? idle.split(",") : [];
  const queuedHalls = queued ? queued.split(",") : [];
  const theme = PAINT_THEMES[sectStyle] ?? PAINT_THEMES.inkwash;
  const paintedSect = artFor("maps", `sect_${sectStyle}`) ?? artFor("maps", "sect");
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const strolling = companions.filter((c) => c.recruited && !c.staysInDomain).slice(0, STROLL_ROUTES.length);

  // Lower halls are drawn last so their seals sit above anything behind them.
  const halls = BUILDINGS.filter((b) => MOUNTAIN_SPOTS[b.id] && !hidden?.has(b.id)).sort(
    (a, b) => MOUNTAIN_SPOTS[a.id].y - MOUNTAIN_SPOTS[b.id].y
  );

  return (
    <div>
      <div
        data-sect-map=""
        className="msm-root relative w-full select-none overflow-hidden"
        style={{ background: theme.paper }}
      >
        {/* The ink-wash painting is baked to an image once (its brush filters never run per frame). */}
        {/* A painted mountain dropped in at src/art/gemini/maps/sect_<style>.webp or sect.webp (same
            1000 × 1560 frame, see docs/art-guides/) replaces the generated one; halls stay on top. */}
        {paintedSect ? (
          <DaoImg src={paintedSect} alt="" aria-hidden="true" draggable={false} loading="eager" className="pointer-events-none block h-auto w-full" />
        ) : (
          <BakedSvg
            cacheKey={`sect:${sectStyle}:${["alchemy_hall", "artifact_forge", "spirit_vein"].map((b) => ((buildings[b] ?? 0) > 0 ? 1 : 0)).join("")}`}
            render={() => <MountainPainting theme={theme} uid="msm" buildings={buildings} />}
            className="pointer-events-none block h-auto w-full"
          />
        )}
        {/* Drifting clouds, stardust and rising motes over the painting (under the halls). */}
        <MapAmbience variant="sect" />
        <MountainCalligraphy theme={theme} />
        <ValleyMist paper={theme.paperHi} />

        {/* Recruited companions strolling the stairs */}
        {strolling.map((comp, idx) => (
          <StrollWalker
            key={comp.id}
            route={STROLL_ROUTES[idx]}
            delay={350 + idx * 140}
            portrait={smallArt(comp.portraitUrl) ?? comp.portraitUrl}
            ring={`0 0 0 1.5px ${theme.paperHi}, 0 0 0 2.5px var(--gold-2, #d6bc7c), 0 2px 4px rgba(10,10,14,0.3)`}
          />
        ))}

        {/* The eleven halls */}
        {halls.map((b, i) => {
          const spot = MOUNTAIN_SPOTS[b.id];
          const lvl = buildings[b.id] ?? 0;
          const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id);
          const tier: Tier = lvl <= 0 ? (usable ? "dormant" : "ruins") : lvl >= 10 ? "sovereign" : lvl >= 7 ? "exalted" : lvl >= 4 ? "grand" : "restored";
          const constructing = underBuilders.split(",").includes(b.id);
          const affordable = Boolean(upgradeReady[b.id]) && !constructing;
          const maxed = lvl >= b.maxLevel;
          const stardust = lvl >= 8;
          const visitors = b.id === "grand_gate" ? arrivedVisitorsCount : 0;
          const name = BUILDING_MAP_NAME[b.id] ?? BUILDING_SHORT_NAME[b.id] ?? b.name;
          const art = getBuildingStageArt(b.id, lvl);
          const scale = tier === "ruins" ? 0.86 : tier === "dormant" ? 0.92 : tier === "sovereign" ? 1.16 : tier === "exalted" ? 1.13 : tier === "grand" ? 1.1 : 1;
          const medal = `calc(${MEDAL_BASE} * ${scale})`;
          const imgFilter =
            [art.imageFilter, tier === "ruins" ? "grayscale(1) contrast(0.92) brightness(1.06)" : tier === "dormant" ? "grayscale(0.55) contrast(0.95)" : ""]
              .filter(Boolean)
              .join(" ") || undefined;
          const place = constructing ? 0 : queuedHalls.indexOf(b.id) + 1;
          const deskIdle = idleHalls.includes(b.id);
          const status = `${constructing ? ", restoring" : affordable ? ", upgrade available" : place > 0 ? `, ${place} in the builders' queue` : ""}${deskIdle ? ", a desk stands idle" : ""}`;
          const visitorText = visitors > 0 ? `, ${visitors} visitor${visitors > 1 ? "s" : ""} waiting` : "";

          return (
            <button
              key={b.id}
              type="button"
              data-hall={b.id}
              onClick={(e) => tapThen(e.currentTarget, () => onOpenBuilding(b.id))}
              aria-label={`${b.name}, ${usable ? `level ${lvl}${maxed ? " (max)" : ""}` : "in ruins"}${status}${visitorText}`}
              className="msm-btn group absolute z-20 flex min-h-[48px] min-w-[48px] flex-col items-center rounded-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold,#a8853a)] focus-visible:ring-offset-2"
              style={
                {
                  left: `${(spot.x / MAP_W) * 100}%`,
                  top: `${(spot.y / MAP_H) * 100}%`,
                  transform: `translate(-50%, calc(${medal} / -2))`,
                  touchAction: "manipulation",
                  WebkitTapHighlightColor: "transparent",
                  "--tw-ring-offset-color": theme.paper,
                } as React.CSSProperties
              }
            >
              <span className="msm-medal relative block shrink-0" style={{ width: medal, height: medal }}>
                {/* paper glow that lifts the vignette off the painting */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[12%] rounded-full"
                  style={{
                    background: `radial-gradient(circle closest-side, ${theme.paperHi} 62%, ${theme.paperHi}00 100%)`,
                    opacity: tier === "ruins" ? 0.75 : 0.95,
                  }}
                />
                {stardust && <StardustHalo />}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block overflow-hidden rounded-full"
                  style={{
                    WebkitMaskImage: brushMask(3 + i * 7),
                    maskImage: brushMask(3 + i * 7),
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    opacity: tier === "ruins" ? 0.82 : 1,
                  }}
                >
                  <DaoImg
                    src={smallArt(art.imageUrl) ?? art.imageUrl}
                    alt=""
                    draggable={false}
                    loading="eager"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: art.objectPosition ?? "center", filter: imgFilter }}
                    fallback={
                      <span className="grid h-full w-full place-items-center" style={{ background: theme.paperHi }}>
                        <BuildingVectorIcon
                          buildingId={b.id}
                          roofAccent={theme.accent}
                          dimmed={tier === "ruins"}
                          className={cx("h-[72%] w-[72%]", tier === "ruins" && "grayscale")}
                        />
                      </span>
                    }
                  />
                </span>
                <MedalRing tier={tier} ink={theme.ink} />

                {maxed && (
                  <span
                    role="img"
                    data-badge=""
                    aria-label="Max level"
                    className="font-seal absolute left-1/2 top-0 grid h-[18px] w-[18px] -translate-x-1/2 -translate-y-[28%] place-items-center rounded-[3px] text-[12px] leading-none text-[#fffdf8] shadow-[0_0_0_1.5px_rgba(252,251,248,0.95),0_0_8px_rgba(214,188,124,0.9)]"
                    style={{ background: "linear-gradient(160deg, var(--gold-2, #d6bc7c), var(--gold, #a8853a))" }}
                  >
                    極
                  </span>
                )}
                {(constructing || affordable) && (
                  <span className="absolute right-[-3px] top-[-1px]">
                    {constructing ? (
                      <span data-badge="" role="img" aria-label="Restoring" className={STATUS_SEAL} style={{ background: "var(--gold, #a8853a)" }}>
                        工
                      </span>
                    ) : (
                      <span
                        role="img"
                        data-badge=""
                        aria-label="Upgrade available"
                        className={cx(STATUS_SEAL, "msm-pulse")}
                        style={{ background: "var(--jade, #2f7d62)" }}
                      >
                        升
                      </span>
                    )}
                  </span>
                )}
                {!constructing && !affordable && place > 0 && (
                  <span
                    aria-hidden="true"
                    data-badge=""
                    className="absolute right-[-3px] top-[-1px] grid h-[19px] min-w-[19px] place-items-center rounded-[3px] px-[3px] text-[10.5px] font-bold tabular-nums leading-none text-[#fffdf8] shadow-[0_0_0_1.5px_rgba(252,251,248,0.9),0_2px_4px_rgba(10,10,14,0.35)]"
                    style={{ background: "#5b5a63" }}
                  >
                    {place}
                  </span>
                )}
                {deskIdle && visitors === 0 && (
                  <span aria-hidden="true" data-badge="" className={cx(STATUS_SEAL, "absolute left-[-3px] top-[-1px]")} style={{ background: "#2b2b33" }}>
                    閒
                  </span>
                )}
                {visitors > 0 && (
                  <span
                    aria-hidden="true"
                    data-badge=""
                    className="absolute left-[-4px] top-[-1px] grid h-[19px] min-w-[19px] place-items-center rounded-full px-1 text-[10.5px] font-bold tabular-nums leading-none text-white shadow-[0_0_0_1.5px_rgba(252,251,248,0.95),0_2px_4px_rgba(10,10,14,0.35)]"
                    style={{ background: "var(--vermilion, #a8322a)" }}
                  >
                    {visitors > 99 ? "99+" : visitors}
                  </span>
                )}
              </span>

              {/* Brush plaque: black ink + gold hairline (restored), white paper (ruins) */}
              <span
                className="relative -mt-[5px] flex flex-col items-center whitespace-nowrap rounded-[4px] px-[7px] pb-[3px] pt-[3px] leading-none"
                style={
                  tier === "ruins"
                    ? {
                        background: theme.paperHi,
                        color: "#43434b",
                        boxShadow: `0 0 0 1px rgba(21,21,26,0.28), 0 2px 5px -2px rgba(10,10,14,0.35)`,
                      }
                    : {
                        // Fixed colours: the painting is the same in both themes (the dark theme inverts --ink and
                        // --paper-4, which turned the plaques cream with faint gold levels).
                        background: "#15151a",
                        color: "#fcfbf8",
                        boxShadow:
                          "0 0 0 1px var(--gold-2, #d6bc7c), inset 0 0 0 2px #15151a, inset 0 0 0 2.6px rgba(214,188,124,0.35), 0 3px 6px -2px rgba(10,10,14,0.5)",
                      }
                }
              >
                <span className="font-heading font-bold tracking-[0.02em]" style={{ fontSize: "clamp(10.5px, 3.2cqw, 12.5px)" }}>
                  {name}
                </span>
                <span
                  className="mt-[2px] flex items-center gap-[2px] font-bold tabular-nums"
                  style={{
                    fontSize: "clamp(9px, 2.8cqw, 10.5px)",
                    color: tier === "ruins" ? "#7b7a82" : "#d6bc7c",
                  }}
                >
                  {usable ? (
                    <>
                      {maxed ? "Lv.MAX" : `Lv.${lvl}`}
                    </>
                  ) : (
                    <>
                      <InkIcon name="lock" size={9} />
                      Ruins
                    </>
                  )}
                </span>
              </span>
            </button>
          );
        })}
        {throne && <ThroneMedal waiting={throne.waiting} onOpen={throne.onOpen} paperHi={theme.paperHi} paper={theme.paper} ink={theme.ink} />}
      </div>

      {/* Toolbar under the painting: style + hint (no zoom: the map is part of the page) */}
      <div className="flex items-center gap-2 px-2 py-0.5">
        {onOpenStyle && (
          <button
            type="button"
            onClick={onOpenStyle}
            aria-label="Sect style"
            className="pressable flex min-h-[44px] shrink-0 items-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold,#a8853a)]"
          >
            <span className="flex h-8 items-center gap-1.5 rounded-full border border-ink/25 bg-paper-4/70 px-2.5 text-[12px] font-semibold text-ink-2">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/25"
                style={{ background: `linear-gradient(135deg, ${theme.paper} 0 45%, ${theme.wash} 45% 72%, ${theme.accent} 72% 100%)` }}
              />
              Style
            </span>
          </button>
        )}
        <span className={cx("sleek-hide min-w-0 flex-1 truncate text-[11.5px] text-ink-3", onOpenStyle ? "text-right pr-1" : "text-center")}>
          Tap a hall to visit it
        </span>
      </div>
    </div>
  );
}, sameSectMap);

/** The Hall of the Sovereign's medallion: drawn like a restored hall, with the audiences waiting as its badge. */
const ThroneMedal: React.FC<{ waiting: number; onOpen: () => void; paperHi: string; paper: string; ink: string }> = ({ waiting, onOpen, paperHi, paper, ink }) => {
  const art = artFor("throne", "hall", true) ?? smallArt(THRONE_FALLBACK_ART) ?? THRONE_FALLBACK_ART;
  const medal = `calc(${MEDAL_BASE} * 1.04)`;
  return (
    <button
      type="button"
      data-hall="throne"
      onClick={(e) => tapThen(e.currentTarget, onOpen)}
      aria-label={`Hall of the Sovereign${waiting > 0 ? `, ${waiting} ${waiting === 1 ? "audience" : "audiences"} waiting` : ""}`}
      className="msm-btn group absolute z-20 flex min-h-[48px] min-w-[48px] flex-col items-center rounded-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold,#a8853a)] focus-visible:ring-offset-2"
      style={
        {
          left: `${(THRONE_SPOT.x / MAP_W) * 100}%`,
          top: `${(THRONE_SPOT.y / MAP_H) * 100}%`,
          transform: `translate(-50%, calc(${medal} / -2))`,
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
          "--tw-ring-offset-color": paper,
        } as React.CSSProperties
      }
    >
      <span className="msm-medal relative block shrink-0" style={{ width: medal, height: medal }}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[12%] rounded-full"
          style={{ background: `radial-gradient(circle closest-side, ${paperHi} 62%, ${paperHi}00 100%)`, opacity: 0.95 }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 block overflow-hidden rounded-full"
          style={{ WebkitMaskImage: brushMask(80), maskImage: brushMask(80), WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}
        >
          <DaoImg src={art} alt="" draggable={false} loading="eager" className="h-full w-full object-cover" />
        </span>
        <MedalRing tier="grand" ink={ink} />
        {waiting > 0 && (
          <span
            aria-hidden="true"
            data-badge=""
            className="absolute left-[-4px] top-[-1px] grid h-[19px] min-w-[19px] place-items-center rounded-full px-1 text-[10.5px] font-bold tabular-nums leading-none text-white shadow-[0_0_0_1.5px_rgba(252,251,248,0.95),0_2px_4px_rgba(10,10,14,0.35)]"
            style={{ background: "var(--vermilion, #a8322a)" }}
          >
            {waiting}
          </span>
        )}
      </span>
      <span
        className="relative -mt-[5px] flex flex-col items-center whitespace-nowrap rounded-[4px] px-[7px] pb-[3px] pt-[3px] leading-none"
        style={{
          background: "#15151a",
          color: "#fcfbf8",
          boxShadow: "0 0 0 1px var(--gold-2, #d6bc7c), inset 0 0 0 2px #15151a, inset 0 0 0 2.6px rgba(214,188,124,0.35), 0 3px 6px -2px rgba(10,10,14,0.5)",
        }}
      >
        <span className="font-heading font-bold tracking-[0.02em]" style={{ fontSize: "clamp(10.5px, 3.2cqw, 12.5px)" }}>
          Throne
        </span>
        <span className="mt-[2px] font-bold tabular-nums" style={{ fontSize: "clamp(9px, 2.8cqw, 10.5px)", color: "#d6bc7c" }}>
          {waiting > 0 ? `Audience · ${waiting}` : "Court"}
        </span>
      </span>
    </button>
  );
};

export default MountainSectMap;
