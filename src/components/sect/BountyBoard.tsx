import React, { useEffect, useState } from "react";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { formatNum } from "../../utils/formatNum";
import type { GameState } from "../../types/game";
import { bountiesNeedRefill, bountyAmount, bountyDef, bountyProgress, bountyReward, canSwapBounty, getBounties } from "../../game/bounties";
import { findMonster } from "../../game/martialEngine";
import { artFor } from "../../data/artRegistry";
import { ZONES } from "../../data/martial/zones";
import { FORGE_RECIPES, RESOURCES } from "../../data/craftingData";
import { CROPS, PILLS } from "../../data/gameData";
import { DISHES } from "../../data/skills/recipes";
import { Button, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal } from "../ui";
import { CreatureArt } from "../world/HuntStage";
import type { SealTone } from "../ui";
import { useSleek } from "../../utils/uiStyle";
import { Tag } from "../world/parts";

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
  journey: { glyph: "路", tone: "jade", verb: "Walk to" },
};

/** The bounty's target, pictured: the creature to slay, or the item to bring (its own painting). */
function TargetPicture({ kind, target, size }: { kind: string; target: string; size: number }) {
  if (kind === "journey") {
    // The region's painting (a road on the Spirit Walk).
    const url = artFor("zones", target, true);
    return url ? <img src={url} alt="" decoding="async" className="rounded object-cover shadow-[0_0_0_1px_var(--thread)]" style={{ width: size, height: size }} /> : null;
  }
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
  if (kind === "journey") return ZONES.find((z) => z.id === key)?.name ?? key;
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
  // Keep the board full (new games, after a realm opens new jobs) and fresh (an offer a day old gives way).
  const needsRefill = bountiesNeedRefill(game);
  useEffect(() => {
    if (needsRefill) actions.refill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsRefill, bs.slots.length, game.realmIndex]);
  const canSwap = canSwapBounty(game);
  const comps = new Map(game.companions.map((c) => [c.id, c]));
  const [open, setOpen] = useState<string | null>(null);
  const sleek = useSleek();

  return (
    <Panel>
      <ScrollHeader title="Sect Bounties" meta={bs.completed ? `${bs.completed} done` : undefined} />
      <ul className="-mt-1 divide-y divide-[color:var(--hairline)]">
        {bs.slots.map((slot, i) => {
          const b = bountyDef(slot.id);
          if (!b) return null;
          const k = KIND[b.kind];
          const p = bountyProgress(game, slot);
          const reward = bountyReward(b, game);
          const giver = b.giver !== "sect" ? comps.get(b.giver) : undefined;
          const giverKnown = giver && giver.recruited;
          const isOpen = open === slot.id;
          const rewardText = `+${formatNum(reward.stones)} stones · +${reward.renown} renown${reward.insight ? " · +1 Dao Insight" : ""}${
            reward.affection && giverKnown ? ` · +${reward.affection} ${giver.gender === "male" ? "Brotherhood" : "Affection"}` : ""
          }`;
          return (
            <li key={slot.id} className="py-1.5">
              <div className="flex items-center gap-2.5">
                {/* The row: what to do and how far along; tap for the giver's words (and Swap). */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : slot.id)}
                  className="pressable flex min-h-[48px] min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <span className="shrink-0">
                    {TargetPicture({ kind: b.kind, target: b.target, size: 32 }) ?? <Seal glyph={k.glyph} tone={k.tone} size={30} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-bold leading-snug text-ink">
                      {b.kind === "slay"
                        ? `${k.verb} ${targetName(b.kind, b.target)} ×${bountyAmount(b)}`
                        : b.kind === "journey"
                          ? `${k.verb} ${targetName(b.kind, b.target)}`
                          : `${k.verb} ${bountyAmount(b)} ${targetName(b.kind, b.target)}`}
                    </span>
                    {sleek ? (
                      <span className="mt-1 flex flex-wrap gap-1">
                        <Tag tone="gold">+{formatNum(reward.stones)} stones</Tag>
                        <Tag>+{reward.renown} renown</Tag>
                        {reward.insight ? <Tag tone="jade">+1 Insight</Tag> : null}
                        {reward.affection && giverKnown ? (
                          <Tag tone="vermilion">
                            +{reward.affection} {giver.gender === "male" ? "Brotherhood" : "Affection"}
                          </Tag>
                        ) : null}
                      </span>
                    ) : (
                      <span className="block truncate text-[11.5px] font-semibold tabular-nums text-ink-3">
                        {giverKnown ? `${giver.name} · ` : ""}
                        {rewardText}
                      </span>
                    )}
                  </span>
                </button>
                {p.ready ? (
                  <Button
                    variant={sleek ? "ghost" : "gold"}
                    fx={sleek ? undefined : "shimmer"}
                    size="sm"
                    className={sleek ? "shrink-0 !text-vermilion" : undefined}
                    onClick={() => actions.claim(i)}
                  >
                    {b.kind === "slay" || b.kind === "journey" ? "Claim" : "Hand in"}
                  </Button>
                ) : (
                  // Progress, not a button: a dead "In progress" button weighed as much as Swap.
                  <span
                    className="flex w-14 shrink-0 flex-col items-end gap-1"
                    aria-label={`${p.done} of ${p.need}${b.kind === "slay" ? " slain" : b.kind === "journey" ? " reached" : " in stores"}`}
                  >
                    <span className="text-[12px] font-bold tabular-nums text-ink-2">
                      {formatNum(p.done)}/{formatNum(p.need)}
                    </span>
                    <ProgressBar size="sm" value={p.done / p.need} tone="jade" className="w-full" />
                  </span>
                )}
              </div>
              <SmoothCollapse open={Boolean(isOpen)}>
              {isOpen && (
                <div className="pb-1 pl-[42px]">
                  <div className="text-[12.5px] font-semibold text-ink">{b.title}</div>
                  <p className="text-[12px] leading-snug text-ink-2">{b.text}</p>
                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="text-[11.5px] text-ink-3">{giverKnown ? `${giver.name} asks` : "Sect notice board"}</span>
                    {canSwap && !p.ready && (
                      <Button variant="quiet" size="sm" onClick={() => actions.swap(i)}>
                        Swap
                      </Button>
                    )}
                  </div>
                </div>
              )}
              </SmoothCollapse>
            </li>
          );
        })}
      </ul>
      <p className={`mt-1 text-[11.5px] leading-snug text-ink-3${sleek ? " hidden" : ""}`}>
        A new one replaces each you finish{canSwap ? " · tap one to swap it (one a day)" : ""}
      </p>
    </Panel>
  );
};
