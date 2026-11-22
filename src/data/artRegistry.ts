// Drop-in art: any image saved under src/art/gemini/<category>/<id>.svg (or .webp/.png/.jpg)
// shows up in the game automatically — no code changes. See docs/ART_GUIDE.md for the list of
// every asset, its file name and a prompt.
//
//   creatures/<monsterId>.svg        hunting-ground creatures (World › Hunt, Bestiary)
//   zones/<zoneId>.svg               hunting-ground banners
//   gear/slot/<slot>.svg             one icon per equipment slot (weapon, offhand, head, …)
//   gear/recipe/<recipeId>.svg       a specific piece (e.g. legendary_<zoneId>)
//   items/<kind>/<key>.svg           resource, pill, scroll, dish, tool, crop, pet
//   maps/world.webp                  the World map painting (1000 × 2600 frame, docs/art-guides/)
//   maps/sect.webp, maps/sect_<style>.webp   the Sect mountain painting (1000 × 1560 frame)
//   minigames/<minigameId>.webp      backdrop behind a minigame (portrait 3:4, dark, quiet)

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

const BY_KEY = new Map<string, string>();
for (const [path, url] of Object.entries(FILES)) {
  const m = /\.\.\/art\/gemini\/(.+)\.(svg|webp|png|jpg)$/.exec(path);
  if (m) BY_KEY.set(m[1], url);
}

/** URL of a Gemini-made image, e.g. artFor("creatures", "bamboo_hollows_silver_kit"), or undefined. */
export function artFor(category: string, id: string): string | undefined {
  return BY_KEY.get(`${category}/${id}`);
}

/** How many drop-in images exist (for the art guide / debugging). */
export function artCount(): number {
  return BY_KEY.size;
}
