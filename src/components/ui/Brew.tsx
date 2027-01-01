import React, { useEffect, useState } from "react";
import type { LiquidTone } from "../../fx/liquid";
import { playArt } from "../minigames/playArt";
import { QiLiquid } from "./QiLiquid";
import { cx } from "./cx";

/** Where the carved cauldron's mouth and fire lie, as fractions of its picture (scripts/table-art/cauldron.py says them). */
export const CAULDRON = { ratio: 900 / 860, mouth: { x: 0.5, y: 0.2756, w: 0.5474, h: 0.2689 }, fire: { x: 0.33, y: 0.64, w: 0.34, h: 0.16 } } as const;
const M = CAULDRON.mouth;
const MOUTH: React.CSSProperties = { left: `${(M.x - M.w / 2) * 100}%`, top: `${(M.y - M.h / 2) * 100}%`, width: `${M.w * 100}%`, height: `${M.h * 100}%` };

/**
 * The alchemist's cauldron, open: carved bronze over its embers, with the brew poured live into it (fx/liquid.ts) in the
 * colour of what is being made. Fills its box, which should keep `CAULDRON.ratio`. Without a tone it stands empty.
 */
export const Cauldron: React.FC<{ tone?: LiquidTone; mouthRef?: React.Ref<HTMLSpanElement>; className?: string }> = ({ tone, mouthRef, className }) => {
  // The last colour stays while the brew sinks out of sight.
  const [hue, setHue] = useState(tone);
  useEffect(() => void (tone && setHue(tone)), [tone]);
  return (
    <span aria-hidden="true" className={cx("absolute inset-0 block", className)}>
      <img src={playArt("cauldron")} alt="" draggable={false} decoding="async" className="absolute inset-0 h-full w-full select-none object-contain object-bottom" />
      <span ref={mouthRef} className="brew-mouth" style={MOUTH}>
        {hue && <QiLiquid shape="brew" tone={hue} className="brew-top" style={{ opacity: tone ? 1 : 0, transform: tone ? "none" : "translateY(38%)" }} />}
      </span>
    </span>
  );
};

const seen = new Map<string, LiquidTone>();
/** The colour a picture is mostly of, its greys and its ink left out: a pill's brew, a herb's juice. */
export async function colourOf(src: string): Promise<LiquidTone> {
  const im = new Image();
  im.src = src;
  await im.decode();
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(im, 0, 0, 32, 32);
  const d = x.getImageData(0, 0, 32, 32).data;
  // Twelve shares of the wheel, each weighed by how much colour it holds.
  const bins = Array.from({ length: 12 }, () => [0, 0, 0, 0]);
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b, a] = [d[i], d[i + 1], d[i + 2], d[i + 3]];
    const hi = Math.max(r, g, b);
    const k = hi - Math.min(r, g, b);
    if (a < 128 || k < 26) continue;
    const h = hi === r ? ((g - b) / k + 6) % 6 : hi === g ? (b - r) / k + 2 : (r - g) / k + 4;
    const w = (k / 255) ** 1.5 * (hi / 255);
    const n = bins[Math.floor(h * 2) % 12];
    [r, g, b, 1].forEach((v, j) => (n[j] += v * w));
  }
  const [r, g, b, w] = bins.reduce((a, n) => (n[3] > a[3] ? n : a));
  return w < 0.5 ? "jade" : `#${[r, g, b].map((v) => Math.round(v / w).toString(16).padStart(2, "0")).join("")}`;
}
/** The colour of a brew that is made of, or into, what this picture shows; jade until it is known. */
export function useBrewTone(src: string | undefined): LiquidTone {
  const [tone, setTone] = useState<LiquidTone>((src && seen.get(src)) || "jade");
  useEffect(() => {
    if (!src) return setTone("jade");
    const known = seen.get(src);
    if (known) return setTone(known);
    let on = true;
    colourOf(src).then((t) => (seen.set(src, t), on && setTone(t)), () => undefined);
    return () => void (on = false);
  }, [src]);
  return tone;
}
