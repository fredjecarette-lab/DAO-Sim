// Brief for Gemini: the realm maidens seated at the game table (components/table/TableScene.tsx), in the oil series' finish:
// `tablefigures/<id>_<slot>`: day1..4, night1..4, how she takes a win or a loss (day1_pleased, day1_beaten, night1_…) and the
// outfits you can choose for her (court, festival, winter…; words in table-figures-more.ts), cut out here, their hands and sleeves laid over the table's edge.
// (Owner, 31 Dec 2026: “actual full cutouts nicely drawn … maybe even slightly hanging over … to create some depth”.)
// The night outfits are not written here: the owner gives them to Gemini in the chat, as for the Walk's intimate moments.
// Writes docs/gemini-content/TABLE_FIGURES_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/table-figures-brief.ts
import fs from "node:fs";
import path from "node:path";
import { SEATED_OUTFITS, seatedOutfit } from "../src/data/tableSeats";
import { AGAIN, MORE } from "./table-figures-more";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini/tablefigures");
const SEATS = ["day1", "day2", "day3", "day4", "night1", "night2", "night3", "night4"];
const REACTIONS = ["day1_pleased", "day1_beaten", "night1_pleased", "night1_beaten"];

interface Maiden {
  id: string;
  name: string;
  /** Her age, as the story bible has it. */
  age: string;
  /** Face, hair, colours. */
  look: string;
  day: [dress: string, pose: string][];
  /** Pose and light only. */
  night: string[];
}
const MAIDENS: Maiden[] = [
  {
    id: "yunxi", name: "Fairy Yun Xi", age: "120 years old, looks 26",
    look: "Long straight black hair, half pinned with silver and pearl; pale skin, gentle grey-blue eyes; calm, a little shy. Mist blue, white, silver.",
    day: [
      ["A slim, close-fitting gown of mist-blue silk with a high collar of silver lace, long narrow sleeves opening wide at the wrist.", "Forearms folded on the table, leaning in, head tilted, listening. One wide cuff and the end of a gauze scarf fall over the edge."],
      ["A sleek white wrap dress crossed at the waist, a silver sash, a sheer pale blue mantle set at the shoulders.", "Chin on the back of one hand, the other hand lying open on the table toward you, fingertips over the edge. A small smile."],
    ],
    night: ["Cheek resting on her folded arms, looking up, hair poured across the table and over the edge. Moonlight, silver blue.", "Sitting upright, one hand at a lock of hair, the other flat on the table, fingers curled over the edge. Moonlight with one warm lamp from the right."],
  },
  {
    id: "chilian", name: "Demoness Chi Lian", age: "300 years old, looks 25 to 30",
    look: "Long wavy black hair with a red sheen, a red lotus crown, amber eyes, red lips; a knowing half smile. Crimson, black, gold.",
    day: [
      ["A fitted crimson silk gown with a black and gold corseted waist, a gold-edged neckline, sheer red sleeves.", "Both elbows on the table, fingers laced under her chin, looking straight at you as if she has already won. Red sleeves slide over the edge."],
      ["A sleek black sheath dress with red lotus embroidery climbing one side, one long sleeve, one bare arm with gold bangles.", "Leaning on one forearm, the other hand reaching out and tapping the very edge of the table. An eyebrow raised."],
    ],
    night: ["Leaning far in on both forearms, chin down, eyes up, one hand hanging loosely over the edge. Firelight from below.", "Turned sideways, one elbow on the table, head propped on her fist, hair falling over the edge. Deep red lamplight."],
  },
  {
    id: "fengzhi", name: "Princess Feng Zhi", age: "27 years old",
    look: "Black hair pinned high with a gold phoenix, a long lock over one shoulder; clear grey-violet eyes; cool, exact, amused. Teal and gold by day, violet and gold by night.",
    day: [
      ["A tailored teal silk gown, stand collar, gold phoenix embroidery, close at the waist and the arms.", "Perfectly upright, one hand flat on the table as if on a contract, the other turning a gold ring. A gold tassel hangs over the edge."],
      ["A sleek gold-brocade bodice over a narrow teal skirt, a short cape pinned at one shoulder.", "Leaning in on one elbow with two fingers at her temple, calculating; the other hand rests on the edge, a bracelet of coins hanging down."],
    ],
    night: ["Chin on her palm, rank put aside, a tired, true smile; the other arm along the table, fingers over the edge. Violet dusk, gold candlelight.", "Leaning back a little, one arm stretched out along the table toward you, head tipped, daring you. Candlelight from the left."],
  },
  {
    id: "xuanji", name: "Matron Xuan Ji", age: "230 years old, looks 35 to 40",
    look: "Dark brown hair in a loose, low knot with a jade flower, strands at the neck; warm brown eyes, laugh lines, a widow's calm and a teasing mouth. Bamboo green, cream, old gold.",
    day: [
      ["A close-cut dark green silk gown with a gold bamboo pattern, a cream inner collar open at the throat.", "Waiting: forearms crossed on the table, one eyebrow up, a string of jade beads hanging from her hand over the edge."],
      ["A sleek cream wrap dress with a wide green sash, a green shawl slipping to the elbows.", "Cheek on her knuckles, laughing quietly, the other hand patting the table's edge. The shawl's fringe falls over it."],
    ],
    night: ["Leaning in on her elbows, a peach held in both hands, looking at you over it. Warm amber lamplight.", "One arm along the table, her head resting on her upper arm, relaxed and sleepy, hand hanging over the edge. Low amber light, green shadows."],
  },
  {
    id: "lengshuang", name: "Queen Leng Shuang", age: "32 years old",
    look: "Long silver-white hair, a crown of ice crystals, ice-blue eyes, a small frost mark on the brow; severe, with a warmth she hides badly. Ice blue, white, silver.",
    day: [
      ["A slender ice-blue gown with a high silver collar and crystal beading, sleeves close to the wrist.", "Very straight, both hands laid on the table one over the other, chin lifted. A long veil from her crown falls over the edge at one side."],
      ["A sleek white dress under a fitted silver-blue coat, white fur at the collar only.", "Bent a little over the table, frowning in thought, a knuckle at her lips, the other hand flat with frost at the fingertips, just over the edge."],
    ],
    night: ["Crown set aside, hair loose over one shoulder and down over the edge, forearms on the table, eyes lowered, almost smiling. Cold moonlight, one small flame.", "Looking away with her chin on her hand, caught being fond of you, the other hand reaching halfway across. Blue light, warm rim."],
  },
  {
    id: "fengling", name: "War-Queen Feng Ling", age: "35 years old",
    look: "Long dark red hair, tied high by day; sharp golden-brown eyes, a strong jaw, athletic shoulders and arms; a fighter's grin. Rust red, dark leather, bronze.",
    day: [
      ["A fitted dark red silk tunic-gown with a leather corselet and bronze clasps, sleeves bound at the forearm.", "Leaning in hard on both fists, elbows out, grinning at a good fight. A red sash end hangs over the edge."],
      ["A sleek sleeveless black gown slit at the shoulder seams, a bronze torque, a wolf-red cloak thrown back.", "One forearm across the table, the other elbow up, chin on her fist, waiting for your move. Her hand grips the edge."],
    ],
    night: ["Hair down for once, slouched forward on folded arms, chin on them, eyes half shut and content. Campfire light from the left.", "Sitting sideways, one arm hooked along the table, looking back over her shoulder, fingers drumming on the edge. Firelight, deep brown shadows."],
  },
  {
    id: "yemo", name: "Empress Ye Mo", age: "1,200 years old, looks 35",
    look: "Black hair in a high, elaborate dressing with gold and dark red orchids; dark eyes, wine-red lips; bored of everyone but you. Wine red, black, violet, gold.",
    day: [
      ["A sleek wine-red velvet gown with a deep black collar, gold phoenix at the shoulders, long fitted sleeves with trailing points.", "One hand hanging over the edge, wrist loose, rings showing; the other props her temple. She looks down at you, entertained."],
      ["A narrow black silk gown with violet lining, an open standing collar, a gold chain at the waist.", "Both forearms on the table, a closed fan held between her hands, leaning in to tell you something. Trailing sleeve points over the edge."],
    ],
    night: ["Reclining on one elbow along the table, her fan open on it, hand hanging over the edge. Violet lamplight and smoke-coloured shadow.", "Orchids out, a few black locks loose on her shoulders, chin on both hands, for once not bored. Candlelight from below."],
  },
  {
    id: "huaqing", name: "Empress Hua Qing", age: "3,000 years old, looks 40",
    look: "Black hair, high under a jade crown by day, long and loose by night; serene brown eyes, a mature, open, handsome face; patient, kind, never fooled. Jade green, gold.",
    day: [
      ["A slender jade-green silk gown with gold dragons, a round collar, sleeves close to the elbow and wide below.", "Hands folded on the table, head a little bowed, regarding you with great patience. Both wide cuffs hang over the edge."],
      ["A sleek pale gold gown crossed at the front, a green jade belt, a sheer mantle.", "Laughing outright, one hand at her collarbone, the other laid on the table, fingers over the edge. Jade tassels swing from her crown."],
    ],
    night: ["Hair down, a jade pin still in it, leaning on one forearm, the other hand held out palm up. Gold candlelight.", "Both elbows on the table, cheek against her joined hands, tired and at peace, hair over the edge. Low gold light, green shadows."],
  },
  {
    id: "xinglan", name: "Saintess Xing Lan", age: "500 years old, looks in her mid twenties",
    look: "Very long indigo hair with a silver crescent in it, violet eyes, a poised, ironic, adult face; reads the board as she reads Heaven. Indigo, violet, silver stars.",
    day: [
      ["A close-fitting indigo gown with silver constellations, a wide neckline, long narrow sleeves.", "One finger tracing a line on the table, eyes on you and not on it. Her hair falls over the edge at one side."],
      ["A sleek lavender silk dress with a silver collar, a dark star-sewn cape behind the shoulders.", "Chin on her folded hands, elbows wide, one corner of the mouth up: she knows your next move. The cape's hem lies over the edge."],
    ],
    night: ["Leaning in on crossed forearms, hair sliding forward over the edge, a real smile. Starlight, a warm lantern from the right.", "Head tilted back a little, eyes nearly closed, one arm stretched along the table, fingers over the edge. Violet night light."],
  },
  {
    id: "chiyue", name: "Matriarch Chi Yue", age: "30,000 years old, looks 45",
    look: "Black hair with broad silver streaks, swept up under a gold crescent crown; a strong, handsome, lined face, dark red lips, a commanding eye. Blood red, black, gold.",
    day: [
      ["A sleek black gown with a red dragon coiling up from the waist, a sharp high collar, close sleeves.", "One arm laid along the table like the arm of a throne, hand over the edge; the other holds a closed red fan against her chin."],
      ["A fitted blood-red silk gown, gold moon phases down the front, a black mantle off one shoulder.", "Leaning in on both forearms, eyes narrowed, delighted: someone has finally made her think. The mantle falls over the edge."],
    ],
    night: ["Crown off, the silver-streaked hair half down, cheek on her hand, looking at you for a long time. Red moonlight, gold candle.", "Leaning back with one hand round a wine cup on the table and the other hanging over the edge, laughing low. Gold light from the right."],
  },
];

const has = (id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, `${id}.${e}`)));
const seat = (m: Maiden, s: string) => {
  const i = Number(s.at(-1)) - 1;
  const more = MORE[m.id];
  const [dress, pose] = [...m.day, ...more.day][i];
  return s.startsWith("day")
    ? `- \`tablefigures/${m.id}_${s}\` · **Day.** ${dress} *Pose:* ${pose}`
    : `- \`tablefigures/${m.id}_${s}\` · **Night.** *Dress:* as described in the chat (night outfit ${i + 1}). *Pose and light:* ${[...m.night, ...more.night][i]}`;
};
const reaction = (m: Maiden, s: string) => {
  const [base, how] = s.split("_");
  return `- \`tablefigures/${m.id}_${s}\` · from \`${m.id}_${base}\`, ${how === "pleased" ? `**she has won.** ${MORE[m.id].pleased}` : `**you have beaten her.** ${MORE[m.id].beaten}`}`;
};
const outfitId = (m: Maiden, o: string) => seatedOutfit(m.id, o);
/** What she has been painted in already, so that it is not painted again. */
const painted = (m: Maiden) => {
  const more = MORE[m.id];
  const done = SEATS.filter((s) => has(`${m.id}_${s}`)).map((s) => {
    const i = Number(s.at(-1)) - 1;
    return s.startsWith("day") ? [...m.day, ...more.day][i].join(" ") : `(night) ${[...m.night, ...more.night][i]}`;
  });
  return done.length ? `\n\n**Already painted, not to be repeated:**\n${done.map((d) => `- ${d}`).join("\n")}\n\n**New:**` : "";
};
/** A picture that came back wrong is asked again with what went wrong. */
const again = (id: string, line: string) =>
  AGAIN[id] ? `${AGAIN[id].line ? `- \`tablefigures/${id}\` · ${AGAIN[id].line}` : line}\n  - **Second try, please mind:** ${AGAIN[id].mind}` : line;
const missing = (pick: (m: Maiden) => { id: string; line: string }[]) =>
  MAIDENS.map((m) => ({ m, lines: pick(m).filter((x) => !has(x.id)).map((x) => again(x.id, x.line)) })).filter((x) => x.lines.length);
const seats = missing((m) => SEATS.map((s) => ({ id: `${m.id}_${s}`, line: seat(m, s) })));
const reactions = missing((m) => REACTIONS.map((s) => ({ id: `${m.id}_${s}`, line: reaction(m, s) })));
const outfits = missing((m) => SEATED_OUTFITS.map((o, i) => ({ id: outfitId(m, o), line: `- \`tablefigures/${outfitId(m, o)}\` · ${MORE[m.id].outfits[i]}` })));
const total = (part: { lines: string[] }[]) => part.reduce((n, x) => n + x.lines.length, 0);
const count = total(seats) + total(reactions) + total(outfits);
const list = (part: { m: Maiden; lines: string[] }[], head: (m: Maiden) => string) => part.map(({ m, lines }) => `### ${m.name} · ${m.age}\n\n${head(m)}\n\n${lines.join("\n")}\n`).join("\n");

const md = `# Gemini brief: the realm maidens at the game table (${count} pictures)

Hello Gemini! This is a standalone brief. Please send your work back as zips with the folder layout under “What to deliver”.

> Generated by \`scripts/table-figures-brief.ts\`; ids are exact. Pictures that already exist are not listed.

The player sits down to board games with the ten sovereigns of the realms, one at a time. Each is painted **seated across the
table from him**, cut out and set into the scene, with her hands and sleeves resting **on the table's edge and hanging a little over it**,
so that she really sits there. **The first forty you painted are in the game and came out just right:** build, light and finish these exactly as you did those.

| Part | What | Pictures |
|---|---|---|
| 1 | More seats: two more by day and two more by night for each | ${total(seats)} |
| 2 | How she takes a win and a loss | ${total(reactions)} |
| 3 | Her own outfits, seated | ${total(outfits)} |

Any part can come back by itself, in any order.

## Everything new: nothing we have seen before
**Every pose is unique, and so is every piece of clothing in part 1.** No repeats of the first forty, of any other painting you have made of these
women (portraits, outfits, boudoir and night series), or of each other.
- **Clothing (part 1, day and night):** a fully new design each time: another cut, neckline, sleeve, pattern and fabric, and other jewellery. Never an
  earlier dress in a new colour or with a new trim.
- **Poses (parts 1 and 3):** other arms, hands, turn of the shoulders and tilt of the head. Never an earlier pose mirrored or with one hand moved. Please
  don't fall back on chin on hand, folded arms or hands laid together unless the line asks for it.
- **Across the ten as well:** no two women in the same pose or the same dress.
- Under each name in part 1 stands what is **already painted**. Put your new picture beside those before you send it: if one could be taken for the other, paint it again.
- Only two things stay the same on purpose: in part 2 the picture a reaction comes from, in part 3 the outfit on the sheet (its pose is new). Her face
  and hair colour are always her own.

## They are grown women, every one
This is the thing that has gone wrong most often. **These are rulers in their prime, from 27 to 30,000 years old**, and each must read as
the age she looks (it stands beside her name) at first glance:
- **Face:** an adult's, with defined cheekbones and jaw, a longer face, eyes of a natural size. Never round, doll-like or girlish.
- **Figure:** a mature woman's, exactly as in your oil series. Please don't slim, flatten or shorten them; it holds in every outfit.
- **Proportions:** a head of normal size on an adult's neck and shoulders, arms and hands to match. An earlier batch had large heads on
  small bodies and tiny arms.
- **Older faces stay older:** Xuan Ji, Hua Qing and above all Chi Yue (silver in her hair, lines at her eyes) are not to be made younger.
- Ten different women: no shared face.

A picture that draws any of them childlike is not placed.

## Style
Your **oil series** (“realm-maidens-oil-v3”), not the ink-wash style of the rest of the game: rich, polished, lifelike fantasy realism,
no ink outlines, soft glowing skin, detailed silk, metal and hair, deep shadows, a glossy finish. By day clear, warm, soft light; by
night the light named in each line. Her face, hair and colours as on her reference sheet.

## How each picture is built (this matters most)
- **Portrait 3:4, 1536 × 2048 or larger.** One woman, alone.
- **Background: one flat, even mid grey (#808080), nothing else.** No room, floor, gradient, glow, smoke, sparks or shadow on it.
- **The table is a block of the same flat grey**, straight across the whole width, its top edge level at **76% of the height**. No wood, line,
  texture or shadow: the grey hides her below, and we put the game's own table there.
- **Her forearms or hands lie on that edge**, and what the line names (fingers, a cuff, a sash, a lock of hair) **hangs over it, down in
  front of the grey block, by 5 to 12% of the height**. Only that: never her body or lap below the edge.
- **Seen straight on at her eye level, from the seat across from her**, close enough to talk. She faces us or turns slightly to our right, and looks at us
  unless the line says otherwise. She sits at the left of the screen: a hand that reaches out reaches to our right.
- **Everything inside the frame:** the whole crown with some air above it, both elbows, all loose hair and cloth. Nothing cut by the
  left, right or top edge. Her face is about a fifth of the picture's height, near the middle.
- **Two arms, two hands, five fingers each**, wrists that bend as wrists do. Please count before you finish; the hands are what
  the player sees nearest.
- Clean edges round hair and gauze, no light halo. No game pieces, board, cups or books beyond what a line names. No text, frame or signature.

## Dress
- **Day:** sleek and well cut, as each line says: silk that follows the figure, few layers, fine detail. No armour, no heavy court robes (part 3 apart).
- **Night: see the description in the chat prompt.** The art director gives the dress there; this brief holds only pose and light.
- All of it new, as above: nothing she has worn before.
${seats.length ? `
# Part 1 · More seats (${total(seats)})

${list(seats, (m) => `${m.look} (\`references/${m.id}.jpg\`)${painted(m)}`)}` : ""}${reactions.length ? `
# Part 2 · How she takes a win and a loss (${total(reactions)})

When a game ends, the game changes the picture she sits in for one of these, **so the two must be the same painting but for her feeling**:
- Work **from your own finished picture** named in the line: by day \`references/<id>_day1.jpg\`; by night \`<id>_night1\` from your last batch.
- **Keep as they are:** face, hair, crown, dress, jewellery, light, size, how far she sits from us, where her head is (within a hand's width),
  the table's edge, and what hangs over it.
- **Change only:** her expression, the tilt of her head, and the hand or arm the line names.
- A feeling a grown ruler shows: clear at a glance on a phone, never a cartoon face.

The others you painted this way change in the game without a seam: same size, same place. These should do the same.

${list(reactions, () => "Everything else as in the picture it comes from.")}` : ""}${outfits.length ? `
# Part 3 · Her own outfits, seated (${total(outfits)})

The player can choose what she wears at the table. Her outfits are on one sheet each, \`references/<id>_outfits.jpg\`, every one with its name above it.
- **The same outfit**, recognisably: cut, colours, pattern, crown and hair. The pose is new, never one from the sheet or from any other picture of her.
- **The sheet is in the ink-wash style: take the clothes from it, never the finish.** These are in the oil style of the first forty.
  Her face is the one on \`references/<id>.jpg\`.
- Leave out the place, the weather and what she holds on the sheet (lantern, parasol, basket, horse), unless the line names it.
- Wide sleeves and cloaks may lie on the table and hang over its edge, but nothing is cut by the frame: let them fall close to her.

${list(outfits, (m) => `\`references/${m.id}_outfits.jpg\` · face: \`references/${m.id}.jpg\``)}` : ""}
## What to deliver
\`\`\`
tablefigures/<the name in the line>.webp      e.g. tablefigures/yunxi_day3.webp, yunxi_day1_pleased.webp, yunxi_court.webp
\`\`\`
WebP or PNG at full quality, still on the flat grey: please don't cut them out yourself, we do that here.
`;
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/TABLE_FIGURES_BRIEF.md"), md);
console.log(`TABLE_FIGURES_BRIEF.md: ${count} pictures missing (seats ${total(seats)}, reactions ${total(reactions)}, outfits ${total(outfits)})`);
