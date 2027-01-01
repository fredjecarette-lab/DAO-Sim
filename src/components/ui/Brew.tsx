import React, { useEffect, useState } from "react";
import type { LiquidTone } from "../../fx/liquid";
import { playArt } from "../minigames/playArt";
import { QiLiquid } from "./QiLiquid";
import { cx } from "./cx";

type Box = { x: number; y: number; w: number; h: number };
type Station = { art: string; ratio: number; mouth: Box; pool?: React.CSSProperties; fire?: Box; arch?: boolean };
/** Where each carved station's mouth (by its middle) and fire lie, as fractions of its picture (scripts/table-art says them);
 *  `pool`: where in the mouth what it holds stands, if not just under the rim. */
export const STATIONS = {
  cauldron: { art: "cauldron", ratio: 900 / 860, mouth: { x: 0.5, y: 0.2756, w: 0.5474, h: 0.2689 }, fire: { x: 0.28, y: 0.615, w: 0.44, h: 0.19 } },
  kitchen: { art: "kitchen", ratio: 900 / 820, mouth: { x: 0.5, y: 0.2738, w: 0.757, h: 0.3903 }, pool: { left: "9%", top: "21%", width: "82%", height: "83%" }, fire: { x: 0.385, y: 0.645, w: 0.23, h: 0.16 }, arch: true },
  forge: { art: "forge", ratio: 1050 / 812, mouth: { x: 0.2914, y: 0.195, w: 0.3198, h: 0.1813 }, fire: { x: 0.198, y: 0.53, w: 0.187, h: 0.17 }, arch: true },
  scribe: { art: "scribe", ratio: 1000 / 820, mouth: { x: 0.2613, y: 0.3717, w: 0.1277, h: 0.0959 } },
} satisfies Record<string, Station>;
export type CarvedStationId = keyof typeof STATIONS;
export const CAULDRON = STATIONS.cauldron;
const box = (b: Box): React.CSSProperties => ({ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` });

/**
 * A crafting station, carved (bronze, lacquer, fine gold), with what it holds poured live into it (fx/liquid.ts): the brew,
 * the broth, molten metal, the ink; and its fire, while `lit`. Fills its box, which should keep the station's `ratio`.
 * Without a tone it stands empty. Both take a `qi-surge` (the brew on `mouthRef`, the fire on `fireRef`).
 */
export const CarvedStation: React.FC<{ of: CarvedStationId; tone?: LiquidTone; lit?: boolean; mouthRef?: React.Ref<HTMLSpanElement>; fireRef?: React.Ref<HTMLSpanElement>; className?: string }> = ({ of, tone, lit, mouthRef, fireRef, className }) => {
  const at: Station = STATIONS[of];
  const { mouth: m, fire, pool } = at;
  // The last colour stays while the brew sinks out of sight.
  const [hue, setHue] = useState(tone);
  useEffect(() => void (tone && setHue(tone)), [tone]);
  return (
    <span aria-hidden="true" className={cx("absolute inset-0 block", className)}>
      <img src={playArt(at.art)} alt="" draggable={false} decoding="async" className="absolute inset-0 h-full w-full select-none object-contain object-bottom" />
      <span ref={mouthRef} className="brew-mouth" style={box({ ...m, x: m.x - m.w / 2, y: m.y - m.h / 2 })}>
        {hue && <QiLiquid shape="brew" tone={hue} className="brew-top" style={{ ...pool, opacity: tone ? 1 : 0, transform: tone ? "none" : "translateY(38%)" }} />}
      </span>
      {fire && lit && (
        <span ref={fireRef} className={cx("hearth-fire", at.arch && "hearth-arch")} style={box(fire)}>
          <QiLiquid shape="fire" tone="ember" className="absolute inset-0 h-full w-full" />
        </span>
      )}
    </span>
  );
};
/** The alchemist's cauldron, open, over its fire. */
export const Cauldron: React.FC<{ tone?: LiquidTone; mouthRef?: React.Ref<HTMLSpanElement>; className?: string }> = (p) => <CarvedStation of="cauldron" lit {...p} />;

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
