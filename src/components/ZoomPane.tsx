import React, { useEffect, useRef } from "react";

const MAX = 5;
const DOUBLE_TAP_MS = 300;

/**
 * Pinch to zoom a picture (and drag it while zoomed; double-tap to zoom in or back out, the mouse wheel on a computer).
 * Fills its parent; the content sits in a layer that is only ever transformed (no layout per frame). While zoomed, or
 * right after a pinch, taps and swipes stay here, so the viewer around it doesn't close or flip. `resetKey` changing
 * (another picture) zooms back out.
 */
export const ZoomPane: React.FC<{
  children: React.ReactNode;
  resetKey?: string | number;
  doubleTap?: boolean;
  className?: string;
  onZoomChange?: (zoomed: boolean) => void;
}> = ({ children, resetKey, doubleTap = true, className, onZoomChange }) => {
  const box = useRef<HTMLDivElement | null>(null);
  const layer = useRef<HTMLDivElement | null>(null);
  const view = useRef({ s: 1, x: 0, y: 0 });
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ s: number; x: number; y: number; mid: { x: number; y: number }; dist: number } | null>(null);
  const gestured = useRef(false);
  const lastTap = useRef<{ t: number; x: number; y: number } | null>(null);
  const zoomedRef = useRef(false);
  const onZoom = useRef(onZoomChange);
  onZoom.current = onZoomChange;

  const local = (e: { clientX: number; clientY: number }) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  };

  const apply = (s: number, x: number, y: number, animate = false) => {
    const el = layer.current;
    const b = box.current;
    if (!el || !b) return;
    const w = b.clientWidth;
    const h = b.clientHeight;
    s = Math.min(MAX, Math.max(1, s));
    // Keep the picture over the frame: no empty margin pulled in from the edges.
    x = Math.min(0, Math.max(w - s * w, x));
    y = Math.min(0, Math.max(h - s * h, y));
    if (s === 1) x = y = 0;
    view.current = { s, x, y };
    el.style.transition = animate ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    const zoomed = s > 1.01;
    if (zoomed !== zoomedRef.current) {
      zoomedRef.current = zoomed;
      onZoom.current?.(zoomed);
    }
  };

  useEffect(() => {
    apply(1, 0, 0);
    pts.current.clear();
    start.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // The wheel needs a non-passive listener to keep the page from scrolling.
  useEffect(() => {
    const b = box.current;
    if (!b) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = local(e);
      const { s, x, y } = view.current;
      const next = Math.min(MAX, Math.max(1, s * Math.exp(-e.deltaY * 0.0015)));
      apply(next, p.x - ((p.x - x) / s) * next, p.y - ((p.y - y) / s) * next);
    };
    b.addEventListener("wheel", onWheel, { passive: false });
    return () => b.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const begin = () => {
    const list = [...pts.current.values()];
    const { s, x, y } = view.current;
    if (list.length >= 2) {
      const [a, b] = list;
      start.current = { s, x, y, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, dist: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
    } else if (list.length === 1) {
      start.current = { s, x, y, mid: list[0], dist: 0 };
    } else start.current = null;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const p = local(e);
    if (pts.current.size === 0) gestured.current = false;
    pts.current.set(e.pointerId, { x: p.x, y: p.y });
    if (pts.current.size >= 2) gestured.current = true;
    if (pts.current.size >= 2 || zoomedRef.current) {
      e.stopPropagation();
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    begin();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    const p = local(e);
    pts.current.set(e.pointerId, { x: p.x, y: p.y });
    const st = start.current;
    if (!st) return;
    const list = [...pts.current.values()];
    if (list.length >= 2 && st.dist > 0) {
      const [a, b] = list;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const s = Math.min(MAX, Math.max(1, (st.s * Math.hypot(a.x - b.x, a.y - b.y)) / st.dist));
      // The point of the picture under the fingers when the pinch began stays under them.
      apply(s, mid.x - ((st.mid.x - st.x) / st.s) * s, mid.y - ((st.mid.y - st.y) / st.s) * s);
      e.stopPropagation();
    } else if (list.length === 1 && zoomedRef.current) {
      const dx = list[0].x - st.mid.x;
      const dy = list[0].y - st.mid.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) gestured.current = true;
      apply(st.s, st.x + dx, st.y + dy);
      e.stopPropagation();
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    const wasMulti = pts.current.size >= 2;
    pts.current.delete(e.pointerId);
    if (wasMulti || zoomedRef.current || gestured.current) e.stopPropagation();
    begin();
    if (wasMulti || pts.current.size > 0) return;
    if (doubleTap && !gestured.current) {
      const p = local(e);
      const now = Date.now();
      const prev = lastTap.current;
      if (prev && now - prev.t < DOUBLE_TAP_MS && Math.hypot(p.x - prev.x, p.y - prev.y) < 30) {
        lastTap.current = null;
        gestured.current = true;
        const { s, x, y } = view.current;
        if (s > 1.01) apply(1, 0, 0, true);
        else apply(2.5, p.x - ((p.x - x) / s) * 2.5, p.y - ((p.y - y) / s) * 2.5, true);
        e.stopPropagation();
        return;
      }
      lastTap.current = { t: now, x: p.x, y: p.y };
    }
  };

  return (
    <div
      ref={box}
      className={`absolute inset-0 overflow-hidden ${className ?? ""}`}
      style={{ touchAction: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClickCapture={(e) => {
        // A pinch, a drag or a double-tap ends in a click: keep it from closing the viewer; so does any tap while zoomed.
        if (gestured.current || zoomedRef.current) {
          e.stopPropagation();
          gestured.current = false;
        }
      }}
    >
      <div ref={layer} className="absolute inset-0 origin-top-left" style={{ transform: "translate3d(0,0,0) scale(1)" }}>
        {children}
      </div>
    </div>
  );
};
