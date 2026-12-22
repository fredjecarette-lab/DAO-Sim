import type { SeasonWriting } from "./types";

/** War-Queen Feng Ling’s seasons (the Ashen Blade Wastes: the black glass, the Long Kitchens, the Wyrm Forges, the ledger). */
export const SEASONS_FENGLING: SeasonWriting = {
  id: "fengling",
  turn: {
    winter: `*She stamps ash-snow off her boots and throws you a wineskin before you can speak.* “Winter. Grey sky, grey snow, black glass. Every camp woman’s favourite season, which means nobody’s.” *She grins, but there’s a granary tally stuffed in her belt.* “Kitchens are stocked to the rafters. I checked. Twice. Shut up.” *Rougher:* “Stay close this one, villain. I like you where I can feed you.”`,
    spring: `“Rain came last night. First in four months.” *She has a blood orchid stuck crooked in her war-crown and dares you, with her eyes, to mention it.* “Cinder fields go red overnight. Ma used to pick them to sell.” *She flicks the petal.* “Recruiting season, too. Every farm boy in the south thinks he’s a hero in spring. Come and watch me break their hearts, pretty one.”`,
    summer: `*She is sprawled in the shade of the war tent with her boots off and her feet in a bucket of well water.* “Glass is too hot to walk on at noon. Old Girl’s restless. Half the forges are shut.” *She tips the ladle over her own head and sighs.* “Best season there is. Whole camp sleeps outside under the sky. Bring a blanket, villain. Or don’t.”`,
    autumn: `“Banners are coming home.” *She is up on the fortress wall, counting the columns on the road below by their colours, lips moving.* “Twelve out, twelve back. Not every man in them.” *The red ledger is already under her arm.* “Autumn’s when I write the year’s names in. Takes me a month. My letters are terrible.” *A sideways look.* “You’ll hold the ink. That’s an order, banner-lord.”`,
  },
  outfits: {
    winter2: `A heavy black wolf-fur mantle over red lacquered half-armour and one gold pauldron, ash-snow on her horned war-crown, on the fortress wall above a grey winter plain.`,
    spring: `A short red riding coat embroidered with a gold phoenix over black trousers and boots, a blood orchid in her wine-dark hair, astride a warhorse in red-flowering cinder fields.`,
    spring2: `A battered oiled-leather rain cloak, hood thrown back, over a red brocade arming doublet, rain streaming off her glaive as she stands on wet black glass.`,
    summer2: `A sleeveless wrap top of red silk and loose black trousers rolled to the knee, barefoot, bracers on, sitting by a camp bonfire on warm black glass at dusk.`,
    autumn: `A rust-and-gold brocade coat open over a black tunic, sabre at her hip, captured banners over her shoulder, under the Wastes’ one red maple by the Long Kitchens.`,
    autumn2: `Full war-queen regalia for the harvest moon: gilded red lamellar, crimson cape, horned war-crown, the red-bound ledger in her hand on the fortress wall under a huge orange moon.`,
  },
  festival: {
    title: "Lanterns on the Wyrm’s Breath",
    painting: `War-Queen Feng Ling and the Sovereign on the lowest ledge of a vast volcanic shaft, letting red paper lanterns go; hundreds rise on the updraft towards a circle of night sky, magma and a sleeping wyrm’s back below. Ember orange, burnt red, soot black.`,
    pages: [
      `*The whole fortress goes down into the mountain at dusk: miners, soldiers, cooks, freedmen, children on their fathers’ shoulders, every one with a red paper lantern, down the scaffolds of the Wyrm Forges gallery by gallery until the heat makes your eyes sting.* *Feng Ling leads in red war-silks with her horned crown on and her sleeves rolled to the elbow, sweat shining on her scarred arms, barking at anyone who dawdles on a ladder.* *She shoves a lantern into your hands: red paper stretched on ribs of something dark and faintly glittering.* “Wyrm scale. Old Girl’s sheddings, the ones too small for armour. Gang weighs every one, so don’t drop it.” *She grins over her shoulder.* “Miners used to do this alone, one bowl of wine at New Year. I made it everybody’s. Down you go, villain.”`,
      `*On the lowest ledge the air shivers. Far below, the magma heaves orange and slow, and in it you can just make out the curve of a scaled back breaking the surface.* *Feng Ling crouches at the lip, uncorks a flask with her teeth and pours molten spirit wine into a chipped bowl.* “Festival, Old Girl. Don’t hiccup.” *Then she explains, loud over the roar:* “Anything you put on her breath goes up. Smoke, sparks, lanterns. Whatever you whispered at it.” *She licks her thumb, smears it in the soot of the ledge and draws on the side of her lantern: a bird, crooked, all wings and fire.* “Phoenix,” *she says, before you can guess anything else.* “Ma drew them in the cookfire ash. She’d hate this one. Terrible.” *She looks at it a moment too long.*`,
      `*At midnight the drummers on the top gallery start the beat, and the whole mountain counts down with them, roaring, a thousand voices in the hollow stone.* *On the last beat everyone lets go.* *The wyrm’s breath takes the lanterns all at once and they rush upward, past every gallery and scaffold and startled face, a river of red light pouring up the shaft and out through the mountain’s crown into the night.* *Somewhere far above, the people on the walls are cheering.* *Feng Ling stands at the edge of the ledge with her head thrown back and her crown slipping, watching them go, laughing from the belly.* “Every year,” *she shouts.* “Every year I forget it does that.” *Her crooked phoenix is already a spark among the rest.* *She turns to you, eyes bright as forge-light.*`,
    ],
    ask: `“Go on, then. Shout it up the shaft, villain. What did you send her?”`,
    wishes: [
      {
        label: "Full granaries and paid soldiers at Cloudpeak",
        reply: `“Ha!” *She claps you on the back hard enough to rattle your teeth.* “Now that’s a wish. Not glory, not some pretty nonsense. Grain and pay.” *She jabs a finger at you.* “Any captain who wishes that is a captain worth marching for.” *She grins.* “Tell you what. The Wastes owe your mountain tribute this quarter anyway. I’ll send it early, in battle stones, and I won’t even cheat on the count. Much.”`,
      },
      {
        label: "To meet Heaven’s next blow head-on",
        reply: `*She whistles through her teeth.* “Head-on. My kind of wish.” *Then she wags a scarred finger.* “But listen. Head-on’s the only way worth fighting, and it’s how every fool on the Plain of Empty Banners died.” *She taps your chest.* “Meet it head-on. But know your road out before you charge, and know who’s standing behind you. That’s not cowardice, banner-lord. That’s the difference between a hero and a man who’s still alive in spring.”`,
      },
      {
        label: "That nobody ever makes her kneel",
        reply: `*She goes quiet. On the ledge, in the roar of the forges, it is very loud.* *Then she laughs, low and rough.* “Nobody’s going to. Not Heaven, not some war-god with a borrowed memory.” *She bumps your shoulder with hers, hard.* “Not you either, pretty one. Unless you ask very nicely, and bring wine, and even then I’ll think about it.” *She looks up the shaft after the lanterns.* “Good wish. Wasted on me. I’ll keep it anyway.”`,
      },
    ],
    close: `*On the long climb up, she stops you on a gallery where no one is looking and pushes something warm into your hands.* *A small lantern, red paper on wyrm-scale ribs, with a crooked soot phoenix on its side; she kept one back.* “Don’t light it,” *she says gruffly.* “It’s still warm from her. It stays warm. Don’t ask me how.”`,
    keepsake: {
      name: "Feng Ling’s Ember Lantern",
      desc: `A small lantern of red paper on ribs of shed wyrm scale, held back from the Wyrm Forges’ festival. A crooked phoenix is drawn on its side in soot and a thumb. It never quite goes cold.`,
      icon: `A small red paper lantern on dark glittering wyrm-scale ribs, a crooked black soot phoenix drawn on its side, faint ember glow.`,
    },
  },
  boudoir: {
    winter: [
      `Feng Ling sprawled on a tiger pelt by a roaring brazier, a black wolf-fur cloak hanging open down the front over a red lace balconette and high-cut briefs, granary tallies round her, ash-snow beyond the tent flap.`,
      `Feng Ling in a steaming rock pool warmed by volcanic vents, a soaked red linen undershirt clinging over a wine-dark lace bralette, her scarred shoulders bare, grey ash-snow falling on her wet hair.`,
    ],
    spring: [
      `Feng Ling cross-legged on her divan in a crimson lace dudou worked with a gold phoenix and matching briefs, a sheer orchid-sewn gauze wrap at her elbows, a blood orchid in her hair, rain drumming on the tent.`,
      `Feng Ling barefoot in warm spring rain on black volcanic glass outside her tent, a sheer black gauze robe soaked against a gold lace bodysuit, laughing up at the sky, blood orchids burning red beyond.`,
    ],
    summer: [
      `Feng Ling on a sun-warmed rock beside a green crater lake at dusk, a short red silk wrap undone and fallen to her waist over a coral lace bandeau and briefs, wet hair, bronze bracers still on.`,
      `Feng Ling waist-deep in a moonlit crater lake in a scant band and briefs of black lace edged with red, water beading on her bare shoulders and muscles, a volcano glowing beyond.`,
    ],
    autumn: [
      `Feng Ling at her map chest by candlelight, the red ledger open, her red brocade arming doublet unlaced to the navel over an ivory lace bralette and high-cut briefs, scarred legs bare, dry leaves on the rugs.`,
      `Feng Ling on furs on the fortress roof under the harvest moon, an ember-orange lace teddy beneath an open sheer silk shift and a harness of fine gold chains, her horned crown tipped beside her.`,
    ],
  },
  nights: {
    winter: {
      title: "The Hungry Season",
      pages: [
        `*Ash-snow has been falling since noon, grey on the black glass, and the war tent is the warmest place in the Wastes.* *Feng Ling is sprawled on the tiger pelt by the brazier with a black wolf-fur cloak thrown round her shoulders and under it a red lace balconette and high-cut briefs. The cloak falls open down the front and she has not noticed, or does not care.* *Granary tallies lie all over the pelt, weighted with a wine cup, a dagger and a bowl of Auntie Rong’s millet she has forgotten to eat.* “Seven thousand four hundred measures,” *she says without looking up.* “Enough for spring and a bit. Counted it three times.” *Her lips move.* “Four times. Sit down, villain. Don’t touch that pile, it’s the south granary.”`,
        `*You sit. She keeps counting.* “Camp women don’t sleep in winter till the count’s right. That’s not a rule, it’s just how it is.” *She makes a mark.* “In the baggage train winter was the hungry season. Soldiers ate first, then horses, then us. The winter I was ten we boiled harness leather. Ma gave me her share and said she wasn’t hungry.” *A short, flat laugh.* “Worst liar in the train. I knew. I ate it.” *She shoves the bowl of millet away.* “That was the winter I learned to steal. Bread, mostly. A boot once.” *She looks round the tent: the banners, the gold, the piled stores beyond the canvas.* “Richer than a Jade Metropolis banker now, and I still count millet like a thief. Gods.”`,
        `*She sweeps the tallies into a heap all at once and stands.* “Can’t think in here. Come on.” *She shrugs off the wolf fur, changes into a wine-dark lace bralette and briefs, pulls a red linen undershirt over them, and walks out barefoot into the ash-snow.* *Behind the tent, where a vent of the wyrm’s breath comes up through a crack in the glass, the miners have dug a rock pool that steams all winter. She wades straight in and sinks to her shoulders with a groan of pure pleasure.* *The linen soaks through at once and clings to every hard line of her, scar and muscle, dark red over the lace.* *Grey flakes settle on her wet hair and vanish.* “Miners’ pool,” *she says, eyes shut.* “I pulled rank. Get in. That’s an order too.”`,
        `*You get in. She drifts against you in the hot water and leans her head back on your shoulder, watching the ash fall.* “It’s not the granary, villain. The granary’s fine. Rong could feed the Wastes for a year on what I’ve stuffed in there.” *Her voice drops, rough.* “It’s me. You’ve made me rich. Safe. I’ve got a fortress, full granaries and a man who brings me things.” *She scowls at the falling ash.* “And every winter I’m afraid I’ll stop counting one night, and sleep, and wake up the next winter not remembering what harness leather tastes like.” *Her hand closes on your arm under the water.* “Then I’m Gou. Then I’m every captain who ate first and sold the cook when the pay ran short. The count isn’t for the grain. It’s so I never forget.”`,
      ],
      ask: `“Tell me straight, villain. If I stop counting, do I turn into the kind who eats first? Or can a woman be fed and still remember?”`,
      answers: [
        {
          label: "Count, then. I’ll sit up with you",
          reply: `*She snorts.* “Every winter? You? You’d be asleep by the second granary.” *You tell her you would not; you would read the numbers out and she would check them, and argue, and you would both be wrong about the east store.* *She is quiet a moment.* “Nobody ever sat up with me.” *Her head turns on your shoulder.* “Ma did. Before. She’d count the train’s rations on her fingers and I’d count them on mine, and if we got different numbers she’d tickle me till I agreed.” *A rough laugh.* “Fine. You count. I check. And if you get it wrong, villain, you know what happens.”`,
        },
        {
          label: "Stop counting tonight. I’ll keep you busy",
          reply: `*She turns in the water to look at you, eyebrows climbing.* “Busy.” *A slow, wicked grin.* “Banner-lord, I’ve been propositioned by forty captains and none of them ever used my granary as an opening move.” *She considers it, the way she considers a weak point in a wall.* “One night. One night I don’t count, and we see if I turn into Gou by morning.” *She hooks her fingers in your collar.* “If I wake up a tyrant, it’s on your head.” *Her mouth finds your ear.* “And if I don’t, I’ll want the same terms every winter. Get used to it.”`,
        },
        {
          label: "Eat last, once a winter, in your own queue",
          reply: `*She stares at you.* *Then she laughs so hard she slips under the water and comes up spluttering ash.* “In the queue! At the Long Kitchens! Like a thief!” *But she is thinking, you can see it.* “No crown. Old cloak. Stand in line before dawn with the freedmen and the bandits, eat first, give my name after, if I like.” *Her eyes go bright.* “Rong would know me in a heartbeat and say nothing and give me the burnt end.” *She grins.* “That’s good, villain. That’s really good. Once a winter. I’ll remember the taste every time.”`,
        },
      ],
      close: `*The ash stops falling some time after midnight, and the stars come out over the black glass, and she does not go back to count.* *In the tent the wet linen ends on the brazier rail and the wolf fur ends over both of you on the tiger pelt.* *At dawn she is asleep with one arm flung across the tallies, as if guarding them, and her mouth open, snoring like a drum.*`,
    },
    spring: {
      title: "There, Pretty",
      pages: [
        `*Rain is drumming on the war tent, the first in four months, and outside the cinder fields have gone red with blood orchids overnight.* *Feng Ling sits cross-legged on her divan in a dudou of crimson lace worked with a gold phoenix, tied at her neck and back, briefs of the same lace, a sheer gauze wrap sewn with orchids loose at her elbows, her scarred arms and shoulders bare.* *Her wine-dark hair is loose. There is a blood orchid in it, behind one ear.* *She is scowling at a small bronze mirror propped against the wine jug.* *As you watch, she pulls the orchid out, glares at it, and pushes it back in, a little higher.* “Don’t,” *she says, without turning.* “Don’t say a single word, villain. That’s the fourth time and I know it’s the fourth time.”`,
        `*She sets the mirror face down with a clack.* “Ma picked these every spring after the first rain. Sold them to the officers’ women for a copper a bunch.” *She touches the petal.* “She always kept one back and stuck it in my hair and said ‘there, pretty’. And the drovers laughed, because I was a skinny brat with a split lip.” *She shrugs.* “Camp called me pup. Then brat. Then captain, she-wolf, War-Queen. Fierce. Magnificent, the bards say, when they’re scared of me.” *She looks at you sideways.* “Nobody’s said the other since Ma.” *A pause.* “Why do you think I call you ‘pretty one’? Give a word away, villain, and nobody notices you never get it back.”`,
        `*Thunder rolls over the black glass. She is on her feet before it has finished, swapping the dudou for a bodysuit of gold lace with an impatient tug, tossing the crimson at the divan, and hauling a robe of black gauze over it.* “Can’t sit in here.” *She throws back the tent flap and walks out barefoot into the rain.* *You follow. She is standing in the open with her face turned up, and the warm spring rain has soaked the gauze through in a moment, so that it clings to the gold lace like a shadow and hides nothing at all.* *The glass sings under the rain, a high thin note across the whole plain, and beyond the banners the cinder fields burn red.* *She is laughing, water running into her mouth.* “Hear that? Only does it in spring. Only once.”`,
        `*Then she stops laughing and looks at you through the rain, the orchid drooping wet against her ear.* “I know what I am, villain. Strong. Loud. Rich. Scary. I could lift you over my head and throw you in a ditch, and I’ve thought about it.” *Her jaw sets.* “I don’t want to want this. It’s a stupid thing to want at thirty-five with twelve banners and a war-crown. It’s a girl’s thing.” *The rain drums on the glass between you.* “But it’s spring, and I put a flower in my hair four times, and I’m standing out here in a wet rag like an idiot.” *She folds her arms, defiant and soaked.* “So you’re going to tell me. Straight. And if you laugh I’ll throw you in the ditch.”`,
      ],
      ask: `“Say it, villain. Not ‘fierce’, not ‘magnificent’. Am I pretty, or am I just a great deal of woman?”`,
      answers: [
        {
          label: "Straighten her orchid: “There, pretty”",
          reply: `*You reach up and set the orchid straight behind her ear, and say it, exactly as her mother did.* *She does not move.* *The War-Queen of the Ashen Wastes stands in the rain with her arms still folded while the glass sings under it, and her face does something you have never seen it do, and she turns it away so you won’t see it again.* “Gods,” *she says thickly.* “Gods. You remembered the words.” *She drags a wet wrist across her eyes; it makes no difference in the rain.* “Fine. Pretty. I heard. Don’t say it again tonight or I’ll make a fool of myself.” *A breath.* “Say it again tomorrow.”`,
        },
        {
          label: "Both. A great deal of very pretty woman",
          reply: `*She opens her mouth to argue, closes it, and narrows her eyes at you as if you had slipped a forged order past her guard.* “Both.” *She looks down at herself, soaked gauze and scars and all.* “A great deal.” *Then she laughs from the belly, enormous, rain spilling off her shoulders.* “That’s the cheekiest thing anyone’s ever said to me, and I once had a captain call me a horse.” *She stalks forward and takes your face in both wet hands.* “Very pretty, you said. I’m holding you to the ‘very’.” *Her grin is fierce.* “And to the ‘great deal’. You’ll need both arms.”`,
        },
        {
          label: "Give the word back: you’re the pretty one",
          reply: `*She blinks rain out of her eyes.* “You what?” *You tell her: she has been calling you ‘pretty one’ since the first night in her tent, giving the word away so nobody would notice she had none. You are giving it back. It was hers all along.* *She is silent so long that the glass stops singing.* “Sneaky.” *Her voice cracks on it.* “Sneaky, crooked villain.” *She steps in close, dripping, and lays her forehead against yours.* “Fine. Mine. But I’m still calling you pretty one.” *A wet, wobbly grin.* “Two of us now. That’s a banner’s worth.”`,
        },
      ],
      close: `*The rain goes on until dawn, and the two of you go in long before it ends, and the black gauze is wrung out and forgotten over the armour rack.* *The orchid survives the night, somehow, and is found in the morning pressed flat in the pages of the widows’ ledger.* *She never explains it. When the drummers start the morning beat, she is humming, off-key, the way her mother sang.*`,
    },
    summer: {
      title: "The Officers’ Water",
      pages: [
        `*High on the old cone above the fortress, where Emberthroat’s first mouth went cold a thousand years ago, there is a lake: round and green and cold, the only cold water in the Wastes.* *At dusk the heat still comes up off the rocks in waves.* *Feng Ling sits on a sun-warmed boulder at the water’s edge with her knees drawn up, her short red silk wrap undone and fallen round her waist over a coral lace bandeau and briefs, her wine-dark hair dripping down her bare back. She has kept her bronze bracers on.* *She has already been in, and she looks at you with the satisfaction of a woman who has taken a fortress.* “The Green Eye. Officers’ water, under every captain who ever held the Wastes.” *She grins.* “Camp brats got flogged for swimming here. I know. I counted the stripes.”`,
        `“Eleven, I was, the first time I snuck up.” *She flicks water at you with her toes.* “Got caught. Got flogged. Came back the next summer.” *She leans back on her hands.* “The day I took Gou’s banner, seventeen, blood still on me, first thing I did, before I buried anybody: I walked up here and jumped in. In my boots.” *She laughs from the belly.* “Couldn’t swim. Never learned. Who teaches a camp girl to swim? Went down like an anvil.” *She shakes her head at the water.* “Bao hauled me out by the hair. First act as captain: nearly drowned in my own lake. He’s never told a soul. Best standard-bearer in the Wastes.”`,
        `*The sun goes, and the moon comes up fat over the crater rim, and she drops behind the boulder and comes up changed, the red wrap and the coral lace left on the rock.* *Now she wears a band of black lace edged in red across her breasts and briefs to match, and her body in the moonlight is all hard muscle and old scars, built by forty-li marches.* *She jumps.* *She comes up spluttering and swims back to the shallows, badly, with a great deal of splashing and determination, and stands waist-deep, water beading on her shoulders.* “Learned, since. Sort of.” *She wipes her face.* “Made it everyone’s water, too. Soldiers, freedmen, kids, every summer evening.” *A wicked look.* “Cleared it tonight with one bark. Get in, villain. I didn’t clear it for the frogs.”`,
        `*You wade in beside her. The water is cold enough to make you gasp, and she laughs at you for it.* *Then she sobers, chest-deep, watching the moonlight break on the ripples.* “Everything I know, somebody beat into me.” *She says it matter-of-fact, like a supply report.* “Drill, sabre, the march. Letters, even; old scribe in Gou’s camp rapped my knuckles every stroke I got wrong. Never learned a thing without a stick behind it.” *She turns her scarred hands over in the water.* “So I learned to swim by nearly drowning, and I still swim like I’m fighting the lake.” *She looks at you, and the grin is gone.* “I want to learn it properly. From you. But I don’t know how to be taught by somebody who isn’t going to hit me.”`,
      ],
      ask: `“So teach me, villain. How do you teach a woman who’s only ever learned anything under the stick?”`,
      answers: [
        {
          label: "Slowly. My hands under you, no stick",
          reply: `*You put one hand under her back and one under her knees, and lay her on the water.* *Every muscle in her is braced as if for a blow.* *You do nothing. You only hold her, and wait.* *It takes the moon a hand’s breadth up the sky.* *Then, by inches, she lets the lake have her: shoulders, then hips, then the iron set of her jaw.* “Huh,” *she says at last, very quietly, staring up at the moon.* “Nobody’s hitting me.” *A rough breath.* “That’s it? That’s how the rich brats learn?” *Her hand finds your wrist and grips it.* “Don’t let go yet. I’m not scared. I just don’t want you to.”`,
        },
        {
          label: "Race me across. You’ll learn to keep up",
          reply: `*Her eyes light like a war-drum struck.* “Race.” *She is already off, before you have finished, thrashing across the Green Eye in a storm of spray, swearing magnificently.* *You give her a head start and then pass her at an easy stroke, and swim slowly backwards in front of her so she can watch how it’s done.* *By the far side she has stopped thrashing. By the way back she is copying you, scowling with concentration.* *She hauls herself onto the rocks, gasping, triumphant.* “Lost. Learned.” *She shoves wet hair out of her face.* “That’s how I learned the sabre too, banner-lord. Losing to someone better. Only nobody hit me.”`,
        },
        {
          label: "Float first. The water’s on your side",
          reply: `“On my side.” *She snorts.* “Water’s never been on my side. It tried to kill me.” *But she lets you lay her back, one hand under her shoulders.* *You tell her not to fight it: the lake wants to hold her up; it is only her fists that pull her down.* *She unclenches them, slowly, one finger at a time.* *The water takes her.* “Oh.” *She lies there in the moonlight, arms out, hair drifting.* “Oh, it’s cheating. It’s doing the work.” *A wondering laugh.* “Twenty years I’ve been fighting the lake, and it wanted to carry me the whole time. Stupid lake.” *Her voice softens.* “Stupid me.”`,
        },
      ],
      close: `*Long after the moon has crossed the crater, the black lace lies on the warm boulder beside the red wrap, and the War-Queen of the Ashen Wastes floats in the officers’ water with her head on your arm, managing to look very pleased with herself.* *You walk down the cone at dawn with her hair still wet.* *Bao, at the fortress gate, takes one look at her and smiles into his helm.*`,
    },
    autumn: {
      title: "A Name for the Ledger",
      pages: [
        `*The banners came home three days ago, and every night since, the War-Queen has sat up at her map chest with the red ledger.* *Tonight the candle has burned down to a stub. Feng Ling sits on the camp stool with her red brocade arming doublet unlaced to the navel over an ivory lace bralette and high-cut briefs, her scarred legs bare, one heel hooked on the stool’s rung.* *Her tongue is between her teeth. Her fingers are black with ink.* *She is copying a name from the captains’ roll, stroke by stroke, looking back at it after every one.* “Thirty-one this year,” *she says, without lifting her head.* “Fewer than last year. Gods, still thirty-one.” *She blots it.* “Don’t you dare offer to write them for me. The scribe offered. I sent him to clean latrines.”`,
        `“If I can’t write them myself, I can’t send the silver.” *She says it as though it were obvious law.* “Widow gets her silver with the name in my hand, or she doesn’t get it. That way she knows I looked.” *She dips the brush and glares at the roll.* “This one’s a brat from the Iron Mothers. An, his name was. Peace. One stroke.” *She has written it wrong three times on the scrap beside her.* “The roof bit goes on top. I know the roof goes on top.” *She tries again. It comes out crooked.* “I can storm a wall in an afternoon, villain, and one character from a sixteen-year-old’s name beats me every autumn.” *She sets the brush down, very carefully, because her hand is not steady.*`,
        `*You take her ink-black hand and guide the stroke, roof and all, and An goes into the ledger straight.* *She stares at it until the candle gutters.* *Then she closes the book, gets up, and pulls the doublet off over her head.* “Not for the ledger, that. Only wear it for the names.” *She drags an ember-orange lace teddy from her chest, a shift of sheer ember silk over it, left open, and a harness of fine gold chains over both, and climbs the ladder to the fortress roof with a fur under her arm, and you after her.* *Up there the harvest moon hangs enormous and orange over the black glass. She drops onto the fur, tips the horned crown off beside her, and lies back with the gold chains glinting across her ribs.* *She has brought the brush. She draws on your palm with it, idly, by moonlight.*`,
        `*She is writing the same character on your palm, over and over: Peace.* “Every name in that ledger’s got a page.” *She doesn’t look up.* “Gou’s camp, Ashfall, every border since. Eighteen years of pages.” *The brush stops.* “Not Ma.” *Her voice goes flat as a blade.* “She died before the ledger. And I never knew her name.” *She lets that sit.* “Camp called her Cook, or the singer, or nothing. She called herself Ma to me. I was ten. You don’t ask your ma her name at ten. You think there’ll be time.” *She sets the brush down on the fur between you.* “So she’s got no page. Every brat who fell in my service has a page, and the woman who taught me to count hasn’t got one.”`,
      ],
      ask: `“So what do I write for her, villain? A ledger wants a name. I never knew it.”`,
      answers: [
        {
          label: "Write ‘Ma’. It’s the name she answered to",
          reply: `*She doesn’t answer at once; the gold chains across her ribs rise and fall twice.* “Ma.” *She turns it over.* “It’s not a name. It’s what brats call their mothers.” *You tell her it was the only name her mother ever answered to from her, and the only one that mattered.* *She looks up at the moon over the black glass.* “One stroke and a bit. I can write that. I could write that before I could write anything.” *A rough breath.* “First page, then. Before Gou’s camp. Before all of them.” *She picks the brush back up and draws it on your palm, carefully, the way a girl does.* “There. Ma. She’d laugh at the handwriting.”`,
        },
        {
          label: "Give her a name yourself. You’re a queen",
          reply: `*She sits up so fast the chains jingle.* “Name her? Me?” *She stares at you, outraged, and then not outraged at all.* “Queens name things. Forts. Roads. Banners.” *She looks out over the black glass for the length of a banner drill, and you watch her try names the way she tries strokes, and discard them.* “Chen,” *she says at last, slowly.* “Morning. She was always first up. Lit the cookfire before the drums.” *She is very quiet.* “Chen. In my hand. First page.” *She looks at you, eyes wet, chin up.* “If anyone says that’s not her name, they can take it up with the War-Queen.”`,
        },
        {
          label: "Ask Auntie Rong. She cooked beside her",
          reply: `*She opens her mouth, and shuts it.* *Then she puts both hands over her face.* “Rong.” *It comes out muffled.* “Rong cooked in the same baggage train. Eleven years, same fire.” *She drops her hands.* “Twenty-five years, villain. I’ve eaten that woman’s millet every day for twenty-five years and I never once asked.” *She laughs, cracked.* “Because I was scared she’d say she didn’t know either.” *She grips your hand, ink and all.* “Tomorrow. At dawn, before the queue. You stand next to me. If she knows, I write it. If she doesn’t, we try the other way.”`,
        },
      ],
      close: `*The moon goes down over the black glass, and the brush rolls off the fur, and the gold chains are found in the morning hanging on the horned crown.* *Before dawn she is up and dressed, waiting for you at the ladder with the ledger under her arm and a fresh page marked with a strip of red silk.* “Come on,” *she says.* “Queue’s forming.”`,
    },
  },
};
