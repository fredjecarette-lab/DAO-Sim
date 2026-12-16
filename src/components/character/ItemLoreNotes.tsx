// An item's lore beyond its description: notes II and III, opened by how many of it you have gathered, made or
// found (game/itemTally.ts). Notes just opened glow softly once; the next locked one shows its count.

import React from "react";
import type { GameState } from "../../types/game";
import { itemLoreView, type LoreKind } from "../../game/itemTally";
import { formatNum } from "../../utils/formatNum";
import { Seal, cx } from "../ui";

const NUMERAL = ["II", "III"];
const GLYPH = ["二", "三"];

export const ItemLoreNotes: React.FC<{ game: GameState; lore: { kind: LoreKind; id: string }; readAt: number }> = ({ game, lore, readAt }) => {
  const v = itemLoreView(game, lore.kind, lore.id);
  if (!v) return null;
  return (
    <div className="mt-4 border-t border-[color:var(--hairline)] pt-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Lore</span>
        <span className="text-[11px] tabular-nums text-ink-3">{v.tier + 1}/3</span>
      </div>
      <div className="space-y-2">
        {v.notes.map((note, i) => (
          <p key={i} className={cx("flex items-start gap-2 rounded-md", i + 1 > readAt && "lore-fresh -mx-2 px-2 py-1.5")}>
            <Seal glyph={GLYPH[i]} tone="gold" size={20} className="mt-0.5 shrink-0" label={`Note ${NUMERAL[i]}`} />
            <span className="text-[12.5px] italic leading-relaxed text-ink-2">{note}</span>
          </p>
        ))}
        {v.next && (
          <div className="flex items-center gap-2 opacity-75">
            <Seal glyph={GLYPH[v.tier]} tone="muted" size={20} className="shrink-0" label={`Note ${NUMERAL[v.tier]}`} />
            <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
              <span
                className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gold/70"
                style={{ transform: `scaleX(${Math.min(1, v.next.have / v.next.need)})` }}
              />
            </span>
            <span className="text-[11px] tabular-nums text-ink-3">
              {formatNum(v.next.have)}/{formatNum(v.next.need)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
