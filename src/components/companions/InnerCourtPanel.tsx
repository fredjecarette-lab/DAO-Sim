import React, { useState } from "react";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import type { Companion, SectPulseEvent } from "../../types/game";
import { Button, FoldToggle, InkIcon, Panel, Seal } from "../ui";
import { Portrait, PortraitPair } from "./shared";
import { useSleek } from "../../utils/uiStyle";

interface InnerCourtPanelProps {
  ladiesCount: number;
  favorite: Companion | null;
  unread: Companion[];
  latestEvent: SectPulseEvent | null;
  compMap: Map<string, Companion>;
  onOpenChat: (companionId: string) => void;
  onListenIn: () => void;
  onOpenPulse: () => void;
  /** One line about the household for the folded row (HouseholdPanel's householdSummary). */
  household?: { text: string; waiting: boolean } | null;
  /** The Sovereign's household, drawn as the panel's last section. */
  children?: React.ReactNode;
}

const OPEN_KEY = "fated-dao:inner-court-open";

/**
 * Roster header: Crowned Favourite, companions seeking you, the latest overheard court scene and the household.
 * Folded to one line by default ("Inner Court · No favourite · 3 ladies"): the consort choice is a big decision,
 * not something to brush past on the way to the companions.
 */
export const InnerCourtPanel: React.FC<InnerCourtPanelProps> = ({
  ladiesCount,
  favorite,
  unread,
  latestEvent,
  compMap,
  onOpenChat,
  onListenIn,
  onOpenPulse,
  household,
  children,
}) => {
  const sleek = useSleek();
  const [open, setOpenRaw] = useState(() => {
    try {
      return localStorage.getItem(OPEN_KEY) === "1";
    } catch {
      return false;
    }
  });
  const setOpen = (v: boolean) => {
    setOpenRaw(v);
    try {
      localStorage.setItem(OPEN_KEY, v ? "1" : "0");
    } catch {
      /* not remembered */
    }
  };
  const pulseWaiting = Boolean(latestEvent && !latestEvent.resolved);
  const waiting = unread.length > 0 || pulseWaiting || Boolean(household?.waiting);
  const summary = [
    favorite ? `${favorite.name} crowned` : "No favourite",
    ladiesCount > 0 ? `${ladiesCount} ${ladiesCount === 1 ? "lady" : "ladies"}` : null,
    household?.text ?? null,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
  <Panel animate padding="sm">
    <button
      type="button"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      className="pressable flex w-full items-center gap-3 text-left"
    >
      {favorite ? (
        <Portrait c={favorite} round className="h-[30px] w-[30px] border border-gold" />
      ) : (
        <Seal glyph="后" tone="muted" size={30} />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[15.5px] leading-snug text-ink">Inner Court</span>
        <span className="block truncate text-[12px] font-semibold leading-snug text-ink-2">{summary}</span>
      </span>
      {waiting && <span className="h-2 w-2 shrink-0 rounded-full bg-vermilion" aria-label="Something waits" />}
      <FoldToggle open={open} />
    </button>
    <SmoothCollapse open={Boolean(open)}>
    {open && (
    <div className="pt-3">
    <div className="mb-2 flex justify-end">
      <Button variant="quiet" size="sm" onClick={onListenIn} className="-my-2">
        Listen in ›
      </Button>
    </div>
    <div className="flex items-center gap-3">
      {favorite ? (
        <Portrait c={favorite} className="h-12 w-12 border-2 border-gold" />
      ) : (
        <Seal glyph="后" tone="muted" size={40} />
      )}
      <div className="min-w-0 flex-1">
        {favorite ? (
          <>
            <div className="co-label text-[11px] font-bold uppercase tracking-[0.1em] text-gold">Crowned Favourite</div>
            <div className="truncate font-heading text-[15px] font-bold text-ink">{favorite.name}</div>
            <div className="text-[11.5px] font-semibold leading-snug tabular-nums text-jade">
              +16% Qi · +85 Power · +0.8 Stones/s
            </div>
          </>
        ) : (
          <>
            <div className="text-[13px] font-semibold text-ink">No favourite crowned</div>
            <div className="text-[11.5px] leading-snug text-ink-3">
              Crown one from her page · +16% Qi · +85 Power
            </div>
          </>
        )}
      </div>
      {favorite && (
        <Button variant={sleek ? "ghost" : "gold"} size="sm" className={sleek ? "!text-gold" : undefined} onClick={() => onOpenChat(favorite.id)}>
          Visit
        </Button>
      )}
    </div>

    {unread.length > 0 && (
      <div className="mt-3 border-t border-[color:var(--hairline)] pt-2.5">
        <div className="co-label mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">
          Seeking you · {unread.length}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {unread.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpenChat(c.id)}
              className="pressable flex min-h-[44px] items-center gap-2 rounded-full border border-vermilion/35 bg-paper-4 py-1 pl-1 pr-3 text-[12.5px] font-semibold text-ink"
            >
              <Portrait c={c} round className="h-8 w-8" />
              <span className="truncate">{c.name}</span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    )}

    {latestEvent && (
      <button
        type="button"
        onClick={onOpenPulse}
        className="pressable mt-3 flex w-full items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2.5 text-left"
      >
        <PortraitPair a={compMap.get(latestEvent.actorId)} b={compMap.get(latestEvent.targetId)} className="h-8 w-8" />
        <span className="min-w-0 flex-1">
          <span className="co-label block text-[11px] font-bold uppercase tracking-[0.1em] text-[#593b8b]">
            Overheard · Day {latestEvent.day}
          </span>
          <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{latestEvent.title}</span>
        </span>
        {!latestEvent.resolved && (
          <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[11px] font-bold text-[#fffaf2]">
            Respond
          </span>
        )}
        <InkIcon name="chevronRight" size={18} className="shrink-0 text-ink-3" />
      </button>
    )}

    {children}
    </div>
    )}
    </SmoothCollapse>
  </Panel>
  );
};
