// Ink-and-gold pieces for the three heavenly tribulations (lightning, fire, wind): the seated
// cultivator, the crackling lightning ring, heavenly flames, wind streaks, and one hit/miss
// effect per element (a bolt flash, an ember burst, a gust swirl). Everything animates with
// transform/opacity only; under prefers-reduced-motion the effects only fade.

import React, { useEffect, useRef } from "react";

export const GOLD = "#e2b85c";
export const GOLD_2 = "#ecc66e";
export const PAPER = "#ece6d6";
export const INK = "#16161b";
export const VERMILION = "#d66054";
export const EASE = "cubic-bezier(.16,1,.3,1)";

/** Small deterministic noise, so a jagged shape is the same on every render. */
const noise = (i: number, seed = 1) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const TRIB_CSS = `
.trib-fx { position: absolute; pointer-events: none; }
.trib-fade { animation: tribFade 620ms ${EASE} both; }
@keyframes tribFade { 0% { opacity: 0 } 10% { opacity: 1 } 100% { opacity: 0 } }

/* lightning */
.trib-bolt { transform-origin: 50% 0; animation: tribBolt 640ms ${EASE} both; }
@keyframes tribBolt {
  0% { opacity: 0; transform: scaleY(.15) }
  10% { opacity: 1; transform: scaleY(1) }
  24% { opacity: .35 } 34% { opacity: 1 } 100% { opacity: 0; transform: scaleY(1) }
}
.trib-flash { animation: tribFlash 520ms ${EASE} both; }
@keyframes tribFlash { 0% { opacity: 0 } 8% { opacity: 1 } 100% { opacity: 0 } }
.trib-ripple { transform-box: fill-box; transform-origin: center; animation: tribRipple 760ms ${EASE} both; }
.trib-ripple.b { animation-delay: 110ms; }
@keyframes tribRipple { 0% { opacity: .95; transform: scale(.7) } 100% { opacity: 0; transform: scale(1.75) } }
/* The ring's spin and crackle run on whole <svg> boxes (compositor), not on shapes inside one (repainted each frame). */
.trib-ring-spin { transform-origin: 50% 50%; animation: tribSpin 9s linear infinite; }
.trib-ring-spin.rev { animation-duration: 6s; animation-direction: reverse; }
@keyframes tribSpin { to { transform: rotate(360deg) } }
.trib-crackle { animation: tribCrackle 180ms steps(2, jump-none) infinite; }
@keyframes tribCrackle { 0% { opacity: .55 } 100% { opacity: 1 } }

/* particles: --r angle, --d distance */
.trib-particle { animation: tribParticle 720ms ${EASE} both; }
@keyframes tribParticle {
  0% { opacity: 0; transform: rotate(var(--r)) translateX(4px) scale(1.2) }
  12% { opacity: 1 }
  100% { opacity: 0; transform: rotate(var(--r)) translateX(var(--d)) scale(.4) }
}
.trib-streak { animation: tribStreak 520ms ${EASE} both; }
@keyframes tribStreak {
  0% { opacity: 0; transform: rotate(var(--r)) translateX(10px) scaleX(.3) }
  25% { opacity: 1 }
  100% { opacity: 0; transform: rotate(var(--r)) translateX(var(--d)) scaleX(1) }
}

/* fire */
.trib-flame { transform-origin: 50% 80%; animation: tribFlicker 260ms ease-in-out infinite alternate; }
@keyframes tribFlicker { 0% { transform: scale(.94, 1.04) } 100% { transform: scale(1.05, .94) } }
.trib-puff { animation: tribPuff 800ms ${EASE} both; }
@keyframes tribPuff { 0% { opacity: .7; transform: translateY(0) scale(.5) } 100% { opacity: 0; transform: translateY(-18px) scale(1.6) } }

/* wind */
.trib-flow { animation: tribFlow 420ms linear infinite; }
@keyframes tribFlow { from { transform: translateX(-14px) } to { transform: translateX(0) } }
.trib-leaf { animation: tribLeaf 1.3s linear infinite; }
@keyframes tribLeaf {
  0% { opacity: 0; transform: translate(-6px, 0) rotate(0deg) }
  15% { opacity: .9 }
  100% { opacity: 0; transform: translate(72px, var(--dy)) rotate(260deg) }
}
.trib-swirl { transform-box: fill-box; transform-origin: center; animation: tribSwirl 760ms ${EASE} both; }
@keyframes tribSwirl {
  0% { opacity: 0; transform: rotate(-80deg) scale(.55) }
  20% { opacity: 1 }
  100% { opacity: 0; transform: rotate(160deg) scale(1.35) }
}
.trib-gale { animation: tribGale 560ms ${EASE} both; }
@keyframes tribGale {
  0% { opacity: 0; transform: translateX(-40%) scaleX(.5) }
  25% { opacity: 1 }
  100% { opacity: 0; transform: translateX(60%) scaleX(1.1) }
}

.trib-pulse { animation: tribPulse 1.4s ease-in-out infinite; }
@keyframes tribPulse { 0%, 100% { opacity: .55 } 50% { opacity: 1 } }

@media (prefers-reduced-motion: reduce) {
  .trib-bolt, .trib-flash, .trib-ripple, .trib-swirl, .trib-gale, .trib-puff { animation: tribFade 520ms ease-out both; }
  .trib-particle, .trib-streak, .trib-leaf { display: none; }
  .trib-ring-spin, .trib-crackle, .trib-flame, .trib-flow, .trib-pulse { animation: none; }
}
`;

/** The shared style block; render once inside each tribulation game. */
export const TribStyle: React.FC = () => <style>{TRIB_CSS}</style>;

/** A quick shake on an element each time `count` grows (a miss). Skipped under reduced motion. */
export function useShake(ref: React.RefObject<HTMLElement | null>, count: number, reduce: boolean | null, push?: [number, number]) {
  useEffect(() => {
    const el = ref.current;
    if (!count || !el || reduce || typeof el.animate !== "function") return;
    const [px, py] = push ?? [0, 0];
    const frames = push
      ? [
          { transform: "translate(0,0)" },
          { transform: `translate(${px}px, ${py}px)`, offset: 0.25 },
          { transform: `translate(${-px * 0.35}px, ${-py * 0.35}px)`, offset: 0.6 },
          { transform: "translate(0,0)" },
        ]
      : [
          { transform: "translateX(0)" },
          { transform: "translateX(-7px)", offset: 0.15 },
          { transform: "translateX(6px)", offset: 0.35 },
          { transform: "translateX(-4px)", offset: 0.55 },
          { transform: "translateX(2px)", offset: 0.75 },
          { transform: "translateX(0)" },
        ];
    el.animate(frames, { duration: 420, easing: "ease-out" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);
}

/** The cultivator seated in meditation, ink with gold lines. `glow` lights the dantian; `tone` tints it. */
const CultivatorInner: React.FC<{ size: number; tone?: "calm" | "good" | "bad"; className?: string; style?: React.CSSProperties }> = ({
  size,
  tone = "calm",
  className,
  style,
}) => {
  const line = tone === "bad" ? VERMILION : GOLD;
  const core = tone === "bad" ? VERMILION : tone === "good" ? "#fff1c8" : GOLD_2;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className={className} style={{ overflow: "visible", ...style }}>
      <defs>
        <radialGradient id="tribHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD_2} stopOpacity=".32" />
          <stop offset="60%" stopColor={GOLD} stopOpacity=".1" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tribRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2620" />
          <stop offset="100%" stopColor="#111115" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="34" r="30" fill="url(#tribHalo)" />
      <circle cx="32" cy="18.5" r="11.5" fill="none" stroke={GOLD} strokeOpacity=".28" strokeWidth=".8" />
      {/* knees and crossed legs */}
      <path d="M10 51 C14 43.5 25 43 32 46.5 C39 43 50 43.5 54 51 C46 55.5 18 55.5 10 51 Z" fill="url(#tribRobe)" stroke={line} strokeWidth="1.1" strokeLinejoin="round" />
      {/* robe */}
      <path d="M32 24 C26 24.3 22.2 27.2 21 33 L18.8 45.5 C25 48.5 39 48.5 45.2 45.5 L43 33 C41.8 27.2 38 24.3 32 24 Z" fill="url(#tribRobe)" stroke={line} strokeWidth="1.1" strokeLinejoin="round" />
      {/* collar and sleeves */}
      <path d="M27.8 25.2 L32 33.5 L36.2 25.2" fill="none" stroke={line} strokeOpacity=".75" strokeWidth=".9" strokeLinecap="round" />
      <path d="M22.4 31 C23.5 36 25.5 40 29 42.2 M41.6 31 C40.5 36 38.5 40 35 42.2" fill="none" stroke={line} strokeOpacity=".55" strokeWidth=".8" strokeLinecap="round" />
      {/* hands in the lap */}
      <ellipse cx="32" cy="42.6" rx="4.6" ry="2.1" fill="#1d1b18" stroke={line} strokeOpacity=".8" strokeWidth=".8" />
      {/* head, topknot and pin */}
      <circle cx="32" cy="18.5" r="5.4" fill="#1a1916" stroke={line} strokeWidth="1.1" />
      <ellipse cx="32" cy="12.4" rx="2.3" ry="1.8" fill="#1a1916" stroke={line} strokeWidth=".9" />
      <path d="M28.6 12 L35.6 12.8" stroke={GOLD_2} strokeWidth=".8" strokeLinecap="round" />
      {/* dantian */}
      <circle cx="32" cy="38.6" r="3.4" fill={core} opacity=".22" />
      <circle cx="32" cy="38.6" r="1.5" fill={core} />
      {/* the rock beneath */}
      <path d="M6 55.5 C16 58.6 48 58.6 58 55.5" fill="none" stroke={GOLD} strokeOpacity=".45" strokeWidth="1" strokeLinecap="round" />
      <path d="M14 58.6 C24 60.4 40 60.4 50 58.6" fill="none" stroke={GOLD} strokeOpacity=".22" strokeWidth=".8" strokeLinecap="round" />
    </svg>
  );
};
/** Drawn again only when its props change: the minigames re-render every frame (breakthrough stutter, Dec 2026). */
export const Cultivator = React.memo(CultivatorInner);

/** A jagged closed ring of radius r around (50,50), for the lightning ring. */
export function jaggedRing(r: number, points: number, amp: number, seed: number): string {
  let d = "";
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const rr = r + (noise(i, seed) - 0.5) * 2 * amp;
    d += `${i ? "L" : "M"}${(50 + Math.cos(a) * rr).toFixed(2)} ${(50 + Math.sin(a) * rr).toFixed(2)} `;
  }
  return d + "Z";
}

/** A zig-zag bolt from (x0,y0) to (x1,y1), seeded so each strike has its own shape. */
function boltPath(x0: number, y0: number, x1: number, y1: number, steps: number, spread: number, seed: number): string {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t + (noise(i, seed) - 0.5) * 2 * spread;
    const y = y0 + (y1 - y0) * t + (noise(i + 40, seed) - 0.5) * spread * 0.6;
    d += ` L${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${d} L${x1} ${y1}`;
}

const RAYS8 = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * A bolt lands. Sits over a square stage (left 0, width 100%) and reaches one stage-height above it.
 * ok: the bolt breaks on the golden shield and forks away; otherwise it strikes through in a white flash.
 * shieldR is the shield's radius as a fraction of the stage width.
 */
export const BoltStrike: React.FC<{ ok: boolean; seed: number; shieldR: number }> = ({ ok, seed, shieldR }) => {
  const endY = ok ? 150 - shieldR * 100 : 146;
  const main = boltPath(50 + (noise(seed, 3) - 0.5) * 16, 0, 50, endY, 11, 7, seed);
  const forkA = boltPath(50, endY, 22, endY + 14, 4, 4, seed + 7);
  const forkB = boltPath(50, endY, 78, endY + 10, 4, 4, seed + 11);
  const branch = boltPath(48 + (noise(seed, 5) - 0.5) * 10, 60, 30 + noise(seed, 9) * 10, 92, 4, 4, seed + 3);
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 150"
        preserveAspectRatio="none"
        className="trib-fx trib-bolt"
        style={{ left: 0, width: "100%", bottom: "50%", height: "150%", overflow: "visible" }}
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={main} stroke={ok ? GOLD_2 : "#dfe3ff"} strokeOpacity=".22" strokeWidth="7" />
          <path d={branch} stroke="#dfe3ff" strokeOpacity=".5" strokeWidth=".9" />
          <path d={main} stroke={ok ? "#fff3cf" : "#fbfaff"} strokeWidth="1.8" />
          {ok && (
            <>
              <path d={forkA} stroke={GOLD_2} strokeWidth="1.3" />
              <path d={forkB} stroke={GOLD_2} strokeWidth="1.3" />
            </>
          )}
        </g>
      </svg>
      {/* the flash across the stage */}
      <span
        aria-hidden="true"
        className="trib-fx trib-flash inset-0 rounded-full"
        style={{
          background: ok
            ? "radial-gradient(circle, rgba(236,198,110,.42) 0%, rgba(236,198,110,.12) 42%, transparent 70%)"
            : "radial-gradient(circle, rgba(251,250,255,.85) 0%, rgba(214,96,84,.35) 45%, rgba(214,96,84,0) 72%)",
        }}
      />
      <svg aria-hidden="true" viewBox="0 0 100 100" className="trib-fx inset-0 h-full w-full overflow-visible">
        <circle className="trib-ripple" cx="50" cy="50" r={shieldR * 100} fill="none" stroke={ok ? GOLD_2 : VERMILION} strokeWidth="1.6" />
        <circle className="trib-ripple b" cx="50" cy="50" r={shieldR * 100} fill="none" stroke={ok ? GOLD : VERMILION} strokeOpacity=".6" strokeWidth="1" />
      </svg>
      <span aria-hidden="true" className="trib-fx left-1/2 top-1/2 h-0 w-0">
        {RAYS8.map((deg, i) => (
          <span
            key={deg}
            className="trib-particle absolute -mt-px h-[2px] w-[12px] rounded-full"
            style={{
              background: ok ? GOLD_2 : "#fbfaff",
              ["--r" as string]: `${deg + 22}deg`,
              ["--d" as string]: `${(ok ? 60 : 44) + (i % 3) * 10}px`,
              animationDelay: "60ms",
            }}
          />
        ))}
      </span>
    </>
  );
};

/** Embers fly out from a point: gold when a spark is quenched (with a curl of steam), vermilion when it burns. */
export const EmberBurst: React.FC<{ ok: boolean; x: number; y: number; big?: boolean }> = ({ ok, x, y, big }) => {
  const n = big ? 12 : 10;
  return (
    <span aria-hidden="true" className="trib-fx h-0 w-0" style={{ left: x, top: y }}>
      <span
        className="trib-flash absolute rounded-full"
        style={{
          width: big ? 150 : 110,
          height: big ? 150 : 110,
          left: big ? -75 : -55,
          top: big ? -75 : -55,
          background: ok
            ? "radial-gradient(circle, rgba(255,241,200,.7) 0%, rgba(236,198,110,.25) 40%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,226,190,.75) 0%, rgba(214,96,84,.45) 38%, transparent 70%)",
        }}
      />
      <span
        className="trib-ripple absolute rounded-full"
        style={{
          width: big ? 72 : 52,
          height: big ? 72 : 52,
          left: big ? -36 : -26,
          top: big ? -36 : -26,
          boxShadow: `inset 0 0 0 1.5px ${ok ? GOLD_2 : VERMILION}`,
        }}
      />
      {ok && (
        <span
          className="trib-puff absolute rounded-full"
          style={{ width: 34, height: 34, left: -17, top: -24, background: "radial-gradient(circle, rgba(236,230,214,.5), transparent 70%)" }}
        />
      )}
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          className="trib-particle absolute rounded-full"
          style={{
            width: i % 3 === 0 ? 5 : 3.5,
            height: i % 3 === 0 ? 5 : 3.5,
            left: -2,
            top: -2,
            background: ok ? (i % 2 ? GOLD_2 : "#fff1c8") : i % 2 ? VERMILION : "#f0a05a",
            ["--r" as string]: `${(360 / n) * i + noise(i, 2) * 20}deg`,
            ["--d" as string]: `${(big ? 54 : 38) + noise(i, 4) * (big ? 30 : 22)}px`,
          }}
        />
      ))}
    </span>
  );
};

/** A heavenly flame: a teardrop of fire, its tail trailing away from where it is heading. Drawn at a fixed size and
 *  scaled and turned by `transform` (compositor), its heat in tenths: redrawn about ten times on its way in, not every
 *  frame (breakthrough stutter, Dec 2026). */
const FLAME_PX = 56;
const HeavenlyFlameArt = React.memo(({ heat }: { heat: number }) => {
  const mid = heat > 0.65 ? VERMILION : "#f0a05a";
  return (
    <svg viewBox="0 0 40 40" width={FLAME_PX} height={FLAME_PX} aria-hidden="true" className="pointer-events-none" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`tribFlame${heat > 0.65 ? "Hot" : "Warm"}`} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#fffbe8" />
          <stop offset="35%" stopColor={GOLD_2} />
          <stop offset="75%" stopColor={mid} />
          <stop offset="100%" stopColor="#7a2a1c" />
        </radialGradient>
        <radialGradient id="tribFlameGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0a05a" stopOpacity=".55" />
          <stop offset="45%" stopColor={VERMILION} stopOpacity=".22" />
          <stop offset="100%" stopColor={VERMILION} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="22" r="19" fill="url(#tribFlameGlow)" opacity={0.45 + heat * 0.55} />
      {/* the flame points up in its own frame (toward the dantian once rotated) */}
      <g>
        <path
          d="M20 4 C23 10 29 14 28 22 C27.4 28 24 31.5 20 31.5 C16 31.5 12.6 28 12 22 C11.6 17 15 15 16 11 C17 14 18.5 15 19.6 15.4 C19 11 19 7 20 4 Z"
          fill={`url(#tribFlame${heat > 0.65 ? "Hot" : "Warm"})`}
          stroke="#2a1410"
          strokeOpacity=".65"
          strokeWidth=".9"
          strokeLinejoin="round"
        />
        <path d="M20 17 C22 20 23.4 22.4 22.6 25.4 C22 27.6 21 28.6 20 28.6 C18.4 28.6 17.2 27 17.4 24.6 C17.6 22 19.4 20.6 20 17 Z" fill="#fffbe8" opacity=".85" />
      </g>
    </svg>
  );
});

export const HeavenlyFlame: React.FC<{ heat: number; angleDeg: number; size: number }> = ({ heat, angleDeg, size }) => (
  <span
    className="pointer-events-none block"
    style={{ width: FLAME_PX, height: FLAME_PX, transform: `rotate(${angleDeg}deg) scale(${size / FLAME_PX})`, willChange: "transform" }}
  >
    {/* The flicker runs on this box, not on a shape inside the drawing, so the compositor plays it. */}
    <span className="trib-flame block h-full w-full">
      <HeavenlyFlameArt heat={Math.round(heat * 10) / 10} />
    </span>
  </span>
);

/** A gust swirls around the cultivator: gold curls when braced, vermilion and paper when it bowls you over. */
export const GustSwirl: React.FC<{ ok: boolean; fromDeg: number }> = ({ ok, fromDeg }) => {
  const c1 = ok ? GOLD_2 : VERMILION;
  const c2 = ok ? PAPER : "#f1eee6";
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="trib-fx inset-0 h-full w-full overflow-visible">
        <g className="trib-swirl" fill="none" strokeLinecap="round">
          <path d="M50 26 C66 26 76 38 74 52 C72 64 60 70 50 66 C42 63 40 54 46 50" stroke={c1} strokeWidth="2.2" />
          <path d="M50 74 C34 74 24 62 26 48 C28 36 40 30 50 34 C58 37 60 46 54 50" stroke={c2} strokeOpacity=".75" strokeWidth="1.6" />
          <path d="M30 30 C38 22 52 20 62 24" stroke={c1} strokeOpacity=".55" strokeWidth="1.2" />
          <path d="M70 70 C62 78 48 80 38 76" stroke={c2} strokeOpacity=".45" strokeWidth="1.2" />
        </g>
      </svg>
      {/* the gale sweeps across, from the side it came from */}
      <span aria-hidden="true" className="trib-fx inset-0" style={{ transform: `rotate(${fromDeg}deg)` }}>
        {[30, 44, 58, 70].map((y, k) => (
          <span
            key={y}
            className="trib-gale absolute h-[2px] rounded-full"
            style={{
              top: `${y}%`,
              left: `${8 + (k % 2) * 14}%`,
              width: "62%",
              animationDelay: `${k * 40}ms`,
              background: `linear-gradient(90deg, transparent, ${ok ? "rgba(236,230,214,.5)" : "rgba(241,238,230,.75)"} 70%, transparent)`,
            }}
          />
        ))}
      </span>
      <span
        aria-hidden="true"
        className="trib-fx trib-flash inset-0"
        style={{
          background: ok
            ? "radial-gradient(circle, rgba(236,198,110,.3) 0%, transparent 55%)"
            : "radial-gradient(circle, rgba(214,96,84,.4) 0%, rgba(214,96,84,.12) 45%, transparent 70%)",
        }}
      />
    </>
  );
};

/** Watch an element's width (visual-only, to place pieces with transforms instead of left/top). */
export function useWidth<T extends HTMLElement>(fallback: number): [React.RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [w, setW] = React.useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setW(el.clientWidth || fallback);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || fallback));
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, w];
}
