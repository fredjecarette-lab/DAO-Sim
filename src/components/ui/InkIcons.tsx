import React from "react";
import stoneArt from "../../art/play/stone.webp";

/**
 * Ink-brush icon set: small inline SVGs drawn with round caps and a mix of heavy
 * "main" strokes and fine "accent" strokes, so they read like quick brush work.
 * All icons use `currentColor`. No emoji anywhere in the chrome.
 *
 *   <InkIcon name="journal" size={22} />
 */
export type InkIconName =
  | "cultivate"
  | "sect"
  | "world"
  | "realms"
  | "companions"
  | "character"
  | "journal"
  | "menu"
  | "stones"
  | "qi"
  | "settings"
  | "guide"
  | "soundOn"
  | "soundOff"
  | "back"
  | "close"
  | "chevronRight"
  | "wheel"
  | "robe"
  | "replay"
  | "archive"
  | "bag"
  | "weapon"
  | "treasure"
  | "plus"
  | "lock"
  | "search"
  | "vibrate"
  | "lantern";

const M = 2.1; // main stroke
const A = 1.35; // accent stroke

const P = (d: string, w = M, fill = "none") => (
  <path key={d} d={d} strokeWidth={w} fill={fill} />
);

const ICONS: Record<InkIconName, React.ReactNode> = {
  cultivate: [
    P("M12 2.8c2.6 3 3.6 5.2 2.6 7.8-.6 1.5-1.7 2.3-2.6 2.5-1.8-.4-2.9-2-2.5-3.6.4-1.4 1.4-1.9 1.4-3.6.8 1 1.2 1.9 1.1 3.1", 1.9),
    P("M12 21c-2-2-2.4-4.5 0-6.4 2.4 1.9 2 4.4 0 6.4z", 1.6),
    P("M11 20.5c-3.5-.5-6-2.2-7-4.7 2.8-.2 5 .8 6.3 2.6", A),
    P("M13 20.5c3.5-.5 6-2.2 7-4.7-2.8-.2-5 .8-6.3 2.6", A),
  ],
  sect: [
    P("M12 2.4v2.4", A),
    P("M7.4 7.6c2.1-.7 3.4-1.9 4.6-2.8 1.2.9 2.5 2.1 4.6 2.8", M),
    P("M9.2 7.8v2.6M14.8 7.8v2.6", A),
    P("M4.6 12.2c3.1-.8 5.2-2.3 7.4-3.1 2.2.8 4.3 2.3 7.4 3.1", M),
    P("M7.4 12.4v4.4M16.6 12.4v4.4", A),
    P("M3.4 17.6c4.6-.8 12.6-.8 17.2 0", M),
    P("M10.5 21v-2.6h3V21M4.5 21.2h15", A),
  ],
  world: [
    P("M2.5 19l6-9.5 3.5 5 3-4 6.5 8.5", M),
    P("M8.5 9.5l1.1 2.9M15 10.5l.9 2.3", A),
    P("M18 7.6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", A),
    P("M3 7c2-1 3.5.2 5-.5", A),
    P("M2 21.2c6-.6 13 .4 20-.2", A),
  ],
  realms: [
    P("M4.6 17.2 3.5 8.6l4.6 3.8L12 5.8l3.9 6.6 4.6-3.8-1.1 8.6", M),
    P("M4.4 17.4c5-.8 10.2-.8 15.2 0", M),
    P("M5.2 20.6c4.4-.5 9.2-.5 13.6 0", A),
    P("M12 4.1v.1M3.4 7.3v.1M20.6 7.3v.1", 2.6),
    P("M12 12.6v2", A),
  ],
  companions: [
    P("M8.5 10.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z", 1.8),
    P("M3.5 19.5c.3-4.5 2.5-6.7 5-6.7s4.5 1.7 4.9 4.2", M),
    P("M16 11a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z", A),
    P("M11.8 19.5c.4-3.7 2.2-5.7 4.2-5.7 2.4 0 4.2 2 4.5 5.7", A),
    P("M12.3 5.6c-1.1-.8-1.5-1.4-1.2-2 .3-.5.9-.4 1.2.1.3-.5.9-.6 1.2-.1.3.6-.1 1.2-1.2 2z", 1, "currentColor"),
  ],
  character: [
    P("M12 7.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z", 1.8),
    P("M12 8.4c-2 .4-3.4 2.6-3.6 5.5M12 8.4c2 .4 3.4 2.6 3.6 5.5", M),
    P("M8.4 13.9c1.1 1.1 2.6 1.1 3.6.5 1 .6 2.5.6 3.6-.5", A),
    P("M4 18.5c3-2.7 13-2.7 16 0-4 1.7-12 1.7-16 0z", 1.9),
  ],
  journal: [
    P("M4.6 4.5h14.8M4.6 19.5h14.8", 2.5),
    P("M6.6 4.9v14.2M17.4 4.9v14.2", 1.6),
    P("M9.2 9h5.8M9.2 12h4.8M9.2 15h3.6", A),
  ],
  menu: [
    P("M4 6.8c5-.6 11 .5 16-.1", M),
    P("M4 12.1c5-.4 10 .4 14-.1", 1.7),
    P("M4 17.2c5-.4 11 .5 16-.1", M),
  ],
  stones: [
    P("M7 4.5h10l3.5 4.5L12 20.5 3.5 9z", 1.9),
    P("M3.5 9h17M9.5 4.5L8 9l4 11.5L16 9l-1.5-4.5", A),
  ],
  qi: [
    P("M12 12c0-1.2 1.6-1.4 2-.2.6 1.8-1.4 3.4-3.2 2.8-2.4-.8-2.4-4.2-.2-5.4 2.8-1.6 6.4.2 6.6 3.4.2 3.8-3.4 6.4-7 5.6-4.2-1-6-5.4-4.4-9.2C7 6.2 10 4.6 13 5", 1.8),
  ],
  settings: [
    P("M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z", A),
    P("M12 18.6a6.6 6.6 0 1 0 0-13.2 6.6 6.6 0 0 0 0 13.2z", 1.8),
    P("M12 3.2v2.2M18.2 5.8l-1.5 1.5M20.8 12h-2.2M18.2 18.2l-1.5-1.5M12 20.8v-2.2M5.8 18.2l1.5-1.5M3.2 12h2.2M5.8 5.8l1.5 1.5", 2.2),
  ],
  guide: [
    P("M12 6.5C9.5 5 6 4.6 3 5.2v13.3c3-.5 6.5-.1 9 1.5 2.5-1.6 6-2 9-1.5V5.2c-3-.6-6.5-.2-9 1.3z", 1.8),
    P("M12 6.6v13", A),
  ],
  soundOn: [
    P("M4 9.5h3.5L12 5.5v13l-4.5-4H4z", 1.8),
    P("M15 9c1.3 1.5 1.3 4.5 0 6", 1.7),
    P("M17.8 6.5c2.6 3 2.6 8 0 11", A),
  ],
  soundOff: [
    P("M4 9.5h3.5L12 5.5v13l-4.5-4H4z", 1.8),
    P("M15.5 9.5l4.5 5M20 9.5l-4.5 5", 1.8),
  ],
  back: [P("M15 4.8c-4 3.6-5.4 5.7-6.4 7.2 1 1.5 2.4 3.6 6.4 7.2", 2.3)],
  close: [P("M6 6c4 3.5 8 8 12 12", 2.2), P("M18 6c-4 4-8 8-12 12", 1.7)],
  chevronRight: [P("M9.2 5c3.6 3.6 4.8 5.5 5.8 7-1 1.5-2.2 3.4-5.8 7", 2.1)],
  wheel: [
    P("M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", 1.8),
    P("M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", A),
    P("M12 4v6M12 14v6M5.1 8l5.2 3M13.7 13l5.2 3M5.1 16l5.2-3M13.7 11l5.2-3", A),
  ],
  robe: [
    P("M8 3.5l4 3.5 4-3.5 4 3.5-2 3-1.5-1v11.5h-9V9L6 10 4 7z", 1.8),
    P("M12 7l-2.5 5M12 7l2.5 5", A),
  ],
  replay: [P("M5 12a7 7 0 1 0 2.5-5.4", 1.9), P("M7.9 3.4l-.4 3.2-3.1-.2", 1.8)],
  archive: [
    P("M4.5 4.2h4v15.6h-4zM10 4.2h4v15.6h-4z", 1.7),
    P("M15.6 5.1l3.6-.8 2.4 15.2-3.6.8z", A),
  ],
  bag: [P("M5 9h14l-1 11.5H6z", 1.9), P("M8.5 9c0-4 7-4 7 0", A), P("M9 13h6", A)],
  weapon: [
    P("M17.5 3.5h3v3L10 17l-3-3z", 1.8),
    P("M6 13l5 5", 2),
    P("M5.6 18.4l-2.1 2.1", 2.2),
  ],
  treasure: [
    P("M12 14.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10z", 1.9),
    P("M12 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", A),
    P("M12 14.5v3M10.5 21l1.5-3.5 1.5 3.5", A),
  ],
  plus: [P("M12 5.5v13", 2), P("M5.5 12h13", 1.7)],
  lock: [P("M6 11h12v9H6z", 1.8), P("M8.5 11V8.2a3.5 3.5 0 0 1 7 0V11", A)],
  search: [P("M10.5 16.5a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", 1.9), P("M15 15l5 5", 2.2), P("M8 9.2c.6-1 1.5-1.6 2.6-1.7", A)],
  vibrate: [P("M9 4.5h6a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z", 1.8), P("M5 9c-.8 1-.8 5 0 6M19 9c.8 1 .8 5 0 6", 1.7)],
  lantern: [
    P("M12 3v2.5M8.5 5.5h7M8.5 16.5h7", 1.8),
    P("M8.5 5.5C5.6 7.4 5.6 14.6 8.5 16.5M15.5 5.5c2.9 1.9 2.9 9.1 0 11", 1.8),
    P("M12 5.5v11M12 16.5V21M10 18.6V21M14 18.6V21", A),
  ],
};

export interface InkIconProps extends Omit<React.SVGProps<SVGSVGElement>, "name"> {
  name: InkIconName;
  /** Rendered size in px (default 22). */
  size?: number;
  /** Accessible title; icons are decorative (aria-hidden) when omitted. */
  title?: string;
}

export const InkIcon: React.FC<InkIconProps> = ({ name, size = 22, title, className, ...rest }) =>
  // Spirit Stones are a thing, not a mark: a cut gem of pale jade (scripts/table-art/crown.py), a little larger than the
  // drawn icon it replaced, which left air round itself.
  name === "stones" ? (
    <img src={stoneArt} alt={title ?? ""} aria-hidden={title ? undefined : true} draggable={false} width={Math.round(size * 1.2)} height={Math.round(size * 1.2)} className={`shrink-0 select-none ${className ?? ""}`} />
  ) : (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    role={title ? "img" : undefined}
    aria-hidden={title ? undefined : true}
    className={className}
    {...rest}
  >
    {title && <title>{title}</title>}
    {ICONS[name]}
  </svg>
  );
