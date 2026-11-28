import React, { useEffect } from "react";
import { formatNum } from "../../utils/formatNum";
import type { GameState } from "../../types/game";
import { BOUNTY_SLOTS, bountyAmount, bountyDef, bountyProgress, bountyReward, canSwapBounty, getBounties } from "../../game/bounties";
import { findMonster } from "../../game/martialEngine";
import { FORGE_RECIPES, RESOURCES } from "../../data/craftingData";
import { CROPS, PILLS } from "../../data/gameData";
import { DISHES } from "../../data/skills/recipes";
import { Button, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, cx } from "../ui";
import { CreatureArt } from "../world/HuntStage";
import type { SealTone } from "../ui";
import { DaoImg } from "../DaoImg";

export interface BountyActions {
  refill: () => void;
  claim: (index: number) => void;
  swap: (index: number) => void;
}

const KIND: Record<string, { glyph: string; tone: SealTone; verb: string }> = {
  slay: { glyph: "獵", tone: "vermilion", verb: "Slay" },
  gather: { glyph: "採", tone: "jade", verb: "Bring" },
  craft: { glyph: "製", tone: "gold", verb: "Make and bring" },
  deliver: { glyph: "送", tone: "ink", verb: "Deliver" },
};

/** The bounty's target, pictured: the creature to slay, or the item to bring (its own painting). */
function TargetPicture({ kind, target, size }: { kind: string; target: string; size: number }) {
  if (kind === "slay") {
    const m = findMonster(target)?.monster;
    return m ? <CreatureArt monster={m} size={size} tone="vermilion" /> : null;
  }
  const recipe = FORGE_RECIPES.find((r) => r.id === target);
  if (recipe) return <ItemIcon kind="gear" itemKey={recipe.slot} artKey={recipe.id} size={size} />;
  if (RESOURCES[target as keyof typeof RESOURCES]) return <ItemIcon kind="resource" itemKey={target} size={size} />;
  if (PILLS.some((p) => p.key === target)) return <ItemIcon kind="pill" itemKey={target} size={size} />;
  if (DISHES.some((d) => d.id === target)) return <ItemIcon kind="dish" itemKey={target} size={size} />;
  if (CROPS[target as keyof typeof CROPS]) return <ItemIcon kind="crop" itemKey={target} size={size} />;
  return null;
}

function targetName(kind: string, key: string): string {
  if (kind === "slay") return findMonster(key)?.monster.name ?? key;
  return (
    RESOURCES[key as keyof typeof RESOURCES]?.name ??
    PILLS.find((p) => p.key === key)?.name ??
    DISHES.find((d) => d.id === key)?.name ??
    FORGE_RECIPES.find((r) => r.id === key)?.name ??
    CROPS[key as keyof typeof CROPS]?.name ??
    key
  );
}

/**
 * Sect Bounties: three rotating commissions from the sect and its people. Slay bounties count
 * kills from the moment they appear; the others are handed in from your stores.
 */
export const BountyBoard: React.FC<{ game: GameState; actions: BountyActions }> = ({ game, actions }) => {
  const bs = getBounties(game);
  // Keep the board full (new games, and after a realm opens new jobs).
  useEffect(() => {
    if (bs.slots.length < BOUNTY_SLOTS) actions.refill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bs.slots.length, game.realmIndex]);
  const canSwap = canSwapBounty(game);
  const comps = new Map(game.companions.map((c) => [c.id, c]));

  return (
    <Panel>
      <ScrollHeader title="Sect Bounties" meta={bs.completed ? `${bs.completed} done` : undefined} />
      <p className="-mt-1 mb-2 text-[11.5px] leading-snug text-ink-3">
        Small commissions from the sect. Finish one and a new one takes its place.{canSwap ? " You can swap one a day." : ""}
      </p>
      <ul className="divide-y divide-[color:var(--hairline)]">
        {bs.slots.map((slot, i) => {
          const b = bountyDef(slot.id);
          if (!b) return null;
          const k = KIND[b.kind];
          const p = bountyProgress(game, slot);
          const reward = bountyReward(b, game);
          const giver = b.giver !== "sect" ? comps.get(b.giver) : undefined;
          const giverKnown = giver && giver.recruited;
          return (
            <li key={slot.id} className="py-3 first:pt-1 last:pb-0">
              <div className="flex items-start gap-2.5">
                {giverKnown ? (
                  <span className="mt-0.5 h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
                    <DaoImg src={giver.portraitUrl} alt={giver.name} className="h-full w-full object-cover object-top" />
                  </span>
                ) : (
                  <span className="shrink-0">{TargetPicture({ kind: b.kind, target: b.target, size: 36 }) ?? <Seal glyph={k.glyph} tone={k.tone} size={32} />}</span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-bold leading-snug text-ink">{b.title}</div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-3">
                    {giverKnown && <span className="shrink-0">{TargetPicture({ kind: b.kind, target: b.target, size: 22 })}</span>}
                    <span className="min-w-0">
                      {giverKnown ? `${giver.name} asks` : "Sect notice board"} · {k.verb} {bountyAmount(b)} {targetName(b.kind, b.target)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-ink-2">{b.text}</p>
                  <ProgressBar
                    className="mt-1.5"
                    size="sm"
                    value={p.done / p.need}
                    tone={p.ready ? "gold" : "jade"}
                    label={`${p.done} of ${p.need}`}
                  />
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px] tabular-nums">
                    <span className={cx("font-semibold", p.ready ? "text-jade" : "text-ink-3")}>
                      {b.kind === "slay" ? `${p.done} / ${p.need} slain` : `${p.done} / ${p.need} in stores`}
                    </span>
                    <span className="font-semibold text-[#8a6418]">
                      +{formatNum(reward.stones)} stones · +{reward.renown} renown{reward.insight ? " · +1 Dao Insight" : ""}{reward.affection && giverKnown ? ` · +${reward.affection} ${giver.gender === "male" ? "Brotherhood" : "Affection"}` : ""}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex justify-end gap-2">
                {canSwap && !p.ready && (
                  <Button variant="quiet" size="sm" onClick={() => actions.swap(i)}>
                    Swap
                  </Button>
                )}
                <Button variant={p.ready ? "gold" : "ghost"} size="sm" disabled={!p.ready} onClick={() => actions.claim(i)}>
                  {p.ready ? (b.kind === "slay" ? "Claim" : "Hand in") : "In progress"}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};
