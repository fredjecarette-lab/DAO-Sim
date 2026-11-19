import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { InkIcon } from "../ui";

/**
 * Fire Tribulation: heavenly fire sparks kindle at the rim of the arena and creep
 * toward your dantian, glowing hotter as they close in. Tap a spark to quench it before
 * it reaches the centre. Keyboard: Space / Enter quenches the closest spark once it is
 * inside the dashed inner ring. Same result contract as TribulationGame:
 * stats { blocked, missed }, success = blocked >= ceil(n/2), quality = blocked / n.
 */
const LEAD_MS = 800;
const TRAVEL_BASE_MS = 3300; // rim -> centre at difficulty 0
const TRAVEL_DIFF_MS = 1100; // removed at difficulty 1
const STAGGER_EASY = 1.0; // spawn gap as a fraction of travel time at difficulty 0 ...
const STAGGER_HARD = 0.45; // ... and at 1 (=> 1-2 sparks overlap)
const RIM = 44; // % from centre where sparks kindle
const CORE = 11; // % radius of the dantian
const KEY_REACH = 0.5; // progress at which keyboard quench is allowed
const END_PAUSE_MS = 500;

interface Spark {
  angle: number;
  spawnAt: number;
  travel: number;
  state: "wait" | "live" | "quenched" | "burned";
  p: number; // 0 rim .. 1 centre
}

const radiusAt = (p: number) => RIM - (RIM - CORE) * Math.pow(p, 1.35);

export const TribFireGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const n = Math.max(3, Math.min(8, Math.round(params?.bolts ?? 4)));
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.3));
  const reduce = useReducedMotion();
  const failAt = n - Math.ceil(n / 2) + 1; // misses that make success impossible

  const sparks = useRef<Spark[]>([]);
  if (sparks.current.length === 0) {
    const travel = TRAVEL_BASE_MS - difficulty * TRAVEL_DIFF_MS;
    const gap = travel * (STAGGER_EASY + (STAGGER_HARD - STAGGER_EASY) * difficulty);
    let t = LEAD_MS;
    let a = Math.random() * Math.PI * 2;
    sparks.current = Array.from({ length: n }, () => {
      a += Math.PI * (0.5 + Math.random()); // keep consecutive sparks apart
      const s: Spark = { angle: a, spawnAt: t, travel: travel * (0.92 + Math.random() * 0.16), state: "wait", p: 0 };
      t += gap * (0.85 + Math.random() * 0.3);
      return s;
    });
  }

  const [, setFrame] = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [missed, setMissed] = useState(0);
  const [burn, setBurn] = useState(false);
  const blockedRef = useRef(0);
  const missedRef = useRef(0);
  const doneRef = useRef(false);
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
    const b = blockedRef.current;
    const m = n - b;
    const success = b >= Math.ceil(n / 2);
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality: b / n,
      detail:
        m === 0
          ? "You quenched every heavenly flame."
          : b === 0
          ? "The heavenly fire scorched your dantian."
          : `Quenched ${b} of ${n} sparks.`,
      stats: { blocked: b, missed: m },
    });
  };

  const settle = () => {
    if (blockedRef.current + missedRef.current >= n) later(finish, END_PAUSE_MS);
  };

  const quench = (s: Spark) => {
    if (doneRef.current || s.state !== "live") return;
    s.state = "quenched";
    blockedRef.current += 1;
    setBlocked(blockedRef.current);
    haptic.tap();
    settle();
  };

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    let lastPulse = 0;
    const loop = (now: number) => {
      const t = now - t0;
      let hottest = 0;
      for (const s of sparks.current) {
        if (s.state === "wait" && t >= s.spawnAt) s.state = "live";
        if (s.state !== "live") continue;
        s.p = Math.min(1, (t - s.spawnAt) / s.travel);
        hottest = Math.max(hottest, s.p);
        if (s.p >= 1) {
          s.state = "burned";
          missedRef.current += 1;
          setMissed(missedRef.current);
          setBurn(true);
          later(() => setBurn(false), 300);
          haptic.strike();
          settle();
        }
      }
      if (hottest > 0.35 && now - lastPulse > 520 - hottest * 360) {
        lastPulse = now;
        haptic.pulse(hottest * 0.6);
      }
      setFrame(t);
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const kd = (e: KeyboardEvent) => {
      if ((e.key !== " " && e.key !== "Enter") || e.repeat) return;
      e.preventDefault();
      const live = sparks.current.filter((s) => s.state === "live" && s.p >= KEY_REACH);
      if (live.length) quench(live.reduce((a, b) => (b.p > a.p ? b : a)));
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

  const live = sparks.current.filter((s) => s.state === "live");
  const pressure = live.reduce((m, s) => Math.max(m, s.p), 0);
  const heat = Math.min(100, ((missed + pressure * 0.5) / failAt) * 100);

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e3dfd4]">
        Tap each <span className="font-semibold text-[#f0a05a]">heavenly spark</span> before it reaches your dantian.
      </p>

      <div className="flex w-full max-w-xs items-center justify-between text-xs text-[#cbc7be]">
        <span>
          Quenched {blocked} · Burned {missed}
        </span>
        <span className="flex gap-1" aria-hidden="true">
          {sparks.current.map((s, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                s.state === "quenched" ? "bg-[#7ee3bc]" : s.state === "burned" ? "bg-[#c2414f]" : "bg-[#4a4a52]"
              }`}
            />
          ))}
        </span>
      </div>

      <div
        className="relative aspect-square w-full max-w-[280px] rounded-full border-2 border-[#4a4a52]"
        style={{ background: "radial-gradient(circle, #2a1a12 0%, #1a120d 60%, #0e0f12 100%)", touchAction: "manipulation" }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <circle cx="50" cy="50" r={RIM} fill="none" stroke="#4a4a52" strokeWidth="0.6" strokeDasharray="1 2.5" />
          <circle cx="50" cy="50" r={radiusAt(KEY_REACH)} fill="none" stroke="#8a5a3a" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.7" />
          {/* Ember trails: ink brush streaks from the rim to each live spark */}
          {live.map((s, i) => {
            const r = radiusAt(s.p);
            return (
              <line
                key={i}
                x1={50 + Math.cos(s.angle) * RIM}
                y1={50 + Math.sin(s.angle) * RIM}
                x2={50 + Math.cos(s.angle) * r}
                y2={50 + Math.sin(s.angle) * r}
                stroke="#c4473c"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.35"
              />
            );
          })}
        </svg>

        {/* Dantian */}
        <div
          className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-gold-2 transition-shadow duration-150 ${
            burn ? "bg-[#7a2a1c] shadow-[0_0_34px_rgba(240,120,60,0.9)]" : "bg-[#25262d] shadow-[0_0_0_1px_rgba(176,131,43,0.55)]"
          }`}
          style={{ width: `${CORE * 2}%`, height: `${CORE * 2}%` }}
        >
          <InkIcon name="character" size={24} />
        </div>

        {live.map((s) => {
          const r = radiusAt(s.p);
          const glow = 14 + s.p * 22; // px, telegraph grows as it nears
          const flicker = reduce ? 1 : 0.9 + Math.sin(performance.now() / 70 + s.angle * 10) * 0.1;
          return (
            <button
              key={s.spawnAt}
              type="button"
              tabIndex={-1}
              aria-label="Heavenly spark"
              onPointerDown={(e) => {
                e.preventDefault();
                quench(s);
              }}
              className="absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `${50 + Math.cos(s.angle) * r}%`, top: `${50 + Math.sin(s.angle) * r}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute rounded-full"
                style={{
                  width: glow * 1.6,
                  height: glow * 1.6,
                  background: `radial-gradient(circle, rgba(255,${200 - s.p * 90},${90 - s.p * 60},${0.55 + s.p * 0.35}) 0%, rgba(196,71,60,0.25) 55%, transparent 72%)`,
                  transform: `scale(${flicker})`,
                }}
              />
              <span aria-hidden="true" className="relative h-2.5 w-2.5 rounded-full bg-[#fff1c8]" />
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-xs">
        <div className="mb-1 flex justify-between text-[11px] text-[#cbc7be]">
          <span>Dantian heat</span>
          <span className="tabular-nums">{Math.round(heat)}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-[#0f1014]"
          role="meter"
          aria-label="Dantian heat"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(heat)}
        >
          <div
            className={`h-full ${heat >= 70 ? "bg-[#c2414f]" : "bg-[#e0873f]"}`}
            style={{ width: `${heat}%` }}
          />
        </div>
        <p className="mt-2 hidden text-center text-[12px] text-[#cbc7be] [@media(pointer:fine)]:block">Keyboard: Space / Enter quenches inside the inner ring</p>
      </div>
    </div>
  );
};
