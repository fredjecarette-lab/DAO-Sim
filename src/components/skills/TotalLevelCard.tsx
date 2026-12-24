// The small centred card when your total level reaches a milestone (data/skills/totalLevel.ts): the new title and how
// the court takes it. Waits its turn behind any other card or window.
import React, { useEffect, useState } from "react";
import { haptic } from "../../utils/haptics";
import type { GameState } from "../../types/game";
import { TOTAL_LEVEL_MILESTONES, totalLevelMilestonesReached, type TotalLevelMilestone } from "../../data/skills/totalLevel";
import { totalSkillLevel } from "../../game/skillsEngine";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Seal } from "../ui";
import { cardMustWait, claimCardTurn } from "../../utils/windowNav";
import { milestoneVoice } from "../../game/callings";
import { artFor } from "../../data/artRegistry";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { personalize } from "../../game/playerName";
import { currentSeason } from "../../game/seasons";
import { MomentHero } from "../companions/MomentHero";

export const TotalLevelCard: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; hold?: boolean }> = ({ game, setGame, hold }) => {
  const total = totalSkillLevel(game);
  const reached = totalLevelMilestonesReached(total);
  const top = reached[reached.length - 1];
  const announced = game.lifeSkills?.totalMilestone ?? 0;
  const [shown, setShown] = useState<TotalLevelMilestone | null>(null);
  // Someone close says a word with it (game/callings.ts › milestoneVoice), chosen when it shows.
  const [voice, setVoice] = useState<{ companionId: string; text: string } | undefined>(undefined);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!top || top.at <= announced || shown || hold) return;
    if (cardMustWait()) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
    claimCardTurn();
    setShown(top);
    haptic.fanfare();
    setVoice(milestoneVoice(game, "total", { n: String(top.at) }, top.at));
    setGame((g) => ({ ...g, lifeSkills: { ...g.lifeSkills, totalMilestone: Math.max(g.lifeSkills.totalMilestone ?? 0, top.at) } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top?.at, announced, hold, tick]);
  const who = voice ? game.companions.find((c) => c.id === voice.companionId) : undefined;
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
      leading={<Seal glyph="藝" tone="gold" size={36} stamp="moment" />}
      hero={
        shown ? (
          <MomentHero
            painting={
              (game.buildings?.grand_gate ?? 0) > 0
                ? getBuildingStageArt("grand_gate", game.buildings?.grand_gate ?? 0).imageUrl
                : artFor("seasons", currentSeason(), "mid")
            }
            figure={who ? artFor("figures/companions", who.id, "mid") : undefined}
            motes="gold"
            rays
          />
        ) : undefined
      }
    >
      {shown && (
        <div className="space-y-3 py-1">
          <p className="text-[13px] italic leading-snug text-ink-2">{shown.word}</p>
          {who && voice && (
            <div>
              <p className="mb-1 text-[12px] font-bold text-ink-3">{who.name}</p>
              <p className="mh-quote whitespace-pre-wrap">“{personalize(voice.text)}”</p>
            </div>
          )}
          <div className="mh-chip-row flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
            <span className="rounded-full bg-jade/12 px-2.5 py-1 text-jade">
              +{qi}% Qi · +{xp}% skill XP
            </span>
          </div>
        </div>
      )}
    </ParchmentDialog>
  );
};
