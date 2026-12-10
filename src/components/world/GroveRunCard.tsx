// Keep hunting a grove or a guardian (owner, Dec 2026): auto battle claims each win by itself and fights on, with no
// card in between, until you press Stop (or lose, or withdraw). Then one card shows everything the run brought home.
import React from "react";
import type { GearRarity } from "../../types/game";
import type { GroveSpoils } from "../../game/groveSpoils";
import { RARITY_STYLE } from "../../data/craftingData";
import { TROPHIES } from "../../data/collection";
import { CUB_BY_ZONE } from "../../data/martial/guardianMarks";
import { formatNum } from "../../utils/formatNum";
import { ItemIcon } from "../ui";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";

export interface GroveRun {
  /** Where you hunted (the last place, if you moved on). */
  name: string;
  wins: number;
  stones: number;
  resources: Record<string, number>;
  gear: { name: string; rarity: GearRarity; slot: string; artKey: string }[];
  /** Keepsakes, cubs and marks, by name. */
  finds: string[];
  startedAt: number;
  /** How it ended: stopped, a defeat, or you withdrew. */
  end?: "stopped" | "defeat" | "withdrew";
}

/** One more win added to the run's tally. */
export function addToRun(run: GroveRun | null, name: string, spoils: GroveSpoils | null, extraFinds: string[] = []): GroveRun {
  const r: GroveRun = run
    ? { ...run, name, resources: { ...run.resources }, gear: [...run.gear], finds: [...run.finds] }
    : { name, wins: 0, stones: 0, resources: {}, gear: [], finds: [], startedAt: Date.now() };
  r.wins += 1;
  if (spoils) {
    r.stones += spoils.stones;
    for (const x of spoils.resources) r.resources[x.key] = (r.resources[x.key] ?? 0) + x.qty;
    if (spoils.gear) r.gear.push({ name: spoils.gear.recipe.name, rarity: spoils.gear.rarity, slot: spoils.gear.recipe.slot, artKey: spoils.gear.recipe.id });
    if (spoils.trophy) r.finds.push(TROPHIES[spoils.trophy]?.name ?? "A keepsake");
    if (spoils.cub) r.finds.push(CUB_BY_ZONE.get(spoils.cub)?.name ?? "A cub");
  }
  r.finds.push(...extraFinds);
  return r;
}

const duration = (ms: number) => {
  const m = Math.max(1, Math.round(ms / 60000));
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${m % 60 ? `${m % 60}m` : ""}`.trim();
};

export const GroveRunCard: React.FC<{ run: GroveRun | null; onClose: () => void }> = ({ run, onClose }) => {
  // Keep showing the last run while the card animates closed.
  const last = React.useRef<GroveRun | null>(null);
  if (run) last.current = run;
  const r = run ?? last.current;
  const resources = r ? Object.entries(r.resources).map(([key, qty]) => ({ key, qty })).sort((a, b) => b.qty - a.qty) : [];
  return (
    <SpoilsCard
      open={Boolean(run)}
      onClose={onClose}
      title={r?.end === "defeat" ? "Driven back" : "Hunt over"}
      subtitle={r ? `${r.name} · ${r.wins} won · ${duration(Date.now() - r.startedAt)}` : undefined}
      glyph="獵"
      tone={r?.end === "defeat" ? "vermilion" : "jade"}
      wide
    >
      {r && (
        <SpoilChips
          stones={r.stones}
          resources={resources}
          extra={
            <>
              {r.gear.map((g, i) => (
                <li
                  key={`${g.artKey}:${i}`}
                  className="flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 text-[12.5px] font-bold"
                  style={{ borderColor: RARITY_STYLE[g.rarity].border, color: RARITY_STYLE[g.rarity].text }}
                >
                  <ItemIcon kind="gear" itemKey={g.slot} artKey={g.artKey} size={22} rarity={g.rarity} />
                  {g.rarity} {g.name}
                </li>
              ))}
              {r.finds.map((f, i) => (
                <li key={`f:${i}`} className="flex items-center rounded-full border border-gold/60 px-2.5 py-1 text-[12.5px] font-bold text-gold">
                  {f}
                </li>
              ))}
            </>
          }
        />
      )}
      {r && r.gear.length > 1 && (
        <p className="text-[11.5px] text-ink-3">
          {formatNum(r.gear.length)} pieces of gear · smelt or fuse spares in the Bag
        </p>
      )}
    </SpoilsCard>
  );
};
