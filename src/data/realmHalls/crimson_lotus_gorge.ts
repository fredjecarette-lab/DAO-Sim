import type { RealmHallDef } from "./types";

/** Demoness Chi Lian’s court in the Crimson Lotus Gorge (matches courtsA.ts, the oath scenes and her dream). */
export const REALM_HALL_CRIMSON_LOTUS_GORGE: RealmHallDef = {
  realmId: "crimson_lotus_gorge",
  companionId: "chilian",
  hallName: "The Hall of Rooted Lanterns",
  hallDesc:
    "Beneath the palace, in a cavern of red rock, the throne-spring steams the colour of wine, and from its heart rises a throne of red lotus-stone with the water lapping at its arms. Red lanterns hang from roots that grow down out of the ceiling, and ember-moths drift through the steam between them. There is no dry floor before the throne: petitioners wade in to the knee to be heard, and only those she means to drown are allowed to keep their boots on.",
  hallArt:
    "A vast cavern of red rock beneath a palace, a wine-coloured hot spring filling its floor, and in its heart a throne carved from red lotus-stone rising out of the water. Red lanterns hang on cords from roots growing down from the ceiling; ember-moths glow in thick rolling steam; deep vermilion, coral, crimson and gold. Vertical 9:16, sultry and imperial, no people.",
  throneArt:
    "Demoness Chi Lian lounging on her red lotus-stone throne in the heart of the steaming throne-spring, in crimson court silks, one bare leg over the throne’s arm, a wine cup in one hand and one finger crooked at the viewer. Red lantern light and rolling steam in deep vermilion, coral and gold, ember-moths in the air; amused, imperious and dangerous. Vertical 9:16, full figure.",
  chamberArt:
    "Demoness Chi Lian at ease with the Sovereign in the spring of her private chamber at night, both in the steaming water, she lounging back against his chest with her hair loose on the surface and a cup of wine balanced on his shoulder. Low red lamps, coral steam, gold highlights on wet skin; intimate, warm and teasing, tasteful. 4:5.",

  places: [
    {
      id: "truth_spring",
      name: "The Truth Spring",
      glyph: "真",
      desc: "A round pool at the Gorge’s heart, ringed with black stones polished by centuries of nervous feet. Its water lies perfectly still and perfectly clear until someone lies in it.",
      notes: [
        "The Truth Spring boils anyone who lies in it, and the Gorge swears its weightiest oaths waist-deep in its water: treaties with the rim sects, shares in the mines, marriages. It does not boil for silence, which is why the Gorge’s merchants are famous for saying very little. A liar who wades out fast enough keeps his legs, and the Gorge calls the scald marks ‘merchant’s stockings’.",
        "The priestesses keep a red book of everyone the spring has ever boiled, and the Gorge reads it like a gossip sheet; one master of the Bronze Bell is in it three times. Locals know the spring only simmers at a half-truth, and the cleverest proposals in the Gorge are made in carefully simmering water. Captain Hong proposed to his wife in it, and the water stayed so cold that she said yes before he had finished.",
        "In three hundred years Chi Lian never once set foot in the Truth Spring, until the dawn she swore her pact with you in it. She tells you why, late, with the wine gone cold: she was afraid that one day someone would ask her, waist-deep, whether she wanted to leave the Gorge as her mother had, and that the water would boil. That morning she waded in first, so as to have no time to wonder. It stayed still, and since then she has gone back alone, now and then, only to stand in it and feel it agree with her.",
      ],
      art: "A round, perfectly still and clear hot spring at the heart of a red-rock gorge, ringed with polished black stones, a faint curl of steam on the surface and red lantern posts around it, the red scar in the sky reflected in the water. Deep vermilion rock, coral steam, glints of gold; 16:9, tense and hushed, no people.",
    },
    {
      id: "shafts",
      name: "The Cinnabar Shafts",
      glyph: "砂",
      desc: "Shaft-mouths pock the Gorge’s western cliff like the holes of a flute, red dust smoking from each, and ore carts rattle down the rope-ways to the outpost where Silk-Knife Merchant Bao weighs out the sand.",
      notes: [
        "The cinnabar veins beneath the Gorge feed half the talisman scribes of the south, and the runic sand ground from them holds lightning and blood seals that no other sand will keep. Above ground the miners wear two red stripes of dust on their cheeks, a mark the Gorge counts as better than a rank. The lowest shafts have run hot since the voice in the steam woke, and the miners call that heat ‘the old woman’s breath’.",
        "No miner whistles below ground: the veins are said to answer a tune, and a foreman’s grandfather once lost a whole shaft to a drinking song. Every new miner’s first lump of ore goes not to the scales but to the queen’s wine-cellar, where three centuries of first lumps line the walls like red bottles. The miners know their queen asks after every cough in the shafts and pretends not to, and they pretend not to know.",
        "The oldest priestess tablets, which Chi Lian keeps under her own bed, say the Gorge’s cinnabar is not ore at all: it is where the sky bled when Matriarch Chi Yue tore it open thirty thousand years ago, and the blood ran down into the rock. Every righteous scribe in the south who wards his gate against demons does it in her grandmother’s blood. Chi Lian thinks this the funniest thing in the world, and has told no one but you, because then she would have to stop selling it.",
      ],
      art: "The western cliff of the Crimson Lotus Gorge pocked with mine shaft-mouths smoking red dust, rope-ways with ore carts slanting down to a timber outpost with scales and sacks of crimson sand. Hard afternoon light through red mist, deep vermilion, coral and rust gold; 16:9, one small miner far off on a rope-way.",
    },
    {
      id: "pavilion",
      name: "The Nightingale’s Pavilion",
      glyph: "鶯",
      desc: "A lacquered pavilion on stilts over a quiet green pool, its doors latched with red cord and its cushions untouched. The pipa hook on its post holds nothing.",
      notes: [
        "For six years the songstress Ming Yue sang here every night, and the whole Gorge stopped to listen, miners on the rope-ways and guards on the walls. Since her nightingale went north to sing at Cloudpeak, the Demoness has forbidden anyone else to play in it, and the court has learned not to mention it when she is in a temper. Each month a string of pearls goes north with no note, and each month a song comes back.",
        "The pavilion’s floorboards were cut to ring a little under a singer’s feet, and the Gorge folk say that on still nights they still hum the last song Ming Yue sang there. The maids report that a new pipa string is hung on the hook every spring and taken down again, unplayed, before anyone can ask. Guards who pass it on the night watch take off their helmets, though no one remembers who began it.",
        "The pavilion was built for Chi Lian’s mother, who sang in it every night facing the scar in the sky, and stopped the night she walked toward it. Chi Lian had the doors nailed shut at fifteen and did not open them again for nearly three hundred years, until a sold girl with a pipa sang there with her back to the sky, facing the water. “That’s why I pay her in pearls,” she tells you, not looking at the pavilion. “You can’t pay for a thing like that. I try anyway.”",
      ],
      art: "A lacquered red pavilion on slender stilts over a quiet green pool in the Gorge, its doors latched with red cord, an empty pipa hook on the post, coral lantern light reflected in the water and a soft drift of steam. Evening, deep vermilion and coral against jade green; 16:9, wistful and still, no people.",
    },
    {
      id: "rim_road",
      name: "The Rim Road",
      glyph: "圍",
      desc: "A paved road runs round the lip of the Gorge, and at six points along it a sect gate looks inward over the red mist: jade, iron, plum, bronze, willow and seven lanterns.",
      notes: [
        "Six rival sects ring the Gorge: the Jade Needle, the Iron Whisk, the Plum Rain, the Bronze Bell, the Willow Knife and the Seven Lantern House, and each has tried to invade at least once in three hundred years. Chi Lian keeps two charmed, two indebted and two frightened, and changes which is which whenever she grows bored. Every season their tribute carts come down the rim road to the palace gate.",
        "Every tribute cart must halt at the Waiting Stone, a flat red boulder at the head of the descent, until a cup of wine comes up from the palace; how long it takes to come tells a sect exactly where it stands that year. The Iron Whisk once waited eleven days, and sent its next tribute a month early. Rim folk swear the Demoness can tell from the dust on a cart which sect is about to lie to her.",
        "One of the six is hers. When she was forty she paid a wandering swordsman to found the Seven Lantern House on the rim, gave him a grievance against her and a little money, and let him gather every malcontent the other five threw out. Its masters have hated her faithfully for three generations without ever learning who lit their first lantern. “Every throne needs an enemy it can trust,” she tells you, stretching. “Mine sends very good tea.”",
      ],
      art: "A paved road running along the lip of a vast red-misted gorge at sunset, a flat red boulder at the head of a descent, and far along the rim six different sect gates facing inward over the steam. Deep vermilion, coral and a gold sky with the faint red scar overhead; 16:9, sweeping, no people.",
    },
    {
      id: "deep_spring",
      name: "The Deepest Spring",
      glyph: "淵",
      desc: "Down a long stair cut through the palace rock, the oldest spring in the Gorge steams in a narrow chasm. Its water is dark red, and its vapour rises straight up through a crack toward the scar in the sky.",
      notes: [
        "The deepest spring is the Gorge’s oldest and hottest, kept by a small order of priestesses in red veils who tend its steam and never cut their hair. No one bathes in it but the Demoness. Three hundred years ago she forbade every offering made there to her grandmother, Matriarch Chi Yue, and the priestesses have kept the ban, if not quite the silence.",
        "The priestesses hear the voice in the steam now: an old woman’s, amused and enormous, asking after ‘the girl’. They have taken to answering it a little when the Demoness is out of earshot: that the girl has eaten, that the girl is in a temper, that the girl has a man in her spring and he does not look away. The voice, they say, laughed at the last one for an hour.",
        "Chi Lian first heard the voice the night she turned fifteen, the night after she decided she would chase nothing and make everything come to her. It said a single word, “Good,” and after that only breathed and hummed in the steam, never another word, for nearly three hundred years. She has never known whether it was praise or mockery, and that, she tells you, is the only thing in three centuries that has ever kept her awake.",
      ],
      art: "A narrow chasm deep beneath a palace, a long rock-cut stair descending to dark red water, steam rising in a straight column up through a crack toward a glimpse of a glowing red scar in the sky. Low red lamplight, deep vermilion and coral with black shadow; 16:9, ominous and sacred, one small veiled priestess far off on the stair.",
    },
  ],

  topics: [
    {
      id: "chilian_t_wading",
      title: "Why petitioners wade in",
      stage: "aligned",
      text: "*She swirls her wine and watches a guild-master wade out of the spring, soaked to the thigh.* “Why do they wade? Because a man up to his knees in hot water can’t storm off, boy. He can only slosh off, and nobody has ever sloshed off with dignity.” *She stretches on the lotus-stone.* “My great-great-aunt made the rule. She held court on a dry floor for forty years and was shouted at daily. Then one morning she flooded the hall, and never heard a raised voice again.” *A slow smile.* “Heat softens a man. Fear of slipping keeps him polite. And I get to watch them all wonder whether I’ll warm the water a little more.” *Her eyes travel down to your boots.* “You still haven’t taken those off. Either you’re brave or you’re hoping to be drowned. I haven’t decided which I prefer.”",
    },
    {
      id: "chilian_t_six",
      title: "The six sects on the rim",
      stage: "aligned",
      text: "*She ticks them off on her fingers, lazily.* “The Jade Needle, who sew poison into silk. The Iron Whisk, who sweep their enemies out of the world and never their own floors. The Plum Rain, all old women and very good tea. The Bronze Bell, so loud you can hear them plotting from my palace. The Willow Knife, who bend to every wind and cut whoever bends them. And the Seven Lantern House.” *A pause, and a smile she keeps to herself.* “Every one of them has tried to take my Gorge. I keep two charmed, two indebted and two frightened, and I change which is which when I’m bored, so none of them ever knows which it is.” *She tilts her cup at you.* “Which would you be, boy? Think carefully. I’m very good at all three.”",
    },
    {
      id: "chilian_t_chu",
      title: "The peach-blossom hero",
      stage: "sworn",
      text: "*She laughs before you have finished the name.* “Chu Tianming. Heaven wrote him to tame me in my own spring, did you know? A pretty boy with petals in his hair and a manual he fell into by accident.” *She lounges back.* “He came wading in reciting poetry, sure the water would part for him. I let him reach the second verse. Then I warmed the spring a degree at a time and watched him decide whether a hero is allowed to yelp.” *Her smile thins.* “The charm was real, though. Half my guard turned to pink mush, and I could feel it tugging at me like a sweet smell I couldn’t step out of.” *She drinks.* “Three hundred years nobody leashed me, and Heaven tried it with a boy who couldn’t pour wine. That’s what I’ll never forgive, darling. The insult of it.”",
    },
    {
      id: "chilian_t_fairy",
      title: "The Fairy of Azure Mist",
      stage: "sworn",
      text: "*Steam curls off her cup a little faster.* “Yun Xi. A glacier with good posture.” *She says it fondly, the way one is fond of a knife.* “When she was new to her valley, I sent her a lacquer box of my spring salt as a neighbourly gift. She sent back a box of her frost, and it has not melted in a century. I keep hers on my windowsill. I have never opened it.” *She looks at you sidelong.* “I’m told she keeps mine on hers. Unopened.” *A long sip.* “A century of letters, boy, and neither of us has ever written a rude word. Do you know how much harder that is? Any fool can be rude. Being exquisitely, devastatingly polite takes training.” *Her toe finds your ankle under the water.* “She’s lovely, of course. Don’t you dare tell her I said so. And don’t you dare agree with me.”",
    },
    {
      id: "chilian_t_scar",
      title: "The scar she never looks at",
      stage: "pact",
      text: "*She does not look up when you ask. She never does.* “The Crimson Eclipse. Grandmother tore it open thirty thousand years ago and walked into it, and the women of my line have been walking after her ever since.” *She turns her cup slowly.* “My mother pointed at it every night of my childhood. ‘That’s where your grandmother lives, Lian’er. One day we’ll go and visit.’ Then one night she went without me.” *Her voice stays perfectly lazy, which is how you know.* “So I don’t look at it. Not because I’m afraid of it, boy. Because the day I look, I might want to go, and I decided at fifteen I would never want anything I had to chase.” *She sets the cup down, and her fingers find yours on the warm stone.* “You came to me instead. Very convenient of you. Keep doing it.”",
    },
    {
      id: "chilian_t_hong",
      title: "Captain Hong’s sword",
      stage: "pact",
      text: "*She watches Captain Hong change the guard at the spring’s edge, his lacquer gleaming.* “His grandmother served me. So did hers. The Hongs have stood on that step for a hundred and sixty years, and not one of them has ever liked me.” *She sounds delighted.* “Liking is cheap. A man who likes you changes his mind when someone prettier smiles at him; ask my mutineers. The Hongs serve because they gave their word, and a Hong would rather boil than break it.” *She turns her cup.* “When he laid his sword across the step for us, the Gorge’s old sign that the guard defends what is sworn above it, it was the first time in my whole reign a Hong had done it for anyone.” *A pause.* “I pretended not to notice. Then I cried in the bath. Tell him, boy, and I’ll deny it, and so will he.”",
    },
    {
      id: "chilian_t_first",
      title: "Who rules the marriage",
      stage: "wed",
      text: "*She is lying across your chest in the spring, chin propped on her fists.* “By the custom of the Gorge, whoever wades into the wedding spring first rules the marriage.” *You remind her that you went in together.* “Exactly. So it’s still undecided, husband, and I intend to decide it.” *She walks two fingers up your throat.* “I’ve tried waking first. I’ve tried kneeling first, so you’d feel obliged to kneel after, and you did, and then I lost track of who was winning for most of an hour.” *Her laugh is low and warm against your skin.* “Captain Hong’s guards keep a ledger on it, you know. They think I haven’t read it. I’ve corrected their arithmetic twice.” *She leans down until her mouth hovers just over yours.* “I’ve put my whole treasury on myself, darling. Lose gracefully.”",
    },
    {
      id: "chilian_t_cold",
      title: "Cold beds",
      stage: "wed",
      text: "*She draws your arm round her waist in the warm water and settles back against you with a long, indecent sigh.* “Do you know what I hated most, in three hundred years? Not mutineers. Not heroes. Cold beds.” *Her voice drops.* “I slept in this spring half my nights because the sheets went cold by midnight, however many braziers I had. A queen with every pleasure in the south, boy, and she couldn’t keep her own feet warm.” *She turns in your arms, slow, wet and lamp-gold.* “Now I have a husband who runs hotter than my water.” *Her nails trace your collarbone.* “I’ve had every brazier taken out of my chamber. You’re going to keep me warm, husband, every night, and if my toes are cold even once…” *Her smile is wicked.* “I’ll make you start over.”",
    },
    // Asked only when it holds (game/realmHall.ts topicShown): her couple in the Concord.
    {
      id: "chilian_t_lengshuang",
      title: "Frost on the Truth Spring",
      stage: "pact",
      req: { partner: "lengshuang" },
      text: "*She drapes herself along the rim of the Truth Spring and trails one finger through the water where, one morning, a thin skin of ice once lay.* “It melted by noon. I sulked until dusk. Captain Hong wrote it down, the traitor.” *She does not sound sorry.* “Do you know what she does when she visits? She takes off one gauntlet, just one, and holds her hand over my water to see whether it is warm. It always is. She does it anyway.” *A slow, lazy smile.* “Three hundred years I made sure I never wanted anything I had to chase, boy. Then a woman made of winter walks into my Gorge and I find myself writing true letters. Naked ones. She wrote forty-four drafts of her answer and posted Ying Xue to the outer passes eleven times for reading them.” *She flicks water at your knee.* “Now she sends one line a month in that terrible straight hand. I won’t tell you what the last one said.” *She tells you anyway, in your ear, and the spring warms a degree.*",
    },
  ],

  strolls: [
    {
      id: "chilian_s_truth",
      placeId: "truth_spring",
      text: "*She drags you to the Truth Spring at dusk, wades in to the waist and crooks a finger.* “A game. One true thing each. Whoever makes the water so much as ripple loses.” *She goes first.* “I hate the cold.” *Still water.* *You tell her she is the most beautiful woman in the Nine Provinces.* *The water stays glassy. She narrows her eyes.* “Cheat. You meant it.” *She tries again.* “I don’t miss you when you leave.” *The spring hisses. A bubble. Then three.* *She is out of the water before it boils, scarlet to the ears.* “That never happened, boy. Not one word of it.”",
    },
    {
      id: "chilian_s_ore",
      placeId: "shafts",
      text: "*At the shaft-mouths a foreman’s daughter, new to the shafts at twelve, holds up her first lump of ore in both hands for the queen’s cellar, as the custom is.* *Chi Lian takes it and weighs it with great seriousness.* “Too small. Disgraceful.” *The girl’s lip trembles.* *Chi Lian bends and draws a red thumb down each of the girl’s cheeks: two stripes, the miners’ mark.* “There. Now you’ll have to bring me a bigger one next year, miner.” *The girl runs off shrieking with joy.* *Chi Lian wipes her thumb on your sleeve, entirely unrepentant.* “Don’t look at me like that, boy. I was being cruel.”",
    },
    {
      id: "chilian_s_song",
      placeId: "pavilion",
      text: "*She leads you past the Nightingale’s Pavilion without slowing, the way the Gorge walks under the scar.* *Halfway past, she stops.* *Faintly, from nowhere, the floorboards hum: three notes of a song, the end of something.* *Chi Lian stops with one foot raised. Then, under her breath and not quite in tune, she hums the next three.* *She catches you looking.* “I wasn’t singing.” *You did not say she was.* “Good. And if you ever tell Ming Yue I can’t hold a note, I’ll have you boiled.” *A pause.* “Gently. She’d want me to.” *She takes your arm.* “Walk faster.”",
    },
    {
      id: "chilian_s_cart",
      placeId: "rim_road",
      text: "*At the Waiting Stone an Iron Whisk tribute cart stands with its drivers sweating in their silks, and they bow so low as you pass that one of them topples into the dust.* *Chi Lian strolls round the cart, lifts a corner of its cover and sniffs.* “Short. Only a little. They think I’ve gone soft over a man.” *She says it quite calmly.* *The drivers go grey.* *She drops the cover, takes your arm and walks on without a glance back.* “Let them wait three days for their wine,” *she murmurs.* “Then send it up yourself, darling. They’ll never be sure which of us is the soft one.”",
    },
    {
      id: "chilian_s_parapet",
      placeId: "rim_road",
      text: "*On the rim road at sunset she climbs onto the parapet in bare feet, wine cup in hand, and strolls along it above the drop as if it were a garden path.* *Below, the whole Gorge steams red.* “Six gates. Three hundred years.” *She points them out with her cup, one by one.* “Charmed. Indebted. Frightened. Charmed. Frightened. Indebted.” *She stops at the Seven Lantern House, smiles to herself, and does not say what that one is.* *Then the wind gusts and she sways, quite deliberately, so that you have to catch her by the waist.* “Oh, look,” *she purrs, not moving away.* “You caught me.”",
    },
    {
      id: "chilian_s_stair",
      placeId: "deep_spring",
      text: "*On the long stair down to the deepest spring she walks a step behind you, which she never does.* *At the bottom the steam climbs straight up the crack toward the scar, and for a moment, under the hiss, there is something like an old woman’s breath.* *Chi Lian moves round so that you stand between her and the water, and folds her arms.* “I’m not hiding, boy. I’m using you as a windbreak.” *The steam stills. Somewhere far above, very faintly, it sounds as if someone has laughed.* *Chi Lian glares up the crack.* “Don’t you dare,” *she tells the sky.* “He’s mine. Find your own.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Crimson Steam",
    setDesc:
      "The heirlooms of the Gorge, made in its shafts, its cavern and its armoury, and kept for centuries for the lord the Demoness swore she would never take. Chi Lian hands them to you herself, piece by piece, and dares you to say she was waiting.",
    weaponStyle: "spellcraft",
    pieces: [
      {
        slot: "weapon",
        name: "Heart-Lotus Cinnabar Brush",
        desc: "A talisman brush with a handle of red lotus-stone and a tip of fire-sable hair that never cools, with which every lord of the Gorge has signed its laws. Chi Lian painted the crimson lotus over your heart with it in the Truth Spring, and puts it in your hand so that the next law is written by both of you: “Dip it in the good cinnabar, darling. It carries further.”",
        art: "A long talisman brush with a polished handle of red lotus-stone veined in gold, a glowing ember-red tip of fine fur trailing a wisp of steam, a small crimson lotus carved at the ferrule and a coral silk tassel. Cut out on a plain background, square icon, warm vermilion light.",
      },
      {
        slot: "head",
        name: "The Six-Pin Crown",
        desc: "Six long hairpins set in a crown of red gold, each taken from a rim sect on the day it last surrendered, and each sharpened by Chi Lian on her throne-room steps. A seventh socket stands empty; she says it waits for whoever tries next, and that a lord should always wear the reason his neighbours stay polite.",
        art: "A crown of red gold set with six long ornate hairpins, each different (a jade needle, an iron whisk, a plum blossom, a bronze bell, a willow leaf, a tiny lantern), with one empty socket at the back and a crimson enamel lotus at the brow. Cut out on a plain background, square icon.",
      },
      {
        slot: "armor",
        name: "Mail of the Lord Who Never Came",
        desc: "Scales of red lotus-stone shaved thin as fingernails and sewn onto lotus silk, made by the Crimson Guard’s armourers when the young Demoness first took her throne, for the husband the court was sure she would take. She hung it in the armoury as a joke “for the man who lasts”, and the joke went on so long that the armourers stopped laughing; it fits you to a hair, which she insists is a coincidence.",
        art: "Fitted armour of overlapping thin red lotus-stone scales, glossy as lacquer and veined with gold, sewn onto a crimson silk under-robe, a high collar with a coral lotus clasp, steam faintly rising from it. Cut out on a plain background, square icon, as if on an invisible stand.",
      },
      {
        slot: "cape",
        name: "Ember-Moth Mantle",
        desc: "A mantle of silk spun by the ember-moths of the throne cavern, gathered strand by strand from the lantern-roots by the palace maids over a whole century; it glows faintly in the dark and keeps its warmth in the coldest pass. Chi Lian wore it once, the winter her mother left, and gives it to you because, she says, you are the only thing she has ever found that runs warmer.",
        art: "A long sweeping mantle of shimmering deep-vermilion silk that glows faintly like banked embers, tiny gold and coral moths embroidered along the hem as if about to take flight, fastened with a red-gold clasp. Cut out on a plain background, square icon.",
      },
      {
        slot: "hands",
        name: "Wader’s Gauntlets of the Truth Spring",
        desc: "Red-lacquered gauntlets lined with lotus felt, worn by the guards who haul liars out of the Truth Spring before the boil takes their legs; Captain Hong’s grandmother wore this pair for forty years and never lost a liar. Hong brought them to the throne himself, remarking that a lord who keeps company with the Demoness will have to pull someone out of hot water sooner or later.",
        art: "A pair of red-lacquered armoured gauntlets with gold-edged knuckle plates and coral felt cuffs, faint scald marks on the lacquer, a small crimson lotus emblem on the back of each. Cut out on a plain background, square icon.",
      },
    ],
  },
};
