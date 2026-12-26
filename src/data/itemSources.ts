// Where to find an item (playtest: "I can't find where to get a demon beast core"): the gathering spots
// that yield it, the creatures, grove beasts and secret realms that give it, the city stalls that sell it, or the
// hall that makes it, each with a way to go there. Shown in every item's sheet (character/ItemInfoSheet.tsx, first
// when you tap a missing ingredient) and in the Archive. A test checks that every item names at least one source.
import type { CropKey, ForgeRecipeDef, JumpTarget, ResourceKey } from "../types/game";
import { FORGE_RECIPES, GATHERING_NODES, SCROLL_RECIPES, SECRET_GROVES } from "./craftingData";
import { CROPS, PILLS, REALM_TARGETS } from "./gameData";
import { RARE_FIND } from "./skills/nodes";
import { SKILL_DEFS } from "./skills/skillDefs";
import { DISHES } from "./skills/recipes";
import { TOOLS } from "./skills/tools";
import { ZONES } from "./martial/zones";
import { regionIndexOf } from "./regions";
import { CITIES, REALM_OUTPOSTS } from "./worldData";
import { SECONDARY } from "./martial/gearLines";
import { RELIC_BY_REALM } from "./martial/campaignRelics";
import { EXPEDITIONS } from "./expeditions";
import { STORY_HEIRLOOMS } from "./storyHeirlooms";
import { SKILL_PLACE } from "../components/skills/skillPlaces";
import { openItemInfo } from "../utils/itemInfo";

export interface ItemSource {
  text: string;
  /** "Lv.14 · needs Golden Core": what it takes. */
  need?: string;
  tab?: JumpTarget;
  sub?: string;
  cta?: string;
}

export type SourceKind = "resource" | "crop" | "seed" | "pill" | "scroll" | "dish" | "tool" | "gear";

const MAX_SOURCES = 8;
const HUNT = { tab: "expeditions" as JumpTarget, sub: "groves", cta: "To the hunting grounds" };
const GROVES = { tab: "expeditions" as JumpTarget, sub: "groves", cta: "To the groves" };
const REALMS = { tab: "expeditions" as JumpTarget, sub: "training", cta: "To the secret realms" };
const MAP = { tab: "expeditions" as JumpTarget, sub: "world", cta: "To the world map" };
/** "The Bamboo Hollows" reads "the Bamboo Hollows" inside a sentence. */
const mid = (name: string) => name.replace(/^The /, "the ");
const place = (skill: keyof typeof SKILL_PLACE) => {
  const p = SKILL_PLACE[skill];
  return { tab: p.tab, sub: p.sub, cta: p.cta };
};

/** Merchant kinds that stock each source kind ("herb" stalls sell garden crops). */
const SHOP_KIND: Partial<Record<SourceKind, string>> = { resource: "resource", crop: "herb", seed: "seed", pill: "pill", scroll: "scroll", tool: "tool" };

/** City stalls that sell it. */
function shops(kind: SourceKind, key: string): ItemSource[] {
  const want = SHOP_KIND[kind];
  if (!want) return [];
  const cities = CITIES.filter((c) => c.merchantStock.some((m) => m.kind === want && m.itemKey === key));
  if (!cities.length) return [];
  const names = cities.slice(0, 2).map((c) => c.name);
  return [{ text: `Sold in ${names.join(" and ")}${cities.length > 2 ? ` and ${cities.length - 2} more` : ""}`, ...MAP }];
}

/** A realm's own outpost: its trader's stall, and what its people gather (and send as her court's tribute). */
function outposts(kind: SourceKind, key: string): ItemSource[] {
  const want = SHOP_KIND[kind];
  const out: ItemSource[] = [];
  for (const o of Object.values(REALM_OUTPOSTS)) {
    const realm = REALM_TARGETS.find((t) => t.id === o.realmId);
    const to = { tab: "sovereigns" as JumpTarget, sub: `court:${o.realmId}`, cta: "To her realm" };
    const where = realm ? mid(realm.name) : o.outpostName;
    if (want && o.merchantStock.some((m) => m.kind === want && m.itemKey === key)) out.push({ text: `Sold by ${o.merchantName} in ${where}`, ...to });
    const gathered = (kind === "resource" && (o.primaryDrop.key === key || (o.secondaryDrop?.kind === "resource" && o.secondaryDrop.key === key))) ||
      (kind === "crop" && o.secondaryDrop?.kind === "herb" && o.secondaryDrop.key === key);
    if (gathered) out.push({ text: `Gathered at ${o.outpostName} in ${where}${o.primaryDrop.key === key ? ", and in her tribute" : ""}`, ...to });
  }
  return out.slice(0, 2);
}

/** A hunting ground's spoils and second material also fill campaign war chests and Spirit Walk journeys there. */
function chestsAndRoads(key: string): ItemSource[] {
  const zis = ZONES.map((z, i) => (z.material === key || SECONDARY[i] === key ? i : -1)).filter((i) => i >= 0);
  if (!zis.length) return [];
  const out: ItemSource[] = [];
  const realms = REALM_TARGETS.filter((t) => {
    const zi = RELIC_BY_REALM.get(t.id)?.zi;
    return zi != null && zis.includes(zi);
  });
  if (realms.length) out.push({ text: `War chest of the campaign against ${mid(realms[0].name)}${realms.length > 1 ? ` and ${realms.length - 1} more` : ""}`, tab: "sovereigns", sub: "", cta: "To the realms" });
  out.push({ text: `Found on Spirit Walk journeys through ${mid(ZONES[zis[0]].name)}`, tab: "cultivate", sub: "walk", cta: "To the Walk" });
  return out;
}

/** Secret realms whose squads bring it home. */
function realms(key: string): ItemSource[] {
  const found = EXPEDITIONS.filter((e) => e.loot.some((l) => l.key === key));
  if (!found.length) return [];
  const names = found.slice(0, 2).map((e) => mid(e.name));
  return [{ text: `Brought back from ${names.join(", ")}${found.length > 2 ? ` and ${found.length - 2} more` : ""}`, ...REALMS }];
}

/** Gathering spots whose extra rolls give a garden herb or seed. */
function gatheredHerb(kind: "herb" | "seed", key: string): ItemSource[] {
  const nodes = GATHERING_NODES.filter((n) => n.extraDrops?.some((d) => d.kind === kind && d.key === key)).sort((a, b) => a.reqLevel - b.reqLevel);
  return nodes.slice(0, 1).map((n) => ({ text: `${SKILL_DEFS[n.skill].name} at ${n.name}: sometimes`, need: `${SKILL_DEFS[n.skill].name} Lv.${n.reqLevel}`, ...place(n.skill) }));
}

function resourceSources(key: string): ItemSource[] {
  const out: ItemSource[] = [];
  if (key === "refining_essence") out.push({ text: "Smelting gear you no longer need", tab: "character", sub: "bag", cta: "To the Bag" });
  // Gathering: the easiest spots first.
  const nodes = GATHERING_NODES.filter(
    (n) => n.primaryDrop.key === key || n.bonusDrop?.key === key || n.extraDrops?.some((d) => (d.kind ?? "resource") === "resource" && d.key === key) || RARE_FIND[n.skill].key === key
  ).sort((a, b) => a.reqLevel - b.reqLevel);
  for (const n of nodes.slice(0, 3)) {
    const rare = RARE_FIND[n.skill].key === key && n.primaryDrop.key !== key;
    const main = n.primaryDrop.key === key;
    const zone = ZONES[regionIndexOf(n)];
    out.push({
      text: `${SKILL_DEFS[n.skill].name} at ${n.name}${zone ? ` (${zone.name})` : ""}${main ? "" : rare ? ": a rare find" : ": sometimes"}`,
      need: `${SKILL_DEFS[n.skill].name} Lv.${n.reqLevel}`,
      ...place(n.skill),
    });
  }
  // Hunting: the creatures that drop it, in the first two hunting grounds that have them.
  const grounds = ZONES.map((zone) => ({ zone, who: [...zone.monsters, zone.elite, zone.boss].filter((m) => m.drops?.some((d) => d.key === key)) })).filter((g) => g.who.length);
  for (const { zone, who } of grounds.slice(0, 2)) {
    const names = who.slice(0, 3).map((m) => m.name);
    out.push({ text: `Dropped by ${names.join(", ")}${who.length > 3 ? ` and ${who.length - 3} more` : ""} in ${mid(zone.name)}`, ...HUNT });
  }
  // A hunting ground's own material also comes back from smelting its gear.
  const trophyOf = ZONES.find((z) => z.material === key);
  if (trophyOf && !grounds.some((g) => g.zone === trophyOf))
    out.push({ text: `Smelting gear from ${mid(trophyOf.name)}`, tab: "character", sub: "bag", cta: "To the Bag" });
  // The Secret Groves' beasts.
  const groves = SECRET_GROVES.filter((g) => g.drops.some((d) => d.key === key));
  if (groves.length) out.push({ text: `Won from the ${groves.map((g) => g.enemyName).slice(0, 2).join(", ")} (${groves.map((g) => g.name).slice(0, 2).join(", ")})`, ...GROVES });
  out.push(...realms(key), ...shops("resource", key), ...outposts("resource", key), ...chestsAndRoads(key));
  return out;
}

function gearSources(r: ForgeRecipeDef): ItemSource[] {
  const zone = r.line != null ? ZONES[r.line] : undefined;
  const out: ItemSource[] = [];
  const realm = r.relicOf ? REALM_TARGETS.find((t) => t.id === r.relicOf) : undefined;
  const court = r.regaliaOf ? REALM_TARGETS.find((t) => t.id === r.regaliaOf) : undefined;
  if (court) {
    out.push({ text: `Granted by ${court.rulerName} from her treasury in ${mid(court.name)}, for her favour`, ...MAP });
  } else if (realm) {
    out.push({ text: `Taken from ${realm.enemyName} on the first conquest of ${mid(realm.name)}; a patrol may find its echo`, tab: "sovereigns", sub: "", cta: "To the realms" });
  } else if (r.dropOnly || r.legendary) {
    if (zone) out.push({ text: `Carried by ${zone.boss.name}, guardian of ${mid(zone.name)}`, ...HUNT });
  } else {
    const city = r.cityExclusive ? CITIES.find((c) => c.id === r.cityExclusive || c.exclusiveRecipeId === r.id) : undefined;
    if (city) out.push({ text: `Blueprint sold in ${city.name}`, ...MAP });
    out.push({ text: city ? "Then forged at the Artifact Forge" : "Forged at the Artifact Forge", need: `Forging Lv.${r.reqSkillLevel}`, ...place("forging") });
    if (zone) out.push({ text: `Dropped by creatures in ${mid(zone.name)}`, ...HUNT });
  }
  const exp = EXPEDITIONS.filter((e) => e.blueprint === r.id);
  if (exp.length) out.push({ text: `${r.cityExclusive ? "Its blueprint turns up" : "Sometimes found"} in ${exp.map((e) => mid(e.name)).slice(0, 2).join(", ")}`, ...REALMS });
  return out;
}

export function whereToFind(kind: SourceKind, key: string): ItemSource[] {
  let out: ItemSource[] = [];
  if (kind === "crop") {
    const c = CROPS[key as CropKey];
    out = [
      { text: "Grown on the Herb Terrace from seeds", need: c ? `Farming Lv.${c.reqLevel}` : undefined, ...place("farming") },
      ...gatheredHerb("herb", key),
      ...realms(key),
      ...shops("crop", key),
      ...outposts("crop", key),
    ];
  } else if (kind === "seed") {
    const c = CROPS[key as CropKey];
    out = [
      { text: "The seed stall on the Herb Terrace", need: c ? `Farming Lv.${c.reqLevel}` : undefined, ...place("farming") },
      ...gatheredHerb("seed", key),
      ...shops("seed", key),
      ...outposts("seed", key),
    ];
  } else if (kind === "pill") {
    const p = PILLS.find((x) => x.key === key);
    out = [{ text: "Brewed in the Alchemy Hall", need: p ? `Alchemy Lv.${p.reqSkillLevel}` : undefined, ...place("alchemy") }, ...shops("pill", key), ...outposts("pill", key)];
  } else if (kind === "scroll") {
    const s = SCROLL_RECIPES.find((x) => x.key === key);
    out = [{ text: "Written at the Talisman Workshop", need: s ? `Scribing Lv.${s.reqSkillLevel}` : undefined, ...place("scribing") }, ...shops("scroll", key), ...outposts("scroll", key)];
  } else if (kind === "dish") {
    const d = DISHES.find((x) => x.id === key);
    out = [{ text: "Cooked in the Spirit Kitchen", need: d ? `Cooking Lv.${d.reqLevel}` : undefined, ...place("cooking") }];
  } else if (kind === "tool") {
    const t = TOOLS.find((x) => x.id === key);
    if (t)
      out = [
        { text: "Forged at the Artifact Forge", need: `Forging Lv.${t.reqForging}`, ...place("forging") },
        ...shops("tool", key),
        ...outposts("tool", key),
      ];
  } else if (kind === "gear") {
    const r = FORGE_RECIPES.find((x) => x.id === key);
    if (r) out = gearSources(r);
  } else {
    out = resourceSources(key);
  }
  return out.slice(0, MAX_SOURCES);
}

/** Where a piece you hold came from (the Bag's sheet): a keepsake or a chapter's heirloom names its story; every other
 *  piece (a masterwork too: an Immortal from the forge, a drop or a fuse) its blueprint's sources. */
export function pieceSources(g: { uid: string; recipeId: string; name: string; masterLore?: string }): ItemSource[] {
  const keepsake = /^keepsake_(tale|court)_/.exec(g.uid);
  if (keepsake)
    return [{ text: keepsake[1] === "court" ? "A keepsake, sworn at her court" : "A keepsake from a companion’s tale", tab: "companions", sub: "active", cta: "To the court" }];
  if (STORY_HEIRLOOM_NAMES.has(g.name)) return [{ text: "An heirloom left by a chapter of the story" }];
  return whereToFind("gear", g.recipeId);
}
const STORY_HEIRLOOM_NAMES = new Set(Object.values(STORY_HEIRLOOMS).map((h) => h.name));

/** Show where an ingredient comes from: its item sheet, opened with where to get it first (ItemInfoSheet). */
export function showWhereToFind(kind: SourceKind, key: string, _name?: string): void {
  if (kind === "gear") {
    const r = FORGE_RECIPES.find((x) => x.id === key);
    if (r) openItemInfo("gear", r.slot, r.id, true);
    return;
  }
  openItemInfo(kind, key, undefined, true);
}

export type { ResourceKey };
