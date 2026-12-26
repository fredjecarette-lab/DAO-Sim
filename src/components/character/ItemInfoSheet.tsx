// The one item sheet opened by tapping an item's icon or name outside the Bag (crafting, gathering, the forge, the
// shrine, a missing ingredient, the item finder): its picture, what it is, how many you hold, where to get it (each
// place a row that takes you there, data/itemSources.ts; first when opened from a shortfall) and its lore notes. The Bag keeps its own sheet,
// with the actions for what you hold.

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { CropKey, GameState, PillKey, ResourceKey } from "../../types/game";
import { CROPS, PILLS } from "../../data/gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { NEW_RESOURCE_DEFS } from "../../data/skills/items";
import { getDish } from "../../data/skills/recipes";
import { getTool, toolSpeedOf } from "../../data/skills/tools";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { itemRarity } from "../../data/itemRarity";
import { gearLore } from "../../data/martial/gearLore";
import { dishHeal } from "../../game/combatMath";
import { itemSellPrice } from "../../game/skillsEngine";
import { hasNewLore, type LoreKind } from "../../game/itemTally";
import { listenItemInfo, type ItemInfoRequest } from "../../utils/itemInfo";
import { formatNum } from "../../utils/formatNum";
import { ItemHero, Sheet } from "../ui";
import { SLOT_LABEL, rarityKey } from "./gear";
import { ItemLoreNotes } from "./ItemLoreNotes";
import { SourceList, ITEM_GO_EVENT } from "../shell/SourceList";
import { whereToFind, type SourceKind } from "../../data/itemSources";
import type { GearRarity } from "../../types/game";

interface InfoView {
  name: string;
  kindLabel: string;
  rarity: GearRarity | null;
  desc?: string;
  italic?: boolean;
  /** A short jade line: what it does. */
  effect?: string;
  /** Small facts: where it comes from, what it sells for. */
  facts: string[];
  held: number;
  lore: { kind: LoreKind; id: string } | null;
}

function viewOf(game: GameState, req: ItemInfoRequest): InfoView | null {
  const { kind, key } = req;
  switch (kind) {
    case "gear": {
      const r = FORGE_RECIPES.find((x) => x.id === req.artKey);
      if (!r) return null;
      return {
        name: r.name,
        // A blueprint has no grade: each piece rolls its own (the Bag names a piece's).
        kindLabel: `${SLOT_LABEL[r.slot]} · Tier ${r.tier}`,
        rarity: null,
        desc: gearLore(r.id) ?? r.desc,
        italic: Boolean(gearLore(r.id)),
        effect: `+${formatNum(r.baseStats.power)} Power`,
        facts: [],
        held: game.inventoryGear.filter((g) => g.recipeId === r.id).length,
        lore: { kind: "gear", id: r.id },
      };
    }
    case "pill": {
      const p = PILLS.find((x) => x.key === key);
      if (!p) return null;
      return {
        name: p.name,
        kindLabel: "Pill",
        rarity: itemRarity("pill", key),
        desc: p.desc,
        facts: [],
        held: game.pills[key as PillKey] ?? 0,
        lore: { kind: "pill", id: key },
      };
    }
    case "crop":
    case "seed": {
      const c = CROPS[key as CropKey];
      if (!c) return null;
      const seed = kind === "seed";
      return {
        name: seed ? `${c.name} Seeds` : c.name,
        kindLabel: seed ? "Seed" : "Spirit herb",
        rarity: itemRarity(kind, key),
        desc: seed ? `Grows ${c.name}.` : `${c.desc} Uses: ${c.uses}.`,
        facts: [],
        held: seed ? game.seeds[key as CropKey] ?? 0 : game.herbs[key as CropKey] ?? 0,
        lore: seed ? null : { kind: "crop", id: key },
      };
    }
    case "resource": {
      const r = RESOURCES[key as ResourceKey];
      if (!r) return null;
      const uses = NEW_RESOURCE_DEFS[key as keyof typeof NEW_RESOURCE_DEFS]?.uses;
      return {
        name: r.name,
        kindLabel: `${r.category} · Tier ${r.tier}`,
        rarity: itemRarity("resource", key),
        desc: r.desc,
        effect: uses ? `Used for: ${uses}` : undefined,
        facts: [`Sells for ${formatNum(itemSellPrice("resource", key))} each`],
        held: game.resources?.[key as ResourceKey] ?? 0,
        lore: { kind: "resource", id: key },
      };
    }
    case "dish": {
      const d = getDish(key);
      if (!d) return null;
      return {
        name: d.name,
        kindLabel: "Spirit dish",
        rarity: itemRarity("dish", key),
        desc: d.desc,
        effect: `Heals ${dishHeal(d)} in battle${d.effect?.buff ? ` · ${d.effect.buff.minutes}-min buff` : ""}`,
        facts: [`Sells for ${formatNum(d.sellPrice)} each`],
        held: game.lifeSkills?.dishes?.[d.id] ?? 0,
        lore: { kind: "dish", id: key },
      };
    }
    case "tool": {
      const t = getTool(key);
      if (!t) return null;
      return {
        name: t.name,
        kindLabel: "Gathering tool",
        rarity: itemRarity("tool", key),
        desc: t.desc,
        italic: true,
        effect: `+${Math.round(toolSpeedOf(game, t) * 100)}% speed${t.doubleChance ? ` · +${Math.round(t.doubleChance * 100)}% double drops` : ""}`,
        facts: [`Wield at ${SKILL_DEFS[t.skill].name} Lv.${t.reqSkill}`],
        held: game.lifeSkills?.toolsOwned?.includes(t.id) ? 1 : 0,
        lore: null,
      };
    }
    case "scroll": {
      const s = SCROLL_RECIPES.find((x) => x.key === key);
      if (!s) return null;
      return {
        name: s.name,
        kindLabel: s.kind === "combat" ? "Combat talisman" : s.kind === "companion" ? "Manual" : "Talisman",
        rarity: itemRarity("scroll", key),
        desc: s.desc,
        facts: [],
        held: game.scrolls?.[s.key] ?? 0,
        lore: { kind: "scroll", id: key },
      };
    }
    default:
      return null;
  }
}

/** Whether a full-screen scene (z 55+: a realm hall, a story moment) is open, so the sheet must sit above it. */
export function sceneOpen(): boolean {
  if (typeof document === "undefined") return false;
  return Array.from(document.querySelectorAll<HTMLElement>("[role=dialog]")).some((el) => {
    // The layer's z-index may sit on the dialog or on a wrapper around it.
    for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
      const z = parseInt(getComputedStyle(n).zIndex, 10);
      if (!Number.isNaN(z)) return z >= 55;
    }
    return false;
  });
}

/** Mounted once (App): listens for icon taps and shows the item. */
export const ItemInfoSheet: React.FC<{ game: GameState; onLoreSeen?: (kind: LoreKind, id: string) => void }> = ({ game, onLoreSeen }) => {
  const [req, setReq] = useState<ItemInfoRequest | null>(null);
  const [open, setOpen] = useState(false);
  const [readAt, setReadAt] = useState(0);
  const [overScene, setOverScene] = useState(false);
  // The newest game and callback, for the listener set up once.
  const live = useRef({ game, onLoreSeen });
  live.current = { game, onLoreSeen };

  useEffect(
    () =>
      listenItemInfo((r) => {
        const g = live.current.game;
        const v = viewOf(g, r);
        if (!v) return;
        setReq(r);
        setOverScene(sceneOpen());
        setOpen(true);
        const lore = v.lore;
        setReadAt(lore ? g.itemLoreSeen?.[`${lore.kind}:${lore.id}`] ?? 0 : 0);
        if (lore && hasNewLore(g, lore.kind, lore.id)) live.current.onLoreSeen?.(lore.kind, lore.id);
      }),
    []
  );

  const v = req ? viewOf(game, req) : null;
  // Gear is looked up by its blueprint (the request's artKey); everything else by its key.
  const sources = useMemo(
    () => (req ? whereToFind(req.kind as SourceKind, req.kind === "gear" ? req.artKey ?? "" : req.key) : []),
    [req]
  );
  // A row that sends you somewhere closes the sheet (SourceList), and so does going anywhere else from under it.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener(ITEM_GO_EVENT, close);
    return () => window.removeEventListener(ITEM_GO_EVENT, close);
  }, []);
  return (
    <Sheet
      open={open && Boolean(v)}
      onClose={() => setOpen(false)}
      overScene={overScene}
      title={v?.name ?? ""}
      subtitle={
        v ? (
          <>
            {v.rarity && (
              <span className="rarity-text font-semibold" data-rarity={rarityKey(v.rarity)}>
                {v.rarity} ·{" "}
              </span>
            )}
            {v.kindLabel}
            {v.held > 0 && req?.kind !== "tool" && <span className="tabular-nums"> · ×{formatNum(v.held)} held</span>}
            {req?.kind === "tool" && v.held > 0 && " · owned"}
          </>
        ) : undefined
      }
    >
      {req && v && (
        <>
          <ItemHero
            key={`${req.kind}:${req.key}:${req.artKey ?? ""}`}
            kind={req.kind}
            itemKey={req.key}
            artKey={req.artKey}
            rarity={req.kind === "gear" ? null : undefined}
            alt={v.name}
          />
          {req.find && <SourceList sources={sources} onGo={() => setOpen(false)} />}
          <div className={req.find && sources.length ? "mt-4" : undefined}>
            {v.desc && <p className={`text-[13px] leading-relaxed text-ink-2${v.italic ? " italic" : ""}`}>{v.desc}</p>}
            {v.effect && <p className="mt-1.5 text-[12.5px] font-semibold text-jade">{v.effect}</p>}
            {v.facts.map((f) => (
              <p key={f} className="mt-1 text-[12px] text-ink-3">
                {f}
              </p>
            ))}
          </div>
          {!req.find && sources.length > 0 && (
            <div className="mt-4">
              <SourceList sources={sources} onGo={() => setOpen(false)} />
            </div>
          )}
          {v.lore && <ItemLoreNotes game={game} lore={v.lore} readAt={readAt} />}
        </>
      )}
    </Sheet>
  );
};
