// Drop-in art: any image saved under src/art/gemini/<category>/<id>.svg (or .webp/.png/.jpg)
// shows up in the game automatically — no code changes. See docs/ART_GUIDE.md for the list of
// every asset, its file name and a prompt.
//
//   creatures/<monsterId>.svg        hunting-ground creatures (World › Hunt, Bestiary)
//   dao/<node id>, pastimes/<id>, tribulations/<type>, trails/<tier>, encounters/<kind>   icons (ICONS_BRIEF.md)
//   cubs/<zoneId>.webp               a guardian's cub (Character › Pets; CUBS_BRIEF.md; cut-out squares)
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
//   ventures/<companionId>.webp, ventures/trouble_<type>.webp   court patronage (VENTURES_BRIEF.md; 16:9)
//   throne/hall, throne/hall_empress, throne/conclave, throne/seal_rite, audience/<petitionId>   the Throne Audience (THRONE_BRIEF.md; 16:9)
//   seals/<officeId>, petitioners/<figure>   office seals (cut-out squares) and petitioners (cut-out full figures)
//   sworn/<companionId>.webp        a realm sovereign sworn to you (the Sworn ceremony; SWORN_BRIEF.md; 9:16)
//   couples/<idA>_<idB>.webp        two companions together, ids in alphabetical order (game/couples.ts; COUPLES_BRIEF.md; 4:3 oil)
//   looks/<companionId>_<outfit>, boudoir/<companionId>_<theme>, nights/<companionId>_<theme>   more of each companion (companionWardrobe.ts)
import { SOFT_ART } from "./softArt";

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
  SMALL_FILES = import.meta.glob("../art/gemini/{items,gear,skills,outfits,creatures,techniques,spots,blessings,roots,trophies,keepsakes,treasures,ventures,seals,cubs,dao,pastimes,tribulations,trails,encounters,roadgifts,ascent,zones,cities}/**/*.{webp,png,jpg}", {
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

// Mid-size copies (1080 px on the long side, vite.config.ts smallArtCopies) of the paintings drawn inside a page: a
// scene, a banner, a tile. Full-screen paintings keep the original.
let MID_FILES: Record<string, string> = {};
try {
  MID_FILES = import.meta.glob("../art/gemini/{zones,figures,props,cities,domains,expeditions,invaders,ventures,throne,audience,petitioners,looks,bookpages,roads,steles,together,walkstories,halls,refinery,realmhall,realmplaces,realmportraits,realmnights,unwrittennights,concord,couples,ascent,seasons,lantern,undertakings,ties}/**/*.{webp,png,jpg}", {
    eager: true,
    query: "?mid",
    import: "default",
  }) as Record<string, string>;
} catch {
  MID_FILES = {};
}
const MID_BY_KEY = new Map<string, string>();
for (const [path, url] of Object.entries(MID_FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(webp|png|jpg)$/.exec(path);
  if (m) MID_BY_KEY.set(m[1], url);
}

// Tile copies (432 px on the short side, vite.config.ts smallArtCopies) of the story paintings, for the Gallery's
// tiles and other small previews of them: `thumbFor(url)`. The lightbox and the books keep the originals.
let THUMB_FILES: Record<string, string> = {};
try {
  THUMB_FILES = import.meta.glob("../art/gemini/{books,tale,talks,story,chapters,milestones,joint,dreams,nights,boudoir,walkintimate,weddings,moments,looks,unwritten,hero,figures,undertakings,ties}/**/*.{webp,png,jpg}", {
    eager: true,
    query: "?thumb",
    import: "default",
  }) as Record<string, string>;
} catch {
  THUMB_FILES = {};
}
const THUMB_BY_KEY = new Map<string, string>();
for (const [path, url] of Object.entries(THUMB_FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(webp|png|jpg)$/.exec(path);
  if (m) THUMB_BY_KEY.set(m[1], url);
}

// A painting (webp/png/jpg) always wins over an SVG sketch with the same id, so a painted
// replacement can simply be dropped next to the old placeholder.
const RANK: Record<string, number> = { svg: 0, jpg: 1, png: 2, webp: 3 };
const BY_KEY = new Map<string, string>();
const RANK_OF = new Map<string, number>();
for (const [path, url] of Object.entries(FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(svg|webp|png|jpg)$/.exec(path);
  // Saved small and stretched up (data/softArt.ts): not shown until redrawn; its place falls back as if unpainted.
  if (!m || SOFT_ART.has(m[1])) continue;
  const rank = RANK[m[2]] ?? 0;
  if ((RANK_OF.get(m[1]) ?? -1) > rank) continue;
  BY_KEY.set(m[1], url);
  RANK_OF.set(m[1], rank);
}

/** URL of a Gemini-made image, e.g. artFor("creatures", "bamboo_hollows_silver_kit"), or undefined. With `true`, its
 *  192 px icon copy where one exists (for pictures drawn at 64 px or less); with "mid", its 1080 px copy (a region
 *  painting, figure, prop, city or domain drawn inside a page); with "tile", its 432 px copy (a figure in the hunt or
 *  a work scene, drawn about 130 px tall: five 1000 px figures were held in memory for it); else the original. */
/** Slots shown in another painting for now (game/realmHall.ts faceSwaps: Chi Yue wearing her face from before the
 *  grey), set from the app's state; the Gallery reads past them (rawArt). */
let SWAPS: ReadonlyMap<string, string> = new Map();
let swapsOn = true;
export function setArtSwaps(pairs: Record<string, string>): void {
  SWAPS = new Map(Object.entries(pairs).filter(([, to]) => BY_KEY.has(to)));
}
/** Run `fn` with every slot in its own painting (the Gallery lists each picture once, under its own name). */
export function rawArt<T>(fn: () => T): T {
  const was = swapsOn;
  swapsOn = false;
  try {
    return fn();
  } finally {
    swapsOn = was;
  }
}

export function artFor(category: string, id: string, size: boolean | "mid" | "tile" = false): string | undefined {
  const own = `${category}/${id}`;
  const key = (swapsOn && SWAPS.size && SWAPS.get(own)) || own;
  const url = BY_KEY.get(key);
  if (!size || !url || url.endsWith(".svg")) return url;
  if (size === "mid") return MID_BY_KEY.get(key) ?? url;
  if (size === "tile") return THUMB_BY_KEY.get(key) ?? MID_BY_KEY.get(key) ?? url;
  return SMALL_BY_KEY.get(key) ?? MID_BY_KEY.get(key) ?? url;
}

const KEY_OF_URL = new Map<string, string>();
for (const [key, url] of BY_KEY) KEY_OF_URL.set(url, key);

/** The tile copy of a drop-in painting, given its original URL (as stored in lore entries); else the mid or small
 *  copy, else the URL itself. */
export function thumbFor(url: string): string {
  const key = KEY_OF_URL.get(url);
  if (!key) return url;
  return THUMB_BY_KEY.get(key) ?? MID_BY_KEY.get(key) ?? url;
}

// Any copy's URL (original, mid or tile) back to its key, for faceFor.
const KEY_OF_ANY_URL = new Map<string, string>(KEY_OF_URL);
for (const m of [MID_BY_KEY, THUMB_BY_KEY]) for (const [key, url] of m) KEY_OF_ANY_URL.set(url, key);

// The oil paintings: the rare, more lifelike ones (her realm nights, the Unwritten nights, the Concord, the pairs'
// paintings). The seasons' boudoir sets are close but drawn with ink outlines, and there are 250 of them: they are
// not counted.
const OIL_ART = /^(realmnights|unwrittennights|concord|couples)\//;
/** Whether a painting (any of its URLs) is one of the oil paintings: the Archive foils their tiles (`HoloFoil`). */
export function isOilArt(url: string): boolean {
  const key = KEY_OF_ANY_URL.get(url);
  return key !== undefined && OIL_ART.test(key);
}

/** The tile copy (432 px on the short side) of a drop-in painting, given any of its URLs: thumbFor knows the originals
 *  only. The roster's portrait grid drew season outfits at up to 1200 x 1600 in a 110 px tile (frame drops, Dec 2026). */
export function tileFor(url: string): string {
  const key = KEY_OF_ANY_URL.get(url);
  return (key && THUMB_BY_KEY.get(key)) || url;
}

/** The smallest copy of a drop-in painting for a face drawn at 128 px or less (a roster portrait, a chat avatar),
 *  given any of its URLs: the icon copy, else the tile copy, else the URL itself. */
export function faceFor(url: string): string {
  const key = KEY_OF_ANY_URL.get(url);
  if (!key || url.endsWith(".svg")) return url;
  return SMALL_BY_KEY.get(key) ?? THUMB_BY_KEY.get(key) ?? url;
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
