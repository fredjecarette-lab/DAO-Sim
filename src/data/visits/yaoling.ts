import type { VisitWords } from "./types";

// Yao Ling when you go to her: barefoot, up to the wrists in something, and halfway through a conversation with somebody rooted.
const TERRACE = { art: "halls/herb_terrace_3", name: "The herb terrace" };
const TOWER = { art: "halls/scripture_tower_3", name: "The reading room" };
const GROVE = { art: "spots/pine_grove", name: "The cut slope" };

export const VISIT_YAOLING: VisitWords = {
  id: "yaoling",
  home: TERRACE,
  hello: {
    morning: [
      "Good morning! Step over that. He’s only just got to sleep, he’s a night-scented one.",
      "You’re dewy, Sunlight! It suits you. You ought to stay out all night more often.",
      "There you are. I’ve had breakfast, I had the sun off that wall. There’s still some on the left, if you’d like it.",
    ],
    day: [
      "Take your boots off and come and stand in this bit. It’s just how I like it.",
      "Ooh, good, a tall one! Hold up your arm? No reason. I’ve got a bean that’s run out of pole.",
      "I was having the most boring talk with a turnip. You’ve saved me. Pretend that it’s urgent.",
      "Mind the string! It’s so the peas know where they’re going. I tripped on it four times, so now I do too.",
    ],
    night: [
      "Shh, they’re shut. You can talk to me, though. I don’t shut until somebody makes me.",
      "I was sitting here being dark. It’s lovely. Come and be dark as well.",
      "Is that you, Sunlight? You do come out at funny hours, for a sun.",
    ],
  },
  back: [
    "You’ve only just gone! Did you blow back? Seeds do that, if it’s gusty.",
    "Twice in a day! The marrows owe me a slug. They said you wouldn’t.",
  ],
  scenes: [
    {
      id: "yaoling_vs_scarecrow",
      place: TERRACE,
      hour: "day",
      find: "In the middle of the millet Yao Ling’s standing on one leg with her arms straight out. She has sparrows all along both of them, like washing. There’s a crow on her head, and something small and brown on the end of her nose, which she’s looking at with both eyes. “Shoo,” she tells it, lovingly. “I’m frightening them, Sunlight. It’s the scarecrow’s day off! He’s done nine years, and he’s never once sat down.” The crow leans over and eats the seed out of her sleeve. “He’s in my bed,” she says. “I tucked him in. Do I look dreadful enough?”",
      answers: [
        {
          label: "Take the next row. Arms out.",
          tone: "righteous",
          reply: "You put your arms out among the beans, and try to look like something that has happened to birds before. It works. In no time there isn’t a sparrow within twenty yards of you. “You’re so GOOD at it,” says Yao Ling, rather sadly. She starts to come over, a very little at a time, so as not to spill anybody, until the ends of her fingers just touch the ends of yours. You stand like that. By and by there’s a tickle. The bravest one’s walking across.",
          later: "The scarecrow’s back at work. He says that you filled in very nicely for him, only you’ve got too much face.",
        },
        {
          label: "Go and look in on the invalid.",
          tone: "neutral",
          reply: "He’s in her bed with the quilt up to where his neck would be. His hat’s on the bedpost, and there’s a cup of rainwater put where he could reach it. “How IS he?” she calls up from the millet. You look at him. He’s got one button and a knot. You call back that he hasn’t touched his water. “He won’t, he’s proud,” shouts Yao Ling. You’ve got as far as the door before you go back, and draw the blind, so that the sun won’t be in his button.",
          later: "The scarecrow asked after you! Well, he leaned. He doesn’t lean for just anyone, Sunlight, he’s only got the one pole.",
        },
        {
          label: "Tell the crow whose field this is.",
          tone: "demon",
          reply: "You tell him. The crow looks you over with one eye, and then, to be fair, with the other. He says something short. All along both arms the sparrows get down, one after another, and go and sit on the fence with their wings folded. “Oh!” says Yao Ling. “He’s ever so sorry. He’d been told that it was only MINE.” Then he flies over and settles on your shoulder, and wipes his beak on your collar, twice, like a man putting his seal to it. You have to go to the noon council with him.",
        },
      ],
    },
    {
      id: "yaoling_vs_rain",
      place: { art: "halls/herb_terrace_3", name: "The glasshouse steps" },
      hour: "night",
      find: "First it’s the rain that wakes you, and then it’s crockery. When you get down there the terrace steps are covered with flowerpots, top to bottom, and Yao Ling’s coming backwards out of the glasshouse, wet to the skin, with one more under each arm. “It’s the first WARM one!” she says. “They’ve been under a roof since autumn, and they can HEAR it, Sunlight! Can you imagine? There’s three hundred and six of them, and it’s going to stop by two.” She blows the water off her upper lip, and she looks at your arms.",
      answers: [
        {
          label: "Carry pots until it stops.",
          tone: "righteous",
          reply: "You do a hundred and forty. She does the rest, and introduces each one of them as you pass in the doorway. The last is a cactus who’s changed his mind. You’ve just got him down on the bottom step when the rain goes off across the valley, as if somebody had called it. You sit down where you are, both of you, soaked, in among them all. It isn’t quiet. There’s a tiny ticking, from every side. “That’s them swallowing,” whispers Yao Ling. She takes up her hair in both hands, and wrings it out over the cactus.",
        },
        {
          label: "Lift the roof off the glasshouse.",
          tone: "demon",
          reply: "It’s heavier than it looks. You get your shoulder under the ridge, and something goes ‘pung’, and then the whole of it’s up in the air, and you walk it over and set it down on the cabbages. The rain goes in all at once. You never heard such a noise. Yao Ling’s in the middle of it with her arms up and her mouth open, turning round and round, with two hundred ferns going mad about her knees. “I’ve been taking them out by the DOOR,” she says, when she can. “For eight YEARS, {name}!”",
          later: "They ask for you now whenever there’s a cloud. “Is he coming? Is the lid coming off?” I’ve had to be quite firm with the ferns.",
        },
        {
          label: "Tip your head back. Taste it.",
          tone: "neutral",
          reply: "She stops with a pot on each hip. “What’s it of?” Slate, you think. A bit of iron. “That’s the north,” says Yao Ling. “What else?” She puts down the pots so as to check. Standing beside you, with her tongue out and her eyes shut, she finds wet sheep, and somebody’s chimney, and a mountain that you’ve never seen. Then it stops. There are forty pots out. Two hundred and sixty-six of them missed it. You hear her through the glass afterwards, going from shelf to shelf, telling them all about it, and doing the thunder.",
        },
      ],
    },
    {
      id: "yaoling_vs_herbal",
      place: TOWER,
      find: "“BITTER!” says somebody behind the shelves. A page turns over, and turns back. “BITTER, it says!” Yao Ling’s on the floor with the great Imperial Herbal across her knees and ink on her chin. It’s open at Fungi. There’s a fine old woodcut of a lingzhi on a cliff, with little dotted lines to show where one cuts. “That’s me,” she says. “They’ve got my crooked side. ‘White Cliff Lingzhi. Flavour bitter. Best sliced.’” She goes on to the end, with her finger under the words, and there the finger stops. “‘No other properties,’” she reads.",
      answers: [
        {
          label: "“Read me what it ought to say.”",
          tone: "righteous",
          reply: "You find a brush. She thinks for some time, looking at the woodcut as you might at somebody you’d been at school with. “‘Hums,’” she says. You write that down. “‘Good in a fog.’ I was, you know! There was a shepherd who’d come and sit by me until it lifted. ‘Held a wet moth for an entire night.’” It fills the margin, and goes round the corner, and over on to Ginger. “She won’t mind,” says Yao Ling. When it’s done she blows on the ink, and gives the old picture a pat, on its crooked side.",
          later: "A scholar’s written to the tower! He wants to know where a person might find the lingzhi that hums. I don’t know what to wear, Sunlight.",
        },
        {
          label: "“Look up ‘Human’.”",
          tone: "neutral",
          reply: "She licks her finger. Horsetail. Hop. Hyssop. She turns back, and looks behind the page. “You’re not IN it! They’ve left you out! That’s so RUDE!” There’s a blank leaf at the end, and she draws you there, with roots. She does your ears with a great deal of care. ‘Grows almost anywhere,’ she puts underneath. ‘Wants turning. Likes to be told it’s doing well.’ You ask what it says for flavour. She takes hold of your thumb and gives it a very quick lick. “Toast,” says Yao Ling, writing.",
          later: "I’ve been adding to your page in the big Herbal. Under ‘Pests’ I’ve put paperwork.",
        },
        {
          label: "“Bitter? I’d have to check.”",
          tone: "demon",
          reply: "Yao Ling looks up at you. The page goes over by itself. Then she pushes back her sleeve, taking her time, and holds out a wrist with a green vine painted round it. “It’s only for the book,” she says. You’re thorough. “Almonds,” you tell her at last. “And rain.” She puts that in the margin, very small, and the brush isn’t altogether steady. “It says ‘best sliced’, too,” she says. “The book’s wrong about a good many things.” “Mm-hm.” She draws up her knees to make room for you behind the shelf. “We’d better go through it line by line.”",
        },
      ],
    },
    {
      id: "yaoling_vs_stumps",
      place: GROVE,
      hour: "day",
      find: "There’s an old man standing in front of a stump with his cap in his hands. Yao Ling has him by the elbow. “Out loud,” she whispers. “I feel a fool,” the old man whispers back. He’s called Kuang. He has cut wood for the sect for fifty-one years, and this morning he stopped; and he thought that he’d like to go round and say thank you to them. She’s doing the introductions. They’ve done eleven. “This one’s a bit deaf,” says Yao Ling. Then they both look round, and there you are. Old Kuang goes scarlet, and claps his cap back on.",
      answers: [
        {
          label: "Bow to the stump yourself.",
          tone: "righteous",
          reply: "Kuang looks at you, and at the stump. The cap comes slowly off again. “That’s the main beam of the east hall,” he tells you. “Went up the year of the floods. Straight as a parting.” You’ve sat under it every week of your life here, and never looked up. So you thank it for the roof. He says his piece after you, gruffly, and goes on to the next, and he has something to tell you about that one, too. By the twentieth he isn’t whispering. By the fortieth they can hear him down at the gate.",
          later: "I looked up at that beam in the east hall, Sunlight. I’d never said hello! It’s having a lovely time. It likes the arguments.",
        },
        {
          label: "“Which was the best of them?”",
          tone: "neutral",
          reply: "He doesn’t need to think. He takes you half a mile round the hill, and it isn’t a stump. It’s a great crooked pine, still standing, with an old axe-cut in it at the height of his knee, healed over like a mouth. “I’d spat on my hands,” says Kuang. “And there was a nest in it. So I said that I’d come back.” “When was that?” “Thirty-eight years ago.” Yao Ling has her cheek against the bark. “She’s been WAITING for you!” she says. “She’s got nine nests in. She didn’t know how long you’d be!”",
        },
        {
          label: "“Give me the axe.”",
          tone: "demon",
          reply: "They both look anxious. You take it, and swing it once, and it goes into the stump up to the shoulder, with a sound like a door closing. It would take six men and an ox to get it out. “There,” you say. “That’s retired as well.” Old Kuang looks at it. His hands open, and shut. He can’t help it, he takes hold of the haft and gives it a heave, only to see; and then he begins to laugh, and he has to sit down on the beam of somebody’s barn. Yao Ling hangs his cap on the end.",
          later: "Old Kuang’s planted one! He’s seventy-three. I said, “You do know how long it takes?” And he said, “Do I look busy?”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yaoling_v_rhubarb",
      ask: "Who’s the rudest plant up here?",
      line: "Rhubarb. *She doesn’t even have to think.* He’s in the dark shed, with a bucket on him, and he PUSHES. You can hear him at it! He creaks. And every creak’s a word, Sunlight. I had to go and ask Han Feng what most of them meant, and he went red.",
      replies: [
        { say: "What’s he so cross about?", back: "The bucket! Only, if you take it off, he goes tough and sour, and then nobody wants him. And he knows that. *She sighs.* I think that’s really what the language is about.", later: "I took the rhubarb’s bucket off for an hour, to let him see the stars. He said something that I don’t think even Han Feng’s got." },
        { say: "Take me to meet him.", back: "It’ll have to be at night! It’s got to be pitch black, and you mustn’t giggle. He gets so much worse if you giggle. *She’s giggling already.* And wear something that you don’t mind being sworn at in." },
      ],
    },
    {
      id: "yaoling_v_shed",
      after: "yaoling_v_rhubarb",
      by: 1,
      ask: "Is it dark enough for the rhubarb?",
      line: "It is in here! Sit down. Closer, there’s a rake. *Straw, black dark, and her shoulder against yours. And then, from under a bucket, slow, and thoroughly disgusted: crrrk.* THAT one! That’s the one that Han Feng went red about!",
      replies: [
        { say: "“Crrrk” yourself.", back: "*Dead silence, under the bucket. And after a good long time, a very small crk.* Sunlight! Nobody’s ever answered him back before. You’ve made him SHY.", later: "The rhubarb wants to know when you’re coming again. I won’t tell you how he put it. But it was the nicest I’ve ever heard him." },
        { say: "What’s the word for this?", back: "For you, and the dark, and your elbow in my ribs? *She considers it, so near that you can feel her doing it.* There’s one in Bamboo. It takes about a week to say. I’ll start it now, shall I, and you can stop me when you’re bored?" },
      ],
    },
    {
      id: "yaoling_v_leaving",
      ask: "What are you still no good at?",
      line: "Going home! I never know when. Plants don’t leave, you see. At the harvest supper everybody stood up, and I thought, what are they doing that for? And then all the chairs were on the tables, and it was only me. *She wriggles her toes.* The cook’s boy mopped round me.",
      replies: [
        { say: "I’ll come and fetch you.", back: "Would you? You needn’t say anything. You could just stand in the doorway with your coat on. I’d look up, and I’d think, oh! So THAT’S what it looks like when it’s time.", later: "I was at the beekeeper’s till past midnight. I kept looking at the door. And then I thought, he doesn’t know you’re here, you goose. So I went home as if you’d come." },
        { say: "What did the cook’s boy say?", back: "Nothing, until he’d wrung out the mop. Then he sat down by me and told me all about a girl in the dairy. *She smiles at it.* It was the best bit of the supper. You only get the real things if you’re still there after they’ve finished being polite." },
      ],
    },
    {
      id: "yaoling_v_caps",
      ask: "What did you take people for, from your cliff?",
      line: "Mushrooms! Well, you’d all got caps on! Big flat ones, little ones, one with a tassel. And I thought, look at that, they’ve got LOOSE. I was so encouraged, Sunlight. And then one hot day a man stopped right underneath me, and he took his off.",
      replies: [
        { say: "What did you do?", back: "I screamed. It takes us about a week. And he FANNED himself with it! And then he put it on again and went off up the road, whistling, and I thought, well, he must be a doctor.", later: "You’d got your hat on, crossing the yard yesterday. I know what they are now, Sunlight. I still looked to see if it was coming away at the edge." },
        { say: "Is that why you don’t wear hats?", back: "I tried one on in a shop. I looked in the glass, and I thought, ooh, there’s a nice ripe one. *A shudder goes the whole way down her, and shakes out a petal at the bottom.* I had to go outside and stand in a puddle." },
      ],
    },
    {
      id: "yaoling_v_bucket",
      after: "yaoling_v_caps",
      ask: "What else did you have wrong about us?",
      line: "Oh... one thing. There were little ones who went by, and big ones, and bent white ones with sticks. And I thought that you were three different sorts. Like oaks, and squirrels. *She isn’t being funny any more.* I’d been up there sixty years before I saw that it was the same ones.",
      replies: [
        { say: "How did you find out?", back: "There was one who had a limp, and a red bucket. She went by when she was little. And she went by when she was big. And then one morning a white one came round the corner, ever so slowly, and she was carrying... *She holds out her hand, to show you how high.* It was such a good bucket, Sunlight. It had hardly faded.", later: "I bought a bucket at the market, and I don’t need one. It’s red. I only thought that somebody ought to be seen going by with it." },
        { say: "And you still came down to us.", back: "Well, of COURSE I did! You’d got such a little time, and you spent it all going up and down that road, with your arms full. I wanted to see what was so good at the other end. *She tucks her cold feet under your knee.* It was buns. It was mostly buns, and being talked to in the evenings." },
      ],
    },
    {
      id: "yaoling_v_winter",
      ask: "I suppose that spring’s your favourite?",
      line: "Winter! *She laughs at your face.* Spring’s only shouting, Sunlight. “Look at me, look at me, marry me, I’m yellow.” In winter nobody’s selling anything. You can walk round the beds in the snow, and see what everybody’s like with nothing on.",
      replies: [
        { say: "Don’t they mind the cold?", back: "Some of them need it! The apples can’t open without. They’ve got to count a whole winter, night by night, or else they stand there in April and don’t know who they are. So when somebody’s having a horrid year, I don’t say “poor thing”. I ask what number they’ve got to.", later: "You looked like the middle of January, the other day, when you thought that nobody was about. So I’ve come to ask. What number have you got to?" },
        { say: "And what am I like, in winter?", back: "Very smart, on the side that faces the road. *She goes round behind you to look, and leans her cheek between your shoulder blades.* And at the back, out of the wind, where nobody goes, there’s all this green. I haven’t told anyone. I only come here to get warm." },
      ],
    },
    {
      id: "yaoling_v_feet",
      ask: "How do you always know that it’s me?",
      line: "By your feet! I’d no eyes for two hundred years, Sunlight, I’d got the ground. You come down harder on the left. And when you’ve been on the throne all day you walk as if it were still there, stuck on behind.",
      replies: [
        { say: "And when I’m coming to you?", back: "*Her toes curl up in the soil.* You slow down. Just by the gate. You stop, and pull your sleeves straight, and then you stroll in as if you’d been going past. The whole of the front bed knows. They’ve got a sort of song about it.", later: "You did your sleeves again! At the gate! I didn’t say anything. It was the lavender that laughed." },
        { say: "Then I’ll learn to creep.", back: "You can’t. You’d have to square it with the hillside. *She gives the earth a pat, like a dog.* The thief who came for the ginseng had put felt on his shoes. I met him at the wall with a cup of tea. He’d such a lovely light step, I’d been listening to it ever since the river." },
      ],
    },
    {
      id: "yaoling_v_blue",
      ask: "Doesn’t it trouble you, boiling them?",
      line: "I ask first. *She goes on stripping the stem.* They mostly say yes. You’d be surprised. It’s a short life, and they like to be in on things. ...There was a blue one, up at the snow line. She’d taken eleven years to flower. She said no, please. And there was a child in the village who couldn’t breathe.",
      replies: [
        { say: "What did you do?", back: "I picked her. *It’s very quiet.* He sells rope now, that boy. He’s got four of his own. He doesn’t know that there was anyone to thank, so I go up there every year, and I sit, and I tell the place what he’s been doing.", later: "I’ve been up to the snow line, to tell her that the rope man’s bought a donkey. And there’s a blue bud, Sunlight. There hasn’t been one since." },
        { say: "You did right.", back: "Shen Lian said so. She said it three times, and then she gave me a drink. *She ties off the bundle.* But I don’t think there was a right one, Sunlight. There were two people who wanted to stay, and I’d got the scissors. I’d do it again. I only want it to go on costing me something." },
      ],
    },
    {
      id: "yaoling_v_beard",
      ask: "What are you proudest of growing?",
      line: "Elder Tong’s beard. *She looks round, and comes in close.* The one who does the bells. He’s sixty-six, and he’d never been able to have one, and he did so want it, for the look of the thing. He asked me for a salve. And I thought and thought, and there isn’t a salve. So it’s cress.",
      replies: [
        { say: "Does he know that it’s cress?", back: "He thinks it’s coming in a little green! I’ve told him to wash his face twice a day, so he waters it. It’s so THICK, Sunlight. He strokes it in meetings. There was a blackbird that looked at him all the way through the Founders’ prayers.", later: "Elder Tong’s beard’s in flower! Tiny white ones. He came to find me, with tears in his eyes. He says that he’s never felt so distinguished." },
        { say: "What will you do in the autumn?", back: "I’ve got him down for barley. It’ll come in gold, and he’ll think that he’s ageing well. *She counts on her fingers.* I did wonder about beans, after. But they climb, don’t they? And he’s got quite big eyebrows as it is." },
      ],
    },
    {
      id: "yaoling_v_flat",
      ask: "What did you want most, before you had legs?",
      line: "To lie DOWN! *It comes from the soles of her feet.* Nobody ever guesses that. We’re up the entire time, Sunlight, all of us, day and night, in all that wind! I used to see people stretch themselves out on the grass under my cliff, on PURPOSE, and I was sick with envy.",
      replies: [
        { say: "And was it as good as you’d thought?", back: "I went straight to the first flat place I could find, and I lay on it for two days. It was a road. *She isn’t in the least ashamed of it.* The carts went round. An old lady put a blanket over me, and somebody left some money." },
        { say: "Lie down now. I’ll join you.", back: "On the path? With those three clerks standing there with their papers? *She’s flat on her back before you’ve got your cloak off.* Budge up. There. Now, look, it goes all the way across! You can’t ever get the whole of it in, standing.", later: "I’ve kept that bit of the path for us. I’ve put string round it, and a sign. The sign says “Full”." },
      ],
    },
    {
      id: "yaoling_v_stone",
      ask: "What do you tell the plants about me?",
      when: { chapter: 3 },
      line: "Everything! Nearly. I told the beans how you got that scar, and they’ve all grown round to the left to look. And I told the ginseng that you snore. *She’s winding a stalk round and round her finger.* There’s one thing that I’ve only told the stone.",
      replies: [
        { say: "What did you tell the stone?", back: "That I’d been quite all right before. I was, I was happy! I only hadn’t known that there was any more of it. I’d thought that was the top of the jar. *A petal’s come down, and she’s trying to fix it on again.* It’s a very good stone. It hasn’t said a word. It’s gone awfully warm, though.", later: "The stone’s told on me. It’s got lichen, in the shape of a heart. Well, it’s a sort of potato. I’ve turned it round to face the wall." },
        { say: "What did the ginseng say?", back: "“So do oxen, and people keep those.” And then she said that you’d do. She’s NEVER said that! She thought that the last Emperor was damp. *She squeezes your arm in both hands, hard.* She’d like to know if you’ve got an uncle." },
      ],
    },
    {
      id: "yaoling_v_mill",
      night: true,
      ask: "What do you listen to, afterwards?",
      line: "You. I put my ear just there, and it goes like a mill. And then after a bit it goes like a cart. *Her hand’s lying flat on your chest, under the robe, as though it lived there.* And then there’s a long road with nobody on it, and you’re asleep, {name}, and I’ve got you all to myself.",
      replies: [
        { say: "And what do you do with me?", back: "I put one leg over, so that you can’t get up and be Sovereign. And then I ask you for things. You always say “mm”. *She’s the picture of innocence.* You’ve promised me a marsh.", later: "A man’s been to measure for my marsh. You did say “mm”, {name}. I’ve a witness. He’s a moth." },
        { say: "I like the mill.", back: "So do I. I was being polite about the road. *Her laugh’s low, and it goes in under your collar. She waits, with her palm over your heart, for what she knows it’ll do.* Oh, there. Mm-hm. Somebody’s let the water in." },
      ],
    },
  ],
  favours: [
    {
      id: "yaoling_vf_hat",
      title: "A hat with a curtain",
      glyph: "笠",
      ask: "Why are your flowers in a bucket?",
      asked: "There are four white lotuses in the bucket, and Yao Ling’s on the step next to it, feeling about in her hair to see what’s left. “I went to the flower market at Willow Ferry,” she says. “I only wanted to look. But I stood still to do it, and a lady asked me how much for the big one.”\n\n“I said, oh, no, they’re mine! And she thought I meant that it was my STALL. There was a queue, Sunlight. They were all so nice about it! I’d sold eleven before I could get away, and there’s a man who’s left a deposit.” A new bud’s opening over her ear, rather nervously. She puts up her hand to cover it. “I’d like to go again,” she says. “I’d just like to be able to go out, and be shut.”",
      answers: [
        { label: "“A veil. One that opens from inside.”", tone: "righteous", reply: "“From the INSIDE?” She gives that some thought. Then she goes to the line and gets a tablecloth, and puts it on over her head, and sits down again, a small, pale, silent hill. After a time two fingers come out, and draw back the edge of it, and there’s one green eye. “Good morning,” it says. It shuts. It opens. “Oh, I DO like that,” says the tablecloth. “I’m a morning glory.”" },
        { label: "“A wide one. I’ll want to share.”", tone: "neutral", reply: "She measures you across the shoulders with a bean pole, and then she measures herself, and adds the two together, and it comes to a cartwheel. “We’ll never get in at a door!” You say that it’s for outdoors. “If it rains, then, you’re to have the dry side,” says Yao Ling. She has drawn it in the soil with a twig. There are two people under it. One’s got leaves. “And I’ll have the wet side. You’ll think that I’m being kind.”" },
        { label: "“Wear a sword. Nobody haggles with swords.”", tone: "demon", reply: "“I’d cut myself! I’d cut somebody NICE!” But you’ve hung one on her back already, and tightened the strap. She squares up to the water butt, and scowls. It’s the worst scowl that you’ve ever seen. “Was that it?” says Yao Ling. Nearly, you tell her. She does it again, until a frog puts its head out to find out what’s the matter. “How much are YOU?” she asks it, in a terrible voice. The frog goes back down." },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 14, use: "For the brim, from a cane that offered" },
        { kind: "resource", key: "mist_mint", qty: 8, use: "Rubbed in the veil. Bees think it’s rude" },
        { kind: "resource", key: "bat_leather", qty: 2, use: "A strap that doesn’t mind the wet" },
      ],
      bring: "Get weaving with her",
      made: [
        "She weaves it herself, over four evenings, and asks each cane which way it would like to go. The brim comes out as wide as a well. The veil hangs from it all round, thin and white, like breath on a window.\n\nYou wait on the hill path in the mist, as instructed. Round the bend comes a great straw hat, and somebody’s walking along inside it, in pale green, with a rose-pink sash. She’s got straps over her shoulders, and what looks like a sword and is really for dandelions. She doesn’t say a word. She comes right up to you and stops. Then a hand goes up, with a vine painted round the wrist, and the white parts down the middle, as slowly as a curtain in a theatre; and there’s Yao Ling, with one lotus over her ear, looking at you as if you were the play. “I’m open,” she says.",
        "She weaves it herself, over four evenings, and asks each cane which way it would like to go. The brim comes out as wide as a well. The veil hangs from it all round, thin and white, like breath on a window.\n\nYou meet her on the hill path, in a mist that’s making up its mind to rain. It makes it up. “QUICK!” says the hat, and you duck in under the edge. It’s like a little white room in there. There’s straw overhead, and a smell of mint, and the rain going by outside; and Yao Ling, in pale green with a rose-pink sash, with her pack on her back and a lotus just by your ear. “It fits!” she says. “I did it by your elbows!” A man comes by with a mule. All he can see is a hat with four feet. “Good morning,” he says to it. “Good morning,” say both of you.",
        "She weaves it herself, over four evenings, and asks each cane which way it would like to go. The brim comes out as wide as a well. The veil’s thin and white, and she has thrown it back over the straw, like someone who wants to see your face when she says it.\n\nShe comes down the middle of the hill path in pale green, with her rose sash tied tight, and the sword up behind her shoulder, scowling. Two carters get off the road for her. One of them takes his hat off. She gets as far as you, and holds on for as long as she can, and then it all goes to pieces. “Did you SEE? They thought that I was SOMEBODY!” She’s been to the market already. She stood still for an hour. “And a lady looked at my flower, Sunlight, and she looked at the sword, and she said, ‘That suits you.’ And then she just went away!”",
      ],
      thanks: [
        { label: "“How much for the white one?”", tone: "neutral", reply: "The veil drops shut in your face. “We’re closed,” says the hat. You wait. “What were you thinking of giving?” it says. You tell it. That takes some time, and there’s one item that makes the whole brim shake. Then the curtain’s drawn back. She takes the lotus out from over her ear herself, and puts it behind yours, and stands off to see. “Sold,” says Yao Ling. “You can’t bring it back. I’ve told the baker.”" },
        { label: "“To Willow Ferry, then. Both of us.”", tone: "righteous", reply: "She looks at every single stall, and she talks to all of the flowers, and nobody asks her for the price of anything. At the end of the row there’s a boy with one pot of plain mint, who hasn’t sold it. She buys that. She carries it all the way home in her arms, through three villages, with the veil up and her face out in the wind. “I’m only shut when I want to be,” she explains to a cow." },
        { label: "Step in under it. Draw the curtain.", tone: "demon", reply: "“They’ll see our feet,” says Yao Ling. You tell her to let them. It’s dim in there, and white, and it smells of mint, and she has hold of your collar with both hands, so that nobody could say afterwards whose idea it was. Some pilgrims come up the path while you’re about it. You hear them talking, and then you hear them stop. The feet go by rather fast. “That’s never a HAT,” says somebody’s aunt." },
      ],
      look: "travel",
    },
    {
      id: "yaoling_vf_cushion",
      title: "Shen Lian’s cushion",
      glyph: "墊",
      ask: "What are you whispering to the clover?",
      asked: "“It’s about Shen Lian’s back,” whispers Yao Ling. She has a whole skirtful of it. “It goes ‘tk’ when she gets up from the cauldron. She says that it’s the stool. I’ve ASKED the stool.”\n\n“So I thought of a cushion. A really warm one, that’d get in at the sore place and have a word. But she won’t take it, Sunlight. She won’t have anything that’s good for her! I gave her a stick once, it was beautiful, and she used it to hit the stove. She says she’s only a hundred and forty.” She picks a beetle off the clover, and sets him down on your knee for safety. “I’ve got a hundred and sixty years on her! I ought to know by now how you give a person something without her finding out.”",
      answers: [
        { label: "“Say that it’s for the cat.”", tone: "neutral", reply: "“She hasn’t GOT a cat.” You look at each other. “There’s one behind the kitchens,” says Yao Ling slowly, “who’s been thrown out of four halls.” He’s orange, and he has one eye, and they call him the Magistrate. She goes to put it to him. You can see them from the step, nodding. She comes back deeply impressed. “He wants a fish in advance,” she says. “And it’s got to be warm. He says that he’s got a back as well.”" },
        { label: "“Tell her that you worry.”", tone: "righteous", reply: "“In WORDS?” She’s appalled. “We don’t do that! She calls me fungus, and I put a flower in her inkpot, and that’s how we say it.” But she’s got the beetle in her palm now, and you hear her trying it out on him. “I’ve been worried about you,” she tells him, “and I don’t like the noise.” The beetle opens his wings and goes. Yao Ling sits up straighter. “He heard the whole of it, though,” she says. “He only left at the end.”" },
        { label: "“Bet her that she can’t sit still.”", tone: "demon", reply: "Her mouth comes open. “She’d never... how long for?” An hour, you say. “She’d do a YEAR! She sat in a snowdrift once, because Gu Wen said that she wouldn’t.” She’s hugging the clover so hard that it squeaks. “Oh, it’s so WICKED,” breathes Yao Ling. “And I’ll have to look as though I want to win! What does that look like?” You show her. She says that it looks like wind." },
      ],
      needs: [
        { kind: "resource", key: "fox_clover", qty: 15, use: "To stuff it. It stays up all night" },
        { kind: "herb", key: "goldmillet", qty: 10, use: "The husks keep yesterday’s sun in" },
        { kind: "resource", key: "fog_hare_fur", qty: 4, use: "The cover. She’ll say it’s vulgar" },
      ],
      bring: "Stuff the cushion",
      made: [
        "It comes out round and grey and fat, and as warm as something alive. Yao Ling puts it on the stool by the big cauldron. She puts the Magistrate on top. Then the two of you get down behind the ginger jars.\n\nShen Lian comes in. She looks at the cat, and the cat looks at her. “Off,” says Shen Lian. He doesn’t get off. She slides a hand in under him to shift him; and there she stops, because the hand has found out how warm it is. “Whose is this?” she says to the room. “It’s HIS!” says one of the ginger jars. Shen Lian shuts her eyes for a moment. Then she sits down, on the very edge, on account of the cat. By the time the cauldron’s boiling she’s the whole way back, and he’s in her lap. Neither of them has said a thing about it.",
        "Yao Ling goes round the outside of the Alchemy Hall three times with the cushion in her arms. Then she goes in. You hear it from the yard, all on one breath. “I’ve-been-worried-about-your-back-and-I-made-you-this-and-you-needn’t-use-it.”\n\nNothing. Somebody puts down a spoon. “Come here, fungus,” says Shen Lian’s voice.\n\nYou take an interest in the well for a while. When you do walk past the door, the cushion’s on the stool, and Shen Lian’s on the cushion, stirring, as straight as a post. Yao Ling’s on the floor, with her head leaning on that famous knee. Her eyes are pink. So are the other pair, for anybody who’s tired of life and would like to mention it. “It’s lumpy,” says Shen Lian, without turning round. “Don’t you dare touch it.”",
        "“An HOUR?” says Shen Lian. “On that? What do I get?” “All of my plum wine,” says Yao Ling, looking like wind. Shen Lian sits. She folds her arms and stares at the wall like a woman being painted.\n\nAt half past, her shoulders come down. At the end of the hour you tell her that she’s won. “Did I say that I’d finished?” says Shen Lian.\n\nShe does the afternoon. She does the next day, to make her point. That was eleven days ago. She’s won every drop of plum wine on the terrace, and she gets up from the cauldron at night without a sound. “I’m losing so BADLY,” says Yao Ling, outside the door, with both arms wrapped round herself. “I’ve got to find out who sells it. I’m going to need another barrel.”",
      ],
      thanks: [
        { label: "“She’s lucky to have you.”", tone: "righteous", reply: "“ME?” says Yao Ling. “The first thing that she ever said to me was, ‘Put that down, you don’t know where it’s been.’ And it was my own foot.” She pulls you down on to the step by the door. From inside there comes the spoon going round, and somebody being rude to a kettle. A stool scrapes back. You both hold your breath. “There!” she whispers. “Did you hear that? It didn’t go ‘tk’. I could listen to it all day.”" },
        { label: "“My throne could do with one.”", tone: "neutral", reply: "“Oh! What would you want in it? Nettles, if you’ve got to stay awake.” She walks round you, thinking. There’s a small green cushion on the throne at the next audience, and the petitioners pretend not to have noticed it. It’s perfect. It’s perfect for exactly two hours. And then something inside it starts, very gently, to push. When you get out to the terrace she’s waiting there with a plum. “It’s only peas,” says Yao Ling. “They want you to come home.”" },
        { label: "“And who looks after your back?”", tone: "demon", reply: "“Mine? Mine’s nearly new!” But she’s turned round. She gathers up all that long green hair, and draws it forward over one shoulder, and looks at you across the other. “There IS a place in the middle,” says Yao Ling, “that I can’t get to. I’ve often wondered about it.” You find it for her. She makes a sound like an old gate being given its oil. All along the bench, very politely, the clover turns to face the wall." },
      ],
    },
  ],
  enough: [
    "I’ve told you everything that’s happened since the Flood, Sunlight. We’ll have to wait for something to grow. Shall we go and do something with our hands?",
    "I’m picked clean! Come back when I’ve had some rain. Or don’t go. We could just weed.",
    "No more questions, I’ve gone all stalk. Let’s play at something, and I’ll lean on you.",
  ],
  bye: [
    "Go on. I’ll wave till you’re round the corner, and then I’ll just listen.",
    "Your boots are by the wall. There’s a snail in the left one. Be polite.",
    "Off you go and be important. I’ll keep your bit of sun warm.",
    "Bye, Sunlight! Say it to the lavender as well, or I’ll never hear the end of it.",
  ],
};
