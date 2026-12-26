import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import "./concord.css";
import type { GameState } from "../../types/game";
import type { ConcordSceneDef } from "../../data/concord/types";
import { CONCORD_TUNING, weightOf } from "../../game/concord";
import { personalize } from "../../game/playerName";
import { markArtSeen } from "../../game/artSeen";
import { usePref } from "../../game/prefs";
import { haptic } from "../../utils/haptics";
import { LoreScope } from "../ui/LoreText";
import { Button, InkIcon, cx, useSceneLayer } from "../ui";
import { ArtView } from "../ArtView";
import { BOOK_THEMES, blendThemes, capClass, themeStyle, ThemeDivider, ThemeFrame, type PageTheme } from "../companions/bookThemes";
import { MaidenProse } from "../companions/MaidenScene";
import { MemberFaces, MemberMedallions, PairPortraits } from "./ConcordParts";
import { fanfareOf, maidenInk, maidenInkDay, nameOf, sceneArt, tallScene, TONE_SEAL } from "./concordView";

/** The Concord's own page: the Chronicle's imperial paper, in gold. */
const PAPER = BOOK_THEMES.chronicle;
export const CONCORD_STYLE = { "--book-ink-light": "#8a5a12", "--book-ink-dark": "#e8c069", ...themeStyle(PAPER) } as React.CSSProperties;
const TITLE_MS = 2800;

/**
 * A scene's page: the whole court keeps the Concord's imperial gold; two or three of them meet on a page married from
 * their own (blendThemes: her paper into hers, their patterns woven, their corners crosswise, a divider whose emblems
 * meet at the seam), in their own inks (`--cc-ink-<i>`, concord.css .cc-blend), the title running from one ink to the other.
 */
export function scenePage(members: string[]): { theme: PageTheme; style: React.CSSProperties; blended: boolean } {
  const own = members.map((id) => BOOK_THEMES[id]).filter(Boolean);
  if (members.length > 3 || own.length !== members.length) return { theme: PAPER, style: CONCORD_STYLE, blended: false };
  const theme = blendThemes(own);
  const inks: Record<string, string> = {};
  members.forEach((id, i) => {
    inks[`--cc-ink-${i}-l`] = maidenInkDay(id);
    inks[`--cc-ink-${i}-d`] = maidenInk(id);
  });
  return {
    theme,
    blended: true,
    style: { ...themeStyle(theme), ...inks, "--cc-n": members.length, "--book-ink-light": maidenInkDay(members[0]), "--book-ink-dark": maidenInk(members[0]) } as React.CSSProperties,
  };
}

/**
 * A summit of the Concord, read like a night in her chambers (RealmHall › NightScene): a title card with their seals,
 * the painting whole above the words (tap to see it full screen), its pages one at a time, then the question, three
 * answers, the reply and how it ends. A first summit is held at the answer (`onAnswer`); read again, nothing is spent.
 * A couple's kiss and the whole court open in a slow gold bloom.
 */
export const ConcordScene: React.FC<{
  game: GameState;
  scene: ConcordSceneDef;
  /** Never seen: the answer holds the summit. */
  first: boolean;
  onAnswer: (index: number) => void;
  onClose: () => void;
}> = ({ game, scene: s, first, onAnswer, onClose }) => {
  const [phase, setPhase] = useState<"title" | "read">("title");
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [viewing, setViewing] = useState(false);
  const [held] = useState(first);
  const [tall, setTall] = useState(() => tallScene(s.id));
  const showNumbers = usePref("showChoiceEffects");
  const scroller = useRef<HTMLDivElement>(null);
  const full = sceneArt(s.id);
  const fanfare = fanfareOf(s);
  const before = game.concord?.answers?.[s.id];
  const pages = s.pages.length;
  const asking = phase === "read" && step === pages;
  const ending = phase === "read" && step > pages;
  const chosen = answer !== null ? s.answers[answer] : null;
  const page = useMemo(() => scenePage(s.members), [s.members]);
  const PAPER_ = page.theme;

  useEffect(() => {
    if (phase !== "title") return;
    const t = window.setTimeout(() => setPhase("read"), TITLE_MS);
    // Felt as they arrive: the court one by one; two or three meeting (a kiss's heart after).
    const feel = window.setTimeout(() => (s.members.length > 3 ? haptic.cascade(s.members.length) : haptic.meet()), s.members.length > 3 ? 250 : 760);
    const beat = fanfare === "kiss" ? window.setTimeout(() => haptic.heartbeat(), 1350) : 0;
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(feel);
      window.clearTimeout(beat);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);
  useEffect(() => {
    if (phase === "read" && full) markArtSeen(full);
  }, [phase, full]);
  // Each page opens at its top.
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [step]);
  // The one scene entrance and exit; the page beneath rests while the scene covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const closeRef = useRef(closeScene);
  closeRef.current = closeScene;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !viewing && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewing]);

  // Behind a scene without a painting: night, warmed by each of their inks.
  const glow = useMemo(
    () =>
      s.members
        .slice(0, 3)
        .map((id, i, a) => `radial-gradient(60% 40% at ${a.length === 1 ? 50 : 15 + (70 * i) / (a.length - 1)}% 30%, color-mix(in srgb, ${maidenInk(id)} 30%, transparent), transparent 70%)`)
        .join(", "),
    [s.members]
  );

  const choose = (i: number) => {
    setAnswer(i);
    if (held) {
      onAnswer(i);
      if (fanfare === "court") haptic.fanfare();
      else if (fanfare === "kiss") haptic.surge();
      else haptic.confirm();
    } else haptic.select();
    setStep(pages + 1);
  };

  const warmed = chosen?.warms ? nameOf(game, chosen.warms) : null;
  const bloom = fanfare && (phase === "title" || ending);

  return createPortal(
    <LoreScope>
      <div role="dialog" aria-modal="true" aria-label={s.title} className={cx("concord campaign-scene book-ink fixed inset-0 z-[60] overflow-clip", page.blended && "cc-blend", sceneClass)} style={page.style}>
        {/* The painting behind it all: a tall one as it is, a wide one darkened under its own whole copy. */}
        {full ? (
          <img
            key={full}
            src={full}
            alt=""
            decoding="async"
            onLoad={(e) => setTall(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)}
            className={cx("cs-paint absolute inset-0 h-full w-full object-cover", tall ? "object-top" : "cc-scene-back")}
          />
        ) : (
          <div aria-hidden className="absolute inset-0" style={{ background: glow }} />
        )}
        <div aria-hidden className={cx("cs-shade absolute inset-0", phase === "title" && "cs-shade-deep")} />
        {bloom && <Bloom kind={fanfare} />}

        <button
          type="button"
          onClick={closeScene}
          aria-label="Close"
          data-haptic="none"
          className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]"
        >
          <InkIcon name="close" size={18} />
        </button>

        <div key={phase} className="cs-window absolute inset-0 flex flex-col" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "var(--safe-bottom)" }}>
          {phase === "title" ? (
            <button type="button" onClick={() => setPhase("read")} aria-label="Go on" className="cs-dark relative flex flex-1 flex-col items-center justify-center px-8 text-center">
              <span className="relative grid place-items-center">
                <span aria-hidden className="cq-ray cs-ray absolute h-64 w-64 rounded-full" />
                <MemberFaces game={game} members={s.members} size={s.members.length > 5 ? 32 : 64} overlap={s.members.length > 5 ? 0.18 : 0.12} motion={s.members.length > 3 ? "rise" : "meet"} />
              </span>
              <p className={cx("cq-rise mt-8 text-[12px] font-bold uppercase tracking-[0.3em]", page.blended ? "cc-blend-night cc-ink-grad" : "text-[color:var(--book-ink)]")} style={{ animationDelay: "0.9s" }}>
                {s.place}
              </p>
              <h2 className="cq-rise mt-2 font-heading text-[30px] leading-tight text-white" style={{ animationDelay: "1.1s" }}>
                {s.title}
              </h2>
              <ThemeDivider theme={PAPER_} className={cx("cq-rise mt-4", page.blended && "cc-blend-night")} />
              <p className="cq-rise mt-3 text-[12.5px] italic text-white/70" style={{ animationDelay: "1.4s" }}>
                {s.members.length > 3 ? "The Concord of Thrones" : s.members.map((id) => nameOf(game, id)).join(" · ")}
              </p>
            </button>
          ) : (
            <div ref={scroller} key={step} className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="flex min-h-full flex-col">
                {full && !tall ? (
                  <button type="button" onClick={() => setViewing(true)} aria-label="See the painting whole" data-art-tap className="cc-plate cs-dark mt-14 shrink-0 cursor-zoom-in overflow-hidden">
                    <img src={full} alt={s.title} decoding="async" className="block h-auto w-full" />
                  </button>
                ) : full ? (
                  <button type="button" onClick={() => setViewing(true)} aria-label="See the painting whole" className="min-h-[40vh] flex-1 cursor-zoom-in" />
                ) : (
                  <span className="cc-plate mx-3 mt-16 block aspect-[4/3] shrink-0 overflow-hidden rounded-md">
                    <PairPortraits game={game} members={s.members} />
                  </span>
                )}
                <div className="min-h-[52px] flex-1" />
                <section className={cx("cs-card book-paper book-themed book-ink relative mx-3 mb-3 flex flex-col", capClass(PAPER_))}>
                  <ThemeFrame theme={PAPER_} />
                  <MemberMedallions game={game} members={s.members} size={s.members.length > 3 ? 44 : 54} />
                  <div className="relative px-5 pb-2 pt-10">
                    <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--book-ink)]">{s.place}</p>
                    <h2 className={cx("mt-1 text-center font-heading text-[22px] leading-tight text-ink", page.blended && "cc-ink-grad")}>{s.title}</h2>
                    <ThemeDivider theme={PAPER_} small className="mt-2" />
                    <div className="mt-3">
                      {asking ? (
                        <MaidenProse text={personalize(s.ask)} />
                      ) : ending && chosen ? (
                        <div className="space-y-3">
                          <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(chosen.label)}</p>
                          <MaidenProse text={personalize(chosen.reply)} />
                          <ThemeDivider theme={PAPER_} small />
                          <MaidenProse text={personalize(s.close)} />
                        </div>
                      ) : (
                        <MaidenProse text={personalize(s.pages[step] ?? "")} />
                      )}
                    </div>
                  </div>
                  <div className="cs-foot relative">
                    {asking ? (
                      <div className="space-y-2">
                        {s.answers.map((a, i) => {
                          const tone = TONE_SEAL[a.tone] ?? TONE_SEAL.neutral;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => choose(i)}
                              data-haptic="none"
                              className="cs-choice pressable flex min-h-[48px] w-full items-center gap-3 rounded-md px-3 py-2 text-left"
                            >
                              <span aria-hidden className={cx("font-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] text-[17px] leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]", tone.seal)}>
                                {tone.glyph}
                              </span>
                              <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
                              {!held && before === i && <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[color:var(--book-ink)]">Yours</span>}
                            </button>
                          );
                        })}
                      </div>
                    ) : ending ? (
                      <>
                        {held && showNumbers && (
                          <p className="mb-2 text-center text-[12px] font-semibold tabular-nums text-jade">
                            +{CONCORD_TUNING.affection} Affection · +{CONCORD_TUNING.trust} Trust each{warmed ? ` · ${warmed} +${CONCORD_TUNING.warmed}` : ""} · Concord +{weightOf(s)}
                          </p>
                        )}
                        <Button variant="primary" block onClick={closeScene}>
                          {s.kind === "court" ? "Rise" : "Leave them be"}
                        </Button>
                      </>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="flex gap-1.5" aria-label={`Page ${step + 1} of ${pages}`}>
                          {s.pages.map((_, i) => (
                            <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= step ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
                          ))}
                        </span>
                        <Button variant="primary" className="flex-1" data-haptic="turn" onClick={() => setStep((x) => x + 1)}>
                          Go on
                        </Button>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
        {viewing && full && <ArtView images={[{ src: full }]} onClose={() => setViewing(false)} />}
      </div>
    </LoreScope>,
    document.body
  );
};

/** The gold bloom of a kiss or of the whole court: light opening behind them, petals (or gold leaf) drifting down. */
const Bloom: React.FC<{ kind: "kiss" | "court" }> = ({ kind }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <span className="cc-bloom absolute left-1/2 top-[38%] h-[120vw] w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full" />
    {PETALS.map((p, i) => (
      <span
        key={i}
        className={cx("cc-petal absolute top-0", kind === "court" && "cc-petal-gold")}
        style={{ left: `${p.x}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
      />
    ))}
  </div>
);
const PETALS = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  size: 7 + ((i * 5) % 6),
  delay: ((i * 0.83) % 6) + 0.4,
  dur: 6 + ((i * 1.3) % 4),
}));
