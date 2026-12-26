import React, { useEffect, useRef } from "react";
import type { GameState, ResourceKey } from "../../types/game";
import { MEDITATION_SPOTS } from "../../data/skills/inner";
import { spotDensity, spotElementLabel, spotLock } from "../../data/cultivation/spots";
import { RESOURCES } from "../../data/craftingData";
import { Lock } from "lucide-react";
import { Button, ArtSeal, Seal, Sheet, cx } from "../ui";
import { bringToTop, scrollParent, settle } from "../../utils/pageScroll";
import { skipWhileClosed } from "../../utils/closedSheet";

interface SpotSheetProps {
  open: boolean;
  onClose: () => void;
  game: GameState;
  onChoose: (spotId: string) => void;
  onAttune: (spotId: string) => void;
}

/** The one meditation-spot list (Phase 7 spots + Phase 8 density, element, Sect vein, outposts). */
const SpotSheetView: React.FC<SpotSheetProps> = ({ open, onClose, game, onChoose, onAttune }) => {
  const current = game.lifeSkills.meditationSpot;
  const curSpot = MEDITATION_SPOTS.find((x) => x.id === current);
  // Opens at the spot you sit at (it can be near the bottom of a long list), one row above it still in view.
  const hereRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!open) return;
    // Only the sheet's own list moves (never the page under it).
    return settle(() => void (scrollParent(hereRef.current) && bringToTop(hereRef.current, 72)));
  }, [open]);
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Meditation spots"
      subtitle={curSpot ? `×${spotDensity(game, curSpot).total.toFixed(2)} Qi here` : undefined}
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
            <li key={spot.id} ref={isCur ? hereRef : undefined} className="flex items-start gap-2.5 py-2.5">
              <ArtSeal category="spots" id={spot.id} glyph={spot.glyph} tone={isCur ? "vermilion" : lock.ok ? "jade" : "muted"} size={32} />
              <div className="min-w-0 flex-1">
                <span className={cx("block truncate text-[13.5px] font-bold leading-snug", lock.ok ? "text-ink" : "text-ink-3")}>{spot.name}</span>
                <p className="text-[11.5px] leading-snug text-ink-3">
                  {spotElementLabel(spot)} Qi{d.affinity > 0 ? ` · root affinity +${Math.round(d.affinity * 100)}%` : ""}
                  {d.array > 0 ? ` · array +${Math.round(d.array * 100)}%` : ""}
                </p>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-2">{spot.effectText}</p>
                {!lock.ok && (
                  <p className="mt-0.5 text-[11.5px] font-semibold text-vermilion">
                    {lock.needsAttune && spot.attune
                      ? `Offer ${spot.attune.map((a) => `${a.qty} ${RESOURCES[a.key as ResourceKey]?.name ?? a.key}`).join(" + ")}`
                      : `Needs ${lock.reason}`}
                  </p>
                )}
              </div>
              {/* One fixed column for every row (playtest: the density and buttons sat at different places):
                  the density on top, what you can do here under it. */}
              <div className="flex w-[76px] shrink-0 flex-col items-end gap-1.5">
                <span className={cx("text-[13px] font-bold leading-snug tabular-nums", lock.ok ? "text-jade" : "text-ink-3")}>×{d.total.toFixed(2)}</span>
                {isCur ? (
                  <span className="inline-flex h-9 items-center text-[12px] font-bold text-jade">Here</span>
                ) : lock.ok ? (
                  <Button variant="jade" size="sm" className="w-full" onClick={() => onChoose(spot.id)}>
                    Sit
                  </Button>
                ) : lock.needsAttune ? (
                  <Button variant="gold" size="sm" className="w-full" disabled={!canAttune} onClick={() => onAttune(spot.id)}>
                    Attune
                  </Button>
                ) : (
                  <span className="inline-flex h-9 items-center text-ink-3" aria-label="Locked">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const SpotSheet = React.memo(SpotSheetView, skipWhileClosed);
