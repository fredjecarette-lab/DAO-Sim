// The Chronicle's paintings and the painted pages of the themed books (types.ts).
import type { ChroniclePlateSpec, PlatePrompts } from "./types";

export const CHRONICLE_PLATES: ChroniclePlateSpec[] = [
  {
    id: "prologue",
    title: "The Page You Refused",
    caption: "Ten thousand years ago, on the summit of the sect you had founded, you read the part Heaven had written for you and tore it in two.",
  },

  // Chapter I · Ashes of Cloudpeak
  {
    id: "1_1",
    beatId: "ch1_b1",
    title: "The Altar in the Ash",
    caption: "You woke on a cracked altar in a stranger's starved body, beside a tablet where someone had chiselled away your name.",
  },
  {
    id: "1_2",
    beatId: "ch1_b5",
    title: "A Red Parasol",
    caption: "Ye Wan'er folded her red parasol at your broken gate, studied your borrowed face, and laughed.",
  },

  // Chapter II · The Exiled Genius
  {
    id: "2_1",
    beatId: "ch2_b3",
    title: "Tea on the Beast",
    caption: "When Lin Feng burst through the bamboo to save the Saintess, he found the beast already dead and the two of you taking tea on its back.",
  },
  {
    id: "2_2",
    beatId: "ch2_b5",
    title: "The Old Soul Rises",
    caption: "Elder Mo rose out of the ring like smoke and whispered the name Heaven had erased, while Lin Yue held your sleeve in the dark.",
  },

  // Chapter III · Lotus and Lantern
  {
    id: "3_1",
    beatId: "ch3_b1",
    title: "Strays on the Stair",
    caption: "Bai Ruoxi lost to you in three exchanges on the broken stair, while Shen Lian climbed past with a cracked cauldron on her back to judge your ruined hall.",
  },
  {
    id: "3_2",
    beatId: "ch3_b4",
    title: "Wine in the Steam",
    caption: "Chi Lian received you in the steam of her own hot spring with a cup of wine, beneath a red scar in the sky that she would not look at.",
  },

  // Chapter IV · The Golden Ledger
  {
    id: "4_1",
    beatId: "ch4_b1",
    title: "The Vow at the Banquet",
    caption: "When Fang Yi rose trembling to swear that the whole hall would one day kneel to him, you alone mouthed the words along with him.",
  },
  {
    id: "4_2",
    beatId: "ch4_b2",
    title: "The Woman in Grey",
    caption: "Gu Qingcheng opened the Upper Court's stolen ledger by lamplight and showed you your own name in black ink beside Patriarch Cang's seal.",
  },

  // Chapter V · Bamboo and Cauldron
  {
    id: "5_1",
    beatId: "ch5_b2",
    title: "Leaves in Her Hair",
    caption: "Yao Ling sat barefoot among your spirit grass with leaves in her hair and told you, brightly, that the Sanctuary's cauldron dreamed of eating her.",
  },
  {
    id: "5_2",
    beatId: "ch5_b4",
    title: "The Nine-Pattern Pill",
    caption: "In the Sanctuary's great hall the heaven-sent cauldron yielded a perfect pill, then turned its hunger on the herb spirit standing behind you.",
  },

  // Chapter VI · The Frost Crown
  {
    id: "6_1",
    beatId: "ch6_b1",
    title: "A Letter in the Snow",
    caption: "On the first night of your Golden Core a star fell into your courtyard and left a letter in the snow, written in the Script's own hand.",
  },
  {
    id: "6_2",
    beatId: "ch6_b4",
    title: "The Snow Queen's Hall",
    caption: "Queen Leng Shuang received you in a throne room so cold that your breath fell as crystals, and told you what became of those who named her destiny.",
  },

  // Chapter VII · Ash and Iron
  {
    id: "7_1",
    beatId: "ch7_b1",
    title: "The Remembered God",
    caption: "Duan Lie marched into the Wastes at the head of twelve mercenary banners, a war-god who had already written your defeat and had only to fight it.",
  },
  {
    id: "7_2",
    beatId: "ch7_b3",
    title: "Two Veterans, One Pass",
    caption: "Yan Feiyan and Tie Shan drank a whole night away in the snow of the pass, and by morning the Iron Mountain held it for you.",
  },

  // Chapter VIII · The Velvet Throne
  {
    id: "8_1",
    beatId: "ch8_b2",
    title: "Your Face at the Gate",
    caption: "Mei Ying met you at the gate of the Velvet Abyss wearing your own face, and laughed when you told her the eyes were too kind.",
  },
  {
    id: "8_2",
    beatId: "ch8_b4",
    title: "Dinner Before the Eclipse",
    caption: "Empress Ye Mo poured your wine herself on the night before the eclipse, with her silent executioner standing behind her chair.",
  },

  // Chapter IX · The Upper Tribunal
  {
    id: "9_1",
    beatId: "ch9_b2",
    title: "The Blank Page",
    caption: "Shen Yi raised her sword to arrest you, found your page in Heaven's registry blank, and hesitated for the first time in her life.",
  },
  {
    id: "9_2",
    beatId: "ch9_b4",
    title: "An Evening's Alliance",
    caption: "Empress Hua Qing read Gu Qingcheng's last ledger very slowly across the Jade Hall, and a decade's enmity became an evening's alliance.",
  },

  // Chapter X · The Starfall Oracle
  {
    id: "10_1",
    beatId: "ch10_b3",
    title: "What Was on Your Page",
    caption: "In the oldest volume in her tower, Xing Lan showed you the page Heaven had scraped away: you, ten thousand years ago, with your hand on the Scribe's pen.",
  },
  {
    id: "10_2",
    beatId: "ch10_b5",
    title: "Eight Constellations",
    caption: "Every star in the Court went out at once, and came back as eight young men with swords, the heroes the Script meant to write again.",
  },

  // Chapter XI · Crimson Eclipse
  {
    id: "11_1",
    beatId: "ch11_b1",
    title: "The Gate Against the Sky",
    caption: "Beneath your Mountain Gate, raised at last against the red sky, Chi Lian told you why she had not spoken to her grandmother in three hundred years.",
  },
  {
    id: "11_2",
    beatId: "ch11_b4",
    title: "The Echo War",
    caption: "At the mouth of the wound the Script matched each perfect hero with the heroine it had once written for him, and every one of them fought for you instead.",
  },

  // Chapter XII · The Pen of Heaven
  {
    id: "12_1",
    beatId: "ch12_b3",
    title: "The Scribe at Its Desk",
    caption: "The Scribe waited at its desk in borrowed faces that flickered as it spoke, the last and longest of them yours, while your whole court filled the aisle behind you.",
  },
  {
    id: "12_2",
    beatId: "ch12_b4",
    title: "The Black Cut Away",
    caption: "One by one your companions cut the black from their own threads and stepped to your side, and for the first time in all of history the pen hesitated.",
  },
];

/** By "chronicle_<id>" for the plates, and "<book id>_page" / "<book id>_page_dark" (book id: a realm maiden's
 *  companion id, or "chronicle") for the painted pages. */
export const CHRONICLE_PROMPTS: PlatePrompts = {
  // ── The Chronicle's plates (9:16 full-screen portraits) ─────────────────────────────────────────────
  chronicle_prologue:
    "The Sovereign as he was ten thousand years ago, the founder of Cloudpeak Sect in the full robes of a sect master, stands alone at the brink of Cloudpeak's highest terrace at the height of its glory, tearing a vast unrolled scroll of light in two with both hands. Above him the Heavenly Script hangs across the whole sky as columns of glowing gold brushstrokes (abstract marks that read as calligraphy but form no legible characters), and the torn edge of the page flares white where it parts. In the foreground his wind-whipped sleeves and the torn halves of the scroll fill the lower third; in the middle distance the splendid sect spreads down the mountain in tiers of halls, bridges and lanterns, its disciples tiny and looking up; in the far distance cloud sea and mountain peaks fade into gold haze. The light pours down from the Script, warm gold against cool jade-blue shadows, with the first thin crack of storm red at the top edge, a warning of the Correction to come. The mood is defiance on the eve of catastrophe, grand and still, and the eye runs from the tearing hands up the columns of gold into the sky. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_1_1:
    "The Sovereign, newly reborn in a thin, starved young body, rises on one elbow from a cracked stone altar in the ruins of Cloudpeak at dawn, ash on his hands and in his hair. In the foreground the broken altar and his ash-dark fingers, spread on the stone, catch the first light; beside him in the middle ground stands an old stone tablet with its carved name chiselled away into a raw scar. Behind rise toppled halls, a gate split in two, weeds through flagstones, and in the far distance the ridge falls away into a sea of cold morning cloud. Faint threads of pale blue Spirit Vein light seep up between the cracked flagstones toward him, like something loyal waking. Palette of ash grey, cold dawn blue and a single warm gold ray across his face; the mood is desolate but quietly ominous, a man taking stock of his own grave. Compose it tall so the eye climbs from his hand on the altar to his face, then to the defaced tablet. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_1_2:
    "Ye Wan'er of the Crimson Moon stands on the top step of Cloudpeak's broken gate in the morning after rain, her red parasol just folded and resting on her shoulder, laughing as she studies the Sovereign. The Sovereign, still lean and plainly dressed, stands a few steps above her in the lower foreground, seen from behind and to one side, so that she is the face of the picture. Behind her the split gate pillars frame her, wet moss glitters on the old stone stair that falls steeply away down the slope, and far below lies a misty green valley. Her red parasol and gown are the only saturated colour in a world of wet grey stone, pale mist and soft green; the light is clean and silvery. The mood is amused danger, a predator who has found the best seat in the house. The eye goes straight to the red parasol and her bright, appraising smile. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_2_1:
    "In a moonlit bamboo grove in Azure Mist, the Sovereign and Su Qingxue, Saintess of Azure Peak, sit calmly side by side on the back of a huge slain spirit beast, sharing tea from small cups, while the young hero Lin Feng bursts through the bamboo below them with his sword blazing gold, frozen in astonishment. The fallen beast, scaled and horned, fills the middle ground like a hill; the two tea-drinkers sit high on it in the upper half, Su Qingxue turning to look down at the intruder with perfect, polite puzzlement. Lin Feng is in the lower foreground, mid-stride, splintered bamboo flying around him, his golden sword light the brightest thing in the frame. Above, tall bamboo stems rise into blue mist and a pale moon. Palette of cool silver-green, misty blue and Lin Feng's hot gold; the mood is comic deflation, a rescue that arrives to find nothing left to rescue. The eye climbs from his blade up to the serene tea cups. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_2_2:
    "At night in wet grass beside an Azure Mist lotus spring, Elder Mo, an old cultivator made of grey-blue smoke, rises tall out of the ring on Lin Feng's hand and stares down at the Sovereign with horrified recognition. Lin Feng stands slack and possessed in the middle ground, his eyes beginning to glow, the old soul's smoke pouring up from his raised hand into a looming face that fills the upper half of the frame. In the lower foreground the Sovereign stands with his meridians faintly alight beneath his robes, and Lin Yue presses close behind him, holding his sleeve with both hands, a thin black thread coiling from her wrist into the dark. Behind them dark bamboo and drifting mist, a few lotus lanterns on the water. Palette of deep night blue, smoke grey and the cold glow of the ring, with the black thread as a sharp accent; the mood is dread on the night Heaven chose for her death. The eye goes from Lin Yue's hands on the sleeve up the smoke to the old ghost's face. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_3_1:
    "On Cloudpeak's long, broken stone stair in bright afternoon, Bai Ruoxi, a proud Frostveil heiress in white and pale blue, staggers back with her sword knocked aside by the Sovereign, who stands two steps above her with one hand behind his back, unhurried. In the middle ground behind them Shen Lian climbs past the duel without stopping, a cracked bronze cauldron strapped on her back, glancing at the fight with a debt collector's scowl as she heads for the ruined Alchemy Hall at the top. At the summit, the half-collapsed hall with its fallen roof and cold furnace; below, the stair plunges into green valley mist. Palette of sunlit grey stone, Bai Ruoxi's frost white, Shen Lian's earthy alchemist's colours and the dull bronze of the cauldron; the mood is lively and wry, a ruin that strays keep wandering into. Compose the stair as a strong diagonal so the eye runs from the clash of swords up past Shen Lian to the ruined hall. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_3_2:
    "Demoness Chi Lian lounges in the steaming water of her own hot spring in the Crimson Lotus Gorge at dusk, shoulders bare above the water, offering a cup of wine to the Sovereign, who sits fully robed on a rock at the spring's edge. In the foreground red lotus pads and blossoms float on the steaming water, with Chi Lian's dark hair spreading across it; the Sovereign is in the middle ground, accepting the cup. Behind them red cliffs rise into steam, and high above in the darkening sky runs the old red scar of the Crimson Eclipse, glowing faintly; Chi Lian's face is turned deliberately away from it. Palette of deep crimson, lotus pink, warm steam and the bruised purple of dusk, lit from below by the warm water and above by the scar's red glow. The mood is languid, sensual and wary, a queen who will not be tamed and will not look up. The eye goes from her cup to her averted face, then up to the scar. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; tasteful, nothing explicit; no text or lettering anywhere in the image.",

  chronicle_4_1:
    "A great lantern-lit banquet hall in the Jade Merchant Metropolis, lacquer columns, gold screens and long tables of silk-clad guests, at the moment the young man Fang Yi, shabby and trembling with humiliation, rises from his seat with a fist clenched to swear his vow of revenge. Across from him the heiress's family sits in contemptuous silk, and a torn engagement letter lies on the floor between them, while the hall recedes deep behind, crowded with staring faces and hanging lanterns. In the foreground, at the corner of a guest table, the Sovereign sits as a polite provincial guest, cup in hand, his lips moving very slightly as he mouths the words along with the hero. Palette of red lacquer, gold and jade green, with warm lantern light and a cold pale light falling on Fang Yi alone like a stage spot. The mood is a famous scene being played exactly to script, and one man in the audience who knows the lines. The eye travels from the Sovereign's quiet smile in the foreground to Fang Yi's raised fist. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_4_2:
    "In a dim guest room in the Metropolis at night, Gu Qingcheng, in plain grey with her hood half down, sits at a low table opening a thick cipher ledger toward the Sovereign, who stands just inside the door with the night city glimmering behind him. A single oil lamp on the table lights the open pages (dense columns of cipher marks and a crimson seal impression, all illegible) and her calm, intelligent face from below. In the foreground the ledger and her slender hand pinning the page; in the middle ground the Sovereign leaning in; in the background a latticed window onto the harbour lanterns and dark rooftops. Palette of deep shadow, ink black and warm amber lamplight, with the red of the seal as the one bright accent. The mood is a quiet conspiracy, the first glimpse of who has been paying for your death. The eye goes from the seal on the page to her eyes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_5_1:
    "Yao Ling, a three-hundred-year-old lingzhi spirit in a girl's shape, sits barefoot among the green rows of Cloudpeak's herb terrace in morning sun, leaves and tiny mushrooms in her hair, cheerfully chatting to a clump of glowing spirit grass that leans toward her. The Sovereign crouches beside her in the middle ground, listening with grave courtesy, a watering gourd in his hand. In the foreground, large herb leaves and dewdrops frame the picture; behind them the terraces step down the restored slope to the mountain gate and soft clouds, and on the path at the top edge, Gu Wen, the Sanctuary's master physician, has just arrived to fetch her home and stands pausing, half-smiling. Palette of fresh jade green, dew silver and warm sunlight, with a faint shimmer of spirit light around the plants. The mood is gentle, funny and slightly eerie, a sweet girl calmly describing being eaten. The eye rests on Yao Ling's bright face and the leaning grass. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_5_2:
    "The Pill Conference in the Emerald Bamboo Sanctuary's great hall: a heaven-sent bronze cauldron in the centre has just opened, and a perfect pill with nine glowing patterns hovers above it, while thin, hungry green-gold threads uncoil from the cauldron and reach across the hall toward Yao Ling, who stands frightened behind the Sovereign. The young alchemist Mu Qingyang stands beside the cauldron, his triumph turning to horror. In the foreground the Sovereign's own furnace sits quiet and intact, and he steps half in front of Yao Ling, one arm out. The hall rises tall around them, bamboo pillars and tiers of watching cultivators in green robes, frozen mid-gasp, with Shen Lian in the crowd at one side. Light pours from the pill in pale gold, the reaching threads glow sickly green, and the hall's shadows are deep jade; the mood is wonder curdling into dread. The eye goes from the nine-pattern pill down the reaching threads to the girl. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_6_1:
    "Night in a snow-covered Cloudpeak courtyard: a small falling star has just come to rest in the snow, and around it, glowing pale gold, a short letter is written into the snow itself in small star-shaped strokes (abstract marks, no legible characters). The Sovereign kneels at the edge of the glowing letter, reading, and Bai Ruoxi stands behind his shoulder reading too, her face gone pale. In the foreground the glowing letter and the soft crater of the fallen star fill the bottom of the frame; in the middle ground the two figures; behind them snowy roofs and a bare plum tree; above, a deep starry sky with the bright trail of the star still fading. Palette of midnight blue, snow white and soft star gold. The mood is hushed and uncanny, a letter from someone who should not exist. The eye goes from the glowing marks to Bai Ruoxi's stricken face, then up the star's trail. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_6_2:
    "Queen Leng Shuang sits on an ice throne at the far end of her hall in Frostveil, her pale face composed and dangerous, as the Sovereign stands before her and his breath falls from his lips as tiny glittering crystals. The hall is tall and narrow, columns of blue ice, frost-crusted banners and a floor of frozen mirror that reflects them both; three empty seats at one side hint at her three dead uncles. In the foreground the Sovereign's back and shoulders, frost forming on his sleeves; in the middle distance a long aisle of ice; at the top, the throne, crowned by a halo of icicles catching cold light from a high window. Palette of silver, glacier blue and white, with one thin line of gold on her crown. The mood is regal, cold and quietly testing. The eye runs up the frozen aisle to her eyes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_7_1:
    "Duan Lie, a young general who remembers being a god of war, rides at the head of twelve mercenary banners across the black sand of the Ashen Blade Wastes, his sword raised, his armour glowing like molten bronze. Through the air around him coils a thick bronze thread of destiny, wrapping around a ghostly, not-yet-real battlefield of phantom armies in the sky behind him. In the foreground the black sand and a fallen helm; in the middle ground Duan Lie on a warhorse, ranks of banners stretching behind him; in the far distance smoking volcanoes under an ash-orange sky. Palette of black, ember orange and burning bronze, with the phantom armies in pale ash grey. The mood is overwhelming certainty, a conqueror who has already written the ending. The eye goes from his raised blade along the bronze thread to the phantom battle in the sky. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_7_2:
    "In a narrow mountain pass between black cliffs, where light snow falls on ash, two grey veterans sit on rocks beside a small campfire sharing a wine jar through the night: Yan Feiyan, the legion marshal, and Tie Shan, the Iron Mountain, a huge man with an old shield propped beside him. In the foreground the crackling fire, the wine jar and their scarred hands; in the middle ground their weathered faces mid-laugh; behind them the pass's fortified wall and, beyond it, the faint campfires of a distant army on the plain. At the top of the frame the dark cliffs part on a thin strip of dawn sky, pale grey-gold, beginning to lighten. Palette of warm firelight against blue-black stone, white snow and grey ash. The mood is quiet, warm and weary, old soldiers deciding something without saying so. The eye rests on the fire and the two faces, then rises to the dawn. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_8_1:
    "At the great gate of the Velvet Abyss city, a figure who looks exactly like the Sovereign stands in his robes facing the real Sovereign, both in the frame, and the double's outline is beginning to shimmer and dissolve into Mei Ying, last of the nine-tailed foxes, laughing, nine pale fox tails fanning out behind her as the illusion falls. In the foreground the real Sovereign, seen from three-quarter behind, unflinching; in the middle ground the half-dissolved double, one side still his face, the other her own; behind, a towering gate of black lacquer and silk banners, with smoke, peony lanterns and the dense rooftops of the Abyss beyond. Palette of deep plum, black velvet, magenta peony and the silver-white of her tails. The mood is playful and dangerous, a test passed. The eye goes from the split face to her fanned tails. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_8_2:
    "A private dining chamber in the Velvet Abyss palace at night, before the eclipse: Empress Ye Mo, magnificent in black and magenta, leans across a long lacquer table to pour wine for the Sovereign with her own hand, while her executioner Yan Luo stands silent and still behind her high-backed chair. In the foreground the table, the wine arcing from the jug into his cup, a bowl of soup and a peony in a vase; in the middle ground the two diners facing each other, her smile knowing; behind, Yan Luo's tall dark figure and a round window where the moon is just beginning to be eaten by shadow. Palette of black lacquer, wine red, peony magenta and candle gold. The mood is elegant menace, two people who have both read the ending. The eye goes from the pouring wine to her eyes, then to the eclipsing moon above the executioner. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_9_1:
    "On a white jade avenue in the Upper Realm's citadel, Shen Yi, the Nine-Heavens sword fairy, stands with her sword raised to arrest the Sovereign, while a great floating registry scroll unrolls beside her, its page glowing and completely blank where his entry should be. Her flawless face is caught in the instant of her first hesitation, the sword tip wavering. In the foreground the Sovereign stands relaxed, hands folded in his sleeves; in the middle ground Shen Yi and the blank, shining page; behind, Tribunal guards in white and gold, jade towers and a sea of cloud far below the citadel's edge. Palette of white jade, cloud silver and cold celestial gold, with the blank page brightest of all. The mood is still and charged, a perfect blade finding its first crack. The eye goes from her sword tip to the blank page, then to her face. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_9_2:
    "The Jade Hall of the Upper Heavens by lantern light: Empress Hua Qing sits at a long jade table reading a thick ledger very slowly, while Gu Qingcheng stands opposite her with one hand still resting on its cover, the two rivals locked in a long gaze. The Sovereign stands a little behind Gu Qingcheng, and near the great doors in the background Marshal Ling Xiao is unbuckling his Tribunal sash. In the foreground the ledger and the Empress's jewelled hand on a page; in the middle ground the two women; behind them towering pillars carved with sun rays and golden clouds, and flickering lanterns. Palette of imperial gold, white jade, lacquer black and warm lantern amber. The mood is tense and then turning, an old enmity giving way. The eye goes from the ledger page to the Empress's face, then back to the Marshal at the door. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_10_1:
    "In Saintess Xing Lan's star observatory at the rim of the sky, Xing Lan, who has looked twenty-two for five hundred years, kneels beside the Sovereign over an enormous ancient book, and from its open, scraped-thin page rises a glowing vision in gold and starlight: a lone figure, the Sovereign as he was ten thousand years ago, climbing beyond the sky to a vast shadowed desk and laying his hand on a great brush. In the foreground the open book and their two faces lit from below; in the middle ground the rising vision; behind it, the observatory's dome open to a deep violet sky full of stars. Her golden thread, beautiful and heavy as a chain, trails across the floor. Palette of deep violet, star white and soft gold. The mood is revelation, wonder and grief together. The eye climbs from the page up through the vision to the hand on the brush. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_10_2:
    "Over the Starfall Celestial Court, a palace built on the bones of fallen stars, every star has just reappeared in eight vast constellations across the night sky, each shaped like a young man with a sword, outlined in cold white points: the eight Sons of Destiny written again. On a high terrace in the lower third, the Sovereign stands with Saintess Xing Lan beside him, looking up, and around them his court is gathering without being called: healers with medicine chests, figures sharpening blades, and Ye Wan'er with her red parasol, smiling up at the sky. In the middle distance pale bone-white towers and stairs fall away into the dark. Palette of indigo and violet night, starlight white, the faint gold of the palace and one warm note of red parasol. The mood is the calm before the last battle, awe and resolve. The eye climbs from the small figures on the terrace up into the towering star-heroes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_11_1:
    "At dusk on the steps of Cloudpeak's Mountain Gate, raised so high that its great arch now stands against the sky itself, Demoness Chi Lian sits beside the Sovereign with her knees drawn up, speaking quietly, her usual mischief gone. Above and beyond the arch the Crimson Eclipse, a vast red wound with a dark eaten moon at its heart, fills the upper half of the sky, and masons on scaffolds still work high on the gate. In the foreground the worn stone steps and a forgotten wine cup at her side; in the middle ground the two of them small beneath the enormous arch; far below, the clouds and the sect's terraces in shadow. Palette of red corona and crimson cloud against the cool grey of stone and dusk violet. The mood is intimate and solemn, a family story told at the edge of the world. The eye goes from Chi Lian's face up through the arch into the red wound. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_11_2:
    "The Echo War at the mouth of the Crimson Eclipse: on a plain of red stone under a torn crimson sky, eight perfect golden hero-Echoes and their conjured phantom armies clash with the Sovereign's court. In the foreground Su Qingxue cuts down Lin Feng's golden Echo in one clean stroke; in the middle ground Chi Lian's fire and Ming Yue's pipa music, drawn as rings of sound and flame, drown another Echo, Queen Leng Shuang freezes a third mid-lunge in a pillar of ice, and Dugu Xue and War-Queen Feng Ling charge side by side at a bronze-armoured war-god Echo. The Sovereign stands high on a red rock in the upper middle, robes streaming, directing nothing, simply watching his people win. Behind, the wound in the sky glows like an eclipse corona over the whole battle. Palette of blood red, black stone, hero gold, ice blue and flame orange. The mood is triumphant chaos, prizes who chose their own side. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_12_1:
    "Deep in the endless library beyond the sky, the Scribe of Ten Thousand Fates sits at a vast, ink-stained desk lit by a single hanging lamp, a robed figure with no face of its own: in place of a face, borrowed faces flicker and overlap like reflections in water, Elder Mo, Cardinal Yin, Patriarch Cang, a young Xing Lan and, clearest of all, the Sovereign's own. The Sovereign stands before the desk in the lower middle, seen from behind and to one side. Behind him his whole court fills the aisle between towering shelves of books, dozens of companions standing silent and still, receding into gloom. In the foreground the edge of the desk, an inkstone and a wet brush; above, shelves rise out of sight into darkness and drifting paper. Palette of old parchment, ink black, lamp gold and the ghostly pale of the faces; the mood is hushed confrontation with the author of everything. The eye goes to the flickering faces, then back down the aisle of the court. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_12_2:
    "In the library beyond the sky, the Sovereign stands perfectly still at the centre while his companions around him cut the black from their own threads: Lin Yue, Ye Wan'er, Su Qingxue, Chi Lian, Leng Shuang, Xing Lan and others, each slicing or tearing a thick black thread from her wrist with a blade, a hand or a flame, the severed black curling away into smoke, and each taking a step toward him. Each companion's thread beneath shines back to its own colour, gold, red and grey, all leading to the Sovereign. In the foreground the falling black threads and a woman's hand mid-cut; in the middle ground the ring of companions closing around him; above, at the top of the frame, a giant shadowy hand holding a brush has stopped in mid-air, a drop of ink trembling at its tip. Palette of parchment gold and ink black, with the threads in vivid colour. The mood is loyalty as rebellion, quiet and overwhelming. The eye goes from the cut threads to the Sovereign, then up to the hesitating brush. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  // ── Painted pages (9:16 backgrounds laid very faint, about 15%, behind each book's text) ──────────────
  yunxi_page:
    "A painted page for Fairy Yun Xi's book: Azure Mist Spirit Valley by day, on pale jade-white paper tones. Banks of soft mist and auspicious cloud scrolls gather along the top edge, with the faint tips of misty peaks and a few bamboo stems emerging from them, and again along the bottom edge, where a still lotus spring and drifting cloud bands curl inward. The middle two thirds are almost empty: blank pale mist, very low contrast, nothing that could fight with text laid over it. No figures, or at most a tiny distant crane in flight; no text. Palette of jade white, misty celadon and the palest silver blue. Painterly Chinese ink-and-colour wash, soft and airy, suited to lie very faint behind writing.",
  yunxi_page_dark:
    "A painted page for Fairy Yun Xi's book: Azure Mist Spirit Valley at night, dark-toned. Moonlit mist banks and auspicious cloud scrolls gather along the top edge around a pale full moon, and along the bottom edge, where a lotus spring holds the moon's reflection and a few small floating lanterns. The middle two thirds stay a calm, nearly flat deep teal darkness with only the faintest drift of mist, low in contrast so light text reads easily over it. No figures, or only a tiny distant crane against the moon; no text. Palette of moonlit teal, deep blue-green and soft silver. Painterly Chinese ink-and-colour wash, quiet and atmospheric, suited to lie very faint behind writing.",

  chilian_page:
    "A painted page for Demoness Chi Lian's book: the Crimson Lotus Gorge by day, on pale warm paper tones. Red lotus blossoms and pads, curling steam from the hot springs and small tongues of flame gather along the bottom edge; along the top edge, the rim of red cliffs and a soft wash of warm steam, with the faintest hint of the red scar in the sky. The middle two thirds are pale blush and cream, almost blank, very low in contrast and detail. No figures, no text. Palette of cream, lotus pink, soft vermilion and warm ochre. Painterly Chinese ink-and-colour wash, warm and hazy, suited to lie very faint behind writing.",
  chilian_page_dark:
    "A painted page for Demoness Chi Lian's book: the Crimson Lotus Gorge at night, dark-toned like charred paper. Glowing embers drift up from dark red lotus blossoms and small flames along the bottom edge, where the hot springs give off a faint red glow; along the top edge the red scar of the Crimson Eclipse glows across a night sky above silhouetted cliffs, with a few hanging lanterns. The middle two thirds are a soft, even charcoal-red darkness with only sparse, faint embers, low in contrast. No figures, no text. Palette of charcoal, deep crimson and ember orange. Painterly Chinese ink-and-colour wash, smouldering and quiet, suited to lie very faint behind writing.",

  fengzhi_page:
    "A painted page for Princess Feng Zhi's book: the Jade Merchant Metropolis by day, on pale imperial paper tones. Along the top edge, the sweeping roofs of a palace and harbour gate with an imperial key-fret border pattern running beneath them, and a scatter of square-holed cash coins like falling petals; along the bottom edge, a calm harbour with the prows of trading junks and a second band of key-fret lattice. The middle two thirds are pale ivory and soft jade, nearly blank, very low in contrast. No figures, or only tiny distant boatmen; no text. Palette of ivory, pale jade, muted gold and faint plum. Painterly Chinese ink-and-colour wash, refined and courtly, suited to lie very faint behind writing.",
  fengzhi_page_dark:
    "A painted page for Princess Feng Zhi's book: the Jade Merchant Metropolis at night, dark-toned like plum lacquer. Along the top edge, palace roofs outlined in lantern light and a band of imperial key-fret in soft gold, with a few gold cash coins glinting; along the bottom edge, the night harbour with lantern-hung junks reflected in dark water and a second fret band. The middle two thirds are an even, deep plum-black lacquer with the faintest gold dust, low in contrast. No figures, or only tiny lantern-bearers far off; no text. Palette of plum lacquer, black and warm gold. Painterly Chinese ink-and-colour wash, rich and quiet, suited to lie very faint behind writing.",

  xuanji_page:
    "A painted page for Matron Xuan Ji's book: the Emerald Bamboo Sanctuary by day, on pale green-tinged paper. Sprigs and leaning stems of bamboo reach down from the top edge with fine leaves, and along the bottom edge a healing spring among mossy stones and young bamboo shoots, with a curl of steam. The middle two thirds are soft pale celadon mist, almost blank, low in contrast and detail. No figures, no text. Palette of pale celadon, fresh jade green and soft cream. Painterly Chinese ink-and-colour wash in the manner of bamboo ink painting, serene, suited to lie very faint behind writing.",
  xuanji_page_dark:
    "A painted page for Matron Xuan Ji's book: the Emerald Bamboo Sanctuary at night, dark-toned. Dark bamboo stems and jade leaves catch moonlight along the top edge beneath a crescent moon, and along the bottom edge the healing spring glimmers among stones, with a few fireflies and a single small lantern. The middle two thirds are a calm, deep green-black grove darkness with only faint leaf shadows, low in contrast. No figures, no text. Palette of deep pine green, jade highlights and silver moonlight. Painterly Chinese ink-and-colour wash, still and cool, suited to lie very faint behind writing.",

  lengshuang_page:
    "A painted page for Queen Leng Shuang's book: the Frostveil Domain by day, on pale silver-white paper. A lattice of fine ice cracks and frost feathers creeps in from the top edge, with the faint spires of an ice palace and falling snowflakes; along the bottom edge, a frozen lake with crazed ice and snow-laden pines. The middle two thirds are pale, nearly blank snow-light, very low in contrast. No figures, no text. Palette of white, pale silver and glacier blue. Painterly Chinese ink-and-colour wash, crisp and cold, suited to lie very faint behind writing.",
  lengshuang_page_dark:
    "A painted page for Queen Leng Shuang's book: the Frostveil Domain at night, dark-toned midnight blue. Silver frost and ice-crack lattice glints along the top edge beneath a cold moon and a few stars, with snowflakes drifting; along the bottom edge, the frozen lake reflects the moon and the faint lights of the ice palace. The middle two thirds are an even midnight blue with only sparse faint snowflakes, low in contrast. No figures, no text. Palette of midnight blue, silver and pale ice light. Painterly Chinese ink-and-colour wash, hushed and wintry, suited to lie very faint behind writing.",

  fengling_page:
    "A painted page for War-Queen Feng Ling's book: the Ashen Blade Wastes by day, on pale ash-grey paper. Along the bottom edge, crossed spears and a few tattered mercenary banners stand in black sand with drifting embers, and along the top edge distant smoking volcanoes and slanted sword-cut strokes of wind-blown ash. The middle two thirds are pale warm ash haze, almost blank, very low in contrast. No figures, or only tiny distant riders; no text. Palette of ash grey, warm sand, iron grey and a few ember-orange sparks. Painterly Chinese ink-and-colour wash, rough-brushed and windswept, suited to lie very faint behind writing.",
  fengling_page_dark:
    "A painted page for War-Queen Feng Ling's book: the Ashen Blade Wastes at night, dark-toned like dark iron. Along the bottom edge, crossed spears and banners stand silhouetted against the red glow of campfires and drifting embers; along the top edge, volcanoes glow faintly orange beneath a smoky, starless sky. The middle two thirds are an even iron-dark darkness with only a few faint sparks, low in contrast. No figures, or only tiny distant silhouettes by a fire; no text. Palette of dark iron, charcoal and ember orange. Painterly Chinese ink-and-colour wash, smouldering, suited to lie very faint behind writing.",

  yemo_page:
    "A painted page for Empress Ye Mo's book: the Velvet Abyss by day, on pale dusky-rose paper tones. Lush peonies in a soft damask pattern, with silk drapes and curling incense smoke, gather along the top edge, and along the bottom edge more peony blooms and the curved rooftops of the Abyss city fading into haze. The middle two thirds are pale rose and ivory, nearly blank, very low in contrast. No figures, no text. Palette of pale rose, ivory, soft magenta and muted plum. Painterly Chinese ink-and-colour wash, opulent but faint, suited to lie very faint behind writing.",
  yemo_page_dark:
    "A painted page for Empress Ye Mo's book: the Velvet Abyss at night, dark-toned like black velvet. Magenta peony blooms glow softly along the top and bottom edges, among smoke, silk and a few red paper lanterns, with the dark palace roofs of the Abyss at the bottom edge under a thin moon. The middle two thirds are an even black-velvet darkness with only a faint damask sheen, low in contrast. No figures, no text. Palette of black velvet, deep plum and glowing magenta. Painterly Chinese ink-and-colour wash, seductive and quiet, suited to lie very faint behind writing.",

  huaqing_page:
    "A painted page for Empress Hua Qing's book: the Immortal Citadel of the Upper Heavens by day, on pale gold-cream paper. Radiating sun-rays and auspicious golden cloud scrolls spread from the top edge around the tips of white jade towers; along the bottom edge, a sea of golden clouds and the white jade balustrades of the floating citadel. The middle two thirds are pale luminous cream, nearly blank, very low in contrast. No figures, no text. Palette of cream, white jade, soft gold and the palest sky blue. Painterly Chinese ink-and-colour wash, radiant and imperial, suited to lie very faint behind writing.",
  huaqing_page_dark:
    "A painted page for Empress Hua Qing's book: the Immortal Citadel at night, dark-toned like black lacquer. Golden cloud scrolls and gold-leaf rays fan from the top edge around a high moon and the lit windows of jade towers; along the bottom edge, the cloud sea lies silvered below lantern-lit balustrades. The middle two thirds are an even black-lacquer darkness with only the faintest gold flecks, low in contrast. No figures, no text. Palette of black lacquer, gold leaf and moon silver. Painterly Chinese ink-and-colour wash, majestic and still, suited to lie very faint behind writing.",

  xinglan_page:
    "A painted page for Saintess Xing Lan's book: the Starfall Celestial Court by day, on pale lavender-white paper tones. Along the top edge, faint star fields and constellation lines drawn as fine dotted ink in a pale sky, with the bone-white spire of an observatory; along the bottom edge, pale stair-terraces of the palace built on fallen stars, with a few star fragments in the clouds. The middle two thirds are pale lavender haze, nearly blank, very low in contrast. No figures, no text. Palette of lavender white, pale violet and soft star gold. Painterly Chinese ink-and-colour wash, dreamy and luminous, suited to lie very faint behind writing.",
  xinglan_page_dark:
    "A painted page for Saintess Xing Lan's book: the Starfall Celestial Court at night, dark-toned deep violet. Dense glowing star fields and constellations fill the top edge above the silhouette of the observatory tower, and along the bottom edge the palace's pale terraces glimmer with small lanterns among drifting cloud. The middle two thirds are an even deep violet night with only sparse faint stars, low in contrast. No figures, no text. Palette of deep violet, indigo and star white. Painterly Chinese ink-and-colour wash, vast and quiet, suited to lie very faint behind writing.",

  chiyue_page:
    "A painted page for Matriarch Chi Yue's book: the Crimson Eclipse Abyss by day, on pale rust-tinged paper. Along the top edge, an eclipse moon being eaten and returned in a row of phases, with a soft red corona and torn crimson cloud; along the bottom edge, red stone crags and cooled red lightning frozen into stair-like ridges. The middle two thirds are pale warm parchment with a faint rose blush, nearly blank, very low in contrast. No figures, no text. Palette of parchment, rust, soft crimson and ash. Painterly Chinese ink-and-colour wash, ancient and ominous, suited to lie very faint behind writing.",
  chiyue_page_dark:
    "A painted page for Matriarch Chi Yue's book: the Crimson Eclipse Abyss at night, dark-toned like blood-dark paper. A black eclipsed moon with a burning red corona sits in the top edge among a few crimson stars, and along the bottom edge dark red crags and veins of cooled red lightning glow faintly. The middle two thirds are an even blood-dark maroon darkness, low in contrast and detail. No figures, no text. Palette of maroon black, deep crimson and corona red. Painterly Chinese ink-and-colour wash, brooding and ancient, suited to lie very faint behind writing.",

  chronicle_page:
    "A painted page for the Chronicle, the Sovereign's annals: imperial parchment by day. Along the bottom edge, a hem of stylised sea waves in classic Chinese wave pattern, with the faint peaks of Cloudpeak and drifting cloud rising behind it; along the top edge, a band of red lacquer with fine gold-leaf scrollwork and a few auspicious clouds. The middle two thirds are warm aged parchment, nearly blank, with only a faint paper grain, very low in contrast. No figures, no text or seals. Palette of aged parchment, muted cinnabar red, gold leaf and ink grey. Painterly Chinese ink-and-colour wash, dignified and timeless, suited to lie very faint behind writing.",
  chronicle_page_dark:
    "A painted page for the Chronicle, the Sovereign's annals, by night: black lacquer and gold leaf. Along the bottom edge, a hem of sea waves picked out in gold leaf with Cloudpeak's silhouette under a moon; along the top edge, gold-leaf scrollwork and auspicious clouds, a few stars and a hanging lantern. The middle two thirds are an even, deep black-lacquer surface with only a faint warm sheen, low in contrast. No figures, no text or seals. Palette of black lacquer, gold leaf and a touch of dark cinnabar. Painterly Chinese ink-and-colour wash, solemn and rich, suited to lie very faint behind writing.",
};
