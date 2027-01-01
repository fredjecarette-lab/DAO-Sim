// The Tempering Chamber (used by CraftStage for station "tempering"). Each session has its own trial:
//   tub:     you sit soaking in a coopered tub of tinted brew (beast cores, pine resin, qilin marrow, star-horn broth),
//            or buried to the chest in cold iron sand;
//            the tub's far side is drawn, then you, then its near side (carved, scripts/table-art/stations.py; the brew is live);
//   scrub:   coarse beast hide worked over the skin: warm strokes sweep the body and bristle dust flies;
//   fire:    a ring of cinnabar flame (or dragon fire) around you;
//   ice:     a sheet of ice under you, frost creeping up, breath of cold;
//   void:    a dark dome pressing down (the void, floating skystone, the Hundun's unmaking);
//   drum:    the Thunder-Kui war drum behind you, booming;
//   needles: fine silver needles hanging around you, flying in to your acupoints one by one;
//   rest:    nothing (the chamber between sessions).
// A beat hardens the body (a golden pulse through you and the trial's own effect); a finished session
// ends in a surge of light. The scene's loop calls `temperBeat` and `temperDone`.

import React from "react";
import type { LiquidShape, LiquidTone } from "../../fx/liquid";
import { playArt } from "../minigames/playArt";
import { QiLiquid } from "../ui";
import { play, puffs, ring, spawn, removeOnEnd, boxIn } from "./sceneFx";

export type TemperKind = "tub" | "scrub" | "fire" | "ice" | "void" | "drum" | "needles" | "rest";

export interface TemperTheme {
  kind: TemperKind;
  /** Brew, flame, aura colour. */
  tint: string;
  /** A lighter companion colour (steam, sparks, motes). */
  light: string;
  /** A tub of sand, not of brew: no steam, a grainy mound. */
  sand?: boolean;
}

export const TEMPER_THEME: Record<string, TemperTheme> = {
  hide_scrub: { kind: "scrub", tint: "#b77a4a", light: "#f0d2a8" },
  iron_sand_bath: { kind: "tub", tint: "#5c6068", light: "#c9ced8", sand: true },
  core_infusion: { kind: "tub", tint: "#3f9a6e", light: "#c8f2dc" },
  resin_steam: { kind: "tub", tint: "#c98a2a", light: "#ffe2a6" },
  frost_trial: { kind: "ice", tint: "#8fc6e8", light: "#ffffff" },
  cinnabar_baptism: { kind: "fire", tint: "#e0442a", light: "#ffcf7a" },
  qilin_marrow: { kind: "tub", tint: "#e8d6a0", light: "#fffbe8" },
  void_pressure: { kind: "void", tint: "#4a2f7a", light: "#c9a8ff" },
  nether_needles: { kind: "needles", tint: "#c9ced8", light: "#ffffff" },
  kui_drum_trial: { kind: "drum", tint: "#5a7ab0", light: "#d8e8ff" },
  skystone_burial: { kind: "void", tint: "#8aa0b8", light: "#f2f6ff" },
  astral_horn_steeping: { kind: "tub", tint: "#2e3a78", light: "#d8e0ff" },
  dragon_bone_forging: { kind: "fire", tint: "#c0281e", light: "#ffd27a" },
  hundun_rebirth: { kind: "void", tint: "#1c1a22", light: "#e8e0ff" },
};
export const temperTheme = (id: string): TemperTheme => TEMPER_THEME[id] ?? { kind: "rest", tint: "#b77a4a", light: "#f0d2a8" };

/** The tub's opening in the scene's 150 × 130 box (its picture fills that box), as the pool of it lies. */
const POOL = { left: "28.65%", top: "52%", width: "42.7%", height: "15.47%" } as const;
const WHOLE = "absolute inset-0 h-full w-full select-none";

/** One carved piece of the chamber. */
const Carved: React.FC<{ id: string; className?: string; style?: React.CSSProperties }> = ({ id, className = WHOLE, style }) => (
  <img src={playArt(id)} alt="" draggable={false} decoding="async" className={className} style={style} />
);

export interface TemperRefs {
  prop: HTMLElement | null;
  /** The golden pulse over you (masked to the feathered portrait). */
  aura: HTMLDivElement | null;
}

/** One side of the ring of fire: its bronze, and the live flames standing in it. */
const FireSide: React.FC<{ theme: TemperTheme; front?: boolean }> = ({ theme, front }) => {
  const tone: LiquidTone = theme.tint === "#c0281e" ? "dragon" : "ember";
  const shape: LiquidShape = front ? "fireFront" : "fireBack";
  return (
    <>
      <Carved id={front ? "firering_front" : "firering_back"} className="tm-firering" />
      <span className={front ? "tm-flames tm-flames-front" : "tm-flames tm-flames-back"}>
        <QiLiquid shape={shape} tone={tone} className="absolute inset-0 h-full w-full" />
      </span>
    </>
  );
};

/** What stands behind you (drawn before you). */
export const TemperBack: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  switch (theme.kind) {
    case "drum":
      return (
        <div ref={(el) => void (refs.current.prop = el)} className="tm-drum">
          <Carved id="drum" />
        </div>
      );
    case "void":
      return (
        <div className="tm-void absolute inset-0" style={{ ["--tm" as string]: theme.tint, ["--tm-l" as string]: theme.light }}>
          {[0, 1, 2].map((i) => (
            <i key={i}>
              <Carved id="skystone" className="h-full w-full object-contain" style={{ rotate: `${[0, 160, 75][i]}deg` }} />
            </i>
          ))}
        </div>
      );
    case "fire":
      return <FireSide theme={theme} />;
    case "ice":
      // You stand on it.
      return (
        <div ref={(el) => void (refs.current.prop = el)} className="tm-ice">
          <Carved id="ice" />
        </div>
      );
    case "tub":
      return (
        <>
          <i className="tm-tubshade" />
          <Carved id="tub_back" />
          {theme.sand ? <Carved id="sand_back" /> : <span className="tm-pool-live" style={POOL}><QiLiquid shape="brew" tone={theme.tint as LiquidTone} className="absolute inset-0 h-full w-full" /></span>}
        </>
      );
    case "needles":
      // Fine silver needles hanging in a slow ring around you, points inward, waiting their turn.
      return (
        <div className="tm-orbit absolute" style={{ left: "50%", top: "50%", ["--needle" as string]: `url(${playArt("needle")})` }}>
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ transform: `rotate(${i * 45 + 12}deg) translateX(41px)` }} />
          ))}
        </div>
      );
    default:
      return null;
  }
};

/** What stands in front of you (drawn after you): the near half of the brew and the tub, the near flames, mist off the ice. */
export const TemperFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  if (theme.kind === "tub")
    return (
      <>
        {/* The same pool again over you (it turns on the same clock), fading in from its middle: you rise out of it. */}
        <span ref={(el) => void (refs.current.prop = el)} className={theme.sand ? "absolute" : "tm-pool-live tm-pool-near"} style={POOL}>
          {!theme.sand && <QiLiquid shape="brew" tone={theme.tint as LiquidTone} className="absolute inset-0 h-full w-full" />}
        </span>
        {theme.sand && <Carved id="sand_front" />}
        <Carved id="tub_front" />
        {!theme.sand && (
          <div className="cs-steam tm-steam pointer-events-none absolute" style={{ left: "50%", top: "54%", ["--tm-l" as string]: theme.light }}>
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
      </>
    );
  if (theme.kind === "fire") return <FireSide theme={theme} front />;
  if (theme.kind === "ice")
    return (
      <div className="tm-mist pointer-events-none absolute inset-x-0 bottom-0">
        <i />
        <i />
        <i />
      </div>
    );
  return null;
};

/** A soft puff in a colour (the dust speck is a blurred oval: a flat colour made it a hard brown disc). */
const SOFT = (c: string) => `radial-gradient(closest-side, color-mix(in srgb, ${c} 70%, transparent), color-mix(in srgb, ${c} 0%, transparent))`;

/** One beat of the trial. `scene` is the scene's box, `hero` the hero's box (both relative to it). */
export function temperBeat(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null, reduced: boolean) {
  const h = boxIn(heroEl, world);
  // The body hardens: a golden pulse runs through you, a small shudder.
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.55, offset: 0.25 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
  if (!reduced) play(heroEl, [{ transform: "none" }, { transform: "translate3d(-1.5px, 0, 0)", offset: 0.2 }, { transform: "translate3d(1.5px, 0, 0)", offset: 0.4 }, { transform: "none" }], { duration: 300 });
  const cx = h.x + h.w / 2;
  switch (theme.kind) {
    case "tub": {
      // The surface, in the scene: where the tub's box puts it.
      const prop = boxIn(refs.prop, world);
      const wy = prop.h ? prop.y + prop.h / 2 : h.y + h.h * 0.5;
      const wx = prop.w ? prop.x + prop.w / 2 : cx;
      if (theme.sand) {
        // The sand shifts and settles round you: soft puffs of it, a few grains thrown up.
        puffs(fx, wx, wy, "dust", 5, SOFT("#9aa0ac"));
        puffs(fx, wx, wy - 2, "drop", 4, "#d4d9e2");
      } else {
        puffs(fx, wx + (Math.random() - 0.5) * 30, wy - 2, "mote", 3, theme.light);
        world?.querySelectorAll(".tm-pool-live").forEach((el) => el.dispatchEvent(new Event("qi-surge")));
        const el = spawn(fx, "tm-ring", wx, wy + 1, { borderColor: theme.light });
        if (el) removeOnEnd(el.animate([{ opacity: 0.85, transform: "translate(-50%, -50%) scale(0.45)" }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.9)" }], { duration: 1300, easing: "ease-out" }), el);
      }
      break;
    }
    case "scrub": {
      // The hide worked down the body: warm strokes cross the chest and arms, bristle dust flies off.
      for (let i = 0; i < 3; i++) {
        const sx = cx + (i - 1) * h.w * 0.13;
        const sy = h.y + h.h * (0.3 + i * 0.1);
        const el = spawn(fx, "tm-stroke", sx, sy, { background: `linear-gradient(90deg, transparent, ${theme.light} 35%, #ffb070 65%, transparent)`, rotate: `${i % 2 ? 28 : -28}deg` });
        if (!el) break;
        const dir = i % 2 ? 1 : -1;
        removeOnEnd(
          el.animate(
            [
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(${-12 * dir}px, -9px, 0) scaleX(0.5)` },
              { opacity: 0.95, transform: "translate(-50%, -50%) translate3d(0, 0, 0) scaleX(1)", offset: 0.45 },
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(${12 * dir}px, 9px, 0) scaleX(0.6)` },
            ],
            { duration: 520, delay: i * 170, easing: "ease-in-out", fill: "backwards" }
          ),
          el
        );
      }
      const flush = spawn(fx, "tm-flush", cx, h.y + h.h * 0.3);
      if (flush)
        removeOnEnd(
          flush.animate(
            [
              { opacity: 0, transform: "translate(-50%, -50%) translate3d(0, 0, 0)" },
              { opacity: 1, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.1}px, 0)`, offset: 0.3 },
              { opacity: 0.8, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.26}px, 0)`, offset: 0.7 },
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.34}px, 0)` },
            ],
            { duration: 1100, easing: "ease-in-out" }
          ),
          flush
        );
      window.setTimeout(() => puffs(fx, cx, h.y + h.h * 0.48, "dust", 5, SOFT(theme.light)), 260);
      window.setTimeout(() => puffs(fx, cx, h.y + h.h * 0.36, "mote", 2, "#ffd9b0"), 420);
      break;
    }
    case "fire":
      puffs(fx, cx + (Math.random() - 0.5) * h.w, h.y + h.h * 0.85, "mote", 4, theme.light);
      world?.querySelectorAll(".tm-flames").forEach((el) => el.dispatchEvent(new Event("qi-surge")));
      break;
    case "ice":
      for (let i = 0; i < 6; i++) {
        const el = spawn(fx, "tm-frost", cx + (Math.random() - 0.5) * h.w * 0.9, h.y + h.h * (0.4 + Math.random() * 0.5));
        if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "scale(0.3) rotate(0deg)" }, { opacity: 1, transform: "scale(1) rotate(30deg)", offset: 0.4 }, { opacity: 0, transform: "scale(0.6) rotate(60deg)" }], { duration: 900, delay: i * 60, fill: "backwards" }), el);
      }
      puffs(fx, h.x + h.w * 0.6, h.y + h.h * 0.22, "mote", 3, "rgba(255,255,255,0.9)");
      break;
    case "void": {
      const el = spawn(fx, "tm-press", cx, h.y + h.h * 0.5, { borderColor: theme.light });
      if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(2.2)" }, { opacity: 0.8, transform: "translate(-50%, -50%) scale(1.4)", offset: 0.5 }, { opacity: 0, transform: "translate(-50%, -50%) scale(0.7)" }], { duration: 1100, easing: "ease-in" }), el);
      if (!reduced) play(heroEl, [{ transform: "none" }, { transform: "scale(1, 0.97)", offset: 0.5 }, { transform: "none" }], { duration: 1100, easing: "ease-in-out" });
      break;
    }
    case "drum": {
      if (!reduced) play(refs.prop, [{ transform: "scale(1)" }, { transform: "scale(1.05)", offset: 0.12 }, { transform: "scale(0.99)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 500, easing: "ease-out" });
      ring(fx, cx, h.y + h.h * 0.5);
      window.setTimeout(() => ring(fx, cx, h.y + h.h * 0.5), 140);
      break;
    }
    case "needles": {
      // Two needles leave the ring and go in at acupoints (shoulder, chest, arm, hip…): each lands with a gold spark
      // and its point glows a moment.
      const first = Math.floor(Math.random() * ACUPOINTS.length);
      for (let i = 0; i < 2; i++) {
        const [px, py] = ACUPOINTS[(first + i * 3) % ACUPOINTS.length];
        const tx = h.x + h.w * px;
        const ty = h.y + h.h * py;
        const ang = Math.atan2(ty - (h.y + h.h * 0.42), tx - cx) + (Math.random() - 0.5) * 0.5;
        const from = 40;
        // The needle sits on its point and is turned to face you: it flies along its own length, and stays in a moment.
        const el = spawn(fx, "tm-needle", tx + Math.cos(ang) * from, ty + Math.sin(ang) * from, { backgroundImage: `url(${playArt("needle")})` });
        if (!el) break;
        const turn = `rotate(${(ang * 180) / Math.PI + 180}deg)`;
        const a = el.animate(
          [
            { opacity: 0, transform: `${turn} translate3d(0, 0, 0)` },
            { opacity: 1, transform: `${turn} translate3d(0, 0, 0)`, offset: 0.1 },
            { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.34, easing: "linear" },
            { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.86 },
            { opacity: 0, transform: `${turn} translate3d(${from}px, 0, 0)` },
          ],
          { duration: 1450, delay: i * 240, easing: "cubic-bezier(0.6, 0, 0.9, 0.6)", fill: "backwards" }
        );
        removeOnEnd(a, el);
        window.setTimeout(() => {
          const g = spawn(fx, "tm-point", tx, ty);
          if (g) removeOnEnd(g.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0.2)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1.25)", offset: 0.22 }, { opacity: 0.85, transform: "translate(-50%,-50%) scale(0.8)", offset: 0.6 }, { opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" }], { duration: 900 }), g);
        }, 480 + i * 240);
      }
      break;
    }
    case "rest":
      break;
  }
}

/** Where the needles go in, as fractions of your figure's box (the horse stance). */
const ACUPOINTS: [number, number][] = [
  [0.44, 0.27],
  [0.63, 0.28],
  [0.54, 0.36],
  [0.36, 0.4],
  [0.7, 0.42],
  [0.5, 0.47],
  [0.42, 0.56],
  [0.62, 0.57],
];

/** A session completes: a surge of light through you and gold rising. */
export function temperDone(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null) {
  let h = boxIn(heroEl, world);
  // In a tub you sit sunk in it: the light rises from the brew.
  const prop = theme.kind === "tub" ? boxIn(refs.prop, world) : null;
  if (prop?.w) h = { x: prop.x, y: prop.y + prop.h / 2 - 44, w: prop.w, h: 48 };
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.95, offset: 0.2 }, { opacity: 0.6, offset: 0.5 }, { opacity: 0 }], { duration: 1500, easing: "ease-out" });
  const col = spawn(fx, "cs-column", h.x + h.w / 2, h.y + h.h);
  if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 0.9, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1400, easing: "ease-out" }), col);
  ring(fx, h.x + h.w / 2, h.y + h.h - 4);
  puffs(fx, h.x + h.w / 2, h.y + h.h * 0.6, "mote", 12, "#ffe8a0");
}
