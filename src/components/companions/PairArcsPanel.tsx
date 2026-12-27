// Entwined Fates: questlines in which two companions' stories collide. One step at a time,
// each a scene with choices; steps rest a day between them so the arcs unfold over weeks.

import React, { useState } from "react";
import { sceneText } from "../ui/SceneText";
import type { Companion, GameState } from "../../types/game";
import type { PairArc } from "../../types/companionStory";
import { arcProgress, arcRestRemaining, choiceLockHint, choiceVisible, stepGaps, visibleArcs } from "../../data/pairArcs";
import { REALMS } from "../../data/gameData";
import { formatDuration } from "../../data/timedActions";
import { Button, FoldToggle, Panel, ScrollHeader, SmoothCollapse } from "../ui";
import { Collapse, PortraitPair, ReqChip, RomanceMark } from "./shared";
import { arcRomanceShift } from "../../game/interRomance";
import { Heart } from "lucide-react";
import { AboutScriptLink } from "../story/AboutScriptLink";
import { coupleKey, coupleShown } from "../../game/couples";
import { DaoImg } from "../DaoImg";
import { Lightbox, type LightboxPlate } from "../world/Lightbox";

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
        {sceneText(para, "text-ink-3")}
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
  // One arc open at a time (owner, Dec 2026: every arc's whole scene at once made a very long page). Until you
  // pick one, the first whose scene is ready opens, else the first; the rest show their titles.
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  // A woven pair's oil painting (game/couples.ts; the Concord's of the two until they have their own), opened full screen.
  const [plates, setPlates] = useState<LightboxPlate[] | null>(null);
  const [plateAt, setPlateAt] = useState(0);
  const readyOf = (arc: PairArc) => {
    const step = arc.steps[arcProgress(gameState, arc.id).step];
    return !!step && arcRestRemaining(gameState, arc, now) === 0 && stepGaps(gameState, arc, step).every((g) => g.met);
  };
  const openId = picked !== undefined ? picked : (open.find(({ arc }) => readyOf(arc)) ?? open[0])?.arc.id ?? null;
  const advance = (arcId: string, i: number) => {
    setPicked(arcId); // keep it open to show how the step turned out
    onAdvance(arcId, i);
  };
  if (list.length === 0) return null;

  return (
    <Panel>
      <ScrollHeader title="Entwined fates" meta={open.length > 0 ? `${open.length} unfolding` : undefined} right={<AboutScriptLink />} />
      {open.length === 0 && (
        <p className="text-[12.5px] text-ink-3">None unfolding now.</p>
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
          const isOpen = openId === arc.id;
          // A romance can still bloom (or end) in what is left of the story.
          const romantic = arc.steps.slice(p.step).some((st) => st.choices.some((ch) => arcRomanceShift(a, b, ch.romance)));
          return (
            <div key={arc.id} className="py-3 first:pt-0 last:pb-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setPicked(isOpen ? null : arc.id)}
                className="pressable flex w-full items-center gap-3 text-left"
              >
                <PortraitPair a={a} b={b} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-heading text-[15px] leading-snug text-ink">{arc.title}</span>
                  <span className="block truncate text-[11.5px] tabular-nums text-ink-3">
                    {KIND_LABEL[arc.kind]}
                    {romantic && <Heart aria-label="A romance can bloom" className="mx-1 inline-block h-3 w-3 -translate-y-px fill-current text-vermilion" />}
                    {" "}· step {p.step + 1}/{arc.steps.length}
                    {ready ? (
                      <span className="font-semibold text-vermilion"> · Ready</span>
                    ) : rest > 0 ? (
                      ` · next in ${formatDuration(rest)}`
                    ) : null}
                  </span>
                </span>
                <FoldToggle open={isOpen} />
              </button>
              <SmoothCollapse open={isOpen}>
              {isOpen && (
              <div className="pt-0.5">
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
                          onClick={() => advance(arc.id, i)}
                        >
                          <span className="flex w-full items-start gap-2">
                            <span className="min-w-0 flex-1">
                              {ch.req ? "✦ " : ""}
                              {ch.label}
                            </span>
                            <RomanceMark shift={arcRomanceShift(a, b, ch.romance)} className="mt-[3px]" />
                          </span>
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
              )}
              </SmoothCollapse>
            </div>
          );
        })}
      </div>
      {done.length > 0 && (
        <div className="mt-3 border-t border-[color:var(--hairline)] pt-2">
          <Collapse title={`Woven · ${done.length}`}>
            <ul className="space-y-2">
              {done.map(({ arc }) => {
                const key = coupleKey(arc.a, arc.b);
                const art = coupleShown(gameState, key, "mid")[0];
                const who = `${compMap.get(arc.a)?.name ?? ""} & ${compMap.get(arc.b)?.name ?? ""}`;
                return (
                  <li key={arc.id}>
                    {art && (
                      <button
                        type="button"
                        aria-label={`${who}, their painting`}
                        onClick={() => {
                          setPlateAt(0);
                          setPlates(coupleShown(gameState, key).map((imageUrl) => ({ title: who, subtitle: arc.title, imageUrl })));
                        }}
                        className="pressable mb-1.5 block aspect-[4/3] w-full overflow-hidden rounded-lg"
                      >
                        <DaoImg src={art} alt="" loading="lazy" className="h-full w-full object-cover" />
                      </button>
                    )}
                    <div className="text-[12.5px] font-bold text-ink">{arc.title}</div>
                    <p className="text-[12px] leading-relaxed text-ink-2">{arc.epilogue}</p>
                  </li>
                );
              })}
            </ul>
          </Collapse>
        </div>
      )}
      <Lightbox plates={plates} index={plateAt} onIndex={setPlateAt} onClose={() => setPlates(null)} />
    </Panel>
  );
};
