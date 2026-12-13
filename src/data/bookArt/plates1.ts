// Book paintings, writer 1 (types.ts): the plates of each book and what Gemini is to paint for each.
// linyue, waner, qingxue, shenlian, ruoxi, qingcheng, sutang, luchen, hanfeng, yunxi. Each plate shows a moment her
// (his) book tells but no other painting does: the bond scenes, talks, tale steps, dreams and their openings are
// already painted, so these keep to the past, the in-between days and the quiet years.
import type { BookPlateSpec, PlatePrompts } from "./types";

/** The Sovereign by his default name, for Gemini (kept apart so the text lint can tell it from game text). */
const MO = "Mo Xuanye";

/** Closes every prompt: the house style for the book plates. */
const STYLE =
  " Style: painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait; no text or lettering anywhere in the image.";

export const PLATES_1: Record<string, BookPlateSpec[]> = {
  linyue: [
    {
      n: 1,
      part: 0,
      title: "Bones Before Letters",
      caption:
        "She was knitting her brother's bones before she could read the names of the herbs she used, and in all those years of exile nobody once thanked her for it.",
    },
    {
      n: 2,
      part: 3,
      title: "The Circled Date",
      caption:
        "She kept the almanac face down on her desk all that week, and ground medicine for the outer court as though there were nothing written in it at all.",
    },
    {
      n: 3,
      part: 4,
      title: "Planting the Flameberries",
      caption:
        "She planted them on the very terrace where she had once waited to die, and told everyone who passed that she meant to be there to pick them.",
    },
  ],

  sutang: [
    {
      n: 1,
      part: 0,
      title: "Furniture Hears Everything",
      caption:
        "Nobody at those tables ever asked the little maid her name, which was as well, since nobody had given her one.",
    },
    {
      n: 2,
      part: 3,
      title: "A Map of Teacups",
      caption:
        "Every cup on that map stood for someone nobody looked at, and by the end of the month every one of them was pouring for her.",
    },
    {
      n: 3,
      part: 5,
      title: "No Note in the Basket",
      caption:
        "She went down to Qingyun that same morning to hold the child herself, and searched the empty basket three times for a note she knew was not there.",
    },
  ],

  waner: [
    {
      n: 1,
      part: 1,
      title: "Reviews From Behind the Screen",
      caption:
        "Your best performance that season scored seven out of ten; she docked three for the sigh, and could not be argued out of it.",
    },
    {
      n: 2,
      part: 3,
      title: "Home With the Token",
      caption:
        "Somewhere behind her in Qingyun, Lin Feng was still reading a love letter signed in your sect's name.",
    },
    {
      n: 3,
      part: 5,
      title: "After the Applause",
      caption:
        "Twelve women had clapped for her that night, and she, who had a face ready for everything, found she had none ready for that.",
    },
  ],

  qingxue: [
    {
      n: 1,
      part: 0,
      title: "Entries She Could Not File",
      caption:
        "Entry nine read ‘fed the stray cat’, and she spent a whole evening searching the Alliance's codes for the rule it broke.",
    },
    {
      n: 2,
      part: 3,
      title: "Until the Stars Came Out",
      caption: "She told you to stay until she said go, and she never said it.",
    },
    {
      n: 3,
      part: 5,
      title: "Snow on the New Well",
      caption:
        "She said she kept expecting to wake up under it, and you stood beside her until the snow lay as thick on your shoulders as on hers.",
    },
  ],

  shenlian: [
    {
      n: 1,
      part: 0,
      title: "Twenty Years in One Night",
      caption:
        "The elders of Bamboo Sanctuary had burned every page; she found she still had them all, down to her master's crossings-out.",
    },
    {
      n: 2,
      part: 3,
      title: "Two Breaths, One Furnace",
      caption:
        "Ling Su was the only person she ever let lead at the cauldron, and for twenty years after, she let no one lead at all.",
    },
    {
      n: 3,
      part: 5,
      title: "Teacher's Hands",
      caption:
        "A hundred and forty years, she told you, and she had never been so tired, nor, she admitted after a while, so happy.",
    },
  ],

  ruoxi: [
    {
      n: 1,
      part: 0,
      title: "The Road South",
      caption:
        "Half the masters on that road would not fight a clanless girl, and the other half let her win to be rid of her; she thought the second half worse.",
    },
    {
      n: 2,
      part: 3,
      title: "Forms in the Cold",
      caption:
        "She would not beg Frostveil for her grandmother's art; she meant to write a better one, one form at a time, in the cold, where she could think.",
    },
    {
      n: 3,
      part: 5,
      title: "It Runs Without Her",
      caption:
        "She missed a dawn spar for the first time since you had known her, and found that she did not hate it after all.",
    },
  ],

  qingcheng: [
    {
      n: 1,
      part: 0,
      title: "Out of the Citadel",
      caption:
        "Nine years of the Patriarch's ciphers were sewn into those sleeves, and she did not once quicken her step.",
    },
    {
      n: 2,
      part: 3,
      title: "Two Nights of Fire",
      caption:
        "Both buyers paid for the same ledger and settled the bill with each other, and she did not spill a single drop.",
    },
    {
      n: 3,
      part: 5,
      title: "The Ridge, Empty-Handed",
      caption:
        "She had closed her ledger before the last bell for the first time in her life, and she did not once look back at the desk.",
    },
  ],

  luchen: [
    {
      n: 1,
      part: 0,
      title: "Two Salutes for the Lions",
      caption:
        "The cook told everyone who would listen that the gate lions had begun to look rather pleased with themselves.",
    },
    {
      n: 2,
      part: 3,
      title: "Warm Side, Cold Side",
      caption:
        "He took the side facing the sect, because, he said, somebody had to wave at the juniors.",
    },
    {
      n: 3,
      part: 5,
      title: "Home With the Strays",
      caption:
        "Years on he still saluted you twice, and when you saluted back he grinned like the boy who had knelt at your gate.",
    },
  ],

  hanfeng: [
    {
      n: 1,
      part: 0,
      title: "Carry Them Home",
      caption:
        "You had told him to teach them to come home, and in all his years on the mountain he never once let a drill end with anyone left behind.",
    },
    {
      n: 2,
      part: 2,
      title: "Campfire at Black Reed Pass",
      caption:
        "Of the thirty-one it was Little Bao who knew every verse, the rude one about the prince's horse included, and he was the youngest of them all.",
    },
    {
      n: 3,
      part: 5,
      title: "Cold Tea on the Steps",
      caption:
        "The gourd held cold tea by then more often than wine, and he still passed it to you first.",
    },
  ],

  yunxi: [
    {
      n: 1,
      part: 0,
      title: "Two Orphans in the Mist",
      caption:
        "For a hundred years she had kept the valley alone; then there were two hungry children on her terrace, and she found she still remembered how to braid hair.",
    },
    {
      n: 2,
      part: 2,
      title: "The Old Poems, Reread",
      caption:
        "For a hundred and twenty years she had read them as a scholar; that night she read them all again as a woman who had been kissed.",
    },
    {
      n: 3,
      part: 4,
      title: "The Mist Did Not Lift",
      caption:
        "Granny Wen had told the whole valley by noon, and nobody in Azure Mist was in the least surprised.",
    },
    {
      n: 4,
      part: 5,
      title: "Forty Coppers a Bag",
      caption:
        "For a hundred years people had left rice on her steps; the chestnuts were the first thing she ever bought, and she would let no one else carry them.",
    },
  ],
};

export const PROMPTS_1: PlatePrompts = {
  // ---------------------------------------------------------------- Lin Yue
  linyue_1:
    "A memory from long before Cloudpeak: Lin Yue as a small child of about six, in exile with her older brother Lin Feng, sheltering in a leaking roadside shrine at night while rain drips through broken tiles into a cracked bowl. She kneels on straw beside the boy, who lies feverish with his forearm splinted in two sticks and rags, and her small hands hover over the break, glowing with the faint silver-green light of her Gentle Dew vein; her face is solemn and far too old for her. Around her knees lie a pot of herbs steaming on a tiny fire and a medicine book she cannot yet read, still closed. The children sit in the middle of the tall frame in one warm circle of firelight, with dark rafters, rain and a sliver of moon through the broken roof above, and wet stone and scattered herbs below. Deep indigo and rain-grey, one pool of amber fire, and her soft green-silver glow where the eye goes first; the mood is tender, lonely and quietly brave." +
    STYLE,
  linyue_2:
    "Lin Yue alone in her sickroom at Cloudpeak, late at night in the week before the date the Script had set for her death. She sits at a low desk with her sleeves tied back by a strip of bandage, grinding herbs in a stone mortar, and beside her an almanac lies open with one square ringed in thick black ink (its marks an unreadable grid, no legible characters); her eyes stay on the mortar, not the page, and her mouth is set firm. Her wrist is bare: the black thread that once circled it is gone. Behind her, shelves climb to the ceiling with forty glazed jars of bitter medicine and bundles of drying herbs hang from the beams, and at the top of the frame a paper window shows far-off summer lightning flickering in the rain. One oil lamp lights her face and hands in warm amber against celadon jars and deep blue night, and the black ink circle is the only hard dark in the picture. The mood is quiet, stubborn courage." +
    STYLE,
  linyue_3:
    "A bright early-summer morning on Cloudpeak's herb terrace, after the night that was meant to end Lin Yue has passed. She kneels in the dark turned soil with her sleeves pushed up and a smear of earth on her cheek, pressing a row of young Flameberry seedlings into the bed with both hands and laughing at something said off to the side. In the middle distance " +
    MO +
    ", seen from behind in black and gold, carries two wooden pails of water along the terrace path; at the terrace gate Su Tang, ribbons in absurd colours in her hair, holds up a long skein of red cord to a pedlar and haggles, with a sly sideways look at the pair of them. The seedlings with their tiny red buds, a trowel and a water ladle fill the bottom of the tall frame, and the terraces step up the mountain into soft morning cloud and restored sect roofs at the top. Fresh greens and warm gold light with small sparks of red in the seedlings and the cord, which lead the eye from her hands to the gate; the mood is hopeful, defiant joy." +
    STYLE,

  // ---------------------------------------------------------------- Su Tang
  sutang_1:
    "A memory from long before Cloudpeak: Su Tang as a girl of about ten, working at night in a crowded Azure Mist tea house. In the foreground, drunk inner disciples in fine sect robes sprawl around a low table, red-faced, leaning together to trade secrets over spilled wine and paying her no more attention than the furniture. She stands just behind them against a lacquered pillar with a teapot nearly as big as she is, perfectly still, eyes lowered but sharp and bright, plainly listening to every word. Behind her the tea house fills the tall frame with paper lanterns, steaming kettles and a ledger open on the counter, the open lattice showing tea terraces and misty hills, lantern-hung rafters at the top and the table's clutter of cups and coins at the bottom. Warm lantern gold and smoky browns, the girl's small pale face the quiet focal point amid the noise; the mood is wry, a little lonely, the start of a clever life." +
    STYLE,
  sutang_2:
    "Night in Cloudpeak's gate kitchen. A great hand-drawn map of the Nine Provinces covers the whole kitchen floor, rivers and roads in ink with no writing on it, and Su Tang kneels in the middle of it in her apron with her sleeves tied up, setting an upturned white teacup on every teahouse, ferry landing and inn, a wooden ladle in her other hand for a pointer. Around the map's edges and in the open doorway wait the people nobody looks at: a porter with his carrying pole, a grizzled ferryman, two laundry maids with baskets and a kitchen boy, each holding a folded note for her. Seen from high above at a slight angle so the map fills the tall frame, with the doorway and the lantern-lit night yard at the top and the steaming kettle and stacked cups at the bottom. Warm stove-fire orange and lantern gold against the cool ink of the map, the rows of white cups leading the eye to her bright, calculating face; the mood is mischievous pride, a spy network being born." +
    STYLE,
  sutang_3:
    "Early morning on the worn stone steps of one of Su Tang's teahouses in Qingyun Border Market, years after she came to Cloudpeak. Su Tang, in silk hems now with ribbons in her hair, kneels on the damp step holding a newborn baby girl wrapped in a plain cloth, her face open and undone in a way she never lets anyone see; beside her knee lies an empty reed basket with no note in it. Three of her tea-girls stand behind her, hushed, still holding the lanterns from the night, one with a hand over her mouth. The teahouse's carved eaves, a blank wooden shop board and the pale dawn sky over the river town fill the top of the tall frame; the steps, the basket and a few fallen petals fill the bottom. Soft dawn blues and greys, warmed by the lanterns and the small bundle at the centre where the eye lands; the mood is tender and resolved, a woman recognising herself." +
    STYLE,

  // ---------------------------------------------------------------- Ye Wan'er
  waner_1:
    "Ye Wan'er in crimson silk, lounging on cushions behind a tall painted silk screen at the side of Cloudpeak's audience hall, hidden from the visiting elders. Through the gap in the screen, in the middle distance, " +
    MO +
    " sits on the dais in black and gold playing the gentle, modest Sect Master for three bowing righteous elders; she watches him over her open fan with a critic's narrowed eyes and a delighted smile, a slim brush in her other hand marking a scoring slip on her knee. Around her lie a teacup she has clearly stolen from his desk and a little pile of scoring slips with marks but no legible characters. The translucent screen divides the tall frame, her warm private nook in front and the formal hall beyond, with dark beams and red lanterns at the top. Crimson and black lacquer, gold lamplight and the elders' cool grey robes, the eye travelling from her eyes to his performance; the mood is playful and conspiratorial." +
    STYLE,
  waner_2:
    "Dawn on the long stone stair that climbs to Cloudpeak's gate. Ye Wan'er comes up the last flight from Qingyun Border Market in crimson silk, unhurried, her fan tucked into her sash, swinging Lin Feng's stolen white jade token on its silk cord from one finger and smiling like a cat with a canary. Below her the stair falls away into a sea of pink-gold morning mist with the market town's roofs just showing; above her rise the restored gate and its lanterns, where the gate guard gapes and " +
    MO +
    ", small and seen from behind, waits on the top step. The composition rides the steep diagonal of the stair: the token catching the first sun in the lower third, her figure in the middle, the gate crowning the tall frame. Rose, gold and pale jade against her deep crimson; the mood is wicked triumph, free of the Script for the first time." +
    STYLE,
  waner_3:
    "Late at night in the little theatre of Ye Wan'er's company of wicked women, after their first performance, long after the lanterns have burned down. Wan'er sits alone on the edge of the empty stage in her crimson costume, her fan closed beside her, surrounded by the painted masks the players dropped (a fox, a jealous little sister, a weeping bride), and holds one mask in both hands, looking at it with an unguarded, wondering face. Masks and fallen petals scatter across the dark boards in the foreground; behind her rise the half-drawn stage curtain and a single guttering lantern; at the very back of the tall frame, in the doorway of the empty hall, " +
    MO +
    " stands as a quiet silhouette, not yet stepping in. Deep crimson and lacquer black, the warm spot of the last lantern on her face and hands, cool moonlight slanting from a high window. The mood is tender and moved: a woman who has played every part, learning what to do with being loved." +
    STYLE,

  // ---------------------------------------------------------------- Su Qingxue
  qingxue_1:
    "Su Qingxue of Azure Peak on the high gallery of Cloudpeak's Scripture Tower in crisp late-autumn light, early in her inspection of the sect. She leans on the carved balustrade with her frost sword at her hip and her inspection notebook open in one hand, brush poised, frowning down in grave suspicion, her ears gone faintly pink. Far below in the courtyard, small in the middle distance, " +
    MO +
    " in black and gold crouches to feed a scruffy stray cat while outer disciples carry timber past him for the rebuilding. The view is from just behind her shoulder: her figure and the notebook (no legible characters) fill the lower part of the tall frame, the deep drop of the tower leads the eye down to the tiny scene, and sweeping eaves and cold blue sky with geese flying south fill the top. Frost blue, white and silver against warm ochre courtyard stone; the mood is wry and curious, an inspector losing her certainty." +
    STYLE,
  qingxue_2:
    "Night on the top balcony of the Scripture Tower, after Su Qingxue learned that the ambush meant to bring her a rescuer had been staged under Azure Peak's own seal. She sits on the stone floor with her back against a pillar and her frost sword across her knees, the silver Saintess token of Azure Peak lying in her open palm, staring up at the sky with dry, steady eyes, as if asking whether even the raid on her village had been written. " +
    MO +
    " sits one step below her, seen from behind, close but not touching, simply staying. The top half of the tall frame is an immense deep-blue sky thick with stars and the river of the Milky Way; the bottom is the dark curve of the sleeping sect's roofs and one far lantern. Cold starlight silvers her sword, her hair and the token, the brightest point, in a palette of midnight blue, frost white and silver; the mood is grief turning into resolve on a long, quiet night." +
    STYLE,
  qingxue_3:
    "A winter night in Stonewell, the border village Su Qingxue raised again from burned foundations, long after the hearth fires in the square have sunk to embers. Qingxue stands alone at the rebuilt well in the middle of the village with one hand resting flat on its new wooden lid, snow settling on her shoulders and hair, her face very still. " +
    MO +
    " comes up behind her through the snow, seen from behind, a few steps away. Around them the new roofs lie white under the snow with warm windows glowing; the dark valley rim, falling snow and a faint moon fill the top of the tall frame, and the trodden snow and the well's stone ring fill the bottom. Deep night blue and white with small gold squares of lit windows, the eye drawn to her hand on the lid; the mood is hushed, healed and almost unbelieving." +
    STYLE,

  // ---------------------------------------------------------------- Shen Lian
  shenlian_1:
    "Night in Cloudpeak's Nine-Tripod Alchemy Hall, in Shen Lian's first week on the mountain, after she has reorganised the whole hall and called it a disgrace. She kneels at a low table writing out twenty years of burned formulas from memory, in emerald silk with her sleeves pushed up, ink on her fingers and a smudge of it on her cheek, utterly absorbed. Hundreds of finished sheets hang drying on cords strung between the pillars above her like rows of pale banners, covered in dense ink strokes with no legible characters, and more lie in drifts around her knees. The great bronze cauldrons glow low behind her; the hanging sheets rise into the dark rafters at the top of the tall frame, lit from below, and inkstones, brushes and a cooling cup of tea sit at the bottom. Deep emerald, bronze and ember orange against warm paper white; the mood is fierce, joyful remembering." +
    STYLE,
  shenlian_2:
    "A memory from long before Cloudpeak: Shen Lian as the brightest disciple of Grandmaster Ling Su at Bamboo Sanctuary. In a bamboo-walled alchemy court at dusk the two women stand on either side of one bronze furnace with their palms raised toward it, breathing as one, and a single braided ribbon of their mingled qi, jade green and gold, spirals into the cauldron's mouth. Ling Su is an old woman with silver hair in a loose knot, plain grey-green robes and laughing eyes; Shen Lian, in emerald, watches her teacher rather than the fire, with an unguarded happiness. Tall bamboo glows in the low sun through the open lattice behind them, the top of the tall frame dissolving into soft leaves and warm haze as if remembered, and the furnace's ember glow and scattered herbs fill the bottom. Gold, jade and soft green, gently faded at the edges like an old memory; the mood is warm, lost happiness, quietly heartbreaking." +
    STYLE,
  shenlian_3:
    "Near midnight in Cloudpeak's Alchemy Hall, in the years after Shen Lian's lineage began. She sits slumped against the warm bronze flank of the twin cauldron with her phoenix ribbon tied around her waist and her eyes closed, while " +
    MO +
    ", seen in profile, kneels beside her and works the cramp out of her ink-stained fingers. Around them lie the traces of a long day of teaching: three small stools in a row, child-sized mortars and pestles, a spilled tray of dried herbs, a small apron on a hook. The hall's tall shelves and the glow of banked fires fill the top of the tall frame, and the twin cauldron's base and the warm stone floor the bottom. Low ember light in amber and bronze with deep emerald shadows, her face soft with tiredness, the eye going to their joined hands; the mood is intimate, tender and domestic." +
    STYLE,

  // ---------------------------------------------------------------- Bai Ruoxi
  ruoxi_1:
    "Bai Ruoxi before Cloudpeak, on the long road south out of Frostveil after her clan named her a traitor. She walks alone down a snowy mountain road at dusk in sleeveless northern combat silks under a travelling cloak, her frost glaive over one shoulder, jaw set, not looking back. Behind her in the middle distance, outside a roadside inn with a blank wooden sign, a defeated master in fine robes sits in the snow with his broken spear across his knees while onlookers stare after her. The road winds down the tall frame from white northern peaks at the top to greener southern hills fading into mist at the bottom, her small figure upon it. Cold pinks and violets of a winter sunset, steel-blue snow, the glaive's frost edge catching the last light; the mood is proud, solitary and unbowed." +
    STYLE,
  ruoxi_2:
    "Midnight in Cloudpeak's Martial Arena under falling snow. Bai Ruoxi practises alone, caught mid-form in a low sweeping stance, her frost glaive trailing an arc of ice crystals, her breath smoking and her bare arms red with cold. Behind her the arena wall is crowded with rows upon rows of white chalk marks, more than ever before; on the weapon rack beside it lies a blank bound manual with a brush and inkstone, its first pages still empty. Dark sky and snow falling through the light of one iron brazier fill the top of the tall frame, and her footprints criss-crossing the snowy sand in the pattern of a new form fill the bottom. Indigo night, snow white and the brazier's red-orange, with the ice arc of the glaive leading the eye; the mood is solitary determination, an art being born." +
    STYLE,
  ruoxi_3:
    "A bright dawn at the open ring Bai Ruoxi built on the lower terrace where the road climbs to Cloudpeak's gate. Ruoxi sits on top of the long honour wall with her legs dangling and her glaive propped beside her, chin on her fist, watching the ring below with a faint, surprised softness. Inside the iron-rimmed circle a sturdy farm girl with a threshing flail is teaching a small kitchen boy how to fall, while two strangers in travelling clothes chalk their own losses on the wall without being told and a few porters and tea-girls watch from the benches. The tall frame runs from Ruoxi and the wall's top against a clear morning sky, with the road winding up from the valley, down through the busy ring to the chalk-covered wall at the bottom, its white marks thick as falling snow. Fresh dawn gold and blue, dust in the air, her northern silks steel blue; the mood is pride and letting go." +
    STYLE,

  // ---------------------------------------------------------------- Gu Qingcheng
  qingcheng_1:
    "Gu Qingcheng at twenty-five, on the night she left the Upper Tribunal's Citadel for good. She descends a vast white-jade stair from the Citadel's towering gate in phoenix-embroidered silk, perfectly composed, chin level, her long phoenix sleeves hanging heavy with the cipher ledgers sewn into their lining. Upper Court guards in gold armour line the stair and bow as she passes, suspecting nothing; behind her the gate and its colossal towers rise into a sky of cold stars and lantern-lit cloud. The stair's long perspective leads up the tall frame to the gate at the top, with her lone figure in the lower middle walking toward us between the bowed guards. Moonlit white jade, gold armour and her deep phoenix silk; the mood is icy nerve and a quiet escape." +
    STYLE,
  qingcheng_2:
    "Night over Jade Metropolis Harbour, where the Empress's Phoenix Guard and the Cardinal's enforcers are settling with each other the bill for the same stolen ledger. Gu Qingcheng sits at ease on a high tiled rooftop in phoenix silk, one knee drawn up, a small cup of amber wine raised in her fingers, watching. Below and far off the harbour burns: warehouses and junk sails aflame, sparks rising in long spirals, tiny figures clashing along the quays, the fire doubled in the black water. Qingcheng and the curved roof ridge fill the lower third in the foreground, the burning harbour spreads across the middle, and smoke and an ember-red sky over the city's pagodas fill the top of the tall frame. Black, vermilion and gold firelight against her cool silk, the amber cup glinting as the focal point; the mood is cool, dangerous satisfaction." +
    STYLE,
  qingcheng_3:
    "Sunset on the ridge above Cloudpeak, years into Gu Qingcheng's Dao Partnership. She walks the narrow ridge path hand in hand with " +
    MO +
    ", seen from behind and a little to the side, and for once she carries nothing: no ledger, no brush, no wine, her long phoenix sleeves loose and lifting in the wind. She has turned her face to him with an unguarded, almost shy smile. The ridge path climbs the tall frame from the bottom, the sect's roofs and lantern-lit terraces far below on one side, and a vast sky of rose, apricot and violet cloud fills the top, the setting sun behind them haloing their joined hands. The mood is freedom and ease, love without terms." +
    STYLE,

  // ---------------------------------------------------------------- Lu Chen
  luchen_1:
    "A clear spring morning at Cloudpeak's restored mountain gate, in Lu Chen's first days at the sect. Lu Chen, in his patched blue robe with his new sword at his hip, stands rigidly before one of the stone gate lions and gives it a crisp double salute, in deadly earnest. Behind him a ragged line of a dozen outer disciples copy the salute badly, and the sect's cook, a basket of greens on one hip, has stopped to stare open-mouthed. The tall frame rises from the worn gate steps and scattered blossom at the bottom, through the lion and the little crowd in the middle, to the gate's sweeping eaves and misty peaks at the top. Fresh spring light, his blue robe, grey stone and pink blossom; the mood is warm, earnest comedy." +
    STYLE,
  luchen_2:
    "Night on Cloudpeak's gate wall, keeping watch: Lu Chen and " +
    MO +
    " sit back to back on the wall top, sworn brothers in the making. Lu Chen faces inward toward the sleeping sect, lit warm by lanterns and glowing windows, grinning, one hand raised to wave at juniors on night patrol below; " +
    MO +
    ", seen in profile, faces outward to the dark mountain road and the cold moon, perfectly still. Their shared spine splits the tall frame down the middle, warm gold light on one side and cool blue moonlight on the other, with sect roofs falling away at the bottom and a sky of stars and drifting cloud at the top. The mood is brotherhood and trust, a promise without words." +
    STYLE,
  luchen_3:
    "Dusk on the mountain road below Cloudpeak, in Lu Chen's sworn years, as he comes home from a campaign. Lu Chen walks up the road in dented vanguard's armour over his blue robe, nose bandaged, laughing, followed by a straggle of strays: a few scruffy orphan children carrying his pack and spare sword, and three or four wagging stray dogs. At the lit gate at the top of the frame " +
    MO +
    ", small in the distance, lifts his hand in salute, and Lu Chen is halfway through his own double salute, grinning. The road winds up the tall frame from the strays in the warm foreground to the gate above, with his sword hall's roof glowing at the foot of the mountain below. Dusk amber and violet, lantern gold and the blue of his robe; the mood is a joyful homecoming, family found." +
    STYLE,

  // ---------------------------------------------------------------- Han Feng
  hanfeng_1:
    "A cold rain at dusk on the long stair below Cloudpeak, in Han Feng's first season as the sect's body-tempering master. A line of exhausted outer disciples climbs the steps, each carrying another on their back, mud to the knees; at the rear Han Feng, big and grizzled, his wine gourd at his hip and his broken imperial badge pinned upside down on his coat, carries the smallest disciple on his shoulders and two packs besides, roaring encouragement up the line. His face is scowling and wet, but his eyes are counting heads. The stair climbs the tall frame from Han Feng in the foreground at the bottom, up through the straggling line, to the gate's warm lanterns waiting at the top in the rain. Slate-grey rain and mud browns with one warm glow of the gate above; the mood is gruff, fierce care." +
    STYLE,
  hanfeng_2:
    "A memory from twenty years before Cloudpeak: a night camp of Imperial guardsmen in Black Reed Pass, a narrow gorge choked with tall dark reeds under black cliffs. Around a campfire sit the thirty-one young soldiers of Han Feng's company in battered armour, laughing, cups of sorghum raised, and on a rock in their midst the youngest, Little Bao, a skinny boy-soldier, sings at the top of his lungs with one arm flung wide. A younger Han Feng, their captain, big and black-haired, his imperial badge whole and pinned the right way up, sits among them laughing so hard he holds his ribs. Cliffs and reeds stand black against stars and a thin moon at the top of the tall frame, and the fire, the cups and a stacked row of spears fill the bottom. Firelight gold and red against deep night blue, the edges softened like a memory; the mood is warmth and youth, with the shadow of what is coming." +
    STYLE,
  hanfeng_3:
    "Evening on Cloudpeak's gate steps, where Han Feng first sat eating the Sovereign's only chicken, years into his time as Marshal of the Blood Banner. Han Feng sits on the steps in the commander's cloak, his imperial badge pinned the right way up at last, scratching at the cloak's collar with one hand and holding out his gourd to " +
    MO +
    " with the other; " +
    MO +
    " sits beside him, seen from behind and in profile. The furled Blood Banner leans against the gate pillar beside them, and below the steps the stair drops toward the valley, where a column of disciples marches home in the last light, all of them accounted for. The gate's eaves and lanterns being lit fill the top of the tall frame, and the worn steps and a dozing gate dog the bottom. Dusk amber and deep banner crimson, the gourd passing between their hands as the focal point; the mood is easy, earned brotherhood." +
    STYLE,

  // ---------------------------------------------------------------- Fairy Yun Xi
  yunxi_1:
    "A memory from ten years before Cloudpeak: Fairy Yun Xi on her misty lotus terrace in Azure Mist with the two exiled orphans she took in. She sits on the terrace steps in her white guardian's robes braiding the hair of little Lin Yue, a thin girl with a scraped chin eating rice from a bowl in her lap; a step below, the boy Lin Feng, sulky and brave, sits with freshly bandaged knees, gnawing a steamed bun and scowling at the mist. Yun Xi's face is calm and grave, but her hands are very gentle, and a soft cloud of her mist curls around the three of them like a sheltering arm. The lotus terraces descend behind them into the valley, the pale spring and its lotus pads at the bottom of the tall frame and the mountain peaks and morning sky at the top. Pearl, jade and soft blue, hazed at the edges like a remembered morning; the mood is tender and bittersweet." +
    STYLE,
  yunxi_2:
    "Late at night in Fairy Yun Xi's pavilion in Azure Mist, after her first kiss in a hundred and twenty years. She sits alone on a cushion by an open lattice window with a lamp beside her, an old bound book of love poems open in her lap (its pages unreadable, no legible characters) and more ancient volumes pulled down and opened all around her, as if she has emptied the whole shelf. One hand touches her lips without her noticing; her face is wondering, a little flustered, young for the first time in a century. Her mist, usually cool and pale, has gone warm and faintly rosy and drifts around her like breath, curling over the pages. Through the window at the top of the tall frame the moon hangs over misted lotus terraces; at the bottom lie a teacup gone cold and the spilled books, all in moonlit blue and silver warmed by lamplight and the blush of the mist. The mood is tender, private awakening." +
    STYLE,
  yunxi_3:
    "Mid-morning in Azure Mist Valley, the morning after Fairy Yun Xi led the Sovereign into the spring pavilion no guest had entered in a hundred years. The lotus terraces climb the tall frame in bright sunshine, and at the very top the little spring pavilion is still wrapped in a thick, stubborn, faintly glowing cloud of mist, the only mist left in the whole clear valley. On the terraces below, villagers have stopped work to look up: farmers with hoes, a woman with a laundry basket, children pointing, and in the foreground old Granny Wen leaning on her hoe with a knowing, delighted grin, saying something to her neighbours. Neither Yun Xi nor the Sovereign is to be seen; the eye climbs from Granny Wen up the terraces to the veiled pavilion. Fresh greens, lotus pink and blue sky, the pavilion's mist pearl-white and rosy at its heart; the mood is warm and gently comic, the whole valley glad for her." +
    STYLE,
  yunxi_4:
    "An autumn evening in Cloudpeak's market town, in the years after Yun Xi chose to walk down into the world. She stands at a street stall of roasted chestnuts in a plain blue robe with her hair pinned like any traveller's, holding out a few copper coins on her open palm with the grave, bewildered concentration of a scholar before a forbidden text, while the stallholder stirs his smoking wok and tries not to stare. " +
    MO +
    ", seen from behind and a little to the side, stands at her shoulder, plainly amused, letting her do it herself, and a thin, playful curl of her mist has slipped from her sleeve toward the warm chestnuts. The busy lantern-lit street climbs behind them to paper lanterns and the first stars at the top of the tall frame, and the stall's glowing coals and paper bags fill the bottom. Warm lantern orange, chestnut browns and the cool blue of her robe, the eye going to her face and the coins; the mood is tender and funny, a new life begun." +
    STYLE,
};
