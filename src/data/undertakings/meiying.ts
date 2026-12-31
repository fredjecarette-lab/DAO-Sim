// Mei Ying's undertaking: eight tails, sewn, on a belt. Kept from her own files: the one true russet tail and the eight that are smoke
// and slip when she forgets herself, the scar and the crooked tooth, burrs, one earring at a time, Hu Lian, Shu Yao, and a kitchen dog who says “Fox”.
import type { Undertaking } from "./types";

const PAVILION = { art: "halls/jade_pavilion_3", name: "The Inner Pavilion, by the Window" };
const FERRY = { art: "cities/willow_ferry", name: "Willow Ferry, on a Market Night" };
const PINES = { art: "spots/pine_grove", name: "The Pines below the Wall" };
const FEAST = { art: "halls/jade_pavilion_4", name: "The Lake Stage" };

export const UNDERTAKING_MEIYING: Undertaking = {
  id: "meiying",
  title: "Eight Respectable Tails",
  hook: "The greatest illusionist alive would like something from a costume shop",
  place: PAVILION,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Elder’s Wig",
      open: {
        pages: [
          `She comes in by the window, though the door’s open and you’re sitting next to it. She bolts the window after her. She looks behind the screen and under the desk, and lifts the lid of the teapot.\n\n“Darling liar,” says Mei Ying. “Can you sew?”\n\nShe’s dressed for the evening, in violet and black and somebody else’s earring, and there are nine tails behind her, fanned out like a hand of cards. It takes you a moment to see that something’s wrong with them. The one on the left’s flickering. As you look it goes out altogether, with a small pop, and she claps a hand to the place and says a word that she can’t have learned at court.`,
          `Eight of them are smoke, of course. You know that. Hardly anybody else does. She had nine once, and it was a bad winter, and now there’s the one: russet, rather ragged at the end, and as real as a boot. She spins the others fresh every morning before breakfast.\n\n“And they STAY, darling, as long as I’m thinking about them. I can hold them while I’m dancing. I can hold them through a treaty. I held them once through a knife fight.” She sits down on your papers. “There’s only one thing I can’t do. I was at that dinner, tonight, for the river elders. And Elder Fang leaned over to bless the fish. And his wig...”\n\nShe can’t go on. She’s bitten her own lip white. Behind her two more tails go out, pop, pop.`,
          `“I spent an hour and a half behind a curtain,” says Mei Ying, when she’s able, “with my fist in my mouth. I can’t laugh. Not where there’s people. I can do the *tinkly* one.” She does it for you, and it’s charming, like a spoon on a glass. “That one’s a lie, it’s no trouble. But if it’s funny, if it’s really funny, they go out like candles. And there I’d be.” She pulls the true tail round into her lap, and starts picking at the end of it.\n\n“There’s a man at Willow Ferry who does a donkey,” she says, not looking up. “I saw his grandfather do it. I’ve sat through that donkey for sixty years behind a fan, thinking about *tax*.”`,
        ],
        ask: "She lays a drawing on your knee. It’s of a belt, with hooks. “If they were sewn on,” says Mei Ying, “they’d simply hang there. Whatever I did.”",
        answers: [
          { label: "“What did the wig do?”", tone: "demon", reply: `“It went IN,” says Mei Ying faintly. “Into the fish. And he looked for it. With a spoon.” And that’s the end of her. The noise that comes out isn’t like a spoon on a glass. It isn’t like anything at court. Pop, pop, pop go the tails, all the way along, and she’s got her face in your shoulder and both fists in your collar, and she’s hooting.\n\nThe door opens. It’s the night secretary, with a lamp. By the time he’s got it up there’s a tall, cold lady on your desk with nine perfect tails. “You see?” she says when he’s gone. There are tears running down her neck.` },
          { label: "“How long does each one have to be?”", tone: "righteous", reply: `“You’re not going to laugh at me?” You ask if you may borrow the original. She looks at you down her nose. Then she turns her shoulder a very little, and the true tail comes across the desk and lies down along your ruler.\n\nNobody touches that tail. She keeps her face turned to the window while you do it. “Twenty-two inches,” you say. She says it’s twenty-four. You say it’s twenty-two, and a burr. “I’ve been lying about that since before there was a Willow Ferry,” says Mei Ying to the window. “Put twenty-four.”` },
          { label: "“I’d come and see the donkey with you.”", tone: "neutral", reply: `“You wouldn’t like it. It’s very low.” She’s off your papers and walking about. “It’s a donkey who’s been made a magistrate by mistake. It’s only an old man with a sack on. He does the ears with his elbows.” She shows you, and stops, and puts her elbows down. She’s smiling, and it’s got the crooked tooth in it.\n\n“I’d have to sit by the door,” she says. “In case. I always sit by the door.” She thinks about it. “I wonder what it’s like from the front.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", effort: 2, use: "tails, eight, respectable" },
        { kind: "resource", key: "flame_lily", effort: 1, use: "russet. She’ll know if it’s ginger" },
        { kind: "resource", key: "dragon_scale", effort: 1, use: "a buckle that won’t give" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "meiying_u1a",
          line: `Not those, sweet one, those are orange. Do I look orange? I’m the colour of a good fire on a bad evening. *She is walking exactly in her own footprints, and holding her skirts clear of everything.* Is that a burr? There’s one LOOKING at me.`,
          replies: [
            { say: "There’s one on you already.", back: `Where? WHERE? *She has gone round twice after it.* Get it off, get it off. Slowly! You’re pulling! ...Thank you. If you tell anyone I said “ow” I’ll come to them in your shape and sing.` },
            { say: "Why not just change your face?", back: `And laugh as somebody else? I’ve done that, darling. I went to it once as a fishwife. I did laugh. *She turns a lily over and puts it back.* But then it was the fishwife who’d had a nice time.` },
            { say: "Walk in front. I’ll hold the bushes.", back: `*She goes by you with her chin up like an empress. A bit further on the true tail comes back round the bush by itself, and pats you on the hand.* I didn’t do that. That’s got nothing to do with me.` },
          ],
        },
        {
          id: "meiying_u1b",
          line: `I went to a costumier about it. In disguise. I said it was for amateur theatricals. He said, “Madam, may I say, we’ve never had a customer so particular about the *set* of a tail.” He offered me a rabbit. He said that nobody’d know the difference from the back.`,
          replies: [
            { say: "What did you do to him?", back: `Nothing! I was MEEK. *She’s gleaming a bit round the eyes.* I took one glove. They’ll go mad looking for it, a man like that. It’s the pairs that get them.` },
            { say: "Did you try on the rabbit?", back: `*There’s a silence.* It was extremely comfortable. That’s all I’m going to say. I sat down in it, and I had a very good think.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "A good honest russet",
        start: `In they go. Stir with the grain. I want them the colour of somebody you shouldn’t trust. And don’t splash, darling, this is the only robe I ever paid for.`,
        mid: [`Too pink. I’m not a sunrise.`, `Hold mine next to it. Gently. ...Closer than that.`, `A pinch of soot. Nobody’s a clean red all through.`, `Don’t look now, but you’ve got a brown nose. It suits you.`],
        splendid: `*She has laid her own down in the row with the rest and shut her eyes, and she’s feeling along them.* Which is me? Oh, that’s wicked. For a moment I didn’t know.`,
        fair: `From the front they’re perfect. From behind they’re charming. From underneath, darling, nobody’s to be underneath. Buckle me up.`,
        poor: `They’re a little... assorted. Well, so was my family. If anybody asks, the dark one’s for mourning, and the stripy one’s from my father’s side.`,
      },
      close: {
        place: FERRY,
        pages: [
          `It’s a tent on the ferry green, with planks to sit on and mud to put your feet in. She has bought two places in the very front. She sits as if there were a throne under her, with nine tails arranged along the plank, and one gloved hand gripping your knee so hard that you’ll have the marks for a week. The man behind her asks if she’d mind shifting her fur, missus.\n\nThe lamps go down. The old man comes on, with a sack over his head, and looks for somewhere to hang his magistrate’s hat, and hasn’t any hands.`,
          `You feel it start through the plank. She’s got her lips pressed shut and her eyes screwed up. You can feel sixty years of it backing up behind her teeth. The donkey tries the hat on one ear. He tries it on the other. He looks round, quite slowly, at the seat of his own trousers.\n\nIt isn’t a pretty laugh. It starts as a sort of whoop, goes in the wrong way, turns into a honk, and comes out through her nose. It’s so loud that the donkey jumps. Everyone turns round. There’s one dreadful moment while Mei Ying sits there in front of four hundred people with her hands over her mouth and her eyes enormous, and she looks behind her.\n\nThey’re there. All eight of them, just hanging there. They haven’t so much as twitched.`,
          `She takes her hands away from her mouth.\n\nAfter that there’s no holding her. She honks at the hat. She honks at the bailiff. She’s got tears down her face, she has lost a glove, she’s beating on you with her fist; the whole tent has started laughing at her laughing, and the old man in the sack has seen what he’s got, and is playing every line of it straight into her lap. The eight tails sit along the plank like dowagers. The ninth’s gone completely mad. It’s thumping the man behind in the chest, and he’s holding on to it with both arms and weeping.\n\nWhen it’s over she can’t stand up. You have to bring her out between you, you and he.`,
        ],
        ask: "She sits down on an upturned punt in the dark by the river, hiccuping, with her paint all run. “Was it very terrible?” says Mei Ying. “I’ve never heard it. Not from outside.”",
        answers: [
          { label: "“Like a goose falling downstairs.”", tone: "demon", reply: `She opens her mouth to be offended, and it gets out again, one honk, right over the water. A real goose answers from the other bank.\n\nThey both listen. “Oh, no,” says Mei Ying weakly. “Oh, don’t, it hurts.” She slides down until she’s got her head on your knee, with the hiccups going through her like small blows. “My grandmother’s was a donkey,” she tells the river after a while. “Somebody always had to go and fetch her a chair.” She doesn’t seem to notice she’s said it. You don’t point it out.` },
          { label: "“I’d know it anywhere, now.”", tone: "righteous", reply: `“You’d...” She has got a hiccup in the way. She looks at you sidelong, black to the cheekbones, with the scar showing and all her hair down on one side. “In a crowd?”\n\nIn a crowd, you say, in the dark, with whatever face on.\n\nShe thinks about it for some time. You can’t tell if she’s been paid a compliment or a threat. “That’s nine hundred years of work you’ve just undone,” says Mei Ying. She leans on you. She smells of mud and frying. “Well,” she says into your sleeve, “you’d better come and find me, then. If you hear it.”` },
          { label: "Say nothing. Do the donkey with the hat", tone: "neutral", reply: `You haven’t the elbows for it. That turns out to be the point. She watches you try it on the one ear, and on the other, by the light of a ferryman’s lantern, the Sovereign of all the realms; and she begs you to stop, and when you do she tells you to do it again.\n\nShe honks until the ferryman puts his head out. “It’s all right,” gasps Mei Ying. “He’s with me.” Afterwards, all the way up the mountain, every time you think that she’s got over it, you hear a small snort in the dark by your shoulder.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Robbed",
      open: {
        pages: [
          `“I’ve been BURGLED,” says Mei Ying.\n\nShe’s in the middle of your floor in one slipper. You’ve seen her tell an empress to her face that the necklace was paste. You’ve never seen her as angry as this. She throws down the belt. It’s got one tail on it. The rest of it’s only hooks.\n\n“I’d hung them out to air. On my own balcony! One’s gone every night, darling, since the donkey. I thought it was the wind. I thought it was Hu Lian, being funny. Last night I sat up in the rafters and watched the line, from dusk, with my eyes open like a FISH, and I sneezed, and I looked up, and there was a hook there swinging.” She draws a long breath through her nose. “I didn’t hear a thing. Do you know who I AM?”`,
          { by: "1c", say: [
            `She has already accused Ye Mo, by letter. She’s searched Shu Yao, who enjoyed it. She has been to the barracks, and made eight hundred men turn out their pockets. She’s been to that same bank of the river, and had words with a goose. “And don’t look at me like that,” she says. “It *knew* something.”`,
            `She has already accused Ye Mo, by letter. She’s searched Shu Yao, who enjoyed it. She has been to the barracks, and made eight hundred men turn out their pockets. Then she thinks of something and turns round. “It wasn’t you?” she says. “You said you’d know me anywhere. I thought it might be a sort of present.” She sees your face. “No. I’d have liked it, though,” says Mei Ying crossly.`,
            `She has already accused Ye Mo, by letter. She’s searched Shu Yao, who enjoyed it. She has been to the barracks, and made eight hundred men turn out their pockets. She’s even been down to the ferry to look the old man’s donkey over, at the back. “He was very good about it,” she says. “He signed my fan.”`,
          ] },
          `There’s a thing on her palm that she’s been keeping till last. It was on the balcony rail, she says. It’s a hair. It’s short, coarse, and reddish, with a bit of mud on it, and it doesn’t smell of anybody at court.\n\nShe has gone quite quiet. “It took the eight, and it left me my ruby combs. They were right next to them. It walked over the combs.” She turns the hair about in the light. “It came up three storeys of wet wall,” says Mei Ying slowly, “and it took only what it needed. One at a time. So it had only got one mouth to carry with.” She looks at you. “That’s not a thief, darling,” she says. “That’s somebody making *trips*.”`,
        ],
        ask: "From the kitchen yard, a long way down, you can hear the dog with the bow on, telling the night what he can smell. “Fox,” he’s saying. “Fox. Fox.” Mei Ying’s ears have come up through her hair.",
        answers: [
          { label: "“Then let’s follow her home.”", tone: "righteous", reply: `“Her,” says Mei Ying. “Yes. It would be.” She picks up the one slipper, looks at it, and drops it out of the window. Then she’s tying her skirts up round her knees with a curtain cord. She’s got a great deal of leg and no shoes. There’s not a countess left in her anywhere.\n\n“No fires,” she says. “No talking. And stay downwind of me, sweet, you smell of ink.” She’s half over the sill already. “I haven’t done this since I was SMALL,” says Mei Ying, and she’s gone.` },
          { label: "“You’re impressed.”", tone: "demon", reply: `“I’m LIVID.” She walks to the window. She walks back. “Three storeys. In the *wet*. With me sitting there.” She’s chewing on a nail. “And she waited for the sneeze. She’ll have been lying along that gutter for an hour, waiting for me to sneeze.”\n\nShe takes the last tail off its hook and rolls it up in her sleeve. “I should like to shake her hand,” says Mei Ying. “And then I’m going to have my property back, and be extremely rude.”` },
          { label: "“Leave the last one out for her.”", tone: "neutral", reply: `“As BAIT?” You hadn’t meant it so. She sees that. She looks at the one tail, on its row of empty hooks. “It’d be cold, that’s all I can think of,” she says, grudgingly. “If you wanted eight of them. You’d have to be so cold.”\n\nShe hangs it out on the line. She sits down on the floor under the sill where she can’t be seen, and pulls you down next to her, and puts one finger to your lips and forgets to take it away again. You’re there until past three. And there’s no sound, you’d swear to it; but she’s suddenly smiling in the dark.` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_lotus", effort: 1, use: "to wash the ink off you" },
        { kind: "scroll", key: "huntersMark", qty: 2, use: "in case she’s cleverer than us" },
        { kind: "dish", key: "roast_game", qty: 3, use: "manners. One doesn’t call empty-handed" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "meiying_u2a",
          line: `There. And there. She’s put her back feet in her front feet’s marks, look. My mother used to walk behind me with a switch until I’d got that. *She’s on her hands and knees in the wet in three hundred taels’ worth of silk.* That one’s a deliberate mistake. That’s for the dog.`,
          replies: [
            { say: "Which way, then?", back: `She wants us to think it’s the bridge. So it’s the ditch. *She sighs right down to her toes.* It’s ALWAYS the ditch. There’s going to be burrs in it, darling. I can hear them.` },
            { say: "You’re enjoying yourself.", back: `I am not. I’m wet, I’m filthy, I’ve something down my back. *She has just gone over a wall without appearing to touch it.* Come ON!` },
          ],
        },
        {
          id: "meiying_u2b",
          line: `I ought to tell you, she won’t be anybody. She’ll not be one of mine. She’ll be a fox, you understand? The ordinary kind. Eats beetles. *She’s not looking round.* They don’t care for me, as a rule. I go by all lit up, and they look at me as if I’d come about the rent.`,
          replies: [
            { say: "Do they know what you are?", back: `They know there’s only one of me in there. I can fool a god, sweet. You can’t fool somebody who goes by *smell*. She’ll take one sniff, and that’s nine hundred years gone down the drain.` },
            { say: "Does that bother you?", back: `Me? No! I’m a court beauty. I’ve been painted. *She pulls a burr off her knee and looks at it.* I brushed my hair before we came out. I don’t know why. It’s two in the morning.` },
            { say: "I’ll hold your hand.", back: `What for? *She’s taken it, though. She’s got mud between all her fingers.* If she’s rude to me, you’re to say I’m very well thought of.` },
          ],
        },
      ],
      make: {
        kind: "forage",
        title: "Down on your hands and knees",
        start: `Now. Shut your eyes and use your silly human nose. It’s rust, and wet dog, and a bit of my good russet dye. Down here, by me. Lower, darling.`,
        mid: [`That’s badger. We don’t speak to badger.`, `Warm! She’s been here since midnight.`, `Dye. On the bark. Oh, she’s had to squeeze.`, `If you put your hand on that I shall leave you.`],
        splendid: `*Her fingers close on your wrist.* There. Under the big root. We came up on her like smoke, the two of us. Oh, I could get used to you with twigs in.`,
        fair: `We’ve been round this tree three times, and I believe she’s been watching us do it. But there it is. Under the root. Hush.`,
        poor: `She heard us at the ditch. She heard us at the wall. She heard you at the SECOND ditch, sweet one, the whole valley did. Well, she’s had time to tidy up. Look, there.`,
      },
      close: {
        place: PINES,
        pages: [
          `It’s a hole under a root, no wider than a hat. There are chicken feathers round it, and one of your best napkins. In the mouth of it, with her head down and her ears flat, there’s a vixen. She’s small and thin and the colour of mud. She’s got a torn ear. She’s plucked her own belly nearly bare, as they do. She doesn’t look at you at all. She looks at Mei Ying.\n\nMei Ying has all her smoke on. She’s got the gold eyes, the violet fire, and nine tails up behind her like the end of the world. She’s begun a speech; it opens with “Madam”.\n\nThe vixen leans forward, and sniffs, once. Then she sneezes, turns her back, and goes in.`,
          `“Well!” says Mei Ying.\n\nShe gets down on her stomach. She does it in stages, saying what she thinks of it. She puts her arm in the hole up to the shoulder, and then her face; and then she doesn’t say anything more. Presently she moves over by about six inches, and you lie down in the mud next to her and look.\n\nThey’re all in there. There are seven good russet tails, laid round and round and tucked in at the ends, like a nest made by somebody who’d been saving up for it. In the middle of them are five kits. They’re very new, and it’s far too late in the year for them. They’re blind yet. They’re about as big as shoes. One’s got a buckle-hook between its paws, and is asleep on it.`,
          `“She’s had them at the wrong time,” whispers Mei Ying. “Silly girl. It’s going to freeze. She knows it’s going to freeze. She’ll have looked for something warm all over the hill, and there wasn’t anything, and she’d no more fur to pull, and she looked up.” All the smoke has gone out. You don’t know when. There’s a scar on a wet cheek, and a leaf in her hair.\n\nThe kit without a hook has woken up. It’s blundering about. It falls out over the edge of the tails, and swims towards the two of you on its belly, shouting, and finds the end of something russet that has crept in at the hole; and it climbs up into it, turns round twice, and is quiet. That one’s real. Mei Ying’s stopped breathing.\n\nThe vixen lifts her head. The two of them look at each other for some time.`,
        ],
        ask: "The eighth tail’s still in Mei Ying’s sleeve. She’s got it halfway out. “I’d only just got them,” she says. “I only had the *one night*.”",
        answers: [
          { label: "“We’ll make you more.”", tone: "neutral", reply: `“You can’t. It wouldn’t be... Oh, take it, take it, you dreadful woman.” She has pushed the eighth in at the hole. The vixen smells it. She takes it in her teeth without the least gratitude, pulls it in under the smallest one, and treads it flat.\n\nIt’s a good hour before Mei Ying gets her own back. She won’t have it moved. She lies there in the mud on her elbows, going blue, and hisses at you every time you shift. “It’s dreaming,” she mouths. When the kit does fall off at last, she carries the tail home over her arm, and won’t have it brushed.` },
          { label: "“You could still laugh. With me there.”", tone: "righteous", reply: `“Every time? You’d follow me about to dinners?” She’s laughing now, only with her breath. She looks down into the hole. “I’ve been to four hundred years of parties in eight tails that weren’t there,” she says. “And that baggage has gone and got them all for *use*.”\n\nShe hands the last one in. She does it as she might give up a seat. The vixen takes it, and, as there’s a hand handy, washes that as well: two licks, rough as a file, across the knuckles. Mei Ying holds the hand away from her all the way home, and will not let you see her face.` },
          { label: "“She’s a better thief than you.”", tone: "demon", reply: `“She IS.” It comes out with a sort of sob, and she claps a hand over it. “She’s better! She took the lot, in the rain, with FIVE of them at home, and I’ve only ever done it for the look on people’s faces.”\n\nShe slides the eighth in through the hole. Then, after thinking, she takes off her earring. It’s Ye Mo’s, and it’s worth a town. She sets it down on the napkin by the door. “Professional courtesy,” says Mei Ying. In the morning it’s back on her own balcony rail. There’s a tooth-mark in it. The vixen had tried to eat it, and found it no good.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Front Row",
      open: {
        pages: [
          `She isn’t fond of them. She wants you to be quite clear about that. She only happens to be walking down through the pines at dusk each day, and if there’s a roast duck in her sleeve, that’s nobody’s affair. She has named them, purely so as to be able to complain. There’s Pearl, and Garnet, Jet, and Drop. The one who fell out is called Hook.\n\n“They’ve opened their eyes,” she tells you. “All ten. Hook looked straight at me, darling, first thing ever, no paint on, half past five in the morning. And it *yawned*.” She’s sitting on your window seat. She’s been trying to be offended about that for two days.`,
          { by: "2c", say: [
            `“And the mother?” “We don’t speak. She takes the duck.” But there’s fur on Mei Ying’s good violet, down one side, the whole length of it. She’s been lying down. When you brush at it she catches your hand, and says, “Leave that,” and turns pink.`,
            `“And the mother?” “We don’t speak. She takes the duck.” But Mei Ying’s looking at her own knuckles as she says it. “She does behind their ears,” she says. “Every night. All five, whether they like it or not. She did mine, when I bent down. I’d *earrings* in.”`,
            `“And the mother?” “We don’t speak. We’ve an understanding.” She counts on her fingers. “She’s had the duck, a cushion, a prawn, and one of Elder Fang’s shoes. I’ve had a dead vole. It was on my pillow. It was a very *good* vole, darling, she’d chosen it.”`,
          ] },
          `Then she gets to what she came about. There are two things. The first is that her knee aches, and the dog’s being quiet, and there’s going to be rain, a great deal of it; and that earth’s dug by a fool, right in the way of the water. It’ll want a drain. She’s going to need you, and a spade, and nobody’s ever to know.\n\nThe second one comes after a bit. “You’ve asked the old man here,” she says to the window. “With the donkey. For the feast, on the lake stage. With the whole court there.” You had. It was to be a surprise. “It’s a lovely thought, sweet one. I’ll wear my best. I’ll sit at the back.” She does the tinkly laugh, like a spoon on a glass. “I’ll think about tax.”`,
        ],
        ask: "She’s swinging one foot. It’s a very good performance. You’ve heard the other one, though.",
        answers: [
          { label: "“I’ve kept you a place in the front.”", tone: "neutral", reply: `“That’s cruel,” says Mei Ying pleasantly. The foot has stopped. “With all of them looking? They’ve been so frightened of me, darling, for so long. It’s taken me ages.” She slides down from the window seat, and straightens your collar for you. It was straight.\n\n“Leave it empty,” she tells the collar. “I’ll look at it from the back. I’ll pretend that I’m in it.” Then she picks up the spade that you’d thought was hidden behind the door.` },
          { label: "“Let them go out. What would happen?”", tone: "righteous", reply: `“They’d count,” she says. She answers so quickly that you see it’s the only thing she’s thought about since Tuesday. “They’d get to one. And there’s always somebody who says, ‘Oh. What happened to the others?’ In a kind voice.” She looks round for her shawl. “I can stand anything but the kind voice.”\n\nShe holds the door for you, and hands you a spade. “I’d kill them,” says Mei Ying, “and I’d never be asked anywhere again. Mind the paintwork.”` },
          { label: "“I’ll wear a sack. They’ll look at me.”", tone: "demon", reply: `“You’d never.” You tell her that you’ve been working on your elbows. She stares at you, and you see her see it, the throne, the hat, the entire river council; and it gets as far as her nose before she catches it. *Pop.* One down.\n\n“Don’t,” says Mei Ying. “Don’t, you mustn’t, I’ve to hold these until Friday.” She fans herself with your correspondence. “You would, too,” she says presently, in a different voice. “You’d do it. You ridiculous man. Where’s that spade?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 1, use: "a floor. That one’s damp" },
        { kind: "resource", key: "ember_thistle", effort: 2, use: "a warm stone that won’t smoke" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "she’s tired of duck, it seems" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "meiying_u3a",
          line: `Hu Lian came down with me. She’d a kit in each sleeve before I’d finished telling her not to. She said, “Elder Aunt, were we like this?” I said certainly not, we were much cleaner. *She’s cutting thistles as if they’d insulted her.* We weren’t. There was a baby one who used to sleep in the porridge.`,
          replies: [
            { say: "What was its name?", back: `Bun. *It’s out before she has thought.* ...Goodness. I haven’t said that since... *She sucks a scratch on her thumb.* Bun! Always stuck to something. You’d pick up a chair, and there’d be Bun.` },
            { say: "Did you tell Hu Lian so?", back: `I’m telling YOU. I’m working up to it. *She puts a thistle in the basket, very gently, for a thistle.* She laughs like us, you know. I heard her, in there with them. I thought it was me.` },
          ],
        },
        {
          id: "meiying_u3b",
          line: `The dog came. The one with the bow. He stood at the edge of the trees and said, “Fox.” And she came out, that scrap of a thing, with nothing on her but ribs, and she looked at him. And he said, “...Fox, ma’am,” and went home.`,
          replies: [
            { say: "She’d have fought him.", back: `She’d have DIED, darling, he’s the size of a calf. It didn’t seem to have come up. *She works in silence for a little.* I was a long way off, when mine... I was at a party. That’s all. Hand me that knife.` },
            { say: "What did you do?", back: `I? I was behind her. All lit up, nine tails, teeth to HERE. *She inspects her nails.* I’d like to believe it was her he saw. I had to give the poor beast a sausage afterwards.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "A drain, and a doorstep",
        start: `You dig, and I’ll be the lookout. Oh, very WELL, give me the other one. If a duke comes by we’re burying somebody.`,
        mid: [`Round the root, not through it. That’s her ceiling.`, `Something’s chewing my hem. Don’t look. It’s Jet.`, `A doorstep. She ought to have a doorstep.`, `I’ve got a blister! Look! It’s a real one!`],
        splendid: `*She stands back with her hair in a duster, black to the elbows.* It’s the best house on the hill. I’d take it myself, if I could get my earrings through the door.`,
        fair: `Water runs downhill, I’m told. If it’s been told as well, we’ll do nicely. Get in the bushes, sweet, she’s coming to look at it.`,
        poor: `It’s a sort of a pond. Well, it’s a pond that’s NEAR the house, and not IN it. She’s walked all round it, and she’s given me such a look.`,
      },
      close: {
        place: FEAST,
        pages: [
          `On the night of the feast it’s raining as if somebody had tipped up the lake. They’ve got awnings over the stage, and eight hundred lamps. All the court’s there: the river elders, the maidens of four realms, Elder Fang in a new wig. In the front row there’s an empty place next to yours. Mei Ying’s in the very last, in black and pearls, beside the door, perfectly lovely, with nine tails up behind her as steady as a candelabrum.\n\nThe old man comes on in his sack. He looks for somewhere to hang his hat. You hear the tinkly laugh from the back, right on time, and all through the donkey’s first scene you hear it, *ting*, *ting*, and you’d like to get up and break something.\n\nThat’s when there’s a stir by the door.`,
          `She’s wet through. She’s come up from the pines through the thick of it, over the wall and by eleven guards; a tree’s down, and there’s a beck running where the hole was. She stands dripping on the marble, no bigger than a cat, with something in her mouth. She looks the whole court over, and nothing there interests her. She walks along the last row and drops Hook into Mei Ying’s lap.\n\nShe makes five trips. Nobody breathes. By the time it’s Drop there isn’t any lap left. The vixen gets up on the next chair, which is Elder Fang’s; she takes hold of the nearest warm thing and tugs, and it comes away; and she turns it round three times, and puts Drop in it.\n\nElder Fang puts his hand up to his head. From the stage, in perfect silence, the donkey takes off his hat to him.`,
          { by: "1c", say: [
            `You hear it go in the wrong way. You hear the whoop. A goose falls down the stairs in front of the assembled realms; it falls down the whole flight, honking; and behind her chair, one after another, eight tails go out like candles. And nobody’s counting. They can’t. The river council is on the floor. Ye Mo, two rows down, has got her face in her hands and her shoulders are heaving. And the one that’s left has come round, russet, ragged at the end, and tucked itself in over five wet kits, and there it stays.`,
            `You hear it go in the wrong way, and you’d have known it anywhere. It’s out, the whoop and the honk and all of it, right through the awnings; and behind her chair, one after another, eight tails go out like candles. And nobody’s counting. They can’t. The river council is on the floor. Ye Mo, two rows down, has got her face in her hands and her shoulders are heaving. And the one that’s left has come round, russet, ragged at the end, and tucked itself in over five wet kits, and there it stays.`,
            `The whoop goes up through the awnings like a rocket, and turns over, and comes down through her nose. Behind her chair, one after another, eight tails go out like candles. And nobody’s counting. They can’t. The river council is on the floor. Ye Mo, two rows down, has got her face in her hands and her shoulders are heaving. And the one that’s left has come round, russet, ragged at the end, and tucked itself in over five wet kits, and there it stays.`,
          ] },
          `It’s long past midnight. The lamps are out, and it’s still raining. She’s on the floor of her own room, with her back against the bed and her paint gone. The vixen’s asleep underneath it, on a wig and eight old tails. She’d gone back down for those as well, one at a time, and by the third trip the guards were holding the doors for her.\n\nThe kits are dry. You did it with a guest towel. Neither of you has said much. Every so often Mei Ying looks round behind her, at the one tail on the boards, and then at the door, as if somebody might still be coming.`,
        ],
        ask: "“Nobody said it,” she says. “The thing in the kind voice. I kept waiting.”",
        answers: [
          { label: "“What did they say?”", tone: "neutral", reply: `“Elder Fang said that I was to keep the wig.” She’s hoarse as a crow. “Your secretary asked if they’d all had supper. And the old man came round in his sack, and he took hold of my hand, and he said, ‘It was *you*. At the Ferry.’ He said he’s been trying to get that laugh back ever since. He’s changed the hat for it.”\n\nHook’s going up her sleeve. She lets it. “I’ve been such a success, darling, in my time,” says Mei Ying. “I’ve been *sensational*. Nobody ever came round to the back before to say they’d missed me.” She puts her head down on your shoulder, and after a while she starts to snort again, very quietly. “He looked for it,” she says. “With a *spoon*.”` },
          { label: "Count it. “One. That’s right.”", tone: "righteous", reply: `You put your hand out flat on the floor near the end of it, and don’t touch. You count aloud. It doesn’t take long.\n\nShe looks at you. She’s got a smear of mud from her ear to her chin, and no face on whatever but her own. “You’ve missed one, then,” she says, and it’s not at all steady. “There’s Hook’s.” So you count Hook’s. You do Pearl’s and Garnet’s and Jet’s and Drop’s. There’s one more, sticking out from under the bed, and it twitches. “Seven,” says Mei Ying. She thinks it over. “I’ve had worse years.” And the russet one gets up, comes across the floorboards, and lies down over your hand.` },
          { label: "“You’re a disgrace. Do it again.”", tone: "demon", reply: `“I can’t. I’ve broken a rib.” But you do the elbows, and it’s no good, she’s off. It’s shocking at close quarters. She has to hold on to your ears. The vixen puts her nose out from under the valance, gives the pair of you a look that’s full of rent, and goes in again.\n\n“Oh, stop,” begs Mei Ying, “oh, darling, stop, they’re asleep,” and it’s gone very quiet, and she’s still got hold of your ears. Her nose is an inch from yours. She has a crooked tooth. She’s nobody at all but herself, and she looks as if somebody had just taken a heavy tray out of her hands. “They all saw,” she says, wondering. “And look. It’s only *raining*.”` },
        ],
      },
    },
  ],
  thing: {
    name: "Eight Respectable Tails",
    glyph: "狐",
    look: [
      `A belt with a dragon-scale buckle and eight hooks. It hangs on the back of her door, and there’s nothing on it.`,
      `The tails are under her bed, sewn wolf dyed a good russet, laid round and round and tucked in at the ends. They’ve been slept on until you couldn’t tell them from the real thing.`,
      { by: "2c", say: [`One of them still smells of mud and pines, and she won’t have it washed.`, `The vixen does behind everybody’s ears at bedtime. There are no exceptions made for rank.`, `Now and then there’s a vole on the pillow. She sends a note.`] },
      { by: "3c", say: [`There’s a wig among them. It’s the favourite.`, `If you count them all, with the real ones, it comes to fifteen. She likes you to count them.`, `When it’s late, and something’s funny, you can hear it as far as the kitchens. The dog no longer remarks on it.`] },
    ],
    lifts: ["foraging"],
    art: "A cosy dark-red bedchamber floor at night in the rain: under the valance of a great carved bed, a nest of plush russet fox tails laid in a ring with an old man’s grey topknot wig in the middle of it, five tiny fox kits asleep in it and a small thin muddy vixen with a torn ear curled round them; an empty belt with a dragon-scale buckle and eight brass hooks hanging on the door behind; one black pearl earring with a tooth-mark lying on the floorboards.",
  },
  ends: [
    `Mei Ying of the nine tails was seen by the whole court to have one, and to be laughing so hard that nobody could count it. The old man with the donkey came round to tell her that he had missed her.`,
    `Mei Ying of the nine tails was seen by the whole court to have one. The Sovereign counted it for her afterwards, on the floor, with five kits and a vixen, and made it seven.`,
    `Mei Ying of the nine tails laughed until eight of them went out, in front of the river council, a donkey and a bald elder. The Sovereign told her that she was a disgrace, and asked for it again.`,
  ],
  later: [
    { who: "meiying", talk: { id: "meiying_ul_hook", line: `Hook’s learned to do a face. It’s mine, darling. The haughty one. It looks down its nose at the milk. I laughed so much that I lost all eight before breakfast, and I thought, well, I can’t be bothered. So I came out in the one.`, replies: [{ say: "It’s a very good one.", back: `It’s ragged, it’s got no manners, and it’s been in the jam. *It has come round under the table, and laid itself across your feet.* I’m told that it’s well thought of.` }, { say: "Did anybody remark on it?", back: `A page did. He’s about nine. He said, “Is that one yours to keep?” *She looks into her cup.* I said yes. I’ve been going about all day saying it.` }] } },
    { who: "meiying", talk: { id: "meiying_ul_gone", line: `They’ve gone, sweet one. The five of them, and her. It was the first warm night. She walked out over my slippers and didn’t look round. That’s how it’s DONE, you know. It’s thought very vulgar to look round.`, replies: [{ say: "Did you look?", back: `Out of the window. For an hour. *She’s arranging her sleeves a good deal.* There was a vole on the sill this morning. So that’s where we stand. I’ve left the window on the latch.` }, { say: "They’ll be back when it’s cold.", back: `That’s what Shu Yao said. She’s put a lamp down there by the doorstep. A small one. *She sniffs.* I’ve not taken the tails up. It’d only make work.` }] } },
    { who: "yemo", talk: { id: "yemo_ul_honk", line: `I have known that fox for four hundred years, darling. I’ve had her laugh set to music. And on Friday she made a noise like a barge horn, with a wig on the next chair. I do believe I’d never met her.`, replies: [{ say: "You were laughing as well.", back: `I had something in my eye. Both eyes. *She taps one black nail on the rim of her cup.* I ruined a veil. It has been noted. If you should ever tell Ling Xiao, I’ll have you stuffed.` }, { say: "What did you say to her?", back: `I told her that it was hideous. She said, “Yes.” She’s never agreed with me before. *A pause.* I’ve engaged the man with the donkey for a month. One ought to hear that sort of thing properly.` }] } },
  ],
};
