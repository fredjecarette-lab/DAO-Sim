// The one item sheet opened by tapping an item's icon outside the Bag (crafting, gathering, the forge, the shrine):
// its picture, what it is, how many you hold and its lore notes (utils/itemInfo.ts). The Bag keeps its own sheet,
// with the actions for what you hold.

import React, { useEffect, useRef, useState } from "react";
import type { CropKey, GameState, PillKey, ResourceKey } from "../../types/game";
import { CROPS, PILLS } from "../../data/gameData";
import { FORGE_RECIPES, RARITY_STYLE, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { NEW_RESOURCE_DEFS } from "../../data/skills/items";
import { getDish } from "../../data/skills/recipes";
import { getTool, toolSpeedOf } from "../../data/skills/tools";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { itemRarity, tierRarity } from "../../data/itemRarity";
import { gearLore } from "../../data/martial/gearLore";
import { dishHeal } from "../../game/combatMath";
import { itemSellPrice } from "../../game/skillsEngine";
import { hasNewLore, type LoreKind } from "../../game/itemTally";
import { listenItemInfo, type ItemInfoRequest } from "../../utils/itemInfo";
import { formatNum } from "../../utils/formatNum";
import { ItemHero, Sheet } from "../ui";
import { SLOT_LABEL } from "./gear";
import { ItemLoreNotes } from "./ItemLoreNotes";
import { gatherSourcesOf } from "./BagTab";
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
        kindLabel: `T${r.tier} ${SLOT_LABEL[r.slot]}`,
        rarity: tierRarity(r.tier),
        desc: gearLore(r.id) ?? r.desc,
        italic: Boolean(gearLore(r.id)),
        effect: `+${formatNum(r.baseStats.power)} Power`,
        facts: [r.dropOnly ? "Found, not forged" : "From the Artifact Forge"],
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
        facts: ["From the Alchemy Hall"],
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
        facts: [seed ? "From the seed shop" : "From the Spirit Garden"],
        held: seed ? game.seeds[key as CropKey] ?? 0 : game.herbs[key as CropKey] ?? 0,
        lore: seed ? null : { kind: "crop", id: key },
      };
    }
    case "resource": {
      const r = RESOURCES[key as ResourceKey];
      if (!r) return null;
      const nodes = gatherSourcesOf(key);
      const uses = NEW_RESOURCE_DEFS[key as keyof typeof NEW_RESOURCE_DEFS]?.uses;
      return {
        name: r.name,
        kindLabel: `${r.category} · Tier ${r.tier}`,
        rarity: itemRarity("resource", key),
        desc: r.desc,
        effect: uses ? `Used for: ${uses}` : undefined,
        facts: [
          nodes.length ? `From ${nodes.slice(0, 3).map((n) => `${n.name} (${SKILL_DEFS[n.skill].name})`).join(", ")}` : "",
          `Sells for ${formatNum(itemSellPrice("resource", key))} each`,
        ].filter(Boolean),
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
        facts: [`From the Spirit Kitchen · sells for ${d.sellPrice}`],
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
        facts: ["From the Talisman Pavilion"],
        held: game.scrolls?.[s.key] ?? 0,
        lore: { kind: "scroll", id: key },
      };
    }
    default:
      return null;
  }
}

/** Mounted once (App): listens for icon taps and shows the item. */
export const ItemInfoSheet: React.FC<{ game: GameState; onLoreSeen?: (kind: LoreKind, id: string) => void }> = ({ game, onLoreSeen }) => {
  const [req, setReq] = useState<ItemInfoRequest | null>(null);
  const [open, setOpen] = useState(false);
  const [readAt, setReadAt] = useState(0);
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
        setOpen(true);
        const lore = v.lore;
        setReadAt(lore ? g.itemLoreSeen?.[`${lore.kind}:${lore.id}`] ?? 0 : 0);
        if (lore && hasNewLore(g, lore.kind, lore.id)) live.current.onLoreSeen?.(lore.kind, lore.id);
      }),
    []
  );

  const v = req ? viewOf(game, req) : null;
  return (
    <Sheet
      open={open && Boolean(v)}
      onClose={() => setOpen(false)}
      title={v?.name ?? ""}
      subtitle={
        v ? (
          <>
            {v.rarity && (
              <span className="font-semibold" style={{ color: RARITY_STYLE[v.rarity].text }}>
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
            rarity={req.kind === "gear" ? v.rarity : undefined}
            alt={v.name}
          />
          {v.desc && <p className={`text-[13px] leading-relaxed text-ink-2${v.italic ? " italic" : ""}`}>{v.desc}</p>}
          {v.effect && <p className="mt-1.5 text-[12.5px] font-semibold text-jade">{v.effect}</p>}
          {v.facts.map((f) => (
            <p key={f} className="mt-1 text-[12px] text-ink-3">
              {f}
            </p>
          ))}
          {v.lore && <ItemLoreNotes game={game} lore={v.lore} readAt={readAt} />}
        </>
      )}
    </Sheet>
  );
};
