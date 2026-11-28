// A skill levels up (GameState.lifeSkills.levelUps): the top bar itself turns into the announcement for a
// moment, with a gold sheen sweeping across it, then settles back (TopBar renders it). Inspired by the way
// a good idle game marks the moment without a pop-up in the way.
import { useEffect, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { GameState, IdleSkillId } from "../../types/game";
import { milestoneReward } from "../../data/skills/milestones";

export interface LevelUpAnnouncement {
  key: number;
  skill: IdleSkillId;
  level: number;
  /** "+500 Stones · +1 Insight" at a milestone level. */
  reward?: string;
}

/** How long the top bar shows the news. */
export const ANNOUNCE_MS = 3600;

export function useLevelUpAnnouncement(game: GameState): LevelUpAnnouncement | null {
  const ups = game.lifeSkills?.levelUps ?? [];
  const seenAt = useRef<number>(ups[0]?.at ?? 0);
  const [news, setNews] = useState<LevelUpAnnouncement | null>(null);
  useEffect(() => {
    const fresh = ups.filter((u) => u.at > seenAt.current);
    if (fresh.length === 0) return;
    seenAt.current = fresh[0].at;
    // The highest new level (many level-ups can land in one offline catch-up).
    const top = fresh.reduce((a, b) => (b.level > a.level ? b : a), fresh[0]);
    const r = milestoneReward(top.level);
    setNews({
      key: top.at,
      skill: top.skill,
      level: top.level,
      reward: r ? `+${formatNum(r.stones)} Stones${r.insight ? ` · +${r.insight} Insight` : ""}` : undefined,
    });
    const t = window.setTimeout(() => setNews(null), ANNOUNCE_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ups[0]?.at]);
  return news;
}
