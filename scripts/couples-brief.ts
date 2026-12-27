// Brief for Gemini: an oil painting of each pair the game recognises among the companions (game/couples.ts): two
// whose fates entwine (a pair arc) or who share a night with the Sovereign. `couples/<idA>_<idB>` with the ids in
// alphabetical order, 4:3 like the Concord's duos; more of a pair are welcome as `_2`, `_3`. Until one exists nothing
// shows; painted, it heads their woven story (companions/PairArcsPanel.tsx) and joins the Gallery's Entwined kind.
// Writes docs/gemini-content/COUPLES_BRIEF.md; lists only the pairs still without a painting.
//   npx tsx scripts/couples-brief.ts [--zip <out.zip>]   (the zip adds each person's main portrait and style samples)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
// The game data first: the roster reaches it through a cycle that only resolves in this order.
import "../src/data/gameData";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { CONCORD_PAIRS, COUPLE_PAINTINGS, couples, type Couple } from "../src/game/couples";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const ROSTER = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
/** Curly quotes for names and lines taken from the data (some hold straight ones). */
const curly = (text: string) =>
  text
    .replace(/(\w)'(\w)/g, "$1’$2")
    .replace(/(^|[\s(])'/g, "$1‘")
    .replace(/'/g, "’")
    .replace(/(^|[\s(])"/g, "$1“")
    .replace(/"/g, "”");
const plain = (text: string) => curly(text.replace(/\{(fullName|name|surname)\}/g, "the Sovereign").replace(/\*/g, "").replace(/\s+/g, " ").trim());

/** How a pair is dressed and how near they stand: by who they are to each other, never more than the story says. */
type Look = "lovers" | "series" | "silk" | "robes" | "family" | "dressed";
const LOOK_LINE: Record<Look, string> = {
  lovers: "Lovers. The series’ look: lace lingerie in their own colours under an open robe, skin shown. They may kiss or be a breath from it.",
  series: "The series’ look: lace lingerie in their own colours under an open robe, skin shown, as the Concord’s duos. Close and charged, but they do not kiss.",
  silk: "Fully dressed in glossy evening silk, no lingerie. Near each other, not touching more than a hand.",
  robes: "Fully dressed in their own robes as in their portraits, no lingerie, nothing sensual. Both plainly grown women: adult faces and proportions.",
  family: "Family. Fully dressed in their court robes, no lingerie, nothing sensual: warmth only.",
  dressed: "Fully dressed as in their portraits. Never romantic: paint what they are to each other.",
};

/** What to mind on a second try: what the last painting of this pair got wrong. */
const RETRY: Record<string, string> = {
  chilian_chiyue: "The last try came back in lingerie. They are grandmother and granddaughter: court robes.",
  linyue_yunxi: "The last try came back in lingerie, Lin Yue drawn as a girl. Yun Xi raised her: court robes, and Lin Yue a grown woman as in her portrait.",
  shenlian_yaoling: "The last try drew Yao Ling as a child. She is a grown woman: an adult face and build, and robes.",
  xiuyin_yaoling: "The last try gave Yao Ling a child’s face. She is a grown woman: an adult face and build, and robes.",
  qingcheng_sutang: "The last try came back in lingerie with Su Tang drawn girlish. Robes, and Su Tang a grown woman.",
  linyue_sutang: "The last try drew them as girls. Both are grown women: adult faces and builds, and robes.",
  qingcheng_zhaolinyu: "The last try gave Qingcheng loose auburn hair (hers is the dark plum bun with the gold phoenix pin) and set them in a modern theatre with glass bottle and bats.",
};

/** What each painting shows (key: the two ids in alphabetical order). Places and props come from their story. */
const SHOW: Record<string, { look: Look; tie: string; scene: string }> = {
  // Lovers.
  liuqing_mingyue: {
    look: "lovers",
    tie: "lovers",
    scene: "A lantern-lit music room late at night, silk hangings, a pipa resting on its stand (nobody plays it). Liu Qing has just said one true thing; Ming Yue, who hears every lie as a sour note, has her eyes closed and is smiling. Foreheads together, Liu Qing’s hand at her cheek.",
  },
  xiuyin_yaoling: {
    look: "robes",
    tie: "lovers",
    scene: "A herb garden at night, the lingzhi in flower and glowing softly. Xiu Yin has lowered her bamboo flute and is speaking to Yao Ling at last; Yao Ling listens with her fingers at her own lips, eyes bright. They sit knee to knee among the leaves, a hand held: tender, nothing more.",
  },
  meiying_shuyao: {
    look: "lovers",
    tie: "lovers",
    scene: "A moonlit veranda with pale blue foxfire lanterns. Mei Ying wears no mask, only her own face, and has drawn her tails around Shu Yao like a cloak; Shu Yao, as ghostly as in her portrait, leans back into the warmth. A discarded fox mask on the boards.",
  },
  // Rivals, friends and sworn sisters among the Sovereign's women.
  qingxue_waner: {
    look: "series",
    tie: "rivals",
    scene: "Wan’er’s rooms, crimson silk and one azure sword on its rack. A red betrothal letter lies torn in two on the table (no readable writing). Wan’er lounges, amused; Qingxue sits straight-backed beside her, flushed and stern, their shoulders touching. Rivals who would burn a province for each other and never say so.",
  },
  fengzhi_zhaolinyu: {
    look: "series",
    tie: "rivals",
    scene: "A gilded balcony above the harbour of the Jade Metropolis at dusk, nine junks at anchor below. A harbour chart on the table between them: the heiress has a gold abacus on one corner, the princess her jade seal on the other, each with a hand on the chart. Two queens bargaining and enjoying it.",
  },
  qinshuang_ruoxi: {
    look: "series",
    tie: "rivals",
    scene: "A frozen river at dawn, snow in the air, open fur-lined cloaks over the lingerie as in the Concord’s winter duo. Two blades stand planted in the ice side by side, the fifteenth duel left undecided. Both breathless and flushed, back to back on a fur, glancing over their shoulders at each other, half a smile each.",
  },
  huaqing_yemo: {
    look: "series",
    tie: "rivals",
    scene: "A long table at midnight: a thousand-year treaty scroll unrolled (no readable writing), one brush of gold ink, one of black. Hua Qing in white and gold light on one side, Ye Mo in black and violet shadow on the other, leaning in over the scroll from either end until their faces are close. One candle between them.",
  },
  shenlian_yaoling: {
    look: "robes",
    tie: "teacher and disciple",
    scene: "The alchemy hall, a cauldron glowing green-gold. Yao Ling offers a small cup of elixir with both hands; Shen Lian takes it with a scolding look that has already gone soft. Teacher and disciple: fond, proud, a little exasperated.",
  },
  duguxue_yanming: {
    look: "series",
    tie: "old friends",
    scene: "Yan Ming’s forge at night, coals glowing. A new blade lies across the anvil, just out of the fire; Dugu Xue tests its edge with a thumb while Yan Ming, soot on one cheek, watches her face instead of the blade. Old friends at ease, shoulder to shoulder.",
  },
  qingmo_xinglan: {
    look: "series",
    tie: "old friends",
    scene: "A high study strewn with three hundred years of letters (no readable writing), starlight through a round window. Xing Lan holds one letter that glows faintly; Qing Mo, brush still in hand, reads over her shoulder with her chin almost on it.",
  },
  qingxue_shenyi: {
    look: "series",
    tie: "sworn sisters, not kin",
    scene: "A bridal chamber neither of them will use: red veils and two phoenix crowns cast off on the floor, red candles. Two saintesses sit on the edge of the bed with bridal wine cups, toasting each other and laughing, a sword each within reach.",
  },
  // Pairs who share a night with the Sovereign (he is not in the picture).
  linyue_sutang: {
    look: "robes",
    tie: "friends",
    scene: "Su Tang’s little room above the tea terrace, peach blossom at the window, a kettle steaming and three cups set out, one still empty. Su Tang pours, very pleased with herself; Lin Yue sits close with her hands around her cup, shy and smiling.",
  },
  chilian_mingyue: {
    look: "series",
    tie: "a sovereign and her nightingale",
    scene: "The deepest hot spring of the Crimson Gorge, red stone, drifting steam, lotus lamps on the water. Chi Lian reclines at the pool’s edge with her feet in the water; Ming Yue kneels beside her, singing, one hand on her own breast, the other held in Chi Lian’s.",
  },
  qingcheng_waner: {
    look: "series",
    tie: "partners in a scheme",
    scene: "The Shadow Intelligence Hall after midnight: lacquer cabinets, one lamp, a wine jug, two copies of a contract on the table (no readable writing). Qingcheng holds the brush; Wan’er holds the seal and will not hand it over yet. Both smiling like women who have already won.",
  },
  fengzhi_qingcheng: {
    look: "series",
    tie: "two who walked out of palaces",
    scene: "A spire observatory with a brass star-glass, New Year fireworks bursting over the harbour below. Feng Zhi and Qingcheng touch cups at the rail, a third cup waiting on the ledge. Their yearly toast, lit gold and red by the sky.",
  },
  qinshuang_yingxue: {
    look: "series",
    tie: "hunting partners",
    scene: "A ranger’s lodge on the tundra, a blizzard at the shutters, a great fire. Ying Xue has shrugged her wolf-fur off her shoulders; Qin Shuang sits against her on the furs with her blade unbuckled beside her. Warm skin, cold window.",
  },
  qingxue_ruoxi: {
    look: "series",
    tie: "sparring partners",
    scene: "A stream bank in the first snow of the year at night, two practice swords crossed and set down on a flat stone, a lantern. Ruoxi, who says three words a day, sits wrapped in one white fur cloak with Qingxue, snow in their hair.",
  },
  fengling_yanming: {
    look: "series",
    tie: "the war-queen and her smith",
    scene: "Feng Ling’s war tent after a victory: banners, braziers, a tiger pelt. Feng Ling sprawls on the pelt, grinning; Yan Ming kneels beside her holding the war-crown up to the firelight to inspect it, pretending that is all she came for.",
  },
  meiying_waner: {
    look: "series",
    tie: "tricksters",
    scene: "A masquerade in the Velvet Abyss, violet lanterns overhead. Mei Ying and Wan’er stand cheek to cheek, each lifting the very same mask half off her face, daring the viewer to tell them apart.",
  },
  shenlian_xuanji: {
    look: "series",
    tie: "old friends",
    scene: "Xuan Ji’s rooms: a low table with a dish of spirit peaches and a jar of old wine, soft green-gold light. Two old friends on one couch, cups raised to each other at last; Shen Lian wry, Xuan Ji serene.",
  },
  qingxue_yunxi: {
    look: "series",
    tie: "teacher and the girl she taught",
    scene: "A misted terrace above the lotus springs of Azure Mist at dusk. Yun Xi stands behind Qingxue and sets her grip on a sword hilt as she did years ago, a hand over her hand; Qingxue looks back at her over her shoulder.",
  },
  huaqian_waner: {
    look: "series",
    tie: "two knives",
    scene: "A tiled rooftop above the Lantern Festival, a sky full of rising lanterns. Hua Qian crouches at the ridge, one knife spinning on a fingertip; Wan’er sits beside her with the other knife, borrowed, held out of reach. Two identical notes lie on the tiles (no readable writing).",
  },
  qingcheng_zhaolinyu: {
    look: "series",
    tie: "rival bidders",
    scene: "The Grand Auction House closed for the night: an old lacquered hall, rows of empty carved benches in the dark, one lit bidding block with a single porcelain jar of amber wine. Linyu and Qingcheng lean on the block from either side, a lacquer bidding tally each, the jar between their faces. Nothing modern: no theatre seats, glass bottle or bats.",
  },
  lengshuang_ruoxi: {
    look: "series",
    tie: "a queen and her prodigy",
    scene: "A small hidden room behind the Frostveil throne: a hearth, furs, frost on one window. Leng Shuang, crown set aside for once, warms her hands; Ruoxi has leaned her sword by the hearth and sits at the queen’s knee, looking up.",
  },
  // Women the story sets at arm's length.
  qingcheng_sutang: {
    look: "robes",
    tie: "spymaster and her student",
    scene: "Qingcheng’s study, ledgers and a single lamp. Su Tang stands with a sealed secret held to her chest, chin up, passing her last examination; Qingcheng, seated, looks up from her ledger with the first open pride anyone has seen on her.",
  },
  huaqing_qingcheng: {
    look: "silk",
    tie: "an empress and the spymaster who walked out",
    scene: "A cloud-high audience room. A cipher ledger lies open on the table with one page plainly torn out. Empress Hua Qing stands on one side, Qingcheng on the other, a hand each on the book, eyes locked: a reckoning, wary, neither bowing.",
  },
  // Family.
  chilian_chiyue: {
    look: "family",
    tie: "grandmother and granddaughter",
    scene: "A terrace in the Crimson Gorge at evening, a small tea table. The Matriarch pours tea for the granddaughter she once left behind; Chi Lian accepts the cup with both hands, guarded, trying not to show what it means. An empty third seat at the table.",
  },
  linyue_yunxi: {
    look: "family",
    tie: "the woman who raised her",
    scene: "A pavilion in Azure Mist, morning mist on the lotus. Yun Xi has fallen asleep on a daybed with a book on her lap, her first rest in years; Lin Yue stands guard beside her with Yun Xi’s sword held in both arms, very serious, a blanket she has just tucked in.",
  },
  // A woman and a man: comrades and rivals, never a couple.
  huaqian_luchen: {
    look: "dressed",
    tie: "comrades",
    scene: "A barracks room at dawn. Lu Chen holds up one boot and tips a dead fly out of it, long-suffering; Hua Qian perches on the windowsill behind him with a Blood-Lotus contract scroll between two fingers, the one killer who will not take it.",
  },
  guwen_shenlian: {
    look: "dressed",
    tie: "rival alchemists",
    scene: "One furnace, two masters. Gu Wen and Shen Lian work on either side of the same cauldron, sleeves tied back, feeding the fire in perfect step and refusing to look at each other. Steam, green fire, a cure half made.",
  },
  shenyi_yanluo: {
    look: "dressed",
    tie: "comrades",
    scene: "A night watch on a wall. Shen Yi and Yan Luo stand back to back, her sword drawn low, his great axe grounded. The corner of a sealed warrant shows in her sleeve; she is not reaching for it.",
  },
  duguxue_moqing: {
    look: "dressed",
    tie: "rivals",
    scene: "The training yard in daylight. Dugu Xue, mid-lunge, swings a wooden practice sword at Mo Qing’s blindfold; he has stepped aside without turning his head, a full teacup level in his hand, not a drop spilt. Comic and quick.",
  },
  // Two men: brothers, rivals, enemies.
  hanfeng_luchen: {
    look: "dressed",
    tie: "sworn brothers",
    scene: "A tourney ground emptying at sunset. Lu Chen, dusty and bruised, holds out an old guard sabre across both palms; Han Feng, wine gourd forgotten in his hand, looks at the sabre and not at him, gruff and moved.",
  },
  baizhan_yanfeiyan: {
    look: "dressed",
    tie: "old enemies",
    scene: "A bare command tent. Bai Zhan stands reading his dead brother’s last letter aloud (no readable writing), spear grounded; General Yan Feiyan stands to attention before him, helmet under his arm, head bowed, taking every word. Grave, no weapons raised.",
  },
  tieshan_yanluo: {
    look: "dressed",
    tie: "rivals",
    scene: "A camp fire at night. Tie Shan sits behind his great shield, Yan Luo across the fire with his axe over his knees and an open ledger in his hand. Neither turns his back. A wary respect that neither would call by that name.",
  },
  lingxiao_moqing: {
    look: "dressed",
    tie: "sworn brothers",
    scene: "A rampart under a field of stars, one war banner stirring. Marshal Ling Xiao and the blindfolded oracle Mo Qing share a jar of wine on the stones; the marshal points up at one star, the oracle smiles without lifting his head.",
  },
};

type Row = { c: Couple; names: [string, string]; titles: [string, string]; kind: "women" | "mixed" | "men"; maidens: number; tie: string; story: string };
function rowOf(c: Couple): Row | null {
  const a = ROSTER.get(c.a);
  const b = ROSTER.get(c.b);
  if (!a || !b) return null;
  const men = [a, b].filter((x) => x.gender === "male").length;
  const arc = c.arcs[0];
  const night = c.nights[0];
  return {
    c,
    names: [curly(a.name), curly(b.name)],
    titles: [curly(a.title), curly(b.title)],
    kind: men === 2 ? "men" : men === 1 ? "mixed" : "women",
    maidens: [a, b].filter((x) => x.staysInDomain).length,
    tie: `“${curly(arc ? arc.title : night.title)}”`,
    story: plain(arc ? arc.summary : night.invitation),
  };
}

function build() {
  const all = couples().map(rowOf).filter((r): r is Row => r !== null);
  const rows = all.filter((r) => !has("couples", r.c.key) && !CONCORD_PAIRS[r.c.key]);
  const theirs = all.filter((r) => CONCORD_PAIRS[r.c.key] && !has("couples", r.c.key));
  for (const r of rows) if (!SHOW[r.c.key]) throw new Error(`no painting line for ${r.c.key} (add it to SHOW)`);
  const n = rows.length;
  const count = (k: Row["kind"]) => rows.filter((r) => r.kind === k).length;
  const L: string[] = [];
  L.push(`# Gemini brief: the pairs’ oil paintings (${n} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. The game knows certain pairs among the Sovereign’s companions: two whose",
    "stories entwine, or two women who share a night with him. Each pair gets **one oil painting of the two of them**,",
    "the player’s reward once their story is finished. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/couples-brief.ts`; ids are exact. Pairs already painted are not listed.",
    "",
    `**${n} pairs:** ${count("women")} of two women, ${count("mixed")} of a woman and a man, ${count("men")} of two men.`,
    "",
    "## Format and style",
    "- **These belong to your oil series, not to the ink-wash style of the rest of the game:** “companions-boudoir-oil-v3”",
    "  for the companions and “realm-maidens-oil-v3” for the ten realm sovereigns, the same hand and finish as the",
    "  Concord’s duos (`realm-maidens-oil-v3-specials`). Rich, polished, lifelike fantasy realism: smooth skin with a soft",
    "  glow, detailed fabric and lace, warm saturated light with deep shadows, a glossy finish.",
    "- **Landscape 4:3, 2048 × 1536**, the Concord duos’ canvas. A full painting (not a cut-out); no text, lettering,",
    "  seals, frame or signature.",
    "- **Exactly two people in each picture**, the two named. Nobody else: no Sovereign, no servants, no crowd, no figures",
    "  in the distance. Where their story has a third person, an empty seat or a third cup may stand for him.",
    "- **On-model:** each person’s face, hair, eye colour, build, skin and colours exactly as in their portrait",
    "  (`references/<id>.webp` in the zip; you also hold their full references). Each must be recognisable at a glance.",
    "- **Anatomy:** two arms and two hands each, five fingers a hand, no stray limbs. Count the hands before you finish;",
    "  keep instruments and weapons resting unless the line says otherwise.",
    "- Both from head to about the knees or full figure, faces clear and well lit, in the middle band of the canvas (the",
    "  game crops a 4:3 tile from it).",
    "- All of them are grown women and men. Paint every one as an adult, with an adult’s face and proportions: never",
    "  girlish or childlike, whatever her hairstyle.",
    "",
    "## How each pair is painted",
    "Paint each pair as what they are to each other in the story, never more. Every entry says which of these applies:",
    "",
    "- **Lovers:** the series’ look, and they may kiss or be a breath from it.",
    "- **The series’ look:** lace lingerie in their own colours (bra, briefs, garter belt and stockings, a little",
    "  jewellery) under an open robe or cloak that falls off the shoulders, as the Concord’s duos. Close and charged, but",
    "  they do not kiss. Show the lingerie and skin as the series does: an earlier batch for this game came back",
    "  covered up, please don’t cover them. Nothing explicit.",
    "- **Evening silk:** fully dressed in glossy evening silk, no lingerie; near each other, no more than a hand touching.",
    "- **Robes:** fully dressed in their own robes as in their portraits, no lingerie, nothing sensual.",
    "- **Family:** fully dressed in their court robes, no lingerie, nothing sensual: warmth only.",
    "- **Dressed (every pair with a man):** fully dressed as in their portraits and never romantic: sworn brothers,",
    "  rivals, comrades, old enemies.",
    "",
    "In the quoted story lines, “you” is the Sovereign, who is not in the picture.",
    "",
    "## The pictures",
    "",
  );
  const groups: [string, (r: Row) => boolean][] = [
    ["Two women", (r) => r.kind === "women"],
    ["A woman and a man", (r) => r.kind === "mixed"],
    ["Two men", (r) => r.kind === "men"],
  ];
  for (const [title, pick] of groups) {
    const list = rows.filter(pick);
    if (!list.length) continue;
    L.push(`### ${title} (${list.length})`, "");
    for (const r of list) {
      const s = SHOW[r.c.key];
      const series = r.kind !== "women" ? "" : r.maidens === 2 ? " · realm-maidens-oil-v3" : r.maidens === 1 ? " · one realm sovereign" : "";
      L.push(`#### ${r.names[0]} & ${r.names[1]} · \`couples/${r.c.key}.webp\``, "");
      L.push(`- **Who:** ${r.names[0]} (\`${r.c.a}\`, ${r.titles[0]}) and ${r.names[1]} (\`${r.c.b}\`, ${r.titles[1]})${series}.`);
      L.push(`- **Their tie:** ${s.tie}. ${r.tie}: ${r.story}`);
      L.push(`- **Painted as:** ${LOOK_LINE[s.look]}`);
      L.push(`- **Show:** ${s.scene}`);
      if (RETRY[r.c.key]) L.push(`- **Mind this time:** ${RETRY[r.c.key]}`);
      L.push("");
    }
  }
  if (theirs.length) {
    L.push("## Already have theirs", "");
    L.push("The Concord of Thrones painted these pairs alone together; they need nothing more (a new one is welcome, not asked for):", "");
    for (const r of theirs) L.push(`- ${r.names[0]} & ${r.names[1]}: \`concord/${CONCORD_PAIRS[r.c.key]}\` (a new one would be \`couples/${r.c.key}.webp\`)`);
    L.push("");
  }
  L.push(
    "## What to deliver",
    "```",
    "couples/<idA>_<idB>.webp      one per pair, the two ids in alphabetical order, exactly as listed above",
    `couples/<idA>_<idB>_2.webp    more of the same pair are welcome (up to _${COUPLE_PAINTINGS}): another moment, the same rules`,
    "```",
    "At least one painting per pair. WebP or PNG at full quality, 2048 × 1536.",
    "",
  );
  return { md: L.join("\n"), rows, n, count };
}

const { md, rows, n, count } = build();
const out = path.join(ROOT, "docs/gemini-content/COUPLES_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`COUPLES_BRIEF.md: ${n} pictures missing (${count("women")} two women, ${count("mixed")} a woman and a man, ${count("men")} two men)`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "couplesbrief-"));
  fs.copyFileSync(out, path.join(tmp, "COUPLES_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(path.join(refs, "style"), { recursive: true });
  // Each person once: their main portrait, under their id.
  const people = [...new Set(rows.flatMap((r) => [r.c.a, r.c.b]))].sort();
  let portraits = 0;
  for (const id of people) {
    const url = ROSTER.get(id)?.portraitUrl;
    const file = url ? path.join(ROOT, url) : "";
    if (!file || !fs.existsSync(file)) {
      console.warn(`no portrait for ${id}`);
      continue;
    }
    fs.copyFileSync(file, path.join(refs, id + path.extname(file)));
    portraits++;
  }
  // The finish to match: two of the Concord's duos and one companion's oil night.
  const style = ["concord/duo_lengshuang_fengling", "concord/duo_yunxi_chilian", "unwrittennights/shenlian_front"];
  for (const key of style) {
    const file = ["webp", "png", "jpg"].map((e) => path.join(ART, `${key}.${e}`)).find((f) => fs.existsSync(f));
    if (file) fs.copyFileSync(file, path.join(refs, "style", path.basename(file)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip} (${portraits} portraits, ${(fs.statSync(zip).size / 1e6).toFixed(1)} MB)`);
}
