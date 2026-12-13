// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 5: guwen, xuanji, qinshuang, yingxue, yanfeiyan. She is the draw: the intimate plates paint her alone,
// posed for the viewer (who is the Sovereign), with at most a hint of him at the edge.
import type { BookPlateSpec, PlatePrompts } from "./types";
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";

/** The Sovereign by his default name, for Gemini (kept apart so the text lint can tell it from game text). */
const MO = "Mo Xuanye";

/** Closes every prompt: the house style for the book plates. */
const STYLE =
  " Style: painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait; no text or lettering anywhere in the image.";

export const MORE_5: Record<string, BookPlateSpec[]> = {
  // ── Gu Wen (Brotherhood) ─────────────────────────────────────────────────────────────────────
  guwen: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Nine Tripods Lit",
      caption: "He kept nine cauldrons burning and one hand always free, for the pulse of whoever came through the door next.",
    },
    {
      n: 5,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Two Flames in the Valley",
      caption:
        "The boy's fire roared gold and hungry, and Gu Wen tended his own small green one as calmly as a night kettle, as if there were no crowd at all.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "The Tribunal at Twenty-One",
      caption:
        "He was twenty-one and told the elders only the truth, and it was twenty years before he let anyone ask him whether that had been the right medicine.",
    },
    {
      n: 7,
      part: 3,
      after: "bond:4",
      kind: "lore",
      title: "The Emperor's Prescription",
      caption:
        "He laid his court seal on the step beside the tray and walked out of the palace, and of all the oaths he ever broke it was the only one he was proud of.",
    },
  ],

  // ── Matron Xuan Ji (realm maiden) ────────────────────────────────────────────────────────────
  xuanji: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Matron of Sixty Springs",
      caption: "Sixty springs answered to her hand, and for two hundred years she had asked nothing of any of them but that they run.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "The Bamboo Moves",
      caption:
        "She poured the judges tea first, as custom asked, and only when they set their cups down untouched did the bamboo begin to move.",
    },
    {
      n: 7,
      part: 1,
      after: "court:2",
      kind: "lore",
      title: "The Spring Heart Beneath",
      caption:
        "Every spring in the Sanctuary drank from that one green pulse, and she pressed the lotuses into it by hand, one at a time, as though tucking in a child.",
    },
    {
      n: 8,
      part: 3,
      after: "tale:4",
      kind: "lore",
      title: "Ten Thousand Leaves",
      caption:
        "Song Heng had read one line of their Script and died for it, so she read none, and had every written leaf swept up and fed to the pill gardens.",
    },
    {
      n: 9,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Taking Your Measure",
      caption:
        "Her painted fingertips stayed over your heart long after the kiss, counting, and whatever she counted there she kept to herself, smiling.",
    },
    {
      n: 10,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "The Cranes Left the Terrace",
      caption:
        "Somewhere before midnight every crane on the terrace took flight, and in the morning she blamed the steam with a perfectly straight face.",
    },
    {
      n: 11,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Every Lantern Lit",
      caption:
        "She had decided she was too old to be shy about being seen, so she left every lantern on the hillside burning and the screens open to all of them.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Purely for Your Meridians",
      caption:
        "She still swore the peach was purely for your meridians, with the juice running down her wrist and her robe somewhere on the floor.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Green Light Through the Boards",
      caption:
        "The Spring Heart beat slow beneath the floor all that night, and towards dawn she laid her cheek to the boards and said it had never kept time with anyone before.",
    },
  ],

  // ── Qin Shuang ───────────────────────────────────────────────────────────────────────────────
  qinshuang: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Up on the Roof",
      caption: "Everyone else on Cloudpeak ran indoors when the storms came over, and she ran up onto the roof.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "action",
      title: "One Breath Early",
      caption: "The bolt struck the sand where her foot had been a heartbeat before, and she was already laughing.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "lore",
      title: "Astral Thunder at Seven",
      caption:
        "There was not a cloud over the Qin yard that morning, and the elders called it a blessing for years, because none of them had been holding the sabre.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:4",
      kind: "action",
      title: "Eyes Shut, Blade True",
      caption: "His blade caught the sun exactly as Heaven meant it to, and she had already closed her eyes.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "That Never Happened",
      caption:
        "She held the sabre on you from three paces away with sand in her hair and her mouth still red, and swore it had been a feint.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Surrendered Blades",
      caption:
        "Her armour lay from the door to the bed like a lost battle, buckle by buckle, and for once she did not dispute a single piece of it.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "The Tally, Disputed",
      caption:
        "She kept the night's tally on your chest in brush and ink, and disputed every stroke of it with her head on your shoulder.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Sparks on the Water",
      caption:
        "The spring fizzed with little sparks wherever her skin met it, and she dared you, scarlet to the ears, to come in anyway.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Veil on the Sabre",
      caption:
        "By the time the storm blew itself out she had tied her wedding veil round the sabre's hilt like a captured pennant, and declared the night a draw.",
    },
  ],

  // ── Ying Xue ─────────────────────────────────────────────────────────────────────────────────
  yingxue: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Above the Star-Tombs",
      caption: "She could read a week of the tundra's comings and goings in one look down a slope, and she always looked twice.",
    },
    {
      n: 5,
      part: 0,
      after: "tale:1",
      kind: "action",
      title: "The Pack Leader",
      caption: "She took the biggest one herself, with the last arrow, because the cloak was for you and only the leader's pelt would do.",
    },
    {
      n: 6,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "The Name on the Door",
      caption:
        "She had been alone in the dark for years when she found whose name was waiting there, and she buried it deeper and told no one, not even, later, her queen.",
    },
    {
      n: 7,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Lu in the Drift",
      caption:
        "It was the first story she had told in seven years in which her brother was laughing, and she gave it to you the way a ranger settles a debt.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "The Wind Turned",
      caption:
        "She looked at you the way she looked at tracks, for one long moment in the red snow, and then she did not wait for you to move.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "One Pelt, One Fire",
      caption:
        "She unlaced her winter silks as calmly as she skinned a hare, and only her cold hands, when they found you, gave her away.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "A Small Fire, on Purpose",
      caption: "She built the fire small that second time, and when you mentioned it she said a ranger never wastes wood.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Snowmelt by the Brazier",
      caption:
        "Every hut on Lu's Road had its brazier, and the one at the third day's walk also had a tub, which she said was for travellers and shared with nobody but you.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Knives Beside the Furs",
      caption:
        "She laid her knives out beside the furs in a neat row before she let you near her, and told you quite seriously that a bride guards her own den.",
    },
  ],

  // ── Yan Feiyan (Brotherhood) ─────────────────────────────────────────────────────────────────
  yanfeiyan: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "A Bun for the Line",
      caption:
        "Even at the head of the whole legion, with the granary full behind him, he kept one bun in his sleeve for a line that was no longer there.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "action",
      title: "The Bandit General Falls",
      caption:
        "He had rehearsed the fall eleven times in the barracks yard, and still complained afterwards that the boy had struck him on the wrong side.",
    },
    {
      n: 6,
      part: 0,
      after: "tale:1",
      kind: "lore",
      title: "Traitor by Decree",
      caption:
        "The decree that named him traitor arrived before the rice was cooked, and he made the herald wait on the wall until every man had eaten.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:3",
      kind: "story",
      title: "Bai Zhan Ladles",
      caption:
        "Bai Zhan said nothing at all that morning, and filled the marshal's bowl to the brim, which in the Iron Legion said more than words.",
    },
  ],
};

export const MORE_PROMPTS_5: PlatePrompts = {
  // ── Gu Wen ───────────────────────────────────────────────────────────────────────────────────
  guwen_4: `Gu Wen, a lean, composed physician of about forty in green scholar's robes with his sleeves tied back by a rust-red cord, stands at the heart of the Nine-Tripod Alchemy Hall at Cloudpeak at the fourth bell before dawn, the hall's nine great bronze tripod cauldrons all lit in a ring around him. A dozen jade-green pills hang in the air before his chest inside a faint, translucent hexagonal barrier of jade light (his Jade Pill Barrier), slowly turning; two fingers of his left hand rest lightly on his own right wrist, out of habit, taking his own pulse while he works. In the foreground at the bottom of the frame, his hand-annotated folio lies open on a workbench among pestles, silver acupuncture needles in a roll and three freshly re-labelled jars. The cauldrons rise in the middle ground, their mouths breathing coloured smoke (cinnabar, jade, amber) that twists up into the dark rafters at the top of the frame, where bundles of drying herbs and a carved crane hang. Cool pre-dawn blues against warm furnace light, with the jade glow of the pills as the brightest note; calm, exact, quietly formidable. ${STYLE}`,

  guwen_5: `The alchemy contest at Cinnabar Pill Valley at its height, at the instant both pills form: on a raised stone terrace ringed by a vast crowd, two cauldrons blaze side by side. On the left a young alchemist, Mu Qingyang, works a heaven-sent bronze cauldron wreathed in roaring, hungry gold fire that claws upward and throws wild shadows, his face lit with fevered triumph. On the right, a step nearer the viewer, Gu Wen in green robes with sleeves tied back tends a plain cauldron over a small, perfectly steady jade-green flame, one hand lifting the lid a finger's width, his face utterly calm, as if he were alone in his own clinic. Above each cauldron a pill is condensing out of the smoke: the boy's gaudy and gold, Gu Wen's small, clean and luminous. The crowd fills the middle distance in tiers of banners and craning faces, and behind them the valley's terraced red furnaces climb toward a smoky cinnabar sky. Fierce gold against cool jade, the eye going from the roaring fire to the quiet green flame; tense, proud, a teacher's last lesson. ${STYLE}`,

  guwen_6: `Twenty years before Cloudpeak, the tribunal hall of the Bamboo Sanctuary: a young Gu Wen, twenty-one, slight and earnest in plain green physician's robes, stands alone before a long raised bench of stern Sanctuary elders in grey, testifying, his hands clasped tightly before him and his face pale but steady. A few paces from him, a young Shen Lian, sharp-featured and fierce-eyed in an alchemist's dark robes with her wrists unbound, has just spat at his feet and turned her head away from him in contempt; a confiscated dual-qi elixir set, glinting vials in a lacquer case, sits on the evidence table between them. Gu Wen fills the lower middle of the frame, seen in three-quarter view, the wet mark on the floor before his shoes; the elders loom above in the middle distance beneath a carved bamboo-and-crane screen. Tall shafts of grey light fall from high lattice windows at the top of the frame, and through one of them bamboo sways in rain. Muted greens and slate greys with one warm glint in the vials; honest, painful, a decision he will carry for twenty years. ${STYLE}`,

  guwen_7: `Years before Cloudpeak, the throne hall of the old Imperial Court: the young court physician Gu Wen in green robes kneels, then begins to rise, having just laid his jade court seal on the lowest step of the dragon throne beside a lacquer tray of crimson longevity elixirs in crystal vials, which he has pushed away untouched. Above him at the top of the long stair the Emperor, an ageing, hollow-eyed figure in gold dragon robes, leans forward on his throne in cold fury, half lost in incense smoke and shadow. Ranks of courtiers and eunuchs in official caps line both sides of the middle ground, frozen and aghast, and imperial guards with halberds stand at the pillars. Gu Wen is in the lower third of the frame, small against the vast gold-and-crimson hall but the only figure lit cleanly, by a shaft of daylight from the open doors behind the viewer; the throne, banners and coiling dragon pillars rise into darkness at the top. Rich imperial gold and blood-crimson against the plain green of his robes; defiant, principled, the first oath he was proud to break. ${STYLE}`,

  // ── Matron Xuan Ji ───────────────────────────────────────────────────────────────────────────
  xuanji_5: `Matron Xuan Ji, a serenely beautiful immortal matron who looks about thirty-five, in flowing layered emerald silk with jade pins in her dark hair and painted fingertips, stands barefoot on the still surface of the Sunken Spring at dawn as if on glass, the water dimpling in green rings of light beneath her feet. She holds a celadon teapot tilted in one hand, and the stream she pours does not fall but curves away through the air in a long silver ribbon that becomes a living channel of spirit water, branching down the hillside to feed spring after spring among the bamboo below; a jade ring on a fine chain rests at her throat. She looks straight at the viewer with an amused, knowing half-smile, as if guessing your age. The foreground holds lotus pads and steam on the spring's dark water; she fills the middle; behind and below her the Emerald Bamboo Sanctuary falls away in terraces of bamboo and mist, dozens of springs glinting like coins, and the Sunken Spring Pavilion's curved roof rises at her shoulder. Jade greens, pearl mist and dawn gold; regal, unhurried, two centuries of patience. ${STYLE}`,

  xuanji_6: `At the mossy timber spring gate of the Emerald Bamboo Sanctuary under a bright, stormy sky, Matron Xuan Ji in emerald silk unleashes Primordial Wood Nirvana against a column of Righteous Alliance envoys in stark white robes: around her the bamboo grove surges to life, stalks bursting up through the flagstones, green shoots coiling round drawn swords and white banners and lifting armoured judges off their feet, while the spring water rises behind her in a curling green wave. She stands quite still in the eye of it with a teacup still in one hand, her other hand raised palm-outward, sleeves and loose hair streaming in the green wind, expression perfectly pleasant; at the very edge of the frame, a step behind her shoulder and half in shadow, ${MO} in black and gold stands with her, small beside the storm she has made. In the lower foreground on the gate step, a full cup of tea sits untouched where an envoy set it down, the slight that started it. The white-robed column breaks apart in the middle ground, swords flying, two envoys hanging upside down in the bamboo; above, the gate's carved arch, storm-lit cloud and a burst of bamboo leaves fill the top of the frame. Vivid jade and living green against cold white; serene fury, a widow who has finally stopped standing alone. ${STYLE}`,

  xuanji_7: `Lore of the Sanctuary, painted as a cutaway: at night in a cavern of living stone directly beneath the Sunken Spring Pavilion, Matron Xuan Ji kneels in emerald silk beside the Spring Heart, a great slow-beating pulse of green light cradled in the rock, pressing a pale jade lotus into it with both hands while a basket of more lotuses rests beside her. From the Heart, luminous green veins spread out and up through the earth in every direction like the roots of a vast tree, branching into sixty thinner threads that rise through soil and rock to sixty little springs glinting on the surface above, where villages, rice terraces and pill gardens drink from them. Off to one side, toward the scorched Pill Conference hall, one dark vein has gone black and hungry, curling away like a burn, where the heaven-sent cauldron once drank. Xuan Ji is in the lower middle of the frame; the glowing root-map fills the middle and the surface world with its pavilion, bamboo and night sky crowns the top, so the eye climbs from her hands along the veins to the springs. Deep earth browns and glowing jade, a few black threads of blight; reverent, explanatory, tender. ${STYLE}`,

  xuanji_8: `On the morning after the First Great Correction, in the bamboo groves of the Emerald Bamboo Sanctuary: every leaf on every stalk is marked with the same small, illegible black brushstroke marks, like a swarm of ink beetles, so that the whole grove looks written over; render them as abstract ink marks, not readable characters. Matron Xuan Ji in emerald silk, sleeves tied back and skirts knotted at the knee, sweeps the fallen marked leaves into great baskets with a bamboo broom, unhurried and entirely unimpressed, while behind her apothecary pupils carry full baskets down the path toward the steaming compost beds of the pill gardens, where lotus shoots already rise. In the foreground at the bottom of the frame lies a drift of the inked leaves and the broom's bristles; she stands in the middle ground with her head turned slightly toward the viewer, one eyebrow raised; the grove of marked bamboo towers above into a pale, overcast sky. Song Heng's jade ring glints on its chain at her throat. Pale greens and ink blacks with soft morning grey; eerie and wry, a woman refusing to read. ${STYLE}`,

  xuanji_9: `Close and intimate in the Sunken Spring Pavilion at dusk, seen from the viewer's own eyes: Matron Xuan Ji, a beautiful mature woman who looks about thirty-five, has settled onto the viewer's knee as if it were her own cushion, her emerald silk robe loosened low at the neck and slipping off one shoulder to show the cream-lace edge of a jade silk under-bodice, its skirt parted over one bare crossed thigh, and leans in a breath away after a slow kiss, her lower lip just caught between her teeth. One painted hand has slid inside the viewer's collar and rests flat over his heart, fingers spread, as if taking its measure; only the dark edge of that collar shows at the bottom of the frame. Her eyes are half-lidded, amused and warm, and a strand of loosened hair falls across her cheek. Behind her the low tea table holds a pot and two cups gone cold, and through the open screens bamboo sways against a violet sky with the first lantern lit. Warm amber lamplight on her skin and jade silk, cool violet dusk beyond; charged, breathless, devastatingly patient. ${STYLE} ${KISS_LIMITS}`,

  xuanji_10: `Late at night beside the new spirit spring at Cloudpeak, a single lantern still burning: Matron Xuan Ji, a mature, beautiful woman, sits on the spring's mossy stone edge with her bare feet and calves in the steaming water, her long black hair loose down her back. She wears a slip of sheer jade silk gone dark and clinging with steam, its thin gold straps slipped low on her shoulders, the back cut away to the base of her spine and laced across with a net of fine gold chains hung with tiny jade droplets that catch the lantern light, the skirt slit to the hip on both sides and parted over her bare thighs; her damp emerald under-robe lies dropped on the stone behind her. She leans back on one hand and looks over her shoulder at the viewer with a slow, thoroughly satisfied smile, steam curling around her bare back and the glinting chains. Above and behind her, against the moon, a whole flock of white cranes is lifting off the terrace at once, wings beating through the steam. Her discarded sash trails into the water in the foreground at the bottom of the frame, beside an overturned teacup; the spring and the cranes fill the middle and top. Moonlit silver and jade, the lantern's lone gold on her skin and chains; languid, smug, tender. ${STYLE} ${INTIMATE_LIMITS}`,

  xuanji_11: `Night in Matron Xuan Ji's guest pavilion at Cloudpeak with every lantern lit, inside and out, and all the screens slid wide open to the hillside: she stands framed in the open doorway, her hair down past her waist, in a high-cut bodysuit of emerald silk and cream lace that plunges to her navel between two gold-embroidered lotus petals, its sides cut away at the waist to bare skin, with sheer jade stockings held by gold lotus-clasp garters; over it a sheer emerald gauze robe hangs open and unbelted from her shoulders, the lamplight behind her turning it to a glowing green haze that frames her and hides nothing. One hand rests high on the door frame; the other is held out toward the viewer, palm up, beckoning, and her expression is frank, unhurried and amused, too old to be shy about being seen. Lanterns climb the hillside behind her in long glowing strings, and the spring steams in the dark beside the path. The polished floor in the foreground reflects the lanterns like a lake; she fills the centre; the eaves hung with more lanterns and a starry indigo sky fill the top. Lantern gold everywhere against deep green and indigo; bold, warm, live-loudly glorious. ${STYLE} ${INTIMATE_LIMITS}`,

  xuanji_12: `A languid summer afternoon in the Sunken Spring Pavilion, the bamboo blinds half lowered and striping the room with green-gold light: Matron Xuan Ji reclines on a low silk divan, her hair spread over the cushions, her emerald robe dropped in a heap on the floor beside it. She wears a cropped dudou halter of sheer jade silk embroidered with a single gold peach branch across the bust, tied with one gold cord at her nape and another at her waist, bare-backed and cut deep at the sides, and a low-slung skirt of sheer emerald gauze panels hung from a fine gold chain at her hips, open on both legs to the hip and falling away from her long bare legs, a thin gold anklet on one ankle. She holds out a glistening slice of spirit peach between two painted fingertips toward the viewer's lips, juice running down her wrist, and fixes the viewer with a perfectly straight, mock-serious face that is about to break into a smile. A bowl of cut peaches and a tea set sit on a lacquer stool in the foreground at the bottom of the frame; she fills the middle diagonally; above, the blinds, a hanging lantern and a glimpse of the steaming spring through the gaps. Warm peach, gold and jade tones; teasing, indulgent, the most patient seduction in the Sanctuary. ${STYLE} ${INTIMATE_LIMITS}`,

  xuanji_13: `Her wedding night in the Sunken Spring Pavilion, long after the lamps have gone out: the only light is the Spring Heart's slow green glow rising up through the gaps between the floorboards from the cavern beneath, lighting her from below. Matron Xuan Ji lies on her side on a spread of red wedding silk over the warm boards, her long hair loose across the silk, her cheek resting near the floor as if listening to the heartbeat beneath; she looks up along the floor at the viewer with heavy-lidded, contented eyes. Her bridal under-robe of sheer crimson gauze hangs open and slides off one shoulder, over a red lace corselet worked with tiny gold cranes, cut high on the hip and low at the bust, with sheer red stockings whose tops are embroidered in gold; a fine gold body chain runs from her throat to her waist, a small jade disc at its centre. Her gold bridal headdress has been set aside on the floor in the foreground, beside two red cups and Song Heng's jade ring on its chain, laid carefully on a folded sash. Lines of green light run in parallel stripes across the floor and across her skin and red lace; the shut screens and a red lantern, unlit, rise into shadow at the top of the frame. Deep crimson and glowing jade in near darkness; the vow made flesh, intimate and serene. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Qin Shuang ───────────────────────────────────────────────────────────────────────────────
  qinshuang_4: `Qin Shuang, a fierce, athletic young woman of twenty-one in fitted storm-black leather armour with a long dark braid, stands on the ridge of the Martial Arena's highest roof at Cloudpeak in the heart of a night thunderstorm, sabre raised overhead, and violet-white lightning is branching down out of the clouds straight into its point and crackling along the blade to her gauntlet. She is soaked, rain streaming off her, her braid lifting with static, and she grins down at the viewer with wild, delighted defiance. Below her in the foreground the wet roof tiles shine in the flash, and far below in the middle distance the sect's courtyards lie empty, every door shut, every window glowing with lamplight where everyone else has taken shelter. Above, the boiling storm clouds fill the top third of the frame, veined with lightning that echoes the shape of her blade. Storm blacks and indigo, violet lightning and silver rain; exultant, untamable, a girl who runs toward the thunder. ${STYLE}`,

  qinshuang_5: `A night thunderstorm over the Celestial Martial Arena at Cloudpeak, at the exact instant a bolt of lightning strikes the rain-soaked sand: Qin Shuang in storm-black leather is already in mid-air a pace to one side, having leapt clear a breath before it hit, her pale thunder-wood practice blade sweeping round in both hands, her face blazing with discovery and laughter. The strike throws up a white fountain of fused sand and steam where her foot had been, in the lower middle of the frame, and its glare lights her from below. Her opponent is only implied: the viewer faces her, and her blade is aimed past the frame. Rain hangs in silver streaks frozen by the flash; the tiered stone seats of the arena curve away into the dark middle distance, and the top of the frame is a churning violet sky split by the bolt's crooked trunk. Electric violet, white and wet black; kinetic, triumphant, the moment she felt Heaven lean. ${STYLE}`,

  qinshuang_6: `Fourteen years ago, in the snowy practice yard of the Qin clan in Frostveil under a perfectly cloudless, pale winter sky: a pillar of astral thunder, white and starry and threaded with violet, comes straight down out of the clear blue onto a small seven-year-old girl with a wooden practice sabre raised above her head. Render it as a legend painted in a scroll's manner: the bolt is full of tiny stars, as if a piece of the shattered sky had fallen; the snow around her is blown outward in a perfect ring; and on the child's back, through her torn padded coat, a branching mark like a lightning tree is beginning to glow. In the middle distance clan elders in dark furs stand frozen at the edge of the yard, one dropping a teacup, their faces caught between terror and awe. The clan's dark sabre hall with icicled eaves rises behind, and the top of the frame is that impossible empty blue sky with the bolt's trail still burning in it. Pale blue, snow white and star-violet; mythic and frightening, the day Heaven marked her. ${STYLE}`,

  qinshuang_7: `The forty-second duel, in the great snow ring of the Qin clan in Frostveil before the whole assembled clan: at the decisive instant, the golden-haired cousin Qin Haoran's sword flashes with a blinding spot of sunlight thrown straight into Qin Shuang's face, a gust lifting a wall of snow across the ring, and she has already closed her eyes. She drives forward through the glare and the blown snow, storm-black leather, braid whipping, eyes shut and face utterly calm, her violet-crackling sabre stopping a single hair's breadth from his throat. Qin Haoran is seen from behind and to one side in the right of the frame, his blade wide; she fills the centre, lit gold by the stolen sunlight. The clan crowds the ring's edge in the middle distance in dark furs and banners, every mouth open, utterly silent; above, a pale cold sky with a bank of storm cloud building over the sabre hall. Dazzling gold glare and cold blue snow with violet lightning on her blade; decisive, the first win of her life. ${STYLE}`,

  qinshuang_8: `In the Celestial Martial Arena at dusk, seen from the viewer's own eyes as he lies on his back in the sand: Qin Shuang, an athletic young woman of twenty-one, has just scrambled up off him and stands three paces away holding her sabre pointed down at the viewer at arm's length, her storm-black leather jacket pulled askew off one shoulder, the violet silk undershirt beneath torn open at the collar to bare her shoulder and collarbone, the split of her fighting skirt showing one long leg, sand in her dishevelled braid and on her cheek, her lips parted and still reddened from the kiss she has just stolen. Her face is scarlet to the ears, eyes wide and furious and shining, as if she has no idea what her own mouth just did. The sabre's point, crackling faintly violet, is close in the foreground at the bottom of the frame, and the scuffed sand between her boots shows the marks of the pin. Behind her the empty stone tiers glow copper in the last light, with an approaching storm cloud above. Copper dusk and violet sparks; breathless, flustered, charged. ${STYLE} ${KISS_LIMITS}`,

  qinshuang_9: `The Sovereign's chamber at Cloudpeak on a storm night, lit only by a guttering candle and the white flash of lightning through the window: a trail of storm-black armour pieces lies across the floor from the door to the bed (pauldrons, bracers, a breastplate, unbuckled straps), each dropped where it fell like a surrendered blade, with her sabre leaning against the door. At the end of the trail, Qin Shuang, a young adult woman, stands by the bed with her back to the viewer in a violet silk teddy cut away at the back to the base of her spine, its high-cut legs edged with silver lightning embroidery and its open sides laced with thin black leather cords, storm-grey thigh-high stockings on plain black leather garters; a rain-damp sheer white under-robe has slid to her elbows. Her long dark braid is undone and wet over one shoulder, and the lightning-shaped scar branching down her bare spine is lit violet by the flash. She looks back over her shoulder at the viewer with her jaw set and her cheeks burning, daring and terrified at once. The armour trail leads the eye up from the foreground to her; rain streams down the window behind, a red bed curtain half drawn. Candle gold, storm blue and lightning white; the threshold, raw and tender. ${STYLE} ${INTIMATE_LIMITS}`,

  qinshuang_10: `Late at night in a rumpled bed at Cloudpeak, a single lamp burning: Qin Shuang lies on her front on top of the tangled white sheets, propped on her elbows, her legs bent up behind her and crossed at the ankles, one dark stocking pushed down to her calf. She wears a cropped storm-violet silk camisole that leaves her back bare but for two black ribbons crossed between her shoulder blades, and high-cut violet lace briefs with a small silver lightning charm at one hip; her loose hair falls to one side and her battered notebook lies open on the pillow beside her. She holds an ink brush poised above the viewer, tongue between her teeth in concentration, and looks up from under her brows with a challenging, mischievous grin, about to add another stroke to a tally of neat ink marks; the only sign of him is a bare shoulder and part of a chest at the very bottom edge of the frame, out of focus, where the tally is written. An ink stone and a skewer stick lie on the floor in the foreground; behind her a window shows a fading storm, raindrops on the glass. Warm lamplight on skin, violet silk and white sheets with violet storm-light at the window; playful, confident, intimate. ${STYLE} ${INTIMATE_LIMITS}`,

  qinshuang_11: `A mountain hot spring above Cloudpeak at night beneath a rumbling storm sky: Qin Shuang, an athletic young adult woman, sits on a flat rock at the spring's edge with only her calves in the steaming water, in a slip of sheer violet silk soaked through and clinging dark and glossy to her waist and thighs, its bodice a band of silver lightning embroidery across her bust, its thin straps knotted at the shoulders and its back scooped to the waist so the branching lightning scar shows, the skirt slit to the hip on both sides; a narrow black leather belt cinches her waist. Her wet dark hair is loose and plastered down her spine. Wherever her skin meets the water, tiny violet sparks fizz and dance across the surface around her calves and trailing fingers like fireflies, lighting her from below. She has turned at the waist to look back at the viewer over her shoulder, scarlet to the ears, one eyebrow raised in an open dare, one hand on her hip. Her storm-black leathers and sabre lie tossed on a rock in the foreground at the bottom of the frame; steam fills the middle; above, black pines and a sky flickering with distant lightning. Violet sparks, silver steam and deep night blues; daring, playful, sensual. ${STYLE} ${INTIMATE_LIMITS}`,

  qinshuang_12: `Dawn after her wedding night, the storm just blown out and the window full of washed silver light: Qin Shuang, a young adult woman, sprawls on her front on top of a bed of rumpled crimson wedding silk, in a crimson bridal bustier of silk and black lace whose boning is stitched with violet lightning, laced up the back with violet ribbon, its low back showing the top of the lightning scar on her spine as it catches the first sun; a sheer red silk wrap skirt has fallen open across the bed from her hip, showing her legs in black thigh-high stockings with red garter ribbons, one slipped down to her knee. Her hair is a wild dark tangle on the pillow. She is propped on one elbow, chin on her fist, grinning at the viewer with sleepy, smug triumph. On the bedpost beside her hangs her sabre in its sheath, and knotted round its hilt like a captured battle pennant is her red bridal veil, fluttering slightly in the breeze from the open window. Her red wedding robe lies discarded on the floor in the foreground among scattered hairpins; behind, rain-wet eaves drip and the last violet cloud drifts off over the peaks. Crimson silk, silver dawn and a last trace of violet; victorious, tender, a draw that counts. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Ying Xue ─────────────────────────────────────────────────────────────────────────────────
  yingxue_4: `Ying Xue, a lean, wolfish young woman of twenty-six with white hair and sharp amber eyes, crouches on a black crag of rock above the frozen tundra of Frostveil at night, wrapped in a heavy white wolf-fur cloak, a horn bow across her knees and a pale arrow nocked loosely, perfectly still. Below her the snowfield stretches away under a sky of broken, glittering stars and faint green aurora, and in it the black, half-buried mouths of the ancient star-tombs gape like sleeping beasts, starlight leaking from their cracked doors; a single line of fresh wolf tracks winds across the snow toward them. Her breath mists, and she looks straight at the viewer over her shoulder with an amused, predatory calm. The rock and a scatter of frost-rimed bones fill the foreground at the bottom of the frame, she fills the middle-upper frame in silhouette against the stars, and the tombs and tundra recede into the far distance. Ice blues, bone whites and starlight silver with the warm amber of her eyes; wild, watchful, the queen of a cold country. ${STYLE}`,

  yingxue_5: `A blizzard on the snowy slopes below Cloudpeak: Ying Xue in white wolf-fur, white hair whipping, draws her bow to full and looses the Snowfall Phantom Arrow at a monstrous frost wolf pack leader leaping toward her out of the storm, jaws wide, its pale pack fanning out behind it in the whiteout. The arrow splits in flight into a fan of ghostly arrows made of driven snow and starlight, streaking toward the beast; she is braced low in the lower middle of the frame, one knee in the snow, perfectly calm, the quiver on her back empty but for this last shot. The great wolf fills the upper middle, mid-leap, frost streaming from its fur; the foreground at the bottom holds churned snow, a broken arrow and red droplets. Above, the storm swirls in great grey-white spirals. Whites, storm greys and ghostly blue arrow-light with drops of red; fierce, swift, a hunter at her best. ${STYLE}`,

  yingxue_6: `Years before Cloudpeak, deep in the third star-tomb of Frostveil: a young, gaunt Ying Xue in torn furs, alone, kneels before a towering sealed stone door carved with ancient star-charts and a single cartouche of carved symbols, glowing faintly gold as if it were waiting for someone; render the carving as abstract glyph shapes, not readable text. She is shovelling rubble and broken stone against the foot of the door with a ranger's short spade, burying it, her face set and wary, a shuttered lantern beside her throwing hard light. Behind the door, through a hairline crack, comes the faint glow of a star-iron sword and old treasures. The cavern around her is a vast vault of black stone threaded with veins of fallen starlight, and far up at the top of the frame a crack in the tomb roof shows a single cold star. The heap of rubble fills the foreground at the bottom of the frame, she kneels in the middle, the door towers above her. Deep blacks, starlight silver and the door's faint gold; secretive, lonely, the hunter hiding the bait. ${STYLE}`,

  yingxue_7: `A memory, painted soft at its edges like a dream: on a bright winter morning at a tundra rangers' camp of hide tents, a little girl of six with white hair, Ying Xue as a child, stands knee-deep in a snowdrift triumphantly holding up a pair of small boots she has tracked down, red-cheeked and fierce. Beside her, her older brother Ying Lu, a lanky youth of about fifteen in furs, has fallen backwards into the drift laughing so hard his arms are flung wide, snow flying up around him. A trail of small footprints and the half-dug hiding hole lead up from the foreground at the bottom of the frame to the children; the camp's tents, smoke and sled dogs fill the middle distance, and the top of the frame is a wide, pale blue sky over endless snow. In one corner the memory's edge dissolves into the warm glow of a brazier, where the grown Ying Xue's hand holds a cup of mulled wine. Soft whites, pale blues and the brazier's amber; nostalgic, joyful, the first story where he is laughing. ${STYLE}`,

  yingxue_8: `On a snowy slope after a hunt, the snow spattered red, seen from the viewer's own eyes at very close range: Ying Xue, a lean young adult woman with white hair and amber eyes, has her gloved fist knotted in the viewer's collar (only its fur edge shows at the bottom of the frame) and pulls him down toward her, her face a breath from the viewer's, lips parted, breath misting between you. Her amber eyes hold the viewer with a long, assessing, hungry look, the way she reads tracks, a fleck of snow on her lashes and a thin smear of blood on her cheekbone. Her white wolf-fur cloak has slid down off her shoulders to her elbows, and her hunting leathers are unlaced at the throat to the breastbone, the pale silk beneath clinging with the heat of the chase; a wiped knife glints in her other hand at her side. Behind her the red-stained snow, the fallen wolves as dim shapes and a grey winter sky with drifting flakes fill the frame. Cold whites and iron greys with crimson snow and the warm amber of her eyes; charged, feral, breathless. ${STYLE} ${KISS_LIMITS}`,

  yingxue_9: `Inside a small ranger's hut halfway up the north pass during a howling blizzard, lit only by a dying fire: Ying Xue, a lean young adult woman with long white hair loose down her back, kneels on a single great white wolf pelt spread before the hearth, unlacing her pale winter silks with calm, practised fingers; they have already slipped down off both shoulders to her elbows and fallen open, showing what a ranger wears beneath: a white silk bralette laced up the front with a leather thong like a hunting jerkin, a fringe of tiny bone beads along its hem, matching high-cut white silk briefs laced at the sides, and white knit thigh-high stockings with grey wolf-fur tops. She looks up at the viewer through her lashes, amber eyes glinting in the firelight, with a dry, knowing half-smile that is not practical at all. Snow hisses through the gaps of the plank door behind her and frost flowers cover the tiny window; her boots, furs and knife belt lie in a careful pile in the foreground. Red ember light against blue-white storm cold; the threshold, warm and wild. ${STYLE} ${INTIMATE_LIMITS}`,

  yingxue_10: `The same ranger's hut on the north pass, a second blizzard, on purpose: Ying Xue, a young adult woman with white hair, lies on her side on top of the great white wolf pelt, her long white hair spilling over it, in a short chemise of sheer black silk slit up one side to the waist and cut low at the back, its neckline and hem edged with a thin band of grey wolf fur, black lace-topped stockings, and an anklet of small wolf teeth on a leather thong; her legs are drawn up and crossed, bare to the warmth. With a sly, deadpan look at the viewer she holds up between two fingers a single tiny twig she is about to add to a fire that has been deliberately built very, very small, barely a handful of coals. A neat, untouched woodpile stacked high against the wall behind her gives her away. Frost-feathered window, snow piled at the door and a hanging lantern fill the top of the frame; the little fire glows in the foreground at the bottom. Tiny ember gold against deep blue cold; teasing, playful, intimate. ${STYLE} ${INTIMATE_LIMITS}`,

  yingxue_11: `A stone road hut on Lu's Road in the frozen north at night, a squat black iron brazier glowing in the centre of the room: Ying Xue, a lean young adult woman, sits on the broad rim of a deep wooden tub of steaming snowmelt beside the brazier, her legs in the water and her body half turned from the viewer, wet white hair clinging down her back. She wears a burgundy lace bralette and high-cut burgundy lace briefs under a sheer white silk shift that is soaked through, clinging translucent to her back and hips and slipped off one shoulder. She has turned her head to look over her shoulder at the viewer, amber eyes half-lidded and warm, a cup of mulled wine steaming in one hand. Her white wolf-fur cloak hangs from a peg and her knives lie on a stool within reach in the foreground; through a small window snow falls and, far off across the dark tundra, the next hut's beacon fire burns. Brazier amber and steam against midnight blue; warm, languid, a homecoming in the cold. ${STYLE} ${INTIMATE_LIMITS}`,

  yingxue_12: `Her wedding night in her pavilion at Cloudpeak, the door bolted, a great brazier glowing: Ying Xue, a lean young adult woman with white hair, sits on a heap of white wolf furs, her red wedding robe slipped down to her elbows and open, showing a bridal harness of red silk ribbons criss-crossing her bare back and waist over a red lace bra and high-cut red lace briefs, small tufts of white wolf fur at the knots on her hips, sheer red stockings, and a narrow collar of black-gold runes at her throat. Before her on the floor, laid out in a perfectly neat row, are her knives, each one placed with care; she is setting down the last of them and looks up at the viewer with a fierce, small, utterly sincere smile, amber eyes glinting. Her red veil, cut clean through, lies on the floor beside the row of blades. The knives and the cut veil fill the foreground at the bottom of the frame, she fills the middle, and behind her the bolted door, red lanterns and fur hangings rise into warm shadow. Crimson lace and white fur, black steel and brazier gold; possessive, tender, a bride guarding her den. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Yan Feiyan ───────────────────────────────────────────────────────────────────────────────
  yanfeiyan_4: `Yan Feiyan, Blood Marshal of Cloudpeak, a gaunt, scarred man of forty with a hoarse soldier's bearing, in crimson armour beneath a heavy obsidian commander's cloak, stands at the head of the Iron Legion on the snowy parade ground below the Mountain Gate at dawn. Above him the Iron Legion's great crimson banner snaps in the wind, stitched all over with tiny names in crimson thread. In his gauntleted hand, held casually at his side where only the viewer can see it, is a single steamed bun, and his weathered face wears a wry, gap-toothed half-grin. Behind him the ranks of the legion, eight hundred and more, stand at parade rest in perfect lines receding into the snow-mist of the middle distance, and beyond them the granary below the arena stands with its doors open, full sacks stacked high. His spear stands planted in the snow in the foreground at the bottom of the frame, and the top of the frame is a cold gold sunrise over the peaks. Crimson, obsidian and snow white with the warm gold of dawn; steadfast, weary, unbreakable. ${STYLE}`,

  yanfeiyan_5: `A windswept border pass in the frozen north, the staged duel at its climax: Yan Feiyan in worn crimson armour is falling backwards with enormous, theatrical conviction, arms flung wide and spear flying from his grip, as the young golden-haired hero Qin Haoran lunges past him in a blaze of borrowed golden light, his sword glittering with a luck that sits on him oddly, like a borrowed coat. Yan Feiyan's face, turned slightly toward the viewer, is the only one in on the joke: one eye half-open, checking the angle. Behind them in the middle distance the Iron Legion's eight hundred are scattering in a showy rout, dropping shields, while a few veterans at the edge are visibly trying not to laugh. A cheap decoy crimson banner tumbles through the air at the top of the frame against a pale, gusty sky; the foreground holds trampled snow and the marshal's dropped helmet. Crimson, gold and white; heroic in form, comic in truth, a defeat that costs no one. ${STYLE}`,

  yanfeiyan_6: `Ten years ago, at the shattered gates of a walled grain city in the north: the great iron-bound gates have been broken inward, and through the gap pour the starving remnants of the Northern Iron Legion in rusted crimson, gaunt soldiers kneeling among split rice sacks and grain spilling gold over the flagstones, field cauldrons already steaming. Yan Feiyan, younger, hollow-cheeked, in battered crimson armour, stands in the very centre of the breach ladling rice into an outstretched bowl, ignoring the ramparts above. On the wall above the gate, a herald in court silks unrolls an imperial decree with a red seal (shown as a blank scroll), a pair of plump ministers cowering behind him beneath imperial banners. The broken gate timbers and spilled grain fill the foreground at the bottom of the frame, the legion eats in the middle, and the city wall, decree and a smoky grey sky rise above. Rust crimson, grain gold and stone grey; defiant and humane, the day he became a traitor. ${STYLE}`,

  yanfeiyan_7: `Early morning in the Iron Legion's mess at Cloudpeak, the day after the spear: steam rises from great cauldrons of rice along a long serving table, and Bai Zhan, a tall, hard-faced spearman with his gilded spear leaning against the wall behind him, stands at the cauldron with a ladle, silently filling a bowl to the very brim. Across the table Yan Feiyan, gaunt and scarred in plain crimson, holds out his bowl in both hands, his face rigid with held-back feeling, eyes wet; neither man looks at the other. Behind them the legion's veterans eat at long benches in the middle ground, many pretending not to watch, some with spoons frozen halfway. The overfull bowl is the centre of the frame; the steaming cauldron fills the lower foreground, and morning light slants through high windows onto rafters hung with the crimson banner of names at the top. Warm rice-steam whites, soft morning gold and crimson; quiet, aching, a forgiveness without a word. ${STYLE}`,
};
