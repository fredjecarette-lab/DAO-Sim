// Choosing the food you eat in a fight: the hunt (World › Hunt) and the campaign prep (Realms) share this sheet.

import React from "react";
import { dishHeal } from "../../game/combatMath";
import { huntProfile } from "../../game/martialEngine";
import { dishHealFor, firstFood, healShare } from "../../game/provisions";
import { featureOpen } from "../../game/storyUnlocks";
import { DISHES, getDish } from "../../data/skills/recipes";
import type { GameState } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { Button, ItemIcon, Seal, Sheet, cx } from "../ui";

export const FoodSheet: React.FC<{
  game: GameState;
  open: boolean;
  onClose: () => void;
  onPick: (id: string | null) => void;
  onOpenCooking?: () => void;
  /** Opened from inside a full-screen scene (a campaign's duel). */
  overScene?: boolean;
}> = ({ game, open, onClose, onPick, onOpenCooking, overScene }) => {
  const owned = DISHES.filter((d) => (game.lifeSkills?.dishes[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => dishHeal(b) - dishHeal(a));
  const current = game.lifeSkills?.provisionDishId;
  // No dish chosen (or the chosen one eaten up): the best you have goes first.
  const bestFirst = !current || !owned.some((d) => d.id === current);
  // A heal reads as a share of your health: "Heals 208" said nothing at 8,088.
  const maxHp = open ? huntProfile(game).maxHp : 0;
  const share = (d: (typeof owned)[number]) => healShare(game, d, maxHp);
  return (
    <Sheet open={open} onClose={onClose} overScene={overScene} title="Food">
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
          {/* Clears the choice (it could only be changed, never undone). */}
          <li>
            <button type="button" className="pressable flex w-full items-center gap-2.5 py-2 text-left" onClick={() => { onPick(null); onClose(); }}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-paper-3 font-seal text-[18px] leading-none text-ink-3" aria-hidden="true">
                食
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold text-ink">Best first</span>
                <span className="block text-[11.5px] text-ink-3">{owned[0].name} · heals {share(owned[0])}%</span>
              </span>
              {bestFirst && <Seal glyph="選" tone="jade" size={24} />}
            </button>
          </li>
          {owned.map((d) => (
            <li key={d.id}>
              <button type="button" className="pressable flex w-full items-center gap-2.5 py-2 text-left" onClick={() => { onPick(d.id); onClose(); }}>
                <ItemIcon kind="dish" itemKey={d.id} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink">{d.name}</span>
                  <span className="block text-[11.5px] text-ink-3">
                    <span className={cx("font-semibold", share(d) * 2 < share(owned[0]) ? "text-vermilion" : "text-jade")}>Heals {share(d)}%</span> · {formatNum(dishHealFor(game, d))} health · ×{formatNum(game.lifeSkills.dishes[d.id] ?? 0)}
                  </span>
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

/** The chosen dish as a small tile with its count (red 食 when the bag holds no food); tap to choose. */
export const FoodButton: React.FC<{ dish?: ReturnType<typeof getDish>; count: number; empty: boolean; onClick: () => void }> = ({ dish, count, empty, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={dish ? `Food: ${dish.name}, ${count} left. Choose food` : "Choose food"}
    className={cx(
      "pressable relative grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-paper-4",
      empty ? "border-vermilion/50" : "border-ink/15"
    )}
  >
    {dish ? <ItemIcon kind="dish" itemKey={dish.id} size={30} bare /> : <span className={cx("font-seal text-[18px] leading-none", empty ? "text-vermilion" : "text-ink-3")}>食</span>}
    {dish && (
      <span className="absolute -bottom-1 -right-1 min-w-[18px] rounded-full bg-ink px-1 text-center text-[9.5px] font-bold leading-[15px] tabular-nums text-paper-2">
        {formatNum(count)}
      </span>
    )}
  </button>
);

/** The food tile wired to the sheet, for places that only need the choice (the duel's controls). */
export const FoodPicker: React.FC<{ game: GameState; onPick: (id: string | null) => void; overScene?: boolean }> = ({ game, onPick, overScene }) => {
  const [open, setOpen] = React.useState(false);
  // The dish eaten first: your choice, else the best you hold (the tile was blank under "best first").
  const dish = firstFood(game);
  const count = dish ? game.lifeSkills.dishes[dish.id] ?? 0 : 0;
  const total = Object.values(game.lifeSkills?.dishes ?? {}).reduce((s, v) => s + (v ?? 0), 0);
  return (
    <>
      <FoodButton dish={dish && count > 0 ? dish : undefined} count={count} empty={total === 0} onClick={() => setOpen(true)} />
      <FoodSheet game={game} open={open} onClose={() => setOpen(false)} onPick={onPick} overScene={overScene} />
    </>
  );
};
