import React, { useEffect, useRef, useState } from "react";
import { STORY_FLAG_META, getFlagDisplayName } from "../../data/gameData";
import type { Companion, GameState, SectPulseChoice, SectPulseEvent } from "../../types/game";
import { Button, EmptyState, Panel, ScrollHeader } from "../ui";
import { Collapse, PortraitPair, PulseEventView, TapClamp } from "./shared";
import { useSleek } from "../../utils/uiStyle";
import { PairArcsPanel } from "./PairArcsPanel";
import { SOCIAL_PACING } from "../../game/socialClock";

export interface CourtPair {
  a: Companion;
  b: Companion;
  note: string;
  status: string;
}

interface PulseTabProps {
  gameState: GameState;
  events: SectPulseEvent[];
  pairs: CourtPair[];
  compMap: Map<string, Companion>;
  onGenerate: () => void;
  onResolve: (eventId: string, choice: SectPulseChoice) => void;
  onAdvanceArc?: (arcId: string, choiceIdx: number) => void;
}

const PAIR_TONE: Record<string, string> = {
  "Pillow-Sisters": "text-[#593b8b]",
  Lovers: "text-[#593b8b]",
  Courting: "text-vermilion",
  "Secret Crush": "text-[#8a6418]",
  "Harem Rivals": "text-vermilion",
  "Court Sisters": "text-jade",
};

/** Living Pulse: autonomous courtyard scenes, court bonds and recorded story flags. */
export const PulseTab: React.FC<PulseTabProps> = ({ gameState, events, pairs, compMap, onGenerate, onResolve, onAdvanceArc }) => {
  const waiting = events.filter((e) => !e.resolved).length;
  // A scene you just answered stays open in place, showing how it turned out, until you leave the tab
  // (it used to fold away at once, so the outcome had to be dug out of "Earlier scenes").
  const [justAnswered, setJustAnswered] = useState<string[]>([]);
  const sleek = useSleek();
  const resolve = (id: string, choice: SectPulseChoice) => {
    setJustAnswered((prev) => [...prev, id]);
    onResolve(id, choice);
  };
  const isOpen = (e: (typeof events)[number]) => !e.resolved || justAnswered.includes(e.id);
  // If Observe finds nothing new, say so instead of silently doing nothing.
  const [quiet, setQuiet] = useState<false | "quiet" | "waiting">(false);
  const pending = useRef<string | null>(null);
  // A new scene arrived: not quiet.
  useEffect(() => {
    if (pending.current !== null && (events[0]?.id ?? "") !== pending.current) pending.current = null;
  }, [events]);
  const observe = () => {
    if (waiting >= SOCIAL_PACING.maxWaitingWhispers) return setQuiet("waiting");
    setQuiet(false);
    pending.current = events[0]?.id ?? "";
    onGenerate();
    window.setTimeout(() => {
      if (pending.current !== null) setQuiet("quiet");
      pending.current = null;
    }, 400);
  };
  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader
          title="Living Pulse"
          meta={waiting > 0 ? `${waiting} waiting` : undefined}
          right={
            <Button variant={sleek ? "ghost" : "primary"} size="sm" className={sleek ? "!text-vermilion" : undefined} onClick={observe}>
              Observe
            </Button>
          }
        />
        {quiet && (
          <p className="mb-3 rounded-md bg-paper-4 px-3 py-2.5 text-[12.5px] leading-relaxed text-ink-3">
            {quiet === "waiting"
              ? "Answer a waiting scene first."
              : "All quiet for now. New days and closer bonds bring more."}
          </p>
        )}
        {events.length === 0 ? (
          <EmptyState
            glyph="靜"
            title="The courtyard is quiet"
            body="Recruit companions, then Observe."
          />
        ) : (
          <>
            {/* Waiting scenes up front; answered ones fold away so the feed never grows long. */}
            {events.some(isOpen) ? (
              <div className="divide-y divide-[color:var(--hairline)]">
                {events.filter(isOpen).map((ev) => (
                  <PulseEventView key={ev.id} ev={ev} compMap={compMap} onResolve={resolve} />
                ))}
              </div>
            ) : (
              <p className="text-[12.5px] leading-relaxed text-ink-3">Nothing waiting.</p>
            )}
            {events.some((e) => e.resolved && !justAnswered.includes(e.id)) && (
              <div className="mt-3 border-t border-[color:var(--hairline)] pt-2">
                <Collapse title="Earlier scenes" meta={events.filter((e) => e.resolved && !justAnswered.includes(e.id)).length}>
                  <div className="divide-y divide-[color:var(--hairline)]">
                    {events
                      .filter((e) => e.resolved && !justAnswered.includes(e.id))
                      .map((ev) => (
                        <PulseEventView key={ev.id} ev={ev} compMap={compMap} onResolve={onResolve} />
                      ))}
                  </div>
                </Collapse>
              </div>
            )}
          </>
        )}
      </Panel>

      {onAdvanceArc && <PairArcsPanel gameState={gameState} compMap={compMap} onAdvance={onAdvanceArc} />}

      <Panel>
        <ScrollHeader title="Court bonds" meta={pairs.length || undefined} />
        {pairs.length === 0 ? (
          <p className="text-[12.5px] text-ink-3">
            None yet. They form as more ladies join.
          </p>
        ) : (
          <ul className="divide-y divide-[color:var(--hairline)]">
            {pairs.map((pair, i) => (
              <li key={i} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <PortraitPair a={pair.a} b={pair.b} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold leading-snug text-ink">
                    {pair.a.name} &amp; {pair.b.name}
                  </div>
                  <div className={`text-[11px] font-bold ${PAIR_TONE[pair.status] ?? "text-ink-2"}`}>{pair.status}</div>
                  {sleek ? (
                    <TapClamp lines={1} className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{pair.note}</TapClamp>
                  ) : (
                    <p className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{pair.note}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel padding="sm">
        <Collapse title="Turning points" meta={gameState.storyFlags.length}>
          {gameState.storyFlags.length === 0 ? (
            <p className="text-[12.5px] leading-relaxed text-ink-3">
              None yet.
            </p>
          ) : (
            <ul className="divide-y divide-[color:var(--hairline)]">
              {gameState.storyFlags.map((flag) => (
                <li key={flag} className="py-2">
                  <div className="text-[13px] font-semibold text-ink">{getFlagDisplayName(flag)}</div>
                  {STORY_FLAG_META[flag]?.desc && (
                    sleek ? (
                      <TapClamp lines={1} className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{STORY_FLAG_META[flag].desc}</TapClamp>
                    ) : (
                      <p className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{STORY_FLAG_META[flag].desc}</p>
                    )
                  )}
                </li>
              ))}
            </ul>
          )}
        </Collapse>
      </Panel>
    </div>
  );
};
