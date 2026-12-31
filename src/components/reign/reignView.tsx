import React from "react";
import { artFor } from "../../data/artRegistry";
import type { ReignTale } from "../../data/reignTales";
import { shortName } from "../../data/domains";
import type { GameState } from "../../types/game";
import { smallArt } from "../../utils/smallArt";
import { cx } from "../ui";
import "./reign.css";

/** A place's painting: “spots/cloudsea”, “realmplaces/tidecrown_harbour”. */
export const placeArt = (key: string, size: boolean | "mid" = false): string | undefined => {
  const cut = key.indexOf("/");
  return artFor(key.slice(0, cut), key.slice(cut + 1), size);
};
export const castNames = (game: GameState, t: ReignTale): string =>
  t.cast.map((id) => shortName(game.companions.find((c) => c.id === id)?.name ?? id)).join(" · ");

/** Their faces overlapping, ringed in gold. */
export const CastFaces: React.FC<{ game: GameState; ids: string[]; size?: number; className?: string }> = ({ game, ids, size = 38, className }) => (
  <span className={cx("flex items-center", className)}>
    {ids.map((id, i) => {
      const url = game.companions.find((c) => c.id === id)?.portraitUrl;
      return (
        <span key={id} className="rt-face relative block shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size, marginLeft: i ? -size * 0.24 : 0, zIndex: ids.length - i }}>
          {url && <img src={smallArt(url) ?? url} alt="" decoding="async" className="h-full w-full object-cover object-top" />}
        </span>
      );
    })}
  </span>
);

/** How far a tale has been told: three jade beads. */
export const PartBeads: React.FC<{ told: number; className?: string }> = ({ told, className }) => (
  <span className={cx("flex items-center gap-1", className)} aria-label={`Part ${Math.min(3, told + 1)} of 3`}>
    {[0, 1, 2].map((i) => (
      <i key={i} className={cx("road-bead", i < told && "road-bead-lived", i === told && "road-bead-here")} />
    ))}
  </span>
);
