// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 3: mingyue, huaqian, xiewuyou, chilian, zhaolinyu.
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign's default name, for Gemini only (the plates themselves never name him). */
const MO = "Mo Xuanye";
/** The closing line of every prompt. */
const STYLE =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait, with no text or lettering anywhere in the image.";

export const MORE_3: Record<string, BookPlateSpec[]> = {
  mingyue: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Gorge's Nightingale",
      caption:
        "For six years she sang in the steam of the Crimson Gorge, and the bathers swore the lanterns swayed in time with her, which they did, because she asked them to.",
    },
    {
      n: 5,
      part: 0,
      after: "bond:1",
      kind: "lore",
      title: "Half a Tone Flat",
      caption:
        "Every evening she played on the roof above the hall, and when an envoy lied to you below, her melody slipped half a tone and stayed there until he stopped.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Where to Put Her Fingers",
      caption:
        "She was nine, and the older girl who hid her below deck from the worst of the customers set her fingers on the frets one by one, and the first song she ever learned she learned to the sound of men laughing overhead.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "One Chord, Reversed",
      caption:
        "Heaven let the peach blossoms fall on cue, and she struck one chord with the elder's hand still round her wrist, and every petal in the hall stopped in the air and changed its mind.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "A Grace Note, Claimed",
      caption:
        "She counted your heartbeat aloud against your mouth, one, two, and the skip, and claimed the grace note as her own by right of discovery.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "The Neck of the Instrument",
      caption:
        "She let the star-silk go, showed you the long line of her spine and called it the neck of the instrument, and told you to begin at the top and take your time.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Bars Up Her Arm",
      caption:
        "The paper ran out at dawn before the melody did, so she wrote the last bars up the inside of her own arm and would not let you wash them off for three days.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Pear Wine and Bathwater",
      caption:
        "She had the tub carried up to the rooftop under the stars and hummed into the bathwater until its surface trembled, to hear how low your note went when it was wet.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "A Held Note",
      caption:
        "On your wedding night she held one low note for so long that the bridal lamp bent towards her and went out, and she did not stop humming in the dark.",
    },
  ],

  huaqian: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Candle Goes First",
      caption:
        "The candle always went out first, without a breath of wind, and only then did you hear her, and only if she wished it.",
    },
    {
      n: 5,
      part: 2,
      after: "tale:2",
      kind: "lore",
      title: "Sealed in Her Own Blood",
      caption:
        "Blood-Lotus contracts were written in the assassin's own blood and sealed with the guild's slow poison, so that every blade it sold carried its own deadline home.",
    },
    {
      n: 6,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "The Guild Master Comes",
      caption:
        "He came over the courtyard wall to finish the failed blade and the unkillable target together, and found that the blade had stopped failing.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:1",
      kind: "story",
      title: "Nine in a Line",
      caption:
        "They came out in a line with their eyes down, the way the yard had taught them, and she looked at them a long while and found she had no idea what to say, because nobody had ever said anything to her.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "The Second Cut",
      caption:
        "She laid the blade where she had been taught to cut at nine, then her mouth in the same place, and told you the second cut was the one she had meant all along.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "Twenty-Two on the Table",
      caption:
        "You had not known there was a sheath at the small of her back until she counted it off onto your table, eighteen, in a voice you had never once heard her use.",
    },
    {
      n: 10,
      part: 5,
      after: "night:2",
      kind: "intimate",
      title: "A Bed Far Too Soft",
      caption:
        "The first whole night she slept, she slept face down like someone falling, in a bed she said was far too soft, and she did not wake when you rose, which frightened her more than any knife when you told her.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Attempt from the Rafters",
      caption:
        "Some nights the attempts resumed from the rafters, and you learned to look up before you lay down, and to keep your mouth ready rather than your hands.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "She Lifted Her Hair",
      caption:
        "On your wedding night she unbuckled nothing herself; she turned her back, lifted her hair, and let you find every one of them while she counted under her breath.",
    },
  ],

  xiewuyou: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Ledger by Moonlight",
      caption:
        "He wrote the Ledger in ink only the moon could read, and on clear nights the archive shone like a field of frost while he walked its shelves with his fan closed.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:1",
      kind: "lore",
      title: "The Oldest Page",
      caption:
        "He began the Ledger again at its very beginning, two hundred years back, with a lucky boy on a cloud and a minister whose horse threw him the week after.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Laughing on the Floor",
      caption:
        "He read your note three times, sat down on the floor of his study among his own forged letters, and laughed until Wan'er came in to see whether he had died.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:3",
      kind: "action",
      title: "Ten Thousand Schemes",
      caption:
        "The censors came for the madman who burned the archive, and left with a forged death certificate after an hour in which none of them could find the way out of your courtyard.",
    },
  ],

  chilian: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Wade In to Be Heard",
      caption:
        "Petitioners waded in to their knees to be heard, and she judged the six rim sects for three hundred years by how long each could stand in hot water without complaining.",
    },
    {
      n: 6,
      part: 3,
      after: "bond:4",
      kind: "lore",
      title: "The Sky, Torn Open",
      caption:
        "Thirty thousand years ago Chi Yue tore the sky open with her two hands and walked into the wound, and for thirty thousand years after the Gorge told its children not to point at it.",
    },
    {
      n: 7,
      part: 2,
      after: "court:2",
      kind: "action",
      title: "Nobody Was Boiled",
      caption:
        "She had promised not to boil anyone and kept her word to the letter, though the mutineers swore afterwards that the water had come very close.",
    },
    {
      n: 8,
      part: 3,
      after: "tale:3",
      kind: "story",
      title: "Grandmother in the Steam",
      caption:
        "The voice that rose through the steam wore her grandmother's face and offered her the sky, and she answered it with her chin up and her hands behind her back, so that only you would see them shake.",
    },
    {
      n: 9,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "She Crossed the Spring",
      caption:
        "No one had made her cross her own spring in three hundred years, and she crossed it to you like an army taking a city, and was the one left breathing hard.",
    },
    {
      n: 10,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "A Knot Tied With Teeth",
      caption:
        "She tied the crimson ribbon with her teeth and forbade you to look away, and by morning it was knotted round her own wrist and she could not, or would not, say how.",
    },
    {
      n: 11,
      part: 5,
      after: "night:2",
      kind: "intimate",
      title: "Across the Throne",
      caption:
        "She sent the court away early, lay across the lotus-stone throne for you with every lamp turned low and red, and said that whether you knelt or made her, she won.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Snow on Her Spring",
      caption:
        "She took Cloudpeak's snow as a personal insult and lay in her spring under it all night to prove she would not be moved, and crooked one finger for you to come and keep the insult company.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Her Turn With the Brush",
      caption:
        "The spring that boils liars did not so much as simmer while she painted the lotus over your heart, and when the envoys had fled she held out the brush and tilted her chin up for hers.",
    },
  ],

  zhaolinyu: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Vault, Refilled",
      caption:
        "In three merciless seasons she filled the hall the creditors had stripped, and every night after she still walked it with one lamp, counting, as though they might come back.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "story",
      title: "Sales Are Final",
      caption:
        "He cracked the inkstone open before the whole hall and found nothing inside but a slip in her hand, and she rose in her box and thanked him for his generosity.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Holding the Doors",
      caption:
        "She held the doors of the Golden Vault from dawn until the convoy came, and every creditor who pushed forward found the air before him full of coins, and not one of them his.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:2",
      kind: "lore",
      title: "Heaven's Thumb on the Pan",
      caption:
        "Her father's scales were honest for twenty years; they weighed the cracked cup true, and could not weigh the thumb Heaven had laid on the other pan.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "The First Instalment",
      caption:
        "She flicked one bead across the abacus at her hip and called it the first instalment, and her rouge was no longer where she had put it that morning.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "The Last Lamp",
      caption:
        "She blew out the lamps one by one between kisses and left the last one burning a breath longer than the rest, so that you could see exactly what you had won.",
    },
    {
      n: 10,
      part: 5,
      after: "night:2",
      kind: "intimate",
      title: "Interest Compounds Nightly",
      caption:
        "She kept the tally of kisses owed in a ledger with no figures in it, and some nights she came to bed for no other reason than to audit it.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Appraisal by Lamplight",
      caption:
        "She took her pearls into the bath and a slip so thin it hardly counted, and appraised you through her loupe over the rim as though you were a lot she had already decided to buy.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Bidding Is Closed",
      caption:
        "On your wedding night the only lot on the dais drew the last gold pin from her own hair, and told you, without consulting a single figure, that there would be no returns.",
    },
  ],
};

export const MORE_PROMPTS_3: PlatePrompts = {
  // ------------------------------------------------------------------------------------------------ Ming Yue
  mingyue_4: `Ming Yue in her years as the songstress of the Crimson Gorge, standing on a small lacquered pavilion stage above the terraced hot springs at night, in shimmering violet star-silk with her pipa held high across her body, one hand sweeping the strings. Her music is visible: rings of pale violet and silver light spread out from the pipa through the red steam, and inside them small illusions bloom and fade, moon-moths, falling stars, a drifting peach petal; every paper lantern strung over the springs leans and sways in time with the rings. Below her, in the foreground, the dark rims of the springs and the heads and bare shoulders of bathers turned up towards her, half lost in steam. Behind and above her the red cliffs of the Gorge climb into a starry sky with a thin crescent moon. Her face is languid and amused, eyes half closed, a woman who knows exactly what she is doing to the room. The eye goes from the pipa up her arm to her face, then out along the rings to the swaying lanterns. Palette of violet, moon-silver and crimson steam with lantern gold; mood enchanted and seductive. ${STYLE}`,
  mingyue_5: `Evening at Cloudpeak, a cutaway view of two levels: above, on the curved roof of the Inner Pavilion, Ming Yue sits on the ridge in star-silk with her pipa, eyes closed, listening; below, through the open lattice of the great hall, a richly dressed envoy bows and speaks to a seated figure on the dais who is only a dark shape in the shadows at the edge. Her music is painted as a single flowing ribbon of silver light running from her strings down over the eaves and into the hall, and where it passes the envoy it kinks, darkens and frays into a sour, broken line, while everywhere else it runs smooth and bright. Her eyebrow is just lifting, the faintest knowing smile on her lips. The roof and the moon fill the top of the tall frame, the hall glows amber at the bottom, and the eye follows the ribbon down to the place where it goes wrong. Palette of indigo dusk, silver and warm hall amber with one smear of discordant ash grey; mood sly and uncanny, a secret art at work. ${STYLE}`,
  mingyue_6: `A memory of the pleasure boat on the Crimson river, long ago: a low, cramped hold below deck lit by one oil lamp, the planks above glowing with lantern light and the shadows of dancing, drinking figures seen through the cracks. In the hold a girl of about nine, the young Ming Yue, sits cross-legged on a coil of rope with a battered pipa far too big for her, and a girl of about fifteen, the young Liu Qing in a faded plum dress, kneels behind her and places the little one's fingers on the frets one by one, her other hand raised in a finger to her lips: hush. The younger girl's face is fierce with concentration; the older girl's is tender and watchful, one eye on the hatch. Spilled light from the deck above falls in thin bars across them, and the dark water shows through a small porthole at the bottom of the frame. The eye goes from the cracks of laughing light overhead down to the two pairs of hands on the strings. Palette of deep brown, lamp amber and muted plum with harsh red lantern light above; mood hidden, tender and quietly brave. ${STYLE}`,
  mingyue_7: `A banquet hall in the Crimson Gorge in uproar: Ming Yue stands at its centre in star-silk, a red-faced drunken elder still clutching her left wrist, while her right hand sweeps across her pipa in a single blazing chord. A storm of pink peach blossoms that had been falling from the rafters on cue has stopped dead in mid-air around her and is turning back, swirling away from her in a great spiral and pouring down onto the elder instead. To one side, caught mid-leap in a heroic pose that has suddenly lost its purpose, a handsome young man in pale silk with petals in his hair, Chu Tianming, gapes. Guests in rich robes scatter, cups fly, lanterns swing on their chains. Her face is perfectly calm with the beginning of a wicked laugh. The spiral of petals fills the top of the tall frame and leads the eye down to her striking hand. Palette of hot peach pink, crimson and gold against violet silk; mood dazzling, chaotic and gleefully triumphant. ${STYLE}`,
  mingyue_8: `Ming Yue in the moment after her first kiss, seen very close, as if from the lap she is sitting in: she has just drawn back a hair's breadth, lips parted and a little flushed, her violet star-silk loosened at the collar and slipped off one bare shoulder, clinging at her waist, and her long hair falling over the other shoulder. One fingertip is raised beside her face as if marking a beat in the air, and her eyes, half-lidded and delighted, look straight at the viewer, listening to something only she can hear. Her pipa leans forgotten against a cushion behind her, and the rooftop pavilion's moon-washed rail and the night sky fill the background, softly out of focus. At the bottom edge of the frame, only a dark sleeve of the man she sits on shows, a hint and nothing more. The eye goes to her parted lips and her raised finger. Palette of moon-silver, violet and warm skin tones with a touch of rose; mood breathless, teasing and charged. ${STYLE} ${KISS_LIMITS}`,
  mingyue_9: `Ming Yue alone on the night of her first night, in the rooftop pavilion under a full moon: she kneels on silk cushions with her back three-quarters to the viewer, her pipa set upright on its stand beside her, and she has let her violet star-silk robe go: it has slid down her arms and lies pooled around her knees. Beneath it she wears a backless halter bodysuit of sheer violet star-silk scattered with tiny embroidered silver stars, opaque silver embroidery over her breasts, fastened at the nape by a silver crescent-moon clasp, cut high on the hips and open behind from her nape to the base of her spine; down that bare line of her back runs one fine silver chain strung with moonstone beads, taut as the string of an instrument, and sheer violet thigh-high stockings with silver crescent clasps sheathe her folded legs. She looks back over her shoulder at the viewer, chin lowered, eyes heavy-lidded and inviting, a slow smile, as if telling you where the frets are. Her long black hair is swept over one shoulder to bare her back. Moonlight pours over her from the open side of the pavilion, silvering her skin and the chain, and a single lantern behind gives her face warmth. The upswept eaves and the moon fill the top of the frame, the cushions and the pooled robe the bottom, and the eye travels down the silver chain along her spine and back up to her eyes. Palette of silver, deep violet and warm honey; mood intimate, slow and inviting. ${STYLE} ${INTIMATE_LIMITS}`,
  mingyue_10: `Dawn after a later night in Ming Yue's rooftop pavilion: she lies on her front on top of a rumpled bed of violet silk sheets, ankles crossed in the air behind her, in a short slip of moon-silver wet-look satin that clings like poured water: one thin strap fallen from her shoulder, the back scooped low to her waist, the sides laced with violet ribbon over a line of bare skin from ribs to hip, the hem riding high on her thighs; lilac stockings sheer as mist, their tops embroidered with tiny silver dots like scattered stars, sheathe her raised legs, and soft early light lies along her back. Sheets of music paper covered in ink are scattered all around her and over the floor, and because the paper has run out she is writing the last bars in fine ink up the inside of her own forearm with a brush, the notation only soft smudges and dots. She looks up at the viewer with the brush between her teeth, eyes bright and mischievous, hair tumbled. A cup of pear wine stands on the floor beside the bed, the pipa leans against the rail, and pale pink dawn and Cloudpeak's misty peaks show through the open side of the pavilion at the top of the frame. The eye goes from her eyes to the ink on her arm. Palette of dawn rose, violet, cream paper and ink black; mood playful, lazy and intimate. ${STYLE} ${INTIMATE_LIMITS}`,
  mingyue_11: `A starry night on the rooftop of the Inner Pavilion, where a deep round wooden bathtub has been carried up and set beside the rail: Ming Yue kneels up in the steaming water, which reaches only to her hips, leaning forward with her bare arms folded on the rim and her chin on her arms, in a chemise of pale violet silk gauze soaked through and clinging to every line of her: its neckline plunges between bands of silver lace, dense silver constellations are embroidered over her breasts, thin straps sit on her wet shoulders, and a waist chain of moonstones glints where the water meets her hips; wet hair clings to her neck and back. She is humming down towards the water, and the surface before her trembles in fine concentric rings of silver light, her music made visible. Her eyes are lifted to the viewer, sleepy and wicked, one wet hand reaching over the rim towards you. A cup of pear wine and a small flask sit on the rim, her pipa leans on the rail out of reach, and steam rises into a sky crowded with stars and the Milky Way above the curved eaves. The eye goes from the trembling rings to her eyes and her reaching hand. Palette of night indigo, star-silver and warm skin glowing in steam with violet accents; mood languid, sensual and private. ${STYLE} ${INTIMATE_LIMITS}`,
  mingyue_12: `Ming Yue on her wedding night in the bridal chamber at Cloudpeak, alone in the frame: she sits on the edge of a great red-curtained bridal bed, her red wedding robes open and slipped from both shoulders to her elbows, and beneath them the bridal set she chose for the night: a red silk corset embroidered with silver crescent moons and gold phoenixes, cut low and sweetheart-shaped at the bust and laced up the front with gold cord, high-cut red lace briefs under a sheer red silk skirt split to both hips that falls open over her crossed legs, sheer red stockings tied at the thigh with violet ribbons, and a violet velvet choker with a small silver moon. Her phoenix crown is set aside on the pipa stand beside the bed. She leans towards a tall bridal lamp, lips parted in a long, held, humming note, one hand raised and curved like a conductor holding the note, and the lamp's flame bends towards her and gutters as if her voice is drawing it out. Her eyes, though, are on the viewer, warm and certain. Red silk, gold embroidery, double-happiness papercuts as plain shapes without characters, and a scatter of loosened sash knots on the quilt. The eye goes from her held note to the bending flame and back to her eyes. Palette of deep red, gold and candle amber with violet shadows; mood the vow made flesh, tender and inviting. ${STYLE} ${INTIMATE_LIMITS}`,

  // ------------------------------------------------------------------------------------------------ Hua Qian
  huaqian_4: `Hua Qian making her entrance into a dark scholar's study at night, seen from below: she hangs head-down from a high rafter by her knees, her body a straight dark line, her black slit silk and long loose hair falling towards the floor, her crimson petal-shaped blade held reversed along her forearm. Directly beneath her, on a desk of papers, a single candle has just gone out, and a thin ribbon of white smoke curls up towards her face. Her eyes, cold and very calm, look straight at the viewer, as if you have just looked up. A plum blossom is tucked behind her ear, and moonlight from a high window slices across the beams. The rafters and the moonlit window fill the top of the tall frame, her inverted figure the middle, the smoking candle the bottom, and the eye follows the smoke up to her eyes. Palette of midnight blue, black, silver moonlight and one shock of crimson; mood silent, dangerous and alluring. ${STYLE}`,
  huaqian_5: `The lore of the Blood-Lotus Pavilion: its black-lacquered contract hall deep in a hidden ravine, lit by red lanterns shaped like lotuses. Hua Qian kneels on the black floor in dark silk, her face blank and still, her left wrist held over a shallow bowl carved like a blood-red lotus while a masked guild clerk in black lets a thin line of her blood fall into it; on the low table before her lies an open contract scroll with a seal of gold thread glinting on it, its writing only soft illegible marks. On the wall behind, three painted moons in a row, new, half and full, hang over the scene like a sentence, and the bowl gives off a faint red mist that curls towards her. Rows of other kneeling assassins fade into the dark on either side. The three moons fill the top of the frame, and the eye goes from them down to the blood and the gold seal. Palette of black lacquer, blood red, cold gold and ash; mood ritual, cruel and fated. ${STYLE}`,
  huaqian_6: `A moonlit courtyard at Cloudpeak at night, a fight at full speed: the master of the Blood-Lotus Pavilion, a huge man in black robes embroidered with red lotuses, lunges down from the courtyard wall with a heavy hooked blade. Hua Qian meets him in mid-air, spinning, her dark slit silk flaring, her crimson petal blade a blur, and around her a storm of crimson petal-shaped blades of qi whirls in a spiral, glinting in the moonlight. Plum blossoms torn from a tree in the courtyard swirl among the blades. The courtyard flagstones, a cracked stone lantern and scattered weapons fill the bottom of the tall frame; the curved roofs and a huge moon fill the top, and the eye goes from his falling blade to her calm, intent face at the centre of the spiral. Palette of moon-silver, black and crimson with plum pink; mood fierce, swift and deadly. ${STYLE}`,
  huaqian_7: `A broker's house in the Crimson Gorge at night, smelling of lamp oil and fear: nine children, from about seven to fourteen, stand in a straight line in plain grey tunics, shoulders square and eyes down, hands where a buyer can see them, as a training yard taught them; the smallest, at the end of the line, grips a chipped cup in both hands like a weapon. Facing them, seen from the side, Hua Qian stands in dark silk, her petal blade sheathed, looking at them with an expression of complete loss for words. On the broker's table between them lie a fat purse and a single plum blossom, and the broker himself, a sweating man in brown, shrinks back in the lamplight at the edge. One oil lamp lights the line of small faces from below, and the dark rafters rise into shadow at the top of the tall frame. The eye travels down the line of children to the smallest one and back to her face. Palette of brown, lamp amber, grey and one spot of plum pink; mood heavy, tender and on the edge of something new. ${STYLE}`,
  huaqian_8: `Hua Qian on the moonlit rooftop of Cloudpeak just after her first kiss, seen very close, as if lying beside her on the tiles: she holds her crimson petal blade flat and upright against her own lips, its edge just touching her lower lip, like a finger asking for silence, and her dark eyes above it look straight into the viewer's, level, unreadable and burning underneath. Her black hair has come loose in the wind, a few strands across her face, and her dark silk dress is loosened at the throat and slipped from one pale shoulder, its slit fallen open over a long bare leg stretched out on the tiles. Behind her the roof ridge runs away under a huge pale moon, and a few plum petals drift across the frame. The moon fills the top of the frame, the blade and her mouth sit at its centre, and the eye goes from the blade's edge to her lips and her eyes. Palette of cold blue, silver, black and crimson; mood dangerous, deliberate and charged. ${STYLE} ${KISS_LIMITS}`,
  huaqian_9: `Midnight in the Sovereign's bedchamber on her first night: in the foreground, filling the bottom of the frame, a dark wooden table lined with a long neat row of small blades, wrist knives, a thigh sheath, a hairpin dagger, a boot knife, each set down with care in candlelight. Beyond the table, at the foot of the bed, Hua Qian stands with her black slit-silk dress dropped in a dark ring around her feet, her hair falling free now that its pin-blade is gone, in what she always wore beneath it: a bodysuit of black mesh as sheer as smoke, opaque black lace worked with crimson lotus flowers over her breasts and hips, its sides cut away from ribs to hips, crossed by her working harness of thin crimson leather straps over the shoulders, under the bust and round the waist, every little sheath on it empty now, with sheer black stockings and an empty knife-garter on one thigh. She is reaching behind her to unbuckle the last sheath at the small of her back. She is looking at the viewer, and for once her face is not cold at all: shy, intent, a little afraid. The bed's dark curtains and one tall candle frame her, and moonlight touches her bare shoulder. The eye travels along the row of knives up to her hands and then her face. Palette of black, candle gold, steel grey and skin warm against crimson; mood hushed, vulnerable and intimate. ${STYLE} ${INTIMATE_LIMITS}`,
  huaqian_10: `Early morning in a wide, soft bed at Cloudpeak: Hua Qian lies asleep face down in a sprawl on top of the quilts, as if she had fallen into the bed, deep in plump pillows and soft cream silk, in the first thing she has ever slept in that holds no blade: a short chemise of plum-black silk chiffon, thin as breath, its back scooped low to show her shoulder blades and the length of her spine in pale dawn light, its hem scattered with embroidered plum blossoms and rucked up high on one bare thigh, a crimson ribbon tied round one ankle; her long legs lie bare across the cream quilt, a long black braid half undone across the pillow. Her face, turned towards the viewer on the pillow, is utterly peaceful and young, lips slightly parted; for the first time no blade lies under her hand, only a single plum blossom on the pillow beside her fingers. Paper screens glow with dawn behind the bed, a window shows plum branches and pale sky at the top of the tall frame, and her discarded dark silk and empty blade harness lie in a heap on the floor at the bottom. The eye goes to her sleeping face and the blossom by her hand. Palette of soft cream, dawn pink, pale gold and black; mood peaceful, tender and quietly astonishing. ${STYLE} ${INTIMATE_LIMITS}`,
  huaqian_11: `A later night, playful: Hua Qian hangs head-down from the rafter above the Sovereign's bed by the crook of her knees, in a fitted black lace teddy that stays close to her as she hangs: a high crimson-lacquered collar, a narrow keyhole cut from the collar down to her breastbone and edged in crimson, the back open to the waist, crimson lotus lace climbing over the hips, with sheer black stockings gartered high on her thighs and a crimson silk cord wound round one wrist; her long hair spills down towards the bed below. She reaches both arms down towards the viewer, who lies on the bed beneath her, her face upside down and very close, a rare small smile on her lips, as if about to steal a kiss. A plum blossom is caught in her falling hair, and the candle on the bedside table is out, a curl of smoke rising from it. Moonlight from a high window paints silver along her arms and shoulders and the beam she hangs from. The rafters and moonlight fill the top of the tall frame, her reaching hands and face the centre, the rumpled bed the bottom. Palette of midnight blue, black silk, silver and plum pink; mood teasing, daring and affectionate. ${STYLE} ${INTIMATE_LIMITS}`,
  huaqian_12: `Hua Qian on her wedding night in the bridal chamber, seen from behind: she sits on the edge of a red-curtained bridal bed with her back to the viewer, her red wedding robe fallen to the bed around her hips, and with both hands she lifts her long black hair off her neck, baring her back. She wears a bridal corset of red lace cut away behind in a deep V to the base of her spine and laced across the opening with thin black cords, and over it her wedding harness: fine black straps with small gold buckles crossing her shoulder blades and spine and circling her waist, each holding a small sheath; sheer red stockings with black garter straps show where she sits, a last little blade tucked into one of them. She glances over her shoulder at the viewer, cheek turned, eyes dark and soft. At the very edge of the frame a man's hand reaches into the light towards the first buckle, a hint and nothing more. A single candle burns by the bed, its light warm on her skin, the red curtains and gold embroidery glow around her, and a plum blossom lies on the wedding pillow. The eye travels from her lifted hair down the line of straps and back up to her glance. Palette of deep red, gold, black and candlelit skin; mood trust, surrender and desire. ${STYLE} ${INTIMATE_LIMITS}`,

  // ------------------------------------------------------------------------------------------------ Xie Wuyou
  xiewuyou_4: `Xie Wuyou in the Shadow Hall archive at Cloudpeak on a clear night with every window open to the moon: tall shelves of ledgers and scrolls run away into the dark, and every page left open on the reading desks shines silver with moon-ink, so the whole archive glitters like frost. He stands in the central aisle in faded ministerial black with a crane-green inner robe, a thin scholar with very bright eyes, his obsidian fan half open in one hand and an open volume of the Ledger glowing on his other palm, turned towards the viewer with a courteous, slightly frightening smile. Behind him, a weiqi board with a game in progress sits on a side table. Moonlight falls in long shafts across the floor from the high windows at the top of the tall frame, and the eye goes from the glowing page to his smile. Palette of ink black, moon-silver and crane green with a gleam of obsidian; mood elegant, secret and dangerous. ${STYLE}`,
  xiewuyou_5: `The lore of the Ledger of Fortunate Men, painted as a vision: in the foreground Xie Wuyou kneels at a low desk in a moonlit courtyard with an old blank page before him that shines silver under the moon. Rising from the page like ink smoke and filling the upper two thirds of the tall frame is the story it holds, two centuries old, painted in fading grey-gold ink: a radiant young man in fine robes borne upwards on a golden cloud, crowds bowing beneath him, and below him, small and falling, a grey-bearded minister thrown from a rearing horse on a mountain road, his hat flying. Thin gold threads run from the clouds down to the youth's wrists like a puppet's strings. Xie's face below is still and intent, his fan closed on the desk. The eye goes from the glowing page up the smoke to the lucky youth, then down to the falling minister. Palette of moon-silver, ink grey and faded heavenly gold; mood eerie, scholarly and accusing. ${STYLE}`,
  xiewuyou_6: `Xie Wuyou's study at Cloudpeak, late morning, after a test that failed: the elegant scholar sits on the floor among the wreck of his own scheme, forged letters with their seals, a cracked cabinet door hanging open with a single cup inside, a scattered weiqi board, and he is laughing helplessly with his head thrown back, eyes wet, a short note held up in one hand, its writing only soft marks. His obsidian fan lies open and abandoned on the floor beside him. In the doorway, peeking in, Ye Wan'er, a beautiful enchantress in rich layered robes, has one eyebrow raised as if checking whether he has died. Sunlight from a lattice window falls across the scene from the top of the tall frame, and the eye goes from the note in his hand to his laughing face. Palette of warm gold light, crane green, ink black and soft rose; mood delighted, absurd and warm. ${STYLE}`,
  xiewuyou_7: `Cloudpeak's gate courtyard at dusk: imperial censors in black-and-red official robes with tall hats, and their armed escort, are trapped inside a vast glowing weiqi grid that has fallen over the whole courtyard like a net of light. Huge stones of black and white light hang in the air at the grid's crossings and drop into place around the officials, hemming them in; they turn in circles, swords drawn, unable to find a way out. Xie Wuyou stands on the gate steps above them in faded black robes, his obsidian fan open and raised, its ribs trailing threads of light down to the grid, his face serene and smiling. On the steps beside him, a step lower, a grizzled old guard captain with a wine gourd at his hip, Han Feng, watches with folded arms. The grid of light fills the bottom and middle of the tall frame, the gate roof and violet sky the top, and the eye goes from the fan down the threads into the trap. Palette of dusk violet, ink black, white and pale gold light; mood clever, commanding and quietly amused. ${STYLE}`,

  // ------------------------------------------------------------------------------------------------ Chi Lian
  chilian_5: `The Crimson Steam Throne seen from the water, as a petitioner sees it: in the foreground the viewer stands knee-deep in a vast red hot spring, and a line of rival sect masters in stiff silks wades ahead, sweating, holding their hems up. At the far end, raised on a throne of red lotus-stone in the heart of the spring, Chi Lian lounges in crimson robes with one bare leg draped over the stone rim, a wine cup tilted in her hand, looking down the length of the hall at you with an amused, imperious smile that has outlived empires. Crimson Guard in red lacquered armour stand on stone islands on either side, small lotus flames float on the water's surface, and cinnabar veins glow faintly red under the water. Columns of steam rise to a palace roof open to the night, through which the long red scar in the sky is a faint glow at the very top of the frame. The eye travels down the wading line to her face. Palette of crimson, black, rose steam and cinnabar glow; mood regal, decadent and dangerous. ${STYLE}`,
  chilian_6: `The legend of the Chi line, thirty thousand years ago, painted as a myth: Matriarch Chi Yue, a towering woman in streaming crimson robes with black hair whipping like a banner, stands on the highest red peak of a young, wild Gorge and tears the sky open with her two bare hands. The heavens rip apart above her like silk, a jagged wound of red light and darkness pouring open across the whole upper half of the tall frame, stars spilling through, and lightning and fleeing celestial figures scatter at its edges. Far below, at the bottom of the frame, tiny villagers at the hot springs cover their eyes, and one small child points straight up. The eye goes from the child's pointing hand up to the woman and into the wound. Palette of blood red, black, storm violet and starlight; mood mythic, terrible and magnificent. ${STYLE}`,
  chilian_7: `Mutiny in the Crimson Gorge: in her throne-spring Chi Lian rises standing on her red lotus-stone throne, crimson robes and black hair blown upwards, both arms flung wide, and the whole spring answers her, erupting in towering columns of red steam and blooming crimson lotus flames on the water. Around the spring a crowd of her own guards in red lacquered armour, their faces dazed and pink under a haze of peach blossom charm, are hurled back off their feet by the blast, spears flying; the drifting peach petals that hang in the air ignite and burn to ash in the heat. Her face is fierce and gleeful. The columns of steam rise into the top of the tall frame, the scattered guards fill the bottom, and the eye goes straight to her, the still point at the centre. Palette of crimson, ember orange, black and dying peach pink; mood explosive, fierce and commanding. ${STYLE}`,
  chilian_8: `The deepest spring in the Crimson Gorge has cracked open in the night: a long glowing fissure splits the red lotus-stones, and from it a column of steam rises and takes the shape of an immense old woman's face and reaching hands, Chi Yue or something wearing her, leaning down out of the steam and beckoning. Below it, small against the vast steam figure, Chi Lian stands at the edge of the crack in crimson robes, steam curling round her bare ankles, her chin raised and her back perfectly straight, answering; her hands are clasped behind her back, and only the viewer, standing behind her, can see that they are shaking. Broken Tribunal enforcers in white lie on the stones around. The steam face fills the upper half of the tall frame, and the eye goes from it down to her trembling hands. Palette of red glow, ghostly white steam, black and crimson; mood eerie, defiant and secretly afraid. ${STYLE}`,
  chilian_9: `Chi Lian crossing her throne-spring towards the viewer at the moment before her first kiss: waist-deep in steaming red water, wading straight at you with the water parting around her, her crimson robe soaked and clinging to her, slipping from one bare shoulder and plunging open at the breast, its slit skirt floating wide on the water, wet black hair streaming down her back. Both her wet hands are lifting towards your face, nails painted crimson, and her eyes are fierce, hungry and furious with herself, lips parted, like a queen declaring war. Behind her the red lotus-stone throne stands empty in the steam, its wine cup still on the rim, and the terraced lantern-lit springs of the Gorge climb into the night at the top of the tall frame. Steam curls between her and the viewer. The eye goes straight to her face and her reaching hands. Palette of crimson, black, rose steam and wet gold lamplight; mood charged, bold and breathless. ${STYLE} ${KISS_LIMITS}`,
  chilian_10: `The deepest spring in the Crimson Gorge on her first night, the steam so thick the lanterns are only red smudges: Chi Lian, close to the viewer, sits high on a submerged ledge with the water only at her hips, her crimson robe floating loose and open behind her on the water. She wears a bustier of wet crimson silk slicked to her body, its cups shaped as gold-embroidered lotus petals, laced down the front with gold cord over a narrow line of bare skin, and gold chains hung low on her hips beaded with water; her shoulders and arms glow wet, her hair half up and coming down. She holds the end of a crimson silk ribbon between her teeth and draws a knot tight around a man's wrist that enters the frame from its lower edge, a hint and nothing more. Her eyes look up at the viewer over the ribbon, commanding and wicked: don't you dare look away. The red-blurred lanterns and the steam fill the top of the tall frame. The eye goes from her eyes to the ribbon in her teeth. Palette of crimson, deep rose, black and wet gold; mood dominant, playful and sensual. ${STYLE} ${INTIMATE_LIMITS}`,
  chilian_11: `The throne hall of the Crimson Gorge at night, the court dismissed, every lamp turned low and red: Chi Lian lies sideways across her throne of red lotus-stone, her back against one arm and her long legs draped over the other, a sheer crimson lotus-silk robe hanging open off her arms and spilling down the stone behind her. Beneath it she wears a bodysuit of black lace plunging to her waist, gold filigree lotus appliqués over her breasts, an oval cut-out at the waist framed by a gold chain belt, cut high on the hips; sheer crimson thigh-high stockings held by gold lotus garter clasps sheathe her draped legs, small gold bells hang at her ankles, and a little gold lotus crown sits in her loose black hair. One hand holds a wine cup; the other crooks a single finger at the viewer. Her smile is slow and wicked, her eyes hooded. Steam rises from the empty spring that surrounds the throne, red lamplight glints on the water, and the long dark hall falls away behind her into shadow. The throne and her body fill the middle of the tall frame, the steaming water the bottom, the shadowed roof and a sliver of the red sky-scar the top. Palette of deep crimson, black, lamp gold and pale skin; mood imperious, decadent and inviting. ${STYLE} ${INTIMATE_LIMITS}`,
  chilian_12: `Winter at Cloudpeak, night, the red-stone hot spring behind the Inner Pavilion: snow is falling thickly on the dark mountain and the snow-laden pines, and Chi Lian reclines on the spring's sloping stone edge with the steaming red-tinted water lapping only at her hips, arms spread along the stone rim, one long bare leg resting over the rim in the snow. She wears a dudou of wet crimson silk clinging to her, tied by gold cords at her neck and across her bare back, a gold flame-lotus embroidered over her breasts, its hem floating on the water over a sheer red skirt split to the hip; a gold body chain runs from a collar at her throat down her front and round her waist, snowflakes caught on its links. Snowflakes settle on her black hair and melt on her shoulders, and steam rises from her skin. She looks at the viewer and crooks one finger, unhurried, amused, refusing to be moved by the cold. A cup of warmed crimson wine sits on the rim beside her, half buried in snow. The falling snow and dark pines fill the top of the tall frame, the steam and her figure the middle, the snowy rim and the wine cup the bottom. Palette of white snow, black pine, crimson water and warm skin; mood defiant, playful and sensual. ${STYLE} ${INTIMATE_LIMITS}`,
  chilian_13: `Night in the Truth Spring at the heart of the Crimson Gorge, the oath sworn and the six sects' envoys fled: Chi Lian stands alone on the shallow step of a still, steaming pool, the water only at her knees, her heavy wedding robes left on the rocks behind her. She wears a bridal under-robe of sheer red gauze, open and slipped to her elbows, over a red lace bodice cut in a deep plunge to her waist and edged with gold-thread flames, so that a crimson lotus freshly painted in cinnabar on the skin over her heart, just below her collarbone, shows bare between its edges; a sheer red silk skirt slit to both hips falls about her legs, a gold lotus crown sits in her hair, and her long black hair falls down her back. She holds out a fine brush wet with cinnabar towards the viewer and tilts her chin up, offering her throat and her heart to be painted in turn, her eyes steady and smouldering. A small dish of ground cinnabar rests on the stone rim beside her. The water around her is perfectly calm, not a ripple, while a red column of steam rises behind her into the night towards the faint red scar across the sky at the top of the tall frame. The eye goes from the painted lotus to the offered brush and up to her eyes. Palette of cinnabar red, black, steam white and warm skin; mood solemn, sensual and binding. ${STYLE} ${INTIMATE_LIMITS}`,

  // ------------------------------------------------------------------------------------------------ Zhao Linyu
  zhaolinyu_4: `Zhao Linyu at night in the great hall of the Golden Vault in the Jade Metropolis, restored to its glory: towering lacquered shelves crowded with treasures, jade, bronze, porcelain, gold, rise into the dark on every side, and spirit coins of soft gold light drift through the air like slow fireflies. She walks the central aisle in gold-thread embroidered silk with a single lamp in one hand and her golden abacus on her hip, a jeweller's loupe pushed up into her pinned hair, turned towards the viewer with a brisk, appraising, faintly amused look, as if pricing you. Behind her at the far end of the aisle, a small plain desk with a closed ledger stands under a high dark window, the desk she sat at alone at nineteen. The shelves climb into gold-lit shadow at the top of the tall frame, and the eye goes from her lamp to her face and down the aisle to the little desk. Palette of gold, cinnabar, ink black and lamp amber; mood rich, proud and quietly haunted. ${STYLE}`,
  zhaolinyu_5: `Auction night at the Moon-Pearl Auction in the Jade Metropolis: a grand hall of tiers and lanterns packed with rich guests, and on the lit stage below a ragged young man, Fang Yi, kneels over a cracked inkstone he has just split in two, staring at a small slip of paper in his hand, its writing only soft marks, while the whole hall laughs. Above, in a private box draped in gold silk, Zhao Linyu has risen to her feet in gold-thread embroidered silk and bows to him with perfect, ruinous courtesy, her abacus at her hip, her face composed and her eyes dancing. The tiers of laughing faces and red lanterns fill the middle of the tall frame, her gilded box the top, the stage and the split inkstone the bottom, and the eye travels from her bow down to the slip in his hand. Palette of gold, crimson lacquer, pearl white and lantern amber; mood triumphant, wicked and witty. ${STYLE}`,
  zhaolinyu_6: `Dawn in the Jade Metropolis, the steps of the Golden Vault: a furious crowd of creditors waving notes and ledgers, with magistrates in grey official robes among them, surges up towards the great lacquered doors. Zhao Linyu stands alone on the top step before the doors in gold-thread silk, her golden abacus raised high in one hand, and around her erupts the Rain of Ten-Thousand Spirit Coins, a whirling golden storm of glowing coins that forms a shining wall between her and the crowd, pushing them back. Her face is fierce and set, hair coming loose. Far down the street behind the crowd, at the bottom of the tall frame, a convoy of gold-bannered carts led by a tall plain spearman in road leathers rolls into view through the dawn mist. The coin storm fills the middle of the frame, the doors and the Vault's tiered roof rise into a pale gold sky above, and the eye goes from her raised abacus to the convoy coming. Palette of gold, cinnabar, slate grey and dawn rose; mood defiant, desperate and turning. ${STYLE}`,
  zhaolinyu_7: `The lore behind the Golden Vault's ruin, painted as a parable: a humble market stall on Old Bowl Lane long ago, where a kind middle-aged merchant in plain robes, her father, weighs a cracked clay cup on a pair of honest brass scales while a smiling young man in fine clothes holds out a single copper. The scales hang perfectly level; but from the clouds above, filling the upper half of the tall frame, an immense ghostly golden thumb reaches down from Heaven and presses unseen on the far pan, and golden light already leaks from the cup's cracks. Behind the young man, a faint dreamlike vision rises of the same cup set on a palace altar and crowds bowing. At the bottom of the frame, a small girl of about four sits beside the stall stamping a toy seal into the dust. The eye goes from the copper to the cup, up to the golden thumb, and down to the child. Palette of earthen clay, brass, heavenly gold and soft market grey; mood quiet, uncanny and tragic. ${STYLE}`,
  zhaolinyu_8: `The roof of the Golden Vault at night after the Moon-Pearl Auction, the Metropolis lanterns spread out far below like spilled coins: Zhao Linyu leans back against the carved balustrade, flushed, just drawn back from a kiss, her lip rouge smudged, her gold-thread collar knocked askew and open over one bare shoulder, the silk clinging at her waist, and a pearl string fallen loose. With one finger she flicks a single bead across the golden abacus at her hip, and she looks at the viewer under her lashes with a satisfied, dangerous little smile: the first instalment. Her other hand is still hooked as if in a collar just released. A gold moon hangs over the curved rooftops and pagodas of the city at the top of the tall frame, and the lantern-lit streets fill the bottom. The eye goes from the bead under her finger to her smudged smile. Palette of gold, night blue, cinnabar and pearl; mood flushed, wry and charged. ${STYLE} ${KISS_LIMITS}`,
  zhaolinyu_9: `The private vault of the Golden Vault late at night, empty but for a cushioned dais and a scatter of lamps: most of the lamps are already out, trailing thin smoke, and Zhao Linyu kneels on the dais beside the last one, leaning to blow it out, and pausing. Her gown of gold thread has slipped off and pools around her knees on the dais; beneath it she wears a corset of gold filigree mesh over black silk, worked like a vault's lattice window, with a tiny gold padlock at the point of its low neckline, high-cut black silk briefs under a fringe of old square-holed gold coins that chime at her hips, a little gold key on a chain at her waist, sheer black stockings with jade clasps and jade earrings swinging. Her long hair is loosed, gold pins scattered across the cushions, an unstruck gavel lying on its side. In the last lamp's glow her bare shoulders and the gold mesh shine, and she looks at the viewer over the flame, lips pursed for the breath, eyes amused and soft. The dark vault and its smoking lamps fill the top of the tall frame, the dais and scattered pins the bottom, and the eye goes from the flame to her eyes. Palette of gold, black, amber and warm skin; mood intimate, playful and luxurious. ${STYLE} ${INTIMATE_LIMITS}`,
  zhaolinyu_10: `A later night in Zhao Linyu's rooms at Cloudpeak: she lies on her front on top of a bed of gold and cream silk in a teddy of cream silk shot with gold, its back cut away in a deep scoop to her waist, its plunging front closed by a row of tiny gold beads like an abacus rod, its legs cut high on the hips, with gold-lace thigh-high stockings seamed up the back on the calves she has raised behind her, her shoulders and back in warm lamplight, a ledger open on the pillow before her and a fine brush in her hand. The ledger's pages are filled not with figures but with tiny ink marks like kisses, only soft smudges; abacus beads, pearls and gold hairpins are scattered on the sheets. She has just looked up from her audit at the viewer, brush raised, one eyebrow lifted, a lazy demanding smile: payment is due. A lamp on the bedside and a window of night-blue mountain lanterns behind fill the top of the tall frame, the ledger and her hands the centre. Palette of gold, cream, cinnabar and lamp amber against deep blue; mood teasing, warm and intimate. ${STYLE} ${INTIMATE_LIMITS}`,
  zhaolinyu_11: `Zhao Linyu in a deep lacquered bath in her rooms, night, lamplit: the steaming water strewn with floating flakes of gold leaf, she kneels up in it with the water only at her hips and leans her bare arms on the rim, wet hair pinned up with strands falling down her neck, in a slip of gold silk so thin and so wet it clings like a second skin, its edges trimmed with seed pearls, its bodice embroidered densely with gold peonies over her breasts, its back open to the waist; her long rope of pearls is looped twice round her throat and falls down her bare back and over the rim into the water. She holds a jeweller's loupe up to one eye and appraises the viewer through it with a slow, wicked smile, as if inspecting a lot she has already decided to buy. A golden abacus and a small cup of wine stand on a stool beside the bath, and painted screens of gold peonies stand behind her in the steam. The screens and lamplight fill the top of the tall frame, her face and the loupe the centre, the gold-flecked water the bottom. Palette of gold, pearl, cinnabar and warm steam; mood luxurious, playful and sensual. ${STYLE} ${INTIMATE_LIMITS}`,
  zhaolinyu_12: `Zhao Linyu on her wedding night in the bridal chamber, a single lamp burning: she sits on a red-and-gold cushioned dais at the foot of the bridal bed like a lot on an auction stand, her red wedding robes embroidered with gold fallen open and slid down to her elbows, and beneath them a bridal set worth the bidding: a corset of red silk brocaded with gold coins and a phoenix, fastened down the front by a row of small gold clasps shaped like abacus beads, red lace briefs under a girdle of gold chain from which a single jade key hangs at her hip, sheer red stockings held by gold garters on her crossed legs, and jade earrings swinging; her phoenix headdress is set aside beside her golden abacus and the old family ledger, open at its last page. With one hand she draws the last gold pin from her hair so it begins to fall across her bare shoulders; in the other she holds the end of a red wedding sash, pulled taut out of the frame towards the viewer, drawing you in. Her eyes are on yours, soft and certain, every figure gone from them. Red curtains, gold thread and lamplight fill the top of the tall frame, the dais and the ledger the bottom. Palette of red, gold, amber and warm skin; mood the vow made flesh, tender and possessive. ${STYLE} ${INTIMATE_LIMITS}`,
};
