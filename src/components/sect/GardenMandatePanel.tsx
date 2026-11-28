// Herb Terrace › the garden mandate (game/gardenMandate.ts): what it needs, and once it is open, the seeds
// you hand your Hall Master. She harvests and replants from them, also while you are away.
import React from "react";
import { Check, Lock } from "lucide-react";
import type { CropKey, GameState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { CROP_ORDER } from "../../data/skills/farming";
import { GARDEN_MANDATE, mandateStatus } from "../../game/gardenMandate";
import { levelForXp } from "../../data/skills/xp";
import { formatNum } from "../../utils/formatNum";
import { ItemIcon, Panel, ScrollHeader, cx } from "../ui";

export const GardenMandatePanel: React.FC<{ game: GameState; onSetMandate: (seeds: CropKey[]) => void }> = ({ game, onSetMandate }) => {
  const st = mandateStatus(game);
  const chosen = game.gardenMandate?.seeds ?? [];
  const farming = levelForXp(game.skillXp.farming ?? 0);
  const her = st.master?.gender === "male" ? "him" : "her";
  const toggle = (k: CropKey) => {
    const next = chosen.includes(k) ? chosen.filter((x) => x !== k) : [...chosen, k].slice(-GARDEN_MANDATE.maxSeeds);
    onSetMandate(next);
  };
  return (
    <Panel>
      <ScrollHeader title="Garden mandate" meta={st.ok ? (chosen.length ? `${chosen.length} seed${chosen.length > 1 ? "s" : ""}` : "Open") : undefined} />
      {!st.ok ? (
        <>
          <p className="-mt-1 text-[12px] leading-snug text-ink-2">
            Hand your Hall Master a list of seeds: she harvests and replants the terraces herself, even while you are away.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {st.needs.map((n) => (
              <span
                key={n.label}
                className={cx(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold",
                  n.met ? "bg-jade/10 text-jade" : "bg-paper-4 text-ink-3"
                )}
              >
                {n.met ? <Check className="h-3 w-3" aria-hidden="true" /> : <Lock className="h-3 w-3" aria-hidden="true" />}
                {n.label}
              </span>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="-mt-1 text-[12px] leading-snug text-ink-2">
            {st.master?.name} tends the terraces: ripe plots are harvested and replanted from these seeds (up to {GARDEN_MANDATE.maxSeeds}, shared
            among the plots), also while you are away. Tap a seed to add or remove it. When a seed runs out, {st.master?.gender === "male" ? "he" : "she"} buys more with your stones.
          </p>
          <ul className="mt-2 grid grid-cols-4 gap-1.5">
            {CROP_ORDER.filter((k) => CROPS[k].reqLevel <= farming).map((k) => {
              const on = chosen.includes(k);
              const have = game.seeds[k] ?? 0;
              return (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => toggle(k)}
                    aria-pressed={on}
                    className={cx(
                      "pressable flex w-full flex-col items-center gap-0.5 rounded-lg border px-1 py-1.5 text-center",
                      on ? "border-jade bg-jade/10" : "border-[color:var(--hairline)] bg-paper-4"
                    )}
                  >
                    <ItemIcon kind="crop" itemKey={k} size={36} />
                    <span className="line-clamp-2 text-[10.5px] font-semibold leading-tight text-ink">{CROPS[k].name}</span>
                    <span className="text-[10px] tabular-nums text-ink-3">{formatNum(have)} seeds · {CROPS[k].cost}◆</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {chosen.length === 0 && <p className="mt-2 text-[11.5px] text-ink-3">No seeds chosen: the mandate rests until you pick some.</p>}
        </>
      )}
    </Panel>
  );
};
