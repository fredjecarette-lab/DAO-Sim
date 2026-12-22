import type { SeasonWriting } from "./types";

/** Liu Qing’s seasons. */
export const SEASONS_LIUQING: SeasonWriting = {
  id: "liuqing",
  turn: {
    winter: `“Winter, patron. The long nights.” *A soft hum.* “In the Pavilion they were the dearest of the year; men paid double for somewhere warm to talk.” *She tucks her hands into her sleeves and smiles at the snow.* “Now they’re mine, and I mean to waste them shamelessly: good wine, a hot brazier and…” *She lets the list trail away.* “Shall we say, one more thing?”`,
    spring: `“Spring. The rivers thaw, the bird market opens and every elder in the Metropolis starts writing poems to girls half his age.” *A hum.* “Three kinds of fool, and all of them talk.” *She tucks a sprig of white orchid behind your ear, pleased with the effect.* “My busiest season, patron. I’ll be sending you a great deal of news. Some of it will even be useful.”`,
    summer: `*She fans herself slowly on the shaded veranda, plum gauze clinging to her shoulders.* “Summer, patron. Banquet season. Hot rooms, loose tongues, warm wine.” *A hum.* “I loathe warm wine.” *She tips the fan towards the river.* “When the heat breaks tonight, come down to the water. I know a place where nobody listens. I should; I’ve checked them all.”`,
    autumn: `“Autumn. Moon-viewing, chrysanthemum wine and poets.” *She sighs.* “So many poets.” *She slips a folded note into your sleeve.* “The year’s harvest of secrets is in, patron. I’ve sorted it into three baskets: what you need, what you’ll enjoy, and what you’d rather not know.” *A hum.* “I’ve kept the third. It’s mostly about Zhao Linyu’s tailor.”`,
  },
  outfits: {
    winter2: `A quilted plum silk jacket edged with silver brocade over layered grey skirts, a hooded dove-grey wool capelet, a lit silk hand lantern; on a snowy lantern-hung street at dusk.`,
    spring: `An orchid-pink outing dress with long sleeves of plum gauze, a white orchid in her hair, a furled parasol; on a mountain ridge path beside wild orchids in spring sun.`,
    spring2: `A rain-dark cloak of oiled plum silk over a slim grey dress, an oiled-paper umbrella painted with orchids; at a rain-streaked Metropolis teahouse window, a note in her fingers.`,
    summer2: `A sleeveless lilac gauze top, a wrapped plum skirt slit to the knee, a folding fan; standing at the prow of a skiff on a lantern-lit summer river.`,
    autumn: `A deep wine-red layered hanfu with silver orchid embroidery, an amethyst hairpin, a wine cup in hand; at a moon-viewing banquet under red maples, pouring for no one.`,
    autumn2: `A plain grey silk robe, no paint, hair loose and tied with one plum ribbon; reading folded letters by a brazier at a lattice window, red maple leaves blowing in.`,
  },
  festival: {
    title: "Whispers on Lantern-Makers’ Row",
    painting: `The tiled rooftop of an old lantern shop above Lantern-Makers’ Row in the Jade Metropolis: Liu Qing in plum gauze lifts a plain paper lantern beside the Sovereign, the glowing street below, a sky full of rising lanterns.`,
    pages: [
      `*Lantern-Makers’ Row is the one street in the Metropolis that lights itself: every shop front hung three deep with frames still drying, paper still warm from the paste.* *Liu Qing finds you at the corner without seeming to look for you, in plum gauze and very little paint, and slips her arm through yours.* “Patron. You came to the right street.” *A hum.* “The princess has her dragons and the merchants have their canal, and the courtesans, who are not invited to either, come here.” *She steers you past a dozen bright shops to a narrow, dim one at the end, where an old man is still folding.* “Old Fu. He made every lantern the Pavilion ever hung. Including the dark ones.”`,
      `*Old Fu sells her two plain white lanterns without a word and waves you both towards the ladder at the back.* *His roof is a slope of old tiles above the whole glowing Row, and Liu Qing settles on the ridge as if it were a cushion on a dais, skirts tucked, ankles crossed.* “On the boat, lantern night was the one night the madam couldn’t sell.” *She turns a lantern in her hands.* “None of us could write, so we couldn’t ink a wish like proper girls. Instead each of us whispered into a lantern the one thing she would never tell a guest. Then we let it go.” *A soft hum.* “Nobody can buy what the sky has. It was the only honest trade I knew.”`,
      `*She bends her head over the lantern and whispers into its open mouth, both hands cupped round the frame so not a breath escapes, and the wind is the only thing on the roof that hears it.* *Then she lights it from the little lamp Old Fu sent up, holds it until it tugs at her fingers, and lets it rise.* *It goes up among a thousand others, and in a moment you could not say which is hers.* “Eighteen years I sold everything I heard,” *she says, watching the sky.* “I have kept exactly one secret a year, and every one of them is up there.” *She hands you the second lantern, still unlit.* “The boat girls whispered. Sensible girls wished. You may do both.”`,
    ],
    ask: `“Mine’s gone where no one can buy it. Now yours, patron: what do you wish for? Say it aloud. I promise to sell it only to people who deserve it.”`,
    wishes: [
      {
        label: "Rich markets and full halls for Cloudpeak",
        reply: `“Practical.” *A pleased hum.* “I like a man who wishes for things that can be arranged.” *She watches your lantern climb over the Row.* “A rich sect is a safe sect, patron. Every merchant who bribes the wrong elder this winter will find the right one already knows. I’ll make the whispers pay.” *She smiles behind her sleeve.* “Shall we say, a tithe of every scandal, delivered to your treasury?”`,
      },
      {
        label: "To see through every lie Heaven tells",
        reply: `*Her smile changes, the lazy curve going thin and keen.* “Heaven lies like a guest, my dear. Charmingly, and with a great deal of money behind it.” *She watches the lantern as if it might be listening.* “The trick is to pour it another cup and wait. It always says more than it meant to.” *A low hum.* “You already know the trick. You did it to me on your first night in the city.”`,
      },
      {
        label: "That every door she opens, she chooses",
        reply: `*She goes quiet, and for a moment there is no hum at all.* “That’s an expensive wish, patron. I’ve paid for it once already.” *She watches your lantern rise until it is lost among the others, as hers was.* “Twenty-two years ago a man chose my door for me and sold the key.” *Lightly, not lightly at all:* “Every door since, I chose. Including the one I left unlocked for you.”`,
      },
    ],
    close: `*When the sky has taken every lantern on the Row, she tears a strip from Old Fu’s spare paper and folds it as she folds her secret notes: three neat creases and a tuck, into a lantern no bigger than your thumb.* *She whispers into it, closes it, and slips it into your sleeve.* “Don’t open it,” *she murmurs.* “Or do. It’s empty. I only said it.”`,
    keepsake: {
      name: "Liu Qing’s Whispered Lantern",
      desc: `A paper lantern the size of a thumb, folded in three creases and a tuck like one of her secret notes. She whispered something into it on the lantern-makers’ roof. It says nothing at all, aloud.`,
      icon: `A tiny folded white paper lantern, three neat creases and a tucked flap, a plum silk thread at its top.`,
    },
  },
  boudoir: {
    winter: [
      `On a fur rug beside a lacquered brazier, knees drawn up, an open plum velvet coat trimmed with white fox over a lilac lace bandeau and high-cut briefs, a dark lantern at her door, snow on the sill.`,
      `On her stomach among silk cushions by a window over a frozen river, a dove-grey lace dudou worked with one white orchid, matching briefs under a low sheer gauze skirt, bare feet crossed, wine cup in hand.`,
    ],
    spring: [
      `Kneeling at an open window in a short orchid-pink lace chemise, a sheer blossom-printed gauze wrap at her elbows, spring rain and white petals blowing across her bare thighs, folded letters round her knees.`,
      `Standing at dawn among open, empty birdcages on her balcony, a plum lace bralette and high-cut briefs under a long sash of plum gauze wound loosely and slipping, a lark on the sill, blossom drifting.`,
    ],
    summer: [
      `Lounging on a reed mat on the deck of a moored skiff under paper lanterns, in a lilac lace camisole and tiny matching lace shorts damp with summer heat, bare legs, fireflies in the reeds, a fan.`,
      `Standing waist-deep in a dark summer river at night, a white lace bodysuit under a wet pale-plum gauze shift gone sheer and clinging, hair loose and streaming, lantern light broken on the water.`,
    ],
    autumn: [
      `On a moon-viewing balcony with a wine jug, a wine-red velvet robe sliding off one shoulder over a black lace corset and briefs, red maple leaves blowing round her bare feet, the full autumn moon behind.`,
      `Reclining on a daybed beside a brazier and a heap of red maple leaves, a silver-grey lace bralette, garter belt and sheer black stockings, a maple-red shawl at her elbows, moonlight through the lattice.`,
    ],
  },
  nights: {
    winter: {
      title: "The River That Froze",
      pages: [
        `*It is the longest night of the year, and a dark lantern hangs at Liu Qing’s door in the Silk-Lantern Wing: the courtesan is not receiving. She has hung it there herself.* *Inside, she sits on a fur rug by a lacquered brazier with her knees drawn up, a plum velvet coat trimmed with white fox hanging open over a lilac lace band and high-cut briefs, warming her hands over the coals as carefully as a musician tuning.* “Don’t come near yet, my dear. My hands are cold.” *A soft hum.* “A courtesan’s first lesson: never touch a man with cold hands. Cold hands lose tips.” *She turns them over the heat, palms, backs, palms again.* “Shall we say I would very much like to keep you?”`,
        `*When her hands are warm she draws you down beside her and lays them flat on your chest, satisfied.* “The winter I was twelve, the Crimson river froze. The whole of it, bank to bank. Madam Rong’s boat sat in the ice for forty days and not one guest could reach her.” *Her eyes go somewhere far down the river.* “No guests. No music, no wine, no paint. We burned the screens for warmth and slept in the hold in one great heap like puppies, and told stories until dawn. The madam raged. The cook taught us to play dice with dried beans.” *A hum, with something cracked in it.* “It was the happiest I had ever been. Forty nights that nobody bought.”`,
        `*Later she slips out of the coat, changes behind the screen, and crosses the room to the low window over the frozen stream, where cushions lie heaped in the moonlight, and stretches out on her stomach among them in a dove-grey lace dudou stitched with one white orchid, a skirt of sheer gauze slung low at her hips over briefs of the same lace.* *She pours herself a cup of wine. Then she looks at you and holds the jug up.* “Would you like some?” *She waits for your answer before she pours.* “You notice I asked. Twenty-two years I poured without asking. I still have to remind myself.” *She props her chin on one hand and watches the ice shine.* “Every winter since, I’ve stayed awake through the longest night. On purpose. Because once I could.”`,
        `“Do you know what this night cost at the Pavilion, my dear?” *She swirls the cup.* “More than any other in the year. The longer the dark, the higher the price. Men booked it in autumn.” *Her bare feet cross and uncross in the air behind her.* “I was sold every longest night for eighteen years. I never once saw the dawn come up on one I had chosen.” *She sets the cup down on the sill, very precisely.* “Tonight I’ve chosen. No one has paid. Nobody can. And now that I have it, I find I don’t know what to do with a night that isn’t for sale.” *A breath of a laugh.* “I’ve never been asked to plan one. Only to fill them.”`,
      ],
      ask: `“The longest night of the year, my dear, and nobody’s paying for it. Shall we say you tell me what you’d do with a night that can’t be sold?”`,
      answers: [
        {
          label: "Sleep beside her, and nothing else, until dawn",
          reply: `*She turns on the cushions to look at you properly.* “Sleep.” *She says it as though it were a foreign word.* “On the longest night of the year. With me in this.” *A hum, uncertain.* “Men paid a fortune for this night and never once slept through it.” *You tell her that is precisely why.* *She is quiet a while, the ice shining beyond her.* “I’ve never slept beside anyone who wasn’t paying for the privilege, or a frightened girl in a hold.” *She pulls a fur over you both and fits herself against your side, warm hands tucked under your arm.* “Very well. But you’ll wake me for the dawn.”`,
        },
        {
          label: "Everything, slowly, and the morning too",
          reply: `*Her eyes darken with pleasure.* “Everything.” *A slow hum.* “And the morning. Greedy man.” *She rises up onto her knees among the cushions, the gauze skirt sliding.* “No one ever booked the morning, my dear. It was the one hour that was always mine: when the last guest had gone and I could take off my face.” *She reaches back and loosens the dudou’s single knot.* “I’ll give it to you. Three conditions: you don’t hurry, you don’t leave before it’s light, and you look at me when the paint’s off.” *She smiles.* “I only mean the third.”`,
        },
        {
          label: "Tell stories till dawn, like the girls in the hold",
          reply: `*She laughs, startled and soft.* “Stories.” *She pulls a cushion under her chin.* “You’d spend the dearest night of the year telling tales on a floor.” *You tell her it is the only way you know of to make a winter night belong to someone.* *She smiles the smile she keeps for the hour after the last guest leaves, and her eyes are bright.* “Then you start. A true one. The girls always knew when you lied.” *She tucks her cold feet under your knee.* “And then I’ll tell you about the cook and the dried beans, and the night Madam Rong fell through the ice. I’ve saved it eighteen years for someone who’d laugh properly.”`,
        },
      ],
      close: `*The brazier is fed twice, then forgotten.* *Somewhere in the small hours the dark lantern at her door gutters out, and she does not get up to relight it, because there is no one in the world it needs to keep away.* *When the dawn comes up grey over the frozen stream, she is awake to see it, wrapped in the fur with you, her warm hands curled against your chest.* “Mine,” *she says to the light, and closes her eyes.*`,
    },
    spring: {
      title: "Open Cages",
      pages: [
        `*Spring rain blows in through the open window of her room in the Silk-Lantern Wing, and Liu Qing kneels in front of it in a short chemise of orchid-pink lace, a sheer gauze wrap printed with blossom loose at her elbows, letting it.* *White petals come in with the rain and settle on her bare thighs. Around her knees lie a dozen folded reports from a dozen informants, and she is reading none of them.* “The bird market opened today,” *she says without turning.* “I bought fourteen larks.” *A soft hum.* “My people think they’re message birds. They’ve been very impressed by my thrift.” *She plucks a petal from her knee and lets the wind have it.* “They’re on the balcony. In their cages. Until dawn.”`,
        `*You sit beside her in the window, and she leans against you without seeming to decide to.* “I was sold in the spring,” *she says, as lightly as she reports a tariff.* “My father owed for the New Year dice, and the boat came to collect when the river thawed. They carried me down to the dock past the bird market.” *Her fingers fold a report into a smaller and smaller square.* “Every stall was cages, three high, and every cage was singing. I thought they were singing because they were happy. I was nine. I thought a great many stupid things.” *A hum, very quiet.* “By summer I knew better. Every spring since, I buy a few. I can’t buy them all. I find I can’t buy none.”`,
        `*Before dawn she rises, changes the damp chemise for a plum lace bralette and high-cut briefs, and winds a long sash of plum gauze round and round over them, loosely tucked, which covers a good deal less than it pretends to.* *On the balcony the fourteen cages stand in a row on the wet boards, and the larks are stirring.* *She opens them one by one, unhurried, the gauze slipping at her shoulder each time she bends. Some birds burst out at once. Some sit in the open doorway, looking at the sky as though it were a trick.* “They always do that,” *she murmurs.* “The ones who sit. Every year.” *The last cage empties. Blossom drifts across the balcony from the orchard below.*`,
        `*One lark has not gone. It hops from the last cage to the balcony rail and sits there, preening, a pace from her hand.* *Liu Qing looks at it for the length of a lantern’s gutter.* “That one came back last spring too. I know her by the notch in her wing.” *She does not reach for it.* “She could be anywhere in the provinces. She sits on my rail.” *The sash has slid to her elbow; she doesn’t notice.* “When you gave me a door that locked from the inside, I told you I’d stay because I could go. I meant it.” *A hum, uneasy.* “Lately I wonder whether I’m the lark. Whether staying is a choice at all, or only a habit with a pretty name.”`,
      ],
      ask: `“If I were in one of these cages, my dear, and the latch were yours, would you open it? Knowing I might fly?”`,
      answers: [
        {
          label: "Open it, and leave the window open too",
          reply: `*She turns to you so quickly the lark startles, and resettles.* “And the window.” *You tell her: the cage, the window, the gate, the road down the mountain, every one of them open, every morning, for as long as she lives. Not because you want her gone. Because you want to know, every day, that she chose to be here.* *Her eyes fill and she laughs at herself for it.* “Every morning. That’s a great many open windows, patron. I’ll catch a chill.” *She leans into you, gauze and all.* “Leave them open. I’ll close them myself, from the inside.”`,
        },
        {
          label: "No cage. But you’d follow wherever she flew",
          reply: `*Her brows lift.* “Follow me.” *A low, delighted hum.* “The Sovereign of Cloudpeak, trailing a courtesan across the provinces like a besotted poet.” *You tell her a poet would lose her by the second province. You would not.* *She considers this with real professional interest.* “That isn’t an open cage, my dear. That’s a very long leash.” *Then, softer, her fingers tangling in yours on the rail:* “I find I don’t mind it. I’ve worn leashes. This feels more like being missed.” *She tugs you back in from the balcony.* “Come and miss me closer.”`,
        },
        {
          label: "The latch is on her side. It always was",
          reply: `*She lets the pause do her talking, as she taught it to.* “On my side.” *You remind her who bought two contracts with her own savings and her own nerve. Who chose the Pavilion, then chose to leave it. Nobody in this sect holds a key to her, least of all you.* *She looks at the lark on the rail.* “Then she isn’t trapped. She simply likes the rail.” *A slow breath.* “And staying isn’t a habit if you choose it again every spring.” *She lifts her hand at last, and the lark hops onto her finger, weighs her, and stays.* “There. Chosen. Again.”`,
        },
      ],
      close: `*The lark stays on the rail until sunrise, then goes about its business over the orchard, and comes back at noon.* *By then the plum sash lies somewhere on the balcony boards with the empty cages, and the rain has started again, soft and warm, and neither of you has gone to close the window.* *Her informants’ reports, unread, are found next morning drying on the sill.*`,
    },
    summer: {
      title: "Something I Can’t Use",
      pages: [
        `*The heat has not broken all day. By night the river below Cloudpeak is the only cool thing in the valley, and Liu Qing has hired a flat skiff with no crew and moored it in the reeds where the lanterns of the landing cannot reach.* *She lounges on a reed mat on the deck in a lilac lace camisole and a pair of matching lace shorts so small they are barely a rumour, damp with heat, fanning herself without much conviction.* “Thirty-one banquets this month, my dear.” *A tired hum.* “Forty-two secrets. Nine of them true. My head is a crowded room, and every guest in it is talking.” *She lays the fan over her eyes.* “I want one quiet thing.”`,
        `*Paper lanterns hang from the skiff’s little awning, swaying with the current.* “On the boat, the summers were worst,” *she says from under the fan.* “Hot cabins, drunk elders, nobody sleeping. So when the last guest snored, I’d go over the side.” *She lifts the fan to look at you.* “I taught myself to swim in that river at night, a stroke at a time. I could have swum to the far bank any night I liked. Twelve, thirteen, fourteen. I used to look at it.” *The fan drops again.* “There was a girl on that boat I had taught the pipa. She couldn’t swim. So I always swam back.” *A hum, very low.* “I’ve never told anyone that. You see, I’m already giving things away.”`,
        `*She sits up, unhooks a lantern from the awning and hangs it low over the water. Then she rises, steps behind the awning curtain, and comes out in a white lace bodysuit and a long shift of pale-plum gauze over it that will hide nothing at all once it is wet.* *She slips over the side without a splash, the way a girl learns to when nobody must hear.* *She stands waist-deep in the dark river with the gauze clinging and going transparent, her hair loose and streaming down her back, lantern light breaking in rings around her.* “Come in, my dear. It’s cool. It doesn’t remember anything.” *She tips her face to the stars.* “The river never sold a word I told it.”`,
        `*When you are in the water with her she floats on her back, arms spread, and talks to the sky.* “The trouble is, I file everything. Everyone. I can’t stop.” *She says it plainly, without the hum.* “A man smiles and I note which side. A girl says she’s tired and I wonder who kept her up. I’ve filed you too: what you eat when you’re worried, the sword form you do when you can’t sleep, the name you nearly said once at dinner and didn’t.” *She turns her head on the water to look at you.* “I hate it. I don’t want to keep you in my sleeve. Not you.” *Her fingers find yours under the surface.* “Give me something I can’t possibly use.”`,
      ],
      ask: `“Tell me something about you I can’t use, my dear. Not sell, not trade, not keep in my sleeve. Something perfectly useless.”`,
      answers: [
        {
          label: "You always see her laugh coming",
          reply: `*She stands up in the river, water streaming from her shoulders.* “Before I do?” *You tell her: there is a moment before she laughs, when her mouth goes still and her eyes give her away, and you have watched for it at every banquet since the first. You know it is coming a breath before the room does.* *She stares at you.* “That’s useless,” *she says, unsteadily.* “That’s entirely useless. No one would pay a copper for that.” *She is smiling, the still-mouthed moment arriving as you watch.* “Oh, you wretch. You’re doing it now.” *And she laughs, helplessly, into the dark river.*`,
        },
        {
          label: "What you’ll do when she leaves the river",
          reply: `*A slow, wicked hum.* “Is that useless, my dear?” *You lean close and tell her, quietly and in some detail, beginning at the wet gauze and continuing at leisure.* *She listens with her head tilted, the way she listens to a drunken elder confess his sins, and her colour rises with every item.* “Three things, you said,” *she murmurs when you finish.* “I counted seven.” *She wades past you to the skiff and hooks her elbows over the side, looking back over her wet shoulder.* “You’re right. That’s of no use to anyone at all. Except me.”`,
        },
        {
          label: "An old song no one living remembers",
          reply: `*She goes quiet in the water.* *You sing it low, barely above the river: a few lines from a mountain long gone, a work song, the kind sung by students carrying water up a stair that no longer exists.* *When you stop she does not speak for a while.* “I know every song in the provinces,” *she says at last.* “Every tavern song, every temple chant, every lullaby the river women sing. I’ve never heard that one.” *Her fingers tighten on yours.* “There’s no one to sell it to. No one alive knows it but you.” *She floats closer.* “And now me. Sing it again.”`,
        },
      ],
      close: `*Later the skiff drifts a little way loose from the reeds, and nobody minds, and the lanterns on the awning burn down one by one until only the stars are left.* *The heat breaks at last a little before dawn, a cool wind coming down off the mountain.* *She sleeps on the reed mat with her damp hair across your arm, and for once her face, asleep, is filing nothing at all.*`,
    },
    autumn: {
      title: "After the Guests Leave",
      pages: [
        `*The moon-viewing banquet has ended, and every guest has been poured for and sent down the mountain. This time she chose the guests.* *Now Liu Qing stands on her own balcony above the empty courtyard, a jug of chrysanthemum wine on the rail and red maple leaves blowing round her bare feet, in a wine-red velvet robe that has slipped from one shoulder over a black lace corset and briefs.* “My favourite hour, my dear.” *A soft hum.* “After the last guest. When the cups are cold and the room is mine.” *She pours herself a cup and holds the jug towards you, and waits.* “I found something this morning. I haven’t decided what to do with it.”`,
        `*She does not say what. She looks at the moon instead, very full and very white.* “Madam Rong had a saying for this season. ‘A lantern burns brightest in autumn, girls. Then it goes in the back room.’” *She turns the cup.* “She meant thirty. The girls who turned thirty went to the back boats, the cheap ones, where the guests are too drunk to look. One went every autumn. I poured them each a farewell cup.” *Her voice is perfectly even.* “I was always so clever. I’d bought myself out by twenty-seven. I had money, a name, a room of my own. I was never going to the back boat.” *A hum, with nothing under it.* “I’m thirty-one, my dear.”`,
        `*She takes your hand and leads you in from the balcony, shrugging the velvet off as she goes so it falls in the doorway like a fallen leaf.* *Behind the screen she trades the black for silver-grey: a lace bralette, a garter belt and sheer black stockings, a maple-red shawl about her elbows, and she lies back on the daybed beside the brazier, where a heap of red maple leaves waits to be burned.* *From the little drawer under the daybed she takes a folded note, three creases and a tuck, and opens it on her palm in the moonlight.* *Inside lies a single grey hair.* “This morning,” *she says.* “I pulled it out. And then I couldn’t throw it away. I folded it up like a secret.” *She almost laughs.* “Twenty-two years of habit, my dear. I don’t know what it is evidence of.”`,
        `*She closes the note again and holds it on her palm.* “My trade was in my face and my hands and my voice. I spent them very carefully. I invested well.” *Her thumb moves over the fold.* “And now there’s grey in it, and I find I’m not afraid of the back boat at all. I’m afraid of something much more foolish.” *She looks up at you from the daybed, moonlight across the lace, and she is not performing anything.* “That one day you’ll climb these stairs and find a woman whose hands shake when she pours, whom no one whispers to any more, and you’ll be very kind to her.” *A hum that breaks.* “I couldn’t bear kind.”`,
      ],
      ask: `“When I’m grey, my dear, and my hands shake pouring, and nobody tells me anything any more, shall we say you’ll still come up these stairs? And not out of kindness?”`,
      answers: [
        {
          label: "You’ll pour when her hands shake",
          reply: `*She looks at you the way she looks at a guest she has not yet decided to like.* *You take the jug from the floor where she set it and pour for her, as you did once at a banquet, when you made her spill for the first time in her life.* “When your hands shake, I’ll pour. When mine do, you will.” *She takes the cup, and her fingers are not quite steady now.* “You remember that.” *Her voice is thin.* “The elder’s lap. I made him pay for the robe.” *She drinks, and sets the cup aside, and draws you down onto the daybed beside her.* “Very well. That isn’t kindness. That’s a bargain. I can live with a bargain.”`,
        },
        {
          label: "You’ll want her more, grey and wicked",
          reply: `*Her mouth curves despite herself.* “More.” *You tell her a girl of twenty knows ten secrets and blushes at three. A woman of sixty will know everyone’s, and will be unbearable about it, and you intend to be in the front row.* *She laughs, low.* “Grey and wicked.” *She draws one stockinged foot slowly up your leg.* “I’ll be dreadful, my dear. I’ll terrorise your grandchildren’s suitors. I’ll know the price of every elder in the provinces and charge you double.” *She pulls you down by your collar.* “Start practising for it now. I insist.”`,
        },
        {
          label: "Her worth was never in her face",
          reply: `*She opens her mouth to argue and you do not let her.* *Her worth is in her ears and her nerve: the woman who bought two contracts with blackmail and never once boasted of it, who sold your plans to a hero and watched him walk off a cliff. None of that goes grey.* “And I am far older than I look,” *you add.* “If anyone goes grey first, it will be me.” *She stares.* “How much older?” *You do not answer.* *A long breath.* “Then we’ll go grey together, and nobody will be kind to either of us. Good.” *She burns the folded note in the brazier.*`,
        },
      ],
      close: `*The maple leaves are fed to the brazier one by one, a little red flame for each, and then forgotten.* *The moon crosses the lattice and goes down behind the mountain. The cold cups stand on the balcony rail until morning.* *At dawn she is awake before you, as she always is, watching your face in the grey light with the expression she wears when she has heard a secret worth more than gold, and has decided to keep it.*`,
    },
  },
};
