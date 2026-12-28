// A companion's heart between Light and Shadow (data/heart.ts), on their Together tab: where it stands, what each
// step gives, and the path they are guided on (set once; game/heartPath.ts).

import React from "react";
import type { Companion, GameState } from "../../types/game";
import { HEART, heartName, heartOf, type HeartSide } from "../../data/heart";
import { HEART_PATH, canGuide } from "../../game/heartPath";
import { darkCourtChoices } from "../../data/domains";
import { Panel, ScrollHeader, Seal, cx } from "../ui";
import "./heart.css";

const pct = (n: number) => `+${Math.round(n * 100)}%`;

export const HeartPanel: React.FC<{ c: Companion; game: GameState; onPath: (side: HeartSide | null) => void }> = ({ c, game, onPath }) => {
  const h = heartOf(c);
  const path = game.heartPath?.[c.id] ?? null;
  const ready = canGuide(game, c);
  const v = Math.max(-100, Math.min(100, c.corruption));
  const court = darkCourtChoices(c.id);
  const steps = (side: HeartSide) => (
    <ul className="space-y-1">
      {HEART.steps.map((at, i) => {
        const on = h.side === side && h.step > i;
        return (
          <li key={at} className={cx("flex items-baseline gap-1.5 text-[12px] leading-tight", side === "shadow" && "flex-row-reverse text-right", on ? "font-bold text-ink" : "text-ink-3")}>
            <span className={cx("heart-pip", on && (side === "light" ? "is-light" : "is-shadow"))} aria-hidden="true" />
            <span className="tabular-nums">
              {at} · {pct(HEART.bonus[i + 1])} {side === "light" ? "hall" : "Power"}
            </span>
          </li>
        );
      })}
    </ul>
  );
  const option = (side: HeartSide | null, glyph: string, name: string, sub: string) => (
    <button
      type="button"
      aria-pressed={path === side}
      disabled={!ready}
      onClick={() => onPath(side)}
      className={cx("heart-path pressable", side && `is-${side}`)}
    >
      <Seal glyph={glyph} size={22} tone={path === side ? "vermilion" : "muted"} />
      <span className="text-[12.5px] font-bold leading-tight text-ink">{name}</span>
      <span className="text-[11px] leading-tight tabular-nums text-ink-3">{sub}</span>
    </button>
  );
  return (
    <Panel>
      <ScrollHeader title="Heart" meta={`${heartName(c)}${v ? ` · ${Math.abs(v)}` : ""}`} />
      <div className="heart-bar" role="img" aria-label={`Heart: ${heartName(c)}, ${Math.abs(v)} of 100`}>
        {[-65, -25, 25, 65].map((t) => (
          <span key={t} className="heart-tick" style={{ left: `${(t + 100) / 2}%` }} />
        ))}
        <span className="heart-mark" style={{ left: `${(v + 100) / 2}%` }} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {steps("light")}
        {steps("shadow")}
      </div>
      {court.length > 0 && (
        <p className="mt-2 text-right text-[12px] text-ink-3">
          Court choices in shadow · <span className="font-semibold tabular-nums text-ink-2">{court.filter((n) => v >= n).length}/{court.length}</span>
        </p>
      )}
      <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Guide">
        {option("light", "光", "Light", `+${-HEART_PATH.perDay.light} a day`)}
        {option(null, "休", "Rest", "No guidance")}
        {option("shadow", "影", "Shadow", `+${HEART_PATH.perDay.shadow} a day`)}
      </div>
      <p className="mt-2 text-center text-[11.5px] text-ink-3">{ready ? "Guided daily · +1 Lv. a day" : "Needs Awe 40"}</p>
    </Panel>
  );
};
