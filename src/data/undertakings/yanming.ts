// Yan Ming's undertaking: a copper bath. Kept from her own files: the left ear that has been going these two years, her Da who struck his
// bells and watched her face to know, soot, ale, the lads, Auntie the hammer, the cow Feng Ling paid her in.
import type { Undertaking } from "./types";

const FORGE = { art: "halls/artifact_forge_3", name: "The Artifact Forge" };
const NIGHT = { art: "halls/artifact_forge_4", name: "The Forge, with the Doors Shut" };
const YARD = { art: "halls/martial_arena_3", name: "The Barracks Yard" };

export const UNDERTAKING_YANMING: Undertaking = {
  id: "yanming",
  title: "Room for the Knees",
  hook: "The biggest quenching trough in the empire, and it isn’t for quenching",
  place: FORGE,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "A Trough for Anchors",
      open: {
        pages: [
          `You can hear Yan Ming laughing from the bottom of the hall steps, so when it stops as you come round the door you notice. She’s flung her apron over something on the bench. She leans on it. The thing under the apron goes *bong*.\n\n“Sovereign! Ha! Nothing! It’s a trough.” She looks over her shoulder at the lads, six of them, all hammering extremely hard. “For quenching. For big stuff. For anchors.”\n\n“We’re on a mountain,” you say.\n\n“That’s what I TOLD them,” says Yan Ming, “and they’re all being ever so good about it.”`,
          `She gets you round behind the coal hole, where the cow is. The cow looks at the pair of you and goes on chewing.\n\n“You know the bath-house,” says Yan Ming. “I go last. It’s only fair. I get in, and it goes black. They’ve to drain it and scrub it, and there’s an old girl called Peony who does the scrubbing. She’s never said a word. She just looks at it.” She rubs her nose, and there’s more soot on it than before. “So I wash at the pump. Bits at a time. I’ve not been wet all over at once since I was fourteen, love. I’ve not been *in* anything. And I’ve tried a barrel! I got in that all right.”\n\n“And out?”\n\n“They had to saw it,” says Yan Ming.`,
          `She pulls the drawing out from behind the cow’s manger. It’s on the back of a bill for nails. It has been rubbed out and drawn again so many times that the paper’s gone to fur. It’s a bath, copper, with a rolled lip and a slope at one end for the shoulders. It’s enormous. Along the side in tiny letters, where most smiths would put the gauge, it says, *room for knees.*\n\n“I’ve made the Emperor’s nephew a bath,” she says. “I’ve made one for a PIG. It never once crossed my mind.” Her voice has gone down to what is, for her, a whisper. In the forge the lads have stopped to listen. “I’d like to go right under. That’s all. Head and everything. The once, so I know what colour I am.”`,
        ],
        ask: "She folds the paper up small. “Daft, isn’t it?” she says. “A great lump like me. You can say.”",
        answers: [
          { label: "“It wants to be longer. You’ve been mean.”", tone: "righteous", reply: `“I never!” She snatches it back and holds it out at arm’s length. Then she lies down. She does it there and then, flat on her back in the straw, in front of the cow. “Mark me off,” says Yan Ming.\n\nYou scratch a line at her heels and one above her hair. She gets up and looks at the distance between them with her hands on her hips. It’s four inches over the drawing. “Well, I’ll be blowed,” she says, much moved. “I’ve been drawing her for somebody else.”` },
          { label: "“Is there room for two?”", tone: "demon", reply: `There’s a laugh starting. You see it start. It gets as far as her chest, and then she goes red from the collar up, a real furnace red, and she looks at the drawing instead of at you.\n\n“It says KNEES,” says Yan Ming. “It doesn’t say whose.” She turns round, walks into the cow, begs its pardon, and goes back in to shout at six lads who haven’t done anything. You hear her tell them that anchors are getting bigger all the time.` },
          { label: "“What did the old lady’s face look like?”", tone: "neutral", reply: `“Peony’s?” She thinks about it. She does the face: patient, weary, one eyebrow. It’s wonderfully exact. “Like I’d brought a horse in. She’s got bad knees, and she’s down there with a brush, on account of me. And she says, ‘Never mind, dear, I expect it’s honest.’”\n\nShe blows out her cheeks. “I’d sooner she’d hit me. When I’ve got my own,” says Yan Ming, “I’m having her up. She can go first. I’ll put flowers in it, and I’ll scrub it after, and she can stand there and look at ME.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "copper_ore", effort: 3, use: "the bath. It’s a lot of bath" },
        { kind: "resource", key: "flame_lily", effort: 1, use: "to bring the copper up pink" },
        { kind: "pill", key: "purifyPill", qty: 3, use: "so the water stays water" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "yanming_u1a",
          line: `Give it a tap before you swing, love. Hear that? Dull. There’s nothing behind it. Now go along. Tap. Tap. There! Ooh, did you hear her? She’s laughing! *She has her right cheek flat on the rock.* Come round this side of me, I can’t hear you over there.`,
          replies: [
            { say: "Go round to her right.", back: `That’s better. There you are! *She’s cheerful about it, a bit too quickly.* You were very faint. I thought you’d gone off me. Mind your fingers.` },
            { say: "Is it worse, the left one?", back: `It’s no worse! It’s no better. It’s like having a coat hung over that side of the room. *She hits the wall an enormous blow.* There’s nothing wrong with THAT, is there? Eh? I heard that!` },
          ],
        },
        {
          id: "yanming_u1b",
          line: `The lads have had a whip-round. They’ve got me a present, “for the anchors”. It’s a duck. It’s a little tin duck, and they’ve weighted it so it floats. They handed it to me with their faces absolutely straight.`,
          replies: [
            { say: "So they know.", back: `They’ve known since Tuesday! One of them measured my stool! *She wipes her eyes, laughing.* I had them in that yard two hours yesterday telling them the principles of marine quenching. And they took NOTES.` },
            { say: "Does the duck float well?", back: `Beautifully. He’s got a lean on him, he looks like he’s heard a rumour. The little lad did the feet. You can’t even see the feet once he’s in. He said, “Ma’am, but the duck’d know.”` },
            { say: "They’re fond of you.", back: `I shout at them from morning till night! *She shakes her head over it, and brings down half a hundredweight of ore.* I shouted at them about the duck. I said the rivets were a disgrace. Then I went and stood in the coal hole.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Raising the big belly",
        start: `Right! She starts flat, and we talk her round. Little taps, all over, from the middle out. You take that side. If we meet in the middle we’re married, that’s the rule. Ha!`,
        mid: [`Don’t chase the dent. Go round it. Let it think it’s winning.`, `Get in and see if she fits. Not with your BOOTS on!`, `She’s singing! Do you hear? No, listen, that’s A!`, `Lip’s next. You fold it over like a sheet.`],
        splendid: `Oh, look at her. *She runs the flat of her hand all the way round, and there isn’t a catch in it.* I’ve made crowns that weren’t as round as that. Get the lads. No, don’t get the lads.`,
        fair: `She’s got a wobble on the left. So’ve I! We’ll shim that foot. Oh, she’s a beauty. I could keep a whale in there!`,
        poor: `She’s got a few more corners than I drew. Never mind, love. It’s only my backside that’ll know. Copper’s forgiving. It’s why I like it.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `She has sent the lads home and barred the big doors. It takes forty-four buckets. You heat it the forge way: she draws horseshoes out of the fire, red, and drops them in, and they go down hissing with a rope of bubbles behind them, until the whole hall’s gone soft with steam, and the bath’s glowing in the middle of it like a harvest moon. The tin duck goes round and round.\n\nThere’s a screen. You’re on the other side of it with the towels. “Don’t go AWAY,” says Yan Ming’s voice. “If I get stuck I want it to be you.”`,
          `You hear the apron hit the floor, and the boots, one and two. You hear a toe go in. Then there’s a long, long sound of water moving over, and a silence, and then a voice you hardly recognise says, “Oh. Oh, my *knees* are in.”\n\nShe laughs for a while. She sings a bit. She reports on the colour of the water, and later on the colour of Yan Ming, who’s got a great many more freckles than anyone had been led to expect. “I’m going under!” she says. “Count for me! If I’m not up in a hundred, sell the cow!”\n\nYou count. Water slaps the copper and goes quiet. You get to thirty. You get to sixty.`,
          `At ninety you’ve got your hand on the screen. Then up she comes, with a crash and half the bath over the floor, and she doesn’t laugh.\n\n“Say something,” says Yan Ming. “No. Wait till I’m under, and THEN say something.” There’s a splash. You feel a fool, but you put your mouth to the side of the bath and tell the copper that she’s clean.\n\nShe comes up slowly this time. There’s a hand on the top of the screen, holding on to it. It’s pink. You’ve never seen the nails before. “I heard that,” she says. “I heard it on both sides, {name}. I’ve got two ears in there. It comes in through my *teeth*.”`,
          `Out in the dark, across the yard, somebody’s hammering. One of the lads has stayed late in the small shop to finish a blade. It’s a nice clean stroke; you’ve been hearing it for some time without noticing. She’s gone back down to listen to it, just for the joy of the thing.\n\nThis time she’s not under for a count of ten. When you’ve handed her round a towel and she comes out from behind the screen in it, scrubbed, streaming, with her hair flat to her head, there’s no colour in her at all. “There’s a tick in that,” says Yan Ming. “Behind the ring. That blade’s cracked. Little one, right up by the tang.” She’s dripping on your boots. “I had that in my hands this morning, love. I rang it. I *passed* it.”`,
        ],
        ask: "She looks at the long rack by the door, at the tags and the dates, and at the gaps. Her lips are moving. She’s counting.",
        answers: [
          { label: "“Get dry first. Then we’ll count.”", tone: "righteous", reply: `She stands there and lets you do her hair, which you suspect nobody has done since her Da. You can feel her thinking through the towel. Behind her the bath ticks as it cools.\n\n“Two hundred and fourteen,” says Yan Ming at last, from underneath. “Since the snow went. I’ve sent out two hundred and fourteen since then, and I’ve rung every one of them, and I’ve said, ‘Lovely, off you go.’” She puts her hand up and holds the towel still. “There’s boys on the end of those,” she says.` },
          { label: "“You’re sure it’s the blade?”", tone: "neutral", reply: `“No,” she says. “I’m NOT sure. That’s what I’m telling you! I’ve been sure all year!” It’s the loudest thing she’s said all night, and it goes round the hall and comes back to her.\n\nShe goes across the yard in her towel and her boots. She gets the blade off an astonished lad, lays it over Auntie’s anvil, and gives it one smart rap an inch above the tang. It falls in two. It makes a pretty sound. She picks up both halves. “Two hundred and fourteen,” she says to them. “Since the snow went.”` },
          { label: "Take the ledger down for her", tone: "demon", reply: `You put it open on the bath’s broad lip, and hold the lamp. She goes down the page with a clean pink finger, leaving wet spots. It’s all there in her great square hand. *Rung. Good. Rung. Good. Rung, lovely one.*\n\n“Two hundred and fourteen,” says Yan Ming. She gets to the bottom and doesn’t turn over. “Da used to put a little bell in the margin,” she says, “when he was certain. And there’s a page where they stop. I found it after. I thought he’d run out of ink.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Two Hundred and Fourteen",
      open: {
        pages: [
          `She hasn’t slept, and she’s black again to the elbows. She has drawn up a table: patrols, garrison, the legion, the road wardens, one tailor. The tin duck’s on the page to hold it down.\n\n“They’ve all got to come in,” she says. “Every one. I sit in the bath, and somebody taps them on the side, and I’ll know. I tried it with that one from last night. I tried it on a dozen good ones as well. I get it right every time, love! I’ve never heard so well in my life. It’s like going from a keyhole to a window.” She’s rubbing her left ear with the heel of her hand as if she’d wake it up. “It’s only that I’ve to say why.”`,
          `The hall’s getting ready to open. Somebody’s whistling, and somebody is telling the cow good morning. Yan Ming looks at the door.\n\n“They come over the mountains to be taught by me,” she says. “That little one walked from the coast. Tongs. He walked for a month. I’m the one who can hear if it’s true, that’s all I’ve *got*, anybody can hit things! And I’m to stand on a box and tell them, sorry, lads, I’ve been guessing.” She tries a laugh, and it falls on the floor. “Da never told anybody. He used to strike one, and look at me. And I’d grin, if it was good. I thought he was sharing it. I was so proud, I thought, he wants me to have the first of it.”`,
        ],
        ask: "The bar’s being lifted on the big doors. “Quick,” says Yan Ming. “What do I say to them?”",
        answers: [
          { label: "“Say it like you told me.”", tone: "righteous", reply: `So she gets up on the box. She says it. It’s one breath, more or less, and rather loud, and she finishes, “...so I’ve one good ear, and I’ve a bath, and that’s how it is, and if anybody wants to go to another shop I’ll write them a good letter.”\n\nNobody goes. It’s very quiet. Six lads look at their boots, and then all six of them look at Tongs, who’s twelve, and has turned the colour of cheese. Yan Ming doesn’t see it. She’s got her eyes shut. You do.` },
          { label: "“Say the Sovereign’s ordered an inspection.”", tone: "neutral", reply: `“Would you?” It’s painful how glad she is. You go out and order one. All blades since the thaw, by nightfall tomorrow, for reasons of state. The lads say yes, Sovereign, and run for their coats.\n\nOnly the smallest one hangs back. That’s Tongs. He’s twelve, and he’s called that because he drops them. “All of them, sir?” he says. “Back in here? For her to ring?” When you say yes, he looks at the bath and then at you, and goes the colour of cheese.` },
          { label: "“Say you’re testing the bath.”", tone: "demon", reply: `“For anchors!” cries Yan Ming, and off she goes; it’s magnificent. It’s got salt water in it, and an admiral. The lads listen with their caps in their hands. At the end they say yes, ma’am, all the blades, ma’am, and file out. Nobody’s laughing. That’s the odd thing.\n\nThe last of them is Tongs, who’s twelve, and is called that because he drops them. He’s gone the colour of cheese. “She knows, then,” he says to you, very low, on his way by. “Doesn’t she, sir?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "qilin_horn", effort: 1, use: "a tapper with no note of its own" },
        { kind: "resource", key: "glowcap", effort: 1, use: "a lamp to see by from under water" },
        { kind: "dish", key: "flameberry_ribs", qty: 4, use: "she’ll be in there two days" },
      ],
      beside: { skill: "forging", minutes: 20 },
      asides: [
        {
          id: "yanming_u2a",
          line: `Every one of these I can tell you who it’s for. That’s Big Shu’s, he’s left-handed. That’s for the lad who hums. That’s a girl from the ferry, her first one, and she kissed it. I say goodbye to them, love. I go, “Off you go, look after her.” *She has stopped hammering.* And I hadn’t looked.`,
          replies: [
            { say: "You didn’t know.", back: `I did, though. A bit. I’d started ringing them twice. And I’d started ringing them near the lads, so I could see if anybody winced. *Slowly.* Oh, you beggar. Da, you old beggar. That’s what you were at.` },
            { say: "You’re looking now.", back: `I am! I’m going to look till my toes drop off! *She fetches the bar such a clout that the cow complains from the yard.* Pass me the next one, love. What’s she called? They’ve all got to have a name while they’re in. I’m not doing it by numbers.` },
          ],
        },
        {
          id: "yanming_u2b",
          line: `It’s a rum thing. I only go deaf to the bad news. I can hear a good ring, clear as you like! It’s the little tick behind it that I’ve lost. I’ve been going about all year thinking everything I made was perfect. I was that HAPPY.`,
          replies: [
            { say: "Most of it was perfect.", back: `Most! *She groans, and then she can’t help it, and she’s shaking all over with laughter.* That’s what they’ll put on the stone, love! “Here lies Yan Ming. MOST of it was perfect.”` },
            { say: "Were the lads happy?", back: `Now you say it. They’ve been funny. Quiet. I put it down to spring. And that Tongs drops everything he touches! He dropped nine good swords down the well-shaft. Nine! I’ve had it out of his wages.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Listening, from underneath",
        start: `You tap, and I’ll go under. One finger up is good. If I put my fist up, love, you lay it over there on the straw. Lay it gently. It’s not her fault.`,
        mid: [`*One finger.* Big Shu’s! She’s sweet as a nut!`, `Again. Lower down. There’s something shy in there.`, `Rib, please. Don’t get it in the water. Oh, too late.`, `*A fist, held up a long time.*`, `I’m going to be a prune. I’m going to be a CLEAN prune.`],
        splendid: `That’s the lot, and I didn’t have to go back for one. I’d swear to every one of them in front of my Da. Help me out, my legs have gone to string.`,
        fair: `I had to have some of them three times. It’s hard to tell a crack from a heartbeat, down there. It’s done, though. That’s done. Give us your arm.`,
        poor: `I lost my place, and we’d to start the whole legion over. My ears are full of soap. But I’d sooner go round twice. I’ve had a year of going round once.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `There are two hundred and four on the rack, and nine on the straw. That comes to two hundred and thirteen, and she says she knows about the other one. She says it rather fast.\n\n“Nine,” says Yan Ming. She’s in your coat, with her hair in a towel, and her feet in a bucket to bring them round. She’s got a rib. “It ought to be more, love. I’ve been working it out in there. I’m as deaf as a boot to that tick. There’s always one bad in seven, whoever you are! There should be thirty-odd.” She frowns at the straw. “So where’s the rest got to?”`,
          { by: "2o", say: [
            `Nobody says anything. The lads have been hauling water for two days. They’ve heard her say it out loud from a box, and it seems to have made them braver, or more ashamed. There’s some shoving. Then Tongs is out in front with his cap in his hands. “They’re down the well-shaft,” he says.`,
            `Nobody says anything. The lads have been hauling water for two days. If any of them ever believed in the inspection, it’s been over since the first fist came up. There’s some shoving. Then Tongs is out in front with his cap in his hands. “They’re down the well-shaft,” he says.`,
            `Nobody says anything. The lads have been hauling water for two days, and there hasn’t been an anchor in any of it. There’s some shoving. Then Tongs is out in front with his cap in his hands. “They’re down the well-shaft,” he says.`,
          ] },
          `“I can hear it,” says Tongs. “The tick. I thought everybody could. And you’d go, ‘Lovely, off she goes,’ and I’d look at the others, and they didn’t know what to do, ma’am, you’d *passed* it.” He’s wringing the cap like a dishcloth. “So I’d carry it out to the rack, and I’d trip. I did it every time. I dropped one in the slack tub, and I dropped one off the bridge. I let a cart go over one. I couldn’t get them all. I couldn’t trip *every* time, you’d have sent me home.” He takes a breath. “I missed nine.”`,
          `Yan Ming has put down the rib. You’ve heard her on the subject of Tongs, and so has most of the mountain. She has called him Butterfingers. She’s called him a danger to shipping. She once made him carry an egg about for a week.\n\n“I docked you,” she says. “I docked you for twenty-six swords.”\n\n“Yes, ma’am.”\n\n“Why didn’t you SAY?”\n\nHe looks at the bucket with her feet in it. “You looked so pleased with them,” says Tongs.`,
        ],
        ask: "Her mouth’s open. The biggest voice on Cloudpeak has nothing whatever in it. She turns, and looks at your face to see what she ought to think.",
        answers: [
          { label: "Nod at the boy. It’s good news", tone: "righteous", reply: `She looks a moment longer to be sure of it. Then she gets up out of the bucket, in your coat, with wet feet, and goes across the floor and picks him up. She picks him right up off the ground like a sack of nails. His boots are swinging. He’s saying, “Ma’am, ma’am, the *lads*.”\n\n“I’ve been paying you half,” says Yan Ming into the top of his head. “You’ve been walking about with half a wage and the best pair of ears in the province.” She puts him down and holds him out at arm’s length. “You great daft butterfingers,” she says, and picks him up again.` },
          { label: "“Pay the boy, Ming.”", tone: "demon", reply: `It gets a laugh out of her, a cracked one, but it’s hers. “Pay him! I’ll say I’ll pay him! What’s twenty-six at...” She’s already stumping over to the strongbox, leaving footprints. She counts it out on the anvil, all of it, and then she adds something, and thinks, and adds the tin duck.\n\nTongs says he couldn’t. “You’ll take it,” says Yan Ming, “and you’ll take that stool, and put it here. HERE. On my left.” She thumps the place with her fist. “And if I ever pass a bad one again you’re to kick me.”` },
          { label: "Look away. Let her find it herself", tone: "neutral", reply: `You take an interest in the straw. It’s a mean thing to do, but you do it. She has to look somewhere else, and what there is to look at is a boy with a ruined cap.\n\n“Say it again,” she says at last. “What it’s like. The tick.” He thinks. He says it’s like when somebody’s laughing at a joke and they didn’t hear it. Yan Ming sits down very slowly on the lip of the bath. “That’s it,” she says. “That’s just what it is. Oh, son. Come here and tell me the rest of them.” When you leave, it’s past two, and he’s still telling her.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Other One",
      open: {
        pages: [
          `The forge is so loud these days that they’ve complained from the Scripture Tower. There’s a stool on the left of the big anvil with Tongs on it. When Yan Ming rings a blade she looks down at him, and he puts up one finger or a fist, and she roars, “GOOD!” either way. There’s a line of bells drawn down the margin of the ledger again. Some of them are hers. Some are small and smudged and have a T in them.\n\nPeony from the bath-house comes on Thursdays. There are flowers. She has been heard singing.`,
          `So everything’s very well, and it takes you a day or two to notice that Yan Ming isn’t looking at you. She’s looking at your belt. When you turn round she’s looking at the ceiling. She asks if you’ve been eating a lot of apples. She asks it twice.\n\nIt’s the two hundred and fourteenth, of course. It has been on your hip since the thaw. It’s the little knife with the pear-wood grip that she pushed into your hand in the yard one morning, and she ran off before you could thank her. It isn’t in the table. She left it out. There’s only a line at the bottom, and it’s been inked over.`,
          `“It’s nothing,” she says, when you’ve got her behind the coal hole. The cow makes room. “It’s only for fruit! What’s it matter if it’s got a tick in it? You’d only drop a pear.” She’s wiping her hands down her apron, again and again. “I made that one at night. Nobody was about. I folded it more than I’d any need to. It’s the best thing I ever did, I was that sure, love, I sat there grinning at it like a fool.” She looks at it now, on your belt. She doesn’t reach for it. “And I was sure of the other nine,” says Yan Ming.`,
        ],
        ask: "“If I ring it, I’ll know,” she says. “And if I don’t, you’ll be walking about with it.”",
        answers: [
          { label: "Unbuckle it, and give it to her", tone: "righteous", reply: `She takes it in both hands. The grip’s worn a little already, on one side, where your thumb goes. She finds that place with her own thumb and stops.\n\n“You’ve been using it,” she says. You tell her every day. For string. For seals. For a stone in a horse’s foot, and once, in the audience hall, underneath the table, for a cheese. “A cheese!” says Yan Ming, and she has to turn round to the cow. “Tonight, then,” she says to it. “When they’ve gone. I want it to be only us.”` },
          { label: "“True or not, I’m keeping it.”", tone: "demon", reply: `“You’d keep a cracked one?” It’s an outrage to her whole trade. She’s got her hands on her hips. “A cracked one, off ME? What for?”\n\nYou tell her what for. It doesn’t take long. She stands there among the coal with her chin going, and then she makes a grab for your belt after all, and gets the knife, and shakes it under your nose. “Then I’ve GOT to ring it,” says Yan Ming. “You can’t say a thing like that to a woman and have her give you a bad knife! Tonight! And bring a towel!”` },
          { label: "“You’re afraid it’s bad, or that it isn’t?”", tone: "neutral", reply: `“What sort of a question’s that?” says Yan Ming. Then she leans on the cow and gives it a proper think.\n\n“If it’s good, I had the one night when I could tell,” she says slowly, “and it was that one. And if it’s bad...” She scratches the cow between the horns. “If it’s bad, I was happy, and it didn’t mean a thing.” She holds out her hand for it. “Well, I’d sooner know,” she says. “Da’d sooner not. That’s where him and me are different. Tonight. I’ll do the buckets.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "void_essence", effort: 1, use: "flux, if it wants mending" },
        { kind: "resource", key: "bloodvine", effort: 1, use: "to keep the water warm till morning" },
        { kind: "dish", key: "peach_dumplings", qty: 3, use: "for Tongs, so he goes home" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "yanming_u3a",
          line: `So you chuck that in the pot, and then you chuck it in the bath, and it’ll stay hot all night? And it smells of what? *She has got her whole face in the steam.* Oh, that’s lovely. That’s like a cake that’s been to war. How much have I put in?`,
          replies: [
            { say: "All of it, apparently.", back: `Was that all of it? Ha! I can’t do pinches! I’ve never pinched anything in my life. *She peers in.* It’s gone purple. Is it meant to say “blup”? It said “blup”. I think it likes me.` },
            { say: "You’re nervous.", back: `I’m NOT! *The spoon has bent double in her hand. She looks at it, and straightens it out again with her thumbs.* I’ve made nine hundred swords, love. I never had to hand one to anybody whose face I’d mind.` },
          ],
        },
        {
          id: "yanming_u3b",
          line: `I went and found that page of Da’s again. Where the little bells stop. I’d never looked at the date. *She’s stirring slowly, for her.* It’s the spring I came home from my wandering. He’d been putting it off! He could have stopped two years before. He was waiting till there was somebody to look at.`,
          replies: [
            { say: "He trusted your face.", back: `He never said! I’d a right to know I was a TOOL! *She’s laughing, with her eyes running.* I’d have washed it, for a start. I’d have stood nearer. I used to go off in the middle for a pie!` },
            { say: "Did you ever get one wrong?", back: `*She thinks back, a good way.* Once. I’d had a row with a lad, and I’d a face like a boot, and Da melted down a beautiful bell. He never said why. I’ve just this minute worked it out. Oh, Da! It was only Little Dou’s cousin!` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "One small knife",
        start: `She’s got to come out of the handle and go back in the fire, whatever she is. Then we’ll ring her clean. Blow gently. Gently! It’s a fruit knife, it isn’t a siege.`,
        mid: [`Little taps. Like you’re knocking at a sick man’s door.`, `Look at that colour. That’s the inside of a peach.`, `I shan’t look at your face. You can put it away.`, `I folded a hair in there. I wasn’t going to say.`],
        splendid: `There. She couldn’t have gone better if the two of us had one pair of hands. *She holds it up to the fire, and says nothing at all, and gives it to you to carry.* Come on. Before I lose my nerve.`,
        fair: `She’s good. I think she’s good. I’ve THOUGHT that before, haven’t I? Bring her over here, love. Bring the lamp.`,
        poor: `I burned my thumb, and you burned your sleeve, and she’s got a bit of a freckle on her. Well, so have I. Come on. In with us. In with HER, I mean.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `The doors are barred. Tongs went home with his dumplings, looking back. It’s all steam and firelight and purple water, and the knife’s lying on the bath’s broad lip on a clean bit of flannel. She’s in her shirtsleeves. She ought to be behind the screen by now, and she isn’t. She’s got her hand on the copper, and she’s looking at you.\n\n“You do it,” says Yan Ming.\n\nYou don’t follow.\n\n“You go under. I’ll ring it.” She’s talking very fast. “I’ve had two days of being down there on my own with it. I know what I’d hear. I’d hear what I was frightened of. You’ve got good ears. You go under, and I’ll strike, and I’ll... I’ll watch your face.”`,
          `So it’s you who kneels on the wet flags and pulls off your robe to the waist, and holds the rolled lip in both hands. The water’s as hot as tea. You take a breath and put your head under.\n\nIt’s another world down there. You can hear the fire. It’s like someone walking on gravel. You can hear the cow shift her feet out in the yard. There’s a slow, big, steady thud, very near, which you take for the bellows, and then remember that nobody’s at the bellows. She has leaned her whole weight against the side to see you better. It’s coming in through your teeth.\n\nThen she strikes the knife.`,
          `You open your eyes. Through a foot of purple water, wavering, with the glowcap lamp behind her hair, there’s a broad freckled face. She’s got the tapper in one hand, and she’s forgotten to breathe. You’ve seen that look on children at a window when there’s a cart coming up the road.\n\nIt rings. It goes on ringing. It goes through the copper and through the water, and in at your jaw and out at the top of your head, as round as a plum, and there’s nothing behind it whatever. There’s not a tick in it, not a hair. There’s only that big slow thud, going rather faster now.`,
        ],
        ask: "She can’t hear a thing, up there. She’s looking down at you, and waiting to be told.",
        answers: [
          { label: "Grin, till the water gets in", tone: "demon", reply: `You come up choking, and she’s got you by both ears. “It’s good! It’s GOOD! It is, isn’t it, you should see your face, oh, you lovely drowned thing.” She’s kissed the top of your wet head, twice, hard, before she’s had time to consider it. Then she considers it, and goes the colour of the copper.\n\nShe doesn’t let go of the ears. “That’s what he had,” says Yan Ming. “All those years. That’s what he was *looking* at. Well, no wonder.” Out in the yard the cow says something. “It’s a good knife!” she bawls at it. “Go to SLEEP!”` },
          { label: "Shut your eyes, and stay down to hear the end", tone: "neutral", reply: `You stay until it’s gone, and it takes its time. When you come up she’s sitting on the wet floor with her back against the bath and the knife in her lap. She isn’t asking.\n\n“I saw,” she says. “You didn’t want it to stop.” You sit down by her, dripping, on the right-hand side, and she takes you by the wrist and moves you, bodily, round to the left. “That side,” says Yan Ming. “I want somebody on that side.” You tell her then. You tell the bad ear, from close to, in a normal voice, what it sounded like. She can’t have caught above half of it. She’s crying like a gutter, and nodding.` },
          { label: "Come up. Tell her what else you heard", tone: "righteous", reply: `“The knife’s perfect,” you say. “There was something louder.” You put your palm on the copper where she’d leaned, and beat it out for her: thud, and thud, and thud-thud-thud.\n\nShe follows it. She’s a craftsman. You can see her wondering what it was that was out of true in the hall. Then she looks down at her own shirt front, and gets it. “That’s never me,” says Yan Ming. “Is that ME? Going like THAT?” She claps both hands over it as though it might still be hushed up. “Well!” she says. “You weren’t supposed to ring that one.” And after a moment, with enormous curiosity: “Was it true?”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Copper Bath",
    glyph: "銅",
    look: [
      `Six and a half feet of rosy copper with a rolled lip, a slope for the shoulders, and room for the knees. The books have it down as a quenching trough, for anchors.`,
      { by: "1o", say: [`It’s four inches longer than she drew it. Those are the four inches she likes best.`, `There’s room for two. She’ll tell anyone that it’s merely how the copper came out.`, `On Thursdays there are flowers in it, and an old lady, singing.`] },
      `By day it stands by the big anvil, full. Every blade that leaves the forge is rung in it, with a boy on a stool to say what he thinks.`,
      { by: "2c", say: [`A tin duck sails on it. It has a lean, as if it had heard a rumour.`, `The tin duck belongs to Tongs now. He lends it back to her at weekends.`, `Scratched inside the lip, small, where the water comes to, it says: *like when somebody laughs and they didn’t hear the joke.*`] },
    ],
    lifts: ["forging"],
    art: "An enormous hand-beaten rose-copper bath with a rolled lip standing in the middle of a great dark forge at night, glowing with firelight and steam, faintly purple water, a small tin duck floating in it; on its broad rim a little knife with a pear-wood grip lying on a folded flannel and a glowing mushroom lamp; a low three-legged stool beside the anvil, racks of finished swords behind, and a cow looking in at the half-door.",
  },
  ends: [
    `Yan Ming called back two hundred and fourteen blades and rang them all again in a copper bath. The last was the Sovereign’s own knife, and she knew that it was true by the grin, which let the water in.`,
    `Yan Ming called back two hundred and fourteen blades and rang them all again in a copper bath. The Sovereign stayed under until the last of them had finished sounding, and then told her bad ear what it was like.`,
    `Yan Ming called back two hundred and fourteen blades and rang them all again in a copper bath. The last was a fruit knife. The Sovereign came up from under the water and beat out for her what else could be heard down there.`,
  ],
  later: [
    { who: "yanming", talk: { id: "yanming_ul_told", line: `I’ve told them all now. About the ear. I told the tailor. I told a man who’d only come about a hinge! Everybody shouts at me now on the right side, ever so kindly, and I’ve to say, love, that’s the GOOD one!`, replies: [{ say: "Is it easier?", back: `It’s a weight off! It was like carrying an anvil about under my hat and hoping nobody would say, “What’s that under your hat?” Ha! And they all KNEW, the beggars!` }, { say: "What does Tongs say?", back: `He says I shout less. I said, WHAT? He said, “I said you shout LESS, ma’am.” Then he fell off his stool laughing. I’ve taught that boy everything he knows.` }] } },
    { who: "yanming", talk: { id: "yanming_ul_under", line: `I go under of a night, when they’ve gone, only to listen. You can hear the whole mountain, love. You can hear feet on the stairs. I know which ones are yours. You’re a bit heavy on the left. I’ve usually got the kettle on by the time you knock.`, replies: [{ say: "I thought you were just lucky.", back: `*She’s delighted.* You thought I sat there with a kettle all night, on the off chance! Well. I did that as well. That was before.` }, { say: "What do I sound like?", back: `Like somebody who’s not sure if it’s too late to call. *She pushes your cup over.* It isn’t. I’ve been trying to think how to bang that on a pipe so it’d carry.` }] } },
    { who: "yanfeiyan", talk: { id: "yanfeiyan_ul_bath", line: `Handed in one sword to the forge, as ordered. Got it back wet. There’s a tag on it. “Rung, good,” and a little bell with a T. The whole legion’s been comparing bells. Two of the lads have asked if they can be rung themselves.`, replies: [{ say: "What did you tell them?", back: `Told them Thursdays are taken. *He considers.* I’d not mind it, My Lord. Somebody putting an ear to you, once a year, and saying, “That’s sound. Off you go.”` }, { say: "Were you worried about yours?", back: `I’ve been leaning on that sword since the thaw. It never let me down. But I looked at it a good while, before I handed it over. You do go over what you’ve been trusting.` }] } },
  ],
};
