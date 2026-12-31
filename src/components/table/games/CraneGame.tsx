import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { craneCue } from "../../../game/tableGames/cues";
import { artFor } from "../../../data/artRegistry";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, tableArt } from "./art";
import type { TableGameProps } from "./types";

const FLIGHTS = 3;
/** The region whose painted road each maiden's crane flies over (walk/<zone>_<layer>). */
const ZONE: Record<string, string> = {
  yunxi: "misty_thickets",
  chilian: "lotus_marshes",
  fengzhi: "roc_peaks",
  xuanji: "bamboo_hollows",
  lengshuang: "frostveil_steppe",
  fengling: "ashen_wastes",
  yemo: "abyss_underways",
  huaqing: "cloud_sea",
  xinglan: "starfall_ruins",
  chiyue: "unwritten_edge",
};
/** The strips' own sizes (all 560 px tall) and how fast each drifts; the sky stands still. */
const LAYERS = [
  { id: "far", w: 1920, v: 0.16 },
  { id: "mid", w: 1600, v: 0.34 },
  { id: "near", w: 1200, v: 1 },
] as const;
const GATES = 3;
/** Motes the crane leaves behind it. */
const TRAIL = 7;
/** The crane's nine poses, wings high to wings low, side by side in one strip (scripts/table-art/crane.py). */
const POSES = 9;
const CRANE = { w: 98, h: 82 };
/** One beat of its wings: up, a long stroke down, and back to where they glide (seconds, pose). */
const BEAT: [number, number][] = [[0, 3], [0.06, 0], [0.2, 8], [0.42, 2.4]];
const wing = (t: number, now: number): number => {
  for (let i = 1; i < BEAT.length; i++) {
    const [t0, a] = BEAT[i - 1];
    const [t1, b] = BEAT[i];
    if (t < t1) {
      const k = (t - t0) / (t1 - t0);
      return a + (b - a) * k * k * (3 - 2 * k);
    }
  }
  return 2.9 + Math.sin(now / 260) * 0.6;
};

interface Gate {
  x: number;
  /** The middle of the opening (0..1 of the field). */
  y: number;
  /** How wide it stands open: set when it comes up, never while you look at it. */
  gap: number;
  passed: boolean;
}

/** Tap to beat the paper crane's wings; three flights to pass their mark. Everything moves by transforms in one loop. */
export const CraneGame: React.FC<TableGameProps> = ({ skill, companionId, name, best, paused, onBeat, onEnd }) => {
  const [mark] = useState(() => Math.max(3, Math.min(30, Math.round(3 + skill * 10 + (best ?? 0) * 0.25))));
  const [flight, setFlight] = useState(1);
  const [score, setScore] = useState(0);
  const [top, setTop] = useState(0);
  const [phase, setPhase] = useState<"ready" | "fly" | "down" | "over">("ready");
  const field = useRef<HTMLDivElement>(null);
  const crane = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const poses = useRef<HTMLDivElement>(null);
  const gates = useRef<(HTMLDivElement | null)[]>([]);
  const trail = useRef<(HTMLElement | null)[]>([]);
  const path = useRef<{ x: number; y: number }[]>([]);
  const [spark, setSpark] = useState<{ y: number; n: number; gold: boolean } | null>(null);
  const size = useRef({ w: 360, h: 400 });
  const run = useRef({ y: 0.45, v: 0, dist: 0, gates: [] as Gate[], score: 0, tilt: 0, beat: 9 });
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const topRef = useRef(0);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };
  const zone = ZONE[companionId] ?? "bamboo_hollows";
  const sky = artFor("walk", `${zone}_sky`) ?? artFor("walk", "sky");

  const gap = (n: number) => Math.max(0.3, 0.42 - n * 0.006);
  const reset = () => {
    const { w } = size.current;
    run.current = { y: 0.45, v: 0, dist: run.current.dist, score: 0, tilt: 0, beat: 9, gates: Array.from({ length: GATES }, (_, i) => ({ x: w * 1.15 + i * spacing(), y: middle(), gap: gap(i), passed: false })) };
    run.current.gates.forEach(openGate);
    setScore(0);
  };
  const spacing = () => Math.max(190, size.current.w * 0.56);
  const middle = () => 0.27 + Math.random() * 0.4;

  const openGate = (g: Gate, i: number) => gates.current[i]?.style.setProperty("--gap", `${g.gap * 50}%`);

  const place = (dt = 0, now = 0) => {
    const { w, h } = size.current;
    const r = run.current;
    if (crane.current) crane.current.style.transform = `translate3d(${w * 0.26 - CRANE.w / 2}px, ${(r.y * h - CRANE.h / 2).toFixed(2)}px, 0) rotate(${r.tilt.toFixed(2)}deg)`;
    const pose = phaseRef.current === "down" ? 1 : Math.max(0, Math.min(POSES - 1, Math.round(wing(phaseRef.current === "ready" ? (now / 1000) % 0.95 : r.beat, now))));
    if (poses.current) poses.current.style.transform = `translate3d(${-pose * CRANE.w}px, 0, 0)`;
    // Where it has been, drifting back with the wind.
    const pts = path.current;
    for (const q of pts) q.x -= (phaseRef.current === "fly" ? 160 : 60) * dt;
    if (!pts.length || w * 0.26 - pts[0].x > 13) {
      pts.unshift({ x: w * 0.26 - 30, y: r.y * h + 6 });
      pts.length = Math.min(pts.length, TRAIL);
    }
    trail.current.forEach((el, i) => {
      if (el && pts[i]) el.style.transform = `translate3d(${pts[i].x.toFixed(1)}px, ${pts[i].y.toFixed(1)}px, 0) scale(${(1 - i / TRAIL).toFixed(2)})`;
    });
    LAYERS.forEach((l, i) => {
      const el = layers.current[i];
      if (el) el.style.transform = `translate3d(${-((r.dist * l.v) % ((l.w * h) / 560)).toFixed(2)}px, 0, 0)`;
    });
    r.gates.forEach((g, i) => {
      const el = gates.current[i];
      if (el) el.style.transform = `translate3d(${g.x.toFixed(2)}px, ${((g.y - 0.5) * h).toFixed(1)}px, 0)`;
    });
  };

  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    size.current = { w: el.clientWidth, h: el.clientHeight };
    reset();
    place();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    const fall = () => {
      const got = run.current.score;
      topRef.current = Math.max(topRef.current, got);
      setTop(topRef.current);
      haptic.strike();
      setPhase("down");
      const lastOne = flight >= FLIGHTS || topRef.current >= mark + 6;
      cb.current.onBeat(got > mark ? "yours" : got < 2 ? "hers" : "move", Math.sign(topRef.current - mark), lastOne ? "end" : craneCue(got, mark));
      window.setTimeout(() => {
        if (lastOne) {
          setPhase("over");
          const t = topRef.current;
          cb.current.onEnd({ end: t > mark ? "won" : t < mark ? "lost" : "drawn", good: t >= mark + 4, score: t, line: `${t} gates · the mark was ${mark}` });
        } else {
          reset();
          setFlight((n) => n + 1);
          setPhase("ready");
        }
      }, 1100);
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.034, (now - prev) / 1000);
      prev = now;
      if (pausedRef.current) return;
      const { w, h } = size.current;
      const r = run.current;
      const p = phaseRef.current;
      if (p === "ready") {
        r.dist += 60 * dt;
        r.y = 0.45 + Math.sin(now / 420) * 0.015;
        r.tilt = 0;
      } else if (p === "fly") {
        const speed = Math.min(215, 145 + r.score * 3.2);
        r.dist += speed * dt;
        r.v += 2.5 * dt;
        r.y += r.v * dt;
        r.tilt += (Math.max(-15, Math.min(30, r.v * 34)) - r.tilt) * Math.min(1, dt * 7);
        r.beat += dt;
        const cx0 = w * 0.26;
        for (const [i, g] of r.gates.entries()) {
          g.x -= speed * dt;
          if (g.x < -70) {
            g.x = Math.max(...r.gates.map((q) => q.x)) + spacing();
            g.y = middle();
            g.gap = gap(r.score + GATES - 1);
            openGate(g, i);
            g.passed = false;
          }
          const half = g.gap / 2;
          if (Math.abs(g.x + 26 - cx0) < 38 && Math.abs(r.y - g.y) > half - 0.032) {
            phaseRef.current = "down";
            fall();
            break;
          }
          if (!g.passed && g.x + 52 < cx0) {
            g.passed = true;
            r.score++;
            setScore(r.score);
            haptic.tick();
            setSpark({ y: r.y, n: Date.now(), gold: r.score > mark });
            if (r.score === mark + 1) {
              haptic.success();
              cb.current.onBeat("yours", 1, "past");
            }
          }
        }
        if (phaseRef.current === "fly" && (r.y > 0.94 || r.y < -0.04)) {
          phaseRef.current = "down";
          fall();
        }
      } else if (p === "down") {
        r.v += 3 * dt;
        r.y = Math.min(0.93, r.y + r.v * dt);
        r.tilt = Math.min(72, r.tilt + 170 * dt);
      }
      place(dt, now);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [flight]); // eslint-disable-line react-hooks/exhaustive-deps

  const beat = () => {
    if (phase === "ready") setPhase("fly");
    if (phase === "ready" || phase === "fly") {
      run.current.v = -0.72;
      run.current.beat = 0;
      haptic.notch();
    }
  };
  return (
    <div className="flex h-full w-full flex-col">
      <div className="tb-turns mb-2 flex items-center justify-between gap-2 text-[12.5px] font-semibold tabular-nums">
        <span className="tb-turn">
          {name}’s mark <b className="tb-score">{mark}</b>
        </span>
        <span aria-label={`Flight ${flight} of ${FLIGHTS}`} className="flex gap-1">
          {Array.from({ length: FLIGHTS }, (_, i) => (
            <img key={i} src={artFor("treasures", "tt_errand_crane", true)} alt="" className={cx("h-6 w-6 object-contain", i >= flight && "opacity-30 grayscale")} />
          ))}
        </span>
        <span className="tb-turn">
          Best <b key={Math.max(top, score)} className="tb-score">{Math.max(top, score)}</b>
        </span>
      </div>
      <button
        ref={field as unknown as React.RefObject<HTMLButtonElement>}
        type="button"
        data-haptic="none"
        aria-label="Beat its wings"
        onPointerDown={(e) => {
          e.preventDefault();
          beat();
        }}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            beat();
          }
        }}
        className="tb-sky relative block min-h-0 w-full flex-1 touch-none select-none overflow-hidden"
      >
        {sky && <img src={sky} alt="" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
        {LAYERS.slice(0, 2).map((l, i) => (
          <Strip key={l.id} l={l} i={i} zone={zone} refs={layers} />
        ))}
        <span aria-hidden className="tb-haze absolute inset-0" />
        <span aria-hidden className="tb-sun absolute" />
        <Strip l={LAYERS[2]} i={2} zone={zone} refs={layers} />
        {Array.from({ length: GATES }, (_, i) => (
          <div key={i} ref={(el) => void (gates.current[i] = el)} className="tb-gate absolute left-0 top-0 h-full w-[52px]">
            <span className="tb-gate-a">
              <i className="tb-lantern-glow" />
              <img src={tableArt("lanterns")} alt="" draggable={false} />
            </span>
            <span className="tb-gate-b">
              <img src={tableArt("pagoda")} alt="" draggable={false} />
            </span>
          </div>
        ))}
        {Array.from({ length: TRAIL }, (_, i) => (
          <i key={i} ref={(el) => void (trail.current[i] = el)} aria-hidden className="tb-trail absolute left-0 top-0" />
        ))}
        {spark && <Burst key={spark.n} gold={spark.gold} x="26%" y={`${spark.y * 100}%`} />}
        <div ref={crane} className="absolute left-0 top-0 overflow-hidden will-change-transform" style={{ width: CRANE.w, height: CRANE.h }}>
          <div ref={poses} className="will-change-transform" style={{ width: CRANE.w * POSES, height: CRANE.h }}>
            <img src={tableArt("crane")} alt="" draggable={false} className="block h-full w-full max-w-none" />
          </div>
        </div>
        <span key={score} className="tb-sky-score tb-sky-pop pointer-events-none absolute inset-x-0 top-3 text-center font-heading text-[46px] leading-none text-white">{phase === "ready" ? "" : score}</span>
        {phase === "ready" && (
          <span className="pointer-events-none absolute inset-x-0 bottom-[22%] text-center font-heading text-[18px] text-white tb-sky-score">{flight === 1 ? "Tap to fly" : `Flight ${flight} · tap`}</span>
        )}
      </button>
    </div>
  );
};

const Strip: React.FC<{ l: (typeof LAYERS)[number]; i: number; zone: string; refs: React.MutableRefObject<(HTMLDivElement | null)[]> }> = ({ l, i, zone, refs }) => {
  const url = artFor("walk", `${zone}_${l.id}`) ?? artFor("walk", l.id);
  return url ? (
    <div
      ref={(el) => void (refs.current[i] = el)}
      aria-hidden
      className="absolute left-0 top-0 h-full will-change-transform"
      // The field and one picture more (its height is never over 620 px), so it can slide a whole picture before it starts over; no wider,
      // since every strip is held in memory whole.
      style={{ width: `calc(100% + ${Math.ceil((l.w * 620) / 560)}px)`, backgroundImage: `url("${url}")`, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%" }}
    />
  ) : null;
};
