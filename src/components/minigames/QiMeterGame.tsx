import React, { useEffect, useMemo, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { Piece } from "./playArt";
import { CultivationStyles } from "./cultivationPieces";

/**
 * Cultivating: press and hold to draw Qi into the meter, release while the meter
 * is inside the golden zone. Holding past 100% bursts the meridians (miss).
 * Haptic pulses get stronger as the meter fills.
 */
export const QiMeterGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = params?.difficulty ?? 0.3;
  const zone = useMemo(() => {
    const width = 18 - difficulty * 6; // % of meter
    const start = 55 + Math.random() * (82 - 55 - width);
    return { start, end: start + width, center: start + width / 2 };
  }, [difficulty]);

  const [fill, setFill] = useState(0);
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const fillRef = useRef(0);
  const holdRef = useRef(false);
  const lastPulse = useRef(0);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());

  const finish = (value: number) => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    holdRef.current = false;
    setHolding(false);
    stopVibration();
    const inZone = value >= zone.start && value <= zone.end;
    const halfWidth = (zone.end - zone.start) / 2;
    const quality = inZone
      ? Math.max(0.5, 1 - Math.abs(value - zone.center) / Math.max(1, halfWidth) / 2)
      : 0;
    if (inZone) haptic.success();
    else haptic.fail();
    onComplete({
      success: inZone,
      quality,
      detail: inZone
        ? quality > 0.9
          ? "Perfect circulation, dead centre of the golden zone!"
          : "Released inside the golden zone."
        : value > zone.end
        ? value >= 100
          ? "The Qi overflowed and burst out."
          : "Released too late."
        : "Released too early.",
    });
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      if (holdRef.current && !doneRef.current) {
        // Fill accelerates slightly as it rises: ~1.7s to full.
        const speed = (0.045 + fillRef.current * 0.00035) * (1 + difficulty * 0.4);
        fillRef.current = Math.min(100, fillRef.current + speed * dt);
        setFill(fillRef.current);
        const gap = 160 - fillRef.current; // pulses get closer together
        if (t - lastPulse.current > gap) {
          lastPulse.current = t;
          haptic.pulse(fillRef.current / 100);
        }
        if (fillRef.current >= 100) finish(100);
      }
      // Give up after 9s of not finishing.
      if (!doneRef.current && t - startRef.current > 9000) finish(fillRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const down = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    capturePointer(e);
    holdRef.current = true;
    setHolding(true);
  };
  const up = () => {
    if (!holdRef.current || doneRef.current) return;
    holdRef.current = false;
    setHolding(false);
    if (fillRef.current > 2) finish(fillRef.current);
  };

  const inZone = fill >= zone.start && fill <= zone.end;
  const over = fill > zone.end;
  const caption = done
    ? "…"
    : fill <= 0.5
    ? "The incense smoulders"
    : over
    ? "The Qi strains at the brim"
    : inZone
    ? "Golden. Let go now."
    : holding
    ? "Qi rising"
    : "Hold to draw it in";

  return (
    <div className="flex select-none flex-col items-center gap-3">
      <CultivationStyles />
      <style>{QI_CSS}</style>
      <p className="mg-prompt">
        Hold to draw in Qi. Release inside the <span className="mg-em">golden zone</span>.
      </p>

      <div className="qi-vessel" data-zone={inZone ? "" : undefined} data-over={over ? "" : undefined}>
        {/* Measure ticks, like marks on an incense clock */}
        <svg aria-hidden="true" viewBox="0 0 10 100" preserveAspectRatio="none" className="qi-ticks">
          {Array.from({ length: 9 }, (_, k) => (
            <line key={k} x1={k % 2 ? 4 : 1} x2="10" y1={(k + 1) * 10} y2={(k + 1) * 10} stroke="#d9b465" strokeOpacity=".45" strokeWidth=".9" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>

        {/* Golden zone brackets, outside the glass */}
        <span aria-hidden="true" className="qi-bracket" style={{ bottom: `${zone.start}%`, height: `${zone.end - zone.start}%` }}>
          <i className="qi-bracket-glow" />
        </span>

        <div className="qi-tube">
          <span aria-hidden="true" className="qi-zone" style={{ bottom: `${zone.start}%`, height: `${zone.end - zone.start}%` }} />
          {/* The Qi: a full-height column slid up from below (transform only) */}
          <div aria-hidden="true" className="qi-fill" style={{ transform: `translateY(${100 - fill}%)` }}>
            <span className="qi-layer qi-mist" />
            <span className="qi-layer qi-gold" style={{ opacity: inZone ? 1 : 0 }} />
            <span className="qi-layer qi-red" style={{ opacity: over ? 1 : 0 }} />
            <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="qi-surface">
              <path d="M0 6 C10 2 20 2 30 6 S50 10 60 6 S80 2 90 6 S110 10 120 6 V12 H0 Z" fill="rgba(241,238,230,.2)" />
              <path d="M0 6 C10 2 20 2 30 6 S50 10 60 6 S80 2 90 6 S110 10 120 6" fill="none" stroke="#f3e6c4" strokeWidth="1.4" strokeOpacity=".8" />
            </svg>
            <svg viewBox="0 0 40 200" preserveAspectRatio="none" className="qi-wisps">
              <path className="qi-wisp" d="M14 200 C8 170 22 150 14 120 C8 96 20 80 15 60" />
              <path className="qi-wisp b" d="M27 200 C33 176 19 156 27 128 C33 104 22 90 26 66" />
              <path className="qi-wisp c" d="M20 200 C15 180 26 164 20 140" />
            </svg>
          </div>
          <span aria-hidden="true" className="qi-zone-edge" style={{ bottom: `${zone.start}%`, height: `${zone.end - zone.start}%` }} />
          <span aria-hidden="true" className="qi-glass" />
        </div>

        <span aria-hidden="true" className="qi-aura" data-tone={over ? "red" : inZone ? "gold" : undefined} style={{ opacity: 0.25 + fill / 130 }} />
        <Piece id="vessel" className="qi-bronze" />
      </div>

      <button
        type="button"
        disabled={done}
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={up}
        onContextMenu={(e) => e.preventDefault()}
        data-active={holding ? "" : undefined}
        className="mg-hold"
      >
        {done ? "…" : holding ? "Release!" : "Hold"}
      </button>
      <p className="mg-caption h-5" aria-live="polite">{caption}</p>
    </div>
  );
};

const QI_CSS = `
.qi-vessel { --q: min(226px, 27vh); position: relative; width: calc(var(--q) * .37); height: var(--q); margin: calc(var(--q) * .33) 0 calc(var(--q) * .31); }
.qi-bronze { position: absolute; z-index: 2; left: 50%; top: -32.8%; height: 163.7%; width: auto; transform: translateX(-50%); filter: drop-shadow(0 12px 12px rgba(0,0,0,.55)); }
.qi-aura { position: absolute; z-index: -1; inset: -12% -130%; background: radial-gradient(closest-side, rgba(120,255,200,.6), rgba(70,200,150,.2) 55%, transparent); transition: opacity 120ms linear; }
.qi-aura[data-tone="gold"] { background: radial-gradient(closest-side, rgba(255,226,140,.8), rgba(255,190,80,.25) 55%, transparent); }
.qi-aura[data-tone="red"] { background: radial-gradient(closest-side, rgba(255,120,90,.7), rgba(200,50,40,.25) 55%, transparent); }
.qi-ticks { position: absolute; left: -15px; top: 0; width: 9px; height: 100%; }
.qi-tube {
  position: absolute; inset: -1% 0; overflow: hidden; border-radius: 10px;
  background: linear-gradient(90deg, rgba(4,20,16,.78) 0%, rgba(24,52,44,.5) 45%, rgba(4,20,16,.78) 100%);
}
.qi-zone {
  position: absolute; left: 0; right: 0;
  background: linear-gradient(90deg, rgba(255,214,120,.25), rgba(255,226,150,.5) 50%, rgba(255,214,120,.25));
}
.qi-zone-edge { position: absolute; left: 0; right: 0; pointer-events: none; box-shadow: inset 0 1px 0 rgba(236,198,110,.85), inset 0 -1px 0 rgba(236,198,110,.85); }
.qi-fill { position: absolute; inset: 0; will-change: transform; }
.qi-layer { position: absolute; inset: 0; transition: opacity 260ms ease; }
.qi-mist { background: radial-gradient(70% 34% at 50% 12%, rgba(236,255,246,.85), transparent), linear-gradient(90deg, rgba(4,60,38,.55), rgba(150,255,212,.35) 42%, rgba(4,60,38,.5)), linear-gradient(0deg, #0c6b45 0%, #25a873 40%, #74e8b6 84%, #dcfff0 100%); }
.qi-gold { background: radial-gradient(70% 34% at 50% 12%, rgba(255,253,236,.95), transparent), linear-gradient(90deg, rgba(120,66,6,.5), rgba(255,240,180,.35) 42%, rgba(120,66,6,.45)), linear-gradient(0deg, #a5630f 0%, #e6a636 40%, #ffdc86 84%, #fffbe2 100%); }
.qi-red { background: linear-gradient(90deg, rgba(70,6,4,.5), rgba(255,200,170,.3) 42%, rgba(70,6,4,.45)), linear-gradient(0deg, #7c130d 0%, #cf3a26 40%, #ff9468 84%, #ffe2cc 100%); }
.qi-surface { position: absolute; left: -150%; top: -6px; width: 300%; height: 12px; animation: qiWave 2.4s linear infinite; }
@keyframes qiWave { from { transform: translateX(0); } to { transform: translateX(50%); } }
.qi-wisps { position: absolute; inset: 0; width: 100%; height: 100%; }
.qi-wisp { fill: none; stroke: rgba(250,245,230,.62); stroke-width: 1.8; stroke-linecap: round; animation: qiWisp 2.8s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; }
.qi-wisp.b { animation-delay: .95s; }
.qi-wisp.c { animation-delay: 1.8s; }
@keyframes qiWisp { 0% { opacity: 0; transform: translateY(30%) scaleY(.7); } 35% { opacity: .9; } 100% { opacity: 0; transform: translateY(-25%) scaleY(1.1); } }
.qi-glass {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(90deg, rgba(0,0,0,.35) 0%, transparent 14%, rgba(255,255,255,.42) 20%, rgba(255,255,255,.08) 30%, transparent 40%, transparent 78%, rgba(255,255,255,.2) 88%, rgba(0,0,0,.35) 100%);
}
.qi-bracket { position: absolute; z-index: 3; left: -11px; right: -11px; pointer-events: none; }
.qi-bracket::before, .qi-bracket::after, .qi-bracket-glow::before, .qi-bracket-glow::after { content: ""; position: absolute; top: 0; bottom: 0; width: 7px; }
.qi-bracket::before { left: 0; border: 2.5px solid #ffd98a; border-right: 0; border-radius: 3px 0 0 3px; }
.qi-bracket::after { right: 0; border: 2.5px solid #ffd98a; border-left: 0; border-radius: 0 3px 3px 0; }
.qi-bracket-glow { position: absolute; inset: 0; opacity: 0; transition: opacity 220ms ease; }
.qi-bracket-glow::before { left: -3px; border-left: 2px solid #f6dc95; box-shadow: -4px 0 10px rgba(232,185,84,.6); }
.qi-bracket-glow::after { right: -3px; border-right: 2px solid #f6dc95; box-shadow: 4px 0 10px rgba(232,185,84,.6); }
.qi-vessel[data-zone] .qi-bracket-glow { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .qi-surface, .qi-wisp { animation: none; }
  .qi-wisp { opacity: .35; }
  .qi-layer, .qi-bracket-glow { transition: none; }
}
`;
