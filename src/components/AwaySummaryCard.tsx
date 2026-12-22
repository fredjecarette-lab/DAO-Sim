import { formatQi } from "./cultivation/format";
import { useSleek } from "../utils/uiStyle";
import { formatNum } from "../utils/formatNum";
import React from "react";
import { Button, InkIcon, Panel, Seal, SmoothCollapse } from "./ui";
import { AwaySummary } from "../data/awaySummary";
import { sceneText } from "./ui/SceneText";
import { personalize } from "../game/playerName";

interface AwaySummaryCardProps {
  summary: AwaySummary;
  onDismiss: () => void;
  /** Kept for callers; ripe plots are no longer offered here. */
  onHarvest?: () => void;
  onCollectMissions: () => void;
}

/**
 * One small card for what happened while the app was closed (playtest: it grew long). Up top, the headline
 * gains as chips (Qi, stones, skills that levelled); the rest folds behind "More". Ripe herb plots are not
 * repeated here (the Herb Terrace and the next-step slip say so); missions to collect keep their button.
 */
export const AwaySummaryCard: React.FC<AwaySummaryCardProps> = ({ summary, onDismiss, onCollectMissions }) => {
  const [open, setOpen] = React.useState(false);
  const sleek = useSleek();
  const chips: { text: string; tone: string }[] = [];
  if (summary.qiGained > 0) chips.push({ text: `+${formatQi(summary.qiGained)} Qi`, tone: "text-jade" });
  if (summary.stonesGained > 0) chips.push({ text: `+${formatNum(summary.stonesGained)} Stones`, tone: "text-gold" });
  (summary.skillLevels ?? []).forEach((l) => chips.push({ text: l, tone: "text-vermilion" }));

  const more: string[] = [];
  (summary.cultivation ?? []).forEach((l) => more.push(l));
  summary.finished.forEach((f) => more.push(`Finished: ${f}`));
  (summary.skillXp ?? []).slice(0, 3).forEach((l) => more.push(l));
  summary.gains.slice(0, 8).forEach((g) => more.push(g));
  if (summary.gains.length > 8) more.push(`…and ${summary.gains.length - 8} more`);
  if (summary.combatSummary) more.push(summary.combatSummary);
  if (summary.arrivedAt) more.push(`Arrived at ${summary.arrivedAt}`);
  if (summary.injuryHealed) more.push("Your breakthrough injury has healed");
  if (summary.blessingsFaded) more.push("Your shrine blessings faded (out of Devotion)");

  return (
    <Panel aria-label="While you were away" className="mb-3" padding="sm" animate>
      <div className="flex items-center gap-2">
        <Seal glyph="月" tone="jade" size={24} />
        <p className="min-w-0 flex-1 truncate text-[13px] text-ink-2">
          <span className="font-heading text-[14px] font-bold text-ink">While you were away</span> · {summary.elapsedText}
          {summary.capHours && !sleek ? <span className="text-ink-3"> (the most that ripens)</span> : null}
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss summary"
          className="pressable -my-2 -mr-1.5 grid h-10 w-10 shrink-0 place-items-center text-ink-3"
        >
          <InkIcon name="close" size={15} />
        </button>
      </div>
      {summary.voice && (
        <p className="mt-1.5 text-[12.5px] leading-snug text-ink-2">
          {summary.voice.name && <span className="font-bold text-ink">{summary.voice.name} · </span>}
          {sceneText(personalize(summary.voice.text))}
        </p>
      )}
      {(chips.length > 0 || more.length > 0 || summary.readyMissions > 0) && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {chips.map((c) => (
            <span key={c.text} className={`${sleek ? "rounded-md bg-ink/[0.06] px-1.5" : "rounded-full bg-paper-4 px-2.5"} py-0.5 text-[12px] font-semibold tabular-nums ${c.tone}`}>
              {c.text}
            </span>
          ))}
          {more.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="pressable rounded-full px-2 py-0.5 text-[12px] font-semibold text-vermilion"
            >
              {open ? "Less" : `More (${more.length})`}
            </button>
          )}
          {summary.readyMissions > 0 && (
            <Button fx="shimmer" variant="gold" size="sm" className="ml-auto" onClick={onCollectMissions}>
              Collect {summary.readyMissions} mission{summary.readyMissions > 1 ? "s" : ""}
            </Button>
          )}
        </div>
      )}
      <SmoothCollapse open={open && more.length > 0}>
        <ul className="mt-1.5 space-y-0.5 border-t border-[color:var(--hairline)] pt-1.5 text-[12px] tabular-nums text-ink-2">
          {more.map((l) => (
            <li key={l}>· {l}</li>
          ))}
        </ul>
      </SmoothCollapse>
    </Panel>
  );
};
