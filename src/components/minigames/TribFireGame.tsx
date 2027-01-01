import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { useTempest } from "./useTempest";
import { MinigameProps } from "./types";
import { Cultivator, EmberBurst, GOLD, HeavenlyFlame, TribStyle, VERMILION, useShake, useWidth } from "./tribulationPieces";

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
  const [arenaRef, arenaW] = useWidth<HTMLDivElement>(280);

  // The fire itself: the wall round the arena, the comets and how they end (fx/tempest.ts).
  const { live: lit, storm } = useTempest("fire", arenaRef);
  const spot = (s: Spark): [number, number] => [(Math.cos(s.angle) * radiusAt(s.p)) / 50, (Math.sin(s.angle) * radiusAt(s.p)) / 50];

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
    storm.current?.burst(...spot(s), true);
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
          storm.current?.burst(0, 0, false);
          later(() => setBurn(false), 300);
          haptic.strike();
          settle();
        }
      }
      if (hottest > 0.35 && now - lastPulse > 520 - hottest * 360) {
        lastPulse = now;
        haptic.pulse(hottest * 0.6);
      }
      if (storm.current) {
        storm.current.sparks = sparks.current.flatMap((s, i) => {
          if (s.state !== "live") return [];
          const [x, y] = spot(s);
          return [{ x, y, p: s.p, seed: i + 1 }];
        });
        storm.current.heat = Math.min(1, (missedRef.current + hottest * 0.5) / failAt);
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
  useShake(arenaRef, missed, reduce);
  const half = arenaW / 2;
  const at = (angle: number, rPct: number) => [Math.cos(angle) * (rPct / 100) * arenaW, Math.sin(angle) * (rPct / 100) * arenaW];
  const coreSize = arenaW * (CORE * 3.4) / 100;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <TribStyle />
      <p className="mg-prompt max-w-[320px]">
        Tap each <span className="mg-em">heavenly spark</span> before it reaches your dantian.
      </p>

      <div className="mg-hud w-full" style={{ maxWidth: ARENA_W }}>
        <span>
          Quenched {blocked} · Burned {missed}
        </span>
        <span className="mg-pips" aria-hidden="true">
          {sparks.current.map((s, i) => (
            <span
              key={i}
              className="mg-pip"
              data-state={s.state === "quenched" ? "done" : s.state === "burned" ? "miss" : s.state === "live" ? "now" : undefined}
            />
          ))}
        </span>
      </div>

      <div
        ref={arenaRef}
        className="mg-stage mg-round my-5 aspect-square"
        style={{ width: ARENA_W, borderRadius: 9999, touchAction: "manipulation" }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* a crimson glow that deepens with the heat */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(circle, rgba(184,69,60,.34) 0%, rgba(120,36,24,.18) 38%, rgba(20,8,6,0) 70%)", opacity: 0.35 + (heat / 100) * 0.65 }}
        />
        {!lit && <FireRim />}
        {!lit && <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="tribTrail" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor={VERMILION} stopOpacity="0" />
              <stop offset="100%" stopColor="#f0a05a" stopOpacity=".7" />
            </linearGradient>
          </defs>
          {/* ember trails: tapered brush strokes from the rim to each live spark */}
          {live.map((s) => {
            const r = radiusAt(s.p);
            const deg = (s.angle * 180) / Math.PI;
            const len = RIM - r;
            const w = 0.8 + s.p * 1.6;
            return (
              <g key={s.spawnAt} transform={`translate(50 50) rotate(${deg}) translate(${r} 0)`}>
                <path d={`M0 ${-w} Q${len * 0.5} ${-w * 0.4} ${len} 0 Q${len * 0.5} ${w * 0.4} 0 ${w} Z`} fill="url(#tribTrail)" />
              </g>
            );
          })}
        </svg>}

        {/* Dantian: the cultivator at the heart of the arena */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2"
          style={{ width: coreSize, height: coreSize, marginLeft: -coreSize / 2, marginTop: -coreSize * 0.56 }}
        >
          <span
            className="absolute inset-[-30%] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(214,96,84,.55) 0%, rgba(214,96,84,0) 65%)",
              opacity: burn ? 1 : 0,
              transition: "opacity 260ms ease-out",
            }}
          />
          <Cultivator size={coreSize} tone={burn ? "bad" : "calm"} />
        </span>

        {/* quenched sparks and burns leave an ember burst (mounted once, fades out by itself) */}
        {!lit && sparks.current.map((s) => {
          if (s.state === "quenched") {
            const [x, y] = at(s.angle, radiusAt(s.p));
            return <EmberBurst key={s.spawnAt} ok x={half + x} y={half + y} />;
          }
          if (s.state === "burned") return <EmberBurst key={s.spawnAt} ok={false} big x={half} y={half} />;
          return null;
        })}

        {live.map((s) => {
          const [x, y] = at(s.angle, radiusAt(s.p));
          const size = 38 + s.p * 18;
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
              className="absolute left-1/2 top-1/2 -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-full"
              style={{ transform: `translate3d(${x}px, ${y}px, 0)`, WebkitTapHighlightColor: "transparent" }}
            >
              {!lit && <HeavenlyFlame heat={s.p} angleDeg={(s.angle * 180) / Math.PI - 90} size={size} />}
            </button>
          );
        })}
      </div>

      <div className="w-full" style={{ maxWidth: ARENA_W }}>
        <div className="mg-hud mb-1.5">
          <span>Dantian heat</span>
          <span className="tabular-nums">{Math.round(heat)}%</span>
        </div>
        <div
          className="mg-meter"
          role="meter"
          aria-label="Dantian heat"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(heat)}
        >
          <div
            className="mg-meter-fill"
            data-tone="fire"
            style={{ width: "100%", transform: `scaleX(${heat / 100})`, transformOrigin: "0 50%", transition: "none", opacity: heat >= 70 ? 1 : 0.8 }}
          />
        </div>
        {!lit && <p className="mg-caption mt-3 hidden text-[12.5px] [@media(pointer:fine)]:block">Keyboard: Space / Enter quenches inside the inner ring</p>}
      </div>
    </div>
  );
};

const ARENA_W = "min(100%, 320px, 42vh)";

/** The rim where heavenly fire kindles and the inner ring: drawn once, apart from the trails that move every frame. */
const FireRim = React.memo(() => (
  <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
    {/* the rim where heavenly fire kindles, and the inner ring */}
    <circle cx="50" cy="50" r={RIM} fill="none" stroke={GOLD} strokeOpacity=".3" strokeWidth=".5" />
    <circle cx="50" cy="50" r={RIM + 1.6} fill="none" stroke={GOLD} strokeOpacity=".14" strokeWidth=".35" />
    {Array.from({ length: 24 }, (_, k) => {
      const a = (k / 24) * Math.PI * 2;
      return (
        <circle key={k} cx={50 + Math.cos(a) * RIM} cy={50 + Math.sin(a) * RIM} r={k % 3 ? 0.35 : 0.65} fill={k % 3 ? GOLD : "#f0a05a"} opacity=".55" />
      );
    })}
    <circle cx="50" cy="50" r={radiusAt(KEY_REACH)} fill="none" stroke={VERMILION} strokeOpacity=".45" strokeWidth=".45" strokeDasharray="1.6 2" />
  </svg>
));
