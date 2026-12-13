// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 2: qingcheng, sutang, luchen, hanfeng, yunxi. She is the draw: the women are painted alone, posed for the
// viewer (who is the Sovereign), with at most a hint of him at the edge of a frame.
import type { BookPlateSpec, PlatePrompts } from "./types";
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";

/** The Sovereign by his default name, for Gemini (kept apart so the text lint can tell it from game text). */
const MO = "Mo Xuanye";

/** Closes every prompt: the house style for the book plates. */
const STYLE =
  " Style: painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait; no text or lettering anywhere in the image.";

export const MORE_2: Record<string, BookPlateSpec[]> = {
  // ---------------------------------------------------------------- Gu Qingcheng
  qingcheng: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Phoenix Broker",
      caption:
        "She took the upper lantern wing on the first evening, and by the second every courier in the Nine Provinces had learned whose lamp to report to.",
    },
    {
      n: 5,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "The Seal in the Alley",
      caption:
        "The Cardinal's men had been told she was only a clerk, and the one who lived to report otherwise was demoted for having believed it.",
    },
    {
      n: 6,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "Ten Thousand Years of Clerks",
      caption:
        "Every clerk who copied that line forward had been told it was a closed account, and not one in ten thousand years had dared to read the cost written beside it.",
    },
    {
      n: 7,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Fitted for the Ribbon",
      caption:
        "It was her sixteenth birthday, and in the whole palace only the seamstress, kneeling with pins in her mouth, thought to wish her many returns of it.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "The Twentieth Drop",
      caption:
        "She had kept the tally of drops in the margin of her most secret ledger, and that evening she let the twentieth run all the way to her wrist before you caught it.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "Hands at Your Sides",
      caption:
        "She untied your sash before her own, like a clerk breaking the seal on a document she had waited years to read, and never once looked away while she did it.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Corrections in Red Ink",
      caption:
        "By the second night she kept a brush on your pillow, and your letters to the Nine Provinces had never been so grammatical.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "The Fourth Clause",
      caption:
        "She made no attempt to strike out the fourth clause; she sat on it instead, on the corner of the ledger desk, and dared you to come and read it.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Pin by Pin",
      caption:
        "She had sent the concubine's ribbon back unopened, and that night she let you take the phoenix crown from her hair yourself, pin by pin, the only thing she ever let anyone take from her.",
    },
  ],

  // ---------------------------------------------------------------- Su Tang
  sutang: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Cloudpeak's Ear",
      caption:
        "She heard every word spoken behind those bamboo screens, and in all those years nobody once caught her looking up from the pot.",
    },
    {
      n: 5,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "Petals and Scalding Steam",
      caption:
        "She had carried that ladle like a sword since the day she climbed your steps, and the buyer was the first man to learn she had been practising.",
    },
    {
      n: 6,
      part: 4,
      after: "tale:4",
      kind: "lore",
      title: "The Language of Cups",
      caption:
        "A cup turned down meant danger, a leaf left floating meant a letter, and a ribbon on the handle meant the Sect Master, and in forty-one teahouses nobody ever spilled a word of it.",
    },
    {
      n: 7,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Tang, in a Nice Hand",
      caption:
        "The hand that tucked the note into her swaddling wrote beautifully, and in twenty years of hearing everything she never once heard whose it was.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Not for Sale",
      caption:
        "She had sold every secret she ever heard, and the one she kept that night was so new she was still blushing over it when the kettle began to sing.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "The Ribbon at Her Collar",
      caption:
        "She took the ribbon from her hair first and the one at her collar second, and watched your face the whole time to see which secret you liked better.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Ribbons on Every Hook",
      caption:
        "She tied one of her ribbons round your wrist at midnight so that you could not slip away before the kettle, and was delighted to find out who had been caught.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Silk to Trip Over",
      caption:
        "She had a pavilion and three maids of her own by then, and at midnight she still slipped out of bed to pour your tea herself, trailing the silk she was forever tripping over.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Veil, Folded Neatly",
      caption:
        "She lifted off the bridal veil herself and folded it as neatly as a napkin, because a maid always clears the table before she sits down to her own supper.",
    },
  ],

  // ---------------------------------------------------------------- Lu Chen
  luchen: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Salute to the Dawn",
      caption:
        "He was on the arena sand before the bell every morning he lived at Cloudpeak, and the sun always came up to find him already saluting it.",
    },
    {
      n: 5,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "The Scabbard Stayed On",
      caption:
        "He gave them his answer politely three times, and when the fourth asking came with knives he answered with his sword, and never once took the scabbard off it.",
    },
    {
      n: 6,
      part: 4,
      after: "tale:4",
      kind: "lore",
      title: "One Ingot, Two Swords",
      caption:
        "The old sword-errants said two blades from one ingot always know where the other is, and he slept beside the anvil for three nights to be sure it was true.",
    },
    {
      n: 7,
      part: 4,
      after: "bond:5",
      kind: "story",
      title: "Three Words In",
      caption:
        "The wind took his speech off the stage at the third word, and the whole mountain watched him decide, through his tears, not to go after it.",
    },
  ],

  // ---------------------------------------------------------------- Han Feng
  hanfeng: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Facing the Gate",
      caption:
        "He looked like a man who had drunk himself out of every room he ever stood in, until you noticed where he chose to sit: always on the steps, always facing the gate.",
    },
    {
      n: 5,
      part: 1,
      after: "bond:2",
      kind: "action",
      title: "Drunken Iron Mountain",
      caption:
        "He put twenty years of grief into that one blow, and the arena's flagstones had to be relaid before spring, though not, he complained, where you had been standing.",
    },
    {
      n: 6,
      part: 3,
      after: "tale:3",
      kind: "lore",
      title: "The Word Crossed Out",
      caption:
        "For twenty years he had cursed the hand that sealed his exile, and it was the same hand that had struck out the word that would have sent him to the block.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:2",
      kind: "story",
      title: "Whose Hands We Bury",
      caption:
        "He stitched every name inside the cuffs himself, crookedly, by one lamp, and swore at anyone who offered to help with the hard ones.",
    },
  ],

  // ---------------------------------------------------------------- Fairy Yun Xi
  yunxi: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Keeper of the Hundred Terraces",
      caption:
        "For a hundred years every generation of the valley called her the Fairy, and not one of them thought to ask her name.",
    },
    {
      n: 6,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "Frost on the Gate Lanterns",
      caption:
        "She never raised her voice at the gate; she let the cold speak for her, and every lantern on the wall rang like a struck bell as it froze.",
    },
    {
      n: 7,
      part: 4,
      after: "tale:4",
      kind: "lore",
      title: "The Oldest Ward",
      caption:
        "The first guardian of her lineage had cast that ward alone, and so had every guardian after her, until Yun Xi closed it with someone standing inside the circle.",
    },
    {
      n: 8,
      part: 1,
      after: "court:3",
      kind: "story",
      title: "The Red Thread Falls",
      caption:
        "The thread the Script had tied on her was finer than a hair, and when she cut it the whole valley's mist drew one breath and let it go.",
    },
    {
      n: 9,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Two Cool Fingers",
      caption:
        "Her fingers were cool as river stones when she turned your face to hers, and by the time she let go of you they were not cool at all.",
    },
    {
      n: 10,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "No Guest in a Century",
      caption:
        "She let her outer robe slide into the steaming water without once looking down at it, because she was watching you watch her.",
    },
    {
      n: 11,
      part: 5,
      after: "night:2",
      kind: "intimate",
      title: "The Mist Slept In",
      caption:
        "The petitioners waited on the terraces until noon that day, and she kept a jar of that morning's steam on her windowsill, which she said was improper and would let nobody open.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Rather Too Well",
      caption:
        "Her mist had long since stopped obeying her where you were concerned, and that night on the balcony she stopped pretending to call it back.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Veil Set Aside",
      caption:
        "For a hundred years she had worn the Fairy's veil before every guest, and on the night of her vow she let you lift it and asked you to leave it off.",
    },
  ],
};

export const MORE_PROMPTS_2: PlatePrompts = {
  // ---------------------------------------------------------------- Gu Qingcheng
  qingcheng_4:
    `Gu Qingcheng, Phoenix Pavilion Matriarch and spymistress, thirty-four, regal and sultry, enthroned in the upper lantern wing of Cloudpeak that she made her intelligence hall. She sits in a high-backed lacquer chair in deep plum and violet phoenix silk embroidered in gold, a golden phoenix hairpin in her piled black hair, one leg crossed over the other, looking straight at the viewer with a cool, appraising half-smile. In one raised hand she tips a cup so that amber wine runs over her fingertips, a single golden drop about to fall. Around and above her hang hundreds of paper lanterns at different heights, each with a sealed message scroll tied beneath it; red-bound ledgers lie open across a desk at her elbow, and a great map of the Nine Provinces covered in ivory and jade counters spreads on the floor at the bottom of the frame. The lanterns climb the tall frame into darkness at the top like a constellation, every thread leading down to her. Warm lantern amber, plum, black lacquer and gold; the eye goes from the falling drop to her eyes; the mood is dangerous poise, a woman who owns the room.` +
    STYLE,
  qingcheng_5:
    `Night in a narrow alley of Jade Metropolis Harbour while the harbour burns beyond the rooftops. Gu Qingcheng, in plum and gold phoenix silk, has been cornered on a stone stair by three of Cardinal Yin's black-clad enforcers with drawn blades; she has not stepped back. She holds out one hand with her seal of office pressed flat to the air, and from it erupts her Imperial Phoenix Seal, a great phoenix of golden fire and whirling burning ledger pages that sweeps down the alley and hurls the enforcers off their feet. Her sleeves and hair stream in its wind, her face is perfectly calm. The phoenix's wings fill the top of the tall frame over the alley's hanging laundry and lanterns, Qingcheng stands on the stair in the middle, and the sprawled enforcers, dropped swords and scattered pages fill the bottom. Ember red, black and blazing gold against her plum silk; the mood is icy power, the clerk who was never only a clerk.` +
    STYLE,
  qingcheng_6:
    `Late at night in the Shadow Hall's decoding room at Cloudpeak, Gu Qingcheng stands over an ancient ledger laid open on a table, its restored page glowing faintly gold under her lamp, her plum sleeves bound back and a brush in her fingers. From the lamp's smoke a vision rises behind her and fills the tall frame: an endless line of robed clerks at desks, one behind another, each older in dress than the last, every one copying the same glowing entry into a fresh book, reaching back through ten thousand years. At the very top, at the far end of that line, a sect on a mountain peak is struck by a vast pillar of heavenly lightning from a cloudless sky. All writing is shown only as illegible gold strokes and glow. Lamp gold and ink black in the foreground, ghostly blue-grey clerks in the middle, white lightning at the top; the eye climbs from her hand up the line of clerks to the lightning; the mood is awe and dread, a secret ten thousand years deep.` +
    STYLE,
  qingcheng_7:
    `A memory eighteen years before Cloudpeak: Gu Qingcheng on her sixteenth birthday in the Empress's palace in the Immortal Citadel, being fitted for the concubine's ribbon in which she will be given away the next morning. She stands very straight on a low stool in layered pale silk, chin raised, eyes dry and blank, while a kneeling seamstress pins a long scarlet ribbon at her waist. Behind her, on a raised throne under gold canopies, Empress Hua Qing in splendid regalia watches with a satisfied, distant look, attended by ladies-in-waiting with fans. On a side table at the bottom of the frame sits a small untouched birthday cake of peach buns beside a spilled pincushion. The throne and canopies fill the top of the tall frame, the girl on her stool stands in the middle, and the kneeling seamstress and the uneaten cake are at the bottom. Cold palace gold and ivory with the single red ribbon as the focal point; the mood is quiet, chilling, a girl turned into a gift.` +
    STYLE,
  qingcheng_8:
    `Evening in Gu Qingcheng's lantern wing, the moment of the first kiss she bargained for. Qingcheng, in plum phoenix silk with the collar loosened and slid off one shoulder, open to the swell of her breasts, leans in very close to the viewer, her face filling the upper half of the tall frame, lips parted, eyelids heavy, a dangerous smile beginning. One hand is raised before her mouth with amber wine running from her fingertips down the inside of her wrist, glistening in the lamplight; her other hand lies flat on the dark robe of the man she is kissing, at the bottom edge of the frame, as if verifying the goods (only that hand and a fold of his black robe are seen, never his face). Behind her, out of focus, a lamp, a wine jar and an open red ledger with a tally of marks in its margin. Amber, plum, candle gold and deep shadow; the eye goes from the wine on her wrist to her eyes; the mood is charged and breathless, a negotiation that has just been lost on purpose.` +
    `${STYLE} ${KISS_LIMITS}`,
  qingcheng_9:
    `Gu Qingcheng's bedchamber on the first night, all red silk, lamplight and locked doors, seen from where the viewer sits on the edge of her bed. She stands above the viewer in the middle of the tall frame, so close her knees nearly touch the frame's lower edge, the gold sash of her plum phoenix robe just drawn open and the robe sliding back off both shoulders. Beneath it she wears a bodysuit of sheer violet tulle, a single gold-thread phoenix winding from one hip across her waist and up over one breast, its spread wing over the other; the neckline plunges to her navel, held by one gold clasp shaped like a merchant's seal, and the legs are cut high on her hips over black seamed stockings with gold-embroidered tops. The lamp behind her makes the tulle glow around her silhouette. Her chin is lifted, her gaze steady and commanding on the viewer, one eyebrow raised as though dictating a clause. Red bed curtains frame both sides, a locked lacquer door and a single tall lamp glow behind her, and a man's untied black sash lies on the floor at her bare feet in the foreground. Crimson, plum, black lacquer and warm lamp gold; the mood is slow, regal seduction, a woman setting the terms.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingcheng_10:
    `Morning light in Gu Qingcheng's red-silk bedchamber after a later night. She lies on her stomach on top of the rumpled red silk sheets, propped on her elbows, in a short chemise of crimson silk that has ridden up her thighs, cut away at the back to the base of her spine, with strands of pearls looped across her bare back from shoulder to shoulder; her long black hair falls over one shoulder, her back and shoulders lit by the dawn through paper screens. Letters and official correspondence are spread across the pillows in front of her, and she is marking them with a fine brush in red ink, another brush held lightly in her teeth; her bare feet are crossed at the ankles in the air behind her. She looks back over her shoulder at the viewer with a wry, possessive smile. Seen from the foot of the bed so her figure runs diagonally up the tall frame, with the screens and morning sky at the top and the scattered letters and a cold cup of amber wine at the bottom. Rose dawn light, crimson silk, ivory skin and black hair; the mood is teasing, intimate ease.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingcheng_11:
    `Midnight in the Shadow Hall, Gu Qingcheng seated on the corner of her great ledger desk among scattered account books and an overturned seal box. She wears a corset of black silk brocade laced up the front with gold cord, a belt of square-holed gold coins strung on red cord slung low across her hips over high-cut plum lace briefs, and sheer black stockings with gold-embroidered tops, beneath an open, sheer violet robe slipping off both shoulders; her long legs are crossed, one bare foot pointing toward the viewer, and she sits on a single folded contract page as though guarding it. She leans back on one hand and beckons the viewer with two fingers of the other, eyes half-lidded, a slow and dangerous smile. A single lamp on the desk lights her from below; the tall shelves of ledgers rise into darkness at the top of the frame, and an amber wine jar and fallen brushes lie on the floor at the bottom. Plum, gold, lamp amber and deep shadow; the eye goes to her face and the page beneath her; the mood is playful command, a dare.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingcheng_12:
    `The wedding night of Gu Qingcheng, Dao Partner, in a bridal chamber hung with red silk and lit by tall red candles. She kneels upright on the bridal bed, her red silk under-robe open and slid down to her elbows over a bridal bustier of red silk embroidered with a gold phoenix whose wings spread across both cups, strands of pearls swagged from its lower edge to her hips, red lace briefs, and sheer red stockings held by gold garters; her black hair is half fallen out of its pins. Her golden phoenix crown sits set aside on a lacquered stand beside the bed, with a few gold hairpins lying in a little row; she is pulling the last pin from her hair and holding it out toward the viewer, her eyes on the viewer, softer and more open than she has ever let anyone see. On a low table in the foreground lies a single contract with two red seal impressions side by side, beside the cooling embers of a small bronze brazier. The canopy and candles fill the top of the tall frame, she kneels in the middle, and the contract and brazier fill the bottom. Bridal crimson and gold with candlelit skin; the mood is triumphant tenderness, the vow made flesh.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Su Tang
  sutang_4:
    `Su Tang, twenty, the bright-eyed peach-blossom maid who became Cloudpeak's ear, in her gate kitchen behind its thin bamboo screens. She stands at the stove in her apron with a ribbon in an outrageous colour tied in her hair, pouring from a steaming kettle with one hand and holding a wooden ladle like a sword in the other; she has turned to the viewer with a finger laid against her lips and a sly wink. Through the bamboo screens behind her, the shadows of guests at their tables lean together to whisper, silhouetted by lanterns. Teacups stand in rows on shelves, ribbons hang from a hook, and a little ledger peeks from her apron pocket. The screens and lantern-lit silhouettes fill the top of the tall frame, Su Tang the middle, and the kettle steam, cups and a basket of osmanthus cakes the bottom. Warm stove orange, peach pink and soft olive green with bamboo gold; the mood is mischievous and sweet, a girl who hears everything.` +
    STYLE,
  sutang_5:
    `Night in Cloudpeak's gate kitchen, the instant the poison buyer is caught. Su Tang, in her apron with her sleeves tied back and a ribbon flying loose from her hair, unleashes her Petal Breeze Tea Veil: a whirling storm of peach blossom petals and scalding white tea steam bursts from the kettle she swings in one hand and engulfs the buyer, a well-dressed merchant who staggers back blinded toward the door with his arm over his face. In her other hand she levels her wooden ladle like a sword, her face fierce and white with fury. Two identical teapots stand on the counter beside her, one of them pushed far out of reach. The swirling petals and steam fill the top and middle of the tall frame, Su Tang lunges through the centre, and smashed cups and a spilled packet of powder lie on the flagstones at the bottom. Peach pink, steam white and stove-fire orange; the eye goes to her face and the ladle; the mood is fierce, unexpected courage.` +
    STYLE,
  sutang_6:
    `A busy riverside teahouse in a Nine Provinces town, painted to show how Su Tang's teacup network speaks. In the foreground a tea-girl sets out cups on a table in a quiet code: one cup turned upside down, one with a tea leaf left floating, one with a small bright ribbon tied round its handle. A ferryman with his pole and a porter with his carrying frame glance down at them as they pass, reading the message without breaking stride, while noisy customers notice nothing. Through the open back of the teahouse, the river and a ferry lead the eye away into the distance, where the same small ribbon can be seen tied to a ferry post, a laundry line and a distant inn's lantern, a chain of signals vanishing into the misty hills at the top of the tall frame. No writing anywhere. Warm teahouse browns and lantern gold, the bright ribbons as accents; the mood is clever and secret, the people nobody looks at talking to each other.` +
    STYLE,
  sutang_7:
    `A memory from twenty years before Cloudpeak: a rainy night on the steps of an Azure Mist tea house. A baby in plain swaddling lies in a small reed basket on the wet stone step under the eaves, and a woman's slender hand, seen only to the wrist from the edge of the frame, tucks a folded scrap of paper into the swaddling; nothing else of her is shown but a sleeve of worn cloth. The baby's tiny hand has caught the edge of the sleeve. Inside, through the lit lattice, the tea house is full of noisy drinkers who notice nothing. The eaves, a single swaying lantern and the rain fill the top of the tall frame, the hand and basket the middle, and the rain-wet steps and a fallen peach blossom the bottom. Cold rain blues and greys against the warm lantern glow from the lattice; the eye goes to the hand and the scrap of paper; the mood is aching mystery, the first secret of her life.` +
    STYLE,
  sutang_8:
    `Night on the gate-kitchen steps at Cloudpeak, the moment after Su Tang's first kiss. She sits on the worn step a little above the viewer, leaning back on one hand, having just pulled away: cheeks flaming, lips parted and breathless, eyes wide and bright with her own daring. One of her ribbons is wound tightly round the fingers of her other hand, which she holds pressed to her mouth as if to keep the kiss in. Her apron is askew, the collar of her tea-maid's jacket has come loose and slipped off one shoulder, her skirt is rucked up over her knees, and a loose strand of hair has fallen across her face. Behind her the kitchen door glows with stove light and a kettle steams on the sill; above, the gate's eaves and a sky full of stars fill the top of the tall frame, and the steps and a dropped tea cloth the bottom. Warm stove orange against deep blue night, her blush as the focal point; the mood is giddy and tender, something not for sale.` +
    `${STYLE} ${KISS_LIMITS}`,
  sutang_9:
    `Su Tang's little room behind the tea station on her first night, ribbons in every colour hanging from every hook on the walls. She leans back against the door she has just kicked shut, one bare foot raised against it; her plain cotton robe has fallen open and slipped down to her elbows, showing what she wore under it all evening: a babydoll of peach silk so sheer it looks like mist, frilled at its hem high on her thighs and tied at the collar by a single ribbon bow that she is pulling slowly loose, over a cream lace bralette and ruffled peach briefs with little gold bows at the hips. Her hair has already come down from its ribbon and spills loose. She is looking straight at the viewer, watching their face, cheeks pink but chin raised in a brave, wicked little smile. A small oil lamp flickers low on a shelf beside her, about to go out, and through a gap in the screen behind, a kettle on the stove boils over in a cloud of steam. The ribbon-hung walls rise to the low rafters at the top of the tall frame, her figure fills the middle, and the dropped hair ribbon lies on the floor at the bottom. Warm lamp gold, peach pink and plum shadow; the mood is shy daring, a secret given away.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  sutang_10:
    `Late at night in Su Tang's small room behind the tea station, on a later night. She lies on her back across a narrow bed heaped with a tangle of bright ribbons, in a cream silk bandeau and high-cut briefs criss-crossed by a dozen coloured silk ribbons, peach, plum, olive and gold, wound round her ribs, her waist and her thighs and tied in little bows like a gift she has wrapped herself; her loose hair is fanned among the ribbons, and she is laughing up at the viewer. One long ribbon runs from her fingers out of the bottom edge of the frame, as if she has just tied it round the viewer's wrist, and she tugs on it playfully. Another ribbon is looped loosely round her own bare ankle. The low lamp throws soft warm light; ribbons hang from hooks on the wall above, filling the top of the tall frame like coloured rain, and a teapot and two cups sit on a stool at the bottom. Peach, plum, olive and gold ribbons on warm lamplit skin; seen from above at a slight angle; the mood is playful, giggling intimacy.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  sutang_11:
    `Midnight in Su Tang's own pavilion in the Crimson-Jade Inner Pavilion, after she rose at court. She kneels on the edge of a grand silk-hung bed in a fine rose silk robe far too long for her, worn open and fallen from both shoulders to her elbows, its train pooled behind her on the bed, over a corset of rose silk embroidered with gold osmanthus blossoms and laced at the front with gold ribbon, matching briefs, and sheer rose stockings tied above the knee with gold ribbon garters; pouring a cup of tea from a little kettle she has carried to the bed herself, and holding it out toward the viewer with a smug, tender smile. Her hair is loose with a single ribbon trailing from it. On the floor at the bottom of the frame lie a dropped phoenix ribbon of rank and her old wooden ladle propped against the bedpost. Silk curtains and lattice windows full of moonlight fill the top of the tall frame. Rose silk, moon silver and warm lamp gold, steam curling from the cup she offers; the mood is cosy and teasing, a maid who still pours for one man.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  sutang_12:
    `The wedding night of Su Tang, in a bridal chamber of red silk and candles. She sits on the bridal bed, her red bridal under-robe slipping open off her shoulders to her elbows, its sash untied, over a red lace teddy with a plunging neckline fastened by one big red satin bow, frilled at its high-cut legs, and cream silk stockings held by red ribbon garters; she has just lifted off her red bridal veil, which she is folding neatly on one knee like a napkin with a mischievous, glowing look at the viewer. A red ribbon tied round her own wrist runs out to the edge of the frame, where a man's wrist bound with one of her absurd bright ribbons can just be glimpsed, out of focus. Candles burn on tall stands, gifts of tea and osmanthus cakes sit on a tray, and a single scrap of yellowed paper lies pressed under a teacup on the bedside table. The canopy and candles fill the top of the tall frame, she fills the middle, and the tea tray the bottom. Bridal crimson, candle gold and peach; the mood is joyful, a name of her own and his beneath it.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Lu Chen
  luchen_4:
    `Lu Chen, twenty-two, the Azure Cloud Sword Brother, alone on Cloudpeak's Martial Arena at first light. He stands on the raked sand in his patched blue robe, his sword raised before his face in the sword-errant's salute, the blade catching the first ray of sun, his grin earnest and wide; the morning mist and cloud part around the stroke as if cut by his Cloud-Cleaving Righteous Edge. Behind him a rack of twelve bamboo practice swords stands waiting, and beyond the arena wall the sect's roofs and the mountain gate wake in the dawn. The sunrise and cleft cloud fill the top of the tall frame, Lu Chen the middle, and the sand with his footprints in a clean drill pattern the bottom. Clear dawn gold, sky blue and his faded blue robe; the mood is honest, bright resolve.` +
    STYLE,
  luchen_5:
    `Night in a roadside tavern below Cloudpeak, the moment Lu Chen gives his fourth answer. Men who still call themselves Lin Feng's companions have drawn knives around him, a table overturned, cups flying; Lu Chen, in his blue robe, a split lip bleeding, fights with his sword still in its scabbard, knocking one man's knife from his hand and sweeping another off his feet. Torn in half in mid-air above him flutters a letter on fine paper, its pieces drifting through the lamplight. His face is not angry but deeply disappointed. Hanging lanterns and smoky rafters fill the top of the tall frame, the fight swirls through the middle, and broken crockery and a spilled wine jar fill the bottom. Smoky amber lamplight, his blue robe at the centre; the mood is righteous, rueful action.` +
    STYLE,
  luchen_6:
    `Night at Cloudpeak's forge, where Lu Chen forges two swords from one ingot as the old sword-errants once sealed brotherhood. Stripped to the waist, sweat-lit, he swings his hammer over a single glowing ingot split cleanly in two on the anvil, sparks flying in a fan. From the forge smoke above him rises a faint, ghostly vision of the custom's history: pairs of sword-errants from long ago, in old travelling robes and bamboo hats, crossing twin blades on mountain roads, at graves, under peach trees. At the edge of the frame, ${MO}'s sleeved arm works the great bellows, only his arm and shoulder seen. The vision of the old sword-errants fills the top of the tall frame, Lu Chen and the anvil the middle, and the quench trough, tongs and two unfinished blades side by side the bottom. Furnace orange and spark gold against smoky blue-grey ghosts; the mood is solemn, brotherly devotion.` +
    STYLE,
  luchen_7:
    `Cloudpeak's great square on the day Lu Chen is proclaimed Sworn Brother before the whole sect. He stands on the stage in his best blue robe, tears streaming down his face and grinning through them, while a gust of wind tears his long speech scroll from his hands and carries it, unrolling, high over the crowd. He has not reached for it. Beside him and a little behind, ${MO} is seen from behind, one hand on Lu Chen's shoulder. Below the stage the whole sect fills the square under rows of banners, juniors saluting twice, Han Feng raising his gourd, the cook wiping her eyes. The flying scroll and banners against the sky fill the top of the tall frame, Lu Chen the middle, and the crowd the bottom. Bright noon sun, banner reds and blues; the eye goes to his face; the mood is joyful, tearful brotherhood.` +
    STYLE,

  // ---------------------------------------------------------------- Han Feng
  hanfeng_4:
    `Han Feng, forty-five, the Wandering Wine-Gourd Elder, sitting on Cloudpeak's gate steps at night like a gate guardian come to life. He is huge and grizzled, his scarred forearms bare, his old imperial badge pinned upside down on his coat, his great wine gourd resting on one knee; but his eyes are sober and fixed on the dark road beyond the gate. A lantern above throws heavy shadow across his broad face. Behind him the gate's stone lions and eaves rise into a starry sky at the top of the tall frame; on the step beside him sit thirty-one small cups in a neat row, and the dark mountain road winds away below at the bottom. Lantern amber and iron grey against deep night blue; the mood is gruff, watchful protection.` +
    STYLE,
  hanfeng_5:
    `Cloudpeak's Martial Arena, the instant before Han Feng's Drunken Iron Mountain Slam lands. Han Feng leaps down in mid-air, wine gourd flying loose from his belt, his fist drawn back wreathed in a vast translucent aura shaped like a falling mountain; the flagstones below are already cracking and lifting in a ring, dust and gravel rising. Far below him on the cracked flagstones stands ${MO}, small and still, seen from behind with two fingers raised. Outer disciples at the arena's edge are blown back, robes flapping, shielding their faces. Han Feng and the mountain aura fill the top and middle of the tall frame, the shattering arena floor the bottom. Dust gold, iron grey and the earthen brown of the aura; the eye goes to his fist; the mood is thunderous, joyous force.` +
    STYLE,
  hanfeng_6:
    `Night in Han Feng's room at Cloudpeak, the old exile order in his lap. He sits hunched on a stool by one lamp, the yellowed imperial order spread across his big knees, its seal in red, one line struck through in ink (no legible characters). Above and behind him, rising from the lamp smoke like a memory, the Imperial court twenty years ago: a young Grand Secretary in black, alone at a desk late at night, brush poised as he strikes out one word on the same order, while at the edge of the vision a prince with a bandaged jaw sneers from a throne-side seat. Han Feng's face is caught between rage and a cracked, disbelieving laugh, his gourd unstoppered at his feet. The court vision fills the top of the tall frame, Han Feng the middle, and the gourd and lamp the bottom. Lamp amber against the cold blue-grey of memory; the mood is bitter revelation, a debt he never knew he owed.` +
    STYLE,
  hanfeng_7:
    `Late at night in a corner of Cloudpeak's barracks, Han Feng stitching beast-hide gauntlets for the outer disciples. He sits on a low stool with a needle squinting in one big hand and a gauntlet in the other, stitching a name inside the cuff in crooked thread, a pile of finished gauntlets heaped beside him and a lamp burning low. In the doorway behind him Lu Chen has pulled on his own pair and is saluting him twice, and Han Feng is pointedly not looking up, his eyes wet. The rafters with drying hides fill the top of the tall frame, Han Feng the middle, and the heap of gauntlets, the hides and his gourd the bottom. Warm lamp amber, leather browns and shadow; the mood is gruff, hidden tenderness.` +
    STYLE,

  // ---------------------------------------------------------------- Fairy Yun Xi
  yunxi_5:
    `Fairy Yun Xi, Azure Mist's guardian of a hundred and twenty years who looks twenty-six, standing at the top of the highest of the valley's hundred and eight lotus terraces at dawn. She wears flowing white guardian's robes and a translucent veil, her long black hair loose in the wind, and holds a broom of living mist; from her sleeves the valley's mist pours down the terraces in slow, luminous rivers, curling around the lotus pools and the farmers' roofs below. Her face is serene, ageless and a little lonely, her eyes on the viewer. The terraces descend in a vast spiral down the tall frame to the misty valley floor and the deep blue lotus spring at the bottom, and the rising sun and white peaks fill the top behind her. Pearl white, jade, mist silver and the impossible blue of the lotuses; the mood is ethereal majesty, a guardian who has outlived every generation she guarded.` +
    STYLE,
  yunxi_6:
    `Cloudpeak's mountain gate at dusk, the instant Fairy Yun Xi lets the cold answer for her. She stands at the top of the gate stair in white robes, unveiled, one sleeve raised, perfectly calm; from her a wave of freezing mist rolls down the stair, and frost spreads across the stone, the gate pillars and every hanging lantern, the lanterns cracking white and ringing. At the foot of the stair a young man in fine robes, his borrowed golden aura of luck guttering out like a blown candle, stumbles back and turns to flee, small and blurred. Frost-white gate and frozen lanterns fill the top of the tall frame, Yun Xi the middle, and the frost racing down the steps the bottom. Icy blue-white against warm dusk violet; the eye goes to her calm face; the mood is quiet, absolute power.` +
    STYLE,
  yunxi_7:
    `Night over Azure Mist Valley, seen from high above, as Fairy Yun Xi recasts the oldest ward of her lineage. Far below, on the topmost terrace, she stands in a vast circle of ancient ward-stones laid out like an open lotus, white robes and hair streaming, arms raised. From the stones a great dome of glowing mist rises and closes over the whole valley like a held breath. Around the circle's rim stand the faint, translucent figures of the guardians of her lineage who came before her, each in the robes of her own age, each alone; inside the circle beside Yun Xi stands a single dark figure, small, seen from above. The dome's closing crown fills the top of the tall frame, the hundred and eight terraces spiral down through the middle, and the luminous circle sits at the centre where the eye goes. Moon silver, mist white and deep lotus blue; the mood is ancient, solemn and new.` +
    STYLE,
  yunxi_8:
    `The rebuilt Lotus Pavilion in Azure Mist, the moment after Fairy Yun Xi cuts the red thread the Script tied on her. She stands at the pavilion's open edge in white robes, a blade of cold mist fading in her right hand, and watches a single fine red thread, severed, drifting away from her wrist and out over the misty terraces, loosening as it goes. The valley's mist around the pavilion is visibly drawing back as if it had taken a breath. Her face is grave and very still, but her free hand is pressed to her heart. Behind her in the pavilion, tea steams on a low table. The drifting thread against the dawn sky fills the top of the tall frame, Yun Xi the middle, and the pavilion steps and lotus pools the bottom. Pearl white, jade and the one thin line of red; the mood is release, a choice made for herself.` +
    STYLE,
  yunxi_9:
    `On Yun Xi's misted terrace in Azure Mist at twilight, the moment of her first kiss in a hundred and twenty years. Fairy Yun Xi, in white gauze robes with her veil gone, the collar fallen open from one shoulder and the gauze clinging to her in the damp mist, leans toward the viewer, her face close and filling the upper half of the tall frame; two fingers of one hand are reaching out toward the viewer's cheek, gently turning the viewer's face to hers. Her eyes are half closed, her lips parted, her expression grave and wondering. The mist around her, usually cool and pale, has gone warm and faintly rosy and curls around her shoulders like breath. Below, the lotus terraces fade into a violet dusk; at the bottom of the frame a fold of her white sleeve and a lotus petal on the rail. Rose mist, pearl skin and twilight violet; the mood is breathless, a scholar discovering what the poems were about.` +
    `${STYLE} ${KISS_LIMITS}`,
  yunxi_10:
    `The spring pavilion of Azure Mist on the first night, a place no guest has entered in a hundred years. Fairy Yun Xi stands thigh-deep in the steaming spring with her back to the viewer, her white outer robe sliding off her arms and down into the water, unhurried. Beneath it she wears a shift of lotus-blue silk, wet and clinging and gone sheer where the water has touched it, cut away to the base of her spine so her back is bare, with strands of pearls looped across it from shoulder to shoulder; its hem floats on the water around her thighs. Her long black hair falls loose down one side of her back, and she looks back over her shoulder at the viewer with a calm, knowing gaze. The mist has folded the pavilion's doorway shut behind the viewer like a curtain, and curls in thin wisps around her. Blue lotuses float on the spring around her. Moonlight falls through the carved roof at the top of the tall frame, she fills the middle, and lotus pads and her drifting robe fill the bottom. Pearl, silver and moon blue, the steam softly glowing; the mood is serene, deliberate desire.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  yunxi_11:
    `A late morning in Fairy Yun Xi's pavilion in Azure Mist, the day the mist slept in. She lies curled on her side on top of her low bed, drowsy and smiling, in a slip of pearl-grey silk organza so fine it seems woven from her own mist, hung from straps of tiny pearls and slit to the hip so one long leg is bare, its hem dissolving into wisps of mist that drift off the bed; a little curl of mist winds round her ankle like a sleepy cat. Her hair is spread across the pillow. She is reaching one hand toward the viewer, beckoning back to bed. On the windowsill above her sits a small glass jar full of swirling steam, stoppered. Through the open window, at the top of the tall frame, the whole valley lies under thick, unmoving mist, with tiny petitioners waiting patiently on the terraces below. Soft late-morning gold through pearl mist, lotus blue accents; the mood is lazy, tender and a little wicked, a saint learning to be greedy.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  yunxi_12:
    `Night on the moonlit balcony of the Lotus Pavilion in Azure Mist, on a later night. Fairy Yun Xi leans back against the carved rail in a backless halter gown of sheer lotus-blue silk held at her throat by a collar of pearls, its skirt split open from the waist so her legs are bare, a sheer white gauze robe slipped off both shoulders and hanging from her elbows, the silk glowing against the huge full moon behind her, her head tipped back and her throat arched, her eyes half closed but turned toward the viewer. Ribbons of her mist coil around her waist, her wrists and her bare legs like caressing hands, laid over the silk like a living harness; she makes no move to stop any of it. Her long hair spills over the rail. The moon and the misty valley fill the top of the tall frame, her figure fills the middle, and the balcony floor with a fallen hairpin and a cup of tea the bottom. Moon silver, pearl white and deep lotus blue; the mood is abandoned, surrendered rapture.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  yunxi_13:
    `Fairy Yun Xi on the night of her vow, in her pavilion hung with pale blue and white silk. She lies back on the bed in bridal silk of white and lotus blue: an open, sheer white bridal under-robe spread beneath her like petals, over a lotus-blue lace bodysuit with cups shaped like lotus petals, fine pearl chains draped across her waist and hips, and sheer white silk stockings; her long hair is spread around her, her old Fairy's veil lying folded and set aside on the windowsill beside a jar of steam. She is reaching up toward the viewer with one hand; around that wrist is bound a ribbon of living mist, and the lotus mark on her inner wrist glows soft blue, the ribbon trailing out of the frame to where a man's hand can just be seen at the edge, out of focus. Her face is open, unguarded and smiling, the face no guest ever saw behind the veil. Her mist draws the bed curtains closed at the top of the tall frame, and lotus petals are scattered over the sheets at the bottom. Lotus blue, pearl white and warm candlelight; the mood is devoted tenderness, a vow she chose for herself.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
};
