import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { pitchCue } from "../../../game/tableGames/cues";
import { artFor } from "../../../data/artRegistry";
import type { Side } from "../../../game/tableGames/types";
import { capturePointer, haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, TurnLine, tableArt } from "./art";
import type { TableGameProps } from "./types";

const ARROWS = 5;
/** Heights and speeds in fractions of the field's height, so every phone throws alike. */
const G = 2.1;
const HAND = { x: 0.2, y: 0.76 };
const FLOOR = 0.95;
/** The mouth of the vase, its two ears (from its middle), in fractions of the field's height. */
const MOUTH = 0.05;
const EAR = 0.105;
const EAR_HALF = 0.026;
const VASE_TOP = 0.56;

interface Stuck {
  id: number;
  side: Side;
  x: number;
  y: number;
  rot: number;
  inVase: boolean;
}

/** Pitch-pot: draw back anywhere, let go, and the arrow flies. The mouth is worth 2, a narrow ear 3; five arrows each. */
export const PitchGame: React.FC<TableGameProps> = ({ skill, name, companionId, back, paused, onBeat, onEnd }) => {
  const field = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLElement | null)[]>([]);
  const [size, setSize] = useState({ w: 360, h: 340 });
  const [turn, setTurn] = useState<Side>(1);
  const [thrown, setThrown] = useState<[number, number]>([0, 0]);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [stuck, setStuck] = useState<Stuck[]>([]);
  const [vase, setVase] = useState(0.74);
  const [call, setCall] = useState<{ text: string; n: number; pts?: number; x?: number } | null>(null);
  const [flying, setFlying] = useState(false);
  const raf = useRef(0);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };
  const timers = useRef<number[]>([]);
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      timers.current.forEach((t) => window.clearTimeout(t));
    },
    []
  );
  useLayoutEffect(() => {
    const el = field.current;
    if (el) setSize({ w: el.clientWidth, h: el.clientHeight });
  }, []);
  const { w, h } = size;
  const over = thrown[0] >= ARROWS && thrown[1] >= ARROWS;

  /** Everything below in units of the field's height. */
  const hand = { x: (HAND.x * w) / h, y: HAND.y };
  const pot = (vase * w) / h;
  const setArrow = (x: number, y: number, rot: number) => {
    if (arrow.current) arrow.current.style.transform = `translate3d(${x * h}px, ${y * h}px, 0) rotate(${rot}rad)`;
  };
  useEffect(() => {
    if (!flying) setArrow(hand.x, hand.y, -0.9);
  });

  const fly = (vx: number, vy: number, side: Side) => {
    setFlying(true);
    haptic.press();
    let t = 0;
    let prev = performance.now();
    let px = hand.x;
    let py = hand.y;
    const end = (x: number, y: number, rot: number, pts: number, inVase: boolean, text: string) => {
      cancelAnimationFrame(raf.current);
      if (pts) haptic[pts === 3 ? "rare" : "stamp"]();
      else haptic.fold();
      setStuck((l) => [...l, { id: l.length, side, x, y, rot, inVase }]);
      setCall({ text, n: Date.now(), pts, x: (x * h) / w });
      const sc: [number, number] = side === 1 ? [score[0] + pts, score[1]] : [score[0], score[1] + pts];
      const th: [number, number] = side === 1 ? [thrown[0] + 1, thrown[1]] : [thrown[0], thrown[1] + 1];
      setScore(sc);
      setThrown(th);
      setFlying(false);
      setTurn(side === 1 ? 2 : 1);
      cb.current.onBeat(pts ? (side === 1 ? "yours" : "hers") : "move", Math.sign(Math.trunc((sc[0] - sc[1]) / 2)), th[0] >= ARROWS && th[1] >= ARROWS ? "end" : pitchCue(pts, side));
      if (th[0] >= ARROWS && th[1] >= ARROWS) {
        if (sc[0] !== sc[1]) haptic[sc[0] > sc[1] ? "success" : "fail"]();
        timers.current.push(window.setTimeout(() => cb.current.onEnd({ end: sc[0] > sc[1] ? "won" : sc[0] < sc[1] ? "lost" : "drawn", good: sc[0] >= 7 || sc[0] - sc[1] >= 4, score: sc[0], line: `${sc[0]} to ${sc[1]}` }), 1300));
      } else if (side === 2) {
        // The vase is set down somewhere new before each of your throws.
        timers.current.push(
          window.setTimeout(() => {
            setVase(0.62 + Math.random() * 0.22);
            setStuck((l) => l.map((s) => ({ ...s })));
          }, 500)
        );
      }
    };
    const step = (now: number) => {
      const dt = Math.min(0.03, (now - prev) / 1000);
      prev = now;
      // Small steps, so a fast arrow never passes through the mouth between two frames.
      for (let k = 0; k < 4; k++) {
        t += dt / 4;
        const x = hand.x + vx * t;
        const y = hand.y + vy * t + (G * t * t) / 2;
        const v = vy + G * t;
        const rot = Math.atan2(v, vx);
        if (v > 0 && py < VASE_TOP && y >= VASE_TOP) {
          const off = x - pot;
          if (Math.abs(off) < MOUTH) return end(off * 0.6, VASE_TOP + 0.03, Math.PI / 2 + off * 4 + (Math.random() - 0.5) * 0.2, 2, true, "In · 2");
          if (Math.abs(Math.abs(off) - EAR) < EAR_HALF) return end(Math.sign(off) * EAR, VASE_TOP + 0.05, Math.PI / 2, 3, true, "The ear! · 3");
        }
        if (y >= FLOOR) return end(x, FLOOR, Math.max(0.7, Math.min(2.2, rot)), 0, false, Math.abs(x - pot) < 0.2 ? "So close" : x < pot ? "Short" : "Long");
        px = x;
        py = y;
        if (k === 3) setArrow(x, y, rot);
      }
      raf.current = requestAnimationFrame(step);
    };
    void px;
    raf.current = requestAnimationFrame(step);
  };

  // Their throw: the right one, with a hand that shakes less the better they play.
  useEffect(() => {
    if (turn !== 2 || flying || over || paused) return;
    const t = window.setTimeout(() => {
      const aim = Math.random() < 0.12 + skill * 0.3 ? pot + (Math.random() < 0.5 ? EAR : -EAR) : pot;
      const vy = -(1.32 + Math.random() * 0.12);
      const air = (-vy + Math.sqrt(vy * vy + 2 * G * (VASE_TOP - hand.y))) / G;
      const shake = (Math.random() + Math.random() + Math.random() - 1.5) * (0.24 - skill * 0.17);
      fly((aim - hand.x) / air + shake / air, vy, 2);
    }, 900 + Math.random() * 500);
    return () => window.clearTimeout(t);
  }, [turn, flying, over, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  const aimOf = (dx: number, dy: number) => {
    // Drawn back and down; the further, the harder.
    const len = Math.min(150, Math.hypot(dx, dy));
    const a = Math.atan2(dy, dx);
    const v = (len / 150) * 2.1;
    return { vx: -Math.cos(a) * v, vy: -Math.sin(a) * v, len };
  };
  const show = (vx: number, vy: number, on: boolean) => {
    dots.current.forEach((d, i) => {
      if (!d) return;
      const t = (i + 1) * 0.055;
      d.style.opacity = on ? String(0.95 - i * 0.09) : "0";
      if (on) d.style.transform = `translate3d(${(hand.x + vx * t) * h}px, ${(hand.y + vy * t + (G * t * t) / 2) * h}px, 0)`;
    });
  };
  const mine = turn === 1 && !flying && !over;
  return (
    <div className="flex h-full w-full flex-col">
      <TurnLine you={turn === 1} over={over} name={name} companionId={companionId} left={score[0]} right={score[1]} />
      <div
        ref={field}
        className="tb-court relative min-h-0 w-full flex-1 touch-none select-none overflow-hidden"
        onPointerDown={(e) => {
          if (!mine) return;
          capturePointer(e);
          drag.current = { x: e.clientX, y: e.clientY };
          haptic.tick();
        }}
        onPointerMove={(e) => {
          if (!drag.current || !mine) return;
          const { vx, vy, len } = aimOf(e.clientX - drag.current.x, e.clientY - drag.current.y);
          show(vx, vy, len > 18);
          setArrow(hand.x - vx * 0.035, hand.y - vy * 0.035, len > 18 ? Math.atan2(vy, vx) : -0.9);
        }}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const { vx, vy, len } = aimOf(e.clientX - drag.current.x, e.clientY - drag.current.y);
          drag.current = null;
          show(0, 0, false);
          if (mine && len > 30) fly(vx, vy, 1);
          else setArrow(hand.x, hand.y, -0.9);
        }}
        onPointerCancel={() => {
          drag.current = null;
          show(0, 0, false);
        }}
      >
        {back && <img src={back} alt="" draggable={false} className="tb-court-back absolute inset-0 h-full w-full object-cover" />}
        <span aria-hidden className="tb-court-light absolute inset-0" />
        <img src={tableArt("floor")} alt="" draggable={false} className="tb-court-floor absolute inset-x-0 bottom-0 h-[21%] w-full" />
        <img src={artFor("treasures", "tt_homeward_lantern", true)} alt="" draggable={false} className="tb-hang absolute left-[5%] top-[-3%] w-[19%]" />
        {/* The vase, with the arrows standing in it behind its front. */}
        <span aria-hidden className="tb-vase-shade absolute left-0" style={{ top: `${0.905 * h}px`, width: `${0.36 * h}px`, height: `${0.05 * h}px`, transform: `translate3d(${(pot - 0.18) * h}px, 0, 0)` }} />
        <div className="tb-vase absolute left-0 top-0" style={{ transform: `translate3d(${pot * h}px, ${VASE_TOP * h}px, 0)` }}>
          <img src={tableArt("vase")} alt="" draggable={false} style={{ position: "absolute", left: -0.1955 * h, top: -0.0374 * h, width: 0.391 * h, maxWidth: "none" }} />
          {stuck.filter((s) => s.inVase).map((s) => (
            <Arrow key={s.id} who={companionId} side={s.side} style={{ transform: `translate(${s.x * h}px, ${(s.y - VASE_TOP) * h + 14}px) rotate(${s.rot}rad)` }} h={h} />
          ))}
          <img key={`v${stuck.filter((s) => s.inVase).length}`} src={tableArt("vase_front")} alt="" draggable={false} style={{ position: "absolute", left: -0.1955 * h, top: -0.0374 * h, width: 0.391 * h, maxWidth: "none" }} />
        </div>
        {stuck.filter((s) => !s.inVase).map((s) => (
          <Arrow key={s.id} who={companionId} side={s.side} className="opacity-70" style={{ transform: `translate(${s.x * h}px, ${s.y * h}px) rotate(${s.rot}rad)` }} h={h} />
        ))}
        {!over && (
          <div ref={arrow} className="absolute left-0 top-0 will-change-transform">
            <Arrow who={companionId} side={turn} h={h} />
          </div>
        )}
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} ref={(el) => void (dots.current[i] = el)} className="tb-aim absolute left-0 top-0" style={{ opacity: 0 }} />
        ))}
        {call && Boolean(call.pts) && <Burst key={`b${call.n}`} big={call.pts === 3} gold x={`${(call.x ?? 0.7) * 100}%`} y={`${VASE_TOP * 100}%`} />}
        {call && (
          <span key={call.n} className={cx("tb-call pointer-events-none absolute left-0 top-[18%] w-full text-center font-heading text-[26px]", call.pts ? "text-[#ffe3a0]" : "text-white")}>
            {call.text}
          </span>
        )}
        <span className="pointer-events-none absolute inset-x-0 top-2.5 text-center text-[12.5px] font-semibold text-white [text-shadow:0_1px_3px_#000,0_0_10px_#000]">{over ? "" : mine ? (thrown[0] === 0 ? "Draw back, then let go" : `${ARROWS - thrown[0]} left`) : ""}</span>
      </div>
    </div>
  );
};

/** An arrow whose point stands at the origin, flying right: yours fletched jade, theirs in their own colour. */
const Arrow: React.FC<{ side: Side; h: number; who: string; style?: React.CSSProperties; className?: string }> = ({ side, h, who, style, className }) => {
  const w = h * 0.27;
  return (
    <span className={cx("absolute left-0 top-0 block", className)} style={style}>
      <img src={tableArt(`arrow_${side === 1 ? "you" : who}`) ?? tableArt("arrow_other")} alt="" draggable={false} style={{ position: "absolute", right: 0, top: -(w * 0.133) / 2, width: w, maxWidth: "none" }} />
    </span>
  );
};
