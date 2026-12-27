// The builders' queue under the running build (game/buildQueue.ts): the halls waiting their turn, in order; a tap
// takes one off. Shown on the Sect map and on every hall's Upgrades tab; nothing while nothing waits.
import React from "react";
import type { GameState } from "../../types/game";
import { BUILDING_MAP_NAME, BUILDING_SHORT_NAME } from "../../data/sectBuildings";
import { buildQueue, queueWaitsForMaterials } from "../../game/buildQueue";
import { getJob } from "../../data/timedActions";
import { InkIcon, cx } from "../ui";

export const BuildQueueLine: React.FC<{ game: GameState; onUnqueue?: (buildingId: string) => void; className?: string }> = ({ game, onUnqueue, className }) => {
  const queue = buildQueue(game);
  if (queue.length === 0) return null;
  const running = getJob(game, "build")?.targetId;
  const waits = queueWaitsForMaterials(game);
  return (
    <div className={cx("flex items-center gap-2", className)}>
      <span className={cx("shrink-0 text-[11.5px] font-bold", waits ? "text-vermilion" : "text-ink-3")}>{waits ? "Short of materials" : "Next"}</span>
      <ul className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
        {queue.map((id, i) => {
          const lvl = (game.buildings[id] ?? 0) + (running === id ? 2 : 1);
          const name = BUILDING_MAP_NAME[id] ?? BUILDING_SHORT_NAME[id] ?? id;
          return (
            <li key={id} className="shrink-0">
              <button
                type="button"
                disabled={!onUnqueue}
                onClick={() => onUnqueue?.(id)}
                aria-label={`${name} Lv.${lvl}, ${i + 1} in the queue. Take it off`}
                className="pressable flex min-h-[36px] items-center gap-1.5 rounded-full border border-[color:var(--hairline)] bg-paper-4 pl-2.5 pr-2 text-[11.5px] font-semibold text-ink-2"
              >
                <span className="tabular-nums text-ink-3">{i + 1}</span>
                <span>{name}</span>
                <span className="tabular-nums text-gold">Lv.{lvl}</span>
                {onUnqueue && <InkIcon name="close" size={12} className="text-ink-3" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
