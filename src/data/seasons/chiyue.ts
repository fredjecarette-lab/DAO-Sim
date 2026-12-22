import type { SeasonWriting } from "./types";

/** Matriarch Chi Yue’s seasons. Canon: realmHalls/crimson_eclipse_abyss.ts (the Rim of the Wound, the cairn and its
 *  flame lilies, the tombs, the Vault, the scar on her left palm), realmNights/chiyue.ts (the round window over the
 *  crags, General the goat, the lost name and the lost sound of the sea), companions/packC.ts, walkTidbits/groupG.ts. */
export const SEASONS_CHIYUE: SeasonWriting = {
  id: "chiyue",
  turn: {
    winter: `*She stands at her round window with a goblet, looking down through the thin place in the wound.* “Winter down there, boy. Snow on the crags. The goats will be in the low pens, sulking.” *She sips.* “Thirty thousand years, and I still check whether someone’s brought them in.” *Her crimson eyes slide to you.* “Come and drink something warm with an old woman. I said old. Don’t agree.”`,
    spring: `“Spring, boy.” *She has earth under one crimson nail and has not noticed.* “The lilies at the cairn have put up green shoots, on void rubble, where nothing has any right to grow. The Steward is beside himself.” *A slow, pleased smile she tries and fails to flatten.* “I’ve been out there every morning, like a girl with new shoes. Come and look at them. Say nothing kind.”`,
    summer: `“Summer.” *She lounges on her throne, fanning herself with a dead Monarch’s decree.* “Below the sky the goats are fat and the sea is loud. Up here it’s only ever red, and the temperature of a cup of wine.” *She points the decree at you.* “I miss being too hot, boy. Bring me some weather. Bring me a peach. Bring me a pear and I’ll eat you.”`,
    autumn: `*She has a cup of wine in each hand and nobody to give the second to, until you arrive.* “Autumn. The season Monarchs march, boy; all three of mine came in autumn, with the harvest in and their tombs already built.” *She passes you the cup.* “Every year I sit on their roofs and tell them what they’ve missed. Come and help. This year they’ve missed you.”`,
  },
  outfits: {
    winter2:
      "A heavy over-robe of crimson brocade worked with gold moons, black gloves, rubies in her loose black-and-grey hair, at her round window looking down on snowy crags far below.",
    spring:
      "Crimson silks knotted up at the knee, sleeves rolled to the elbow, a silver hairpin used as a trowel, kneeling at a grey stone cairn among green flame lily shoots.",
    spring2:
      "A light robe of rose silk, a crimson sash, a flame lily behind one ear, walking the scarlet Rim of the Wound as petals blow past.",
    summer2:
      "A sleeveless sheath of crimson silk belted with gold chain, bare arms ringed to the knuckle, a goblet, sitting with her legs over the edge of the torn sky.",
    autumn:
      "Robes of deep wine-red and old gold embroidered with crescent moons, a goblet in each hand, sitting cross-legged on the roof of a jade Monarch’s tomb.",
    autumn2:
      "A black silk riding coat over crimson trousers and tall boots, hair bound up with ruby pins under a dark gold circlet, at the head of the Table of Exiles.",
  },
  festival: {
    title: "Lanterns Down the Wound",
    painting:
      "Matriarch Chi Yue and the Sovereign on the scarlet lip of the torn sky under a blood-red eclipse, red paper lanterns drifting downward away from them into an immense depth, toward faint mountains and sea far below.",
    pages: [
      `*Everywhere else in the world the lanterns go up.* *At the Rim of the Wound the exiles line the scarlet lip in their hundreds, an unlit lantern of red paper in every hand and a pebble of rubble tied beneath each on a cord, and Marshal Tu’s wardens walk among them checking the knots.* *Chi Yue arrives late, with a goblet, and the whole rim straightens.* “Up is where he lives, boy,” *she says, nodding at the faint lamp beyond the tear, very far away.* “I’m not sending him anything. Not a wish, not a lantern, not so much as a note.” *She steps round a groove in the stone without looking down.* “So up here we send ours the other way.”`,
      `*At a signal from Tu the exiles light their lanterns, lean out over the void and let go, and the pebbles carry them down: hundreds of red lights falling slowly away beneath your feet into the depth, swaying, turning, growing smaller and smaller until they look like stars.* “Below the sky they’ll see them come down and take them for falling stars,” *she says, watching.* “And make wishes on them. Mortals always do.” *A slow, wicked smile.* “So every exile up here who wants something sends it down to someone who wants something, and nobody prays to Heaven at all.” *She drinks.* “I started it, the first year. I couldn’t go up and wouldn’t go back. So I sent something down instead. Everyone thought I’d gone mad.”`,
      `*She takes a lantern from a warden, lights it with a snap of her fingers, and holds it out over nothing.* “This one is for a goat called General,” *she says, perfectly seriously,* “on a mountain above a village that’s been under the sea for twenty thousand years.” *She lets go. It falls, swaying, toward the far mountains.* *Then she takes a second lantern, lights it, and stands with it a moment longer than she needs to, looking down and a little to the south, toward where the Crimson Gorge would lie.* *She says nothing at all.* *Every exile along the rim finds something else to look at, by the one law.* *She lets it go, watches it out of sight, and turns to you.*`,
    ],
    ask: `“Wishes go down from here, boy, to people who’ll wish on them in turn. What’s yours? Make it worth falling for.”`,
    wishes: [
      {
        label: "That Cloudpeak’s cellars fill like yours",
        reply: `*She laughs, low and rich.* “Like mine! Boy, my cellars have wine in them older than your mountain.” *She watches your lantern fall.* “Very well. The Steward shall send a cask down a month, and you’ll drink it in your kitchens and grow very fat.” *She leans closer.* “Not the jar labelled ‘Do not’. Never that one. A demon god drank a cup of it and became a pacifist. I won’t have that happen to your sect.”`,
      },
      {
        label: "To climb higher than anyone has climbed",
        reply: `*Her smile goes still, and her eyes go up the tear, to the faint lamp very far away.* “Higher than anyone.” *She says it softly, and then she laughs.* “I climbed for eleven days, boy, with my bare hands, and the sky broke rather than let me in.” *She turns her left palm up, and turns it down again before you can look.* “So climb higher. Just don’t do it alone, and don’t forget what you meant to say at the top. That’s the hard part.”`,
      },
      {
        label: "That your second lantern lands where you meant it",
        reply: `*For a heartbeat the Abyss is perfectly silent.* *Her crimson eyes rest on you, dangerous and very still, and the exiles nearest you edge away.* “You noticed that.” *It is not a question.* *Then, slowly, something in her face gives.* “That’s not pity,” *she says.* “I’d know. That’s aim.” *She looks down into the dark where the second light has gone.* “Very well, boy. Wish it. I’ll allow it, once.” *She drinks.* “If anyone asks, you wished for gold.”`,
      },
    ],
    close: `*The last lanterns dwindle into the depth until there is nothing below but a scatter of faint red stars over the far mountains, and the exiles drift back to their dice.* *She presses into your palm a small pebble of scarlet rubble on a red cord, still warm.* “The spare weight,” *she says.* “I always tie two and cut one. Superstition. Keep a piece of the sky, boy. Everyone should.”`,
    keepsake: {
      name: "Chi Yue’s Lantern Weight",
      desc: "A pebble of scarlet rubble from the torn sky on a red silk cord: the spare weight from the Matriarch’s festival lantern, which she always ties and always cuts. It never quite goes cold.",
      icon: "A small polished pebble of glowing scarlet stone on a knotted red silk cord, a faint crescent moon scratched into it.",
    },
  },
  boudoir: {
    winter: [
      "Chi Yue sprawled on a black bearskin before a fire of red coals, a fur-lined crimson velvet robe fallen open from her shoulders over a black lace balconette, garter belt and sheer stockings, rings flashing, a goblet.",
      "Chi Yue at her open round window above snowy crags far below, a sheer black lace gown slit to the hip over a crimson lace bralette and briefs, a red fox fur coat hanging open.",
    ],
    spring: [
      "Chi Yue among flame lily petals on crimson silk, in a rose-red lace dudou worked with a gold crescent moon and matching briefs, a sheer lily-embroidered gauze robe slipping off her shoulders, bare legs crossed.",
      "Chi Yue in a sunken black-stone bath strewn with flame lily petals, a blush-pink lace teddy beneath a sheer rose gauze wrap clinging wet, hair pinned up with rubies, steam and candlelight.",
    ],
    summer: [
      "Chi Yue along the stone seat at her open round window in the heat, in a crimson lace bandeau and briefs under a low skirt of sheer black gauze slit to the hip, gold anklets, a goblet.",
      "Chi Yue waist-deep in a dark pool on a floating rubble-island, glancing over her shoulder, in a black lace bralette and high-cut briefs hung with long strands of gold beads and rubies, the eclipse red on the water.",
    ],
    autumn: [
      "Chi Yue on heaped wine-red velvet and old-gold silk among fallen copper leaves, in a black lace corset worked with gold moons and crimson lace briefs, a velvet shawl slipping round her elbows, a wine jar near.",
      "Chi Yue at her round window under a pale autumn moon beside the eclipse, a garnet lace bralette, garter belt and sheer stockings under a long open robe of old-gold silk embroidered with red maples.",
    ],
  },
  nights: {
    winter: {
      title: "The Coldest Night",
      pages: [
        `*Her chamber behind the Hall Above Nothing has a fire tonight, which it never has: red coals in an iron brazier that the exiles carried in under protest, because nothing in the Abyss is ever cold enough to need one.* *Chi Yue sprawls before it on a black bearskin in a fur-lined robe of crimson velvet that has fallen open from her shoulders and stayed there over a black lace balconette, garter belt and sheer stockings, her rings flashing on every finger, a goblet of hot spiced eclipse-wine in one hand.* *Her black and grey hair lies loose across the fur.* “It’s winter below, boy,” *she says.* “I like to keep it. Thirty thousand years, and I still light a fire when it snows down there, as if I might have to bring the goats in.”`,
        `*She holds out the goblet and you drink from it, and it is hot enough to make your eyes water.* “Everyone thinks I was born stubborn,” *she says, watching the coals.* “I wasn’t. I was made stubborn, at nine, on a ledge in a blizzard, with a goat.” *She laughs at your face.* “General had wandered off to eat something forbidden. I went up after him. The snow came down, the path went, and the two of us spent the night in a crack in the cliff with the wind trying to pull us out of it.” *She turns her goblet.* “He bit me four times. I held on to him anyway. In the morning the herders found us frozen together, both furious, both alive.” *A slow smile.* “I’ve been holding on to things that bite ever since.”`,
        `*Later she rises from the bearskin, and the velvet stays behind on it.* *When she crosses to the round window she has changed into a long gown of black lace so sheer it is more shadow than cloth, slit from the floor to her hip over a crimson lace bralette and briefs, and she shrugs a coat of red fox fur onto her shoulders, open, as she goes.* *Through the thinnest place in the wound, very far below, the crags lie white under snow, and the mist in the valleys is grey.* *She opens the window.* *The void wind comes in, and with it, impossibly, a breath of real cold carried up from the world below.* “There,” *she says, closing her eyes and breathing it in.* “That’s what I light the fire for. Not to keep it out. To feel it come in.”`,
        `*She stands in it until the snow has whitened her shoulders, the black lace stirring, the fox fur ruffling at her throat.* “That was the coldest I have ever been, boy,” *she says.* “Thirty thousand years. Eleven days on the face of the sky in Heaven’s lightning, and none of it as cold as one night in a crack with a goat.” *She looks at you over her shoulder, crimson-eyed, unhurried.* “Here’s the thing I’ve been wondering, since you came up my rubble wearing a new face.” *Her voice drops, dry and curious and not quite careless.* “You’ve lived longer than anyone but me. You’ve died at least once. And I don’t know your coldest night.” *She leans on the window frame.* “I should like to. I want to know who held on to you.”`,
      ],
      ask: `“So tell me, boy, since I’ve told you mine: what was the coldest night of your whole long life, and who held on?”`,
      answers: [
        {
          label: "The night Cloudpeak burned. No one held on",
          reply: `*She does not move.* *The cold comes in at the window round her, and she does not move.* “No one.” *She says it as she says the law: flatly, to keep anything soft out of it.* “Your own disciples. The ones you raised.” *You do not need to answer.* *She closes the window with one hand, very gently, as if it were a sleeping child’s door.* *Then she crosses the room and sits down beside you on the bearskin, close, and takes your hand in her ringed one, and holds on to it, hard, the way a girl once held a goat who bit.* “Late,” *she says roughly.* “Ten thousand years late. I know. Don’t you dare pity me for it.” *She doesn’t let go.*`,
        },
        {
          label: "This one. Hold on to me",
          reply: `*Her brows rise.* “This one? Boy, there’s a fire.” *You tell her there is a fire, and an open window, and a woman thirty thousand years old standing in the cold in black lace, and you would like to be held on to.* *She stares at you, and then the laugh comes up out of her, low and delighted.* “That’s not an answer. That’s a request.” *She leaves the window open, crosses the room, and pulls you up off the fur and into the fox stole with her, all at once, arms tight.* “There,” *she says into your hair.* “Holding on. If you bite, I won’t let go. I have form.” *She doesn’t, not when the snow comes in at the window, not when the fire dies to embers.*`,
        },
        {
          label: "My first night reborn. I held on to myself",
          reply: `*She turns from the window and looks at you properly, the way she looks at a jar in the Vault she has not yet tasted.* “Yourself.” *You tell her: a weak body in the ashes of your own mountain, rain, a name nobody remembered, and nothing to hold but the decision to get up.* *She lets you wait, which she has earned.* “Then you and I are the same kind of stubborn,” *she says.* “Made, not born. On a ledge, in the cold, with nothing.” *A slow, fierce smile.* “Good. I was afraid you’d been brave by temperament. That’s so dull.” *She holds out a ringed hand.* “Come here. You held on to yourself long enough. Let someone else take a turn.”`,
        },
      ],
      close: `*The window stays open and the fire stays lit, and the two do battle all night over the bearskin to see which wins.* *Somewhere past midnight the fox coat is lost and the black lace follows it, and she laughs about the cold against your throat and does nothing at all to keep it out.* *When the eclipse pales toward morning, the snow on the crags far below is pink, and she is asleep, holding on.*`,
    },
    spring: {
      title: "The First Thing She Grew",
      pages: [
        `*There is a clay pot on the ledge by her bed, and in it, against every law of the void, a flame lily is open: one bloom, orange-gold, ridiculous among the crimson.* *She has not mentioned it.* *She lies on her side on crimson silk scattered with its fallen petals, in a dudou of rose-red lace worked with a gold crescent moon and tied with black cord at her neck and back, briefs of the same lace, a sheer gauze robe embroidered with flame lilies slipping from her shoulders, her bare legs crossed, ruby pins holding up half her hair.* *She is watching the lily the way she watches a duel at her table.* “Don’t look at it, boy,” *she says, without looking away from it herself.* “It gets nervous. It’s the first thing I’ve ever grown, and it knows it.”`,
        `*She rolls onto her back and stares at the ceiling, carved with coiling clouds.* “Thirty thousand years I’ve broken things. Heaven. The sky. Three Monarchs, a dragon’s pride, a great many palaces, most of them deserving it.” *She lifts her hand, ringed to the knuckle, and looks at it.* “I was good at it. I’m still good at it. Nobody alive is better.” *She drops the hand on her stomach.* “And this spring I knelt in the dirt every morning for a month, with a hairpin, because I don’t know where trowels are kept, and something came up.” *She sounds almost offended.* “Do you know how frightening that is, at my age? To find you can do something you’ve never done, when you thought you were finished?”`,
        `*She gets up, takes the pot from the ledge, and carries it through the arch to where a sunken bath of black stone steams in the candlelight, and sets it on the rim where she can see it.* *Then she changes behind the arch into a teddy of blush-pink lace, and steps down into the water in a wrap of sheer rose gauze over it that the steam soaks at once, until it clings to every curve of her like wet petals.* *She sinks to her shoulders with a long, decadent sigh, a fallen petal floating by her chin.* *Her hair is coming down from its rubies.* “Come in, boy. The water’s hot and the company’s old.” *She watches the lily over the rim.* “I want to ask you something, and I want to be warm when I do it.”`,
        `*She rests her arms along the stone edge and her chin on her arms, and the steam curls round her face, softening it in a way the exiles would never be allowed to see.* “Here’s my question, and it’s an embarrassing one.” *Her voice is dry as old wine.* “If I can grow that,” *a nod at the lily,* “at thirty thousand, out of void rubble and spite, then what else can I grow? I’m not asking idly. I want something, and I don’t know what it is yet, and I haven’t wanted something I couldn’t name since I was a girl on a mountain.” *She turns her head on her arms to look at you.* “You see further than I do these days. Tell me.”`,
      ],
      ask: `“What else could an old woman grow, boy, at my age? Name me something. I’ll plant it tomorrow.”`,
      answers: [
        {
          label: "Old, beside me",
          reply: `*She studies you with an old rebel’s pleasure in a worthy opponent through the steam.* “Old.” *She tastes it.* “I’ve been old for twenty-nine thousand years, boy. I’m good at it.” *You tell her: not old alone. Old beside someone, the way a vine grows up a wall.* *Her eyes go very still.* *Then she pushes off from the rim and comes through the water to you, the wet gauze trailing, and settles against your chest as if she had always meant to.* “A vine on a wall,” *she murmurs.* “I’ll want a strong wall.” *She lays her head on your shoulder.* “Very well. Plant it. I’ll water it nightly and swear at it daily. That’s how I grow things.”`,
        },
        {
          label: "A vineyard, to spite the Steward",
          reply: `*She laughs so loud the lily trembles in its pot.* “Spite!” *She splashes you, deliberately.* “You know me far too well.” *She leans back against the rim, delighted, weighing it like a war.* “A vineyard on the rubble. My exiles drinking something they grew instead of something I stole.” *Her eyes go bright.* “It would take a century. The Steward would resign; he’s never once sat down, he might fall over.” *She flicks water at you again.* “Fine. One cutting. In a pot. If it lives, a terrace. If the terrace lives, a hillside.” *A slow, wicked smile.* “You’ll carry the soil. I’ll supervise. That’s the order of things.”`,
        },
        {
          label: "Something you could carry to someone below",
          reply: `*She goes very quiet in the water.* *The steam goes on curling; the lily goes on burning orange-gold on the rim.* “Below,” *she says, and the word has a great deal under it.* *You do not say a name. You do not need to.* *She turns the lily by its stem until the gold on its rim catches the light.* “A flower,” *she says at last.* “You could carry a flower down to a gorge without anyone having to say anything. It doesn’t talk. It doesn’t count days.” *Her voice is rough at the edges.* “Don’t call it pity, boy. It’s gardening.” *She reaches over the rim and touches one petal with a crimson nail, very gently.* “Next spring, then. When there are two.”`,
        },
      ],
      close: `*The bath goes cool before either of you notices, and the rose gauze ends up draped over the lily’s pot like a veil, which she says it will resent.* *She takes you back to the crimson silk and the scattered petals and does not hurry anything at all.* *In the morning the lily has dropped one more petal onto her pillow, and she keeps it, and pretends she has not.*`,
    },
    summer: {
      title: "The Sound of the Sea",
      pages: [
        `*Summer below the sky, and the Abyss is as it always is: red, warm as a cup of wine, utterly still.* *She hates it.* *Chi Yue lies along the stone seat beneath the open round window in a bandeau of crimson lace and a low skirt of sheer black gauze slit to the hip over crimson lace briefs, gold anklets on her bare feet, a goblet beside her.* *Far below, through the thin place in the wound, the crags are green, and beyond them, very faint, something silver moves.* “The sea,” *she says, when she sees you looking.* “You can see it from here, on a clear day, if you know where. I can’t hear it. I haven’t heard it in a very long time.” *She drinks.* “Sit down, boy. Fan me. I’m nostalgic, and it makes me cross.”`,
        `*You fan her with a dead Monarch’s decree, and she closes her eyes.* “Summers on that mountain, the village went down to the water every evening.” *Her voice is unhurried, almost drowsy.* “The fishermen mending nets, the children shrieking, the goats standing at the edge looking betrayed.” *A small smile.* “I swam like a seal. I was the only girl who’d go out past the rocks.” *Her fingers trail off the seat toward the floor.* “And somewhere in the first ten thousand years I lost the sound of it. I can see the waves in my head, boy. I can see them breaking. I can’t hear them.” *She opens her eyes, crimson and dry.* “It’s a small thing. It’s a stupid thing. It’s the one I mind.”`,
        `*She gets up, as if to escape the subject, and you follow her out through a door you have never seen opened, onto a little floating island of scarlet rubble moored beside her chamber, where a pool of dark water lies in a hollow of the rock.* *She steps behind a spur of rock and comes out in a black lace bralette and high-cut briefs, leaves the crimson and the gauze on the stone and walks into the pool, and the eclipse lies red across its surface, and it takes her to the waist.* *From behind there is only the thin black lace, long strands of gold beads and rubies looped from her neck down her wet back, and her loose black and grey hair.* *She cups the water and lets it run through her fingers.* “Void water,” *she says.* “No waves. It never moves unless I move it.” *She slaps the surface once, and listens.* “No. Nothing like.”`,
        `*She stands still in the dark water with her back to you, the rubies catching the eclipse light.* “I’ve had thirty thousand years to get used to losing things, boy,” *she says.* “Names. Faces. Everyone I ever let into that room.” *Her voice is perfectly level.* “I don’t mind the big ones any more. The big ones I decided to mind, and I did it properly, and I finished.” *A ripple spreads from her hand.* “It’s the little ones I can’t forgive. The sound of a thing. The smell of a goat in the rain. My mother’s voice saying my name, which I don’t even know.” *She turns her head, just enough to look at you over one wet shoulder.* “You’ve heard the sea lately. Tell me what it sounds like. Don’t be poetic about it.”`,
      ],
      ask: `“Go on, boy. What does the sea sound like? Not like a poet. Like someone who was there.”`,
      answers: [
        {
          label: "Like breathing. Slow, and never stopping",
          reply: `*She is quiet for so long that the ripples die away round her.* “Breathing,” *she says.* *You come down into the water behind her, put your arms round her waist, and breathe, slowly, against her back, the way the sea does on a calm night: in, and the long pull out.* *She lets the pause pour out like old wine, slowly.* “Again,” *she says roughly.* *You do it again.* “Oh,” *she says, and leans back against you, the rubies cold between you.* “Oh, yes. That’s it. That’s exactly it.” *Her hand finds yours on her stomach and holds it there.* “Don’t stop, boy. Thirty thousand years. Don’t you dare stop.”`,
        },
        {
          label: "I won’t tell you. I’ll take you to hear it",
          reply: `*She turns round in the water, gold sliding, and stares at you.* “Take me.” *You tell her: down through the sky, to a beach, any beach, tonight if she likes, and she can stand in it to her waist and hear it for herself, and complain about the cold.* *Her crimson eyes are very bright.* “Do you know how long it is since I went below the sky for something I wanted, and not to break it?” *She does not wait for an answer.* *She wades to you, takes your face in her wet hands, and kisses you hard.* “Tomorrow. At dawn. I want to hear it wake up.” *A wicked smile.* “If there are pears on that beach, boy, you’ll deal with them.”`,
        },
        {
          label: "Like a crowd that never finishes arguing",
          reply: `*She laughs, startled, and the dark water ripples out from her in rings.* “Arguing!” *You tell her: rushing in, certain of itself, falling over its own feet on the stones, dragging back out muttering, and coming in again louder, never once admitting it lost.* *She has turned round to listen, chin up, eyes half closed.* “Yes,” *she says slowly.* “Yes. It never shut up. My mother used to say it was the drowned arguing over who drowned first.” *She stops, and her eyes open wide.* “My mother used to say that.” *She puts a wet hand over her mouth.* “I had that, and I didn’t know I had it. Say it again, boy. The whole thing.”`,
        },
      ],
      close: `*She makes you tell it again, and then again, in the dark water under the eclipse, until the rubies are warm from your hands and she is laughing at things her mother said that she did not know she remembered.* *You carry her in at last, dripping, to the stone seat by the window.* *Toward morning, far below, the sea is silver again, and she lies with her ear on your chest, listening to the slow tide of your breathing.*`,
    },
    autumn: {
      title: "What She Wrote",
      pages: [
        `*Far below the sky an autumn storm is walking the crags, and every few breaths the lightning lights the thin place in the wound from beneath, so that her chamber flickers white through the crimson.* *She has had the copper leaves of some lower forest brought up and scattered across the floor, because, she says, autumn ought to crunch.* *Chi Yue lies among heaped wine-red velvet and old-gold silk in a corset of black lace worked with small gold moons, crimson lace briefs at her hips, a velvet shawl slipping round her elbows, a wine jar at her elbow and a cup in her right hand.* *Her left hand lies on the velvet, palm down, very still.* “Storm, boy,” *she says.* “Sit on the side that isn’t my left. It aches when it storms, and I’m in a temper about it.”`,
        `*You sit on her right, and pour, and she drinks.* “Thirty thousand years,” *she says, watching the lightning flicker.* “Every other wound Heaven ever gave me healed out of courtesy. This one aches every autumn, when the storms come, like an old woman’s knee.” *She turns her left hand over on the velvet at last, and you see it: a thin white line across the palm, the only scar on her.* “I wrote on that palm, before I climbed. The first thing I meant to say to whoever sits at the desk.” *Her mouth curls.* “On the third day the lightning burned it off, and I laughed, because I couldn’t remember a word.” *Thunder rolls up through the wound.* “The exiles think I laughed at Heaven. I laughed at myself.”`,
        `*She rises, restless, kicking up copper leaves, and changes: a garnet lace bralette, a garter belt and sheer stockings, and over them a long robe of old-gold silk embroidered with red maple leaves, which she does not tie.* *She goes to the round window and stands between the flicker of the storm below and the pale autumn moon above, beside the eclipse, two lights in one window.* *She holds up her left hand against the glass.* “I’ve had thirty thousand years to remember what I wrote,” *she says.* “I’ve tried a thousand times. Something grand. Something rude. A curse in a dead dialect.” *Lightning whitens her face from below.* “And lately, boy, I think I know what it was. I think I’ve always known. That’s why I couldn’t find it.”`,
        `*She does not look round.* “I think it was ‘Why me?’” *She says it quickly, as if it might bite.* “Not a challenge. Not a war cry. A herd-girl’s question. ‘Of all the girls on all the mountains, why did you write me?’” *Her hand stays flat on the glass, the white scar silver in the moonlight.* “The great rebel of the Eclipse, who tore the sky, climbed eleven days to ask Heaven why it picked on her.” *Her laugh is short, and there is no wine in it at all.* “You see why I never wanted to remember. If that was it, then I wasn’t magnificent. I was frightened, and very high up.” *She turns at last, robe open, crimson eyes fierce.* “Don’t look soft. Answer me.”`,
      ],
      ask: `“If that’s what I climbed to say, boy: can you still want a rebel who was only ever a frightened girl asking why?”`,
      answers: [
        {
          label: "Frightened, and climbing anyway. That’s the rebel",
          reply: `*She stares at you, and the lightning flickers between you.* “Anyway.” *You tell her a fearless girl would have stayed with her goats; it takes fear to climb for eleven days.* *She looks at you the way she looks at a blood-moon: as if it were put there for her.* “Anyway,” *she says again, slowly, as if she had found the missing word on her palm.* “Not magnificent. Anyway.” *She takes your hand and lays it on her scarred palm, flat, palm to palm.* “That’s better than anything I ever wrote, boy. I’d have been ashamed of something grand.” *Her fingers close round yours.* “It aches less. Don’t you dare say anything kind about it. Just hold it.”`,
        },
        {
          label: "Ask it again, at the desk. I’ll hold your coat",
          reply: `*Her eyes go wide and crimson and delighted.* “Again.” *You tell her: at the desk, when you get there. She’ll stand at your shoulder, and when you are done she can ask her question, aloud, to his face, and you will hold her coat for once.* *She laughs, low and fierce.* “‘Why me?’ To his face. After thirty thousand years.” *She considers it like a vintage.* “And if he hasn’t an answer, boy, I’ll have one out of him in a dialect he’s forgotten.” *She comes away from the window and pulls you up by your collar.* “Yes. I’ll ask. And then I’ll ask him why you, while I’m at it. I suspect it’s the same answer.”`,
        },
        {
          label: "Heaven never answered. Let me",
          reply: `*She stops with one hand on the shutter, and lets the robe slip from her shoulder without noticing.* “You.” *You tell her: because she was the one who looked up from the page. Because on all those mountains she was the one who read it and said no.* *The storm flickers below; she does not move.* “That isn’t an answer to why it wrote me,” *she says at last, very low.* *You agree. It is an answer to why you would have.* *Her breath goes out of her in something that is almost a laugh and almost not.* “Thirty thousand years,” *she says,* “and the only one who ever answered was the boy who refused me.” *She takes your face in her scarred hand.* “It’s a good answer. I’ll keep it. Come here.”`,
        },
      ],
      close: `*The storm walks off down the crags toward the sea, the lightning stops, and only the moon and the eclipse are left in the round window.* *The old-gold silk ends among the copper leaves, and the garnet lace unhooks under your fingers with no help from her at all, for once.* *Toward dawn she sleeps with her left hand open on your chest, palm up, and in the morning she says it hardly ached.*`,
    },
  },
};
