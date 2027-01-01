// The Training Grounds' and the Archive's own scenes, on the card of the work that runs there (owner, 1 Jan 2027: “training,
// bathing etc looked maybe weak”):
//   TemperStage  a body-tempering session: you sit facing us, still, and the trial comes to you, each in a place of its own.
//     bath     a wide bronze-banded bath of live brew (or cold iron sand), what it is made of thrown in, steam over it;
//     fire     a ring of cinnabar or dragon flame; ice: a sheet of ice by the frozen lake; needles: silver, to your acupoints;
//     void     a dark sphere that turns and closes; drum: you strike the Thunder-Kui's drum, and it answers.
//   DrillStage   two of your people trade blows; one of them at the training post; or Qi drawn up through the channels.
//   StudyStage   you at the low desk, the book of bamboo slips open: its characters lift off the page to you.
// A beat is one moment of the work, `done` a finished round. Transform and opacity only, on the Web Animations API (sceneFx.ts);
// what is liquid, steam, flame or dark is poured live (fx/liquid.ts). Figures are painted, things are carved (src/art/play,
// scripts/table-art/stations.py, whose printed places the numbers here are).
import React, { useEffect, useMemo, useRef } from "react";
import type { Companion, GameState, IdleSkillId } from "../../types/game";
import type { LiquidTone } from "../../fx/liquid";
import { TRAINING_RULES, nextTrainee, trainees } from "../../game/training";
import { planCraft } from "../../game/skillsEngine";
import { artFor } from "../../data/artRegistry";
import { jobUnitsDue, type TimedJob } from "../../data/timedActions";
import { resolveItemArt } from "../ui/ItemIcon";
import { QiLiquid, cx } from "../ui";
import { Piece, playArt } from "../minigames/playArt";
import { StrikeFx } from "../world/StrikeFx";
import { windowOpen } from "../../utils/windowNav";
import { boxIn, debris, glyphRise, lob, play, puffs, removeOnEnd, ring, sparks, spawn } from "./sceneFx";
import { PET_CORNER, SpiritPetFigure } from "./SpiritPetFigure";
import "../world/huntStage.css";
import "./gatherStage.css";
import "./craftStage.css";
import "./hallStage.css";

const surge = (el: Element | null | undefined) => el?.dispatchEvent(new Event("qi-surge"));
const calm = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** The work's rhythm: a beat every `every`, and a word when a round is done. It holds while it cannot be seen, and rests with
 *  the liquids it stirs once the phone is left alone (utils/idleMotion.ts). */
function useRhythm(world: React.RefObject<HTMLDivElement | null>, job: TimedJob | null, every: number, beat: (k: number) => void, done: () => void) {
  const now = useRef({ job, beat, done });
  now.current = { job, beat, done };
  useEffect(() => {
    let timer = 0;
    let k = 0;
    let last = performance.now() - every + 900;
    let id = now.current.job?.id;
    const made = (j: TimedJob | null) => (j ? j.unitsDone ?? jobUnitsDue(j) : 0);
    let units = made(now.current.job);
    const loop = () => {
      timer = window.setTimeout(loop, 100);
      const j = now.current.job;
      if (j?.id !== id) {
        id = j?.id;
        units = made(j);
        k = 0;
      }
      if (!j || document.hidden || document.documentElement.hasAttribute("data-idle") || windowOpen() || world.current?.closest(".anim-off")) return;
      const u = made(j);
      if (u > units) {
        units = u;
        last = performance.now();
        now.current.done();
      } else if (performance.now() - last >= every) {
        last = performance.now();
        now.current.beat(++k);
      }
    };
    timer = window.setTimeout(loop, 300);
    return () => window.clearTimeout(timer);
  }, [every, world]);
}

/** The place, set back in the dark, and the layer the short-lived things are thrown into. */
const Room: React.FC<{
  world: React.RefObject<HTMLDivElement | null>;
  fx: React.RefObject<HTMLDivElement | null>;
  sky?: string;
  at?: string;
  zoom?: number;
  light?: number;
  glow?: string;
  className?: string;
  resting?: boolean;
  children: React.ReactNode;
}> = ({ world, fx, sky, at = "50% 50%", zoom, light = 0.62, glow, className, resting, children }) => (
  <div aria-hidden="true" className={cx("hs-stage hl-stage relative overflow-hidden rounded-md", resting && "cs-resting", className)}>
    <div ref={world} className="absolute inset-0">
      <div className="hl-sky absolute inset-0" style={{ backgroundImage: sky && `url(${sky})`, backgroundPosition: at, backgroundSize: zoom ? `${zoom}%` : "cover", filter: `brightness(${light}) saturate(0.85)` }} />
      <div className="hl-dusk absolute inset-0" />
      {glow && <div className="hl-glow absolute inset-0" style={{ "--glow": glow } as React.CSSProperties} />}
      {children}
      <div ref={fx} className="gs-fx pointer-events-none absolute inset-0 z-[5]" />
    </div>
  </div>
);

// ---------------------------------------------------------------------------------- the Tempering Chamber

type TemperKind = "bath" | "fire" | "ice" | "void" | "drum" | "needles" | "rest";
interface Trial {
  kind: TemperKind;
  /** Brew, flame, aura. */
  tint: LiquidTone;
  /** Steam, sparks, motes. */
  light: string;
  sand?: boolean;
}
const TRIALS: Record<string, Trial> = {
  hide_scrub: { kind: "bath", tint: "#8b8f4c", light: "#f6f2d8" },
  iron_sand_bath: { kind: "bath", tint: "#5c6068", light: "#c9ced8", sand: true },
  core_infusion: { kind: "bath", tint: "#3f9a6e", light: "#c8f2dc" },
  resin_steam: { kind: "bath", tint: "#c98a2a", light: "#ffe2a6" },
  qilin_marrow: { kind: "bath", tint: "#e8d6a0", light: "#fffbe8" },
  astral_horn_steeping: { kind: "bath", tint: "#3a4a9a", light: "#d8e0ff" },
  frost_trial: { kind: "ice", tint: "#8fc6e8", light: "#ffffff" },
  cinnabar_baptism: { kind: "fire", tint: "ember", light: "#ffcf7a" },
  dragon_bone_forging: { kind: "fire", tint: "dragon", light: "#ffb27a" },
  void_pressure: { kind: "void", tint: "#5a35a0", light: "#c9a8ff" },
  skystone_burial: { kind: "void", tint: "#5a7a9a", light: "#dbe8f6" },
  hundun_rebirth: { kind: "void", tint: "#8a7ab0", light: "#f0eaff" },
  nether_needles: { kind: "needles", tint: "#c9ced8", light: "#ffffff" },
  kui_drum_trial: { kind: "drum", tint: "#5a7ab0", light: "#d8e8ff" },
};
const REST: Trial = { kind: "rest", tint: "#b77a4a", light: "#f0d2a8" };

const PLACE: Record<TemperKind, { art: [string, string]; at?: string; zoom?: number; light?: number; glow?: string }> = {
  bath: { art: ["realmplaces", "emerald_bamboo_sanctuary_spring_heart"], at: "62% 62%", zoom: 125, light: 0.5 },
  rest: { art: ["realmplaces", "emerald_bamboo_sanctuary_spring_heart"], at: "62% 62%", zoom: 125, light: 0.5 },
  fire: { art: ["realmplaces", "ashen_blade_wastes_wyrm_forges"], at: "50% 40%", zoom: 130, light: 0.48, glow: "rgba(255, 120, 40, 0.34)" },
  ice: { art: ["realmplaces", "frostveil_domain_lake"], at: "50% 46%", zoom: 120, light: 0.6, glow: "rgba(170, 220, 255, 0.24)" },
  void: { art: ["realmplaces", "starfall_celestial_court_tower"], at: "50% 40%", zoom: 120, light: 0.4 },
  needles: { art: ["realmplaces", "immortal_citadel_oath_vault"], at: "50% 60%", zoom: 120, light: 0.72, glow: "rgba(255, 226, 168, 0.22)" },
  drum: { art: ["halls", "martial_arena_3"], at: "50% 70%", zoom: 130, light: 0.46, glow: "rgba(150, 190, 255, 0.2)" },
};

/** Where the needles go in, as fractions of the seated picture. */
const POINTS: [number, number][] = [[0.36, 0.34], [0.64, 0.34], [0.5, 0.38], [0.27, 0.47], [0.73, 0.47], [0.5, 0.52], [0.33, 0.68], [0.67, 0.68]];

export const TemperStage: React.FC<{ game: GameState; job: TimedJob | null }> = ({ game, job }) => {
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const you = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const prop = useRef<HTMLDivElement>(null);
  const strike = useRef<HTMLImageElement>(null);
  const stand = useRef<HTMLImageElement>(null);
  const trial = (job && TRIALS[job.targetId]) || REST;
  const place = PLACE[trial.kind];
  const quiet = calm();
  // What the session takes, as pictures: it goes into the bath.
  const goods = useMemo(() => {
    const cost = job ? planCraft(game, "tempering", job.targetId)?.unitCost : undefined;
    return Object.keys({ ...cost?.herbs, ...cost?.resources })
      .map((k) => resolveItemArt(cost?.herbs && k in cost.herbs ? "crop" : "resource", k, undefined, true).src)
      .filter((x): x is string => !!x);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job?.targetId]);
  const live = (q: string) => world.current?.querySelectorAll(q).forEach(surge);
  /** The body hardens: gold runs through you. */
  const harden = (k = 0.5, ms = 1300) => play(aura.current, [{ opacity: 0 }, { opacity: k, offset: 0.3 }, { opacity: 0 }], { duration: ms, easing: "ease-in-out" });

  const beat = (k: number) => {
    const h = boxIn(you.current, world.current);
    const mid = h.x + h.w / 2;
    const at = boxIn(prop.current, world.current);
    if (trial.kind === "bath") {
      const wy = at.y + at.h * 0.62;
      const splash = (x: number) => {
        live(".hl-brew");
        puffs(fx.current, x, wy, trial.sand ? "dust" : "drop", 6, trial.sand ? undefined : trial.light);
        harden(0.35);
      };
      const side = k % 2 ? 1 : -1;
      const x = at.x + at.w / 2 + side * at.w * 0.33;
      if (goods.length && !quiet && k % 3 === 1) lob(fx.current, goods[Math.floor(k / 3) % goods.length], { x: side > 0 ? at.x + at.w + 40 : at.x - 40, y: wy - 46 }, { x, y: wy - 4 }, 0, () => splash(x));
      else {
        live(".hl-brew");
        harden(0.42);
        puffs(fx.current, mid, h.y + h.h * 0.5, "mote", 4, trial.light);
      }
    } else if (trial.kind === "fire") {
      live(".hl-flames");
      puffs(fx.current, mid + (Math.random() - 0.5) * h.w * 1.2, h.y + h.h * 0.8, "mote", 6, trial.light);
      harden(0.5);
    } else if (trial.kind === "ice") {
      for (let i = 0; i < 7; i++) {
        const el = spawn(fx.current, "tm-frost", mid + (Math.random() - 0.5) * h.w * 1.1, h.y + h.h * (0.25 + Math.random() * 0.6));
        if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "scale(0.3) rotate(0deg)" }, { opacity: 1, transform: "scale(1.1) rotate(30deg)", offset: 0.4 }, { opacity: 0, transform: "scale(0.7) rotate(60deg)" }], { duration: 1500, delay: i * 90, fill: "backwards" }), el);
      }
      harden(0.36);
    } else if (trial.kind === "void") {
      live(".hl-void");
      if (!quiet) play(you.current, [{ transform: "none" }, { transform: "scale(0.975)", offset: 0.5 }, { transform: "none" }], { duration: 1300, easing: "ease-in-out" });
      harden(0.3);
    } else if (trial.kind === "needles") {
      for (let i = 0; i < 2; i++) {
        const [px, py] = POINTS[(k * 2 + i * 3) % POINTS.length];
        const tx = h.x + h.w * px;
        const ty = h.y + h.h * py;
        const ang = Math.atan2(ty - (h.y + h.h * 0.42), tx - mid) + (Math.random() - 0.5) * 0.4;
        const from = 64;
        const el = spawn(fx.current, "hl-needle", tx + Math.cos(ang) * from, ty + Math.sin(ang) * from, { backgroundImage: `url(${playArt("needle")})` });
        if (!el) break;
        const turn = `rotate(${(ang * 180) / Math.PI + 180}deg)`;
        removeOnEnd(
          el.animate(
            [
              { opacity: 0, transform: `${turn} translate3d(-10px, 0, 0)` },
              { opacity: 1, transform: `${turn} translate3d(0, 0, 0)`, offset: 0.14 },
              { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.34, easing: "linear" },
              { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.86 },
              { opacity: 0, transform: `${turn} translate3d(${from}px, 0, 0)` },
            ],
            { duration: 2100, delay: i * 320, easing: "cubic-bezier(0.6, 0, 0.9, 0.6)", fill: "backwards" }
          ),
          el
        );
        window.setTimeout(() => {
          const g = spawn(fx.current, "tm-point", tx, ty);
          if (g) removeOnEnd(g.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0.3)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1.9)", offset: 0.2 }, { opacity: 0.85, transform: "translate(-50%,-50%) scale(1.1)", offset: 0.6 }, { opacity: 0, transform: "translate(-50%,-50%) scale(0.8)" }], { duration: 1300 }), g);
        }, 700 + i * 320);
      }
    } else if (trial.kind === "drum") {
      if (!quiet) {
        play(strike.current, [{ opacity: 0 }, { opacity: 0, offset: 0.16 }, { opacity: 1, offset: 0.24 }, { opacity: 1, offset: 0.72 }, { opacity: 0 }], { duration: 1100 });
        play(stand.current, [{ opacity: 1 }, { opacity: 1, offset: 0.24 }, { opacity: 0, offset: 0.26 }, { opacity: 0, offset: 0.7 }, { opacity: 1, offset: 0.76 }, { opacity: 1 }], { duration: 1100 });
        play(you.current, [{ transform: "none" }, { transform: "translate3d(-5px, 0, 0)", offset: 0.18 }, { transform: "translate3d(12px, 0, 0)", offset: 0.3 }, { transform: "none" }], { duration: 1000, easing: "ease-out" });
      }
      window.setTimeout(() => {
        const x = at.x + at.w * 0.44;
        const y = at.y + at.h * 0.44;
        if (!quiet) play(prop.current, [{ transform: "scale(1)" }, { transform: "scale(1.045) rotate(0.6deg)", offset: 0.14 }, { transform: "scale(0.992)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 640, easing: "ease-out" });
        for (let i = 0; i < 3; i++) {
          const el = spawn(fx.current, "hl-boom", x, y, { borderColor: trial.light });
          if (el) removeOnEnd(el.animate([{ opacity: 0.8 - i * 0.2, transform: "translate(-50%, -50%) scale(0.25)" }, { opacity: 0, transform: `translate(-50%, -50%) scale(${1.7 + i * 0.5})` }], { duration: 1150, delay: i * 130, easing: "cubic-bezier(0.1, 0.6, 0.3, 1)", fill: "backwards" }), el);
        }
        puffs(fx.current, x, y, "mote", 5, trial.light);
      }, 300);
    }
  };
  const done = () => {
    const h = boxIn(you.current, world.current);
    harden(0.95, 2000);
    live(".hl-brew, .hl-flames, .hl-void");
    const col = spawn(fx.current, "cs-column", h.x + h.w / 2, h.y + h.h * 0.8, { width: `${h.w * 0.5}px` });
    if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 0.75, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1800, easing: "ease-out" }), col);
    puffs(fx.current, h.x + h.w / 2, h.y + h.h * 0.55, "mote", 14, "#ffe8a0");
  };
  useRhythm(world, job, trial.kind === "drum" ? 1700 : 2600, beat, done);

  const seat = (style: React.CSSProperties, className?: string) => (
    <div ref={you} className={cx("hl-seat absolute z-[2]", className)} style={style}>
      <Piece id="seated" className="block h-full w-full" />
      <div ref={aura} className="hl-aura absolute inset-0" style={{ "--seated": `url(${playArt("seated")})` } as React.CSSProperties} />
    </div>
  );
  return (
    <Room world={world} fx={fx} sky={artFor(place.art[0], place.art[1], "mid")} at={place.at} zoom={place.zoom} light={place.light} glow={place.glow} resting={!job} className="hl-tall">
      <span data-craft-spot="tempering" className="absolute left-1/2 top-[38%] h-8 w-8 -translate-x-1/2" />
      {trial.kind === "bath" && (
        <div ref={prop} className="hl-bath absolute">
          <i className="hl-foot" />
          <Piece id="bath_back" className="absolute inset-0 h-full w-full" />
          {trial.sand ? <Piece id="bathsand_back" className="absolute inset-0 h-full w-full" /> : <span className="hl-brew hl-mouth"><QiLiquid shape="brew" tone={trial.tint} className="h-full w-full" /></span>}
          {seat({ left: "50%", bottom: "17%", width: 136, height: 150, marginLeft: -68 }, "hl-sunk")}
          {trial.sand ? <Piece id="bathsand_front" className="absolute inset-0 z-[3] h-full w-full" /> : <span className="hl-brew hl-mouth hl-near"><QiLiquid shape="brew" tone={trial.tint} className="h-full w-full" /></span>}
          <Piece id="bath_front" className="absolute inset-0 z-[3] h-full w-full" />
          {!trial.sand && <span className="hl-steam"><QiLiquid shape="steam" tone={trial.light as LiquidTone} className="h-full w-full" /></span>}
        </div>
      )}
      {trial.kind === "fire" && (
        <div ref={prop} className="hl-ring absolute">
          <i className="hl-foot" />
          <Piece id="firering_back" className="hl-bronze" />
          <span className="hl-flames hl-flames-back"><QiLiquid shape="fireBack" tone={trial.tint} className="h-full w-full" /></span>
          {seat({ left: "50%", bottom: 14, width: 146, height: 161, marginLeft: -73 })}
          <Piece id="firering_front" className="hl-bronze z-[3]" />
          <span className="hl-flames hl-flames-front z-[4]"><QiLiquid shape="fireFront" tone={trial.tint} className="h-full w-full" /></span>
        </div>
      )}
      {trial.kind === "ice" && (
        <div ref={prop} className="hl-ice absolute">
          <i className="hl-foot" />
          <Piece id="ice" className="absolute inset-0 h-full w-full" />
          {seat({ left: "50%", bottom: 38, width: 140, height: 154, marginLeft: -70 })}
          <span className="hl-breath z-[3]"><QiLiquid shape="steam" tone="#dff2ff" className="h-full w-full" /></span>
        </div>
      )}
      {trial.kind === "void" && (
        <>
          <span className="hl-void absolute"><QiLiquid shape="void" tone={trial.tint} className="h-full w-full" /></span>
          {[0, 1, 2, 3].map((i) => <span key={i} className="hl-stone absolute" data-k={i}><Piece id="skystone" className="w-full" /></span>)}
          {seat({ left: "50%", bottom: 16, width: 134, height: 148, marginLeft: -67 }, "hl-afloat")}
        </>
      )}
      {trial.kind === "needles" && (
        <>
          <div className="hl-orbit absolute" style={{ "--needle": `url(${playArt("needle")})` } as React.CSSProperties}>
            {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ transform: `rotate(${i * 30}deg) translateX(78px)` }} />)}
          </div>
          {seat({ left: "50%", bottom: 6, width: 146, height: 161, marginLeft: -73 })}
        </>
      )}
      {trial.kind === "rest" && seat({ left: "50%", bottom: 4, width: 156, height: 172, marginLeft: -78 })}
      {trial.kind === "drum" && (
        <>
          <div ref={prop} className="hl-drum absolute"><Piece id="drum" className="h-full w-full" /></div>
          <div ref={you} className="hl-man absolute z-[2]">
            <i className="hl-foot" />
            <img ref={stand} src={artFor("figures/gather", "tempering_stance", "tile")} alt="" decoding="async" />
            <img ref={strike} src={artFor("figures/gather", "tempering_strike", "tile")} alt="" decoding="async" className="opacity-0" />
          </div>
        </>
      )}
      {trial.kind !== "drum" && <SpiritPetFigure game={game} skill={"tempering" as IdleSkillId} className="z-[4]" style={PET_CORNER} size={44} />}
    </Room>
  );
};

// ---------------------------------------------------------------------------------- the drills

/** One of your people, in their fighting figure; `flip` turns them to face left. */
const Fighter = React.forwardRef<HTMLDivElement, { c: Companion; flip?: boolean; style?: React.CSSProperties }>(({ c, flip, style }, ref) => (
  <div ref={ref} className="hl-fighter absolute z-[2]" style={style}>
    <i className="hl-foot" />
    <div className="hs-idle h-full w-full"><img src={artFor("figures/companions", c.id, "tile") ?? c.portraitUrl} alt="" decoding="async" className="h-full w-full object-contain object-bottom" style={flip ? { transform: "scaleX(-1)" } : undefined} /></div>
  </div>
));
Fighter.displayName = "Fighter";

const BLOW = { near: "#a9e3cc", far: "#ecc66e" };

export const DrillStage: React.FC<{ game: GameState; job: TimedJob }> = ({ game, job }) => {
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const post = useRef<HTMLDivElement>(null);
  const hitA = useRef<HTMLSpanElement>(null);
  const hitB = useRef<HTMLSpanElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const quiet = calm();
  const sect = job.subjectId === TRAINING_RULES.wholeSect;
  const who = (sect ? nextTrainee(game) : game.companions.find((c) => c.id === job.subjectId)) ?? trainees(game)[0] ?? game.companions.find((c) => c.recruited);
  const round = job.unitsDone ?? jobUnitsDue(job);
  // Someone else of the court stands against them, another each round.
  const others = game.companions.filter((c) => c.recruited && c.id !== who?.id && artFor("figures/companions", c.id, "tile"));
  const foe = others.length ? others[(round * 7 + [...job.id].reduce((n, ch) => n + ch.charCodeAt(0), 0)) % others.length] : undefined;
  const kind = job.targetId === "meridian_opening" ? "channels" : job.targetId === "blood_marrow" || !foe ? "post" : "spar";

  const lunge = (el: HTMLElement | null, dir: 1 | -1) =>
    play(el, [{ transform: "none", easing: "cubic-bezier(0.4, 0, 0.7, 0.4)" }, { transform: `translate3d(${-7 * dir}px, 0, 0)`, offset: 0.22, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }, { transform: `translate3d(${30 * dir}px, -3px, 0)`, offset: 0.42 }, { transform: `translate3d(${26 * dir}px, 0, 0)`, offset: 0.58 }, { transform: "none" }], { duration: 1050, easing: "ease-in-out" });
  const give = (el: HTMLElement | null, dir: 1 | -1) =>
    play(el, [{ transform: "none" }, { transform: `translate3d(${11 * dir}px, 1px, 0) rotate(${1.6 * dir}deg)`, offset: 0.3 }, { transform: "none" }], { duration: 620, easing: "ease-out" });
  const swing = (el: HTMLElement | null, k: number) =>
    play(el, [{ opacity: 0, transform: `translate(-50%, -50%) scale(0.55) rotate(${k % 2 ? -18 : 14}deg)` }, { opacity: 1, transform: "translate(-50%, -50%) scale(1) rotate(0deg)", offset: 0.35 }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.14) rotate(10deg)" }], { duration: 520, easing: "ease-out" });

  const beat = (k: number) => {
    if (!who) return;
    if (kind === "channels") {
      const h = boxIn(a.current, world.current);
      play(aura.current, [{ opacity: 0.35, transform: "scale(0.9)" }, { opacity: 1, transform: "scale(1.06)", offset: 0.4 }, { opacity: 0.35, transform: "scale(0.9)" }], { duration: 2000, easing: "ease-in-out" });
      for (let i = 0; i < 9; i++) {
        const el = spawn(fx.current, "cs-qi", h.x + h.w * (0.25 + Math.random() * 0.5), h.y + h.h * 0.96);
        if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "translate3d(0, 0, 0) scale(0.5)" }, { opacity: 1, offset: 0.3 }, { opacity: 0, transform: `translate3d(${(Math.random() - 0.5) * 24}px, ${-h.h * (0.5 + Math.random() * 0.45)}px, 0) scale(1)` }], { duration: 1500, delay: i * 110, easing: "ease-out", fill: "backwards" }), el);
      }
      return;
    }
    const first = kind === "post" || k % 2 === 1;
    const [on, by] = first ? [a.current, kind === "post" ? post.current : b.current] : [b.current, a.current];
    const dir = first ? 1 : -1;
    if (!quiet) lunge(on, dir);
    window.setTimeout(() => {
      const m = boxIn(first ? hitB.current : hitA.current, world.current);
      const x = m.x + m.w / 2;
      const y = m.y + m.h / 2;
      swing(first ? hitB.current : hitA.current, k);
      if (kind === "post") {
        if (!quiet) play(by, [{ transform: "none" }, { transform: "rotate(2.4deg)", offset: 0.16 }, { transform: "rotate(-1.1deg)", offset: 0.45 }, { transform: "none" }], { duration: 760, easing: "ease-out" });
        debris(fx.current, x, y, boxIn(world.current, world.current).h - 10, ["#a06f45", "#6a3d23", "#c99a62"], 6, k % 2 ? 1 : -1, "wood");
      } else {
        // Every third blow is caught on the guard.
        if (!quiet) give(by, dir as 1 | -1);
        if (k % 3 === 0) ring(fx.current, x, y);
        sparks(fx.current, x, y, k % 3 === 0 ? "#fff3c4" : first ? BLOW.near : BLOW.far, k % 3 === 0 ? 14 : 8);
      }
    }, 400);
  };
  const done = () => {
    const h = boxIn(a.current, world.current);
    ring(fx.current, h.x + h.w / 2, h.y + h.h - 6);
    puffs(fx.current, h.x + h.w / 2, h.y + h.h * 0.5, "mote", 14, "#ffe08a");
  };
  useRhythm(world, job, kind === "channels" ? 2200 : 1700, beat, done);
  if (!who) return null;
  const style = (c?: Companion) => (c?.combatRole === "Vanguard" ? "blade" : "spellcraft") as "blade" | "spellcraft";
  return (
    <Room world={world} fx={fx} sky={artFor("halls", "martial_arena_3", "mid")} at="50% 74%" zoom={135} light={0.6} glow={kind === "channels" ? "rgba(96, 220, 170, 0.26)" : "rgba(255, 214, 150, 0.22)"}>
      <span data-craft-spot="training" className="absolute left-1/2 top-[38%] h-8 w-8" />
      {kind === "channels" && (
        <>
          <span className="hl-array absolute"><Piece id="dial" className="w-full" /></span>
          <div ref={aura} className="hl-welling absolute z-[1]" />
          <span className="hl-breath hl-breath-jade z-[3]"><QiLiquid shape="steam" tone="#8fe0c0" className="h-full w-full" /></span>
        </>
      )}
      <Fighter ref={a} c={who} style={{ left: kind === "channels" ? "calc(50% - 60px)" : kind === "post" ? "calc(50% - 142px)" : "calc(50% - 138px)" }} />
      {kind === "spar" && foe && <Fighter key={foe.id} ref={b} c={foe} flip style={{ left: "calc(50% + 18px)" }} />}
      {kind === "post" && <div ref={post} className="hl-post absolute"><i className="hl-foot" /><Piece id="dummy" className="h-full w-full" /></div>}
      {kind !== "channels" && (
        <>
          <span ref={hitB} className="hl-blow absolute z-[4]" style={{ left: kind === "post" ? "calc(50% + 22px)" : "calc(50% + 30px)" }}><StrikeFx style={style(who)} color={BLOW.near} size={76} /></span>
          <span ref={hitA} className="hl-blow absolute z-[4]" style={{ left: "calc(50% - 30px)" }}><span style={{ display: "block", transform: "scaleX(-1)" }}><StrikeFx style={style(foe)} color={BLOW.far} size={76} /></span></span>
        </>
      )}
    </Room>
  );
};

// ---------------------------------------------------------------------------------- the Archive's desk

/** What lifts off the page, by the study. */
const WORDS: Record<string, string> = {
  herbal_contemplation: "草木靈香息氣養生",
  copy_jade_slips: "道可道非常名玄牝",
  smithing_manuals: "金火鍛鋼鋒爐鐵器",
  talisman_theory: "敕令符籙雷印鎮靈",
  lotus_sutra: "蓮心清淨觀空自在",
  forbidden_manual: "魔血禁忌陰冥逆命",
};

export const StudyStage: React.FC<{ job: TimedJob }> = ({ job }) => {
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const you = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const dark = job.targetId === "forbidden_manual";
  const words = [...(WORDS[job.targetId] ?? WORDS.copy_jade_slips)];
  const beat = (k: number) => {
    const d = boxIn(desk.current, world.current);
    const h = boxIn(you.current, world.current);
    // A line of the slips lights up as you read across it; its words come to you.
    play(line.current, [{ opacity: 0, transform: "translate3d(-46%, 0, 0)" }, { opacity: 0.9, offset: 0.2 }, { opacity: 0.9, offset: 0.75 }, { opacity: 0, transform: "translate3d(46%, 0, 0)" }], { duration: 2000, easing: "ease-in-out" });
    for (let i = 0; i < 4; i++) {
      const side = i < 2 ? -1 : 1;
      const x = d.x + d.w * [0.31, 0.38, 0.62, 0.69][i];
      const y = d.y + d.h * 0.34;
      const el = spawn(fx.current, "cs-glyph", x, y, dark ? { color: "#ff9a86", textShadow: "0 0 8px rgba(224, 60, 40, 0.9)" } : undefined);
      if (!el) break;
      el.textContent = words[(k * 3 + i) % words.length];
      const tx = h.x + h.w * 0.5 - x;
      const ty = h.y + h.h * 0.3 - y;
      const out = side * (20 + (i % 2) * 12);
      removeOnEnd(
        el.animate(
          [
            { opacity: 0, transform: "translate(-50%, -50%) scale(0.5)" },
            { opacity: 1, transform: `translate(calc(-50% + ${out}px), calc(-50% - 34px)) scale(1.05)`, offset: 0.34 },
            { opacity: 0.95, transform: `translate(calc(-50% + ${out * 1.1}px), calc(-50% - ${62 + (i % 2) * 14}px)) scale(1)`, offset: 0.6 },
            { opacity: 0, transform: `translate(calc(-50% + ${tx * 0.8}px), calc(-50% + ${ty}px)) scale(0.45)` },
          ],
          { duration: 2600, delay: 200 + i * 340, easing: "ease-in-out", fill: "backwards" }
        ),
        el
      );
    }
    play(aura.current, [{ opacity: 0 }, { opacity: 0.4, offset: 0.7 }, { opacity: 0 }], { duration: 3600 });
  };
  const done = () => {
    const d = boxIn(desk.current, world.current);
    play(aura.current, [{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0 }], { duration: 2000 });
    puffs(fx.current, d.x + d.w / 2, d.y + d.h * 0.3, "mote", 14, dark ? "#ff9a86" : "#ffe08a");
    words.slice(0, 5).forEach((w, i) => window.setTimeout(() => glyphRise(fx.current, d.x + d.w * (0.3 + i * 0.1), d.y + d.h * 0.26, w, (i - 2) * 14), i * 130));
  };
  useRhythm(world, job, 3000, beat, done);
  return (
    <Room world={world} fx={fx} sky={artFor("minigames", "comprehend", "mid")} at="50% 46%" light={1.5} className="hl-tall" glow={dark ? "rgba(220, 70, 50, 0.24)" : "rgba(255, 196, 110, 0.26)"}>
      <span data-craft-spot="library" className="absolute left-1/2 top-[38%] h-8 w-8" />
      <div ref={you} className="hl-seat absolute z-[1]" style={{ left: "50%", bottom: 46, width: 124, height: 137, marginLeft: -62 }}>
        <Piece id="seated" className="block h-full w-full" />
        <div ref={aura} className="hl-aura absolute inset-0" style={{ "--seated": `url(${playArt("seated")})` } as React.CSSProperties} />
      </div>
      <div ref={desk} className="hl-desk absolute z-[2]">
        <i className="hl-foot" />
        <Piece id="study" className="absolute inset-0 h-full w-full" />
        <span className="hl-page"><span ref={line} data-dark={dark ? "" : undefined} /></span>
        <span className="hl-lamp"><i /></span>
      </div>
    </Room>
  );
};
