// Each venture's story beyond its three tiers (court patronage, game/patronage.ts): the trouble that comes a few
// hours after the first tier, the three ways you may answer it, and the grand opening at the third tier (who comes,
// and what became of the rival). Written in each companion's voice; see docs/STORY_BIBLE.md and her pack.
//
// Answers: pay (PATRONAGE_RULES.troublePay), dread / renown (lean on your name), duel (settle it with steel), trust
// (leave it to her: the bond grows). `echo` opens the second tier's scene; `memory` stays on the venture panel.

import type { VentureStory } from "../../types/patronage";

export const VENTURE_STORIES: Record<string, VentureStory> = {
  // ---------------------------------------------------------------- Lin Yue
  linyue: {
    trouble: {
      type: "plague",
      title: "Fever in the Lower Villages",
      rival: "the Willow Bark Guild",
      scene:
        "A fever has come down the valley, and every cot in the house is full by noon. The Willow Bark Guild bought up every strip of bark in three markets the day the first child coughed, and now they sell it by the sliver. *Lin Yue has not slept; her bandages are still perfectly tidy.* “Senior Brother, I can boil, and I can count, and I can hold hands... but I can't make bark grow faster. What do I do?”",
      options: [
        {
          kind: "pay",
          label: "Buy the guild's warehouse outright.",
          outcome: "You pay twice what the bark is worth, and the guild master counts it with shaking hands. By dusk every cot has its cup of willow tea.",
          memory: "Bought out the Willow Bark Guild",
          echo: "The fever broke in nine days, and the house paid for its bark at last; the old guild warehouse is the new store-room.",
        },
        {
          kind: "dread",
          label: "Visit the guild master after dark.",
          outcome: "You do not raise your voice. You only describe, very gently, how a fever spreads through a locked warehouse. The bark arrives before dawn, free, with an apology no one asked for.",
          memory: "Taught the Willow Bark Guild charity",
          echo: "The Willow Bark Guild now delivers on the first of every month, early, and never quite looks you in the eye.",
        },
        {
          kind: "trust",
          label: "“You know what to do. Do it.”",
          outcome: "*She stares at you, then rolls up her sleeves.* Her students strip willow from the riverbank all night, and she writes every patient's name twice so none is missed.",
          memory: "Lin Yue broke the fever herself",
          echo: "She broke the fever with river willow and four students, and she hasn't hidden in the store-room since.",
        },
      ],
    },
    opening: {
      crowd: "The whole valley climbs to the house for its opening: woodcutters, farmers, the children who coughed through the fever, each carrying a lotus to press into the book.",
      guests: [
        { id: "yunxi", line: "Fairy Yun Xi walks beside Lin Yue to the door, mist curling politely around the bandage rolls. “Little Yue,” *she says,* “you have built a quieter place than I ever managed.”" },
        { id: "guwen", line: "Gu Wen inspects every ward without a word, then signs the book. *Beneath his name he writes:* Properly run." },
      ],
      comeuppance: "The Willow Bark Guild's master stands at the back with a basket of bark he will not be paid for, and Lin Yue thanks him by name, which seems to hurt him more than anything you could have done.",
    },
  },

  // ---------------------------------------------------------------- Su Tang
  sutang: {
    trouble: {
      type: "rival",
      title: "The Golden Carp Across the Road",
      rival: "the Golden Carp teahouse",
      scene:
        "A grand teahouse has opened across the road, the Golden Carp, with red lanterns, cheap tea and a manager who hires away two of her maids at triple wages. Whispers follow: that the Doorstep cheats at mahjong, that its water comes from a ditch. *Su Tang's chatter has gone very quiet.* “Between you and me... I know who's paying for those lanterns. I just don't know if I'm brave enough to say it.”",
      options: [
        {
          kind: "pay",
          label: "Match the wages, and then some.",
          outcome: "Both maids come back by evening, crying, and Su Tang pretends to be cross with them for a whole minute.",
          memory: "Outbid the Golden Carp",
          echo: "The maids who left came back, and nobody in the house mentions the Golden Carp except to laugh.",
        },
        {
          kind: "renown",
          label: "Take your tea at the Doorstep, in public.",
          outcome: "You sit at her crooked sign every morning for a week, and the Sect Master's cup is the talk of the province. The Golden Carp's tables empty one by one.",
          memory: "Emptied the Golden Carp's tables",
          echo: "Half the province now takes its tea where the Sect Master takes his, and the Golden Carp's lanterns are for sale.",
        },
        {
          kind: "trust",
          label: "“Say it. I'm right behind you.”",
          outcome: "*She takes a breath.* At the busiest hour she announces, sweetly, which east-wing elder owns the Golden Carp and whose wine he waters. By nightfall the elder has sold it.",
          memory: "Su Tang exposed the Golden Carp",
          echo: "She said it out loud, in front of everyone, and the Golden Carp's owner sold up by nightfall.",
        },
      ],
    },
    opening: {
      crowd: "The teahouse is so full that the pickers sit on the steps and the stairs and the roof, and someone has finally straightened the sign. Su Tang immediately makes them put it back.",
      guests: [
        { id: "linyue", line: "Lin Yue arrives with a basket of bandages “in case of crowds”, and Su Tang hugs her so hard that both of them drop it." },
        { id: "yaoling", line: "Yao Ling thanks every tea leaf individually before it goes into the pot. The queue does not mind. The queue has started thanking them too." },
      ],
      comeuppance: "The old Golden Carp manager comes in with his hat in his hands, asking for work, and Su Tang hires him to carry the basket by the door. “Everyone in this house has a name,” *she tells him.* “Even you.”",
    },
  },

  // ---------------------------------------------------------------- Ye Wan'er
  waner: {
    trouble: {
      type: "scandal",
      title: "The Countess Who Fainted",
      rival: "Madam Lacquer of the Nine Fragrances",
      scene:
        "A countess fainted at a banquet wearing Velvet Bottle jasmine, and by morning the whole city knows the perfumery is a poisoner's den. The rumour wears the scent of Madam Lacquer, whose Nine Fragrances lost half its ladies to Wan'er's front door. *Wan'er is laughing, but her fingers are white around a vial.* “My saint~ It's the one crime I didn't commit. Isn't that the most delicious insult?”",
      options: [
        {
          kind: "dread",
          label: "Send Madam Lacquer a gift: her own perfume.",
          outcome: "A single bottle of Nine Fragrances arrives on Madam Lacquer's pillow, uncorked, with your card. She retracts every word by noon and leaves the city by dusk.",
          memory: "Sent Madam Lacquer her own perfume",
          echo: "Madam Lacquer left the city with her own bottle unopened, and the ladies who whispered now queue at the front door.",
        },
        {
          kind: "duel",
          label: "Catch the man who dosed the countess.",
          outcome: "You wait in the banquet kitchen two nights running. On the second, a hired hand with a vial of Lacquer's essence meets your sword, and the countess's own guards drag him out.",
          memory: "Caught Madam Lacquer's poisoner",
          echo: "The poisoner hangs in the city's records now, with his patron's name beside his own.",
        },
        {
          kind: "trust",
          label: "“Give them a show, then.”",
          outcome: "*Her smile turns slow and wicked.* She cures the countess before the whole court, then names the poison, its maker and the shop it came from, curtain by curtain.",
          memory: "Wan'er staged Madam Lacquer's downfall",
          echo: "She cured the countess in public and named the real poisoner in the final act; the city applauded.",
        },
      ],
    },
    opening: {
      crowd: "Every lady of the city comes to the front door for jasmine, and every physician to the back door for cures, and for one night they meet in the middle and pretend not to recognise each other.",
      guests: [
        { id: "chilian", line: "Demoness Chi Lian sniffs every bottle on the counter, declares them all too weak, and buys twelve." },
        { id: "huaqian", line: "Hua Qian stands by the door with her arms folded, quietly checking every guest's sleeves for blades. She finds two. She keeps them." },
      ],
      comeuppance: "Madam Lacquer sends a wreath, unsigned. Wan'er sets it on the counter with a little card that reads Antidote available on request, and leaves it there all night.",
    },
  },

  // ---------------------------------------------------------------- Su Qingxue
  qingxue: {
    trouble: {
      type: "extortion",
      title: "The Censor's Tithe",
      rival: "Deacon Hu of the Alliance Censorate",
      scene:
        "Deacon Hu of the Righteous Alliance's Censorate has come to the hall with a ledger and six enforcers. Every sword taught outside an Alliance sect must pay a tithe, he says, and every student be registered as an Alliance disciple, or the hall is a bandit camp. *Qingxue stands between him and the children, very still.* “First: I will not register them. Second: I will not let him take them. Third: I would rather not cut down a deacon in front of twelve-year-olds.”",
      options: [
        {
          kind: "renown",
          label: "Write to the Alliance under your seal.",
          outcome: "A letter from the Sect Master who saved three border towns lands on the Alliance council's table. Deacon Hu is recalled for ‘a misreading of the statutes’ within the week.",
          memory: "Had Deacon Hu recalled",
          echo: "The Alliance withdrew its tithe with an apology so careful it took three pages.",
        },
        {
          kind: "duel",
          label: "Offer the deacon's champion a bout.",
          outcome: "His best enforcer steps into the yard. You disarm him in four moves, in front of every student, and hand his sword to the smallest of them. The deacon leaves without his ledger.",
          memory: "Disarmed Deacon Hu's champion",
          echo: "The students still re-enact the four moves every morning, and they always argue about the third.",
        },
        {
          kind: "trust",
          label: "“Your hall. Your answer.”",
          outcome: "*She turns to the deacon.* “First: show me the statute.” He cannot. “Second: then leave.” The children watch her and learn exactly how to say no.",
          memory: "Qingxue sent Deacon Hu away",
          echo: "She sent the deacon away with three sentences, and the students have been quoting her ever since.",
        },
      ],
    },
    opening: {
      crowd: "Border families walk for days to see the hall's opening: the children who once hid under wells now stand in rows of forty, swords at rest, waiting for her signal.",
      guests: [
        { id: "linyue", line: "Lin Yue has brought a basket of bandages for the bouts and ends up using them on a student who tripped over his own excitement." },
        { id: "yunxi", line: "Fairy Yun Xi watches the frost forms from the gate, and for a moment the mist around her turns to fine snow. “She teaches better than we were taught,” *she murmurs to you.*" },
      ],
      comeuppance: "Deacon Hu is there too, sent by the Alliance to watch and report. A ten-year-old asks him which statute he is here under. He has no answer, and spends the rest of the day being politely questioned by forty children.",
    },
  },

  // ---------------------------------------------------------------- Shen Lian
  shenlian: {
    trouble: {
      type: "sabotage",
      title: "No Cinnabar for the Indecent",
      rival: "Elder Gao of the Bamboo Sanctuary",
      scene:
        "Elder Gao of the Bamboo Sanctuary has written to every cinnabar merchant in the province: sell to the ‘indecent academy’ and lose the Sanctuary's custom for good. The furnace has been cold for three days. *Shen Lian is not smiling.* “Child, Gao is the man who burned my master's notes. He's still doing it, one merchant at a time.”",
      options: [
        {
          kind: "pay",
          label: "Buy a cinnabar mine. Just one.",
          outcome: "You buy a played-out mine in the hills and have it reopened. The ore is poor, but it is yours, and the furnace roars again by the week's end.",
          memory: "Bought a mine out from under Elder Gao",
          echo: "The academy digs its own cinnabar now, and Elder Gao's letters go unanswered by every merchant who matters.",
        },
        {
          kind: "dread",
          label: "Remind Elder Gao what you know.",
          outcome: "You send Elder Gao a single page in his own hand: the order to burn Grandmaster Ling Su's notes. Every merchant in the province receives a letter of retraction by morning.",
          memory: "Showed Elder Gao his own handwriting",
          echo: "Elder Gao's retraction hangs framed in the lecture hall; the students throw chalk at it.",
        },
        {
          kind: "trust",
          label: "“Out-argue him, teacher.”",
          outcome: "*Her smile comes back, slow and dangerous.* She invites Elder Gao to a public lecture on furnace theory and dismantles him for three hours before his own disciples. The merchants come back on their own.",
          memory: "Shen Lian out-argued Elder Gao",
          echo: "She lectured Elder Gao into silence before his own disciples, and two of them stayed behind to enrol.",
        },
      ],
    },
    opening: {
      crowd: "The academy's gates open to a crush of students, merchants and Sanctuary disciples in borrowed clothes, all pretending they came for the furnaces and not for the gossip.",
      guests: [
        { id: "guwen", line: "Gu Wen gives the opening lecture on dosage. Shen Lian interrupts him four times. He lets her. Afterwards they argue in the corridor for an hour, and both look happier than you have ever seen them." },
        { id: "yaoling", line: "Yao Ling wanders the herb store saying sorry to every jar, and Shen Lian, to everyone's surprise, lets her rename three of them." },
      ],
      comeuppance: "Elder Gao has sent his own nephew to enrol. Shen Lian accepts him at once, assigns him the furnace nearest hers, and gives him extra homework. “He'll find that much worse,” *she tells you, delighted.*",
    },
  },

  // ---------------------------------------------------------------- Bai Ruoxi
  ruoxi: {
    trouble: {
      type: "rival",
      title: "The Pure Lineage Blocks the Ring",
      rival: "the Hall of Pure Lineage",
      scene:
        "The Hall of Pure Lineage has posted enforcers on the road to the ring: no commoner may fight a clan heir, and no art may be learned by watching. The farm girl came back with a broken wrist, and not from the ring. *Ruoxi's arms are folded so tight her knuckles show.* “They want a fight. I want to give them one. That's not the same as being right.”",
      options: [
        {
          kind: "duel",
          label: "Climb into the ring against their heir.",
          outcome: "The Pure Lineage's heir accepts your challenge, sure of his blood. You beat him in front of three hundred people with a commoner's sword, and offer him a rematch on the fourth day. He does not take it.",
          memory: "Beat the Pure Lineage's heir",
          echo: "The Pure Lineage's heir never took his rematch, and the road to the ring has had no enforcers since.",
        },
        {
          kind: "dread",
          label: "Stand on the road yourself, and wait.",
          outcome: "You take a chair onto the road at dawn and simply sit there, watching the enforcers. By noon none of them is still standing at his post. By evening the Hall has sent an apology.",
          memory: "Cleared the Pure Lineage off the road",
          echo: "The enforcers left the road in a single morning, and nobody quite says why.",
        },
        {
          kind: "trust",
          label: "“Then be right. Fight it fairly.”",
          outcome: "*She lets the silence stand like a bout neither side will yield.* She issues an open challenge: any Pure Lineage heir, one bout, under the ring's rules. Six come. Six lose. All six ask for rematches.",
          memory: "Ruoxi beat six Pure Lineage heirs",
          echo: "Six clan heirs lost to her under the ring's rules, and four of them now train there.",
        },
      ],
    },
    opening: {
      crowd: "The ring's opening day draws a thousand people, clan heirs and farm girls on the same benches, and the rule over the gate is read aloud before the first bout: Every art is earned.",
      guests: [
        { id: "qinshuang", line: "Qin Shuang storms in, demands a bout, draws with Ruoxi for the third time in their lives, and then demands another. The crowd chants for both of them." },
        { id: "lengshuang", line: "Queen Leng Shuang watches from a plain bench at the back, uncrowned. When the farm girl wins her rematch, the Queen is the first to stand." },
      ],
      comeuppance: "The Pure Lineage's heir is in the challengers' queue, without his clan's colours. He loses his first bout to the farm girl and asks, stiffly, when the rematch is.",
    },
  },

  // ---------------------------------------------------------------- Ming Yue
  mingyue: {
    trouble: {
      type: "extortion",
      title: "The Man Who Sold Her",
      rival: "Boss Qiu of the Red Ferry",
      scene:
        "Boss Qiu of the Red Ferry has come to the barge with a contract older than her troupe: the barge was his, and so, he says, were the girl and her songs. He wants the takings, or the barge, or her. *Ming Yue strums one sour note and lets it hang.* “He's the man who bought me at nine, darling. I always wondered what he'd sound like. Flat, it turns out.”",
      options: [
        {
          kind: "pay",
          label: "Buy the old contract and burn it.",
          outcome: "You pay Qiu's price without haggling, and Ming Yue burns the contract in the barge's brazier while the troupe sings over it. Qiu leaves richer and somehow smaller.",
          memory: "Bought Boss Qiu's contract and burned it",
          echo: "The contract that sold her is ash in the barge's brazier, and the troupe sang it out.",
        },
        {
          kind: "dread",
          label: "Invite Boss Qiu to dinner, alone.",
          outcome: "You pour his wine yourself and tell him, conversationally, the names of every girl he ever sold and where each of them is now. He signs the barge over before dessert.",
          memory: "Took the barge back from Boss Qiu",
          echo: "Boss Qiu signed the barge over before dessert and has not been seen on the river since.",
        },
        {
          kind: "trust",
          label: "“Sing him something, then.”",
          outcome: "*She smiles, lazily.* That night she sings the song she wrote at nine to a full house, with Qiu in the front row, and names him in the last verse. The river boats refuse to carry him after that.",
          memory: "Ming Yue sang Boss Qiu off the river",
          echo: "She sang his name in the last verse, and no boat on the Crimson River will carry Boss Qiu now.",
        },
      ],
    },
    opening: {
      crowd: "The opera house's first night fills to the rafters: sect elders, river girls, deviating disciples with their masters, and a hush so deep that the river outside seems to slow to listen.",
      guests: [
        { id: "liuqing", line: "Liu Qing has the best seat in the house and spends the overture insisting that her eyes are fine; it is merely the orchid perfume again." },
        { id: "chilian", line: "Demoness Chi Lian applauds before the first song ends, loudly, and dares anyone in the house to object. No one does." },
      ],
      comeuppance: "There is one empty seat in the house, reserved under the name of the Red Ferry. Ming Yue leaves it empty all night, and plays one sour note toward it before the encore.",
    },
  },

  // ---------------------------------------------------------------- Hua Qian
  huaqian: {
    trouble: {
      type: "raid",
      title: "The Pavilion Wants Its Numbers",
      rival: "Madam Ruan, the Pavilion's Abacus",
      scene:
        "Madam Ruan, who keeps the Blood-Lotus Pavilion's accounts, has sent six knives to the rooftop hall in the night to take the children back. Hua Qian killed two. The rest ran, with a note: seven numbers outstanding. *She is cleaning her blade, slowly.* “She'll send more. I can keep killing them. The children shouldn't watch.”",
      options: [
        {
          kind: "duel",
          label: "Go to the Pavilion and collect the debt.",
          outcome: "You walk into the Pavilion's counting room at midnight and leave Madam Ruan's abacus broken across her desk. The ledger of the seven children leaves with you.",
          memory: "Broke Madam Ruan's abacus",
          echo: "Madam Ruan's ledger hangs in the training hall now, every page cut through.",
        },
        {
          kind: "dread",
          label: "Return her knives. All four. Personally.",
          outcome: "Madam Ruan wakes to find her four surviving knives asleep around her bed, unharmed, each holding a burned contract. She closes the account of the seven that morning.",
          memory: "Returned Madam Ruan's knives",
          echo: "Madam Ruan closed the account of the seven children the same morning she woke among her own knives.",
        },
        {
          kind: "trust",
          label: "“Teach them. Then we go together.”",
          outcome: "*She looks at you from very still shadow.* The children stand watch on the roof, as she taught them. When the next knives come, the children see them first, and Hua Qian is waiting.",
          memory: "Hua Qian's students held the roof",
          echo: "The children held the roof the night the knives came back, and none of them flinched.",
        },
      ],
    },
    opening: {
      crowd: "On the night of the full moon, the rooftop hall is lit by a hundred lanterns, and children who once had numbers call their names out one by one across the roofs of the Gorge.",
      guests: [
        { id: "mingyue", line: "Ming Yue plays a song for every name. She runs out of songs. She starts writing new ones on the spot." },
        { id: "liuqing", line: "Liu Qing hands the brokers at the door a sealed list of every buyer they have ever sold to. The brokers go pale and start bringing children in instead." },
      ],
      comeuppance: "Madam Ruan sends a child to the door with a message, and the child does not go back. Hua Qian gives her a name before the message is even read.",
    },
  },

  // ---------------------------------------------------------------- Xie Wuyou
  xiewuyou: {
    trouble: {
      type: "fire",
      title: "A Fire on the First Shelf",
      rival: "Lord Meng, the disgraced prefect",
      scene:
        "Someone set fire to the first shelf last night, and the records of three villages are ash. The tinder was soaked in a prefecture's lamp oil; the villages' records named the prefect who starved them, Lord Meng. *Xie Wuyou is smiling at the ashes, which is never good for anyone.* “My lord. He has given me a great gift: he has told me which records frighten him most.”",
      options: [
        {
          kind: "pay",
          label: "Fund copyists to rebuild every page.",
          outcome: "A hundred copyists sit down at once. In a month the three villages' records are back, in four copies, in four cities, and Lord Meng's name is in every one.",
          memory: "Rebuilt what Lord Meng burned, fourfold",
          echo: "The burned shelf was copied four times over, and Lord Meng's name now sits in four cities.",
        },
        {
          kind: "renown",
          label: "Hold a public reading of what survived.",
          outcome: "You stand in the square and read the surviving pages aloud yourself. The villagers fill in the rest from memory. Lord Meng is arrested by his own guards before you reach the end.",
          memory: "Read Lord Meng's crimes aloud",
          echo: "The village elders recited the burned pages from memory in the square, and Lord Meng's own guards arrested him.",
        },
        {
          kind: "trust",
          label: "“Finish your scheme, strategist.”",
          outcome: "*The fan opens.* Three weeks later, Lord Meng's own accounts arrive at the Archive, delivered by his treasurer, who has decided he prefers to be a witness.",
          memory: "Xie Wuyou turned Lord Meng's treasurer",
          echo: "Lord Meng's treasurer delivered his master's accounts to the Archive himself, and stayed on as its doorkeeper.",
        },
      ],
    },
    opening: {
      crowd: "Scholars, clerks and village elders crowd the Archive's opening, and for once the loudest sound in a library is the arguing.",
      guests: [
        { id: "qingmo", line: "Qing Mo reads the shelves with open hunger, annotating nothing, which for her is the highest praise there is." },
        { id: "qingcheng", line: "Gu Qingcheng audits the Archive's accounts in the middle of the opening and pronounces them flawless. Xie Wuyou bows. She does not believe him for a moment, and they both enjoy it." },
      ],
      comeuppance: "Lord Meng's records have a shelf of their own, labelled in Xie Wuyou's precise hand: Kindling, returned. Visitors read it more than any other.",
    },
  },

  // ---------------------------------------------------------------- Chi Lian
  chilian: {
    trouble: {
      type: "sabotage",
      title: "The Poisoned Pool",
      rival: "the Iron Gourd Sect",
      scene:
        "The Iron Gourd Sect's pool turned black during a treaty soak, and three elders came out spitting blood and accusations. Chi Lian found the poison in the inflow pipe, brewed in the Iron Gourd's own style: they poisoned themselves to break the treaty and blame her. *She lounges in the steam, perfectly calm and perfectly furious.* “Boy, three hundred years ago I'd have boiled them in it. I'm trying to be civilised. It's harder.”",
      options: [
        {
          kind: "dread",
          label: "Return the poison to the Iron Gourd.",
          outcome: "You have the rest of the poison bottled and delivered to the Iron Gourd's patriarch, sealed, with a note: Yours, I think. The Iron Gourd signs the treaty the next morning without reading it.",
          memory: "Returned the Iron Gourd's poison",
          echo: "The Iron Gourd signed without reading a line, and still flinches whenever someone pours water.",
        },
        {
          kind: "duel",
          label: "Catch the elder who poured it.",
          outcome: "You wait in the pipe tunnels, and the poisoner comes back to clean up. You drag him into the treaty hall by the collar, and the other five sects watch him confess.",
          memory: "Caught the Iron Gourd's poisoner",
          echo: "The poisoner confessed before five sects, and the Iron Gourd's seat at the treaties has been empty since.",
        },
        {
          kind: "trust",
          label: "“Be civilised. Viciously.”",
          outcome: "*She laughs.* She invites all six sects to a new soak in a clean pool and, halfway through, has the Iron Gourd's own poison recipe read aloud. The other five sects sign against the Iron Gourd on the spot.",
          memory: "Chi Lian turned five sects on the Iron Gourd",
          echo: "She had the poison recipe read aloud in a full bath, and five sects signed against the Iron Gourd while still in the water.",
        },
      ],
    },
    opening: {
      crowd: "Six sects' elders soak shoulder to shoulder on the opening night, lanterns hanging over every terrace, and the Gorge's oldest feuds are settled in water up to their chins.",
      guests: [
        { id: "mingyue", line: "Ming Yue plays on the highest terrace, and the sound carries over the steam so sweetly that two rival patriarchs agree on a border without noticing." },
        { id: "waner", line: "Ye Wan'er tests every pool for poison with a dramatic flourish and finds none. She seems disappointed." },
      ],
      comeuppance: "The Iron Gourd's patriarch is allowed to soak in the shallowest pool, alone, under a lantern labelled Guests of Uncertain Character. He stays all night. The water is very good.",
    },
  },

  // ---------------------------------------------------------------- Gu Qingcheng
  qingcheng: {
    trouble: {
      type: "extortion",
      title: "The Comptroller's Audit",
      rival: "Comptroller Wei of the Jade Exchange",
      scene:
        "Comptroller Wei of the Jade Exchange has declared the counting-house unlicensed and frozen its strongboxes, pending an audit that will take, he says, five or six years. Every freed courtesan who borrowed from it now owes the Exchange instead. *Gu Qingcheng sets down her brush with a soft click.* “A proposal, Sect Master: he is not interested in the law. He is interested in what I will pay. Shall we disappoint him?”",
      options: [
        {
          kind: "pay",
          label: "Pay the licence fee, in full, in public.",
          outcome: "You pay the fee in coin, in the Exchange's hall, before every merchant in the Metropolis, and demand a receipt. Comptroller Wei signs it with every eye on his hand.",
          memory: "Paid off Comptroller Wei, with witnesses",
          echo: "The licence hangs over the counter with Comptroller Wei's trembling signature, and every merchant saw him sign it.",
        },
        {
          kind: "renown",
          label: "Lend the counting-house your name.",
          outcome: "Your seal goes over the door: the Sect Master stands surety for every loan. The Exchange's council overrules its comptroller within the day.",
          memory: "Put your seal over Comptroller Wei's freeze",
          echo: "Your seal over the door ended the audit in a day, and borrowers now queue beneath it.",
        },
        {
          kind: "trust",
          label: "“Audit him back.”",
          outcome: "*A smile like a sealed bargain.* She produces Comptroller Wei's own accounts, with every bribe in red silk thread. The freeze lifts within the hour; Wei retires by evening.",
          memory: "Qingcheng audited Comptroller Wei",
          echo: "She audited the comptroller in an afternoon, and he retired to the country before the ink dried.",
        },
      ],
    },
    opening: {
      crowd: "Half the Metropolis comes to watch the bonfire of contracts at the counting-house doors: former courtesans, clerks and concubines in their best robes, each throwing in the paper that once owned them.",
      guests: [
        { id: "zhaolinyu", line: "Zhao Linyu appraises the bonfire with her loupe and declares it the most valuable fire she has ever seen. *Click.* “Projected return: priceless.”" },
        { id: "fengzhi", line: "Princess Feng Zhi throws in a contract of her own, an old betrothal agreement, and watches it burn with her seal resting against her lips." },
      ],
      comeuppance: "Comptroller Wei's own debts have been bought up, quietly, by the counting-house. Gu Qingcheng offers him a loan at fair interest. He accepts, and has to thank her in front of everyone.",
    },
  },

  // ---------------------------------------------------------------- Zhao Linyu
  zhaolinyu: {
    trouble: {
      type: "scandal",
      title: "The Forged Cauldron",
      rival: "the Gilded Eye appraisers",
      scene:
        "A bronze cauldron the Hall valued at a fortune turned out to be a forgery, and the Gilded Eye, the Metropolis's oldest appraisers, are telling every buyer the Honest Scale has no eye at all. Two auctions have been cancelled. *Click. Click. Click.* “Noted: the forgery was perfect. Too perfect. Someone wanted it to pass through my Hall, and someone else knew exactly when to expose it.”",
      options: [
        {
          kind: "pay",
          label: "Refund the buyer, double, with your seal.",
          outcome: "The buyer gets twice his money and a letter from the Sect Master apologising on the Hall's behalf. He tells everyone, loudly. The auctions resume.",
          memory: "Refunded the Gilded Eye's forgery double",
          echo: "The Hall refunded the forged cauldron twice over, and the buyer has become its loudest advocate.",
        },
        {
          kind: "dread",
          label: "Have the forger found. Quietly.",
          outcome: "The forger is found by morning, in a cellar the Gilded Eye rents, with the moulds still warm. He is very eager to tell you everything.",
          memory: "Found the Gilded Eye's forger",
          echo: "The forger's moulds were found in the Gilded Eye's own cellar, and he told everyone who paid him.",
        },
        {
          kind: "trust",
          label: "“Appraise the appraisers.”",
          outcome: "*She smiles, which is rarer than any treasure.* She has every lot the Gilded Eye sold in ten years re-examined under the Second Look Rule. Eleven are forgeries. All eleven bear the Gilded Eye's seal.",
          memory: "Linyu exposed the Gilded Eye's forgeries",
          echo: "Under the Second Look Rule, eleven of the Gilded Eye's own lots turned out to be forgeries.",
        },
      ],
    },
    opening: {
      crowd: "Merchants from four provinces crowd the auction house to watch the Hall's seal pressed into its first standard ledger, and nobody bids on anything until it is done.",
      guests: [
        { id: "qingcheng", line: "Gu Qingcheng examines the seal, finds no flaw, and offers to insure every lot that bears it. Zhao Linyu counts the premium and, for once, does not haggle." },
        { id: "fengzhi", line: "Princess Feng Zhi buys the first lot under the new seal, a cracked jade cup, and declares it a gift between courts. Nobody knows which court. That is the point." },
      ],
      comeuppance: "The Gilded Eye's old master comes to the Hall to have his own collection appraised. Zhao Linyu prices it honestly, which is to say very low, and gives him a receipt. *Click.*",
    },
  },

  // ---------------------------------------------------------------- Liu Qing
  liuqing: {
    trouble: {
      type: "sabotage",
      title: "The Lanterns Go Dark",
      rival: "the Salt Lords of the eastern port",
      scene:
        "In the eastern port, someone snuffed the lantern, and a hunters' convoy sold its cores at a third of their worth to the Salt Lords, who own every warehouse on that quay. Two more lanterns went dark this week. *Liu Qing hums, but the tune is wrong.* “Shall we say someone dislikes customers who know what their goods are worth? I could answer them. I'd rather you chose how, patron.”",
      options: [
        {
          kind: "pay",
          label: "Buy the quay's warehouses at a premium.",
          outcome: "You buy the warehouses through three intermediaries, and the Salt Lords sell, pleased with the price, before learning who bought them. Every lantern on the quay is relit by your stewards.",
          memory: "Bought the quay from the Salt Lords",
          echo: "The eastern quay is hers now, warehouse by warehouse, and its lantern never goes out.",
        },
        {
          kind: "dread",
          label: "Snuff the Salt Lords' lamps instead.",
          outcome: "Over one night, every lamp in every Salt Lord's house goes out at once, and stays out, however often it is relit. On the third night they come to Liu Qing to ask what they have done wrong.",
          memory: "Put out the Salt Lords' lamps",
          echo: "The Salt Lords sat in the dark for three nights before they learned to leave her lanterns alone.",
        },
        {
          kind: "trust",
          label: "“Tell me what you'd whisper.”",
          outcome: "*She leans close, and tells you, and then she tells everyone else.* By the week's end every port knows which Salt Lord has been cheating the others, and they are too busy ruining each other to touch a lantern.",
          memory: "Liu Qing set the Salt Lords on each other",
          echo: "One whisper set the Salt Lords at each other's throats, and no one has touched her lanterns since.",
        },
      ],
    },
    opening: {
      crowd: "On the night every port is lit, the long table seats a hundred, and every guest leaves knowing one secret they did not arrive with.",
      guests: [
        { id: "mingyue", line: "Ming Yue plays at the head of the table again, and steals half the room again, and Liu Qing watches her do it with obvious delight." },
        { id: "qingcheng", line: "Gu Qingcheng sits opposite Liu Qing all evening, and the two of them trade secrets so politely that nobody else at the table understands a word." },
      ],
      comeuppance: "The Salt Lords have been seated at the end of the table, given excellent wine and nothing to say. They leave having said three things more than they meant to. Liu Qing writes all three down.",
    },
  },

  // ---------------------------------------------------------------- Lu Chen
  luchen: {
    trouble: {
      type: "raid",
      title: "The Black Ridge Comes Calling",
      rival: "the Black Ridge Bandits",
      scene:
        "The Black Ridge Bandits lost three raids to errants who slept at the hall, so they came for the hall itself: forty riders, burning arrows, and a message nailed to the open door. Nobody died, but the kitchen is gone and two dogs are missing. *Lu Chen's sleeves are scorched and his voice is very small.* “Big Brother... Master always said an open door is a promise. I don't want to break it. But I don't know how to keep it either.”",
      options: [
        {
          kind: "duel",
          label: "Ride to the Black Ridge with him.",
          outcome: "You ride up to the bandits' fort with Lu Chen at your side and leave it a ruin by dawn. The two dogs come home with you, and so do eleven captives the bandits were holding.",
          memory: "Rode on the Black Ridge with Lu Chen",
          echo: "You and Lu Chen brought back two dogs and eleven captives from the Black Ridge, and the hall's door was rebuilt wider.",
        },
        {
          kind: "renown",
          label: "Call every errant who ever slept there.",
          outcome: "You send word down every road, and within a week sixty swordsmen arrive to rebuild the kitchen and stand watch. The Black Ridge dissolves rather than face them.",
          memory: "Called sixty errants against the Black Ridge",
          echo: "Sixty errants answered your call and rebuilt the kitchen, and the Black Ridge Bandits scattered without a fight.",
        },
        {
          kind: "trust",
          label: "“Keep the door open. You'll know.”",
          outcome: "*He thinks hard, then grins.* He leaves the door open and a bowl of dumplings on the step. Three of the bandits come in from the rain that week, ashamed and hungry. They are errants now.",
          memory: "Lu Chen fed the Black Ridge until it broke",
          echo: "Three of the Black Ridge Bandits came in from the rain and stayed, and the rest of the gang fell apart without them.",
        },
      ],
    },
    opening: {
      crowd: "Errants from every province come to carve the oath on the wall, and the hall's open door has to be propped with a sword to let them all through.",
      guests: [
        { id: "hanfeng", line: "Han Feng brings a cask, taps it twice, and pours for every errant in the hall. “Kid's done good,” *he tells you.* “Heh. Don't tell him I said so.”" },
        { id: "baizhan", line: "Bai Zhan nods to Lu Chen, then to the wall, then to you. He carves his name in small, careful strokes, under the line about bringing everyone home." },
      ],
      comeuppance: "One of the carvers on the oath wall was a Black Ridge bandit a season ago. He carves his name very slowly, and Lu Chen stands beside him the whole time, as if it were the most normal thing in the world.",
    },
  },

  // ---------------------------------------------------------------- Han Feng
  hanfeng: {
    trouble: {
      type: "extortion",
      title: "An Unlicensed Militia",
      rival: "Magistrate Lou of the Garrison Road",
      scene:
        "Magistrate Lou of the Garrison Road has declared the tempering yard an unlicensed militia. He will close it, he says, unless a ‘licence’ is paid to him every month, and he has started fining old soldiers for drinking together. *Tap, tap on the gourd, slower than usual.* “Sect Master. Thirty years I held walls for men like him. Don't much feel like paying him for it now. Heh.”",
      options: [
        {
          kind: "pay",
          label: "Pay the licence once, then buy his debts.",
          outcome: "You pay the first licence, then quietly buy every note the magistrate owes. The second month, he finds he owes the yard money, and the fines stop.",
          memory: "Bought up Magistrate Lou's debts",
          echo: "Magistrate Lou owes the yard money now, and the old soldiers drink together without fines.",
        },
        {
          kind: "dread",
          label: "Let the old soldiers visit his yamen.",
          outcome: "Two hundred grey-haired veterans walk to the magistrate's hall and simply stand outside it, in perfect ranks, saying nothing, for a day and a night. The licence is withdrawn the next morning.",
          memory: "Stood two hundred veterans at Lou's door",
          echo: "Two hundred veterans stood silent outside Magistrate Lou's hall, and the licence was withdrawn by morning.",
        },
        {
          kind: "trust",
          label: "“Hold the line your way, old man.”",
          outcome: "*He scratches his jaw, then grins.* He invites the magistrate to the yard for a drink and a spar, and lets the magistrate's own guards line up to learn how to take a hit. By the week's end they won't close the yard.",
          memory: "Han Feng won Lou's guards over",
          echo: "Magistrate Lou's own guards train in the yard now, and they'd sooner arrest him than close it.",
        },
      ],
    },
    opening: {
      crowd: "Old soldiers from every garrison road fill the bar on the night the last branch opens, and someone counts thirty-two cups on the high shelf, and the whole bar goes quiet for a moment.",
      guests: [
        { id: "luchen", line: "Lu Chen salutes the shelf, then the cups, then Han Feng, who swats him on the back of the head and pours him a cup anyway." },
        { id: "yanfeiyan", line: "Yan Feiyan arrives at parade rest and does not sit until every veteran has a full bowl. Then he sits beside Han Feng, and the two old soldiers say nothing for a long, companionable time." },
      ],
      comeuppance: "Magistrate Lou has been invited. He drinks at the end of the bar, alone, and nobody fines him. That, Han Feng says, is worse.",
    },
  },

  // ---------------------------------------------------------------- Fairy Yun Xi
  yunxi: {
    trouble: {
      type: "sabotage",
      title: "The Geomancer Returns",
      rival: "Geomancer Shi",
      scene:
        "Geomancer Shi, who advised draining the spring all those years ago, has come back with a patron's commission to sink a new well upstream and drain it again for a nobleman's pleasure garden. The water is already lower. *Mist gathers thickly around Yun Xi's sleeves.* “A guardian rarely asks, Sect Master. I find I am asking twice in one season. It is unbecoming. I do not care.”",
      options: [
        {
          kind: "renown",
          label: "Have the valley petition the court.",
          outcome: "Every family in the valley signs a petition under your seal, and the nobleman's commission is revoked before the well is half dug. Geomancer Shi is invited to leave the province.",
          memory: "Had Geomancer Shi's commission revoked",
          echo: "The valley's petition stopped the well upstream, and Geomancer Shi has left the province.",
        },
        {
          kind: "dread",
          label: "Ask the geomancer to read your fate.",
          outcome: "You sit across from Geomancer Shi and ask him to read your fate. He looks into your eyes for a long moment, and then he fills in his own well with his bare hands.",
          memory: "Let Geomancer Shi read your fate",
          echo: "Geomancer Shi filled in his own well after reading your fate, and has not spoken of it since.",
        },
        {
          kind: "trust",
          label: "“Then stop holding back, Fairy.”",
          outcome: "*For a moment she looks almost startled.* Then the mist comes down off the mountain like a tide, and for three days no one can find the well, the geomancer, or the road home. On the fourth, Shi leaves, and the water rises.",
          memory: "Yun Xi lost Geomancer Shi in the mist",
          echo: "She stopped holding the mist back for three days, and Geomancer Shi found his way out only when she let him.",
        },
      ],
    },
    opening: {
      crowd: "Cultivators from every province sit on the banks of the still water for its opening, and the only sound for an hour is the lotuses unfolding.",
      guests: [
        { id: "linyue", line: "Lin Yue walks the whole way from Cloudpeak again, and sits at Yun Xi's feet with her chin on her knees, exactly as she did when she was small." },
        { id: "xuanji", line: "Matron Xuan Ji pours tea for the whole bank without being asked. “Mm. Good water,” *she says to Yun Xi.* It is the highest praise either of them has ever given anyone." },
      ],
      comeuppance: "Geomancer Shi's old well upstream has been filled and planted with lotus. Yun Xi has had a small sign set beside it: Advice, declined.",
    },
  },

  // ---------------------------------------------------------------- Bai Zhan
  baizhan: {
    trouble: {
      type: "raid",
      title: "Ambush at the Fourth Pass",
      rival: "the Nine-Hook Gang",
      scene:
        "The Nine-Hook Gang hit a caravan at the fourth pass: two wagons burned, one rider wounded, and a challenge left on the waystation door. They want a toll, or the passes. *Bai Zhan polishes the spearhead and counts a new nick under his breath.* “Captain. Everyone came home. Barely. Next time, not everyone will.”",
      options: [
        {
          kind: "duel",
          label: "Ride escort on the next run yourself.",
          outcome: "You ride beside him on the next run, and the Nine-Hook Gang makes the mistake of trying again. Neither of you speaks during the fight. Afterwards he nods. That is all, and it is enough.",
          memory: "Broke the Nine-Hook Gang at the fourth pass",
          echo: "The Nine-Hook Gang tried the fourth pass once more, while you rode escort; they have not tried it since.",
        },
        {
          kind: "pay",
          label: "Fund a fortified waystation on every pass.",
          outcome: "Stone walls go up on all seven passes in a season, with archers on every roof. The Nine-Hook Gang starves for want of a road to rob.",
          memory: "Walled the Nine-Hook Gang off the passes",
          echo: "Every pass has a walled waystation now, and the Nine-Hook Gang has gone hungry.",
        },
        {
          kind: "trust",
          label: "“Your company. Your call, brother.”",
          outcome: "*A long pause. A nod.* He disappears for six days. When he returns, he has the Nine-Hook Gang's hooks, all nine, in a sack, and one new nick in the spear. He tells you its story that night.",
          memory: "Bai Zhan brought back all nine hooks",
          echo: "He came back with all nine hooks in a sack, and the newest nick in the spear is the one he talks about most.",
        },
      ],
    },
    opening: {
      crowd: "Every rider of the Seven Passes Company comes home for the depot's opening, with their families, and the gate's four words are read aloud by a girl who was once kept alive on bandit pass in winter.",
      guests: [
        { id: "luchen", line: "Lu Chen salutes every wagon as it rolls in, then tries to salute the horses, then gets kicked, and laughs about it for an hour." },
        { id: "tieshan", line: "Tie Shan knocks twice on the depot's gate, approves, and quietly reinforces one hinge while nobody is looking." },
      ],
      comeuppance: "The nine hooks of the Nine-Hook Gang hang on the depot wall as coat pegs. The riders hang their cloaks on them every night without a second thought.",
    },
  },

  // ---------------------------------------------------------------- Princess Feng Zhi
  fengzhi: {
    trouble: {
      type: "extortion",
      title: "The Second Prince's Tariff",
      rival: "the Second Prince's Harbour Office",
      scene:
        "Her elder brother, the Second Prince, has opened a Harbour Office on the breakwater and levied a tariff on every ship that berths at her pier, ‘for the defence of the realm’. Ships are turning back. *The jade seal taps once against her lips, very hard.* “It is decreed that our brother is an idiot. I would like your help making that official.”",
      options: [
        {
          kind: "pay",
          label: "Pay every ship's tariff for a season.",
          outcome: "Every captain who berths is reimbursed by your stewards before he leaves the pier. The ships keep coming, and the Second Prince's tariff becomes a gift from him to you.",
          memory: "Made the Second Prince's tariff a gift",
          echo: "For a whole season the Second Prince's tariff only paid for your ships, and the court laughed at him for it.",
        },
        {
          kind: "renown",
          label: "Berth your own fleet at her pier.",
          outcome: "Your sect's ships sail into the harbour flying your banner, and the Harbour Office does not dare tax them. Every merchant captain asks to sail under your flag. The tariff collapses within a month.",
          memory: "Sailed past the Second Prince's tariff",
          echo: "Your banner sailed in untaxed, and the Second Prince's Harbour Office closed for lack of anyone to tax.",
        },
        {
          kind: "trust",
          label: "“Your move, Princess.”",
          outcome: "*She smiles behind her seal.* She invites the Second Prince to play weiqi on the lighthouse roof, and lets him win the game while she takes his tariff office in the margins of the treaty they sign afterwards.",
          memory: "Feng Zhi won the harbour at weiqi",
          echo: "She let the Second Prince win at weiqi and took his tariff office in the treaty's margins.",
        },
      ],
    },
    opening: {
      crowd: "Half the sea trade of the south sails in for the harbour's naming, and every ship dips its flag as it passes the lighthouse where she stands.",
      guests: [
        { id: "zhaolinyu", line: "Zhao Linyu appraises the harbour's value aloud for the crowd, then stops partway and declares it, for the first time in her life, priceless." },
        { id: "qingcheng", line: "Gu Qingcheng presents a ledger of the berthing fees, already balanced, with one line underlined in red: Paid by our brothers." },
      ],
      comeuppance: "Both of her brothers' fleets berth at the harbour for its naming, and pay full fees, and are given the furthest piers. The Second Prince's flagship is assigned the berth beside the fish market.",
    },
  },

  // ---------------------------------------------------------------- Yao Ling
  yaoling: {
    trouble: {
      type: "raid",
      title: "The Basket Men",
      rival: "the Basket Men",
      scene:
        "Root poachers came in the night and tore up four beds by the roots, every plant, for a buyer who pays by the basket. The little signs saying thank you are trampled into the mud. *Yao Ling is kneeling among the holes, very small, very quiet.* “Sunlight... they did it the old way. The way they did it to my brothers and sisters. I don't know if I can say thank you to anyone today.”",
      options: [
        {
          kind: "duel",
          label: "Wait for the Basket Men at night.",
          outcome: "They come back the next night for the rest. You are waiting. By morning their baskets are full of their own broken spades, and their buyer's name is on a slip in your sleeve.",
          memory: "Ran off the Basket Men",
          echo: "The Basket Men came back once and left with their own broken spades, and their buyer has stopped buying.",
        },
        {
          kind: "dread",
          label: "Visit the buyer who pays by the basket.",
          outcome: "You visit the herb merchant who bought the roots and admire his stock, slowly, by name, plant by plant. He replants all four beds himself, by hand, and says thank you to every leaf.",
          memory: "Made the Basket Men's buyer replant",
          echo: "The merchant who bought the roots replanted every bed himself, saying thank you to each leaf, and Yao Ling watched every minute.",
        },
        {
          kind: "trust",
          label: "“Ask the garden what it wants.”",
          outcome: "*She sniffs, then puts her palms on the soil.* The next night the Basket Men find the garden's roots have grown up through their path, thick as wrists. They do not come back. The beds grow back on their own, thanking her.",
          memory: "Yao Ling's garden drove off the Basket Men",
          echo: "The garden grew its roots across the poachers' path, and the torn beds grew back on their own.",
        },
      ],
    },
    opening: {
      crowd: "Herbalists from three provinces gather at the garden's gate on opening day, and every one of them takes a leaf, leaves the root, and says thank you out loud.",
      guests: [
        { id: "xiuyin", line: "Xiu Yin has drawn a new array along the garden's wall. When Yao Ling hugs her, she goes so red that the soil warms by a degree." },
        { id: "sutang", line: "Su Tang brings a pot of tea made from the garden's own leaves and pours a cup for every bed. “Between you and me,” *she whispers to a ginseng,* “you're the best one.”" },
      ],
      comeuppance: "One of the Basket Men has come back, alone, and he is weeding the furthest bed. He says thank you to every weed before he pulls it. Yao Ling says he is learning.",
    },
  },

  // ---------------------------------------------------------------- Xiu Yin
  xiuyin: {
    trouble: {
      type: "scandal",
      title: "Declared Heretical",
      rival: "Elder Fang of the Array Registry",
      scene:
        "Elder Fang of the Alliance's Array Registry has declared her teacher's arrays heretical: poetry is not a method, he says, and an academy that teaches it is a danger to every disciple near a breakthrough. Two students' families have withdrawn them. *Xiu Yin holds her flute in both hands and says nothing for a long time.* “…He was my teacher's rival. He is still… losing to him. I think.”",
      options: [
        {
          kind: "renown",
          label: "Break through under her array, in public.",
          outcome: "You step into the steadying array before a crowd of Alliance elders and pass a layer's threshold as smoothly as breathing. Elder Fang's ruling is quietly withdrawn.",
          memory: "Proved Elder Fang wrong in public",
          echo: "You broke through inside her array before half the Alliance, and Elder Fang's ruling is quietly forgotten.",
        },
        {
          kind: "dread",
          label: "Ask Elder Fang to test it himself.",
          outcome: "You invite Elder Fang to sit inside the array and break through under it, if he dares. He looks at you, then at the array, and withdraws his ruling on the spot.",
          memory: "Dared Elder Fang into the array",
          echo: "Elder Fang would not sit in the array with you watching, and withdrew his ruling instead.",
        },
        {
          kind: "trust",
          label: "“Say it the way he would have.”",
          outcome: "*She lifts the flute.* She answers the Registry not with an essay but with an array, drawn in poetry, that proves every one of Fang's objections wrong. Even his own disciples copy it.",
          memory: "Xiu Yin answered Elder Fang in verse",
          echo: "She answered the Registry with an array written as a poem, and Elder Fang's own disciples copied it out.",
        },
      ],
    },
    opening: {
      crowd: "Forty students in grey robes stand under the gate with her teacher's name on it, and passing Alliance elders stop on the road to read it, and some of them bow.",
      guests: [
        { id: "yaoling", line: "Yao Ling has grown a vine of tiny white flowers along every line of the gate's array. Xiu Yin says it is inefficient. She does not take it down." },
        { id: "xuanji", line: "Matron Xuan Ji stands a long time before the teacher's name. Then she pours a cup of tea, sets it on the gate's step, and leaves it there." },
      ],
      comeuppance: "Elder Fang has sent a disciple to enrol. Xiu Yin accepts him without a word, and at his first lesson she makes him read his master's ruling aloud, and then her answer. He chooses the answer.",
    },
  },

  // ---------------------------------------------------------------- Gu Wen
  guwen: {
    trouble: {
      type: "plague",
      title: "Flux in the Camps",
      rival: "Quartermaster Bao",
      scene:
        "A flux has gone through the disciples' camps along the Azure Mist road, and the tents are overwhelmed. Worse: Quartermaster Bao, who supplies the camps, has been selling watered vinegar as disinfectant and boiled rags as clean linen. *Gu Wen has not sat down in two days.* “Hm. The disease is honest, Brother. I can treat honest. I cannot treat a man who sells dirty linen to the dying.”",
      options: [
        {
          kind: "pay",
          label: "Buy clean supplies from three provinces.",
          outcome: "Wagons of real vinegar and boiled linen roll in within the week, paid at any price. The flux breaks, and Bao's contracts go to the tents' own buyers.",
          memory: "Bought Quartermaster Bao out of the camps",
          echo: "The flux broke on clean linen from three provinces, and Quartermaster Bao lost every contract on the road.",
        },
        {
          kind: "dread",
          label: "Have Quartermaster Bao drink his vinegar.",
          outcome: "You invite Quartermaster Bao to the tents and offer him a cup of his own disinfectant, courteously, and wait. He does not drink. He confesses instead, and pays for the real supplies himself.",
          memory: "Offered Quartermaster Bao his own vinegar",
          echo: "Quartermaster Bao would not drink his own vinegar, and paid for the real supplies out of his own purse.",
        },
        {
          kind: "trust",
          label: "“Write the folio for this, doctor.”",
          outcome: "*A pause. Then he takes out a fresh page.* He writes a protocol in a night, and his medics follow it to the letter; every patient survives, and his notes on Bao's vinegar go to every camp commander in the province.",
          memory: "Gu Wen's folio beat Quartermaster Bao",
          echo: "His new protocol saved every patient, and his notes on Bao's vinegar went to every camp commander.",
        },
      ],
    },
    opening: {
      crowd: "Medics from five provinces gather at the first tent for the opening of the last; most of them were his patients first, and all of them are carrying copies of the folio.",
      guests: [
        { id: "shenlian", line: "Shen Lian corrects one more dosage in the master folio, in red ink, in front of everyone. Gu Wen reads it, sighs, and initials it." },
        { id: "linyue", line: "Lin Yue checks the linen in every tent and declares it tidy. Gu Wen nods once. From him, that is a medal." },
      ],
      comeuppance: "Quartermaster Bao has been hired to wash the linen, under supervision. He is, Gu Wen reports, finally following instructions.",
    },
  },

  // ---------------------------------------------------------------- Matron Xuan Ji
  xuanji: {
    trouble: {
      type: "rival",
      title: "The Marquis Wants a Fence",
      rival: "the Marquis of Lan",
      scene:
        "The Marquis of Lan has decided the garden would suit him as a private retreat. He has offered to buy it, been refused, and has now sent men to put up a fence around ‘his’ end of the Spring Heart. *Matron Xuan Ji pours the tea first, exactly as long as it needs.* “Young man. Two centuries, and I have never once built a fence. I don't intend to learn from a marquis.”",
      options: [
        {
          kind: "renown",
          label: "Take the Marquis's seat at the garden.",
          outcome: "You sit on the bench by his fence every morning, in full view, with a cup of her tea. Within a week the province has decided the garden belongs to the Sect Master's friend. The fence comes down.",
          memory: "Sat the Marquis of Lan's fence down",
          echo: "You sat beside the Marquis's fence until the whole province called the garden yours, and the fence came down.",
        },
        {
          kind: "dread",
          label: "Invite the Marquis to tea. Your tea.",
          outcome: "You pour the Marquis a cup and tell him how long it has steeped, and what else has steeped beside it, and for how long. He removes his fence himself, panel by panel.",
          memory: "Poured the Marquis of Lan a cup",
          echo: "The Marquis of Lan took down his own fence after one cup of tea with you, and still won't say what you told him.",
        },
        {
          kind: "trust",
          label: "“Out-wait him, Matron.”",
          outcome: "*She smiles over her cup.* She does nothing at all. The fence rots in the spring mist. The Marquis's men grow old waiting. The Marquis gives up within a season; she was prepared to wait a century.",
          memory: "Xuan Ji out-waited the Marquis of Lan",
          echo: "She out-waited the Marquis of Lan in a single season; his fence posts are firewood now.",
        },
      ],
    },
    opening: {
      crowd: "The Spring Heart Tea Garden opens without a ceremony at all: she simply pours, and the benches fill, and nobody speaks above a murmur until the evening mist comes down.",
      guests: [
        { id: "xiuyin", line: "Xiu Yin fusses over the kettles, and Matron Xuan Ji lets her, and pretends not to enjoy it, and enjoys it enormously." },
        { id: "yunxi", line: "Fairy Yun Xi brings water from the still spring as a gift. Matron Xuan Ji brews it, tastes it, and says nothing for a very long time, which is how you know it was perfect." },
      ],
      comeuppance: "The Marquis of Lan has come too, without his men, and been given a bench like anyone else. He waits an hour for his tea, exactly as long as it needs. He does not complain.",
    },
  },

  // ---------------------------------------------------------------- Qin Shuang
  qinshuang: {
    trouble: {
      type: "sabotage",
      title: "Another Accident",
      rival: "the Frostwind Duelling Society",
      scene:
        "Someone cracked the level ice the night before her title bout, and her opponent's second was seen leaving the hall at midnight: a man of the Frostwind Duelling Society, who have arranged ‘accidents’ for her for years. *She slams her tally notebook on the table so hard the pages flutter.* “You! They did it again! They did it on MY ice! I want to hit them! I want it to COUNT!”",
      options: [
        {
          kind: "duel",
          label: "Challenge the Society's master yourself.",
          outcome: "You fight the Frostwind master on freshly planed ice, inspectors at every corner. He loses fairly, in front of everyone, and his Society's name comes off the hall's roster that afternoon.",
          memory: "Beat the Frostwind master fairly",
          echo: "The Frostwind master lost on level ice in front of everyone, and his Society's name came off the roster.",
        },
        {
          kind: "dread",
          label: "Hang the Society's records in the hall.",
          outcome: "Every ‘accident’ the Frostwind Society ever arranged is copied out and hung on the hall's walls, with dates and names. The Society disbands within the month, its members too ashamed to duel anywhere.",
          memory: "Hung the Frostwind Society's accidents",
          echo: "The Frostwind Society's accidents hang on the hall's wall, dated and signed, and the Society is gone.",
        },
        {
          kind: "trust",
          label: "“Fight them. On level ice.”",
          outcome: "*Her eyes light up.* She challenges every member of the Frostwind Society, one after another, under the hall's rules. It takes all day. Every win counts. She roars after each one.",
          memory: "Qin Shuang beat the whole Frostwind Society",
          echo: "She beat the whole Frostwind Society in a single day, one fair bout after another, and every win counted.",
        },
      ],
    },
    opening: {
      crowd: "Duellists from every frozen province come for the hall's hundredth fair bout, and the crowd counts aloud with her as the inspectors check the last blade.",
      guests: [
        { id: "ruoxi", line: "Bai Ruoxi climbs onto the ice uninvited and demands a rematch. They draw. Qin Shuang declares it a win. Ruoxi declares it a win. The crowd declares it the best fight of the year." },
        { id: "lengshuang", line: "Queen Leng Shuang presents the hundredth win's token herself, and for once Qin Shuang is too stunned to shout." },
      ],
      comeuppance: "The Frostwind master is one of the blade inspectors now. He checks every blade three times, very carefully, and Qin Shuang watches him do it with tremendous satisfaction.",
    },
  },

  // ---------------------------------------------------------------- Ying Xue
  yingxue: {
    trouble: {
      type: "storm",
      title: "The Bell Rope Cut",
      rival: "Tomb-Robber Kang's crew",
      scene:
        "A blizzard buried the second lodge to its roof, and when the rangers dug it out they found the bell rope cut clean. Tomb-Robber Kang's crew had gone into the tomb behind them, meaning to come out with the spoils while the rangers froze. Two rangers are still missing. *Ying Xue sniffs the wind, and her jaw is tight.* “Big Cat. Nobody goes in without someone outside. Somebody made sure nobody was outside.”",
      options: [
        {
          kind: "pay",
          label: "Hire every ranger in Frostveil for a search.",
          outcome: "A hundred rangers go into the snow, paid triple, and bring both missing rangers out alive by the third day. Kang's crew comes out of the tomb into a ring of them.",
          memory: "Ringed Tomb-Robber Kang with rangers",
          echo: "A hundred rangers brought both missing ones home, and Tomb-Robber Kang walked out of the tomb into a ring of them.",
        },
        {
          kind: "duel",
          label: "Go into the tomb after Kang yourself.",
          outcome: "You follow Kang's tracks into the dark with Ying Xue at your side. You find the missing rangers first, and then you find Kang. The bell rings twice when you come back up, and once more, much later, for no one.",
          memory: "Went into the tomb after Tomb-Robber Kang",
          echo: "You came up out of the tomb with both rangers, and the bell rang for every one of you.",
        },
        {
          kind: "trust",
          label: "“Track them. I'll keep the fire.”",
          outcome: "*She stares at you, then nods once.* She goes into the snow alone while you keep the brazier burning. She comes back with both rangers on a sledge and Kang's boots in her pack.",
          memory: "Ying Xue tracked down Tomb-Robber Kang",
          echo: "She brought both rangers back on a sledge while you kept the brazier burning, and Kang's boots now hang by the door.",
        },
      ],
    },
    opening: {
      crowd: "Every ranger in Frostveil comes to the last lodge's lighting, and every one of them rings the bell once on the way in, and the sound carries across the snow for an hour.",
      guests: [
        { id: "lengshuang", line: "Queen Leng Shuang lights the last brazier herself, cloaked and unannounced. The rangers recognise her anyway. Nobody says so." },
        { id: "yanfeiyan", line: "Yan Feiyan brings a cart of grain and counts every ranger twice. “Everyone's eaten,” *he reports to Ying Xue.* She leaves a dead hare on his cart. It is not a thank-you." },
      ],
      comeuppance: "Tomb-Robber Kang's old crew keep the bell ropes now, and check every one twice a day. They have been told, in great detail, what happens if one is ever cut again.",
    },
  },

  // ---------------------------------------------------------------- Yan Feiyan
  yanfeiyan: {
    trouble: {
      type: "extortion",
      title: "The Grain Requisition",
      rival: "Quartermaster-General Shou",
      scene:
        "Quartermaster-General Shou has arrived from the capital with a writ to requisition the granary's grain for ‘the realm's reserve’, which is to say, for selling in the capital at famine prices. His wagons are already at the gate. *Yan Feiyan stands at parade rest, and the knuckles of his hands are white.* “My Lord. Report: eight hundred men behind me. Request: permission to say no in a way he remembers.”",
      options: [
        {
          kind: "renown",
          label: "Countersign the granary to the border.",
          outcome: "You write a deed under your seal giving the granary to the border villages, and send a copy to the capital. Shou cannot requisition what the realm no longer owns. His wagons leave empty.",
          memory: "Deeded the grain out of Shou's reach",
          echo: "The granary belongs to the border villages under your seal, and Quartermaster-General Shou's wagons left empty.",
        },
        {
          kind: "dread",
          label: "Let him count the eight hundred.",
          outcome: "You invite Shou to inspect the granary's guard. Eight hundred veterans stand in silence along the road, and he counts every one of them. He tears up his writ before he reaches the gate.",
          memory: "Let Quartermaster-General Shou count",
          echo: "Quartermaster-General Shou counted eight hundred veterans and tore up his writ at the gate.",
        },
        {
          kind: "trust",
          label: "“Say no, General.”",
          outcome: "*A hoarse laugh.* He feeds Shou's men first, every one, with grain from the granary, and then asks them, in front of Shou, whether they would like to carry it away from the villages. None of them would.",
          memory: "Yan Feiyan fed Shou's men",
          echo: "He fed Shou's own men, and none of them would carry the grain away; Shou left alone.",
        },
      ],
    },
    opening: {
      crowd: "The harvest feast stretches the length of the border, table after table, and every village in Frostveil sits down to a full bowl at the same hour.",
      guests: [
        { id: "yingxue", line: "Ying Xue arrives with a sledge of game and leaves it at the head of the table without a word. It is not a contribution. She is very clear about that." },
        { id: "hanfeng", line: "Han Feng taps his gourd twice and pours for the old soldiers. “Never ate this well on a campaign, General,” *he says.* “Heh. Should've fought weeds sooner.”" },
      ],
      comeuppance: "Quartermaster-General Shou has been seated at the feast with a full bowl. He eats every grain. He says it is the best meal he has had in years, and seems surprised.",
    },
  },

  // ---------------------------------------------------------------- Queen Leng Shuang
  lengshuang: {
    trouble: {
      type: "extortion",
      title: "The Coal Embargo",
      rival: "the Council of Hoarfrost Houses",
      scene:
        "The Council of Hoarfrost Houses, who own every coal seam in Frostveil, have stopped selling to the public hearths. Free fires, they say, teach the poor to expect warmth. Thirty hearths are already cold. *Queen Leng Shuang sits on her throne in perfect silence for a very long time.* “We could freeze them. We are... considering whether We would like to be the kind of queen who does not.”",
      options: [
        {
          kind: "pay",
          label: "Buy coal from beyond the border.",
          outcome: "Your caravans bring coal across the mountains, at ruinous cost, and every hearth burns again by the week's end. The Hoarfrost Houses watch their buyers vanish.",
          memory: "Broke the Hoarfrost Houses' embargo",
          echo: "Coal from beyond the mountains broke the Hoarfrost Houses' embargo, and their seams sit idle.",
        },
        {
          kind: "dread",
          label: "Close the Houses' own hearths, gently.",
          outcome: "The next morning, every fireplace in every Hoarfrost House is found frozen solid, and stays frozen however they stoke it. The Council resumes selling coal by noon.",
          memory: "Froze the Hoarfrost Houses' fires",
          echo: "The Hoarfrost Houses spent one morning with frozen fireplaces, and sold coal to the hearths by noon.",
        },
        {
          kind: "trust",
          label: "“Be that queen, then.”",
          outcome: "*She folds her gloved hands and waits.* Then she walks to the coldest hearth in the lower city, unannounced, and sits there all night with her people, uncrowned. By morning every Hoarfrost lord has heard. By evening they have sent coal, and an apology.",
          memory: "Leng Shuang shamed the Hoarfrost Houses",
          echo: "She sat all night at the coldest hearth, uncrowned, and the Hoarfrost Houses sent coal by evening.",
        },
      ],
    },
    opening: {
      crowd: "On the night the thousandth hearth is lit, the whole of Frostveil glows from the mountains to the lower city, and for the first time in ten years the people say the Queen's name without fear.",
      guests: [
        { id: "qinshuang", line: "Qin Shuang lights a hearth in the duelling district and roars for every spark. Queen Leng Shuang does not reprimand her. That is new." },
        { id: "yingxue", line: "Ying Xue brings a star-beast pelt for the corner bench, and drops it there, and leaves before anyone can thank her." },
      ],
      comeuppance: "The Hoarfrost lords sit by the public hearths too, now, because their own houses are very cold this winter and the hearths are free. Nobody asks them to pay. That, the Queen says, is the point.",
    },
  },

  // ---------------------------------------------------------------- Dugu Xue
  duguxue: {
    trouble: {
      type: "rival",
      title: "The Tomb Wants Blood",
      rival: "Elder Dugu Shen",
      scene:
        "Elder Dugu Shen, the last living elder of the Dugu Tomb, has declared the Hundred Blades Ring a disgrace: a fight that costs nothing is no fight at all. Last night two of his disciples entered the ring with poisoned blades. A boy nearly died. *Dugu Xue drinks straight from the jar, and her hand is shaking.* “I swore nobody dies here. He wants to make me a liar. By the Tomb, I want to kill him.”",
      options: [
        {
          kind: "duel",
          label: "Fight Elder Dugu Shen in the ring.",
          outcome: "You fight the elder under the ring's rules, healers on every bench, and you beat him without killing him. That is the part that breaks him. He leaves his sword on the hundredth hook.",
          memory: "Beat Elder Dugu Shen without killing him",
          echo: "Elder Dugu Shen lost under the ring's rules and lived, and his sword hangs on the hundredth hook.",
        },
        {
          kind: "dread",
          label: "Visit the Tomb's last hall at night.",
          outcome: "You walk into Dugu Shen's hall alone and sit across from him until dawn, saying nothing at all. When the sun rises he sends his disciples home and closes the Tomb's gate for good.",
          memory: "Sat with Elder Dugu Shen until dawn",
          echo: "Elder Dugu Shen closed the Tomb's gate for good after one silent night with you.",
        },
        {
          kind: "trust",
          label: "“Then prove him wrong in the ring.”",
          outcome: "*She wipes her mouth.* She challenges both poisoners to fight her at once, with clean blades, and beats them both bloody, and then heals them both on the bench. They laugh about it by evening. One of them asks to join.",
          memory: "Dugu Xue beat the Tomb's poisoners clean",
          echo: "She beat both poisoners with clean blades and healed them on the bench, and one of them has joined the ring.",
        },
      ],
    },
    opening: {
      crowd: "Half the Wastes come for the hanging of the hundredth sword, and every fight on opening day ends with both fighters on their feet, bleeding and laughing.",
      guests: [
        { id: "yanming", line: "Yan Ming brings the brother's sword, mended at last in her furnace, and Dugu Xue holds it for a long time before she hangs it back on the first hook." },
        { id: "fengling", line: "War-Queen Feng Ling sends twelve of her captains into the ring at once against Dugu Xue. All twelve lose. All twelve are laughing. Feng Ling laughs loudest." },
      ],
      comeuppance: "Elder Dugu Shen watches from the back bench, unarmed. When a fight ends with two children laughing, his face does something it has not done in decades.",
    },
  },

  // ---------------------------------------------------------------- Yan Ming
  yanming: {
    trouble: {
      type: "sabotage",
      title: "The Bronze Is Bad",
      rival: "the Brass Lotus Foundry",
      scene:
        "Three bells in a row have cracked, and not the honest kind: someone has been cutting her bronze with lead, and the Brass Lotus Foundry, who lost the Furnace Town commission to her, has been seen buying lead by the cartload. *Yan Ming's laugh is too loud.* “Sovereign! A dishonest crack! Do you know how insulting that is to a bell?”",
      options: [
        {
          kind: "pay",
          label: "Buy her own copper seam.",
          outcome: "You buy a copper seam in the hills and her bronze comes straight from it, assayed at every step. The next bell rings whole on the first casting.",
          memory: "Cut the Brass Lotus out of her bronze",
          echo: "Her bronze comes from her own seam now, and the Brass Lotus has no way into her foundry.",
        },
        {
          kind: "renown",
          label: "Ring her bell before every guild in the Wastes.",
          outcome: "You have her last true bell hung in the guild square and the Brass Lotus's latest bell hung beside it, and ring both. The difference is so plain that the guild expels the Brass Lotus that afternoon.",
          memory: "Rang the Brass Lotus out of the guild",
          echo: "Two bells rang side by side in the guild square, and the Brass Lotus was expelled before the echoes died.",
        },
        {
          kind: "trust",
          label: "“Find the crack. You always do.”",
          outcome: "*Her laugh softens.* She casts a tiny bell from the bad bronze and listens to it crack, then follows the flaw back, cart by cart, to the Brass Lotus's yard. She takes the lead back in a single, very loud visit.",
          memory: "Yan Ming traced the crack to the Brass Lotus",
          echo: "She followed the crack's sound back to the Brass Lotus's yard and brought the lead home in one loud visit.",
        },
      ],
    },
    opening: {
      crowd: "Every town in the Wastes rings its bell at the same moment on the foundry's grand day, and the whole desert hums with bronze from horizon to horizon.",
      guests: [
        { id: "duguxue", line: "Dugu Xue hits the foundry's great bell with the flat of her sword to test it, and it sings, and she whoops loud enough to answer it." },
        { id: "tieshan", line: "Tie Shan knocks twice on the biggest bell. It hums back. He nods, approving, and does not knock a third time." },
      ],
      comeuppance: "The Brass Lotus Foundry has sent an apprentice to learn how she folds the bronze. Yan Ming takes him on and has him cast a bell from honest copper. It rings true. He cries. She pretends not to notice.",
    },
  },

  // ---------------------------------------------------------------- Tie Shan
  tieshan: {
    trouble: {
      type: "raid",
      title: "The Warlord Who Sells Safety",
      rival: "Lord Han Gui of the Red Dunes",
      scene:
        "Lord Han Gui of the Red Dunes sells protection to towns without walls, and towns with walls do not buy it. His riders have torn down half of the new wall at Ember Ford and left a message: walls are expensive; fees are cheap. *Knock, knock on the table, very slowly.* “Sect Master. I can build it again. He can tear it down again. One of us has to stop.”",
      options: [
        {
          kind: "duel",
          label: "Meet Han Gui's riders at Ember Ford.",
          outcome: "You stand on the half-built wall when Han Gui's riders return. They do not get past you. Han Gui himself comes the next night, and leaves without his horse.",
          memory: "Held Ember Ford against Han Gui",
          echo: "You held the half-built wall at Ember Ford against Lord Han Gui's riders, and he left without his horse.",
        },
        {
          kind: "dread",
          label: "Build a wall around Han Gui's fort.",
          outcome: "Over one night, Tie Shan's crew and your disciples wall Lord Han Gui's own fort in, all the way round, with no gate. In the morning he sends a very polite message asking to be let out.",
          memory: "Walled Lord Han Gui in",
          echo: "Lord Han Gui woke inside a wall with no gate, and asked very politely to be let out.",
        },
        {
          kind: "trust",
          label: "“Then build it so it holds.”",
          outcome: "*He thinks about it for a long time.* He builds Ember Ford's wall again, and this time every townsperson knocks twice on every stone, and every one of them stands the watch. When Han Gui's riders come, a whole town is waiting on the wall.",
          memory: "Tie Shan's town held against Han Gui",
          echo: "The whole of Ember Ford knocked twice on every stone and stood the watch, and Han Gui's riders turned back.",
        },
      ],
    },
    opening: {
      crowd: "Every town in the Wastes sends its watch to the last wall's raising, and when the final stone is set, a thousand people knock twice on it, one after another, until dawn.",
      guests: [
        { id: "yanming", line: "Yan Ming hangs one of her bells on the last gate, and Tie Shan knocks twice on it, and it rings, and he looks as close to smiling as you have ever seen." },
        { id: "baizhan", line: "Bai Zhan nods at the wall, then at Tie Shan, then sits beside him on the last stone and says nothing. They are both perfectly content." },
      ],
      comeuppance: "Lord Han Gui's riders stand on the walls now, in the watch rota, because the towns pay them honest wages for it. Han Gui himself has taken up masonry. He knocks three times. Tie Shan has told him two is enough.",
    },
  },

  // ---------------------------------------------------------------- War-Queen Feng Ling
  fengling: {
    trouble: {
      type: "scandal",
      title: "A College of Traitors",
      rival: "the Bronze Banner faction",
      scene:
        "The Bronze Banner faction has been telling every court in the Wastes that the War College trains traitors: officers who will turn on their own sovereigns the moment Feng Ling gives the word. Three realms have recalled their captains. *She slams down a wine cup, cracks it, and does not seem to notice.* “Sovereign! They're right that my captains would follow me anywhere! They're wrong about where I'd lead them!”",
      options: [
        {
          kind: "renown",
          label: "Swear the graduates in before every court.",
          outcome: "You host the graduation before envoys of every realm, and each captain swears the college's oath aloud: count your dead, feed their widows. The recalled captains are sent back within the month.",
          memory: "Swore the college in before every court",
          echo: "Every court heard the oath sworn aloud, and the recalled captains were sent back with apologies.",
        },
        {
          kind: "duel",
          label: "Lead a mock battle against the Bronze Banner.",
          outcome: "You and Feng Ling challenge the Bronze Banner's generals to a mock battle on her sand table, then in the field. They lose both. Their own officers ask to enrol.",
          memory: "Beat the Bronze Banner on the field",
          echo: "The Bronze Banner lost the mock battle twice over, and its own officers asked to enrol.",
        },
        {
          kind: "trust",
          label: "“Show them the ledger.”",
          outcome: "*She goes very still.* Then she opens the ledger of her dead before the envoys, page by page, every name in her own hand. Nobody says the word traitor again.",
          memory: "Feng Ling opened her ledger to the courts",
          echo: "She read the ledger of her dead aloud to the envoys, and nobody says traitor any more.",
        },
      ],
    },
    opening: {
      crowd: "Graduation day brings officers from half the realms under heaven, and the drums roll from dawn to dusk in the rhythm the Twelve Banners use for courting.",
      guests: [
        { id: "duguxue", line: "Dugu Xue challenges every graduate to a bout, wins most of them, loses three, and declares the college excellent." },
        { id: "yanfeiyan", line: "Yan Feiyan inspects the college's granary first, then its ledger hall. “Everyone's counted,” *he reports to Feng Ling.* She hugs him. He stands at parade rest through all of it." },
      ],
      comeuppance: "The Bronze Banner's generals sit in the front row as guests of honour, and are made to swear the oath along with the graduates. They stumble on ‘feed their widows’. Feng Ling makes them say it again.",
    },
  },

  // ---------------------------------------------------------------- Mei Ying
  meiying: {
    trouble: {
      type: "scandal",
      title: "The Real Curse",
      rival: "Cardinal Yin's agents",
      scene:
        "A buyer died at dawn holding a mirror bought at the night market, and the mirror was cursed, really cursed, which none of Mei Ying's illusions ever are. Cardinal Yin's agents had it planted: a market where nothing can be trusted is a market the Empress's enemies can close. *A tail flicks, sharp and agitated.* “Darling liar, I lie for a living. I've never once lied about this. That's what makes it unbearable.”",
      options: [
        {
          kind: "dread",
          label: "Return the mirror to Cardinal Yin.",
          outcome: "The mirror arrives on Cardinal Yin's own desk, wrapped in silk, uncovered. You never learn what it showed him. His agents leave the market that night and are not seen in the Abyss again.",
          memory: "Sent Cardinal Yin his own mirror",
          echo: "Cardinal Yin received his own mirror, and his agents left the Abyss that night.",
        },
        {
          kind: "duel",
          label: "Hunt the agent through the stalls.",
          outcome: "You and Mei Ying hunt the planter through a night of shifting illusions. She makes every stall a trap; you spring them. By dawn the agent is kneeling in the market's centre, confessing to anyone who will listen.",
          memory: "Hunted Cardinal Yin's agent through the stalls",
          echo: "The Cardinal's agent confessed in the market square at dawn after a night chased through her illusions.",
        },
        {
          kind: "trust",
          label: "“Drop the illusions. Let them look.”",
          outcome: "*She stares at you, then laughs, a little wildly.* For one night every illusion in the market drops, and every buyer sees every stall exactly as it is. Only one is cursed: the one Cardinal Yin's man is standing behind.",
          memory: "Mei Ying unmasked Cardinal Yin's agent",
          echo: "She dropped every illusion for one night, and the only cursed stall in the market was the one the Cardinal's man was standing behind.",
        },
      ],
    },
    opening: {
      crowd: "At midnight on the market's grand night, the fox-fire burns blue from one end of the Abyss to the other, and not a single stall is an illusion.",
      guests: [
        { id: "shuyao", line: "Shu Yao hangs a new row of soul-lanterns over the stalls, prettier than Mei Ying's. Mei Ying is furious. Shu Yao's lips move very slightly." },
        { id: "yemo", line: "Empress Ye Mo buys the most expensive thing in the market, declares it disappointing, and keeps it anyway. Mei Ying counts this as a triumph." },
      ],
      comeuppance: "Cardinal Yin's former agent runs a stall now, selling honest mirrors. Every one shows its buyer exactly as they are. Business is terrible. He keeps at it.",
    },
  },

  // ---------------------------------------------------------------- Shu Yao
  shuyao: {
    trouble: {
      type: "scandal",
      title: "The False Medium",
      rival: "Madam Hollow-Voice",
      scene:
        "A medium who calls herself Madam Hollow-Voice has been stealing letters from the post's boxes and selling the grieving ‘replies from the dead’ in their loved ones' voices, for a fee. Three widows paid her this week. *The lanterns around Shu Yao have dimmed almost to nothing.* “If it please you... this one has waited four hundred years for an answer. This one knows what it costs to be sold one.”",
      options: [
        {
          kind: "renown",
          label: "Have the post read her ‘replies’ aloud.",
          outcome: "You stand beside Shu Yao at dusk while she reads every one of Madam Hollow-Voice's forged replies aloud, with the stolen letters beside them. The crowd turns on the medium before the last name is spoken.",
          memory: "Exposed Madam Hollow-Voice at dusk",
          echo: "Every forged reply was read aloud beside the letter it stole, and Madam Hollow-Voice fled the city before the last bell.",
        },
        {
          kind: "dread",
          label: "Arrange for her to receive a reply.",
          outcome: "That night Madam Hollow-Voice receives a letter, in a hand four hundred years old, addressed to her by her true name. You never ask Shu Yao what it said. The medium returns every stolen letter by morning.",
          memory: "Sent Madam Hollow-Voice a real reply",
          echo: "Madam Hollow-Voice received a reply of her own one night, and returned every stolen letter by morning.",
        },
        {
          kind: "trust",
          label: "“Say their names properly.”",
          outcome: "*The lanterns brighten, slowly.* She invites the three widows back and reads their own letters aloud, with the names said exactly right. Then she tells them, very gently, that no one answered. They thank her for the truth.",
          memory: "Shu Yao told the widows the truth",
          echo: "She told the widows the truth about their replies, and they thanked her for it.",
        },
      ],
    },
    opening: {
      crowd: "At dusk on the night of the fourth house's opening, a thousand lanterns rise over four cities, and a thousand names are spoken at once under silver bells.",
      guests: [
        { id: "meiying", line: "Mei Ying claims the smoke is in her eyes again. There is no smoke again. Shu Yao does not tell her so again." },
        { id: "yanluo", line: "Yan Luo reads one letter aloud, from a condemned man to a daughter he never saw, and corrects the verdict at the bottom in his own excellent handwriting." },
      ],
      comeuppance: "Madam Hollow-Voice tends the post's boxes now, under Shu Yao's eye, and delivers every letter exactly as written. She has learned to say the names properly. Shu Yao says she has some practice now.",
    },
  },

  // ---------------------------------------------------------------- Yan Luo
  yanluo: {
    trouble: {
      type: "extortion",
      title: "The Censor Who Signed It",
      rival: "Censor Yu",
      scene:
        "The hall's next case reopens a verdict signed thirty years ago by a magistrate called Yu. Censor Yu, as he is now, has written to every court in the Abyss forbidding them to send the hall their records, on pain of investigation. *Yan Luo sets his ledger down, very precisely.* “Sovereign. The man who condemned that woman is afraid of his own handwriting. I find that rather encouraging.”",
      options: [
        {
          kind: "dread",
          label: "Ask Censor Yu to sign one more page.",
          outcome: "You visit Censor Yu with a fresh page and a brush, and ask him, very politely, to sign the overturning of his own verdict. He signs it. His hand does not stop shaking for a week.",
          memory: "Had Censor Yu overturn his own verdict",
          echo: "Censor Yu overturned his own verdict in his own hand, and the courts send their records freely now.",
        },
        {
          kind: "renown",
          label: "Lend the hall your seal and your name.",
          outcome: "Your seal goes on every request the hall sends, and no court in the Abyss will refuse a request from the Sect Master. Censor Yu's letter is quietly forgotten.",
          memory: "Put your seal over Censor Yu's ban",
          echo: "Under your seal, no court in the Abyss refuses the hall, and Censor Yu's ban is forgotten.",
        },
        {
          kind: "trust",
          label: "“You have excellent handwriting. Use it.”",
          outcome: "*He laughs, which unnerves everyone in the room except you.* He writes to Censor Yu himself, in a headsman's hand, a single line: I carried out the sentence you signed. Yu sends every record the hall asks for.",
          memory: "Yan Luo wrote one line to Censor Yu",
          echo: "He wrote Censor Yu one line in a headsman's hand, and the records came by return.",
        },
      ],
    },
    opening: {
      crowd: "The courts of the Nine Provinces send envoys to the hall's grand session, and three hundred cleared names are read aloud, each followed by a silence.",
      guests: [
        { id: "yemo", line: "Empress Ye Mo attends in plain black, says nothing in public, and in private tells Yan Luo that she has never been prouder of anyone in her service. He bows. She pretends not to have said it." },
        { id: "shuyao", line: "Shu Yao speaks each cleared name after it is read, softly, properly, and the lanterns of the hall burn brighter with each one." },
      ],
      comeuppance: "Censor Yu attends the session, and his own name is read aloud: not as a criminal, but as a man who signed his verdict's overturning in his own hand. He weeps. Yan Luo makes a precise mark in the ledger.",
    },
  },

  // ---------------------------------------------------------------- Empress Ye Mo
  yemo: {
    trouble: {
      type: "sabotage",
      title: "Smashed Exhibits",
      rival: "the Obsidian Guild",
      scene:
        "The Obsidian Guild, the Abyss's old court artisans, have smashed half the gallery overnight: every piece by a lower-realm artisan, and none of their own. Surprises, they say, are an insult to tradition. *Empress Ye Mo surveys the wreckage with a smile like a door closing.* “We are not bored. We would like you to note that. We have not been this far from bored in a century.”",
      options: [
        {
          kind: "pay",
          label: "Commission every smashed piece again, doubled.",
          outcome: "Every artisan whose work was smashed is paid to make it again, twice over, and the gallery reopens fuller than before. The Obsidian Guild's own pieces are moved to a very small room.",
          memory: "Rebuilt what the Obsidian Guild smashed",
          echo: "Every smashed piece was made again twice over, and the Obsidian Guild's work sits in a very small room.",
        },
        {
          kind: "dread",
          label: "Exhibit the Obsidian Guild's masters.",
          outcome: "The next morning, the gallery has a new exhibit: the Obsidian Guild's three masters, seated very still on pedestals, labelled Tradition. They are released at dusk. They do not smash anything again.",
          memory: "Exhibited the Obsidian Guild's masters",
          echo: "The Obsidian Guild's masters spent one day on pedestals labelled Tradition, and have smashed nothing since.",
        },
        {
          kind: "trust",
          label: "“Surprise them, Empress.”",
          outcome: "*Her smile widens.* She does nothing in public at all. Instead she quietly commissions the Obsidian Guild's apprentices, one by one, to make her something new. Within a month the Guild has no apprentices left.",
          memory: "Ye Mo emptied the Obsidian Guild",
          echo: "She hired away the Obsidian Guild's apprentices one by one, and the Guild is a hall of old men now.",
        },
      ],
    },
    opening: {
      crowd: "Inventors from every realm fill the Cabinet on its grand night, each hoping to be laughed at by an empress, and several of them are.",
      guests: [
        { id: "yanluo", line: "Yan Luo pays every artisan in the gallery, surprising or not, in full view this time. The Empress allows it. That is the surprise." },
        { id: "meiying", line: "Mei Ying slips a fake exhibit into the Cabinet. Ye Mo spots it at once, laughs aloud, and buys it. Mei Ying has never been prouder." },
      ],
      comeuppance: "The Obsidian Guild has brought the Empress something they have never made before: a vase with a deliberate flaw. She studies it a long time, then laughs, and gives it a shelf. The Guild masters weep with relief.",
    },
  },

  // ---------------------------------------------------------------- Shen Yi
  shenyi: {
    trouble: {
      type: "extortion",
      title: "The Tribunal's Inspector",
      rival: "Inspector Lü of the Upper Tribunal",
      scene:
        "Inspector Lü of the Upper Tribunal has arrived with a writ: every sword school in the Upper Realm must surrender its best students to the Tribunal's enforcers, and a school without a Tribunal licence must close. He has chosen four of hers. *Shen Yi bows to you, precisely, and her hands are shaking.* “This one requests your counsel. By the rites, this one should obey the Tribunal. This one finds she will not.”",
      options: [
        {
          kind: "renown",
          label: "Grant the school your patronage, publicly.",
          outcome: "You declare the Pavilion under your own patronage before the whole Citadel. Inspector Lü has orders against unlicensed schools, not against the Sect Master's. He leaves with no students.",
          memory: "Took the Pavilion out of Inspector Lü's reach",
          echo: "Under your declared patronage, Inspector Lü's writ had no hold, and he left with no students.",
        },
        {
          kind: "duel",
          label: "Ask Inspector Lü to show his evidence.",
          outcome: "Her students demand the evidence for his writ. He draws his sword instead. You draw yours. The exchange is brief and very clear, and he leaves the writ on the floor.",
          memory: "Disarmed Inspector Lü",
          echo: "Inspector Lü drew on her students and lost his sword and his writ in one exchange.",
        },
        {
          kind: "trust",
          label: "“Follow the first rule.”",
          outcome: "*She straightens.* She asks Inspector Lü, before the whole school, to show the evidence for his writ. He cannot. Her students write down that he cannot. He leaves to a room full of brushes scratching.",
          memory: "Shen Yi asked Inspector Lü for evidence",
          echo: "She asked the Tribunal's inspector for his evidence in front of the whole school, and he had none.",
        },
      ],
    },
    opening: {
      crowd: "Swordsmen from every realm stand on the cloud-sea cliff at dawn for the Pavilion's grand rite, and the cranes on the roof spread their wings as the first sword is drawn.",
      guests: [
        { id: "huaqing", line: "Empress Hua Qing attends without ceremony and asks a student, quite seriously, for evidence of the Pavilion's excellence. The student provides it. The Empress is visibly pleased." },
        { id: "moqing", line: "Mo Qing taps out a slow rhythm on a pillar. “It is written that this school will last,” *he says, then smiles.* “No. It is simply true.”" },
      ],
      comeuppance: "Inspector Lü sends a letter asking to enrol his own daughter. Shen Yi accepts, on one condition: that he come to her first lesson and watch her ask the teacher for evidence. He comes. He watches. He does not argue.",
    },
  },

  // ---------------------------------------------------------------- Qing Mo
  qingmo: {
    trouble: {
      type: "fire",
      title: "The Warehouse Burns",
      rival: "the Bureau of Annals",
      scene:
        "The press's warehouse burned last night with four thousand copies of the village tax rolls inside, and the fire started in three places at once. The Upper Tribunal's Bureau of Annals has been asking, politely, who licensed the press. *Qing Mo is very composed, and there is ash on her sleeve she has not noticed.* “Strictly speaking, I could write the warehouse back into existence. I won't. It would rather defeat the point.”",
      options: [
        {
          kind: "pay",
          label: "Build a second press in every village.",
          outcome: "You fund a small press in every village that lost its rolls. Within a season there are forty presses where there was one warehouse, and the Bureau of Annals cannot burn them all.",
          memory: "Outprinted the Bureau of Annals",
          echo: "Forty village presses stand where one warehouse burned, and the Bureau of Annals cannot burn them all.",
        },
        {
          kind: "dread",
          label: "Print the Bureau's own records.",
          outcome: "A month later, the Bureau of Annals' own secret corrections to the Script are on every village shelf, cheaply bound, in ordinary ink. The Bureau stops asking about licences.",
          memory: "Printed the Bureau of Annals' secrets",
          echo: "The Bureau of Annals' own corrections are on every village shelf now, and the Bureau has stopped asking about licences.",
        },
        {
          kind: "trust",
          label: "“Print what's true, then.”",
          outcome: "*A dry, delighted smile.* She prints one more edition: the Bureau's own fire report, with the three points of origin and the footnotes. Every village reads it. Nobody believes the Bureau again.",
          memory: "Qing Mo printed the Bureau's fire report",
          echo: "She printed the Bureau's own fire report, footnotes and all, and nobody believes the Bureau now.",
        },
      ],
    },
    opening: {
      crowd: "Readers crowd every teahouse of the Upper Realm on the day the last village library opens, arguing with the Annals openly, loudly, with sources.",
      guests: [
        { id: "xiewuyou", line: "Xie Wuyou presents a copy of the Archive's first shelf as a gift. Qing Mo footnotes it on the spot. They argue happily for an hour about a single date." },
        { id: "xinglan", line: "Saintess Xing Lan reads the press's history from cover to cover and says she did not know how it ended. Qing Mo writes that down too." },
      ],
      comeuppance: "The Bureau of Annals has quietly bought a set of Unbound books for its own library. Qing Mo has printed a footnote about it, which is on every village shelf.",
    },
  },

  // ---------------------------------------------------------------- Ling Xiao
  lingxiao: {
    trouble: {
      type: "scandal",
      title: "The Man Who Burned It",
      rival: "Councillor Pan",
      scene:
        "Councillor Pan, who wants the river land for his own estates, has been telling the new settlers who it was that burned old Riverbend. Some of them have started to leave. Someone painted the word on the marshal's door last night. *Ling Xiao stands very straight.* “Report, Sovereign. It is all true. I don't wish to answer it with anything but the truth. I don't know if the truth will be enough.”",
      options: [
        {
          kind: "pay",
          label: "Grant every settler their land outright.",
          outcome: "You give every settler family the deed to their house and field, in their own names. Councillor Pan has nothing left to buy and no one left to frighten.",
          memory: "Deeded Riverbend out of Councillor Pan's reach",
          echo: "Every family in Riverbend holds its own deed now, and Councillor Pan has nothing left to buy.",
        },
        {
          kind: "renown",
          label: "Stand beside him in the square.",
          outcome: "You stand beside Ling Xiao in the square while he tells the settlers everything, in his own words. Then you tell them who funded the rebuilding, and why. Most of them stay.",
          memory: "Stood with Ling Xiao against Councillor Pan",
          echo: "He told the settlers everything with you beside him, and most of them stayed.",
        },
        {
          kind: "trust",
          label: "“Tell them. The truth is enough.”",
          outcome: "*He nods once.* He goes door to door and tells every family, himself, what he did. Some leave. More stay. The seven-year-old who beats him at Go paints over the word on his door.",
          memory: "Ling Xiao told Riverbend the truth",
          echo: "He told every family the truth himself, door to door, and the seven-year-old painted over his door.",
        },
      ],
    },
    opening: {
      crowd: "Riverbend's market day fills every street, and at noon the whole town gathers at the river where the memorial stone stands, and reads the names in silence.",
      guests: [
        { id: "moqing", line: "Mo Qing plays the seven-year-old at Go, blindfolded, and loses on purpose. She knows. She makes him play again." },
        { id: "huaqing", line: "Empress Hua Qing sends nectar in plain cups for every settler. She does not come herself. The cups say enough." },
      ],
      comeuppance: "Councillor Pan's own tenant farmers have moved to Riverbend, where the land is their own. He stands at the market's edge and watches them sell their first harvest.",
    },
  },

  // ---------------------------------------------------------------- Mo Qing
  moqing: {
    trouble: {
      type: "rival",
      title: "The Fixed Games",
      rival: "the Star-Readers' Guild",
      scene:
        "The Star-Readers' Guild sells prophecies, and lately they have been selling the results of Go matches before they are played, and fixing the games to match. When his students refused to throw their games, the Guild declared the Go house a den of unwritten fates and petitioned the city to close it. *Two fingers tap a slow rhythm, but it falters.* “Young master. They are selling the board before the stone is placed. That is the only thing I cannot forgive.”",
      options: [
        {
          kind: "duel",
          label: "Play the Guild's champion, blindfolded.",
          outcome: "You sit down blindfolded across from the Guild's champion, who has been told the result in advance. He loses by twelve stones. The Guild's prophecies sell very poorly after that.",
          memory: "Beat the Star-Readers' champion blind",
          echo: "You beat the Star-Readers' champion blindfolded, against his own prophecy, and their predictions sell poorly now.",
        },
        {
          kind: "dread",
          label: "Read the Guild master's fate aloud.",
          outcome: "You visit the Guild master and tell him, quietly and precisely, how his next ten years will go if he continues. He withdraws the petition the same afternoon.",
          memory: "Read the Star-Readers' master his fate",
          echo: "The Star-Readers' master withdrew his petition the afternoon you told him his future.",
        },
        {
          kind: "trust",
          label: "“Let your students show them.”",
          outcome: "*Tap, tap; the rhythm steadies.* He invites the city to watch his students play the Guild's fixed matches openly, and they win every one the Guild said they would lose. The petition is laughed out of court.",
          memory: "Mo Qing's students broke the Star-Readers' games",
          echo: "His students won every match the Star-Readers had sold as a loss, and the petition was laughed out of court.",
        },
      ],
    },
    opening: {
      crowd: "On the night every hall of the Blindfold Go House opens at the hour of the rat, a thousand players in blindfolds place their first stones at once, and the sound is like soft rain.",
      guests: [
        { id: "lingxiao", line: "Ling Xiao brings the seven-year-old from Riverbend, who beats three of Mo Qing's best students in a row and asks who is next." },
        { id: "qingmo", line: "Qing Mo records every game of the night, then gives up and simply watches, which she says is a first." },
      ],
      comeuppance: "The Star-Readers' Guild has sent its champion to study at the Go house. He plays blindfolded now, and loses often, and says he has never enjoyed anything more.",
    },
  },

  // ---------------------------------------------------------------- Empress Hua Qing
  huaqing: {
    trouble: {
      type: "sabotage",
      title: "Salt on the Terraces",
      rival: "Minister Rong of the Jade Cups",
      scene:
        "Someone salted the second terrace in the night, and forty saplings are dying. The courtiers of the Jade Cups, led by Minister Rong, have been heard laughing about it in the corridors: nectar belongs in jade, and orchards belong to the throne. *Empress Hua Qing does not move a muscle of her face.* “I would plant them again whether you helped or not. I find I would like your help with the minister.”",
      options: [
        {
          kind: "dread",
          label: "Assign Minister Rong to the salted terrace.",
          outcome: "Minister Rong is assigned, by your suggestion and her decree, to dig the salt out of the terrace by hand, under guard, in his court robes. It takes him a season. Nobody salts anything again.",
          memory: "Put Minister Rong to work on the terrace",
          echo: "Minister Rong spent a season digging the salt out by hand, in his court robes, and nobody laughs in the corridors now.",
        },
        {
          kind: "renown",
          label: "Drink from a plain cup at court.",
          outcome: "At the next banquet, you refuse the jade cup and drink from a plain clay one, beside the Empress. By the next morning, every courtier who wants your favour has a clay cup. The Jade Cups faction has none left.",
          memory: "Turned the court against the Jade Cups",
          echo: "You drank from a plain cup at court, and the Jade Cups faction found itself with no members by morning.",
        },
        {
          kind: "trust",
          label: "“What would you do about it?”",
          outcome: "*A flicker, very small, at the corner of her mouth.* She has the salted earth carried to Minister Rong's own garden and spread there, very evenly. Then she has his jade cups melted down for the orchard's irrigation pipes.",
          memory: "Hua Qing salted Minister Rong's garden",
          echo: "She had the salted earth spread over Minister Rong's own garden, and his jade cups melted into irrigation pipes.",
        },
      ],
    },
    opening: {
      crowd: "On the harvest day, the orchards run to the cloud's edge, and every cook, guard and clerk in the Citadel walks the rows with a plain cup in hand.",
      guests: [
        { id: "shenyi", line: "Shen Yi presents the harvest's first cup to the Empress with full ceremony, then forgets the form halfway through and simply hands it over, blushing. The Empress drinks it anyway." },
        { id: "lingxiao", line: "Ling Xiao brings a sack of Riverbend rice as a gift between towns. The Empress orders it planted on the lowest terrace." },
      ],
      comeuppance: "Minister Rong has been given a plain cup and the job of filling everyone else's. He does it very well. The Empress says he has learned to be useful, at last, and only a little damp.",
    },
  },

  // ---------------------------------------------------------------- Saintess Xing Lan
  xinglan: {
    trouble: {
      type: "storm",
      title: "The Cataloguers Arrive",
      rival: "the Starfall Cataloguers",
      scene:
        "The Starfall Cataloguers, the Court's astronomers, have set up instruments all around the pavilion: every shower must be charted, named and filed. Then a meteor storm came down early and wrecked half of their brass, and they are blaming her. *Xing Lan looks at you, already bored.* “I knew they'd come. I didn't know the storm would. That's the only part I like.”",
      options: [
        {
          kind: "dread",
          label: "Let the Cataloguers chart your fate.",
          outcome: "You invite the head Cataloguer to chart your fate, and he tries, all night, and every instrument he points at you cracks. He leaves his brass behind and never comes back.",
          memory: "Broke the Cataloguers' instruments",
          echo: "The head Cataloguer tried to chart your fate and broke every instrument he had; he left the brass behind.",
        },
        {
          kind: "pay",
          label: "Buy the Cataloguers a pavilion elsewhere.",
          outcome: "You fund a grand observatory for the Cataloguers on the far side of the Court, with every instrument they could want. They move there happily and chart everything in sight, nowhere near her.",
          memory: "Moved the Cataloguers across the Court",
          echo: "The Cataloguers chart everything happily now, from the far side of the Court, and nowhere near her.",
        },
        {
          kind: "trust",
          label: "“Tell them how it ends.”",
          outcome: "*She smiles, slowly.* She tells the head Cataloguer exactly what will fall, where and when, for the next hundred years. Then she tells him she is lying. He cannot tell which parts. He gives up.",
          memory: "Xing Lan out-predicted the Cataloguers",
          echo: "She told the Cataloguers a hundred years of showers and then said she was lying, and they gave up trying to tell which part.",
        },
      ],
    },
    opening: {
      crowd: "On the night of the pavilion's grand silence, cultivators from across the Starfall Court lie on the cool stone under an open sky, and no one writes anything down.",
      guests: [
        { id: "qingmo", line: "Qing Mo brings a brush and does not use it once all night. Xing Lan says that is the most romantic thing she has ever seen a chronicler do." },
        { id: "moqing", line: "Mo Qing sits beside Xing Lan blindfolded, and the two oracles agree, for once, that neither of them knows what will fall next." },
      ],
      comeuppance: "The head Cataloguer has come too, without his instruments. When the first meteor falls, he forgets to count it. He looks astonished. Xing Lan looks pleased.",
    },
  },

  // ---------------------------------------------------------------- Matriarch Chi Yue
  chiyue: {
    trouble: {
      type: "raid",
      title: "The Stolen Bottle",
      rival: "the Black Tide smugglers",
      scene:
        "The Black Tide smugglers broke into the Cellar and stole one bottle, the oldest and deadliest, and left its antidote behind. They mean to sell it in the Gorge. *Chi Yue swirls a cup of something that smokes, and does not drink.* “Boy. Thirty thousand years, and nobody has ever stolen from me twice. I'd like that to remain true. It's up to you how pleasant I am about it.”",
      options: [
        {
          kind: "duel",
          label: "Chase the Black Tide down the rim.",
          outcome: "You catch the smugglers on the rim road before they reach the Gorge, and take the bottle back with its seal unbroken. The Black Tide's captain asks, very sincerely, never to meet the Matriarch.",
          memory: "Took the bottle back from the Black Tide",
          echo: "You took the stolen bottle back on the rim road, seal unbroken, and the Black Tide has not come near the Cellar since.",
        },
        {
          kind: "dread",
          label: "Let the Black Tide know whose it was.",
          outcome: "You send one message to the Black Tide's buyers in the Gorge: the bottle's rightful owner, and that she is looking for it. The bottle is left on the Cellar's step by morning, with three bottles of apology beside it.",
          memory: "Told the Black Tide whose bottle it was",
          echo: "The Black Tide left the bottle on the step by morning, with three bottles of apology beside it.",
        },
        {
          kind: "trust",
          label: "“Be as pleasant as you like.”",
          outcome: "*She laughs, which is worse than any threat.* She does not leave the Cellar at all. She simply sends the Black Tide's captain the antidote, with a note: You will need this soon. He returns the bottle himself, running.",
          memory: "Chi Yue sent the Black Tide the antidote",
          echo: "She sent the Black Tide's captain the antidote with a single line, and he brought the bottle back himself, running.",
        },
      ],
    },
    opening: {
      crowd: "Alchemists from every hall in the Nine Provinces come to the edge of the sky for the Cellar's grand toast, and stand very carefully away from the edge.",
      guests: [
        { id: "chilian", line: "Demoness Chi Lian arrives late, loud and furious that she was nearly not invited. Matriarch Chi Yue pours her a cup without looking up. Neither of them says a word until the cup is empty, and then Chi Yue fills it again." },
        { id: "waner", line: "Ye Wan'er tastes every vintage and names its antidote before the label is turned. Chi Yue looks almost impressed, which frightens Wan'er more than anything." },
      ],
      comeuppance: "The Black Tide's captain stands at the very back of the toast holding a cup he has been told not to gulp. He sips. He survives. He weeps with relief.",
    },
  },
};
