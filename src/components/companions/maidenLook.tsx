import React from "react";
import { COMPANION_BOOK_EXTRAS } from "../../data/companionBooks";
import { NIGHT_THEME, SEASON_THEMES, bookThemeFor, pageArt, themeStyle, type PageTheme } from "./bookThemes";
import { DaoImg } from "../DaoImg";
import { smallArt } from "../../utils/smallArt";

/**
 * A realm maiden's look outside her book: her ink, her paper and its pattern (bookThemes.tsx), and her glyph. The
 * campaign for her realm, her talks, her tale, bond and court scenes all wear it, so everything of hers reads as hers.
 * Undefined for everyone else (their screens keep the house paper).
 */
export interface MaidenLook {
  theme: PageTheme;
  glyph?: string;
  /** CSS variables for the root of her screen: her ink (light and night), her paper, a painted page if any. */
  style: React.CSSProperties;
  /** Classes for a window of her paper (pair with `style` on an ancestor). */
  paper: string;
}

export function maidenLook(companionId?: string): MaidenLook | undefined {
  const theme = bookThemeFor(companionId);
  if (!theme || !companionId) return undefined;
  const design = COMPANION_BOOK_EXTRAS[companionId]?.design;
  const painted = pageArt(companionId);
  return {
    theme,
    glyph: design?.glyph,
    style: {
      "--book-ink-light": design?.accent ?? "var(--vermilion)",
      "--book-ink-dark": design?.accentDark ?? "var(--vermilion-2)",
      ...themeStyle(theme),
      ...painted.style,
    } as React.CSSProperties,
    paper: `book-paper book-themed book-ink${painted.className}`,
  };
}

/**
 * The look of a season's moment with her (the Lantern Festival, Season's Eve): a realm maiden's own look; anyone else
 * wears the season's page (SEASON_THEMES) in her own ink and glyph (her book's design).
 */
export function seasonLook(companionId: string, season: keyof typeof SEASON_THEMES): MaidenLook {
  const own = maidenLook(companionId);
  if (own) return own;
  const theme = SEASON_THEMES[season];
  const design = COMPANION_BOOK_EXTRAS[companionId]?.design;
  return {
    theme,
    glyph: design?.glyph,
    style: {
      "--book-ink-light": design?.accent ?? theme.patternInk,
      "--book-ink-dark": design?.accentDark ?? theme.patternInkDark,
      ...themeStyle(theme),
    } as React.CSSProperties,
    paper: "book-paper book-themed book-ink",
  };
}

/** The look of her Unwritten night: a realm maiden's own look; anyone else wears the night's page (NIGHT_THEME) in her
 *  own ink and glyph. */
export function nightLook(companionId: string): MaidenLook {
  const own = maidenLook(companionId);
  if (own) return own;
  const design = COMPANION_BOOK_EXTRAS[companionId]?.design;
  return {
    theme: NIGHT_THEME,
    glyph: design?.glyph,
    style: {
      "--book-ink-light": design?.accent ?? NIGHT_THEME.patternInk,
      "--book-ink-dark": design?.accentDark ?? NIGHT_THEME.patternInkDark,
      ...themeStyle(NIGHT_THEME),
    } as React.CSSProperties,
    paper: "book-paper book-themed book-ink",
  };
}

/** Her portrait ringed in her ink with her glyph's seal, set half over the top edge of the window below it. */
export const Medallion: React.FC<{ url?: string; glyph?: string; alt: string; size?: number; still?: boolean }> = ({ url, glyph, alt, size = 96, still }) => (
  <div className="absolute left-1/2 top-0 z-[1] -translate-x-1/2 -translate-y-1/2" style={{ width: size, height: size }}>
    {/* Stamped in once; where it would play again on every window, it stands still. */}
    <div className={still ? "relative h-full w-full" : "cq-seal relative h-full w-full"}>
      {url ? (
        <DaoImg src={smallArt(url) ?? url} alt={alt} className="cs-medallion h-full w-full rounded-full object-cover object-top" />
      ) : (
        <span className="cs-medallion block h-full w-full rounded-full bg-paper-4" />
      )}
      {glyph && (
        <span
          aria-hidden
          className="book-seal absolute -bottom-1 -right-2 grid place-items-center rounded-[4px] font-heading"
          style={{ width: size * 0.375, height: size * 0.375, fontSize: size * 0.19 }}
        >
          {glyph}
        </span>
      )}
    </div>
  </div>
);

const SVG_INK = "fill='none' stroke='currentColor' stroke-width='0.9' stroke-linecap='round' stroke-linejoin='round'";

/** One corner of her flourish (her book's corner drawing), for a small window or a note. */
export const ThemeCorner: React.FC<{ theme: PageTheme; className?: string }> = ({ theme, className = "" }) => (
  <svg
    aria-hidden
    viewBox="0 0 80 80"
    className={`bk-corner pointer-events-none text-[color:var(--book-ink)] ${className}`}
    dangerouslySetInnerHTML={{ __html: `<g ${SVG_INK}>${theme.corner}</g>` }}
  />
);
