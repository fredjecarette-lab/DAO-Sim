import React from "react";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { cx } from "../ui";

/** Short personal name (“Demoness Chi Lian” → “Chi Lian”). */
const personal = (c: Companion) => c.name.split(" ").slice(-2).join(" ");

/**
 * The companions a story scene is about, as portraits: a labelled row in the story scroll, a small
 * overlapping stack beside a scene title in the Chronicle (larger on the story tile).
 */
export const SceneCast: React.FC<{ cast: Companion[]; size?: "row" | "mini" | "tile"; className?: string }> = ({
  cast,
  size = "row",
  className,
}) => {
  if (cast.length === 0) return null;
  if (size === "mini" || size === "tile") {
    const big = size === "tile";
    return (
      <span className={cx("inline-flex shrink-0", big ? "-space-x-2.5" : "-space-x-1.5", className)} aria-label={cast.map(personal).join(", ")}>
        {cast.map((c) => (
          <DaoImg
            key={c.id}
            src={c.portraitUrl}
            alt=""
            className={cx(big ? "h-10 w-10" : "h-7 w-7", "rounded-full object-cover object-top shadow-[0_0_0_1.5px_var(--paper-2),0_0_0_2.5px_var(--thread)]")}
          />
        ))}
      </span>
    );
  }
  return (
    <ul className={cx("flex flex-wrap gap-x-3 gap-y-2", className)} aria-label="In this scene">
      {cast.map((c) => (
        <li key={c.id} className="flex items-center gap-2">
          <DaoImg
            src={c.portraitUrl}
            alt=""
            className="h-10 w-10 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
          />
          <span className="text-[12.5px] font-semibold leading-tight text-ink-2">{personal(c)}</span>
        </li>
      ))}
    </ul>
  );
};
