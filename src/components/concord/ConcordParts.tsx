import React from "react";
import type { GameState } from "../../types/game";
import { smallArt } from "../../utils/smallArt";
import { cx } from "../ui";
import { BOOK_THEMES, blendThemes, themeStyle } from "../companions/bookThemes";
import { maidenGlyph, maidenInk } from "./concordView";

const portraitOf = (game: GameState, id: string) => game.companions.find((c) => c.id === id)?.portraitUrl;
const inkStyle = (id: string) => ({ "--cc-ink": maidenInk(id) }) as React.CSSProperties;

/**
 * A scene without a painting of its own (a couple's first two scenes): the two of them side by side, each on a
 * wash of her own ink with her seal, a seam of gold between them.
 */
export const PairPortraits: React.FC<{ game: GameState; members: string[]; small?: boolean; className?: string }> = ({ game, members, small, className }) => (
  <span className={cx("relative flex h-full w-full overflow-hidden", className)}>
    {members.map((id, i) => {
      const url = portraitOf(game, id);
      return (
        <span key={id} className="cc-pair-half relative block h-full min-w-0 flex-1 overflow-hidden" style={inkStyle(id)}>
          {url && <img src={small ? smallArt(url) ?? url : url} alt="" decoding="async" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
          {!small && (
            <span aria-hidden className="cc-throne-glyph absolute bottom-3 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-[5px] font-heading text-[18px]">
              {maidenGlyph(id)}
            </span>
          )}
          {i > 0 && <span aria-hidden className="cc-pair-seam absolute inset-y-0 left-0 w-px" />}
        </span>
      );
    })}
  </span>
);

/** Their seals in a row, each in her ink: stamped one after another on a title card, or standing still. */
export const MemberSeals: React.FC<{ members: string[]; size?: number; stamp?: boolean }> = ({ members, size = 40, stamp }) => (
  <span className="cc-seal-row flex items-center justify-center">
    {members.map((id, i) => (
      <span
        key={id}
        className={cx("cc-throne-glyph relative grid place-items-center rounded-[5px] font-heading", stamp && "cq-seal")}
        style={{ ...inkStyle(id), width: size, height: size, fontSize: size * 0.5, animationDelay: stamp ? `${0.5 + i * 0.18}s` : undefined }}
      >
        {maidenGlyph(id)}
      </span>
    ))}
  </span>
);

/** Their portraits, ringed in their inks, set half over the top edge of the window below. */
export const MemberMedallions: React.FC<{ game: GameState; members: string[]; size?: number }> = ({ game, members, size = 54 }) => {
  const shown = members.length > 5 ? members.slice(0, 5) : members;
  return (
    <div className="absolute left-1/2 top-0 z-[1] flex -translate-x-1/2 -translate-y-1/2 items-center">
      {shown.map((id, i) => {
        const url = portraitOf(game, id);
        return (
          <span
            key={id}
            className="cc-throne-face relative block overflow-hidden rounded-full bg-[#15110d]"
            style={{ ...inkStyle(id), width: size, height: size, marginLeft: i ? -size * 0.22 : 0, zIndex: shown.length - i }}
          >
            {url ? (
              <img src={smallArt(url) ?? url} alt="" decoding="async" className="h-full w-full object-cover object-top" />
            ) : (
              <span className="grid h-full w-full place-items-center font-heading text-[20px] text-white/70">{maidenGlyph(id)}</span>
            )}
          </span>
        );
      })}
      {members.length > shown.length && (
        <span className="cc-heart-seal relative -ml-2 grid h-9 w-9 place-items-center rounded-full text-[12px] font-bold tabular-nums">+{members.length - shown.length}</span>
      )}
    </div>
  );
};

/**
 * Behind a scene not yet seen, or a couple's road before their kiss: their two (or three) pages married
 * (blendThemes), by night, over a wash from one's ink into the other's.
 */
export const MarriedGround: React.FC<{ members: string[]; className?: string }> = ({ members, className }) => {
  const own = members.slice(0, 3).map((id) => BOOK_THEMES[id]).filter(Boolean);
  const pattern = own.length === members.length && own.length > 0 ? themeStyle(blendThemes(own)) : undefined;
  const inks = members.slice(0, 3).map((id) => `color-mix(in srgb, ${maidenInk(id)} 34%, #0b0908)`);
  return (
    <span
      aria-hidden
      className={cx("cc-married absolute inset-0", className)}
      style={{
        backgroundImage: `${pattern ? `${(pattern as Record<string, string>)["--bk-pattern-dark"]}, ` : ""}linear-gradient(120deg, ${inks.length > 1 ? inks.join(", ") : `${inks[0] ?? "#2a2117"}, #0b0908`})`,
        backgroundSize: pattern ? `${(pattern as Record<string, string>)["--bk-tile"]}, 100% 100%` : undefined,
      }}
    />
  );
};
