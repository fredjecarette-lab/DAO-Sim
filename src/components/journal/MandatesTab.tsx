import { PetitionsPanel } from "./Petitions";
import React from "react";
import { todayKey } from "../../game/engine";
import { mandateStones } from "../../game/mandateReward";
import { formatNum } from "../../utils/formatNum";
import type { DailyQuest, GameState } from "../../types/game";
import { Button, Panel, ProgressBar, ScrollHeader, Seal, Stagger } from "../ui";

interface MandatesTabProps {
  game: GameState;
  onClaimQuest: (id: string) => void;
  onRefreshQuests: () => void;
  /** Grant a petition (game/petitions.ts). */
  onGrantPetition?: (id: string) => void;
}

const Row: React.FC<{ q: DailyQuest; stones: number; onClaim: () => void; className?: string; style?: React.CSSProperties }> = ({
  q,
  stones,
  onClaim,
  className = "",
  style,
}) => {
  const ready = !q.claimed && q.progress >= q.target;
  return (
    <li className={`flex items-center gap-2.5 py-2.5 first:pt-0 last:pb-0 ${className}`} style={style}>
      <Seal glyph="令" tone={q.claimed ? "muted" : ready ? "jade" : "gold"} size={28} stamp={ready} />
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-semibold leading-snug text-ink">{q.title}</div>
        <div className="text-[11.5px] leading-snug text-ink-3">{q.desc}</div>
        <div className="mt-1 text-[11px] font-semibold tabular-nums text-jade">
          +{formatNum(stones)} stones · +{q.rewardQiPct}% Qi · +{q.rewardFame} fame
        </div>
        {!q.claimed && !ready && (
          <ProgressBar className="mt-1.5" size="sm" value={q.progress / Math.max(1, q.target)} label={q.title} />
        )}
      </div>
      {q.claimed ? (
        <span className="shrink-0 text-[12px] font-semibold text-ink-3">Claimed</span>
      ) : ready ? (
        <Button fx="shimmer" variant="jade" size="sm" onClick={onClaim}>
          Claim
        </Button>
      ) : (
        <span className="shrink-0 text-[12px] font-semibold tabular-nums text-ink-3">
          {Math.min(q.progress, q.target)} / {q.target}
        </span>
      )}
    </li>
  );
};

/** Journal › Mandates: the sect's daily tasks. */
export const MandatesTab: React.FC<MandatesTabProps> = ({ game, onClaimQuest, onRefreshQuests, onGrantPetition }) => {
  const allClaimed = game.dailyQuests.every((q) => q.claimed);
  const refreshedToday = game.lastMandateRefresh === todayKey();
  return (
    <div className="space-y-4">
    <Panel>
      <ScrollHeader title="Today's Mandates" meta={`${game.dailyQuests.filter((q) => q.claimed).length}/${game.dailyQuests.length}`} />
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {game.dailyQuests.map((q) => (
          <Row key={q.id} q={q} stones={mandateStones(game, q)} onClaim={() => onClaimQuest(q.id)} />
        ))}
      </Stagger>
      {allClaimed && (
        <Button variant="jade" size="sm" block className="mt-3" disabled={refreshedToday} onClick={onRefreshQuests}>
          {refreshedToday ? "New mandates tomorrow" : "Receive the next mandates"}
        </Button>
      )}
    </Panel>
    {onGrantPetition && <PetitionsPanel game={game} onGrant={onGrantPetition} />}
    </div>
  );
};
