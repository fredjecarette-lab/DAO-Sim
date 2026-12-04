// XP drops (RuneScape's floating “+24”): each time a skill's XP rises while you watch, the gain rises from the end of
// the skill's XP bar (or the hunt's pace line) beside the skill's seal and fades. Over the scenes they were hard to see
// (playtest, Dec 2026). It watches the XP itself, so it shows exactly what was earned; a catch-up after time away (a
// big jump on the first look) shows nothing.
import React, { useEffect, useRef, useState } from "react";
import type { IdleSkillId } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { SkillSeal } from "./skillUi";

interface Drop {
  id: number;
  amount: number;
}

const LIFE_MS = 1700;
/** Skills whose XP grows steadily rather than in lumps: no drops. */
const QUIET_SKILLS = new Set<IdleSkillId>(["meditation"]);

export const XpDrops: React.FC<{ skill: IdleSkillId; xp: number; className?: string }> = ({ skill, xp, className }) => {
  const prev = useRef(xp);
  const mountedAt = useRef(performance.now());
  const [drops, setDrops] = useState<Drop[]>([]);
  useEffect(() => {
    const gain = xp - prev.current;
    prev.current = xp;
    // Not while the page is hidden, nor in the first moment (a catch-up landing as the scene opens).
    if (!(gain > 0) || document.hidden || performance.now() - mountedAt.current < 800) return;
    const id = performance.now() + Math.random();
    setDrops((d) => [...d.slice(-3), { id, amount: Math.round(gain) }]);
    const t = window.setTimeout(() => setDrops((d) => d.filter((x) => x.id !== id)), LIFE_MS);
    return () => window.clearTimeout(t);
  }, [xp]);
  // A new skill (switching style or station) starts afresh.
  useEffect(() => {
    prev.current = xp;
    mountedAt.current = performance.now();
    setDrops([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skill]);
  // Meditation's XP trickles in every second: a “+1” each second over its bar was only noise (playtest, Dec 2026).
  if (QUIET_SKILLS.has(skill)) return null;
  return (
    <div className={className ?? "pointer-events-none absolute right-2 top-2 z-[6] flex flex-col items-end gap-0.5"} aria-hidden="true">
      {drops.map((d) => (
        <span key={d.id} className="xp-drop flex items-center gap-1">
          <SkillSeal skill={skill} size={16} />
          <span className="xp-drop-num font-heading text-[14px] font-bold tabular-nums">+{formatNum(d.amount)}</span>
        </span>
      ))}
    </div>
  );
};
