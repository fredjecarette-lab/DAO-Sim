import type { TableWords } from "./types";

// Empress Ye Mo across a table: she concedes far too early, the moment an ending looks predictable, and is outraged to learn
// she was winning; she would rather a game were undecided than won. She has never had to throw anything herself.
export const TABLE_YEMO: TableWords = {
  id: "yemo",
  love: ["shogi", "crane"],
  poor: "pitch",
  pick: {
    tiles: `Pairs. How domestic. One spends an hour matching things, and then there’s nothing left. I’ve been to weddings like that.`,
    four: `Four in a line. It’s the shortest coup I know. Do try to stop me, darling.`,
    draughts: `They hop over one another to get a crown. My ministers will want to watch.`,
    shogi: `Oh, good. Everyone one captures changes sides. It’s the only honest game about a court.`,
    crane: `A paper bird that stays up only if one keeps troubling it. I feel I know her.`,
    pitch: `Throw it? Myself? In twelve hundred years I’ve only ever let go of things, and someone caught them.`,
  },
  greet: {
    first: `Sit, villain. We should warn you: We get bored, and when We are bored We leave, even if We are winning. No one has ever kept Us to the end of a game. *She pushes back her sleeves.* Do be careful with me.`,
    day: [
      `There you are. I’ve dismissed the court. They’re behind that curtain. Wave to them.`,
      `Sit, darling. I’ve had nine people agree with me since breakfast, and I feel quite unwell.`,
      `You’re punctual. It’s a dreadful habit. I was going to be lounging, and you’ve caught me sitting up.`,
      `Come and be difficult, villain. Everybody else has been so nice to me.`,
      `Good. You bring the wits, I’ve brought plums. I’ve already had the best one. I’m not sorry.`,
    ],
    night: [
      `Shut the door, darling. There’s a lamp, there’s wine, and I’ve taken off everything that jingles.`,
      `You’ve kept me waiting four whole breaths. I counted them on my buttons, and undid one for each.`,
      `No ‘We’ tonight. She’s gone to bed with a headache. You’ve only got me, and I’m feeling very badly behaved.`,
    ],
    soon: [
      `So soon. *One gilded nail makes a tiny scratch on the ivory tablet.* That isn’t for anything. I’m only testing the nail.`,
      `Oh, he’s back. And I’d just arranged my face to look as though I wasn’t expecting it.`,
      `Again? You’ll have me thinking I’m good company, villain. I’d have to tell the poisoners.`,
    ],
    missed: [
      `You were gone. I was perfectly well. I reorganised the dungeons by height. Sit down, and don’t do that again.`,
      `Days, villain. I had to talk to Mei Ying. About feelings. Hers! It took four bottles.`,
      `I told everyone I hadn’t noticed. Shu Yao laid a place for you anyway, and I didn’t have it removed.`,
    ],
    afterWin: [
      `The man who beat an empress. I’ve been dining out on it. I’ve made you taller in the telling.`,
      `You won, last time, and I didn’t get up and leave. The court is holding an inquiry.`,
      `Come and do it again. I spent all night being furious. It took ten years off me.`,
    ],
    afterLoss: [
      `Have you forgiven me? I was unbearable last time. I rehearsed it.`,
      `My poor villain. I’ve had your defeat embroidered on a cushion. You’re sitting on it.`,
      `Back for more. You see, that’s what I like. Dukes only ever lose to me once. They go home.`,
    ],
  },
  checkIn: {
    ask: [
      `Before we play. How are you? And if you say ‘well, Majesty’, I’ll have you retired to the block.`,
      `Come here, into the light. Hm. Somebody’s been at you. Who, or what?`,
      `Tell me about today, darling. I’ve heard forty reports, and not one of them had you in it.`,
    ],
    moods: {
      good: {
        say: `Good. I enjoyed today.`,
        back: `How perfectly shameless. *She puts her chin on her hand and looks at you as if you were a window.* No, go on. Bring it all in here. I so rarely get any that’s fresh.`,
        later: `You came in happy last time. I wore it all evening. Two people asked if I’d done something to my hair.`,
      },
      tired: {
        say: `Tired. Very tired.`,
        back: `Then lie down there. Head here. I’ve silks worth a province, and nobody’s ever been allowed to dribble on them. *Her nails move, very lightly, in your hair.* I’ll play both sides. I’ll tell you if you’re brilliant.`,
        later: `You slept, last time, in the middle of my best story. I’ve had men beheaded for less. I turned the lamp down.`,
      },
      rough: {
        say: `It was a bad one.`,
        back: `Ah. *The fan closes.* Then I shan’t be amusing at you. I know that weather, darling. One doesn’t want a speech. One wants somebody in the room who isn’t frightened of one’s face. Well. I’m not.`,
        later: `That bad day you brought me. I haven’t told a soul, and I haven’t poisoned anyone over it. Yet. Do you want me to?`,
      },
      missed: {
        say: `I missed your terrible company.`,
        back: `You what? No one misses me. They’re relieved, and send fruit. *She looks at her tablet, and at you, and puts it away without marking it.* I’ll need a bigger tablet. Say ‘terrible’ again. Fondly, like that.`,
        later: `You said you’d missed me. I’ve had the sentence looked at by two scholars. They can’t find the trick in it either.`,
      },
    },
  },
  quips: {
    yours: [
      `Oh. Oh! That’s a mark on the tablet.`,
      `I didn’t see that. Do you know how rare that is?`,
      `How vile. I adore it.`,
      `Someone fetch me a duke. I want to be rude to him.`,
      `You did that with a straight face, darling.`,
      `Now I’ll have to think. How novel.`,
    ],
    hers: [
      `There. You may kneel, or applaud.`,
      `I had that idea in my fourth century. It’s kept well.`,
      `Don’t frown, villain. It puts lines on that lovely face.`,
      `Poor thing. He never saw it coming. They don’t.`,
      `That was cruel of me. Did you like it?`,
      `Mei Ying would have cheated. I merely ruined you.`,
    ],
    think: [
      `Take a century. I have several.`,
      `You’re plotting. Your left eyebrow’s given you up.`,
      `I’ve just had an idea. It isn’t about the game.`,
      `Nobody’s ever made me wait. Go on, it’s delicious.`,
      `Plum? They’re only slightly poisoned. I’m joking. Probably.`,
      `Hush. I’m deciding whether to be good.`,
    ],
    ahead: [
      `Shall I stop here, and we’ll say it’s a mystery?`,
      `I’m winning. It’s starting to look like an ending. Quick, do something.`,
      `Do struggle a little. It’s good manners.`,
      `I could be merciful. I’ve read about it.`,
    ],
    behind: [
      `I concede. No? I’m not beaten? Are you quite sure?`,
      `Then this is what it’s like. How bracing.`,
      `Look away, the lot of you. Behind the curtain. Eyes shut.`,
      `I’ll have the rules changed. I’ll have them burned.`,
    ],
    night: [
      `That clasp was loose. It was nothing to do with me.`,
      `Your hand’s wandered, villain. Do let it.`,
      `I’ve stopped following the game. I’m following your mouth.`,
      `If I lean any further, one of us will have to be noble.`,
      `Cold feet. Yours are warm. This is a seizure of assets.`,
      `Slowly, darling. Even here. Especially here.`,
    ],
  },
  lost: [
    `Beaten. *She lays her fan down very gently, as one lays down a sword.* And I stayed to the end, villain. Do you see what you’ve done? Ask me something.`,
    `Lost. To a man with plum juice on his chin. It’s the best thing to happen in here since the poisoning.`,
    `Well. I can’t leave now; I want to know how you did it. Sit. Sit! Talk.`,
    `I thought of conceding an hour ago. I’m so glad I didn’t. I’d have missed being annihilated.`,
  ],
  won: [
    `I’ve won. Oh dear. I meant to walk off in the middle, and I forgot. You’re very distracting.`,
    `Mine. You may weep on my sleeve, darling. Not that one. That one’s real peacock.`,
    `Victory. *She waits, and nothing explodes.* I’d forgotten it’s rather dull unless one gets to see your face. Look up.`,
    `There’s a prize for the loser. It’s me, being insufferable, until supper.`,
  ],
  draw: [
    `Undecided! *She claps her hands like a woman given a horse.* Don’t touch anything. Don’t breathe on it. It’s perfect.`,
    `Neither of us. My favourite of all the endings, darling, because it isn’t one.`,
  ],
  talks: [
    {
      id: "yemo_mushroom",
      line: `The Bone Bazaar prints a gossip sheet about me. It’s scurrilous. I’ve been writing in to correct it for ninety years, under another name. They know me as ‘A Concerned Mushroom’.`,
      replies: [
        {
          say: `What does the Mushroom correct?`,
          back: `Shoes, mostly. They had me in green slippers at the Duke’s trial. Green! With plum! Let them say that I drink blood, darling, but the Mushroom wrote four pages about those slippers.`,
          later: `The Mushroom has been offered a column. I’ve had to ask for time to think. I’ve never been hired before.`,
        },
        {
          say: `I’ll write in and support her.`,
          back: `Under what name? *She has gone quite pink with joy.* No, let me. ‘A Respectful Toadstool.’ You’ll agree with me about everything, and once a year we’ll quarrel in print about hats. Oh, the bazaar will bet on it.`,
        },
        {
          say: `Have they never guessed?`,
          back: `Broker Wu did. Forty years ago. He looked at my letter, he looked at me, and he said, ‘The Mushroom has lovely handwriting.’ I’ve let him overcharge me ever since. One must reward delicacy.`,
        },
      ],
    },
    {
      id: "yemo_egg",
      line: `A question, and you’ll tell no one. How does one get into an egg? A boiled one. They’ve always come to me undressed. Today one was sent up in its shell, and I looked at it for some time.`,
      replies: [
        {
          say: `Tap, roll, peel. Watch.`,
          back: `Tap. Roll. *She does it with the concentration of a woman opening a stranger’s will.* It’s… it comes off. It all comes off, in one piece! Get me another. Get me ten. Why did nobody say it was like this?`,
          later: `I had twelve eggs for breakfast. I didn’t eat them. The kitchens think it’s an omen.`,
        },
        {
          say: `What did you do with it?`,
          back: `I had it interrogated. *A pause.* I rolled it back to him and said it was insolent. The poor man’s been apologising to a hen all day. You mustn’t laugh. All right. You may, but do it sitting nearer.`,
        },
      ],
    },
    {
      id: "yemo_minister",
      line: `Minister Gao gave his speech on gutters today. It’s the same speech. He’s been giving it for eighty years. I know all of it. When he gets to ‘the downward tendency of water’, darling, my lips move.`,
      replies: [
        {
          say: `And you’ve kept him? Why?`,
          back: `He once skipped a page, and I noticed that I minded. *She turns a ring round and round.* Everyone else in that hall is being interesting at me. Gao only wants the gutters to work. I sleep better after Gao.`,
          later: `Gao was ill, so I gave the gutter speech for him. From memory. He cried. The gutters, villain, are in excellent hands.`,
        },
        {
          say: `Do me the speech.`,
          back: `‘Majesty. Honoured colleagues. What is a gutter?’ *She has his voice, his cough, and the way he pats his own stomach.* Oh, stop. You’re crying. We’ve not even got to the leaves! There’s a whole section on leaves!`,
        },
        {
          say: `What if you clapped?`,
          back: `Clapped? He’d go down like a wall. *She thinks it over with rising interest.* No one has, have they? Eighty years. I do hate it when you’re kind and make it look like mischief.`,
        },
      ],
    },
    {
      id: "yemo_duck",
      line: `I was on the surface this morning, being gracious, and a duck looked at me. Sideways. They only use the one eye at a time, villain. What’s the other one doing?`,
      replies: [
        {
          say: `Watching for the other empress.`,
          back: `*She puts down her cup so that she can laugh properly.* There’d better not be another. Oh, I’ll never sleep. All those ducks, each holding an eye in reserve. I should never have let them have ponds.`,
        },
        {
          say: `You’ve no birds at home.`,
          back: `Not one. We’ve bats, and they’ve the decency not to look. The first time I heard birds in the morning I sent for the guard. I thought someone was being tortured very prettily. I’m told it’s joy.`,
          later: `I got up before dawn, up on your mountain, to hear the birds again. If anyone asks, I was plotting.`,
        },
      ],
    },
    {
      id: "yemo_door",
      line: `There’s a door in my palace nobody will open. Courtiers walk past it with their eyes down. There’s a legend. Three men have sworn that they heard weeping. It’s a broom cupboard, darling. I’ve never had the heart.`,
      replies: [
        {
          say: `So who was weeping?`,
          back: `Me. *She says it lightly, and then seems surprised to have said it.* Once or twice. Four hundred years ago. It’s the only room with no gold on it. Brooms are very good listeners. Your move, I think.`,
          later: `I’ve told no one else about the cupboard. I had a stool put in it. There’s room for a second stool.`,
        },
        {
          say: `Who fetches the brooms?`,
          back: `Nobody! They’ve been buying new brooms for four centuries, out of sheer terror. There’s an entire ministry. *She wipes her eye with one careful knuckle.* I costed it once. I could have had another palace.`,
        },
        {
          say: `Let’s add to the legend.`,
          back: `Oh, yes. What shall it want? *She draws her chair in like a conspirator.* A single boiled egg, left on the step. Every new moon. And I’ll creep down at night and get it. You’re a wicked man.`,
        },
      ],
    },
    {
      id: "yemo_quit",
      line: `I nearly walked out just now. Did you notice? I saw how it would end, and my knees had already started. I’ve left operas that way. Treaties. Two husbands’ worth of dinners. Not my husbands.`,
      replies: [
        {
          say: `And were you right about the end?`,
          back: `That’s what is so irritating. I never stay to see. *She taps the edge of her cup, slowly.* Twelve hundred years of being certain, and I may simply have missed a great many last acts. How horrid. Play on.`,
          later: `I sat through a whole opera. To the very end. She doesn’t die! I’ve been telling people for sixty years that she dies!`,
        },
        {
          say: `What made you stay?`,
          back: `You put your tongue between your teeth. Like a boy threading a needle. I thought, well, I’ll just see what that’s about. *She looks away first, which she never does.* It wasn’t about anything. I’m still here.`,
        },
      ],
    },
    {
      id: "yemo_present",
      line: `Someone left a jar of pickled radish outside my chambers. No note. I’ve had it tested for eleven poisons, and it’s radish. Villain, I think that somebody may simply have thought that I’d like some radish.`,
      replies: [
        {
          say: `Did you like it?`,
          back: `At midnight. With my fingers. It was too salty, and I ate all of it. *Very quietly:* I don’t know whom to reward. I looked at everyone so hard today that two of them confessed to other things.`,
          later: `It was the lamp boy. The radish. His grandmother makes it. I went to thank her, and she told me I was too thin. Nobody’s ever dared.`,
        },
        {
          say: `People do like you.`,
          back: `Don’t say that where they can hear. *She arranges a sleeve that didn’t need it.* I know what to do with a knife in a pie. I’ve no idea what to do with radish. Is one supposed to… wave?`,
        },
      ],
    },
    {
      id: "yemo_age",
      line: `I found a grey hair today. The first. Twelve hundred years, and there it was, bold as a burglar. I was going to have it executed. Then I thought it might be rather lonely.`,
      replies: [
        {
          say: `Let me see it.`,
          back: `There. By the ear. *She holds quite still, head bent.* You’re not to pull it. I’ve named it. It’s called Gao. It’s going to be there for eighty years, saying the same thing.`,
          later: `Gao’s still with us. Next to my ear. I had the maid pin my hair so that he can see out.`,
        },
        {
          say: `I’ll take the blame.`,
          back: `You certainly will. I was immortal and serene, and then you came strolling in with that bow. *There is no edge on it at all.* I’d been preserved, darling. Like a plum. It’s so much nicer going off.`,
        },
      ],
    },
    {
      id: "yemo_n_clasps",
      night: true,
      line: `They fasten me into this gown at dusk, and it takes three maids. I sat all through dinner thinking about you getting me out of it alone. I had the soup twice. I couldn’t tell you what it was.`,
      replies: [
        {
          say: `I could simply cut it.`,
          back: `Barbarian. *But her breath has caught, and you both heard it.* It’s four hundred years old. A blind man embroidered it. …Which knife? No. No! Use your hands. I want to be furious with you for how long it takes.`,
        },
        {
          say: `Three maids. I’ll need till dawn.`,
          back: `Then I’ll cancel dawn. *She turns her back on you, slowly, and draws all that black hair over one shoulder.* Begin at the top. Talk while you do it. Something dull. I want to see which of us breaks.`,
          later: `Only the one maid tonight. I told her to skip every second clasp. I’m not impatient, villain. I’m efficient.`,
        },
      ],
    },
    {
      id: "yemo_n_asleep",
      night: true,
      line: `You sleep with your hand open. Did you know? Everyone I’ve ever shared a bed with slept with a fist. I lay there last night and put things in it. A ring. A plum stone. Then my own hand, to see.`,
      replies: [
        {
          say: `I felt that. I held on.`,
          back: `You did. You closed it, and said something rude about a goose, and you didn’t let go till morning. *She looks at that hand, and doesn’t quite smile.* I’d a council at dawn. I sent word that I’d been captured.`,
          later: `I’m told I sleep with my hand open now. Shu Yao saw. She says that it looked as though I were waiting for change.`,
        },
        {
          say: `Where did the plum stone go?`,
          back: `Under the pillow. I’ve planted worse things in beds. *She trails one finger down your palm and on up the sleeve.* I was awake half the night being charmed by you, and you snored through it. You owe me.`,
        },
      ],
    },
    {
      id: "yemo_n_orders",
      night: true,
      line: `I give orders from the moment I open my eyes. Put it there, hang him, more pepper. I’ve quite a craving, tonight, to be told what to do. Nicely. By someone I could have killed.`,
      replies: [
        {
          say: `Come here, then. Slowly.`,
          back: `*She comes, and takes her time, with her eyes on yours the whole way round the table.* Like this? How far? You’ll have to be specific, darling. I’ve no experience in obeying, and I mean to be terribly thorough.`,
          later: `I ordered eleven people about today, and every time I heard your voice saying ‘slowly’. The treasury report took an hour.`,
        },
        {
          say: `Sit still, and be adored.`,
          back: `Still? That’s not… You’re supposed to have me fetch things. *You begin with her wrist, and whatever clever thing she had ready goes out like a lamp.* Oh. Oh, that’s so much worse.`,
        },
        {
          say: `First: say please.`,
          back: `I don’t believe I’ve ever… *She tries the shape of it silently, and it seems to go all through her.* Please. Oh, how extraordinary. It’s warm. Give me something else to say it about.`,
        },
      ],
    },
    {
      id: "yemo_n_bath",
      night: true,
      line: `I’ve had a bath filled, and I’ve sent everyone away, and I’ve just remembered that I don’t know where they keep the towels. I’ve reigned for twelve centuries. Come and be wet with me.`,
      replies: [
        {
          say: `We won’t need towels.`,
          back: `Shan’t we? What do people do, then? Drip? On the floors? *She works off a ring, and it lands in your cup with a small, bright sound.* I’ve always wanted to drip.`,
          later: `I’ve found out where the towels live. There’s a cupboard! It’s full of them! I didn’t tell anyone. I still prefer dripping.`,
        },
        {
          say: `Finish the game first.`,
          back: `You’d leave me standing here half unpinned, for the sake of a game? Oh, you’re magnificent. I’d have done the same. *She sits, and slides one bare foot into your lap.* Very well. We’ll finish. See how long you last.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "yemo_ask_straw",
      title: `A game from long ago`,
      text: `Straws. There were twelve of us on that cart, and they gave us eleven buns. So every evening we drew for it, through the bars, and the short straw went without. *She has picked something up from the table, and is snapping it, very small.* A girl with freckles held them. I drew the long one eleven nights running. I thought that I was lucky, villain. I was rather proud. It was years before I worked it out. I was the smallest. She’d been showing me which one with her thumb. I’ve had every sort of flattery since, and nothing’s ever come near it.`,
    },
    {
      id: "yemo_ask_peril",
      title: `Your worst state dinner`,
      text: `The Marquis of the Third Pit. He meant to poison me, and so did his wife, and so did his cook. Separately. None of them had thought to mention it to the others. Three poisons, darling, in one soup. *She is beginning to shake.* They cancelled out! I had two bowls. I said that it was the best soup I’d ever had. I asked for the recipe. And they all three stood there, looking at one another, and I watched them each work it out. I’ve never laughed so much in my life. I didn’t have anyone killed. I made them write the recipe down. It really is very good.`,
    },
    {
      id: "yemo_ask_fear",
      title: `What you’d never tell the court`,
      text: `That I repeat myself. *She isn’t lounging any more.* One does, at my age. I’ve only so many stories. I tell one, and I see them laugh, and I think: did I tell them that a hundred years ago? And nobody would say. They’d laugh again. They’d all laugh till they died, and I’d never know that I had turned into a clock. So I’ll ask you for something, villain. If I tell you a thing twice, stop me. Say, ‘You’ve told me that one.’ Nobody’s ever going to love me enough to be that rude. I thought that you might.`,
    },
    {
      id: "yemo_ask_shop",
      title: `What you’d be, not an empress`,
      text: `A shopkeeper. Buttons. *It comes out so promptly that it has clearly been waiting.* I’d have ten thousand of them, in little drawers, and I’d know where every one was. People would come in cross, with one missing off their good coat. I’d say, ‘Ah,’ and go up the ladder. And they’d leave with their coat done up. That’s all. That’s the whole of it. I’ve destroyed four dynasties, and I’ve never once sent anybody home with their coat done up. There’d be a bell on the door. I’ve chosen the bell. Don’t look at me so nicely, I’ll have you flogged.`,
    },
    {
      id: "yemo_ask_firstsight",
      title: `Why you didn’t have me killed`,
      text: `I’d planned to. It was on the list, between a tax and a haircut. *She counts it off on her gilded nails.* And then you walked in, and you bowed. It was a perfect bow. I’ve seen forty thousand of them. But as you came up out of it, you looked at the wall behind me. There’s a crack in the glass, up by the third lantern. It’s been there six hundred years. No one has ever seen it, because no one’s ever dared to look anywhere but me. And you saw it, and you looked at me, and you didn’t say. I thought, oh. Company.`,
    },
    {
      id: "yemo_ask_meiying",
      title: `The best trick on Mei Ying`,
      text: `She steals my pearls, so one year I had a pair made that sneeze. *She lowers her fan, solemn as a judge.* Only a very little sneeze. Once an hour. She wore them to the Autumn Court. She couldn’t admit it, because she’d sworn they were hers. All night long, villain, from somewhere about her ears: ‘tchi.’ She blamed a minister. She blamed the wind. We haven’t any wind. By midnight she was dancing very fast, to hide it, and everybody took it for a new fashion. They still do it. The Sneezing Step. She gave them back in the morning, on my pillow, with a small knitted blanket.`,
    },
    {
      id: "yemo_ask_regret",
      title: `Something small you regret`,
      text: `There was a boy who lit the lamps. Oh, seven hundred years ago. One night he said to me, ‘You look sad, miss.’ Miss! He was new, no one had told him. And the whole corridor went down flat on its face, and I said something terribly witty. I don’t recall what. It got a laugh. He never spoke to me again. *She looks at the lamp now, not at you.* I ought to have said, ‘Yes.’ It would have been such a short conversation. ‘You look sad, miss.’ ‘Yes, I am, rather. Thank you.’ I’ve practised it since. It’s come in useful lately.`,
    },
    {
      id: "yemo_ask_tablet",
      title: `The smallest mark you ever made`,
      text: `It’s right down in the corner; you’d take it for a scratch. *She doesn’t show you. She covers it with her thumb.* You’d come a long way, and you were filthy, and forty people wanted you. And I made some remark, and you said, ‘Have you eaten?’ That was all. You didn’t want anything. You looked quite cross about it. I said that I’d dined, and I hadn’t, and you went and found me a dumpling. In your sleeve! It had fluff on it! I’ve had men set fire to cities for me, darling. I had to make the mark small, so nobody would ask.`,
    },
    {
      id: "yemo_ask_vain",
      title: `Why you dress so slowly`,
      text: `Two hours and a quarter, every day. It’s not vanity. *She lets you look at her hands, all that gold.* When they had me ready for the emperor, there was a woman who did my face, and she took so long over it. I thought she was slow. She was making it last, you see. While she was still painting, I didn’t have to go in. She’d say, ‘Not yet, not quite,’ and take it all off and start again. So. I like to take a long time. I sit there, and someone says ‘not quite yet’, and nothing bad has happened. Now I even like where I go after.`,
    },
    {
      id: "yemo_ask_n_first",
      title: `What surprised you, our first night`,
      night: true,
      text: `That you laughed. *She’s lying the wrong way round, her feet in your lap and her hair all over the floor.* I’d got one sleeve stuck. Twelve hundred years of practised seduction, and I was in there with my arm up, like a woman hailing a boat. I thought, that’s it, he’ll be polite. And you laughed, and got your head in there with me, and it was dark and hot and smelled of orchids, and I started too. I’d never laughed in a bed before. I’d done everything else in one. I made three marks in the morning. That was all three of them.`,
    },
    {
      id: "yemo_ask_n_want",
      title: `Tell me what you like`,
      night: true,
      text: `I’ve been asked that by experts, villain, and I always lied. It keeps them busy. *She walks two gilded fingers up your chest and lets them stop.* The truth’s embarrassing. I like the weight. I like it when you forget to hold yourself up. I like that noise you make, that you think you don’t. And I like it when you say my name, the plain one, no title on it, against my throat, as though it belonged to a person. The rest’s very pleasant. You’re gifted. But I’d burn all of my silks for that one word in the dark. You might say it now.`,
    },
    {
      id: "yemo_ask_n_after",
      title: `What you think about, after`,
      night: true,
      text: `Usually? Escape routes. Which vase is heaviest. *She’s smiling at the ceiling.* One lies there looking languid, and works out how one would get to the door. I did it for centuries. It was so natural that I’d stopped hearing it. And the other night, with you, I lay there and I was thinking about toast. Just toast. Whether there was any. I was halfway to wanting butter when I noticed, and I went absolutely rigid. You said, ‘What is it?’ And I said, ‘Nothing, go to sleep.’ I’ve never told a bigger lie. It was everything, darling. It was toast.`,
    },
  ],
  hers: [
    {
      id: "yemo_hers_mask",
      line: `My forfeit. That face you wear for the world, darling, the wicked one. It’s beautifully made. When do you take it off? And does it leave a mark?`,
      replies: [
        {
          say: `Here. About now.`,
          back: `*She looks at you for so long that the lamp needs trimming.* Yes. It’s in the corners of the mouth. Well, hang it by the door, next to mine. They can frighten each other while we eat.`,
          later: `You took it off before you’d even sat down, tonight. I saw. I won’t make a mark of it. I’ll just pour.`,
        },
        {
          say: `It’s mostly my own face.`,
          back: `Oh, that’s cleverer. Wear the truth, and let them think it’s a mask. *She touches her own cheek, thoughtfully.* I’ve worn mine so long I’m not certain which one I powder. Look at me and guess. No, don’t tell me.`,
        },
      ],
    },
    {
      id: "yemo_hers_bored",
      line: `Now, be careful. It’s the only question I’ve ever really wanted answered. Do I bore you? Ever? The third hour of an evening, say.`,
      replies: [
        {
          say: `Once. You explained tariffs.`,
          back: `I did! I went on and on! I saw your eyes go, and I thought, he’ll pretend. *She has seized both of your hands.* You didn’t even pretend! You yawned at an empress! That’s three marks. That’s four.`,
          later: `I’ve thirty more things to say about tariffs. I’m not going to. But I want you to know, darling, that you’re living under a threat.`,
        },
        {
          say: `Never. You’re exhausting.`,
          back: `Exhausting. *She tries it as one tries a hat.* ‘The Exhausting Empress.’ I’ll have it put on the coins. Do you know, I believe you. You look absolutely worn out. Have a plum. I’ve scarcely begun.`,
        },
        {
          say: `I like you best when you’re dull.`,
          back: `When I’m reading, do you mean? With my feet up? You were watching that? *The fan has stopped.* I wasn’t doing anything. I wasn’t doing anything, and you liked it. I’ll have to go and lie down.`,
        },
      ],
    },
    {
      id: "yemo_hers_steal",
      line: `Confess to a theft. Everyone’s stolen something. I’ve taken a throne, a pin and somebody’s recipe for soup. Don’t be grand about it. I want a small one.`,
      replies: [
        {
          say: `One of your hairpins. Last visit.`,
          back: `You didn’t. I’ve got Mei Ying on trial for that! *Her hand has gone to her hair, and stayed.* Which one? No. Keep it. Don’t tell me where. Oh, I’m going to look for it so slowly.`,
          later: `I searched you for my hairpin the moment you came in. With my eyes. You’ve hidden it well. I may need to be more thorough.`,
        },
        {
          say: `Pears. From a neighbour’s tree.`,
          back: `Were they good? *You tell her they were hard as stones, and that you ate every one.* Of course you did. They were yours. I once stole a whole orchard, and I can’t remember one pear.`,
        },
        {
          say: `I return things. Eventually.`,
          back: `How suspicious. A villain who brings things back. *She leans in and straightens your collar, and when she sits back your ring is on her thumb.* I don’t. There. Now you’ll have to visit. That’s how it’s done, darling.`,
        },
      ],
    },
    {
      id: "yemo_hers_alone",
      line: `You grieve like a man who’s had practice, villain. I’ve had a little myself. Tell me about the ones who are gone. What do you do with their birthdays?`,
      replies: [
        {
          say: `I keep them. Quietly.`,
          back: `Yes. *She doesn’t ask how many.* I have a cake sent up, and tell the kitchens it’s mine. They think I’ve thirty birthdays a year. You might come, and help. It’s an awful lot of cake.`,
          later: `There’s cake. It’s for somebody who liked terrible puns and died in a flood. You needn’t say anything. Only have a slice.`,
        },
        {
          say: `I do something they’d have liked.`,
          back: `Such as? *You tell her: a bad song, a long walk, a bowl of something burnt.* I like that far better. Old Pang would have wanted an argument with a fishmonger. I’ll go tomorrow. I’ll lose.`,
        },
      ],
    },
    {
      id: "yemo_hers_nice",
      line: `Say something nice about me. But not that I’m beautiful, or terrible, or wise. I’ve got drawers full of those. You’ve as long as you like. I’ll wait.`,
      replies: [
        {
          say: `You remember the lamp boy’s name.`,
          back: `That’s not a… everybody… *She stops, because everybody doesn’t.* It’s Wick. It isn’t even his real name. He told me and I laughed, and it stuck. I’d no idea that it showed. How dreadful. Say another.`,
        },
        {
          say: `You laugh with your whole face.`,
          back: `Only the real one. *Her fingers go up to check, as if she might have left it on.* It’s ugly, that laugh. I look like a boiled owl. I’ve hidden it for centuries. And you’ve been collecting it.`,
          later: `I left my fan at home. On purpose. If I look like a boiled owl at any point, you’ve only yourself to thank.`,
        },
        {
          say: `You cut my plums up small.`,
          back: `I do not. *She looks down. There is a small gilt knife in her hand, and a plum on your plate, in eight neat slices.* …How long have I been doing this? Villain. How long? The poisoners must never know.`,
        },
      ],
    },
    {
      id: "yemo_hers_n_dare",
      night: true,
      line: `I won, so you’re mine until the lamp goes out. Tell me something you’ve thought of doing to me, and been too well brought up to mention.`,
      replies: [
        {
          say: `Whisper it in her ear.`,
          back: `*She listens. Colour climbs from the lace to her hairline, and the fan slides off her knee.* With the crown on? In the actual… Oh, you beautifully brought up man. Get your coat. We’ll need to bribe the guard.`,
          later: `I’ve been in that hall all day, darling, looking at that chair, and thinking of what you whispered. I sentenced nobody. I couldn’t concentrate.`,
        },
        {
          say: `Brush your hair. For an hour.`,
          back: `My hair. Only that? I’d braced for something wicked. *She fetches the brush herself, and sits down on the floor between your knees, and is quiet.* Go on, then. Ruin me.`,
        },
        {
          say: `Make you beg. Kindly.`,
          back: `Kindly. I’d like to see you try. No, I really would. *She leans across and blows out one lamp of the two.* I should warn you, I hold out for a very long time. I hope.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "yemo_wish_stall",
      title: `One night as a shopkeeper`,
      text: `There’s a stall empty, under the sixth rib. I walked past it twice. Then again, in case it had been let. *She fiddles with a plum stone.* One could fit a counter in it, and some little drawers. For buttons. If I took it, they’d all come and bow, and nobody’d want a button at all. It’d have to be somebody else’s. Somebody with a hat. It’s a very stupid thing to want, villain. I’ve written down the opening hours.`,
      gift: `Rent the stall`,
      granted: `*It opens at the lighting of the lamps: BUTTONS, says the board, and nothing else.* *Behind the counter is a stout widow in a brown hat, with a squint. She has forgotten to take the gold off her nails.* *A porter argues with her over a copper. She argues back, and wins, and is so happy that she gives him the copper.* *Near closing, a child comes up with his coat hanging open.* “Ah,” *says the widow, and goes up her little ladder, and comes down with a blue one, and sews it on herself, badly.* *He goes off all done up to the chin.* “Did you see?” *says the Empress of the Velvet Abyss, holding your sleeve very tightly.* “Did you see his coat?”`,
    },
    {
      id: "yemo_wish_orange",
      title: `An orange tree`,
      text: `The light comes down the Rain Shaft at noon, about so big. One could stand a tree in that. In a tub. *She draws it on the table with one nail.* An orange. A carter threw me half of one once, through the bars, on the way south. I’ve had cartloads since. They come off a plate. I’d like one that was there because I’d remembered to water it. It would die, of course. Forget I said it.`,
      gift: `Bring her the tree`,
      granted: `*It comes down the shaft on the old chains, in a blue tub, turning slowly, with every leaf on.* *She stands underneath with her arms half out, as if to catch it.* *There are wheels on the tub, because the light moves. Old Minister Gao is named Keeper of the Orange, and at noon each day he pushes a small tree one foot to the left with enormous dignity.* *She waters it herself, out of a crown.* *It sulks. It drops nine leaves. Then one day she sends for you, and there it is: green, hard, the size of a thumbnail.* “It’s hideous,” *she breathes. She has not let go of your hand.* “Nobody is to touch it. Nobody is even to look at it. Isn’t it wonderful?”`,
    },
    {
      id: "yemo_wish_portrait",
      title: `One honest portrait`,
      text: `There are four hundred and six portraits of me. I’m magnificent in all of them. I walked down the gallery, villain, and I couldn’t find anybody I’d met. *She smooths an eyebrow.* They’re frightened, poor things. There’s an old woman who draws people at the surface markets, for a copper. She’s rude to them. She gave a magistrate his own nose. I’d only like to know, once, what I look like when I’m not being looked at.`,
      gift: `Hire the rude painter`,
      granted: `*The old woman has no teeth and does not bow.* “Sit there. Not like that. Like you’ve got a backside.” *Behind the curtain a courtier faints.* *For an hour there is only charcoal, and,* “Stop doing that with your mouth.” *The old woman bites her copper and goes.* *Ye Mo turns the paper.* *A woman on a stool, one shoe half off, with lines by her eyes. She is looking at something just past the edge of the paper, with her whole plain, tired, delighted face.* “Who is that?” *she says, and then she looks where the woman in the picture is looking, which is where you were sitting.* “Oh,” *says Ye Mo.* “That’s who it is.” *It hangs by her bed, the only one she has never had framed.*`,
    },
  ],
  dress: [
    `You’ve chosen the plain one? Grey? With pockets? Darling, the court will go blind looking for the trap. I’m thrilled.`,
    `That scrap? It’s four ribbons and a rumour. Very well. A debt’s a debt. I hope you’re not planning on winning anything.`,
    `Oh, you have a good eye. I wore that to a funeral once, and the widower proposed. Next time, then. Bring your nerve.`,
  ],
  peek: {
    offer: [
      `You’ve earned a vice, villain. *She rises, and it takes her a long and lovely time.* I’m going behind that curtain. Tell me what I’m to come out in. Don’t rush; I dislike being rushed.`,
      `I’ve a room full of things that were given to me by people who hoped to see them on. Nobody ever has. One of them’s yours to look at. Which?`,
      `Shu Yao helped me choose what to bring tonight, and she’s still blushing, and she’s a ghost. What shall it be, darling? You decide. I’ll deny nothing.`,
      `A prize for a man who made me stay to the end. I’ve something quite disgraceful in mind. I’ve several. Choose one, and let me watch your face when I’m in it.`,
    ],
    after: [
      `There! That’s the look. Four hundred men have written poems about that look, darling, and yours is the first that I ever wanted to earn.`,
      `You’re thinking that’s a trick of the light. It isn’t. You may come and check. Bring the lamp.`,
      `Mm. Stay just as you are. I caught my heel in the curtain as I came out, and you never noticed. It’s the most flattering thing that anyone’s ever done.`,
      `Shall I go and change back? No? *She counts your heartbeats, two fingers at your wrist.* Oh, villain. I ought to have done this instead of wars.`,
    ],
    hints: [`Whatever I’d wear for nobody`, `The disgraceful one`, `Something an empire was promised`, `What I sleep in, when I sleep`, `Something you’ll have to lean closer for`, `My choice, darling. Trust me`],
  },
};
