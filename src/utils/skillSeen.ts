// Which level of each skill you last looked at, so what a level-up opened wears a “New” mark the next time you open
// that skill (its spots, recipes and its Level by level record). A per-device convenience: kept in localStorage,
// never in the save.
import { useEffect, useState } from "react";
import type { IdleSkillId } from "../types/game";

const key = (skill: IdleSkillId) => `dao:skill-seen:${skill}`;

function read(skill: IdleSkillId): number | null {
  try {
    const v = localStorage.getItem(key(skill));
    return v === null ? null : Number(v) || null;
  } catch {
    return null;
  }
}

function write(skill: IdleSkillId, level: number) {
  try {
    localStorage.setItem(key(skill), String(level));
  } catch {
    /* private window: the marks just don't persist */
  }
}

/**
 * The level you had last time you looked at this skill. Things opened above it (and at or below `level`) are new.
 * The first time ever, nothing is new. Looking for a few seconds marks the current level as seen; the marks stay
 * for the rest of this visit.
 */
export function useSeenLevel(skill: IdleSkillId, level: number): number {
  const [seen] = useState(() => {
    const v = read(skill);
    if (v === null) write(skill, level);
    return v ?? level;
  });
  useEffect(() => {
    const t = window.setTimeout(() => write(skill, Math.max(level, read(skill) ?? 0)), 4000);
    return () => window.clearTimeout(t);
  }, [skill, level]);
  return seen;
}

/** Is a thing that opens at `req` new for someone at `level` who last looked at `seen`? */
export const isNewSince = (req: number, seen: number, level: number) => req > seen && req <= level;
