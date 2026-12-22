import type { SeasonWriting } from "./types";

/** Fairy Yun Xi’s seasons (Azure Mist Spirit Valley). */
export const SEASONS_YUNXI: SeasonWriting = {
  id: "yunxi",
  turn: {
    winter: `*She is at the pavilion rail when the first snow comes, watching it settle on a hundred and eight frozen pools.* “Winter, Sect Master. The lotus roots sleep under the ice, and the valley grows quiet enough to hear itself breathe.” *She brushes a flake from your sleeve before it can melt.* “Mind the eleventh step on your way down. It ices first. It always has.”`,
    spring: `“The blue lotuses are budding, and every child in the valley is practising the mist-step on the terrace walls.” *Her mouth twitches.* “I raced those walls once, faster than both my brothers. I have not run in a century, Sect Master, and you will not ask me to.” *A pause.* “Not this spring, at any rate. Come and watch the race with me.”`,
    summer: `*She glances past you at the sky, then back, a little ashamed.* “Forgive me. Every summer I count the clouds. It is an old habit from a dry year, and the valley indulges it.” *She sets a cup of cold spring water in your hands.* “Drink it all, Sect Master. In Azure Mist that is how we say we are glad of someone in the heat.”`,
    autumn: `*She has lotus seeds roasting in the shell on the brazier, and the smell has climbed every terrace.* “The harvest is in. Granny Wen’s mother taught me to roast these when I was a girl, and I have roasted too many again.” *She tips a warm handful into your palm.* “Take them up your mountain, Sect Master. Autumn is for giving away what one cannot finish.”`,
  },
  outfits: {
    winter2:
      "A quilted jacket of pale azure silk with silver frog clasps over a white pleated skirt, hair braided with a lotus pin, breaking the ice on a terrace pool.",
    spring:
      "A flowing outing dress of white and pale green, layered sleeves embroidered with azure lotus buds, a lotus crown in her hands at a reed-ringed tournament ring.",
    spring2:
      "A translucent rain cape of pale teal oiled silk over a slim white robe, a paper umbrella painted with lotuses, spring rain on the hundred and eight terraces.",
    summer2:
      "A sleeveless robe of white and silver tied with an azure sash, hair pinned high, poling a narrow boat across a misted lotus pool at night by lamplight.",
    autumn:
      "Layered robes of pale jade green and white under a grey-blue wool shawl, roasting lotus seeds at a brazier on a terrace wall among red maple leaves.",
    autumn2:
      "A formal harvest robe of deep teal embroidered with silver lotus pods, a silver diadem, presiding over the lotus harvest on the top terrace beneath a full moon.",
  },
  festival: {
    title: "Lamps Past the Line",
    painting:
      "Dusk at the mouth of Azure Mist valley: a stream of small white lotus lamps floating past the ribboned Parting Thorn, where the mist ends in a clean line; Yun Xi in white and azure kneels at the water beside the Sovereign.",
    pages: [
      `*At dusk every family on the hundred and eight terraces sets a lamp in its overflow channel, and the lamps come down the hill pool by pool, a slow white stair of light.* *Yun Xi watches from the pavilion rail with her hands folded in her sleeves.* “The custom says the guardian does not walk down.” *She considers the stair, and then you.* “It says nothing at all about the mist.” *She takes your wrist. The white rises round you both like a held breath, and the terraces slide away beneath your feet, lamp after lamp, until the mist sets you down on wet stones beside the valley stream.* *Below the lowest terrace the lamps gather, and turn, and begin to drift east.*`,
      `*The valley mouth is crowded. Terrace children kneel along the bank folding lamps on frames of white reed, which they swear burn steadier, and Granny Wen presses a boiled egg into your hand without a word.* *Elder Sister Qing tastes a cup of stream water and names the terrace each passing lamp came from, to everyone’s fury.* *Yun Xi kneels and shows you how it is done: a square of paper, four reeds, a fold for each corner of the world and one for the heart.* “You are clumsy,” *she observes, and refolds your corner.* *Her mist has curled up on the bank beside her like a cat, batting at every lamp that passes.*`,
      `*Where the stream leaves the valley, the mist stops in a line so clean you could draw it with a brush, and the Parting Thorn stands on it, heavy with ribbons.* *The lamps cross without a pause. One by one they slip out of the white into the plain grey dark, and go on east, small and steady, towards a sea no one in the valley has seen.* *Yun Xi walks you to the line and stops exactly, her bare toes at the edge of the mist.* “The valley says a lamp that reaches the sea brings its wish home.” *She watches them go.* “No one has ever followed one to see. Guardians walk their guests to the line, Sect Master, and no further.” *She holds out a folded lamp, and a brush.*`,
    ],
    ask: "“Write it, and set it on the water. What does a man like you wish for, when the whole valley is listening?”",
    wishes: [
      {
        label: "That Cloudpeak never knows thirst or hunger",
        reply: `*She reads it upside down as you write, and forgets to breathe for the length of a brushstroke.* “Thirst and hunger.” *She touches the edge of the lamp, lightly.* “Most lords wish for treasure. You wished away the two things that emptied my valley once.” *She sets it on the water herself, with both hands, as if it were a full cup.* “The mist will carry that one carefully.” *A pause.* “Your mountain will never climb a stranger’s stair for grain, Sect Master. Not while I am guardian of anything.”`,
      },
      {
        label: "To see what is written, and past it",
        reply: `“Past it.” *She tilts her head, weighing the words as she weighs a petition.* “Everyone in this valley wishes to see the road ahead. You wish to see beyond the hand that drew it.” *She watches your lamp cross the line without the least hesitation.* “There is a stone on the lowest terrace with a name cut out of it. I have read that stone for a hundred years.” *Softer:* “When you see past what is written, come and tell me whose name it was.”`,
      },
      {
        label: "That one day she follows a lamp to the sea",
        reply: `*She takes the lamp from you before you can set it down, and reads it twice.* “That was impertinent.” *She holds it in her lap, the small flame steady on her knees, and looks east for a valley morning’s worth.* “I wanted the sea when I was a girl. I have not said so aloud in a hundred years. How did you know?” *At last she sets it on the water and lets it go across the line.* “It may wait for me there,” *she says.* “I have not decided.”`,
      },
    ],
    close: `*When the last lamp has crossed, she unties a small white-reed lamp from her own sleeve, unlit, and lights it from yours.* *A thread of her mist curls inside the paper and settles there, drifting gently to the side nearest you.* “For your mountain,” *she says.* “It will not go out. It is far too stubborn.” *Then she walks you to the line, and no further.*`,
    keepsake: {
      name: "Yun Xi’s White-Reed Lamp",
      desc: "A small lotus lamp on a frame of white reeds from the lower pools of Azure Mist. A thread of the valley’s mist lives inside it, and always drifts to the side nearest you.",
      icon: "A small white paper lotus lamp on a frame of pale reeds, softly glowing, a wisp of mist curled inside.",
    },
  },
  boudoir: {
    winter: [
      "An ice-blue lace bralette and high-cut briefs under a white fox fur held loosely open, one shoulder and a long leg bare, a silver anklet, curled by a glowing brazier while snow falls past the round window.",
      "An azure lace dudou worked with a white lotus, tied at neck and waist over a bare back, sheer white lace drawers and white wool stockings to the thigh, kneeling on a window seat above snowy terraces.",
    ],
    spring: [
      "A sheer white silk robe embroidered with pear blossom slipping from both shoulders over a blush-pink lace balconette and briefs, a pale green sash, on a rain-dark veranda under a blossoming pear tree.",
      "A short pale green lace slip soaked through by warm spring rain and clinging to every curve, bare legs, running barefoot along a mossy terrace wall at night, petals in her wet hair.",
    ],
    summer: [
      "A blue lace bandeau and high-cut briefs under a wrap of wet white gauze gone sheer against her skin, waist-deep among blue lotuses in a moonlit pool, her hair loose and floating on the water.",
      "A band of silver-thread lace across her breasts and low teal lace briefs under a sheer teal silk skirt slit to both hips, lying on a cool jade floor by open screens with a round fan.",
    ],
    autumn: [
      "A sheer silver-grey lace nightgown on the thinnest straps, the full harvest moon behind her showing her whole line through it, at a balcony rail with red maple leaves blowing round her bare feet.",
      "A white lace bralette and briefs edged with silver thread, a moon-pale wool shawl slipping to her elbows, kneeling at a brazier of roasting lotus seeds among fallen leaves.",
    ],
  },
  nights: {
    /* ---------------------------------------------------------------- winter: her brother’s jacket */
    winter: {
      title: "The Jacket by the Brazier",
      pages: [
        `*Snow has been falling on the valley since noon, and the hundred and eight pools lie under a skin of ice, each with its small lamp burning on the wall above it.* *Yun Xi’s chamber is warm for once. A brazier glows red on the floor, and she sits curled beside it on a heap of cushions, wrapped loosely in white fox fur, open over an ice-blue lace bralette and high-cut briefs: one bare shoulder, one long leg drawn up, a thin silver chain at her ankle catching the light of the coals.* *Her feet are tucked under the fur. She sees you look.* “Do not,” *she says.* “I know what you are thinking. The guardian of Azure Mist has cold feet. The whole valley knows. I would prefer my lord did not make a study of it.”`,
        `*On the cushion beside her lies something that does not belong in a guardian’s chamber: a man’s padded jacket of coarse blue cotton, faded almost white, patched at both elbows with different cloth.* *She sees you look at that too, and this time she does not tell you not to.* “Qiao’s.” *She draws it onto her lap over the fur.* “In the winters when I was a girl, my feet were so cold I cried in my sleep. He used to take them in his hands by the stove and swear at them until they warmed. Then he gave me this to wrap them in, and told me I owed him a jacket.” *Her thumb finds a patch.* “I have slept with my feet in it every winter for a hundred years.”`,
        `*Later she lets the fur slide from her shoulders and pads to the round window, where a cushioned seat looks down over the snow.* *She has put on a dudou of azure lace with a white lotus worked on the breast, tied at her neck and once at the small of her back, thin drawers of white lace and white wool stockings to the thigh; the cold from the glass raises gooseflesh along her bare arms.* *She kneels on the seat with the jacket folded beside her, not on her feet.* “Do you see the lamps on the walls? In winter every family lights one, so the guardian can count them from up here and know the stoves are lit.” *She touches the glass.* “A hundred and seven. I count them every night. I never reach the end without looking at the dark one.”`,
        `“Tonight I left the jacket folded.” *She says it as though confessing to a theft.* “I meant to see whether I could sleep without it. Whether a guardian of a hundred and twenty can stop needing her brother’s old coat because a man has begun to share her bed.” *Her breath fogs the glass, and she draws a small line through the fog with one finger, then rubs it out.* “I am afraid of two things, and they are opposites, which is very untidy of me. That I will put it away and forget the smell of his stove. Or that I will keep it, and you will think there is no room in my winters for you.” *She turns on the window seat to face you, knees drawn up, her cold toes on the cushion between you.*`,
      ],
      ask: "“So I will ask you, since I asked Qiao nothing and wish I had. What should I do with my brother’s jacket, now that my feet have somewhere warmer to go?”",
      answers: [
        {
          label: "Keep it, and let me share your winters",
          reply: `“Share.” *She looks at the jacket, then at you, as if the two of you had just been introduced at court and she were waiting to see whether you would get on.* “He would have insisted on inspecting you first. Then he would have taught you the proper swearing.” *She unfolds it and lays it across both your knees, and puts her bare feet into your hands beneath it.* “There. The jacket and the hands. He keeps the patches, you keep the warmth.” *Her eyes close.* “I am not crying. The brazier smokes. Tell no one, my lord, that the guardian of Azure Mist is perfectly happy.”`,
        },
        {
          label: "Claim her feet as your own jurisdiction",
          reply: `“Jurisdiction.” *She stares at you, and then laughs, startled and loud, a terrace girl’s laugh.* “Over my feet. The Sovereign of Cloudpeak claims dominion over the guardian’s toes.” *She does not, you notice, move them away; she pushes them under your robe against your stomach, quite deliberately, and watches you not flinch.* “Very well. The jacket stays folded. My feet are your territory from first frost to thaw, and you will answer for every chilblain.” *She leans back against the cold glass, smug.* “Qiao would have laughed himself sick. He always said I would end up with a man who argued like a tax clerk.”`,
        },
        {
          label: "Give it to a terrace child with cold feet",
          reply: `*She looks at you as she once watched two orphans sleep: patiently, without hurry, the jacket in her lap.* “Granny Wen’s great-granddaughter cries in her sleep every winter. Her feet, her mother says. Always her feet.” *She smooths a patch flat.* “Qiao gave it to me because it was the warmest thing he owned. He would think it shameful, a hundred years in a guardian’s cupboard while a child on the terraces froze.” *She folds it once more, neatly, and sets it by the door.* “I shall send it down with the morning mist, and tell her a loud boy wore it first.” *Then she holds out her bare feet to you, imperious.* “Which means tonight, my lord, you are all I have.”`,
        },
      ],
      close: `*She draws you down onto the window seat beneath the quilt, and the mist slips in under the door to pull the curtain across the glass, and the hundred and seven lamps go on burning without anyone counting them.* *Somewhere in the night her feet stop being cold.* *At dawn the snow has stopped, and the guardian of Azure Mist is asleep with both of them pressed to your shins, smiling as if she has won something.*`,
    },

    /* ---------------------------------------------------------------- spring: the ghost on the walls */
    spring: {
      title: "The Ghost on the Walls",
      pages: [
        `*Spring rain has been falling softly on the valley all evening, and the old pear tree by her veranda has chosen tonight to blossom, all at once, as if it had been holding its breath.* *Yun Xi sits on the veranda step beneath it in a robe of white silk so sheer the rain-light shows her through it, embroidered with pear blossom to match the petals settling on her, slipping from both shoulders over a balconette and briefs of blush-pink lace, and held at the waist by a single pale green sash.* *Her hair is down. Her bare feet are in the wet.* *Below, the terraces are dark but for their lamps, and on the walls between the pools you can just make out the chalk lines where children have marked their racing courses.* “The race is in nine days,” *she says.* “They have been practising since the thaw.”`,
        `“I won it, you know. The mist-step, round the tournament ring. I was seventeen, and I crossed every flagstone without a splash, and they put the lotus crown on my head.” *She catches a falling petal and studies it.* “I carried the dusk lamp up all hundred and eight terraces that night, and I was so proud I could not sleep. Qiao said I would be unbearable for a year. He was right.” *She lets the petal go.* “Three springs later there was no race. No one had water to spare for crowns. And when there was again, I was the guardian, and guardians sit in the judges’ seat and do not run.” *A breath.* “That is what everyone believes.”`,
        `*She rises and unknots the green sash, and the white robe slides from her shoulders onto the step.* *She steps inside and back out in a short slip of pale green lace, and in the first breath of rain it darkens and clings to her like a second skin.* “Come,” *she says, and steps off the veranda onto the terrace wall.* *She runs.* *Along the mossy top of the wall, barefoot, in the dark and the rain, her mist-step so light it barely touches the stone: down one wall and along the next, leaping the overflow channel between the ninety-fourth pool and the ninety-third, laughing aloud.* *By the time you catch her on the eighty-eighth wall she has petals in her wet hair, and she is breathless and bright as a girl.*`,
        `“Every spring,” *she confesses, still catching her breath.* “Every spring for eighty years, on rain nights, when the lamps are low and the families asleep. I race the walls down to the sixtieth terrace and back, and I never splash.” *Water runs from her hair down her throat. She does not notice.* “No one has ever caught me. Elder Sister Qing suspects. The children tell a story about a ghost girl on the walls who runs faster than the mist, and I have never corrected it.” *She looks down at you from the wall, the soaked lace clinging, her toes curled on the moss.* “You are the first person to see the guardian run since she was seventeen. I cannot decide whether I am mortified.”`,
      ],
      ask: "“So tell me, now that you have caught the ghost on the walls: do I go on being a story the children tell, or do I let the valley see her?”",
      answers: [
        {
          label: "Keep the ghost a secret, just for you",
          reply: `“Just for me.” *She tries the words and finds she likes them.* “Yes. I think the girl on the walls has earned one person who knows.” *She jumps down from the wall into your arms, soaked and unashamed, and lets you carry her back along the terrace.* “The valley may keep its serene guardian. She is restful; they deserve her.” *Her wet cheek finds your neck.* “But on rain nights in spring the ghost runs, and you will wait at the eighty-eighth wall with a dry robe. And if you ever catch me again, {name}, I shall know you have been practising.”`,
        },
        {
          label: "Race her in the tournament ring, before everyone",
          reply: `*Her eyes widen, and then she laughs so hard she has to sit down on the wall.* “In front of the whole valley? The guardian of Azure Mist, hitching up her court robes to race the Sovereign of Cloudpeak round the flagstones?” *She wipes rain and tears from her face.* “Elder Sister Qing would faint. Granny Wen would bet her eggs on me.” *Then, slowly, the laugh becomes something else.* “She would, you know. The whole valley would.” *She looks down at the dark ring among the white reeds.* “Nine days. I shall need to practise. And you will not let me win, or I shall know.”`,
        },
        {
          label: "Teach the children to run like the ghost",
          reply: `“Teach them.” *She considers it, rain dripping from her lashes, with the gravity she gives a boundary quarrel.* “The mist-step is written in eleven hundred characters no child can read. I learned it by running, not reading. So did the ghost.” *She sits down on the wall and swings her feet over the pool.* “I could leave the story as it is, and every spring take one child up onto the walls at night, and run beside her until she stops splashing.” *Her smile is slow.* “Then one day there will be a hundred ghosts on the walls, and no one will ever know which was the first.”`,
        },
      ],
      close: `*You carry her in out of the rain at last, and she leaves wet footprints and pear petals all the way to the bed, and does not scold the mist when it draws the curtains before you reach it.* *The rain falls softly until dawn.* *In the morning the chalk lines on the terrace walls have washed away and the children are drawing them again, and on the moss of the eighty-eighth wall, if anyone looked, there is the print of one small bare foot.*`,
    },

    /* ---------------------------------------------------------------- summer: the rain she waits for */
    summer: {
      title: "Counting the Clouds",
      pages: [
        `*High summer, and the heat has not broken for eleven days. Even the mist hangs low and tired over the terraces, and the frogs in the lower pools have given up singing.* *You find Yun Xi waist-deep in the lotus pool below her chamber, where the spring’s overflow gathers among the leaves, the moon white on the water.* *She bathes in a blue lace bandeau and high-cut briefs under a length of white gauze, and the water has made the gauze nothing at all: it clings sheer from her breasts to her hips and drifts around her in the dark like mist that has forgotten how to rise.* *Blue lotuses stand open around her. She is not looking at them. She is looking at the sky.*`,
        `“Eleven days,” *she says, without turning.* “Twelve tomorrow. In the drought year it was eighty-one.” *She scoops a palmful of water and lets it run back between her fingers, slowly, as if checking that it still does.* “Every summer night since, I come down here and put my hand in the water and count the spring’s breaths. It breathes once in the time it takes to drink a cup of tea. I count to a hundred. Then I go to bed.” *Her hand stays in the pool.* “It has never failed me. Not once in a hundred years. I know that perfectly well.” *Her voice is very even.* “I count anyway.”`,
        `*At last she wades out, and the gauze comes with her as far as the step, and stays there.* *In her chamber the screens stand open on every side for any breath of air, and she lies down on the jade floor, the only cool thing in the valley, in a band of silver-thread lace across her breasts, low teal lace briefs and a skirt of sheer teal silk slit to both hips.* *Her wet hair spreads out over the stone. A round fan moves slowly in her hand, and every few strokes she turns it and fans you instead.* “On the hottest nights I sleep here, on the floor, like a terrace girl,” *she says.* “Elder Sister Qing thinks I meditate.”`,
        `*She is quiet a while, watching the moon through the open screen.* “No one asked me to be guardian, you know. The valley had none. I swore at the spring the night of the last burial, a girl of twenty with grave mud on her knees, before anyone could tell me I was too young or too angry.” *The fan stops.* “And for a hundred years the rain has come. Every single summer. So I have never learned whether a guardian who swore out of grief could truly keep a valley alive, if it came to it, or whether she would only stand at the top of the stair and watch it die a second time.” *She turns her head on the stone to look at you.* “Every summer I wait for the test. It never comes. That is worse.”`,
      ],
      ask: "“So I will ask you, since you see further than I do. If the rain fails again one summer, what would you do?”",
      answers: [
        {
          label: "Carry water up every terrace beside her",
          reply: `“Carry water.” *She almost laughs.* “The Sovereign of Cloudpeak, with a yoke and two buckets, on my hundred and eight terraces.” *But she is looking at you as if you had said something enormous.* “That is what Qiao did. He carried until he could not, and gave me his share, and lied to me about it.” *Her hand finds yours on the cool stone.* “If you carry, you will drink your share, and you will not lie to me kindly. Promise that, and I will let you carry.” *She breathes out.* “And I shall not stand at the top and watch. I shall carry the other yoke.”`,
        },
        {
          label: "Split the hill, and cut her a second spring",
          reply: `*She stops fanning halfway through a stroke.* “Split the hill.” *The fan lies forgotten on her stomach.* “That is what the stele says the saint did. One stroke, so that a dying village could drink.” *She looks at you for a long, long moment, the way she looked at the blue lotuses the first year they bloomed that colour.* “You say it as if it were a chore. As if you had done it before and found it tiring.” *Then, very deliberately, she turns her face back to the moon.* “I shall not ask. Not tonight. But I think I shall sleep, every summer from now on.”`,
        },
        {
          label: "Teach the valley to keep water without her",
          reply: `“Without me.” *It stings; you see it land. Then she turns it over, and it stops stinging.* “Cisterns on every terrace. Channels that hold. A store of grain no Azure Peak can refuse, because no one will ever need to climb a stranger’s stair to beg for it.” *She sits up on the jade, wet hair down her back, already counting.* “A hundred and eight cisterns. The families would dig them; they owe me ten thousand days of labour by their own ledger, and think I do not know.” *A small, fierce smile.* “Then the test never comes, and it does not matter whether I would have passed. That is wiser than waiting for it.”`,
        },
      ],
      close: `*She lets the fan fall and draws you down beside her onto the cool stone, and for a while neither of you notices the heat.* *Near the fourth watch a wind comes up the valley, and on the wind, the smell of rain.* *It falls at dawn, soft and warm, on a hundred and eight terraces, and Yun Xi sleeps straight through it with her cheek on your chest, for the first summer in a hundred years not counting anything.*`,
    },

    /* ---------------------------------------------------------------- autumn: forty-two seeds */
    autumn: {
      title: "Forty-Two Seeds",
      pages: [
        `*The harvest moon is so large tonight that it seems to rest on the valley’s rim, and the maples on the lower terraces have gone the red of lacquer.* *Yun Xi stands at the balcony rail in a nightgown of silver-grey lace on the thinnest of straps, and the moon behind her makes very little of it: you can see the whole line of her through the lace, from her shoulders to her bare feet, where the wind has blown red leaves in round her ankles.* *On the rail beside her sits a shallow basket of lotus seeds in the shell, the last of the harvest.* “I saved these,” *she says.* “I save some every year. Help me carry them in.”`,
        `*She counts them out onto a lacquer tray by the brazier, one at a time, without hurry, and you see that she is not counting seeds.* “Ah Rou, who raced the walls with me. Old Fu from the ninetieth terrace. The swordsman who courted me for eleven years and never once said so; his name was Tao Heng, and he roasted these very badly.” *Seed after seed.* “Granny Wen’s mother, who taught me to roast them in the shell. Forty-one.” *She sets down the last.* “Every autumn I roast one for each friend I have buried since I swore to the valley, and eat them here, on the last night of the harvest. It is not grief. Only that someone ought to remember what they tasted like.”`,
        `*The silver-grey gown goes over the back of a chair; the night has turned cold, and she has put on instead what she wears beneath her court robes in autumn, a white lace bralette and briefs edged with fine silver thread, and a shawl of moon-pale wool that will not stay on her shoulders.* *She kneels by the brazier and sets the seeds in the coals with long silver tongs, turning each one as it begins to crack.* *The smell is sweet and smoky, the smell of every terrace kitchen in the valley.* *The shawl slips to her elbows. She lets it.* “There,” *she says, as the first shell splits.* “Ah Rou always ate hers before it cooled, and burned her tongue, every year for sixty years.”`,
        `*She eats them slowly, one for each name, and tells you something about each: a laugh, a quarrel, a debt never paid.* *When the tray is nearly empty she stops, her tongs over the last few seeds still in the coals.* “I set out forty-two this year,” *she says.* “I miscounted on purpose. I wanted to know how it felt to have one over.” *She turns the extra seed in the coals and does not take it out.* “You have outlived far more than forty-one. I have known that since the blue lotuses. You remember every one; I have watched a song or a sword form stop you on the stair.” *She looks up from the brazier.* “You never say their names. I think no one has ever asked.”`,
      ],
      ask: "“Give me one, my lord. One name of yours, and I will roast the last seed for it, and you will not have to eat it alone.”",
      answers: [
        {
          label: "Give her one name, and say nothing more",
          reply: `*You tell her a name, one you have not said aloud in a very long time.* *She does not ask whose it was. She repeats it once, carefully, the way she says the names of the terraces, and takes the last seed from the coals, and splits the shell with her thumbnail, and gives you half.* “There,” *she says.* “Now it is remembered in Azure Mist too.” *She eats her half, and watches you eat yours.* “It is sweeter than the others. Old seeds often are.” *Her hand rests on your knee.* “Next autumn, give me another. I have a great many autumns, my lord, and so, I think, have you.”`,
        },
        {
          label: "Name her: the serene guardian she used to be",
          reply: `*She stares at you over the tongs.* “Me.” *Then, as the meaning lands, she laughs, startled and outraged.* “You would roast a seed for the Fairy of Azure Mist. The restful one. The one who poured an excellent cup and never ran on walls.” *She takes the seed out of the coals and splits it, very deliberately.* “She was a good guardian. She was also dreadfully lonely and rather dull, and she would never have knelt by a brazier in lace with a man watching.” *She eats one half and puts the other between your lips with her fingers.* “Farewell to her, then. I find I do not miss her at all.”`,
        },
        {
          label: "Roast it for the names nobody remembers",
          reply: `*She considers that, turning the seed in the coals.* “Not one of yours. All of them.” *Her voice is low.* “The ones no one wrote down. The ones whose names were cut out, like the saint’s on my stele.” *She takes the seed out and splits it, and does not eat it. She sets both halves on the windowsill in the moonlight, where the wind can have them.* “Then every autumn there will be one seed in this valley for whoever Heaven decided should be forgotten.” *She looks at you as though she were listening for something beneath the words.* “You will tell me if any of them were yours. Not tonight. One day.”`,
        },
      ],
      close: `*The brazier sinks to embers, and the maple leaves drift in across the floor, and the moon slides slowly off the valley’s rim.* *She draws the shawl around both of you, which it is far too small for, and then gives up on the shawl entirely.* *At dawn there are forty-two split shells on the tray and frost on the balcony rail, and the guardian of Azure Mist is asleep in your arms with a single red leaf caught in her hair.*`,
    },
  },
};
