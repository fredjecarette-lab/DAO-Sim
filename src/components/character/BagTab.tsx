import { SKILL_PLACE } from "../skills/skillPlaces";
import { gearLore } from "../../data/martial/gearLore";
import { hasNewLore, type LoreKind } from "../../game/itemTally";
import { ItemLoreNotes } from "./ItemLoreNotes";
import { dishHeal } from "../../game/combatMath";
import { Toggle } from "../ui/Toggle";
import { formatNum } from "../../utils/formatNum";
import { LanternPanel } from "../skills/Lanterns";
import React, { useMemo, useRef, useState } from "react";
import { CROPS, PILLS } from "../../data/gameData";
import { RESOURCE_LIST, SCROLL_RECIPES } from "../../data/craftingData";
import type {
  EquipPos,
  CropKey,
  EquipSlot,
  GameState,
  GearInstance,
  GearRarity,
  JumpTarget,
  PillKey,
  ResourceDef,
  ScrollDef,
  ScrollKey,
} from "../../types/game";
import { Button, ChoicePicker, EmptyState, FilterChips, ItemHero, ItemIcon, ItemKind, Panel, ScrollHeader, Seal, Sheet, Stagger } from "../ui";
import { Portrait } from "../companions/shared";
import { SLOT_LABEL, gearStatLine, temperCost, wornByMap } from "./gear";
import { itemRarity } from "../../data/itemRarity";
import { canAfford, canReroll, nextRarity, reforgeCost } from "../../game/reforge";
import { RARITY_STYLE, RESOURCES } from "../../data/craftingData";
import { GATHERING_NODES } from "../../data/craftingData";
import { RARE_FIND } from "../../data/skills/nodes";
import { NEW_RESOURCE_DEFS } from "../../data/skills/items";
import { DISHES, DishDef } from "../../data/skills/recipes";
import { TOOLS, ToolDef, isOwnMake, toolSpeedOf } from "../../data/skills/tools";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { itemSellPrice } from "../../game/skillsEngine";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import type { GearCareActions } from "../../hooks/useSectActions";
import { canSmelt, fuseBase, fuseGroups, fuseMatches, fusePickFor, smeltYield, spareGear, totalYield } from "../../game/gearSmelt";

type BagFilter = "all" | "gear" | "pills" | "herbs" | "materials" | "scrolls" | "dishes";

// The satchel opens on one kind, the one you looked at last (owner, Dec 2026: “All”, 200-odd kinds, was a long
// scroll). Kept on this device only.
const BAG_FILTER_KEY = "fated-dao:bag-filter";
const BAG_FILTERS: BagFilter[] = ["gear", "pills", "herbs", "materials", "scrolls", "dishes", "all"];
const readBagFilter = (): BagFilter => {
  try {
    const v = localStorage.getItem(BAG_FILTER_KEY) as BagFilter | null;
    return v && BAG_FILTERS.includes(v) ? v : "gear";
  } catch {
    return "gear";
  }
};

type BagItem =
  | { kind: "gear"; key: string; name: string; count: 1; gear: GearInstance }
  | { kind: "pill"; key: PillKey; name: string; count: number; desc: string }
  | { kind: "herb"; key: CropKey; name: string; count: number; desc: string }
  | { kind: "seed"; key: CropKey; name: string; count: number; desc: string }
  | { kind: "material"; key: string; name: string; count: number; res: ResourceDef }
  | { kind: "scroll"; key: ScrollKey; name: string; count: number; def: ScrollDef }
  | { kind: "dish"; key: string; name: string; count: number; dish: DishDef }
  | { kind: "tool"; key: string; name: string; count: 1; tool: ToolDef };

const FILTER_OF: Record<BagItem["kind"], Exclude<BagFilter, "all">> = {
  gear: "gear",
  pill: "pills",
  herb: "herbs",
  seed: "herbs",
  material: "materials",
  scroll: "scrolls",
  dish: "dishes",
  tool: "gear",
};

/** Pills the hero can swallow directly from the bag. */
const SELF_USE_PILLS: PillKey[] = [
  "qiPill",
  "breakPill",
  "demonPill",
  "meridianPill",
  "tribulationPill",
  ...PILLS.filter((p) => p.effect).map((p) => p.key),
];

/** Where a material can be gathered (gathering locations that drop it). */
function gatherSourcesOf(key: string) {
  return GATHERING_NODES.filter(
    (n) =>
      n.primaryDrop.key === key ||
      n.bonusDrop?.key === key ||
      n.extraDrops?.some((d) => d.key === key) ||
      RARE_FIND[n.skill].key === key
  );
}

interface BagTabProps {
  game: GameState;
  onEquip: (slot: EquipPos, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onTemper: (uid: string) => void;
  /** Re-forge: new bonus stats, or one rarity step up (a late-game Spirit Stone sink). */
  onReforge?: (uid: string, mode: "reroll" | "upgrade") => void;
  /** Spare gear: smelt, fuse three alike, keep (game/gearSmelt.ts). */
  gearCare: GearCareActions;
  onConsumePill: (key: PillKey) => void;
  onUseScroll: (key: ScrollKey, companionId?: string) => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
  /** Phase 7: dishes and tools. */
  lifeActions?: LifeSkillActions;
  /** An item's newly opened lore notes were read (game/itemTally.ts markLoreSeen). */
  onLoreSeen?: (kind: LoreKind, id: string) => void;
}

function buildItems(game: GameState): BagItem[] {
  const worn = wornByMap(game);
  const gear = [...game.inventoryGear].sort(
    (a, b) => Number(worn.has(b.uid)) - Number(worn.has(a.uid)) || b.tier - a.tier
  );
  const items: BagItem[] = gear.map((g) => ({
    kind: "gear",
    key: g.uid,
    name: g.temperLevel > 0 ? `${g.name} +${g.temperLevel}` : g.name,
    count: 1,
    gear: g,
  }));
  PILLS.forEach((p) => {
    const n = game.pills[p.key] ?? 0;
    if (n > 0)
      items.push({
        kind: "pill",
        key: p.key,
        name: p.name,
        count: n,
        desc: p.desc,
      });
  });
  (Object.keys(CROPS) as CropKey[]).forEach((k) => {
    const n = game.herbs[k] ?? 0;
    if (n > 0)
      items.push({ kind: "herb", key: k, name: CROPS[k].name, count: n, desc: `${CROPS[k].desc} Uses: ${CROPS[k].uses}.` });
  });
  (Object.keys(CROPS) as CropKey[]).forEach((k) => {
    const n = game.seeds[k] ?? 0;
    if (n > 0)
      items.push({
        kind: "seed",
        key: k,
        name: `${CROPS[k].name} Seeds`,
        count: n,
        desc: `Grows ${CROPS[k].name}.`,
      });
  });
  RESOURCE_LIST.forEach((r) => {
    const n = game.resources?.[r.key] ?? 0;
    if (n > 0)
      items.push({ kind: "material", key: r.key, name: r.name, count: n, res: r });
  });
  DISHES.forEach((d) => {
    const n = game.lifeSkills?.dishes?.[d.id] ?? 0;
    if (n > 0) items.push({ kind: "dish", key: d.id, name: d.name, count: n, dish: d });
  });
  TOOLS.forEach((t) => {
    if (game.lifeSkills?.toolsOwned?.includes(t.id)) items.push({ kind: "tool", key: t.id, name: t.name, count: 1, tool: t });
  });
  SCROLL_RECIPES.forEach((s) => {
    const n = game.scrolls?.[s.key] ?? 0;
    if (n > 0) items.push({ kind: "scroll", key: s.key, name: s.name, count: n, def: s });
  });
  return items;
}

/** ItemIcon kind/key for a bag entry (art resolves through itemIllustrations.ts). */
const iconKind = (it: BagItem): ItemKind =>
  it.kind === "herb" ? "crop" : it.kind === "material" ? "resource" : it.kind;
const iconKey = (it: BagItem): string => (it.kind === "gear" ? it.gear.slot : it.key);
/** The item's lore entry (game/itemTally.ts), if its kind has one. */
const loreOf = (it: BagItem): { kind: LoreKind; id: string } | null =>
  it.kind === "gear"
    ? it.gear.recipeId
      ? { kind: "gear", id: it.gear.recipeId }
      : null
    : it.kind === "material"
    ? { kind: "resource", id: it.key }
    : it.kind === "herb"
    ? { kind: "crop", id: it.key }
    : it.kind === "pill" || it.kind === "scroll" || it.kind === "dish"
    ? { kind: it.kind, id: it.key }
    : null;

const MATERIAL_SOURCE: Record<ResourceDef["category"], { text: string; tab: JumpTarget; sub: string; cta: string }> = {
  Ore: { text: "the Spirit Vein mines", tab: "sect", sub: "gather", cta: "Go to the mines" },
  Timber: { text: "logging at the Spirit Vein", tab: "sect", sub: "gather", cta: "Go gathering" },
  Monster: { text: "beasts in the Secret Groves", tab: "expeditions", sub: "groves", cta: "Hunt in the Groves" },
  Arcane: { text: "gathering · groves · campaigns", tab: "sect", sub: "gather", cta: "Go gathering" },
  Herb: { text: "Herb Foraging", tab: SKILL_PLACE.foraging.tab, sub: SKILL_PLACE.foraging.sub, cta: "Go foraging" },
  Fish: { text: "Spirit Fishing", tab: SKILL_PLACE.fishing.tab, sub: SKILL_PLACE.fishing.sub, cta: "Go fishing" },
  Meat: { text: "Beast Trapping", tab: SKILL_PLACE.hunting.tab, sub: SKILL_PLACE.hunting.sub, cta: "Go trapping" },
  Treasure: { text: "gathering, rarely", tab: "character", sub: "life", cta: "Open Life Skills" },
};

/** Character › Bag: one grid of everything owned, with a detail sheet per item. */
export const BagTab: React.FC<BagTabProps> = ({
  game,
  onEquip,
  onEquipCompanion,
  onTemper,
  onReforge,
  gearCare,
  onConsumePill,
  onUseScroll,
  onJump,
  lifeActions,
  onLoreSeen,
}) => {
  const [pickedFilter, setPickedFilter] = useState<BagFilter>(readBagFilter);
  const setFilter = (f: BagFilter) => {
    setPickedFilter(f);
    try {
      localStorage.setItem(BAG_FILTER_KEY, f);
    } catch {
      /* private window: just not remembered */
    }
  };
  const [selKey, setSelKey] = useState<string | null>(null);
  const [confirmSmelt, setConfirmSmelt] = useState(false);
  const [smeltOpen, setSmeltOpen] = useState(false);
  const [companionPick, setCompanionPick] = useState("");

  const items = useMemo(() => buildItems(game), [game]);
  const worn = useMemo(() => wornByMap(game), [game]);
  const count = (f: Exclude<BagFilter, "all">) => items.filter((i) => FILTER_OF[i.kind] === f).length;
  // A kind you hold none of (yet) opens on the first one you do.
  const filter: BagFilter =
    pickedFilter === "all" || count(pickedFilter) > 0
      ? pickedFilter
      : BAG_FILTERS.find((f) => f !== "all" && count(f) > 0) ?? "all";
  const shown = filter === "all" ? items : items.filter((i) => FILTER_OF[i.kind] === filter);
  const selected = items.find((i) => `${i.kind}:${i.key}` === selKey) ?? null;
  // Keep showing the last item while the sheet animates closed.
  const lastSelected = useRef<BagItem | null>(null);
  if (selected) lastSelected.current = selected;
  const sheetItem = selected ?? lastSelected.current;
  const companions = game.companions.filter((c) => c.recruited && !c.staysInDomain);

  // The notes read before this opening, so the ones just opened can be marked as new in the sheet.
  const [loreReadAt, setLoreReadAt] = useState(0);
  const open = (i: BagItem) => {
    setSelKey(`${i.kind}:${i.key}`);
    const lore = loreOf(i);
    setLoreReadAt(lore ? game.itemLoreSeen?.[`${lore.kind}:${lore.id}`] ?? 0 : 0);
    if (lore && hasNewLore(game, lore.kind, lore.id)) onLoreSeen?.(lore.kind, lore.id);
    setConfirmSmelt(false);
    setCompanionPick(companions[0]?.id ?? "");
  };
  const close = () => setSelKey(null);
  const groups = useMemo(() => fuseGroups(game), [game]);
  const fuseMakes = groups.reduce((n, g) => n + Math.floor(g.count / 3), 0);
  const anySpare = useMemo(() => spareGear(game, "Earth").length > 0, [game]);
  const go = (tab: JumpTarget, sub?: string) => {
    close();
    onJump(tab, sub);
  };

  const renderDetail = (it: BagItem) => {
    switch (it.kind) {
      case "gear": {
        const g = it.gear;
        const holder = worn.get(g.uid);
        const mine = holder?.holder === "You";
        const cost = temperCost(g);
        const wornAt = (Object.entries(game.protagonistGear) as [EquipPos, string][]).find(([, u]) => u === g.uid)?.[0];
        const equipAt: EquipPos = g.slot === "ring" && game.protagonistGear.ring && !game.protagonistGear.ring2 ? "ring2" : g.slot;
        const companionCanWear = g.slot === "weapon" || g.slot === "armor" || g.slot === "treasure";
        const canTemper =
          g.temperLevel < 10 && (game.resources.refining_essence ?? 0) >= cost.essence && game.stones >= cost.stones;
        const lore = gearLore(g.recipeId);
        return (
          <>
            {lore && <p className="mb-2 text-[13px] italic leading-relaxed text-ink-2">{lore}</p>}
            {g.masterLore && (
              <div className="mb-2.5 rounded-md border border-gold/40 bg-gold/10 px-3 py-2">
                <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">Masterwork · {g.baseName}</div>
                <p className="mt-0.5 text-[12.5px] italic leading-snug text-ink-2">{g.masterLore}</p>
              </div>
            )}
            <p className="text-[12.5px] font-semibold text-jade">{gearStatLine(g)}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {holder ? `Worn by ${holder.holder}` : "Not worn"}
              {g.locked ? " · Kept" : ""} · Tempered +{g.temperLevel}/10 · Refining Essence{" "}
              {game.resources.refining_essence ?? 0}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {mine ? (
                <Button variant="ghost" size="sm" onClick={() => onEquip(wornAt ?? g.slot, null)}>
                  Unequip
                </Button>
              ) : (
                <Button variant="jade" size="sm" onClick={() => onEquip(equipAt, g.uid)}>
                  Equip
                </Button>
              )}
              <Button variant="gold" size="sm" disabled={!canTemper} onClick={() => onTemper(g.uid)}>
                {g.temperLevel >= 10 ? "Max temper" : `Temper · ${cost.essence}E ${cost.stones}◆`}
              </Button>
            </div>
            {onReforge && <ReforgePanel game={game} g={g} onReforge={onReforge} />}
            {companions.length > 0 && companionCanWear && (
              <div className="mt-2 flex items-start gap-2">
                <ChoicePicker
                  className="flex-1"
                  label="Companion to give this gear to"
                  value={companionPick}
                  onChange={setCompanionPick}
                  options={companions.map((c) => ({
                    value: c.id,
                    label: c.name,
                    icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                  }))}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-0.5"
                  disabled={!companionPick || holder?.companionId === companionPick}
                  onClick={() => onEquipCompanion(companionPick, g.slot, g.uid)}
                >
                  Give
                </Button>
              </div>
            )}
            <GearCare
              game={game}
              g={g}
              confirm={confirmSmelt}
              setConfirm={setConfirmSmelt}
              care={gearCare}
              onFused={(uid, to) => (to === "Immortal" ? close() : setSelKey(`gear:${uid}`))}
              onSmelted={close}
            />
            <p className="mt-2 text-[11.5px] text-ink-3">From the Artifact Forge · Secret Grove spoils</p>
          </>
        );
      }
      case "pill":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SELF_USE_PILLS.includes(it.key) ? (
                <Button variant="jade" size="sm" onClick={() => onConsumePill(it.key)}>
                  Use · {formatNum(it.count)} left
                </Button>
              ) : (
                <Button variant="quiet" size="sm" onClick={() => go("companions", "active")}>
                  Offer to a companion ›
                </Button>
              )}
              <Button variant="quiet" size="sm" onClick={() => go("sect", "alchemy")}>
                Brew more ›
              </Button>
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">From the Alchemy Hall · quests · campaigns</p>
          </>
        );
      case "herb":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="quiet" size="sm" className="-ml-3 mt-2" onClick={() => go("sect", "alchemy")}>
              Brew pills with it ›
            </Button>
            <p className="mt-2 text-[11.5px] text-ink-3">From the Spirit Garden</p>
          </>
        );
      case "seed":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="quiet" size="sm" className="-ml-3 mt-2" onClick={() => go("sect", "farm")}>
              Plant in the Spirit Garden ›
            </Button>
            <p className="mt-2 text-[11.5px] text-ink-3">From the seed shop · story rewards</p>
          </>
        );
      case "material": {
        const src =
          it.res.key === "refining_essence"
            ? { text: "smelted gear", tab: "character" as JumpTarget, sub: "bag", cta: "" }
            : MATERIAL_SOURCE[it.res.category];
        const nodes = gatherSourcesOf(it.key);
        const uses = NEW_RESOURCE_DEFS[it.key as keyof typeof NEW_RESOURCE_DEFS]?.uses ?? "Forging, scribing and Sect upgrades";
        const skill = nodes[0]?.skill;
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.res.desc}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {it.res.category} · Tier {it.res.tier} · Used for: {uses}
            </p>
            <p className="mt-1 text-[12px] text-ink-3">
              Shrine offering · sells for {itemSellPrice("resource", it.key)} stones each in cities
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="quiet" size="sm" onClick={() => go(SKILL_PLACE.rites.tab, SKILL_PLACE.rites.sub)}>
                Offer it ›
              </Button>
              {skill ? (
                <Button variant="quiet" size="sm" onClick={() => go(SKILL_PLACE[skill].tab, SKILL_PLACE[skill].sub)}>
                  Gather more ›
                </Button>
              ) : src.cta ? (
                <Button variant="quiet" size="sm" onClick={() => go(src.tab, src.sub)}>
                  {src.cta} ›
                </Button>
              ) : (
                <span />
              )}
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">
              From {nodes.length ? nodes.map((n) => `${n.name} (${SKILL_DEFS[n.skill].name})`).join(", ") : src.text}
            </p>
          </>
        );
      }
      case "dish": {
        const d = it.dish;
        const isProvision = game.lifeSkills?.provisionDishId === d.id;
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{d.desc}</p>
            <p className="mt-1 text-[12px] font-semibold text-jade">
              Heals {dishHeal(d)} in battle
              {d.effect?.buff ? ` · ${d.effect.buff.minutes}-min buff` : ""}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {d.effect ? (
                <Button variant="jade" size="sm" onClick={() => lifeActions?.eatDish(d.id)}>
                  Eat · {formatNum(it.count)} left
                </Button>
              ) : (
                <span />
              )}
              <Toggle
                on={isProvision}
                onChange={(on) => lifeActions?.setProvision(on ? d.id : null)}
                label="Hunting food"
                className="rounded-md border border-ink/12 px-3"
              />
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">From the Spirit Kitchen · sells for {d.sellPrice} stones</p>
          </>
        );
      }
      case "tool": {
        const t = it.tool;
        const equipped = game.lifeSkills?.equippedTools?.[t.skill] === t.id;
        return (
          <>
            <p className="text-[13px] italic leading-relaxed text-ink-2">{t.desc}</p>
            <p className="mt-1 text-[12.5px] font-semibold text-jade">
              +{Math.round(toolSpeedOf(game, t) * 100)}% speed
              {t.doubleChance ? ` · +${Math.round(t.doubleChance * 100)}% double drops` : ""} · wield at {SKILL_DEFS[t.skill].name} Lv.{t.reqSkill}
              {isOwnMake(game, t.id) ? " · forged" : " · bought"}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="jade" size="sm" disabled={equipped} onClick={() => lifeActions?.equipTool(t.id)}>
                {equipped ? "Equipped" : "Equip"}
              </Button>
              <Button variant="quiet" size="sm" onClick={() => go(SKILL_PLACE[t.skill].tab, SKILL_PLACE[t.skill].sub)}>
                {SKILL_DEFS[t.skill].name} ›
              </Button>
            </div>
          </>
        );
      }
      case "scroll": {
        const k = it.key;
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.def.desc}</p>
            {it.def.kind === "combat" ? (
              <p className="mt-2 text-[12px] text-ink-3">Used in battle, by itself or by you</p>
            ) : k === "companionManual" ? (
              <div className="mt-3 flex items-start gap-2">
                <ChoicePicker
                  className="flex-1"
                  label="Companion to receive the manual"
                  value={companionPick}
                  onChange={setCompanionPick}
                  options={companions.map((c) => ({
                    value: c.id,
                    label: c.name,
                    icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                  }))}
                />
                <Button variant="jade" size="sm" className="mt-0.5" disabled={!companionPick} onClick={() => onUseScroll(k, companionPick)}>
                  Bestow
                </Button>
              </div>
            ) : (
              <Button variant="jade" size="sm" block className="mt-3" onClick={() => onUseScroll(k)}>
                Use · {formatNum(it.count)} left
              </Button>
            )}
            <p className="mt-2 text-[11.5px] text-ink-3">From the Talisman Pavilion · story rewards</p>
          </>
        );
      }
    }
  };

  const kindLabel = (it: BagItem) =>
    it.kind === "gear"
      ? `${it.gear.rarity} ${SLOT_LABEL[it.gear.slot]} · Tier ${it.gear.tier}`
      : it.kind === "pill"
      ? "Pill"
      : it.kind === "herb"
      ? "Spirit herb"
      : it.kind === "seed"
      ? "Seed"
      : it.kind === "material"
      ? "Material"
      : it.kind === "dish"
      ? "Spirit dish"
      : it.kind === "tool"
      ? "Gathering tool"
      : "Scroll";

  return (
    <div className="space-y-4">
    {lifeActions && <LanternPanel game={game} onLight={lifeActions.lightLantern} />}
    <Panel animate>
      <ScrollHeader title="Satchel" meta={`${items.length} kinds`} />
      <FilterChips<BagFilter>
        label="Filter the satchel"
        value={filter}
        onChange={setFilter}
        options={[
          { id: "gear", label: "Gear", count: count("gear") },
          { id: "pills", label: "Pills", count: count("pills") },
          { id: "herbs", label: "Herbs", count: count("herbs") },
          { id: "materials", label: "Materials", count: count("materials") },
          { id: "scrolls", label: "Scrolls", count: count("scrolls") },
          { id: "dishes", label: "Dishes", count: count("dishes") },
          { id: "all", label: "All", count: items.length },
        ]}
      />
      {filter === "gear" && (fuseMakes > 0 || anySpare) && (
        <div className="mb-3 grid grid-cols-2 gap-2">
          {fuseMakes > 0 && (
            <Button variant="gold" size="sm" fx="shimmer" onClick={gearCare.fuseAll}>
              Fuse all · {fuseMakes}
            </Button>
          )}
          {anySpare && (
            <Button variant="ghost" size="sm" className={fuseMakes > 0 ? "" : "col-span-2"} onClick={() => setSmeltOpen(true)}>
              Smelt spares
            </Button>
          )}
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState
          glyph="囊"
          title="Nothing here yet"
          body="Gather, brew and forge in your Sect"
        />
      ) : (
        <Stagger key={filter} as="ul" className="grid grid-cols-4 gap-x-2 gap-y-3 min-[400px]:grid-cols-5">
          {shown.map((it) => {
            const isWorn = it.kind === "gear" && worn.has(it.gear.uid);
            const isKept = it.kind === "gear" && Boolean(it.gear.locked);
            const lore = loreOf(it);
            const newLore = Boolean(lore && hasNewLore(game, lore.kind, lore.id));
            return (
              <li key={`${it.kind}:${it.key}`} className="min-w-0">
                <button
                  type="button"
                  onClick={() => open(it)}
                  data-bag-item={it.kind}
                  aria-label={`${it.name}${it.count > 1 ? `, ${it.count}` : ""}${isWorn ? ", equipped" : ""}${isKept ? ", kept" : ""}${newLore ? ", new lore" : ""}`}
                  className="pressable relative block w-full text-center"
                >
                  {newLore && <span aria-hidden="true" className="lore-new-dot absolute -right-0.5 -top-0.5 z-[1] h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper" />}
                  <ItemIcon
                    kind={iconKind(it)}
                    itemKey={iconKey(it)}
                    artKey={it.kind === "gear" ? it.gear.recipeId : undefined}
                    rarity={it.kind === "gear" ? it.gear.rarity : undefined}
                    count={it.count}
                    marker={
                      isWorn || isKept ? (
                        <span className="flex flex-col gap-0.5">
                          {isWorn && <Seal glyph="裝" size={16} />}
                          {isKept && <Seal glyph="鎖" tone="ink" size={16} />}
                        </span>
                      ) : undefined
                    }
                  />
                  <span className="mt-1 line-clamp-3 text-[11px] font-medium leading-tight text-ink-2">{it.name}</span>
                </button>
              </li>
            );
          })}
        </Stagger>
      )}
    </Panel>

      <Sheet
        open={Boolean(selected)}
        onClose={close}
        title={sheetItem?.name ?? ""}
        subtitle={
          sheetItem ? (
            <>
              {/* The rarity named in its own colour, for everything but gear (gear says it in its label). */}
              {sheetItem.kind !== "gear" && itemRarity(iconKind(sheetItem), iconKey(sheetItem)) && (
                <span className="font-semibold" style={{ color: RARITY_STYLE[itemRarity(iconKind(sheetItem), iconKey(sheetItem))!].text }}>
                  {itemRarity(iconKind(sheetItem), iconKey(sheetItem))} ·{" "}
                </span>
              )}
              {kindLabel(sheetItem)}
            </>
          ) : undefined
        }
      >
        {sheetItem && (
          <ItemHero
            key={`${sheetItem.kind}:${sheetItem.key}`}
            kind={iconKind(sheetItem)}
            itemKey={iconKey(sheetItem)}
            artKey={sheetItem.kind === "gear" ? sheetItem.gear.recipeId : undefined}
            rarity={sheetItem.kind === "gear" ? sheetItem.gear.rarity : undefined}
            alt={sheetItem.name}
          />
        )}
        {sheetItem && renderDetail(sheetItem)}
        {sheetItem && loreOf(sheetItem) && <ItemLoreNotes game={game} lore={loreOf(sheetItem)!} readAt={loreReadAt} />}
      </Sheet>
      <SmeltSheet open={smeltOpen} onClose={() => setSmeltOpen(false)} game={game} fuseMakes={fuseMakes} care={gearCare} />
    </div>
  );
};

const fmtStones = (v: number) => formatNum(v);

/** Re-forging: new bonus stats for this piece, or one rarity step up. */
const ReforgePanel: React.FC<{ game: GameState; g: GearInstance; onReforge: (uid: string, mode: "reroll" | "upgrade") => void }> = ({
  game,
  g,
  onReforge,
}) => {
  const to = nextRarity(g);
  const reroll = canReroll(g) ? reforgeCost(g, "reroll") : null;
  const up = to ? reforgeCost(g, "upgrade") : null;
  if (!reroll && !up) return null;
  const costText = (c: ReturnType<typeof reforgeCost>) =>
    [`${fmtStones(c.stones)}◆`, `${c.essence} Essence`, c.material ? `${c.material.amount} ${RESOURCES[c.material.key]?.name ?? c.material.key} (have ${game.resources[c.material.key] ?? 0})` : ""]
      .filter(Boolean)
      .join(" · ");
  return (
    <div className="mt-3 rounded-md border border-[color:var(--thread)] bg-paper-4/70 p-2.5">
      <div className="text-[12px] font-bold text-ink">Re-forge</div>
      <p className="sleek-hide text-[11.5px] leading-snug text-ink-3">Melt and strike again: new bonus stats, or a finer grade</p>
      <div className="mt-2 space-y-1.5">
        {reroll && (
          <Button variant="ghost" size="sm" block disabled={!canAfford(game, reroll)} onClick={() => onReforge(g.uid, "reroll")}>
            <span className="flex w-full flex-col items-center leading-tight">
              <span>New bonus stats</span>
              <span className="text-[11px] font-normal text-ink-3">{costText(reroll)}</span>
            </span>
          </Button>
        )}
        {up && to && (
          <Button variant="gold" size="sm" block fx="shimmer" disabled={!canAfford(game, up)} onClick={() => onReforge(g.uid, "upgrade")}>
            <span className="flex w-full flex-col items-center leading-tight">
              <span>Raise to {to}</span>
              <span className="text-[11px] font-normal opacity-80">{costText(up)}</span>
            </span>
          </Button>
        )}
      </div>
    </div>
  );
};

const resName = (k: string) => RESOURCES[k as keyof typeof RESOURCES]?.name ?? k;

/** A piece's own care: fuse three alike, keep it, or smelt it (tap twice). */
const GearCare: React.FC<{
  game: GameState;
  g: GearInstance;
  confirm: boolean;
  setConfirm: (v: boolean) => void;
  care: GearCareActions;
  onFused: (uid: string, to: GearRarity) => void;
  onSmelted: () => void;
}> = ({ game, g, confirm, setConfirm, care, onFused, onSmelted }) => {
  const smeltable = canSmelt(game, g);
  const y = smeltYield(g);
  const matches = fuseMatches(game, g.uid);
  const to = nextRarity(g);
  const pick = fusePickFor(game, g.uid);
  const yieldText = [
    `+${y.essence} Essence`,
    y.material ? `+${y.material.amount} ${resName(y.material.key)}` : "",
    y.stones ? `+${fmtStones(y.stones)}◆` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <>
      {pick.length === 3 && to && (
        <Button
          variant="gold"
          size="sm"
          block
          fx="shimmer"
          className="mt-2"
          onClick={() => {
            const base = fuseBase(game, pick);
            care.fuse(pick);
            if (base) onFused(base.uid, to);
          }}
        >
          <span className="flex w-full flex-col items-center leading-tight">
            <span>Fuse 3 → {to}</span>
            <span className="text-[11px] font-normal opacity-80">3 of {matches.length} alike</span>
          </span>
        </Button>
      )}
      <div className="mt-2 flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="shrink-0"
          aria-pressed={Boolean(g.locked)}
          onClick={() => {
            setConfirm(false);
            care.toggleLock(g.uid);
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Seal glyph="鎖" tone={g.locked ? "ink" : "muted"} size={18} className={g.locked ? undefined : "opacity-60"} />
            {g.locked ? "Kept" : "Keep"}
          </span>
        </Button>
        {smeltable && (
          <Button
            variant={confirm ? "primary" : "ghost"}
            size="sm"
            className="min-w-0 flex-1"
            onClick={() => {
              if (!confirm) return setConfirm(true);
              care.smelt([g.uid]);
              onSmelted();
            }}
          >
            <span className="flex w-full flex-col items-center leading-tight">
              <span>{confirm ? "Tap again to smelt" : "Smelt"}</span>
              <span className="text-[11px] font-normal opacity-80">{yieldText}</span>
            </span>
          </Button>
        )}
      </div>
    </>
  );
};

/** Yield as small chips: essence, creature materials, stones. */
const YieldChips: React.FC<{ y: ReturnType<typeof totalYield> }> = ({ y }) => {
  const chip = "inline-flex items-center gap-1 rounded-full border border-ink/15 bg-paper-4/60 py-0.5 pl-1 pr-2.5 text-[12px] font-semibold tabular-nums text-ink-2";
  return (
    <div className="flex flex-wrap gap-1.5">
      <span className={chip} title="Refining Essence">
        <ItemIcon kind="resource" itemKey="refining_essence" size={22} />+{y.essence}
      </span>
      {Object.entries(y.materials).map(([k, n]) => (
        <span key={k} className={chip} title={resName(k)}>
          <ItemIcon kind="resource" itemKey={k} size={22} />+{n} {resName(k)}
        </span>
      ))}
      {y.stones > 0 && <span className={`${chip} pl-2.5`}>+{fmtStones(y.stones)}◆</span>}
    </div>
  );
};

const SMELT_UPTO_KEY = "fated-dao:smelt-upto";
const SMELT_GRADES: GearRarity[] = ["Common", "Spirit", "Earth"];
const readUpTo = (): GearRarity => {
  try {
    const v = localStorage.getItem(SMELT_UPTO_KEY) as GearRarity | null;
    return v && SMELT_GRADES.includes(v) ? v : "Common";
  } catch {
    return "Common";
  }
};
const PREVIEW_MAX = 30;

/** Smelt spares: every spare up to a grade at once (the best of each slot, worn and kept pieces stay). */
const SmeltSheet: React.FC<{ open: boolean; onClose: () => void; game: GameState; fuseMakes: number; care: GearCareActions }> = ({
  open,
  onClose,
  game,
  fuseMakes,
  care,
}) => {
  const [upTo, setUpToState] = useState<GearRarity>(readUpTo);
  const setUpTo = (r: GearRarity) => {
    setUpToState(r);
    try {
      localStorage.setItem(SMELT_UPTO_KEY, r);
    } catch {
      /* private window: just not remembered */
    }
  };
  const lists = useMemo(
    () => (open ? Object.fromEntries(SMELT_GRADES.map((r) => [r, spareGear(game, r)])) : {}) as Partial<Record<GearRarity, GearInstance[]>>,
    [open, game]
  );
  const list = lists[upTo] ?? [];
  const y = totalYield(list);
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Smelt spares"
      subtitle="Best per slot, worn and kept stay"
      footer={
        <Button
          variant="primary"
          block
          disabled={list.length === 0}
          onClick={() => {
            care.smelt(list.map((g) => g.uid));
            onClose();
          }}
        >
          Smelt {list.length}
        </Button>
      }
    >
      <FilterChips<GearRarity>
        label="Highest grade to smelt"
        value={upTo}
        onChange={setUpTo}
        options={SMELT_GRADES.map((r) => ({ id: r, label: `Up to ${r}`, count: lists[r]?.length ?? 0 }))}
      />
      {fuseMakes > 0 && (
        <Button variant="gold" size="sm" block className="mb-3" onClick={care.fuseAll}>
          Fuse first · {fuseMakes}
        </Button>
      )}
      {list.length === 0 ? (
        <p className="text-[12.5px] text-ink-3">Nothing spare at this grade</p>
      ) : (
        <>
          <YieldChips y={y} />
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Pieces to smelt">
            {list.slice(0, PREVIEW_MAX).map((g) => (
              <li key={g.uid} title={g.name}>
                <ItemIcon kind="gear" itemKey={g.slot} artKey={g.recipeId} rarity={g.rarity} size={36} />
              </li>
            ))}
            {list.length > PREVIEW_MAX && (
              <li className="flex h-9 items-center px-1 text-[12px] font-semibold text-ink-3">+{list.length - PREVIEW_MAX}</li>
            )}
          </ul>
        </>
      )}
    </Sheet>
  );
};
