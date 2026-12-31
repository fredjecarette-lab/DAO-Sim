// Saintess Xing Lan at the game table: an oracle who could look at the ending, and has promised herself not to.
// Canon: realmHalls/starfall_celestial_court.ts (Rou’s betting book, Mo Qing, the lamp rota in Fallen Star Village, the
// clay toad), walkTidbits (little toad, the pedlar’s book). Her ageing again is mentioned at the late table only.
import type { TableWords } from "./types";

export const TABLE_XINGLAN: TableWords = {
  id: "xinglan",
  love: ["four", "tiles"],
  poor: "crane",
  pick: {
    tiles: "Finding two alike in a crowd. I did it with stars for a living. Try to keep up, Sect Master.",
    four: "Four in a line is only a constellation with no imagination. I’ll have you by the Plough.",
    draughts: "Everything goes forward and nothing may go back. Heaven would love it. Let’s play it badly on purpose.",
    shogi: "Mo Qing taught me this one, and regretted it for a century. Go first. You’ll need it.",
    crane: "No. It flutters. It goes wherever it likes. I can’t read it at all. Oh, fine, give it here.",
    pitch: "I know the angle, the weight and the wind. My arm has never read any of the books.",
  },
  greet: {
    first:
      "Rules first. I can read how a game ends, so I’m going to sit on my hands and not look. If my eyes start to glow, throw something at me. I’ve brought hazelnuts for the purpose.",
    day: [
      "You’re going to say ‘good’ something. Go on. Oh. You just smiled. That wasn’t on my list.",
      "I’ve already apologised to Rou for whatever this does to her betting book. Sit down.",
      "I had a wager with myself about which sleeve you’d have ink on. Both. I owe myself a pear bun.",
      "I haven’t peeked. I want that recorded. I stood outside the door for a while, not peeking.",
      "Sit there, please. No, there. The lamp was in the way of your face, and I need it for research.",
    ],
    night: [
      "I’ve sent the star-maidens to bed and told them I’d be reading. It’s nearly true, {name}. Come where I can see you.",
      "I don’t know what happens tonight. I keep saying it aloud. It’s the most indecent sentence I own.",
      "My hair’s down, and I’ve lost a shoe somewhere on the stairs. I left it. Let it have an adventure as well.",
    ],
    soon: [
      "Again? I’d put you down for next week. I’m so pleased to be bad at this.",
      "You’ve been gone long enough for one cup of tea. I made two. I refuse to discuss why.",
      "Rou offered nine to one against you coming back today. I now own Rou’s good umbrella.",
    ],
    missed: [
      "Days, Sect Master. I could have looked to see when you’d come. I want you to know what it cost me not to.",
      "Every time the step rang, I decided it was the cook. It was. It was the cook eleven times. Sit down.",
      "I kept your place in the book with a hairpin. My hair’s been in my eyes since. I’m not complaining, I’m reporting.",
    ],
    afterWin: [
      "You beat me. I didn’t see it coming for a single instant, and I’ve told everyone. Even the horses.",
      "I went over our last game with three apprentices. They say you got lucky. I said, ‘Yes! Isn’t it marvellous?’",
      "I’ve sulked, I’ve recovered, and I’ve had a nap. Lose to me now, please, so we’re even.",
    ],
    afterLoss: [
      "I won last time, and I swear I didn’t look. I’ve been swearing it to the kettle. Do you believe me?",
      "You’re back, after how I beat you? That’s either courage or poor memory. I like both.",
      "I brought hazelnuts for the loser. I ate them. So really we both lost last time.",
    ],
  },
  checkIn: {
    ask: [
      "How was your day? I could look. I’m asking instead, and you can take as long as you like.",
      "Everyone brings me the end and wants to know what it means. I’d like the middle. What was today like, Sect Master?",
      "You came up the last ten steps slower than usual. I counted. I’m not guessing why. I’m asking you.",
    ],
    moods: {
      good: {
        say: "Good, actually. Really good.",
        back: "Don’t tell me why yet. Let me have a moment of not knowing. *She shuts her eyes, enjoying it enormously.* All right. Now. From the beginning, and leave in the pointless parts.",
        later: "You had a good day, last time. I wrote it in my almanac, as weather: ‘Fair, all through.’ How’s the forecast now?",
      },
      tired: {
        say: "Tired. Right down to the bone.",
        back: "Then we’ll play slowly, and I’ll say everything twice. *She pushes her own cushion behind your back.* If you fall asleep in the middle, I’ll finish the game for you, and tell you honestly who won.",
        later: "You nearly fell asleep on your fist last time. I watched for a while. I’d expected it to be dull. Better today?",
      },
      rough: {
        say: "Rough. I don’t want to talk.",
        back: "Then I won’t ask. I had three clever things to say, and I’m putting them back. *She moves round to your side and leans, lightly, against your arm.* There. This isn’t talking.",
        later: "You didn’t want to talk last time, so I haven’t mentioned it. This is me not mentioning it. I’ve saved you the end of the bench.",
      },
      missed: {
        say: "Long. I kept missing you.",
        back: "You can’t simply say that to a person. *She has gone pink to the ears.* I’ve read four thousand compliments, and not one of them was just, well, information. Me too. That’s my whole answer. Me too.",
        later: "You said you’d missed me. I’ve been carrying it about like a stolen bun. It’s still warm, if you’d like to know.",
      },
    },
  },
  quips: {
    yours: [
      "I didn’t foresee that. Do another.",
      "Oh! No, wait. Oh, that’s horrid.",
      "That was either genius or your elbow.",
      "I had four guesses. You found a fifth.",
      "*She claps once, and looks at her hands as if they’d betrayed her.*",
      "Rou’s going to make a fortune on you.",
    ],
    hers: [
      "I didn’t peek. That was just me being good.",
      "You’ll say ‘ah’. There it is.",
      "I’d correct your mistake, but I’m using it.",
      "It’s written all over your face, and I read quickly.",
      "Too much? I can be less brilliant. I’ve never tried.",
      "Take that, unpredictable man.",
    ],
    think: [
      "I’m not looking ahead. I’m looking at the ceiling. It’s different.",
      "You breathe in twice before you do something mad.",
      "If I’m humming, it’s so I don’t hear the future.",
      "*She takes a hazelnut, offers it, and then eats it herself.*",
      "Your eyebrows are having an argument. The left one’s winning.",
      "Whenever you like. I’ve five hundred years’ practice at waiting for men to finish.",
    ],
    ahead: [
      "I’m winning, and I don’t know if I’ll keep winning. My stomach hurts. I love it.",
      "Do something surprising. Quickly. I’m starting to see how this goes.",
      "I could be merciful. I looked it up once.",
      "Don’t sigh like that. I’ll feel sorry for you, and my game will suffer.",
    ],
    behind: [
      "Is this what heroes felt like on my stair? I’d apologise, but no.",
      "I refuse to look. I refuse. How bad is it?",
      "I’m losing in real time. Nobody warned me it had real time in it.",
      "Say something kind. No, don’t. Say something false.",
    ],
    night: [
      "You’re staring at the ribbon. The ribbon’s flattered.",
      "I know nine constellations on your back. Turn round and I’ll check.",
      "Every time you lean forward, I forget what I was counting.",
      "I had a plan. It was a good plan. Then you rolled your sleeves up.",
      "Don’t whisper, {name}. I lose whole sentences.",
      "I’d like to stop playing. I’d also like you to have to ask me to.",
    ],
  },
  lost: [
    "I lost, and I never saw it! *She’s on her feet.* I sat here the entire time without an inkling! Again. Do it to me again.",
    "Well, that’s humiliating. Do go on standing there looking pleased. No, really. I’m memorising it.",
    "You won. I had my eyes shut for the last bit, so you’ll have to tell me how. Use your hands.",
    "Beaten by the only man in the world who isn’t written down. I’d frame it, if it would hold still.",
  ],
  won: [
    "I won! Without looking! Check my eyes, they’re not glowing. They’re hardly glowing. It’s the lamp.",
    "That was all me. No stars, no draft, one cold cup of tea. I feel about nine feet tall.",
    "Mine. You had me worried for a bit there. I’d forgotten that worry had bubbles in it.",
    "I’d comfort you, but I’m too busy being insufferable. Give me until the end of this biscuit.",
  ],
  draw: [
    "Nobody won. I’ve read ten thousand endings, and not one of them had the nerve.",
    "A tie. Rou doesn’t even keep odds on a tie. She’ll have to lie down.",
  ],
  talks: [
    {
      id: "xinglan_parcel",
      line: "There’s a parcel on my desk. It’s been there four days. No name, brown paper, and a string with a bad knot. I could know what’s in it with half a glance, and I haven’t. It’s wonderful. I walk round it.",
      replies: [
        {
          say: "Shake it. Just a little.",
          back: "Shake it! Like a bandit? *A pause in which she is visibly already shaking it.* It would either rattle or it wouldn’t, and then I’d know something. Oh, that’s wicked. I’m going to do it tonight.",
          later: "I shook it. It rattled, and then it squeaked. I put it down very gently and left the room. I’ve never been happier.",
        },
        {
          say: "Never open it.",
          back: "*She puts her hand to her chest.* Never. Just have it there, being anything at all. A teapot. A very small horse. Do you know that you’re the first person who’s understood about the parcel?",
          later: "It’s still shut. I’ve given it a cushion. The apprentices bow to it now, and I haven’t the heart to stop them.",
        },
        {
          say: "It’s from me. Open it.",
          back: "It is not. *She studies you.* Is it? You’ve a completely honest face, and you’re using it to do something awful. Now I don’t know what’s in it, or who sent it. That’s two presents.",
          later: "It wasn’t from you! It was forty candle-ends and a note from the chandler. I was thrilled. You’re a liar, and I was thrilled.",
        },
      ],
    },
    {
      id: "xinglan_bird",
      line: "A wagtail’s built her nest in the third astrolabe, right on the ring that tracks the Wanderer. If the ring turns, the eggs fall out. The astrologers want her moved. It’s been two weeks since anyone knew where the Wanderer is.",
      replies: [
        {
          say: "Stop the ring. Let her stay.",
          back: "I did, an hour before they asked. I told them the Wanderer was on holiday. One of them wrote it down. Four eggs, Sect Master, speckled, and not a star in the sky has complained.",
          later: "Three of the eggs have hatched. The Wanderer’s still on holiday. I had a letter from a sect in the west asking whether it’s contagious.",
        },
        {
          say: "Do you know if they’ll hatch?",
          back: "I could. I got as far as the ladder. Then I came down again and brought her some crumbs instead. If you don’t know, you go and look every morning. I think that may be the point.",
          later: "They hatched. I found out by being pecked. I’d recommend it over prophecy to anyone.",
        },
        {
          say: "Name her Head Astrologer.",
          back: "She’s more punctual than the last one, and she’s never once told me my duty. *She’s trying not to laugh.* She’d need a robe. No. She’d need a very small hat. Don’t let me do this.",
          later: "She has the hat. It’s an acorn cup. Two elders have resigned, and she’s laid another egg.",
        },
      ],
    },
    {
      id: "xinglan_steps",
      line: "I can tell you by your feet. You skip the third step from the top, you always have, and you clear your throat on the landing as if you were about to be brave. Nobody writes that sort of thing down, so I have.",
      replies: [
        {
          say: "What do you do when you hear it?",
          back: "Sit down quickly and pick up a book, so that I can look up from it. *She winces.* That was meant to stay in here with me. It’s been upside down twice. You never said.",
          later: "I heard you on the landing. The book’s the right way up. I’d like that noticed.",
        },
        {
          say: "The third step is loose.",
          back: "It’s what? *She stares.* I built a whole theory. I thought it was your childhood. I have a page and a half on it, with a diagram. Sect Master, I’ve been moved by a loose step.",
          later: "The mason offered to mend the third step. I nearly bit him. It’s staying as it is.",
        },
        {
          say: "I’ll walk differently tomorrow.",
          back: "You wouldn’t. *She’s already delighted.* I’d be sitting there, with the wrong face on, thinking it was the cook, and it would be you. Do it. Don’t tell me when. I’ve already forgotten you said it.",
          later: "You hopped. You hopped up the last six steps on one leg, and I thought that we were being invaded. Ten out of ten.",
        },
      ],
    },
    {
      id: "xinglan_lovesick",
      line: "Little Shu from the lower archive asked me to read whether the lamp-boy likes her. I’ve read the fall of nine dynasties, and I was out of my depth. She was holding a bun shaped like a swan. I think it was a swan.",
      replies: [
        {
          say: "Tell her to give him the bun.",
          back: "That’s all? There’s no chart? You hand over a lumpy swan and just stand there, with your whole face showing? *She shivers.* People do that? On purpose? Soldiers get medals for less.",
          later: "Shu gave him the swan. He said, ‘Is it a boot?’ She laughed so hard that he’s in love. No chart in the world would have got there.",
        },
        {
          say: "Did you look?",
          back: "No. My eyes began to glow, and I bit my tongue until they stopped. She doesn’t want to know. She wants him to turn round. I’m a bit late in working out the difference, but I’ve worked it out.",
        },
        {
          say: "How would you have asked me?",
          back: "Badly. With footnotes. *Her eyes slide away to the side of the lamp.* I’d have made you a bun shaped like something, and then I’d have corrected it in front of you. Consider yourself spared.",
          later: "I made you a bun. It’s a wolf. If you say ‘boot’, Sect Master, I shall never recover.",
        },
      ],
    },
    {
      id: "xinglan_chew",
      line: "Rou eats raw carrots while she copies charts. Crunch. I’ve faced down ninety-six heroes, and I had to leave the room and stand in the broom cupboard. What’s the smallest thing that makes you want to end the world?",
      replies: [
        {
          say: "People who hum one line, for ever.",
          back: "I do that. *Horror dawns.* I do that so as not to peek! I’ve been doing it since you sat down. You’ve sat there in torment, being polite! You ought to have thrown a hazelnut.",
          later: "I’ve learned the second line, for your sake. It’s worse. We’re going to have to live through it together.",
        },
        {
          say: "“As I was saying,” when they weren’t.",
          back: "Elder Gan! You’ve met Elder Gan. He once ‘as I was saying’-ed me through an entire eclipse. I missed it. It was behind him. I could see a sort of red glow round his hat.",
        },
        {
          say: "Nothing. I’m very patient.",
          back: "Your eye just twitched. *She leans in, fascinated.* It’s something. It’s something recent. Is it me? It isn’t me. I’ll find it, Sect Master. I’ll find it and I’ll have it embroidered.",
          later: "I’ve got it. It’s cups without saucers. I put one out as bait, and you moved it without even looking.",
        },
      ],
    },
    {
      id: "xinglan_peekask",
      line: "Awful question. If I could look ahead and see one thing for you, just one, and it was free, would you want it? Everybody always says yes, before I’ve got to the end of the sentence.",
      replies: [
        {
          say: "No. I’d rather be surprised.",
          back: "*She lets out a breath she seems to have been holding for several centuries.* Good. Nobody’s ever said no. I’d a whole speech ready about why you shouldn’t. I don’t know where to put it now. Have a hazelnut.",
          later: "You said that you’d rather be surprised. I’ve thought about it every day. I looked at nothing, and I got a wagtail, a bun and you.",
        },
        {
          say: "Is there cake at supper?",
          back: "Is there cake. The whole river of time, and he asks if there’s cake. *She laughs until she has to put down her cup.* I don’t know! Let’s not find out! Let’s sit here and be in agony!",
          later: "There was cake. I want you to know that I hid in the pantry behind it, waiting for your face.",
        },
        {
          say: "Only whether you’re happy in it.",
          back: "You’re not meant to ask about me. It’s never about me. *She turns her cup round and round.* I’ll tell you without looking. In the bit I can see from here, which is this table, yes.",
        },
      ],
    },
    {
      id: "xinglan_window",
      line: "My window opens. I took the seal off it myself, with a chisel. And I still knock on the glass before I touch it, to be polite, like a guest. I noticed this morning. Isn’t that stupid? It’s my window.",
      replies: [
        {
          say: "Bang it open. I’ll listen.",
          back: "Bang it. *She thinks about this.* It’d echo. It would frighten the doves, and Archivist Lian would drop something. *Slowly, like a cat finding cream:* She’d drop something expensive. Tomorrow. At dawn.",
          later: "Did you hear it? Dawn, both shutters, as hard as I could. I broke a hinge. Nobody’s ever been so proud of a hinge.",
        },
        {
          say: "It isn’t stupid at all.",
          back: "You didn’t even stop to think. You ought to have paused; I’d have believed you less. *She’s quiet.* I also ask the door. There, that’s the rest of it. I’ve never told anyone about the door.",
          later: "I didn’t ask the door today. I just went through it, talking. I was on the landing before I noticed.",
        },
        {
          say: "What does the window say?",
          back: "‘Do come in.’ It has lovely manners. *She catches herself.* Now you’ve made it a person, and I’ll have to thank it. You did that on purpose, and I feel much better.",
        },
      ],
    },
    {
      id: "xinglan_orange",
      line: "I bet you a hazelnut that you’ll peel that orange in one long piece and look round for someone to show. *A pause.* I didn’t look ahead for that. I just know you. It feels completely different. I’d no idea.",
      replies: [
        {
          say: "Different how?",
          back: "The other way, it’s cold, and it’s already over. This way I think, ‘he will, he will’, and then you do, and I could cheer. Peel it, Sect Master. I’ve a hazelnut riding on you.",
        },
        {
          say: "Then I’ll tear it to bits.",
          back: "You wouldn’t. You love that peel. *She watches the first piece come away with real distress.* Stop! I take it back! I’ve ruined an orange with prophecy. This is exactly how we lost the Willow Dynasty.",
          later: "I’ve brought you a new orange. I’m not saying a word. I’m not even looking. Is it in one piece?",
        },
        {
          say: "Look. One piece.",
          back: "*She cheers, before she can stop herself.* It’s like a little road! Give it here, I’m going to wear it. Nobody’s ever let me put anything on my head that wasn’t silver.",
          later: "I dried that orange peel. It’s hanging in the window, and it goes round when the door opens. It’s my favourite astrolabe.",
        },
      ],
    },
    {
      id: "xinglan_palm",
      night: true,
      line: "Give me your hand. I’m going to read your palm, and I’m warning you now, {name}, that I’m going to make up every word. This line’s your heart. This one’s your supper. And this one goes up your sleeve.",
      replies: [
        {
          say: "How far up does it go?",
          back: "It’s hard to say, in this light. Past the elbow. It’s a very significant line. *Her fingertips are cool, and not at all steady.* You’d better take the sleeve off. I’m a professional.",
          later: "I never finished reading your palm. I got as far as your shoulder, and the scholarship fell apart.",
        },
        {
          say: "And what does it say?",
          back: "It says that a woman with cold hands is going to kiss you on the inside of the wrist. *She does.* Look at that. It came true. I’m wasted on dynasties.",
        },
        {
          say: "Now let me read yours.",
          back: "Mine? No one’s ever… *She gives it to you as if it might be marked.* Don’t be kind. Be specific. Oh. Oh, is that how it’s done? Read it again. You went over a very important part too fast.",
        },
      ],
    },
    {
      id: "xinglan_firstmove",
      night: true,
      line: "I’ve got a theory that whoever wins this kisses first. I’ve another, that whoever loses does. I’ve been sitting here for some time trying to find a theory in which we have to finish the game.",
      replies: [
        {
          say: "Come here and test them.",
          back: "Both? In what order? No. Don’t say. *She’s already half over the table, one sleeve in the tea.* I’d like it entered that I moved first, and that I’d no idea I was going to.",
          later: "The results of last time’s experiment were inconclusive, {name}. I made notes. We’ll have to repeat it, and more than once.",
        },
        {
          say: "Finish it. Make me wait.",
          back: "You want me to win while you look at me like that? *She fans herself with a score sheet.* Fine. I’ll be cool. I’ll be glacial. What was I doing? Whose move was it? What are games?",
        },
        {
          say: "I was hoping you’d never notice.",
          back: "I notice everything! It’s my whole trouble. I noticed when you moved your cushion, and I noticed why, and I moved mine. You didn’t notice that. So I’m winning, really.",
        },
      ],
    },
    {
      id: "xinglan_hairpins",
      night: true,
      line: "Six pins. That’s all that’s keeping my hair up. I thought that you might like to take one out each time I say something you didn’t expect. I’ll be honest: I’ve prepared nothing. I’m terrified.",
      replies: [
        {
          say: "That was unexpected. One.",
          back: "That one counted? *A long dark coil slides down over her shoulder, and she shivers as if it were water.* Oh, you’ve very quiet fingers. Two, then. I’m not wearing anything the Court would recognise under this.",
          later: "I found the sixth pin this morning. It was in your boot. I’ve decided not to investigate the route.",
        },
        {
          say: "I want all six at once.",
          back: "That’s cheating. That’s simply wanting. *She bows her head for you all the same, smiling into her collar.* Five hundred years of nine crossings and forty pins, and nobody ever once was in a hurry.",
        },
      ],
    },
    {
      id: "xinglan_older",
      night: true,
      line: "Look, here, in the lamplight. No, closer. By my eye. There’s a crease when I laugh. It’s new, and it’s yours; you were there, you were being ridiculous about a goose. I’ve been showing it to people.",
      replies: [
        {
          say: "Let me kiss it.",
          back: "*She holds perfectly still for it, like someone having a medal pinned on.* You’ll make it deeper. Good. I want it deep. I want to be a map of all the stupid things you’ve said to me.",
          later: "The crease has a friend, {name}. Other side. That one was the orange. Come and be introduced.",
        },
        {
          say: "It suits you. Everything does.",
          back: "I was called beautiful for five centuries, by people who’d never seen me sneeze. Then you say ‘suits you’, and I want to climb into your robe. Move over. I’m going to. I’m cold, that’s all. That’s nearly all.",
        },
        {
          say: "What did I say about a goose?",
          back: "You said that it had ‘the eyes of a creditor’. I had to hold on to a gate. *She’s off again, helpless, one hand flat on your chest.* Stop it. No, don’t. Do the walk. Do the goose’s walk.",
        },
      ],
    },
  ],
  asks: [
    {
      id: "xinglan_burntsoup",
      title: "Your first prophecy",
      text: "I was six and a half. I told Cook Wan that he’d burn the soup on Thursday. So on Thursday he stood over the pot all day and never took his eyes off it, and he was so worried that he didn’t smell his own sleeve. *She covers her face.* His sleeve burned, and he put it out with the soup. The Court had it carved on a plaque: ‘The First True Seeing.’ Nobody would let me say sorry. I used to leave him my honey sweets on the windowsill, one a week, and he used to leave me the bowl to scrape. We never spoke of it once.",
    },
    {
      id: "xinglan_ladle",
      title: "Some gossip about the stars",
      text: "Oh, I’ve got such gossip. You know the Emperor’s Crown, the bright one, that all the generals salute? It was the Frying Pan. For nine thousand years! It has a handle. You can see that it has a handle. Then some emperor paid the Court eleven carts of silk to have it renamed, and they said the handle was ‘a ribbon of glory’. *She leans in, thrilled.* And the little faint one beside it, that no one ever asks about, was the Egg. They forgot to rename it. It’s still in the catalogue, page six hundred: ‘Egg.’ So all over the world, generals are saluting breakfast.",
    },
    {
      id: "xinglan_whistle",
      title: "Something you can’t do",
      text: "Whistle. I can’t whistle. I’ve read a treatise on it. I know where the tongue goes, I know the pressure of the air, and what comes out is this. *A small, damp, tragic noise.* You see! The stable boys do it without thinking. Bao could do two notes at once, and the grey mare would come across a whole field to him. I used to stand at my window with my lips pushed out like a carp, and practise until I was dizzy. If I ever manage it, Sect Master, you’ll hear it wherever you are. I’ll be the one falling off something.",
    },
    {
      id: "xinglan_pots",
      title: "What your mother made",
      text: "Pots. Fat brown ones, for pickles, nothing you’d look at twice. She let me push my thumb in while they were wet. She’d say, ‘There, now it’s got a belly button.’ So somewhere out there are pickle jars, five hundred years old, with a six-year-old’s thumb in them. *She turns your cup over, looks underneath it, and puts it back.* I always look. At inns, in markets, at the Empress’s own table once, in front of ambassadors. I’ve never found one. It doesn’t matter. I like that there’s something I look for because I want to, and that might just be there.",
    },
    {
      id: "xinglan_dull",
      title: "A fear you’ve never said",
      text: "That I’m boring. Don’t laugh, I’m being brave. People came to me because I knew things. I’d say something awful and accurate, and they’d go white, and that was conversation. Take that away, and who’s left? A woman who likes hazelnuts and has opinions about string. *She lines up three shells on the table, very neatly.* The first time I came to sit with you and didn’t look ahead, I’d nothing prepared at all. I thought, he’ll see it now, there’s nobody in here. And you asked me about the string! You asked a second question about the string. I went home and cried like a drain.",
    },
    {
      id: "xinglan_inn",
      title: "A dream without stars",
      text: "An inn. On a bad road, a muddy one, where the carts get stuck. I’d have six rooms, and a dog who’s useless, and I’d stand behind the counter in an apron, and the door would open. And I wouldn’t know who it was! *She’s sitting on her heels by now, with her hands going everywhere.* It could be a tax man. It could be a bride running away. It could be two sisters who aren’t speaking, and there’s only one bed left. I’d say, ‘Goodness, you’re wet, come in,’ and I’d mean it. Every night. A whole life made out of the door opening. Would you carry the bags?",
    },
    {
      id: "xinglan_moqingcheat",
      title: "Mo Qing’s worst secret",
      text: "He can’t find north. He can, by the stars, naturally. He could find you the north of the moon. But put him indoors, and he’s gone. When I was seven he set off to fetch me a book, and I found him two hours later in the laundry, explaining eclipses to a woman with a mangle. He’d been too proud to ask. *Her mouth is doing its best to stay straight.* So I drew him little chalk arrows, low down on the skirting, where only I’d know. He never said a word. When I was grown I went to rub them out, and somebody had been going over the chalk.",
    },
    {
      id: "xinglan_thirteenth",
      title: "The month nobody mentions",
      text: "There were thirteen months, once. I’m serious! The third Grand Astrologer owed money to every wine merchant between here and the sea, all of it due on the first of the thirteenth month. So he stayed up one night with a bottle and a ruler, and in the morning he announced that Heaven had revised the year. *She’s nearly crying with laughter.* And nobody dared to argue! The merchants went and bowed to him! That’s why you always feel as if you’ve lost a few weeks somewhere. You have. They’re in a drawer in my archive, thirty perfectly good days, labelled ‘Misc.’",
    },
    {
      id: "xinglan_wavingback",
      title: "What you do when I leave",
      text: "I go up to the window and watch you walk down. I expect you knew that. What you don’t know is that I talk to you. I say all the things I ought to have said an hour earlier, the good answers, the witty ones, to the top of your head. ‘Oh yes? Well, so is your goose.’ *She’s pink, and doggedly going on.* And I wave when you’ve gone round the bend and can’t possibly see. I was off waving for a long time. So if you ever feel something silly on the back of your neck, about the ninth turn, that’ll be me.",
    },
    {
      id: "xinglan_secretwant",
      night: true,
      title: "What you’d never write down",
      text: "I’ve a page for you in my own hand, and there’s one line I left blank. I wrote, ‘I like it when he,’ and then I sat there until the ink dried on the brush. *She comes round the table on her knees and says the rest against your ear, in a very small, exact voice, with a subordinate clause.* There. You see why I couldn’t. Qing Mo reads my drafts. *She doesn’t go back to her side.* I’ve said it now, so it’s out in the world, and I can’t foresee what you’ll do about it. That’s a hint. I’ve never given one before. Was it all right?",
    },
    {
      id: "xinglan_awake",
      night: true,
      title: "What you do while I sleep",
      text: "Research. You sleep like something that’s been dropped from a height. You’ve a mole behind the left ear that you don’t know about, and you do know about it now, damn. *She touches it, to be sure.* You say things. Last time it was ‘not the blue one’. I lay there till dawn wondering what the blue one was. I put my cold feet on you, and you didn’t even wake up, you just made room. I’ve read every love story Heaven ever wrote, {name}, two thousand and six of them, and not one had a man in it who moved his legs over in his sleep.",
    },
    {
      id: "xinglan_undone",
      night: true,
      title: "How to win you over",
      text: "You mustn’t tell anyone; I’d be ruined. It isn’t poetry. It isn’t the shoulders, though they do help. It’s when you stop halfway. When you’ve got one ribbon undone, and your mouth’s just there, and you wait, and I don’t know. *Her voice has dropped to almost nothing.* I can feel my whole head go quiet. It’s never quiet in there. It’s like a hall when they put the lamps out. I’d give you the Court, the stair and both the good telescopes, for as long as you can make that last. *She looks at you, enormous-eyed.* You’re doing it now. You’re waiting. That’s so unfair.",
    },
  ],
  hers: [
    {
      id: "xinglan_useless",
      line: "I get a question. I want something really useless about you. Not a battle, nothing with a sword in it. Something that nobody would ever bother to write down.",
      replies: [
        {
          say: "I name the kitchen’s dumplings.",
          back: "You name them? And then you eat them? *Her hand has gone to her mouth.* That’s monstrous. What was the last one called? No, wait. Tell me his whole life. I want to be properly upset.",
          later: "I had dumplings yesterday. I called one Gerong. I couldn’t do it, Sect Master. He’s in a drawer.",
        },
        {
          say: "I count stairs. Always.",
          back: "*She puts both hands flat on the table.* How many have I got? No! There’s a thing about my stairs, and I can’t tell you what. Oh, but what do you get? No, don’t. Oh, I like you so much.",
          later: "I’ve been counting stairs with you ever since. I did the cellar ones. There are thirteen, and one’s only a brick.",
        },
        {
          say: "I can’t fold a map.",
          back: "None of us can! The Court has nine hundred, and they’re all in balls. It’s our great shame. *She’s radiant.* Welcome, brother. We meet on Thursdays, and we never find the place.",
          later: "I’ve sent you one of our maps, Sect Master. Don’t try to open it. It’s just for company.",
        },
      ],
    },
    {
      id: "xinglan_scared",
      line: "I won, so I’m asking. When were you last frightened? Not brave-frightened. The sort where your knees have their own ideas. I’ll go first, if it helps: a ladder, on Monday.",
      replies: [
        {
          say: "Someone was late coming home.",
          back: "Oh. Yes. *She doesn’t joke.* When you listen so hard that the quiet starts making noises. I’ve sat at that window. I’d no idea anyone sat at the other end of it. Next time, send a bird. We’ll listen together.",
          later: "Is everyone home? I thought I’d ask it first today, before anything else.",
        },
        {
          say: "You, at the top of the stair.",
          back: "Me? I was being magnificent! I’d practised in the glass. *Slowly, wonderingly:* I was so frightened that I’d locked my knees. If you’d said ‘boo’, we would both have gone all the way to the bottom.",
        },
        {
          say: "Tell me about the ladder.",
          back: "Four rungs up, I looked down, and then I simply lived there. Rou talked me off it with a carrot. That was a good dodge, by the way. I saw it. I’ll ask you again.",
          later: "I’m still owed an answer, you know. You dodged me with my own ladder. I’ve been admiring it for days.",
        },
      ],
    },
    {
      id: "xinglan_smallme",
      line: "Winner’s question, and I’m nervous. If you’d met me with no stair, no circlet, nothing. Say I was selling pickles. What would you have noticed? You’re not allowed to say my eyes. I’ve had nine hundred eyes.",
      replies: [
        {
          say: "That you’d corrected my change.",
          back: "I would have! You’d have given me too much, and I’d have chased you down the road, shouting about it. *She’s glowing like a paper lantern.* You’d have noticed me shouting. That’s so much better than eyes.",
          later: "I’ve been thinking about my pickle stall. I’d have put your change in your hand very slowly, the second time.",
        },
        {
          say: "You’d be talking to the pickles.",
          back: "Encouraging them. They’re shy. *And then, with no warning, her eyes are wet, and she’s laughing at it.* You really can see her, can’t you? The pickle one. I wasn’t sure there’d been enough of her to see.",
        },
        {
          say: "Honestly? The pickles.",
          back: "*She laughs so loudly that something falls over in the next room.* Good! That’s true! You’d have looked straight past Heaven’s Daughter and said, ‘Are those the crunchy sort?’ I’d have married you on the spot. Metaphorically.",
          later: "I got you a jar. They’re the crunchy sort. I haven’t said anything else about that conversation, and I’m not going to.",
        },
      ],
    },
    {
      id: "xinglan_teachme",
      line: "I’ve won, and here’s what I want: teach me something. It has to be a thing I couldn’t have read. I’ve read everything. I’m in a very small room with it.",
      replies: [
        {
          say: "How to skim a stone.",
          back: "It’s in the wrist? *She does it at the lamp, with a hazelnut, and the lamp goes out.* There’s a pond at home. I’d frighten the frogs. I’d apologise to them first. Show me the wrist again.",
          later: "Three hops! Three! The fourth was a frog. I’ve written to you about it, but I couldn’t wait for the post.",
        },
        {
          say: "How to do nothing, together.",
          back: "All right. I’m doing it. Am I? I’m thinking about whether I’m doing it. *A very long pause. Her shoulder comes down against yours.* Oh. There it is. It’s warm. Don’t speak, or I’ll turn it into a theory.",
          later: "I tried to do nothing on my own. It doesn’t work. I think that you may be one of the parts.",
        },
        {
          say: "A terrible joke.",
          back: "Go on. I’ll know the ending. I always… *You tell it. She opens her mouth, and shuts it.* It was a duck? The whole time? It was a duck! Say it again, I want to watch it go by.",
          later: "I told Mo Qing the one about the duck. He didn’t laugh for an hour, and then he had to sit down.",
        },
      ],
    },
    {
      id: "xinglan_wrongabout",
      line: "My prize is that you tell me something I’ve got wrong about you. I keep a list of my mistakes, and it’s my favourite thing to read. Feed it.",
      replies: [
        {
          say: "I’m not as calm as I look.",
          back: "But you’re so. You do that thing, with the cup. *She looks at your hand on the cup.* That’s what the cup’s for. It’s to hold on to! I’ve written ‘serene’ by your name eleven times.",
          later: "You’re holding the cup, Sect Master. I know about the cup now. Give me the other hand, and I’ll be a second cup.",
        },
        {
          say: "I don’t like hazelnuts.",
          back: "You’ve eaten forty of them. *She’s gone white.* I’ve been pressing them on you. You said ‘mm’! I took it for joy! What do you like? Quick, before my entire scholarship goes.",
          later: "Walnuts. Almonds. Dried plums. That one’s a sort of bark. I’m not going to rest. Point to something.",
        },
        {
          say: "I’d have come up anyway.",
          back: "Anyway? Without the war, or the sky? *It takes her a moment.* Just up all those steps, to see who was there. I had you down as here on business. Oh. I’m going to need the large pen.",
        },
      ],
    },
    {
      id: "xinglan_keepone",
      line: "I’ve won a wish, and I’m spending it on this. If you could keep one ordinary hour, out of the ones you’ve had, and go and sit in it whenever you liked, which one is it? Don’t choose an important one.",
      replies: [
        {
          say: "Rain, and nowhere to be.",
          back: "With the sound on the roof tiles. And somebody in another room, clattering, so you’re not alone, but nobody’s asking. *She’s got her eyes shut.* I’ve borrowed it. I’m in there now. You’ve left the window open, by the way.",
          later: "I’ve been to sit in your rainy hour twice this week. I hope that you don’t mind. I wiped my feet.",
        },
        {
          say: "This one would do.",
          back: "This one? There’s tea on my sleeve. I’ve just accused you of cheating. The lamp smells of fish. *She looks round slowly, at every single thing, as if she’d have to describe it later.* Yes. All right. Nobody move.",
          later: "I went to visit that hour you said you’d keep. The lamp still smelled of fish. It was perfect.",
        },
        {
          say: "You choose first.",
          back: "I’m seven, under a blanket with a candle, and the fox has just got to the scholar’s gate. *She smiles at the table.* I used to think that I wanted the next page. I think I just wanted that.",
        },
      ],
    },
  ],
  wishes: [
    {
      id: "xinglan_serial",
      title: "A story nobody’s finished",
      text: "There’s a woman in the river market who sells a story by the chapter. One a week, on terrible paper. It’s about a widow, a ferry and somebody’s missing ear. I asked her how it ends, and she said, ‘Haven’t the foggiest, love, I’ve got the washing to do.’ She doesn’t know! *Xing Lan has gripped your sleeve.* It isn’t written yet! There isn’t anything to peek at!",
      gift: "Buy every chapter",
      granted:
        "*You pay the woman for the year. She bites the coin and says that she’ll do her best about the ear.* *The first six chapters come tied up in washing line, and Xing Lan reads them on the stairs, because she can’t wait for the top.* “Oh no,” you hear. “Don’t get on the ferry!” *Then she’s in the doorway with ink on her nose.* “It just stops!” she cries. “She’s got the lamp up, there’s someone at the rail, and it stops! I’ve got to wait a week, like a person!” *She drops down beside you with the pages held against her chest.* “This is the worst thing that’s ever happened to me,” she says blissfully. “Who do you think it is, at the rail?”",
    },
    {
      id: "xinglan_boots",
      title: "A pair of mud boots",
      text: "All my shoes are white. I’ve got two hundred pairs, silk, with stars on, and every one of them was made so that I’d never go anywhere. I saw a pair of boots outside the smith’s. They were huge, and brown, and they had mud on them up to here, and I thought, whoever that is has had a much better day than me. *She looks at her toes.* I used to be extremely good at frogs.",
      gift: "Buy the boots",
      granted:
        "*They’re ox-hide, waxed, a size too big, and they smell powerfully of ox.* *She puts them on under her court robes and stamps twice.* “Oh,” says Heaven’s Daughter. “I weigh something.” *By the time you catch up, she’s to the shins in the reeds below the village, skirts knotted round her waist, perfectly silent, both hands out.* *She pounces. There’s a great deal of splashing, and some language that the Court never taught her.* *Then she wades back to you, filthy to the eyebrows, hands cupped, and opens them one finger’s width. A very small green frog looks out.* “Still got it,” she whispers. *She shows him to you for a long time before she lets him go, and she walks home in the middle of every puddle.*",
    },
    {
      id: "xinglan_rota",
      title: "A turn at the lamp",
      text: "You know the lamp that they light for me, in the village? There’s a rota, in a wooden book, and they all fight over it. Each house buys the oil when it’s their turn. *She’s peeling the label off nothing at all.* I’d like a turn. Not as what it’s for. As someone on the list. Only you need a household, and somebody to go and ask. And I start to cry when I think about it, which isn’t helpful.",
      gift: "Pay for the oil",
      granted:
        "*The headman wants a year’s oil, a sack of rice, and a name. You tell him Lan, from the tall house up the hill, and he grunts and writes it between the cooper and the widow Fang.* *You bring her the wooden book. She finds the place with one finger, and doesn’t speak.* “They’ve spelled it with the wrong stroke,” she says at last. “Don’t you dare correct it.” *She reads down the page: cooper, Lan, Fang. She reads it again, aloud, very quickly, as if somebody might take it back.* “The cooper’s wife says that she’ll be watching how I trim it,” she tells you. “She was so rude to me!” *And she puts her head down on the book and laughs until it isn’t laughing.*",
    },
  ],
  dress: [
    "You want to choose what I wear? I’ll shut my eyes. Put it on the bed, and don’t say the colour.",
    "Good. I’ve five hundred years of white. Shock me, Sect Master. Shock Archivist Lian, if you can manage it.",
    "I’m going to guess in my head, and I’m going to be wrong, and I’m already blushing. Pick.",
  ],
  peek: {
    offer: [
      "I’ve brought three things to put on for you, and I don’t know which you’ll say! I could know. I’m not going to. *She claps both hands over her eyes.* Go on, {name}. Surprise us both.",
      "You won, so you get to say what I’m wearing in a minute. It’s a glimpse of the future! *There’s a flush climbing out of her collar.* I may have done some rehearsing for the future.",
      "There’s a screen, and there’s me, and in a moment I’ll be behind it. What do you want to see come out? Don’t say “you”. Well, you can say “you”. But in WHAT?",
      "For five hundred years somebody else laid out my clothes. These I went and bought, with money, in a shop! I want to show you. Which first? I mean, which? There may not be a second. There may be.",
    ],
    after: [
      "I’d hoped you’d ask for this one! I’d hoped for all of them, to be honest. But I’d hoped for this one first.",
      "You’ve gone quiet. I can’t tell if it’s good quiet. Your ears are red. It’s good quiet.",
      "I was going to come out and be mysterious, and then I sneezed. You heard me. Look at me anyway. *She turns all the way round, to be thorough.* I’ve got one sock on. That’s deliberate.",
      "Shall I go and take it off? I mean change! I mean go and change! *She has put her whole face in her hands, and one eye comes out between the fingers.* You’re still looking. Good. Go on.",
    ],
    hints: ["The one from the shop with no sign", "Something nobody foretold", "What I wear to read in bed", "I don’t know yet! Isn’t it lovely?", "The one Rou said was a mistake", "Something the charts left out"],
  },
};
