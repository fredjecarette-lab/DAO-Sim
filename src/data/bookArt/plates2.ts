// Book paintings, writer 2 (types.ts): the plates of each book and what Gemini is to paint for each.
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign's default name, for Gemini only (the plates themselves never name him). */
const MO = "Mo Xuanye";
/** The closing line of every prompt. */
const STYLE =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait, with no text or lettering anywhere in the image.";

export const PLATES_2: Record<string, BookPlateSpec[]> = {
  mingyue: [
    {
      n: 1,
      part: 0,
      title: "A Moon of Her Own",
      caption:
        "The first night in her new pavilion she played until the moon went down, and in the morning three outer disciples were found asleep on the stairs below it, where they had sat down to listen.",
    },
    {
      n: 2,
      part: 3,
      title: "The Quarrel on the Dock",
      caption:
        "It was the morning they walked off the boat free, and she said something cruel on that dock because the true thing, that she was terrified of needing anyone so much, would not come out.",
    },
    {
      n: 3,
      part: 5,
      title: "A Suite in Many Movements",
      caption:
        "She composed the suite in the mornings, lying across your lap in the rooftop pavilion, and hummed every new bar against your chest to hear whether it sat true on top of your note.",
    },
  ],

  huaqian: [
    {
      n: 1,
      part: 1,
      title: "Two Kinds of Guard",
      caption:
        "Lin Yue left a blanket at your door every night because you forgot to sleep, and Hua Qian, watching from the roof, did not think much of guarding with blankets and thought rather more of the girl than she meant to.",
    },
    {
      n: 2,
      part: 3,
      title: "Before Attempt Three",
      caption:
        "She planted it in her first week on the mountain, while she still meant to kill you, and never could explain why a woman with three moons to live would plant anything at all.",
    },
    {
      n: 3,
      part: 4,
      title: "The Guild Burns",
      caption:
        "She delivered your head, felt the poison leave her blood under the third full moon, and burned the hall that had bought her at six on her way out, without once looking back.",
    },
  ],

  xiewuyou: [
    {
      n: 1,
      part: 0,
      title: "Both Sides of the Board",
      caption:
        "For twelve years he played both sides, because no one left in the Nine Provinces could see the board, and he had not lost a game since he was eighteen.",
    },
    {
      n: 2,
      part: 3,
      title: "A Cloudless Night",
      caption:
        "The coroner wrote “an act of Heaven” before the ashes had cooled, and the Court agreed so quickly that he knew someone had written it down in advance.",
    },
    {
      n: 3,
      part: 5,
      title: "Back to the Door",
      caption:
        "He had sat facing the door in every room for twelve years, and in your study he turned his chair round, put his back to it, and never turned it back.",
    },
  ],

  chilian: [
    {
      n: 1,
      part: 1,
      title: "Paid in Pearls",
      caption:
        "She had paid her nightingale in pearls for six years, and you were the first guest she ever let see that she closed her eyes while Ming Yue played.",
    },
    {
      n: 2,
      part: 2,
      title: "Her Back to the Sky",
      caption:
        "In three hundred years she had arranged every throne, every bath and every balcony in the Gorge so that she would never once have to face the sky.",
    },
    {
      n: 3,
      part: 3,
      title: "The Mother Who Followed",
      caption:
        "Her mother walked after the grandmother who had torn the sky and did not look back, and Chi Lian, standing on the steps of a throne that was suddenly hers, did not call after her.",
    },
    {
      n: 4,
      part: 5,
      title: "Children Pointing at the Sky",
      caption:
        "The old women of the Gorge had pulled down pointing hands for thirty thousand years, and the summer the first of them let a granddaughter point, Chi Lian raised her cup to her across the water.",
    },
  ],

  zhaolinyu: [
    {
      n: 1,
      part: 0,
      title: "A Branch at the Gate",
      caption:
        "She opened the branch house before the ink on your bargain was dry, and by sunset she had priced the gate, the stair, the bell and, under her breath, you.",
    },
    {
      n: 2,
      part: 2,
      title: "Three Merciless Seasons",
      caption:
        "She was nineteen and still in mourning white the night she began the Ledger of Impossible Luck, and its first entry was her father's name.",
    },
    {
      n: 3,
      part: 5,
      title: "Riveted, Not Gilded",
      caption:
        "She mended it the old way, with little brass staples, because gold would have hidden the cracks and she meant to keep count of every one.",
    },
  ],

  liuqing: [
    {
      n: 1,
      part: 0,
      title: "The Door Left Open",
      caption:
        "She left her door open that first night to see what you would do, and when you walked past it she sat up until dawn wondering what it meant.",
    },
    {
      n: 2,
      part: 2,
      title: "Lanterns in the Ashes",
      caption:
        "Everything she had owned for eighteen years burned that night, and the one thing she carried out of the fire was the cheap child's pipa she had taught Ming Yue on.",
    },
    {
      n: 3,
      part: 4,
      title: "Red Paper, Burning",
      caption:
        "She wrote down every title she had ever been sold under, one to a slip of red paper, and burned them all before she would let you offer her one more.",
    },
  ],

  baizhan: [
    {
      n: 1,
      part: 0,
      title: "Whose Banner It Was",
      caption:
        "He came home three days early, and when you asked about the two bandit chiefs tied to the last wagon he said they had asked whose banner it was, and that was the whole of his report.",
    },
    {
      n: 2,
      part: 3,
      title: "North to the Iron Gate",
      caption:
        "He stood before the gate where his brother had starved until the light went, and said aloud only the line he had always been able to read: “Big brother, the food's late again.”",
    },
    {
      n: 3,
      part: 4,
      title: "Stitching the Banner",
      caption:
        "Linyu stitched his family's road-sign beneath Cloudpeak's crest with her own hands, in gold thread she said was wasted on a stubborn mule, and would let no one else touch the needle.",
    },
  ],

  fengzhi: [
    {
      n: 1,
      part: 1,
      title: "A Law of Exquisite Cruelty",
      caption:
        "You drafted the Windfall Tariff together by lamplight, and she laughed so hard at the clause on wells that she had to begin the page again, which no clerk in her service had ever seen her do.",
    },
    {
      n: 2,
      part: 2,
      title: "The Morning of Her Exile",
      caption:
        "Her mother stood on the palace wall that morning in the golden pin and did not wave, because a consort who waves is seen to need something, and she died of a cough the following winter.",
    },
    {
      n: 3,
      part: 3,
      title: "The Scandal of Her Maids",
      caption:
        "Her maids had pinned up her hair every morning since she was a child, and the morning she read the harbour reports with it hanging loose past her waist, they did not know where to look.",
    },
    {
      n: 4,
      part: 5,
      title: "One Block, Two Seals",
      caption:
        "The guild's oldest carver said heaven jade had never once been split cleanly, and she informed him that it would be this time, by decree, and it was.",
    },
  ],

  yaoling: [
    {
      n: 1,
      part: 0,
      title: "Out of Spite",
      caption:
        "For two hundred years she watched the pickers take her brothers and sisters for pills, and the morning she finally stood up on two legs, it was mostly so that she could glare at them properly.",
    },
    {
      n: 2,
      part: 2,
      title: "Her Teacher in the Chair",
      caption:
        "Shen Lian had sat up all night with every remedy she had ever scolded her about, and the first thing Yao Ling did on waking was pull a blanket over her teacher.",
    },
    {
      n: 3,
      part: 4,
      title: "Who Will Play the Flute",
      caption:
        "She went to the foot of the Scripture Tower with a branch in full flower to ask, and Xiu Yin said yes before the question was finished and then shut the window very fast.",
    },
  ],

  xiuyin: [
    {
      n: 1,
      part: 0,
      title: "Nine Formations, No Ink",
      caption:
        "She drew your fate nine times in nine formations, and when the ninth came out as blank as the rest, she said aloud, to no one, that it was impossible, and went to see for herself.",
    },
    {
      n: 2,
      part: 3,
      title: "Arrays Before Letters",
      caption:
        "She drew her first formation in the sand before she could write her own name, and her teacher kept that sand tray until the day the Alliance came for him.",
    },
    {
      n: 3,
      part: 4,
      title: "Soup From Grandmother",
      caption:
        "The note said only ‘Finally.’ in the Matron's firmest hand, and Xiu Yin ate every drop of the soup without once lifting her eyes from the bowl.",
    },
  ],
};

export const PROMPTS_2: PlatePrompts = {
  // ===================================================================================== MING YUE
  mingyue_1: `Ming Yue alone on her first night in the rooftop pavilion above Cloudpeak's Inner Court, sitting sideways on the carved rail in star-silk with her pipa across her knees, eyes half closed, listening to the note she has just played. A huge pale full moon fills the top third of the frame behind the pavilion's upswept eaves, silvering the silk and the strings. Below her the mountain falls away in tiers of curved roofs, lantern-lit courtyards and stairs drifting with night mist, and halfway down one long stair three tiny outer disciples sit huddled together, faces turned up to the music. The eye goes from the moon to her face and hands, then down the stair into the dark. Palette of moon-silver, deep violet and indigo with warm points of lantern gold; mood languid, private and enchanted. ${STYLE}`,
  mingyue_2: `A memory from four years before Cloudpeak: a wet wooden dock on the Crimson river at grey dawn, the day Ming Yue and Liu Qing walked off the pleasure boat free. In the foreground Ming Yue, a little younger, in a plain travelling dress with her pipa clutched to her chest like a shield, has half turned away, chin up, eyes bright with anger and held-back tears; a step behind her Liu Qing, in muted plum silk with a small bundle on her shoulder, holds out an open hand that has not yet dropped. In the middle distance the painted pleasure boat rides at its mooring with its red lanterns gone dark, and further down the dock a river barge bound for the Jade Metropolis waits with its sail half raised. Mist on the water and a low pewter sky fill the top of the frame, wet planks and their reflections the bottom, and the eye goes to the small gap of air between the outstretched hand and the turned shoulder. Palette of muted rose, slate and river-green with one dull lantern red; mood raw, quiet and heartbreaking. ${STYLE}`,
  mingyue_3: `Married life, a lazy late morning in the rooftop pavilion: Ming Yue lies across ${MO}'s lap on a low daybed, her head against his chest, humming with her eyes closed while one hand marks time in the air. He is seen only in part, from the shoulder down, a dark sleeve and one hand resting in her hair. Her pipa leans against the rail with a forgotten cup of pear wine beside it, and loose sheets of her new suite, their notation only soft smudges of ink, are scattered over the floorboards under wine cups, a few lifting off the edge into the bright air. The curled eaves and a wind chime hang above, and beyond the rail Cloudpeak's roofs and green peaks stand in clear spring sunshine across the top of the frame, while the drifting sheets lead the eye down to the bottom. Warm honey light, soft violet silk, peach and jade; mood tender, domestic and content. ${STYLE}`,

  // ===================================================================================== HUA QIAN
  huaqian_1: `Night at Cloudpeak, the corridor outside the Sovereign's chambers, seen from slightly above. In the lower half of the frame Lin Yue, in soft healer's robes with a small paper lantern, crouches to set a neatly folded blanket against the closed door, her face gentle and a little sleepy. On the eaves directly above her, in the upper half, Hua Qian crouches on the roof tiles in dark slit silk with her crimson petal-shaped blade across her knees, watching the girl below with an unreadable face, almost invisible against the moon, a sprig of plum blossom on the tiles beside her. Warm lantern glow below and cold blue moonlight above split the tall frame in two, and the eye climbs from the blanket to the watcher. Palette of midnight blue, silver and plum-crimson around one amber pool of light; mood hushed, protective and quietly funny. ${STYLE}`,
  huaqian_2: `Hua Qian alone in her first week at Cloudpeak, on a bare rock ledge high on the cliffs behind the ridge in the hour before dawn, the wind tearing at her dark silk and loose hair. She kneels pressing the roots of a thin young plum sapling into a crack in the stone, binding its trunk to a jut of rock with strips of old blade-wrap held in her teeth and one hand. The sapling and her hands fill the foreground, her intent, guarded face catches the first grey-pink light in the middle, and far below and behind her the whole of Cloudpeak lies small and asleep in a sea of cloud. The last stars and a pale waning moon fill the top of the frame, the cliff falls away into mist at the bottom, and the eye rests on the single closed bud on the sapling. Palette of cold slate, dawn rose and the faintest blossom pink; mood solitary, stubborn and secretly tender. ${STYLE}`,
  huaqian_3: `The night of the third full moon: the Blood-Lotus Pavilion, a black-lacquered assassins' hall in a hidden ravine, is going up in flames behind Hua Qian as she walks away from it down a long stone stair. She fills the foreground, calm, her crimson petal blade held low in one hand, ash and sparks swirling around her and the cold moon lighting her face. In the middle distance the hall's tiered roofs collapse into fire and its blood-red lotus banners burn; above, the huge full moon glows orange through the smoke and fills the top of the frame. The stair leads the eye up from her face to the fire and the moon. Palette of black, ember orange and deep crimson against cold moonlight; mood fierce and final, a weight lifting. ${STYLE}`,

  // ===================================================================================== XIE WUYOU
  xiewuyou_1: `The years of Xie Wuyou's exile, long before Cloudpeak: a bare rented room in a provincial town on a rainy night, one oil lamp, rain streaming down the window paper. Xie Wuyou sits alone at a worn weiqi board in a faded scholar's robe, looking older than his years, reaching to place a white stone while the bowl of black stones waits on the empty side of the board as if for a player who is not there. On a shelf behind him, half in shadow, a small wooden toy sword and a fine calligraphy brush are kept side by side like relics of his son and his wife. The lamp throws his long shadow up the wall into the top of the frame, and the board and his hand sit at the centre, where the eye goes first. Palette of ink black, lamp amber and cold rain-blue with deep green shadows; mood solitary, patient and quietly grieving. ${STYLE}`,
  xiewuyou_2: `A memory from the old imperial capital, twelve years before Cloudpeak: a scholar's mansion struck by lightning on a perfectly clear night. In the foreground a young Xie Wuyou, a Grand Secretary in court robes and hat, has run into the street and stopped dead, the scrolls of his proof spilling from his arms onto the cobbles. In the middle distance his house burns, its roof beams outlined in fire, with a single frozen bolt of white lightning standing above it out of a sky without one cloud; no figures are seen in the fire. The top of the frame is a serene sky of stars and a bright moon, terribly calm above the flames, neighbours' lanterns and silhouettes cluster at the edges, and the eye goes from his face to the impossible bolt. Palette of deep night blue and starlight against orange flame; mood stunned and tragic, the cruelty of a quiet Heaven. ${STYLE}`,
  xiewuyou_3: `The sworn years: a winter evening in the Sovereign's study at Cloudpeak, the weiqi board moved in for good. Xie Wuyou sits with his back to the open door, laughing with his head thrown back at the move just played, his obsidian fan lying closed and forgotten beside the stone bowls; across the board, seen from behind and over the shoulder, ${MO} sits in dark robes with his hand just lifting from a black stone. Through the doorway behind Xie Wuyou lie a snowy courtyard and a single lantern with no one watching it, two cups of bitter oolong steam on the table, and shelves of scrolls and the Ledger's thick volume rise into the top of the frame. The eye goes from the unguarded open door to his unguarded laugh. Palette of warm lamplight gold, crane-green and ink black against blue snow; mood brotherly, easy, a peace hard won. ${STYLE}`,

  // ===================================================================================== CHI LIAN
  chilian_1: `Night in the Crimson Gorge at Chi Lian's throne-spring: the demoness lounges shoulder-deep in red-tinted steaming water against her throne of red lotus-stone, veiled in steam, a cup of warmed crimson wine on the rim, her eyes closed and her face for once unguarded as she listens. On a flat rock at the water's edge Ming Yue, her songstress of six years, plays the pipa in star-silk, and a small scatter of pearls gleams on the stone beside her, her pay, flicked there one by one. The dark rim of the spring and a curl of steam fill the foreground, the two women the middle, and behind them the red cliffs of the Gorge climb in terraces of smaller lantern-lit springs into a starry sky across the top of the frame. The eye goes from the pearls to Chi Lian's closed eyes. Palette of crimson, rose and black with pearl white and lantern gold; mood sensuous and hushed, a queen at rest. ${STYLE}`,
  chilian_2: `Chi Lian alone on her throne of red lotus-stone above the steaming Gorge late at night, seated upright in crimson robes with her chin on one hand, her back turned deliberately to the sky. Behind and above her, filling the upper half of the tall frame, runs the ancient scar her grandmother tore in the heavens: a long, faintly glowing red wound across the stars. Peach blossoms out of season drift on a warm wind through the steam around the throne, and one has settled in her hair unnoticed. Below, the terraced springs of the Gorge glow with lanterns, and the throne's carved steps descend into steam at the bottom of the frame. The eye goes from the scar down to her face, which looks out of the picture and away from it. Palette of deep crimson, black and smouldering rose with pale blossom pink; mood proud, lonely and defiant. ${STYLE}`,
  chilian_3: `A memory from three centuries ago in the Crimson Gorge: Chi Lian's mother, brilliant and restless in streaming crimson robes and loose black hair, climbs a road of red steam rising from the deepest spring toward the glowing scar in the sky, already small and far up the frame, never looking back. At the bottom of the frame, seen from behind, a young Chi Lian stands alone on the steps of the red lotus-stone throne, slight and straight-backed, her fists closed at her sides. Between them lies the whole height of the tall frame, empty air and rising steam, with the scar burning across the top, and the terraced springs on either side are dark, their lanterns unlit, as if the Gorge is holding its breath. The eye travels up the steam road from the girl's back to the vanishing woman. Palette of ember red, ash grey and black under the cold glow of the scar; mood stark, mythic and abandoned. ${STYLE}`,
  chilian_4: `The married years, a summer dusk in the Crimson Gorge seen from a village terrace on the cliff. In the foreground a little girl stands on a low stone wall pointing straight up at the sky with her whole arm, while her old grandmother beside her, hand half raised from habit, lets her do it and looks up too. Below them in the middle distance, in the great throne-spring, Chi Lian reclines in the steam beside ${MO}, seen from behind with his arm along the rim, and lifts her wine cup toward the child in salute. Across the top of the frame the old scar in the sky has gone dark and quiet, a healed seam among the first evening stars, while lanterns are lit on every terrace and the springs glow rose and gold. The eye runs from the girl's pointing hand up to the healed scar and back down to the queen's raised cup. Palette of dusk violet, warm rose, crimson and lantern gold; mood joyful, a homecoming, a curse lifted. ${STYLE}`,

  // ===================================================================================== ZHAO LINYU
  zhaolinyu_1: `Opening day of the Golden Vault's branch house beside Cloudpeak's Grand Mountain Gate, late afternoon. Zhao Linyu stands on the new building's steps in gold-thread embroidered silk, abacus on her hip, a jeweller's loupe raised to her eye as she appraises the great gate itself while a clerk scribbles behind her; a step to her left, between her and the carts, stands Bai Zhan, tall and plain in road leathers with his spear wrapped in oilcloth, watching the crowd. In the middle distance a line of gold-bannered caravan wagons winds up the mountain road, porters carry chests through the lacquered doors and outer disciples gawk. The sect's tiered halls and the long mountain stair climb into gold-lit cloud at the top of the frame, and the eye goes from her loupe up to the gate she is pricing. Palette of gold, cinnabar, cream and mountain blue-green; mood bustling, brisk and wry. ${STYLE}`,
  zhaolinyu_2: `A memory from ten years before Cloudpeak: the Golden Vault in the Jade Metropolis the week her father died, its great hall stripped bare by creditors, the shelves empty and pale squares on the walls where treasures once hung. Zhao Linyu at nineteen sits alone at a single desk in the middle of the emptiness, in mourning white with her hair plainly pinned, her father's worn brass seal beside her hand and an abacus and a fresh, blank ledger before her, brush raised. One lamp lights her set, dry-eyed face, and the rest of the hall falls away into darkness. Bare shelves and high beams climb into shadow at the top of the tall frame and the long empty floor runs toward the viewer at the bottom, so that she looks very small and very determined. Palette of ink black, mourning white and lamp gold with a dull glint of brass; mood grief turning into resolve. ${STYLE}`,
  zhaolinyu_3: `Married life, late at night in the Sovereign's study: Zhao Linyu sits close at the desk mending a plain clay bowl broken cleanly in three, the bowl her father ate from at his first stall on Old Bowl Lane. ${MO}'s hands, seen from his side of the desk, hold two of the pieces together while she sets a tiny brass staple across the crack with fine tweezers, her face intent and soft, a loupe pushed up into her hair. Beside the bowl lie her father's worn brass seal, a tray of brass staples, a small bow drill and her ledger, pushed aside and shut. The lamp makes a warm circle around the hands and the bowl at the centre of the frame, with shelves and a night-blue window full of the mountain's lanterns above and the desk's edge and her gold-embroidered sleeve below. Palette of earthen clay, brass, lamp amber and deep blue; mood intimate, careful and quietly healing. ${STYLE}`,

  // ===================================================================================== LIU QING
  liuqing_1: `Late at night in the new Silk-Lantern Wing at Cloudpeak. In the foreground, seen from behind, ${MO} walks away down a long corridor hung with soft silk lanterns, not turning his head. To one side a door stands ajar with its key in the lock on the inside, spilling warm light, and through the gap Liu Qing sits at her mirror with her hair half down and her paint half wiped away, a cloth in her hand; in the bronze mirror her eyes are fixed on the doorway behind her, watching him pass. Lanterns fill the top of the tall frame and a line of light across the floorboards runs down to the bottom, and the eye goes from her eyes in the mirror to his back. Palette of plum, rose and lantern gold against corridor shadows; mood curious and wary, the first stirring of trust. ${STYLE}`,
  liuqing_2: `Dawn after the Jade Pavilion burned, in the Jade Metropolis: Liu Qing sits on the scorched marble steps of the ruin in a soot-streaked plum gown, a man's dark outer robe around her shoulders, cradling a small, cheap child's pipa in her lap. Around her the women and street informants of her silk-lantern network are arriving one by one through the drifting smoke, each carrying a small lit silk lantern, gathering in a quiet ring on the steps. Behind them the pavilion's blackened beams stand against a pale, smoky sunrise that fills the top of the frame, a few embers still glowing, and ash, broken tiles and a dropped hairpin fill the bottom. The eye goes from the little pipa to the ring of lanterns closing round her. Palette of ash grey, smoke pink and soot black, warmed by dozens of small gold lantern lights; mood exhausted and tender, not alone. ${STYLE}`,
  liuqing_3: `Night on the balcony of the Silk-Lantern Wing: Liu Qing, without paint or perfume, in plain grey silk with her hair loose, kneels by a small bronze brazier and feeds slips of red paper into the flames one at a time, the slips blank to the eye. The burning slips curl and rise as sparks into the dark, a little pile of unburned ones waits beside her knee, and her face, lit from below by the fire, is calm and fierce at once. Behind her the lanterns of her wing hang unlit, and beyond the balustrade Cloudpeak's mountains lie under a wide, star-filled sky across the top of the frame. The sparks lead the eye upward from her hands into the stars. Palette of grey silk, ember red, ink-blue night and starlight; mood private, cleansing and self-possessed. ${STYLE}`,

  // ===================================================================================== BAI ZHAN
  baizhan_1: `Sunset on the mountain road below Cloudpeak's Grand Mountain Gate, as Bai Zhan's first Cloudpeak convoy comes home over the last pass three days early. In the foreground Bai Zhan walks at the head with a slight limp, leading the lead horse by the bridle, his gilded spear on his shoulder and his weathered face giving nothing away. Behind him a long line of dusty wagons flying Cloudpeak's banner snakes back down the switchbacks, and on the tailboard of the last wagon sit two burly bandit chiefs, trussed back to back and sulking. The great gate and its lanterns fill the top of the frame against a gold and rose sky, with outer disciples crowding its steps to stare. The eye follows the road from his face back to the bound bandits and up to the gate. Palette of dust gold, iron blue and sunset rose; mood dry, understated and quietly triumphant. ${STYLE}`,
  baizhan_2: `The far northern frontier in deep winter: the Iron Gate, a vast black iron-bound fortress gate in a snow-choked mountain pass, old and silent. Bai Zhan stands alone before it in the foreground, seen in three-quarter view from behind in a heavy cavalry cloak crusted with snow, his gilded spear grounded beside him and a creased, rain-stained letter in his bare hand. A little way back in the middle distance ${MO} waits by two horses, seen from behind, keeping his distance. Snow blows across the frame; the gate's dark bulk and the grey sky fill the top, and trampled snow and a few half-buried ration crates fill the bottom. The eye goes from the letter in his hand up to the closed gate. Palette of iron grey, snow white and the faint gold of the spear; mood grief, stillness and a promise kept. ${STYLE}`,
  baizhan_3: `The night before Bai Zhan's sworn-brother ceremony, in the bunkhouse by the Grand Mountain Gate: Zhao Linyu sits on a stool in her gold-embroidered silk with a great crimson spear-banner spread across her knees and the table, stitching his family's simple road-sign in gold thread beneath Cloudpeak's crest, both shown as plain emblems without characters. Bai Zhan stands over her holding up an oil lamp for her to see by, awkward and still, his big scarred hand very careful with the light, looking at the banner rather than at her. His spear leans against the wall behind them like a hat hung up, and a horse looks in through the open half-door from the dark yard. The lamp makes a warm pool around the two of them in the middle of the tall frame, with rafters and hanging tack above and the spilling silk of the banner below, and the eye goes from the needle in her fingers to his face. Palette of lamp amber, banner crimson and gold, worn wood and iron blue; mood gruff, loyal and quietly moved, like family. ${STYLE}`,

  // ===================================================================================== FENG ZHI
  fengzhi_1: `Night in Princess Feng Zhi's study high in the Emerald Spire above the Jade Metropolis harbour, as she and ${MO} draft the Windfall Tariff together. Feng Zhi, immaculate in layered imperial silk with her hair pinned high by her mother's golden pin, has dropped her brush and is laughing helplessly behind her sleeve; ${MO} sits beside her at the long desk, seen from behind and in partial profile, pointing at a line of the document. The decree before them glows faintly with spirit ink, its marks too pale to read, and crumpled first drafts lie around the desk. Through tall round windows behind them the harbour spreads out in a thousand lantern lights and ship lamps under a dark sky across the top of the frame, and the eye goes from her laughing face to the glowing page. Palette of imperial purple, jade green and gold against deep night blue; mood conspiratorial, petty and delighted. ${STYLE}`,
  fengzhi_2: `A memory from the old imperial capital: the snowy morning Feng Zhi was exiled at nineteen. In the foreground she sits upright in a plain closed carriage passing through the open city gate, in travelling silk, looking back over her shoulder with a perfectly composed face and white knuckles on the window frame. Far up on the high vermilion palace wall in the middle distance stands her mother, a slender minor consort in pale robes, the golden hairpin catching the light in her hair, hands folded, not waving. Light snow falls; the vast palace roofs and towers fill the top of the frame under a white winter sky, and ranks of indifferent guards and the frozen road fill the bottom. The eye goes from the daughter's eyes up the long wall to the small figure and the glint of gold. Palette of vermilion, snow white and grey with one point of gold; mood restrained, proud and heartbreaking. ${STYLE}`,
  fengzhi_3: `Morning in Princess Feng Zhi's private rooms at the top of the Emerald Spire: for the first time she sits at her desk with her long black hair hanging loose past her waist, in a simple inner robe, reading a harbour report and sipping tea, utterly unbothered. In the doorway behind her two maids in court dress stand frozen, one holding a tray of untouched hairpins and combs, the other hiding her mouth behind her sleeve. Her jade seal and a bowl of weiqi stones sit near her hand, and a small empty cushion on the desk shows where the golden pin used to rest. Tall windows pour clean morning light over the harbour and the sea across the top of the frame, silk hangings and a polished floor fill the bottom, and the eye goes from the frozen maids to her calm profile. Palette of morning gold, pale jade and plum against the black of her hair; mood light, wry and newly free. ${STYLE}`,
  fengzhi_4: `Before the Lantern Festival wedding, in a master jade-carver's workshop in the Jade Metropolis at night: a block of luminous heaven jade lies split into two perfect halves on a dark silk cloth, glowing softly from within. Feng Zhi, in imperial gold, leans over the bench holding one half in her palm, and ${MO}'s hand, from the edge of the frame, holds the other so that the two broken faces almost meet. Behind them the old carver, white-bearded with his chisel still raised, stares as if at a miracle, among tools, shavings and racks of jade blanks in the shadowy workshop. The jade's pale green light rises across her face in the middle of the frame, festival lanterns seen through the window fill the top, and the bench and spilled jade dust fill the bottom. The eye goes from the two halves to her fierce, satisfied smile. Palette of glowing jade green, imperial gold and deep shadow; mood momentous, intimate and triumphant. ${STYLE}`,

  // ===================================================================================== YAO LING
  yaoling_1: `Three hundred years ago on the misty cliffs of the Emerald Bamboo Sanctuary at dawn: Yao Ling takes human shape for the first time, rising from a mossy ledge among clusters of glossy red-brown lingzhi. She is barefoot, dressed in moss and lingzhi-brown leaves, her hair full of spores and tiny ferns, and she glares furiously after two herb-pickers climbing away up their ropes with baskets full of her kin. The ledge, the remaining lingzhi and her small bare feet in the moss fill the foreground, her fierce little face the middle, and the pickers dangling on their ropes against a vast cliff of bamboo and waterfalls fill the top of the frame, with mist pouring through the valley at the bottom. The eye goes from her glare up the rope to the full baskets. Palette of moss green, lingzhi russet, dawn gold and mist white; mood indignant, comic and quietly sad. ${STYLE}`,
  yaoling_2: `Dawn on the Mystic Herb Terrace after Heaven's Correction: Yao Ling lies waking on a pallet among her plants, pale, the leaves in her hair still browned at the tips but a few new green ones uncurling. ${MO}'s scratched, bandaged hand rests over her heart, his sleeve entering from the edge of the frame; she covers it with one hand and reaches with the other to pull a blanket over Shen Lian, who sleeps slumped in a chair beside her with her head tipped back among bowls, pestles, scattered herbs and a guttered lamp. All around, the terrace plants lean toward Yao Ling as if in relief. The first sunlight comes over Cloudpeak's peaks and fills the top of the frame with gold and mist, the litter of remedies fills the bottom, and the eye goes from the hands over her heart to the sleeping teacher. Palette of fresh green, pale gold and soft earth brown; mood exhausted, tender, relieved. ${STYLE}`,
  yaoling_3: `Evening at Cloudpeak at the foot of the Scripture Tower: Yao Ling stands barefoot on the terrace below, grinning, holding a flowering branch high over her head like a banner and calling up, blossom caught in her hair. High above in the tower's top window, Xiu Yin leans out with her bamboo flute in one hand, scarlet to the ears, caught halfway between answering and hiding. The tower rises through the whole tall frame, its eaves and window lanterns against a lavender dusk sky, bamboo tossing around its base, and petals drift up on the wind between the two women. The eye climbs from Yao Ling's raised branch to Xiu Yin's flustered face. Palette of spring green, blossom white and pink, teal and lavender dusk; mood bright, shy, comic and sweet. ${STYLE}`,

  // ===================================================================================== XIU YIN
  xiuyin_1: `Night in the Mist Pavilion of the Emerald Bamboo Sanctuary at the end of Xiu Yin's three silent years: she kneels at the centre of a ring of nine large array diagrams laid out on the floor, each a luminous web of pure jade-green geometry without any characters, and in every one a single line stands conspicuously empty, a gap with no ink. Dust lies on everything except one spotless desk in the background, kept for a teacher who will not come back. She holds her bamboo flute against her chest and stares at the ninth diagram with wide, startled eyes, lips parted on her first word in weeks. Mist drifts in through the lattice, the diagrams' glow lights her face from below, and dark beams and a sliver of moon through the screens fill the top of the frame. The eye travels round the ring of diagrams to the empty line and her face. Palette of deep teal, jade glow and dusty ink black; mood eerie and wondering, on the edge of a decision. ${STYLE}`,
  xiuyin_2: `A memory from long ago in the Emerald Bamboo Sanctuary: a rainy afternoon on the veranda of Song Heng's study, bamboo dripping all around. Little Xiu Yin, a small child in a robe too big for her, kneels over a shallow tray of fine sand tracing an array with one finger, tongue between her teeth in concentration. Beside her the Bamboo Formation Patriarch Song Heng, a kindly grey-bearded scholar, leans on his elbow watching in delighted surprise with a brush forgotten in his hand, and in the doorway behind them a younger Matron Xuan Ji stands with a tray of tea, smiling. Rain-streaked bamboo and curved eaves fill the top of the frame, and the sand tray with its clean geometric lines sits at the centre, where the eye goes first. Palette of wet bamboo green, warm wood and soft grey rain; mood warm and nostalgic, a family that was. ${STYLE}`,
  xiuyin_3: `Morning at the top of the Scripture Tower: Xiu Yin sits at her desk wrapped in ${MO}'s dark outer robe, far too big for her, scarlet to the ears, eating soup from a lacquered lunch box with great concentration and refusing to look up. A small folded note stands propped against the box, face down. Behind her, seen from behind at the window, ${MO} is opening the shutters, and soft morning light floods across her array sketches, her flute and the rumpled cushions. Through the window Cloudpeak's roofs and the Herb Terrace lie in fresh light and mist across the top of the frame, the desk and the steaming bowl fill the bottom, and the eye goes from the note to her burning ears. Palette of dawn gold, teal, ink black and soft rose; mood shy, funny and warm. ${STYLE}`,
};
