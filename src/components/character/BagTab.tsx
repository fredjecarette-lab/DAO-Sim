import { SKILL_PLACE } from "../skills/skillPlaces";
import { gearArtKey } from "../../game/gearArt";
import { gearLore } from "../../data/martial/gearLore";
import { hasNewLore, type LoreKind } from "../../game/itemTally";
import { ItemLoreNotes } from "./ItemLoreNotes";
import { dishHeal } from "../../game/combatMath";
import { Toggle } from "../ui/Toggle";
import { formatNum } from "../../utils/formatNum";
import { LanternPanel } from "../skills/Lanterns";
import React, { useEffect, useMemo, useRef, useState } from "react";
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
  ResourceKey,
  ScrollDef,
  ScrollKey,
} from "../../types/game";
import { Button, ChoicePicker, EmptyState, FilterChips, ItemHero, ItemIcon, ItemKind, Panel, ScrollHeader, Seal, Sheet, cx } from "../ui";
import { Portrait } from "../companions/shared";
import { SLOT_LABEL, affixLine, gearStatLine, rarityKey, wornByMap } from "./gear";
import { itemRarity } from "../../data/itemRarity";
import { RESOURCES, getEffectiveGearStats } from "../../data/craftingData";
import { SourceList } from "../shell/SourceList";
import { pieceSources, whereToFind, type ItemSource, type SourceKind } from "../../data/itemSources";
import { NEW_RESOURCE_DEFS } from "../../data/skills/items";
import { DISHES, DishDef } from "../../data/skills/recipes";
import { TOOLS, ToolDef, isOwnMake, toolSpeedOf } from "../../data/skills/tools";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { itemSellPrice } from "../../game/skillsEngine";
import { requestJump } from "../../utils/windowNav";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import type { GearCareActions } from "../../hooks/useSectActions";
import { canSmelt, duplicateGear, forgeLevelOf, fuseGroups, fuseMatches, smeltXpFor, spareGear, totalYield } from "../../game/gearSmelt";
import { focusRefine } from "../forge/refineFocus";
import { usedInNumber } from "../../game/consumables";
import { buffLine } from "../../data/consumableText";
import { BuffUi, KeepUpButton, keepUpShown } from "../skills/buffUi";
import type { BuffSource } from "../../types/skills";

type BagFilter = "all" | "gear" | "tools" | "pills" | "herbs" | "materials" | "scrolls" | "dishes";

// The bag opens on one kind, the one you looked at last (owner, Dec 2026: “All”, 200-odd kinds, was a long
// scroll). Kept on this device only.
const BAG_FILTER_KEY = "fated-dao:bag-filter";
const BAG_FILTERS: BagFilter[] = ["gear", "tools", "pills", "herbs", "materials", "scrolls", "dishes", "all"];
const readBagFilter = (): BagFilter => {
  try {
    const v = localStorage.getItem(BAG_FILTER_KEY) as BagFilter | null;
    return v && BAG_FILTERS.includes(v) ? v : "gear";
  } catch {
    return "gear";
  }
};

type BagItem =
  /** Gear: one tile per piece, or per stack of alike free pieces (same blueprint, grade and temper; `uids` best first). */
  | { kind: "gear"; key: string; name: string; count: number; gear: GearInstance; uids: string[] }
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
  tool: "tools",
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

const RANK: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"];
const SLOT_ORDER: EquipSlot[] = ["weapon", "offhand", "head", "treasure", "armor", "cape", "hands", "belt", "legs", "feet", "ring"];
type GearSort = "best" | "new" | "grade" | "slot";
const SORT_LABEL: Record<GearSort, string> = { best: "Strongest", new: "Newest", grade: "Grade", slot: "Slot" };
/** Grades "Smelt duplicates" can reach (finer pieces are worth a look first). */
const SMELT_CAPS: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven"];
/** Tiles drawn at first; more as you scroll (a full bag is hundreds). */
const CHUNK = 60;
/** Only the first rows fade in; a long grid appears at once. */
const STAGGERED = 10;

interface BagTabProps {
  game: GameState;
  onEquip: (slot: EquipPos, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  /** Keep a piece (game/gearSmelt.ts); the rest of a piece's care is at the Forge's Refinery (forge/RefinePanel.tsx). */
  gearCare: GearCareActions;
  onConsumePill: (key: PillKey, count?: number) => void;
  onUseScroll: (key: ScrollKey, companionId?: string, count?: number) => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
  /** Phase 7: dishes and tools. */
  lifeActions?: LifeSkillActions;
  /** An item's newly opened lore notes were read (game/itemTally.ts markLoreSeen). */
  onLoreSeen?: (kind: LoreKind, id: string) => void;
}

const powerOf = (g: GearInstance) => getEffectiveGearStats(g).power;
const isSpecialPiece = (g: GearInstance) => Boolean(g.legendary || g.masterLore || g.rarity === "Legendary");

/** Alike free pieces share a tile: same blueprint, grade and temper, none worn, kept or one of a kind. */
function stackGear(gear: GearInstance[], worn: Map<string, unknown>): BagItem[] {
  const stacks = new Map<string, GearInstance[]>();
  const out: (BagItem & { kind: "gear" })[] = [];
  for (const g of gear) {
    if (worn.has(g.uid) || g.locked || isSpecialPiece(g)) {
      out.push({ kind: "gear", key: g.uid, name: g.temperLevel > 0 ? `${g.name} +${g.temperLevel}` : g.name, count: 1, gear: g, uids: [g.uid] });
      continue;
    }
    const k = `${g.recipeId}|${g.rarity}|${g.temperLevel}`;
    const list = stacks.get(k);
    if (list) list.push(g);
    else stacks.set(k, [g]);
  }
  stacks.forEach((list, k) => {
    const sorted = list.length > 1 ? [...list].sort((a, b) => powerOf(b) - powerOf(a)) : list;
    const g = sorted[0];
    out.push({
      kind: "gear",
      key: list.length > 1 ? `stack:${k}` : g.uid,
      name: g.temperLevel > 0 ? `${g.name} +${g.temperLevel}` : g.name,
      count: list.length,
      gear: g,
      uids: sorted.map((x) => x.uid),
    });
  });
  return out;
}

function sortGear(items: (BagItem & { kind: "gear" })[], worn: Map<string, unknown>, by: GearSort) {
  const rank = (g: GearInstance) => RANK.indexOf(g.rarity);
  return [...items].sort((a, b) => {
    const wa = Number(worn.has(a.gear.uid));
    const wb = Number(worn.has(b.gear.uid));
    if (by === "best") return wb - wa || powerOf(b.gear) - powerOf(a.gear);
    if (by === "new") return b.gear.createdAt - a.gear.createdAt;
    if (by === "grade") return rank(b.gear) - rank(a.gear) || powerOf(b.gear) - powerOf(a.gear);
    return SLOT_ORDER.indexOf(a.gear.slot) - SLOT_ORDER.indexOf(b.gear.slot) || powerOf(b.gear) - powerOf(a.gear);
  });
}

function buildItems(game: GameState, worn: Map<string, unknown>): BagItem[] {
  const items: BagItem[] = stackGear(game.inventoryGear, worn);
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
/** Where it comes from (data/itemSources.ts), the same rows as the item sheet. */
const sourcesOf = (it: BagItem): ItemSource[] =>
  it.kind === "gear" ? pieceSources(it.gear) : whereToFind((it.kind === "herb" ? "crop" : it.kind === "material" ? "resource" : it.kind) as SourceKind, it.key);
const selKeyOf = (it: BagItem) => (it.kind === "gear" ? `gear:${it.uids[0]}` : `${it.kind}:${it.key}`);

/** One tile of the grid, as drawn (plain values, so the grid redraws only when one of them changes). */
interface Tile {
  id: string;
  it: BagItem;
  worn: boolean;
  kept: boolean;
  newLore: boolean;
}

/** The grid: drawn in chunks as you scroll, its first rows fading in. Memoised on what it shows (`sig`), so the
 *  game's tick doesn't redraw hundreds of tiles. */
const BagGrid = React.memo(
  function BagGrid({ tiles, onOpen }: { tiles: Tile[]; sig: string; onOpen: (it: BagItem) => void }) {
    const [limit, setLimit] = useState(CHUNK);
    const more = useRef<HTMLDivElement>(null);
    const hasMore = tiles.length > limit;
    useEffect(() => {
      const el = more.current;
      if (!el || !hasMore || typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setLimit((n) => n + CHUNK), { rootMargin: "600px 0px" });
      io.observe(el);
      return () => io.disconnect();
    }, [hasMore, limit]);
    return (
      <>
        <ul className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5">
          {tiles.slice(0, limit).map(({ id, it, worn, kept, newLore }, i) => (
            <li key={id} className={cx("min-w-0", i < STAGGERED && "anim-stagger")} style={i < STAGGERED ? ({ "--i": i } as React.CSSProperties) : undefined}>
              <button
                type="button"
                onClick={() => onOpen(it)}
                data-bag-item={it.kind}
                aria-label={`${it.name}${it.count > 1 ? `, ${it.count}` : ""}${worn ? ", equipped" : ""}${kept ? ", kept" : ""}${newLore ? ", new lore" : ""}`}
                className="pressable relative block w-full text-center"
              >
                {newLore && <span aria-hidden="true" className="lore-new-dot absolute -right-0.5 -top-0.5 z-[1] h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper" />}
                <ItemIcon
                  kind={iconKind(it)}
                  itemKey={iconKey(it)}
                  artKey={it.kind === "gear" ? gearArtKey(it.gear) : undefined}
                  rarity={it.kind === "gear" ? it.gear.rarity : undefined}
                  count={it.count}
                  marker={
                    worn || kept ? (
                      <span className="flex flex-col gap-0.5">
                        {worn && <Seal glyph="裝" size={16} />}
                        {kept && <Seal glyph="鎖" tone="ink" size={16} />}
                      </span>
                    ) : undefined
                  }
                />
              </button>
            </li>
          ))}
        </ul>
        {hasMore && (
          <div ref={more} className="mt-3">
            <Button variant="quiet" size="sm" block onClick={() => setLimit((n) => n + CHUNK)}>
              Show more · {formatNum(tiles.length - limit)}
            </Button>
          </div>
        )}
      </>
    );
  },
  (a, b) => a.sig === b.sig
);

/** Character › Bag: one grid of everything owned, with a detail sheet per item. */
export const BagTab: React.FC<BagTabProps> = ({
  game,
  onEquip,
  onEquipCompanion,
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
  const [slotPick, setSlotPick] = useState<EquipSlot | "all">("all");
  const [gradePick, setGradePick] = useState<GearRarity | "all">("all");
  const [sortBy, setSortBy] = useState<GearSort>("best");
  const [selKey, setSelKey] = useState<string | null>(null);
  const [companionPick, setCompanionPick] = useState("");
  const [smeltOpen, setSmeltOpen] = useState(false);
  const [smeltCap, setSmeltCap] = useState<GearRarity>("Common");

  // Built from the parts of the state the bag shows, not on every tick.
  const worn = useMemo(() => wornByMap(game), [game.protagonistGear, game.companionGear, game.companions]); // eslint-disable-line react-hooks/exhaustive-deps
  const items = useMemo(
    () => buildItems(game, worn),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [worn, game.inventoryGear, game.pills, game.herbs, game.seeds, game.resources, game.lifeSkills?.dishes, game.lifeSkills?.toolsOwned, game.scrolls]
  );
  const countOf = useMemo(() => {
    const n: Partial<Record<BagFilter, number>> = { all: items.length };
    for (const i of items) n[FILTER_OF[i.kind]] = (n[FILTER_OF[i.kind]] ?? 0) + 1;
    return n;
  }, [items]);
  const count = (f: BagFilter) => countOf[f] ?? 0;
  const materialsWorth = useMemo(
    () => Object.entries(game.resources).reduce((sum, [k, n]) => sum + (n ?? 0) * itemSellPrice("resource", k), 0),
    [game.resources]
  );
  // A kind you hold none of (yet) opens on the first one you do.
  const filter: BagFilter =
    pickedFilter === "all" || count(pickedFilter) > 0
      ? pickedFilter
      : BAG_FILTERS.find((f) => f !== "all" && count(f) > 0) ?? "all";

  const shown = useMemo(() => {
    if (filter !== "gear") return filter === "all" ? items : items.filter((i) => FILTER_OF[i.kind] === filter);
    const gear = items.filter(
      (i): i is BagItem & { kind: "gear" } =>
        i.kind === "gear" && (slotPick === "all" || i.gear.slot === slotPick) && (gradePick === "all" || i.gear.rarity === gradePick)
    );
    return sortGear(gear, worn, sortBy);
  }, [items, filter, slotPick, gradePick, sortBy, worn]);

  // The tiles as drawn: one "new lore" dot per blueprint or item (its first tile), not on every copy.
  const tiles = useMemo<Tile[]>(() => {
    const dotted = new Set<string>();
    return shown.map((it) => {
      const lore = loreOf(it);
      const lk = lore ? `${lore.kind}:${lore.id}` : "";
      const newLore = Boolean(lore && !dotted.has(lk) && hasNewLore(game, lore.kind, lore.id));
      if (newLore) dotted.add(lk);
      return {
        id: `${it.kind}:${it.key}`,
        it,
        worn: it.kind === "gear" && worn.has(it.gear.uid),
        kept: it.kind === "gear" && Boolean(it.gear.locked),
        newLore,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, worn, game.itemLoreSeen, game.itemTally]);
  const sig = useMemo(
    () =>
      `${filter}|${tiles
        .map((t) => `${t.id}:${t.it.count}:${+t.worn}${+t.kept}${+t.newLore}${t.it.kind === "gear" ? `:${t.it.gear.rarity}:${t.it.gear.temperLevel}:${gearArtKey(t.it.gear)}` : ""}`)
        .join(",")}`,
    [filter, tiles]
  );

  // The open item: gear by the piece (so a copy picked from a stack, or one just put on, stays open), the rest by key.
  const selUid = selKey?.startsWith("gear:") ? selKey.slice(5) : null;
  const selected = selUid
    ? (() => {
        const stack = items.find((i) => i.kind === "gear" && i.uids.includes(selUid)) as (BagItem & { kind: "gear" }) | undefined;
        const piece = game.inventoryGear.find((g) => g.uid === selUid);
        return stack && piece ? { ...stack, gear: piece } : null;
      })()
    : items.find((i) => `${i.kind}:${i.key}` === selKey) ?? null;
  // Keep showing the last item while the sheet animates closed.
  const lastSelected = useRef<BagItem | null>(null);
  if (selected) lastSelected.current = selected;
  const sheetItem = selected ?? lastSelected.current;
  const companions = game.companions.filter((c) => c.recruited && !c.staysInDomain);

  // The notes read before this opening, so the ones just opened can be marked as new in the sheet.
  const [loreReadAt, setLoreReadAt] = useState(0);
  const live = useRef({ game, onLoreSeen, companions });
  live.current = { game, onLoreSeen, companions };
  const open = (i: BagItem) => {
    const { game: g, onLoreSeen: seen, companions: cs } = live.current;
    setSelKey(selKeyOf(i));
    const lore = loreOf(i);
    setLoreReadAt(lore ? g.itemLoreSeen?.[`${lore.kind}:${lore.id}`] ?? 0 : 0);
    if (lore && hasNewLore(g, lore.kind, lore.id)) seen?.(lore.kind, lore.id);
    setCompanionPick(cs[0]?.id ?? "");
  };
  // One function for the life of the tab, so the memoised grid never redraws for it.
  const openRef = useRef(open);
  openRef.current = open;
  const onOpenTile = useRef((i: BagItem) => openRef.current(i)).current;
  const close = () => setSelKey(null);
  const groups = useMemo(() => fuseGroups(game), [game.inventoryGear, worn]); // eslint-disable-line react-hooks/exhaustive-deps
  const fuseMakes = groups.reduce((n, g) => n + Math.floor(g.count / 3), 0);
  const anySpare = useMemo(() => spareGear(game, "Earth").length > 0, [game.inventoryGear, worn]); // eslint-disable-line react-hooks/exhaustive-deps
  // Copies no better than one that stays, by the grade they may reach (game/gearSmelt.ts duplicateGear).
  const dupes = useMemo(
    () => Object.fromEntries(SMELT_CAPS.map((r) => [r, duplicateGear(game, r)])) as Record<GearRarity, GearInstance[]>,
    [game.inventoryGear, worn] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const smeltList = dupes[smeltCap] ?? [];
  const anyDupes = SMELT_CAPS.some((r) => dupes[r].length > 0);
  // Everything done to a piece after it is made happens at the Forge's Refinery.
  const toRefinery = (uid?: string) => {
    if (uid) focusRefine(uid);
    go("sect", "forge:refine");
  };
  const go = (tab: JumpTarget, sub?: string) => {
    close();
    onJump(tab, sub);
  };

  const sources = (it: BagItem) => (
    <div className="mt-4">
      <SourceList sources={sourcesOf(it)} onGo={close} />
    </div>
  );

  // The Keep up switch of a timed dish, pill or talisman (skills/buffUi.tsx), across the sheet's two columns.
  const keepUp = (source: BuffSource, id: string) =>
    lifeActions && keepUpShown(game, source, id) ? (
      <BuffUi.Provider value={{ game, setKeepUp: lifeActions.setKeepUp }}>
        <KeepUpButton source={source} itemId={id} solid className="col-span-2" />
      </BuffUi.Provider>
    ) : null;
  const renderDetail = (it: BagItem) => {
    switch (it.kind) {
      case "gear": {
        const g = it.gear;
        const holder = worn.get(g.uid);
        const mine = holder?.holder === "You";
        const wornAt = (Object.entries(game.protagonistGear) as [EquipPos, string][]).find(([, u]) => u === g.uid)?.[0];
        const equipAt: EquipPos = g.slot === "ring" && game.protagonistGear.ring && !game.protagonistGear.ring2 ? "ring2" : g.slot;
        const companionCanWear = g.slot === "weapon" || g.slot === "armor" || g.slot === "treasure";
        const fuseReady = fuseMatches(game, g.uid).length >= 3;
        const refineHint = [
          fuseReady ? "Fuse ready" : "",
          g.temperLevel < 10 ? `Temper +${g.temperLevel}/10` : "Tempered +10",
          canSmelt(game, g) ? "Smelt" : "",
        ].filter(Boolean).join(" · ");
        // A masterwork tells its own story in place of its blueprint's.
        const lore = g.masterLore ? null : gearLore(g.recipeId);
        const copies = it.uids.length > 1 ? it.uids.map((u) => game.inventoryGear.find((x) => x.uid === u)).filter(Boolean) as GearInstance[] : [];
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
              {g.locked ? " · Kept" : ""} · Tempered +{g.temperLevel}/10
            </p>
            {/* A stack: each copy by its rolled bonus, strongest first; the one picked is the one acted on. */}
            {copies.length > 1 && (
              <div className="mt-3">
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Copies · {copies.length}</p>
                {/* Copies all alike need no picking (fourteen chips reading “36 Power”): the count says it. */}
                <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Copy">
                  {(new Set(copies.map((c) => affixLine(c) || `${formatNum(powerOf(c))} Power`)).size > 1 ? copies : []).map((c) => {
                    const on = c.uid === g.uid;
                    return (
                      <button
                        key={c.uid}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setSelKey(`gear:${c.uid}`)}
                        className={cx(
                          "pressable tap-40 min-h-[32px] rounded-full border px-2.5 text-[11.5px] font-semibold tabular-nums",
                          on ? "border-gold/70 bg-gold/15 text-ink" : "border-ink-2/20 bg-paper-4 text-ink-2"
                        )}
                      >
                        {affixLine(c) || `${formatNum(powerOf(c))} Power`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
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
              <Button
                variant="ghost"
                size="sm"
                aria-pressed={Boolean(g.locked)}
                onClick={() => gearCare.toggleLock(g.uid)}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Seal glyph="鎖" tone={g.locked ? "ink" : "muted"} size={18} className={g.locked ? undefined : "opacity-60"} />
                  {g.locked ? "Kept" : "Keep"}
                </span>
              </Button>
            </div>
            <Button variant="gold" size="sm" block fx={fuseReady ? "shimmer" : undefined} className="mt-2" onClick={() => toRefinery(g.uid)}>
              <span className="flex w-full flex-col items-center leading-tight">
                <span>Refine ›</span>
                <span className="text-[11px] font-normal opacity-80">{refineHint}</span>
              </span>
            </Button>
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
            {sources(it)}
          </>
        );
      }
      case "pill":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SELF_USE_PILLS.includes(it.key) ? (
                <>
                  <Button variant="jade" size="sm" onClick={() => onConsumePill(it.key)}>
                    Use · {formatNum(it.count)} left
                  </Button>
                  {/* Several at once (it stops when nothing more would come of it), or a timed pill kept up. */}
                  {usedInNumber("pill", it.key) && it.count > 1 && (
                    <Button variant="quiet" size="sm" onClick={() => onConsumePill(it.key, it.count)}>
                      Use all
                    </Button>
                  )}
                  {keepUp("pill", it.key)}
                </>
              ) : (
                <Button variant="quiet" size="sm" onClick={() => go("companions", "active")}>
                  Gift ›
                </Button>
              )}
              <Button variant="quiet" size="sm" onClick={() => go("sect", "alchemy")}>
                Brew more ›
              </Button>
            </div>
            {sources(it)}
          </>
        );
      case "herb":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="quiet" size="sm" className="-ml-3 mt-2" onClick={() => go("sect", "alchemy")}>
              Brew ›
            </Button>
            {sources(it)}
          </>
        );
      case "seed":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="quiet" size="sm" className="-ml-3 mt-2" onClick={() => go("sect", "farm")}>
              Plant ›
            </Button>
            {sources(it)}
          </>
        );
      case "material": {
        const uses = NEW_RESOURCE_DEFS[it.key as keyof typeof NEW_RESOURCE_DEFS]?.uses ?? "Forging, scribing and Sect upgrades";
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.res.desc}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {it.res.category} · Tier {it.res.tier} · Used for: {uses}
            </p>
            <p className="mt-1 text-[12px] text-ink-3">
              Shrine offering · sells for {itemSellPrice("resource", it.key)} stones each in cities
            </p>
            <Button variant="quiet" size="sm" block className="mt-3" onClick={() => go(SKILL_PLACE.rites.tab, SKILL_PLACE.rites.sub)}>
              Offer it ›
            </Button>
            {sources(it)}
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
              {d.effect?.buff ? ` · ${buffLine(d.effect)}` : ""}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {d.effect && (
                <Button variant="jade" size="sm" onClick={() => lifeActions?.eatDish(d.id)}>
                  Eat · {formatNum(it.count)} left
                </Button>
              )}
              {keepUp("dish", d.id)}
              <Toggle
                on={isProvision}
                onChange={(on) => lifeActions?.setProvision(on ? d.id : null)}
                label="Hunting food"
                className={cx("rounded-md border border-ink/12 px-3", !d.effect && "col-span-2")}
              />
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">Sells for {d.sellPrice} stones</p>
            {sources(it)}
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
            {sources(it)}
          </>
        );
      }
      case "scroll": {
        const k = it.key;
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.def.desc}</p>
            {it.def.kind === "combat" ? (
              <p className="mt-2 text-[12px] text-ink-3">Used in battle · by itself or by hand</p>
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
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="jade" size="sm" className={cx(!(usedInNumber("scroll", k) && it.count > 1) && !keepUpShown(game, "scroll", k) && "col-span-2")} onClick={() => onUseScroll(k)}>
                  Use · {formatNum(it.count)} left
                </Button>
                {usedInNumber("scroll", k) && it.count > 1 && (
                  <Button variant="quiet" size="sm" onClick={() => onUseScroll(k, undefined, it.count)}>
                    Use all
                  </Button>
                )}
                {keepUp("scroll", k)}
              </div>
            )}
            {sources(it)}
          </>
        );
      }
    }
  };

  const kindLabel = (it: BagItem) =>
    it.kind === "gear"
      ? `${SLOT_LABEL[it.gear.slot]} · Tier ${it.gear.tier}`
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
      : it.def.kind === "combat"
      ? "Combat talisman"
      : "Talisman";
  /** The grade named in its own colour: gear its rolled grade, the rest their kind's. */
  const sheetRarity = (it: BagItem): GearRarity | null => (it.kind === "gear" ? it.gear.rarity : itemRarity(iconKind(it), iconKey(it)));

  const smeltYield = useMemo(() => totalYield(smeltList, forgeLevelOf(game)), [smeltList, game.buildings]); // eslint-disable-line react-hooks/exhaustive-deps
  const smeltXp = smeltXpFor(game, smeltList);

  return (
    <div className="space-y-4">
    {lifeActions && <LanternPanel game={game} onLight={lifeActions.lightLantern} />}
    <Panel animate>
      <ScrollHeader title="Bag" />
      <FilterChips<BagFilter>
        label="Filter the bag"
        value={filter}
        onChange={setFilter}
        options={[
          { id: "all", label: "All", count: count("all") },
          { id: "gear", label: "Gear", count: count("gear") },
          { id: "tools", label: "Tools", count: count("tools") },
          { id: "pills", label: "Pills", count: count("pills") },
          { id: "herbs", label: "Herbs", count: count("herbs") },
          { id: "materials", label: "Materials", count: count("materials") },
          { id: "scrolls", label: "Talismans", count: count("scrolls") },
          { id: "dishes", label: "Dishes", count: count("dishes") },
        ]}
      />
      {filter === "gear" && (
        <>
          <div className="mb-3 grid grid-cols-3 gap-2">
            <ChoicePicker
              label="Slot"
              value={slotPick}
              onChange={(v) => setSlotPick(v as EquipSlot | "all")}
              options={[{ value: "all", label: "All slots" }, ...SLOT_ORDER.map((s) => ({ value: s, label: SLOT_LABEL[s] }))]}
            />
            <ChoicePicker
              label="Grade"
              value={gradePick}
              onChange={(v) => setGradePick(v as GearRarity | "all")}
              options={[{ value: "all", label: "All grades" }, ...RANK.map((r) => ({ value: r, label: r }))]}
            />
            <ChoicePicker
              label="Sort"
              value={sortBy}
              onChange={(v) => setSortBy(v as GearSort)}
              options={(Object.keys(SORT_LABEL) as GearSort[]).map((k) => ({ value: k, label: SORT_LABEL[k] }))}
            />
          </div>
          {(fuseMakes > 0 || anySpare || anyDupes) && (
            <div className={cx("mb-3 grid gap-2", (fuseMakes > 0 || anySpare) && anyDupes && "grid-cols-2")}>
              {anyDupes && (
                <Button variant="ghost" size="sm" onClick={() => setSmeltOpen(true)}>
                  Smelt duplicates
                </Button>
              )}
              {(fuseMakes > 0 || anySpare) && (
                <Button variant={fuseMakes > 0 ? "gold" : "ghost"} size="sm" fx={fuseMakes > 0 ? "shimmer" : undefined} onClick={() => toRefinery()}>
                  {fuseMakes > 0 ? `Refinery · ${fuseMakes} to fuse ›` : "Refinery ›"}
                </Button>
              )}
            </div>
          )}
        </>
      )}
      {/* What the piles are worth, and the way to a merchant (a late save held 60 hours of income in materials). */}
      {filter === "materials" && materialsWorth > 0 && (
        <button
          type="button"
          onClick={() => requestJump("expeditions", "world")}
          className="pressable mb-3 flex min-h-[44px] w-full items-center gap-2 text-left text-[12.5px]"
        >
          <span className="min-w-0 flex-1 text-ink-3">
            Worth <b className="tabular-nums text-ink">{formatNum(materialsWorth)}</b> stones
          </span>
          <span className="cta-link shrink-0 text-[13px] font-bold text-vermilion">Sell in a city ›</span>
        </button>
      )}
      {tiles.length === 0 ? (
        <EmptyState
          glyph="囊"
          title={filter === "gear" && (slotPick !== "all" || gradePick !== "all") ? "No piece like that" : "Nothing here yet"}
          body={filter === "gear" && (slotPick !== "all" || gradePick !== "all") ? undefined : "Gather, brew and forge in your Sect"}
        />
      ) : (
        <BagGrid key={`${filter}|${slotPick}|${gradePick}|${sortBy}`} tiles={tiles} sig={sig} onOpen={onOpenTile} />
      )}
    </Panel>

      <Sheet
        open={Boolean(selected)}
        onClose={close}
        title={sheetItem?.name ?? ""}
        subtitle={
          sheetItem ? (
            <>
              {sheetRarity(sheetItem) && (
                <span className="rarity-text font-semibold" data-rarity={rarityKey(sheetRarity(sheetItem)!)}>
                  {sheetRarity(sheetItem)} ·{" "}
                </span>
              )}
              {kindLabel(sheetItem)}
              {sheetItem.kind === "gear" && sheetItem.uids.length > 1 && <span className="tabular-nums"> · ×{sheetItem.uids.length}</span>}
            </>
          ) : undefined
        }
      >
        {sheetItem && (
          <ItemHero
            key={`${sheetItem.kind}:${sheetItem.key}`}
            kind={iconKind(sheetItem)}
            itemKey={iconKey(sheetItem)}
            artKey={sheetItem.kind === "gear" ? gearArtKey(sheetItem.gear) : undefined}
            rarity={sheetItem.kind === "gear" ? sheetItem.gear.rarity : undefined}
            alt={sheetItem.name}
          />
        )}
        {sheetItem && renderDetail(sheetItem)}
        {sheetItem && loreOf(sheetItem) && <ItemLoreNotes game={game} lore={loreOf(sheetItem)!} readAt={loreReadAt} />}
      </Sheet>

      {/* Smelt duplicates: a confirmation, the grades it may reach, and what it gives back. */}
      <Sheet open={smeltOpen} onClose={() => setSmeltOpen(false)} title="Smelt duplicates" subtitle="Worn, kept and any copy better in a stat stay">
        <FilterChips<GearRarity>
          label="Up to grade"
          value={smeltCap}
          onChange={setSmeltCap}
          options={SMELT_CAPS.map((r) => ({ id: r, label: `≤ ${r}`, count: dupes[r].length }))}
        />
        {smeltList.length === 0 ? (
          <p className="py-2 text-[12.5px] text-ink-3">No duplicates up to {smeltCap}</p>
        ) : (
          <>
            <ul className="mt-1 grid grid-cols-6 gap-1.5" aria-label="To smelt">
              {smeltList.slice(0, 18).map((g) => (
                <li key={g.uid}>
                  <ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} rarity={g.rarity} />
                </li>
              ))}
            </ul>
            {smeltList.length > 18 && <p className="mt-1 text-[11.5px] tabular-nums text-ink-3">and {smeltList.length - 18} more</p>}
            <p className="mt-3 text-[12.5px] font-semibold tabular-nums text-jade">
              {[
                `+${formatNum(smeltYield.essence)} Refining Essence`,
                ...(Object.entries(smeltYield.materials) as [ResourceKey, number][]).map(([k, n]) => `+${formatNum(n)} ${RESOURCES[k]?.name ?? k}`),
                smeltYield.stones ? `+${formatNum(smeltYield.stones)} Spirit Stones` : "",
                smeltXp > 0 ? `+${formatNum(smeltXp)} Forging XP` : "",
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {fuseMakes > 0 && <p className="mt-1 text-[12px] text-ink-3">{fuseMakes} fuse{fuseMakes === 1 ? "" : "s"} ready at the Refinery: fuse first to keep their grade</p>}
          </>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="ghost" size="sm" onClick={() => setSmeltOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={smeltList.length === 0}
            onClick={() => {
              gearCare.smelt(smeltList.map((g) => g.uid));
              setSmeltOpen(false);
            }}
          >
            Smelt {formatNum(smeltList.length)}
          </Button>
        </div>
      </Sheet>
    </div>
  );
};
