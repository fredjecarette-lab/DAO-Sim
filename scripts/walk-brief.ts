// Writes docs/gemini-content/WALK_BRIEF.md: the Gemini brief for the Spirit Walk's roads (game/walkEngine.ts):
// each region's own ink strip (the walk scene changes as you travel there), the two waypoints and two steles of
// every road, a painting of each companion on the road with you, and the keepsake they give you at 1,000 li.
// Until a picture exists the walk keeps its fallback (the common strip with the region painting fading in behind
// it, the region painting for waypoints and steles, an outfit look for the li-together scene, a seal for the gift).
// Only what is still missing is listed.
//
//   npx tsx scripts/walk-brief.ts                 (writes the brief)
//   npx tsx scripts/walk-brief.ts --zip <out.zip> (also packs it with references)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { ZONES } from "../src/data/martial/zones";
import { WALK_ROUTES } from "../src/data/walkRoutes";
import { WALK_TOGETHER } from "../src/data/walkTogether";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { existingArt, WALK_LAYERS } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/WALK_BRIEF.md");
const art = existingArt();
const has = (cat: string, id: string) => art.get(cat)?.has(id) ?? false;
const roster = createFullCompanionRoster();
const byId = new Map(roster.map((c) => [c.id, c]));
const plain = (s: string) => s.replace(/\{fullName\}|\{name\}|\{surname\}/g, "the Sovereign").replace(/\{mate\}/g, "the companion").replace(/\|/g, "/");
const zoneName = (id: string) => ZONES.find((z) => z.id === id)?.name ?? id;

const LAYER_SPEC: Record<string, { size: string; bg: string; holds: string }> = {
  sky: { size: "2400 × 560", bg: "opaque", holds: "the region's sky and weather, the farthest haze (does not move)" },
  far: { size: "1920 × 560", bg: "transparent above and below the shapes", holds: "the region's distant skyline: peaks, mesas, towers, isles" },
  mid: { size: "1600 × 560", bg: "transparent above", holds: "the region's middle distance: its trees, cliffs, water, ruins" },
  near: { size: "1200 × 560", bg: "transparent above the ground", holds: "the ground the hero walks on, with the path on the red line" },
  fore: { size: "1680 × 560", bg: "transparent except the bottom ~15%", holds: "the region's low foreground: grass, reeds, stones, ice, ash" },
};

// ─── what is missing ───
const strips = ZONES.map((z) => ({ zone: z, route: WALK_ROUTES.find((r) => r.zoneId === z.id), layers: WALK_LAYERS.filter((l) => !has("walk", `${z.id}_${l}`)) })).filter((s) => s.layers.length);
const roads = WALK_ROUTES.flatMap((r) => r.waypoints.map((w, i) => ({ r, w, id: `${r.zoneId}_${i + 1}` }))).filter((x) => !has("roads", x.id));
const steles = WALK_ROUTES.flatMap((r) => r.steles.map((s, i) => ({ r, s, id: `${r.zoneId}_${i}` }))).filter((x) => !has("steles", x.id));
const walkers = Object.keys(WALK_TOGETHER).filter((id) => byId.has(id));
const together = walkers.filter((id) => !has("together", id));
const gifts = walkers.map((id) => ({ id, k: WALK_TOGETHER[id].find((m) => m.keepsake)?.keepsake })).filter((g) => g.k && !has("roadgifts", g.id));
const total = strips.reduce((n, s) => n + s.layers.length, 0) + roads.length + steles.length + together.length + gifts.length;

const who = (id: string) => {
  const c = byId.get(id)!;
  return `${c.name} (${c.gender === "male" ? "he" : "she"})`;
};

const md = `# Gemini brief: the Spirit Walk's roads (${total} pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/walk-brief.ts\`. Pictures that already exist are not listed.

## What they are for
On the Spirit Walk the Sovereign walks, with a companion at their side, along a road to one of the world's fourteen
regions. The walk is a side-scrolling ink landscape; on the way they pass two waypoints and find old steles, and
the longer a companion walks with you, the more you share: at 100, 300 and 1,000 li together there is a scene, and
at 1,000 li they give you a keepsake to mark the road. Every picture here belongs to that road.

Five kinds, in order of importance:

1. **Region strips** (${strips.reduce((n, s) => n + s.layers.length, 0)}): the walk scene's layers repainted for each region, so the player sees the land change as they travel. **Sky, far and mid matter most**; near and fore are welcome but optional (without them the common ones stay).
2. **Together paintings** (${together.length}): the companion and the Sovereign on the road.
3. **Keepsakes** (${gifts.length}): the gift at 1,000 li, as an icon.
4. **Waypoints** (${roads.length}): the two landmarks on each road.
5. **Steles** (${steles.length}): the carved stones found on each road.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the region paintings in \`references/regions/\`
  and the walk strip in \`references/walk/\`. Confident ink, soft washes, a touch of gold.
- Companions must look **exactly** like their references (face, hair, colours, outfit).
- No text, no frame, no seals or signatures in any picture. Stele inscriptions are **not** written out: the game
  prints the words beside the painting; carve suggestive, illegible characters.

---

## 1. Region strips: \`walk/<region>_<layer>.webp\`

The walk scene is ${"`"}280 px${"`"} tall on the phone and drawn at 2×. Each layer is a strip that **repeats left to right**:
its right edge must continue seamlessly into its left edge. The layers slide past at different speeds (far slowest,
fore fastest). Paint each region's strips with **the same shapes and heights as the common strip** in
\`references/walk/\` (\`walk_*_reference.png\` show what each layer holds, at 2× size), but filled with that region's
land, colours, plants and weather, as in its painting (\`references/regions/<region>.webp\`).

| Layer | Size (px) | Background | Holds |
|---|---|---|---|
${WALK_LAYERS.map((l) => `| \`${l}\` | ${LAYER_SPEC[l].size} | ${LAYER_SPEC[l].bg} | ${LAYER_SPEC[l].holds} |`).join("\n")}

- **The near layer's path must follow the red line** in \`references/walk/walk_near_path_guide.png\`: the hero's feet are
  placed on that curve, in every region (a bamboo track, a frozen trail, a causeway of black glass… but on that line).
  The line only marks the place: never paint it red, and never copy the guide's sketched trees.
- No dark bars or borders at the left and right ends; nothing solid below the far shapes; fore has no pale or dark
  blocks, only low growth along its bottom strip.
- Keep the upper half of the near and fore layers empty (the hero, the companion and the sky show there).
- Soft ink, not busy: the game adds its own drifting mist and stardust on top.
- Exact sizes, please: the game tiles them.

${strips
  .map(({ zone, route, layers }) =>
    [
      `### ${zone.name} (\`${zone.id}\`)`,
      `- **Still needed:** ${layers.map((l) => `\`walk/${zone.id}_${l}.webp\``).join(", ")}`,
      `- **The land:** ${plain((zone as { desc?: string }).desc ?? "")}`,
      route ? `- **The road there (${route.road}):** ${plain(route.arrival.text)}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  )
  .join("\n\n")}

---

## 2. Together paintings: \`together/<companion>.webp\` (4:5, 1200 × 1500 px)

A full-screen painting of **the companion and the Sovereign walking a road together**, shown at their 100, 300 and
1,000 li scenes. A story CG, not a pose: the two of them in the middle of the journey, the companion doing something
true to them (the scenes below say what), the road and the land around them, light and weather. The Sovereign
(\`references/hero.webp\`) may be seen from behind or half turned; the companion leads. Warm and intimate, not posed for the
viewer. Keep faces in the upper-middle part (the text sits on the lower fifth).

${together
  .map((id) => {
    const ms = WALK_TOGETHER[id];
    return [
      `### \`together/${id}.webp\` · ${who(id)}`,
      `- **References:** references/companions/${id}_portrait.webp and _figure.webp`,
      ...ms.map((m) => `- **${m.li} li, “${m.title}”:** ${plain(m.text)}`),
    ].join("\n");
  })
  .join("\n\n")}

---

## 3. Keepsakes: \`roadgifts/<companion>.webp\` (1024 × 1024, transparent)

The gift a companion gives at 1,000 li together. An **object icon**, cut out on transparency, like the game's item
icons: one object, centred, lit softly from the upper left, readable when drawn at 64 px. No hands, no background.

| File | Companion | The keepsake |
|---|---|---|
${gifts.map(({ id, k }) => `| \`roadgifts/${id}.webp\` | ${byId.get(id)!.name} | **${plain(k!.name)}**: ${plain(k!.desc)} |`).join("\n")}

---

## 4. Waypoints: \`roads/<region>_<1|2>.webp\` (16:9, 1600 × 900 px)

The landmarks a third and two thirds of the way along each road. A landscape painting of the place as the text
describes it, seen by a traveller on the road (no companion needed; a tiny far figure is fine). Each its own angle and
light. Reference: the region painting the road leads to.

${roads.map(({ r, w, id }) => `### \`roads/${id}.webp\` · ${w.name}\n- **On the road to:** ${zoneName(r.zoneId)} (${r.road})\n- **The place:** ${plain(w.text)}`).join("\n\n")}

---

## 5. Steles: \`steles/<region>_<0|1>.webp\` (16:9, 1600 × 900 px)

An old carved stone by the road, and its setting: the stone is the subject, near the centre, with the land behind it.
Each stone should look like its story (a teacher's marker, a grave, a boundary post, a lover's vow…). The game shows the
inscription's words beside it, so carve **illegible** characters only.

${steles.map(({ r, s, id }) => `### \`steles/${id}.webp\` · ${plain(s.title)}\n- **On the road to:** ${zoneName(r.zoneId)} (${r.road})\n- **Carved on it:** ${plain(s.inscription)}\n- **Its story:** ${plain(s.note)}`).join("\n\n")}

---

## What to deliver
\`\`\`
walk-batch-N.zip
  walk/<region>_<sky|far|mid|near|fore>.webp
  together/<companion>.webp
  roadgifts/<companion>.webp
  roads/<region>_<1|2>.webp
  steles/<region>_<0|1>.webp
\`\`\`
File names exactly as above. Any number per batch; the region strips first, please.

## Thank you
If a region's strip makes the player feel they have truly left the mountain and arrived somewhere else, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(
  `Wrote ${path.relative(ROOT, OUT)}: ${total} pictures (${strips.reduce((n, s) => n + s.layers.length, 0)} strips, ${together.length} together, ${gifts.length} keepsakes, ${roads.length} waypoints, ${steles.length} steles).`,
);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "walk-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "WALK_BRIEF.md"));
  const dir = (p: string) => (fs.mkdirSync(path.join(tmp, p), { recursive: true }), path.join(tmp, p));
  const cp = (from: string, to: string) => fs.existsSync(from) && fs.copyFileSync(from, to);
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  const regions = dir("references/regions");
  for (const z of ZONES) cp(path.join(ROOT, "src/art/gemini/zones", `${z.id}.webp`), path.join(regions, `${z.id}.webp`));
  const walk = dir("references/walk");
  for (const l of WALK_LAYERS) cp(path.join(ROOT, "src/art/gemini/walk", `${l}.webp`), path.join(walk, `${l}.webp`));
  for (const f of fs.readdirSync(path.join(ROOT, "docs/art-guides")).filter((f) => f.startsWith("walk_"))) cp(path.join(ROOT, "docs/art-guides", f), path.join(walk, f));
  const comps = dir("references/companions");
  for (const id of new Set([...together, ...gifts.map((g) => g.id)])) {
    cp(path.join(ROOT, "src/art/gemini/figures/companions", `${id}.webp`), path.join(comps, `${id}_figure.webp`));
    const portrait = COMPANION_ART_SETS[id]?.[0] ?? byId.get(id)?.portraitUrl;
    if (portrait) cp(fromUrl(portrait), path.join(comps, `${id}_portrait.webp`));
  }
  cp(path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp"), path.join(tmp, "references/hero.webp"));
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
