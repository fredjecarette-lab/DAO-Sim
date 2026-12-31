import type { VisitWords } from "./types";

// Lin Yue when you go to her: always in the middle of something for somebody else, and quite put out to be asked about herself.
const CLINIC = { art: "halls/alchemy_hall_3", name: "The six-cot clinic" };
const TERRACE = { art: "halls/herb_terrace_3", name: "The herb terrace" };

export const VISIT_LINYUE: VisitWords = {
  id: "linyue",
  home: CLINIC,
  hello: {
    morning: [
      "Oh! You’re up early. So’s everyone with a cough. Mind the bucket.",
      "Good morning, Senior Brother. I’ve had four hours, before you ask. They were good ones.",
      "You’ve got a crease on your face from the pillow. Don’t rub it out, I like it.",
    ],
    day: [
      "Come in, come in, it’s only sprains today. Are you a sprain?",
      "I was just thinking that I’d like somebody to lean on, and there’s your shoulder.",
      "Sit down there. No, there. That one’s been sneezed on.",
      "You came all the way down here and you’re not even bleeding! I’m so pleased.",
    ],
    night: [
      "They’re all asleep. We’ll have to whisper. I’m quite good at it.",
      "I was going to finish this shelf and then go to bed. I’ve been going to finish it since supper.",
      "Is it late? Your hands are cold. Here, there’s a pot that’s only just off the fire.",
    ],
  },
  back: ["Did you forget something? Or did you only get as far as the gate?", "You’ve come back! I hadn’t even finished being glad about the last time."],
  scenes: [
    {
      id: "linyue_vs_queue",
      place: CLINIC,
      hour: "day",
      find: "There is a queue, and it goes out of the door and twice round the well. At the head of it Lin Yue has a grandmother’s foot in her lap and a pin between her teeth. She sees you over the top of everybody. Her whole face goes up like a blind, and then she looks at the queue, and at you, and you can see her decide to be good about it. “Mwo minutes,” she says, round the pin. The grandmother turns to have a look at what the healer is looking at. So does the queue, one after another, all the way back to the well.",
      answers: [
        {
          label: "Join the end of the queue.",
          tone: "righteous",
          reply: "You stand behind a man with a wasp sting for an hour and ten minutes, and he tells you about it. When you get to the front she has washed her face and put her hair up, badly, without a glass. “Name?” she says, with her brush ready. “And what seems to be the matter?” You tell her. She writes it down with great care, and blots it. “That’s chronic, I’m afraid,” says Lin Yue. “You’ll have to come every day.”",
          later: "I’ve kept your patient’s card, you know. It’s filed under S. Every time I look for ‘Splinters’ I go red.",
        },
        {
          label: "Take her the next patient, and the next.",
          tone: "neutral",
          reply: "You hold wrists. You hold a goat. You are told by the whole of the Wu family what is wrong with the youngest Wu, all at once. She never tells you what she needs; she just puts out a hand behind her, and by the end of the morning the right thing is in it. When the last of them’s gone she stays there with her hand still out, as if she had forgotten how one stops. You put yours in it. “Oh,” says Lin Yue. “That’s the right thing as well.”",
        },
        {
          label: "“Anyone who can walk, go home.”",
          tone: "demon",
          reply: "There’s a pause, and then a sort of tide. In a very few moments the yard is empty but for one sandal. “You can’t DO that!” cries Lin Yue. “He’d a boil! I’d been looking forward to that boil!” She runs out after them with the bandages trailing. It takes her until noon to get them all back, and they are so pleased at having been thrown out by the Sovereign in person that most of them feel better. “Eleven cured,” she admits. “Don’t ever do it again. Only perhaps on rest days.”",
        },
      ],
    },
    {
      id: "linyue_vs_lesson",
      place: CLINIC,
      find: "“...and THIS,” Lin Yue is saying, “is how you’d find a broken rib.” Nine very young apprentices are sitting on the floor with their mouths open. On the table there’s a melon with a face drawn on it, in a waistcoat. It’s plain that things haven’t gone well with the melon. She has juice up to both elbows. Nine heads turn towards the door, and then nine heads turn back to her, and one of them, at the front, with no teeth, puts up a hand. “Miss,” it says. “HE’S got ribs.”",
      answers: [
        {
          label: "Take your shirt off and lie down.",
          tone: "demon",
          reply: "There’s a gasp of pure joy. Lin Yue goes the colour of the melon. But she’s a teacher, and she does it properly, with two fingers, counting aloud, and only once loses her place, somewhere about the sixth. “And here,” she says, rather high, “is an OLD break, that wasn’t set by a, by a, it was set by himself, children, and what do we say about that?” “SHAME,” say the nine, with relish. The one with no teeth draws a picture of it. It’s up on the wall by evening, next to the melon.",
          later: "They’ve asked for you again. They’re doing knees. I said I’d see whether you were free, and then I had to go and stand in the cupboard.",
        },
        {
          label: "“The melon looks brave.”",
          tone: "neutral",
          reply: "“He IS brave,” says the one with no teeth. It turns out he’s called Uncle, and has a wife, who is a marrow. You sit down on the floor at the end of the row and learn how to find a broken rib. You’re not the best. The best is a small fierce girl who does it with her eyes shut, and Lin Yue watches her as people watch a kettle that’s starting to sing. “That one,” she says to you afterwards, scrubbing her arms. “That one’s going to be so much better than I am, Senior Brother. I can’t WAIT.”",
        },
        {
          label: "Ask what she’d do if it were real.",
          tone: "righteous",
          reply: "She thinks about it, and you see her put the melon down. “I’d tell him my name,” she says to them, not to you. “First. Before I touched him. And I’d ask him for his. You’ll want to rush. You’ll think, there isn’t time.” She wipes her hands. “There’s always time for that. He mustn’t be a rib. He’s somebody who’s having a dreadful day.” Nobody fidgets. Then the smallest one leans over to the melon and says, very politely, “I’m Bao. What’s your name?”",
        },
      ],
    },
    {
      id: "linyue_vs_ladder",
      place: TERRACE,
      find: "You find the ladder first. It’s up against the drying-shed, and there’s a pair of house-slippers standing neatly at the bottom of it. Lin Yue is on the roof. She’s sitting astride the ridge with her skirts tucked up and her arms round the chimney, and she isn’t doing anything at all. “I came up for the liquorice,” she says, in a small, careful voice, without looking down. “It dries better up here. That was before lunch. I’m perfectly all right, Senior Brother. I’m just going to live here now.”",
      answers: [
        {
          label: "Climb up and sit with her.",
          tone: "righteous",
          reply: "You sit on the ridge, with the chimney between you. You don’t say anything about getting down. After a time she takes one hand off the bricks, and looks at it, and points. “You can see the river market. That’s where the man with the barge gives me ginger. And that’s the infirmary at Willow Bank, they’ve a new door.” She points out eleven roofs, and who’s under them, and what they’ve got. Somewhere about the ninth she lets go of the chimney altogether, and doesn’t notice, and you don’t mention it.",
          later: "I went up for the liquorice by myself on Tuesday. I counted the roofs. I got all the way to fourteen before I remembered that I was frightened.",
        },
        {
          label: "Hold out your arms. “Jump.”",
          tone: "demon",
          reply: "“I will NOT,” says Lin Yue. She looks at your arms. She looks at the ladder, which is a long way off, and at the liquorice. “Are you standing on anything slippery?” “No.” “Have you eaten?” “Yes.” “Because if I broke your collarbone I’d have to set it, and I’d cry on it, and it’d never...” And then she’s in the air. She doesn’t scream. She says “Sorry!” all the way down. You’ve got her, and most of the liquorice, and she stays where she is with her face in your neck, laughing in little hiccups.",
        },
        {
          label: "“What’s the liquorice for?”",
          tone: "neutral",
          reply: "“Coughs,” she says. And then, because you’ve asked, “You slice it on the slant. Then you roast it in honey, only you mustn’t let it catch, and my mother used to...” She has turned round to tell you better. She has one foot on the ladder. She comes down it backwards, explaining about the honey, and at the bottom she steps into her slippers and stops dead. “I’m down,” says Lin Yue. She looks up at the roof. “That was very underhand of you,” she says. “May I use it on patients?”",
        },
      ],
    },
    {
      id: "linyue_vs_letter",
      place: CLINIC,
      hour: "night",
      find: "One lamp. She’s at the dispensary table with her chin on her fist, and in front of her there’s a letter, and she isn’t reading it. She’s arranging dried beans on top of it, in rows. “It’s from the Medicine Hall in the capital,” says Lin Yue, moving a bean. “They want me to come and be a Master. They’ve sent a hat.” She has the hat too. It’s on the skeleton. “It’s ever such a nice letter. It’s got ‘eminent’ in it. I’ve been trying to find out what I think, and the beans keep coming out even.”",
      answers: [
        {
          label: "Eat one of the beans.",
          tone: "demon",
          reply: "She looks at the place where the bean was. She looks at the rows. They aren’t even any more. “Oh,” says Lin Yue, very slowly. Then she takes the hat off the skeleton and drops it in the box with the lint. “I’d have had to give up the river market,” she tells it. “I’d have had to give up BOILS.” She writes “Thank you, but no” in her best hand, with a line about their kindness. It’s only when she’s sealed it that she says, “Senior Brother? Those were for constipation.”",
          later: "You were quite all right after that bean, weren’t you? I’ve been meaning to ask. Only it’s been on my conscience.",
        },
        {
          label: "“You’d be very good at it.”",
          tone: "righteous",
          reply: "“I know,” she says. It surprises both of you. She sits and listens to it. “I do, though. I’d be good. I used to think that if anybody ever sent me a letter like that, it’d be a mistake, and I’d have to give it back.” She folds it up, small, and puts it into the tin with the needles, where she keeps the things that matter. “I’m not going,” says Lin Yue. “But I think that I’ll keep it. For when it’s raining, and I’ve sewn somebody up crooked.”",
        },
        {
          label: "“What did the skeleton say?”",
          tone: "neutral",
          reply: "“He thinks it makes him look important.” She tips her head. “He was a doctor, you know. He left himself to the school. There’s a note in his ribs. ‘I was late for everything else.’” She’s smiling, and then she isn’t arranging the beans any longer, only holding one. “He stayed in one village for fifty years. No one ever sent him a hat.” She gets up and puts it straight on the smooth old head, at a better angle. “There,” she tells him. “Eminent.” And she comes back, and answers the letter in two lines.",
        },
      ],
    },
    {
      id: "linyue_vs_asleep",
      place: CLINIC,
      find: "All six cots are full. In the sixth, on top of the blanket, with her shoes on and a bowl balanced on her stomach, is the healer. An old man with a splinted leg is sitting up in the fifth, keeping guard over her with a spoon. “She said she’d sit down for a moment,” he whispers. “That was at second bell. I’ve been told that I’m not to get up. So I’ve been throwing beans at anybody who comes in.” He’s got a bean ready. He looks at you, and weighs it up.",
      answers: [
        {
          label: "Take the other end of the watch.",
          tone: "righteous",
          reply: "He gives you half of the beans. You do the door and he does the window. You get a steward, two apprentices and a Peak Elder, on the ear. At dusk she wakes all at once, says “Fourteen drops, not fifteen,” quite clearly, and sits up, and the two of you look at the ceiling. “Has it been busy?” says Lin Yue, feeling for her hair. “Dead quiet,” says the old man. There are beans all over the floor. She looks at them. She looks at your fist. She doesn’t say a word; but the bean she finds in her bed that night she keeps.",
        },
        {
          label: "Take off her shoes.",
          tone: "neutral",
          reply: "One of them has string for a lace. There’s a hole in the left stocking, and somebody’s drawn a face round it in medicine ink, so that the toe is a nose. “That was me,” says the old man. “She’d only have mended everyone else’s first.” You put the shoes side by side. She sighs, and turns over, and takes hold of your sleeve as if it were a corner of the blanket. You’d had things to do this afternoon. You do them all, quite adequately, by letter, with your left hand.",
          later: "Someone’s put new laces in my shoes. Red ones. I’ve asked everybody. The old gentleman says it was the wind.",
        },
        {
          label: "Carry her off to a proper bed.",
          tone: "demon",
          reply: "“Kidnap,” observes the old man with approval, and opens the door for you with his crutch. She wakes when you’re halfway across the yard, in the cold, under everybody’s eyes. “Put me down,” says Lin Yue. “I’m on duty. I’m a disgrace. Is this YOUR cloak?” She gets both hands well into it. “I’ll walk from the well,” she says. At the well she says, “From the steps.” At the top of the steps she’s asleep again, and holding on so hard that you have to take the cloak off as well.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "linyue_v_worst",
      ask: "Who’s the worst patient you’ve ever had?",
      line: "You. *She doesn’t even stop to think.* Then Lu Chen. Then a duck. The duck was very ill, but at least he didn’t say, “It’s nothing, it’s only a flesh wound,” with the bone looking at me.",
      replies: [
        { say: "What was wrong with the duck?", back: "Grief. His friend had been sold. I tried everything, and in the end I just carried him about in my apron while I did my rounds. He was much better by the end of the week. So was I. I’d been rather low myself, and hadn’t noticed.", later: "I saw my duck! At the river market. He’s got four children and he pretended not to know me." },
        { say: "I’m better than Lu Chen, surely.", back: "Lu Chen holds still. He sings, and it’s horrible, but he holds still. You read letters. You signed a treaty while I was taking an arrow out, Senior Brother, and you asked me how to spell “hereinafter”." },
      ],
    },
    {
      id: "linyue_v_duck",
      after: "linyue_v_worst",
      ask: "You were low, that spring. You never said.",
      line: "Didn’t I? No. *She winds a bandage that’s already wound.* It wasn’t anything with a name. I’d got so good at asking everybody how they were that I’d stopped being able to hear the question when it came the other way. It just used to go past.",
      replies: [
        { say: "How are you, Lin Yue?", back: "I’m... *She opens her mouth to say it, the usual thing, and you watch her put it back.* I’m tired, and my feet hurt. I’m a bit worried about the Wu baby. And I’m really very happy. I didn’t know that you could be all of those. Ask me again tomorrow?", later: "You’re going to ask how I am. I’ve been practising. Today it’s: hungry, proud, and there’s something in my shoe." },
        { say: "I’ll ask twice from now on.", back: "The second one’s the one that gets in. *She nods slowly.* I do that with patients! I ask, and they say “Fine,” and then I turn my back and do something with a jar, and I ask again. Oh, you’re going to do the jar on me. I’ll KNOW." },
      ],
    },
    {
      id: "linyue_v_smell",
      ask: "What’s that you’re boiling?",
      line: "Socks. *She lets that settle.* No, it’s black root and hawthorn, but there WAS a sock. I hung it up to dry, and it came down in the night. I’ve told nobody. Four people have said it’s the best batch I’ve ever done.",
      replies: [
        { say: "Then you’ll need the other sock.", back: "That’s exactly what I’m afraid of! *She’s got hold of your arm, she’s laughing so much.* I’ll have to write it down. “One left sock, woollen, blue, worn for a week by somebody worried.” They’ll be boiling it in the capital in a hundred years.", later: "The second batch was with no sock at all. They say that it isn’t the same." },
        { say: "Whose sock was it?", back: "Yours. *She says it to the ladle.* You left it here when I did your ankle. I was going to give it back. I was, Senior Brother! I’d only hung it up where I could see it." },
      ],
    },
    {
      id: "linyue_v_brother",
      ask: "Do you ever think about your brother?",
      line: "Most days. Less than I did. *She’s sorting pods, good ones to the left.* It used to be like a stone in a shoe, I’d walk so as not to feel it. Now it’s more like a stone in a pocket. I know that it’s there. I put my hand on it sometimes.",
      replies: [
        { say: "What do you miss?", back: "He used to walk on the outside. On the road, where the carts were. He was seven, and he’d got it from somebody that that was what you did. Whatever he did after, Senior Brother... he did do that. I’m allowed to keep that bit.", later: "I took the outside, on the river road, with one of my little ones. I hadn’t thought. My feet just did it." },
        { say: "Are you angry with him?", back: "Yes. *It comes out quite firmly.* I wasn’t for ages, I just kept on being sorry at everybody. And then one day I was pounding cinnabar and I thought, how DARE you. I broke the pestle. I felt a great deal better. I’ve got the pieces." },
      ],
    },
    {
      id: "linyue_v_pestle",
      after: "linyue_v_brother",
      by: 1,
      ask: "May I see the broken pestle?",
      line: "It’s here, look. It’s in with the good spoons. *It’s in two pieces, white stone, thick as a wrist.* The potter offered to join it. I said, no, thank you, it’s finished. I like to know that I could, that’s all. I look at it when somebody’s talking down to me.",
      replies: [
        { say: "Who’s talking down to you?", back: "There’s an Elder who explains fevers to me. I invented half of what he’s explaining! *She puts the pestle back, very gently.* I said, “How interesting,” last time, and I just rested my hand on this drawer. He went quite pale. He couldn’t have known. Could he?", later: "That Elder’s stopped explaining fevers. He asked me about one! I was so surprised that I got it wrong." },
        { say: "Remind me never to cross you.", back: "Oh, I’d never... *She considers it. She looks at the two halves, and at you, with her head on one side.* You leave wet towels on the scrolls, Senior Brother. I’m only saying that I’ve got two more pestles." },
      ],
    },
    {
      id: "linyue_v_young",
      ask: "What were you like, at ten?",
      line: "Useful. *She makes a face at it.* That’s what they put on my school paper. “Useful.” I got under tables and picked things up. I could be in a room for an hour before anybody knew. I once ate a whole wedding cake like that. It took me two days.",
      replies: [
        { say: "Nobody noticed the cake?", back: "They thought that it was mice! They put down poison, and I felt so guilty about the mice that I owned up. *She shakes her head.* The bride wasn’t even cross. She’d been wondering whether to marry him, and it gave her time to think.", later: "I told Su Tang about the wedding cake, and she’s looked at me with so much respect ever since. I don’t think I’ve ever been so proud." },
        { say: "Somebody should have noticed.", back: "Somebody did, in the end. The old herb-wife. She lifted the cloth up at a funeral and said, “You’ve got steady hands, for a mouse.” *She looks down at them.* That was my whole schooling. I still look under tables, you know. At other people’s weddings. You’d be surprised how often there’s one." },
      ],
    },
    {
      id: "linyue_v_dance",
      after: "linyue_v_young",
      ask: "Did you ever dance at those weddings?",
      line: "Nobody asked me. I knew all the steps, from the feet. That’s what you see, you know, under a table. I can do any dance in the tea hills from the knee down. *She looks at her own feet, doubtfully.* I’ve got no idea what the arms do.",
      replies: [
        { say: "Hold out your hand. Come here.", back: "Here? There’s a man with a... he’s asleep. All right. *She does, too: her feet are neat, quick, perfectly sure, and above them the rest of her is simply holding on to you and trying not to laugh.* What ARE the arms doing? Oh! Is it just this? Is this all it is?", later: "I’ve been doing the arms. By myself, with a broom. It isn’t the same, but he’s very light on his feet." },
        { say: "The arms are the easy part.", back: "That’s what people say who weren’t brought up under furniture. *She tries one. It takes a jar off the shelf, and she catches it in the other hand without looking.* That’s not a dance, that’s Tuesday. You’ll have to show me, some time when there’s nothing breakable. We could use the lake." },
      ],
    },
    {
      id: "linyue_v_afraid",
      ask: "What frightens you, these days?",
      line: "Getting used to it. *She doesn’t look up from her stitching.* I had a man in on Friday with his hand crushed, and I did it all properly, I was quick, and afterwards I went and had soup. And halfway down the bowl I thought, I didn’t mind. Lin Yue, you didn’t mind.",
      replies: [
        { say: "You minded. You just did it later.", back: "Over the soup? *She thinks about that for three whole stitches.* I put the spoon down, and I went back and sat with him. He was asleep. I didn’t need to be there. ...Oh. That WAS it, wasn’t it? That was the minding. It was only running a bit late. So does everything here.", later: "The man with the hand’s gone home. He can hold a cup. He showed me, eleven times. I minded so much that I had to go outside." },
        { say: "Somebody has to keep steady.", back: "That’s what my teacher said. He’d hands like a rock, and he couldn’t remember a single name. *She bites off the thread.* I’d sooner shake a bit. I’ve decided. I’ll do it between patients, where it won’t show in the sewing." },
      ],
    },
    {
      id: "linyue_v_dayoff",
      ask: "What would you do with a whole day off?",
      line: "Sleep until it was rude. Then I’d have a bath, and I’d stay in it when it went cold, just because nobody was knocking. And I’d eat something with my hands. *She stops, with her eyes far away.* And at about four o’clock I’d get worried and come in.",
      replies: [
        { say: "I’d lock the clinic. And lose the key.", back: "You wouldn’t. ...Where would you lose it? *She’s leaning on the broom, dreaming.* Somewhere that I’d have to go a long way to look for it. By a river. With a picnic. I’d be ever so cross with you, Senior Brother, the whole day.", later: "I went to lock up last night, and there wasn’t any key, and my heart gave such a jump! It was in my other apron. I was quite disappointed." },
        { say: "And who’d you spend it with?", back: "Well, you’d be in the bath. *She hears it. She drops the broom.* I mean that you’d be there! In the DAY! In the day, generally! *It’s no good. She’s picked the broom up the wrong way round, and she’s sweeping the floor with the handle.*" },
      ],
    },
    {
      id: "linyue_v_best",
      ask: "What went right today?",
      line: "Oh, nobody ever asks that one! *She puts down everything she’s holding, so as to do it justice.* Old Mrs Pei stood up. From the chair, by herself. She’s been wanting to for a year. And do you know what she did? She sat down again. She said, “Well, I’ve seen it now.”",
      replies: [
        { say: "I’ll ask it every time, then.", back: "You’ll get such dull answers. “A boy ate an egg.” *But she’s smiling as if you’d handed her something warm.* I think I’d start looking out for them. I’d see one, and I’d think, there, that’s his, I’ll keep that for him.", later: "I’ve got yours ready! What went right: a baby sneezed, and it surprised him so much that he laughed. It was his first. I saw it, Senior Brother. I was right there." },
        { say: "She’ll run next year.", back: "She says she’s going to dance on her husband’s grave. *Lin Yue hesitates.* I THINK that it’s meant nicely. He’d asked her to. They used to go dancing. I said that I’d hold her stick, and he’s got one of those flat stones, so it ought to be quite safe." },
      ],
    },
    {
      id: "linyue_v_sorry",
      ask: "How many times have you said sorry today?",
      line: "I don’t... sorry, what? *Her hand flies to her mouth.* That one doesn’t count, that was only a noise. Su Tang keeps a tally. It was forty-one yesterday, and nine of them were to furniture.",
      replies: [
        { say: "What did the furniture say?", back: "The chair was very good about it. *She’s perfectly solemn.* It’s the door that sulks. I walked into it backwards with a tray and we both said it at once, that was Han Feng on the other side. I’d apologised to it for a week before I found that out.", later: "Twelve! It was twelve yesterday, Senior Brother, and Su Tang’s asked if I’m ill. I’m sorry, I mean, I’m not. Thirteen." },
        { say: "I’ll trade you. Say “thank you” instead.", back: "Instead of... “Thank you, I’m in your way.” *She tries it out on the table leg.* “Thank you, I’m late.” Oh, that’s so much nicer. It’s as if they’d given me something. I think that they had, all this time, and I’d just been handing it back." },
      ],
    },
    {
      id: "linyue_v_us",
      ask: "When did you first like me?",
      when: { chapter: 3 },
      line: "I can’t tell you THAT. *She tells you at once.* You were being dreadful to somebody. In the Law Hall. And there was a wasp, and it was on its back, and you turned it over with your sleeve, and went straight on being dreadful. Nobody else saw. I thought, oh, no.",
      replies: [
        { say: "“Oh, no”?", back: "I’d such a sensible year planned! *She has both hands over her face, and is looking at you between them.* I was going to learn the pulses. And I went home and couldn’t remember one single pulse. I kept thinking, he used his sleeve.", later: "There was a wasp in here this morning, on its back. I looked at it for quite some time, Senior Brother. Then I went and found a sleeve." },
        { say: "It might have stung me.", back: "It did! I saw you put your hand behind you. And you never said, and I had the ointment in my bag, I had it in my HAND, and I was too shy. *She takes your hand, and turns it over, and looks for it, years too late.* There. That’s where it was. I’m so sorry I didn’t come." },
      ],
    },
  ],
  favours: [
    {
      id: "linyue_vf_dress",
      title: "The peach-silk dress",
      glyph: "裳",
      ask: "What did you just push under the cot?",
      asked: "“Nothing!” says Lin Yue. A peach-coloured sleeve is hanging out. She looks at it. She gets down on her knees and pulls out the rest.\n\nIt’s a festival dress, or it means to be. The pieces are tacked together with surgical thread, in the smallest, straightest stitches you have ever seen, and there’s a great hole down one side where the silk ran out. “I’ve only ever had ones that were somebody’s,” she says. “First my aunt’s, and then the sect’s. So I thought, I can sew. I sew all day. I sewed up a man called Fu.” She turns it so that the hole’s to the wall. “I just wanted to find out what I’d pick. It’s taken me since spring to find out that it’s peach.”",
      answers: [
        { label: "“Peach. With big silly sleeves.”", tone: "neutral", reply: "“How big?” says Lin Yue. You show her. “I’d knock over every single...” She stops, and holds out her arms, and looks along them at something that isn’t there yet. “I wouldn’t be working,” she says slowly. “That’s what they’d be FOR. You couldn’t work in them.” She has written it down on her cuff before you’ve finished: *silk, enough to be stupid with.*" },
        { label: "“Put a pocket in it.”", tone: "righteous", reply: "She stares at you. “In a festival dress?” “For the needles. And a roll of lint. You’ll only fret.” There’s quite a long silence. “I’ve been trying so hard,” says Lin Yue, “to think who I’d be, with no bag.” She folds the dress over her arm, and pats it, on the hip, just where a pocket would go. “I’d be me,” she says. “Wouldn’t I? I’d just be me, in peach.”" },
        { label: "“Leave the back to me.”", tone: "demon", reply: "“To you?” She has gone very still. “What’s wrong with the back?” “Nothing. There’s just too much of it.” It takes her a moment. Then she sits down on the cot, on the pins. “Ow,” says Lin Yue. “I couldn’t. How low?” You show her. She says that it’s out of the question, she’d catch her death, and what would the Elders think; and she measures it, twice, with a bandage, to be sure how much out of the question it is." },
      ],
      needs: [
        { kind: "resource", key: "yak_wool", qty: 6, use: "To line it, for a cold night" },
        { kind: "resource", key: "river_pearl", qty: 12, use: "Buttons. She’s always wanted buttons" },
        { kind: "resource", key: "flame_lily", qty: 10, use: "The peach, if you’re quick with the dye" },
      ],
      bring: "Tip it all into her lap",
      made: [
        "She won’t let you look until the lanterns are lit. Then the curtain round the sixth cot is pulled back by a very small apprentice with a sense of occasion.\n\nIt’s peach. The sleeves come down nearly to the floor, and they’re enormous, and they’re ridiculous, and she has put them out on either side to keep them off the medicine and can’t now see how to get through the door. “I can’t pick anything up,” says Lin Yue. She sounds quite dazed. “Somebody dropped a spoon, and I just had to STAND there.” She takes one step, and the silk comes after her a moment later, like water making up its mind. She does it again, to feel it.",
        "She won’t let you look until the lanterns are lit. Then the curtain round the sixth cot is pulled back by a very small apprentice with a sense of occasion.\n\nIt’s peach. It falls from her shoulders to her toes in one long quiet line, and she stands in it with her hands clasped, and she looks like someone in a painting whom nobody has ever asked to fetch anything. “Is it all right?” says Lin Yue. “Feel here.” She puts your hand on her hip. There’s a pocket. There are six needles in it, a roll of lint and a barley sugar. “It doesn’t show,” she says blissfully. “But I KNOW.”",
        "She won’t let you look until the lanterns are lit. Then the curtain round the sixth cot is pulled back by a very small apprentice with a sense of occasion.\n\nIt’s peach, and it’s quite proper. It comes up to the collarbone; the Elders could have it to tea. “Well,” says Lin Yue, rather breathless, “that’s the front.” She takes a lantern off its hook, as if she’d just thought of something in the yard, and she turns, and goes away from you down the whole length of the clinic, slowly, in the lamplight, between two rows of snoring men. She gets to the end. “I’m not coming back,” says her voice, very high, “until you’ve said something.”",
      ],
      thanks: [
        { label: "“There you are.”", tone: "righteous", reply: "It isn’t much of a thing to say. She stands and looks at you with the lantern in both hands, and her eyes get brighter and brighter. “That’s what I thought,” she says. “I looked in the bucket, there isn’t a mirror, and I thought, oh! There I am. I’d wondered where I’d got to.” Then she laughs and wipes her nose, and finds that she has done it on eleven yards of silk." },
        { label: "Offer her your arm. “There’s a festival.”", tone: "neutral", reply: "“There isn’t. It’s Thursday.” But she’s taken it. So you walk her twice round the well, and along by the kitchens, where they come out with their ladles to look, and somebody finds a drum. She holds up the lantern, so that they can see the buttons. “I made it,” Lin Yue tells the cook, and the cook’s boy, and the dog. “Me. I did the hem. Would you like to see the hem?” By the time you get back it is one." },
        { label: "Say nothing. Walk round her once.", tone: "demon", reply: "She bears it for about half of the way. “You’re doing it on purpose,” says Lin Yue. A pearl button’s going up and down very quickly just under her throat. “I’ve seen you look at a map like that. Before you took the... Senior Brother. There are SICK people here.” “They’re asleep.” “So they are,” she says faintly. She reaches out to one side, without taking her eyes from you, and draws the curtain." },
      ],
      look: "festival",
    },
    {
      id: "linyue_vf_kettle",
      title: "A kettle that whistles low",
      glyph: "壺",
      ask: "Why are you glaring at that kettle?",
      asked: "“I’m not glaring. I’m being disappointed at it.” It’s a good kettle. It’s copper, it was a present from the Elders, and it has just gone off like a stuck pig. Down the row four people sit up in bed, and one falls out.\n\n“They’ve only just got off to sleep,” says Lin Yue, tucking the fallen one back in. “And they need the steam, all night. So I sit here and I take it off just before. I’ve got to know the look that it gets.” She yawns until her ears move. “I had to give up blinking. There was a tinker in the tea hills who made one that sang. It was only a low sort of note. You’d hear it in your sleep and know that somebody was up.”",
      answers: [
        { label: "“What note would you want?”", tone: "neutral", reply: "She thinks. Then she hums it, rather shyly, down in her chest: one note, not quite steady, like somebody going along a passage with a lamp. The man in the fourth cot says “Mm,” without waking up, and turns over. “That one,” whispers Lin Yue. “It’s what my mother did when she was looking for her spectacles.” She makes you hum it back until you have it right." },
        { label: "“I’ll sit up with it. You sleep.”", tone: "righteous", reply: "“You’d let it boil,” she says. But she has put her head down on the table, just to argue from there. “You’ve got to watch the spout. It sort of holds its breath. And then you...” You watch the spout. It does hold its breath. You take it off eleven times before the sun’s up, and in the morning she finds your notes, in columns, on the back of a sutra. “It’s got a TEMPER,” you’ve written. She pins that up." },
        { label: "“I’ll have a word with the kettle.”", tone: "demon", reply: "You draw your sword. “Not in the CLINIC,” hisses Lin Yue, with her hand over her mouth. You tell the kettle, in the voice that you keep for rebel lords, exactly what will happen the next time. There’s a silence. It ticks. A thread of steam comes out of it, very, very quietly. They’re all awake now, the whole row, stuffing the blankets into their mouths. It lasts nearly until midnight, and then it screams the place down." },
      ],
      needs: [
        { kind: "resource", key: "purple_bamboo", qty: 12, use: "The whistle: it wants to be wood, not tin" },
        { kind: "resource", key: "pine_resin", qty: 8, use: "To seat it, so that it can’t rattle" },
      ],
      bring: "Fit the new whistle",
      made: [
        "It takes you the afternoon and nine whistles. The first eight sound like geese. The ninth you hold up to the spout, and wait, and the water starts to talk to itself.\n\nIt comes so low that you feel it in the table first. It isn’t quite steady. Nobody wakes up. All along the row, one after another, shoulders come down from round people’s ears. Lin Yue has her hand flat on her breastbone. “She’s found them,” she says, after a time. “Her spectacles. That’s the sound that it was when she’d found them.” She lets it sing until it’s nearly dry.",
        "It takes you the afternoon and nine whistles. The first eight sound like geese. The ninth you hold up to the spout, and wait, and the water starts to talk to itself.\n\nIt’s a low note, brown, like a cat in another room. Nobody wakes up. You turn round to tell her so; and she’s gone, she’s asleep, sitting straight up on her stool with the oven cloth in her hand, all ready. She’d been waiting for the look that it gets. You move the kettle over to where it can just keep on murmuring. She sleeps the whole night through on your shoulder, and it’s still telling her, at dawn, that somebody’s up.",
        "It takes you the afternoon and nine whistles. The first eight sound like geese. The ninth you hold up to the spout, and wait, and the water starts to talk to itself.\n\nIt’s a low note, respectful, almost a hum. “Listen to that!” says the man in the fourth cot. “It’s REFORMED.” There’s some applause. Somebody wants to know what you said to it. Lin Yue’s leaning on the doorpost with the oven cloth over her face, and her shoulders are shaking. “They’ll all bring theirs now,” she says. “I had a message this morning. There’s a woman at Willow Bank who’d like you to speak to her stove.”",
      ],
      thanks: [
        { label: "“Now go to bed.”", tone: "neutral", reply: "“I’ll just see that it...” She meets your eye. “Yes, Senior Brother,” says Lin Yue meekly. She goes; you hear the cot creak behind the curtain. It’s quiet for a time, except for the low brown note going along in the dark. Then, from behind the curtain, not quite in tune, she starts to hum it back." },
        { label: "Hum along with it.", tone: "righteous", reply: "You’ve got it right now; she’d made sure of that. She comes in underneath, a little flat. Then there’s a cracked old bass from cot four, and somebody’s aunt. It isn’t a tune, it’s only the one note, with six people in it and a kettle. It goes on for quite a while. No one likes to be the first to stop." },
        { label: "“It owes you a year’s sleep.”", tone: "demon", reply: "“I’ll send it a bill,” says Lin Yue. She does, too. She writes it out, all the nights, in her best dispensary hand, and props it against the spout. *Three hundred and sixty-five, at eight hours. Will accept instalments.* The next morning someone has written *Paid: one*, underneath, in steam-blotted ink. She has never been able to find out who." },
      ],
    },
    {
      id: "linyue_vf_kite",
      title: "Little Wu’s kite",
      glyph: "鳶",
      ask: "Why is there a kite in the bandage drawer?",
      asked: "“It’s having an operation,” says Lin Yue. It has been in the wars. One wing’s in splints. “It’s little Wu’s. He’s got to lie flat until the new moon, he mustn’t so much as sit. And he’s five.” She lowers her voice. “He doesn’t cry. He asked me what it was doing out today. The sky! He said, ‘What’s it DOING?’” She untangles a finger’s length of tail.\n\n“So I thought, if it was really light. If it was up, and I’d brought the string in at the window and tied it on to his finger... he’d feel it, wouldn’t he? He’d know what it was doing.” She looks at the thing in the drawer. “It weighs as much as a tea tray. I’ve only ever made one before. It killed a hen.”",
      answers: [
        { label: "“Paint him on it. Flying.”", tone: "neutral", reply: "“With his arms out!” She has the ink already. She draws as she does everything, quickly, and with too much kindness. The boy on the paper has enormous ears. “He HAS got enormous ears,” says Lin Yue. “He’s very proud of them. He can hear the cook drop things.” She gives him a hat, and then his boots. She thinks, and then puts in a hen, a long way below, looking up, and forgiving her." },
        { label: "“Give it a tail. A mile of it.”", tone: "demon", reply: "“What out of?” says Lin Yue. You both look at the bandages. “Those are for the sick,” she says. “He’s sick.” She’s a person who has never in her life wasted a finger’s breadth of lint. You watch her struggle. Then she takes hold of the end of the longest roll in the drawer, and shuts her eyes, and throws; and it goes right down the length of the clinic, unrolling, with everyone cheering it on from their beds." },
        { label: "“Two strings. One for you.”", tone: "righteous", reply: "“Me? I’d be holding the...” She looks round for what it is that she’d be holding, and there isn’t anything. “I used to watch them,” she says, “from the drying-racks. It was always other people’s.” She cuts a second length of string. She measures it by her arm, and by the window, and by some long-ago hill that you can’t see. “I’d be there if he pulled too hard,” she says. “That’s why. It’s medical.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 15, use: "Split as thin as a whisker" },
        { kind: "resource", key: "heron_plume", qty: 5, use: "It’ll fly better if it thinks it’s a bird" },
      ],
      bring: "Take it up on the roof",
      made: [
        "You run. She holds it over her head at the other end of the yard and screams “NOW!”, and it goes up out of her hands as if it had only been waiting to be asked.\n\nYou bring the string down through the window. The boy’s lying as flat as a letter. She ties it round his finger, with a bow. He looks at the ceiling, and nothing happens, and nothing happens. Then his whole hand jumps. “Oh!” says little Wu. His eyes have gone perfectly round. “It’s ME up there,” he says. “Isn’t it? I can see the river.” He tells the ward all about it. He tells them till it’s dark. He even sees the hen.",
        "You run. She holds it over her head at the other end of the yard and screams “NOW!”, and it goes up out of her hands with eighty yards of good clean bandage pouring up after it, on and on, like somebody pulling a river out of a hat.\n\nYou bring the string down through the window. The boy’s lying as flat as a letter. She ties it round his finger, with a bow. He looks at the ceiling. Then his whole hand jumps, and right across the window, very slowly, end to end, goes the tail. It takes quite some time. “It’s looking for me,” says little Wu. All down the row they’ve turned their beds round to see.",
        "You run. She holds it over her head at the other end of the yard and screams “NOW!”, and it goes up out of her hands as if it had only been waiting to be asked.\n\nYou bring both of the strings down through the window. The boy’s lying as flat as a letter. She ties one of them round his finger, and he looks at the other. “That’s yours,” he tells her. So she gets up on the cot, and lies down flat next to him, in her apron, with her shoes sticking out. You tie the bow. You see both of their hands jump at once. Neither of them says a word. They’ve got exactly the same face on.",
      ],
      thanks: [
        { label: "Go out and keep it flying.", tone: "righteous", reply: "You stand in the yard until your arms ache, letting it out when it pulls and coaxing it along when it sulks. The wind goes round to the west. It’s nearly dark when Lin Yue comes out and puts a shawl over you. “He’s asleep,” she says. “He’s still got hold of it.” She tips her head back. You can’t see it any longer. “It’s still up,” she says, and she holds on to the string, just above your hand, to feel." },
        { label: "“What’s it doing, doctor?”", tone: "neutral", reply: "She listens to her finger, as she would for a pulse. “It’s strong,” says Lin Yue. “It’s quick. It’s a bit wild on the left.” There’s straw in her hair. “It’s showing off, I think. There’s somebody it likes.” She doesn’t give you the string. She gives you her hand with the string on it, so that you can both tell." },
        { label: "Tie the end to the Law Elder’s hat.", tone: "demon", reply: "You really shouldn’t have. The Elder’s crossing the yard with his arms full of statutes. There’s a tug. Little Wu gives a shriek, “I’ve caught something!”, and hauls. They can hear him laughing in the kitchens. They have to hold him down. “It’s very bad for him,” gasps Lin Yue, holding the boy’s legs, with the tears running down her face, “he’s not to be excited, oh, Senior Brother, do it AGAIN.” The hat comes down at Willow Bank. They’ve sent to say that they’re keeping it." },
      ],
    },
  ],
  enough: [
    "I’ve told you everything I know, Senior Brother! You’ll have to wait until something happens to me. Shall we do something, instead?",
    "I’m all out of words, I’ve used them on you and a man with gout. Stay anyway? You could hold things.",
    "Do you know, I don’t want to talk. I want to be somewhere with you and no buckets.",
  ],
  bye: ["Go on, before I find something that needs holding.", "Mind the step. Mind the bucket. ...Mind yourself.", "Come back when you’re not bleeding. I like you like that.", "I’ll be here. I’m always here. I’m so glad I’m always here."],
};
