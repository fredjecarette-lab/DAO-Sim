// Forge › Refine: the Refinery, where a piece is worked after it is made (owner, Dec 2026: smelting and fusing
// “should be done from a sect house … a significant part of the crafting loop”). The piece on the anvil above, its
// arts below (temper, re-forge, raise, fuse, pass on temper, smelt, break down), then your gear on the racks and
// the racks cleared at once. Rules: game/refinery.ts, reforge.ts, gearSmelt.ts. Art: `refinery/bench` (the anvil's
// painting, 16:9) and `refine/<art>` icons (REFINE_BRIEF.md); until painted, a drawn forge glow and seals.

import { gearArtKey } from "../../game/gearArt";
import { rarityKey } from "../character/gear";
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./refine.css";
import type { EquipSlot, GameState, GearAffixStat, GearInstance, GearRarity, ResourceKey } from "../../types/game";
import type { GearCareActions } from "../../hooks/useSectActions";
import { RESOURCES, getEffectiveGearStats } from "../../data/craftingData";
import { artFor } from "../../data/artRegistry";
import { canAfford, canReroll, nextRarity, reforgeCost, type ReforgeCost } from "../../game/reforge";
import {
  canSmelt,
  forgeLevelOf,
  fuseGroups,
  fuseMatches,
  fuseOutcome,
  fusePickFor,
  smeltYield,
  spareGear,
  totalYield,
  SMELT_TUNING,
} from "../../game/gearSmelt";
import {
  REFINE_TUNING,
  breakdownYield,
  canBreakDown,
  canTemper,
  holdCost,
  passBlocker,
  passCost,
  passSources,
  passedTemper,
  temperCostAt,
  temperDiscount,
} from "../../game/refinery";
import { SMELT_ESSENCE_PER_FORGE_LEVEL, smeltXpFor } from "../../game/gearSmelt";
import { gearStatLine, wornByMap } from "../character/gear";
import { ArtHero, ArtSeal, Button, Chip, FilterChips, ItemIcon, Panel, ScrollHeader, Seal, SmoothCollapse, cx, rarityGlow, resolveItemArt } from "../ui";
import { formatNum } from "../../utils/formatNum";
import { bringToTop, keepInView } from "../../utils/pageScroll";
import { takeRefineFocus } from "./refineFocus";

type ArtId = "temper" | "reforge" | "raise" | "fuse" | "pass" | "smelt" | "breakdown";
const ARTS: { id: ArtId; name: string; glyph: string }[] = [
  { id: "temper", name: "Temper", glyph: "淬" },
  { id: "reforge", name: "Re-forge", glyph: "鍛" },
  { id: "raise", name: "Raise", glyph: "昇" },
  { id: "fuse", name: "Fuse", glyph: "融" },
  { id: "pass", name: "Pass on", glyph: "傳" },
  { id: "smelt", name: "Smelt", glyph: "熔" },
  { id: "breakdown", name: "Break down", glyph: "拆" },
];

const AFFIX_NAME: Record<GearAffixStat, string> = {
  attack: "Attack",
  defense: "Defence",
  hp: "HP",
  critChanceBonus: "Crit",
  lifestealPct: "Lifesteal",
  spoilsPct: "Spoils",
  qiPerSecBonus: "Qi/s",
  breakBonus: "Break",
  power: "Power",
};
const affixText = (stat: GearAffixStat, v: number) =>
  stat === "critChanceBonus" ? `+${Math.round(v * 1000) / 10}% Crit`
    : stat === "lifestealPct" || stat === "spoilsPct" || stat === "breakBonus" ? `+${v}% ${AFFIX_NAME[stat]}`
    : `+${v} ${AFFIX_NAME[stat]}`;

type Rack = "all" | "weapons" | "armour" | "jewels" | "spare";
const ARMOUR: EquipSlot[] = ["armor", "head", "cape", "hands", "belt", "legs", "feet"];
const RANK: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"];
const SMELT_GRADES: GearRarity[] = ["Common", "Spirit", "Earth"];

/** Grade colours bright enough for the dark anvil (RARITY_STYLE's text colours are for paper). */
const ON_ANVIL: Record<GearRarity, string> = {
  Common: "#ece4d2",
  Spirit: "#9fe3a8",
  Earth: "#8ec5ff",
  Heaven: "#d6a8ff",
  Immortal: "#ff9f8c",
  Legendary: "#ffd27a",
};

const resName = (k: string) => RESOURCES[k as ResourceKey]?.name ?? k;
const power = (g: GearInstance) => getEffectiveGearStats(g).power;
const gearArt = (g: GearInstance) => resolveItemArt("gear", g.slot, g.recipeId, false).src;

/** A cost or a yield as small chips, each with what you have when it is a cost. */
const Chips: React.FC<{ game: GameState; essence?: number; stones?: number; mats?: Partial<Record<ResourceKey, number>>; gain?: boolean; xp?: number }> = ({
  game,
  essence,
  stones,
  mats,
  gain,
  xp,
}) => {
  const chip = "inline-flex items-center gap-1 rounded-full border py-0.5 pl-1 pr-2.5 text-[12px] font-semibold tabular-nums";
  const tone = (ok: boolean) => (gain ? "border-jade/30 bg-jade/10 text-jade" : ok ? "border-ink/15 bg-paper-4/60 text-ink-2" : "border-vermilion/40 bg-vermilion/10 text-vermilion");
  const have = (k: string) => (k === "stones" ? game.stones : game.resources[k as ResourceKey] ?? 0);
  const sign = gain ? "+" : "";
  return (
    <div className="flex flex-wrap gap-1.5">
      {essence ? (
        <span className={cx(chip, tone(have("refining_essence") >= essence))} title="Refining Essence">
          <ItemIcon kind="resource" itemKey="refining_essence" size={20} info />
          {sign}
          {essence}
          {!gain && <span className="font-normal opacity-70">/{formatNum(have("refining_essence"))}</span>}
        </span>
      ) : null}
      {(Object.entries(mats ?? {}) as [ResourceKey, number][]).map(([k, n]) => (
        <span key={k} className={cx(chip, tone(have(k) >= n))} title={resName(k)}>
          <ItemIcon kind="resource" itemKey={k} size={20} info />
          {sign}
          {n} {resName(k)}
          {!gain && <span className="font-normal opacity-70">/{formatNum(have(k))}</span>}
        </span>
      ))}
      {stones ? <span className={cx(chip, "pl-2.5", tone(game.stones >= stones))}>{sign}{formatNum(stones)}◆</span> : null}
      {/* The anvil's work teaches Forging (gearSmelt.ts smeltXpFor). */}
      {xp ? <span className={cx(chip, "pl-2.5", tone(true))}>+{formatNum(xp)} Forging XP</span> : null}
    </div>
  );
};

const costChips = (game: GameState, c: ReforgeCost) => (
  <Chips game={game} essence={c.essence} stones={c.stones} mats={c.material ? { [c.material.key]: c.material.amount } : undefined} />
);

/** Small gear tile for pickers and racks. */
const Tile: React.FC<{ g: GearInstance; on?: boolean; worn?: boolean; fuse?: boolean; size?: number; onClick: () => void; label?: string }> = ({
  g,
  on,
  worn,
  fuse,
  size,
  onClick,
  label,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={on}
    aria-label={label ?? `${g.name}${g.temperLevel ? ` +${g.temperLevel}` : ""}${worn ? ", worn" : ""}${g.locked ? ", kept" : ""}`}
    className={cx("pressable relative block w-full rounded-lg p-0.5 text-center", on && "ring-2 ring-gold")}
  >
    <ItemIcon
      kind="gear"
      itemKey={g.slot}
      artKey={gearArtKey(g)}
      rarity={g.rarity}
      size={size}
      marker={
        worn || g.locked ? (
          <span className="flex flex-col gap-0.5">
            {worn && <Seal glyph="裝" size={15} />}
            {g.locked && <Seal glyph="鎖" tone="ink" size={15} />}
          </span>
        ) : undefined
      }
    />
    {g.temperLevel > 0 && (
      <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1 text-[10px] font-bold tabular-nums text-[#ffd27a]">+{g.temperLevel}</span>
    )}
    {fuse && <span aria-hidden="true" className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper" />}
  </button>
);

/** Tiles shown on a rack before "Show all" (four rows of five). */
const RACK_SHOWN = 20;

export const RefinePanel: React.FC<{ game: GameState; care: GearCareActions }> = ({ game, care }) => {
  const forgeLv = forgeLevelOf(game);
  const worn = useMemo(() => wornByMap(game), [game]);
  const groups = useMemo(() => fuseGroups(game), [game]);
  const fusable = useMemo(() => new Set(groups.flatMap((g) => g.uids)), [groups]);
  const fuseMakes = groups.reduce((n, g) => n + Math.floor(g.count / SMELT_TUNING.fuseCount), 0);

  // A piece sent from the Bag, else the weapon you wear.
  const [focused] = useState(() => takeRefineFocus());
  const [selUid, setSelUid] = useState<string | null>(() => focused ?? game.protagonistGear?.weapon ?? null);
  const [art, setArt] = useState<ArtId | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [hold, setHold] = useState<GearAffixStat | null>(null);
  const [partners, setPartners] = useState<string[]>([]);
  const [passFrom, setPassFrom] = useState<string | null>(null);
  const [rack, setRack] = useState<Rack>("all");
  const [rackAll, setRackAll] = useState(false);
  const [upTo, setUpTo] = useState<GearRarity>(() => [...SMELT_GRADES].find((r) => spareGear(game, r).length > 0) ?? "Common");
  const [strike, setStrike] = useState<{ n: number; text: string; color?: string } | null>(null);
  const anvilRef = useRef<HTMLDivElement>(null);
  const artsRef = useRef<HTMLDivElement>(null);

  // A piece opened from the Bag starts on the anvil, in view.
  // (after the hall has opened at its top).
  useEffect(() => {
    if (!focused) return;
    const t = window.setTimeout(() => bringToTop(anvilRef.current), 350);
    return () => window.clearTimeout(t);
  }, [focused]);

  const g = game.inventoryGear.find((x) => x.uid === selUid) ?? null;
  // A piece that left (smelted, folded in) empties the anvil.
  useEffect(() => {
    if (selUid && !g) {
      setSelUid(null);
      setArt(null);
    }
  }, [selUid, g]);

  const choose = (uid: string) => {
    setSelUid(uid);
    setConfirm(false);
    setHold(null);
    setPassFrom(null);
    setPartners([]);
    bringToTop(anvilRef.current);
  };
  const pickArt = (id: ArtId) => {
    setArt((a) => (a === id ? null : id));
    setConfirm(false);
    if (id === "fuse" && g) setPartners(fusePickFor(game, g.uid).filter((u) => u !== g.uid));
    if (id === "pass" && g) setPassFrom(passSources(game, g)[0]?.uid ?? null);
    window.setTimeout(() => keepInView(artsRef.current), 60);
  };
  const strikeWith = (text: string, color?: string) => setStrike({ n: (strike?.n ?? 0) + 1, text, color });
  useEffect(() => {
    if (!strike) return;
    const t = window.setTimeout(() => setStrike(null), 1700);
    return () => window.clearTimeout(t);
  }, [strike]);

  // ── What each art can do for the piece on the anvil ──
  const status = (id: ArtId): { ok: boolean; sub: string } => {
    if (!g) return { ok: false, sub: "" };
    switch (id) {
      case "temper": {
        if (g.temperLevel >= REFINE_TUNING.maxTemper) return { ok: false, sub: "+10 · full" };
        return { ok: canTemper(game, g), sub: `+${g.temperLevel} → +${g.temperLevel + 1}` };
      }
      case "reforge":
        return canReroll(g) ? { ok: canAfford(game, reforgeCost(g, "reroll")), sub: `${g.affixes?.length ?? 0} bonus stats` } : { ok: false, sub: "Common: none" };
      case "raise": {
        const to = nextRarity(g);
        return to ? { ok: canAfford(game, reforgeCost(g, "upgrade")), sub: `→ ${to}` } : { ok: false, sub: "Highest grade" };
      }
      case "fuse": {
        const to = nextRarity(g);
        const n = fuseMatches(game, g.uid).length;
        if (!to || n === 0) return { ok: false, sub: g.locked ? "Kept" : worn.has(g.uid) ? "Worn" : "Can't fuse" };
        return { ok: n >= SMELT_TUNING.fuseCount, sub: `${Math.min(n, 3)}/3 alike` };
      }
      case "pass":
        if (forgeLv < REFINE_TUNING.passAt) return { ok: false, sub: `Forge Lv.${REFINE_TUNING.passAt}` };
        return { ok: passSources(game, g).length > 0, sub: passSources(game, g).length ? `${passSources(game, g).length} to fold in` : "None tempered higher" };
      case "smelt":
        return canSmelt(game, g) ? { ok: true, sub: `+${smeltYield(g, forgeLv).essence} Essence` } : { ok: false, sub: g.locked ? "Kept" : "Worn" };
      case "breakdown":
        return canBreakDown(game, g) ? { ok: true, sub: "Materials back" } : { ok: false, sub: g.locked ? "Kept" : worn.has(g.uid) ? "Worn" : "No parts" };
    }
  };

  // ── The racks ──
  const racked = useMemo(() => {
    const list = game.inventoryGear.filter((x) => {
      if (rack === "weapons") return x.slot === "weapon";
      if (rack === "armour") return ARMOUR.includes(x.slot);
      if (rack === "jewels") return x.slot !== "weapon" && !ARMOUR.includes(x.slot);
      if (rack === "spare") return !worn.has(x.uid) && !x.locked;
      return true;
    });
    return list.sort((a, b) => RANK.indexOf(b.rarity) - RANK.indexOf(a.rarity) || power(b) - power(a));
  }, [game.inventoryGear, rack, worn]);
  const rackTile = (x: GearInstance) => (
    <li key={x.uid} className="min-w-0">
      <Tile g={x} on={x.uid === selUid} worn={worn.has(x.uid)} fuse={fusable.has(x.uid)} onClick={() => choose(x.uid)} />
    </li>
  );
  const spares = useMemo(() => Object.fromEntries(SMELT_GRADES.map((r) => [r, spareGear(game, r)])) as Record<GearRarity, GearInstance[]>, [game]);
  const spareList = spares[upTo] ?? [];
  const spareYield = totalYield(spareList, forgeLv);
  const spareXp = smeltXpFor(game, spareList);
  const spareParts = useMemo(() => {
    const out: Partial<Record<ResourceKey, number>> = {};
    spareList.forEach((x) => (Object.entries(breakdownYield(x, forgeLv)) as [ResourceKey, number][]).forEach(([k, n]) => (out[k] = (out[k] ?? 0) + n)));
    return out;
  }, [spareList, forgeLv]);
  const [bulkConfirm, setBulkConfirm] = useState<"smelt" | "breakdown" | null>(null);

  const rarityColor = g ? ON_ANVIL[g.rarity] : undefined;
  const holder = g ? worn.get(g.uid) : undefined;
  const bench = artFor("refinery", "bench", "mid");

  return (
    <div className="space-y-4">
      {/* ── The anvil ── */}
      <Panel className="!p-2">
        <div ref={anvilRef} className="refine-anvil min-h-[250px] px-3 pb-3 pt-2.5">
          {bench && <img src={bench} alt="" aria-hidden="true" decoding="async" className="refine-anvil-art" />}
          {[12, 30, 48, 63, 80, 90].map((x, i) => (
            <span key={x} className="refine-ember" style={{ left: `${x}%`, animationDelay: `${i * 0.55}s`, ["--dx" as string]: `${(i % 2 ? -1 : 1) * (8 + i * 3)}px` }} />
          ))}
          <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold text-[#f3dcae]">
            <span className="inline-flex items-center gap-1.5 tracking-[0.08em]">
              <span className="uppercase">Refinery</span>
              <span className="tabular-nums text-[#e8b954]">Forge Lv.{forgeLv}</span>
            </span>
            <span className="inline-flex items-center gap-2 tabular-nums">
              <span className="inline-flex items-center gap-1" title="Refining Essence">
                <ItemIcon kind="resource" itemKey="refining_essence" size={18} />
                {formatNum(game.resources.refining_essence ?? 0)}
              </span>
              <span>{formatNum(game.stones)}◆</span>
            </span>
          </div>
          {g ? (
            <>
              <div key={strike?.n ?? 0} className={cx(strike && "refine-piece-strike")}>
                <ArtHero
                  src={gearArt(g)}
                  alt={g.name}
                  glow={rarityGlow(g.rarity)}
                  className="!mb-1 !mt-1 h-40"
                  fallback={<ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} rarity={g.rarity} size={104} />}
                />
              </div>
              <div className="text-center">
                <div className="font-heading text-[17px] font-extrabold leading-tight" style={{ color: rarityColor }}>
                  {g.name}
                  {g.temperLevel > 0 && <span className="ml-1.5 tabular-nums text-[#ffd27a]">+{g.temperLevel}</span>}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#d9c6a2]">
                  {g.rarity} · {holder ? `Worn by ${holder.holder}` : "Not worn"} · {formatNum(power(g))} Power
                </div>
                <div className="mt-1.5 flex justify-center gap-1.5" aria-label={`Tempered +${g.temperLevel} of 10`}>
                  {Array.from({ length: REFINE_TUNING.maxTemper }, (_, i) => (
                    <span key={i} className="refine-pip" data-on={i < g.temperLevel ? "1" : "0"} />
                  ))}
                </div>
                <p className="mt-1.5 text-[11.5px] leading-snug text-[#cdeac0]">{gearStatLine(g)}</p>
                <div className="mt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => care.toggleLock(g.uid)}
                    aria-pressed={Boolean(g.locked)}
                    className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#e8b954]/40 bg-black/30 px-2.5 py-1 text-[11.5px] font-semibold text-[#f3dcae]"
                  >
                    <Seal glyph="鎖" tone={g.locked ? "ink" : "muted"} size={16} className={g.locked ? undefined : "opacity-60"} />
                    {g.locked ? "Kept" : "Keep"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="grid min-h-[210px] place-items-center text-center">
              <div>
                <ArtSeal category="refine" id="anvil" glyph="砧" size={56} tone="muted" />
                <p className="mt-2 text-[13px] font-semibold text-[#f3dcae]">Choose a piece</p>
              </div>
            </div>
          )}
          {strike && (
            <>
              <span key={`f${strike.n}`} className="refine-flash" />
              {Array.from({ length: 10 }, (_, i) => (
                <span key={`s${strike.n}-${i}`} className="refine-spark" style={{ ["--a" as string]: `${i * 36 + 8}deg`, animationDelay: `${(i % 3) * 30}ms` }} />
              ))}
              <div key={`r${strike.n}`} className="refine-result">
                <span
                  className="rounded-full bg-black/60 px-3 py-1 font-heading text-[18px] font-extrabold tabular-nums shadow-[0_0_18px_rgba(255,190,80,0.45)]"
                  style={{ color: strike.color ?? "#ffd27a" }}
                >
                  {strike.text}
                </span>
              </div>
            </>
          )}
        </div>
      </Panel>

      {/* ── The arts ── */}
      {g && (
        <Panel>
          <ScrollHeader title="Arts" meta={forgeLv > 0 ? `Temper −${Math.round(temperDiscount(forgeLv) * 100)}% · Essence +${Math.round(SMELT_ESSENCE_PER_FORGE_LEVEL * forgeLv * 100)}%` : undefined} />
          <div ref={artsRef} className="grid grid-cols-2 gap-2">
            {ARTS.map((a) => {
              const st = status(a.id);
              const on = art === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickArt(a.id)}
                  className={cx(
                    "refine-art pressable flex min-h-[56px] items-center gap-2.5 rounded-lg border border-[color:var(--thread)] bg-paper-4/60 px-2.5 py-2 text-left",
                    !st.ok && "opacity-60"
                  )}
                >
                  <ArtSeal category="refine" id={a.id} glyph={a.glyph} size={34} tone={st.ok ? "vermilion" : "muted"} />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-bold leading-tight text-ink">{a.name}</span>
                    <span className="block truncate text-[11px] leading-tight text-ink-3">{st.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <SmoothCollapse open={Boolean(art)}>
            <div className="mt-3 rounded-lg border border-[color:var(--thread)] bg-paper-4/50 p-3">{art && renderArt(art)}</div>
          </SmoothCollapse>
        </Panel>
      )}

      {/* ── The racks ── */}
      <Panel>
        <ScrollHeader title="Racks" meta={`${game.inventoryGear.length} pieces`} />
        <FilterChips<Rack>
          label="Which gear"
          value={rack}
          onChange={setRack}
          options={[
            { id: "all", label: "All", count: game.inventoryGear.length },
            { id: "weapons", label: "Weapons" },
            { id: "armour", label: "Armour" },
            { id: "jewels", label: "Jewels" },
            { id: "spare", label: "Spare" },
          ]}
        />
        {racked.length === 0 ? (
          <p className="text-[12.5px] text-ink-3">Nothing on this rack</p>
        ) : (
          <>
            {/* Four rows, the rest folded (a long game's 343 pieces made the rack ~5,700 px, Clear the racks below it). */}
            <ul className="grid grid-cols-5 gap-x-2 gap-y-2.5">
              {racked.slice(0, RACK_SHOWN).map(rackTile)}
            </ul>
            {racked.length > RACK_SHOWN && (
              <>
                <SmoothCollapse open={rackAll}>
                  <ul className="mt-2.5 grid grid-cols-5 gap-x-2 gap-y-2.5">{racked.slice(RACK_SHOWN).map(rackTile)}</ul>
                </SmoothCollapse>
                <Button variant="quiet" size="sm" block className="mt-2" aria-expanded={rackAll} onClick={() => setRackAll((o) => !o)}>
                  {rackAll ? "Show fewer" : `Show all (${formatNum(racked.length)})`}
                </Button>
              </>
            )}
          </>
        )}
        {fusable.size > 0 && (
          <p className="mt-2 text-[11px] text-ink-3">
            <span className="mr-1 inline-block h-2 w-2 rounded-full bg-gold align-middle" /> fuses with two alike
          </p>
        )}
      </Panel>

      {/* ── Clear the racks ── */}
      <Panel>
        <ScrollHeader title="Clear the racks" />
        {fuseMakes > 0 && (
          <Button
            variant="gold"
            size="sm"
            block
            fx="shimmer"
            className="mb-3"
            onClick={() => {
              care.fuseAll();
              strikeWith(`Fused ${fuseMakes}`);
            }}
          >
            Fuse all · {fuseMakes}
          </Button>
        )}
        <FilterChips<GearRarity>
          label="Highest grade to clear"
          value={upTo}
          onChange={(r) => {
            setUpTo(r);
            setBulkConfirm(null);
          }}
          options={SMELT_GRADES.map((r) => ({ id: r, label: `Up to ${r}`, count: spares[r]?.length ?? 0 }))}
        />
        {spareList.length === 0 ? (
          <p className="text-[12.5px] text-ink-3">No spares · your best of each slot stays</p>
        ) : (
          <>
            <ul className="mb-3 flex flex-wrap gap-1.5" aria-label="Spares">
              {spareList.slice(0, 30).map((x) => (
                <li key={x.uid} title={x.name}>
                  <ItemIcon kind="gear" itemKey={x.slot} artKey={gearArtKey(x)} rarity={x.rarity} size={34} />
                </li>
              ))}
              {spareList.length > 30 && <li className="flex h-[34px] items-center px-1 text-[12px] font-semibold text-ink-3">+{spareList.length - 30}</li>}
            </ul>
            <div className="space-y-2">
              <div className="rounded-lg border border-[color:var(--thread)] p-2.5">
                <div className="mb-1.5 flex items-center gap-2 text-[12.5px] font-bold text-ink">
                  <ArtSeal category="refine" id="smelt" glyph="熔" size={22} /> Smelt
                </div>
                <Chips game={game} gain essence={spareYield.essence} stones={spareYield.stones} mats={spareYield.materials} xp={spareXp} />
                <Button
                  variant={bulkConfirm === "smelt" ? "primary" : "ghost"}
                  size="sm"
                  block
                  className="mt-2"
                  onClick={() => {
                    if (bulkConfirm !== "smelt") return setBulkConfirm("smelt");
                    care.smelt(spareList.map((x) => x.uid));
                    setBulkConfirm(null);
                    strikeWith(`+${spareYield.essence} Essence`);
                  }}
                >
                  {bulkConfirm === "smelt" ? "Tap again to smelt" : `Smelt ${spareList.length}`}
                </Button>
              </div>
              {Object.keys(spareParts).length > 0 && (
                <div className="rounded-lg border border-[color:var(--thread)] p-2.5">
                  <div className="mb-1.5 flex items-center gap-2 text-[12.5px] font-bold text-ink">
                    <ArtSeal category="refine" id="breakdown" glyph="拆" size={22} /> Break down
                  </div>
                  <Chips game={game} gain mats={spareParts} xp={spareXp} />
                  <Button
                    variant={bulkConfirm === "breakdown" ? "primary" : "ghost"}
                    size="sm"
                    block
                    className="mt-2"
                    onClick={() => {
                      if (bulkConfirm !== "breakdown") return setBulkConfirm("breakdown");
                      care.breakDown(spareList.map((x) => x.uid));
                      setBulkConfirm(null);
                      strikeWith("Parts back");
                    }}
                  >
                    {bulkConfirm === "breakdown" ? "Tap again to break down" : `Break down ${spareList.length}`}
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </Panel>
    </div>
  );

  // ── Each art's own workbench ──
  function renderArt(id: ArtId): React.ReactNode {
    if (!g) return null;
    const line = (label: React.ReactNode, value: React.ReactNode) => (
      <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
        <span className="text-ink-3">{label}</span>
        <span className="font-semibold tabular-nums text-ink">{value}</span>
      </div>
    );
    switch (id) {
      case "temper": {
        if (g.temperLevel >= REFINE_TUNING.maxTemper) return <p className="text-[12.5px] text-ink-3">Tempered to the full +10</p>;
        const c = temperCostAt(game, g);
        const after = power({ ...g, temperLevel: g.temperLevel + 1 });
        return (
          <div className="space-y-2">
            {line("Temper", `+${g.temperLevel} → +${g.temperLevel + 1}`)}
            {line("Power", <>{formatNum(power(g))} → <span className="text-jade">{formatNum(after)}</span></>)}
            <Chips game={game} essence={c.essence} stones={c.stones} />
            <Button
              variant="gold"
              block
              fx="shimmer"
              disabled={!canTemper(game, g)}
              onClick={() => {
                care.temper(g.uid);
                strikeWith(`+${g.temperLevel + 1}`);
              }}
            >
              Temper
            </Button>
          </div>
        );
      }
      case "reforge": {
        if (!canReroll(g)) return <p className="text-[12.5px] text-ink-3">Common · no bonus stats</p>;
        const canHold = forgeLv >= REFINE_TUNING.holdAt;
        const cost = hold ? holdCost(g) : reforgeCost(g, "reroll");
        return (
          <div className="space-y-2">
            <ul className="space-y-1">
              {(g.affixes ?? []).map((a) => (
                <li key={a.stat} className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-semibold text-jade">{affixText(a.stat, a.value)}</span>
                  {canHold && (
                    <Chip selected={hold === a.stat} onClick={() => setHold((h) => (h === a.stat ? null : a.stat))}>
                      {hold === a.stat ? "Held" : "Hold"}
                    </Chip>
                  )}
                </li>
              ))}
              {(g.affixes ?? []).length === 0 && <li className="text-[12.5px] text-ink-3">No bonus stats yet</li>}
            </ul>
            {!canHold && <p className="text-[11.5px] text-ink-3">Hold a stat · Forge Lv.{REFINE_TUNING.holdAt}</p>}
            {costChips(game, cost)}
            <Button
              variant="gold"
              block
              disabled={!canAfford(game, cost)}
              onClick={() => {
                if (hold) care.rerollHolding(g.uid, hold);
                else care.reforge(g.uid, "reroll");
                strikeWith("New stats");
              }}
            >
              {hold ? `Re-forge · hold ${AFFIX_NAME[hold]}` : "Re-forge"}
            </Button>
          </div>
        );
      }
      case "raise": {
        const to = nextRarity(g);
        if (!to) return <p className="text-[12.5px] text-ink-3">At its highest grade</p>;
        const cost = reforgeCost(g, "upgrade");
        return (
          <div className="space-y-2">
            {line("Grade", <><span className="rarity-text" data-rarity={rarityKey(g.rarity)}>{g.rarity}</span> → <span className="rarity-text" data-rarity={rarityKey(to)}>{to}</span></>)}
            {to === "Immortal" && <p className="text-[11.5px] text-ink-3">Immortal · a named masterwork</p>}
            {costChips(game, cost)}
            <Button
              variant="gold"
              block
              fx="shimmer"
              disabled={!canAfford(game, cost)}
              onClick={() => {
                care.reforge(g.uid, "upgrade");
                strikeWith(to, ON_ANVIL[to]);
              }}
            >
              Raise to {to}
            </Button>
          </div>
        );
      }
      case "fuse": {
        const to = nextRarity(g);
        const matches = fuseMatches(game, g.uid).filter((u) => u !== g.uid);
        if (!to || fuseMatches(game, g.uid).length === 0)
          return <p className="text-[12.5px] text-ink-3">{g.locked ? "Kept pieces don't fuse" : worn.has(g.uid) ? "Worn · take it off first" : "This piece can't fuse"}</p>;
        const pieces = matches.map((u) => game.inventoryGear.find((x) => x.uid === u)!).filter(Boolean);
        const pick = [g.uid, ...partners].slice(0, 3);
        const made = pick.length === 3 ? fuseOutcome(game, pick) : null;
        return (
          <div className="space-y-2">
            <p className="text-[12.5px] text-ink-2">
              Three alike → one <span className="rarity-text font-semibold" data-rarity={rarityKey(to)}>{to}</span> · highest temper carries
            </p>
            {pieces.length === 0 ? (
              <p className="text-[12.5px] text-ink-3">No other {g.baseName ?? g.name} of {g.rarity} grade yet</p>
            ) : (
              <ul className="grid grid-cols-5 gap-2" aria-label="Pieces to fuse with">
                {pieces.map((x) => (
                  <li key={x.uid}>
                    <Tile
                      g={x}
                      size={52}
                      on={partners.includes(x.uid)}
                      onClick={() =>
                        setPartners((p) => (p.includes(x.uid) ? p.filter((u) => u !== x.uid) : [...p, x.uid].slice(-2)))
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
            {made && line("Makes", <span className="rarity-text" data-rarity={rarityKey(to)}>{made.name}{made.temperLevel ? ` +${made.temperLevel}` : ""} · {formatNum(power(made))} Power</span>)}
            <Button
              variant="gold"
              block
              fx="shimmer"
              disabled={!made}
              onClick={() => {
                care.fuse(pick);
                strikeWith(to, ON_ANVIL[to]);
                setPartners([]);
              }}
            >
              {pick.length < 3 ? `Choose ${3 - pick.length} more` : `Fuse 3 → ${to}`}
            </Button>
          </div>
        );
      }
      case "pass": {
        if (forgeLv < REFINE_TUNING.passAt)
          return <p className="text-[12.5px] text-ink-3">Needs Forge Lv.{REFINE_TUNING.passAt}</p>;
        const sources = passSources(game, g);
        const from = sources.find((x) => x.uid === passFrom) ?? null;
        const block = passBlocker(game, from ?? undefined, g);
        return (
          <div className="space-y-2">
            <p className="text-[12.5px] text-ink-2">Keeps {Math.round(REFINE_TUNING.passKeep * 100)}% of its temper · the old piece is used up</p>
            {sources.length === 0 ? (
              <p className="text-[12.5px] text-ink-3">None tempered above +{Math.ceil((g.temperLevel + 1) / REFINE_TUNING.passKeep)}</p>
            ) : (
              <ul className="grid grid-cols-5 gap-2" aria-label="Piece to fold in">
                {sources.map((x) => (
                  <li key={x.uid}>
                    <Tile g={x} size={52} on={x.uid === passFrom} onClick={() => setPassFrom(x.uid)} />
                  </li>
                ))}
              </ul>
            )}
            {from && (
              <>
                {line("Temper", `+${g.temperLevel} → +${passedTemper(from, g)}`)}
                {costChips(game, passCost(from, g))}
              </>
            )}
            <Button
              variant="gold"
              block
              disabled={Boolean(block)}
              onClick={() => {
                if (!from) return;
                care.passTemper(from.uid, g.uid);
                strikeWith(`+${passedTemper(from, g)}`);
                setPassFrom(null);
              }}
            >
              {from ? `Fold in ${from.name}` : "Choose a piece"}
            </Button>
          </div>
        );
      }
      case "smelt": {
        if (!canSmelt(game, g)) return <p className="text-[12.5px] text-ink-3">{g.locked ? "Kept pieces aren't smelted" : "Take it off to smelt it"}</p>;
        const y = smeltYield(g, forgeLv);
        return (
          <div className="space-y-2">
            <Chips game={game} gain essence={y.essence} stones={y.stones} mats={y.material ? { [y.material.key]: y.material.amount } : undefined} xp={smeltXpFor(game, [g])} />
            <Button
              variant={confirm ? "primary" : "ghost"}
              block
              onClick={() => {
                if (!confirm) return setConfirm(true);
                care.smelt([g.uid]);
                setConfirm(false);
                strikeWith(`+${y.essence} Essence`);
              }}
            >
              {confirm ? "Tap again to smelt" : "Smelt"}
            </Button>
          </div>
        );
      }
      case "breakdown": {
        if (!canBreakDown(game, g))
          return <p className="text-[12.5px] text-ink-3">{g.locked ? "Kept pieces stay whole" : worn.has(g.uid) ? "Take it off to break it down" : "Its blueprint used no materials"}</p>;
        return (
          <div className="space-y-2">
            <Chips game={game} gain mats={breakdownYield(g, forgeLv)} xp={smeltXpFor(game, [g])} />
            <Button
              variant={confirm ? "primary" : "ghost"}
              block
              onClick={() => {
                if (!confirm) return setConfirm(true);
                care.breakDown([g.uid]);
                setConfirm(false);
                strikeWith("Parts back");
              }}
            >
              {confirm ? "Tap again to break down" : "Break down"}
            </Button>
          </div>
        );
      }
    }
  }
};
