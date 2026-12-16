// Brief for Gemini: the realm maidens' halls (components/world/RealmHall.tsx, words in src/data/realmHalls):
// - `realmhall/<realm>_hall`, `_throne`, `_chamber`, `_treasury`: 9:16, the full-screen backdrop of each room;
// - `realmplaces/<realm>_<place id>`: 16:9, the five places of her realm (backdrop, tile and strolls);
// - `gear/recipe/regalia_<realm>_<slot>`: cut-out squares, the five pieces of her realm's regalia;
// - `realmportraits/<her id>_<place|regalia|secret>`: 4:5, her portraits found in her realm.
// Until painted, rooms show the realm's painting (domains/<realm>) and regalia their slot's drawing.
// Writes docs/gemini-content/REALM_HALLS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/realm-halls-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { REALM_TARGETS } from "../src/data/gameData";
import { REALM_HALLS } from "../src/data/realmHalls";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");
/** The writers' notes name a shape; the brief's format lines rule, so drop it from the description. */
const noShape = (s: string) => s.replace(/\s*(?:Vertical |Portrait |Landscape )?(?:9:16|4:5|16:9)(?: portrait| landscape)?[,.;]?/gi, "").replace(/;\s*$/, ".").trim();

type Row = { file: string; kind: "room" | "place" | "regalia" | "portrait"; what: string; realmId: string };

const TREASURY = (name: string, setName: string) =>
  `${name}'s treasury vault, empty of people: the five pieces of the ${setName} displayed on stands and racks in her realm's colours (a weapon, a crown or headpiece, a robe of armour on a form, a mantle, a pair of gauntlets), lamplight on lacquer and gold, treasure chests, her realm's emblem carved above.`;

const realmName = (id: string) => REALM_TARGETS.find((r) => r.id === id)?.name ?? id;

function build() {
  const rows: Row[] = [];
  for (const h of REALM_HALLS) {
    const name = REALM_TARGETS.find((r) => r.id === h.realmId)?.rulerName ?? h.companionId;
    const rooms: [string, string][] = [
      ["hall", h.hallArt],
      ["throne", h.throneArt],
      ["chamber", h.chamberArt],
      ["treasury", TREASURY(name, h.regalia.setName)],
      ["market", `The market street of ${realmName(h.realmId)} by day, busy with small figures far off: stalls and awnings in the realm's colours, its own goods piled high (match the realm painting), banners, lanterns, the sovereign's hall high in the distance.`],
    ];
    for (const [room, what] of rooms) if (!artFile("realmhall", `${h.realmId}_${room}`)) rows.push({ file: `realmhall/${h.realmId}_${room}`, kind: "room", what: noShape(what), realmId: h.realmId });
    for (const p of h.places) if (!artFile("realmplaces", `${h.realmId}_${p.id}`)) rows.push({ file: `realmplaces/${h.realmId}_${p.id}`, kind: "place", what: `**${p.name}.** ${noShape(p.art)}`, realmId: h.realmId });
    for (const piece of h.regalia.pieces) {
      const id = `regalia_${h.realmId}_${piece.slot}`;
      if (!artFile("gear/recipe", id)) rows.push({ file: `gear/recipe/${id}`, kind: "regalia", what: `**${piece.name}** (${piece.slot}). ${piece.art}`, realmId: h.realmId });
    }
    // Her portraits, found in her realm (game/realmHall.ts hallPortraits): one per place, her regalia, and unguarded.
    const portraits: [string, string][] = [
      ...h.places.map((p): [string, string] => [p.id, `**${name} at ${p.name}**, walking it with the Sovereign: a pose of her own there (not standing to attention), the place behind her as in \`realmplaces/${h.realmId}_${p.id}\` (${noShape(p.desc)})`]),
      ["regalia", `**${name} in her ${h.regalia.setName}**, the realm's regalia worn by herself for once, every piece in her colours (${h.regalia.pieces.map((x) => x.name).join(", ")}), proud and armed, a sovereign at war.`],
      ["secret", `**${name}, unguarded**: alone with the Sovereign late in her private chambers, crown and court robes set aside, hair down, in a silk robe or lingerie (skin shown, tasteful), relaxed and warm, smiling at him: the woman no one in her court ever sees.`],
    ];
    for (const [key, what] of portraits) {
      const id = `${h.companionId}_${key}`;
      if (!artFile("realmportraits", id)) rows.push({ file: `realmportraits/${id}`, kind: "portrait", what, realmId: h.realmId });
    }
  }
  const by = (k: Row["kind"]) => rows.filter((r) => r.kind === k);
  const L: string[] = [];
  L.push(`# Gemini brief: the realm maidens' halls (${rows.length} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/realm-halls-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "The ten realm maidens are the pinnacle of the game: sovereigns of their realms whom the player courts, swears",
    "pacts with and weds. Each now has a **hall** the player walks into, full screen: her throne room, her private",
    "chambers, the five places of her realm, and her treasury holding her realm's **regalia** (a weapon and four",
    "pieces of armour she grants the player). Each realm keeps its own colours and light; match them to",
    "`references/<realm id>/realm` and her look to `references/<realm id>/sovereign`.",
    "",
    "**Style:** the game's painted xianxia look (the same hand as the realm paintings). No text, no frame, no seal.",
    ""
  );
  const rooms = by("room");
  if (rooms.length) {
    L.push(
      `## 1. Her rooms (${rooms.length}): \`realmhall/<realm id>_<room>.webp\``,
      "",
      "- **Format:** **portrait 9:16, 1080 × 1920 or larger**, full bleed: the full-screen backdrop of the room.",
      "- **Composition:** the drama in the **upper 45%** (the throne, the vault, her figure); the **lower half** calmer and",
      "  darker (floor, steps, water, silk), because the game lays a card of text over it.",
      "- `_hall`: the empty throne hall, no people. `_throne`: she seated on her throne in court robes, full figure, in",
      "  the upper half. `_chamber`: she at ease in her private rooms with the Sovereign (Mo Xuanye, seen from behind or",
      "  at the edge, the viewer's stand-in), warm and intimate. `_treasury`: the vault with the regalia on display, no people.",
      "  `_market`: the realm's market street, people small.",
      "",
      "| File | Realm | What to paint |",
      "|---|---|---|",
      ...rooms.map((r) => `| \`${r.file}.webp\` | ${cell(realmName(r.realmId))} | ${cell(r.what)} |`),
      ""
    );
  }
  const places = by("place");
  if (places.length) {
    L.push(
      `## 2. The places of her realm (${places.length}): \`realmplaces/<realm id>_<place id>.webp\``,
      "",
      "- **Format:** **16:9 landscape, 1920 × 1080**, full bleed. Shown whole in a frame, as a wide tile, and behind the",
      "  place's notes of lore. An establishing shot of the place; no people, or one small figure far off.",
      "",
      "| File | Realm | What to paint |",
      "|---|---|---|",
      ...places.map((r) => `| \`${r.file}.webp\` | ${cell(realmName(r.realmId))} | ${cell(r.what)} |`),
      ""
    );
  }
  const regalia = by("regalia");
  if (regalia.length) {
    L.push(
      `## 3. Her realm's regalia (${regalia.length}): \`gear/recipe/regalia_<realm id>_<slot>.webp\``,
      "",
      "- **Format:** **square 1024 × 1024**, the single object, **transparent background**, centred, filling about 80%.",
      "  No text, no frame. Must read at 48 px (gear icons). The finest gear in the game: legendary, in her colours.",
      "- Match the existing gear icons in `references/gear_*` for the painted icon style.",
      "",
      "| File | Realm | What to paint |",
      "|---|---|---|",
      ...regalia.map((r) => `| \`${r.file}.webp\` | ${cell(realmName(r.realmId))} | ${cell(r.what)} |`),
      ""
    );
  }
  const portraits = by("portrait");
  if (portraits.length) {
    L.push(
      `## 4. Her portraits (${portraits.length}): \`realmportraits/<her id>_<place id|regalia|secret>.webp\``,
      "",
      "- **Format:** **portrait 4:5, 1080 × 1350 or larger**, full bleed. Secrets the player finds in her realm: each a",
      "  **different pose** of her, never her standard standing figure. Her face, hair and outfit exactly as",
      "  `references/<realm id>/sovereign`; the setting in her realm's colours (`references/<realm id>/realm`).",
      "- She fills most of the frame (knees up or full figure); the Sovereign at most a hand, a shoulder or a shadow.",
      "",
      "| File | Realm | What to paint |",
      "|---|---|---|",
      ...portraits.map((r) => `| \`${r.file}.webp\` | ${cell(realmName(r.realmId))} | ${cell(r.what)} |`),
      ""
    );
  }
  L.push("## What to deliver", "```", "realmhall/<realm id>_<hall|throne|chamber|treasury|market>.webp", "realmplaces/<realm id>_<place id>.webp", "gear/recipe/regalia_<realm id>_<slot>.webp", "realmportraits/<her id>_<place id|regalia|secret>.webp", "```", "");
  return { md: L.join("\n"), rows };
}

const { md, rows } = build();
const out = path.join(ROOT, "docs/gemini-content/REALM_HALLS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`REALM_HALLS_BRIEF.md: ${rows.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "realmhalls-"));
  fs.copyFileSync(out, path.join(tmp, "REALM_HALLS_BRIEF.md"));
  for (const realmId of new Set(rows.map((r) => r.realmId))) {
    const t = REALM_TARGETS.find((x) => x.id === realmId);
    const dir = path.join(tmp, "references", realmId);
    fs.mkdirSync(dir, { recursive: true });
    const refs: [string, string | undefined][] = [
      ["realm", artFile("domains", realmId)],
      ["sovereign", t ? artFile("figures/companions", t.linkedCompanionId) : undefined],
      ["throne_stage", artFile("campaign", `${realmId}_3`)],
    ];
    for (const [name, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, name + path.extname(f)));
  }
  const refs = path.join(tmp, "references");
  fs.mkdirSync(refs, { recursive: true });
  for (const id of ["relic_azure_mist_valley", "relic_frostveil_domain"]) {
    const f = artFile("gear/recipe", id);
    if (f) fs.copyFileSync(f, path.join(refs, `gear_${id}${path.extname(f)}`));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
