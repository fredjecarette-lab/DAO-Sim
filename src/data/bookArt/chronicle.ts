// The Chronicle's paintings and the painted pages of the themed books (types.ts).
import type { ChroniclePlateSpec, PlatePrompts } from "./types";

/** How every Chronicle plate's prompt ends; SENSUAL for the charged moments. */
const STYLE = "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.";
const SENSUAL =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; tasteful and suggestive, nothing explicit, every figure an adult; no text or lettering anywhere in the image.";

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
  {
    id: "1_3",
    beatId: "ch1_b4",
    title: "Torches on the Stair",
    caption:
      "Lin Yue came up the last broken steps of your gate in the rain with a bruised wrist, and the Lin clan's torches laughing on the stair below her.",
  },
  {
    id: "1_4",
    beatId: "ch1_b3",
    title: "The Script Writes an Era",
    caption:
      "Behind the torn world hung the Heavenly Script, writing the era as calmly as a recipe: the genius who would rise, the sister who would die, and the villain who would fall on cue.",
  },
  {
    id: "1_5",
    beatId: "ch1_b2",
    title: "The Tea-Terrace Maid",
    caption:
      "On the fifth breath your eyes opened differently, and the first thread you saw belonged to Su Tang, gossiping to herself up the slope, whose grey thread glinted every time she told a small lie.",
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
  {
    id: "2_3",
    beatId: "ch2_b2",
    title: "The Lid of a Teacup",
    caption:
      "Lu Chen finished his speech about slaying demons and charged, and you disarmed him with the lid of your teacup.",
  },
  {
    id: "2_4",
    beatId: "ch2_b1",
    title: "Luck Like Weather",
    caption:
      "Through Fate Sight you watched Lin Feng's luck pour off him like weather: arrows bent around him, treasures rolled to his feet, and in his ring an old soul lay coiled and waiting.",
  },
  {
    id: "2_5",
    beatId: "ch2_b4",
    title: "The One Unsmiling Face",
    caption:
      "When the whole valley laughed at your bow, Fairy Yun Xi, who could see a little of what you saw, did not.",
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
  {
    id: "3_3",
    beatId: "ch3_b3",
    title: "Across the Lantern Roofs",
    caption:
      "On the night of the lantern festival Hua Qian came for you across the rooftops, with a knife that had never missed and a sky full of lanterns to hide her.",
  },
  {
    id: "3_4",
    beatId: "ch3_b2",
    title: "Prizes on a Pink Thread",
    caption:
      "Chu Tianming's thread was gold braided with peach-blossom pink, and every woman in his pages had been written to fall for him on sight.",
  },
  {
    id: "3_5",
    beatId: "ch3_b5",
    title: "Quiet Hours in the Gorge",
    caption:
      "In the quiet hours before the hero came, Chi Lian lay laughing in your pavilion and watched his lantern climb the road to rescue her.",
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
  {
    id: "4_3",
    beatId: "ch4_b5",
    title: "Settling Accounts",
    caption:
      "Fang Yi came to settle accounts with his heavenly eye blazing, and the banquet hall broke apart around a guest who did not even need to stand up.",
  },
  {
    id: "4_4",
    beatId: "ch4_b6",
    title: "The Tribunal's Books",
    caption:
      "Above the clouds the Upper Tribunal balanced the books of every accident in the Nine Provinces, and your column was in deficit.",
  },
  {
    id: "4_5",
    beatId: "ch4_b4",
    title: "Two Pavilions, One Afternoon",
    caption:
      "You took tea with Princess Feng Zhi and Zhao Linyu on the same afternoon, in different pavilions, and left each of them certain you had come for her.",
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
  {
    id: "5_3",
    beatId: "ch5_b6",
    title: "Written Lightning",
    caption:
      "Your Golden Core was only half made when the Correction fell on Cloudpeak, not as lightning but as handwriting.",
  },
  {
    id: "5_4",
    beatId: "ch5_b1",
    title: "Heaven's Gifts Are Hungry",
    caption:
      "Through Fate Sight the heaven-sent cauldron was the brightest thing you had ever seen, and its threads were drinking every living herb for a hundred li.",
  },
  {
    id: "5_5",
    beatId: "ch5_b3",
    title: "You Had to Lean In",
    caption:
      "Xiu Yin asked for your help in a voice so soft that you had to lean in to hear it, holding out the whole formation mapped on a single sheet of paper.",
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
  {
    id: "6_3",
    beatId: "ch6_b3",
    title: "The Tomb's Guardians",
    caption:
      "The Frost Emperor's guardians were still awake, and you went through them chamber by frozen chamber with Ying Xue's arrows singing past your shoulder.",
  },
  {
    id: "6_4",
    beatId: "ch6_b6",
    title: "The Ladder of Realms",
    caption:
      "Your Nascent Soul opened its eyes partway up the ladder every cultivator climbs, from mortal dust to the edge of Heaven.",
  },
  {
    id: "6_5",
    beatId: "ch6_b2",
    title: "A Sabre on the Road",
    caption:
      "The road to Frostveil was blocked by Qin Shuang and her thunder sabre, and she wanted to fight everyone, beginning with you.",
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
  {
    id: "7_3",
    beatId: "ch7_b4",
    title: "Midnight Steel",
    caption:
      "Dugu Xue walked into your camp at midnight to find out what you were, and her sword asked the question for her.",
  },
  {
    id: "7_4",
    beatId: "ch7_b5",
    title: "Ten Thousand Battles Ago",
    caption:
      "The war-god's memories were never his own: the Script had taken them from a deity who died ten thousand battles ago and poured them into a boy of seventeen.",
  },
  {
    id: "7_5",
    beatId: "ch7_b2",
    title: "A Customer with Taste",
    caption:
      "Yan Ming laughed as loud as her bellows over the blade you had sketched on the back of her invoice, and declared that at last she had a customer with taste.",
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
  {
    id: "8_3",
    beatId: "ch8_b5",
    title: "The Storming of the Throne",
    caption:
      "At the eclipse Ye Xuan stormed the throne room exactly as written, and Empress Ye Mo watched him come without rising from her throne.",
  },
  {
    id: "8_4",
    beatId: "ch8_b1",
    title: "The Leash Above the Clouds",
    caption:
      "Through Fate Sight the Cardinal's thread ran straight up into the clouds, and so did the leash on the boy he had raised to be a hero.",
  },
  {
    id: "8_5",
    beatId: "ch8_b3",
    title: "The Bride Who Followed",
    caption:
      "For days Shu Yao drifted after you through the gardens of the Abyss in her wedding red before she let you look into her lantern.",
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
  {
    id: "9_3",
    beatId: "ch9_b6",
    title: "Master and First Disciple",
    caption:
      "Patriarch Cang drew his sword because the Script had written the scene, and in the hall of stopped clocks you crossed blades with the boy who had once held the torch.",
  },
  {
    id: "9_4",
    beatId: "ch9_b3",
    title: "How a Name Is Erased",
    caption:
      "Qing Mo showed you the volume Cang's scribes had scraped as thin as breath: the founding of Cloudpeak, taken out of history page by page.",
  },
  {
    id: "9_5",
    beatId: "ch9_b1",
    title: "Her Hood Down",
    caption:
      "Gu Qingcheng walked the white jade avenues of the Citadel beside you with her hood down, and when someone whispered her name she smiled like a drawn knife.",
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
  {
    id: "10_3",
    beatId: "ch10_b2",
    title: "The Astrologer's Guard",
    caption:
      "Grand Astrologer Heng's star-guard held the bridges of the Court against you until the last of its domains had gone over to your banner.",
  },
  {
    id: "10_4",
    beatId: "ch10_b4",
    title: "The Sentence Meant for You",
    caption:
      "The Scribe had written your rebirth as one long sentence with every hero a word in it, and its last word was your death.",
  },
  {
    id: "10_5",
    beatId: "ch10_b1",
    title: "Where the Sky Thins",
    caption:
      "At the rim of the sky the Saintess watched you come from her guarded tower, where the sky thinned to the colour of old paper and a pen could be heard, faintly, writing.",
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
  {
    id: "11_3",
    beatId: "ch11_b2",
    title: "The First Echo",
    caption:
      "Lin Feng's Echo fought like a sentence being written, and your people fought like people, unpredictably and together.",
  },
  {
    id: "11_4",
    beatId: "ch11_b3",
    title: "She Tore the Sky",
    caption:
      "Thirty thousand years ago Chi Yue tore the sky open trying to reach the Scribe, and the wound she left became the Crimson Eclipse.",
  },
  {
    id: "11_5",
    beatId: "ch11_b5",
    title: "A Broken String of Suns",
    caption:
      "When the Hero of Ten Thousand Fates fell, eight destinies spilled across the Abyss like a broken string of suns.",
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
  {
    id: "12_3",
    beatId: "ch12_b2",
    title: "The Demon in the Paper",
    caption:
      "A Heart Demon rose out of your own book wearing every face you had defeated, and you answered it and climbed past it.",
  },
  {
    id: "12_4",
    beatId: "ch12_b5",
    title: "The First Page",
    caption:
      "The Scribe was a tired hand that had been writing since before the world had a name, ever since it first decided that a world needed a story.",
  },
  {
    id: "12_5",
    beatId: "ch12_b1",
    title: "She Ate Her Page",
    caption:
      "In the library beyond the sky your companions read their own lives in silence, and Ye Wan'er tore a page out of hers and ate it.",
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

  chronicle_1_3:
    `Night rain on Cloudpeak's long, broken stone stair: Lin Yue, a gentle nineteen-year-old healer in a soaked pale-green dress, scrambles up the last cracked steps toward the split gate, one bruised wrist clutched to her chest and her medicine basket swinging from the other hand, wet hair streaming across her frightened, determined face. She is the focus of the picture. Below her the stair plunges in a steep diagonal, and a pack of Lin clan enforcers climbs after her with sputtering torches and drawn blades, laughing, their firelight smeared into long streaks by the rain. At the very top edge of the frame, from behind and half in shadow, the Sovereign stands in the gap of the split gate with one hand already reaching down to her. Rain needles silver through the torchlight; the palette is storm blue-black, wet grey stone and the hot orange of the torches, with her pale dress the brightest thing in the frame. The mood is a chase at its last breath, fear one step from safety. Compose it tall in 9:16 so the eye climbs from the torches up the stair to her lifted face and the hand waiting above. ${STYLE}`,

  chronicle_1_4:
    `A lore painting of how the Heavenly Script writes fate. In the upper third of the frame the Script hangs across the sky above the Nine Provinces as endless columns of glowing gold brushstrokes (abstract calligraphic marks, no legible characters), unrolling like a vast hand-scroll that no hand holds. From its columns fine threads descend to the land like the strings of a puppet theatre: a thick gold thread pours into a young swordsman striding through a misty valley with luck spilling off him; a short red thread binds a slight girl with a medicine basket to him, a funeral lantern already drawn beside her; grey threads drift from farmers, crows and tea pickers; and a single black thread drops onto a lone ruined mountain where a tiny figure sits among the ashes. In the middle band the land reads like a scroll painting of a story being staged, with tiny vignettes of a tournament, a grieving hero and a villain falling from a cliff. The light is cold gold from above against the misty blue-green of the provinces, the black thread the one sharp dark accent. The mood is serene and chilling, a world arranged like a recipe. Compose it tall in 9:16 so the eye falls from the golden columns down the threads to the black one on the ruined peak. ${STYLE}`,

  chronicle_1_5:
    `Su Tang, a twenty-year-old tea-terrace maid with a bright, sly face, climbs the overgrown slope below Cloudpeak's ruins in early morning with a tea basket on her hip, posed for the viewer: half turned toward us mid-gossip, one finger raised as if sharing a secret, skirts tucked up for the climb and a sprig of tea leaves in her hair. From her wrist a soft grey fate thread curls behind her up the path, and at one point along it a small spark of light glints, the mark of a little lie just told. In the foreground dew-heavy tea bushes and a few broken roof tiles; she fills the middle of the frame; at the top, on the broken eaves of a toppled hall, crows perch trailing grey threads of their own. At the very edge of the frame, only a hand rests on a cracked pillar, a black thread wound around its wrist: the Sovereign, just out of sight. Palette of dew green, morning gold and pale mist, the threads drawn as fine silver-grey lines. The mood is light, curious and a little uncanny, the first morning the world showed its strings. Compose it tall in 9:16 so the eye goes from her lively face along her thread up to the crows and the black-threaded hand. ${STYLE}`,

  chronicle_2_1:
    "In a moonlit bamboo grove in Azure Mist, the Sovereign and Su Qingxue, Saintess of Azure Peak, sit calmly side by side on the back of a huge slain spirit beast, sharing tea from small cups, while the young hero Lin Feng bursts through the bamboo below them with his sword blazing gold, frozen in astonishment. The fallen beast, scaled and horned, fills the middle ground like a hill; the two tea-drinkers sit high on it in the upper half, Su Qingxue turning to look down at the intruder with perfect, polite puzzlement. Lin Feng is in the lower foreground, mid-stride, splintered bamboo flying around him, his golden sword light the brightest thing in the frame. Above, tall bamboo stems rise into blue mist and a pale moon. Palette of cool silver-green, misty blue and Lin Feng's hot gold; the mood is comic deflation, a rescue that arrives to find nothing left to rescue. The eye climbs from his blade up to the serene tea cups. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_2_2:
    "At night in wet grass beside an Azure Mist lotus spring, Elder Mo, an old cultivator made of grey-blue smoke, rises tall out of the ring on Lin Feng's hand and stares down at the Sovereign with horrified recognition. Lin Feng stands slack and possessed in the middle ground, his eyes beginning to glow, the old soul's smoke pouring up from his raised hand into a looming face that fills the upper half of the frame. In the lower foreground the Sovereign stands with his meridians faintly alight beneath his robes, and Lin Yue presses close behind him, holding his sleeve with both hands, a thin black thread coiling from her wrist into the dark. Behind them dark bamboo and drifting mist, a few lotus lanterns on the water. Palette of deep night blue, smoke grey and the cold glow of the ring, with the black thread as a sharp accent; the mood is dread on the night Heaven chose for her death. The eye goes from Lin Yue's hands on the sleeve up the smoke to the old ghost's face. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_2_3:
    `On Cloudpeak's weed-grown old training ground at bright noon, the earnest young swordsman Lu Chen lunges with all his strength, a notched sword in both hands, at the Sovereign, who sits on a fallen pillar with a teacup in one hand and has just flicked its porcelain lid: the lid spins in mid-air and the notched sword is leaping out of Lu Chen's grip, turning end over end above them. Lu Chen's face is frozen between fury and astonishment, his robes swirling with the force of his own charge, dust and loose leaves blown outward in a ring. On a broken wall behind them, the scarred former imperial guard Han Feng throws back his head and laughs with his wine gourd raised; beyond lie the ruined halls of the sect and a wide mountain sky. Palette of sunlit dust gold, faded green and the white flash of porcelain. The mood is comic and swift, a duel over in one heartbeat. Compose it tall in 9:16 with the spinning sword at the top, the lid in the middle and the calm hand and teacup at the bottom, so the eye follows the arc of the disarm. ${STYLE}`,

  chronicle_2_4:
    `A lore painting of what a Son of Destiny is, seen through Fate Sight. On a forest road below Azure Mist by day, the exiled genius Lin Feng, handsome and defiant in worn travelling robes, cuts through a band of bandits, and his luck is made visible: a broad torrent of gold light pours on him from a break in the clouds, the bandits' arrows bend away from him in flight, a rotten bridge holds under his feet, and a glowing spirit herb and a spilled treasure box roll toward his boots as if drawn by a tide. Inside the jade ring on his hand, shown like a lantern cut open, an old cultivator made of grey smoke sits coiled and smiling. Red threads run from him out of frame toward the silhouettes of women on distant misty peaks, and one short red thread ties him to a slight girl with a medicine basket far behind. Palette of misty blue-green, bandit browns and dazzling gold. The mood is awe with a sour edge, Heaven's favour as an unfair wind. Compose it tall in 9:16: the gold torrent at the top, Lin Feng mid-stroke in the middle, the falling bandits and the treasures rolling to him at the bottom. ${STYLE}`,

  chronicle_2_5:
    `Fairy Yun Xi, guardian of Azure Mist, a serene and beautiful immortal who looks about twenty-six, sits on the high carved seat of her viewing pavilion above the tournament terrace, and she alone is not laughing. She is painted close and large in the upper two thirds, posed for the viewer: layered white and celadon robes with long ribbons drifting around her like mist, her chin resting lightly on two fingers, her eyes faintly silvered as if they see threads the others cannot. Far below her, small in the lower third, the crowd on the misty slopes laughs, the young hero Lin Feng laughs in the ring with a glowing ring on his hand, and the Sovereign is a slim figure seen from behind, bowing politely. Lotus banners hang still and mist pools on the terraces. Palette of pearl white, celadon and soft silver, with a single cool shaft of light on her face. The mood is quiet, knowing and a little uneasy, the one person in the valley who suspects the joke is on everyone else. Compose it tall in 9:16 so her face commands the frame and the laughing valley lies beneath her gaze. ${STYLE}`,

  chronicle_3_1:
    "On Cloudpeak's long, broken stone stair in bright afternoon, Bai Ruoxi, a proud Frostveil heiress in white and pale blue, staggers back with her sword knocked aside by the Sovereign, who stands two steps above her with one hand behind his back, unhurried. In the middle ground behind them Shen Lian climbs past the duel without stopping, a cracked bronze cauldron strapped on her back, glancing at the fight with a debt collector's scowl as she heads for the ruined Alchemy Hall at the top. At the summit, the half-collapsed hall with its fallen roof and cold furnace; below, the stair plunges into green valley mist. Palette of sunlit grey stone, Bai Ruoxi's frost white, Shen Lian's earthy alchemist's colours and the dull bronze of the cauldron; the mood is lively and wry, a ruin that strays keep wandering into. Compose the stair as a strong diagonal so the eye runs from the clash of swords up past Shen Lian to the ruined hall. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_3_2:
    "Demoness Chi Lian lounges in the steaming water of her own hot spring in the Crimson Lotus Gorge at dusk, shoulders bare above the water, offering a cup of wine to the Sovereign, who sits fully robed on a rock at the spring's edge. In the foreground red lotus pads and blossoms float on the steaming water, with Chi Lian's dark hair spreading across it; the Sovereign is in the middle ground, accepting the cup. Behind them red cliffs rise into steam, and high above in the darkening sky runs the old red scar of the Crimson Eclipse, glowing faintly; Chi Lian's face is turned deliberately away from it. Palette of deep crimson, lotus pink, warm steam and the bruised purple of dusk, lit from below by the warm water and above by the scar's red glow. The mood is languid, sensual and wary, a queen who will not be tamed and will not look up. The eye goes from her cup to her averted face, then up to the scar. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; tasteful, nothing explicit; no text or lettering anywhere in the image.",

  chronicle_3_3:
    `On the night of the lantern festival, Hua Qian of the Blood-Lotus, a lithe twenty-eight-year-old assassin in close-fitting black and deep crimson with a veil across the lower half of her face, leaps between the curved eaves of Cloudpeak's halls at the very height of her jump, a knife reversed along her forearm. She is the focus, caught mid-air against the moon. Hundreds of paper sky-lanterns rise around her into the night, one tumbling in the wind she leaves behind; below, the courtyard festival glows with strings of lanterns and tiny figures of disciples looking up at fireworks, unaware. At the top of the frame a single window in the highest hall is lit, where a lamp burns and the faint silhouette of a seated man waits, reading. Palette of night indigo, lantern gold and Blood-Lotus crimson, with moonlight silvering the edge of her blade. The mood is breathless and lethal, a perfect hunt aimed at a man who is expecting her. Compose it tall in 9:16 so the eye rises with her leap past the lanterns to the lit window. ${STYLE}`,

  chronicle_3_4:
    `A lore painting of how the Script writes its heroines as prizes. Along a spring road strewn with petals, the charming wanderer Chu Tianming strolls with a sword over his shoulder and a peach blossom tucked behind his ear, and from his chest rises a fate thread of gold braided with peach-blossom pink. The thread splits into many fine pink strands that reach across the landscape like puppet strings toward the women the Script has written for him: high in the frame, Demoness Chi Lian half-veiled in hot-spring steam in a red gorge, and at the Qingyun Border Market the songstress Ming Yue with her pipa, painted large and lovely, brows drawn in a small displeased frown, the pink string slack around her wrist as though she is about to shake it off. Peach blossoms fall out of season over the whole picture, some petals catching on the strings. Palette of peach pink, spring green and gold, with the crimson gorge as a warm accent. The mood is sweetly sinister, romance as a leash. Compose it tall in 9:16 so the eye follows the pink strands up from his smiling face to the women who refuse to be pulled. ${STYLE}`,

  chronicle_3_5:
    `Demoness Chi Lian, who looks twenty-five and has ruled the Crimson Lotus Gorge for three hundred years, reclines on red silk cushions in an open pavilion above the hot springs at night, posed for the viewer: a loose crimson robe slipping from one shoulder, long black hair spilling over the cushions, bare legs drawn up beneath the silk, a wine cup dangling from her fingers and her head tipped back in a wicked, delighted laugh. At the edge of the frame only the Sovereign's sleeve and hand are visible, holding the jug that has just filled her cup. Through the pavilion's open side, far below in the dark gorge, a single lantern bobs up a winding road where a tiny figure with a drawn sword climbs, the hero on his way to save her. Peach blossoms drift in out of season and steam curls up from the springs, lit red from beneath; above, the old scar of the Crimson Eclipse glows faintly. Palette of deep crimson, lotus pink, black lacquer and warm lantern gold. The mood is languid, teasing and dangerous, a queen amused by her own rescue. Compose it tall in 9:16 with her full figure filling the middle and the tiny lantern below, so the eye moves from her laughing face down to the oncoming hero. ${SENSUAL}`,

  chronicle_4_1:
    "A great lantern-lit banquet hall in the Jade Merchant Metropolis, lacquer columns, gold screens and long tables of silk-clad guests, at the moment the young man Fang Yi, shabby and trembling with humiliation, rises from his seat with a fist clenched to swear his vow of revenge. Across from him the heiress's family sits in contemptuous silk, and a torn engagement letter lies on the floor between them, while the hall recedes deep behind, crowded with staring faces and hanging lanterns. In the foreground, at the corner of a guest table, the Sovereign sits as a polite provincial guest, cup in hand, his lips moving very slightly as he mouths the words along with the hero. Palette of red lacquer, gold and jade green, with warm lantern light and a cold pale light falling on Fang Yi alone like a stage spot. The mood is a famous scene being played exactly to script, and one man in the audience who knows the lines. The eye travels from the Sovereign's quiet smile in the foreground to Fang Yi's raised fist. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_4_2:
    "In a dim guest room in the Metropolis at night, Gu Qingcheng, in plain grey with her hood half down, sits at a low table opening a thick cipher ledger toward the Sovereign, who stands just inside the door with the night city glimmering behind him. A single oil lamp on the table lights the open pages (dense columns of cipher marks and a crimson seal impression, all illegible) and her calm, intelligent face from below. In the foreground the ledger and her slender hand pinning the page; in the middle ground the Sovereign leaning in; in the background a latticed window onto the harbour lanterns and dark rooftops. Palette of deep shadow, ink black and warm amber lamplight, with the red of the seal as the one bright accent. The mood is a quiet conspiracy, the first glimpse of who has been paying for your death. The eye goes from the seal on the page to her eyes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_4_3:
    `A grand banquet hall in the Jade Merchant Metropolis erupts into violence: the young man Fang Yi, once mocked as trash and now in rich new robes, leaps across an overturned banquet table with his sword drawn, his right eye blazing with a heavenly golden light that throws a fan of glittering appraising motes over every cup, jewel and guest in the room. Tables crash, dishes and gold coins fly, silk-clad guests scatter and duck, and a cloud of loose ledger pages whirls up as if caught in a storm. Across the hall Gu Qingcheng, in plain grey, stands by a red pillar with a ledger open in her hand, cool and unhurried, lit by the eye's glare. In the lower foreground the Sovereign sits perfectly still at his table, seen from behind and to one side, one hand on his cup, the only calm thing in the frame. Palette of red lacquer, jade green and gold, slashed by the white-gold glare of the eye. The mood is a storm at its peak breaking against a stone that will not move. Compose it tall in 9:16 so the eye runs from the blazing eye at the top down the arc of his leap to the still cup at the bottom. ${STYLE}`,

  chronicle_4_4:
    `A lore painting of how the Upper Tribunal serves the Script. Above a sea of cloud floats a vast counting hall of white jade with no walls, where rows of Tribunal clerks in white and gold sit at endless desks writing in cipher ledgers by lamplight (marks only, nothing legible), and great bronze balance scales hang from the rafters. On their pans lie not coins but small glowing lives, each a tiny lantern-flame (a drowned fisherman, a burned village, a girl who died so that a hero could grieve), weighed against bright gold bars of years. At the head of the hall, high and far, an old man with a young face, Patriarch Cang, presses a crimson seal into a ledger, and threads of golden years flow from the scales into his sleeves. Through gaps in the cloud floor the Nine Provinces lie small and lantern-lit far below, with fine black lines running up from accidents on the ground into the ledgers. Palette of white jade, cloud silver, lamp amber and seal crimson. The mood is cold, orderly and monstrous, bookkeeping as murder. Compose it tall in 9:16 so the eye climbs from the provinces through the cloud floor to the seal in the old man's hand. ${STYLE}`,

  chronicle_4_5:
    `A tall 9:16 picture of two stacked pavilions on one afternoon in the Jade Merchant Metropolis, divided by a drifting band of harbour mist and willow. In the upper pavilion, open to the harbour and its junks, Princess Feng Zhi, an exiled imperial princess of twenty-seven in plum and gold court silk with a jewelled hairpin, leans on the lacquer rail toward the viewer with a fan half raised and a slow, conspiratorial smile, her sleeve slipping back from a bare wrist. In the lower pavilion, among the gold screens of the auction house, the heiress Zhao Linyu, twenty-nine, in jade green silk with pearls at her throat, sits sideways on a carved chair with one knee drawn up beneath her skirts, a teacup at her lips and her eyes over its rim, inviting and certain. In each pavilion the Sovereign is only a shoulder and a teacup at the edge of the frame, the same cup at the same angle. Palette of plum and gold above, jade and pearl below, both lit by the same warm afternoon sun. The mood is playful rivalry, two queens each sure she has won. The eye moves from one smile to the other and back again. ${SENSUAL}`,

  chronicle_5_1:
    "Yao Ling, a three-hundred-year-old lingzhi spirit in a girl's shape, sits barefoot among the green rows of Cloudpeak's herb terrace in morning sun, leaves and tiny mushrooms in her hair, cheerfully chatting to a clump of glowing spirit grass that leans toward her. The Sovereign crouches beside her in the middle ground, listening with grave courtesy, a watering gourd in his hand. In the foreground, large herb leaves and dewdrops frame the picture; behind them the terraces step down the restored slope to the mountain gate and soft clouds, and on the path at the top edge, Gu Wen, the Sanctuary's master physician, has just arrived to fetch her home and stands pausing, half-smiling. Palette of fresh jade green, dew silver and warm sunlight, with a faint shimmer of spirit light around the plants. The mood is gentle, funny and slightly eerie, a sweet girl calmly describing being eaten. The eye rests on Yao Ling's bright face and the leaning grass. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_5_2:
    "The Pill Conference in the Emerald Bamboo Sanctuary's great hall: a heaven-sent bronze cauldron in the centre has just opened, and a perfect pill with nine glowing patterns hovers above it, while thin, hungry green-gold threads uncoil from the cauldron and reach across the hall toward Yao Ling, who stands frightened behind the Sovereign. The young alchemist Mu Qingyang stands beside the cauldron, his triumph turning to horror. In the foreground the Sovereign's own furnace sits quiet and intact, and he steps half in front of Yao Ling, one arm out. The hall rises tall around them, bamboo pillars and tiers of watching cultivators in green robes, frozen mid-gasp, with Shen Lian in the crowd at one side. Light pours from the pill in pale gold, the reaching threads glow sickly green, and the hall's shadows are deep jade; the mood is wonder curdling into dread. The eye goes from the nine-pattern pill down the reaching threads to the girl. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_5_3:
    `The first great Correction strikes Cloudpeak at night: from a low ceiling of black cloud falls lightning made of handwriting, jagged columns of glowing ink-and-gold brushstrokes (abstract calligraphic marks, no legible characters) splitting the sky and crashing down onto the sect's terraces. On the highest terrace the Sovereign rises from his cultivation cushion, robes torn upward by the blast, a half-formed golden core glowing through his chest, and the nearest bolt of written lightning breaks against his raised palm in a spray of ink and sparks. Around him roof tiles burst and a bronze incense burner is hurled aside, while on the lower terraces small figures of his companions look up, one of their fate threads beginning to darken. Palette of storm black, ink blue, molten gold and white sparks. The mood is violent and uncanny, Heaven taking up its pen as a weapon. Compose it tall in 9:16, with the storm and the descending bolts in the upper half, the impact on his palm at the centre and the sect falling away below. ${STYLE}`,

  chronicle_5_4:
    `A lore painting of how Heaven's gifts to its heroes feed on the world. Seen from high above, the Emerald Bamboo Sanctuary sits in a valley of bamboo forest, and at its heart a bronze cauldron that fell from a clear sky glows like a small sun in a courtyard. From it hundreds of thin, hungry threads of pale gold-green run out across the land for a hundred li, sinking into every herb patch, spirit grass meadow and ancient lingzhi on the hills; along their length the plants slowly grey while the threads swell bright with what they drink. At the top of the frame a faint trail of gold in the clear sky shows where the cauldron fell, as if lowered by an unseen hand; in the near foreground a single wilting spirit herb is tethered by one fine thread. Palette of fresh bamboo green fading to ash grey where the threads feed, with the cauldron's sickly gold at the centre. The mood is lovely and parasitic, a blessing that is quietly eating. Compose it tall in 9:16 so the eye falls from the gold trail in the sky to the glowing cauldron, then out along the threads to the dying herb. ${STYLE}`,

  chronicle_5_5:
    `Xiu Yin, a shy twenty-five-year-old formation scholar and flute mystic, stands under the bamboo by the sealed healing springs of the Emerald Bamboo Sanctuary in late afternoon, holding out a single sheet of paper covered in a fine formation diagram with flute tunings in the margins (abstract lines and circles, nothing legible), her jade flute tucked into her sash. She is the focus, painted close and posed for the viewer: cheeks pink, eyes lifting shyly through her lashes, a loose strand of hair across her lips as if she has only just found the courage to speak. At the edge of the frame only the Sovereign's shoulder and the line of his cheek lean in toward her, close enough that the moment feels like a secret. Behind her the springs lie sealed under a faint dome of formation light with steam beyond it, and far off on the stone path a proud older woman in widow's grey, Matron Xuan Ji, pretends not to watch. Palette of bamboo green, jade, paper cream and the soft amber of a low sun. The mood is tender and charged, a quiet voice that changes everything. Compose it tall in 9:16 with her face and the held-out paper in the upper middle and the glowing seal of the springs below. ${STYLE}`,

  chronicle_6_1:
    "Night in a snow-covered Cloudpeak courtyard: a small falling star has just come to rest in the snow, and around it, glowing pale gold, a short letter is written into the snow itself in small star-shaped strokes (abstract marks, no legible characters). The Sovereign kneels at the edge of the glowing letter, reading, and Bai Ruoxi stands behind his shoulder reading too, her face gone pale. In the foreground the glowing letter and the soft crater of the fallen star fill the bottom of the frame; in the middle ground the two figures; behind them snowy roofs and a bare plum tree; above, a deep starry sky with the bright trail of the star still fading. Palette of midnight blue, snow white and soft star gold. The mood is hushed and uncanny, a letter from someone who should not exist. The eye goes from the glowing marks to Bai Ruoxi's stricken face, then up the star's trail. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_6_2:
    "Queen Leng Shuang sits on an ice throne at the far end of her hall in Frostveil, her pale face composed and dangerous, as the Sovereign stands before her and his breath falls from his lips as tiny glittering crystals. The hall is tall and narrow, columns of blue ice, frost-crusted banners and a floor of frozen mirror that reflects them both; three empty seats at one side hint at her three dead uncles. In the foreground the Sovereign's back and shoulders, frost forming on his sleeves; in the middle distance a long aisle of ice; at the top, the throne, crowned by a halo of icicles catching cold light from a high window. Palette of silver, glacier blue and white, with one thin line of gold on her crown. The mood is regal, cold and quietly testing. The eye runs up the frozen aisle to her eyes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_6_3:
    `Deep beneath the glacier in the Frost Emperor's tomb, a frozen corridor erupts into battle: towering guardians of blue ice in ancient armour lurch out of their wall niches with halberds of frost, and splinters of ice and rime explode through the air. In the foreground Ying Xue, a twenty-six-year-old tundra ranger in white furs and grey leather with her hood thrown back, kneels on the ice and looses an arrow, the bowstring still trembling, her face fierce and focused and lit cold blue from below; she is the focus of the picture. In the middle ground, seen from behind, the Sovereign cuts through a guardian's halberd, its icy arm shattering into glittering shards. Carved deep into the glacier walls, giant reliefs show the Frost Emperor of old raising his sword and freezing a whole province, and at the far end of the corridor a faint blue light hums from the last chamber. Palette of glacier blue, white rime, dark ice shadow and the warm glow of Ying Xue's hanging lantern. The mood is fierce and echoing, a long fight in a cold dark. Compose it tall in 9:16 so the eye runs from her arrow up the corridor to the shattering guardian and the light beyond. ${STYLE}`,

  chronicle_6_4:
    `A lore painting of the realms of cultivation, drawn as a single sacred mountain that climbs the whole height of the frame. At its foot, in mortal dust and farmland, a lone figure meditates in a plain body; above, one winding path climbs through rings of ascending light: wisps of qi gathering round a meditating youth, a figure seated on a solid stone foundation, a golden core glowing in a cultivator's chest, and, at the middle of the mountain, a small luminous self sitting open-eyed inside a cultivator's dantian, a Nascent Soul wearing an older, nobler face than the body around it. Higher still the stages grow stranger: a soul transformed in fire, a figure standing in a storm of nine lightning strokes, a sovereign seated among stars, a vast serene ascension above the clouds, and at the very summit, beyond the sky, a faint endless library and a single brush resting on a desk. Each stage is a tiny vignette along the path, and the light warms from dull earth brown at the base to cold starlight and then gold at the top. The mood is reverent and immense, the whole road seen at once. Compose it tall in 9:16 so the eye climbs the path from the mortal at the bottom to the brush at the summit. ${STYLE}`,

  chronicle_6_5:
    `Qin Shuang, a twenty-one-year-old duel-addict with a thunder sabre, stands squarely in the middle of a snowy mountain road to Frostveil, posed for the viewer: the sabre resting on one shoulder and crackling with blue-white lightning, her other hand on her hip, a fearless grin on her wind-reddened face, a short fur-trimmed jacket, tall boots and a ponytail whipping in the wind. She fills the middle of the frame, sparks dancing in her hair and melting the snowflakes around her. At the lower edge the Sovereign is a figure on horseback seen from behind, and beside him Bai Ruoxi in frost white rolls her eyes with her hand already on her sword. Behind Qin Shuang the road winds up into white peaks, and far off by a frozen river a ragged camp of starving soldiers huddles round thin fires beneath a legion banner. Palette of snow white, storm blue and electric violet, with a warm gleam of firelight from the distant camp. The mood is bright, cocky and charming, a challenge thrown down with glee. Compose it tall in 9:16 so her grin and the crackling blade command the upper frame. ${STYLE}`,

  chronicle_7_1:
    "Duan Lie, a young general who remembers being a god of war, rides at the head of twelve mercenary banners across the black sand of the Ashen Blade Wastes, his sword raised, his armour glowing like molten bronze. Through the air around him coils a thick bronze thread of destiny, wrapping around a ghostly, not-yet-real battlefield of phantom armies in the sky behind him. In the foreground the black sand and a fallen helm; in the middle ground Duan Lie on a warhorse, ranks of banners stretching behind him; in the far distance smoking volcanoes under an ash-orange sky. Palette of black, ember orange and burning bronze, with the phantom armies in pale ash grey. The mood is overwhelming certainty, a conqueror who has already written the ending. The eye goes from his raised blade along the bronze thread to the phantom battle in the sky. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_7_2:
    "In a narrow mountain pass between black cliffs, where light snow falls on ash, two grey veterans sit on rocks beside a small campfire sharing a wine jar through the night: Yan Feiyan, the legion marshal, and Tie Shan, the Iron Mountain, a huge man with an old shield propped beside him. In the foreground the crackling fire, the wine jar and their scarred hands; in the middle ground their weathered faces mid-laugh; behind them the pass's fortified wall and, beyond it, the faint campfires of a distant army on the plain. At the top of the frame the dark cliffs part on a thin strip of dawn sky, pale grey-gold, beginning to lighten. Palette of warm firelight against blue-black stone, white snow and grey ash. The mood is quiet, warm and weary, old soldiers deciding something without saying so. The eye rests on the fire and the two faces, then rises to the dawn. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_7_3:
    `Midnight in the Sovereign's camp in the Ashen Blade Wastes: Dugu Xue, thirty, sole survivor of the Dugu blood trial, lean and scarred in battered black armour with a long red sash, drives her sword forward at the very height of a duel, black hair flying and her eyes alight with ferocious joy. She is the focus; the Sovereign meets her blade at the edge of the frame, seen from behind and to one side, and their swords cross in a burst of sparks that lights her face from below. Around them a campfire has been kicked into a storm of embers, cut tent ropes flap, and soldiers in the background scramble clear of the fight; a red thread runs from her wrist down the length of her own blade. Above, the black sky of the Wastes is stained orange by distant volcanoes. Palette of ember orange, ash black, steel blue and blood red. The mood is fierce and almost joyous, a killer finding something she cannot kill. Compose it tall in 9:16 so her lunge drives diagonally up the frame toward the crossing blades. ${STYLE}`,

  chronicle_7_4:
    `A lore painting of how the Script makes a Son of Destiny out of a dead god. In the upper half, in the sky of a lost age, an ancient war-deity in burning bronze armour falls on a celestial battlefield of broken chariots and fallen banners, his last battle, and from his dying body a molten bronze thread unspools upward. A vast pale hand half hidden in the clouds holds a brush and draws that thread down through the ages, past layers of cloud like the pages of a book. In the lower half, in a poor village in the Ashen Wastes, a sleeping boy of seventeen lies on a straw mat in a hut, and the bronze thread enters his brow; his eyes are opening, already full of armies. Between the two halves phantom soldiers and banners stream down the thread like sparks along a fuse. Palette of molten bronze and ember red above, ash grey and night blue below. The mood is mythic and unsettling, glory handed down like a parasite. Compose it tall in 9:16 so the eye follows the thread from the dying god to the waking boy. ${STYLE}`,

  chronicle_7_5:
    `Yan Ming, a bold, warm forge-mistress of thirty-six, stands at her anvil inside a volcano forge in the Ashen Blade Wastes, posed for the viewer and laughing with her head thrown back: sleeves rolled to the shoulder over strong, soot-smudged arms, a leather apron over a sweat-damp linen wrap that clings to her, a hammer resting on one shoulder and, in her other hand, the crumpled invoice with a sketched blade on its back (lines only, nothing legible) held up like a prize. Firelight from the open furnace paints her skin gold and red, and sparks drift round her like fireflies. At the edge of the frame only the Sovereign's arm and sleeve are visible, leaning on the anvil. Behind her the forge opens onto a river of glowing lava in the volcano's throat, with racks of blades and hanging chains in the heat haze. Palette of molten orange, deep red, soot black and the bright gold of the furnace mouth. The mood is hot, rowdy and flirtatious, a woman who has just decided she likes you. Compose it tall in 9:16 so her laughing face and the raised sketch fill the upper middle and the lava glows below. ${SENSUAL}`,

  chronicle_8_1:
    "At the great gate of the Velvet Abyss city, a figure who looks exactly like the Sovereign stands in his robes facing the real Sovereign, both in the frame, and the double's outline is beginning to shimmer and dissolve into Mei Ying, last of the nine-tailed foxes, laughing, nine pale fox tails fanning out behind her as the illusion falls. In the foreground the real Sovereign, seen from three-quarter behind, unflinching; in the middle ground the half-dissolved double, one side still his face, the other her own; behind, a towering gate of black lacquer and silk banners, with smoke, peony lanterns and the dense rooftops of the Abyss beyond. Palette of deep plum, black velvet, magenta peony and the silver-white of her tails. The mood is playful and dangerous, a test passed. The eye goes from the split face to her fanned tails. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_8_2:
    "A private dining chamber in the Velvet Abyss palace at night, before the eclipse: Empress Ye Mo, magnificent in black and magenta, leans across a long lacquer table to pour wine for the Sovereign with her own hand, while her executioner Yan Luo stands silent and still behind her high-backed chair. In the foreground the table, the wine arcing from the jug into his cup, a bowl of soup and a peony in a vase; in the middle ground the two diners facing each other, her smile knowing; behind, Yan Luo's tall dark figure and a round window where the moon is just beginning to be eaten by shadow. Palette of black lacquer, wine red, peony magenta and candle gold. The mood is elegant menace, two people who have both read the ending. The eye goes from the pouring wine to her eyes, then to the eclipsing moon above the executioner. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_8_3:
    `The throne room of the Velvet Abyss at the instant of the eclipse coup. At the top of a long dais, the focus of the picture, Empress Ye Mo sits utterly unmoved on her black throne in black and magenta, magnificent, chin resting on one hand, a faint smile on her lips, lit by a shaft of bruised red light from the eclipse through an oculus in the roof. Below her the great black-lacquer doors have burst inward, and Ye Xuan, a nineteen-year-old hero with a demon-emperor's blood, charges up the dais with his veins glowing violet-red and dark flame streaming from his sword, Cardinal Yin's legions in white and gold pouring in behind him. Between him and the throne the silent executioner Yan Luo raises his great blade. In the foreground silk drapes tear and peony vases shatter, and at the lower edge, half in shadow, the Sovereign stands aside holding a rolled cipher document. Palette of black velvet, peony magenta, demon violet-red and the cold white of the legions. The mood is a storm breaking exactly on cue against a woman who expected it. Compose it tall in 9:16 so the eye runs from the charging hero up the dais to the Empress beneath the eclipse. ${STYLE}`,

  chronicle_8_4:
    `A lore painting of how the Upper Tribunal plants its heroes. Cardinal Yin, a gaunt, handsome elder in the white and gold robes of the Upper Tribunal with a benevolent smile and cold eyes, stands in a candlelit nursery in the Velvet Abyss nineteen years ago, cradling a sleeping infant whose tiny veins glow a faint demon red. From the Cardinal's back a thread rises straight up through the ceiling and the smoky sky into the clouds, where a white jade citadel floats, and from his fingers a fine gold leash of light runs to the infant's wrist. Behind them, painted on a great folding screen like a memory, an ancient demon-emperor burns on his toppled throne and his bloodline scatters like sparks. Palette of candle gold, Tribunal white, smoky plum and the faint red of the infant's blood. The mood is gentle and rotten, a kindly face on a long plan. Compose it tall in 9:16 so the eye climbs from the infant past the Cardinal's smiling face and along his thread to the citadel above the clouds. ${STYLE}`,

  chronicle_8_5:
    `Shu Yao, a ghost bride who died at twenty-six on her wedding night four centuries ago, drifts through the moonlit peony gardens of the Velvet Abyss, posed for the viewer: her red wedding gown and long veil float weightless and half translucent around her, the veil lifted back from a pale, lovely, melancholy face, and she looks over her shoulder straight at us with a faint, curious smile. Her soul-lantern hangs closed from her fingers, a few small lights glimmering through its paper. Ahead of her at the edge of the frame the Sovereign walks on along the garden path, seen from behind. Peonies glow magenta in the dark, a moon-bridge arches over black water that reflects nothing of her, and fallen petals pass through the hem of her gown. Palette of wedding red, moon silver, peony magenta and deep night blue. The mood is eerie, wistful and quietly romantic, a ghost deciding whether to trust the living. Compose it tall in 9:16 with her full floating figure in the middle and the moon above her. ${STYLE}`,

  chronicle_9_1:
    "On a white jade avenue in the Upper Realm's citadel, Shen Yi, the Nine-Heavens sword fairy, stands with her sword raised to arrest the Sovereign, while a great floating registry scroll unrolls beside her, its page glowing and completely blank where his entry should be. Her flawless face is caught in the instant of her first hesitation, the sword tip wavering. In the foreground the Sovereign stands relaxed, hands folded in his sleeves; in the middle ground Shen Yi and the blank, shining page; behind, Tribunal guards in white and gold, jade towers and a sea of cloud far below the citadel's edge. Palette of white jade, cloud silver and cold celestial gold, with the blank page brightest of all. The mood is still and charged, a perfect blade finding its first crack. The eye goes from her sword tip to the blank page, then to her face. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_9_2:
    "The Jade Hall of the Upper Heavens by lantern light: Empress Hua Qing sits at a long jade table reading a thick ledger very slowly, while Gu Qingcheng stands opposite her with one hand still resting on its cover, the two rivals locked in a long gaze. The Sovereign stands a little behind Gu Qingcheng, and near the great doors in the background Marshal Ling Xiao is unbuckling his Tribunal sash. In the foreground the ledger and the Empress's jewelled hand on a page; in the middle ground the two women; behind them towering pillars carved with sun rays and golden clouds, and flickering lanterns. Palette of imperial gold, white jade, lacquer black and warm lantern amber. The mood is tense and then turning, an old enmity giving way. The eye goes from the ledger page to the Empress's face, then back to the Marshal at the door. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_9_3:
    `In Patriarch Cang's hall of stopped clocks in the Upper Realm, master and first disciple duel at the height of their clash: Patriarch Cang, very old eyes in a young face, in the white and gold of the Upper Tribunal, drives his sword down in a desperate two-handed cut, and the Sovereign meets it, seen in three-quarter view from below, their blades locked in a flare of white and gold light. The shockwave bursts through the hall and shatters the faces of a hundred stopped clocks on the walls, so that clock hands, gears and glass spin through the air around them like a storm of frozen time. The polished floor beneath their feet reflects the duel, and in the reflection, faint as a memory, a boy holds a torch. Palette of cold white jade, tarnished brass and gold light, with a single smoulder of firelight in the reflection. The mood is tragic and furious, ten thousand years of guilt in one stroke. Compose it tall in 9:16 so the falling cut and locked blades sit in the upper middle, framed by the shattering clocks, with the torch-lit reflection at the bottom. ${STYLE}`,

  chronicle_9_4:
    `A lore painting of how a name is erased from history, with two times in one frame. Ten thousand years ago, in a vast archive of the Upper Tribunal lit by cold lamps, rows of scribes in white sit hunched over open volumes, scraping lines from the pages with small silver knives, and the shavings of ink drift up from every desk like grey snow, gathering in the air into the faint, dissolving shape of a mountain sect; through a tall window at the back, far off on the horizon, Cloudpeak still smoulders. In the foreground, in the present day and the focus of the picture, the chronicler Qing Mo, an elegant scholar woman in ink-dark robes with ink on her fingertips, holds one of those scraped volumes up to a lamp so that the light shines through a page gone thin as breath, and beside her the blindfolded star-oracle Mo Qing turns his face toward it. The past fades into the present like ink into water. Palette of parchment, ink black, cold lamp blue and a distant ember red. The mood is quiet and appalling, history as something that can be carved away. Compose it tall in 9:16 so the eye moves from the thin glowing page up through the drifting shavings to the burning sect in the window. ${STYLE}`,

  chronicle_9_5:
    `Gu Qingcheng, a thirty-four-year-old spymaster who once fled the Upper Court with its cipher ledgers, walks down a white jade avenue of the Upper Realm's Citadel, posed for the viewer: her plain grey hood lowered for the first time, black hair coiled high and bound with a single silver pin, a fitted grey robe slit at the hip for walking, a ledger held lightly against her chest, and on her lips a slow smile as sharp as a drawn knife as her eyes slide sideways toward a whisperer in the crowd. She fills the middle of the frame; at the lower edge, a step behind her, is only the Sovereign's shoulder, and behind them his court follows in a long column. Crowds of Citadel folk in white and gold line the avenue and stare; jade towers rise on either side and a sea of cloud glows beneath the balustrades. Palette of white jade, cloud silver and cold gold, with her grey and black as the strongest shapes in the picture. The mood is cool triumph, a woman coming home as a threat. Compose it tall in 9:16 so her face and smile command the upper middle and the avenue recedes behind her. ${SENSUAL}`,

  chronicle_10_1:
    "In Saintess Xing Lan's star observatory at the rim of the sky, Xing Lan, who has looked twenty-two for five hundred years, kneels beside the Sovereign over an enormous ancient book, and from its open, scraped-thin page rises a glowing vision in gold and starlight: a lone figure, the Sovereign as he was ten thousand years ago, climbing beyond the sky to a vast shadowed desk and laying his hand on a great brush. In the foreground the open book and their two faces lit from below; in the middle ground the rising vision; behind it, the observatory's dome open to a deep violet sky full of stars. Her golden thread, beautiful and heavy as a chain, trails across the floor. Palette of deep violet, star white and soft gold. The mood is revelation, wonder and grief together. The eye climbs from the page up through the vision to the hand on the brush. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_10_2:
    "Over the Starfall Celestial Court, a palace built on the bones of fallen stars, every star has just reappeared in eight vast constellations across the night sky, each shaped like a young man with a sword, outlined in cold white points: the eight Sons of Destiny written again. On a high terrace in the lower third, the Sovereign stands with Saintess Xing Lan beside him, looking up, and around them his court is gathering without being called: healers with medicine chests, figures sharpening blades, and Ye Wan'er with her red parasol, smiling up at the sky. In the middle distance pale bone-white towers and stairs fall away into the dark. Palette of indigo and violet night, starlight white, the faint gold of the palace and one warm note of red parasol. The mood is the calm before the last battle, awe and resolve. The eye climbs from the small figures on the terrace up into the towering star-heroes. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_10_3:
    `On a bridge of pale star-bone arching over the void at the Starfall Celestial Court, Grand Astrologer Heng's guard makes its last stand: armoured guards whose helms and spears glitter with captured starlight form a shield wall, and above them the Grand Astrologer, a stern grey-bearded elder in indigo robes embroidered with constellations, raises his staff and calls down a rain of small falling stars that streak across the frame. Your court surges up the bridge against them with Cloudpeak's banners forward. In the foreground, the focus of the picture, a swordswoman of your court in white and pale blue cuts a falling star in half, its light spraying like sparks across her face, and the Sovereign advances behind her, seen from behind. Bone-white palace towers and stairs fall away into the dark on either side, under a sky crowded with constellations. Palette of indigo night, bone white, star silver and the warm gold of Cloudpeak's banners. The mood is a siege at full tide, the last door before the truth. Compose it tall in 9:16 so the eye climbs from the swordswoman up the bridge to the Astrologer and his falling stars. ${STYLE}`,

  chronicle_10_4:
    `A lore painting of the Scribe's great sentence. At the very top of the frame a vast ink-stained hand holds a brush that is visibly running dry, and from its tip a single immense line of glowing ink winds down the dusk sky like a river of calligraphy (abstract brushstrokes, no legible characters). Just below the brush, where the sentence begins, a starved young body lies on a cracked altar in a burned sect, the first word. Down the winding line, each stroke swells into a young hero standing on it with his sword, each further down and smaller: a genius with a ring, a wanderer in peach blossom, a young master with a blazing eye, an alchemist with a cauldron, a swordsman on ice, a war-god in bronze, a demon-blooded prince and a radiant saint-son. At the bottom, where the sentence should end, the ink stops at a blank space edged with a single waiting drop of black ink, and in the blank lies the faint outline of a fallen man. Palette of dusk violet and parchment, with black ink and the heroes picked out in gold. The mood is grim, ironic and inevitable, a life read as grammar. Compose it tall in 9:16 so the eye follows the sentence from the dry brush down to the blank at its end. ${STYLE}`,

  chronicle_10_5:
    `Saintess Xing Lan, who has looked twenty-two for five hundred years, stands at the tall open window of her observatory at the very rim of the Starfall Celestial Court, posed for the viewer: a gown of pale violet and silver gauze stirred by the high wind, starlight caught in her loose hair, one hand resting on the window frame and her eyes lowered toward the road below with a long-awaited, half-disbelieving smile. Around her wrist and trailing behind her into the room runs her golden fate thread, beautiful and heavy as a chain, its links glinting. Guards of Grand Astrologer Heng stand at the tower's foot, and far below, small at the bottom of the frame, the Sovereign and his court come up a bone-white road, seen from behind. Beyond the tower the sky thins to the colour of old paper, faintly ruled like an unwritten page, with a single drop of ink hanging in it. Palette of lavender, star white, gold and old-paper cream. The mood is longing and hushed, a five-hundred-year wait nearly over. Compose it tall in 9:16 so her face and the window fill the upper half and the long drop to the road draws the eye down to the arriving court. ${STYLE}`,

  chronicle_11_1:
    "At dusk on the steps of Cloudpeak's Mountain Gate, raised so high that its great arch now stands against the sky itself, Demoness Chi Lian sits beside the Sovereign with her knees drawn up, speaking quietly, her usual mischief gone. Above and beyond the arch the Crimson Eclipse, a vast red wound with a dark eaten moon at its heart, fills the upper half of the sky, and masons on scaffolds still work high on the gate. In the foreground the worn stone steps and a forgotten wine cup at her side; in the middle ground the two of them small beneath the enormous arch; far below, the clouds and the sect's terraces in shadow. Palette of red corona and crimson cloud against the cool grey of stone and dusk violet. The mood is intimate and solemn, a family story told at the edge of the world. The eye goes from Chi Lian's face up through the arch into the red wound. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_11_2:
    "The Echo War at the mouth of the Crimson Eclipse: on a plain of red stone under a torn crimson sky, eight perfect golden hero-Echoes and their conjured phantom armies clash with the Sovereign's court. In the foreground Su Qingxue cuts down Lin Feng's golden Echo in one clean stroke; in the middle ground Chi Lian's fire and Ming Yue's pipa music, drawn as rings of sound and flame, drown another Echo, Queen Leng Shuang freezes a third mid-lunge in a pillar of ice, and Dugu Xue and War-Queen Feng Ling charge side by side at a bronze-armoured war-god Echo. The Sovereign stands high on a red rock in the upper middle, robes streaming, directing nothing, simply watching his people win. Behind, the wound in the sky glows like an eclipse corona over the whole battle. Palette of blood red, black stone, hero gold, ice blue and flame orange. The mood is triumphant chaos, prizes who chose their own side. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_11_3:
    `On the red stone at the edge of the Crimson Eclipse Abyss the first Echo attacks: a flawless golden copy of the young hero Lin Feng, perfect and expressionless, its body made of glowing gold brushstrokes, diving down with a perfect sword aimed straight at the heart, every movement leaving a trail of written gold strokes behind it like a sentence being inked. Your court meets it from every side at once. In the foreground, the focus of the picture, Ye Wan'er of the Crimson Moon snaps her red parasol open to catch the Echo's blade in a burst of sparks, her face alight with delight; around her a healer flings a jar of powder, a broad-shouldered swordsman swings low and arrows streak in from above, while the Sovereign stands at the back of the melee, seen from behind. Above them the wound in the sky glows like an eclipse corona over a torn crimson heaven. Palette of blood red, black stone, Echo gold and the vivid scattered colours of the court. The mood is fierce, chaotic and alive, people against a perfect line of text. Compose it tall in 9:16 so the Echo's lunge cuts down from the top and breaks on the parasol in the lower middle. ${STYLE}`,

  chronicle_11_4:
    `A lore painting of the birth of the Crimson Eclipse, thirty thousand years ago. On the highest peak of an ancient world the young Matriarch Chi Yue, a fierce, beautiful rebel in crimson battle robes with her long black hair streaming upward, tears the sky open with both hands, and the heavens split along a jagged seam of red lightning. She is painted from below at the height of her effort, the focus of the picture, teeth bared in a laugh. Through the widening rent pours a blood-red light and, very faint and far beyond, the suggestion of endless shelves and a single desk. The storm whirls around her, the moon above is half eaten by the opening wound and becomes the first eclipse, and on the slopes below the armies of the old era kneel and stare. Palette of crimson, black storm cloud, red lightning and the cold white of the old moon. The mood is mythic defiance, the oldest rebellion in the world. Compose it tall in 9:16 so the eye climbs from the kneeling armies up her straining arms into the tearing sky. ${STYLE}`,

  chronicle_11_5:
    `The moment after the Hero of Ten Thousand Fates falls: across the plain of red stone at the bottom of the Crimson Eclipse Abyss, eight blazing gold destinies tumble free like a broken string of suns, rolling and bouncing over the rocks, each a small sun trailing a gold thread, lighting the whole Abyss from below. In the foreground, the clear focus of the picture, Demoness Chi Lian stands on a red rock with her crimson robes and long hair blown back by the light, one arm half raised against the glare and a fierce, exhilarated grin on her face. Behind her the Sovereign stands among the scattered suns, seen from behind, and the court gathers at the edges in silhouette. Where the Hero stood, only a dissolving shell of gold brushstrokes remains, falling apart like ash. Above, the torn crimson sky and its eclipse corona are dimmed by the light rising from the ground. Palette of crimson, black stone and overwhelming molten gold. The mood is awe and release, a victory too bright to look at. Compose it tall in 9:16 so the eye goes from Chi Lian's face down to the rolling suns and up to the fading eclipse. ${STYLE}`,

  chronicle_12_1:
    "Deep in the endless library beyond the sky, the Scribe of Ten Thousand Fates sits at a vast, ink-stained desk lit by a single hanging lamp, a robed figure with no face of its own: in place of a face, borrowed faces flicker and overlap like reflections in water, Elder Mo, Cardinal Yin, Patriarch Cang, a young Xing Lan and, clearest of all, the Sovereign's own. The Sovereign stands before the desk in the lower middle, seen from behind and to one side. Behind him his whole court fills the aisle between towering shelves of books, dozens of companions standing silent and still, receding into gloom. In the foreground the edge of the desk, an inkstone and a wet brush; above, shelves rise out of sight into darkness and drifting paper. Palette of old parchment, ink black, lamp gold and the ghostly pale of the faces; the mood is hushed confrontation with the author of everything. The eye goes to the flickering faces, then back down the aisle of the court. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_12_2:
    "In the library beyond the sky, the Sovereign stands perfectly still at the centre while his companions around him cut the black from their own threads: Lin Yue, Ye Wan'er, Su Qingxue, Chi Lian, Leng Shuang, Xing Lan and others, each slicing or tearing a thick black thread from her wrist with a blade, a hand or a flame, the severed black curling away into smoke, and each taking a step toward him. Each companion's thread beneath shines back to its own colour, gold, red and grey, all leading to the Sovereign. In the foreground the falling black threads and a woman's hand mid-cut; in the middle ground the ring of companions closing around him; above, at the top of the frame, a giant shadowy hand holding a brush has stopped in mid-air, a drop of ink trembling at its tip. Palette of parchment gold and ink black, with the threads in vivid colour. The mood is loyalty as rebellion, quiet and overwhelming. The eye goes from the cut threads to the Sovereign, then up to the hesitating brush. Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic; no text or lettering anywhere in the image.",

  chronicle_12_3:
    `In the library beyond the sky, at the lectern at its centre, a Heart Demon erupts out of an open book with a scraped cover: a towering shape of wet black ink and torn paper whose face shifts through the faces of every hero you have defeated, then a proud old sect founder's face, then a young disciple's holding a torch, its ink arms lashing out as pages tear free and whirl around it like a blizzard. The Sovereign climbs toward it up the steps of the lectern through the storm of paper, seen from behind and below, one hand raised and glowing, his robes torn by the wind of pages. The book's last page shines with fresh ink running down it like tears. All around, endless shelves rise into darkness, the books on them trembling. Palette of parchment, ink black, lamp gold and the pale ghostly sheen of the faces. The mood is a fight with oneself at its most violent. Compose it tall in 9:16 so the demon towers over the upper half and the climbing figure drives up from the bottom. ${STYLE}`,

  chronicle_12_4:
    `A lore painting of the first page. At the dawn of everything, in a pale formless void like blank paper, a vast robed figure with no face sits at a simple desk and lifts a brush for the very first time. From its first stroke a world unfolds downward through the frame like ink spreading on wet paper: mountains, rivers, the first cities, and on the very first ridge two tiny figures facing each other, one wreathed in gold light and one in shadow, the first hero and the first villain. Above the desk the void stays blank and silent, and beside the Scribe the first few books lie stacked, still thin. Every line of the young world is ink still wet, glistening. Palette of paper white, soft grey wash and black ink, with a single touch of gold on the first hero. The mood is solemn and lonely, creation as a habit that could never stop. Compose it tall in 9:16 so the eye moves from the lifted brush down through the spreading world to the two small figures. ${STYLE}`,

  chronicle_12_5:
    `Ye Wan'er of the Crimson Moon, an enchantress of twenty-four, leans against a towering bookshelf in the endless library beyond the sky, posed for the viewer: a crimson gown slit high at the thigh, her red parasol folded and hooked over one arm, the book of her own life open in one hand, and between her red lips a torn page she is biting into, with a wicked, delighted look straight at us. Torn scraps of paper flutter at her feet. Further along the aisle, softly lit, other women of the court read their own books in silence: one weeping, one laughing, one hugging a volume to her chest. At the edge of the frame the Sovereign stands in profile, partly cut off, watching her. The shelves rise out of sight into darkness and drifting paper, every spine a life. Palette of old parchment, ink black, lamp gold and her vivid crimson. The mood is wicked, playful and defiant, a woman refusing to be written. Compose it tall in 9:16 so her face and the torn page sit in the upper middle and the aisle recedes behind her. ${SENSUAL}`,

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
