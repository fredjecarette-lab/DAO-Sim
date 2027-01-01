import React, { useEffect, useLayoutEffect, useRef } from "react";
import { cx, DaoWait } from "./ui";

/**
 * The start-up screen: lacquer, the turning mark (ui/DaoWait) and the title while the game prepares every picture its main
 * screens need (maps, halls, portraits, item icons), so nothing pops in once you play (playtest,
 * Nov 2026: "I would not mind a loading screen if it makes things smoother"). It takes over from the
 * plain splash in index.html at the same place, then fades out into the game.
 */
export const StartupScreen: React.FC<{ done: number; total: number; leaving: boolean }> = ({ done, total, leaving }) => {
  const mark = useRef<HTMLDivElement>(null);
  // The mark takes over where the first one stood in its turning, so nothing jumps on the hand-over.
  useLayoutEffect(() => {
    const splash = document.getElementById("boot-splash");
    const turns = (root: Element | null) => [...(root?.querySelectorAll(".dw-ring, .dw-run, .dw-pearl") ?? [])].map((el) => el.getAnimations?.()[0]);
    const was = turns(splash);
    turns(mark.current).forEach((a, i) => {
      const t = was[i]?.currentTime;
      if (a && t != null) a.currentTime = t;
    });
    splash?.remove();
  }, []);
  useEffect(() => {
    // The page behind the start-up screen stays dark until the game shows (index.html).
    return () => document.documentElement.classList.remove("booting");
  }, []);
  const pct = total > 0 ? Math.min(1, done / total) : 0;
  const at = Math.max(0.03, pct);
  const line =
    pct < 0.3 ? "Grinding the ink…" : pct < 0.65 ? "Unrolling the scrolls…" : pct < 1 ? "Waking the mountain…" : "The Dao awaits";
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Preparing the world: ${Math.round(pct * 100)}%`}
      className={cx("startup-screen fixed inset-0 z-[200] select-none", leaving && "startup-leave")}
    >
      <div ref={mark} className="boot-mark">
        <DaoWait size={132} />
      </div>
      <div className="absolute inset-x-0 flex flex-col items-center px-6 text-center" style={{ top: "calc(50% + 84px)" }}>
        <h1 className="startup-rise font-heading text-[26px] leading-tight text-[#e9d7a6]">Sovereign of the Fated Dao</h1>
        {/* Jade rising in a gold groove, a pearl at its head: moved by transform alone (width and left re-laid the screen). */}
        <div className="startup-rise startup-groove relative mt-6" style={{ animationDelay: "120ms" }}>
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span className="startup-fill bar-jade absolute inset-0 rounded-full" style={{ transform: `translateX(${(at - 1) * 100}%)` }} />
          </span>
          <span aria-hidden="true" className="startup-fill absolute inset-0" style={{ transform: `translateX(${at * 100}%)` }}>
            <img src="/boot/pearl.webp" alt="" className="startup-pearl" />
          </span>
        </div>
        <p className="startup-rise mt-3 text-[13px] italic tracking-[0.02em] text-[#cdbf9f]/85" style={{ animationDelay: "200ms" }}>
          {line}
        </p>
      </div>
    </div>
  );
};
