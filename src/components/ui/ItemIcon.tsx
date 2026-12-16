import React from "react";
import { formatNum } from "../../utils/formatNum";
import { itemRarity } from "../../data/itemRarity";
import type { GearRarity } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { CROPS, PILLS } from "../../data/gameData";
import {
  getNewItemArt,
  isLegacyItem,
  getCropIllustration,
  getGearIllustration,
  getPillIllustration,
  getPillImageFilter,
  getResourceIllustration,
  getScrollIllustration,
} from "../../data/itemIllustrations";
import type { CropKey, EquipSlot, PillKey, ResourceKey, ScrollKey } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { resourceGlyph } from "../../data/skills/items";
import { getDish } from "../../data/skills/recipes";
import { getTool } from "../../data/skills/tools";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import { cx } from "./cx";
import { smallArt } from "../../utils/smallArt";
import { openItemInfo } from "../../utils/itemInfo";

const LEGACY_CROPS = new Set<string>(["grass", "lotus", "orchid"]);

export type ItemKind = "crop" | "seed" | "pill" | "resource" | "scroll" | "gear" | "dish" | "tool" | "pet";

/**
 * What kind of weapon a recipe makes, from its style and name, for shared drop-in art
 * (src/art/gemini/gear/type/<type>.webp). Types: brush, fan, flyingsword, halberd, glaive, saber,
 * sword. Null for anything that is not a weapon.
 */
export function weaponTypeOf(recipeId: string): string | null {
  const r = FORGE_RECIPES.find((x) => x.id === recipeId);
  if (!r || r.slot !== "weapon") return null;
  const n = r.name.toLowerCase();
  if (r.style === "spellcraft" || /brush/.test(n)) return "brush";
  if (/\bfan\b/.test(n)) return "fan";
  if (r.style === "flyingsword" || /flying sword/.test(n)) return "flyingsword";
  if (/halberd|spear/.test(n)) return "halberd";
  if (/glaive/.test(n)) return "glaive";
  if (/saber|sabre|cleaver/.test(n)) return "saber";
  return "sword";
}

/** Item art lookup: always goes through src/data/itemIllustrations.ts. */
export function resolveItemArt(
  kind: ItemKind,
  key: string,
  artKey?: string,
  /** Drawn at 64 px or less: use the 192 px icon copy of drop-in art (artRegistry.artFor). */
  small = false
): { src?: string; filter?: string; isDedicatedSeed?: boolean } {
  // A seed's own drop-in art (items/seed/<key>) shows full-bleed; without one it borrows the crop's, shrunk.
  if (kind === "seed") {
    const dedicatedSeed = artFor("items/seed", key, small);
    if (dedicatedSeed) return { src: dedicatedSeed, isDedicatedSeed: true };
  }
  // Drop-in art (src/art/gemini) wins over everything else.
  // Gear: the piece's own art, then its weapon type (a talisman brush or a fan is not a sword:
  // gear/type/<type>), then the slot.
  const gearType = kind === "gear" && artKey ? weaponTypeOf(artKey) : null;
  const dropIn =
    kind === "gear"
      ? (artKey &&
          (artFor("gear/recipe", artKey, small) ||
            (artKey.endsWith("_shattered") && artFor("gear/recipe", artKey.slice(0, -10), small)) ||
            // A regalia piece's ranks share one picture (data/martial/regalia.ts).
            (artKey.startsWith("regalia_") && artFor("gear/recipe", artKey.replace(/_\d$/, ""), small)))) ||
        (gearType && artFor("gear/type", gearType, small)) ||
        artFor("gear/slot", key, small)
      : artFor(`items/${kind === "seed" ? "crop" : kind}`, key, small);
  if (dropIn) return { src: dropIn };
  const legacy = legacyItemArt(kind, key);
  // The founding items' pictures (src/assets/images) have a small copy too (utils/smallArt.ts).
  return small && legacy.src ? { ...legacy, src: smallArt(legacy.src) } : legacy;
}

function legacyItemArt(kind: ItemKind, key: string): { src?: string; filter?: string } {
  try {
    switch (kind) {
      case "crop":
      case "seed":
        // Only the three founding crops have art so far; the rest show their glyph.
        return LEGACY_CROPS.has(key) ? { src: getCropIllustration(key as CropKey) } : {};
      case "pill":
        if (!isLegacyItem("pill", key)) return { src: getNewItemArt("pill", key) };
        return { src: getPillIllustration(key as PillKey), filter: getPillImageFilter(key as PillKey) };
      case "resource": {
        if (!isLegacyItem("res", key)) return { src: getNewItemArt("res", key) };
        const def = RESOURCES[key as ResourceKey];
        return { src: getResourceIllustration(key as ResourceKey, def?.category) };
      }
      case "scroll":
        if (!isLegacyItem("scroll", key)) return { src: getNewItemArt("scroll", key) };
        return { src: getScrollIllustration(key as ScrollKey) };
      case "dish":
        return { src: getNewItemArt("dish", key) };
      case "tool":
        return { src: getNewItemArt("tool", key) };
      case "pet":
        return { src: getNewItemArt("pet", key) };
      case "gear":
        return { src: getGearIllustration(key as EquipSlot) };
    }
  } catch {
    // fall through to the placeholder
  }
  return {};
}

const KIND_GLYPH: Record<ItemKind, string> = {
  crop: "草",
  seed: "種",
  pill: "丹",
  resource: "材",
  scroll: "符",
  gear: "器",
  dish: "膳",
  tool: "具",
  pet: "靈",
};

/** Placeholder glyph per item (new materials, dishes, tools, pets have their own). */
function itemGlyph(kind: ItemKind, key: string): string {
  if (kind === "resource") return resourceGlyph(key as ResourceKey) ?? KIND_GLYPH.resource;
  if (kind === "crop" || kind === "seed") return CROPS[key as CropKey]?.glyph ?? KIND_GLYPH[kind];
  if (kind === "dish") return getDish(key)?.glyph ?? KIND_GLYPH.dish;
  if (kind === "tool") return getTool(key)?.glyph ?? KIND_GLYPH.tool;
  if (kind === "pet") return SPIRIT_PETS.find((p) => p.id === key)?.glyph ?? KIND_GLYPH.pet;
  return KIND_GLYPH[kind];
}

function itemName(kind: ItemKind, key: string): string {
  if (kind === "crop" || kind === "seed") return CROPS[key as CropKey]?.name ?? key;
  if (kind === "pill") return PILLS.find((p) => p.key === key)?.name ?? key;
  if (kind === "resource") return RESOURCES[key as ResourceKey]?.name ?? key;
  if (kind === "scroll") return SCROLL_RECIPES.find((s) => s.key === key)?.name ?? key;
  if (kind === "dish") return getDish(key)?.name ?? key;
  if (kind === "tool") return getTool(key)?.name ?? key;
  if (kind === "pet") return SPIRIT_PETS.find((p) => p.id === key)?.name ?? key;
  return key;
}

export interface ItemIconProps {
  kind: ItemKind;
  /** Crop / pill / resource / scroll key, or the equip slot for gear. */
  itemKey: string;
  /** Edge length in px; omit to fill the parent (square via aspect-ratio). */
  size?: number;
  /** A colour edge for other meanings (loved gift, pet). Rarity has its own frame: see `rarity`. */
  edgeColor?: string;
  /**
   * The rarity frame (gear passes its rolled rarity). Omitted: taken from the item's tier
   * (data/itemRarity.ts); null: no frame.
   */
  rarity?: GearRarity | null;
  /** Stack count badge (shown when > 1). */
  count?: number;
  /** Small corner marker, e.g. equipped (裝). */
  marker?: React.ReactNode;
  /** Explicit placeholder glyph (defaults to a kind glyph like 丹 / 符). */
  glyph?: string;
  /** Gear: the recipe id, so a piece with its own drop-in art (gear/recipe/<id>) can show it. */
  artKey?: string;
  /** Just the cut-out picture, no tile of its own: for an icon placed inside another tile (an equipment slot),
   *  where a tile in the tile read as an unfinished inner square (playtest). */
  bare?: boolean;
  className?: string;
  /** A tap opens the item's sheet (what it is, how many you hold, its lore: utils/itemInfo.ts). Only where the icon
   *  is not inside another button. */
  info?: boolean;
}

/**
 * The one item tile used everywhere (Bag, detail sheets, equipment slots, pickers).
 * Shows the illustration from itemIllustrations.ts when there is one, otherwise a
 * parchment tile with an ink glyph — same frame, size and corners either way, so new
 * art dropped into itemIllustrations.ts appears with no layout change.
 */
/** A stack count short enough for an icon's corner: 999 · 1.2K · 12K · 1.2M (a long number covered the picture). */
export function compactCount(n: number): string {
  return formatNum(n);
}

export const ItemIcon: React.FC<ItemIconProps> = ({
  kind,
  itemKey,
  size,
  edgeColor,
  count,
  marker,
  glyph,
  artKey,
  className,
  rarity,
  bare: bareProp,
  info,
}) => {
  // Icons drawn small use the 192 px copy (a phone decoded the full 1024 px painting for each: scrolling stuttered).
  // A tile that fills its grid cell (the Bag, collections: about 70 px) is small too: the Bag decoded every
  // original and still stuttered (owner, Dec 2026).
  const small = size == null || size <= 96;
  const art = resolveItemArt(kind, itemKey, artKey, small);
  const r = rarity === undefined ? (edgeColor ? null : itemRarity(kind, itemKey)) : rarity;
  // Small icons (chips, lists, costs) show just the cut-out illustration: a tile with a border
  // inside a chip read as a square within a square. Inventory-size icons keep their tile.
  const bare = bareProp || (size != null && size <= 30 && !edgeColor && rarity == null && (count == null || count <= 1) && !marker);
  const framed = Boolean(r) && !bare;
  const placeholder = (
    <span className={cx("grid h-full w-full place-items-center", !bare && "bg-[radial-gradient(circle_at_50%_40%,var(--paper-2),var(--paper-3))]")}>
      <span className="font-seal leading-none text-ink-2/80" style={{ fontSize: size ? Math.round(size * 0.46) : "1.6em" }}>
        {glyph ?? itemGlyph(kind, itemKey)}
      </span>
    </span>
  );
  const tile = (
    <span
      title={r && !bare ? `${itemName(kind, itemKey)} · ${r}` : itemName(kind, itemKey)}
      className={cx(
        "relative block shrink-0",
        bare ? "rounded-[3px]" : "overflow-hidden rounded-lg border bg-paper-4",
        !size && "aspect-square w-full",
        !edgeColor && !bare && !framed && "border-ink-2/25",
        framed && "item-rarity",
        className
      )}
      data-rarity={framed ? r!.toLowerCase() : undefined}
      style={{
        ...(size ? { width: size, height: size } : null),
        ...(edgeColor
          ? {
              borderColor: edgeColor,
              // Hex edges (gear rarity) also glow softly, so rarity reads at a glance.
              boxShadow: /^#[0-9a-f]{6}$/i.test(edgeColor)
                ? `inset 0 -3px 0 ${edgeColor}, 0 0 0 1px ${edgeColor}55, 0 2px 8px -2px ${edgeColor}aa`
                : `inset 0 -3px 0 ${edgeColor}`,
            }
          : null),
      }}
    >
      {art.src ? (
        <DaoImg
          src={art.src}
          alt=""
          noFade={small}
          style={art.filter ? { filter: art.filter } : undefined}
          className={cx(
            "h-full w-full",
            // The soft shadow only where an icon is drawn large: a filter on every small icon in a list cost a phone frames.
            bare ? cx("object-contain", !small && "drop-shadow-[0_1px_1px_rgba(21,21,26,0.25)]") : "object-cover",
            kind === "seed" && !art.isDedicatedSeed && "scale-75 rounded-full opacity-90"
          )}
          fallback={placeholder}
        />
      ) : (
        placeholder
      )}
      {count != null && count > 1 && (
        // Inside a rarity frame it sits above the coloured bottom edge, never on it.
        <span
          className={cx(
            "absolute max-w-[calc(100%-4px)] overflow-hidden rounded bg-paper-2/90 px-[3px] font-bold leading-tight tabular-nums text-ink shadow-[0_0_0_1px_rgba(21,21,26,0.08)]",
            // A long figure ("6.41K") gets a smaller face on a small icon instead of running off it.
            compactCount(count).length >= 4 || (size ?? 48) < 44 ? "text-[9px]" : "text-[10.5px]",
            framed ? "bottom-[5px] right-[3px]" : "bottom-0.5 right-0.5"
          )}
        >
          {compactCount(count)}
        </span>
      )}
      {marker && <span className="absolute left-0.5 top-0.5">{marker}</span>}
    </span>
  );
  if (!info) return tile;
  return (
    <button
      type="button"
      aria-label={`About ${kind === "gear" ? FORGE_RECIPES.find((x) => x.id === artKey)?.name ?? "this piece" : itemName(kind, itemKey)}`}
      onClick={(e) => {
        e.stopPropagation();
        openItemInfo(kind, itemKey, artKey);
      }}
      className={cx("item-info-tap pressable relative block shrink-0 rounded-lg", !size && "w-full")}
    >
      {tile}
    </button>
  );
};
