import type { VisitWords } from "./types";

// Bai Ruoxi when you go to her: she says the shortest thing there is to say, at full volume, and then she thinks about it for a week.
const RING = { art: "halls/martial_arena_3", name: "Her ring, the Martial Arena" };

export const VISIT_RUOXI: VisitWords = {
  id: "ruoxi",
  home: RING,
  hello: {
    morning: [
      "You are up. I am up. Good. That is most of a war.",
      "Morning. I have run the wall, eaten, and run it again. The second time was to see if you were coming.",
      "Stand there. In the sun. No, I do not want anything. It looked empty.",
    ],
    day: [
      "I heard your boots at the gate. Left, right, stop, somebody talked to you, left, right. Sit.",
      "There you are. I had a thing to say. I practised it. It has gone. Sit down while I look for it.",
      "Mind the sand. It is raked. *She looks at your footprints.* ...Leave them. They are good ones.",
      "Break for ten! All of you! Go and look at something else! *She turns round to you.* Hello.",
    ],
    night: [
      "The ring is shut. You are not the public. Come in.",
      "I was about to put the lamp out. I have been about to for an hour.",
      "Late. Cold. Your hands are blue. Give them here, I have a pocket.",
    ],
  },
  back: ["You left. You came back. I approve of the second part.", "Did you forget something? ...Was it me? Say yes."],
  scenes: [
    {
      id: "ruoxi_vs_oldsword",
      place: RING,
      hour: "day",
      find: "There’s an old man in the ring. He’s eighty-eight, he’s come six days on a mule, and it’s taking him some time to get his sword out. “Lou Kui, of the Long Ford!” he calls. “I hear that you’re the best on this mountain!” “Yes,” says Bai Ruoxi. She sees you at the rope, and marches over. She’s sweating. She hasn’t been, all day. “He wants a fair fight,” she hisses. It carries to the back wall. “His daughter is behind the water butt. She says, let him win. I do not let people win! It is spitting on them! But if I hit him, he will *die*. What do I do?”",
      answers: [
        {
          label: "“Ask him what he’d call fair.”",
          tone: "righteous",
          reply: "She goes back and asks him. Lou Kui thinks. “Well,” he says, “don’t be polite.” So they salute, and take guard, and look at one another. Nobody moves. You can hear the mule eating. Her eyes go to his wrist, and his hand shifts, a hair’s breadth. His go to her knee, and her foot slides back. There’s sweat running down his nose. It lasts as long as it takes to drink a pot of tea; and then all at once the two of them breathe out. “Shoulder,” says Lou Kui, very pleased. “You’d have had me in the shoulder.” “You had my knee first,” says Ruoxi. “*Twice*.”",
          later: "Lou Kui got home. He wrote. He has thought of what he should have done about the shoulder. He is right. I am dead. I am writing back.",
        },
        {
          label: "“Hit him. He’s come a long way for it.”",
          tone: "demon",
          reply: "She looks at you, and then at him. “Yes,” she says slowly. “He has.” She walks back into the ring, and salutes him, and hits him. It’s only one. It’s a real one. It takes him under the ribs with the flat, and Lou Kui of the Long Ford goes backwards over the rope with his beard streaming, and into the straw. The daughter screams. There’s a silence. Then the straw heaves. “HA!” it bellows. “HA! Did you see that, Ping? She HIT me!” He comes up with a face like the sunrise. “Eleven years they’ve been helping me down STEPS!”",
          later: "The old man’s daughter wrote to me. He wears the bruise with his shirt open. He is unbearable. She has thanked me. I did not know that you could be thanked for that.",
        },
        {
          label: "“Do for him what you’d never show anybody.”",
          tone: "neutral",
          reply: "It takes her a moment. Then she sends out the whole yard, daughter and all, and shuts the gate. She’s left you in. “This is mine,” she tells the old man. “It is not finished. There is a hole in it. Nobody has seen it.” And she does it, from the first step to the last, with the snow-light running off the blade, and stops; and there’s the hole. You’d never have noticed. He has. He’s forgotten about his back. He gets up off the mule-block, and puts two fingers under her elbow, and lifts. “Try it from there,” says Lou Kui. She does. You see her mouth come open.",
          later: "I did it again this morning. From where he put my elbow. It goes *all the way round*, {name}. Eighty-eight! He had it in his fingers! He came to me for a *fight*!",
        },
      ],
    },
    {
      id: "ruoxi_vs_lecture",
      place: { art: "cities/inkstone_academy", name: "The lecture hall, Inkstone Academy" },
      hour: "day",
      find: "The board outside says *General Bai Ruoxi: Upon the Philosophy of the Blade. One hour.* Inside there are forty scholars with their brushes up. Ruoxi’s behind the lectern, holding on to it as if it might get away. “Do not get hit,” she says. Forty brushes write it down. There’s a pause. It goes on. She catches sight of you, in the doorway, and you’ve never seen anyone so glad. “That was all of it,” she tells you across the room, in what she believes to be a whisper. “I have said it. I thought there would be more. There are fifty-eight minutes *left*.” They’re writing that down as well.",
      answers: [
        {
          label: "Put your hand up. “Which way do you duck?”",
          tone: "neutral",
          reply: "“Toward it,” says Ruoxi at once. “Not away! Everybody goes away. It is *expecting* that.” She’s let go of the lectern. “You go in, under, here. I will need somebody. You.” It’s a very thin scholar. She stands him up, and she shows him where to put his feet. “Now, I am a sword.” A hand goes up at the back, and then nine. What if it’s two swords? What if one’s frightened? “Good!” cries Ruoxi. “You will be! Bring it with you!” When the bell goes she’s sitting on the edge of the platform, swinging her boots, and there are forty people on the floor around her. “But I have not *finished*,” she says.",
          later: "The thin scholar was robbed on the road. He went in and under. He has *two* purses now. He has written me nine pages about it. I read them twice.",
        },
        {
          label: "“Ask who’s been hit.”",
          tone: "righteous",
          reply: "Nobody has. They look at one another. Then a hand goes up in the front row, a long way, and it shakes. He’s the porter. He’s only there to see to the lamps. “The Red Ford, ma’am,” he says. “When I was sixteen.” “Where?” says Ruoxi. He shows her. She comes down off the platform, and pulls up a stool, and undoes her cuff, and shows him one of hers. He leans in to look. “Did yours itch when it snowed?” he says. They’ve forgotten that anyone’s there. No one’s writing. One of the scholars, very quietly, has got up and gone to see to the lamps.",
        },
        {
          label: "Throw something at her.",
          tone: "demon",
          reply: "It’s an inkstone. It was the nearest thing. She takes it out of the air without looking, and she lights up all over. “YES,” she says. “Like that! Again! All of you!” There’s a terrible moment of doubt. Then a professor of ethics, aged seventy, stands up and lets fly with a bun. You’d say that it’s about ten minutes before the windows go. She’s up there in the thick of it, batting things back with the Dean’s ruler, and shouting out who’s dropping his shoulder. “They have asked me to return,” she tells you on the way home. There’s ink in her ears. “Next month. They are bringing *vegetables*.”",
        },
      ],
    },
    {
      id: "ruoxi_vs_loaves",
      place: { art: "halls/spirit_kitchen_3", name: "The Spirit Kitchen, past midnight" },
      hour: "night",
      find: "A very large recruit is coming down the kitchen passage in his nightshirt, with his eyes shut. Three paces behind him, on tiptoe, is Bai Ruoxi, carrying a blanket. She sees you, and she claps her hand over *your* mouth. “Duan,” she breathes. “He walks. Every third night. Do not wake him.” He goes to the bin. He rolls up his sleeves. He’s asleep, he’s smiling, and he starts to make bread. “He was a baker,” Ruoxi whispers. “He came here to be a hero. He is the worst that I have ever had. He falls over his *spear*.” You look at the great hands going round, and it comes to you where all that good bread’s been coming from.",
      answers: [
        {
          label: "“Doesn’t anybody know?”",
          tone: "neutral",
          reply: "“Su Tang thinks that I do it. She *thanked* me. I did not say anything, it was very uncomfortable.” She’s gone red with whispering. “He would be ashamed. He wants to be somebody. He said that at home he was only the bread.” Duan has done twelve. He lays a cloth over them, and pats it, like the head of a child. Ruoxi steps up and puts the blanket round his shoulders, and turns him to the door. “Good work,” she tells him, close to his ear. “*Very* good work.” He goes back up to bed with it, smiling. She does it every time, she says. He’ll have it from somebody.",
        },
        {
          label: "Take your sleeves up, and help him.",
          tone: "righteous",
          reply: "He makes room for you. He doesn’t open his eyes, he simply moves along, and there’s a lump of dough in front of you. When you do it wrong a large warm hand comes over yours and does it right. After a while there’s somebody on his other side. She punches hers. The hand comes across, and stops her, and shows her: *push, and let it come back.* Ruoxi’s face is a study. She pushes, and lets it come back. “I have shouted at this man for two months,” she whispers over the loaves. “He has never shouted at me. Not once. Look at that. I have been teaching the wrong one of us.”",
          later: "I moved Duan to the kitchen. I said that it was an honour, for one man only. He cried. And he has stopped walking. He sleeps! Now *I* wake up, every third night, and go down there.",
        },
        {
          label: "“Duan? What do you think of her?”",
          tone: "demon",
          reply: "She grabs for you. It’s too late. “Commander?” says Duan, fast asleep, kneading. “She’s LOUD.” Ruoxi stands there with her hands out. “We all do her walk,” he goes on comfortably. “When she’s gone. Nan does it best. She knows. She thinks we don’t know that she knows.” He turns the loaf over. “She’d come and get you, though,” says Duan. “If it was bad. You’d hear her a mile off. I think about that, when I’m scared. I think, she’ll be along in a minute, shouting.” It’s quite silent in the kitchen. “There is flour in my eye,” whispers Bai Ruoxi. “Both. Both eyes.”",
        },
      ],
    },
    {
      id: "ruoxi_vs_splinter",
      place: { art: "spots/pine_grove", name: "A log above the arena" },
      find: "Bai Ruoxi’s sitting on a log with her back to the path. There’s a glaive beside her, and an axe, and what seems to be a pair of tongs; and she’s holding her left hand out in front of her by the wrist, at arm’s length, and glaring at it. She doesn’t get up. “It is nothing,” she says. “Go away. Do not go away.” You look. It’s in the ball of the thumb. It’s a splinter. It’s about as long as an eyelash. “I have had an *arrow* through that arm,” says Ruoxi hoarsely. “I pulled it out and I threw it back. This has been in since breakfast. It is so *small*. There is nothing to hold on to.”",
      answers: [
        {
          label: "“Tell me about the arrow.”",
          tone: "righteous",
          reply: "“It was at the salt gate. There were nine of them.” You’ve got her hand on your knee, palm up, and you’re bent over it. It’s as hard as a saddle. “One was on the roof. He was good. I saw him and I thought, that one has a sister, he is wearing somebody’s scarf. So I did not throw at him. I threw at the *roof*, and it...” She stops. You hold up the splinter, on the end of your finger. She looks at it for some time. “I had not got to the end,” says Ruoxi. She doesn’t seem to want the hand back. “Go on looking. There may be another one.”",
        },
        {
          label: "Pick up the axe. “Look away.”",
          tone: "demon",
          reply: "She looks at the axe. She looks at you. She actually lays the thumb on the log for you, and squares her jaw. “Do it,” says Bai Ruoxi; and then she sees your face. “You...” She’s laughing so hard that she has to lean on you, and there’s a good deal of her; it goes on and on, in great barks, like a dog that’s been let out. When she’s wiped her eyes you show her what you’ve got between your nails. “When?” she demands. Somewhere about the third bark, you tell her. She’s looking at her thumb in wonder. “I was not even *guarding*,” she says.",
          later: "I have kept it. It is in a box, with cotton. It is the smallest thing that ever beat me, and I know that you want to laugh. Laugh. I like it.",
        },
        {
          label: "Take the thumb, and use your teeth.",
          tone: "neutral",
          reply: "She stops breathing. It’s the only practical way, you explain, as well as you’re able. It tastes of leather and pine. “Yes,” says Ruoxi, somewhere above your head, in a voice that you don’t know. “Practical.” You’ve got it. You spit it out into the moss, and sit up. She’s crimson to the collar. She’s still holding her hand just where you left it, in the air, as if there was a bird on it. “Hm,” she says. She clears her throat, and a pigeon goes up. “My other hand,” says Bai Ruoxi, looking hard at a tree. “It has been on that log as well. I think that you should check.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "ruoxi_v_steps",
      ask: "How far is it, from your door to mine?",
      line: "Two hundred and twelve paces. That is by the path. *She has answered before you’d finished.* I have got it to ninety. You go along the wall, you jump the kitchen yard, and you go straight over the wash-house. I practise it at night. If you shouted, I would be there before you had shut your mouth.",
      replies: [
        { say: "And if I only wanted company?", back: "*You can see her pace it out.* Then I would take the path. I would knock. I would have brushed my hair. ...That is slower. It is about a quarter of an hour. Give me some warning, and I will do it at a run.", later: "I came to your door last night. By the path. I had brushed my hair. You were asleep, so I stood there for a bit, and I went home. It was very good. I am doing it again." },
        { say: "What’s it like, over the wash-house?", back: "Steep. Mossy. *She looks to the side.* The first three times were good. I do not wish to speak about the fourth." },
      ],
    },
    {
      id: "ruoxi_v_washhouse",
      after: "ruoxi_v_steps",
      ask: "What happened, the fourth time over the wash-house?",
      line: "I went *through* it. It was the middle of the night. There is a copper under there, for the sheets. It was full. It was warm. *She’s staring fixedly at the horizon.* So I sat there. I did not know what one does next. And then the washerwoman came in with a candle, and she looked at me, and she said, “Whites are Thursdays.”",
      replies: [
        { say: "What did you do?", back: "I said, “Sorry.” I got out. She gave me a towel. I came back in the morning with tiles, and a ladder, and I mended it. *One shoulder goes up.* And she had left out a plank for me, nailed on, along the ridge. With a *rail*. She had not said a word to anyone.", later: "The washerwoman has moved the copper. It is a foot to the left. She said that it was for the light. She has put a mattress where it was." },
        { say: "How warm was it?", back: "Very. *She thinks. She’s always fair.* It smelled of soap. I had been cold since the pass, I think, and I had not noticed. I did not get out quite as soon as I have told people." },
      ],
    },
    {
      id: "ruoxi_v_cups",
      ask: "Is there anything that frightens you?",
      line: "Cups. *It’s quite flat.* The small ones. The envoys bring them. They are like an eggshell, and they have no handle, and somebody’s great-grandmother is always involved. I have killed eleven. I do not grip them! I only *think* about it. At the last treaty I held one for three hours, and I did not drink, or breathe out.",
      replies: [
        { say: "Couldn’t you put it down?", back: "On what? The table was *also* thin. *She scrubs at her face.* The ambassador told people that I had iron composure. He has sent me a present, for it. It is in that box. It rattles. I know what it is, {name}. I am not going to open it.", later: "I opened the box. It was cups. Six. One was broken already. I have never been so happy with a cup. I drink out of that one." },
        { say: "I’ll have one made for you.", back: "Of what? *Hope is dawning.* Iron? With two handles? *She shows you, in the air, how big. It’s a bucket.* I would drink with an envoy out of that. I would drink with *six*." },
      ],
    },
    {
      id: "ruoxi_v_barrow",
      ask: "What’s the finest weapon ever made?",
      line: "The wheelbarrow. I am serious! *She stamps, to prove it.* Name a siege that was won by a sword. It was won by whoever had food, and stones, and could get their wounded in. That is a wheelbarrow. I have seen one old man with a barrow save thirty people. There is no song. I looked. There are four hundred songs about swords.",
      replies: [
        { say: "Put it on the banner.", back: "*She opens her mouth to shout at you, and shuts it.* Silver, on blue. *Her eyes have narrowed.* With the wheel at the front. They would see that coming over the hill, and they would think, what are those people *bringing*?", later: "I had one made. The wheelbarrow. Silver on blue. We drilled under it. Two envoys saw it and they went away. They think it is an *engine*." },
        { say: "Who was the old man?", back: "I do not know. I asked him. He said, “Mind your back, miss.” So I minded it. *She’s looking at her own two hands, as though there might be handles in them.* He went out nine times. I went to find him, when it was over, and he was wheeling somebody’s grandmother home. I took one of the handles." },
      ],
    },
    {
      id: "ruoxi_v_lie",
      ask: "Have you ever told a lie?",
      line: "I am not able to. I have tried it. Su Tang was planning a surprise for the gate-keeper. She said, “If he asks, say that nothing is going on.” He said, “Good morning, Commander.” *She hangs her head.* And I said, “THERE IS NO CAKE.”",
      replies: [
        { say: "What did he do?", back: "He said, “Right you are.” He was *very* surprised, that evening. He fell off his chair. Everybody said how well I had kept it. *She glowers at her boots.* That man is the finest liar in the sect, and I have doubled the guard on him. ...I mean that I gave him a friend.", later: "Somebody asked me today if you were busy. You were asleep. I said, “He is *thinking*.” They believed it! I had to go and lie down as well." },
        { say: "Not one? Not in your whole life?", back: "*She starts to say no. You see her get as far as the N.* One. It worked. I wish that it had not. *She picks up a whetstone, and there’s nothing in her other hand.* Ask me another time. I need to walk round it first." },
      ],
    },
    {
      id: "ruoxi_v_worked",
      after: "ruoxi_v_lie",
      by: 1,
      ask: "You said that one lie had worked.",
      line: "Yes. I have walked round it. It was in the hall, with the elders. They had read it out. And one of them, he was the youngest, he asked if I had anything to say. I said, “I do not mind.” *Four words. You see her count them.* And he *wrote it down*. I saw his shoulders. He was so relieved.",
      replies: [
        { say: "You can say it now.", back: "Here? *She looks round the empty ring. She plants her feet.* I MINDED! *It hits the far wall and it comes back, and you’d swear that the sand moves.* ...Hah. That is good. That has been in there for *years*. Stand behind me. I am going to do it again.", later: "I wrote to that elder. The young one. “Page nine is wrong. I did mind. Bai Ruoxi.” He has answered. He says that he has always thought so. He has corrected the page." },
        { say: "I’d have asked you twice.", back: "I know you would. *She’s come to a stop right in front of you, scowling, as one does at the sun.* You always do. You say, “Are you all right?” And I say, “Yes.” And you *stay there*. It is very bad for lying. I have not got one past you yet." },
      ],
    },
    {
      id: "ruoxi_v_names",
      after: "ruoxi_v_worked",
      ask: "Do you still think about the elders?",
      line: "I had a list. Nine names. I said them every night, in order, instead of prayers. They kept me very warm. *She’s frowning up into the rafters.* Last night I got as far as the seventh. And I could not get the eighth. I lay there. I had his *nose*. I was so angry with him, for years, and I have gone and lost him.",
      replies: [
        { say: "Do you want him back?", back: "I thought so. I got up to look for the paper. Then I thought, it is warm in there, and I went back to bed. *She turns that over. It seems to have no handles.* So I said other ones. To fill it up. You. Aunt Hu. Everyone on the night watch. It took until eleven, and I was not even at the cooks.", later: "It came to me! The eighth! It was Elder Shou! I was in the bath. I said, “Oh, *him*.” And then I washed my hair." },
        { say: "What was the matter with his nose?", back: "It whistled. When he was being solemn. *It’s coming; she’s trying to hold it down.* “We have considered,” *peep*, “the matter.” *And she’s gone, she’s got her forehead on your shoulder and she’s howling.* I had FORGOTTEN! He expelled me with a *whistle*!" },
      ],
    },
    {
      id: "ruoxi_v_sound",
      ask: "Did you ever have a suitor, in Frostveil?",
      line: "One. General Mo’s second son. He sent me a letter. It was a list of my good qualities. Number one was “sound”. *She waits, to see how you’ll take it.* Like a horse. Number two was “sound in the leg”. There were six. He meant it! He was a very honest man. He had underlined “leg”.",
      replies: [
        { say: "What did you answer?", back: "I wrote him a list as well. I put, “Tidy.” I could not get to two. *She’s grinning.* He has a wife now, and a stud farm, and they are both extremely happy. I had a letter about a foal. He has called it Ruoxi. It *kicks*." },
        { say: "What would my list have been?", back: "*You’ve walked into it with your guard down; she’s got you by the front of the coat.* I do not need a letter. I will say it. One. You come back. *Her ears are on fire.* That is all of it. I did think of others, but I had already put my sword down.", later: "I thought of number two. For your list. It is about your forearms. I am not going to say it in daylight." },
      ],
    },
    {
      id: "ruoxi_v_compliment",
      ask: "Why do you keep looking at your hands?",
      line: "Gu Qingcheng paid me a compliment. On Monday. I have had it for four days, and I cannot find the *blade* in it. She stopped on the stair, and she said, “You have beautiful hands, Bai Ruoxi.” And she went on up! I have looked at both sides. I showed them to a doctor.",
      replies: [
        { say: "Perhaps there isn’t one.", back: "*She stares at you as if you’d told her that there wasn’t a floor.* From *her*? For nothing? *Very slowly she turns them over: the scars, and the knuckles, and the burn from the forge.* ...Then I was rude. I drew on her. Only a bit. I had better take her something.", later: "I went to Gu Qingcheng. I said, “Your hair is good.” It took me an hour. She sat down. She asked me what I *wanted*. She looked at it in a spoon. Now she cannot find it either!" },
        { say: "What did you say back?", back: "I said, “Yours are small.” *She hears it. She puts them over her face, both of the beautiful hands.* I was trying to be *nice*! I meant that they were well made! For their size! Is that why she sent me gloves?" },
      ],
    },
    {
      id: "ruoxi_v_wall",
      ask: "What have you done lately that you’re proud of?",
      line: "I built a wall! For a farmer called Yue. Dry stone. Forty paces. No mortar. You could drive an army at it. *And then, with some difficulty, she goes on.* It has a hole. At the bottom. This big. He *asked* for one. I said, “I do not leave holes.” He said that it is for the hares. They have always gone that way.",
      replies: [
        { say: "And you left it?", back: "I took out one stone. My hand did not want to. I sat and I looked at it, and I thought, that is where they will get *in*. *She rubs the back of her neck.* And then I thought, who. Who is it that will get in, Ruoxi. It is a *hare*.", later: "A hare came through my hole! It stopped, half-way, and washed its face. In my WALL! As if it was its own house! I did not move for an hour. I have pins and needles." },
        { say: "Will it stand, with a hole?", back: "It stands *better*. Yue showed me. The wind goes through and it does not push. He has one that his grandfather made, and it is all gaps, you can see the sky in it, and it has been up for ninety years. *She’s got two pebbles out of her pocket, and she’s balancing them.* I have so many questions for that wall." },
      ],
    },
    {
      id: "ruoxi_v_bed",
      night: true,
      ask: "Do you know that you push me out of bed?",
      line: "I do not push. I *advance*. I looked into it. I lie down on my own side, and I sleep, and I take ground. I cannot help it, it is how I was brought up. And you fall back. In very good order. And then you get to the wall, {name}, and you have nowhere left to go. *She is becoming pink.* So you put your arm over.",
      replies: [
        { say: "We could move it from the wall.", back: "NO. *It’s so loud that something falls off a shelf.* I mean, no. The bed is in the right place. I chose that wall. I spent a whole day on it. *She’s folded her arms, and she’s got her chin down in her collar.* It is the only siege that I ever wanted to have take that long." },
        { say: "Are you asleep, when you advance?", back: "At first. *That’s all you’re going to get. You wait. She was never able to stand it.* Not after the middle! I wake up in the middle! There is this much left, and I could stop. I could *stop* there. *She shows you with finger and thumb.* I have never been so awake. And I take it anyway.", later: "I tried to stay on my own side. For the honour of it. I lasted until the lamp was out. You had not even put your arm up yet. I went and *got* it." },
      ],
    },
  ],
  favours: [
    {
      id: "ruoxi_vf_banner",
      title: "Eleven battles and a dance",
      glyph: "旗",
      ask: "What have you got under your mattress?",
      asked: "She drags it out, and it goes across the floor and up the wall. It’s a war banner, blue as the end of winter, with holes in it that you could put your head through.\n\n“Bai,” says Ruoxi. “My grandmother’s. They took my boots, that night, and they never looked under my shirt.” She’s standing on one corner, to keep it flat. “The moths have had the name. There is only the blue. It has been in eleven battles, and it never once went anywhere *nice*.” Her jaw’s working. “There is the lantern festival. I stand by the wall, in my coat. I thought...” She holds the edge up against herself, like someone holding up a door. “I am no good at this. It is good cloth. You march behind a thing your whole life. I wanted to know if it could *dance*.”",
      answers: [
        { label: "“Don’t hide the holes.”", tone: "righteous", reply: "“They are spear holes,” says Ruoxi. Yes; and in silver, you tell her, round the edges, so that they’ll show. She puts her fist through the biggest one. “That was the salt gate. I was seventeen. I was holding it, and he pushed it straight through between my arm and...” She takes out the fist, and lays her palm there instead. “Flowers,” she says suddenly. “If you sewed round it. This way, and this. It would be a flower.” She looks up, astonished. “They would *all* be flowers.”" },
        { label: "“Which part did you march behind?”", tone: "neutral", reply: "She goes along it on her knees and puts her finger down, near the top. “There. By the pole.” The blue’s much deeper there, in a long band. The sun never got to it. “I was behind it from when I was six. I could not see the enemy. I only saw that bit. When it moved, I moved.” You say that it ought to go round her, then, under the heart. Ruoxi strokes it flat for a while. “Tight,” she says gruffly. “So that I can feel it.”" },
        { label: "“If it dances, you’ll have to.”", tone: "demon", reply: "“No,” says Bai Ruoxi. “It dances. I stand inside it.” You hold out a hand. She looks at the hand as she’d look at a bridge that somebody else had built. She treads on you with her entire weight. “I lead,” she says. “I always lead.” “So do I.” You go round the room like two people getting a wardrobe downstairs. At the fourth turn something gives, and you both go the same way. It’s only for a moment. “What was that?” says Ruoxi, stopping dead. “Do that *again*.”" },
      ],
      needs: [
        { kind: "resource", key: "galena", qty: 5, use: "There is silver in it. That is the thread" },
        { kind: "resource", key: "yak_wool", qty: 8, use: "White, to go between. It lets one breathe" },
        { kind: "resource", key: "mist_mint", qty: 6, use: "For the wash. It smells of all eleven" },
      ],
      bring: "Cut the banner",
      made: [
        "The seamstress won’t cut it. She says that she hasn’t the heart. In the end Ruoxi does it herself, with one breath, straight down, and has to go and stand outside.\n\nShe comes to the festival late, along the wall. She’s got her hair down; there are silver pins in it. The skirt goes blue and white and blue to the ground, and over one shoulder, wherever a spear went in, there’s a silver flower, with its petals open. She’s gripping her lantern-pole in both hands, at the port. An old soldier’s selling chestnuts. He looks at her as anybody would; and then he looks at the flowers. He gets up off his box. “Salt gate?” he says. “That one,” says Ruoxi. She touches it. “Yes.” He salutes her, in his apron. Then he fills her sleeve with chestnuts, and won’t take a copper. “They saw that it was pretty first,” she tells you afterwards. She’s holding on to your arm. “*First*, {name}. And then the other thing.”",
        "The seamstress won’t cut it. She says that she hasn’t the heart. In the end Ruoxi does it herself, with one breath, straight down, and has to go and stand outside.\n\nShe comes to the festival late, along the wall. She’s got her hair down; there are silver pins in it. The skirt goes blue and white and blue to the ground, and high up round her ribs there’s one deep band, the blue it all used to be, with a bow at the front that somebody has checked for enemies. She’s gripping her lantern-pole in both hands. The drums go by. You see her shoulders start to follow them; and she stops, and looks down. She looks round. There’s nobody ahead of her. There’s just the street, and the lights. “It is on *me*,” says Bai Ruoxi. “There is nothing in front.” “Which way, then?” you ask her. She thinks about it. “There,” she says. “They have buns.” And off she goes, and the blue goes too.",
        "The seamstress won’t cut it. She says that she hasn’t the heart. In the end Ruoxi does it herself, with one breath, straight down, and has to go and stand outside.\n\nShe comes to the festival late, along the wall. She’s got her hair down; there are silver pins in it, and the skirt goes blue and white and blue to the ground. She’s gripping her lantern-pole in both hands. “They are playing the fast one,” she says. “We only know the slow one.” You go round to the slow one. People get out of the way. You’re treading on her, and she’s treading on you, she’s counting aloud, and somewhere behind the noodle stall it happens again, that thing: you both go the same way. It doesn’t stop. She’s stopped counting. The whole of that old blue swings out behind her like a wave, and comes round after. “LOOK at it!” shouts Bai Ruoxi. “Grandmother! LOOK at it GO!”",
      ],
      thanks: [
        { label: "“She’d have marched behind that.”", tone: "righteous", reply: "She turns and looks along the street, over all the heads, as though someone might be coming up through the crowd with a bucket of snow. “She would have said that the hem was crooked,” says Ruoxi, when she can. You look. It is, rather. “And she would have walked behind me the whole way,” she says, “so that nobody saw.” You drop back a couple of paces. She hears you do it. She lifts her head up, and she goes on, down the very middle of the road." },
        { label: "Give her a push toward the lights.", tone: "neutral", reply: "She staggers out from the wall. Nobody has ever pushed her before and lived. She stands there with the whole street going round her, children and drummers and a man on stilts, and her lantern held out in front like a pike. “What do I do?” she calls back to you. “Nothing!” you shout. “Nothing?” You see it sink in. The pike goes down an inch. A small boy walks into the back of her skirt, and looks up at all that blue. “Are you a lady?” he asks. Bai Ruoxi considers. “Tonight,” she says.", later: "I have worn it again. I went to buy onions in it. The onion man bowed. I bowed. We did that for some time. I forgot the onions." },
        { label: "“And what’s under your mattress now?”", tone: "demon", reply: "“Nothing,” says Ruoxi. “It is flat. It is horrible. I have slept on that thing for years, I cannot get comfortable.” She’s realised where this is going a full breath after you have. She turns, very slowly, with the lantern under her chin. “You could come and see how flat it is,” she says. It isn’t a whisper. It’s nowhere near one. The man on the noodle stall drops his ladle. “I will need,” says Bai Ruoxi, scarlet, and unstoppable, and with her chin up like a flag, “a second *opinion*.”" },
      ],
      look: "festival",
    },
    {
      id: "ruoxi_vf_post",
      title: "The measuring post",
      glyph: "柱",
      ask: "Why are you measuring the recruits?",
      asked: "“For coats,” says Bai Ruoxi. It isn’t for coats. They’re all lined up along the barracks wall, and she’s putting a flat hand on each head and making a chalk mark on the plaster. She’s written the names in. It has rained in; half of it’s gone already. She’s doing it again.\n\n“They *grow*,” she says when they’ve gone. “Nan has done two fingers since the autumn. Nobody was writing it down.” “In Frostveil there was a post, in the kitchen passage. All of the clan’s children. My father had been on it. When they put me out they took a plane to it.” She says it as one might mention the weather. “It was only the one side. It was very neatly done. Aunt Hu kept the shavings.” She looks at the wet wall. “So. I want a post. A proper one. Not chalk.”",
      answers: [
        { label: "“And you’ll be on it.”", tone: "righteous", reply: "“I am finished,” says Ruoxi. “I am twenty-three. You cannot measure a thing that has stopped.” You say that you’d meant the rest: six, and seven, and nine. She looks at you as if you’d asked her to be six. “It is gone. I told you. Nobody knows.” “You would,” you tell her. “What could you see over?” There’s a very long pause. “Cabbages,” says Bai Ruoxi. Her hand’s come up by itself, to a place just over her belt. It stays there. “I could see over the *cabbages*.”" },
        { label: "“Put a goat on it. For scale.”", tone: "neutral", reply: "“A goat,” says Ruoxi. “Yes. Good. And the gate-keeper’s dog. He will want to be asked.” She’s warming to it. She walks up and down. “And *you*. Everyone would want to know. They could come and stand up against you. ‘I am up to the Sect Master’s elbow.’ I would have liked that. When I was small, I would have run there every morning, to see if I had got to your elbow.” She hears this. She goes pink, under the chalk. “It is for the *coats*,” she says." },
        { label: "“Cut it so deep that no plane would dare.”", tone: "demon", reply: "She breathes in through her nose. “With an *axe*,” says Ruoxi. “To the bone.” She’s pacing. “And iron at the foot. And if anybody ever comes along this passage with a plane...” She’s got one hand on an imaginary throat. She sees Nan’s small wet name running down the plaster, and she lets go of it. “They would have to take out the whole door,” she says, more quietly. “The roof would come down. I want it *holding something up*, {name}. So that you could not do it neatly.”" },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 8, use: "Slow to grow. It will understand" },
        { kind: "resource", key: "copper_ore", qty: 6, use: "Little nails, with round heads. One each" },
      ],
      bring: "Put up the post",
      made: [
        "It goes in at the barracks door, and it takes four of you to stand it up. They queue the whole length of the yard. Every one of them gets a line, and a nail, and a slap on the head, and a good look at how much there is still to go.\n\nWhen it’s dark she shuts the door. “Six,” she says to the post. She holds her hand flat over a row of cabbages that isn’t there. You make the cut. “Nine. I looked a boar in the eye. Here.” You make that one. Ten was the latch of the salt store. “Twelve was my grandmother’s collar. She had said, ‘Next winter, again.’” Her voice is quite steady. Fourteen; sixteen; and she backs up against the wood, with her chin up and her heels in. “Now,” says Ruoxi. You knock the last nail home, just above her hair. She turns round. She’s all there, from the ground.",
        "It goes in at the barracks door, and it takes four of you to stand it up. They queue the whole length of the yard. Every one of them gets a line, and a nail, and a slap on the head. The goat’s done. The gate-keeper’s dog is done, and he holds up his chin for it.\n\n“You,” says Ruoxi. You stand up against it, with your heels in. She takes a great deal longer over it than she did over the goat. Then she steps back; and you see that she’s cut more than one. There’s a nail for your knee. There’s one for your belt, and one for your elbow. In the morning there’s a small girl there, one of the cook’s. She’s got her back to the wood, and she’s feeling over her head with one hand. “I’m up to his KNEE!” she yells. She tears off to tell somebody. Ruoxi’s behind the water butt. “That was me,” she says. “That is what I would have done.”",
        "She takes out the whole door frame first. She does the post herself, with an axe. It goes in under the main beam, on an iron foot, with the roof of the barracks sitting down on it like a hen. “Now let them come with a *plane*,” says Ruoxi.\n\nThey queue the length of the yard. She cuts each line a thumb deep. Every one of them gets a nail, and a slap on the head, and a good look at how much there is still to go. Little Nan’s last. She backs up to it, and shuts her eyes, and tries not to stretch. “What if I leave?” says Nan. “What if I’m no good, Commander, and I get sent home? Does it come off?” Ruoxi puts down the axe. She squats until she’s looking up at her. “It is holding up the *roof*,” she says. “If we took you out, it would fall on us. You are stuck there. You could go to the *moon*.”",
      ],
      thanks: [
        { label: "“I’ll check it again in a year.”", tone: "righteous", reply: "“I have stopped,” says Ruoxi. “I told you.” But a year’s a long time, and she’s started to think about it, you can see; she’s put a hand on the top of her head. “Check it anyway,” she says. In the morning you happen to go by. There isn’t anybody about. She’s standing up against the post by herself, very straight, in her stockings, with a book held flat on her hair. She sees you. She doesn’t move. “It is no different,” she reports. “I have been since *Tuesday*. I only wanted to know that somebody would say so.”" },
        { label: "Run your thumb down the nails.", tone: "neutral", reply: "They’re quite cold, and very smooth. They go *tick*, *tick*, all the way to the ground. She’s watching you do it with her head on one side. “Aunt Hu used to do that,” says Ruoxi. “With a spoon. When she was going by with the soup. You would hear it from bed. She went down the whole of us, every night, *tick*, and she never dropped one.” There’s a ladle hanging up by the stove. She goes and gets it. She holds it out to you, handle first, with no expression at all. “It is nearly supper,” says Bai Ruoxi.", later: "I wrote to Aunt Hu about the post. She sent a parcel. It is wood shavings. Tied in a ribbon. They *fit*, {name}. I tried them against the oak, and I could read it." },
        { label: "“Whoever’s tallest buys the wine.”", tone: "demon", reply: "“That is me,” says Ruoxi. “No. It is you.” She checks. She goes nose to nose with you, on tiptoe, breathing hard, and brings up her hand between your heads like somebody slipping a letter under a door. It’s you. It’s by about a finger. “It is your *hair*,” she says bitterly. She buys the wine all the same. She doesn’t like to be beaten and not pay for it. In the morning there’s a new nail, half a finger above yours, and next to it, in very small letters: *with boots*." },
      ],
    },
  ],
  enough: [
    "That is all of it. I am empty. I have never used so many words. Come and hit something with me.",
    "You have had everything. Now I want to walk about, and not say anything, and have you there.",
    "No more talk. It is nearly dark, and I am hungry. You carry the lamp. I will carry you, if you are slow.",
  ],
  bye: ["Go. Mind the step. I have been meaning to hit it.", "Good. That was good. Come back.", "I will watch you as far as the gate. I always do. Do not turn round.", "Go on. I am not going to say it. I am going to *wave*."],
};
