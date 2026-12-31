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
/** The strips' own sizes (all 560 px tall) and how fast each drifts. */
const LAYERS = [
  { id: "sky", w: 2400, v: 0.06 },
  { id: "far", w: 1920, v: 0.16 },
  { id: "mid", w: 1600, v: 0.34 },
  { id: "near", w: 1200, v: 1 },
] as const;
const GATES = 3;
/** Motes the crane leaves behind it. */
const TRAIL = 7;

interface Gate {
  x: number;
  /** The middle of the opening (0..1 of the field). */
  y: number;
  passed: boolean;
}

/** Tap to beat the paper crane's wings; three flights to pass their mark. Everything moves by transforms in one loop. */
export const CraneGame: React.FC<TableGameProps> = ({ skill, companionId, name, best, onBeat, onEnd }) => {
  const [mark] = useState(() => Math.max(3, Math.min(30, Math.round(3 + skill * 10 + (best ?? 0) * 0.25))));
  const [flight, setFlight] = useState(1);
  const [score, setScore] = useState(0);
  const [top, setTop] = useState(0);
  const [phase, setPhase] = useState<"ready" | "fly" | "down" | "over">("ready");
  const field = useRef<HTMLDivElement>(null);
  const crane = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const gates = useRef<(HTMLDivElement | null)[]>([]);
  const trail = useRef<(HTMLElement | null)[]>([]);
  const path = useRef<{ x: number; y: number }[]>([]);
  const [spark, setSpark] = useState<{ y: number; n: number; gold: boolean } | null>(null);
  const size = useRef({ w: 360, h: 400 });
  const run = useRef({ y: 0.45, v: 0, dist: 0, gates: [] as Gate[], score: 0, tilt: 0 });
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const topRef = useRef(0);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };
  const zone = ZONE[companionId] ?? "bamboo_hollows";

  const gap = (n: number) => Math.max(0.3, 0.42 - n * 0.006);
  const reset = () => {
    const { w } = size.current;
    run.current = { y: 0.45, v: 0, dist: run.current.dist, score: 0, tilt: 0, gates: Array.from({ length: GATES }, (_, i) => ({ x: w * 1.15 + i * spacing(), y: middle(), passed: false })) };
    setScore(0);
  };
  const spacing = () => Math.max(190, size.current.w * 0.56);
  const middle = () => 0.27 + Math.random() * 0.4;

  const place = () => {
    const { w, h } = size.current;
    const r = run.current;
    if (crane.current) crane.current.style.transform = `translate3d(${w * 0.26 - 33}px, ${r.y * h - 30}px, 0) rotate(${r.tilt.toFixed(1)}deg)`;
    // Where it has been, drifting back with the wind.
    const pts = path.current;
    for (const q of pts) q.x -= phaseRef.current === "fly" ? 2.6 : 1;
    if (!pts.length || w * 0.26 - pts[0].x > 13) {
      pts.unshift({ x: w * 0.26 - 16, y: r.y * h + 4 });
      pts.length = Math.min(pts.length, TRAIL);
    }
    trail.current.forEach((el, i) => {
      if (el && pts[i]) el.style.transform = `translate3d(${pts[i].x.toFixed(1)}px, ${pts[i].y.toFixed(1)}px, 0) scale(${(1 - i / TRAIL).toFixed(2)})`;
    });
    LAYERS.forEach((l, i) => {
      const el = layers.current[i];
      if (el) el.style.transform = `translate3d(${-((r.dist * l.v) % ((l.w * h) / 560)).toFixed(1)}px, 0, 0)`;
    });
    r.gates.forEach((g, i) => {
      const el = gates.current[i];
      if (el) el.style.transform = `translate3d(${g.x.toFixed(1)}px, ${((g.y - 0.5) * h).toFixed(1)}px, 0)`;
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
        r.tilt += (Math.max(-22, Math.min(46, r.v * 55)) - r.tilt) * Math.min(1, dt * 9);
        const cx0 = w * 0.26;
        for (const g of r.gates) {
          g.x -= speed * dt;
          if (g.x < -70) {
            g.x = Math.max(...r.gates.map((q) => q.x)) + spacing();
            g.y = middle();
            g.passed = false;
          }
          const half = gap(r.score) / 2;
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
        r.tilt = Math.min(80, r.tilt + 200 * dt);
      }
      place();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [flight]); // eslint-disable-line react-hooks/exhaustive-deps

  const beat = () => {
    if (phase === "ready") setPhase("fly");
    if (phase === "ready" || phase === "fly") {
      run.current.v = -0.72;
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
        {LAYERS.slice(0, 3).map((l, i) => (
          <Strip key={l.id} l={l} i={i} zone={zone} refs={layers} />
        ))}
        <span aria-hidden className="tb-haze absolute inset-0" />
        <span aria-hidden className="tb-sun absolute" />
        <Strip l={LAYERS[3]} i={3} zone={zone} refs={layers} />
        {Array.from({ length: GATES }, (_, i) => (
          <div key={i} ref={(el) => void (gates.current[i] = el)} className="tb-gate absolute left-0 top-0 h-full w-[52px]" style={{ "--gap": `${gap(score) * 50}%` } as React.CSSProperties}>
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
        <div ref={crane} className="absolute left-0 top-0 h-[60px] w-[66px] will-change-transform">
          <img src={artFor("treasures", "tt_errand_crane", true)} alt="" draggable={false} className={cx("tb-crane h-full w-full object-contain", phase === "fly" && "tb-crane-fly")} />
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
      // One picture's width more than the field, so it can slide a whole picture before it starts over.
      style={{ width: "1400vw", maxWidth: "4800px", backgroundImage: `url("${url}")`, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%" }}
    />
  ) : null;
};
