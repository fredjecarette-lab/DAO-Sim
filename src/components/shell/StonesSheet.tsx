// Spirit Stones (tap the stone count in the top bar): one row per place stones go, what you could pay for now, and
// a button there (game/stoneSinks.ts).
import React from "react";
import type { GameState, JumpTarget } from "../../types/game";
import { stoneSinks } from "../../game/stoneSinks";
import { Button, Seal, Sheet, cx } from "../ui";
import { formatStones } from "./TopBar";
import { skipWhileClosed } from "../../utils/closedSheet";

const StonesSheetView: React.FC<{
  open: boolean;
  game: GameState;
  onClose: () => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
  onOpenVentures: () => void;
}> = ({ open, game, onClose, onJump, onOpenVentures }) => {
  const rows = open ? stoneSinks(game) : [];
  return (
    <Sheet open={open} onClose={onClose} title="Spirit Stones" subtitle={`${Math.floor(game.stones).toLocaleString()}◆`}>
      <ul className="divide-y divide-[color:var(--hairline)]">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center gap-3 py-2.5">
            <Seal glyph={r.glyph} tone={r.id === "ventures" ? "gold" : "ink"} size={32} />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline gap-2">
                <span className="text-[13.5px] font-semibold text-ink">{r.title}</span>
                {r.ready !== null && (
                  <span className={cx("text-[11px] font-bold", r.ready > 0 ? "text-jade" : "text-ink-3")}>
                    {r.ready > 0 ? `${r.ready} ready` : r.cheapest !== null ? `${formatStones(r.cheapest)}◆` : ""}
                  </span>
                )}
              </span>
              <span className="block truncate text-[11.5px] text-ink-3">{r.line}</span>
            </span>
            <Button
              variant={r.ready ? "gold" : "quiet"}
              size="sm"
              onClick={() => {
                onClose();
                if (r.go === "ventures") onOpenVentures();
                else onJump(r.go.tab, r.go.sub);
              }}
            >
              Go
            </Button>
          </li>
        ))}
      </ul>
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const StonesSheet = React.memo(StonesSheetView, skipWhileClosed);
