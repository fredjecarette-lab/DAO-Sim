// The Concord's couples, part A (see ./types.ts): three of the five pairs the Script never wrote, each in three
// scenes (the spark, the courting, the kiss). Canon kept from realmHalls/, realmNights/, unwritten/ and the talks:
// Ye Mo's Rain Shaft, ivory tablet, left-hand cures and the violet cap from her cage; Yun Xi's misbehaving mist, the
// hundred and eight terraces climbed to her and the violet of an unwritten thread; Chi Lian's Truth Spring game, her
// one lost staring contest and the feet she fears; Leng Shuang's silent court, Frost Heart, bare-hand custom and the
// lake that keeps vows; Feng Zhi's tests, royal “We” and Linyu's red corrections; Feng Ling's gifts paid for, the
// phoenix nobody can sell and the four nights a letter takes her.

import type { ConcordSceneDef } from "./types";

export const COUPLES_A: ConcordSceneDef[] = [
  /* ================================================================ Yun Xi and Ye Mo: the mist and the abyss */
  {
    id: "couple_yunxi_yemo_1",
    kind: "couple",
    members: ["yunxi", "yemo"],
    title: "Rain Out of Season",
    place: "The Rain Shaft, Velvet Abyss",
    pages: [
      `*Yun Xi has come down into the Velvet Abyss for the first time in her life, in the guardian’s white, with her mist clinging close about her ankles like a cat in a strange house.* *She came to see the Hall of Soul-Lanterns. A woman who has set one paper lamp on her spring every night for ten years wanted, she said, to see a hall of thousands.* *Ye Mo received her at the top of the palace stair with every pin in place and exactly as much courtesy as one throne owes another, not a grain more.* *The Script wrote them as two ends of one sentence: the saint who blesses heroes, and the empress heroes are blessed to kill. Until today they have sat at your table twice and exchanged eleven words, every one of them perfectly polite.* *Now it is noon, and the Empress has brought you both to the Rain Shaft.*`,
      `*At noon the light comes down the shaft as a single thread and lands on the black rock in a coin no bigger than a palm.* *Ye Mo steps into it, turns her face up and closes her eyes, and for the length of a cup of tea she is nobody’s empress.* *Yun Xi watches her the way she watches a petitioner she has not yet decided about.* “Every day?” *she asks at last.* “That is all the sky you are given?” “Given?” *Ye Mo does not open her eyes.* “No one gives the Abyss anything, Fairy. I counted it from a cage. It is plenty.” *Yun Xi says nothing.* *But her mist has left her ankles. It slides across the black rock like spilt milk, finds the foot of the shaft, and begins, very quietly, to climb.*`,
      `*The coin of light goes grey. Then something cold falls into it, and something else, and the dry stone darkens in spots.* *It is raining in the Velvet Abyss, nine years before the rain is due.* *Ye Mo opens her eyes. The drops run down her painted face and catch in the red orchids in her hair, and she does not step out of them.* *Across the rock Yun Xi has gone the colour of a lotus.* “I did not tell it to. Majesty, I give you my word, I did not.” “No.” *Ye Mo looks at her the way she looks at a board when a move surprises her.* *Then she draws the little ivory tablet from her sleeve and, with one gilded nail, scratches a mark in it.* *Through your Fate Sight a thread you have never seen begins to show between the two women’s smallest fingers: faint as breath, the violet of a line that nobody wrote.*`,
    ],
    ask: `“She has made it rain in my Abyss, villain, and then apologised for it. Tell me what a woman is meant to do with a gift nobody priced.”`,
    answers: [
      {
        label: "“Thank her, Majesty. Out loud.”",
        tone: "righteous",
        warms: "yunxi",
        reply: `*Ye Mo’s eyes slide to you, narrow and gold-lidded.* “Empresses do not thank. They reward, or they remember.” *But she does not step out of the rain.* *She looks across the wet rock at the Fairy, who is still trying to call her mist down the shaft like a girl calling in a kite.* “Fairy.” *Yun Xi turns.* “Thank you.” *The two words fall into the Abyss like stones into a well, and every guard on the gallery hears them land.* *Yun Xi blinks once, then bows exactly as deep as one throne owes another, and a little deeper.* “You are welcome, Majesty. It was not mine to give.” “That,” *says Ye Mo softly,* “is what makes it a gift.”`,
      },
      {
        label: "“There’s room for two. You measured.”",
        tone: "demon",
        warms: "yemo",
        reply: `*You remind the Empress, loudly enough for the Fairy to hear, that the coin of light is wide enough for two. She measured it herself.* *Ye Mo turns her head very slowly.* “You,” *she says,* “are a terrible man.” *Then she holds out one gilded hand across the rain, palm up, without a word.* *Yun Xi looks at it for a long breath, the guardian weighing a petition. Then she crosses the wet stone in her white silk and steps in beside her, shoulder to shoulder in a circle of grey light no wider than a well-mouth.* *The mist settles about both their ankles and stays there.* “It is cold,” *Yun Xi says.* “Yes,” *says Ye Mo.* *Neither of them moves to leave.*`,
      },
      {
        label: "Keep the thread to yourself",
        tone: "neutral",
        reply: `*You say nothing of what you see. You say only that rain suits the Abyss.* *Ye Mo gives you a long, suspicious look, the look of a woman who has been surprised twice in an hour and suspects a conspiracy.* “You know something, villain.” *You admit you know a great many things.* “Unbearable.” *She steps out of the rain at last and holds her wet sleeve out to Yun Xi, as one would to a lady-in-waiting, so that the Fairy may wring it.* *Yun Xi, astonished, wrings it.* *Neither of them sees the violet thread brighten a shade as her fingers close on the silk, and you, who see everything, keep it to yourself like a coin in a sleeve.*`,
      },
    ],
    close: `*The rain lasts exactly as long as a cup of tea, as if it had been told the custom.* *Yun Xi goes back up the violet road at dawn, her mist wound tight about her wrists like a scolded dog. She does not look back. Ye Mo, at the top of the palace stair, does not stop looking.* *By evening there is a new decree in her spiky hand: the stone beneath the Rain Shaft is not to be swept until it has dried by itself.*`,
  },
  {
    id: "couple_yunxi_yemo_2",
    kind: "couple",
    members: ["yunxi", "yemo"],
    title: "Neither Goes First",
    place: "Your Rooms on Cloudpeak",
    pages: [
      `*Long after midnight there is a knock at your door on Cloudpeak, and when you open it the mist comes in first.* *Yun Xi follows it in the guardian’s white, a petition scroll held before her in both hands like a terrace girl at her first audience.* “Forgive the hour, {name}. I have a petition, and it concerns your Empress.” *She unrolls it on your table: a list in her neat valley hand, thirty nights, thirty entries.* “Every night for a month a black orchid has come up my hundred and eight terraces in a pot of Abyss soil, carried by a fox in red silk who leaves it on my step and will not stay for tea.” *She sets one small thing on the scroll: a dried cap of pale gold, a label tied to it in a spiky, elegant hand.* “And with every orchid, one of these.”`,
      `“I asked Mei Ying what they were. She laughed until she had to sit down on my step.” *Yun Xi turns the label to the lamp.* “Cures, {name}. From the left-hand path of the caverns under her palace. Thirty cures for thirty things that might kill a woman of the valley, sent to a woman who is not ill.” *Her voice does not rise, but the mist has climbed your bedposts.* “The fox says that in the Abyss nothing is more intimate. It means: I have lain awake thinking of every way you might die.” *She sits down rather suddenly.* “I cannot go down to her. The guardian goes to no one; they climb to her. I made myself of that, on a stair, out of spite.” *Very low:* “And she will not come up. No one speaks first to the Empress, and she has not said one word. Only orchids.”`,
      `*There is a second knock, lighter, and the scent of black orchid under the door.* *Ye Mo comes in with her hood back and every pin in place, says, “Villain, I need your counsel on a small matter of…” and sees who is sitting at your table.* *For three breaths the only thing in the room that moves is the mist, which goes to her at once and winds about her wrist like a bracelet.* *The Empress looks at it. The Fairy looks at the ceiling.* *Then Ye Mo turns, with great dignity, to you.* “Tell the Fairy that the orchids were not a petition. I do not petition.” *Yun Xi, also to you:* “Tell Her Majesty that I have planted all thirty, that my pavilion smells of nothing else, and that I cannot sleep.” *Neither of them looks at the other. Neither of them leaves.*`,
    ],
    ask: `“Which of us goes first, {name}? She will not speak first and I will not go down, and we are both far too old to be this foolish.”`,
    answers: [
      {
        label: "Lay their hands together",
        tone: "righteous",
        warms: "yunxi",
        reply: `*You take the Fairy’s hand from the table and the Empress’s from her sleeve, lay the one in the other, and step back.* *Ye Mo stares at you.* “That is cheating.” “It is mediation,” *says Yun Xi faintly.* *Neither lets go.* *Ye Mo’s gilded nails rest along the guardian’s cold knuckles, and after a moment her thumb moves, once.* “Your hands are cold, Fairy.” *Yun Xi lifts her eyes at last.* “You spoke first, Majesty.” “To your hands.” *Ye Mo’s mouth curves, slow and wicked.* “They don’t count. They have been very forward all evening.” *But she does not take hers back, and when Yun Xi laughs, the low terrace laugh nobody hears, the Empress closes her eyes as if she were standing in the rain.*`,
      },
      {
        label: "“Kiss her, Majesty. That isn’t speaking.”",
        tone: "demon",
        warms: "yemo",
        reply: `*Ye Mo’s laugh escapes her before she can stop it, low and delighted.* “A loophole. Yan Luo would weep.” *She considers the Fairy across the lamp like a move thirty deep.* *Then she crosses your room, takes Yun Xi’s hand from the table, lifts it, and lays her painted mouth against the back of it for exactly as long as a sentence would have taken.* *Every curtain in the room flies shut at once. The lamp goes out. Somewhere in the dark the mist knocks a cup off your shelf.* “There,” *says the Empress, quite composed.* “I have not spoken, and you, Fairy, have not moved an inch. Our customs are intact.” *A pause, and a very small voice from the guardian:* “Again. I was not ready.”`,
      },
      {
        label: "Ask what each of them fears",
        tone: "neutral",
        reply: `*You ask them, quietly, what they are afraid of. Not of each other: of this.* *Yun Xi answers first, because she is a guardian and answers petitions.* “Every friend I have made, I have outlived.” *Her eyes stay on the water.* “She is twelve hundred years old, and will outlive me by a thousand. For the first time I am afraid of being the one who is mourned.” *Ye Mo is silent while a lantern gutters and steadies.* “Everything I have ever had was given to me in a cage or taken with a cup,” *she says at last.* “I have never once asked for a thing and waited to hear no.” *She looks at the Fairy, and does not look away.* “I am waiting.”`,
      },
    ],
    close: `*They leave your rooms a quarter of an hour apart, by different doors, with tremendous dignity.* *In the morning two notes reach your table within the same hour, neither of them sealed.* *The first, to the Empress, in a neat valley hand: ‘The fifty-fourth terrace is exactly halfway. I have measured it with my own feet. Moonrise, the night after next.’* *The second, to the Fairy, is a single label from the left-hand path, tied to nothing, in a spiky, elegant hand.* *It says: ‘Yes.’*`,
  },
  {
    id: "kiss_yunxi_yemo",
    kind: "couple",
    members: ["yunxi", "yemo"],
    title: "The Fifty-Fourth Terrace",
    place: "The Pavilion of the Breathing Mist",
    pages: [
      `*By moonrise every wall on the hundred and eight terraces has a lantern on it, and every family is out beside its lantern pretending to be doing something else.* *Word went round the valley at dusk: the Empress of the Velvet Abyss is climbing the stair on foot, as petitioners do.* *She climbs in violet and black lace with gold at the hem, a sheer violet robe over it and three red orchids in her hair, and you walk one step behind her, because she asked it of you on the bottom terrace in a voice no court has heard.* “I came down a shaft in a cage, villain. In twelve hundred years I have climbed to one person, and she gave me advice instead of what I asked for.” *By the fortieth terrace her breath is short and her face perfectly serene.* *Granny Wen, on her wall, holds out a cup of water. The Empress takes it, drinks it, and thanks her.*`,
      `*At the fifty-third terrace Ye Mo stops and looks up.* *The mist is coming down the stair to meet her: not drifting but pouring, a white carpet unrolled terrace by terrace, and on it the guardian of Azure Mist walks down her own hundred and eight steps to someone for the first time in a century.* *They reach the wall of the fifty-fourth from either side in the same breath, and stop a pace apart.* *The whole valley holds still.* *Then the Empress of the Velvet Abyss speaks first.* “Fairy.” *Only that.* *Yun Xi’s eyes are very bright.* “Majesty. You climbed.” “Halfway. You came down.” “Halfway.” *Far above at the First Spring, Elder Sister Qing rings the spring bell once, for no reason she will ever give, and on every terrace the lanterns lift as the families stand.*`,
      `*The pavilion at the top has become something it never was.* *Thirty black orchids stand among the guardian’s lamps in thirty pots of Abyss soil, and the mist moves between them in slow white rivers, so that the whole hall smells of night and water.* *Yun Xi has changed into white lace strung with pearls, the small silver diadem at her brow and a sheer pale robe over all, and the jade mark between her brows glows faintly in the dark.* *Ye Mo draws something from her sleeve and sets it in the Fairy’s hands: a tiny pot, and in it one small violet cap.* “It grew in the straw of my cage,” *she says.* “It does nothing at all. It was the first thing that was ever mine, and I would let my palace burn to save it.” *Her gilded fingers close the Fairy’s round it.* “I should like it to grow somewhere with weather.”`,
      `*Yun Xi cannot answer. She looks at you instead and holds out her free hand, and you take it and draw her close against your chest, so that she has somewhere to put her face if she needs one.* *She does not hide it.* *Behind her, Ye Mo steps in among the pearls and the mist and lays her mouth, very slowly, against the side of the guardian’s throat, just below the line of the diadem.* *Yun Xi’s eyes close. Her breath goes out of her against your collar, long and unsteady, and her fingers tighten in yours until the knuckles whiten.* “Oh,” *she says, to no one, in the terrace girl’s voice.* *The mist draws every curtain in the hall. The Empress laughs softly into the Fairy’s skin, and does not stop.* “{name},” *Yun Xi whispers.* “Do not let go. Either of you.”`,
    ],
    ask: `“You saw it before either of us did, villain; I knew it in the rain, by your face. So tell us now, in front of her: what colour is it?”`,
    answers: [
      {
        label: "“Violet. Nobody wrote it.”",
        tone: "righteous",
        warms: "yunxi",
        reply: `*Yun Xi’s eyes open.* “Violet.” *She says it as she said her oath at the spring.* “You told me, the night I cut my thread, that violet was the colour of a line no one is writing. That it was mine.” *Ye Mo’s chin comes to rest on the Fairy’s bare shoulder, and she looks at you over it, gold-lidded and unblinking.* “Twelve hundred years Heaven has had to write me something,” *she murmurs.* “Gold, red, black. It never once thought of violet.” *Her arms close round the guardian’s waist, and round your hand with it.* “Then it is ours, and Heaven may go and read about it somewhere else.”`,
      },
      {
        label: "“Kiss her again, and I’ll tell you.”",
        tone: "demon",
        warms: "yemo",
        reply: `*Ye Mo lifts her head and regards you over the Fairy’s shoulder with real admiration.* “Extortion. In the guardian’s own hall.” *Yun Xi, eyes still closed, says faintly,* “Pay him, Majesty. I am not proud.” *So the Empress pays, slowly, at the other side of the guardian’s throat, and the mist snuffs half the lamps in the pavilion, and you count it a fair price.* *When she is done you tell them: violet, the colour of a thread nobody wrote.* “Violet,” *Ye Mo repeats, low and pleased, and lays her cheek against the Fairy’s hair.* “I would have paid a great deal more for that, villain. Do not tell me how much. I prefer to keep the debt.”`,
      },
      {
        label: "Hook their smallest fingers together",
        tone: "neutral",
        reply: `*You say nothing. You take the Fairy’s smallest finger and the Empress’s and hook the one round the other, where you first saw it in the rain.* *They both look down.* “There,” *says Yun Xi softly.* “That is where it is.” *Ye Mo’s gilded nail rests against the guardian’s knuckle.* “You are not going to tell us the colour.” *You are not.* *A long breath, and then Yun Xi smiles, the small unguarded one.* “Good. I have had a thread chosen for me once. I should like to find this one out for myself.” *Ye Mo’s mouth curves against her hair.* “For once,” *she murmurs,* “the Fairy and I agree on something. Do not grow used to it.”`,
      },
    ],
    close: `*The lamps burn down among the orchids one by one, and the mist keeps the curtains shut long after the families have taken in their lanterns.* *Near dawn you wake with the guardian’s cold feet against your shins and the Empress’s hair loose across both your pillows, one gilded hand spread over the Fairy’s heart and yours.* *At the First Spring the little violet cap has been set in the moss beside the white stone eye, where the mist can reach it.* *Granny Wen sends up eggs. Three bowls.*`,
  },

  /* ================================================================ Chi Lian and Leng Shuang: fire and ice */
  {
    id: "couple_chilian_lengshuang_1",
    kind: "couple",
    members: ["chilian", "lengshuang"],
    title: "Frost on the Truth Spring",
    place: "The Truth Spring, Crimson Lotus Gorge",
    pages: [
      `*The Gorge has been bracing for a war all week.* *In every teahouse between the red cliffs and the glacier the storytellers have set these two against each other for as long as anyone can remember: the Demoness who melts men and the Snow Queen who freezes them, the fire every hero longs to tame and the ice every hero is fated to win. In Heaven’s draft they were a matched pair of trophies, meant for two different heroes’ shelves.* *Now the Snow Queen has come south at your invitation, in white furs and silver, gauntlets on and crown on, and the steam that touches her comes down around her as snow.* *Chi Lian lounges on her lotus-stone throne in the middle of the Truth Spring, cup in hand.* “Majesty. Do take off the furs, darling, or you’ll boil.” *Leng Shuang regards her.* “Petitioners wade. We observe the customs of any house We enter.”`,
      `*And she wades in, furs and all.* *Where she walks, the Truth Spring skins over with ice, white rings spreading from her knees across the red water, so that the steam stops and the whole court on the steps stops breathing with it.* *In three hundred years no one has frozen the Demoness’s spring.* *Chi Lian sits up, which she never does.* “A game, then, since you’re in my water. One true thing each. Whoever makes it ripple loses.” *The Queen inclines her head.* *Chi Lian goes first, lazily.* “I hate the cold.” *Still water.* *Leng Shuang, in her measured court voice:* “I have wanted to see whether you were as dreadful at home as the teahouses say since I was twenty.” *Still water.* “And?” *She lets one breath go by, exactly one.* “You are worse.” *The spring does not stir. Chi Lian laughs aloud, delighted.*`,
      `*It is her turn. She means to say something true; you can see her reach for it.* *What comes out, by three hundred years of habit, is lovely.* “I find you,” *drawls the Demoness,* “not the least bit interesting.” *The spring hisses.* *A bubble breaks on the red water. Then three. The ice about the Queen’s knees cracks from end to end and slides away into the steam, and every guard on the steps looks very hard at the ceiling.* *Leng Shuang does not move.* “We heard it before the water did. In silence, a lie is very loud.” *Across the steam the two women look at each other, and go on looking, the length of a long breath.* *Then Chi Lian, who has lost a staring contest exactly once in her life, to you, looks away first, scarlet to the ears.* *You see it. Neither of them knows yet what it was.*`,
    ],
    ask: `“Three hundred years nobody but you has beaten me in my own spring, boy. So tell me what I’m meant to do with a woman who freezes my water and hears me lie.”`,
    answers: [
      {
        label: "“Say one true thing. To her.”",
        tone: "righteous",
        warms: "lengshuang",
        reply: `*Chi Lian stares at you as if you had told her to wade out bare before the six rim sects.* *Then she sets down her cup, slides off her throne into the water to the waist, and wades across the spring until she is close enough to see frost on the Queen’s lashes.* “Fine,” *she says.* “Here’s one. You looked at me just now, and I wanted to look back, and keep looking. That’s happened to me once before, and he’s standing behind you.” *Still water.* *Not a ripple.* *Leng Shuang’s mouth very nearly moves.* “We accept it,” *she says,* “as a true thing.” *Then, so quietly that only the two of you hear:* “I am told I may return the courtesy. Later. When I have it right.”`,
      },
      {
        label: "“Demand a rematch. Deepest spring, tonight.”",
        tone: "demon",
        warms: "chilian",
        reply: `*Chi Lian’s slow, wicked smile comes back like the sun out of cloud.* “Rematch.” *She turns it on the Queen.* “Tonight, Majesty. The deepest spring, down the long stair, where the water’s hot enough to poach an Iron Whisk envoy. Let’s see how your ice likes that.” *Leng Shuang considers it with the gravity of treaty terms.* “We accept. We shall bring Our own ice.” *The court on the steps begins, very quietly, to take wagers.* *Chi Lian sinks back on her throne and drinks, and only you see the cup tremble.* “Gods, boy,” *she murmurs behind it.* “What have you done to me? I’m looking forward to something.”`,
      },
      {
        label: "Pour her wine from the frosted jug",
        tone: "neutral",
        reply: `*You say nothing. You take up the jug the Queen’s gauntlet brushed as she waded past, which wears a skin of frost now, pour Chi Lian a cup and hand it to her.* *She drinks it without looking, eyes still on the Snow Queen, all the way to the bottom.* *Then she lowers the cup and frowns at it.* “This is cold.” *You agree that it is.* “I hate cold.” *Still water.* *She looks at the empty cup until the steam over the spring shifts, then at the Queen wading out of her spring in a ring of melting frost, then at you.* “I didn’t notice,” *she says, very low.* “Don’t you dare tell anyone I didn’t notice.”`,
      },
    ],
    close: `*The Snow Queen leaves the Gorge at dawn. Behind her the Truth Spring keeps a thin skin of ice along its far edge all morning, the first frost it has ever worn, and Chi Lian forbids anyone to break it.* *It melts by noon anyway. She sulks until dusk.* *Captain Hong records the visit in the court annals, in red: ‘Frost on the Truth Spring. The Demoness lost.’* *She has him strike out the second line. At midnight, alone, she writes it back in herself.*`,
  },
  {
    id: "couple_chilian_lengshuang_2",
    kind: "couple",
    members: ["chilian", "lengshuang"],
    title: "Draft Forty-Four",
    place: "The North Pass Watch-House",
    pages: [
      `*A snowstorm is coming down the North Pass like the end of the world, and out of it, at the third watch, comes the Demoness of the Crimson Lotus Gorge.* *She is under nine furs. Four of Captain Hong’s guards carry a lit brazier between them on poles, like a sedan chair for a fire. Her lips are blue.* *Ruan sent word up to the citadel the moment a brazier on poles was seen on the pass, and the Queen of Frostveil rode down ahead of it: she sits at the watch-house table with her back to the door and a sheaf of paper before her, and does not turn round. Captain Ruan has gone suddenly deaf.* *Chi Lian finds you by the hearth and sits down on you without asking, because you are warm, and talks to you as though nobody else were in the room.* “Don’t,” *she says through her teeth.* “Say. Anything.” *You say nothing.* “I’ve come to court your Snow Queen, boy, and I can’t feel my feet.” *She holds her hands to the fire.* “Three letters I’ve sent her. True ones. I’ve never sent a true letter in my life. Do you know what they’re like? Naked. You can’t do anything with your hands.”`,
      `“That’s the whole trouble.” *She glares into the flames, and pitches her voice to carry exactly as far as the table.* “Three hundred years I’ve courted by lying beautifully. It works on everyone: heroes, envoys, two very stupid suitors.” *Her voice drops, not quite far enough, and she knows it.* “It doesn’t work on her. She hears it. So I’ve nothing to court her with but the truth, and the truth is I’m frightened, and frozen, and I’ve never wanted to impress anyone so badly in my life.” *At the table, a page stops turning.* *Leng Shuang rises and turns at last, gauntleted, snow still melting in her silver hair.* *She looks at the Demoness in your lap. The Demoness looks at her.* “Sovereign,” *says the Queen, without taking her eyes from Chi Lian.* “We have brought draft forty-four. We require your counsel.”`,
      `*She brings the sheaf to the hearth and lays it on the bench beside you: forty-four answers in her stiff and perfect court hand, every one of them crossed out.* “Ying Xue has read eleven. She has been posted to the outer passes eleven times.” *She does not sit.* “Our difficulty is this.” *She lays one gauntleted hand flat over her own breastbone, where you know there is a coin of cold no fire has yet reached.* “She hates the cold. She has said so in my hearing, and in the Truth Spring, where it was true. And I am the cold, Sovereign. I will not court a woman by asking her to suffer.” *From your lap, out of nine furs:* “I’m not suffering.” *The Queen’s eyes move.* “That is a lie. We heard it.” *A long silence.* “I’m suffering a little,” *Chi Lian admits.* “My feet walked me here anyway. Through a snowstorm. I’d like someone to tell me why.”`,
    ],
    ask: `“Can a woman made of winter court one who hates the cold, Sovereign?” “And can a liar court a woman who hears every lie, boy?”`,
    answers: [
      {
        label: "“You’re both already doing it.”",
        tone: "righteous",
        warms: "lengshuang",
        reply: `*You tell them what you have seen. The Demoness of the Gorge crossed the North Pass in a snowstorm and has not told one lie since she arrived. The Queen of Frostveil wrote forty-four drafts and ordered no one to deliver them.* *A silence falls over the watch-house.* “Put like that,” *says Chi Lian slowly.* *Leng Shuang looks down at the crossed-out sheaf as if it had changed its handwriting.* “We had not regarded it as courtship,” *she says.* “We had regarded it as failing.” *Chi Lian laughs, helpless, from the depths of her furs.* “Darling. That’s what courtship is.” *And the Queen’s mouth, at last, moves.*`,
      },
      {
        label: "Read draft forty-four aloud",
        tone: "demon",
        warms: "chilian",
        reply: `*You take the top sheet off the table before the Queen can stop you, and read it into the silence of the watch-house.* *It is one line.* *‘To the Demoness of the Crimson Lotus Gorge: you are not cold. That is the whole of the difficulty.’* *Leng Shuang has gone perfectly, glacially still. Chi Lian has stopped breathing in your lap.* *Then the Demoness begins to laugh, low and unsteady, and her eyes are wet.* “Forty-four drafts for that?” “The first forty-three,” *says the Queen, with enormous dignity,* “were longer.” *Chi Lian holds out one hand from the furs, bare and shaking with cold.* “Give it here, boy. It’s mine. She wrote it to me.”`,
      },
      {
        label: "Ask Ruan for the Book of Crossings",
        tone: "neutral",
        reply: `*Captain Ruan, who has been deaf all evening, recovers his hearing at once and lays the Book of Crossings open at the page headed ‘Fools’.* *Beneath your name, eleven times in a row, he writes a new one: ‘Chi Lian, of the Crimson Lotus Gorge. In a snowstorm. With a brazier.’* *The Queen reads down it with one gauntleted finger. Then she takes the brush, and beneath it, in her stiff and perfect court hand, adds a line of her own.* *‘Arrived cold. Was expected.’* *Chi Lian reads it upside down and goes very quiet under her nine furs.* “That’s what she wrote for you,” *she says to you at last.* “Isn’t it. With one word changed.”`,
      },
    ],
    close: `*The Queen rides back up to the citadel before dawn without another word, and leaves her own fur mantle on the bench by the hearth, where it falls, by accident, over the Demoness’s knees.* *By morning every brazier in the Frozen Citadel has been carried into the east wing by decree, and the whole court of Frostveil is shivering in the corridors.* *No one complains. Old Dou sends down chestnuts too hot to hold, addressed to ‘the warm one’.*`,
  },
  {
    id: "kiss_chilian_lengshuang",
    kind: "couple",
    members: ["chilian", "lengshuang"],
    title: "Take It First",
    place: "The Queen’s Chamber, Frostveil",
    pages: [
      `*The aurora is out over the Lake of the Ninth Snowfall, green and slow, and the shore is empty: the Queen has sent her court to bed by decree, and for once the court has gone.* *Out on the black ice the drowned pines stand beneath your feet like a second forest, and the rings of old vows lie scored in the surface.* *Old Lin alone kneels at the edge with his bronze auger, bores, and announces to nobody in particular,* “Four spans and a thumb, Majesty. The lake is listening.” *Then he takes up his lantern and goes up the shore without once looking back.* *Chi Lian walks out onto it in crimson furs over red lace, a crown of flame-lotus petals in her hair, on her own two feet and holding your arm.* “If my feet are going anywhere tonight, boy,” *she said on the shore,* “I want to see where.” *In the middle of the ice, in white and silver, the Snow Queen is waiting.*`,
      `*When you stop before her, Leng Shuang does not draw off her gauntlets.* *Chi Lian looks at the steel, and you feel her understand it through your arm. Every soul in Frostveil knows the custom of the bare hand held out: here is the part of me the cold can take; take it first. It is given twice and never again, once at a hearth and once on this ice, and she has given both to you.* “The custom is spent,” *she says to the lake, quite clearly.* “And Frostveil keeps no other. Not for this.” *She holds out her gauntleted hand to the Demoness, palm up, over the ice.* “So We shall write one.” *Chi Lian, who hates the cold, takes the steel hand in both of hers and holds it, and goes on holding it, until the frost on the gauntlet runs to water and drips onto the lake.* *The Queen’s face changes.* “Warm,” *she says.* *Then, low, in a voice you have never heard:* “Through the steel. I can feel that it is warm.”`,
      `*Her chamber in the citadel has tall arched windows on the aurora, frost feathered at their edges, and candles and blue lanterns burning low between the ice pillars; every brazier the east wing could spare has been carried up into it.* *Chi Lian has shed her furs at last. She kneels on the queen’s bed in a red robe over red lace and fine gold chains, flame-petals still in her hair, and complains of the draught with great contentment.* *Leng Shuang sits back against the headboard among silver cushions in pale blue lace, uncrowned, her gauntlets off at last on the coverlet and her bare hand in the Demoness’s.* “Three hundred years,” *Chi Lian tells the ceiling,* “I was afraid my feet would walk me off into the sky like my mother’s. They walked me north instead.” *She turns her head on the pillow.* “For once I know where I was going.” *Leng Shuang’s fingers tighten.* “The lake keeps everything said above it. You will find it very difficult to leave.” “Good.”`,
      `*You sit on the edge of the bed, and Chi Lian will not have you so far off: she draws you in by the collar with one hand and keeps the Queen’s with the other, so that you hold them both.* *Then she kneels up, and the Demoness kisses the Snow Queen slowly, as if she had all the time in the world and meant to spend it here.* *Where their mouths meet the air turns to steam, and the steam to a soft fall of snow over the coverlet, and neither of them stops for it.* *Leng Shuang’s bare fingertips rise, trembling, to the Demoness’s cheek. They cannot feel skin; they have felt nothing since the winter she took her crown. They feel the warmth, and stay there, learning it.* *Chi Lian’s hand slides down over the Queen’s lace to the cold coin above her heart, and rests on it, and goes on resting on it.* *When at last they part, the Queen is breathing as if she had run the North Pass.* “Warmer,” *she says, astonished.* “There. Under her hand.”`,
    ],
    ask: `“The lake has kept what We said above it tonight, Sovereign, and what she said. What will you have it keep of yours?”`,
    answers: [
      {
        label: "“That neither of you is cold again.”",
        tone: "righteous",
        warms: "lengshuang",
        reply: `*Leng Shuang considers it with her chin on the Demoness’s hair.* “That is a large vow to make to a lake.” “He makes large vows,” *Chi Lian says into her shoulder.* “Then he keeps them. It’s appalling.” *The Queen lifts her bare hand from the Demoness’s cheek and lays it flat over your heart, and after a moment Chi Lian’s comes down warm on top of it.* “Then We accept it on the lake’s behalf,” *says Leng Shuang.* *Her voice breaks a little on the ‘We’, and she lets it.* “Old Lin will want it in writing. You may write it in the morning. Not now.”`,
      },
      {
        label: "“That I saw it first. Before you.”",
        tone: "demon",
        warms: "chilian",
        reply: `*Chi Lian rises on one elbow, outraged and delighted.* “You saw it? At my spring?” *You admit it: the moment she looked away.* “And you let me lose to her in front of my whole court, and said nothing, and let me sulk till dusk.” *Her eyes narrow to slits of fire.* “Boy, you will pay for that until the Gorge freezes over.” “It may,” *observes the Queen, unhurried.* “We are working on it.” *Chi Lian turns the glare on her, and it melts in a breath into something else entirely.* “Oh, you’re on his side now?” “We are on the side that is warm,” *says Leng Shuang, and draws you both closer.* “Tonight that is all of it.”`,
      },
      {
        label: "“Tonight. Let it keep tonight.”",
        tone: "neutral",
        reply: `“Tonight.” *The Queen tries the word like a new blade.* “In Frostveil that is not a small vow. Our nights last sixteen hours in winter.” “Thank every god,” *says Chi Lian into the pillow,* “for one thing about this frozen hole.” *But she draws the fur up over all three of you and tucks it, with great care, round the Queen’s bare hands.* *Leng Shuang watches her do it and says nothing, and you see the stillness in her that means everything underneath is moving.* “Tonight, then,” *she says at last.* “And it will keep the next, I think, without being asked.”`,
      },
    ],
    close: `*The lanterns burn down to blue embers between the ice pillars, and the aurora moves over the windows long after anyone is watching.* *Near dawn the Star Horn sounds for a falling star. Neither woman wakes.* *Down below, with nobody on its shore, the lake goes on listening, and by morning it is a thumb thicker.* *Out on the ice, where the three of you stood, the meltwater from a steel gauntlet has frozen again in a small bright ring. No one in Frostveil will skate across it.*`,
  },

  /* ================================================================ Feng Zhi and Feng Ling: the merchant princess and the war-queen */
  {
    id: "couple_fengzhi_fengling_1",
    kind: "couple",
    members: ["fengzhi", "fengling"],
    title: "Feathers by the Ounce",
    place: "The Golden Ledger, Jade Metropolis",
    pages: [
      `*The Golden Ledger is full to the dome for the spring sale, and every eye in the tiers is on the fourth row.* *Princess Feng Zhi has taken the seat beside the scuffed one, as she always does, her seal against her lips and a closed fan laid across your knee.* *Three seats along, boots up on the bench in front and ash still on her cloak from the road, sits the War-Queen of the Ashen Blade Wastes, who has come north to sell wyrm-scale and buy winter grain and has not taken off her war-crown indoors.* *In the Script, the Princess’s gold was written to hire the War-Queen’s banners for some hero’s war, and the War-Queen was written to despise her for it. Tonight they have not spoken, except once, when Feng Ling said ‘Highness’ as if it were the name of a disease.* *The auctioneer lifts the next lot.* “Twenty-three. Phoenix feathers, from the southern cliffs. Sold by the ounce.”`,
      `*Feng Ling’s boots come down off the bench.* “Told you, villain,” *she says, to nobody.* “By the ounce.” *She raises her hand and bids, flat and loud.* *The floor bids back. Feng Zhi watches it climb for exactly three calls, then touches your knee; you open the fan, and across the hall three appraisers go pale and send runners to the back. The bidding collapses. The lot is the War-Queen’s for a song.* *Feng Ling turns her head very slowly.* “Open your fan again, banner-lord.” *Her voice carries to the dome.* “I don’t take gifts, Highness. I win or I lose.” *The Golden Ledger goes so quiet you can hear the jade dais turning.* *In her own house, the Princess’s favours are not refused.* *Feng Zhi lowers her seal.* *Then, very precisely, she lifts her hand and bids against the War-Queen herself.*`,
      `*It goes on for a quarter of an hour, two queens and a dais of feathers, and the tiers forget to breathe.* *The price passes a merchant’s house, then a ship, then a legion’s pay for a year.* *At last the Princess lets her hand lie still, and the hammer falls.* *Feng Ling counts the silver out on the dais, every coin, gathers the feathers in both arms, carries them to the bronze brazier by the auctioneer’s stand and drops them in.* *They go up in one gold breath.* “Ma said a phoenix is the only bird nobody can sell,” *she tells the fire.* “Now it’s true again.” *Feng Zhi has risen. Her hand has gone, without her knowing, to her mother’s phoenix pin.* “I have never in my life,” *she says,* “seen anyone pay a fortune to make a thing worth nothing.” *‘I’, not ‘We’.* *And the War-Queen, who has stared down forty captains without blinking, blinks.*`,
    ],
    ask: `“We have priced every soul in this city to the copper, Sovereign. What is a woman worth who pays a fortune so that something can never be bought?”`,
    answers: [
      {
        label: "“Go and ask her, Highness.”",
        tone: "righteous",
        warms: "fengling",
        reply: `*She looks at you as though you had told her to cross the brass line on the Pearl Bridge.* *Then she gathers her skirts, walks down the tiers and across the gold lacquer floor with the whole Ledger watching, and stops before the War-Queen at the brazier.* “What did that cost you?” “A year’s silver for the Fourth Legion’s widows.” *Feng Ling shrugs.* “I’ll make it back on scale.” “You will not. We have seen your scale prices.” *A bark of laughter, startled out of the War-Queen like a sparrow from a hedge.* “Dine with Us,” *says the Princess.* “Old Gan’s, in the Lower Ward. You will pay for your own bowl.” *Feng Ling grins.* “Deal.”`,
      },
      {
        label: "“Nothing. That’s why you can’t look away.”",
        tone: "demon",
        warms: "fengzhi",
        reply: `*The seal stops against her lips.* *The Princess of the Jade Metropolis says nothing at all, and colour climbs from her collar to her ears.* “That,” *she says at last,* “is an impertinent appraisal.” *You do not withdraw it.* *She looks back across the hall at the War-Queen, who is wiping ash from her hands on her own cloak and scowling at the auctioneer.* “Correct, however.” *She sets her seal down on the bench between you, which she never does in public.* “We shall have to try harder. We have never yet failed to price anything, and We do not intend to begin with a woman who cannot keep her boots off the furniture.”`,
      },
      {
        label: "Murmur that she said ‘I’",
        tone: "neutral",
        reply: `*You lean close and tell her, under the murmur of the tiers, that she said ‘I’.* “We did not.” *You wait.* *The Princess is quiet so long that the auctioneer begins the next lot without her.* “Do not tell Stewardess Ling,” *she says at last.* “She will want to know why, and We shall have no answer that does not take all night.” *Across the floor Feng Ling has turned from the brazier and is looking straight at the two of you, crown crooked, eyes narrowed.* “What’re you two whispering about?” *she calls, to the whole Ledger.* *Feng Zhi does not hesitate.* “Prices,” *she says, and the War-Queen’s laugh fills the dome.*`,
      },
    ],
    close: `*Afterwards the master of the Golden Ledger comes to the Princess wringing his hands: how is lot twenty-three to be entered in the books?* *She takes his brush and writes it herself. ‘Withdrawn from sale. Permanently.’* *The War-Queen rides south at dawn. On her seat in the fourth row the porters find one small phoenix feather she did not burn, left there, forgotten or not, nobody can say.* *They carry it up the ninety-nine stairs. Feng Zhi does not have it priced.*`,
  },
  {
    id: "couple_fengzhi_fengling_2",
    kind: "couple",
    members: ["fengzhi", "fengling"],
    title: "Paid in Full",
    place: "The War Tent, Ashen Blade Wastes",
    pages: [
      `*The Princess of the Jade Metropolis has crossed Ashfall Pass in a sedan chair, and the Wastes have not been kind to her silks.* *Yan Ming meets you at the edge of camp, soot to the elbows, with the face of a smith reporting a siege.* “Since noon, villain. In the war tent. Neither of them’ll say a word to the other, and both of them keep sending for you.” *Inside, the Princess sits at one end of the map table in a grey travelling cloak gone white with ash, Stewardess Ling and an abacus at her back and a lacquered box before her on the widows’ ledger.* *At the other end, two bowls of Auntie Rong’s millet going cold in front of her, sits the War-Queen.* *Feng Zhi opens the box as you come in. It is full of silver and slips of paper.* “Since the auction We have sent her eleven gifts,” *she tells you.* “She has paid for every one.” *She lifts a slip between two fingers. The hand on it would make a calligraphy master weep: crooked, ink-blotted, the wrong hearts in two of the strokes.* *‘For the tea. Fair price. F. L.’* “She has had them appraised, Sovereign. Every figure is correct to the copper.” *Her voice does not change.* “It is the most ardent arithmetic We have ever received, and We cannot bear it.”`,
      `*At the far end of the table Feng Ling has gone red to the ears, which until now you have only seen the Long Kitchens do to her.* *She pushes both bowls away very carefully, as if they might explode.* “Villain.” *Not to the Princess. To you.* “She keeps testing me. Left her purse on my table yesterday, open. A blank decree with her seal on it in my tent. Her ledger open at the page with the Metropolis grain stores.” *She folds her arms.* “Sent them all back. Shut.” “Eleven tests,” *says Feng Zhi, to you.* “She has passed all eleven.” “Twelve. Knife under my pillow.” “That was not a test. That was for your safety.” *Then the Princess adds, quite clearly:* “I test everything I love.” *She hears it a breath after the whole tent does.*`,
      `*Nobody moves.* *Feng Ling looks at the Princess as if the wyrm had sat up in the magma and spoken. Then she reaches inside her breastplate, pulls out a folded square of paper gone soft at the creases from being carried, and holds it out, not to Feng Zhi. To you.* “You give it her,” *she says roughly.* “Took me four nights. It’s not an insult. If she marks it in red I don’t want to see.” *You put it in the Princess’s hand.* *She unfolds it and reads, and you watch her eyes stop on the wrong strokes, one, two, three, the way they stop on a short-weighted cargo.* *Her hand goes, out of long habit, to the brush on the map table, and stops halfway.* *Very slowly she folds the letter shut, uncorrected, and puts it inside her collar against her skin.* “Linyu sent mine back marked in red,” *she says, to no one.* “I never forgave her.”`,
    ],
    ask: `“She cannot take a gift and I cannot stop testing, Sovereign, and you have borne both habits with great patience. Tell us how two women like us are meant to do this.”`,
    answers: [
      {
        label: "“Stop keeping score. Both of you.”",
        tone: "righteous",
        warms: "fengzhi",
        reply: `“Stop.” *Feng Zhi says it as if you had asked the canal to stop running to the sea.* *Feng Ling scowls.* “No score, no bill. That’s what you’re saying.” *They look at each other across the widows’ ledger.* *Then the Princess picks up the lacquered box of the War-Queen’s silver and tips the whole of it into the brazier, where the crooked slips flare up and the coins sink glowing into the coals.* “That,” *says Feng Ling, aghast,* “was eleven gifts’ worth of silver.” “It was. Now it is a gift.” *The War-Queen stares at the fire. Then she laughs until she has to sit down on the tiger pelt.* “Gods. You’re worse than him.”`,
      },
      {
        label: "“Don’t give it. Let her raid it.”",
        tone: "demon",
        warms: "fengling",
        reply: `*Feng Ling’s head comes up like a hound’s.* “Raid.” *You lay it out: the Princess hides whatever she means to give somewhere in her spire, and if the War-Queen can find it, it is hers by conquest. No gift, no bill. Spoils.* “And every guard in the spire,” *says Feng Zhi slowly,* “would be tested on whether they can keep out the War-Queen of the Ashen Wastes.” *Her eyes begin to glitter.* “Both habits served at once. Sovereign, that is disgraceful.” *Feng Ling is already grinning.* “First raid’s tonight, Highness. Double your watch.” “We shall triple it,” *says the Princess,* “and leave the balcony door unlatched, purely to see whether you notice.”`,
      },
      {
        label: "Ask what the letter says",
        tone: "neutral",
        reply: `*Feng Zhi takes the letter out of her collar again, which she plainly had not meant to do, and reads you one line in the voice she keeps for decrees.* “‘You are the only person who ever bid against me fair.’” *Feng Ling covers her face with both scarred hands.* “Three characters wrong,” *the Princess goes on, perfectly level.* “The heart in ‘fair’ is upside down. It has made a word that does not exist.” *She folds it shut again.* “I am going to keep that word. I shall have the city’s lexicographers enter it. It will mean exactly this.” *From behind the hands comes a muffled, furious, very happy sound.*`,
      },
    ],
    close: `*The guilds of the Jade Metropolis wait three days for their Princess. They are very good at it.* *She spends them in the Wastes in a borrowed cloak, and on the third evening joins the queue at the Long Kitchens like anyone else.* *Auntie Rong looks her up and down.* “Thin,” *she says, and fills a bowl.* *Feng Zhi pays double. Feng Ling, behind her, pays the Princess back. The Princess pays Auntie Rong again. Auntie Rong, who has had enough of both of them, keeps everything.*`,
  },
  {
    id: "kiss_fengzhi_fengling",
    kind: "couple",
    members: ["fengzhi", "fengling"],
    title: "A Contract With No Price",
    place: "The Emerald Spire at Sunset",
    pages: [
      `*The high balcony of the Emerald Spire has been cleared of everything but a carved chaise, a writing table and a lamp, and below it the golden pagodas of the city burn in the low sun.* *No clerks, no guild masters. Stewardess Ling has been sent down the ninety-nine stairs with orders to let nobody up, and has gone, very slowly.* *At the table sits the Princess of the Jade Metropolis in jade-green silk, and across from her the War-Queen of the Ashen Blade Wastes in red, war-crown on, reading a contract in the Princess’s own hand with her lips moving; you sit between them, because a contract wants a witness.* *It says that Feng Zhi of the Metropolis and Feng Ling of the Wastes shall be each the other’s, openly, in both their realms and in yours.* *Feng Ling reaches the bottom and frowns.* “There’s a line for the price. It’s empty.” “None,” *says Feng Zhi.* “Then it’s not a contract, Highness. It’s a gift.” *She pushes it back across the table.* “And I don’t take gifts.”`,
      `*What follows is a negotiation, and the hardest the Princess has ever sat.* *Feng Ling offers a legion. Refused. A year of the salt road’s tolls. Refused. Her sabre, laid across the table with a clang. Refused, and moved off the paper with two fingers.* “You cannot pay me, banner-lord,” *says Feng Zhi.* “I tried to price you. For a month. I had figures from the auction, your scale, your legions’ pay, the silver you send your widows. There is no number. That is not flattery. It is an audit.” *Feng Ling stares at her.* *Then she holds out her scarred hand for the brush.* “Gift, then.” *She signs. It takes her a while. The strokes come out crooked and fierce, one heart upside down, exactly as she writes everything she means.* *The Princess sets her seal beside it without a glance at the spelling.* “Once, someone wrote my name into a contract without asking me,” *she says.* “I am asking.” *She holds out the brush to you, and you sign below them both as witness, and far below in the harbour the bell rings the sun down.*`,
      `*By the time the lamps are lit the three of you are on the chaise, heaped with cushions, the harbour lanterns just catching below.* *The jade silk has given way to emerald lace and gold, the jade-and-gold pins still in the Princess’s twin buns; the War-Queen has kept nothing of her armour but the crown, and the dark red lace under her robe is her own buying, as everything she wears is.* *Feng Zhi draws the phoenix pin from her hair and turns it in her fingers.* “My mother’s. In twenty years at court she asked for one thing: a window that faced the sea. They gave her one that faced the laundry wall.” *Feng Ling watches the harbour lanterns catch, one by one, before she answers.* “Ma wanted a door that locked from the inside,” *she says.* “That’s all. A door.” *A snort, not steady.* “Two Fengs. Two mothers who wanted something small for us.”`,
      `*The Princess lays the pin in your palm and closes your fingers over it, so that her hands are free.* “Then we shall want something large,” *she says.* *Feng Ling looks past her at the contract on the table: three names, one of them crooked, and an empty line.* “Price is still empty,” *she says roughly.* “I’ll pay something anyway.” *She leans over the Princess on the chaise, one hand braced on your chest to do it, and kisses the Princess of the Jade Metropolis with the whole of the sunset on them both.* *It is not a careful kiss. It is a war-queen’s, and Feng Zhi meets it like a woman who has waited eight years for something she need not test.* *Her hand finds yours among the cushions and grips it.* *When they part, the Princess laughs, small and astonished, and says ‘I’ three times in one breath, and does not count them.*`,
    ],
    ask: `“Right, banner-lord. Parley law gives the witness his terms, and you signed. So name your price, and make it a real one.”`,
    answers: [
      {
        label: "“Nothing. A witness takes no fee.”",
        tone: "righteous",
        warms: "fengling",
        reply: `“Nothing.” *Feng Ling throws up her hands.* “Gods. Not one soul in this whole city wants paying.” “Stewardess Ling does,” *observes the Princess,* “twice a month, on time.” *The War-Queen laughs flat on her back on the chaise, and drags you down beside her by the collar.* “Fine. Nothing.” *She says it carefully, the way she copies a name into her ledger, as if the strokes might come out wrong.* “I’ll hold you to it. Nothing, every winter, till we’re old. I’ll be listening for the bill.” *Feng Zhi lays her head on your shoulder.* “There will not be one,” *she says.* “I have audited him too.”`,
      },
      {
        label: "“Every sunset here. Both of you.”",
        tone: "demon",
        warms: "fengzhi",
        reply: `“Greedy,” *says Feng Ling, delighted.* “Approved,” *says the Princess at once.* “Stewardess Ling shall put it in the schedule, before the guilds.” “Every sunset? I’ve a realm to run, Highness. Twelve banners. A wyrm.” “Then you will run it from here at sunset. Your banners can learn Our signal lamps; your wyrm can be told by letter.” *Feng Ling opens her mouth, shuts it, and looks at you.* “She’s going to win this, isn’t she.” *You tell her she is.* “Fine.” *She leans down and kisses the Princess again, very thoroughly, on terms.* “Sealed. Same time tomorrow.”`,
      },
      {
        label: "“A place on this chaise. That’s all.”",
        tone: "neutral",
        reply: `*The Princess considers it, head tilted, the way she considers an opening.* “The middle,” *she decides.* “Between Us. Where the wind off the harbour cannot reach you.” “Where we can both reach him,” *says Feng Ling.* “Smart.” *They arrange you there with the efficiency of two women who have run a war and a city, and lie down on either side, and for a while nobody says anything at all.* *Below, the golden pagodas go dark one by one, and the lanterns come up along the canal.* “Cheapest terms I ever signed,” *Feng Ling murmurs at last.* “Best, too.”`,
      },
    ],
    close: `*The sun goes down into the harbour and the city lights itself lantern by lantern, until the spire stands over a sea of small gold fires.* *In the morning the Princess carries the contract down to the court of contracts on the quay herself and has it hung where the whole city can read it: three names, one of them crooked, and no price.* *The clerks have orders that it is never to be corrected.*`,
  },
];
