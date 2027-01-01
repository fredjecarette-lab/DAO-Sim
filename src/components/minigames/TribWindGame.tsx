import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { useTempest } from "./useTempest";
import { MinigameProps } from "./types";
import { Cultivator, GOLD, GOLD_2, GustSwirl, PAPER, TribStyle, VERMILION, useShake } from "./tribulationPieces";

/**
 * Wind Tribulation: each gust is telegraphed by ink streaks building from one side.
 * Brace before it lands by swiping TOWARD the side it comes from, tapping the matching
 * direction button, or pressing the arrow key (WASD works too). The first input in a
 * window decides it. Same result contract as TribulationGame:
 * stats { blocked, missed }, success = blocked >= ceil(n/2), quality = blocked / n.
 */
const LEAD_MS = 900;
const GAP_MS = 650; // calm between gusts
const TELE_BASE_MS = 1600; // telegraph window at difficulty 0
const TELE_DIFF_MS = 500; // removed at difficulty 1 (=> 1.1s)
const SWIPE_MIN_PX = 28;
const END_PAUSE_MS = 500;

type Dir = "N" | "E" | "S" | "W";
const DIRS: Dir[] = ["N", "E", "S", "W"];
const NAME: Record<Dir, string> = { N: "North", E: "East", S: "South", W: "West" };
const ROT: Record<Dir, number> = { W: 0, N: 90, E: 180, S: 270 }; // streaks drawn "from West", rotated
const KEYS: Record<string, Dir> = {
  ArrowUp: "N", ArrowRight: "E", ArrowDown: "S", ArrowLeft: "W", w: "N", d: "E", s: "S", a: "W",
};
const STREAKS = [22, 34, 50, 64, 78]; // y offsets (%) of the streaks across the source edge

export const TribWindGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const n = Math.max(3, Math.min(8, Math.round(params?.bolts ?? 4)));
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.3));
  const teleMs = TELE_BASE_MS - difficulty * TELE_DIFF_MS;
  const reduce = useReducedMotion();

  const [plan] = useState<Dir[]>(() => {
    const out: Dir[] = [];
    for (let i = 0; i < n; i++) {
      let d = DIRS[Math.floor(Math.random() * 4)];
      if (i >= 2 && d === out[i - 1] && d === out[i - 2]) d = DIRS[(DIRS.indexOf(d) + 1 + Math.floor(Math.random() * 3)) % 4];
      out.push(d);
    }
    return out;
  });
  const [idx, setIdx] = useState(0);
  const [prog, setProg] = useState(-1); // -1 calm, 0..1 telegraph
  const [results, setResults] = useState<boolean[]>([]);
  const [flash, setFlash] = useState<"braced" | "hit" | null>(null);

  const idxRef = useRef(0);
  const startRef = useRef(performance.now() + LEAD_MS); // telegraph start of current gust
  const resultsRef = useRef<boolean[]>([]);
  const doneRef = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const timers = useRef(new Set<number>());
  const figRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // The wind itself, over the whole scene, parting round whoever stands in it (fx/tempest.ts).
  const { live: blows, storm } = useTempest("wind", stageRef);

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopVibration();
    const b = resultsRef.current.filter(Boolean).length;
    const m = n - b;
    const success = b >= Math.ceil(n / 2);
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality: b / n,
      detail:
        m === 0
          ? "Rooted like a mountain against every gale."
          : b === 0
          ? "The gale swept you from your footing."
          : `Braced against ${b} of ${n} gusts.`,
      stats: { blocked: b, missed: m },
    });
  };

  /** Resolve the current gust (braced or not) and schedule the next one. */
  const resolve = (ok: boolean) => {
    const i = idxRef.current;
    if (i >= n || doneRef.current) return;
    resultsRef.current = [...resultsRef.current, ok];
    setResults(resultsRef.current);
    setFlash(ok ? "braced" : "hit");
    if (storm.current) {
      storm.current.strike(ok);
      storm.current.gust = null;
    }
    later(() => setFlash(null), 320);
    if (ok) haptic.tap();
    else haptic.strike();
    idxRef.current = i + 1;
    setIdx(i + 1);
    setProg(-1);
    startRef.current = performance.now() + GAP_MS;
    if (i + 1 >= n) later(finish, END_PAUSE_MS);
  };

  const brace = (d: Dir) => {
    const i = idxRef.current;
    if (i >= n || doneRef.current || performance.now() < startRef.current) return; // calm: ignore
    resolve(d === plan[i]);
  };

  useEffect(() => {
    let raf = 0;
    let lastPulse = 0;
    const loop = (now: number) => {
      if (idxRef.current < n) {
        const since = now - startRef.current;
        if (since >= 0) {
          const p = Math.min(1, since / teleMs);
          setProg(p);
          if (storm.current) storm.current.gust = { deg: ROT[plan[idxRef.current]], prog: p };
          if (now - lastPulse > 360 - p * 220) {
            lastPulse = now;
            haptic.pulse(p * 0.7);
          }
          if (since >= teleMs) resolve(false);
        }
      }
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const kd = (e: KeyboardEvent) => {
      const d = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!d || e.repeat) return;
      e.preventDefault();
      brace(d);
    };
    window.addEventListener("keydown", kd);
    const pending = timers.current;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", kd);
      pending.forEach((id) => window.clearTimeout(id));
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDown = (e: React.PointerEvent) => {
    e.preventDefault();
    capturePointer(e);
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_MIN_PX) return;
    brace(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "E" : "W") : dy > 0 ? "S" : "N");
  };

  const dir = idx < n ? plan[idx] : null;
  const live = dir !== null && prog >= 0;
  const misses = results.filter((r) => !r).length;
  const lastDir = results.length ? plan[results.length - 1] : null;
  useShake(figRef, misses, reduce, lastDir ? PUSH[lastDir] : undefined);
  const lastOk = results.length ? results[results.length - 1] : null;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <TribStyle />
      <p className="mg-prompt max-w-[320px]">
        Swipe <span className="mg-em">toward</span> the gust, or tap its direction, before it lands.
      </p>

      <div className="mg-hud w-full" style={{ maxWidth: STAGE_W }}>
        <span>
          Gust {Math.min(idx + 1, n)} / {n}
        </span>
        <span className="mg-pips" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => (
            <span
              key={i}
              className="mg-pip"
              data-state={results[i] === undefined ? (i === idx ? "now" : undefined) : results[i] ? "done" : "miss"}
            />
          ))}
        </span>
      </div>

      <div
        ref={stageRef}
        className="mg-stage aspect-square"
        style={{ width: STAGE_W, touchAction: "none" }}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (swipe.current = null)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="tribWash" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={PAPER} stopOpacity=".28" />
              <stop offset="100%" stopColor={PAPER} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="tribStreak" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={PAPER} stopOpacity=".9" />
              <stop offset="70%" stopColor={PAPER} stopOpacity=".45" />
              <stop offset="100%" stopColor={PAPER} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* the gorge's own wind: faint ink strokes that are always there */}
          <g fill="none" stroke={PAPER} strokeLinecap="round">
            <path d="M-4 18 C20 10 44 22 66 14 S96 8 104 12" strokeOpacity=".07" strokeWidth="1.4" />
            <path d="M-4 86 C22 92 46 80 70 88 S96 94 104 90" strokeOpacity=".07" strokeWidth="1.4" />
            <path d="M8 26 C26 20 40 28 56 23" strokeOpacity=".05" strokeWidth=".8" />
            <path d="M44 78 C60 72 74 80 92 74" strokeOpacity=".05" strokeWidth=".8" />
          </g>
          {/* the compass: four gold ticks at the edges */}
          <g stroke={GOLD} strokeOpacity=".35" strokeWidth=".8" strokeLinecap="round">
            <path d="M50 4 V9 M50 91 V96 M4 50 H9 M91 50 H96" />
          </g>
          <circle cx="50" cy="50" r="27" fill="none" stroke={GOLD} strokeOpacity=".16" strokeWidth=".5" strokeDasharray="1 2" />

          {live && dir && (
            <g transform={`rotate(${ROT[dir]} 50 50)`}>
              {!blows && <rect x="0" y="0" width={18 + prog * 26} height="100" fill="url(#tribWash)" opacity={0.3 + prog * 0.7} />}
              {/* brush streaks, like the painting's: thick at the source, thinning to a dry tip */}
              {!blows && STREAKS.map((y, k) => {
                const len = 18 + prog * (40 + (k % 2) * 14);
                const w = 0.55 + prog * 1.05 - (k % 2) * 0.2;
                const b = (k % 2 ? -7 : 6) * (0.5 + prog * 0.5);
                return (
                  <path
                    key={k}
                    d={`M-2 ${y - w} C${len * 0.4} ${y - w * 0.9 + b * 0.5} ${len * 0.8} ${y - w * 0.2 + b} ${len} ${y + b} C${len * 0.8} ${y + w * 0.2 + b} ${len * 0.4} ${y + w * 0.9 + b * 0.5} -2 ${y + w} Z`}
                    fill="url(#tribStreak)"
                    opacity={0.3 + prog * 0.6}
                  />
                );
              })}
              {!blows && <g className="trib-flow" fill="none" stroke={PAPER} strokeLinecap="round" strokeDasharray="18 9">
                {[28, 42, 58, 71].map((y, k) => (
                  <path key={k} d={`M-14 ${y} q ${(28 + prog * 30) / 2} ${k % 2 ? 2 : -2} ${28 + prog * 30} 0`} strokeWidth=".45" opacity={0.2 + prog * 0.45} />
                ))}
              </g>}
              {/* leaves torn loose by the gust */}
              {LEAVES.map((l, k) => (
                <g key={k} transform={`translate(4 ${l.y})`}>
                  <path
                    className="trib-leaf"
                    d="M0 0 C2 -2.2 5 -2.2 7 0 C5 2.2 2 2.2 0 0 Z"
                    fill="#111115"
                    stroke={PAPER}
                    strokeOpacity=".5"
                    strokeWidth=".35"
                    style={{ animationDelay: `${l.delay}ms`, ["--dy" as string]: `${l.dy}px` }}
                  />
                </g>
              ))}
              {/* the ink chevron on the side the gust comes from */}
              <g fill="none" stroke={prog > 0.7 ? VERMILION : GOLD_2} strokeLinecap="round" strokeLinejoin="round" opacity={0.45 + prog * 0.55}>
                <path d="M7 39.5 C11 43 15 46.5 19 50 C15 53.5 11 57 7 60.5" strokeWidth="2.6" />
                <path d="M3 42 C6 44.8 9 47.4 12 50 C9 52.6 6 55.2 3 58" strokeWidth="1.2" strokeOpacity=".5" />
              </g>
            </g>
          )}
        </svg>

        <span ref={figRef} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -ml-[48px] -mt-[52px]">
          <Cultivator size={96} tone={flash === "hit" ? "bad" : flash === "braced" ? "good" : "calm"} />
        </span>
        {!blows && lastOk !== null && lastDir && <GustSwirl key={results.length} ok={lastOk} fromDeg={ROT[lastDir]} />}
      </div>

      <p className="mg-caption h-5" aria-live="assertive">
        {live && dir ? `Gust from the ${NAME[dir]}!` : idx >= n ? "The winds fall still" : "The air stirs…"}
      </p>

      <div className="grid w-full grid-cols-3 gap-2" style={{ maxWidth: 320 }}>
        {(["", "N", "", "W", "S", "E"] as const).map((d, k) =>
          d === "" ? (
            <span key={k} />
          ) : (
            <button
              key={k}
              type="button"
              aria-label={`Brace ${NAME[d]}`}
              onClick={() => brace(d)}
              className="mg-pill w-full px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8b954]"
              style={{ touchAction: "manipulation" }}
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ transform: `rotate(${ARROW_DEG[d]}deg)` }}>
                <path d="M10 17 C9.6 12 10.4 8 10 3.5" fill="none" stroke={GOLD_2} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M5.5 8 L10 3 L14.5 8" fill="none" stroke={GOLD_2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {NAME[d]}
            </button>
          )
        )}
      </div>
    </div>
  );
};

const STAGE_W = "min(100%, 300px, 36vh)";
const ARROW_DEG: Record<Dir, number> = { N: 0, E: 90, S: 180, W: 270 };
/** Which way a gust knocks you: away from the side it comes from. */
const PUSH: Record<Dir, [number, number]> = { W: [9, 0], E: [-9, 0], N: [0, 9], S: [0, -9] };
const LEAVES = [
  { y: 30, delay: 0, dy: 6 },
  { y: 57, delay: 430, dy: -8 },
  { y: 74, delay: 860, dy: 4 },
];
