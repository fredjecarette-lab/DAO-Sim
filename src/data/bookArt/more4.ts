// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign's default name, for Gemini only (the plates themselves never name him). */
const MO = "Mo Xuanye";
/** The closing line of every prompt. */
const STYLE =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait, with no text or lettering anywhere in the image.";

export const MORE_4: Record<string, BookPlateSpec[]> = {
  // ===================================================================================== LIU QING
  liuqing: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Holding the Room",
      caption:
        "Before the fire the Jade Pavilion's great hall had forty tables, and on a good night she could tell you what had been whispered at every one of them without once leaving the balcony.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "The Lantern Network",
      caption:
        "A plum lantern in a teahouse window meant an envoy had paid, a white one that he had talked, and from her balcony she could read the whole road to Cinnabar Pill Valley like a letter.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Back Into the Fire",
      caption:
        "She knew the way through the burning wing with her eyes shut, because for eighteen years she had walked it in the dark, and the little pipa was still on the shelf where she had always kept it.",
    },
    {
      n: 7,
      part: 4,
      after: "bond:5",
      kind: "story",
      title: "The Wall Between",
      caption:
        "While the pipa played she laid her palm flat on the wall, and said afterwards that the stone had been humming, as though somebody on the other side were leaning against it too.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "One for One",
      caption:
        "She held a folded note against your lips and would not kiss you until you guessed what was written in it, and you never did learn whether it was intelligence or the other kind.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Under the Dark Lantern",
      caption:
        "She hung the dark lantern with her own hands and then stood beneath it a moment longer than she needed to, so that you would see her choose.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Notes From Your Sleeve",
      caption:
        "She read aloud every note she had slipped into your sleeve at the banquet, one by one, and it turned out that not a single one of them had been intelligence.",
    },
    {
      n: 11,
      part: 4,
      after: "night:3",
      kind: "intimate",
      title: "The Hour After",
      caption:
        "The hour after the last guest left had always been the only one she owned, and that night she poured two cups in it and held the second out to you.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Her Own Hand, First",
      caption:
        "All her life someone else had led her by the hand, so on your wedding night she held out her own first, palm up, and waited for you to take it.",
    },
  ],

  // ===================================================================================== BAI ZHAN
  baizhan: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Road at Dawn",
      caption:
        "He liked the road best at dawn, before the wagons woke, when it ran empty all the way to the next pass and owed nobody anything.",
    },
    {
      n: 5,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Arrows That Curved",
      caption:
        "The arrows at Tiger-Throat Pass bent in the air to find him, and he stood in front of the lead wagon and knocked them down one after another as if he had been expecting them all his life.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "lore",
      title: "The Fork in the Road",
      caption:
        "The last time he saw his brother was at a fork in the frontier road, the Legion marching north and the cavalry riding west, and Ke shouted something over the wind that he never caught.",
    },
    {
      n: 7,
      part: 5,
      after: "bond:5",
      kind: "story",
      title: "Counting Everyone Home",
      caption:
        "After every campaign he stood at the Gate until the last straggler was in, and if you asked him the count he told you, and then he told you the names.",
    },
  ],

  // ===================================================================================== FENG ZHI
  fengzhi: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Above Ninety-Nine Stairs",
      caption:
        "From the top of the spire the harbour lay below her like a board in the middle game, and she could tell you which ships were black stones and which were white.",
    },
    {
      n: 6,
      part: 0,
      after: "court:1",
      kind: "lore",
      title: "The Code of One Winter",
      caption:
        "She wrote the whole code of the harbour courts in the winter her mother died, every night until the candles ran out, and the city has judged its quarrels by noon ever since.",
    },
    {
      n: 7,
      part: 0,
      after: "court:2",
      kind: "action",
      title: "Knives at the Festival",
      caption:
        "She had hired the knives herself, and while they flew she went on pouring the tea without spilling a drop, because she had long ago decided that she would not be rescued, and did not intend to look as if she needed it.",
    },
    {
      n: 8,
      part: 2,
      after: "tale:3",
      kind: "story",
      title: "Forty Black Threads",
      caption:
        "She stepped down from her carriage alone to meet forty guards whose threads ran up into the sky like puppet strings, and the first thing she said to them was that they were late.",
    },
    {
      n: 9,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Amendments After Dinner",
      caption:
        "She straightened her collar, then yours, and informed you that the amendments would be debated after dinner, clause by clause.",
    },
    {
      n: 10,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "The Last Lamp",
      caption:
        "She dismissed her attendants, then her guards, then the lamps, and only when the last flame went out did you see that her hands were not quite steady.",
    },
    {
      n: 11,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "One Error in the Record",
      caption:
        "She found one error in the record of that night, and corrected it before breakfast, thoroughly, with a red brush and a great deal of attention to detail.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Only “I” in the Water",
      caption:
        "In the bath at the top of the spire she let the royal ‘We’ slip away altogether, and spoke of herself as ‘I’ for a whole hour, and never once corrected it.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Seal at Her Throat",
      caption:
        "She wore her half of the jade seal on a cord at her throat, where a husband's token ought to hang, and that night, of all her regalia, it was the only piece she kept on.",
    },
  ],

  // ===================================================================================== YAO LING
  yaoling: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Three Hundred Springs",
      caption:
        "When she stood on the terrace at sunrise every seedling on it leaned her way, and she said it was only good manners, since they were all so much younger than her.",
    },
    {
      n: 5,
      part: 0,
      after: "bond:1",
      kind: "lore",
      title: "The Year the Bamboo Flowered",
      caption:
        "The bamboo of the Sanctuary flowers all at once and then dies back to the root, and of all her three hundred springs she called that one the loveliest and the saddest.",
    },
    {
      n: 6,
      part: 1,
      after: "tale:2",
      kind: "action",
      title: "The Cauldron Reaches",
      caption:
        "Across the contest ground the heaven-sent cauldron strained toward her until her hair streamed sideways, and she went on feeding her little clay furnace with her tongue between her teeth.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:3",
      kind: "story",
      title: "Held by the Stem",
      caption:
        "All night something pulled at her root from across the valley, and all night a hand held her so tightly that it could not take her, and in the morning that hand was scratched all over.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "A New Leaf",
      caption:
        "Every time you kissed her a new leaf came out in her hair, and she kept count, and was very cross with you the morning she lost it.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Petals in the Moss",
      caption:
        "Afterwards she lay in the moss and counted the petals as they came down, and gave up at three hundred, which she said was a good number for it.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "The Forbidden Diagrams",
      caption:
        "She brought Shen Lian's forbidden diagrams to bed, annotated in her own round hand, and wanted to know which chapter you would like to try next.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "The Pool Below the Wood",
      caption:
        "She bathed in the pool below the far slope the way she watered her herbs, generously, and asked you not to tread on the dew grass while you watched.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Vine Flowers",
      caption:
        "The vine round your two wrists flowered that night for the first time, small and red, and she said it had never done that for anyone, which was true, since it had never been tied to anyone.",
    },
  ],

  // ===================================================================================== XIU YIN
  xiuyin: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "All Lines But One",
      caption:
        "She heard arrays the way other people hear songs, and when she played in the mist the hidden lines of the bamboo grove lit up around her, every one of them but yours.",
    },
    {
      n: 5,
      part: 0,
      after: "tale:1",
      kind: "lore",
      title: "The Seal Unsung",
      caption:
        "She had locked the Mist Pavilion with a melody three years long, and she unpicked it note by note in reverse, the seal coming apart in the air like thread off a spool.",
    },
    {
      n: 6,
      part: 1,
      after: "tale:2",
      kind: "story",
      title: "The Gap in the Dome",
      caption:
        "His great array would hold against anything in the Nine Provinces, and on clear nights she climbed the ridge opposite and put her fingertip on the one place in the sky where it would not.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Lightning in Sentences",
      caption:
        "The lightning came down in strokes like a brush writing, and she played until her fingertips bled and the last bolt fell apart into nonsense over the Spirit Vein.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "The Rest Before",
      caption:
        "She had explained that the most important note is the silence before the resolution, and then she held that silence so long that the rain came through your sleeves.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Eleven Drafts",
      caption:
        "There were eleven crumpled drafts of the invitation on the floor around her desk, and she had not had time to burn a single one of them before you knocked.",
    },
    {
      n: 10,
      part: 5,
      after: "night:2",
      kind: "intimate",
      title: "How Sound Travels",
      caption:
        "She spent a whole night in the east room measuring how sound travels through its walls, and concluded, scarlet to the ears, that it travelled very well.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "One Note Every Dawn",
      caption:
        "She had asked for one note every dawn, and she was always awake to play the answer, in whatever she had slept in, which was never very much.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "No Ending",
      caption:
        "She had vowed to hold your line the way her teacher held an array, with no wasted strokes and no ending, and somewhere past midnight she stopped stammering altogether.",
    },
  ],
};

export const MORE_PROMPTS_4: PlatePrompts = {
  // ===================================================================================== LIU QING
  liuqing_4: `Liu Qing at the height of her reign in the Jade Pavilion of the Jade Metropolis, before it burned: she reclines along the carved rail of the high gallery in layered plum gauze, gold flower pins and a teal tassel in her hair, a long slim pipe in one hand and a half-open fan in the other, looking straight out at the viewer with a lazy smile and very awake eyes. Below her the great hall falls away in tiers of lantern-lit tables where elders drink and lean together to whisper, and fine glowing silk threads run from every table up to her fingertips like the strings of a web, as if each whisper reaches her. Red and gold silk lanterns hang in clusters through the top of the tall frame, the gallery rail and her trailing sleeve fill the foreground, and the hall's bustle fills the depths. The eye goes from her eyes down her arm into the web of threads and the whispering tables. Palette of plum, rose, lantern gold and deep lacquer red; mood sumptuous, knowing and in command. ${STYLE}`,
  liuqing_5: `Night on the balcony of the Silk-Lantern Wing at Cloudpeak: Liu Qing stands at the balustrade in plum silk with a light cloak over her shoulders, one hand lifted with a lacquered spyglass, reading the land. Below and beyond her, filling the whole lower two thirds of the tall frame like a map come alive, the road from Jade Metropolis Harbour to Cinnabar Pill Valley winds through valleys and towns in the dark, and in teahouse windows, on river barges and at inn gates small silk lanterns glow in a code of colours, plum, white, gold, green, one by one, a constellation of informants laid across the land. A slip of paper with a cipher of plain dots, no characters, flutters in her other hand. Her profile is lit by the lantern beside her, and the eye travels from her spyglass out along the chain of coloured lights to the distant valley. Palette of indigo night, plum and lantern gold with points of coloured light; mood clever, quiet and powerful, a spymistress at work. ${STYLE}`,
  liuqing_6: `Inside the burning wing of the Jade Pavilion at night: Liu Qing runs through a corridor of fire in a plum gown with her sleeve pressed over her mouth, her hair coming loose, reaching out with her other hand toward a small cheap child's pipa with three strings that sits on a high shelf at the end of the corridor, untouched by the flames. Burning silk lanterns fall around her like comets, a lacquered beam has come down across the corridor behind her, and her painted screens curl and blacken on either side. Seen from low and slightly ahead of her, she fills the middle of the tall frame, the fire and smoke roil through the top, and scattered embers and a fallen hairpin litter the floorboards at the bottom. The eye runs from her outstretched hand to the little pipa. Palette of fierce orange and crimson fire against black smoke, with the plum of her gown and the pale wood of the pipa; mood desperate, fearless and fierce. ${STYLE}`,
  liuqing_7: `The day of Liu Qing's elevation at Cloudpeak, a cutaway view through a garden wall: on the right of the tall frame, in a sunlit courtyard hung with ceremonial ribbons, Liu Qing in plain grey silk without paint or perfume has turned away from the crowd to lay her palm flat against an old white-plastered wall, eyes closed, listening, a seal-ribbon in her other hand. On the left, through the wall, in a quiet shaded garden alcove with bamboo and a stone bench, Ming Yue sits alone in star-silk, playing her pipa with her forehead resting against the other side of the same stone, eyes shut, unseen by everyone. The wall runs down the middle of the frame like a seam, palm and forehead almost touching through it, with wisteria spilling over its top and a pale spring sky above. The eye goes from Liu Qing's hand straight across the stone to Ming Yue's bowed head. Palette of soft grey, wisteria lilac, star-silk violet and warm sunlight; mood tender, aching and full of hope. ${STYLE}`,
  liuqing_8: `Liu Qing in her lantern-lit room in the Silk-Lantern Wing, the evening of the first kiss, seen from where the viewer sits: she has settled close, leaning in over the viewer, one knee on the cushion, her plum gauze sash already half untied and the gauze slipping off one bare shoulder, and she holds a small folded note between two fingers, pressed lightly to the viewer's lips as if to seal them. Her face is very near, lips parted and painted, eyes heavy-lidded and laughing, a strand of hair fallen across her cheek; her gold flower pins catch the light. Behind her, red and gold silk lanterns glow through a carved lattice screen, a low table with two wine cups and a spilled jug sits to one side, and the warm dark of the room closes around her. She fills most of the tall frame, the folded note and her fingers in the foreground, her eyes at the centre where the eye goes first. Palette of plum, rose, lantern gold and deep red shadow; mood charged, teasing and breathless. ${STYLE} ${KISS_LIMITS}`,
  liuqing_9: `The doorway of Liu Qing's rooms in the Silk-Lantern Wing at night, the first night: a dark unlit lantern has just been hung on its hook beside the door, and Liu Qing stands beneath it, half turned away, looking back over her bare shoulder at the viewer. Her outer layers of plum gauze already lie pooled at her feet; the last, a sheer plum under-robe, has slid off both shoulders to her elbows and hangs open, held only by the knot at her waist, on which her fingers rest, not yet pulling it. Beneath it she wears a bodysuit of rose silk and black lace, laced up the sides with plum ribbon, its back open to the waist, and across that bare back and her hips lies a cobweb-fine net of gold silk threads strung with tiny garnet beads, like the web she once spun over a whole hall; sheer black stockings with plum ribbon garters show where the robe parts. Her hair is half down, a gold pin in one hand, and her face holds no performance at all, only a clear, deliberate choice. Warm light spills from the room behind her and shines through the sheer silk, while the corridor around her lies in cool blue shadow with a row of lanterns receding into the distance. The dark lantern hangs at the top of the tall frame, her eyes sit at its centre, and the fallen silk pools at the bottom. Palette of plum, honey lamplight and night blue; mood deliberate, intimate and quietly triumphant. ${STYLE} ${INTIMATE_LIMITS}`,
  liuqing_10: `Late at night on the wide bed in Liu Qing's rooms after a sect banquet: she lies on her front across tumbled red silk sheets in a babydoll of sheer peach chiffon split open down the front from a black velvet bow at the bust, its cups black lace embroidered with small plum flowers, over high-cut black lace briefs, with sheer dark stockings tied at the thigh with little red bows and a black velvet ribbon choker hung with a tiny folded-paper charm, ankles crossed in the air behind her, propped on her elbows and reading aloud from a small folded note while a scatter of other notes lies opened all around her on the sheets, their writing only soft illegible smudges of ink. She glances up at the viewer over the note with a wicked, delighted smile, her hair loose over one shoulder and her gold pins abandoned on the pillow beside her long pipe. A red-gold robe lies discarded across the foot of the bed, warm round lanterns glow at either side, and a carved lattice window shows a sliver of moon at the top of the tall frame. The eye goes from her eyes to the note in her hand and the litter of notes around her. Palette of peach chiffon, black lace, crimson silk, lantern gold and cream paper; mood playful, wicked and warm. ${STYLE} ${INTIMATE_LIMITS}`,
  liuqing_11: `The hour after the last guest has gone, on the balcony of the Silk-Lantern Wing: Liu Qing sits sideways on the wide balustrade in a halter night-gown of sheer plum silk, tied in a knot at her nape and backless to the base of her spine, slit to the hip on the side turned to the viewer so one bare leg hangs over the balustrade; a long rose-gold chain falls from the halter knot down the bare line of her back and ends in a teal silk tassel, her loose hair is swept forward over one shoulder to show it, and her plum robe lies dropped on the balustrade behind her. She looks back over her shoulder at the viewer with a soft, unguarded smile. In one hand she holds a wine cup; with the other she holds out a second cup toward the viewer, and at the very edge of the frame a man's dark sleeve is just reaching to take it, out of focus. Below her the lanterns of the wing are being put out one by one, Cloudpeak's dark peaks and a wide spray of stars fill the top of the tall frame, and a little jug and her discarded slippers sit on the balustrade beside her. The eye goes from her smile to the offered cup. Palette of plum, midnight blue, starlight and a last few points of lantern gold; mood tender, unhurried and private. ${STYLE} ${INTIMATE_LIMITS}`,
  liuqing_12: `Liu Qing's wedding night in the bridal chamber of the Inner Pavilion, deep in the night: she sits on the edge of the red canopy bed facing the viewer, her red wedding gauze open and slid from both shoulders to her elbows, and beneath it a bridal teddy of red lace worked with plum blossoms, a panel of sheer red tulle down its centre from the deep neckline to the navel, cut high on the hips, with sheer red stockings held by gold garters hung with tiny tassels and a gold chain at one ankle; her bridal headdress set aside on the bedding and her hairpins laid out beside it in a neat row, her hair falling loose. She holds out one hand toward the viewer, palm up, open and steady, and her eyes are bright with something close to tears and nothing like a performance. The bed curtains are drawn back and tied with red cord, red candles burn low on a stand, and beyond them the bridal door stands with an empty hook where no lantern hangs. Her open palm sits in the lower middle of the tall frame and her face just above, where the eye goes first. Palette of wedding crimson, candle gold and warm skin against deep shadow; mood tender, vulnerable and free. ${STYLE} ${INTIMATE_LIMITS}`,

  // ===================================================================================== BAI ZHAN
  baizhan_4: `Bai Zhan alone at dawn on the crest of a high mountain pass on the caravan road through the seven passes, his gilded spear across his shoulders with both wrists hooked over it, his heavy cavalry cloak stirring in the wind, his weathered face turned toward the sunrise with something close to peace. Behind and below him, filling the lower part of the tall frame, Cloudpeak's caravan sleeps in a ring of wagons in the valley, campfires smoking and horses hobbled, and ahead of him the empty road winds away over ridge after ridge to the next pass, glowing in the first gold light. A worn road-sign post with a plain carved emblem, no characters, leans at the roadside by his feet. Mist fills the valleys and a vast pale sky the top of the frame, and the eye goes from his face along the empty road to the horizon. Palette of dawn gold, dust brown, iron blue and the warm glint of the spearhead; mood quiet, steadfast and free. ${STYLE}`,
  baizhan_5: `The ambush at Tiger-Throat Pass: Bai Zhan stands planted before the lead wagon of Cloudpeak's convoy in a narrow rocky gorge, his gilded spear with its dark cold-iron haft whirling as he knocks down a storm of arrows that bend impossibly in mid-air, each trailing a thin glimmer of golden luck as it curves toward him. Above, on the cliff tops, bandits loose more, and a rockfall tumbles down the gorge wall toward the wagons as if it knows where to land; broken arrows litter the ground around his boots and a horse rears behind him. His face is calm and set, his limp leg braced, his cloak torn. The cliffs and falling rocks fill the top of the tall frame, he fills the middle, and splintered shafts and dust the bottom. The eye goes from the curving arrows to the spinning spearhead. Palette of dust ochre, shadowed rock grey, flashes of gold and iron blue; mood fierce, relentless and unbreakable. ${STYLE}`,
  baizhan_6: `A memory from years ago on the northern frontier: a fork in a frozen road under a blizzard sky. On the left fork the Northern Iron Legion marches north in a long dark column under black banners into the snow; on the right fork a troop of frontier cavalry rides west. At the fork itself a younger Bai Zhan sits his horse in cavalry armour with his gilded spear, twisting round in the saddle to look back, and in the marching column a younger man, his brother Bai Ke, slighter, with a ration pack on his back, has stepped half out of the line to shout something back to him with a hand cupped to his mouth, his words lost in the wind. Snow blows across the whole tall frame; the grey mountains and the black banners rise into the top, the trampled snow and the split road fill the bottom, and the eye goes from Bai Ke's cupped hand to Bai Zhan's straining face. Palette of snow white, iron grey and black with one dull red of a cavalry pennant; mood stark, wistful and quietly tragic. ${STYLE}`,
  baizhan_7: `Dusk at Cloudpeak's Grand Mountain Gate after a campaign: Bai Zhan stands alone at the top of the gate steps with a lantern in one hand and his spear grounded in the other, watching the last of the returning disciples straggle up the mountain road, his lips moving as he counts. Below him a long, tired line of disciples climbs toward the gate, some limping, some carried on stretchers, one waving up at him, and the final straggler has just appeared at the bend of the road far below. The great gate with its lit lanterns and Cloudpeak's banners fills the top of the tall frame against a violet and rose sky, the long winding road fills the bottom, and the eye travels up the line of climbing figures to his face. Palette of dusk violet, lantern gold and iron blue; mood steadfast, weary and deeply caring. ${STYLE}`,

  // ===================================================================================== FENG ZHI
  fengzhi_5: `Princess Feng Zhi on the open observatory balcony at the very top of the Emerald Spire at dusk, in full layered imperial silk of purple and gold with a jade-green under-robe, her black hair pinned high with a golden phoenix pin, one hand resting on a weiqi bowl on the balustrade and the other holding a single black stone up between two fingers as she looks down at the viewer with a cool, assessing half-smile. Below her, filling the lower half of the tall frame, the whole harbour of the Jade Merchant Metropolis spreads out in lantern light, and its ships and their lamps are arranged on the dark water almost like stones on a weiqi board, dark hulls and pale sails. Bronze star maps and a great observatory lens frame her from behind, and the first stars appear above the spire. The eye goes from the stone between her fingers to her eyes and then down to the harbour board. Palette of imperial purple, gold and jade green against deep dusk blue and harbour lights; mood regal, cerebral and utterly in command. ${STYLE}`,
  fengzhi_6: `A memory from eight years ago in the Jade Merchant Metropolis, the winter Feng Zhi's mother died: a younger Feng Zhi sits alone at a long desk in a bare, cold chamber of the spire late at night, in white mourning silk over plain robes, her hair pinned simply, writing by the light of a single candle stub with dozens of burned-out candles crowded around it. Stacks of finished pages tower on the desk and floor, their writing only soft smudges of ink, and a harbour map is pinned across the wall behind her. Through the tall window snow falls over the dark harbour, and a single ship's bell hangs from the rafters above her, dull bronze, waiting for noon. Her face is dry-eyed and fierce in the candlelight at the middle of the tall frame, the snowy window fills the top and the drifts of paper the bottom. The eye goes from her brush to her set face. Palette of mourning white, ink black, candle gold and snow blue; mood grief turned into iron resolve. ${STYLE}`,
  fengzhi_7: `The Lantern Festival in the Jade Metropolis, the moment the assassins strike: Princess Feng Zhi sits perfectly upright at a low tea table on a lantern-hung pavilion terrace above the canal, in imperial purple and gold, calmly pouring a stream of tea from a jade pot into a cup without spilling a drop, her eyes lifted to the viewer, not to the danger. Around her black-clad assassins burst out of the festival crowd and through the hanging lanterns, thrown knives flashing through the air toward the table, and the nearest knives are being swept aside by a blur of dark sleeve at the very edge of the frame. A paper lantern sliced in half tumbles past her, its flame trailing, and far below on the canal bridge a ragged young man is still scrambling over the rail, too late. Festival lanterns and fireworks fill the top of the tall frame, she and the tea table the middle, the canal and crowd the bottom; the eye goes from the unbroken stream of tea to her calm eyes. Palette of festival red and gold, imperial purple and the steel glint of knives against night blue; mood electric, cool and audacious. ${STYLE}`,
  fengzhi_8: `On the imperial road outside the Jade Metropolis at dawn: Princess Feng Zhi has stepped down alone from her closed carriage onto the dusty road in travelling silk of purple and gold, the imperial edict held rolled in one hand, chin raised, facing forty mounted palace guards in gilded armour drawn up across the road. From each guard a thin black thread rises straight up into the sky, forty black threads like puppet strings converging on a pale, faintly luminous page hanging in the clouds high above, its marks too faint to read. Her own figure has no thread at all. The guards fill the middle distance in rows, the threads and the sky-page fill the top of the tall frame, and her small, straight back and the open carriage door fill the foreground. The eye climbs from her raised chin up the black threads to the page in the sky. Palette of dust gold, imperial purple and black threads against a cold dawn sky; mood defiant, eerie and magnificent. ${STYLE}`,
  fengzhi_9: `Princess Feng Zhi in her study in the Emerald Spire just after the first kiss, seen from the viewer seated in her own chair below her: she stands close over the viewer, flushed but perfectly composed, straightening her high collar with one hand, though it still stands open at the throat over her collarbone and the side slit of her court gown has fallen open over one leg, her lips faintly smudged, her golden hairpin knocked loose and hanging by a few strands. With the other hand she smooths the dark collar of the viewer's robe, just visible at the very bottom edge of the frame, as if tidying up after a negotiation. Behind her, the crumpled decree with its seal lies on the desk, her jade seal beside it, and tall round windows show the harbour lights at night. Her face fills the upper middle of the tall frame with a cool, satisfied half-smile and dark eyes that promise more. Palette of imperial purple, jade green and gold against night blue; mood charged, regal and quietly hungry. ${STYLE} ${KISS_LIMITS}`,
  fengzhi_10: `The observatory at the top of the Emerald Spire after midnight, the first night: every lamp has been put out and only starlight falls through the great observatory lens. Princess Feng Zhi stands with her back to the viewer before the lens, her imperial purple and gold outer robes slipped down her arms to her elbows and hanging open, and beneath them a halter corset of jade-green silk whose back is cut away in a great open circle like the observatory lens itself, rimmed in gold, a fine gold chain hung with tiny star-like gems draped across the bare skin inside it in the pattern of a constellation, with high-cut jade briefs edged in gold and sheer black stockings with gold seams. Her black hair falls loose from its pin, and she reaches behind her neck to undo the halter's gold phoenix clasp herself, looking back over her shoulder at the viewer with a gaze that is composed and, for once, not quite certain. A thin trail of smoke rises from the last lamp she has just pinched out on a stand beside her. Star maps, brass armillary rings and cushions embroidered with constellations surround her in the dark, the great lens and a field of stars fill the top of the tall frame, and her trailing robes spill onto the floor at the bottom. The eye goes from her eyes over her shoulder to her fingers at the clasp. Palette of starlight silver, deep indigo, imperial purple and gold; mood hushed, regal and trembling on the edge. ${STYLE} ${INTIMATE_LIMITS}`,
  fengzhi_11: `Morning in the observatory of the Emerald Spire: Princess Feng Zhi lies on her front across a heap of star-map cushions in a teddy of sapphire wet-look satin with a high mandarin collar of gold, a keyhole cut-out at the breastbone, its back bare to the waist and laced across with gold cord, cut high on the hips, with sheer sapphire thigh-high stockings whose tops are embroidered with peacock eyes, propped on her elbows, a red-tipped brush in one hand poised over a sheet of paper on which she is striking out a single line in red, the page's writing only soft illegible smudges. She looks up at the viewer over the page with a cool, very pleased half-smile, one stockinged foot raised behind her, her black hair loose over her shoulders, her imperial robes flung across a chaise. Gold drapes, candles burned down and a weiqi board with an unfinished game sit around her, and the tall windows behind fill the top of the frame with pale morning light over the harbour. The eye goes from the red brush to her eyes. Palette of sapphire, gold, ink red and soft morning light; mood wry, playful and self-satisfied. ${STYLE} ${INTIMATE_LIMITS}`,
  fengzhi_12: `A private bath at the very top of the Emerald Spire at night: Princess Feng Zhi sits on the submerged jade step of a sunken pool of pale green jade, leaning back against the rim with the steaming water only at her waist, her long black hair loose and floating out on the surface behind her like spilled ink, one bare arm resting along the rim beside a cup of tea. She wears a chemise of pale jade silk soaked through and clinging, thin straps on her wet shoulders, peacock feathers embroidered in teal and gold over her breasts and down one hip, the rest gone sheer as water, and a gold peacock-feather pin in her hair. Her face is unguarded and soft for once, turned toward the viewer with a small, sincere smile, her cheeks flushed with the heat. A sheer imperial-purple robe lies across the jade rim, her jade seal sits beside the teacup, and petals float on the water. Behind her a vast round window opens on the harbour lights and the moon, which fill the top of the tall frame, while steam veils the pool's edges. The eye goes from her floating hair to her face. Palette of jade green, steam white, imperial purple and moonlight; mood intimate, relaxed and tender. ${STYLE} ${INTIMATE_LIMITS}`,
  fengzhi_13: `The night of Princess Feng Zhi's wedding, at the top of the Emerald Spire: she lies on star-map cushions in the observatory, her imperial gold robe untied and spread open beneath her like wings of gold, her black hair down across the cushions, the weiqi board pushed aside with its stones scattered. She wears a bridal set of red and gold: a bustier of gold brocade on which a phoenix spreads its wings across her breasts, high-cut red silk briefs under a girdle of gold chain, a sheer red silk skirt split to both hips and fallen open from her legs, and red stockings with gold phoenix garter clasps. On a fine cord around her neck her half of the split heaven-jade seal rests just below her throat, glowing softly from within with pale green light. She props herself on one elbow and looks up at the viewer with eyes that have already played every move, one finger beckoning. Festival lanterns still drift past the tall windows behind her against the night sky in the top of the frame, and the scattered black and white stones lie across the cushions at the bottom. The eye goes from the glowing seal at her throat to her eyes. Palette of imperial gold, glowing jade green, starlight and lantern red; mood sovereign, seductive and triumphant. ${STYLE} ${INTIMATE_LIMITS}`,

  // ===================================================================================== YAO LING
  yaoling_4: `Yao Ling at sunrise on the Mystic Herb Terrace at Cloudpeak, barefoot in the dew in emerald gauze, arms spread wide and face tipped up to the light, eyes closed, her long dark green hair full of leaves, white flowers and tiny ferns. All around her, row upon row of spirit herbs and seedlings lean toward her as though she were the sun, and those nearest her fingers are uncurling as you watch. Behind her, in the morning mist over the valley, faint ghostly echoes of the land across three hundred years drift like paintings in the haze: a swamp of reeds, a forest of flowering bamboo, the young sect's first roofs. The terrace steps and her bare feet in the wet grass fill the foreground, she stands at the centre of the tall frame, and the misty valley and a pale gold sky fill the top. The eye goes from her face out along the leaning seedlings into the drifting centuries. Palette of fresh green, dew silver, dawn gold and mist white; mood joyful, ancient and alive. ${STYLE}`,
  yaoling_5: `A memory from long ago in the Emerald Bamboo Sanctuary: the year the bamboo flowered. Every stalk across the whole valley has burst into pale gold-white blossom at once, a sea of flower hanging over the cliffs and waterfalls, and petals drift down like snow. Yao Ling, looking just as she does now, wanders barefoot through the blossoming grove in simple leaf-green gauze with flowers in her hair, holding her hand up to catch the falling petals, her face full of wonder and sorrow at once. Here and there the oldest stalks have already begun to pale and wither beneath their blossom, and on a ledge beside her a cluster of wild lingzhi glows softly. The flowering bamboo rises through the top of the tall frame against a hazy sky, she walks through the middle, and the carpet of fallen petals fills the bottom. The eye goes from her raised hand up into the falling petals. Palette of pale gold, cream, bamboo green and soft grey; mood rare, beautiful and elegiac. ${STYLE}`,
  yaoling_6: `The alchemy contest at Cinnabar Pill Valley, the moment the cauldron reaches: on a wide stone contest ground ringed with crowded stands, Mu Qingyang's great heaven-sent bronze cauldron strains on its stand, its mouth glowing a hungry gold, and ghostly golden tendrils of light stream out of it across the ground toward Yao Ling. She stands at her own small clay furnace in the foreground, feeding it with herbs from her basket, tongue between her teeth in concentration, refusing to look round, while the pull makes her long green hair and the leaves in it stream sideways toward the cauldron and her emerald gauze ripple. A nine-leafed green glow is just beginning inside her little furnace. The cauldron and the tense crowd fill the top of the tall frame, the tendrils cross the middle, and her furnace, basket and bare feet fill the bottom. The eye follows the tendrils from the cauldron's mouth to her calm, stubborn face. Palette of hungry gold and bronze against fresh green, with cinnabar red stands; mood tense, defiant and charged. ${STYLE}`,
  yaoling_7: `Night on the Mystic Herb Terrace during Heaven's first great Correction: Yao Ling lies half collapsed among her plants, pale, the leaves in her hair browning at the tips, her body faintly translucent and glowing green, and from her heart a pale glowing root-thread is being dragged out across the dark valley toward the distant Sanctuary cliffs, taut as a bowstring. A man's hand enters from the edge of the frame and grips her slender wrist like a stem, knuckles scratched and bleeding, holding her fast against the pull. Her eyes are half open, fixed on that hand, and her own fingers have closed around it. Above, the tribulation clouds glow in the sky across the top of the tall frame; the terrace plants bend toward her in the wind of the pull; the glowing thread runs the length of the frame from her heart into the dark distance. The eye goes from the clasped hands to her face and along the thread. Palette of sick gold and storm violet against pale green glow and night; mood desperate, tender and fierce. ${STYLE}`,
  yaoling_8: `Before dawn on the Mystic Herb Terrace, just after the first kiss: Yao Ling stands knee-deep in dewy herbs, soaked to the knees, her damp emerald gauze clinging to her and slipping off one shoulder, close enough to the viewer to fill most of the tall frame. Her lips are pink and parted, her green eyes enormous, two fingertips raised to her own mouth in astonishment, and in her dark green hair a fresh bright leaf is visibly unfurling and a white flower bursting open. Dew beads on her lashes and her bare shoulders, and her cheeks are flushed. Behind her the terrace and the sleeping sect lie in blue pre-dawn mist, with the first faint gold over the eastern peaks at the top of the frame. The eye goes from her fingertips at her lips up to the new leaf in her hair. Palette of dew silver, blue mist, fresh green and rosy pink; mood breathless, curious and delighted. ${STYLE} ${KISS_LIMITS}`,
  yaoling_9: `Late at night in Yao Ling's grove, beneath the heartwood sapling, after the first night: she lies on her back in the deep moss among the roots, luminous, in a nightdress of pale green gauze like a petal held to the light: its bodice is made of overlapping embroidered leaves cut in a deep V and held up by thin straps of living vine, and its sheer skirt is slit high on both sides and fanned out over the moss; faint green vines curl softly up her arms and wind round one raised thigh like a garter, budding with tiny white flowers. Her long dark green hair spreads across the moss around her, and fallen pale petals lie scattered over her and the gauze. She gazes up at the viewer with wonder and a sleepy, astonished smile, one hand lifted to catch a falling petal. Above her, filling the top of the tall frame, the branches of the grove are crowded with night-blooming flowers that have all opened at once, glowing faintly, and petals drift down through the starlight toward her. The ring of young lingzhi glows softly around the edges of the frame. The eye goes from her face up through the falling petals to the blossoms. Palette of moonlit silver, glowing pale petals, moss green and soft skin tones; mood tender, wondering and blissful. ${STYLE} ${INTIMATE_LIMITS}`,
  yaoling_10: `Yao Ling's bedroom off the Herb Terrace at night, crowded with potted plants and glowing fireflies: she kneels on green cushions on the bed in something cheeky of her own making: a bralette and high-waisted briefs of white lace embroidered with tiny green herb sprigs and lotus buds, a garter belt of woven green ribbons hung with little lingzhi charms holding up white lace stockings, and a sheer mint-green bed jacket open and slipped off one shoulder, lotus flowers in her dark green hair. She holds up an old scroll toward the viewer, its back turned to us so only its worn binding and her own little annotation slips sticking out of it can be seen, and points at it with an eager, wicked, enquiring grin, one eyebrow raised. Other scrolls and a pot of ink lie scattered across the bedding, a candle burns on the bedside, and moonlight comes through the lattice window at the top of the tall frame. The eye goes from her grin to the scroll held out to the viewer. Palette of soft green, cream, candle gold and moonlight blue; mood playful, cheeky and sweet. ${STYLE} ${INTIMATE_LIMITS}`,
  yaoling_11: `A moonlit pool below the young spirit wood on Cloudpeak's far slope at night: Yao Ling sits on a mossy rock at the pool's edge with her legs in the clear dark water and her back to the viewer, in a slip of white silk soaked and clinging, open behind from her shoulders to the base of her spine and laced across the opening with a lily-pad green ribbon; her long wet dark green hair, threaded with small water lilies, is swept over one shoulder to show her back, and she looks back over her shoulder at the viewer with a playful, inviting smile, scooping water over one shoulder with her hand. Fireflies hover over the water and the dew grass at the bank, where her emerald gauze hangs on a branch. Behind her the wild young wood rises in mist and moonlight into the top of the tall frame, and the bright surface of the pool and its ripples fill the bottom. The eye goes from her eyes over her shoulder down the laced ribbon along her spine. Palette of moon silver, deep water blue, firefly gold and fresh green; mood playful, sensual and enchanted. ${STYLE} ${INTIMATE_LIMITS}`,
  yaoling_12: `Yao Ling's wedding night in the bridal chamber at Cloudpeak: she kneels on red bridal silk on the bed, her emerald-and-red wedding gauze open and slipping from both shoulders to her elbows, and beneath it a bridal bodysuit of red lace worked with tiny green leaves, its sweetheart neckline edged with real small red blossoms, cut high on the hips, with sheer red stockings tied at the thigh with green vine ribbons; her dark green hair loose and crowned with small red and white flowers. She holds up one wrist toward the viewer to show the living vine wound round it, which has just burst into tiny red flowers along its length, and the vine trails away across the bedding to a man's wrist at the very edge of the frame, just in view. Her face is lit with joy and wonder, tears of happiness on her lashes. Red candles, plants in pots and red curtains fill the room, and blossoms open along the window frame at the top of the tall frame where the moon shines in. The eye goes from her flowering wrist to her radiant face. Palette of wedding red, fresh green, candle gold and moonlight; mood joyful, tender and sensual. ${STYLE} ${INTIMATE_LIMITS}`,

  // ===================================================================================== XIU YIN
  xiuyin_4: `Xiu Yin in the bamboo grove of the Emerald Bamboo Sanctuary at night, in misty green silk with her long black hair loose, playing her bamboo flute with her eyes lifted to the viewer. All around her, through the mist and the tall bamboo, the hidden array of the grove has woken to her music: hundreds of fine jade-green lines of light run between the stalks, across the ground and up into the sky in a vast intricate geometry, every one of them glowing, except for a single clear gap that runs straight toward the viewer, the one blank line. Notes seem to ripple out from her flute as faint rings in the mist. Bamboo rises through the top of the tall frame toward a sliver of moon, she stands at the centre, and the glowing lines spread across the misty ground at the bottom. The eye follows the lines inward to her and then along the empty gap. Palette of deep teal, jade glow, misty silver and ink black; mood mysterious, luminous and quietly intense. ${STYLE}`,
  xiuyin_5: `The doors of the Mist Pavilion in the Emerald Bamboo Sanctuary, at the moment Xiu Yin unseals them after three years: she stands before the tall carved doors in misty green silk, playing her bamboo flute with total concentration, and across the doors the seal she set long ago, a dense web of luminous jade-green array lines laid over the wood, is coming undone note by note, its strands peeling away and unspooling into the air in glowing ribbons that follow the music back toward her flute. Dust and old leaves lie on the pavilion steps, and mist curls through the bamboo around the pavilion. The doors fill the middle and top of the tall frame, the unwinding strands spiral through the air, and she stands in the foreground on the bottom step, seen in three-quarter view. The eye follows the glowing strands from the doors back to her lips at the flute. Palette of jade green glow, deep teal, weathered wood and grey mist; mood hushed, magical and momentous. ${STYLE}`,
  xiuyin_6: `Night on a bare ridge across a valley from Mu Qingyang's new sect: Xiu Yin stands at the edge of the rock in misty green silk, her flute tucked in her sash and her hair blowing, one arm raised with a single fingertip resting on the air as though touching the sky. Across the valley, filling the middle and top of the tall frame, Mu Qingyang's sect lies under a vast shimmering dome of protective array, a perfect hemisphere of luminous jade-gold lines woven tight as silk, and exactly where her fingertip points from this angle there is one tiny gap in the weave, one missing line, the only flaw. Her face, in profile, wears a very small and very sharp smile. The dark ridge and her figure fill the foreground, the valley and the sect lights the middle, and the dome and the stars the top. The eye goes from her fingertip straight to the gap in the dome. Palette of jade gold dome-light, ink-blue night and misty green; mood clever, quiet and satisfied. ${STYLE}`,
  xiuyin_7: `Heaven's first great Correction above Cloudpeak, at the Spirit Vein: Xiu Yin stands at the rim of a vast formation drawn in light around the vein, in misty green silk soaked and whipping in the storm, playing her bamboo flute with blood running from her fingertips down the instrument, eyes fierce. Above, tribulation clouds churn and lightning strikes down in great branching strokes like the strokes of a giant brush writing, but nothing that can be read; where the bolts meet the rings of the formation they bend, fragment and scatter into harmless sparks. Far away at the centre of the formation a lone figure stands braced as a small dark silhouette. The storm and lightning fill the top of the tall frame, the glowing rings of the formation the middle, and she, close and large, the bottom right. The eye goes from her bleeding fingers up the bending bolts. Palette of storm violet, white-gold lightning, jade formation light and blood red; mood ferocious, desperate and heroic. ${STYLE}`,
  xiuyin_8: `Rain on the roof of the Scripture Tower at dusk, the instant before the first kiss: Xiu Yin has risen on her toes toward the viewer, very close, her face tilted up, eyes closed and lips softly parted, rain beading in her long black hair and on her lashes, her misty green silk darkened and clinging to her, its collar slipped off one wet shoulder. Her bamboo flute hangs forgotten from one hand at her side, and her other hand has reached out to catch a fold of the viewer's sleeve without her noticing. Behind her the tower's upturned eaves drip silver threads of rain, and beyond them Cloudpeak's peaks lie in grey-green mist under a darkening sky across the top of the tall frame. Her upturned face sits at the centre, where the eye goes first, and the flute and her hand at the sleeve below. Palette of rain silver, misty green, teal and soft rose on her cheeks; mood hushed, suspended and longing. ${STYLE} ${KISS_LIMITS}`,
  xiuyin_9: `Night in Xiu Yin's study at the top of the Scripture Tower, the first night: she has just risen from her desk as the viewer arrives, her misty green outer robe open and slipped off both shoulders to her elbows, and beneath it she has dressed for this after all: a chemise of sheer mint-green silk tied at her nape in a halter bow, its neckline a lace-edged keyhole, opaque silver embroidery like the lines of an array over her breasts, its hem short and fluttering at the top of her thighs, with pale stockings tied with small green bows. Her fingers fumble at the last tie of the robe's sash, her face scarlet to the ears and her amber eyes lifted to the viewer, shy and resolute at once. Around her feet and across the floor lie eleven crumpled drafts of a letter, and her flute lies set aside on the desk beside a low-burning lamp, array sketches and a tidy row of brushes. Through the window behind her, bamboo stirs in the moonlight at the top of the tall frame, and the warm lamplight wraps her in the middle. The eye goes from her trembling fingers at the tie to her face and down to the crumpled drafts. Palette of lamplight amber, misty green, teal and ink black; mood shy, brave and tender. ${STYLE} ${INTIMATE_LIMITS}`,
  xiuyin_10: `Late at night in the east room of the Inner Pavilion: Xiu Yin lies on her stomach across the bed in a sage-green lace bodysuit with a high halter neck tied by a long ribbon that trails down her bare back, its sides cut out from ribs to hips and its back open to the waist, with white silk thigh-high stockings held by sage ribbon garters, her long black hair loose over the pillows, one ear pressed experimentally to the wooden wall beside the bed and a small bronze tuning fork in her raised hand, humming faintly. She looks sidelong at the viewer, scarlet to the ears, caught halfway between scholarly concentration and mortified laughter. Sheets of paper covered in neat little diagrams of sound rippling through walls, their marks only illegible smudges, lie scattered across the quilt, and her flute rests on the pillow. Lanterns glow low, a window shows bamboo and moonlight at the top of the tall frame, and the rumpled quilt and papers fill the bottom. The eye goes from the tuning fork to her flustered face. Palette of sage green, cream, lamplight gold and moon blue; mood funny, shy and intimate. ${STYLE} ${INTIMATE_LIMITS}`,
  xiuyin_11: `Dawn at the window of Xiu Yin's room: she kneels on cushions before the open window with her back to the viewer, a soft quilt fallen in a heap behind her knees, in a backless dudou of sheer misty-green silk embroidered with a sprig of bamboo, tied by thin cords at her nape and her waist that trail down her bare back, with matching high-cut briefs; her long black hair is swept forward over one shoulder, and she plays her bamboo flute toward the sunrise while looking back over her shoulder at the viewer with a small, sleepy, glowing smile. Outside, the first light pours over rain-washed bamboo and Cloudpeak's peaks, and mist rises gold from the valley, filling the top of the tall frame. A cup of tea steams on the sill and petals have blown in onto the floor. The eye goes from her eyes over her shoulder to the flute and out to the sunrise. Palette of dawn gold, rose, bamboo green and soft skin tones; mood peaceful, sensual and quietly happy. ${STYLE} ${INTIMATE_LIMITS}`,
  xiuyin_12: `Xiu Yin's wedding night, deep in the night in the bridal chamber: she lies back on red bridal silk, her red wedding robe opened beneath her and spread out like a fan, in a bridal slip of sheer red chiffon with a deep V edged in jade-green lace, opaque red embroidery over her breasts, thin straps, slit to the hip on one side over a bare leg, a fine gold chain at her waist and sheer red stockings tied with ribbons, her long black hair spread over the pillows, and she reaches up toward the viewer with one hand while her other hand is laced with a man's hand at the very edge of the frame. Her face is flushed and completely unafraid, her amber eyes clear, with no trace of a stammer in her soft smile. Her bamboo flute lies on the pillow beside her head with a red ribbon tied around it, red candles burn low, and through the window bamboo and lantern light glow at the top of the tall frame. The eye goes from her outstretched hand to her eyes. Palette of wedding red, candle gold, ink black and a touch of misty green; mood tender, sure and deeply intimate. ${STYLE} ${INTIMATE_LIMITS}`,
};
