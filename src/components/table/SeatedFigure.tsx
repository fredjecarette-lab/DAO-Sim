import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import FIGURES from "../../data/tableFigures.json";
import { cx } from "../ui";
import type { FigureAct } from "./TableFigure";

/** Each picture's width over its height, how far down it the table's edge lies, and where the face is, across and down. */
const INFO = FIGURES as unknown as Record<string, [ratio: number, edge: number, faceX: number, faceY: number]>;
/** Where on the table's gold rim the picture's own edge lies. */
const RIM = -4;
/** Where her face stands across the scene. */
const AT = 0.24;
const WIDE = 0.8;
export const LEAST_PAD = 20;
/** How the table's edge moves when what lies on it changes, and she with it. */
export const TABLE_GLIDE: KeyframeAnimationOptions = { duration: 460, easing: "cubic-bezier(0.33, 0, 0.2, 1)" };

/**
 * A realm maiden painted for this table (`tablefigures/<id>_<day1|day2|night1|night2>`, cut by scripts/table-figures.py): she
 * leans on it, and her hands, a cuff or a lock of hair hang over the rim onto the wood. It lives in the table, over the rim
 * and under what lies on the wood; `room` is the space above it. She moves about the edge, so her arms never leave it.
 */
export const SeatedFigure: React.FC<{
  id: string;
  url: string;
  alt: string;
  act?: { kind: FigureAct; n: number } | null;
  room: React.RefObject<HTMLElement | null>;
  /** The wood kept free under her hands, in px; 0 while a game lies there. */
  pad: number;
  onPad: (px: number) => void;
}> = ({ id, url, alt, act, room, pad, onPad }) => {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const kept = useRef(pad);
  kept.current = pad;
  // The room above the table and the wood kept free under her hands, as one: the two share it between them, whatever she takes.
  const read = useCallback(() => {
    const el = room.current;
    if (!el) return;
    const [w, h] = [el.clientWidth, el.clientHeight + kept.current];
    setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
  }, [room]);
  useLayoutEffect(() => {
    if (!room.current) return;
    const ro = new ResizeObserver(read);
    ro.observe(room.current);
    return () => ro.disconnect();
  }, [room, read]);
  // Whatever changed the room, she has its new size before it is painted.
  useLayoutEffect(read);
  const [ratio, edge, faceX] = INFO[id] ?? [0.8, 0.85, 0.5, 0.15];
  // As tall as the room above the table, but never past WIDE of the scene: her words stand beside her.
  const most = size ? (Math.min(size.w, 520) * WIDE) / ratio : 0;
  const above = edge / 0.98;
  const high = !size ? 0 : pad ? Math.min(most, size.h / (above + 1 - edge), (size.h - LEAST_PAD) / above) : Math.min(most, size.h / above);
  const wide = high * ratio;
  useLayoutEffect(() => {
    if (high && pad) onPad(Math.max(LEAST_PAD, Math.round(high * (1 - edge))));
  }, [high, edge, pad, onPad]);
  // She comes in once her picture is there.
  const [shown, setShown] = useState("");
  // A new size grows out of the old one, about her face and the table's edge.
  const body = useRef<HTMLDivElement>(null);
  const was = useRef(0);
  useLayoutEffect(() => {
    const from = was.current && high ? was.current / high : 1;
    was.current = high;
    if (Math.abs(from - 1) > 0.01 && !matchMedia("(prefers-reduced-motion: reduce)").matches) body.current?.animate([{ transform: `scale(${from})` }, { transform: "none" }], TABLE_GLIDE);
  }, [high]);
  if (!high) return null;
  const left = size!.w * AT - faceX * wide;
  return (
    <div className="tb-seated pointer-events-none absolute inset-x-0" style={{ top: RIM }}>
      <div className={cx("absolute", shown === url ? "tb-in" : "opacity-0")} style={{ left, top: -high * edge, width: wide, height: high }}>
        <div ref={body} className="h-full w-full" style={{ transformOrigin: `${faceX * 100}% ${edge * 100}%` }}>
          <div key={act?.n ?? 0} className={cx("h-full w-full", act && `tb-sit-${act.kind}`)} style={{ transformOrigin: `50% ${edge * 100}%` }}>
            <img src={url} ref={(el) => void (el?.complete && el.naturalWidth && setShown(url))} onLoad={() => setShown(url)} alt={alt} draggable={false} decoding="async" className="tb-sit h-full w-full max-w-none" data-ambient="" style={{ transformOrigin: `50% ${edge * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
