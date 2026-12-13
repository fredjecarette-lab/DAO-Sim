// Book paintings, writer 4 (types.ts): the plates of each book and what Gemini is to paint for each.
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign as Gemini knows him (a constant, so the text lint reads it as the default name). */
const MO = "Mo Xuanye";

const STYLE = "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, no text or lettering in the image.";

export const PLATES_4: Record<string, BookPlateSpec[]> = {
  meiying: [
    {
      n: 1,
      part: 0,
      title: "The Haunted Scripture Tower",
      caption: "For a month three outer disciples swore the Scripture Tower was haunted, and you never told them the ghost had violet sleeves and was only bored.",
    },
    {
      n: 2,
      part: 3,
      title: "The Names of the Warren",
      caption: "She wrote every name of the warren herself that night, and would not let you see how many there were.",
    },
    {
      n: 3,
      part: 4,
      title: "Every Mirror Uncovered",
      caption: "For two hundred years no mirror of hers had been allowed to see her, and she uncovered every one on the same morning so that she could not change her mind.",
    },
  ],

  shuyao: [
    {
      n: 1,
      part: 0,
      title: "The Altar in the Eclipse",
      caption: "She waited through the whole of the eclipse because no one came to tell her she could stop, and it was four hundred years before anyone did.",
    },
    {
      n: 2,
      part: 3,
      title: "A Bell for the Abyss",
      caption: "She had the smiths strike it again and again, listening, she said, for whether it would carry to someone who had long ago stopped listening for anything.",
    },
    {
      n: 3,
      part: 4,
      title: "Lanterns for the Whole Sect",
      caption: "Mei Ying helped for an hour, and in the morning a third of the lanterns turned out to be fox-fire, and Shu Yao kept every one.",
    },
  ],

  yanluo: [
    {
      n: 1,
      part: 0,
      title: "The Badge in the River",
      caption: "The man on the scaffold had been framed so that a hero could inherit his fortune, and the headsman who threw away his badge did not yet know his name.",
    },
    {
      n: 2,
      part: 2,
      title: "A Receipt for the Cardinal",
      caption: "He counted the gold twice, wrote the Cardinal a receipt in his finest hand and had the courier sign it as witness, because procedure matters.",
    },
    {
      n: 3,
      part: 5,
      title: "When to Knock",
      caption: "If you knocked before the count was done he began again from one, so you learned to wait out the last stroke, and he learned to leave the door open for you.",
    },
  ],

  yemo: [
    {
      n: 1,
      part: 0,
      title: "Labelled Like Wine",
      caption: "She looked at the throne before she looked at the emperor, and within a decade she owned both of them, and his tomb.",
    },
    {
      n: 2,
      part: 2,
      title: "Choosing Her Own Chains",
      caption: "If every traitor in the Abyss was to see her in chains, she said, they would at least be her own, and they would flatter her.",
    },
    {
      n: 3,
      part: 4,
      title: "Tuesdays at the Obsidian Court",
      caption: "She won every exchange of poisoned letters that season and lost every earring she owned, and she would never say which pleased her more.",
    },
    {
      n: 4,
      part: 5,
      title: "Asleep Over the Undecided Game",
      caption: "She maintained afterwards that she had only closed her eyes to consider the position, and the second tablet gained no mark for it, by mutual agreement.",
    },
  ],

  shenyi: [
    {
      n: 1,
      part: 0,
      title: "Found on the Pavilion Steps",
      caption: "They raised the foundling from their steps to believe that the Tribunal's verdicts were Heaven's own justice, and she believed it until a farmer wept in front of her.",
    },
    {
      n: 2,
      part: 3,
      title: "A Seal Left Smooth",
      caption: "The carver asked three times whose name to cut, and three times she told him, very correctly, to leave it smooth.",
    },
    {
      n: 3,
      part: 4,
      title: "The Fortieth Draft",
      caption: "She wrote it forty times because the rites had no form for what she meant to say, and she would not borrow one.",
    },
  ],

  qingmo: [
    {
      n: 1,
      part: 1,
      title: "The Sister She Erased",
      caption: "She wrote her sister out to keep her post, and kept one locked page so that someone in the world would still remember Qing Yan.",
    },
    {
      n: 2,
      part: 2,
      title: "A Name Written Back",
      caption: "Her hand did not shake once, and afterwards she sat with you until the lamp guttered, as though the name might still need the light.",
    },
    {
      n: 3,
      part: 4,
      title: "Hands Behind Your Backs",
      caption: "She let the whole sect read it, one at a time and hands behind their backs, and confiscated eleven teacups before noon.",
    },
  ],

  lingxiao: [
    {
      n: 1,
      part: 0,
      title: "Game After Game",
      caption: "He lost every game that season and said ‘Again’ every time, and it was weeks before you understood that no one had ever ordered him to rest.",
    },
    {
      n: 2,
      part: 2,
      title: "A Question for the Legions",
      caption: "For a hundred and fifty years he had given them orders, and that morning he climbed up to ask them a question instead.",
    },
    {
      n: 3,
      part: 4,
      title: "The Riverbend Bakery",
      caption: "He went twice, paid exactly both times, and afterwards stood a long while beneath the banner at the gate, eating slowly.",
    },
  ],

  moqing: [
    {
      n: 1,
      part: 0,
      title: "The Girl at the Astrolabe",
      caption: "He taught her to read the sky before he knew how far she would read, and he spent a long time afterwards being gently, uselessly sorry.",
    },
    {
      n: 2,
      part: 3,
      title: "Words in a Dead Dialect",
      caption: "He practised in a whisper so that the words would not reach you before their time, in a dialect no one had spoken since your sect burned.",
    },
    {
      n: 3,
      part: 5,
      title: "No Longer the Last",
      caption: "The line that had kept your name ended with him, and on the ridge, one cushion at a time, he began another that kept nothing but the sky.",
    },
  ],

  huaqing: [
    {
      n: 1,
      part: 1,
      title: "One Week, Long Ago",
      caption: "It was the last week he poured for her from that chipped set, and for a thousand years afterwards no one in her hall said aloud what she already knew.",
    },
    {
      n: 2,
      part: 2,
      title: "Ledgers in Her Sleeve",
      caption: "For nine years she had believed Gu Qingcheng a traitor, and on the morning of the trial it was Gu Qingcheng's hands she let near her sleeve.",
    },
    {
      n: 3,
      part: 4,
      title: "Beneath the Council Table",
      caption: "Not one minister noticed, and if any did, he kept it to himself for the rest of a very long life.",
    },
    {
      n: 4,
      part: 5,
      title: "Company for Eleven Emperors",
      caption: "She told the court it had been hung for posterity, and went alone by lamplight to look at it more often than posterity required.",
    },
  ],

  xinglan: [
    {
      n: 1,
      part: 0,
      title: "The Lamp in the Window",
      caption: "Heaven forbade her village ever to speak her name again, so they lit a lamp for her every New Year instead, and no one told her for five hundred years.",
    },
    {
      n: 2,
      part: 2,
      title: "An Order With a Blank",
      caption: "She had read the order before they finished writing it, and for the first time in five hundred years she did not mean to answer it alone.",
    },
    {
      n: 3,
      part: 3,
      title: "Asleep Past Dawn",
      caption: "It was the first hour in five hundred years that no one had foreseen, and she would not let the star-maidens enter it in their ledger.",
    },
    {
      n: 4,
      part: 5,
      title: "Nothing Written in Advance",
      caption: "She never once wrote an entry in advance, which for a woman who had read every page Heaven ever drafted was the whole point.",
    },
  ],

  chiyue: [
    {
      n: 1,
      part: 1,
      title: "The Sky Gives Way",
      caption: "She refused her part on the Script's first page and climbed until the sky gave way beneath her, and only afterwards learned who would pay for it.",
    },
    {
      n: 2,
      part: 2,
      title: "On the Throne Steps",
      caption: "The woman who had torn the sky asked it so quietly that you almost missed it, and on the far rim Heaven's heroes were already lighting their fires.",
    },
    {
      n: 3,
      part: 3,
      title: "Chi Lian Came",
      caption: "Chi Lian had not been asked and had not spoken to her in three hundred years, and she came anyway, so that this time someone in the family would.",
    },
    {
      n: 4,
      part: 5,
      title: "She Kept the Coat",
      caption: "She had offered to hold your coat while you refused Heaven, and afterwards she simply never gave it back.",
    },
  ],
};

export const PROMPTS_4: PlatePrompts = {
  // ── Mei Ying ──────────────────────────────────────────────────────────────
  meiying_1: `Mei Ying on the curved roof ridge of Cloudpeak's Scripture Tower on a moonlit night early in her stay, lounging on one elbow in violet silk with all nine fox tails fanned behind her, eight of them illusions that glow faintly at the edges. From every window of the tower below drift pale violet fox-fire phantoms shaped like weeping old scholars and floating scrolls, and at the foot of the long stone stair three young outer disciples in plain grey robes flee in a tangle, one losing a shoe, their paper lantern swinging wildly. Palette of indigo night, cold moon silver and violet fox-fire, with one warm orange lantern; the mood is mischief and delight, with a hint of loneliness in how high and alone she sits. Tall 9:16 composition: the full moon and her silhouette on the roof ridge fill the top third, the glowing tower and its phantoms the middle, the stair and the fleeing disciples the bottom, so the eye climbs from the comedy below to her bored, pleased smile. ${STYLE}`,
  meiying_2: `Mei Ying alone in her mirror pavilion late on the night before her eight stolen tails go into the earth beneath the Herb Terrace. Every mirror around her is draped in violet cloth; she kneels at a low lacquered table writing her clan's names one by one on small pale wooden grave tablets with a fine brush, dozens of finished tablets standing in rows before her, and beside her an open casket lined with black velvet holds eight long tails folded together, pale as moonlight. Her own fox tails are drawn in close and dim, as if she has forgotten to keep them bright; there is no flourish and no smile, only a plain, intent face and a single orchid behind her ear. One small fox-fire flame and one candle light the scene in violet and warm gold against deep shadow; the mood is grief kept very private. Tall 9:16 composition: the shrouded mirrors rise like veiled figures through the dark top half, she and the table sit in the lit centre, the casket of moonlit tails and the rows of tablets fill the bottom, the eye moving from her lowered face to the tails. ${STYLE} The tablets carry only faint, unreadable brush marks.`,
  meiying_3: `Mei Ying in her mirror pavilion on the bright morning she stopped hiding, pulling the last violet silk cover from a tall bronze mirror, the fallen covers pooled around her bare feet. She wears plain violet and silver robes; her single real tail is silver-violet and a little ragged at the tip, and the old scar along her jaw shows, unglamoured. In the dozen uncovered mirrors around the room the same woman looks back from every angle, one tail and one scar each, no illusions anywhere, and in the largest mirror, and only there, ${MO} can be seen standing in the doorway behind her, watching, while she meets his reflected eyes with a look half furious and half shy. Clean morning light through lattice windows in pale gold and soft violet, dust motes, an orchid on the sill; the mood is courage and tenderness. Tall 9:16 composition: the tall mirror fills the centre and upper frame with her reflection and his small figure in it, she stands in the lower middle seen from behind and in profile, and the drift of silk covers fills the bottom. ${STYLE}`,

  // ── Shu Yao ───────────────────────────────────────────────────────────────
  shuyao_1: `Shu Yao four hundred years ago, still alive at twenty-six, alone at a wedding altar in the Velvet Abyss on the night of a crimson eclipse. She sits very straight on the altar step in a red bridal robe and veil, holding a folded letter in both hands on her knees; the guests' benches behind her stand empty, the red candles have burned to stubs, and the paper lanterns of her father's making hang all around her, some guttering out. Overhead the eclipsed moon is a ring of blood-red fire in a black sky, and frost is beginning to creep across the altar stones toward her hem. Palette of deep crimson, lantern gold and creeping blue-white frost; the mood is patience turning, without her knowing it, into an ending. Tall 9:16 composition: the crimson eclipse fills the top, the hanging lanterns frame the middle, and she sits small and upright at the lower centre with the frost reaching for her from the bottom edge, the eye resting on the letter in her hands. ${STYLE}`,
  shuyao_2: `Shu Yao at Cloudpeak's forge late at night, listening to the bell made for the heart of her soul-lantern hall. A finished bell of pale spirit crystal hangs from a smoke-blackened beam, glowing faintly from within, and a broad-shouldered smith with his sleeves tied back has just struck it with a wooden mallet, rings of light rippling out through the air. Shu Yao stands as close to the furnace as a ghost dares, which is not close, in the old faded veil she has not yet burned, feet not quite touching the floor, head tilted and eyes half closed, one cold hand raised as if to feel the sound; the furnace glow warms one side of her pale face for once. Palette of furnace orange and ember red against her cool silver and the bell's moonlit blue; the mood is hushed, hopeful attention. Tall 9:16 composition: the beam and the shining bell in the top third, the smith and the rippling rings in the middle, Shu Yao at the edge of the firelight in the lower foreground, the eye travelling from the bell down the rings of sound to her listening face. ${STYLE}`,
  shuyao_3: `Shu Yao in her soul-lantern hall beneath the Scripture Tower in the small hours, quietly preparing her own second wedding. She sits on the floor among hundreds of folded silver paper lanterns, enough for every disciple of the sect, folding one more with careful pale fingers, her dark hair loose and unveiled, a single silver bell at her wrist, the faintest warmth of colour in her cheeks. Mei Ying, who came to help, has fallen asleep against her shoulder in violet silk with her fox tail curled around them both, and a scattering of the lanterns she folded flicker with violet fox-fire instead of paper. The hall's living heart of ghost willow rises behind them hung with lit name-lanterns in soft silver; the mood is quiet happiness and companionship. Tall 9:16 composition: the ghost-willow heart and its lanterns fill the top, the two women sit in the warm middle, and the sea of unlit silver lanterns spills to the bottom edge, the eye resting on Shu Yao's small private smile. ${STYLE}`,

  // ── Yan Luo ───────────────────────────────────────────────────────────────
  yanluo_1: `Yan Luo three hundred years ago, the morning he stopped being a magistrate's headsman, standing on an old stone bridge over a wide grey river at dawn. He is caught mid-motion throwing his bronze headsman's badge on its red cord into the water, the badge turning in the air above the current; a long blade wrapped in cloth is slung across his back and his grey-black robes are dusty from the road. Behind him, small in the morning mist, a provincial town's market square still holds the wooden scaffold, and a youth in bright gold-trimmed robes is walking away from it, smiling. Muted palette of river grey, pearl dawn and ash, with the one red of the badge's cord; the mood is a cold, final decision. Tall 9:16 composition: the misted town and scaffold in the upper distance, Yan Luo on the bridge in the middle in three-quarter view from behind, the falling badge and the dark rippling river filling the bottom, the eye dropping from his face to the badge in the air. ${STYLE}`,
  yanluo_2: `Yan Luo at his plain desk at Cloudpeak late at night, formally accepting Cardinal Yin's bribe. An opened purse of Tribunal gold has been counted out into perfectly even stacks, and he is writing a receipt with great care in his iron-bound ledger, the long blood-red blade resting on its stand behind him, on his face the faint, unsettling beginning of a laugh. In the doorway the Tribunal's courier in white and gold stands stiff and appalled, being handed a brush to sign as witness, while two small outer-court children who follow Yan Luo everywhere peer round the door frame at the gold, one of them very gravely holding the lamp. Warm lamplight on gold and red against cold grey stone; the mood is dry, dangerous comedy. Tall 9:16 composition: the red blade on its stand and the dark room above, the desk with the gold stacks and the ledger in the lit middle, the courier and the peeping children in the lower foreground, the eye moving between the gold and his expression. ${STYLE} The ledger shows only unreadable brush marks.`,
  yanluo_3: `Night in a stone corridor of Cloudpeak in the sworn years. Through a door left open a hand's width, warm lamplight falls across the floor: inside, Yan Luo sits on a low stool sharpening the long blood-red blade laid across his knees, counting the strokes under his breath, the iron-bound ledger open on the desk behind him and the Blood Marshal's cloak, black lined with headsman's red, hanging on its peg. In the dark foreground ${MO} waits in the corridor, seen from behind, a wine jar and two cups in hand, not yet knocking; further down the corridor two disciples tiptoe past with exaggerated care. Palette of deep blue-black shadow cut by one blade of amber light and the red of the sword; the mood is patient, wordless brotherhood. Tall 9:16 composition: the lamplit room seen through the gap fills the upper middle, the shaft of light runs down the floor toward the bottom, and the waiting figure stands in the lower foreground, so the eye follows the light from the whetstone to the man outside the door. ${STYLE}`,

  // ── Empress Ye Mo ─────────────────────────────────────────────────────────
  yemo_1: `Ye Mo twelve hundred years ago, arriving at the Velvet Abyss as tribute. Twelve gilded cages are being carried on poles by bowed servants into a vast hall of black glass, each with a blank lacquered tag hanging from its bars like the label on a wine jar; in the nearest cage sits the young Ye Mo in plain tribute silks, not cowering like the others but upright, chin resting on her hand. She is looking past the bored, jewel-heavy emperor slumped on the obsidian throne, at the throne itself, as if measuring it. Palette of black glass, cold violet light and tarnished gold, with the hard gleam of her eyes; the mood is captivity on the surface and patient ambition beneath. Tall 9:16 composition: the obsidian throne and its emperor high at the top, the long procession of cages through the middle distance, and her cage close in the lower foreground, so the eye runs from her gaze straight up to the throne. ${STYLE}`,
  yemo_2: `Empress Ye Mo in her dressing chamber in the Velvet Abyss on the evening she agreed to lose her throne on purpose for a single night. Three sets of fine silver chains lie on violet velvet cushions held up by kneeling handmaidens, and she holds one length against her wrist before a tall black-glass mirror, head tilted, judging it as she would a necklace. Yan Luo stands in the doorway in grey-black, reading out from his ledger which guards will be his, and she is plainly not listening. Palette of violet, black glass and gleaming silver under low amber lamps; the mood is wicked amusement and a dangerous plan. Tall 9:16 composition: the black-glass mirror holding her reflection rises through the top half, she stands in the centre with the chain at her wrist, the kneeling handmaidens and their cushions fill the bottom, and Yan Luo stands small in the doorway at one side, the eye drawn to her face in the mirror. ${STYLE}`,
  yemo_3: `A Tuesday afternoon on the obsidian balcony of Ye Mo's palace, high above the violet mists of the Velvet Abyss. Empress Ye Mo sits at a writing table in fine black gloves, sealing a letter to the Upper Citadel with a drop of venom-green wax, a small ivory tablet with many marks scratched along its edge lying beside the inkstone. Behind her chair Mei Ying in violet silk leans in, fox tails swaying, delicately lifting a jewelled earring from the Empress's ear with two fingers; Ye Mo's eyes have slid sideways toward her, and she is allowing it, amused. Palette of violet mist, obsidian and gold with one poison-green note; the mood is two old rivals playing an old game with deep affection. Tall 9:16 composition: the misty spires of the city fill the top, the two women and the table occupy the middle, a tray of other sealed letters and a cup of wine sit in the lower foreground, the eye moving from the stolen earring to the Empress's half-smile. ${STYLE}`,
  yemo_4: `Empress Ye Mo in her private chambers in the Velvet Abyss very late at night, in the years of her marriage, asleep in her chair beside the reconstructed undecided game of chess. Her cheek rests on one hand, her crown has been set down among the pieces, and in her other hand, slipping loose, is a second ivory tablet with only a few marks on it; the consort's ribbon is tied at her waist, and her face, for once, is unguarded and very young. The lamps have burned low to a violet glow, the obsidian doors are barred, and a warm silk shawl has been laid over her shoulders by someone who has just left the frame. Palette of deep violet, ivory and dim gold; the mood is a tenderness she would deny. Tall 9:16 composition: a dark arched window with the Abyss's distant lights in the top third, the Empress and the chessboard in the centre, the slipping ivory tablet and her trailing sleeve in the lower foreground, the eye resting on her sleeping face. ${STYLE}`,

  // ── Shen Yi ───────────────────────────────────────────────────────────────
  shenyi_1: `The Sword Pavilion of Nine Heavens at dawn, twenty-five years ago, the morning Shen Yi was found. An endless stair of white jade climbs into banks of cloud toward the Pavilion's floating halls, flying swords streaking overhead like silver birds; halfway up, a Pavilion elder in white robes kneels on a step to lift a small swaddled infant from a plain basket, her ribbons drifting. A faint frost lies on the steps, and the first sun breaks through the clouds onto the child. Palette of white jade, pale gold dawn and cool blue cloud, almost monochrome but for one warm touch of sunlight; the mood is pure, cold and fateful. Tall 9:16 composition: the floating Pavilion and the stair vanishing into cloud fill the top two-thirds, the kneeling elder and the basket sit in the lower third, so the eye travels down the long stair to the infant. ${STYLE}`,
  shenyi_2: `A jade-carver's workshop at Cloudpeak on a still afternoon, the day Shen Yi's new sword-seal is cut. An old carver with a loupe at his eye holds a small, perfectly smooth seal of Heaven Jade over his bench, graver poised, looking up at her in polite confusion; across the low table Shen Yi kneels in immaculate white Pavilion robes, ribbons settled, her unsealed sword laid across her knees and a single forbidden red ribbon at her wrist. A thread of incense rises from a small brazier between them. Slanting light through the lattice catches drifting jade dust in green-gold motes; the mood is quiet resolve, very correct and very free. Tall 9:16 composition: the lattice window and the hanging tools in the top third, the carver and the luminous blank seal in the middle, Shen Yi and her sword in profile in the lower foreground, so the eye moves from the uncut jade to her composed face. ${STYLE} The face of the seal is blank.`,
  shenyi_3: `Shen Yi alone in her room facing the cloud-sea at the grey edge of dawn, in the third month of writing her own rite. Drafts hang drying on strings across the room like pale banners and lie in drifts on the floor around her writing desk, forty of them; she stands at the open window in white robes, ribbons loose, ink on her fingers and a single red ribbon at her wrist, reading the newest draft aloud to the empty room with perfect posture and a faint, astonished frown. Beyond the window the cloud-sea is turning rose and gold. Palette of white, pearl grey and the first rose light with black ink; the mood is earnest, private and on the edge of joy. Tall 9:16 composition: the dawn cloud-sea in the open window fills the top, she stands half silhouetted in the middle with the page held up, the strings of drafts cross the frame and the drifts of paper fill the bottom, the eye drawn to the page in her hands. ${STYLE} The drafts show only unreadable brush marks.`,

  // ── Qing Mo ───────────────────────────────────────────────────────────────
  qingmo_1: `Qing Mo three hundred years ago in the Upper Court's great archive at night, the hour she wrote her own elder sister out of history. She sits very upright at the Annals desk in dark scholar's robes, brush in hand, the star-dust ink glowing silver on her page; all around her, along endless shelves, the likeness of a laughing young woman fades from a hanging scroll, and the pages of a hundred open books pale to blank as the correction spreads. Her face is perfectly calm, and at her elbow lies one small book shut with a locked bronze clasp. Palette of midnight blue and lacquer black lit by silver star-dust ink and a single oil lamp; the mood is obedience at a terrible cost. Tall 9:16 composition: the soaring shelves and the fading scroll fill the top, she sits at the desk in the lit centre, the locked book and the lamp sit in the lower foreground, the eye moving from the vanishing face above to the locked page beside her hand. ${STYLE} Every page is blank or unreadable.`,
  qingmo_2: `The east wing of Cloudpeak's Scripture Tower deep in the night, the moment Qing Mo writes her sister's name back into the world. A close, intimate view: Qing Mo bends over the open Annals, brush mid-stroke, the wet characters a shimmer of silver star-dust too fine to read; ${MO}'s arm reaches in from the edge of the frame holding a small oil lamp low over the page, his sleeve pushed back to show the ink lotuses she has painted up his wrist. Her face, lit from below, is pale and steady, her eyes bright with held-back tears. Palette of warm lamp amber against deep ink blue, with the silver glow of the ink; the mood is hushed and enormous. Tall 9:16 composition: the dark room and the faint glow of the stove above, her face in the upper middle, the lamp, the brush and the page filling the lower half, so the eye moves from her eyes down the brush to the glowing stroke. ${STYLE}`,
  qingmo_3: `The east wing of the Scripture Tower on a bright morning after the ink-blot lifted, when the whole sect wants to read the founder's name. The ancient Annals lie open on a lectern under a sunbeam, and a long queue of disciples winds up the tower stair toward it, hands clasped behind their backs; beside the lectern stands Qing Mo in her scholar's robes, a cheap reed pen behind her ear, one hand raised like a magistrate toward a young disciple who has frozen with a teacup halfway to the page. On a side table behind her sits a growing row of confiscated teacups. Palette of warm morning gold, old paper and ink black; the mood is pride and comedy. Tall 9:16 composition: the sunlit lectern and the open book in the upper middle with Qing Mo guarding it to one side, the winding stair and the queue of disciples descending to the bottom of the frame, the eye drawn to the frozen teacup. ${STYLE} The open page shows only unreadable brushwork.`,

  // ── Ling Xiao ─────────────────────────────────────────────────────────────
  lingxiao_1: `A pavilion at Cloudpeak late at night in Ling Xiao's first season, over the Go board. Ling Xiao sits in a plain dark under-robe with his marshal's pauldron set aside on the bench, frowning at a lost position with total seriousness as he sweeps his stones back into their bowl, already reaching for the first stone of the next game; across the board ${MO} is seen from behind and to one side, a teacup in hand. Beyond the pavilion, across a moonlit courtyard, his scorched banner hangs in the Arena with its burnt edge showing. Palette of moonlit blue and black lacquer with the warm amber of a single lantern and the white and black of the stones; the mood is stubborn and quiet, the beginning of trust between two men. Tall 9:16 composition: the moon and the distant scorched banner in the top third, the lantern-lit board and Ling Xiao's intent face in the middle, the scattered stones and bowls in the lower foreground, the eye moving from his face to his hand reaching for another game. ${STYLE}`,
  lingxiao_2: `Dawn on Cloudpeak's highest cliff, the morning Ling Xiao goes to put a question to the Cloud Legions still waiting in the sky. He stands alone at the cliff's edge in plain armour with no marshal's insignia, his starsteel halberd grounded beside him, looking up; above the sect, rank upon rank of the Cloud Legions stand in perfect formation on banks of cloud, silver armour catching the first light, banners furled, and a single officer is descending toward him on a drift of cloud. Far below, Cloudpeak's roofs and terraces still lie in blue shadow. Palette of cold silver and slate blue warmed by a rose-gold sunrise; the mood is grave, vast and expectant. Tall 9:16 composition: the massed legions on the clouds fill the top half, the descending officer hangs in the middle air, and Ling Xiao stands small and upright on the cliff in the lower third with the sleeping sect beneath, the eye climbing from him to the ranks he once commanded. ${STYLE}`,
  lingxiao_3: `Morning in the rebuilt town of Riverbend, at a small bakery whose baker does not know who he is. Ling Xiao, out of armour in a plain brown coat, stands at the open counter taking a paper parcel of sesame cakes from a cheerful middle-aged baker with flour on her arms, steam rising from the bamboo baskets around her; two small children duck past his knees and he steps aside for them with a soldier's care. Through the doorway behind him the new town gate is visible down the street, the old scorched banner snapping above it in the wind. Palette of warm wheat gold, steam white and morning blue, with the black and ember of the banner; the mood is ordinary life, and a man holding very still inside it. Tall 9:16 composition: the gate and the scorched banner in the upper distance through the doorway, Ling Xiao and the baker at the counter in the middle, the steaming baskets and the children in the lower foreground, the eye moving from his careful hands to the banner beyond. ${STYLE} No signboards with writing.`,

  // ── Mo Qing ───────────────────────────────────────────────────────────────
  moqing_1: `The Starfall Court five hundred years ago, on a high observatory terrace at night: Mo Qing as Chief Astrologer, his face as it is now but without the blindfold, his eyes clear. He kneels beside a small girl of about eight in white robes, the young Xing Lan, guiding her hand along the brass rings of a great astrolabe and pointing up at a constellation; she is already pointing past it, much further, at a faint thread of light at the very edge of the sky that he has not noticed. Silver spires hum with falling light around them. Palette of deep night blue, brass gold and star silver; the mood is warm teaching with a shadow of what is coming. Tall 9:16 composition: the immense starry sky with the faint far thread fills the top half, the girl's raised arm and his pointing hand lead up into it from the middle, the astrolabe and the two figures sit in the lower third, so the eye follows her finger past his. ${STYLE}`,
  moqing_2: `Mo Qing alone on the lampless platform on Cloudpeak's highest ridge at the hour of the rat, practising the rite his line has waited ten thousand years to perform. He sits cross-legged on his cushion in faded star-embroidered robes, the black silk blindfold loose in his lap, lips moving in a whisper, two fingers tapping a slow rhythm on his knee; beside him the second cushion is empty, and a teapot and the battered brass astrolabe rest on the boards. Overhead the sky is thick with stars, and one faint, nameless star hangs directly above the ridge. Palette of indigo, star silver and the dull gold of brass, with no lamplight at all; the mood is solemn, private and tender. Tall 9:16 composition: the vast star field and the nameless star fill the top two-thirds, his small seated figure and the empty cushion sit on the ridge in the lower third, the eye falling from the star to his moving lips. ${STYLE}`,
  moqing_3: `The ridge platform at dusk in the sworn years, when the oracle has stopped being the last of anything. Mo Qing sits at the centre beside the tuned astrolabe, blindfold off, laughing, with a young pupil on the second cushion beside him and more cushions added in a ring, three or four pupils craning up at the first evening stars, one counting on her fingers, one with a blank star chart across his knees. ${MO} is climbing the last steps of the ridge path toward them, seen from behind, carrying the teapot. Palette of violet and amber dusk fading into blue, the first stars pricking through; the mood is warmth, continuity and gentle joy. Tall 9:16 composition: the darkening sky with its first stars fills the top, the ring of pupils around Mo Qing the middle, and the path with the figure carrying the teapot rises from the bottom edge, so the eye travels up the path into the circle and on to the sky. ${STYLE}`,

  // ── Empress Hua Qing ──────────────────────────────────────────────────────
  huaqing_1: `The cloud balcony of the Cloud Palace a thousand years ago, in the last week that Empress Hua Qing's Dao partner was alive. He sits across a small table from her, a quiet scholarly cultivator in plain grey robes seen mostly from behind and in profile, pouring tea from a plain, chipped clay set that looks out of place among the gold, a Tribunal scroll half unrolled by his elbow. Hua Qing, crowned, is caught laughing at something he has said, unguarded in a way no one in her court has seen since. Palette of soft evening gold and pale jade with drifting cloud, warm and a little faded, like memory; the mood is happiness that does not know it is ending. Tall 9:16 composition: clouds and the distant gilded roofs of the palace fill the top, the two at the little table sit in the middle, and the chipped tea set rests close in the lower foreground, the eye moving from her laughter to the plain cups. ${STYLE}`,
  huaqing_2: `The Empress's robing chamber in the Cloud Palace before dawn on the day of Jiang Wuya's coronation trial. Empress Hua Qing stands in the centre while court ladies dress her in full ceremonial regalia, gold brocade layered on brocade, the crown waiting on a jade stand; at her side Gu Qingcheng kneels, sliding the bound cipher ledgers into the Empress's long trailing sleeve, and the two women's eyes meet in a long, wary look. The other ladies keep their heads bowed, pretending not to see. Palette of candle gold, imperial yellow and pale pre-dawn blue at the windows; the mood is tension, trust newly given and a coming storm. Tall 9:16 composition: the tall windows with the paling sky and the waiting crown in the top third, the Empress and the kneeling spymaster in the middle, the spill of her sleeve and the ledgers into the lower foreground, the eye moving from the ledgers to the meeting of their eyes. ${STYLE}`,
  huaqing_3: `The morning council in the Cloud Hall, where clouds drift between the vast pillars. Empress Hua Qing sits crowned at the head of a long jade table, reading a report with perfect composure while ministers in rows deliver their business; ${MO} sits beside her, only partly seen, a shoulder and an arm. A low viewpoint shows the space beneath the table's edge, where her hand holds his and does not let go. Palette of cool morning white, pale jade and gold, the hidden hands in soft shadow; the mood is dignity above and tenderness below. Tall 9:16 composition: the pillars and drifting clouds in the top third, the Empress and the table edge in the middle, the clasped hands beneath the table in the lower third, so the eye moves from her composed face straight down to the secret. ${STYLE}`,
  huaqing_4: `The Long Gallery of the Cloud Palace at night, years into Empress Hua Qing's marriage. Down one wall hang eleven grand portraits of rejected emperors in gold and jade; at the end, the twelfth frame, long empty, now holds a painting of Hua Qing and ${MO} side by side as equals, neither kneeling, with a small plate of dumplings in its lower corner. The real Hua Qing stands before it alone in a simple night robe, crown off, a lamp in her hand, looking up with a small private smile. Palette of deep blue night, lamplight amber and the old gold of the frames; the mood is quiet, amused contentment. Tall 9:16 composition: the twelfth portrait fills the upper half, the receding line of the eleven frames runs along one side, and she stands small in the lower third with her lamp, the eye travelling from her up to the painting. ${STYLE}`,

  // ── Saintess Xing Lan ─────────────────────────────────────────────────────
  xinglan_1: `A small fishing village on the southern shore of the Starfall Court five hundred years ago, on the night it gave up Xing Lan. Two tall star-maidens of the Court in white, carrying silver lanterns, lead a little girl of six in a plain blue tunic up a shore path toward silver spires humming with falling light, and she looks back over her shoulder at the village. On the beach behind her the villagers kneel on the wet sand with their heads bowed, forbidden to speak her name, and in the window of one house an old woman shields a single small lamp. Palette of night blue and sea grey, cold silver from the spires against the one warm flame in the window; the mood is quiet loss. Tall 9:16 composition: the spires and a sky full of falling stars fill the top, the small girl and her escort climb the path through the middle, and the kneeling villagers and the lit window lie along the bottom, the eye moving from her backward glance down to the lamp. ${STYLE}`,
  xinglan_2: `The great hall of mandate charts in the Starfall Court at night, when Heaven begins to draft its order to bind its Daughter. Far below, astrologers in silver robes led by the stern old Grand Astrologer bend over a vast round star-chart table where a star-seal of interlocking light is being forged, a blank space glowing at its heart where a hero's name should go. In the dark foreground, high on a gallery above them, Saintess Xing Lan stands in white with one hand on the balustrade, watching, cold-eyed and very calm; she has already read how this was meant to end. Palette of midnight indigo and cold starlight silver, the seal's light throwing sharp shadows; the mood is a trap closing on a woman who no longer means to face it alone. Tall 9:16 composition: Xing Lan's face and shoulder large in the upper foreground at one side, the gallery rail cutting across the middle, the astrologers and the glowing seal far below in the lower half, the eye moving from her eyes down to the blank at the seal's heart. ${STYLE}`,
  xinglan_3: `Saintess Xing Lan's chamber in the Starfall Court in the late morning, the first time in five hundred years she has slept past dawn. She lies asleep, fully robed, curled in a cushioned window seat in a pool of warm sunlight, a dark outer robe of ${MO}'s tucked over her, one hand trailing; a single page of the draft, glowing faintly, has slipped from her fingers to the floor. In the doorway two star-maidens holding the open ledger of her hours stare in frozen astonishment, one with a brush lifted, not knowing what to write. Palette of honey sunlight, white and silver, soft and warm against the Court's usual cold; the mood is peace and gentle comedy. Tall 9:16 composition: the tall bright window and the sky beyond fill the top, the sleeping Saintess the middle, the fallen page and the astonished maidens at the doorway the lower part, the eye resting on her untroubled face. ${STYLE} The page and the ledger show nothing readable.`,
  xinglan_4: `Xing Lan at her desk late at night in the years of her marriage, writing a new entry in her book of everything she failed to see coming. The book is fat and swollen, stuffed with pressed flowers, a ribbon from a birthday cake and a candied-hawthorn stick for a bookmark; she writes with the absorbed, delighted frown of someone who has just been surprised, and the lamplight shows the first fine line at the corner of her eye. Behind her, through an open door, the night sky is only a sky, and ${MO} sleeps in the dark beyond. Palette of warm lamplight gold against deep blue, with white and silver; the mood is happiness, private and unhurried. Tall 9:16 composition: the open door and the plain stars in the top third, her face and the lamp in the middle, the overflowing book and its keepsakes in the lower foreground, the eye moving from her small smile to the page. ${STYLE} The pages show only unreadable handwriting.`,

  // ── Matriarch Chi Yue ─────────────────────────────────────────────────────
  chiyue_1: `Thirty thousand years ago, when the Heavenly Dao was young, Matriarch Chi Yue climbing toward the author of the Script. She ascends a broken stair of floating stone and light straight up into a pale golden sky, hair and scarlet robes streaming, one hand clenched around a glowing blank page, and beneath her feet the sky itself is splitting open in a jagged crimson wound that pours red light downward. Far below lie tiny mountains and an ordinary green world. Palette of young pale gold torn through with blood crimson and black; the mood is defiance on a cosmic scale, magnificent and terrible. Tall 9:16 composition: the endless golden sky and the stair vanishing upward fill the top, her small fierce figure climbs at the centre, and the crimson wound tears open across the lower half with the world beneath, the eye following her upward and away from the wound. ${STYLE}`,
  chiyue_2: `Night at the edge of the Crimson Eclipse Abyss, on the steps of Chi Yue's scarlet throne, which hangs over nothing at all. The Matriarch has left the throne to sit on its lowest step, crown off, a letter folded small in her hand, asking a question very quietly; ${MO} sits beside her, seen from behind, his head turned toward her. Far off on the rim of the Abyss the horizon glows gold where Heaven's raised heroes are gathering and lighting their fires, thousands of points of cold light. Palette of crimson and black with the threatening gold glow on the horizon; the mood is vulnerability in someone who has never been vulnerable, and danger coming. Tall 9:16 composition: the empty scarlet throne looms across the top of the frame, the two seated figures sit in the middle, and below them the void and the distant golden rim stretch out, the eye moving from the folded letter in her hand to the gathering lights. ${STYLE}`,
  chiyue_3: `The rim of the Crimson Eclipse Abyss at dawn on the day of the Echo Tide. Matriarch Chi Yue stands at the very edge in scarlet, facing a sky full of descending golden Echoes, gleaming copies of every hero Heaven ever wrote; her head has half turned, because behind and below her, climbing across the floating rubble, comes Chi Lian in Gorge red at the head of the Crimson Lotus Gorge's demons, banners streaming, unasked. Palette of crimson, ember orange and hard heavenly gold; the mood is a family's pride and three hundred years of silence breaking. Tall 9:16 composition: the golden Echo host pours down through the torn sky in the top third, Chi Yue stands on the rim in the middle in three-quarter view, and Chi Lian's host surges up across the rubble islands through the bottom, the eye moving from the Matriarch's turned face down to her granddaughter. ${STYLE}`,
  chiyue_4: `Dawn at the edge of the torn sky in the years after the climb. Matriarch Chi Yue sits alone on a drifting island of rubble with her bare feet dangling over the void, wrapped in ${MO}'s dark outer coat, far too big for her and pulled close at the collar, her hair loose; she is watching the eclipse light over the Abyss ease, for once, into an ordinary gold sunrise. A cup of wine rests forgotten beside her, and in the distance the cracked scarlet throne hangs empty. Palette of fading crimson melting into soft gold and rose; the mood is peace after thirty thousand years of spite, sly and content. Tall 9:16 composition: the vast changing sky fills the top half, she sits small on her island in the middle, and the void and the lower drifting rubble fill the bottom, the eye resting on her face half buried in the coat's collar. ${STYLE}`,
};
