// Shen Lian's undertaking: a set of false whiskers. She wrote ‘The Modest Wife’s Companion’ as A Virtuous Widow in the third
// year of her exile, and the Grand Preceptor who voted her out has been writing to the Widow ever since. Kept from her own
// files: the blue book, chapter six and the sturdy table, the portrait with whiskers and a lily, the burned Volume Two.
import type { Undertaking } from "./types";

const FURNACE = { art: "halls/alchemy_hall_3", name: "Her Furnace Hall" };
const HALL = { art: "realmplaces/emerald_bamboo_sanctuary_conference_hall", name: "The Hall of Nine Chairs, Bamboo Sanctuary" };
const PEARS = { art: "realmplaces/emerald_bamboo_sanctuary_terraces", name: "The Preceptor’s Terrace" };

export const UNDERTAKING_SHENLIAN: Undertaking = {
  id: "shenlian",
  title: "The Widow’s Whiskers",
  hook: "A respectable old lady needs whiskers that will survive a joke",
  place: FURNACE,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Spirit Gum",
      open: {
        pages: [
          `She has a beard. It isn’t much of one: nine white hairs on the left side of her chin and seven on the right. She’s sitting at her bench in a grey shawl with her knees apart, glaring at you over a bowl of soup, and you have the definite impression of somebody’s great-aunt.\n\n“Well?” says Shen Lian. “Would you let me near your daughters?” Then the corner of her mouth goes. The left-hand whiskers let go all together, turn over once, and settle on the soup.\n\n“That’s the third lot,” she says, and fishes them out with a spoon.`,
          `You know about the little blue book. Every bride in the province gets one from her aunt. ‘The Modest Wife’s Companion’, by A Virtuous Widow: forty printings, and a picture of the author in the front, aged ninety, with whiskers and a lily. Shen Lian wrote it to pay the rent, in the third year after they threw her out. Nobody at Bamboo Sanctuary has ever noticed.\n\n“They’re giving it a jubilee,” she says. “In the great hall. Speeches. A *cake*, child, in the shape of a virtue. And they’ve asked the Widow.” She wipes her hand down her face. “I’ve been turning them down for years. I’ve had consumption twice.”`,
          `“So say no,” you say.\n\nShe picks a whisker off the spoon. She lays it on the bench and straightens it with one finger. “I’m at the top table,” says Shen Lian. “I’d be next to old Kong. The Grand Preceptor. He did the foreword.” There’s a good deal of clattering about for something behind the crucibles. “He writes to me. To *her*. The first of the month. He asked her once whether one ought to boil an egg from cold, and it’s gone on from there. Seventeen years. He’s a pompous old gatepost and he voted with the rest of them, and he’s...” She’s got her back to you. “He’s quite funny,” she says crossly.`,
        ],
        ask: "She turns round. She hasn’t got her sleeve off her chin. “The gum lets go when I laugh. I need one that won’t. You’re not to make anything of this, little Sovereign.”",
        answers: [
          { label: "“Making something of it now.”", tone: "demon", reply: `“I’m a hundred and forty! I’m allowed a pen-friend!” She throws the spoon at you, soup and whiskers and all, and it’s a beautiful throw. “It’s eggs. It’s his *knees*. Last month we’d a page and a half on whether a cat can be ashamed.”\n\nYou ask her what she put. “That it depends on who’s looking,” says Shen Lian, and hears it, and points a long finger at you. “Not a word. Go and find me a wolf. I’m done with goat, it’s got no *character*.”` },
          { label: "“Seventeen years is a long time to be funny.”", tone: "neutral", reply: `“It is,” she says, grudging it. “You’d think he’d run out.” She sits down again and pulls the shawl round her, and for a moment, with her chin sunk in it and seven white hairs on one side, she really might be ninety.\n\n“He tells the Widow things. I don’t suppose there’s anyone there he can. They’d minute it.” She picks up her soup, looks into it, and puts it down. “I only wanted to hear what his voice does. When he’s being funny. You can’t tell, from a letter. Fetch me a wolf, would you? I’m done with goat.”` },
          { label: "“He voted to throw you out.”", tone: "righteous", reply: `“He did. Ninth chair. He’d a cold.” She says it without any expression at all. “They read my notes out for three days. In voices. He had to do Volume Two, he’d the best diction.” She takes off the other seven, one after another, not quickly.\n\n“So I’m going to sit beside him in that hall and eat his cake, and he’s going to pass me the salt, and call me Madam,” says Shen Lian. “I’ve never decided if I’m doing it to be nasty. I thought I’d find out over the soup.” She drops the hairs in the brazier. “Get me a wolf. Goat’s got no character.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", effort: 2, use: "whiskers with some character" },
        { kind: "resource", key: "cinnabar_ore", effort: 1, use: "age spots, tastefully placed" },
        { kind: "resource", key: "lotus_seedpod", effort: 1, use: "the milk, for a gum that holds" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "shenlian_u1a",
          line: `You can’t just have any hair, child. It’s got to look as if it had arrived one morning without being asked, and she’d thought, “Oh well.” That’s a very particular sort of hair. That fellow over there’s got it. By the rock. With the teeth.`,
          replies: [
            { say: "You want me to shave a wolf?", back: `Only the chin. *She’s sat down on a stump, unwrapped a bun, and made herself comfortable.* I’d do it myself, but he’d never respect me after. Mind his left side, he’s got a bad tooth. You can hear it when he snarls.` },
            { say: "You’ve thought about this a lot.", back: `I’ve been her for seventeen years. I know what she has for breakfast. Her late husband was called Bo, and he was a disappointment. *She bites into the bun.* I made him up in an afternoon, and I still can’t stand him.` },
            { say: "How do you make it itch-proof?", back: `You don’t. If it doesn’t itch then you forget it’s there, and you wipe your mouth, and there you are at the top table with your beard on a napkin. *She scratches in sympathy.* Respectability itches. Ask anyone who’s got any.` },
          ],
        },
        {
          id: "shenlian_u1b",
          line: `He once sent her a pear. The Preceptor. Wrapped in four sheets of a sermon. He said that it was the only one his tree had managed that year, and that it was rather hard. It was like biting a doorknob. I ate the lot.`,
          replies: [
            { say: "What was the sermon?", back: `“On Restraint”. It’d got juice on it. *She’s smiling at nothing in particular, and stops when she catches you.* You keep your eyes on that wolf. He’s smiling as well, and he means it.` },
            { say: "Did you write back?", back: `The Widow did. She said that a hard pear’s an honest one, and you stew it in honey. He’s sent her one every autumn since. *She tears the rest of the bun in two and gives you the big half.* I’ve got rather good at stewing.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Planting a beard",
        start: `One at a time, with the tweezers, and lean them all a bit to the left. Think of it as a very small, very disreputable garden. And don’t breathe on me, it tickles.`,
        mid: [`Not in rows! She’s a widow, she isn’t a cabbage patch.`, `That one’s got ambition. Trim it.`, `Ow. That was attached to *me*.`, `Closer to the lamp. I’ve kissed men from further off than this.`],
        splendid: `*She tilts the mirror.* Oh, that’s horrible. That’s perfect. I want to tell myself to wrap up warm. I’ve just disapproved of my own neckline.`,
        fair: `It’s come up a little thick on the one side. Well, she sleeps on the other. Good. She’s got a life of her own, this old trout.`,
        poor: `I look as if I’d lost a fight with a broom. *She turns to the left, and then to the right, and cackles.* But they’ve stayed ON, child! Look! I’m laughing, and they’re staying on!`,
      },
      close: {
        place: HALL,
        pages: [
          `The great hall of Bamboo Sanctuary has a banner across it that says MODESTY. There are two hundred aunts at long tables. You’re the Widow’s nephew. You carry her cushion. She goes up the middle on two sticks, at the pace of a glacier, acknowledging people, and she’s so good at it that you find you’ve offered her your arm.\n\nGrand Preceptor Kong gets up as she comes. He’s a hundred and seventy, long and bent, with one good ear and a beard like a waterfall. He’s got a clean collar on. You can see that it was somebody’s idea to iron it, and that it was his. “Madam,” he says; and he stops, for he seems to have lost the rest.`,
          `“You’re taller than your handwriting,” says the Widow.\n\nIt’s all right after that. You sit behind with the cushion and listen to them. He tells her that the soup’s an old enemy. She asks after the cat. He has a very dry, slow, careful voice, and when he’s being funny it doesn’t change in the least, but his eyebrows go up, a fraction, as if someone else had said it. You see her see it.\n\nThen he’s called upon to read. He puts on his spectacles, and opens the little blue book, before the whole of the hall, at chapter six.`,
          `“‘Let the wife attend to her breathing,’” reads the Grand Preceptor. “‘In through the nose. Let her not be hasty. A sturdy table,’” and he turns over, “‘is the foundation of a home.’” Two hundred aunts nod. There isn’t a flicker on his face. “I should like to add,” he says, “that after seventeen years of careful study I have had mine reinforced.”\n\nThere’s a noise from the top table like a kettle starting. The Widow has a napkin to her eyes, and her shoulders are going. On her left cheek, one by one, the whiskers begin to stand away. Your gum’s good. It isn’t *that* good.`,
        ],
        ask: "Elder Feng, two seats along, has put down his chopsticks and is peering at her. You’ve got about as long as it takes to say “table”.",
        answers: [
          { label: "“She’s overcome! Give her air!”", tone: "righteous", reply: `You’ve got the shawl over her head before anyone can move, and are walking her up and down. “It’s Uncle Bo,” you tell the hall over her shoulder. “They’d a table.” A sigh goes round. Several aunts are in tears. Inside the shawl something’s making a sound like a drain.\n\n“I’m going to *die*,” it wheezes into your neck. “*Reinforced*.” You press the whiskers back on by feel. When you bring her to her chair again the old man’s on his feet, really troubled, holding out a glass of water in both hands. She takes it. She’s rather quiet, after that.` },
          { label: "Set fire to the cake", tone: "demon", reply: `Virtue goes up beautifully. It’s mostly sugar. In the time that it takes six elders to beat out Modesty with their sleeves you’ve got your thumb on her chin, and pressed, and counted ten; and she looks up at you out of that dreadful old face with her eyes streaming, as happy as you’ve ever seen her.\n\n“I threw them out of the window at the *last* one,” says Shen Lian through her teeth. Then she looks beyond you. In all that running about, Preceptor Kong hasn’t run. He’s standing over her with his big sleeve spread out, to keep the sparks off her shawl.` },
          { label: "Step on her foot. Hard", tone: "neutral", reply: `“Ah!” says the Widow, and the whole thing turns to a howl, and it’s so clearly a howl of widowhood that the front table joins in. You hand her a clean napkin. She claps it to her chin and holds it there. Above it her eyes promise you all kinds of things.\n\n“Madam has been moved,” says the Preceptor to the hall. He has shut the book. He bends down on the side with the good ear, and you hear him say, very low, “I’m so sorry. I thought that it might make you laugh.” Her foot, which had been coming for your shin, goes back on the floor.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Two Rooms and a Pear Tree",
      open: {
        pages: [
          `“He’s proposed,” says Shen Lian.\n\nShe’s been at the furnace since before it was light, and nothing’s in it. The letter’s leaning on the honey jar. She has read you some of it aloud, in a voice, and then stopped doing the voice. There are two rooms, he says, and the pear tree. He has bad knees and a fair pension. He wouldn’t expect to be loved, at a hundred and seventy; he’d thought more of somebody to be *amused* with. The Widow’s not to put herself out over the answer. He’ll be on his terrace on the ninth, as usual, with the chess set.`,
          {
            by: "1c",
            say: [
              `“And there’s this,” she says. She doesn’t give it to you. “‘When you were taken ill I found that I’d run for water. I haven’t run in sixty years. I thought you ought to know that you’d done it.’” She turns the page face down. “I was laughing at him, child. I was in there *laughing*, and he ran.”`,
              `“And there’s this,” she says. She doesn’t give it to you. “‘When the cake caught, I noticed what I was standing in front of. One doesn’t often get so clear a view of one’s own mind.’” She turns the page face down. “I knew that cake was going up, child. I saw you palm the candle. He thought it was *real*.”`,
              `“And there’s this,” she says. She doesn’t give it to you. “‘I’d had that joke by me since the spring. I tried it out on the cat. I’d give a good deal not to have hurt you with it.’” She turns the page face down. “It’s the best joke I’ve heard since Ling Su died, child, and he thinks that it made me *cry*.”`,
            ],
          },
          `She has to say no. She’s been through it from every end. “I thought of saying yes,” says Shen Lian. “Seventeen years ago I’d have done it. Up to the altar, whiskers off, ‘Good morning, ninth chair.’ In front of everyone. I’d have dined out on it until I was two hundred.” She looks into the cold furnace. “I went to bed on that last night, and I waited to enjoy it.”`,
        ],
        ask: "“There’s a hundred ways to let a man down, I’ve used most of them. But they were all for men I didn’t mind.” She pushes the jar an inch along the bench, letter and all. “How’s it done? Kindly?”",
        answers: [
          { label: "“In person. With something for his knees.”", tone: "righteous", reply: `“His *knees*,” says Shen Lian, and it’s as though you had handed her a rope. She’s up. She’s pulling out drawers. “He’s been putting *camphor* on them. I told him. I told him in the spring, warm it first, and he’ll have thought that she was being motherly. Snow lotus. That’s what they want, and then a bandage that’s got some give.”\n\nShe’s halfway up the ladder when she adds, with her back to you, “It isn’t a present. It’s a professional matter. I can’t turn a man down when he’s *limping*.”` },
          { label: "“Make it a short one, and don’t be funny.”", tone: "neutral", reply: `“Don’t be funny,” she says slowly. “That’ll be the hard part. He’ll say something, and I’ll be off.” She tries it, there at the bench, with her hands folded. “‘Preceptor, you do me a great honour.’” One eyebrow’s gone up on its own. She holds it down with a finger.\n\n“And I’ll do something for his knees,” she says after a while. “While I’m there. He can’t get up out of that chair without swearing in the old tongue. If I’m going to break the old fool’s heart, he may as well be able to walk away from it.”` },
          { label: "“You could tell him who you are.”", tone: "demon", reply: `“Oh, certainly. ‘Dear Sir, regarding your kind offer, you had me thrown into the road.’” She laughs. It’s got a crack in it. “And then what’s he got? He’s got an empty letter box and the best joke in the province told against him by the one person that he...” She slams a drawer.\n\n“No. The Widow’ll do it. She’s a decent old stick. It’s more than I am.” The drawer’s come open again. She’s looking at what’s in it. “Snow lotus,” says Shen Lian. “For his knees. He’s been putting *camphor* on them, the idiot.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_lotus", effort: 2, use: "for his knees, the old idiot" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "gloves: my hands are too young" },
        { kind: "dish", key: "millet_congee", qty: 3, use: "something he can chew" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "shenlian_u2a",
          line: `Do you want to hear a thing I’ve never told anybody? The first letter I ever had from him, I’d got him down for a fool. So I sent the Widow’s answer with a trap in it. A nice big error about moon cycles. I thought, he’ll print that.`,
          replies: [
            { say: "And did he?", back: `He wrote back, “Madam, I believe the printer has been unkind to your fourth paragraph.” *She’s got her nose in a clump of roots.* The printer! He’d seen it, and handed me a way out with a bow on it. I was so annoyed I sent him a recipe.` },
            { say: "You liked him from the start.", back: `I did *not*. I liked having somebody to hit. *She digs for a while with great energy.* And then after a year or so I noticed that I’d been saving things up for the first of the month. Things I’d seen. A dog in a hat.` },
          ],
        },
        {
          id: "shenlian_u2b",
          line: `Say no to me. Go on, I want to see how it looks from the front. You’re a widow, you’re ninety, and you’ve got a trowel. I’m a decent old man with a chess set.`,
          replies: [
            { say: "“I’m not worthy of you, sir.”", back: `No! He’d argue! He’d bring *evidence*. *She waves the trowel.* And it’s a rotten thing to hear. You only want to shake the woman. Try again, child. I’ve just gone and lost my appetite for pears.` },
            { say: "“No. But stay for supper.”", back: `*She’s taken quite off guard.* ...That’s good. That’s how you’d want it. You’d still have your coat off. *She sits on the bank and pulls a root clean with her thumb.* You’ve been turned down by somebody nice, at some time or other. It’s done you good.` },
            { say: "“Marry him yourself, I’m busy.”", back: `HA! *A bird goes up out of the bushes.* I may use that. He’d laugh. He’d put his eyebrows up, and write it down on his cuff. *She’s stopped laughing rather soon.* That’s the trouble with it.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Practising “no”",
        start: `Chapter six, child. In through the nose. If I can keep the breath steady, then the face’ll follow, and the whiskers might. I’ll say it, and you keep me from galloping.`,
        mid: [`“Preceptor, you do me a great...” Don’t *look* at me like that.`, `Slower. I taught this. It’s humiliating.`, `Out through the mouth. No, not a sigh. Who’s sighing?`, `Again. I nearly got as far as “honour”.`],
        splendid: `Level as a pond. I said the whole thing, and nothing moved. *She puts a hand up to her chin, and feels along it.* I didn’t care for that at all.`,
        fair: `I wobbled on the word “friend”. We’ll leave it in. At ninety you’re allowed one wobble. It’ll pass for wind.`,
        poor: `Four goes, and four times I’ve ended up telling you about the dog in the hat. *She blows her nose.* Bring the ointment. I’ll rub his knees, and we’ll see what falls out of my mouth.`,
      },
      close: {
        place: PEARS,
        pages: [
          `He’s put out three chairs, since she’d be bringing her nephew. It’s a small terrace with a very old pear tree that has seven pears on it. The Widow does his knees first. She’s got his robe folded back and is scolding him about camphor, and he’s looking down at the top of her shawl, and for all the notice they take of you, you might be the tree.\n\n“No,” she says to the left knee. “It’s no, Kong. I’d have liked to.” She doesn’t say the thing about honour. “I’m not what you think. I’m a good deal worse.”`,
          `The Preceptor seems to go over this with some care, as he might a doubtful line in a text. “I see,” he says. “Well.” And then he says, “I’d taken the precaution of cooking. It’s nothing to do with the other matter. It’s carp.” His eyebrows go up a fraction. The Widow’s shoulders have begun to shake. You couldn’t say, from behind, which way.\n\nThat’s when the gate opens. Elder Feng has eight men with lanterns, though it’s broad day, and a pale young clerk with a blue book in his one hand, and in the other a scorched quire of paper that you’d know anywhere. He has compared them, he says, line by line. It took him a month.`,
          `“Chapter six,” says Elder Feng, “is Volume Two.” He’s shaking with rage. “It’s the filth we *burned*. It’s been in every bride’s box for seventeen years, and with *your* foreword. Who is she, Kong? Who’s this Widow?”\n\nThere’s an old woman with whiskers sitting on the ground at the Preceptor’s feet, with ointment to the wrists. He doesn’t look at her. He folds down his robe over his knees, one side and then the other. “I’ve never had the honour of meeting the lady,” says Grand Preceptor Kong. “This is the woman who comes about my legs.”`,
        ],
        ask: "They’re helping him up. She’s got one hand on the ground to rise, and the other’s going to her chin. If she pulls, it’s all done with. You’re nearer to her than anybody.",
        answers: [
          { label: "Catch her wrist. “Not here.”", tone: "neutral", reply: `You can feel the pulse in it. It’s like holding a bird. “Not here,” you say into the shawl. “Eight men and a gate. He’s buying you time, Auntie. Don’t throw it back at him.” For the space of a breath she’s much the stronger, and you think that she’ll do it anyway.\n\nThen the hand drops. The old man goes by between two lanterns, very upright. He’s left his stick behind. “Do see that the woman’s paid,” he says to nobody. “And there’s a carp.” She doesn’t say one word the whole way home. She’s carrying the stick.` },
          { label: "Let her. Stand up with her", tone: "demon", reply: `You’re both on your feet, and the lanterns have swung round. She’s got hold of the whiskers. She pulls.\n\nThey don’t move. Your gum’s set like a rock. She stands there in front of nine men, tugging at her own beard, with her eyes watering. “The poor soul,” says the clerk. “She’s upset.” “Take her home, young man,” says the Preceptor to you gently. He’s left his stick, and he goes out through the gate without it. And she’s still at it in the road, with both hands, swearing in three dialects. She’s laughing. It isn’t a good sound.` },
          { label: "“Ask her what she charges, Elder Feng.”", tone: "righteous", reply: `“What?” says Elder Feng. “She’s very reasonable,” you say, and you smile at him until the lanterns waver. You’re between them now. “If you’ve any trouble with your own.” Elder Feng says that he hasn’t any trouble with his legs. He does look at them, though; and by that time the old man’s through the gate, and nobody’s asked the woman’s name.\n\nWhen it’s quiet she says, “He *saw* me. When I went for them. He shook his head.” She shows you, the smallest movement, side to side. She’s picked up his stick out of the grass. She stands there holding it by the wrong end.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Woman About His Legs",
      open: {
        pages: [
          `“They won’t come *off*,” says Shen Lian.\n\nIt’s been nine days. She’s tried steam, oil, vinegar, and a paste for removing barnacles. Her chin is the colour of a beetroot, and out of it, white, jaunty, sixteen strong, grow the whiskers of the Virtuous Widow. She’s seen a dozen patients like that. She’s taught a class.\n\n“Best gum I ever made,” she says. “I could stick a roof on with it. I’d be proud, if I’d got a face to be proud with.” She stops walking up and down. Kong’s stick is leaning by the door. She keeps moving it to where nobody could trip on it.`,
          `The trial’s tomorrow, in the hall with nine chairs and a stool. She’s told you about that stool. He won’t give them the name. He has told them that they may strike his foreword, his rank and his pension, that he’s a hundred and seventy, and that he’d be obliged if someone would feed the cat.\n\n“He’s being *noble*. I could wring his neck. Over a woman who doesn’t exist!” She rubs at her chin, and winces. “I’m going in there. As me. And I’m not doing it dressed as somebody’s gran, child, I’m not having that rabble look at Shen Lian and *giggle*. They’ve had that once.”`,
        ],
        ask: "She sits down on the stool at her own bench, and you see her notice what she’s sitting on. “You’ve a face on,” she says. “What?”",
        answers: [
          { label: "“You could go in laughing first.”", tone: "demon", reply: `“That’s what I did last time,” says Shen Lian. “I made jokes for three days. They wrote them down as evidence.” But she’s got her elbows on the bench, and she’s chewing it over. “I was a hundred and twenty. I’d thought that if I was funny enough somebody’d laugh, and then they couldn’t go through with it.”\n\n“Did anybody?” She has to think. “Somebody coughed,” she says. “Down at the end.” She’s quiet, and then she reaches for the big mortar as though it had insulted her. “Right. Something that bites. Get me thistles.”` },
          { label: "“He’ll know you either way.”", tone: "righteous", reply: `“He won’t know me from a boot. He’s seen me twice. Once I’d a beard, and once I was on a stool.” She has started to laugh at that in spite of herself, and it pulls at her chin. “Ow. That’s it, though, child, isn’t it? He’ll look up and there’ll be the pair of us. I’ll have to watch him do the *sum*.”\n\nShe gets up and knots her sleeves behind her neck. “Well. I’ve watched men do sums before. Thistles! The ones that take the skin off. And if there’s any of me left underneath it, we’ll send that.”` },
          { label: "“Nothing. Hold still, I’ll try the vinegar.”", tone: "neutral", reply: `She holds still. She lets you tip up her face to the lamp, a thing that few people have been allowed, and shuts her eyes, and you dab. It doesn’t do any good. You both knew that it wouldn’t. After a time she stops holding the edge of the bench.\n\n“You’ve got nice hands,” Shen Lian says, with her eyes shut. “I’ve always said so. I’d a nice hand held out to me in that hall, once. Down the far end. Somebody’d put a cup of water by the stool. I never saw who.” She opens one eye. “We want thistles,” she says. “Vinegar’s for *lettuces*.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ember_thistle", effort: 2, use: "it bites through anything" },
        { kind: "resource", key: "void_essence", effort: 1, use: "so the gum forgets what it was holding" },
        { kind: "herb", key: "ashpepper", qty: 2, use: "to wake it up. And me" },
      ],
      beside: { skill: "mining", minutes: 25 },
      asides: [
        {
          id: "shenlian_u3a",
          line: `Do you know what the Widow would say to me? She’d say, “My dear, a person can only be thrown out of a room once. After that it’s visiting.” Damn the woman. She’s wiser than me, and I *write* her.`,
          replies: [
            { say: "Then where does she get it?", back: `*She opens her mouth, and shuts it.* That’s a low blow, that is, in a mine. *There’s only the sound of picks.* I’d put it down to the whiskers. You put on whiskers, and people listen, and then you’ve got to say something worth it.` },
            { say: "She’s quite right.", back: `She generally is. She told a girl in Reedmouth to leave him, and take the good pans. *A chuckle comes rattling back down the tunnel.* I had a letter. She’s got a shop. She’s hung the pans up outside it.` },
          ],
        },
        {
          id: "shenlian_u3b",
          line: `I’ve been working it out. He’s in for a foreword of two hundred words. “This little volume will do no harm in any home.” That’s how it ends. I used to read that bit aloud, to anyone who’d come up my stairs. I got such laughs with it.`,
          replies: [
            { say: "It’s a good line.", back: `It’s a *brave* line. I never saw it. You don’t write “it’ll do no harm”, do you, about a thing you think is harmless? *She’s let the pick rest.* Nobody writes on a jar of honey, “This isn’t poison.”` },
            { say: "You think he knew?", back: `He can’t have. He’s... no. He’d have said. *She swings, and hits it badly, and shakes out her wrist.* He told me about his *gums*, child. He told me what the cat did in the Abbot’s hat. He’d have said.` },
            { say: "You kept it all this time.", back: `The foreword? It’s in every copy, I couldn’t very well not. *A pause.* The letters. Yes, all right. Two hundred and four. They’re in the big crock marked “Leeches”.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Something that bites",
        start: `Everything that I ever told a student not to do, in order. If the ladle goes, let go of the ladle. We’ve got until dawn and I’ve got one chin.`,
        mid: [`It’s eating the spoon. Good. That’s spirit.`, `Not on the bench! ...I never liked that bench.`, `Smell it. No, *don’t* smell it. Too late. Sit down.`, `Pepper! And stand upwind of my eyebrows, I’ve only just painted them.`],
        splendid: `That’d take the varnish off an abbot. *She corks it, and holds it up, and her hand’s perfectly steady.* I’ll use it there. Not here. I want them to hear it.`,
        fair: `It’ll do it, with a good pull behind it. I’ll take it along in my sleeve. If I’m to lose half my face, child, they can have the front seats.`,
        poor: `Well, it’s taken the bottom out of the pot. *She pours off the thimbleful that’s left, and stoppers it with great respect.* That’ll loosen them. The rest I’ll do with temper.`,
      },
      close: {
        place: HALL,
        pages: [
          `Nine chairs, one of them empty, and one stool. He’s sitting on it with his hands on his knees. And up in the gallery, along the walls, in the windows, are two hundred aunts, who have not been invited. Each of them has got a little blue book in her lap. They’re knitting.\n\n“For the last time,” says Elder Feng. “Who’s the Widow?”\n\n“A lady of my acquaintance,” says Preceptor Kong. The door bangs. She’s come in emerald silk with a slit to the hip, on *his* stick, with her chin up; and on her chin are sixteen white whiskers. You could hear a stitch drop. She walks to the middle, tips a thimble over her jaw, and takes hold. It makes a noise like a bandage. “Here,” says Shen Lian, and she puts the beard down on the table in front of Elder Feng.`,
          `She’s scarlet from ear to ear. She’s looking at nobody but Kong, and you see that she’s waiting for him to do the sum.\n\nHe gets up. It takes him a while, though it’s quicker than it was. “I read Volume Two aloud in this room for three days, Madam,” he says. “I was thought to have the diction. Did you imagine that I shouldn’t know your *commas*?” Nobody stirs. “They’d burned it. It was the most sensible thing I’d ever read. I voted with the rest, because I was afraid of them. And three years after that somebody sent me a manual for wives, and I’d got as far as page four.” His eyebrows go up a fraction. “I thought, I can’t give it back to her. But I could write a foreword.”`,
          `The end of it’s soon told. An aunt in the front row stood up, and said chapter six had saved her marriage, and then her sister did, and then there was no hearing anything for the knitting needles. Elder Feng’s own wife was up there. He’s asked for time to reflect.\n\nIt’s dark now, and you’re sitting on the tail of a hired cart with your legs hanging, going home. Shen Lian has a wet cloth to her chin. She’s got the whiskers in her other hand. The old man had gathered them up off the table, and wrapped them in a page of sermon. “He knew who he was asking,” she says. “On that terrace. It wasn’t her. He asked *me*, the old devil. With me sitting there in a beard.”`,
        ],
        ask: "The cart goes over a stone. She steadies herself on your knee, and leaves her hand there. “I said no again,” says Shen Lian. “He’s sending the pears regardless. Well, child? Haven’t you got anything to say?”",
        answers: [
          { label: "“I’m a little jealous of his eyebrows.”", tone: "demon", reply: `It gets her right under the ribs. She whoops. She has to let go of the cloth and hang on to the tailboard, and the carter looks round. There isn’t a thing on her face to come loose, and she laughs until she’s done, with her raw red chin in the moonlight and tears running down into it. “*Ow*,” she says. “Ow, it *stings*.”\n\nThen she feels up to her own forehead, spits on her thumb, and wipes one of them off, clean as a slate. “There,” says Shen Lian. “I’ve only got the one to put up at you. I drew it on this morning, I was that frightened. You can have it, {name}.” And she leans over, and prints it, a bit smudged, above your own.` },
          { label: "“Hold still. Let me see that chin.”", tone: "righteous", reply: `She turns her face up. The lantern’s swinging, and you have to do it a bit at a time, whenever the light comes round, with what’s left of the snow lotus. It looks sore. It looks like somebody who’s been kissed all night by a hedge, and you mention this.\n\n“I’ve had worse nights,” says Shen Lian. She has her eyes shut. “Somebody coughed,” she says, by and by. “At my trial. I made a joke, and nobody laughed, and there was a cough, down at the end. That was *him*. That was him laughing.” Your thumb’s got to the corner of her mouth. It’s trembling. “Twenty years I’ve thought I died in that room, {name}. Missed a bit. Left side.”` },
          { label: "Try the whiskers on", tone: "neutral", reply: `You hold them against your chin and look at her. “Well?” you say. “Would you let me near your daughters?”\n\nShe takes a long time over it, with her head back and her mouth prim. “They’d be bored to death,” says Shen Lian. But she straightens them on you, first the left and then the right, and she’s in no hurry about it. Then she rests her forehead against yours, there on the jolting cart, beard and all. “She was good company,” she says. “I’ll miss her, silly old trout. I could always think of what *she’d* say.” You ask what she’d say now. “She’d say it’s late,” says Shen Lian. “She’d say, move up, dear. You’re letting the warm out.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Widow’s Whiskers",
    glyph: "鬚",
    look: [
      `Sixteen white wolf hairs under glass, combed a little to the left. They hang above the furnace, where another woman would put her diploma.`,
      { by: "3c", say: [`There’s a smudge of eyebrow on the frame, exactly the size of a thumb. She hasn’t cleaned it off.`, `A pot of salve stands under them, for chins. It’s been wanted once, and she keeps it filled.`, `Now and then they’re on crooked, and there’s a warm smell of supper on them. One of you’s been trying them on again.`] },
      `Tucked in behind is a pear, or the drawing of one. “From cold,” it says. “I was wrong about the egg. K.”`,
    ],
    lifts: ["alchemy"],
    art: "A small, grand gilt frame with glass, hanging over a blackened alchemist's furnace: inside it, mounted on dark green velvet, sixteen long white whiskers fanned a little to the left, like a museum piece. Beneath on the shelf: a stack of little blue cloth-bound books, a hard green pear on a page of handwritten sermon, a honey jar, a crock labelled with a leech, tweezers, an old man's walking stick leaning alongside. Warm furnace glow, coloured smoke curling, comic dignity. No people.",
  },
  ends: [
    "At Bamboo Sanctuary the authoress of ‘The Modest Wife’s Companion’ was found, by her own hand, to be Shen Lian. The case was dropped at the wish of the gallery. The Sovereign rode home beside her wearing her left eyebrow.",
    "At Bamboo Sanctuary the authoress of ‘The Modest Wife’s Companion’ was found, by her own hand, to be Shen Lian. The case was dropped at the wish of the gallery. The Sovereign rode home beside her and saw to her chin.",
    "At Bamboo Sanctuary the authoress of ‘The Modest Wife’s Companion’ was found, by her own hand, to be Shen Lian. The case was dropped at the wish of the gallery. The Sovereign rode home beside her in the whiskers.",
  ],
  later: [
    {
      who: "shenlian",
      talk: {
        id: "shenlian_ul_whiskers",
        line: `They’ve brought out a new edition, child. My own name on the front, and my own face. The aunts sent it back. They want the one with the whiskers. They say that they can’t take advice about marriage from somebody who looks as if she’s enjoyed it.`,
        replies: [
          { say: "So what have you done?", back: `Drawn them on. On nine hundred copies, by hand, with the boys. *She holds up fingers that are black to the knuckle.* Quail’s given a few of them a pipe. Those are going for double.` },
          { say: "And the Preceptor?", back: `Still the first of the month. It’s “Dear Shen Lian” now. And he’s got *rude*. *She’s hugely pleased.* Seventeen years he’d been minding his manners, for the Widow. There was a remark about a radish that I’ve had to put under the Leeches.` },
        ],
      },
    },
    {
      who: "shenlian",
      talk: {
        id: "shenlian_ul_cough",
        line: `I tried a joke on my class this morning. The one about the abbot and the ladder. Not a sound. And then somebody coughed, down at the back. I had to go and stand in the store cupboard, little Sovereign. The boy thinks he’s got consumption.`,
        replies: [
          { say: "Did you tell him?", back: `I gave him a bun. I said, “Never be ashamed of a cough like that.” *She rubs her nose, hard.* He’s been coughing at everything I say since. It’s like teaching in a sheep pen.` },
          { say: "Is it a good joke?", back: `It’s filthy. It was *evidence*. Item nineteen. *She leans in to tell you, and doesn’t get to the end, because you’ve coughed.* ...Oh, you. You’re worse than he is. Come here.` },
        ],
      },
    },
    {
      who: "linyue",
      talk: {
        id: "linyue_ul_whiskers",
        line: `Senior Brother, did you *know* about chapter six? My students all have the book! I’ve been telling people to read it for their lungs! I went and asked Shen Lian, and she looked at me ever so kindly, and she said, “How sturdy is your table, child?”`,
        replies: [
          { say: "What did you say?", back: `I said that it wobbled! I thought that she meant for the *dressings*! *She has hidden her whole face in a roll of bandage.* She sent a carpenter. He was so respectful. He said that he’d been told it was urgent.` },
          { say: "It does help the lungs.", back: `It *does*. That’s what’s so dreadful. I’ve looked at the figures. *She comes out from behind the bandage, scarlet, with a very small, very determined face.* I’m keeping it on the shelf. I’ve only moved it up a bit.` },
        ],
      },
    },
  ],
};
