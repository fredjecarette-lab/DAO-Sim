import React, { useLayoutEffect, useRef, useState } from "react";
import CUTOUTS from "../../data/cutouts.json";
import { cx } from "../ui";

/**
 * A companion sitting across the table: a portrait the game already has, cut out by a small mask (src/art/cutouts, a
 * few KB each: scripts/cutouts.py) and framed by the face, so every picture sits alike. The table hides what lies
 * below. A picture without a mask is shown in a soft oval instead.
 */
const MASKS = import.meta.glob("../../art/cutouts/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const MASK_BY_KEY = new Map(Object.entries(MASKS).map(([p, url]) => [p.split("/").pop()!.replace(/\.webp$/, ""), url]));
/** Where the face is, as fractions of the picture (centre x, centre y, height), and the picture's height over its width. */
const FACES = CUTOUTS as unknown as Record<string, [cx: number, cy: number, h: number, ratio: number]>;

/** On a card: the whole head with its crown, and the shoulders, never cut at the hair (owner, 31 Dec 2026: “not half cut off”). */
export const CARD_FACE = 0.34;
export const CARD_EYE = 0.45;

const keyOf = (url: string) => url.split("/").pop()!.replace(/\.\w+$/, "");

export type FigureAct = "nod" | "laugh" | "sulk" | "lean" | "proud";

export const TableFigure: React.FC<{
  url: string;
  /** The picture's cut-out, when its URL does not tell (an outfit: `<id>_<slot>`). */
  cut?: string;
  alt: string;
  act?: { kind: FigureAct; n: number } | null;
  /** Where the face stands across the box (0..1). */
  at?: number;
  /** The face as a share of the box's height: a third, or larger where only their head and shoulders show. */
  share?: number;
  /** How far down the box the face stands (someone behind two others stands higher). */
  eyeAt?: number;
  className?: string;
}> = ({ url, cut, alt, act, at = 0.5, share = 0.32, eyeAt = 0.34, className }) => {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const key = cut ?? keyOf(url);
  const mask = MASK_BY_KEY.get(key);
  // Yun Xi’s cards have their own painted alpha layers. Her new full illustrations
  // and seated figures no longer share a silhouette.
  const painted = /^(?:char_)?yunxi_/.test(key) ? mask : undefined;
  const face = FACES[key];
  let style: React.CSSProperties | undefined;
  if (size && mask && face) {
    const [fx, fy, fh, ratio] = face;
    // The face about a third of the box, never blown up past what the picture holds, and the picture always reaching the table.
    const want = Math.min(118, size.h * share, fh * 1200 * 0.62);
    let eye = Math.max(size.h * eyeAt, want * (share > 0.4 ? 1.05 : 1.35));
    const reach = (e: number) => Math.max(want, (fh * (size.h - e)) / (1 - fy));
    // On a card, a close portrait comes down until its crown is in the picture.
    if (share === CARD_FACE) eye = Math.max(eye, Math.min(size.h * 0.6, reach(eye) * 1.42));
    const f = reach(eye);
    const h = f / fh;
    const w = h / ratio;
    const m = painted ? undefined : `url("${mask}")`;
    style = { width: w, height: h, left: size.w * at - fx * w, top: eye - fy * h, maskImage: m, WebkitMaskImage: m, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };
  }
  // Cut at the table and the sides, never above: a tall crown runs up behind the title.
  return (
    <div ref={box} className={className} style={{ clipPath: "inset(-90px 0 0 0)" }}>
      <div key={act?.n ?? 0} className={cx("absolute inset-0", act && `tb-act-${act.kind}`)}>
        <div className="tb-breath absolute inset-0" data-ambient="">
          {size &&
            (style ? (
              <img key={url} src={painted ?? url} alt={alt} draggable={false} decoding="async" className="tb-cut absolute max-w-none" style={style} />
            ) : (
              <img key={url} src={url} alt={alt} draggable={false} decoding="async" className="tb-plate absolute bottom-0 h-full max-w-none -translate-x-1/2 object-cover object-top" style={{ left: `${at * 100}%`, aspectRatio: "3 / 4" }} />
            ))}
        </div>
      </div>
    </div>
  );
};
