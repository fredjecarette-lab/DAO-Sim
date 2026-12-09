// A skill levels up (GameState.lifeSkills.levelUps): the top bar itself turns into the announcement for a
// moment, with a gold sheen sweeping across it, then settles back (TopBar renders it). Inspired by the way
// a good idle game marks the moment without a pop-up in the way.
import { useEffect, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { GameState, IdleSkillId } from "../../types/game";
import { milestoneReward } from "../../data/skills/milestones";
import { unlocksBetween, type SkillUnlock } from "../../data/skills/unlocks";
import { MASTERY, type MasteryCheckpoint } from "../../data/skills/mastery";
import { announceLevelUp } from "./useLevelBurst";

export interface LevelUpAnnouncement {
  key: number;
  skill: IdleSkillId;
  level: number;
  /** "+500 Stones · +1 Insight" at a milestone level. */
  reward?: string;
  /** What the new level(s) open (RuneScape's “You can now cook…”: data/skills/unlocks.ts). */
  opens: SkillUnlock[];
  /** A mastery perk reached on the way. */
  mastery?: MasteryCheckpoint;
  /** A plain level (opens nothing, no reward): a short, quiet note without the spark wave. */
  quiet?: boolean;
}

/** How long the top bar shows the news: longer when the level opens something, to read it (playtest, Dec 2026: it
 *  went away too fast; now with a wave of sparks falling from the bar to catch the eye: TopBar › NewsWave). */
export const ANNOUNCE_MS = 5600;
export const ANNOUNCE_OPENS_MS = 7600;
export const ANNOUNCE_QUIET_MS = 3200;
export const announceMs = (n: LevelUpAnnouncement) => (n.quiet ? ANNOUNCE_QUIET_MS : n.opens.length || n.mastery ? ANNOUNCE_OPENS_MS : ANNOUNCE_MS);
/** Plain levels take the top bar at most this often (playtest, Dec 2026: “bombarded with notifications”); the scene
 *  you watch still celebrates every level (useLevelBurst) and Life keeps the record. */
const QUIET_GAP_MS = 4 * 60_000;
let lastQuietAt = 0;

export function useLevelUpAnnouncement(game: GameState): LevelUpAnnouncement | null {
  const ups = game.lifeSkills?.levelUps ?? [];
  const seenAt = useRef<number>(ups[0]?.at ?? 0);
  const [news, setNews] = useState<LevelUpAnnouncement | null>(null);
  useEffect(() => {
    const fresh = ups.filter((u) => u.at > seenAt.current);
    if (fresh.length === 0) return;
    seenAt.current = fresh[0].at;
    // Each skill's new level, for the scene you may be watching (it celebrates on you: useLevelBurst).
    const bySkill = new Map<IdleSkillId, number>();
    for (const u of fresh) bySkill.set(u.skill, Math.max(bySkill.get(u.skill) ?? 0, u.level));
    bySkill.forEach((level, skill) => announceLevelUp({ skill, level }));
    // The highest new level (many level-ups can land in one offline catch-up).
    const top = fresh.reduce((a, b) => (b.level > a.level ? b : a), fresh[0]);
    const r = milestoneReward(top.level);
    // Everything this skill opened in the catch-up, from the level before the first new one.
    const mine = fresh.filter((u) => u.skill === top.skill);
    const from = Math.min(...mine.map((u) => u.level)) - 1;
    const item: LevelUpAnnouncement = {
      key: top.at,
      skill: top.skill,
      level: top.level,
      reward: r ? `+${formatNum(r.stones)} Stones${r.insight ? ` · +${r.insight} Insight` : ""}` : undefined,
      opens: unlocksBetween(top.skill, from, top.level),
      mastery: (MASTERY[top.skill] ?? []).filter((m) => m.level > from && m.level <= top.level).pop(),
    };
    item.quiet = !item.reward && !item.mastery && item.opens.length === 0;
    if (item.quiet) {
      const now = Date.now();
      if (now - lastQuietAt < QUIET_GAP_MS) return;
      lastQuietAt = now;
    }
    setNews(item);
    const t = window.setTimeout(() => setNews(null), announceMs(item));
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ups[0]?.at]);
  return news;
}

/**
 * A mastery perk opened (Lv.15, 35, 60 or 90 of a skill): rarer than a level, so beyond the top bar's news it gets a
 * small centred card of its own once (the window rules' “something newly unlocked”). It waits while the tutorial runs.
 */
export function useMasteryCard(news: LevelUpAnnouncement | null): [LevelUpAnnouncement | null, () => void] {
  const [card, setCard] = useState<LevelUpAnnouncement | null>(null);
  const shown = useRef(0);
  useEffect(() => {
    if (!news?.mastery || news.key <= shown.current) return;
    shown.current = news.key;
    // After the top bar has said it, so the two don't speak at once.
    const t = window.setTimeout(() => setCard(news), 1600);
    return () => window.clearTimeout(t);
  }, [news]);
  return [card, () => setCard(null)];
}
