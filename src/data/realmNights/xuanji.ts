// Matron Xuan Ji’s nights in the Sanctuary (Emerald Bamboo Sanctuary): see ./types.ts.
// robe: the alchemist she was before she learned to pour · silk: the jar of bitter root she kept after they took
// Song Heng · couture: sixty peach stones, and whether a woman of two hundred and thirty may plant another.

import type { RealmNightDef } from "./types";

export const REALM_NIGHTS_XUANJI: RealmNightDef[] = [
  {
    id: "xuanji_robe",
    set: "robe",
    title: "The Cupboard Door",
    pages: [
      "*Her rooms behind the Sunken Spring Pavilion are smaller than you expected: bamboo walls, lowered screens, two paper lanterns standing on the floor like patient servants, and candles everywhere the spring’s damp will let them burn.* *Xuan Ji has taken off the lotus crown she wears for court and hung it on its peg by the door with a small sigh, the way another woman kicks off her shoes. One jade lotus is still pinned in her hair; that one she keeps.* *She lies back on a bamboo daybed among dark green cushions, one arm folded lazily behind her head, in a robe of sheer green gauze bordered with gold that has stopped pretending to cover anything.*",
      "*Beneath the gauze a bodice of deep green silk worked with gold leaves holds her close, and below it a panel of fine gold lace lets the candlelight onto the soft skin of her stomach; her skirt spills dark and heavy to the floor.* *She lifts a spirit peach to her lips, bites, and watches you over it with those unhurried eyes.* “Mm. Sit, young man. No, nearer. You’ve stood in my pavilion all day being reverent, and I’m tired of it.” *She does not pour. There is no tea; you realise there is no kettle in the room at all.* “Nobody has been in here since Song Heng,” *she says.* “I find I don’t want to be the Matron in here. I’ve no idea who else to be.”",
      "*She has let the robe slide to the cushions, and kneels up on the daybed with her back to you, green lace and bare skin in the candlelight, turning a peach in her fingers.* “Do you know who I was before? Everyone knows the story: the kettle girl who came over the southern hills with a tin of mint seed. And Song Heng’s pill, on the tablet in the rafters, which I let him keep.” *She smiles.* “Let him keep. I tell it so prettily.” *The smile thins.* “I minded, young man. For a whole year I minded so much I couldn’t look at him across a table. I had come over those hills to be the finest alchemist in the south, and I was, at thirty-one, and the Conference cut his name.” *She sets the peach down.* “Then, after eleven years of his paths, I married him, and put my cauldron in a cupboard, and made tea for two hundred years. I told myself it was gentler.”",
      "“It was gentler. It was also cowardice.” *She says it mildly, as if remarking on the weather.* “Ambition is a hot pan, and I was afraid of what I’d burn. A woman who wants her own name in the rafters can’t pour for everyone, and the Sanctuary needed someone to pour.” *She reaches out and straightens your collar, unhurried, though it was straight.* “Song Heng knew. He used to leave the cupboard door open. For a hundred and forty years he left it open, and I closed it every morning.” *Her fingers linger at your throat.* “I’ve never told anyone that girl existed. Not Shen Lian, over wine. Not Xiu Yin.” *A wry glance.* “Two hundred years, and she still wants her name up there. Isn’t that ridiculous?”",
    ],
    ask: "“So tell me, young man, and don’t be kind about it: would you have liked her, the girl with the hot pan, or only the woman who learned to pour?”",
    answers: [
      {
        label: "“Brew me a pill. Tonight, here.”",
        reply:
          "“Tonight.” *She laughs into her sleeve.* “There isn’t a cauldron in this room.” *You remind her where the cupboard is, and her laughter stops.* *She looks at the bamboo wall as if she can see through it to a small door she has closed every morning for longer than you have been alive.* “Mm. My hands will have forgotten.” *She flexes them, slowly.* “They haven’t. That’s worse.” *She rises from the daybed, gauze trailing, and takes up a candle.* “If it cracks, you’ll say nothing. If it doesn’t, you’ll say nothing either, because I’ll be unbearable.” *At the door she turns.* “Come and fan the coals, young man. Apprentices start at the bottom.”",
      },
      {
        label: "“Have your own name cut in the rafters.”",
        reply:
          "*She shakes her head before you have finished.* “No. He keeps that one. That isn’t kindness, it’s a debt, and I pay my debts.” *Then, more slowly:* “But there is a blank tablet up there. The year of the cauldron. They vote every spring to leave it empty.” *Her eyes narrow, amused and a little dangerous.* “I could enter the Conference next spring. Under my own name, against every bright young thing in the Alliance. Two hundred and thirty years old and very rude about it.” *She picks up the peach again and bites it thoughtfully.* “Mm. Lu would have a seizure. I’ll think about it.” *You both know she has already decided.*",
      },
      {
        label: "“I’d have liked her. I like her now.”",
        reply:
          "*She goes still, the peach halfway to her lips.* “Now.” *You tell her the girl never left: you have seen her in the way the Matron says no to envoys, in how she reads a spring by its colour, in the list she keeps in her sleeve.* “Mm.” *She sets the peach down very carefully.* “Song Heng used to say that. He said I wore my patience like a robe over a fire.” *She takes your hand and lays it flat over her heart, over green silk and gold thread.* “Feel that. That’s her. She’s been very rude about you since the first cup.” *Her smile is slow.* “I’ve kept her quiet since my wedding. I don’t think I’ll bother tonight.”",
      },
    ],
    close:
      "*She pinches out the candles herself, one by one, unhurried, and leaves the two floor lanterns to burn low.* *The gauze robe ends on the floor beside the peach stone.* *The jade lotus stays in her hair until very late, when your hand finds it and she lets you draw it out, and her hair comes down over you both like the dark of the grove.* *In the morning, for the first time since a kettle girl came over the southern hills, the Matron is late to her own kettle.*",
  },
  {
    id: "xuanji_silk",
    set: "silk",
    title: "The Jar of Bitter Root",
    pages: [
      "*Below her rooms a stair you had never noticed opens into a grotto: a warm spring beneath a lip of carved rock, vines trailing into the steam, a thin fall of water whispering at the back where the cliff weeps into the pool. Lanterns sit on the stones like resting birds.* “The keepers’ spring,” *Xuan Ji says.* “The first Matron carved these walls. Every keeper since has bathed here, and nobody else.” *She has set a bamboo daybed at the water’s edge and heaped it with green velvet cushions and a soft pale fur, and she lies back on it now in lace the colour of new bamboo, a peach in one hand, the other lifted lazily to her hair.*",
      "*The lace is fine enough to show what it holds: gold thread worked through sheer green over her full breasts, a fringe of little gold beads trembling along the band beneath them, and lower, a wisp of the same lace tied at each hip with a green silk bow.* *She catches you looking and smiles, very slowly, not troubling to move her arm.* “Mm. Shen Lian chose it. She said a woman who has sworn a pact ought to dress like one.” *She bites the peach.* “Since we bound the Heart to your mountain I keep coming down here. I sit and listen to the water and think about everything I nearly did with it.” *A pause, very slight.* “One thing in particular.”",
      "*She rises, walks to the water’s edge and sits on the carved stone ledge with her back to you, her hands folded on one knee, the steam curling round her.* *From behind she is a long warm line of bare back crossed by one green band, gold lace curving low over the generous swell of her hips, a jade pin in her loosened knot.* *Without turning she reaches into a niche in the wall beside her and takes out a small clay jar, its wax seal cracked and three winters old.* “Bitter root,” *she says.* “Ground fine. A spoonful in the channel that feeds the Alliance’s pill gardens, and nothing they grew there would heal so much as a scratch for twenty years.”",
      "*She turns her head and looks at you over her shoulder, smiling the way she smiles at petitioners she has already decided about.* “The winter after they took him, I came down here with this jar and stood at the head of that channel from dusk until dawn.” *Her voice never hurries.* “Blight. The one crime the terraces never forgive. I’ve sent salters out of the Sanctuary for less, and I stood there with the wax already cut.” *She turns the jar in her fingers.* “I didn’t do it. Not because I was good, young man. Because I was tired, and the sun came up, and three villages downstream needed their water.” *A long breath of steam.* “I never threw it away. Two hundred years of patience, and that is what was underneath.”",
    ],
    ask: "“Now you know what lives under the Matron’s tea, young man. Tell me honestly: are you sorry I didn’t pour it?”",
    answers: [
      {
        label: "“No. Throw it away tonight, with me.”",
        reply:
          "“With you.” *She weighs the jar in her palm.* “Mm. I thought you might say that.” *She holds it out, and when you take it she keeps her fingers over yours, so that the two of you break the old wax together.* *The powder goes into the fall at the back of the grotto, and the water carries it down into the rock, far from any channel, the bitterness thinning to nothing.* *She watches until the pool runs clear.* “Strange,” *she murmurs.* “I thought it would feel like losing something.” *She leans back against your chest, damp with spray.* “It feels like unpinning my hair at the end of a very long day.”",
      },
      {
        label: "“A little. You’d have been magnificent.”",
        reply:
          "*For a moment she says nothing at all. Then she laughs, low and genuinely shocked, and covers her mouth with her wet hand.* “Young man.” *She looks at you as if you had walked into her pavilion wearing someone else’s face.* “Anyone else would have told me I was too good to do it. You tell me I’d have done it well.” *She sets the jar back in its niche, carefully, and leaves the niche open.* “I’ll keep it, then. Not to use. To remember that I could.” *She comes to you, unhurried, damp lace and warm skin.* “Mm. Song Heng married the patience. I think you’ve married the jar.”",
      },
      {
        label: "Ask why she waited for dawn, not midnight",
        reply:
          "*The question finds her somewhere she did not think to guard.* *She looks down at the jar.* “Because I was waiting.” *Very softly:* “For him to come down that stair and take it out of my hand and say something foolish. He got lost in his own groves every week of his life. I thought, just once, he might find his way back.” *She sets the jar on the ledge beside her.* “Dawn came instead. Dawn is very bad at foolish remarks.” *She reaches back for your hand without looking, and finds it.* “You came down the stair. That will have to do.” *A pause.* “It does, rather.”",
      },
    ],
    close:
      "*She draws you down onto the daybed, into the fur and the warmth, and the steam rises off the spring so thick that the lanterns become soft gold moons.* *The green bows at her hips come undone at the lightest pull; she laughs at how easily, and says Shen Lian has a great deal to answer for.* *Some time before dawn the little fall at the back of the grotto changes its note, and she murmurs, half asleep, that the water is sweeter tonight.*",
  },
  {
    id: "xuanji_couture",
    set: "couture",
    title: "Sixty Peach Stones",
    pages: [
      "*Her wedding gift to herself, she calls it: the veranda room above the grove, its green curtains tied back so the full moon can come in and sit with you. A lantern hangs from the eaves, and the bamboo below whispers like aunties at a wedding.* *Xuan Ji kneels among cushions by the low table, chin on her hand, beside a jade cup of tea she poured for herself and has not offered to share.* *She wears a corset of deep green silk so thick with gold embroidery it might be armour, laced snug at her waist and cut low over her breasts, with slender garters running down to dark stockings patterned like drifting smoke.* “Mm. Husband.” *She lets the word sit.* “Look all you like. I had it made for exactly that.”",
      "*There is a bowl of spirit peaches on the table, as there always is, and beside it a little dish that holds nothing but one dried peach stone.* *She touches it with a fingertip.* “You’ve eaten my peaches for a year, young man, and never once asked where they come from.” *She sips her tea first, of course.* “There’s a grove behind the keepers’ spring. Sixty trees. I planted one stone every spring for sixty years, the years Song Heng and I hoped for a child.” *She says it very plainly.* “None came. The physicians said a spring-keeper’s body gives itself to the water. So I stopped planting. The trees didn’t stop fruiting.” *A dry smile.* “I feed them to people I love. It seemed a waste otherwise.”",
      "*Later, in the keepers’ grotto below, the corset is gone, unlaced by your hands and her impatience, and she lies on her front across the daybed among the green cushions with her chin on her folded arms.* *Green lace and a fringe of gold beads cross her bare back; the little briefs are tied at her hips with bows; the dark stockings stay, lace-topped at her thighs, and she has crossed her ankles in the air behind her like a girl reading a forbidden book.* *She looks back at you over her shoulder, flushed and amused, her hair half down.* “Mm. You see what you’ve done to me. I haven’t lain like this since I was a hundred.”",
      "*Then the laughter goes quiet, though the smile stays.* “I didn’t tell you about the stones to make you sad, young man. I told Song Heng it didn’t matter, and he let me say so, and we never spoke of it again for eighty years. That was our only lie.” *She turns onto her side to look at you properly.* “I raised a valley instead. Xiu Yin, the spring orphans, a hundred years of children I taught to float. I don’t regret one of them.” *Her fingers find the edge of the fur and worry at it.* “But I married you in red, and all this month I’ve been thinking about that dish, and whether a woman of two hundred and thirty may plant a stone without being a fool.”",
    ],
    ask: "“So I’m asking you, husband, since you’re the only one I’d believe: do I plant one this spring, or do I let the grove be finished?”",
    answers: [
      {
        label: "“Plant it. Tomorrow. I’ll dig.”",
        reply:
          "“Tomorrow.” *She says it as if testing whether the word will bear her weight.* “You’ll dig. In your good boots, in front of the whole Sanctuary. Mm. The aunties will know by noon what it means. Widow Fu will start knitting.” *She is laughing, and her eyes are wet, and she does not wipe them.* “Sixty-one. Song Heng would have dug the hole crooked, and I’d have redone it while he slept.” *She reaches back and pulls you down beside her by the wrist.* “Dig it straight, young man. I’ll be watching.” *Then, softer:* “And if nothing comes, we’ll have a peach tree. I’ve never once minded a peach tree.”",
      },
      {
        label: "“Plant one for every child you raised.”",
        reply:
          "*She stares at you, then laughs until she has to hide her face in the cushion.* “Every child. Do you know how many that is? Two hundred years of orphans and swimmers and disciples.” *She lifts her head, flushed.* “The whole valley would be peaches. The Alliance would think we’d gone mad.” *She is quiet a moment.* “Mm. But it’s a good answer. It doesn’t tell me to stop hoping, and it doesn’t make me hope alone.” *She draws your hand to her lips and kisses the palm.* “One for each of them, then. And one more at the end of the row, with no name on it yet. We’ll see.”",
      },
      {
        label: "“Then we had better keep trying.”",
        reply:
          "*Her eyebrows rise, very slowly.* “Keep trying.” *She hums, considering.* “Mm. Is that wisdom, young man, or simply what you’d like to be doing anyway?” *You admit it is both.* *She laughs, the low warm laugh that has scandalised the Inner Pavilion more than once, and rolls onto her back among the cushions, stockinged legs crossed at the ankle.* “I ask you a sorrowful question and you answer it with an invitation.” *She reaches up and hooks one finger in your collar.* “That is the most sensible thing anyone has said to me in a hundred years. Come here. I’ll decide about the stone in the morning.” *She has already decided.*",
      },
    ],
    close:
      "*The lanterns gutter one by one until only the spring gives light, warm and green on the carved walls.* *She unties the last of the green bows herself, unhurried, because she has never hurried anything worth doing, and draws the fur up over you both.* *At dawn you wake to the sound of a trowel. She is out in the grove already, in your robe and her stockings, kneeling at the end of a long row of peach trees with a stone in her hand.*",
  },
  {
    id: "xuanji_mirror",
    set: "mirror",
    title: "Four Hundred Springs",
    pages: [
      `*The cupboard is gone. Where it stood, a door opens on a room no one in the Sanctuary has been shown: stoppered jars to the ceiling, bundles of herbs drying from the beams, pots of green orchids along the sill, a copper still on its brazier, and a window of stained glass in green and gold that throws the lamplight across the floor like leaves.* *Xuan Ji kneels among it all in deep green silk and gold lace, a sheer green robe slipping from her shoulders, her hair pinned up out of the way with an ivory pill-spoon through the knot.* *There is a smudge of ash on her cheek. She looks up at you, flushed from the fire, and does not get up.* “Mm. You found me. I’ve worked in here every night for three months, young man, and Lu still thinks I sleep.”`,
      `*The copper of the still has been polished until it shines like a pond, and her face swims in its curve, long and gold and faintly absurd.* “That’s the only mirror I own,” *she says.* “Spring-keepers look in the water, and the water is kind. It ripples.” *She lifts a split bamboo tally from the floor beside her, notched from end to end in Lu’s careful hand.* “The keepers’ law: a spring-keeper may not leave her springs longer than a season, or the water sours. Every Matron for nine hundred years has believed it. I believed it at thirty-one.” *She runs her thumb down the notches.* “This year I spent the whole of the rains at Cloudpeak with you, and had Lu taste the channels every dawn and cut me a notch. Ninety mornings. Sweet, every one.” *She sets the tally down very gently.* “It was never the water’s law, young man. It was a line in your Script. The kindly matron who never leaves, so the hero always knows where to find her.”`,
      `*She carries the lamp out onto the balcony and leans on the rail with both arms, her back to you, the green robe sliding to her elbows and the gold lace low on her hips.* *Below, the Sanctuary falls away in moonlit terraces to the springs, lanterns strung along the paths and fireflies drifting over everything like sparks that forgot to burn.* “There,” *she says.* “That’s a spring-keeper’s real mirror. Not glass. What she grew.” *She points, unhurried.* “The mint row, from the tin. The orchid terraces. Sixty peach trees. Song Heng’s groves, where the path still opens for one. The Spring Gate, and the flagstone the villages walk round.” *Her finger moves on, past the last lantern, to the dark line of the southern hills.* “And past all that, four hundred named springs in the Nine Provinces beyond our sixty, every one of them in my books. I have tasted one.”`,
      `*She turns her head and looks back at you over her shoulder, and the lines at her eyes deepen as she smiles.* “Two hundred years, everyone has come to me. Envoys, orphans, heroes with cauldrons, a young man who queued behind a goose.” *Her voice never hurries.* “Now I’m not written, and I’ve a husband who doesn’t seem to age, and a great many more years than I planned for. And I keep looking in that copper and seeing a woman who could hand Xiu Yin the ladle tomorrow and walk south until the hills run out.” *Her fingers tighten on the rail.* “And standing just behind her, a keeper who’d be ashamed of her for it.” *A slow breath of night air.* “Live loudly, he wrote. He never said where.”`,
    ],
    ask: "“You’ll be the one walking beside her, young man, or waving her off from the gate. So tell me: does the keeper stay with her springs, or does the woman go and taste the other four hundred?”",
    answers: [
      {
        label: "“Go. I’ll carry the tea things.”",
        reply: `*She laughs so suddenly that a firefly startles off the rail.* “You’ll carry them. The Sovereign of Cloudpeak, with my second-best kettle on his back and a basket of cups.” *She turns round against the rail to face you, still laughing.* “Xiu Yin keeps the ladle. Lu keeps the tally. I keep you.” *Then, more quietly, her hand flat on your chest:* “I was so sure you’d say stay. Everyone I’ve ever loved needed me exactly where I was.” *Her smile is slow.* “The first spring we reach, I shall complain that it’s too hard for tea, and you’ll agree with me, and that will be the whole of my happiness.”`,
      },
      {
        label: "“Stay, and send for the water.”",
        reply: `*She hums, considering, and you can see her imagine it: four hundred jars of four hundred springs carried up her hill by four hundred bearers, like tribute.* “Mm. That’s what an empress would do.” *She shakes her head, amused.* “I’m not an empress, young man, I’m a keeper. Water carried a hundred li is only water that’s tired.” *She lays an ashy palm along your jaw.* “But you said stay as a choice, not as a law, and that’s new.” *She kisses you, unhurried.* “I’ll stay because I like it, then, and leave whenever I like, and the springs may sulk. Next spring I’m going south. You may come.”`,
      },
      {
        label: "“Go, and leave a spring wherever you stop.”",
        reply: `*Her face goes entirely open, like a girl’s.* “A spring wherever I stop.” *She looks past you, through the door, towards the hill where she once carried a spring uphill for a man who never slept.* “I did that once. Lotuses and stones and a channel that sings off-key.” *Her eyes are bright.* “A road of springs from the Sanctuary to the far provinces. A village on it in fifty years telling its children the Matron walked here, and the water came up where she sat down.” *She laughs into her sleeve.* “Mm. That isn’t leaving, young man. That’s keeping, with better scenery.” *She reaches for your collar.* “The girl with the hot pan says yes.”`,
      },
    ],
    close: `*She leaves the lamp on the rail and the fireflies to the garden, and draws you back in among the jars and orchids, where the still glows on its coals.* *The ivory spoon comes out of her hair at last, and the knot comes down.* *At dawn Lu finds the door that used to be a cupboard standing open, and the Matron asleep on the floor cushions in your robe beside a list in her own hand: the springs she means to taste. It is sixty-one lines long.*`,
  },
];
