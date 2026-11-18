import React, { useState } from "react";
import { getEffectiveGearStats } from "../../data/craftingData";
import { getGearIllustration } from "../../data/itemIllustrations";
import type { AlignmentInfo, EquipSlot, GameState } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { Button, EmptyState, InkIcon, Panel, ProgressBar, ScrollHeader, Stagger, StatTile, TickNumber, cx } from "../ui";
import { EQUIP_SLOTS, SLOT_LABEL, gearStatLine, rarityColor, wornByMap } from "./gear";

export interface HeroStats {
  power: number;
  qiPerSec: number;
  tapQi: number;
  critPct: number;
  breakBonus: number;
  lifestealPct: number;
}

interface HeroTabProps {
  game: GameState;
  stats: HeroStats;
  portraitUrl: string;
  portraitFilter?: string;
  costumeName: string;
  alignment: AlignmentInfo;
  publicTitle: string;
  onEquip: (slot: EquipSlot, uid: string | null) => void;
  onOpenWardrobe: () => void;
  onGoForge: () => void;
}

/** Character › Hero: paper-doll equipment around the portrait, stats, alignment and fame. */
export const HeroTab: React.FC<HeroTabProps> = ({
  game,
  stats,
  portraitUrl,
  portraitFilter,
  costumeName,
  alignment,
  publicTitle,
  onEquip,
  onOpenWardrobe,
  onGoForge,
}) => {
  const [openSlot, setOpenSlot] = useState<EquipSlot | null>(null);
  const worn = wornByMap(game);
  const firstUnworn = game.inventoryGear.find((g) => !worn.has(g.uid));

  const slotButton = (slot: EquipSlot) => {
    const uid = game.protagonistGear[slot];
    const item = uid ? game.inventoryGear.find((g) => g.uid === uid) ?? null : null;
    const active = openSlot === slot;
    const hasSpare = game.inventoryGear.some((g) => g.slot === slot && !worn.has(g.uid));
    return (
      <button
        key={slot}
        type="button"
        onClick={() => setOpenSlot(active ? null : slot)}
        aria-expanded={active}
        aria-label={`${SLOT_LABEL[slot]}: ${item ? item.name : "empty"}`}
        data-tutorial={!item && firstUnworn?.slot === slot ? "gear-slot" : undefined}
        className={cx(
          "pressable relative flex h-[92px] w-full flex-col items-center justify-center overflow-hidden rounded-lg text-center",
          item ? "border-[1.5px] bg-paper-4" : "border-[1.5px] border-dashed border-ink-2/35 bg-paper-4/70",
          active && "ring-2 ring-vermilion ring-offset-1 ring-offset-paper-2"
        )}
        style={item ? { borderColor: rarityColor(item), boxShadow: `inset 0 -3px 0 ${rarityColor(item)}` } : undefined}
      >
        {item ? (
          <>
            <DaoImg src={getGearIllustration(slot)} alt="" className="h-[58px] w-full object-cover" />
            {item.temperLevel > 0 && (
              <span className="absolute right-1 top-1 rounded bg-ink/75 px-1 text-[10px] font-bold tabular-nums text-paper-2">
                +{item.temperLevel}
              </span>
            )}
            <span className="mt-1 text-[10.5px] font-semibold text-ink-2">{SLOT_LABEL[slot]}</span>
          </>
        ) : (
          <>
            <InkIcon name={slot === "weapon" ? "weapon" : slot === "armor" ? "robe" : "treasure"} size={24} className="text-ink-3" />
            <span className="mt-1 text-[10.5px] font-semibold text-ink-3">+ {SLOT_LABEL[slot]}</span>
            {hasSpare && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />}
          </>
        )}
      </button>
    );
  };

  const pickerItems = openSlot
    ? game.inventoryGear
        .filter((g) => g.slot === openSlot)
        .sort((a, b) => getEffectiveGearStats(b).power - getEffectiveGearStats(a).power)
    : [];
  const maxMorality = Math.max(50, game.righteous + game.demon);

  return (
    <div className="space-y-4">
      <Panel animate>
        <div className="grid grid-cols-[64px_minmax(0,1fr)_64px] items-start gap-2.5">
          <div className="space-y-3">{(["weapon", "armor"] as EquipSlot[]).map(slotButton)}</div>
          <div className="relative h-[196px] overflow-hidden rounded-md bg-lacquer-2 shadow-[0_0_0_1px_var(--thread),0_6px_16px_rgba(40,25,10,0.25)]">
            <DaoImg
              src={portraitUrl}
              alt={game.protagonist.name}
              style={{ filter: portraitFilter }}
              className="h-full w-full object-cover object-[center_12%]"
              fallback={
                <span className="grid h-full w-full place-items-center font-heading text-3xl text-gold-2">
                  {game.protagonist.name.slice(0, 1)}
                </span>
              }
            />
          </div>
          <div className="space-y-3">
            {slotButton("treasure")}
            <button
              type="button"
              onClick={onOpenWardrobe}
              aria-label={`Wardrobe: ${costumeName}`}
              className="pressable flex h-[92px] w-full flex-col items-center justify-center rounded-lg border-[1.5px] border-gold/60 bg-paper-4 text-center"
            >
              <InkIcon name="robe" size={24} className="text-gold" />
              <span className="mt-1 text-[10.5px] font-semibold text-ink-2">Wardrobe</span>
            </button>
          </div>
        </div>

        {openSlot && (
          <div className="anim-unroll mt-3 border-t border-[color:var(--hairline)] pt-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-heading text-[14px] font-bold text-ink">{SLOT_LABEL[openSlot]} · your gear</span>
              <button
                type="button"
                onClick={() => setOpenSlot(null)}
                aria-label="Close gear picker"
                className="grid h-11 w-11 place-items-center rounded-lg text-ink-3"
              >
                <InkIcon name="close" size={16} />
              </button>
            </div>
            {pickerItems.length === 0 ? (
              <EmptyState
                glyph="鍛"
                title={`No ${SLOT_LABEL[openSlot].toLowerCase()} yet`}
                body="Forge gear at the Artifact Forge or win it in the Secret Groves."
                action={
                  <Button variant="gold" size="sm" onClick={onGoForge}>
                    Go to the Forge ›
                  </Button>
                }
              />
            ) : (
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {pickerItems.map((g) => {
                  const holder = worn.get(g.uid);
                  const mine = game.protagonistGear[openSlot] === g.uid;
                  return (
                    <li key={g.uid} className="flex items-center gap-2.5 py-2">
                      <DaoImg
                        src={getGearIllustration(g.slot)}
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-md border-[1.5px] object-cover"
                        style={{ borderColor: rarityColor(g) }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-semibold text-ink">
                          {g.name}
                          {g.temperLevel > 0 ? ` +${g.temperLevel}` : ""}
                        </div>
                        <div className="truncate text-[11px] font-semibold" style={{ color: rarityColor(g) }}>
                          {g.rarity} · Tier {g.tier}
                          {holder && !mine ? <span className="font-normal text-ink-3"> · worn by {holder.holder}</span> : null}
                        </div>
                        <div className="truncate text-[11px] tabular-nums text-jade">{gearStatLine(g)}</div>
                      </div>
                      {mine ? (
                        <Button variant="ghost" size="sm" onClick={() => onEquip(openSlot, null)}>
                          Unequip
                        </Button>
                      ) : (
                        <Button
                          variant="jade"
                          size="sm"
                          data-tutorial={g.uid === firstUnworn?.uid ? "gear-equip" : undefined}
                          onClick={() => onEquip(openSlot, g.uid)}
                        >
                          Equip
                        </Button>
                      )}
                    </li>
                  );
                })}
              </Stagger>
            )}
          </div>
        )}

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          <StatTile label="Power" value={<TickNumber value={stats.power} />} />
          <StatTile label="Qi/s" value={stats.qiPerSec.toFixed(1)} tone="jade" />
          <StatTile label="Crit" value={`${stats.critPct}%`} />
          <StatTile label="Break" value={`+${stats.breakBonus}%`} tone="gold" />
          <StatTile label="Meditate" value={`+${stats.tapQi}`} />
          <StatTile label="Lifesteal" value={`${stats.lifestealPct}%`} />
          <StatTile label="Meridian" value={game.meridianLevel} />
          <StatTile
            label="Insight"
            value={game.insightPoints}
            tone="jade"
            rootProps={{ "data-reward-target": "insight" }}
          />
        </div>
      </Panel>

      <Panel>
        <ScrollHeader title="Path of the Heart" />
        <p className="-mt-1 mb-2.5 text-[12.5px] font-semibold text-ink-2">{alignment.label}</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="mb-1 flex justify-between text-[12px]">
              <span className="text-ink-2">Immortal</span>
              <span className="font-bold tabular-nums text-jade">{game.righteous}</span>
            </div>
            <ProgressBar tone="jade" size="sm" value={game.righteous / maxMorality} label="Immortal standing" />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[12px]">
              <span className="text-ink-2">Heavenly Demon</span>
              <span className="font-bold tabular-nums text-vermilion">{game.demon}</span>
            </div>
            <ProgressBar tone="vermilion" size="sm" value={game.demon / maxMorality} label="Heavenly Demon standing" />
          </div>
        </div>
      </Panel>

      <Panel>
        <ScrollHeader title="Fame & Renown" />
        <p className="-mt-1 mb-2.5 font-heading text-[16px] font-bold text-ink">{publicTitle}</p>
        <div className="grid grid-cols-3 gap-1.5">
          <StatTile label="Renown" value={game.fame.renown} tone="jade" />
          <StatTile label="Dread" value={game.fame.dread} tone="vermilion" />
          <StatTile label="Influence" value={game.fame.influence} tone="gold" />
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-ink-3">
          Renown grows with heroic deeds, Dread with ruthless raids, Influence with sect diplomacy.
        </p>
      </Panel>
    </div>
  );
};
