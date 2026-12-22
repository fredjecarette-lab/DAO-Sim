import type { RealmHallDef } from "./types";

/** Fairy Yun Xi’s court in Azure Mist Spirit Valley (matches courtsA.ts, the oath scenes and her dream). */
export const REALM_HALL_AZURE_MIST_VALLEY: RealmHallDef = {
  realmId: "azure_mist_valley",
  companionId: "yunxi",
  hallName: "The Pavilion of the Breathing Mist",
  hallDesc:
    "The Lotus Pavilion stands whole again on the highest terrace, white jade and new cedar, its curtains of mist drawn in and let out with the valley’s slow breath. There is no throne, only a low jade seat, a brazier and a kettle, and a floor worn pale by a century of petitioners who climbed every step on foot. Below the rail a hundred and eight terraces fall away into the white, each holding its lotuses and its lamp.",
  hallArt:
    "The empty Lotus Pavilion on the highest terrace of Azure Mist at dawn: white jade floor, new cedar pillars, lotus lanterns under the eaves, a low jade seat beside a brazier and a tea kettle, curtains of living mist half drawn. Beyond the rail a hundred and eight lotus terraces fall away into white cloud, in deep teal, pale aqua and pearl white, the light soft and silver. Vertical 9:16, quiet and reverent, no people.",
  throneArt:
    "Fairy Yun Xi seated on the low white-jade seat of the Lotus Pavilion in her court robes of white and azure, a lotus cup in her hands, mist pooling about her hem and drifting off the terrace behind her. Morning light through the mist in deep teal, pale aqua and white; serene and unhurried, a faint wry warmth in her gaze toward the viewer. Vertical 9:16, full figure, the terraces faint below.",
  chamberArt:
    "Fairy Yun Xi at ease with the Sovereign in her private chamber behind the pavilion at evening: hair unbound, outer robe set aside, pouring tea for him at a low table while a paper lamp glows and her mist curls round them both like a drawn curtain. Soft lamp gold against deep teal shadow and pale aqua mist; intimate, quiet and tender. 4:5.",

  places: [
    {
      id: "terraces",
      name: "The Hundred and Eight Terraces",
      glyph: "階",
      desc: "Lotus terraces step down the split hill like the pages of a fanned book, each walled in mossy stone with its number cut into the corner. Washing hangs between them, and children run the walls in clumsy wisps of mist.",
      notes: [
        "Each of the hundred and eight terraces belongs to one family and passes from mother to daughter; a family with only sons adopts a daughter rather than lose its pool. They are counted from the bottom, so the guardian’s terrace is the hundred and eighth and the poorest families live nearest the road. Every family owes the guardian one day of labour a year, and in a century she has never once called for it.",
        "The families keep the labour she never collects in a ledger of their own, hidden in Granny Wen’s rice jar: by their count the valley owes its guardian ten thousand eight hundred days, and they mean to pay it all at once one day, though no one can agree how. They will also tell a friend that the sixty-first terrace, which has had no family for a century, was given to Cloudpeak the season you came. Elder Sister Qing says the Fairy called it a debt and would not say whose.",
        "The sixty-first terrace belonged to the Yun family. Yun Xi was born there, in a house whose footings still lie under the moss, and buried her mother and two brothers in its bank in the drought of her twentieth year, when Azure Peak refused the valley grain. She has weeded it alone by moonlight every year since, so that no one would have to remember whose it was. When you ask what the debt was, she says only: “You were the first to ask me what I wanted. That was worth a terrace.”",
      ],
      art: "The hundred and eight lotus terraces of Azure Mist stepping down a hill split by a single ancient stroke: mossy stone walls with carved numbers, lotus pools glinting, washing lines and small houses, mist breathing between the tiers at morning. Deep teal, pale aqua and pearl white with soft gold sunlight; 16:9, wide and peaceful, no people.",
    },
    {
      id: "spring",
      name: "The First Spring",
      glyph: "泉",
      desc: "At the foot of the split, the deepest lotus pool lies so still it doubles the cliffs, and water wells up through a single eye of white stone at its heart. Every so often the surface lifts, and the mist on every terrace lifts with it.",
      notes: [
        "The valley’s first spring rose from the wound of the sword-saint’s single stroke, and every pool on every terrace is fed from this one eye. It breathes, once in the time it takes to drink a cup of tea, and the mist breathes with it; the valley measures its days in breaths rather than hours. Lin Feng drained it to feed his breakthroughs on the advice of his ring, and for a season the families drank from buckets.",
        "Spring-fishers net the mist eels that live in the eye’s current, pale as candle wax, and let every one go again except the year’s first, which goes to the guardian’s table and which she always gives away. The fishers swear the eels swam back up the dry channels on the very morning the water returned, as if they had been waiting in the rock. Elder Sister Qing can name the terrace a cup of spring-water came from by its taste, and settles boundary quarrels that way, to everyone’s fury.",
        "No one had entered the deepest pool since the sword-saint’s stroke until the dawn of your pact; even at twenty, Yun Xi swore her guardianship kneeling at its edge with one hand in the water. She tells you now what she felt then: the spring breathing against her palm like a sleeping animal, and the certainty, never since shaken, that it was waiting for someone and that she was not the one. Since the pact it breathes a little faster whenever you are in the valley. Elder Sister Qing has noticed, and Yun Xi has asked her, with great dignity, to keep it out of the children’s songs.",
      ],
      art: "The deepest lotus pool at the foot of a split hill, mirror-still and reflecting sheer cliffs, a single eye of white stone at its heart where water wells up in a faint ring and mist lifts from the surface. Deep teal water, pale aqua mist, a few azure lotuses; hushed dawn light, 16:9, no people.",
    },
    {
      id: "stele",
      name: "The Sword-Saint’s Stone",
      glyph: "碑",
      desc: "On the lowest terrace, where the road comes in, an old stele leans against the cliff, its face worn smooth by ten thousand years of hands. Someone always leaves a cup of tea at its foot.",
      notes: [
        "The oldest stele in Azure Mist tells, in characters worn almost flat, how a nameless sword-saint split a dry hill with a single stroke so that a village dying of thirst might drink. Below the story a later hand has added that the azure lotus blooms a deep blue only ‘in the years when the Mountain Lord of Cloudpeak walked the valley’. Travellers touch the stone for luck on the road; terrace mothers touch it for rain.",
        "The valley’s children learn their letters on the stele, tracing the worn characters with wet fingers, and every one of them comes to the same gap: the place where the saint’s name was. The old people say it was never worn away but cut out, cleanly, as if by a second stroke. When a child asks who did it, every terrace gives the same answer: ‘Someone who was jealous of him.’",
        "In the drought of her twentieth year, before anyone called her guardian, Yun Xi came down to this stone every night for a month and asked the nameless saint to come back and cut another spring. No one came; the rain did, late, after her family was buried. She stopped asking at forty, and tells you she has wondered lately whether she asked ten thousand years too late, or only a hundred too soon. She asks you nothing; she only lays her palm on the stone beside yours, and leaves it there.",
      ],
      art: "An ancient worn stele leaning against a mossy cliff on the lowest lotus terrace, its characters almost smoothed away save one cleanly cut-out gap, a small cup of tea at its foot and the road entering the valley beyond. Soft overcast light, deep teal moss, pale aqua mist and old grey stone; 16:9, quiet and timeless, no people.",
    },
    {
      id: "ring",
      name: "The Tournament Ring",
      glyph: "擂",
      desc: "A ring of grey flagstones among the reeds of the lower pools, where the valley’s youths race the mist-step each spring. The reeds around it have grown back white where they were burned.",
      notes: [
        "Every spring the terrace youths race the mist-step round the ring, and whoever crosses the flagstones without a splash wins a lotus crown and the right to carry the dusk lamp for one night. It was here that Lin Feng meant to humble the young master of Cloudpeak before the whole valley, in a tournament Heaven had written to the last line. The valley still argues about what happened instead, and the terrace children play it as a game in which the genius always loses.",
        "Reed-cutters will not work the beds near the ring after dark, not since an old man’s voice in the rushes offered them lost arts and revenge; the Fairy had the whole bed cut and burned in one afternoon, and the reeds that came back grew white. The cutters weave the white reeds into lamp-frames now and swear those lamps burn steadier. No one sits on the third flagstone from the judges’ seat, where Lin Feng used to sit alone in the evenings, listening to his ring.",
        "Under the judges’ seat, wrapped in oiled lotus leaf, Yun Xi keeps the wooden practice sword she carved for Feng’er when he was nine, its edge chewed where he used it to dig for frogs. She took it from his room the first night he fell asleep with the ring on his finger, and has never decided whether to give it back or burn it. She shows it to you without a word, and then asks, at last, what a guardian does with something she cannot keep and cannot throw away.",
      ],
      art: "A ring of grey flagstones among pale, whitened reeds beside the lower lotus pools, a stone judges’ seat at one side, mist drifting low over the water. Late afternoon light, deep teal water, pale aqua mist, silvery white reeds; 16:9, one small child far off running the flagstones.",
    },
    {
      id: "mouth",
      name: "The Valley Mouth",
      glyph: "界",
      desc: "Where the road leaves the valley, the mist stops in a line so clean you could draw it with a brush: white on one side, plain grey hills on the other. A thorn tree stands exactly on the line, its branches knotted with faded ribbons.",
      notes: [
        "The mist of Azure Mist ends at the valley mouth and has never strayed past it, not in storm and not in drought. Those who leave the valley tie a ribbon on the Parting Thorn as they cross and untie it if they come home; the tree is heavy with ribbons that were never untied. The guardian walks her guests to the line and no further, as every guardian has.",
        "Among the newer ribbons is a red hair-cord Lin Yue tied the morning she left for Cloudpeak; Yun Xi reties it whenever the wind loosens it, and pretends she has not. Beside it hangs a strip of black silk that no one admits to tying, and the valley believes it is Lin Feng’s. Travellers who cross the line on a moonless night say they hear a woman breathing behind them, and the valley tells them, kindly, that it is only the mist making sure they have gone.",
        "For a hundred years the line held to the width of a hair: Yun Xi drew it herself, at twenty, with one finger, and it never moved. Since the pact it has crept forty paces up the Cloudpeak road and not a single step along any other, and every few nights she walks out alone to measure it with her own bare feet. “I did not tell it to,” she says, when you find her there. “It stopped asking my permission where you are concerned.”",
      ],
      art: "The mouth of Azure Mist valley, where white mist stops in a perfectly clean line across the road; a gnarled thorn tree stands exactly on the line, its branches heavy with faded ribbons, plain grey hills and a long road north beyond. Dusk, deep teal and pale aqua mist against warm grey hills; 16:9, no people.",
    },
  ],

  topics: [
    {
      id: "yunxi_t_climb",
      title: "Why petitioners climb on foot",
      stage: "aligned",
      text: "*She refills your cup before her own, then frowns at her hand.* “The custom is older than I am. The first guardian lived at the top so that anyone who wanted her help would have to climb a hundred and eight terraces to ask, and by the time they reached her, half their anger had gone into their legs.” *A faint, wry smile.* “It works rather well. A man who means to shout at the guardian arrives too out of breath to do it, and I pour him tea, and he forgets what he wished to shout.” *She looks down the stair.* “The families say a quarrel that cannot survive the climb was never worth hearing. I suspect the first guardian simply did not like visitors.” *She sips.* “Nor did I, Sect Master. Until lately. Do not read anything into that.”",
    },
    {
      id: "yunxi_t_lamp",
      title: "The lamp she sets on the spring",
      stage: "aligned",
      text: "*At dusk she lights a single paper lamp and sets it on the water without ceremony.* “Ten years ago two children came up the stair in the snow, half-starved, cast out by their clan. The boy carried his sister the last forty terraces. I lit a lamp so they could find the top.” *She watches it drift.* “I have lit one every night since. At first it was for both of them. Then Feng’er found his ring, and for a long while I did not know whom it was for.” *The lamp turns in the current, towards the north.* “Little Yue is safe on your mountain, so I set it a little further down the stream each evening. The valley thinks I am sentimental.” *A pause.* “The valley is entirely right. Please do not tell it so.”",
    },
    {
      id: "yunxi_t_thread",
      title: "The thread she cut",
      stage: "sworn",
      text: "*She looks at her smallest finger, where nothing is tied now.* “You asked what it felt like. I have been looking for the words, because you deserve accurate ones.” *She turns her hand over.* “For years I felt a pull I could not name whenever Feng’er came home: a duty that tasted of something else, as if someone had salted my tea without asking. I thought it was age. I thought it was love for a child, gone strange.” *Her voice cools by a single degree.* “When I saw it on the stair that night, so thin, I was not afraid. I was insulted. Heaven had not even troubled to write me well.” *She flexes the finger.* “Cutting it felt like nothing at all. That was the worst of it. A century, and it weighed nothing.” *Then, more softly:* “What I chose instead weighs a great deal. I prefer it.”",
    },
    {
      id: "yunxi_t_demoness",
      title: "The Demoness of the Gorge",
      stage: "sworn",
      text: "*At the name, the tea in her cup grows a thin skin of frost.* “Chi Lian and I have exchanged letters for a century, Sect Master. Every one of them has been perfectly correct. That is how you know we are at war.” *She breaks the frost with her spoon.* “When I was first named guardian, she sent me a lacquer box of her spring salt as a neighbourly gift. I sent back a box of my frost. Neither of us has ever opened the other’s.” *A pause, very faint.* “Hers is on my windowsill. I am told mine is on hers.” *She sips.* “She once called me a glacier with good posture. I have been composing my reply for sixty years. When I have it right, you will know, because she will not come out of her spring for a month.”",
    },
    {
      id: "yunxi_t_blue",
      title: "The blue lotuses",
      stage: "pact",
      text: "*The lotuses below the pavilion have bloomed that deep, impossible blue again, and she has been watching them instead of the petitions.* “The stele says they last bloomed this colour in the years the Mountain Lord of Cloudpeak walked the valley. I read it the morning after our pact.” *She sets her cup down with great care.* “Then I read you, over a great many cups of tea, and I did not ask.” *Her mist drifts close and settles against your shoulder, as if it, at least, has made up its mind.* “I am not afraid of the answer, my lord. I am afraid it will be very large, and I have only just learned to want small things: a cup poured for me, a hand on the stair.” *She takes yours.* “Let it stay unasked a little longer. When I am ready to be small beside you, I will tell you.”",
    },
    {
      id: "yunxi_t_friends",
      title: "The friends she outlived",
      stage: "pact",
      text: "*She is quiet a while when you ask, and then she counts on her fingers, without hurry.* “Forty-one. That is how many friends I have buried since I swore to the valley. Terrace girls I raced along the walls. A swordsman who courted me for eleven years and never once said so. Granny Wen’s mother, who taught me to roast lotus seeds in the shell.” *She smiles faintly.* “After the twentieth I stopped making new ones. It seemed kinder to the valley to keep a guardian who did not grieve in public.” *Her thumb finds the lotus mark on her wrist.* “Then you came, and I found I had made one without meaning to, and then you were more than a friend, and I could not stop.” *She turns her cup a full circle before she speaks.* “You have outlived far more than forty, I think. Do not stop making new ones on my account.”",
    },
    {
      id: "yunxi_t_mornings",
      title: "Mornings as his wife",
      stage: "wed",
      text: "*She is still in her sleeping robe at an hour when, for a century, she was already at the top terrace with the kettle hot.* “I overslept again. The families went to their pools without me. Granny Wen hung out her washing. Elder Sister Qing rang the spring bell. The mist went on breathing.” *She sounds scandalised, and very pleased.* “Do you know what I did with the hour? I watched you sleep. A hundred and twenty years, husband, and that is the first hour I have ever wasted on purpose.” *She sets her cup on the windowsill beside the Demoness’s unopened box of salt and climbs back under the quilt, cold feet first, onto your shins.* “I intend to waste a great many more. Do not get up. That is not a request from your wife. It is a ruling from the guardian of the valley.”",
    },
    {
      id: "yunxi_t_mist",
      title: "The mist that will not behave",
      stage: "wed",
      text: "*Her mist has been curling round your wrists all evening, and she has stopped pretending to call it back.* “It used to obey me, you know. A century of perfect manners. Then you climbed my terraces, and it has been a scandal ever since.” *She sets aside her tea and turns to you, unhurried, while the mist drifts up your sleeves, cool and clinging, and draws the pavilion’s curtains shut behind her.* “I used to think it learned this from you. I know better now.” *She leans in until her breath is warm at your ear.* “It learned it from me, husband. It only does what I am too dignified to do in front of the petitioners.” *Her fingers slip your sash loose, one slow turn at a time.* “There are no petitioners now.”",
    },
    // Asked only when it holds (game/realmHall.ts topicShown): her couple in the Concord.
    {
      id: "yunxi_t_yemo",
      title: "The violet cap",
      stage: "pact",
      req: { partner: "yemo" },
      text: "*At the First Spring she kneels and moves the moss aside with one finger, and there it is beside the white stone eye: a small violet cap that does nothing at all.* “It has grown a second one. I have told no one. I wished you to see it before the valley does, because the valley will make soup about it.” *She lets the moss fall back.* “A hundred years I stood at the top of this stair and made everyone climb. She came up a shaft in a cage, and then she climbed to me on foot, past every family on every wall, and thanked Granny Wen for a cup of water.” *Her voice cools by exactly one degree, which is how you know it has warmed by ten.* “I have written her eleven letters this month. Each one says only what the weather was. She answers every one with an orchid.” *She rises and dusts her knees.* “Tell her it rained here on Tuesday. She will understand. You will not, and that is quite all right.”",
    },
  ],

  strolls: [
    {
      id: "yunxi_s_tea",
      placeId: "terraces",
      text: "*Halfway down the terraces a family waves you onto their wall for tea, and the grandmother fills the guardian’s cup first, as custom demands.* *Yun Xi slides it across to you without a word.* *The grandmother looks at the cup, then at the Fairy, then at you, and fills the second cup very slowly.* “Fairy,” *she says,* “you have never once given away your cup.” *Yun Xi does not look up.* “I have never once had anyone to give it to.” *Yun Xi sips the second cup, perfectly composed.* *By the time you reach the next wall, the family behind you is already shouting the news down the hill.*",
    },
    {
      id: "yunxi_s_cloudpeak",
      placeId: "terraces",
      text: "*She stops on the sixty-first terrace, the one given to Cloudpeak, and crouches to straighten a lotus stake that is already straight.* “The families think I neglect it.” *There is not a weed on it. There is not a single weed on the whole terrace.* *You ask who weeds it.* “The mist,” *she says.* *A pause.* “And sometimes I do, when I cannot sleep.” *She dusts her hands and rises, and does not let you see her face.* “Come. Granny Wen has seen us, and if we do not call on her she will send eggs.”",
    },
    {
      id: "yunxi_s_eels",
      placeId: "spring",
      text: "*A spring-fisher wades at the edge of the deepest pool with an empty net and a face of great suffering.* *Yun Xi watches him miss three mist eels in a row. Then she crooks one finger, a thread of mist slides into the water, and a pale eel rises into her palm as tamely as a cat.* *She hands it to him.* “The year’s first goes to the guardian’s table, Grandfather Lu. I have decided my table is your supper.” *He bows, bewildered and delighted.* *She feels you watching and does not turn.* “Yes, Sect Master. A guardian also fishes. Close your mouth.”",
    },
    {
      id: "yunxi_s_stele",
      placeId: "stele",
      text: "*A terrace girl is tracing the stele with a wet finger, sounding out the old story, and stops at the gap where the saint’s name should be.* “What does it say there, Fairy?” *Yun Xi kneels beside her.* “No one knows. Someone cut it out.” *The girl frowns.* “Why?” *Yun Xi hesitates.* “Because they were jealous.” *The girl considers this, then turns to you with great seriousness.* “Can you read it, Sect Master?” *Yun Xi does not look at you. She is very carefully not looking at you.* *You tell the girl it says: someone who was thirsty once.* *The girl nods, satisfied, and runs off. Yun Xi stays kneeling a long while.*",
    },
    {
      id: "yunxi_s_game",
      placeId: "ring",
      text: "*The terrace children are playing their game in the Tournament Ring, and they are short of a gentle young master from Cloudpeak.* *One of them tugs your sleeve and hands you a reed sword.* *Yun Xi, on the judges’ seat, does not help. A boy in a black sash plays the exiled genius, whispers to his own fist, and charges, and you lose to him with great conviction.* *The children are scandalised. That is not how the game goes.* “Again,” *says the Fairy gravely.* “And this time, Sect Master, try to win kindly. It is the only rule they have ever agreed on.”",
    },
    {
      id: "yunxi_s_line",
      placeId: "mouth",
      text: "*She walks you to the valley mouth, as she always does, and stops at the line where the mist ends.* *Then, as if testing ice, she sets one bare foot across it onto the grey road.* “Cold,” *she reports.* *She sets the other foot across. The mist behind her stretches after her like a sleeve caught on a nail, and holds.* “It is only a road.” *She sounds faintly offended by it, as she does every time.* “A hundred years I thought the world past this line would be very loud.” *She takes your arm.* “Walk me one li. Then send me back, before the valley notices.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Hundred and Eight Terraces",
    setDesc:
      "The heirlooms of Azure Mist’s guardians, made by terrace hands and kept in the pavilion’s cedar chest for longer than any family can remember. Yun Xi lays them out for her lord one by one: a guardian’s regalia belongs to whoever keeps the valley, and the valley, she says, has chosen.",
    weaponStyle: "flyingsword",
    pieces: [
      {
        slot: "weapon",
        name: "Stillwater, the Lamp-Bearing Sword",
        desc: "A slender flying sword of pale blue steel, forged by the valley’s third guardian from iron the First Spring coughed up in a flood, and never once drawn in anger: it was made to carry lamps to the lost. Yun Xi flew it down the stair in a snowstorm ten years ago to find two orphans, and gives it to you because it was made to bring people home.",
        art: "A slender straight flying sword of pale blue steel with a white-jade guard shaped like a closed lotus bud, a small paper-lamp charm tied to the pommel by an azure cord, faint mist curling along the blade. Deep teal and pale aqua accents, cut out on a plain background, square icon.",
      },
      {
        slot: "head",
        name: "Crown of a Hundred and Eight Seeds",
        desc: "A circlet of silver wire strung with a lotus seed from every terrace, given by the families the morning Yun Xi swore herself to the valley at twenty. Lin Feng’s followers snapped it in the blockade; the families restrung it seed by seed, and this time Granny Wen added a hundred and ninth, from her own pool, for the guardian’s lord.",
        art: "A delicate circlet of twisted silver wire strung with small polished lotus seeds in shades from ivory to deep teal, one slightly larger seed set at the brow, a wisp of pale aqua mist threading through it. Cut out on a plain background, square icon, soft pearl light.",
      },
      {
        slot: "armor",
        name: "Lotus-Thread Robe of the Guardian",
        desc: "Armour woven rather than forged, from thread drawn out of lotus stems: every terrace spins one hand-span of it in each guardian’s time, and the mist caught in the weave turns a blade the way still water turns a stone. The span at the collar Yun Xi spun herself a hundred years ago, for no one in particular, she says, and will not meet your eyes when she says it.",
        art: "A layered guardian’s robe-armour of fine pale lotus-thread in white and azure, quilted plates over chest and shoulders stitched with tiny cloud motifs in deep teal, a faint shimmer of mist caught in the weave. Cut out on a plain background, square icon, as if on an invisible stand.",
      },
      {
        slot: "cape",
        name: "Mantle of the Valley Mouth",
        desc: "A long grey-blue mantle that keeps a little of the valley’s mist in its folds wherever it is worn, so that its wearer never quite leaves Azure Mist. Yun Xi wrapped two half-frozen orphans in it on the top terrace, and gives it to you so that the mist can follow you up the Cloudpeak road without crossing any line.",
        art: "A long flowing mantle of soft grey-blue silk shading to pale aqua at the hem, its edge dissolving into wisps of white mist, fastened with a silver clasp shaped like a lotus leaf. Cut out on a plain background, square icon.",
      },
      {
        slot: "hands",
        name: "Spring-Keeper’s Gloves",
        desc: "Gloves of white eel-skin, thin as a second hand, worn by the keepers of the First Spring to reach into the spring-eye without its cold biting to the bone. Elder Sister Qing gave her mother’s pair to the guardian on one condition: that the guardian’s lord wear them, “since he already has his hands in everything else in this valley”.",
        art: "A pair of slender gloves of pale, faintly iridescent white eel-skin with cuffs of deep teal silk embroidered with tiny waves, a few droplets of water beaded on the fingertips. Cut out on a plain background, square icon.",
      },
    ],
  },
};
