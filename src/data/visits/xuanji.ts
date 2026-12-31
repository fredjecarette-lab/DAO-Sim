import type { VisitWords } from "./types";

// Matron Xuan Ji when you go to her: two hundred years of being walked in on, and she has never minded less than when it is you.
const PAVILION = { art: "realmhall/emerald_bamboo_sanctuary_hall", name: "The Sunken Spring Pavilion" };

export const VISIT_XUANJI: VisitWords = {
  id: "xuanji",
  home: PAVILION,
  hello: {
    morning: [
      "You’re early, young man. I’ve only got one eyebrow on. Sit down, and don’t tell me which.",
      "Mm. You’ve walked through the wet grass, and you’ve brought most of it with you. Stand on that mat and steam.",
      "Good morning. I’ve been up for hours and done nothing whatever. I’m rather proud of it.",
    ],
    day: [
      "There’s a man coming about a hedge. If you sit there, and look like yourself, he may not stay.",
      "I heard your step and I put away my knitting. Nobody’s to know about the knitting. It’s got three arms.",
      "Mm. Come round this side, where it’s warm. That side’s for people who want something.",
      "I’d just told the kettle that nobody interesting ever comes. She’ll be insufferable now.",
    ],
    night: [
      "They’ve all gone up. I was going to be sensible at the next bell. I’ve been saying it for three.",
      "Come in, my dear, and pull the screen to. The frogs are listening.",
      "I’d a shawl somewhere. No, don’t look for it. I’d only have to put it on.",
    ],
  },
  back: ["Have you forgotten your gloves? You haven’t? Then we’ll say that you did, and take our time looking.", "Mm. I’d only got as far as rinsing your cup. I’ll un-rinse it."],
  scenes: [
    {
      id: "xuanji_vs_judgment",
      place: PAVILION,
      hour: "day",
      find: "The court’s sitting, and the Matron isn’t in it. There are thirty people on the pavilion floor with their hats in their laps, and up on her cushion, with his chest out, there’s Magistrate. He’s the goose. Before him stands a man with a stolen ladder, sweating. The goose looks at him with one eye. He turns his head, and looks at him with the other. “All RIGHT,” the man bursts out. “It was me! I’ll take it back!” Someone in the last row has a shawl over her head and is eating sunflower seeds out of a twist of paper. She moves up for you. “I only went to see to the milk,” whispers Xuan Ji. “He’s done nine, young man. And nobody’s appealed.”",
      answers: [
        {
          label: "Sit down by her, and share the seeds.",
          tone: "righteous",
          reply: "It’s the best seat in the house. A miller’s wife comes up, and gets the left eye. There’s an awful stillness, and then she forgives her sister. “He never says ‘we’ll see’,” Xuan Ji remarks, cracking a seed. “I like this one,” says the old fellow in front, over his shoulder. “You know where you are with him. The old girl’s very nice, but she does go ON.” “Does she?” says Xuan Ji, enthralled. She offers him the bag. By noon she’s heard everything that’s wrong with her, she’s laughed until she has hiccups, and she’s had to hide twice in your sleeve.",
        },
        {
          label: "Go up, and lodge a complaint about her.",
          tone: "neutral",
          reply: "You bow to the bench. You state that the Matron promised you a walk by the river, nine days ago, and that there’s been no walk. A hiss goes round the floor. The goose looks at you with the left eye. You’ve nothing to hide. So he gets down, one foot at a time, and the hats part in front of him. He goes all the way to the last row. He takes the end of a shawl in his beak, and he pulls, and out from under it comes Xuan Ji, scarlet, with a seed on her lip. He doesn’t let go of her until she’s at the river.",
          later: "Your case hasn’t been closed, it seems. He was on my doorstep this morning, with that same shawl in his beak. I told him that you were a busy man. He gave me the left eye.",
        },
        {
          label: "Stare the goose down.",
          tone: "demon",
          reply: "You’ve ended wars with that stare. It’s very quiet. He gives you the left eye. He gives you the right. A bead of sweat goes down behind your ear, and you find yourself thinking about a thing that you did when you were seven, with a jar. Then the goose shuffles over. There’s just room. So there are the two of you up there, side by side, with your chests out, and they’re coming forward by the dozen now; somebody’s confessing to a barn. At the back a shawl is shaking helplessly. “Which of them’s the one that bites?” an old lady wants to know. “They take it in turns,” says Xuan Ji.",
        },
      ],
    },
    {
      id: "xuanji_vs_hiding",
      place: { art: "realmplaces/emerald_bamboo_sanctuary_conference_hall", name: "The Pill Conference Hall" },
      find: "You’ve been given a chair at the Elders’ Conference, and Elder Bo has reached his ninth point, which is moss. The Matron’s place is empty. They’ve all remarked on it. Something gives a tug at your bootlace. You let your brush fall, and go down after it, and lift up the edge of the cloth. She’s sitting there in the dark with her knees under her chin. She’s got a finger to her lips, and there’s a very small girl beside her who’s doing the same. “Hide-and-seek,” breathes Xuan Ji. “We were here FIRST. They came in, young man, and they sat down.” She holds up three fingers. It’s been three hours. “Elder Bo’s got no shoes on,” whispers the small girl.",
      answers: [
        {
          label: "Get in with them.",
          tone: "righteous",
          reply: "It’s snug, and it smells of floor polish. There are twenty-two knees. Acorn, who’s seven, shows you which ones jiggle. Over your heads somebody says that the Sovereign has withdrawn to reflect, and what an example that is, and somebody else says that he’ll withdraw as well. Xuan Ji has your sleeve stuffed in her mouth. You’re all three holding on to one another when the cloth goes up at the far end, and there’s a little boy, upside down, with a lamp. “FOUND you,” he yells. “And you! And... who’s HE?” There’s a silence overhead. “Any other business?” says the Matron’s voice, from the floor.",
        },
        {
          label: "Offer to vote for her, by bootlace.",
          tone: "neutral",
          reply: "One tug for yes, and two for no. You take your chair again. They ask what you think about the moss, and there’s one tug. “Yes,” you say. You’re against the second bell and in favour of the soup. By the twelfth point they’re turning to you before anyone’s opened his mouth; Elder Bo tells his neighbour that he’s never met such a grasp of drains. Then there’s a tremendous tug, and another, and about nine more. You rise. You support it with all your heart. It turns out to have been a cramp in her leg, and the Sanctuary has bought a ferry.",
          later: "The ferry’s come. We haven’t anywhere to put it, it’s on the third terrace. The children have got it as far as the Western Isles, and I’m told that there’s been a mutiny.",
        },
        {
          label: "“Gentlemen. Something’s under the table.”",
          tone: "demon",
          reply: "You say it pleasantly, and you go on writing. Twenty-two feet come up off the floor. Nobody would like to be the one to ask. From below there comes a long, low, scraping growl, which has got to be the small girl, and she’s gifted. Elder Bo leaves by the window. The others use the door, all at once. When the dust’s come down, a head comes out from under the cloth, with cobwebs in its combs, and then another at about the height of your belt. “He’s left his shoes,” says Acorn. Xuan Ji looks round at all the empty chairs. “I’ve wanted to do that,” she says, “for a hundred and ninety years.”",
        },
      ],
    },
    {
      id: "xuanji_vs_pan",
      place: { art: "realmplaces/emerald_bamboo_sanctuary_terraces", name: "The topmost terrace" },
      hour: "night",
      find: "There’s a light moving at the top of the terraces, where no light ought to be. It’s the Matron. She has tied her sleeves back and stood her lantern on a stone, and she’s digging. She’s humming under her breath. On the grass beside her, under a cloth, there’s something about the size of a head. “Good evening, young man,” says Xuan Ji, without turning round. “I’d be so obliged if you hadn’t seen this.” You lift a corner. It’s a saucepan. What’s in it is black, and it has set, and there’s a spoon standing upright in the middle that is never going to come out. “Xiu Yin counts them,” says the Matron.",
      answers: [
        {
          label: "“Give me the spade.”",
          tone: "righteous",
          reply: "A foot down, you hit iron. It’s a handle, and there’s another underneath. “That’ll be the millet,” says Xuan Ji, holding the lantern over. “A little to the left.” You find a frying-pan, two lids and a colander. “How does one burn a colander?” “One isn’t paying attention.” She tells you what each had been hoping to be. You lay the new one in among its friends and stamp the earth flat, and she plants a sprig on top. “Elder Lu can’t make out why the orchids do so well up here,” she says. “He’s written a paper. He thinks that it’s a vein of iron.”",
        },
        {
          label: "“What was it going to be?”",
          tone: "neutral",
          reply: "She leans on the spade. “Dumplings,” she says. “With ginger. You’d said that you liked them.” You must have said it weeks ago, going out of a door. “I thought, it’s only flour and water, there’s a limit to what can go wrong. I put the lid on, so as to surprise them.” You pick the saucepan up by its handle. “You’re not to eat it!” “I’m not burying it, either.” She holds the lantern up to look at you, and she goes on holding it up. You take the thing home under your cloak. It’s very good at keeping letters from blowing about.",
          later: "I’m told that there’s a saucepan on your desk, and an ambassador asked what it was. What did you say to him? ...You did NOT. In front of his wife?",
        },
        {
          label: "Break a piece off, and eat it.",
          tone: "demon",
          reply: "“Young man. NO.” It makes a noise like a gate. She has got the lantern right up to your face, and she’s watching you as she’d watch a child who’s been at the berries. You chew. You go on chewing. “There’s ginger in it,” you say at last. “There IS ginger in it!” says Xuan Ji. She sits down on the heap of earth. “You can TASTE it?” Nobody’s ever got as far as the ginger. You have a second piece, because it’s a matter of principle by now, and she laughs until the lantern shakes and all the orchids seem to be laughing too. You can’t feel your tongue again until noon.",
        },
      ],
    },
    {
      id: "xuanji_vs_duel",
      place: { art: "realmplaces/emerald_bamboo_sanctuary_spring_gate", name: "The Spring Gate" },
      find: "There’s an extremely old man at the Spring Gate, with a beard to his belt and a sword. He is standing in the first position of the Falling Leaf, and every so often he puts a hand to the small of his back. “Come down!” he’s shouting up at the pavilion. “Come down and face me, you tripping hussy!” The Matron has come down. She’s got a tea-cloth over her shoulder. She looks at him with her head on one side, and slowly her mouth comes open. “It can’t be,” says Xuan Ji. “QUAN? Little Quan?” And then, out of the corner of it, to you: “I ran off once, to be a swordswoman. I won one duel. I’ve never told anyone how, young man. I fell over.”",
      answers: [
        {
          label: "“I’ll hold your coats.”",
          tone: "righteous",
          reply: "You hold two coats, a stick, some spectacles and the tea-cloth. They bow, and it takes them a while to come up from it. Master Quan’s sword has rusted into its scabbard, so she lends him a broom, and takes the other one. You’ve seen a great many duels. You haven’t seen many with so much “after you”. On the ninth pass he goes down on one knee with a cry, and she’s got both arms round him before you can move. “I TRIPPED!” says Master Quan, from the flagstones, radiant. “Did you see? That’s just how she did it! I’ve been telling them for two hundred years!”",
        },
        {
          label: "“Why not settle it sitting down?”",
          tone: "neutral",
          reply: "They play for it at draughts, with a good deal of glaring. Over the second pot it comes out that he’s practised the same parry every morning of his life, in case anyone should ever fall on him like that again. “And did they?” says Xuan Ji. “Never,” says Master Quan. “It’s a superb parry.” So she gets up and trips at him, with a chopstick, and he does it, and it is. He has won. He stands there. You can see that he’s got no idea what one does on the day after. “Well,” says the Matron, setting out the pieces again. “It’s the best of three, naturally.”",
          later: "Quan’s due at the new moon. He writes that I’m to expect no mercy, and is there anything I’d like from the market.",
        },
        {
          label: "“You’ll have to get past me first.”",
          tone: "demon",
          reply: "You let him see a little of what that means. The bamboo lies down flat. Master Quan looks up at you, and it’s a long way up, and he swallows. Then he hitches his belt and comes on. He hits you on the shin with the scabbard. You go down like a pagoda. You make use of the whole path, and on the way you clutch at the bell-rope. “Good heavens,” says Xuan Ji. The old man’s hanging on to the gate and weeping for joy. She dusts you off with her face quite straight. “I’ve never seen anything so kind,” she says in your ear. “You overdid the bell.”",
        },
      ],
    },
    {
      id: "xuanji_vs_grumble",
      place: { art: "realmplaces/emerald_bamboo_sanctuary_terraces", name: "The second terrace" },
      hour: "day",
      find: "“Good morning,” says Xuan Ji. She’s lying on her front in the grass, in her good robe, with her right arm down a hole in the rocks as far as the shoulder. Three farmers are squatting round her with their hats in their hands, and she’s giving judgment on a gatepost. It seems that Old Grumble stopped at dawn. The noisiest spring in the valley gave one gulp and left off, and she came out to see if something was stuck. “And is it?” you ask her. “Oh, yes. I got hold of it at once.” She looks thoughtful. “The fact is, young man, that I’ve been here since the first bell. Because then it got hold of me.”",
      answers: [
        {
          label: "Lie down and put your arm in too.",
          tone: "righteous",
          reply: "There’s only just room. You find her wrist, and then her hand, and then, shut firmly round two of her fingers, something with a beak. It lets go of her. It thinks about you. Your nose is an inch from hers, and there’s mud on hers. “It’s making up its mind,” she whispers. It takes your thumb. “There,” says Xuan Ji to the farmers, without getting up. “Now, this gatepost.” At noon a turtle comes out by itself, as wide as a cartwheel, and gives the pair of you a look of utter contempt. It walks off across the lettuces. Down in the dark Old Grumble clears his throat.",
        },
        {
          label: "“Have you asked what it wants?”",
          tone: "neutral",
          reply: "“I’ve been telling it what I want,” she says slowly, “for two hours. Oh, how embarrassing.” She puts her cheek down on the stone. It’s so long that a wren comes and stands on her. “It came in when it was small,” she says at last. “It liked it in there. And then it grew.” So the stones have to come out, one by one, and the three farmers, who hadn’t been speaking, make a chain. By noon there’s a hole and a very large turtle, and Old Grumble’s roaring away like a drunk going home. One of the farmers is looking at the heap of stones. “That’d make a gatepost, that would,” he says.",
        },
        {
          label: "Take her by the ankles and heave.",
          tone: "demon",
          reply: "“I’m a matriarch,” Xuan Ji points out, to the grass. You heave. The farmers take hold of you, and heave as well. There’s a noise like the cork coming out of the world, and Old Grumble goes off over everyone’s heads, and the whole party arrives on the terrace below in a heap, with a good deal of warm water coming after. When you can see again, she’s sitting up among the lotuses with her hair in her eyes. In her lap there’s a turtle like a soup tureen for forty. It’s still got her by two fingers. They look at one another. “How do you do,” says Xuan Ji.",
          later: "The turtle’s moved into the bath-house. He goes in at four and stays till six. The elders have had to learn to go round him.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "xuanji_v_tea",
      ask: "What’s the worst tea you were ever given?",
      line: "It was in a very grand house. She’d been told that I was particular, poor girl, and she was so frightened that she left out the tea. It was hot water, young man, in a cup older than I am. I drank it, and I said, “What a delicate leaf.” It’s been the fashion there for forty years.",
      replies: [
        { say: "You never told them?", back: "They’ve written a BOOK on it! They warm the pot, and discuss the finish. I went last spring, and I caught her eye down the table. She’s quite an old lady now. She’s known all along. She winked at me, and I had to get up and admire a screen.", later: "She’s sent me a tin of it. The delicate leaf. It’s empty, naturally. It’s most beautifully packed." },
        { say: "That was kind of you.", back: "It was cowardly. I couldn’t think what to say, so I said something nice, and now there’s a school. *She turns the pot, so that the spout’s towards you.* One wants to be careful with a nice remark. They go off and have children." },
      ],
    },
    {
      id: "xuanji_v_headmen",
      ask: "What have you got away with for years?",
      line: "I can’t tell the headman of the second village from the headman of the fourth. They aren’t even related! Somebody told me once, sixty years ago, and I wasn’t listening. So I take him by both hands and say, “And how are THINGS?” They each think that they’re my favourite.",
      replies: [
        { say: "You could ask one his name.", back: "After sixty years? I was at the man’s wedding! I was at ONE of their weddings. *She looks positively hunted.* I made a very moving speech. I’ve sometimes wondered about the look on the bride’s face.", later: "I’ve got it, young man. One of them has a mole. I was so pleased that I went straight up to him in the market and called him by his name. It was the miller." },
        { say: "Have them both to tea.", back: "Side by side? So that one of them’s bound to say, “Speaking as headman of the...” *She puts her cup down with great care.* That’s wicked. That’s really very low. Would you sit in between, and drop a spoon, if I give you a look?" },
      ],
    },
    {
      id: "xuanji_v_look",
      after: "xuanji_v_headmen",
      ask: "That look of yours. Is it just bad eyesight?",
      line: "Which look? *She gives it to you: level, slow, from under the lids. Strong men have confessed to it.* ...Mm. I wondered when somebody would ask. I can thread a needle, my dear, and spot a lie across a teapot. But past the end of the table you’re all soup. I’m only trying to see who’s come in.",
      replies: [
        { say: "What do you see, when it’s me?", back: "Something tall and dark, that stands as if it were just leaving. I’d know it anywhere. The rest of the soup gets out of its way. Come here. No, nearer. There, now I’ve got the eyebrows. I’d been missing those.", later: "Stop there, in the door. *She does the look.* Yes. That’s you. I’ve only been wrong about it once this week, and that was a coat." },
        { say: "Elder Lu could grind you a lens.", back: "And see them all properly? *She’s honestly alarmed.* Half my reputation’s in that look. A bandit gave himself up to it once, from forty paces, with his hands in the air. He said that he couldn’t bear it any longer. I’d thought that he was a cow." },
      ],
    },
    {
      id: "xuanji_v_talkhim",
      ask: "Do you still talk to Song Heng?",
      line: "Now and then. On the way back from the bath-house, where one might only be humming. I give him the news. He never cared for news. *She watches the steam.* I told him about you, young man. I did it by degrees, as one tells a man what one paid for a hat.",
      replies: [
        { say: "What would he have said to me?", back: "He’d have asked you to hold the other end of a string. He asked everybody. Envoys. An abbot, once. He wasn’t being rude, he’d generally got hold of a string. But I noticed that he never asked anyone back who’d said, “What for?”", later: "I came across it, young man. The string. It was in with the candle-ends. I haven’t done anything about it. I only thought that I’d mention it." },
        { say: "What did you leave until last?", back: "That you make me laugh. *She takes a long time over the lid of the pot.* Handsome, I said, and a shocking reputation, and I said all that quite easily. Then I got to the other, and I stood about by the towels. He’d worked so hard at it, you see. He’d only got the four jokes." },
      ],
    },
    {
      id: "xuanji_v_string",
      after: "xuanji_v_talkhim",
      by: 0,
      ask: "Give me the other end of that string.",
      line: "*It’s in her sleeve.* It’s only twine. You’ll see that it’s got a knot at every arm’s length. He laid out the whole of the groves with this, and it’s why they go in circles. Stand over there, by the pillar, and hold it at your belt. I ought to tell you what it’s... No. You weren’t going to ask.",
      replies: [
        { say: "Hold it, and give it a tug.", back: "*From the far end of the pavilion there’s a small tug back. She’s gone right round behind the screen.* Mm. It’s straight! Look along it. It’s as straight as a rule. A hundred and forty years, my dear, and I never once saw that string straight. ...Don’t let go just yet.", later: "It’s still up, you know, our string. I’ve hung a tea-cloth on it. If anyone asks, that’s what it’s for." },
        { say: "Walk along it, to her end.", back: "You’re meant to stay where you’re put. *You’ve come up to her knot by knot, winding it over your hand, and there’s less and less of it.* He never thought of that. He’d stand at his end and shout. ...Well. We’ve measured this bit. It’s no distance at all." },
      ],
    },
    {
      id: "xuanji_v_slide",
      ask: "What do you do when nobody’s looking?",
      line: "I slide. *She looks behind her first.* In my stockings, along the back passage, when they’ve all gone up. One takes a run at it from the linen room. I’ve done it ever since I was the kettle girl. One wants to be careful at the end, though. There’s an ancestor.",
      replies: [
        { say: "Show me.", back: "What, now? *One slipper’s off already.* Then stand down there by the screen, and catch me if I go on past the ancestor. I said catch, young man, I didn’t say hold. ...Well. Catch me first, and then we’ll see about it.", later: "I got as far as the ancestor again. He’s got a chip out of his hat. I’ve told Elder Lu that it’s the damp." },
        { say: "Does anyone know?", back: "I’d have said not. But that floor gets waxed, just the one strip, right up to the ancestor and no further. And there’s a cushion tied to his knees. *She rests her cheek on her hand.* I’ve never gone into it. I’m so afraid that it’s Elder Lu." },
      ],
    },
    {
      id: "xuanji_v_dawn",
      ask: "Do you ever get tired of the sunrise?",
      line: "I’ve seen eighty thousand of them, and I could name you nine that were any good. People climb all this way for it. They hold hands. I stand just behind them, being moved, and I’m thinking about pillowcases. *She lowers her voice.* It’s pink, young man. It’s nearly always pink.",
      replies: [
        { say: "Tell me about one of the nine.", back: "There was a cow in it. She’d got up on the ridge, goodness knows how, and the sun rose exactly behind her. She’d a great gold ring all round her, like something on an altar. And she looked at us, and she lifted up her tail. *Her mouth’s quivering.* We’d a party of nuns.", later: "There’s been a tenth, young man! The cloud opened, and one great beam came down on Elder Lu, and he was in his nightshirt, telling off the goose." },
        { say: "Then stay in bed tomorrow.", back: "And who’d... *She stops, and thinks it through to the end.* It’d come up by itself, wouldn’t it? I’ve never tried. I’ve gone out there every morning of my life as if I had it on a rope.", later: "I lay in. It came up without me, I could hear it doing it. Nobody had noticed but the cockerel, and he’s been unbearable." },
      ],
    },
    {
      id: "xuanji_v_scuttle",
      ask: "What do the spring orphans say about me?",
      line: "They’ve got a game. One of them’s the Villain of Cloudpeak, and he wears the coal-scuttle. He comes to eat the village. They beat him with a broom until he’s sorry, and then he gets soup, and has to live in the cupboard. They have the most dreadful quarrels, young man, about whose turn it is to be you.",
      replies: [
        { say: "Why would they want to be me?", back: "I’d thought that it was the soup. So I asked Acorn, who’s seven, and she said, “He’s the only one who gets carried in.” *She sets a cup straight on its peg.* It takes six of them. They’re extremely careful of his head.", later: "The orphans want to know if you mind about the broom. They’ve had a meeting. They could do it a bit softer, and give you the soup first." },
        { say: "A coal-scuttle seems harsh.", back: "It’s a promotion. It was a bucket, until they’d met you. Acorn said that it wasn’t handsome enough. So they’ve polished up the scuttle, and it’s got ears. *She looks you over.* I don’t know why ears. I had quite a good stare at you afterwards, in case I’d missed something." },
      ],
    },
    {
      id: "xuanji_v_lying",
      ask: "How can you tell when I’m lying?",
      line: "You get helpful. The worse it is, the more you tidy. You’ll tell me that everything’s quite all right, and there you are, lining up my spoons. I’ve seen that whole tray put in order, young man, largest to smallest, on the strength of something you said was nothing much.",
      replies: [
        { say: "And when I’m telling the truth?", back: "You look annoyed. You look as if someone had been through your pockets. *She smiles at you over the rim.* You were simply furious when you told me that you liked it here. I went about with it the whole day, like a woman with a new hat.", later: "You straightened my cushions, last time, as you were going. I noticed. I shan’t ask, my dear. I’ve just sat down on the other one, and I’ve got all day." },
        { say: "What do you do, when you lie?", back: "I? I’m hopeless at it, I’ve such an honest face. I don’t believe that I do anything at all. *She’s picked up the pot, and she’s filling your cup. It’s full. She goes on filling it.*" },
      ],
    },
    {
      id: "xuanji_v_donkey",
      ask: "What did you buy with your first wages?",
      line: "Half a donkey. *She has been hoping for years that someone would ask.* The front half. There was another kettle girl, called Lan, and she had the back. Eleven coppers, it took us. I fed him, and Lan said that she’d got much the worst of it. We called him Both.",
      replies: [
        { say: "Who decided which way he went?", back: "That was always the trouble. I’d call, and she’d push. We were late for everything for nine years. And then he bit an abbot of the White Crane, at my end, so that I’d to write the letter. Lan put a line at the bottom. “The back is sorry as well.”", later: "I’ve found Both’s halter! It’s been tied round the pickle crock for a hundred years, and I’ve looked at it every day. I gave it a rub, and I put it back. It’s holding down the lid." },
        { say: "What did you do with him?", back: "Do? We hadn’t anything for him to carry. We only wanted to own something that was bigger than a kettle. *She draws him on the table with a wet finger, mostly ears.* On our free day we’d walk him up to the ridge, and all three of us would sit down. He liked a view." },
      ],
    },
    {
      id: "xuanji_v_lan",
      after: "xuanji_v_donkey",
      ask: "What became of Lan?",
      line: "She got old. *She says it quite lightly.* She married the ferryman, and her hair went white, and mine didn’t. We were both so NICE about it. She’d say, “You look well, Ji,” and I’d say, “It’s only the lamp.” Forty years of that. Everyone asks me about my husband, young man. Nobody’s ever asked about Lan.",
      replies: [
        { say: "I’m asking. What was she like?", back: "Rude! Oh, she was rude. She’d a laugh like a drain. We’d one blanket, and she’d kick me, and she’d say, “Shove up, Ji, you’re not the Queen of Heaven.” *It takes her a moment.* I’ve had a good many titles since. But nobody’s told me to shove up.", later: "Shove up, young man. *She sits down on half of your cushion, and gives you a push with her hip.* There. I only wanted to know if I could still say it." },
        { say: "Did you ever stop being nice?", back: "Once. She was seventy, and she threw a slipper at me. “Look at your NECK,” she said. “You might have the decency to get a wattle!” So I threw it back. We laughed until we’d to be helped up. *Her hand’s at her throat.* We’d four good months, after that slipper." },
      ],
    },
    {
      id: "xuanji_v_vegetable",
      ask: "What do you think about, when a petitioner drones?",
      line: "I decide what vegetable they’d be. *She checks the doorway.* The magistrate’s a leek. There’s a very fine family of turnips from the fourth village. Once I’ve got it, I can look at them with real affection for as long as they like. The Alliance’s envoy was here all yesterday, and I couldn’t get past celery.",
      replies: [
        { say: "And what was I?", back: "A chestnut. In the burr. You sat there with your spikes out, and glared at my cups, and I thought, oh, my dear, who’s been treading on you? *She pours for you, up to the brim.* I put you by the stove, if you remember. That’s how it’s done. One only has to wait for the pop.", later: "I had to give judgment on a chestnut tree this morning. Whose side of the wall. I’m afraid I smiled the whole way through it, and now they both think that they’ve won." },
        { say: "What vegetable are you?", back: "Ginger. All knuckles. One’s left at the back of the shelf for years, and somebody says, “Is this still good?” *She gives you a sidelong look over the pot.* And it is, young man. It’s a good deal hotter than they’d been expecting." },
      ],
    },
    {
      id: "xuanji_v_wager",
      ask: "Did the valley talk, when I kept coming back?",
      when: { chapter: 3 },
      line: "Talk? They were laying money! Old Mother Ge kept the book, at the wash-house. “Comes again by the full moon.” “Gets the good cup.” They’d a boy up the tree outside my gate. I came out one morning, and there were eleven women all beating the same sheet. I was very stern with them. I’d five coppers on it myself.",
      replies: [
        { say: "On what, exactly?", back: "That you wouldn’t come back. *She’s busy with the tea-strainer.* At nine to one. I thought, well, then, I’d at least have the forty-five coppers. I’ve never been so pleased to lose anything. I paid up that same day, and Mother Ge bit every one of them.", later: "Mother Ge’s opened another book, and I’m not to know what’s in it. But three separate women have asked me, quite carelessly, for the size of your feet." },
        { say: "Who won, in the end?", back: "The boy in the tree. He’d put down a button. “He’ll trip on the top step, for looking at her.” They gave him thirty to one. *She’s enjoying this extremely.* He’s bought a calf. I never saw it, young man, that’s what I can’t get over. I’d gone in to see about the cup." },
      ],
    },
  ],
  favours: [
    {
      id: "xuanji_vf_cloak",
      title: "The walking cloak",
      glyph: "嶺",
      ask: "What did that pedlar say to upset you?",
      asked: "“He didn’t upset me. He’s entitled to his opinion.” She’s wiped the same cup four times.\n\nThere’s a tea-house on top of Crow Ridge, it appears, a shed with a roof, where the drovers stop. And the pedlar had sat there on her own cushion, with her own second picking in his hand, and he’d said that it was very nice. He’d said that it was NEARLY as good as Crow Ridge. “I’m glad for the drovers,” says Xuan Ji. She hangs the cup on the wrong peg. “I can’t go up and try it. They’d sweep. Somebody would make a speech. I’ve not been handed a cup of tea as if I were just anyone since... Mm.” She looks out at the ridge. It’s a good way up. “It’s a day’s walk,” she says. “I only happened to ask.”",
      answers: [
        { label: "“You’ll want a disguise. With a hood.”", tone: "neutral", reply: "“I shall want a limp,” she says at once, and tries one, round the table. She adds a cough. “I’m a widow from the salt coast, with a bad son.” “What’s he called?” “Never you mind what he’s called! He broke his mother’s heart.” She stops at the window to think about him. By the time the pot’s empty he has gambled away a fishing boat and married a contortionist, and she’s decided that on the whole she forgives him." },
        { label: "“I’ll walk up with you.”", tone: "righteous", reply: "“It’s steep,” she says. “And I stop. I look at things. I was a great trial to Song Heng on a hill. He’d be up at the top, shouting down to me about the view.” She looks you over, from the boots. “You wouldn’t go on ahead?” You wouldn’t. She hums a little. “Then I’d better have a stick, young man, to lean on,” says Xuan Ji. “So that it won’t look as though I’m leaning on you.”" },
        { label: "“What if it IS better than yours?”", tone: "demon", reply: "There’s a terrible hush. Even the kettle goes off the boil. “Then I’d be glad,” says Xuan Ji. You go on looking at her. “I’d have it pulled down,” she says. “I’d send them a goat with a cold.” She puts her fingers to her lips, quite shocked. She’s silent for some time behind them. “I’d want to know how it was done,” she says, in another voice altogether. “I’d sit down on the floor, and I’d ask her.”" },
      ],
      needs: [
        { kind: "resource", key: "yak_wool", qty: 8, use: "The cloak. It’s always winter up there" },
        { kind: "resource", key: "ravine_lichen", qty: 12, use: "Boiled, it’s the green of a hillside" },
        { kind: "resource", key: "ravine_oak", qty: 2, use: "A stick, with some character to it" },
      ],
      bring: "Fasten it at her throat",
      made: [
        "You set out before it’s light. The cloak’s the green of the hill itself. She’s got the hood up and the stick in her fist, and by the first milestone she’s limping on the wrong leg.\n\nIt’s a shed with a roof, right on the edge of the crag, and the sun’s coming up behind it. A big cross young woman is banging down bowls. “Not there, Granny, it’s wet. THERE. What’s wrong with your leg?” “Which?” says the widow from the salt coast. She gets a bowl put in her hands, and the young woman’s off to the next man without a backward look. Xuan Ji sits there and holds it. The hood has slid down, and she hasn’t noticed. “She didn’t even look at me,” she tells you in a whisper, as if she’d been given the ridge and everything on it.",
        "It’s a day’s walk, and it takes you a day and a night. She stops for a beetle. She stops for a gate, and for a view that she says is the same as the last one but better brought up. You don’t go on ahead.\n\nYou come up to the shed on the crag just as the sun does. She’s in a cloak like a piece of the hillside, with the hood back and her hair coming down. A big cross young woman looks up from her bowls. “You took your time,” she says. “Yes,” says Xuan Ji. “Wasn’t it lovely?” “That your husband?” She turns to see who’s meant. She has had your arm since the third milestone, and it’s you who’s carrying the stick. “He’s minding that for me,” says Xuan Ji with dignity, and she takes it back.",
        "You’re there by sunrise. It’s a shed with a roof, hung on the edge of the crag, and a big cross young woman bangs a bowl down in front of Xuan Ji without looking at her. The Matron puts back her green hood. She drinks. She holds the bowl out for more, and drinks that.\n\n“It’s better,” she says. “Young man. It’s BETTER.” She’s got her stick, and she’s gone round behind the counter. “Customers that side, Granny.” “What IS it? Is it the leaf?” “That? That’s sweepings,” says the young woman. “It’s the hill. You’ve been up the hill, haven’t you? They’ve all been up the hill.” Xuan Ji looks at the bowl. She looks back down the road, the whole cold length of it. Then she begins to laugh, and has to hang on to the roof-post.",
      ],
      thanks: [
        { label: "“How was it, Granny?”", tone: "righteous", reply: "“Hot,” says Xuan Ji. “It was hot, and it was wet, and it was a copper.” She’s coming down the road with the cloak blowing out behind her, poking at things with the stick. She had paid for it herself. She’d had to be shown which was the copper. “And when I got up to go,” she says, “she told me to mind the step.” She walks along for a while. “I’ve told ten thousand people to mind the step. I never knew that it was so nice.”" },
        { label: "Ask for the same again.", tone: "neutral", reply: "“It’s a copper,” says the young woman, “or you can wash up. I’m all on my own.” So you wash and Xuan Ji dries, at the back of a shed on top of the world, forty drovers’ bowls. She does it beautifully. “You’ve done this before, Granny.” “Kettles,” says Xuan Ji. “Ten years.” “Hm,” says the young woman, giving her a proper look for the first time. “Well. If you’re ever short of work.”", later: "I’ve been offered a position. On Crow Ridge. Three coppers a day and my dinner. I’ve got it in writing, and I take it out and look at it when Elder Lu’s being respectful." },
        { label: "“Tell her who you are.”", tone: "demon", reply: "There’s a gleam. She goes up to the counter and leans her stick on it. “I’m Xuan Ji,” she says, “of the Sixty Springs.” “Course you are,” says the young woman. “And he’s the Emperor. That’s two coppers.” You’ve seldom seen anybody so happy. She tries it again halfway down, on a drover. “I am the Matron of the Emerald Bamboo Sanctuary,” she tells him. “Bless you, dear,” says the drover, and he gives her half of his onion." },
      ],
      look: "travel",
    },
    {
      id: "xuanji_vf_bolt",
      title: "A bolt for the pantry",
      glyph: "閂",
      ask: "Why were you in with the onions?",
      asked: "“I was counting them,” says Xuan Ji. There’s a cobweb in her hair.\n\nNo door in the pavilion has a lock. It’s the oldest law they’ve got: anyone may walk in on the Matron, at any hour, to ask her anything. They walked in on her wedding night, about a ram. They walked in on her bath, until the hot spring got a bolt, and that was for the sake of the abbots. “I don’t mind it,” she says. “It’s what I’m for. Only now and then I like to stand in there until I can hear myself breathe.” She pulls the cobweb off, and looks at it. “I have to hold the handle, you see. One can’t sit down.” And presently: “That bolt’s on the INSIDE, you know. I go down in the evening, sometimes, and slide it to and fro.”",
      answers: [
        { label: "“A bolt, and a chair to go with it.”", tone: "righteous", reply: "“A CHAIR,” she says. It had never entered her head. She looks into the pantry, and you can see her trying it next to the flour bin, and then under the shelf, and then, with a very daring movement of her hand, bang in the middle. “With arms?” “With arms.” She’s quiet for a while. “I wouldn’t DO anything in it,” says Xuan Ji. “I’d like that to be understood. I shouldn’t so much as knit.”" },
        { label: "“Hide it. Make the door a shelf.”", tone: "neutral", reply: "“So that there isn’t a door?” She’s thinking of Elder Lu, who’d have to go and look it up. “With jars on it,” she says. “Dull ones. Something that nobody would ever reach for.” You go through the stores together. She settles on the pickled burdock. There are nineteen jars of it, all of them presents, and every one from somebody who’d sworn that it was a treat. “I knew that they’d come in,” says Xuan Ji." },
        { label: "“I’ll stand outside and growl.”", tone: "demon", reply: "“Would you?” You show her. The cat leaves. Somewhere along the passage a petitioner thinks better of it. She’s holding on to the doorpost, laughing without a sound. “All day? You’d get hungry.” “I’d be next to the pantry.” It sets her off again. She has to wipe her eyes on her sleeve. “I’d better have the bolt as well, though,” she says presently, to the latch. “For when you’re away. I’d only stand there missing the growl.”" },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 3, use: "The bolt. Small, and quite firm about it" },
        { kind: "resource", key: "pine_resin", qty: 4, use: "So that it slides without a sound" },
        { kind: "resource", key: "camphor_wood", qty: 6, use: "A door that’s thicker than an excuse" },
      ],
      bring: "Fit the bolt",
      made: [
        "It goes home with a click that you feel more than hear. You’re on the outside, and she’s on the inside. There’s a creak, which is the chair. After that there’s nothing.\n\nA clerk comes along with a question about eels. He tries the handle. He tries it again, and turns round to you with enormous eyes. “Is she ILL?” “She’s busy,” you tell him. “What with?” You both listen. It’s very faint: a long, low, contented sort of hum, with no tune to it at all, like a hive with the sun on it. “That,” you say. The clerk takes his hat off. He sits down next to you, against the wall. After a while he says that it wasn’t really about eels.",
        "There isn’t a pantry any more. There’s a wall with nineteen jars of burdock on it, and the Matron’s behind that.\n\nThree people walk straight by. Elder Lu stops, takes down a jar, reads the label, shudders and puts it back. When he’s gone, the jar moves an inch to the left. There’s an eye behind it. “I can hear EVERYTHING,” it says, in rapture. “They think that I’m in the garden! The cook says that I’ve got lovely hands and I’m dreadful about the eggs.” “Are you?” “I AM dreadful about the eggs.” Somebody’s coming; the jar slides back. A moment later a hand comes out lower down, between the burdock and the wall, and gives you half an almond cake.",
        "You take up your post. You’ve held mountain passes with fewer people at them. There’s a man about a hedge, and four aunties, and the grandson of that ram. You growl. It’s one of your best, it brings some soot down, and they go off to tell one another about it; and for the first time in two hundred years there’s nobody in the kitchen passage.\n\nYou hear the bolt go to. Then you hear it go fro. Then to. It does that about eleven times. Then the door opens by a crack, and there’s flour on her elbow. “It works,” says Xuan Ji, in quite a small voice. “I’d nobody to show it to. Come in, young man. You do it up from this side.”",
      ],
      thanks: [
        { label: "“Take as long as you like.”", tone: "righteous", reply: "It’s an hour. It’s the whole of an hour, you hear the bell. When she comes out she tells you, twice, like someone reporting a theft, that she didn’t do anything. “I thought, I must just... And then I DIDN’T.” She looks up the passage, and down it, to where the entire valley’s waiting round the corner, trying to be quiet. She rolls up her sleeves. “Well,” says the Matron. “Who’s first?” She goes to find out, at quite a good pace, humming.", later: "“The Matron’s in the pantry.” I’ve had Elder Lu say it, out loud, on the steps. Nobody died. One man said that he might try it himself." },
        { label: "Knock. Ask if there’s room for two.", tone: "neutral", reply: "There’s a pause, while the law’s considered. “What’s it about?” says the pantry. “Nothing.” “Nothing at ALL?” The bolt slides back. It’s dark in there, and it smells of apples and onions and a little of her. There isn’t room. There’s a string of garlic in the small of your back, and her hair’s under your chin. Someone goes by outside, calling, “Matron?” You both hold your breath. “It’s much better with two,” she says into your collar, when he’s gone. “One’s got somebody to not answer with.”" },
        { label: "“Who shall I growl at next?”", tone: "demon", reply: "She gives it some thought. There’s a cousin with a bath-house. There’s the Alliance’s envoy. “And there’s a thing that goes round in my head,” says Xuan Ji, rather airily, “at about the third bell. It’s a sort of list.” You ask her whereabouts. She shows you, just there, over the left ear. So you lean down and growl at it. She stands perfectly still. “Goodness,” she says after a moment, feeling the place with her fingers. “I believe it’s gone to warn the others.”" },
      ],
    },
    {
      id: "xuanji_vf_firework",
      title: "Elder Lu’s blue one",
      glyph: "焰",
      ask: "What does one give Elder Lu?",
      asked: "“Well, there you have it,” says Xuan Ji. “What DOES one?” He’s counted the pulse of the springs every morning for ninety years. She has given him ninety bottles of ink.\n\nShe looks to see where he is. “He told me something once, when we’d been up all night with a flood. He said that there was a fair, when he was six, over the hill. And somebody sent up a firework. A blue one. It was all they could afford. And he’s been trying ever since to work out how high it went.” She turns her cup round. “There’s a notebook, young man. He gets it out on his birthday. And I’ve gone and given him INK.” There have been no fireworks in the Sanctuary since it was founded. It’s a house of quiet. “I ought to know,” she says. “I’m the one who forbids them.”",
      answers: [
        { label: "“Let him light it himself.”", tone: "righteous", reply: "“He’d want to know the length of the fuse.” “Then tell him.” She tries to see it: Elder Lu, with a taper in his hand, running. She has known him for ninety years, and she’s never seen him run. “He’d take off his hat first,” says Xuan Ji. “He’d fold it. He’d give it to me to hold.” Her eyes have got rather bright, and she’s plainly on the very edge of a giggle." },
        { label: "“Which blue? We’ll get it right.”", tone: "neutral", reply: "She goes out to ask him, with some tale about a curtain. She’s back directly. “He didn’t even look up,” she says. “‘Like the inside of a mussel shell, Matron. But as if it were pleased about something.’” She sits down. “He had it all READY.” So the two of you spend the evening over a row of saucers, setting light to pinches of this and that, until one of them goes up with a hiss, and you both say “Oh!” together." },
        { label: "“Only one? Let’s send up a hundred.”", tone: "demon", reply: "“We’re a house of quiet!” “For one night.” “There are the herons. There’s an abbot coming.” She goes on finding reasons for a while, and each of them’s a bit smaller than the last. You wait. “I read out that rule every New Year,” says Xuan Ji. “In such a gentle voice. And all those little faces.” She takes the kettle off the stove like someone drawing a sword. “A hundred and ONE,” she says." },
      ],
      needs: [
        { kind: "resource", key: "saltpetre", qty: 8, use: "It’s what gives the thing its temper" },
        { kind: "resource", key: "cave_sulphur", qty: 4, use: "A pinch. Stand well back from the pinch" },
        { kind: "resource", key: "copper_ore", qty: 5, use: "It burns blue, if you’re nice to it" },
      ],
      bring: "Carry it up after dark",
      made: [
        "You’ve set it on the flat rock above the topmost terrace. Elder Lu’s been told that it’s about a drain. He looks at the tube, and he looks at the fuse. He takes off his hat, and folds it, and the Matron already has her hand out.\n\n“Three ells and a half,” he says, in a dry sort of voice. “I’d have eleven breaths.” He lights it. And then he runs, holding up his robes, with his thin old legs going like scissors, and he’s laughing before he gets to you, and he turns round just in time. It’s blue. It goes up, and up, and opens in no hurry at all, and you can see every roof in the valley. No one breathes until the last of it’s out. “I didn’t count,” says Elder Lu. He’s got hold of Xuan Ji’s sleeve. “Matron, I forgot to COUNT!”",
        "You’ve set it on the flat rock above the topmost terrace. Elder Lu’s been told that it’s about a drain, so he has his brass quadrant with him. He’s never without it.\n\nIt’s the right blue. You know, because he makes a small noise, like someone whose foot’s been trodden on. But up goes the quadrant, and his hand’s as steady as the rock. He reads it off by the lantern. Then he gets out the notebook. It’s gone as soft as cloth. He looks from the one to the other for a long time, and holds the page out to Xuan Ji. “A hundred and forty-one paces,” says Elder Lu. “I’d put a hundred and forty.” It’s in a round, careful, schoolroom hand. He takes off his spectacles. “I was only ONE out,” he says.",
        "You’ve told Elder Lu that it’s about a drain. The first goes up all alone, blue, and he makes a small noise, like someone whose foot’s been trodden on. Then all the others go.\n\nThe herons leave. The abbot, who’s been given the quiet room, comes out on his balcony in his socks. There are children on every roof of the Sanctuary, and underneath the one din you can hear another, and it’s the whole of the valley yelling. Xuan Ji has her fingers in her ears. She’s yelling too. Then it’s dark, and your eyes swim, and one more goes up by itself, softly, right to the top of the sky, and hangs there. “Ah,” says Elder Lu. He hasn’t moved. He has just been waiting for the rest to be over. “There it is,” he says.",
      ],
      thanks: [
        { label: "“Many happy returns, Elder Lu.”", tone: "righteous", reply: "He thanks you, in form. He’d like to have the empty tube, if nobody else wants it. Then he goes on down ahead of you with it under his arm, bareheaded, and you hear his step on the path stop, and go on, and stop. “He’s looking up,” says Xuan Ji. She’s still got his hat. “He’s always done that. Every clear night, on his way home. And I thought it was for rain.”" },
        { label: "Look at her face instead.", tone: "neutral", reply: "The last of the blue is coming down in crumbs, and it’s all over her face, and in both her eyes. Her mouth’s a little open. She looks like nobody’s matron whatever. “You aren’t watching,” she says, without turning her head. “I am.” It takes her a moment. Just then the light goes out, so that there’s no proof of anything. There’s only a warm hand that comes along the rock in the dark, feeling for yours, and a voice that says it was very high, wasn’t it?" },
        { label: "“That’s the law broken, then.”", tone: "demon", reply: "“In two pieces,” says Xuan Ji. By morning there’s a petition. It has nine hundred names on it, a good many crosses and one webbed foot. The valley begs that the Matron will be pleased to forbid fireworks again next year, on the same night, in exactly the same way. She reads it to Elder Lu in her gentlest voice, right to the end. He’s got a smut on his nose, and she doesn’t mention it. “Mm,” says the Matron. “We’ll see.”", later: "They’ve taken to being forbidden things. The third village has asked if I’d put my foot down about a dance. They’ve booked the drummer." },
      ],
    },
  ],
  enough: [
    "That’s the bottom of the pot, young man. I’ll have to go and live a bit, before there’s any more. Shall we do something with our hands?",
    "Mm. I’ve talked you quite out of the evening. Stay, and we’ll be quiet. I’m very good at it, once I’ve been stopped.",
    "I’ve nothing left to tell you but the drains. And you’d listen, wouldn’t you? Come on, up. Let’s do something foolish instead.",
  ],
  bye: [
    "Off you go. I’m going to stand here and not wave.",
    "Mind the step. No, truly, that one’s loose.",
    "Go by the mint, it’s prettier. It’s also a good deal longer.",
    "Mm. Take an almond cake. Take two, and then you’ll have to bring me back the plate.",
  ],
};
