// Tie Shan's undertaking: a chair. Kept from his own files: the four chairs he has killed, his father's two knocks, the Redcinder families
// he carried out of the ash, Granny Pei who bites, Widow Lu's pickles, Dugu Xue on his foot, and Peng of Grey Ford, fourteen, who could cook.
import type { Undertaking } from "./types";

const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const YARD = { art: "halls/martial_arena_3", name: "The Gate Yard" };
const NIGHT = { art: "halls/grand_gate_4", name: "The Mountain Gate, Second Watch" };
const TERRACE = { art: "halls/herb_terrace_3", name: "The Redcinder Terrace" };

export const UNDERTAKING_TIESHAN: Undertaking = {
  id: "tieshan",
  with: ["duguxue"],
  title: "Seven Cups Sitting Down",
  hook: "Tie Shan has to sit in a chair. He’d sooner hold a pass",
  place: GATE,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Fifth Chair",
      open: {
        pages: [
          `There are two knocks, and then nobody comes in. When you open the door Tie Shan’s standing outside it with his helmet under his arm and a flower behind his ear. He has clearly forgotten the flower.\n\n“Mai’s getting married,” he says.\n\nYou say that’s wonderful. He nods. He goes on standing there. He fills the doorway as a cork does a bottle, and you can see that there’s more, and that it’s coming up from a long way down.\n\n“She asked me,” says Tie Shan. “To be the father.”`,
          `It takes most of a pot of tea. Mai was two when Redcinder burned. He brought her out of it in his shield, with a goat. She’s twenty-two now; she keeps the terrace accounts, and she’s found herself a man who mends kettles. He’s called Tian. He’s so thin that Tie Shan’s frightened of him.\n\nHer own father’s under the ash. And at a Redcinder wedding there’s a chair by the door, and the father sits in it. The bride pours him seven cups of tea. He drinks them slowly. If he gets up before the seventh, it means he can’t wait to be rid of her, and people remember it at her for the rest of her life.\n\n“Seven cups,” says Tie Shan. “*Sitting*.”`,
          `You’ve known this man for a good while, and you realise that you’re trying to picture him in a chair, and that you can’t. He eats on the floor. He holds council from the floor. He has always said that the floor’s nearer.\n\n“I’ve killed four,” he tells you. “Chairs. First was my mother’s. Second was at an inn. Third was my own fault.” He turns the helmet round. “Fourth was an elder’s. He was in it.” Outside in the yard you can hear nineteen goats doing something they shouldn’t. “It’s in five weeks. There’ll be people. She’ll be in red. If it goes, under me, with the cup in my hand, and her kneeling there...”\n\nHe can’t finish. He’s got a drop of sweat running down beside the flower.`,
        ],
        ask: "He puts something on your desk: a small, neat plank, sanded like silk. “I made a start,” says Tie Shan. “Little brother. I need one that’ll hold.”",
        answers: [
          { label: "“How heavy are you, exactly?”", tone: "neutral", reply: `He looks round, and shuts the door behind him. He bends down until his mouth’s beside your ear, and tells you. You write it down. He looks at the figure, and puts his thumb over it.\n\n“That’s with breakfast,” says Tie Shan.\n\nIt’s a big thumb. You have to ask him to lift it, so that you can add the armour. “No armour,” he says. “I’ve a coat. Mai chose it.” And after a time, very low: “It’s blue.”` },
          { label: "“What happened with the elder?”", tone: "demon", reply: `“Feast. My foot went. I sat.” He thinks it over for anything he’s left out. “He was a small elder.”\n\nThen you see it start. It begins somewhere under the belt, and it goes up through him like a cart over a bridge, and when it gets to the top it’s a single enormous *Ha*, like a door slamming, and your inkwell falls over. “They’d to use a spoon,” says Tie Shan. He wipes his eyes. He looks at the plank again and stops. “Not in front of her,” he says.` },
          { label: "Knock twice on the plank", tone: "righteous", reply: `He watches your knuckles. He listens to it. His father knocked on every stone he ever laid, once for the stone, and once for the man who’d be standing behind it.\n\n“That’s right,” says Tie Shan. “That’s how you’d do it.” He puts out one finger, and moves the plank an inch over towards you on the desk, and goes to the door. He has to turn sideways. “You’ve a good knock,” he says from the passage. The flower’s on your floor. Later on you find you’ve kept it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "starsteel", effort: 2, use: "a rod down every leg" },
        { kind: "resource", key: "thunder_wood", effort: 1, use: "wood that’s been hit already" },
        { kind: "resource", key: "roc_feather", effort: 1, use: "the cushion. Granny Pei insists" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "tieshan_u1a",
          line: `Looked at chairs all morning. In the hall. *He taps along the seam, and listens.* They’ve got ankles. Did you know that? Little thin ones. And people just turn round and drop on to them. Backwards. Without looking.`,
          replies: [
            { say: "It’s called trust.", back: `*He leans on his pick to think about it.* In a chair. *Tap. Tap.* I’d want to meet it first.` },
            { say: "How do you go about it?", back: `I look behind. I look underneath. I take hold of it. Then I tell it I’m coming. *A pause.* By then they’ve usually finished eating.` },
          ],
        },
        {
          id: "tieshan_u1b",
          line: `Tian came to see me. The kettle man. Wanted to ask for her. He’d a speech. He got as far as “Sir”. Then he fell over. *He lifts a boulder out of your way as though it were a cat.* I gave him soup. He said the rest of it to the soup.`,
          replies: [
            { say: "What did you tell him?", back: `Said, she’s not mine to give. Said, she bites her nails when the sums won’t come out. Make her tea then. Don’t talk. *He nods.* He wrote it down. He’ll do.` },
            { say: "Do you like him?", back: `He mended my ladle. I never asked. It was only hung wrong. *He goes along the wall a bit.* He knocks on kettles. To see if they’re sound. I heard him. Once, and then again.` },
            { say: "You frightened him.", back: `I was smiling. *He shows you.* ...Hm. Mai said that. She said, “Not with all of it, Uncle.”` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Legs like gateposts",
        start: `Four legs. Thick. Thicker. *He puts his own forearm beside it.* Like that. No carving. I don’t want to have to be careful of a flower as well.`,
        mid: [`Goat’s got the plans. Leave him. I know them.`, `Good shoulder, that joint. I’d stand next to that.`, `Bit wider. It’s the coat. It’s got tails.`, `*Knock.* Now you. *Knock.*`],
        splendid: `*He pushes down on it with both hands. The flagstones creak, and the chair doesn’t.* Hm. *He takes his hands away and looks at it with great respect.* That’s not a chair. That’s a small fort.`,
        fair: `It’s square. It’s heavy. It’s got a bit of a limp. So’s the sergeant, and he’s never let me down. Good work, little brother.`,
        poor: `It rocks. *He puts a flat stone under one foot, and then a flatter one.* It’s done. All walls start with one bad stone. That’s where you get to know them.`,
      },
      close: {
        place: YARD,
        pages: [
          `The whole gate has turned out to see. There are goats on the wall. Granny Pei’s in front on an upturned bucket, with her two teeth and her stick; there are Redcinder children on every barrel; and Dugu Xue has come down from the Arena on purpose, to shout. The chair stands in the middle of the yard. It’s black and square, it’s as wide as a cart, and it has a fat silk cushion on it with a goat embroidered by somebody aged six.\n\nTie Shan walks round it once. He looks underneath. You see his lips move. He turns his back to it, and takes hold of the arms, and goes down.`,
          `There isn’t a sound. There’s not a tick or a creak. He’s down. He is sitting in a chair, in the open air, with a cup in his hand that somebody’s run and given him; and the whole yard goes up like a box of rockets. The children are screaming. A goat falls off the wall. “IT HELD!” roars Dugu Xue. “HA! Uncle Shan! Look at you! You look like a KING!” She flings herself on the ground and sits on his foot, which is where she always sits.\n\nHe’s smiling, with nearly all of it. You’re clapping as well. It’s a moment or two before you notice his hands.`,
          `The knuckles are white. So’s the ring round his mouth. There’s sweat coming out along his hair, on a cool morning, and his knees are shaking inside the big boots, very finely, like a bridge with a column going over.\n\nDugu Xue has stopped shouting. She’s only got one use for a body, which is knowing where the weight is. She looks at his foot, and then up along his leg. She takes the paper off somebody’s bun. Then, without a word to anyone, she reaches round and slides it in between Tie Shan and the cushion, and slides it out again on the other side.\n\nIt hasn’t caught on anything. He isn’t touching it. He’s an inch off.`,
        ],
        ask: "She holds up the bit of paper so only you and he can see. Tie Shan looks at you over the cup. It’s a look that says, *please*.",
        answers: [
          { label: "“Yard’s dismissed! There’s cake in the kitchen!”", tone: "demon", reply: `There isn’t any cake. That will have to be dealt with. But the yard’s empty in the time it takes to say it, and Granny Pei’s in front.\n\nHe gets up. It’s dreadful to see how easily he does it: he’s been standing the whole time. He holds on to the back of the chair and breathes. “How long can you do that for?” asks Dugu Xue, quite quietly. He thinks. “Longest was a banquet,” says Tie Shan. “Four hours.” She looks at you. “It was a good banquet,” he says.` },
          { label: "Stand close behind the chair till it’s over", tone: "righteous", reply: `You go round behind and put your hands on the back of it, as anybody might. You can feel him through the wood: the heat, and the shaking. He gets through one cup. He gets through the cheering. When Granny Pei has bitten the arm of the chair, and pronounced it sound, and they’ve all gone in, he gets up as lightly as a man getting off a horse.\n\n“It’s a good chair,” he says. He’s got his palm on it. “It’s not the chair.” Dugu Xue is still on the ground, with the paper in her hand. “What about the elder’s?” she says. “I fell,” says Tie Shan. “That one, I fell.”` },
          { label: "Take the paper from her, and fold it up", tone: "neutral", reply: `You put it in your sleeve. Dugu Xue opens her mouth. She looks at your sleeve, and at him, and for the first time that you can remember she shuts it again. She gives his boot a slap and gets up and goes off to be loud at some goats.\n\nHe finds you afterwards. “All of them?” you ask. “The inn? Your mother’s?” He nods. “They went because I got up. Too quick. You put your hand on the arm, and you push.” He shows you, on the air, and it’s like watching a tree come out of the ground. “I heard something,” says Tie Shan. “I always hear something.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Eleven Breaths",
      open: {
        place: YARD,
        pages: [
          `He’s been practising. He does it at night, when there’s nobody about but the sergeant, who’s a goat. He has a system. He sits, and counts, and Granny Pei stands by with a kettle lid and shouts when she can see daylight.\n\n“Eleven breaths,” he says. “That’s the best.” He says it like a man giving you the news from a front. “Then I’m up. I don’t do it. It’s done. I’m over by the gate, and I’ve got my shield.”\n\n“And what’s at the gate?”\n\n“Nothing,” says Tie Shan. “There’s a moth sometimes.”`,
          `He can sit on the ground. He can sit on a sack. You’ve seen him go to sleep on a wall in a snowstorm. You ask him what the difference is, and he gives it his full attention, while the sergeant eats part of the kettle’s handle.\n\n“Ground, I’m on guard,” he says at last. “I’m only low. I’ve got my back to something.” He looks at the chair. It’s standing in the moonlight, with its cushion. “That says you’ve finished. That says somebody else has got it.” He scratches his jaw. “I don’t know how they do it, little brother. They come in, and they sit, and they lean *back*. Who do they think is at the door?”`,
          `So he wants it altered. He’s thought it out. It wants a proper back to it, high, with some weight in it, so there’d be a wall behind him. It wants a real sheepskin, or the next thing to it, since the cushion slides. And something hot for whoever’s on the gate, as he’d sit easier if he knew that they’d eaten.\n\n“It might be the chair,” says Tie Shan. He doesn’t look at you when he says it. He’s a truthful man, and he’s having a hard time. “It might only be the back.”`,
        ],
        ask: "The kettle lid clangs. He’s halfway to the gate before he knows it. He stops there with his hand on the bar, and his neck slowly goes red.",
        answers: [
          { label: "“We’ll build the back. And then we’ll see.”", tone: "righteous", reply: `“Then we’ll see,” he agrees. He’s so relieved that he pats the gate. He comes back over the yard, and stands beside the chair, the two of them side by side in the moonlight, much of a size.\n\n“You didn’t say it’s not the back,” says Tie Shan.\n\n“No.”\n\n“Hm.” He puts his shield round your shoulders, because it’s got cold. It weighs about what you do. “Good,” he says.` },
          { label: "“I’ll go and stand at the gate. You sit.”", tone: "neutral", reply: `You take the bar in your own hand and send him back. He sits. You can hear Granny Pei counting under her breath, and she gets as far as fourteen before there’s a clang.\n\n“Fourteen,” he says from halfway over. He’s looking at you with an expression you can’t quite read. “I heard something. It was you. You sniffed.” He thinks about it. “It was better,” says Tie Shan. “It was three better. Don’t sniff.”` },
          { label: "“Bet you a goat you can’t reach twenty.”", tone: "demon", reply: `“Which goat?” says Tie Shan immediately.\n\nHe gets to nineteen. The veins are standing out on his forehead. He’d have done it, he tells you, he was nearly there, but the sergeant had looked at him. He pays up on the spot. So now you’ve a goat. She eats the end of your sash on the way home, and in the morning she’s back at the gate with the others, chewing silk. Nobody mentions it, but there’s a mark on the wall next to the bar that says *19*.` },
        ],
      },
      needs: [
        { kind: "resource", key: "galena", effort: 2, use: "weight in the back, like a wall" },
        { kind: "resource", key: "yak_wool", effort: 1, use: "so the cushion stays put" },
        { kind: "dish", key: "frostplum_stew", qty: 3, use: "for whoever’s got the gate" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "tieshan_u2a",
          line: `Widow Lu’s sat in the second place. At the wedding. Next to the chair. It’s how it fell out. *He’s been combing the same yak for some time.* So if I’m up, I’ve my back to her. And if I’m down, I’m *next* to her. For seven cups.`,
          replies: [
            { say: "What’ll you say to her?", back: `Thought of something. *He tells it to the yak first, to see.* “Good pickles.” *The yak goes on chewing.* Then there’d be six cups left.` },
            { say: "She might like the quiet.", back: `Hm. She said that once. She said, “You’re restful.” *He stops combing.* I was holding up her roof at the time.` },
          ],
        },
        {
          id: "tieshan_u2b",
          line: `My father never sat. He’d eat standing up against his own wall. My mother used to say, “It’ll still be there, Shan the Elder.” *Knock, on a horn.* It wasn’t, one time. He’d gone in for his dinner. Only a bit of coping. It missed the cat.`,
          replies: [
            { say: "Did he sit after that?", back: `Not that I saw. He sat when he was sixty and his hands had gone. He’d look at the wall out of the window. All day. He’d say, “Go and knock on it for me, son.”` },
            { say: "One bit of coping in a lifetime.", back: `*He turns that over, and over again.* Four sisters and me. All of us fed. He put up half of that town. And I only ever think of the cat.` },
            { say: "You could sit for him.", back: `*He stands there a while with his arms full of wool.* He’d hate it. *Slowly it starts, down in his boots.* He’d stand there behind it with his dinner. He’d say, “That leg’s out.”` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Sitting",
        start: `Back’s on. It’s like leaning on a hill. *He lowers himself. He’s got hold of your sleeve.* You do it as well. On that box. Breathe, and I’ll go when you go.`,
        mid: [`In. *A very long pause.* Out.`, `That was a shutter. It’s only a shutter.`, `You’re not looking at the gate. How are you not looking?`, `There’s a goat on my coat. It’s all right. It’s warm.`],
        splendid: `Thirty. *He’s whispering it.* I got thirty, and I wasn’t counting for some of them. I was looking at that star. It’s got a small one next to it. Did you know that?`,
        fair: `Twenty-two. *He wipes his face on the goat.* It’s like carrying something down a stair, and you can’t see your feet. Again tomorrow.`,
        poor: `Eleven. *He looks at his hands.* Eleven’s eleven. My sister took nine months to teach me a fishbone plait. She hit me with the brush. We’ll go on.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `It’s the second watch, eight days before the wedding, and he wants to try it with a bowl. That’s harder, with your hands full. Someone has made dumplings for the night guard, and you bring him three in a dish. You sit on your box. He goes down. He leans, a little, on the big lead back. He breathes.\n\nHe lifts the first one up, and he smells it, and his face goes quite empty.\n\nIt’s only turnip. There’s rather too much pepper in it. You see that he isn’t in the yard any more at all.`,
          `Something bangs. It’s a bucket, that’s all, up on the wall. He doesn’t push off from the chair this time. He just isn’t in it. The dish is still turning in the air. He’s across forty feet of yard in his socks; he’s hit the Mountain Gate with his shoulder like a ram; and he’s got his feet braced and his head down, and his arms spread out against it. The bars groan. There’s nobody on the other side.\n\nHe’s saying something to it. You have to go right up to him to hear it. “I’ve got it,” he’s saying. “I’ve got it. I’m here now. I’ve got it.”`,
          `It takes a time to get him to come away. He sits down on the ground, with his back against the bar. He looks at his socks.\n\n“Peng,” he says. “I’ve told you Peng. Seventy-first day. I’d been stood in that gap since the day before. He comes up with a dish. Fourteen. Ears like that.” He shows you. “There was a box. He says, ‘You sit down, sir. I’ve got it.’ And he took hold of the edge of my shield.” Tie Shan is quiet for so long that a goat comes to see. “I was tired,” he says. “I sat. They were good. I’d had two of them, and I’d started on the third.”`,
        ],
        ask: "He doesn’t tell you the rest of it. He has picked one of the dumplings up off the stones, and he’s brushing the grit from it with his thumb.",
        answers: [
          { label: "Eat one with him, on the ground", tone: "righteous", reply: `You pick another up, blow on it, and eat it. It’s gritty and cold, and there’s far too much pepper. He watches you. Then he eats his. He chews it carefully for a long time, like somebody listening to a thing right through to the end.\n\n“That’s the third one,” says Tie Shan. “I never knew what I’d done with it.” He wipes his fingers one at a time. “He used to ask,” he says. “‘Is it the pepper, sir?’ He’d want to know. I’d say, no, lad. It’s fine.” He looks at the gate. “It was the pepper.”` },
          { label: "“You don’t have to do it. Mai would understand.”", tone: "neutral", reply: `“She would.” He nods for a while. “She’d say, ‘Stand, Uncle.’ She’d be nice about it. She’d pour, and I’d stand.” He’s still got the dumpling. “She’s two,” he says. “She’s in my shield, with a goat. She’s not crying. She looks up, and she says, ‘Down?’ I said, not yet.” He rubs his face hard with both hands.\n\n“Twenty years,” says Tie Shan. “I never told her yet.” He gets up. It takes a good while, this time. He goes across the yard and he picks up the chair, which is twice your weight, and dusts it.` },
          { label: "“Then I’ll have the gate. That whole day. Me.”", tone: "demon", reply: `“You’ve to be a guest.”\n\n“I’ll be a guest at the gate. I’m a good deal harder to kill than a cook.”\n\nHe looks at you. He goes over you slowly, head and shoulders and feet, like a wall he’s been asked to give an opinion on. You keep still for it. At last he puts out his fist, and knocks on your breastbone: once, and then again. It hurts. You’ll have the bruise at the wedding.\n\n“Hm,” says Tie Shan. “You’d have to not sniff.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Father’s Tea",
      open: {
        place: TERRACE,
        pages: [
          `He’s wearing the coat. He’s wearing it to stir a pot, with a sack tied on over it, two days before anyone needs him to. It’s extremely blue. One of the little girls has told him that he looks like the sky with a head on.\n\nThe whole of the Redcinder Terrace smells of ginger. They’re stringing up the awning over the yard: forty yards of red cloth on one tall pole, for the shade, and for the look of it. Tie Shan has knocked on the pole. He’s been back and knocked on it again. “It’s thin,” he says to you, out of the side of his mouth. “I told them. They said it’s a *party*.”`,
          { by: "2c", say: [
            `He’s told Mai. He did it over the washing-up. He told her about the seventy-first day, the box and the third dumpling, and she went on drying the same plate. “And do you know what she said?” He leans in close. “She said, ‘Who else knows how he made them?’ So I showed her. We’re having them.” He nods towards a trestle, where there’s a mountain of turnips, and a girl with ink on her fingers, grating, and a very thin man who’s been let near the pepper. “She’s told him not to be mean with it,” says Tie Shan.`,
            `He’s told Mai. He didn’t mean to. She’d come to measure the doorway, for the chair, and he said, “It was you that said Down.” She asked him what he was talking about. So he told her that as well. “She went off. I thought, well. That’s that.” He stirs. “She came back. She’d been to see where they’d put the chair. And she’d had it shifted, so it faces the yard. So I can see everybody. All of them, all the time.” He tastes the soup, and adds nothing to it. “I’d never thought of that. You could just *look*.”`,
            `He’s told Mai that you’ve got the gate. She came up herself to look at you, with a ledger under her arm. She walked round you in just the way he does. “It’s the *whole* day,” she said. “Uncle says you sniff.” She has you down now under Gate, in ink, between Geese and Ginger. “I said to her it’s only a custom,” says Tie Shan. “I said I’d manage. She said, ‘You always manage, Uncle. I want you to have your tea.’” He stirs. “She’s a hard girl,” he says, with the deepest pride.`,
          ] },
          `He gives the spoon to Widow Lu. She takes it. Their hands are on the same bit of handle for about as long as it takes to blink, and he walks into the table.\n\n“There’s the tea to do yet,” he tells you when he’s been round the well once. “Father’s tea. I’m to choose it. Seven cups off one pot, and each has got to be worth sitting for.” He takes a folded paper from his sleeve. It has been folded and unfolded until it’s come apart into four. It’s a list of what he knows about tea. It says, *hot*. “I drink water,” says Tie Shan. “I drink it standing up. Little brother. What do people *like*?”`,
        ],
        ask: "He has a stub of charcoal ready. It’s a serious matter. Seven cups; what’s the first one for?",
        answers: [
          { label: "“The first’s only to warm your hands.”", tone: "righteous", reply: `*Hands*, he writes. It takes him a line and a half. He looks at his: they’re the size of spades, and there’s a scar on every knuckle, and at the moment they’re stained pink with beetroot.\n\n“I never thought of them as cold,” says Tie Shan. He turns them over. “They are, though.” He puts them round the soup pot, one on either side, and stands there with his eyes shut, finding out. “Hm,” he says. “That’s cup one, is it.” He looks quite interested in what there might be in the second.` },
          { label: "“So sweet that it makes you wince.”", tone: "demon", reply: `“On purpose?” On purpose, you tell him. The bride makes the first one horrible, and the father’s got to say it’s good. You’ve just made that up. He writes it down.\n\nThree days after the wedding Granny Pei will be telling people it’s the oldest custom in Redcinder. “I can do that one,” says Tie Shan, with real confidence. “I’ve eaten Xue’s cooking. I said, ‘Good.’ I kept my face still.” He practises keeping it still. A passing child bursts into tears.` },
          { label: "“Whatever’s hers. Ask her what she drinks.”", tone: "neutral", reply: `“Ginger,” he says at once. “With a bit of peel. She’s had it since she’d a cough, when she was four. She lets it go cold, over the sums, and she drinks it anyway, and she pulls a face.” He stops. He looks down at his bit of charcoal.\n\n“You knew,” you say.\n\n“I knew that one.” He crosses out *hot*. He starts to write *ginger, peel, cold,* and gets the brush-strokes in the wrong order, as he does. Then he goes on. It turns out he’s got seven. He needs the back of the paper.` },
        ],
      },
      needs: [
        { kind: "resource", key: "frost_opal", effort: 2, use: "the father’s gift, for her hair" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "a spare pole. In case" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 3, use: "a high table for forty-one families" },
      ],
      beside: { skill: "cooking", minutes: 20 },
      asides: [
        {
          id: "tieshan_u3a",
          line: `She asked who’s to walk her over the yard. I said, I’m in the chair. She said, that’s the end of it, Uncle, who’s at the start? *He’s chopping ginger in slices you could read through.* So I walk her there. Then I run round the back. And I’m in the chair.`,
          replies: [
            { say: "In that coat?", back: `I’ve timed it. Granny Pei had the lid. *Chop.* It’s nineteen paces, and there’s a goat asleep on the corner. I’ve asked him. He won’t move. So it’s a jump.` },
            { say: "Get somebody to help.", back: `It’s a father’s job. *He chops for a while.* She’s got forty-one of them wanted to do it. They drew straws. They all drew long ones. It turned out she’d cut them.` },
          ],
        },
        {
          id: "tieshan_u3b",
          line: `I dreamt about it. The wedding. I sat down, and it held. I had all seven. And I looked up, and there was nobody there. They’d all gone home. It was years ago. *He looks at the pot.* It wasn’t a bad one. Somebody’d left a lamp.`,
          replies: [
            { say: "Were you up or down?", back: `Down. *He’s surprised.* I was right down. I was leaning. *He puts his hand behind him, to where a chair’s back would be.* I’d forgotten that part.` },
            { say: "I’ll still be there.", back: `*He looks at you, and he puts a bowl in front of you, and then another bowl.* You’ll need your dinner, then. *A third.* That one’s for if you’re late.` },
            { say: "It’s nerves, brother.", back: `Is it? *He looks down at his own stomach.* I thought that was the turnips.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Seven cups off one pot",
        start: `You pour, I’ll say when. It’s got to last. If the fifth’s as good as the first, then I’ve a reason to be there. *He has rolled the blue sleeves up to the shoulder.*`,
        mid: [`Not that one. That one’s bossy.`, `Peel in. Little bit. Now it’s got her in it.`, `What’s that at the back? Like a wet roof?`, `*He sips. He holds it. He’s forgotten to swallow.*`],
        splendid: `*He’s standing there holding the cup in both hands, and it’s empty, and he hasn’t put it down.* There’s more in there every time you look. Like that girl. We’ll have that one.`,
        fair: `It’s tea. It’s good tea. *He sniffs at it again to be sure.* It gets better at about the fourth. That’s when I’d have been up. So that’s right, then.`,
        poor: `Bit strong. *It’s taken the glaze off the cup.* Mai likes it strong. She’s had mine. I’ll sit for that. Somebody’s got to.`,
      },
      close: {
        place: TERRACE,
        pages: [
          `Everyone has come. Yan Feiyan’s there with his boots blacked. Dugu Xue’s in a dress, and has threatened two people about it. The awning goes up like a sail, and under it sits Tie Shan in his blue coat, one hand on either arm of the chair. Mai kneels in front of him in red with the pot. She fills the first cup. Beside him Widow Lu is looking tactfully at the sky.\n\nYou can see the chair’s feet from where you stand. You can see his heels. You catch Dugu Xue’s eye, across the yard, and she looks at the cushion, and shakes her head. He’s an inch off.\n\nHe has the first. He has the second and the third. You can see the sweat come through the blue.`,
          `It’s while she’s pouring the fourth that the wind gets up. It comes over the shoulder of the mountain with no warning, and gets in under forty yards of red cloth. The pole bends. You hear it go: one crack, high up. There are two hundred people under there, and every one of them looks at it. Tie Shan looks at it too. His hands close, and the whole of him begins to come up out of that chair, as it’s been doing for twenty years, before anyone else had even heard.\n\nBut you’re nearer. You’ve got the pole. You’ve got your shoulder in under the break and your arms round it, and the weight comes down on you like a house. “Sit down!” you shout at him. “I’ve got it!”`,
          `He’s heard that before.\n\nHe looks at you. You’ve seen him look at armies with less in his face than there is now. The cloth’s cracking overhead like a whip. Yan Feiyan’s got hold of the pole above you, swearing, and there’s the kettle man, thin as string, hanging on to it with his feet off the ground; and here are Dugu Xue’s arms, and Yan Luo’s, and forty more. You could tell him that. You’ve no breath. And Mai hasn’t moved. She’s kneeling there in the wind with the pot in both hands. “Uncle,” she says. “Down.”\n\nHe’s shaking all over. He can’t do it. You see that he can’t. He’s an inch off, and it’s the longest inch in the world.`,
          `Then somebody aged four, who’s frightened of the noise, runs out from under a table and climbs up on his knee, because that’s where you go. Her brother gets up on the other one. There’s a boy on each arm of the chair, and one round his neck. There are eleven in the blue lap, and still they come, small and large, all of them that he ever carried out of anywhere, pushing in under his arms and leaning on his boots. The sergeant puts both front feet up on him. It’s an extraordinary weight. It would sink a barge.\n\nAnd in the middle of it, for the first time since it was made, you hear the chair creak.`,
        ],
        ask: "He has the fourth cup. He has the fifth, and the sixth. The wind has dropped long since. They’ve got the spare pole up, and your arms feel like rope. He has the seventh, and sits there, holding it. You go over to him.",
        answers: [
          { label: "“They’re all still here. Count them.”", tone: "righteous", reply: `He’s been counting. He does it once more, with his lips, so as to have it from you both: the ones on his knees and the ones on his boots, and Mai, and the thin man; Feiyan, and Xue, and the widow. He gets to you last. “That’s everybody,” says Tie Shan. He sounds as if he’d been told something that he’ll need a day or two for.\n\nHe leans back. There’s a good solid *thud*. “It’s comfortable,” he says. He says it to the whole yard, amazed. “Did you all know about this?” And he laughs, like a door slamming, only this one’s slamming open.` },
          { label: "“Get up, old man, it’s over.”", tone: "demon", reply: `“Can’t,” says Tie Shan.\n\nHe’s right. There are six of them asleep on him, and he’s got a goat’s chin on his knee. Widow Lu has nodded off as well. It’s all that sky. She’s got her head against his arm, on the blue, and he’s holding it out from his side as you’d hold out a branch with a bird on it. “I could do a watch like this,” he says, hardly moving his mouth. “I could do till morning.”\n\nHe looks up at you. It’s the first time you’ve ever seen him from above. “Little brother,” says Tie Shan. “You’ve got the gate?”` },
          { label: "Bring him a turnip dumpling, too much pepper", tone: "neutral", reply: `There’s a dish of them on the high table, next to the sturgeon. You bring it over. He looks at it, and he looks at how he’s placed, with a child in the crook of each elbow, and he opens his mouth. So you feed it to him. It’s not dignified. He chews.\n\n“It’s the pepper,” says Tie Shan thickly. There’s water running down both sides of his nose and into his collar. “It’s too much. It’s...” He opens his mouth for another. He has three. He has all three, slowly, right to the end; and nobody gets up, and nothing happens at the gate.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Father’s Chair",
    glyph: "椅",
    look: [
      `A square black chair as wide as a cart, with starsteel down its legs and a back like a small wall. It has never lost an argument.`,
      { by: "1c", say: [`There’s cake served by it, these days, when the Sovereign says so. It took some explaining the first time.`, `Behind it there’s a place worn smooth, at about the height of your hands.`, `Folded very small under the cushion there’s a bit of bun paper. It wouldn’t come out now if you pulled it.`] },
      { by: "2c", say: [`Every seventy-first day somebody leaves three turnip dumplings on the arm. They’re gone by supper.`, `It faces the yard, so that whoever’s in it can see everybody. That was Mai’s idea.`, `On the wall behind it hangs a list in a clerk’s neat hand. *Gate:* it says, and then your name.`] },
      `Nobody’s forbidden to sit in it. They just look at the dent in the cushion, and find that they’d rather stand.`,
    ],
    lifts: ["mining"],
    art: "A huge plain black square-built wooden chair with thick iron-shod legs and a tall heavy back, on a terraced mountain courtyard under a great red wedding awning, a fat silk cushion with a clumsily embroidered goat on it and a deep dent in the cushion; seven small empty teacups in a row along one arm and three dumplings on a dish on the other; a bearded goat asleep against one leg, red petals on the flagstones, evening light.",
  },
  ends: [
    `At Mai of Redcinder’s wedding Tie Shan drank seven cups in the father’s chair while the Sovereign held up the roof; and he leaned back, for the first time in twenty years, and asked if everyone had known about this.`,
    `At Mai of Redcinder’s wedding Tie Shan drank seven cups in the father’s chair while the Sovereign held up the roof. He could not get up afterwards, for sleeping children, and the Sovereign took his watch at the gate.`,
    `At Mai of Redcinder’s wedding Tie Shan drank seven cups in the father’s chair while the Sovereign held up the roof; and then he ate three turnip dumplings, to the end, and nothing happened at the gate.`,
  ],
  later: [
    { who: "tieshan", talk: { id: "tieshan_ul_sat", line: `Sat down yesterday. Dinner. There was nobody getting married. *He looks at the cup in front of him.* I just thought, I’ll sit. And I did. Whole bowl. Then I looked at a cloud, Sect Master. It went behind the hill. I didn’t go and check.`, replies: [{ say: "What sort of cloud?", back: `Bit like a goat. *He considers.* They’re all a bit like a goat.` }, { say: "How many breaths?", back: `Don’t know. *It comes to him slowly.* I don’t know. *Knock, knock, on the table.* Granny Pei’s got the lid. She’s using it on a pan.` }] } },
    { who: "tieshan", talk: { id: "tieshan_ul_lu", line: `She talked. Widow Lu. At about the fifth cup. I had nine of them on me and a hoof in my ear. She said, “That’s a good chair.” Then she said, “It’d take two.” I’ve been thinking what she meant.`, replies: [{ say: "Brother. You know what she meant.", back: `*He’s gone red as far down as you can see.* It’s got the width. I measured. *A long silence.* I had it measured before we built it.` }, { say: "Ask her.", back: `Did. I sent her a note. “Two what?” *He pulls a jar out from under the bench. There’s a label on it. It says: “Two of us, you great lump.”* It’s radish.` }] } },
    { who: "duguxue", talk: { id: "duguxue_ul_paper", line: `I tried it with the paper. At the end. When he’d gone to sleep. I couldn’t get it IN. I pulled, and it tore. I’ve still got my half. *She shows you. It’s from a bun.* That’s the best thing I ever won. I didn’t even hit anybody.`, replies: [{ say: "Did he notice you?", back: `He opened one eye. He said, “Xue. Dress.” I’d got gravy on it. Then he shut it again! He went back to SLEEP! In a CHAIR!` }, { say: "You were very quiet about it.", back: `I shut up for eight days. EIGHT! Yan Ming thought I was ill. She put me on the chart, next to the sword.` }] } },
  ],
};
