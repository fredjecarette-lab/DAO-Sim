// ---------------------------------------------------------------------------
// STORY TERMS · the glossary's own entries for story-canon names that no other data covers
// (companions, realms and their Sons of Destiny, cities, regions, creatures and items keep theirs).
// `name` and `aliases` are spelled exactly as the story writes them. `text` holds only what the player
// knows from chapter `from`; each `later` text replaces it from its chapter on (reveals go there).
// Canon: docs/STORY_BIBLE.md.
// ---------------------------------------------------------------------------

export interface StoryTerm {
  id: string;
  name: string;
  aliases?: string[];
  kind: "person" | "place" | "faction" | "lore" | "artifact";
  title: string;
  text: string;
  from: number;
  later?: { from: number; text: string }[];
  art?: { category: string; id: string };
}

export const STORY_TERMS: StoryTerm[] = [
  // ── Chapter I ─────────────────────────────────────────────────────────────
  {
    id: "heavenly_script",
    name: "Heavenly Script",
    aliases: ["Script"],
    kind: "lore",
    title: "The story Heaven writes",
    text:
      "The hidden story the Heavenly Dao writes over every era, in columns of gold characters almost no one can see. It chooses heroes, hands them luck, and casts villains to feed them. Cloudpeak refused a part in it once and burned for it. This era it has cast {name} as the villain again, and he has decided to keep reading.",
    from: 1,
    later: [
      {
        from: 10,
        text:
          "The hidden story the Heavenly Dao writes over every era, in columns of gold characters almost no one can see. It chooses heroes, hands them luck, and casts villains to feed them. It has an author, the Scribe of Ten Thousand Fates, and a desk beyond the sky. Ten thousand years ago {name} reached that desk; the Script has been trying to write him back in ever since.",
      },
    ],
    art: { category: "story", id: "ch1_b3" },
  },
  {
    id: "fate_sight",
    name: "Fate Sight",
    kind: "lore",
    title: "Sight of the reborn",
    text:
      "The sight to see the thread every living thing trails, and what Heaven means by it. Gold is Heaven’s favour; red is bound to a Son of Destiny’s story; grey is ordinary, free and unwritten; black is marked for Correction. Crows trail grey. {name}’s own thread is black, which he finds clarifying.",
    from: 1,
    art: { category: "story", id: "ch1_b2" },
  },
  {
    id: "correction",
    name: "Correction",
    aliases: ["Corrections"],
    kind: "lore",
    title: "How Heaven pushes back",
    text:
      "Heaven’s way of steering a story back to its page: a falling tile, a paid assassin, an elder who suddenly remembers a grudge, a tribulation that strikes harder than it should. A black thread means someone is marked for one. Cloudpeak was the first, ten thousand years ago, when its own disciples came up the mountain with torches.",
    from: 1,
    later: [
      {
        from: 5,
        text:
          "Heaven’s way of steering a story back to its page: a falling tile, a paid assassin, a tribulation that strikes harder than it should. At {name}’s Golden Core the first great Correction came as handwriting across the sky, and it did not aim at him. It began turning a companion’s thread black, the way his disciples’ threads turned on the last night of Cloudpeak. Heaven had stopped sending heroes and started rewriting the people who love him.",
      },
      {
        from: 10,
        text:
          "Heaven’s way of steering a story back to its page, from falling tiles to tribulations that come as handwriting. Every one of them is signed by the same hand: the Scribe of Ten Thousand Fates. Its first great Correction turned Cloudpeak’s disciples against their master in a single night. Its favourite ever since has been the same trick, aimed at the people who love him.",
      },
    ],
  },
  {
    id: "villain_of_cloudpeak",
    name: "villain of Cloudpeak",
    aliases: ["demon of Cloudpeak"],
    kind: "lore",
    title: "The part written for {name}",
    text:
      "The role the Heavenly Script wrote for the master of Cloudpeak this era: a nameless upstart who humiliates the hero three times and dies on the fourth. The tea houses prefer ‘the demon of Cloudpeak’, who smiles at children and eats them later. {name} has not corrected them. A villain everyone expects is a villain nobody watches.",
    from: 1,
    later: [
      {
        from: 10,
        text:
          "The role the Heavenly Script wrote for the master of Cloudpeak: an upstart who humiliates the hero and dies on cue. It is an old part. He was the first villain the Script ever wrote, ten thousand years ago, and the first who would not stay written. The tea houses still prefer ‘the demon of Cloudpeak’. He still has not corrected them.",
      },
    ],
  },
  {
    id: "luck_anchor",
    name: "luck anchor",
    kind: "lore",
    title: "A death reserved for a hero",
    text:
      "The Script’s term for someone near a hero, loved and conveniently fragile, whose death is kept in reserve to make him. The grief wakes his bloodline; the funeral is already pencilled into the margin. Lin Yue was written as her brother’s. She climbed Cloudpeak’s stair on the evening the Script had set aside for it.",
    from: 1,
  },
  {
    id: "nine_provinces",
    name: "Nine Provinces",
    kind: "place",
    title: "The world under the clouds",
    text:
      "The mortal world beneath the clouds: a hundred sects, an old imperial house, caravan cities and a great many tea houses, all of which have opinions about the demon of Cloudpeak. Nearly every story the Script writes is set here. Nearly every bill it runs up is paid here too.",
    from: 1,
    later: [
      {
        from: 4,
        text:
          "The mortal world beneath the clouds: a hundred sects, an old imperial house, caravan cities and a great many tea houses. Above it floats the Citadel of the Upper Realm, whose Tribunal judges the sects below and pays for their accidents. Nearly every story the Script writes is set down here, and nearly every bill is paid here too.",
      },
    ],
  },
  {
    id: "azure_peak",
    name: "Azure Peak",
    kind: "faction",
    title: "Sword sect of the Alliance",
    text:
      "The proudest sword sect of the Righteous Alliance, famed for frost swords, clean meridians and very straight backs. Su Qingxue is its Saintess. Its elders revere Heaven’s chosen heroes as a matter of doctrine, and teach a few arts older than their sect under names that are not the original ones.",
    from: 1,
  },
  {
    id: "crimson_moon",
    name: "Crimson Moon",
    kind: "faction",
    title: "House of enchanters",
    text:
      "An old unorthodox house of marquises and enchanters, where every smile hides a knife and the daughters learn to wear both. Its flower is the plum, and its daughters are raised to be married off to advantage, whether they like it or not. Its most notorious daughter now lives at Cloudpeak and eats the peaches.",
    from: 1,
  },
  {
    id: "lin_clan",
    name: "Lin clan",
    kind: "faction",
    title: "Lin Feng’s family",
    text:
      "The clan of Azure Mist that cast out its own genius, which is how such stories begin. When the Script wanted his sister dead, its men came up Cloudpeak’s stair after her with torches. Lin clan colours have not been welcome on that stair since.",
    from: 1,
  },

  // ── Chapter II ────────────────────────────────────────────────────────────
  {
    id: "son_of_destiny",
    name: "Son of Destiny",
    aliases: ["Sons of Destiny"],
    kind: "lore",
    title: "Heaven’s chosen heroes",
    text:
      "The young geniuses Heaven chooses each era and showers with luck: a grandfather in a ring, a hidden bloodline, a cauldron out of a clear sky. Each is sure he is the hero, and each has a page where the villain of Cloudpeak is humiliated before him on schedule. Their fortune is never free. Someone else is always written in to pay for it.",
    from: 2,
    later: [
      {
        from: 10,
        text:
          "The young geniuses Heaven chooses each era and showers with luck, each sure he is the hero. Xing Lan showed what this era’s were for: words in a single sentence the Scribe wrote to end with {name}’s death, every word paid for by someone else. However he dealt with them, the sentence was never finished.",
      },
    ],
  },
  {
    id: "fate_harvest",
    name: "Fate Harvest",
    kind: "lore",
    title: "What a fallen hero drops",
    text:
      "When a Son of Destiny is beaten, outwitted or redeemed, the luck Heaven lent him comes loose: a whole destiny, shining and waiting for a hand. It can be taken in, released to the world it was drained from, or poured into someone who paid for it. Every hero’s fortune was bought with other people’s lives. The harvest only decides who gets the change.",
    from: 2,
    art: { category: "story", id: "ch2_b6" },
  },
  {
    id: "elder_mo",
    name: "Elder Mo",
    kind: "person",
    title: "The old soul in the ring",
    text:
      "An ancient soul asleep in Lin Feng’s ring, in the grand tradition of grandfathers in rings: he names hidden caves, whispers buried techniques and tells his host whom to hate. He told the boy that Cloudpeak’s new master was a demon who stole his sister. He knows a great deal for a ring, and fears exactly one thing: something that has come back that should not have.",
    from: 2,
    later: [
      {
        from: 12,
        text:
          "An ancient soul that slept in Lin Feng’s ring, naming hidden caves and telling his host whom to hate. He watched Cloudpeak burn ten thousand years ago and knew its master at once. At the desk beyond the sky, his was among the borrowed faces the Scribe wore, and the old soul’s advice reads rather differently now.",
      },
    ],
  },
  {
    id: "imperial_court",
    name: "Imperial Court",
    kind: "faction",
    title: "The old imperial house",
    text:
      "The old imperial house of the Nine Provinces and its court, where ministers bow by the inch and princes are called Heaven-blessed. Han Feng guarded it for ten years and left it with a wine gourd and a grudge. It keeps excellent records of everything except the men who die for it.",
    from: 2,
    later: [
      {
        from: 4,
        text:
          "The old imperial house of the Nine Provinces and its court, where ministers bow by the inch and princes are called Heaven-blessed. Han Feng guarded it for ten years and left it with a wine gourd and a grudge. Princess Feng Zhi was its third daughter, until it exiled her at nineteen for being cleverer than both crown princes.",
      },
    ],
  },
  {
    id: "black_reed_pass",
    name: "Black Reed Pass",
    kind: "place",
    title: "Where thirty-one held",
    text:
      "A mountain pass where, twenty years ago, someone Heaven favoured survived an ambush by a miracle. The miracle cost thirty-one imperial guards, who held the pass behind him and did not come back. Han Feng did come back, and still pours a cup for each of them.",
    from: 2,
  },

  // ── Chapter III ───────────────────────────────────────────────────────────
  {
    id: "heart_demon",
    name: "Heart Demon",
    aliases: ["Heart Demons"],
    kind: "lore",
    title: "The doubt at every threshold",
    text:
      "What a cultivator’s own doubt becomes at a great threshold: a vision built from the worst thing they carry, which must be walked through. Since the Script began pushing back, {name}’s Heart Demon wears the shape of Cloudpeak burning, and of a young disciple with a torch who says ‘Forgive me, Master’ in a voice he almost remembers.",
    from: 3,
    later: [
      {
        from: 12,
        text:
          "What a cultivator’s own doubt becomes at a great threshold: a vision built from the worst thing they carry. {name}’s always wore Cloudpeak burning and a young disciple with a torch. The last of them belonged to no threshold at all. It rose out of his own book beyond the sky and asked why, if he was innocent, he let them burn him. He answered it.",
      },
    ],
  },
  {
    id: "blood_lotus",
    name: "Blood-Lotus",
    aliases: ["Blood-Lotus Pavilion"],
    kind: "faction",
    title: "Assassins by contract",
    text:
      "A guild of assassins who sell death by contract, sealed in blood, through brokers who never meet the client twice. Its knives are said never to miss. Hua Qian was its finest. Its brokers take commissions from as high as the clouds, and do not always plan on paying the second half.",
    from: 3,
  },
  {
    id: "lantern_festival",
    name: "Lantern Festival",
    kind: "lore",
    title: "Lanterns and paper charms",
    text:
      "The nights the provinces hang lanterns and paper charms: love knots, safe roads, a good harvest. The Script is very fond of it. A crowd, poor light and a date everyone knows make for excellent assassinations, rescues and fated meetings, and a charm is only a small fate written in a mortal hand.",
    from: 3,
    later: [
      {
        from: 4,
        text:
          "The nights the provinces hang lanterns and paper charms: love knots, safe roads, a good harvest. The Script is very fond of it. In the Gorge it sent an assassin on the first night; in the Metropolis it wrote that Fang Yi would rescue Princess Feng Zhi at the festival and be handed the city’s keys. Nobody asked the princess.",
      },
    ],
  },
  {
    id: "madam_rong",
    name: "Madam Rong",
    kind: "person",
    title: "Keeper of the pleasure boat",
    text:
      "Owner of a pleasure boat on the Crimson river, and of a house in the Jade Metropolis besides. She bought girls at nine and taught them to play, pour and listen. Ming Yue and Liu Qing were two of them. Neither speaks of her fondly, and both learned a great deal on her boat that she never meant to teach.",
    from: 3,
  },

  // ── Chapter IV ────────────────────────────────────────────────────────────
  {
    id: "patriarch_cang",
    name: "Patriarch Cang",
    kind: "person",
    title: "Patriarch of the Upper Tribunal",
    text:
      "Head of the Upper Tribunal, which rules the floating Citadel and passes verdicts on the sects below. His seal is on Hua Qian’s contract, and beside {name}’s name in Gu Qingcheng’s ledgers: he is the one paying for the accidents. He is very old, and no one alive has seen his Tribunal lose.",
    from: 4,
    later: [
      {
        from: 10,
        text:
          "Head of the Upper Tribunal, and {name}’s first disciple: the boy whose hand he held on the brush the summer he was too small to reach the desk, and the boy with the torch on the last night of Cloudpeak. That night the Script offered him a bargain: betray the villain, and live as long as you serve the story. He served it for ten thousand years from a hall of stopped clocks, until his master walked into the Verdict Hall and he knelt.",
      },
    ],
  },
  {
    id: "upper_court",
    name: "Upper Court",
    kind: "faction",
    title: "The court above the clouds",
    text:
      "The imperial court of the floating Citadel, where concubines are chosen as gifts and ledgers are kept in cipher. Gu Qingcheng was chosen there once. She walked out instead, with its cipher ledgers in her sleeves, and it has never forgiven either half of that.",
    from: 4,
    later: [
      {
        from: 9,
        text:
          "The imperial court of the Upper Heavens, where Empress Hua Qing has held the Cloud Throne for three thousand years beside Patriarch Cang, hating him with the patience of a glacier. Gu Qingcheng was once chosen there as a concubine. She walked out instead, with its cipher ledgers in her sleeves.",
      },
    ],
  },
  {
    id: "cipher_ledgers",
    name: "cipher ledgers",
    aliases: ["cipher ledger"],
    kind: "artifact",
    title: "The Tribunal’s secret accounts",
    text:
      "The Upper Tribunal’s private books, carried out of the Upper Court in Gu Qingcheng’s sleeves. Every accident in the Nine Provinces has a line: who paid, who died, which hero profited. {name}’s name is on the newest page, beside Patriarch Cang’s seal, and someone else has been writing in the margins.",
    from: 4,
    later: [
      {
        from: 8,
        text:
          "The Upper Tribunal’s private books, carried out of the Upper Court in Gu Qingcheng’s sleeves. Every accident in the Nine Provinces has a line: who paid, who died, which hero profited. Decoded, they showed Ye Xuan the Cardinal’s orders at the eclipse: a disposable heir, to be killed the moment he took the throne.",
      },
      {
        from: 10,
        text:
          "The Upper Tribunal’s private books, carried out of the Upper Court in Gu Qingcheng’s sleeves. Every accident in the Nine Provinces has a line: who paid, who died, which hero profited. The last of them lists every bargain Patriarch Cang struck with the Script, every year of life he bought and every hero he planted. Empress Hua Qing read it very slowly.",
      },
    ],
  },
  {
    id: "hall_of_the_sovereign",
    name: "Hall of the Sovereign",
    kind: "place",
    title: "Cloudpeak’s judgement hall",
    text:
      "Cloudpeak’s old hall of judgement, swept out of the dust of ages for people no one else would hear. Its throne is where the sect’s founder once judged ten thousand disciples, and the armrests are worn smooth in the shape of {name}’s hands. Petitioners come expecting a demon, because a demon at least might listen.",
    from: 4,
    art: { category: "story", id: "ch3_throne" },
  },
  {
    id: "golden_vault",
    name: "Golden Vault",
    kind: "place",
    title: "Auction house of the Metropolis",
    text:
      "The great auction house of the Jade Merchant Metropolis, and the Zhao family’s fortune. Zhao Linyu keeps its books and reads everyone else’s. The Script adores an auction: a rusty lot nobody wants, a room that laughs, and a hero who happens to know better.",
    from: 4,
  },
  {
    id: "lot_forty_one",
    name: "Lot Forty-One",
    aliases: ["lot forty-one"],
    kind: "artifact",
    title: "A cracked bronze mirror",
    text:
      "A cracked bronze mirror that no one at the Golden Vault wanted. The Script wrote that Fang Yi’s new heavenly eye would see the Heaven-forged treasure under its rust, that he would buy it for three copper coins, and that the room would laugh until it learned what he had bought. The rust was never asked whose hands it would fall away in.",
    from: 4,
    art: { category: "story", id: "ch4_b3" },
  },

  // ── Chapter V ─────────────────────────────────────────────────────────────
  {
    id: "heaven_sent_cauldron",
    name: "heaven-sent cauldron",
    kind: "artifact",
    title: "Mu Qingyang’s miracle",
    text:
      "A bronze cauldron that fell out of a clear sky into Mu Qingyang’s courtyard, after which every pill he touched came out perfect. Through Fate Sight it is hungry: thin threads run from it into every living herb for a hundred li, and the farmers who grow them have had a poor year without knowing why. It also dreams about Yao Ling, as an ingredient.",
    from: 5,
    art: { category: "story", id: "ch5_b5" },
  },
  {
    id: "pill_conference",
    name: "Pill Conference",
    kind: "lore",
    title: "The Sanctuary’s great brewing",
    text:
      "The gathering of alchemists in the Bamboo Sanctuary’s great hall, where reputations are brewed in public and furnaces explode in front of witnesses. The Script scheduled one for Mu Qingyang’s triumph, with a line in it saying {name}’s pill would blow up. Shen Lian took that personally.",
    from: 5,
  },

  // ── Chapter VI ────────────────────────────────────────────────────────────
  {
    id: "frost_emperor",
    name: "Frost Emperor",
    kind: "person",
    title: "The shade beneath the glacier",
    text:
      "An emperor ten thousand years dead, sleeping in a tomb beneath Frostveil’s glacier with a sword the Script had set aside for Qin Haoran. His tomb guardians are still awake, and so, when it matters, is he. He rose from the ice for {name}, knelt slowly, like a boy in a courtyard, and said: ‘Sect Master. I swept your snow. I told them you would come back.’",
    from: 6,
    art: { category: "story", id: "ch6_b3" },
  },
  {
    id: "grey_ford",
    name: "Grey Ford",
    kind: "place",
    title: "Ninety days on short rations",
    text:
      "A river crossing where Yan Feiyan and Tie Shan held out for ninety days, twenty years ago, on rations that never came in full. Each swears he gave the other his share. Both are lying, or neither is, and the argument has comfortably outlived the war.",
    from: 6,
  },
  {
    id: "iron_gate",
    name: "Iron Gate",
    kind: "place",
    title: "Nineteen days on the frontier",
    text:
      "A frontier fortress Yan Feiyan held for nineteen days, ten years ago, with a legion and nowhere near enough grain. The grain he was promised never came. Not everyone who went in walked out, and the marshal does not tell the story the way his soldiers do.",
    from: 6,
  },

  // ── Chapter VII ───────────────────────────────────────────────────────────
  {
    id: "cardinal_yin",
    name: "Cardinal Yin",
    kind: "person",
    title: "Enforcer of the Upper Tribunal",
    text:
      "Patriarch Cang’s enforcer, who arranges the accidents the Upper Tribunal pays for and writes beautiful letters about them. His envoys wear white and his invitations come in boxes of black lacquer. The one sent to {name} was to a coronation in the Velvet Abyss, and did not say whose.",
    from: 7,
    later: [
      {
        from: 8,
        text:
          "Patriarch Cang’s enforcer, who arranges the accidents the Upper Tribunal pays for. In the Velvet Abyss he raised a foundling, Ye Xuan, to overthrow Empress Ye Mo, with orders to have the boy killed the moment he took the throne. When the coup broke at the eclipse he fled upward through a crack in the sky.",
      },
      {
        from: 10,
        text:
          "Patriarch Cang’s enforcer, who arranged the accidents the Upper Tribunal paid for and raised Ye Xuan as a weapon to be thrown away. When the Tribunal broke he was caught in Qing Mo’s archive, scraping his own name out of the ledgers, and brought down the Verdict Stair in chains. Qing Mo’s ink does not scrape.",
      },
    ],
  },
  {
    id: "dugu_clan",
    name: "Dugu clan",
    aliases: ["Dugu blood trial"],
    kind: "faction",
    title: "A clan of sword maniacs",
    text:
      "A sword clan of the Ashen Wastes that held a blood trial to hand Heaven a perfect bride for its war-god: a hundred cousins fought until one remained. Dugu Xue remained, and has not cared to be anyone’s prize since.",
    from: 7,
  },
  {
    id: "twelve_banners",
    name: "Twelve Banners",
    aliases: ["twelve banners"],
    kind: "faction",
    title: "Feng Ling’s mercenary companies",
    text:
      "The twelve mercenary companies of the Ashen Blade Wastes, conquered one by one by Feng Ling, who took her first banner at seventeen. They fight for pay and for her, in that order, and are notably reluctant to die for other people’s destinies.",
    from: 7,
  },

  // ── Chapter VIII ──────────────────────────────────────────────────────────
  {
    id: "wheel_of_samsara",
    name: "Wheel of Samsara",
    kind: "lore",
    title: "The door between lives",
    text:
      "The door every soul walks through between one life and the next. It takes rank, riches and name, and lets a soul keep only what is worn into it, the Dao Marks of a life truly lived. A window onto it lies under Cloudpeak’s seclusion chamber, and only a transformed soul can walk through awake. One spoke has turned empty, grey with dust, since the night Cloudpeak burned.",
    from: 8,
  },
  {
    id: "soul_lantern",
    name: "soul-lantern",
    aliases: ["soul-lanterns"],
    kind: "artifact",
    title: "Shu Yao’s lantern",
    text:
      "The lantern Shu Yao has carried through the Abyss for four centuries. Inside it flicker the people the Script killed off the page: villains who had served their purpose, inconvenient rivals, girls who died so a hero could grieve. One of its lights was a disciple of Cloudpeak who did not raise a sword. Its pale glow also shows where dust has been disturbed, which ghosts find useful.",
    from: 8,
    art: { category: "story", id: "ch8_b3" },
  },

  // ── Chapter IX ────────────────────────────────────────────────────────────
  {
    id: "jiang_wuya",
    name: "Jiang Wuya",
    aliases: ["Saint-Son"],
    kind: "person",
    title: "Saint-Son of the Tribunal",
    text:
      "Patriarch Cang’s grandson and the Upper Tribunal’s Saint-Son: flawless cultivation, flawless manners, and a flawless destiny that ends with him slaying the demon of Cloudpeak before all the heavens. His grandfather made sure he never read a line of the Script, so he believes every word he says about justice. Shen Yi was written as his bride.",
    from: 9,
    art: { category: "story", id: "ch9_b5" },
  },
  {
    id: "founding_form",
    name: "Founding Form",
    kind: "lore",
    title: "The Citadel’s sword art",
    text:
      "The sword art every child in the Citadel is told the Patriarch invented. Its seventh stance was never finished: there is a gap in it that every master has learned to step over without looking down. {name} watched it once and knew exactly where the gap was.",
    from: 9,
    later: [
      {
        from: 10,
        text:
          "The sword art every child in the Citadel is told the Patriarch invented. {name} taught it, ten thousand years ago, to a boy with ink on his fingers, and never finished the seventh stance. There is still a gap in it the shape of that night, and {name} knows exactly where.",
      },
    ],
  },
  {
    id: "jade_hall",
    name: "Jade Hall",
    kind: "place",
    title: "Hall of the Upper Court",
    text:
      "The great hall of the Citadel, where Empress Hua Qing receives and the Upper Tribunal holds its duels before all the heavens. Its lanterns are old and steady, and flicker only when two women who hate each other share a table.",
    from: 9,
  },
  {
    id: "verdict_hall",
    name: "Verdict Hall",
    kind: "place",
    title: "Where the Tribunal judges",
    text:
      "Where the Upper Tribunal sits in judgement: two hundred judges in white, and a dais the Patriarch comes down to only when a verdict matters. For three thousand years its sentences have gone down the Verdict Stair to the realms below. It convened to sentence the upstart of Cloudpeak.",
    from: 9,
  },
  {
    id: "hall_of_stopped_clocks",
    name: "hall of stopped clocks",
    kind: "place",
    title: "Patriarch Cang’s hall",
    text:
      "Patriarch Cang’s own hall in the Citadel, where every clock stands still and nobody in the Tribunal remembers them ticking. A man who has bought his years one at a time has his reasons to dislike the sound.",
    from: 9,
  },

  {
    id: "upper_tribunal",
    name: "Upper Tribunal",
    aliases: ["Tribunal"],
    kind: "faction",
    title: "The judges above the clouds",
    text:
      "The court of the floating Citadel that judges the sects below: two hundred judges in white under Patriarch Cang, and a Verdict Stair their sentences walk down. Its seal is on assassins’ contracts and in Gu Qingcheng’s cipher ledgers, beside the accidents someone paid for. It has never lost a case, and it keeps the receipts.",
    from: 4,
    later: [
      {
        from: 10,
        text:
          "The court of the floating Citadel that judged the sects below for the Script, paying for its accidents and planting its heroes. Patriarch Cang built it out of a bargain he made the night Cloudpeak burned, and kept it for ten thousand years. Its first ledger is in his hand, written the way {name} once taught children to hold a brush. It knelt in its own Verdict Hall.",
      },
    ],
  },
  {
    id: "song_heng",
    name: "Song Heng",
    kind: "person",
    title: "Xuan Ji’s husband",
    text:
      "A formation patriarch of the Emerald Bamboo Sanctuary who could not brew soup, and Matron Xuan Ji’s husband for a hundred and forty years. Three years ago the Righteous Alliance executed him for ‘demonic arrays’. His oldest arrays are written in a grammar {name} has seen before: the Script’s own.",
    from: 5,
  },
  {
    id: "bai_ke",
    name: "Bai Ke",
    kind: "person",
    title: "Bai Zhan’s brother",
    text:
      "Bai Zhan’s younger brother, who marched north with the Northern Iron Legion and starved with it at the Iron Gate ten years ago, in a siege of nineteen days. He left one letter. Bai Zhan has carried it ever since and could never read past its first line.",
    from: 4,
  },
  {
    id: "wen_jue",
    name: "Wen Jue",
    kind: "person",
    title: "Hua Qing’s first husband",
    text:
      "Empress Hua Qing’s first husband, a long time dead. She keeps his name the way she keeps her rings: out of sight, and never taken off.",
    from: 9,
  },

  // ── Chapter X ─────────────────────────────────────────────────────────────
  {
    id: "scribe",
    name: "Scribe of Ten Thousand Fates",
    aliases: ["Scribe"],
    kind: "person",
    title: "Author of the Script",
    text:
      "The author of the Heavenly Script and the hand behind every Correction, an avatar of the Heavenly Dao writing each era’s story at a desk beyond the sky. Ten thousand years ago {name} reached that desk and laid a hand on its pen. The Scribe turned his disciples against him in a single night and erased his name from history and from the Script itself. It wrote his rebirth, too.",
    from: 10,
    later: [
      {
        from: 12,
        text:
          "The author of the Heavenly Script and the hand behind every Correction. It has no face of its own and wears borrowed ones: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan and, longest of all, {name}’s. It gave every era a hero and every hero a villain, and believed a world without a story would not know what it was for. In the end it did not fall. It ran out of words.",
      },
    ],
  },
  {
    id: "echoes",
    name: "Echoes",
    aliases: ["Echo"],
    kind: "lore",
    title: "Heroes written again",
    text:
      "Heaven’s last sentence: every Son of Destiny written again from nothing, flawless and untouched by whatever was done to the originals. They appeared first as eight new constellations over the Starfall Court, each shaped like a young man with a sword. They have never met {name}, and hate him already.",
    from: 10,
    later: [
      {
        from: 11,
        text:
          "Every Son of Destiny written again from nothing, flawless and untouched by whatever was done to the originals. They came down at the mouth of the Crimson Eclipse with the armies their destinies conjured, each matched against the heroine once written for him; every one of those women had chosen another side. When seven had fallen, the eighth gathered the rest into the Hero of Ten Thousand Fates.",
      },
    ],
  },

  // ── Chapter XI ────────────────────────────────────────────────────────────
  {
    id: "hero_of_ten_thousand_fates",
    name: "Hero of Ten Thousand Fates",
    kind: "person",
    title: "The Script’s last sentence",
    text:
      "Every Son of Destiny in a single body, made from Jiang Wuya’s Echo and the broken destinies of the other seven: the Script’s last and finest sentence. It speaks with all their voices at once, and has one line: ‘The villain dies. It is written.’ {name} had heard that line before, in a burning hall, from children he had raised.",
    from: 11,
    art: { category: "story", id: "ch11_b5" },
  },
  {
    id: "immortal_monarchs",
    name: "Immortal Monarchs",
    aliases: ["Immortal Monarch"],
    kind: "lore",
    title: "Sovereigns of ages past",
    text:
      "The monarchs who held the immortal heavens in ages before this one, each the greatest power of an era. Matriarch Chi Yue has outlived three of them, largely out of spite. Their tombs drift in the wreckage beyond the sky, and some of their guards still refuse to open the doors.",
    from: 11,
  },

  // ── Chapter XII ───────────────────────────────────────────────────────────
  {
    id: "library_beyond_the_sky",
    name: "library beyond the sky",
    kind: "place",
    title: "Where every life is shelved",
    text:
      "What lies past the Crimson Eclipse once it opens all the way: no sky, no void and no stars, only shelves without walls or end, and the smell of ink. Every book on them is a life, written in the same patient hand. Deep among the oldest stands a row of small books bound in the blue cord Cloudpeak once used for its disciples’ first lessons.",
    from: 12,
  },
  {
    id: "pen_of_heaven",
    name: "Pen of Heaven",
    kind: "artifact",
    title: "The brush that writes fate",
    text:
      "The brush the Scribe wrote the Heavenly Script with: a plain thing of black bamboo, always wet. Ten thousand years ago {name}’s hand was on it for one heartbeat, and the Script burned Cloudpeak for it. What became of it is the end of the story, and the ending was his to write.",
    from: 12,
    art: { category: "story", id: "ch12_b6" },
  },
];
