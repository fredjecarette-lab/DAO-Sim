import React from "react";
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
}

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(#b23b30,#8f2a22)] text-[#fff3e4] shadow-[0_2px_0_#6c1e18,inset_0_0_0_1px_rgba(255,255,255,0.15)] hover:brightness-105",
  gold: "bg-[linear-gradient(#c79a43,#a27526)] text-[#fff8ea] shadow-[0_2px_0_#7a5718,inset_0_0_0_1px_rgba(255,255,255,0.18)] hover:brightness-105",
  jade: "bg-[linear-gradient(#3a8d6f,#2a6f56)] text-white shadow-[0_2px_0_#1f5341,inset_0_0_0_1px_rgba(255,255,255,0.15)] hover:brightness-105",
  ghost: "border-[1.5px] border-ink/35 bg-transparent text-ink hover:bg-paper-4/70",
  quiet: "bg-transparent text-vermilion hover:underline underline-offset-2",
};

const SIZE: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-3 text-[13px] rounded-md",
  md: "min-h-[48px] px-4 text-[14px] rounded-lg",
  lg: "min-h-[52px] px-5 text-[15px] rounded-lg",
};

/** Lacquer/ink button. Disabled buttons fade and ignore taps. */
export const Button: React.FC<ButtonProps> = ({
  variant = "ghost",
  size = "md",
  block = false,
  icon,
  className,
  children,
  type = "button",
  ...rest
}) => (
  <button
    type={type}
    className={cx(
      "inline-flex items-center justify-center gap-2 font-bold leading-tight transition-[filter,background-color] disabled:cursor-not-allowed disabled:opacity-45",
      VARIANT[variant],
      SIZE[size],
      variant === "quiet" && "px-1",
      block && "w-full",
      className
    )}
    {...rest}
  >
    {icon && <span className="inline-flex shrink-0">{icon}</span>}
    {children}
  </button>
);
