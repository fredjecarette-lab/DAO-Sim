// What stands on the painted maps, carved like the rest of the game's pieces: rings of bronze and jade round the halls,
// lacquer name plates, small polished stones for a mark; and the maps by night, gold ink on indigo silk.
import React from "react";
import { artFor } from "../../data/artRegistry";
import { cx } from "./cx";
import "./mapPieces.css";

const ART = import.meta.glob("../../art/maps/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const mapArt = (id: string): string | undefined => ART[`../../art/maps/${id}.webp`];

/** A painted map (`maps/<id>`), by night in gold on indigo. */
export const mapPainting = (id: string, dark: boolean): string | undefined => (artFor("maps", id) && dark ? mapArt(`night_${id}`) : undefined) ?? artFor("maps", id);

/** A hall's ring by what it has grown to: 0 ruins, 1 bronze, 2 bronze and gold, 3 jade, 4 jade with its crest. Lies round its parent. */
export const MapRing: React.FC<{ rank: 0 | 1 | 2 | 3 | 4 }> = ({ rank }) => (
  <img src={mapArt(`ring${rank}`)} alt="" aria-hidden="true" draggable={false} decoding="async" className="pointer-events-none absolute max-w-none select-none" style={{ inset: "-21%", width: "142%", height: "142%" }} />
);

/** A lacquer name plate: `here` in cinnabar, `far` in plain stone. */
export const MapPlate: React.FC<{ kind?: "here" | "far"; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ kind, className, style, children }) => (
  <span
    className={cx("map-plate", kind === "far" && "map-plate-far", className)}
    style={{ ...style, "--plate": `url("${mapArt(kind === "here" ? "plate_here" : kind === "far" ? "plate_locked" : "plate")}")` } as React.CSSProperties}
  >
    {children}
  </span>
);

const STONE = { jade: "#23805f", gold: "#a87822", cinnabar: "#b02a20", onyx: "#34323c", ash: "#77736b" };
const SIGN = {
  /** it can be raised */
  up: "M3 9.5 8 4.5 13 9.5M3 13.2 8 8.2 13 13.2",
  /** builders at work: a hammer */
  work: "M4 13.5 9 7.6M6.4 4.8 9 2.6l4.4 4-2.4 2.6Z",
  /** a desk stands idle: the moon */
  rest: "M11.8 10.6A5.2 5.2 0 0 1 6.3 3.4a5.2 5.2 0 1 0 5.5 7.2Z",
  /** nothing higher: a crown */
  crown: "M2.6 5.2 5.4 8 8 3.2 10.6 8l2.8-2.8-1.1 7H3.7Z",
  /** allied: two linked rings */
  bond: "M6 11.4a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8ZM10 11.4a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Z",
  /** fallen: a broken blade */
  fallen: "M3.5 12.5 6.8 9.2M8.2 6 12.6 3.4 10 7.8M5 8.2l2.8 2.8",
};
const FILLED = new Set(["rest", "crown"]);

/** A mark on a small polished stone: a sign, or a number. */
export const MapMark: React.FC<{ stone: keyof typeof STONE; sign?: keyof typeof SIGN; label?: string; className?: string; children?: React.ReactNode }> = ({ stone, sign, label, className, children }) => (
  <span data-badge="" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cx("map-mark", className)} style={{ "--stone": STONE[stone] } as React.CSSProperties}>
    {sign ? (
      <svg viewBox="0 0 16 16" fill={FILLED.has(sign) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={FILLED.has(sign) ? 0.8 : 1.9} strokeLinecap="round" strokeLinejoin="round">
        <path d={SIGN[sign]} />
      </svg>
    ) : (
      children
    )}
  </span>
);
