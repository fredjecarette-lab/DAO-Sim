import React, { useEffect, useRef } from "react";
import { isOilArt } from "../../data/artRegistry";

// One watcher for every foil: a foil shimmers only while its tile is on screen (a binder holds dozens).
let watcher: IntersectionObserver | undefined;
const watch = (el: Element): (() => void) => {
  if (typeof IntersectionObserver === "undefined") {
    el.setAttribute("data-on", "");
    return () => undefined;
  }
  watcher ??= new IntersectionObserver((seen) => {
    for (const e of seen) e.target.toggleAttribute("data-on", e.isIntersecting);
  });
  watcher.observe(el);
  return () => watcher?.unobserve(el);
};

const Foil: React.FC<{ url: string }> = ({ url }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  // Tiles side by side shimmer out of step.
  let h = 0;
  for (let i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) % 97;
  return <span ref={ref} aria-hidden className="holo-foil" style={{ "--holo-d": `${-(h % 9)}s` } as React.CSSProperties} />;
};

/**
 * A holo card's foil over an oil painting's tile in the Archive (the rare, glossy paintings: `isOilArt`); nothing for
 * any other picture. Goes inside the picture's `relative overflow-hidden` box, after the picture. Styles: `.holo-foil`.
 */
export const HoloFoil: React.FC<{ url: string }> = ({ url }) => (isOilArt(url) ? <Foil url={url} /> : null);
