// Book paintings, writer 3 (types.ts): the plates of each book and what Gemini is to paint for each.
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign's default name, for the painting briefs only (Gemini holds his art under it). */
const MO = "Mo Xuanye";
/** The closing line of every brief. */
const STYLE = "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, tall 9:16 portrait, no text or lettering anywhere.";

export const PLATES_3: Record<string, BookPlateSpec[]> = {
  guwen: [
    {
      n: 1,
      part: 0,
      title: "Out of a Clear Sky",
      caption: "He had thought it a gift from Heaven that afternoon, and spent every month after it watching the gift change the boy.",
    },
    {
      n: 2,
      part: 2,
      title: "Whether He Chose Well",
      caption: "You let the valley go dark before you answered him, and he did not ask a second time.",
    },
    {
      n: 3,
      part: 5,
      title: "The Abyss Field Hospital",
      caption: "By morning every bed in the house held a patient, and every patient had been lectured about his liver.",
    },
  ],

  xuanji: [
    {
      n: 1,
      part: 0,
      title: "Every Guest's Cup",
      caption: "She guessed a different age with every cup, and never the same one twice, which was how you knew she was keeping count.",
    },
    {
      n: 2,
      part: 2,
      title: "The Day They Took Him",
      caption: "That morning she had poured tea for his judges, because in two hundred years she had never refused a guest.",
    },
    {
      n: 3,
      part: 4,
      title: "Choosing the Third Cup",
      caption: "She took longer over the third cup than over the other two together, and would not say whose it was until the day she poured it.",
    },
    {
      n: 4,
      part: 5,
      title: "Red Silk on the Line",
      caption: "The aunties of three villages climbed the hill to be scandalised, and she poured every one of them a cup.",
    },
  ],

  qinshuang: [
    {
      n: 1,
      part: 0,
      title: "One of Forty-One",
      caption: "She wrote the number down before she let anyone help her up, and under it, in the same cramped hand, the reason: a gust.",
    },
    {
      n: 2,
      part: 2,
      title: "It Was a Feint",
      caption: "She told it at every meal for a week, and the feint grew more deliberate with every telling.",
    },
    {
      n: 3,
      part: 4,
      title: "Rehearsing at Sabre-Point",
      caption: "You never asked what she was rehearsing, and she never quite forgave you for guessing.",
    },
  ],

  yingxue: [
    {
      n: 1,
      part: 0,
      title: "Found at the Tomb Mouth",
      caption: "She had nothing left to swear with but her knife, and the Queen took it.",
    },
    {
      n: 2,
      part: 3,
      title: "Carrying Lu Home",
      caption: "She wrapped him in her own furs for the road, because he had been cold for seven years, and wore yours.",
    },
    {
      n: 3,
      part: 5,
      title: "Embers for Lu",
      caption: "The coals came from the road's first fire, and the lotus on the stone was fresh, and she knew exactly who had put it there.",
    },
  ],

  yanfeiyan: [
    {
      n: 1,
      part: 1,
      title: "How to Lose a Battle",
      caption: "It was the first battle plan he had ever drawn up to lose, and he checked its supply lines three times.",
    },
    {
      n: 2,
      part: 2,
      title: "The Iron Gate List",
      caption: "He was the only officer at the Gate who ate last, and on some of those nineteen mornings nothing was left to eat.",
    },
    {
      n: 3,
      part: 5,
      title: "Every Bowl Filled",
      caption: "He asked whether everyone had eaten before he lifted his own bowl, and that day, for once, the answer came back yes.",
    },
  ],

  lengshuang: [
    {
      n: 1,
      part: 0,
      title: "Crowned at Dawn",
      caption: "No one set the crown on her head; by dawn there was no one left in the Citadel she would have let.",
    },
    {
      n: 2,
      part: 2,
      title: "She Did Not Ask",
      caption: "She drew her gauntlet back on, thanked you for the tea in the royal plural, and was gone before the frost on the cups had melted.",
    },
    {
      n: 3,
      part: 3,
      title: "Three Days to Answer",
      caption: "For three days she answered no one at all, and the whole Citadel held its breath with her.",
    },
    {
      n: 4,
      part: 5,
      title: "The Smallest Petitioner",
      caption: "The whole court waited for the word ‘Kneel’, and it never came.",
    },
  ],

  duguxue: [
    {
      n: 1,
      part: 0,
      title: "The Last Child Out",
      caption: "The elders saw only that one child still breathed; none of them asked whose sword she was carrying.",
    },
    {
      n: 2,
      part: 2,
      title: "Third Sword This Month",
      caption: "Yan Ming told the whole forge that love made her clumsy, and Xue did not deny it, which was worse.",
    },
    {
      n: 3,
      part: 5,
      title: "Blossom on the Pillow",
      caption: "She had carried the petals home from the Wastes in her sleeve to win a game you had not known you were playing.",
    },
  ],

  yanming: [
    {
      n: 1,
      part: 0,
      title: "The Bell That Cracked",
      caption: "She tagged it with the date, as she would tag every one after it, and began again.",
    },
    {
      n: 2,
      part: 2,
      title: "Out of Emberthroat",
      caption: "Only she knew where the flaw lay in it, and she never told you either.",
    },
    {
      n: 3,
      part: 5,
      title: "The Furnace Town Dance",
      caption: "The pit lay where her father's forge had once stood, and she danced around it until she could not stand for laughing.",
    },
  ],

  tieshan: [
    {
      n: 1,
      part: 0,
      title: "Three Days in the Breach",
      caption: "Nobody came to relieve him that time either; he held it until there was no one left behind him to hold it for.",
    },
    {
      n: 2,
      part: 3,
      title: "An Answer for the Boy",
      caption: "The boy's letter said only ‘Why?’, and he sat over his answer longer than he had ever sat a watch.",
    },
    {
      n: 3,
      part: 5,
      title: "Two Knocks at Dawn",
      caption: "A jar of pickles stood by his shield out of the wind, and he had begun, very cautiously, to answer it.",
    },
  ],

  fengling: [
    {
      n: 1,
      part: 0,
      title: "The First Banner",
      caption: "Eleven of hers died taking it, and that night she could not write a single one of their names.",
    },
    {
      n: 2,
      part: 2,
      title: "Sent Home Alive",
      caption: "She cut their names out of the banner roll, sent them home with their pay, and told you she had learned it from watching you.",
    },
    {
      n: 3,
      part: 3,
      title: "The Thirteenth Banner Sewn",
      caption: "She pricked her fingers so often that some of the red in it was hers, and she would not let you thread a single needle.",
    },
    {
      n: 4,
      part: 5,
      title: "The Boundary Stone",
      caption: "Neither queen would say who had moved the boundary stone this time, and both of them had.",
    },
  ],
};

export const PROMPTS_3: PlatePrompts = {
  // ── Gu Wen (Brotherhood) ─────────────────────────────────────────────────────────────────────
  guwen_1: `Gu Wen, years before he came to Cloudpeak, in plain green physician's robes in his courtyard at the Bamboo Sanctuary on a cloudless afternoon, at the instant a great bronze cauldron falls out of the clear blue sky and strikes the flagstones. The cauldron sits in the middle of the frame, ancient and green-black with strange runes glowing faintly gold on its flanks, flagstones cracking outward around it and a ring of dust and torn bamboo leaves lifting into the air. In the lower foreground a thin orphan boy of about twelve with clever, ink-stained hands (his student, the young Mu Qingyang) stands stock-still among spilled herb baskets, staring at it with dawning wonder, while Gu Wen, a step behind him, has one hand on the boy's shoulder and the other half-raised, as if to pull him back. Above, tall bamboo and the curved roof of his little clinic frame a hard, empty blue sky with no cloud from which anything could have fallen, and bundles of drying herbs hang under the eaves. Bright noon light and cool jade greens, with the cauldron's gold the one warm, ominous note; the eye goes from the boy's face to the cauldron to the empty sky. ${STYLE}`,

  guwen_2: `Dusk at Cinnabar Pill Valley after the alchemy contest, the crowd gone home: Gu Wen sits on the worn stone steps of the emptied contest terrace beside his own cooling cauldron, sleeves still tied back, a small, perfect pill resting in his open palm. ${MO} sits one step below him, seen from behind and to the side, turned up toward him; Gu Wen looks not at him but out over the valley, asking a quiet question. In the middle distance below, the valley's terraced pill-furnaces glow red in the gathering dark, and far off a cluster of bright lanterns and banners marks where his student is still being celebrated. The top of the frame is a deep violet sky with the first stars and drifting cinnabar-tinted smoke; the bottom holds the steps, scattered herb leaves and a dropped pestle. Warm ember reds against cool dusk blues; tender, tired and proud. ${STYLE}`,

  guwen_3: `In the Velvet Abyss, a lavish pleasure-house of crimson silk and gilded lattices is being turned into a field hospital overnight, and Gu Wen is running it: sleeves tied back, a bucket and scrubbing brush at his feet, pointing with a rolled bandage as he gives orders. Around him the house is in uproar: silk hangings torn down and boiling in great copper pots for bandages, velvet divans dragged into neat rows as cots for wounded cultivators, courtesans with rolled sleeves carrying basins and lanterns, and a young apprentice of his at his elbow with a medicine chest. The foreground holds a bandaged patient on a gold-tasselled divan and a steaming basin; Gu Wen stands in the middle ground, the calm still centre of the commotion; above, a sweeping painted ceiling with hanging crimson lanterns and soft purple shadows, steam curling up through it. Warm lantern reds and plum purples cut through by the clean white of linen and steam; brisk, wry and humane. ${STYLE}`,

  // ── Matron Xuan Ji (realm maiden) ────────────────────────────────────────────────────────────
  xuanji_1: `Matron Xuan Ji in flowing emerald silk kneels at a low tea table in the Sunken Spring Pavilion of the Emerald Bamboo Sanctuary on a misty morning, pouring tea in a long, unhurried stream, with an amused, knowing half-smile aimed at the cushion across from her, where the viewer sits. The tea table fills the bottom of the frame: two cups, a steaming pot, a dish of lotus seeds, the second cup set waiting for the guest. Around her in the middle ground petitioners come and go along the pavilion's veranda: an old village headman bowing, a woman with a water jar, disciples carrying scrolls. Through the open side of the pavilion and down the slope, labourers with spades and baskets dig out murky bitter channels among the bamboo, and the spring itself breathes steam between mossy stones. Tall emerald bamboo and drifting mist fill the top third, pierced by soft shafts of morning light; jade greens, misty whites and the warm amber of tea. ${STYLE}`,

  xuanji_2: `Three years before the Sovereign came, at the spring gate of the Emerald Bamboo Sanctuary on a grey, drizzling morning: Matron Xuan Ji stands alone beneath the gate's mossy timber arch in muted emerald, hands folded in her sleeves, watching a procession of Righteous Alliance judges in stark white robes lead her husband, Song Heng, away down the bamboo path. Song Heng, a dignified older formation patriarch with grey in his hair and his wrists bound, has turned his head to look back at her one last time; the envoys around him carry tall white banners and drawn swords. Xuan Ji is in the foreground, seen from slightly behind and to one side, her face composed and unbearably still; the procession recedes through the middle ground into rain-blurred bamboo, growing small. The top of the frame is heavy grey sky and dripping bamboo; the bottom is the wet stone threshold, where a single cup of tea sits cooling on the gate step. Desaturated greens and greys, the white robes the coldest, brightest note; restrained, grieving, quiet. ${STYLE}`,

  xuanji_3: `Night at Cloudpeak: Matron Xuan Ji sits alone on the floor of her guest pavilion beside the new spirit spring, with every lantern on the eaves and along the path blazing, as she has taken to leaving them. Around her on a spread of emerald silk lie dozens of teacups from her travelling chest (celadon, white jade, old crackled porcelain), and she holds one up to the lantern light between two painted fingertips, studying it with a soft, private smile; two chosen cups already stand apart on a lacquer tray. Song Heng's jade ring hangs on a fine chain at her throat, catching the light. The scatter of cups and the lacquer tray fill the bottom of the frame and she fills the middle; behind her the open screens show the spring steaming in the dark and lantern after lantern climbing the hillside, and above, a night sky and the silhouette of bamboo. Warm golds and lantern ambers on deep greens and indigo; tender, wry and expectant. ${STYLE}`,

  xuanji_4: `A bright, breezy afternoon at the Sunken Spring Pavilion in the Emerald Bamboo Sanctuary, a few days after her festival: on a bamboo washing line strung between the pavilion's eaves, Matron Xuan Ji's red festival robe flutters beside one of the Sovereign's black-and-gold robes, their sleeves tangling in the wind. Xuan Ji sits on the pavilion step below in easy emerald silk with a teacup in hand, watching them with a perfectly serene, thoroughly satisfied expression. In the foreground at the bottom of the frame, three village aunties peer round a stand of bamboo, hands over their mouths, scandalised and delighted, while spring water runs clear and sparkling down a stone channel beside them. The two robes fill the upper middle against blue sky and swaying bamboo, their red and black the boldest shapes in the picture, with festival lanterns still hanging along the eaves. Fresh jade greens, sky blue and festive red; warm, mischievous and happy. ${STYLE}`,

  // ── Qin Shuang ───────────────────────────────────────────────────────────────────────────────
  qinshuang_1: `Years before Cloudpeak, on the snow-swept duelling ground of the Qin clan in Frostveil: a teenage Qin Shuang in storm-black leather kneels in the trampled snow after another lost duel, her sabre cracked clean through beside her, writing in a battered little notebook on her knee with a stub of charcoal, jaw clenched, eyes fierce and wet. In the middle distance her cousin Qin Haoran, the clan's golden wanderer, walks away from her, seen from behind, sunlight warm on him and a crowd of admiring elders and disciples closing round him. A single gust of wind is visibly lifting snow off the ground between them, the culprit, curling across the frame like a spirit. She is in the lower foreground, close and large, the broken blade and the notebook at the bottom of the frame; above, the clan's dark sabre hall with icicled eaves and a pale, indifferent winter sky with distant thunderclouds. Cold blues and steel greys, with violet lightning-light flickering faintly along her sabre's broken edge; defiant, lonely, stubborn. ${STYLE}`,

  qinshuang_2: `The Cloudpeak mess hall at the noisy supper hour: Qin Shuang stands on a long bench with one boot on the table, sabre drawn and held mid-demonstration, re-enacting her last bout with the Sovereign for a hall full of grinning, unconvinced disciples, her face scarlet and fiercely insistent. Around her in the middle ground outer disciples lean in over rice bowls and skewers, some laughing behind their hands; at the near end of the table Ying Xue in white wolf-fur sits with her chin on her fist, utterly deadpan, a skewer in her other hand. The foreground at the bottom of the frame is a table crowded with bowls, teapots and a toppled cup, a skewer stick pointing up at Qin Shuang like an accusation. Above, smoky rafters, hanging lanterns and steam from the kitchen hatch, and through a window a rumble of storm cloud over the peaks. Warm lantern ambers and wood browns, with a crackle of violet lightning along her blade; lively, comic and affectionate. ${STYLE}`,

  qinshuang_3: `Dusk in the empty Martial Arena at Cloudpeak: Qin Shuang stands alone in the middle of the raked sand with her sabre levelled at nobody, scowling ferociously at the empty air as she mouths words she is practising, her free hand clenched, her cheeks burning red. The long shadows of the practice posts stretch across the sand toward the foreground, where her notebook lies face down beside a discarded pair of practice blades. The tiers of empty stone seats curve around her in the middle ground; high on the topmost tier, small and half hidden by a pillar, ${MO} has stopped to watch, unnoticed. Above, the last copper light of sunset and a bank of approaching storm cloud with a first faint vein of lightning fill the top of the frame. Burnt orange and violet dusk, storm-black leather and a crackle of blue-white at the blade's tip; funny, tender and nervous. ${STYLE}`,

  // ── Ying Xue ─────────────────────────────────────────────────────────────────────────────────
  yingxue_1: `Before Cloudpeak, in the frozen north of Frostveil: at the black, frost-rimed mouth of a ruined star-tomb in a howling snowfield, a gaunt young Ying Xue, half-dead after three years alone in the dark, kneels in torn furs and offers up her ranger's knife hilt-first with shaking hands. Before her stands Queen Leng Shuang in white and silver, crowned and white-gauntleted, looking down with a cold, unreadable face, one gauntleted hand reaching to take the knife. Ying Xue kneels in the lower foreground, amber eyes lifted, her white hair matted with ice; the Queen stands above her in the middle ground, tall and pale against the tomb mouth, whose ancient carved door looms behind with faint starlight glimmering in its cracks. Far off, through blowing snow, a small escort of Frostveil riders with pale banners waits on a ridge, and the top of the frame is a deep night sky of broken, glittering stars. Ice blues, bone whites and starlight silver, with the faintest warm glint on the knife; stark and solemn, a life being handed over. ${STYLE}`,

  yingxue_2: `On the long road south from the star-tombs to Cloudpeak, on a still, grey winter afternoon: Ying Xue walks through knee-deep snow carrying a small bundle on her back, wrapped in her own white wolf-fur cloak and bound carefully with ranger's cord, holding the straps with both hands. Over her shoulders she wears instead the Sovereign's heavy white fur cloak, too big for her; ${MO} walks half a step behind and beside her, seen from behind, close enough that their shoulders nearly touch. Her face, in three-quarter view, is calm and wind-reddened, her amber eyes fixed on the road ahead. Two lines of footprints run up from the bottom of the frame to the pair in the middle, and the road winds on through a white valley toward far blue mountains, Cloudpeak a faint shape on the horizon under a pale sun. Soft greys, whites and frost blues with the warm amber of her eyes; quiet, grieving and companionable. ${STYLE}`,

  yingxue_3: `Dawn on a snowy terrace at Cloudpeak: Ying Xue kneels alone at her brother Lu's grave, a plain grey stone ringed with white snow lotus, setting on it a small black iron pot in which coals from the northern road's first brazier still glow orange. Her white wolf-fur cloak is pooled around her, her breath mists, and a small private smile touches her face. Close in the lower foreground, fresh snow lotus blooms that someone else has laid on the grave catch the first light, and the glow of the coals lights her face and hands from below. Behind her the terrace falls away into a sea of cloud with the white northern mountains far beyond, and the top of the frame is a clear dawn sky fading from pale gold to blue. Pinks, golds and snow whites with the deep orange of the embers at the heart; peaceful, loving, a homecoming. ${STYLE}`,

  // ── Yan Feiyan (Brotherhood) ─────────────────────────────────────────────────────────────────
  yanfeiyan_1: `Late at night in the Iron Legion's barracks at Cloudpeak, Yan Feiyan in worn crimson armour and ${MO} lean together over a big sand table modelling a border pass, planning a defeat: little carved banners, wooden soldiers, and one tiny gilded figure for the hero who is meant to win. Yan Feiyan, gaunt, scarred and intent, pushes a block of his own soldiers off the field with one finger and a wry, gap-toothed grin, while the Sovereign, in profile across from him, moves the gilded hero forward. The sand table fills the lower half of the frame in crisp lamplight; the two men lean in from either side in the middle; behind them, a wall of rolled maps, a rack of spears and the legion's furled crimson banner. Above, dark rafters with a single hanging lamp and a curl of smoke, and through a small window, snow on the dark mountain. Warm lamp gold on crimson and ink-dark shadow; conspiratorial, warm, brotherly. ${STYLE}`,

  yanfeiyan_2: `Ten years before Cloudpeak, at dawn during the nineteen-day siege of the Iron Gate in the frozen north: a younger, starving Yan Feiyan in rusted crimson armour stands on the fortress wall beside a single half-empty grain sack, a ration list in one hand and a wooden measuring scoop in the other, his face hollow and haunted. A long line of gaunt soldiers waits along the wall in the snow with empty bowls, and at the far end of the line the sick lie wrapped in blankets against the parapet, among them a pale young soldier gazing up at him. The marshal stands in the upper middle of the frame against the grey dawn, the scoop held over the sack; the line of bowls runs down toward the foreground, where one outstretched empty bowl fills the bottom of the picture. Beyond the wall, the smoke of an enemy horde's campfires smudges a frozen plain under a low, bruised sky. Steel greys, frost blues and dried-blood crimson, the only warmth a thin line of sunrise; grim, quiet, unbearable. ${STYLE}`,

  yanfeiyan_3: `A famine road in a dry, dusty valley in the sworn years: the Iron Legion has come not to fight but to feed, its crimson banner stitched with names planted beside a roadside field kitchen where great cauldrons of rice steam. Yan Feiyan, now Blood Marshal in an obsidian commander's cloak over crimson armour, ladles rice into the bowls of a line of thin villagers, children first, with a soldier's brisk care; beside him ${MO}, sleeves rolled, ladles too. In the middle ground legion veterans carry sacks off grain carts and pass bowls down the line, which winds back up the road toward a village of cracked mud walls. In the lower corner of the foreground a small child holds up a full, steaming bowl in both hands; above, a wide pale sky, the dust of arriving carts glowing gold in the low sun and the banner snapping in the wind. Warm ochres, dust golds and crimson; hopeful and humble. ${STYLE}`,

  // ── Queen Leng Shuang (realm maiden) ─────────────────────────────────────────────────────────
  lengshuang_1: `Dawn after the winter night she executed her three uncles: a twenty-two-year-old Leng Shuang stands alone before the ice throne in the Frozen Citadel's vast, empty hall, lifting the silver Frost Crown onto her own head with both white-gauntleted hands. Pillars of blue ice soar into shadow; three tall chairs beside the dais stand overturned and empty, their heavy fur mantles fallen on the floor; no court, no witnesses, only her. She stands in the middle of the frame on the dais steps, small against the throne, her face pale, composed and fierce, frost crawling outward from her boots across the floor. The first light of dawn falls through a high ice window in a single pale-gold shaft onto her and the crown; a long sweep of frosted floor and the fallen mantles fill the foreground, and the dark, cold vault of the hall fills the top. Ice blues, silver and white, with the dawn shaft the only warmth; cold, solitary, defiant. ${STYLE}`,

  lengshuang_2: `A quiet afternoon on a snowy tea terrace at Cloudpeak: Queen Leng Shuang, visiting, sits at a low table with ${MO}, her right gauntlet off and lying beside her cup, as a Frostveil courier in white furs kneels at the terrace steps holding up a dispatch sealed in blue wax. The moment is her face going perfectly still as she reads it, and her bare right hand drawing the white gauntlet back on, while frost spreads across the tea table from her fingertips and ices the cups. The Sovereign sits across from her in the foreground, seen from behind and to one side; she is in the middle, upright and regal; the courier kneels at the lower edge of the steps. Behind them the terrace opens on Cloudpeak's misty peaks, and far to the north the sky is darkening, with a faint smear of war-smoke on the horizon. Soft greys, snowy whites and silver, warm tea amber turning to cold blue; tense, restrained, proud. ${STYLE}`,

  lengshuang_3: `Night in a frozen garden deep inside the Frozen Citadel: Queen Leng Shuang sits alone on the rim of an ice fountain, on no throne, her silver crown set aside on the ice beside her and both white gauntlets lying in her lap, looking down at her bare, pale hands as she decides. Fine frost has gathered on her lashes and shoulders, as if she has been sitting there a long time. She is in the lower middle of the frame, small and very still; around her, sculpted trees of clear ice hold the starlight like glass, and across the courtyard one high window glows with warm firelight. Above, the Citadel's towers of blue ice climb toward a sky of broken stars and a faint green aurora that fills the top of the picture. Deep blues, silver and aurora green, with the window's amber the one warm point that pulls the eye; lonely, hushed, on the edge of a choice. ${STYLE}`,

  lengshuang_4: `The throne room of the Frozen Citadel, thawing now, water running down its ice walls and pale sun pouring through the high windows, in the middle of a tariff hearing: a small child of six in patched furs, snow still on the child's boots, has walked alone down the long hall toward the throne. Ranks of Frostveil courtiers and ministers in white and silver stand frozen in horror along both sides; Queen Leng Shuang, crowned, her hands bare, has risen from the ice throne and is coming down its steps toward the child, her face unreadable and just beginning to soften. The child stands in the lower foreground, seen from behind, tiny on the vast floor, clutching a mitten; the Queen descends in the middle of the frame, and the throne and its frozen dais rise behind her into the top of the picture. Off to one side near the throne, ${MO} stands watching, small in the composition. Whites, silvers and soft spring blues in warm sunlight; hushed, comic and tender. ${STYLE}`,

  // ── Dugu Xue ─────────────────────────────────────────────────────────────────────────────────
  duguxue_1: `The day the Dugu Sword Tomb was opened, years before Cloudpeak: its great stone door grinds open onto grey ash light, and out of the darkness walks eleven-year-old Dugu Xue, small, filthy and silent in torn crimson-black silks, dragging a sword too big for her (her twin brother's) with both hands, its point scoring a line in the ash. Behind her in the black interior, a hundred blades stand planted in the ground like a dead forest, faint in the gloom. The clan elders wait outside in the middle ground in dark robes, stiff and expectant, one stepping forward with a hand raised in formal greeting; the girl does not look at them, her eyes fixed straight ahead. She stands in the lower middle of the frame, framed by the towering door, and the top of the picture is the carved lintel of the Tomb under the Ashen Wastes' dull, ash-heavy sky. Ash greys, charcoal and old bronze, the faded crimson of her silks the only colour; stark and haunting, with no blood or bodies shown. ${STYLE}`,

  duguxue_2: `Evening in the Artifact Forge at Cloudpeak: Dugu Xue sits on the edge of the stone quench trough in her torn crimson-black silks, swinging one boot, a jar of sorghum spirit in hand and a crooked, unrepentant grin on her face, while Yan Ming, soot to the elbows and sleeves rolled, holds up the two halves of yet another snapped sword at her and laughs. Behind them in the middle ground a rack holds a row of other broken blades waiting their turn. The foreground is the anvil with a glowing, half-mended blade and Yan Ming's hammer, sparks drifting up the frame; above, the forge chimney roars, coals glow orange and tools hang from the soot-black rafters. Through the open forge door the Arena's splintered practice posts can be glimpsed in the dusk. Molten oranges and ember reds against soot black, with Xue's crimson bright among them; teasing and warm, a friendship of years. ${STYLE}`,

  duguxue_3: `Dawn in a plain bedchamber, the morning after the plum trees blossomed at the Sword Tomb: Dugu Xue, in a loose crimson sleeping robe with her raven hair wild, kneels on the quilt grinning down at the waking ${MO}, dropping white plum petals onto his face one at a time from her cupped hand. Her face fills the upper middle of the frame, triumphant and fiercely delighted; he lies at the bottom edge, mostly cropped, only his dark hair on the pillow, a shoulder and one hand raised against the falling petals. White petals drift down through the whole picture, catching the light; her plain, nameless sword leans sheathed against the bedpost beside her. Behind her, paper screens glow with pink-gold sunrise, and a single branch of plum blossom stands in a rough clay jar on the sill. Warm pinks, creamy whites and crimson; playful, intimate and tender, both clothed, nothing explicit. ${STYLE}`,

  // ── Yan Ming ─────────────────────────────────────────────────────────────────────────────────
  yanming_1: `Years before Cloudpeak, in Furnace Town at the foot of the Emberthroat volcano, not long after her father's death: Yan Ming, soot-streaked and grim in a leather apron, stands in the town square beside a freshly cast bronze bell just hauled from its casting pit on chains, its lip split by a long, jagged crack. She holds her father's hammer at her side, shoulders braced, staring at the crack; the townsfolk stand in a silent ring in the middle ground, an old headman leaning on a boy's shoulder. The bell hangs in the centre of the frame from a timber frame, glowing faintly red at the rim as it cools, the crack catching the light, and the casting pit smokes in the foreground at the bottom of the picture. Above, the black cone of Emberthroat looms against a night sky stained red by its slow-breathing vent, sparks drifting upward. Volcanic reds and bronze against ash greys and night blue; grief held in, stubborn and proud. ${STYLE}`,

  yanming_2: `Dawn after the eruption, on the black-glass slopes of Emberthroat above Furnace Town: Yan Ming and ${MO} walk down out of the smoke hand in hand, scorched, sooty and alive, her other hand dragging the finished Ember Halberd behind her, a magnificent weapon of living ember glowing along every fold. She is laughing with exhaustion, her hair singed and her leather apron burned through at the hem; he walks beside her, seen in three-quarter view from behind. The two of them fill the middle of the frame, coming down toward the viewer; cracked black glass and cooling lava seams glow orange in the foreground, and far below, the survivors of Furnace Town gather in the grey streets, small figures looking up. Above, the vent still smokes into a dawn sky of rose and ash, with drifting embers like stars. Ember oranges and rose-gold dawn against ash black; relief, triumph and a secret. ${STYLE}`,

  yanming_3: `Night in Furnace Town's square after the great bell was poured, the casting pit still cooling under its timber frame: the whole town is feasting by firelight, roast goat on spits, jars of sour wine, a fiddler on an upturned barrel, and Yan Ming, laughing, has dragged ${MO} into a stamping smith's dance. She is mid-turn, skirts and apron flaring, soot on her cheeks and a red flower behind her ear, holding both his hands; he is visibly a beat behind and has just trodden on her foot. Around them in the middle ground townsfolk clap and stamp, six young apprentices dance badly in a ring and an old one-eyed smith raises a jar; the red glow of the cooling pit and the trestle tables fill the bottom of the frame. Above, strings of lanterns cross the square, and the dark cone of Emberthroat stands quiet against a starry sky, a thin, peaceful thread of smoke rising from it. Firelight golds and reds against indigo night; joyous, rowdy and warm. ${STYLE}`,

  // ── Tie Shan (Brotherhood) ───────────────────────────────────────────────────────────────────
  tieshan_1: `Years before Cloudpeak, in a volcanic breach above the forge town of Redcinder: Tie Shan, a towering, scarred man with a door-sized iron shield, stands alone in a narrow gap of black rock on the third day, braced behind the shield as a tide of molten-eyed beasts pours up the slope at him through smoke and falling ash. He is seen from behind and a little to the side in the middle of the frame, a dark, immovable shape, his shield dented and glowing at the rim. Behind him in the lower foreground, the last carts of Redcinder's families (smiths, children and goats) hurry away down the pass, a child looking back at him over a cart's tailboard. The beasts and the lava glow fill the upper half beyond him, under a sky choked with red smoke and sparks. Molten oranges and blood reds against basalt black and ash grey, the families in dusty earth tones; heroic, exhausted, unmovable. ${STYLE}`,

  tieshan_2: `Late at night in the draughty barracks by the Grand Mountain Gate: Tie Shan, huge and scarred, hunches at a small rough table far too low for him, holding a tiny writing brush awkwardly in his enormous hand over a blank sheet, frowning in deep concentration. A small letter lies open before him, its writing turned away, and a drift of crumpled attempts lies around his boots; a bowl of cold stew sits forgotten at his elbow. He fills the middle of the frame, lit from below by one oil lamp; his great shield leans against the wall behind him, and through the half-open door the dark gate wall and a lantern on the battlements are visible. The crumpled papers and the lamp fill the foreground at the bottom of the frame; above, bare rafters, a hanging cloak and a draught stirring the flame. Lamp amber and deep browns, cold blue moonlight at the door; tender, awkward, quietly grieving. ${STYLE}`,

  tieshan_3: `Dawn on the Grand Mountain Gate in the sworn years: Tie Shan, grey creeping into his beard, raises one scarred fist to knock twice on ${MO}'s shoulder as the two of them stand on the wall, the Sovereign seen from behind, Tie Shan's face lit with a slow, deadpan almost-smile. His great shield leans against the parapet beside a sealed clay jar of pickles tied with a red cord. In the middle ground grain carts climb the winding road up to the gate, Redcinder children chase goats across the sunny terraces, and further along the wall Yan Luo, the lean, silent headsman, keeps his own watch. The worn stones of the parapet fill the foreground; above, the sunrise breaks gold over a sea of cloud and Cloudpeak's peaks. Golden dawn, warm stone and soft greens; plain, fed and peaceful. ${STYLE}`,

  // ── War-Queen Feng Ling (realm maiden) ───────────────────────────────────────────────────────
  fengling_1: `Years before Cloudpeak, the night seventeen-year-old Feng Ling took her first banner: in a burning mercenary camp on the black glass of the Ashen Wastes, she stands on an overturned supply cart in a ragged baggage-train dress, sabre in one hand, raising with the other the captured banner of the captain who sold her mother. Around her the camp's washerwomen, porters and runaways, her first followers, look up at her with soot-streaked faces, some cheering, some weeping over fallen friends. She fills the upper middle of the frame, young, fierce and shaking, firelight on her face, and the banner unfurls across the top of the picture against smoke and stars. Churned black glass, a dropped helmet and a guttering lantern fill the foreground at the bottom of the frame, and tents burn in the middle distance. Fire orange and smoke grey against obsidian black and a deep red-violet sky; defiant, grieving and newborn. ${STYLE}`,

  fengling_2: `Grey dawn on the rampart of the War-Queen's fortress in the Ashen Wastes, after the mutiny in gold: War-Queen Feng Ling in gilded war-silks and a gold pauldron stands at the battlement with ${MO} beside her, watching three disgraced banner captains lead their horses away down the black-glass road below, alive, their pay purses hanging at their saddles. In her fist, fluttering in the wind, is a strip cut from a banner roll; her face is hard, unreadable and a little proud. She is in the foreground at the right, the Sovereign half a step behind her in profile; the three small riders recede through the middle of the frame along the winding road, and beyond them twelve legions' camps smoke on the plain and the Wastes stretch to a cold horizon. The top of the frame is a pale, ash-hazed sky just turning gold. Ash greys and obsidian black with her gold and crimson burning bright; stern, merciful and calculating. ${STYLE}`,

  fengling_3: `Deep in the night in Feng Ling's war tent: the War-Queen sits cross-legged on the tiger pelt by a single brass lamp, her gold pauldron cast aside, sewing a banner across her knees with fierce concentration, tongue between her teeth: a crooked, badly stitched thirteenth banner, the Sovereign's emblem beside her own (simple shapes, no characters). Her fingers are pricked and bandaged in two places; spools of crimson and gold thread, scissors and a cup of wine gone cold lie around her, and a crumpled first attempt has been flung into a corner. The banner spills across the foreground at the bottom of the frame, its wobbling stitches and uneven edges plain to see; she is in the middle, lamplit from below, and behind her the tent's war-maps, racked sabres and the twelve conquered banners stand in shadow, with a slice of starry sky at the tent's peak. Warm lamp gold on crimson and black, with deep shadows; private, stubborn, tender. ${STYLE}`,

  fengling_4: `On the disputed border between Frostveil and the Ashen Wastes, where snowfield meets black glass, in the loud years after the wedding: Queen Leng Shuang rides south down a snowy slope on a white horse at the head of a silver-and-white retinue, while War-Queen Feng Ling in gilded war-silks lounges on the old boundary stone with a wineskin, grinning up at her. The stone stands in the lower middle of the frame, rimed with frost on its northern face and dusted with grey ash on its southern, the ground around it scored with the furrows of being dragged back and forth. Leng Shuang, crowned and composed, reins in at the top of the middle ground with white peaks and pale banners behind her; Feng Ling's crimson legions and the crooked thirteenth banner stand on the black glass in the foreground below. ${MO} stands a little apart between the two hosts, seen from behind, arms folded. The upper half is cold blue sky over white peaks, the lower half warm volcanic haze; ice blues and silver meeting crimson and gold, comic and grand. ${STYLE}`,
};
