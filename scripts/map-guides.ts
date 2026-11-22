// Layout guides for painted maps: `npx tsx scripts/map-guides.ts` writes docs/art-guides/*.svg.
// Each guide is the exact frame of a map (World 1000 × 2600, Sect 1000 × 1560) with every place,
// road, hall and stroll spot the game draws on top of the painting. An illustrator paints the
// landscape so landmarks sit under those marks, saves it as src/art/gemini/maps/world.webp or
// sect.webp, and the game uses it with no code change (the overlays line up by construction).
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { MAP_H as W_H, MAP_W as W_W, PLACE_POS, ROADS } from "../src/components/world/inkWorldMapGeometry";

const out = "docs/art-guides";
mkdirSync(out, { recursive: true });

const grid = (w: number, h: number) =>
  Array.from({ length: Math.floor(w / 100) + 1 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="${h}"/>`).join("") +
  Array.from({ length: Math.floor(h / 100) + 1 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="${w}" y2="${i * 100}"/>`).join("");
const gridLabels = (w: number, h: number) =>
  Array.from({ length: Math.floor(h / 100) + 1 }, (_, i) => `<text x="6" y="${i * 100 - 4}">${i * 100}</text>`).join("") +
  Array.from({ length: Math.floor(w / 100) + 1 }, (_, i) => `<text x="${i * 100 + 4}" y="14">${i * 100}</text>`).join("");

function svg(w: number, h: number, body: string, title: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<title>${title}</title>
<rect width="${w}" height="${h}" fill="#f2f0ea"/>
<g stroke="#000" stroke-opacity=".08">${grid(w, h)}</g>
<g font-family="sans-serif" font-size="11" fill="#999">${gridLabels(w, h)}</g>
${body}
</svg>
`;
}

// ---- World map
const roads = ROADS.map(([a, b, via]) => {
  const pts = [PLACE_POS[a], ...via, PLACE_POS[b]].map((p) => p.join(",")).join(" ");
  return `<polyline points="${pts}" fill="none" stroke="#a8322a" stroke-width="4" stroke-dasharray="10 8"/>`;
}).join("\n");
const places = Object.entries(PLACE_POS)
  .map(
    ([id, [x, y]]) =>
      `<circle cx="${x}" cy="${y}" r="70" fill="#2f7d62" fill-opacity=".12" stroke="#2f7d62" stroke-width="2"/>` +
      `<circle cx="${x}" cy="${y}" r="5" fill="#15151a"/>` +
      `<text x="${x}" y="${y + 92}" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#15151a">${id}</text>`
  )
  .join("\n");
const worldKeepClear =
  `<rect x="40" y="60" width="140" height="140" fill="#a8853a" fill-opacity=".15" stroke="#a8853a"/>` +
  `<text x="110" y="220" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#a8853a">compass (drawn live)</text>`;
writeFileSync(
  `${out}/world_map_guide.svg`,
  svg(W_W, W_H, `${roads}\n${places}\n${worldKeepClear}`, "World map guide: 1000 x 2600. Green circles = place landmarks (buttons sit on the dot); red = roads the traveller walks.")
);

// ---- Sect map (spots live in a .tsx with image imports, so they are read from the source text)
const src = readFileSync("src/components/sect/MountainSectMap.tsx", "utf8");
const spots = [...src.matchAll(/^\s+(\w+): \{ x: (\d+), y: (\d+) \},$/gm)].map((m) => ({ id: m[1], x: +m[2], y: +m[3] }));
const strollBlock = /const STROLL_SPOTS = \[([\s\S]*?)\];/.exec(src)?.[1] ?? "";
const stroll = [...strollBlock.matchAll(/x: (\d+), y: (\d+)/g)].map((m) => ({ x: +m[1], y: +m[2] }));
const sectH = 1560;
const halls = spots
  .map(
    ({ id, x, y }) =>
      `<circle cx="${x}" cy="${y}" r="78" fill="#a8853a" fill-opacity=".14" stroke="#a8853a" stroke-width="2"/>` +
      `<circle cx="${x}" cy="${y}" r="5" fill="#15151a"/>` +
      `<text x="${x}" y="${y + 104}" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#15151a">${id}</text>`
  )
  .join("\n");
const walkers = stroll
  .map(({ x, y }, i) => `<circle cx="${x}" cy="${y}" r="22" fill="#2f7d62" fill-opacity=".25" stroke="#2f7d62"/><text x="${x + 28}" y="${y + 6}" font-family="sans-serif" font-size="14" fill="#2f7d62">stroll ${i + 1}</text>`)
  .join("\n");
writeFileSync(
  `${out}/sect_map_guide.svg`,
  svg(1000, sectH, `${halls}\n${walkers}`, "Sect map guide: 1000 x 1560. Gold circles = hall medallions (drawn by the game on top); green = companions strolling (paths/stairs).")
);
console.log(`halls ${spots.length}, stroll ${stroll.length}, places ${Object.keys(PLACE_POS).length}, roads ${ROADS.length}`);
