import type { TableWords } from "./types";

/** Demoness Chi Lian at the game table: a gambler to the bone, who gloats, cheats, and loses at the top of her voice. */
export const TABLE_CHILIAN: TableWords = {
  id: "chilian",
  love: ["tiles", "pitch"],
  poor: "crane",
  pick: {
    tiles: `Now you’re talking. I won a mine at this once. I gave it back when he cried. Most of it.`,
    four: `Four in a row? That’s for children and Captain Hong. Fine. Loser warms the wine.`,
    draughts: `I like this one. Everybody charges, nobody’s sensible, and somebody gets eaten.`,
    shogi: `All those little generals running themselves ragged for one lazy king. I feel quite at home.`,
    crane: `Paper. You want me to fly paper. Boy, I steam when I’m happy. This is going to end as soup.`,
    pitch: `Give me those. I’ve been throwing things at men since before your mountain had a road.`,
  },
  greet: {
    first: `So you’ve come to play with me. Properly, across a table, like respectable people. *She cracks her knuckles.* House rules, boy: no mercy, no magic, and if you catch me cheating, you have to prove it.`,
    day: [
      `There he is. Sit down, boy, and empty your pockets. I’m feeling lucky, which is bad news for one of us.`,
      `At last. I’ve had guild-masters all day, and not one of them had the manners to lose at anything.`,
      `You’re late. Nobody was expecting you, but you’re late. Sit.`,
      `I’ve told Captain Hong I’m in council. If he puts his head round the door, look like a treaty.`,
      `Show me your hands. Good. Steady. It’s no fun robbing a man who’s shaking.`,
    ],
    night: [
      `Lock the door, boy. I play differently once the court’s gone to bed, and I dress for it too.`,
      `Mm. There you are. The wine’s hot, the stakes are indecent, and I’ve decided I can’t lose either way.`,
      `Don’t sit over there like an ambassador. This side. I cheat by looking at your face, and I like to do it from very close.`,
    ],
    soon: [
      `Back already? I haven’t finished telling everyone how little I miss you.`,
      `Couldn’t stay away. I’d tease you about it, but I hadn’t let anyone clear the table.`,
      `You again. Good. I was losing an argument with a cushion.`,
    ],
    missed: [
      `Oh, so you’re alive. How nice. I only asked the gate guards twice a day. Sit down before I throw something.`,
      `I was perfectly fine. Ask anyone. Don’t ask Hong. Hong exaggerates. Come here.`,
      `Days, boy. I got so bored that I balanced my own accounts. We’re rich. I blame you.`,
    ],
    afterWin: [
      `You. Thief. I’ve lain awake over that last game, and I want you to know it was the pillow’s fault.`,
      `Here comes the man who robbed a defenceless woman. I’ve had your chair sawn a little shorter.`,
      `Last time was luck. I’ve said so to everybody, loudly, so now I have to win.`,
    ],
    afterLoss: [
      `Back for more? I do love a man with no instinct for survival.`,
      `I told the whole court how I beat you. It’s grown a bit in the telling. In the current version you cried.`,
      `Poor darling. I saved you the comfortable cushion, since it’s the only thing you’re getting from me.`,
    ],
  },
  checkIn: {
    ask: [
      `Go on, then. How are you? I only ask men I intend to keep, so answer properly.`,
      `Something’s sitting on your shoulders, boy, and it isn’t me. What sort of day was it?`,
      `You’ve a face like an unopened letter. Read it to me. How was your day?`,
    ],
    moods: {
      good: {
        say: "Good, actually.",
        back: `Look at you, glowing. I’d be jealous if I didn’t mean to take the credit. Now: who was useful, who was stupid, and what did you eat? Leave nothing out. I live on gossip and other people’s soup.`,
        later: `You were pleased with yourself last time. It suited you. Did it last, or do I have to go and shout at someone?`,
      },
      tired: {
        say: "Tired to the bone.",
        back: `Right. Boots off. Lie down, head here, in my lap, and don’t argue. *Her palm settles on your brow, hot as a hearthstone.* The game can wait. If anyone knocks, I’ll glare at the door until it’s sorry.`,
        later: `You fell asleep on me last time, boy, with your mouth open. I couldn’t feel my leg for an hour. I didn’t move. Don’t make a thing of it.`,
      },
      rough: {
        say: "Rough. People are fools.",
        back: `Names. *She has found a brush.* No? Then drink that while it’s hot, and I’ll tell you about the envoy who called me Madam Steam to my face. He sells turnips now. You see? Things can be put right.`,
        later: `That bad day you had. I’ve thought of three things to do about it, and Hong’s forbidden two. Are you better, or shall I do the third?`,
      },
      missed: {
        say: "I missed you.",
        back: `*She opens her mouth, shuts it, and knocks over her wine.* That’s foul play. You can’t just say it, boy, out loud, with your whole face. There are rules. ...Me too. Quick, start the game before I hear myself.`,
        later: `You said a thing last time about missing me. I’ve been unbearable ever since. My maids beg you to stop, or else to do it more often.`,
      },
    },
  },
  quips: {
    yours: [
      `Oh, you little snake.`,
      `Who taught you that? I’ll have them banished.`,
      `No. No, no, no. Put it back.`,
      `I felt that in my purse.`,
      `Fine. That was good. I hate it.`,
      `Do you always look that innocent while you’re stabbing someone?`,
    ],
    hers: [
      `Ha! Weep, boy.`,
      `Did you see that? Tell me you saw that.`,
      `Oh, I’m wonderful. Somebody write it down.`,
      `That lesson was free, darling. The next one isn’t.`,
      `Somebody really should have warned you about me.`,
      `And that’s for looking smug.`,
    ],
    think: [
      `Shh. I’m being cunning.`,
      `You twitch when you’re bluffing, boy. I’m not saying where.`,
      `Stop looking calm. It’s very rude.`,
      `I never cheat. I tidy.`,
      `Drink something. You play worse when you’re comfortable.`,
      `What if I said please? I’m not saying it. But what if?`,
    ],
    ahead: [
      `Shall we make it interesting? Your boots against my pity.`,
      `Don’t stop now. I’m enjoying your ears going red.`,
      `Mm. I can smell money.`,
      `Run, boy. It’s funnier when you run.`,
    ],
    behind: [
      `This table’s crooked. I’ll have it flogged.`,
      `I’m only letting you have hope. It’s crueller.`,
      `One word of this to Yun Xi and I’ll boil you.`,
      `Double the stakes. Double them again. I’m due.`,
    ],
    night: [
      `Stop looking at my mouth and lose properly.`,
      `Too hot for sleeves. There. Carry on.`,
      `I’ve bet the robe, boy. Do try harder.`,
      `Your pulse is up. I can see it from here.`,
      `Come round this side and say that.`,
      `I’d give in, but I like you desperate.`,
    ],
  },
  lost: [
    `Again. Sit down. Nobody leaves this table while I’m losing. I’ll have the door bricked up.`,
    `Robbed! In my own company! By a man in sensible boots!`,
    `*She lies face down on the table for quite some time.* What do you want? Ask. Take it. Take the curtains.`,
    `Let it be recorded that the light was in my eyes, my foot was asleep, and you cheated by being handsome.`,
  ],
  won: [
    `Pay up! Oh, I love this. I love your face. I love money. Do that face again.`,
    `And that, boy, is what three hundred years of having nothing better to do looks like.`,
    `Don’t sulk, darling. Hold still and let me enjoy you. I’ll want this one described to me when I’m old.`,
    `Mine! Hong! HONG! Come and see what I’ve done to him!`,
  ],
  draw: [
    `A tie? What am I supposed to do with a tie? I can’t gloat over a tie.`,
    `Nobody wins. Disgusting. Again, boy, before somebody calls it fair.`,
  ],
  talks: [
    {
      id: "chilian_moustache",
      line: `Captain Hong’s growing a moustache. Nobody’s said a word. It looks like something that crawled up there to die with honour. Do I tell him, boy, or do I let the Gorge suffer?`,
      replies: [
        {
          say: "Tell him. Gently.",
          back: `Gently. Me. *She tries out a gentle face in the back of a spoon and gives up.* I’ll send him a razor in a very nice box.`,
          later: `I gave Hong the razor in the nice box. He thanked me and evened up his eyebrows. The moustache is still there, boy. It looks at me.`,
        },
        {
          say: "Say you adore it.",
          back: `Oh, that’s evil. Every guard I’ve got would grow one to please me, and I’d have forty of them on the steps like a row of caterpillars. ...I have to see it. I have to.`,
          later: `Forty moustaches. Forty, boy. I praised it once, in front of one lieutenant. I can’t hold audience any more without biting my sleeve.`,
        },
        {
          say: "Leave it to his wife.",
          back: `She likes it! That’s the horror of it. I asked her and she went pink. All those years married, and she went pink over a dead caterpillar. ...Fine. It stays. Don’t look at me like that.`,
        },
      ],
    },
    {
      id: "chilian_peppermint",
      line: `You know what I can’t stand? Peppermint. I had a suitor once who chewed it so his breath would please me. Eleven weeks of him. I still get cross if someone walks past with a sweet.`,
      replies: [
        {
          say: "What became of him?",
          back: `I married him off to a woman with no sense of smell. I’m a romantic, boy, when I’m bored enough. They had nine children and a shop, and guess what the shop sold.`,
        },
        {
          say: "I’ll never touch it.",
          back: `Don’t be noble, it’s only a leaf. *She leans in and sniffs your collar, taking her time about it.* Ink. Cold air. A bit of horse. No, you can stay.`,
          later: `I had every mint bush in the kitchen garden pulled up, by the way. The cook’s wearing black. You’re welcome.`,
        },
        {
          say: "I had some on the way here.",
          back: `I know. I smelled it when you walked in. *She has become very interested in the ceiling.* And I didn’t mind it, and I’ve been furious ever since. Say nothing.`,
          later: `I bought a peppermint, boy. One. To find out. It’s still revolting unless it’s on you, and I want that explained.`,
        },
      ],
    },
    {
      id: "chilian_shoe",
      line: `I lost a shoe last week. I went down to the shafts in a hood and played dice with the night shift, and Old Pock took it off me, laughing. A good shoe, boy. Gold on the heel.`,
      replies: [
        {
          say: "Only the one?",
          back: `One! What’s a man to do with one shoe? Hang it over the shaft-mouth with a candle in it, that’s what. They tip their hats to it on the way down. My shoe outranks half my court.`,
        },
        {
          say: "Why the hood?",
          back: `Because they let the Demoness win. In the hood I’m some loud woman called Auntie Lian. Old Pock takes my money and tells me I play like a goat. *She sounds almost shy.* It’s the best night of my month.`,
          later: `The night shift’s been asking whether Auntie Lian’s fellow can play. I said you were hopeless. Now they’re desperate to meet you.`,
        },
        {
          say: "I’ll win it back for you.",
          back: `Against Old Pock? He’s got one eye and no shame. *Hers are gleaming.* We’d clean them out, you and I. Then we’d have to lose it all back before the shift bell, or I’d never sleep.`,
          later: `I’ve told Old Pock you’re coming for my shoe. He’s polished it. He’s polished it, boy. This is war.`,
        },
      ],
    },
    {
      id: "chilian_portrait",
      line: `The court painter’s finished me at last. A month I sat for that man, and he’s given me a noble expression. I look like a woman who’s about to forgive somebody.`,
      replies: [
        {
          say: "Burn it.",
          back: `I was going to! Then he looked at me with his little brush all wilted, and I paid him double. It’s hanging in the grain store. The rats have moved out.`,
          later: `The rats came back, boy. They’ve got used to my noble expression. I’ve never been so insulted by anything so small.`,
        },
        {
          say: "I want to see it.",
          back: `Here, the small copy. Don’t laugh. *You laugh.* That! That’s what he should have painted, me about to murder a man for laughing. Hold that face, I’ll send for him.`,
        },
        {
          say: "What should it look like?",
          back: `Like I’ve just been dealt something filthy and nobody knows it yet. *She does it for you across the table, slow as honey.* That one. No one’s ever caught that one. You’ve gone quiet, darling.`,
        },
      ],
    },
    {
      id: "chilian_fists",
      line: `My old nurse swore I was born with both fists shut, and wouldn’t open them till somebody offered me something. What were you like when you were small, boy?`,
      replies: [
        {
          say: "Quiet. I watched people.",
          back: `I knew it. You’re the one in the corner with the big eyes, and when the cake’s gone they blame the loud girl. I’d have hated you. I’d have shared my cake with you just to hate you from closer.`,
        },
        {
          say: "Trouble.",
          back: `What kind? Frog-in-the-bed trouble, or roof-on-fire trouble? I was roof. Twice. The second time was only for the look of it.`,
        },
        {
          say: "Hungry.",
          back: `*She doesn’t make a joke. She pushes the whole dish across to your side.* Eat that. All of it. I’m not being kind. I can’t stand a thin opponent.`,
          later: `I told the kitchen you were coming, so there’s enough for nine. You said a word to me last time, boy, and I didn’t like it.`,
        },
      ],
    },
    {
      id: "chilian_peacock",
      line: `The Bronze Bell have sent me a peacock. A live one. It screams at the fourth watch, and it’s fallen in love with Captain Hong’s helmet. Do you want a peacock, boy?`,
      replies: [
        {
          say: "No.",
          back: `Think about it. *She waits.* Think about it harder. I’ll throw in a chest of silk and a small hill.`,
          later: `Still don’t want that peacock? It’s learned to scream my name. I’m starting to respect it.`,
        },
        {
          say: "Send it to Azure Mist.",
          back: `With a ribbon on. To the quietest valley in the world. *She has to put her cup down; she’s shaking.* Oh, boy. That’s a century of letters won in one bird.`,
          later: `I sent her the peacock. She’s written to say it’s settled in nicely and never makes a sound. How? What did she do to it? She won’t tell me!`,
        },
        {
          say: "What’s its name?",
          back: `His Radiance. I didn’t name him. He told me, with his whole chest. He’ll only eat from the good bowl, and he sulks if you look away first. We understand each other perfectly, and I want him gone.`,
        },
      ],
    },
    {
      id: "chilian_compliment",
      line: `Nobody compliments me properly any more. It’s all eyes like embers. Go on, boy. Something no one’s ever said. I’ll know if you stole it.`,
      replies: [
        {
          say: "You laugh like a kicked door.",
          back: `*She does it on the spot, loud enough to rattle the cups, and claps a hand over her mouth.* That’s not a compliment! ...Is it? Say it again. I’ll decide.`,
          later: `I laughed in council, and three people looked round at the door. You’ve ruined me, boy. I’ve never been so pleased.`,
        },
        {
          say: "You know every maid’s name.",
          back: `Who told you that? Who’s been talking? It’s so they spit in the right soups, that’s all. *Steam is coming off her ears.* It’s strategy, boy. Strategy.`,
        },
        {
          say: "You’re kind when nobody’s looking.",
          back: `Take that back. I’ve a reputation, it took me centuries, and I won’t have it knocked over by a man with a nice voice. Nobody was looking. ...You were looking. Damn you.`,
          later: `I was going to do something nice today, and I looked round for you first. You’ve made me shifty, boy.`,
        },
      ],
    },
    {
      id: "chilian_onelast",
      line: `Say you’d one evening left and not a copper to your name. What would you do with it, boy? I asked Hong. He said stand guard. I could have wept.`,
      replies: [
        {
          say: "Find you and lose at something.",
          back: `Flatterer. *But she’s smiling into her cup like someone hiding a sweet.* You’d have to come early, then. I take a long time to beat a man properly.`,
        },
        {
          say: "Steal some coppers.",
          back: `That’s more like it! We’d do the Iron Whisk. They keep their savings under the back stairs. Don’t ask me how I know. Wear soft boots, and if we’re caught, you’re the brains.`,
        },
        {
          say: "Stand guard with Hong.",
          back: `Ha! He’d like that. He’d never say so. He’d stand a bit straighter and tell his wife, and she’d tell me, and I’d have to send you both soup.`,
          later: `Hong’s asked, in passing, if you were serious about standing guard with him. In passing, boy. He’d ironed his sash.`,
        },
      ],
    },
    {
      id: "chilian_n_eleven",
      night: true,
      line: `New stakes, boy. Whoever loses takes something off. I should be honest with you: I’ve got eleven things on, and nine of them are hairpins.`,
      replies: [
        {
          say: "I’m wearing four.",
          back: `Four! Oh, you poor, brave, underdressed man. *She pulls her chair closer until your knees touch.* I’ll be gentle with you. No, I won’t. I just like how it sounds.`,
        },
        {
          say: "Start with the hairpins.",
          back: `The loser chooses. *But she slides one out and lets a whole coil of hair drop, watching you watch it fall.* You see the trouble with me, boy? Even my hairpins do damage.`,
        },
        {
          say: "Then I’ll lose on purpose.",
          back: `You can’t. That’s cheating. That’s... *She thinks it over with her chin on her fist.* Go on, then. Show me how badly you can play. Slowly. I’ve been patient all day, and I’m no good at it.`,
          later: `I’m only wearing two things today, boy, and one’s an earring. I’ve stopped believing in long games.`,
        },
      ],
    },
    {
      id: "chilian_n_hands",
      night: true,
      line: `Give me your hands. Both. *She tucks them inside her collar, against hot skin, as if she were putting coins away.* There. I like to know where they are.`,
      replies: [
        {
          say: "They were cold.",
          back: `I know. I felt it when you reached for the wine. Half the south has come to me to get warm, boy, and yours are the only hands I ever went looking for.`,
        },
        {
          say: "What if I need them?",
          back: `Then you’ll have to ask me for them. Nicely. *Her heart is going hard under your palms, and she knows perfectly well you can feel it.* And I’m very slow to give things back.`,
        },
        {
          say: "They like it there.",
          back: `They’ve got better sense than you have, then. No, don’t take them away. Lower. There. Now play with your teeth, if you’re so clever.`,
        },
      ],
    },
    {
      id: "chilian_n_sleeptalk",
      night: true,
      line: `You talk in your sleep, did you know? It’s mostly mumbling. But you said one thing last time as clear as a bell, and I’ve been unbearable about it since breakfast.`,
      replies: [
        {
          say: "What did I say?",
          back: `My name. *The drawl has gone missing.* Just that, and you shifted over to make room, and I was already there. I lay awake like a fool, boy, grinning at the ceiling.`,
          later: `You haven’t said my name in your sleep since, you know. I’ve been listening. I’m not saying I stay awake for it. I’m saying it’s overdue.`,
        },
        {
          say: "I don’t believe you.",
          back: `Suspicious man. Fine. You asked somebody to pass the dumplings, with such longing in your voice that I was jealous. Then I was hungry. Then I went and ate yours.`,
        },
        {
          say: "You drool.",
          back: `I do not! *A pause.* That’s steam. It has to go somewhere, boy. It’s perfectly natural, and if one word of it reaches Hong, I’ll have your pillow stuffed with gravel.`,
          later: `I’ve slept flat on my back since you said that thing about the pillow. My neck’s ruined. I hope you’re happy.`,
        },
      ],
    },
    {
      id: "chilian_n_lamp",
      night: true,
      line: `Stay like that a moment. The lamp’s on you just so, and I want to be able to find this again, some day when I’m cross with you.`,
      replies: [
        {
          say: "Take your time.",
          back: `I’m not used to it, you know. Looking at a thing without working out what it’ll cost me. *She looks anyway, chin on her fist, in no hurry at all.* There. Got it. That’s mine now.`,
          later: `I was furious with you the other day, boy, over nothing. So I got out that one of you by the lamp. It works. How very annoying.`,
        },
        {
          say: "Are you often cross?",
          back: `Constantly. You leave your boots where I trip on them, and you’re nice to people I’m trying to frighten, and you go home. It’s mostly the last one. Hush now, and look handsome.`,
        },
        {
          say: "Come and sit here instead.",
          back: `On your knee? Like a tavern girl? *She’s there before she’s finished saying it, all warm weight and wicked elbows.* I’m only here to see what you’re plotting. Oh. It’s that, is it? Good.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "chilian_firstbet",
      title: "The first bet you lost",
      text: `To my nurse. I was six. She bet me I couldn’t keep quiet until supper, and I said I bet I could, and there it was, lost, in the time it took to say so. *She covers her eyes.* The stake was a year of sewing lessons, and a Chi pays. So I can sew, boy. Nobody knows that. Whole seamstresses’ guild on my payroll, and when I tear a hem, I lock the door and do it myself, because theirs pucker. That robe you’re always looking at? The left side’s mine. If you ever tell a living soul, I’ll sew your sleeves shut.`,
    },
    {
      id: "chilian_horses",
      title: "Something you’re terrible at",
      text: `Horses. They won’t have me. I’m too hot, you see. I sit down, very regal, and the beast thinks its back’s on fire and goes for the nearest water. My first treaty with the Jade Needle, I was going to ride in on a white stallion with forty guards behind me. I’d planned it for weeks. *She drains her cup.* I arrived through their duck pond. Backwards. With a lily on my head. And I got every single clause I asked for, boy, because not one of them could look at me for the rest of the day.`,
    },
    {
      id: "chilian_uncle",
      title: "The best gossip on the rim",
      text: `The Plum Rain. All those dear old ladies with their very good tea? Smugglers. The finest I’ve ever met. It’s plum brandy, and they run it down the rim road in coffins. They’ve buried the same uncle eleven times now. I’ve been to three of the funerals. They weep beautifully, and he clinks. I could shut it down tomorrow, but I send a wreath instead, every time, with a card: taken from us too soon, again. *She wipes her eyes.* They sent me a bottle last year. The label said ashes. I’ve never been so honoured.`,
    },
    {
      id: "chilian_den",
      title: "What you’d do if you were nobody",
      text: `Don’t laugh. I’d run a gambling den. I don’t mean a palace of chance, boy, I’ve been offered those. I mean a dive. Four tables, sticky floor, a lamp that smokes. I’d stand behind the counter with my sleeves rolled up, and people would shout Auntie at me, and I’d water the wine, and I’d know who couldn’t afford to lose and I’d throw him out before he did. Nobody would stand up when I came in. *She’s forgotten to drawl.* Three hundred years people have been standing up when I come in. You’ve no idea how it hurts a conversation.`,
    },
    {
      id: "chilian_duckwar",
      title: "What really scares you",
      text: `Quiet. The pleasant kind’s all right. I mean the other kind. There was a year, oh, I was a hundred and something, when nothing happened at all. Everyone paid. Everyone bowed. One night it struck me that I hadn’t said anything but ‘no’ and ‘more wine’ for nine days, and nobody had noticed, and neither had I. So I started a war with the Willow Knife, over a duck. *A crooked smile.* It was a lovely war. Nobody died. Their old master wrote to thank me. It turned out he’d been having the same year.`,
    },
    {
      id: "chilian_melonseeds",
      title: "Do you miss Ming Yue?",
      text: `What a question. She’s free, she’s singing, and the pay on your mountain’s disgraceful. Why would I miss her? *She turns her cup round twice.* She used to sit on my step after the last song and eat melon seeds, and spit the shells into a vase. It was a good vase, too. Five hundred years old. I told her off every night for six years. Well, she’s gone, and there’s still shells in it, and a maid went to clean it out, and I may have shouted. So now I’ve an antique full of rubbish, under guard. Is she eating? Don’t tell me. Is she?`,
    },
    {
      id: "chilian_goatgirl",
      title: "Yun Xi, honestly",
      text: `When she was new, I sent a man up to her valley with that box of salt and told him to have a good look at her. He came back with his ears red. He’d found the holy guardian of Azure Mist up to her knees in mud, shouting at a goat. He couldn’t repeat it all. He’d written some of it down. Then she’d seen him, smoothed her skirt, and turned into a statue. *She laughs, not unkindly.* That’s what the letters are for, boy. A hundred years of being exquisitely rude, and I’ve only ever been trying to get the goat girl to write back.`,
    },
    {
      id: "chilian_swans",
      title: "Your worst suitor",
      text: `Count Bei and his eighty swans. He’d read somewhere that they mate for life. So he drove them down the Gorge road, eighty of them, every neck done up in red ribbon, to swim round my throne in the shape of a heart. Have you ever put a ribbon on a swan? *She holds her hands a yard apart, to show you the temper.* They got as far as half a heart and then they turned on him. He still limps. I kept the swans. One of them ran the night watch for eleven years, and not a soul got past her. Best captain I ever had. Don’t tell Hong.`,
    },
    {
      id: "chilian_shouting",
      title: "Why you hate losing",
      text: `Because nobody but my nurse ever let me. When you’re the heir, everyone loses to you. My tutors lost. The guards’ children lost. I beat a grandmaster at nine, boy, and I went to bed so proud, and then I heard him laughing about it on the stairs. *She taps a nail on the wood.* So after that I never knew. Two hundred and ninety years of winning, and never once sure of it. And then you sit down there with that calm face and take me to pieces. Yes, I shout. I’m so happy I could bite the table.`,
    },
    {
      id: "chilian_n_twoparts",
      title: "When you first wanted me",
      night: true,
      text: `I was in the middle of a treaty. You were sitting there in the steam, listening, being useful, and one drop ran down the side of your throat and in under your collar. That’s all. I watched it go. I followed it, in my head, quite a long way down. *Her eyes are doing it again now.* And when I came to, the Iron Whisk’s man was looking terribly pleased, because I’d just agreed to two parts in a hundred on the cinnabar. Every year they collect it, boy, and every year I think of that drop. Worth it. Come here. I never did find out where it went.`,
    },
    {
      id: "chilian_n_toes",
      title: "What gives you away",
      night: true,
      text: `My toes. *She says it with great bitterness.* I can keep my face, boy. I can keep my voice. I’ve sat through things you wouldn’t believe with one eyebrow up. But you put your mouth just there, under the ear, and they curl like leaves on a fire, and I can’t do a thing about it. Why do you think I keep my feet under water? *One of them has found its way on to your knee, warm and bare and trying to look casual.* There. Now you know, and I’m ruined. Go on. Under the ear. Watch them. I dare you.`,
    },
    {
      id: "chilian_n_asked",
      title: "What you want tonight",
      night: true,
      text: `To be asked. *It comes out quieter than she meant.* Nobody asks, you know. They brag, or they beg, or they guess. You’re the first man who ever stopped halfway and said, what do you want, and then waited, as if he’d all night. I didn’t know what to say. Me! I said something filthy to cover it. So ask me again. I’ve been thinking about it since. I want it slow. I want you to start at my wrists. I want the lamp left on. And afterwards, boy, I want you to stay lying on my hair so I can’t get up. Is that so much?`,
    },
  ],
  hers: [
    {
      id: "chilian_h_turnips",
      line: `I won, so answer me. Say I’d been a turnip seller. No throne, no steam, mud up to here. Would you have looked twice, boy?`,
      replies: [
        {
          say: "I’d have bought every turnip.",
          back: `*It gets past her guard entirely. She has to look at the wall.* What would you even do with them all? You’d have come back the next day, wouldn’t you, with a cart. You idiot. You lovely idiot.`,
          later: `I had turnips put in the soup today. I’m not saying why. Eat your soup.`,
        },
        {
          say: "You’d be terrible at it.",
          back: `I’d be magnificent at it! I’d insult the customers, they’d come from three towns to be insulted, and I’d charge extra for it. Yes. All right. That is what I do now.`,
        },
        {
          say: "You’d own the market by winter.",
          back: `By the first frost. I’d have the leeks paying me tribute. *She looks at you sidelong, extremely pleased.* You do know me, don’t you? How alarming.`,
        },
      ],
    },
    {
      id: "chilian_h_wicked",
      line: `Do you like me better when I’m wicked, or when I’m nice? Think before you answer. One of those doesn’t exist.`,
      replies: [
        {
          say: "Wicked. Always.",
          back: `Good boy. Correct. *She settles back, purring, and then spoils it by pushing the best cushion over to you with her foot.* That wasn’t nice. I just don’t like that cushion.`,
        },
        {
          say: "Nice. I’ve seen it.",
          back: `You’ve seen nothing. You’ve no proof. *Her eyes narrow.* Was it the business with the maid’s mother? I’ll sack her. No, I won’t, her mother’s ill. ...Oh, you did that on purpose.`,
          later: `The maid’s mother’s better, since you’re going to ask. I had nothing to do with it. I merely frightened a doctor.`,
        },
        {
          say: "When you’ve just lost.",
          back: `When I’m shouting? With my hair coming down? *She stares at you, and slowly begins to grin.* There’s something wrong with you, boy. Don’t ever get it seen to.`,
        },
      ],
    },
    {
      id: "chilian_h_shouted",
      line: `When did anyone last shout at you? Properly, I mean, red in the face, because they minded what became of you.`,
      replies: [
        {
          say: "You, just now.",
          back: `That was about the score! *She subsides.* It was mostly about the score. Eat something. Sleep more. There, that’s the rest of it, and I haven’t even raised my voice.`,
        },
        {
          say: "Nobody dares any more.",
          back: `No. They don’t, do they? They lower their eyes and let you walk off a cliff, very respectfully. *She leans over and raps you on the forehead with one knuckle.* I dare. Consider yourself on notice, boy.`,
          later: `You look tired, you’re too thin, and that collar’s a disgrace! There. That’s today’s shouting. I said I would. Sit down, darling.`,
        },
        {
          say: "My cook, over the pans.",
          back: `Ha! What did you do to his pans? Never mind. Pay that man double. A cook who’ll shout at his Sovereign is worth more than a wall.`,
        },
      ],
    },
    {
      id: "chilian_h_steal",
      line: `If you could steal one thing from me, what would it be? You’re allowed one. I’ll be counting the spoons afterwards, mind.`,
      replies: [
        {
          say: "The robe you’re wearing.",
          back: `This? It’s worth more than a village. You’d have to get it off me first, and I should warn you, it’s been tried by experts. *She adjusts it, not altogether in the direction of modesty.* Good answer.`,
        },
        {
          say: "Your worst mood.",
          back: `My... what would you want with that? *It takes her a moment.* You’d just carry it off, would you, so I hadn’t got it. Boy, you can’t say things like that to a woman in the middle of gloating.`,
          later: `I had a filthy mood ready for you today, all wrapped up. Then I remembered you’d asked for it. Now I can’t find it anywhere.`,
        },
        {
          say: "Nothing. I’d ask.",
          back: `And there goes the fun. *She turns that over, though, and her smile changes.* No one’s ever asked, you know. They’ve all just had a go. ...Ask me for something, then. A small one. I want to see.`,
        },
      ],
    },
    {
      id: "chilian_h_beforesleep",
      line: `What do you think about, last thing, when the lamp’s out? Don’t give me anything noble, boy. I can smell noble.`,
      replies: [
        {
          say: "You, lately.",
          back: `*A cloud of steam goes up as if someone had dropped a kettle.* You can’t... that’s... is it warm in here? It’s always warm in here. What am I doing? In your head. Am I winning?`,
          later: `Did you think about me again, last thing? Don’t tell me. Tell me. Was I winning?`,
        },
        {
          say: "Whether I locked the gate.",
          back: `And you get up and check, don’t you? In your shirt. Barefoot. *She’s delighted.* The scourge of the righteous sects, rattling his own gate in the dark. Oh, I’m keeping that.`,
        },
        {
          say: "Everything I didn’t finish.",
          back: `That’s a rotten pillow. Listen to me: it’ll all still be there in the morning, being boring, and it can wait its turn. I’ve kept people waiting eleven days, and not one of them ever died of it.`,
        },
      ],
    },
    {
      id: "chilian_h_mostlost",
      line: `What’s the most you’ve ever lost at a sitting? And did you pay up? You can tell a lot about a man by whether he paid up.`,
      replies: [
        {
          say: "More than I’ll say. I paid.",
          back: `*She looks at you a moment longer than the joke needs.* Yes. I thought you had that look. Well, you’ll never owe me anything, boy. That’s the only promise I give out at this table. Pour.`,
        },
        {
          say: "My good boots, to a monk.",
          back: `A monk! They’re the worst! They’ve nothing to lose and all day to practise. *She’s laughing so hard that she has to hold the table.* Tell me he wore them to prayers. Tell me they squeaked.`,
          later: `I’ve been asking about, boy. There’s a monk on the south road in very fine boots. He says you wept. I’ve ordered him a hat to match.`,
        },
        {
          say: "Today, to you.",
          back: `This? This is nothing, this is loose change! Wait until I’m trying. *She pats your cheek with a hot hand.* But you’re paying up without whining, and I noticed. I do notice, you know.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "chilian_w_den",
      title: "A gambling den",
      text: `There’s a place on the rim road called the Lucky Toad. Four tables. The roof leaks, the landlord’s a crook, and it smells of feet. It’s for sale. *She’s peeling an orange with great concentration.* I could buy the whole road, obviously. But then it’s the Demoness’s house, and there’ll be cushions. It’d have to be somebody else’s name on the paper. I’m not asking, boy. I’m just telling you about a toad.`,
      gift: "Buy the Lucky Toad",
      granted: `*The deed has your name on it and a wine ring on the back. She reads it twice, standing up, which she never does.* *That night a loud woman in an apron is behind the counter of the Lucky Toad with her sleeves rolled to the elbow, watering the wine and insulting the regulars.* *The door bangs. A drunken carter falls in, looks straight at her and does not stand up, or bow, or go pale.* “Oi, Auntie,” *he says.* “Two cups, and wipe the table.” *She gazes at him as other women gaze at the moon.* *Then she catches your eye across the smoke, and her chin trembles.* “You heard the man,” *she says hoarsely, and throws you the cloth.* “Wipe the table, boy.”`,
    },
    {
      id: "chilian_w_cat",
      title: "A bad-tempered cat",
      text: `I had cats, once. Well, there’s a fishwife at the lower landing with a great ugly ginger brute. One ear. Face like a dropped pie. I leaned down to be gracious, and it hit me, boy. Claws out. It wasn’t afraid of me at all. *She shows you four thin scratches as another woman would show you a ring.* She won’t sell to the palace. She says he’s not a courtier. I went back twice, to be insulted.`,
      gift: "Fetch the cat",
      granted: `*It costs a new boat and two bitten thumbs.* *You set the basket down in front of her and stand well back. The lid flies off; the ginger cat climbs out, looks round the most dangerous court in the south, and finds it wanting.* *Chi Lian has gone down on her knees on the bare floor. She doesn’t reach for him. She doesn’t seem to be breathing.* *The cat walks round her once. He hits her on the wrist, on principle. Then he steps up into her lap, where it is warmer than anywhere he has ever been, turns three times, and drops like a sack.* “Twenty,” *she whispers. The purr is rattling her bracelets.* “Don’t you move, boy. Don’t anybody move.”`,
    },
    {
      id: "chilian_w_papercut",
      title: "A paper-cut portrait",
      text: `It’s stupid. There’s an old man who goes round the fairs with a pair of scissors, and for two coppers he’ll cut you out of black paper. Couples, mostly. They sit nose to nose, going red, and he snips. I’ve been painted by masters, boy. *She flicks a crumb off the table.* Nobody’s ever just cut me out next to someone. He doesn’t come down to the Gorge. He says the steam makes the paper curl. I haven’t thought about it.`,
      gift: "Bring the paper-cutter",
      granted: `*He comes with his scissors, his stool and a deep mistrust of the damp, and sits the two of you down nose to nose.* “Chin up, madam,” *he says.* “Stop laughing, madam. Sir, she’s setting you off.” *Chi Lian, who has stared down armies, lasts nine breaths before she snorts in your face.* *Snip, snip. He lays it on her palm: two small black shadows, foreheads touching, one of them plainly in the middle of saying something rude.* *She looks at it for so long that the edges begin to curl.* “My nose isn’t like that,” *she says at last.* “It’s perfect. Do another. Do it before I...” *She pays him in pearls, and nobody sees where she hides it. The maids say it is under the crown.*`,
    },
  ],
  dress: [
    `You want to dress me? Oh, boy. Red, or redder? Those are your choices, and I’ll complain about both.`,
    `Pick something with a slit in it, darling. I sit badly, and it might as well be worth looking at.`,
    `Fine, you won, you choose. But if it itches I’m taking it off, and that’s on your conscience.`,
  ],
  peek: {
    offer: [
      `All right. You robbed me fairly. *She’s up, and halfway behind the screen, and only her face is looking round it.* What’ll I come back in, boy? None of it’s fit for council.`,
      `I don’t pay you in silver. I’ll put something on for you, and you get to say what. Dither, and I’ll come back in Hong’s apron.`,
      `I’ve got a whole cupboard that the ambassadors don’t know about. Tell me what you’re in the mood for, darling, and shut your eyes till I say.`,
      `You played well, and I’m a generous loser. That’s a lie. I just want to see your face when I come round that screen. So what’s it to be?`,
    ],
    after: [
      `Ha! There it is! That face! I’d lose ten games in a row for that face.`,
      `Breathe, darling. In, and then out. Now do I turn round, or have you seen enough? ...I thought not.`,
      `I had a line all ready, for when I came out. I’ve forgotten it. *She looks down at herself, and up at you, and she’s delighted.* You’re not supposed to do it to ME.`,
      `The others? Worse. Much worse. You’ll have to beat me again to find out, boy, and next time I’ll be trying.`,
    ],
    hints: [`What I had on underneath`, `The one that started a war`, `Something I can’t sit down in`, `What I’d never let Hong iron`, `Surprise me? No, darling. I’ll surprise you`, `Something that won’t last the night`],
  },
};
