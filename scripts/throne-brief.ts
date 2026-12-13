// Writes docs/gemini-content/THRONE_BRIEF.md: ONE brief for all the Throne Audience's art still missing (game/throne.ts).
// The Hall of the Sovereign (throne/hall: its sheet, the sect map medallion, the audience's last fallback; hall_empress
// with the Empress's seat, conclave with the Alliance's banners), the appointment rite (throne/seal_rite: every Seal
// scene), one cut-out seal per office (seals/<office>), one cut-out full figure per kind of petitioner
// (petitioners/<figure>), and a 16:9 painting for every grave case (audience/<petition id>, read from the petitions
// at run time, its case as the prompt). Until they exist: the Inner Pavilion's painting, the companion's portrait, an
// ink seal, no figure, the region's or the hall's painting. Only what is still missing is listed.
//
//   npx tsx scripts/throne-brief.ts                 (writes the brief)
//   npx tsx scripts/throne-brief.ts --zip <out.zip> (also packs it with the best fits' portraits and a hall reference)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { OFFICES } from "../src/data/throne/offices";
import { PETITIONS } from "../src/data/throne/petitions";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { PETITIONER_FIGURES, existingArt } from "./art-catalogue";
import { REALM_REGION } from "../src/game/realmCourts";
import { DOMAIN_COURTS } from "../src/data/domains";
import { ZONES } from "../src/data/martial/zones";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/THRONE_BRIEF.md");
const have = existingArt();
const has = (cat: string, id: string) => have.get(cat)?.has(id) ?? false;
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));

const PAINT: Record<string, string> = {
  hall: "Cloudpeak's old main hall, restored: a long hall of dark lacquered pillars and jade floor tiles, morning light falling through high lattice windows onto an empty dragon-jade throne at the top of nine steps. Two rows of carved seats face each other down the length of the hall for the ministers, empty and waiting. Incense haze, gold leaf on the beams, the mountain mist visible through the open doors at the far end. Grand but lived in: a brazier lit, a scroll left on a seat.",
  hall_empress:
    "The same hall as throne/hall, same view and light, with one change: a second, slightly lower seat of carved phoenix-jade set at the throne's left (our left as we face it), a silk cushion and a fan resting on it. Both seats empty, the Empress's as grand as the Sovereign's but softer, vermilion and gold where his is jade and black.",
  conclave:
    "The same hall as throne/hall, filled by the Righteous Alliance: dozens of white and pale-blue sect banners on tall poles crowd the length of the hall between the ministers' seats, each with a different sect's emblem (sword, crane, lotus, mountain), their bearers' shadows long on the jade floor. The throne at the top of the nine steps is still empty; the hall feels besieged and very quiet. Cold morning light, incense smoke torn by a draught from the open doors.",
  hall_realms:
    "The same hall as throne/hall on an audience day of the allied realms: along both rows of ministers' seats sit the realm sovereigns, a row of women in their own realms' colours (a misty white fairy, a crimson hot-spring demoness, a princess in merchant gold, a frost queen in white fur, a war-queen in lacquered armour, an empress in black and violet, a saintess under stars), each with a small banner of her realm behind her seat. Seen from the far end of the hall, small figures, faces not detailed (so any of them may be absent on a given day). The throne at the top of the steps is empty, waiting. Warm, festive, proud: silk banners, lanterns lit.",
  seal_rite: "An appointment in the same hall: a figure kneels on the jade floor at the foot of the throne steps, both hands raised to receive a carved seal on a red silk cord from the Sovereign's hand (only his sleeve and hand in frame, at the top of the steps). Seen from the side, a little low. The kneeling figure is seen from behind or in shadow so that it could be anyone, man or woman. Incense smoke curls between them; the ministers' seats blur in the background.",
};

/** What each office's seal is cut from (all square, the glyph carved on the face). */
const SEAL_LOOK: Record<string, string> = {
  chancellor: "white jade with a gold rim, a coiled dragon handle",
  justice: "black iron, a crouching xiezhi (the unicorn that judges the guilty) as its handle, edges sharp",
  physician: "pale green jade, a lingzhi mushroom handle, a faint herb stain on the base",
  spymaster: "smoky obsidian, a curled sleeping fox handle, almost swallowed by its own shadow",
  envoy: "bronze with a verdigris bloom, a crane in flight as its handle, a silk tassel",
  marshal: "dark bronze with a red-lacquered top, a crouching tiger handle, a tasselled war-cord",
  works: "grey granite banded in iron, a carpenter's square and plumb-line crossed as its handle",
  astrologer: "deep blue lapis flecked with gold like stars, a small armillary sphere as its handle",
};

const PETITIONER: Record<string, string> = {
  farmer_elder: "An old farmer, bent but sturdy, straw hat in his hands, patched hemp clothes, mud on his sandals; kneeling, head bowed.",
  merchant: "A plump merchant in good silk a size too small, an abacus at his belt and a ledger under his arm, bowing with a practised smile.",
  widow: "A widow in plain white mourning, hair simply pinned, holding a folded letter to her chest; standing, chin up, eyes red.",
  soldier: "A soldier in battered lamellar armour without a helmet, a bandaged arm, his spear laid on the ground before him as he kneels.",
  monk: "A wandering monk with a shaved head, grey robes, prayer beads and a staff, hands pressed together in greeting.",
  scholar: "A thin scholar in a dark scholar's cap and blue robe, a bundle of scrolls under one arm, bowing stiffly.",
  bandit: "A rough bandit trying to look respectable: a borrowed robe over leather, a scar, a sheathed broadsword held out flat as an offering.",
  demon_envoy: "An envoy of a demonic sect: elegant black and crimson robes, a lacquered half-mask pushed up on the forehead, a faint red mist at the hem; bowing exactly as deep as courtesy demands.",
  righteous_envoy: "An envoy of the Righteous Alliance (Azure Peak): severe and grey-haired, in white and pale-blue sect robes, a sheathed sword on the back, a sealed scroll held out in both hands, bowing exactly as deep as courtesy demands and no deeper.",
  child: "A village child of about ten in a too-big jacket, holding a basket with something wrapped in cloth, standing very straight and very frightened.",
};

const hallRows = (["hall", "hall_empress", "hall_realms", "conclave", "seal_rite"] as const).filter((id) => !has("throne", id));
/** A grave case's text as a painting prompt: the player and the region named plainly, no stage directions. */
const prompt = (t: string) =>
  t
    .replace(/\{fullName\}/g, "Mo Xuanye")
    .replace(/\{surname\}/g, "Mo")
    .replace(/\{name\}/g, "Xuanye")
    .replace(/\{region\}/g, "a troubled valley")
    .replace(/\*/g, "");
const graveRows = PETITIONS.filter((p) => p.grave && !has("audience", p.id));
/** Each realm's own case: the first ordinary case in the region of a realm's court where its sovereign speaks. */
const realmCases = DOMAIN_COURTS.flatMap((d) => {
  const p = PETITIONS.find((x) => !x.grave && x.alliance === undefined && x.region === REALM_REGION[d.realmId] && x.overrides?.[d.companionId]);
  return p ? [{ p, maiden: roster.get(d.companionId)?.name ?? d.companionId, realm: d.courtName }] : [];
});
const realmRows = realmCases.filter((r) => !has("audience", r.p.id));
/** Every other case still without its own painting (until painted it shows its region's landscape). */
const otherRows = PETITIONS.filter((p) => !has("audience", p.id) && !graveRows.includes(p) && !realmRows.some((r) => r.p === p));
const sealRows = OFFICES.filter((o) => !has("seals", o.id));
const figures = [...new Set([...PETITIONER_FIGURES, ...PETITIONS.map((p) => p.petitioner.figure)])];
const figureRows = figures.filter((f) => !has("petitioners", f));
const total = hallRows.length + sealRows.length + figureRows.length + graveRows.length + realmRows.length + otherRows.length;
const fitIds = [...new Set(OFFICES.flatMap((o) => o.fits))].filter((id) => roster.has(id));

const md = `# Gemini brief: the Throne Audience (${total} pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/throne-brief.ts\`. Pictures that already exist are not listed.

## What they are for
The Sovereign rules Cloudpeak from the Hall of the Sovereign. He gives his companions offices (Chancellor,
Minister of Justice, Grand Physician, Spymaster, Envoy, Marshal of Hosts, Master of Works, Court Astrologer), each
with a carved seal; once a day an audience convenes: a villager, merchant or envoy kneels before the throne with a
case, the ministers argue, his Empress speaks from the seat at his left, and he rules. Grave cases (the Righteous
Alliance's warrants, the Conclave) get a painting of their own.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the companions in \`references/companions/\`.
  Confident ink, soft washes, a touch of gold.
- **Paintings (throne/):** 1600 × 900 px (16:9), landscape, a full scene with depth and light. Keep the key subject
  in the middle 70%: the hall's sheet shows it whole, the sect map crops it to a small round medallion.
- **Seals (seals/):** 1024 × 1024 px, square, **cut out on a transparent background**, the seal alone, three-quarter
  view so the handle and the carved face both show. The glyph on the face may be the one given; no other text.
  Drawn very small (about 40 px), so: strong silhouette, clear material.
- **Grave cases (audience/):** 1600 × 900 px (16:9), landscape, the case's moment as a full scene. The Sovereign
  and his companions need not appear (if they do, from behind or far off); the petitioners and the place are the
  subject. Shown inside the audience scene, so keep the subject in the middle 70%.
- **Petitioners (petitioners/):** 1000 × 1250 px (4:5), **cut out on a transparent background**, one full figure,
  head to feet, feet on the bottom edge, three-quarter view facing left (towards the throne). Strangers, not
  companions; nobody from the references.
- Tasteful and atmospheric; no text, no frame, no signature.

${hallRows.length ? `## The hall (${hallRows.length})
${hallRows.map((id) => `### \`throne/${id}.webp\`\n- **Paint:** ${PAINT[id]}`).join("\n\n")}
` : ""}
${sealRows.length ? `## The office seals (${sealRows.length})
${sealRows.map((o) => `### \`seals/${o.id}.webp\` · ${o.name} (${o.seal})\n- **Cut from:** ${SEAL_LOOK[o.id] ?? "jade"}\n- **Carved glyph:** ${o.seal}`).join("\n\n")}
` : ""}
${figureRows.length ? `## The petitioners (${figureRows.length})
${figureRows.map((f) => `### \`petitioners/${f}.webp\`\n- **Paint:** ${PETITIONER[f] ?? f.replace(/_/g, " ")}`).join("\n\n")}
` : ""}
${graveRows.length ? `## The grave cases (${graveRows.length})
${graveRows.map((p) => `### \`audience/${p.id}.webp\` · ${p.title}\n- **The case:** ${prompt(p.text)}\n- **Petitioner:** ${p.petitioner.name}`).join("\n\n")}
` : ""}
${realmRows.length ? `## Each realm's own case (${realmRows.length})
A case from each allied realm, heard at the Throne with that realm's sovereign present. Paint the place and the matter
of the case (same format as the grave cases); the sovereign may stand at one side, small, recognisable by her colours
(see \`references/companions/\`), but the case is the subject.
${realmRows.map((r) => `### \`audience/${r.p.id}.webp\` · ${r.p.title} (${r.realm})\n- **The case:** ${prompt(r.p.text)}\n- **Petitioner:** ${r.p.petitioner.name}\n- **Her realm's sovereign:** ${r.maiden}`).join("\n\n")}
` : ""}
${otherRows.length ? `## The other cases (${otherRows.length})
The rest of the petitions, one painting each (same format as the grave cases). Paint the place and the matter of the
case, with the petitioner in it where it helps; ordinary days of ruling, so warmer and less dramatic than the grave
cases, and **varied**: out in the region where the trouble is (a ferry shed, a market, a dam, a road), not in the hall.
${otherRows.map((p) => `### \`audience/${p.id}.webp\` · ${p.title}\n- **The case:** ${prompt(p.text)}\n- **Petitioner:** ${p.petitioner.name}\n- **Where:** ${p.alliance !== undefined ? "a matter of the Righteous Alliance, near Cloudpeak" : (ZONES[p.region]?.name ?? "a frontier region")}${p.alliance === undefined && ZONES[p.region] ? ` (see \`references/regions/${ZONES[p.region].id}.webp\`)` : ""}`).join("\n\n")}
` : ""}
## References
- \`references/companions/\`: the companions who may hold the offices (${fitIds.map((id) => roster.get(id)!.name).join(", ")}),
  for the style only; none of them is in these pictures.
- \`references/hall_style.webp\`: an existing painting of Cloudpeak's grand halls, for the architecture and palette.
- \`references/throne/\`: the Hall of the Sovereign as already painted; “the same hall as throne/hall” means this one.
- \`references/regions/\`: the painting of each region a case happens in, to match the place.
- \`references/finished_cases/\`: case paintings already in the game; please keep the same hand and format.

## What to deliver
\`\`\`
throne-batch-N.zip
  throne/hall.webp
  throne/hall_empress.webp
  throne/hall_realms.webp
  throne/seal_rite.webp
  audience/<petition id>.webp
  seals/<office>.webp        (transparent)
  petitioners/<figure>.webp  (transparent)
\`\`\`

## Thank you
If the hall looks like a place where a villain could rule well, it's right.
`;
fs.writeFileSync(OUT, md.replace(/\n{3,}/g, "\n\n"));
console.log(
  `Wrote ${path.relative(ROOT, OUT)}: ${total} pictures (${hallRows.length} hall, ${sealRows.length} seals, ${figureRows.length} petitioners, ${graveRows.length} grave cases, ${realmRows.length} realm cases, ${otherRows.length} other cases).`
);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "throne-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "THRONE_BRIEF.md"));
  const comps = path.join(tmp, "references/companions");
  fs.mkdirSync(comps, { recursive: true });
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  for (const id of fitIds) {
    const portrait = COMPANION_ART_SETS[id]?.[0] ?? roster.get(id)?.portraitUrl;
    if (portrait && fs.existsSync(fromUrl(portrait))) fs.copyFileSync(fromUrl(portrait), path.join(comps, `${id}_portrait.webp`));
  }
  const hall = path.join(ROOT, "src/assets/images/bldg_pavilion_grand_1794998418477.webp");
  if (fs.existsSync(hall)) fs.copyFileSync(hall, path.join(tmp, "references/hall_style.webp"));
  // The hall as already painted ("the same hall as throne/hall"): the new hall pictures must match it.
  const halls = path.join(tmp, "references/throne");
  fs.mkdirSync(halls, { recursive: true });
  for (const id of ["hall", "hall_empress", "hall_realms", "conclave", "seal_rite"]) {
    const f = path.join(ROOT, "src/art/gemini/throne", `${id}.webp`);
    if (fs.existsSync(f)) fs.copyFileSync(f, path.join(halls, `${id}.webp`));
  }
  // The regions the other cases happen in, and finished case paintings to match.
  const art = path.join(ROOT, "src/art/gemini");
  const regions = path.join(tmp, "references/regions");
  fs.mkdirSync(regions, { recursive: true });
  for (const p of otherRows) {
    const z = p.alliance === undefined ? ZONES[p.region] : undefined;
    const f = z && path.join(art, "zones", `${z.id}.webp`);
    if (f && fs.existsSync(f)) fs.copyFileSync(f, path.join(regions, `${z!.id}.webp`));
  }
  const done = path.join(tmp, "references/finished_cases");
  fs.mkdirSync(done, { recursive: true });
  for (const id of ["aud_b_deserters", "aud_b_millet", "aud_fangdebt", "aud_withered"]) {
    const f = path.join(art, "audience", `${id}.webp`);
    if (fs.existsSync(f)) fs.copyFileSync(f, path.join(done, `${id}.webp`));
  }
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
