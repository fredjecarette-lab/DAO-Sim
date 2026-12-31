import type { Undertaking } from "./types";

// Bai Zhan's undertaking: a cart with no horse, to go down a hill in. Ten years at the pace of a loaded wagon, and a bad knee.
// He used to go down Slate Hill in a pig trough with Ke in front. Ke steered. He was the brake, and it turns out he still is.
const YARD = { art: "halls/artifact_forge_3", name: "The Wagon Yard, behind the Forge" };
const BENDS = { art: "zones/roc_peaks", name: "The Top of the Nine Bends" };

export const UNDERTAKING_BAIZHAN: Undertaking = {
  id: "baizhan",
  title: "A Wagon With No Horse",
  hook: "It has four wheels, nothing pulls it, and he’d like to discuss the weather",
  place: YARD,
  nick: { by: "1c", say: ["Goose", "Radish", "Eighth Wagon"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Big Wheelbarrow",
      open: {
        pages: [
          `There’s a light behind the third wagon, well after the yard ought to be asleep. You go round it. Bai Zhan is on the ground with a pot of grease and a wheel about as big as a dinner plate, and when he sees whose boots they are he puts a sack over what’s behind him.\n\n“Captain,” he says. *Nod.* “Wind’s gone round to the west.”\n\nYou look at the sack.\n\n“Wheelbarrow,” says Bai Zhan.\n\nThere’s a corner showing. It has another wheel on it. You count along, politely. “Four wheels,” you say.\n\n“Big wheelbarrow.”`,
          `He was never any good at it. He holds out for the time it takes to grease a hub, and then he takes the sack off, as though it was a bandage. It’s a plank bed on two axles. There’s a rope to the front one, for steering. There are no shafts.\n\n“Where does the horse go?” you ask.\n\n“No horse.”\n\n“What does it carry?”\n\nHe wipes his hands, one finger at a time. The yellow dog that isn’t his comes out from beneath the third wagon, sits down on his foot, and looks at you as well.\n\n“Me,” says Bai Zhan.`,
          `It comes out of him in short lengths, with a good deal of attention to the grease. Ten years he’s been bringing wagons in. A wagon does a walk. He’s got no quarrel with a walk, it’s other folks’ pots in there. “Can’t run,” he says. “Knee. There’s horses. But then it’s the horse that’s going fast.”\n\nWhen they were lads there was a hill behind the house, all slate. He and Ke had a pig trough and four cheese wheels. “Went like...” He looks for it, and it isn’t at the bottom of the pot either. “Wore out a pair of boots a summer. Mam belted the both of us.”\n\nThe dog yawns. “There’s a hill below the gate,” says Bai Zhan. “Nine bends. I’ve been up it sixty times, at a walk. And every time I get to the top, I turn round and have a look.”`,
        ],
        ask: "“Thirty-three,” he says. “Captain of the road. It’s daft.” He waits, with the wheel in his lap. “Go on.”",
        answers: [
          { label: "“How fast?”", tone: "demon", reply: `He looks up.\n\nNobody’s ever seen Bai Zhan grin; there’s a school of thought in the kitchens that he can’t. It’s gone by the time you’re sure of it. “Don’t know,” he says. “Never had a hill that size.” He holds the wheel up on one finger and gives it a flick. It turns and it turns, with no sound at all. The two of you watch it, and the dog watches it, and it’s still going round when he says, very low, like a man giving away a position, “Fast.”` },
          { label: "“Where do I sit?”", tone: "neutral", reply: `“You don’t,” he says. “You’re the Sovereign. If you broke your neck I’d never hear the last of it from Miss Zhao.”\n\nYou sit down on the front end of the plank. It’s a bit hard. You take hold of the rope, and lean to the left.\n\nHe doesn’t say anything for so long that you look round. He’s stopped wiping his hands. “Ke used to do that,” says Bai Zhan. “Lean. Before we’d even started.” Then he coughs, and tells you that you’ve got your foot in the grease.` },
          { label: "“What did the two of you call the trough?”", tone: "righteous", reply: `“Call it?” He pushes a bit of grease about. “Ke did. He called it the Emperor. ‘The Emperor’s got mud in him.’ ‘Shove up, you’re sat on the Emperor’s face.’” He stops. It’s the most that you’ve ever heard him say in another man’s voice, and it’s a good one: quick, and cocky, about sixteen.\n\n“It’d still got pig in it,” says Bai Zhan. “You couldn’t get the smell out. We went courting in those trousers.” The corners of his eyes have creased right up. “Didn’t go well.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "dragon_scale", effort: 2, use: "plates for the underneath. Stones" },
        { kind: "resource", key: "lotus_seedpod", effort: 1, use: "oil for the hubs, the quiet sort" },
        { kind: "dish", key: "mist_eel_rice", qty: 3, use: "so the lads look at that instead" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "baizhan_u1a",
          line: `Told the lads it’s for turnips. The barrow. Fat Gao says, what d’you want with turnips that go downhill. *He sights along the shaft.* He’s not as slow as he looks, Gao.`,
          replies: [
            { say: "What did you say to that?", back: `Said they’re heavy. *A step. Another.* That’s true, that is. So now there’s eleven men think I’ve got some sort of trouble with turnips. They’ve been very good about it. Somebody left me a book.` },
            { say: "You could just tell them.", back: `They follow me over the Fourth Pass in the dark, Captain. Because I look like I’ve thought of everything. *He holds back a branch for you.* You can’t do that with a man you’ve seen in a trough.` },
          ],
        },
        {
          id: "baizhan_u1b",
          line: `It’s the bends I think about. Load wants to go straight on. Always does. Ten years I’ve been stood on that hill telling wagons ‘gently, gently’. Never once wondered what they’d have done if I’d shut up.`,
          replies: [
            { say: "Gone over the edge, I expect.", back: `Ha. *It’s a short, rusty bark, and something breaks cover forty paces off.* Aye. That’ll have been it. You’ve frightened our supper, you know. No. I did.` },
            { say: "Perhaps they’d have liked it.", back: `Pots? *He gives it fair thought.* There was a crate of drums, once, came off the back at the Sixth. It got all the way down. You could hear it. The drummer said it was the best they’d ever sounded.` },
            { say: "Which bend’s the worst?", back: `Seventh. Turns back on itself, and there’s a wash-house. *He’s drawing it in the air with one finger, leaning.* You’d want to be over to the right before you... Hm. I’ve thought about this more than I’ve let on.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Tyres for four small wheels",
        start: `Iron goes on hot, shrinks on cold. Same as a big one. You hold, I’ll hit. If the smith asks, it’s turnips. No. Don’t say turnips.`,
        mid: [`Turn her. Good. Turn her.`, `That’s round. That’s rounder than the wagon’s.`, `Dog. Out of the sparks. He’s no sense, that dog.`, `Quench it now. Listen. That’s a wheel saying yes.`],
        splendid: `Spin it. *He puts his ear down.* Nothing. I’ve had wheels off the Imperial works that grumbled more. That one’ll be sorry to stop.`,
        fair: `Bit of a wobble in the back left. *Nod.* I’ve a bit of a wobble in the back left. We’ll suit.`,
        poor: `That’s not a circle, Captain. It’s had a go. Well. It’s going downhill. It’ll not have a lot of choice.`,
      },
      close: {
        place: BENDS,
        pages: [
          `Before dawn there’s nobody about but a goose. The road goes away beneath you, white, round the shoulder of the hill, and comes out lower down, and lower, the size of a bootlace. You sit in front with the rope. Bai Zhan gets on behind, in his captain’s coat, with his knees up by his ears and one arm round your ribs like a barrel hoop.\n\n“Right,” he says. He shoves.\n\nIt rolls. The wheels haven’t any more to say than an owl. There’s a small wind on your face; it’s growing; the first bend is coming up on the left, and it’s just starting to be a bit alarming. And then it isn’t. The cart slows, thinks about it, and comes to a halt.`,
          `“Hill’s not steep enough,” says Bai Zhan.\n\nYou try from higher up. It stops. He gets off and greases everything again, and you try it with a run, him hopping. It stops. There’s a funny smell, like a cobbler’s. The goose has walked past you twice.\n\nIt’s you who turn round, in the end, to look back up the road. It’s getting light. In the white dust there are the four thin lines the wheels have made; and outside them, one on each side, all the way down from the top, as straight as if they’d been ruled, are two deep grooves.\n\nHe looks at them. He lifts up a foot. The heel of his boot’s gone, and it’s smoking.\n\n“I never,” says Bai Zhan. “Captain, I never felt it.”`,
          `“Is it broken?” says somebody. It’s Dou, off the third wagon; he’s eighteen and he’s sitting on the wall with a bun. He’s plainly been there from the start. He hasn’t laughed. He gets down and goes round the cart with his hands in his sleeves, looking at everything, the way he’s seen his captain look at things.\n\n“It’s lovely,” says Dou. “What’s it called?”\n\nBai Zhan opens his mouth, and you know that he’s about to say turnips.`,
        ],
        ask: "The lad’s looking from one of you to the other. He’s got a bit of chalk out. He wants to write it on the side.",
        answers: [
          { label: "“The Goose. It’s about as quick.”", tone: "neutral", reply: `The goose in question comes back up the road and goes round it. It gives the front wheel a peck.\n\n“She’s all right with it,” says Dou, chalking.\n\nHe asks if he should tell the others. Bai Zhan studies his ruined heel. “No,” he says. Then, because Dou’s ears have gone down like a dog’s, “You could bring the grease tomorrow. If you’re up.”\n\nHe’s up. He’s there before either of you. He’s brought the grease, the bun, a cushion, and Fat Gao, who only wanted to see that it was really turnips.` },
          { label: "“The Radish. It goes off at night.”", tone: "demon", reply: `There’s a noise behind you like a gate. It’s Bai Zhan, laughing. It takes him by surprise, and he has to lean on something, and the thing that he leans on is the cart, which rolls four paces and sits him down in the road.\n\n“Oh, it goes for YOU,” he tells it.\n\nDou has to be told about the crock behind the stove, and the rafters, and the sentry’s sword. You’ve never known Bai Zhan tell a story to the lads from start to finish. He does it sitting in the dust with one boot on. Dou’s chalked RADISH down the whole side by the end of it, with the R backwards.` },
          { label: "“The Eighth Wagon. Don’t count it.”", tone: "righteous", reply: `Dou goes as white as his chalk. They’ve all had that one, their first month: how you set out with seven, and after dark there’s eight.\n\n“So THIS is...” says Dou.\n\n“You’ve not seen it,” says Bai Zhan, dead level.\n\n“No, sir.” He writes it on, all the same, in very small letters. By nightfall the story’s right round the bunkhouse; and there’s a bowl of stew set out by the shed door, still warm, in case. Bai Zhan stands looking down at it. “Well,” he says. “It’d be rude not to.” He gets two spoons.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Two Grooves",
      open: {
        pages: [
          `He’s tied his boots up round his neck. The {nick} stopped at the first bend. He’s sat on his feet, and it stopped at the first bend, and you had to help him to stand. He has tried it blindfold, and backwards, and having had a drink. There are thirteen pairs of grooves in the Nine Bends now, and carters coming up have started asking what sort of animal it is.\n\n“It’s when it starts to go,” says Bai Zhan. He’s sitting on the shaft of the third wagon with his bare feet in a bucket. “It gets its head up. And I think, good. And then I look, and there’s my heels down. Nobody told them.”`,
          `He moves his toes about in the water. The dog is drinking out of the other side.\n\n“You’re at the back, on a wagon,” he says. “That’s the job. Ke was always in front. He’d be shouting, I was the brake. And then I got a string of wagons, and I’m on the last box with my foot on the block. Ten years.” *Nod.* “It’s a good place. You can see everybody. If something’s going, you’re the one that stops it going.” He frowns down into the bucket. “I say to them, stay up. They’re grand on the flat. They’re grand till there’s somebody in front of me.”`,
        ],
        ask: "He looks at you over his knees. “How d’you do it?” he says. “How d’you not?”",
        answers: [
          { label: "“You sit in front, for once.”", tone: "righteous", reply: `“No,” says Bai Zhan.\n\nIt’s not rude, and there isn’t any room in it at all. He takes a foot out of the bucket and looks for the cloth. It’s a while before he’s dried between every toe.\n\n“That’s Ke’s,” he says. “The front. I know there’s no... I know it’s a plank, Captain.” He hangs the cloth over the wheel, square. “I’d sooner we tried something else.” So you say that you’ll try something else. As you’re going, he adds, to the dog, “He never would move over.”` },
          { label: "“I don’t. Ask anyone. I’m worse.”", tone: "neutral", reply: `He considers you. He’s stood behind you at a good many doors.\n\n“You go first,” says Bai Zhan. “Into everything. That’s the same thing, isn’t it? It’s only the other end.”\n\nYou hadn’t looked at it like that. You sit down next to him, and take your boots off, since the bucket’s there. It’s perishing. Neither of you says that it is.\n\n“We’d make one good idiot between us,” he says, after some time. The dog has a look at all four feet, and picks yours.` },
          { label: "“I’ll tie your feet to mine.”", tone: "demon", reply: `It’s good rope. He does the knots himself.\n\nYou get as far as the first bend. It seems that two men braking with four heels stop a cart a great deal quicker than one. There’s a moment when the {nick} has stopped and you haven’t. Then you’re both in the ditch, on your backs, with your legs up on the road still neatly lashed together, looking at the sky.\n\n“That was you,” says Bai Zhan. “That last bit. You put yours down first.”\n\nYou tell him that you never did. “No,” he says. “You don’t feel it, do you?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "padding, for a man who’s to be thrown" },
        { kind: "resource", key: "immortal_wood", effort: 1, use: "a real brake. Then his heels needn’t" },
        { kind: "dish", key: "millet_cakes", qty: 6, use: "the lads. They’ve started bringing stools" },
      ],
      beside: { skill: "cooking", minutes: 20 },
      asides: [
        {
          id: "baizhan_u2a",
          line: `Onions want to be slow. Lad, move your elbow. *Dou moves it. He goes on breathing down your neck.* They’ve all got a notion why it won’t go. Gao says it’s my weight. Old Pei says it’s a curse, he knows a woman.`,
          replies: [
            { say: "And what does Dou say?", back: `Dou says maybe I’m not finished with something. *He looks at the back of the lad’s head for a bit.* Eighteen. He’d onion in his eye at the time. I said, ‘Stir that.’` },
            { say: "Have you seen the woman?", back: `Went Tuesday. She said there’s a man stood behind me with his heels in. I said, that’s me. She said, ‘That’ll be two coppers.’ *Nod.* Fair, I thought.` },
          ],
        },
        {
          id: "baizhan_u2b",
          line: `You know what they used to say on the frontier? The best sergeant’s one that nobody thanks, because nothing happened. I liked that. I’ve had ten years of nothing happening. I’m proud of it. *He turns the pan.* It’s quiet, though, Captain.`,
          replies: [
            { say: "You’ve brought everyone home.", back: `Every run. All of them. *He says it as you’d touch a doorframe.* That’s it, you see. If you’ve never dropped one, you’d hate to start. It gets heavier. You’d think it would go the other way.` },
            { say: "What would you like to happen?", back: `*He has to go a long way off to look for it, and while he’s gone the onions catch.* A fair, he says at last. I’d like to be at a fair, and have somebody say, where’s Bai Zhan? And nobody knows. Pass me the lid.` },
            { say: "It’s a lot, being the last wagon.", back: `You get the dust. *He tastes it, adds salt.* You get the sunset, too, going east. And there’s nobody behind you to see your face. I’ve had some good laughs back there.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "Getting his feet off the ground",
        start: `So you come at me, and I’m to go over, and I’m not to catch myself. That’s it? *He plants his feet. He looks at them.* That’s the trouble right there, isn’t it.`,
        mid: [`Again. I’d a toe down.`, `Harder. I’ve been hit by oxen.`, `That wasn’t falling. That was sitting down quick.`, `Did you see that? Both of them! They were both up!`],
        splendid: `Flat on my back. *He’s lying there with his arms out, and he makes no move to get up.* Never touched the ground till the ground was there. So that’s what it’s like. There’s a lot of sky in it.`,
        fair: `Got one foot to behave. The other’s an old soldier. He’ll come round. He’s just not been told in writing.`,
        poor: `Forty goes, and I’ve stood up through all of it. Like a post. You’re bleeding, Captain. Have a sit. I’ll hold you up.`,
      },
      close: {
        place: BENDS,
        pages: [
          `Word’s got out. It’s market day, the sun’s shining, and there are forty people on the wall at the top of the Nine Bends who all just happened to be passing. Somebody’s selling plums. The lads have brought their stools.\n\nHe’d have gone home; you can see him wanting to. He gets on. He gives the crowd one *nod*, as at a funeral, and puts his arm around your ribs. Dou pushes. It rolls, and you hear him breathing in your ear, through his nose, with his teeth shut. “Up,” he’s saying. “Up. Stay up, you...”\n\nIt stops at the first bend. The goose goes by.\n\nThey clap. That’s the worst of it. They mean it ever so kindly.`,
          `“Well,” says Bai Zhan, “that’s that.” He gets off. He takes a stone from the ditch and puts it carefully in front of the wheel, as he’s chocked ten thousand wheels, and he turns round to thank everybody for coming.\n\nIt’s then that the yellow dog, who is called Late because he’s always behind, gets up on the plank to see what’s so good about it. He sits down in front. His one ear goes up. The stone was put there with a man’s weight in mind.\n\n“Late,” says Bai Zhan. “LATE!”`,
          `You’ve seen cavalry charges with less in them. He’s through the first bend with his tongue out before anyone’s moved. He goes round the second on two wheels. A priest gets up a tree. Forty people have run to the edge, and there he is beneath you, and there he is again, smaller; he takes the Seventh wide, over to the right, straight through the wash-house, and out on the other side in somebody’s shirt.\n\nBai Zhan’s running. He can’t run. He’s going down that road like a broken chair, with his hand out.\n\nThen the hill’s finished. Far down there, where the road flattens and goes up a bit into a field, the {nick} runs out along the grass, slower, and slower, up the little rise, and stops, all by itself. The dog gets off. He shakes. You can see him look round for somebody to tell.`,
        ],
        ask: "You catch up with him at the third bend. He’s holding on to a post. “It stops,” he says. “It just stops. There’s a bit that goes up. We never got that far, Ke and me. I always had us stopped by the wall.”",
        answers: [
          { label: "“Did he mind?”", tone: "righteous", reply: `“‘One day, Zhan,’ he used to say. ‘One day just let it.’” He’s got his breath, but he’s kept hold of the post. “I said, next year. When you’re bigger. He was bigger than me by the finish.”\n\nDown in the field the dog has sat down to wait.\n\n“He asked me in a letter, what I thought was down there. At the bottom of the Slate. I got it read to me. I said to the clerk, tell him a wall.” He rubs his face hard with one hand. “There wasn’t any wall. I just made it up.”` },
          { label: "“So nobody needed the brake.”", tone: "demon", reply: `It’s a hard thing to say to a man who’s run down three bends on that knee. He takes it full in the chest.\n\n“Pots do,” says Bai Zhan, eventually. “On a wagon. You’d want one for pots.”\n\n“Yes.”\n\n“But that’s only a plank.” He’s staring at the field. “It’s only a plank and an idiot dog.” Then his shoulders start to go. He slides down the post until he’s sitting in the road; he’s wheezing; you think for a moment that you’ll have to send for someone. “Straight through the WASH-HOUSE,” says Bai Zhan.` },
          { label: "Give him your shoulder down to the field", tone: "neutral", reply: `It takes most of an hour. He doesn’t weigh as much as you’d expect. At the Seventh there’s a washerwoman with her hands on her hips, and he stops, and gets out his purse, and says that he’s sorry about the shirt. She says never mind the shirt; whose is that dog? She’s never laughed so much since her wedding.\n\n“Ours,” says Bai Zhan.\n\nThe field’s got buttercups in it. The {nick} is standing in the middle, ticking slightly. Late comes to meet you, walking sideways with pride. He sits down on Bai Zhan’s foot, on the bad side, and leans.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Whoever’s in Front",
      open: {
        pages: [
          `The {nick}’s gone into the shed, under its sack. He said that he’d think about it. He’s been on two runs since, there and back, at a walk. Every man in the yard has been down the Nine Bends by now, after dark, one at a time, each of them thinking that he’s the only one; there’s hay on the axles, and somebody’s lost a tooth. Bai Zhan greases the hubs in the morning and doesn’t say anything.\n\nTonight he has come up all your stairs, on that knee. He’s standing in your doorway with his cap in his hand.\n\n“Captain,” he says. “Weather’s set fair.” He turns the cap about. “I’d like to see the bottom.”`,
          { by: "2c", say: [
            `“I’ve been thinking about that wall,” he says. “I’ve told folk about that hill for twenty years, and there was always a wall in it.” He looks at the floor. “I’d like to be able to tell him what it is. I’ve got the writing for it now. Only I’d have to have been.”`,
            `“You said nobody needed it. The brake.” He’s been carrying that about for a fortnight, you can tell; it’s worn quite smooth. “I’ve been looking at it from both sides. I think that’s good news. I’d like to go and see if it’s good news.”`,
            `“I liked it down there,” he says. “In that field. I’ve been past the gate of it sixty times. I never went in.” He looks at the floor. “But I’d walked. You held me up. It’s not the same as getting there the way that dog did.”`,
          ] },
          `“So I’ll be needing to sit at the front,” says Bai Zhan. It costs him something. He gets it out, and stands easier.\n\nYou say that it sounds right to you.\n\n“That means somebody’s behind. And he’s not to brake. He’ll want to. It comes up through your legs. You’d have to sit there with your feet up and trust that I...” He clears his throat. “I’ve only got the one brother to ask. That can sit still.” He turns the cap round again, all the way. “And there’s the shouting. Him in front’s got to shout. It’s the rule. I’ve never been a shouter, Captain. I tried it in the shed. Dou came running in to ask if I’d said something.”`,
        ],
        ask: "“What do I shout?” says Bai Zhan.",
        answers: [
          { label: "“‘Left’ and ‘right’. As loud as you like.”", tone: "neutral", reply: `“Left,” says Bai Zhan.\n\nYou tell him that you’ve heard moths make more of it.\n\n“Left!” A maid puts her head out down the passage. He goes brick-red. But he sets his feet, squares up to the opposite wall as if it owed him money, and shuts his eyes. “LEFT!”\n\nSomething falls off a shelf two floors below. It’s perfectly quiet for a moment. Then a voice comes up from the yard, faint and anxious; it’s Fat Gao. “Which left?” he calls.` },
          { label: "“What did Ke shout?”", tone: "righteous", reply: `“Rubbish,” says Bai Zhan. “Just rubbish. ‘Make way for the Emperor!’ ‘Hide your daughters!’ There was only ever a cow.” His mouth’s doing something. “I used to be back there with my face going like a beetroot. I’d say, ‘Ke, folk’ll HEAR.’”\n\nHe puts his cap on, and takes it off again.\n\n“I couldn’t,” he says. “I couldn’t do that. Hide your daughters.” He’s gone out, and you can hear his step on the stair, the good one and the bad one. Halfway down it stops. Very low, trying it out where nobody could hear him: “Make way for the...”` },
          { label: "“You’ve got a song. Sing them the load.”", tone: "demon", reply: `“That’s for horses.”\n\n“There’s no horse.”\n\nHe can’t get round it. You see him try, first one side and then the other. He sings inventory to the string at night, slow, going down at the end, so that they’ll know it’s all been counted. It’s never been sung at any speed above a walk.\n\n“Twelve bolts of silk,” says Bai Zhan under his breath, a bit quicker than usual. His foot’s tapping. “Nine sacks of rice. Hm.” He tries it quicker still. It turns out there’s a tune in there. It’s rather a good one; you’ll be stuck with it for a month.` },
        ],
      },
      needs: [
        { kind: "resource", key: "demon_core", effort: 2, use: "warm grease. Cold hubs are slow" },
        { kind: "resource", key: "void_essence", effort: 1, use: "a lamp that wind can’t blow out" },
        { kind: "dish", key: "ashpepper_jerky", qty: 4, use: "for the bottom. In case there’s nothing there" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "baizhan_u3a",
          line: `We’ll go at night. Full moon Thursday. No stools, no plums. Just the two of us. *He tests a snare with his thumb.* Told the lads I’d be doing the accounts. Every one of them said, ‘Good luck with the accounts.’`,
          replies: [
            { say: "They’ve all been down, you know.", back: `I know. I check the axles. *His eyes crease.* Gao left a boot on it. I put it back by his bed. I thought, I’ll not say. Let a man have something nobody’s seen.` },
            { say: "Has Dou been down?", back: `Twice. He’s stopped crying nights. He whistles. It’s worse. *He goes on a few steps.* I had a word with the washerwoman. She leaves both doors open now. After dark.` },
          ],
        },
        {
          id: "baizhan_u3b",
          line: `If I go and put my heels down, Captain. Out of habit. Don’t say anything. Don’t say ‘never mind’. Everybody says never mind. Just get off, and we’ll walk back up, and you can talk about the weather.`,
          replies: [
            { say: "Wind’s in the west.", back: `Aye. Just like that. *He’s quiet for a snare or two.* You do it better than me. It’s got no weather in it at all, when you say it.` },
            { say: "And if I put mine down?", back: `*He turns right round to look at you.* Then I’ll know who it was, won’t I? There’ll be no groove at the front. *A slow nod.* I’d not say anything either. I’d just get off.` },
            { say: "You won’t.", back: `You don’t know that. *He takes the hare out, and resets the loop, and it’s three goes before it sits right.* But I liked you saying it quick.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Grease, the good recipe",
        start: `Lotus oil, a bit of core to keep it warm, and you stir it one way. My old corporal swore by a hair from a fast horse. I’ve got a hair from the dog.`,
        mid: [`Not so hot. It wants to be like a bath.`, `Thin. Thinner. If you can hear it, it’s too thick.`, `Don’t let the cook smell this. Or he’ll want it back.`, `My hands are shaking. Look at that. I’ve held a pass.`],
        splendid: `*He sets one finger to the rim, and takes it off again. He waits. He goes on waiting.* It’s not going to stop, is it? We’ll have to go down just to stop it.`,
        fair: `Few lumps. They’ll work out by the Third. *Nod.* So will I, I reckon.`,
        poor: `It’s soup. I’ve tasted it. It’s not even bad. Put it on anyway, Captain. If we stick at the First, we’ll not go hungry.`,
      },
      close: {
        place: BENDS,
        pages: [
          `There’s a moon. The road’s as white as a plate. He gets on in front, and it takes him some while to know what to do with his knees. You get on behind. You put your arm round him. The dog gets in the middle, since nobody’s told him that he can’t.\n\n“Right,” says Bai Zhan. He doesn’t shove. He’s got the rope in both fists. “Feet, Captain.”\n\nYou lift them up. He lifts his.\n\nIt’s only a creak at first, and the stones going by one after another. Then the first bend’s there, and it does come up through your legs, just as he said it would: everything you are wants to put a heel down. You look over his shoulder. His boots are straight out in front of him, side by side, in the moonlight, like a child’s in a bath.`,
          { by: "3o", say: [
            `“LEFT!” bellows Bai Zhan. You lean. The whole hill leans with you. “RIGHT! LEFT! It’s a big one, it’s... LEFT, LEFT, LEFT!” They hear him at the gate; they hear him in the lower village. The Third, the Fourth. There’s wind in your teeth. The Seventh comes at you with both its doors open and somebody’s left a lamp in there, and you go in at one and out by the other, and he’s not shouting which way any longer. He’s just shouting.`,
            `“Make way,” says Bai Zhan. And then, at the Second, from the soles of his feet: “MAKE WAY FOR THE EMPEROR!” You lean. The whole hill leans with you. “HIDE YOUR DAUGHTERS!” They hear it at the gate; they hear it in the lower village, and a shutter opens, hopefully. The Seventh comes at you with both its doors wide and a lamp left burning, and you go in at one and out by the other. “SHOVE UP, KE!” roars Bai Zhan into the wind. You don’t think that he knows he’s said it.`,
            `“TWELVE BOLTS OF SILK!” It’s got a beat like a drum. You lean. The whole hill leans with you. “NINE SACKS OF RICE! FOUR JARS OF OIL!” By the Fourth you’re singing as well, you can’t not, and the dog’s howling the descant. They can hear it at the gate. The Seventh comes at you with both its doors open and a lamp left burning, and you go in at one and out by the other. “ONE... SHIRT!” sings Bai Zhan. “ONE SOVEREIGN! ONE DOG! ALL PRESENT!”`,
          ] },
          `And then there’s nothing left that wants doing. The road lets go of you. There’s grass hissing against the plates, and the ground begins to lift, and it’s like a hand under the cart, slowing it, very easily, until you can hear the crickets. It rolls back about a foot. It stops.\n\nNeither of you gets off. Your boots are still up in the air. After a bit you put them down.\n\nIt’s a field. There’s a stile, and a trough, and a pear tree. There’s a cow lying down, who’s looked round. Behind you, right at the top of all that white road, is one small light, which is home.\n\n“So that’s what it is,” says Bai Zhan. He is hoarse. He looks at every bit of it: the tree, the stile. “It’s just a field, Ke,” he says. “It’s nice.”`,
        ],
        ask: "He’s passed you the jerky. The dog’s gone to talk to the cow. “Long way back up,” he says presently. “Nine bends. And it’s got no horse.”",
        answers: [
          { label: "“Get on. I’ll pull.”", tone: "righteous", reply: `“You will not,” says Bai Zhan.\n\nYou’ve already got the rope over your shoulder. He argues as far as the stile. Then he sits down, on the back, facing the way you’ve come, with his bad leg stretched out along the plank and the dog against it, and he doesn’t offer to get off again.\n\nIt’s slow. You go up it at a walk. By the Fifth he’s begun on the inventory, softly, going down at the end, and you find that it does help. “Captain,” he says, somewhere above the wash-house. “You’ve got the dust.” “There isn’t any,” you say. “No,” says Bai Zhan. “There’s a good view, though, from here. I thought I’d mention it.”` },
          { label: "“In the morning. Shove up.”", tone: "neutral", reply: `He shoves up. There’s just about room to lie flat, if you both hang your legs over the end. It’s warm still. The plank smells of lotus oil and dog.\n\nHe’s never slept out without a watch set. You hear him think of it. You hear him get as far as breathing in to say so.\n\n“They’ll wonder where I am,” says Bai Zhan. “At breakfast. They’ll say, where’s Bai Zhan?” There’s a pear in the grass by his hand; he rubs it on his coat, and gives you half. “And nobody’ll know,” he says, with his mouth full, to the whole of the sky. He’s asleep before he’s finished it. He snores like a gate.` },
          { label: "“Then we’d better go again.”", tone: "demon", reply: `He turns that over. You can see him looking for what’s wrong with it. The knee; the hour; the captain of the road.\n\n“Your turn in front,” says Bai Zhan.\n\nIt takes the two of you an hour to push it up, and about as long as it takes to boil an egg to get back down. You do it three times. On the third there’s somebody sitting on the wall at the top, in his nightshirt, with a bun, trying to look as if he often did. “Shove up,” Bai Zhan says to you. “Dou. Feet off the ground.” And then the lad’s wedged in between you with the dog on his lap, and it’s starting to creak. “What do I shout?” says Dou.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Cart With No Horse",
    glyph: "車",
    look: [
      `A plank on two axles, with four small iron-shod wheels that make no noise whatever and a rope to steer by. It lives in the shed under a sack. “{nick}” is chalked down the side, and somebody goes over the letters whenever it rains.`,
      { by: "2o", say: [
        `There’s a good brake on it, of immortal wood. It’s never been used. The front seat’s worn, these days, about as much as the back.`,
        `There’s a good brake on it, of immortal wood. It’s never been used. Two sets of heels have been excused from duty.`,
        `There’s a good brake on it, of immortal wood. It’s never been used. The rope that once tied four feet together now holds the lamp.`,
      ] },
      { by: "3c", say: [
        `It goes down at the speed of a dropped plate and comes home at a walk, and they take turns with the rope.`,
        `The hubs are greased every morning. Once in a while nobody can find the captain at breakfast.`,
        `It was built for one, and has been down with four and a dog. The wash-house leaves its doors open.`,
      ] },
    ],
    lifts: ["hunting"],
    art: "A small home-made downhill cart, a bare plank on two axles with four little iron-tyred wheels and a steering rope, standing in a moonlit meadow with buttercups at the foot of a mountain, chalk lettering worn on its side, a scruffy yellow one-eared dog sitting proudly on the front, a pear tree, a stile and a resting cow nearby, behind it a white road winding up a dark hillside in nine bends to one tiny lit gate at the top, two fresh wheel lines through the grass, painterly xianxia style, 16:9, no people",
  },
  ends: [
    `Bai Zhan went down the Nine Bends by night without once touching the ground, and found a field at the bottom. The Sovereign pulled him home again, at a walk, and it’s said that the captain of the caravans sang the whole way.`,
    `One morning nobody at Cloudpeak knew where Bai Zhan was. He was asleep in a field with half a pear, and the Sovereign beside him, and nothing whatever had happened. It was the first time in ten years that no watch had been set.`,
    `The Sovereign and Bai Zhan went down the Nine Bends three times in one night, the third with a lad between them. It’s recorded that nobody braked. A priest who’d been up a tree since market day has asked for a notice to be posted.`,
  ],
  later: [
    {
      who: "baizhan",
      talk: {
        id: "baizhan_ul_field",
        line: `Wrote it down, Captain. What’s at the bottom. Took me four nights. ‘Field. Cow. Pear tree. No wall.’ *He turns his cup.* Didn’t know where to send it. So I took it down the hill, and put it in the tree.`,
        replies: [
          { say: "Did you walk down?", back: `*He looks at you as if you’d asked him whether he’d swum.* No. *Nod.* Had to go twice. I’d left the letter at the top.` },
          { say: "He’d have liked the cow.", back: `He’d have said something to it. Something shocking. *His eyes have gone to creases.* I’d a go myself. I said, ‘Hide your daughters.’ She got up and moved round to the other side of the tree.` },
        ],
      },
    },
    {
      who: "baizhan",
      talk: {
        id: "baizhan_ul_heels",
        line: `Cobbler stopped me. He wants to know if I’m ill. Ten years I’ve had heels off him every second month. I’ve not been in since the summer. *He puts one foot out, so that you can both look at it.* That’s the same boot, that is.`,
        replies: [
          { say: "What did you tell him?", back: `Said I’d cut down. He’s asked me to think of his family. *Nod.* I’ve sent him Gao. Gao goes round the Seventh on one foot.` },
          { say: "And on the wagons?", back: `Still on the last box. Still got my foot on the block. That’s pots. *A pause, and he’s nearly sheepish.* I let them go a bit, though. On the flat, near home. The horses had been wanting to for years.` },
        ],
      },
    },
    {
      who: "qinshuang",
      talk: {
        id: "qinshuang_ul_cart",
        line: `Why did nobody TELL me? A cart! That goes DOWN things! I had to hear it from a washerwoman! I found him and I said, “Bai Zhan, how fast does it go?” And he thought about it for a whole minute and he said, “Enough.” ENOUGH!`,
        replies: [
          { say: "Did he let you try it?", back: `Yes! With RULES! Feet up, lean, and don’t hit anything on purpose! *She’s got a plaster over one eyebrow, and she’s radiant.* I went through the wash-house! I’ve got somebody’s sock! It’s the best sock I’ve ever had!` },
          { say: "He might want it quiet.", back: `I was quiet! I only screamed on the bends! *She drops her voice to a sort of roar.* He was sitting at the bottom, on the stile, eating a pear. He held up one finger. One! Out of ONE? What does it MEAN?` },
        ],
      },
    },
  ],
};
