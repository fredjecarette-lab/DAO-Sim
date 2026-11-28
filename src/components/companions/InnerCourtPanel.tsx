import React from "react";
import type { Companion, SectPulseEvent } from "../../types/game";
import { Button, InkIcon, Panel, ScrollHeader, Seal } from "../ui";
import { Portrait, PortraitPair } from "./shared";

interface InnerCourtPanelProps {
  ladiesCount: number;
  favorite: Companion | null;
  unread: Companion[];
  latestEvent: SectPulseEvent | null;
  compMap: Map<string, Companion>;
  onOpenChat: (companionId: string) => void;
  onListenIn: () => void;
  onOpenPulse: () => void;
  /** The Sovereign's household, drawn as the panel's last section. */
  children?: React.ReactNode;
}

/** Roster header: Crowned Favorite, companions seeking you, and the latest overheard court scene. */
export const InnerCourtPanel: React.FC<InnerCourtPanelProps> = ({
  ladiesCount,
  favorite,
  unread,
  latestEvent,
  compMap,
  onOpenChat,
  onListenIn,
  onOpenPulse,
  children,
}) => (
  <Panel animate>
    <ScrollHeader
      title="Inner Court"
      meta={ladiesCount > 0 ? `${ladiesCount} ${ladiesCount === 1 ? "lady" : "ladies"}` : undefined}
      right={
        <Button variant="quiet" size="sm" onClick={onListenIn}>
          Listen in
        </Button>
      }
    />

    <div className="flex items-center gap-3">
      {favorite ? (
        <Portrait c={favorite} className="h-12 w-12 border-2 border-gold" />
      ) : (
        <Seal glyph="后" tone="muted" size={40} />
      )}
      <div className="min-w-0 flex-1">
        {favorite ? (
          <>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-gold">Crowned Favourite</div>
            <div className="truncate font-heading text-[15px] font-bold text-ink">{favorite.name}</div>
            <div className="text-[11.5px] font-semibold leading-snug tabular-nums text-jade">
              +16% Qi · +85 Power · +0.8 Stones/s
            </div>
          </>
        ) : (
          <>
            <div className="text-[13px] font-semibold text-ink">No favourite crowned</div>
            <div className="text-[11.5px] leading-snug text-ink-3">
              Crown a lady from her profile: +16% Qi, +85 Power.
            </div>
          </>
        )}
      </div>
      {favorite && (
        <Button variant="gold" size="sm" onClick={() => onOpenChat(favorite.id)}>
          Visit
        </Button>
      )}
    </div>

    {unread.length > 0 && (
      <div className="mt-3 border-t border-[color:var(--hairline)] pt-2.5">
        <div className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-vermilion">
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
          <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#593b8b]">
            Overheard · Day {latestEvent.day}
          </span>
          <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{latestEvent.title}</span>
        </span>
        {!latestEvent.resolved && (
          <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[10.5px] font-bold text-[#fffaf2]">
            Respond
          </span>
        )}
        <InkIcon name="chevronRight" size={18} className="shrink-0 text-ink-3" />
      </button>
    )}

    {children}
  </Panel>
);
