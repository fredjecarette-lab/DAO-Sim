import type { SeasonWriting } from "./types";

/** Yao Ling’s seasons. */
export const SEASONS_YAOLING: SeasonWriting = {
  id: "yaoling",
  turn: {
    winter: `*She yawns enormously in the middle of a word, and a frost-curled leaf drops out of her hair.* “Mm-hm. Winter. Everything’s asleep, Sunlight: the roots, the bulbs and about half of me.” *She tucks her cold hands up your sleeves without asking.* “When I was a sprout I slept straight through it. Now I stay up, because people do interesting things in winter.” *Another yawn.* “Like you. You’re interesting.”`,
    spring: `“Spring! Spring, spring, spring!” *She spins barefoot on the terrace, and every bud within ten paces pops open at once.* “Sorry! Sorry. That happens.” *She grabs both your hands.* “Three hundred springs and it never gets old, Sunlight. Everything wakes up and says ‘where am I?’ and the answer’s always ‘here!’” *She beams.* “Come and say good morning to the seedlings. They’ve been asking.”`,
    summer: `*She is lying in the irrigation channel fully dressed, only her face above the water.* “Hello, Sunlight. Summer’s here.” *She blows a bubble.* “I’m not lazing. I’m drinking. Through my feet. It’s very efficient.” *She squints up at you.* “Your shadow’s lovely. Stand there a bit longer? Mm-hm, just there.” *Aside, to a plant:* “See? I told you he’d be useful.”`,
    autumn: `*Golden dust glitters off her shoulders when she waves.* “Don’t mind that! It’s autumn. It just happens, like sneezing.” *She brushes some off your sleeve, then gives up.* “Everything’s ripe, Sunlight. Seeds packing their bags, leaves going home.” *A rare quiet look, three hundred years deep.* “Autumn isn’t sad, you know. Everyone thinks so. It’s only the world putting things away carefully.”`,
  },
  outfits: {
    winter2: `A moss-green quilted jacket over emerald skirts, a leaf-green wool scarf, bare toes peeking from straw sandals; tending sleeping seedlings in a paper-walled herb house, snow outside.`,
    spring: `A light emerald gauze dress, blossoms and fresh sprouts woven through her loose hair, a flower basket on her hip, barefoot among herb terraces in full spring bloom.`,
    spring2: `A broad lotus-leaf hat and a short straw rain cape over a pale green dress tucked up at the knees, splashing barefoot through puddles in a rainy bamboo grove.`,
    summer2: `A sleeveless jade-green wrap top and short pale-green skirt, little bells at her ankles, sitting in a cool mountain stream with herbs drying on the rocks beside her.`,
    autumn: `An ochre-and-green layered robe embroidered with lingzhi rings, a satchel of autumn mushrooms, golden spore dust glinting in her hair; in a bamboo forest gone amber.`,
    autumn2: `A deep forest-green festival dress with gold lingzhi embroidery, a crown of red autumn leaves, barefoot and dancing by a harvest bonfire on the herb terrace at dusk.`,
  },
  festival: {
    title: "Seed Lanterns on Lingzhi Cliff",
    painting: `A sheer cliff ledge high above the Emerald Bamboo Sanctuary at night: barefoot Yao Ling in emerald gauze and the Sovereign release small bamboo-paper lanterns, seeds trailing from them, the lantern-lit river winding far below.`,
    pages: [
      `*On lantern night the whole Emerald Bamboo Sanctuary floats its lights down the river between the bamboo, a thousand of them from the alchemists’ halls alone.* *Yao Ling does not take you to the river. She takes you up.* *She climbs the cliff above the valley barefoot, a basket on her back, finding toeholds you cannot see, chattering the whole way.* “Keep up, Sunlight! Mind that root, he’s grumpy. Mm-hm, good, nearly there.” *The ledge at the top is barely three paces wide, and from it the lantern river looks like a string of beads.* *She pats the rock with real affection.* “This is me. Well. This is where I was. I grew right here.”`,
      `*She sits with her feet dangling over three hundred paces of nothing and unpacks the basket.* “For two hundred years I watched the lantern night from this ledge. Every year. I couldn’t go down. Mushrooms don’t have legs.” *She hums, quite cheerful about it.* “The first year I had legs I ran down to the river, and a man tried to buy me for a pill.” *Out of the basket come little lanterns of bamboo paper, each with a pinch of seed stuck in its base with sap.* “So I made my own festival. When the candle burns down, the bottom burns through, and the seeds fall wherever the lantern’s drifted. Cliffs. Ledges. Places nobody can reach.” *She beams.* “So something grows where nobody picks.”`,
      `*She holds each lantern up to her face before she lights it and whispers to the seeds inside, a different thing to every one.* “You’re going east. Be brave, it’s windy. You’re going to the waterfall, lucky thing.” *From far below, faint, a bamboo flute is playing somewhere along the river, and the leaves in her hair rustle though there is no wind.* *She sets the first lantern loose. It wobbles off the ledge, catches the warm air rising from the valley and climbs.* “Mm-hm! There it goes.” *She lights a second and puts it into your hands, her fingers sticky with sap.* “Now you, Sunlight. Whisper first. They grow better if they know what they’re for.”`,
    ],
    ask: `“Mm-hm! Now tell the seeds what you wish, Sunlight, so they know what to grow into. What are you wishing for?”`,
    wishes: [
      {
        label: "A rich harvest on every Cloudpeak terrace",
        reply: `“Oh, good, an easy one!” *She leans over and whispers to your lantern too, for good measure.* “I’ll have words with the terraces when we get home. Spirit grass grows twice as fast if you tell it the sect needs it.” *She watches the lantern climb.* “It likes being needed. Everything does.” *A small, pleased nod.* “You’ll have so much to sell, Sunlight, Zhao Linyu will cry.”`,
      },
      {
        label: "Roots deep enough to hold in any storm",
        reply: `*She tilts her head and looks at you, the way she looked at you the day she came over the wall.* “But your roots are deep already. Old ones. Much older than you look.” *She says it simply, as a herbalist names a plant.* “Deep roots aren’t afraid of wind, Sunlight. Wind only shakes the leaves. Roots are only ever afraid of being dug up.” *She pats your knee.* “And nobody is digging you up. I won’t let them.”`,
      },
      {
        label: "That she grows wherever she chooses",
        reply: `*Every leaf in her hair goes still.* “Wherever I choose.” *She watches your lantern drift out over the cliffs where she once grew, a small light going away.* “Nobody’s ever wished that for me. They wish me into pills. Long life, a good breakthrough, a cure.” *She wipes her eyes with the back of a sappy hand.* “Mm-hm. That’s the nicest thing anyone’s ever said to a mushroom.”`,
      },
    ],
    close: `*The lanterns drift away over the dark cliffs one by one, and now and then a tiny scatter of seed falls glinting from one into the night.* *When the basket is empty she finds one more lantern at the bottom, unlit, and presses it into your hands.* “That one’s yours. Plant it somewhere only you go. Then something will be waiting there for you.”`,
    keepsake: {
      name: "Yao Ling’s Seed Lantern",
      desc: `A little bamboo-paper lantern, never lit, with a pinch of spirit seed stuck in its base with sap. She whispered to the seeds first. Plant them somewhere only you go.`,
      icon: `A small unlit lantern of pale bamboo paper, a pinch of green seeds glued with amber sap in its base, a leaf tied on.`,
    },
  },
  boudoir: {
    winter: [
      `Curled sleepily by a crackling fire in a paper-walled herb house among dormant pots, in a cream lace bralette and high-cut briefs, a thick white fur throw slipping open off one bare shoulder, frost ferns on the screens.`,
      `Sitting in a steaming wooden tub of herbal water by a snowy window, in a short emerald lace slip patterned with leaves, soaked and clinging, her toes resting on the rim, the first snow falling beyond.`,
    ],
    spring: [
      `Lying among blossoming herbs on the terrace at dawn in a pale-green lace teddy under an open gauze robe embroidered with peony buds, dew beading her skin, tiny vines curling round her ankles.`,
      `Laughing in the spring rain in a bamboo grove, soaked through, in a spring-green lace dudou patterned with lingzhi and high-cut lace briefs, a sheer wrap skirt open at one side, hair full of wet petals.`,
    ],
    summer: [
      `Lying on her front in a lotus pond in summer heat, in a jade lace bralette and high-cut briefs, a sheer jade wrap loose at her hips among wide floating leaves, a pink lotus behind her ear.`,
      `Sitting beneath a thin waterfall in a hidden fern pool, in a white lace camisole edged with green and short lace drawers, soaked transparent, droplets on her bare shoulders, sunlight through ferns.`,
    ],
    autumn: [
      `Sitting on a moonlit bed of moss among golden ginkgo leaves, an amber velvet robe sliding down her back over a gold lace bralette and briefs, golden spore dust glittering on her bare shoulders.`,
      `Curled in a hammock strung between bamboos under an autumn moon, a russet lace bralette and high-cut briefs under an open sheer olive-green robe, gold dust in her hair, red leaves falling round her.`,
    ],
  },
  nights: {
    winter: {
      title: "Wake Me for the Snow",
      pages: [
        `*The herb house on the terrace is the warmest place in Cloudpeak tonight, because she has banked the fire for her seedlings and forgotten to go to bed.* *Yao Ling is curled up beside it among the sleeping pots, in a cream lace bralette and high-cut briefs, a thick white fur throw round her that keeps slipping open off one bare shoulder, and she is losing a long battle with her eyelids.* “Sunlight! You came.” *A yawn swallows the rest.* “Sorry. Winter.” *The leaves in her hair have curled tight against the cold, and her fingers, when she catches your hand, are chilly as dew.* “Sit. Sit here. You’re warm. Everything’s asleep but us and the fire, and the fire’s only pretending.”`,
        `*She burrows against your side, fur and all, and talks into your shoulder.* “When I was a mushroom I slept through every winter. Two hundred of them. You go small and slow, and you dream about rain.” *Another yawn.* “It was lovely. Mm-hm. Except once.” *She goes quiet for her, which is to say she pauses.* “Once I slept too deep. When I woke up, the swamp was a valley. The woodcutters who used to sit under my cliff were gone. Their grandsons were gone. There was a village I’d never seen.” *Her cold fingers tighten on yours.* “I’d been watching them for years, Sunlight. I liked them. And I slept, and missed all of it.”`,
        `*Later she wriggles out of the fur, announces that she has a remedy, and drags you to the wooden tub by the window, already steaming with ginger, pine needles and something that smells of mint and starlight.* “Keeps the sap moving. Stops me nodding off. My own recipe.” *She climbs in wearing a short slip of emerald lace patterned with leaves, which the water soaks at once, and sits with her toes propped on the rim and her chin on her knees.* *Beyond the paper window, snow has begun to fall: slow, thick, silent.* *She does not see it. She is watching the steam, and her eyes keep closing.*`,
        `“Do you know,” *she says drowsily,* “I’ve never seen it start? The snow. Three hundred winters.” *She trails a hand in the water.* “I always fall asleep first. I sit up, I drink the tea, I pinch myself, and in the morning it’s all white and I missed the beginning again.” *Her voice gets smaller.* “That’s what I’m frightened of, really. Not the cold. That I’ll close my eyes for a moment, and when I open them it’ll be a hundred years, and everyone will be gone, and the snow will have started without me.” *She looks up, sleepy and solemn.* “You’re interesting, Sunlight. I don’t want to miss you.”`,
      ],
      ask: `“If I fall asleep, will you wake me when the snow starts? And if I ever sleep a long, long time… will you still be here when I wake up?”`,
      answers: [
        {
          label: "Wake her now: it has already begun",
          reply: `*You turn her chin gently towards the window.* *She looks. Her mouth falls open.* “Oh,” *she breathes.* “Oh, it’s started. It’s starting. Right now, look, Sunlight, that one, and that one.” *She scrambles up in the tub, slip dripping, nose almost against the paper.* “I’m awake for it. I’m awake!” *She watches for the time a seed takes to swell, utterly still, as if the flakes might stop if she blinked.* *Then she turns and throws her wet arms round your neck.* “You saw it first and you waited for me. You didn’t tell me so I’d see it myself.” *A hiccup of a laugh.* “That’s the best present. That’s three hundred winters’ worth.”`,
        },
        {
          label: "Wake her the interesting way, every time",
          reply: `*She blinks at you over her knees.* “The interesting way?” *You lean over the rim and show her: a kiss to the eyelid, a kiss below the ear, a kiss at the corner of a sleepy mouth.* *Her eyes are very open now.* “Oh. Mm-hm. That would work.” *She thinks about it with great scientific seriousness.* “Shen Lian’s notes say repeated stimulus is the most reliable method.” *She tips her face up, and her lashes flutter closed on purpose.* “I think I’m dozing off again, Sunlight. Terribly. You’d better test it. For science.”`,
        },
        {
          label: "I’m patient. I slept a long time once, too",
          reply: `*She opens her eyes properly.* “You have?” *You tell her only a little: a long dark you do not explain, and a morning when the world had gone on without you.* *She tilts her head like a sprout leaning toward light, which for her is a great deal of quiet.* “So you know.” *She reaches out and lays a damp hand flat on your chest, over the old roots she can always smell on you.* “Then I won’t be frightened. If I sleep a hundred years, you’ll be cross, and you’ll wait, and you won’t let them dig me up.” *She yawns.* “And I’ll wake you too, Sunlight. We’ll take turns.”`,
        },
      ],
      close: `*She stays awake until the whole terrace has gone white, and then a little longer, out of stubbornness.* *She falls asleep at last in the warm bed of the herb house with her cold feet against your legs and her curled leaves slowly unfurling in your warmth.* *In the morning the snow lies a hand deep on every pot, and she wakes to find you still there, exactly where she left you.* “Mm-hm,” *she says, satisfied, and goes back to sleep.*`,
    },
    spring: {
      title: "Her First Spring",
      pages: [
        `*She cannot sleep in spring; she never can.* *Long before dawn she drags you out to the herb terrace to watch the buds open, and lies down among them in a teddy of pale-green lace under an open gauze robe embroidered with peony buds, so sheer it is barely a suggestion, arms flung out, dew beading on her skin.* *Wherever she touches the ground, things grow. A vine has already found her ankle and is curling round it like a cat.* “Shh, Sunlight. Listen.” *She grins up at you.* “That’s the peonies. They’re terribly noisy. Every year they act as though nobody’s ever bloomed before.” *She sighs with deep contentment.* “I love them for it. Lie down. You’re blocking the sky.”`,
        `*You lie down beside her, and the dew soaks through your robe at once, and she laughs at your face.* “Do you want to hear my first spring? The first one as a person?” *She doesn’t wait.* “I did it out of spite. Foragers had picked my brothers and sisters off the cliff all winter, and I was so cross I grew legs.” *She wiggles her toes in the air, delighted with them still.* “Then I walked straight down into the herb market to give them a piece of my mind. I didn’t know about clothes. Nobody had told me about clothes.” *She dissolves into giggles.* “A grandmother put her shawl round me and fed me a steamed bun. I thought humans were all like her. For about a week.”`,
        `*At first light the rain comes, soft and warm, and she leaps up shrieking happily and runs for the bamboo grove, and you follow her into the green.* *She has stopped at her little hut on the way, and when you catch up she is laughing under the dripping bamboo in a dudou of new green lace patterned with lingzhi and briefs to match, a sheer wrap skirt open at one side and clinging wet to her legs. The gauze was too thin for rain, she explains, as if this makes perfect sense.* *Petals from the terrace are stuck in her wet hair.* “Isn’t it wonderful? Everything’s drinking!” *She tips her face up into the rain with her eyes shut and her mouth open, catching it.*`,
        `*When she opens her eyes she is looking at you instead, and something older than the giggles is in her face.* “I can smell your roots, Sunlight. I always could.” *She steps closer through the wet ferns.* “They’re older than the valley. Older than the swamp. Older than the cliff I grew on.” *Rain drips from her chin.* “You’ve seen so many springs. More than me. And you never talk about any of them.” *She takes your hand and presses it flat against the trunk of the nearest bamboo, the way she shows seedlings where the sun is.* “I showed you my first. It’s only fair.”`,
      ],
      ask: `“Tell me your first spring, Sunlight. The very first one you remember. I showed you mine.”`,
      answers: [
        {
          label: "This one. The first that counts is with you",
          reply: `*She opens her mouth to protest that it isn’t fair, that it’s cheating, that you must remember further back than that.* *Then she sees your face and shuts it again.* “This one,” *she repeats.* *The rain patters on the bamboo above you.* “You mean it. You actually mean it.” *Her leaves rustle all at once, loudly, and she goes pink to the tips of her ears.* “Mm-hm. Well. That’s very good soil, Sunlight. That’s the best soil anyone’s ever planted me in.” *She hides her face in your wet robe.* “Don’t look. I’m blooming. It’s embarrassing.”`,
        },
        {
          label: "A spring for a kiss, one for each year",
          reply: `*Her eyes go wide and then calculating, which on her is enchanting.* “One kiss for one spring.” *She counts on her fingers, runs out, and looks at you with enormous suspicion.* “How many springs have you got, exactly?” *You decline to say.* “That’s not fair! I can’t budget!” *She considers the problem very seriously, rain running down her nose.* “Mm-hm. All right. I’ll pay in advance. Then you have to tell me.” *She stands on tiptoe and starts, counting aloud between kisses, and loses count at nine, and doesn’t mind.*`,
        },
        {
          label: "A peach tree, in a courtyard I knew once",
          reply: `*You tell her about a peach tree. Only the tree: the courtyard it stood in, young people arguing underneath it about a sword form, somebody spilling tea, the petals coming down on all of them. You do not say when, or whose courtyard it was.* *She listens with her hand still pressed over yours on the bamboo, and sniffs, very delicately.* “Your tree smells of smoke,” *she says softly.* *You say nothing, and she does not ask. Mushrooms know about things that are under the ground.* *She wriggles her bare toes and thinks about it.* “Peach trees grow back, Sunlight,” *she says at last.* “From the root. If the root lives.” *She squeezes your hand.* “Yours lived.”`,
        },
      ],
      close: `*The rain stops by mid-morning, and the whole grove steams in the sun.* *You find your way back up to the terrace eventually, soaked, petals in both your hair, and every bud you pass on the way has opened.* *She falls asleep at noon in a patch of sun among the seedlings, curled like a cat, and does not wake till dusk. Spring, she says afterwards, is tiring. Somebody has to do all that growing.*`,
    },
    summer: {
      title: "Picking Season",
      pages: [
        `*The heat lies on the valley like a lid. Even the bamboo droops.* *Yao Ling has given up on dignity entirely. She lies on her front in the lotus pond below the terrace, in a jade lace bralette and high-cut briefs, a sheer jade wrap knotted loose at her hips, her bare back to the sky, a pink lotus tucked behind one ear and her chin propped on a lily pad.* “Hello, Sunlight.” *A droopy wave.* “I’m wilting. Don’t look, it’s undignified.” *She drinks a great deal of pond, apparently through her skin.* “Mm-hm. Better.” *Then, from the path above, comes the sound of voices and the creak of baskets, and she goes perfectly still in the water.*`,
        `*The foragers pass along the terrace path, chatting, sickles at their belts, and go on down the valley.* *She does not move until their voices are gone. Then she lets out a breath.* “Picking season,” *she says, too lightly.* “Every summer. Everything’s ripe, so everyone comes up with baskets. They’re very nice people. I know most of their names.” *She rolls onto her side, and her arm comes up out of the water, and the pale ring-shaped scar is there on it, the one you have kissed.* “I still hide, Sunlight. Every year. I hear a basket creak and I’m two hundred years old and on a market stall again.” *She looks at it.* “It aches more in summer.”`,
        `*She climbs out of the pond, wrings out her hair, and takes your hand.* “Come. I’ll show you where I go.” *Up the gully, behind a curtain of ferns, a thin waterfall spills into a pool so cold it makes you gasp.* *She has changed on the way, into a camisole of white lace edged with green and short lace drawers, which the spray soaks transparent the moment she steps under the falls.* *She sits on the ledge beneath the water with it drumming on her shoulders, droplets beading her skin, eyes shut.* “Nobody comes here. The ferns don’t let them.” *She opens one eye.* “I’ve spent every picking season here for eighty years. I bring a book. I bring snacks.” *A small laugh.* “It’s very nice. It’s still hiding.”`,
        `*You sit on the ledge beside her under the cold rush of the water.* *She leans her head on your shoulder.* “You said I was a person. The very first day. You were the first one who ever said it.” *The waterfall roars softly around you.* “I believed you. I do. I’m a person. I’ve got a room and a terrace and a sect, and a seat at council where Gu Wen tells me to wear shoes.” *Her fingers trace the scar.* “But the old fear doesn’t know I’m a person. It’s still a mushroom. It hears baskets and it goes small.” *She looks up at you, wet and earnest.* “I can’t pull it up, Sunlight. I’ve tried. It has deeper roots than I do.”`,
      ],
      ask: `“I’m a person now. You said so. So why do I still hide when I hear baskets? Tell me what to do with an old fear that won’t wither.”`,
      answers: [
        {
          label: "Hide here with me, as long as you like",
          reply: `*She blinks water out of her eyes.* “You’re not going to tell me to be brave?” *You tell her no. She has been brave for three hundred years. If she wants to hide behind a waterfall every summer for the next three hundred, you will bring the snacks.* *She stares at you, then bursts into wet, helpless laughter.* “The Sovereign of Cloudpeak. Hiding behind a fern curtain. From foragers.” *She wipes her eyes.* “Mm-hm. That’s it, then. It isn’t hiding any more if you’re here. It’s a picnic.” *She leans into you under the falls.* “I’ll bring the good snacks.”`,
        },
        {
          label: "Walk out among them with me, tomorrow",
          reply: `*She sits back on her heels in the dirt and thinks with her whole face.* “Out. Among the baskets.” *You tell her: tomorrow, at noon, with you beside her, she will walk down the terrace path barefoot and greet every forager by name, and you will see which of them dares to look at her like an ingredient.* *Her old eyes show, then hide.* “None of them would. Not with you there.” *A slow breath.* “That’s the point, isn’t it? To see none of them would.” *She looks at her scar, then at you, and her chin lifts.* “All right. Noon. But I’m bringing the grumpy root. He bites.”`,
        },
        {
          label: "Plant it. Old fears make good compost",
          reply: `*She tilts her head, the herbalist arriving behind her eyes.* “Compost.” *You remind her what she tells every seedling: nothing on the terrace is wasted. The fear is old, and it is hers, and it kept her alive on that cliff. Let it rot down and feed something.* *She looks at you with the old eyes she usually hides behind the young ones.* “The foragers’ children,” *she says slowly.* “Nobody teaches them which plants are awake. They pick everything.” *Her eyes brighten.* “I could teach them. Every summer. What not to pick, and why.” *She squeezes your hand under the water.* “Mm-hm. Then the fear would be useful. That’s much better than gone.”`,
        },
      ],
      close: `*She stays under the falls until her lips are blue and she is laughing about it, and then you carry her out into the evening warmth, and the ferns close behind you like a curtain drawn.* *The heat breaks after dark. Somewhere above, on the terrace path, a forager’s basket creaks, and she does not even hear it.* *At dawn she is asleep on the moss with the pink lotus still behind her ear.*`,
    },
    autumn: {
      title: "A Ring a Year",
      pages: [
        `*Autumn has turned the bamboo amber and laid a carpet of yellow ginkgo over the moss bed in the grove where she sleeps on warm nights.* *Yao Ling sits in the middle of it in an amber velvet robe that has slid all the way down her back over a gold lace bralette and briefs, and she glitters.* *Fine golden dust drifts off her shoulders with every breath, sparkling in the moonlight, settling on the leaves, on the moss, on you.* “Don’t laugh!” *She is already laughing.* “It’s spores. It happens every autumn. I can’t stop it.” *She sneezes, and a little gold cloud puffs out around her.* “Shen Lian says it’s like a peacock. I say it’s like sneezing. It gets in everything, Sunlight. Everything.”`,
        `*She brushes uselessly at your sleeve.* “There. Now you’re sparkly too. Sorry.” *She does not look sorry.* *She pulls the robe back up over one shoulder, then forgets about it.* “Every autumn I grow a ring. Inside. Like a tree. That’s how I know how old I am.” *She counts on her fingers out of habit, though she knows the answer.* “Humans have birthdays. Shen Lian gives me one every year on a different day, because she can never decide when, and Gu Wen gives me shoes.” *She giggles.* “I give them to the sprouts. Little shoes make lovely pots.” *Then, quieter:* “I’ve never had a day. Only a ring.”`,
        `*Later the moon climbs above the bamboo, and she leads you to the hammock strung between two old stems at the edge of the grove.* *She has shed the amber velvet somewhere among the ginkgo. Now she wears russet lace across her breasts and hips beneath an open robe of sheer olive-green, and she curls into the hammock and pats the space beside her.* *Red leaves drift down around you as it sways. A little gold still sparkles in her hair.* “Mm-hm. This is the best place in autumn. You can feel the whole grove putting itself to bed.” *She rests her head on your chest and listens, as she listens to roots.* “Your heart’s very slow, Sunlight. Like an old tree’s.”`,
        `*She is quiet for a while, the hammock rocking.* “I was thinking,” *she says,* “that if I had a day, I could do things on it. Like people. Wake up and say ‘it’s my day’ and have someone make me a bun.” *She traces a pattern on your chest.* “But I can’t pick it myself. I tried. I picked the first day of spring, and that felt greedy. I picked a random day in summer, and forgot it.” *She tilts her head up to look at you, gold dust on her lashes.* “It ought to be chosen by someone who’d remember it. Someone who’d still be there every year to make the bun.” *Her leaves rustle.* “Someone with very old roots.”`,
      ],
      ask: `“Humans get a birthday. I only get a ring. Will you choose a day for me, Sunlight? Any day. Then it’s mine.”`,
      answers: [
        {
          label: "The day she came over the Gate’s wall",
          reply: `“The wall!” *She sits up so fast the hammock nearly throws you both out.* “The day I climbed the wall instead of waiting for the gate?” *You tell her: that is the day she chose to stop being picked at, and to start being somewhere.* *She stares at you.* “That’s not the day I was born. That’s the day I…” *She stops, working it out.* “That’s the day I started.” *Her eyes fill, gold sparkling on the tears.* “Mm-hm. Yes. That one.” *She lies back down, very pleased.* “You have to make the bun. A big one. With red bean.”`,
        },
        {
          label: "Every autumn night she glitters like this",
          reply: `*She bursts out laughing, and a cloud of spores goes up around you both.* “Every night? That’s not a birthday, Sunlight, that’s a whole season!” *You tell her you are greedy, and that anything which makes her sparkle deserves celebrating.* *She blushes from her ears to somewhere under the russet lace.* “Then you’ll be covered in gold dust for two months.” *She slides one bare leg over yours, and the hammock sways.* “Every night. Mm-hm. I accept. But you have to celebrate properly.” *A wicked little pause.* “Shen Lian’s notes have suggestions.”`,
        },
        {
          label: "She should choose it herself. It’s hers",
          reply: `*Her face falls, just a little.* “But I tried.” *You tell her to try once more, now, without thinking, the first day that comes to mind.* *She shuts her eyes, gold on her lashes.* “The morning the dew settled on the terrace and you got soaked to the knees, and I kissed you, and forgot what I was going to say.” *She opens her eyes, astonished at herself.* “That one. It came straight up, like a sprout.” *She beams.* “Mm-hm. I chose it. Not the Script, not Shen Lian. Me.” *She settles back against you.* “You still have to make the bun.”`,
        },
      ],
      close: `*The hammock rocks gently long after the talking stops.* *Red leaves gather in the folds of the olive robe, and the gold dust settles over both of you like the first frost, glittering in the moonlight.* *In the morning you are still sparkling, and so is the hammock, and so, Shen Lian reports at breakfast with great satisfaction, is half the grove.* *Yao Ling eats three buns. She says one of them was practice.*`,
    },
  },
};
