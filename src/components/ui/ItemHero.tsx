// The large picture at the top of an item's sheet (Bag, Pets), drawn like a creature's in the hunting grounds:
// the picture standing on a soft glow in its rarity's colour, with a shadow under it (owner, Dec 2026: “a larger
// illustration, like the pop-up for enemies”). Without a picture, the item's tile drawn large.

import React from "react";
import type { GearRarity } from "../../types/game";
import { RARITY_STYLE } from "../../data/craftingData";
import { itemRarity } from "../../data/itemRarity";
import { ItemIcon, resolveItemArt, type ItemKind } from "./ItemIcon";
import { cx } from "./cx";

const GOLD_GLOW = "rgba(232,185,84,0.30)";

/** The stage itself: any picture (or a stand-in) on a glow. */
export const ArtHero: React.FC<{
  src?: string;
  alt: string;
  /** The glow's colour (any CSS colour). */
  glow?: string;
  /** Shown when there is no picture. */
  fallback?: React.ReactNode;
  imgStyle?: React.CSSProperties;
  className?: string;
}> = ({ src, alt, glow = GOLD_GLOW, fallback, imgStyle, className }) => (
  <div className={cx("relative -mt-1 mb-4 flex h-44 items-end justify-center overflow-hidden rounded-lg", className)}>
    <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 60%, ${glow}, transparent 68%)` }} />
    <span aria-hidden="true" className="absolute bottom-2 left-1/2 h-4 w-36 -translate-x-1/2 rounded-[50%] bg-black/30 blur-[6px]" />
    {src ? (
      <img
        src={src}
        alt={alt}
        decoding="async"
        className="relative h-[92%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
        style={imgStyle}
      />
    ) : (
      <span className="relative mb-4">{fallback}</span>
    )}
  </div>
);

/** A rarity's glow: its own colour, softened. */
export function rarityGlow(r?: GearRarity | null): string {
  if (!r) return GOLD_GLOW;
  const hex = RARITY_STYLE[r].border;
  return `${hex}${r === "Common" ? "66" : "4d"}`;
}

/** An item's picture, large: the original painting (not the icon copy), else its tile at 112 px. */
export const ItemHero: React.FC<{
  kind: ItemKind;
  itemKey: string;
  artKey?: string;
  rarity?: GearRarity | null;
  alt: string;
  edgeColor?: string;
}> = ({ kind, itemKey, artKey, rarity, alt, edgeColor }) => {
  const art = resolveItemArt(kind, itemKey, artKey, false);
  const r = rarity === undefined ? itemRarity(kind, itemKey) : rarity;
  // A seed without its own picture borrows its crop's: the tile (crop shrunk in a ring) says “seed” better.
  const src = kind === "seed" && !art.isDedicatedSeed ? undefined : art.src;
  return (
    <ArtHero
      src={src}
      alt={alt}
      glow={rarityGlow(r)}
      imgStyle={art.filter ? { filter: art.filter } : undefined}
      fallback={<ItemIcon kind={kind} itemKey={itemKey} artKey={artKey} rarity={rarity} edgeColor={edgeColor} size={112} />}
    />
  );
};
