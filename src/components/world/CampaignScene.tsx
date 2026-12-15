import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./campaign.css";
import type { CampaignState, GameState, RealmTarget } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { COMPANION_BOOK_EXTRAS } from "../../data/companionBooks";
import { bookThemeFor, pageArt, themeStyle, ThemeDivider } from "../companions/bookThemes";
import { DaoImg } from "../DaoImg";
import { InkIcon } from "../ui";
import { smallArt } from "../../utils/smallArt";

const ROMAN = ["I", "II", "III"];

/**
 * A campaign once you embark: a scene of its own over the whole screen (it covers the top bar, like every story
 * scene), dressed in the realm maiden's own pages (her book's paper, pattern, ink and flourishes, bookThemes.tsx).
 * The realm's painting heads it with the Son of Destiny standing in it, her portrait and seal beneath. ✕ steps out
 * to the Campaigns tab; the campaign waits there (ExpeditionsView's “Return” card).
 *
 * `duel`: the throne duel is fought inside it, under a slim head (the duel has its own arena painting).
 */
export const CampaignScene: React.FC<{
  game: GameState;
  campaign: CampaignState;
  target: RealmTarget;
  duel?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ game, campaign, target, duel, onClose, children }) => {
  const ruler = game.companions.find((c) => c.id === target.linkedCompanionId);
  const design = COMPANION_BOOK_EXTRAS[target.linkedCompanionId]?.design;
  const theme = bookThemeFor(target.linkedCompanionId);
  const painted = theme ? pageArt(target.linkedCompanionId) : { className: "", style: {} };
  const banner = artFor("domains", target.id, "mid");
  const foe = artFor("invaders", target.id, "mid");
  const stage = ROMAN[Math.min(2, campaign.stageIndex)];
  const bodyRef = useRef<HTMLDivElement>(null);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // The duel opens at its top: the arena, not the march above it.
  useEffect(() => {
    if (duel) bodyRef.current?.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [duel]);

  const style = {
    "--book-ink-light": design?.accent ?? "var(--vermilion)",
    "--book-ink-dark": design?.accentDark ?? "var(--vermilion-2)",
    ...(theme ? themeStyle(theme) : {}),
    ...painted.style,
  } as React.CSSProperties;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={target.name}
      className={`campaign-scene cq-scene book-type book-paper book-ink fixed inset-0 z-[56] flex flex-col${theme ? ` book-themed${painted.className}` : ""}`}
      style={style}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]"
      >
        <InkIcon name="close" size={18} />
      </button>
      <div ref={bodyRef} className="smooth-scroll relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        {duel ? (
          <header className="mx-auto max-w-2xl px-16 pt-[calc(env(safe-area-inset-top)+16px)] text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">Campaign · III of III</p>
            <h1 className="mt-0.5 font-heading text-[21px] leading-tight text-ink">{target.name}</h1>
            {theme && <ThemeDivider theme={theme} small className="mt-2" />}
          </header>
        ) : (
          <header className="relative">
            {/* The realm, and the man Heaven sent to take it, standing in it. */}
            <div className="cs-banner relative overflow-hidden" style={{ height: "min(46vh, 340px)" }}>
              {banner && <DaoImg src={banner} alt="" noFade className="cq-art absolute inset-0 h-full w-full object-cover" />}
              {foe && (
                <img
                  src={foe}
                  alt=""
                  decoding="async"
                  className="cs-foe absolute bottom-[10%] right-[-4%] h-[86%] w-auto max-w-[62%] object-contain object-bottom"
                />
              )}
              <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent" />
            </div>
            <div className="relative mx-auto -mt-14 max-w-2xl px-5 text-center">
              <div className="cq-seal relative mx-auto h-24 w-24">
                {ruler?.portraitUrl ? (
                  <DaoImg
                    src={smallArt(ruler.portraitUrl) ?? ruler.portraitUrl}
                    alt={target.rulerName}
                    className="cs-medallion h-24 w-24 rounded-full object-cover object-top"
                  />
                ) : (
                  <span className="cs-medallion block h-24 w-24 rounded-full bg-paper-4" />
                )}
                {design?.glyph && (
                  <span aria-hidden className="book-seal absolute -bottom-1 -right-2 grid h-9 w-9 place-items-center rounded-[4px] font-heading text-[18px]">
                    {design.glyph}
                  </span>
                )}
              </div>
              <p className="cq-rise mt-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.5s" }}>
                Campaign · {stage} of III
              </p>
              <h1 className="cq-rise mt-0.5 font-heading text-[26px] leading-tight text-ink" style={{ animationDelay: "0.65s" }}>
                {target.name}
              </h1>
              <p className="cq-rise mt-1 text-[12.5px] italic text-ink-3" style={{ animationDelay: "0.8s" }}>
                {target.rulerName} · against {target.enemyName}
              </p>
              {theme && <ThemeDivider theme={theme} className="cq-rise mt-3" />}
            </div>
          </header>
        )}
        <div className="relative mx-auto max-w-2xl px-4 pt-4" style={{ paddingBottom: "calc(40px + var(--safe-bottom))" }}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};
