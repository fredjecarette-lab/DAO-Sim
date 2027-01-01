// The Herb Terraces (Sect › Herb Terrace › Plots): one garden, and it is the garden you tap (owner, 1 Jan 2027: “gardening …
// had very basic graphics”; it was a small drawn scene over nine brown tiles that said the same again). Three terraces of beds
// step down out of the hall's painting; each bed shows its soil's level in its curb, its crop at its true age, and its time.
// Whoever tends the garden stands at the top with the companion beside them, and a small cloud goes from one growing bed to the
// next and rains on it. Wind passes over the beds from the left, butterflies or fireflies are about. A harvest springs out of its bed and flies to the loot feed.
// Transform and opacity only; the loops rest with the others (index.css, data-idle).
import React, { useEffect, useRef, useState } from "react";
import type { CropKey, GameState, PlotState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { getGrowthStage, plotGrade, plotOpen, plotUnlockTerrace, type GrowthStage } from "../../data/garden";
import { formatDuration } from "../../data/timedActions";
import { smallArt } from "../../utils/smallArt";
import { windowOpen } from "../../utils/windowNav";
import { resolveItemArt } from "../ui/ItemIcon";
import { InkIcon, cx } from "../ui";
import { SeasonWeather } from "../seasons/SeasonWeather";
import { PET_CORNER, SpiritPetFigure } from "../skills/SpiritPetFigure";
import { boxIn, dropItems, play, puffs } from "../skills/sceneFx";
import { Bed, BedFront, GardenLife, Plant, RainCloud, Terrace, gardenArt } from "./gardenPieces";
import "../world/huntStage.css";
import "../skills/gatherStage.css";
import "./gardenStage.css";

const ROWS = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];

export interface GardenFieldProps {
  plots: PlotState[];
  herbs: Partial<Record<CropKey, number>>;
  terraceLevel: number;
  growTimeMult: number;
  now: number;
  /** What an empty bed offers ("Jade Lotus"). */
  seedName: string;
  onTapPlot: (index: number) => void;
  heroPortrait?: string;
  /** Your painted cut-out tending the beds; wins over the portrait. */
  figure?: string;
  /** The companion working the beds beside you (their farming pose once painted, else their figure). */
  mateFigure?: string;
  /** Your save, for the spirit pet (when you own the farming one). */
  game?: GameState;
}

export const GardenField: React.FC<GardenFieldProps> = ({ plots, herbs, terraceLevel, growTimeMult, now, seedName, onTapPlot, heroPortrait, figure, mateFigure, game }) => {
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const beds = useRef<(HTMLElement | null)[]>([]);
  const cloud = useRef<HTMLSpanElement>(null);
  const totalOf = (p: PlotState) => (p.crop ? Math.max(1000, CROPS[p.crop].time * growTimeMult) : 1);
  const stageOf = (i: number): GrowthStage => (plots[i] ? getGrowthStage(plots[i], Date.now(), totalOf(plots[i])) : "Empty");
  const backdrop = getBuildingStageArt("herb_terrace", terraceLevel).imageUrl;
  // Plants grow in on a change, not when the page opens.
  const [settled, setSettled] = useState(false);
  useEffect(() => setSettled(true), []);

  // The cloud: to a growing bed, it rains a while, and on to the next.
  const live = useRef({ plots, now });
  live.current = { plots, now };
  const [raining, setRaining] = useState(false);
  const over = (i: number) => {
    const b = boxIn(beds.current[i], world.current);
    return { x: b.x + b.w / 2, y: b.y + b.h * 0.02 };
  };
  useEffect(() => {
    let timer = 0;
    let visit = 0;
    const wait = (fn: () => void, ms: number) => (timer = window.setTimeout(fn, ms));
    const step = () => {
      const el = cloud.current;
      const growing = live.current.plots.map((p, i) => (p.crop && p.endTime > Date.now() ? i : -1)).filter((i) => i >= 0);
      if (!el || !growing.length || document.hidden || document.documentElement.hasAttribute("data-idle") || el.closest(".anim-off")) return void wait(step, 1500);
      const at = over(growing[visit++ % growing.length]);
      el.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      el.style.opacity = "1";
      wait(() => {
        setRaining(true);
        wait(() => {
          setRaining(false);
          wait(step, 1600);
        }, 3200);
      }, 2700);
    };
    wait(step, 500);
    return () => window.clearTimeout(timer);
  }, []);

  // Harvests and tending, read from the game: herbs that rose came from beds that were ripe; beds just tended are rained on.
  const prev = useRef({ plots, herbs, stages: plots.map((_, i) => stageOf(i)) });
  useEffect(() => {
    const p = prev.current;
    const stages = plots.map((_, i) => stageOf(i));
    prev.current = { plots, herbs, stages };
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const gained = (Object.keys(herbs) as CropKey[]).filter((k) => (herbs[k] ?? 0) > (p.herbs[k] ?? 0));
    let n = 0;
    for (const k of gained) {
      const amount = (herbs[k] ?? 0) - (p.herbs[k] ?? 0);
      const from = p.plots.map((pl, i) => ({ pl, i })).filter(({ pl, i }) => pl?.crop === k && p.stages[i] === "Mature" && (plots[i]?.crop !== k || stages[i] !== "Mature"));
      const spots = from.length ? from : [{ i: 1, pl: undefined }];
      spots.slice(0, 5).forEach(({ i }, j) => {
        const b = boxIn(beds.current[i], w);
        const src = resolveItemArt("crop", k).src;
        window.setTimeout(() => {
          puffs(fx.current, b.x + b.w / 2, b.y + b.h * 0.45, "mote", 8, CROPS[k]?.color);
          dropItems({ fx: fx.current, world: w }, [{ src, name: CROPS[k]?.name ?? k, qty: Math.max(1, Math.round(amount / spots.length)) }], { x: b.x + b.w / 2, y: b.y + b.h * 0.3 }, b.y + b.h * 0.8, j % 2 === 0, true);
        }, n++ * 160);
      });
    }
    plots.forEach((pl, i) => {
      if (!pl?.watered || p.plots[i]?.watered || !pl.crop) return;
      const b = boxIn(beds.current[i], w);
      window.setTimeout(() => {
        puffs(fx.current, b.x + b.w / 2, b.y + b.h * 0.3, "drop", 9);
        play(beds.current[i], [{ transform: "none" }, { transform: "scale(1.03, 0.97)", offset: 0.4 }, { transform: "none" }], { duration: 620, easing: "ease-in-out" });
      }, i * 70);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plots, herbs]);

  const bed = (index: number) => {
    const plot = plots[index];
    if (!plot) return null;
    const crop = plot.crop ? CROPS[plot.crop] : null;
    if (!crop && !plotOpen(index, terraceLevel))
      // Overgrown until the terrace is raised (4 beds in the ruins, 9 at Lv.5).
      return (
        <div key={index} className="gf-cell gf-wild" aria-label={`Plot ${index + 1}: overgrown, cleared at Herb Terrace Lv.${plotUnlockTerrace(index)}`}>
          <Bed />
          <span className="gf-plant"><img src={gardenArt("weed_0")} alt="" draggable={false} decoding="async" className="gf-pic" /></span>
          <BedFront />
          <span className="gf-tag">Terrace Lv.{plotUnlockTerrace(index)}</span>
        </div>
      );
    const left = crop ? Math.max(0, plot.endTime - now) : 0;
    const ready = Boolean(crop && left <= 0);
    const stage = getGrowthStage(plot, now, totalOf(plot));
    const grade = crop ? plotGrade(plot, terraceLevel) : null;
    const dry = Boolean(crop && !ready && !plot.watered);
    const grown = crop ? (ready ? 1 : Math.min(0.98, Math.max(0.03, 1 - left / totalOf(plot)))) : 0;
    return (
      <button
        key={index}
        type="button"
        onClick={() => onTapPlot(index)}
        aria-label={`Plot ${index + 1}: ${!crop ? `empty, plant ${seedName}` : ready ? `${crop.name} ready to harvest` : `${crop.name}, ${stage}, ${formatDuration(left)} left${dry ? ", needs tending" : ""}`}`}
        className="gf-cell"
        data-ready={ready ? "" : undefined}
      >
        <span ref={(el) => void (beds.current[index] = el)} className="gf-spot">
          <Bed soil={plot.level ?? 0} wet={Boolean(crop && plot.watered)} />
          {plot.crop ? <Plant key={`${plot.crop}-${stage}`} crop={plot.crop} stage={stage} index={index} fresh={settled} /> : <span className="gf-add"><InkIcon name="plus" size={15} /></span>}
          {plot.crop && <BedFront soil={plot.level ?? 0} />}
        </span>
        <span className="gf-tag">
          {grade && <b className="gf-grade" style={{ background: grade.color }} title={`Expected quality: ${grade.grade}`}>{grade.short}</b>}
          <span className="truncate">{!crop ? seedName : ready ? "Harvest" : formatDuration(left)}</span>
          {dry && <i className="gf-thirst" />}
          {crop && !ready && <i className="gf-time" style={{ transform: `scaleX(${grown})` }} />}
        </span>
      </button>
    );
  };

  return (
    <div className="gf-field">
      <div ref={world} className="relative">
        <div className="gf-view" aria-hidden="true">
          <div className="gf-sky" style={{ backgroundImage: `url(${backdrop})` }} />
          <SeasonWeather count={7} />
          <div className="gf-mist" />
          {mateFigure && <div className="gf-who gf-mate"><i /><img src={mateFigure} alt="" decoding="async" className="hs-idle-slow" /></div>}
          <div className="gf-who gf-you"><i />{figure ? <img src={figure} alt="" decoding="async" className="hs-idle" /> : heroPortrait ? <img src={smallArt(heroPortrait)} alt="" decoding="async" className="gf-portrait" /> : null}</div>
          {game && <SpiritPetFigure game={game} skill="farming" style={PET_CORNER} size={40} />}
        </div>
        {ROWS.map((row, r) => (
          <div key={r} className="gf-row" style={{ zIndex: r + 1 }}>
            <Terrace shift={r * 42} />
            {row.map(bed)}
          </div>
        ))}
        <GardenLife />
        <RainCloud ref={cloud} raining={raining} />
        <div ref={fx} aria-hidden="true" className="gs-fx pointer-events-none absolute inset-0 z-[7]" />
      </div>
    </div>
  );
};
