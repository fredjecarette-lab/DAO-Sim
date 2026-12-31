import type { TableWords } from "./types";

// Matron Xuan Ji across a table: she never hurries, pours tea at exactly the wrong moment for you, lets you have the small
// games and denies it to your face, and is quietly ruthless at the end. Her paper cranes fly in circles.
export const TABLE_XUANJI: TableWords = {
  id: "xuanji",
  love: ["tiles", "draughts"],
  poor: "crane",
  pick: {
    tiles: `Mm. My favourite. It’s only weeding, young man. One looks for what is ready to come up.`,
    four: `Four in a row. The spring orphans play this for dumplings. I’ve been beaten by a six-year-old.`,
    draughts: `Good. A game for people who know how to sit still and let somebody else make the mistake.`,
    shogi: `Prisoners who change sides and fight for you. I’ve run a kitchen like that for years.`,
    crane: `Oh dear. Mine go round in circles. My husband would have been so proud.`,
    pitch: `Arrows into a vase, sitting down, I hope. I don’t get up for less than a flood.`,
  },
  greet: {
    first: `Mm. Sit, young man. Tea first, then we’ll see what you’re made of. I should warn you that two hundred years of quarrelling farmers have taught me to wait. It’s a dreadful advantage.`,
    day: [
      `There you are. I’ve warmed your cup twice. The second time was optimism.`,
      `Mm. Sit down before somebody finds me and asks me about a drain.`,
      `Good. I’ve told Elder Lu I’m in meditation. If he comes by, look holy.`,
      `Your collar’s crooked, young man. No, leave it. I’ll enjoy it all through the game.`,
      `I’ve brought peaches, so you’ll be sticky and careless. That is the whole of my strategy.`,
    ],
    night: [
      `Mm. The kettle’s banked, the hair’s down, and nobody in the Sanctuary knows where I am. Sit close, my dear.`,
      `Late, for an old woman. Early, for a wicked one. Come and find out which of us you’ve got tonight.`,
      `I’ve only brought one cup. You may work out for yourself how that’s going to go.`,
    ],
    soon: [
      `Back already? Your cushion’s still warm, young man. So, I notice, am I.`,
      `Mm. You left, I tidied one shelf, and here you are again. I’m not complaining. The shelf was dull.`,
      `Twice in one day. The aunties will say you’re courting me. Do let them.`,
    ],
    missed: [
      `Mm. Your cup had dust in it. I washed it, and then I sat and looked at it a while. Come here.`,
      `You’ve been away long enough for me to win eleven games against myself. I was very smug about it. It didn’t help.`,
      `I wasn’t worried. I merely asked every pedlar on the road what boots they’d seen. Sit. Let me look at you.`,
    ],
    afterWin: [
      `The man who beat me last time. I’ve told everyone I let you. Nobody asked, which was suspicious of them.`,
      `Mm. I’ve been over that last game while I weeded. I found my mistake. It was looking at you.`,
      `Come to gloat? Good. Pour first. A gentleman gloats with both hands full.`,
    ],
    afterLoss: [
      `No long face. You lost to patience, and it’s beaten better men. I’ve buried some of them.`,
      `Mm. You came back. Song Ji lost to me once and didn’t visit for nine years. It was lovely.`,
      `I saved you the best peach, for the wound. Now sit, and I’ll make you another.`,
    ],
  },
  checkIn: {
    ask: [
      `Before we begin. How are you, young man? Not the answer you give envoys. The other one.`,
      `Mm. You’re holding your cup like a man carrying something else. How was today?`,
      `Tell me how you’ve been. I’ve heard ‘fine’ from people with a snake in their boot.`,
    ],
    moods: {
      good: {
        say: `Good. Truly good.`,
        back: `Mm. There it is; it goes all the way up to the eyes. Don’t explain it, you’ll only wear it out. Drink your tea while it’s still a good day.`,
        later: `Last time you sat down happy. I’ve been warming my hands on it ever since. Any left?`,
      },
      tired: {
        say: `Tired, down to the bones.`,
        back: `Then take your boots off. No, off. Feet on my cushion, and I’ll move for both of us until you remember you have hands. Nobody in this valley needs you for an hour.`,
        later: `Did you sleep, after last time? Mm. I can count those shadows from here. Boots off again, then.`,
      },
      rough: {
        say: `It’s been a rough one.`,
        back: `*She turns your cup so the warm side meets your palm.* You needn’t tell me what it was. You needn’t be interesting, either. Sit by me and be as poor company as you like. I’ve all evening.`,
        later: `You came to me heavy last time, young man. I didn’t ask then. I’m asking now, gently: is it any lighter?`,
      },
      missed: {
        say: `I missed you, mostly.`,
        back: `Mm. *She pours, and the tea goes neatly past the cup.* Two hundred years I’ve not spilled a drop. Don’t you dare look pleased. Say it again when I’ve put the kettle down.`,
        later: `You told me you’d missed me. I’ve been carrying it about in my sleeve like a warm egg.`,
      },
    },
  },
  quips: {
    yours: [
      `Mm. That was unkind. Do it again.`,
      `Oh, very good. I’ll pretend I saw it coming.`,
      `Who taught you that? I should like a word with them.`,
      `Young man. I was being nice to you.`,
      `Well, now my tea’s gone cold with admiration.`,
      `Elder Lu would have wept. I’m only sulking.`,
    ],
    hers: [
      `There. Drink something, it helps.`,
      `Mm. I’ve been waiting for that since the kettle boiled.`,
      `Did that hurt? I tried to do it gently.`,
      `You left the gate open, my dear. In walked the goat.`,
      `That one I learned from two farmers and a stolen pig.`,
      `Oh, I am sorry. No. No, I’m not.`,
    ],
    think: [
      `Take your time. I’ve budgeted another two hundred years.`,
      `You bite your lip when you’re lost. I’ve told nobody.`,
      `Mm? No, I wasn’t humming. I never hum.`,
      `Your tea, young man. It’s trying to help.`,
      `If I look asleep, that’s part of it.`,
      `Such nice hands. Such reckless ideas.`,
    ],
    ahead: [
      `I could stop now, and we’d both remember it fondly.`,
      `Have a peach. You look like a man who needs one.`,
      `Mm. The spring orphans last about this long.`,
      `Shall I turn my back a moment, dear?`,
    ],
    behind: [
      `I’m not losing. I’m steeping.`,
      `More tea? No? It was worth a try.`,
      `Mm. I may have to begin paying attention.`,
      `You might have the grace to look sorry.`,
    ],
    night: [
      `My shawl’s slipped. How dreadful. Your move.`,
      `That’s my foot. Yes. I know where it is.`,
      `You’ve stopped looking at the game, my dear. So have I.`,
      `I’m too old for this. Don’t you dare stop.`,
      `Win quickly or lose quickly. I don’t mind which.`,
      `Mm. Say ‘young man’ again? Come closer, then.`,
    ],
  },
  lost: [
    `Mm. You’ve won. I didn’t let you, before you ask. *She considers.* I only let you a little.`,
    `Well. Beaten at my own table with my own tea in you. Ask me something, young man, before my pride wakes up.`,
    `That was beautifully done. I’m going to be unbearable to Elder Lu about it all morning.`,
    `Very good. I sat waiting for your mistake, and you very rudely never brought one.`,
  ],
  won: [
    `Mm. There we are. Finish your tea. It takes the edge off, I’m told. I wouldn’t know.`,
    `Mine, I think. You played well for a man who kept looking at my hands.`,
    `Don’t sigh so. You’ve made an old woman very happy, and it only cost you your dignity.`,
    `I win. In the villages the loser washes the cups. I’ll dry, because I like you.`,
  ],
  draw: [
    `Neither of us. Good. In my pavilion that means both sides go home and nobody sets fire to a barn.`,
    `A tie. Mm. I’ve married on less certain ground than that.`,
  ],
  talks: [
    {
      id: "xuanji_leaves",
      line: `The village girls bring me their tea leaves to read before a betrothal. Two hundred years I’ve been doing it. Shall I tell you a terrible thing? I can’t read leaves. I look at the young man’s shoes.`,
      replies: [
        {
          say: `And what do my shoes say?`,
          back: `That you walk a long way before you tell anyone you’re leaving. And that somebody ought to see to that left heel. Mm. I’d say yes to them, if I were a foolish girl.`,
          later: `You’ve had the left heel mended. I look at shoes, remember. I’m absurdly touched.`,
        },
        {
          say: `You fraud. Two hundred years!`,
          back: `Two hundred years, and only three bad marriages. One of those was a man in borrowed boots. I’ve checked for blisters ever since.`,
        },
        {
          say: `They trust you. That’s the reading.`,
          back: `Mm. *She looks into her own cup.* They only want someone to say it’ll be all right, out loud. I suppose I can read that much. You’re rather good at this yourself.`,
        },
      ],
    },
    {
      id: "xuanji_goose",
      line: `Magistrate bit an envoy this morning. Magistrate is a goose. He came to the Spring Gate with a duck-seller, resigned, and has guarded the path since. I’ve apologised to eleven sects on his behalf.`,
      replies: [
        {
          say: `Give the goose a salary.`,
          back: `He has one. Barley, and the seat by the kitchen stove. The last gate-warden asked for the same terms and I had to tell him he hadn’t the presence.`,
        },
        {
          say: `Did the envoy deserve it?`,
          back: `Thoroughly. He called me ‘dear lady’. I was reaching for something clever to say, and Magistrate simply got there first. Mm. I’ve much to learn from him.`,
          later: `Magistrate sends his regards. He bit a tax assessor for me yesterday, and I thought of you.`,
        },
        {
          say: `He’s never bitten me.`,
          back: `No. He walked round you twice and sat on your foot. I’ve known that goose nine years, young man, and he has never once sat on mine. I was a little jealous. Of which of you, I won’t say.`,
        },
      ],
    },
    {
      id: "xuanji_novel",
      line: `Shen Lian lends me novels. Dreadful ones. In this one a sword hermit has been trapped in a cave with a widow for four chapters, and all he’s done is dry her sleeve. I was awake until the third bell.`,
      replies: [
        {
          say: `Was it a good sleeve?`,
          back: `It was an extraordinary sleeve. He wrung it out ‘with trembling reverence’. Mm. I’ve wrung out a great deal of laundry in my life and never once trembled. I feel I’ve been doing it wrong.`,
          later: `They’re out of the cave. You’ll want to know. He has now carried her across a stream that comes up to her ankle.`,
        },
        {
          say: `The Matron reads that?`,
          back: `Inside the cover of ‘On the Proper Drainage of Terraces’. If Elder Lu asks, drainage is why I was crying.`,
        },
        {
          say: `Read me the next chapter.`,
          back: `Aloud? *Her ears go faintly pink.* Mm. I’d have to do the hermit’s voice. I do have a voice for him. Nobody has ever heard it. Win this one, and we’ll see.`,
        },
      ],
    },
    {
      id: "xuanji_apology",
      line: `A man walked two days to apologise to me today. Forty years ago he stole a ladle from my kitchen. I’d never noticed. He’d carried it about all that time, young man. He’d been afraid to use it.`,
      replies: [
        {
          say: `What did you do with it?`,
          back: `I filled it with soup and handed it back. He stood there and drank it out of a stolen ladle, crying into his beard. Mm. I’ve given that ladle to him now. Properly, with a ribbon.`,
        },
        {
          say: `I carry a few ladles myself.`,
          back: `I know. One can hear you clanking. *She nudges your cup nearer.* You needn’t show me. Only, when you’re ready to put one down, my kitchen has a very long shelf.`,
          later: `I cleared a space on that shelf, since we last sat. For ladles. No hurry at all.`,
        },
        {
          say: `Forty years, over a ladle?`,
          back: `It’s never over the ladle. Most of my court is people arguing about a wall when they mean ‘you didn’t come to my mother’s funeral’. Mm. Eat something. You’ve gone thoughtful.`,
        },
      ],
    },
    {
      id: "xuanji_smell",
      line: `Somebody in your halls wears osmanthus hair oil. I shan’t ask who. Song Ji wore it the day he came to tell me I wasn’t good enough, and I’ve felt looked down on by that flower for a hundred and forty years.`,
      replies: [
        {
          say: `I’ll have it banned.`,
          back: `Mm. A decree against a flower. You’d do it, too, and they’d say the villain of Cloudpeak has gone to war with the shrubbery. No, let it bloom. I’ll sit upwind and be gracious.`,
        },
        {
          say: `What do you like, then?`,
          back: `Wet slate. Mint on the fingers. Bread, from outside the door. And whatever it is you smell of when you’ve come straight here without washing the road off. I’ve said too much. Move something.`,
          later: `You’ve come straight from the road again. *She breathes in, quite openly.* I’m not complaining, young man.`,
        },
      ],
    },
    {
      id: "xuanji_no",
      line: `I told someone no today. A cousin of a cousin, who wanted a spring for his bath house. I said it plainly, just the one word. Then I went into the pantry and stood with the onions until my heart slowed down.`,
      replies: [
        {
          say: `I’m proud of you.`,
          back: `*She looks at the tea, not at you.* Mm. Nobody’s said that to me since I learned to scrub a kettle properly. Say it a little less kindly, young man, or I’ll be back among the onions.`,
          later: `I said no again. Twice in one week. I didn’t need the onions. I only looked in on them, to tell them.`,
        },
        {
          say: `Say no to me. Practise.`,
          back: `No. *A pause.* No, I won’t pass the peaches. No, you may not have that one back. Oh, I like this. You may have started something you’ll regret.`,
        },
        {
          say: `Were the onions supportive?`,
          back: `Very. An onion never says ‘but we’ve always been able to count on you, Matron’. I’ve been thinking of making one an elder.`,
        },
      ],
    },
    {
      id: "xuanji_hum",
      line: `Xiu Yin has told me I hum when I’m winning. A hundred years I’ve sat across from people who knew exactly when to be frightened, and not one of them had the decency to mention it.`,
      replies: [
        {
          say: `I noticed the first day.`,
          back: `And you said nothing. *Her eyes narrow, delighted.* You’ve been playing the tune and not me. Oh, that’s wicked. I’d no idea you were wicked in the small things as well.`,
          later: `I’ve been practising not humming. I did a whole morning. The gardeners thought someone had died.`,
        },
        {
          say: `Please don’t ever stop.`,
          back: `Mm. It costs me three games in ten, by Xiu Yin’s sums. *She hums one note, on purpose, looking at you.* There. Consider it a gift.`,
        },
        {
          say: `Then hum and mislead me.`,
          back: `Hum when I’m losing? At my age, a whole new vice. I’ll need to rehearse in front of the kettle. She’s very discreet.`,
        },
      ],
    },
    {
      id: "xuanji_knees",
      line: `When it’s going to rain my left knee tells me a day before Elder Lu’s instruments do. He’s asked, very respectfully, whether he might hang a chart beside it.`,
      replies: [
        {
          say: `Give me the knee.`,
          back: `*She does, after a moment, with great dignity.* Mm. Lower. There. Oh, that’s… You’ve warm hands for a villain. If you stop to make your move, I’ll forfeit out of spite.`,
          later: `The knee’s been asking after you. It says rain, and it says you were better company than the liniment.`,
        },
        {
          say: `Post it on the pavilion door.`,
          back: `‘Knee: fair to grumbling.’ Mm. The farmers would plant by it. They already plant by how I pour. I once sneezed, and they brought the barley in early.`,
        },
      ],
    },
    {
      id: "xuanji_oldmaid",
      night: true,
      line: `Do you know how long it is since anyone saw me with my hair down and sat there arguing with me over a game? I ought to feel old. Mm. I feel about thirty, and up to no good.`,
      replies: [
        {
          say: `What sort of no good?`,
          back: `*She draws the last pin and lays it beside your cup.* The unhurried sort, my dear. I’d tell you the end, but I’ve always thought it rude to spoil a story for someone who’s about to be in it.`,
          later: `You still have my hairpin, my dear. I noticed. I’ve been wearing it loose in protest, and nobody’s complained but Elder Lu.`,
        },
        {
          say: `Stay up with me, then. All night.`,
          back: `And who opens the springs? *She thinks about it, properly.* They’re springs. They’ve managed being wet without me before. Mm. Listen to me. You’ve corrupted a public servant.`,
        },
      ],
    },
    {
      id: "xuanji_coldfeet",
      night: true,
      line: `I’ve a confession, since it’s dark. I don’t take the blankets in my sleep, whatever you’ve been thinking. I’m quite awake. I do it so you’ll come and get them.`,
      replies: [
        {
          say: `I knew. I came anyway.`,
          back: `Mm. *A low, pleased laugh.* Two grown people, lying there in the dark, each pretending to be asleep and robbed. We really are ridiculous. Don’t let’s ever fix it.`,
          later: `I’ve bought a much smaller blanket. I thought you should know the campaign is entering a new stage.`,
        },
        {
          say: `Next time, only ask.`,
          back: `Ask. Out loud. ‘Come here, I want you nearer.’ *She tries it again, slower, looking at you.* Come here. I want you nearer. Mm. You’re right. That’s far quicker.`,
        },
      ],
    },
    {
      id: "xuanji_bath",
      night: true,
      line: `Shen Lian sent me a parcel. I opened it in front of two elders and shut it again very quickly. It’s green, there’s almost none of it, and it does up at the side. I’m wearing it. Your move.`,
      replies: [
        {
          say: `What were the elders told?`,
          back: `Bandages. *She sips.* They were most concerned. One of them asked where the injury was. I said it would be looked at this evening, by an expert.`,
        },
        {
          say: `I’ve forgotten the rules entirely.`,
          back: `Have you? Poor man. They’re very simple. You sit there, being tormented, and I sit here, taking my time. Mm. I believe I’m winning.`,
          later: `Another parcel came. Red, this time. I’m saying nothing further, except that you ought to eat a proper supper.`,
        },
        {
          say: `Undo the side. Slowly.`,
          back: `Mm. *She finds the first tie without looking, and stops with it wound round her finger.* One. There are four. I’ve waited out droughts, my dear. Let’s see how you do.`,
        },
      ],
    },
    {
      id: "xuanji_quiet",
      night: true,
      line: `I used to dread this hour. The petitioners gone, the kettle ticking as it cools. I’d find a shelf to dust. And now I hear the last bell go and I hurry. At my age, on those stairs.`,
      replies: [
        {
          say: `Don’t hurry. I’ll be here.`,
          back: `*She is quiet for a breath, and then her hand comes across and stays.* Mm. I believe you, you know. I hadn’t expected to do that again. It’s very comfortable. Like a chair one had put away.`,
          later: `I walked down, tonight. One step at a time, like a sensible woman. You were here. I was only a little smug.`,
        },
        {
          say: `I hurry too, you know.`,
          back: `I know you do. I hear you take the last six steps in two, and then stop outside the door and breathe, so I’ll think you strolled. I’ve never told you. I do so enjoy it.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "xuanji_ask_game",
      title: `Your first game`,
      text: `Seeds. My father sold herbs, and every evening he’d tip out a jar and we’d sort it by lamplight, him from one side and me from the other. Whoever reached the middle first got to flick a poppy seed at the other one’s nose. Mm. He cheated. He’d put his thumb over a whole heap and look at the ceiling. I was grown and gone before I understood that he’d been doing it so slowly on purpose. I still sort seeds that way. From one side. I always leave the other half for a while.`,
    },
    {
      id: "xuanji_ask_afraid",
      title: `Something you’re afraid of`,
      text: `Ladders. *She says it with great dignity.* I’ve faced down a tribunal in my slippers, and I can’t go up four rungs without my eyes shut. There’s a jar on the top shelf of my pantry that’s been there since before Xiu Yin was born. I don’t know what’s in it. Elder Lu offered to fetch it down once, and I told him it was sacred. So now he bows to it. The whole kitchen does. Mm. You’re tall, young man. No. Leave it. I’ve grown rather fond of the ceremony.`,
    },
    {
      id: "xuanji_ask_beard",
      title: `The worst Pill Conference`,
      text: `Ah. The year of the beards. An elder of Azure Peak, who shall be nameless, though it was Elder Kong, brought a pill for eternal youth and tested it on the whole front row. Nobody grew younger. But by supper forty of the most righteous beards in the Nine Provinces had gone bright green, and they stayed green till the next spring. They passed a resolution never to speak of it. I’ve a small box in my dresser, young man, with a snip of Elder Kong’s in it. For emergencies.`,
    },
    {
      id: "xuanji_ask_proud",
      title: `What you’re secretly proud of`,
      text: `Not the springs. Everyone expects me to say the springs. *She looks at her hands.* There was a boy, sixty years back, who wouldn’t speak. Burned village, no name. I didn’t coax him. I gave him the cups to dry every evening and complained to him about everybody. Eight months. Then one night I called the headman a fool, and a little voice said, ‘He’s worse than a fool, he’s left-handed.’ Mm. I laughed till I had to sit down. He’s a singer now. I’ve no idea what he had against left hands.`,
    },
    {
      id: "xuanji_ask_life",
      title: `If you’d never found the springs`,
      text: `I’d have a stall. A bad one, at a crossroads, with a striped awning. Mint tea, a cat, and an opinion on everybody’s marriage. I think of it when the petitions are long. I’ve worked out where the stove goes. Mm. I’d be dead, of course, a hundred and fifty years ago, with a great many grandchildren and no teeth. *She smiles into her cup.* I don’t want it. I only like to visit. One should always keep one life one didn’t lead, to go and sit in when it rains.`,
    },
    {
      id: "xuanji_ask_songheng",
      title: `Did Song Heng play?`,
      text: `Appallingly. He’d get interested in the pattern and forget there was somebody else in it. I’d win, and he’d say ‘but look how pretty it is’, and it was. *She turns her cup a quarter round.* I’ll tell you what I’ve told nobody. After he was gone I went on setting out his side. I’d lose for him. Badly, so it would be like him. Mm. I stopped the week you first sat down there. I didn’t decide to. I simply noticed the chair was in use.`,
    },
    {
      id: "xuanji_ask_lie",
      title: `The biggest lie you’ve told`,
      text: `That the water tells me things. Water never keeps a secret from me, I say, and I look wise, and people go white and confess. Mm. Some of it’s true. I can taste copper, and lye, and a dead sheep upstream. But the rest is that the washerwomen talk at the third runnel, and it carries right up to my window. I’ve run this valley for two hundred years on laundry gossip. If they ever change to a different runnel, young man, I shall be an ordinary woman within a week.`,
    },
    {
      id: "xuanji_ask_firstthought",
      title: `What you first thought of me`,
      text: `That you were going to be trouble, and that you hadn’t eaten. *She counts them off, unhurried.* You sat down as if you’d sat at a great many tables and left most of them in a hurry. You looked at the door, then the window, then the cup. Most men look at me. I was a little offended. Then you said thank you to the girl who took your cloak, by her name, and you’d heard it once, across a room. Mm. I went and put my better earrings on. You didn’t notice those either.`,
    },
    {
      id: "xuanji_ask_xiuyin",
      title: `A secret about Xiu Yin`,
      text: `She’d never forgive me. *She leans in at once.* When she was nine she decided the frogs in the lower pond were out of tune. Not loud, you understand. Out of tune. She sat on the bank for eleven nights with a bamboo pipe, giving them the note. She was so stern with them. Mm. And on the twelfth night, I promise you, every one of those frogs came in together. Song Heng fell off the jetty. She’s been a formation scholar ever since, and she thinks nobody remembers why.`,
    },
    {
      id: "xuanji_ask_n_first",
      title: `When you first wanted me`,
      night: true,
      text: `Mm. You think it was something grand. It was a splinter. You’d been mending my gate, badly, and you sat down on the step with your sleeve pushed up and your tongue between your teeth, digging at your own thumb with a sewing needle. All that power, and swearing at a splinter. *She takes that same thumb, and turns it over in the lamplight.* I had to go in and count the cups. Three hundred and six. I counted them twice, my dear. It didn’t help at all.`,
    },
    {
      id: "xuanji_ask_n_like",
      title: `What you like best`,
      night: true,
      text: `At my age one ought to say conversation. *Her foot finds yours, bare and quite deliberate.* I like it when you’re in the middle of a sentence and I take my shawl off, and you lose the sentence. I like watching it go. You’re so clever, my dear, all day long, for everyone, and I can put it out like a candle with one shoulder. Mm. And afterwards I like being asked if I want water. Nobody ever tells the young ones that. It’s the water that ruins you.`,
    },
    {
      id: "xuanji_ask_n_sleep",
      title: `What I say in my sleep`,
      night: true,
      text: `So you know that you do. *She doesn’t tease, for once.* Names, sometimes. I don’t ask whose. I lie there and I say them back to you, very quietly, one at a time, the way the gardeners do at dawn, and your breathing slows. Mm. Once you said ‘too hot’, quite crossly, and I spent a whole night wondering what you’d dreamed, and in the morning it turned out I’d been lying on your arm. *She fits herself against that arm.* You could have woken me. I’m glad you didn’t.`,
    },
  ],
  hers: [
    {
      id: "xuanji_hers_needed",
      line: `My question, then. When did somebody last do something for you that you hadn’t already arranged yourself?`,
      replies: [
        {
          say: `You poured my tea just now.`,
          back: `Mm. That’s a very quick answer, and a very small cup. I’ll take it as a complaint. From now on I intend to do one thing a day you didn’t plan for. Look out.`,
          later: `Your cloak’s been mended. You hadn’t noticed it was torn. That’s today’s. Say nothing, just win or lose nicely.`,
        },
        {
          say: `I’d have to think about it.`,
          back: `I thought you might. *She waits, and doesn’t fill the silence for you.* Never mind the thinking. Hold out your hand. There, a peach, already sliced. Now it’s today.`,
        },
        {
          say: `I don’t make it easy.`,
          back: `No. You’re like a man standing in a doorway with his arms full, saying he can manage. I was one of those for two hundred years. The trick, young man, is to drop something.`,
        },
      ],
    },
    {
      id: "xuanji_hers_food",
      line: `If you could have one meal put in front of you, tonight, exactly as you remember it. What is it, and who cooked?`,
      replies: [
        {
          say: `Plain noodles. Someone I miss.`,
          back: `*She doesn’t ask who.* Broth, or dry? Spring onion on top, or underneath? Mm. I’ll burn it, you understand. But I’d like to know what I’m aiming at.`,
          later: `I tried your noodles. The pot’s ruined and Xiu Yin has forbidden me the stove. It smelled right for nearly a minute.`,
        },
        {
          say: `Your soup. The one soup.`,
          back: `Flatterer. *And she is pleased to the tips of her ears.* You’ve had it twice, and once you were feverish. Mm. I’ll put a pot on. You’ll eat it well, this time, and I’ll watch your face for lies.`,
        },
      ],
    },
    {
      id: "xuanji_hers_age",
      line: `I’m not asking your age. I’m asking what you miss that nobody makes any more. It comes to the same thing, but it’s politer.`,
      replies: [
        {
          say: `A song nobody sings now.`,
          back: `Mm. I’ve two of those. If you’ll hum me yours, I’ll hum you mine, and then there’ll be two people who know each of them. It’s not much. It’s how one keeps a seed alive.`,
          later: `I’ve had your song in my head since you were last here. I got the third turn wrong all morning, and the kettle didn’t mind.`,
        },
        {
          say: `That’s a trap, Matron.`,
          back: `A very comfortable one, with cushions. *She refills your cup, unrepentant.* I’ve had a patriarch fall into that and tell me the year of his first tooth. You’re no fun at all. I adore it.`,
        },
      ],
    },
    {
      id: "xuanji_hers_quarrel",
      line: `What do you do when you’re angry with someone you love? I want to know what I’m in for.`,
      replies: [
        {
          say: `I go quiet. Too quiet.`,
          back: `Mm. I thought so. Then here’s our law. You may be quiet for one pot of tea. When the pot’s empty, you say one true sentence, however rude. I’ll do the same. I pour a small pot.`,
          later: `I’ve bought the pot, for our quarrels. It holds two cups. I’m rather looking forward to the first one.`,
        },
        {
          say: `I fix something. Anything.`,
          back: `Oh, one of those. Song Heng built an entire pergola over a remark about his mother. *She smiles.* I’ll leave a few hinges loose about the place, my dear, so you’ll always have somewhere to go.`,
        },
        {
          say: `I’ve never been angry with you.`,
          back: `Give it time. I rearrange other people’s cupboards. I’m told it’s unforgivable. Mm. But that was prettily said, and I’ve put it by for the day you find your brushes in the pantry.`,
        },
      ],
    },
    {
      id: "xuanji_hers_noone",
      line: `Tell me something you’re bad at. Not charmingly bad. Bad, the kind you hope nobody’s watching.`,
      replies: [
        {
          say: `Resting. I’m hopeless at it.`,
          back: `Mm. I’ve seen. You lie down like a man guarding the bed. We’ll begin small. After this game you’ll sit for a hundred breaths and be of no use to anyone. I’ll count. I’m very strict.`,
          later: `You managed sixty breaths last time, before you got up to straighten a scroll. Shall we try for seventy?`,
        },
        {
          say: `Being thanked. I never know where to look.`,
          back: `At their left ear. It looks like modesty, and you needn’t meet their eyes. Two hundred years of banquets, young man. Now. Thank you, for coming to see me. Left ear. There. Not so bad.`,
        },
        {
          say: `Singing. Dogs leave the room.`,
          back: `Mm. Magistrate sings too. We could shut you both in the bell tower at festivals and raise a fortune from people paying for it to stop. *She pats your hand.* I should like to hear it once.`,
        },
      ],
    },
    {
      id: "xuanji_hers_n_keep",
      night: true,
      line: `Here’s mine, and I’ll have the truth, since you’ve no shirt to hide behind. What was the moment you thought: oh, this one, I’m keeping?`,
      replies: [
        {
          say: `When you laughed at yourself.`,
          back: `*Very softly:* I’d no idea anyone was watching for that. All those years of standing up straight, and it was the laughing. Come here, my dear. I’m going to be sentimental, and I’d like to do it against your neck.`,
          later: `I laughed at myself in court today, right out loud. Then I thought of what you’d said, and had to pretend to cough.`,
        },
        {
          say: `The first time you were cross.`,
          back: `Over the wet boots on my clean mat. *She laughs, low.* I was magnificent. You stood there dripping, and grinned. I should have known then. One doesn’t shout at guests. One shouts at family.`,
        },
        {
          say: `I haven’t decided. Persuade me.`,
          back: `Oh, you wicked man. *She gets up, takes the lamp away from the game and sets it by the bed instead.* Mm. I’ve all night, and a hundred and forty years of marriage to draw on. Sit still.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "xuanji_wish_hat",
      title: `A third hat`,
      text: `I lost two hats when I was a wandering swordswoman. One in a river, one to a mule. I still look at them, in markets. The wide ones, black straw, with the veil. *She rearranges a cup that was straight.* Ridiculous. Where would the Matron of the Springs wear such a thing? To the drains? Mm. I tried one on once, and the shopkeeper bowed so low I put it back.`,
      gift: `Buy the hat`,
      granted: `*She lifts the lid of the box, and for once in her life Matron Xuan Ji has nothing dry to say.* *Wide black straw, a rim a storm could break on, a veil fine as smoke.* *She looks at the door, and puts the hat on.* “Mm.” *It comes down over her eyes. She tips it back with one finger, as somebody did two hundred years ago on a goat track, and squares her shoulders.* “Stand aside, young man,” *she says, in quite another voice.* “I’m looking for the bandit Nine-Toed Wu.” *Then she laughs until she has to hold on to you, hat and all.* *She wears it to inspect the drains next morning. Nobody dares to ask. By the week’s end four aunties have ordered one.*`,
    },
    {
      id: "xuanji_wish_volume",
      title: `The last volume`,
      text: `You remember my hermit, and the widow’s sleeve? ‘The Cave of Autumn Rain.’ Eleven volumes. Shen Lian had ten. *She lowers her voice.* Volume ten ends with him outside her door, his hand raised to knock. That was thirty years ago, young man. The printer’s shop burned. I’ve asked pedlars, very casually, for a book on drainage with a man on the cover. I’m two hundred and thirty years old, and I’d like to know if he knocked.`,
      gift: `Find volume eleven`,
      granted: `*It took a bookseller, his grandmother, and a trunk in her attic.* *The cover is stained and the hermit on it has been given a moustache by some long-dead child.* *Xuan Ji takes it in both hands. She sits down on the step just as she is, opens it at the last chapter, which she has always told Xiu Yin is a crime, and reads with her lips moving.* *The kettle boils, and she lets it.* “He didn’t knock,” *she says at last, thickly.* “She opened it first. She’d been standing on the other side the whole time.” *She shuts the book and holds it against her.* “Thirty years, that poor fool with his hand up. Mm. Sit here. I’m going back to volume one, and I’m doing the voices.”`,
    },
    {
      id: "xuanji_wish_earth",
      title: `A sack of red earth`,
      text: `The dry hills, where I was born, have red earth. It gets into everything. My father’s hands, the bread, the washing. When I left I beat it out of my shoes at the first bridge, so pleased to be rid of it. *She rubs her thumb and finger together, as if there were something there.* I’ve never been back. I couldn’t tell you what I’d do with a sack of dust. I’d just like to have some in the house.`,
      gift: `Send for the earth`,
      granted: `*The carter has driven eleven days with a sack of dirt, and thinks you are mad.* *Xuan Ji unties the neck of it herself and puts her hand in to the wrist, and stays like that.* *It is red as brick, fine as flour, and it smells of heat and thyme.* “There’s nothing in the world will grow in this,” *she says, and her voice isn’t quite steady.* “My father got a living out of it for forty years.” *She fills a cracked bowl, sets it on the kitchen sill in the sun, and plants nothing in it at all.* *Then she lays her palm flat on your clean robe and looks, with deep satisfaction, at the red print.* “Mm,” *she says.* “Now you’re from my village.”`,
    },
  ],
  dress: [
    `Mm. The green with the low back? I’d thought that was put away for good. Very well. You’ll have to do up the hooks.`,
    `You’ve chosen that one. In front of Elder Lu. He’ll need to sit down, poor man. So, I hope, will you.`,
    `I’m being dressed by the young man who beat me at a table. The aunties must never hear of it. I’ll tell them tomorrow.`,
  ],
  peek: {
    offer: [
      `Mm. Shen Lian took me shopping, my dear, and she wouldn’t let me buy anything sensible. Would you like to see? Tell me which, and give an old woman a minute.`,
      `You’ve earned a prize, and I’m quite out of plaques. Suppose I put something on for you? You say what. I shan’t tell you which one made Shen Lian whistle.`,
      `I’ve three in mind, and in one of them I’m wearing rather a lot. It’s the shoes. Go on, choose, before I remember that I’m respectable.`,
      `I’ve been thinking about this all evening. Truly, I lost a turn over it. What would you like to see me in, young man?`,
    ],
    after: [
      `Mm. You’ve gone very quiet. Two hundred and thirty years, and I can still stop a man mid-breath. Come back now. Eventually.`,
      `I meant to stand just so, in the doorway, my dear, and be mysterious. Then I got a cramp. You’re welcome to believe that this is the pose.`,
      `Good? I thought so too. I passed the mirror on my way out, and I thought, who’s that shameless creature, and is she free this evening? She is.`,
      `No, I’m not going to fetch a shawl. I’m perfectly warm. You’re the one who’s shivering, my dear, and I’ve never been so flattered.`,
    ],
    hints: [`The one Shen Lian dared me to buy`, `Something quite unsuitable for a matron`, `What I kept for best`, `The thing with hardly any buttons`, `Something that needs a warm room`, `You’ll see, my dear`],
  },
};
