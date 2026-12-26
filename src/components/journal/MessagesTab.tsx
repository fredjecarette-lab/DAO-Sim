// Journal › Messages (game/inbox.ts): what arrives quietly instead of popping up. The court's word after a
// breakthrough, her dream's notes and a sovereign's letters from court, and the cards about something newly
// unlocked. Opening the tab marks everything read; what was new when you came in stays marked for this visit.
// What has been read leaves on its own after a while (game/inbox.ts INBOX_KEEP); Clear hints removes the notes
// about something newly open at once, keeping your companions' messages.
import React, { useEffect, useState } from "react";
import type { GameState } from "../../types/game";
import { EmptyState, Panel, ScrollHeader, Button, Seal, cx } from "../ui";
import { sceneText } from "../ui/SceneText";
import { personalize } from "../../game/playerName";
import { DISCOVERIES } from "../../data/discoveries";
import { openGuide } from "../../data/handbook";
import { Portrait } from "../companions/shared";
import { uncollected } from "../../game/inbox";
import { DeliveriesBlock } from "../companions/Deliveries";
import { useGameNav } from "../shell/navContext";

const when = (t: number) => new Date(t).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

export const MessagesTab: React.FC<{
  game: GameState;
  onMarkRead: () => void;
  onOpenCompanionPage?: (companionId: string) => void;
  onClearRead: () => void;
  /** Collect a venture's parcel (game/ventureReturns.ts). */
  onCollectParcel?: (id: string) => void;
  /** Collect every waiting parcel at once. */
  onCollectAllParcels?: () => void;
}> = ({ game, onMarkRead, onOpenCompanionPage, onClearRead, onCollectParcel, onCollectAllParcels }) => {
  // What was unread when the tab opened stays highlighted while you read.
  const [fresh] = useState(() => new Set((game.inbox ?? []).filter((m) => !m.read).map((m) => m.id)));
  const [wordFresh] = useState(() => Boolean(game.companionWord && !game.companionWord.seen));
  useEffect(() => {
    onMarkRead();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const byId = (id?: string) => game.companions.find((c) => c.id === id);
  const nav = useGameNav();
  // Venture parcels gather in one Deliveries block above (owner, Dec 2026: one row each made a huge list); once
  // collected they leave the list (her notes came as cards when they arrived).
  const items = (game.inbox ?? []).filter((m) => m.kind !== "parcel");
  const parcelsWaiting = (game.inbox ?? []).some(uncollected);
  const word = game.companionWord;

  if (!items.length && !word && !parcelsWaiting) {
    return (
      <Panel>
        <EmptyState glyph="信" title="No messages" />
      </Panel>
    );
  }

  return (
    <div className="space-y-4">
      {parcelsWaiting && onCollectAllParcels && <DeliveriesBlock game={game} onCollectAll={onCollectAllParcels} onCollect={onCollectParcel} />}
      {word && (
        <Panel className={cx(wordFresh && "border-l-4 border-vermilion")}>
          <ScrollHeader title="Your court's word" meta={when(word.at)} />
          <p className="text-[12.5px] leading-relaxed text-ink-2">
            {word.notes.length} {word.notes.length === 1 ? "companion wrote" : "companions wrote"} to you after your{" "}
            {word.event === "breakthrough"
              ? `breakthrough to ${word.realm}`
              : word.event === "breakthroughFailed"
              ? "attempt at a breakthrough"
              : word.event === "welcomeBack"
              ? "return"
              : "victory over the guardian"}
            .
          </p>
          {/* What each of them wrote, right here (it is only a message: no button to open it). */}
          <ul className="mt-2 divide-y divide-[color:var(--hairline)]">
            {word.notes.map((n) => {
              const c = byId(n.companionId);
              return (
                <li key={n.companionId} className="flex gap-2.5 py-2">
                  {c && <Portrait c={c} src={c.portraitUrl} alt={c.name} className="h-9 w-9 shrink-0 rounded-full" />}
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-bold text-ink">{c?.name ?? ""}</p>
                    <p className="text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(n.text), "text-ink-3")}</p>
                    {n.thought && <p className="mt-0.5 text-[12px] italic text-[#6a4a8a]">{personalize(n.thought)}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      {items.length > 0 && (
      <Panel>
        <ScrollHeader
          title="Messages"
          meta={`${items.length}`}
          right={
            // Only the hints (something newly open to you) are cleared; your companions' letters and notes stay.
            items.some((m) => m.kind === "discovery") ? (
              <Button variant="quiet" size="sm" onClick={onClearRead}>
                Clear hints
              </Button>
            ) : undefined
          }
        />
        <ul className="divide-y divide-[color:var(--hairline)]">
          {items.map((m) => {
            const c = byId(m.companionId);
            const d = m.discoveryId ? DISCOVERIES.find((x) => x.id === m.discoveryId) : undefined;
            const isNew = fresh.has(m.id);
            return (
              <li key={m.id} className={cx("flex gap-2.5 py-2.5", isNew && "-mx-2 rounded-md bg-vermilion/5 px-2")}>
                {c ? (
                  <Portrait c={c} src={c.portraitUrl} alt={c.name} className="h-11 w-11 shrink-0 rounded-full" />
                ) : m.petitionId ? (
                  <Seal glyph="朝" tone="vermilion" size={40} />
                ) : (
                  <Seal glyph={d?.glyph ?? "新"} tone={d?.tone ?? "gold"} size={40} />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="min-w-0 flex-1 truncate text-[13px] font-bold text-ink">
                      {c ? c.name : m.petitionId ? "Hall of the Sovereign" : d?.title ?? "Something new"}
                      {isNew && <span className="ml-1.5 text-[11px] font-bold uppercase tracking-wide text-vermilion">New</span>}
                    </p>
                    <span className="shrink-0 text-[11px] text-ink-3">{when(m.at)}</span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
                    {m.kind === "letter"
                        ? m.petitionId
                          ? "A grave case"
                          : "A letter from her court"
                        : m.kind === "note"
                          ? "A note"
                          : "Newly open to you"}
                  </p>
                  {m.text && <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(m.text), "text-ink-3")}</p>}
                  {!m.text && d && <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">{d.body}</p>}
                  {m.thought && <p className="mt-1 text-[12px] italic text-[#6a4a8a]">{personalize(m.thought)}</p>}
                  {(() => {
                    // A note about something newly open leads to it (the card that once did this no longer pops up).
                    const cta = d?.cta;
                    if (!cta) return null;
                    const companionId = cta.companion?.(game);
                    const go = companionId
                      ? onOpenCompanionPage && (() => onOpenCompanionPage(companionId))
                      : cta.guide
                        ? () => openGuide(cta.guide!)
                        : cta.tab && nav && (nav.canGo?.(cta.tab, cta.sub) ?? true)
                          ? () => nav.jump(cta.tab!, cta.sub)
                          : null;
                    return go ? (
                      <Button variant="quiet" size="sm" className="-ml-2 mt-0.5" onClick={go}>
                        {cta.label} ›
                      </Button>
                    ) : null;
                  })()}
                  {m.petitionId && nav && (nav.canGo?.("sect", "throne") ?? true) && (
                    <Button variant="quiet" size="sm" className="-ml-2 mt-0.5" onClick={() => nav.jump("sect", "throne")}>
                      To the hall ›
                    </Button>
                  )}
                  {c && onOpenCompanionPage && (
                    <Button variant="quiet" size="sm" className="-ml-2 mt-0.5" onClick={() => onOpenCompanionPage(c.id)}>
                      Go to {c.gender === "male" ? "him" : "her"}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>
      )}
    </div>
  );
};
