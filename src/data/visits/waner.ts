import type { VisitWords } from "./types";

// Ye Wan'er when you go to her: always caught in the act, and the act is usually kind, which is what she'd rather you hadn't seen.
const DRESSING = { art: "halls/jade_pavilion_3", name: "Her dressing room" };

export const VISIT_WANER: VisitWords = {
  id: "waner",
  home: DRESSING,
  hello: {
    morning: [
      "Who let the morning in? Oh, it’s you with it. Shut the door on the one, darling, and come and sit down.",
      "I’ve only got the one eye on, my saint. Stand to that side, and I’ll be ravishing at you~",
      "You’re up. I’m not, I’m only vertical. It’s a different thing altogether.",
    ],
    day: [
      "You’ve caught me in the middle of something. I’ll think what in a moment~",
      "Mind the crown. Mind the other crown. You may sit on the dagger, it folds.",
      "There you are! I’ve told four people today that you were with me. I do hate to be a liar.",
      "Come in, and look scandalised. There’s a dresser listening at the door, and she’s had a dull week.",
    ],
    night: [
      "House dark, paint off, slippers. You’re seeing the cheap seats, my saint. Come in out of the draught.",
      "I was just going to bed. I’ve been just going since the second bell~",
      "Shh. Bring the lamp over here. I like you better with the corners rubbed off.",
    ],
  },
  back: ["An encore? I haven’t even got the flowers out of my hair.", "You forgot your gloves. You didn’t bring any? Oh, my saint. Well, we’ll say that you did~"],
  scenes: [
    {
      id: "waner_vs_sixth",
      place: { art: "halls/martial_arena_3", name: "The arena, hired by the hour" },
      hour: "day",
      find: "Five men are standing in a row on the arena sand, and every one of them is you. They’ve got your robe on. They’ve got your hair, or a wig of it. They’re all gazing off to one side, as though they’d just thought of something sad about the moon. Ye Wan’er’s in the front row with her boots up on the rail and a bag of melon seeds. “No,” she says to the third. “He doesn’t brood, darling. He only looks as if he’s adding up.” She makes a mark. Then she sees that the row has got longer by one. She looks you up and down without any expression at all. “Number six,” says Wan’er. “Whenever you’re ready~”",
      answers: [
        {
          label: "Read for the part.",
          tone: "neutral",
          reply: "They hand you a page. It’s the night that she came over your wall. You do it as you remember it: you look up, and you don’t say much. “Flat,” calls Wan’er. “No menace. And he’d never hold the paper like that.” Number four goes next. He’s a baker’s son called Pang, he does it with a little catch in the breath, and he’s a good deal better. They’re all very nice about it. Pang walks you to the gate. You’re not to be disheartened, he says; he was a tree for two years.",
          later: "Pang opens on the ninth, as you. He’s asked if you’d come round to the back afterwards, my saint, so that he can tell you where you went wrong~",
        },
        {
          label: "“What have you got me saying?”",
          tone: "righteous",
          reply: "“That’s what we’d like to know, sir,” says number four, with feeling. She’s taken her boots down off the rail. You hold out your hand, and after a moment she gives you the play. All the villains are there, and the Elders, and a talking magpie, in great black slanting speeches. And every place where you come in there are the same two words. *He listens.* “Eleven pages of it,” says number four. “You can’t act that.” “I know you can’t,” says Ye Wan’er crossly. “Why d’you think that I’ve got five of you?”",
        },
        {
          label: "Stare the other five off the sand.",
          tone: "demon",
          reply: "You give them the look that you keep for border lords. One of them remembers a kettle. Three go over the back wall in your robes. The last is a baker’s son called Pang, who’s turned the colour of dough, and is still there. His knees are knocking together, you can hear them. “HIM!” Wan’er’s on her feet, with melon seeds going everywhere. “Look at that! He’s frightened out of his wits, and he’s stopped where he is! That’s the whole part!” She meets your eye. “Well, it IS,” she says. “I was on the roof, darling, your first day with the Elders. I’d a very good view of your knees.”",
        },
      ],
    },
    {
      id: "waner_vs_horse",
      place: DRESSING,
      find: "There’s a horse on the couch. It’s a chestnut, it’s made of felt, and it has its front legs crossed and is fanning itself. The rest of it’s lying on the rug like a pair of dropped trousers. “Don’t,” says the horse. You hadn’t said a word. “The back end’s gone to his dinner,” it says, through its teeth, which are wooden, and rather good. “He laced me in, and he’s the only one who knows the knot, and that was at noon. I’ve a marquis coming at four about a box. I’ve had to sign for FISH.” It crosses its legs the other way. “Well? Go on, my saint. I’ve already had it from the fishmonger.”",
      answers: [
        {
          label: "Get into the back end.",
          tone: "neutral",
          reply: "It’s dark, and it smells of onions. “Left,” says the horse. You go left. “The OTHER left!” You go twice round the table and out through a screen. By four you’ve worked up a canter. The marquis is shown in, and no one explains. He addresses the horse throughout, with great civility; he takes the box for the season; and on his way out he pauses, and scratches it behind the ear. You feel the whole front end lean into it. “My saint,” whispers the horse, when he’s gone. “He gave us SUGAR.”",
          later: "The marquis has written to ask after the horse. He says there’s nobody at home who listens to him like that~",
        },
        {
          label: "Kneel down and find the knot.",
          tone: "righteous",
          reply: "It’s a carter’s knot, and somebody pulled it wet. You’re a quarter of an hour at it, with your teeth. She has nothing to say for all that time, and it makes you look up. You can see her down the neck. She’s crimson with heat, her hair’s stuck flat, there isn’t a scrap of paint left on her anywhere. “I look a fright,” says the horse, very low. The knot gives. She doesn’t climb out at once. “You might have asked for something first, you know,” she says. “Before you undid it. Anyone else would.”",
        },
        {
          label: "Sit down opposite. Eat plums.",
          tone: "demon",
          reply: "“Are those the spiced ones?” says the horse, presently. They are. It watches you eat four. It tries to pick one up out of the dish, and hasn’t any fingers. You’ve seen warlords break sooner. “I’ll say please,” says the horse. You take the fattest, and hold it up to the wooden teeth, and there’s a mouth behind them somewhere; you have to go in past the wrist. The plum’s taken. Then you’re bitten. Then, when it has thought it over, it kisses the place.",
        },
      ],
    },
    {
      id: "waner_vs_funeral",
      place: { art: "cities/qingyun_market", name: "Back Lane, Qingyun Market" },
      hour: "day",
      find: "There’s a funeral going by: one coffin, one hired trumpet, and eleven women wailing fit to crack the tiles. You’ve got as far as the corner before you see that it’s all one woman. She goes round behind the hearse stout, with a shawl on, and comes out at the front thin, with a stoop. “Don’t look,” hisses a grieving niece, in Ye Wan’er’s voice. “I was hired for two coppers and a bun, to swell the crowd. And there isn’t one! It’s Gou, my saint, the moneylender. He’d half this street by the throat. I thought, well, I could do a cousin.” All up the lane the shutters are closed. “I’m running out of hats,” she says.",
      answers: [
        {
          label: "Take off your hat and walk behind.",
          tone: "righteous",
          reply: "You walk. At the second corner a shutter opens and a cobbler comes out, and falls in at the rear. He only wants to be sure that Gou’s dead, he says. So does the laundress. So do the four behind her. By the time you get to the gate there are thirty. “It’s a house,” breathes Wan’er, under her veil. “My saint, he’s got a HOUSE.” At the grave nobody can think of a thing. “He never charged on children’s shoes,” says the cobbler at last. They all look at him. “Well, he didn’t,” says the cobbler, very red.",
        },
        {
          label: "“Do a widow. He should have a widow.”",
          tone: "neutral",
          reply: "“She’s called Plum,” says Wan’er, tying on the good black veil. “She left him for a ferryman. She’s come to see whether she minds.” At the graveside she puts the veil back, and stands there finding out, and she does; the trumpet has to stop and wipe its eyes. When it’s over there’s still one person at the back, a little old woman with a bun in a napkin. “It was Peony, dear,” she says. “It wasn’t Plum.” She looks down at the coffin for a time. “But you’d the ferryman quite right.”",
          later: "I’ve been to tea with old Peony. I said that I was afraid I’d played her badly, and she patted my hand. “No, no,” she said. “Only I was shorter.”",
        },
        {
          label: "“Whoever weeps for him owes half.”",
          tone: "demon",
          reply: "You only say it in an ordinary voice. The lane opens like an oyster. There are sixty of them, there are aunts, somebody’s brought a baby, and the noise lifts the pigeons off the temple. Wan’er stands in the middle with her mouth open. “Listen to that man,” she says. “With the break in it! Where’s he BEEN?” “Nine taels,” sobs the man, going by. They’re fighting for a turn at the coffin. She walks at your side the whole way, dry-eyed, blissful, beating time. “He’d have been so touched, my saint,” she says. “He’d have sent us a bill.”",
        },
      ],
    },
    {
      id: "waner_vs_abacus",
      place: { art: "halls/scripture_tower_3", name: "The counting-house window" },
      hour: "night",
      find: "There’s a pair of legs sticking out of the counting-house window. They’re in black silk, and one slipper. “If that’s the watch,” says a muffled voice, “I’m a draught.” The legs kick, and get nowhere, and go limp. “If it’s you, my saint, I’m being wicked, so go away. ...Are you still there? I borrowed old Bursar Nie’s abacus. For act one, it’s got such a good face. And he hasn’t SAID anything! He’s been doing the whole mountain’s sums on his fingers since Tuesday. I looked in, and he’d run out. He’d taken his shoes off.” There’s a silence. “I’m trying to put it back,” says the window. “I’ve never done this end of it~”",
      answers: [
        {
          label: "Take her by the ankles and push.",
          tone: "righteous",
          reply: "She goes in like a cork. You hear ink, and a stool, and some language; then one small click, as of something being set down very straight. After that nothing. So you climb up to see. She’s sitting at the desk with his papers in front of her. “He’s carried the one on his little toe,” says Wan’er. “Look, he’s drawn the toe.” In the morning the Bursar finds his abacus squared to the edge of the desk, and under it, where his feet go, a brazier that’s still warm. He enters it as a gain, one, origin unknown.",
        },
        {
          label: "Go round and try the door.",
          tone: "neutral",
          reply: "It isn’t locked. It never has been. Inside there’s a candle lit, and the top half of Ye Wan’er’s lying along the windowsill with an abacus held out before it in both hands; and facing her, in his nightcap, sits Bursar Nie. He’s put a cushion under her chin. “I didn’t like to call out, Sovereign,” he whispers. “The lady seemed to be in the middle of a speech.” He takes the abacus from her with a small bow. Then he runs one finger along the top wire, and the beads all say good evening.",
          later: "Bursar Nie’s sent me an abacus of my own. It only goes up to a thousand. He says that he doesn’t like to think of an actress being worried by any more~",
        },
        {
          label: "Shout “Thieves!” and stand well back.",
          tone: "demon",
          reply: "She shoots through like an eel. Bells ring, there are lamps, there are boots. By the time that the watch has got the door down there’s only a poor old cleaning woman in there with a mop. She SAW him, sirs! He went that way! And what did he look like, granny? She clutches at her heart. Ever so tall, he was, and a cruel sort of mouth, and that handsome that it made you feel faint. She goes on for ten minutes. They write it all down. There’s a drawing of you on the gate by breakfast.",
          later: "They still haven’t caught that thief, have they? I went by his picture this morning, my saint. Somebody’s coloured in the mouth~",
        },
      ],
    },
  ],
  topics: [
    {
      id: "waner_v_stop",
      ask: "What’s the smallest thing you ever stole?",
      line: "A full stop. *She holds up a finger and thumb, with nothing whatever between them.* I was twelve, and Father had a contract lying on his desk with the ink still wet. So I licked my finger. And one sentence ran on into the next one, my saint, and he’d signed away a flour mill before he got to the end of it~",
      replies: [
        { say: "Who got the mill?", back: "A miller! It hadn’t occurred to anybody. Auntie Hu, she was called. She’d worked it for thirty years on wages, and a man in a hat came and told her that it was hers. *Her voice has quite forgotten to purr.* She thought it was Father’s doing. She sent him a cake. He had it tested." },
        { say: "Have you done that to my treaties?", back: "Would I tell you? *She looks at your sleeve, and at the ceiling.* I put one IN, once. In the Azure one. It was about to go on to something about your grandchildren, darling, and I thought, no, let the poor man have a sit-down there.", later: "I saw you last night, my saint, going over the treaties with a lens. It’s on page four. It’s only a little one~" },
      ],
    },
    {
      id: "waner_v_flour",
      after: "waner_v_stop",
      by: 0,
      ask: "Does Auntie Hu’s mill still turn?",
      line: "It does, and I go down every autumn. I can’t boil an egg, my saint, and I come home with nine sacks. *She lowers her voice, as though the cellar might hear.* So I’ve been using it for snow. In act three. It comes down out of the dark, such a soft slow fall, and then the front row go home and make dumplings~",
      replies: [
        { say: "Does Auntie Hu know?", back: "She came! She sat in row two, in her good shawl, eighty years old. And it started to snow, and she put out her tongue. *She puts out her own, to show you: just the tip, and an expert’s frown.* Then she said, over the top of both the lovers, “That’s MY spring wheat.”", later: "Auntie Hu’s sent us ten sacks this year. There’s a note pinned to the last one. “For the blizzard”~" },
        { say: "And if the roof leaks on it?", back: "Paste. We did the whole of the farewell scene in paste, darling. He couldn’t leave her. He really couldn’t, he was in it to the shins. Three critics said they’d found it unbearable, and we had to cut him out of his boots." },
      ],
    },
    {
      id: "waner_v_left",
      ask: "Is there anything you can’t do on a stage?",
      line: "Go left. *She has a good look round first, to see who’s listening.* I can’t tell them apart, my saint, left and right. I never could. It’s why I wear this ring. There’s a duke who’s written nineteen sonnets to this ring. He believes that it’s a secret sorrow, and all it’s ever said to me is, “This side, you goose.”",
      replies: [
        { say: "Quick, then. Which hand’s this?", back: "That’s your... *Her thumb goes creeping to the ring, and she sees you watch it go.* You’re holding it too far off, that’s all. Put it here, in both of mine, where I can study it. There. Well, now I’ve no idea whose it is, let alone which~", later: "I went left this morning, my saint. All by myself, without looking! It was the pantry. I’d wanted the library, but it was LEFT." },
        { say: "What happens if you lose the ring?", back: "I did, in my second season. I swept out to the balcony and it was the cellar. *She sighs for the glory of it.* I came up through the floor in the middle of somebody’s wedding. They’ve kept it in, darling. In the south the poor woman always comes up through the floor." },
      ],
    },
    {
      id: "waner_v_ring",
      after: "waner_v_left",
      ask: "Who gave you the ring?",
      line: "It’s off a curtain. *She waits to see whether you’ll laugh.* I was fourteen, it was my first real house, and I’d four words to say. I got them right, too. Then I bowed, and I’d bowed to the back wall. They howled. And the old woman who worked the curtain came out in front of them all, and took me by one hand, and turned me round. And she’d left that on it, so I’d know which.",
      replies: [
        { say: "What were the four words?", back: "“Madam, the soup’s poisoned.” *It’s a tiny, clear, conscientious voice, and there’s no one else that you know in it.* I’d been at it for a week. I put the weight on “soup”. I still think I was right~", later: "Now I tell them all the truth about my ring. “It’s off a curtain.” Nobody believes a word. The duke’s on his twentieth sonnet~" },
        { say: "Is she still at her curtain?", back: "Granny Rope? No. She went in my third spring, sitting in the wings, between the second bell and the last. *Round and round goes the ring.* We went up on time, she’d have had our skins. Only nobody could undo how she’d tied it off. So it never came down that night, my saint. We’d just to stand there, and be clapped." },
      ],
    },
    {
      id: "waner_v_tells",
      ask: "How do you always know when I’m lying?",
      line: "You get charming. *She says it quite kindly.* You look them straight in the eye, my saint, and your voice goes down like warm oil. I could listen to it for a week. But when it’s true you turn short, and a bit cross, and you look at the floor as though you’d dropped it there.",
      replies: [
        { say: "And what do you do?", back: "I leave out the “darling”. *She hears what she’s told you, and up goes the fan, too late by a mile.* That isn’t fair, you just stood there and ASKED me! Now I’ll have to go through and put them in everywhere, darling, darling, darling, until you can’t find me.", later: "Darling. Darling, darling. *She’s counting on her fingers.* There, that’s them all in for the day, my saint, so it’s no use looking for the gaps." },
        { say: "I’m glad to see you, that’s all.", back: "FLOOR! *It’s a crow of pure triumph, and she has you by the chin before you can look up.* You looked at the floor! Oh, do it again. No, don’t, you’ll get good at it. I want to have that one stuffed." },
      ],
    },
    {
      id: "waner_v_passing",
      after: "waner_v_tells",
      by: 0,
      ask: "Tell me something with no “darling” in it.",
      line: "What a horrible game. *She shuts the fan and lays it down, and then has nowhere to put her hands.* Well. I always say that I was just passing. I’ve never been passing in my life. This isn’t on the way to anything. And in here, when I hear your step, I pick something up, quickly, so as to be in the middle of it.",
      replies: [
        { say: "What did you pick up today?", back: "A book. *She looks at it, on the couch, where it’s been lying all this time on its head.* I’d got as far as the place where you came in. It’s about drainage, I think. I haven’t liked to ask it." },
        { say: "I stop outside your door, sometimes. First.", back: "Do you? Before you knock? *Everything about her has gone very quiet.* I’ve had that hinge oiled twice. I thought the place was haunted. I used to lie there and say good night to it, {name}.", later: "I heard you stop outside, {name}. I’d meant to make you wait until you’d counted to twenty. I got as far as six." },
      ],
    },
    {
      id: "waner_v_actor",
      ask: "Who’s the best actor on this mountain?",
      line: "Lin Yue. *She isn’t joking. She’s rather annoyed about it.* “No, I’m not tired.” Have you ever really watched that? It’s fourteen hours a day, my saint, with no interval, to a house full of sick people, and they swallow every word. I trained under masters. I couldn’t get that line past the first row~",
      replies: [
        { say: "You should tell her so.", back: "I sent flowers round! “To the leading lady.” And she thought that they’d come to the wrong door. She went up and down the ward with them, asking whose they were. *She fans herself, defeated.* She gave them to a man with boils.", later: "I’ve been carrying the healer her soup, my saint. I stand over her until the bowl’s empty. I’ve told her that I’m there to study her technique." },
        { say: "And who’s the worst?", back: "Su Qingxue. She came to my masked ball as herself. She’d brought the mask, she had it in her hand, darling, she thought that it would be rude to put it ON. *She’s smiling at the wall, and hasn’t noticed.* Nobody else in the room was half so well disguised. They were all looking for her." },
      ],
    },
    {
      id: "waner_v_line",
      ask: "What’s the worst line in any play?",
      line: "“I love you.” *She shudders right down to the elbows.* It’s a brick wall, darling! Where’s anybody to go from there? You can say it back, or you can die. I strike it out wherever I find it. I put in “You’ve had nothing to eat.” You should hear the balcony, my saint. There are carters up there crying into their hats.",
      replies: [
        { say: "So what should I say to you?", back: "Well, not THAT. *The fan’s going rather fast.* Something one can use. “It’s raining, I’ve brought yours.” Or, “Mind, that step’s loose.” I could live for a month on a loose step, if somebody said it properly.", later: "There was a loose step outside my door this morning, with a bit of paper on it. “Mind.” I’ve had a rope put round it, my saint. Nobody’s to mend it~" },
        { say: "You’ve had nothing to eat.", back: "You can’t simply go and USE it on a person! It’s loaded! *She’s backed into the wig stand, with a hand at her throat.* ...I’d a plum. At about ten. It wasn’t a very large plum." },
      ],
    },
    {
      id: "waner_v_brows",
      ask: "What was your mother good at?",
      line: "Eyebrows. *It’s out before the fan is up.* There were eight ladies before her, and the ninth girl did all their faces. Every morning, with me to hold the pot. And the First Lady once made her kneel in the snow. So after that, my saint, she always put one of that woman’s eyebrows up a hair higher than the other. Just a hair. For six years she went to every banquet looking faintly surprised.",
      replies: [
        { say: "Did she ever find out?", back: "She thought it was her character! She had a poem written about it, “The Questioning Moon”. *With one fingertip she draws a brow on the air, very lightly.* And my mother stood by and held the lamp while it was read out, and never moved a muscle. That’s who I get it from. It’s not from him.", later: "I did Su Tang’s face for her yesterday, and I found that I was humming. Don’t tell anyone, darling. I got both of the eyebrows level." },
        { say: "Do mine.", back: "Yours? Keep still, then. *It’s a cold little brush, and she does it with her tongue between her teeth.* There. That’s the one that she used to give me for feast days. It’s the brow of somebody who’s going to be offered seconds~" },
      ],
    },
    {
      id: "waner_v_levy",
      ask: "What’s the worst play you were ever in?",
      line: "“The Salt Levy: A Tragedy in Nine Acts.” The Ministry paid for it. I was the Levy~ I’d a crown made out of real salt, and it was August. *She shuts her eyes for a moment, in memory of August.* They’d put soldiers on all of the doors, my saint. It was to keep the audience in.",
      replies: [
        { say: "Did nobody get out?", back: "In act six a man in row three put up his hand and confessed to a murder. He hadn’t done one! And they had to take him away, darling, and the whole of the row got up to let him by, and then they clapped him. *She’s still moved by it.* I’ve never seen anybody make such an exit." },
        { say: "What became of the crown?", back: "They’d put a cow on, to be the countryside. She’d been looking at me since act four. *She lies back, with a hand on her brow, dying for you.* So there I was, my saint, being the end of an age, and along came this enormous TONGUE.", later: "Do you remember my cow, from “The Salt Levy”? I’ve had news of her. She’s in comedy now, she’s a great success, she’s got her own stool~" },
      ],
    },
  ],
  favours: [
    {
      id: "waner_vf_armour",
      title: "The pasteboard breastplate",
      glyph: "甲",
      ask: "Why’s there a hole in your stage armour?",
      asked: "“Moths,” says Ye Wan’er. It’s a hole the size of an arrow.\n\nIt’s very splendid armour, red and silver, and it’s made of glue and old playbills. On the inside you can read the first half of *The Faithless Widow*. “It was when the alarm went, last month,” she says. “I was only trying it on. Everyone was running the one way, so I ran as well. And I came out on the wall by a boy with a spear, my saint, and he looked me up and down, and he stopped shaking.” She puts a finger through the hole and wiggles it. “I hadn’t the heart to tell him. I stood there three hours. It RAINED, darling. I’d act two running down my leg.” She goes on looking at the finger. “I only thought,” she says to it, “if one were ever to do it again~”",
      answers: [
        { label: "“It’ll have to creak. Properly.”", tone: "neutral", reply: "“You DO see,” breathes Wan’er. “Tin clanks. A real one mutters. I’ve listened to yours, coming up the stairs at night as though it had had a long day.” She’s down on the floor already, with three straps and a bucket, bending them by her ear one after another. The third one groans like an old man getting out of a bath. “That one,” she says. “It’s got a grievance.”" },
        { label: "“Double plate, on the heart side.”", tone: "righteous", reply: "“That’s this one,” says Wan’er. She has it at the second try, and she leaves her hand there. “I’ve been built up on that side before, my saint. It was horsehair. It was for the silhouette.” It’s meant to be funny. She’s not looking at you, though. “You do know what you’re saying? One only puts iron on a thing that one would mind about~”" },
        { label: "“Red. So they can see you from the river.”", tone: "demon", reply: "“They’d all shoot at me.” “They’d miss.” She’s opened her mouth to be clever, and it stays open. “They’d every one of them be looking at me,” says Wan’er slowly. “All those archers. And there’d be nobody looking at the boy.” She goes away behind her eyes for a bit; and when she comes back she’s got a smile on that’s never been sold to anyone. “Oh, my saint,” she says. “It’s the same JOB.”" },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 12, use: "Plates. Real ones, that go cold" },
        { kind: "resource", key: "bat_leather", qty: 6, use: "Straps. The paper ones got eaten" },
        { kind: "resource", key: "cinnabar_ore", qty: 5, use: "Red, and not a shy one" },
      ],
      bring: "Buckle her into it",
      made: [
        "It’s the boy with the spear who comes for you. His name’s Dou, and he’s nineteen. “You’d better come up, Sovereign,” he says. “It’s the lady.”\n\nShe’s out on the wall in the wind, between two red banners. It’s black iron, lapped plate on plate, with red pouring out from beneath it to the tops of her boots. Her hair’s tied up out of her eyes like a soldier’s, and she’s got a sword in her hand that isn’t painted. “Listen!” says Wan’er. She takes a breath, and it mutters all the way round her like an old dog that’s been asked to move. She walks to the end of the wall and back, to hear it. And on the way back she’s stopped listening; she’s looking out over the dark fields, and she shifts her weight, as they all do up there, to ease a strap. Dou shifts his. It’s the same creak.",
        "It’s the boy with the spear who comes for you. His name’s Dou, and he’s nineteen. “You’d better come up, Sovereign,” he says. “It’s the lady.”\n\nShe’s out on the wall in the wind, between two red banners. It’s black iron, lapped plate on plate, with red pouring out from beneath it to the tops of her boots. Her hair’s tied up out of her eyes like a soldier’s, and she’s got a sword in her hand that isn’t painted. “It’s so HEAVY,” says Wan’er. “Nobody tells one. I keep on thinking that somebody’s got their arms round me.” She raps on the heart side, and it says *tunk*, very thick. Dou raps on his, for company. *Tink.* She looks at the boy for quite some time. “He’s only got the ONE,” she says, in another voice altogether. By dark there’s a smith up there with a list, and she’s reading him the names off it, all fifty.",
        "It’s the boy with the spear who comes for you. His name’s Dou, and he’s nineteen. “You’d better come up, Sovereign,” he says. “It’s the lady.”\n\nShe’s out on the wall in the wind, between two red banners, and you can’t tell where they leave off. It’s black iron, lapped plate on plate, and out from under it there’s red pouring, red as a shout, down to the tops of her boots. Her hair’s tied up out of her eyes like a soldier’s, and she’s got a sword in her hand that isn’t painted. “I’ve been waved at from the ferry!” she calls. “There’s a man down there with a goat, my saint, he’s been looking at me since noon!” It’s bitter up here. Dou has moved a step out of the wind, and he finds that he’s standing behind her. He turns scarlet, and gets out again. “Get back in,” says Wan’er, without turning round. “You’re in my light.”",
      ],
      thanks: [
        { label: "Stand the watch with her.", tone: "righteous", reply: "It’s a dull one. There’s a fox. She tells Dou all of *The Faithless Widow*, with the voices, and he’s so upset at the end that she has to take some of it back. Towards dawn she stops in the middle of a sentence. The sun’s coming up along the roofs, one chimney after another, over everybody she’s ever robbed. “They’re all asleep,” says Wan’er. She’s whispering. “Every seat. Look at them.” The iron creaks. “My saint,” she says, “what a lovely HOUSE.”" },
        { label: "“How does one get it off?”", tone: "neutral", reply: "“One doesn’t. One sends for a smith.” She turns her back to you, and lifts the tail of hair from the nape of her neck, and there are eleven buckles, one beneath another, all the way down. “I had them put behind,” Wan’er remarks to the river. “It seemed to me that I’d want somebody~” They’re stiff, and they’re very small, and the wind’s cold. Dou has seen something of the utmost interest at the far end of the wall." },
        { label: "Salute her. Properly.", tone: "demon", reply: "You do it fist to heart, as you’d do it to a general. There’s a clatter, and another, right along the wall, as the whole watch does the same. She stares down the line of them. She knows nine ways to take a bow, and it’s plain that none of them will do. “What does one DO?” says Wan’er, from the corner of her mouth. “One salutes.” She does. It’s magnificent. It’s with the wrong hand. There’s a short pause; and then fifty men, with perfectly straight faces, change over.", later: "They’re still doing it with the wrong hand, my saint, the whole east wall. I’ve been told it’s in the drill book now. I had to go and sit in a cupboard." },
      ],
      look: "battle",
    },
    {
      id: "waner_vf_moon",
      title: "A new paper moon",
      glyph: "月",
      ask: "What’s that wok lid doing on a rope?",
      asked: "“That,” says Ye Wan’er with dignity, “is the moon.” It’s got a dent in it. The old one was paper, it had come up over four hundred tragedies, and in the spring it split. So she’s had to borrow.\n\n“There’s a man called Geng who hauls it up,” she says. “He’s done it for forty years, for every house on the river. He stands at the back there in the dust, my saint, and he hauls, and he hears them all go ‘Ahh’. He’s leaving me this month. He’s got a daughter with a pond.” She gives the lid a push, and it says *clang*. “I asked him what he’d miss, and he said, well, he’d always wondered what it looked like.” She’s picked a brush up, and put it down again. “From the FRONT, he meant. He’s never seen it. He’s always been the other side.”",
      answers: [
        { label: "“Put the hare in it.”", tone: "neutral", reply: "“With his pestle!” She has to try one out first, and you’re nearer than the paper, so she does it on the back of your hand. It has long severe ears, and one paw on its hip. It’s the Law Elder to the life. “It isn’t,” says Wan’er. She looks again. “Oh, it is. Oh, now I’ll never see the real one without...” You’re not allowed to wash that hand until she’s finished with it." },
        { label: "“Full. As big as he thinks it is.”", tone: "righteous", reply: "It pulls her up short. “As big as he thinks,” says Wan’er. You can see her go round behind the cloth, in her head, and stand there with a rope in her hands and her eyes shut, and listen to nine hundred people breathing in. “It’ll have been getting bigger for forty years, my saint,” she says slowly. “It’ll be the size of a house by now.” She looks at the wok lid. She gets down the tape. “We shall want a great deal of paper~”" },
        { label: "“Crimson. It’s your house.”", tone: "demon", reply: "“A crimson moon,” says Wan’er. It’s been on her cards for years; and it comes to you that she’s never actually had one. “Father had it on a flag,” she says. “I wasn’t to stand under it. I’d have lowered the tone.” She takes up the brush as another woman would a knife, with real pleasure. “The critics will all want to know what it means.” “What does it mean?” “It means that it’s MINE, darling.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 10, use: "The hoop, bent while it’s green" },
        { kind: "resource", key: "jade_shell", qty: 4, use: "Ground up small, for the glow" },
        { kind: "resource", key: "frostfin", qty: 5, use: "Fish glue. Hold your nose" },
      ],
      bring: "Help her hang the moon",
      made: [
        "On his last night they lead old Geng round to the front, and sit him down in row six, in a clean collar. He’s holding on to his cap. He doesn’t know what to do with his hands.\n\nSomebody’s got to be on the rope. It’s you, and Wan’er’s behind you with her skirts tied up, and neither of you can see a thing back there but the wrong side of the sky. You haul. It creaks up past you, bigger than a cartwheel, and through the cloth there comes that “Ahh”, warm, like a breath on your face. Then there’s an old cracked voice, very loud. “It’s got a RABBIT!” The whole house goes up. “Forty years!” says the voice. “Nobody ever TOLD me!” “Don’t let go,” gasps Wan’er. She’s got her forehead between your shoulders. “Don’t make me laugh, hold it, HOLD it.” The moon’s shaking all over. They think it’s part of the play.",
        "On his last night they lead old Geng round to the front, and sit him down in row six, in a clean collar. He’s holding on to his cap. He doesn’t know what to do with his hands.\n\nSomebody’s got to be on the rope. It’s you, and Wan’er’s behind you with her skirts tied up, and neither of you can see a thing back there but the wrong side of the sky. You haul. It goes up past you like the side of a ship, on and on, more and more of it. And there isn’t any “Ahh”. Not a sound’s coming through the cloth. “What’s wrong?” whispers Wan’er. “What have we done?” The rope’s cutting your hands. Then you do hear something. It’s only the one person. It’s the noise a man makes when he’s set down something heavy. “That’s it,” says old Geng, out there in the dark. “That’s the size it was.”",
        "On his last night they lead old Geng round to the front, and sit him down in row six, in a clean collar. He’s holding on to his cap. He doesn’t know what to do with his hands.\n\nSomebody’s got to be on the rope. It’s you, and Wan’er’s behind you with her skirts tied up, and neither of you can see a thing back there but the wrong side of the sky. You haul. It rises past you, huge and slow and red, and it turns her red as well, right down to her bare arms. Through the cloth there’s a gasp. A lady screams, quite happily. Then an old cracked voice says, over all of it, “That’s never the one that I’ve been pulling!” There’s a pause. “I’d have pulled HARDER,” it says. She goes down the wall behind you by inches, with her fist in her mouth, until she’s sitting on the floor.",
      ],
      thanks: [
        { label: "“Go round and see it yourself.”", tone: "righteous", reply: "“I’m on in a minute,” says Wan’er. But she’s gone. You’re left there with the whole of the moon. Through the cloth you can hear a door go, at the back of the house, and quick feet; and then there’s nothing at all, for so long that your arms begin to shake. When she comes back she takes hold of the rope above your hands. Her paint’s run. “It’s very well LIT,” she says." },
        { label: "“Who’ll pull it up tomorrow?”", tone: "neutral", reply: "“I’ve advertised,” says Wan’er. “Strong back. No conversation. Must be able to weep without any noise.” She has turned your hands over, and she’s picking the paper off your palms with a hairpin, one shred at a time, rather more slowly than it needs. “There’s no money in it, my saint. You’d get a bun. And you’d be obliged to stand most dreadfully close to the management~”", later: "Geng’s written, from the pond. He says that the real one came up last night, and it was very nice, but you could tell that nobody was pulling it." },
        { label: "Lower it onto the leading man.", tone: "demon", reply: "He’s been doing the love scene to the balcony again. He hasn’t looked at the poor girl since he came on. “You mustn’t,” says Wan’er, who’s thinking about it. Your hand slips. The moon comes down a yard, without a sound, and stops an inch above his hat. There’s quite a silence. When he goes on it’s in a whisper, straight to the girl’s face, with his eyes enormous and his hands shaking. “Oh, that’s GOOD,” breathes Wan’er. “Keep it there. Can you keep it there until spring?”" },
      ],
    },
  ],
  enough: [
    "I’ve run dry, my saint. Not a secret left, you’ve had them all. Take me out and we’ll cause some more~",
    "No more talk, darling. I’ll have to go and do something disgraceful first, so that I’ll have something to tell you. Hold my coat?",
    "I’ve said everything I know, and two things that I don’t. Stay. We could just be decorative.",
  ],
  bye: ["Go left, my saint. The other one.", "Off you go. Slowly. I like to look at the exit~", "I’ll be here. I may be a horse.", "Mind the loose step, {name}."],
};
