// The Herb Terraces, drawn (Sect › Herb Terraces, above the plots): your real beds on two terraces in front
// of the terrace's painting, each at its true growth stage (tilled soil, a seed, a sprout, a growing stem in
// the crop's colour, then the ripe herb itself, swaying and glowing). You walk the rows with a watering can,
// stopping at the beds that are growing and pouring water on them. When you tend the garden every growing
// bed darkens with water and sparkles; when a herb is harvested it springs out of its bed as its own
// illustration, lands with a glint and flies to the reward box.
// The scene re-renders with the game (about once a second); its own motion is CSS and the Web Animations API.

import React, { useEffect, useRef, useState } from "react";
import type { CropKey, PlotState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { getGrowthStage, plotOpen, type GrowthStage } from "../../data/garden";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import { Seal, cx } from "../ui";
import { boxIn, dropItems, play, puffs, spawn, removeOnEnd } from "../skills/sceneFx";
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
  className?: string;
}

/** One bed: soil (wet when tended) and what grows in it. */
const Bed: React.FC<{ plot: PlotState | undefined; stage: GrowthStage; open: boolean; small?: boolean }> = ({ plot, stage, open, small }) => {
  const crop = plot?.crop ? CROPS[plot.crop] : null;
  const colour = crop?.color ?? "#6fa860";
  const art = plot?.crop ? resolveItemArt("crop", plot.crop).src : undefined;
  const wet = Boolean(plot?.watered) && stage !== "Empty";
  return (
    <div className={cx("gd-bed relative", small && "gd-bed-small")} data-stage={stage}>
      {/* What grows */}
      {open && stage === "Mature" && (
        <div className="gd-ripe absolute bottom-[38%] left-1/2">
          <span className="gd-glow" style={{ background: `radial-gradient(closest-side, ${colour}aa, transparent)` }} />
          {art ? <img src={art} alt="" decoding="async" /> : <Seal glyph={crop?.glyph ?? "草"} tone="jade" size={22} />}
        </div>
      )}
      {open && (stage === "Sprout" || stage === "Growing" || stage === "Seed") && (
        <svg viewBox="0 0 40 40" className="gd-plant absolute bottom-[38%] left-1/2" aria-hidden="true">
          {stage === "Seed" && <ellipse cx="20" cy="37" rx="3" ry="2" fill="#c9a86a" stroke={INK} strokeWidth="0.6" />}
          {stage !== "Seed" && <path d={`M20 40 C 20 ${stage === "Growing" ? 26 : 34}, 19 ${stage === "Growing" ? 18 : 30}, 20 ${stage === "Growing" ? 12 : 28}`} stroke="#3f6a40" strokeWidth="1.6" fill="none" strokeLinecap="round" />}
          {stage === "Sprout" && (
            <>
              <path d="M20 30 Q13 25 11 28 Q15 33 20 31 Z" fill="#6fa860" stroke={INK} strokeWidth="0.5" />
              <path d="M20 30 Q27 25 29 28 Q25 33 20 31 Z" fill="#7fb870" stroke={INK} strokeWidth="0.5" />
            </>
          )}
          {stage === "Growing" && (
            <>
              <path d="M20 30 Q11 26 9 30 Q14 35 20 32 Z" fill="#5f9a56" stroke={INK} strokeWidth="0.5" />
              <path d="M20 24 Q29 19 31 23 Q26 28 20 26 Z" fill="#6fa860" stroke={INK} strokeWidth="0.5" />
              <path d="M20 18 Q13 14 12 17 Q16 21 20 19.5 Z" fill="#7fb870" stroke={INK} strokeWidth="0.5" />
              <ellipse cx="20" cy="11" rx="3" ry="4" fill={colour} stroke={INK} strokeWidth="0.6" />
            </>
          )}
        </svg>
      )}
      {/* The soil mound (or rubble and weeds while the terrace is still in ruins) */}
      <svg viewBox="0 0 60 22" className="absolute inset-x-0 bottom-0 h-[42%] w-full" preserveAspectRatio="none" aria-hidden="true">
        {open ? (
          <>
            {/* Soil heaped in a wooden planter (front plank with its grain and pegs) */}
            <path d="M5 15 C 10 7, 20 5, 30 5 C 40 5, 50 7, 55 15 Z" fill={wet ? "#3e2c1e" : "#6a4e34"} stroke={INK} strokeWidth="0.9" />
            <path d="M12 12 Q30 7 48 12" fill="none" stroke={wet ? "#251a12" : "#4a3624"} strokeWidth="1" />
            {[14, 22, 31, 39, 46].map((x, i) => (
              <circle key={i} cx={x} cy={9 + (i % 2) * 2.5} r="0.8" fill={wet ? "#1c140e" : "#8a6a48"} />
            ))}
            {wet && <path d="M15 8.5 Q24 6 34 7" fill="none" stroke="#a8c8d8" strokeWidth="1" opacity="0.6" strokeLinecap="round" />}
            <path d="M2 14 L58 14 L57 21 L3 21 Z" fill="#7a5638" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
            <path d="M4 15.5 L56 15.5" stroke="#b08660" strokeWidth="0.8" opacity="0.8" />
            <path d="M12 17.5 Q20 16.8 28 17.6 M34 18.4 Q44 17.6 52 18.2" fill="none" stroke="#4a3220" strokeWidth="0.6" opacity="0.6" />
            <circle cx="6" cy="17.5" r="1" fill="#3a2418" />
            <circle cx="54" cy="17.5" r="1" fill="#3a2418" />
          </>
        ) : (
          <>
            <path d="M2 21 C 10 13, 20 12, 30 13 C 42 12, 52 14, 58 21 Z" fill="#5a5048" stroke={INK} strokeWidth="0.8" opacity="0.7" />
            <path d="M12 20 C 12 14, 10 11, 7 9 M30 20 C 31 13, 34 10, 37 8 M46 20 C 46 15, 49 12, 52 11" fill="none" stroke="#3a4a30" strokeWidth="1.1" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};

/** A watering can, tipped as it pours. */
const CAN = (
  <svg viewBox="0 0 40 30" width="100%" height="100%" aria-hidden="true">
    <path d="M8 10 L26 10 L28 26 L6 26 Z" fill="#6a7c84" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M10 13 L24 13" stroke="#c9d8de" strokeWidth="1" opacity="0.7" />
    <path d="M26 16 L38 8" stroke="#6a7c84" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M36 6 L40 10" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <path d="M10 10 Q17 1 24 10" fill="none" stroke={INK} strokeWidth="1.6" />
  </svg>
);

export const GardenStage: React.FC<GardenStageProps> = ({ plots, herbs, terraceLevel, growTimeMult, heroPortrait, className }) => {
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
      <Bed plot={plots[i]} stage={stageOf(i)} open={plotOpen(i, terraceLevel)} small={small} />
    </div>
  );
  // Your place on the path: just behind the bed you tend.
  const heroX = `calc(${((FRONT.indexOf(at) + 0.5) / FRONT.length) * 100}% - 46px)`;

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", className)} aria-hidden="true">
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
        <div className="gd-walker absolute z-[2]" style={{ left: heroX, bottom: 20 }}>
          <div className="hs-shadow" style={{ width: 54 }} />
          <div ref={heroRef} className={cx("hs-idle", "gd-walk")}>
            <div className="hs-vignette relative" style={{ width: 62, height: 88 }}>
              {heroPortrait ? (
                <img src={heroPortrait} alt="" decoding="async" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <Seal glyph="主" tone="vermilion" size={30} />
                </div>
              )}
            </div>
          </div>
          <div className="absolute" style={{ right: -14, bottom: 26, width: 30, height: 22 }}>
            <div ref={canRef} style={{ width: "100%", height: "100%", transformOrigin: "30% 80%" }}>
              {CAN}
            </div>
          </div>
        </div>
        {/* The front terrace */}
        <div className="absolute inset-x-[2%] z-[3] flex items-end justify-around" style={{ bottom: 4 }}>
          {FRONT.map((i) => bedAt(i, false))}
        </div>
        <div ref={fx} className="pointer-events-none absolute inset-0 z-[4]" />
      </div>
    </div>
  );
};
