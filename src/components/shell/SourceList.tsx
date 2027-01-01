// Where an item comes from (data/itemSources.ts), each place a row that takes you there. Drawn in the item sheet
// (character/ItemInfoSheet.tsx) and the Archive's Collection.
import React from "react";
import { ChevronRight } from "lucide-react";
import type { ItemSource } from "../../data/itemSources";
import { useGameNav } from "./navContext";

/** Raised when a row sends you somewhere, so a finder or sheet under the item sheet can close too. */
export const ITEM_GO_EVENT = "dao:item-go";

export const SourceList: React.FC<{ sources: ItemSource[]; title?: string; onGo?: () => void }> = ({ sources, title = "Where to get it", onGo }) => {
  const nav = useGameNav();
  if (!sources.length) return null;
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">{title}</p>
      <ul className="divide-y divide-[color:var(--hairline)]">
        {sources.map((s) => {
          const go = Boolean(s.tab && nav && (nav.canGo?.(s.tab, s.sub) ?? true));
          const later = Boolean(s.tab && nav && !go);
          return (
            <li key={s.text}>
              <button
                type="button"
                disabled={!go}
                onClick={() => {
                  if (!s.tab || !nav) return;
                  onGo?.();
                  window.dispatchEvent(new Event(ITEM_GO_EVENT));
                  nav.jump(s.tab, s.sub);
                }}
                className="pressable flex min-h-[48px] w-full items-center gap-2 py-2 text-left disabled:opacity-100"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] leading-snug text-ink">{s.text}</span>
                  {s.need && <span className="mt-0.5 block text-[11.5px] text-ink-3">{s.need}</span>}
                </span>
                {later && <span className="shrink-0 text-[12px] font-semibold text-ink-3">Not yet</span>}
                {go && (
                  <span className="flex shrink-0 items-center text-[12px] font-semibold cta-link text-vermilion">
                    {s.cta ?? "Go"}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
