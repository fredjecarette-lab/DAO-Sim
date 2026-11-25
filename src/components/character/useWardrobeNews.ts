// A Wardrobe look becomes yours to claim: the top bar announces it for a moment (like a skill level-up)
// and the sect log remembers it. Each look is announced once (protagonist.wardrobeNoticed), so a look
// earned while the app was closed is still announced on the next visit.
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { GameState } from "../../types/game";
import { COSTUMES, getProtagonistPortraitUrl, isCostumeEligible } from "../../data/gameData";
import { appendLog } from "../../game/engine";
import { ANNOUNCE_MS } from "../skills/LevelUpToast";

export interface WardrobeAnnouncement {
  key: number;
  costumeId: string;
  name: string;
  portraitUrl: string;
  /** More than one look arrived at once. */
  more: number;
}

/** Looks you could claim now that haven't been announced yet. */
export function freshLooks(game: GameState): string[] {
  const p = game.protagonist;
  const known = new Set([...(p.unlockedCostumes ?? []), ...(p.wardrobeNoticed ?? [])]);
  return COSTUMES.filter((c) => c.cosmetic && !known.has(c.id) && isCostumeEligible(c.id, game)).map((c) => c.id);
}

/** Looks earned and not yet claimed (the Wardrobe button's badge). */
export function claimableLooks(game: GameState): number {
  const owned = new Set(game.protagonist.unlockedCostumes ?? []);
  return COSTUMES.filter((c) => !owned.has(c.id) && isCostumeEligible(c.id, game)).length;
}

export function useWardrobeAnnouncement(game: GameState, setGame: Dispatch<SetStateAction<GameState>>): WardrobeAnnouncement | null {
  const [news, setNews] = useState<WardrobeAnnouncement | null>(null);
  const ready = game.protagonist.customized && game.tutorial?.status !== "active";
  const fresh = ready ? freshLooks(game) : [];
  const freshKey = fresh.join(",");
  useEffect(() => {
    if (!freshKey) return;
    const ids = freshKey.split(",");
    const first = COSTUMES.find((c) => c.id === ids[0]);
    if (!first) return;
    setGame((prev) => ({
      ...prev,
      protagonist: { ...prev.protagonist, wardrobeNoticed: [...(prev.protagonist.wardrobeNoticed ?? []), ...ids] },
      log: ids.reduce((log, id) => {
        const c = COSTUMES.find((x) => x.id === id);
        return c ? appendLog(log, prev.day, `A new look waits in the Wardrobe: the ${c.name}.`) : log;
      }, prev.log),
    }));
    setNews({
      key: Date.now(),
      costumeId: first.id,
      name: first.name,
      portraitUrl: getProtagonistPortraitUrl(first.id, "sovereign"),
      more: ids.length - 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [freshKey]);
  useEffect(() => {
    if (!news) return;
    const t = window.setTimeout(() => setNews(null), ANNOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [news?.key]);
  return news;
}
