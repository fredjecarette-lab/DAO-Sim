import type { FriendWords } from "./types";

// Bai Ruoxi: she keeps an open ring now, counts everything, and is learning what to do with a compliment.
export const FRIEND_RUOXI: FriendWords = {
  id: "ruoxi",
  game: "draughts",
  pick: "Draughts. Six against six. No walls, no weather, and nobody may decline a fight. Whoever made this had sense.",
  plays: {
    pitch: {
      in: [
        "Hit. Two. Your back foot was right. First time this week.",
        "In. Good. I felt that and I was not even holding it.",
        "That will do. Do not grin. ...Fine. Grin.",
      ],
      inHers: [
        "In. Two. I threw it like a gate bar. It did not mind.",
        "Hah! Did you see. Do not say ‘well done’. Say the number.",
        "Got it. The vase is braver than it looks. It did not flinch.",
      ],
      ear: [
        "The ear. Three. I would have needed a hammer to get it in there.",
        "That gap is two fingers wide. I am annoyed. I am also impressed. It is mostly the second one.",
        "Clean through. I know archers who would eat their hats. I am going to tell them, and bring the hats.",
      ],
      earHers: [
        "Three. I meant that. I am fairly sure that I meant that.",
        "The ear! Small thing, small target, big arm. It worked. Nobody is more surprised than the arm.",
        "In the ear. Now we do not speak for a moment. I am enjoying it.",
      ],
      miss: [
        "Short. You let go like a man who is putting down a cup. Throw it.",
        "Miss. No shame. The floor has taken better arrows than that.",
        "Wide. You were looking at the vase as if it was your aunt. It is a target. Again.",
      ],
      missHers: [
        "Miss. My arrow. My fault. Next.",
        "Too hard. It has gone into the door. Leave it. The door can have it.",
        "I missed a jar. *She scowls at her own hand as if it belonged to a recruit.* It will run laps.",
      ],
      plan: [
        "The vase shifted. New ground, new stance. Look at your feet before you look at the ear.",
        "I am behind. So I go for the ears until I win or I run out. I do not have another plan. I do not need one.",
        "You lead. Hold it. Two and two and two. That is not cowardly. That is a wall.",
      ],
    },
    draughts: {
      take: [
        "You took him from the front. Good. He would have wanted that.",
        "One down. I have five. Come and get the next one.",
        "Taken. You had to jump and you jumped. No dithering. I like it.",
      ],
      takeHers: [
        "Over and out. Yours. I am putting him by my elbow, where he can see.",
        "I have one. He stood alone. Never stand alone if there is a friend to be had.",
        "Jumped. The rule makes me. I was going to anyway.",
      ],
      chain: [
        "Two in one charge. Ugh. That was my whole left side. Do not stop now, it would be rude.",
        "Again? You are still going? Hah! Good. Break the line properly or do not break it.",
        "You went through us like a cart through a fence. I am going to remember which fence.",
      ],
      chainHers: [
        "One. Two. That is not a jump. That is a campaign.",
        "I land and I go again. My grandmother called it ‘not sitting down in the road’.",
        "Two of yours, one move. I may stand up for a moment. No. I will stay seated. I am a gracious victor.",
      ],
      crown: [
        "He crossed the whole field and he lived. Give him the crown. I would give him a horse.",
        "Crowned. So now he walks backwards. I never saw the use of backwards. I am about to, I think.",
        "All the way to my door. I respect that man. I am going to do my best to kill him.",
      ],
      crownHers: [
        "Mine is through. Crown her. She did not run once.",
        "A crown. *She sets the second piece on top with great care and presses it down.* Heavy. Good. It ought to be.",
        "Last rank, still standing. That is all I ever asked of anybody. Now she goes back for the others.",
      ],
      plan: [
        "You must jump if you can. So I can lead you by the nose. I am telling you so that it is fair.",
        "Hold your back row. If there is a gap at home, I will walk through it and come out with a crown.",
        "Two together. A man with someone behind him cannot be jumped. It is the only thing I know. It is enough.",
      ],
    },
  },
  claims: {
    day: [
      {
        line: "I won. So you carry. There are nine sandbags by the ring, and they are in the wrong place. I put them there. I was hoping that somebody would lose to me today.",
        pay: ["All nine at once?", "Where’s the right place?"],
        back: "Three steps to the left. *She takes four and leaves you five, and does not mention it.* You breathe well under a load. That was the real prize. I like to know it. Put that one down before you turn purple.",
      },
      {
        line: "My forfeit. You hold the skein while I wind it. Hands apart. Higher. It is wool. Anyone who comes through that door will be told that it is a snare for bears.",
        pay: ["A very soft snare", "What are you knitting?"],
        back: "A thing. With four corners, so far. It was not meant to have corners. *She winds in silence for thirty turns, frowning, her knees against yours.* If it is warm enough you are getting it. If it is not, the bear is.",
      },
    ],
    night: [
      {
        line: "I won. I am taking a prize, and it is not sandbags. *She takes off her coat like a woman kicking in a door.* There. Look at that. It is me. I am not going to stand behind anything.",
        pay: ["Don’t. I’m looking", "You look unbeaten"],
        back: "Good. Look properly. *Her jaw is set, and the red is coming up fast from her collar.* I have stood in front of a charge and been calmer than this, {name}. It is a fine feeling. I want it to go on.",
      },
      {
        line: "Rule. The winner says where the loser puts his eyes. I say here. *She moves the lamp, so that it falls on her, and folds her arms. Then she thinks again, and unfolds them.* No guard tonight, {name}. I am trying it out.",
        pay: ["How does it feel?", "I’ll hold the line for you"],
        back: "Cold on one side. Warm on the side that you are on. *She has shifted her stool until there is no gap left between them.* I have worked it out. I need you on both sides. Do not laugh. Come round here and do something about it.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "ruoxi_g_walnut",
        about: ["huaqian"],
        when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
        line: "Hua Qian sits on the wall when I train. I cannot hear her. I cannot see her. But if I drop my guard, I get a walnut on the head. First week, nineteen walnuts. This week, two. Best teacher I have had since my grandmother.",
        replies: [
          { say: "Have you thanked her?", back: "I left a nutcracker on the wall. In the morning it was gone. Then a walnut hit me. It was already cracked. *She rubs the spot, and she is very nearly smiling.* I think that was ‘you are welcome’.", later: "No walnuts all week. I was worried. I climbed up to see if Hua Qian was ill. She was sitting there with a full bag. She said, ‘Nothing to throw at.’ I had to sit down on the wall." },
          { say: "What was the second for?", back: "I was looking at the gate. You were coming through it. *A pause.* She aimed that one harder. She was correct." },
        ],
      },
      {
        id: "ruoxi_g_banner",
        about: ["qinshuang"],
        when: { arc: "pa_fifteenth_duel" },
        line: "Qin Shuang wants a banner for our sixteenth. With both names on it. Big ones. So who goes first. She says age. I say height. We argued until dark and broke a bench. I believe that was the sixteenth.",
        replies: [
          { say: "Who won?", back: "The bench. It took both of us to do it, too, so that is no help. We have decided that it did not count. We have also decided to do it again on Tuesday.", later: "The banner is up. Qin Shuang had it made with both names going round in a ring. No front, no back. I looked at it for a long time and could not find who was first. I hate how clever that is." },
          { say: "Put her name first", back: "*You get the full stare.* ...She would be unbearable. She would go bright red and shout for a week. *She thinks about it, and it plainly appeals to her.* Hm. I would have to be there to see it." },
        ],
      },
      {
        id: "ruoxi_g_pleats",
        about: ["sutang"],
        line: "Bad business. Su Tang makes the dumplings with fourteen pleats. I was raised on eighteen. I told her. She said that it is ‘the house style’. So I wrote to Aunt Hu and told her everything. The answer came today. One word. ‘Fourteen?’",
        replies: [
          { say: "This could mean war", back: "It is war. Aunt Hu has sent a rolling pin by courier. Su Tang has hung it up over the stove, like a captured flag. I have to eat in that kitchen. I go in by the side door now.", later: "Peace. Sixteen pleats. Su Tang and Aunt Hu settled it by letter, over my head, and then they swapped recipes. I was the only casualty. I had to taste all of them. Forty-four." },
          { say: "Do they taste different?", back: "No. *She looks at both doors before she says it.* I ate one of each in the dark. I could not tell. If you repeat that to Aunt Hu, I will say that you were lying, and I will hold you down while she comes." },
        ],
      },
      {
        id: "ruoxi_g_chorus",
        about: ["mingyue"],
        line: "Ming Yue used to shout at my practice. Too much clanging. Now she plays through it. I paid no attention. Then I noticed that my killing stroke comes down on the chorus. Every time. She thinks that I do not know. I have never been so fast.",
        replies: [
          { say: "Which song is it?", back: "It is about a washerwoman whose husband went to sea. There are nine verses. I killed the post in every one. In the eighth he comes home, and I missed. *She glares.* There was grit in the yard.", later: "Ming Yue has added a verse for me. The washerwoman gets a glaive. The husband comes home faster. It is a better song. I told her so. I used three whole sentences." },
          { say: "I should like to hear that", back: "Then come at sunset, and stand well back. There are forty people already. They bring cushions. I was going to throw them out, and then one of the old men clapped in time." },
        ],
      },
      {
        id: "ruoxi_g_cheer",
        about: ["luchen"],
        line: "Lu Chen congratulates me in the middle of fights. I put him on his back, and from down there he says, ‘That was AMAZING!’ I told him to stop. It ruins the finish. So he congratulated me on how clearly I had put it.",
        replies: [
          { say: "Does it bother you that much?", back: "Yes. *She thinks. She is fair, always, even when it hurts.* No. Nobody in my clan ever said it. I kept waiting for the second half, the ‘but’. He does not have a second half. I checked.", later: "I tried Lu Chen’s way. A boy got past my guard and I said, ‘Amazing.’ It came out like a threat. He ran. But he came back in the morning and he brought his brother." },
          { say: "Hit him harder", back: "I did. He was very moved. I am out of ideas. I have started to say ‘you also’, to make him leave. He tells people about it." },
        ],
      },
      {
        id: "ruoxi_g_how",
        about: ["qingxue"],
        night: true,
        line: "Su Qingxue asked me how it is done. Saying the soft things. To you, {name}. She had a brush out, ready. I told her: quickly, before you can think. Then hold on to him, so that he cannot see your face. That is all I know.",
        replies: [
          { say: "It’s good advice", back: "She wrote it down as ‘close with the enemy’. *She has gone quiet, which means that something is on its way.* ...I like your voice. I like it when you come in cold from outside. *And you are seized, and there is a hot face in your neck.* There. See. It works.", later: "Su Qingxue says that it worked. She says that she lost her breath and one shoe. I did not ask. I shook her hand." },
          { say: "Show me how it goes", back: "Now? With no run-up? *She cracks her knuckles.* Fine. You are the best thing that ever walked into my yard. *She says it to the lamp, at full marching volume, and then puts the lamp out.* Do not say anything. Hold on." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "I heard about {realm}. I have hung your chalk mark up over the ring gate, the biggest I have ever drawn. Then I went down the list of our wounded. All of them walked home. I drew the second mark for that. It is bigger.",
          replies: [
            { say: "You should have been there", back: "I was on the wall here. You put me on the wall. Nobody got near it. *She squares her shoulders at you.* That is my half of {realm}. I will take it in dumplings." },
            { say: "How big is the second one?", back: "I needed a ladder. I told people that it was for the gutter. Eat something. You conquered a realm, and your belt is a hole too loose." },
          ],
        },
      ],
      arrival: [
        {
          line: "I have met {who}. I said, ‘Do you train.’ I was asked, ‘Do you ever stop?’ We looked at each other. Then we both had some soup. I have cleared a peg for another coat. It was my spare peg. I do not need two.",
          replies: [
            { say: "That’s generous of you", back: "It is a peg. *She drinks.* I counted, when I got here. Every peg had a name over it. I hung my coat on my glaive for a month. So. Now there is a peg." },
            { say: "And what did you answer?", back: "‘No.’ And then I thought about it all evening. I may stop on Thursday. For an hour. I will tell you what it was like." },
          ],
        },
      ],
      wedding: [
        {
          line: "Your wedding. I stood where I was put. I did not break anything. {who} was shaking before she went in, so I said, ‘Knees soft. Eyes up. You have already won this one.’ She laughed. She took my arm as far as the door.",
          replies: [
            { say: "Thank you for that, Ruoxi", back: "I would hold anyone’s flank who loves you. That is the rule. I made it up while I was walking, but it is the rule. *She clears her throat like a cart on gravel.* The cake was good. I had five." },
            { say: "You wore a flower", back: "One. Behind the ear. It was tactical. *The ear in question is now bright red.* I still have it. It is in a book. The book is about sieges." },
          ],
        },
      ],
      office: [
        {
          line: "{who} has the seal, then. Good. I went and tested the office door. It opens outwards. Bad for a siege. I have turned it round. I left a note. The note says, ‘You are welcome.’ I think that I should have put ‘sorry’ as well.",
          replies: [
            { say: "It was a kind thought", back: "It was a hinge. I am better at hinges. If somebody has to sit there all day on your behalf, then they ought to have a wall behind them and see who is coming." },
            { say: "Did you ask first?", back: "I knocked. While I was doing it. There was a door in my hands, so it was a loud knock." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. The ring cracked, corner to corner, and nobody was in it. My disciples lay down flat. I stood. I was grinning like an idiot, there was dust in my teeth, and I shouted your name. The short one. Everybody heard. I do not care.",
          replies: [
            { say: "I’ll pay for the ring", back: "You will not. I am keeping the crack. I tell them, ‘That is how hard someone can try.’ They have started to touch it for luck. Two of them have got better." },
            { say: "Then fight me. Now", back: "*She is on her feet before the second word, and the stool is on its side.* Yes. Outside. I am going to lose, and I am going to hit you at least once. Which arm do you like best. I will use the other." },
          ],
        },
      ],
      shadow: [
        {
          line: "You went out alone and finished it. I know why. It was quick, and I was asleep. So I have moved my bed. It is by the gate now. The next time, you will have to step over me, and I wake if a cat thinks about it.",
          replies: [
            { say: "Then I’ll wake you", back: "Say it again. *You do. She nods, once, as if a bolt had gone home.* Good. I do not need to win it for you. I need to be on your left when it is stupid out there." },
            { say: "Isn’t it cold by the gate?", back: "I am from Frostveil. That is not cold. That is Tuesday. *Under the table, her boot moves over and rests against yours.* You may come and complain about it." },
          ],
        },
      ],
      ruling: [
        {
          line: "I stood guard at your last ruling. I do not follow law. I follow faces. One of them came in with a face like a fist. When he went out it was a hand again. He held the door for me. I do not know how you did that without hitting him.",
          replies: [
            { say: "I let him finish talking", back: "That is all? *She scowls at the idea from several sides.* My elders ruled on me in four words. If one of them had said, ‘Go on’... Huh. I am going to try it on the disciples. I will need a chair." },
            { say: "I did consider hitting him", back: "Hah! I saw. Your thumb moved. I was ready with the other door. We would have been very quick, and you would have been sorry by supper." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "{who} beat you. At {game}. I have asked three people if you got back up. They said that you ordered tea. That counts as getting up.",
          replies: [
            { say: "It was good tea", back: "Good. Then you lost nothing that matters. Next week, drink less and hit more." },
            { say: "It still stings", back: "It is supposed to. That is how you know which side to guard." },
          ],
        },
        {
          line: "So. A defeat. {who}, at {game}. I have wiped one mark off your column. Lightly. If you win it back tomorrow then nobody will see where I rubbed.",
          replies: [
            { say: "I have a column?", back: "It is the left one. It is longer than mine. I was not going to bring it up." },
            { say: "Leave it. I earned it", back: "*She looks at you, puts down the rag, and salutes. She is entirely serious.* That gets you a mark in the other column." },
          ],
        },
      ],
      won: [
        {
          line: "You won! Against {who}! {game}! I told the yard. I may have told it from the roof. How many moves did it take you, and were there any where you nearly died?",
          replies: [
            { say: "One, near the end", back: "Tell me that one. Not the winning. I do not care about the winning. Tell me the bit where it was nearly gone." },
            { say: "It was only a game", back: "Only. *She says it the way that other people say ‘mould’.* You kept score. So it was a battle. Sit up." },
          ],
        },
        {
          line: "{who} went down at {game}, and you did it. Clean? No tricks? Good. I have put a dumpling aside for you. It is not a medal. It is better. It has pork in it.",
          replies: [
            { say: "There’s a bite in it", back: "Inspection. I do not hand a man something if I have not tested it." },
            { say: "One dumpling?", back: "There were six. You were slow on the stairs. Victory does not excuse you from stairs." },
          ],
        },
      ],
    },
    views: {
      qingxue: "Su Qingxue fights like someone writing a letter. Every stroke where it belongs. I fight like someone moving furniture. So people think that we do not suit. But she covers low and I cover high, and I have never told her that, and she has never asked. I just stopped having to look down.",
      hanfeng: "He sits. He drinks. He says, ‘Left foot, lass,’ and he has not even opened his eyes. I hated it. Then I listened. Han Feng has been hit by everything there is. He could have kept it to himself, and he hands it out for nothing, to anyone, all day long. I mended his strap. We do not discuss it.",
      luchen: "Lu Chen never fights the same way twice, because he forgets. I thought that was a weakness. It is the most irritating strength I have ever met. He would stand in front of any one of us, today, without asking what it was about. Somebody has to stand beside him, so that he lives. I have put my name down.",
      mingyue: "I thought that she was made of cake. Then there was that banquet, me with the glaive and Ming Yue with the pipa, and I got ahead of myself. She did not stop. She came after me. She caught me up. On strings. I looked over, and she was sweating, and showing her teeth. I know a fighter when I see one.",
      qinshuang: "She cries when she loses. She cries when she wins. She writes both down. When I left home I had one friend, and I did not know it, because she kept on hitting me. If you want to know what Qin Shuang is worth, look at the date on every page of that notebook. She never missed a year.",
      linyue: "She is afraid of blood. Did you know? Lin Yue told me once, with both of her hands in my side, up to the wrist. She said, ‘Sorry, I’m a bit frightened,’ and she went on sewing. I have been called brave a hundred times. I have never been that. I salute her when she goes by. She waves.",
      sutang: "Su Tang carried soup up to the wall in the big storm. Nobody sent her. The wind took the lid, so she came up those steps with her sleeve over the pot, swearing like a drover. It was still hot. There were forty of us. I have served under generals who did less, and they had horses.",
      yunxi: "Yun Xi said to me, ‘You may put it down here, you know.’ I looked. I was not holding anything. I told her so. She said, ‘No, dear,’ and went on with her raking. It took me until the bottom of the mountain. I went back up. We sat. I put it down for an hour. It was heavy.",
    },
  },
  pastime: {
    kind: "spar",
    title: "Hold the Middle",
    place: "Her ring, gates shut",
    start: [
      "Gate is barred. Blunt haft, full weight. I come at you, you turn it away. You do not hit back. That is the hard part. I could never do it.",
      "Four rushes. Boots on the chalk, and stay there. I am going to try to put you over the rope. I am telling you because I like you.",
      "You look tired. Good. That is when it counts. *She taps the middle of the ring with her heel.* Stand here. Let nothing through. I am the nothing.",
    ],
    mid: [
      "Again! That one had my shoulder in it.",
      "Late! Late is a bruise. Meet it.",
      "Hah! There! Did you hear that ring?",
      "Heels down. You are a wall, not a heron.",
      "I am not slowing down. That is a compliment.",
    ],
    splendid: [
      "Nothing got through. Nothing! *She throws the haft away over her shoulder, grabs you by the front of your coat, and shakes you.* I hit you with everything from my boots upwards! You are a gate! You are a whole fort! I am so angry! Come and eat!",
      "Look down. Your feet are where they started. Do you know what I would have given to have you in the gap, that winter? ...No. Leave that. You are in it now. Hold still, I am going to draw round your boots.",
      "My hands are numb. Both of them. That has happened to me twice, and the first time it was a boar. *She holds them up to show you, very pleased.* You will have to do up my coat. Take your time about it.",
    ],
    fair: [
      "You turned three or so. One of them bent you. You came back up straight, and I would trade the clean ones for that. Water. Then show me your shoulder.",
      "Good. Not pretty. Pretty is for the envoys. The rope never got you, and I tried. I tried quite hard on the last one. I was going to say sorry, and then I saw you were laughing.",
      "Solid. There is a hole on your right, about so big. *She shows you with her fist, and then leaves the fist against your ribs.* I will stand there until you have fixed it. I am in no hurry.",
    ],
    poor: [
      "Down. Down again. And up again, every time, with sand in your ears. I do not care about the parries. *A hand like a mooring post comes down to you.* I do not sit with people who stay down. Sit with me.",
      "I went over you like a cart. My fault too. I saw at the first rush that you were elsewhere, and I kept on coming. I thought it would shake you loose. It works on trees. Where does it hurt.",
    ],
    talks: [
      {
        id: "ruoxi_p_corrects",
        line: "You remember the farm girl. The one with the flail. She came up to me after the last bout and said, ‘Who corrects you?’ I opened my mouth. Nobody. Nobody has since my grandmother. *She coils the rope, tight, over her elbow.* So she does it now. Rest days, at dawn. She is merciless.",
        replies: [
          { say: "What did she find?", back: "That I lean on the left when I am proud. Nine years! My rivals knew. My enemies knew. They all kept it quiet, naturally. A girl who threshes barley told me for nothing, and then she asked if I had any plums.", later: "I beat the best man in the yard this week. I did not lean. The farm girl was watching from the fence. She nodded. One nod. I have had medals that weighed less. Fine. I have never had a medal." },
          { say: "You wanted a pupil", back: "I did. I had it the wrong way up. *She throws you one end of the rope, to pull straight.* It turns out that it goes round. I teach her to stand, and she teaches me what I am standing like. I have been smiling since Tuesday. My face aches." },
        ],
      },
      {
        id: "ruoxi_p_field",
        line: "I am buying a field. In Frostveil, under the west wall. It was Bai land, and the elders sold it to a man who grows turnips. I need nine hundred taels. I have six hundred and ten. I am telling you the number so that you can see I do not need help with it.",
        replies: [
          { say: "I see it. What’s it for?", back: "My grandmother’s hoe came out of that field. I am going to put a bench there. No sword hall. No banner. Just a bench, and let somebody else’s children run about on it. *She stacks the last shield, and thumps it level.* I have never owned a thing that I did not have to guard.", later: "Seven hundred and forty. The turnip man wrote to me. He has heard what it is for. He has knocked off fifty, and he wants to know what sort of bench." },
          { say: "Does the turnip man know you?", back: "He does now. I went to look at it, and I stood there for some time, and he came out with a fork. He thought that I was the tax. We had turnip soup. It was good. I am still going to buy his field." },
        ],
      },
      {
        id: "ruoxi_p_quiet",
        line: "Something is wrong. I slept all night. Straight through. No walking the wall, no counting the watch. I woke up, and it was light, and there was a bird. *She is sweeping the ring, hard, where it is already clean.* I lay there and waited to find out what I had missed.",
        replies: [
          { say: "What had you missed?", back: "Nothing. That is what I am telling you. Everyone was fine. They were having porridge. I went down, and nobody said, ‘Where were you.’ They moved up. *The broom has stopped.* I think that this is what we were fighting for. I did not know what it would look like.", later: "Four nights now. I sleep like a felled tree. I told the healers, in case it was an illness. One of them cried on my sleeve and said that it was not catching. That is a pity. You should have some." },
          { say: "You were off duty", back: "I do not know that word. Say it slower. *You say it slower. She tries it out, silently, with her lips.* ...No. It is like a boot on the wrong foot. I will wear it in." },
          { say: "What kind of bird?", back: "Small. Brown. Loud. No footwork whatever. *She leans on the broom.* It has a nest in the gate lamp. I have told the watch to go round by the other side until the eggs are done. That is an order, and it goes for you as well." },
        ],
      },
    ],
  },
};
