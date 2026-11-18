// Small toast when a skill levels up (reads GameState.lifeSkills.levelUps).
import React, { useEffect, useRef, useState } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { milestoneReward } from "../../data/skills/milestones";
import { AnimatePresence, EASE_INK, motion } from "../ui";
import { SkillSeal } from "./skillUi";

export const LevelUpToast: React.FC<{ game: GameState; onOpen?: (skill: IdleSkillId) => void }> = ({ game, onOpen }) => {
  const ups = game.lifeSkills?.levelUps ?? [];
  const seenAt = useRef<number>(ups[0]?.at ?? 0);
  const [toast, setToast] = useState<{ skill: IdleSkillId; level: number; key: number } | null>(null);

  useEffect(() => {
    const fresh = ups.filter((u) => u.at > seenAt.current);
    if (fresh.length === 0) return;
    seenAt.current = fresh[0].at;
    // Show the highest new level (many level-ups can land in one offline catch-up).
    const top = fresh.reduce((a, b) => (b.level > a.level ? b : a), fresh[0]);
    setToast({ skill: top.skill, level: top.level, key: top.at });
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ups[0]?.at]);

  const reward = toast ? milestoneReward(toast.level) : null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(var(--safe-top,0px)+64px)] z-[60] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.button
            key={toast.key}
            type="button"
            onClick={() => onOpen?.(toast.skill)}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_INK }}
            className="ui-panel pressable pointer-events-auto flex min-h-[48px] max-w-[340px] items-center gap-2.5 px-3 py-2 text-left"
            role="status"
          >
            <SkillSeal skill={toast.skill} size={30} stamp />
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] font-bold text-ink">
                {SKILL_DEFS[toast.skill].name} Lv.{toast.level}
              </span>
              <span className="block truncate text-[11.5px] text-jade">
                {reward ? `+${reward.stones.toLocaleString()} Stones${reward.insight ? ` · +${reward.insight} Insight` : ""}` : "Level up!"}
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
