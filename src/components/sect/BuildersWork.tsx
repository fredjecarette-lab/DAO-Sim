// The builders, wherever they are shown (the Sect map, a hall's Upgrades tab): the hall in work with its bar, the other
// crews' halls as rows (a tap brings one up), the queue, and the next crew to hire (game/buildQueue.ts).
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import { buildJobs, type JobStation } from "../../data/timedActions";
import { BUILDING_MAP_NAME } from "../../data/sectBuildings";
import { crews, nextCrewCost } from "../../game/buildQueue";
import { formatNum } from "../../utils/formatNum";
import { ActiveJobsStrip, JobProgressCard, buildHurry } from "../JobProgressCard";
import { Button, Panel, Seal } from "../ui";
import { BuildQueueLine } from "./BuildQueueLine";

export const BuildersWork: React.FC<{
  game: GameState;
  /** The hall this is shown in: its own work comes first. */
  buildingId?: string;
  onFocusJob: (station: JobStation, jobId?: string) => void;
  onHurryBuild?: (jobId: string) => void;
  onUnqueue?: (buildingId: string) => void;
  onHireCrew?: () => void;
}> = ({ game, buildingId, onFocusJob, onHurryBuild, onUnqueue, onHireCrew }) => {
  const [picked, setPicked] = useState<string | null>(null);
  const jobs = buildJobs(game);
  const shown = jobs.find((j) => j.id === picked) ?? jobs.find((j) => j.targetId === buildingId) ?? jobs[0] ?? null;
  // Short names in the rows (“Alchemy Lv.6”).
  const others = jobs.filter((j) => j !== shown).map((j) => ({ ...j, label: `${BUILDING_MAP_NAME[j.targetId] ?? j.label} Lv.${(game.buildings[j.targetId] ?? 0) + 1}` }));
  const have = crews(game);
  const cost = nextCrewCost(game);
  return (
    <>
      {shown && <JobProgressCard station="build" job={shown} idleHint="" onFocus={onFocusJob} hurry={buildHurry(game, onHurryBuild)} />}
      {others.length > 0 && <ActiveJobsStrip jobs={others} onOpen={(_, id) => setPicked(id)} className="space-y-1.5" />}
      <BuildQueueLine game={game} onUnqueue={onUnqueue} />
      {/* Offered once it is within reach, so a young sect is not shown a price it cannot meet. */}
      {onHireCrew && cost !== null && game.stones >= cost / 2 && (
        <Panel padding="sm" className="flex items-center gap-3">
          <Seal glyph="工" tone="gold" size={30} />
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-semibold text-ink">{have === 1 ? "Second crew" : "Third crew"}</div>
            <div className="text-[11.5px] tabular-nums text-ink-3">{have + 1} halls at once · for good</div>
          </div>
          <Button variant={game.stones >= cost ? "gold" : "ghost"} size="sm" disabled={game.stones < cost} onClick={onHireCrew} aria-label={`Hire a crew for ${cost.toLocaleString("en-GB")} stones`}>
            Hire · {formatNum(cost)}
          </Button>
        </Panel>
      )}
    </>
  );
};
