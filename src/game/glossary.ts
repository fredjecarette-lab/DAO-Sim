// The glossary (owner, Dec 2026: “when a character or city or something we have a lore description on is mentioned,
// maybe you click on it and a pop up like items shows some art and the lore”). Names in the main story, the books and
// talks become taps (components/ui/LoreText.tsx) that open a sheet (shell/LoreSheet.tsx) with a painting and the lore.
// Only what the player has met or heard of is linked: companions met, story terms from the chapter they appear in,
// factions once recorded in the Archive; realms, their Sons of Destiny, cities, regions and items are known by name.

import { featureOpen } from "./storyUnlocks";
import type { GameState } from "../types/game";
import type { ItemKind } from "../components/ui/ItemIcon";
import { CITIES } from "../data/worldData";
import { CROPS, PILLS, REALM_TARGETS } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import { DISHES } from "../data/skills/recipes";
import { ZONES } from "../data/martial/zones";
import { REGION_GATHERING } from "../data/skills/secondSpots";
import { artFor } from "../data/artRegistry";
import { hasMetCompanion } from "../data/companions/costars";
import { buildLoreArchiveEntries } from "../data/loreArchive";
import { STORY_TERMS } from "../data/glossary/storyTerms";
import { playerName } from "./playerName";

export type GlossaryKind = "companion" | "person" | "foe" | "realm" | "city" | "region" | "place" | "faction" | "lore" | "artifact" | "item";

export interface GlossaryEntry {
  id: string;
  name: string;
  kind: GlossaryKind;
  /** A short line under the name. */
  title: string;
  /** The lore, paragraphs apart. */
  text: string;
  /** A painting: a landscape (16:9) unless `tall` (a portrait or a cut-out figure). */
  art?: string;
  tall?: boolean;
  /** An item opens the item sheet instead. */
  item?: { kind: ItemKind; key: string };
}

export interface Glossary {
  entries: Map<string, GlossaryEntry>;
  /** Each way a name is written in the text → its entry. */
  forms: Map<string, string>;
  /** One pattern for every form, longest first. */
  pattern: RegExp | null;
}

export const KIND_LABEL: Record<GlossaryKind, string> = {
  companion: "Companion",
  person: "Figure",
  foe: "Son of Destiny",
  realm: "Realm",
  city: "City",
  region: "Region",
  place: "Place",
  faction: "Faction",
  lore: "Lore",
  artifact: "Relic",
  item: "Item",
};

/** Honorifics a name is also written without (“Fairy Yun Xi” is “Yun Xi” in her talks). */
const HONORIFIC = /^(Fairy|Demoness|Princess|Empress|Saintess|Lady|Madam|Matriarch|Sect Mistress|Young Master|Elder|Master|Senior Sister|Junior Sister|Holy Maiden|Sword Saint|Patriarch|Granny|Sister|Brother)\s+/;

/** Names too plain to link on their own (they read as ordinary words in a sentence). */
const TOO_PLAIN = new Set(["Spirit Grass", "Qi", "Stones", "Spirit Stones", "Iron", "Wood", "Water", "Fire", "Gold"]);

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** What the glossary depends on, for memoising it (the game state changes every tick; this does not). */
export function glossaryKey(state: GameState): string {
  const met = state.companions.filter((c) => hasMetCompanion(state, c.id)).map((c) => c.id).join(",");
  return `${state.storyChapterIndex}|${state.realmIndex}|${met}|${playerName().full}`;
}

/** How the story names the realms in passing (“Azure Mist”, “Frostveil”). */
const REALM_SHORT: Record<string, string[]> = {
  azure_mist_valley: ["Azure Mist"],
  crimson_lotus_gorge: ["Crimson Lotus"],
  emerald_bamboo_sanctuary: ["Bamboo Sanctuary"],
  frostveil_domain: ["Frostveil"],
  velvet_abyss_citadel: ["Velvet Abyss"],
  immortal_citadel: ["Upper Realm"],
  starfall_celestial_court: ["Starfall"],
  crimson_eclipse_abyss: ["Crimson Eclipse"],
};

export function buildGlossary(state: GameState): Glossary {
  const entries = new Map<string, GlossaryEntry>();
  const forms = new Map<string, string>();
  const chapter = (state.storyChapterIndex ?? 0) + 1;
  const me = playerName();
  const player = new Set([me.full, me.given, me.surname]);

  // First come, first kept: a name claimed by a person is not taken again by an item of the same name.
  const add = (e: GlossaryEntry, aliases: string[] = []) => {
    if (entries.has(e.id)) return;
    entries.set(e.id, e);
    for (const f of [e.name, ...aliases]) {
      const form = f.trim();
      if (form.length < 4 || TOO_PLAIN.has(form) || player.has(form) || forms.has(form)) continue;
      forms.set(form, e.id);
    }
  };
  const bare = (name: string) => {
    const m = name.match(HONORIFIC);
    return m && name.length - m[0].length >= 4 ? [name.slice(m[0].length)] : [];
  };
  const noThe = (name: string) => (name.startsWith("The ") ? [name.slice(4)] : []);

  // Companions met.
  for (const c of state.companions) {
    if (!hasMetCompanion(state, c.id)) continue;
    add({ id: `c:${c.id}`, name: c.name, kind: "companion", title: c.title, text: c.bio, art: c.portraitUrl, tall: true }, bare(c.name));
  }

  // Story terms from the chapter they appear in (each `later` text stands alone and replaces the first once reached).
  for (const t of STORY_TERMS) {
    if (chapter < t.from) continue;
    const later = (t.later ?? []).filter((l) => chapter >= l.from).sort((a, b) => b.from - a.from)[0];
    add(
      {
        id: `s:${t.id}`,
        name: t.name,
        kind: t.kind,
        title: t.title,
        text: later?.text ?? t.text,
        art: t.art ? artFor(t.art.category, t.art.id, "mid") : undefined,
      },
      t.aliases ?? []
    );
  }

  // Realms and their Sons of Destiny. A story-led game lists a realm from the chapter its campaign is called in
  // (Names & lore held every Son of Destiny and his card at minute 20); Lin Feng, the Script's hero, from the start.
  const led = Boolean(state.storyLed);
  for (const [ri, r] of REALM_TARGETS.entries()) {
    const reached = !led || chapter >= (r.minChapter ?? 1);
    if (!reached && ri > 0) continue;
    if (reached) add({ id: `r:${r.id}`, name: r.name, kind: "realm", title: r.realmTier, text: r.desc, art: artFor("domains", r.id, "mid") }, REALM_SHORT[r.id] ?? []);
    add({ id: `f:${r.id}`, name: r.enemyName, kind: "foe", title: r.enemyTitle, text: r.miniStory, art: artFor("invaders", r.id, "mid"), tall: true });
  }
  // The Archive's factions and histories, once recorded (Cloudpeak, the Righteous Alliance, the Upper Tribunal…).
  for (const a of buildLoreArchiveEntries(state)) {
    if (!a.unlocked || a.category !== "world") continue;
    if (a.id !== "world_cloudpeak_sect" && a.subCategory !== "Factions & Histories") continue;
    const short = a.id === "world_cloudpeak_sect" ? ["Cloudpeak"] : [];
    add({ id: `a:${a.id}`, name: a.title, kind: a.id.startsWith("world_fall") ? "lore" : "faction", title: a.subtitle, text: a.loreText, art: a.imageUrl }, [...noThe(a.title), ...short]);
  }
  // Cities once you can travel, regions once you hunt.
  for (const city of led && !featureOpen(state, "travel") ? [] : CITIES) {
    add({ id: `t:${city.id}`, name: city.name, kind: "city", title: city.subtitle, text: city.desc, art: artFor("cities", city.id, "mid") });
  }
  (led && !featureOpen(state, "hunt") ? [] : ZONES).forEach((z, zi) => {
    const lore = REGION_GATHERING[zi]?.lore;
    add({ id: `z:${z.id}`, name: z.name, kind: "region", title: z.subtitle, text: lore ? `${z.desc}\n\n${lore}` : z.desc, art: artFor("zones", z.id, "mid") }, noThe(z.name));
  });

  // Items: their own sheet (what it is, where to find it).
  const item = (kind: ItemKind, key: string, name: string) => add({ id: `i:${kind}:${key}`, name, kind: "item", title: "", text: "", item: { kind, key } });
  for (const p of PILLS) item("pill", p.key, p.name);
  for (const r of Object.values(RESOURCES)) item("resource", r.key, r.name);
  for (const [k, c] of Object.entries(CROPS)) item("crop", k, c.name);
  for (const d of DISHES) item("dish", d.id, d.name);
  for (const s of SCROLL_RECIPES) item("scroll", s.key, s.name);

  const all = [...forms.keys()].sort((a, b) => b.length - a.length).map(esc);
  // Whole words only: not inside a longer name, and a possessive (“Yun Xi’s”) still counts.
  const pattern = all.length ? new RegExp(`(?<![\\p{L}\\p{N}])(${all.join("|")})(?![\\p{L}\\p{N}])`, "gu") : null;
  return { entries, forms, pattern };
}

export type LoreSegment = string | { id: string; text: string };

/** A passage cut where its names are: each entry linked once (its first mention), `skip` never (the one you talk with). */
export function loreSegments(text: string, g: Glossary, skip?: ReadonlySet<string>, seen = new Set<string>()): LoreSegment[] {
  if (!g.pattern || !text) return [text];
  const out: LoreSegment[] = [];
  let last = 0;
  g.pattern.lastIndex = 0;
  for (let m = g.pattern.exec(text); m; m = g.pattern.exec(text)) {
    const id = g.forms.get(m[1]);
    if (!id || seen.has(id) || skip?.has(id)) continue;
    seen.add(id);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ id, text: m[1] });
    last = m.index + m[1].length;
  }
  if (last === 0) return [text];
  if (last < text.length) out.push(text.slice(last));
  return out;
}
