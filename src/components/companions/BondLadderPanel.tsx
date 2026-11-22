import React from "react";
import type { Companion } from "../../types/game";
import { getCompanionPack } from "../../data/companions";
import { bondEntry, bondRung, perkLabel, perkSteps } from "../../game/bondLadder";
import { Panel, ScrollHeader, Seal, cx } from "../ui";

/**
 * The Bond Ladder (Persona / Hades style): her five milestone scenes as five rungs, what each one
 * leads to, the signature perk that grows with the bond and the keepsake waiting at the top.
 * Answers "what does Affection actually do?" at a glance.
 */
export const BondLadderPanel: React.FC<{ c: Companion }> = ({ c }) => {
  const entry = bondEntry(c.id);
  const milestones = (getCompanionPack(c.id)?.milestones ?? []).slice().sort((a, b) => a.stageNum - b.stageNum);
  if (!entry || milestones.length === 0) return null;
  const rung = bondRung(c);
  const steps = perkSteps(rung);
  const done = new Set(c.completedMilestones ?? []);
  const they = c.gender === "male" ? "he" : "she";

  return (
    <Panel>
      <ScrollHeader title="Bond ladder" meta={`${rung}/5`} />
      <ol className="relative space-y-2.5 pl-1">
        {milestones.slice(0, 5).map((m, i) => {
          const reached = done.has(m.id);
          const next = !reached && i === rung;
          return (
            <li key={m.id} className="flex items-start gap-2.5">
              <Seal
                glyph={reached ? "緣" : String(i + 1)}
                tone={reached ? "vermilion" : next ? "gold" : "muted"}
                size={26}
                stamp={reached}
              />
              <div className="min-w-0 flex-1">
                <div className={cx("text-[13px] font-bold leading-snug", reached ? "text-ink" : next ? "text-ink-2" : "text-ink-3")}>
                  {reached ? m.title : next ? "Next" : `Rung ${i + 1}`}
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
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-3 rounded-md bg-paper-4 px-3 py-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[12.5px] font-bold text-ink">{c.name}&apos;s gift to you</span>
          <span className={cx("text-[12px] font-bold tabular-nums", steps > 0 ? "text-jade" : "text-ink-3")}>
            {steps > 0 ? perkLabel(entry.perk, rung) : "from rung 2"}
          </span>
        </div>
        <p className="mt-0.5 text-[12px] italic leading-snug text-ink-2">{entry.perkFlavour}</p>
        <p className="mt-1 text-[11px] text-ink-3">
          Grows with every rung, up to {perkLabel(entry.perk, 5)} at the top.
        </p>
        {rung >= 5 && (
          <p className="mt-2 border-t border-[color:var(--hairline)] pt-2 text-[12px] leading-snug text-ink-2">
            <span className="font-bold text-[#8a6418]">{entry.keepsake.name}.</span> {entry.keepsake.desc}
          </p>
        )}
      </div>
      {rung < 5 && (
        <p className="mt-2 text-[11px] leading-snug text-ink-3">
          Each rung is one of your shared moments: grow close enough and {they} will be ready for the next.
        </p>
      )}
    </Panel>
  );
};
