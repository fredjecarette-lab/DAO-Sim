import type { VisitWords } from "./types";

// Fairy Yun Xi when you go to her: a hundred years of perfect composure, and you keep arriving at the back of it.
const PAVILION = { art: "realmhall/azure_mist_valley_hall", name: "The Lotus Pavilion" };

export const VISIT_YUNXI: VisitWords = {
  id: "yunxi",
  home: PAVILION,
  hello: {
    morning: [
      "Good morning, Sect Master. You have beaten the petitioners up the stair by a minute and a half. Sit low, and they may not see you.",
      "You are early. I have only one eyebrow on straight. Talk to that side.",
      "Come in. The tea has not yet decided what it is, and nor have I.",
    ],
    day: [
      "I felt somebody on the stair who takes the ninth step and leaves out the tenth. Nobody else is ever in such a hurry to see me.",
      "Sit down, do. I have been agreeing with people since breakfast, and I should like to be contradicted.",
      "If anyone asks, you are a boundary dispute. I can give you the whole afternoon.",
      "I was about to do something sensible. What a narrow escape.",
    ],
    night: [
      "Nobody climbs all that way in the dark for advice. I conclude that you have come for me.",
      "Mind the third lamp, it smokes. I sit up with it. We have grown old together.",
      "You smell of the cold road. Come nearer to the fire. And when you have finished with the fire, come nearer to me.",
    ],
  },
  back: [
    "Did you forget your hat? You did not have a hat. How very promising.",
    "You have been to the bottom and come straight up again. I am flattered in both directions.",
  ],
  scenes: [
    {
      id: "yunxi_vs_gong",
      place: { art: "realmplaces/azure_mist_valley_terraces", name: "The threshing floor, at band practice" },
      find: "“From the top,” says the bandmaster in a hollow voice. He’s a drover. There are nineteen of them on the threshing floor, with fiddles and jugs and a thing made out of a gate. At the very back, between the drum and the wall, sits the Guardian of Azure Mist. She has a small brass gong in one hand and a stick in the other, and she looks hunted. “I have one note,” she whispers to you. “It comes at the end of the slow part, just as everybody stops. I have missed it four times. I was listening, Sect Master. It is so lovely, the slow part.” The fiddles begin.",
      answers: [
        {
          label: "Stand behind her and count.",
          tone: "righteous",
          reply: "You put your hand between her shoulder blades, and you tap. You can feel it when the slow part comes: her breath stops, and she starts to go off after the fiddles like a boat that nobody has tied up. You press. *Ting*, goes the gong. It’s small, and perfectly round, and it hangs there over the threshing floor in the hush that had been left for it. “Oh,” says Yun Xi. “So that is what it is for.” The bandmaster sits down on a sack, and covers his face. She misses the next bit altogether. Nobody had told her that there was a next bit.",
          later: "We played at the cooper’s niece’s wedding, and I came in upon my note. I came in upon it twice, Sect Master. The second one was from happiness.",
        },
        {
          label: "“You listen. I’ll hit it.”",
          tone: "neutral",
          reply: "She hands you the gong like a woman being let out of prison, and goes and sits on the wall with her bare feet hanging. So she gets to hear it through to the end. You count. You’ve held passes; you’ve stood in a gate with a clear head while it was coming down. The fiddles go up, and she shuts her eyes, and her face does something that you hadn’t known it did. It’s gone very quiet. Nineteen people are looking at you. “It is remarkably hard,” says Yun Xi kindly, “is it not?”",
          later: "The bandmaster was asking after you. He says that he has seen men watch a gong, and that you were not watching the gong.",
        },
        {
          label: "“Hit it whenever you like.”",
          tone: "demon",
          reply: "She looks at you, and at the gong. The drover lifts his stick. They’re hardly off when there’s a *ting*. The fiddles wobble. There’s another. She has found out that you can do it twice running; by the second verse the jugs have gone after her, and then the gate, and the slow part picks up its skirts and runs for its life. When it’s over several people are lying down. “That’s not how it goes,” says the drover faintly. An old woman on the wall would like to know if it could go like that again. It has woken up her foot.",
        },
      ],
    },
    {
      id: "yunxi_vs_statue",
      place: { art: "realmplaces/azure_mist_valley_terraces", name: "The thirtieth terrace, past midnight" },
      hour: "night",
      find: "Something is squeaking along the thirtieth terrace in the dark. It’s a wheelbarrow. In it, flat on her back under a sack, lies the Fairy of Azure Mist; she’s made of pearwood, and she has a nose like a doorstop. Pushing it, in a dark cloak, is the other one. “I am being burgled,” says Yun Xi, after some thought. “By me.” The valley put it up this spring, over the washing-place. People give it oranges. “Ban the cooper took a whole year to carve that. I told him that it was a speaking likeness.” The moon comes out, and finds the nose. “I have to walk past it twice a day, Sect Master.”",
      answers: [
        {
          label: "“Whose nose is it?”",
          tone: "righteous",
          reply: "“Not mine,” she says at once. Then she draws the sack back, and holds up the lantern, and looks at it as she’d look at somebody who had come up her stair. It’s a short, broad, cheerful nose with a bump in it. “Oh,” says Yun Xi. “That is Mei. That is his wife.” Mei died two winters ago. He’d have wanted a face to look at while he was working. It takes the pair of you until dawn to get her back up on the block, dead level, facing the sun. Yun Xi goes home for an orange.",
          later: "I stop at the statue now, going by, and tell Mei what her husband has been having for his supper. Somebody ought to. It is mostly toast.",
        },
        {
          label: "Take the other handle.",
          tone: "neutral",
          reply: "You’ve got as far as the bridge when you meet a second wheelbarrow, coming the other way. It’s empty. Behind it, in a dark cloak, with an axe, is Ban the cooper. “I can’t stand it!” he bursts out. “That nose! I see it when I shut my eyes! And you were that kind about it, Fairy...” Yun Xi has to sit down on the barrow, next to her own feet. The three of you bury it behind the bean rows, with full honours, and in the morning the valley is informed that it ascended.",
          later: "They have put up a shrine behind the bean rows, where my statue ascended. Ban and I met there yesterday, each with an orange. We could not look at one another.",
        },
        {
          label: "“Then you’ll have to stand there instead.”",
          tone: "demon",
          reply: "You lift her up on to the block. She’s protesting, but she has it exactly, hands, sleeves, eyebrows, and the mist comes in about her hem from force of habit. Just before dawn an old woman arrives with her laundry. She sets down an orange. She looks up; she goes on looking. “They’ve done something to the nose,” she says. And she licks her thumb, reaches up, wipes a smut off the Guardian’s chin, and goes away with her basket. “Do not make me laugh,” says the statue, without moving its lips. “There is another one coming.”",
        },
      ],
    },
    {
      id: "yunxi_vs_pickles",
      place: { art: "realmplaces/azure_mist_valley_spring", name: "The spring, on pickle day" },
      hour: "day",
      find: "There’s a trestle beside the spring with forty jars on it, numbered, and a hundred people standing about not looking at it. Once a year the Fairy tastes all of the valley’s pickles, blind, and says which is best. She goes along with a small spoon, and nods, and finds something kind to say. At thirty-one she stops. Her face doesn’t alter in the least; but a skin of ice has come out on the bucket. She turns her back to the crowd. “Sect Master,” she breathes, “this is the most horrible thing that I have ever had in my mouth. It is a lotus seed. It has been done with too much of everything.” Her eyes have begun to water. “I know, because it is mine.”",
      answers: [
        {
          label: "“Then you’ll have to say so.”",
          tone: "righteous",
          reply: "“Number thirty-one,” the Fairy tells the crowd, clear and cold, “should be taken out and buried. Whoever made it was showing off.” There’s a gasp. She has never said such a thing in her life. A hundred people look at one another’s wives. “It was me,” says Yun Xi. You can hear the spring running. Then somebody’s grandmother comes through with her sleeves rolled up. “You never scalded the jar,” she says. “Did you? No. Well, nobody liked to say, dear.” It seems that they haven’t liked to say for sixty years.",
          later: "I scalded the jar, and I used half the vinegar. Granny Wen has tried it. She says that it is still dreadful, Sect Master, but that it is now dreadful in the usual way.",
        },
        {
          label: "Take the spoon and try one.",
          tone: "neutral",
          reply: "It’s like being told something very unkind by a lemon. You chew, and it goes on. She’s watching you with her hands clasped, and behind her a hundred people are watching you as well. “There’s a lot in it,” you say, when you can. “Is there not?” she says humbly. You swallow. There’s one more on the spoon, and you eat that too, so that nobody can say it was left. Yun Xi looks at you as if you’d carried somebody out of a fire. “You have gone grey,” she whispers. And she ties the ribbon on number six, and puts her hand under your elbow.",
        },
        {
          label: "“First prize.”",
          tone: "demon",
          reply: "She has the red ribbon on it before she can think better. There’s a cheer; and then, as the custom is, the winning jar goes round. You watch it go. A hundred honest people stand in the sun, each with a lotus seed in one cheek, and nod, while the tears run down. “It’s very... forward,” says a miller. “You can tell that it’s had a prize,” somebody agrees. The schoolmaster asks hoarsely who made it. “It does not say,” says the Fairy, from behind her sleeve. “I expect that they are shy.”",
          later: "They have all asked for the recipe of number thirty-one. I said that its maker had carried it to the grave. It was put to me, Sect Master, that this was quick work.",
        },
      ],
    },
    {
      id: "yunxi_vs_thorn",
      place: { art: "realmplaces/azure_mist_valley_mouth", name: "The Parting Thorn" },
      find: "There’s a young man at the valley mouth with one foot on each side of the line. He’d be about seventeen. He has a basket on his back as big as himself, and he’s looking at the road, and he isn’t moving. “Psst,” says somebody. The Guardian of Azure Mist is sitting on the ground behind the Parting Thorn with her knees drawn up, and a ribbon wound round her hand. “That is Ke, the basket-maker’s youngest,” she whispers. “He is off to be a sailor. I came down at noon to wave to him. I have waved, Sect Master. That was four hours ago. If I come out now he will feel that he has to do something.”",
      answers: [
        {
          label: "Ask him to carry a letter for you.",
          tone: "righteous",
          reply: "You come out on the road as though you’d only just walked up it. Is he going by Cloudpeak? There’s a letter that ought to be there tonight. It’s an old bill for candles; you seal it with great care. Ke looks at it. He looks at his foot. “I could drop it in,” he says. “It’s on the way.” And he’s off, with his chin out, a man with an errand, and he never once turns round. Yun Xi ties his ribbon on the thorn for him, since he forgot. “A hundred years,” she says, and blows her nose, “I have been giving them advice.”",
          later: "Ke the basket-maker’s boy delivered your letter, and your steward gave him some soup and a receipt. He has written home four pages. Three of them are about the receipt.",
        },
        {
          label: "“Have you brought anything to eat?”",
          tone: "neutral",
          reply: "She has a cloth full of sesame cakes. She’d meant them for him, for the road, and then not known how. You try one. You say that it’s very good, quite loudly. After a time a shadow falls across the cloth. “Is that sesame?” says Ke. So there are three of you behind the tree with your mouths full, not mentioning it. He shows you knots. He does seven on the end of her sash. When the cakes are finished he wipes his hands, says “Well,” and gets up on the far side of the thorn, which happens to be the road; and he goes off along it, chewing.",
          later: "I cannot undo the last of Ke’s knots. It has been in my sash for nine days. I have told Elder Sister Qing that it is devotional.",
        },
        {
          label: "“First one to the milestone!”",
          tone: "demon",
          reply: "You go past him at a dead run with your coat flying. He’s seventeen: he’s over the line and after you before he has had time to think. He wins, too, basket and all, and hangs round the milestone whooping. Then he looks back. It’s only eighty paces. There’s the smoke, and the thorn, and a woman in white who’s forgotten that she was hiding. “I won!” he yells. “I SAW!” calls the Fairy, and puts her fingers to her throat, to find out where that came from. Ke hitches up his basket. “Best of three?” he says to you, and turns the other way, and runs.",
        },
      ],
    },
    {
      id: "yunxi_vs_ducks",
      place: { art: "realmplaces/azure_mist_valley_stele", name: "The old stone, on examination day" },
      hour: "day",
      find: "It’s so quiet on the lowest terrace that you can hear the brushes. Fourteen pupils of the valley school are sitting in the grass before the old stone, writing their leaving examination on their knees. Thirteen of them are twelve. The one at the end of the second row is a hundred and twenty, and has ink on her nose. She’d been wanted at home, the year that it was her turn, for the harvest, and afterwards nobody had thought of it again. The schoolmaster turns his back. Yun Xi looks up and sees you, and her eyes are frantic. “A man has nine ducks,” she mouths, “and he sells two thirds of them...”",
      answers: [
        {
          label: "Shake your head. Wait at the gate.",
          tone: "righteous",
          reply: "She gives you a look of pure betrayal. Then she bends down over the ducks again; you can see her doing them on her fingers, behind her sleeve. When the bell goes she comes out last, rather pale. You’ve got her a hot bun, because one of the mothers told you that was what one did. She can’t eat it. She holds it. At sunset they read out the names from the bottom up, and hers is fourth from the top. “Fourth,” says Yun Xi. “Did you hear? Out of fourteen. The girl behind me is extremely good at fractions, Sect Master.” The bun goes in two bites.",
          later: "Ask me about ducks. Any number of ducks. Go on, Sect Master, I have been keeping it up.",
        },
        {
          label: "Hold up three fingers.",
          tone: "neutral",
          reply: "“OUT,” says the schoolmaster, who has eyes in the back of his head. He means both of you. So you stand side by side with your faces to the cliff, you and the Guardian of the valley, while thirteen children enjoy it more than anything that has ever happened to them. “I was never sent out before,” she whispers. “What does one do?” You show her how to pull a face at a rock. He lets her in again for the essay. When her paper comes back there’s a line in red at the foot of it. *Arithmetic: assisted.*",
          later: "I told one of the mothers that I had been sent out of class. So had she, by the same man’s father. There are nine of us, Sect Master. We are going to have a supper.",
        },
        {
          label: "Have a quiet word with the schoolmaster.",
          tone: "demon",
          reply: "You mention your sword. You mention a new roof for the school. He hears you out, a small man with chalk in his eyebrows. “If she passes, she’ll know that it was her that did it,” he says. “And if she doesn’t, she’ll know that too. Which was it you wanted to buy?” Then he gives you a cushion and a paper of your own. The ducks are harder than you’d think. When the marks go up on the stone Yun Xi is fourth, and you’re ninth. “‘Hasty,’” she reads over your shoulder, enchanted. “‘Shows promise.’ But he never gives anybody ‘promise’!”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yunxi_v_mist",
      ask: "Where does your mist go at night?",
      line: "It believes that I do not know. *She lowers her voice; a wisp beside the door has gone very still.* It waits until I am breathing evenly, and then it goes out under the sill, like a boy with his boots in his hand. And at about the fourth bell it comes in again and lies down, and it smells of fried onions.",
      replies: [
        {
          say: "Let’s follow it.",
          back: "My own mist? It would be dreadfully undignified. *She’s already looking round for a shawl.* We should have to wear something dark. And neither of us must sneeze. Do you sneeze, Sect Master? I have never thought to ask.",
          later: "I could not wait for you. I followed it! I took a lantern, and I fell in a pond, and I know where my mist goes. Do ask me. I am bursting with it.",
        },
        {
          say: "Everybody needs one secret.",
          back: "Yes. I told myself so. I lay there being wise about it for an entire month. *Her fingers drum upon her cup.* It is only that I am very fond of onions, Sect Master. It might at least have asked.",
          later: "I left a note for the mist, on the sill. ‘If there should be any over.’ I woke up this morning with half an onion on my pillow.",
        },
      ],
    },
    {
      id: "yunxi_v_saucer",
      after: "yunxi_v_mist",
      by: 0,
      ask: "Well? Where was your mist going?",
      line: "There is a blind man at the road-head, Old Xu, who used to drive the salt carts. He cooks his supper at midnight, as he always did. And my mist goes in, and lies across his feet. He has put down a saucer for it. He believes that it is a cat, Sect Master. He calls it Dumpling.",
      replies: [
        {
          say: "And does it come to ‘Dumpling’?",
          back: "At once! In a hundred years it has never come when I called. I stood at that window and said it, very softly, ‘Dumpling’, and it looked round at me with such a face. We have agreed to say no more about it.",
        },
        {
          say: "Will you tell him?",
          back: "I went in to do it. I had it all prepared. And he said, ‘Mind the cat,’ so I stepped over the cat. *She folds her hands.* He gave me onions. We sat there until it was nearly light. He tells me that it has put on weight.",
          later: "Old Xu says that Dumpling is going to have kittens. I have been over every inch of my mist, Sect Master, and I do not know what to tell you.",
        },
      ],
    },
    {
      id: "yunxi_v_goodbye",
      ask: "How do you get away from a party?",
      line: "Badly. *She has clearly given it some thought.* I have never learned how one gets out of a room. Everybody stands up, and there is the business of the shawls, and somebody’s aunt begins a story. So I turn into mist and go home to bed. They look round, and there is an empty chair. They think it terribly holy.",
      replies: [
        {
          say: "Practise on me. Say goodbye.",
          back: "Goodbye, Sect Master. *She doesn’t move. She looks at the door, and at you, and straightens the lid of the pot.* You see? I have said it, and here I am. Is there a second half to it? What does one do with one’s hands?",
          later: "I said a proper goodbye, at the tea-pickers’ supper. It took an hour and a quarter, and I came away with a cabbage. Is that usual?",
        },
        {
          say: "What do they say about the chair?",
          back: "That I had been called away to hold up the sky. There is a painting of it. *She looks into her tea.* I had a novel half finished, and cold feet. By the time I might have mentioned it, there was the painting.",
        },
      ],
    },
    {
      id: "yunxi_v_shrines",
      ask: "Who are those little shrines for?",
      line: "They are benches. *She sees your face, and it delights her.* Nobody climbs a hundred and eight terraces without wanting to sit down, and nobody will admit to it. So I had nine shrines put up along the stair, each with a good broad step. People stop at them to pray for quite ten minutes together. They always say how much better they feel.",
      replies: [
        {
          say: "But whose are they?",
          back: "Nobody’s! I never said. I supposed that somebody would ask me within the week, and I was thirty-four at the time. *Her voice sinks.* They have been praying all these years, Sect Master, to a sit-down.",
        },
        {
          say: "Hasn’t anybody guessed?",
          back: "Granny Wen has. ‘I’m feeling devout,’ she says to me, and down she goes, and out comes the knitting. I have known her to feel devout four times between the road and the twentieth terrace. She did a whole sock.",
          later: "You were seen at the fourth shrine on your way up, Sect Master, with one boot off. They tell me that you looked extremely devout.",
        },
      ],
    },
    {
      id: "yunxi_v_market",
      ask: "What do you say when you’ve no idea?",
      line: "‘Go home, and sleep on it, and come back to me on market day.’ *She says it in the petitions voice, deep and slow, and then looks quickly round the pavilion.* That is the whole of my wisdom, Sect Master, I have not got any other. By market day they have generally done something about it on their own. I have been called far-sighted.",
      replies: [
        {
          say: "And if they do come back?",
          back: "Then it is a real one. *She has stopped smiling, though not unkindly.* I shut the book, and I put on some shoes, and we go and look at it together. There was one yesterday. You will have noticed that there is a cradle in my store-room.",
          later: "A man came on market day to say that he had slept on it, as I told him to. It was his own wedding, Sect Master. He had slept straight through it. I put on my shoes.",
        },
        {
          say: "Have you ever done it to me?",
          back: "Certainly not. *She fills your cup, which was full.* To you I say, ‘Have another, and see how it looks when the lamps are lit.’ It has worked five times. You have never once noticed what it was that I had no idea how to do. I had no idea how to ask you to stay to supper.",
        },
      ],
    },
    {
      id: "yunxi_v_proper",
      ask: "Did nobody ever think you wouldn’t do?",
      line: "The widow Tan did, who kept the seed store. On the day that I was sworn, she looked me up and down, and she said, ‘Well, you’ll have to do till they find a proper one.’ *She laughs under her breath.* She said it to me every new year for thirty-one years. I used to lie awake and compose replies.",
      replies: [
        {
          say: "What did you say to her, in the end?",
          back: "I was holding her hand. She was very old by then, and extremely cross about it. I said, ‘Tan, they never did find a proper one.’ And she said, ‘No. We stopped looking.’ *She gets up and moves the kettle, which had been perfectly all right where it was.*",
          later: "It was the widow Tan’s day yesterday. I went and told her stone that they are still looking. One likes to keep these things up.",
        },
        {
          say: "And are you the proper one now?",
          back: "Do you know, I am not sure that I ever stopped filling in? There is a set of good bowls in that cupboard. I have never used them. I was keeping them nice for whoever it was going to be. *She looks at the cupboard.* I dare say that we might have one down. You hold it.",
          later: "Those are the good bowls, you will notice. I have chipped two already. Sect Master, it is such a relief.",
        },
      ],
    },
    {
      id: "yunxi_v_bell",
      ask: "Is that a paw-mark on your letter?",
      line: "It is from your kitchens. *She doesn’t trouble to look guilty.* Dou wrote it, who rings your evening bell. I can hear it from here, when the wind is right. He is late, and always by the same amount, and I wished to know why. It is the cat, Sect Master. She sleeps on the rope, and he waits for her to wake up.",
      replies: [
        {
          say: "I’d better have a word with him.",
          back: "You will do no such thing. *The temperature drops a little, purely as information.* There are a hundred and seven families in this valley who put on their rice by that cat. If you make him punctual, we shall all of us eat it raw.",
        },
        {
          say: "You write to my bell-ringer?",
          back: "Since the spring. I put, ‘To whoever rings the bell,’ and I had back four pages, with a drawing of the cat. *She smooths a corner of it flat.* He is nine, and he is wasted on a rope, he wants to be a cook. I had been going to tell you. I was only waiting until he had finished with the dumplings.",
          later: "Dou has sent me his first pie, by courier, all the way from your kitchens. There was a paw-mark in the middle of it. I ate round the paw.",
        },
      ],
    },
    {
      id: "yunxi_v_grudge",
      ask: "What’s the most overpraised thing there is?",
      line: "Forgiveness. *She pours without a tremor.* I must ask you not to repeat that. They come up here for it as though I kept it in a jar. But there are two brothers on the fifty-second who have not spoken for thirty years, and each of them mends the other’s roof when he is out, purely so as to despise the workmanship. I would not touch it for the world.",
      replies: [
        {
          say: "Do you keep any grudges yourself?",
          back: "One. I was nine. A girl called Miao told the whole of the wall that I ran like a duck. *Her cup comes down with a small, distinct click.* She is up on the ninetieth now, under a plum tree. I take her flowers every spring. And I tell her that it was not so.",
          later: "I told Miao about you, when I took up her flowers. I said that you had seen me run, and passed no remark whatever. I do not think that she liked it.",
        },
        {
          say: "And if one of them fell ill?",
          back: "One has. He has had a cough since the winter. And his brother has begun to turn up here, on Thursdays, to ask me about coughs in general. I told him that soup was the thing, and that it need not be kind. He is taking some round. He means to put in far too much pepper.",
          later: "The brothers on the fifty-second have spoken! One of them shouted ‘TOO MUCH PEPPER’ through the door. I was so happy that I had to go and lie down.",
        },
      ],
    },
    {
      id: "yunxi_v_we",
      ask: "What have you noticed about me?",
      line: "*She doesn’t need to think.* When a thing has gone well, you say ‘we’. ‘We held the pass.’ ‘We had a good harvest.’ And when it has gone badly, you say ‘I’. I noticed it the second time that you came here. I have been listening ever since, Sect Master, for you to slip.",
      replies: [
        {
          say: "Somebody has to carry it.",
          back: "Oh, I have a sentence very like that one. It has a noble ring. I have been using it on myself for a century. *She puts a cake on your saucer; it seems to be a ruling.* Try it the other way about. ‘I held the pass.’ Say it to the cake. I shall look out of the window.",
          later: "‘I grew this lettuce,’ I said to Elder Sister Qing. Not ‘the valley’. I went quite hot. If I am to make you do it, I thought that I had better find out how it feels.",
        },
        {
          say: "That’s only good manners.",
          back: "It is, the first hundred times. *She regards you over the rim.* And then one day something comes out splendidly, and you look about to see who did it, and it does not cross your mind to look there. I am not scolding you. I am only telling you where I look.",
        },
      ],
    },
    {
      id: "yunxi_v_ran",
      ask: "Did you ever want to run away from here?",
      line: "I did run away. I was fifty-three. *She tells it to the lid of the pot.* It was a wet Thursday, and nothing whatever had happened. I packed a bag, and I went down the stair in the dark, and I got as far as the thorn tree. I had a hairbrush with me, Sect Master, and a cheese.",
      replies: [
        {
          say: "What stopped you?",
          back: "I should like to say that it was duty. It was a man with toothache. He came down the lane at first light, looking for me, holding his face, and he said, ‘Oh, good, you’re up.’ *Her shoulders have begun to shake.* And so I was. I never told him. He had the most beautiful teeth after that. I saw to it personally.",
        },
        {
          say: "What became of the cheese?",
          back: "I ate it on the way back up. I was weeping bitterly, and it was a really excellent cheese. *She shakes her head.* I have read a great deal about sacrifice, and not one of those authors mentions that one can be having quite a nice cheese at the time.",
          later: "I had some of that same cheese last night, Sect Master, the one from my flight. I sat down to it, on purpose, with a napkin. It was not half so good without the weeping.",
        },
      ],
    },
    {
      id: "yunxi_v_bag",
      after: "yunxi_v_ran",
      ask: "And what happened to the bag?",
      line: "It is under the bed. *Her ears have begun to colour.* It is packed. I put in a new cheese at every new moon. You must not look like that, I am not going anywhere. It is only that I found I could not stay with nothing packed. As long as there is a bag under the bed, you see, I am here on purpose.",
      replies: [
        {
          say: "Is there room in it for two?",
          back: "I measured. You would have to give up your second-best boots. *She hears what she has just told you. She picks up the teapot, finds nothing to do with it, and puts it down.* I was measuring for something else. I was measuring the bag.",
          later: "I have had to buy a larger bag. It was on account of the cheese. I merely mention that it would now take two hairbrushes.",
        },
        {
          say: "What kind of cheese is it?",
          back: "Is that your question? *She stares at you; and then she laughs, with her head back, right down to the tea tray.* A blue one. It is frightful. Elder Sister Qing believes that something has died in the wall, she has had the boards up twice. Oh, I am so glad that it was you I told.",
        },
      ],
    },
    {
      id: "yunxi_v_plover",
      ask: "What does the valley keep from you?",
      line: "The still. *Her voice drops with real delight.* It is on the sixty-first, behind the bean rows. They make a spirit out of pears that would take the varnish off a boat. Whenever I start down the stair a boy whistles, like a plover, and by the time that I arrive there are forty people weeding. I have never seen such weeding.",
      replies: [
        {
          say: "How long have you known?",
          back: "For ninety-one years. I came round by the back way once, quite by accident, and there were six of them in the path with a barrel. We all admired the view. *She sips.* Since then I cough at every corner. They have sent me a healer, twice, about the cough.",
          later: "The plover has a cold. He could not whistle, and so he ran on ahead of me, shouting ‘PLOVER!’ I did not know where to look, Sect Master. I looked at a plover.",
        },
        {
          say: "Have you ever tasted it?",
          back: "I am the Guardian of Azure Mist. *She gets up, takes the jar marked ‘Lamp oil’ from behind the scriptures, and sets it in front of you with two very small cups.* It comes at midwinter. Nobody knows who leaves it. I did try some in the lamp, to be fair to everybody. We never found the lamp.",
        },
      ],
    },
    {
      id: "yunxi_v_rhyme",
      ask: "What do the terrace children say about me?",
      line: "There is a skipping rhyme. I have tried to have it stopped. *She glances at the door, and then, very fast, under her breath:* ‘Cloudpeak’s master, black as soot, climbed our hill with one wet foot. What did he come for? A cup of tea. How many cups? One, two, three...’ The record is a hundred and six. It is wildly inaccurate. You have never had more than five.",
      replies: [
        {
          say: "Is there a second verse?",
          back: "There is not. *There is. It’s all over her face.* It concerns how long you stayed, Sect Master, and they count that as well. I have asked for it not to be skipped within sight of the pavilion. I can hear it perfectly well from the spring.",
          later: "They have got to a hundred and forty on your rhyme. I went out to complain of the noise, and somebody gave me an end of the rope to turn.",
        },
        {
          say: "Show me how it goes.",
          back: "I am a hundred and twenty years old. *She rises, and looks up and down the stair, and gathers up her hem in one hand.* We shall use my sash. You will turn, and the pillar can take the other end. And if you should count one single number aloud, I will have you walked out to the line.",
        },
      ],
    },
    {
      id: "yunxi_v_drains",
      night: true,
      ask: "Why have you moved the bed?",
      line: "It was the drains. *It isn’t a good lie, and she lets it lie there.* At this season the moon comes in at the round window about the third bell, {name}, and goes along the wall. Where the bed stood before, it missed you by two feet. I had the carpenter up to shift it. I told him drains, as well.",
      replies: [
        {
          say: "You lie there and look at me?",
          back: "For a quarter of an hour. Then it gets as far as the wardrobe, and I go back to sleep. *Her chin is up, and her ears are on fire.* You frown until it reaches your mouth, and then you stop. I have wondered if it tickles.",
          later: "It was cloudy, {name}. I was awake at the third bell, and there was nothing to be seen at all, and I am afraid that I had to go by touch.",
        },
        {
          say: "Come and see how the drains are.",
          back: "At this hour? *She has taken out the first pin already.* I ought to warn you that the carpenter was not at all happy with them. He thinks that they may have to be looked at every night, until the moon changes.",
        },
      ],
    },
  ],
  favours: [
    {
      id: "yunxi_vf_hat",
      title: "A hat for the road",
      glyph: "笠",
      ask: "What are you measuring on that map?",
      asked: "“Nothing,” says Yun Xi, and moves her finger and thumb. There’s a teacup standing on the place. She takes it off. “It is called Three Forks. It is a crossroads, with a pump. I do not suppose that anybody has ever thought about it twice. But there is a signpost, Sect Master, and I am told that one of the arms on it says, ‘Azure Mist, two days’.”\n\nShe says it over again to herself, like the name of some great city. “I have never been anywhere that was two days from me. I know exactly how far off everything else is. I should like to go and see how far away I am.” She straightens a sleeve. “One would need a pack. And a hat with something to let down in front. They know my face on that road, you see, and they would only kneel in it.”",
      answers: [
        {
          label: "“Go by yourself. I’ll mind the valley.”",
          tone: "righteous",
          reply: "“You?” She looks at her cushion, and at the kettle, and at the stair going down. “There are petitions. There is a man who comes on Wednesdays about his gate.” “I’ll tell him that it’s a good gate.” You can watch a hundred years of reasons arrive, and find somebody in the chair. “He must not be given the blue ink,” she says faintly. She has started to write you a list. She gets as far as *One*, and then she sits and smiles at it.",
        },
        {
          label: "“Take me along. I’ll carry the lunch.”",
          tone: "neutral",
          reply: "“It would be a very dull road,” she says quickly, so that you can get out of it if you like. “There is nothing there. It is a post.” “I’ve seen your valley,” you say. “I haven’t seen the post.” She thinks about that: two people, walking along, and nobody at the end of it who needs anything. “I shall carry my own pack,” says Yun Xi. “I have watched people do it all my life. They come up the stair so pleased with themselves when they take it off.”",
        },
        {
          label: "“Go under a wicked name.”",
          tone: "demon",
          reply: "“I could not possibly,” she says, and draws her cushion closer. “How wicked?” You offer her one or two. She tries them under her breath. She turns down the Widow Thunder, because of the widow, and the Fang of the West on account of the fang. “Somebody who has been asked to leave places,” says the Saintess of Azure Mist slowly. “Who owes money.” In the end she has it, and tells you in a whisper. It’s Black Plum Ru. “She spits,” says Yun Xi.",
        },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 12, use: "The brim: to keep off rain, and curtseys" },
        { kind: "resource", key: "bat_leather", qty: 4, use: "Pack straps. Bats know how to hang on" },
        { kind: "resource", key: "fog_hare_fur", qty: 6, use: "Heels. She’ll blister, and not say so" },
      ],
      bring: "Put the hat on her",
      made: [
        "She goes at dawn, by the kitchen, so as not to be waved to. It’s all pale blue and grey: short sleeves, her wrists bound, a bedroll, one sword on her back and one at her hip, and the great straw hat with its white veil pushed aside so that she can see what she’s doing wrong with the straps. “How do I look?” You say, like somebody passing through. She’s so happy with that that she forgets to say goodbye.\n\nYou do five days on her cushion. You give the man the blue ink. On the fifth evening there’s a step on the stair, a slow one, with a limp. “I sat under it,” says Yun Xi, before she has got the pack off. “And a carter stopped, and asked me the way to Azure Mist. I pointed, Sect Master. I put out my arm. He said, ‘Is it far?’ And I said, ‘Two days.’”",
        "She meets you at the line in pale blue and grey, short in the sleeve and bound at the wrists, with a bedroll, two swords, and the great straw hat with its white veil blowing out behind her. “I have packed for all weathers,” she says. She has. You can hear it clanking.\n\nIt takes you three days, because she stops to read the milestones. Nobody kneels. A carter tells her to mind her back. And at Three Forks there’s a pump, and a dog asleep, and there’s the post. The man who painted it must have been told by somebody with a cold. *Azure Moss*, it says. *Two days.* “Moss,” says Yun Xi. She puts back her veil and lays her hand flat on the wood. “I have been so careful of it. And from here it is Moss!” You’ve got a brush with you. She won’t let you touch it.",
        "Black Plum Ru leaves at dusk, as such people do. She’s in pale blue, there wasn’t any black; but her wrists are bound for trouble, she has two swords, and the great straw hat is pulled down so low that she walks into the thorn tree.\n\nAt the tea stall by Three Forks she puts a boot up on the bench. “Come from Azure Mist,” she growls. “Had to leave.” They make room for her at once. Is it true about the Guardian? Is she really nine feet tall? “She snores,” says Black Plum Ru, with relish. “She reads trash. She cheats at tiles.” There’s an awful hush. Then an old carter gets up, trembling, and says that he won’t hear one word against the Fairy, and would the lady care to step outside. The veil turns slowly round to you. Under the edge of it, her chin’s wobbling. She buys him a drink.",
      ],
      thanks: [
        {
          label: "“So how far away are you?”",
          tone: "righteous",
          reply: "“Two days,” says Yun Xi. She has the hat in her lap, and is turning it round by the brim. “I had always supposed that if I went out of hearing, it would stop. I stood by that pump and listened for it to stop. There was a dog, scratching.” She holds out a foot, so that you can pull at the boot. It comes off, and a good deal of road falls out of it on to the pavilion floor. She won’t have it swept.",
        },
        {
          label: "Hang the hat up by the door.",
          tone: "neutral",
          reply: "There’s a row of pegs there for the petitioners. In a hundred years nothing of hers has ever been on one. She looks at it from the cushion, and gets up, and tips it forward; and sits down, and gets up again, and tips it back. By the end of the week Elder Sister Qing has dusted it twice. And a very small boy has been caught wearing it, stumping up and down the passage with a bath mat on his back, telling everyone he’s from somewhere else.",
        },
        {
          label: "“What do the other arms say?”",
          tone: "demon",
          reply: "She had been hoping that you’d ask. The map’s under her cushion; she’s been sitting on it. “There are three,” says Yun Xi, smoothing it flat. “One is me. One has been rubbed out. And the third says, ‘Willow Ferry, four days’.” Her finger has started along the road already. It gets to the ferry, and to the edge of the paper, and goes on a little way across the table, all by itself. She looks at it. “I should have to see about socks,” she says.",
        },
      ],
      look: "travel",
    },
    {
      id: "yunxi_vf_yoke",
      title: "Elder Sister Qing’s yoke",
      glyph: "擔",
      ask: "What has that yoke ever done to you?",
      asked: "“Listen to it,” says Yun Xi. Something’s going down the stair outside with a creak at every step, like an old gate out for a walk. That’s Elder Sister Qing, with the buckets. She has fetched the spring water twice a day since she was nineteen, on a yoke that was her grandmother’s. “It is cracked, and it pinches. She has a place on her left shoulder which she believes that I do not know about.”\n\n“I have offered her a new one. I have offered nine times. She says, ‘There’s nothing wrong with this one,’ and she looks at me as if I had suggested a new grandmother.” She waits with her eyes shut until the creak has gone round the bend. “I once talked an army into going home, Sect Master. I cannot get that woman to put down a stick.”",
      answers: [
        {
          label: "“Build the new one round the old.”",
          tone: "righteous",
          reply: "She opens her eyes. “New wood outside,” you say, “and the old piece down the middle. It’d still be her grandmother’s.” “It would still be wrong in all the same places,” says Yun Xi; and then, slowly, “But it would, would it not? She could go on being cross with it.” She’s measuring the air between her hands. “We should have to get it away from her for a night. She sleeps with one eye open. I believe that it is the left.”",
        },
        {
          label: "“Swap it while she’s asleep.”",
          tone: "neutral",
          reply: "“She would know at the first step.” “She’d know,” you say. “Would she mention it?” You watch that go in. A great deal in this valley has been managed for years, and managed beautifully, by Elder Sister Qing’s not mentioning it. “Then it will have to creak,” says Yun Xi. “Just as it does now. If it did not creak, she would be obliged to notice.” She bends her head towards the stair, like a musician. “It is two notes. The second one is lower.”",
        },
        {
          label: "“Order her. You’re the Guardian.”",
          tone: "demon",
          reply: "“I have never given Qing an order in my life,” she says. “She gives them to me. It is how the valley is run.” She takes a sip of tea. She takes another. “I suppose that I could.” A small cold wind goes round the pavilion. “In the white. With the diadem. There would have to be a scroll, and a seal on it.” She looks you up and down, for size. “And you would stand in front of me,” says Yun Xi, “in case she threw the bucket.”",
        },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 8, use: "Light, and smells of clean linen" },
        { kind: "resource", key: "beast_hide", qty: 5, use: "A pad, for the place she won’t mention" },
        { kind: "resource", key: "pine_resin", qty: 4, use: "To put the creak back in" },
      ],
      bring: "Make the yoke",
      made: [
        "You do it on the pavilion floor by one lamp. The old wood is as black as tea, and there are two dips in it, where three women’s necks have been. You lay it down the middle, and close the camphor over it like a pair of hands.\n\nAt dawn Elder Sister Qing takes it off its nail, and stops. She smells it. She puts it across her shoulders with both buckets full, and goes down one step, and comes up one, and nobody in the pavilion breathes. “Somebody’s been messing with this,” says Qing. “Is it worse?” asks Yun Xi, in a very small voice. Qing considers it from every side. “It’s heavier,” she says. It’s half the weight. She goes off down the stair with her back as straight as a girl’s.",
        "The creak takes longest. You’ve got resin in the joint, and you walk it up and down the pavilion in your socks, with two empty buckets, while Yun Xi lies with her ear to the boards. “Lower. No, that is a duck. Lower. There.” It’s on its nail by the fourth bell.\n\nAt dawn it goes down the stair. Creak, creak. It doesn’t slow. The two of you look at one another. Then, just past the bend, it stops. You hear the buckets set down. For quite some time you don’t hear anything at all; and then, creak, creak, on it goes to the spring. Not a word is said at breakfast. But there’s an egg on Yun Xi’s rice, and an egg on yours, and Elder Sister Qing tells the wall that her shoulder’s been a lot better lately, it must be the weather.",
        "She does it in the white, with the diadem, and the mist drawn up behind her like a curtain. “Elder Sister Qing,” says the Guardian of Azure Mist, in a voice that would stop a flood. “You will set down that yoke.” Elder Sister Qing looks at her. The wind drops. The wind would like to be excused.\n\n“It has carried water for three lifetimes,” you read out, “and is hereby retired, with honours, to a peg.” There’s a pension for it, in oil. Qing hears about the pension with her mouth folded. “And what’s that?” she says, of the camphor one. “That is its granddaughter,” says Yun Xi. It’s very quiet. Qing gets it on to her shoulder, and shifts it, and turns half away from you both to look at the view. “She’s got a lot to learn,” she says gruffly.",
      ],
      thanks: [
        {
          label: "“She’ll never thank you, you know.”",
          tone: "righteous",
          reply: "“Good heavens, I hope not. I should not know where to look.” She has her head on one side, listening down the stair. The buckets are going away quite lightly, step, and step, and then at the corner a sort of hop. You’ve never heard Elder Sister Qing hop. “She did that every morning, when she was nineteen,” says Yun Xi. “I had forgotten. I thought that they had changed the corner.”",
        },
        {
          label: "“And what about your shoulders?”",
          tone: "neutral",
          reply: "“Mine? There is nothing wrong with...” She hears it, and shuts her mouth. Then she turns round on her cushion with great dignity, and gives you her back, and lifts her hair out of the way. “On the left,” says Yun Xi. “A little lower. There is a place that I had believed you did not know about.” You find it. She doesn’t say anything for a long while. When she does it’s two notes, and the second one is lower.",
        },
        {
          label: "“Next, her boots.”",
          tone: "demon",
          reply: "“No,” says Yun Xi. “No! I have used up all my courage. You did not see her eyes.” But she has pulled a sheet of paper towards her. She writes *boots*, and glances at the door, and underlines it. “She has had that pair since the flood. The left one lets in water, and she says that it is letting it out.” You lean over and add *fur inside*. Then you both hear it: outside the door, two buckets have stopped. The Guardian of Azure Mist puts the paper in her mouth, and eats it.",
        },
      ],
    },
    {
      id: "yunxi_vf_stroke",
      title: "A stroke too few",
      glyph: "家",
      ask: "Why are you scowling at the old stone?",
      asked: "“It is the word for ‘home’,” says Yun Xi. An inspector has been up from the Inkstone Academy to read the school’s papers, and he has marked it wrong in every one. “It has a stroke too few. They all write it so. I write it so. We had it from the stone, Sect Master, it is how we learn.” She’s got it on her palm in ink. “I suppose that the man who cut it was tired. And nobody has liked to say.”\n\nShe rubs at it with her thumb. “We have been losing marks for it in every examination in the Nine Provinces. There was a boy who might have been a judge.” The ink won’t come off. “And yet one could always tell,” she says. “A letter came from far away, and that word had its stroke missing, and I knew that it was one of ours.”",
      answers: [
        {
          label: "“Leave it. Cut a note beside it.”",
          tone: "righteous",
          reply: "“A note?” “So that they’ll know both. One for the examiner, and one for letters.” She looks at you for some time. “There is only the one blank corner,” she says. “It is low down, where the little ones sit. It would have to be short.” She starts to count out the words on her fingers, and runs out, and borrows yours. “‘In the world, thus’,” she tries. “‘Here, thus.’ No. It sounds like a tax.” She goes off to look for a smaller brush.",
        },
        {
          label: "“It’s one stroke. Put it in.”",
          tone: "neutral",
          reply: "“I?” She puts the hand behind her. “It is the saint’s own stone. People touch it for rain.” “And who’s its Guardian?” She looks round for somebody else. It would be as long as a grain of rice. She has turned back armies with less trouble. She picks up a chopstick and tries it out on the edge of the table: *tick*. “I should have to do it at night,” says Yun Xi. “I could not look at it by day, and be the person who had done it.”",
        },
        {
          label: "“The Academy’s wrong. Tell them so.”",
          tone: "demon",
          reply: "“They are the Inkstone Academy.” “How old’s their dictionary?” It’s six hundred years old; she had it by heart when she was ten. “And how old’s your stone?” There’s a pause. “Oh,” says the Fairy of Azure Mist. A small cold breeze goes round, turning over the papers. “Then it is they who have a stroke too many.” She draws a clean sheet towards her, and smiles at it. “I believe that we should send them a copy. In stone, Sect Master. So that it is not mislaid.”",
        },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 5, use: "Chisels. Small ones, for a small word" },
        { kind: "resource", key: "galena", qty: 3, use: "To mark it out, in case she loses her nerve" },
      ],
      bring: "Take the chisels down",
      made: [
        "The corner’s at just the right height if you’re six. She marks it out in grey, and rubs it out, and marks it again; then she lies down on her side in the grass, in the white, to get at it. *Tick*, goes the chisel. It takes the whole afternoon. The children come, and are allowed to blow away the dust.\n\n*One more stroke, out there*, it says, when she’s done. *Not here.* The schoolmaster reads it, and takes off his hat. A girl with no front teeth puts a wet finger in the old word and goes round it, and then she looks at the new one. “So if I write to you from away,” she says to the Fairy, “I do it wrong. So as you’ll know that it’s me.” “That is it exactly,” says Yun Xi. She’s grey all down one side of her face with stone dust, except for a line or two.",
        "It’s past midnight. You hold the lantern. She sets the chisel to the stone, and takes it away, and sets it back. *Tick.* There. The word’s right, for the first time since the stone was cut, and you both stand back to look at it. It might be anybody’s.\n\nIn the morning the stroke’s gone. Somebody has filled it in with clay, and smoothed it over with a thumb. She picks it out with a hairpin. The next day it’s moss, very neatly fitted. The day after that it’s porridge. So on the fourth night she sits up for them in the reeds with a shawl on; and at the third bell, along the road in his slippers, with a little pot, comes the schoolmaster. He sees her. “I mark them down for it,” he says. He’s almost in tears. “I’ve marked them down for thirty years!” Yun Xi takes the pot from him. She does the corners herself.",
        "You cut it between you, on a slab of valley slate: one word, very large, with a stroke too few. It takes four oxen. A letter goes with it, in her loveliest hand, regretting that the Academy should have been wrong for six hundred years, and hoping that it hasn’t been a worry to them.\n\nFor a month there’s nothing. Then there are five old men in black, who’ve walked, and who get down in front of the stone with lenses and go all round the word on their knees. They whisper. “It is undoubtedly the earlier form,” says the eldest, like a man who’s found a tooth in his soup. So there’s a new edition. You have it open on the pavilion floor, with both your heads over it. *Home*, it says, with a stroke too few; and beneath, quite small: *an extra stroke is sometimes met with in the provinces.* “In the provinces,” breathes Yun Xi. She has to go outside.",
      ],
      thanks: [
        {
          label: "“What became of that boy?”",
          tone: "righteous",
          reply: "“He keeps a ferry,” says Yun Xi. “He is seventy. He told me once that he would have made a very bad judge, since he always liked both of them.” She’s wiping the chisels, one by one, on the hem of a robe that will never be the same. “He ought to know, all the same, that it was the stone.” She takes up her brush. You watch her get as far as that word. She goes round it slowly, as people go round their own house last thing at night, and leaves out the stroke.",
        },
        {
          label: "Write the word on her palm.",
          tone: "neutral",
          reply: "She holds it out flat, and looks the other way, because it tickles. You do the roof, and then the beam, and then what’s under it. You lift the brush. There’s the place where the last stroke would go; she’s waiting for it. “You have left something out, Sect Master,” says Yun Xi. “Have I?” She turns round to look. Then she shuts her fingers over it while it’s still wet. She keeps that hand closed all through supper, and manages an entire fish with the other.",
        },
        {
          label: "“What shall we correct next?”",
          tone: "demon",
          reply: "“There is a wrong date in the Statute of Rivers,” she says at once. She’s been keeping a list. It’s under the cushion, and it goes back to when she was thirty. The harbour almanac has the moon the wrong way round; there’s a hymn with a cow in it that was never meant. “I had thought that one simply bore it,” says the Fairy of Azure Mist, rolling up her sleeves. “Would you pass me the small chisel? And the letter paper. The very thin sort. It means that I am cross.”",
        },
      ],
    },
  ],
  enough: [
    "I have told you everything that I know, and a few things under seal. Let us go and do something, and then I shall have something new to tell.",
    "There. I am quite empty. I feel like a cupboard on cleaning day. Take me out somewhere, would you, and let us put something in it.",
    "No more questions, please. If you ask me one more I shall begin to make things up, and I am told that I do it very badly.",
  ],
  bye: [
    "Go carefully. The eleventh step is not to be trusted.",
    "Goodbye, Sect Master. There, I have said it. You must do the rest.",
    "Take a cake. Take one for the man on your gate, he always looks so thin.",
    "I shall not watch you go down. I shall merely be standing at the rail.",
  ],
};
