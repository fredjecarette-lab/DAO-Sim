import type { FriendWords } from "./types";

/** Yao Ling's table and her evening beds: three hundred years of neighbours, all of them plants or people, and she never quite says which. */
export const FRIEND_YAOLING: FriendWords = {
  id: "yaoling",
  game: "crane",
  pick: `A paper crane! That was mulberry once, Sunlight. It’s always wanted to see its own top. Up, up!`,
  plays: {
    pitch: {
      in: [`Straight in, like a bee going home!`, `Two! The pot swallowed it whole. It didn’t even chew.`, `Oh, neat. You let go as if it were a dandelion seed.`],
      inHers: [`In! I aimed at where the pot was happiest.`, `Mm-hm! I thought “down, please”, and it went down.`, `Two for me, and a new bud. Behind the ear, look.`],
      ear: [`Through the ear! I’ve known wasps that couldn’t manage that!`, `Three! Sunlight, that gap’s no wider than a snail.`, `The ear! Every fern on the sill just sat up.`],
      earHers: [`The ear! I didn’t throw it. I only suggested it.`, `Three whole points, and I had my eyes shut for the end.`, `Through! That arrow’s cousin grew sideways. It runs in the family.`],
      miss: [`Never mind. It’s lying down. It’s had a long day.`, `You threw that like a man with a wasp up his sleeve.`, `On the floor! We could plant it, and see.`],
      missHers: [`Oh! The pot leaned away. I saw it lean!`, `I was listening to the kettle. It interrupted.`, `Missed by a petal. A fat one. A peony.`],
      plan: [`The pot moves every round, like a snail after rain. Say hello to it again before you throw.`, `The mouth’s two and it’s wide. The ears are three and they’re mean. I know which I’d water.`, `I’m going to go for the ear, and if I miss I’ll look sad, and you’ll be too kind to win.`],
    },
    crane: {
      past: [`Past mine! It isn’t paper any more, it’s remembered it was a tree!`, `Higher than me, Sunlight! Can you see my cliff from there?`, `Oh, well flown! I’m jealous right down to the root.`],
      near: [`One more flap! You were a leaf’s width off me!`, `So close. My toes were curled up the whole way.`, `Nearly! The next gap was a roomy one, too.`],
      low: [`Down already! It’s gone to look at the moss. I understand.`, `Little taps, Sunlight. As if you’re waking somebody nice.`, `Oh dear. That’s how I came down the stairs, my first week.`],
    },
  },
  claims: {
    day: [
      {
        line: `I won, so you’re a trellis. Arms out! Only until the kettle boils. I’ve a sweet pea that doesn’t believe in walls, and I promised she could try a person.`,
        pay: ["Which arm does she want?", "How long is this kettle?"],
        back: `Hold still, she’s deciding! *A green thread takes one careful turn around your thumb.* There. She says you’re warmer than the shed, and you wobble more.`,
      },
      {
        line: `My prize is a secret, please. Not for me. You’ve got to tell it to the oldest pot on the sill, in a whisper, and I’ll stand over there and not listen very hard.`,
        pay: ["All right. Cover your ears", "Can this pot be trusted?"],
        back: `*She has both hands over her ears and every leaf turned towards you.* I didn’t hear! But it’s blushing, Sunlight, and it’s a cactus.`,
      },
    ],
    night: [
      {
        line: `I’ve won, and I’m taking my winnings slowly. *The vine at her shoulder lets go of her robe, one tendril at a time, and she turns to the lamp.* I’ve been keeping this one warm for you. All evening.`,
        pay: ["May I keep it warm?", "I’m looking very slowly"],
        back: `Good. Look the way you’d look at rain after a dry month. *A vine has got as far as your wrist, and she doesn’t call it back.* I can wait, {name}. I’ve waited out droughts.`,
      },
      {
        line: `The winner chooses what opens tonight. *One finger rests on the tie of her robe, and she makes you wait a breath longer than is kind.* I choose this. The girl who sewed it for me had to go and stand in my rain barrel.`,
        pay: ["Poor girl. I see why", "For how long?"],
        back: `*Her laugh is low, and not in the least sorry.* She asked where I meant to wear such a thing. I told her that I was three hundred years old, and that I meant to wear it here.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "yaoling_g_scroll",
        about: ["shenlian"],
        when: { arc: "pa_disciple_who_outlives" },
        line: `You know the lineage scroll, with my name wet at the bottom? Shen Lian left a gap under it. A big one. I said, “What’s that for?” and she said, “For whoever you’re fool enough to teach, fungus.” I’ve been frightened of that gap all week.`,
        replies: [
          {
            say: "You’d make a good teacher.",
            back: `Would I? I told a boy to wait until the root was ready, and he said, “When’s that?” and I said, “Oh, ninety years.” He’s gone into carpentry.`,
            later: `I’ve found out what goes in the gap, Sunlight. I needn’t fill it. I’ve only got to leave the ink where somebody might trip over it. Shen Lian says that’s how she got me.`,
          },
          {
            say: "Who taught Shen Lian to wait?",
            back: `Nobody! She throws things at the furnace. But she waited for me. Eighty years she’s been calling me names, and she never once called me ready. Then she wrote it down in ink, and went off to be rude to a kettle.`,
          },
        ],
      },
      {
        id: "yaoling_g_sleeptalk",
        about: ["xiuyin"],
        when: { lovers: true },
        line: `Xiu Yin talks in her sleep! Whole paragraphs. It’s where all the words go that she doesn’t use by day. Last night she gave a speech about gutters, and it was so beautiful, Sunlight. I cried on the pillow. She was in favour of them.`,
        replies: [
          {
            say: "Did you tell her in the morning?",
            back: `I said, “You were wonderful about the gutters.” She didn’t speak until noon. Then she put a page by my plate. It was the second half. She’d finished it for me, properly, with a drawing.`,
            later: `We’ve got new gutters outside the tower window. When it rains they play three notes. I’m not to tell anybody whose idea that was, but I’ve told you, and all of the beans.`,
          },
          {
            say: "What do you say in yours?",
            back: `Nothing! I creak. She’s written down when. She says I creak at two, and at a quarter past four, and that she lies awake for the second one because it sounds like a house she’d like to live in.`,
          },
        ],
      },
      {
        id: "yaoling_g_shoes",
        about: ["guwen"],
        when: { flag: ["mu_qingyang_released"] },
        line: `Mu Qingyang turned up at my gate with his shoes in his hand. He’d asked Gu Wen how you say sorry to me, and that was the answer he got. Shoes off. He stood in the mud, Sunlight, and he didn’t say anything clever at all.`,
        replies: [
          {
            say: "What did you do with him?",
            back: `I gave him the watering can. I said, “Ask each one if it’s thirsty.” He felt a fool, you could see it. By the fourth bed he’d stopped feeling a fool. By the ninth he was having an argument with a radish.`,
            later: `He still comes, the boy with the shoes. He won the argument with the radish. I didn’t tell him that radishes always let you win.`,
          },
          {
            say: "You needn’t forgive him.",
            back: `Mm. I know I needn’t. I put forgiving on the compost, and I turn it over now and then, and one day it’ll just be soil. That’s how I do everything. It’s only that he was so careful where he put his feet.`,
          },
        ],
      },
      {
        id: "yaoling_g_weeding",
        about: ["linyue"],
        line: `Never go weeding with Lin Yue. It takes all day! She says sorry to every single one, and she means it, and then she can’t pull the next. We did a yard and a half. And now they’re all coming up on her side, Sunlight. On purpose.`,
        replies: [
          {
            say: "Put her on watering instead.",
            back: `I did! She found a beetle drowning and splinted its leg. With a bit of rice straw. It walked round in a circle for an hour, very proud. I’ve never had such a slow afternoon, and I’ve been a mushroom.`,
          },
          {
            say: "Do the weeds forgive her?",
            back: `They adore her. There’s one dandelion that lies flat when it hears me coming, and stands up again for her. I said to it, “She’s got a trowel too, you know.” It doesn’t care.`,
            later: `Lin Yue’s taken the dandelion home. It’s in a teacup on her medicine shelf. She says it’s for coughs. It’s got a ribbon on, Sunlight.`,
          },
        ],
      },
      {
        id: "yaoling_g_gourd",
        about: ["hanfeng"],
        line: `I grew Han Feng a new gourd. It took me since the spring, and it’s a beauty, it holds twice what the old one does. He turned it over, and thanked me, and hung it up on a nail. He won’t drink out of it. Have I made it wrong?`,
        replies: [
          {
            say: "The old one has his dents in it.",
            back: `Oh! Oh, it’s got the knocks in the right places. *She’s quiet, stroking the edge of the table.* I ought to have known that. I’m the same about hills. Well, there’s a wren sizing up the new one already.`,
            later: `The wren’s moved in, Sunlight. In Han Feng’s gourd. He goes past on tiptoe with his boots in his hand, and he told a whole patrol to hush.`,
          },
          {
            say: "Give it time to age.",
            back: `That’s what he said! He said, “Heh. Ask me in ten years.” And I said, “Shall I?” and he looked at me and saw that I truly would. He patted the gourd on his way out.`,
          },
        ],
      },
      {
        id: "yaoling_g_teabush",
        about: ["sutang"],
        line: `Su Tang tells the tea bushes everything while she picks. Everything! So now the lower row’s gone sharp, and whoever drinks it starts to say what they think. The steward had two cups at breakfast. He told the cook about his wig.`,
        replies: [
          {
            say: "Serve it at the next council.",
            back: `I did think of that! But I’d have to drink it too, and I only have one secret left. It’s about you, and a hammock, and I’m saving it for a nice dry evening.`,
            later: `You didn’t try the lower row, did you, Sunlight? Only the kitchen’s been very honest with each other since Tuesday, and we’re short of plates.`,
          },
          {
            say: "Can the bushes be cured?",
            back: `I put a very dull cabbage between them. It talks about nothing but its outside leaves. It’s working! Another month, and the worst you’ll get from that tea is somebody telling you about their knees.`,
          },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So {realm} is yours. I asked the wind what grows there, and it was very full of itself and wouldn’t say. Did you look? People always count the towers and forget to look at what’s coming up between the stones.`,
          replies: [
            {
              say: "Something small and yellow.",
              back: `Yellow! Then it’ll be all right. Yellow ones only bother with a place they mean to stay in. Bring me a pinch of the soil, and I’ll introduce it to ours.`,
              later: `I put that pinch of foreign soil in with the marigolds. They were stiff with each other for a day. Now I can’t tell which is which.`,
            },
            { say: "I was busy with the towers.", back: `Then go back and be bored there, Sunlight. Sit on something. A place won’t show you its weeds until it’s stopped watching your hands.` },
          ],
        },
      ],
      arrival: [
        {
          line: `There’s somebody new! {who}! I left a pot on the windowsill to say hello. I always give the same thing, a bit of mint. You can’t kill it, and you can’t be lonely with it, because it gets into everything.`,
          replies: [
            { say: "That’s a clever present.", back: `It tells me things, too. If the mint’s been watered by the third day, they’re staying. If it’s been talked to, they were always going to. I’ve only been wrong once, and that was a goat.` },
            {
              say: "Keep an eye on {who} for me.",
              back: `I will. I’ve got nine eyes on that side of the hill, if you count the potatoes. *She’s counted the potatoes.* New roots want leaving alone, mostly. And a bit of shade, and somebody humming.`,
              later: `The mint at {who}’s window has had its second pot, Sunlight. That’s how you know. Nobody moves mint into a bigger pot if they’re leaving.`,
            },
          ],
        },
      ],
      office: [
        {
          line: `You gave {who} a seal! I’ve only ever had one thing stamped on me, and it was a price. So I went to look at it, to see what a nice one’s like. It’s heavy, isn’t it? No wonder they all walk differently.`,
          replies: [
            { say: "It’s only a bit of stone.", back: `Stone’s never only anything. That one was a riverbed. It’s spent a million years being rubbed smooth by things that were in a hurry, and now it’s got to go to meetings.` },
            { say: "Will {who} do well, you think?", back: `Mm-hm. I watched the shoulders. They went down first, and then they came up again, and stayed. That’s what a sapling does when you take the stake away.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}! I felt that through my feet, Sunlight. The whole terrace took one step to the left. How’s it feel from the inside? When I break through anything it’s only a flowerpot.`,
          replies: [
            {
              say: "Like a pot that’s too small.",
              back: `Then we’ll have to find you a bigger mountain! Or go on as I do, and let the roots come out of the bottom. It isn’t tidy. But nobody’s ever going to tip you over.`,
              later: `Have you settled into your new pot? You were a bit wild at the edges after it. I turned your chair to the south while you were out.`,
            },
            { say: "Quiet. Very quiet.", back: `Oh, I know that one. It’s how a field sounds when the snow’s finished. *She leans her head on your arm.* Don’t fill it up too quickly. Something’s asleep in there.` },
          ],
        },
      ],
      shadow: [
        {
          line: `The owls say you went out yourself, after that nasty business under your shadow. All on your own! I’d have come. I’m good in the dark. I did two hundred winters on a cliff without a lamp, and I heard every single thing that went by.`,
          replies: [
            { say: "Next time I’ll knock for you.", back: `Do! I’ll bring brambles. Nobody expects the path to have an opinion. You go in front and be dreadful, and I’ll stay behind and hold on to their trousers.` },
            { say: "It was over very quickly.", back: `It always is, for the thing on top. Then the little ones come out, and look about. I went down there this morning and told them who’d done it. A vole’s named a son after you.` },
          ],
        },
      ],
      ruling: [
        {
          line: `I sat at the back while you judged that petition. I like the bit before you speak. Everybody’s leaning! You had both of them leaning the same way at the end, and I don’t think either of them noticed.`,
          replies: [
            { say: "Was I fair, do you think?", back: `Two trees I know quarrelled about a patch of sun for eighty years. Then one fell on the other, and they’ve got on beautifully ever since. You were a lot quicker, and nobody lost a branch.` },
            {
              say: "I wanted to go home.",
              back: `I could tell! Your left foot had already gone. I grew you a daisy by the step of the throne, for next time. When it’s dull, look down, and it’ll be making a face.`,
              later: `Did you see your daisy at the audience? A clerk nearly trod on it, and three petitioners shouted. I think it’s got a following.`,
            },
          ],
        },
      ],
      wedding: [
        {
          line: `I danced so much at the wedding that I shed. Did {who} mind? There’ll be petals in her shoes until autumn. I did ask the flowers to be tasteful, Sunlight, but it was a wedding, and they’d been drinking the vases.`,
          replies: [
            { say: "She was glad you danced.", back: `I like her on you! I mean the look of you. You stand as if somebody’s taken a stone off your roots. I came home and told the whole bed, and the peonies were sick with envy.` },
            {
              say: "And you? Are you all right?",
              back: `Mm. I had one droopy leaf. I looked at it, and it was only that I’d wanted the last dance as well. So stand up, Sunlight. There isn’t any music. I’ll count.`,
              later: `That droopy leaf’s come right up again, Sunlight. It was the dance that did it. I still owe you for the toe.`,
            },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `The ivy says you lost to {who} at {game}. I told it not to be a sneak. But then I asked it by how much.`,
          replies: [
            { say: "The ivy exaggerates.", back: `It’s ivy, it can’t help it, it goes on and on. I only believe the half that’s nearest the ground.` },
            { say: "By a great deal.", back: `Poor Sunlight! Come here and be beaten by somebody who’ll give you a plum after.` },
          ],
        },
        {
          line: `{who} went by whistling, and I thought, somebody’s had rain. It was {game}! It was you! You’ve watered half the court this week.`,
          replies: [
            { say: "I’m generous like that.", back: `You are, though. Losing’s very good manure. I’ve grown some of my best things in it.` },
            { say: "I want a rematch.", back: `There’s the thorn! I like you with one. Practise on me first, and I’ll tell you when your ears go red.` },
          ],
        },
      ],
      won: [
        {
          line: `You beat {who} at {game}! I was so proud that I told the compost. It steamed. That’s the most it ever does for anyone.`,
          replies: [
            { say: "Thank the compost for me.", back: `I will. You might bring it an apple core yourself, some time. It doesn’t get many visitors who stay.` },
            { say: "Was {who} upset?", back: `Only at the tips. I went by with a pear and said nothing about it, and we ate the pear.` },
          ],
        },
        {
          line: `I heard about {game}. You flattened {who}! Not like grass, I hope? Grass gets up again in the night and remembers.`,
          replies: [
            { say: "Gently flattened.", back: `Like a flower in a book, then. That’s all right. They keep their colour, and you can look at them in winter.` },
            { say: "Then I’ll sleep lightly.", back: `Sleep at mine. The brambles know you, and they’re ever so rude to anybody with a grudge.` },
          ],
        },
      ],
    },
    views: {
      shenlian: `She thinks she’s hard as a peach stone. Well, what’s IN a peach stone, Sunlight? She talks to her cauldrons when she thinks I’m asleep. She asks them if they’re warm enough. I’ve got a hundred and sixty years on her and I still stand up straight when she comes in.`,
      xiuyin: `Other people talk and I hear the talking. With Xiu Yin I hear all of it. The sleeve, and the breath before, and what she’s decided to leave out. She lays the leaving-out so neatly. I could sit in one of her silences for a year, and I’d come out with moss on me.`,
      guwen: `He worries in a straight line, like a man hoeing. First your feet, then your breakfast, then whether you’re happy. He never says the third one. He just stands there holding a sock. I’ve started leaving a scratch where he’ll find it, some days, because he looks so relieved to have something to do.`,
      linyue: `Some people are kind because they’ve been lucky. Lin Yue’s kind the way a well is, Sunlight. Something had to be dug out first. I don’t say that to her. I just make sure that when she sits down in my garden, there’s a warm stone there, and nobody needs bandaging.`,
      xuanji: `She knew me in the Sanctuary for ages before I had legs, and she never picked me. She used to walk round. Two hundred years of tea ladies and pilgrims and donkeys, and there’s still a little bend in that path where Matron Xuan Ji walked round a mushroom.`,
      ruoxi: `Bai Ruoxi stood in my seedlings and said, “I am standing in your seedlings.” She didn’t move until I’d told her how to get out. It took four steps, backwards, in armour. Not one stalk! I’ve had dukes in there who were sorry afterwards. I’d rather have her.`,
      luchen: `He bows to trees! Did you know? He thinks nobody sees. There’s a crooked plum by the gate, and he bids it good morning because his master had one. It’s started flowering early to catch him before drill. I’ve told it that it’ll be sorry in a frost, and it says it won’t.`,
      huaqian: `She doesn’t rustle. Even you rustle, Sunlight. I found out where Hua Qian sits because one patch of my thyme was flat, and warm, and hadn’t been scared. So I’ve let it grow deep just there. She’s never mentioned it. There was a dead rat on my step, very neatly laid out.`,
    },
  },
  pastime: {
    kind: "garden",
    title: "The Evening Beds",
    place: "The herb terrace, low sun",
    start: [
      `Sleeves up, Sunlight! The weeds have been waiting all day to see which of us they’ll have to be afraid of.`,
      `Come and get dirty. You can be Sovereign again when you’ve washed. The beans don’t know, and I haven’t told them.`,
      `The south bed’s thirsty, the north bed’s cross, and something’s about to fruit. Quick, take the can!`,
    ],
    mid: [
      `That’s a weed. Yes. Even though it’s pretty. Especially then.`,
      `Slowly with the water! Stroke it on, don’t throw it.`,
      `There! It’s sparkling! Get it, get it, before it changes its mind!`,
      `That patch is still pale. It’s too polite to say it’s thirsty.`,
      `You hum when you weed. The whole row’s swaying, look.`,
    ],
    splendid: [
      `Not one weed, not one dry corner, and you caught the fruit while they were still giggling! I’ve had whole decades that went worse than this.`,
      `Listen. That’s forty plants with nothing to complain about. I haven’t heard that since before there was a road.`,
      `Oh, Sunlight. They’ve all turned round to look at you. Don’t let on that you’ve noticed, it makes them shy.`,
    ],
    fair: [
      `Nicely done! We lost a fruit or so, but the blackbird’s had a hard week, and I expect he’ll find it.`,
      `Most of it’s drunk and most of it’s tidy. That’s a garden. If it’s all tidy, it’s a carpet.`,
      `Good work! There’s one weed smirking by the wall. Leave him. He can tell the others what you’re like.`,
    ],
    poor: [
      `Well! The weeds are thrilled with you. They’d like to know when you’re coming back. Never mind, Sunlight, the soil had a nice time.`,
      `You watered your own boot, and that thistle twice. It’s all right. It’ll be the happiest thistle in the province, and somebody ought to be.`,
    ],
    talks: [
      {
        id: "yaoling_p_slug",
        line: `There’s a slug as long as my hand, and he’s got through eleven lettuces. I sat up to have it out with him. We’ve a treaty now, Sunlight. He gets the end row, and he keeps the other slugs off. He’s a sort of duke.`,
        replies: [
          {
            say: "Does he keep his word?",
            back: `He’s scrupulous! There was a trail right along the border this morning, as straight as a ruler, and not a nibble over it. I’ve known kings who couldn’t do that with a map and a river.`,
            later: `Trouble on the end row. The slug’s got married. She wasn’t at the treaty, and she says she never signed anything.`,
          },
          { say: "You’ve been robbed by a slug.", back: `Taxed! It’s quite different. When I was little, everything that came up the cliff wanted all of me. He only wants the end row. That’s what I call a gentleman.` },
        ],
      },
      {
        id: "yaoling_p_pear",
        line: `See the stick by the wall? That’s a pear. It’ll fruit in thirty years. Everybody asks me why I don’t buy a bigger one. But then I’d have missed it, Sunlight! It got its fourth leaf on Thursday. I was there.`,
        replies: [
          { say: "I’ll be here for the pears.", back: `*She looks at you as if you’d handed her the orchard.* You said it without counting. People always count first. I’ll save you the first one. It’ll be tiny, and as hard as a brick, and we’ll say it’s delicious.`, later: `Five leaves on the pear! I came to fetch you, and you were asleep on your papers, so I told it you were asking after it.` },
          { say: "What did you do on Thursday?", back: `I sat down in front of it at breakfast. I think I blinked about noon. And then it just went “oh”, and there it was! It was the best day I’ve had since the rain on Monday.` },
        ],
      },
      {
        id: "yaoling_p_judge",
        line: `The lower village has asked me to judge the pumpkins. The biggest one wins, they said. But the biggest is a bully! It’s had all the sun, and there’s a little striped one behind it, being so brave. I haven’t slept. What do I do?`,
        replies: [
          { say: "Give out two prizes.", back: `Two! “Largest”, and “Bravest”. Oh, that’s good. And one for the farmer’s wife, for putting up with him. He sings to it, Sunlight. He told me that he’s never sung to her.`, later: `It went to three prizes, and then eleven. The striped one took “Bravest”. The farmer’s wife got her song, and I got a pumpkin. I can’t eat it. We’ve been through too much.` },
          { say: "Rules are rules, Yao Ling.", back: `They are. *She sighs, down to the roots.* I’ll give it to the big one, then, and I’ll look it in the eye while I do it. It’ll know what I think. They can always tell.` },
        ],
      },
    ],
  },
};
