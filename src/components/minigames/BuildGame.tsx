import React, { useEffect, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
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

      <div className="mg-stage bd-stage aspect-[16/10] w-full max-w-[360px]">
        {/* Posts, brackets and stone plinths */}
        <svg aria-hidden="true" viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
          <TimberDefs />
          <path d="M6 196 Q80 192.5 160 195 T314 195.5 L314 198.5 Q160 199.5 6 198.5 Z" fill="#111115" opacity=".75" />
          {[52, 268].map((cx) => (
            <Post key={cx} cx={cx} />
          ))}
        </svg>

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
              <Beam />
              {/* Bronze joint caps, set when the beam lands */}
              <g className="bd-fade" style={{ opacity: placed ? 1 : 0 }}>
                {[52, 268].map((cx) => (
                  <g key={cx}>
                    <rect x={cx - 9} y="60.5" width="18" height="19" rx="1.5" fill="url(#bd-bronze)" stroke="#111115" strokeWidth="1" />
                    <path d={`M${cx - 6} 65 h12 M${cx - 6} 75 h12`} stroke="#ecc66e" strokeWidth=".9" strokeOpacity=".8" />
                    <circle cx={cx} cy="70" r="1.6" fill="#ecc66e" />
                  </g>
                ))}
              </g>
              {/* The jade chalk mark where the pegs go */}
              <g className="bd-fade" style={{ opacity: placed ? 1 : 0 }}>
                <rect x={40 + zone.start * 2.4} y="63" width={(zone.end - zone.start) * 2.4} height="14" fill="rgba(111,196,160,.2)" />
                <path
                  d={`M${40 + zone.start * 2.4} 60 v20 M${40 + zone.end * 2.4} 60 v20`}
                  stroke="#6fc4a0"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path d="M40 53 H280" stroke="#d9b465" strokeOpacity=".35" strokeWidth=".9" strokeDasharray="1.5 4" strokeLinecap="round" />
              </g>
              {/* Pegs driven home (gold) and bruises from missed strikes (vermilion) */}
              {marks.map((m, k) =>
                m.hit ? (
                  <g key={k} transform={`translate(${40 + m.x * 2.4} 70)`}>
                    <g className="bd-peg">
                      <circle r="4.2" fill="#2a2016" stroke="#ecc66e" strokeWidth="1.4" />
                      <circle r="1.6" fill="#ecc66e" />
                    </g>
                  </g>
                ) : (
                  <path
                    key={k}
                    className="bd-peg"
                    d={`M${40 + m.x * 2.4 - 4} 66 l8 8 M${40 + m.x * 2.4 + 4} 66 l-8 8`}
                    stroke="#d66054"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                )
              )}
            </svg>
          </div>
        </div>

        {/* The mallet glides above the beam */}
        {placed && (
          <div aria-hidden="true" className="bd-track">
            <div className="bd-runner" style={{ transform: `translateX(${marker}%)` }}>
              <span key={hits.length} className={`bd-mallet ${hits.length ? "bd-knock" : ""}`}>
                <Mallet />
              </span>
            </div>
          </div>
        )}

        {placed && <InkBurst key="l" x="16.25%" y="35%" size={50} drops={6} />}
        {placed && <InkBurst key="r" x="83.75%" y="35%" size={50} drops={6} />}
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

/** Gradients for the timber, bronze and stone. */
const TimberDefs: React.FC = () => (
  <defs>
    <linearGradient id="bd-post" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#1f1810" />
      <stop offset=".35" stopColor="#5a4630" />
      <stop offset=".6" stopColor="#3f3020" />
      <stop offset="1" stopColor="#18120c" />
    </linearGradient>
    <linearGradient id="bd-beam" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6e5537" />
      <stop offset=".45" stopColor="#4c3b28" />
      <stop offset="1" stopColor="#2a2016" />
    </linearGradient>
    <linearGradient id="bd-bronze" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7a6234" />
      <stop offset=".5" stopColor="#3d3220" />
      <stop offset="1" stopColor="#2a2620" />
    </linearGradient>
    <linearGradient id="bd-stone" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#55545a" />
      <stop offset="1" stopColor="#24242a" />
    </linearGradient>
  </defs>
);

/** A round timber post on a stone drum, crowned with a carved bracket (dou-gong). */
const Post: React.FC<{ cx: number }> = ({ cx }) => (
  <g>
    {/* bracket arm (gong) and block (dou) */}
    <path
      d={`M${cx - 22} 78 H${cx + 22} V80.5 Q${cx + 20} 85 ${cx + 15} 85 H${cx - 15} Q${cx - 20} 85 ${cx - 22} 80.5 Z`}
      fill="url(#bd-beam)"
      stroke="#111115"
      strokeWidth="1.2"
    />
    <path d={`M${cx - 13} 85 H${cx + 13} L${cx + 10} 92 H${cx - 10} Z`} fill="url(#bd-post)" stroke="#111115" strokeWidth="1.2" />
    <path d={`M${cx - 18} 81 q3 2 6 0 M${cx + 12} 81 q3 2 6 0`} stroke="#d9b465" strokeOpacity=".45" strokeWidth=".8" fill="none" />
    {/* shaft */}
    <rect x={cx - 7.5} y="92" width="15" height="95" fill="url(#bd-post)" stroke="#111115" strokeWidth="1.3" />
    <path d={`M${cx - 3} 96 C${cx - 1} 120 ${cx - 4} 150 ${cx - 2} 184 M${cx + 3} 98 C${cx + 4} 130 ${cx + 1} 160 ${cx + 3} 184`} stroke="#140f0a" strokeOpacity=".7" strokeWidth=".7" fill="none" />
    <ellipse cx={cx + 1} cy="140" rx="1.6" ry="3" fill="none" stroke="#140f0a" strokeOpacity=".7" strokeWidth=".7" />
    {/* carved collar */}
    <path d={`M${cx - 7.5} 98 h15 M${cx - 7.5} 101 h15`} stroke="#d9b465" strokeOpacity=".5" strokeWidth=".8" />
    <path d={`M${cx - 4} 99.5 l2 -1 l2 1 l2 -1 l2 1`} stroke="#d9b465" strokeOpacity=".4" strokeWidth=".5" fill="none" />
    {/* stone drum */}
    <path
      d={`M${cx - 11} 186 H${cx + 11} Q${cx + 15} 186 ${cx + 15} 190 V193.5 Q${cx + 15} 196.5 ${cx + 11} 196.5 H${cx - 11} Q${cx - 15} 196.5 ${cx - 15} 193.5 V190 Q${cx - 15} 186 ${cx - 11} 186 Z`}
      fill="url(#bd-stone)"
      stroke="#111115"
      strokeWidth="1.2"
    />
    <path d={`M${cx - 12} 189.5 H${cx + 12}`} stroke="#ece6d6" strokeOpacity=".18" strokeWidth=".8" />
  </g>
);

/** The cross beam, in its final place (y 62 to 78), with carved cloud-scroll ends. */
const Beam: React.FC = () => (
  <g>
    <path d="M24 62 H296 Q299 62 299 65 V75 Q299 78 296 78 H24 Q21 78 21 75 V65 Q21 62 24 62 Z" fill="url(#bd-beam)" stroke="#111115" strokeWidth="1.4" />
    <path d="M25 63.6 H295" stroke="#ecc66e" strokeOpacity=".3" strokeWidth=".8" />
    {/* grain */}
    <g fill="none" stroke="#1a140d" strokeOpacity=".6" strokeWidth=".7">
      <path d="M40 67 C90 65.5 120 69 170 67 S250 65.8 288 67.6" />
      <path d="M34 72.5 C80 74 140 71 190 73 S260 74 292 72" />
      <path d="M110 69.8 C130 68.5 150 71.5 176 70" strokeOpacity=".4" />
      <ellipse cx="206" cy="70" rx="4.5" ry="1.8" />
    </g>
    {/* cloud-scroll carving at both ends */}
    <g fill="none" stroke="#d9b465" strokeOpacity=".6" strokeWidth=".9" strokeLinecap="round">
      <path d="M38 70 c0 -4 -6 -5.5 -8.5 -2.5 c-2 2.6 .4 5.6 3.4 4.8 c2 -.6 2 -3 .3 -3.3" />
      <path d="M282 70 c0 -4 6 -5.5 8.5 -2.5 c2 2.6 -.4 5.6 -3.4 4.8 c-2 -.6 -2 -3 -.3 -3.3" />
    </g>
    <path d="M24 62.5 V77.5 M296 62.5 V77.5" stroke="#140f0a" strokeOpacity=".6" strokeWidth="1.2" />
  </g>
);

/** A carpenter's wooden mallet, head down. */
const Mallet: React.FC = () => (
  <svg viewBox="0 0 30 40" width="38" height="50" className="overflow-visible">
    <rect x="13" y="0" width="4" height="24" rx="1.5" fill="#5a4630" stroke="#111115" strokeWidth="1" />
    <rect x="3" y="22" width="24" height="13" rx="2.5" fill="url(#bd-mallet)" stroke="#111115" strokeWidth="1.2" />
    <path d="M7 22.5 V34.5 M23 22.5 V34.5" stroke="#ecc66e" strokeWidth="1.2" strokeOpacity=".85" />
    <path d="M4.5 25 H25.5" stroke="#f3e6c4" strokeOpacity=".25" strokeWidth=".8" />
    <path d="M15 37 V40" stroke="#ecc66e" strokeWidth="1.4" strokeLinecap="round" strokeOpacity=".9" />
    <defs>
      <linearGradient id="bd-mallet" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#7a5e3c" />
        <stop offset="1" stopColor="#3a2c1e" />
      </linearGradient>
    </defs>
  </svg>
);

const BUILD_CSS = `
.bd-stage { background: radial-gradient(120% 100% at 50% 20%, rgba(10,11,14,.02) 0%, rgba(10,11,14,.32) 100%); }
.bd-beam-layer { position: absolute; inset: 0; will-change: transform; }
.bd-fade { transition: opacity 360ms ease; }
.bd-peg { animation: bdPeg 420ms cubic-bezier(.16,1,.3,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes bdPeg { 0% { opacity: 0; transform: scale(1.8); } 100% { opacity: 1; transform: scale(1); } }
.bd-track { position: absolute; left: 12.5%; width: 75%; top: 0; height: 29%; pointer-events: none; }
.bd-runner { position: absolute; inset: 0; will-change: transform; }
.bd-mallet { position: absolute; left: -19px; bottom: 0; display: block; filter: drop-shadow(0 3px 4px rgba(0,0,0,.5)); }
.bd-knock { animation: bdKnock 260ms cubic-bezier(.16,1,.3,1) both; }
@keyframes bdKnock { 0% { transform: translateY(0); } 35% { transform: translateY(7px); } 100% { transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .bd-peg, .bd-knock { animation: none; }
  .bd-fade { transition: none; }
}
`;
