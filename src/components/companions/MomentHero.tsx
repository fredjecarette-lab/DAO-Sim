// A painted moment's header, shared by the cards where someone comes to you (CallingCard) and the milestone cards
// (Collection Log, total level): the painting settles in, the companion's cut-out steps in from the side, a soft
// glow breathes and a dozen motes drift in the colour of the moment (sparks at the forge, leaves on the slopes,
// petals on the road, gold for a record). Transform and opacity only; nothing runs once the card is shut.
import React, { useMemo, useState } from "react";
import { DaoImg } from "../DaoImg";
import "./moments.css";

export type MoteKind = "sparks" | "gold" | "water" | "ink" | "leaves" | "petals" | "violet" | "embers";

const FALLING: MoteKind[] = ["leaves", "petals"];
const TINT: Record<MoteKind, string> = {
  sparks: "rgba(255, 150, 60, 0.34)",
  gold: "rgba(240, 200, 100, 0.38)",
  water: "rgba(140, 200, 230, 0.32)",
  ink: "rgba(200, 180, 150, 0.30)",
  leaves: "rgba(170, 210, 120, 0.28)",
  petals: "rgba(250, 190, 210, 0.32)",
  violet: "rgba(160, 120, 230, 0.34)",
  embers: "rgba(230, 80, 50, 0.32)",
};

/** The motes each craft's moment drifts with. */
export function motesForCraft(skill?: string): MoteKind {
  switch (skill) {
    case "forging":
    case "cooking":
    case "alchemy":
    case "tempering":
      return "sparks";
    case "fishing":
      return "water";
    case "mining":
      return "gold";
    case "scribing":
      return "ink";
    default:
      return "leaves";
  }
}

export const MomentHero: React.FC<{
  painting?: string;
  figure?: string;
  motes?: MoteKind;
  /** A slow sunburst behind (a milestone). */
  rays?: boolean;
  /** Seal in the lower left. */
  seal?: React.ReactNode;
  /** Fewer motes on a busy picture. */
  count?: number;
  /** Laid over the painting (a blow, a flash). */
  children?: React.ReactNode;
  /** An upright painting (4:5, 3:4): framed upright so nothing is cut off. Found by itself on load when not said. */
  tall?: boolean;
}> = ({ painting, figure, motes = "gold", rays, seal, count = 12, children, tall }) => {
  const [upright, setUpright] = useState(false);
  const isTall = tall || upright;
  const fall = FALLING.includes(motes);
  // Spread out evenly (golden ratio), each with its own pace, so they never move in step.
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const f = (i * 0.618034) % 1;
        const g = (i * 0.414214 + 0.3) % 1;
        return {
          x: `${4 + f * 90}%`,
          d: `${(-g * 7).toFixed(2)}s`,
          t: `${(fall ? 6.5 : 4.2) + g * 3.4}s`,
          s: `${fall ? 6 + f * 5 : 3 + g * 4}px`,
          r: `${Math.round((f - 0.5) * (fall ? 90 : 40))}px`,
        };
      }),
    [count, fall]
  );
  return (
    <div className={isTall ? "mh mh-tall" : "mh"} style={{ ["--mh-tint" as string]: TINT[motes] }}>
      {painting && (
        <DaoImg
          src={painting}
          alt=""
          className="mh-paint"
          noFade
          onLoad={(e) => {
            const im = e.currentTarget;
            if (im.naturalHeight > im.naturalWidth * 1.05) setUpright(true);
          }}
        />
      )}
      {rays && <div className="mh-rays" aria-hidden="true" />}
      <div className="mh-glow" aria-hidden="true" />
      {figure && <DaoImg src={figure} alt="" className="mh-figure" noFade />}
      <div className={`mh-motes mh-${fall ? "fall" : "rise"} mh-${motes}`} aria-hidden="true">
        {dots.map((m, i) => (
          <span
            key={i}
            className="mh-mote"
            style={{ ["--x" as string]: m.x, ["--d" as string]: m.d, ["--t" as string]: m.t, ["--s" as string]: m.s, ["--r" as string]: m.r }}
          />
        ))}
      </div>
      <div className="mh-fade" aria-hidden="true" />
      {seal && <div className="mh-seal">{seal}</div>}
      {children}
    </div>
  );
};
