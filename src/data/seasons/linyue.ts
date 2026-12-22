import type { SeasonWriting } from "./types";

/** Lin Yue’s seasons. */
export const SEASONS_LINYUE: SeasonWriting = {
  id: "linyue",
  turn: {
    winter: `*She takes your hands between hers without asking.* “Senior Brother, they’re cold again. They’re always cold.” *She rubs them briskly, like a poultice.* “Winter used to be fever season, when I sat up every night with someone. This year I’ve stocked forty jars of ginger tea and every spare quilt on the mountain. If anyone catches a chill, they’ll have to get past me first.”`,
    spring: `“The dew grass is up by the gate steps!” *She is breathless, soil on both knees.* “It was the first thing I saw when I climbed your stair, and I was too frightened to look at it properly.” *She holds out a muddy hand to be pulled along.* “I’m looking now. Come and see the new beds, Senior Brother? I’ve labelled every one. Twice.”`,
    summer: `“Summer, Senior Brother! The river meadows are nearly in bloom, and the sickroom smells of mint instead of fever.” *She fans herself with her herbal and loses three pressed flowers to the wind.* “Oh no. Oh... never mind. I’ll find more.” *She smiles after them.* “That’s the nicest thing about summer. Everything grows back.”`,
    autumn: `*She comes in smelling of drying racks, a basket of roots on each hip.* “Autumn is the healer’s harvest. The roots are strongest now.” *She pushes one basket into your arms.* “I’m going to dry enough to see the whole sect through winter, and you through all your foolish fights. I’ve seen your sleeves, Senior Brother. I know what’s on them.”`,
  },
  outfits: {
    winter2: "A quilted apricot jacket embroidered with pink lotuses over a long rose skirt, a cream wool shawl, chestnut braid pinned up, carrying a ginger-tea basket across a snowy herb terrace.",
    spring: "A light peach-and-white outing hanfu with a short blossom-pink half-cape, lotus pins in her chestnut braid, a basket of seedlings, under falling apricot blossom.",
    spring2: "A soft rose oilcloth rain cape over a plain healer’s robe, sleeves tied back with bandage strips, wooden clogs, kneeling to stake the lotus beds in spring rain.",
    summer2: "A sleeveless apricot short jacket over a pale pink wrap skirt hitched for wading, a wide straw hat over her braid, barefoot, gathering herbs in a sunny river meadow.",
    autumn: "A layered russet-and-peach robe with a cream inner collar, a herb satchel at her hip, dried lotus in her chestnut braid, among drying racks on a golden terrace.",
    autumn2: "A rose moon-festival hanfu with long pale pink sleeves, hair dressed high with pearl lotus pins, a little rabbit lantern in hand, on a moonlit terrace among osmanthus trees.",
  },
  festival: {
    title: "Lanterns Down the Terraces",
    painting:
      "Night on the Azure Mist tea terraces: Lin Yue in peach festival hanfu kneels beside the Sovereign at a stone water channel, setting a lotus-leaf lantern afloat, while a staircase of tiny floating lights steps down the terraced hillside into the dark valley.",
    pages: [
      `*Lin Yue takes you down from Cloudpeak at dusk, to the tea terraces of Azure Mist where she grew up, and will not say why until you are there.* *The terraces climb the valley side in green steps, a stone channel running down through every one of them, and the pickers are already kneeling along it with baskets of folded leaves.* “Lotus-leaf lanterns,” *she says, a little breathless.* “The pickers make them for the festival. A leaf, a stub of candle, a name on a strip of paper.” *She lifts the basket she has carried all the way from the gate, heavier than it looks.* “I made mine this morning. Forty-three. Sorry. It’s rather a lot.”`,
      `*You kneel beside her at the head of the channel. Every lantern in her basket has a paper slip tucked under its candle, written in her small, careful hand.* “When I was little we had no coins for lanterns, so I folded these from fallen leaves and wrote Brother’s name on all of them. One for every fever he lived through.” *She unfolds a slip: a junior’s name, and under it, ‘broken arm, set clean’.* “Now I write everyone I healed this year. So the year knows they’re still here.” *Further down the terrace someone laughs too loudly and is hushed: Su Tang, selling tea from a tray, waving at you both with one hand and spilling with the other.* “Don’t wave back,” *Lin Yue whispers.* “She’ll come over and tell you things.”`,
      `*She lights the first lantern from your hand and sets it on the water. It bobs, turns, and slips over the lip to the next terrace, and the next.* *All down the hillside the pickers are doing the same, until the channel becomes a staircase of small lights stepping down into the dark valley, one terrace at a time.* *Lin Yue lights hers one by one and reads every name aloud as it goes, softly, as if introducing them to someone.* *Near the bottom of the basket she hesitates over one slip and turns it face down before you can read it.* “That one’s... private.” *She sets it afloat very quickly and watches it out of sight, her ears turning pink.*`,
    ],
    ask: "“The pickers say you make one wish as the last lantern goes over the edge. What will you wish for, Senior Brother?”",
    wishes: [
      {
        label: "That Cloudpeak’s sickroom stands empty all year",
        reply: `*She laughs, then thinks about it, and stops laughing.* “An empty sickroom. That’s the best wish anyone could make for a healer.” *She turns the empty basket over in her hands.* “I’d have nothing to do. I’d sit in a room full of clean bandages and be bored, and the whole sect would be well.” *She smiles down the terraces.* “I’ll still stock the jars. Wishes are wishes and medicine is medicine. But thank you. Truly.”`,
      },
      {
        label: "A Dao as steady as a good pulse",
        reply: `*She reaches for your wrist without asking, the way she always does, and lays two fingers on it.* “Yours is already the steadiest pulse I’ve ever felt. Like a man who has walked a very long road and isn’t tired of it yet.” *She holds on a moment longer than she needs to.* “But I’ll wish it with you. Steady, and strong, and never in a hurry. And if it ever stumbles, I’ll be right here to take it again.”`,
      },
      {
        label: "A long life for her, and every spring of it",
        reply: `*Her hands go still on the basket.* “A long life.” *She says it as if no one has ever wished it for her before, and perhaps no one has.* “People always wished Brother luck. They wished me... a peaceful end, mostly. Kindly.” *She watches the last lantern slip over the edge into the dark.* “Every spring of it? Even the muddy ones?” *Her smile wobbles, and holds.* “Then I’ll have to stay terribly healthy. It would be rude to waste your wish.”`,
      },
    ],
    close: `*Walking back up the terraces in the dark, she stops at the channel’s head and fishes out one lantern that never left: a practice one, its leaf already dry, its candle spent.* “The first one I made this morning.” *She presses it into your hands.* “Keep it? It has your name in it. I wrote yours before anyone’s. So the year knows you’re still here.”`,
    keepsake: {
      name: "Lin Yue’s Lotus-Leaf Lantern",
      desc: "A little lantern folded from a dried lotus leaf on the Azure Mist tea terraces, its candle burnt down to a stub, with a paper slip under it bearing your name in a healer’s careful hand.",
      icon: "A small lantern folded from a dried green lotus leaf, a burnt-down candle stub inside, a paper slip tucked beneath it.",
    },
  },
  boudoir: {
    winter: [
      "Lin Yue kneels by a glowing brazier, a white fox-fur wrap slipping off her shoulders over a peach lace dudou embroidered with one pink lotus and matching briefs, braid half undone, snow at the window.",
      "Lin Yue curls on a heavy quilt by a frost-flowered window, in a sheer blush-pink lace night slip on two narrow straps and thigh-high cream wool stockings, one candle, her loose braid across the pillow.",
    ],
    spring: [
      "Lin Yue sits on a rain-dark veranda edge in a short sheer apricot gauze robe tied once over an apricot lace bralette and briefs, petals stuck to her damp shoulders, a spring thunderstorm beyond.",
      "Lin Yue leans on a rain-wet pavilion rail above the herb terrace after the storm, in a pink lace bodice laced with ribbon and matching briefs tied with bows, apricot blossom drifting into her hair.",
    ],
    summer: [
      "Lin Yue lies on a bamboo mat on a hot night veranda in a coral lace camisole and a short sheer wrap skirt over lace briefs, bare legs, a round fan, fireflies, a night-blooming flower opening.",
      "Lin Yue stands waist-deep in a moonlit lotus pool, a white lace bralette and briefs under a thin gauze shift gone sheer and clinging, chestnut hair wet and loose, lantern light gold on her shoulders.",
    ],
    autumn: [
      "Lin Yue kneels at a low table before a round moon window, a dusky rose satin robe slipped from both shoulders over a rose lace balconette, sash knotted twice, mooncakes, osmanthus wine, a huge golden moon.",
      "Lin Yue sits among red maple leaves blown across a bed under an open lattice, in an amber lace dudou tied with gold cord, matching briefs and sheer peach stockings, knees drawn up, a lantern glowing.",
    ],
  },
  nights: {
    winter: {
      title: "The Winter Watch",
      pages: [
        `*Snow has buried the herb terrace to the tops of its slate tags. In her room beside the sickroom, Lin Yue has built the brazier up until the paper window sweats, and she kneels before it on a quilt with a white fox-fur wrap around her shoulders.* *Beneath it is a dudou of peach lace, embroidered with one pink lotus over her heart, and briefs of the same lace. Her braid has come half undone.* “Don’t laugh. It’s Su Tang’s fur. She says no one can be brave in winter without one.” *She holds both hands out to the coals, and then, after a moment, holds them out to you instead.* “Your hands are cold again, Senior Brother. Give them here. I’m a healer. It’s allowed.”`,
        `*She warms your hands between hers, slowly, and the fur slides lower on her shoulders as she works.* “Winter was fever season. In exile, Brother caught something every year, and every year I sat up with him.” *Her thumbs find your pulse and stay there.* “I learned to wake every hour without being woken. I’d lay my hand on his chest and count the breaths. Twelve to a slow count... thirteen if he was dreaming.” *A small laugh.* “I still do it. Every winter I wake every hour. Last night I counted yours four times.” *She ducks her head.* “You breathe so slowly. Like a man who’s never once been in a hurry. It’s terribly hard to count.”`,
        `*Near midnight she banks the brazier, slips behind the screen, and comes out in a night slip of blush-pink lace so thin the candle shows through it, on two narrow straps, with thigh-high cream wool stockings.* *She curls up on the heavy quilt by the frosted window before you can say a word, tugging one corner over her knees.* “The fur was too warm. That’s all. It’s a medical decision.” *Frost flowers climb the window behind her, white as feathers.* “The winter I was nine, I sold my coat for willow bark. Brother found out and gave me his. He walked about in his summer robe for a month and told everyone he didn’t feel the cold.” *She smooths the quilt flat.* “He was so kind, then. Before the ring.”`,
        `*She lies back, her braid spilling over the pillow, and looks at you a long moment.* “Nobody ever sat up for me. Not once. I was always the one awake.” *Her fingers find the edge of your sleeve and hold on.* “Fairy Yun Xi would have, if she’d known. But I never told her when I was ill. Healers aren’t supposed to be.” *The candle gutters. Outside the snow keeps falling without a sound.* “I’m so tired of counting, {name}. Ten winters of it. My ears listen for breathing even when I’m asleep.” *She says it shyly, and then again, firmer, the way she says things now:* “Just once, I want to be the one who sleeps.”`,
      ],
      ask: "“Tonight, will you keep the watch? Count for me, and let me be the one who sleeps?”",
      answers: [
        {
          label: "Promise to keep the watch until dawn",
          reply: `*Her eyes go bright.* “Until dawn? You’ll be so bored. There’s nothing to do but listen.” *You tell her you have listened to far worse things for far longer. She laughs, and then stops, because you have laid your hand over her heart the way she lays hers on a patient’s.* “Twelve to a slow count,” *she whispers.* “Thirteen if I’m dreaming. Wake me if I stop... no. Don’t wake me. Just stay.” *She turns her cheek into your palm.* “I’ll know you’re there. I think I’ll know it even asleep. That must be what it was like for Brother. Knowing.”`,
        },
        {
          label: "Offer to keep her too busy to count",
          reply: `*She goes scarlet from the slip’s straps to the tips of her ears.* “Senior Brother! That’s... that’s not a watch. That’s the opposite of a watch.” *But her fingers have not let go of your sleeve; they have tightened.* “Though I suppose a tired patient sleeps soundly. Very soundly. It’s in every herbal.” *She turns back the quilt, very brave and very pink.* “You’ll have to be thorough. If I’m still awake at the third watch, I’ll start counting out of habit. And then I’ll count yours, and you’ll never hear the end of how slowly you breathe.”`,
        },
        {
          label: "Suggest you share the watch, by halves",
          reply: `“By halves.” *She tries the words out the way she tries a new remedy.* “Healers do that in a plague season. One sleeps, one watches, then they change, and nobody breaks.” *She considers you very seriously.* “I never had anyone to change with. I didn’t know it was allowed for ordinary nights.” *She settles against you, decided.* “Then tonight is yours, because you offered first, and tomorrow night is mine. I’ll count your breaths and pretend it’s work.” *A small yawn.* “And next winter we’ll do it again. And the one after. That’s a very long sort of medicine.”`,
        },
      ],
      close: `*She is asleep before the candle is out. The snow goes on falling against the frosted window; the brazier ticks as it cools.* *Once, deep in the night, out of ten winters’ habit, her hand creeps across the quilt to rest on your chest and count, and gives up somewhere before twelve, and stays.* *At dawn she wakes slowly, the first time in ten winters she has woken because she was done sleeping, and stares at you, astonished.* “I didn’t count. Not properly. Not once.”`,
    },
    spring: {
      title: "The First Thunder",
      pages: [
        `*The first thunder of the year arrives after dark, rolling down off the peaks like a cart down a long stair.* *Lin Yue is sitting on the edge of the veranda when it comes, in a short robe of sheer apricot gauze tied once at the waist over an apricot lace bralette and briefs, bare feet tucked beneath her, spring rain beading on the boards. At the first roll she does not move. At the second, her hand finds the hem of your robe and closes on it.* “Sorry.” *She does not let go.* “I’m a healer. I stitched a man’s scalp in a hailstorm once. I’m not afraid of weather.” *Lightning whitens the terraces, and her knuckles whiten with it.* “Only of this one kind.”`,
        `“Spring’s first thunder wakes the insects, the pickers used to say. It woke me too, every year, since I was small.” *The rain thickens. Petals from the apricot by the gate come loose and stick to her damp shoulders.* “And then at the lotus rites it came for me properly. I saw the bolt choose my terrace. I saw you step into it.” *She tucks a loose strand behind her ear.* “Your sleeve was smoking. I had my hands on your burns before I’d even screamed.” *Another roll, nearer. She shuts her eyes.* “Since then I feel every thunderclap on my skin first, as if it’s still looking for me. As if it only missed.” *Her grip on your hem tightens.* “And I catch you looking at my wrist.”`,
        `*The storm passes as quickly as it came. When the last roll has gone grumbling off towards Azure Mist, she stands and slips inside, and when she comes back out the wet gauze is gone and she has made up her mind.* *She wears what Su Tang must have dared her to buy: a bodice of soft pink lace, laced up the front with ribbon, and briefs tied at each hip with matching bows.* *She walks out barefoot to the pavilion rail above the herb terrace, where everything smells of wet earth and blossom, and leans there, not quite looking back.* “There. Now you have something else to look at besides my wrist.” *Her voice shakes, very slightly.* “Please look.”`,
        `*Below, the terraces glisten, every slate tag shining. Apricot blossom drifts in on the wind and catches in her hair.* “I counted the gaps tonight. Between the flash and the roll. I couldn’t help it.” *She turns her wrist over on the wet rail, the pale inside upward, where a thread only you could see once ran.* “Healers count everything. Pulses, breaths, drops. Counting is how we stop being afraid.” *At last she turns to face you, colour high, chin up.* “But I can’t count the one thing I want to know. You can.” *Thunder mutters, very far off, and this time she does not flinch.* “{name}... I want the truth. Not the kind truth. The true one.”`,
      ],
      ask: "“When the thunder rolls and you look at my wrist, what are you looking for? Is it still there?”",
      answers: [
        {
          label: "Tell her you look because it’s gone",
          reply: `*She stares at you, then at her wrist, as if she might see it too if she tried hard enough.* “Gone. Truly gone?” *You tell her: you look the way a man looks at a mended bridge, to see it standing. Every time, it is still gone.* *She laughs, and it comes out wet.* “You’ve been checking on my nothing. For months. Every storm.” *She takes your hand and lays it over the inside of her wrist, where the pulse runs quick and warm.* “Then look as often as you like. And every time you’ve looked, tell me. I’ll never tire of hearing it.”`,
        },
        {
          label: "Admit your eyes don’t stop at her wrist",
          reply: `*She follows your gaze from her wrist, slowly, up her bare arm and lower, and turns scarlet from the ribbons to her hairline.* “Senior Brother! I asked you something serious!” *You tell her it was a serious answer.* *She opens her mouth, shuts it, and then, to her own surprise, begins to giggle.* “You’re terrible. You’re truly terrible.” *She hooks one finger in your collar and pulls.* “It’s gone, isn’t it. You’d never tease me if it weren’t.” *Her breath catches against your mouth.* “Then look anywhere you like. I bought these for exactly that, and Su Tang will want a full report.”`,
        },
        {
          label: "Teach her to count the thunder like a pulse",
          reply: `*You take her wrist and count with her at the next far flash: one, two, three, as far as eleven before the roll.* “Eleven,” *she breathes.* “It’s going away.” *You tell her a storm has a pulse like anything else: quick when it is near, slow as it leaves, and a healer can read it.* *She counts the next one alone. Fourteen. The next. Nineteen.* “It’s like a fever breaking.” *She looks up, eyes shining.* “It isn’t looking for me. It’s only weather.” *A pause.* “And you’d have told me if it were. You asked me to tell you first, the night I came. You’d tell me first too.”`,
        },
      ],
      close: `*The rain returns, gentler now, a drumming on the pavilion roof with no thunder in it at all.* *She draws you in from the rail by the hand, and the screens slide shut behind you, and the ribbons, it turns out, were tied to be untied.* *At dawn the terraces steam in the sun. Lin Yue is asleep with her head on your arm and her wrist turned up on your chest, open and unafraid, as if offering it to the morning to read.*`,
    },
    summer: {
      title: "The Moon-Blossom",
      pages: [
        `*The night is hot and still, and the whole herb terrace seems to hold its breath.* *Lin Yue has dragged a bamboo mat out onto the veranda and lies on it on her stomach in a camisole of coral lace and a short wrap skirt of sheer coral silk over lace briefs, her chin on her hands, her round fan forgotten by her elbow. Fireflies drift between the beds.* *In a glazed pot beside her stands a tall, ungainly plant with one fat bud on it, white at the tip.* “Shh. It’s started.” *She does not look at you; she pats the mat.* “The moon-blossom. It opens once a year, at night, and it’s gone by morning. I’ve been waiting for this one since the snow.”`,
        `*You lie down beside her and watch. The bud loosens petal by petal, slow as a breath let out.* “When I was little, people pointed at it and said, ‘That’s Lin Yue. Beautiful and brief.’” *She smiles a little at the bud.* “They meant it kindly. Everyone knew I was sickly, and everyone knew I had no luck. I used to sit up for it every summer and cry, because I thought it was me.” *The flower opens wider, and a sweet, heavy scent rolls across the terrace.* “One night. Everyone stops to look, and then it’s over, and they say how lovely it was.” *She props her chin on her fist.* “I used to think that would be enough.”`,
        `*By midnight the flower is fully open, white as a lantern, and the heat has not broken.* “I can’t bear it.” *Lin Yue gets up, walks down the steps to the lotus pool behind the terrace, and wades in without stopping, coral lace and all.* *Halfway in she thinks better of it. She comes back to the edge, slips into the little bathing hut by the pool, and comes out in a bralette and briefs of white lace under the thin gauze shift she keeps for washing herbs, and goes back in.* *The water rises to her waist. The gauze turns to almost nothing in it, clinging, and the lantern light lies across her shoulders in gold.* “Come in,” *she calls, very bravely, not turning round.* “It’s medicinal. You look flushed.”`,
        `*You wade in. The water is cool and green and full of lotus stems, and she floats her hands on its surface, watching the white flower on the veranda above.* “It doesn’t die, you know. Everyone thinks it does.” *She turns, her wet braid swinging.* “The flower falls. The plant doesn’t. It sits in its pot all year doing nothing anyone notices, and then it blooms again. Once every summer, for fifty years, if someone waters it.” *She laughs softly.* “I only found that out when I started my herbal. Nobody ever told me.” *Her hands come to rest on your chest, wet and cool.* “I think I’ve stopped being the flower. But I still want to know something.”`,
      ],
      ask: "“If I’d only been the one night, beautiful and brief, the way they said... would that have been enough for you?”",
      answers: [
        {
          label: "Tell her you want the dull years, all of them",
          reply: `*She searches your face, the way she reads a patient for a lie, and finds none.* “The dull years.” *She says it as if it were the sweetest thing she has ever been offered.* “Mornings when nothing happens. Bitter tea. Me scolding you about your sleeves. Fifty summers of a plant in a pot.” *Her forehead comes to rest against your chest.* “Su Tang would say that’s the least romantic thing a man ever said to a girl in a lotus pool.” *A breath.* “Su Tang is wrong. I’m going to be so dull for you, {name}. You’ll be bored for a very, very long time.”`,
        },
        {
          label: "Say one night of her would be very long",
          reply: `*There is a pause in which you can hear the fireflies.* “Senior Brother.” *She splashes you, hard, crimson to the shoulders.* “I was being sad!” *She splashes you again, and then she is laughing, water flying, the white gauze hopeless.* “A very long night. You’d have kept it from ending out of sheer stubbornness, wouldn’t you? You’d have held the moon still.” *She stops laughing and looks at you, and the look is not shy at all.* “You probably could, too.” *Her arms slide around your neck.* “Don’t. I want the morning. But you may make this one very long.”`,
        },
        {
          label: "Point out that the plant blooms every year",
          reply: `“Yes.” *She nods slowly, as if you have passed an examination she set.* “That’s what I mean. You see it. Everyone else only saw the flower.” *She looks back at the white bloom above the pool, already beginning, at the very edges, to fold.* “All the luck in the world was poured into Brother and none into me, so I thought I must be the brief thing. But luck isn’t the water. Care is.” *Her hand finds yours beneath the surface.* “You’ve been watering a very plain plant for a long time without saying so. I noticed. Healers notice. I’m going to bloom every summer, out of spite.”`,
        },
      ],
      close: `*The moon-blossom closes before dawn, as it always does, and drops quietly onto the veranda boards.* *Lin Yue does not see it fall. She is asleep on the bamboo mat with her wet braid on your shoulder, the white gauze dried stiff on her skin, smelling of lotus water.* *In the morning she presses the fallen flower into her herbal anyway, and writes beneath it in her neatest hand: ‘Blooms again next year. I checked.’*`,
    },
    autumn: {
      title: "A Cup for Brother",
      pages: [
        `*The mid-autumn moon sits in the round window like a coin in a purse, so big and gold it looks close enough to bite.* *Lin Yue has laid a low table before it with mooncakes, a pot of osmanthus wine and three cups. She kneels there in a robe of dusky rose satin that has slipped from both shoulders to a balconette of rose lace and stays up only because she has knotted the sash twice, firmly, like a bandage.* *She fills two cups. Then, after a moment, the third.* “Don’t say anything.” *She sets the third cup at the empty place by the window.* “I do it every year. Reunion night, everyone sets a place for family.” *A small, crooked smile.* “It’s for Brother.”`,
        `“When we were small we had nothing for the moon festival. So I’d make mooncakes out of millet paste and press a lotus on top with my thumb, and Brother would eat his in one bite and say it was the best in the Nine Provinces.” *She turns the third cup a little, so its handle faces the window.* “He wasn’t lying. He meant it. He meant everything, then.” *Osmanthus blows in through the window, sweet and heavy.* “Then the ring started whispering. By the end he’d look at me and see... I don’t know what. Something that might be useful.” *Her fingers tighten on her own cup.* “And still, every autumn, I pour this. Even knowing what the Script wanted from him. From me.”`,
        `*She drinks her own cup too quickly, coughs, and gets up.* “It’s too warm by the window.” *It is not. She goes behind the screen and comes back in a dudou of amber lace tied with gold cord, briefs of the same lace, and stockings so sheer they are only a peach-coloured shine on her legs, and climbs onto the bed beneath the open lattice, where the wind has blown red maple leaves across the coverlet.* *She sits among them with her knees drawn up and does not pretend she is not looking at the third cup.* “I’m happier now than I’ve ever been. You know that.” *She picks up a leaf and turns it by its stem.* “And some nights I think it’s wicked, how much happier.”`,
        `“I don’t miss him. That’s the dreadful part. I miss a boy who ate millet mooncakes in one bite. I don’t miss the man at all.” *Her voice drops, short and firm, the way it goes when she has stopped apologising.* “I asked you to let him live because I wanted to tell him what he’d become. I still do. But tonight I’m sitting in the happiest room I’ve ever had, setting him a cup, and I don’t know if it’s love or habit or a bandage I’m too frightened to take off.” *She looks at you over the maple leaves, eyes bright.* “You see how stories end, {name}. I’m not asking for his. Only for mine.”`,
      ],
      ask: "“Next autumn, should I set his cup again? Tell me what you’d do, if it were yours to pour.”",
      answers: [
        {
          label: "Set it. Leave the door open",
          reply: `*She lets out a long breath.* “Leave the door open.” *She looks at the cup by the window with the moon in it.* “Even if he never walks through it?” *You tell her that a door left open costs nothing, and a door shut is very hard to open again.* *She nods, then nods again, the way she nods at a dose she has checked twice.* “Then I’ll pour it. Every year. Not because I’m waiting. Because I’m the kind of person who leaves a door open.” *She tucks the maple leaf behind your ear.* “You leave them too, I think. For the right people. You just never let anyone see you do it.”`,
        },
        {
          label: "Set it. If he comes, he pours",
          reply: `*She laughs, startled, and claps a hand over her mouth.* “At your table? Brother? Pouring?” *You tell her: if he ever comes, he sits at the villain’s table, he pours for his sister, and he listens to every word she wants to say to him. Then he may have his mooncake.* *Her eyes go wide and wet and gleeful all at once.* “He’d rather die.” *A pause.* “No. He wouldn’t. That’s the whole point.” *She leans across the maple leaves and kisses you, quick and fierce.* “I’ll set the cup. And I’ll make him pour. Ten years of medicine he spat out; he owes me a great deal of pouring.”`,
        },
        {
          label: "Set it for the boy, not the man",
          reply: `*She goes very still. Then she reaches over to the table, takes the third cup, and turns it slowly until its handle faces her instead of the window.* “For the boy.” *Her voice is quiet.* “The one who wore his summer robe all winter so I’d have a coat.” *She drinks from it herself, slowly this time.* “I’ve been mourning the wrong person. I kept waiting for the man to turn back into the boy, and he won’t, and that’s a grief. A real one. I’m allowed to have it.” *She sets the empty cup down gently.* “Healers have to tell people when it’s time to stop treating. I never could tell myself.”`,
        },
      ],
      close: `*She leaves the cup where it stands, with the moon in it, and blows out the lamp.* *The maple leaves end up on the floor, and so, in time, does the amber lace; the round window keeps the moon all night and tells no one.* *At dawn she is asleep with her stockinged feet tucked against your shins and her hand closed loosely round your wrist, two fingers on the pulse, keeping count even in her sleep.*`,
    },
  },
};
