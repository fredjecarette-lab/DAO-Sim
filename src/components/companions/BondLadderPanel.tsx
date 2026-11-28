import React from "react";
import type { Companion, MilestoneSceneDef } from "../../types/game";
import { getCompanionPack } from "../../data/companions";
import { bondEntry, bondRung, perkLabel, perkSteps } from "../../game/bondLadder";
import { Button, Panel, ScrollHeader, Seal, cx } from "../ui";
import { Collapse, ReqChip } from "./shared";

/**
 * Her bond scenes, one list (playtest: the ladder sat under Bond and the scenes under History): her five
 * milestone scenes as five rungs, the next one with what it still needs or the button to share it, each
 * shared one with Replay, and the signature gift that grows with the bond and the keepsake at the top.
 */
export const BondLadderPanel: React.FC<{
  c: Companion;
  /** The next scene: whether it can be shared now, what it still needs, and how to share it. */
  next?: { id: string; met: boolean; gaps: string[]; label: string; onShare?: () => void; ascend?: boolean } | null;
  onReplay?: (m: MilestoneSceneDef) => void;
  /** Her scenes as the game defines them (for replay), by id. */
  scenes?: MilestoneSceneDef[];
  /** All shared: fold the list away (the dream and tale come first then). */
  folded?: boolean;
}> = ({ c, next, onReplay, scenes, folded }) => {
  const entry = bondEntry(c.id);
  const milestones = (getCompanionPack(c.id)?.milestones ?? []).slice().sort((a, b) => a.stageNum - b.stageNum);
  if (!entry || milestones.length === 0) return null;
  const rung = bondRung(c);
  const steps = perkSteps(rung);
  const done = new Set(c.completedMilestones ?? []);
  const they = c.gender === "male" ? "he" : "she";
  const byId = new Map((scenes ?? []).map((m) => [m.id, m]));

  const list = (
    <>
      <ol className="relative space-y-2.5 pl-1">
        {milestones.slice(0, 5).map((m, i) => {
          const reached = done.has(m.id);
          const isNext = !reached && i === rung;
          const scene = byId.get(m.id);
          return (
            <li key={m.id} className="flex items-start gap-2.5">
              <Seal glyph={reached ? "緣" : String(i + 1)} tone={reached ? "vermilion" : isNext ? "gold" : "muted"} size={26} stamp={reached} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-2">
                  <div className={cx("min-w-0 flex-1 text-[13px] font-bold leading-snug", reached ? "text-ink" : isNext ? "text-ink-2" : "text-ink-3")}>
                    {reached || (isNext && next?.met) ? m.title : isNext ? "Next" : `Rung ${i + 1}`}
                  </div>
                  {reached && onReplay && scene && (
                    <Button variant="quiet" size="sm" className="-my-1 shrink-0" onClick={() => onReplay(scene)}>
                      Replay
                    </Button>
                  )}
                </div>
                <p className={cx("text-[12px] leading-snug", reached ? "text-ink-3" : "italic text-ink-3")}>
                  {reached ? m.subtitle : entry.rungTeasers[i]}
                </p>
                {i === 1 && <p className="mt-0.5 text-[11px] font-semibold text-jade">Signature gift begins here</p>}
                {i === 4 && (
                  <p className={cx("mt-0.5 text-[11px] font-semibold", reached ? "text-[#8a6418]" : "text-ink-3")}>
                    Keepsake: {reached ? entry.keepsake.name : "?"}
                  </p>
                )}
                {isNext && next && next.id === m.id && (
                  next.met && next.onShare ? (
                    <Button fx={next.ascend ? "ascend" : "shimmer"} variant="primary" size="sm" block className="mt-2" onClick={next.onShare}>
                      {next.label}
                    </Button>
                  ) : next.gaps.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {next.gaps.map((g) => (
                        <ReqChip key={g} label={g} met={false} />
                      ))}
                    </div>
                  ) : null
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {/* A scene past the five rungs (a crowning): its own row. */}
      {next && !milestones.slice(0, 5).some((m) => m.id === next.id) && (
        <div className="mt-3 rounded-md bg-paper-4 p-3">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-vermilion">Next</div>
          <div className="mt-0.5 font-heading text-[15px] font-bold text-ink">{byId.get(next.id)?.title ?? "A new moment"}</div>
          {next.met && next.onShare ? (
            <Button fx={next.ascend ? "ascend" : "shimmer"} variant="primary" size="sm" block className="mt-2" onClick={next.onShare}>
              {next.label}
            </Button>
          ) : (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {next.gaps.map((g) => (
                <ReqChip key={g} label={g} met={false} />
              ))}
            </div>
          )}
        </div>
      )}

    </>
  );

  return (
    <Panel>
      {folded ? (
        <Collapse title="Bond scenes" meta={`${rung}/5 · all shared`}>
          {list}
        </Collapse>
      ) : (
        <>
          <ScrollHeader title="Bond scenes" meta={`${rung}/5`} />
          {list}
        </>
      )}
      <Collapse
        className="mt-2 border-t border-[color:var(--hairline)] pt-1"
        title={<span className="text-[13px]">{c.name}&apos;s gift to you</span>}
        meta={<span className={steps > 0 ? "text-jade" : undefined}>{steps > 0 ? perkLabel(entry.perk, rung) : "from rung 2"}</span>}
      >
        <p className="text-[12px] italic leading-snug text-ink-2">{entry.perkFlavour}</p>
        <p className="mt-1 text-[11px] text-ink-3">Grows with every rung, up to {perkLabel(entry.perk, 5)} at the top.</p>
        {rung >= 5 && (
          <p className="mt-2 border-t border-[color:var(--hairline)] pt-2 text-[12px] leading-snug text-ink-2">
            <span className="font-bold text-[#8a6418]">{entry.keepsake.name}.</span> {entry.keepsake.desc}
          </p>
        )}
        {rung < 5 && (
          <p className="mt-2 text-[11px] leading-snug text-ink-3">
            Each rung is one of your shared moments: grow close enough and {they} will be ready for the next.
          </p>
        )}
      </Collapse>
    </Panel>
  );
};
