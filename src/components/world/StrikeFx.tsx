import React from "react";
import type { CombatStyle } from "../../types/martial";
import { playArt } from "../minigames/playArt";

/** One brushed mask from src/art/play (scripts/table-art/play.py, `strokes`), filled with a colour. */
const Tint: React.FC<{ id: string; color: string; style?: React.CSSProperties }> = ({ id, color, style }) => {
  const url = `url(${playArt(id)})`;
  return (
    <span
      style={{ position: "absolute", inset: 0, background: color, maskImage: url, WebkitMaskImage: url, maskSize: "100% 100%", WebkitMaskSize: "100% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", ...style }}
    />
  );
};
const Art: React.FC<{ id: string; style?: React.CSSProperties }> = ({ id, style }) => (
  <img src={playArt(id)} alt="" draggable={false} decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", ...style }} />
);

/**
 * The strike itself, per fighting style (the parent animates it, transform and opacity only):
 *  blade        a brushed crescent of ink with light on its bristles and a bright cutting edge
 *  flyingsword  a jade-hilted sword with a tail of sword-light, tip to the right
 *  spellcraft   a seal of glowing Qi: two rings, the eight trigrams, rays thrown outward
 * `color` tints it (crit gold, palm amber…). Animation classes live in index.css (fx-strike-*);
 * the hunting scene (HuntStage) animates these with the Web Animations API instead.
 */
export const StrikeFx: React.FC<{ style?: CombatStyle; color: string; className?: string; size?: number }> = ({
  style = "blade",
  color,
  className,
  size = 56,
}) => {
  if (style === "flyingsword") {
    const w = size * 1.9;
    const sw = w * 0.66;
    return (
      <span className={className} aria-hidden="true" style={{ position: "relative", display: "block", width: w, height: size * 0.65 }}>
        <Tint id="sword_tail" color={color} style={{ inset: "4% 34% 4% 0" }} />
        <Tint id="sword_tail" color="#fffdf5" style={{ inset: "32% 40% 32% 12%", opacity: 0.8 }} />
        <Art id="sword" style={{ inset: "auto", left: w - sw, top: size * 0.325 - sw * 0.089, width: sw, height: "auto" }} />
      </span>
    );
  }
  if (style === "spellcraft") {
    return (
      <span className={className} aria-hidden="true" style={{ position: "relative", display: "block", width: size, height: size }}>
        <span
          style={{ position: "absolute", inset: "6%", borderRadius: "50%", background: `radial-gradient(closest-side, #fffdf5 0%, #fffdf5 9%, color-mix(in srgb, ${color} 75%, transparent) 30%, color-mix(in srgb, ${color} 32%, transparent) 62%, transparent)` }}
        />
        <Tint id="spell" color={`radial-gradient(closest-side, #fffdf5 0 46%, color-mix(in srgb, ${color} 55%, #fffdf5) 66%, ${color})`} />
      </span>
    );
  }
  return (
    <span className={className} aria-hidden="true" style={{ position: "relative", display: "block", width: size, height: size }}>
      <Art id="slash_ink" style={{ transform: "translate(-3%, 2%) scale(1.03)" }} />
      <Tint id="slash" color={color} style={{ opacity: 0.92 }} />
      <Art id="slash_edge" />
    </span>
  );
};

/** The animation class that suits each style's shape (see index.css). */
export const strikeAnimClass = (style?: CombatStyle) =>
  style === "flyingsword" ? "fx-strike-streak" : style === "spellcraft" ? "fx-strike-burst" : "anim-slash-arc";
