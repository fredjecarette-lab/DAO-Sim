// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 7: Mei Ying, Shu Yao, Yan Luo, Empress Ye Mo, Shen Yi.
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";
import type { BookPlateSpec, PlatePrompts } from "./types";

const STYLE =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, tall 9:16 full-screen portrait, no text or lettering in the image.";

export const MORE_7: Record<string, BookPlateSpec[]> = {
  meiying: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Nine Tails, One Shadow",
      caption:
        "Every mirror at the Abyss court showed a different woman, and only her shadow ever told the truth, to anyone who thought to look down.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "action",
      title: "Fox-Fire Velvet Dream",
      caption:
        "The hunters Cardinal Yin had paid ran from a garden that was not there, and not one of them, asked afterwards, could say what had been chasing him.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "lore",
      title: "The Elixir of Stolen Centuries",
      caption:
        "Every cup Patriarch Cang drank had been distilled from a fox's stolen tails, and in two hundred years he had never once asked whose.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:5",
      kind: "story",
      title: "The Whole Valley Gasped",
      caption:
        "Farmers three valleys away stopped on the road home to watch the sky tell a fox's life, and every one of them knew it was a trick, and gasped anyway.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "The Petals She Never Used",
      caption:
        "The petals she had planned hung in the air a moment longer, forgotten, and went out one by one while she was dragging you back for another.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "The Last Glamour Falls",
      caption:
        "The glamour came away from her like a gown, a thread at a time, and she made you watch every thread, because no one had seen what lay beneath it in two hundred years.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Every Mirror Sees Her",
      caption:
        "In the bath she let every mirror in the pavilion look at her at once, and asked you which reflection was the real one, and laughed when you would not look at any of them.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Twelve Foxes, One Bed",
      caption:
        "You reached for the real one, as you always did, and the other eleven went out in a huff of violet sparks, and she sulked for very nearly a whole breath.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Never Let Go of It",
      caption:
        "She laid her one true tail across your palm again that night, in private this time, and in the morning your hand had still not let go.",
    },
  ],

  shuyao: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Keeper of the Soul-Lanterns",
      caption:
        "For four hundred years she had kept the Abyss's dead in silver light, and every one of them knew her name, though she had very nearly forgotten it herself.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "action",
      title: "Soul-Veil Eclipse",
      caption:
        "The Cardinal's hired men had brought torches to hold the rite by, and she put out every one of them with a single breath.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "lore",
      title: "Called Away to Destiny",
      caption:
        "On the night of his wedding a cave opened in the mountain for Wei Chenzhou alone, with a master waiting in it, and Heaven never once troubled to tell the bride.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:4",
      kind: "story",
      title: "A Road of Rising Lights",
      caption:
        "All the way down the lowest road the dead read their letters and rose, until the dark above you was as full of small lights as a festival night.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "They Burned Gold",
      caption:
        "She touched her own mouth as though it belonged to someone else, and asked, perfectly politely, whether you had seen what the lanterns did.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "The Bell Rang Once",
      caption:
        "The frost on her window had melted by morning, and she sat looking at the drops for a long time and would not say why she was smiling.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Her Own Knots",
      caption:
        "The second time she undid her own knots, one by one and very correctly, and asked the lanterns herself whether they would mind going out.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Four Hundred Years Cold",
      caption:
        "She had not felt hot water in four hundred years, and she stayed in it until the lanterns guttered, and called you back twice to tell you so.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Feet on the Floor",
      caption:
        "Her bare feet touched the floor of the bridal chamber and stayed there, and she showed you, very gravely, as though it were part of the vow.",
    },
  ],

  yanluo: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Headsman of the Abyss",
      caption:
        "In the Velvet Abyss they said the headsman never swung until he had read the whole file, and that he read very slowly.",
    },
    {
      n: 5,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Half a Sword",
      caption:
        "The hero swung exactly where the Script had promised, and the red blade was already waiting there, and not one drop fell on the palace steps.",
    },
    {
      n: 6,
      part: 2,
      after: "bond:3",
      kind: "lore",
      title: "Two Hundred Years of Verdicts",
      caption:
        "Every verdict in the ledger stood in the same precise hand, and eleven of them carried a small red mark that he had never shown anyone until that night.",
    },
    {
      n: 7,
      part: 4,
      after: "bond:5",
      kind: "story",
      title: "Madam Qiu's Second Cup",
      caption:
        "For eighty years Madam Qiu had set a second cup for the headsman and cleared it away untouched, and that evening she did not have to.",
    },
  ],

  yemo: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Beneath the Empty Cages",
      caption:
        "Twelve empty cages hung above her throne for twelve hundred years, and she never had them taken down, so that she could watch which of her guests looked up.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Abyssal Velvet Decree",
      caption:
        "At the first light she lifted one finger, and the chains she had chosen fell from her like a shawl she had grown bored of.",
    },
    {
      n: 7,
      part: 2,
      after: "court:2",
      kind: "story",
      title: "Eleven at the Bath Door",
      caption:
        "Eleven ministers knelt outside her bath all morning while she decided, petal by petal, which of them were worth more alive, and the answer was all of them, which frightened them far more.",
    },
    {
      n: 8,
      part: 5,
      after: "dream:1",
      kind: "lore",
      title: "The Gates of the Abyss",
      caption:
        "Every gate of her city was named for the way people had been dragged through it, and she had come in by the first of them, in a cage labelled like wine.",
    },
    {
      n: 9,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "The Second Mark",
      caption:
        "She marked the tablet before she had quite finished breathing, and her hand, you noticed, was not entirely steady on the stylus.",
    },
    {
      n: 10,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "A Hundred Clasps",
      caption:
        "There were a hundred clasps down the back of that gown, and she counted every one of them aloud as it came undone, slowly, as commanded.",
    },
    {
      n: 11,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "A Terrible Chair",
      caption:
        "It was, she had always said, a terrible chair, and that night, with the hall empty and the doors barred, she set out to prove it could be improved.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "The Highest Balcony",
      caption:
        "She liked the high balcony best because the whole city lay beneath it, and not one soul in the whole city could see up.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Kneeling in Private",
      caption:
        "She had tied the black ribbon at your waist before the whole sect, and that night she untied it herself, and kept it, and made you earn it back.",
    },
  ],

  shenyi: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Cleanest Sword-Jade",
      caption:
        "They called her the cleanest sword-jade of the Upper Heavens, and she had never once been allowed to wonder what she was being kept clean of.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:1",
      kind: "lore",
      title: "Marked Black",
      caption:
        "The Script had marked Li Dahe black for no reason anyone ever wrote down, and the thread that ran from his wrist ran, for six years, to her sword hand.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:2",
      kind: "action",
      title: "Heaven-Splitting Starlight",
      caption:
        "The archive's wards had been set to stop a thief, and no one in the Citadel had ever imagined that the thief would be its purest blade.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:3",
      kind: "story",
      title: "The Sword That Asks",
      caption:
        "The first thing she taught Li Dahe's son was to stop his blade a finger's width short and ask, and she made him practise it a thousand times before he struck anything at all.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "A Lapse, Withdrawn",
      caption:
        "She stood in the rain a long while after she had fled, staring at her own hands, and it was an hour before she came back for her sword and would not meet your eye.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Every Single Ribbon",
      caption:
        "She made you undo each ribbon yourself, and named it as it fell, as though entering it into evidence.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Item Two, Ticked",
      caption:
        "She kept the list of forty-one forbidden things under her pillow, and that morning, with great formality and a very small smile, she ticked item two.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "A Form for One",
      caption:
        "She danced you the third form by starlight with her hair down, which the Pavilion forbade, and her robe barely tied, which the Pavilion had never thought to forbid.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Red, At Last",
      caption:
        "For twenty-five years the Pavilion had forbidden her the colour, and on her wedding night she wore nothing else, and tied her one red ribbon round your wrist instead of hers.",
    },
  ],
};

export const MORE_PROMPTS_7: PlatePrompts = {
  // ---------------------------------------------------------------- Mei Ying
  meiying_4: `Mei Ying at the height of her art at the Velvet Abyss court, long before she came to Cloudpeak: a nine-hundred-year-old fox demoness who looks twenty-four, reclining on a crescent of violet velvet in a hall walled entirely with tall black-glass and bronze mirrors. All nine of her fox tails fan behind her like a peacock's train of violet fire, eight of them illusions that glow at their edges and break into sparks at the tips. Every mirror around her shows a different woman, a courtesan, a saint in white, a severe empress, a laughing girl, each wearing her face with a different smile, while she herself, in loose violet silk with an orchid behind her ear, looks straight out at the viewer, amused and challenging. On the polished obsidian floor below her, lit by one low lantern, her true shadow falls long, and it has only one tail. Palette of deep violet, black glass and silver with fox-fire glow and one warm lantern; the mood is dazzling, wicked and secretly lonely. Tall 9:16 composition: the ring of mirrors and their many faces rise through the top third, she lounges in the bright centre with her blazing tails, and the floor with its single-tailed shadow fills the bottom, where the eye finally lands. ${STYLE}`,
  meiying_5: `Mei Ying unleashing her signature art, the Fox-Fire Velvet Dream, on the Abyss road at night, against the hunters Cardinal Yin paid to stage her rescue. The rocky road through violet mist has become, for the hunters only, a dream-garden: plum trees blooming out of the stones, petals of violet fox-fire whirling like a blizzard, and great foxes of pale flame the size of horses bounding between the trunks. Five rough hunters in leather and furs flee in every direction, nets and torches dropped, one swinging his blade at a fox that is not there, another on his knees staring at something only he can see. Mei Ying walks barefoot down the middle of the road through all of it, unhurried, violet silk streaming, nine tails blazing above her like a crown of fire, one hand raised with the fingers curled as if conducting, her face cool and merciless and beautiful. Palette of midnight blue mist, violet and magenta fox-fire, pale petals and the hunters' dying orange torches. Tall 9:16 composition: the blazing tails and storm of petals fill the top, she strides toward the viewer in the centre, the scattering hunters and dropped torches fill the bottom corners, the eye held on her calm face in the eye of the storm. ${STYLE}`,
  meiying_6: `A lore painting of the secret behind Patriarch Cang's long life, in a hidden reliquary high in the Upper Citadel above the clouds. In a cold white-jade chamber, eight long fox tails, pale silver-violet and glowing faintly like moonlight, hang suspended behind a tall wall of crystal, and thin threads of shining silver are being drawn from them through the glass into an alchemical vessel of white gold below. In the foreground an ancient patriarch in white and gold Tribunal robes sits on a cloud-carved chair lifting a jade cup of that pale elixir, and in the surface of the cup his reflection is a younger man's face. In the crystal wall, faint as breath on glass, the ghost of a young Mei Ying with nine real tails is reflected, looking at him. Palette of icy white jade, clinical gold and the tails' moonlit violet; the mood is cold, quiet horror and theft. Tall 9:16 composition: the eight hanging tails dominate the top two-thirds like pale banners, the drawn threads lead down to the vessel in the middle, the patriarch and his cup sit small in the lower foreground, so the eye travels from the stolen tails down the threads to his drinking mouth. ${STYLE}`,
  meiying_7: `The finale of Mei Ying's fox-fire theatre, seen from the valley below Cloudpeak at night: her play has grown too big for the hall and fills the whole sky over the mountain. Across the stars burns an immense illusion in violet and silver fire: a fox warren aflame, a small fox running, a court of masks, a man at a gate, and above them nine colossal tails of light arched across the heavens, eight of them going dark one by one. On the curving roof of the Inner Pavilion, tiny against that sky, Mei Ying stands with both arms raised, plain violet robe whipping in the wind, her single real tail streaming behind her. In the lower foreground, on a dusty valley road, farmers with carts, a child on a father's shoulders and an old woman with a lantern have stopped to stare upward, mouths open, faces lit violet. Palette of deep night blue, violet and silver fire, warm lantern orange below. Tall 9:16 composition: the sky-story and the nine arching tails fill the upper two-thirds, the lit mountain and her tiny figure on the roof sit at the centre line, the gasping valley folk fill the bottom, the eye climbing from their faces to her raised arms. ${STYLE}`,
  meiying_8: `Mei Ying on the moon-viewing terrace at night, in the breath after her first real kiss, the one she did not plan. The elaborate scene she had prepared has just collapsed around her: fox-fire petals hang frozen in the air, half of them winking out into violet sparks, a scented wind dying in her loose silver hair. Every illusion has dropped; she stands as she truly is, one silver-violet tail, the faint scar along her jaw, her thin violet silk robe slipping off one bare shoulder, its sash loosened and its side slit falling open over one leg, pink to the tips of her ears, lips parted and slightly swollen, one hand pressed to her mouth in astonishment. Her other hand reaches out toward the viewer and has caught hold of a collar just out of frame, already pulling it back toward her, eyes wide and hungry and delighted. Full moon behind her in silver, violet petals, soft lantern gold on her skin; the mood is breathless, charged and caught off guard. Tall 9:16 composition: the moon and the dissolving petals fill the top, her face and reaching hand fill the centre close to the viewer, her slit robe and single curling tail fill the bottom, the eye fixed on her flushed, startled face. ${STYLE} ${KISS_LIMITS}`,
  meiying_9: `Mei Ying in her velvet chamber on her first night, lit by a single plain candle, in the instant her last glamour comes away. She sits on the edge of a low bed heaped with violet velvet, and the dazzling courtesan's gown of fox-fire she wore is unravelling from her like smoke, thread by thread, rising off her in drifting violet sparks; beneath it, for the first time in two hundred years, is what she truly chose to wear: a slip of lavender silk chiffon so sheer the candle glows through it, plunging to the sternum, slit to the hip on both sides, hung from her bare shoulders on two fine silver chains, with a narrow violet ribbon choker and a tiny silver fox-bell at her throat. Her single real tail, silver-violet and a little ragged at the tip, curls round behind her hip and trails across the velvet, hiding nothing, and the candle catches the old scar along her jaw, which she has turned toward the viewer on purpose. Her expression is frightened and defiant at once, chin lifted, eyes holding the viewer's: look properly. Palette of deep velvet violet and black with one small warm candle flame, the pale lavender of the slip and the cool sparks of the dissolving illusion. Tall 9:16 composition: the rising threads of the glamour drift up into the dark top half, she sits in the candlelit centre facing the viewer, the pooled velvet, her bare legs through the slits and her curled tail fill the bottom, the eye resting on the scar and her steady, nervous gaze. ${STYLE} ${INTIMATE_LIMITS}`,
  meiying_10: `Mei Ying at her deep lacquered tub in the middle of her mirror pavilion, every mirror uncovered at last. Steam curls through warm lamplight; violet plum petals float on the water; she kneels on the tub's broad step with the water only at her knees, her back to the viewer, in a bodysuit of wet-look violet silk that clings like paint, its back cut away entirely from the nape to the base of her spine and laced across the open skin with silver cord, its legs cut high on the hip; plum petals stick to her wet thighs, wet silver hair piled up and slipping loose down her bare back, her single silver-violet tail draped over the rim of the tub and dripping. She looks back over her shoulder at the viewer with a teasing, triumphant smile. All around the room a dozen tall mirrors reflect her from every angle through the steam, showing the plunging front of the bodysuit and its silver lacing at the sides, each reflection with one tail and one scar and no illusion anywhere. Palette of warm amber lamplight, violet petals and silk, black lacquer and the silver of the mirrors misted with steam; the mood is playful, proud and intimate. Tall 9:16 composition: the ring of steamy mirrors and their reflections fill the upper half, she and the tub sit in the lower middle, the dripping tail and scattered petals on the floor fill the bottom, the eye going from her over-the-shoulder glance to her many honest reflections. ${STYLE} ${INTIMATE_LIMITS}`,
  meiying_11: `Late at night in Mei Ying's velvet bed, years into her marriage, playing her oldest game, which one is me. In the foreground the real Mei Ying lies on her side on top of the violet covers, in the plainest thing in the room and the most alluring: a lilac lace teddy cut in a deep V to the navel and high on the hips, tied at the back of her neck in one silver ribbon bow, with sheer lavender thigh-high stockings, one of them rolled halfway down her calf; her own single tail curls along her bare thigh, the scar on her jaw shows, one finger curls toward the viewer in invitation and she wears a smug, waiting smile. Around and behind her, sitting and lounging along the bed curtains and the pillows, eleven illusory copies of her pose in ever more extravagant inventions, violet gauze, jewelled harnesses, feathered bustiers, each with a fan of false tails; the nearer ones are already crumbling into puffs of violet sparks as if the viewer has just chosen. Palette of plum, violet and black velvet, lilac lace, with silvery fox-fire glow and one warm lamp; the mood is teasing, abundant and fond. Tall 9:16 composition: the bed canopy and the crowd of dissolving illusions fill the top and sides, the real her lies in the warm lower centre closest to the viewer, the bed's edge, her stockinged legs and her trailing tail fill the bottom, so the eye passes over all the copies and settles on the plainest one. ${STYLE} ${INTIMATE_LIMITS}`,
  meiying_12: `Mei Ying on her wedding night in a chamber hung with red silk, red candles burning down in tall stands. She kneels on the red bed, her ceremonial robe of violet and silver slid down to her elbows and pooled behind her, over bridal lingerie she designed herself: a bustier of red lace laced down the front with violet ribbon in a row of small bows, a red silk garter belt with violet bows holding sheer red stockings, and a fine body chain of silver and gold that runs from her ribbon choker down over her belly to her hips, hung with tiny fox-bells. Her hair is loose, an orchid tucked behind one ear, no glamour at all: one tail, the scar along her jaw lit by candlelight. With both hands she offers her single real tail across her lap toward the viewer, the silver-violet fur laid over her open palms, and at the very edge of the frame a man's hand in a black-and-gold sleeve has just closed around it. Her expression is small, brave and fiercely tender, eyes on the viewer, the plainest face she owns. Palette of crimson silk and lace and candle gold with violet, silver and soft shadow; the mood is a vow made flesh. Tall 9:16 composition: red silk drapes and candle flames fill the top, she kneels in the centre facing the viewer, the offered tail and the hand at the edge sit in the lower foreground, the eye moving from her face down to the tail being taken. ${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Shu Yao
  shuyao_4: `Shu Yao in the great soul-lantern hall of the Velvet Abyss, in the centuries before she came to Cloudpeak: a vast dark cavern where a slow underground river carries thousands of silver soul-lanterns, rising and drifting through the air like a galaxy. She floats above the black water with her bare feet not quite touching it, a pale woman of twenty-six forever, in her faded old bridal veil and dark gossamer that spreads around her like smoke, a single silver bell at her wrist. She lifts one lantern up in both pale hands to read the name painted on it, and in the glow of the nearest lanterns the faint faces of the dead look toward her, patient and calm. Palette of deep indigo and black, cool silver and moonlit teal, the faded rose of the veil; the mood is hushed, eternal and quietly devoted. Tall 9:16 composition: the river of lanterns spirals up into the dark top of the cavern, she floats at the centre holding her lantern, the black water and its silver reflections fill the bottom, the eye drawn to her lifted face in the lantern light. ${STYLE}`,
  shuyao_5: `Shu Yao at the ghost altar in the Velvet Abyss at night, in the instant she unleashes her Soul-Veil Eclipse. Around a broken stone altar hung with red silk, hired men in Tribunal livery with torches and blades have been forcing a wedding rite on her; a young man in red wedding silks stands frozen mid-speech. Shu Yao has blown out her own lantern, and her dark gossamer veil has swept up and outward into a vast crescent of black eclipse overhead, a ring of thin silver fire around its rim, swallowing the light; every torch and red lantern around the altar is going out at once in streams of pale smoke, the hired men staggering blind, the groom tripping backwards over his own red silk. She stands perfectly still at the centre, feet off the ground, hair lifting, eyes calm and cold and faintly shining. Palette of black, blood red and torch orange dying into cold silver; the mood is quiet, absolute power. Tall 9:16 composition: the black eclipse and its silver rim fill the top, she floats at the centre above the altar, the stumbling men and guttering torches fill the bottom, the eye fixed on her still, unblinking face. ${STYLE}`,
  shuyao_6: `A lore painting of how Heaven took Shu Yao's groom, four hundred years ago, on their wedding night in the Velvet Abyss. In the lower foreground, seen from behind, a young bride in a red veil stands at a lantern-hung wedding altar holding a folded letter, waiting, the benches behind her still full of guests. From her veil a fine thread of red runs up and away into the night, tied to nothing. High on the dark mountainside above, a cave has split open in the rock, pouring golden light; a young swordsman of twenty-two in wedding red is walking into it, drawn by a single thick thread of gold that winds about his wrist, and inside the cave a white-bearded master sits waiting on a stone dais among floating scrolls and treasures. He does not look back. Palette of warm red lanterns below and cold, glorious gold above against blue-black night; the mood is fate quietly stealing a life. Tall 9:16 composition: the glowing cave and its golden thread fill the top third, the dark mountainside and the drifting red thread the middle, the waiting bride at the altar fills the bottom, so the eye drops from his golden destiny to her small, patient figure. ${STYLE}`,
  shuyao_7: `The lowest road of the Velvet Abyss, seen from high above, on the night Shu Yao carries her letters to the oldest dead. The road spirals down a vast black chasm, frost growing on the very air, and all along its turns stand ghosts in robes of forgotten centuries, soldiers, mothers, scholars, a child, each holding a small silver lantern-letter they have just read; one by one they are rising from the road as small warm lights, and the dark above is filling with them like a festival sky. Far down at the bottom, beside a broken stone altar, Shu Yao, small and silver in plain robes with her bell at her wrist, kneels on the frost before a young ghost bride whose veil is falling from her hands as she too begins to rise. Palette of black, frost blue and silver, with hundreds of rising lights in warm pale gold; the mood is release, sorrow and wonder. Tall 9:16 composition: the rising lights fill the top half, the spiral road and its waiting dead wind down through the middle, and the tiny kneeling pair glow at the bottom of the chasm, the eye following the lights down to them. ${STYLE}`,
  shuyao_8: `Shu Yao on the lantern bridge in the rain at night, in the breath after her first kiss, the one she asked permission for. She has just stepped back and floats a hand's width above the wet planks, her faded veil pushed back and beaded with rain, dark hair damp against her pale throat, her dark gossamer robe rain-soaked and clinging, its collar loosened and slipped to bare one cool shoulder, one cool hand pressed to her own lips as if they belonged to someone else. Every paper lantern along the bridge rail has flared warm gold for the first time, and the light falls on her face and shows the faintest rose of warmth in her cheeks. Her wide eyes are on the viewer, astonished and shy, a question in them. Palette of rain-dark blue and silver with a blaze of lantern gold reflected in the river below; the mood is startled tenderness. Tall 9:16 composition: the curve of the bridge and its golden lanterns climb through the top, she stands close to the viewer in the centre, rain streaking the dark, and the golden reflections ripple across the river at the bottom, the eye resting on her fingers at her lips. ${STYLE} ${KISS_LIMITS}`,
  shuyao_9: `Shu Yao's lantern-papered chamber deep in the night of her first night, lit only by moonlight and the dying embers of lanterns that have dimmed themselves. She lies back on top of pale sheets, her long black hair spread around her like spilled ink, her dark gossamer outer robe spread open beneath her like a shadow; she wears a slip-dress of smoke-grey chiffon sheer as breath, its plunging neckline edged in tiny seed pearls, its thin straps slipped off both shoulders, slit high up one thigh, with frost-pale lace at the hem, and no veil anywhere. One bare arm is raised toward the viewer, the single silver bell at her wrist caught mid-ring with a faint shimmer of sound in the air; her face, for the first time, is flushed, lips parted, eyes soft and half-closed. On the window behind her the frost that always gathers where she sleeps has begun to melt into running drops. Palette of moon silver, smoke grey, deep teal shadow and the last ember-rose of the lanterns, with warmth just rising in her skin; the mood is a ghost remembering warmth. Tall 9:16 composition: the melting frosted window and dimmed lanterns fill the top, her face and raised bell-wrist the centre close to the viewer, the spread hair, the slit chiffon and her bare leg the bottom, the eye going from the bell to her face. ${STYLE} ${INTIMATE_LIMITS}`,
  shuyao_10: `Shu Yao on a later night, sitting on the edge of her bed with her back half turned to the viewer, undoing the knots of her dark gossamer robe herself, carefully and very correctly. The robe has slid down to her elbows, and beneath it she wears a halter dudou of sheer lavender silk embroidered in silver thread with tiny soul-lanterns, tied only by two silver cords, one at the nape and one at the small of her back, leaving her whole back bare, with matching sheer lavender briefs over which strands of seed pearls are draped across her hips; her black hair is swept forward over one shoulder, and she looks back over the other shoulder at the viewer with a small, dry, entirely composed smile. Around the room the silver lanterns are all still lit, burning patiently, and she holds one hand up toward the nearest as if politely asking it to go out; the silver bell at her wrist catches the light. Palette of soft silver lantern glow, lavender silk, teal-black shadow and the pearl of her skin, with one note of warmth on her cheek; the mood is quiet, knowing intimacy. Tall 9:16 composition: the patient lit lanterns fill the top, she sits in the centre seen from behind and in profile, the pooled gossamer and the bed's edge fill the bottom, the eye going from the two silver cords on her bare back to her glance. ${STYLE} ${INTIMATE_LIMITS}`,
  shuyao_11: `Shu Yao at a deep cedar bath in a small room hung with lantern paper, on a rainy night, feeling hot water for the first time in four hundred years. Steam fills the room; rain streaks the lantern paper in silver. She sits on the tub's submerged step with the water lapping at her hips, in a bath shift of thin white silk soaked through and clinging to her waist and thighs, its bodice of dense moon-white lace, one strap slipped off her shoulder, a string of pearls wet against her collarbones; her wet black hair clings to her neck, and her pale skin has flushed rose at the throat and shoulders. One hand rests on the rim of the tub, the silver bell laid beside it, and she has just opened her eyes to look up at the viewer in pure astonishment and pleasure, as if to say, this is extraordinary. Palette of warm amber steam, cedar gold and lantern glow, wet white silk, against the cool silver rain; the mood is wonder and sensual comfort. Tall 9:16 composition: the rain-streaked lantern-paper walls and steam fill the top, her face and wet silk-clad body above the water the centre, the cedar tub and the bell on its rim the bottom, the eye resting on her flushed, wondering face. ${STYLE} ${INTIMATE_LIMITS}`,
  shuyao_12: `Shu Yao on the night of her second wedding, the one she arranged herself, in a bridal chamber lit only by silver lanterns: no red silk anywhere. She stands beside the bed, her wedding robe of silver-white gauze slid down off her shoulders to her elbows and trailing on the floor behind her, over a bridal corset of moon-white lace with fine silver boning and little pearl tassels at its edge, sheer white high-cut briefs, and a fine silver anklet on each bare ankle; she is drawing the last silver pins from her hair so that it falls dark down her back; there is no veil, for she burned it. She is looking down, with grave pride, at her own bare feet, set flat on the floorboards and staying there, and then up at the viewer, a small astonished smile, as if showing a vow kept. Through the round window behind her the whole sect's silver lanterns still drift over the lotus pond. Palette of silver, pearl and moon white with lantern gold and soft teal shadow; the mood is shy joy and arrival. Tall 9:16 composition: the window full of drifting lanterns fills the top, she stands in the centre in her white lace corset and trailing robe, her bare feet and anklets on the warm wooden floor fill the bottom, the eye travelling from her face down to her feet. ${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Yan Luo
  yanluo_4: `Yan Luo as the headsman of the Velvet Abyss: a lean, grave man who looks forty, in grey-black robes, standing at the top of a long flight of obsidian steps in the execution court of Empress Ye Mo's palace. The long blood-red blade, unwrapped, rests point-down on the step before him with both his hands folded on its pommel, and an iron-bound ledger hangs on a chain at his hip, a brush tucked through its strap. Behind him rises a plain heavy door in the black-glass wall, the Headsman's Gate, and violet mist drifts across the steps; below, a line of bound prisoners waits in silence, and he is looking down at the first of them with steady, reading eyes. Palette of obsidian, ash grey and violet mist, with the single deep red of the blade; the mood is patient, terrible fairness. Tall 9:16 composition: the gate and palace walls fill the top, he stands in the centre looking down the steps, the descending stair and the waiting prisoners fill the bottom, the eye fixed on his face and the red blade. ${STYLE}`,
  yanluo_5: `The palace steps of the Velvet Abyss on coup night, in the instant Ye Xuan's scripted killing stroke meets Yan Luo's red blade. Ye Xuan, a handsome young man in gold-trimmed black robes with a golden glow about him, has leapt down the steps swinging a gleaming sword; Yan Luo, in grey-black, has turned only half toward him and drawn the long blood-red blade in a single crescent of dark red light, the Ten-Deaths Shadow Guillotine, and the hero's sword is shearing cleanly in two, its upper half spinning away through the air. Around them the glowing talisman seals of a binding array on the steps are shattering like glass, and courtiers on the terraces above recoil. Not a drop of blood anywhere; Yan Luo's face is utterly calm. Palette of black glass, violet night and shards of gold talisman light cut by the dark red arc of the blade. Tall 9:16 composition: the palace terraces and the spinning half-sword fill the top, the clash of the two figures fills the centre, and the shattering array and the long steps fill the bottom, the eye drawn to the red arc meeting the gold. ${STYLE}`,
  yanluo_6: `A lore painting of Yan Luo's iron-bound ledger and what it holds, at his plain desk at Cloudpeak late at night. The great ledger lies open under one lamp, and from its pages rises a tall column of faint pale figures like incense smoke, the people he judged across two hundred years, each with a line of brush marks at their feet: the guilty dim and grey, and among them eleven figures outlined in a thin red glow. At the very bottom, nearest the first page, stands the smoky figure of a humble salt-seller with a carrying pole. Yan Luo sits before the open book in shirt sleeves, the red blade on its stand behind him, looking up at the eleven red figures without flinching, his brush laid down. Palette of lamp amber and deep shadow, pale smoke-grey ghosts and eleven thin threads of red; the mood is a man facing his own accounts. Tall 9:16 composition: the column of figures rises through the top two-thirds, the lamp, the ledger and his upturned face sit in the lit lower middle, the desk and the blade's stand the bottom, the eye moving from his face up to the red-marked eleven. ${STYLE} The ledger shows only unreadable brush marks.`,
  yanluo_7: `A small tea-house in a lantern-lit lane of the Velvet Abyss on a misty evening in the sworn years. Yan Luo stands on the step in his best grey-black robe, freshly brushed, without his sword for once, holding a small wrapped parcel of sweets in both hands a little too formally, like a man presenting evidence. In the doorway Madam Qiu, a plump grey-haired woman in a plain apron, has stopped with a teapot in her hand and her mouth open, and behind her on a low table two cups have been set out; several regulars at the window have turned to stare at the headsman. Warm golden light spills from the tea-house onto him and the wet cobbles. Palette of warm amber and red lanterns against cool violet mist; the mood is gentle, awkward, long-delayed kindness. Tall 9:16 composition: the hanging lanterns and the tea-house sign board (blank) fill the top, the lit doorway with Madam Qiu and the two cups the centre, Yan Luo on the step in the lower foreground in three-quarter view, the eye going from his parcel to her astonished face. ${STYLE}`,

  // ---------------------------------------------------------------- Empress Ye Mo
  yemo_5: `Empress Ye Mo on the obsidian throne of the Velvet Abyss, a demoness who looks in her mid-thirties and has ruled for twelve hundred years, languid and magnificent. She sits sideways with her chin on one hand, gilded nails, a tall crown of black gold and violet gems, her gown of obsidian silk spilling down the throne's steps like poured ink; a small ivory tablet lies on the armrest beside her, and black orchid incense curls up from braziers. High above her in the vaulted ceiling of black glass hang twelve gilded tribute cages, empty, swaying slightly, the oldest and smallest one directly over her head. Far below the throne, tiny courtiers prostrate themselves on the glittering floor, and she is looking past them all, straight out at the viewer, with lazy, measuring interest. Palette of obsidian, plum and violet with tarnished gold and the cold shine of black glass; the mood is opulent, dangerous majesty. Tall 9:16 composition: the twelve empty cages hang in the top third, she sits enthroned in the centre, the river of her gown and the kneeling court fill the bottom, so the eye rises from the court to her face and up to the cage above her. ${STYLE}`,
  yemo_6: `The hall of black glass at dawn after the false coup, in the instant Empress Ye Mo takes it all back with her Abyssal Velvet Decree. A void-crystal array hidden beneath the obsidian throne has just woken, and rings of violet-black light erupt across the glass floor, throwing the eleven traitor ministers' armed men to their knees and their blades skittering away. Ye Mo stands at the centre in a gown of black and violet, one gloved hand raised with a single finger lifted, and the fine silver chains she wore through the night are bursting apart from her wrists and throat into glittering fragments like a shawl falling away; her expression is serene and amused. Behind her, a frightened young man in ill-fitting imperial robes clutches the arms of the throne. Palette of violet-black void light, obsidian, silver shards and the first pale gold of dawn through high windows. Tall 9:16 composition: the throne and the terrified usurper fill the top, she stands in the radiant centre with the shattering chains, the kneeling soldiers and the rings of light spread across the bottom, the eye locked on her lifted finger. ${STYLE}`,
  yemo_7: `Empress Ye Mo in her black marble bath on the morning after the coup came apart, deciding the fate of eleven traitor ministers. She reclines in steaming water strewn with crimson Blood Orchid petals, bare shoulders and arms on the rim, hair pinned high with gold, a goblet of wine at her elbow; a kneeling handmaid holds up a gilded tray with a long scroll of names, and Ye Mo trails one gilded nail down it, petal-wet. Through a tall arch behind her, in the corridor beyond the steam, eleven ministers in rich robes kneel in a long sweating row with their foreheads on the floor. Her expression is idle, amused and perfectly in control. Palette of black marble, crimson petals, steam white and gold, with cold morning light in the corridor. Tall 9:16 composition: the arch and the kneeling row of ministers recede through the top, she reclines in the bath in the centre, the scattered petals and the tray of names fill the bottom, the eye moving from her nail on the scroll to the kneeling men. ${STYLE} The scroll shows only unreadable brush marks.`,
  yemo_8: `A lore painting of the Velvet Abyss and its gates, seen from Empress Ye Mo's high balcony at night. The city of black spires and violet lanterns spreads below in rising mist, and its great gates stand out in pools of light, each showing how people were brought through it: at the Tribute Gate a procession of gilded cages on poles; at the Exiles' Gate ragged figures driven in under whips; at the Gate of Chains a slaver's column linked by iron; at the Headsman's Gate, which is barely more than a door, a single grey-robed figure. Ye Mo stands at the balustrade in the foreground in dark silks with a wine cup, her back half to the viewer, looking down at the oldest gate, the one she came through in a cage. Palette of violet mist, black spires, cold gate-light in iron grey and tarnished gold; the mood is history, memory and resolve. Tall 9:16 composition: the city and its four lit gates fill the upper two-thirds like a map, the balustrade and her figure in the lower foreground, so the eye travels from her gaze down to the Tribute Gate. ${STYLE}`,
  yemo_9: `Empress Ye Mo in her private chambers, in the breath after her first kiss, at the table where the undecided game of chess still stands. She leans back in her carved chair, imperious and very slightly undone: lips parted, a strand of hair fallen from her crown, the neckline of her obsidian gown askew and slipped from one shoulder, its high side slit fallen open over a crossed leg in sheer black stocking. One gilded nail is still lifted toward the viewer, just where a chin was a moment ago, and her other hand has already found the small ivory tablet and a stylus to scratch a second mark, not quite steady. Her eyes on the viewer are amused, startled and newly interested. Palette of plum, black silk and ivory under low gold lamps with curling black orchid incense; the mood is charged, imperious surprise. Tall 9:16 composition: the lamps and smoke fill the top, her face and lifted nail the centre close to the viewer, the chessboard and the ivory tablet in her hand the bottom, the eye going from her nail to her mouth to the tablet. The tablet shows only small scratched marks. ${STYLE} ${KISS_LIMITS}`,
  yemo_10: `Empress Ye Mo on her first night with her lover, in her chamber of black glass with the great obsidian doors swung shut. She sits on the edge of the obsidian bed among black silk cushions, her back to the viewer, looking over her shoulder with a slow, commanding smile; her obsidian over-gown, fastened down the spine by a hundred tiny gold clasps, is undone and slid from her shoulders to her elbows, and beneath it she wears a corset of black lace and violet silk embroidered with black orchids, its back cut in a deep V to her waist and laced across the bare skin with fine gold chain instead of cord, a sheer black lace skirt panel at her hips, and black silk stockings with gold-clasped garters; long sheer black gloves reach above her elbows. Her hair is unpinned and her crown has been set down in the middle of the undecided chessboard on a table nearby. Black orchid incense coils through amber lamplight. Palette of black silk and lace, violet, gold clasps and chain, warm skin and violet shadow; the mood is unhurried, regal seduction: slowly. Tall 9:16 composition: the barred doors and incense smoke fill the top, her bare back with its gold-chain lacing and over-the-shoulder glance fill the centre, the cushions, her stockinged legs and the crown on the chessboard the bottom, the eye running down the line of the open gown. ${STYLE} ${INTIMATE_LIMITS}`,
  yemo_11: `The empty throne hall of the Velvet Abyss late at night, its doors barred, lit only by braziers and violet moonlight through high windows. Empress Ye Mo lounges sideways across the obsidian throne itself, now heaped with silk cushions; her robe of black-violet gauze has fallen from her shoulders behind her onto the cushions, and she wears a bodysuit of black silk mesh with opaque black silk panels over the bust and hips, cut away at both sides of the waist, with a jewelled harness of fine gold chain and violet gems crossing her collarbones, ribs and hips over it, and black silk thigh-high stockings with gold seams, one long leg draped across the armrest; her crown hangs from one gilded finger, her hair loose down the throne's back. With the other hand she beckons the viewer up the steps, a wicked, delighted smile on her face. The vast hall below her is empty, the tribute cages dark overhead. Palette of obsidian, black mesh, violet gems, gold and moon violet; the mood is playful, decadent and sovereign. Tall 9:16 composition: the dark vault and moonlit windows fill the top, she lounges on the throne in the centre, the long empty steps lead down to the bottom edge toward the viewer, so the eye climbs the steps to her beckoning hand. ${STYLE} ${INTIMATE_LIMITS}`,
  yemo_12: `Empress Ye Mo on her highest balcony over the Velvet Abyss on a warm night in the years of her marriage. She leans back against the carved obsidian balustrade, the night wind pulling her robe of black Abyss silk open and back off her shoulders so it streams behind her like a banner; beneath it she wears a long night-gown of black chiffon, sheer enough to show the line of her body against the city lights, slit to the hip on both sides so both bare legs show as the wind lifts it, its neckline plunging to the waist and held by a single gold clasp shaped like a black orchid; the black silk ribbon of her consort's vow is tied at her waist, a wine cup in one hand, hair unbound and blowing. Below her the whole city glitters in violet mist, every window lit and not one able to see up. Her eyes, half-lidded and fond, rest on the viewer; at the very edge of the frame a man's arm in a dark sleeve is around her waist, out of focus. Palette of deep violet night, black chiffon, gold city lights and her warm skin; the mood is lazy, secret, sovereign happiness. Tall 9:16 composition: the night sky and a high crescent moon fill the top, she leans against the balustrade in the centre, the glittering city drops away below at the bottom, the eye resting on her face with the whole city at her back. ${STYLE} ${INTIMATE_LIMITS}`,
  yemo_13: `Empress Ye Mo on the night of her pact, the vow she made of her own choosing, in a bedchamber of red and black silk. Her crown sits set aside on the full ivory tablet on a table beside the bed. She kneels on the bed in a sheer robe of deep red gauze worn wide open and slipping off her shoulders, over a bridal set of black lace and crimson silk: a balconette bra edged in fine gold, high-waisted black lace briefs, crimson garter straps holding sheer black stockings, and strands of gold orchid chain draped low across her hips; the consort's ribbon is tied at her waist. She is unpinning her hair with one hand; with the other she holds out a long ribbon of black Abyss silk, its loose end trailing to the edge of the frame toward the viewer, and she is plainly not giving it back. She looks up at the viewer from her knees with a wicked, warm and entirely unguarded smile: even an empress likes to kneel in private. Palette of crimson, black lace and silk, gold candlelight and plum shadow; the mood is the vow made flesh, play and surrender at once. Tall 9:16 composition: red silk canopy and candles fill the top, she kneels in the centre close to the viewer, the trailing black ribbon and the crown on the tablet fill the bottom, the eye moving from her upturned face along the ribbon. ${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Shen Yi
  shenyi_4: `Shen Yi, the Upper Tribunal's purest blade, on a white-jade sword platform of the Sword Pavilion of Nine Heavens above an endless sea of cloud at dawn. A young woman of twenty-five in immaculate white Pavilion robes, her long white ribbons floating around her as if underwater, she stands perfectly straight with her sword held upright before her face in salute. Around her, a great ring of hundreds of flying swords orbits slowly like a silver halo, and white cranes glide through the gaps; a sealed Tribunal warrant scroll is tucked into her sleeve. Her face is calm, beautiful and utterly certain, her eyes on the viewer as if passing judgement. Palette of white jade, pearl and pale dawn gold with cool blue cloud and the silver of the swords; the mood is pure, cold and a little caged. Tall 9:16 composition: the floating Pavilion halls and the dawn sky fill the top, she and her ring of swords fill the centre, the cloud-sea and cranes fill the bottom, the eye held on her face framed by her raised blade. ${STYLE}`,
  shenyi_5: `A lore painting of how the Script's Correction works, six years ago in Li Dahe's field in the lower realm. Under a grey sky a nineteen-year-old Shen Yi in white Tribunal robes stands in the mud of a rice field, sword raised, ribbons still, her face blank with obedience; before her kneels Li Dahe, a weathered farmer in rough hemp, hands raised, weeping, his hoe in the mud, and in a farmhouse doorway behind him two small boys watch. From the clouds overhead a vast open book of light hangs in the sky, and from one black-marked line of it a thin black thread descends and winds about the farmer's wrist, and the same thread runs on and coils around Shen Yi's sword hand. Palette of muted greys and mud browns, her stark white, the cold gold of the book and the one ink-black thread; the mood is a quiet, terrible injustice. Tall 9:16 composition: the book in the clouds fills the top, the black thread descends through the middle, the field with the girl and the kneeling farmer fills the bottom, the eye following the thread from Heaven to her hand. ${STYLE} The book shows only light, no readable writing.`,
  shenyi_6: `Shen Yi fighting her way out of the Upper Citadel's forbidden archive with the stolen Correction Ledger, unleashing Heaven-Splitting Starlight. The archive is a vast hall of white jade with shelves of scrolls floating in tiers to a ceiling lost in cloud; a cage of golden Tribunal seals and talismans is collapsing down on her from above. She has strapped the heavy black ledger across her back, her white ribbons whipping, and her sword sweeps upward in a great arc of starlight that splits the falling cage of seals clean in two, scattering them like burning leaves; Tribunal guards in white and gold are blown back off their feet along the aisles. Her face is fierce and astonished at herself. Palette of white jade and gold with a blaze of blue-white starlight and the black of the ledger; the mood is righteous defiance. Tall 9:16 composition: the splitting golden cage and floating shelves fill the top, she and her rising starlight arc the centre, the scattered guards and falling talismans fill the bottom, the eye riding the arc of her sword upward. ${STYLE}`,
  shenyi_7: `The old threshing barn by Li Dahe's field at sunset, now Shen Yi's sword school for the children no Pavilion would take. A row of village children in patched clothes hold wooden swords, every one frozen mid-strike a finger's width short of a straw target, practising the third form, the one that pauses and asks. Shen Yi, sleeves tied back over her white robes, a red ribbon at her wrist, kneels beside the eldest, an eleven-year-old boy, gently correcting his grip with her own hand, earnest and a little awkward. Forty wooden swords hang on pegs along the beam, swallows dart through the rafters, and in the open doorway a weathered widow in an apron watches with her arms folded and the hint of a smile. Palette of warm straw gold and sunset orange with her white and one note of red; the mood is gentle, hopeful atonement. Tall 9:16 composition: the rafters with the forty hanging swords and swallows fill the top, the row of frozen children and the kneeling teacher fill the centre, the beaten earth floor and the widow in the doorway the bottom, the eye going from her hand on the boy's grip to the stopped blades. ${STYLE}`,
  shenyi_8: `Shen Yi alone on a rain-swept cloud-terrace above the cloud-sea, in the moments after her first furious kiss and her retreat. She stands rigid by the stone balustrade, white Pavilion robes soaked through and clinging to her waist and hips, the collar wrenched loose at her throat and baring her collarbones and one shoulder, her ribbons heavy with rain and plastered to her arms, her hair half fallen from its pins. She is staring down at her own hands held out before her as if they had committed a crime, lips still parted, scarlet to the ears and down her throat; her sword lies forgotten on the wet flagstones at her feet. Her eyes have just lifted toward the viewer, scandalised and shaken and wanting. Palette of storm grey and blue, rain silver, her drenched white and the single red ribbon at her wrist; the mood is a lapse she cannot take back. Tall 9:16 composition: the storm clouds and the cloud-sea fill the top, she stands at the centre close to the viewer, the forgotten sword on the shining wet stones fills the bottom, the eye going from her hands to her face. ${STYLE} ${KISS_LIMITS}`,
  shenyi_9: `Shen Yi on her first night, standing with her back against the bolted door of the Sovereign's pavilion. Her white ceremonial outer robe from the coronation trial has fallen open and down to her elbows, and beneath it she wears what no Pavilion seamstress ever imagined: a bustier of white silk satin with gold boning and gold crane embroidery, its front laced with white ribbon, short sheer white silk tap-shorts edged in gold, and her many white ribbons wound about her bare waist, thighs and upper arms like a harness, half of them already undone and hanging loose about her like streamers; she holds out one last ribbon end toward the viewer, between two fingers, for the viewer to pull. Her hair has come half down, she is flushed scarlet from her ears to her collarbone, and her look is solemn, frightened and absolutely decided: slowly, so she can remember choosing every one. Candlelight from the side throws her shadow and the shadows of the floating ribbons across the door. Palette of white silk and warm candle gold, deep blue night at the window, the red ribbon at her wrist; the mood is the threshold, chosen. Tall 9:16 composition: the door's carved lintel and drifting ribbons fill the top, she stands in the centre facing the viewer with the ribbon held out, her bare legs and the fallen ribbons coiled at her bare feet fill the bottom, the eye going from the offered ribbon to her eyes. ${STYLE} ${INTIMATE_LIMITS}`,
  shenyi_10: `Shen Yi on a bright morning in bed, lying on her front on top of rumpled white sheets and a tangle of undone white ribbons, in a backless white halter teddy of fine gold-thread lace, open from the nape to the base of her spine and cut high on the hips, with sheer white thigh-high stockings held by garters embroidered with tiny gold cranes; her knees are bent and her feet crossed in the air behind her. Propped on her elbows she holds a long folded list in her flawless hand, forty-one lines each with a box, and a brush; she is ticking one box with great formality, the red ribbon at her wrist, and glancing back over her shoulder at the viewer with a very small, very satisfied smile. Morning light falls through a lattice window facing the cloud-sea. Palette of white and pearl, gold lace, gold morning light, black ink and one red ribbon; the mood is shy pride and play. Tall 9:16 composition: the lattice window and the bright cloud-sea fill the top, she lies across the centre with the list, her bare back and stockinged legs, the tangle of ribbons and sheets spills to the bottom, the eye moving from the ticked box to her glance. The list shows only unreadable brush marks. ${STYLE} ${INTIMATE_LIMITS}`,
  shenyi_11: `Shen Yi on the cloud-terrace at night under a sky thick with stars, dancing a slow sword form for one person only. Her long hair is down for once, which the Pavilion forbade, and blows across her face; over a night-gown of sheer white chiffon, plunging to the sternum and slit to the hip on both sides so her bare legs flash as she turns, with a slim gold chain belt slung low at her hips, she wears only a thin white silk robe, barely tied and sliding off one shoulder, flaring open around her; loose ribbons spiral around her, and gold anklets glint on her bare feet on the cool stone. Her unsealed sword traces a soft arc of starlight, paused at the third form, the one that hesitates, and over the blade she looks straight at the viewer with a quiet, unguarded smile. Palette of deep night blue, silver starlight, white chiffon and gold, and the pale glow of the blade, with the red ribbon at her wrist; the mood is freedom and devotion. Tall 9:16 composition: the starry sky and the Milky Way fill the top, she turns in the centre in her flowing chiffon, the moonlit terrace and the cloud-sea fill the bottom, the eye going from the sword's arc to her face. ${STYLE} ${INTIMATE_LIMITS}`,
  shenyi_12: `Shen Yi on her wedding night, wearing red for the first time in her life, the colour the Pavilion forbade its saintesses. She kneels on a bed hung with red silk, her layered red wedding robes fallen open from her shoulders to her elbows over a sleeveless bodysuit of red silk lace, cut high on the hips, its plunging front laced with gold cord, and sheer red stockings on red garters; her hair is loose, ribbons gone; on a stand behind her two unsealed swords rest side by side with their hilts together. She is unwinding the single red ribbon from her own wrist, and at the very edge of the frame a man's wrist reaches in, where she means to tie it. Her face is radiant and astonished at herself, scarlet to the collarbone, eyes on the viewer. Palette of rich crimson, candle gold and her pale skin, with the steel of the swords; the mood is a vow, entirely her own. Tall 9:16 composition: the red canopy and the crossed hilts fill the top, she kneels in the centre close to the viewer in red lace, the ribbon between her hands and the wrist at the edge fill the bottom, the eye moving from her face to the ribbon. ${STYLE} ${INTIMATE_LIMITS}`,
};
