import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { GOLD_HI, GatherHud, GatherStyle, InkBurst, PAPER, VERMILION } from "./gatherPieces";
import { Piece } from "./playArt";

const CASTS = 3;
const PAUSE_MS = 450;

type Phase = "waiting" | "bite" | "hooked" | "spooked" | "missed";

interface Cast {
  outcome: "hooked" | "spooked" | "missed";
  /** 0..1, 1 = instant reaction (hooked casts only). */
  speed: number;
}

/**
 * Fishing: the float bobs on the water. After a random wait it dips with a splash
 * (and a haptic pulse). Tap within the hook window to hook the fish. Tapping before
 * the dip spooks the fish and loses that cast.
 */
export const FishingGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // 550ms at 0.2, 350ms at 1. Worst case total: 3 * (2000 + 600 + 450) ≈ 9.2s.
  const windowMs = Math.round(600 - difficulty * 250);
  const reduce = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("waiting");
  const [castIdx, setCastIdx] = useState(0);
  const [casts, setCasts] = useState<Cast[]>([]);

  const phaseRef = useRef<Phase>("waiting");
  const biteAt = useRef(0);
  const castsRef = useRef<Cast[]>([]);
  const doneRef = useRef(false);
  const timers = useRef(new Set<number>());
  const stepTimer = useRef<number | null>(null);

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
    return id;
  };
  const clearStep = () => {
    if (stepTimer.current != null) {
      window.clearTimeout(stepTimer.current);
      timers.current.delete(stepTimer.current);
      stepTimer.current = null;
    }
  };
  const go = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const res = castsRef.current;
    const hooked = res.filter((c) => c.outcome === "hooked").length;
    const spooked = res.filter((c) => c.outcome === "spooked").length;
    const missed = res.filter((c) => c.outcome === "missed").length;
    // A hook is worth 0.75 plus up to 0.25 for a quick reaction.
    const quality = res.reduce((s, c) => s + (c.outcome === "hooked" ? 0.75 + 0.25 * c.speed : 0), 0) / CASTS;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail:
        hooked === CASTS
          ? quality >= 0.9
            ? "Hooked every fish the instant it bit."
            : `Hooked all ${CASTS} fish.`
          : hooked === 0
          ? spooked >= missed
            ? "Struck too early and spooked the fish."
            : "Too slow: the fish stole the bait."
          : `Hooked ${hooked} of ${CASTS} fish.`,
      stats: { hooked, spooked, missed },
    });
  };

  const startCast = (i: number) => {
    if (doneRef.current) return;
    if (i >= CASTS) {
      finish();
      return;
    }
    setCastIdx(i);
    go("waiting");
    const wait = 1000 + Math.random() * 1000;
    stepTimer.current = later(() => {
      if (phaseRef.current !== "waiting") return;
      biteAt.current = performance.now();
      go("bite");
      haptic.pulse(1);
      stepTimer.current = later(() => endCast("missed", 0), windowMs);
    }, wait);
  };

  const endCast = (outcome: Cast["outcome"], speed: number) => {
    if (doneRef.current) return;
    clearStep();
    castsRef.current = [...castsRef.current, { outcome, speed }];
    setCasts(castsRef.current);
    go(outcome);
    const next = castsRef.current.length;
    later(() => startCast(next), PAUSE_MS);
  };

  useEffect(() => {
    startCast(0);
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.clear();
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tap = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    if (phaseRef.current === "waiting") {
      haptic.fail();
      endCast("spooked", 0);
    } else if (phaseRef.current === "bite") {
      const rt = performance.now() - biteAt.current;
      haptic.tap();
      endCast("hooked", Math.max(0, 1 - rt / windowMs));
    }
  };

  // Visual only: how far the float sits below its rest line (px); it dips on a bite and jumps when hooked.
  const floatY = phase === "bite" ? 14 : phase === "hooked" ? -16 : phase === "missed" ? 4 : 0;
  const failed = phase === "spooked" || phase === "missed";

  /** The float, shown twice: bright above the water line, faint below it. */
  const floatBody = <Piece id="float" className="block h-[104px] w-auto" />;
  const floatMotion = (child: React.ReactNode) => (
    <span
      className="absolute inset-0 block"
      style={{
        transform: `translateY(${floatY}px)`,
        transition: reduce ? "none" : `transform ${phase === "hooked" ? 220 : 120}ms cubic-bezier(.16,1,.3,1)`,
      }}
    >
      <span key={`bob-${castIdx}-${phase}`} className={`absolute inset-0 block ${phase === "waiting" ? "gp-bob" : ""} ${phase === "spooked" ? "gp-shake" : ""}`}>
        {child}
      </span>
    </span>
  );

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <GatherStyle />
      <style>{WATER_CSS}</style>
      <p className="mg-prompt">
        Wait for the float to <span className="mg-em">dip</span>, then tap at once.
      </p>

      <GatherHud
        label={`Cast ${Math.min(castIdx + 1, CASTS)} / ${CASTS}`}
        pips={Array.from({ length: CASTS }, (_, i) =>
          casts[i] === undefined ? (i === casts.length ? "now" : undefined) : casts[i].outcome === "hooked" ? "done" : "miss"
        )}
      />

      <button
        type="button"
        aria-label={phase === "bite" ? "The float dipped, hook now" : "Water, tap when the float dips"}
        onPointerDown={tap}
        onContextMenu={(e) => e.preventDefault()}
        className="mg-stage block h-72 w-full"
        style={{
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
          background: "radial-gradient(120% 90% at 50% 45%, rgba(40,110,120,.16) 0%, rgba(10,40,52,.3) 60%, rgba(6,20,30,.6) 100%) padding-box",
        }}
      >
        {/* Light moving on the painted pond, a koi circling the bait, two lotus leaves */}
        <span aria-hidden="true" className="fs-glim" />
        <span aria-hidden="true" className="fs-glim b" />
        <span aria-hidden="true" className="absolute left-1/2 top-[62%] h-0 w-0">
          <span className={reduce ? "block" : "fs-swim"} style={{ opacity: failed ? 0 : 1, transition: "opacity 300ms ease" }}>
            <svg viewBox="-34 -14 68 28" className="absolute -left-[88px] -top-[14px] h-[28px] w-[68px] overflow-visible">
              <path d="M30 0 C22 -9 2 -10 -12 -3 C-19 -5 -26 -10 -33 -10 C-29 -4 -29 4 -33 10 C-26 10 -19 5 -12 3 C2 10 22 9 30 0 Z M8 -7 L-1 -14 L-4 -6 Z M8 7 L-1 14 L-4 6 Z" fill="#06131a" opacity=".55" />
              <path d="M26 0 C18 -4 0 -4 -10 0" fill="none" stroke="#f08a4a" strokeWidth="3" opacity=".5" strokeLinecap="round" />
            </svg>
          </span>
        </span>
        {[
          { x: 15, y: 83, w: 104, flip: 1 },
          { x: 89, y: 13, w: 74, flip: -1 },
        ].map((pad) => (
          <span key={pad.x} aria-hidden="true" className="gp-bob pointer-events-none absolute" style={{ left: `${pad.x}%`, top: `${pad.y}%`, width: pad.w, marginLeft: -pad.w / 2, marginTop: -pad.w * 0.33, animationDuration: "3.6s" }}>
            <Piece id="pad" className="w-full" style={{ transform: `scaleX(${pad.flip})`, filter: "drop-shadow(0 6px 5px rgba(0,0,0,.45))" }} />
          </span>
        ))}

        {/* Ink ripples around the float */}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[56%] h-0 w-0">
          <svg viewBox="-60 -20 120 40" className="absolute -left-[60px] -top-[20px] h-[40px] w-[120px] overflow-visible">
            <ellipse cx="0" cy="0" rx="20" ry="5" fill="none" stroke={PAPER} strokeOpacity=".35" strokeWidth="1" />
            {phase === "waiting" && !reduce && (
              <g key={`rip-${castIdx}`} fill="none" stroke={PAPER} strokeWidth="1">
                <ellipse className="gp-ripple" cx="0" cy="0" rx="30" ry="7.5" strokeOpacity=".55" />
                <ellipse className="gp-ripple b" cx="0" cy="0" rx="30" ry="7.5" strokeOpacity=".55" />
              </g>
            )}
            {(phase === "bite" || phase === "hooked") && (
              <g key={`splash-${castIdx}`} fill="none" stroke={GOLD_HI}>
                <ellipse className="gp-splash" cx="0" cy="0" rx="24" ry="6" strokeWidth="2" />
                <ellipse className="gp-splash b" cx="0" cy="0" rx="24" ry="6" strokeWidth="1.2" opacity=".7" />
              </g>
            )}
            {failed && (
              <ellipse
                key={`fail-${castIdx}`}
                className="gp-splash"
                cx="0"
                cy="0"
                rx="24"
                ry="6"
                fill="none"
                stroke={phase === "spooked" ? VERMILION : PAPER}
                strokeOpacity={phase === "spooked" ? 1 : 0.5}
                strokeWidth="1.6"
              />
            )}
          </svg>
          {phase === "hooked" && !reduce && <InkBurst key={`hook-${castIdx}`} x={0} y={-28} tone="gold" size={150} />}
          {phase === "spooked" && !reduce && <InkBurst key={`spook-${castIdx}`} x={0} y={0} tone="miss" size={90} />}
        </span>

        {/* Above the water: the float and the line running up to the rod */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[56%] overflow-hidden">
          {floatMotion(
            <>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute left-1/2 h-full w-1/2 overflow-visible"
                style={{ bottom: 53 }}
              >
                <path
                  d="M0 100 C30 80 62 34 104 -6"
                  fill="none"
                  stroke={PAPER}
                  strokeOpacity={phase === "bite" ? 0.75 : 0.45}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="absolute left-1/2 -translate-x-1/2" style={{ bottom: -50 }}>
                {floatBody}
              </span>
            </>
          )}
        </span>
        {/* Below the water: the float's sunken half, dim */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[56%] overflow-hidden opacity-45">
          {floatMotion(
            <span className="absolute left-1/2 -translate-x-1/2" style={{ top: -54 }}>
              {floatBody}
            </span>
          )}
        </span>
      </button>

      <p
        className="mg-caption h-5"
        style={{ color: phase === "bite" || phase === "hooked" ? GOLD_HI : failed ? "#eba79f" : undefined }}
      >
        {phase === "waiting"
          ? "Steady… wait for it"
          : phase === "bite"
          ? "Now!"
          : phase === "hooked"
          ? "Hooked!"
          : phase === "spooked"
          ? "Too early, the fish fled"
          : "It stole the bait"}
      </p>
    </div>
  );
};

/** Two bands of light sliding over the water at their own pace. */
const GLIM = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><g fill="none" stroke="#dff6ef" stroke-linecap="round"><path d="M10 18q22-9 44 0t44 0" stroke-width="2"/><path d="M136 34q16-7 32 0t32 0" stroke-width="1.4"/><path d="M48 62q26-10 52 0t52 0" stroke-width="2.2"/><path d="M176 84q14-6 28 0t28 0" stroke-width="1.6"/><path d="M16 104q18-7 36 0t36 0" stroke-width="1.5"/></g></svg>`
);
const WATER_CSS = `
.fs-glim { position: absolute; left: -240px; right: 0; top: 0; bottom: 0; pointer-events: none; opacity: .2; background: url("data:image/svg+xml,${GLIM}"); animation: fsGlim 11s linear infinite; }
.fs-glim.b { opacity: .13; background-size: 340px 170px; left: -340px; animation: fsGlimB 17s linear infinite reverse; }
@keyframes fsGlim { to { transform: translate3d(240px, 0, 0); } }
@keyframes fsGlimB { to { transform: translate3d(340px, 0, 0); } }
.fs-swim { position: absolute; left: 0; top: 0; transform: scaleY(.55); }
.fs-swim > svg { animation: fsSwim 7s linear infinite; transform-origin: 88px 14px; }
@keyframes fsSwim { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .fs-glim, .fs-swim > svg { animation: none; } }
`;
