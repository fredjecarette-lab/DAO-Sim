import React, { useEffect, useRef, useState } from "react";
import { STORY_FLAG_META, getFlagDisplayName } from "../../data/gameData";
import type { Companion, GameState, SectPulseChoice, SectPulseEvent } from "../../types/game";
import { Button, EmptyState, FoldToggle, Panel, ScrollHeader } from "../ui";
import { Collapse, PortraitPair, PulseEventView, RomanceLadder, TapClamp } from "./shared";
import { useSleek } from "../../utils/uiStyle";
import { ReignTalesPanel } from "../reign/ReignTalesPanel";
import { PairArcsPanel } from "./PairArcsPanel";
import { SOCIAL_PACING } from "../../game/socialClock";
import { arcProgress, arcRestRemaining, stepGaps, visibleArcs } from "../../data/pairArcs";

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

/** A romance's place on the ladder (Court bonds names it Secret Crush, Courting or Lovers). */
const LADDER: Record<string, number> = { "Secret Crush": 0, Courting: 1, Lovers: 2 };

/** The kinds of bond in the order they are shown: romances first, the many quiet sisterhoods last. */
const KIND_ORDER = ["Lovers", "Courting", "Secret Crush", "Pillow-Sisters", "Harem Rivals", "Court Sisters"];

const pairKey = (a: string, b: string) => [a, b].sort().join("_");

/**
 * Court bonds by kind; `shared` is the note when every pair of that kind has the same one. A pair whose entwined
 * fate has a scene ready leads its kind, and that kind leads the list; then the closest pairs.
 */
const groupPairs = (pairs: CourtPair[], ready: Set<string>) => {
  const groups: { status: string; list: CourtPair[]; shared: string | null; ready: number }[] = [];
  for (const pair of pairs) {
    const g = groups.find((x) => x.status === pair.status);
    if (g) g.list.push(pair);
    else groups.push({ status: pair.status, list: [pair], shared: null, ready: 0 });
  }
  const isReady = (p: CourtPair) => ready.has(pairKey(p.a.id, p.b.id));
  for (const g of groups) {
    g.shared = g.list.every((x) => x.note === g.list[0].note) ? g.list[0].note : null;
    g.list.sort((x, y) => Number(isReady(y)) - Number(isReady(x)) || y.a.affection + y.b.affection - (x.a.affection + x.b.affection));
    g.ready = g.list.filter(isReady).length;
  }
  const rank = (st: string) => (KIND_ORDER.includes(st) ? KIND_ORDER.indexOf(st) : KIND_ORDER.length);
  return groups.sort((x, y) => Number(y.ready > 0) - Number(x.ready > 0) || rank(x.status) - rank(y.status));
};

/** A kind of bond opens by itself when it is short; long ones wait folded behind their header (91 rows unfolded). */
const OPEN_UP_TO = 4;

/** Living Pulse: autonomous courtyard scenes, court bonds and recorded story flags. */
export const PulseTab: React.FC<PulseTabProps> = ({ gameState, events, pairs, compMap, onGenerate, onResolve, onAdvanceArc }) => {
  const waiting = events.filter((e) => !e.resolved).length;
  // Pairs whose entwined fate has its next scene ready now.
  const readyPairs = new Set(
    visibleArcs(gameState)
      .filter(({ arc, status }) => {
        if (status === "done") return false;
        const step = arc.steps[arcProgress(gameState, arc.id).step];
        return !!step && arcRestRemaining(gameState, arc) === 0 && stepGaps(gameState, arc, step).every((g) => g.met);
      })
      .map(({ arc }) => pairKey(arc.a, arc.b))
  );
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
      <ReignTalesPanel game={gameState} />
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
            body={gameState.companions.filter((c) => c.recruited && !c.staysInDomain).length < 2 ? "Needs two companions." : "Observe to see who crosses paths."}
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
            None yet
          </p>
        ) : (
          // Grouped by kind of bond, its note said once when every pair shares it (owner, Dec 2026: the same
          // "Court Sisters" line six times over).
          <div className="divide-y divide-[color:var(--hairline)]">
            {groupPairs(pairs, readyPairs).map(({ status, list, shared, ready }) => (
              <details key={status} className="group" open={list.length <= OPEN_UP_TO}>
                <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
                  <span className={`text-[12.5px] font-bold ${PAIR_TONE[status] ?? "text-ink-2"}`}>{status}</span>
                  <span className="text-[11.5px] tabular-nums text-ink-3">{list.length}</span>
                  {ready > 0 && <span className="text-[11.5px] font-semibold text-vermilion">· {ready} ready</span>}
                  <span className="flex-1" />
                  <FoldToggle size="sm" />
                </summary>
                {shared &&
                  (sleek ? (
                    <TapClamp lines={1} className="text-[12px] leading-relaxed text-ink-3">{shared}</TapClamp>
                  ) : (
                    <p className="text-[12px] leading-relaxed text-ink-3">{shared}</p>
                  ))}
                <ul className="mt-1 divide-y divide-[color:var(--hairline)] pb-1">
                  {list.map((pair) => (
                    <li key={`${pair.a.id}-${pair.b.id}`} className="flex items-center gap-3 py-2">
                      <PortraitPair a={pair.a} b={pair.b} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-semibold leading-snug text-ink">
                          {pair.a.name} &amp; {pair.b.name}
                        </div>
                        {!shared &&
                          (sleek ? (
                            <TapClamp lines={1} className="text-[12px] leading-relaxed text-ink-3">{pair.note}</TapClamp>
                          ) : (
                            <p className="text-[12px] leading-relaxed text-ink-3">{pair.note}</p>
                          ))}
                      </div>
                      {readyPairs.has(pairKey(pair.a.id, pair.b.id)) && (
                        <span className="shrink-0 text-[11px] font-semibold text-vermilion">Ready</span>
                      )}
                      {pair.status in LADDER && <RomanceLadder stage={LADDER[pair.status]} />}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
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
