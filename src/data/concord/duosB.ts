// The Concord of Thrones: five of the duo scenes (see types.ts). Two realm maidens, both sworn to the Sovereign, sit
// together for the first time as friends rather than the rivals the Script wrote them, with him at the table.
// Canon: realmNights/<id>.ts, realmHalls/<realm>.ts, unwritten/, companions/packA–C.ts (their notes on one another).
// Yun Xi & Leng Shuang: two cold women, a line and a border (their later bath in Frostveil is another scene).
// Chi Lian & Ye Mo: two who never stand, and the grandmother who said thrones are only chairs.
// Feng Zhi & Xing Lan: a princess who plays the player and a saintess who read the ending.
// Xuan Ji & Feng Ling: one who gives everything, one who only takes. Hua Qing & Chi Yue: the Dark Noon, retold.
// Leng Shuang & Feng Ling: eleven years of letters, and the two lanterns at the Wandering Stone.

import type { ConcordSceneDef } from "./types";

export const DUOS_B: ConcordSceneDef[] = [
  /* ---------------------------------------------------------------- Yun Xi & Leng Shuang */
  {
    id: "duo_yunxi_lengshuang",
    kind: "duo",
    members: ["yunxi", "lengshuang"],
    title: "Two Kinds of Cold",
    place: "The Pavilion of the Breathing Mist",
    pages: [
      `*The Queen of Frostveil climbs all hundred and eight terraces on foot, as petitioners must, in a fur-trimmed mantle of royal blue and both her gauntlets, and sends back the litter Elder Sister Qing has waiting at the fortieth.* *You walk at her shoulder, because she asked you to, and not before her. Wherever she passes, the mist between the tiers goes stiff and glittering, and by the top every lantern on the stair has grown a beard of rime.* *Yun Xi receives her at the pavilion door with a teapot, as the guardian receives everyone.* “Your Majesty climbed.” *She sounds faintly put out.* “I had prepared a speech for the litter.” *Leng Shuang inclines her head exactly one degree.* “We were told your custom on the road. A quarrel that cannot survive the climb was never worth hearing.” *A pause, measured to the heartbeat.* “We have not come to quarrel. That is all.”`,
      `*Inside, the guardian pours. The Queen lifts her cup in one gauntlet, and the tea freezes in it with a small, distinct click.* *Neither woman remarks on it. Yun Xi pours another, which freezes too, and something happens at the corner of the guardian’s mouth that the valley has not seen in a century.* “The Demoness of the Gorge calls me a glacier with good posture.” *Leng Shuang turns the solid cup in her fingers.* “The War-Queen begins her letters ‘To the frozen fish’.” *They regard each other across the lotus candles: two cold women, insulted for years by two warm ones.* “Fire,” *says Yun Xi.* “No sense of proportion.” “None,” *the Queen agrees.* *Mist creeps under the screens and frosts the lattice, and above the pavilion, where the cold has climbed, the night begins to move: green and violet light, folding like silk in water.* “The Veil,” *Leng Shuang says.* “It never comes south.”`,
      `*It is the Queen who speaks first, which in her own hall no one may do.* “The Demoness is wrong, Guardian. I know glaciers. A glacier does not pour again for a guest who has frozen the first cup.” *Her grey eyes rest on the older woman.* “You are not cold. You are holding something very still, so that it will not spill.” *Yun Xi sets down the teapot.* “You are thirty-two, child.” *No one has called the Queen child in ten years; you watch her decide to permit it.* “Your cold is not a temperament. It is a decision, made young, for a reason you have never said aloud. I know the look. I see it in my mirror.” *Leng Shuang draws off her gauntlet, finger by finger, as you once watched her do in her own throne room, and lays her bare palm against the guardian’s cheek.* *Yun Xi turns her face into it until they are cheek to cheek: two cold women in a warm room.*`,
    ],
    ask: "“You have been thawing us both, {name}, one at a time and without permission. So which is it: is the cold the best of us, or only the oldest thing we own?”",
    answers: [
      {
        label: "“The oldest thing. Never the best.”",
        tone: "righteous",
        warms: "yunxi",
        reply: `*Yun Xi looks at you over the Queen’s bare wrist, and for a breath she is not serene at all.* “He says that to all the glaciers,” *she tells Leng Shuang.* *The Queen does not take her hand away.* “Then he is consistent.” *But her eyes go to the window, where the Veil folds green over the terraces.* “Old things are not nothing, Sovereign. The cold kept me alive the winter of my uncles. It kept her at her post for a hundred years.” *A pause.* “We will keep it, as one keeps a sword one no longer wears to dinner.” *Yun Xi’s mouth curves.* “On a high shelf. Where the children cannot reach it.” *They look at each other, and it is very nearly a laugh.*`,
      },
      {
        label: "“Neither. It’s a weapon. Aim it.”",
        tone: "demon",
        warms: "lengshuang",
        reply: `*Leng Shuang’s eyes come up, bright as starsteel.* “A weapon.” “The Script wrote us both cold so that some boy could thaw us and be applauded for it.” *Yun Xi sets down her cup, and frost runs from it across the table in one fine, deliberate line.* “Then we shall stay exactly as cold as we please, and point it.” *The Queen’s bare hand turns on the guardian’s cheek, and the guardian, astonishingly, allows it.* “The next hero Heaven sends to either of us,” *says Leng Shuang,* “will find us both at home.” *Yun Xi pours a fresh cup for each of you, and does not let it freeze.* “I shall draft the letter. You may sign it ‘That is all’.”`,
      },
      {
        label: "“Ask each other. You’d know.”",
        tone: "neutral",
        reply: `*They turn to each other as if you had laid a game between them and left the room.* “Is it?” *Leng Shuang asks.* “The best of you.” *Yun Xi is quiet while the mist frosts one more pane of the lattice.* “No. It is a lid. Under mine is a terrace girl who sang the planting songs a beat ahead of everyone and was sent to the far wall for it, every spring.” *She glances at the bare hand still against her face.* “And under yours?” *A silence measured to the heartbeat, and then one beat longer.* “A girl my mother called Little Frost.” *It is so quiet you almost miss it. Yun Xi does not repeat it, which is the kindest thing she could do.* “Then we keep the lids,” *she says,* “and take them off for company.” *The Queen glances at you.* “Select company.”`,
      },
    ],
    close: `*The Queen sleeps that night in the pavilion’s guest room, and the mist, which has never once let a stranger sleep in the guardian’s house, curls up across her threshold like a cat.* *Near dawn you find them both on the balcony under the last of the Veil, wrapped in one fur mantle and saying nothing at all, which for these two is a long and intimate conversation.* “Come north,” *Leng Shuang says at last.* “I will show you the real one.” *Yun Xi does not say no.*`,
  },

  /* ---------------------------------------------------------------- Chi Lian & Ye Mo */
  {
    id: "duo_chilian_yemo",
    kind: "duo",
    members: ["chilian", "yemo"],
    title: "Who Stands First",
    place: "The Ember Pool of the Gorge",
    pages: [
      `*Beneath the throne cavern of the Crimson Lotus Gorge lies a pool that is not water: molten rock, slow and orange, breathing light up the black walls. Chi Lian receives guests here only when she means to impress them.* *She lounges on crimson cushions at its edge, a cup of wine warming on the rim. When Empress Ye Mo is announced, she does not rise. She never rises.* *Ye Mo does not sit. Her maids come in ahead of her, silent as ink, and set violet candles in a ring, black orchids in bowls of black jade and, last of all, a chair of black glass, exactly opposite the Demoness.* *You are the only one in the cavern standing by choice.* “You brought a chair,” *says Chi Lian.* “To my house.” “We bring one everywhere,” *says Ye Mo.* “Someone once told us thrones are only chairs. We like to be sure.”`,
      `*The Empress sits at last, unhurried, arranging her violet silk the way other women arrange troops.* “Your grandmother, darling,” *she adds.* “Twelve hundred years ago I went up through the sky to ask the Matriarch’s blessing on my stolen throne, and she told me it was only a chair.” *The steam stops drifting off Chi Lian’s cup.* *Neither of them speaks. You watch the Empress’s eyes go to that cup, warm on the rim of the pool and untouched.* *Ye Mo looks at it for one long breath. Then, without a word, she takes from her sleeve a cup no bigger than a thimble, black jade, and sets it on the rim beside the other.* “We do not ask about a woman’s cups,” *she says.* “We keep one of our own.” *Chi Lian, who has dreaded that question for three hundred years, looks as though she has been struck, very gently.*`,
      `“She wasn’t insulting you.” *Chi Lian says it to the pool.* “In my family, darling, a chair is something you get up from. She was boasting.” *Ye Mo’s gilded nails go still on the black glass.* “And you never get up.” “Not once in three hundred years.” *Then the Demoness of the Gorge stands. Somewhere behind you, Captain Hong drops his spear.* *She crosses the hot rock barefoot, takes the Empress’s jaw in one hand and leans down until they are nose to nose, lava-light gold on both their faces.* “Go on, then. Tell me I sit like her.” *Ye Mo does not blink.* “No. She sat like a woman about to leave. You sit like a girl holding a door shut.” *Chi Lian’s thumb stops on her jaw.* *Very softly:* “And you lounge like a woman once carried into a throne room in a gilded cage, who means never to be carried anywhere again.”`,
    ],
    ask: "“Settle it, boy, since you’re the only one here who sits and stands as you please: which of us is the bigger fool about her chair?”",
    answers: [
      {
        label: "“Neither. Stop guarding them alone.”",
        tone: "righteous",
        warms: "chilian",
        reply: `*Chi Lian looks at you, then at the chair of black glass, which is wide, because Ye Mo has never in her life sat anywhere narrow.* “Alone,” *she repeats, the way she says a word she means to steal.* *She does not let go of the Empress’s jaw. She simply sits down on the arm of the chair, hip to shoulder, as if she owned it.* *Ye Mo permits it, which is the most astonishing event in the diplomacy of the south for a thousand years.* “It is only a chair,” *the Empress murmurs.* “Apparently it seats two demons.” “Three,” *says Chi Lian, and holds out her free hand to you.* “Come here, boy. Somebody has to mind the door.”`,
      },
      {
        label: "“Both. Kick it into the lava.”",
        tone: "demon",
        warms: "yemo",
        reply: `*There is a terrible pause.* *Then Ye Mo begins to laugh, low and delighted, and rises, and regards her chair the way she regards a minister who has bored her three times.* “Twelve centuries,” *she says,* “and no one has ever suggested we simply destroy the furniture.” *She sets one slippered foot against it and pushes.* *It slides over the rim into the molten rock and sinks, and the pool belches violet smoke.* *Chi Lian laughs so hard she has to sit down, on the bare hot stone, and Ye Mo sinks down beside her, and the two most feared women in the south sit on the floor like girls at a bonfire.* *The Empress fishes the ivory tablet from her sleeve.* “Mark that, villain. Mark it twice.”`,
      },
      {
        label: "“Swap seats. Report back.”",
        tone: "neutral",
        reply: `*They look at each other with the deep suspicion of two cats offered one cushion.* *Then, because neither will be the one to refuse, they swap.* *Chi Lian arranges herself on the black glass and lasts three breaths.* “It’s cold. It’s hard. It was built for a woman who expects to be stabbed from the left.” *Ye Mo sinks into the crimson cushions, and her eyes close despite her.* “These are a disgrace. One could never stand up again.” *A pause.* “Ah. I see.” “Yes,” *says Chi Lian, from the chair.* “You do.” *Neither moves back. By the second cup they have stopped pretending to be uncomfortable, and by the third they have begun, quite carefully, to tell each other the truth.*`,
      },
    ],
    close: `*The Empress stays until the pool dims to a red glow and the candles burn down to violet puddles. Past midnight they stop competing over who is more at ease and simply are, leaning on each other, both blaming the heat.* *At dawn there are two cups on the rim: one of wine, warm as ever, and one small cup of black jade, empty.* *In her litter that morning, Ye Mo scores a mark on her ivory tablet and smiles at it all the way home.*`,
  },

  /* ---------------------------------------------------------------- Feng Zhi & Xing Lan */
  {
    id: "duo_fengzhi_xinglan",
    kind: "duo",
    members: ["fengzhi", "xinglan"],
    title: "A Move Nobody Foresaw",
    place: "The Observatory Balcony, Jade Metropolis",
    pages: [
      `*Saintess Xing Lan reaches the top of the ninety-nine stairs with an armillary sphere in her arms and not a breath to spare, which she plainly resents.* “A gift,” *she tells the Princess before anyone can bow.* “Your lens is ground for ships. The sky deserves better.” *Feng Zhi taps her jade seal against her lips and studies the sphere as she would a cargo declared at half its weight.* “We do not accept gifts We cannot price.” “Then price it,” *says Xing Lan.* “I’ll wait.” *At the door, Stewardess Ling writes down the time.* *They set it on the balcony among the orchids, its golden rings turning slowly above the pagoda roofs, and you lean on the rail between them. Then the sky over the harbour begins, without anyone’s leave, to fall: one meteor, then three, then a silver rain.* “I didn’t do that,” *says Xing Lan, astonished to be able to say so.*`,
      `*Feng Zhi lays out her weiqi board on the balcony table.* “Play Us.” *Xing Lan sits, crisp as a page.* “I should warn you. In Heaven’s draft we meet once, at a Lantern Festival, as rival prizes, and quarrel over Fang Yi.” *The Princess sets down a black stone hard.* “Over Fang Yi.” “Page six hundred and twelve. You throw a cup of wine at me.” *The game begins. Xing Lan plays the way she reads: three moves ahead, then thirty.* *Then Feng Zhi begins to play badly on purpose: a stone in a corner that does nothing, a stone that gives away a group, a stone so foolish that you wince.* “That isn’t a move,” *says Xing Lan, her hand stopped above the board.* “That’s nonsense.” “Yes,” *says Feng Zhi.* “What comes after it?” *For the first time in five hundred years, Heaven’s Daughter does not know.* *She loses in ninety moves, and laughs aloud.*`,
      `*Xing Lan sweeps the stones into their bowls, and says it without looking up.* “In every draft I ever read, at the hour the lanterns go up on your birthday, you stand on the Pearl Bridge, waiting to be rescued. A different hero each year, the same bridge.” *Feng Zhi goes as still as a stone placed and not yet released.* “That’s why you hire your own knives, isn’t it. You would rather be attacked than found waiting.” *The Princess answers in kind.* “And you have never lost a game in five hundred years, because you have never played one. You read the ending and resign inside, before the first stone.” *Gently, which is worse:* “Tonight you played.” *Xing Lan leans across the scattered board.* “In my village, when a child loses her first game, her mother does this. I’d like it done properly.” *Feng Zhi rests her brow against the Saintess’s.*`,
    ],
    ask: "“You watched Us beat Heaven’s Daughter at her own board, Sovereign, and now she offers Us the rest of Our page. Should she read it to Us, or burn it? We want your appraisal, not your manners.”",
    answers: [
      {
        label: "“Burn it. Your pages are yours.”",
        tone: "righteous",
        warms: "xinglan",
        reply: `*Xing Lan lets out a breath she seems to have held since she was nineteen.* “Thank you.” *She says it to you crisply, and then to the Princess, less so.* “I’ve read a thousand women their pages. Nobody ever told me not to.” *Feng Zhi taps her seal against her lips, considering, well past the point of manners.* “We have never once in Our life refused information.” *Then she takes a taper from the lantern and holds it out across the board.* “Burn it in your head, Saintess, however that is done. We shall find out what We do on Our birthday the way everyone else does.” *A small, wicked smile.* “By hiring someone to try Us.”`,
      },
      {
        label: "“Read it. Then rig every line.”",
        tone: "demon",
        warms: "fengzhi",
        reply: `*Feng Zhi’s eyes glitter like a ledger that has just balanced.* “Rig it.” *She sweeps the last stones aside and draws a fresh sheet towards her.* “Every hero, every bridge, every rescue, known in advance. And We shall be somewhere else each time, doing something unforgivable.” *Xing Lan looks at her, then at you.* “Five hundred years I’ve wanted an accomplice,” *she says slowly.* “I kept choosing honest ones. The Script corrected them.” *She takes up the brush.* “You aren’t honest at all, are you, Highness.” “Not remotely.” *Xing Lan begins to write, and to smile.* “Page six hundred and twelve, then. Where would you like to throw the wine instead?”`,
      },
      {
        label: "“Let her win it, game by game.”",
        tone: "neutral",
        reply: `“A line a game.” *Xing Lan weighs it as she weighs a forecast.* “If she wins, I read her one line. If I win, she tells me one thing about herself that Heaven never wrote.” *Feng Zhi is already laying out the stones.* “That could take years.” “Then I’ll spend them losing,” *says Xing Lan.* “I find I’d like to.” *They play until the meteors thin. Feng Zhi wins twice and Xing Lan once, and the one line the Saintess reads aloud is only this: that on the Princess’s thirtieth birthday it will rain on the Pearl Bridge, so that the hero may lend her his coat.* *Feng Zhi laughs until she has to hold the rail.* “We shall go out without one,” *she says.* “On purpose.”`,
      },
    ],
    close: `*The meteors stop a little before the fourth watch, as if someone had closed a book.* *The Saintess falls asleep in the observatory beneath her own sphere, and the Princess sits up beside her until dawn, laying out the nonsense moves again one by one and trying to work out why they won.* *Before the Saintess wakes, the Princess’s own ledger for the coming year has a new line in her neat hand, set above the guilds: ‘The Saintess. Weiqi. Every new moon. Not to be priced.’*`,
  },

  /* ---------------------------------------------------------------- Xuan Ji & Feng Ling */
  {
    id: "duo_xuanji_fengling",
    kind: "duo",
    members: ["xuanji", "fengling"],
    title: "Tea Before Tribute",
    place: "The Pill Conference Hall",
    pages: [
      `*The War-Queen of the Ashen Wastes comes to the Emerald Bamboo Sanctuary with twelve wagons, a chest of silver and a list: burn salve, blood-staunch and bone-knit plaster for twelve banners and the Long Kitchens besides.* *She does not wait at the Spring Gate. She does not trade her boots for the straw sandals on the step. She strides into the Pill Conference Hall in red lacquer with ash on her hem, past furnace pits banked low and bowls of drying herbs, and stops at the low table where Matron Xuan Ji is pouring tea.* “Matron.” *The list hits the table.* “Name your price.” *Xuan Ji finishes pouring, unhurried, and slides a cup across.* “Mm. Drink first, child.” *Feng Ling looks at the cup the way she would look at a drawn knife.* *You, who have drunk at both their tables, take the end of the bench and wait for the war.*`,
      `“I don’t drink what I didn’t pay for,” *says Feng Ling.* “And the Sanctuary has never once charged.” *Xuan Ji sips.* “Nobody speaks here before tea, child. You’ve been speaking.” *Feng Ling grins with all her teeth.* “Then I’ll win it. Arm-wrestle. Loser hands it over, no bill.” *The apprentices stop pretending to work. Elder Lu covers his eyes.* *Xuan Ji sets down her cup, rolls one green sleeve to the elbow and plants her arm among the herb bowls.* *Feng Ling slams hers down to meet it. She has never lost this game to a captain in her life, and she pushes like it: hard, fast, all at once.* *The Matron’s arm does not move.* *It does not move at all, while the War-Queen sweats and swears. Then, very gently, it goes down, and takes Feng Ling’s with it.* “Young women push,” *says Xuan Ji.* “Old women wait.”`,
      `*Feng Ling stares at her own knuckles on the table. Then she laughs from the belly until the herb bowls rattle.* “Beaten fair. Gods.” *She drinks the cold tea in one swallow.* “There. Paid. Now I can talk.” *She looks at the Matron properly for the first time.* “You give everything away so there’s nothing left anyone can take off you. Same trick as mine, back to front.” “Mm,” *says Xuan Ji.* “And you take everything, so no one can ever hand you something you’d have to owe.” “Ma cooked for a banner eleven years,” *says Feng Ling.* “Nobody ever poured for her.” “My first year here I scrubbed the old keeper’s kettles,” *says the Matron.* “Not one of them was ever poured for me.” *Feng Ling hooks an arm round the Matron’s shoulders, the way she hauls in a captain after a won fight, until their foreheads nearly touch.* “Two kitchen brats,” *she says.* *Xuan Ji does not pull away.*`,
    ],
    ask: "“Now you, young man. You’ve let your tea go cold watching us; tell us which of us has it the wrong way round.”",
    answers: [
      {
        label: "“Neither. You feed the same queue.”",
        tone: "righteous",
        reply: `*They both turn to look at you.* “Eat first, name after,” *Feng Ling says slowly.* “That’s the Long Kitchens.” “Drink first, speak after.” *Xuan Ji turns her empty cup.* “That’s the first Matron’s law.” *They regard each other with deep and dawning suspicion, like two generals who have just found they were trained by the same old soldier.* “Same law,” *says Feng Ling.* “Mm. Different pots.” *By the end of the hour they have drawn up a treaty on the back of the salve list: medicine down the river to the Wastes, millet and river fish up the road to the spring orphans, and nowhere in it, not once, the word ‘price’.* “Call it a queue,” *says Feng Ling.* “Nobody argues with a queue.”`,
      },
      {
        label: "“Both. Rematch, left-handed.”",
        tone: "demon",
        warms: "fengling",
        reply: `“Left-handed!” *Feng Ling is already rolling up her other sleeve.* *Xuan Ji regards her with mild pity.* “Mm. I pour with my left, child. Two hundred years of kettles.” *It is a far better match. The table creaks. A herb bowl goes over, then another; the apprentices start taking bets in whispers, and Elder Lu, who has never gambled in his life, puts a spirit stone on the War-Queen.* *She wins by a hair, roaring.* “Spoils!” *She seizes the salve list and kisses it.* “No bill!” *Xuan Ji sits back, flexing her fingers, and looks happier than you have ever seen her.* “Two hundred years,” *she says,* “and at last somebody has robbed me properly.”`,
      },
      {
        label: "“Let her pour for you, Matron.”",
        tone: "neutral",
        warms: "xuanji",
        reply: `*Xuan Ji opens her mouth to object, and finds she has no law for it.* *Feng Ling takes the kettle as she would a captured standard and pours, badly: tea on the table, on the list, on her own boot.* “Drink,” *she orders.* “Before you speak. Your rule.” *The Matron of the Sanctuary looks down at a cup poured for her in her own hall, which has not happened since Song Heng, and does not drink at once, because her hands are not quite steady.* “Mm.” *She drinks.* *It is far too strong, and she tells the War-Queen so, and then she holds out the cup for another.* “Again, child. You’ll learn.”`,
      },
    ],
    close: `*The twelve wagons leave at dawn loaded with salve, and a basket of spirit peaches nobody admits to packing.* *Under the bench in the Pill Conference Hall the apprentices find the chest of silver, with a note on top in a hand that slopes uphill: NOT PAYMENT. TRIBUT.* *Xuan Ji reads it twice, corrects the spelling in red, and puts the whole chest in the fund for the spring orphans.* *Then she pours two cups, and leaves one steaming at the end of the table, for next season.*`,
  },

  /* ---------------------------------------------------------------- Hua Qing & Chi Yue */
  {
    id: "duo_huaqing_chiyue",
    kind: "duo",
    members: ["huaqing", "chiyue"],
    title: "Only a Hat",
    place: "The Cloud-Garden, Upper Heavens",
    pages: [
      `*At noon the sun goes out over the Upper Heavens.* *A red bite from its edge, a ring of fire round a dark heart, then the sea of clouds the colour of old wine. Every bell in the Citadel rings, and Grand Chancellor Lü is heard to use a word nobody knew he knew.* *Matriarch Chi Yue comes up the Verdict Stair, the eclipse hung behind her like a borrowed crown.* “I brought it with me,” *she tells you.* “Manners.” *Hua Qing does not receive her in the Cloud Hall. She receives her on the terrace of the cloud-garden, among the mulberries, with a jade censer smoking between two chairs and her neck perfectly straight.* “Matriarch.” “Little Hua Qing.” *Chi Yue looks her up and down.* “You’ve grown.” “It has been three thousand years.” “Has it?” *A slow crimson smile.* “Same face. Older. Better.” *Hua Qing turns to you.* “Sit, villain. This will be a long treaty.”`,
      `*The Citadel’s schoolrooms still teach it as the Dark Noon: the day the old rebel climbed the Verdict Stair at the coronation of a girl of twenty, put out the sun, and so frightened the Empress that she fainted before ten thousand witnesses.* “My first decree was a lighter crown,” *says Hua Qing, pouring.* “The court called it vanity.” “It was arithmetic,” *says Chi Yue.* *The pot stops in the air.* “That is what I said.” “I know,” *says Chi Yue.* “I said it first. In your ear, girl, on the stair, in the dark.” *She drinks.* “Ten thousand witnesses saw you fall, and not one could see who caught you before your head struck the stone, because I’d put the sun out. I set that ridiculous crown down beside you and told you it was only a hat.” *Hua Qing sets down the pot with precision.* “For three thousand years I have believed I dreamt that voice.”`,
      `*She does not thank her. In the Upper Heavens one does not thank a debt; one records it.* “You have called me ‘little Hua’ in every insult you have sent this Citadel for three thousand years. I took it for contempt. It isn’t, is it.” “I had a daughter called Hua,” *says Chi Yue.* *Hua Qing’s eyes do not soften; she knows the one law of the Eclipse.* “Then here is a sentence nobody else will say to you, Matriarch. You caught a stranger’s daughter on my stair because you could not catch your own.” *Chi Yue’s eyes go crimson. She rises, slides an arm round the Empress’s waist and draws her close, until their mouths are a breath apart.* “Say that again, little Empress.” *Hua Qing does not move an inch.* “I never repeat a ruling. If you mean to kiss me, do. Otherwise you are standing in what is left of my sun.”`,
    ],
    ask: "“Well, boy. Three thousand years they’ve taught that noon as a disaster, and you’re the only one here who wasn’t on the stair. How should they teach it now?”",
    answers: [
      {
        label: "“As the day someone caught her.”",
        tone: "righteous",
        warms: "huaqing",
        reply: `“Caught.” *Hua Qing tries the word as she would a new clause.* “Not frightened. Not shamed. Caught.” *She looks down at the hand still at her waist.* “I shall have the lesson rewritten by the spring term. The Rebel came up the stair, and the Empress fell, and someone was there.” *Chi Yue’s grip tightens, outraged.* “Don’t you dare make me kind in a schoolbook.” “Very well.” *Dry as old paper.* “The Rebel caught the Empress, and then insulted her hat.” *A pause.* *Then the Matriarch of the Eclipse laughs, loud enough to set the Citadel’s bells humming again, and lets her go, and does not quite let go.* “Better. Put that in.”`,
      },
      {
        label: "“As a rehearsal. Do it again.”",
        tone: "demon",
        warms: "chiyue",
        reply: `*Chi Yue’s smile comes slow and wicked.* “Again.” *She turns, still holding the Empress, to look up at the dead sun.* “Over the old Tribunal benches. A whole day, this time. Let the last of Cang’s clerks wonder what they did.” *Hua Qing weighs it with the gravity of a budget.* “Not before the harvest. The mulberries need the light.” “After the harvest, then.” “On a feast day. I want the court present.” “Little Hua.” *Chi Yue looks at her with something very like delight.* “You’re planning an eclipse with me.” *Hua Qing straightens the Matriarch’s collar, precisely.* “I am scheduling one. There is a difference. Lü will want it in writing.”`,
      },
      {
        label: "“As a footnote: ‘Only a hat.’”",
        tone: "neutral",
        reply: `*Hua Qing lifts one finger, and a cloud stops between the mulberries, as clouds do for her.* “A footnote,” *she agrees.* “Beneath the whole lesson, in small characters. ‘Only a hat.’” *She lifts the thin gold crown from her head and turns it over in her hands.* “I shall have it cut inside the band as well, where I will feel it.” *Chi Yue watches her, and for once has nothing to add.* “Three thousand years,” *the Matriarch says at last,* “and you kept my sentence.” “I keep everything,” *says Hua Qing.* “I am an administrator.” *She sets the crown back on, perfectly straight, and lets her hand rest a moment on Chi Yue’s arm.*`,
      },
    ],
    close: `*The sun comes back an hour before dusk, sheepishly, like a servant who has been sent out of the room.* *Lü files an objection to the whole afternoon, in triplicate.* *At the head of the Verdict Stair, leaving, Chi Yue stops and looks down through the clouds: not at the Citadel, but south and very far below, towards the red smudge of the Gorge.* *She says nothing. Hua Qing, beside you, makes a note in her ledger, and says nothing either.*`,
  },
  /* ---------------------------------------------------------------- Leng Shuang & Feng Ling */
  // Eleven years of letters (realmHalls/frostveil_domain.ts: the letters and the box beneath her bed; ashen_blade_wastes.ts:
  // the Wandering Stone and the two lanterns). Not a couple: the thing between them neither realm has a word for.
  {
    id: "duo_lengshuang_fengling",
    kind: "duo",
    members: ["lengshuang", "fengling"],
    title: "No Word for It",
    place: "The Wandering Stone",
    pages: [
      `*The Wandering Stone stands on the high ridge where the ash ends and the snow begins, and tonight, for the first time in eleven years, nobody has moved it.* *Two lanterns climb towards it: one up the black south slope under a red cloak, one up the white north slope in royal blue, each alone, as agreed by ice-hawk after nine letters of argument about the hour.* *You wait at the stone between them, because both letters asked you to, in almost the same words.* *A hundred paces short, both lanterns stop.* *You know the story. Plainly, so do they.* *The wind drags snow across the ridge, and neither lantern moves.* *Then Feng Ling bellows across the dark,* “Well? Are you coming, fish, or do I stand here till dawn again?” *and the blue lantern comes on first.*`,
      `*They meet at the stone with the border under their boots.* *Leng Shuang wears both gauntlets. Feng Ling wears her war-crown, freshly polished, which she will deny.* *At first they only look: the Queen at the scorched armour and the grin, the War-Queen at the white face and the frost in its lashes.* “You’re short,” *says Feng Ling.* “You are loud,” *says Leng Shuang.* “We heard you from the glacier.” *Feng Ling digs in her coat and produces a jar, empty, washed, the snowflake still pressed in its wax.* “Brought it back. Seemed rude to keep the jar.” *The Queen receives it in her gauntlet like a treaty, and from her own sleeve draws a flask of molten spirit wine, also empty.* “Likewise.” *Neither of them laughs. It is a near thing.*`,
      `*You build a fire in the lee of the stone; Feng Ling builds it again properly, and Leng Shuang sits as far from it as she can without leaving the conversation.* *The insults begin by habit and run dry by the third.* “I read them all,” *Feng Ling says abruptly, to the flames.* “Some twice. The one about my spelling I read out to my whole banner.” *She jabs the fire.* “You sign them ‘your rival’. Always. Nobody else calls me that. Everybody else is scared of me, or wants something.” *The Queen turns the empty jar in her steel fingers.* “You called me a snow-pale girl hiding behind her uncles, the month before my crown.” *Quietly:* “I was twenty-one. No one else in the Nine Provinces had noticed I was there.” *The royal ‘We’ has gone somewhere. Neither of them remarks on it.*`,
      `“So.” *Feng Ling rubs the back of her neck.* “Eleven years. What is it, then? Not friends. Friends don’t try to steal each other’s mountains.” “Nor enmity,” *says Leng Shuang.* “If anyone else crossed my border, you would come north and kill them yourself, out of pique.” “Too right I would.” *The fire cracks.* “We have no word for it,” *the Queen says at last, precisely.* “I asked the archive. Quartermaster Han searched for a week. There is a word for a sworn sister, and one for a blood-foe, and one for the woman who holds your spear at your wedding. None of them is this.” *Feng Ling looks at you, and a breath later so does the Queen: two queens at one stone, for once asking the same man the same thing.*`,
    ],
    ask: `“You’ve read every word Heaven ever wrote, villain. Is there one for us two, or do we have to make it up ourselves?”`,
    answers: [
      {
        label: "“Make one. I’ll witness it.”",
        tone: "righteous",
        warms: "lengshuang",
        reply: `*Leng Shuang considers it with the gravity of a border treaty.* “A word must be exact.” “A word must be short,” *says Feng Ling.* *It takes them an hour, two archives and nearly a duel.* *In the end it is a highland word and a camp word nailed together, ugly as a field repair: the one who moves the stone back.* “Stone-mover,” *says the Queen, testing it like a blade.* “Stone-mover,” *says the War-Queen, and grins.* *They both look at you.* *You say it too, and that, apparently, makes it law in two realms.* *The Queen writes it in frost on the empty jar, with one steel fingertip.* “Witnessed,” *she says.* “Han will be insufferable.”`,
      },
      {
        label: "“Rivals. You’re both too good at it.”",
        tone: "demon",
        warms: "fengling",
        reply: `*Feng Ling whoops and is on her feet with her sabre out before the word has finished leaving you.* “Hear that, fish? Rivals. By order.” *Leng Shuang rises without hurry and draws the long spear from her back.* “We were waiting for someone to say it aloud.” *They fight in the snow on the border itself, sabre against spear, ash against frost, and the fire throws their shadows huge across the ridge.* *Neither gives a pace.* *It ends with the sabre at the Queen’s throat and the spear at the War-Queen’s heart, and both of them laughing, breathless, which is not how duels end.* “Next winter,” *says Feng Ling.* “Same stone.” “We shall have improved,” *says Leng Shuang.* “You will not have learned to spell.”`,
      },
      {
        label: "“Don’t name it. Keep writing.”",
        tone: "neutral",
        reply: `*They stare at you, and then at each other, and something in both faces eases.* “Keep writing,” *the Queen repeats slowly.* “That is not an answer.” “It’s a good one, though,” *says Feng Ling.* “Names are for things that are finished.” *She pulls a stub of charcoal from her coat and a scrap of paper, and begins, in the firelight, with her tongue between her teeth: To the frozen fish.* *Leng Shuang watches her write four words in the time it takes the fire to settle, and then, very carefully, takes the charcoal in her gauntlet and adds a line below: ‘Your spelling is worse in person.’* *Feng Ling reads it, and folds it, and keeps it.*`,
      },
    ],
    close: `*At dawn the two lanterns go home, each down her own slope, and neither looks back more than twice.* *Before they part, the Queen holds out one gauntleted hand, and the War-Queen grips it hard enough to make the steel creak.* “You will dent it,” *says Leng Shuang.* “Then write and complain,” *says Feng Ling.* “That’s another letter.” *In the hollow at the foot of the stone they leave a jar and a flask, both full.* *All that winter the Wandering Stone stays where the two lanterns left it, and neither patrol lays a hand on it.*`,
  },
];
