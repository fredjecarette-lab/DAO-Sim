// Empress Hua Qing's court as a place you walk into: the Cloud Hall, five places of the Upper Realm Sovereign
// Citadel, eight things to ask her, six strolls and the Regalia of the Twin Seals.
// Matches data/domains/courtsB.ts (her court), companions/packC.ts (her pack), domains/oath/oath4.ts (her oath)
// and docs/STORY_BIBLE.md. Her book's colours: antique gold #6e5200, pale gold #e0be5c; motif phoenix; glyph 華.

import type { RealmHallDef } from "./types";

export const REALM_HALL_IMMORTAL_CITADEL: RealmHallDef = {
  realmId: "immortal_citadel",
  companionId: "huaqing",
  hallName: "The Cloud Hall",
  hallDesc:
    "The Cloud Hall is so wide that its far pillars are blue with distance, and clouds drift between them at the height of a man’s shoulder, parting for whoever the Empress permits to walk. The floor is white jade worn smooth by three thousand years of kneeling; golden phoenix screens stand behind the Cloud Throne, and beside it hangs the founding charter of the Tribunal, one of its two signatures bound across with a black ribbon. Nothing in the hall makes a sound unless she allows it.",
  hallArt:
    "An immense empty throne hall above the clouds: a white jade floor, dragon-carved columns receding into blue distance, low clouds drifting between them, a raised Cloud Throne before tall golden phoenix screens, a hanging charter scroll beside it with a black ribbon across one signature, the glyph 華 carved above the throne. Pale gold (#e0be5c) and antique gold (#6e5200) over white jade and soft sky blue; vast, still, cool morning light.",
  throneArt:
    "Hua Qing seated very straight on the Cloud Throne in layered court robes of white and antique gold fastened with a hundred small golden clasps, crowned, a jade sceptre across her knees and one finger lifted, as though the clouds drifting about the throne steps were waiting on it. Golden phoenix screens behind her, high cool light, an expression of dry and perfect patience.",
  chamberArt:
    "The Empress’s private chambers off the cloud-garden at evening: Hua Qing with her crown set aside on a lacquer table and her long black hair unbound, sitting beside the Sovereign at a low writing desk, pouring tea from a plain chipped clay pot, a brush and three written lines on the paper between them. Lamplight on pale gold silk and white jade, a window full of sunset cloud; quiet, wry and intimate.",

  places: [
    {
      id: "verdict_stair",
      name: "The Verdict Stair",
      glyph: "階",
      desc: "Thousands of white-jade steps climb out of the cloud sea to the Citadel’s gate, every one carved edge to edge with a Tribunal verdict against some sect of the Nine Provinces.",
      notes: [
        "Every step bears a verdict, carved so that any petitioner climbing to the Citadel must read the fate of a sect on the way up. The seven steps that condemned Cloudpeak have been chiselled smooth by the Empress’s order, and the chips kept in a jade box beside her throne. Pilgrims touch the smooth steps for luck now, which Grand Chancellor Lü has twice tried to forbid.",
        "The stair-sweepers, who are all the grandchildren of stair-sweepers, know which verdicts were overturned and which sects still send someone every spring to lay a flower on their own step. They also keep a tally, chalked under the balustrade, of every bow the Cloud Hall has gossiped about. The longest is the Patriarch’s thirty; the one they argue over most is a certain nineteen.",
        "The topmost step was left blank for three thousand years, reserved for the Tribunal’s last verdict, on Heaven itself. Hua Qing tells you what the founders meant to write there: nothing, ever, because she and Cang agreed that a court which believed it could judge Heaven had already become what it judged. She kept her half of that bargain to the letter. She is quietly glad, she says, that the step holds a treaty instead.",
      ],
      art: "A colossal white-jade stair climbing out of a sea of clouds towards a floating citadel gate, each step densely carved with columns of verdict script, a few steps near the top chiselled smooth and shining. Morning light, pale gold and white jade against blue sky; a tiny sweeper with a broom on a landing far off.",
    },
    {
      id: "long_gallery",
      name: "The Long Gallery",
      glyph: "畫",
      desc: "A corridor of the Cloud Palace a hundred paces long, hung with the portraits of eleven emperors who asked for the Empress’s hand and went home refused.",
      notes: [
        "Each of the eleven came to the Cloud Throne with a treaty, an army and a speech, and by custom each was painted before he went home. Visitors are always shown the Emperor Rui, whose proposal lasted two hours, and the one with the squint, who fidgeted. The painters were paid double, by tradition, for having to sit so near a disappointed man.",
        "Each emperor left something behind, and the Empress kept every one: a ring, a war-horse’s bridle, a book of love poems so bad that she has it read aloud at the New Year. The servants dust the portraits every morning and the keepsakes never. The seventh emperor’s gift was a hedge of night-blooming jasmine, which is why the gallery smells of it after dark.",
        "Hua Qing refused the eleven for eleven different reasons and one true one: each of them, somewhere in his speech, assured her that she must be tired. The twelfth frame was hung the week she signed her pact with you, before anything had been asked, and she chose its size herself. When you point out that it is large enough for two, she says that a frame is a long-term investment, and changes the subject to grain.",
      ],
      art: "A long palace gallery of white jade and pale gold, eleven grand portraits of crowned emperors in carved frames receding along one wall, tall windows full of cloud along the other, evening light slanting across the floor and a few jasmine petals drifting on it. Antique gold and soft blue; stately, faintly comic, very quiet.",
    },
    {
      id: "cloud_garden",
      name: "The Cloud-Garden",
      glyph: "園",
      desc: "Behind the Cloud Throne a door no wider than a servant’s opens onto a garden on the bare top of a cloud: white jade paths between rows of trees, a small pavilion and one impossibly tall pillar.",
      notes: [
        "No one walks in the cloud-garden without the Empress’s leave, and the court has always assumed it is a place of state; the gardeners are sworn to silence and paid like ministers. What they grow there is mulberry, row upon row of a common lowland kind that has no business above the clouds. Visiting botanists are told it is ornamental.",
        "The Empress’s house was a minor one before her crowning, and its fortune was silkworms; the trees are grown from cuttings of the ones she fed as a girl. The gardeners keep a tray of silkworms in the pavilion, unofficially, descended from her family’s own. Once a year, on a day the court does not know, she feeds them herself and sorts the leaves by age without looking.",
        "The tall pillar at the garden’s edge is the highest in the Cloud Palace, and a thousand years ago Wen Jue climbed it in his slippers, in front of an embassy, to bring down a kite caught at the top. The kite was hers: she had flown it from the garden, the one girlish game she still allowed herself. It hangs torn in her chambers, and she has flown none since; she has begun, she tells you, to price a new one.",
      ],
      art: "A garden on top of a cloud: white jade paths between rows of green mulberry trees, a small open pavilion, and at the edge an impossibly tall white pillar rising into the sky, blue air and sunlit cloud all round. Pale gold light, soft greens and white; serene, private, a little lonely.",
    },
    {
      id: "oath_vault",
      name: "The Oath Vault",
      glyph: "誓",
      desc: "A round, windowless chamber beneath the Cloud Hall, lined floor to ceiling with niches, and in every niche a jade cup that witnessed an oath sworn at the Cloud Throne.",
      notes: [
        "For three thousand years every oath at the Cloud Throne has been sworn over jade and the cup sealed here afterwards, a witness that cannot break. There are more than forty thousand of them, each labelled in the Chancellery’s hand with the date and the names. The vault-keeper will tell any visitor, with some pride, how many of those oaths were later broken, and the number is most of them.",
        "Among the jade, at eye height, stands one cup of plain clay with a potter’s thumbprint baked into its rim, and the vault-keeper will not say whose oath it witnessed. The kitchen girl who carried it up the Verdict Stair is famous in the lower kitchens now. She has been offered three marriages and a post at court, and has refused them all to go on baking bread.",
        "The Empress’s own coronation cup stands on the top shelf, and it is cracked. She swore over it at twenty to rule the Upper Heavens alone and well, and two thousand years later, on the morning after Wen Jue’s funeral, it was found split from rim to foot with no one having touched it. She has never had it moved: she says it was the only witness in the Citadel honest enough to break.",
      ],
      art: "A round windowless vault lined floor to ceiling with small niches, each holding a pale jade cup glowing faintly in lamplight, the rows receding upward into darkness; at eye height a single plain clay cup among the jade. Antique gold lamplight, cool jade white, deep shadow; hushed and solemn.",
    },
    {
      id: "cloud_veins",
      name: "The Upper Cloud Veins",
      glyph: "脈",
      desc: "Beneath the Citadel’s foundations the cloud turns to rock, and seams of Nine-Heavens Jade run through it like frozen light, worked by miners on rope-ladders over a drop of ten thousand li.",
      notes: [
        "The Upper Cloud veins are the oldest treasury in the world, jade crystallised in the bones of celestial dragons, and for three millennia not a stone of it left the Upper Realm except as an imperial gift. The Empress opened them to Cloudpeak’s forge over eleven objections from Grand Chancellor Lü, and answered his twelfth with a single word. Immortal mulberry grows wild along the upper seams, where the jade warms the rock.",
        "The miners work in pairs roped together, and the custom is that a pair share one name between them for as long as they work the veins, so that neither ever falls alone. The Cloud-Treasury Envoy who sells the jade below the Citadel still has a pair-name, though his partner fell two hundred years ago, and he signs every receipt with both halves of it.",
        "The deepest seam is not jade at all but plain grey hill-stone, and it is the only thing in the Upper Realm the Empress owns as herself rather than as the crown. It is a cartload of her family’s hillside, the slope where the mulberries grew, which she had set into the Citadel’s foundations on the day she was crowned, so that whatever came she would be standing on her own ground. No one else alive knows it is there, and she shows it to you by lamplight, without a word.",
      ],
      art: "The underside of a floating citadel where cloud turns to rock, seams of glowing pale-gold jade running through it like frozen light, rope-ladders and small lanterns hanging over a sheer drop to a sea of cloud far below. Pale gold, white jade and twilight blue; dizzying, one tiny miner on a ladder.",
    },
  ],

  topics: [
    {
      id: "huaqing_t_clouds",
      title: "The clouds in her hall",
      stage: "aligned",
      text: "*She lifts one finger. Between the nearest pillars a cloud stops drifting, as a servant stops in a doorway.* “You wish to know whether they obey me.” *She lowers the finger; the cloud goes on its way.* “They do not. They were here before the Citadel and will be here after it. When I was crowned I was twenty, and so frightened that I could not speak above a whisper, and the hall was far too large to hear me.” *She turns a ring.* “So I learned to say everything with one finger. The court watched the finger. In time the clouds watched the court, and copied it.” *Dry:* “It is the oldest lie in the Upper Heavens, and the most useful. You will kindly not repeat it to my ministers.”",
    },
    {
      id: "huaqing_t_lu",
      title: "Grand Chancellor Lü",
      stage: "aligned",
      text: "“Lü has served the Cloud Throne for six hundred years, and objected to everything I have done for five hundred and ninety of them.” *She does not look up from her scroll.* “He objected to opening the veins. He objected to the seven steps. He objected, in writing, to the chair you are sitting on.” *She turns a page.* “He is the most valuable man in the Citadel. Every minister who wishes to flatter me must first get past a man who never has.” *A pause, precise as a brushstroke.* “When the Tribunal fell he was the first minister to ask whether I was well. I had him demoted for a day for impertinence, and promoted the next for the same reason.” *Dry:* “He has not asked since. I find I rather miss it.”",
    },
    {
      id: "huaqing_t_charter",
      title: "The founding charter",
      stage: "sworn",
      text: "*She looks at the scroll beside the Cloud Throne, two signatures side by side, a black ribbon tied across one of them.* “I was twenty-one when we wrote it. Cang wore the face of a man of twenty-five, which I took for a sign of honesty.” *Her mouth thins.* “The throne would check the court. The court would check the throne. Neither would ever rule the Nine Provinces alone. I wrote that clause myself, and I was very proud of the grammar.” *She is quiet a moment.* “It worked for two thousand years. Then a man I loved asked three questions in one week, and I learned what a check is worth when one side keeps the other’s clocks.” *She turns from the charter.* “I keep it hanging so I never forget I signed it. The ribbon is so I never forget who else did.”",
    },
    {
      id: "huaqing_t_shenyi",
      title: "Shen Yi’s empty rooms",
      stage: "sworn",
      text: "“The servants talk, then.” *She sets down her brush.* “Yes. Her rooms are aired every morning and swept every night, and the sword-rack is oiled, though there is no sword on it.” *She folds her hands.* “She was twelve when she knelt in this hall with a blade taller than herself and swore it to me. I accepted, and then I was cold to her for thirteen years, because the Tribunal watched what I loved, and I had already learned what it did with that.” *Her voice does not change.* “Cold kept her alive. It also kept her from knowing.” *A long pause.* “I will not tell her about the rooms, and nor will you.” *Very dry:* “She would cry, and then she would apologise for crying, and I should have to watch both.”",
    },
    {
      id: "huaqing_t_wenjue",
      title: "Her Dao partner",
      stage: "pact",
      text: "“Wen Jue.” *She says it carefully, like setting down a full cup.* “He laughed at my rings. All of them, separately. He made tea so badly that the servants hid the leaves, and he climbed the highest pillar in the palace in his slippers to rescue a kite of mine, in front of an embassy.” *Something very near a smile.* “He was a minor scholar of the Tribunal’s archives with a stammer and no ambition, and I chose him because he was the only man in the Upper Heavens who never once told me I must be tired.” *She looks at her hands.* “He asked three questions about Cang. I told him to stop. He didn’t, because I wouldn’t have.” *Quietly:* “In a thousand years I have said his name aloud to one person. I find I do not regret the choice.”",
    },
    {
      id: "huaqing_t_old_crown",
      title: "The crown that made her faint",
      stage: "pact",
      text: "“The coronation crown of the Upper Heavens weighed as much as a child of six.” *She says it as she would read a tariff.* “Solid gold, nine phoenixes, a pearl for every province. I wore it through the whole rite, and then I fainted on the Verdict Stair in front of ten thousand witnesses.” *Dry:* “My first decree was a lighter crown. The court called it vanity. It was arithmetic.” *She lifts the crown she wears now from her head and turns it in her hands, thin as a leaf.* “I never melted the old one. Three thousand years in a locked chest, and I did not know why I kept it.” *She sets her own crown back, perfectly straight, and looks at you.* “I have begun to suspect I was waiting for a head I could trust not to drop it.”",
    },
    {
      id: "huaqing_t_clasps",
      title: "The hundred clasps",
      stage: "wed",
      text: "*She sits on the edge of the bed in her court robe, every clasp fastened, watching you look at them.* “One hundred golden clasps. Each engraved with an article of the law of the Upper Heavens, in characters smaller than a grain of rice.” *She holds out her wrist. The first clasp reads: The throne shall not be hurried.* “I chose the articles at twenty. The robe-makers wept. A robe that takes an hour to remove, I told them, is a robe no one can take off an empress in anger.” *Her mouth curves.* “It never occurred to me that someone might take it off her slowly, on purpose.” *She leans back on her hands, unhurried.* “Read me the articles as you go, husband. Every one. I wrote them; I shall know if you skip.”",
    },
    {
      id: "huaqing_t_lines",
      title: "What she writes at dawn",
      stage: "wed",
      text: "“In the Upper Heavens nothing that matters is said before it is written.” *She sits at her writing table in your outer robe, brush in hand, the morning white on the cloud-garden behind her.* “So every morning since the rite I have written one line before you wake.” *She slides a slim book bound in pale gold silk across the table, half full, in her finest hand.* *The first line records the weather. So does the second. By the tenth she has stopped pretending: ‘He sleeps with one hand open, as if he expects to be given something. I find I would like to be the one who gives it.’* “Do not read the rest.” *She does not take the book back.* “Read the rest,” *she amends, very dry,* “and then write tomorrow’s yourself. We shall alternate. It is a treaty, husband. They always are.”",
    },
  ],

  strolls: [
    {
      id: "huaqing_s_flower",
      placeId: "verdict_stair",
      text: "*Halfway down the Verdict Stair an old woman in the faded robes of some small southern sect is laying a white chrysanthemum on her own step, the one that disbanded her sect four hundred years ago.* *She sees who is coming and prostrates herself on the jade.* *The Empress stops one step above her.* “Rise. You were here first.” *She reads the verdict, every character, in silence.* “Willow Bank,” *she says at last.* “Eleven disciples.” *The old woman does not lift her head.* “Ten, Majesty. One died on the road home.” *Hua Qing turns to you.* “Make a note.” *Lower, as you walk on:* “I remember the weather that day. I did not remember the sect. I shall now.”",
    },
    {
      id: "huaqing_s_emperors",
      placeId: "long_gallery",
      text: "*The Empress walks the Long Gallery as a general walks a line of prisoners, hands folded behind her.* “Rui. Two hours. He compared me to the moon eleven times and the sea four.” *Next frame.* “Emperor Hai. Brought forty thousand cavalry to propose, and forgot to feed them.” *Next.* “The one with the squint. He fidgeted. I have forgotten his name on purpose.” *She glances at you sidelong.* “You are counting how many of them you could have beaten.” *You admit it is all eleven.* “Ten,” she corrects. “The fourth was a very fine poisoner.” *She walks on.* “I miss him a little. He wrote beautiful letters.”",
    },
    {
      id: "huaqing_s_leaves",
      placeId: "cloud_garden",
      text: "*In the pavilion of the cloud-garden a shallow tray of silkworms crunches softly, like rain.* *The Empress glances once at the door, then binds back her sleeves and begins sorting mulberry leaves into three piles by age, without looking, her fingers quicker than any you have seen at court.* “Young leaves for the young. Old leaves for the old. Never mix them, or they sulk.” *She lays a leaf before the fattest worm.* “They do not care that I am an Empress. They judge the leaf.” *She glances up, catches you smiling, and her hands go still.* “This did not happen,” she says. “Pass me that basket.”",
    },
    {
      id: "huaqing_s_pillar",
      placeId: "cloud_garden",
      text: "*At the edge of the cloud-garden the great pillar rises into the blue until it hurts to look at.* *The Empress stops at its foot and lays her palm against the white jade, as some people touch a horse.* “Two hundred and eleven feet. He measured it on the way up and reported it on the way down, as though it were a matter for the archive.” *She tips her head back.* “I was so angry I did not speak to him for a day.” *A pause.* “It was the best day of my reign.” *She takes her hand from the pillar.* “Do not even think of it. You would want to beat his time.”",
    },
    {
      id: "huaqing_s_vault",
      placeId: "oath_vault",
      text: "*The vault-keeper is an old man with a lamp and a ledger, and he leads you round the niches with enormous pride.* “Forty-one thousand and six oaths, Majesty. Twenty-eight thousand broken.” *The Empress inclines her head as if receiving a census.* *At one niche she stops, lifts down a jade cup with both hands and gives it to you.* “Emperor Rui’s. He swore eternal devotion over this the day I refused him. Within the hour he had proposed to a minister’s daughter.” *She takes it back and sets it in its place exactly.* “I keep it on a low shelf,” she says, “so that I may look down on it.”",
    },
    {
      id: "huaqing_s_ladders",
      placeId: "cloud_veins",
      text: "*The rope-ladders over the jade seams sway above ten thousand li of empty cloud. The Empress climbs down them in court silk without once looking at the drop, and without once being seen to breathe hard.* *Two miners roped together flatten themselves against the rock to let her pass, and the younger, a girl of perhaps sixteen, forgets herself.* “Careful, auntie, that rung’s loose.” *Her partner goes grey.* *Hua Qing tests the rung, finds it loose, and steps over it.* “Thank you, child.” *Two rungs further down, to you, very quietly:* “Auntie. Three thousand years. I shall think about that all week.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Twin Seals",
    setDesc:
      "Five pieces the Cloud Throne kept in locked chests for three thousand years, each remade by the Empress’s order for the one equal she ever chose. In the Upper Heavens a treaty is sealed twice; she says the regalia are her second seal.",
    weaponStyle: "spellcraft",
    pieces: [
      {
        slot: "weapon",
        name: "The Second Sceptre of the Cloud Throne",
        desc: "Cut from the same block of Nine-Heavens Jade as the Empress’s own sceptre and laid in the treasury on the day the Tribunal was founded, for a co-ruler the founders swore the Citadel would never have. No hand lifted it for three thousand years; the first time yours did, every cloud in the Cloud Hall turned to look.",
        art: "A long ruyi sceptre of pale gold-white Nine-Heavens Jade, its head carved as a coiling phoenix among clouds, an antique gold silk tassel at the grip, a faint wisp of cloud curling round it. Cut out on a plain background.",
      },
      {
        slot: "head",
        name: "Coronet of the First Decree",
        desc: "The solid-gold coronation crown that made a twenty-year-old empress faint on the Verdict Stair, melted down at last and recast at a third of its weight, nine phoenixes and every provincial pearl kept. She says she has made enough people kneel under that gold; now it can sit on a head she trusts not to drop it.",
        art: "A light, delicate coronet of beaten gold, nine tiny phoenixes in a ring with small pearls between them, thin as a leaf. Cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "Mulberry-Silk Court Armour of House Hua",
        desc: "Woven from the silk of worms descended from the ones she fed as a girl, forty layers deep over plates of jade as thin as a fingernail, it turns a blade and weighs no more than a court robe. It is the only thing in the Citadel made from her family’s fortune rather than the crown’s, and she gives it as a woman, not an Empress.",
        art: "High-collared court armour of layered pale gold mulberry silk over thin plates of white jade, fine phoenix embroidery at the shoulders, a row of small golden clasps down the front. Cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "Phoenix Mantle of the Cloud Hall",
        desc: "Unpicked from the golden phoenix screen that stood behind the Cloud Throne for three thousand years and watched every audience she ever gave. She had it made into a mantle so that whatever it sees next, it will see from beside her, not behind.",
        art: "A sweeping mantle of antique gold cloth worked with a great spread-winged phoenix, plainly unpicked from a painted screen, its edges trimmed with small white jade beads. Cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Gloves of the Poisoned Treaties",
        desc: "The white silk gloves she has worn to open every letter from the Velvet Abyss for nine hundred years; Ye Mo’s ink has never once got through them. The Empress of the Abyss writes to you now as well, and Hua Qing will not lose her equal to stationery.",
        art: "A pair of slim white silk court gloves, faintly stained at the fingertips with dark violet ink, a small golden clasp at each wrist. Cut out on a plain background.",
      },
    ],
  },
};
