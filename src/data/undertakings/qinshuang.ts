// Qin Shuang's undertaking: a victor's rocket of her own. Kept from her own files: forty-one losses to her cousin Haoran, the
// tally, loss nineteen and the night in the snow cave, Old Ba who sold skewers at the clan gate and gave her one after each
// (“losers eat first”), the Qin banner that was once hung upside down, and the thundercloud she stitches inside her collars.
// Written so that it reads right whether or not her forty-second duel has been fought.
import type { Undertaking } from "./types";

const ARENA = { art: "halls/martial_arena_3", name: "The Martial Arena" };
const CLIFF = { art: "spots/thunder_cliff", name: "Thunder Cliff" };

export const UNDERTAKING_QINSHUANG: Undertaking = {
  id: "qinshuang",
  title: "Forty-One Rockets",
  hook: "She has blown off an eyebrow, and says it was nothing",
  place: ARENA,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "It Was Nothing",
      open: {
        pages: [
          `Something goes off under your window like a horse kicking down a door. When you get to the arena there’s a large black star burnt into the sand, and Qin Shuang is sitting in the middle of it. Her hair’s standing straight up. She has one eyebrow.\n\n“THAT WAS NOTHING!” she says. “GO BACK TO BED!”\n\nA helmet comes down out of the night sky, some way off, and rolls. She puts her foot on something quickly. It’s a paper tube, and it’s still smoking. It has QIN SHUANG down the side in red, with the last letters squashed up, where she ran out of tube.`,
          `“It’s a victor’s rocket,” she tells her boots, at what is for her a whisper. When there’s a duel at the clan hold, there’s a rocket for whoever wins it. It comes out of a chest with a seal on. “They let one off for Haoran every time he beat me! EVERY time! Forty-one! I know them all! Red, gold, gold, green, that rubbish blue one!” She rubs her nose, and it comes away black. “Nobody’s ever let one off for me. I don’t CARE! It’s only a noise! I just thought I’d see how you make one! In case! In case somebody ELSE ever wanted one!”`,
          `“And there was nineteen,” says Qin Shuang.\n\nYou know about loss nineteen. It’s the one after which she dug a hole in the snow, and cried in it until morning. She has never told you why it was that one. “I’d nearly HAD him. And he got his rocket, and it was gold. And I was lying there. And then somebody let off another one, from down by the gate. A little one.” She holds up a finger, and draws it a hand’s breadth into the air. She makes a noise with her lips. *Phut.*\n\n“For a joke,” she says. “For me. The entire clan laughed.”`,
        ],
        ask: "She’s on her feet, with the tube behind her back. “You can’t tell ANYONE! If Ruoxi finds out I want a, a FIREWORK, with my NAME on...”",
        answers: [
          { label: "“How big do you want it?”", tone: "demon", reply: `She stares at you. She looks round, to left and right. Then she puts her arms out, as wide as they’ll go, and they aren’t wide enough, and she runs over to the wall and slaps it as high up as she can jump.\n\n“THAT big!” says Qin Shuang. “And I want them to hear it in Frostveil! I want it to knock his HAT off!” Lights are coming on all over the disciples’ court. “It was NOTHING!” she bellows at them, radiant. “GO BACK TO BED!”` },
          { label: "“Then it had better be a good one.”", tone: "righteous", reply: `“You’re not going to laugh?” You’re not. She gives you a hard look, to make sure, from under the eyebrow. “It keeps going off at the wrong END,” she says, all in a rush. “I’ve made six. I’ve been doing it for a week. I’ve told the armoury that it’s moths.”\n\nShe puts the tube into your hands. The name’s been done with real care. You can see where she ruled lines for it first, and then rubbed them out, in case anyone should know.` },
          { label: "“Where’s your other eyebrow?”", tone: "neutral", reply: `Her hand flies up. She feels along her forehead, from one side to the other, and back again. “It was there a minute AGO,” says Qin Shuang.\n\nYou both look for it. That’s the state in which the night watch finds you, on your hands and knees in the sand with a lantern, and the watch thinks better of it and tiptoes off. She’s laughing so hard that she has to lie down in the black star. “Haoran’s got LOVELY eyebrows,” she wheezes. “I hate him!”` },
        ],
      },
      needs: [
        { kind: "resource", key: "saltpetre", effort: 1, use: "the part that goes UP" },
        { kind: "resource", key: "cave_sulphur", effort: 2, use: "the part that bites" },
        { kind: "scroll", key: "shieldTalisman", qty: 2, use: "for the remaining eyebrow" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "qinshuang_u1a",
          line: `I always had the best VIEW! That’s the stupid part! Everybody else had to crane their necks! I was flat on my back in the snow already! Four was the prettiest! It had tails!`,
          replies: [
            { say: "You counted them?", back: `Somebody had to! *Clang.* I’ve got them in the notebook. Colour, height, how long it hung there. Haoran asked me once what colour thirty was. HE couldn’t remember! They were HIS!` },
            { say: "What did Haoran say?", back: `He used to come and lie down next to me and watch it. *She misses the seam altogether.* “Oh, that’s a nice one, Shuang.” And he’d give me his glove for my nose. That’s what’s so ANNOYING about him!` },
          ],
        },
        {
          id: "qinshuang_u1b",
          line: `Smell that? That’s sulphur! It smells of eggs and lightning! When I got struck I smelled like this for a MONTH! Nobody’d sit by me! I had a whole bench!`,
          replies: [
            { say: "I’d have sat by you.", back: `You’d have been sick! *She hits the rock four times, very fast.* You’d have been sick and you’d have STAYED. You would, too. Shut up. Hold the sack.` },
            { say: "Keep the lamp away from it.", back: `I KNOW that! *She looks at the lamp. She looks at the sack. She moves the lamp, with one finger, about as far as you’d move a sleeping dog.* I knew that already.` },
            { say: "How long is a fuse?", back: `Long enough to get behind something! Yan Ming says you count to nine! I counted to five, because I count LOUD. That was the first eyebrow. It’s grown back since!` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Packing the tube",
        start: `Black stuff at the bottom, red stuff at the top, and you tap it! TAP! You don’t HIT it! I’ve been hitting it! That’s what it was!`,
        mid: [`Tap, tap, tap. I hate tapping. It’s like whispering with a hammer.`, `Is it meant to be warm? It’s WARM!`, `Don’t breathe on it! Breathe over THERE!`, `Nine. You count to nine. I’m writing it on my hand.`],
        splendid: `It’s TIGHT! It’s straight! It looks like one out of the chest! I’m going to carry it up there like a BABY! Nobody sneeze!`,
        fair: `It’s got a waist. It’s meant to have a waist! Lots of fast things have a waist! Wasps!`,
        poor: `It rattles. Things in the chest never rattled. We’ll light it from further off! We’ll light it from THERE! With a very long stick!`,
      },
      close: {
        place: CLIFF,
        pages: [
          `She’s picked Thunder Cliff because nobody ever comes here. She plants the stick. She lights the string, counts to nine at the top of her voice, and arrives behind your rock on her stomach.\n\nIt goes up! It goes up as high as a house, spitting red, and she has you by the arm, and you’ll have five bruises there tomorrow. Then it stops, and appears to consider. It lies down on its side in the air. And it sets off, very low and very fast, in the direction of the kitchens.`,
          `You find out where it went, because presently Bai Ruoxi comes up the path. She has a bowl in one hand. In the other, held away from her, she has a black stick with a bit of red paper on it.\n\n“This was in my soup,” says Ruoxi.\n\nQin Shuang has gone the colour of the paper. She’s standing in front of what’s left of the powder with her arms stuck out, like somebody hiding a cow. Ruoxi turns the scrap over. There’s quite enough of it to read. SHUA, it says.`,
          `“They didn’t go like that at HOME!” Qin Shuang bursts out. “It’s the charcoal! It’s this stupid soft southern charcoal, it burns all at once! Old Ba’s went for a whole NIGHT and never even...” And she hears herself, and shuts her mouth so quickly that you hear the click.\n\nIt’s very quiet up there. The soup steams. “What is it for?” says Ruoxi. She isn’t laughing. She doesn’t, as a rule. But you see Qin Shuang get ready for it anyway, all the way down to her feet.`,
        ],
        ask: "Qin Shuang looks at you sideways, with the one eyebrow. It’s a look you’ve seen on people holding up a wall.",
        answers: [
          { label: "“It’s hers. It’s a victor’s rocket.”", tone: "righteous", reply: `Qin Shuang makes a noise like a kettle.\n\n“Ah,” says Ruoxi. She was at the clan hold for some of those duels. She has seen some of those colours. She looks at the black stick for a while, and then she holds it out, by the clean end, as you’d hand somebody back their sword. “It should have been higher,” she says. “Mine was only vegetable soup. Do it again.” She drinks some, on the way down. You hear her crunch something, and stop, and walk on.` },
          { label: "“Mine. I’ve always wanted one.”", tone: "neutral", reply: `“Yours,” says Ruoxi. She looks at the scrap of paper. SHUA. She looks at you, and you look back, with your whole reputation in your face.\n\n“It is a good name for a rocket,” says Ruoxi in the end. She puts it in your hand, and goes down again with her soup. Qin Shuang waits until she’s round the bend. Then she hits you between the shoulders so hard that you have to take a step. “You LIED!” she whispers. “To RUOXI! For ME!”` },
          { label: "“We’re studying the weather.”", tone: "demon", reply: `“With soup,” says Ruoxi. You tell her that it looks like rain. She regards the sky, which is perfectly blue. She regards Qin Shuang’s hair.\n\n“I will need an umbrella, then,” she says. “Tomorrow also?” “EVERY DAY THIS WEEK!” says Qin Shuang. And from then on Ruoxi does carry one, wherever she goes, open, indoors as well; and if anybody asks her about it, she says, “Weather,” and looks at you.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Nineteen",
      open: {
        pages: [
          `She wrote to Old Ba. She showed you the letter, which was short. SEND CHARCOAL. A LOT. IT’S FOR NOTHING. What comes up the mountain nine days later is Old Ba himself. He’s seventy-odd, and he’s about the size of a stool. On his back he’s carrying a sack, and on top of the sack is his stall.\n\nHe puts it down in the arena, and looks Qin Shuang over from the boots upwards.\n\n“You’re thin,” he says. He lights the grill.`,
          `For forty-one losses that man stood at the clan gate, and put the hottest one on the grill into her hand, and looked at something else. Losers eat first, he used to say. He isn’t a talker. She talks for him. She marches up and down in front of the coals with her mouth full, and shows him the tube, and the black star, and the place where the eyebrow was.\n\n“Who packed this?” says Old Ba. “A horse?” He scrapes out a little on his thumbnail, and sniffs it. For somebody who sells mutton, you think, he’s very quick with it.`,
          `So she tells him about nineteen. She does it as a funny story. She does Haoran’s gold one, with her arms, and the whole clan going *ooh*. Then she crouches down, and puts up one finger, and does the other. *Phut.* “And everybody LAUGHED! You must’ve seen it! It came from right by YOU! I never found out who did it! I’d have put them in the RIVER!”\n\nOld Ba’s turning the skewers over. They don’t want turning. “It burnt my awning,” he says.`,
        ],
        ask: "Later, while she’s at the pump with her head under it, he speaks to you, not looking round. “Does she tell that one often?”",
        answers: [
          { label: "“She only told me this month.”", tone: "righteous", reply: `“Ah,” says Old Ba. He moves a coal from one side to the other. “She came by the stall next morning. She’d got ice in her hair. I said, spicy or plain. She said spicy.” It’s far more than you’ve heard out of him all day, and he seems to think so too.\n\nHe wraps the last one up in a square of brown paper, and he looks at the paper rather a long time before he hands it over. “She’d been out in that all night,” he says. “I thought she’d gone in.”` },
          { label: "“You know who did it.”", tone: "demon", reply: `“I know mutton,” says Old Ba.\n\nYou wait. You’re good at that, and there are ministers who’ve wept. He goes on basting, as calm as a wall, until you’ve started to think that you were wrong about him. Then he puts the brush back in the vinegar jar instead of in the oil.\n\n“That’ll be spoiled,” you say. “It’ll be sharp,” says Old Ba. He doesn’t look at you again until supper.` },
          { label: "“She thinks it’s funny now.”", tone: "neutral", reply: `“Does she,” says Old Ba.\n\nOver at the pump she’s come up for air, and she’s roaring at two of the juniors about footwork. He watches her with his chin down. “She laughs like that when she’s got a tooth coming out,” he says. “Always did. Bled all over my counter once, laughing.” He spits neatly past the grill. “Here. You’re thin and all,” and he gives you the hot end.` },
        ],
      },
      needs: [
        { kind: "resource", key: "cinnabar_ore", effort: 2, use: "red. The proper red" },
        { kind: "resource", key: "bat_leather", effort: 2, use: "a case that can hold its breath" },
        { kind: "resource", key: "wyrm_meat", qty: 3, use: "Old Ba wants to see what you’ve got" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "qinshuang_u2a",
          line: `I told him EVERYTHING! The arena, and the seal, and that I’ve got my own hook in the armoury! And d’you know what he said? He said, “Eat.” That’s ALL! I was so happy that I ate nine!`,
          replies: [
            { say: "Is that praise?", back: `From HIM? That’s a PARADE! He told my grandmother once that she’d “do”. She had it stitched on a cushion! *A pause.* I wasn’t meant to say about the cushion.` },
            { say: "He walked nine days.", back: `I KNOW! With the stall! I said, why didn’t you just send the SACK? And he said it was on his way! *She throws out both arms at the entire south of the world.* On his way WHERE?` },
          ],
        },
        {
          id: "qinshuang_u2b",
          line: `Shh! There’s a big one, by the stalactite! You know what I do when I’ve got to be quiet? I shout in my HEAD! I’m doing it now! It’s DEAFENING!`,
          replies: [
            { say: "I can nearly hear it.", back: `Can you? *Breathless, and very low.* What did I say? ...No! Don’t guess! It wasn’t about bats! *The whole roof leaves at once.* Oh, now LOOK!` },
            { say: "How long can you keep it up?", back: `Eleven breaths! That’s my record! Ying Xue timed it! She said it was the most peaceful eleven breaths of her l... *It’s left the stalactite.* THAT DOESN’T COUNT!` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Charcoal, medium rare",
        start: `He says that you do it like MUTTON! Low, and slow, and you turn it! And you DON’T poke it! I’ve poked it. Don’t tell him! Stand in front of me!`,
        mid: [`It’s not doing anything! Is it doing anything?`, `“Leave it be.” “LEAVE IT BE.” He’s said that four times!`, `He’s put PEPPER in it! Old Ba! Why’s there PEPPER?`, `I’m being patient! Look at me! I’m being SO patient! Is it done?`],
        splendid: `It rings! Knock on it! It RINGS! He looked at it, and he went, “Hm,” and he put it in his own sack! We’ve been ROBBED! I’m so proud!`,
        fair: `Some of it’s charcoal, and some of it’s only sort of a sad stick. He says there’s enough. He says that’s how most things are.`,
        poor: `It’s ash. I poked it. I only poked it ONCE! ...Eight times. He’s started another lot without a word. He didn’t even sigh! I wish he’d SIGH!`,
      },
      close: {
        place: CLIFF,
        pages: [
          `The big one won’t be dry until the end of the week. So Old Ba puts up a small one first, to try the powder. He makes it by himself, down at the end of the ledge, with his back to you. It’s a fat little thing in brown paper. He sticks it in a crack in the rock, and touches it with a coal from the grill, and steps back two paces, and no more.\n\nIt goes *phut*.\n\nIt gets about as high as your belt, and lets out one spark, and falls over. “Damp,” says Old Ba.`,
          `Qin Shuang has thrown back her head to laugh. You see her do it. And nothing comes out.\n\nThe smoke’s blowing across the ledge. It’s got sulphur in it, and it’s got mutton fat, and burnt pepper. She stands there with her mouth open and breathes it. You’ve seen her struck by lightning, near enough, and she wasn’t as still as that.\n\n“That’s it,” she says. You’d never have known the voice. “That’s the smell. It was all down the snow. I had it in my hair.” She turns round. “It was YOU.”`,
          `Old Ba looks at his boots. “They’d a chest full, for the lad,” he says. “With a seal on. So I thought. I got a bit of saltpetre, off the pork. I was up all night with it. I’d no more notion than a cow.”\n\n“You LAUGHED at me!”\n\n“I never.” It’s the first time that you’ve heard him raise his voice. “He’d won nineteen. Well, anybody can win nineteen. YOU’D come out of that gate nineteen times, with your nose bleeding, and asked me what was on. It was to have gone as high as theirs.” He wipes his hands down his apron, one and then the other. “It was gold, and all. It was meant to be gold.”`,
        ],
        ask: "Qin Shuang’s mouth is working. She’s scarlet to the ears. “I dug a HOLE,” she says. “I was in it all NIGHT!” She looks at you, quite wildly, for help.",
        answers: [
          { label: "“Say it quietly. He’s right there.”", tone: "righteous", reply: `She tries. She really tries. You can see it going up and down in her throat, as if she’d swallowed something with corners.\n\n“Thank you for my rocket,” says Qin Shuang, in a whisper. It’s got a crack right through it.\n\n“It was a bad one,” says Old Ba. “It was MINE,” she says; and that’s the end of the whispering. She has him clean off the ground. All that you can see of him is the boots.` },
          { label: "“Then shout. Let them hear it at home.”", tone: "neutral", reply: `She goes to the very edge of Thunder Cliff, and fills her chest, and faces north.\n\n“THAT WAS FOR ME!” roars Qin Shuang. It goes out over nine valleys. Birds get up. “THE LITTLE ONE! THAT WAS FOR ME!” It comes back from the far side, for me, for me, me. She stands and listens until it’s all gone.\n\nThen she sits down rather suddenly, and Old Ba puts something hot in her hand, and looks at the view.` },
          { label: "“You did say you’d put him in the river.”", tone: "demon", reply: `“I DID!” cries Qin Shuang. She’s across the ledge in two strides. She picks up Old Ba under one arm, like a rolled carpet, and gets as far as the path with him before her knees go. She sits down in the dust, still holding on, and howls like a six-year-old, with her face in his apron.\n\nHe’s been sat on his own hat. He pats what he can reach of her. “There’s no river up here,” he remarks to you, over her head. “I looked.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Losers Eat First",
      open: {
        pages: [
          { by: "1c", say: [
            `It’s standing in the middle of the arena, and it’s taller than you are. It’s in black bat leather with a red nose, and Ruoxi has been round it with a plumb line. “It leans,” she said. “A hair.” She’s been back with the plumb line four times since. She has told nobody what it’s for. She’s simply told them that they’re to be there.`,
            `It’s standing in the middle of the arena, and it’s taller than you are. It’s in black bat leather with a red nose, and as far as the whole mountain knows it’s yours. You’ve been congratulated on it. An elder has asked, very delicately, whether you’d been under any strain. Ruoxi heard him. She said, “It is a good name for a rocket.”`,
            `It’s standing in the middle of the arena, and it’s taller than you are. It’s in black bat leather with a red nose. Ruoxi’s in the front row, bolt upright, under an open umbrella, and so by now are eleven of the junior disciples. If anybody asks, they’ve been told there’s going to be weather.`,
          ] },
          `Old Ba’s stall is next to it, and the smell’s going all round the mountain. There’s a board on it, in Qin Shuang’s hand. FREE SKEWERS! LOSERS ONLY!\n\nEverybody’s come. And there they all are, three hundred people in a ring, twenty paces off, breathing in through their noses. Nobody moves. “I regret that I don’t qualify,” says one of the elders, and his stomach contradicts him. You can hear the fat spit.`,
          `“COWARDS!” says Qin Shuang. She’s up on the counter. “I lost FORTY-ONE TIMES! In a ROW! To ONE PERSON! With EVERYONE watching! I lost to a BOOTLACE! I bet there’s nobody here who’s lost to a BOOTLACE!” She holds out her hand, and Old Ba puts the first one in it. She takes an enormous bite. She’s never looked less ashamed of anything in her life.\n\nAnd not one of them stirs. They’re all looking at you.`,
        ],
        ask: "She’s seen it too. She jabs the skewer at you across the sand. “YOU! What did YOU ever lose? And don’t you dare say ‘nothing’!”",
        answers: [
          { label: "“To you. On Tuesday. You cheated.”", tone: "demon", reply: `“I DID NOT!” It must be audible in Frostveil. “That was a FEINT! There’s nothing in the rules about SAND!” But she’s glowing like a lamp, and she throws you a skewer, and you catch it by the hot end.\n\nThat does it. If the Sovereign of Cloudpeak can be beaten with a handful of sand on a Tuesday, then anyone can. They come over the arena like a landslide. The elder with the stomach’s in front. “My hair!” he’s shouting. “I lost my HAIR!”` },
          { label: "“An argument, to a girl of six.”", tone: "neutral", reply: `“What ABOUT?” It was about whether fish know that they’re wet. You were quite sure of your ground at the start. “And do they?” says Qin Shuang, and you’re obliged to say that they don’t, and that she’d made you cry a little.\n\nSomebody laughs. A very small disciple runs out over the sand, holding her lip up. “I lost a TOOTH!” she yells. She gets two. And then they’re all coming, in ones and twos, and then in a crowd, telling Old Ba about it before they’ve even got there.` },
          { label: "“A friend. I never said that I was sorry.”", tone: "righteous", reply: `It’s so quiet that you can hear the coals. Qin Shuang gets down off the counter. She brings it over herself. “That counts,” she says gruffly, and puts it into your hand, hot end first, and looks at something else.\n\nThen one of the kitchen men walks out across the sand. “My wife’s mother,” he says to Old Ba. “We’d words.” Behind him there’s somebody else. Nobody pushes. It takes an hour; and each of them says it, and each of them gets the hot end, and they stand about together afterwards with grease on their chins, talking.` },
        ],
      },
      needs: [
        { kind: "scroll", key: "fiveThunderSeal", qty: 1, use: "the bang, written down" },
        { kind: "herb", key: "ashpepper", qty: 6, use: "for a recipe that never worked" },
        { kind: "resource", key: "ash_obsidian", effort: 1, use: "an arrowhead that won’t mind fire" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "qinshuang_u3a",
          line: `It’s got to say it in the SKY, so you’ve got to write it backwards! Or upside down! Or is it both? I had it a minute ago! Grandmother’s going to look for that bolt from the GATE!`,
          replies: [
            { say: "Which way does the bolt go?", back: `UP! Ours goes up! *She turns the paper round. She turns round herself.* If it’s wrong the right way up, and we’ve got it wrong... Hold that end. No, the OTHER end. I’ve got ink in my ear.` },
            { say: "Write to your grandmother.", back: `I did! I said, look south on the ninth, about supper time, if you’re not busy! *She blots it, rather hard.* She wrote back. She’s asked the whole street. She said to bring chairs.` },
          ],
        },
        {
          id: "qinshuang_u3b",
          line: `I keep thinking about him doing it. All night, with that lamp, and those great thumbs, and he’d never even SEEN one up close! And I went and hated it. For YEARS! I hated it more than I hated losing!`,
          replies: [
            { say: "You weren’t to know.", back: `I could’ve ASKED! It came from right by the stall! *The brush has stopped.* I was at that counter the next MORNING! He gave me a skewer and he said nothing! He could’ve SAID!` },
            { say: "He didn’t mind.", back: `He’s got a burn. Here, on his thumb. I saw it that same morning, and I said, “What’s that?” and he said, “Onions.” *She scrubs at her eyes and leaves a black stripe.* You don’t BURN yourself on ONIONS!` },
          ],
        },
      ],
      make: {
        kind: "bow",
        title: "One arrow, on fire",
        start: `YOU do it! My hands are... they’re FINE! They’re BUSY! Hit the string! At the bottom! Not the rocket! The STRING!`,
        mid: [`Wait! WAIT! There’s a cat! ...Go on!`, `Breathe out first! Why am I breathing out?`, `If you miss, we never speak of it! If you hit it, we never STOP!`, `Nine! Eight! I’m counting! I’m not even there yet and I’m counting!`],
        splendid: `You HIT it! From THERE! Did everybody see that? Get DOWN! Everybody get DOWN! No! Look UP! Look UP!`,
        fair: `It’s caught! It’s going! It’s going the pretty way round, but it’s GOING! Get behind me! No, I want to see! Get NEXT to me!`,
        poor: `That’s the stall! That’s the awning! Old Ba, the AWNING! ...Oh, it’s blown across! It’s lit it! It’s LIT it! Nobody panic! UP! Look UP!`,
      },
      close: {
        pages: [
          `It goes up with a scream, on a stalk of red fire, and it goes on going up. The noise drops away. There’s nothing left of it but one spark among the stars. You’ve got time to think that it’s failed.\n\nThen the whole sky’s a bolt of lightning. It’s red as a coal, and it’s as long as the mountain, with branches; and the crack comes after, and every roof on Cloudpeak jumps. It points straight UP. “It’s the wrong way ROUND!” screams Qin Shuang, in ecstasies. Old Ba has his hat off. “It’s right,” he says. “That’s how it goes on the gate.”`,
          `Three hundred people are bellowing her name. She isn’t listening. She’s looking at Old Ba, who has gone round behind his stall.\n\nHe’s got something under his apron. It’s a fat little thing in brown paper. “It’s nothing,” he says. “I’ve had a few years to think where I went wrong, that’s all.” He sticks it in the sand. “Less pepper,” says Old Ba. He takes a coal from the grill, and touches it, and he steps back; and he puts out one arm across Qin Shuang, as if she were about four feet high.`,
          `*Phut.*\n\nIt gets up as high as the wall. It coughs. It turns over, like somebody in bed, and out of it there falls a single spark, a round gold one, about as big as what drips off a skewer. It hangs there in the dark for just as long as it takes to see that it’s gold.\n\nNobody makes a sound.\n\n“THAT ONE’S MINE!” roars Qin Shuang, with both fists in the air. “THAT’S MY ROCKET!” And every last one of them who’d lost something, which is everybody, yells the place down.`,
          `By midnight there’s only the grill, going red and grey. She sits on the arena steps with her shoulder against yours and her boots stretched out in the ash. She hunted all over the sand for it. She’s got it in her lap: a burnt tube, a bit of string, and a square of the paper that he wraps the mutton in. There’s something on the inside, in grease pencil, where nobody could ever have seen it.\n\n“I asked him. He put it in the other one, too,” she says. It’s that small voice, that she hasn’t got a use for as a rule. “It says nineteen. And then it says...” She gives you the paper.`,
        ],
        ask: "“I know what it SAYS,” says Qin Shuang. “Read it to me anyway, {name}.”",
        answers: [
          { label: "Read it to her, very low", tone: "righteous", reply: `“*Nineteen*,” you read. “*Up you get.*”\n\nShe nods. She goes on nodding. After a bit she takes back the paper, and folds it in four, and undoes her collar. There’s a silver thundercloud stitched on the inside, no bigger than a thumbnail; and she tucks it in behind that, and does the collar up again. “Don’t say anything,” says Qin Shuang.\n\nYou don’t. It’s the longest you’ve ever heard her be quiet. You lose count of the breaths somewhere after a hundred.` },
          { label: "Shout it at the top of your voice", tone: "demon", reply: `You get up on the top step, and let them have it. “NINETEEN!” The arena gives it back. “UP YOU GET!”\n\nShutters bang open the whole way down the mountain. Somebody falls out of bed. “UP YOU GET!” howls Qin Shuang, beside you, with tears running down into her grin; and by the third time there are voices answering from the dormitories, and somewhere below Old Ba bangs on a wall and tells you both that some people have got mutton to salt.` },
          { label: "Give her the last skewer. Then read it", tone: "neutral", reply: `There’s just one left, at the edge, where it kept hot. You hold it out, and look at something else.\n\nShe takes it. “*Nineteen*,” you read, to the grill. “*Up you get.*” For some while there’s only chewing. Then something bumps you on the arm. She’s eaten exactly half. She’s holding out what’s left, by the cold end, so you’ll have the hot one. “You lost too,” says Qin Shuang. “I was THERE. On Tuesday.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Phut",
    glyph: "炮",
    look: [
      `A burnt tube of brown butcher’s paper, as long as a hand, that once rose to the height of a wall and gave off one gold spark.`,
      `She keeps it on her hook in the armoury, above the sabre. It has its own cushion. The cushion says IT WILL DO.`,
      { by: "3o", say: [
        `Under it hangs a list of everyone who lost to anybody that day. Yours is the name at the top, with “TUESDAY” after it, underlined.`,
        `Under it hangs a list of all the things people owned to that night. It starts with a tooth, and “fish, whether wet”.`,
        `Under it hangs a list of what everybody lost that night. Some of the lines have been crossed out since. One of them is yours.`,
      ] },
      `When any junior loses badly, she takes it down, and lets them hold it, and makes the noise.`,
    ],
    lifts: ["mining"],
    art: "16:9. A mountain arena at night seen from the steps, small crowd in silhouette: high above, a gigantic red firework in the shape of a branching lightning bolt that points upwards is fading out; low in the foreground, barely above a wall, one tiny round gold spark hangs over a fat little brown-paper rocket. Beside it a tiny old skewer-seller’s stall with a red-hot grill and scorched awning. Storm blues, coal red, one point of gold; loud and tender.",
  },
  ends: [
    `Qin Shuang had a rocket in the shape of the Qin thunderbolt sent up over Cloudpeak, and it was seen in Frostveil. The one she kept was the other one. It has a line written inside it, and the Sovereign has read it to her, very low.`,
    `Forty-one rockets went up for the cousin who beat Qin Shuang, and two for her, and both of those went “phut”. The juniors of Cloudpeak now shout “Nineteen!” at anybody who falls over, and nobody can remember why.`,
    `Once a year there are free skewers at the Martial Arena, for losers only, and the queue goes round the mountain. The Sovereign stands in it with everybody else. Qin Shuang gives him the hot end, and looks at something else.`,
  ],
  later: [
    {
      who: "qinshuang",
      talk: {
        id: "qinshuang_ul_hold",
        line: `Grandmother wrote! They SAW it! The whole street, on chairs! She says that Old Ba’s wife stood up and shouted “IT’S THE RIGHT WAY ROUND!” and nobody at the clan hold knows what that means except about FOUR of us!`,
        replies: [
          { say: "Old Ba’s got a WIFE?", back: `I KNOW! Fourteen years I’ve been eating there! He says that nobody asked! She made the PAPER! I mean she cut it up! It’s been two of them all along!` },
          { say: "Did they see the little one?", back: `From Frostveil? NOBODY could! *She folds the letter up small.* Grandmother says that at the end there was one more star than usual. For about a breath. She’s only being nice. She’s NEVER nice!` },
        ],
      },
    },
    {
      who: "ruoxi",
      talk: {
        id: "ruoxi_ul_soup",
        line: `Qin Shuang has a list of losses on the armoury wall. I am on it three times. I went to correct the date of one. While I was there I added a fourth. She had not known about the fourth.`,
        replies: [
          { say: "What was the fourth?", back: `It is private. *A pause of exactly one breath.* It was the fifteenth bout. On the river. We have both claimed it for years. She read it, and she could not speak. I have never enjoyed losing so much.` },
          { say: "Did you get a skewer?", back: `Three. The old man remembered me from the clan hold. He said, “You’re the other one who never cries.” I said that I had smoke in my eyes. He said, “That’s what it’s for.”` },
        ],
      },
    },
    {
      who: "qinshuang",
      talk: {
        id: "qinshuang_ul_junior",
        line: `One of the juniors lost SIX today! Six! He was sitting behind the water butt with his hood up! So I sat down as well, and I didn’t say ANYTHING, and I gave him the hot end! It nearly KILLED me!`,
        replies: [
          { say: "And then?", back: `And THEN I did the noise. *Phut.* He looked at me. And he did it back! We did it for about an hour! The Arena Master thinks that there’s something wrong with the butt!` },
          { say: "You looked at something else.", back: `At a WALL! I know that wall really well now! Is that what he did? All those times? Just stood there and looked at a wall and WANTED to say things? *She shakes her head.* He’s so STRONG!` },
        ],
      },
    },
  ],
};
