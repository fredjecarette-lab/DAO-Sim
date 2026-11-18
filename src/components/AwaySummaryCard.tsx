import React from "react";
import { Moon, X, Sprout, Swords } from "lucide-react";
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
  if (summary.qiGained > 0) lines.push(`+${summary.qiGained.toLocaleString()} Qi refined`);
  if (summary.stonesGained > 0)
    lines.push(`+${summary.stonesGained.toLocaleString()} Spirit Stones`);
  summary.finished.forEach((f) => lines.push(`Finished: ${f}`));
  summary.gains.slice(0, 6).forEach((g) => lines.push(g));
  if (summary.gains.length > 6) lines.push(`…and ${summary.gains.length - 6} more`);
  if (summary.combatSummary) lines.push(summary.combatSummary);
  if (summary.arrivedAt) lines.push(`Arrived at ${summary.arrivedAt}`);
  if (summary.injuryHealed) lines.push("Your breakthrough injury has healed");

  return (
    <section
      aria-label="While you were away"
      className="anim-panel-enter mb-5 rounded-xl border border-[#9ecdb9]/85 bg-[#e4f2eb]/96 px-5 py-4 text-xs text-[#145c42] shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#1b7a58]">
          <Moon className="h-4 w-4" />
          While you were away · {summary.elapsedText}
        </h3>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss summary"
          className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-[#1b7a58] hover:bg-[#d2eadd]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      {lines.length > 0 && (
        <ul className="mt-1.5 grid grid-cols-1 gap-x-4 gap-y-0.5 sm:grid-cols-2">
          {lines.map((l) => (
            <li key={l} className="text-[#221d18]">
              • {l}
            </li>
          ))}
        </ul>
      )}
      {(summary.readyHerbs > 0 || summary.readyMissions > 0) && (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {summary.readyHerbs > 0 && (
            <button
              type="button"
              onClick={onHarvest}
              className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1 text-xs font-semibold text-white"
            >
              <Sprout className="h-3.5 w-3.5" />
              Harvest {summary.readyHerbs} herb plot{summary.readyHerbs > 1 ? "s" : ""}
            </button>
          )}
          {summary.readyMissions > 0 && (
            <button
              type="button"
              onClick={onCollectMissions}
              className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1 text-xs font-semibold text-white"
            >
              <Swords className="h-3.5 w-3.5" />
              Collect {summary.readyMissions} training mission{summary.readyMissions > 1 ? "s" : ""}
            </button>
          )}
        </div>
      )}
    </section>
  );
};
