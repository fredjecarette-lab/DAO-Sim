import React, { useMemo, useRef, useState } from "react";
import { CROPS, PILLS } from "../../data/gameData";
import { RESOURCE_LIST, SCROLL_RECIPES, getGearSalvageEssence } from "../../data/craftingData";
import {
  getCropIllustration,
  getGearIllustration,
  getPillIllustration,
  getPillImageFilter,
  getResourceIllustration,
  getScrollIllustration,
} from "../../data/itemIllustrations";
import type {
  CropKey,
  EquipSlot,
  GameState,
  GearInstance,
  JumpTarget,
  PillKey,
  ResourceDef,
  ScrollDef,
  ScrollKey,
} from "../../types/game";
import { DaoImg } from "../DaoImg";
import { Button, EmptyState, FilterChips, Panel, ScrollHeader, Sheet, Stagger, cx } from "../ui";
import { SLOT_LABEL, gearStatLine, rarityColor, temperCost, wornByMap } from "./gear";

type BagFilter = "all" | "gear" | "pills" | "herbs" | "materials" | "scrolls";

type BagItem =
  | { kind: "gear"; key: string; name: string; count: 1; image: string; gear: GearInstance }
  | { kind: "pill"; key: PillKey; name: string; count: number; image: string; filter?: string; desc: string }
  | { kind: "herb"; key: CropKey; name: string; count: number; image: string; desc: string }
  | { kind: "seed"; key: CropKey; name: string; count: number; image: string; desc: string }
  | { kind: "material"; key: string; name: string; count: number; image: string; res: ResourceDef }
  | { kind: "scroll"; key: ScrollKey; name: string; count: number; image: string; def: ScrollDef };

const FILTER_OF: Record<BagItem["kind"], Exclude<BagFilter, "all">> = {
  gear: "gear",
  pill: "pills",
  herb: "herbs",
  seed: "herbs",
  material: "materials",
  scroll: "scrolls",
};

/** Pills the hero can swallow directly from the bag. */
const SELF_USE_PILLS: PillKey[] = ["qiPill", "breakPill", "demonPill", "meridianPill", "tribulationPill"];

interface BagTabProps {
  game: GameState;
  onEquip: (slot: EquipSlot, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onTemper: (uid: string) => void;
  onSalvage: (uid: string) => void;
  onConsumePill: (key: PillKey) => void;
  onUseScroll: (key: ScrollKey, companionId?: string) => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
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
    image: getGearIllustration(g.slot),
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
        image: getPillIllustration(p.key),
        filter: getPillImageFilter(p.key),
        desc: p.desc,
      });
  });
  (Object.keys(CROPS) as CropKey[]).forEach((k) => {
    const n = game.herbs[k] ?? 0;
    if (n > 0)
      items.push({ kind: "herb", key: k, name: CROPS[k].name, count: n, image: getCropIllustration(k), desc: CROPS[k].desc });
  });
  (Object.keys(CROPS) as CropKey[]).forEach((k) => {
    const n = game.seeds[k] ?? 0;
    if (n > 0)
      items.push({
        kind: "seed",
        key: k,
        name: `${CROPS[k].name} Seeds`,
        count: n,
        image: getCropIllustration(k),
        desc: `Plant in the Spirit Garden to grow ${CROPS[k].name}.`,
      });
  });
  RESOURCE_LIST.forEach((r) => {
    const n = game.resources?.[r.key] ?? 0;
    if (n > 0)
      items.push({ kind: "material", key: r.key, name: r.name, count: n, image: getResourceIllustration(r.key, r.category), res: r });
  });
  SCROLL_RECIPES.forEach((s) => {
    const n = game.scrolls?.[s.key] ?? 0;
    if (n > 0) items.push({ kind: "scroll", key: s.key, name: s.name, count: n, image: getScrollIllustration(s.key), def: s });
  });
  return items;
}

const MATERIAL_SOURCE: Record<ResourceDef["category"], { text: string; tab: JumpTarget; sub: string; cta: string }> = {
  Ore: { text: "Mined at the Spirit Vein in your Sect.", tab: "sect", sub: "gather", cta: "Go to the mines" },
  Timber: { text: "Logged by gatherers at the Spirit Vein.", tab: "sect", sub: "gather", cta: "Go gathering" },
  Monster: { text: "Dropped by beasts in the Secret Groves.", tab: "expeditions", sub: "groves", cta: "Hunt in the Groves" },
  Arcane: { text: "Gathered or won from groves and campaigns.", tab: "sect", sub: "gather", cta: "Go gathering" },
};

/** Character › Bag: one grid of everything owned, with a detail sheet per item. */
export const BagTab: React.FC<BagTabProps> = ({
  game,
  onEquip,
  onEquipCompanion,
  onTemper,
  onSalvage,
  onConsumePill,
  onUseScroll,
  onJump,
}) => {
  const [filter, setFilter] = useState<BagFilter>("all");
  const [selKey, setSelKey] = useState<string | null>(null);
  const [confirmSalvage, setConfirmSalvage] = useState(false);
  const [companionPick, setCompanionPick] = useState("");

  const items = useMemo(() => buildItems(game), [game]);
  const worn = useMemo(() => wornByMap(game), [game]);
  const shown = filter === "all" ? items : items.filter((i) => FILTER_OF[i.kind] === filter);
  const count = (f: Exclude<BagFilter, "all">) => items.filter((i) => FILTER_OF[i.kind] === f).length;
  const selected = items.find((i) => `${i.kind}:${i.key}` === selKey) ?? null;
  // Keep showing the last item while the sheet animates closed.
  const lastSelected = useRef<BagItem | null>(null);
  if (selected) lastSelected.current = selected;
  const sheetItem = selected ?? lastSelected.current;
  const companions = game.companions.filter((c) => c.recruited && !c.staysInDomain);

  const open = (i: BagItem) => {
    setSelKey(`${i.kind}:${i.key}`);
    setConfirmSalvage(false);
    setCompanionPick(companions[0]?.id ?? "");
  };
  const close = () => setSelKey(null);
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
        const canTemper =
          g.temperLevel < 10 && (game.resources.refining_essence ?? 0) >= cost.essence && game.stones >= cost.stones;
        return (
          <>
            <p className="text-[12.5px] font-semibold text-jade">{gearStatLine(g)}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {holder ? `Worn by ${holder.holder}.` : "Not equipped."} Tempered +{g.temperLevel}/10 · Refining Essence{" "}
              {game.resources.refining_essence ?? 0}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {mine ? (
                <Button variant="ghost" size="sm" onClick={() => onEquip(g.slot, null)}>
                  Unequip
                </Button>
              ) : (
                <Button variant="jade" size="sm" onClick={() => onEquip(g.slot, g.uid)}>
                  Equip
                </Button>
              )}
              <Button variant="gold" size="sm" disabled={!canTemper} onClick={() => onTemper(g.uid)}>
                {g.temperLevel >= 10 ? "Max temper" : `Temper · ${cost.essence}E ${cost.stones}◆`}
              </Button>
            </div>
            {companions.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <select
                  aria-label="Companion to give this gear to"
                  value={companionPick}
                  onChange={(e) => setCompanionPick(e.target.value)}
                  className="dao-input min-h-[44px] min-w-0 flex-1 rounded-md px-2 text-[13px] text-ink"
                >
                  {companions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={!companionPick || holder?.companionId === companionPick}
                  onClick={() => onEquipCompanion(companionPick, g.slot, g.uid)}
                >
                  Give
                </Button>
              </div>
            )}
            {!holder && (
              <Button
                variant={confirmSalvage ? "primary" : "quiet"}
                size="sm"
                block
                className="mt-2"
                onClick={() => {
                  if (!confirmSalvage) return setConfirmSalvage(true);
                  onSalvage(g.uid);
                  close();
                }}
              >
                {confirmSalvage
                  ? `Tap again to salvage for +${getGearSalvageEssence(g)} Essence`
                  : `Salvage (+${getGearSalvageEssence(g)} Refining Essence)`}
              </Button>
            )}
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: the Artifact Forge and Secret Grove spoils.</p>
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
                  Use · {it.count} left
                </Button>
              ) : (
                <Button variant="jade" size="sm" onClick={() => go("companions", "active")}>
                  Offer to a companion ›
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => go("sect", "alchemy")}>
                Brew more ›
              </Button>
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: the Alchemy Hall, quests and campaign spoils.</p>
          </>
        );
      case "herb":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="ghost" size="sm" block className="mt-3" onClick={() => go("sect", "alchemy")}>
              Brew pills with it ›
            </Button>
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: harvesting the Spirit Garden.</p>
          </>
        );
      case "seed":
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.desc}</p>
            <Button variant="jade" size="sm" block className="mt-3" onClick={() => go("sect", "farm")}>
              Plant in the Spirit Garden ›
            </Button>
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: the seed shop in the Spirit Garden and story rewards.</p>
          </>
        );
      case "material": {
        const src =
          it.res.key === "refining_essence"
            ? { text: "Salvaging gear you no longer need.", tab: "character" as JumpTarget, sub: "bag", cta: "" }
            : MATERIAL_SOURCE[it.res.category];
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.res.desc}</p>
            <p className="mt-1 text-[12px] text-ink-3">
              {it.res.category} · Tier {it.res.tier} · used for forging and scribing
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="ghost" size="sm" onClick={() => go("sect", "forge")}>
                Forge with it ›
              </Button>
              {src.cta ? (
                <Button variant="ghost" size="sm" onClick={() => go(src.tab, src.sub)}>
                  {src.cta} ›
                </Button>
              ) : (
                <span />
              )}
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: {src.text}</p>
          </>
        );
      }
      case "scroll": {
        const k = it.key;
        return (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{it.def.desc}</p>
            {it.def.kind === "combat" ? (
              <p className="mt-2 text-[12px] text-ink-3">Combat scroll: used automatically (or by you) during battles.</p>
            ) : k === "companionManual" ? (
              <div className="mt-3 flex items-center gap-2">
                <select
                  aria-label="Companion to receive the manual"
                  value={companionPick}
                  onChange={(e) => setCompanionPick(e.target.value)}
                  className="dao-input min-h-[44px] min-w-0 flex-1 rounded-md px-2 text-[13px] text-ink"
                >
                  {companions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <Button variant="jade" size="sm" disabled={!companionPick} onClick={() => onUseScroll(k, companionPick)}>
                  Bestow
                </Button>
              </div>
            ) : (
              <Button variant="jade" size="sm" block className="mt-3" onClick={() => onUseScroll(k)}>
                Use · {it.count} left
              </Button>
            )}
            <p className="mt-2 text-[11.5px] text-ink-3">Comes from: the Talisman Pavilion (scribing) and story rewards.</p>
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
      : "Scroll";

  return (
    <>
    <Panel animate>
      <ScrollHeader title="Satchel" meta={`${items.length} kinds`} />
      <FilterChips<BagFilter>
        label="Filter the satchel"
        value={filter}
        onChange={setFilter}
        options={[
          { id: "all", label: "All" },
          { id: "gear", label: "Gear", count: count("gear") },
          { id: "pills", label: "Pills", count: count("pills") },
          { id: "herbs", label: "Herbs", count: count("herbs") },
          { id: "materials", label: "Materials", count: count("materials") },
          { id: "scrolls", label: "Scrolls", count: count("scrolls") },
        ]}
      />
      {shown.length === 0 ? (
        <EmptyState
          glyph="囊"
          title="Nothing here yet"
          body="Harvest herbs, brew pills, gather materials and forge gear in your Sect."
        />
      ) : (
        <Stagger key={filter} as="ul" className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5">
          {shown.map((it) => {
            const edge = it.kind === "gear" ? rarityColor(it.gear) : undefined;
            const isWorn = it.kind === "gear" && worn.has(it.gear.uid);
            return (
              <li key={`${it.kind}:${it.key}`} className="min-w-0">
                <button
                  type="button"
                  onClick={() => open(it)}
                  data-bag-item={it.kind}
                  aria-label={`${it.name}${it.count > 1 ? `, ${it.count}` : ""}${isWorn ? ", equipped" : ""}`}
                  className="pressable block w-full text-center"
                >
                  <span
                    className={cx(
                      "relative block aspect-square overflow-hidden rounded-lg border bg-paper-4",
                      !edge && "border-ink-2/25"
                    )}
                    style={edge ? { borderColor: edge, boxShadow: `inset 0 -3px 0 ${edge}` } : undefined}
                  >
                    <DaoImg
                      src={it.image}
                      alt=""
                      style={it.kind === "pill" ? { filter: it.filter } : undefined}
                      className={cx("h-full w-full object-cover", it.kind === "seed" && "scale-75 rounded-full opacity-90")}
                    />
                    {it.count > 1 && (
                      <span className="absolute bottom-0.5 right-0.5 rounded bg-paper-2/90 px-1 text-[10.5px] font-bold leading-tight tabular-nums text-ink">
                        {it.count}
                      </span>
                    )}
                    {isWorn && (
                      <span className="font-seal absolute left-0.5 top-0.5 grid h-4 w-4 place-items-center rounded-[3px] bg-vermilion text-[11px] leading-none text-white">
                        裝
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block truncate text-[10.5px] font-medium leading-tight text-ink-2">{it.name}</span>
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
        subtitle={sheetItem ? kindLabel(sheetItem) : undefined}
        leading={
          sheetItem ? (
            <DaoImg
              src={sheetItem.image}
              alt=""
              style={sheetItem.kind === "pill" ? { filter: sheetItem.filter } : undefined}
              className="h-12 w-12 shrink-0 rounded-lg border-[1.5px] object-cover"
            />
          ) : undefined
        }
      >
        {sheetItem && renderDetail(sheetItem)}
      </Sheet>
    </>
  );
};
