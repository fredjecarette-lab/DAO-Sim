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
import { Grain } from "./grain";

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
/** The hairline gold of the minigames' pieces. */
const GOLD = "#d9b465";

/** A flame in the minigames' manner: a translucent body fading upward, a soft heart, a fine pale hairline at its core. */
const Flame: React.FC<{ x: number; base: number; h: number; w: number; tint: string; light: string; delay: number; id: string }> = ({ x, base, h, w, light, delay, id }) => {
  const d = (k: number) =>
    `M${x - w * k} ${base} C ${x - w * k * 1.15} ${base - h * 0.45 * k}, ${x - w * 0.25 * k} ${base - h * 0.6 * k}, ${x + w * 0.08} ${base - h * k} C ${x + w * 0.35 * k} ${base - h * 0.55 * k}, ${x + w * k * 1.2} ${base - h * 0.4 * k}, ${x + w * k} ${base} Z`;
  return (
    <g className="cs-flame" style={{ animationDelay: `${delay}s` }}>
      <path d={d(1)} fill={`url(#${id})`} opacity="0.8" />
      <path d={d(0.58)} fill={`url(#${id}h)`} opacity="0.75" />
      <path d={`M${x} ${base - 1} Q ${x - w * 0.2} ${base - h * 0.4}, ${x + w * 0.06} ${base - h * 0.78}`} fill="none" stroke="#fff6dc" strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
    </g>
  );
};
const FlameDefs: React.FC<{ id: string; tint: string; light: string }> = ({ id, tint, light }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor={tint} />
      <stop offset="0.55" stopColor={tint} stopOpacity="0.75" />
      <stop offset="1" stopColor={light} stopOpacity="0" />
    </linearGradient>
    <linearGradient id={`${id}h`} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#fff2c8" />
      <stop offset="0.5" stopColor={light} stopOpacity="0.8" />
      <stop offset="1" stopColor={light} stopOpacity="0" />
    </linearGradient>
    <radialGradient id={`${id}g`}>
      <stop offset="0" stopColor={light} stopOpacity="0.4" />
      <stop offset="1" stopColor={tint} stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a3a2a" />
      <stop offset="1" stopColor="#17110e" />
    </linearGradient>
  </defs>
);
/** The low bronze ring the flames rise from, gold-edged, with the fire's light on its lip. */
const FireRing: React.FC<{ id: string; cy: number; rx: number; ry: number; tint: string; front: boolean }> = ({ id, cy, rx, ry, tint, front }) => {
  const arc = (r: number, ry2: number) => (front ? `M${60 - r} ${cy} A ${r} ${ry2} 0 0 0 ${60 + r} ${cy}` : `M${60 - r} ${cy} A ${r} ${ry2} 0 0 1 ${60 + r} ${cy}`);
  return (
    <g>
      <path d={arc(rx, ry)} fill="none" stroke={`url(#${id}r)`} strokeWidth="3.2" strokeLinecap="round" />
      <path d={arc(rx, ry)} fill="none" stroke={tint} strokeWidth="1.2" opacity="0.35" transform="translate(0 -1.2)" strokeLinecap="round" />
      <path d={arc(rx + 1.5, ry + 1.2)} fill="none" stroke={GOLD} strokeWidth="0.45" opacity="0.7" />
      <path d={arc(rx - 1.5, ry - 1.2)} fill="none" stroke={GOLD} strokeWidth="0.35" opacity="0.45" />
    </g>
  );
};

/** A floating skystone: dark faceted rock, a lit face, a gold hairline edge, a faint glow of the void's light. */
const SkyStone: React.FC<{ tint: string; light: string; seed: number }> = ({ tint, light, seed }) => {
  const shapes = ["M2 8 L6 2 L14 1 L19 6 L16 12 L7 13 Z", "M1 6 L5 1 L12 2 L19 4 L18 11 L9 13 L3 11 Z", "M3 7 L8 1 L15 3 L18 9 L12 13 L5 12 Z"];
  const facets = ["M6 2 L9 7 L14 1 M9 7 L16 12", "M5 1 L10 6 L19 4 M10 6 L9 13", "M8 1 L10 7 L18 9 M10 7 L5 12"];
  return (
    <svg viewBox="0 0 20 14" width="100%" height="100%" overflow="visible" aria-hidden="true">
      <path d={shapes[seed % 3]} fill={light} opacity="0.18" transform="translate(10 7) scale(1.35) translate(-10 -7)" style={{ filter: "blur(1.5px)" }} />
      <path d={shapes[seed % 3]} fill={`color-mix(in srgb, ${tint} 45%, #121016)`} stroke={GOLD} strokeWidth="0.5" strokeOpacity="0.7" strokeLinejoin="round" />
      <path d={facets[seed % 3]} fill="none" stroke={light} strokeWidth="0.35" opacity="0.45" />
    </svg>
  );
};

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
          <path d="M30 104 L40 84 M90 104 L80 84" stroke="#241a14" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 104 L40 84 M90 104 L80 84" stroke={GOLD} strokeWidth="0.4" opacity="0.5" />
          <ellipse filter="url(#tm-grain)" cx="60" cy="58" rx="40" ry="38" fill="#4a1814" stroke={GOLD} strokeOpacity="0.75" strokeWidth="0.7" />
          <ellipse cx="60" cy="58" rx="37" ry="35" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.45" />
          <defs>
            <Grain id="tm-grain" />
            <radialGradient id="tm-skin" cx="0.42" cy="0.38" r="0.7">
              <stop offset="0" stopColor="#d6c49c" />
              <stop offset="0.7" stopColor="#b9a47a" />
              <stop offset="1" stopColor="#8a7552" />
            </radialGradient>
          </defs>
          <ellipse filter="url(#tm-grain)" cx="60" cy="58" rx="32" ry="30" fill="url(#tm-skin)" stroke={GOLD} strokeWidth="0.6" />
          <ellipse cx="60" cy="58" rx="32" ry="30" fill={theme.tint} opacity="0.1" />
          <circle cx="60" cy="58" r="13" fill="none" stroke="#9a2a1e" strokeWidth="0.9" opacity="0.8" />
          <circle cx="60" cy="58" r="10.5" fill="none" stroke="#9a2a1e" strokeWidth="0.4" opacity="0.6" />
          <path d="M60 47.5 Q 66 52.5 60 58 Q 54 63.5 60 68.5" fill="none" stroke="#9a2a1e" strokeWidth="0.9" opacity="0.8" strokeLinecap="round" />
          <circle cx="60" cy="52.5" r="1.4" fill="#9a2a1e" opacity="0.75" />
          <circle cx="60" cy="63.5" r="1.4" fill="none" stroke="#9a2a1e" strokeWidth="0.5" opacity="0.75" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={60 + Math.cos(a) * 34.5} cy={58 + Math.sin(a) * 32.5} r="1.1" fill="#ecc66e" stroke="#7a5a1e" strokeWidth="0.3" />;
          })}
        </g>
      </svg>
    );
  }
  if (theme.kind === "void") {
    return (
      <div className="tm-void absolute inset-0" style={{ ["--tm" as string]: theme.tint, ["--tm-l" as string]: theme.light }}>
        {[0, 1, 2].map((i) => (
          <i key={i}>
            <SkyStone tint={theme.tint} light={theme.light} seed={i} />
          </i>
        ))}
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
      <FireRing id={id} cy={55} rx={50} ry={7} tint={theme.tint} front={false} />
      {[16, 31, 46, 74, 89, 104].map((x, i) => (
        <Flame key={i} id={id} x={x} base={55 - Math.sqrt(Math.max(0, 1 - ((x - 60) / 50) ** 2)) * 7} h={24 + (i % 3) * 6} w={5.5} tint={theme.tint} light={theme.light} delay={-i * 0.21} />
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
          <Grain id="tm-grain" />
          <linearGradient id="tm-wood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1e1612" />
            <stop offset="0.4" stopColor="#4a3424" />
            <stop offset="1" stopColor="#17110e" />
          </linearGradient>
        </defs>
        <g ref={(el) => void (refs.current.prop = el)}>
          <ellipse cx="60" cy="14" rx="46" ry="8" fill={theme.tint} stroke={GOLD} strokeOpacity="0.7" strokeWidth="0.6" />
          <ellipse cx="54" cy="12" rx="22" ry="3" fill={theme.light} opacity={sand ? 0.25 : 0.4} />
          {sand && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={22 + i * 5.5} cy={14 + ((i * 7) % 5) - 2} r="0.9" fill="#2a2c30" opacity="0.6" />)}
          <path filter="url(#tm-grain)" d="M14 14 Q16 54 30 58 L90 58 Q104 54 106 14 Q60 26 14 14 Z" fill="url(#tm-wood)" stroke={GOLD} strokeOpacity="0.6" strokeWidth="0.6" strokeLinejoin="round" />
          {[24, 38, 52, 66, 80, 94].map((x) => (
            <path key={x} d={`M${x} ${17 + Math.abs(x - 60) * 0.06} L${x + (x < 60 ? 1 : -1)} 57`} stroke="#c9a878" strokeWidth="0.35" opacity="0.3" />
          ))}
          <path d="M15 26 Q60 38 105 26 M18 46 Q60 56 102 46" fill="none" stroke="#6a5226" strokeWidth="1.8" />
          <path d="M15 25.4 Q60 37.4 105 25.4 M18 45.4 Q60 55.4 102 45.4" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.85" />
        </g>
      </svg>
    );
  }
  if (theme.kind === "ice") {
    return (
      <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[34%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g ref={(el) => void (refs.current.prop = el)}>
          <defs>
            <linearGradient id="tm-ice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e6f4fc" stopOpacity="0.7" />
              <stop offset="0.45" stopColor="#7fa6c2" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1e3446" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="tm-icicle" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#4a6e88" stopOpacity="0.7" />
              <stop offset="1" stopColor="#f2fbff" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path d="M4 38 L14 26 L106 26 L116 38 Z" fill="url(#tm-ice)" />
          <path d="M14 26 L106 26" stroke="#ffffff" strokeWidth="0.6" opacity="0.75" />
          <path d="M4 38 L14 26 M116 38 L106 26 M4 38 L116 38" stroke="rgba(242, 248, 255, 0.55)" strokeWidth="0.45" fill="none" />
          <path d="M20 29.5 L40 33.5 L36 36.5 M70 28 L90 32.5 L94 36 M54 30.5 L60 35.5" stroke="#f2fbff" strokeWidth="0.45" opacity="0.7" fill="none" />
          <path d="M28 27.2 L48 27.2 M66 27.2 L80 27.2" stroke="#ffffff" strokeWidth="0.9" opacity="0.35" strokeLinecap="round" />
          {[18, 36, 84, 102].map((x, i) => (
            <g key={i}>
              <path d={`M${x} 27 L${x + 3} ${14 - (i % 2) * 6} L${x + 6} 27 Z`} fill="url(#tm-icicle)" stroke="rgba(242, 251, 255, 0.75)" strokeWidth="0.4" strokeLinejoin="round" />
              <path d={`M${x + 3} ${15 - (i % 2) * 6} L${x + 3.4} 26.5`} stroke="#ffffff" strokeWidth="0.35" opacity="0.6" />
            </g>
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
          <Flame key={i} id={id} x={x} base={33 + Math.sqrt(Math.max(0, 1 - ((x - 60) / 50) ** 2)) * 5} h={20 + (i % 2) * 5} w={5} tint={theme.tint} light={theme.light} delay={-i * 0.27} />
        ))}
        <FireRing id={id} cy={33} rx={50} ry={6} tint={theme.tint} front={true} />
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
