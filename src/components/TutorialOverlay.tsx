import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { CheckCircle2, Gift, Hand, Sparkles } from "lucide-react";
import type { GameState, JumpTarget } from "../types/game";
import {
  TUTORIAL_REWARD_STONES,
  TUTORIAL_STEPS,
  TutorialStep,
  isTutorialStepDone,
} from "../data/tutorialSteps";
import { appendLog } from "../game/engine";
import { DaoImg } from "./DaoImg";
import { TutorialDiagram } from "./TutorialVisuals";

// Story-themed spotlight tutorial: dims the screen, cuts a luminous frame around one
// element (marked with data-tutorial="…") and presents an illustrated Cloudpeak scroll
// narrated by an in-world sect mentor. Action steps advance automatically once done.

interface TutorialOverlayProps {
  game: GameState;
  setGame: Dispatch<SetStateAction<GameState>>;
  /** Don't start or show the tutorial (e.g. while the character creator is open). */
  paused: boolean;
  /** Opens a tab / sub-screen (App's handleActionJump). */
  onNavigate: (tab: JumpTarget, sub?: string) => void;
}

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface View {
  targetId: string | null;
  rect: Box | null;
  /** Another dialog (minigame, breakthrough, chat…) is open: step aside. */
  dialogOpen: boolean;
  /** Target sits in the sticky top bar itself (never "off-screen"). */
  pinned?: boolean;
}

const HOLE_PAD = 6;
const CELEBRATE_MS = 1400;
const MISSING_TARGET_MS = 5000;
/** Bottom edge of the sticky top bar (or a full-screen page's header): targets under it are off-screen. */
function headerBottom(): number {
  let bottom = 0;
  document.querySelectorAll<HTMLElement>("[data-app-topbar]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.height > 0) bottom = Math.max(bottom, r.bottom);
  });
  return bottom || 60;
}
/** Height of the fixed bottom nav (0 while a full-screen page covers it). */
/**
 * Scrolls a target so the tutorial card fits beside it: centred when there is room,
 * otherwise high on the screen so the card can sit below (tall cards on small phones).
 */
function scrollTargetIntoRoom(el: HTMLElement, cardHeight: number) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  let desiredTop = (vh - r.height) / 2;
  if (vh - (desiredTop + r.height) - 16 < cardHeight + 8) {
    desiredTop = Math.max(headerBottom() + 12, vh - cardHeight - r.height - 28);
  }
  // Full-screen pages (a companion's profile, a hall) scroll inside their own container, not the window.
  let box: HTMLElement | null = el.parentElement;
  while (box && box !== document.body) {
    const oy = getComputedStyle(box).overflowY;
    if ((oy === "auto" || oy === "scroll") && box.scrollHeight > box.clientHeight + 4) break;
    box = box.parentElement;
  }
  if (box && box !== document.body) box.scrollBy({ top: r.top - desiredTop, behavior: "smooth" });
  else window.scrollBy({ top: r.top - desiredTop, behavior: "smooth" });
}

function navHeight(): number {
  if (document.querySelector("[data-tutorial-host]")) return 0;
  const nav = document.querySelector<HTMLElement>("[data-app-bottomnav]");
  return nav ? nav.getBoundingClientRect().height : 64;
}
/** Dialogs the tutorial steps aside for (its own card and host pages like the Journal don't count). */
const OTHER_DIALOG = '[role="dialog"]:not([data-tutorial-card]):not([data-tutorial-host])';

/** Starts the story initiation tutorial again from Scroll I (from Guide or Settings). No gifts or reward. */
export function startTutorialReplay(prev: GameState): GameState {
  return {
    ...prev,
    tutorial: {
      ...prev.tutorial,
      status: "active",
      step: 0,
      startedStep: -1,
      base: 0,
      explainOnly: false,
      giftNote: "",
      replay: true,
    },
  };
}

/** Applies a step's setup once: gift, starting measure, explain-only mode. */
function beginStep(prev: GameState): GameState {
  const t = prev.tutorial;
  if (t.status !== "active" || t.startedStep === t.step) return prev;
  const step = TUTORIAL_STEPS[t.step];
  if (!step) return finishTutorial(prev, false);
  let explainOnly = step.kind === "action" && Boolean(step.explainIf?.(prev));
  let grant = !explainOnly && step.grant ? step.grant(prev) : null;
  // Replays never hand out gifts: if a gift would be needed, just explain instead.
  if (grant && grant.note && t.replay) {
    explainOnly = true;
    grant = null;
  }
  const next: GameState = grant ? { ...prev, ...grant.patch } : prev;
  return {
    ...next,
    log: grant?.note ? appendLog(next.log, next.day, `Initiation: ${grant.note}`) : next.log,
    tutorial: {
      ...t,
      startedStep: t.step,
      base: step.measure ? step.measure(next) : 0,
      explainOnly,
      giftNote: grant?.note ?? "",
    },
  };
}

function finishTutorial(prev: GameState, skipped: boolean): GameState {
  const t = prev.tutorial;
  const pay = !skipped && !t.rewarded && !t.replay;
  return {
    ...prev,
    stones: prev.stones + (pay ? TUTORIAL_REWARD_STONES : 0),
    tourDismissed: true,
    log: appendLog(
      prev.log,
      prev.day,
      skipped
        ? "Initiation paused. You can reopen the scroll any time from the Guide."
        : pay
        ? `Cloudpeak Initiation complete! The elders bestow ${TUTORIAL_REWARD_STONES} Spirit Stones.`
        : "Cloudpeak Initiation scroll complete."
    ),
    tutorial: {
      ...t,
      status: "done",
      giftNote: "",
      explainOnly: false,
      rewarded: t.rewarded || pay,
    },
  };
}

function resolveNav(step: TutorialStep, game: GameState) {
  return typeof step.nav === "function" ? step.nav(game) : step.nav;
}

/** First listed target that is on the page, visible and not disabled. */
function findTarget(step: TutorialStep | undefined): { id: string; el: HTMLElement } | null {
  for (const tg of step?.targets ?? []) {
    const el = document.querySelector<HTMLElement>(`[data-tutorial="${tg.id}"]`);
    if (!el) continue;
    if ((el as HTMLButtonElement).disabled) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    return { id: tg.id, el };
  }
  return null;
}

const sameBox = (a: Box | null, b: Box | null) =>
  a === b ||
  (!!a &&
    !!b &&
    a.top === b.top &&
    a.left === b.left &&
    a.width === b.width &&
    a.height === b.height);

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
  game,
  setGame,
  paused,
  onNavigate,
}) => {
  const t = game.tutorial;
  const active = t.status === "active";
  const stepIdx = t.step;
  const step = TUTORIAL_STEPS[stepIdx] as TutorialStep | undefined;
  const started = active && t.startedStep === stepIdx;
  const isAction = step?.kind === "action" && !t.explainOnly;

  const [view, setView] = useState<View>({ targetId: null, rect: null, dialogOpen: false });
  const [celebrate, setCelebrate] = useState<number | null>(null);
  const [confirmSkip, setConfirmSkip] = useState(false);
  const [missing, setMissing] = useState(false);
  const [cardH, setCardH] = useState(310);
  const cardHRef = useRef(310);
  cardHRef.current = cardH;
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const cardRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef(onNavigate);
  navRef.current = onNavigate;
  const gameRef = useRef(game);
  gameRef.current = game;

  // 1. A fresh save starts the tutorial once the character creator is closed.
  useEffect(() => {
    if (t.status === "pending" && !paused) {
      setGame((prev) =>
        prev.tutorial.status === "pending"
          ? { ...prev, tutorial: { ...prev.tutorial, status: "active", step: 0, startedStep: -1 } }
          : prev
      );
    }
  }, [t.status, paused, setGame]);

  // 2. Set up each step once (gift + starting measure). Saved, so a reload resumes here.
  useEffect(() => {
    if (active && t.startedStep !== stepIdx) setGame(beginStep);
  }, [active, stepIdx, t.startedStep, setGame]);

  // 3. Open the right screen when a step starts (also after a reload).
  const navigatedRef = useRef<number>(-1);
  useEffect(() => {
    if (!active) {
      navigatedRef.current = -1;
      return;
    }
    if (paused || navigatedRef.current === stepIdx || !step) return;
    navigatedRef.current = stepIdx;
    setConfirmSkip(false);
    const nav = resolveNav(step, gameRef.current);
    if (nav) navRef.current(nav.tab, nav.sub);
  }, [active, paused, stepIdx, step]);

  // 4. Action steps finish by themselves once the game shows the player did it.
  useEffect(() => {
    if (!started || !step || !isAction || celebrate !== null) return;
    if (isTutorialStepDone(step, game, t.base)) setCelebrate(stepIdx);
  }, [game, started, step, isAction, celebrate, stepIdx, t.base]);

  useEffect(() => {
    if (celebrate === null) return;
    const id = window.setTimeout(() => {
      advance(celebrate);
      setCelebrate(null);
    }, CELEBRATE_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celebrate]);

  // 5. Find and follow the highlighted element (scroll, resize, layout changes).
  useEffect(() => {
    if (!active || paused || !step) return;
    let scrolledKey = "";
    let missingSince: number | null = null;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const dialogOpen = Boolean(
        document.querySelector(OTHER_DIALOG)
      );
      const found = findTarget(step);
      let rect: Box | null = null;
      if (found) {
        const r = found.el.getBoundingClientRect();
        rect = {
          top: Math.round(r.top),
          left: Math.round(r.left),
          width: Math.round(r.width),
          height: Math.round(r.height),
        };
        const key = `${stepIdx}:${found.id}`;
        if (key !== scrolledKey && !dialogOpen && !found.el.closest("[data-app-topbar]")) {
          // Decided once the card has been measured (its height says whether it fits beside the target).
          if (cardHRef.current > 0) scrolledKey = key;
          const vh = window.innerHeight;
          // Off screen, or on screen with no room for the card above or below it (a tall card on a
          // phone would otherwise sit on top of the very button it points at).
          const room = Math.max(vh - r.bottom, r.top - headerBottom()) - 22;
          if (r.top < headerBottom() + 8 || r.bottom > vh - navHeight() - 8 || room < cardHRef.current + 8) {
            scrollTargetIntoRoom(found.el as HTMLElement, cardHRef.current);
          }
        }
        missingSince = null;
      } else if (missingSince === null) {
        missingSince = Date.now();
      }
      setMissing(missingSince !== null && Date.now() - missingSince > MISSING_TARGET_MS);
      setVp((p) =>
        p.w === window.innerWidth && p.h === window.innerHeight
          ? p
          : { w: window.innerWidth, h: window.innerHeight }
      );
      const pinned = Boolean(found?.el.closest("[data-app-topbar]"));
      setView((prev) =>
        prev.pinned === pinned &&
        prev.dialogOpen === dialogOpen &&
        prev.targetId === (found?.id ?? null) &&
        sameBox(prev.rect, rect)
          ? prev
          : { targetId: found?.id ?? null, rect, dialogOpen, pinned }
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const iv = window.setInterval(measure, 200);
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    return () => {
      window.clearInterval(iv);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [active, paused, step, stepIdx]);

  // Track rendered card height dynamically so it always sits cleanly above or below the target.
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const sync = () => {
      // Its full height, even while it is capped to fit beside the target (see cardFitH).
      const h = el.scrollHeight;
      if (h && Math.abs(h - cardH) > 1) setCardH(h);
    };
    sync();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(sync);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
    // started / paused / dialogOpen: the card may mount after this first ran (e.g. after a reload).
  }, [stepIdx, confirmSkip, celebratingFallback(celebrate, stepIdx), cardH, started, paused, view.dialogOpen]);

  // A card capped beside a cramped target opens at its end: the "Tap …" line is what matters there.
  const cappedFor = useRef("");
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el || el.clientHeight >= el.scrollHeight - 4) return;
    const key = `${stepIdx}:${view.targetId ?? ""}:${Math.round(el.clientHeight / 8)}`;
    if (cappedFor.current === key) return;
    cappedFor.current = key;
    el.scrollTop = el.scrollHeight;
  });

  const advance = (fromStep: number) => {
    setGame((prev) => {
      const pt = prev.tutorial;
      if (pt.status !== "active" || pt.step !== fromStep) return prev;
      if (fromStep + 1 >= TUTORIAL_STEPS.length) return finishTutorial(prev, false);
      return {
        ...prev,
        tutorial: { ...pt, step: fromStep + 1, giftNote: "", explainOnly: false },
      };
    });
  };

  const skipAll = () => {
    setConfirmSkip(false);
    setGame((prev) => (prev.tutorial.status === "active" ? finishTutorial(prev, true) : prev));
  };

  if (!active || paused || !step || !started || view.dialogOpen) return null;

  const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
  const celebrating = celebrate === stepIdx;
  const target = step.targets?.find((tg) => tg.id === view.targetId);
  const { w: vw, h: vh } = vp;

  // Hole around the target, clipped to the screen.
  const hole = view.rect
    ? {
        top: view.rect.top - HOLE_PAD,
        left: view.rect.left - HOLE_PAD,
        width: view.rect.width + HOLE_PAD * 2,
        height: view.rect.height + HOLE_PAD * 2,
      }
    : null;
  const clip = hole
    ? {
        top: Math.max(0, hole.top),
        left: Math.max(0, hole.left),
        bottom: Math.min(vh, hole.top + hole.height),
        right: Math.min(vw, hole.left + hole.width),
      }
    : null;
  const holeVisible = !!clip && clip.bottom - clip.top > 8 && clip.right - clip.left > 8;
  const offscreen =
    !!view.rect &&
    !view.pinned &&
    (view.rect.top + view.rect.height < headerBottom() + 4 || view.rect.top > vh - navHeight() - 4);

  // Card: below the hole if it fits, else above, else whichever side has more room.
  const cardW = Math.min(vw - 24, 424);
  const gap = 14;
  let cardTop: number;
  let placement: "below" | "above" | "center" = "center";
  // When the card fits neither above nor below the target (a tall card on a phone, a target that
  // can't scroll higher), it is capped to the larger side and scrolls inside, so it never covers it.
  let cardFitH: number | undefined;
  if (!holeVisible || !clip) {
    cardTop = (vh - cardH) / 2;
    placement = "center";
  } else {
    const below = vh - clip.bottom - gap;
    const above = clip.top - gap;
    if (below >= cardH + 8 && (below >= above || above < cardH + 8)) {
      cardTop = clip.bottom + gap;
      placement = "below";
    } else if (above >= cardH + 8) {
      cardTop = clip.top - gap - cardH;
      placement = "above";
    } else if (below >= above) {
      cardFitH = Math.max(160, below - 8);
      cardTop = clip.bottom + gap;
      placement = "below";
    } else {
      cardFitH = Math.max(160, above - 8);
      cardTop = clip.top - gap - cardFitH;
      placement = "above";
    }
  }
  const shownH = cardFitH ?? cardH;
  cardTop = Math.max(8, Math.min(vh - shownH - 8, cardTop));

  const blocker = (style: React.CSSProperties, key: string) => (
    <div key={key} aria-hidden="true" className="absolute" style={{ ...style, pointerEvents: "auto" }} />
  );
  const blockers =
    holeVisible && clip && !celebrating
      ? [
          blocker({ top: 0, left: 0, right: 0, height: clip.top }, "t"),
          blocker({ top: clip.bottom, left: 0, right: 0, bottom: 0 }, "b"),
          blocker({ top: clip.top, left: 0, width: clip.left, height: clip.bottom - clip.top }, "l"),
          blocker(
            { top: clip.top, left: clip.right, right: 0, height: clip.bottom - clip.top },
            "r"
          ),
        ]
      : [blocker({ inset: 0 }, "all")];

  const showButton = !isAction || isLast;
  const hint = isAction ? target?.hint : undefined;
  const targetCenterX = clip ? Math.max(24, Math.min(vw - 24, (clip.left + clip.right) / 2)) : vw / 2;

  return (
    <div className="fixed inset-0 z-[60]" style={{ pointerEvents: "none" }}>
      {/* Dimmed ink veil with a rounded cutout around the target control */}
      <svg aria-hidden="true" className="absolute inset-0" width={vw} height={vh}>
        <defs>
          <mask id="tutorial-hole-mask">
            <rect x="0" y="0" width={vw} height={vh} fill="white" />
            {holeVisible && hole && (
              <rect x={hole.left} y={hole.top} width={hole.width} height={hole.height} rx="12" fill="black" />
            )}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width={vw}
          height={vh}
          fill="rgba(22, 16, 10, 0.68)"
          mask="url(#tutorial-hole-mask)"
        />
      </svg>

      {/* Luminous gold ring + subtle corner seal markers around spotlighted element */}
      {holeVisible && hole && (
        <div
          aria-hidden="true"
          className="anim-tutorial-ring absolute rounded-xl"
          style={(() => {
            // Keep the ring (and its corner marks) on-screen for full-width targets like the top bar.
            const left = Math.max(5, hole.left);
            const right = Math.min(vw - 5, hole.left + hole.width);
            return { top: hole.top, left, width: Math.max(0, right - left), height: hole.height };
          })()}
        >
          <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-tl border-l-2 border-t-2 border-[#ffe28a]" />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-tr border-r-2 border-t-2 border-[#ffe28a]" />
          <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-bl border-b-2 border-l-2 border-[#ffe28a]" />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-br border-b-2 border-r-2 border-[#ffe28a]" />
        </div>
      )}

      {/* Subtle directional connector pin pointing toward the spotlighted button */}
      {holeVisible && clip && placement !== "center" && !celebrating && (
        <div
          aria-hidden="true"
          className="absolute h-3 w-3 -translate-x-1/2 rotate-45 border-[#d9b97e] bg-[#fbfaf6]"
          style={
            placement === "below"
              ? { top: cardTop - 6, left: targetCenterX, borderLeftWidth: 1, borderTopWidth: 1 }
              : { top: cardTop + shownH - 6, left: targetCenterX, borderRightWidth: 1, borderBottomWidth: 1 }
          }
        />
      )}

      {blockers}

      <div
        key={step.id}
        ref={cardRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby="tutorial-card-title"
        data-tutorial-card=""
        className="anim-scroll-unroll dao-scroll absolute max-h-[calc(100dvh-16px)] overflow-y-auto rounded-2xl border border-[#c4c0b7] bg-[#fbfaf6] text-[#1d1e23] shadow-2xl transition-[top] duration-200"
        style={{ top: cardTop, left: (vw - cardW) / 2, width: cardW, maxHeight: cardFitH, pointerEvents: "auto" }}
      >
        {/* Illustrated Scenic Header Ribbon */}
        <div className="relative h-20 w-full overflow-hidden border-b border-[#d9b97e]/70 sm:h-24">
          <DaoImg
            src={step.sceneUrl}
            alt={step.title}
            className="h-full w-full object-cover object-center"
            fallback={
              <div className="h-full w-full bg-gradient-to-br from-[#382d22] via-[#594734] to-[#282018]" />
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/95 via-[#141519]/55 to-[#141519]/25" />

          {/* Top Scroll Chapter Metadata & Skip Action */}
          <div className="absolute left-3 right-3 top-2 flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-semibold tracking-wide text-[#f2ca6b]">
              {step.chapterLabel} ·{" "}
              <span className="tabular-nums text-[#fbfaf6]">
                {stepIdx + 1}/{TUTORIAL_STEPS.length}
              </span>
            </span>
            {!isLast && !confirmSkip && (
              <button
                type="button"
                onClick={() => setConfirmSkip(true)}
                className="min-h-[32px] shrink-0 whitespace-nowrap rounded-md px-2 text-[11px] font-medium text-[#e9dec8] underline-offset-2 hover:bg-black/35 hover:text-white hover:underline"
              >
                Skip
              </button>
            )}
          </div>

          {/* Mentor Portrait & Identity anchored along bottom scrim */}
          <div className="absolute bottom-2 left-3 right-3 flex items-end gap-2.5">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#e8b954] bg-[#2c231b] shadow-md sm:h-12 sm:w-12">
              <DaoImg
                src={step.speaker.portraitUrl}
                alt={step.speaker.name}
                className="h-full w-full object-cover object-top"
                fallback={
                  <div
                    className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#f2ca6b]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {step.speaker.name.slice(0, 2)}
                  </div>
                }
              />
            </div>
            <div className="min-w-0 flex-1 pb-0.5">
              <div className="truncate text-xs font-semibold text-[#fbfaf6]">
                {step.speaker.name}
                <span className="font-normal text-[#d8cbb0]"> · {step.speaker.role}</span>
              </div>
              <h3
                id="tutorial-card-title"
                className="truncate text-sm font-semibold leading-tight text-[#f6dfa4] sm:text-base"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Thin Gold Scroll Progress Strip */}
        <div className="h-1 w-full overflow-hidden bg-[#e6e3dc]">
          <div
            className="h-full bg-gradient-to-r from-[#1b7a58] via-[#a46a10] to-[#e8b954] w-full transition-transform duration-300"
            style={{ transform: `translateX(${(((stepIdx + (celebrating ? 1 : 0)) / TUTORIAL_STEPS.length) * 100) - 100}%)` }}
          />
        </div>

        {/* Body Content */}
        <div className="p-3.5 sm:p-4">
          {confirmSkip ? (
            <div>
              <p
                className="text-sm font-semibold text-[#1d1e23]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Step away from Initiation?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#55555c]">
                You can replay the Cloudpeak Initiation any time from the menu (☰) in the top bar.
                {!game.tutorial.rewarded && !game.tutorial.replay
                  ? ` The elders’ gift of ${TUTORIAL_REWARD_STONES} Spirit Stones is only for finishing it.`
                  : ""}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSkip(false)}
                  className="btn-jade-sheen min-h-[44px] rounded-lg bg-[#1b7a58] px-3 text-sm font-semibold text-white hover:bg-[#156146]"
                >
                  Keep learning
                </button>
                <button
                  type="button"
                  onClick={skipAll}
                  className="min-h-[44px] rounded-lg border border-[#c4c0b7] bg-[#eeece6] px-3 text-sm font-semibold text-[#55555c] hover:text-[#1d1e23]"
                >
                  Skip
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Story Quote */}
              <p className="border-b border-[#e4dac4] pb-2 text-xs italic leading-relaxed text-[#4a4033]">
                {step.storyQuote}
              </p>

              {/* Gameplay Explanation */}
              <p className="mt-2 text-[13px] leading-relaxed text-[#1d1e23]">{step.body}</p>

              {/* Visual Mechanic Diagram */}
              <div className="mt-2.5 rounded-xl border border-[#dcd0b6] bg-[#eeece6]/90 px-2.5 py-1.5">
                <TutorialDiagram visualKey={step.visualKey} />
              </div>

              {t.giftNote && !celebrating && (
                <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-2.5 py-1.5 text-xs font-medium text-[#145c42]">
                  <Gift className="mt-px h-3.5 w-3.5 shrink-0" />
                  <span>{t.giftNote}</span>
                </p>
              )}

              {celebrating ? (
                <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-2.5 py-2 text-xs font-semibold text-[#145c42]">
                  <CheckCircle2 className="mt-px h-4 w-4 shrink-0" />
                  <span>Seal Attained! {step.doneText ?? ""}</span>
                </p>
              ) : hint ? (
                <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-[#e2cfa3] bg-[#f6f3ec] px-2.5 py-2 text-xs font-semibold text-[#7c4d08]">
                  <Hand className="mt-px h-4 w-4 shrink-0 text-[#a46a10]" />
                  <span>{hint}</span>
                </p>
              ) : isAction && !view.rect ? (
                <p className="mt-2 text-xs italic text-[#55555c]">Unfurling the hall…</p>
              ) : step.kind === "action" && t.explainOnly ? (
                <p className="mt-2 text-xs italic text-[#55555c]">
                  You have already mastered this rite: read ahead and continue when ready.
                </p>
              ) : null}

              {isLast && !t.rewarded && !t.replay && (
                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#a46a10]">
                  <Sparkles className="h-3.5 w-3.5" /> Elder Gift: {TUTORIAL_REWARD_STONES} Spirit Stones
                </p>
              )}

              {(showButton || offscreen || (isAction && missing)) && !celebrating && (
                <div className="mt-3 flex items-center gap-2">
                  {offscreen && (
                    <button
                      type="button"
                      onClick={() =>
                        {
                          const t = findTarget(step);
                          if (t) scrollTargetIntoRoom(t.el as HTMLElement, cardH);
                        }
                      }
                      className="min-h-[44px] flex-1 rounded-lg border border-[#c4c0b7] bg-[#eeece6] px-3 text-sm font-semibold text-[#1d1e23] hover:bg-[#e6e3dc]"
                    >
                      Locate Target
                    </button>
                  )}
                  {showButton && (
                    <button
                      type="button"
                      onClick={() =>
                        isLast
                          ? setGame((prev) =>
                              prev.tutorial.status === "active" ? finishTutorial(prev, false) : prev
                            )
                          : advance(stepIdx)
                      }
                      className="btn-amber-sheen min-h-[44px] flex-1 rounded-lg bg-[#a46a10] px-4 text-sm font-semibold text-[#fffdf8] shadow-sm hover:bg-[#8a570b]"
                    >
                      {isLast && !t.rewarded && !t.replay
                        ? `Claim ${TUTORIAL_REWARD_STONES} Stones`
                        : step.buttonLabel ?? "Continue"}
                    </button>
                  )}
                  {isAction && missing && !showButton && (
                    <button
                      type="button"
                      onClick={() => advance(stepIdx)}
                      className="min-h-[44px] px-2 text-xs text-[#7c6f5c] underline underline-offset-2 hover:text-[#1d1e23]"
                    >
                      Advance past step
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

function celebratingFallback(celebrate: number | null, stepIdx: number) {
  return celebrate === stepIdx;
}
