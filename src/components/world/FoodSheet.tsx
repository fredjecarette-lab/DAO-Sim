// Choosing the food you eat in a fight: the hunt (World › Hunt) and the campaign prep (Realms) share this sheet.

import React from "react";
import { dishHeal } from "../../game/combatMath";
import { featureOpen } from "../../game/storyUnlocks";
import { DISHES } from "../../data/skills/recipes";
import type { GameState } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { Button, ItemIcon, Seal, Sheet } from "../ui";

export const FoodSheet: React.FC<{
  game: GameState;
  open: boolean;
  onClose: () => void;
  onPick: (id: string | null) => void;
  onOpenCooking?: () => void;
}> = ({ game, open, onClose, onPick, onOpenCooking }) => {
  const owned = DISHES.filter((d) => (game.lifeSkills?.dishes[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => b.heal - a.heal);
  const current = game.lifeSkills?.provisionDishId;
  return (
    <Sheet open={open} onClose={onClose} title="Food" subtitle="Eaten first · then other dishes, best first">
      {owned.length === 0 ? (
        <div className="space-y-2">
          <p className="text-[12.5px] text-ink-2">No cooked dishes{featureOpen(game, "kitchen") ? " · Spirit Kitchen" : ""}</p>
          {onOpenCooking && featureOpen(game, "kitchen") && (
            <Button variant="jade" block onClick={() => { onOpenCooking(); onClose(); }}>
              Go cook
            </Button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-[color:var(--hairline)]">
          {owned.map((d) => (
            <li key={d.id}>
              <button type="button" className="pressable flex w-full items-center gap-2.5 py-2 text-left" onClick={() => { onPick(d.id); onClose(); }}>
                <ItemIcon kind="dish" itemKey={d.id} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink">{d.name}</span>
                  <span className="block text-[11.5px] text-ink-3">Heals {formatNum(dishHeal(d))} health · ×{formatNum(game.lifeSkills.dishes[d.id] ?? 0)}</span>
                </span>
                {current === d.id && <Seal glyph="選" tone="jade" size={24} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
};
