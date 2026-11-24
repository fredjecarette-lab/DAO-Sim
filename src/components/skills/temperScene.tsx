// The Tempering Chamber, drawn (used by CraftStage for station "tempering"). Each session has its own trial:
//   tub:     a steaming wooden tub of tinted brew (beast cores, pine resin, qilin marrow, star-horn broth) or cold sand;
//   fire:    a ring of cinnabar flame (or dragon fire) around you;
//   ice:     a sheet of ice under you, frost creeping up, breath of cold;
//   void:    a dark dome pressing down (the void, floating skystone, the Hundun's unmaking);
//   drum:    the Thunder-Kui war drum behind you, booming;
//   needles: silver needles (or the hide scrub) flashing in at your acupoints.
// A beat hardens the body (a golden pulse through you and the trial's own effect); a finished session
// ends in a surge of light. The scene's loop calls `temperBeat` and `temperDone`.

import React, { useId } from "react";
import { play, puffs, ring, spawn, removeOnEnd, boxIn } from "./sceneFx";

export type TemperKind = "tub" | "fire" | "ice" | "void" | "drum" | "needles";

export interface TemperTheme {
  kind: TemperKind;
  /** Brew, flame, aura colour. */
  tint: string;
  /** A lighter companion colour (steam, sparks, motes). */
  light: string;
}

export const TEMPER_THEME: Record<string, TemperTheme> = {
  hide_scrub: { kind: "needles", tint: "#b77a4a", light: "#f0d2a8" },
  iron_sand_bath: { kind: "tub", tint: "#5c6068", light: "#c9ced8" },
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
export const temperTheme = (id: string): TemperTheme => TEMPER_THEME[id] ?? { kind: "needles", tint: "#b77a4a", light: "#f0d2a8" };

const INK = "#1c1915";

/** A painted flame: a dark-red body, an orange heart, a pale tip, swaying on its CSS loop. */
const Flame: React.FC<{ x: number; base: number; h: number; w: number; tint: string; light: string; delay: number; id: string }> = ({ x, base, h, w, tint, light, delay, id }) => {
  const d = (k: number) =>
    `M${x - w * k} ${base} C ${x - w * k * 1.15} ${base - h * 0.45 * k}, ${x - w * 0.25 * k} ${base - h * 0.6 * k}, ${x + w * 0.08} ${base - h * k} C ${x + w * 0.35 * k} ${base - h * 0.55 * k}, ${x + w * k * 1.2} ${base - h * 0.4 * k}, ${x + w * k} ${base} Z`;
  return (
    <g className="cs-flame" style={{ animationDelay: `${delay}s` }}>
      <path d={d(1)} fill={`url(#${id})`} opacity="0.92" />
      <path d={d(0.62)} fill={light} opacity="0.85" />
      <path d={d(0.3)} fill="#fffbe8" opacity="0.9" />
    </g>
  );
};
const FlameDefs: React.FC<{ id: string; tint: string; light: string }> = ({ id, tint, light }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor={tint} />
      <stop offset="0.6" stopColor={light} />
      <stop offset="1" stopColor={light} stopOpacity="0.2" />
    </linearGradient>
    <radialGradient id={`${id}g`}>
      <stop offset="0" stopColor={light} stopOpacity="0.55" />
      <stop offset="1" stopColor={tint} stopOpacity="0" />
    </radialGradient>
  </defs>
);

export interface TemperRefs {
  prop: SVGGElement | null;
  /** The golden pulse over you (masked to the feathered portrait). */
  aura: HTMLDivElement | null;
}

/** What stands behind you (drawn before you). */
export const TemperBack: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  if (theme.kind === "drum") {
    return (
      <svg viewBox="0 0 120 110" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g ref={(el) => void (refs.current.prop = el)} style={{ transformOrigin: "60px 60px", transformBox: "view-box" }}>
          <path d="M30 104 L40 84 M90 104 L80 84" stroke="#3a2418" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="58" rx="40" ry="38" fill="#7a2a1e" stroke={INK} strokeWidth="1.6" />
          <ellipse cx="60" cy="58" rx="32" ry="30" fill="#e8d8b4" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="60" cy="58" rx="32" ry="30" fill={theme.tint} opacity="0.12" />
          <circle cx="60" cy="58" r="12" fill="none" stroke="#b02a1e" strokeWidth="2" />
          <path d="M60 46 L60 70 M48 58 L72 58" stroke="#b02a1e" strokeWidth="1.6" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={60 + Math.cos(a) * 36} cy={58 + Math.sin(a) * 34} r="1.6" fill="#d9b25a" stroke={INK} strokeWidth="0.4" />;
          })}
        </g>
      </svg>
    );
  }
  if (theme.kind === "void") {
    return (
      <div className="tm-void absolute inset-0" style={{ ["--tm" as string]: theme.tint, ["--tm-l" as string]: theme.light }}>
        <i />
        <i />
        <i />
      </div>
    );
  }
  if (theme.kind === "fire") return <FireBack theme={theme} />;
  if (theme.kind === "needles") {
    // Silver needles (or bristles of the scrub) hanging in a slow ring around you, waiting.
    return (
      <div className="tm-orbit absolute" style={{ left: "50%", top: "48%", ["--tm-l" as string]: theme.light }}>
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${i * 36}deg) translateX(52px) rotate(180deg)` }} />
        ))}
      </div>
    );
  }
  return null;
};

const FireBack: React.FC<{ theme: TemperTheme }> = ({ theme }) => {
  const id = `tmf${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 120 60" className="absolute inset-x-0 bottom-0 h-[62%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <FlameDefs id={id} tint={theme.tint} light={theme.light} />
      <ellipse cx="60" cy="50" rx="58" ry="16" fill={`url(#${id}g)`} />
      {[14, 30, 46, 74, 90, 106].map((x, i) => (
        <Flame key={i} id={id} x={x} base={56} h={30 + (i % 3) * 7} w={8} tint={theme.tint} light={theme.light} delay={-i * 0.21} />
      ))}
    </svg>
  );
};

/** What stands in front of you (drawn after you): the tub's front, the near flames, the ice, the needles' glints. */
export const TemperFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  if (theme.kind === "tub") {
    const sand = theme.tint === "#5c6068";
    return (
      <svg viewBox="0 0 120 60" className="absolute inset-x-0 bottom-0 h-[52%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="tm-wood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4a3020" />
            <stop offset="0.4" stopColor="#8a6040" />
            <stop offset="1" stopColor="#3a2418" />
          </linearGradient>
        </defs>
        <g ref={(el) => void (refs.current.prop = el)}>
          <ellipse cx="60" cy="14" rx="46" ry="8" fill={theme.tint} stroke={INK} strokeWidth="1.2" />
          <ellipse cx="54" cy="12" rx="22" ry="3" fill={theme.light} opacity={sand ? 0.25 : 0.4} />
          {sand && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={22 + i * 5.5} cy={14 + ((i * 7) % 5) - 2} r="0.9" fill="#2a2c30" opacity="0.6" />)}
          <path d="M14 14 Q16 54 30 58 L90 58 Q104 54 106 14 Q60 26 14 14 Z" fill="url(#tm-wood)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          {[24, 38, 52, 66, 80, 94].map((x) => (
            <path key={x} d={`M${x} ${17 + Math.abs(x - 60) * 0.06} L${x + (x < 60 ? 1 : -1)} 57`} stroke={INK} strokeWidth="0.7" opacity="0.4" />
          ))}
          <path d="M15 26 Q60 38 105 26 M18 46 Q60 56 102 46" fill="none" stroke="#b08a3a" strokeWidth="2.4" />
          <path d="M15 26 Q60 38 105 26 M18 46 Q60 56 102 46" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.5" />
        </g>
      </svg>
    );
  }
  if (theme.kind === "ice") {
    return (
      <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[34%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g ref={(el) => void (refs.current.prop = el)}>
          <path d="M4 38 L14 26 L106 26 L116 38 Z" fill="#cfe6f4" stroke="#6a96b8" strokeWidth="1.2" opacity="0.92" />
          <path d="M20 30 L40 34 L36 37 M70 28 L90 33 M54 31 L60 36" stroke="#ffffff" strokeWidth="1" opacity="0.8" fill="none" />
          {[18, 36, 84, 102].map((x, i) => (
            <path key={i} d={`M${x} 27 L${x + 3} ${14 - (i % 2) * 6} L${x + 6} 27 Z`} fill="#e8f6ff" stroke="#6a96b8" strokeWidth="0.8" />
          ))}
        </g>
      </svg>
    );
  }
  if (theme.kind === "fire") return <FireFront theme={theme} refs={refs} />;
  return null;
};

const FireFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  const id = `tmf${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[34%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <FlameDefs id={id} tint={theme.tint} light={theme.light} />
      <g ref={(el) => void (refs.current.prop = el)} style={{ transformOrigin: "60px 40px", transformBox: "view-box" }}>
        {[22, 40, 80, 98].map((x, i) => (
          <Flame key={i} id={id} x={x} base={39} h={26 + (i % 2) * 6} w={7} tint={theme.tint} light={theme.light} delay={-i * 0.27} />
        ))}
      </g>
    </svg>
  );
};

/** One beat of the trial. `scene` is the scene's box, `hero` the hero's box (both relative to it). */
export function temperBeat(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null, reduced: boolean) {
  const h = boxIn(heroEl, world);
  // The body hardens: a golden pulse runs through you, a small shudder.
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.55, offset: 0.25 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
  if (!reduced) play(heroEl, [{ transform: "none" }, { transform: "translate3d(-1.5px, 0, 0)", offset: 0.2 }, { transform: "translate3d(1.5px, 0, 0)", offset: 0.4 }, { transform: "none" }], { duration: 300 });
  const cx = h.x + h.w / 2;
  switch (theme.kind) {
    case "tub":
      puffs(fx, cx, h.y + h.h * 0.55, "mote", 5, theme.light);
      if (!reduced) play(refs.prop, [{ transform: "none" }, { transform: "translate3d(0, 1px, 0)", offset: 0.3 }, { transform: "none" }], { duration: 400 });
      break;
    case "fire":
      puffs(fx, cx + (Math.random() - 0.5) * h.w, h.y + h.h * 0.85, "mote", 7, theme.light);
      if (!reduced) play(refs.prop, [{ transform: "scale(1)" }, { transform: "scale(1.08, 1.25)", offset: 0.3 }, { transform: "scale(1)" }], { duration: 600 });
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
    case "needles":
      for (let i = 0; i < 4; i++) {
        const tx = cx + (Math.random() - 0.5) * h.w * 0.6;
        const ty = h.y + h.h * (0.25 + Math.random() * 0.5);
        const ang = Math.random() * Math.PI * 2;
        const el = spawn(fx, "tm-needle", tx + Math.cos(ang) * 40, ty + Math.sin(ang) * 40, { rotate: `${(ang * 180) / Math.PI + 180}deg`, background: `linear-gradient(90deg, transparent, #3a3e48 30%, ${theme.light})` });
        if (!el) break;
        const a = el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 0, 0)" },
            { opacity: 1, transform: `translate3d(${-Math.cos(ang) * 36}px, ${-Math.sin(ang) * 36}px, 0)`, offset: 0.6 },
            { opacity: 0, transform: `translate3d(${-Math.cos(ang) * 40}px, ${-Math.sin(ang) * 40}px, 0)` },
          ],
          { duration: 420, delay: i * 90, easing: "cubic-bezier(0.5, 0, 0.8, 0.6)", fill: "backwards" }
        );
        removeOnEnd(a, el);
        window.setTimeout(() => {
          const g = spawn(fx, "gs-glint", tx, ty);
          if (g) removeOnEnd(g.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0.2)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(0.8) rotate(45deg)", offset: 0.4 }, { opacity: 0, transform: "translate(-50%,-50%) scale(0.3) rotate(90deg)" }], { duration: 400 }), g);
        }, 260 + i * 90);
      }
      break;
  }
}

/** A session completes: a surge of light through you and gold rising. */
export function temperDone(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null) {
  const h = boxIn(heroEl, world);
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.95, offset: 0.2 }, { opacity: 0.6, offset: 0.5 }, { opacity: 0 }], { duration: 1500, easing: "ease-out" });
  const col = spawn(fx, "cs-column", h.x + h.w / 2, h.y + h.h);
  if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 0.9, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1400, easing: "ease-out" }), col);
  ring(fx, h.x + h.w / 2, h.y + h.h - 4);
  puffs(fx, h.x + h.w / 2, h.y + h.h * 0.6, "mote", 12, "#ffe8a0");
  void theme;
}
