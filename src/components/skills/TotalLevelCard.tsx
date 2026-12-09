// The small centred card when your total level reaches a milestone (data/skills/totalLevel.ts): the new title and how
// the court takes it. Waits its turn behind any other card or window.
import React, { useEffect, useState } from "react";
import type { GameState } from "../../types/game";
import { TOTAL_LEVEL_MILESTONES, totalLevelMilestonesReached, type TotalLevelMilestone } from "../../data/skills/totalLevel";
import { totalSkillLevel } from "../../game/skillsEngine";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Seal } from "../ui";
import { cardMustWait } from "../../utils/windowNav";

export const TotalLevelCard: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; hold?: boolean }> = ({ game, setGame, hold }) => {
  const total = totalSkillLevel(game);
  const reached = totalLevelMilestonesReached(total);
  const top = reached[reached.length - 1];
  const announced = game.lifeSkills?.totalMilestone ?? 0;
  const [shown, setShown] = useState<TotalLevelMilestone | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!top || top.at <= announced || shown || hold) return;
    if (cardMustWait()) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
    setShown(top);
    setGame((g) => ({ ...g, lifeSkills: { ...g.lifeSkills, totalMilestone: Math.max(g.lifeSkills.totalMilestone ?? 0, top.at) } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top?.at, announced, hold, tick]);
  // Everything earned up to this milestone.
  const upTo = shown ? TOTAL_LEVEL_MILESTONES.slice(0, TOTAL_LEVEL_MILESTONES.indexOf(shown) + 1) : [];
  const qi = Math.round(upTo.reduce((s, m) => s + (m.effects.qiMult ?? 0), 0) * 100);
  const xp = Math.round(upTo.reduce((s, m) => s + (m.effects.skillXp ?? 0), 0) * 100);
  return (
    <ParchmentDialog
      open={Boolean(shown)}
      onClose={() => setShown(null)}
      placement="center"
      width="md"
      closeLabel="Close"
      title={shown?.title ?? ""}
      subtitle={shown ? `Total level ${shown.at}` : undefined}
      leading={<Seal glyph="藝" tone="gold" size={40} stamp="moment" />}
    >
      {shown && (
        <div className="space-y-2.5 py-1 text-center">
          <p className="text-[13px] italic leading-snug text-ink-2">{shown.word}</p>
          <p className="text-[12.5px] font-semibold text-jade">
            +{qi}% Qi · +{xp}% skill XP for good
          </p>
        </div>
      )}
    </ParchmentDialog>
  );
};
