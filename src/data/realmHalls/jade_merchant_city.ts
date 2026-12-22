// Princess Feng Zhi's court as a place you walk into: the Jade Merchant Metropolis (see types.ts).
// Matches her court in data/domains/courtsA.ts, her book (phoenix, 詔, imperial purple and lavender) and STORY_BIBLE.md.

import type { RealmHallDef } from "./types";

export const REALM_HALL_JADE_MERCHANT_CITY: RealmHallDef = {
  realmId: "jade_merchant_city",
  companionId: "fengzhi",
  hallName: "The Hall of the Phoenix Decree",
  hallDesc:
    "The ninety-nine stairs end in a long hall of green jade whose floor is inlaid as a weiqi board, nineteen lines by nineteen, so that every petitioner stands on an intersection and every courtier knows exactly what that placing means. At its head, under a canopy of imperial purple where a gold phoenix holds a sealed scroll in its beak, the Princess’s throne faces the harbour through windows tall enough to count the masts. Nothing in the hall is loud but the clerks’ abacuses, and those stop when she lifts a finger.",
  hallArt:
    "The empty throne hall at the top of an emerald spire: a long floor of green jade inlaid as a giant weiqi board with a few black and white stone discs set at its intersections, a throne under a canopy of deep imperial purple embroidered with a gold phoenix holding a sealed scroll, and tall windows behind it opening on a harbour full of masts in golden late-afternoon light. Imperial purple, lavender, imperial gold and jade green; still, exact and expensive, seen from the foot of the board looking up the hall.",
  throneArt:
    "Princess Feng Zhi on her throne in court robes of imperial purple and gold, a golden hairpin in her hair, tapping her jade seal against her lips as she studies the viewer as if across a weiqi board; the green jade board-floor runs towards the foreground and the gold phoenix canopy hangs above her. Cool harbour light from the tall windows behind, lavender shadows; regal, amused and quietly dangerous.",
  chamberArt:
    "Princess Feng Zhi alone with the Sovereign in her observatory at the top of the spire after dark, her hair down and her golden hairpin lying on the star maps, curled on cushions across a weiqi board from him with a half-played game between them. A bronze lens and a round window full of harbour lanterns behind; warm lamplight on imperial purple silk, lavender night outside; intimate and easy, her guard plainly down.",

  places: [
    {
      id: "observatory",
      name: "The Star Observatory",
      glyph: "星",
      desc: "The spire’s crown: a round room of bronze and purple lacquer around a great brass lens, its walls papered with star maps, its one table a weiqi board with a game always laid.",
      notes: [
        "The great lens was ground for the old governors to watch the sky, and the Princess uses it to watch the sea: from this window she can read a ship’s draught at twelve li and name its tariff before it reaches the locks. The maps on the walls are half constellations and half tide tables, and she reads both the same way, as a board whose next move is already showing. Guild-masters invited up here are offered tea and the losing side of whatever game is laid.",
        "By the east window stands a second board that nobody plays: a game begun the week she came into exile, one stone for every move she has made against the capital, a loan here, a tariff there, a well-placed rumour. Stewardess Ling dusts around it with a feather and will dismiss any maid who breathes on it. Her friends know the count without asking, and lately they have noticed it has not grown since a certain Sovereign started climbing the stairs.",
        "The board she plays on was her mother’s, carried out of the palace in a laundry basket on the morning of the exile. Beneath the centre point is a hollow no wider than a fingernail, where her mother kept one spare white stone to cheat with, and Feng Zhi found it the night of the funeral with the stone still inside. It is there now; in eight years she has never used it. The day she does, she tells you, you will know she is either truly desperate or truly happy.",
      ],
      art: "A round observatory at the top of an emerald spire: a great brass lens on a bronze mount aimed through a round window over a night harbour, walls papered with star maps and tide charts, a low table with a half-played weiqi board and a second untouched board by the east window. Imperial purple lacquer, gold fittings, lavender starlight and a scatter of harbour lanterns; hushed and studious.",
    },
    {
      id: "harbour_courts",
      name: "The Harbour Courts",
      glyph: "判",
      desc: "Three stone courthouses shoulder to shoulder on the quay, their doors open to the gulls, with a bronze noon bell hung between them above the advocates’ steps.",
      notes: [
        "Every trade dispute in the Metropolis is heard here and judged by noon, or judged in the Princess’s favour by default, a rule that has made the city’s merchants punctual and its advocates athletic. The First Court hears cargo, the Second contracts and the Third everything that smells of fish. At the stroke of noon the clerks close their ledgers mid-sentence, and more than one fortune has been lost by a man who paused for breath.",
        "The noon bell is rung by hand from a water clock in the clerks’ loft, and the clerks keep an unwritten custom they call the Long Noon: when a widow or an orphan is mid-plea, the bell-rope sticks. It has stuck four hundred and twelve times in eight years. The Princess has read every one of those verdicts and has never once asked why the bell is so badly kept.",
        "Case one of the Harbour Courts, filed the winter her mother died, is the Third Daughter against the Inner Treasury of the old Imperial Court, for the cost of a minor consort’s funeral, billed to the dead woman’s own allowance with interest. No one from the capital came by noon, so it was judged in her favour by default, and the debt has never been paid. She keeps the verdict in the courts’ archive under her own seal, and every loan she makes her brothers carries that same interest, to the hundredth part.",
      ],
      art: "Three grey stone courthouses side by side on a busy quay, doors open, a bronze noon bell hanging in a timber frame above the advocates’ steps, gulls overhead and moored junks behind. Bright late-morning light, jade-green roof tiles and purple banners bearing a gold phoenix crest; brisk and orderly, one small robed figure running along the quay.",
    },
    {
      id: "pearl_bridge",
      name: "The Pearl Bridge",
      glyph: "橋",
      desc: "A humped bridge of white stone over the Grand Canal, its balustrade studded with river pearls, and at its exact middle a line of brass worn bright as a blade.",
      notes: [
        "The bridge joins the Emerald Spire’s quarter to the Golden Vault’s, and the brass line at its centre marks where one queen’s city ends and the other’s begins. For six years neither queen set foot on it; their envoys met on the line instead, toe to toe, and Bai Zhan polishes it himself every month. The pearls in the balustrade are the old canal toll, one pressed into the mortar by every ship’s master who paid it, and there are eleven thousand and six of them.",
        "Every Lantern Festival, sweethearts from the two quarters meet on the brass line and kiss across it without stepping over, which is said to bring a marriage that never runs short of money or arguments. What friends of the Spire also know is that the line is not quite central: it lies three finger-widths towards the Golden Vault. The Princess had it measured the morning it was laid; the heiress has never troubled to measure it at all, which the Princess finds far more insulting than a protest would have been.",
        "The brass was not bought. It was poured from the brass abacus Zhao Linyu used to beat her at sums at the governor’s lessons, which the two of them broke in half the day they stopped speaking; each sent her half to the founder in secret, without a note, not knowing the other had. The old founder told the Princess on his deathbed, and she suspects he told the heiress too. She has paid Bai Zhan for polishing the line every month for six years, in sealed envelopes, and is fairly sure she is not the only one.",
      ],
      art: "A humped white stone bridge over a wide canal, its balustrade studded with river pearls and a bright brass line inlaid across the deck at its exact centre, the emerald spire rising on one bank and a gilded vault-palace on the other. Lantern-lit dusk, purple and gold sky mirrored in the water; tense and beautiful, the bridge empty.",
    },
    {
      id: "lower_ward",
      name: "The Lower Ward",
      glyph: "燈",
      desc: "Below the canal locks, where the dyers’ vats steam blue and the lantern-makers’ row hangs a thousand unlit lanterns out to dry, the houses stand on stilts above the spring tides.",
      notes: [
        "Every lantern that rises from the canals at the festival is made here, by families who have glued paper and bent bamboo for thirty generations, and every lane is named for a dye: Indigo Steps, Madder Alley, the Saffron Turn. At spring tide the canal comes up through the floorboards and the whole ward moves upstairs for three days and cooks on the roofs. Visitors find it poor; the Lower Ward finds visitors slow.",
        "The ward knows perfectly well that the woman in the grey cloak, hair pinned like a merchant’s wife, who eats noodles at Old Gan’s stall on the first of every month and argues about the price of lamp oil, is the Princess. It is a point of local honour never to say so; the children call her the Grey Aunt. Old Gan keeps a stool for her that no one else may sit on and charges her double, which she pays, and which he gives to the ward’s lantern school.",
        "The Lantern Festival assassins she hired herself were five Lower Ward dockhands, paid in advance and told to miss. The trash young master who stumbled into the knife’s path came within a hair of being cut, because the knife-man was trying so hard to miss the Princess that he lunged wide. She still pays that knife-man a small pension, for his nerves; he lives on Madder Alley, and she has told no one but you that the most dangerous moment of her life was arranged by her and nearly botched by a man afraid of hurting her.",
      ],
      art: "A crowded canal ward on stilts below great stone locks, lanes strung with hundreds of unlit paper lanterns drying on lines, dyers’ vats steaming indigo blue, washing and fishing nets hung between the houses. Soft grey morning light warmed by the lanterns’ colours, the emerald spire glimpsed far above; poor, busy and alive.",
    },
    {
      id: "golden_ledger",
      name: "The Golden Ledger",
      glyph: "簿",
      desc: "The great auction house of the Metropolis: a sunken floor of gold lacquer ringed by tiers of carved seats, where each lot turns slowly on a jade dais beneath a dome painted with coins.",
      notes: [
        "Bids at the Golden Ledger are made by opening a fan, raised by tilting it and withdrawn by closing it, so a busy sale sounds like a flock of birds taking off. Since the affair of lot forty-one the appraisers examine every cracked mirror three times before it goes on the block, and ‘the Sovereign saw it first’ is the city’s way of telling a man he was too slow. The ledger itself, a book of gold leaf on the auctioneer’s stand, has lain open for ninety years and records every sale since the house first opened its doors.",
        "One seat in the fourth row, the one with the scuffed arm, is never sold at any price: it is where the Sovereign sat for lot forty-one, and merchants rub the arm for luck before a large bid. The auctioneers have a private language of coughs for warning one another that the Princess’s agents are bidding, and the Princess has an agent who coughs in it. The house has not yet worked out which of its own coughs are hers.",
        "In eight years the Princess has bought exactly one lot for herself: number nine in a palace clearance sale, ‘portrait of an unknown consort, chin poorly rendered’. The heiress ran that sale, knew perfectly well whose mother it was, and before the Princess’s agent could open a fan had set the reserve at a single copper and knocked it down to the first bid. Neither queen has ever spoken of it, and the copper is still tucked behind the frame in the Princess’s study.",
      ],
      art: "An auction hall with a sunken floor of gold lacquer ringed by tiers of carved seats, a jade dais turning a single lot in a shaft of light, a dome painted with coins, and an open book of gold leaf on the auctioneer’s stand. Warm amber and imperial purple with glints of gold; opulent and hushed, the seats empty.",
    },
  ],

  topics: [
    {
      id: "fengzhi_t_stairs",
      title: "The ninety-nine stairs",
      stage: "aligned",
      text: "*She taps her jade seal against her lips, deciding whether the question deserves an answer.* “A hundred stairs is a palace, Sovereign, and a palace needs an emperor’s leave. Ninety-nine is a merchant’s tower, one step humbler than a throne, so no edict from the capital can say We built above Our station.” *She sets down a black stone.* “The hundredth stair existed. We had it torn out the week We arrived and kept its gilded cap.” *A faint smile.* “The stairs also tell Us everything about a petitioner. A man who rests on the fiftieth will haggle. A man who runs all ninety-nine wants something badly. A man who counts them aloud is an accountant, and We hire him.” *Her eyes lift to yours.* “You did not rest, you did not run and you did not count. We are still deciding what that means.”",
    },
    {
      id: "fengzhi_t_ling",
      title: "Stewardess Ling",
      stage: "aligned",
      text: "*She does not look up from the manifest she is stamping.* “Ling was a junior bookkeeper in the Inner Treasury, nineteen, like Us, and the only clerk in the palace who said aloud that the charge against Us was nonsense. The morning We left the capital she was waiting at the gate with one abacus and a bundle of clothes.” *Stamp.* “She has not found an error in Our accounts since, which she considers a professional insult.” *Another stamp, slower.* “Eight years. She arranges Our days, answers Our brothers and frightens Our guild-masters, and she has never once asked for more money, so We raise her wages every New Year and she sends Us a letter of protest.” *She lifts her eyes at last.* “If you wish to know what We think of you, Sovereign, do not ask Us. Read Ling’s schedule. She always knows first.”",
    },
    {
      id: "fengzhi_t_longgame",
      title: "The board by the window",
      stage: "sworn",
      text: "*She waves the attendants out and crosses to the untouched board by the east window.* “Eight years. Every stone a move against the capital.” *She touches one, then another.* “The loan that bought their northern grain. The rumour that cost the first crown prince his favourite general. The tariff that made Feng Ruo write Us a very frightened letter.” *Her voice drops, and the ‘We’ goes with it.* “I meant to finish it. I had the last stone chosen, the one that takes the throne, and I carried it in my sleeve for two years.” *She draws it out, a plain black stone, and presses it into your palm.* “I haven’t placed a stone on this board since you first climbed my stairs. I find I no longer want to win this game.” *She closes your fingers over it.* “Keep that for me. I don’t trust myself with it.”",
    },
    {
      id: "fengzhi_t_linyu",
      title: "The heiress across the canal",
      stage: "sworn",
      text: "*She taps her seal against her lips for so long you think she will not answer.* “At the governor’s lessons Linyu sat on Our left and beat Us at sums every day for a year. Every day. She used a cheap brass abacus and We used Our head, and she still won.” *A thin smile.* “When her father died I wrote to her from the capital. Four pages. She sent them back with two characters corrected in red.” *The royal ‘We’ has gone; she has not noticed.* “When I came here in exile, the first caller at the spire was Linyu, with a bill for my harbour moorings and a basket of the plums we used to steal from the governor’s orchard.” *She sets the seal down.* “I have hated her very carefully for eight years, Sovereign. It is the most attention I have ever paid anyone.” *A glance.* “Until you.”",
    },
    {
      id: "fengzhi_t_seal",
      title: "Half of everything",
      stage: "pact",
      text: "*She lifts her half of the pact-seal on its cord and turns it in the lamplight, the moon pearl glinting at the join.* “The carver wept, you know. Heaven jade does not like to be split. He said it was like cutting a song in two.” *She fits it to yours; it goes only one way.* “I lied in my vow. I said I had never given anyone half of anything. I gave Linyu half a brass abacus once, and Ling half my bread on the road out of the capital.” *A small breath.* “But I never gave anyone half of what I am. For eight years the city was all I was. Now half its seal hangs on your chest and half on mine, and I wake in the night to check that mine is still warm.” *She does not let go of your hand.* “It always is.”",
    },
    {
      id: "fengzhi_t_fengruo",
      title: "Feng Ruo’s letters",
      stage: "pact",
      text: "*She brings a lacquered box from her study and sets it on the weiqi board between you.* “My brother’s letters. Feng Ruo. Thirty-two of them: one a season, eight years.” *She does not open it.* “He was eleven when I was exiled. He hid under the table and cried, and then they put a brush in his hand and he signed with everyone else.” *Her fingertips rest on the lid.* “He writes every season. He never asks for money; that is how I know the letters are his and not the court’s. He asks whether the harbour freezes. He asks whether I still cheat at weiqi.” *A long silence.* “I answer each one with a single line about the weather.” *She looks at you, and for once she does not know her next move.* “If he came to the Pearl Bridge one day, alone, would you stand on it with me? I don’t know what I would say. I only know I would want you there when I said it.”",
    },
    {
      id: "fengzhi_t_coin",
      title: "The coin of two profiles",
      stage: "wed",
      text: "*Morning, and she is sitting up against the pillows in your inner robe, turning the first coin the mint ever struck over and over in her fingers: her profile, then yours.* “The mint master asked Us which face is heads. We said We would decree it later.” *She flips it high, catches it on the back of her hand and covers it with her palm before you can see.* “Here is the decree. If it is Us, We stay in bed until noon. If it is you, We stay in bed until noon and Ling cancels the guilds.” *She does not lift her hand.* “I never look,” *she admits softly, the royal ‘We’ lost somewhere in the sheets.* “I don’t need to. I rigged it both ways.” *She drops the coin on the pillow and pulls you back down by your collar.*",
    },
    {
      id: "fengzhi_t_stakes",
      title: "The stakes she never named",
      stage: "wed",
      text: "*The observatory, long past midnight. The same game has lain on the board for a month, and neither of you has finished it.* *She sits across from you with her hair loose and her robe of imperial gold slipping from one shoulder, and she does not fix it.* “You keep asking about the stakes, husband.” *She places a white stone without looking at the board.* “If I win, you stay another night. If you win, you stay another night.” *A slow smile.* “I never said them aloud because a princess who is that sure of a game is either a fool or in love, and I preferred to be seen as neither.” *She leans over the board until her hair spills across the stones and scatters the whole left side.* “Oh dear,” *she murmurs against your mouth.* “We shall have to start again.”",
    },
    // Asked only when it holds (game/realmHall.ts topicShown): her couple in the Concord.
    {
      id: "fengzhi_t_fengling",
      title: "The feather she never priced",
      stage: "pact",
      req: { partner: "fengling" },
      text: "*There is a phoenix feather in the jade case on her desk, where the auction house’s prize lots usually wait for her seal.* *It has no tag.* “Ling asked Us what it is worth. We said We would appraise it later. That was four months ago.” *She taps her seal against her lips.* “The War-Queen of the Wastes paid my bill at Auntie Rong’s Long Kitchens, Sovereign. I paid hers back. She paid mine again. A ledger kept like that never closes, and I find I do not want it to.” *The royal ‘We’ slips; she lets it.* “Every man who ever wanted me priced me first. My father, Fang Yi’s page, three guilds and a governor. She walked into my Golden Ledger, outbid me for a dais of phoenix feathers, and burned the lot so that no one could ever sell them again.” *She closes the case on the one feather the War-Queen did not burn.* “There is a contract on the quay with three names on it and one of them crooked. If a clerk ever straightens it, I shall have him drowned. Mostly in paperwork.”",
    },
  ],

  strolls: [
    {
      id: "fengzhi_s_noon",
      placeId: "harbour_courts",
      text: "*The noon bell is a breath away when an advocate in a rain-soaked robe comes sprinting down the quay with a scroll held over his head.* *Feng Zhi stops on the court steps to watch, seal against her lips.* “Twelve paces,” *she murmurs.* “He will not make it.” *Above you, the clerk in the bell-loft has his hand on the rope, and does not pull.* *The advocate hurls himself through the door. Only then does the bell ring.* *She walks on as if nothing has happened.* “Something is wrong with that bell, Sovereign. It has been wrong for eight years.” *A pause.* “We have decided never to have it mended.”",
    },
    {
      id: "fengzhi_s_line",
      placeId: "pearl_bridge",
      text: "*Halfway across the Pearl Bridge Feng Zhi slows, and stops exactly one toe’s width from the brass line.* *On the far side Bai Zhan is kneeling with a polishing rag; he looks up, sees who it is, and polishes slightly faster.* “Captain,” *she says.* “Highness,” *he says.* *Neither mentions anything else.* *She turns to you, eyes glinting.* “You may cross, Sovereign. You are not a queen. Go and stand on her side and tell Us how the air tastes.” *When you do, she folds her arms.* “Well?” *You tell her it tastes of gold leaf and spite.* “Correct,” *she says, very pleased, and holds out her hand to bring you back.*",
    },
    {
      id: "fengzhi_s_noodles",
      placeId: "lower_ward",
      text: "*She has changed into a grey cloak and pinned her hair like a merchant’s wife, and everyone at Old Gan’s noodle stall avoids the word ‘Princess’ with great determination.* *Gan sets one bowl before her stool and another before you.* “Double, for her,” *he tells you.* “Single for you. You look honest.” *Feng Zhi tastes the broth, informs him the oil is cut with lamp oil, and pays double without blinking.* *A small girl tugs at your sleeve.* “Are you the Grey Aunt’s husband?” *Feng Zhi chokes on a noodle.* *When she can speak:* “He is Our… tax adviser.” *The girl looks you over, unconvinced, and runs off to tell everyone.*",
    },
    {
      id: "fengzhi_s_lanterns",
      placeId: "lower_ward",
      text: "*On the lantern-makers’ row an old woman is gluing paper onto a frame of split bamboo, and Feng Zhi stops to watch with the fixed attention she gives a weiqi board.* “The grey lady stops every year,” *the old woman tells you, not her.* “Never buys.” *Feng Zhi says nothing at all.* *So you buy it: a plain white lantern, no crest, and at your request the old woman paints a single character on its side.* *Feng Zhi reads it upside down before the ink is dry and turns faintly pink.* *She carries it home herself, the whole way up the ninety-nine stairs, and will not let Ling take it from her.*",
    },
    {
      id: "fengzhi_s_fan",
      placeId: "golden_ledger",
      text: "*Feng Zhi takes the seat beside the scuffed one in the fourth row and hands you a closed fan.* “Lot seventeen,” *she murmurs.* “A chamber pot of the old dynasty. Open the fan when We touch your knee.” *She touches your knee. You open the fan.* *Across the floor three appraisers turn pale and send runners to the back, where someone begins re-examining the chamber pot in a hurry.* *She touches your knee again, and you close it. The bidding collapses.* “There,” *she says serenely.* “The heiress will spend all evening wondering what the Sovereign saw in a chamber pot. We have bought her a sleepless night for nothing.” *She does not, you notice, move her hand.*",
    },
    {
      id: "fengzhi_s_lens",
      placeId: "observatory",
      text: "*At dusk she sets your eye to the great lens and stands behind you, her chin almost on your shoulder, naming ships.* “The Salt Guild’s barge, riding low: she has lied about her cargo again. The silk ship from the south, forty bolts short since her last port. That junk with the patched sail is a smuggler, and We let him through because he brings Ling her plum wine.” *She turns the lens a fraction.* “And that one.” *A small grey sloop far out on the water, flying Cloudpeak’s banner.* “Yours. We waived its tariff a month ago and told no one.” *Her breath warms your ear.* “If the Salt Guild asks, you have never heard of it.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Phoenix Decree",
    setDesc:
      "The regalia of the Lord Protector of the Jade Metropolis, an office empty since the old dynasty, kept in the spire’s treasury against the day the city chose someone to stand beside its ruler. Princess Feng Zhi has decided the city has chosen; she has merely signed the decree.",
    weaponStyle: "spellcraft",
    pieces: [
      {
        slot: "weapon",
        name: "The Bowl of Three Hundred and Sixty-One",
        desc: "A lidded weiqi bowl of black lacquer holding three hundred and sixty-one stones of night jade and moon jade, each one thrown to strike exactly where its bearer looks and back in the bowl by nightfall. The Metropolis’s master carver spent nine years on it, and until yours, the Princess never let another hand draw from it.",
        art: "A round lidded weiqi bowl of glossy black lacquer with a gold phoenix inlaid on the lid, the lid set aside to show black and white jade stones glowing faintly lavender, a few stones floating just above the rim as if about to fly; cut out on a plain background, square icon.",
      },
      {
        slot: "head",
        name: "The Hundredth Stair Coronet",
        desc: "A slim circlet beaten from the gilded cap of the spire’s hundredth stair, the one the Princess tore out so that no throne could accuse her of building too high. She had it made into a crown for the one man she would allow to stand a step above her.",
        art: "A slim circlet of gilded bronze with a small phoenix rising at the brow holding a single amethyst in its beak, the metal faintly worn like the edge of an old stair; cut out on a plain background, square icon.",
      },
      {
        slot: "armor",
        name: "Harbour Ledger Hauberk",
        desc: "Scale armour of thin jade tablets laced with purple silk, each tablet a voided customs tally from the year the harbour courts first sat, still stamped with its ship and cargo. It turned three crossbow bolts at the canal locks the night the guilds’ hired swords tried to keep the harbour from an exiled girl, and she has had the dents left in.",
        art: "A hauberk of small pale jade plaques laced together with deep purple silk cords, each plaque carved with tiny tally characters and a seal stamp, gold edging at the collar and three small dents over the heart; cut out on a plain background, square icon.",
      },
      {
        slot: "cape",
        name: "Mantle of a Thousand Lanterns",
        desc: "A cloak of imperial purple with a gold phoenix whose every feather is a tiny lantern, stitched by the Lower Ward’s embroiderers the winter the Princess arrived in exile. They made it far too broad for her shoulders, on purpose, for the Lord Protector the city would one day have, and she kept it folded for eight years to see whom it would fit.",
        art: "A long cloak of deep imperial purple silk spread open to show a gold phoenix across the back, its feathers worked as hundreds of tiny glowing lanterns, lavender lining and a gold clasp; cut out on a plain background, square icon.",
      },
      {
        slot: "hands",
        name: "Gauntlets of the Two Crests",
        desc: "Fingerless gloves of lavender sharkskin with gold-plated backs, the left palm set with a jade disc bearing the Princess’s crest and the right with Cloudpeak’s, so that when their wearer clasps his hands the two seals meet. Stewardess Ling drew the design, and to this day denies it.",
        art: "A pair of fingerless gloves of lavender sharkskin with gold-plated knuckle guards, each palm set with a small round jade seal disc carved with a crest, deep purple silk cuffs; cut out on a plain background, square icon.",
      },
    ],
  },
};
