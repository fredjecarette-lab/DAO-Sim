import React from "react";
import type { GameState, JumpTarget } from "../../types/game";
import { Seal } from "../ui";
import { getNextSteps } from "./nextStep";

interface NextStepSlipProps {
  game: GameState;
  onJump: (tab: JumpTarget, sub?: string) => void;
  onBreakthrough: () => void;
  onOpenLatestDispatch: () => void;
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
}) => {
  const step = getNextSteps(game)[0];
  if (!step) return null;
  const run = () => {
    if (step.action.kind === "dispatch") onOpenLatestDispatch();
    else if (step.action.kind === "breakthrough") {
      onJump("cultivate", "abode");
      onBreakthrough();
    } else onJump(step.action.tab, step.action.sub);
  };
  return (
    <button
      type="button"
      onClick={run}
      aria-label={`Next step: ${step.title}. ${step.cta}`}
      data-next-step={step.id}
      className="pressable anim-unroll mb-3 flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2.5 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
    >
      <Seal key={step.id} glyph={step.glyph} tone={step.tone} size={28} stamp />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-bold text-ink">{step.title}</span>
        <span className="block truncate text-[11.5px] text-ink-3">{step.sub}</span>
      </span>
      <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold text-vermilion">
        {step.cta} ›
      </span>
    </button>
  );
};
