// Bai Ruoxi's undertaking: a wooden goose with wings. Seven orphan geese hatched inside her coat and know only drill; she
// has to show them the air, and then find a way of sending them off that isn't the one her clan used on her. Kept from her
// own files: the night she was expelled, barefoot in the snow, the elders who ruled on her in four words.
import type { Undertaking } from "./types";

const POND = { art: "zones/lotus_marshes", name: "The Reed Water, below Cloudpeak" };
const WALL = { art: "halls/grand_gate_3", name: "The Grand Gate, top of the wall" };

export const UNDERTAKING_RUOXI: Undertaking = {
  id: "ruoxi",
  title: "Seven Who Cannot Fly",
  hook: "Bai Ruoxi has trained a squad that does everything but fly",
  place: WALL,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Squad",
      open: {
        place: POND,
        pages: [
          `“Do not laugh,” says Bai Ruoxi. “Stand there. Look at the reeds.” She faces front. “Squad!”\n\nThe reeds rustle. Out of them, in single file, come seven geese. They’re nearly grown, grey, long in the neck, and in step. They halt. “Dress the line,” says Ruoxi, and all seven shuffle until their beaks are level. She turns them about. She wheels them left. At the word they stand at ease, which in a goose means one foot.\n\nIt’s the finest drill you’ve seen this year. She’s looking straight ahead of her with a jaw like a doorstep, and she is red to the roots of her hair.`,
          `It was the spring. A fox had the mother. There were seven eggs in the snow, and they were getting cold. “I was passing. I had a coat.” She carried them inside it for twenty days, through drill, through a duel, and once through a dinner with an ambassador. They hatched at morning inspection. “On parade. All down my front. Nobody said a word. I have never had such discipline.”\n\nSo they fell in behind her, and she taught them what she knew. She taught them march, halt, left wheel and about turn. They’re very good. One’s called Left, and there’s Right, Hinge, General, Boots, and Soup. The small one on the end is Not You.`,
          `A long way up, a wedge of wild geese goes over, heading south, creaking like a gate. All seven look at the sky. Then they look at Ruoxi, for orders.\n\n“There,” she says. “You see it. They think they are *infantry*.” She kicks a stone into the water. “It freezes in five weeks. They have to go, and they do not know they can. I tried to show them. I went behind the armoury, and I...” She holds out her arms from the shoulder, and moves them. Up, and down. You keep your face quite still. “Lu Chen saw me,” says Ruoxi. “He *joined in*.”`,
        ],
        ask: "She comes out with it at marching volume, at the reeds. “I want a goose. A big one. Wood. With wings that go. Then they can look at that, and not at me. Well?”",
        answers: [
          { label: "“Show me the arms again.”", tone: "demon", reply: `“No.” But seven beaks have turned towards her, hopefully. She breathes out through her nose, plants her feet, and does it. Up. Down. She does it as she does everything, with total commitment, from the hip.\n\nYou do last until about the fourth. Then she’s hit you, and you’re both in the reeds, and Boots is standing on your chest. “That is what I am up against,” says Ruoxi, from flat on her back. There’s a noise coming out of her like somebody sawing. It takes you a moment to place it. “It is *not* funny. They all stood at ease.”` },
          { label: "“How big is a big one?”", tone: "neutral", reply: `She has a drawing. It’s been folded so small and so often that it comes out of her glove like a walnut. It’s got measurements. It’s got a wingspan of three men, and a face, and she’s taken a great deal of trouble over the face.\n\n“It should look as if it knows the way,” Ruoxi says. She’s watching you read. “I am not good at faces. That is a kind one. I have written ‘kind’ next to it, there, with an arrow.” Not You has come out of the line, and is eating the corner of the plan. “*Not* you,” says Ruoxi, and he goes back.` },
          { label: "“Twenty days, inside your coat?”", tone: "righteous", reply: `“They were cold,” she says, as if you’d asked her why she’d stepped out of the way of a cart. “I run warm. On the inside. I slept sitting up.” She tugs at the front of her coat. There’s a place in the lining that has been let out, and stitched, badly, in seven pockets. She hasn’t unpicked it.\n\n“You could hear them, toward the end,” says Ruoxi. “They talk, in there. To each other. I would be giving an order, and somebody would *tap*.” She clears her throat. It’s like a gate. “So. Wood. Something light. You bring it, and I will hit it with a hammer.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "roc_feather", effort: 2, use: "wings that mean it" },
        { kind: "resource", key: "frostfin", effort: 1, use: "breakfast for seven, and glue after" },
        { kind: "resource", key: "bamboo_core", effort: 1, use: "bones as light as theirs" },
      ],
      beside: { skill: "fishing", minutes: 15 },
      asides: [
        {
          id: "ruoxi_u1a",
          line: `Six for the bucket. One for Soup. He is standing on my foot. I do not reward it. He knows that I am going to drop one by accident. *She drops one by accident.*`,
          replies: [
            { say: "Why is he called Soup?", back: `He was the first to bite me. I told him what would become of him. *The goose leans on her leg.* It was meant to frighten him. He comes to it now. I shouted it across the kitchen yard, and he and a dozen disciples turned up with bowls.` },
            { say: "You’re soft on them.", back: `I am their officer. *She baits the hook, and checks the line on either side of her, twice, for stragglers.* They get up when I get up. Nobody told them to. I had not meant to be anybody’s... It is a chain of command. That is all.` },
          ],
        },
        {
          id: "ruoxi_u1b",
          line: `I read a book on it. Geese. It said, “The young learn flight by watching the parent.” That was the whole chapter. I turned over the page. There was a recipe.`,
          replies: [
            { say: "Who did you watch?", back: `My grandmother’s back. She went up the stair, and I went up the stair. *She jerks the rod, and it’s only weed.* She did not turn round to see if I was there. She slowed down, though, by the end. I thought it was her knees.` },
            { say: "They could walk south.", back: `I worked it out. Four hundred li. With rests, and Not You being carried. *She’s perfectly serious.* I had packed. Then Qin Shuang asked me what I would do when we got to the sea. I had not planned for the sea.` },
            { say: "What was the recipe?", back: `Do not. *She has put both her hands over Soup’s head. You’re not sure where his ears are, and nor, it seems, is she.* He is very sharp. He hears things.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "The big goose",
        start: `Spine first. Then ribs, then wings. I know how to take a thing apart. This is that, backwards. Hold it. Do not hold *that*. That is Hinge.`,
        mid: [`Too tight. She must be able to breathe. I know she is wood.`, `They are watching. Look as if you have done this before.`, `Pass the pegs. *Not* you. You. The Sect Master.`, `One wing is up. The other is thinking about it.`],
        splendid: `She moves. Look. Pull the cord. *The great wings go over your heads with a sound like a sail, and Ruoxi ducks, and comes up grinning all over her face.* Again. Do it *again*.`,
        fair: `The left goes down a little after the right. So does mine, since the pass. She is a veteran. Good. I like her.`,
        poor: `She looks like a shed that has been in a fight. *She goes round to the front, and stops.* The face is right. You got the face. Everything else can be hit until it works.`,
      },
      close: {
        place: WALL,
        pages: [
          `You take her up on the gate wall, on wheels, with half the outer court pretending to have business there. She’s twelve feet across. She has a kind face. Ruoxi has seven geese drawn up along the parapet, facing her, with Not You on a box so that he can see.\n\n“Watch the big one,” she tells them. “Do what she does.” Then she nods to you, and you pull the cord. The great wings go up, and come down. Dust flies. An elder loses his hat. It’s magnificent.\n\nSeven geese look at the wooden goose. As one, they come to attention, and salute.`,
          `“No,” says Ruoxi.\n\nShe tries it with the cord going faster. They seem impressed. General steps forward, inspects the wheels, and steps back. She tries running along behind it and shouting. She tries fish. At last, with a bitter look at the crowd, she sticks out her own two arms, there on the top of the Grand Gate in front of forty people, and gives them one flap.\n\nAnd seven pairs of wings shoot out. It’s like seven umbrellas. A great clap of wind goes along the wall. They’re all up on their toes, necks straight, staring at her, waiting for the next bit. Nobody’s laughing now. Ruoxi has gone quite white. She lowers her arms. The wings fold up.`,
          `“They do not care about the goose,” she says. “They never looked at her. They are only being *polite*.” She goes to the edge and leans over. It’s ninety feet, straight down to cloud. You see her look at that, and at the big wooden body on its wheels, and at the space between the ribs. It’s about as wide as a person’s shoulders.\n\nSomewhere behind you Lu Chen’s voice says, in a kind of ecstasy, “Oh, she’s *going* to.”`,
        ],
        ask: "She turns round. “It is not a model,” says Bai Ruoxi. “I have been stupid. It is a *coat*.” She raps on the ribs with her knuckles. “Say something sensible. Quickly.”",
        answers: [
          { label: "“I’ll hold the rope.”", tone: "righteous", reply: `“That is sensible,” she says. She thinks it through at a glance, rope, weight, wind, and your hands. She has never asked to see your hands before; she turns them over, and grunts, and gives them back. “If I fall, do not pull. Let go. I will not take you with me.”\n\n“No,” you say. “I’ll pull.” There’s a silence. Not You has got off his box, and is attacking the end of the rope. “Then pull *properly*,” says Ruoxi gruffly. She’s already taking her belt off the spare hook and measuring it against the ribs.` },
          { label: "“She’ll want a tail. That’s me.”", tone: "neutral", reply: `“You.” She looks at the back of the goose. There’s a space there, too, if you were to lie flat and not mind about your dignity. “You would steer. I would flap.” A muscle’s jumping in her cheek. “You would be looking at my boots the entire way.”\n\n“They’re good boots.” She makes that sawing noise again, just once, and thumps you between the shoulders so that you stagger. “Good,” says Ruoxi. “I did not want to ask. The tail is important. In the book it was the only other thing they mentioned.”` },
          { label: "“After you. I’ll bring the soup.”", tone: "demon", reply: `Soup steps forward. “*Not* him,” says Ruoxi, and then she sees your face, and gets it, and turns away sharply to look at the view. Her shoulders are going. She always tries so hard not to.\n\n“If I die,” she says, with her back to you, “it is your turn to do inspection. They like it at dawn. You must look each one in the eye.” She thinks. “Boots pretends to be ill. He is not ill.” Then she swings round, and grips your forearm, wrist to wrist, the way it’s done on the pass. She holds on for rather longer than they do there.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Off the Wall",
      open: {
        place: WALL,
        pages: [
          `She has jumped nine times. You’ve lost count of the bandages. The first time she went down like an anvil, and you hauled her up out of the cloud on the rope, upside down, swearing, with a pine branch in her teeth. She’d flapped, she reported. It hadn’t helped.\n\n“She is too heavy in the head,” Ruoxi says now. She’s sitting astride the wooden goose with a mallet. There’s a graze across her nose. “So am I. I have taken the wheels off her. I have taken off my boots.”`,
          {
            by: "1c",
            say: [
              `The rope’s worn two grooves in your palms. She noticed it this morning. She didn’t remark on it. But there was a pair of gloves beside your bowl, with a thumb on either side of each hand, to be certain, and she watched you put them on with her chin stuck out.\n\nThe geese do the first part beautifully. They run when she runs. They get to the edge, with their wings out like washing, all seven, and they see her go over. And they stop. And they look down at her.`,
              `You’ve been the tail for the last four. You know a great deal about her boots. She calls “Left!” and you go left, and there’s been one moment, yesterday, no longer than a sneeze, when nothing was falling. Neither of you mentioned it. She was humming at supper.\n\nThe geese do the first part beautifully. They run when she runs. They get to the edge, with their wings out like washing, all seven, and they see you both go over. And they stop. And they look down at you.`,
              `You’ve done inspection twice, while she was being strapped up. You looked each one in the eye. Boots isn’t ill. She wanted a full report on it, and made you go back over General’s left foot. “You were good,” she told the wall. “They said so.”\n\nThe geese do the first part beautifully. They run when she runs. They get to the edge, with their wings out like washing, all seven, and they see her go over. And they stop. And they look down at her.`,
            ],
          },
          `“They think it is where I *stop*,” she says. “I would, too. I go off the edge, and there is a bang.” She gives the peg one more than it needs. “They will not follow a thing that falls. Why should they? They are not fools. I have to go off that wall, and go *up*.”`,
        ],
        ask: "The wind has gone round to the north. There’s a skin of ice in the fire buckets. She doesn’t look at it, and neither do you. “What do birds have,” says Ruoxi, “that I have not?”",
        answers: [
          { label: "“They don’t hit the air. They lean on it.”", tone: "neutral", reply: `“Lean,” she says, as though it was a word in some foreign tongue. “On what?” You hold your arm out straight in front of her, and tell her to put her weight on it. She puts some on. “All of it,” you say. She frowns. It comes down slowly, a bit at a time, and she’s watching your face for the moment when you’ll drop her.\n\nYou don’t. She hangs there with her feet off the floor. “Huh,” says Ruoxi. After a time she says, “And it just... stays there? The air?” She doesn’t get down at once.` },
          { label: "“Bigger wings. And less armour.”", tone: "righteous", reply: `“It is not armour. It is a *shirt*.” It’s forty rings to the pound. She has worn it so long that she’s forgotten that other people don’t. You help her out of it, there by the parapet; it hits the stones like a dropped chain, and she takes a step, and goes a good deal further than she’d meant.\n\n“Oh,” says Ruoxi. She tries a small jump. She looks down between her feet, and there’s air there, and she tries a bigger one. Seven geese are jumping as well. “Do not write this down,” she tells you, from the top of the next.` },
          { label: "“Nobody to tell them it’s impossible.”", tone: "demon", reply: `She stops hammering. She looks along the parapet at the faces there: three disciples, an elder, and a cook, who’ve all been very kind, and have been saying “Ah, well” since Tuesday.\n\n“OUT,” says Bai Ruoxi. It empties the wall. You can hear them on the stair. She waits until it’s quiet. She rolls her neck, and it clicks on both sides. “You may stay,” she says. “You only ever say stupid things that I then have to do.” Coming from her, you know, it’s nearly a sonnet.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bat_leather", effort: 2, use: "wings that don’t argue with the wind" },
        { kind: "resource", key: "galena", effort: 1, use: "weight for the tail, not the head" },
        { kind: "dish", key: "sturgeon_lotus_rolls", qty: 3, use: "a bribe for Not You" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "ruoxi_u2a",
          line: `Watch the bats. They fall out of the roof, and only then do they start. They do not check first. I have checked first all my life. It is called *stance*.`,
          replies: [
            { say: "What if you just let go?", back: `And if nothing is there? *She watches three more of them drop, and catch.* I let go once. I was put out of a gate. I hit the road standing up. I was proud of that. *A shrug.* I have not tried it lying down.` },
            { say: "That one missed.", back: `It hit the wall, and it is going back up to do it again. *She’s delighted.* Look at that! Good! That is a *Bai*! Leave that one, Sect Master. I am not wearing that one. He has earned it.` },
          ],
        },
        {
          id: "ruoxi_u2b",
          line: `Not You sleeps in my helmet. He is too big for it. He gets one half in, and then he looks at me until I hold up the other half. I had a cramp in this arm the whole night. I have been in sieges with less planning.`,
          replies: [
            { say: "Who’s holding him now?", back: `Han Feng. I said it was guard duty. When I left he was telling it about the war. *She sights along an arrow.* It was sitting *up*. I have heard that story four times, and I have never once sat up.` },
            { say: "You’ll miss him.", back: `No. *It’s fast. It’s far too fast, and even she can hear that.* He bites. He has never got the left wheel right. He goes the wrong way, and he is so pleased, and there is nobody there... *She lets fly at a bat, and misses it by a yard.* Wind.` },
            { say: "Get a bigger helmet.", back: `I have asked the smith. I told him my head was swelling. *Flatly.* He said that he had noticed. He measured me. He asked if I wanted room in it for feathers.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "Wing drill",
        start: `You are the wind. I am a goose. Come at me from below, and do not be nice about it. If I hit you back, I have done it wrong. I am supposed to *lean*.`,
        mid: [`Sorry. That was a punch. That was habit.`, `Again. Softer. No, me. I am talking to myself.`, `They have fallen in behind me. All seven. Do not look round.`, `*There.* I had you under both arms. Did you feel that?`],
        splendid: `I did not hit you once. You came, and I went *up*. My feet were off the ground! Ask Hinge! *She’s got hold of the front of your robe in both hands, and she’s shaking you.*`,
        fair: `Two leans in three. The third was an elbow. You will have an eye tomorrow. I will tell people that you walked into a goose. It is true.`,
        poor: `I have knocked down the wind. *She stands over you with her arms out, breathing hard, thoroughly ashamed.* Get up. We go off the wall in the morning, and there it will be too big to hit.`,
      },
      close: {
        place: WALL,
        pages: [
          `Dawn. Seven geese behind her, in line. She runs, bare feet slapping on the stone, twelve feet of wood and leather on her back, and goes off the end of the Grand Gate with her mouth shut and her eyes wide open; and she leans.\n\nThe rope runs out through your gloves, and goes on running. It rises. She’s *above* you. She goes over the wall with the sun coming through her wings, and what you can hear is Bai Ruoxi, who has never raised her voice for anything but an order, going “AHHHHH!” like a child going down a hill on a tray.\n\nBehind you there’s a clatter of feet. Left goes. Right goes. Then all of them, off the edge, one after another, like pages.`,
          `You’ll have that until you die, whatever else you lose: six geese and a wooden one in a crooked wedge, round and round the Grand Gate, in the first light, honking; and then a seventh, very late, travelling sideways.\n\nShe comes down on the arena sand and ploughs forty feet of it with her chin. She’s up at once. They land where she lands. They fall in. They dress the line. High over all of you a wild flock’s going by, a hundred strong, and you can hear them calling. Seven heads go up. And seven heads come down again, and look at Ruoxi.\n\n“Go *on*,” she says. She points. They look at the end of her finger.`,
          `They fly every day that week. They fly round *her*. When she sits down, they sit. There’s ice on the Reed Water now that will bear a dog. On the sixth evening an old fowler named Uncle Teal, who’s watched it all from the ditch, comes up and takes off his cap.\n\n“You’ll not shift them like that, miss,” he says. “They’re bonded. My mother had one. There’s only one way it’s done.” He bends down, and picks up a stone, and turns it over in his fingers. “You’ve got to shout,” he says, not looking at her. “And throw. Till they’re frightened of you. It’s a kindness. Shut the gate, and don’t look back at ’em.”`,
        ],
        ask: "He holds out the stone. She’s taken it. You don’t believe she knows that she has. It’s snowing a little. Behind her there are seven geese, standing at ease, on one foot each, in the snow.",
        answers: [
          { label: "Take the stone out of her hand", tone: "righteous", reply: `You have to open her fingers. They’re like iron. “They did not even throw,” says Ruoxi. It’s so quiet that Uncle Teal politely moves off a little. “My elders. They said it, and they went in to breakfast. I heard the bar go across. I stood there, looking at the gate. I thought, somebody will come out. I thought it for quite a long time.”\n\nShe looks at her empty palm. You throw the stone as far as you can, over the wall and away, and nobody hears it land. “There is another way,” says Bai Ruoxi. “I do not know it. I will *find* it.” It’s the tone in which she takes passes.` },
          { label: "“You were on the other side of this once.”", tone: "neutral", reply: `“Yes.” The stone’s going round and round in her fingers. “It worked,” she says. “I went. I did not look back. I walked all night, I was so angry I was warm. I would have died if I had stood there.” She’s trying to be just. She always is. “Perhaps it *was* a kindness.”\n\nNot You has broken ranks. He comes up over the snow, on his flat feet, and gets hold of her bootlace, and pulls. She makes a sound as if she’d been hit low. The stone goes in her pocket. “No,” says Ruoxi. “No. It was *not*. What sort of people would... No. We are not doing that one.”` },
          { label: "“Uncle, you’d better put your cap on.”", tone: "demon", reply: `He sees your face, or hers, and he puts it on. He backs off a good way, for an old man. “I meant no harm, miss,” he says, and he didn’t. She nods to him. She’s very civil about it. She waits until he’s through the gate.\n\nThen she turns, and throws the stone. It hits the bronze boss in the middle of the Grand Gate of Cloudpeak dead centre, and the whole gate rings. It goes on ringing. Down the mountain dogs start to bark. Seven geese haven’t moved a feather. “That was for somebody else,” says Bai Ruoxi. She’s breathing as though she’d run. “Good. That is out of the way. Now we *think*.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Four Words",
      open: {
        place: WALL,
        pages: [
          `“Nobody walked with me,” says Bai Ruoxi. It’s the middle of the night, and she’s sitting on the end of your bed in full kit, with snow on her shoulders. “That is what was wrong with it. I have it now. Not that I had to go. I was *going* to go, I was too big for them. Nobody came as far as the end of the road.”\n\nYou sit up. She’s brought a map. She holds it upside down, and then the right way.\n\n“The Heron Flats,” she says. “All the wild ones stop there. Hundreds. They feed two nights, and they go over the sea.” Her finger comes down on it. “It is eleven li.”`,
          `You know that number. It’s how far she went, once, without any boots. She sees that you know. She goes on looking at the map.\n\n“So I take them. In the air. In front, where they can see me. And I put them down in the middle of it, and they will look about, and there will be somebody else to look at.” She rolls it up. “And then I have to say it. In the morning. Whatever it is that one says. I have been told to go, and I have told men to go. It is a thing you *bark*.” She scowls at the roll of paper as though it might be holding out on her. “I do not know how it goes, when you like them.”`,
        ],
        ask: "She’s still sitting there. “She carries two,” says Ruoxi. “If one of them is the tail. It is cold. You would have to look at my boots.” She stops. “I am asking,” she says.",
        answers: [
          { label: "“I’ll get my coat.”", tone: "righteous", reply: `She breathes out. You hadn’t known that she was holding it. “It is not until *Thursday*,” says Ruoxi. “There is a lot to do. The feathers have to come from up on the wind-side, and she wants a new spar.” But she’s not getting up. She’s smoothing out a corner of your quilt with one large scarred thumb.\n\n“I had thought you would say it was only geese,” she says. You ask her who’d ever say so. “I would,” says Bai Ruoxi. “Last year.” And she gets to her feet, and salutes you, in your nightshirt, with complete respect.` },
          { label: "“I know those boots. I trust them.”", tone: "neutral", reply: `She looks at them. They’re very plain boots. She’s resoled them twice herself, and she lines them up beside her bed at night with the toes to the door. “They are good ones,” she says. “I paid for them. The first thing that I ever bought.” She moves one foot, and the leather creaks.\n\n“Eleven li,” says Ruoxi. “It took me until morning. It should be the time it takes to boil an egg.” She thinks about that, there on the end of your bed, with snow melting down her neck. “I would like to see it from on *top*,” she says.` },
          { label: "“If I’m sick, it’s on your boots.”", tone: "demon", reply: `“If you are sick, you do it to the left,” she says immediately. “Hinge is on the right. Hinge has done nothing wrong.” And she’s grinning, it’s broken out over her whole face before she could get a guard on it, and she’s hit you on the shin through the quilt, to thank you.\n\n“Thursday,” says Ruoxi. “I want feathers. Big ones, from the wind-side. And something to chew. It will freeze your teeth.” She’s got as far as the door. “I would have gone alone,” she tells the latch. “I always have done. I thought that I would see what it was like to *ask*.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 2, use: "pinions to carry two" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "a tail spar that bends" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "something hot to chew, up there" },
      ],
      beside: { skill: "cooking", minutes: 25 },
      asides: [
        {
          id: "ruoxi_u3a",
          line: `I am practising. Listen. “Squad. You are relieved.” No. “You have served with...” No! *She hits the pepper so hard that it jumps.* That is a *funeral*. They are only going to the *sea*.`,
          replies: [
            { say: "What would you have wanted to hear?", back: `“Mind the ice.” *It’s out before she has thought. She stands there holding the pestle.* That is all. It was icy. Somebody might have said to mind it. ...That is a stupid thing to want for this many years. Turn the meat.` },
            { say: "Say it to me. I’ll be Boots.", back: `You are not ill enough. *You cough. She folds her arms, and looks down her grazed nose at you.* “Boots. You are a disgrace. You are the best flier that I have.” *A silence.* That was easy. Why was that one easy?` },
          ],
        },
        {
          id: "ruoxi_u3b",
          line: `Aunt Hu wrote. I asked her how she does it. The kitchen boys go off to be soldiers, one a year. She has had thirty. She said, “You put something in their pocket. Then you shout at them about their scarf.”`,
          replies: [
            { say: "Geese have no pockets.", back: `I *know*. I lay awake on it. *She’s cutting the strips very evenly.* They have got no scarves either. I could make scarves. I have wool. Seven, long ones, that... *She looks at the knife.* No. They would drown. It is hard, this. It is not like war.` },
            { say: "Did she put something in yours?", back: `She was asleep. Nobody had told her. *She’s silent through a good deal of chopping.* She wrote that she got up in the morning, and set out my bowl. She has never forgiven them for the bowl. I did not know that until yesterday.` },
            { say: "Shouting you can do.", back: `Yes! *She’s quite cheered up.* I am going to shout about the wind, and Hinge’s feet, and about eating things that are shiny. That will fill the first part. *She holds up a strip, squints through it, and eats it.* It is only the last part.` },
          ],
        },
      ],
      make: {
        kind: "fish",
        title: "Breakfast at the Heron Flats",
        start: `We are down. We are alive. It is not light yet. There are four hundred geese out there, and mine have not eaten. Give me the line. Keep your voice low.`,
        mid: [`One for General. He goes first. He would only sulk.`, `Your hands are blue. Here. Put them in my coat. There is a pocket. There are seven.`, `Somebody out there answered Hinge. Listen. That was not one of ours.`, `Not You has had two. Let him.`],
        splendid: `All of them full, and three to spare. They will go over the sea like cannonballs. *She counts beaks once more, though it’s hardly light enough to.* That is the pocket. I have put something in the pocket.`,
        fair: `It went round. Left gave his to Right. I never taught them that. *She rubs her wet hands on her knees.* I did not teach them any of the good ones.`,
        poor: `Two. Small. *She tears them carefully in seven with her thumbs.* Mine can have the tail. No, they are looking at me. All right. We *all* eat. I have some jerky. Nobody is to tell Aunt Hu.`,
      },
      close: {
        place: POND,
        pages: [
          `It gets light the way it does out there, all at once and from underneath. The whole Flats is geese. They’re grey, and muttering, and steaming, to the edge of the world. Ruoxi stands up. Her seven fall in.\n\nShe goes down the line. She looks each one of them in the eye. “It is cold over the water, so stay close. Do not eat shiny things. Hinge, *feet*.” Her voice is quite good. “General. You are not a general. It’s only a name. Listen to the old ones.” She comes to the end. Not You has mud on his beak. She bends down and wipes it off with her thumb.`,
          `A creak goes through the flock, like a great door. Far out on the ice, the first of them are up. The noise begins to come towards you. All seven of hers have their necks stretched out to it. You can see it running through them like wind through barley. They’re shaking.\n\nThen they look at her. They’re waiting to be told. Bai Ruoxi has her fists shut at her sides. She opens her mouth, and nothing comes. She’s looking at you.\n\nHer elders did it in four words. You’ve got about that many.`,
        ],
        ask: "“Say it,” she gets out. “You say it, and I will say it after you. I will *bark* it. What is it?”",
        answers: [
          { label: "“Come back in spring.”", tone: "righteous", reply: `“COME BACK IN SPRING!” roars Bai Ruoxi, and seven pairs of wings go open, and the whole of the Heron Flats gets up at once with a sound like the end of the world. When you can see again the sky’s full, and you can’t tell which are yours.\n\nNo. You can. There’s one on the end, going sideways.\n\nShe stands there until there’s nothing at all to look at. Then she finds you’ve got her hand; and you find that it’s hung inside her coat, in the end pocket, in the warm, with hers. You go home on foot. It’s eleven li. The wooden goose rides on your two backs. “They can *do* that,” she says, somewhere about the fourth. “It is allowed. You can just say it to people, {name}.” And, further on, “I am going to leave the gate open. Only a bit.”` },
          { label: "“You did well. Go.”", tone: "neutral", reply: `“YOU DID WELL,” says Ruoxi. It cracks straight down the middle. “*GO!*” And they go, all seven, off the left foot, just as she taught them, and the whole of the Heron Flats goes up round them with a sound like the end of the world.\n\nOne comes back. He comes in low, sideways, out of all that racket, gets hold of her bootlace, and gives it one good pull. Then he’s off again, late, running on the air.\n\nYou go home on foot, with the wooden goose across your two backs, eleven li. Her bootlace trails the whole way. She won’t have it tied. At the gate she stops. “Nobody ever said that one to me,” she says. You say it to her. She takes some time over it. “Hm,” says Bai Ruoxi thickly. “Yes. It is good. Say it again, {name}. I was not ready.”` },
          { label: "“Mind the ice. Go!”", tone: "demon", reply: `You see it go in. Her whole face crumples up like a girl’s. And then she throws back her head. “MIND THE *ICE*!” bellows Bai Ruoxi, at four hundred geese, and at a gate in Frostveil, and at whoever else might be listening. “GO!” And they go, all of them, with a sound like the end of the world. There’s one on the end, late, sideways, and *flying*.\n\nShe’s howling. She’s laughing as well, you’re nearly sure. It’s like being embraced by a barn.\n\nYou go home on foot, eleven li, with the wooden goose across your two backs. It’s slippery. At every bad place she puts out an arm in front of you like a gate. “Mind the ice,” she says. She says it nine times. The tenth time, {name}, it’s you who says it, and she stops dead in the road, and lets you hold her elbow.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Big Goose",
    glyph: "雁",
    look: [
      `Twelve feet of wood, leather and vulture quill, hung from the beams above the gate stair. She has a kind face. There’s an arrow pointing to it.`,
      `The ribs are worn smooth where two people have been. Disciples who are afraid of the high wall are told to go and lean on her for a bit.`,
      { by: "3c", say: [`Under her the gate stands open, about the width of a goose. Nobody’s allowed to shut it.`, `A chewed bootlace is tied round her neck, like a medal. It’s been saluted.`, `Someone has painted on her side in large, fierce letters: MIND THE ICE. It’s there in every season.`] },
    ],
    lifts: ["fishing"],
    art: "A huge wooden goose with spread wings hanging from the dark beams of a mountain gatehouse by ropes: light bamboo ribs, dark leather and long grey quills, twelve feet across, with a simple carved kind face and patched repairs, two harnesses inside the ribs. Below it a tall gate stands open by a narrow gap, snow light coming through, and in the fresh snow on the sill a line of webbed footprints. A pair of plain boots side by side, a coil of worn rope, thumbed gloves on a peg. Far off in the pale winter sky a wedge of wild geese. No people. Quiet, wide, tender, funny.",
  },
  ends: [
    "In the first ice the Sovereign and Bai Ruoxi flew eleven li to the Heron Flats inside a wooden goose, with seven real ones behind. There the seven were dismissed, in four words: come back in spring. They walked home.",
    "In the first ice the Sovereign and Bai Ruoxi flew eleven li to the Heron Flats inside a wooden goose, with seven real ones behind. There the seven were dismissed, in four words: you did well, go. They walked home.",
    "In the first ice the Sovereign and Bai Ruoxi flew eleven li to the Heron Flats inside a wooden goose, with seven real ones behind. There the seven were dismissed, in four words: mind the ice, go. They walked home.",
  ],
  later: [
    {
      who: "ruoxi",
      talk: {
        id: "ruoxi_ul_goose",
        line: `A fisherman from the coast came by. He saw geese. Four hundred. Usual sort of mess, he said. But at one end there were seven in a perfect line, and when the rest turned, those seven *wheeled*. He thought he had been drinking.`,
        replies: [
          { say: "You taught them that.", back: `I did. *She’s sitting up as if somebody were pinning something to her.* I asked about the one on the end. He said, “What, the one going the wrong way?” I bought him his dinner. I bought him *two* dinners.` },
          { say: "Do you miss them?", back: `Yes. *There’s no run-up to it at all.* I said it in one. Did you see? I have been working on it. I still do inspection. I look at the disciples, one by one, in the eye. They have all started to stand better. One of them asked if he was ill.` },
        ],
      },
    },
    {
      who: "ruoxi",
      talk: {
        id: "ruoxi_ul_recruit",
        line: `A boy left the squad today. Going home, to his mother’s farm. Good boy. No wrists. He bowed, and I walked with him. To the end of the road. He kept looking at me. He thought that he was under arrest.`,
        replies: [
          { say: "What did you tell him?", back: `I shouted about his scarf. Then I put a dumpling in his pocket. *She frowns down at her own hands.* It went well, until he sat on it. He wrote to me from the first inn. He says that he is going to have it framed.` },
          { say: "Will you do that for all of them?", back: `Yes. It is an order now. I wrote it up. “Nobody leaves by themselves.” Four words. *She looks at it in the air in front of her for a moment, and it seems to satisfy her.* I am getting good at those.` },
        ],
      },
    },
    {
      who: "hanfeng",
      talk: {
        id: "hanfeng_ul_goose",
        line: `She had me mind a goose, kid. Said it was guard duty. I told it things I’ve not told my own reflection. And it listened. Then it was sick in my hat. Best confessor I’ve ever had, that bird. No advice.`,
        replies: [
          { say: "Do you want one of your own?", back: `Me? No. *He finds something to look at in the bottom of his gourd.* I’ve put a bit of bread on the sill. It’s stale. It was only going to the pigs. If something was passing, that’s its own affair.` },
          { say: "Did you see her fly?", back: `Whole barracks did. We were behind the water butts. She’d said she’d flog anybody who looked. *He scratches his chin, and he’s smiling into his collar.* Two hundred men, and not a cough. And when she went *up*, kid... Well. There was a bit of grit about.` },
        ],
      },
    },
  ],
};
