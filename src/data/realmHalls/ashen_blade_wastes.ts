// War-Queen Feng Ling's court as a place you walk into: the war tent on the black glass, five places of the
// Ashen Blade Wastes, eight things to ask her, six strolls and the Regalia of the Thirteenth Banner.
// Matches data/domains/courtsB.ts (her court), companions/packC.ts (her pack) and docs/STORY_BIBLE.md.
// Her book's colours: burnt red #9a3412, ember #f59e6b; motif flame; glyph 旗.

import type { RealmHallDef } from "./types";

export const REALM_HALL_ASHEN_BLADE_WASTES: RealmHallDef = {
  realmId: "ashen_blade_wastes",
  companionId: "fengling",
  hallName: "The War Tent on the Black Glass",
  hallDesc:
    "The war tent stands alone in the middle of a field of black volcanic glass, its canvas scorched brown at the hem and patched with the colours of twelve banners. Inside, the heat of the forges beneath the mountain comes up through the carpets, the map table is scarred with knife-marks and wine rings, and the widows’ ledger lies open beside a camp chair draped in a tiger pelt. The chair is the War-Queen’s throne; she has refused every other.",
  hallArt:
    "The inside of a vast mercenary war tent at dusk, empty: a camp chair draped in a tiger pelt at the head of a scarred map table, a red-bound ledger open beside it, twelve banners of different colours hanging from the tent poles in brazier smoke, the glyph 旗 branded into the chair’s back. Through the open flap, a field of black volcanic glass and a fortress on a smoking mountain. Burnt red (#9a3412), ember orange (#f59e6b) and soot black, warm and rough.",
  throneArt:
    "Feng Ling lounging sideways on her tiger-pelt camp chair in gold pauldrons and red war-silks, her horned war-crown on her head, a sabre across her knees and a wineskin in one hand, grinning down at the viewer as at a supply wagon worth looting. Behind her twelve banners hang in the brazier smoke and sparks drift upward; ember orange and burnt red against soot black.",
  chamberArt:
    "Inside the war tent late at night with the flaps tied shut: Feng Ling out of her armour in a loose red undershirt, sitting cross-legged on the tiger pelt beside the Sovereign, the widows’ ledger open between them, a cup of spirit wine in her hand and her gold pauldron dropped on the carpet, laughing from the belly. One brazier, warm orange light on red silk and black fur; easy, intimate, a little rowdy.",

  places: [
    {
      id: "wyrm_forges",
      name: "The Wyrm Forges",
      glyph: "爐",
      desc: "Under the volcanic fortress the mountain is hollow with shafts, scale-mines and furnaces, and the air shivers with a heat that rises from something vast asleep in the magma below.",
      notes: [
        "The fortress sits on a wyrm’s nest, and every forge in the Wastes is fed by its breath. The scales it sheds in its sleep, a handful in a good year, make the finest armour south of Frostveil, and Forgemaster Gang weighs each one on a brass balance before it leaves the shafts. A smith who drops a scale into the magma must climb down to the lowest ledge and apologise to the dark, aloud, before the shift ends.",
        "The miners call the wyrm Old Girl, and every New Year they leave a bowl of molten spirit wine on the lowest ledge, which is always empty by morning. Gang swears the wine evaporates; Yan Ming swears she has heard the wyrm hiccup. Nobody has ever caught the miner who refills the bowl, because every one of them does it.",
        "Feng Ling has been down to the lowest ledge alone more often than her captains know, and what she does there is talk. For eighteen years she told the wyrm her plans, her griefs and the names in the ledger, because a thing that has slept since before the first banner was sewn can be trusted not to repeat them. The night before she swore herself to you she went down and told it your name, and the wyrm, she insists, turned over in its sleep.",
      ],
      art: "A colossal volcanic shaft beneath a fortress, scaffolds and galleries clinging to glowing walls, forge-fires on every ledge, and far below an orange sea of magma with the faint curve of a sleeping wyrm’s scaled back breaking its surface. Ember orange, molten gold and soot black in heat shimmer; one tiny miner with a lamp on a high gallery.",
    },
    {
      id: "ashfall_pass",
      name: "Ashfall Pass",
      glyph: "灰",
      desc: "A narrow road between two cliffs of grey ash-stone, where the wind never stops and the ground is soft underfoot with centuries of fallen cinders.",
      notes: [
        "Ashfall Pass is the only road from the Wastes to the Nine Provinces that a wagon can take, and whoever holds it holds the Wastes’ trade. Ash falls here even on days when Emberthroat is quiet; the drovers say the cliffs are burning slowly from the inside. Every banner that ever ruled the Wastes fought for the pass, and the cinders on the road are said to be a hand deep with their rust.",
        "Heaven wrote the War-Queen kneeling here, and the soldiers who held the pass beside her know exactly where: a flat grey stone below the second bend. They call it the Kneeling Stone now, and every recruit is taken to it and made to stand on it, upright, while the veterans beat their shields. Feng Ling pretends to know nothing about the custom and has never once missed it.",
        "She tells you once, and only once, that on the morning of the duel she was afraid. Not of Duan Lie: of the red thread at her wrist, which pulled towards him like a hooked fish, and of how much of her wanted to follow it. She hid her twelfth banner in the ash not because she trusted your warning but because she no longer trusted herself, and she has never told the twelfth banner why.",
      ],
      art: "A narrow mountain pass between grey ash cliffs, cinders drifting like snow through a dull red sky, a flat grey stone beside the road at a bend. Ash grey and ember red, one orange banner snapping on the ridge far above; wind, heat and a held breath.",
    },
    {
      id: "empty_banners",
      name: "The Plain of Empty Banners",
      glyph: "原",
      desc: "A long plain east of the fortress where hundreds of the war-god’s standards still stand in the black sand, faded and unguarded, snapping in the hot wind over no one.",
      notes: [
        "When the war-god’s legions broke they left their standards where they stood, and the War-Queen forbade anyone to pull them up. They have faded from blood red to the colour of weak tea, and travellers cross the plain in silence, because in the wind the banners make a sound like a great many people breathing. It was here that a goatherd found the halberd Duan Lie dropped, half buried, with a lizard asleep on the blade.",
        "The freed slaves who marched under those banners come back to the plain alone, at night, and each ties a strip of cloth to the pole of their old legion. Nobody in the Wastes stops them or speaks of it. The poles grow fatter with rags every season, and the cooks of the Long Kitchens can tell from the colour of a stranger’s sleeve which legion he walked with.",
        "Feng Ling keeps one banner from the plain folded at the bottom of her camp chest: the war-god’s own, with the blood of his first standard-bearer still on the pole. She took it to remember what Heaven’s favour looks like close up, a boy with a dead god’s memories and a slave’s scars. Some nights she takes it out and does not unfold it, and she admits to you that she has never decided whether it is a trophy or a warning.",
      ],
      art: "A vast flat plain of black sand under a hot white sky, hundreds of faded war-banners still standing in crooked rows, rags of many colours tied to their poles and snapping in the wind. Faded rust red and tea brown against black sand, ember orange at the horizon; lonely and enormous, one small figure walking between the poles far off.",
    },
    {
      id: "long_kitchens",
      name: "The Long Kitchens",
      glyph: "灶",
      desc: "A street of cookfires, cauldrons and trestle tables below the fortress walls, steam and woodsmoke rolling over a queue that never quite ends.",
      notes: [
        "By the War-Queen’s order no one is turned away hungry from the Long Kitchens, soldier, freedman, bandit or stranger, and the queue begins before dawn. The cooks serve millet with whatever the hunters brought down, and the rule is that you eat first and give your name after, if you like. Half the recruits of the twelve banners first walked in here as thieves.",
        "The head cook is a one-armed woman called Auntie Rong who cooked in the same baggage train as Feng Ling’s mother, and she is the only person alive who may call the War-Queen ‘brat’ in public. At the end of the row she keeps a pot of millet with river fish that no one may buy, beg or steal from. It is for the War-Queen, who eats it standing up, alone, and claims it is for her health.",
        "Feng Ling was ten the winter the baggage train went hungry, and she stole bread from a banner kitchen and was caught with a knife in her sleeve. The cook saw the knife and gave her the bread anyway, and the captain had the cook flogged for it; the cook was Auntie Rong. Every rule of the Long Kitchens is that night turned upside down, and Auntie Rong has never been told she is the reason for any of it, because, Feng Ling says, she would be unbearable.",
      ],
      art: "A long street of cookfires and great iron cauldrons beneath black fortress walls at dawn, before the queue has formed: trestle tables stacked with bowls, steam and woodsmoke rolling through the first light, one cook far off stirring a pot. Warm ember orange and burnt red on soot-black stone; generous and homely.",
    },
    {
      id: "wandering_stone",
      name: "The Wandering Stone",
      glyph: "界",
      desc: "A grey boundary stone on the high ridge where the Wastes meet Frostveil, with ash on its southern face, frost on its northern and an ice-hawk’s perch worn smooth on top.",
      notes: [
        "The stone marks the border between the Ashen Blade Wastes and Frostveil, and it is never where either queen left it. Black Sand patrols drag it a dozen paces north; Frostveil’s snow guard drag it back with interest; the surveyors of both realms have given up writing its position down. The ice-hawks that carry the two queens’ letters rest on it before the last leg of the flight.",
        "Both sides leave things in the hollow at its foot: a flask of molten spirit wine from the south, a jar of pickled cloudberries from the north. No officer has ever admitted to ordering it. The patrols who find the gifts take them home and say nothing, and the patrols who leave them swear they are bait.",
        "Eleven years ago Feng Ling climbed the ridge alone one winter night, with a lantern, meaning to move the stone a full li north while no one was looking. On the far slope another lantern was coming up the snow towards it, alone, for the same reason. Both lanterns stopped a hundred paces short and stood there until dawn, and then each went home and wrote the first insult. Feng Ling says she saw nothing but a lantern; she can describe that lantern to you in great detail.",
      ],
      art: "A lone grey boundary stone on a high windswept ridge, its southern face dusted with black ash and its northern face crusted with frost, black sand falling away on one side and white snowfields on the other. Ember orange dusk to the south, cold blue to the north; a single ice-hawk perched on top.",
    },
  ],

  topics: [
    {
      id: "fengling_t_crown",
      title: "The war-crown she wears",
      stage: "aligned",
      text: "*She takes the crown off and tosses it to you without warning. It is heavier than it looks, black iron and red gold, horned like a wyrm.* “Yan Ming made that. Out of the first scale the mountain ever gave me and a sabre I broke on a bandit’s skull.” *She holds out her hand, and you give it back.* “Best smith in the Wastes. I asked her for a second one, for parades, and she laughed in my face. Said I should win the first one properly.” *She jams it back on, crooked.* “Been trying ever since. Every time I think I’ve won it, there’s another war.” *A grin.* “Don’t tell her I said she was the best, pretty one. She’ll put her prices up.”",
    },
    {
      id: "fengling_t_law",
      title: "Camp law",
      stage: "aligned",
      text: "“Drink first, talk second, scheme third.” *She ticks it off on scarred fingers.* “That one’s the Gold Crows’. Lose honestly or win without gloating, that’s the Iron Mothers’. The Black Sand Riders swear on their horses, because their ancestors were horse thieves and nobody trusts them.” *She refills your cup.* “Twelve banners, twelve sets of laws. When I took them I kept every one. Soldiers fight harder for their own stupid customs than for yours.” *Her cup stops halfway to her mouth.* “Changed one. No banner sells its prisoners. Not to slavers, not to the pits, not to anyone.” *She drinks.* “Nobody asked me why. Good thing. I’d have had to answer.”",
    },
    {
      id: "fengling_t_thread",
      title: "The red thread at her wrist",
      stage: "sworn",
      text: "*She turns her wrist over on the map table as if she could see it too.* “Still there?” *You tell her it is, thinner than before.* “Thought so. I feel it when the drummers play his old march. Like a fish-hook somewhere under the ribs.” *She flexes her hand, slowly.* “Heaven tied that on before I was born, you know. Picked the boy, picked the pass, picked where my knees go.” *She snorts.* “Ma used to say a thing you can feel, you can cut. Never said what with.” *She looks at you, and it isn’t a joke.* “When it goes, villain, I want to be there. Wake me if it’s the middle of the night. I want to see the end of it with my own eyes.”",
    },
    {
      id: "fengling_t_letters",
      title: "The Snow Queen’s letters",
      stage: "sworn",
      text: "*She hauls a battered chest out from under the map table and kicks the lid open: letters, hundreds of them, tied in bundles by year.* “Eleven years. Every one an insult. Every one answered.” *She pulls one out at random.* “‘To the bonfire in armour.’ That’s how she starts them now. I start mine ‘To the frozen fish.’” *She grins.* “First one took me four nights. You don’t send a queen a scribe’s hand, even to call her a cow.” *She runs her thumb along a bundle, oddly careful.* “She signs them ‘your rival’. Always. Nobody else alive calls me that. Everyone else is afraid of me, or wants something.” *She slams the lid.* “Tell her I keep them and I’ll deny it in writing. Badly spelt.”",
    },
    {
      id: "fengling_t_first_banner",
      title: "The captain who sold her mother",
      stage: "pact",
      text: "*She doesn’t answer at once. She pours, drinks, pours again.* “Captain Gou. Ma cooked for his banner eleven years. One bad winter the pay ran short, and he sold her to a salt caravan for forty silver and a mule.” *Her voice is flat as a blade.* “She died on the salt road before spring. I was ten.” *She turns the cup.* “Seven years I carried his water. Learned his drills, learned which of his men hated him. At seventeen I walked into his tent with a kitchen knife and came out with his sabre.” *A short breath.* “Bao was his standard-bearer. Handed me the pole before the blood was dry. Eleven washerwomen and porters died holding the camp for me till dawn.” *She looks at you.* “First page of the ledger. Now you know why no banner of mine sells anyone.”",
    },
    {
      id: "fengling_t_phoenix",
      title: "Why a phoenix",
      stage: "pact",
      text: "“Ma’s idea.” *She says it before you have finished asking.* “She drew one in the cookfire ashes with a stick, every night, to make me sleep. Said a phoenix is the only bird nobody can sell, because it burns its cage down and walks off.” *She snorts.* “Not true, by the way. I asked a Jade Metropolis merchant once. They sell the feathers by the ounce.” *She looks up at the crooked thirteenth banner, her phoenix on the left and your sigil leaning against it on the right.* “Every banner I took got a little phoenix stitched in one corner, small, so the old colours stayed. Twelve little birds.” *A pause.* “That big one’s the first I ever sewed whole. Took me three nights. Your half took one.” *She glares.* “Don’t read anything into that.”",
    },
    {
      id: "fengling_t_door",
      title: "A door that locks",
      stage: "wed",
      text: "*She leads you round the back of the war tent, where something new stands on the black glass: a door. Real oak, iron-banded, in a frame of wyrm-scale, with nothing on either side of it but sand.* “Ma always wanted a door that locked from the inside.” *She hands you a key on a red cord and shows you its twin on her own neck.* “Gang made the lock. Yan Ming made the hinges and laughed the whole time.” *She steps through the frame, turns and locks it, which achieves nothing, since you could walk round it.* “Don’t you dare.” *She unlocks it and holds it open for you, grinning, red to the ears.* “Husband. Wherever we pitch the tent, the door comes with us. That’s the rule. Now come in and shut it properly.”",
    },
    {
      id: "fengling_t_terms",
      title: "Terms of engagement",
      stage: "wed",
      text: "*She is lying on the tiger pelt with her head in your lap, flicking grapes at the tent pole.* “Terms of engagement. Where’d I get it?” *She laughs from the belly.* “Parley law. When two banners meet on the glass, the captains walk out alone and state their terms before anyone draws. First one to blink follows.” *She rolls onto her front, chin on your knee, eyes bright as forge-light.* “Said it to forty captains. Never blinked once.” *Her fingers walk up your sash, slow, the way she walks a map.* “Said it to you the first night and blinked like a girl. You saw. Don’t pretend you didn’t.” *She tugs the knot loose.* “So, banner-lord. New terms. You lead, I follow.” *A wicked grin.* “For about a minute. Then we switch.”",
    },
    // Asked only when they hold (game/realmHall.ts topicShown): how Duan Lie ended (ch7), her couple in the Concord.
    {
      id: "fengling_t_lie_farm",
      title: "The war-god’s turnips",
      stage: "sworn",
      req: { anyFlag: ["duan_lie_released"] },
      text: "“He wrote to me.” *She hands you a letter in a hand like a child’s, full of crossings-out.* “Duan Lie. The war-god of the Wastes. He wants to know whether turnips are meant to be purple on top.” *She is trying very hard not to grin.* “You put two fingers to his brow and let ten thousand borrowed battles rest, and told him to try farming. He did. The idiot took you literally.” *She sobers.* “Heaven wrote me kneeling by that stone for him, villain. I spent three winters hating the boy for it.” *She folds the letter carefully, along its old creases.* “Then he came down the pass with a sack of the ugliest turnips in the Nine Provinces and gave them to my kitchens without a word. Auntie Rong made soup. It was terrible. I had two bowls.” *She tucks the letter into her armour.* “Yes, they’re meant to be purple. I’ll write back. Don’t you dare tell him I kept this.”",
    },
    {
      id: "fengling_t_lie_mule",
      title: "A lad with a limp",
      stage: "sworn",
      req: { anyFlag: ["duan_lie_harvested"] },
      text: "“You took every battle Heaven bought him.” *She is sharpening her sabre, slow strokes.* “Every victory paid for with somebody’s son, and you kept them all, because Cloudpeak has a sky to fight. I watched it pour into you.” *The whetstone stops.* “I wanted it. I won’t lie. I stood there hungry as a wolf.” *She resumes.* “Then I looked at him. Mortal, alive, lighter than he’d been since seventeen, on his knees in the ash, and grinning like a lad let out of school.” *She tests the edge on her thumbnail.* “He came through the pass last month, limping, asking the way to his mother’s village. I gave him a mule and he thanked me like a man who meant it.” *A short laugh.* “That’s the trick, isn’t it? You took the god and left the boy. My mother would’ve called you a fair quartermaster. It’s the highest thing she knew how to say.”",
    },
    {
      id: "fengling_t_lie_drills",
      title: "The sergeant in your colours",
      stage: "sworn",
      req: { anyFlag: ["duan_lie_exploited"] },
      text: "*From the parapet you can hear him: a bellow like a landslide, three hundred recruits stamping to it, every one on the beat.* “Your war-god,” *she says.* “Drills my banners twice a week, for nothing. Says he owes Cloudpeak a war.” *She leans her elbows on the stone.* “You showed him who wrote his battles and who paid for them, then offered him one worth fighting. Against the hand behind the clouds.” *A sidelong look.* “He swore his spear to Cloudpeak, and said after that the oath felt old in his mouth, like one he’d sworn somewhere before. He never once noticed you picked his battlefield before he did.” *She grins.* “I noticed. I liked it. Heaven aimed him at me for three winters; you aimed him at Heaven in an afternoon.” *Quieter:* “He asked me last week whether he’d ever been on the right side before. I told him not that I knew of. He went and drilled the lads till dark. Good sergeant. Bad liar. Keep him.”",
    },
    {
      id: "fengling_t_fengzhi",
      title: "Lot twenty-three",
      stage: "pact",
      req: { partner: "fengzhi" },
      text: "*She is holding a small phoenix feather up to the forge-light, turning it so the flame runs along its edge.* “Found on my seat in the fourth row of the Golden Ledger,” *she says.* “After the Princess withdrew me from sale. Permanently. In her own hand, in the master’s book.” *She does not burn the feather.* “All my life everything I had, I paid for. Every sabre, every banner, every mouthful. Nobody gives a camp brat anything for nothing.” *Her voice is gruff.* “And she bought nothing. She took me off the block and wrote ‘permanently’ and didn’t send me a bill.” *She puts the feather away inside her breastplate, over her heart, quite deliberately.* “Four nights a letter takes, from the Metropolis to the Wastes, villain. I write every night anyway. They arrive in heaps.” *A rough laugh.* “She says she reads them in order, with a ledger. Of course she does.”",
    },
  ],

  strolls: [
    {
      id: "fengling_s_old_girl",
      placeId: "wyrm_forges",
      text: "*On the lowest gallery the heat makes your eyes water. Feng Ling crouches at the lip of the ledge, uncorks a flask with her teeth and pours molten spirit wine into a chipped bowl already waiting there.* “New Year’s a month off. She gets impatient.” *Far below, the magma heaves, slow as a sleeper turning.* *On the gallery above, a miner freezes with a second flask in his hand, sees the War-Queen and backs away very quietly.* *She pretends not to notice him.* “Every one of them does it, you know. They think I don’t know.” *She stands and dusts her knees.* “Nobody tell Gang. He thinks it evaporates.”",
    },
    {
      id: "fengling_s_kneeling_stone",
      placeId: "ashfall_pass",
      text: "*At the second bend a recruit stands on the Kneeling Stone, chest out, trembling, while six veterans pound their shields and roar.* *Feng Ling reins in well back and watches from the ash with her arms folded.* “I don’t know anything about this.” *The boy’s stance is terrible. She lasts four breaths before she strides over, kicks his heels apart and slaps his shoulders square.* “There. Upright like you mean it.” *The veterans go wild.* *She walks back to you, scowling magnificently.* “Still don’t know anything about it,” she says. “Write that down, villain. You can write.”",
    },
    {
      id: "fengling_s_rags",
      placeId: "empty_banners",
      text: "*Dusk on the plain, and the faded banners breathe in the wind. Between the poles a grey-haired man is tying a strip of blue cloth round one of them with shaking fingers.* *Feng Ling stops you with a hand on your chest and waits, silent, until he has finished.* *When he turns and sees her he goes white and begins to kneel.* “Don’t.” *She tosses him her wineskin.* “Which legion?” “Fourth, Majesty,” *he says.* “Eleven years in the pits before that.” *She shakes her head.* “Then you’ve knelt enough.” *She jerks her chin at the fortress.* “Long Kitchens. Tell Auntie Rong I sent you.” *She watches him all the way down the pass, until his rags are one more speck of grey on the ash.*",
    },
    {
      id: "fengling_s_brat",
      placeId: "long_kitchens",
      text: "*Auntie Rong sees the War-Queen coming the length of the Long Kitchens and bangs her ladle on the cauldron.* “Brat! You’ve brought a man.” *Every cook turns to look.* *Feng Ling goes red to the ears, which you have never once seen happen on a battlefield.* “He’s my guest, Auntie.” *Auntie Rong looks you up and down.* “He’s thin.” *The old woman fills a bowl to the brim one-handed and pushes it at you.* “Eat. All of it. She never could keep anything fed, this one. Couldn’t keep a goat fed.” *Behind her, Feng Ling mouths something murderous, and then eats out of your bowl.*",
    },
    {
      id: "fengling_s_queue",
      placeId: "long_kitchens",
      text: "*She insists on joining the queue for the Long Kitchens like anyone else, in a plain cloak with the hood up.* *It lasts until the first soldier sees her boots and straightens like a spear. Then the whole line parts, and she curses it back together.* “Queue law! Nobody jumps the queue! Not even us!” *She plants herself behind a small boy with a stolen apple bulging in his shirt.* *He looks up at her in terror. She looks at the apple.* “Eat it before the cooks see,” she mutters, “and give your name after.” *Later, over two bowls of millet, she nudges you.* “Best soldier I’ll ever have, that one. Bet you.”",
    },
    {
      id: "fengling_s_hollow",
      placeId: "wandering_stone",
      text: "*Frost crusts the north face of the Wandering Stone; ash greys the south. Feng Ling crouches at the hollow at its foot and pulls out a little sealed jar with a snowflake pressed into the wax.* “Cloudberries.” *She holds it at arm’s length.* “Pickled. Disgusting. Frostveil food.” *She eats every one, sitting on the stone, while you watch.* *Then she sets her shoulder against it and nods to you.* “Ten paces north. Put your back into it.” *It grinds through the snow.* “Good.” *She tucks the empty jar into her coat, careful as a letter.* “She’ll move it back. Gives her something to do.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Thirteenth Banner",
    setDesc:
      "The War-Queen’s gifts to the one banner-lord she never had to take by force: her first sabre, a crown her smith would not make for her, and armour, mantle and gauntlets from the wyrm, the banner and the drum that raised her. In the Wastes a queen arms her equal herself; she says it saves arguing over the spoils later.",
    weaponStyle: "blade",
    pieces: [
      {
        slot: "weapon",
        name: "Ember-Tongue, the First Banner’s Sabre",
        desc: "The sabre of the captain who sold her mother, taken from his hand the night she took his banner at seventeen; she has never let anyone else sharpen it. She gives it to you so that the first thing she ever took in the Wastes ends with the one banner-lord she didn’t have to.",
        art: "A heavy curved sabre with a notched, smoke-darkened blade, a grip wrapped in red cord worn smooth by years of one hand, and a small gold phoenix stamped at the guard; ember orange glints along the black steel. Cut out on a plain background.",
      },
      {
        slot: "head",
        name: "The Second War-Crown",
        desc: "Yan Ming has refused for years to forge Feng Ling a second war-crown, and forged this one for you in a single night instead, horned in wyrm-scale with an ember at the brow that never cools. Feng Ling calls it a betrayal, wears it whenever you leave it lying about, and has never been prouder of anything she didn’t steal.",
        art: "A war-crown of black iron and red gold, horned with curved wyrm scales like a sleeping dragon’s crest, a single glowing ember set at the brow. Cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "Cuirass of the Sleeping Wyrm",
        desc: "Forty years of scales shed by Old Girl in her sleep, fitted by Forgemaster Gang over a heart-plate cut from the scale that fell at the War-Queen’s feet the last time the wyrm woke. The miners swear it stays warm on the side that faces the Wastes, wherever you wear it.",
        art: "A cuirass of overlapping dark red wyrm scales with a molten orange sheen, one larger shield-shaped scale over the heart, gold-rimmed pauldrons. Cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "Mantle of the Crooked Seam",
        desc: "Red silk left over from the thirteenth banner, hemmed by the Iron Mothers with every stitch crooked on purpose, in honour of their queen’s. Feng Ling sewed the clasp on herself; it has come off twice, and she has sewn it back on both times, worse.",
        art: "A long red silk war-mantle hemmed with visibly crooked gold stitching, a small phoenix embroidered at one corner, its clasp sewn on slightly askew. Cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Drumhide Gauntlets of Old Pang",
        desc: "Old Drummer Pang’s war drum split after forty years of marches, and he left its hide to the War-Queen with one of his sticks; the Iron Mothers cut it into gloves and Gang plated the knuckles in wyrm-scale. Pang taught a baggage-train brat her numbers on that drum, and Feng Ling says your hands had better learn the beat.",
        art: "A pair of gauntlets of pale drum-hide leather, small dark red wyrm scales plated across the knuckles, faded red drum-paint still visible on the cuffs. Cut out on a plain background.",
      },
    ],
  },
};
