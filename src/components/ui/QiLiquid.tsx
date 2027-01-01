import React, { useEffect, useRef } from "react";
import { pourLiquid, type Liquid, type LiquidShape, type LiquidTone } from "../../fx/liquid";

/**
 * Qi as a liquid, as full as `level` (0..1): see fx/liquid.ts, where the shapes are told apart. Give it a size; the groove
 * or glass behind it is the caller's. `live` follows a level that changes every frame (a breath) as it is.
 */
export const QiLiquid: React.FC<{ level?: number; tone?: LiquidTone; shape?: LiquidShape; live?: boolean; className?: string; style?: React.CSSProperties }> = ({ level = 1, tone = "jade", shape = "bar", live, className, style }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<Liquid | null>(null);
  const v = Math.max(0, Math.min(1, Number.isFinite(level) ? level : 0));
  const was = useRef(v);
  const hue = useRef(tone);
  useEffect(() => {
    const el = canvas.current!;
    const l = (liquid.current = pourLiquid(el, hue.current, was.current, shape));
    const home = el.parentElement;
    const surge = () => l.surge();
    home?.addEventListener("qi-surge", surge);
    return () => {
      home?.removeEventListener("qi-surge", surge);
      l.stop();
    };
  }, [shape]);
  useEffect(() => {
    if (tone !== hue.current) liquid.current?.tint(tone, 420);
    hue.current = tone;
  }, [tone]);
  // Qi comes once a second: it rises evenly across the second, a little longer, so it never stops between two. Spent, it drops quickly.
  useEffect(() => {
    if (v !== was.current) liquid.current?.level(v, live ? 0 : v < was.current ? 600 : 1100);
    was.current = v;
  }, [v, live]);
  return <canvas ref={canvas} aria-hidden="true" className={className} style={style} />;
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
