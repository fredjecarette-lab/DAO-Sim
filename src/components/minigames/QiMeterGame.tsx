import React, { useEffect, useMemo, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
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
    <div className="flex select-none flex-col items-center gap-4">
      <CultivationStyles />
      <style>{QI_CSS}</style>
      <p className="mg-prompt">
        Hold to draw in Qi. Release inside the <span className="mg-em">golden zone</span>.
      </p>

      <div className="qi-vessel" data-zone={inZone ? "" : undefined} data-over={over ? "" : undefined}>
        {/* Lotus finial above the vessel */}
        <svg aria-hidden="true" viewBox="0 0 80 30" className="qi-finial">
          <path d="M40 3 C34 10 33 17 40 24 C47 17 46 10 40 3 Z" fill="#2a2620" stroke="#d9b465" strokeWidth="1.3" />
          <path d="M40 24 C31 23 25 17 24 11 C31 12 36 16 40 24 Z" fill="#1b1a1f" stroke="#d9b465" strokeWidth="1.1" />
          <path d="M40 24 C49 23 55 17 56 11 C49 12 44 16 40 24 Z" fill="#1b1a1f" stroke="#d9b465" strokeWidth="1.1" />
          <path d="M18 27 H62" stroke="#d9b465" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="40" cy="12" r="1.6" fill="#ecc66e" />
        </svg>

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

        {/* Bronze stand */}
        <svg aria-hidden="true" viewBox="0 0 90 26" className="qi-stand">
          <path d="M14 4 H76 L70 14 H20 Z" fill="#2a2620" stroke="#d9b465" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M24 9 h6 M36 9 h6 M48 9 h6 M60 9 h6" stroke="#d9b465" strokeOpacity=".55" strokeWidth="1.2" />
          <path d="M24 14 L18 24 M66 14 L72 24 M45 14 V23" stroke="#8a6a2e" strokeWidth="3" strokeLinecap="round" />
        </svg>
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
.qi-vessel { position: relative; width: 64px; height: 236px; margin: 26px 0 22px; }
.qi-finial { position: absolute; left: 50%; top: -27px; width: 80px; height: 30px; transform: translateX(-50%); z-index: 2; }
.qi-stand { position: absolute; left: 50%; bottom: -24px; width: 90px; height: 26px; transform: translateX(-50%); z-index: 2; }
.qi-ticks { position: absolute; left: -16px; top: 0; width: 10px; height: 100%; }
.qi-tube {
  position: absolute; inset: 0; overflow: hidden; border-radius: 9999px;
  background: linear-gradient(90deg, rgba(10,10,14,.62) 0%, rgba(22,22,28,.36) 45%, rgba(10,10,14,.62) 100%);
  box-shadow: inset 0 0 0 1.5px rgba(217,180,101,.62), inset 0 0 0 5px rgba(8,8,11,.4), inset 0 0 0 6px rgba(217,180,101,.16), 0 8px 26px rgba(0,0,0,.5);
  -webkit-mask-image: -webkit-radial-gradient(white, black); /* keep the clip round on Android WebView */
}
.qi-zone {
  position: absolute; left: 0; right: 0;
  background: linear-gradient(90deg, rgba(232,185,84,.08), rgba(232,185,84,.24) 50%, rgba(232,185,84,.08));
}
.qi-zone-edge { position: absolute; left: 0; right: 0; pointer-events: none; box-shadow: inset 0 1px 0 rgba(236,198,110,.85), inset 0 -1px 0 rgba(236,198,110,.85); }
.qi-fill { position: absolute; inset: 0; will-change: transform; }
.qi-layer { position: absolute; inset: 0; transition: opacity 260ms ease; }
.qi-mist { background: linear-gradient(0deg, rgba(47,125,97,.55) 0%, rgba(79,165,132,.3) 45%, rgba(160,214,190,.36) 86%, rgba(226,240,230,.62) 100%); }
.qi-gold { background: linear-gradient(0deg, rgba(128,90,30,.62) 0%, rgba(214,168,76,.34) 45%, rgba(240,210,140,.55) 86%, rgba(252,238,200,.85) 100%); }
.qi-red { background: linear-gradient(0deg, rgba(110,32,28,.62) 0%, rgba(184,69,60,.44) 45%, rgba(214,96,84,.6) 86%, rgba(244,176,156,.85) 100%); }
.qi-surface { position: absolute; left: -150%; top: -6px; width: 300%; height: 12px; animation: qiWave 2.4s linear infinite; }
@keyframes qiWave { from { transform: translateX(0); } to { transform: translateX(50%); } }
.qi-wisps { position: absolute; inset: 0; width: 100%; height: 100%; }
.qi-wisp { fill: none; stroke: rgba(250,245,230,.62); stroke-width: 1.8; stroke-linecap: round; animation: qiWisp 2.8s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; }
.qi-wisp.b { animation-delay: .95s; }
.qi-wisp.c { animation-delay: 1.8s; }
@keyframes qiWisp { 0% { opacity: 0; transform: translateY(30%) scaleY(.7); } 35% { opacity: .9; } 100% { opacity: 0; transform: translateY(-25%) scaleY(1.1); } }
.qi-glass {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(90deg, transparent 18%, rgba(255,255,255,.14) 26%, transparent 36%, transparent 74%, rgba(0,0,0,.25) 100%);
}
.qi-bracket { position: absolute; left: -9px; right: -9px; pointer-events: none; }
.qi-bracket::before, .qi-bracket::after, .qi-bracket-glow::before, .qi-bracket-glow::after { content: ""; position: absolute; top: 0; bottom: 0; width: 6px; }
.qi-bracket::before { left: 0; border: 1.5px solid #e2b85c; border-right: 0; border-radius: 3px 0 0 3px; }
.qi-bracket::after { right: 0; border: 1.5px solid #e2b85c; border-left: 0; border-radius: 0 3px 3px 0; }
.qi-bracket-glow { position: absolute; inset: 0; opacity: 0; transition: opacity 220ms ease; }
.qi-bracket-glow::before { left: -3px; border-left: 2px solid #f6dc95; box-shadow: -4px 0 10px rgba(232,185,84,.6); }
.qi-bracket-glow::after { right: -3px; border-right: 2px solid #f6dc95; box-shadow: 4px 0 10px rgba(232,185,84,.6); }
.qi-vessel[data-zone] .qi-bracket-glow { opacity: 1; }
.qi-vessel[data-over] .qi-tube { box-shadow: inset 0 0 0 1.5px rgba(214,96,84,.85), inset 0 0 0 5px rgba(8,8,11,.4), inset 0 0 0 6px rgba(214,96,84,.2), 0 8px 26px rgba(0,0,0,.5); }
@media (prefers-reduced-motion: reduce) {
  .qi-surface, .qi-wisp { animation: none; }
  .qi-wisp { opacity: .35; }
  .qi-layer, .qi-bracket-glow { transition: none; }
}
`;
