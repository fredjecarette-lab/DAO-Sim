// War-Queen Feng Ling's undertaking: one table for twelve banners. Kept from her own files: the twelve captains already
// drink together (drink isn't bread), she eats Auntie Rong's millet standing up, she watched the plays from under the stage,
// her Ma went round the fires last thing asking who was hungry, Mildred the axe, Bao, and the Late Wagon at Ashfall.
import type { Undertaking } from "./types";

const KITCHENS = { art: "realmplaces/ashen_blade_wastes_long_kitchens", name: "The Long Kitchens" };
const PLAIN = { art: "realmplaces/ashen_blade_wastes_empty_banners", name: "The Plain of Empty Banners" };
const PASS = { art: "realmplaces/ashen_blade_wastes_ashfall_pass", name: "Ashfall Pass" };
const FORGES = { art: "realmplaces/ashen_blade_wastes_wyrm_forges", name: "The Wyrm Forges" };
const TENT = { art: "realmhall/ashen_blade_wastes_hall", name: "The War Tent" };

export const UNDERTAKING_FENGLING: Undertaking = {
  id: "fengling",
  title: "The Long Table",
  hook: "Twelve banners have agreed to one supper, and nobody will sit at anybody’s table",
  place: PLAIN,
  nick: { by: "2c", say: ["the Argument", "the Old Mule", "the Truce"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Twelve Suppers",
      open: {
        place: KITCHENS,
        pages: [
          `It’s still dark when she hauls you up on a flour barrel to look down the length of the Long Kitchens. “Watch,” says Feng Ling. “Don’t talk. See if you see it.”\n\nSixty lancers in black feathers are eating at the trestles, fast, with their backs to the street. A gong goes. They’re up before it stops humming, and out, and four cooks run in with buckets and scrub the benches down with ash. The Black Sand Riders are waiting at the rope. Not one of them will look at the men going past. The gong goes again, and they sit.\n\n“That’s second sitting,” she says. “There’s twelve. One for every banner, from now till midnight. I’ve been walking past it for eighteen years, and I never saw it till last week.”`,
          `“It’s bread law. If you’ve eaten at one table with a man, you can’t draw steel on him for a year and a day. So nobody does it. They’ll DRINK! I’ve had all twelve captains under my table, singing. Drink’s not bread. That’s why we drink.” She rubs her nose with the back of her wrist.\n\nThen she tells you about the boys. The night watch found them under a grain cart with a blanket hung over the wheels, a Rust Hound and a White Spade, fourteen years old and grey with fright. It looked like thieving. “They’d a bowl of millet. One bowl. Both of them had paid for it. They’d been getting under there every night for a month, villain, so they could have their supper together.”`,
          `She climbs down off the barrel. “So I got the captains drunk and I got their thumbprints. One supper, First Frost. Thirty from every banner, drawn by lot, so it’s not all captains’ pets. I was that pleased with myself! And in the morning Captain Meng comes in, holding his head on, and he says, ‘Whose table?’”\n\nShe looks at her hands, the big scarred backs and then the palms. “And there isn’t one. He won’t sit at hers, and she’d sooner die than sit at his. And I worked it out on my fingers, and it wants to be a hundred and twenty paces long. So I’ll have to MAKE it.” The word comes out as if she had found it in somebody else’s kit. “I’ve never made a thing in my life that wasn’t for hitting people.”`,
        ],
        ask: "“I’ve picked the axe,” she says. “Mildred. She’s never been pointed at a tree.” She waits, and then she has to ask it. “What’s the first thing you do to a tree?”",
        answers: [
          { label: "“Say sorry to it. Then stand clear.”", tone: "neutral", reply: `“Sorry to it,” she repeats, and nods, and you see it go in among the things she knows about siege ladders and horses.\n\nYou meant it more or less as a joke. But you’ll be in the ravine with her a good many days, and before every single oak she takes her helmet off, says, “Sorry, old lad,” gruffly, looks round to see that nobody heard, and swings.` },
          { label: "“Hit it. You’re good at that part.”", tone: "demon", reply: `“HA!” It rings off the cauldrons. Two cooks drop things. “I am, aren’t I? I’m bloody good at that part.” She’s so relieved that she thumps you, and you have to get hold of the barrel.\n\n“It’s after,” she says, lower. “It’s when it’s down. I’ve never stopped to see what you do with a thing after it’s down.” She hands you Mildred to carry, which isn’t something she does.` },
          { label: "“What did you do about the boys?”", tone: "righteous", reply: `“Latrines. A week. You can’t have lads under carts.” She scowls at the street. “Both of them on the same shovel, mind. It was all I could think of. They THANKED me.”\n\nThere’s a small cold pot on the end hob, and she picks at the crust round the rim of it with her thumbnail while she talks. “Fishcake and Ko. The Hound’s Fishcake. He’d put the blanket up so nobody’d see the steam.” She eats the bit of crust. “I’d never have thought of the steam.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_oak", effort: 2, use: "forty-eight legs, and some spare" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "wedges to split it with" },
        { kind: "dish", key: "flameberry_ribs", qty: 6, use: "to tempt a coffin-maker" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "fengling_u1a",
          line: `This one’s fighting back. Look at that! Forty blows, and it’s just standing there, being a tree. I’ve had champions fold quicker. I’d give it a banner if it could ride.`,
          replies: [
            { say: "You’re cutting it on both sides.", back: `I’m ENCIRCLING it. *She walks round to look at what she’s done.* Oh. It doesn’t know which way to fall, does it? Neither would I. Budge up. Which side do you want it on?` },
            { say: "Offer it terms.", back: `*She puts her face right up to the bark.* Come down now, and you’ll be a table. You’ll get gravy on you. You’ll hear every dirty joke in the Wastes. *A long creak from somewhere over your heads.* See? Diplomacy. RUN!` },
          ],
        },
        {
          id: "fengling_u1b",
          line: `There’s only one carpenter worth having out here, and she makes coffins. Four and a half feet tall. The lads call her Madam Six-Foot, and they cross the road. She looks at you and you can see her doing the sum.`,
          replies: [
            { say: "Have you met her?", back: `Every time I’ve lost a battle. *She drags the back of her glove down her face.* She’s never sent me a bill, either. She sends one line. “All fitted.” I’d thought about that a lot before I thought about ribs.` },
            { say: "What does she want for it?", back: `Nobody knows! I asked Bao to find out what she likes, and he was gone three days, and he came back and said, “Ribs, ma’am,” and he’d got sawdust in his moustache. He won’t tell me the rest.` },
            { say: "Has she measured you?", back: `When I was seventeen. She was going past with a string. She looks up at me, on my horse, all over blood, very pleased with myself, and she says, “Six foot. Oak. No rush.” I’ve never been so frightened by anybody.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "The First Leg",
        start: `Right. Wedge there, tusk side down, and we go turn about. You, then me. If you hit my thumb, I’ll be brave about it, and then I’ll hit yours.`,
        mid: [`Hear it? It’s going to split. No, it isn’t. It’s thinking.`, `With the grain, villain. I learned that today. I’m going to say it all week.`, `Mildred likes you. She doesn’t jump like that for Bao.`, `One leg! Only forty-seven to go. Gods.`],
        splendid: `It stands UP! On its own! I’ve let go and it’s just standing there, like a sentry! Bao! BAO! Come and look at my leg!`,
        fair: `That’s a leg. I’d know it for a leg. It’s got a bit of a knee in it, but who hasn’t?`,
        poor: `Well, it’s a different length at every corner, and it’s only got the one end. We’ll call it kindling and start again. I’ve plenty of tree.`,
      },
      close: {
        place: PLAIN,
        pages: [
          `She has picked the Plain of Empty Banners to put it on, because it’s nobody’s. The legs stand about in the black sand between the war-god’s faded standards, forty-eight of them in no sort of order, and as many heights. She’s walking up and down with her thumbs in her belt when a donkey cart comes over the rise with a coffin on it.\n\nThe driver is the size of a child. She gets down, opens the coffin, takes out a mallet, a pot of glue and a cold dumpling, and shuts it again. She sleeps in it, you learn later. It keeps the wind off. “Who’s dead?” says Madam Six-Foot.`,
          `“Nobody,” says Feng Ling. “It’s a table.”\n\n“I only make the one sort of table. People lie on it.” She has a knotted string round her neck, and while she talks she’s running it up the War-Queen’s back, quite absently, and tying a knot. “You’ve thickened. That’s good.” Then she does you. She looks at the knot. She looks at you with new interest and doesn’t say why.\n\nShe eats the first of the ribs standing over a leg, and kicks the leg, and it falls down. She kicks four more. “I’ve boxed men out of every one of your twelve banners,” she says. “Side by side, some of them. I never heard one complain about his neighbour.” She wipes her fingers on the donkey. “It’ll want doing properly. Pegs and glue. And I’ll need a pair of hands that does as it’s told.”`,
          `They both look at Feng Ling’s hands. Nobody has told those hands what to do since she was seventeen.\n\n“I can take an order,” says the War-Queen of the Ashen Blade Wastes. She’s gone a dull red. Behind the donkey, Bao is overcome by a cough.`,
        ],
        ask: "Madam Six-Foot doesn’t even look at her. She points the bone of a rib at you. “You. You’ll know. Can she?”",
        answers: [
          { label: "“No. But she’ll learn it, shouting.”", tone: "demon", reply: `“I don’t SHOUT!” shouts Feng Ling, and a crow goes up off one of the standards.\n\n“I’m deaf on the left,” says Madam Six-Foot. “She can stand there.” And that’s how it’s done. For the rest of that autumn the War-Queen works at the old woman’s left side and bellows whatever she likes, and is handed the glue. After a week or so you notice that she’s stopped bellowing, and has stayed on the left.` },
          { label: "“She takes them from a cook.”", tone: "neutral", reply: `“From Rong? Huh.” It seems to settle something. “I know Rong. I measured her for the arm.” She throws the rib bone over her shoulder, and the donkey eats it. “Then it’s the same thing, girl. When I say stir, stir. When I say get out of my light, get out of my light.”\n\n“Yes, Auntie,” says Feng Ling, and claps her hand to her mouth. Bao has to go and see to the horses. But she’s got the brush already, and she’s stirring.` },
          { label: "“Ask her. She’s standing there.”", tone: "righteous", reply: `The old woman’s eyebrows go up. She turns round, all the way, and has to tip her head back. “Well? Can you?”\n\nFeng Ling thinks about it honestly, which takes some time, and moves her lips. “I don’t know,” she says. “I’d like to have a go.”\n\n“That’s more than I got out of my last three,” says Madam Six-Foot, and slaps a brush into her palm. That night Feng Ling tells you about it twice, as if you hadn’t been there. She leaves out the dumpling. She keeps in “ask her”.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Thirty Foot Apiece",
      open: {
        place: PASS,
        pages: [
          `Thirty foot of plank from every hold. That was the order, and all week the carts have been coming up Ashfall with it, and all week she has sat on the wall by the second bend and shouted at each one to say what it’s brought.\n\nThe Gold Crows have sent a dancing floor, waxed, with a page of instructions. The White Spades have sent their front gate. The Rust Hounds, two carts behind and grinning, have sent the ram that knocked it in. “It’s lovely wood,” says the driver. “It’s only been used the once.”`,
          `The Iron Mothers bring twelve doors, one from every house they were widowed out of, planed so clean that you can only just see where the latches were. The Black Sand Riders bring a stable wall that turns out, when the Gold Crows have had a look at it, to be the Gold Crows’ stable wall. There’s a ferry deck. There’s a gallows. “Good beam, that,” Feng Ling says, running her palm down it, and then she sees what it is and takes the palm away, and after a moment puts it back. “Well. It can hold up a pudding.”\n\nMadam Six-Foot goes along the lot with her good ear to the wood, knocking. “Full of iron,” she says. “Every stick. You people have been shooting at each other’s furniture for two hundred years. It’ll have the teeth out of my saw.”`,
          `The last cart comes at dusk, and it’s from the Grey Bitterns, down in the reed country: one mule, one boy, one sack. The boy unloads the sack at her feet, bows, and is off back down the pass before anybody has got the string undone.\n\nIt’s sawdust. There are a good few pounds of it, pale and sweet-smelling, sifted fine. Thirty foot of plank, and somebody has sat down and sawn every inch of it to flour, and then swept up.\n\nCaptain Meng says a word. Bao looks at his boots. You wait for her to roar, and she doesn’t. She lets a handful run out through her fingers, looking down the pass where the boy went. “That’ll have taken him days,” says Feng Ling.`,
        ],
        ask: "“They want me to lose my rag,” she says. “Everyone’s watching to see if I will. Quick, villain. What do I do with a sack of sawdust?”",
        answers: [
          { label: "“Keep it. It’s still thirty foot.”", tone: "neutral", reply: `“It IS, isn’t it?” She has the clerk write it down. *Grey Bitterns, thirty foot, received.* The clerk asks what he should put under “condition”, and she tells him to put “planed”.\n\nThen she shoulders the sack and stacks it at the end of the row, with the dancing floor and the gate and the gallows, square to the line. You see Madam Six-Foot come by later, by lantern, and wet her finger, and taste it. “Pear,” she says to nobody.` },
          { label: "“Send a loaf back down after him.”", tone: "righteous", reply: `“He’ll have had nothing since the ford,” she says, and she’s bawling for Auntie Rong before you’ve finished. A lancer goes down Ashfall with a hot loaf buttoned in his coat, and catches the boy at the bottom.\n\nThe loaf comes back next morning on the wall with the string still round it. But there’s a corner gone. She turns it over and over. The bite in it is quite small, and very neat, as if someone had hoped it wouldn’t show. “Got you,” she says, tenderly, like a woman who has found a gap in a hedge.` },
          { label: "“Give it the best place in the line.”", tone: "demon", reply: `“Between the Crows and the Iron Mothers,” says Feng Ling. A slow and terrible grin is coming up. “With a rope round it. And a guard!” So the sack stands at attention in the middle of the row for the rest of the autumn, with two lancers either side, and gets saluted.\n\n“It’ll go back to him,” Bao murmurs. “He’ll hear of it.” “Good,” she says. But you see her stop there on her way to bed, when the lancers are looking the other way, and pull the sacking up at the neck, where the damp was getting in.` },
        ],
      },
      needs: [
        { kind: "resource", key: "lodestone", effort: 2, use: "to smell out the arrowheads" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "gloves, for the splinters" },
        { kind: "dish", key: "frostplum_stew", qty: 6, use: "for carters who came through sleet" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "fengling_u2a",
          line: `Six-Foot’s got me planing. All day, one plank. I thought I’d go mad. And then I looked up and it was dark, and there were curls up to my knees, and I hadn’t thought about killing anybody since breakfast.`,
          replies: [
            { say: "Whose plank was it?", back: `One of the Iron Mothers’ doors. There’s a row of little nicks up the side, with dates. How tall some lad was. *She swings the pick once, hard.* I went round it. Six-Foot said it’d be proud of the rest by a hair, and I said, let it.` },
            { say: "Did you enjoy it?", back: `Don’t say it so LOUD! There are sergeants about! *She looks over her shoulder, and leans in.* You get this one long curl, if you hold your breath. It comes off like a ribbon. I’ve got one in my pocket. Shut up.` },
          ],
        },
        {
          id: "fengling_u2b",
          line: `Here. Put this lodestone near my belt and see what happens. It’s been following me about all morning like a dog. I had to be peeled off the ore cart. Two men. One of them had to put his foot on me.`,
          replies: [
            { say: "How many knives are you wearing?", back: `Nine. No. There’s the one in the... ten. *She has gone thoughtful.* Eleven, if you count the comb. I counted them out on my bed last night. I thought, Ling, who do you think’s coming?` },
            { say: "Come here, then.", back: `Oh, that’s how it is? *She lets herself be drawn, with a clank, up against you, and doesn’t trouble to get down.* I’m stuck. It’s the science, villain. I’d be a fool to fight it. Mind that one, it’s sharp.` },
          ],
        },
      ],
      make: {
        kind: "fish",
        title: "Fishing for Arrows",
        start: `You dangle the lodestone, I dig. When the string goes tight, there’s one under it. It’s like fishing, only the fish was trying to kill somebody.`,
        mid: [`Got a bite! Hold it there. Down it goes, deep, the swine.`, `Barbed. That’s a Crow’s. They always did overdo it.`, `This one’s got wood grown round it. It’s been in there longer than me.`, `Eleven in one hinge! What was BEHIND it?`],
        splendid: `Clean as a whistle, the lot of them! You could put a baby down on that and roll it from end to end. I might! Whose baby’s that?`,
        fair: `That’s most of them. If anybody finds the rest with his elbow, he can keep it. It’s probably his granddad’s.`,
        poor: `We’ve missed some. Listen, it still rattles. Well, people will have to put their mugs down gently, and that’ll be a first.`,
      },
      close: {
        place: PLAIN,
        pages: [
          `Four hundred and eleven arrowheads. She has them tipped out on a blanket, since you can’t throw a thing like that in a ditch, and by evening half the camp has found a reason to walk past. They don’t say much. They squat down and look. Every banner files its barbs a different way.\n\nFishcake, the Rust Hound, holds one up to the light and says, “This is my granddad’s,” quite pleased, and then looks at the plank it came out of, and puts it back.`,
          `Captain Shi of the White Spades hasn’t spoken to Captain Meng of the Rust Hounds for fourteen years, except through a mule. The mule is called the Envoy. She takes it everywhere, in case. Now she bends down, long and grim and grey, and picks one arrowhead out of the four hundred without having to search.\n\n“Tell Captain Meng,” she says to the mule, “that I’ve found something of his. It was in my gate. It had been through my brother first.”\n\n“Tell Captain Shi,” says Meng, to the mule’s other ear, “that I’ve been wondering where it got to.”`,
          `Afterwards nobody can say who swung first. They’re up on the planks, the pair of them, on gate and ram laid end to end on their new legs, and then their seconds are up there as well, and then it’s everybody. Feng Ling has thrown off her cloak and got one knee on the wood when Madam Six-Foot takes hold of her belt from behind. “Leave them,” she says. “I want to see if it holds.”\n\nThere are forty people fighting on a table. It doesn’t so much as creak. Then from the kitchens, across the sand, comes the gong for tenth sitting, and all forty stop with their fists in each other’s collars. They get down. They form their two lines, a rope’s width apart, spitting out teeth. The old woman thumps the boards with her palm. “That’ll take a supper,” she says.`,
        ],
        ask: "“It wants a name,” Fishcake calls out of the line, thick-lipped and shining. “You can’t have a thing that size and not call it something!” She turns to you, wiping her eyes. “Go on. You christen it.”",
        answers: [
          { label: "“The Argument.”", tone: "demon", reply: `It goes down both lines like a dropped tray. Even Captain Shi’s mouth moves, and she tells the mule not to look. “The ARGUMENT!” roars Feng Ling. “Who’s for the Argument? Pass the salt down the Argument!”\n\nBy the next day it’s settled, and men who’ve never planed a board in their lives stop each other in the street to ask how the Argument’s getting on.` },
          { label: "“The Old Mule. It won’t be moved.”", tone: "neutral", reply: `The Envoy lays back both ears. “No offence,” says Feng Ling to it, and somehow that’s what does it. Captain Meng laughs. It’s an ugly rusty bark, and it stops as soon as he hears it himself, but Shi has turned her head.\n\nSo it’s the Old Mule. People slap it as they go by. Someone hangs a nosebag on the end leg, and it’s never taken off.` },
          { label: "“The Truce. Until it’s something better.”", tone: "righteous", reply: `Nobody laughs at that one. A truce is a word they all know the weight of. You see it handed along the lines from mouth to mouth, and Captain Shi, with blood on her chin, says to the mule, “Tell him that’s only fair.”\n\nFeng Ling is looking at you sideways. “Until it’s something better,” she says, under her breath. “You don’t half say things.” After that they’re careful of it. They put down their mugs on the Truce as though it might wake up.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Order of Battle",
      open: {
        place: TENT,
        pages: [
          `The great map of the Wastes is rolled up and standing in a corner with its face to the canvas. On the war table, where the pass and the fortress ought to be, somebody has chalked one long thin box. And on either side of the box, in rows, there are spoons.\n\n“Three hundred and thirty,” says Feng Ling. She has been here for two nights, and there’s chalk in her hair. “Bao went round and collected them, everybody who’s drawn a place. A man’ll lend you his horse sooner than his spoon. He had to sign for every one.”`,
          `There are horn ones and boxwood ones, and one hammered out of a shield boss, and one bitten nearly through. “So that’s {nick},” she says, waving her arm down the chalk, “and here’s the wind, and here’s the way from the kitchens. And this is my left flank, which is a shambles.” She picks up two spoons and moves them, and has to move nine others. “Him and him, that’s a sister. Those two, it’s a well. Her and the whole of the Salt Row, that’s a pig, and I’ve heard both sides, and I’m on the pig’s.”`,
          `She can see it all. She can’t read a page without her finger under it, but she stands over that table and holds three hundred and sixty people in her head at once, with who their fathers killed. Down at the far end there are thirty chalk marks with no spoons on them. That’s the Grey Bitterns. She’s been stepping round that end of the board, and hasn’t said anything about it.\n\n“If I’m trying to break a line,” she says, “I look for the two who hate each other, and I put my horse through the gap. That’s all I’ve ever used it for.” She drops on to a drum with her elbows on her knees. “That’s everybody, anyway. That’s the lot.”\n\nBao, by the tent pole, clears his throat. “Nearly, ma’am.” “If you mean Breakfast,” she says, “he can eat outside.”`,
        ],
        ask: "She holds out two spoons, a black one with a brass collar and a long grim bone one, crossed like swords. “Meng and Shi. Fourteen years. Where would you put them?”",
        answers: [
          { label: "“Side by side. They needn’t look.”", tone: "righteous", reply: `“Elbow to elbow.” She lays them down together, and squints. “He’s left-handed. She’s right. If he’s on that side, they’ll be all right. If he’s on the other, they’ll be jogging each other’s soup till midnight.”\n\nShe thinks about it, chewing her lip. Then, with enormous care, she sets Meng down on the wrong side. “What?” says Feng Ling. “I’m an optimist.”` },
          { label: "“Face to face. Let them glare.”", tone: "demon", reply: `“HA! Straight across. Nowhere to hide.” She slaps them down with the bowls pointing at each other. “I’d three winters of that with Frostveil. You can’t keep it up, you know. Glaring. Sooner or later the other one’s got a bit of cabbage on her chin, and what are you going to do? Not say?”\n\nShe turns the two spoons a little, so that they’re at a proper angle for noticing cabbage.` },
          { label: "“With the mule in between.”", tone: "neutral", reply: `You mean it for a joke, and she’s already measuring. “How wide’s a mule? Bao! How wide’s the Envoy?”\n\n“Side on, ma’am, or from the front?”\n\nIt turns out that a mule takes three places. She clears three spoons, grumbling, and chalks in a pair of ears. “It’s the only one of them with any manners,” says Feng Ling. “It never repeats the rude ones. I’ve noticed that. It just waits, and he has to say it again nicer.”` },
        ],
      },
      needs: [
        { kind: "dish", key: "peach_dumplings", qty: 8, use: "for a rehearsal supper" },
        { kind: "scroll", key: "meditationScroll", qty: 2, use: "one each, for Meng and Shi" },
        { kind: "resource", key: "snow_leopard_pelt", effort: 1, use: "two cushions, exactly alike" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "fengling_u3a",
          line: `I’m doing the place cards. No scribes. I said I’d do them, and I’ll do them. That’s a name. That’s somebody’s name, villain, and it looks like I’ve dropped a rake on it. Is that how you do “Wu”?`,
          replies: [
            { say: "Nearly. One more stroke.", back: `Where? Don’t point, just nod when I’m near. *Tongue between her teeth. The brush creeps.* There! WU! That’s the farrier. He’s sixty, he’s never seen it written down. He’ll want to know what it’s doing.` },
            { say: "That says “goat”.", back: `*She holds it at arm’s length, and then nearer.* It’s for Goat Zhang. ...No, it isn’t. It’s for the quartermaster. *A terrible silence.* I’ve done six of these. Give me the ink. No, don’t. Leave him one.` },
            { say: "They’ll know their own spoons.", back: `They will. But a spoon’s a thing you brought, and a card’s a thing somebody did for you. *She blows on the ink and gets most of it on her nose.* My Ma never had one. I’m not doing it for that. I’m only saying.` },
          ],
        },
        {
          id: "fengling_u3b",
          line: `The Crows want to know if they can have mirrors. The Iron Mothers want it in writing that no one’ll propose to them. And there’s a petition from the cooks about gravy that I daren’t open. I’ve run sieges on less paper than this.`,
          replies: [
            { say: "Say yes to the mirrors.", back: `Behind the enemy? So they’re looking at their own faces the whole time they ought to be... *She stops with the brush in the air.* Villain. That’s how I took Kestrel Hill. Yes to the mirrors!` },
            { say: "Has someone been proposing?", back: `Old Goat Zhang. Every spring, the whole banner, one after the other, in order of age. They’re quite kind about it. He says if he stopped they’d think he was ill.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Three Hundred and Sixty Places",
        start: `Learn it with me. I’ll walk the left side, you take the right. If anybody shouts, “Where do I sit?”, I want one of us to KNOW.`,
        mid: [`Horn, horn, box, the one that’s been chewed. That’s the Hounds’ second bench.`, `Don’t look at the chalk! There’ll be no chalk! There’ll be gravy!`, `Who’s next to the widow with the crossbow? Right. And is he deaf? Good.`, `Say it back. Go on. All the way to the salt.`],
        splendid: `The whole line, and never a slip! I’ve had colonels who couldn’t tell me where their own horses were. You’re on my staff. It’s no pay, and you get shouted at.`,
        fair: `We lost the Salt Row for a bit, and then they turned up behind the Riders. That’s exactly what they’d do. It’ll pass.`,
        poor: `We’ve just sat a bishop on a brazier. Well, we’ll do what I do in a fog. Point, look certain, and follow the noise.`,
      },
      close: {
        place: KITCHENS,
        pages: [
          `She holds the rehearsal at the dead hour, behind canvas, on four trestles pushed together. All the captains but one are there. Because of bread law nobody is allowed to swallow anything, so they’re to practise the rest of it: coming in, sitting down, and passing a dish to the left without comment. The dumplings are there for realism.\n\n“Tell Captain Meng,” says Captain Shi, with a peach dumpling held up level with her eyes, “that he’s breathing on mine.” There’s a still-water mandala pinned to the front of her coat. She’s been looking down at it a good deal.`,
          `It goes on for quite some time without bloodshed. Bao walks behind the benches with a stick, tapping elbows. Captain Meng passes the salt. It costs him something, but he passes it, and Feng Ling, in the shadows with her fists under her chin, whispers, “Good lad. Good lad,” like someone watching a colt take a fence.\n\nThen the captain of the Gold Crows asks, smoothing a feather, which end he’ll be at.\n\n“Which END?” says somebody.\n\nAnd there it is. A table that long has a head to it. You can hear them all seeing it at the same moment. Eleven chairs go back.`,
          `“In my trade,” says Madam Six-Foot, out of the dark, “the head’s the end that goes out of the door last.” It’s true, but it doesn’t help.\n\nFeng Ling hasn’t moved. You know what she could do, because they’re all waiting for it: she could say that the head is hers. They’d take it. It would be the War-Queen’s table then, and three hundred and sixty people would sit at it because she was at the top. She opens her mouth and shuts it. She looks as if she’d trodden on a stair that wasn’t there.`,
        ],
        ask: "“{name},” she says out of the corner of her mouth, very fast. “Who gets the head? Somebody’s got to have it. Say a name, quick, before they find the cutlery.”",
        answers: [
          { label: "“Nobody. Leave both ends bare.”", tone: "righteous", reply: `“Bare?” says the captain of the Gold Crows.\n\n“Bare,” says Feng Ling. She walks to the end of the trestles and stands in the space, and puts her hand flat on the wood. “There’s your head. There’s no one in it. If anybody wants to fight that, he can start now, and I’ll hold his coat.”\n\nNobody seems to know how to pick a quarrel with a gap. After a while they sit down. Captain Shi remarks to the Envoy that it’ll save on chairs.` },
          { label: "“Fishcake at one. Ko at the other.”", tone: "neutral", reply: `The silence has a boy’s squeak in the middle of it. They were behind the canvas, of course. They’ve been there the whole time.\n\n“Out,” says Feng Ling, and they come out, holding on to each other by the sleeves. She looks them over. “You two started this. You can sit at the ends and look at what you did.” Captain Meng opens his mouth to object, finds that it’s his own lad with his ears scrubbed, and shuts it again. “A hundred and twenty paces apart,” Ko whispers. “We’ll have to SHOUT.” It’s plain that he can hardly wait.` },
          { label: "“Whoever’s doing the washing-up.”", tone: "demon", reply: `Eleven captains discover something interesting in the canvas overhead.\n\n“Three hundred and sixty bowls,” says Feng Ling thoughtfully. “And the pots. In First Frost.” She has begun to shake with it. “Come on, then! Who’s for the head? Don’t all rush!”\n\nThe chairs come in again, one after another. It’s Captain Meng who speaks at last. “I don’t mind a bit of drying,” he says to nobody at all, and Captain Shi turns and stares at him, straight at him, with no mule.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "What Went into the Fire",
      open: {
        place: FORGES,
        pages: [
          `Pegs will hold a coffin, Madam Six-Foot says, because the customer keeps still. A supper doesn’t. Where one hold’s wood meets the next there has to be iron: a cramp, bent like a staple and as long as your arm, driven in hot across the joint. Eleven joints. Twelve holds.\n\nFeng Ling had the idea herself, and she has told you so four times on the way down. “I said, bring me something you’ve used on each other. Not your best. The one you’d be ashamed of.” So there’s a heap on the ledge, with the furnace light sliding over it: a siege hook, a flail, a wolf trap filed to fit a man. There’s a frying pan. “Don’t laugh,” she says. “Three dead.”`,
          `Forgemaster Gang has the first of it in the coals. She works the bellows herself, stripped to a leather apron, and for an hour it’s all noise and sweat, and she’s happy. Then she counts the heap, and the ledge gets quieter.\n\n“Eleven,” says Gang.\n\n“I can count.”\n\n“The Bitterns, ma’am? They’ve sent nothing up. If you want me to have a word with old Teng about...”\n\n“No,” says Feng Ling. She takes the frying pan off the pile, looks at the bottom of it, and puts it on again. “Leave him be. He’ll send or he won’t. We want more thistle on that fire, it’s sulking.” She doesn’t look round. When she’s lying about a hand of cards she grins at you. She isn’t grinning.`,
        ],
        ask: "The hammer comes down three more times before she lets it hang. “You’ve got a face on,” she says to the anvil. “I can feel it on the back of my neck. Out with it.”",
        answers: [
          { label: "“What did you do to the Bitterns?”", tone: "righteous", reply: `“Won,” she says.\n\nIt’s a while before there’s any more. “Heron Ford. My fourth banner, and I was twenty-two, and I thought it was the best day’s work I’d ever done. I’d sing it to you, there’s a song.” She turns the iron over in the coals, and it doesn’t need it. “Teng was captain then as well. He’d two sons in the water with him. He went home with one.” She hits the thing as if to flatten what she’s just said. “Pass us the tongs.”` },
          { label: "Say nothing. Take the bellows", tone: "neutral", reply: `You work them, and she hammers. She’s braced for a question, and it doesn’t come, and by and by the hammer loses its temper and just goes up and down.\n\n“Heron Ford,” she says at last, across the noise, as if you’d been talking about it all along. “I was twenty-two. They’ve a song about it, the lads. I don’t join in.” Up and down. “Teng had two boys with him.” She plunges the iron, and the steam goes up between you. “He’s got one now.”` },
          { label: "“You’re hitting that as if it owes you.”", tone: "demon", reply: `“It’s iron. It likes it.” But she looks at what she’s made of the end of it, and has the grace to put it back in the fire.\n\n“It doesn’t owe me,” she says. “It’s the other way about.” She wipes her face, and leaves a black bar straight across it. “Heron Ford. I was twenty-two. There’s a man in the reeds whose lad I killed, face to face, in the river, and I got a banner for it, and a song. And I’ve sent him an invitation to SUPPER, villain. With a drawing of a dumpling on it.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "blade_shard_relic", effort: 2, use: "old iron from the old wars" },
        { kind: "resource", key: "ember_thistle", effort: 2, use: "it burns hot enough for grudges" },
        { kind: "dish", key: "ashpepper_jerky", qty: 8, use: "the forge shift’s dinner" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "fengling_u4a",
          line: `You know why it grows here? Ember thistle? It likes where there’s been a fight. Iron in the ground. This whole hill’s purple, look, it’s beautiful. I brought a lad up here courting once. Then I worked it out.`,
          replies: [
            { say: "What happened to the lad?", back: `Married a tinsmith. He’s got four girls. *She sucks a thorn out of her thumb.* I told him about the thistles, and he said, “I know, Ling, I was IN it,” and we just sat there and ate our pies. It was still pretty.` },
            { say: "Which fight was this?", back: `Don’t know. Before my time. There’s no song. *She looks along the slope, bank after bank of it, shaking in the wind.* It must’ve been a big one. You’d think somebody would’ve said.` },
          ],
        },
        {
          id: "fengling_u4b",
          line: `Six-Foot’s taken to telling me about her customers. While I’m planing. “That one had lovely feet.” “That one, his wife put a pie in with him.” I said, did you put mine in, from Heron Ford? She said, “All fitted. Mind your corner.”`,
          replies: [
            { say: "Did you want to know more?", back: `No. Yes. *She’s stripped that whole thistle, right down to the stalk.* She said there was one she’d had to do in pear, because that’s what his dad brought. I’d never thought where the wood came from.` },
            { say: "She’s only telling you about feet.", back: `I know. She isn’t being hard on me. That’s what’s so horrible. She just thinks I’d like to know that they had feet.` },
            { say: "Come here. Leave the thistles.", back: `I’m all over prickles. *She comes, though, and stands with her forehead on your collarbone like a tired horse.* I didn’t use to do this. Mind about things. I’m sure it’s all this sanding.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Eleven Cramps",
        start: `I hold, you strike, and then we’ll swap before I get jealous. Bend it round the horn like a cat round a leg. Gang’s going to say “gently”. Ignore him.`,
        mid: [`That’s the frying pan going in. Goodbye, you wicked old thing.`, `Now! While it’s yellow! It’s like porridge, you’ve got to catch it.`, `Did you feel that? The floor moved. Old Girl’s turned over to watch.`, `Siege hook and flail in one bar. Those two have never agreed on anything.`, `My turn. Give. GIVE, villain.`],
        splendid: `Look at the curve on that! You’d never know. You’d never know what any of it was for! I could cry. I’ve got something in my eye. It’s iron.`,
        fair: `Sound as a bell. A bell that’s been dropped, but it’ll grip. That’s all I ask of anybody.`,
        poor: `It looks like a dead snake. Gang’s being very quiet about it. Well, it’ll be underneath, and it’ll hold, and so do I on a bad day.`,
      },
      close: {
        pages: [
          `The shift has gone up to eat. There’s only Gang banking the fire, and the cramps cooling in a row on the ledge, black and blue, when someone comes down the long stair by himself with a stick.\n\nHe’s a tall old man, stooped like a wading bird, in a grey coat that has been mended by a person who doesn’t sew. He looks at the cramps. He counts them; you see the stick move. “You’re one short,” says Captain Teng of the Grey Bitterns.\n\nFeng Ling has got to her feet. She’s still got the hammer. She puts it down on the wrong side of the anvil, and it falls off, and nobody picks it up.`,
          `He takes a fold of cloth out of his coat and opens it, and lays what’s in it on the iron in front of her. It’s the end of a blade. It’s about as long as a finger, and very clean. Somebody has oiled it every year.\n\nYou know that sabre. She has it at her hip. You’ve had it leaning on your own wall, and she told you once that it was always a bit short, that she liked it short, that it had lost its tip in the wars. She looks down at the piece on the anvil and doesn’t draw the thing to see if it fits.\n\n“Yours,” says Teng. “It was in Hai. The coffin-woman gave it to me in an envelope.”`,
          { by: "2o", say: [
            `“You wrote my sawdust down as thirty foot, received,” the old man says. “I heard. I was up most of a night over that.” His voice is dry and rather courteous. “You asked us for what we’d used. We’d nothing. We never got close enough. So I’ve brought what was used on us. You can put it in with the others.” He folds the cloth into four. “I don’t forgive you, madam. I’d like that to be understood. But my other boy says I ought to come and eat your supper, so that his lad needn’t ever learn to swim in armour. I thought that was well put. So I’ll come. I’ve only the one condition.”`,
            `“You sent my grandson a loaf,” the old man says. “He owned up to it. He’d thought that a small bite wouldn’t show.” His voice is dry and rather courteous. “You asked us for what we’d used. We’d nothing. We never got close enough. So I’ve brought what was used on us. You can put it in with the others.” He folds the cloth into four. “I don’t forgive you, madam. I’d like that to be understood. But my other boy says I ought to come and eat your supper, so that his lad needn’t ever learn to swim in armour. I thought that was well put. So I’ll come. I’ve only the one condition.”`,
            `“I’m told you’ve had my sawdust saluted,” the old man says. “I didn’t know what to do about that. I was up most of a night.” His voice is dry and rather courteous. “You asked us for what we’d used. We’d nothing. We never got close enough. So I’ve brought what was used on us. You can put it in with the others.” He folds the cloth into four. “I don’t forgive you, madam. I’d like that to be understood. But my other boy says I ought to come and eat your supper, so that his lad needn’t ever learn to swim in armour. I thought that was well put. So I’ll come. I’ve only the one condition.”`,
          ] },
          `“Anything,” says Feng Ling. You can hardly hear her.\n\n“I want to sit across from you.”\n\nShe doesn’t answer. He waits. It’s Bao, on the stair behind him, who says it finally, wretchedly, to the wall. “There’s no spoon for her, sir. She’s not on the plan.”`,
        ],
        ask: "The old man turns his long head and looks at her. “Three hundred and sixty people,” he says, “and you weren’t going to sit down?” And Feng Ling, who has never backed off from anything on two legs, looks at you.",
        answers: [
          { label: "“She’ll sit. You have my word.”", tone: "righteous", reply: `“I’ve not asked for yours, sir,” says Teng, quite civilly. He goes on looking at her until she nods. It’s a very small nod. He puts on his hat.\n\nAt the foot of the stair he stops. “He cheated at knucklebones,” he says, with his back to you. “Hai. You might as well know that.” The stick goes up, and up, tapping.\n\n“You gave him your word,” she says when it’s quiet. She sounds dazed. “Now I’ve got to. You rotten swine.” And she gets down on the floor and puts the piece of blade in the fire with her own fingers, right in, past where it’s safe.` },
          { label: "Pick up the hammer. Put it in her hand", tone: "neutral", reply: `Her fingers shut on it. It’s something she knows how to hold. She takes the bit of blade by the edges, as you’d take an egg from under a hen, and lays it in the coals, and nobody speaks while it goes from black to red to white.\n\nTeng watches the whole of it. When the twelfth bar is on the anvil he puts out a hand, and she gives him the hammer, and he strikes it once. It’s a poor blow. He’s old. “I’ll look for you,” he says, “across from me,” and gives the hammer back.\n\n“I’ll be there,” says Feng Ling to the stair, much too late, long after he could have heard.` },
          { label: "“She was hoping you wouldn’t notice.”", tone: "demon", reply: `It’s a dreadful thing to say, and it’s true, and it hangs in the heat for a moment. Then the old man makes a noise down his nose.\n\n“My son used to do that,” he says. “He’d serve everybody, so as not to be asked how his lessons were.” He’s looking at her differently. You couldn’t call it kindly. It’s how you look at somebody once you’ve seen that they bite their nails. “Across from me, madam. With a spoon.”\n\nShe laughs when he has gone, one cracked “Ha”, and slides down the anvil until she’s sitting on the floor. “With a spoon,” says Feng Ling. “I haven’t GOT a spoon.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "Under It",
      open: {
        place: KITCHENS,
        pages: [
          `You find her by the noise. It’s hours past midnight, the street is empty, and at the far end of the last trestle somebody is losing a fight with a bench. She sits. She counts under her breath. At “nine” she’s up again, walking round it with her hand on her belt.\n\n“I’m PRACTISING,” says Feng Ling furiously. “Shut up. Sit there. No, there. You’re him.”\n\nSo you sit across from her and are Captain Teng, with your hands folded. She lowers herself down. In front of her there’s a bowl of millet with river fish in it, and her mother’s ladle. She’s always eaten with that ladle, straight from Auntie Rong’s pot, on her feet, and you’d thought it was a habit from the wars.`,
          { by: "4c", say: [
            `“Eleven,” she says presently, through her teeth. “I got to eleven. That’s your word you gave him, that’s doing that. I’d have been out of the door at six.” One heel is going up and down under the table like a drumstick. “In the baggage train there was the table, and there was the lot of us that carried things to it. If you sat, you got a boot. I’m the bloody War-Queen! I’ve got a throne! That’s all right, that’s a chair with steps up to it, nobody’s next to you. But put me at a table with an elbow either side and I start looking to see who needs their cup filling.”`,
            `“Eleven,” she says presently, through her teeth. “I got to eleven. I keep wanting you to pass me that hammer.” One heel is going up and down under the table like a drumstick. “In the baggage train there was the table, and there was the lot of us that carried things to it. If you sat, you got a boot. I’m the bloody War-Queen! I’ve got a throne! That’s all right, that’s a chair with steps up to it, nobody’s next to you. But put me at a table with an elbow either side and I start looking to see who needs their cup filling.”`,
            `“Eleven,” she says presently, through her teeth. “I got to eleven. ‘She was hoping you wouldn’t notice.’ I could’ve brained you. You were right.” One heel is going up and down under the table like a drumstick. “In the baggage train there was the table, and there was the lot of us that carried things to it. If you sat, you got a boot. I’m the bloody War-Queen! I’ve got a throne! That’s all right, that’s a chair with steps up to it, nobody’s next to you. But put me at a table with an elbow either side and I start looking to see who needs their cup filling.”`,
          ] },
          `“And if I’m going round with the jug, he can’t look at me,” she adds, to the fish. “There. That’s the other half of it.”\n\nShe eats a mouthful, sitting. She looks round the empty street as though it might report her.\n\n“Six-Foot wants to join it tomorrow. All twelve lengths. There’s gaps. There’s gaps you could lose a cat in, it’s twelve sorts of wood and not one of them’s straight. She says it needs filler, and I said, what’s filler?” Her mouth has started to go up on one side. “You take your glue, villain, good red resin out of the Trench. And you know what you mix it with?”`,
        ],
        ask: "She’s waiting, with the ladle in the air and her eyes very bright. She badly wants you to get there by yourself.",
        answers: [
          { label: "“Sawdust. The Bitterns’ sawdust.”", tone: "righteous", reply: `“SAWDUST!” She’s on her feet, but this time it’s all right. “A whole sack! Sifted! Six-Foot says it’s the finest she’s ever had, she says you couldn’t BUY it like that. He’s going to be in every single crack of it! The Crows and the Mothers and the lot of them, there’s nobody touching anybody except through him!”\n\nShe stops. “It’s pear,” she says in quite another voice. “Six-Foot says that’s what he brought her for the lad.” And she sits down again without noticing that she’s done it, and stays there until the bowl’s empty.` },
          { label: "“The bones of your enemies?”", tone: "demon", reply: `“Nearly!” She has to put the ladle down. “Oh, that’s good, I’m telling Six-Foot that one. No! Sawdust, you idiot! It’s what sawdust’s FOR! He sat there and he sawed thirty foot of plank to flour to spit in my eye, and it turns out it’s the one thing we hadn’t got!”\n\nShe laughs till she hiccups. Then she says, wiping her face, “I don’t know if I should tell him. D’you think he’d be cross?” It keeps her at the table for another half an hour. Neither of you mentions that.` },
          { label: "Reach over. Steal a bit of her fish", tone: "neutral", reply: `The ladle comes down on your knuckles before you’ve seen it move. “OI!” You get the fish, though.\n\n“Sawdust,” she says, mouth full, guarding the bowl with her forearm. “His sawdust. That’s the answer. You weren’t even trying.” She pushes a piece over to your side with the end of the ladle, a better one, off the back. Then she sees where she is: sitting down, leaning on her elbows, having a squabble about a fish. She goes very careful, like someone with a bird on her shoulder. “Don’t say anything,” says Feng Ling. “Take another bit.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "dragonblood_resin", effort: 2, use: "red glue that never lets go" },
        { kind: "resource", key: "salamander_skin", effort: 1, use: "to strap the joints while they set" },
        { kind: "dish", key: "ember_heart_roast", qty: 6, use: "for everyone who’s come to lift" },
      ],
      beside: { skill: "alchemy", minutes: 25 },
      asides: [
        {
          id: "fengling_u5a",
          line: `Don’t get this on your fingers. I shook hands with the captain of the Gold Crows this morning, and we were together till noon. We had to go to the latrine in committee.`,
          replies: [
            { say: "How did you get loose?", back: `Butter. And patience, and I haven’t got any, so mostly butter. *She stirs.* You know, he’s all right. He told me about his knees. I’d known him sixteen years, and I never knew he’d got knees.` },
            { say: "You could do Meng and Shi.", back: `*The spoon stops dead.* With GLUE. *She stares into the pot, at a whole new sort of warfare.* No. No! It’s cheating. ...How long do you reckon it’d take them to notice?` },
          ],
        },
        {
          id: "fengling_u5b",
          line: `I got to forty last night. Sitting. Bao timed me. He sat opposite, being Teng, and he’s no good at it. He kept saying, “Very nice millet, ma’am.” I said, he won’t say that, Bao. He said, “He might, ma’am. It’s nice millet.”`,
          replies: [
            { say: "What are you afraid he’ll say?", back: `Nothing. That he’ll just sit there and eat, and pass things. *She skims the pot, badly.* I’ve been hit with everything there is. I’d know what to do if he threw it at me.` },
            { say: "Forty’s a good number.", back: `It’s a STUPID number! It’s a supper! There’s five courses! *She blows her hair out of her eyes.* I did the last ten holding on to the bench. If you tell anybody that, I’ll glue you to Meng.` },
            { say: "I’ll be Teng tonight.", back: `You’re worse than Bao. You look at me. *She gives you a red, sticky shove with her elbow, and leaves the elbow there.* It’s hard to be afraid of somebody when you’re wondering if he’s got enough on his plate.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "The Glue Pot",
        start: `Resin first. Then the pear dust, a handful at a time, and keep it moving, or Six-Foot says it goes off like a trap. She says she’s lost a brother-in-law. I think he’s just stuck.`,
        mid: [`Slower. Like gravy. You’ve made gravy? Then you can make a coffin.`, `Smell that. Pears. In the middle of all this muck.`, `Don’t lick it! ...I know. I nearly did.`, `It’s gone the colour of a good horse. Is that right? Six-Foot, is that right?`],
        splendid: `You could stand a spoon up in that and it’d still be there for your grandchildren! Look at it shine! Quick, get it to the table before it gets it into its head to be a statue!`,
        fair: `It’s got a few lumps in. So’s the table. They’ll find each other.`,
        poor: `It’s stuck to the pot, the stick, my sleeve and Bao. Scrape off what you can, and don’t lean on anything.`,
      },
      close: {
        place: PLAIN,
        pages: [
          `It takes two hundred people to push twelve lengths of table together. By sundown the last cramp has gone in, hissing. (There are eleven joints. The twelfth bar goes in halfway down, where there’s nothing to join, because she says so.) And there it lies between the standards, a hundred and twenty paces of gate and gallows and dancing floor, and you couldn’t slide a hair into the joins. Feng Ling sets a knucklebone rolling from the north end. The whole camp walks along beside it, holding its breath.\n\nIt has got as far as the ferry deck when the light goes brown. Someone shouts from the wall. Ash is coming over the ridge from Emberthroat, a whole hillside of it, with the wind behind it and small red things blowing in the front. And the glue’s still soft.`,
          `“CANVAS!” roars Feng Ling. You’ve heard that voice carry over a battle. Tents come down all over the camp, black and rust and bone-white, and they’re dragged over the boards and roped, one banner’s cloth on top of another’s, whoever’s was nearest. Then the first of it hits, and there’s only one roof on the plain.\n\nYou’re pulled down by the collar. It’s black under there, and it smells of pears. There’s an elbow in your ribs and a baby somewhere, and the table is booming overhead like a drum. “Budge UP,” says her voice, just by your ear, and she’s laughing. “I used to know every play in the Wastes from under here. I never saw a face. I could do you the feet.”\n\nFurther down somebody’s hanging a blanket over the gap. “It’s just like the cart,” says Fishcake happily, “only there’s more of you.”`,
          { by: "3o", say: [
            `It blows for three hours. Somebody has a roast in his arms, and it goes along in the dark from hand to hand, and everyone tears off a bit. A flat loaf comes the other way. “Whose elbow’s that?” says Captain Meng. “Mine,” says Captain Shi, quite close to him. “It’s been there since the ferry deck. Have you got any bread?” There’s a rustle. “Here,” says Meng. You feel three hundred people not say anything.\n\nThe loaf reaches Feng Ling. She bites it and passes it to her left, and whoever is there takes a bite as well, and coughs, and hands it on. Then a boy gets a lamp lit. The man on her left has a long stooped neck and crumbs on his grey coat. He looks at her, and he looks at the loaf.`,
            `It blows for three hours. Somebody has a roast in his arms, and it goes along in the dark from hand to hand, and everyone tears off a bit. A flat loaf comes the other way. “Who’s that glaring?” says Captain Meng. “I can FEEL it.” “It’s pitch dark, you fool,” says Captain Shi. “I’ve got ash in my eye. Have you got any bread?” There’s a rustle. “Here,” says Meng. You feel three hundred people not say anything.\n\nThe loaf reaches Feng Ling. She bites it and passes it to her left, and whoever is there takes a bite as well, and coughs, and hands it on. Then a boy gets a lamp lit. The man on her left has a long stooped neck and crumbs on his grey coat. He looks at her, and he looks at the loaf.`,
            `It blows for three hours. Somebody has a roast in his arms, and it goes along in the dark from hand to hand, and everyone tears off a bit. A flat loaf comes the other way. “Tell Captain Shi...” says Captain Meng, and stops. “The mule’s outside,” says Shi’s voice. “It wouldn’t fit.” There’s a long silence, with the storm in it. “Oh,” says Meng. “Well. D’you want some bread?” You feel three hundred people not say anything.\n\nThe loaf reaches Feng Ling. She bites it and passes it to her left, and whoever is there takes a bite as well, and coughs, and hands it on. Then a boy gets a lamp lit. The man on her left has a long stooped neck and crumbs on his grey coat. He looks at her, and he looks at the loaf.`,
          ] },
          `Captain Teng had come to see where his sack had got to. He has been sitting against the War-Queen’s shoulder since the storm broke. “This doesn’t count,” he says.\n\n“No,” she says at once. “No, sir.”\n\n“It’s UNDER,” someone calls down the line. “Bread law says AT a table. Under’s not at!” “Under’s more at than on!” shouts someone else, and it goes off down a hundred and twenty paces like a string of crackers, banner against banner, and every one of them with his mouth full.`,
        ],
        ask: "“You!” Captain Meng has crawled up on his knees, with a crust in his fist and ash in his eyebrows. “You’re no banner’s man, Lord {surname}! Have we just eaten together or haven’t we?”",
        answers: [
          { label: "“You have. A year and a day, from tonight.”", tone: "righteous", reply: `It goes very quiet. They’re working out who they were next to.\n\n“Then I can’t hit him,” says Captain Shi slowly. “Until next First Frost.” She sounds as if she’d been told that the river ran the other way. “Whatever he says.” “I’ve not said anything!” says Meng.\n\nUnder cover of it, the old man brushes the crumbs off his coat, one at a time, into his palm. He seems not to know where to put them. In the end he eats them. Feng Ling has seen. She’s holding your hand so hard that the bones move.` },
          { label: "“Under isn’t at. Do it again, properly.”", tone: "neutral", reply: `“HA!” from the Rust Hounds. “Told you!” from the Spades. They’re all delighted. They can’t have it counting by accident, with nobody’s collar straight, after all that trouble.\n\n“Properly, then,” says Captain Teng. He’s getting up, by stages, with a hand on the gallows beam. “Nine days. I shall want my own spoon back. Your man with the moustache signed for it on Tuesday.” He’s halfway out from under the canvas when he adds, without turning, “It’s good glue, madam. I was wondering what that smell was.”` },
          { label: "“Who’s asking? Your mouth’s full.”", tone: "demon", reply: `Meng looks at the crust. He looks at Shi, who’s chewing. He puts it slowly behind his back, like a boy of six, and the whole dark length of it goes up in a howl, and the canvas shakes loose a hundredweight of ash on everyone’s heads.\n\n“I didn’t see any bread,” says Captain Shi, swallowing. “Did you see any bread, Captain?” “Not a crumb,” says Meng. That’s how the storm supper got into the records of twelve banners as a thing that didn’t happen, and it’s the only entry on which they all agree.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "Is Anyone Hungry",
      open: {
        place: KITCHENS,
        pages: [
          `First Frost. The sky’s like the inside of a shell. On the plain they’ve been at {nick} with scrubbing brushes since the middle of the night, and in the Long Kitchens every hob is lit, and in the middle of it all two women are standing nose to nose across a cauldron.\n\n“I’m the COOK,” says Auntie Rong. “Cooks don’t sit. If I sit, who does the last pot?”\n\n“Then I’ll stand as well!”\n\n“You will not. You’ve told that old man. I’ll not have it said I raised a liar.”`,
          `It’s been going on, you gather, since the third watch. The other cooks are tiptoeing round them. Feng Ling has her finger up. “There’s a place next to me. I’ve done the card. I spelled it RIGHT.”\n\n“Forty-one years I’ve fed this army, brat, and I never sat down to it once, and I’ve been perfectly happy.” The old woman’s one hand is flat on her apron. “I wouldn’t know what to do with my knees.”\n\nThey glare at each other. It dawns on you, slowly, how very alike they stand: weight on the back foot, and one eye on everybody’s bowl.`,
          `“There’s got to be somebody at the last pot,” says Feng Ling. She’s hoarse. “She’s right, villain. It comes on when they’re halfway through. It’s got to be somebody who won’t let it catch.” She rounds on the cooks, and they all look at their shoes. Nobody has ever been let near the last pot.\n\nThen a small, dry voice speaks up from beside the flour. Madam Six-Foot has come in for the warm. “Him,” she says, without taking her eyes off a bun. “I’ve measured him. He’d do.”`,
        ],
        ask: "Both of them turn round and look you up and down: the War-Queen, with terrible hope, and Auntie Rong, as if you were a chicken somebody was trying to sell her. “Well?” says the old woman. “Can you?”",
        answers: [
          { label: "“Tell me what it should smell like.”", tone: "righteous", reply: `Auntie Rong thinks about this for a good while. “Like coming in,” she says.\n\nThen she takes her apron off. It’s a business, with one hand, and nobody helps, because nobody dares. She puts it over your head and ties it behind you by some trick with her teeth. Underneath it she’s wearing a clean blue blouse with a pin at the collar. It’s been under there since the third watch. Feng Ling sees it as well. She turns and shouts at a pan.` },
          { label: "“No. But she’ll help me, till the gong.”", tone: "neutral", reply: `“Both of you,” says Auntie Rong, “at MY pot.” She breathes in through her nose. She tells you about the salt. She tells you about the salt again. She takes four steps away, comes back, moves the ladle an inch, and says that if it catches she’ll know, she’ll taste it from there.\n\n“Go and wash your neck, Auntie,” says Feng Ling.\n\n“I HAVE washed my neck,” says the old woman, with great dignity, and pulls down her collar to show you.` },
          { label: "“I burn everything. They’ll never forget it.”", tone: "demon", reply: `“He doesn’t,” Feng Ling says quickly. “He’s being funny. Auntie, he’s being FUNNY.”\n\nBut Auntie Rong is laughing. It’s a wheeze, like a bellows with a hole in it. “Her ma used to say that. Every night! ‘It’s burnt, lads, take it or leave it.’ And it never was.” She slaps the ladle into your hand so hard it stings. “Burn it, then. And you, brat, go and put a comb through that. You’re sitting next to a lady.”` },
        ],
      },
      needs: [
        { kind: "dish", key: "thunder_haunch_roast", qty: 8, use: "eight joints, down the middle" },
        { kind: "herb", key: "thundershoot", qty: 10, use: "for the last pot" },
        { kind: "resource", key: "ghost_lantern", effort: 1, use: "a light for the Ninth’s place" },
      ],
      beside: { skill: "cooking", minutes: 30 },
      asides: [
        {
          id: "fengling_u6a",
          line: `There’s one place on the plan for the old Ninth. Them that never came back from Ashfall, two hundred years ago. Nobody asked for it. I just didn’t like to think of the cart going round and round. One of those lantern flowers, to see by.`,
          replies: [
            { say: "What are you feeding them?", back: `Bowl of whatever we have. Same as everybody. *She’s chopping at a dreadful speed.* The Crows asked who’d be sitting there, and I said, “Late.” They didn’t ask who. They polished the spoon.` },
            { say: "You believe in the Late Wagon.", back: `I believe in getting the numbers right! *The knife stops.* If there’s bread on the wall in the morning, somebody baked it. That’s only sense. You leave a place.` },
          ],
        },
        {
          id: "fengling_u6b",
          line: `Six-Foot gave me something this morning, wrapped in a rag. I’ve not opened it. She said, “I’ve measured everybody in this camp for the one thing. I thought I’d like to do a different one.” It’s about THAT long. I’ve got it down my shirt.`,
          replies: [
            { say: "Open it.", back: `After. When I’m sat. *She presses her hand flat to it, through the leather.* It weighs nothing. It smells of pears. I’ve a fair idea, villain, I’m not that thick. I just want to go on not knowing till supper.` },
            { say: "You’re nervous.", back: `I’m not nervous. I’ve only cut up that same onion four times because it had it coming. *She looks at the onion.* Say something rude, quick. ...Ha! Right. Where was I? Salt.` },
            { say: "She’s fond of you.", back: `She told me I’d “come up lovely”. She says that about WOOD! *She stirs so hard that it slops.* I’m thirty-five. I’ve got two old women, and a mule, and you. I don’t know where to put it all.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "The Last Pot",
        start: `Two spoons, one pot. You go round that way, I’ll come round this. Don’t let it catch, villain. She’s out there in her good blouse with her ears open.`,
        mid: [`Listen to them. That’s three hundred people pretending they’re not hungry.`, `More shoots. No, that’s enough. No. One more, for luck.`, `It’s catching! It isn’t. I’ve just got a feeling in my neck.`, `Ma’s song goes here. Hum. It’s the filthy one, you know it.`, `Taste that. And don’t be nice to me.`],
        splendid: `That’s it. That’s what it smelled like, going round the fires. I’d forgot. Get the lid on, quick, before it gets away.`,
        fair: `It’s a good honest pot. If anybody says it’s not hers, he can come up here and say it to your apron.`,
        poor: `It caught. Just the bottom. Scrape round it, and don’t meet her eye. She’ll know. They’ll all have thirds, and she’ll KNOW.`,
      },
      close: {
        place: PLAIN,
        pages: [
          { by: "3c", say: [
            `Nobody starts. That’s what no one had planned for. They’ve filed in and found their spoons, and there’s steam going straight up all down the line in the cold, and both the ends stand bare, as you said, with only the sky in them. In the dark, under canvas, they were all right. This is daylight, and clean collars. Three hundred and sixty people have got their hands in their laps, and they’re waiting for somebody else to be first.\n\nFeng Ling is halfway along with the jug. She’s been round twice. Everybody’s cup is full. There’s an empty place with her card on it, and across from it an old man in a mended coat, with his hands folded. Auntie Rong, in the blue blouse, is staring straight ahead of her like a prisoner.`,
            `Nobody starts. That’s what no one had planned for. They’ve filed in and found their spoons, and there’s steam going straight up all down the line in the cold, and far off at either end, very upright, sits a boy with wet hair. In the dark, under canvas, they were all right. This is daylight, and clean collars. Three hundred and sixty people have got their hands in their laps, and they’re waiting for somebody else to be first.\n\nFeng Ling is halfway along with the jug. She’s been round twice. Everybody’s cup is full. There’s an empty place with her card on it, and across from it an old man in a mended coat, with his hands folded. Auntie Rong, in the blue blouse, is staring straight ahead of her like a prisoner.`,
            `Nobody starts. That’s what no one had planned for. They’ve filed in and found their spoons, and there’s steam going straight up all down the line in the cold, and at the head, beside a tower of basins, sits Captain Meng with a drying cloth over his shoulder. In the dark, under canvas, they were all right. This is daylight, and clean collars. Three hundred and sixty people have got their hands in their laps, and they’re waiting for somebody else to be first.\n\nFeng Ling is halfway along with the jug. She’s been round twice. Everybody’s cup is full. There’s an empty place with her card on it, and across from it an old man in a mended coat, with his hands folded. Auntie Rong, in the blue blouse, is staring straight ahead of her like a prisoner.`,
          ] },
          `You’ve come up with the last pot, in a one-armed woman’s apron. Feng Ling sees you across all those heads. She looks at the jug. Then she gives it to the little bugler, who’s nearest, climbs over the bench with her spurs catching in everything, and sits down.\n\nShe takes a rag out of her shirt and unwraps a spoon. It’s pear wood, pale and quite plain, and the handle has been cut thick, for a hand that has never held anything small. She turns it over once. She looks up, straight across the boards, and it isn’t the War-Queen’s voice that comes out, or anything like it. It’s somebody going round the fires, last thing, in a wet camp.\n\n“Is anyone hungry?” says Feng Ling.`,
          `“YES!” says a very small child among the Iron Mothers, in despair.\n\nThat does it. Down the whole length of the thing there’s a crash, like a wall coming down, and it’s spoons. You’re kept busy. When you next look, Captain Teng has eaten half his bowl. He hasn’t spoken. She’s sitting there in front of him with her ears scarlet and her elbows in, chewing, letting herself be looked at.\n\nHe puts down his spoon. He looks to the right and the left. “Is there any salt?” says the old man.\n\nIt’s by her hand. She picks it up, and it rattles, the lid’s rattling. She holds it out across the pear dust and the iron. He takes it from her. “Thank you,” says Captain Teng. He salts his millet. After a bit he says, “He’d have been thirty-two,” and she says, “Tell me,” and he does.`,
        ],
        ask: "It’s nearly dark when Auntie Rong gets hold of your apron. She’s been sitting for four hours and is very cross that she likes it. “You’ve not had a bite, have you? You’ve gone round with that pot like one of us.” She shoves along the bench. “What’ll it be?”",
        answers: [
          { label: "Sit down between the two of them", tone: "righteous", reply: `There isn’t room. They make some, one hip on either side. A bowl arrives, and it’s the burnt end, the good bit, that she’s been hiding under a cloth all evening for somebody.\n\nFeng Ling is still listening to the old man. She doesn’t turn round. But she feels who it is, and leans. Under the edge of the table, where nobody could see it, she has got hold of a fold of your apron, and she keeps it, tight, wound round her thumb, for as long as he goes on talking.` },
          { label: "“One more round. I like the noise.”", tone: "neutral", reply: `“Listen to him,” says Auntie Rong. “It’s catching.” But she lets you go.\n\nSo you take the pot down the whole length of it by yourself, past the gate and the ram and the twelve doors. Captain Shi and Captain Meng are arguing about a well. They’re doing it directly. Fishcake has gone to sleep on a Black Sand Rider. And when you come to the far end and turn, Feng Ling is standing up on the bench to find you, with her new spoon in her fist. “OI!” It carries the whole hundred and twenty paces. “HAVE YOU EATEN?”` },
          { label: "Take the ladle to Feng Ling. “Her turn.”", tone: "demon", reply: `“Oh, no,” says Feng Ling, looking at the ladle, and at her bowl, and at the ladle. She has had three helpings. She holds the new spoon to her chest. “I’m SITTING. I’m a guest. You do it.”\n\nThere’s a pause while she hears what she’s said. Then a grin spreads over her whole scarred face, slowly, like dawn on a rubbish heap, and she puts both her boots up on the rail and leans back until she’s propped against you. “More fish,” says the War-Queen. “And look sharp. You wouldn’t believe the service in this place, Captain.” Teng puts his hand over his mouth. It’s some time before he can take it away.` },
        ],
      },
    },
  ],
  /* -------------------------------------------------------------------------------------------- the evening */
  evening: {
    title: "The Ninth’s Supper",
    place: PLAIN,
    pages: [
      `They’ve gone, singing, in no sort of order. The frost is coming down. Three hundred and sixty bowls have been washed, and the two of you have {nick} to yourselves, and Feng Ling has made you go and sit at the far end of it.\n\n“CAN YOU HEAR ME?” A hundred and twenty paces off there’s a lantern, and a small red blot behind it with its feet up.\n\nYou can hear her. They can probably hear her in Frostveil. “I’M PASSING THE WINE,” she bellows. She gives the jug a mighty shove. It gets as far as the ferry deck. You can see her thinking about that. “IT’S TOO LONG,” shouts the War-Queen. “WHO BUILT THIS?”`,
      `You meet in the middle, about where the jug is. She has carried her card along with her, the one with her own name on it. She gets up on the boards and lies flat on her back with her head hanging over the edge, and looks at the stars upside down, and for once she isn’t in any hurry to talk.\n\n“He was scared of geese,” she says after a while. “Hai was. And he’d a girl in the Salt Row that his dad never knew about. I knew. I mean, I know now, she was four down from us, she came up and told him.” She holds the spoon up against the sky. “I used to think if I ever sat still long enough, they’d all come and stand round me. All the ones I... And they did. And they wanted the salt.”`,
      `It’s then that you hear the wheels. *Creak. Creak.* There’s no lamp. Something is coming up the road from Ashfall at the pace of a tired horse, and it stops, over there in the dark, where the last standard is. You can make out a cart. You can make out a hat.\n\n“Evening,” says a voice, old and rather anxious. “I’m running late. Is this the Ninth’s supper?”\n\nFeng Ling has sat up. She’s got you by the wrist. Down the long bare table there’s one bowl still standing full, with a pale flower shining beside it and a polished spoon. She has to try twice.\n\n“Aye,” she calls. Her voice cracks right down the middle. “Aye, it is. They’re hungry. You’re not late, Granddad. Come and sit down.”`,
      `Nobody’s ever told him that part, you suppose. The cart doesn’t move for some time. Then there’s a long breath, like a horse’s, and the flower dips as if somebody had gone by it.\n\nNeither of you looks. It wouldn’t be manners. You sit side by side with your backs to it, and her head comes down on your shoulder like something put down at the end of a march. She smells of onions and pears. The frost creeps along the wood on either side and stops short of the pair of you. When it’s grown light enough to see, the bowl at the Ninth’s place has been scraped clean, and there’s a loaf on the table, on the bare boards, with the steam coming off it.`,
    ],
    ask: "She breaks it. She’s sitting down to do it, and she hasn’t noticed. “They want it left up,” she says, with her mouth full. “They want it every year. I’ll have to do the bloody plan again.” She licks a crumb off her thumb. “I’m starting with you. Where d’you want to be?”",
    answers: [
      { label: "“Next to you. Mind your elbows.”", tone: "righteous", reply: `“I’ve got no elbows. I’m a lady.” She digs you with one. Then she takes a knife out of her boot, licks the point, and starts on the edge of the table, tongue between her teeth. It takes her until the sun’s up. You aren’t allowed to look, or to help with the strokes.\n\nIt’s your name, more or less. Hers is beside it, so close that they’re sharing a line. “It’s not crooked,” says Feng Ling. “It’s leaning.” She blows out the shavings, and puts the heel of the loaf in your hand, and wants to know if you’re warm enough, and if you’ve eaten.` },
      { label: "“Across from you. I like to watch you eat.”", tone: "demon", reply: `“You what?” She’s turned as red as her hair. “I eat like a dog in a bucket! Everybody says!” But she shifts over, and swings her legs round, until she’s on the other side with the bread between you. She tries taking a bite with you looking. She gets the giggles. She tries again.\n\n“Nobody’s ever wanted THAT end of me,” she says finally, thickly, with her chin in her hand, not looking away any more. “All right. You’re there. That’s you. If I look up and it’s empty, I’m coming to find you, and I’ll bring the table.”` },
      { label: "“Under it, with the feet.”", tone: "neutral", reply: `She looks at you. Then she’s gone, over the edge, loaf and all, and there’s a hand coming up from below and beckoning.\n\nIt’s warm under there. It still smells of pears. Someone’s dropped a mitten. She pulls her cloak round the pair of you and lies back with her head on your stomach, chewing, looking up at the underneath of gates and dancing floors. “That was where I’d have liked to be,” she says. “When I was small. If I could’ve picked. Not the stage. Just here, with somebody.” A long time later, when you think she’s asleep, she adds, “And a bit of bread.”` },
    ],
  },
  thing: {
    name: "The Long Table",
    glyph: "席",
    look: [
      "A hundred and twenty paces of gate, gallows, dancing floor and ferry deck, on forty-eight legs, joined with twelve bars of iron that used to be something else. Pear dust in every crack.",
      { by: "2c", say: ["Somebody has burned THE ARGUMENT into the edge, and somebody else has written “says who?” beneath.", "There’s a nosebag on the end leg. The Old Mule is fed on feast days.", "They still put their mugs down on the Truce as if it might wake up."] },
      { by: "3c", say: ["Both ends are bare. People have proposed marriage, standing in the gap, because nobody can say whose it is.", "Fishcake sits at one end and Ko at the other, and between them they’ve invented a kind of shouting.", "The head belongs to whoever is washing up. There’s a waiting list."] },
      "Halfway down, at the place across from Captain Teng, there’s a groove in the bench. Somebody has been sitting there.",
    ],
    lifts: ["cooking", "forging"],
    art: "Night on a vast plain of black sand among hundreds of faded war-banners: an immensely long rough table running away into the distance, made of mismatched planks (a gate, a waxed dancing floor, old doors, a ferry deck), bound with black iron staples, frost on the wood. One lantern, a jug of wine, a loaf of bread with steam rising from it, and far down the table a single bowl and a softly glowing pale lantern flower at an empty place. Feng Ling, wine-red hair loose, scarred, in a cloak and leather, sitting on the bench for once with her boots off and her chin in her hand, holding a plain pale wooden spoon, laughing at whoever is across from her.",
  },
  ends: [
    "In that year, at First Frost, twelve banners of the Ashen Blade Wastes ate at one table for the first time since there were banners. The War-Queen sat down. The Sovereign’s place is beside hers, and somebody has cut his name there, leaning.",
    "In that year, at First Frost, twelve banners of the Ashen Blade Wastes ate at one table for the first time since there were banners. The War-Queen sat down. The Sovereign’s place is across from hers, and it is said that she blushes at breakfast.",
    "In that year, at First Frost, twelve banners of the Ashen Blade Wastes ate at one table for the first time since there were banners. The War-Queen sat down. The Sovereign was later found beneath it, with bread, and so was she.",
  ],
  later: [
    {
      who: "fengling",
      talk: {
        id: "fengling_ul_gong",
        line: `They’ve lost the gong. From the Kitchens. Nobody’s seen it. I’ve asked all twelve captains, and they all said the same thing in the same words, looking at the same bit of sky. We’re down to four sittings. Nobody knows who to be cross with.`,
        replies: [
          { say: "Where is it, do you think?", back: `Ko’s got a very big soup plate all of a sudden. *She sniffs.* I’ve told him that if he hits it with a spoon, I’ll have to notice.` },
          { say: "Don’t look too hard.", back: `I’m looking everywhere it isn’t! I led a search party round the well yesterday. Bao’s being marvellous, he keeps finding other gongs.` },
        ],
      },
    },
    {
      who: "fengling",
      talk: {
        id: "fengling_ul_teng",
        line: `Teng’s sent me a tree. A twig, really, in a pot. Pear. There’s a note, and I read it on my own. It says, “This wants sitting with.” That’s all. How d’you sit with a twig?`,
        replies: [
          { say: "I’ll bring a bench.", back: `Bring two. He’s coming down at the new moon to see if I’m doing it wrong. *She turns the pot a bit to the light.* He said ten years till it fruits. I nearly said, I’ll be dead. And then I thought, no. I might not.` },
          { say: "The way you did with him.", back: `Badly, then, with my ears red. *She scratches at the soil with one finger.* I’ve told it a joke. It’s got a leaf. I’m not saying that’s why.` },
        ],
      },
    },
    {
      who: "fengling",
      talk: {
        id: "fengling_ul_spoon",
        line: `I’ve lost my spoon! I had it at breakfast! I’ve had the whole camp out, I’ve had the tent down, I’ve looked in the HORSE. What? What are you looking at? ...Behind which ear?`,
        replies: [
          { say: "That one.", back: `*She takes it down, and wipes it, and puts it back exactly where it was.* That’s where it goes. I knew that. I was testing the pickets. Shut up. Have you eaten?` },
          { say: "Use the ladle.", back: `I hung it up. Ma’s ladle. It’s over the last pot, for serving. That’s what it’s for. *She’s patting her pockets still.* I’m a spoon woman now. Move, you’re standing on my search.` },
        ],
      },
    },
    {
      who: "yanming",
      talk: {
        id: "yanming_ul_table",
        line: `Ling had me out to look at her cramps. Twelve of them. There’s one that’s got a frying pan in it, and one that’s got a bit of her own sabre in, and she never said a word about that. She only stood on that side of the table till I’d seen.`,
        replies: [
          { say: "What did you tell her?", back: `I said the weld’s good. It IS good! She went the colour of a poppy. I’ve made that girl a crown, and she’s never been half so pleased with anything I said about that.` },
          { say: "Will they hold?", back: `Till the hills fall down. You can’t pull that stuff apart, love, it’s been through too much. *She scrubs at her nose.* There, I’ve gone and said something. It’s only iron! Pass me that rag.` },
        ],
      },
    },
    {
      who: "yanfeiyan",
      talk: {
        id: "yanfeiyan_ul_table",
        line: `The War-Queen asked me down as a guest, My Lord. I went along the whole of that table and looked in the bowls. Three hundred and sixty, and scraped, every one. I had to go and look at the horses for a minute.`,
        replies: [
          { say: "Where did she sit you?", back: `Between two widows and a mule. The mule had the better conversation. *He straightens a cup.* One of the widows wrapped up my crust and put it in my pocket for me. I hadn’t said a thing. She just knew what it was I was looking at.` },
          { say: "You’d have liked it at the Gate.", back: `We’d a door on two barrels. It did for forty. Then it did for thirty. *He’s quiet, and then he isn’t.* She’d left a place for the ones that didn’t come. I’ve pinched that, My Lord. I’ve got one laid in the barracks now.` },
        ],
      },
    },
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_table",
        line: `We have received a card. It has Our name on it, spelt with an extra stroke, and a gravy stain. It is for next First Frost. She has seated Us beside a horse thief and across from herself. We have marked it six out of ten.`,
        replies: [
          { say: "Only six? She’ll be thrilled.", back: `It would have been five. The extra stroke turns “Frost” into “Frost, with a hat on”. *She sets the card upright against the lamp, and moves the lamp.* I have not corrected her. I have looked at it several times.` },
          { say: "Will you go?", back: `Bread law would forbid me to invade her for a year and a day. It is a heavy sacrifice. *She considers her gauntlet.* One would have to take these off, I suppose. To hold the spoon.` },
        ],
      },
    },
  ],
};
