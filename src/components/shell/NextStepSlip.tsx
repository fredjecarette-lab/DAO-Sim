import React, { useRef, useState } from "react";
import type { GameState, JumpTarget } from "../../types/game";
import { Seal } from "../ui";
import { getNextSteps } from "./nextStep";
import { BreakthroughNeedChips } from "../cultivation/BreakthroughNeeds";

interface NextStepSlipProps {
  game: GameState;
  onJump: (tab: JumpTarget, sub?: string) => void;
  onBreakthrough: () => void;
  onOpenLatestDispatch: () => void;
  onOpenSettings?: () => void;
  onOpenEpilogue?: () => void;
  onOpenStory?: () => void;
  /** The ventures ledger (a venture's next tier is affordable). */
  onOpenVentures?: () => void;
  /** Step ids the screen already shows itself (e.g. the Abode's breakthrough button). */
  skip?: string[];
}

/**
 * One paper slip with a red seal: the single most important thing to do next.
 * Replaces the old "Next" chip row.
 */
export const NextStepSlip: React.FC<NextStepSlipProps> = ({
  game,
  onJump,
  onBreakthrough,
  onOpenLatestDispatch,
  onOpenSettings,
  onOpenEpilogue,
  onOpenStory,
  onOpenVentures,
  skip,
}) => {
  const [snoozed, setSnoozed] = useState(readSnoozes);
  const now = Date.now();
  const step = getNextSteps(game).find((s) => !skip?.includes(s.id) && !((snoozed[snoozeKey(s)] ?? 0) > now));
  const swipe = useSwipeAway(() => {
    if (!step) return;
    const next = { ...pruned(snoozed, now), [snoozeKey(step)]: now + SNOOZE_MS };
    writeSnoozes(next);
    setSnoozed(next);
  });
  if (!step) return null;
  const run = () => {
    if (swipe.justSwiped()) return;
    if (step.action.kind === "dispatch") onOpenLatestDispatch();
    else if (step.action.kind === "settings") onOpenSettings?.();
    else if (step.action.kind === "epilogue") onOpenEpilogue?.();
    else if (step.action.kind === "story") onOpenStory?.();
    else if (step.action.kind === "ventures") {
      if (onOpenVentures) onOpenVentures();
      else onJump("companions", "active");
    }
    else if (step.action.kind === "breakthrough") {
      onJump("cultivate", "abode");
      onBreakthrough();
    } else onJump(step.action.tab, step.action.sub);
  };
  // The breakthrough slip glows and shimmers; claims get a gentle sheen.
  const fx = step.id === "breakthrough" ? "fx-ascend" : step.cta === "Claim" ? "fx-shimmer" : "";
  // Missing items: one line (seal, title, where to go), then their icon + amount chips under the title, the full width.
  const needs = step.needs?.length ? step.needs : null;
  return (
    <button
      key={snoozeKey(step)}
      type="button"
      onClick={run}
      {...swipe.handlers}
      aria-label={`Next step: ${step.title}. ${step.cta}. Swipe sideways to set it aside for now`}
      data-next-step={step.id}
      style={{ touchAction: "pan-y" }}
      className={`next-step-slip pressable anim-unroll relative isolate mb-3 flex ${fx} ${needs ? "flex-wrap gap-x-2.5 gap-y-1.5" : "gap-2.5"} min-h-[56px] w-full items-center rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2.5 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]`}
    >
      {fx && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden rounded-[inherit]">
          <span className="fx-sheen" />
        </span>
      )}
      <Seal key={step.id} glyph={step.glyph} tone={step.tone} size={28} stamp />
      <span className="min-w-0 flex-1">
        <span className={`${needs ? "block truncate" : "line-clamp-2"} text-[13.5px] font-bold leading-snug text-ink`}>{step.title}</span>
        {!needs && <span className="block text-[11.5px] leading-snug text-ink-3">{step.sub}</span>}
      </span>
      <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold cta-link text-vermilion">
        {step.cta} ›
      </span>
      {needs && (
        <BreakthroughNeedChips items={needs} className="basis-full pl-[38px]">
          {step.hint && <span className="text-[11.5px] font-semibold leading-tight text-ink-3">{step.hint}</span>}
        </BreakthroughNeedChips>
      )}
    </button>
  );
};

// Setting a hint aside (playtest: “I want to swipe it away when I decide not to do that right now”): a sideways
// swipe slides the slip off and hides that hint for a few hours on this device; the next one takes its place.
const SNOOZE_KEY = "dao:next-step-snooze";
const SNOOZE_MS = 6 * 3600 * 1000;
/** The same hint about another hall (or a new story goal) is a new hint. */
const snoozeKey = (s: { id: string; title: string }) => `${s.id}:${s.title}`;
function readSnoozes(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(SNOOZE_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}
function writeSnoozes(v: Record<string, number>) {
  try {
    localStorage.setItem(SNOOZE_KEY, JSON.stringify(v));
  } catch {
    // private window: it is set aside until the app closes
  }
}
const pruned = (v: Record<string, number>, now: number) => Object.fromEntries(Object.entries(v).filter(([, t]) => t > now));

/** A horizontal swipe on the slip: it follows the finger, and past a third of its width it slides away. */
function useSwipeAway(onAway: () => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const dragging = useRef(false);
  const swipedAt = useRef(0);
  const reset = (el: HTMLElement, animate: boolean) => {
    el.style.transition = animate ? "transform 0.22s ease-out, opacity 0.22s ease-out" : "none";
    el.style.transform = "";
    el.style.opacity = "";
  };
  const handlers = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
      dragging.current = false;
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const s = start.current;
      if (!s || s.id !== e.pointerId) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (!dragging.current) {
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.4) {
          if (Math.abs(dy) > 12) start.current = null; // a scroll, not a swipe
          return;
        }
        dragging.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }
      const el = e.currentTarget;
      el.style.transition = "none";
      el.style.transform = `translateX(${dx}px)`;
      el.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / (el.offsetWidth * 0.9)));
    },
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => {
      const s = start.current;
      start.current = null;
      if (!s || !dragging.current) return;
      dragging.current = false;
      swipedAt.current = Date.now();
      const el = e.currentTarget;
      const dx = e.clientX - s.x;
      if (Math.abs(dx) > el.offsetWidth / 3) {
        el.style.transition = "transform 0.24s ease-in, opacity 0.24s ease-in";
        el.style.transform = `translateX(${dx > 0 ? 110 : -110}%)`;
        el.style.opacity = "0";
        window.setTimeout(onAway, 230);
      } else reset(el, true);
    },
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => {
      start.current = null;
      if (dragging.current) reset(e.currentTarget, true);
      dragging.current = false;
    },
  };
  /** The click that ends a swipe is not a tap. */
  const justSwiped = () => Date.now() - swipedAt.current < 350;
  return { handlers, justSwiped };
}
