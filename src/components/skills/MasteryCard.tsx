// The small centred card for a mastery perk just opened (LevelUpToast.useMasteryCard).
import React from "react";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { masteryLabel } from "../../data/skills/mastery";
import { Button, Seal } from "../ui";
import { SkillSeal } from "./skillUi";
import type { LevelUpAnnouncement } from "./LevelUpToast";
import type { IdleSkillId } from "../../types/game";

export const MasteryCard: React.FC<{ news: LevelUpAnnouncement | null; onClose: () => void; onOpenSkill: (skill: IdleSkillId) => void }> = ({
  news,
  onClose,
  onOpenSkill,
}) => {
  const m = news?.mastery;
  return (
    <ParchmentDialog
      open={Boolean(news && m)}
      onClose={onClose}
      placement="center"
      width="md"
      closeLabel="Close"
      title={m ? m.name : ""}
      subtitle={news ? `${SKILL_DEFS[news.skill].name} mastery · Lv.${m?.level}` : undefined}
      leading={news ? <SkillSeal skill={news.skill} size={40} stamp /> : undefined}
      footer={
        news ? (
          <Button
            variant="ghost"
            block
            onClick={() => {
              onClose();
              onOpenSkill(news.skill);
            }}
          >
            See {SKILL_DEFS[news.skill].name}
          </Button>
        ) : undefined
      }
    >
      {news && m && (
        <div className="mastery-card space-y-2.5 py-1 text-center">
          <div className="mastery-card-seal mx-auto w-fit">
            <Seal glyph="通" tone="jade" size={56} stamp="moment" />
          </div>
          <p className="font-heading text-[18px] font-bold text-jade">{masteryLabel(news.skill, m)}</p>
          <p className="text-[13px] italic leading-relaxed text-ink-2">{m.flavour}</p>
          <p className="text-[11.5px] text-ink-3">A permanent perk of the art: it stays with you.</p>
        </div>
      )}
    </ParchmentDialog>
  );
};
