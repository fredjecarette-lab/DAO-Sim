// Lin Yue's undertaking: sweet medicine. A boy of six keeps a slate of the lies he is told, and hers is “this won’t taste
// bad”; so she learns sugar-blowing, and forty children learn to cough. The girl who teaches them has the real cough, and
// the one cure for it cannot be sweetened. Kept from her own files: fever pots, Su Tang, the honey she once stole.
import type { Undertaking } from "./types";

const GARDEN = { art: "halls/herb_terrace_3", name: "The Infirmary Garden" };
const MARKET = { art: "cities/qingyun_market", name: "Qingyun Market" };

export const UNDERTAKING_LINYUE: Undertaking = {
  id: "linyue",
  title: "This Won’t Taste Bad",
  hook: "A boy of six has caught Lin Yue in a lie",
  place: GARDEN,
  nick: { by: "1c", say: ["goat", "toad", "dragon"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Slate",
      open: {
        pages: [
          `She’s sitting on an upturned bucket behind the bean rows, where nobody from the ward can see her, with one finger wrapped in a clean rag. “I was bitten,” says Lin Yue. “It’s quite all right. I said thank you.”\n\nThe biter is called Niu, and he’s six. He has marsh fever and a jaw like a gate. Yesterday she gave him the first of his nine doses, and she told him what she has told everyone, twenty times a day, since she was old enough to hold a spoon. This won’t taste bad.\n\n“And he swallowed it, Senior Brother. He trusted me. And then he looked at me.”`,
          `It turns out that Niu has a slate. His uncle gave it to him to learn his numbers on. He uses it to keep count of the lies he’s told, a column for each grown person, and he is known to be strict but fair. The orderly has four. His own grandmother has nineteen.\n\n“I’d none at all,” says Lin Yue. “I was the only one. He’d drawn a little flower where the marks go.” She turns the rag round on her finger. “He rubbed out the flower. The whole ward watched him do it. You could hear the chalk.”`,
          `So this morning she took a spoonful of it herself, to see. She hadn’t in years. She had to hold on to the shelf.\n\n“It’s horrible. It’s like licking a drain. And I’ve been smiling at people.” Then she goes pink, and stops looking at you, and starts pulling the bean flowers off a perfectly good bean. “There’s an old man in the market who blows sugar. Animals, on sticks. I thought... if the medicine was *in* the sugar. Then it would be true. I’d only have to have said it a bit early.”`,
        ],
        ask: "She looks up. “You’d tell me, wouldn’t you? Do I do it to you? Say things?”",
        answers: [
          { label: "“‘It’s only a scratch, hold still.’”", tone: "demon", reply: `“That was... it *was* a scratch! To begin with!” She puts both hands over her face. “Twenty-two stitches,” she says, through them. “I said it was a scratch, and then I sent for more thread.”\n\nBut her shoulders are shaking, and when she comes out again she’s laughing, a little damply. “Don’t tell Niu. He’d want a second slate.” She has pulled every flower off the bean. She apologises to it.` },
          { label: "“You say you’re not tired. Daily.”", tone: "righteous", reply: `She opens her mouth to tell you that she isn’t, and closes it. There are violet smudges under both her eyes. A bee goes all the way along the row while she thinks.\n\n“I’m a bit tired,” says Lin Yue, trying it. Nothing falls down. “I’m really very tired, Senior Brother. My feet hurt. And the porridge was cold.” She looks astonished at herself. “Goodness. Once you start...” And she moves up, so that there’s half a bucket for you.` },
          { label: "“Give me a spoonful of it.”", tone: "neutral", reply: `“Oh, no, you mustn’t, you’re perfectly well!” But she’s fetched it before she has finished saying so, and she stands over you with the bottle and the spoon, and you see her lips begin to shape the words out of pure habit. She claps her hand across them.\n\nIt’s worse than a drain. It has a second taste, underneath, that waits for the first to go. When you can see again she’s holding out a cup of water, with her eyes enormous. “You see?” whispers Lin Yue. “And I *smiled*.”` },
        ],
      },
      needs: [
        { kind: "herb", key: "goldmillet", qty: 6, use: "sprouted and boiled down for malt sugar" },
        { kind: "resource", key: "bellflower_root", effort: 2, use: "Niu’s medicine, eight doses more" },
        { kind: "resource", key: "purple_bamboo", effort: 1, use: "sticks that won’t give splinters" },
      ],
      beside: { skill: "cooking", minutes: 15 },
      asides: [
        {
          id: "linyue_u1a",
          line: `The sugar man is called Old Pao. He’s blown sugar for fifty years, and he hasn’t a tooth in his head. I asked him if the two things were connected. He said, “What two things?”`,
          replies: [
            { say: "Is he a good teacher?", back: `He only says one word. “Hotter.” Then you burn yourself, and he says “Ha!” That’s two, I suppose. *She shows you a row of pink fingertips, rather proudly.* I’m on “ha” quite often.` },
            { say: "I hope you told him about teeth.", back: `I did. I told him to rinse with salt and clove. He listened so nicely, Senior Brother. And then he said, “That’ll have been good advice,” and gave me a rabbit.` },
          ],
        },
        {
          id: "linyue_u1b",
          line: `You have to roll it warm between your hands, and pull out a tail, and blow down the tail. Gently. Mine keep going pop. I’ve had seven pigs go pop, and one of them I was fond of.`,
          replies: [
            { say: "Blow as if it’s asleep.", back: `As if it’s... *She tries it. Something small and round fills out between her palms, and she stops breathing altogether.* It’s got ears. Senior Brother, I didn’t even do the ears. It’s done its own ears.` },
            { say: "What’s the best bit?", back: `The smell. We lived two doors from a sugar man, when I was small. Brother would get a tiger on feast days, because he was going to be... well. And I’d say I didn’t care for sugar. *She bends down to see to the fire.* I expect that’s still true.` },
            { say: "Eat the ones that pop.", back: `Oh, I don’t. I don’t really like sweet things. I put them in a bag for Su Tang. She came by to ask if I’d any more accidents planned.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Bitter into sweet",
        start: `The root goes in when the sugar’s just stopped bubbling. If it’s too soon it goes sour, and if it’s too late it’s... well, it’s a brick. Ready?`,
        mid: [`Hotter! *She hears herself.* Oh dear. That’s how it starts.`, `Stir from the bottom. The bottom’s where it sulks.`, `Quick, taste it. I mean, please. I mean, you needn’t. Quick!`, `It’s going the colour of Old Pao’s hat.`],
        splendid: `It’s sweet! It’s honestly sweet, and there’s a whole dose in every one! I’d like to go and stand in front of that slate, please, right now.`,
        fair: `It’s sweet for quite a while. And then there’s a small surprise at the end. But I can *say* that. I can say, “There’s a small surprise.”`,
        poor: `Well... it’s sweeter than a drain. That’s not a thing to put on a jar. But I shall tell him so exactly, and we’ll see what he does.`,
      },
      close: {
        pages: [
          `Lin Yue goes down the ward with a turnip in a bowl, and the sticks stuck in the turnip, and on the sticks a pig, two rabbits, a carp, and something at the back that slumped. She stops at the fourth bed. Niu folds his lips in until he hasn’t any.\n\n“There’s medicine in it,” she tells him. “All of it. I’m not hiding it. I’ve told you exactly what it’s like, and you needn’t believe me.” And she waits. All round the ward, people have stopped rolling bandages.`,
          `Niu takes the pig. He looks up inside it. He licks one ear, and goes away somewhere to think. Then comes a crunch, and another, and you can see him listening for the drain.\n\nHe reaches under his pillow and pulls out the slate. It’s the longest column of nothing you ever saw. “You said it *too soon*,” he tells her at last. “It’s true now. But you said it before.” He considers the law on this. And he spits on his thumb and rubs out half the mark. The ward breaks into applause. Lin Yue is crying into the turnip.`,
          `They go in no time. Even the old men want one. By evening only the last is left, the one that slumped, and an argument has broken out over what it is. It has four legs, or three and a beard. “It’s meant to be a horse,” says Lin Yue faintly. No one hears.\n\nNiu holds up his chalk for silence. He says that *you* are to decide, because you haven’t got a column yet.`,
        ],
        ask: "Lin Yue turns the stick round for you, very slowly, so that you can see it from its best side. It hasn’t one.",
        answers: [
          { label: "“Anyone can see it’s a goat.”", tone: "righteous", reply: `“A *goat*,” breathes the whole ward, and there, all at once, it is: the beard, the bad temper, everything. Lin Yue looks at it with her head on one side. “I could make another,” she says. “I could get the legs worse, on purpose.”\n\nFrom then on it is the thing to have. Pigs are for babies. If you’ve been brave, or have had to have a tooth out, you get a goat. Niu draws you a column on the slate, and then, frowning with the effort, a flower.` },
          { label: "“It’s a toad. A very old one.”", tone: "neutral", reply: `There’s a hush, and then a sort of sigh, because of course it is; look at how it’s sitting. “He’s tired,” someone says. “He’s waiting for his dinner.” Lin Yue has to turn away. When she turns back she’s entirely serious. “He’s been a toad all along,” she says. “I was rude to him about it.”\n\nFrom then on it is the thing to have. Pigs are for babies. If you’ve been brave you get a toad. Niu draws you a column on the slate, and, breathing hard, a flower.` },
          { label: "“It’s a dragon. Mind your fingers.”", tone: "demon", reply: `Five children scream with joy. Niu looks at you, and at the lump on the stick, and you watch him reach for the chalk, and stop, and look again. It *is* sort of coiled. “It’s asleep,” he says slowly. “That’s why it doesn’t look like one.” And he puts the chalk down.\n\nFrom then on it is the thing to have. Pigs are for babies. If you’ve been brave you get a dragon. “I made a dragon,” says Lin Yue on the stairs, to no one, and trips over the cat.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Forty Coughs",
      open: {
        place: MARKET,
        pages: [
          `You can hear it from the bridge. It sounds like a pond full of geese. Outside Old Pao’s stall there are forty children in a line, and every one of them is coughing.\n\n“They came yesterday, too,” says Lin Yue. Her sleeves are stuck to her elbows with sugar. “I thought it was an outbreak. I’d sent for blankets! And then I noticed they were taking turns.” A small girl at the front clutches her chest and lets out a rattle that would do credit to a grandfather. “That’s very good,” Lin Yue tells her, helplessly. “Did you do that all by yourself?”`,
          `She didn’t. She has had lessons. So have they all: there’s somebody behind the well who’ll teach you to cough for a button. Two buttons for the kind that gets you a {nick}.\n\n“I can’t give medicine to people who aren’t ill,” says Lin Yue. “And I can’t send them off, because what if one of them is? That’s what I lay awake with. Forty of them pretending, and one that isn’t. And I’d have patted him on the head.” She presses her sticky wrists to her eyes. “I made it *nice*, Senior Brother. It’s all my fault for making it nice.”`,
        ],
        ask: "Forty faces are watching the two of you with interest. One or two remember to cough. “What would you do?” says Lin Yue.",
        answers: [
          { label: "“Listen to all forty chests. Properly.”", tone: "righteous", reply: `“All forty,” she says, and her back straightens, as it does when somebody carries in a stretcher. “Shirts up. Tongues out. And they’ll have to sit still for it, and it’ll be boring.” She thinks. “And cold. I’ve got cold hands.”\n\nThe line has gone a good deal quieter. At the back, two boys decide that they’re better. “I’ll want light,” says Lin Yue, rolling up her terrible sleeves. “And something to hold their tongues down with that doesn’t taste of anything. They’ve been lied to enough.”` },
          { label: "Cough. Join the end of the line", tone: "demon", reply: `You give it everything you’ve got. The line turns round to look. “That’s *rubbish*,” says a boy with one shoe, not unkindly. “You’ve got to do it from down here.” He shows you.\n\nLin Yue has sat down on the edge of the stall. She’s laughing so hard that she’s got the hiccups, and you’re given, by general agreement, a pig, for trying. “I’ll have to look at all of them,” she says, when she can. “Every chest. And yours, now. You’ve brought it on yourself.”` },
          { label: "“Find me whoever’s selling the coughs.”", tone: "neutral", reply: `The line looks at its feet, all forty pairs, with one missing shoe. Nobody knows anything about any well. “She’s nice,” bursts out the smallest one, and is trodden on.\n\n“*She*,” says Lin Yue thoughtfully. She doesn’t press them. She only wipes a nose that has come within reach. “I’ll tell you what we’ll do, Senior Brother. We’ll listen to everybody. Every single chest, with their shirts up. And if somebody’s teacher wants to come and see that it’s done right, she can.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "glowcap", effort: 1, use: "to see down forty throats" },
        { kind: "resource", key: "heaven_jade", effort: 2, use: "a tongue spoon that tastes of nothing" },
        { kind: "dish", key: "millet_congee", qty: 4, use: "breakfast for the falsely ill" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "linyue_u2a",
          line: `Iron tastes of blood, and wood tastes of whoever had it last. Jade’s the only thing that tastes of nothing. I licked nine stones to find that out. The miners were very polite about it.`,
          replies: [
            { say: "Which was the worst?", back: `The yellow one! I couldn’t feel my tongue till supper. *She taps the wall, listens, and moves along a bit.* I wrote it down. “Yellow, no.” It’s the shortest entry in my herbal.` },
            { say: "Let me carry the lamp.", back: `Would you? I’m not frightened. It’s only that the dark’s so... near, down here. *She keeps hold of the back of your belt.* I’m not frightened now, I mean. That wasn’t quite a lie. Was it?` },
          ],
        },
        {
          id: "linyue_u2b",
          line: `You can tell a pretend cough, you know. They look at you first. A real one never looks at anybody. It’s just... busy. I could always hear Brother’s through two walls, and know what sort of night I’d have.`,
          replies: [
            { say: "Who listened to yours?", back: `Oh... I coughed into a pillow. It was only me. *Her chisel stops, and then goes on, rather fast.* I used to think I’d be a good patient, if anyone ever wanted one. I had it all planned. I wasn’t going to be any trouble.` },
            { say: "And if they’re all pretending?", back: `Then there’ll be forty well children in Qingyun, and I’ll have wasted a morning finding it out. *She beams at you, black to the eyebrows.* Isn’t that a lovely thing to waste one on?` },
            { say: "You’ve taught me to cough wrong.", back: `You did look at me first. And at the sugar. And then you went “ahem.” I’m sorry, Senior Brother, but I don’t think you’ll ever be ill convincingly. I’ll have to just take your word.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Forty chests",
        start: `Will you breathe with them? In, and hold, and out. They’ll copy you. They won’t copy me, I’m only the doctor. I’ll go along behind with my ear.`,
        mid: [`This one’s perfectly well. So is this one. This one’s had jam.`, `In... and hold... No giggling. That means you, Senior Brother.`, `Clear as a bell. Next, please. Is that your *own* shoe?`, `Shh. Wait. No. That was the pigeon.`],
        splendid: `You got them all breathing at once, the whole row of them, like one big sleeping dog. I could hear everything. I could hear the river.`,
        fair: `Somebody always sneezed. But I’ve been along the line twice, and I’m nearly sure. Thirty-nine of them. All as healthy as onions.`,
        poor: `They were *supposed* to copy you, and I’m afraid that they did. I’ve never heard so much puffing. I went round again by myself after. Thirty-nine onions.`,
      },
      close: {
        place: MARKET,
        pages: [
          `Thirty-nine children go home with a clean bill of health, and a plain sugar pig, because it was a long morning. That leaves one stool empty. “I counted forty,” says Lin Yue.\n\n“I don’t need doing,” says somebody. She’s sitting on the edge of the well with a sack of buttons in her lap, about ten years old, in a grown man’s coat. Her name’s Mai. “I’m not in the line. I’m staff.” She has been watching the whole examination with a professional eye, and one of her small brothers is asleep across her feet. “You missed one,” she says. “Him with the shoe breathes through his mouth.” And she turns her head to the side, and coughs.`,
          `She doesn’t look at anybody when she does it.\n\nLin Yue has gone perfectly still, with the lamp in her hand. Then she walks across and sits down on the well too, as if to rest her feet. “That’s the best one I’ve heard all day,” she says. “How long did it take you to learn?”\n\n“Since the winter.” Mai shrugs inside the coat. “It’s just the one I do. The others only copy it. You needn’t tell them,” and she jerks her chin at the brother, “they think it’s for work.”`,
          `It’s kiln lung. Lin Yue hardly needs to put her ear to the coat, but she does, until the lamp needs trimming, with her eyes shut. There’s a cure. It’s a black draught, brewed fresh every night for thirty nights, out of ember thistle, and there’s no putting it into a pig. Sugar kills it stone dead. One lick in thirty days, and you’d have to begin again.\n\nYou see her understand what that means. So does Niu, who has turned up out of nowhere, as he does, with his slate under his arm. He has the chalk ready. The girl looks from one of them to the other. “What’s it taste like?” says Mai.`,
        ],
        ask: "Lin Yue’s mouth has already begun to say it. She stops. She looks round for you.",
        answers: [
          { label: "“Tell her. She’s staff.”", tone: "neutral", reply: `“It’s the worst thing I’ve ever tasted,” says Lin Yue. Her voice shakes, but she gets to the end. “It’s like licking a burnt stove. And it doesn’t get better, you don’t get used to it. It’s thirty nights, and you can’t have sugar, not any. I’d mix it with something if I could, and I can’t. I’m so sorry.”\n\nNobody says a word. Mai looks at her steadily. “*Thirty?*” she says. And then, “Well, all right.” She’d been told it was nothing by four different people, she says. Nobody had been sorry before. Niu puts away the chalk.` },
          { label: "“I’ll drink the first one with you.”", tone: "righteous", reply: `Mai narrows her eyes at you. “You’re not ill,” she says. “I heard you cough.” Lin Yue makes a noise that’s nearly a laugh. “It’s dreadful,” she tells the girl. “It’s like licking a stove, a burnt one. I can’t make it nice. I’ve only got the truth, and it’s horrid, and it’s thirty nights.”\n\n“And *he’s* having one?” “I’ll have one, too,” says Lin Yue. That night the three of you sit down in a row on the infirmary wall, and hold your noses, and Niu gives the signal. You don’t remember a great deal after that.` },
          { label: "“Ask her what she’d charge.”", tone: "demon", reply: `It surprises Mai into thinking. “To drink something horrible?” She hefts the sack. “How horrible?” “Burnt stove,” says Lin Yue instantly. “All the way down. Thirty nights, and no sugar at all, and I can’t do one thing to help it. I’d be lying if I said it wasn’t the worst in the book.”\n\n“A button a night, then. Good ones.” They shake on it. Lin Yue comes home without a fastening left on her, holding her robe shut with both hands. “She drives a very hard bargain,” she says, shining. “I think she’s going to be terribly rich.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Thirty Nights",
      open: {
        pages: [
          `It was Mai’s idea about the shelf. She couldn’t eat a sugar animal, but she could own one. So every night, when she’d got the black stuff down, and had said what she thought of it, Lin Yue blew one for her and stood it in a turnip on the sill above her bed. A crane for the sixth night. A pig with a hat. By last night there were twenty-two of them, with the moon coming through.\n\nThen it rained. You’ve never known the mountain so wet. And sugar drinks the damp, Senior Brother, says Lin Yue; she knew that, Old Pao had told her; she ought to have *thought*.`,
          {
            by: "2c",
            say: [
              `There’s nothing on the sill this morning but a brown pool and twenty-two sticks. The two small brothers are looking at it. Mai isn’t. She has her face to the wall and the big coat pulled over her head.\n\n“She won’t have tonight’s,” says Lin Yue. “I’ve told her the truth every night, and every night she’s said, ‘Well, all right.’ And today she said, ‘No.’ She wasn’t cross. She only said, what’s the use, it all goes to mud anyway. And I didn’t know what to say to her, because, you know, it had.” She has a stick in her hand. She has been carrying it about since dawn. “If she stops now, it’s all twenty-two to do again. She hasn’t got another twenty-two in her. I’ve listened.”`,
              `There’s nothing on the sill this morning but a brown pool and twenty-two sticks. The two small brothers are looking at it. Mai isn’t. She has her face to the wall and the big coat pulled over her head.\n\n“She won’t have tonight’s,” says Lin Yue. You’ve gone back and drunk it with her, on the bad nights. There’s been a cup set out for you. This morning it’s been put away. “She says that you needn’t come. She wasn’t cross. She only said, what’s the use, it all goes to mud anyway. And I didn’t know what to say to her, because, you know, it had.” She has a stick in her hand. She has been carrying it about since dawn. “If she stops now, it’s all twenty-two to do again. She hasn’t got another twenty-two in her. I’ve listened.”`,
              `There’s nothing on the sill this morning but a brown pool and twenty-two sticks. The two small brothers are looking at it. Mai isn’t. She has her face to the wall and the big coat pulled over her head.\n\n“She won’t have tonight’s,” says Lin Yue. Her robe has been held together with string for three weeks. She’s got a paper twist in her palm. “She’s given me the buttons *back*, Senior Brother. All of them. She’d counted them out. She wasn’t cross. She only said, what’s the use, it all goes to mud anyway. And I didn’t know what to say to her, because, you know, it had.” She has a stick in her hand. She has been carrying it about since dawn. “If she stops now, it’s all twenty-two to do again. She hasn’t got another twenty-two in her. I’ve listened.”`,
            ],
          },
        ],
        ask: "Out in the wet yard a boy with one shoe is standing with his nose against the window. There’s someone behind him. There are rather a lot of them behind him. “They heard,” says Lin Yue.",
        answers: [
          { label: "“Let them in. Can they blow sugar?”", tone: "righteous", reply: `“They’ve watched me do it every day for a month,” she says slowly. “They’ve criticised.” She opens the door. In they come, all thirty-nine, streaming, and stand about on her clean floor smelling of wet dog. The smallest has brought back her pig. She’d only licked it.\n\n“Twenty-two animals,” Lin Yue tells them. “By tonight. It’s hot, and you’ll burn your fingers, and most of them will go pop.” She waits for the chalk. It doesn’t come. “I’m going to make the other thing,” she says. “I’m the only one who can.”` },
          { label: "“She taught them. Now they owe her.”", tone: "demon", reply: `You say it through the window, in the voice you keep for treaties. There’s a stir. Hands go into pockets. Someone has worked out that it’s twenty-two animals, and thirty-nine people, and that anybody who can cough can blow.\n\n“You can’t threaten children, Senior Brother,” whispers Lin Yue. “They’re already queueing,” you tell her, and they are; and nobody’s coughing. She looks at them, and rolls up her sleeves. “Then I needn’t do the sweet one,” she says. “I can just do hers. I can do it *properly*.”` },
          { label: "Go and sit by the girl first", tone: "neutral", reply: `You sit down on the floor by the bed. The coat doesn’t move. After a time it says, “They were good, too. The crane was good.” “It was,” you say. “It had knees.” There’s a long sniff.\n\nThe coat wants to know if *you’d* drink it, tonight, if you were her. You say probably not. You’d want to see twenty-two animals first. “You can’t do twenty-two by tonight,” it says, with scorn; and from the yard comes a crash, and the voice of Old Pao, who hasn’t climbed a hill in ten years, saying, “*Hotter.*”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ember_thistle", effort: 2, use: "the black draught, eight nights of it" },
        { kind: "resource", key: "camphor_wood", effort: 1, use: "a cabinet that keeps out the damp" },
        { kind: "dish", key: "millet_cakes", qty: 6, use: "supper for thirty-nine sugar-blowers" },
      ],
      beside: { skill: "alchemy", minutes: 25 },
      asides: [
        {
          id: "linyue_u3a",
          line: `Don’t put your face over it, it takes your eyebrows. That’s how Shen Lian... well, never mind. I’ve been thinking that bitter isn’t bad, exactly. It’s only bitter. It never told anybody it was anything else.`,
          replies: [
            { say: "You sound like Niu.", back: `He’s asked if he can be a doctor. I said he’d have to learn to be gentle with people. He said, “I am. I only count.” *She strains it through the cloth, and winces for somebody else.* I’ve said he can hold the lamp.` },
            { say: "What are they doing out there?", back: `I daren’t look. I heard a pop, and then a silence, and then somebody said a word that I didn’t teach them. *She listens, stirring.* That’s Old Pao laughing. I didn’t know he could. It sounds like a boot coming out of mud.` },
          ],
        },
        {
          id: "linyue_u3b",
          line: `Mai asked me what my favourite was, last week. Out of the sugar ones. I told her I don’t care for sweet things. And Niu was there, Senior Brother, and he gave me such a look, and got out his slate, and then he didn’t write anything down.`,
          replies: [
            { say: "What did he say?", back: `He said, “I’m saving that one.” I’ve been uneasy ever since. *She skims the pot, and skims it again, though there’s nothing there.* It’s only a thing I say. I’ve said it so long that it’s got quite comfortable.` },
            { say: "Do you like them?", back: `I don’t know. Isn’t that silly? There was one going, and it was for Brother, and if I didn’t want it then nobody had to feel bad. *She has gone rather pink from the steam.* I never thought to go back and ask.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "The bitter itself",
        start: `It has to be black all the way through. If there’s any brown in it, it’s only punishment. I need another pair of hands, and please breathe through your mouth.`,
        mid: [`Not yet. It’s got to smell as if you’ve done something wrong.`, `There. My eyes are streaming. That’s right, that’s how you know.`, `She’ll ask me if it’s a strong one. I’ll tell her yes.`, `Hold the cloth. Tighter. It bites.`],
        splendid: `Black as a boot and clear right through. It’s the best I’ve ever made, and it tastes absolutely disgusting. I tried it. I’m so proud.`,
        fair: `It’s a shade thin. I’ll give her a spoonful more, and I’ll tell her why. She’ll only find out.`,
        poor: `It caught, a little. It’ll work just the same, I’ve checked it three times. But I’m going to have to tell that child it’s worse than usual.`,
      },
      close: {
        pages: [
          `On the thirtieth night Lin Yue takes the lamp into the ward, and lays her ear against the big coat, and stays there. Nobody breathes, except for one. Then she sits up. “I can’t hear it,” she says. “I can’t hear *anything*. It’s only you in there.”\n\nMai thinks this over. She climbs up on the bed, opens the camphor cabinet, and gets down thirty sugar animals, one after another, eight of Lin Yue’s and twenty-two that were made by committee. Some have too many heads. She gives them out along the beds as though she was paying wages. She has one for everybody who coughed. She doesn’t eat hers. She’s holding it behind her back.`,
          {
            by: "1c",
            say: [
              `“This one’s yours,” she tells Lin Yue. It’s a goat. Somebody took great care to get the legs wrong.\n\n“Oh, how lovely! But I don’t really...” says Lin Yue, and there’s a small click. Niu has got out his slate. He turns it round to show her. Her whole column’s clean, but for one mark at the bottom, by itself, with a ring drawn round it. The ward is as quiet as snow. “He told me,” says Mai. “We’ve been waiting *weeks*.”`,
              `“This one’s yours,” she tells Lin Yue. It’s a toad. Somebody took great care to make it look tired.\n\n“Oh, how lovely! But I don’t really...” says Lin Yue, and there’s a small click. Niu has got out his slate. He turns it round to show her. Her whole column’s clean, but for one mark at the bottom, by itself, with a ring drawn round it. The ward is as quiet as snow. “He told me,” says Mai. “We’ve been waiting *weeks*.”`,
              `“This one’s yours,” she tells Lin Yue. It’s a dragon. It’s fast asleep; somebody took great care over that.\n\n“Oh, how lovely! But I don’t really...” says Lin Yue, and there’s a small click. Niu has got out his slate. He turns it round to show her. Her whole column’s clean, but for one mark at the bottom, by itself, with a ring drawn round it. The ward is as quiet as snow. “He told me,” says Mai. “We’ve been waiting *weeks*.”`,
            ],
          },
          `So now it’s late, and the two of you are out on the infirmary step with the wet garden dripping in front of you. She hasn’t eaten it. She has walked about with it all evening, like someone carrying a candle in a wind.\n\n“It’s silly to be shy of a {nick},” says Lin Yue. She holds it up against the lamp in the window, and the light comes through it as brown as tea. “I’m twenty. I’ve had my hands inside people.” There’s sugar on her chin already, from somewhere. She hasn’t noticed. “What if I like it?”`,
        ],
        ask: "She holds it out in the space between you, by its stick. “You could go first. It’s only manners.”",
        answers: [
          { label: "“No. This one’s all yours.”", tone: "righteous", reply: `She nods several times. Then she shuts her eyes, and bites off its head.\n\nYou watch it reach her. She doesn’t say anything whatever. She eats the rest of it down to the stick, quite fast, crunching, with the tears running down on both sides of her nose, and then she looks at the stick, front and back, in case. “I like it,” says Lin Yue thickly. “I like it so *much*, {name}.” She wipes her face on your sleeve, and it sticks. “Do you think that Old Pao’s still awake?”` },
          { label: "“Halves. I’ll have the bad legs.”", tone: "neutral", reply: `It won’t break. It bends. In the end she has to hold it in her teeth while you pull, and it comes apart with a snap, and there are sugar splinters in her hair, and she’s laughing too much to be frightened of it any more.\n\nThen she tastes it, and stops. “Oh,” she says. You sit there side by side and crunch. It takes a good while. When there’s nothing left but the stick she leans her sticky cheek on your shoulder, where it stays, partly because it’s stuck. “I’d have been a horrible child,” says Lin Yue happily, “if I’d known.”` },
          { label: "“And if you hate it, say so.”", tone: "demon", reply: `“I will. I’ll be quite blunt.” She licks it. She frowns, and licks it again, like someone checking a sum. “It’s much too sweet,” she says. “It’s sticking my teeth together. It’s got no... it isn’t *good* for you in any way at all.”\n\nThe {nick} has lost an ear, and then its back. “It’s dreadful,” says Lin Yue indistinctly. She has it by both hands now. When you reach over for a bit, she turns her shoulder on you, quick as a cat, and then is so horrified that she offers you the whole of the stick.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Sugar Cabinet",
    glyph: "糖",
    look: [
      `A camphor cabinet over the sickroom beds, tight against the damp. Thirty sugar animals, new ones every week, and no two with the proper number of legs.`,
      { by: "1c", say: [`On the top shelf stands a goat. You have to have been very brave for the goat.`, `On the top shelf sits a toad. You have to have been very brave for the toad.`, `On the top shelf sleeps a dragon. You have to have been very brave for the dragon.`] },
      `There’s a slate hung on the door. Under “Lin Yue” there is nothing but a chalk flower, gone over so often that it’s nearly carved.`,
    ],
    lifts: ["foraging"],
    art: "A small camphor-wood cabinet with its doors open, on the whitewashed wall of a sunny infirmary, above a row of neat beds. On its shelves stand blown malt-sugar animals on thin purple bamboo sticks, amber and translucent with the morning light shining through them: pigs, rabbits, a crane, a carp, one with two heads, and on the top shelf one lumpy creature that could be anything. A child's slate with a chalk flower hangs from the door on a string. A pot of drying herbs, a window full of green garden. No people. Warm honey light, gentle and funny.",
  },
  ends: [
    "The Sovereign gathered ember thistle for a child with kiln lung, who drank it thirty nights and was cured. On the last night the healer Lin Yue was given a sugar animal, and ate all of it, and shared none, and was applauded.",
    "The Sovereign gathered ember thistle for a child with kiln lung, who drank it thirty nights and was cured. Afterwards the Sovereign and the healer Lin Yue divided one sugar animal between them, by force, on the infirmary step.",
    "The Sovereign gathered ember thistle for a child with kiln lung, who drank it thirty nights and was cured. The healer Lin Yue was then asked for her honest opinion of a sugar animal. She said that it was dreadful, and finished it.",
  ],
  later: [
    {
      who: "linyue",
      talk: {
        id: "linyue_ul_sugar",
        line: `I had to give Old Fu his gout draught this morning, Senior Brother, and I told him, “This tastes like a wet dog.” He was so pleased. He said that forty years of doctors had made him think there was something the matter with his tongue.`,
        replies: [
          { say: "Does anyone refuse it now?", back: `Not one! They want to know what it’ll be like, and then they argue. Somebody said Tuesday’s was more of a wet cat. *She’s trying to look sorry.* I’ve started writing it on the labels.` },
          { say: "And your own column?", back: `One mark. Niu asked if I’d slept, and I said, “Beautifully.” *She holds up a finger before you can speak.* I went back to bed, and he rubbed it out. He waited until I snored. He says I snore.` },
        ],
      },
    },
    {
      who: "linyue",
      talk: {
        id: "linyue_ul_mai",
        line: `Mai’s opened a shop. It’s a tray, really. She sells sugar animals to people who are well, and she’s put her brothers in charge of the sticks. She asked me what a fair price was, and then she doubled it, and then she gave me a discount.`,
        replies: [
          { say: "How’s her chest?", back: `I listen every rest day. There’s nothing. There’s only a heart, going along. *She presses her palm flat on the table, as if it were there.* She says I’ve got to stop crying on the coat. It’s wool, it shrinks.` },
          { say: "Did you buy one?", back: `...Four. *Very small.* I said that they were for the ward. She looked at me just like Niu does. So I went back and told her that one was for the ward.` },
        ],
      },
    },
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_sugar",
        line: `Sect Master, Lin Yue ate a pudding! A whole one! All this time I’ve been putting the spare honey cake in front of her, and she says, “Oh, you have it, Su Tang, I don’t like sweet things,” and I BELIEVED her! I had it! Every single time!`,
        replies: [
          { say: "You were a good friend about it.", back: `I was a pig about it! I’ve worked it out. I owe her a hundred and sixty cakes. *She slaps the flour off her hands.* I’m doing two a day. She thinks they’re left over. Don’t tell the boy with the slate.` },
          { say: "What sort of pudding?", back: `Date! With the sticky bottom! She scraped the dish, Sect Master. She scraped it so hard that the night cook came in to see what was the matter. *Her eyes have filled right up.* I’ve never heard anything so nice.` },
        ],
      },
    },
  ],
};
