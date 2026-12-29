import React, { useRef, useState } from "react";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "gold" | "jade" | "ghost" | "quiet";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * primary – vermilion lacquer (the main action on a screen)
   * gold    – gilded (rewards, upgrades)
   * jade    – jade (claim / equip / confirm)
   * ghost   – ink outline on paper
   * quiet   – text-only link style
   */
  variant?: ButtonVariant;
  /** All sizes are at least 44px tall (tap target). */
  size?: ButtonSize;
  /** Stretch to the container width. */
  block?: boolean;
  /** Optional leading icon. */
  icon?: React.ReactNode;
  /**
   * Special effects (compositor-only: transform/opacity, cheap on phones):
   * - "shimmer": a light sweep every few seconds (rewards, quest steps, pacts…)
   * - "ascend":  fast gold sheen + breathing aura + rising sparks (breakthroughs, weddings, rebirth)
   * Effects pause while the button is disabled and respect reduced motion.
   */
  fx?: "shimmer" | "ascend";
}

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(#b23b30,#8f2a22)] text-[#fffaf2] shadow-[0_2px_0_#6c1e18,inset_0_0_0_1px_rgba(255,255,255,0.15)] hover:brightness-105",
  gold: "bg-[linear-gradient(#ab7e30,#87601d)] text-[#fffcf6] shadow-[0_2px_0_#664812,inset_0_0_0_1px_rgba(255,255,255,0.18)] hover:brightness-105",
  jade: "bg-[linear-gradient(#3a8d6f,#2a6f56)] text-white shadow-[0_2px_0_#1f5341,inset_0_0_0_1px_rgba(255,255,255,0.15)] hover:brightness-105",
  // Parchment tablet with gold corner fittings (.btn-ghost in index.css), in both themes. Labels on
  // all lacquer and parchment buttons use the calligraphic --font-button.
  ghost: "btn-ghost text-[color:var(--ink-button)] hover:brightness-[1.02]",
  // .btn-quiet: Sleek draws these links in gold, like .cta-link (sleek.css).
  quiet: "btn-quiet bg-transparent text-vermilion hover:underline underline-offset-2",
};

const SIZE: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-3 text-[13px] rounded-md",
  md: "min-h-[48px] px-4 text-[14px] rounded-lg",
  lg: "min-h-[52px] px-5 text-[15px] rounded-lg",
};

/** Lacquer/ink button with an ink ripple on press. Disabled buttons fade and ignore taps. */
export const Button: React.FC<ButtonProps> = ({
  variant = "ghost",
  size = "md",
  block = false,
  icon,
  fx,
  className,
  children,
  type = "button",
  onPointerDown,
  ...rest
}) => {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; s: number }[]>([]);
  const nextId = useRef(0);
  const lacquer = variant === "primary" || variant === "gold" || variant === "jade";
  const live = fx && !rest.disabled;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (rest.disabled || variant === "quiet") return;
    const r = e.currentTarget.getBoundingClientRect();
    const s = Math.max(r.width, r.height) * 2.2;
    const id = nextId.current++;
    setRipples((list) => [...list.slice(-2), { id, x: e.clientX - r.left, y: e.clientY - r.top, s }]);
    window.setTimeout(() => setRipples((list) => list.filter((x) => x.id !== id)), 650);
  };

  return (
    <button
      type={type}
      className={cx(
        "pressable relative isolate inline-flex items-center justify-center gap-2 font-semibold tracking-[0.01em] leading-tight disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT[variant],
        lacquer && "btn-lacquer",
        SIZE[size],
        variant === "quiet" && "px-1",
        block && "w-full",
        live && (fx === "ascend" ? "fx-ascend" : "fx-shimmer"),
        className
      )}
      onPointerDown={handlePointerDown}
      // How it feels (utils/haptics.ts): gold a brrr (a longer swell with sparks), vermilion a firm press, jade a
      // two-step confirm; a caller's own data-haptic wins.
      data-haptic={variant === "gold" ? (fx === "ascend" ? "surge" : "rumble") : variant === "primary" ? "press" : variant === "jade" ? "confirm" : undefined}
      {...rest}
    >
      {/* Effects layer: clipped to the button so sheens and ripples stay inside it. */}
      <span aria-hidden="true" className="fx-clip pointer-events-none absolute inset-0 -z-[1] overflow-hidden rounded-[inherit]">
        {live && <span className="fx-sheen" />}
        {ripples.map((rp) => (
          <span
            key={rp.id}
            className={cx("fx-ripple", lacquer ? "fx-ripple-light" : "fx-ripple-ink")}
            style={{ left: rp.x - rp.s / 2, top: rp.y - rp.s / 2, width: rp.s, height: rp.s }}
          />
        ))}
      </span>
      {live && fx === "ascend" && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="fx-spark" style={{ left: "18%", animationDelay: "0s" }} />
          <span className="fx-spark" style={{ left: "52%", animationDelay: "0.9s" }} />
          <span className="fx-spark" style={{ left: "81%", animationDelay: "1.7s" }} />
        </span>
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
