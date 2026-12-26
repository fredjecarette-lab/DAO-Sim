import React from "react";
import type { Companion } from "../../types/game";
import { Portrait } from "../companions/shared";
import { Panel, Seal } from "../ui";

/** Cards that are not urgent (an invitation, someone seeking you, a venture's trouble, a season's greeting, a found
 *  outfit piece, the ventures' deliveries) no longer open by themselves (owner, Dec 2026: too many pop-ups, too fast). They wait here, on the
 *  Abode, and open when tapped. */
export type QuietKind = "visit" | "call" | "trouble" | "season" | "outfit" | "parcels";

export interface WaitingItem {
  kind: QuietKind;
  label: string;
  c?: Companion | null;
  glyph?: string;
}

export const WaitingRow: React.FC<{ items: WaitingItem[]; onOpen: (kind: QuietKind) => void }> = ({ items, onOpen }) => {
  if (!items.length) return null;
  return (
    <Panel aria-label="Waiting for you" className="mb-3" padding="sm" animate>
      <p className="mb-2 font-heading text-[13px] font-bold text-ink">
        Waiting <span className="font-sans text-[12px] font-semibold text-ink-3">· {items.length}</span>
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <button
            key={it.kind}
            type="button"
            onClick={() => onOpen(it.kind)}
            className="pressable flex min-h-9 items-center gap-1.5 rounded-full border border-gold/40 bg-paper-2 py-1 pl-1 pr-3 text-[12.5px] font-semibold text-ink"
          >
            {it.c ? (
              <Portrait c={it.c} round className="h-7 w-7 ring-1 ring-gold/60" />
            ) : (
              <Seal glyph={it.glyph ?? "待"} tone="gold" size={26} />
            )}
            <span className="truncate">
              {it.c ? <span className="text-ink">{it.c.name.split(" ").slice(-2).join(" ")}</span> : null}
              {it.c ? <span className="text-ink-3"> · </span> : null}
              <span className={it.c ? "text-ink-2" : "text-ink"}>{it.label}</span>
            </span>
          </button>
        ))}
      </div>
    </Panel>
  );
};
