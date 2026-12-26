import React, { useEffect } from "react";
import { cx } from "./ui";

/**
 * The start-up screen: lacquer, a seal and the title while the game prepares every picture its main
 * screens need (maps, halls, portraits, item icons), so nothing pops in once you play (playtest,
 * Nov 2026: "I would not mind a loading screen if it makes things smoother"). It takes over from the
 * plain splash in index.html at the same place, then fades out into the game.
 */
export const StartupScreen: React.FC<{ done: number; total: number; leaving: boolean }> = ({ done, total, leaving }) => {
  useEffect(() => {
    document.getElementById("boot-splash")?.remove();
    // The page behind the start-up screen stays dark until the game shows (index.html).
    return () => document.documentElement.classList.remove("booting");
  }, []);
  const pct = total > 0 ? Math.min(1, done / total) : 0;
  const line =
    pct < 0.3 ? "Grinding the ink…" : pct < 0.65 ? "Unrolling the scrolls…" : pct < 1 ? "Waking the mountain…" : "The Dao awaits";
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Preparing the world: ${Math.round(pct * 100)}%`}
      className={cx("startup-screen fixed inset-0 z-[200] select-none", leaving && "startup-leave")}
    >
      {/* The same seal picture as the splash in index.html (public/boot-seal.png, scripts/boot-art.cjs),
          so it never changes font or shape while the app starts. */}
      <img className="startup-seal" src="/boot-seal.png" alt="" width={96} height={96} aria-hidden="true" />
      <div className="absolute inset-x-0 flex flex-col items-center px-6 text-center" style={{ top: "calc(50% + 52px)" }}>
        <h1 className="startup-rise font-heading text-[26px] leading-tight text-[#e9d7a6]">Sovereign of the Fated Dao</h1>
        <div className="startup-rise relative mt-6 h-[3px] w-[220px] max-w-[70vw] rounded-full bg-[#e9d7a6]/15" style={{ animationDelay: "120ms" }}>
          {/* The fill grows and the spark moves by transform alone (width and left re-laid the screen every frame). */}
          <div
            className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#8a6418,#e2c27a)] transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${Math.max(0.03, pct)})` }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${Math.max(3, pct * 100)}%)` }}
          >
            <span className="absolute left-0 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#f3dc9c] shadow-[0_0_8px_rgba(243,220,156,0.8)]" />
          </span>
        </div>
        <p className="startup-rise mt-3 text-[13px] italic tracking-[0.02em] text-[#cdbf9f]/85" style={{ animationDelay: "200ms" }}>
          {line}
        </p>
      </div>
    </div>
  );
};
