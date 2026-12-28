// What fuses now (Forge › Refine): every set of three laid out as three pieces and the one they make, so nothing goes
// into the anvil unseen (owner, Dec 2026: “it would be nicer to see what I am actually merging together”). "Fuse all"
// does exactly the sets listed, and what came of it stays on show. Rules: game/gearSmelt.ts fusePlans.

import React, { useState } from "react";
import type { GearInstance, GearRarity } from "../../types/game";
import type { FusePlan } from "../../game/gearSmelt";
import { gearArtKey } from "../../game/gearArt";
import { rarityKey } from "../character/gear";
import { Button, ItemIcon, Panel, ScrollHeader, SmoothCollapse } from "../ui";
import { formatNum } from "../../utils/formatNum";
import { Tile, affixText, power } from "./refineBits";

const Grade: React.FC<{ r: GearRarity }> = ({ r }) => (
  <span className="rarity-text font-semibold" data-rarity={rarityKey(r)}>
    {r}
  </span>
);

/** Three pieces → the one they make, with what carries over and what is lost. An empty place shows as a gap. */
export const FuseSet: React.FC<{ plan: FusePlan | null; pieces: GearInstance[]; to: GearRarity; onOpen?: (uid: string) => void }> = ({ plan, pieces, to, onOpen }) => {
  const list = plan?.pieces ?? pieces;
  const [lo, hi] = plan?.bonus ?? [0, 0];
  const kept = plan?.base.affixes ?? [];
  const fact = (label: string, value: React.ReactNode) => (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="shrink-0 text-ink-3">{label}</dt>
      <dd className="min-w-0 text-right font-semibold tabular-nums text-ink">{value}</dd>
    </div>
  );
  return (
    <div>
      <div className="flex items-start justify-between gap-1">
        <ul className="flex min-w-0 gap-1" aria-label="Goes in">
          {[0, 1, 2].map((i) => {
            const x = list[i];
            return (
              <li key={x?.uid ?? i} className="w-[60px] text-center">
                {x ? (
                  <Tile g={x} size={56} onClick={() => onOpen?.(x.uid)} />
                ) : (
                  <span className="mx-auto mt-0.5 block h-14 w-14 rounded-lg border border-dashed border-ink/25" aria-label="Empty place" />
                )}
                <span className="mt-0.5 block text-[11px] leading-tight tabular-nums text-ink-2">{x ? formatNum(power(x)) : "–"}</span>
                {plan && i === 0 && <span className="block text-[10.5px] font-bold leading-tight text-jade">Base</span>}
              </li>
            );
          })}
        </ul>
        <span aria-hidden="true" className="mt-4 text-[20px] font-bold leading-none text-gold">→</span>
        <div className="w-[76px] shrink-0 text-center">
          <span className="relative mx-auto block w-fit">
            <ItemIcon kind="gear" itemKey={list[0]?.slot ?? "weapon"} artKey={list[0] ? gearArtKey(list[0]) : undefined} rarity={to} size={64} />
            {plan && plan.made.temperLevel > 0 && (
              <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1 text-[10px] font-bold tabular-nums text-[#ffd27a]">+{plan.made.temperLevel}</span>
            )}
          </span>
          <span className="mt-0.5 block text-[12px] font-bold leading-tight tabular-nums text-jade">{plan ? formatNum(power(plan.made)) : "–"}</span>
          <span className="block text-[11px] leading-tight"><Grade r={to} /></span>
        </div>
      </div>
      {plan && (
        <dl className="mt-2 space-y-0.5 text-[12px] leading-snug">
          {fact("Bonus stats", <>{kept.length} → <span className="text-jade">{lo === hi ? lo : `${lo}–${hi}`}</span></>)}
          {kept.length > 0 && fact("Keeps", <span className="text-jade">{kept.map((a) => affixText(a.stat, a.value)).join(" · ")}</span>)}
          {plan.lost.length > 0 && fact("Melts away", <span className="text-vermilion">{plan.lost.map((a) => affixText(a.stat, a.value)).join(" · ")}</span>)}
        </dl>
      )}
    </div>
  );
};

/** Sets shown before the rest fold. */
const SHOWN = 4;

export const FusePanel: React.FC<{
  plans: FusePlan[];
  gear: GearInstance[];
  onFuse: (plan: FusePlan) => GearInstance | null;
  onFuseAll: () => GearInstance[];
  onOpen: (uid: string) => void;
}> = ({ plans, gear, onFuse, onFuseAll, onOpen }) => {
  const [all, setAll] = useState(false);
  const [made, setMade] = useState<string[]>([]);
  const fresh = made.map((u) => gear.find((g) => g.uid === u)).filter((g): g is GearInstance => Boolean(g));
  if (plans.length === 0 && fresh.length === 0) return null;
  const row = (x: FusePlan) => (
    <li key={x.base.uid} className="rounded-lg border border-[color:var(--thread)] bg-paper-4/50 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-bold leading-tight text-ink">{x.base.baseName ?? x.base.name}</div>
          <div className="text-[11.5px] leading-tight text-ink-3"><Grade r={x.base.rarity} /> → <Grade r={x.to} /></div>
        </div>
        <Button
          variant="gold"
          size="sm"
          onClick={() => {
            const got = onFuse(x);
            if (got) setMade((m) => [got.uid, ...m.filter((u) => u !== got.uid)]);
          }}
        >
          Fuse
        </Button>
      </div>
      <FuseSet plan={x} pieces={x.pieces} to={x.to} onOpen={onOpen} />
    </li>
  );
  return (
    <Panel>
      <ScrollHeader title="Fuse" meta={plans.length ? `${plans.length} ready` : undefined} />
      {fresh.length > 0 && (
        <div className={plans.length ? "mb-3" : undefined}>
          <p className="mb-1.5 text-[11.5px] font-semibold text-ink-3">Made</p>
          <ul className="grid grid-cols-5 gap-2">
            {fresh.slice(0, 10).map((g) => (
              <li key={g.uid} className="min-w-0 text-center">
                <Tile g={g} onClick={() => onOpen(g.uid)} />
                <span className="mt-0.5 block text-[11px] leading-tight tabular-nums text-jade">{formatNum(power(g))}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {plans.length > 0 && (
        <>
          <ul className="space-y-2">{plans.slice(0, SHOWN).map(row)}</ul>
          {plans.length > SHOWN && (
            <>
              <SmoothCollapse open={all}>
                <ul className="mt-2 space-y-2">{plans.slice(SHOWN).map(row)}</ul>
              </SmoothCollapse>
              <Button variant="quiet" size="sm" block className="mt-2" aria-expanded={all} onClick={() => setAll((o) => !o)}>
                {all ? "Show fewer" : `Show all (${plans.length})`}
              </Button>
            </>
          )}
          {plans.length > 1 && (
            <Button
              variant="gold"
              size="sm"
              block
              fx="shimmer"
              className="mt-3"
              onClick={() => {
                const got = onFuseAll().map((g) => g.uid);
                setMade((m) => [...got, ...m.filter((u) => !got.includes(u))]);
              }}
            >
              Fuse all · {plans.length * 3} → {plans.length}
            </Button>
          )}
        </>
      )}
    </Panel>
  );
};
