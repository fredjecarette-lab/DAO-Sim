import { formatQi } from "../cultivation/format";
import { gearArtKey } from "../../game/gearArt";
import { Sheet } from "../ui/Sheet";
import { Segmented } from "../ui/Segmented";
import { fameStanding } from "../../data/fameRanks";
import { WordOfYouLink } from "../rumours/WordOfYou";
import React, { useMemo, useRef, useState } from "react";
import type { AlignmentInfo, EquipPos, EquipSlot, GameState } from "../../types/game";
import type { CombatStyle } from "../../types/martial";
import { calculateEconomyRates } from "../../data/gameData";
import { posLabel, posSlot } from "../../data/martial/slots";
import { gearLore } from "../../data/martial/gearLore";
import { ZONES } from "../../data/martial/zones";
import { gearScore } from "../../data/martial/autoEquip";
import { canWear, getMartial, huntProfile, zoneUnlocked } from "../../game/martialEngine";
import { canRaise, fightValue, heroSets, huntingZone, profileWith, setKeyOf, setShortName, setName, setTiers, type HeroSet } from "../../game/gearSets";
import { Tag } from "../world/parts";
import { gearRequirement } from "../../game/combatMath";
import { DaoImg } from "../DaoImg";
import { ArmsLadderRow } from "../forge/ArmsLadder";
import { Button, EmptyState, InkIcon, ItemHero, ItemIcon, Panel, ProgressBar, ScrollHeader, Stagger, StatTile, TickNumber, cx } from "../ui";
import { gearStatLine, rarityColor, rarityKey, wornByMap } from "./gear";
import { AboutScriptLink } from "../story/AboutScriptLink";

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
  /** Put on a gear set's pieces you own (Sets). */
  onWearSet?: (key: string) => void;
  /** The hunting grounds, where the lines drop. */
  onGoHunt?: () => void;
  /** Opens Word of you (the world's two tellings of your deeds). */
  onOpenWord?: () => void;
  /** Open a skill's page (was the Tools row; tools now live in each skill's record). */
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
/** The worn-gear figure: each side read from the head down (crown and pendant, mantle and robe, the hands, bracers and
 *  sash, the rings, greaves and boots). */
const DOLL_LEFT: EquipPos[] = ["head", "cape", "weapon", "hands", "ring", "legs"];
const DOLL_RIGHT: EquipPos[] = ["treasure", "armor", "offhand", "belt", "ring2", "feet"];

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
  onWearSet,
  onGoHunt,
  onOpenWord,
}) => {
  // The slot whose pull-down picker is open; `sheetSlot` keeps its contents while the sheet slides shut.
  const [openSlot, setOpenSlot] = useState<EquipPos | null>(null);
  const [sheetSlot, setSheetSlot] = useState<EquipPos | null>(null);
  const openPicker = (pos: EquipPos) => {
    setSheetSlot(pos);
    setOpenSlot(pos);
  };
  const worn = wornByMap(game);
  const style = getMartial(game).style;
  const rates = useMemo(() => calculateEconomyRates(game), [game]);
  // Your fighting stats as the hunt and duels read them (gear, sets, levels), and the sets you wear or could.
  const prof = useMemo(() => huntProfile(game, rates), [game, rates]);
  const setRows = useMemo(() => shownSets(game), [game]);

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
          "pressable relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-lg px-0.5 text-center",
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
            {/* The piece speaks for itself: no slot name under it (the empty slots keep theirs). */}
            <ItemIcon kind="gear" itemKey={slot} artKey={gearArtKey(item)} glyph={SLOT_GLYPH[slot]} size={offStyle ? 36 : 48} bare />
            {item.temperLevel > 0 && (
              <span className="absolute right-0.5 top-0.5 rounded bg-ink/75 px-1 text-[10px] font-bold tabular-nums text-paper-2">
                +{item.temperLevel}
              </span>
            )}
            {offStyle && <span className="w-full truncate text-[9.5px] font-semibold leading-tight text-vermilion">Other style</span>}
          </>
        ) : (
          <>
            <span className="font-seal text-[19px] leading-none text-ink-3">{SLOT_GLYPH[slot]}</span>
            <span className="mt-0.5 w-full truncate text-[9.5px] font-semibold leading-tight text-ink-3">{posLabel(pos)}</span>
            {hasSpare && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-gold" aria-hidden="true" />}
          </>
        )}
      </button>
    );
  };

  // The picker: the piece worn in the slot, then the others for it. What each would change (your attack, guard and
  // health with it on instead, sets counted) is worked out once per opening and when your gear changes, not on every
  // tick (it re-runs the fight profile for each piece).
  const sheetWorn = sheetSlot ? game.inventoryGear.find((g) => g.uid === game.protagonistGear[sheetSlot]) ?? null : null;
  const live = useRef(game);
  live.current = game;
  const zoneNow = huntingZone(game);
  type Swaps = { out: Map<string, { atk: number; def: number; hp: number; value: number; set?: string }>; best: string | null };
  // While the sheet slides shut (and after), the last reckoning stands: nothing is worked out for a closed picker.
  const lastSwaps = useRef<Swaps | null>(null);
  const swaps = useMemo((): Swaps => {
    const out: Swaps["out"] = new Map();
    if (!sheetSlot) return { out, best: null };
    if (!openSlot && lastSwaps.current) return lastSwaps.current;
    const g0 = live.current;
    const r0 = calculateEconomyRates(g0);
    const base = huntProfile(g0, r0);
    const wornUid = g0.protagonistGear[sheetSlot];
    const baseV = fightValue(base, zoneNow);
    let best: string | null = null;
    let bestV = baseV * 1.002;
    for (const g of g0.inventoryGear) {
      if (g.slot !== posSlot(sheetSlot) || g.uid === wornUid || !canWear(g0, g)) continue;
      const next = { ...g0.protagonistGear };
      (Object.keys(next) as EquipPos[]).forEach((p) => next[p] === g.uid && delete next[p]);
      next[sheetSlot] = g.uid;
      const p = profileWith(g0, next, r0);
      const v = fightValue(p, zoneNow);
      const key = setKeyOf(g);
      const inSet = key ? Object.values(next).filter((u) => u && setKeyOf(g0.inventoryGear.find((x) => x.uid === u) ?? { recipeId: "" }) === key).length : 0;
      out.set(g.uid, {
        atk: Math.round(p.atk - base.atk),
        def: Math.round(p.def - base.def),
        hp: Math.round(p.maxHp - base.maxHp),
        value: v,
        set: key ? `${setShortName(key)} ${inSet}/${setTiers(key).slice(-1)[0].pieces}` : undefined,
      });
      if (v > bestV) {
        bestV = v;
        best = g.uid;
      }
    }
    lastSwaps.current = { out, best };
    return lastSwaps.current;
  }, [sheetSlot, openSlot, game.inventoryGear, game.protagonistGear, style, zoneNow]);
  // Wearable first, by what they would do in a fight; pieces you can't wear yet after, strongest for this style first.
  // A weapon of another style folds away under its own row.
  const pickerAll = sheetSlot
    ? game.inventoryGear
        .filter((g) => g.slot === posSlot(sheetSlot) && g.uid !== sheetWorn?.uid)
        .sort((a, b) => {
          const va = swaps.out.get(a.uid)?.value;
          const vb = swaps.out.get(b.uid)?.value;
          if ((va == null) !== (vb == null)) return va == null ? 1 : -1;
          return va != null && vb != null ? vb - va : gearScore(b, style) - gearScore(a, style);
        })
    : [];
  const offStylePiece = (g: (typeof game.inventoryGear)[number]) => g.slot === "weapon" && Boolean(g.style) && g.style !== style;
  const pickerItems = pickerAll.filter((g) => !offStylePiece(g));
  const pickerOther = pickerAll.filter(offStylePiece);
  const gearRow = (g: (typeof game.inventoryGear)[number], pos: EquipPos, mine: boolean) => {
    const holder = worn.get(g.uid);
    const sw = mine ? undefined : swaps.out.get(g.uid);
    return (
      <li key={g.uid} className="flex items-center gap-2.5 py-2">
        <ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} glyph={SLOT_GLYPH[g.slot]} size={44} rarity={g.rarity} />
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
            {g.name}
            {g.temperLevel > 0 ? ` +${g.temperLevel}` : ""}
          </div>
          <div className="rarity-text truncate text-[11px] font-semibold" data-rarity={rarityKey(g.rarity)}>
            {g.rarity} · Tier {g.tier}
            {g.style ? ` · ${STYLE_NAME[g.style]}` : ""}
            {holder && !mine ? <span className="font-normal text-ink-3"> · worn by {holder.holder}</span> : null}
          </div>
          <div className="text-[11px] leading-snug tabular-nums text-jade">{gearStatLine(g)}</div>
          {/* Worn instead: what changes, and the set it adds to. */}
          {sw && (
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold tabular-nums">
              {swaps.best === g.uid && <Tag tone="jade">Best</Tag>}
              {sw.set && <Tag tone="violet">{sw.set}</Tag>}
              {sw.atk === 0 && sw.def === 0 && sw.hp === 0 ? (
                <span className="text-ink-3">No change</span>
              ) : (
                <>
                  <Delta label="Atk" v={sw.atk} />
                  <Delta label="Def" v={sw.def} />
                  <Delta label="HP" v={sw.hp} />
                </>
              )}
            </div>
          )}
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
  // The picker's rows, drawn again when the pieces, what they would change or who wears what change, not on every
  // tick (a slot can hold ninety pieces).
  const rows = useMemo(
    () => ({
      main: sheetSlot ? pickerItems.map((g) => gearRow(g, sheetSlot, false)) : [],
      other: sheetSlot ? pickerOther.map((g) => gearRow(g, sheetSlot, false)) : [],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [swaps, game.companionGear, sheetSlot]
  );
  const maxMorality = Math.max(50, game.righteous + game.demon);

  return (
    <div className="space-y-4">
      <Panel animate>
        {onSetStyle && (
          <Segmented<CombatStyle>
            label="Loadout"
            value={style}
            onChange={onSetStyle}
            options={(["blade", "flyingsword", "spellcraft"] as CombatStyle[]).map((st) => ({ id: st, label: STYLE_NAME[st] }))}
          />
        )}

        {/* Worn on the body (owner, Dec 2026, after RuneScape and Melvor): crown at the top, boots at the foot, the hands
            at the sides, around your figure. */}
        <div className={cx("grid grid-cols-[minmax(0,58px)_minmax(0,1fr)_minmax(0,58px)] gap-2", onSetStyle && "mt-3")}>
          <div className="flex flex-col gap-2">{DOLL_LEFT.map(slotButton)}</div>
          <div className="relative overflow-hidden rounded-md bg-lacquer-2 shadow-[0_0_0_1px_var(--thread),0_6px_16px_rgba(40,25,10,0.25)]">
            <DaoImg
              src={portraitUrl}
              alt={game.protagonist.name}
              style={{ filter: portraitFilter }}
              className="absolute inset-0 h-full w-full object-cover object-top"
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
              className="pressable absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-gold/60 bg-paper-4/90 px-2.5 py-1 text-[11px] font-semibold text-ink-2"
            >
              <InkIcon name="robe" size={14} className="text-gold" /> Wardrobe
              {!!wardrobeClaimable && (
                <span className="ml-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold leading-none text-white">
                  {wardrobeClaimable}
                </span>
              )}
            </button>
          </div>
          <div className="flex flex-col gap-2">{DOLL_RIGHT.map(slotButton)}</div>
        </div>
        {setRows.length > 0 && (
          <ul className="mt-3 space-y-2" aria-label="Sets">
            {setRows.map((s) => (
              <SetRow key={s.key} s={s} onWear={onWearSet} onHunt={onGoHunt} />
            ))}
          </ul>
        )}
        {onAutoEquip && (
          <Button variant="jade" size="sm" block className="mt-2.5" onClick={onAutoEquip}>
            Auto-equip strongest for {STYLE_NAME[style]}
          </Button>
        )}
        {/* Where your gear stands among the fourteen tiers (forge/ArmsLadder.tsx). */}
        <ArmsLadderRow game={game} />

        {/* In a fight (hunt and duels): what your gear, sets and levels add up to. */}
        <p className="mb-1.5 mt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Fight · {STYLE_NAME[style]}</p>
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Attack" value={<TickNumber value={Math.round(prof.atk)} />} tone="vermilion" />
          <StatTile label="Defence" value={<TickNumber value={Math.round(prof.def)} />} tone="jade" />
          <StatTile label="Health" value={<TickNumber value={prof.maxHp} />} tone="jade" />
          <StatTile label="Crit" value={`${Math.round(prof.crit * 100)}%`} />
          <StatTile label="Lifesteal" value={`${Math.round(prof.lifesteal * 100)}%`} />
          <StatTile label="Spoils" value={`+${Math.round(prof.spoilsPct)}%`} tone="gold" />
        </div>
        <p className="mb-1.5 mt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Dao</p>
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Power" value={<TickNumber value={stats.power} />} />
          <StatTile label="Qi/s" value={stats.qiPerSec < 100 ? stats.qiPerSec.toFixed(1) : formatQi(stats.qiPerSec)} tone="jade" />
          <StatTile label="Break" value={`+${stats.breakBonus}%`} tone="gold" />
          <StatTile label="Meditate" value={`+${formatQi(stats.tapQi)}`} />
          <StatTile label="Acupoints" value={game.cultivation.acupoints.length} />
          <StatTile
            label="Insight"
            value={game.insightPoints}
            tone="jade"
            rootProps={{ "data-reward-target": "insight" }}
          />
        </div>
      </Panel>

      {/* Tools live in each gathering skill's record (Life) and the Bag; the heart's path and fame share one panel,
          each count once with its next standing beside it (audit: Hero was overloaded, Renown/Dread shown twice). */}
      <Panel>
        <ScrollHeader title="Standing" right={<AboutScriptLink />} />
        <p className="-mt-1 font-heading text-[16px] font-bold leading-snug text-ink">{publicTitle}</p>
        <p className="mb-2.5 text-[12.5px] font-semibold text-ink-2">{alignment.label}</p>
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
        {(() => {
          const st = fameStanding(game.fame);
          // The count, then the next standing's mark after it ("150/200"); the standing held below.
          const val = (v: number, next: typeof st.nextRenown) => (
            <>
              {v}
              {next && <span className="text-[11px] font-semibold text-ink-3">/{next.at}</span>}
            </>
          );
          return (
            <>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <StatTile label="Renown" value={val(game.fame.renown, st.nextRenown)} sub={st.renown?.title ?? (st.nextRenown ? undefined : "highest")} tone="jade" />
              <StatTile label="Dread" value={val(game.fame.dread, st.nextDread)} sub={st.dread?.title ?? (st.nextDread ? undefined : "highest")} tone="vermilion" />
              <StatTile label="Influence" value={game.fame.influence} tone="gold" />
            </div>
            {onOpenWord && <WordOfYouLink game={game} onOpen={onOpenWord} />}
            </>
          );
        })()}
      </Panel>

      {/* A slot's picker: a pull-down sheet like the companion gear and gift pickers. */}
      <Sheet
        open={openSlot !== null}
        onClose={() => setOpenSlot(null)}
        title={sheetSlot ? posLabel(sheetSlot) : ""}
        subtitle={`${STYLE_NAME[style]} loadout`}
      >
        {sheetSlot &&
          (!sheetWorn && pickerAll.length === 0 ? (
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
                  Forge ›
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {sheetWorn && (
                <div>
                  {/* The piece you wear, in full: its picture, its lore (no trip to the Bag for it). */}
                  <ItemHero key={sheetWorn.uid} kind="gear" itemKey={sheetWorn.slot} artKey={gearArtKey(sheetWorn)} rarity={sheetWorn.rarity} alt={sheetWorn.name} />
                  {gearLore(sheetWorn.recipeId) && (
                    <p className="mb-2 text-[13px] italic leading-relaxed text-ink-2">{gearLore(sheetWorn.recipeId)}</p>
                  )}
                  {sheetWorn.masterLore && (
                    <div className="mb-2.5 rounded-md border border-gold/40 bg-gold/10 px-3 py-2">
                      <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">Masterwork · {sheetWorn.baseName}</div>
                      <p className="mt-0.5 text-[12.5px] italic leading-snug text-ink-2">{sheetWorn.masterLore}</p>
                    </div>
                  )}
                  <p className="mb-1 text-[11.5px] font-semibold text-ink-3">
                    Worn{setKeyOf(sheetWorn) ? ` · ${setName(setKeyOf(sheetWorn)!)}` : ""} · Tempered +{sheetWorn.temperLevel}/10
                  </p>
                  <ul className="rounded-lg border border-jade/40 bg-jade/5 px-2.5">{gearRow(sheetWorn, sheetSlot, true)}</ul>
                </div>
              )}
              <div>
                {sheetWorn && <p className="mb-1 text-[11.5px] font-semibold text-ink-3">Others</p>}
                {pickerAll.length === 0 ? (
                  <p className="text-[12.5px] text-ink-3">No other piece</p>
                ) : (
                  <>
                    {pickerItems.length > 0 && (
                      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                        {rows.main.slice(0, 10)}
                      </Stagger>
                    )}
                    {pickerItems.length > 10 && (
                      <ul className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)]">
                        {rows.main.slice(10)}
                      </ul>
                    )}
                    {/* Weapons of your other styles: worn only in their own loadout. */}
                    {pickerOther.length > 0 && (
                      <details className="group mt-2 border-t border-[color:var(--hairline)]">
                        <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-[12.5px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
                          <span className="min-w-0 flex-1">Other styles · {pickerOther.length}</span>
                          <span aria-hidden className="text-[12px] text-ink-3 transition-transform group-open:rotate-180">▾</span>
                        </summary>
                        <ul className="divide-y divide-[color:var(--hairline)]">{rows.other}</ul>
                      </details>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
      </Sheet>
    </div>
  );
};

/** A stat change in the picker: green up, red down, nothing when it doesn't move. */
const Delta: React.FC<{ label: string; v: number }> = ({ label, v }) =>
  v === 0 ? null : (
    <span className={v > 0 ? "text-jade" : "text-vermilion"}>
      {label} {v > 0 ? "+" : "−"}
      {Math.abs(v).toLocaleString("en-GB")}
    </span>
  );

/** The sets worth showing: those you wear, those you could lift with what you own, and the line of the ground you
 *  hunt (or your highest open one) as the one to chase. At most four. */
function shownSets(game: GameState): HeroSet[] {
  const all = heroSets(game);
  const rows = all.filter((s) => s.worn > 0 || canRaise(s) || s.reach >= 2);
  let zone = huntingZone(game);
  if (zone < 0) for (let zi = ZONES.length - 1; zi >= 0; zi--) if (zoneUnlocked(game, zi)) { zone = zi; break; }
  const key = zone >= 0 ? `line:${zone}` : null;
  if (key && ZONES[zone]?.gear && !rows.some((s) => s.key === key)) {
    const own = all.find((s) => s.key === key);
    const tiers = setTiers(key);
    rows.push(
      own ?? { key, name: setName(key), short: setShortName(key), worn: 0, reach: 0, full: tiers[tiers.length - 1].pieces, tiers, next: tiers[0], zone }
    );
  }
  return rows.slice(0, 4);
}

/** One set: its pips (worn, owned, missing, with a gap at each bonus), the next bonus, and what to do about it. */
const SetRow: React.FC<{ s: HeroSet; onWear?: (key: string) => void; onHunt?: () => void }> = ({ s, onWear, onHunt }) => {
  const lit = s.tiers.filter((t) => s.worn >= t.pieces);
  const raise = canRaise(s) && onWear;
  return (
    <li className="flex items-center gap-2.5 rounded-md bg-paper-4 px-2.5 py-2">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[12.5px] font-bold text-ink">{s.name}</span>
          <span className="shrink-0 text-[11.5px] font-bold tabular-nums text-[#593b8b]">
            {s.worn}/{s.full}
          </span>
        </div>
        <div className="mt-1 flex items-center" aria-hidden="true">
          {Array.from({ length: s.full }, (_, i) => (
            <span
              key={i}
              className={cx(
                "h-1.5 flex-1 rounded-full",
                s.tiers.some((t) => t.pieces === i) ? "ml-1.5" : i > 0 && "ml-0.5",
                i < s.worn ? "bg-[#593b8b]" : i < s.reach ? "bg-[#593b8b]/35" : "bg-ink/10"
              )}
            />
          ))}
        </div>
        <div className="mt-1 text-[11px] leading-snug">
          {lit.length > 0 && <span className="font-semibold text-[#593b8b]">{lit.map((t) => t.text).join(" · ")}</span>}
          {s.next && (
            <span className="text-ink-3">
              {lit.length > 0 ? " · " : ""}
              {s.next.pieces}: {s.next.text}
            </span>
          )}
        </div>
      </div>
      {raise ? (
        <Button variant="jade" size="sm" onClick={() => onWear!(s.key)}>
          Wear
        </Button>
      ) : s.next && s.zone !== undefined && onHunt ? (
        <Button variant="ghost" size="sm" onClick={onHunt}>
          Hunt
        </Button>
      ) : null}
    </li>
  );
};
