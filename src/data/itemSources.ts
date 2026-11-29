// Where to find an ingredient (playtest: "I can't find where to get a demon beast core"): the gathering spots
// that yield it, the creatures that drop it, or the hall that makes it, each with a way to go there.
// Shown when you tap a missing ingredient (WhereToFindSheet).
import type { JumpTarget, ResourceKey } from "../types/game";
import { GATHERING_NODES } from "./craftingData";
import { RARE_FIND } from "./skills/nodes";
import { SKILL_DEFS } from "./skills/skillDefs";
import { ZONES } from "./martial/zones";
import { regionIndexOf } from "./regions";
import { SKILL_PLACE } from "../components/skills/skillPlaces";

export interface ItemSource {
  text: string;
  /** "Lv.14 · needs Golden Core": what it takes. */
  need?: string;
  tab?: JumpTarget;
  sub?: string;
  cta?: string;
}

export type SourceKind = "resource" | "crop" | "pill" | "scroll" | "dish";

export function whereToFind(kind: SourceKind, key: string): ItemSource[] {
  if (kind === "crop") return [{ text: "Grown on the Herb Terrace from seeds (the seed shop is there too).", tab: "sect", sub: "farm", cta: "To the Herb Terrace" }];
  if (kind === "pill") return [{ text: "Brewed in the Alchemy Hall.", tab: "sect", sub: "alchemy", cta: "To the Alchemy Hall" }];
  if (kind === "scroll") return [{ text: "Written at the Talisman Workshop.", tab: "sect", sub: "scrolls", cta: "To the Workshop" }];
  if (kind === "dish") return [{ text: "Cooked in the Spirit Kitchen.", tab: "sect", sub: "kitchen", cta: "To the Kitchen" }];
  const out: ItemSource[] = [];
  if (key === "refining_essence") out.push({ text: "Salvaging gear you no longer need (Character › Bag).", tab: "character", sub: "bag", cta: "To the Bag" });
  // Gathering: the easiest spots first.
  const nodes = GATHERING_NODES.filter(
    (n) => n.primaryDrop.key === key || n.bonusDrop?.key === key || n.extraDrops?.some((d) => d.key === key) || RARE_FIND[n.skill].key === key
  ).sort((a, b) => a.reqLevel - b.reqLevel);
  for (const n of nodes.slice(0, 3)) {
    const rare = RARE_FIND[n.skill].key === key && n.primaryDrop.key !== key;
    const main = n.primaryDrop.key === key;
    const zone = ZONES[regionIndexOf(n)];
    const place = SKILL_PLACE[n.skill];
    out.push({
      text: `${SKILL_DEFS[n.skill].name} at ${n.name}${zone ? ` (${zone.name})` : ""}${main ? "" : rare ? ": a rare find" : ": sometimes"}`,
      need: `${SKILL_DEFS[n.skill].name} Lv.${n.reqLevel}`,
      tab: place.tab,
      sub: place.sub,
      cta: place.cta,
    });
  }
  // Hunting: the creatures that drop it, by hunting ground.
  ZONES.forEach((zone) => {
    const who = [...zone.monsters, zone.elite, zone.boss].filter((m) => m.drops?.some((d) => d.key === key));
    if (!who.length) return;
    const names = who.slice(0, 3).map((m) => m.name);
    out.push({
      text: `Dropped by ${names.join(", ")}${who.length > 3 ? ` and ${who.length - 3} more` : ""} in ${zone.name}`,
      tab: "expeditions",
      sub: "groves",
      cta: "To the hunting grounds",
    });
  });
  return out.slice(0, 5);
}

/** Ask the app to show where an ingredient comes from (WhereToFindSheet listens). */
export function showWhereToFind(kind: SourceKind, key: string, name: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("dao:where-to-find", { detail: { kind, key, name } }));
}

export type { ResourceKey };
