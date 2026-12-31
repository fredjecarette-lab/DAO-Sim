import React from "react";
import { shortName } from "../../data/domains";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { personalize } from "../../game/playerName";
import { undertakingNow } from "../../game/undertakings";
import { WORK_CRAFTS, WORK_TUNING, mateCraft, overseerCraft, workDef } from "../../game/workTogether";
import { skillLevel } from "../../game/skillsEngine";
import type { Companion, GameState, IdleSkillId } from "../../types/game";
import { Seal, Sheet, cx } from "../ui";

/** Off to work together: which craft, their own first (and the one your undertaking asks), then straight to its place with them. */
export const WorkTogetherSheet: React.FC<{ game: GameState; c: Companion; onPick: (skill: IdleSkillId) => void; onClose: () => void }> = ({ game, c, onPick, onClose }) => {
  const own = workDef(c.id)?.craft;
  const x = undertakingNow(game, c.id);
  const asked = x?.step.kind === "work" && x.step.beside < x.step.besideOf ? x.chapter?.beside.skill : undefined;
  const at = mateCraft(game, c.id) ?? overseerCraft(game, c.id);
  const crafts = [...WORK_CRAFTS].sort((a, b) => Number(b === asked) - Number(a === asked) || Number(b === own) - Number(a === own));
  return (
    <Sheet open onClose={onClose} title="Work together" subtitle={shortName(c.name)} leading={<Seal glyph="伴" tone="gold" size={34} />}>
      <div className="space-y-4 pb-2">
        {own && <p className="text-[13.5px] italic leading-relaxed text-ink-2">{personalize(workDef(c.id)!.join)}</p>}
        <div className="grid grid-cols-2 gap-2">
          {crafts.map((k) => {
            const loves = k === own;
            const note = [k === at ? "There now" : "", k === asked ? "For your undertaking" : ""].filter(Boolean)[0] ?? `Lv.${skillLevel(game, k)}`;
            return (
              <button key={k} type="button" onClick={() => onPick(k)} className={cx("pressable flex min-h-[60px] items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left", loves || k === asked ? "border-gold/60 bg-gold/[0.08]" : "border-[color:var(--hairline)]")}>
                <Seal glyph={SKILL_DEFS[k].glyph} tone={loves ? "gold" : "muted"} size={34} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">{SKILL_DEFS[k].name}</span>
                  <span className={cx("mt-0.5 block truncate text-[11.5px]", k === asked || k === at ? "font-semibold text-vermilion" : "text-ink-3")}>
                    {note} · +{Math.round((loves ? WORK_TUNING.favouredXp : WORK_TUNING.otherXp) * 100)}%
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </Sheet>
  );
};
