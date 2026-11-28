import { formatQi } from "./cultivation/format";
import { formatNum } from "../utils/formatNum";
import React from "react";
import { Button, InkIcon, Panel, Seal } from "./ui";
import { AwaySummary } from "../data/awaySummary";

interface AwaySummaryCardProps {
  summary: AwaySummary;
  onDismiss: () => void;
  onHarvest: () => void;
  onCollectMissions: () => void;
}

/** One card that tells the player everything that happened while the app was closed. */
export const AwaySummaryCard: React.FC<AwaySummaryCardProps> = ({
  summary,
  onDismiss,
  onHarvest,
  onCollectMissions,
}) => {
  const lines: string[] = [];
  if (summary.qiGained > 0) lines.push(`+${formatQi(summary.qiGained)} Qi refined`);
  (summary.cultivation ?? []).forEach((l) => lines.push(l));
  if (summary.stonesGained > 0)
    lines.push(`+${formatNum(summary.stonesGained)} Spirit Stones`);
  summary.finished.forEach((f) => lines.push(`Finished: ${f}`));
  (summary.skillLevels ?? []).forEach((l) => lines.push(l));
  (summary.skillXp ?? []).slice(0, 3).forEach((l) => lines.push(l));
  summary.gains.slice(0, 6).forEach((g) => lines.push(g));
  if (summary.gains.length > 6) lines.push(`…and ${summary.gains.length - 6} more`);
  if (summary.combatSummary) lines.push(summary.combatSummary);
  if (summary.arrivedAt) lines.push(`Arrived at ${summary.arrivedAt}`);
  if (summary.injuryHealed) lines.push("Your breakthrough injury has healed");
  if (summary.blessingsFaded) lines.push("Your shrine blessings faded (out of Devotion)");

  return (
    <Panel aria-label="While you were away" className="mb-3" animate>
      <div className="flex items-start gap-2.5">
        <Seal glyph="月" tone="jade" size={28} />
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-[15px] font-bold text-ink">While you were away</h3>
          <p className="text-[11.5px] text-ink-3">
            {summary.elapsedText} of quiet cultivation
            {summary.capHours ? ", the most that ripens unwatched. Look in more often to lose nothing." : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss summary"
          className="pressable -mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center text-ink-3"
        >
          <InkIcon name="close" size={16} />
        </button>
      </div>
      {lines.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-[12.5px] tabular-nums text-ink-2">
          {lines.map((l) => (
            <li key={l}>· {l}</li>
          ))}
        </ul>
      )}
      {(summary.readyHerbs > 0 || summary.readyMissions > 0) && (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {summary.readyHerbs > 0 && (
            <Button variant="jade" size="sm" onClick={onHarvest}>
              Harvest {summary.readyHerbs} plot{summary.readyHerbs > 1 ? "s" : ""}
            </Button>
          )}
          {summary.readyMissions > 0 && (
            <Button fx="shimmer" variant="gold" size="sm" onClick={onCollectMissions}>
              Collect {summary.readyMissions} mission{summary.readyMissions > 1 ? "s" : ""}
            </Button>
          )}
        </div>
      )}
    </Panel>
  );
};
