// A very fine grain for the scene props (stone, lacquer, wood, iron), so their surfaces read as made things
// rather than smooth vector fills. Put <Grain id=… /> in a drawing's <defs> and filter={`url(#…)`} on the
// group of its still surfaces (not on the glowing or fast-moving bits).
//
// The grain is a fractal noise turned into faint light and dark specks, kept inside the shapes they cover.
// `freq` is per drawing unit: a drawing shown at about 1 CSS px per unit wants ~0.9; scale it with the size.
import React from "react";

export const Grain: React.FC<{ id: string; freq?: number; light?: number; dark?: number; seed?: number }> = ({ id, freq = 0.9, light = 0.3, dark = 0.4, seed = 7 }) => (
  <filter id={id} colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed} stitchTiles="stitch" result="n" />
    <feColorMatrix in="n" type="matrix" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.94  ${light} 0 0 0 ${-light * 0.52}`} result="lt" />
    <feColorMatrix in="n" type="matrix" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${-dark} 0 0 0 ${dark * 0.48}`} result="dk" />
    <feMerge result="sp">
      <feMergeNode in="lt" />
      <feMergeNode in="dk" />
    </feMerge>
    <feComposite in="sp" in2="SourceAlpha" operator="in" result="spin" />
    <feMerge>
      <feMergeNode in="SourceGraphic" />
      <feMergeNode in="spin" />
    </feMerge>
  </filter>
);
