import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { InkIcon } from "../ui";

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
const ARROW: Record<Dir, string> = { N: "↑", E: "→", S: "↓", W: "←" };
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
  const now = performance.now();

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e8d5b0]">
        Swipe <span className="font-semibold text-[#8fd6b4]">toward</span> the gust, or tap its direction, before it lands.
      </p>

      <div className="flex w-full max-w-xs items-center justify-between text-xs text-[#cbbda2]">
        <span>
          Gust {Math.min(idx + 1, n)} / {n}
        </span>
        <span className="flex gap-1" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                results[i] === undefined ? "bg-[#5c4b35]" : results[i] ? "bg-[#7ee3bc]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      <div
        className="relative aspect-square w-full max-w-[230px] overflow-hidden rounded-xl border-2 border-[#5c4b35]"
        style={{ background: "radial-gradient(circle, #23241f 0%, #181914 65%, #11120e 100%)", touchAction: "none" }}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (swipe.current = null)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          {live && dir && (
            <g transform={`rotate(${ROT[dir]} 50 50)`} fill="none" strokeLinecap="round">
              {STREAKS.map((y, k) => {
                const len = 8 + prog * (24 + (k % 2) * 10);
                return (
                  <path
                    key={k}
                    d={`M0 ${y} q ${len / 2} ${k % 2 ? -3 : 3} ${len} 0`}
                    stroke="#e8d5b0"
                    strokeWidth={1 + prog * 1.6}
                    opacity={0.25 + prog * 0.6}
                    strokeDasharray={reduce ? undefined : "10 4"}
                    strokeDashoffset={reduce ? undefined : -(now / 18) % 14}
                  />
                );
              })}
              {/* Ink arrowhead pointing inward from the source side */}
              <path
                d="M10 40 L22 50 L10 60"
                stroke={prog > 0.7 ? "#c4473c" : "#d9b465"}
                strokeWidth="3"
                strokeLinejoin="round"
                opacity={0.4 + prog * 0.6}
              />
            </g>
          )}
        </svg>
        {flash && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${flash === "braced" ? "bg-[#7ee3bc]/25" : "bg-[#f4f0ff]/35"}`}
          />
        )}
        <div
          className={`absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#2c2018] text-gold-2 transition-shadow duration-100 ${
            flash === "braced" ? "shadow-[0_0_30px_rgba(232,185,84,0.8)]" : "shadow-[0_0_0_1px_rgba(176,131,43,0.55)]"
          }`}
        >
          <InkIcon name="character" size={32} />
        </div>
      </div>

      <p className="h-5 text-center font-heading text-[15px] font-bold text-[#faf5ea]" aria-live="assertive">
        {live && dir ? `Gust from the ${NAME[dir]}!` : idx >= n ? "The winds fall still" : "The air stirs…"}
      </p>

      <div className="grid w-full max-w-[300px] grid-cols-3 gap-2">
        {(["", "N", "", "W", "S", "E"] as const).map((d, k) =>
          d === "" ? (
            <span key={k} />
          ) : (
            <button
              key={k}
              type="button"
              aria-label={`Brace ${NAME[d]}`}
              onClick={() => brace(d)}
              className="pressable flex h-12 items-center justify-center gap-1 rounded-lg border border-[#5c4b35] bg-[#26211c] text-[13px] font-semibold text-[#e8d5b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8b954]"
              style={{ touchAction: "manipulation" }}
            >
              <span aria-hidden="true" className="text-[17px] leading-none">
                {ARROW[d]}
              </span>
              {NAME[d]}
            </button>
          )
        )}
      </div>
    </div>
  );
};
