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
  /** A blessed outfit (its bonus is worth knowing about) rather than a look. */
  blessed: boolean;
  /** More than one look arrived at once. */
  more: number;
}

/** Outfits (blessed vestments and looks) you could claim now that haven't been announced yet. */
export function freshLooks(game: GameState): string[] {
  const p = game.protagonist;
  const known = new Set([...(p.unlockedCostumes ?? []), ...(p.wardrobeNoticed ?? [])]);
  return COSTUMES.filter((c) => !known.has(c.id) && isCostumeEligible(c.id, game)).map((c) => c.id);
}

/** Looks earned and not yet claimed (the Wardrobe button's badge). */
export function claimableLooks(game: GameState): number {
  const owned = new Set(game.protagonist.unlockedCostumes ?? []);
  return COSTUMES.filter((c) => !owned.has(c.id) && isCostumeEligible(c.id, game)).length;
}

/** `shown`: the game is on screen (not behind the start-up screen), so the news isn't missed. */
export function useWardrobeAnnouncement(game: GameState, setGame: Dispatch<SetStateAction<GameState>>, shown = true): WardrobeAnnouncement | null {
  const [news, setNews] = useState<WardrobeAnnouncement | null>(null);
  // A dialog's veil (a feature intro, a story scene) covers the top bar: wait until it closes.
  const [dialogOpen, setDialogOpen] = useState(false);
  useEffect(() => {
    const check = () => setDialogOpen(Boolean(document.querySelector('[aria-modal="true"]')));
    check();
    const t = window.setInterval(check, 800);
    return () => window.clearInterval(t);
  }, []);
  // …and give the game a moment after it appears: intros and welcome-backs open just after start-up.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setSettled(true), 2500);
    return () => window.clearTimeout(t);
  }, [shown]);
  const ready = shown && settled && !dialogOpen && game.protagonist.customized && game.tutorial?.status !== "active";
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
        return c ? appendLog(log, prev.day, `${c.cosmetic ? "A new look waits" : "New vestments wait"} in the Wardrobe: the ${c.name}.`) : log;
      }, prev.log),
    }));
    setNews({
      key: Date.now(),
      costumeId: first.id,
      name: first.name,
      portraitUrl: getProtagonistPortraitUrl(first.id, "sovereign"),
      blessed: !first.cosmetic,
      more: ids.length - 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [freshKey]);
  // The banner's time only runs while it can be seen: a dialog that opens over it pauses it, and it
  // plays in full once the dialog closes.
  useEffect(() => {
    if (!news || dialogOpen) return;
    const t = window.setTimeout(() => setNews(null), ANNOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [news?.key, dialogOpen]);
  return dialogOpen ? null : news;
}
