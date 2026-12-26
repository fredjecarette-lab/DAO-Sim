// One venture per companion (41). Written in each companion's voice; see docs/STORY_BIBLE.md
// and her pack in src/data/companions/pack*.ts.

import type { PatronageVenture } from "../../types/patronage";

export const VENTURES: PatronageVenture[] = [
  // ---------------------------------------------------------------- Lin Yue
  {
    companionId: "linyue",
    name: "The Pressed-Lotus House of Healing",
    pitch:
      "“Senior Brother... may I ask for something? Not for me.” *She unfolds a sketch, soft from being carried too long.* “A house of healing at the foot of the mountain, where nobody is turned away and every patient's name is written down... I'd keep the bandages very tidy. I promise.”",
    tiers: [
      {
        title: "Six Cots and a Kettle",
        scene:
          "*She has scrubbed the floor herself, twice.* “Six cots, a kettle and forty jars. A woodcutter came in this morning with a split hand, and when I'd bound it he thanked me... by name.” *She takes your wrist to check a pulse that needs no checking.* “Yours is fast, Senior Brother. I've lost count. I'll have to start over.”",
        effects: { injuryReduce: 0.04 },
        effectText: "+4% shorter injuries",
      },
      {
        title: "The Herb-Walled Ward",
        scene:
          "A second ward now, walled with living herbs so the air itself is medicine. “I have four students. They call me Teacher Lin, and the first week I hid in the store-room every time they did.” *A small, firm nod.* “I don't hide any more.”",
        effects: { injuryReduce: 0.08 },
        effectText: "+8% shorter injuries",
      },
      {
        title: "The House That Remembers Names",
        scene:
          "The book by the door holds thousands of names now, each with a pressed lotus petal between the pages, and healers come from three provinces to train here. *She opens it to the very first line and shows you your own name, written in her careful hand.* “Every healer who trains here signs beneath it. You were my first patient. You just didn't know you were the one being healed.”",
        effects: { injuryReduce: 0.12 },
        effectText: "+12% shorter injuries",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "qiPill", n: 3 }, { kind: "herb", id: "lotus", n: 2 }],
      notes: [
        "“Senior Brother, the woodcutter came back with honey for the students. I put some in the parcel. Please don't share it with Su Tang.”",
        "“Forty-one names in the book this week. I wrote yours at the top of each page again, so it wouldn't feel lonely.”",
        "“The pills are counted twice. The third count was just for luck.”",
      ],
    },
    special: {
      name: "The First Name in the Book",
      text: "Her book of names, opened to the page where yours stands first.",
      effects: { huntHp: 0.05 },
      effectText: "+5% hunting health",
    },
  },

  // ---------------------------------------------------------------- Su Tang
  {
    companionId: "sutang",
    name: "The Doorstep Teahouse",
    pitch:
      "“Between you and me, the Azure Mist teahouse where somebody left me on the step is for sale, they say the owner's drowning in debt, and I'd pay the maids real wages and put a warm basket by the door and…” *The chatter stops dead.* “I want to buy it. Will you help me?”",
    tiers: [
      {
        title: "The Deed and a Crooked Sign",
        scene:
          "“I hung the sign myself; it's crooked, don't say anything. Three maids hired at double wages, and by lunch they'd told me who cheats at mahjong in the east wing and which elder waters his wine.” *She sets a cup in front of you.* “That's worth a hundred cups of tea, that is. You didn't hear it from me.”",
        effects: { gatherSpeed: 0.03 },
        effectText: "+3% gathering speed",
      },
      {
        title: "Terraces on the Hill",
        scene:
          "She has bought the tea terraces above the house, and the pickers sing while they work because she pays them by the basket and not by the hour. *She brings you the first flush in a chipped cup she refuses to replace.* “Between you and me, Little Mushroom cried when she tasted it. Don't tell her I told you.”",
        effects: { gatherSpeed: 0.06 },
        effectText: "+6% gathering speed",
      },
      {
        title: "The Basket by the Door",
        scene:
          "The basket by the door is lined with warm quilts, and last week someone left a baby girl in it. *Su Tang holds her in the crook of one arm, very still.* “I gave her my name. Su. Everyone in this house has a name. Nobody in my house is furniture.”",
        effects: { gatherSpeed: 0.09 },
        effectText: "+9% gathering speed",
      },
    ],
    returns: {
      goods: [{ kind: "dish", id: "still_heart_tea", n: 2 }, { kind: "stones", n: 150 }],
      notes: [
        "“Between you and me, the east-wing elder still waters his wine. I've put the proof under the tea. Don't drink the proof.”",
        "“A share of the takings, and the first flush. The pickers sang the whole way down the hill.”",
        "“Little Su can say ‘tea’ now. She says it to everything. Including the cat.”",
      ],
    },
    special: {
      name: "The Chipped Cup",
      text: "The cup she will not replace, set aside for no one but you.",
      effects: { tapQiMult: 0.05 },
      effectText: "+5% Qi per meditation",
    },
  },

  // ---------------------------------------------------------------- Ye Wan'er
  {
    companionId: "waner",
    name: "The Velvet Twin-Bottle Perfumery",
    pitch:
      "“My saint~ I've poisoned two suitors and never once sold anyone the cure. Think of the profit~” *She sets a stoppered vial on your desk.* “A perfumery where every scent has a twin: the one that kills and the one that saves. Fund it, and you'll always know which is which.”",
    tiers: [
      {
        title: "A Shop With Two Doors",
        scene:
          "“The ladies come in the front door for jasmine. Their physicians come in the back door for whatever their husbands slipped into the soup~” *She dabs a drop of something on your wrist and watches your face.* “Relax, my saint. That one's the cure. Probably.”",
        effects: { detox: 0.04 },
        effectText: "+4% faster detox",
      },
      {
        title: "The Garden of Pairs",
        scene:
          "Behind the shop she has planted a garden in pairs: nightshade beside its antidote, black orchid beside the root that undoes it. *She walks you down the rows, arm in yours, naming each like a cast list.* “Villain, hero. Villain, hero. Every play needs both~ The trick is choosing which one gets the last act.”",
        effects: { detox: 0.08 },
        effectText: "+8% faster detox",
      },
      {
        title: "Curtain Call at the Velvet Bottle",
        scene:
          "Every sect alchemist in the Nine Provinces buys her antidotes now, which means she has a front-row seat to every poisoning in the land, and she decides how each one ends. *She leans her chin on your shoulder, quieter than you've ever heard her.* “I've spent my whole life on the wrong side of the bottle. Turns out I like saving people. Don't you dare tell anyone.” *For once, she doesn't call you her saint.*",
        effects: { detox: 0.12 },
        effectText: "+12% faster detox",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "purifyPill", n: 1 }, { kind: "herb", id: "orchid", n: 3 }],
      notes: [
        "“A cure, my saint~ The other bottle stayed behind. I'm sentimental.”",
        "“A duchess bought both bottles today. I'm dying to know which one she uses.”",
        "“Nightshade sends its regards. So does its antidote. They're not speaking.”",
      ],
    },
    special: {
      name: "The Twin Vials",
      text: "Two stoppered vials on a velvet cord: one kills, one saves, and only you know which.",
      effects: { huntAttack: 0.05 },
      effectText: "+5% hunting attack",
    },
  },

  // ---------------------------------------------------------------- Su Qingxue
  {
    companionId: "qingxue",
    name: "The Frozen Well Sword Hall",
    pitch:
      "“Sect Master {surname}. I have three points. First: the border villages still burn. Second: their children are found the way I was found. Third: someone should hand them a sword before anyone hands them a creed.” *She does not look away.* “I am asking you to fund a hall. I do not ask twice.”",
    tiers: [
      {
        title: "A Hall Beside a Well",
        scene:
          "Twelve students, a practice yard, and a well at its centre with the lid taken off and hung on the wall. *She sees you looking.* “So that no child here ever has to hide under one.” *A pause, then, quietly:* “Thank you, Sect Master.”",
        effects: { powerMult: 0.03 },
        effectText: "+3% combat power",
      },
      {
        title: "Frost Forms at Dawn",
        scene:
          "Forty students run frost forms at dawn now, and they ask her questions after every lesson. “First: they question everything. Second: that includes me. Third…” *She stops, and something in her face eases.* “Third, I find I do not mind it.”",
        effects: { powerMult: 0.06 },
        effectText: "+6% combat power",
      },
      {
        title: "The Saintess Who Teaches Questions",
        scene:
          "The Alliance sent inspectors to the hall; her students answered every question politely and asked twice as many back, and the inspectors left without a verdict. *That evening she stands beside you at the open well and, for the first time, says your name without your title.* She does not explain it. She does not take it back, either.",
        effects: { powerMult: 0.09 },
        effectText: "+9% combat power",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "cold_iron", n: 6 }, { kind: "scroll", id: "shieldTalisman", n: 1 }],
      notes: [
        "“First: the students forged these themselves. Second: badly. Third: they insisted.”",
        "“A child asked why the lid hangs on the wall. I told her. She has not hidden since.”",
        "“The well is clear this month. I thought you should know.”",
      ],
    },
    special: {
      name: "The Lid of the Frozen Well",
      text: "The lid from the hall's well, carved with every student's name and one more: yours.",
      effects: { huntDefense: 0.05 },
      effectText: "+5% hunting defence",
    },
  },

  // ---------------------------------------------------------------- Shen Lian
  {
    companionId: "shenlian",
    name: "The Nine-Phoenix Academy",
    pitch:
      "“Child, the elders burned my master's notes. I remember every line.” *She taps her temple, then your chest, and lets her finger linger.* “Build me an academy where students argue back and nobody calls a two-person furnace indecent, and I'll fill your sect with pills.”",
    tiers: [
      {
        title: "One Furnace, Banked Perfectly",
        scene:
          "One furnace, five students, a blackboard covered in her quick, scandalous handwriting. “The skinny one told me I was wrong about lotus temperatures. I nearly kissed her.” *She smirks.* “I gave her extra homework instead. She'll find that much worse.”",
        effects: { craftSpeed: 0.03 },
        effectText: "+3% crafting speed",
      },
      {
        title: "The Hall of Arguments",
        scene:
          "She has rewritten her master's notes from memory, and the lecture hall rings with students shouting about circulation. “I even invited Gu Wen to give one lecture. He was right about the rules again. I let him live.” *She presses two fingers to your neck.* “You're tense, little Sovereign. Open your meridians. That's an order from your teacher.”",
        effects: { craftSpeed: 0.06 },
        effectText: "+6% crafting speed",
      },
      {
        title: "The Name Over the Gate",
        scene:
          "Grandmaster Ling Su's name is carved over the gate, and three Bamboo Sanctuary disciples arrived this week asking to transfer. *She reads their letters aloud to you beside the banked furnace, delighted.* “They don't call it indecent any more. They call it 'advanced'.” *Her voice softens.* “She'd have liked you, child. She liked anyone who made the elders sweat.”",
        effects: { craftSpeed: 0.09 },
        effectText: "+9% crafting speed",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "qiPill", n: 2 }, { kind: "pill", id: "meridianPill", n: 1 }, { kind: "insight", n: 1, chance: 0.1 }],
      notes: [
        "“The skinny one brewed these. Taste one and tell me she isn't brilliant. Then don't tell her.”",
        "“Another letter from the Sanctuary asking for my notes. I sent them a copy of my handwriting and nothing else.”",
        "“Your meridians were tense when you last visited, child. I've enclosed homework.”",
      ],
    },
    special: {
      name: "Ling Su’s Annotated Notes",
      text: "Her master's notes rewritten from memory, with your margins left blank on purpose.",
      effects: { skillXp: 0.05 },
      effectText: "+5% skill XP",
    },
  },

  // ---------------------------------------------------------------- Bai Ruoxi
  {
    companionId: "ruoxi",
    name: "The Open Rematch Ring",
    pitch:
      "“An arena. No clan seats. No elders deciding who is worthy.” *She folds her arms.* “Anyone climbs in. Anyone gets a rematch. No art is given away. Fund it.”",
    tiers: [
      {
        title: "A Ring of Packed Snow",
        scene:
          "“Sixteen challengers. Fifteen losses. One draw.” *She points with her chin at a farm girl nursing her wrist by the rope.* “Good wrists. Bad footwork. Rematch on the fourth day.”",
        effects: { huntAttack: 0.04 },
        effectText: "+4% hunting attack",
      },
      {
        title: "Stands for Three Hundred",
        scene:
          "Qin Shuang came. Three hundred people watched their sixteenth bout end the way the fifteenth on the frozen river had: with neither of them willing to call it. “The crowd was loud. I didn't hate it.” *She glances at you.* “You watched every exchange. Count them.” *You tell her: forty-seven.* “...Correct.”",
        effects: { huntAttack: 0.08 },
        effectText: "+8% hunting attack",
      },
      {
        title: "The Ring Without Heirs",
        scene:
          "The ring is the seat of a duellists' guild now, and the rule carved over its gate is hers: Every art is earned. *She finds you after the last bout, still breathing hard.* “You were right to build this.” *A beat.* “That was a compliment. Don't make me repeat it.”",
        effects: { powerMult: 0.09 },
        effectText: "+9% combat power",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "beast_hide", n: 6 }, { kind: "pill", id: "furyPill", n: 1 }],
      notes: [
        "“Farm girl won her rematch. Footwork's still bad. Wrists carried it.”",
        "“Forty-seven bouts this week. You'd have counted them right.”",
        "“The ring needs nothing. Sent this anyway.”",
      ],
    },
    special: {
      name: "The Forty-Seventh Exchange",
      text: "A token cut from the first rope of the ring, knotted forty-seven times.",
      effects: { huntDefense: 0.05 },
      effectText: "+5% hunting defence",
    },
  },

  // ---------------------------------------------------------------- Ming Yue
  {
    companionId: "mingyue",
    name: "The Unsent Songs Opera House",
    pitch:
      "“Darling, every song I ever wrote for someone, I never sang to them.” *A slow, lazy strum.* “Give me a stage and a troupe, and I'll sing them all, one night at a time, until the whole Gorge knows the tune.”",
    tiers: [
      {
        title: "A Barge and Four Players",
        scene:
          "She has bought an old pleasure barge, the very kind she was sold onto at nine, and stripped it down to a stage. “The first night I sang the song I wrote back then. Nobody clapped for a long time.” *Her eyes close.* “Then everyone did. You were the low C in the back, darling. I heard you.”",
        effects: { heartWard: 0.04 },
        effectText: "+4% Heart Demon ward",
      },
      {
        title: "The Troupe of Perfect Pitch",
        scene:
          "Her troupe is twelve girls from the river boats, and every one of them can hear a lie as a sour note. “Liu Qing sat in the front row at the premiere. She cried, darling, though she'll tell you it was the orchid perfume.” *A long, contented hum.* “I'll let her tell it her way.”",
        effects: { heartWard: 0.08 },
        effectText: "+8% Heart Demon ward",
      },
      {
        title: "Opening Night on the Crimson River",
        scene:
          "The Unsent Songs Opera House rises over the river now, and sects send their troubled disciples to hear her play the qi out of their deviations. *On the last night of the season she plays one song only for you: a single deep note, then something enormous beneath it.* “I still can't find the bottom of you, darling. I've decided I don't want to.”",
        effects: { heartWard: 0.12 },
        effectText: "+12% Heart Demon ward",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "clarityPill", n: 1 }, { kind: "stones", n: 150 }],
      notes: [
        "“Darling, a whole house hummed your low C tonight. They didn't know whose it was. I did.”",
        "“The troupe wrote you a song. It's terribly sentimental. I made them keep it.”",
        "“Box office, darling, minus the flowers I bought myself on your behalf.”",
      ],
    },
    special: {
      name: "The Low C",
      text: "A single bronze tuning bell that sounds the note she hears in you.",
      effects: { meditationXp: 0.06 },
      effectText: "+6% meditation XP",
    },
  },

  // ---------------------------------------------------------------- Hua Qian
  {
    companionId: "huaqian",
    name: "The House of Names",
    pitch:
      "“Pavilion buys children. Numbers, not names.” *She sets a purse on the table. It is not enough, and she knows it.* “Buy them out. I'll teach knives. And names.”",
    tiers: [
      {
        title: "Seven Contracts Burned",
        scene:
          "“Seven bought. Seven burned.” *She watches the ash curl.* “They chose names. One chose 'Tea'.” *A flat look at you.* “Your fault.”",
        effects: { huntAttack: 0.04 },
        effectText: "+4% hunting attack",
      },
      {
        title: "A Roof Under the Moon",
        scene:
          "A training hall on the rooftops, open to the full moon, with oiled blades on every wall. “They're good. Better than I was.” *She leans her shoulder against yours and doesn't move it.* “Stay. Watch them.”",
        effects: { huntAttack: 0.08 },
        effectText: "+8% hunting attack",
      },
      {
        title: "The Pavilion Runs Out of Children",
        scene:
          "The Blood-Lotus Pavilion can no longer buy a child anywhere in the Gorge; the House of Names outbids it every time, and the brokers have started bringing the children to her door. *She finds you on the roof that night.* “I used to count attempts.” *Very close, very quiet.* “I stopped.”",
        effects: { huntAttack: 0.12 },
        effectText: "+12% hunting attack",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "mistfox_fang", n: 4 }, { kind: "scroll", id: "nightVeilTalisman", n: 1 }],
      notes: [
        "“Tea threw her first knife. Missed. Laughed.”",
        "“Two more names. One chose yours. Told her no.”",
        "“Roof's quiet. Good quiet.”",
      ],
    },
    special: {
      name: "A Knife Named Tea",
      text: "The first knife the girl called Tea ever threw, sent to you with its edge still honest.",
      effects: { huntSpoils: 0.06 },
      effectText: "+6% hunting spoils",
    },
  },

  // ---------------------------------------------------------------- Xie Wuyou
  {
    companionId: "xiewuyou",
    name: "The Archive of Uncounted Stones",
    pitch:
      "“My lord, I once burned the greatest archive in the empire, so that Heaven's favourites would have no record to be proud of.” *He smiles, at precisely the wrong moment.* “Allow me to build a better one: a public archive, where the record belongs to the people who paid for it.”",
    tiers: [
      {
        title: "The First Shelf",
        scene:
          "The first shelf holds the records nobody kept: clerks, village magistrates, soldiers who died in passes no one named. “The Annals of Ash say: a game is won by the stones nobody thought to count.” *He straightens a scroll by a hair's breadth.* “I am counting them, my lord.”",
        effects: { skillXp: 0.03 },
        effectText: "+3% skill XP",
      },
      {
        title: "Readers at Every Table",
        scene:
          "Young scholars crowd the reading room, arguing over primary sources until the lamps gutter. *You notice he has taken the chair with its back to the door. He notices you noticing.* “Only when you are in the room, my lord.” *The fan opens, hiding the rest of his expression.*",
        effects: { skillXp: 0.06 },
        effectText: "+6% skill XP",
      },
      {
        title: "The Ledger Open to All",
        scene:
          "The Archive has copies in four cities now, and no court can burn them all. *He shows you a small reading room with low tables.* “I named it for my son. He liked to hide under tables. Now the children who hide under these ones are reading.” *The fan snaps shut, and the whole hall goes quiet out of habit.* “That, my lord, was the sound of a scheme completing.”",
        effects: { skillXp: 0.09 },
        effectText: "+9% skill XP",
      },
    ],
    returns: {
      goods: [{ kind: "insight", n: 1, chance: 0.15 }, { kind: "resource", id: "spirit_ink", n: 4 }],
      notes: [
        "“My lord, a magistrate tried to borrow a ledger and return a different one. He is now a footnote.”",
        "“The children have learned to read upside down from under the tables. I count this as a victory.”",
        "“A record of the week, my lord. You appear in it twice. Both flattering, regrettably.”",
      ],
    },
    special: {
      name: "The Uncounted Stone",
      text: "A plain weiqi stone kept in the Archive's first drawer: the one nobody thought to count.",
      effects: { qiMult: 0.04 },
      effectText: "+4% idle Qi",
    },
  },

  // ---------------------------------------------------------------- Chi Lian
  {
    companionId: "chilian",
    name: "The Six Treaties Bathhouse",
    pitch:
      "“Boy, my six neighbours sign treaties much faster when they're up to their chins in hot water.” *She lounges back in the steam and does not look away.* “Build me a bathhouse grand enough for six sects and one Sovereign. Call it a gift between courts. Whose court is giving to whom, we can argue about later.”",
    tiers: [
      {
        title: "Six Pools for Six Sects",
        scene:
          "“They came, they soaked, they signed. The Iron Gourd elder fell asleep halfway through the treaty, so I let him sign it wet.” *She flicks warm spring water at your face.* “Ha. You blinked. That's one to me.”",
        effects: { tapQiMult: 0.03 },
        effectText: "+3% Qi per meditation",
      },
      {
        title: "The Lantern Terraces",
        scene:
          "Lanterns hang over every terrace of the springs, and the Gorge has started holding its festivals here instead of in the sects' cold halls. *She sits beside you on the warm stone, rather closer than any contest requires.* “Three centuries I've been bored, boy. Tonight I'm not. I haven't decided whether to forgive you.”",
        effects: { tapQiMult: 0.06 },
        effectText: "+6% Qi per meditation",
      },
      {
        title: "The Spring Nobody Owns",
        scene:
          "She has opened the deepest spring to anyone who walks up the gorge, and the six sects who once circled her domain now send their elders to soak and make peace. “For three hundred years I made everything come to me. Tonight I opened the gate and let them come on their own.” *She meets your eyes through the steam, and for once neither of you looks away.* “Call it a draw, boy. Don't get used to it.”",
        effects: { tapQiMult: 0.09 },
        effectText: "+9% Qi per meditation",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 250 }, { kind: "herb", id: "lotus", n: 3 }],
      notes: [
        "“Boy, the Iron Gourd elder fell asleep in the water again. I charged him for the nap.”",
        "“Your share of the soaking fees. I counted it myself. Count it again; I like to be doubted.”",
        "“Seven treaties this month. You missed every one. That's one to me.”",
      ],
    },
    special: {
      name: "The Draw",
      text: "A river pebble with two scratches on it: hers and yours, level.",
      effects: { powerMult: 0.04 },
      effectText: "+4% combat power",
    },
  },

  // ---------------------------------------------------------------- Gu Qingcheng
  {
    companionId: "qingcheng",
    name: "The Phoenix Sleeve Counting-House",
    pitch:
      "“Sect Master, a proposal, on terms.” *She lays a contract on the table, already signed on her side.* “A counting-house that lends to anyone buying back their own contract, at interest no court could match. Your stones are the principal. My handwriting is the collateral.”",
    tiers: [
      {
        title: "The First Ledger in Red Silk",
        scene:
          "Twelve loans in the first month; a courtesan, two indentured clerks and a former concubine have bought their own freedom. “Repaid in full, and early.” *She closes the red-silk ledger with a soft, satisfied click.* “It turns out freedom makes excellent borrowers.”",
        effects: { qiMult: 0.03 },
        effectText: "+3% Qi while idle",
      },
      {
        title: "Branches in Three Cities",
        scene:
          "Branches in the Metropolis, the Gorge and the Qingyun Border Market, every one of them profitable. *She slides a document across to you.* “I've written you in as a partner, my lord. Silent. Permanent.” *Her hand covers yours before you can turn the page.* “Read the clause on page nine. No. Slowly.”",
        effects: { qiMult: 0.06 },
        effectText: "+6% Qi while idle",
      },
      {
        title: "No One Is Owned Here",
        scene:
          "Every contract the counting-house has ever bought back is burned in a single bonfire at its doors, and half the Metropolis comes to watch. *She hands you a slip of paper in her own exquisite handwriting: Paid in full: one Gu Qingcheng, to herself.* “I've reserved exactly one line of credit, my lord. Unlimited. In your name.” *A smile like a sealed bargain.* “The terms are mine to set. I expect you to rewrite them.”",
        effects: { qiMult: 0.09 },
        effectText: "+9% Qi while idle",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 500 }],
      notes: [
        "“Interest, Sect Master. Paid early, as freedom tends to.”",
        "“A former concubine repaid her loan today and asked to meet her partner. I said you were silent. She said, ‘How romantic.’”",
        "“Your dividend. The clause on page nine remains in force.”",
      ],
    },
    special: {
      name: "The Unlimited Line of Credit",
      text: "A slip in her exquisite hand: one line of credit, unlimited, in your name.",
      effects: { doubleDrop: 0.03 },
      effectText: "+3% double finds",
    },
  },

  // ---------------------------------------------------------------- Zhao Linyu
  {
    companionId: "zhaolinyu",
    name: "The Honest Scale Appraisal Hall",
    pitch:
      "“Noted: for twenty years my father's vault leaked treasures to lucky boys at a tenth of their worth. Let's call it a structural flaw.” *Click.* “An appraisal hall that trains eyes good enough that nothing leaves the Metropolis underpriced again. You fund it; I pay dividends in competence.”",
    tiers: [
      {
        title: "Six Apprentices and a Loupe",
        scene:
          "“Six apprentices. Four have good eyes. Two have good mouths, so I'll make them auctioneers.” *Click.* “Projected return: excellent. Your share of the credit: let's call it generous.”",
        effects: { doubleDrop: 0.02 },
        effectText: "+2% double-drop chance",
      },
      {
        title: "The Second Look Rule",
        scene:
          "Every lot now passes two appraisers who never see each other's notes, and in a single month they caught three treasures priced as junk. *She sets the abacus down.* “Father would have liked this. He'd have hated the cost.” *Shorter, quieter.* “He'd have liked it.”",
        effects: { doubleDrop: 0.04 },
        effectText: "+4% double-drop chance",
      },
      {
        title: "Nothing Leaves Cheap",
        scene:
          "The Hall's seal is the Metropolis standard now; merchants from four provinces will not buy a treasure without it. *She sits with you on the auction-house roof, the abacus left downstairs for once.* “I've priced everything in this city. I never priced you.” *She stops counting.* “I'm not going to.”",
        effects: { doubleDrop: 0.06 },
        effectText: "+6% double-drop chance",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 300 }, { kind: "gear", n: 1, chance: 0.06 }],
      notes: [
        "“Noted: a lot priced as junk turned out to be yours. I've returned it. You're welcome.”",
        "“Dividends in competence, and also in stones. Let's call it a good month.”",
        "“The apprentices with good mouths sold out the auction. The ones with good eyes are insufferable about it.”",
      ],
    },
    special: {
      name: "The Unpriced Seal",
      text: "The Hall's seal, cut once with no price beneath it. She says it is the only one.",
      effects: { huntSpoils: 0.06 },
      effectText: "+6% hunting spoils",
    },
  },

  // ---------------------------------------------------------------- Liu Qing
  {
    companionId: "liuqing",
    name: "The Lantern-Line Trading House",
    pitch:
      "“Shall we say a little house, a long table, and a lantern in every port that tells me what's worth catching and who's paying for it?” *A soft hum.* “You'd be my only patron, my dear. Everyone else would merely be a customer.”",
    tiers: [
      {
        title: "A Lantern in Three Windows",
        scene:
          "Three ports, three lanterns, and the hunters who see them know exactly which pelts, cores and fangs fetch the best price this week. “Beast cores, spirit pelts, a minor lord's indiscretion: everything sells better when you know who's buying.” *She hums.* “And I always know, patron.”",
        effects: { huntSpoils: 0.04 },
        effectText: "+4% hunting spoils",
      },
      {
        title: "The Long Table",
        scene:
          "The trading house's long table seats forty, and every guest leaves having said one thing more than they meant to. “Ming Yue played at the opening and stole half the room's attention, which is precisely why I invited her.” *She tops up your cup.* “Shall we say I like the people I love to be the most interesting thing in the room? You included, my dear.”",
        effects: { huntSpoils: 0.08 },
        effectText: "+8% hunting spoils",
      },
      {
        title: "Every Port Lit",
        scene:
          "There is a Lantern-Line light in every port of the Nine Provinces, and half the trade in the realm moves on what she whispers. *In the hour after the last guest leaves, she pours you a cup of plain water and sits, sober, across from you.* “Here's a secret, and it's free: I was never for sale to you. Not once.” *A soft hum.* “Make of that what you like.”",
        effects: { huntSpoils: 0.12 },
        effectText: "+12% hunting spoils",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 300 }, { kind: "resource", id: "beast_core", n: 2 }],
      notes: [
        "“Your share, my dear, and a lord's secret I have decided not to sell. Consider it a gift.”",
        "“The lantern in the eastern port says cores are dear this week. So I've sent you some.”",
        "“The long table missed you. So, shall we say, did its hostess?”",
      ],
    },
    special: {
      name: "A Cup of Plain Water",
      text: "The cup she poured you after the last guest left: the only thing on her table never for sale.",
      effects: { heartWard: 0.08 },
      effectText: "+8% Heart Demon ward",
    },
  },

  // ---------------------------------------------------------------- Lu Chen
  {
    companionId: "luchen",
    name: "The Wandering Master’s Hall",
    pitch:
      "“Big Brother {surname}! Master always said a sword-errant needs three things: a road, a bowl, and somewhere to sleep that doesn't ask questions! I want to build that place, for everyone like him!” *He bows so low his topknot nearly hits the table.* “Please!”",
    tiers: [
      {
        title: "A Hall With an Open Door",
        scene:
          "The hall has no lock on its door; on the first night two wandering swordsmen and four stray dogs came in out of the rain. “Master always said a locked door is a question! This one doesn't ask any!” *He salutes you, then the dogs, then the door.*",
        effects: { huntDefense: 0.04 },
        effectText: "+4% hunting defence",
      },
      {
        title: "Bowls for the Road",
        scene:
          "Now there is a kitchen, a rack of spare swords, and a board of villages that need protecting; errants leave with a full bowl and a name to look after. “Nobody here fights bandits for money, Big Brother! Well. Sometimes the villages pay in dumplings.” *He grins, utterly sincere.* “Master would say that's the best pay there is!”",
        effects: { huntDefense: 0.08 },
        effectText: "+8% hunting defence",
      },
      {
        title: "The Errant's Oath Wall",
        scene:
          "Errants come from every province to carve their names on the oath wall: protect those who cannot protect themselves. His master's name is at the top; yours is next, because he refused to carve it anywhere else. “Master always said a hero is someone who stays.” *He doesn't salute this time. He just hugs you, hard.* “You stayed, Big Brother.”",
        effects: { huntHp: 0.12 },
        effectText: "+12% hunting health",
      },
    ],
    returns: {
      goods: [{ kind: "dish", id: "roast_game", n: 3 }, { kind: "scroll", id: "huntersMark", n: 1 }],
      notes: [
        "“Big Brother! A village paid us in dumplings again! I sent the best ones!”",
        "“The dogs have learned the oath! Well, they sit when we say it. Master would count that!”",
        "“Two errants came in from the rain tonight. I gave them your bowl. I hope that's all right!”",
      ],
    },
    special: {
      name: "The Second Name on the Wall",
      text: "His master's name, and beneath it yours, carved deep enough to outlast them both.",
      effects: { huntAttack: 0.05 },
      effectText: "+5% hunting attack",
    },
  },

  // ---------------------------------------------------------------- Han Feng
  {
    companionId: "hanfeng",
    name: "The Thirty-One Cups",
    pitch:
      "*Tap, tap* on the wine gourd. “Sect Master. There's a lot of old soldiers out there drinking alone. Thought I'd give 'em a place to drink together, and a yard to hit things in.” *He scratches his jaw.* “Costs money, that. Heh.”",
    tiers: [
      {
        title: "A Bar and Thirty-One Cups",
        scene:
          "A long bar, a roaring stove, and thirty-one cups on a high shelf that nobody drinks from. “A full belly holds the line, kid… Sect Master.” *He pours you sorghum.* “Old habits. Heh.”",
        effects: { huntHp: 0.04 },
        effectText: "+4% hunting health",
      },
      {
        title: "The Tempering Yard",
        scene:
          "Out back there's a yard where grey-haired guardsmen spar, and the young ones line up to learn how to take a hit and stay standing. *He shows you a recruit's bruised forearm with real pride.* “Three days ago he flinched. Today he laughed. That's the whole art, right there.”",
        effects: { huntHp: 0.08 },
        effectText: "+8% hunting health",
      },
      {
        title: "The Commander's Table",
        scene:
          "The Thirty-One Cups has branches by every old garrison road, and in each one a table is reserved for you. *Tap, tap.* “Thirty-two cups on the shelf now, Commander. One's yours.” *He clinks his gourd against your cup.* “Don't you make me fill it early.”",
        effects: { huntHp: 0.12 },
        effectText: "+12% hunting health",
      },
    ],
    returns: {
      goods: [{ kind: "dish", id: "roast_game", n: 2 }, { kind: "pill", id: "bastionPill", n: 1 }],
      notes: [
        "“Recruit laughed when he took a hit today. That's the whole art, Commander. Heh.”",
        "“Old Sergeant Ma asked after you. Told him you're well. You are, aren't you?”",
        "“Your cup's still dry. Keep it that way.”",
      ],
    },
    special: {
      name: "The Thirty-Second Cup",
      text: "A cup on the high shelf of every Thirty-One Cups, kept dry and kept for you.",
      effects: { injuryReduce: 0.08 },
      effectText: "+8% shorter injuries",
    },
  },

  // ---------------------------------------------------------------- Yun Xi
  {
    companionId: "yunxi",
    name: "The Still-Water Lotus Spring",
    pitch:
      "“A guardian rarely asks for anything, Sect Master; it is rather the point of being one.” *Mist curls around her sleeves.* “Azure Mist's lotus spring was drained some years ago, on the advice of a bad ring. I should like it to bloom again, and I find I should like it to be your gift, from your court to mine.”",
    tiers: [
      {
        title: "The Spring Refilled",
        scene:
          "The water has come back, clear and cold, and Little Yue walked all the way from Cloudpeak to see it. “You asked me once what I wanted. I have been thinking about it for a month.” *She trails her fingers in the spring.* “It begins, it seems, with water.”",
        effects: { meditationXp: 0.04 },
        effectText: "+4% meditation XP",
      },
      {
        title: "Lotus in Bloom",
        scene:
          "Lotuses crowd the spring and a meditation pavilion stands over the water, its doors open to the valley. *She sits beside you at dawn, unhurried.* “The mist is thinner this morning. I suspect it is because I am no longer holding it quite so tightly.”",
        effects: { meditationXp: 0.08 },
        effectText: "+8% meditation XP",
      },
      {
        title: "The Valley That Breathes",
        scene:
          "Cultivators from every province come to meditate on the still water now, and the valley breathes easier than it has in a century. *She takes your hand as though it were the most natural thing in a hundred and twenty years.* “I know what I want, Sect Master. I am in no hurry.” *A faint, certain smile.* “I do not think you are either.”",
        effects: { meditationXp: 0.12 },
        effectText: "+12% meditation XP",
      },
    ],
    returns: {
      goods: [{ kind: "herb", id: "lotus", n: 4 }, { kind: "seed", id: "lotus", n: 1 }],
      notes: [
        "“The lotuses opened before dawn today. I did not hurry them. I find I am learning.”",
        "“Little Yue walked up again to see the spring. She asked after you before she asked after me.”",
        "“A seed from the still water, Sect Master. Plant it somewhere you sit often.”",
      ],
    },
    special: {
      name: "A Lotus from the Still Water",
      text: "One lotus that never closes, floating in a bowl of the spring's water.",
      effects: { qiMult: 0.04 },
      effectText: "+4% idle Qi",
    },
  },

  // ---------------------------------------------------------------- Bai Zhan
  {
    companionId: "baizhan",
    name: "The Seven Passes Caravan Company",
    pitch:
      "*A nod first; words second.* “Captain. The roads between here and the Metropolis eat caravans. I want to build a company that guards them right. Pays its men. Brings them home.”",
    tiers: [
      {
        title: "Three Wagons, One Spear",
        scene:
          "“Road's long. First run: no losses.” *He polishes the gilded spearhead and counts the nicks under his breath.* “No new ones, either.”",
        effects: { gatherSpeed: 0.03 },
        effectText: "+3% gathering speed",
      },
      {
        title: "Waystations on Seven Passes",
        scene:
          "There is a waystation on every pass now, with a fire, a stable and a spare wheel, and the herb-pickers and woodcutters travel in the company's shadow. *He tells you one nick's story, as he does every night.* “Bandit pass, winter. Kept the girl alive. That's the only part that matters.”",
        effects: { gatherSpeed: 0.06 },
        effectText: "+6% gathering speed",
      },
      {
        title: "The Company That Comes Home",
        scene:
          "The Seven Passes banner flies on every trade road in the south, and its riders are the only escorts no bandit will touch. Over the depot gate he has carved four words: Everyone comes home. *He nods first, as always.* “Brother.”",
        effects: { gatherSpeed: 0.09 },
        effectText: "+9% gathering speed",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "copper_ore", n: 8 }, { kind: "resource", id: "spirit_bamboo", n: 8 }, { kind: "stones", n: 100 }],
      notes: [
        "“Run's done. Everyone home.”",
        "“Bandit pass, quiet. Left them a note. Didn't need a second.”",
        "“Share of the haul, Brother.”",
      ],
    },
    special: {
      name: "The Spearhead’s Last Nick",
      text: "A shard filed from the gilded spear: the one nick he got guarding your caravan.",
      effects: { huntDefense: 0.05 },
      effectText: "+5% hunting defence",
    },
  },

  // ---------------------------------------------------------------- Feng Zhi
  {
    companionId: "fengzhi",
    name: "The Third Daughter’s Harbour",
    pitch:
      "“It is decreed…” *she taps her jade seal against her lips* “…that the Metropolis shall have a harbour deep enough to embarrass both our brothers. We would accept your stones as a gift between courts. I would accept them as a move on the board.”",
    tiers: [
      {
        title: "The First Pier",
        scene:
          "One pier, and forty ships asked for berths before the stone had dried. “Our brothers have written to ask how it was done. We have not answered.” *She smiles behind her seal.* “Silence is a tariff, too.”",
        effects: { doubleDrop: 0.02 },
        effectText: "+2% double-drop chance",
      },
      {
        title: "The Lighthouse of Seals",
        scene:
          "A lighthouse now crowns the breakwater, and she plays weiqi at its top every dusk with whoever is clever enough to climb the stairs. *She studies your last stone for a long time.* “You play the edge too well. I would like to know where you learned.” *A pause.* “No. Don't tell me. I prefer the game.”",
        effects: { doubleDrop: 0.04 },
        effectText: "+4% double-drop chance",
      },
      {
        title: "Third Daughter's Harbour",
        scene:
          "The harbour carries half the sea trade of the south, and both her brothers' fleets pay her berthing fees. She has named it, at last, for herself: the third daughter they exiled. *On the lighthouse roof, the seal goes still against her lips.* “I named it for the girl they sent away. I wanted you to be the first to sail into it with me.”",
        effects: { doubleDrop: 0.06 },
        effectText: "+6% double-drop chance",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 250 }, { kind: "resource", id: "river_pearl", n: 1 }],
      notes: [
        "“It is decreed that our partner shall receive a share of the berthing fees. We were generous. Don't tell our brothers.”",
        "“A fleet captain tried to dock without paying. He is now very good at weiqi; he had a great deal of time to practise.”",
        "“Pearls from the breakwater. We counted. I didn't; I just liked them.”",
      ],
    },
    special: {
      name: "First Passage",
      text: "Her own seal on a pass that opens every berth in the harbour, dated the day you sailed in together.",
      effects: { breakBonus: 2 },
      effectText: "+2% breakthrough chance",
    },
  },

  // ---------------------------------------------------------------- Yao Ling
  {
    companionId: "yaoling",
    name: "The Living Root Garden",
    pitch:
      "“Sunlight! Mm-hm! I want a garden where nobody pulls anything up by the roots: you take a leaf, you say thank you, it grows back!” *She bounces on her bare toes.* “When I was a sprout, people picked my brothers and sisters by the basket. Help me make a place where the basket asks first?”",
    tiers: [
      {
        title: "Twelve Leaves of Thanks",
        scene:
          "Twelve beds, each with a little sign: Take a leaf, leave the root, say thank you. “Mm-hm! Twelve leaves picked, twelve thank-yous! One boy said it to a rock by mistake.” *She pats the rock kindly.* “It's fine. Rocks like being thanked too.”",
        effects: { gatherSpeed: 0.03 },
        effectText: "+3% gathering speed",
      },
      {
        title: "Xiu Yin's Array Fence",
        scene:
          "Xiu Yin has drawn an array around the garden so the soil stays warm all winter. “She said it was 'efficient'. I think it's lovely. She went very red.” *She hums, thoughtfully.* “Plants do that too, you know, Sunlight, when the sun gets strong.”",
        effects: { gatherSpeed: 0.06 },
        effectText: "+6% gathering speed",
      },
      {
        title: "The Garden That Says Thank You",
        scene:
          "Herbalists from three provinces come to learn the root-sparing ways, and the old cliffs where she sprouted are green again. *She drags you to the gate to show you the new board.* Someone has painted on it: Yao Ling, Head Gardener. “Not 'spirit herb'. Not 'ingredient'.” *Her voice wobbles, bright and three hundred years old.* “A person, Sunlight. Look.”",
        effects: { gatherSpeed: 0.09 },
        effectText: "+9% gathering speed",
      },
    ],
    returns: {
      goods: [{ kind: "herb", id: "orchid", n: 4 }, { kind: "seed", id: "ginseng", n: 1 }, { kind: "resource", id: "dew_grass", n: 4 }],
      notes: [
        "“Mm-hm! Every leaf in this parcel said thank you before it left!”",
        "“The boy who thanked the rock came back. He brought it flowers!”",
        "“A ginseng seed, Sunlight. It's very small and very brave. Be gentle.”",
      ],
    },
    special: {
      name: "A Leaf That Grows Back",
      text: "A pressed leaf from her own vine, which grows a new one every time it is given away.",
      effects: { doubleDrop: 0.03 },
      effectText: "+3% double finds",
    },
  },

  // ---------------------------------------------------------------- Xiu Yin
  {
    companionId: "xiuyin",
    name: "The Song Heng Array Academy",
    pitch:
      "“I would like to… finish my teacher's work. Not alone. An academy. Students, I mean.” *She studies the floor.* “Where arrays are taught as poetry. Lovely… efficient, I mean. Both. …mm.”",
    tiers: [
      {
        title: "Three Desks in the Mist Pavilion",
        scene:
          "She has opened the doors of the Mist Pavilion for the first time in three years, and three students sit at three desks copying her teacher's arrays. “I spoke for an entire lesson today. Two hundred words. Perhaps more.” *She looks up at you, astonished at herself.* “…mm. It was not unpleasant.”",
        effects: { breakBonus: 2 },
        effectText: "+2% breakthrough chance",
      },
      {
        title: "The Steadying Array",
        scene:
          "Her students have built an array that steadies a cultivator's qi at the edge of a breakthrough, and she insists on testing it on you herself. *Her fingertips trace the lines across your palm, then stop.* She says nothing at all for a long while, which is how you know she is flustered.",
        effects: { breakBonus: 3 },
        effectText: "+3% breakthrough chance",
      },
      {
        title: "His Name on the Gate",
        scene:
          "The academy has forty students and a waiting list, and her teacher's name is carved over the gate where every passing Alliance elder must read it. Matron Xuan Ji came to see it and stood a long time without speaking. “I said his name out loud today, in front of everyone. It didn't break.” *Very softly.* “…Thank you.”",
        effects: { breakBonus: 4 },
        effectText: "+4% breakthrough chance",
      },
    ],
    returns: {
      goods: [{ kind: "scroll", id: "spiritArrayScroll", n: 1 }, { kind: "resource", id: "runic_sand", n: 4 }],
      notes: [
        "“A student's array. Efficient. …Lovely. Both.”",
        "“I lectured for an hour today. I counted. Three thousand words. …Perhaps more.”",
        "“The steadying array is better now. I tested it on myself. I thought of you. It held.”",
      ],
    },
    special: {
      name: "The Steadying Array",
      text: "Her students' array, drawn by her own hand across a jade slip the size of your palm.",
      effects: { meditationXp: 0.06 },
      effectText: "+6% meditation XP",
    },
  },

  // ---------------------------------------------------------------- Gu Wen
  {
    companionId: "guwen",
    name: "The Steady Flame Field Hospitals",
    pitch:
      "“Hm.” *He has, as usual, already taken your pulse.* “Patient. Field tents on every road the sect's disciples bleed on. Clean linen, a steady flame, and medics who actually read my folio.”",
    tiers: [
      {
        title: "One Tent, Properly Run",
        scene:
          "One tent on the Azure Mist road, scrubbed to a shine, with his folio chained to the table. “Eleven patients. Eleven followed instructions.” *Deadpan.* “I am considering having that carved on my tomb.”",
        effects: { injuryReduce: 0.04 },
        effectText: "+4% shorter injuries",
      },
      {
        title: "Folios for Every Medic",
        scene:
          "Every tent now carries a hand-copied folio, and Shen Lian has corrected four of his dosages in red ink. “Three of her corrections were right. I shall tell her it was two.” *He hands you a cup of something bitter.* “Drink. You're pale. That's a diagnosis, not a courtesy.”",
        effects: { injuryReduce: 0.08 },
        effectText: "+8% shorter injuries",
      },
      {
        title: "No One Bleeds Out Alone",
        scene:
          "Steady Flame tents line the roads of five provinces, and their medics are trained by men and women who were his patients first. *He reaches for your wrist, holds it, lets it go.* “Your pulse is fine, Brother.” *A rare, dry smile.* “I only wanted to check.”",
        effects: { injuryReduce: 0.12 },
        effectText: "+12% shorter injuries",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "qiPill", n: 2 }, { kind: "pill", id: "ginsengVigorPill", n: 1 }],
      notes: [
        "“Hm. Supplies. Take them as directed. The direction is: take them.”",
        "“Twelve patients this week followed instructions. A record.”",
        "“Shen Lian corrected my dosage again. She was right. Do not repeat that.”",
      ],
    },
    special: {
      name: "The Chained Folio",
      text: "A copy of his folio, chained to a ring so you cannot lose it, annotated for your pulse alone.",
      effects: { huntHp: 0.05 },
      effectText: "+5% hunting health",
    },
  },

  // ---------------------------------------------------------------- Xuan Ji
  {
    companionId: "xuanji",
    name: "The Spring Heart Tea Garden",
    pitch:
      "*She pours the tea first, as she always does.* “Young man. For two centuries I have given things away from these springs. Just once, I should like to build something that stays: a tea garden over the Spring Heart, where anyone may sit as long as they like.” *She sips.* “Mm. We'll see if you're the sort who funds patience. Call it a gift between our courts.”",
    tiers: [
      {
        title: "A Bench by the Spring",
        scene:
          "One bench, one kettle, and a view of the springs that she says took two hundred years to find. “Sit, young man. No, don't talk.” *She pours, and waits exactly long enough.* “There. Now it's tea.”",
        effects: { qiMult: 0.03 },
        effectText: "+3% Qi while idle",
      },
      {
        title: "Tea Brewed Exactly Long Enough",
        scene:
          "Pavilions ring the Spring Heart now, and old cultivators doze in them while the young ones practise breathing. “I've buried a husband and two generations of friends. I had forgotten that building things feels like this.” *She refills your cup without asking.* “Mm. Don't tell Xiu Yin I said so. She'd fuss.”",
        effects: { qiMult: 0.06 },
        effectText: "+6% Qi while idle",
      },
      {
        title: "The Garden That Stays",
        scene:
          "The Spring Heart Tea Garden is the quietest famous place in the Nine Provinces; emperors have waited for a bench there. *She sits beside you on the oldest one, her shoulder resting against yours.* “I'll stop calling you young man,” *she says, unhurried,* “the day you stop pretending to be one.” “Mm. We'll see.”",
        effects: { qiMult: 0.09 },
        effectText: "+9% Qi while idle",
      },
    ],
    returns: {
      goods: [{ kind: "dish", id: "still_heart_tea", n: 2 }, { kind: "herb", id: "ginseng", n: 1 }],
      notes: [
        "“Young man. Tea, brewed exactly long enough. Don't reheat it.”",
        "“An emperor waited for a bench today. I let him wait. Mm.”",
        "“Xiu Yin visited and fussed. I let her. Don't tell her I enjoyed it.”",
      ],
    },
    special: {
      name: "The Oldest Bench",
      text: "A slat of the garden's oldest bench, smoothed by two centuries and one shoulder.",
      effects: { heartWard: 0.08 },
      effectText: "+8% Heart Demon ward",
    },
  },

  // ---------------------------------------------------------------- Qin Shuang
  {
    companionId: "qinshuang",
    name: "The Hall of Level Ice",
    pitch:
      "“You! I want a duelling hall where the ice is level, every blade gets checked, and the wind gets a judge! No more 'accidents'!” *She slams her tally notebook on the table.* “Fund it! Then fight me in it!”",
    tiers: [
      {
        title: "Level Ice",
        scene:
          "The floor is planed flat, the blades inspected, the doors shut against any convenient gusts. She wins her first duel on it and roars loud enough to shake snow off the roof. “Forty-two! That one counts! That one COUNTS!”",
        effects: { powerMult: 0.03 },
        effectText: "+3% combat power",
      },
      {
        title: "The Blade Inspectors",
        scene:
          "Her battered tally of 'accidents' has become the hall's rulebook, and three inspectors check every blade before every bout. *She glares at you over a skewer of spicy mutton.* “Don't look so smug. I'd have figured it out eventually.” *Pause. Redder.* “...Probably.”",
        effects: { powerMult: 0.06 },
        effectText: "+6% combat power",
      },
      {
        title: "The Hall of Fair Thunder",
        scene:
          "Duellists from every frozen province come to fight on ice that cannot cheat, and no one in Frostveil calls her a whetstone any more. *After her hundredth fair win, she finds you outside under the storm and says your name, just once, very quietly.* Then she clears her throat. “That doesn't count. Again!”",
        effects: { powerMult: 0.09 },
        effectText: "+9% combat power",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "cold_iron", n: 6 }, { kind: "pill", id: "furyPill", n: 1 }],
      notes: [
        "“Ninety-one! Fair! Counted! Be jealous!”",
        "“The inspectors caught another weighted blade. It wasn't mine. Obviously.”",
        "“Come fight me. That's not a request. Also, here's iron.”",
      ],
    },
    special: {
      name: "The Hundredth Tally",
      text: "Her tally notebook's last page: one hundred fair wins, and in the margin, your name, crossed out and written again.",
      effects: { huntAttack: 0.05 },
      effectText: "+5% hunting attack",
    },
  },

  // ---------------------------------------------------------------- Ying Xue
  {
    companionId: "yingxue",
    name: "The Brazier Lodges",
    pitch:
      "*She sniffs the air before answering.* “Big Cat. Rangers die at tomb mouths because nobody's waiting outside with a fire. Build me a lodge. Braziers. Furs. A bell. Nobody goes in without someone outside.”",
    tiers: [
      {
        title: "One Brazier, One Bell",
        scene:
          "A stone lodge at the mouth of the nearest star-tomb, a brazier that never goes out, and a bell that rings when someone comes back up. *The next morning there is a dead snow hare on your doorstep.* It is not a thank-you. She is very clear about that.",
        effects: { huntSpoils: 0.04 },
        effectText: "+4% hunting spoils",
      },
      {
        title: "Lodges on Three Tombs",
        scene:
          "Three tombs, three lodges, and the rangers who use them come back with twice the spoils because they aren't running for their lives. “Someone's always waiting outside now.” *She stares at the tomb mouth a long time.* “...Wind's turned.”",
        effects: { huntSpoils: 0.08 },
        effectText: "+8% hunting spoils",
      },
      {
        title: "Nobody Goes In Alone",
        scene:
          "The Brazier Lodges stand at every tomb in Frostveil, and the rangers have a saying now: nobody goes in alone. *She drops a star-beast pelt in your lap, still warm from the brazier, stitched into a cloak.* “For you. Killed it myself.” *She sits down close enough to share it.* “Not a thank-you, Big Cat. Don't make it one.”",
        effects: { huntSpoils: 0.12 },
        effectText: "+12% hunting spoils",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "frost_wolf_pelt", n: 2 }, { kind: "resource", id: "game_meat", n: 6 }],
      notes: [
        "*A dead snow hare, wrapped in a pelt.* Not a thank-you.",
        "“Bell rang nine times this week. Nine came back.”",
        "“Wind's turned. Brought you meat.”",
      ],
    },
    special: {
      name: "The Star-Beast Cloak",
      text: "A cloak stitched from a star-beast pelt, still faintly warm, wide enough for two.",
      effects: { huntHp: 0.05 },
      effectText: "+5% hunting health",
    },
  },

  // ---------------------------------------------------------------- Yan Feiyan
  {
    companionId: "yanfeiyan",
    name: "The Iron Gate Granaries",
    pitch:
      "“My Lord. Report: eight hundred men, no granary. Request: a granary. Then another.” *He stands at parade rest.* “Nobody under my command decides who eats ever again.”",
    tiers: [
      {
        title: "One Full Granary",
        scene:
          "One granary on the frozen border, full to the rafters. “Everyone's eaten. Noted. Carry on.” *You watch him pocket a dried bun anyway.* “For the line,” *he says, without shame.*",
        effects: { huntHp: 0.04 },
        effectText: "+4% hunting health",
      },
      {
        title: "Fields for the Eight Hundred",
        scene:
          "His veterans are farming the thawed valley now, ploughing in ranks so straight the oxen look nervous. “How many? Eight hundred fed, and forty widows besides.” *A hoarse laugh.* “First campaign I ever ran where the enemy was weeds.”",
        effects: { huntHp: 0.08 },
        effectText: "+8% hunting health",
      },
      {
        title: "The Granary Line",
        scene:
          "A chain of granaries runs the length of the border, and no village in Frostveil has starved through a winter since. *At the harvest feast he sits beside you with a full bowl, looks down the tables, and for the first time does not ask how many.* “Everyone's eaten, Brother.” *He picks up his chopsticks.* “Didn't even have to ask.”",
        effects: { huntDefense: 0.12 },
        effectText: "+12% hunting defence",
      },
    ],
    returns: {
      goods: [{ kind: "herb", id: "goldmillet", n: 4 }, { kind: "dish", id: "millet_congee", n: 1 }],
      notes: [
        "“Report: granaries full. Widows fed. Congee enclosed. Eat it, my Lord.”",
        "“The oxen are still nervous. The ranks are still straight.”",
        "“First harvest of the eastern field, Brother. Nobody went hungry for it.”",
      ],
    },
    special: {
      name: "A Full Bowl",
      text: "A plain soldier's bowl, filled at every harvest feast and left at your place.",
      effects: { injuryReduce: 0.08 },
      effectText: "+8% shorter injuries",
    },
  },

  // ---------------------------------------------------------------- Leng Shuang
  {
    companionId: "lengshuang",
    name: "The Thousand Hearths of Frostveil",
    pitch:
      "“We are not in the habit of asking.” *A long, glacial silence.* “Frostveil's poor freeze every winter while Our court sits beside its fires. We would build hearths. Public ones. Consider your stones a gift between courts, and Our acceptance a courtesy.”",
    tiers: [
      {
        title: "The First Hearth",
        scene:
          "One stone hall in the lower city, a fire that burns all night, and soup for anyone who walks in. She visited it once, cloaked and unannounced, and sat at the back until dawn. “No one recognised Us.” *A pause.* “It was... restful.”",
        effects: { heartWard: 0.04 },
        effectText: "+4% Heart Demon ward",
      },
      {
        title: "A Hundred Fires in the Snow",
        scene:
          "A hundred hearths glow across Frostveil, and the death toll of the winter is the lowest in the court's records. *She has taken you to the first one, to the corner bench no one else sees her sit on.* “Kneel…” *She stops herself.* “Sit. Beside me.”",
        effects: { heartWard: 0.08 },
        effectText: "+8% Heart Demon ward",
      },
      {
        title: "The Thousand Hearths",
        scene:
          "A thousand hearths now; the people call them the Queen's Fires, and for the first time in ten years they say her name without fear. *By the corner bench, she holds her hands out to the flames, and then, slowly, to you.* “I.” *She tests the word.* “I am warm.”",
        effects: { heartWard: 0.12 },
        effectText: "+12% Heart Demon ward",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "frostMarrowPill", n: 1 }, { kind: "dish", id: "frostplum_stew", n: 1 }],
      notes: [
        "“We visited the first hearth again. No one recognised Us. It was restful.”",
        "“The winter's toll is lower still. We are pleased. I am pleased.”",
        "“Stew from the hearth kitchens. We did not cook it. We stirred it once.”",
      ],
    },
    special: {
      name: "The Corner Bench",
      text: "A carving of the corner bench at the first hearth, where she sits when no one is watching.",
      effects: { qiMult: 0.04 },
      effectText: "+4% idle Qi",
    },
  },

  // ---------------------------------------------------------------- Dugu Xue
  {
    companionId: "duguxue",
    name: "The Hundred Blades Ring",
    pitch:
      "“The Tomb took a hundred kids every generation.” *She drinks straight from the jar.* “I want a ring where people fight as hard as they can and nobody dies. Hang a hundred swords on the wall. Fund it.”",
    tiers: [
      {
        title: "A Hundred Hooks on the Wall",
        scene:
          "A sanded ring, a healer on every bench, and a hundred empty hooks on the wall. She hangs her brother's broken sword on the first one and hums a tune you don't know. “Ninety-nine to go. By the Tomb, I'll fill it.”",
        effects: { huntAttack: 0.04 },
        effectText: "+4% hunting attack",
      },
      {
        title: "Fights That End in Laughing",
        scene:
          "Every fight in the ring ends with both fighters on their feet, bleeding and laughing, and half the Wastes queue up to be next. *She drops onto the bench beside you, grinning through a split lip.* “Best fight in years. Nobody died.” *She shoves your shoulder.* “Stay for the next one. ...Company's good.”",
        effects: { huntAttack: 0.08 },
        effectText: "+8% hunting attack",
      },
      {
        title: "Nobody Dies Here",
        scene:
          "A hundred swords hang on the wall now, one for every child the Tomb took in her year, each given by a fighter who earned the right. *She sits under her brother's blade with you after the crowds leave.* “Used to think a fight had to cost something to mean something.” *She laughs, and it doesn't crack.* “Turns out this one cost you a fortune. Means plenty.”",
        effects: { powerMult: 0.09 },
        effectText: "+9% combat power",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "ash_obsidian", n: 2 }, { kind: "gear", n: 1, chance: 0.08 }],
      notes: [
        "“Sixty swords on the wall now. Nobody died for any of them.”",
        "“Kid split my lip today. I've hired her.”",
        "“Found this in the sand pit. You hit harder than me. Use it.”",
      ],
    },
    special: {
      name: "Her Brother’s Blade, Mended",
      text: "Her brother's broken sword, mended at last by Yan Ming's furnace and lent to you.",
      effects: { huntAttack: 0.05 },
      effectText: "+5% hunting attack",
    },
  },

  // ---------------------------------------------------------------- Yan Ming
  {
    companionId: "yanming",
    name: "The Unbroken Bell Foundry",
    pitch:
      "*A big, warm laugh.* “Sovereign! My father's last commission was a bell for Furnace Town, and every time I cast it, it cracks. Fund me a foundry with a proper casting pit and I'll get it right, and every bell for every town after.” *She tugs you closer to the furnace.* “Come here. I'll show you where the heat goes.”",
    tiers: [
      {
        title: "The Casting Pit",
        scene:
          "A deep casting pit, a new crucible, and a first test bell that came out cracked. “A good crack, though! The honest kind: it tells you exactly where you went wrong.” *She wipes soot off your cheek with her thumb and leaves more than she took.* “Like some people I know.”",
        effects: { craftSpeed: 0.03 },
        effectText: "+3% crafting speed",
      },
      {
        title: "The Bell for Furnace Town",
        scene:
          "The bell for Furnace Town rang this morning, whole and deep, and the whole town came out into the ash to hear it. *She doesn't laugh this time. She just leans against you, hammer still in hand.* “He'd have cried. I did. Don't tell anyone, Sovereign.”",
        effects: { craftSpeed: 0.06 },
        effectText: "+6% crafting speed",
      },
      {
        title: "A Bell in Every Town",
        scene:
          "Every town in the Wastes has a bell from her foundry now, and smiths from three provinces come to learn how she folds the bronze. *She presses a tiny bell into your hand, warm from the quench, perfect.* “Ring it if you need me.” *Then, quieter, she says your name.* “Or if you just want me. Either works.”",
        effects: { craftSpeed: 0.09 },
        effectText: "+9% crafting speed",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "cold_iron", n: 5 }, { kind: "gear", n: 1, chance: 0.08 }],
      notes: [
        "“A good crack this week, Sovereign! The honest kind!”",
        "“Furnace Town rang its bell for you at dawn. Did you hear it? You should have.”",
        "“Sent you something from the casting pit. Don't let it cool too fast. Like some people.”",
      ],
    },
    special: {
      name: "The Tiny Bell",
      text: "A bell no bigger than a thumb, cast perfect on the first try. Ring it and she comes.",
      effects: { skillXp: 0.05 },
      effectText: "+5% skill XP",
    },
  },

  // ---------------------------------------------------------------- Tie Shan
  {
    companionId: "tieshan",
    name: "The Twice-Knock Wallwrights",
    pitch:
      "*Knock, knock on the table.* “Sect Master. The towns out in the Wastes don't have walls. I'd like to give them some.” *A long pause.* “Built by people who mean it.”",
    tiers: [
      {
        title: "One Wall, One Town",
        scene:
          "One wall around one forge town, built in a season by a crew he fed with a pot of stew that could feed twenty. *He knocks twice on the finished gate.* “It'll hold.” *Then he knocks twice on your shoulder.* “So will you.”",
        effects: { huntDefense: 0.04 },
        effectText: "+4% hunting defence",
      },
      {
        title: "The Guild of Knockers",
        scene:
          "He has forty apprentices now, and every one of them knocks twice on every stone before it goes into a wall. “They laughed at the knocking for a month.” *Deadpan.* “Then a beast tide hit a wall they'd built. Now they knock three times. I've told them two is enough.”",
        effects: { huntDefense: 0.08 },
        effectText: "+8% hunting defence",
      },
      {
        title: "Walls Nobody Holds Alone",
        scene:
          "Every town in the Wastes has a wall now, and a watch rota so that no one ever has to hold one alone for three days again. *He sets a bowl of stew in front of you at the last wall's raising.* “You asked me once who holds the wall.” *Two knocks on your shoulder.* “Everyone does, little brother. That's the point.”",
        effects: { huntDefense: 0.12 },
        effectText: "+12% hunting defence",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "copper_ore", n: 8 }, { kind: "resource", id: "ironwood", n: 4 }],
      notes: [
        "*Two knocks on the crate.* “It'll hold.”",
        "“Another town walled. They knocked three times. I let it go.”",
        "“Stew recipe enclosed. Feeds twenty. Feeds you.”",
      ],
    },
    special: {
      name: "Two Knocks",
      text: "A stone from the first wall, knocked twice by everyone who built it.",
      effects: { huntHp: 0.05 },
      effectText: "+5% hunting health",
    },
  },

  // ---------------------------------------------------------------- Feng Ling
  {
    companionId: "fengling",
    name: "The Twelve Banners War College",
    pitch:
      "“Sovereign! My captains learned war by losing men. I want a war college where they learn it from books and from me, and cheaper in blood!” *She slams a wine cup down.* “Gift between courts: you send stones, I send you officers who cheat better than your enemies do!”",
    tiers: [
      {
        title: "A Tent Full of Captains",
        scene:
          "The first class is twelve captains in a war tent, one from each banner, shouting over a sand table. “Lost three mock battles to me today and learned more than in three real ones!” *She laughs from the belly.* “They hate me. Good. Means they're paying attention.”",
        effects: { powerMult: 0.03 },
        effectText: "+3% combat power",
      },
      {
        title: "The Ledger Hall",
        scene:
          "There is a hall for the ledger of her dead now, and clerks to help copy it, though she still writes every name herself. *She shows you tonight's page; the characters are faster, neater.* “Wrote these myself. Didn't need help.” *She narrows her eyes.* “You can stop looking at me like that. ...No. Don't stop.”",
        effects: { powerMult: 0.06 },
        effectText: "+6% combat power",
      },
      {
        title: "The College of Twelve Banners",
        scene:
          "The War College trains officers for half the realms under heaven, and every graduate swears the same oath: count your dead, and feed their widows. *On graduation day the drums roll for you, not for her, and she grins at your surprise.* “We courted you with drums from the start, Sovereign. Did you think we'd stop?”",
        effects: { powerMult: 0.09 },
        effectText: "+9% combat power",
      },
    ],
    returns: {
      goods: [{ kind: "scroll", id: "ashenBanner", n: 1 }, { kind: "pill", id: "furyPill", n: 1 }],
      notes: [
        "“Sovereign! My captains lost another mock battle! They're learning!”",
        "“Twelve new names in the ledger hall, all of them still alive. Best page I've written.”",
        "“The drums practise your rhythm now. Come and hear them.”",
      ],
    },
    special: {
      name: "The Drums of Courtship",
      text: "A war drum painted with all twelve banners; it plays your rhythm on its own.",
      effects: { huntAttack: 0.05 },
      effectText: "+5% hunting attack",
    },
  },

  // ---------------------------------------------------------------- Mei Ying
  {
    companionId: "meiying",
    name: "The Fox-Fire Night Market",
    pitch:
      "“Darling liar, imagine a market that only opens at midnight, lit by fox-fire, where every stall might be an illusion and every bargain might be real.” *A flick of a tail that may or may not exist.* “Fund it, and I'll make sure the real ones find you first.”",
    tiers: [
      {
        title: "Nine Stalls at Midnight",
        scene:
          "Nine stalls under blue fox-fire, and by dawn the whole Abyss court had come shopping, Empress Ye Mo included. “She bought a mirror that shows the buyer's worst enemy. It showed her a mirror.” *A theatrical sigh.* “I've never been prouder, little villain.”",
        effects: { doubleDrop: 0.02 },
        effectText: "+2% double-drop chance",
      },
      {
        title: "The Lantern Rows",
        scene:
          "The market has rows of soul-lanterns now, lent by Shu Yao. “A loan, she says. Ghosts are terribly stingy.” *She toys with an earring you are fairly sure belongs to an empress.* “I'm going to pay her back in lanterns. Prettier ones. She'll be furious.”",
        effects: { doubleDrop: 0.04 },
        effectText: "+4% double-drop chance",
      },
      {
        title: "Nothing Here Is an Illusion",
        scene:
          "The Fox-Fire Night Market is the most famous midnight in the Nine Provinces, and not a single stall in it is fake. *Behind the last lantern she lets the illusions drop, and only one tail remains, real and a little ragged.* “Nothing in this market is fake any more, darling.” *Very quietly, very plainly.* “Nor is this.”",
        effects: { doubleDrop: 0.06 },
        effectText: "+6% double-drop chance",
      },
    ],
    returns: {
      goods: [{ kind: "stones", n: 300 }, { kind: "resource", id: "ghost_lantern", n: 1 }],
      notes: [
        "“Darling liar, every stall made money this week. Two of them even existed.”",
        "“I paid Shu Yao back in lanterns. Prettier ones. She's furious.”",
        "“Your share, little villain. Count it twice; the second time it's real.”",
      ],
    },
    special: {
      name: "A Lantern from Behind the Last Stall",
      text: "The fox-fire lantern that hung behind the last stall, where nothing was an illusion.",
      effects: { huntSpoils: 0.06 },
      effectText: "+6% hunting spoils",
    },
  },

  // ---------------------------------------------------------------- Shu Yao
  {
    companionId: "shuyao",
    name: "The Lantern Post of Unsent Letters",
    pitch:
      "“If it please you… this one kept an unsent letter for four hundred years. There are many like it, among the living too.” *The lanterns around her dim politely.* “A post house for letters that cannot be delivered, where each is read once, aloud, with the name. This one would tend it.”",
    tiers: [
      {
        title: "The First Lantern Lit",
        scene:
          "One lantern, one silver bell, one letter from a widow to the husband she lost at sea, read aloud at dusk. “She thanked this one for saying his name properly.” *A faint, dry pause.* “This one has had some practice.”",
        effects: { heartWard: 0.04 },
        effectText: "+4% Heart Demon ward",
      },
      {
        title: "Names Spoken at Dusk",
        scene:
          "A hundred letters a night now, and a hundred names spoken under the silver bells. “Mei Ying came. She claimed the smoke was in her eyes.” *Her lips move very slightly.* “There was no smoke. This one did not tell her so.”",
        effects: { heartWard: 0.08 },
        effectText: "+8% Heart Demon ward",
      },
      {
        title: "The Letter This One Sent",
        scene:
          "The Lantern Post has houses in four cities, and the grieving of the Nine Provinces come to have their letters read. *Tonight she reads one more: her own, four hundred years old, and she lets the lantern carry it away.* “It is sent. This one is no longer waiting.” *She looks at you, and every lantern in the hall burns brighter.* “If it please you… this one would like to begin something instead.”",
        effects: { heartWard: 0.12 },
        effectText: "+12% Heart Demon ward",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "ghost_lantern", n: 1 }, { kind: "scroll", id: "meditationScroll", n: 1 }],
      notes: [
        "“If it please you… a hundred names were spoken tonight. This one spoke yours in her head.”",
        "“A widow came back to say thank you. The living do that. It is very kind of them.”",
        "“Lanterns from Mei Ying. They are prettier than this one's. This one is not furious.”",
      ],
    },
    special: {
      name: "The Sent Letter",
      text: "The silver bell that rang when her own letter was finally carried away.",
      effects: { meditationXp: 0.06 },
      effectText: "+6% meditation XP",
    },
  },

  // ---------------------------------------------------------------- Yan Luo
  {
    companionId: "yanluo",
    name: "The Hall of Second Verdicts",
    pitch:
      "“Sovereign. For two hundred years I have judged every sentence I carried out.” *He sets his ledger down with care.* “I would like a hall that judges the ones I didn't. Old verdicts, reopened. Mercy, where it was owed and never paid.”",
    tiers: [
      {
        title: "The First Case Reopened",
        scene:
          "The first case: a woman convicted of demonic arts thirty years ago, for owning land a lucky young master wanted. She walked out free this morning. “Verdict overturned.” *He makes a precise mark in the ledger.* “The ink feels lighter than usual. I suspect that is sentiment. I'll allow it once.”",
        effects: { heartWard: 0.04 },
        effectText: "+4% Heart Demon ward",
      },
      {
        title: "Clerks of the Ledger",
        scene:
          "He has twelve clerks now, each sworn to one rule: never an innocent name left on a guilty page. “One of them asked me why a headsman would do this work.” *A gallows-dry pause.* “I told her I have excellent handwriting and very few hobbies.”",
        effects: { heartWard: 0.08 },
        effectText: "+8% Heart Demon ward",
      },
      {
        title: "The Ledger Balanced",
        scene:
          "Courts across the Nine Provinces send their doubtful cases to the Hall of Second Verdicts, and three hundred names have been cleared. *He closes his old ledger at last and hands it to you.* “Balanced. Every mercy owed, paid.” *Then he laughs, which still unnerves everyone in the hall except you.* “Now. Shall we see about the rest of the world's?”",
        effects: { heartWard: 0.12 },
        effectText: "+12% Heart Demon ward",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "spirit_ink", n: 4 }, { kind: "stones", n: 150 }],
      notes: [
        "“Sovereign. Two names cleared this week. The ink keeps getting lighter.”",
        "“A clerk asked whether the headsman sleeps. I said I have excellent handwriting.”",
        "“Fees from a court that sent us its doubts. I have charged them for every one.”",
      ],
    },
    special: {
      name: "The Balanced Ledger",
      text: "His old ledger, closed at last, with one more column ruled in at the back for the world's debts.",
      effects: { powerMult: 0.04 },
      effectText: "+4% combat power",
    },
  },

  // ---------------------------------------------------------------- Ye Mo
  {
    companionId: "yemo",
    name: "The Cabinet of Genuine Surprises",
    pitch:
      "“We are bored.” *She smiles like a door closing.* “A workshop court, where any artisan in the Abyss may bring Us something We have never seen. Those who surprise Us are paid handsomely. Call your stones a gift between courts; call the rest of it entertainment.”",
    tiers: [
      {
        title: "The First Surprise",
        scene:
          "The first artisan brought a clockwork moth that flew toward darkness instead of light. “We laughed. Our court is still recovering from the shock.” *She sets the moth on your sleeve.* “Keep it. It reminds me of you.”",
        effects: { craftSpeed: 0.03 },
        effectText: "+3% crafting speed",
      },
      {
        title: "The Artisans' Gallery",
        scene:
          "Artisans from the lower realms fill the gallery now, and every one is paid, surprising or not; only her headsman and you know that part. “Cruelty in public, fairness in private. It is the oldest trick of rule.” *She leans close.* “I'll deny it, of course.”",
        effects: { craftSpeed: 0.06 },
        effectText: "+6% crafting speed",
      },
      {
        title: "The Cabinet Is Full",
        scene:
          "The Cabinet of Genuine Surprises is the wonder of the Velvet Abyss, and inventors cross the realms to be laughed at by an empress. *She shows you its one empty shelf, labelled in her own hand: The day he bowed.* “Not for sale. Not for display. Simply kept.” *She does not say 'We'.* “I am very rarely surprised, my friend. I would like you to keep doing it.”",
        effects: { craftSpeed: 0.09 },
        effectText: "+9% crafting speed",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "nether_silver", n: 1 }, { kind: "stones", n: 150 }, { kind: "gear", n: 1, chance: 0.05 }],
      notes: [
        "“We were surprised twice this week. Our court is recovering.”",
        "“An artisan built Us a box that cannot be opened. We have sent it to you. Try.”",
        "“The headsman says We are being generous. We are being entertained.”",
      ],
    },
    special: {
      name: "The Clockwork Moth",
      text: "Her first surprise: a clockwork moth that flies toward the dark.",
      effects: { doubleDrop: 0.03 },
      effectText: "+3% double finds",
    },
  },

  // ---------------------------------------------------------------- Shen Yi
  {
    companionId: "shenyi",
    name: "The Pavilion of Clear Rules",
    pitch:
      "“This one requests your patronage. By the Pavilion's rites, a sword school must have a patron.” *She bows, precisely.* “This one would found a school where every duel has clear rules and every verdict must show its evidence, open to any child of the lower realms.”",
    tiers: [
      {
        title: "Cranes on the Roof",
        scene:
          "A small pavilion on a cloud-sea cliff, eight students, and a pair of cranes that refuse to leave the roof. “The first rule is written above the door: show the evidence.” *She glances at the cranes.* “They seem to approve. This one chooses to take that as a sign.”",
        effects: { breakBonus: 2 },
        effectText: "+2% breakthrough chance",
      },
      {
        title: "The Rule of Evidence",
        scene:
          "Her students demand evidence from everyone, including her, including visiting Tribunal envoys, who leave flustered. *She tries to report this ceremonially and fails.* “They are insufferable. This one is so proud of them she cannot sleep.” *She goes pink.* “That was not the correct form.”",
        effects: { breakBonus: 3 },
        effectText: "+3% breakthrough chance",
      },
      {
        title: "The Pavilion That Asks First",
        scene:
          "Swordsmen from every realm train at the Pavilion of Clear Rules, and no student who leaves it has ever struck an innocent neck. *At dawn, on the cliff, she sets her sword across her knees and speaks without any form at all.* “I dreamed of the farmer last night, and he wasn't weeping. He was watching the cranes.” *Her hand finds yours.* “Thank you. That is all the ceremony I have.”",
        effects: { breakBonus: 4 },
        effectText: "+4% breakthrough chance",
      },
    ],
    returns: {
      goods: [{ kind: "scroll", id: "insightScroll", n: 1 }, { kind: "resource", id: "cloud_fern", n: 1 }],
      notes: [
        "“This one reports: the cranes remain on the roof. The students remain insufferable.”",
        "“A Tribunal envoy asked for evidence of the school's licence. The students asked for his.”",
        "“The proper form would be a scroll of thanks. This one sent a scroll of insight. It seemed more useful.”",
      ],
    },
    special: {
      name: "A Crane’s Feather",
      text: "A feather left on the pavilion step by the cranes that would not leave its roof.",
      effects: { heartWard: 0.08 },
      effectText: "+8% Heart Demon ward",
    },
  },

  // ---------------------------------------------------------------- Qing Mo
  {
    companionId: "qingmo",
    name: "The Unbound Press",
    pitch:
      "“Strictly speaking, what I write becomes true. I should like, for once, to print what is already true and let the world decide for itself.” *She adjusts her sleeve with aristocratic precision.* “A press, my patron. Primary sources, cheaply bound, for anyone who can read. The record suggests you are fond of truth.”",
    tiers: [
      {
        title: "First Edition: Forty Copies",
        scene:
          "Forty copies of a village's own tax rolls, printed in ordinary ink that binds nothing at all. “The villagers found three errors in the Tribunal's record.” *A dry, delighted smile.* “Strictly speaking, I have never been so happy to be corrected.”",
        effects: { skillXp: 0.03 },
        effectText: "+3% skill XP",
      },
      {
        title: "The Footnote Wing",
        scene:
          "A whole wing of the press does nothing but print footnotes, sources and dissenting accounts. *Arguing with you over a disputed date, she loses her composure, reaches for a brush, and begins annotating your sleeve.* “Hold still. You are the nearest primary source.”",
        effects: { skillXp: 0.06 },
        effectText: "+6% skill XP",
      },
      {
        title: "A Library in Every Village",
        scene:
          "There is a shelf of Unbound books in every village of the Upper Realm now, and readers argue with the Annals openly in teahouses. *She hands you the first copy of the press's history, with a footnote on the dedication page.* “The dedication is to you. The footnote is a list of my reasons.” *A pause.* “Strictly speaking, it is incomplete. I intend to keep adding to it.”",
        effects: { skillXp: 0.09 },
        effectText: "+9% skill XP",
      },
    ],
    returns: {
      goods: [{ kind: "insight", n: 1, chance: 0.15 }, { kind: "resource", id: "spirit_ink", n: 6 }],
      notes: [
        "“Strictly speaking, this week's edition corrected the Annals twice. The Annals have not replied.”",
        "“A village printed its own history. It is badly bound and entirely true.”",
        "“Ink, my patron. Ordinary ink. It binds nothing, and I have never loved anything more.”",
      ],
    },
    special: {
      name: "The Footnote of Reasons",
      text: "The dedication page of the press's history, with its footnote of reasons still being added to.",
      effects: { breakBonus: 2 },
      effectText: "+2% breakthrough chance",
    },
  },

  // ---------------------------------------------------------------- Ling Xiao
  {
    companionId: "lingxiao",
    name: "Riverbend Rebuilt",
    pitch:
      "“Report, Sovereign. Riverbend burned on my order. I cannot give its people back.” *He stands very straight.* “I can give the river a town again. I request funds for that, and nothing for myself.”",
    tiers: [
      {
        title: "Foundations by the River",
        scene:
          "He has laid the first foundation stones with his own hands, in his marshal's coat, in the rain. “Twenty houses, a well, a road to the market.” *He wipes mud from his palms.* “The soldiers asked to help. I let them.”",
        effects: { gatherSpeed: 0.03 },
        effectText: "+3% gathering speed",
      },
      {
        title: "The First Harvest",
        scene:
          "Families from the neighbouring valleys have settled, and the first harvest came in heavy. *You find him on a doorstep, losing a game of Go to a seven-year-old.* “Again,” *he tells her, with total gravity.* She wins again.",
        effects: { gatherSpeed: 0.06 },
        effectText: "+6% gathering speed",
      },
      {
        title: "A Town That Remembers",
        scene:
          "Riverbend is a market town again, and a memorial stone by the river bears every name he could recover. *He stands before it with you, at ease for once.* “I asked you once whether Riverbend was the same. I've stopped asking.” *He touches the stone.* “I am building the answer, brother.”",
        effects: { gatherSpeed: 0.09 },
        effectText: "+9% gathering speed",
      },
    ],
    returns: {
      goods: [{ kind: "herb", id: "cloudrice", n: 2 }, { kind: "resource", id: "ironwood", n: 4 }],
      notes: [
        "“Report: harvest in. The girl beat me at Go again.”",
        "“Twelve new families. Twelve new roofs. The soldiers asked to help again.”",
        "“Rice from Riverbend, Sect Master. Grown where nothing grew.”",
      ],
    },
    special: {
      name: "The Child’s Go Stone",
      text: "The stone the seven-year-old beat him with, sent to you on her orders.",
      effects: { powerMult: 0.04 },
      effectText: "+4% combat power",
    },
  },

  // ---------------------------------------------------------------- Mo Qing
  {
    companionId: "moqing",
    name: "The Blindfold Go House",
    pitch:
      "*Two fingers tap a slow, contented rhythm on the table.* “Young master. I have played Go blind for two hundred years, and found it improves the eyes enormously. A Go house where the young play blindfolded at the hour of the rat, and learn that the board is not decided until the stone is placed.” *He smiles.* “Indulge an old man.”",
    tiers: [
      {
        title: "Nine Boards and a Teapot",
        scene:
          "Nine boards, nine blindfolds, and a teapot that is always full by midnight. “The students hate it for the first week. Then one of them sees the whole board in her head and cries.” *Tap, tap; slow and pleased.* “That is the week I live for.”",
        effects: { breakBonus: 2 },
        effectText: "+2% breakthrough chance",
      },
      {
        title: "The Students Who Beat Me",
        scene:
          "Three of his students have beaten him this season. He has framed all three games. *He sets a stone, blind, and the rhythm of his fingers turns mischievous.* “It is written that the teacher must lose eventually. I find I enjoy the reading.”",
        effects: { breakBonus: 3 },
        effectText: "+3% breakthrough chance",
      },
      {
        title: "It Was Written",
        scene:
          "The Blindfold Go House has halls in every city of the Upper Realm, and its players are famous for seeing ten moves past where the stars would let them. *He plays you one game, blindfolded, and loses by half a stone.* “It is written…” *He stops, and laughs softly.* “No. It was written, young master. Now it is merely played.”",
        effects: { breakBonus: 4 },
        effectText: "+4% breakthrough chance",
      },
    ],
    returns: {
      goods: [{ kind: "insight", n: 1, chance: 0.1 }, { kind: "dish", id: "still_heart_tea", n: 1 }],
      notes: [
        "*Tap, tap.* “A student saw the whole board today, young master. I heard her cry from three halls away.”",
        "“It is written that you will read this note. A small prophecy. Indulge me.”",
        "“Tea for the small hours. Drink it blind.”",
      ],
    },
    special: {
      name: "Half a Stone",
      text: "The half stone he lost by, kept in a box he says he never opens.",
      effects: { meditationXp: 0.06 },
      effectText: "+6% meditation XP",
    },
  },

  // ---------------------------------------------------------------- Hua Qing
  {
    companionId: "huaqing",
    name: "The Plain-Cup Nectar Orchards",
    pitch:
      "“Sovereign. Celestial nectar is served in jade cups three thousand years old, to courtiers who drink it to be seen drinking it.” *Not a flicker of expression.* “I would plant orchards whose nectar goes into plain cups, for anyone in the Citadel who works for a living. A gift between courts. I would plant them whether you paid or not. I would simply enjoy it more if you did.”",
    tiers: [
      {
        title: "A Hundred Saplings",
        scene:
          "A hundred nectar saplings on the terraces below the Cloud Throne, planted by gardeners rather than ministers. “The ministers objected. I have assigned them to water the saplings.” *She sips from a plain clay cup.* “They will learn to be useful, or they will learn to be damp.”",
        effects: { tapQiMult: 0.03 },
        effectText: "+3% Qi per meditation",
      },
      {
        title: "The First Pressing",
        scene:
          "The first pressing is poured into plain cups for the Citadel's cooks, guards and clerks, and the courtiers are furious. *She hands you a cup and watches you drink.* “I won't tell you it pleases me.” *A pause.* “I'll tell you I've ordered a second terrace.”",
        effects: { tapQiMult: 0.06 },
        effectText: "+6% Qi per meditation",
      },
      {
        title: "Orchards to the Cloud's Edge",
        scene:
          "Nectar orchards run to the edge of the clouds, and in the Upper Realm a plain cup is now a mark of honour. *At the harvest she walks the rows beside you, three thousand years of composure wearing thin.* “You want to know what I feel. I'll tell you what I'd do about it.” *She stops.* “I'd have you stay for the harvest. Every harvest.”",
        effects: { tapQiMult: 0.09 },
        effectText: "+9% Qi per meditation",
      },
    ],
    returns: {
      goods: [{ kind: "herb", id: "pantao", n: 1 }, { kind: "resource", id: "spirit_peach", n: 3 }],
      notes: [
        "“The ministers are watering well. Damply, but well.”",
        "“Nectar, in a plain cup. Do not pour it into jade.”",
        "“A second terrace has been ordered. I won't tell you why.”",
      ],
    },
    special: {
      name: "A Plain Clay Cup",
      text: "A clay cup from the first pressing, the one she watched you drink from.",
      effects: { qiMult: 0.04 },
      effectText: "+4% idle Qi",
    },
  },

  // ---------------------------------------------------------------- Xing Lan
  {
    companionId: "xinglan",
    name: "The Uncatalogued Sky Pavilion",
    pitch:
      "“Five hundred years of reading every line before it's written. I want one place where nothing is catalogued.” *She looks at you, already bored by your answer.* “An open pavilion on the Starfall cliffs, for meteor showers no one has named. You're about to say yes.” *A pause.* “...You haven't said it yet. Interesting.”",
    tiers: [
      {
        title: "A Roof Left Open",
        scene:
          "A pavilion on the cliffs with no roof and no star charts, and a strict rule that nobody may write anything down. “The first shower came at midnight. Forty-one streaks.” *She frowns.* “I counted. I couldn't help it. Don't tell anyone.”",
        effects: { meditationXp: 0.04 },
        effectText: "+4% meditation XP",
      },
      {
        title: "The Showers Without Names",
        scene:
          "Cultivators come from across the Starfall Court to sit in silence under the open sky, and none of them knows what will fall next. *She lies back on the cool stone beside you and cuts you off mid-sentence.* “Don't. I know how it ends.” *A beat.* “...I don't, actually. Go on.”",
        effects: { meditationXp: 0.08 },
        effectText: "+8% meditation XP",
      },
      {
        title: "The Rare Surprise",
        scene:
          "The Uncatalogued Sky Pavilion is the one place in the Starfall Court where nobody reads ahead, and its meditators say they have never slept so deeply. *Tonight a meteor falls that she did not foresee, and before she can stop herself she turns and kisses your cheek.* She goes very quiet. “That,” *she says finally,* “was not in any draft.”",
        effects: { meditationXp: 0.12 },
        effectText: "+12% meditation XP",
      },
    ],
    returns: {
      goods: [{ kind: "resource", id: "star_grass", n: 1 }, { kind: "resource", id: "fallen_star_core", n: 1, chance: 0.3 }],
      notes: [
        "“Forty showers this month. I counted none of them. …Thirty-eight.”",
        "“A meteor fell into the pavilion. I didn't see it coming. I'm sending you the piece.”",
        "“Nothing written. I'm writing to you anyway. Interesting.”",
      ],
    },
    special: {
      name: "The Unforeseen Star",
      text: "A shard of the meteor she did not foresee, still faintly warm.",
      effects: { breakBonus: 2 },
      effectText: "+2% breakthrough chance",
    },
  },

  // ---------------------------------------------------------------- Chi Yue
  {
    companionId: "chiyue",
    name: "The Thirty-Thousand-Year Cellar",
    pitch:
      "“Boy. I have elixirs older than most dynasties and no one worth pouring them for.” *She swirls a cup of something that smokes.* “Fund a proper cellar on the rim, with an antidote for every bottle, since you young things are so fragile, and I'll teach your alchemists what poison tastes like when it's done properly. A gift between courts. Mine is older.”",
    tiers: [
      {
        title: "The First Bottles Uncorked",
        scene:
          "The first racks are filled, and the first bottle opened is older than the Upper Tribunal. *She pours you a thimble.* “Sip. Don't gulp. The last emperor who gulped this one is still a statue somewhere.” *She sips her own.* “Lovely vintage, though.”",
        effects: { detox: 0.04 },
        effectText: "+4% faster detox",
      },
      {
        title: "Antidotes for the Fragile",
        scene:
          "Each bottle now has its antidote racked beside it, brewed by alchemists she terrifies into excellence. “Thirty thousand years, and I've never once bothered with cures. Dull.” *She studies you over her cup.* “You make me want to keep things alive, boy. It's very inconvenient.”",
        effects: { detox: 0.08 },
        effectText: "+8% faster detox",
      },
      {
        title: "A Toast at the Edge of the Sky",
        scene:
          "The Cellar's antidotes are traded in every alchemy hall in the Nine Provinces, and none of them knows whose they are. *She pours two cups at the very edge of the rim, then sets aside a third bottle, sealed.* “Send that one to the Gorge.” *Dangerously quiet.* “Don't say it's from me.” *Then she raises her cup to you, and laughs.* “To the only boy who never once bored me.”",
        effects: { detox: 0.12 },
        effectText: "+12% faster detox",
      },
    ],
    returns: {
      goods: [{ kind: "pill", id: "starPurifyPill", n: 1, chance: 0.6 }, { kind: "pill", id: "daoFruitPill", n: 1, chance: 0.25 }],
      notes: [
        "“Boy. An antidote, since you young things are so fragile. Don't thank me; it's dull.”",
        "“Sold a cure to a Gorge alchemist today. She doesn't know whose. Keep it that way.”",
        "“A vintage older than your sect. Sip it. Don't gulp.”",
      ],
    },
    special: {
      name: "The Sealed Third Bottle",
      text: "A bottle she sealed at the rim and set aside, then sent to you instead.",
      effects: { powerMult: 0.04 },
      effectText: "+4% combat power",
    },
  },
];
