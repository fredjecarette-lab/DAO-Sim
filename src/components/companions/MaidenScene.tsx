import React, { useEffect, useRef, useState } from "react";
import { LoreScope } from "../ui/LoreText";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import type { PivotalSceneData } from "../../data/companionIllustrations";
import { sceneText } from "../ui/SceneText";
import { Button, InkIcon, ItemIcon, cx, useSceneLayer } from "../ui";
import { DaoImg } from "../DaoImg";
import { Lightbox } from "../world/Lightbox";
import { emitGearCelebration } from "../skills/craftLoot";
import { usePref, withoutStatNumbers } from "../../game/prefs";
import { capClass, ThemeDivider, ThemeFrame } from "./bookThemes";
import { type MaidenLook, Medallion } from "./maidenLook";

/**
 * A realm maiden's own moments (her tale, her court, her bond scenes, her pact and wedding) in her campaign's manner:
 * windows over her painting, never one long page. Each opens on a title card (her seal, the moment's name, her
 * divider) that stands a moment or goes at a tap; then the moment on her paper with her flourishes, her portrait set
 * over its edge. A landscape painting is shown whole in a thin frame of her ink above it; a tall one is the backdrop.
 */

const TITLE_MS = 2400;

export const MaidenWindow: React.FC<{
  look: MaidenLook;
  /** Changes for each new moment: a new key opens on its title card again. */
  momentKey: string;
  art?: string;
  /** "wide": a 16:9 painting shown whole above the words; "tall": a portrait painting behind everything. */
  plate: "wide" | "tall";
  artFilter?: string;
  title: string;
  eyebrow?: string;
  portrait?: string;
  portraitAlt: string;
  onClose: () => void;
  /** The buttons under the words. Given as a function, it receives the scene's own exit (the fade ✕ and Escape
   * use), so a “Continue” leaves the same way instead of popping out. */
  footer: React.ReactNode | ((leave: () => void) => React.ReactNode);
  children: React.ReactNode;
  /** A moment read in pages: each new page opens its words at the top. */
  pageKey?: string;
  /** Her medallion over the window: stamped in (the default), standing still, or left out where the painting
   * above already shows her (owner, Dec 2026: it “kinda jumps every time”). */
  seal?: "stamp" | "still" | "none";
}> = ({ look, momentKey, art, plate, artFilter, title, eyebrow, portrait, portraitAlt, onClose, footer, children, pageKey, seal = "stamp" }) => {
  const [titled, setTitled] = useState<string | null>(null);
  const [enlarged, setEnlarged] = useState(false);
  const [wideArt, setWideArt] = useState<string | null>(null);
  const showTitle = titled !== momentKey;
  const { theme } = look;

  useEffect(() => {
    if (!showTitle) return;
    const t = window.setTimeout(() => setTitled(momentKey), TITLE_MS);
    return () => window.clearTimeout(t);
  }, [showTitle, momentKey]);
  // The one scene entrance and exit; the page beneath rests while the scene covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const closeRef = useRef(closeScene);
  closeRef.current = closeScene;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !enlarged && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enlarged]);

  return createPortal(
    <LoreScope>
    <div role="dialog" aria-modal="true" aria-label={title} className={cx("campaign-scene book-ink fixed inset-0 z-[60] overflow-clip bg-[#0d0b09]", sceneClass)} style={look.style}>
      {art && wideArt === art && (
        // A landscape painting behind a tall moment (a few of the nights are painted 4:3): shown whole at the top, over
        // a soft, still copy of itself that fills the rest of the screen.
        <img aria-hidden src={art} alt="" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl" style={{ filter: artFilter }} />
      )}
      {art && (
        <img
          key={art}
          src={art}
          alt=""
          decoding="async"
          onLoad={(e) => {
            const im = e.currentTarget;
            if (plate === "tall" && im.naturalWidth > im.naturalHeight * 1.05) setWideArt(art);
          }}
          className={cx(
            "cs-paint absolute inset-0 h-full w-full",
            wideArt === art ? "object-contain object-[50%_18%]" : "object-cover",
            plate === "tall" && wideArt !== art && "object-top"
          )}
          style={{ filter: artFilter }}
        />
      )}
      <div aria-hidden className={cx("cs-shade absolute inset-0", showTitle && "cs-shade-deep")} />
      <button
        type="button"
        onClick={closeScene}
        aria-label="Close"
        className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]"
      >
        <InkIcon name="close" size={18} />
      </button>

      <div
        key={showTitle ? `title-${momentKey}` : `read-${momentKey}`}
        className="cs-window absolute inset-0 flex flex-col"
        style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "var(--safe-bottom)" }}
      >
        {showTitle ? (
          <button type="button" onClick={() => setTitled(momentKey)} className="cs-dark relative flex flex-1 flex-col items-center justify-center px-8 text-center" aria-label="Go on">
            <span className="relative grid place-items-center">
              <span aria-hidden className="cq-ray cs-ray absolute h-64 w-64 rounded-full" />
              <span className="cq-seal book-seal relative grid h-24 w-24 place-items-center rounded-[6px] font-heading text-[48px]">{look.glyph ?? "緣"}</span>
            </span>
            {eyebrow && (
              <p className="cq-rise mt-7 text-[12px] font-bold uppercase tracking-[0.3em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.8s" }}>
                {eyebrow}
              </p>
            )}
            <h2 className={cx("cq-rise font-heading text-[30px] leading-tight text-white", eyebrow ? "mt-2" : "mt-7")} style={{ animationDelay: "1s" }}>
              {title}
            </h2>
            <ThemeDivider theme={theme} className="cq-rise mt-4" />
          </button>
        ) : (
          // One column that scrolls as a whole (owner, Dec 2026: long words started low and scrolled in a small box under
          // her flourishes): the painting rides up out of the way and the words get the whole screen; a short moment
          // still sits at the foot of the screen.
          <div key={pageKey} className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="flex min-h-full flex-col">
              {art && plate === "wide" ? (
                // The painting whole, in a thin frame of her ink (tap to see it full screen).
                <button type="button" onClick={() => setEnlarged(true)} aria-label="Enlarge the painting" className="book-painting-frame cs-dark mx-3 mt-16 shrink-0 cursor-zoom-in">
                  <DaoImg src={art} alt={title} className="aspect-video w-full object-cover" style={{ filter: artFilter }} />
                </button>
              ) : art ? (
                <button type="button" onClick={() => setEnlarged(true)} aria-label="Enlarge the painting" className="min-h-[38vh] flex-1 cursor-zoom-in" />
              ) : null}
              <div className={cx("flex-1", seal === "none" ? "min-h-6" : "min-h-[56px]")} />
              <section className={cx("cs-card relative mx-3 mb-3 flex flex-col", look.paper, capClass(theme))}>
                <ThemeFrame theme={theme} />
                {seal !== "none" && <Medallion url={portrait} glyph={look.glyph} alt={portraitAlt} size={76} still={seal === "still"} />}
                <div className={cx("relative px-5 pb-2", seal === "none" ? "pt-6" : "pt-11")}>
                  {eyebrow && <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">{eyebrow}</p>}
                  <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{title}</h2>
                  <ThemeDivider theme={theme} small className="mt-2" />
                  <div className="mt-3">{children}</div>
                </div>
                {/* Inside her corners, never over them. */}
                <div className="cs-foot relative">{typeof footer === "function" ? footer(closeScene) : footer}</div>
              </section>
            </div>
          </div>
        )}
      </div>
      <Lightbox plates={enlarged && art ? [{ title, subtitle: eyebrow ?? "", imageUrl: art }] : null} index={0} onIndex={() => {}} onClose={() => setEnlarged(false)} />
    </div>
    </LoreScope>,
    document.body
  );
};

/** Her prose: the first letter set in her book's way, *actions* in italics, paragraphs apart. */
export const MaidenProse: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-3">
    {text.split(/\n\n+/).map((para, i) => (
      <p key={i} className={cx("whitespace-pre-line text-[14.5px] leading-[1.7] text-ink", i === 0 && !/^\s*[“‘"]/.test(para) && "story-prose")}>
        {sceneText(para, "text-ink-3")}
      </p>
    ))}
  </div>
);

/** A pivotal scene of hers (PivotalSceneModal hands a maiden's here). */
export const MaidenScene: React.FC<{ scene: PivotalSceneData; look: MaidenLook; onClose: () => void }> = ({ scene, look, onClose }) => {
  const showChoiceEffects = usePref("showChoiceEffects");
  const statLine = showChoiceEffects ? scene.statLine : withoutStatNumbers(scene.statLine);
  // A keepsake the scene leaves gets its grade's moment once the scene has opened.
  useEffect(() => {
    const k = scene.keepsake;
    if (!scene.celebrate || !k) return;
    const t = window.setTimeout(() => emitGearCelebration(k), 700);
    return () => window.clearTimeout(t);
  }, [scene.id]);
  const eyebrow = scene.sealText && !scene.subtitle?.includes(scene.sealText) ? `${scene.sealText} · ${scene.subtitle}` : scene.subtitle;
  return (
    <MaidenWindow
      look={look}
      momentKey={scene.id}
      art={scene.backdropUrl}
      plate="wide"
      artFilter={scene.isFadeToBlack ? "sepia(0.12) brightness(0.9) contrast(1.06)" : undefined}
      title={scene.title}
      eyebrow={eyebrow}
      portrait={scene.companionPortrait}
      portraitAlt={scene.companionName ?? ""}
      onClose={onClose}
      footer={(leave) => (
        <>
          {statLine && <p className="mb-2 text-center text-[12px] font-semibold tabular-nums text-jade">{statLine}</p>}
          {scene.action ? (
            <div className="grid grid-cols-2 gap-2">
              <Button variant="ghost" onClick={leave}>
                Continue
              </Button>
              <Button
                variant="gold"
                onClick={() => {
                  const run = scene.action!.run;
                  onClose();
                  run();
                }}
              >
                {scene.action.label}
              </Button>
            </div>
          ) : (
            <Button variant="primary" block onClick={leave}>
              Continue
            </Button>
          )}
        </>
      )}
    >
      <MaidenProse text={scene.narrative} />
      {scene.innerThought && (
        <blockquote className="book-voice mt-3 border-l-[3px] border-[color:var(--book-ink)] pl-3 font-heading text-[13.5px] italic leading-relaxed">
          &ldquo;{scene.innerThought}&rdquo;
        </blockquote>
      )}
      {scene.keepsake && (
        <div className="cs-choice mt-4 flex items-center gap-3 rounded-lg p-3">
          <ItemIcon kind="gear" itemKey={scene.keepsake.slot} artKey={scene.keepsake.recipeId} rarity={scene.keepsake.rarity} size={52} />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[color:var(--book-ink)]">Keepsake</p>
            <p className="font-heading text-[15px] leading-snug text-ink">{scene.keepsake.name}</p>
            <p className="mt-0.5 text-[12px] font-semibold text-jade">{scene.keepsake.note}</p>
          </div>
        </div>
      )}
    </MaidenWindow>
  );
};
