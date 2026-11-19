// Baked SVG paintings: renders a (static) SVG painting once to an image so the browser
// rasterises it a single time and then just moves a bitmap — the ink-wash filters
// (turbulence, blur) never run per frame or per scroll. Re-bakes only when `cacheKey` changes.

import React, { useMemo } from "react";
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

/** <img> of a baked SVG painting. `render` is only called when `cacheKey` changes. */
export const BakedSvg: React.FC<{
  cacheKey: string;
  render: () => React.ReactElement;
  className?: string;
  style?: React.CSSProperties;
}> = ({ cacheKey, render, className, style }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const src = useMemo(() => bakeSvg(cacheKey, render()), [cacheKey]);
  return <img src={src} alt="" aria-hidden="true" draggable={false} decoding="async" className={className} style={style} />;
};
