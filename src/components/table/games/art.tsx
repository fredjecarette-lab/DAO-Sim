import React, { useMemo } from "react";
import type { Side } from "../../../game/tableGames/types";
import { cx } from "../../ui";

/** The table's own pieces and boards, carved in 3D and rendered by scripts/table-art (src/art/table). */
const ART = import.meta.glob("../../../art/table/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const BY_ID = new Map(Object.entries(ART).map(([p, url]) => [p.split("/").pop()!.replace(".webp", ""), url]));
export const tableArt = (id: string): string | undefined => BY_ID.get(id);
export const hasStones = (companionId: string) => BY_ID.has(`man_${companionId}`);

/** A carved stone: `man` seen a little from the front, `king` the tall crowned one, `face` straight on. Theirs carries their realm's character. */
export const Stone: React.FC<{ kind?: "man" | "king" | "face"; side: Side; companionId: string; className?: string }> = ({ kind = "man", side, companionId, className }) => (
  <img src={tableArt(`${kind}_${side === 1 ? "you" : companionId}`) ?? tableArt(`${kind}_chilian`)} alt="" draggable={false} decoding="async" className={cx("tb-carved", className)} />
);

const PETALS = 14;
/** Petals and sparks thrown up once where something good happened (transforms and opacity alone). */
export const Burst: React.FC<{ x: string; y: string; gold?: boolean; big?: boolean }> = ({ x, y, gold, big }) => {
  const bits = useMemo(
    () =>
      Array.from({ length: big ? PETALS + 8 : PETALS }, (_, i) => {
        const a = (i / (big ? PETALS + 8 : PETALS)) * Math.PI * 2 + Math.random() * 0.5;
        const r = (big ? 74 : 44) * (0.55 + Math.random() * 0.75);
        return { dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.8 - 14, spin: Math.round(Math.random() * 540 - 270), wait: Math.round(Math.random() * 90), petal: i % 3 !== 0 };
      }),
    [big]
  );
  return (
    <span aria-hidden className={cx("tb-burst pointer-events-none absolute z-[95]", gold && "tb-burst-gold")} style={{ left: x, top: y }}>
      <i className={cx("tb-ring", big && "tb-ring-big")} />
      {bits.map((b, i) => (
        <i key={i} className={b.petal ? "tb-petal" : "tb-spark"} style={{ "--dx": `${b.dx.toFixed(0)}px`, "--dy": `${b.dy.toFixed(0)}px`, "--spin": `${b.spin}deg`, animationDelay: `${b.wait}ms` } as React.CSSProperties} />
      ))}
    </span>
  );
};

/** Whose turn it is and how each stands: a small plate each side, the one to move lit. */
export const TurnLine: React.FC<{ you: boolean; over?: boolean; name: string; companionId: string; left?: React.ReactNode; right?: React.ReactNode }> = ({ you, over, name, companionId, left, right }) => (
  <div className="tb-turns mb-2 flex w-full items-center justify-between gap-2 text-[12.5px] font-semibold tabular-nums">
    <span className={cx("tb-turn", you && !over && "tb-turn-on")}>
      <Stone kind="face" side={1} companionId={companionId} className="tb-turn-stone" /> You
      {left !== undefined && <b key={String(left)} className="tb-score">{left}</b>}
    </span>
    <span className={cx("tb-turn", !you && !over && "tb-turn-on")}>
      {right !== undefined && <b key={String(right)} className="tb-score">{right}</b>}
      {name} {hasStones(companionId) ? <Stone kind="face" side={2} companionId={companionId} className="tb-turn-stone" /> : <i className="tb-dot tb-dot-her" />}
    </span>
  </div>
);
