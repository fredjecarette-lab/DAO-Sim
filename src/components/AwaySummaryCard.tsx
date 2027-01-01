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
  // App renders every game tick with new callbacks; the card itself redraws only when its summary changes.
  const latest = React.useRef({ onDismiss, onCollectMissions });
  latest.current = { onDismiss, onCollectMissions };
  const dismiss = React.useCallback(() => latest.current.onDismiss(), []);
  const collect = React.useCallback(() => latest.current.onCollectMissions(), []);
  const sleek = useSleek();
  return <AwayBody summary={summary} sleek={sleek} onDismiss={dismiss} onCollectMissions={collect} />;
};

const AwayBody = React.memo(function AwayBody({
  summary,
  sleek,
  onDismiss,
  onCollectMissions,
}: {
  summary: AwaySummary;
  sleek: boolean;
  onDismiss: () => void;
  onCollectMissions: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const chips: { text: string; tone: string }[] = [];
  if (summary.qiGained > 0) chips.push({ text: `+${formatQi(summary.qiGained)} Qi`, tone: "text-jade" });
  if (summary.stonesGained > 0) chips.push({ text: `+${formatNum(summary.stonesGained)} Stones`, tone: "text-gold" });
  // Skills that levelled: one chip each when one or two, else a single count that opens the list (seven
  // vermilion chips over three rows read as warnings).
  const levels = summary.skillLevels ?? [];
  const foldLevels = levels.length > 2;
  if (!foldLevels) levels.forEach((l) => chips.push({ text: l, tone: "text-jade" }));

  const more: string[] = [];
  if (foldLevels) levels.forEach((l) => more.push(l));
  (summary.cultivation ?? []).forEach((l) => more.push(l));
  summary.finished.forEach((f) => more.push(`Finished: ${f}`));
  (summary.skillXp ?? []).forEach((l) => more.push(l));
  summary.gains.forEach((g) => more.push(g));
  if (summary.combatSummary) more.push(summary.combatSummary);
  if (summary.arrivedAt) more.push(`Arrived at ${summary.arrivedAt}`);
  if (summary.injuryHealed) more.push("Your breakthrough injury has healed");
  if (summary.blessingsFaded) more.push("Shrine blessings dormant · out of Devotion");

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
          {foldLevels && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="pressable -my-2 inline-flex min-h-[40px] items-center text-[12px] font-semibold tabular-nums text-jade"
            >
              <span className={`${sleek ? "rounded-md bg-ink/[0.06] px-1.5" : "rounded-full bg-paper-4 px-2.5"} py-0.5`}>
                {levels.length} skills levelled
              </span>
            </button>
          )}
          {more.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="pressable -my-2 inline-flex min-h-[40px] items-center rounded-full px-2 text-[12px] font-semibold cta-link text-vermilion"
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
          {more.map((l, i) => (
            <li key={i}>· {l}</li>
          ))}
        </ul>
      </SmoothCollapse>
    </Panel>
  );
});
