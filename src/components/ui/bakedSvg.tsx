// Baked SVG paintings: renders a (static) SVG painting once to an image so the browser
// rasterises it a single time and then just moves a bitmap — the ink-wash filters
// (turbulence, blur) never run per frame or per scroll. Re-bakes only when `cacheKey` changes.

import React, { useEffect, useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const cache = new Map<string, string>();
const MAX_CACHED = 24;

/** Render an <svg> element to a blob URL (cached by key). */
export function bakeSvg(key: string, node: React.ReactElement): string {
  const hit = cache.get(key);
  if (hit) return hit;
  let markup = renderToStaticMarkup(node);
  if (!/^<svg[^>]*xmlns=/.test(markup)) markup = markup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  // Give the image an intrinsic size from its viewBox so <img> keeps the aspect ratio.
  const vb = /^<svg[^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(markup);
  if (vb && !/^<svg[^>]*\swidth=/.test(markup)) markup = markup.replace("<svg", `<svg width="${vb[1]}" height="${vb[2]}"`);
  const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
  cache.set(key, url);
  if (cache.size > MAX_CACHED) {
    const oldest = cache.keys().next().value as string;
    URL.revokeObjectURL(cache.get(oldest)!);
    cache.delete(oldest);
  }
  return url;
}

/**
 * Bitmap copies of baked paintings (key -> object URL). An <img> of an SVG still runs every filter
 * when it is decoded, and the tab screens remount on each visit, so the maps redrew their ink-wash
 * filters every time the player opened Sect or World (playtest: "load slower and glitchy"). The
 * first time, the SVG is drawn into a canvas once (after first paint) and later mounts use the bitmap.
 */
const rasterCache = new Map<string, string>();
const rasterPending = new Map<string, Promise<string | null>>();
const MAX_RASTER_WIDTH = 1400;

function rasterize(key: string, svgUrl: string): Promise<string | null> {
  const hit = rasterCache.get(key);
  if (hit) return Promise.resolve(hit);
  const pending = rasterPending.get(key);
  if (pending) return pending;
  const job = new Promise<string | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      try {
        const w0 = img.naturalWidth || 1000;
        const h0 = img.naturalHeight || 1000;
        const scale = Math.min(1.25, MAX_RASTER_WIDTH / w0);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(w0 * scale);
        canvas.height = Math.round(h0 * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return resolve(null);
            const url = URL.createObjectURL(blob);
            rasterCache.set(key, url);
            resolve(url);
          },
          "image/webp",
          0.9
        );
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = svgUrl;
  });
  rasterPending.set(key, job);
  job.finally(() => rasterPending.delete(key));
  return job;
}

/** <img> of a baked SVG painting. `render` is only called when `cacheKey` changes. */
export const BakedSvg: React.FC<{
  cacheKey: string;
  render: () => React.ReactElement;
  className?: string;
  style?: React.CSSProperties;
}> = ({ cacheKey, render, className, style }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const svgSrc = useMemo(() => rasterCache.get(cacheKey) ?? bakeSvg(cacheKey, render()), [cacheKey]);
  const [src, setSrc] = useState(svgSrc);
  useEffect(() => {
    setSrc(svgSrc);
    if (rasterCache.has(cacheKey)) return;
    let live = true;
    // After the first paint, so the screen appears at once; later visits get the bitmap.
    const t = window.setTimeout(() => {
      rasterize(cacheKey, svgSrc).then((url) => {
        if (live && url) setSrc(url);
      });
    }, 400);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [cacheKey, svgSrc]);
  return <img src={src} alt="" aria-hidden="true" draggable={false} decoding="async" className={className} style={style} />;
};
