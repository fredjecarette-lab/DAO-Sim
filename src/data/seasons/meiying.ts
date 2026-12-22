import type { SeasonWriting } from "./types";

/** Mei Ying’s seasons. */
export const SEASONS_MEIYING: SeasonWriting = {
  id: "meiying",
  turn: {
    winter: `“Snow, darling liar. Everything white and quiet and showing exactly who walked where.” *She steps very precisely in her own footprints all the way across the courtyard, then stops, sighs theatrically, and walks the last three paces beside yours instead.* “There. Honest tracks. Don’t get used to it.” *All nine tails flick, eight of them lying.* “Now fetch me a brazier. Foxes are dreadfully cold in the paws.”`,
    spring: `*Mei Ying has woven plum blossom through all nine tails, which she insists is the fashion.* “Spring! The season of courtship, darling. Every fox in the Nine Provinces is preening.” *She turns slowly to show you.* “I’m not preening. I’m demonstrating.” *A petal falls; she catches it and tucks it into your collar.* “There. Now you’re in fashion too. Try to look grateful, little villain.”`,
    summer: `*She is lying full length along a cool stone bench in the shade, fanning herself with a sheaf of stolen love letters.* “Summer. Too hot for illusions; they wilt.” *She lets one tail droop off the bench to prove it.* “Too hot for mischief, almost.” *She peers at you over the letters.* “Almost. Sit in my shade, darling liar. You’ll make it cooler. You’re so very calm.”`,
    autumn: `“Autumn, little villain. The moon’s at its fattest and the foxes bow to it.” *She sweeps you a deep, mocking court bow among the red leaves.* “Not to you. To the moon. Don’t be vain.” *She straightens, and for a moment her smile is plainer than she means it to be.* “Nine hundred autumns, and I still look up. Habit.” *She takes your arm.* “Walk me under it.”`,
  },
  outfits: {
    winter2:
      "A floor-length violet velvet court coat with a high silver-embroidered collar and silver fox-head clasps, a fox-fire lantern in hand, on a snowy moon terrace at night.",
    spring:
      "A layered lilac and silver silk outing dress with wide sleeves, plum blossom woven through her tails, twirling a silver parasol along a blossoming garden path.",
    spring2:
      "A hooded violet rain mantle of oiled silk over a silver-grey gown, raindrops on the hood’s fox-ear points, smiling slyly under a dripping willow by a pond.",
    summer2:
      "A short silver gauze jacket over a high-waisted violet skirt slit to the thigh, bare feet, fanning herself with stolen letters, lounging on a shaded stone bench.",
    autumn:
      "A deep plum brocade court gown embroidered with silver maple leaves, a stolen jewelled earring in one ear, curtseying mockingly under a full moon among red leaves.",
    autumn2:
      "A hunter’s disguise: a dark violet riding jacket, silver-buckled boots and a paper fox mask pushed up on her head, laughing among a night market’s lantern stalls.",
  },
  festival: {
    title: "Lies on the Abyss Canal",
    painting:
      "The masked Lantern Night market on a black canal beneath the Velvet Abyss Citadel: Mei Ying in violet silk, a paper fox mask pushed up on her head, sets a violet-burning lantern on the water beside the black-masked Sovereign.",
    pages: [
      `*The Velvet Abyss keeps its Lantern Night below the Citadel, where the night market fills the long canal street and the black water runs between stalls of silk and sugar and poison, and every soul in it wears a mask.* *Mei Ying wears none. She has a paper fox mask pushed up on top of her head like a hat, which in the Abyss is a declaration of war.* “Everyone knows my face, darling liar. There’s no point hiding it. I simply like them to see me not bothering.” *She buys you a mask from an old woman’s stall, a black fox with silver-painted ears, and ties it on you herself, her fingers lingering at the knot.* “There. Now you’re one of us. Try to look wicked; it’s expected.”`,
      `*She walks you down the canal on her arm, and the market parts for her.* *Courtiers bow from behind their masks; a moneylender crosses the street to avoid her; a little girl in a paper cat face stares at her nine tails with her mouth open, and Mei Ying sends a tiny violet fox of fox-fire running along the girl’s sleeve to vanish at her wrist.* “Ye Mo’s court has kept this night for a thousand years,” *she says.* “Up in the mortal towns they write wishes on their lanterns. Childish. Here we’re more honest.” *She stops at a stall and buys two lanterns of violet paper on fine bamboo.* “Here, you write on your lantern a lie you’re done telling. Then you burn it on the water and let it go.”`,
      `*She takes you to the Nine Hundred Steps at the canal’s bend, where the water widens into a black pool and the lanterns gather.* *Hundreds already drift there, burning, each carrying some courtier’s discarded lie down into the dark.* *She sits on the bottom step with her tails pooled round her and writes on hers with her back turned.* “Don’t peek. You’ll peek anyway. You always see.” *You don’t peek.* *She notices, and that, more than anything, makes her go quiet.* *When she lights it the paper burns violet, fox-fire in the weave, and for a breath you can read the words through the flame before it takes them: ‘I am never lonely.’* *She sets it on the water and gives it a push.*`,
    ],
    ask: "“Now, darling, I’m going to break the custom, because I’m a fox and customs are for courtiers. Forget the lies. What do you wish for?”",
    wishes: [
      {
        label: "For Cloudpeak: a home where no one needs a mask",
        reply: `*She laughs, a low, delighted purr.* “No masks? On a mountain with me on it?” *She tips her head.* “You’ll be disappointed, darling liar. I’ll wear a new face every morning just to see who notices.” *Then, more quietly:* “But I take your meaning. A house where nobody has to. Where you can wear one for fun and take it off at supper.” *She touches the knot of your mask.* “That’s the dearest thing in the Nine Provinces, and you want it for everyone.”`,
      },
      {
        label: "For your Dao: to be fooled, just once",
        reply: `*She stares at you through her own fox-fire.* “Fooled? You want to be fooled?” *She looks positively indignant.* “Nine hundred years I’ve tried, and you wanted it all along?” *Then her face changes.* “Ah. To see something and not know how it’s done. To be surprised.” *She’s quiet.* “That’s a lonely Dao, seeing everything.” *She tucks her arm through yours.* “Very well. I’ll keep trying, every day. One day I’ll catch you, and you’ll thank me.”`,
      },
      {
        label: "For her: that her lie comes true",
        reply: `*She curls the end of her sleeve round her finger, like a tail.* *Then she understands, and colour climbs her throat to the scar along her jaw.* “You peeked.” *You didn’t; the fire showed you.* “Same thing.” *She looks at her lantern, far out on the black water now and still burning.* “‘I am never lonely.’ Nine hundred years of saying it with a straight face.” *Her voice goes plain, no purr at all.* “Make it true, then. It’s the only lie I’ve ever wanted to be caught telling.”`,
      },
    ],
    close: `*On the way back she stops at a lantern stall and buys the smallest: a violet paper fox, no bigger than your palm.* *She breathes on it, and a flame of fox-fire wakes inside.* “It won’t go out. I’ve told it not to.” *She closes your fingers round it.* “If it ever flickers, I’m thinking of you. Which is always. So it won’t.”`,
    keepsake: {
      name: "Mei Ying’s Fox-Fire Lantern",
      desc: "A violet paper lantern shaped like a small fox, bought at the Velvet Abyss’s masked market. Inside burns a flame of fox-fire that she has told never to go out. It hasn’t.",
      icon: "A small violet paper lantern shaped like a sitting fox with one silver tail, a violet flame glowing inside.",
    },
  },
  boudoir: {
    winter: [
      "Curled on a violet velvet chaise before roaring violet fox-fire, a long white fox-fur coat fallen open over a violet lace balconette and high-cut briefs, silver anklets, nine tails fanned behind her, snow at the lattice.",
      "Kneeling at a frost-patterned lattice in snowlight, a sheer frost-white lace chemise and thigh-high violet wool stockings, a white fur stole slipping from her elbows, the scar on her jaw bare, one real tail round her knees.",
    ],
    spring: [
      "Sitting among plum petals in a pavilion whose mirrors are draped in violet cloth, in a pale lilac lace dudou embroidered with a silver fox and wisp-thin lace briefs, a sheer blossom-embroidered gauze robe slipping off her shoulders.",
      "On a cushion by a rain-streaked lattice, in a silver-grey lace bodice with garters and sheer stockings, a plum silk robe pushed back off her shoulders, an ivory brush in hand, her one ragged tail across her lap.",
    ],
    summer: [
      "Knee-deep in a still moonlit pool, a sheer violet gauze robe soaked and clinging, open over an ink-blue lace bodysuit, her reflection in the black water a russet fox face, fireflies over the reeds.",
      "Lying on a cool stone ledge on a hot starry night in a high-cut amethyst lace teddy, loops of amethyst beads spilled over it, bare legs, a silk fan at her hand, her tail curled over her.",
    ],
    autumn: [
      "On a moon-viewing terrace carpeted with red maple leaves, a deep plum velvet robe sliding off both shoulders over a dusk-rose lace bralette and briefs, wine cup in hand, the huge harvest moon behind her.",
      "Bowing to the full moon at a terrace’s edge in a black-and-silver lace corset with garters and sheer black stockings, a maple-red silk shawl caught at her elbows, her single silver-violet tail raised, maple leaves swirling round her.",
    ],
  },
  nights: {
    winter: {
      title: "Torches in the Snow",
      pages: [
        `*Every lamp in Mei Ying’s pavilion is lit, and the fire is fox-fire, violet and roaring and giving off no heat at all, so she has had a real brazier brought in beside it and is pretending she hasn’t.* *She lies curled on the velvet chaise in a long white fox-fur coat fallen open over a violet lace balconette and high-cut briefs, and silver anklets.* *All nine tails are out, fanned over the cushions, and eight of them are lying.* “Darling liar. You’re late. The snow’s been falling for an hour, and I’ve been dreadfully decorative with no one to see it.” *She lifts one edge of the fur, an invitation and a draught.* “Come here. Foxes are cold in winter. It’s well known.”`,
        `*Under the fur she is cold, truly, her feet like ice against your shins, and she sighs at the warmth of you and doesn’t make a joke of it.* “You’ll notice I’m wearing all nine.” *Her tails stir.* “I always do, in winter. A fox with nine tails is a thousand years of trouble; nobody hunts that. A fox with one is a pelt.” *She says it lightly. Her fingers are tight in your robe.* “Two hundred winters ago the snow was like this. Soft. Quiet. My mother taught me to step in my own tracks, so the hunters would count one fox where there were nine.” *A long pause.* “They didn’t need to count. They brought torches.”`,
        `*Some time in the night she slips out of the fur and away from you, and you find her kneeling at the window in a sheer chemise of frost-white lace and violet wool stockings to the thigh, a white fur stole slipping from her elbows, her forehead almost touching the lattice.* *She has let the eight false tails go. Only one is left, silver-violet and ragged at the tip, curled tight round her knees like a frightened thing.* *The glamour is gone from her face too; the scar runs pale along her jaw in the snow-light.* “I watch,” *she says, without turning.* “Every night it snows. I watch the path for lights coming up it.” *Out in the dark the courtyard lies white and empty and unmarked.* “Nine hundred years old, and I sit at windows like a kit.”`,
        `*You kneel behind her. She leans back into you without looking, the lace cold, her one tail sliding round your waist and holding on.* “The warren had three ways out. I took the one that went uphill. I heard my mother calling the others the other way, to draw them off.” *Her voice is plain and small, no flourish left in it.* “I didn’t go back. I could have. I ran.” *She watches the white path.* “And now I’ve a mountain and a sect and a man who sees through everything I am, and every snowfall the old fox in me says: be ready to run uphill.” *She turns her head at last.* “I need to know what you’d want of me.”`,
      ],
      ask: "“If torches ever came up your mountain for me, darling, would you tell me to run? Or would you ask me to stay?”",
      answers: [
        {
          label: "Ask her to stay; you will stand at the door",
          reply: `“Stand at the door.” *She laughs, wet and shaky.* “That’s my trick. I’ve been weaving fox-fire into your lintel for years so nobody finds you.” *You tell her you know. You’ve always known. Now it’s your turn.* *She stares at you, then turns round on her knees and presses her face into your shoulder, all at once, with no grace at all.* “Stay, then. I’ll stay.” *Her tail tightens round you.* “But if you die on my doorstep I’ll haunt you myself. I’ll be worse than the ghost. I’ll be so much worse.”`,
        },
        {
          label: "Say you’d go down and meet the torches yourself",
          reply: `*A slow, wicked delight spreads across her unglamoured face.* “Go down and meet them.” *She tilts her head.* “And I’d do what? Sit at this window eating candied plums, watching the Sovereign of Cloudpeak stroll down the path in his slippers to ruin a hunting party?” *You tell her that is exactly what she’d do.* *She laughs, the real laugh, sharp and bright and startled.* “Oh, I would. I’d bring a cushion.” *She leans in until her nose touches yours.* “Take your time about it, darling. I’ve waited two hundred years for a good show.”`,
        },
        {
          label: "Tell her run, and leave honest tracks for you",
          reply: `*She goes very quiet.* “Run.” *It isn’t what she expected. You tell her the rest: run uphill, the way she’s good at, and leave honest tracks, not one print set in another, because you will be coming after her, and you mean to find her.* *Her eyes are bright and furious.* “That’s the cruellest kind thing anyone has ever said to me.” *She looks at the white path.* “Honest tracks. For a fox.” *She breathes out slowly.* “My mother would have liked you. She’d have said you were the first hunter worth leaving a trail for.”`,
        },
      ],
      close: `*She lets the fox-fire die to embers and doesn’t light it again.* *She lets you draw her back to the chaise and the fur and the brazier, one tail and one scar and cold feet, and she doesn’t put on a single illusion all night.* *At dawn the snow below her window holds one line of footprints, yours, crossing to her door, and nothing else. She looks at it for a long time, smiling.*`,
    },
    spring: {
      title: "Moulting Season",
      pages: [
        `*For three days Mei Ying has not come out of her pavilion, and the sect has been told, by a series of increasingly elaborate illusions at her door, that she is ill, in mourning, in seclusion and, most recently, dead.* *You let yourself in anyway.* *Every mirror in the pavilion is draped in violet cloth. Plum petals have blown in through the open screens and lie everywhere, and in the middle of them she sits on the floor in a pale lilac lace dudou stitched with a silver fox and lace briefs that are mostly suggestion, a sheer gauze robe embroidered with blossom slipping off her shoulders.* *She has a cushion clutched to her lap like a shield.* “Go away. I’m dead. Didn’t you hear?”`,
        `*You sit down among the petals in front of her. She glares. You wait.* *She can out-wait emperors; she cannot out-wait you, and she knows it, and when the incense by the door has burned to a stub she says something very rude in an old court dialect and lifts the cushion.* *Her tail, her one real tail, the one nobody is allowed to touch, is a disaster: tufted and patchy, soft winter fur coming away in clumps, the silver-violet gone dull and ragged.* “Spring,” *she says bitterly.* “Every year. The finest illusionist in the Abyss, and I still moult like a farmyard fox.” *She plucks a loose tuft and glowers at it.* “Ye Mo never knew. Nobody knows. I hide for a week every spring and tell them I’m being mysterious.”`,
        `*Rain begins, soft against the lattice, and she flinches as if it’s personal.* *But she gets up, sheds the dudou in a lilac heap among the petals, and takes from a chest a bodice of silver-grey lace, garters, sheer stockings and a plum silk robe, and puts them on with great ceremony, as though dressing for court, the robe left open.* “If I’m to be seen like this, I’ll be seen beautifully everywhere else.” *She settles on a silk cushion by the rain-streaked window with an ivory brush in her hand and the ruined tail across her lap, and doesn’t start brushing.* “My mother brushed mine. Every spring. She sang while she did it, a silly kit song about a fox who stole the moon.”`,
        `*She turns the brush over and over in her fingers.* “Nobody has brushed my tail in eight hundred years. I’ve had kings and saints and one very charming pirate. None of them saw it like this. I made sure.” *She looks at the rain, not at you.* “It’s the one true thing about me, and every spring it looks like this, and I can’t make it beautiful. Not with all the fox-fire in the Abyss.” *Her voice goes plain and small.* “I’ve let you see the scar. I’ve let you see the one tail. This is worse. This is ugly, and it’s real, and I can’t stop it.” *She holds out the brush, and doesn’t quite let go when you take it.*`,
      ],
      ask: "“Be honest with me, darling liar; you always are. Is it still beautiful when it’s ragged?”",
      answers: [
        {
          label: "Tell her it’s the most beautiful thing she owns",
          reply: `*She searches your face for the lie. She has searched faces for lies for nine hundred years, and she is very good at it.* *She doesn’t find one.* “Oh,” *she says, quite faintly.* “Oh, that’s not fair.” *She lets go of the brush.* *You brush it slowly, from the root, the way you’d brush a horse you loved, and the loose fur comes away in clouds and drifts out among the plum petals, and she makes a small helpless sound and puts her face in her hands.* “Keep going,” *she says through her fingers.* “Don’t stop. If you stop I’ll have to look at you.”`,
        },
        {
          label: "Say ragged suits a wicked fox",
          reply: `“Wicked.” *Her chin lifts.* “Ragged and wicked.” *You tell her she looks as though she’s been in a fight and won, which, as far as you know, she has.* *A slow smile breaks through the misery.* “I did once bite a tiger.” *She considers her tail in a new light.* “Battle-scarred. Feral. Dangerous.” *She arranges it across her lap with a flourish, tufts and all.* “Yes. I’ll allow that.” *She hands you the brush with a magnificent air.* “Brush it, then, darling liar. Carefully. A war-fox has her pride.”`,
        },
        {
          label: "Tell her it’s only winter’s coat letting go",
          reply: `“Letting go.” *She looks down at the tufts.* “Of course you’d make a lesson of it.” *But she listens while you tell her: the winter coat comes out so the summer one can come in, and if you brush it every night the new fur comes in thicker for it, and by summer it will shine.* *She lets every mask drop for the space of a breath.* “My mother said that. In the song. The fox who stole the moon had to give back her winter coat to pay for it.” *She laughs, very softly.* “I’d forgotten that verse.” *She settles back against you.* “Every night, then. You. Until it shines.”`,
        },
      ],
      close: `*You brush until the rain stops and the moon comes out wet and silver, and the pavilion floor is drifted with plum petals and silver-violet fur in equal measure.* *She falls asleep before you finish, curled on the cushion with her head in your lap, humming the kit song.* *In the morning every mirror is uncovered. She stands before the tallest, one tail, one scar, and glamours neither.*`,
    },
    summer: {
      title: "The Goats Sang",
      pages: [
        `*She leads you to the pool at the head of the gorge after midnight, when the heat has finally loosened its grip on the mountain and the water lies black and still as a mirror.* *She wades in to her knees in a sheer violet gauze robe, open over a bodysuit of ink-blue lace, and lets it soak, and it clings to her and turns the colour of dusk.* *She doesn’t look at you. She looks down.* *In the water her reflection is not a woman at all: a russet fox face, sharp ears, bright eyes, looking up at her.* “My mother’s ears,” *she says, plain, no purr.* “I come to water in summer. It’s when I miss her most.” *A ripple, and the fox face wavers.*`,
        `“Summers were the best and the worst, in the old days. Long before the Abyss. There was a river village, darling liar, and a shrine with a stone fox, and for seventy years they left me eggs.” *She trails her fingers in the water.* “I was a god. A very small one. They prayed for rain, and I couldn’t make rain, so I made the headman’s goats sing.” *She laughs, but it’s thin.* “Then came a summer with no rain at all. They prayed and prayed. The river dried to cracks. I sat on my plinth and made the goats sing louder.” *She stops.* “They moved away that autumn. They left the last eggs on the plinth. I sulked for a decade.”`,
        `*She comes out of the pool streaming, shrugs off the soaked gauze and the wet lace and drops them on the rocks.* *Then she lies down on a long ledge of cool stone in a dry teddy of amethyst lace, cut high on the hip, and loops of amethyst beads, draped across her hips and breasts as if spilled from a jewel box, and her own tail curled over her like a blanket.* “Stone’s cool,” *she explains, to no one.* *The night is huge above the gorge, every star out.* “I didn’t sulk,” *she tells the sky.* “That’s the court version. I grieved. I’d never been needed before. Then they needed me, and all I had was a trick.”`,
        `*She turns her head on the stone to look at you, the beads clicking softly.* “Nine hundred years since, and that’s what I am under everything. A fox with tricks, who couldn’t make it rain.” *Her fingers find yours.* “You make it rain. I’ve watched you. You walk into some poor girl’s story and change the weather of her whole life.” *She smiles, crooked.* “And you never once pray. I’ve never seen you kneel to anything.” *Her tail stirs.* “But I’m a little god, darling. Out of practice. Still listening.” *She lifts your hand to her lips and holds it there.*`,
      ],
      ask: "“Do villains pray? If you prayed to me, here, tonight, what would you ask for?”",
      answers: [
        {
          label: "Ask her to stay, and nothing more",
          reply: `*She waits for the rest. There isn’t any.* “Stay.” *Her eyes go very bright.* “That’s all? Not rain, not wealth, not nine tails’ worth of fortune?” *You tell her it’s the only thing nobody has ever asked her for.* *She stops smiling; it is like watching a lantern go out, the beads cold on her skin, your hand against her mouth.* “Granted,” *she whispers.* *Then, because she cannot help it:* “It’s the easiest prayer I’ve ever answered, and the only one I wanted.” *Her tail curls round your wrist and stays there.*`,
        },
        {
          label: "Pray, very solemnly, for singing goats",
          reply: `*She stares at you.* *Then she starts to laugh, helplessly, curling up on the stone with her tail over her face, beads rattling.* “Goats!” *She can barely get it out.* “You want goats.” *You tell her solemnly that it is a sincere and lifelong wish.* *She sits up, wipes her eyes and snaps her fingers, and from somewhere far down the gorge, in a farmer’s pen, a goat begins to sing.* *Very badly. In harmony with another.* *She collapses against you, shaking.* “There. Answered. I’m a terribly reliable god, you’ll find.”`,
        },
        {
          label: "Pray for rain for someone else’s village",
          reply: `“Someone else’s.” *She props herself on one elbow.* “Not for you. For some village I’ve never seen.” *You tell her: there are a hundred river villages whose wells the Script lets run dry, and you cannot be everywhere, and she can wear a hundred faces.* *She is quiet.* “A god who can’t make rain could still carry water. In disguise. Every summer.” *She lies back slowly.* “Seventy years of eggs. I never paid them back.” *Her voice is plain.* “All right, darling liar. That’s a prayer I can answer. Badly, at first. With goats, probably.”`,
        },
      ],
      close: `*You stay on the stone ledge until the sky goes grey over the gorge, her head on your chest and the amethyst beads warm now from both of you.* *Somewhere far below, a goat is still singing.* *In the morning there is an egg on the threshold of your study. Nobody admits to leaving it. On its shell, in violet ink, is a single fox’s paw print.*`,
    },
    autumn: {
      title: "Bowing to the Moon",
      pages: [
        `*The moon-viewing terrace is red with fallen maple and silver with moonlight, and Mei Ying sits in the middle of it on a single cushion in a bralette and briefs of dusk-rose lace and a deep plum velvet robe that is sliding off both shoulders and that she has no intention of hitching up.* *She has a cup of wine in one hand and the jug by her knee, and her eyes are on the moon, which hangs over the peaks enormous and full and gold.* “Harvest moon, darling liar. Every fox in the world is looking at it tonight.” *She pats the leaves beside her.* “Sit. Pour. Don’t talk for a little while. I’m counting.”`,
        `*You pour. She drinks. Her lips move silently for a while, and then stop.* “Nine hundred,” *she says.* “Nine hundred harvest moons.” *She laughs softly.* “Do you know what we’re taught as kits? Every autumn, under the full moon, a fox bows. And every hundred years, if she has bowed with a pure enough heart, the moon gives her another tail.” *She turns the cup in her fingers.* “I had all nine before I was seven hundred. My mother called me the vainest bower in the warren.” *The smile fades.* “Then the hunters. Then the reliquary. Then the grave under the Herb Terrace.” *She drinks.* “And I still bow. Every year. Like a fool.”`,
        `*She gets up, a little unsteady with wine, and lets the velvet go entirely; it slides off her and lies in the leaves like a shadow.* *Somewhere under the velvet she has changed: a corset of black and silver lace, laced tight, garters and sheer black stockings, a maple-red shawl caught at her elbows, and nothing in her hair but a single red maple leaf.* *She walks to the terrace’s edge, where the moon is biggest, and turns to face it.* “Watch,” *she says.* “You never have. I never let anyone.” *And the Last Scion of the Nine-Tails bows to the moon: a deep, slow, perfect court bow, the kind she mocks Ye Mo’s ministers with, except that there is no mockery in it at all.* *Her single tail rises behind her, silver-violet against the gold.*`,
        `*She holds the bow for a long breath, then straightens, and stays looking up, the wind stirring the leaves round her stockinged ankles.* “Two hundred years I’ve bowed and asked for them back.” *Her voice is plain.* “Eight tails. Nothing. Not a whisker.” *She laughs, short.* “And this year I stood here and didn’t know what to ask for. I opened my mouth and nothing came.” *She looks at you over her bare shoulder, moonlight on the scar along her jaw.* “Because if the moon gave them back tonight, I’d be the fox I was before. And I’m not sure I want to be her. She’d never have let you see any of this.”`,
      ],
      ask: "“So I’m asking you instead, darling liar. If the moon gave them back, all eight, tonight, would you want me with nine again?”",
      answers: [
        {
          label: "Say one was always enough: the one you hold",
          reply: `*She looks at you, and then at her single tail, and then she reaches round and takes hold of it, the way you do, and holds it against her stomach.* “The one I hold.” *Her voice cracks very slightly.* “Nine hundred years, and you want the ragged one.” *You tell her it’s the one she let you see first.* *She comes back across the leaves and folds down into your lap, corset and stockings and wine-warm, and curls the one tail round you both.* “Then I’ll stop asking,” *she says.* “I’ll bow, because it’s pretty. But I’ll stop asking.”`,
        },
        {
          label: "Say nine would mean nine more things to hold",
          reply: `*Her eyebrows rise slowly.* “Nine more things to hold.” *She looks at her single tail, then at you, then laughs, low and very wicked.* “Darling. You can barely keep hold of one. I’ve watched you try.” *She walks back across the leaves, slow, hips swaying, the tail flicking.* “Nine of them, wound round you. Wrists, ankles, waist.” *She stops just out of reach.* “You’d never leave the bed again. Ye Mo would have to send envoys.” *She tilts her head.* “Hm. Perhaps I’ll ask after all.” *She steps into your arms.* “Next year. Tonight you’ll make do with one.”`,
        },
        {
          label: "Tell her anything she grows now is hers alone",
          reply: `“Not given back.” *She frowns.* “Grown.” *You tell her: what the moon gave her before was taken; anything she grows now will grow from this life, on this mountain, and no hunter or elixir will ever have a claim on it.* *She looks at you without a single illusion between you, and hates it, and doesn’t look away, looking up.* “A new tail. Not the old ones.” *She touches the base of the one she has.* “That could take a hundred years.” *You tell her you have time.* *She laughs, and turns back to the moon, and bows again, quick and small, and this time her lips move.* “There. Asked. For something new.”`,
        },
      ],
      close: `*The moon goes down behind the peaks and takes the gold with it, and the terrace is all silver and shadow and red leaves.* *She lies in the leaves with her head on your arm, the plum velvet pulled over you both, and tells you the names of all nine tails she used to have, every one.* *At dawn a red maple leaf is caught in the fur of the one she has. She keeps it.*`,
    },
  },
};
