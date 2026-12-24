// Choose how many: a pull-down sheet with the number large, a ruler wheel you drag or fling under a fixed needle,
// − / + for the last few, and quick picks (owner, Dec 2026: “I can only craft 1, 5, 10 or all, same with selling or
// offering… would be nice if I can define amounts, maybe with a nice pop-up wheel”). Used by the crafting batch
// picker, the merchants' Sell surplus and the shrine's offerings.
//
// The ruler moves by transform only: each tick is placed with translateX from the centre, and only the ticks near
// the needle are drawn. Its width is read once when it opens, never per frame.

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Sheet } from "./Sheet";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { cx } from "./cx";
import { formatNum } from "../../utils/formatNum";
import { haptic } from "../../utils/haptics";
import "./amountPicker.css";

/** Pixels between two ticks. */
const GAP = 12;
/** The wheel grows coarser as the numbers grow: one a tick to 100, then fives to 500, 25s to 2,500 and so on, so the
 *  small amounts you pick most are exact and a pile of 50,000 is still a few hundred ticks away. */
const LADDER: [number, number][] = [
  [100, 1],
  [500, 5],
  [2500, 25],
  [10000, 100],
  [50000, 500],
  [250000, 2500],
  [Infinity, 10000],
];
const stepAt = (v: number) => LADDER.find(([lim]) => v < lim)![1];

function tickValues(min: number, max: number): number[] {
  const out = [min];
  let v = min;
  while (v < max) {
    const st = stepAt(v);
    v = Math.min(max, Math.floor(v / st) * st + st);
    out.push(v);
  }
  return out;
}

export interface AmountPickerProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  leading?: React.ReactNode;
  subtitle?: React.ReactNode;
  min?: number;
  max: number;
  /** Where the wheel starts when it opens. */
  initial: number;
  /** A line under the wheel for the amount chosen ("= 1,240 stones"). */
  summary?: (n: number) => React.ReactNode;
  /** The button's words ("Sell ×12"). */
  confirmLabel: (n: number) => React.ReactNode;
  onConfirm: (n: number) => void;
  /** Quick picks in place of the usual 1 · 10 · ¼ · ½ · All (an overseer's cap: 100 · 500 · 1K…). */
  quick?: number[];
  /** A second button beside the confirm ("No cap"); closes the sheet. */
  secondary?: { label: React.ReactNode; onClick: () => void };
}

export const AmountPicker: React.FC<AmountPickerProps> = ({
  open,
  onClose,
  title,
  leading,
  subtitle,
  min = 1,
  max,
  initial,
  summary,
  confirmLabel,
  onConfirm,
  quick: quickPicks,
  secondary,
}) => {
  const top = Math.max(min, max);
  const clamp = (n: number) => Math.max(min, Math.min(top, Math.round(n)));
  const [value, setValue] = useState(() => clamp(initial));
  const [text, setText] = useState(String(clamp(initial)));
  // Restart from `initial` each time it opens.
  useEffect(() => {
    if (open) {
      const v = clamp(initial);
      setValue(v);
      setText(String(v));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const set = (n: number) => {
    const v = clamp(n);
    setValue(v);
    setText(String(v));
  };

  const quick = Array.from(
    new Set((quickPicks ?? [min, 10, Math.floor(top / 4), Math.floor(top / 2), top]).filter((n) => n >= min && n <= top))
  ).sort((a, b) => a - b);
  const quickLabel = (n: number) => (quickPicks ? formatNum(n) : n === top && top > min ? "All" : n === Math.floor(top / 2) && n > 10 ? "½" : n === Math.floor(top / 4) && n > 10 ? "¼" : `${formatNum(n)}`);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      leading={leading}
      subtitle={subtitle}
      footer={
        <div className={cx(secondary && "grid grid-cols-2 gap-2")}>
          {secondary && (
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => {
                secondary.onClick();
                onClose();
              }}
            >
              {secondary.label}
            </Button>
          )}
          <Button
            variant="gold"
            className="w-full"
            onClick={() => {
              onConfirm(value);
              onClose();
            }}
          >
            {confirmLabel(value)}
          </Button>
        </div>
      }
    >
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="One less"
          data-haptic="detent"
          disabled={value <= min}
          onClick={() => set(value - 1)}
          className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink-2/20 bg-paper-4 text-ink-2 disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 text-center">
          <input
            aria-label="Amount"
            inputMode="numeric"
            pattern="[0-9]*"
            value={text}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
              setText(digits);
              if (digits) setValue(clamp(Number(digits)));
            }}
            onBlur={() => setText(String(value))}
            onKeyDown={(e) => e.key === "Enter" && (e.currentTarget as HTMLInputElement).blur()}
            className="amount-input w-[7ch] bg-transparent text-center font-display text-[40px] font-bold leading-none tabular-nums text-ink outline-none"
          />
          <div className="mt-0.5 text-[11px] tabular-nums text-ink-3">of {formatNum(top)}</div>
        </div>
        <button
          type="button"
          aria-label="One more"
          data-haptic="detent"
          disabled={value >= top}
          onClick={() => set(value + 1)}
          className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink-2/20 bg-paper-4 text-ink-2 disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <AmountWheel min={min} max={top} value={value} onChange={set} />

      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {quick.map((n) => (
          <Chip key={n} selected={value === n} onClick={() => set(n)}>
            {quickLabel(n)}
          </Chip>
        ))}
      </div>
      {summary && <div className="mt-3 text-center text-[13px] font-semibold tabular-nums text-ink-2">{summary(value)}</div>}
    </Sheet>
  );
};

/** The ruler: drag or fling it; a tap on a tick goes there. */
const AmountWheel: React.FC<{ min: number; max: number; value: number; onChange: (n: number) => void }> = ({ min, max, value, onChange }) => {
  const vals = useMemo(() => tickValues(min, max), [min, max]);
  const last = vals.length - 1;
  const valueAt = (i: number) => vals[Math.max(0, Math.min(last, i))];
  // The wheel's position for a value, between ticks when it falls between them (a typed 37 on a coarse stretch).
  const indexOf = (v: number) => {
    if (v >= max) return last;
    let lo = 0;
    let hi = last;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (vals[mid] <= v) lo = mid;
      else hi = mid - 1;
    }
    return lo < last ? lo + (v - vals[lo]) / (vals[lo + 1] - vals[lo]) : last;
  };

  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);
  useEffect(() => {
    if (box.current) setWidth(box.current.clientWidth || 320);
  }, []);

  // While a finger or a fling moves it: the wheel's position in ticks; otherwise it follows the value.
  const [live, setLive] = useState<number | null>(null);
  const drag = useRef<{ id: number; x0: number; p0: number; moved: boolean; trail: { t: number; x: number }[] } | null>(null);
  const fling = useRef(0);
  const lastTick = useRef(-1);
  const feltAt = useRef(0);
  const valueRef = useRef(value);
  valueRef.current = value;
  useEffect(() => () => cancelAnimationFrame(fling.current), []);

  const pos = live ?? indexOf(value);
  const settle = (p: number) => {
    const i = Math.max(0, Math.min(last, Math.round(p)));
    setLive(null);
    onChange(valueAt(i));
  };
  // Each step felt as it passes the needle: a tick, firmer on a round number, a stop at either end (a plain tick at
  // most every 28 ms while flung; round numbers and the ends always).
  const tickFeel = (p: number) => {
    const i = Math.round(p);
    if (i === lastTick.current || i < 0 || i > last) return;
    lastTick.current = i;
    const v = vals[i];
    const st = stepAt(v === 0 ? 0 : v - 1);
    const kind = i === 0 || i === last ? "end" : v % (st * 10) === 0 ? "label" : v % (st * 5) === 0 ? "major" : "minor";
    const now = performance.now();
    if (kind === "minor" && now - feltAt.current < 28) return;
    feltAt.current = now;
    haptic.detent(kind);
  };
  const rubber = (p: number) => (p < 0 ? p * 0.3 : p > last ? last + (p - last) * 0.3 : p);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(fling.current);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* capture is a nicety */
    }
    drag.current = { id: e.pointerId, x0: e.clientX, p0: live ?? indexOf(valueRef.current), moved: false, trail: [{ t: e.timeStamp, x: e.clientX }] };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.moved && Math.abs(dx) < 4) return;
    d.moved = true;
    d.trail.push({ t: e.timeStamp, x: e.clientX });
    if (d.trail.length > 6) d.trail.shift();
    const p = rubber(d.p0 - dx / GAP);
    tickFeel(p);
    setLive(p);
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) {
      // A tap: go to the tick under the finger.
      const rect = e.currentTarget.getBoundingClientRect();
      settle(d.p0 + (e.clientX - (rect.left + rect.width / 2)) / GAP);
      return;
    }
    const a = d.trail[0];
    const b = d.trail[d.trail.length - 1];
    const dt = Math.max(1, b.t - a.t);
    let v = -((b.x - a.x) / dt) / GAP; // ticks per ms
    let p = Math.max(0, Math.min(last, d.p0 - (e.clientX - d.x0) / GAP));
    if (Math.abs(v) < 0.02 || e.timeStamp - b.t > 80) {
      settle(p);
      return;
    }
    let t0 = performance.now();
    const run = (now: number) => {
      const dt2 = Math.min(32, now - t0);
      t0 = now;
      p += v * dt2;
      v *= Math.pow(0.9965, dt2);
      if (p <= 0 || p >= last || Math.abs(v) < 0.004) {
        settle(Math.max(0, Math.min(last, p)));
        return;
      }
      tickFeel(p);
      setLive(p);
      fling.current = requestAnimationFrame(run);
    };
    fling.current = requestAnimationFrame(run);
  };
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const d = Math.sign(e.deltaY || e.deltaX);
    if (d) onChange(valueAt(Math.max(0, Math.min(last, Math.round(indexOf(valueRef.current)) + d))));
  };

  const reach = Math.ceil(width / 2 / GAP) + 2;
  const from = Math.max(0, Math.floor(pos) - reach);
  const to = Math.min(last, Math.ceil(pos) + reach);
  const ticks: number[] = [];
  for (let i = from; i <= to; i++) ticks.push(i);
  const moving = live !== null;

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label="Amount wheel"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") onChange(Math.min(max, value + 1));
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") onChange(Math.max(min, value - 1));
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onWheel={onWheel}
      className={cx("amount-wheel relative mt-4 h-[68px] select-none overflow-hidden rounded-xl", moving && "is-moving")}
    >
      {ticks.map((i) => {
        const v = vals[i];
        const st = stepAt(v === 0 ? 0 : v - 1);
        // Round numbers are named; one too close to the last tick gives way to it.
        const label = i === 0 || i === last || (v % (st * 10) === 0 && last - i >= 4);
        const major = label || v % (st * 5) === 0;
        return (
          <span key={i} className="amount-tick" style={{ transform: `translateX(${(i - pos) * GAP}px)` }} aria-hidden="true">
            <span className={cx("amount-tick-line", major && "is-major")} />
            {label && <span className="amount-tick-label tabular-nums">{formatNum(valueAt(i))}</span>}
          </span>
        );
      })}
      <span className="amount-needle" aria-hidden="true" />
    </div>
  );
};
