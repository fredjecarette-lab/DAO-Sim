// The item finder (Menu › Find an item): every item in the game by name, so a thing you were asked for can be looked
// up even before you have seen it (owner, Dec 2026: “a glossary of every item … so I can find something if I don't
// know where to make it”). A tap opens the item's sheet with where to get it (character/ItemInfoSheet.tsx).
import React, { useEffect, useMemo, useState } from "react";
import type { CropKey, GameState, PillKey, ResourceKey } from "../../types/game";
import { CROPS, PILLS } from "../../data/gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { DISHES } from "../../data/skills/recipes";
import { TOOLS } from "../../data/skills/tools";
import { SLOT_NAMES } from "../../data/martial/slots";
import { openItemInfo } from "../../utils/itemInfo";
import { formatNum } from "../../utils/formatNum";
import { FilterChips, InkIcon, ItemIcon, Sheet, type ItemKind } from "../ui";
import { ITEM_GO_EVENT } from "./SourceList";
import { skipWhileClosed } from "../../utils/closedSheet";

type Group = "all" | "materials" | "herbs" | "pills" | "dishes" | "talismans" | "tools" | "gear";

interface Row {
  kind: ItemKind;
  key: string;
  artKey?: string;
  name: string;
  /** "Ore · T3", "Pill", "T4 Sword". */
  line: string;
  group: Exclude<Group, "all">;
  /** Lower-cased name for the search. */
  q: string;
}

const GROUPS: { id: Group; label: string }[] = [
  { id: "all", label: "All" },
  { id: "materials", label: "Materials" },
  { id: "herbs", label: "Herbs & seeds" },
  { id: "pills", label: "Pills" },
  { id: "dishes", label: "Dishes" },
  { id: "talismans", label: "Talismans" },
  { id: "tools", label: "Tools" },
  { id: "gear", label: "Gear" },
];

const SHOWN = 60;

let index: Row[] | null = null;
/** Every item, built once (the tables never change while the game runs). */
function allItems(): Row[] {
  if (index) return index;
  const rows: Row[] = [];
  const add = (r: Omit<Row, "q">) => rows.push({ ...r, q: r.name.toLowerCase() });
  for (const r of Object.values(RESOURCES)) add({ kind: "resource", key: r.key, name: r.name, line: `${r.category} · Tier ${r.tier}`, group: "materials" });
  for (const [k, c] of Object.entries(CROPS)) {
    add({ kind: "crop", key: k, name: c.name, line: "Spirit herb", group: "herbs" });
    add({ kind: "seed", key: k, name: `${c.name} Seeds`, line: "Seed", group: "herbs" });
  }
  for (const p of PILLS) add({ kind: "pill", key: p.key, name: p.name, line: "Pill", group: "pills" });
  for (const d of DISHES) add({ kind: "dish", key: d.id, name: d.name, line: "Spirit dish", group: "dishes" });
  for (const s of SCROLL_RECIPES) add({ kind: "scroll", key: s.key, name: s.name, line: s.kind === "companion" ? "Manual" : "Talisman", group: "talismans" });
  for (const t of TOOLS) add({ kind: "tool", key: t.id, name: t.name, line: "Tool", group: "tools" });
  for (const g of FORGE_RECIPES) add({ kind: "gear", key: g.slot, artKey: g.id, name: g.name, line: `${SLOT_NAMES[g.slot]} · Tier ${g.tier}`, group: "gear" });
  rows.sort((a, b) => a.name.localeCompare(b.name));
  index = rows;
  return rows;
}

function heldOf(game: GameState, r: Row): number {
  switch (r.kind) {
    case "resource":
      return game.resources?.[r.key as ResourceKey] ?? 0;
    case "crop":
      return game.herbs?.[r.key as CropKey] ?? 0;
    case "seed":
      return game.seeds?.[r.key as CropKey] ?? 0;
    case "pill":
      return game.pills?.[r.key as PillKey] ?? 0;
    case "scroll":
      return (game.scrolls as Record<string, number> | undefined)?.[r.key] ?? 0;
    case "dish":
      return game.lifeSkills?.dishes?.[r.key] ?? 0;
    case "tool":
      return game.lifeSkills?.toolsOwned?.includes(r.key) ? 1 : 0;
    case "gear":
      return game.inventoryGear.filter((g) => g.recipeId === r.artKey).length;
    default:
      return 0;
  }
}

/** Every word of the search must start a word of the name ("spi cry" finds Spirit Crystal), or the whole of it sit
 *  anywhere in the name. */
function matches(row: Row, query: string): boolean {
  if (row.q.includes(query)) return true;
  const words = row.q.split(/[\s'’-]+/);
  return query.split(/\s+/).every((w) => words.some((x) => x.startsWith(w)));
}

const ItemFinderSheetView: React.FC<{ open: boolean; game: GameState; onClose: () => void }> = ({ open, game, onClose }) => {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Group>("all");
  // Going somewhere from the item sheet on top closes the finder as well.
  useEffect(() => {
    if (!open) return;
    window.addEventListener(ITEM_GO_EVENT, onClose);
    return () => window.removeEventListener(ITEM_GO_EVENT, onClose);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();
  const found = useMemo(() => allItems().filter((r) => (group === "all" || r.group === group) && (!q || matches(r, q))), [q, group]);
  const shown = found.slice(0, SHOWN);

  return (
    <Sheet open={open} onClose={onClose} title="Find an item">
      <label className="relative mb-3 block">
        <span className="sr-only">Item name</span>
        <InkIcon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Name of an item…"
          autoComplete="off"
          className="h-11 w-full rounded-lg border border-ink-2/20 bg-paper-4 pl-10 pr-3 text-[14px] text-ink placeholder:text-ink-3 focus:border-gold focus:outline-none"
        />
      </label>
      <FilterChips label="Kind of item" options={GROUPS} value={group} onChange={setGroup} />
      {shown.length === 0 ? (
        <p className="py-6 text-center text-[13px] text-ink-3">Nothing by that name</p>
      ) : (
        <ul className="divide-y divide-[color:var(--hairline)]">
          {shown.map((r) => {
            const held = heldOf(game, r);
            return (
              <li key={`${r.kind}:${r.artKey ?? r.key}`}>
                <button
                  type="button"
                  onClick={() => openItemInfo(r.kind, r.key, r.artKey, true)}
                  className="pressable flex min-h-[52px] w-full items-center gap-3 py-1.5 text-left"
                >
                  <ItemIcon kind={r.kind} itemKey={r.key} artKey={r.artKey} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold text-ink">{r.name}</span>
                    <span className="block text-[11.5px] text-ink-3">
                      {r.line}
                      {held > 0 && <span className="tabular-nums"> · ×{formatNum(held)} held</span>}
                    </span>
                  </span>
                  <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {found.length > SHOWN && <p className="pt-2 text-center text-[12px] text-ink-3">{formatNum(found.length - SHOWN)} more · narrow the search</p>}
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const ItemFinderSheet = React.memo(ItemFinderSheetView, skipWhileClosed);
