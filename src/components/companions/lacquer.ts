import { useLayoutEffect } from "react";
import { COMPANION_BOOK_EXTRAS } from "../../data/companionBooks";

/** The colour of someone's round buttons (index.css: .round-lacquer): the ink of their book. */
export const lacquerOf = (companionId?: string): React.CSSProperties =>
  (companionId && COMPANION_BOOK_EXTRAS[companionId]?.design?.accent ? { "--lacquer": COMPANION_BOOK_EXTRAS[companionId]!.design!.accent } : {}) as React.CSSProperties;

/** While one of their places is open, every round button takes their colour, also in what opens over it (a painting, a
 *  minigame, a sheet). The place opened last decides. */
const open: { ink: string }[] = [];
const lay = () => {
  const top = open[open.length - 1];
  if (top) document.documentElement.style.setProperty("--lacquer", top.ink);
  else document.documentElement.style.removeProperty("--lacquer");
};
export function useLacquer(companionId?: string): void {
  const ink = companionId ? COMPANION_BOOK_EXTRAS[companionId]?.design?.accent : undefined;
  useLayoutEffect(() => {
    if (!ink) return;
    const mine = { ink };
    open.push(mine);
    lay();
    return () => {
      open.splice(open.indexOf(mine), 1);
      lay();
    };
  }, [ink]);
}
