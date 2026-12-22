import type { SeasonWriting } from "./types";

/** Empress Ye Mo’s seasons. Canon: realmHalls/velvet_abyss_citadel.ts (the Rain Shaft, the Bone Bazaar, the caverns,
 *  Old Pang, Shu Yao’s lanterns), realmNights/yemo.ts, companions/packC.ts, walkTidbits/groupG.ts (the three notes). */
export const SEASONS_YEMO: SeasonWriting = {
  id: "yemo",
  turn: {
    winter: `*Ye Mo holds out one gilded hand, as if expecting the season to kiss it.* “Winter, villain. Up there the world goes white and everyone calls it pretty. Down here it only means the Bone Bazaar sells furs to people who will never be cold.” *A slow smile.* “I was cold once, on a road south. Come and keep me from remembering it.”`,
    spring: `“Spring, villain. Shu Yao has hidden my lantern again, and I have not even pretended to look.” *She turns a sprig of black orchid between two nails.* “The useless little cap in my caverns is putting out spores, as if it had somewhere to be. Take me somewhere green for an afternoon. Briefly. We have a reputation.”`,
    summer: `*She fans herself with a sheaf of confiscated treaties.* “Summer. The black glass drinks the heat, and my whole court sweats in velvet out of pride.” *She chooses a peach from the bowl, considers it, and hands it to you.* “Peaches are in, so the poisoners are busy; a peach hides everything. Peel it for me, villain. I trust your hands more than my orchard.”`,
    autumn: `“Autumn, villain: hawthorn season.” *She says it lightly; her eyes do not quite match.* “Every year I buy a stick under the fourth rib of the bazaar and leave it for an old friend who always got the first bite.” *A languid shrug.* “This year buy two. You eat yours, and I shall watch, and that will be sweet enough.”`,
  },
  outfits: {
    winter2:
      "A high-collared gown of black velvet quilted with plum silk, a sable muff, gold peony pins and ruby earrings, standing beneath the Rain Shaft as snow drifts down it.",
    spring:
      "An outing dress of layered orchid-pink and plum gauze, a black lace parasol, peonies pinned in her hair, strolling among blossoming trees on a mountain terrace.",
    spring2:
      "A hooded rain cape of black oiled silk lined with plum, over a slim violet dress, gilded nails holding the hood, rain falling through blue fox-fire light.",
    summer2:
      "A close-cut sleeveless sheath of black silk slit to the thigh, gold peony clasps at the shoulders, a plum fan, lounging on cool black glass beside a violet pool.",
    autumn:
      "Plum brocade robes embroidered with gold peonies and maple leaves, a black fur stole, haggling at a candied hawthorn stall beneath the colossal ribs of the Bone Bazaar.",
    autumn2:
      "A riding habit of black leather and plum silk, long gloves, a short veiled hat, on a ledge above a mortal valley turning red and gold.",
  },
  festival: {
    title: "Lanterns Up the Rain Shaft",
    painting:
      "Ye Mo and the Sovereign on a narrow ledge high in the black wall of the Rain Shaft, her hand on an old rusted chain, hundreds of plum and orchid-pink paper lanterns rising past them toward a small coin of sky, ghost lanterns far below.",
    pages: [
      `*On the night of the lanterns the whole Velvet Abyss gathers at the foot of the Rain Shaft: courtiers in masks, bazaar merchants, poisoners’ apprentices, Shu Yao’s blue lanterns drifting at the edges like curious fish.* *Every family holds one lantern of plum or orchid paper, unlit.* *Ye Mo does not join them.* *She takes your wrist and leads you behind a pillar of black rock to where an old winch chain hangs down the wall, rusted brown, swaying a little in no wind.* “Up,” *she says.* “Mine. Nobody else climbs it.” *She gathers her black silks in one hand and climbs, unhurried, as though it were a staircase in her own palace.* “Do keep up, villain. And do not look at my ankles. Or do. I have not decided.”`,
      `*The ledge is a crack in the shaft wall barely wide enough for two, and she has furnished it: a black cushion, a jar of wine, one cup.* *Far below, the Abyss is a bowl of small lights; far above, the coin of sky holds three stars.* “This is the custom,” *she says, settling with her knees drawn up.* “Each family sends one lantern up the shaft. Most of them hit the walls and burn. A lantern that reaches the sky means a good year, and the whole Abyss bets on which ones will.” *She does not mention the chain she climbed, or what came down it twelve hundred years ago.* “I have watched from here every year since I took the throne. I have never once sent one.”`,
      `*From her sleeve she draws a lantern folded flat: black paper, a peony painted in orchid pink, never lit.* “An empress who sends a wish up a shaft admits there is something above her that she wants,” *she says.* “That is bad for business.” *She unfolds it anyway, holds it out to you, and waits.* *Below, the first lanterns are lifting, a slow swarm of plum and pink climbing the dark, and a roar goes up from the court as one clears the halfway mark.* *You strike the light.* *The paper glows; the peony turns the colour of fire; the lantern tugs at her fingers like something alive.* “Well,” *she murmurs, not letting go yet.* “It seems I am doing this. How embarrassing. Don’t tell Mei Ying.”`,
    ],
    ask: `“Everyone down there has wished for something they will lie about tomorrow. What do you wish for, villain? Do try to surprise me.”`,
    wishes: [
      {
        label: "That Cloudpeak’s vaults never run empty",
        reply: `*She laughs, low and delighted.* “A man who wishes for his treasury in front of an empress. How refreshingly vulgar.” *She taps the lantern’s frame with one nail, as if marking a ledger.* “Very well. Broker Wu shall find he owes your mountain a great deal of spirit ink at a very fair price, and he shall never quite work out why.” *A sidelong look.* “Fair prices frighten him more than I do. It will be good for him.”`,
      },
      {
        label: "To see clearly, however dark it gets",
        reply: `*Her eyes go up the shaft, to the coin of sky.* “I came down this in a cage, villain, watching the light shrink to a thumbnail. For a year I thought I had gone blind.” *She smiles, slow.* “I hadn’t. I had only to learn that dark is a colour like any other, with its own print.” *She touches your temple with a gilded fingertip.* “Read in the dark long enough and you stop needing lamps. Then they come to you for light.”`,
      },
      {
        label: "That you send a lantern up every year",
        reply: `*She is silent for so long that the lantern tugs twice at her fingers.* “Every year.” *She tastes the words like wine she does not trust.* “That would mean wanting something every year, villain, in front of my whole court.” *Then, very softly, the royal ‘we’ nowhere in her:* “I find I might manage it. If someone climbs the chain with me.” *She looks away, chin high.* “That was not a promise. Write it down anyway.”`,
      },
    ],
    close: `*She lets go.* *The black lantern rises straight up the middle of the shaft, past every swaying chain, and the court below falls silent, then roars as it slips out through the coin of sky.* *Ye Mo does not cheer. She presses a second lantern into your hand, folded flat, its peony unpainted.* “For next year,” *she says.* “Keep it, villain, and bring it back.”`,
    keepsake: {
      name: "Ye Mo’s Folded Lantern",
      desc: "A lantern of black paper folded flat, its peony left unpainted: the twin of the one the Empress of the Velvet Abyss sent up the Rain Shaft. She expects it back next year, carried up the chain with her.",
      icon: "A small black paper lantern folded flat, the faint outline of an unpainted peony, a plum silk cord, gold edging.",
    },
  },
  boudoir: {
    winter: [
      "Ye Mo lying on a black sable fur before a brazier of violet coals, a plum velvet robe slipped from both shoulders and open over a violet lace bralette and high-cut briefs, fine gold chains at her waist.",
      "Ye Mo at a frosted lattice open on the Rain Shaft as snow drifts in, in a sheer black lace chemise sewn with tiny gold peonies, plum silk stockings to the thigh, a sable stole on bare shoulders.",
    ],
    spring: [
      "Ye Mo among pink peony petals on violet silk sheets, in an orchid-pink lace chemise embroidered with one black peony, cut high at the thigh, straps fallen, bare legs crossed, spring rain on the lattice.",
      "Ye Mo standing barefoot in a night courtyard in spring rain, a plum lace dudou and high-cut briefs under a translucent plum gauze shawl soaked and clinging, plum blossom pressed into the wet flagstones.",
    ],
    summer: [
      "Ye Mo stretched on black glass beside a violet pool, in a black lace bandeau and low plum lace briefs tied at each hip with gold beads, a gilded fan, skin glossed with heat.",
      "Ye Mo seated in a cool black-stone bath strewn with red orchids, seen from behind, in a gold lace bodysuit cut low at the back, fine gold chains at her waist and hips, hair in one long loose braid.",
    ],
    autumn: [
      "Ye Mo on plum and russet cushions beneath a round window holding a small autumn moon, in a black lace corset laced with violet ribbon and matching briefs, a maple-red shawl at her elbows, a bowl of red leaves.",
      "Ye Mo before a tall black-glass mirror by moonlight, in a long open robe of sheer russet silk embroidered with gold peonies over a plum lace breast-band and briefs, red leaves at her feet.",
    ],
  },
  nights: {
    winter: {
      title: "Snow Down the Shaft",
      pages: [
        `*Every brazier in her chambers is lit tonight, all nine, and the violet coals breathe so much heat that the black orchid incense hangs in the air like a held note.* *Ye Mo lies on a sable fur before the largest, in a robe of plum velvet that has slipped from both shoulders and given up any pretence of being worn, over a bralette and high-cut briefs of violet lace; fine gold chains rest at her waist, warm from the fire.* *Her crown stands by the door. Her rings are on.* “Come in and shut it quickly, villain. You are letting the winter in.” *She watches you obey.* “The court thinks I light nine braziers because I am a creature of the deep places and cannot bear the surface. Let them. It is a better story than the true one.”`,
        `*She stretches a bare foot toward the coals until the gilt on her toenails glows.* “Twelve girls, twelve cages, one cart, the road south through the mountains in the deep of winter.” *Her voice is languid; her toes curl.* “They threw a blanket over the bars at night, for the merchandise. Over, not under. The snow came in between the slats and settled on us, very pretty, like sugar on cakes.” *A small, dry laugh.* “I chattered so hard I bit through my own tongue. I swore then that I would never be cold again as long as I lived, and I have kept my word for twelve hundred years.” *She turns her head on the fur to look at you.* “Do you know what is falling down the Rain Shaft tonight?”`,
        `*Snow. The first in forty years, a slow column of it drifting down the shaft from the coin of sky and turning violet in the lamplight of the Abyss.* *She rises from the fur, lets the velvet stay behind on it, and crosses to the lattice that opens on the shaft, and for a moment you see her whole: a chemise of black lace so sheer the firelight comes through it, sewn with tiny gold peonies; stockings of plum silk to the thigh; nothing else.* *She draws a sable stole round her bare shoulders, and then, slowly, as if lifting the lid off a poisoned dish, she opens the lattice.* *The cold walks in. Every candle bends.* “There,” *she says, and her voice is not quite steady.* “I have let it in.”`,
        `*She stands in the open lattice with the snow coming in past her, catching on the stole, melting on her bare collarbone, and you watch her jaw set against the shiver as it sets against her ministers.* “Twelve hundred years,” *she says.* “I have ruled through two coups, four poisonings and a Son of Destiny, and I have not once let myself be cold.” *A flake lands on her lashes; she does not blink it away.* “The cold is the cage, villain. It is the cart and the slats and the sugar on the bars. I have kept it out with nine braziers because I did not know whether I could bear it.” *She looks back at you over the sable, eyes very bright.* “And tonight, for some reason, I would like to find out.”`,
      ],
      ask: `“So: if I stand here until I am properly cold, villain, will you come and warm me, or will you leave me be, and let me find out that I can bear it on my own?”`,
      answers: [
        {
          label: "I’ll warm you. You’ve been cold long enough",
          reply: `*She laughs, short and shaky, and the shiver gets out of her at last.* “Spoken like a man who has never been sold.” *Then you cross the room and put your arms round her, sable and lace and snow and all, and her whole body goes stiff, and then does not.* “Oh,” *she says against your shoulder, very quietly.* “Oh, that is different.” *Her cold fingers find the back of your neck and stay there, stealing heat without apology.* “Twelve girls in the snow, and not one pair of arms between us.” *She tilts her face up, lashes wet with melted snow.* “Leave the lattice open. I want to be cold and held at the same time. I had no idea one could have both.”`,
        },
        {
          label: "Bear it. I’ll stand in it with you",
          reply: `*Her brows rise.* “With me.” *You shrug off your outer robe and step into the open lattice beside her, into the falling snow, and she stares at you as if you had walked into a poisoner’s kitchen to keep her company.* “You are mad.” *Her teeth have begun to chatter; so, a little, have yours.* “The Sovereign of Cloudpeak, freezing in an empress’s window for no reason at all.” *She starts to laugh and cannot stop, the real laugh, head back, snow in her mouth.* “This is a contest now. Whoever goes in first is the one who was sold.” *She lasts eleven breaths longer than you, and gloats about it beautifully under every fur in the room.*`,
        },
        {
          label: "You can bear it. You don’t have to",
          reply: `*She goes very still in the doorway of the cold, and the snow keeps coming.* “Both,” *she says slowly.* “You are telling me both.” *You tell her the girl on the cart bore it, and that is why there is an empress; and that the empress may close a window whenever she likes, because now it is hers.* *She looks at the shaft a long while.* “A window I can close,” *she murmurs.* “That is the whole difference between a cage and a room.” *She lets the snow fall on her for one breath more, deliberately, then shuts the lattice with her own hand and turns to you with frost in her hair.* “There. I bore it. Now come and be warm with me. That part I chose.”`,
        },
      ],
      close: `*The braziers burn down one by one and nobody feeds them, because there is no need.* *The sable stole ends up on the floor beside the plum velvet; the snow melts in her hair on your pillow, and she sleeps, for once, with her cold feet tucked against you and the lattice left a finger’s width open, just to hear it.* *At dawn the shaft is white to the floor, and the whole Abyss comes out to stare at it.*`,
    },
    spring: {
      title: "Rain on a Roof",
      pages: [
        `*She has come up your mountain for the spring with eleven trunks, two of them full of her own sheets, and tonight your bed is made in violet silk and strewn with pink peony petals as though an empire had been conquered on it.* *Ye Mo lies among them in a chemise of orchid-pink lace embroidered with one black peony, cut high at the thigh, its straps fallen from her shoulders, her bare legs crossed at the ankle, her chin on her hands.* *She is not looking at you.* *She is looking at the ceiling, and listening, with an expression you have seen on her only once, when a minister surprised her.* “What,” *she says,* “is that sound?” *Rain, you tell her. On the roof tiles.*`,
        `“On the roof,” *she repeats, as if you had told her the roof was singing.* *She rolls onto her back, a peony petal stuck to her shoulder, and listens with her whole face.* “In the Abyss, villain, rain comes down one shaft, once a century, and the whole court stands under it bareheaded and calls it a feast. We count our ages in rains. A minister is ‘two rains old’.” *Her gilded nails tap the silk in time with the tiles.* “I have never once stood under one. An empress who bares her head to the sky admits there is something above her.” *A languid smile, for show.* “Twelve hundred years, and nobody told me that up here it simply does this. All night. On everyone. For nothing.”`,
        `*She regards you with twelve centuries of boredom, and something under it that is not bored, listening.* *Then she sits up, trades the chemise for a dudou of plum lace and high-cut briefs, takes a shawl of plum gauze so fine it is more colour than cloth, and walks out of your room barefoot onto the veranda, where the eaves end and the rain begins.* *She stops at the very edge, one foot on the dry boards and one on the wet flagstone, the way she walks the edge stones of a pilgrim road.* *Blossom from the plum tree lies pressed into the stones in the wet. Lamplight from the doorway falls gold across her back.* “If I step out,” *she says, without turning,* “I shall be wet. In front of you. Without a court to explain it to.” *And she steps out.*`,
        `*The rain finds her at once.* *It darkens her hair, runs down her throat, soaks the gauze until it clings to her like a second skin of plum-coloured mist, and she stands in the middle of the courtyard with her face turned up and her eyes shut and her arms a little away from her sides, as though she has forgotten what to do with them.* *She laughs once, startled, when a drop finds her ear.* “It is cold,” *she reports.* “It is everywhere. It is extremely undignified.” *She opens her eyes and finds you in the doorway, and holds out one dripping hand, gold rings streaming.* “Twelve hundred years I would kneel to nothing above me. And here I am under your sky, villain, bareheaded.”`,
      ],
      ask: `“Tell me honestly, since I am standing in it: what does that make me?”`,
      answers: [
        {
          label: "A woman in the rain. Nothing more needed",
          reply: `*She stands very still while the rain runs off her chin.* “Nothing more.” *She says it as though trying on a crown that weighs nothing.* “No title, no throne, no reason.” *You cross the courtyard and stand in it with her, and the rain does not care which of you rules what.* “A woman in the rain,” *she says again, softer, and leans her wet forehead against your shoulder.* “Do you know, I think that is the first thing in twelve centuries anyone has called me that I did not have to earn or steal.” *Her hand slips into yours, cold and certain.* “Stay out here a little. I want to be nothing more for as long as it lasts.”`,
        },
        {
          label: "The first empress ever conquered by weather",
          reply: `*Her eyes narrow, delighted, rain dripping from her lashes.* “Conquered.” *She walks toward you through the puddles with the slow sway she uses to cross her throne hall, and it is somewhat spoiled by the squelch.* “By a cloud. In a dudou. On a mountain full of sleeping disciples.” *She reaches the doorway and drips on you, comprehensively, on purpose.* “If one word of this reaches the Abyss, villain, I shall poison your weather.” *Then she takes your collar in one wet hand and pulls you out into it with her.* “There. Now we are both conquered. I refuse to surrender alone.” *She kisses you with rain on both your mouths, and laughs into it.*`,
        },
        {
          label: "Ready for the Rain Feast. Stand under it with me",
          reply: `*She goes still in the downpour, and the rain runs on round her.* “The Rain Feast.” *Her voice is careful.* “Nine years, villain. The whole Abyss beneath the shaft, and the Empress among them for the first time, bareheaded, in front of every courtier who ever knelt to her.” *She looks up into the rain as if it were the shaft already.* “They would see me want something from the sky.” *A long breath.* “Then let them.” *She holds out her wet hand, and you take it.* “Practise with me, then. Every spring, up here, where only you are watching. By the time the Abyss sees it, I shall be very good at being rained on.”`,
        },
      ],
      close: `*She stays out until she is shivering and laughing at the same time, and then lets you bring her in and dry her with your own robe, which she later claims was her idea.* *The wet gauze lies over a chair. The petals on the bed are crushed to scent.* *All night the rain goes on over your heads, and every time it changes she wakes a little, and listens, and smiles in the dark, and goes back to sleep.*`,
    },
    summer: {
      title: "The Fourth Note",
      pages: [
        `*High summer, and even the Abyss sweats.* *The black glass of her inner chamber drinks the heat all day and gives it back all night, and she has abandoned the bed for the floor beside a shallow pool of violet water, where the glass is coolest.* *Ye Mo lies along it on her side in a bandeau of black lace and low briefs of plum lace tied at each hip with strings of gold beads, fanning herself with a gilded fan, her skin glossed with heat.* *Her hair is down, all of it, a heavy black river across the glass, and she plainly hates it.* “Do not tell me I look like a painting, villain. I look like a woman wearing a fur in a kiln.”`,
        `*She holds the fan out to you without looking, as she would hold out a cup to a servant, and you take it and fan her, and she sighs like a cat.* “Every summer my maids beg to braid it up. Every summer I refuse.” *She rolls onto her front and props her chin on her crossed arms.* “Shall I tell you why? It is very silly.” *The fan stirs the hair at her nape.* “Before the cage there was someone who braided my hair. I do not remember her face, or her name, or whether she was my mother or only someone kind. I remember her fingers, and that she hummed while she did it.” *A pause.* “Three notes. Only three. Since then I have let no one braid it, because I did not want to find out it would feel like nothing.”`,
        `*Later she rises, sheds the bandeau and the briefs and the last of her dignity, and steps down into the black-stone bath at the end of the chamber, where cool water lies under a drift of red orchids.* *She wears into it a bodysuit of gold lace cut low at the back, the fine gold chains that cross her waist and hips, and her rings, and the water closes round her to the ribs with a sound like a sigh.* *She sits on the bath’s inner step with her back to you, gathers her hair in both hands, and holds it out behind her over the edge.* “Well,” *she says, to the orchids.* “I have been thinking about it for twelve hundred years. I am bored of thinking about it.” *A breath.* “Braid it, villain. Badly, if you must.”`,
        `*You kneel on the cool stone and divide her hair into three, and she goes perfectly still, the way she does at the board when a move surprises her.* *Over, under, over.* *You are halfway down when she begins, very low, to hum.* *Three notes, rising, and a silence where the fourth should be.* *She hums them again, and again, on each crossing of your hands, as though the braid and the song were the same thing and she had only just remembered how they went together.* *When you tie it off with one of her own gold chains she touches the braid over her shoulder, wonderingly, and looks round at you with wet eyes.* “It does not feel like nothing,” *she says.* “It does not feel like her, either. It feels like you.” *And then, frowning:* “I still cannot find the fourth note.”`,
      ],
      ask: `“Every musician in the Abyss has tried for twelve hundred years. If you ever found the fourth note, villain, would you play it to me, or keep it, so that the song is never over?”`,
      answers: [
        {
          label: "I’d play it. You deserve the end of it",
          reply: `*She turns in the water to face you, the braid swinging, orchids drifting against her ribs.* “The end of it.” *She says it as if no one had ever offered her an ending that was not a coup.* “Yes. I think I would like that. To hear it go where it was going.” *Her wet hand finds your wrist on the edge of the bath.* “And if it is a sad note, I shall bear it. And if it is a silly one, I shall have the musician flogged, and then forgive him.” *A slow smile.* “But it should be you who finds it. I would not like to hear it first from a stranger in my own hall.”`,
        },
        {
          label: "I’d keep it, and hum it at your deathbed",
          reply: `*She stares at you, then laughs so hard she slides off the bath step and comes up spluttering, orchids in her braid.* “My deathbed!” *She wipes her eyes with a wet hand.* “You would hold a lullaby hostage for a thousand years, just to be at my bedside when I die.” *She swims the two strokes to you and hangs on the edge, chin on her crossed arms, eyes glittering.* “That is the most romantic threat I have ever heard, and I have been threatened by dukes.” *Softer:* “Very well. Keep it. Then I shall have to keep you, all the way to the end, or never hear it.” *She tugs your hand.* “That was the point, wasn’t it, villain? You schemer.”`,
        },
        {
          label: "Then we write a fourth note of our own",
          reply: `*She considers it the way she considers a treaty in poison ink, turning it over to see what is underneath.* “Our own.” *She hums the three notes again, softly, and stops in the empty place.* “Forgery,” *she murmurs, delighted.* “You are proposing forgery, on a song older than my reign.” *You hum a note into the silence, any note, and she flinches as though struck, and then laughs, and hums it back to you, wrong, and then right.* “Four,” *she says, wondering.* “It is not hers. It never will be.” *She pulls you down to the water by your collar.* “Good. I find I would rather have a song that is ours than one that is finished.”`,
        },
      ],
      close: `*The braid comes loose some time after midnight, the gold chain lost somewhere in the bath among the orchids, and she does not ask you to do it again; she simply turns her back to you, later, on the cool glass, and waits.* *The heat lies over the Abyss all night like a velvet hand.* *Toward dawn you hear her humming in her sleep: three notes, and then, uncertain and quite wrong, a fourth.*`,
    },
    autumn: {
      title: "The Night of the Cup",
      pages: [
        `*The moon is full at the top of the shaft tonight, small as a pearl, and its light comes down through the round window of her chamber in one cool coin across the cushions.* *She has had autumn brought down from the surface for you in a silver bowl: a heap of red maple leaves, which nobody in the Abyss has any use for, and which she keeps touching.* *Ye Mo reclines on plum and russet cushions in a corset of black lace laced down the front with violet ribbon, lace briefs to match, a maple-red shawl loose at her elbows, her bare legs stretched toward the leaves.* “Twelve hundred years ago tonight,” *she says,* “I poured an emperor a cup of wine. Sit down, villain. It is my anniversary, and I have never once had a guest for it.”`,
        `*She picks up a maple leaf and turns it by the stem, red against her gilded nails.* “He was not born cruel. The old maids told me so. He was born bored.” *Her voice is idle, as it always is when it matters.* “He had tried everything, and cruelty was the last thing that still surprised him, so he collected it, the way other men collect jade.” *She lays the leaf on her bare knee.* “Every autumn, on this night, I sit up until dawn in front of a mirror and look for his face in mine. Not his features. His boredom.” *She glances at the tall dark shape across the room, a sheet of black glass in a frame of silver.* “Twelve hundred years I have watched for it to arrive. I am never more afraid than on this night.”`,
        `*She rises and draws on a long robe of sheer russet silk embroidered with gold peonies, which hides nothing and is not meant to, over a band of plum lace at her breasts and the barest lace below, and leaves it open.* *She crosses to the mirror and stands before it in the moonlight, red leaves crushed under her bare feet where she has scattered them, and looks at herself as a general looks at a map.* *You come and stand behind her, and in the black glass your face appears above her shoulder.* *She does not look at her own reflection. She looks at yours.* “Ah,” *she says, very softly.* “That is cheating. I cannot see him when you are standing there. I cannot see anything when you are standing there.”`,
        `*She reaches back without turning and finds your hand and brings it round her waist, under the open robe, and holds it there against her warm skin, and goes on watching your face in the glass.* “That is my fear, villain, since you came on the right night for it.” *The moonlight lies on the mirror like frost.* “Not that I will become cruel. I have been cruel; it is easy, and it bores me. I am afraid of growing bored, and calling the cruelty a cure.” *She leans back against you.* “And you have spoiled me. A whole tablet of surprises. If you ever stop, I may go looking for them somewhere worse.” *Her eyes in the glass are perfectly steady, and perfectly frightened.*`,
      ],
      ask: `“So tell me now, on his night, while there is a witness: if you ever look at me and see him, what will you do?”`,
      answers: [
        {
          label: "Tell you, plainly, the first day I see it",
          reply: `*She meets your eyes in the mirror a long time.* “The first day.” *A slow nod.* “Not with a cup. Not by letting it grow. Plainly, in words, to my face.” *Her fingers tighten over yours at her waist.* “No one has ever told me anything plainly in this palace. They tell me I am magnificent and then try to stab me.” *A breath of a laugh.* “Very well. Promise me you will be rude to me, villain, on the right day, and I shall promise to listen, which is far harder.” *She turns in your arms, russet silk sliding, and looks at you directly at last.* “And on every other day you may tell me I am magnificent. I am.”`,
        },
        {
          label: "Surprise you until he gives up and leaves",
          reply: `*She laughs aloud, the real one, and it rings off the black glass.* “Until he gives up!” *She turns in your arms, delighted.* “You intend to bore a dead emperor out of my face by being too interesting for him.” *You assure her you have a great deal of material.* “Oh, I know. I have the tablet.” *She hooks one finger in your collar.* “That is not a plan, villain. That is a campaign. It will take centuries.” *Her eyes go heavy and wicked.* “Begin now. Surprise me. If you are dull for one moment I shall check the mirror.” *She draws you away from it, backwards, toward the cushions, without once looking at her reflection again.*`,
        },
        {
          label: "Nothing. You’ve looked for him for centuries. He never came",
          reply: `*She goes still under your hand.* “Twelve hundred years,” *she says.* *You tell her a man who was born bored would never have lasted one night in front of a mirror, looking for himself.* *She looks at the glass, at the two of you in it, for a long moment.* “He never looked,” *she says slowly.* “Not once. He did not care what he was.” *Something in her shoulders comes down, a whole millennium’s worth.* “And I have looked every year. Every single year.” *She turns the mirror to the wall with one gilded hand, carefully, as one closes the eyes of the dead.* “Then I shall stop sitting up on his night. I shall spend it doing something that was never once his idea.”`,
        },
      ],
      close: `*The mirror stays turned to the wall until morning.* *The russet silk slides from her shoulders to the leaves, and the plum lace comes away, knot by knot, under your fingers, and she laughs when a maple leaf turns up in her hair and leaves it there.* *For the first time in twelve centuries she sleeps through the night of the cup.* *At dawn the coin of moon has gone, the leaves in the silver bowl are curling, and she does not get up to look at herself at all.*`,
    },
  },
};
