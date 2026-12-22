import type { SeasonWriting } from "./types";

/** Matron Xuan Ji’s seasons (Emerald Bamboo Sanctuary: the sixty springs, the tea, the peaches, the mint row). */
export const SEASONS_XUANJI: SeasonWriting = {
  id: "xuanji",
  turn: {
    winter: `*She pours two cups before she says a word, and the steam off them joins the steam off the springs.* “Mm. Snow on warm water. The Sanctuary’s best season, young man. The old folk come down from the villages and sit in the springs till the thaw.” *She slides your cup across.* “You’ll sit with them. Don’t argue. Cold is for people with no one to pour for them.”`,
    spring: `“Mm. Smell that? First leaves on the terraces, and the mint row coming up from the same tin of seed it always does.” *She tucks a sprig behind your ear without asking.* “Spring makes the young foolish and the old greedy, young man. I’ve been both, and I recommend the second. Come and pick tea with me at dawn. I’ll pretend it’s for the Sanctuary.”`,
    summer: `*She has her sleeves tied back and her feet in the lotus channel, and she does not get up.* “Too hot to pour. There. I’ve said it, and the springs haven’t boiled over in shame.” *She pats the warm stone beside her.* “Sit, young man. Boots off. Two hundred summers I’ve told the children the water bites. It doesn’t. It only listens.”`,
    autumn: `“Mm. The peaches are in, the pill gardens are cut back, and the Alliance will send for its share by the first frost and call it friendship.” *She pours, slowly, as she does everything.* “Autumn is for counting, young man. What we grew, whom we kept, whom we didn’t.” *Her eyes rest on you over the rim.* “I find I’ve a new line to add this year. Drink your tea.”`,
  },
  outfits: {
    winter2: `Layered robes of deep emerald quilted silk, a high collar of gold brocade and a jade-green shawl, standing on a snowy stone bridge over a steaming spring.`,
    spring: `An outing dress of pale jade and peach-pink gauze, a wide straw hat tied with green ribbon, a tea basket on her arm on misty terraced tea rows.`,
    spring2: `A rain cape of oiled bamboo-green silk over a mint robe, hood down, holding a paper umbrella painted with lotuses under dripping bamboo.`,
    summer2: `A sleeveless evening robe of deep green silk edged in gold, loosely sashed, a paper lantern in her hand on the steps of the Sunken Spring Pavilion at dusk.`,
    autumn: `A robe of russet and moss-green brocade with gold ginkgo leaves stitched at the hem, a basket of spirit peaches on her hip in the orchard.`,
    autumn2: `Formal robes of dark jade silk with a gold harvest moon embroidered across the back and her lotus crown, pouring tea on a moonlit veranda.`,
  },
  festival: {
    title: "Quarrels on the Water",
    painting: `Matron Xuan Ji and the Sovereign kneeling at a warm runnel on the top terrace of the Sanctuary at night, setting folded paper lanterns on the steaming water; hundreds more float down through terraced pill gardens, bamboo and mist. Emerald, jade mint and lantern gold.`,
    pages: [
      `*At dusk the whole Sanctuary climbs to the top terrace, where the warm runnels begin beside the pavilion kitchens and her row of plain mint.* *Every household carries a bundle of paper. Xuan Ji kneels at the head of the channel with her kettle on a brazier, and nobody sets anything down until she has poured for them.* “Mm. Custom,” *she tells you, handing a farmer his cup.* “Every quarrel heard in my pavilion this year was written down by Elder Lu’s clerk. Fences, dowries, goats, one very bitter argument about a wok.” *She nods at the bundles.* “Tonight each family takes its own quarrel back, folds it into a lantern and sends it down the water and out of the valley.” *She pours again.* “The Sanctuary has argued very well this year. It will be a pretty night.”`,
      `*She shows you how to fold one, her fingers over yours, unhurried: corner to corner, crease with a thumbnail, a stub of candle set in the well.* *The paper under your hands is the goatherd’s fence.* “Mm. Gently. He was very upset about that fence.” *All along the terrace the lanterns go down onto the warm water, and the runnels carry them away, spring to spring: past Old Grumble gurgling in the dark, past the Widow’s Kettle steaming like a pot, past Little Liar, which looks deep and isn’t.* *Children run beside them shouting whose is whose.* “The law is that a quarrel you’ve floated out of the valley you may not pick up again,” *she says.* “Nobody has ever broken it. Which is more than I can say for most laws, young man, and I’ve written a few.”`,
      `*You walk down beside the lanterns together, through the pill gardens and the bamboo, her arm through yours, until the whole river of light reaches the Spring Gate.* *There, on its own iron hook beside the Gratitude Bell, one lantern hangs already lit, and nobody floats it.* “The villages used to keep a lantern burning for Song Heng,” *she says, quite evenly.* “He lost his way in his own groves every week of his life. When he was gone they kept lighting it on festival nights, and I let them.” *She looks at it a moment longer.* “Now it’s for anyone lost in the bamboo. There’s always someone.” *Below the gate the lanterns spill out of the valley into the dark and are carried away south.* *Xuan Ji watches them go with her hands folded in her sleeves.*`,
    ],
    ask: `“Mm. Every quarrel’s gone downstream, young man, and you didn’t bring one. So you’ll have to give the water a wish instead. What is it?”`,
    wishes: [
      {
        label: "That Cloudpeak’s halls stay full and fed",
        reply: `“Mm. A sensible wish. Song Heng always wished for something impossible and then sulked when the river didn’t manage it.” *She taps the rim of her cup.* “Full and fed is a thing I understand. The festival takings go to the spring orphans, as always, but the Alliance’s share of our lotuses this year will go up your mountain instead.” *A dry hum.* “They’ll write me a very stiff letter. I’ll melt it down with the plaques.”`,
      },
      {
        label: "For a Dao as clear as the springs",
        reply: `*She pours before she answers, of course.* “Do you know how a spring clears, young man? Not by stirring. You can stir a muddy spring for a year and only make it angrier.” *She sets the cup in your hands.* “You leave it. You sit beside it, and you don’t poke it, and one morning you look down and see the stones on the bottom.” *Her eyes glint.* “You poke at things. I’ve watched you. Sit by your Dao a while. It’ll show you its stones.”`,
      },
      {
        label: "That someone pours for her, for once",
        reply: `*She opens her mouth to say something wry, and doesn’t.* *You take the kettle from the brazier. She lets you, which nobody in the Sanctuary has seen her do.* *You pour her a cup and hold it out with both hands, as a petitioner would.* “Mm.” *She takes it and sips, and her eyes go very bright.* “You let it steep too long.” *She drinks the rest anyway, slowly, to the bottom.* “Two hundred years, young man. Don’t tell anyone it was bitter. I’ve never enjoyed a cup more.”`,
      },
    ],
    close: `*When the last lantern has gone south and the Gratitude Bell has been rung twice for no reason at all, she draws something from her sleeve: a small lantern, folded tight, a mint leaf pressed into its crease.* “Mine,” *she says.* “A petition I never brought to my own pavilion. No, don’t open it. I couldn’t float it, so you’ll keep it instead.”`,
    keepsake: {
      name: "Xuan Ji’s Folded Lantern",
      desc: `A little lantern folded from rice paper by the Matron’s own hands, a mint leaf pressed into its crease. Its candle smells faintly of tea. Inside the fold is a petition she never brought, and never floated.`,
      icon: `A small folded rice-paper lantern with a pressed green mint leaf in its side, a candle stub glowing gold-green within.`,
    },
  },
  boudoir: {
    winter: [
      `Xuan Ji kneeling by a glowing brazier in her snowed-in rooms, an emerald velvet robe lined with white fox slipping off both shoulders over a cream lace balconette and high-cut briefs, a fine gold chain at her waist.`,
      `Xuan Ji waist-deep in a snow-ringed hot spring at night, a white lace bodysuit under an open white silk underrobe soaked translucent and clinging to her full figure, snowflakes in her loosened hair, lanterns on the rocks.`,
    ],
    spring: [
      `Xuan Ji lounging on her veranda under blossoming peach trees in a peach-pink lace dudou embroidered with green leaves and matching briefs, tied at nape and waist, her back bare to the hips, petals on her skin.`,
      `Xuan Ji kneeling bare-legged at a rain-streaked bamboo screen at dawn, a short open jacket of sheer mint gauze over a jade lace bandeau and high-cut jade lace briefs, a teapot steaming, wet blossom beyond.`,
    ],
    summer: [
      `Xuan Ji sitting on a stone lotus-pond jetty at night with her feet in the water, in a lotus-pink lace bralette and briefs under lotus-white chiffon knotted loosely at one hip, translucent in the lantern light.`,
      `Xuan Ji floating on her back in a moonlit lotus pool in a scant emerald lace halter and high-cut briefs beaded with gold, her dark hair fanned out among the lotus pads, lanterns swaying on the bank.`,
    ],
    autumn: [
      `Xuan Ji on her daybed by an open moon window, an amber velvet robe sliding off one shoulder over a gold lace corset and briefs, a girdle of gold beads at her hips, ginkgo leaves on the sill.`,
      `Xuan Ji reclining on a pale fur on her veranda under the harvest moon, in a sheer russet lace shift slit high to the hip, a maple-red shawl at her elbows, red maple leaves drifting over the boards.`,
    ],
  },
  nights: {
    winter: {
      title: "Gone with the Snow",
      pages: [
        `*Snow has closed the groves since noon, and the springs hiss under it like kettles left on the fire.* *Her rooms behind the pavilion are close and gold with brazier light. Xuan Ji kneels before the coals with her hands held out to them, and for once there is no tea poured.* *She wears a robe of emerald velvet lined with white fox, and she has not troubled to tie it; it has slipped from both her shoulders and rests in the crooks of her elbows, and beneath it there is only a balconette of cream lace, briefs cut high to match, and a fine gold chain lying low at her waist.* “Mm. Come in out of it, young man. No, leave the screen a crack.” *She tips her head towards the white hush outside.* “I like to hear it fall. It’s the only thing in the Sanctuary that never asks me for anything.”`,
        `*You kneel beside her. She leans her shoulder into yours, warm velvet and warmer skin, and watches the coals.* “I poured at old Grandfather Pei’s wake this morning. A hundred and four. He fished Little Liar every winter for eighty years and never caught a thing, because there’s nothing in it.” *A dry breath that is almost a laugh.* “The villages have a saying for it. ‘He went with the snow.’ In his sleep, in the coldest week, everything tidy. They think it a kindness.” *She turns her hands over before the brazier.* “I’ve poured at two generations of those wakes. And I always assumed that one winter I’d go the same way. Kindly. Some young thing would weep very prettily and inherit my kettle.”`,
        `*She rises without warning, and the velvet slides from her arms to the floor.* “Come. I’m not going to talk about dying in a warm room like a sensible woman.” *She goes out barefoot through the snow, unhurried, as if it were a carpet laid for her, and down the stone steps to her own small spring.* *At its edge she stops only to step into a white lace bodysuit and tug a white silk underrobe on over it, loose and open, more from habit than modesty, and wades in to her waist.* *The water soaks the silk at once until it clings to every full curve of her and hides nothing at all. Snow settles on her loosened hair and does not melt for a breath.* “The old keeper taught me this my first winter here,” *she calls.* “Snow on your head, spring to your neck. You can’t tell which is the cold and which is you.”`,
        `*You join her. She sinks down until the water laps her collarbones, and her voice drops with it.* “It isn’t dying I mind. I want that understood.” *Steam curls round her face.* “I’ve been ready for a hundred years. A tidy woman, young man. Affairs in order, kettle promised, Xiu Yin’s soup arranged for after.” *She lifts a hand out of the water and watches the snow land on it, and melt.* “Then you came up my stair, and sat down, and drank too slowly, and asked questions. And this winter, for the first time, I stood at Pei’s wake and minded.” *Her eyes find yours, amused and not amused at all.* “I don’t want to go with the snow. I want to be greedy for winters. At two hundred and thirty. It’s thoroughly undignified.”`,
      ],
      ask: `“So tell me, young man, and don’t be gallant about it: when I’m old in earnest, and slow on the stair to this spring, what will you do with me?”`,
      answers: [
        {
          label: "Carry you down, and let you scold me",
          reply: `“Carry me.” *She laughs, low, and the snow shivers off her hair.* “You’ll do it badly. You’ll take the steps too fast and I’ll correct your footing the whole way down, and the villages will line the path to watch the Matron being hauled about like a sack of rice. Mm. I shall be dreadful company.” *She drifts closer through the steam and rests her forehead against your jaw.* “Song Heng never got to carry me anywhere. He never got old enough.” *A long breath.* “Very well. Carry me. But you’ll pour for me at the bottom, and you’ll steep it properly, or I’ll walk back up out of spite.”`,
        },
        {
          label: "Remind her you’re older than she is",
          reply: `*Her eyes narrow, very slowly.* “Older.” *She studies your face through the steam as if it were a spring that has started running an odd colour.* “You’ve never told me.” *You still don’t.* “Mm. Then if I’m slow on the stair, I’ll be slow behind someone slower, and you’ll grumble about your knees, and I shall be the young one.” *A startled laugh escapes her.* “Do you know how restful that sounds? Two hundred years the oldest woman in every room.” *She hooks a finger in your collar under the water.* “I don’t believe you. I’ve decided to enjoy it anyway.”`,
        },
        {
          label: "Hand Xiu Yin the kettle now, and watch",
          reply: `*She bristles at once, as you knew she would.* “Give away my kettle. While I’m still in the room.” *Then she goes quiet, and the steam drifts between you.* “Mm. I see what you’re doing.” *She turns it over the way she turns a petition.* “A woman who has handed on her work can’t go with the snow tidily. She has to stay and watch it done wrong, and say so.” *A slow, wicked smile.* “Xiu Yin will over-steep everything for a decade. I shall have to live at least that long to complain.” *She sighs, content.* “That is a very clever answer, young man. I dislike it intensely.”`,
        },
      ],
      close: `*She lets you carry her back up the steps, then and there, to practise, and scolds you for every one of them.* *In her rooms she wraps you both in the fallen velvet before the brazier, her wet hair cold on your chest and the rest of her very warm, and pinches out the lamp herself.* *At dawn the snow is still falling. She is at the window already, watching it, with a cup she has poured for you first.*`,
    },
    spring: {
      title: "The Cup She Kept",
      pages: [
        `*The peach trees above her veranda have opened all at once, the way they do one week a year, and the petals come down on everything: the boards, the cushions, the little basket beside her, the woman herself.* *Xuan Ji lies on her side among green cushions in a dudou of peach-pink lace embroidered with small green leaves and briefs to match, the dudou tied at her nape and at her waist and nowhere else, so that her back is bare from her hair to the lace at her hips. Petals have settled on her shoulder and she has not brushed them off.* “Mm. You’re late. I’ve been up since before dawn.” *She nudges the basket towards you with one bare foot. It holds a single handful of tea leaves, small and pale.* “The first leaves of the year, off the oldest bush by my mint row. One basket. One pot.”`,
        `*She rolls onto her back and looks up at the blossom.* “I came over the southern hills at thirty with a tin of mint seed and nothing else, and the old keeper set me to scrubbing kettles. On my first spring morning she woke me in the dark and sent me up to pick that bush.” *Her voice slows, remembering.* “She made me brew it and drink it alone, the whole pot, and told me: ‘Keep one cup a year for yourself, girl, or you’ll pour yourself dry.’” *A petal lands on her lip; she blows it off.* “Two hundred springs I’ve done it. Not Xiu Yin, not Shen Lian, not my husband. Mm. Song Heng sulked every year. It was the only thing I ever refused him.”`,
        `*Before dawn the rain comes, soft and warm, and the blossom goes dark with it.* *She rises, takes the basket and goes in to the open screen where the bamboo drips, and when she kneels at her kettle there she has changed: a short jacket of sheer mint gauze hangs open over a band of jade lace across her breasts, with more lace at her hips, and her legs are folded bare beneath her on the mat.* “The pink was for the blossom,” *she says, without turning round.* “This is for the rain. Don’t talk. I can’t brew and talk.” *She warms the pot, measures the leaves on her palm, pours.* *The scent fills the room, green and faintly sweet.* *She pours one cup, only one, and sits looking at it for the length of a slow pour with the rain on the bamboo behind her.*`,
        `*Then she lifts it in both hands and sets it in front of you.* “Drink it before I change my mind, young man.” *You drink. She watches every swallow as though you were a petitioner she had not yet decided about.* *When the cup is empty she takes it back and turns it in her fingers.* “There. Two hundred years.” *She laughs, a little unsteadily.* “That was the only thing I kept. Everything else I gave away: water, years, a husband to the Alliance’s judges, because a good woman stands quietly at the gate.” *She sets the cup down very precisely.* “I’ve just given you the last of it, and now I don’t know what in the Sanctuary is mine. Isn’t that ridiculous?”`,
      ],
      ask: `“So, young man, I’ve poured you the one cup I never shared. Tell me what I keep for myself now.”`,
      answers: [
        {
          label: "“Keep me. I don’t pour for anyone else.”",
          reply: `*She goes very still with the empty cup in her fingers.* “You. Mm.” *She says nothing for so long that the rain gets louder.* “That’s a great deal to keep, young man. You’re not a cup of tea. You go off to war and come back with holes in you.” *She sets the cup aside and reaches out, and takes a fistful of your robe, quite firmly, the way she takes hold of a kettle handle.* “Very well. Kept.” *Her mouth curves.* “I warn you, I’m out of practice. I may be terribly possessive about it. Shen Lian says I already am.”`,
        },
        {
          label: "“The second cup. Drink it in front of me.”",
          reply: `*She looks at the pot, and at you, and her eyebrows rise.* “The second cup.” *There is enough left in the pot for exactly one more, and she knows it as well as you do.* “Mm. And I’m to drink it while you watch. Shameless.” *She pours it, slowly, and lifts it, and drinks it all looking straight at you over the rim, unhurried, every swallow a small scandal.* “There,” *she says, setting it down, flushed to the lace.* “Now we’ve each had one, and I’ve kept half, and that’s a better custom than the old one.” *She tugs the jacket off her shoulders.* “Come here. The rest of my morning is mine as well.”`,
        },
        {
          label: "“Pick the leaves with me, every spring.”",
          reply: `“With you.” *She considers it as she considers any new custom: from all sides, sceptically.* “Up the terrace in the dark, in the wet, before the valley wakes. You’ll tread on the mint. Mm. And then?” *You tell her she brews, and you drink one cup, and she drinks one, and nobody else in the world gets any.* *Slowly she smiles.* “Not given away. Shared. Kept by two.” *She tips her head.* “The old keeper would say I’d cheated.” *Her hand finds yours on the mat.* “The old keeper never met you. Wake me before dawn next year, young man. I shan’t need waking.”`,
        },
      ],
      close: `*The rain settles in for the morning, and she lets the screen stay open so it can be heard.* *The mint jacket ends up on the mat beside the pot; the lace takes rather longer, because she insists on being unhurried about it, and you are not allowed to help.* *When the sun finally comes through the wet bamboo she is asleep against you, a petal still in her hair, and the Matron’s kettle stands cold for the first spring in two hundred years.*`,
    },
    summer: {
      title: "Ears Under",
      pages: [
        `*The heat has not broken for nine days, and the whole Sanctuary sleeps with its screens open and its feet in the runnels.* *Below the pavilion the lotus pond lies black and still under the lanterns. Xuan Ji sits at the end of the old stone jetty with her feet in the water, and the lotus flowers have shut for the night around her ankles.* *She wears a lotus-pink lace bralette and briefs under a length of lotus-white chiffon wound loosely about her and knotted at one hip, and in the lantern light it is as clear as mist.* “Mm. Too hot to sleep, too hot to pour, and too old to complain about either.” *She stirs the water with her toes.* “Take your boots off, young man. You look like a tax collector.”`,
        `*You sit beside her, feet in the cool water.* “Do you know I couldn’t swim when I came here?” *She says it the way she confesses everything, as if remarking on the weather.* “A herb-seller’s daughter from the dry hills. We had one well and a bucket. The first time the old keeper threw me into the Widow’s Kettle I went down like a teapot.” *A low laugh.* “A future Matron of the springs who sinks. So I learned at night, alone, in this pond, so nobody would see.” *She leans back on her hands.* “I’ve taught a hundred years of children to float. They all think I was born in the water. Mm. Every summer night since, I’ve come down here and floated, with my ears under. Nobody can ask you anything when your ears are under.”`,
        `*She pulls the knot at her hip, lets the chiffon slide onto the jetty, and steps behind the reed screen on the bank; she comes back in the briefest halter and briefs of emerald lace beaded with gold, and slips into the pond with barely a ripple.* *The beads shine wet as she surfaces among the lotus pads.* *She lies back on the water with her arms spread and her dark hair fanning out around her, and the moon lays a white stripe across her body from throat to hip.* “Come in. Gently. Don’t splash; the frogs complain to Lu.” *You slide in beside her. The water is cool on top and warm beneath, where the springs feed it.* “Now,” *she says, eyes closed.* “Put your hand under my back. There. Just there.”`,
        `*Your palm rests between her shoulder blades, and she lets her weight go onto it, all at once, the way a child does the first time.* *She looks at you as though you were very young, which, to her, you are. The lanterns sway on the bank; somewhere a fish rises.* “Two hundred years,” *she murmurs.* “And nobody has ever held me up in the water. I held them. Every child. Every frightened Alliance disciple who dived into Little Liar.” *Her eyes open on the stars.* “It’s a very strange thing, young man, to be the one who’s held. I keep wanting to manage it.” *Her hand drifts to your wrist and rests there.* “I want to stop. I want to close my eyes and not manage anything, for one whole summer. And I don’t know whether I’ll sink.”`,
      ],
      ask: `“If I close my eyes and stop managing, young man, will you keep me up, or will you let go and let me find out I float on my own?”`,
      answers: [
        {
          label: "Keep you up, as long as you like",
          reply: `“As long as I like.” *She tests it, letting more of her weight sink into your hand, and your hand does not move.* “Mm. That could be a very long time. I’m two hundred and thirty and I’ve a great deal of managing to stop.” *She closes her eyes, and slowly, muscle by muscle, the Matron goes out of her: the set of her jaw, her shoulders, the little crease between her brows that has been there since the first cup.* “Oh,” *she says, very quietly.* “Oh, that’s what it’s for.” *A long breath.* “Don’t speak. Don’t move. If a frog complains, ignore it.”`,
        },
        {
          label: "Let go, and catch you when you splash",
          reply: `*You take your hand away.* *She does not sink an inch, and her eyes fly open, outraged.* “You let go.” *You point out that she is floating perfectly well, as she has every summer for two hundred years.* *She sputters, rolls, swallows half the pond, and surfaces spitting lotus leaf, and you catch her round the waist.* *For a moment she glares.* *Then she laughs, helplessly, wet hair plastered across her face.* “You wretch. I float beautifully. Everyone knows I float beautifully.” *Her arms come round your neck.* “Fine. I can float alone. I simply don’t care to any more, and that’s your fault.”`,
        },
        {
          label: "Both. My hand stays, but loosely",
          reply: `*You let your palm go slack beneath her, barely touching, so that the water takes almost all of her and you take the rest.* *She feels it at once.* “Mm. Clever.” *She is quiet, weighing it.* “Not holding. Not gone.” *The crease between her brows smooths.* “That’s how I taught the children, you know. One finger under them, so they never knew when I’d stopped.” *A soft laugh.* “I’ve been taught my own trick. How humbling.” *Her eyes close.* “Leave it there, young man. All summer. I shan’t ask whether it’s still there. I’ll simply know.”`,
        },
      ],
      close: `*The lanterns burn down on the bank one by one, and the moon crosses the pond, and the Matron of the Emerald Springs floats in it with her ears under, managing nothing at all.* *Much later, on the warm stones of the jetty, the beaded lace is set aside with the chiffon.* *At dawn the lotuses open around two pairs of feet still dangling in the water, and Elder Lu, coming down with his sand-glass, turns smartly round and goes back up again.*`,
    },
    autumn: {
      title: "The List in Her Sleeve",
      pages: [
        `*The moon window of her room is open to the orchard, and the ginkgo by the kitchens has turned gold all at once and begun to let its leaves go; a few lie on the sill like dropped coins.* *Xuan Ji reclines on her daybed in a robe of amber velvet that has slid from one shoulder and will not be persuaded back, and beneath it a corset of gold lace, briefs to match and a girdle of small gold beads that clicks when she moves.* *She is eating the last spirit peach of the year, slowly, and turning a folded paper between two fingers of her other hand.* “Mm. You’ve seen this.” *She lifts it.* “The list in my sleeve. Every autumn when the peaches are in, I read it. Every autumn I add a line.” *A pause.* “I’ve never crossed one out.”`,
        `*She unfolds it. It is very long, and very small, written in two hundred years of hands: a girl’s, careful; a young wife’s, quick; and the Matron’s own unhurried brush.* “I started it the autumn I came over the hills. Things I’d do one day, when there was time.” *She reads, quite gravely:* “Learn to ride a horse, badly. Eat a whole spirit peach without sharing it.” *She glances at the one in her hand.* “Not yet.” *She reads on.* “Dance at a wedding that isn’t somebody else’s. Sleep past dawn, once. Mm. Two hundred lines. Not one crossed off.” *She folds it again, very carefully.* “I’ve been a busy woman, young man. There was always someone at the gate.”`,
        `*Later she takes the list out onto the veranda, where the harvest moon has climbed huge and orange over the orchard, and lies down on a pale fur among the fallen maple leaves.* *She has let the amber robe stay behind, and changed into a shift of sheer russet lace that clings like autumn itself and is slit high up one thigh to her hip, a maple-red shawl loose at her elbows.* *She lies on her side with her head propped on her hand and reads you more by moonlight, and some of them make her laugh until she has to stop.* “Be rude to an Alliance elder, in public.” *Some of them do not.* “Find out what my mother’s village is called now.” *Her thumb rests on that one.* “That’s a girl’s hand. Thirty-one. I wrote it the year I heard she’d died.”`,
        `*A maple leaf lands on the paper. She does not brush it off.* “This year I meant to add a line, the way I always do. I sat with the brush for an hour and couldn’t think of one.” *She looks at you over the list, and her voice is very even.* “Because for the first time in two hundred years, I’d rather cross one off. Mm. And that frightens me more than I like. A list you never finish is a promise you’ll always have time. The moment I start crossing them off, I’m admitting the paper ends.” *She holds out the list to you, and a brush, already wet.* “So I shan’t choose. You will. Then it’s not my fault.”`,
      ],
      ask: `“Pick one, young man. Whichever you choose, I’ll do it before the first frost, and I won’t ask why you chose it.”`,
      answers: [
        {
          label: "“Sleep past dawn. Here. Tomorrow.”",
          reply: `“Past dawn.” *She says it as though you had suggested she rob the Alliance treasury.* “The kettle. The petitioners. Lu with his sand-glass. Xiu Yin’s breakfast. Mm. Xiu Yin is twenty-five and can boil her own rice.” *She takes the brush from you and, before she can think better of it, draws one long, unhurried line through the words.* *She looks at it.* “Oh,” *she says.* “That was very easy.” *She drops the brush on the fur and pulls you down beside her.* “You’ll have to keep me here, mind. My body wakes at the fourth hour whether I like it or not. Find something to distract it.”`,
        },
        {
          label: "“Be rude to an Alliance elder, in public.”",
          reply: `*Her eyes light, slowly, like coals blown on.* “Mm. Now that is a wicked choice.” *She taps the brush against her lip.* “The Alliance’s autumn envoy comes for the lotus dues in nine days. The same elder for forty years, who calls me ‘the spring-keeper’ as though it were a disease.” *A slow, dangerous smile.* “I shall pour him tea at the Spring Gate, in front of the whole valley, and before he drinks I shall tell him exactly what I think of his beard.” *She laughs into the lace at your shoulder.* “I’ve rehearsed it for ninety years. It’s very good.”`,
        },
        {
          label: "“Your mother’s village. We go before frost.”",
          reply: `*She regards you with the amused patience of a woman who has buried better liars, and the moon moves a finger’s width.* “Over the southern hills.” *Her thumb rests on the line in the girl’s hand.* “I never went back. I told myself it was the springs. It was that I’d left in a temper at thirty and she died before I’d forgiven her for something I can no longer remember. Mm. It’ll have another name now. Strangers in her house. Nobody will know me.” *She lets out a long breath.* “Good. Then I can stand in the lane and be nobody’s Matron.” *She folds the list away.* “You’ll come. You’ll carry the tea. I don’t trust their water.”`,
        },
      ],
      close: `*She crosses the line out by moonlight, unhurried, and folds the list back into her sleeve, which is now on the floor some distance from her.* *The russet lace goes the way of the amber velvet; the maple leaves keep falling.* *At dawn there is frost on the veranda rail for the first time this year, and under the fur, for once in her life, the Matron does not notice it.*`,
    },
  },
};
