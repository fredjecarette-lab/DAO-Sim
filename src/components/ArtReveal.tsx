import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArtView } from "./ArtView";
import { isNewArt, markArtSeen } from "../game/artSeen";

/**
 * A painting of the books' or the Walk's own (owner, Dec 2026: “highlight it so you click it and see it full screen
 * and that unlocks it in the archive, so we know it is new”). Tap it to see it whole; that keeps it in the Gallery.
 * One not kept yet wears a faint gold edge and a small seal (NewArtMark). `full` is the original picture, the one
 * the Gallery records and the full-screen view shows; the children may draw a smaller copy.
 */
export const ArtReveal: React.FC<{ full: string; className?: string; label?: string; children: React.ReactNode }> = ({
  full,
  className = "",
  label,
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState(() => isNewArt(full));
  useEffect(() => setFresh(isNewArt(full)), [full]);
  return (
    <>
      <button
        type="button"
        data-art-tap
        aria-label={label ?? "See the painting whole"}
        onClick={(e) => {
          e.stopPropagation();
          markArtSeen(full);
          setFresh(false);
          setOpen(true);
        }}
        className={`pressable relative block overflow-hidden ${className}`}
      >
        {children}
        {fresh && <NewArtMark />}
      </button>
      {open && createPortal(<ArtView images={[{ src: full }]} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
};

/** The quiet mark of a painting not kept yet: a gold edge that slowly breathes, and a small 新 seal in its corner. */
export const NewArtMark: React.FC = () => (
  <>
    <span aria-hidden className="art-new-glow pointer-events-none absolute inset-0 rounded-[inherit]" />
    <span aria-label="New" className="art-new-mark pointer-events-none absolute right-2 top-2">新</span>
  </>
);
