// The Herb Terraces, drawn (Sect › Herb Terraces, above the plots): your real beds on two terraces in front
// of the terrace's painting, each at its true growth stage (tilled soil, a seed, a sprout, a growing stem in
// the crop's colour, then the ripe herb itself, swaying and glowing). You walk the rows with a watering can,
// stopping at the beds that are growing and pouring water on them. When you tend the garden every growing
// bed darkens with water and sparkles; when a herb is harvested it springs out of its bed as its own
// illustration, lands with a glint and flies into the loot feed.
// The scene re-renders with the game (about once a second); its own motion is CSS and the Web Animations API.

import React, { useEffect, useRef, useState } from "react";
import type { CropKey, GameState, PlotState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { getGrowthStage, plotOpen, type GrowthStage } from "../../data/garden";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import { Seal, cx } from "../ui";
import { boxIn, dropItems, play, puffs, spawn, removeOnEnd } from "../skills/sceneFx";
import { BedArt, CropPlant } from "./gardenArt";
import { SpiritPetFigure } from "../skills/SpiritPetFigure";
import "../world/huntStage.css";
import "../skills/gatherStage.css";
import "../skills/craftStage.css";
import "./gardenStage.css";

const INK = "#1c1915";
/** Front terrace: plots 0-4 (the first to open); back terrace: plots 5-8. */
const FRONT = [0, 1, 2, 3, 4];
const BACK = [5, 6, 7, 8];

export interface GardenStageProps {
  plots: PlotState[];
  herbs: Partial<Record<CropKey, number>>;
  terraceLevel: number;
  growTimeMult: number;
  heroPortrait?: string;
  /** Your painted cut-out tending the beds; wins over the portrait. */
  figure?: string;
  /** The companion working the beds beside you (their farming pose once painted, else their figure), a step behind. */
  mateFigure?: string;
  /** Your save, for the spirit pet that follows you along the path (when you own the farming one). */
  game?: GameState;
  className?: string;
}

/** One bed: the drawn bed (gardenArt.tsx) and what grows in it, at its stage. */
const Bed: React.FC<{ index: number; plot: PlotState | undefined; stage: GrowthStage; open: boolean; small?: boolean }> = ({ index, plot, stage, open, small }) => {
  const crop = plot?.crop ? CROPS[plot.crop] : null;
  const colour = crop?.color ?? "#6fa860";
  const wet = Boolean(plot?.watered) && stage !== "Empty";
  return (
    <div className={cx("gd-bed relative", small && "gd-bed-small")} data-stage={stage}>
      <BedArt seed={`bed${index}`} open={open} wet={wet} planted={Boolean(plot?.crop)} />
      {open && plot?.crop && stage !== "Empty" && (
        <div className={cx("absolute inset-x-0", stage === "Mature" ? "gd-ripe" : "gd-plant")} style={{ bottom: "22%", height: "92%" }}>
          {stage === "Mature" && <span className="gd-glow" style={{ background: `radial-gradient(closest-side, ${colour}88, transparent)` }} />}
          <svg viewBox="0 0 60 60" className="relative h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <CropPlant crop={plot.crop} colour={colour} stage={stage} seed={`bed${index}`} />
          </svg>
          {stage === "Mature" && <span className="gd-sparkle" style={{ animationDelay: `${(index % 4) * 0.7}s` }} />}
        </div>
      )}
    </div>
  );
};

/** A watering can, tipped as it pours. */
const CAN = (
  <svg viewBox="0 0 40 30" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="gd-can" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1e2226" />
        <stop offset="0.45" stopColor="#4a5258" />
        <stop offset="1" stopColor="#16181c" />
      </linearGradient>
    </defs>
    <path d="M8 10 L26 10 L28 26 L6 26 Z" fill="url(#gd-can)" stroke="#d9b465" strokeOpacity="0.7" strokeWidth="0.6" strokeLinejoin="round" />
    <path d="M7.4 14 L26.6 14 M6.8 22 L27.4 22" stroke="#d9b465" strokeWidth="0.5" opacity="0.6" />
    <path d="M26 16 L38 8" stroke="#2a3034" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M26 16 L38 8" stroke="#d9b465" strokeWidth="0.4" opacity="0.55" />
    <path d="M36 6 L40 10" stroke="#d9b465" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M10 10 Q17 1 24 10" fill="none" stroke="#2a3034" strokeWidth="1.4" />
    <path d="M10 10 Q17 1 24 10" fill="none" stroke="#d9b465" strokeWidth="0.4" opacity="0.6" />
  </svg>
);

export const GardenStage: React.FC<GardenStageProps> = ({ plots, herbs, terraceLevel, growTimeMult, heroPortrait, figure, mateFigure, game, className }) => {
  const now = Date.now();
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);
  const beds = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useRef(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches).current;

  const stageOf = (i: number): GrowthStage => {
    const p = plots[i];
    if (!p) return "Empty";
    const total = p.crop ? Math.max(1000, CROPS[p.crop].time * growTimeMult) : 1;
    return getGrowthStage(p, now, total);
  };
  const backdrop = getBuildingStageArt("herb_terrace", terraceLevel).imageUrl;

  // You walk to a growing bed (front terrace first) and water it, then the next.
  const [at, setAt] = useState(2);
  const live = useRef({ plots, growTimeMult, terraceLevel });
  live.current = { plots, growTimeMult, terraceLevel };
  useEffect(() => {
    let alive = true;
    let timer = 0;
    let visit = 0;
    const step = () => {
      if (!alive) return;
      const { plots: ps } = live.current;
      const growing = FRONT.filter((i) => ps[i]?.crop && plotOpen(i, live.current.terraceLevel));
      if (growing.length && !document.hidden) {
        const i = growing[visit++ % growing.length];
        setAt(i);
        // Pour once you've arrived (the walk is a CSS transition of about 1.4 s).
        timer = window.setTimeout(() => {
          pour(i);
          timer = window.setTimeout(step, 1700);
        }, 1500);
      } else {
        timer = window.setTimeout(step, 2000);
      }
    };
    timer = window.setTimeout(step, 600);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The can tips and water falls on bed i. */
  const pour = (i: number) => {
    const w = world.current;
    if (!w) return;
    if (!reduced) play(canRef.current, [{ transform: "rotate(0deg)" }, { transform: "rotate(28deg)", offset: 0.2 }, { transform: "rotate(28deg)", offset: 0.8 }, { transform: "rotate(0deg)" }], { duration: 1300, easing: "ease-in-out" });
    const c = boxIn(canRef.current, w);
    const b = boxIn(beds.current[i], w);
    for (let k = 0; k < 10; k++) {
      const el = spawn(fx.current, "gd-drop", c.x + c.w * 0.95, c.y + c.h * 0.25);
      if (!el) break;
      const tx = b.x + b.w * (0.3 + Math.random() * 0.4) - (c.x + c.w * 0.95);
      const ty = b.y + b.h * 0.62 - (c.y + c.h * 0.25);
      const a = el.animate(
        [
          { transform: "translate3d(0, 0, 0)", opacity: 0 },
          { transform: `translate3d(${tx * 0.4}px, ${ty * 0.15}px, 0)`, opacity: 1, offset: 0.25, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
          { transform: `translate3d(${tx}px, ${ty}px, 0)`, opacity: 0.9, offset: 0.9 },
          { transform: `translate3d(${tx}px, ${ty}px, 0)`, opacity: 0 },
        ],
        { duration: 620, delay: 200 + k * 80, fill: "backwards" }
      );
      removeOnEnd(a, el);
    }
    play(beds.current[i], [{ transform: "none" }, { transform: "scale(1.04, 0.97)", offset: 0.5 }, { transform: "none" }], { duration: 900, delay: 400, easing: "ease-in-out" });
  };

  // Harvests and tending, read from the game: herbs that rose came from beds that were ripe; beds that
  // were just tended darken and sparkle.
  const prev = useRef({ plots, herbs, stages: plots.map((_, i) => stageOf(i)) });
  useEffect(() => {
    const p = prev.current;
    const stages = plots.map((_, i) => stageOf(i));
    prev.current = { plots, herbs, stages };
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    // Harvest: for each herb that rose, the ripe beds of that crop now cleared or replanted.
    const gained = (Object.keys(herbs) as CropKey[]).filter((k) => (herbs[k] ?? 0) > (p.herbs[k] ?? 0));
    let n = 0;
    for (const k of gained) {
      const amount = (herbs[k] ?? 0) - (p.herbs[k] ?? 0);
      const from = p.plots.map((pl, i) => ({ pl, i })).filter(({ pl, i }) => pl?.crop === k && p.stages[i] === "Mature" && (plots[i]?.crop !== k || stages[i] !== "Mature"));
      const spots = from.length ? from : [{ i: FRONT[0], pl: undefined }];
      spots.slice(0, 4).forEach(({ i }, j) => {
        const b = boxIn(beds.current[i], w);
        const src = resolveItemArt("crop", k).src;
        window.setTimeout(() => {
          puffs(fx.current, b.x + b.w / 2, b.y + b.h * 0.5, "mote", 6, CROPS[k]?.color);
          dropItems({ fx: fx.current, world: w }, [{ src, name: CROPS[k]?.name ?? k, qty: Math.max(1, Math.round(amount / spots.length)) }], { x: b.x + b.w / 2, y: b.y + b.h * 0.4 }, b.y + b.h - 4, j % 2 === 0, true);
        }, n++ * 160);
      });
    }
    // Tending: the beds that just got watered.
    plots.forEach((pl, i) => {
      if (pl?.watered && !p.plots[i]?.watered && pl.crop) {
        const b = boxIn(beds.current[i], w);
        puffs(fx.current, b.x + b.w / 2, b.y + b.h * 0.55, "drop", 8);
        puffs(fx.current, b.x + b.w / 2, b.y + b.h * 0.45, "mote", 3, "#bfe6ff");
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plots, herbs]);

  const bedAt = (i: number, small: boolean) => (
    <div key={i} ref={(el) => void (beds.current[i] = el)} className="relative" style={{ width: small ? 52 : 62, height: small ? 46 : 56, transformOrigin: "50% 100%" }}>
      <Bed index={i} plot={plots[i]} stage={stageOf(i)} open={plotOpen(i, terraceLevel)} small={small} />
    </div>
  );
  // Your place on the path: just behind the bed you tend.
  // Where you stand on the path, as a share of the stage's width: the walkers slide there by transform (a moving `left`
  // re-laid the scene every frame). Their tracks overhang the stage, so it clips rather than hides: a hidden overflow can be
  // scrolled, and a scroll-into-view once slid the whole garden sideways.
  const heroPct = ((FRONT.indexOf(at) + 0.5) / FRONT.length) * 100;
  const heroOff = figure ? 42 : 46;
  const track = (bottom: number, delay?: string): React.CSSProperties => ({ bottom, transform: `translateX(${heroPct}%)`, transitionDelay: delay });

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-clip rounded-md border border-ink/15", className)} aria-hidden="true">
      <div ref={world} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky cs-sky" style={{ left: 0, width: "100%", backgroundImage: `url(${backdrop})`, backgroundSize: "140%", backgroundPosition: "50% 45%" }} />
        </div>
        <div className="hs-wash cs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        {/* The back terrace: a stone retaining wall with its beds on top */}
        <div className="gd-terrace absolute inset-x-0" style={{ bottom: 44, height: 16 }} />
        <div className="absolute inset-x-[6%] flex items-end justify-around" style={{ bottom: 54 }}>
          {BACK.map((i) => bedAt(i, true))}
        </div>
        {/* You, on the path between the terraces */}
        <div className="gd-walker pointer-events-none absolute inset-x-0 z-[2]" style={track(20)}>
        <div className="absolute bottom-0" style={{ left: -heroOff }}>
          <div className="hs-shadow" style={{ width: 54 }} />
          <div ref={heroRef} className={cx("hs-idle", "gd-walk")}>
            {figure ? (
              <div className="relative" style={{ width: 84, height: 105 }}>
                <img src={figure} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
              </div>
            ) : (
            <div className="hs-vignette relative" style={{ width: 62, height: 88 }}>
              {heroPortrait ? (
                <img src={heroPortrait} alt="" decoding="async" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <Seal glyph="主" tone="vermilion" size={30} />
                </div>
              )}
            </div>
            )}
          </div>
          <div className="absolute" style={{ right: figure ? -2 : -14, bottom: figure ? 34 : 26, width: 30, height: 22 }}>
            <div ref={canRef} style={{ width: "100%", height: "100%", transformOrigin: "30% 80%" }}>
              {CAN}
            </div>
          </div>
        </div>
        </div>
        {/* The companion beside you, a step behind on the path */}
        {mateFigure && (
          <div className="gd-walker pointer-events-none absolute inset-x-0 z-[1]" style={track(22, "0.2s")}>
            <div className="absolute bottom-0" style={{ left: -heroOff - 58 }}>
              <div className="hs-shadow" style={{ width: 46 }} />
              <div className="relative" style={{ width: 76, height: 96 }}>
                <img src={mateFigure} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
              </div>
            </div>
          </div>
        )}
        {/* Your spirit pet, hopping along a step behind you */}
        {game && (
          <div className="gd-walker pointer-events-none absolute inset-x-0 z-[2]" style={track(18, "0.35s")}>
            <SpiritPetFigure game={game} skill="farming" size={36} style={{ left: -heroOff - 22, bottom: 0 }} />
          </div>
        )}
        {/* The front terrace */}
        <div className="absolute inset-x-[2%] z-[3] flex items-end justify-around" style={{ bottom: 4 }}>
          {FRONT.map((i) => bedAt(i, false))}
        </div>
        <div ref={fx} className="pointer-events-none absolute inset-0 z-[4]" />
      </div>
    </div>
  );
};
