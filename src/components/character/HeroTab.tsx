import { formatQi } from "../cultivation/format";
import { Sheet } from "../ui/Sheet";
import { Segmented } from "../ui/Segmented";
import { About } from "../world/parts";
import { fameStanding } from "../../data/fameRanks";
import React, { useState } from "react";
import { TOOL_KIND, getTool, type ToolSkill } from "../../data/skills/tools";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import type { AlignmentInfo, EquipPos, EquipSlot, GameState } from "../../types/game";
import type { CombatStyle } from "../../types/martial";
import { calculateEconomyRates } from "../../data/gameData";
import { HERO_POSITIONS, posLabel, posSlot } from "../../data/martial/slots";
import { ZONES } from "../../data/martial/zones";
import { gearScore } from "../../data/martial/autoEquip";
import { canWear, getMartial } from "../../game/martialEngine";
import { gearRequirement } from "../../game/combatMath";
import { DaoImg } from "../DaoImg";
import { ArmsLadderRow } from "../forge/ArmsLadder";
import { Button, EmptyState, InkIcon, ItemIcon, Panel, ProgressBar, ScrollHeader, Stagger, StatTile, TickNumber, cx } from "../ui";
import { gearStatLine, rarityColor, wornByMap } from "./gear";
import { AboutScriptLink } from "../story/AboutScriptLink";
import { useSleek } from "../../utils/uiStyle";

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
  wardrobeClaimable?: number;
  alignment: AlignmentInfo;
  publicTitle: string;
  onEquip: (slot: EquipPos, uid: string | null) => void;
  onOpenWardrobe: () => void;
  onGoForge: () => void;
  /** Switch fighting style (each style keeps its own loadout). */
  onSetStyle?: (style: CombatStyle) => void;
  onAutoEquip?: () => void;
  /** Open a skill's page (Tools row). */
  onOpenSkill?: (skill: string) => void;
}

const STYLE_NAME: Record<CombatStyle, string> = { blade: "Blade", flyingsword: "Flying Sword", spellcraft: "Spellcraft" };
/** Glyph per slot until each has its own art. */
const SLOT_GLYPH: Record<EquipSlot, string> = {
  weapon: "劍",
  offhand: "盾",
  head: "冠",
  treasure: "佩",
  armor: "袍",
  cape: "氅",
  hands: "腕",
  belt: "帶",
  legs: "脛",
  feet: "靴",
  ring: "戒",
};

/** Character › Hero: paper-doll equipment around the portrait, stats, alignment and fame. */
export const HeroTab: React.FC<HeroTabProps> = ({
  game,
  stats,
  portraitUrl,
  portraitFilter,
  costumeName,
  wardrobeClaimable,
  alignment,
  publicTitle,
  onEquip,
  onOpenWardrobe,
  onGoForge,
  onSetStyle,
  onAutoEquip,
  onOpenSkill,
}) => {
  const sleek = useSleek();
  // The slot whose pull-down picker is open; `sheetSlot` keeps its contents while the sheet slides shut.
  const [openSlot, setOpenSlot] = useState<EquipPos | null>(null);
  const [sheetSlot, setSheetSlot] = useState<EquipPos | null>(null);
  const openPicker = (pos: EquipPos) => {
    setSheetSlot(pos);
    setOpenSlot(pos);
  };
  const worn = wornByMap(game);
  const style = getMartial(game).style;
  const sets = Object.entries(calculateEconomyRates(game).protoGearBonus.sets).filter(([, c]) => c >= 2);

  const slotButton = (pos: EquipPos) => {
    const slot = posSlot(pos);
    const uid = game.protagonistGear[pos];
    const item = uid ? game.inventoryGear.find((g) => g.uid === uid) ?? null : null;
    const active = openSlot === pos;
    const hasSpare = game.inventoryGear.some((g) => g.slot === slot && !worn.has(g.uid));
    const offStyle = item?.slot === "weapon" && item.style && item.style !== style;
    return (
      <button
        key={pos}
        type="button"
        onClick={() => openPicker(pos)}
        aria-haspopup="dialog"
        aria-label={`${posLabel(pos)}: ${item ? item.name : "empty"}`}
        className={cx(
          "pressable relative flex h-[84px] w-full flex-col items-center justify-center overflow-hidden rounded-lg px-0.5 text-center",
          item ? "border-[1.5px] bg-paper-4" : "border-[1.5px] border-dashed border-ink-2/35 bg-paper-4/70",
          active && "ring-2 ring-vermilion ring-offset-1 ring-offset-paper-2"
        )}
        style={
          item
            ? {
                borderColor: rarityColor(item),
                // Rarity reads at a glance: a wash of its colour behind the piece, and the edge.
                background: `radial-gradient(circle at 50% 42%, ${rarityColor(item)}55, transparent 72%), var(--paper-4)`,
                boxShadow: `inset 0 -3px 0 ${rarityColor(item)}`,
              }
            : undefined
        }
      >
        {item ? (
          <>
            <ItemIcon kind="gear" itemKey={slot} artKey={item.recipeId} glyph={SLOT_GLYPH[slot]} size={54} bare />
            {item.temperLevel > 0 && (
              <span className="absolute right-1 top-1 rounded bg-ink/75 px-1 text-[11px] font-bold tabular-nums text-paper-2">
                +{item.temperLevel}
              </span>
            )}
            <span className={cx("mt-0.5 w-full truncate text-[11px] font-semibold", offStyle ? "text-vermilion" : "text-ink-2")}>
              {offStyle ? "Other style" : posLabel(pos)}
            </span>
          </>
        ) : (
          <>
            <span className="font-seal text-[22px] leading-none text-ink-3">{SLOT_GLYPH[slot]}</span>
            <span className="mt-1 text-[11px] font-semibold text-ink-3">+ {posLabel(pos)}</span>
            {hasSpare && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold" aria-hidden="true" />}
          </>
        )}
      </button>
    );
  };

  // The picker: the piece worn in the slot, then the others for it, strongest for this style first.
  const sheetWorn = sheetSlot ? game.inventoryGear.find((g) => g.uid === game.protagonistGear[sheetSlot]) ?? null : null;
  const pickerItems = sheetSlot
    ? game.inventoryGear
        .filter((g) => g.slot === posSlot(sheetSlot) && g.uid !== sheetWorn?.uid)
        .sort((a, b) => gearScore(b, style) - gearScore(a, style))
    : [];
  const gearRow = (g: (typeof game.inventoryGear)[number], pos: EquipPos, mine: boolean) => {
    const holder = worn.get(g.uid);
    return (
      <li key={g.uid} className="flex items-center gap-2.5 py-2">
        <ItemIcon kind="gear" itemKey={g.slot} artKey={g.recipeId} glyph={SLOT_GLYPH[g.slot]} size={44} rarity={g.rarity} />
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
            {g.name}
            {g.temperLevel > 0 ? ` +${g.temperLevel}` : ""}
          </div>
          <div className="truncate text-[11px] font-semibold" style={{ color: rarityColor(g) }}>
            {g.rarity} · Tier {g.tier}
            {g.style ? ` · ${STYLE_NAME[g.style]}` : ""}
            {holder && !mine ? <span className="font-normal text-ink-3"> · worn by {holder.holder}</span> : null}
          </div>
          <div className="text-[11px] leading-snug tabular-nums text-jade">{gearStatLine(g)}</div>
        </div>
        {mine ? (
          <Button variant="ghost" size="sm" onClick={() => onEquip(pos, null)}>
            Unequip
          </Button>
        ) : !canWear(game, g) ? (
          // Gear tiers ask a level (the Martial overhaul): weapons your style's, the rest Iron Body's.
          <span className="shrink-0 text-right text-[11.5px] font-semibold leading-tight text-vermilion">
            {(() => {
              const req = gearRequirement(g.slot, g.tier ?? 1);
              return req.skill === "style" ? `Needs ${STYLE_NAME[g.style ?? style]} Lv.${req.level}` : `Needs Iron Body Lv.${req.level}`;
            })()}
          </span>
        ) : (
          <Button variant="jade" size="sm" onClick={() => onEquip(pos, g.uid)}>
            Equip
          </Button>
        )}
      </li>
    );
  };
  const maxMorality = Math.max(50, game.righteous + game.demon);

  return (
    <div className="space-y-4">
      <Panel animate>
        <div className="relative h-[150px] overflow-hidden rounded-md bg-lacquer-2 shadow-[0_0_0_1px_var(--thread),0_6px_16px_rgba(40,25,10,0.25)]">
          <DaoImg
            src={portraitUrl}
            alt={game.protagonist.name}
            style={{ filter: portraitFilter }}
            className="h-full w-full object-cover object-[center_18%]"
            fallback={
              <span className="grid h-full w-full place-items-center font-heading text-3xl text-gold-2">
                {game.protagonist.name.slice(0, 1)}
              </span>
            }
          />
          <button
            type="button"
            onClick={onOpenWardrobe}
            aria-label={`Wardrobe: ${costumeName}${wardrobeClaimable ? `, ${wardrobeClaimable} new to claim` : ""}`}
            className="pressable absolute bottom-2 right-2 flex items-center gap-1 rounded-full border border-gold/60 bg-paper-4/90 px-2.5 py-1 text-[11px] font-semibold text-ink-2"
          >
            <InkIcon name="robe" size={14} className="text-gold" /> Wardrobe
            {!!wardrobeClaimable && (
              <span className="ml-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold leading-none text-white">
                {wardrobeClaimable}
              </span>
            )}
          </button>
        </div>

        {onSetStyle && (
          <Segmented<CombatStyle>
            className="mt-3"
            label="Loadout"
            value={style}
            onChange={onSetStyle}
            options={(["blade", "flyingsword", "spellcraft"] as CombatStyle[]).map((st) => ({ id: st, label: STYLE_NAME[st] }))}
          />
        )}

        <div className="mt-2.5 grid grid-cols-4 gap-2">{HERO_POSITIONS.map(slotButton)}</div>
        {sets.length > 0 && (
          <p className="mt-2 text-[11.5px] leading-snug text-[#593b8b]">
            Sets: {sets.map(([line, c]) => `${ZONES[Number(line)]?.gear?.setName ?? ZONES[Number(line)]?.name} ×${c}`).join(" · ")}
          </p>
        )}
        {onAutoEquip && (
          <Button variant="jade" size="sm" block className="mt-2.5" onClick={onAutoEquip}>
            Auto-equip strongest for {STYLE_NAME[style]}
          </Button>
        )}
        {/* Where your gear stands among the fourteen tiers (forge/ArmsLadder.tsx). */}
        <ArmsLadderRow game={game} />

        <div className="mt-3 grid grid-cols-4 gap-2">
          <StatTile label="Power" value={<TickNumber value={stats.power} />} />
          <StatTile label="Qi/s" value={stats.qiPerSec < 100 ? stats.qiPerSec.toFixed(1) : formatQi(stats.qiPerSec)} tone="jade" />
          <StatTile label="Crit" value={`${stats.critPct}%`} />
          <StatTile label="Break" value={`+${stats.breakBonus}%`} tone="gold" />
          <StatTile label="Meditate" value={`+${formatQi(stats.tapQi)}`} />
          <StatTile label="Lifesteal" value={`${stats.lifestealPct}%`} />
          <StatTile label="Acupoints" value={game.cultivation.acupoints.length} />
          <StatTile
            label="Insight"
            value={game.insightPoints}
            tone="jade"
            rootProps={{ "data-reward-target": "insight" }}
          />
        </div>
      </Panel>

      <Panel>
        <ScrollHeader title="Tools" meta={sleek ? undefined : "Gathering & farming"} />
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(TOOL_KIND) as ToolSkill[]).map((sk) => {
            const tool = getTool(game.lifeSkills?.equippedTools?.[sk]);
            return (
              <button
                key={sk}
                type="button"
                onClick={() => onOpenSkill?.(sk)}
                className="pressable flex min-h-[68px] items-center gap-2.5 rounded-md border border-ink/12 bg-paper-4/80 px-2.5 py-2 text-left"
              >
                {/* The tool's own picture (playtest: only its name showed); an empty slot keeps its kind's glyph. */}
                {tool ? (
                  <ItemIcon kind="tool" itemKey={tool.id} size={44} className="shrink-0" bare />
                ) : (
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-dashed border-ink-2/35 font-heading text-[18px] text-ink-3">
                    {TOOL_KIND[sk].glyph}
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="w-full truncate text-[11.5px] font-semibold text-ink-3">{SKILL_DEFS[sk].name}</span>
                  {/* Two lines, never cut: “Copper Pick…” hid which tool it was. */}
                  <span className={cx("line-clamp-2 w-full text-[13px] font-bold leading-tight", tool ? "text-ink" : "text-ink-3")}>
                    {tool ? tool.name : "No tool"}
                  </span>
                  {tool && (
                    <span className="text-[11px] text-jade">
                      +{Math.round((sk === "farming" ? tool.speed * 0.6 : tool.speed) * 100)}% {sk === "farming" ? "growth" : "speed"}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </Panel>

      <Panel>
        <ScrollHeader title="Path of the Heart" right={<AboutScriptLink />} />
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
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Renown" value={game.fame.renown} tone="jade" />
          <StatTile label="Dread" value={game.fame.dread} tone="vermilion" />
          <StatTile label="Influence" value={game.fame.influence} tone="gold" />
        </div>
        {(() => {
          const st = fameStanding(game.fame);
          const row = (label: string, cur: typeof st.renown, next: typeof st.nextRenown) => (
            <li className="flex items-baseline justify-between gap-2 py-1">
              <span className="min-w-0 text-[12.5px] text-ink-2">
                <b className="text-ink">{cur ? cur.title : sleek ? label.split(" · ")[0] : label}</b>
                {cur && !sleek ? <span className="text-ink-3"> · {cur.text}</span> : null}
              </span>
              <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">{/* The count itself is in the tile above: here only the next standing. */}
                {next ? `Next at ${next.at}` : "highest"}</span>
            </li>
          );
          return (
            <ul className="mt-2 divide-y divide-[color:var(--hairline)]">
              {row("Renown · no standing yet", st.renown, st.nextRenown)}
              {row("Dread · no standing yet", st.dread, st.nextDread)}
            </ul>
          );
        })()}
        <About label="How it works" className="-mb-1">
          <p>
            Renown: heroic deeds · Dread: ruthless raids · Influence: sect diplomacy. Standings at 200, 500 and 1,000 Renown or
            Dread bring lasting bonuses; Influence buys court favours on campaign.
          </p>
        </About>
      </Panel>

      {/* A slot's picker: a pull-down sheet like the companion gear and gift pickers. */}
      <Sheet
        open={openSlot !== null}
        onClose={() => setOpenSlot(null)}
        title={sheetSlot ? posLabel(sheetSlot) : ""}
        subtitle={`${STYLE_NAME[style]} loadout`}
      >
        {sheetSlot &&
          (!sheetWorn && pickerItems.length === 0 ? (
            <EmptyState
              glyph="鍛"
              title={`No ${posLabel(sheetSlot).toLowerCase()} yet`}
              body="From the Artifact Forge or the hunting grounds"
              action={
                <Button
                  variant="quiet"
                  size="sm"
                  onClick={() => {
                    setOpenSlot(null);
                    onGoForge();
                  }}
                >
                  Go to the Forge ›
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {sheetWorn && (
                <div>
                  <p className="mb-1 text-[11.5px] font-semibold text-ink-3">Worn</p>
                  <ul className="rounded-lg border border-jade/40 bg-jade/5 px-2.5">{gearRow(sheetWorn, sheetSlot, true)}</ul>
                </div>
              )}
              <div>
                {sheetWorn && <p className="mb-1 text-[11.5px] font-semibold text-ink-3">Others</p>}
                {pickerItems.length === 0 ? (
                  <p className="text-[12.5px] text-ink-3">No other piece</p>
                ) : (
                  <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                    {pickerItems.map((g) => gearRow(g, sheetSlot, false))}
                  </Stagger>
                )}
              </div>
            </div>
          ))}
      </Sheet>
    </div>
  );
};
