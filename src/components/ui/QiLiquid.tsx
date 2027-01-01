import React, { useEffect, useRef } from "react";
import { pourLiquid, type Liquid, type LiquidTone } from "../../fx/liquid";

/** Qi as a liquid, as full as `level` (0..1): see fx/liquid.ts. `orb` is a ball of it, filling from the bottom. Give it a size; the groove behind it is the caller's. */
export const QiLiquid: React.FC<{ level: number; tone?: LiquidTone; orb?: boolean; className?: string }> = ({ level, tone = "jade", orb = false, className }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<Liquid | null>(null);
  const v = Math.max(0, Math.min(1, Number.isFinite(level) ? level : 0));
  const was = useRef(v);
  useEffect(() => {
    const el = canvas.current!;
    const l = (liquid.current = pourLiquid(el, tone, was.current, orb));
    const home = el.parentElement;
    const surge = () => l.surge();
    home?.addEventListener("qi-surge", surge);
    return () => {
      home?.removeEventListener("qi-surge", surge);
      l.stop();
    };
  }, [tone, orb]);
  // Qi comes once a second: it rises evenly across the second, a little longer, so it never stops between two. Spent, it drops quickly.
  useEffect(() => {
    if (v !== was.current) liquid.current?.level(v, v < was.current ? 600 : 1100);
    was.current = v;
  }, [v]);
  return <canvas ref={canvas} aria-hidden="true" className={className} />;
};

/** A bar of it in the groove the other bars have (ProgressBar): for Qi itself, never for XP or time. */
export const QiBar: React.FC<{ level: number; tone?: LiquidTone; label: string; className?: string }> = ({ level, tone, label, className = "" }) => (
  <div
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(Math.max(0, Math.min(1, level || 0)) * 100)}
    className={`bar-groove relative h-3 w-full overflow-hidden rounded-full ${className}`}
  >
    <QiLiquid level={level} tone={tone} className="absolute inset-0 h-full w-full" />
  </div>
);
