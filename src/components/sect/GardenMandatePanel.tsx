// Garden › Keeper › what is planted (game/gardenMandate.ts). Whoever keeps the garden (the Keeper, or the Hall Master
// under her mandate) plants by a plan: the lowest stock among your seeds, a list of up to four, or the one selected
// seed. Under it, the mandate: what it gives (she buys the seeds the plan runs out of) and what it still needs.
// Drawn inside the Keeper block (SectAndAlchemyView's GardenKeeperPanel): one block for the one idea (audit, Dec 2026).
import React from "react";
import { Check, Lock } from "lucide-react";
import type { CropKey, GameState } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { GARDEN_MANDATE, cropsOpen, gardenPlan, mandateStatus, plantingOrder, type GardenPlan } from "../../game/gardenMandate";
import { formatNum } from "../../utils/formatNum";
import { FilterChips, ItemIcon, cx } from "../ui";
import { SubHeading } from "./SectParts";

const PLANS: { id: GardenPlan; label: string }[] = [
  { id: "low", label: "Lowest stock" },
  { id: "list", label: "Seed list" },
  { id: "one", label: "One seed" },
];

export const GardenMandateSection: React.FC<{
  game: GameState;
  onSetMandate: (seeds: CropKey[], plan?: GardenPlan) => void;
  className?: string;
}> = ({ game, onSetMandate, className }) => {
  const st = mandateStatus(game);
  const garden = gardenPlan(game);
  const chosen = garden.seeds;
  const toggle = (k: CropKey) => {
    const next = chosen.includes(k) ? chosen.filter((x) => x !== k) : [...chosen, k].slice(-GARDEN_MANDATE.maxSeeds);
    onSetMandate(next, "list");
  };
  // The chip shows the plan you picked, also while a seed list is still empty (the garden runs on lowest stock then).
  const shown: GardenPlan = game.gardenMandate?.plan ?? garden.plan;
  const next = shown === "low" ? plantingOrder(game).slice(0, 4) : [];
  const one = CROPS[game.selectedSeed] ? game.selectedSeed : null;
  return (
    <div className={className}>
      {garden.tends && (
        <>
          <SubHeading>Plants</SubHeading>
          <FilterChips<GardenPlan> label="What is planted" value={shown} onChange={(p) => onSetMandate(chosen, p)} options={PLANS} />
          {shown === "low" &&
            (next.length > 0 ? (
              <ul className="grid grid-cols-4 gap-2">
                {next.map((k) => (
                  <li key={k} className="flex min-w-0 flex-col items-center gap-0.5 text-center">
                    <ItemIcon kind="crop" itemKey={k} size={36} info />
                    <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-ink">{CROPS[k].name}</span>
                    <span className="text-[11px] tabular-nums text-ink-3">{formatNum(game.herbs[k] ?? 0)} held</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[11.5px] text-ink-3">No seeds in the bag</p>
            ))}
          {shown === "list" && (
            <>
              <ul className="grid grid-cols-4 gap-2">
                {cropsOpen(game).map((k) => {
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
                        <span className="text-[11px] tabular-nums text-ink-3">
                          {formatNum(have)} seeds{garden.buys ? ` · ${CROPS[k].cost}◆` : ""}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-[11.5px] text-ink-3">
                {chosen.length === 0 ? "None chosen · lowest stock until then" : `${chosen.length}/${GARDEN_MANDATE.maxSeeds} · shared among the plots`}
              </p>
            </>
          )}
          {shown === "one" &&
            (one ? (
              <div className="flex items-center gap-2.5">
                <ItemIcon kind="crop" itemKey={one} size={36} info />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-ink">{CROPS[one].name}</span>
                  <span className="block text-[11.5px] tabular-nums text-ink-3">{formatNum(game.seeds[one] ?? 0)} seeds · chosen under Seeds</span>
                </span>
              </div>
            ) : (
              <p className="text-[11.5px] text-ink-3">No seed chosen under Seeds</p>
            ))}
        </>
      )}
      {st.master && (
        <div className={garden.tends ? "mt-3" : undefined}>
          <SubHeading right={st.ok ? <span className="text-[11px] font-semibold text-jade">In force</span> : undefined}>
            Mandate · buys missing seeds
          </SubHeading>
          {st.ok ? (
            <p className="text-[12px] leading-snug text-ink-2">{st.master.name} keeps the garden · seeds at the shop price</p>
          ) : (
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
          )}
        </div>
      )}
    </div>
  );
};
