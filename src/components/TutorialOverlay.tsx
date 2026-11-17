import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { CheckCircle2, Gift, Hand, Sparkles } from "lucide-react";
import type { GameState, TabId } from "../types/game";
import {
  TUTORIAL_REWARD_STONES,
  TUTORIAL_STEPS,
  TutorialStep,
  isTutorialStepDone,
} from "../data/tutorialSteps";
import { appendLog } from "../game/engine";

// Spotlight tutorial: dims the screen, cuts a hole around one element (marked with
// data-tutorial="…") and explains it in a small card. Action steps advance by themselves
// once the game state shows the player did the thing. Steps are in data/tutorialSteps.ts.

interface TutorialOverlayProps {
  game: GameState;
  setGame: Dispatch<SetStateAction<GameState>>;
  /** Don't start or show the tutorial (e.g. while the character creator is open). */
  paused: boolean;
  /** Opens a tab / sub-screen (App's handleActionJump). */
  onNavigate: (tab: TabId, sub?: string) => void;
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
}

const HOLE_PAD = 6;
const CELEBRATE_MS = 1400;
const MISSING_TARGET_MS = 5000;
/** Fixed header height: targets under it count as off-screen. */
const HEADER_H = 52;
/** Fixed mobile bottom nav height. */
const NAV_H = 58;

/** Starts the tutorial again from step 1 (from the Guide or Settings). No gifts or reward. */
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
    log: grant?.note ? appendLog(next.log, next.day, `Tutorial: ${grant.note}`) : next.log,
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
        ? "Tutorial skipped. You can replay it any time from the Guide."
        : pay
        ? `Tutorial complete! The sect elders reward you with ${TUTORIAL_REWARD_STONES} Spirit Stones.`
        : "Tutorial complete."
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
  const [cardH, setCardH] = useState(180);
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
        document.querySelector('[role="dialog"]:not([data-tutorial-card])')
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
        if (key !== scrolledKey && !dialogOpen) {
          scrolledKey = key;
          const vh = window.innerHeight;
          if (r.top < HEADER_H + 8 || r.bottom > vh - NAV_H - 8) {
            found.el.scrollIntoView({ block: "center", behavior: "smooth" });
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
      setView((prev) =>
        prev.dialogOpen === dialogOpen &&
        prev.targetId === (found?.id ?? null) &&
        sameBox(prev.rect, rect)
          ? prev
          : { targetId: found?.id ?? null, rect, dialogOpen }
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

  // Card height decides whether it fits above or below the highlighted element.
  useLayoutEffect(() => {
    const h = cardRef.current?.offsetHeight;
    if (h && Math.abs(h - cardH) > 1) setCardH(h);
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
    (view.rect.top + view.rect.height < HEADER_H + 4 || view.rect.top > vh - NAV_H - 4);

  // Card: below the hole if it fits, else above, else whichever side has more room.
  const cardW = Math.min(vw - 32, 384);
  const gap = 12;
  let cardTop: number;
  if (!holeVisible || !clip) {
    cardTop = (vh - cardH) / 2;
  } else {
    const below = vh - clip.bottom - gap;
    const above = clip.top - gap;
    if (below >= cardH + 8 && (below >= above || above < cardH + 8)) cardTop = clip.bottom + gap;
    else if (above >= cardH + 8) cardTop = clip.top - gap - cardH;
    else cardTop = below >= above ? vh - cardH - 8 : 8;
  }
  cardTop = Math.max(8, Math.min(vh - cardH - 8, cardTop));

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

  return (
    <div className="fixed inset-0 z-[60]" style={{ pointerEvents: "none" }}>
      {/* Dimmed screen with a rounded hole cut out around the target. */}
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
          fill="rgba(20, 14, 8, 0.62)"
          mask="url(#tutorial-hole-mask)"
        />
      </svg>
      {holeVisible && hole && (
        <div aria-hidden="true" className="anim-tutorial-ring absolute rounded-xl" style={hole} />
      )}

      {blockers}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby="tutorial-card-title"
        data-tutorial-card=""
        className="absolute rounded-2xl border border-[#d9b97e] bg-[#faf5ea] p-4 text-[#221d18] shadow-2xl transition-[top] duration-200"
        style={{ top: cardTop, left: (vw - cardW) / 2, width: cardW, pointerEvents: "auto" }}
      >
        <div className="-mt-1.5 flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#a46a10]">
            Tutorial · {stepIdx + 1}/{TUTORIAL_STEPS.length}
          </span>
          {!isLast && !confirmSkip && (
            <button
              type="button"
              onClick={() => setConfirmSkip(true)}
              className="-mr-2 min-h-[36px] px-2 text-[11px] text-[#7c6f5c] underline-offset-2 hover:text-[#221d18] hover:underline"
            >
              Skip tutorial
            </button>
          )}
        </div>
        <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-[#e7dcc4]">
          <div
            className="h-full rounded-full bg-[#a46a10] transition-[width] duration-300"
            style={{ width: `${((stepIdx + (celebrating ? 1 : 0)) / TUTORIAL_STEPS.length) * 100}%` }}
          />
        </div>

        {confirmSkip ? (
          <div className="mt-3">
            <p className="text-sm font-semibold text-[#221d18]">Skip the tutorial?</p>
            <p className="mt-1 text-xs text-[#5c5243]">
              You can replay it any time from the Guide (top right).
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmSkip(false)}
                className="min-h-[44px] rounded-lg bg-[#1b7a58] px-3 text-sm font-semibold text-white hover:bg-[#156146]"
              >
                Keep learning
              </button>
              <button
                type="button"
                onClick={skipAll}
                className="min-h-[44px] rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 text-sm font-semibold text-[#5c5243] hover:text-[#221d18]"
              >
                Skip
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3
              id="tutorial-card-title"
              className="mt-2 text-base font-semibold leading-snug text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {step.title}
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-[#4a4033]">{step.body}</p>

            {t.giftNote && !celebrating && (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-2.5 py-1.5 text-xs font-medium text-[#145c42]">
                <Gift className="mt-px h-3.5 w-3.5 shrink-0" />
                <span>{t.giftNote}</span>
              </p>
            )}

            {celebrating ? (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-2.5 py-2 text-xs font-semibold text-[#145c42]">
                <CheckCircle2 className="mt-px h-4 w-4 shrink-0" />
                <span>Well done! {step.doneText ?? ""}</span>
              </p>
            ) : hint ? (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-[#e2cfa3] bg-[#f9efdc] px-2.5 py-2 text-xs font-semibold text-[#7c4d08]">
                <Hand className="mt-px h-4 w-4 shrink-0 text-[#a46a10]" />
                <span>{hint}</span>
              </p>
            ) : isAction && !view.rect ? (
              <p className="mt-2 text-xs italic text-[#5c5243]">Getting things ready…</p>
            ) : step.kind === "action" && t.explainOnly ? (
              <p className="mt-2 text-xs italic text-[#5c5243]">
                You've already done this one, so just have a look.
              </p>
            ) : null}

            {isLast && !t.rewarded && !t.replay && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#a46a10]">
                <Sparkles className="h-3.5 w-3.5" /> Reward: {TUTORIAL_REWARD_STONES} Spirit Stones
              </p>
            )}

            {(showButton || offscreen || (isAction && missing)) && !celebrating && (
              <div className="mt-3 flex items-center gap-2">
                {offscreen && (
                  <button
                    type="button"
                    onClick={() =>
                      findTarget(step)?.el.scrollIntoView({ block: "center", behavior: "smooth" })
                    }
                    className="min-h-[44px] flex-1 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 text-sm font-semibold text-[#221d18] hover:bg-[#e7dcc4]"
                  >
                    Show me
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
                    className="min-h-[44px] flex-1 rounded-lg bg-[#a46a10] px-4 text-sm font-semibold text-[#fffaf0] shadow-sm hover:bg-[#8a570b]"
                  >
                    {isLast && !t.rewarded && !t.replay
                      ? `Claim ${TUTORIAL_REWARD_STONES} Stones`
                      : step.buttonLabel ?? "Got it"}
                  </button>
                )}
                {isAction && missing && !showButton && (
                  <button
                    type="button"
                    onClick={() => advance(stepIdx)}
                    className="min-h-[44px] px-2 text-xs text-[#7c6f5c] underline underline-offset-2 hover:text-[#221d18]"
                  >
                    Skip this step
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
