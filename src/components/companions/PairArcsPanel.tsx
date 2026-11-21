// Entwined Fates: questlines in which two companions' stories collide. One step at a time,
// each a scene with choices; steps rest a day between them so the arcs unfold over weeks.

import React from "react";
import type { Companion, GameState } from "../../types/game";
import type { PairArc } from "../../types/companionStory";
import { arcProgress, arcRestRemaining, choiceLockHint, choiceVisible, stepGaps, visibleArcs } from "../../data/pairArcs";
import { REALMS } from "../../data/gameData";
import { formatDuration } from "../../data/timedActions";
import { Button, Panel, ScrollHeader } from "../ui";
import { Collapse, PortraitPair, ReqChip } from "./shared";

const KIND_LABEL: Record<PairArc["kind"], string> = {
  rivals: "Rivals",
  sisters: "Sisters",
  lovers: "Lovers",
  friends: "Friends",
  mentor: "Mentor & student",
  brothers: "Brothers",
  comrades: "Comrades",
  enemies: "Enemies",
};

/** Renders *actions* in italics, paragraph per blank line. */
const Prose: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <div className={className}>
    {text.split(/\n\n+/).map((para, i) => (
      <p key={i} className="mt-1.5 first:mt-0 text-[13px] leading-relaxed text-ink-2">
        {para.split(/(\*[^*]+\*)/g).map((seg, j) =>
          seg.startsWith("*") && seg.endsWith("*") ? (
            <em key={j} className="text-ink-3">
              {seg.slice(1, -1)}
            </em>
          ) : (
            <React.Fragment key={j}>{seg}</React.Fragment>
          )
        )}
      </p>
    ))}
  </div>
);

export const PairArcsPanel: React.FC<{
  gameState: GameState;
  compMap: Map<string, Companion>;
  onAdvance: (arcId: string, choiceIdx: number) => void;
  /** Only arcs involving this companion (profile view). */
  onlyFor?: string;
}> = ({ gameState, compMap, onAdvance, onlyFor }) => {
  const now = Date.now();
  const list = visibleArcs(gameState).filter(({ arc }) => !onlyFor || arc.a === onlyFor || arc.b === onlyFor);
  const open = list.filter((x) => x.status !== "done");
  const done = list.filter((x) => x.status === "done");
  if (list.length === 0) return null;

  return (
    <Panel>
      <ScrollHeader title="Entwined fates" meta={open.length > 0 ? `${open.length} unfolding` : undefined} />
      {open.length === 0 && (
        <p className="text-[12.5px] text-ink-3">No story is weaving between your companions right now. Grow closer to them and new ones will begin.</p>
      )}
      <div className="divide-y divide-[color:var(--hairline)]">
        {open.map(({ arc }) => {
          const a = compMap.get(arc.a);
          const b = compMap.get(arc.b);
          const p = arcProgress(gameState, arc.id);
          const step = arc.steps[p.step];
          if (!a || !b || !step) return null;
          const rest = arcRestRemaining(gameState, arc, now);
          const gaps = stepGaps(gameState, arc, step);
          const ready = rest === 0 && gaps.every((g) => g.met);
          return (
            <div key={arc.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <PortraitPair a={a} b={b} />
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-[15px] leading-snug text-ink">{arc.title}</div>
                  <div className="text-[11.5px] text-ink-3">
                    {KIND_LABEL[arc.kind]} · step {p.step + 1}/{arc.steps.length}
                  </div>
                </div>
              </div>
              {p.step === 0 && <p className="mt-2 text-[12.5px] italic leading-relaxed text-ink-2">{arc.summary}</p>}
              {p.lastOutcome && p.step > 0 && (
                <p className="mt-2 border-l-2 border-jade/50 pl-2.5 text-[12px] leading-relaxed text-ink-3">{p.lastOutcome}</p>
              )}
              <div className="mt-2 font-semibold text-[13px] text-ink">{step.title}</div>
              {!ready ? (
                <>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-2">{step.hook}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {rest > 0 && <ReqChip label={`Next in ${formatDuration(rest)}`} met={false} />}
                    {gaps.map((g) => (
                      <ReqChip key={g.label} label={g.label} met={g.met} />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <Prose text={step.scene} className="mt-1" />
                  <div className="mt-3 space-y-2">
                    {step.choices.map((ch, i) =>
                      choiceVisible(gameState, arc, ch) ? (
                        <Button
                          key={i}
                          variant={ch.req ? "gold" : "ghost"}
                          block
                          size="sm"
                          className="!h-auto !min-h-[40px] whitespace-normal py-2 text-left"
                          onClick={() => onAdvance(arc.id, i)}
                        >
                          {ch.req ? "✦ " : ""}
                          {ch.label}
                        </Button>
                      ) : choiceLockHint(gameState, arc, ch, (i) => REALMS[i]?.name ?? "a higher realm") ? (
                        <Button key={i} variant="ghost" block size="sm" disabled className="!h-auto !min-h-[40px] whitespace-normal py-2 text-left opacity-60">
                          {"✦ "}
                          {ch.label} · {choiceLockHint(gameState, arc, ch, (i) => REALMS[i]?.name ?? "a higher realm")}
                        </Button>
                      ) : null
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      {done.length > 0 && (
        <div className="mt-3 border-t border-[color:var(--hairline)] pt-2">
          <Collapse title={`Woven · ${done.length}`}>
            <ul className="space-y-2">
              {done.map(({ arc }) => (
                <li key={arc.id}>
                  <div className="text-[12.5px] font-bold text-ink">{arc.title}</div>
                  <p className="text-[12px] leading-relaxed text-ink-2">{arc.epilogue}</p>
                </li>
              ))}
            </ul>
          </Collapse>
        </div>
      )}
    </Panel>
  );
};
