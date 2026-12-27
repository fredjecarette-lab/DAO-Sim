// Writes docs/gemini-content/WEDDINGS_BRIEF.md: the Gemini brief for the brides' four great moments (proposal,
// wedding, wedding night, morning after), for every sect woman who can wed into the household (data/household)
// and every realm sovereign (data/domains: her pact is her proposal). Gemini already holds all the game's art, so
// the brief points at earlier pictures by file name instead of packing them. Until a painting exists the scene
// borrows her closest picture (components/companions/weddingArt.ts); a painting at
// src/art/gemini/weddings/<id>_<stage>.webp replaces it. Paintings that already exist are left out.
//
//   npx tsx scripts/weddings-brief.ts                 (writes the brief)
//   npx tsx scripts/weddings-brief.ts --zip <out.zip> (also packs it on its own, ready to send)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { WEDDING_LINES } from "../src/data/household";
import { DOMAIN_COURTS } from "../src/data/domains";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { getCompanionPack } from "../src/data/companions";
import { existingArt } from "./art-catalogue";
import { GROWN_RULE } from "./grown-rule";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/WEDDINGS_BRIEF.md");
const STAGES = ["proposal", "wedding", "night", "morning"] as const;
type Stage = (typeof STAGES)[number];
const have = existingArt().get("weddings") ?? new Set<string>();
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
const IMAGES = path.join(ROOT, "src/assets/images");
const imageFiles = fs.existsSync(IMAGES) ? fs.readdirSync(IMAGES) : [];

const plain = (s: string) =>
  s.replace(/\{fullName\}/g, "Mo Xuanye").replace(/\{name\}/g, "Xuanye").replace(/\{surname\}/g, "Mo").replace(/\*/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
/** The opening of a passage, for mood: whole sentences up to about `max` characters. */
const excerpt = (s: string, max = 320) => {
  const t = plain(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("” "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return (end > 80 ? cut.slice(0, end + 1) : cut.trimEnd() + "…").trim();
};
const base = (u: string) => path.basename(u);

interface Bride {
  id: string;
  realm?: string;
  text: Record<Stage, string>;
}

const sect: Bride[] = Object.entries(WEDDING_LINES).map(([id, l]) => ({
  id,
  text: { proposal: l.proposal, wedding: l.vow, night: l.night, morning: l.morning },
}));
const realm: Bride[] = DOMAIN_COURTS.map((d) => ({
  id: d.companionId,
  realm: d.courtName,
  text: {
    proposal: `${d.pact.scene} ${d.pact.vowLine}`,
    wedding: d.wedding.ceremony,
    night: d.wedding.night,
    morning: d.wedding.stayLine,
  },
}));

const missing = (b: Bride) => STAGES.filter((s) => !have.has(`${b.id}_${s}`));
const listed = [...sect, ...realm].filter((b) => roster.has(b.id) && missing(b).length);
const total = listed.reduce((n, b) => n + missing(b).length, 0);

/** Her earlier pictures, by the names Gemini knows them by. */
function references(id: string) {
  const set = (COMPANION_ART_SETS[id] ?? []).map(base);
  const lingerie = [...new Set([...set.filter((f) => /lingerie/i.test(f)), ...imageFiles.filter((f) => f.startsWith(`${id}_lingerie`))])];
  const outfits = set.filter((f) => !/lingerie/i.test(f));
  const portrait = roster.get(id)?.portraitUrl;
  const ms = [1, 2, 3, 4, 5].map((n) => `${id}_m${n}`).filter((m) => fs.existsSync(path.join(ROOT, "src/art/gemini/milestones", `${m}.webp`)));
  return {
    face: [...new Set([portrait ? base(portrait) : "", ...outfits.slice(0, 2)].filter(Boolean))],
    outfits,
    lingerie,
    milestones: ms.map((m) => `milestones/${m}.webp`),
  };
}

const STAGE_LABEL: Record<Stage, string> = {
  proposal: "The proposal",
  wedding: "The wedding",
  night: "The wedding night",
  morning: "The morning after",
};

const brideBlock = (b: Bride) => {
  const c = roster.get(b.id)!;
  const pack = getCompanionPack(b.id);
  const r = references(b.id);
  const lines = [
    `### ${c.name}${b.realm ? ` · sovereign of ${b.realm}` : ""}`,
    `- **Who she is:** ${plain(c.title)}${pack?.voice ? `. ${plain(pack.voice).split(/\.\s/)[0].replace(/\.$/, "")}.` : ""}`,
    `- **Her face, hair and colours:** ${r.face.map((f) => `\`${f}\``).join(", ")}${r.milestones.length ? `; her bond scenes ${r.milestones.map((f) => `\`${f}\``).join(", ")}` : ""}.`,
    r.lingerie.length
      ? `- **For the wedding night, her lingerie portraits:** ${r.lingerie.map((f) => `\`${f}\``).join(", ")}.`
      : `- **For the wedding night:** she has no lingerie portrait yet; take her most intimate bond scene (\`milestones/${b.id}_m4.webp\`) as the guide.`,
  ];
  for (const s of missing(b)) lines.push(`- \`weddings/${b.id}_${s}.webp\` · **${STAGE_LABEL[s]}:** ${excerpt(b.text[s])}`);
  return lines.join("\n");
};

const md = `# Gemini brief: the brides' great moments (${total} paintings, ${listed.length} brides)

Hello Gemini! Every woman the Sovereign can marry now has four full-screen scenes, and each needs a painting:
**the proposal, the wedding, the wedding night and the morning after.** You already have all the game's art, so
this brief names the earlier pictures to look up instead of sending them: please find each bride's pictures by the
file names given and keep her face, hair, colours and figure exactly as there. Send your work back as zips with the
folder layout under “What to deliver”.

> Generated from the game data by \`scripts/weddings-brief.ts\`. Paintings that already exist are not listed.

## Where they appear
The scenes cover the whole phone screen (Pixel 10 Pro XL). The painting fills the top half; its top runs behind the
status bar and the camera, and the bottom fades into the text. **Keep faces and the key action in the middle 60%,**
nothing important in the top 10%. No text, no borders, no watermark.

## The four moments
1. **The proposal** (\`<id>_proposal\`). The moment she says yes, in her own way: the place and mood are in her
   line below. For a **realm sovereign** this is her **pact** rite in her own realm (the text tells you where and how).
   She is still in her everyday clothes, as in her outfit portraits. Emotional, close, a little private.
2. **The wedding** (\`<id>_wedding\`). Her in a red-and-gold xianxia bridal gown and phoenix crown **in her own
   style** (her colours, her ornaments, her kind of silhouette: a warrior's bride is not a shy maiden's bride). A
   moment, not a pose: lifting her veil, walking to the altar, taking his hand, laughing through falling petals.
   Sect brides wed at **Cloudpeak** (red silk on the gates, lanterns on the stairs, the mountains beyond); a realm
   sovereign weds **in her own realm**, by its custom (her text below describes it).
3. **The wedding night** (\`<id>_night\`). The bridal chamber: red candles, gauze curtains, her wedding robe
   slipping or set aside. **Use her lingerie portraits (named below) as the reference** for her figure, the style of
   lingerie and how much is shown; keep to that same level, sensual and intimate, never explicit. Her personality
   leads the mood: a proud one takes charge, a shy one hides a smile behind her hand.
4. **The morning after** (\`<id>_morning\`). Soft early light, tousled hair, his outer robe around her shoulders or a
   sheet, tea or the window or the bed. Tender, a little playful, unmistakably *after*. Same intimacy level as her
   lingerie portraits or gentler.

${GROWN_RULE}

**The Sovereign** (the player, Mo Xuanye) may appear, but she leads every painting: show him from behind, at the edge
of the frame, or as a hand in hers. Draw him as in your hero paintings (\`hero/hero_*.webp\`).

## The canvas
**1080 × 1350 px** (portrait 4:5), WebP or PNG.

## The brides
The quoted lines are the scene's own text, for mood and setting (“Xuanye” is the Sovereign, the player).

${listed.map(brideBlock).join("\n\n")}

## What to deliver
\`\`\`
weddings-batch-N.zip
  weddings/<id>_proposal.webp
  weddings/<id>_wedding.webp
  weddings/<id>_night.webp
  weddings/<id>_morning.webp
\`\`\`
Use the file names above exactly. Batches of any size are welcome (for example eight brides at a time).
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${total} paintings for ${listed.length} brides.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qj", out, OUT]);
  console.log(`Packed ${out}`);
}
