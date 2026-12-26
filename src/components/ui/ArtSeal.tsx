import React from "react";
import { artFor } from "../../data/artRegistry";
import { Seal, type SealProps } from "./Seal";
import { cx } from "./cx";

/**
 * An icon that shows drop-in art when it exists (src/art/gemini/<category>/<id>.webp, see
 * docs/ART_GUIDE.md) and the ink seal otherwise. Same size either way, so art can arrive any time.
 * A "muted" tone (locked) shows the art greyed out. Icon art is cut out (scripts/cutout-icons.mjs) and
 * stands on the page like the item icons; spots are small paintings and keep their framed tile.
 */
const FRAMED = new Set(["spots"]);
export const ArtSeal: React.FC<SealProps & { category: string; id: string }> = ({ category, id, ...seal }) => {
  const src = artFor(category, id, (seal.size ?? 28) <= 64);
  if (!src) return <Seal {...seal} />;
  const size = seal.size ?? 28;
  return (
    <img decoding="async"
      src={src}
      alt={seal.label ?? ""}
      aria-hidden={seal.label ? undefined : true}
      width={size}
      height={size}
      draggable={false}
      className={cx(
        "shrink-0",
        FRAMED.has(category) ? "rounded-md object-cover shadow-[0_0_0_1px_var(--thread)]" : "object-contain",
        // Locked: greyed out; in dark a lighter grey with a faint rim, so it doesn't vanish on the dark page (index.css).
        seal.tone === "muted" && "art-muted",
        // A painted icon pops in without the seal's tilt (it is a picture, not an ink stamp).
        seal.stamp === "moment" && "anim-art-pop",
        seal.className
      )}
      style={{ width: size, height: size }}
    />
  );
};
