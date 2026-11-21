import React from "react";
import type { GameState, ResourceKey } from "../../types/game";
import { MEDITATION_SPOTS } from "../../data/skills/inner";
import { spotDensity, spotElementLabel, spotLock } from "../../data/cultivation/spots";
import { RESOURCES } from "../../data/craftingData";
import { Button, ArtSeal, Seal, Sheet, cx } from "../ui";

interface SpotSheetProps {
  open: boolean;
  onClose: () => void;
  game: GameState;
  onChoose: (spotId: string) => void;
  onAttune: (spotId: string) => void;
}

/** The one meditation-spot list (Phase 7 spots + Phase 8 density, element, Sect vein, outposts). */
export const SpotSheet: React.FC<SpotSheetProps> = ({ open, onClose, game, onChoose, onAttune }) => {
  const current = game.lifeSkills.meditationSpot;
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Meditation spots"
      subtitle="Denser Qi = faster idle cultivation. A spot matching your spirit root is denser still."
      leading={<Seal glyph="靜" tone="jade" size={30} />}
    >
      <ul className="divide-y divide-[color:var(--hairline)]">
        {MEDITATION_SPOTS.map((spot) => {
          const lock = spotLock(game, spot);
          const d = spotDensity(game, spot);
          const isCur = spot.id === current;
          const canAttune =
            !lock.ok && lock.needsAttune && spot.attune?.every((a) => (game.resources[a.key as ResourceKey] ?? 0) >= a.qty);
          return (
            <li key={spot.id} className="flex items-start gap-2.5 py-2.5">
              <ArtSeal category="spots" id={spot.id} glyph={spot.glyph} tone={isCur ? "vermilion" : lock.ok ? "jade" : "muted"} size={32} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className={cx("truncate text-[13.5px] font-bold", lock.ok ? "text-ink" : "text-ink-3")}>{spot.name}</span>
                  <span className="shrink-0 text-[12px] font-bold tabular-nums text-jade">×{d.total.toFixed(2)}</span>
                </div>
                <p className="text-[11.5px] text-ink-3">
                  {spotElementLabel(spot)} Qi{d.affinity > 0 ? ` · root affinity +${Math.round(d.affinity * 100)}%` : ""}
                  {d.array > 0 ? ` · array +${Math.round(d.array * 100)}%` : ""}
                </p>
                <p className="text-[12px] leading-snug text-ink-2">{spot.effectText}</p>
                {!lock.ok && (
                  <p className="mt-0.5 text-[11.5px] font-semibold text-vermilion">
                    {lock.needsAttune && spot.attune
                      ? `Offer ${spot.attune.map((a) => `${a.qty} ${RESOURCES[a.key as ResourceKey]?.name ?? a.key}`).join(" + ")}`
                      : `Needs ${lock.reason}`}
                  </p>
                )}
              </div>
              <div className="shrink-0 self-center">
                {isCur ? (
                  <span className="inline-flex min-h-[44px] items-center px-1 text-[12px] font-bold text-jade">Here</span>
                ) : lock.ok ? (
                  <Button variant="jade" size="sm" onClick={() => onChoose(spot.id)}>
                    Sit
                  </Button>
                ) : lock.needsAttune ? (
                  <Button variant="gold" size="sm" disabled={!canAttune} onClick={() => onAttune(spot.id)}>
                    Attune
                  </Button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
};
