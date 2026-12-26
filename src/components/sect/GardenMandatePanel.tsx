// Garden › Keeper › the mandate (game/gardenMandate.ts): what it needs, and once it is open, the seeds you hand
// your Hall Master. She harvests and replants from them, also while you are away. Drawn inside the Keeper block
// (SectAndAlchemyView's GardenKeeperPanel): one block for the one idea (audit, Dec 2026).
import React from "react";
import { Check, Lock } from "lucide-react";
import type { CropKey, GameState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { CROP_ORDER } from "../../data/skills/farming";
import { GARDEN_MANDATE, mandateStatus } from "../../game/gardenMandate";
import { levelForXp } from "../../data/skills/xp";
import { formatNum } from "../../utils/formatNum";
import { ItemIcon, cx } from "../ui";
import { SubHeading } from "./SectParts";

export const GardenMandateSection: React.FC<{ game: GameState; onSetMandate: (seeds: CropKey[]) => void; className?: string }> = ({
  game,
  onSetMandate,
  className,
}) => {
  const st = mandateStatus(game);
  const chosen = game.gardenMandate?.seeds ?? [];
  const farming = levelForXp(game.skillXp.farming ?? 0);
  const her = st.master?.gender === "male" ? "him" : "her";
  const toggle = (k: CropKey) => {
    const next = chosen.includes(k) ? chosen.filter((x) => x !== k) : [...chosen, k].slice(-GARDEN_MANDATE.maxSeeds);
    onSetMandate(next);
  };
  return (
    <div className={className}>
      <SubHeading right={st.ok ? <span className="text-[11px] font-semibold tabular-nums text-ink-3">{chosen.length ? `${chosen.length} seed${chosen.length > 1 ? "s" : ""}` : "Open"}</span> : undefined}>
        Mandate · offline too
      </SubHeading>
      {!st.ok ? (
        <>
          <div className="flex flex-wrap gap-1.5">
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
          <p className="text-[12px] leading-snug text-ink-2">
            {st.master?.name} replants these · up to {GARDEN_MANDATE.maxSeeds} · buys seeds with your stones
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
                    <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-ink">{CROPS[k].name}</span>
                    <span className="text-[11px] tabular-nums text-ink-3">{formatNum(have)} seeds · {CROPS[k].cost}◆</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {chosen.length === 0 && <p className="mt-2 text-[11.5px] text-ink-3">No seeds chosen · the mandate rests</p>}
        </>
      )}
    </div>
  );
};
