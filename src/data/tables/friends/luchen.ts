import type { FriendWords } from "./types";

// Lu Chen: everything at the top of his voice, “Master always said”, and honesty that costs him games. Lately: a junior who is better
// than he is, a puppet play somebody made of his story, and the river at Willow Ford, which he means to swim.
export const FRIEND_LUCHEN: FriendWords = {
  id: "luchen",
  game: "four",
  pick: `Four in a Row! It’s only counting to four, Big Brother! I’ve been practising up to six!`,
  plays: {
    pitch: {
      in: [`IN! Right in the middle! I felt that in my own arm, Big Brother!`, `Two points! Should I salute the vase? I’m going to salute the vase!`, `You didn’t even squint! I squint so hard that I go blind!`],
      inHers: [`It went in! It really went in! Nobody move, I want to remember where everyone was standing!`, `Two! That was the wrist drill! It works on vases!`, `Yes! Sorry! Was that too loud? YES!`],
      ear: [`Through the EAR? People get statues for that!`, `Three! Big Brother, that hole’s no wider than a plum!`, `I stopped breathing! I’ve started again now, but I did stop!`],
      earHers: [`The ear! I was aiming for the big hole! Don’t write that down!`, `Three points! Me! I’m going to have to go for a run!`, `Did that count? It did? Then I’d like to thank everybody!`],
      miss: [`It was very brave of that arrow to try!`, `Close! It was close to the leg of the table!`, `You’re letting me catch up! That’s so kind! Is it kindness?`],
      missHers: [`Oh no. That’s gone in Senior’s boot. We don’t need that arrow, do we?`, `I threw it too honestly! It just went straight down!`, `Missed! That’s all right! There’s a whole floor of us down here now!`],
      plan: [`Breathe out, then throw! That’s all I know! It’s everything I’ve got and I’m giving it to you!`, `The vase has moved, Big Brother! Look at it again, don’t throw at where it used to live!`, `If I get two in the mouth I can’t be too far behind! I worked it out on my fingers!`],
    },
    four: {
      three: [`Is that three? You’ve got three! I was admiring my own side!`, `Three with a gap! That’s a door, and I’ve got to go and stand in it!`],
      threeHers: [`I’ve got three! I shouldn’t have said that, should I? You’d not seen it!`, `Three, Big Brother! Look, there, second from the... no! Don’t look there!`],
      block: [`You stopped it! I’d already started smiling!`, `Right on top of my best one! That was my good column!`],
      blockHers: [`I held the gate! Did you see? Straight in the gap!`, `No you don’t! Sorry! But no you don’t!`],
      slip: [`Wait, you’d won! Just there! Put it back, Big Brother, I’ll look at the wall and you can go again!`, `But that was four! It was going to be! I can’t bear it, take it back!`],
      plan: [`The middle column’s in more fours than any other! I counted! It took me all of a bath!`, `Look what sits on top of your stone, Big Brother! If you drop there, you’ve built me a step!`, `I’m trying to make two threes at once! Then you can’t stop both! I’m telling you so it’s fair!`],
    },
  },
  claims: {
    day: [
      { line: `I get a prize? Then... would you come to dawn drill, Big Brother, and shout at us? Properly, like a villain? The juniors have only ever had me, and I keep saying “well done” by mistake.`, pay: ["You are all WORMS", "I’ll bring a cape"], back: `*His eyes are shining.* That was horrible! I felt it in my knees! They’ll be so happy! Could you do the laugh as well, or does that cost extra?` },
      { line: `My forfeit is that you carry the flag at the front, all the way round the outer wall, and I run behind and be your crowd! I’ve always wanted to know what the crowd sounds like from there!`, pay: ["Bring your loudest crowd", "Must it be the big flag?"], back: `HURRAH! THERE HE GOES! *He is forty paces back, and it carries like four hundred.* That’s what I’d want somebody to do for me, so I thought that you should get it first!` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "luchen_g_oil",
        about: ["hanfeng"],
        when: { arc: "pa_sabre_black_reed" },
        line: `Big Brother, somebody comes into my room at night and oils the sabre. It’s Han Feng! I keep my eyes shut, and I do big sleeping breaths. He sits on the end of the bed, and he tells it what sort of day he’s had.`,
        replies: [
          { say: "What does he tell it?", back: `That the greens were bad. That his knee held up. Last night he told it, “Lad did all right today.” I forgot to breathe! I went for ages! He said, “Snore, kid, or you’ll pass out.” HE KNEW!`, later: `I tried to stay awake properly for Senior Han Feng last night, to say thank you. I fell asleep for real! And the sabre’s done, and there was a coat on me.` },
          { say: "Leave the lamp lit for him.", back: `I did that! And a stool, because the bed creaks when he sits on it. He grumbled at the stool. He said, “Who puts a stool there?” Then he sat on it for an hour, Big Brother. It’s a really good stool.` },
        ],
      },
      {
        id: "luchen_g_bun",
        about: ["huaqian"],
        when: { arc: "pa_dead_flies_live_contract" },
        line: `I thought it was my turn, so I left something in Hua Qian’s boot! A bun! Red bean! I climbed all the way up to the rafters to do it. And this morning it was back in mine, Big Brother, with exactly one bite out of it.`,
        replies: [
          { say: "She liked it!", back: `That’s what I thought! She’d never take a whole one, she’d want to test it! So it’s passed! I ate the rest straight away, in case that’s how you finish a bun with someone.`, later: `Hua Qian’s left me half a bun, Big Brother! Hers! She bought it! She said, “Too much bean.” But she’d folded it up in a leaf!` },
          { say: "She might have squashed it.", back: `With her foot? She’d have felt it! She’s got feet like ears! No, she sat up there in the dark and thought about that bite, I know she did. *He puts a hand on his chest.* It was a very neat bite.` },
        ],
      },
      {
        id: "luchen_g_silent",
        about: ["ruoxi"],
        line: `Bai Ruoxi told me I talk too much when we fight. So I tried it silent! Three whole passes! My ears were popping! And she stopped, Big Brother, and she put her glaive down, and she said, “It’s worse. Talk.”`,
        replies: [
          { say: "What did you say then?", back: `Everything! It had all been piling up! I told her about my lunch and my heel and how her left turn’s like a door in the wind! And she FIXED the left turn! Off me! I’ve told everyone! I’ve told the door!`, later: `Bai Ruoxi asked me what I had for lunch today! In the middle of a bout! She hit me while I was answering! It’s the nicest thing she’s ever done!` },
          { say: "High praise, from her.", back: `I know! She’s only ever said four other things to me, and two of them were “left”. I’ve written them all down on one page, and it’s still nearly empty. It’s a very good page, though.` },
        ],
      },
      {
        id: "luchen_g_bluff",
        about: ["xiewuyou"],
        line: `Xie Wuyou’s teaching me to bluff! Every evening I’ve got to look at him and say, “I have nothing to hide.” He says that it’s the oldest lie at court. Only I haven’t! So it keeps coming out true, and he keeps shutting his fan very slowly.`,
        replies: [
          { say: "Hide something, then.", back: `I tried! I hid a biscuit! I said, “I have nothing to hide,” and I thought about the biscuit, and he said, “Left sleeve.” He said I’d looked at it like a father at a wedding.`, later: `I did it! I bluffed Xie Wuyou! He asked if I’d hidden a biscuit, and I said no, and he BELIEVED me! I’d eaten it. Does that count?` },
          { say: "Never learn it, brother.", back: `That’s what he said! At the end! He put the fan away, and he said, “There ought to be one of you. For reference.” What’s that mean? He looked quite sad and quite pleased. He gave me the biscuit back.` },
        ],
      },
      {
        id: "luchen_g_weeds",
        about: ["yaoling"],
        when: { beat: "ch5_b2" },
        line: `I offered to weed the terrace, and Yao Ling introduced me to all the weeds first! That one’s been trying since the spring, and that one’s got a cousin by the wall! How am I supposed to pull them up NOW, Big Brother?`,
        replies: [
          { say: "What did you do?", back: `I moved them! In a bucket, down to the ditch by the gate, with a drink of water each! Yao Ling says they’re already being rude about the view, and that means they’re settling in.`, later: `The ditch weeds have flowered! All of them! Yao Ling took me down to be thanked. I couldn’t hear it, but I took my hat off.` },
          { say: "They are still weeds.", back: `I said that! And Yao Ling looked at me with those three-hundred-year-old eyes, and said, “So was I, Lu Chen. I came up in the wrong place, and somebody walked round me.” *He rubs his nose.* So I walk round things now.` },
        ],
      },
      {
        id: "luchen_g_splinters",
        about: ["linyue"],
        when: { flag: ["lin_yue_sheltered", "lin_yue_rescued_by_villain"] },
        line: `Lin Yue’s got a jar in the sickroom with my name on it! It’s all the bits she’s taken out of me! Splinters, half an arrow, and a tooth, which wasn’t mine, we never found out whose. She’s ever so patient. I’ve filled it!`,
        replies: [
          { say: "Try ducking, brother.", back: `She says that too! She said, “I’m sorry, Lu Chen, but you are being a complete idiot.” She said sorry FIRST! Then she put on the bandage with a bow, because it was my third one that day.`, later: `I ducked, Big Brother! For Lin Yue! It went right over me and hit the gong! I ran to tell her, and I tripped on her step. She’s started a second jar.` },
          { say: "She was the one in danger.", back: `I think about that, Big Brother. They were going to spend her, and nobody was even cross. And she’s in there every night, picking bits out of us. I’d stand in front of her till I was ALL splinters.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}! We did it! You did it! I was at the back, holding a gate, but I held it really hard! And afterwards an old man came out of a cellar and asked if he could feed his ducks now.`, replies: [{ say: "What did you tell him?", back: `I said I’d help! There were thirty of them! They’d been in the cellar the whole time with him, they were so cross! That’s my favourite bit of the whole war, Big Brother. The ducks coming up the steps.` }, { say: "A gate well held.", back: `*He salutes, misses his own forehead, and tries again.* Nobody got through! Well, a cat. But she lived there!` }] }],
      arrival: [{ line: `Big Brother, {who}’s come to stay! I carried the bags up! I may have carried up somebody else’s bags as well, because there was a man running after me the whole way shouting. I thought he was cheering!`, replies: [{ say: "Did he get them back?", back: `Yes! And he’s decided to stay for a week! So that’s two people! I’m really good at this!` }, { say: "Make them feel at home.", back: `I’ve shown {who} the good step to sit on, and which door bites. And I said that the first night’s the strangest one, and I’m across the yard, and I’m awake if anyone shouts. I’m always awake if anyone shouts.` }] }],
      wedding: [{ line: `I made a speech at your wedding, Big Brother! Did you hear it? You and {who} had already gone! But I’d practised it, so I gave it to the cooks! And they all stood up at the end! They might’ve been leaving!`, replies: [{ say: "Give it to me now.", back: `*He stands up, and what comes out is quite small.* “He’s the best man I know, and tonight he looked as if he’d put something heavy down.” There was more. There was a lion in it.` }, { say: "I’m sorry I missed it.", back: `Don’t be! {who} came and found me, and had me do the whole thing again on the kitchen step, and she clapped! Have I got a sister now? Is that how it works?` }] }],
      office: [{ line: `You gave {who} a seal, and I bowed so low that I saw a coin under the bench! I didn’t pick it up. It seemed like the wrong moment. I went back later, and it was a button.`, replies: [{ say: "A lucky button, though.", back: `That’s what I thought! I gave it to {who}! For the first day! I said, “It’s from the floor of your very own ceremony!” I’ve seen it since, on the desk, next to the seal.` }, { say: "Would you like an office?", back: `Me? With a desk? *He looks genuinely frightened.* I’d write “yes” on everything! We’d have nothing left! No, Big Brother. You give them the seals, and I’ll stand outside and make sure they get their dinner.` }] }],
      realm: [{ line: `{realm}! The whole sky went! I was out on the wall, and all the juniors grabbed hold of me, and I said, “Don’t be scared, that’s only Big Brother getting better at something!” And then my hat blew off!`, replies: [{ say: "Were you scared?", back: `A bit! But you can’t be, when there are nine people hanging off your belt! It’s the best cure there is! You should try it, Big Brother! Although I suppose you do. There are a lot of us.` }, { say: "We’ll find you a hat.", back: `The goose has got it! He’s sitting in it! I haven’t the heart. *He leans in, suddenly earnest.* Does it feel different, up there? You’d still come down for noodles?` }] }],
      shadow: [{ line: `You went out against that shadow thing yourself! You didn’t wake me! I found out at breakfast! I’d have come in my nightshirt, Big Brother! I’d have come in less than that!`, replies: [{ say: "That’s why I didn’t.", back: `That’s... all right, that’s fair! But next time throw something at my window. A shoe. I’ll know it’s you by the shoe. I’ve put my boots facing the door, so I can just jump.` }, { say: "You need your sleep.", back: `So do you! Who’s making YOU? *He folds his arms, rather pink.* Master always said that the one who goes out alone at night is the one who thinks nobody would mind. We’d mind. I’d mind so loudly.` }] }],
      ruling: [{ line: `I stood guard at your last ruling, and I did a really good stern face! Then the old lady started on about her well, and I forgot. She patted my arm on the way out. She said, “There, there.”`, replies: [{ say: "I saw. You cried.", back: `It was a very good well! Her husband dug it! And you didn’t make a fuss about it, you only moved your finger on the map. I want to be able to do that.` }, { say: "Your stern face?", back: `It’s this one! *It is the face of a man trying to remember whether he has left a pot on.* Is it frightening? A goat ran away from it once!` }] }],
    },
    tables: {
      lost: [
        { line: `{who} BEAT you? At {game}? Big Brother, are you ill? Do you want to sit down? You are sitting down! Do you want to sit down somewhere softer?`, replies: [{ say: "It happens to us all.", back: `Not to me it doesn’t! I mean it does, it does all the time. But I thought it stopped once you got a throne!` }, { say: "They played well.", back: `Then I’ve got to go and congratulate them! Is that disloyal? I’ll do it with a serious face!` }] },
        { line: `Somebody said you’d lost at {game}, and I said, “Then he was being kind!” Loudly! In front of {who}! I had to buy {who} some dumplings. I think that we’re friends now.`, replies: [{ say: "I wasn’t being kind.", back: `You weren’t? You truly lost? *He considers this with growing delight.* So I could be nearly as good at it as you! I could be nearly as good TODAY!` }, { say: "What sort of dumplings?", back: `Pork and chive! I had nine! It was the best quarrel I’ve ever been in!` }] },
      ],
      won: [
        { line: `You beat {who} at {game}! I’ve chalked it up on the arena door! There wasn’t much space left, so I had to write it round the handle!`, replies: [{ say: "Rub it out, brother.", back: `I can’t! I did it in the good chalk! I could add “but it was very close, and everyone was lovely about it”?` }, { say: "Was it spelled right?", back: `Nearly! There’s a stroke missing! It might say that you beat a cupboard!` }] },
        { line: `Tell me about beating {who}! Start at the beginning! Was there a moment? In {game} there’s always a moment, when the hero puts his cup down!`, replies: [{ say: "I did put my cup down.", back: `I KNEW it! Did it make a noise? I’ve been practising with my cup and it never sounds like anything! It just sounds like a cup!` }, { say: "I was mostly lucky.", back: `Master always said that luck’s only the name lazy people give to somebody else’s mornings! He said that about a man who’d just won all our money!` }] },
      ],
    },
    views: {
      hanfeng: `He walks on the outside, Big Brother! Next to the drop! On every path, whoever he’s with! I only noticed because I tried to do it for him, and we both kept stepping round each other until we were in a field. He didn’t say why we were in a field. He just gave me half his ham.`,
      huaqian: `She says she’s not a good person, so I’ve been keeping count. So far she’s mended a kite, carried a drunk man home by his belt, and told me in an ambush that my laces were undone! That’s forty things now. At a hundred I’m going to read it out to her, and then run!`,
      xiewuyou: `He’s the cleverest person I’ve ever met, and he thinks that he’s hiding, but I know where he is! He’s behind the being clever! I leave him a bowl of soup by it. Master always said you don’t shout into a dark cave, you just sit outside it and eat something that smells nice.`,
      ruoxi: `She hits like a landslide, and she’s never once hit me where I’m already hurt! I didn’t tell her about my ribs last month. She just didn’t go near that side! For three weeks! And then one morning WHACK, right in the ribs, and that’s how I found out I was better!`,
      linyue: `She’s the bravest one here, and nobody ever puts her in the speeches! She fainted at the sight of my leg, and then she got up, and she stitched it, and then she fainted AGAIN! I’ve fought beside people with great big axes who’d have stopped after the first faint!`,
      sutang: `She told me that my speeches were too long, and that I should pretend that everybody listening needs the privy. It’s the best advice I’ve ever had! And she packs my lunch for patrol and writes something on the paper. Last time it said, “Duck.” I thought it was the filling!`,
      baizhan: `I asked him how you stop being nervous about looking after people, and he said that he never has, not in all his years on the road. He just carries a spare axle! So now I’ve got one as well! I haven’t got a cart! But I look at it, Big Brother, and I do feel readier!`,
      qinshuang: `We had a race to see who could get to the top of the arena wall, and we both fell off, and she sat there with her hair all standing on end from the thunder, and said, “Again?” I’ve never been so happy! Someone made us stop! We’d broken quite a lot of the wall!`,
    },
  },
  pastime: {
    kind: "spar",
    title: "Four Before Breakfast",
    place: "The arena, first light",
    start: [
      `I’ll come at you four times, Big Brother, and you’ve just got to parry! I won’t hold back! I’ll shout before each one, though! It’s only polite!`,
      `The juniors aren’t up yet, so nobody will see if I fall over! Ready? Your guard’s up? Mine’s down, I’m so excited!`,
      `Master and I did this every morning before we were allowed an egg! Four blows, and you catch them! Then it’s eggs!`,
    ],
    mid: [
      `Wait for the ring, Big Brother! I always go early!`,
      `This one’s faster! I had a good breakfast yesterday!`,
      `Watch my shoulder! No, don’t! That’s how you’ll win!`,
      `You caught that right on the gold! It SANG!`,
      `Next one! Here I come! I’m telling you I’m coming!`,
    ],
    splendid: [
      `I couldn’t get past you! I tried the high one, the low one, and the one where I trip! You caught the trip! *He lies on his back in the sand, absolutely radiant.*`,
      `Did you hear them? Every one rang like a bell! My arms are numb right up to my ears! I’m going to tell everyone that I was the one hitting you!`,
      `That was like throwing myself at the gate, and I’ve DONE that! Eggs, Big Brother! You get mine as well! That’s the rule, I’ve just remembered it’s the rule!`,
    ],
    fair: [
      `You stopped the big ones, and one got through and tapped you on the elbow! I nearly stopped to say sorry! That’s how I got parried after it!`,
      `That was a proper morning’s work! I saw you leaning a bit early once. I do that! It’s because you want it to be over, Big Brother. It’s only a stick.`,
      `Good! Really good! There was one in the middle there where we both missed, and nobody was fighting anybody. I liked that one.`,
    ],
    poor: [
      `I hit you! I keep hitting you! Stop letting me! *He has dropped his sword and is trying to dust you down with both hands.* Are you tired? You’re tired. You have my egg.`,
      `That’s all right! That was me, my first whole year! Master used to tap me on the head, and say, “Dead. Dead. Dead. Porridge?” So... porridge?`,
    ],
    talks: [
      {
        id: "luchen_p_pei",
        line: `There’s a new junior, Big Brother. Pei. She used to mend nets, and she’s left-handed. She’d only held a sword for five weeks, and yesterday she put me on my back. Fairly! I got up and I said “well done”, and then I had to go round behind the shed.`,
        replies: [
          { say: "What was behind the shed?", back: `Me! Being a bit sick about it! Then I thought, she hasn’t got a road master with a stick. She’s got me! So I came out, and asked her to show me how she did it.`, later: `I know what Pei does! It’s the net! She throws it! She’s been throwing nets for ten years, and nobody told her it was a sword form!` },
          { say: "I remember that feeling.", back: `You do? Was it me? It wasn’t me. *He sits down next to you in the sand.* Did it get easier, being glad? I am glad. I’m about nine parts glad. It’s just that the other part’s got such a loud voice.`, later: `I’m up to ten parts glad about Pei, Big Brother! She beat me again! I got up off the ground and I was cheering already!` },
        ],
      },
      {
        id: "luchen_p_puppets",
        line: `Big Brother, my story’s got out! The one about the errant who goes home! There’s a puppet man doing it in the market square, with a real little bowl of soup! But he’s given the hero a beard, and he does the dog with a GLOVE.`,
        replies: [
          { say: "Go and complain!", back: `I went! With my arms folded! Then the glove saw him coming up the road, and it went mad, and a big carter next to me started howling. So I gave the puppet man a copper. It’s a very good glove.`, later: `The puppet man asked me what happens after the soup! I said nobody’s ever asked that! So I’m writing it! It’s mostly the dog getting older, and a new fence!` },
          { say: "Beards are respectable.", back: `He’s not supposed to be respectable! He’s got odd boots! I explained about the boots, and next day the hero had a beard AND odd boots. He doesn’t look like anyone now. But he does look happy to be home.` },
        ],
      },
      {
        id: "luchen_p_river",
        line: `This summer I’m going to swim the river at Willow Ford, right across, and I’ve started already! I practise in the big rain barrel! I can do eleven breaths with my face in! The only thing is, the barrel hasn’t got a middle, and that’s the part I’m scared of.`,
        replies: [
          { say: "I’ll swim beside you.", back: `You would? On which side? The deep side? *He has got hold of your sleeve.* Then I’m not scared of the middle! I’m only scared of the beginning, and that’s about a foot deep!`, later: `I went into the pond up to my chin, Big Brother! I stood there and said the whole oath! A frog sat on me! I think that’s a good sign!` },
          { say: "Why that river?", back: `Master jumped in after me three summers running, and he never said that he couldn’t swim either. I only worked it out last winter. He just JUMPED! So I’m going across for both of us.`, later: `The innkeeper at Willow Ford remembers Master! He says, “The old fool who kept falling in?” Falling in, Big Brother! That’s what Master told people!` },
        ],
      },
    ],
  },
};
