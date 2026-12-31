import type { VisitWords } from "./types";

// Yan Luo when you go to him: a man of regular habits, to whom things have begun to happen. He enters them.
const ROOM = { art: "halls/shadow_hall_3", name: "His room by the Shadow Hall" };
const GATE = { art: "halls/grand_gate_3", name: "The gate steps" };

export const VISIT_YANLUO: VisitWords = {
  id: "yanluo",
  home: ROOM,
  hello: {
    morning: [
      "Good morning, brother. The tea is made. It has been made since the fourth bell.",
      "You are up. I had you down for another hour. I shall have to initial that.",
      "Sit. I have moved the axe. It was in your light.",
    ],
    day: [
      "Come in. Nobody is in trouble. I say that first, now. The clerks advise it.",
      "You knocked. It’s your own hall. I enjoyed it, all the same.",
      "One moment, while I find this man innocent. There. Sit down, Sect Master.",
      "That chair is yours. I have had the wobble dealt with.",
    ],
    night: [
      "It’s late. I’ll put on the other lamp. Company should be able to see its cup.",
      "I heard two boards out of the five. You are getting better at that passage.",
      "Come in, brother. I had finished. I was only squaring the edges.",
    ],
  },
  back: [
    "You have returned. Either there is an emergency, or I am good company. Do not tell me which.",
    "Again? I had not yet rinsed your cup. I took it as an omen, and left it out.",
  ],
  scenes: [
    {
      id: "yanluo_vs_barber",
      place: { art: "cities/qingyun_market", name: "The barber’s chair, Qingyun market" },
      hour: "day",
      find: "Yan Luo’s in the barber’s chair with a sheet up to his chin. Behind him stands a barber of about nineteen, with a razor, not moving. The street has stopped to watch. “My old barber has retired,” Yan Luo tells you, looking straight ahead. “This is Xu. It’s his first week. He asked me to put my head forward, and then he heard himself.” The razor gives a small rattle against the bowl. “I have told him that he’s in no danger. I have told him so three times. I believe I may have been overdoing it.”",
      answers: [
        {
          label: "Take the next chair. Talk turnips.",
          tone: "neutral",
          reply: "You ask what they’re fetching this week. Yan Luo has views. He has them at length; there’s a widow, and a chandler, and the whole question of the lid. You say that you’ve never cared for a turnip. “Then you have been badly served,” says Yan Luo, and he’s so stern about it that a laugh goes snip from behind him. It’s Xu. He has done one side without knowing it. “My nan salts hers,” says Xu, and moves round to the other. By the end of it they’ve agreed on dill, and there’s not a mark on him.",
          later: "Xu has sent me a jar from his grandmother. He enclosed a comb. I have had it looked at, and it’s merely a comb.",
        },
        {
          label: "“Give me the razor. Hold the bowl.”",
          tone: "righteous",
          reply: "Xu gives it up as if it were hot. You’ve done this for wounded men, in worse light. Yan Luo shuts his eyes and puts back his head. The street’s so quiet that you can hear the blade go. It’s the plainest thing in the world, a man being shaved; you’re halfway along the jaw before it strikes you that he hasn’t shut his eyes in front of anybody since you’ve known him. “You’re flat on the left,” he murmurs. “Xu. Come and watch. He’s letting the weight do it.” Xu does the neck himself. He isn’t asked.",
        },
        {
          label: "“He’s only ever had one complaint.”",
          tone: "demon",
          reply: "It takes the street a moment. It takes Xu rather longer. “There was no complaint,” says Yan Luo, with dignity, from under the sheet. “There was a letter. It was about my boots.” The boy looks at the back of that long, grave, terrible head, and you can see it dawn on him that the ears are pink. He begins to giggle, and can’t stop. He has to sit down on the step. “I’ll wait,” says Yan Luo. He waits. It is the best haircut of the week. Xu charges you for it, on account of the joke.",
        },
      ],
    },
    {
      id: "yanluo_vs_cradle",
      place: ROOM,
      hour: "night",
      find: "The lamp’s on past midnight, and he is walking. It’s six paces to the wall, and he turns, and it’s six paces back; and he’s reading aloud, in a low, level voice, from the Statute on Shared Drains. There’s a bundle in the crook of his right arm. It has a fist. “Clerk Lan’s daughter,” says Yan Luo, not stopping. “Her mother has a brief to finish. She has been fed. She’s dry. She objects to silence, and to the first four chapters.” He turns at the wall. “I was told to be sure and support the head,” he says. “I said that I quite saw the importance.”",
      answers: [
        {
          label: "Take the book. Read the next clause.",
          tone: "righteous",
          reply: "“Where a gutter be common to two houses,” you read, and the fist opens. So you walk beside him, up and down, a pace behind and a pace ahead. By the clause on leaf-fall her eyes are going. By the penalties she’s gone. Neither of you likes to stop. “She will remember none of it,” says Yan Luo, very low. He’s looking at what’s in his arm, as though it had been handed to him with no covering letter. “It’s an odd thing. I could not swear to you, brother, that I want her to.” You go on, softly, into the appendices.",
          later: "Clerk Lan’s daughter has a tooth. She tried it on my thumb. I have entered it under Assaults, and drawn a small flower beside it.",
        },
        {
          label: "“And what’s the charge?”",
          tone: "neutral",
          reply: "“Wilful wakefulness,” he says at once. “Aggravated. She had a spoon.” He turns at the wall. “She offered no defence. She looked at me for some time, and then took hold of my nose.” There’s a red mark on it. It’s about the size of a plum. “I asked if she had anything to say before I passed sentence, and she did have. It went down my sleeve.” The bundle gives a huge, sudden yawn. Yan Luo stops dead with one foot in the air. He holds it there, like a heron, until she’s finished.",
        },
        {
          label: "Hold out your arms for her.",
          tone: "demon",
          reply: "“No,” says Yan Luo. You’re so surprised that you leave your arms where they are. He has turned that shoulder away from you by an inch or two. “She’s settled,” he explains. “It would be a disturbance.” He goes to the wall. He comes back. “You may have her at the second bell,” he says, like a man giving up a province. The second bell goes. He’s deaf to it. So you sit in the good chair with your feet up, and you listen to the law on drains, and you’re asleep before the prisoner is.",
        },
      ],
    },
    {
      id: "yanluo_vs_play",
      place: { art: "cities/qingyun_market", name: "The players’ booth" },
      find: "Every seat at the players’ booth is taken but for the front bench. That has Yan Luo on it. He’s bought a ticket, and a bag of melon seeds. Up on the stage there’s a man in a red face and a hump, with a pasteboard axe, and he’s laughing. “MERCY?” he roars. “I have it with NOODLES!” The house hisses. Yan Luo makes a small note. “*The Butcher of the Abyss*,” he tells you, moving the seeds so that you can sit. “In five acts. I’m him. So far I have eaten a nun.” He considers. “It has pace,” he says.",
      answers: [
        {
          label: "Hiss the villain with all your might.",
          tone: "demon",
          reply: "Yan Luo looks at you. Then he fills his chest, and he hisses. It’s like a river going down a drain. The man in the red face, who has never had one like that, comes down to the front to enjoy it; and he sees where it came from, and who’s on the bench, and his laugh goes up into a squeak. To his great credit he finishes the act. “BOO,” Yan Luo tells him, quite kindly, at the curtain. All the way home he’s rather silent. “I see why people do it,” he says at the bridge. “Whom else could one hiss, in an evening?”",
          later: "I have been to the play again. I took the clerks. They hissed me for two hours, and then we had soup. I have seldom known them so refreshed.",
        },
        {
          label: "Go round to the back, afterwards.",
          tone: "neutral",
          reply: "Without the hump he’s a little, bald, anxious man called Fei Yu, with a cold. He sees who has come to call. He sits down on the nun. “The grip,” says Yan Luo. “If I may.” He takes up the pasteboard axe. He shows him where the left hand goes; and how one stands, and that it’s never, ever swung round the head. Fei Yu does it. A stagehand drops a bucket. “Now that is frightening,” Yan Luo says, pleased. “And don’t laugh. If I might suggest it. He should ask them if the cord’s too tight.”",
        },
        {
          label: "“It isn’t you. It’s not even close.”",
          tone: "righteous",
          reply: "“No,” he agrees. “He has better teeth.” He eats a seed. On the stage the Butcher’s being run through by a youth in white, and the whole house is on its feet and cheering; there’s a woman weeping for joy behind you, with a child held up to see. Yan Luo watches them, not the stage. “They will all sleep well,” he says. “He’s dead. They saw it.” You hadn’t thought of that. He gets up to let a grandmother by, and holds her basket for her. “He got what he deserved,” she says to him. “He did, madam,” says Yan Luo.",
        },
      ],
    },
    {
      id: "yanluo_vs_cabbage",
      place: GATE,
      hour: "day",
      find: "Six old men in their best coats are kneeling on the gate steps, in a row, and in front of the row there’s a cabbage on a cushion. Yan Luo’s looking down at it. “The village of Upper Reed,” he tells you. “They have walked for nine days.” The oldest of them lifts his face. “Our great-great-grandad threw it, sir,” he says. “At your honour. Up on the cart, it was. And we’ve had the blight four times since, and we thought it might be that.” Yan Luo has clasped his hands behind his back. “I remember it,” he says. “It was the left ear. It was an excellent throw.”",
      answers: [
        {
          label: "“Then accept their apology, brother.”",
          tone: "righteous",
          reply: "“I can’t,” he says. Six faces fall. “I was never offended. He was a poor man with one cabbage, and he thought that he was in the right.” He picks up the cushion and all. “I’ve wondered for a century and a half what he had for his supper.” That takes some getting over. The old men look at each other. “Nothing, sir,” says the smallest one at last. “It’s how the story goes. He always said that it was worth it.” So they stay to supper. It’s cabbage. Yan Luo serves the eldest first, and gives him the heart.",
          later: "Upper Reed has written. They have had no blight. They think that it’s our supper. I think that it’s the ditch I advised them to dig. We have agreed to differ.",
        },
        {
          label: "“Let him throw it back.”",
          tone: "demon",
          reply: "There’s an intake of breath, all along the row. Then the eldest gets up, creaking, and squares his shoulders, and turns his left ear. He has shut his eyes. Yan Luo takes the cabbage off its cushion. He feels its weight. He paces off the distance, very exactly, moves one foot, and tosses it, underarm, as gently as you’d throw a ball to a child. It lands in the old man’s hands. “Settled,” says Yan Luo. The old fellow stands there hugging it. “Is that ALL?” he says. “We’ve been burning incense about that since my grandad!”",
        },
        {
          label: "Ask how good a throw it was.",
          tone: "neutral",
          reply: "“Thirty paces,” says Yan Luo. “In a crosswind. From behind a woman with a goat.” The old men have begun to lift their heads. “With a moving cart?” one of them asks. “At a trot,” says Yan Luo. “I turned round to see who it was. I thought, that’s wasted on a cabbage.” There’s a stir along the step. Somebody’s back has straightened. When they set off for home the next morning they are six men from the village that has the finest arm in three provinces, and they’ve asked if his honour would sign the cushion.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yanluo_v_request",
      ask: "What was the oddest last request you ever had?",
      line: "There was a forger called Bai. He asked whether he might sign his own warrant. He said that the magistrate’s hand was a disgrace to the paper, and that he’d hate to go out on it. *He turns his cup so that the handle faces you.* I looked at it. It was a disgrace.",
      replies: [
        { say: "Did you let him?", back: "He did it at that table, with his sleeves rolled up. It took him an hour. It was the finest signature I have ever seen, and it was not, you follow me, the magistrate’s. An unsigned warrant has no force. I was obliged to send him home.", later: "I have had a card from the forger’s great-grandson. He’s in signboards. He writes that the family has always been grateful for my eyesight." },
        { say: "What do most men ask for?", back: "To have somebody told. *He says it at once.* A wife. A dog. One man wanted his landlord told, at some length. I used to go round afterwards and do it. I did the landlord word for word. I’m not a mimic, but I’m told that I caught the tone." },
      ],
    },
    {
      id: "yanluo_v_sneeze",
      after: "yanluo_v_request",
      ask: "Did anyone ever make you laugh, up there?",
      line: "Once. He was a cooper, with a cold. He begged my pardon, and asked if he might just sneeze first. I put down the axe. One can’t hurry a sneeze. We stood there, he and I and four thousand people, and he said, “It’s going,” and then, “No. No, wait.” *There’s a sound from a long way down in him, like a bolt being drawn.*",
      replies: [
        { say: "And then?", back: "It was eleven minutes. And in the eleventh the rider came up with the pardon. The horse had cast a shoe. *He sips.* He never did sneeze, brother. It went off. I have since been asked to hush people in libraries, and I tell them that I’m not able to.", later: "I sneezed this morning, in open court. All twelve clerks got to their feet. I’d told them about the cooper, you see." },
        { say: "What did the four thousand do?", back: "They leaned. I had never looked at them before. I made a point of not looking. And there they all were, with their mouths open and their eyes screwed up, helping him. There wasn’t one in the whole square who’d still have had me pick up the axe." },
      ],
    },
    {
      id: "yanluo_v_egg",
      ask: "Have you ever won anything?",
      line: "I was second in the egg-and-spoon, at the harvest games. *It has cost him something to say it casually.* My clerks entered me without my knowledge. I have what’s been called the steadiest hand in forty-three provinces. I walked at an even pace, looking ahead of me. I was beaten by a girl of nine. She ran.",
      replies: [
        { say: "With an egg on a spoon?", back: "She had glued it. *He lets that lie on the table between you.* I saw as she went by. I’ve sat in judgement for a very long time, and I have never let a guilty party go. She held it up to show her grandmother. It didn’t fall off. I clapped.", later: "The child with the egg has been to see me. She’s heard that I’m good at rules. She wants to know if honey counts as glue." },
        { say: "Second is very respectable.", back: "I have the ribbon. It’s blue. I did think of putting it inside the ledger, but there’s no column for it. *He opens a drawer by the width of two fingers, and shuts it.* It’s in there. I look at it when I have had a bad day with drains." },
      ],
    },
    {
      id: "yanluo_v_nextegg",
      after: "yanluo_v_egg",
      ask: "Will you race again next year?",
      line: "I am in training. I do the stairs, at night, when no one’s about. *He glances at the door.* I find that I can run with it for nine steps. Then there is a difficulty at the landing. I have eaten a great many eggs, Sect Master. I had no idea how much there was in it besides steadiness.",
      replies: [
        { say: "What else is there in it?", back: "Wanting to. *He seems to have surprised himself.* I was never asked to want anything about my hands. They were to be correct. And then I came round that landing on Thursday, with my coat flying, and I thought, Go ON. I believe that I said it aloud. I woke Clerk Fu." },
        { say: "I’ll enter as well.", back: "*He looks you over, slowly, from the shoulders to the wrists.* You would be quick. You’d take it too fast at the turn. You’ve a way of thinking that the egg will do as it’s told. ...I shall expect you on the stairs at the second bell. Bring your own spoon.", later: "You were nine steps ahead of me last night, in my head. I don’t know who gave you leave. I have boiled one for practice." },
      ],
    },
    {
      id: "yanluo_v_goodbye",
      ask: "Is there anything that you can’t do?",
      line: "I can’t take my leave of people. I said “Until we meet again” to a wine merchant. He has sold up. I tried “I shall be seeing you.” I tried “Good weather for it.” *He folds his hands.* That was a farmer. He asked, “For what?” I didn’t have anything ready, and I paused.",
      replies: [
        { say: "Try “Mind how you go.”", back: "I did. It was taken for a threat. *He thinks.* I have watched how Tie Shan does it. He says “Right,” and hits the man on the arm. I tried that upon the under-treasurer, and there was some question of a sling.", later: "I said “Mind how you go” to the baker, and I added, “It’s only the step. There’s a loose tile.” He nearly wept. He’s given me a bun. The tile was the secret, brother." },
        { say: "Just wave.", back: "With this hand? *He raises it. It’s large, flat and very steady, and it stops in the air at about the height of a man’s collar.* You see it, I think. I practised that before the glass. I found that I had taken a step back." },
      ],
    },
    {
      id: "yanluo_v_mother",
      ask: "You never speak of your mother.",
      line: "I’m not asked. She was called Ruo Mei. She took in washing. When the neighbours’ children threw mud at our door she’d call out of the window, “Harder! You’ve missed a bit!” And then she charged their mothers for the shirts. *It’s the nearest that you have heard him come to boasting.* We ate extremely well.",
      replies: [
        { say: "She sounds formidable.", back: "She was four foot ten. My father was afraid of only one thing in this world, and that was bringing mud in. He’d take off his boots at the gate, that huge man, with half the province crossing the road to get away from him. And he’d carry them round to the back.", later: "I took off my boots at my own door last night. There was nobody to mind. I stood in the passage in my stockings, and heard her say, “That’s better.”" },
        { say: "Did she mind your trade?", back: "She told me once. She was wringing a sheet. “Somebody’s got to do it who’d sooner not,” she said. “It’s when they like it that you want to worry.” *He looks at his cuffs. They’re spotless, as always.* I have read the jurists since then, eleven volumes. It isn’t in there." },
      ],
    },
    {
      id: "yanluo_v_convict",
      ask: "If you had to try us all, who’d be guilty?",
      line: "I have done it. It’s an exercise. Lin Yue, smuggling. There were kittens, in a crate marked “Leeches”. Lu Chen, attempted theft of a pie; he gave himself up to the pie. Han Feng is wanted by nobody, and it hurts him. *He turns over a page that isn’t there.* Xie Wuyou, on general grounds.",
      replies: [
        { say: "And me?", back: "Adjourned. *He doesn’t smile, but he takes a moment longer than usual to put down his cup.* I found that I had to stand down from the bench. A judge ought not to know how the accused takes his tea. I made enquiries for somebody impartial. In this sect there isn’t anyone.", later: "Your case came up again, Sect Master. I still can’t find a judge. I’ve gone as far as the ferry. The ferryman began, “Well, he’s a good lad...”, and I had to stop him." },
        { say: "And the headsman himself?", back: "Receiving. *He opens the desk. There’s a paper of walnuts in there, a child’s drawing, half a bun, and a very ugly mitten.* I don’t know who’s been leaving these. I have failed to report it for upwards of a year. I would expect the court to take a serious view." },
      ],
    },
    {
      id: "yanluo_v_runaway",
      ask: "Do you despise a man who runs away?",
      line: "I think that far more people should. *He says it with real warmth.* I have met a great many of the brave, brother. They stood very straight. I used to look at the window behind them, and I’d think, that isn’t even locked. I’ve the highest opinion of anyone who has gone out of a privy.",
      replies: [
        { say: "Did anyone ever get past you?", back: "Eleven. I was slow with the doors. It’s my hip. *There’s nothing the matter with his hip; you’ve seen him go over a wall.* It used to come on when I’d read a file through and hadn’t cared for the handwriting. There was a doctor who looked at it. He got as far as the harbour.", later: "My hip has been troubling me. I thought that you ought to know. There’s a boy in the west cell, over a loaf, and I am in no state to catch anybody." },
        { say: "You’ve never run from anything.", back: "I ran from a christening. *Very stiffly.* They wished me to hold it, and say what I hoped for it. In front of its family. I went through the scullery. I sent a spoon the next day, with my hopes in writing. They came to two pages, and I meant them." },
      ],
    },
    {
      id: "yanluo_v_afraid",
      ask: "Have you ever been afraid of me?",
      line: "Once. It was in the kitchens. The steward had held a boy’s hand to the stove, for a spoiled sauce. You came in with a cup. You put it down so quietly that it made no sound at all, and you asked him what had happened. *He straightens the ink-stone.* I counted the doors. I have only done that for three men.",
      replies: [
        { say: "I didn’t touch the steward.", back: "No. You asked the boy what he’d like done. He was twelve, he had his hand in a bucket. He said, “I’d like him to make the sauce, sir, every day, and I say if it’s right.” And you looked round at that man and said, “You heard the cook.” It wasn’t you that frightened me, after that. It was how well I slept.", later: "The boy in the kitchens says that the steward’s sauce is nearly right. He says it every day, brother. I go down to hear it." },
        { say: "You should have stopped me.", back: "I had my hand upon your sleeve. You’ll not have noticed. I should have been a good deal too late. *He looks at the hand in question, back and front.* I keep it near, in kitchens. It’s not mistrust. Someone ought to stand where he can reach you. I put myself down for it." },
      ],
    },
    {
      id: "yanluo_v_dream",
      ask: "Do they ever come to you, at night?",
      line: "You mean the ones on the pages. No. *He has stopped squaring the papers.* I expected it. I was told that they did. In the first year I used to put a chair out, on that side, so there should be no awkwardness. I thought that there would be things they’d want to say to me. Nobody came. I believe I would rather have had it, brother.",
      replies: [
        { say: "Perhaps they’d nothing left to say.", back: "Shu Yao told me the same. She has some of them on her wall. I asked her if they talked about me. She listened, and then she said, “They say that you walked slowly.” *It’s quiet for a time. He gets up, and trims a wick that’s quite straight.* They had noticed that. I hadn’t known that one would notice that.", later: "I have moved the chair. It was in the way, and nobody was using it. You will find it’s more comfortable than the other one, if you’d care to try." },
        { say: "Is the chair still there?", back: "You are sitting in it. *He pours you another cup before you can get up.* No, stay. It has been wasted on them for two hundred years. You put your boots on the rung, you leave crumbs. I couldn’t tell you what it does for that chair." },
      ],
    },
  ],
  favours: [
    {
      id: "yanluo_vf_robe",
      title: "Something for a day off",
      glyph: "扇",
      ask: "Your clerks say you took a holiday.",
      asked: "“I took one day,” says Yan Luo. “They insisted. I went down to the lake.” He squares a sheet of paper. “It’s a pleasant lake. There were some families there when I came. There was a man with a rod, and a kind of a picnic. And then there weren’t. I had the entire shore to myself. I sat upon a stone until sundown, and I came home.”\n\nYou look at him: black to the wrists, black to the chin, and iron at the elbows. “I didn’t take the axe,” he points out. “I took a bun.” He’s quiet for a moment. “A stranger came along the path. He had lost his way, I could see it. He was looking about for somebody to ask. He looked at me. And he went back into the wood.”",
      answers: [
        { label: "“Linen. And your collar open.”", tone: "righteous", reply: "“Open,” says Yan Luo. He touches it, like a man asked to leave his front door on the latch. “How far?” You show him. He turns his eyes to the window. “I’ve a throat like anybody else’s,” he says slowly. “I had rather thought of it as a professional matter.” He takes his measuring cord and measures himself across the shoulders; he writes the figure down, and frowns, and does it again. “I’ve put on flesh,” he says. “It’ll be the walnuts.”" },
        { label: "“Carry a fan. No one fears a fan.”", tone: "neutral", reply: "“Xie Wuyou carries a fan,” he says. You let him think about that. “A plain one, then,” says Yan Luo. He opens and shuts his hand on nothing, to see how it would go. “What does one do with it when one isn’t warm?” You say that one looks at the ducks over the top. “And should it say anything? His says something.” It should say nothing whatever, you tell him. He’s visibly relieved. “I have never owned a thing,” he says, “that was just for moving the air.”" },
        { label: "“Slouch. Practise it. I’ll teach you.”", tone: "demon", reply: "“I beg your pardon?” You put one foot up on the desk, and you let your spine go. He watches closely. Then he bends in the middle, by about the depth of a finger; and he looks like a drawbridge. “I feel that somebody will come in,” says Yan Luo. You tell him to let go of his shoulders. “I have not got HOLD of them,” he says. But he works on it. When you pass his window that night he’s leaning on the bookcase, timing it by the sand-glass." },
      ],
      needs: [
        { kind: "resource", key: "mangrove_wood", qty: 8, use: "The bark gives a red that isn’t blood" },
        { kind: "resource", key: "spirit_bamboo", qty: 10, use: "Fan ribs. It bends, and he should see that" },
        { kind: "resource", key: "immortal_wood", qty: 3, use: "Mulberry paper, for writing nothing on" },
      ],
      bring: "Take him to the lake",
      made: [
        "It’s a hot, green, idle sort of day, and under the willows on the lake shore stands a tall man in loose dark linen and old red, with his collar open and a paper fan in his hand. The families haven’t left. They’ve looked, once, and gone back to their eggs.\n\nHe’s been told to stay there until something happens. A pedlar comes along the path with his hat pushed back. He looks to the left and the right. You’re behind a tree, and you find you have stopped breathing. “’Scuse me, friend,” says the pedlar. “This the way to Willow Ferry?” Yan Luo opens his mouth, and nothing comes. He points, with the fan. “Much obliged,” says the pedlar; and he’s gone round the bend before Yan Luo says, in a voice you’ve not heard before, “Mind how you go.”",
        "It’s a hot, green, idle sort of day, and under the willows on the lake shore stands a tall man in loose dark linen and old red, looking at the ducks over the top of a fan. It’s plain paper. He’s holding it as he would a document, but he is holding it.\n\nYou’re behind a tree. A very old man comes and lets himself down on the root beside him, with groans, and holds out his hand. “Lend us that a minute, son,” he says. Yan Luo is three hundred and thirty. He looks at the hand. He gives up the fan. “My daughter’s wed a fool,” the old man remarks, flapping. It takes him an hour to go through it. He never once looks up to see who it is, and when he goes he says, “You’re a good listener. You want to get out more.”",
        "It’s a hot, green, idle sort of day, and under the willows on the lake shore, in loose dark linen and old red, with a paper fan, Yan Luo’s slouching. He has it nearly right. He looks as if he’d been hung up there to dry, and had begun to enjoy it.\n\nYou’re behind a tree. A small boy trots up with a net and gives him a look, all the way up. “Are you anybody?” says the boy. You see Yan Luo take the question under review. “No,” he says. “Good,” says the boy, “’cause you’re standing on my worms.” He moves his foot at once. He apologises. He’s told where he can stand instead; and he stands there the whole of that long gold afternoon, being nobody, and holding the tin.",
      ],
      thanks: [
        { label: "Come out from behind the tree. Sit down.", tone: "righteous", reply: "He’s known you were there since noon, naturally. “I saw a boot,” he says. He makes room for you on the stone. The picnic people have a dish left over, and someone’s aunt brings it across, for the two gentlemen. It’s pickled eggs. She doesn’t bow. “They have no idea,” says Yan Luo when she’s gone. He holds up the fan, so that the sun comes through it, and there’s nothing on it at all, from one side to the other. “I’ve been looking for the flaw in this,” he says. “I can’t find it, brother.”" },
        { label: "“Excuse me, friend. What o’clock is it?”", tone: "neutral", reply: "You’ve strolled up with your hands behind you, like anyone. He looks at the sun. He looks at you; and the corner of his mouth gives way by the width of a hair. “A little after four, friend,” says Yan Luo. “Is it far to the inn?” “Not far. I am going that way myself.” So you go along the shore, a pair of strangers who happened to fall in, and talk about the price of hay. He keeps it up as far as the bridge, and he’s sorry, you can tell, that there’s only the one bridge." },
        { label: "“That’s your collar undone. In public.”", tone: "demon", reply: "“I’m aware of it. There’s a bee in there.” He says it with perfect calm. He lifts the edge of the linen with the tip of the fan, and out it comes, and it goes about its business. Neither of you mentions it. Ten minutes later you’re still leaning there side by side, two of the worst reputations in the Nine Provinces, slouching as hard as you can, and a woman goes by with washing on her hip. “Some people,” she says to the ducks, “have got nothing to DO.” He has it written in the ledger, with the date." },
      ],
      look: "summer",
    },
    {
      id: "yanluo_vf_glasses",
      title: "A pair of spectacles",
      glyph: "鏡",
      ask: "Why is that file nailed to the far wall?",
      asked: "“For the light,” says Yan Luo. You look at the file. You look at the lamp, which is over here with the two of you. He has the grace to look at it as well. “It’s an excellent distance,” he says. “I can read every word.” He takes up the paper in front of him, holds it out at the full length of his arm, leans back in his chair, and stops when his head touches the shelf.\n\nThere’s a silence. “My father’s went at sixty,” he says. “He gave up the work within the week. He said that a man in our trade could be wrong about a good deal, but not where the line was.” He puts down the paper and squares it, by touch. “I’m not in that trade now. So I’ve merely moved the file. By the spring it will need to go in the corridor.”",
      answers: [
        { label: "“Small ones. For your pocket. I’ll say nothing.”", tone: "righteous", reply: "“You would be concealing a defect in an officer of the court,” says Yan Luo. Gladly, you say. He goes to look out of the window; it’s the one thing in that room he can see perfectly. “I thought that you’d take away the ledger,” he remarks to the yard. “I would have, in your place.” When he sits down again he pushes the paper across the desk to you, a hand’s breadth, two. “Read me the last line,” he says. “I’ve been guessing at it since Monday.”" },
        { label: "“Round ones. Very round.”", tone: "neutral", reply: "“Like Gu Wen’s,” he says, as if you’d proposed a bonnet. You make two rings of your fingers and hold them up to your face, to show him. “You look like an owl that’s had news,” says Yan Luo. No one, you tell him, has ever yet run away from an owl. He makes two rings, then, with those great, grave hands, and looks at you through them across the desk; and he has forgotten that the door is open, and that there are four clerks in the corridor." },
        { label: "“Square. Iron. Make them sweat.”", tone: "demon", reply: "“It would be a help to have something to take off,” he admits. He’s seen it done. One finishes the page, and one takes them off, and folds them, and says, “Now, then.” You try it on him. You’re rather good. “I have nothing to declare,” says Yan Luo, before he can stop himself. He draws a line under that on the blotter. “Square,” he says. “With a hinge that clicks. I would only ever use it upon landlords.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_crystal", qty: 4, use: "Ground so thin that it can’t lie" },
        { kind: "resource", key: "boar_tusk", qty: 2, use: "For the frame. Gold would be a bribe" },
      ],
      bring: "Put them on his nose",
      made: [
        "They fold up no larger than a walnut. He waits until the clerks have gone. He hooks them on, one ear and then the other, takes up the first sheet on the pile, and holds it at the end of his arm from habit, and slowly brings it in.\n\nHe’s reading the margin. “What is this?” he says. It’s Clerk Fu’s copy, and down in the corner, very small, there’s a man in a high collar, being chased by a goose. He takes up another. It’s the same man, asleep on a drainage case. There’s one on every page. There are years of them. “I took them for blots,” says Yan Luo. “I’ve been sealing them. I have sent these to the Empress.” He goes on turning over the sheets, faster. In the last one the man’s holding a baby, and they’ve given him wings.",
        "They’re as round as two coins. He hooks them on, one ear and then the other. He turns his head and looks at the kettle, at you, at his own hands. He does look like an owl, and like one who’s had news.\n\nThen he takes up the first sheet from the pile. “What’s this?” says Yan Luo. In the bottom corner of Clerk Fu’s fair copy, no bigger than a bean, there’s a little man in a high collar, being chased by a goose. On the next one he’s stuck in a hat. There’s one on every page, going back for years. “I took them for blots,” he says. “I used to dock him for them.” There’s a muffled noise from the corridor. He looks up, with his eyes enormous. Four clerks look in round the door, and burst out laughing, and can’t stop; and he forgets to take them off.",
        "They’re iron-grey and perfectly square, and they click. He hooks them on, and turns to look at you, and you have a sudden wish to pay your debts. Then he takes the first sheet off the pile, and the whole effect goes to pieces.\n\n“There’s a goose,” says Yan Luo. In the bottom corner of Clerk Fu’s fair copy, no bigger than a bean, it’s chasing a little man in a high collar. On the next sheet he’s being told off by a hen. There’s one on every page, going back for years. “I took them for blots.” He calls for Clerk Fu. He finishes the page, takes the spectacles off, folds them, *click*, and says, “Now, then.” Clerk Fu’s as white as the wall. “The nose,” says Yan Luo, “is unkind. Otherwise I find it a good likeness. Go on with them.”",
      ],
      thanks: [
        { label: "Draw a goose in the margin yourself.", tone: "demon", reply: "You do it on the lease for the north field, while he’s turned to the window. It isn’t your best. Three days afterwards the lease comes back up to you with the proper seals on it, and a slip pinned to the corner in that small clear hand. *Seen by the court. The bird has five legs. It’s allowed to stand, on condition that it doesn’t do it again.* Under that, in different ink, as if he had come back to it later on, somebody’s given it a hat." },
        { label: "“What else have you been missing?”", tone: "righteous", reply: "“I’ll tell you when I have seen it.” He gets up and goes round his own room, slowly, with his hands behind him, bending down. He reads the maker’s mark on the kettle. He reads the spine of every book. He stops at the door-frame, low down. There’s a row of little ink strokes, with dates; somebody’s been measuring Clerk Lan’s nephew against it every new year. “They’ve been doing that in HERE,” says Yan Luo. He puts out one finger and finds the lowest, and follows them up." },
        { label: "“And how do I look?”", tone: "neutral", reply: "He turns them on you. It goes on for longer than you’d bargained for. “Tired,” says Yan Luo. “There’s a new line, here. There’s egg on your cuff.” He leans in a little. “I had always supposed you to be scowling when I read out the reports,” he says. “From over there. I’ve been leaving out the worst parts, so as not to vex you.” You weren’t scowling. You were trying not to laugh. “I see that NOW,” he says. He takes up the whole last month of them, and he begins again from the top." },
      ],
    },
  ],
  enough: [
    "The evidence is all in, brother. I have nothing further to call. Shall we split some wood?",
    "I have told you more this month than I told the Empress in a century. Let us sit and do something with our hands.",
    "No more questions. That isn’t a refusal. The witness has run out.",
  ],
  bye: [
    "Mind how you go. ...It’s only the step.",
    "Good night. That’s all it means.",
    "Leave the door. I like to hear you get to the end of the passage.",
    "Go on. I’ll note down that you were here.",
  ],
};
