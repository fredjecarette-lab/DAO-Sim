// Drop-in art: any image saved under src/art/gemini/<category>/<id>.svg (or .webp/.png/.jpg)
// shows up in the game automatically — no code changes. See docs/ART_GUIDE.md for the list of
// every asset, its file name and a prompt.
//
//   creatures/<monsterId>.svg        hunting-ground creatures (World › Hunt, Bestiary)
//   zones/<zoneId>.svg               the fourteen regions: hunting grounds and the gathering crafts' regions
//   gear/slot/<slot>.svg             one icon per equipment slot (weapon, offhand, head, …)
//   gear/recipe/<recipeId>.svg       a specific piece (e.g. legendary_<zoneId>)
//   items/<kind>/<key>.svg           resource, pill, scroll, dish, tool, crop, pet
//   maps/world.webp                  the World map painting (1000 × 2600 frame, docs/art-guides/)
//   maps/sect.webp, maps/sect_<style>.webp   the Sect mountain painting (1000 × 1560 frame)
//   minigames/<minigameId>.webp      backdrop behind a minigame (portrait 3:4, dark, quiet)
//   expeditions/<id>.webp            a secret realm (World › Expeditions)
//   cities/<cityId>.webp, domains/<realmId>.webp   cities and the ten domains (world map place sheet)
//   (places: docs/gemini-content/PLACES_BRIEF.md; all 16:9 landscapes)

// Vite fills this in at build time; outside Vite (engine tests, scripts) there's simply no art.
let FILES: Record<string, string> = {};
try {
  FILES = import.meta.glob("../art/gemini/**/*.{svg,webp,png,jpg}", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>;
} catch {
  FILES = {};
}

// Small icon copies (192 px, written by the build: vite.config.ts smallArtCopies) of the pictures lists draw tiny.
let SMALL_FILES: Record<string, string> = {};
try {
  SMALL_FILES = import.meta.glob("../art/gemini/{items,gear,skills,outfits,creatures,techniques,spots,blessings,roots,trophies,keepsakes,treasures}/**/*.{webp,png,jpg}", {
    eager: true,
    query: "?small",
    import: "default",
  }) as Record<string, string>;
} catch {
  SMALL_FILES = {};
}
const SMALL_BY_KEY = new Map<string, string>();
for (const [path, url] of Object.entries(SMALL_FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(webp|png|jpg)$/.exec(path);
  if (m) SMALL_BY_KEY.set(m[1], url);
}

// A painting (webp/png/jpg) always wins over an SVG sketch with the same id, so a painted
// replacement can simply be dropped next to the old placeholder.
const RANK: Record<string, number> = { svg: 0, jpg: 1, png: 2, webp: 3 };
const BY_KEY = new Map<string, string>();
const RANK_OF = new Map<string, number>();
for (const [path, url] of Object.entries(FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(svg|webp|png|jpg)$/.exec(path);
  if (!m) continue;
  const rank = RANK[m[2]] ?? 0;
  if ((RANK_OF.get(m[1]) ?? -1) > rank) continue;
  BY_KEY.set(m[1], url);
  RANK_OF.set(m[1], rank);
}

/** URL of a Gemini-made image, e.g. artFor("creatures", "bamboo_hollows_silver_kit"), or undefined. With `small`, its
 *  192 px icon copy where one exists (for pictures drawn at 64 px or less), else the original. */
export function artFor(category: string, id: string, small = false): string | undefined {
  const key = `${category}/${id}`;
  const url = BY_KEY.get(key);
  if (!small || !url || url.endsWith(".svg")) return url;
  return SMALL_BY_KEY.get(key) ?? url;
}

/** How many drop-in images exist (for the art guide / debugging). */
export function artCount(): number {
  return BY_KEY.size;
}

/** Every drop-in picture under these categories (e.g. "items", "gear", "creatures"), for the loading
 *  screen: the small pictures lists are made of. */
export function artUrls(prefixes: string[], small = false): string[] {
  const out: string[] = [];
  for (const [key, url] of BY_KEY)
    if (prefixes.some((p) => key === p || key.startsWith(`${p}/`))) out.push((small && !url.endsWith(".svg") && SMALL_BY_KEY.get(key)) || url);
  return out;
}
