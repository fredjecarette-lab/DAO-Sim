import React, { useEffect, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { Piece } from "./playArt";
import { CultivationStyles, InkBurst, ScaleMeter } from "./cultivationPieces";

const TIME_LIMIT_MS = 10000;
const HOLD_MS = 900;
const TAPS = 3;

/**
 * Building: hold to set the beam in place, then tap when the mallet
 * crosses the jade mark to peg it.
 */
export const BuildGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = params?.difficulty ?? 0.3;
  const [phase, setPhase] = useState<"place" | "reinforce">("place");
  const [holdPct, setHoldPct] = useState(0);
  const [marker, setMarker] = useState(0);
  const [hits, setHits] = useState<boolean[]>([]);
  const [elapsed, setElapsed] = useState(0);
  // Visual only: where each strike landed on the beam, and whether the button is pressed.
  const [marks, setMarks] = useState<{ x: number; hit: boolean }[]>([]);
  const [pressed, setPressed] = useState(false);
  const holding = useRef(false);
  const holdStart = useRef(0);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());
  const markerRef = useRef(0);
  const hitsRef = useRef<boolean[]>([]);
  const phaseRef = useRef<"place" | "reinforce">("place");
  const zone = { start: 40, end: 60 - difficulty * 6 };

  const finish = (placed: boolean) => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopVibration();
    const good = hitsRef.current.filter(Boolean).length;
    const success = placed && good >= 2;
    const quality = placed ? good / TAPS : 0;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail: !placed
        ? "The beam was never set in place."
        : success
        ? good === TAPS
          ? "Every joint reinforced perfectly."
          : "The structure holds firm."
        : "The reinforcements missed. The frame creaks.",
    });
  };

  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      const e = t - startRef.current;
      setElapsed(e);
      if (phaseRef.current === "place" && holding.current) {
        const pct = Math.min(100, ((t - holdStart.current) / HOLD_MS) * 100);
        setHoldPct(pct);
        if (pct >= 100) {
          haptic.success();
          holding.current = false;
          phaseRef.current = "reinforce";
          setPhase("reinforce");
        }
      }
      if (phaseRef.current === "reinforce") {
        // Marker bounces 0..100..0; ~1.4s per sweep.
        const period = 1400 - difficulty * 400;
        const x = (t % (period * 2)) / period;
        markerRef.current = (x <= 1 ? x : 2 - x) * 100;
        setMarker(markerRef.current);
      }
      if (!doneRef.current && e > TIME_LIMIT_MS) finish(phaseRef.current === "reinforce");
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    setPressed(true);
    if (phaseRef.current === "place") {
      capturePointer(e);
      holding.current = true;
      holdStart.current = performance.now();
      haptic.pulse(0.3);
    } else {
      const hit = markerRef.current >= zone.start && markerRef.current <= zone.end;
      if (hit) haptic.tap();
      else haptic.fail();
      hitsRef.current = [...hitsRef.current, hit];
      setMarks((m) => [...m, { x: markerRef.current, hit }]);
      setHits(hitsRef.current);
      if (hitsRef.current.length >= TAPS) finish(true);
    }
  };
  const onUp = () => {
    setPressed(false);
    if (phaseRef.current === "place" && holding.current) {
      holding.current = false;
      setHoldPct(0);
    }
  };

  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);
  const placed = phase === "reinforce";
  const lift = placed ? 1 : holdPct / 100;
  const misses = marks.filter((m) => !m.hit).length;
  const last = marks[marks.length - 1];
  const good = hits.filter(Boolean).length;

  return (
    <div className="flex select-none flex-col items-center gap-3">
      <CultivationStyles />
      <style>{BUILD_CSS}</style>
      <p className="mg-prompt">
        {phase === "place" ? (
          <>
            <span className="mg-em">Hold</span> to lift the beam into place.
          </>
        ) : (
          <>
            Tap when the mallet is over the <span className="mg-em">jade mark</span>.
          </>
        )}
      </p>

      <div className="w-full max-w-[360px]">
        <div className="mg-hud">
          <span>{placed ? `Pegs ${good} / ${TAPS}` : "Raise the beam"}</span>
          <span className="mg-pips" aria-hidden="true">
            {Array.from({ length: TAPS }, (_, i) => (
              <span
                key={i}
                className="mg-pip"
                data-state={hits[i] === undefined ? (placed && i === hits.length ? "now" : undefined) : hits[i] ? "done" : "miss"}
              />
            ))}
          </span>
        </div>
        <ScaleMeter className="mt-2" value={timePct / 100} tone={timePct < 30 ? "fire" : undefined} />
      </div>

      <div className="mg-stage bd-stage w-full max-w-[360px]">
       <div className="relative aspect-[16/10] w-full overflow-hidden">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[16%]" style={{ background: "linear-gradient(0deg, rgba(10,8,6,.8), transparent)" }} />
        {[52, 268].map((cx) => (
          <Piece key={cx} id="post" className="absolute" style={{ left: pc(cx - 22), width: pc(44), top: `${(77.6 / 200) * 100}%`, height: `${(119.4 / 200) * 100}%`, filter: "drop-shadow(0 4px 5px rgba(0,0,0,.5))" }} />
        ))}

        {/* The beam: drawn in place, slid down while it waits (transform only) */}
        <div className="bd-beam-layer" style={{ transform: `translateY(${(1 - lift) * 58}%)` }}>
          <div key={`s${misses}`} className={`absolute inset-0 ${misses && last && !last.hit ? "cv-shake" : ""}`}>
            <svg aria-hidden="true" viewBox="0 0 320 200" className="absolute inset-0 h-full w-full overflow-visible">
              <g className="bd-fade" style={{ opacity: placed ? 0 : 1 }}>
                {[64, 256].map((x) => (
                  <g key={x} stroke="#8f7a58" strokeLinecap="round">
                    <line x1={x} y1="-260" x2={x} y2="61" strokeWidth="1.8" />
                    <path d={`M${x - 5} 60 L${x + 5} 66 M${x - 5} 66 L${x + 5} 72 M${x - 5} 72 L${x + 5} 78`} strokeWidth="1.5" />
                  </g>
                ))}
              </g>
            </svg>
            <Piece id="beam" className="absolute" style={{ left: pc(20.3), width: pc(279.5), top: `${(60.4 / 200) * 100}%`, height: `${(19.3 / 200) * 100}%`, filter: "drop-shadow(0 5px 4px rgba(0,0,0,.5))" }} />
            <svg aria-hidden="true" viewBox="0 0 320 200" className="absolute inset-0 h-full w-full overflow-visible">
              {/* The jade chalk mark where the pegs go */}
              <g className="bd-fade" style={{ opacity: placed ? 1 : 0 }}>
                <rect x={40 + zone.start * 2.4} y="63" width={(zone.end - zone.start) * 2.4} height="14" rx="1.5" fill="rgba(92,235,175,.55)" />
                <path
                  d={`M${40 + zone.start * 2.4} 60 v20 M${40 + zone.end * 2.4} 60 v20`}
                  stroke="#d6ffe9"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path d="M40 53 H280" stroke="#d9b465" strokeOpacity=".35" strokeWidth=".9" strokeDasharray="1.5 4" strokeLinecap="round" />
              </g>
            </svg>
            {/* Jade-headed pegs driven home, and bruises from missed strikes */}
            {marks.map((m, k) => (
              <span key={k} className="absolute block" style={{ left: pc(40 + m.x * 2.4), top: "35%" }}>
                {m.hit ? (
                  <Piece id="peg" className="bd-peg absolute -left-[9px] -top-[9px] h-[18px] w-[18px]" />
                ) : (
                  <span className="bd-peg absolute -left-[8px] -top-[8px] h-4 w-4 rounded-full" style={{ background: "radial-gradient(closest-side, #1a0503, rgba(26,5,3,.7) 55%, transparent)" }} />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* The mallet glides above the beam */}
        {placed && (
          <div aria-hidden="true" className="bd-track">
            <div className="bd-runner" style={{ transform: `translateX(${marker}%)` }}>
              <span key={hits.length} className={`bd-mallet ${hits.length ? "bd-knock" : ""}`}>
                <Piece id="mallet" className="h-[62px] w-auto" />
              </span>
            </div>
          </div>
        )}

        {placed && <InkBurst key="l" x="16.25%" y="35%" size={50} />}
        {placed && <InkBurst key="r" x="83.75%" y="35%" size={50} />}
        {last && (
          <InkBurst
            key={`h${marks.length}`}
            x={`${((40 + last.x * 2.4) / 320) * 100}%`}
            y="35%"
            tone={last.hit ? "gold" : "vermilion"}
            size={last.hit ? 54 : 40}
          />
        )}
       </div>
      </div>

      <button
        type="button"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => e.preventDefault()}
        data-active={pressed ? "" : undefined}
        className="mg-hold mt-1"
      >
        {phase === "place" ? (holdPct > 0 ? `${Math.round(holdPct)}%` : "Hold") : "Strike"}
      </button>
    </div>
  );
};

/** A width or place across the 320-wide scene, in %. */
const pc = (x: number) => `${(x / 320) * 100}%`;

const BUILD_CSS = `
.bd-stage { background: radial-gradient(120% 100% at 50% 20%, rgba(10,11,14,.02) 0%, rgba(10,11,14,.32) 100%); }
.bd-beam-layer { position: absolute; inset: 0; will-change: transform; }
.bd-fade { transition: opacity 360ms ease; }
.bd-peg { animation: bdPeg 420ms cubic-bezier(.16,1,.3,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes bdPeg { 0% { opacity: 0; transform: scale(1.8); } 100% { opacity: 1; transform: scale(1); } }
.bd-track { position: absolute; left: 12.5%; width: 75%; top: 0; height: 29%; pointer-events: none; }
.bd-runner { position: absolute; inset: 0; will-change: transform; }
.bd-mallet { position: absolute; left: 0; bottom: 0; display: block; translate: -50% 0; filter: drop-shadow(0 3px 4px rgba(0,0,0,.5)); }
.bd-knock { animation: bdKnock 260ms cubic-bezier(.16,1,.3,1) both; }
@keyframes bdKnock { 0% { transform: translateY(-12px); } 30% { transform: translateY(5px); } 100% { transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .bd-peg, .bd-knock { animation: none; }
  .bd-fade { transition: none; }
}
`;
