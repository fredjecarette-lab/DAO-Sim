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
      id: "yunxi_vs_bees",
      place: { art: "realmplaces/azure_mist_valley_terraces", name: "The ninetieth terrace, at noon" },
      hour: "day",
      find: "She’s standing in the middle of the ninetieth terrace with one arm held out, and from the elbow to the fingertips it’s wearing a thick brown sleeve. The sleeve is humming. “Good afternoon, Sect Master,” says Yun Xi, moving only her lips. “Kindly do not make any large gestures. They are bees. They came over the wall an hour ago, and the queen looked about her for a tree.” Far down the path somebody very old is coming up with a straw hive on his head, stopping at every gate to pass the time of day. “That will be the beekeeper,” she says. “I am trying to deserve it, in the meantime.”",
      answers: [
        {
          label: "Hold out your arm beside hers.",
          tone: "righteous",
          reply: "For a while nothing happens, except that your nose itches. Then one of them walks across from her little finger to yours, and goes back, and tells the others. They’re warm. You hadn’t known that they’d be warm, or weigh so much, like a cat that’s thinking of staying. “There,” she says, very low. “Now we are an orchard.” You stand like that, fingertip to fingertip, until the beekeeper gets to you. He looks from the one to the other. He’s in no hurry. “I’ve only brought the one basket,” he says.",
        },
        {
          label: "“What’s it like, being a tree?”",
          tone: "neutral",
          reply: "“Restful. One is not consulted.” She thinks about it further; she has nothing else to do. A bee goes along her wrist and looks up her sleeve. “I can feel them talking. It comes in through the bone. They have sent two out to inspect a chimney, and I gather that they do not think much of the chimney.” When the old man has shaken them all down into his straw, she stays there with her arm out. “They were only stopping until they found somewhere better,” she says to it. “It is absurd. I had begun to think about leaves.”",
          later: "The beekeeper has sent me up a comb of honey. It says on the label, ‘From the tree.’ I have had it on everything, Sect Master. I had it on a radish.",
        },
        {
          label: "“So you can’t get away. Good.”",
          tone: "demon",
          reply: "“I beg your pardon?” You make yourself comfortable on the wall, and you start with her handwriting. You go on to her eyebrows. You’ve had a good many of these saved up, because she pours tea whenever you begin on one; and there isn’t any tea. “This is not fair,” says Yun Xi between her teeth. “I have my hands full.” Her ears go pink, and then her neck. The bees, who like it warm, move up as far as the shoulder. By the time the old man arrives she can’t look at either of you. “You’ve got ’em lovely and quiet,” he tells you.",
          later: "I have been round to the beekeeper to ask how one goes about attracting a swarm. No reason. It is only that you had not finished.",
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
      id: "yunxi_vs_washing",
      place: { art: "realmplaces/azure_mist_valley_terraces", name: "The drying-lines" },
      hour: "day",
      find: "The wind has had all the washing. It came up the valley at noon and stripped the lines on thirty terraces, and by the time you get there Yun Xi has fetched everything down out of the trees and is giving it back from the top of a wall. Shirts go out over people’s heads. “Whose is this?” “Mine, Fairy!” She shakes out the last thing in the heap, and holds it up to the light. It’s a pair of drawers. They’re scarlet. They have a frill. You could sail a boat with them. “And whose,” says Yun Xi, before she has thought, “are these?” There are sixty people on the drying-ground, and not one of them makes a sound.",
      answers: [
        {
          label: "“Everybody turn round. Count to thirty.”",
          tone: "righteous",
          reply: "It’s a good ruling. Sixty people face the hill and count aloud, and the Fairy counts with them, with both hands over her eyes. At about nineteen you hear quick, light feet. Then you hear some more, and they aren’t the same feet. “Thirty!” cries everybody, and turns. The drawers are where they were, on top of the wall. But they’ve been folded, and there’s a card tucked into the frill. Yun Xi reads it out. *Not mine. Might I have the pattern?* There are four different handwritings on it.",
        },
        {
          label: "“Look at the darning.”",
          tone: "neutral",
          reply: "She turns back the frill. There’s a darn in the seat, in blue thread, small and square and ferocious, with every stitch standing to attention. There is only one person in the valley who darns like that. Sixty pairs of eyes travel to Elder Sister Qing, who has a bucket in each hand and is studying a cloud. “I find that they have no owner,” says Yun Xi, in her petitions voice. “I shall keep them by me, in case somebody is ever cold.” That night there’s a cake outside the pavilion door. It has a frill.",
          later: "Elder Sister Qing went by me this morning with what I can only call a swing. She said nothing. I said nothing. We have never understood each other so well.",
        },
        {
          label: "“They’re mine.”",
          tone: "demon",
          reply: "You hold out your hand. “Yours,” says Yun Xi. “A present,” you say, “from an admirer.” She gives them to you over the heads of the crowd, with both hands and a small bow, as one gives a man back his sword. Then she’s obliged to go behind a sheet. You can see the shape of her through it, bent double, holding on to the pole. You never do find out whose they were. But a scarlet nightcap arrives at your gate on the next rest day, to match; and for a month there’s always one old lady on the stair who winks.",
          later: "They have quite made up their minds about you and the scarlet, Sect Master. The weavers would like to know if you prefer a frill. I said that I would ask.",
        },
      ],
    },
    {
      id: "yunxi_vs_thorn",
      place: { art: "realmplaces/azure_mist_valley_mouth", name: "The Parting Thorn" },
      find: "There’s a young man at the valley mouth with one foot on each side of the line. He’d be about nineteen. He has a basket on his back as big as himself, and he’s looking at the road, and he isn’t moving. “Psst,” says somebody. The Guardian of Azure Mist is sitting on the ground behind the Parting Thorn with her knees drawn up, and a ribbon wound round her hand. “That is Ke, the basket-maker’s youngest,” she whispers. “He is off to be a sailor. I came down at noon to wave to him. I have waved, Sect Master. That was four hours ago. If I come out now he will feel that he has to do something.”",
      answers: [
        {
          label: "Ask him to carry a letter for you.",
          tone: "righteous",
          reply: "You come out on the road as though you’d only just walked up it. Is he going by Cloudpeak? There’s a letter that ought to be there tonight. It’s an old bill for candles; you seal it with great care. Ke looks at it. He looks at his foot. “I could drop it in,” he says. “It’s on the way.” And he’s off, with his chin out, a man with an errand, and he never once turns round. Yun Xi ties his ribbon on for him, since he forgot. “A hundred years,” she says, and blows her nose, “I have been giving them *advice*.”",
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
          reply: "You go past him at a dead run with your coat flying. He’s nineteen: he’s over the line and after you before he has had time to think. He wins, too, basket and all, and hangs round the milestone whooping. Then he looks back. It’s only eighty paces. There’s the smoke, and the thorn, and a woman in white who’s forgotten that she was hiding. “I won!” he yells. “I SAW!” calls the Fairy, and puts her fingers to her throat, to find out where that came from. Ke hitches up his basket. “Best of three?” he says to you, and turns the other way, and runs.",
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
          reply: "She gives you a look of pure betrayal. Then she bends down over the ducks again; you can see her doing them on her fingers, behind her sleeve. When the bell goes she comes out last, rather pale. You’ve got her a hot bun, because one of the mothers told you that was what one did. She can’t eat it. She holds it. At sunset they read out the names from the bottom up, and hers is fourth from the top. “Fourth,” says Yun Xi. “Did you hear? Out of *fourteen*. The girl behind me is extremely good at fractions, Sect Master.” The bun goes in two bites.",
          later: "Ask me about ducks. Any number of ducks. Go on, Sect Master, I have been keeping it up.",
        },
        {
          label: "Hold up three fingers.",
          tone: "neutral",
          reply: "“OUT,” says the schoolmaster, who has eyes in the back of his head. He means both of you. So you stand side by side with your faces to the cliff, you and the Guardian of the valley, while thirteen children enjoy it more than anything that has ever happened to them. “I was never sent out before,” she whispers. “What does one *do*?” You show her how to pull a face at a rock. He lets her in again for the essay. When her paper comes back there’s a line in red at the foot of it. *Arithmetic: assisted.*",
          later: "I told one of the mothers that I had been sent out of class. So had she, by the same man’s father. There are nine of us, Sect Master. We are going to have a supper.",
        },
        {
          label: "Have a quiet word with the schoolmaster.",
          tone: "demon",
          reply: "You mention your sword. You mention a new roof for the school. He hears you out, a small man with chalk in his eyebrows. “If she passes, she’ll know that it was her that did it,” he says. “And if she doesn’t, she’ll know that too. Which was it you wanted to buy?” Then he gives you a cushion and a paper of your own. The ducks are harder than you’d think. When the marks go up on the stone Yun Xi is fourth, and you’re ninth. “*Hasty,*” she reads over your shoulder, enchanted. “*Shows promise.* But he never gives anybody ‘promise’!”",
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
          later: "I could not wait for you. I followed it! I took a lantern, and I trod in a pond, and I know where my mist goes. Do ask me. I am bursting with it.",
        },
        {
          say: "Everybody needs one secret.",
          back: "Yes. I told myself so. I lay there being wise about it for an entire month. *Her fingers drum upon her cup.* It is only that I am very fond of onions, Sect Master. It might at least have *asked*.",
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
      ask: "Is there anything you’re truly bad at?",
      line: "Leaving. *She has clearly given it some thought.* I have never learned how one gets out of a room. Everybody stands up, and there is the business of the shawls, and somebody’s aunt begins a story. So I turn into mist and go home to bed. They look round, and there is an empty chair. They think it terribly holy.",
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
      ask: "What are you proudest of, here?",
      line: "The benches. *She sees your face, and it delights her.* Nobody climbs a hundred and eight terraces without wanting to sit down, and nobody will admit to it. So I had nine little shrines put up along the stair, each with a good broad step. People stop at them to pray for quite ten minutes together. They always say how much better they feel.",
      replies: [
        {
          say: "Whose shrines are they?",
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
      id: "yunxi_v_knees",
      after: "yunxi_v_shrines",
      ask: "Do the prayers at your benches ever work?",
      line: "That is the difficulty. At the fourth one, they do. *She looks a little hunted.* It is on the bend, where there is a nice breeze. First somebody’s cow got better. Then it was somebody’s back. And now there is an Immortal, Sect Master. He has a name, and a feast day, and they have asked if I will lead the procession.",
      replies: [
        {
          say: "What’s he the Immortal of?",
          back: "Knees. *She takes a steadying breath.* ‘Old Bo of the Fourth Bend, who makes the way shorter.’ They have a holy relic. It is his walking stick. I know that it is not his walking stick, because I left it there.",
          later: "I led the procession for Old Bo of the Fourth Bend. We sat down for the whole of it. I have attended a great many rites, and I was never so moved.",
        },
        {
          say: "Well, somebody’s listening.",
          back: "*She says nothing for a time.* I do hear them, you know. The mist lies just across that bend. ‘Please let it be the other ear.’ ‘Please let her write to me.’ I cannot do much about ears. But I did know where the daughter lived, that time, and I had paper.",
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
      ask: "Whom would you steal from my mountain?",
      line: "The boy who rings your evening bell. *She doesn’t hesitate for a moment.* I can hear it from here when the wind is right. He is late, Sect Master, and always by the same amount, and I wished to know why. It is the kitchen cat. She sleeps on the rope, and he waits for her to wake up.",
      replies: [
        {
          say: "I’d better have a word with him.",
          back: "You will do no such thing. *The temperature drops a little, purely as information.* There are a hundred and seven families in this valley who put on their rice by that cat. If you make him punctual, we shall all of us eat it raw.",
        },
        {
          say: "How did you find that out?",
          back: "I asked. I wrote, ‘To whoever rings the bell.’ I had back four pages, and a drawing of the cat. He is called Dou, and he is wasted on you, he wants to be a cook. *She tucks something further up her sleeve.* We have been corresponding since the spring. I have not told your steward.",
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
          back: "One has. He has had a cough since the winter. And his brother has begun to turn up here, on Thursdays, to ask me about coughs *in general*. I told him that soup was the thing, and that it need not be kind. He is taking some round. He means to put in far too much pepper.",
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
          back: "I measured. You would have to give up your second-best boots. *She hears what she has just told you. She picks up the teapot, finds nothing to do with it, and puts it down.* I was measuring for something else. I was measuring the *bag*.",
          later: "I have had to buy a larger bag. It was on account of the cheese. I merely mention that it would now take two hairbrushes.",
        },
        {
          say: "What kind of cheese is it?",
          back: "Is that your question? *She stares at you; and then she laughs, with her head back, right down to the tea tray.* A blue one. It is frightful. Elder Sister Qing believes that something has died in the wall, she has had the boards up twice. Oh, I am so glad that it was you I told.",
        },
      ],
    },
    {
      id: "yunxi_v_sleeve",
      ask: "What have you got in that sleeve?",
      line: "This one? *She looks in, with interest.* A handkerchief. A snail shell. Half a bun, I had been wondering where that was. A petition about a gate. And a tooth. Please do not touch the tooth, Sect Master, it is in dispute.",
      replies: [
        {
          say: "Whose tooth is it?",
          back: "That is what I am to decide. It is a pair of twins. There was a scuffle, and when the dust had settled there was one tooth, and each of them had a gap. They have both sworn oaths. I am to keep it safe, and on Saturdays I must show it to them, so that they can see I have not been favouring anybody.",
          later: "The matter of the tooth is settled. It fits neither of the twins. There was a third child, Sect Master, who had sat there for a month and said nothing, with his hand over his mouth.",
        },
        {
          say: "And in the other one?",
          back: "Nothing. I keep that one empty. *She holds it out to show you: a long fall of white silk, with not a crumb in it.* One ought to have somewhere to put a hand, in case a person should turn up with a cold one. *She waits.* It is not a very subtle sleeve.",
          later: "I found a chestnut in my empty sleeve, after you had gone. Was that you? It was still warm. I have not eaten it. I have it here.",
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
          back: "I am a hundred and twenty years old. *She rises, and shuts both the doors, and gathers up her hem in one hand.* We shall use my sash. You will turn, and the pillar can take the other end. And if you should count one single number aloud, I will have you walked out to the line.",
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
      ask: "What did you ask that pedlar, just now?",
      asked: "“The price of a hat,” says Yun Xi. She looks round for somewhere to put her hands. “He goes through a place called Three Forks. It is a crossroads, with a pump. I do not suppose that anybody has ever thought about it twice. But there is a signpost, Sect Master, and he tells me that one of the arms on it says, *Azure Mist, two days*.”\n\nShe says it over again to herself, like the name of some great city. “I have never been anywhere that was two days from me. I know exactly how far off everything else is. I should like to go and see how far away I am.” She straightens a sleeve. “One would need a pack. And a hat with something to let down in front. They know my face on that road, you see, and they would only kneel in it.”",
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
          reply: "“I could not possibly,” she says, and draws her cushion closer. “How wicked?” You offer her one or two. She tries them under her breath. She turns down the Widow Thunder, because of the widow, and the Fang of the West on account of the fang. “Somebody who has been asked to leave places,” says the Saintess of Azure Mist slowly. “Who owes money.” In the end she has it, and tells you in a whisper. It’s Black Plum Ru. “She *spits*,” says Yun Xi.",
        },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 12, use: "The brim: to keep off rain, and curtseys" },
        { kind: "resource", key: "bat_leather", qty: 4, use: "Pack straps. Bats know how to hang on" },
        { kind: "resource", key: "fog_hare_fur", qty: 6, use: "Heels. She’ll blister, and not say so" },
      ],
      bring: "Put the hat on her",
      made: [
        "She goes at dawn, by the kitchen, so as not to be waved to. It’s all pale blue and grey: short sleeves, her wrists bound, a bedroll, one sword on her back and one at her hip, and the great straw hat with its white veil pushed aside so that she can see what she’s doing wrong with the straps. “How do I look?” You say, like somebody passing through. She’s so happy with that that she forgets to say goodbye.\n\nYou do five days on her cushion. You give the man the blue ink. On the fifth evening there’s a step on the stair, a slow one, with a limp. “I sat under it,” says Yun Xi, before she has got the pack off. “And a carter stopped, and asked me the way to Azure Mist. I *pointed*, Sect Master. I put out my arm. He said, ‘Is it far?’ And I said, ‘Two days.’”",
        "She meets you at the line in pale blue and grey, short in the sleeve and bound at the wrists, with a bedroll, two swords, and the great straw hat with its white veil blowing out behind her. “I have packed for all weathers,” she says. She has. You can hear it clanking.\n\nIt takes you three days, because she stops to read the milestones. Nobody kneels. A carter tells her to mind her back. And at Three Forks there’s a pump, and a dog asleep, and there’s the post. The man who painted it had left out a stroke. *Azure Moss*, it says. *Two days.* “Moss,” says Yun Xi. She puts back her veil and lays her hand flat on the wood. “I have been so careful of it. And from here it is *moss*!” You’ve got a brush with you. She won’t let you touch it.",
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
          reply: "She had been hoping that you’d ask. The map’s under her cushion; she’s been sitting on it. “There are three,” says Yun Xi, smoothing it flat. “One is me. One has been rubbed out. And the third says, *Willow Ferry, four days*.” Her finger has started along the road already. It gets to the ferry, and to the edge of the paper, and goes on a little way across the table, all by itself. She looks at it. “I should have to see about socks,” she says.",
        },
      ],
      look: "travel",
    },
    {
      id: "yunxi_vf_yoke",
      title: "Elder Sister Qing’s yoke",
      glyph: "擔",
      ask: "What has that yoke ever done to you?",
      asked: "“Listen to it,” says Yun Xi. Something’s going down the stair outside with a creak at every step, like an old gate out for a walk. That’s Elder Sister Qing, with the buckets. She has fetched the spring water twice a day since she was nineteen, on a yoke that was her grandmother’s. “It is cracked, and it pinches. She has a place on her left shoulder which she believes that I do not know about.”\n\n“I have offered her a new one. I have offered nine times. She says, ‘There’s nothing wrong with this one,’ and she looks at me as if I had suggested a new grandmother.” She waits with her eyes shut until the creak has gone round the bend. “I once talked an army into going home, Sect Master. I cannot get that woman to put down a *stick*.”",
      answers: [
        {
          label: "“Build the new one round the old.”",
          tone: "righteous",
          reply: "She opens her eyes. “New wood outside,” you say, “and the old piece down the middle. It’d still be her grandmother’s.” “It would still be wrong in all the same places,” says Yun Xi; and then, slowly, “But it *would*, would it not? She could go on being cross with it.” She’s measuring the air between her hands. “We should have to get it away from her for a night. She sleeps with one eye open. I believe that it is the left.”",
        },
        {
          label: "“Swap it while she’s asleep.”",
          tone: "neutral",
          reply: "“She would know at the first step.” “She’d know,” you say. “Would she mention it?” You watch that go in. A great deal in this valley has been managed for years, and managed beautifully, by Elder Sister Qing’s not mentioning it. “Then it will have to creak,” says Yun Xi. “Just as it does now. If it did not creak, she would be *obliged* to notice.” She bends her head towards the stair, like a musician. “It is two notes. The second one is lower.”",
        },
        {
          label: "“Order her. You’re the Guardian.”",
          tone: "demon",
          reply: "“I have never given Qing an order in my life,” she says. “She gives them to me. It is how the valley is run.” She takes a sip of tea. She takes another. “I suppose that I *could*.” A small cold wind goes round the pavilion. “In the white. With the diadem. There would have to be a scroll, and a seal on it.” She looks you up and down, for size. “And you would stand in front of me,” says Yun Xi, “in case she threw the bucket.”",
        },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 8, use: "Light, and smells of clean linen" },
        { kind: "resource", key: "beast_hide", qty: 5, use: "A pad, for the place she won’t mention" },
        { kind: "resource", key: "pine_resin", qty: 4, use: "To put the creak back in" },
      ],
      bring: "Make the yoke",
      made: [
        "You do it on the pavilion floor by one lamp. The old wood is as black as tea, and there are two dips in it, where three women’s necks have been. You lay it down the middle, and close the camphor over it like a pair of hands.\n\nAt dawn Elder Sister Qing takes it off its nail, and stops. She smells it. She puts it across her shoulders with both buckets full, and goes down one step, and comes up one, and nobody in the pavilion breathes. “Somebody’s been messing with this,” says Qing. “Is it worse?” asks Yun Xi, in a very small voice. Qing considers it from every side. “It’s *heavier*,” she says. It’s half the weight. She goes off down the stair with her back as straight as a girl’s.",
        "The creak takes longest. You’ve got resin in the joint, and you walk it up and down the pavilion in your socks, with two empty buckets, while Yun Xi lies with her ear to the boards. “Lower. No, that is a duck. Lower. *There*.” It’s on its nail by the fourth bell.\n\nAt dawn it goes down the stair. Creak, creak. It doesn’t slow. The two of you look at one another. Then, just past the bend, it stops. You hear the buckets set down. For quite some time you don’t hear anything at all; and then, creak, creak, on it goes to the spring. Not a word is said at breakfast. But there’s an egg on Yun Xi’s rice, and an egg on yours, and Elder Sister Qing tells the wall that her shoulder’s been a lot better lately, it must be the weather.",
        "She does it in the white, with the diadem, and the mist drawn up behind her like a curtain. “Elder Sister Qing,” says the Guardian of Azure Mist, in a voice that would stop a flood. “You will set down that yoke.” Elder Sister Qing looks at her. The wind drops. The wind would like to be excused.\n\n“It has carried water for three lifetimes,” you read out, “and is hereby retired, with honours, to a peg.” There’s a pension for it, in oil. Qing hears about the pension with her mouth folded. “And what’s *that*?” she says, of the camphor one. “That is its granddaughter,” says Yun Xi. It’s very quiet. Qing gets it on to her shoulder, and shifts it, and turns half away from you both to look at the view. “She’s got a lot to learn,” she says gruffly.",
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
          reply: "“No,” says Yun Xi. “No! I have used up all my courage. You did not see her *eyes*.” But she has pulled a sheet of paper towards her. She writes *boots*, and glances at the door, and underlines it. “She has had that pair since the flood. The left one lets in water, and she says that it is letting it out.” You lean over and add *fur inside*. Then you both hear it: outside the door, two buckets have stopped. The Guardian of Azure Mist puts the paper in her mouth, and eats it.",
        },
      ],
    },
    {
      id: "yunxi_vf_swing",
      title: "Two ropes and a plank",
      glyph: "鞦",
      ask: "What is it you keep seeing in that tree?",
      asked: "“It is the branch,” says Yun Xi. There’s an old plum behind the pavilion that leans out over the top wall; past that there’s only air, and then the whole of the valley. One branch goes out quite level, about as thick as your waist. She’s looking at it as other people look in at a jeweller’s window.\n\n“I have been watching it for sixty years. At first it was too thin. And then it was very nearly right, and I had a great many meetings.” She lowers her voice. “It would bear somebody now. If there were two ropes, and some sort of a seat.” She has gone pink as far as the collar. “Every child in this valley has one, Sect Master. I have *blessed* them. One stands there and says a few words, and it never occurs to anybody to ask if one would like a go.”",
      answers: [
        {
          label: "“Facing the valley. Let them see you.”",
          tone: "righteous",
          reply: "“They would think that I had gone mad.” “They’d think that you were on a swing.” She looks down at it all, the smoke and the pools and the washing. They’ve looked up at that rail every morning of their lives, and there has always been somebody at it, standing very straight. “I would have to wave,” says Yun Xi. “Can one wave? Or does one need both hands?” She doesn’t know. She looks at the branch again; plainly it has got to be found out.",
        },
        {
          label: "“Behind the wall, where nobody’ll look.”",
          tone: "neutral",
          reply: "“With the gate shut,” she agrees, much relieved. “And at night.” She paces it out. Hung on the near side it’d be hidden from the stair, and from the kitchens, and from Qing. One would have a view of the wall. She looks at the wall. “It is a perfectly decent wall,” says Yun Xi, loyally. She goes on looking. You don’t say anything. “If it were to hang a foot further to the left,” she says presently, “there is a sort of a gap.”",
        },
        {
          label: "“Right out over the edge.”",
          tone: "demon",
          reply: "“Over the...” She goes to the wall and looks down, and comes back. It’s a long way. A hawk is going by, and you can see the top of it. “That is quite out of the question,” she says. “It would carry one straight out past the wall. There would be nothing whatever beneath one’s feet, except for a hundred and seven families.” She has a hand spread on her breastbone. She’s breathing rather fast. “It would want longer ropes,” says Yun Xi.",
        },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 6, use: "The seat, and a spare, in case of joy" },
        { kind: "resource", key: "yak_wool", qty: 10, use: "Rope that won’t burn her palms" },
      ],
      bring: "Hang it from the plum",
      made: [
        "It’s a bright, windy morning, and she comes out in the white. She takes her seat as though she were going to hear a petition. You put your hand in the middle of her back.\n\nOne after another, all down the terraces, people straighten up and shade their eyes. Nobody calls out. She goes up over the rail with her hair and her sleeves flying, and comes back; and she takes one hand off the rope, and waves. It very nearly has her off. On the hundred and third, an old man puts down his hoe. He goes across to his grandchildren’s swing, and looks about him, and sits down on it. By noon there’s hardly a soul at work in Azure Mist. You can hear the creaking from the road.",
        "She won’t come out until the last lamp in the kitchens is dark. She sits, and takes hold of the ropes as if they were somebody’s hands at a dance. She looks at the wall. “Now what does one do?”\n\nYou give her a push. “Oh,” says Yun Xi. She goes forward a yard, and comes back, and says it again. There’s a gap in the stones just there, as wide as your palm; and each time that she gets to the end of the rope, for as long as it takes to blink, the entire valley goes by in it with its lights on. You push her for an hour. “There it is,” she says every time, under her breath, as if it mightn’t have been. “There it is. ...Higher, please. I want to see if Granny Wen is up.”",
        "“I have changed my mind,” says Yun Xi, who’s sitting on it. The ropes go up a long way. The seat hangs out past the wall by the length of a man, and she’s had to be handed on to it like somebody getting into a boat. “I shall just sit here. It is very pleasant. Sect Master, do not. Do *not*...”\n\nYou do. She doesn’t make a sound the whole way out. There’s nothing beneath her but a hawk and some chimney smoke. At the top she hangs there, with all that white silk standing out round her, and then she screams; it’s pure joy, and there’s a word in the middle that she can only have had from a carter. She comes back into your hands scarlet to the ears. “They will suppose that was an eagle,” she says. “Again.”",
      ],
      thanks: [
        {
          label: "“My arms don’t get tired.”",
          tone: "righteous",
          reply: "“They will,” says Yun Xi. “I intend to see to it.” She leans back until her head’s against your chest and her feet are off the ground, and looks at you upside down. “I have always stood where you are. I must have pushed four generations. One gets to know the backs of people’s heads.” She studies you from below, with a good deal of interest. “There is a petal on your chin,” she says. “I should never have seen that from the other side.”",
        },
        {
          label: "“Is there room for one more?”",
          tone: "neutral",
          reply: "There isn’t. There is if she moves up, and then if she moves back again. The seat makes a remark in oak. “I do not think that it had a Sovereign in mind,” says Yun Xi, with her elbow in your ribs. You get it going between you by leaning, after several tries, all crooked, like a boat with one oar; she’s holding on to your rope, and you’ve got hold of hers. The branch bears it. She pats it as it goes by. “Sixty years,” she tells it. “You were quite right to take your time.”",
        },
        {
          label: "“Now stand up on it.”",
          tone: "demon",
          reply: "“One does not *stand* on...” “The small ones do.” “The small ones have no front teeth, Sect Master.” She looks round for Elder Sister Qing. Then she kicks her hem out of the way, and gets one bare foot up, and the other. For a moment she’s the highest thing in Azure Mist, knees bent, hanging on for dear life. “Let go,” says Yun Xi. You let go. She has found out what the knees are for. Nobody needs you for quite some while, so you sit on the wall and eat a plum.",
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
