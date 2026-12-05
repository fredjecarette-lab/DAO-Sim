import { useEffect, useRef } from "react";
import type { IdleSkillId } from "../../types/game";

/** The app's word that a skill reached a level just now (sent once per skill by useLevelUpAnnouncement). */
export const LEVEL_UP_EVENT = "dao:level-up";
export type LevelUpDetail = { skill: IdleSkillId; level: number };

export function announceLevelUp(detail: LevelUpDetail) {
  window.dispatchEvent(new CustomEvent<LevelUpDetail>(LEVEL_UP_EVENT, { detail }));
}

/**
 * Calls `fire(level)` when `skill` reaches a new level while this scene is on screen. It listens for the app's
 * word rather than reading the save, so a scene that isn't redrawn at that moment still hears it. Levels reached
 * before the scene opened (an offline catch-up) stay the top bar's news.
 */
export function useLevelBurst(skill: IdleSkillId | undefined, fire: (level: number) => void) {
  const fireRef = useRef(fire);
  fireRef.current = fire;
  useEffect(() => {
    if (!skill) return;
    let t = 0;
    const on = (e: Event) => {
      const d = (e as CustomEvent<LevelUpDetail>).detail;
      if (d?.skill !== skill) return;
      // A beat after the unit that did it lands, so the yield and the moment don't pile up.
      window.clearTimeout(t);
      t = window.setTimeout(() => fireRef.current(d.level), 450);
    };
    window.addEventListener(LEVEL_UP_EVENT, on);
    return () => {
      window.removeEventListener(LEVEL_UP_EVENT, on);
      window.clearTimeout(t);
    };
  }, [skill]);
}
