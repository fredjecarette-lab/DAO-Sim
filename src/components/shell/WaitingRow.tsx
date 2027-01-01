import React from "react";
import type { Companion } from "../../types/game";
import { Portrait } from "../companions/shared";
import { Panel, cx } from "../ui";

/** Cards that are not urgent (an invitation, someone seeking you, a venture's trouble, a season's greeting, a found
 *  outfit piece, the ventures' deliveries) no longer open by themselves (owner, Dec 2026: too many pop-ups, too fast). They wait here, on the
 *  Abode, and open when tapped. */
export type QuietKind = "visit" | "call" | "trouble" | "season" | "outfit" | "parcels" | "threat" | "festival" | "eve" | "word" | "note";

export interface WaitingItem {
  kind: QuietKind;
  label: string;
  c?: Companion | null;
  glyph?: string;
  /** Vermilion for something with a clock on it (a threat under your shadow). */
  urgent?: boolean;
  /** Opens its own window (a threat, the festival, the Word of you); the rest open through quietOpen. */
  onTap?: () => void;
}

export const WaitingRow: React.FC<{ items: WaitingItem[]; onOpen: (kind: QuietKind) => void; children?: React.ReactNode }> = ({ items, onOpen, children }) => {
  if (!items.length) return <>{children}</>;
  return (
    <Panel aria-label="Waiting for you" className="waiting-block mb-4" animate>
      <p className="mb-3 font-heading text-[13px] font-bold text-ink">
        Waiting <span className="font-sans text-[12px] font-semibold text-ink-3">· {items.length}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <button
            key={it.kind}
            type="button"
            onClick={() => (it.onTap ? it.onTap() : onOpen(it.kind))}
            className={cx(
              "pressable flex min-h-10 items-center gap-1.5 rounded-full bg-[color:var(--sleek-well,var(--paper-2))] py-1 pl-1 pr-3.5 text-[12.5px] font-semibold text-ink",
              it.urgent && "ring-1 ring-vermilion/50"
            )}
          >
            {it.c ? (
              <Portrait c={it.c} round className="h-7 w-7 ring-1 ring-gold/60" />
            ) : (
              // A round seal in a round chip (a square seal in a pill read as a square in a circle).
              <span
                aria-hidden="true"
                className={cx(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full font-heading text-[14px] font-bold text-white",
                  it.urgent ? "bg-vermilion" : "bg-gold"
                )}
              >
                {it.glyph ?? "待"}
              </span>
            )}
            <span className="truncate">
              {it.c ? <span className="text-ink">{it.c.name.split(" ").slice(-2).join(" ")}</span> : null}
              {it.c ? <span className="text-ink-3"> · </span> : null}
              <span className={it.c ? "text-ink-2" : "text-ink"}>{it.label}</span>
            </span>
          </button>
        ))}
      </div>
      {/* The next step, as a line of the same block (owner, 1 Jan 2027: “don’t overwhelm”). */}
      {children}
    </Panel>
  );
};
