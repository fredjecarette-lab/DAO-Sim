// The minigames' own pieces, carved in 3D like the game table's (src/art/play, scripts/table-art/play.py), and the
// painted rocks, trees and herbs of the gathering scenes, which they share.
import React from "react";
import { artFor } from "../../data/artRegistry";

const ART = import.meta.glob("../../art/play/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const BY_ID = new Map(Object.entries(ART).map(([p, url]) => [p.split("/").pop()!.replace(".webp", ""), url]));
export const playArt = (id: string): string | undefined => BY_ID.get(id);

/** One of the carved pieces. */
export const Piece: React.FC<{ id: string; className?: string; style?: React.CSSProperties }> = ({ id, className, style }) => (
  <img src={playArt(id)} alt="" aria-hidden="true" draggable={false} decoding="async" className={`pointer-events-none max-w-none select-none ${className ?? ""}`} style={style} />
);

/** A painted rock, tree or herb patch from the gathering scenes. */
export const Prop: React.FC<{ id: string; className?: string; style?: React.CSSProperties }> = ({ id, className, style }) => (
  <img src={artFor("props/gather", id, true)} alt="" aria-hidden="true" draggable={false} decoding="async" className={`pointer-events-none max-w-none select-none object-contain ${className ?? ""}`} style={style} />
);

/** Which of a list the painter has done (they all are; a missing one is left out). */
export const paintedProps = (ids: string[]): string[] => ids.filter((id) => artFor("props/gather", id));
export const shuffled = <T,>(list: T[]): T[] => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const BITS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + (i % 3) * 0.21;
  const d = 0.42 + ((i * 7) % 5) * 0.07;
  return { x: Math.cos(a) * d, y: Math.sin(a) * d + (i % 3 === 0 ? 0.16 : 0.04), r: 90 + ((i * 47) % 180), k: i % 3 };
});
/** The gold burst every minigame shares: light, an opening star, petals and sparks. Fills its positioned parent. */
export const GoldBurst: React.FC<{ size: number }> = ({ size }) => (
  <>
    <span className="mg-bloom" />
    <span className="mg-flare" />
    {BITS.map((b, i) => (
      <span
        key={i}
        className="mg-petal"
        data-k={b.k}
        style={{ "--x": `${(b.x * size).toFixed(1)}px`, "--y": `${(b.y * size).toFixed(1)}px`, "--r": `${b.r}deg` } as React.CSSProperties}
      />
    ))}
  </>
);

/** The ground a game is played on: a close crop of the game's own backdrop, lit up. */
export const Ground: React.FC<{ id: string; at: string; zoom?: number; light?: number }> = ({ id, at, zoom = 190, light = 1.9 }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `url(${artFor("minigames", id)}) ${at} / ${zoom}% auto no-repeat`, filter: `brightness(${light}) saturate(1.25)` }} />
);

