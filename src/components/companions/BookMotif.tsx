import React from "react";
import type { BookMotif as Motif } from "../../data/companionBooks";

// The ornaments of the companion books (data/companionBooks: each companion's design picks one). Line drawings on a
// 48-unit square in the book's ink (currentColor): the cover, the part openers, the quote cards.
const PATHS: Record<Motif, React.ReactNode> = {
  plum: (
    <>
      <path d="M4 40 C14 34 20 30 26 20 S36 8 44 6" />
      <path d="M18 28 c-3-4-1-8 3-8" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={30 + 4.2 * Math.cos((a * Math.PI) / 180)} cy={16 + 4.2 * Math.sin((a * Math.PI) / 180)} r="3.4" />
      ))}
      <circle cx="30" cy="16" r="1.1" fill="currentColor" />
      <circle cx="12" cy="34" r="2.2" />
    </>
  ),
  lotus: (
    <>
      <path d="M24 38 C18 30 18 20 24 10 C30 20 30 30 24 38Z" />
      <path d="M24 38 C16 36 10 28 10 18 C18 20 22 28 24 38Z" />
      <path d="M24 38 C32 36 38 28 38 18 C30 20 26 28 24 38Z" />
      <path d="M6 40 C14 42 34 42 42 40" />
    </>
  ),
  bamboo: (
    <>
      <path d="M18 44 V4 M28 44 V10" />
      <path d="M15.5 16 h5 M15.5 30 h5 M25.5 22 h5 M25.5 36 h5" />
      <path d="M18 16 C24 12 32 12 40 8 C34 14 26 16 18 16Z" />
      <path d="M28 22 C22 20 14 22 8 18 C14 16 22 18 28 22Z" />
    </>
  ),
  frost: (
    <>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 24 24)`}>
          <path d="M24 4 V44" />
          <path d="M24 11 l-4 -4 M24 11 l4 -4 M24 37 l-4 4 M24 37 l4 4" />
        </g>
      ))}
      <circle cx="24" cy="24" r="3" />
    </>
  ),
  flame: (
    <>
      <path d="M24 44 C12 42 10 30 16 22 C17 28 20 30 22 30 C18 22 22 10 30 4 C28 12 36 18 36 28 C36 38 30 44 24 44Z" />
      <path d="M24 40 C20 38 20 32 24 28 C26 32 30 34 28 38 C27 40 26 40 24 40Z" />
    </>
  ),
  wave: (
    <>
      <path d="M4 30 C10 20 18 20 22 28 C18 26 15 28 16 32" />
      <path d="M20 32 C26 22 34 22 38 30 C34 28 31 30 32 34" />
      <path d="M4 40 C12 36 20 44 28 40 S40 36 44 40" />
      <path d="M28 18 C32 12 38 12 42 18" />
    </>
  ),
  cloud: (
    <>
      <path d="M8 32 C4 32 4 24 10 24 C10 16 20 14 24 20 C26 12 38 12 38 22 C44 22 44 32 38 32 Z" />
      <path d="M14 32 c0 -4 6 -4 6 0 M26 32 c0 -6 8 -6 8 0" />
      <path d="M18 24 c2 -3 6 -3 7 0" />
    </>
  ),
  moon: (
    <>
      <path d="M30 6 A18 18 0 1 0 42 34 A14 14 0 1 1 30 6Z" />
      <path d="M38 10 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2Z" />
    </>
  ),
  peony: (
    <>
      <circle cx="24" cy="22" r="5" />
      <path d="M24 17 C16 8 8 16 14 22 C6 26 12 36 20 30 C20 40 30 40 30 30 C38 36 44 26 36 22 C42 16 34 8 24 17Z" />
      <path d="M24 34 V44 M24 40 C28 38 32 40 34 42" />
    </>
  ),
  crane: (
    <>
      <path d="M6 18 C16 22 20 26 24 30 C28 22 36 14 44 12 C36 20 32 26 28 32" />
      <path d="M24 30 C22 34 18 36 12 36" />
      <path d="M28 32 L34 40" />
      <circle cx="10" cy="17" r="1.4" fill="currentColor" />
    </>
  ),
  blade: (
    <>
      <path d="M24 4 L27 10 V32 H21 V10 Z" />
      <path d="M14 32 H34 M24 32 V42" />
      <circle cx="24" cy="44" r="1.8" />
      <path d="M24 10 V30" />
    </>
  ),
  phoenix: (
    <>
      <path d="M8 40 C14 26 26 18 42 8 C34 22 26 32 8 40Z" />
      <path d="M14 34 C20 32 24 28 28 24 M20 30 l-2 -6 M26 25 l-1 -7 M31 20 l0 -6" />
      <path d="M8 40 C12 42 18 42 22 40" />
    </>
  ),
};

export const BookMotif: React.FC<{ motif?: Motif; className?: string; strokeWidth?: number }> = ({ motif, className, strokeWidth = 1.6 }) =>
  motif ? (
    <svg viewBox="0 0 48 48" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {PATHS[motif]}
    </svg>
  ) : null;

/** A rule with her ornament at its centre: the book's divider. */
export const MotifRule: React.FC<{ motif?: Motif; className?: string }> = ({ motif, className = "" }) => (
  <div className={`flex items-center justify-center gap-2 text-[color:var(--book-ink)] ${className}`}>
    <span className="h-px w-16 bg-[linear-gradient(90deg,transparent,currentColor)] opacity-60" />
    {motif ? <BookMotif motif={motif} className="h-5 w-5" /> : <span className="text-[10px]">◆</span>}
    <span className="h-px w-16 bg-[linear-gradient(90deg,currentColor,transparent)] opacity-60" />
  </div>
);
