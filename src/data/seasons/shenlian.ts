import type { SeasonWriting } from "./types";

/** Shen Lian’s seasons. */
export const SEASONS_SHENLIAN: SeasonWriting = {
  id: "shenlian",
  turn: {
    winter: `“Winter, little Sovereign. Chilblains, coughs, and every disciple on the mountain discovering he owns a liver.” *She slides two cold fingers under your collar and leaves them there.* “Cold hands, warm pulse. Medically interesting, as ever. Come and sit by my furnace. I’ve banked it for two.”`,
    spring: `“Spring. Every herb on the slope wakes at once and wants picking at once, and I have exactly two hands.” *She looks at yours, frankly.* “Four, then. Roll up your sleeves, child. The first nettles of the year make the best tonic there is and the worst afternoon you’ll ever spend. You’ll love it.”`,
    summer: `“Summer. The furnace and the sun are fighting over my hall, and I’m losing to both.” *She fans herself with a prescription, which is not what prescriptions are for.* “Drink more water than you think you need, little Sovereign. That isn’t flirting. It’s the only advice I give away free.”`,
    autumn: `“Autumn. The roots are full and the old men start coughing. Ling Su called it the honest season: everything shows what it stored.” *She tilts her head and studies you like a difficult herb.* “You store a great deal, child. One of these autumns I’ll find the bottom of it.”`,
  },
  outfits: {
    winter2: `A quilted emerald jacket lined in wine-red silk over a long black skirt, sleeves tied back with gold cord, stirring a glowing furnace in a snowed-in alchemy hall.`,
    spring: `A light jade-green outing robe with a gold-embroidered sash and a gauze shawl, a herb basket on her arm, picking young shoots on a misty bamboo slope.`,
    spring2: `A waxed oilcloth rain cape of deep wine-red over emerald robes, hood thrown back, a gold pin in her bun, under a dripping eave clutching wet herbs.`,
    summer2: `A sleeveless black silk working shift under an emerald apron, hair in a loose knot, bare arms flushed and gleaming, beside a roaring cauldron with every door thrown open.`,
    autumn: `A wine-red brocade over-robe with an emerald collar and gold maple embroidery over a long black skirt, among drying racks of roots in an autumn courtyard.`,
    autumn2: `A dark green hooded travelling cloak and sturdy boots, a physician’s box strapped to her back, on a border village road of fallen leaves at dusk.`,
  },
  festival: {
    title: `Lanterns of Old Prescriptions`,
    painting: `Shen Lian in emerald and wine-red festival silk beside the Sovereign in a small border-village square below misty bamboo hills at night, villagers releasing yellow paper lanterns covered in brush-written prescriptions, a child tugging her sleeve.`,
    pages: [
      `*Three Wells sits where the bamboo hills of the Sanctuary run out into rice fields, and it has never once been on a map.* *Shen Lian walks into its square in her best emerald silk, and the whole village stops what it is doing.* “Physician Shen!” *An old woman seizes both her hands. The headman limps over on a leg that was plainly set by someone in a temper.* *Shen Lian endures it all with the face of a woman being stung by bees.* “I wintered here three times in my exile,” *she tells you, low.* “I broke their fever, set the headman’s leg and insulted his wife’s cooking. They’ve never forgiven me for any of it.” *The headman’s wife presses a dumpling into her hand. She eats it, and says it needs salt.*`,
      `*Every villager holds a lantern of the same cheap yellow paper, and every lantern is covered in writing. Atrocious writing.* “Mine,” *she says.* “My prescriptions. The first winter I left, they pasted them over their doors like charms, as if the paper did the curing. I nearly came back to throttle them.” *She takes a lantern from a boy of eight and reads it: a cough syrup, licorice and loquat, three times a day.* “His mother. She lived.” *She hands it back.* “So we struck a bargain. Any prescription that worked gets folded into a lantern and sent up on festival night. A cure that’s finished doesn’t need keeping, child. You let it go and make room for the next.”`,
      `*The boy’s lantern goes up first, then a hundred more, yellow against the black bamboo.* *Shen Lian folds one of her own from a fresh sheet, turning her back while she writes, which naturally means you watch.* “Don’t look. It’s a prescription. Physician and patient.” *You point out that you have never been ill in your life.* “I’m aware. I’ve examined you thoroughly. Repeatedly.” *She finishes the fold, and does not light it. She tucks it into her sleeve instead and hands you a blank lantern and a flint.* “Yours is empty. You refuse to need curing, so you’ll have to make do with a wish.” *The flint sparks. The paper glows.*`,
    ],
    ask: `“Every lantern here carries a cure. Yours only carries a wish, since you’re too stubborn to fall ill. Well, little Sovereign? What do you want the sky to mend?”`,
    wishes: [
      {
        label: `Healthy disciples and full storerooms at Cloudpeak`,
        reply: `“Practical. I approve.” *She watches it rise.* “A sect that’s fed and dosed properly never has to be brave on an empty stomach. I’ll hold you to the storerooms, mind. Some disciple always eats the drying ginseng and calls it research, and Han Feng’s liver alone could empty a province.” *A dry smile.* “Full storerooms. Yes. That one I’ll help you keep.”`,
      },
      {
        label: `Clear meridians and a clear Dao`,
        reply: `“Meridians and the Dao are the same complaint, child. Both clog with whatever you refuse to let go of.” *She tilts her head at your lantern as if it were a pulse.* “You let go of more than anyone I’ve treated, and you keep more than anyone I’ve met. That’s a paradox, and I dislike paradoxes in patients.” *Her fingers find your wrist, briefly.* “Steady. It’ll do. Let it climb.”`,
      },
      {
        label: `That someone finally looks after her`,
        reply: `*She actually stops, flint in hand.* “Me? I’m the one who looks after people. That’s the arrangement. I scold, they live.” *She watches your lantern climb past the bamboo, and her voice dries further, which in her is a kind of softening.* “Ling Su used to tell me to go to bed. Nobody’s said it since.” *A sidelong look.* “You’re very forward for a patient, little Sovereign. I may let you.”`,
      },
    ],
    close: `*The last lanterns drift north over the bamboo hills, towards the Sanctuary’s walls.* “Let the elders read them,” *she says.* “Every one a cure they called indecent.” *On the road home she takes the folded lantern from her sleeve, still unlit, and puts it in your hand.* “This one isn’t finished. Unfinished prescriptions you keep.” *All the way up the mountain, she refuses to say what it says.*`,
    keepsake: {
      name: `Shen Lian’s Prescription Lantern`,
      desc: `A small lantern folded from cheap yellow prescription paper, never lit. Inside, in her atrocious hand, is a remedy written for you alone. She says it isn’t finished, so you keep it.`,
      icon: `A small unlit lantern folded from yellow paper covered in brush-written prescription characters, tied with an emerald silk cord.`,
    },
  },
  boudoir: {
    winter: [
      `A black fox fur hanging open from bare shoulders over a wine-red lace dudou embroidered with gold herbs and matching briefs, kneeling on a bearskin before a glowing furnace in a snowed-in alchemy hall.`,
      `An emerald lace balconette and high-cut briefs under a sheer fur-trimmed emerald silk robe hanging open, a thin gold chain low on her hips, on the rim of a steaming herb bath, snow at the window.`,
    ],
    spring: [
      `A pale jade lace bandeau and high-cut lace briefs under a rain-damp black silk physician’s coat hanging open, leaning in her herb garden’s doorway in spring rain, plum blossom on the path.`,
      `A blush-pink lace babydoll open over matching briefs, one strap fallen, a sheer gauze robe shading to emerald spread beneath her on a blossom-strewn bed, an open book on her bare stomach, rain on the lattice.`,
    ],
    summer: [
      `Waist-deep in a moonlit lotus pool behind the Alchemy Hall, a soaked pale green linen wrap clinging sheer over a white lace bralette and briefs, hair loose and dripping, a cup of cooled tonic in hand.`,
      `A gold lace bandeau and low-slung lace briefs, bare legs, stretched on a cool bamboo mat by open screens on a hot night, a palm fan on her hip, fireflies in the garden beyond.`,
    ],
    autumn: [
      `A black lace teddy laced up the front, black stockings to the thigh, a wine-red velvet robe open off her shoulders, perched on her apothecary bench among hanging roots and red maple leaves by candlelight.`,
      `A russet lace bralette and briefs under a long emerald silk robe sliding off both shoulders, a fine gold-and-jade waist chain, kneeling at a moonlit window heaped with red maple leaves, the harvest moon above.`,
    ],
  },
  nights: {
    winter: {
      title: `The First Snow Watch`,
      pages: [
        `*The first snow comes down on Cloudpeak after midnight, soft and thick, and you find Shen Lian where you knew you would: in the back room of the Alchemy Hall, kneeling on a bearskin before her furnace.* *She has a black fox fur hanging open from her shoulders and very little under it: a dudou of wine-red lace, embroidered with gold herbs, its strings knotted at her nape and the small of her back, and briefs of the same lace.* *She is banking the fire with an iron, a little at a time, the way other women tell beads.* “Shut the door, child. You’re letting the snow in.” *She doesn’t look round.* “I don’t sleep on the first snow. You may as well know. Sit, if you’re staying. The bearskin’s large enough, and I’m cold.”`,
        `*You sit. She leans back against your chest as if you were a convenient wall, and the fur slips from one bare shoulder.* “Ling Su died on the first snow. Twenty years ago. She’d been coughing since autumn, and I’d been dosing her since autumn, and she’d been pouring my doses into the plant pots since autumn.” *A dry breath through her nose.* “That night she told me to bank the fire low and go to bed. I was a hundred and twenty and still did as I was told. So I banked it, and went.” *The iron stops moving.* “In the morning the furnace was warm and she wasn’t. I was asleep, little Sovereign. The one night it mattered, I was asleep.”`,
        `*She rises, lets the fox fur fall on the bearskin and goes behind the painted screen.* *When she comes out the red dudou hangs over the screen’s edge, and she wears an emerald lace balconette and high-cut briefs under a robe of sheer emerald silk trimmed with fur, hanging open, with a thin gold chain slung low on her hips that catches the furnace light whenever she moves.* *A cedar tub steams in the corner, strewn with ginger and orchid. She has been heating it all evening and pretending not to.* *She sits on its rim and trails her fingers in the water, snow falling past the window behind her.* “Every first snow since, I’ve sat up. Twenty years. Border barns, borrowed rooms, a cave once. I keep the watch I didn’t keep.”`,
        `“Tonight,” *she says, and stops, which she never does.* *She draws one foot through the herb water.* “Tonight I drew a bath. I’ve never drawn a bath on the first snow. I drew it for two.” *She looks at you at last, and her clever face is not clever at all.* “That frightens me more than any trial. If I go to bed tonight, warm, with you, then I’ve stopped keeping watch for her. And if I stop, who remembers that the best alchemist in five hundred years died coughing in a cold hall while her student slept?” *Snow ticks against the window.* “I’m a hundred and forty, child, and I don’t know whether grief is a duty or only a habit.”`,
      ],
      ask: `“So be my physician for one night, little Sovereign. Do I keep the watch on the first snow, or is it time I went to bed?”`,
      answers: [
        {
          label: `Keep it, and let me keep it with you`,
          reply: `“With me.” *She turns it over like a pill she suspects of being too sweet.* “You’d sit up all night on a bearskin for a woman you never met?” *You tell her you would sit up for the woman who did meet her.* *She looks away quickly, at the furnace.* “Unprofessional,” *she says, thickly.* “Fine. We keep it together. But we keep it in the bath, because I’ve heated it for hours and I refuse to waste good ginger on a vigil.” *She holds out her hand to you over the steaming water.* “Ling Su would approve. She always said grief needs good circulation.”`,
        },
        {
          label: `Doctor’s orders: bed. I’ll mind the furnace`,
          reply: `*She stares at you.* “That’s my line. You’ve stolen my line.” *You point out that someone has to say it, and that she has been ignoring it for twenty years.* *Her mouth twitches. Then she laughs, low and helpless, and some of the stiffness goes out of her shoulders with it.* “Very well, physician. Bed. But you’ll find I’m a terrible patient. I argue with every dose.” *She rises from the rim and steps close, the gold chain chiming at her hips.* “And you’ll mind the furnace from there, I suppose? From the bed?” *A slow, dangerous smile.* “Child, I’ve never once seen a furnace minded properly from a bed. Show me.”`,
        },
        {
          label: `Her note said bank the fire, not put it out`,
          reply: `*She lets the quiet bank and smoulder.* “Bank it low. Not out.” *She says it the way she reads a formula for the second time, slower, finding the step she missed.* “She didn’t send me to bed to be rid of me. She sent me so I’d be rested in the morning. For the work. For whatever came after her.” *She looks at the banked furnace, red under its ash.* “Twenty years I thought she meant: don’t watch. Perhaps she meant: keep it warm.” *A long breath.* “Then I’ll keep it warm. Every first snow. I’ll teach my disciples the banking. And I’ll go to bed, child, because she told me to, and she was always right.”`,
        },
      ],
      close: `*Steam rises off the cedar tub until it goes cold, and nobody minds.* *The furnace stays banked low under its ash, red and patient, while the snow goes on falling past the window.* *At dawn she is asleep in your arms with her hair everywhere and the gold chain cold against your hip, and she has slept through the whole of the first snow, which she has not done since the winter of her trial.*`,
    },
    spring: {
      title: `Twenty Pressed Flowers`,
      pages: [
        `*The first warm rain of spring is falling on her herb garden, and Shen Lian is standing in the doorway to listen to it.* *She has thrown her black physician’s coat over almost nothing: a band of pale jade lace across her breasts and a scrap of the same lace at her hips, the coat unbuttoned to the hem and falling open whenever she leans on the frame.* “Hush. The beds are drinking.” *She closes her eyes.* “You can hear the roots take it. Ginseng first, then the orchids, then the nettles, greedy things.” *She glances at you sidelong.* “Don’t stare at my coat, child. Stare at the rain. It’s far more educational.” *You stare at the coat.*`,
        `*She steps back inside, shakes the rain from her hair and takes down a thin book from the shelf above her bench. Not a formulary: the cover is plain, the spine cracked.* “Don’t laugh.” *Every page holds a single pressed flower and two lines in her dreadful hand: a place, a year.* *A wild iris from a border ford. A plum blossom from a barn roof. A sprig of something nobody would call pretty, from a village that has since burned.* “Twenty springs of exile, twenty places, one flower each. I pressed them because I couldn’t keep anything else. Notes get burned. Cauldrons get given away.” *She turns a page.* “Flowers don’t testify against you.”`,
        `*Later the coat is on its hook and she is lying across her bed in a babydoll of blush-pink lace, open over briefs to match, on a gauze robe shading into emerald at the hem, so thin the lamp shows everything it was meant to cover.* *One strap has fallen from her shoulder. She hasn’t noticed, or has decided not to.* *Plum blossom is strewn over the coverlet, shaken from a branch she brought in out of the rain, and the little book lies open on her bare stomach, rising and falling with her breath.* “There’s an empty page.” *She taps it.* “The twenty-first spring. The first one I haven’t spent somewhere I was leaving.”`,
        `*She rolls her head on the pillow to look at you, and rain runs down the lattice behind her.* “I’ve been putting it off for a week. Every flower in this book was something I picked alone, on my way out of a place. This one has to be something else, and I don’t know what.” *She plucks a plum petal off her collarbone and studies it.* “It’s ridiculous. I’m a hundred and forty. I’ve named herbs for three provinces. I cannot choose one flower for my own book, because it’s the first time I’m staying.” *She holds the petal out to you between two fingers, the way she offers a pill.* “So you choose, child. You’re the reason.”`,
      ],
      ask: `“Twenty springs, twenty places, one flower each. This is the first spring I’ve had a home to press it in. What flower am I this year, little Sovereign?”`,
      answers: [
        {
          label: `The plum blossom from outside your hall`,
          reply: `“The plum by the Alchemy Hall door.” *She looks at the petal in her fingers, then at you.* “The tree I stood under the first day, cursing your fire.” *You tell her it bloomed the week she arrived, and has every year since.* *She is quiet, and then she lays the petal on the empty page and presses it shut with her palm, slowly, as if setting a bone.* “Cloudpeak, the twenty-first spring.” *She writes nothing else.* “There. The first flower in this book I didn’t pick on my way out of somewhere.” *She sets the book on the pillow between you and pulls you down beside it.* “Don’t crush it.”`,
        },
        {
          label: `A nettle, obviously. Beautiful, and it stings`,
          reply: `*She sits up so fast the book slides into her lap.* “A nettle.” *Her eyes narrow.* “You’re calling me a weed, little Sovereign.” *You tell her a nettle is the first herb up in spring, heals more than it hurts, and that only fools grab it carelessly.* *She considers this with great dignity, strap still fallen.* “Accurate. Insulting, and accurate. I’ll allow it.” *She leans across you to the sill, plucks a young nettle from the pot there with bare fingers, and doesn’t flinch.* “Here. Pressed on the twenty-first page, so whoever reads it knows exactly who handled me without gloves.”`,
        },
        {
          label: `Don’t press one. Plant something this year`,
          reply: `*She frowns, the way she frowns at a formula that has skipped a step and might still be right.* “Plant.” *She looks at the book, twenty dry flowers in a row.* “Pressing is for keeping what you’re leaving. Planting is for…” *She stops.* “For being here when it comes up.” *She closes the book with the last page empty.* “Very well. A ginseng root, in the bed by the door. They take six years to be worth anything.” *A slow look up at you through her lashes.* “Six years at least, then. You do realise you’ve just made me promise to stay, child. In my own garden. Rather cleverly.”`,
        },
      ],
      close: `*The rain goes on all night on the herb beds, and the roots go on drinking it.* *She puts the book back on its shelf with the spine to the wall, the way she hides anything she treasures, and blows out the lamp herself.* *At dawn there are plum petals in her hair and on your chest and stuck to the inside of her elbow, and she informs you, without opening her eyes, that this is entirely your fault.*`,
    },
    summer: {
      title: `A Letter to Gu Wen`,
      pages: [
        `*Midsummer, and the Alchemy Hall is a kiln. You find its physician where the heat cannot follow: waist-deep in the lotus pool behind the hall, the moon on the water and a cup of cooled tonic balanced on a lily pad beside her.* *She went in wearing a wrap of pale green linen over white lace. The water has made it a rumour. It clings to every line of her and turns nearly clear wherever it touches.* “Don’t lecture me. I lasted until the third hour of the double ginseng batch. Then I came here to die.” *She lifts the cup to you.* “Mint and bitter melon. Drink, child. You’re flushed, and I don’t think it’s the weather.”`,
        `*You step down into the pool. She drifts back against the stone edge and watches you over the cup.* “It was a summer like this when they tried me. The Sanctuary’s hall of judgement has no windows. Fourteen elders in full robes, sweating into their propriety, and me in the middle.” *She tips her head back onto the warm stone.* “Gu Wen was twenty-one. He stood up and told them, honestly, that yes, I’d breathed my qi into another cultivator across a furnace, and yes, the rules forbid it, and no, he’d never seen anything so beautiful in his life.” *A dry laugh.* “They only wrote down the first two. The boy was right about the rules and wrong about everything else.”`,
        `*Out of the pool, dried after a fashion, she has stretched out on a bamboo mat by the open screens where the night air moves. She has put on a band of gold lace across her breasts and a low scrap of the same at her hips, and declares this dressed.* *A palm fan rests on her hip. A brush and a sheet of paper lie by her elbow, and the sheet is half full.* “Every summer I write to him. Twenty years. My best pills, my worst insults. He writes back to say he disapproves of me.” *She tips the sheet towards you.* “This year’s. Tell me if it’s rude enough.”`,
        `*You read it by the lamp. It is very rude. It calls his pulse-reading provincial, his calligraphy timid and his beard a crime against medicine.* *Then, halfway down, in a smaller hand, as if the brush slipped: ‘The pills are for your cough. Take them with food.’* *You look up. She is fanning herself very fast.* “That line got in by itself.” *The fan stops.* “He wasn’t wrong, child. That’s what I can’t forgive. If he’d lied for me, I’d have hated him and we’d have been done twenty years ago. He told the truth, and it cost me everything, and he still sends a letter every summer to make sure I’m alive.”`,
      ],
      ask: `“Twenty summers of insults, and the cough line keeps getting in. Tell me, little Sovereign: would you forgive a man who told the truth and ruined you with it?”`,
      answers: [
        {
          label: `You forgave him years ago. Look at the pills`,
          reply: `*She looks at the little lacquer box beside the letter: twelve gold pills, the best she makes, each wrapped in red paper.* “These are an insult. They’re far too good for him.” *You wait.* *She sighs, and the fan sinks onto her bare stomach.* “Twenty years of my best work, sent to a man I claim to despise. If one of my disciples did that, I’d tell her she was a sentimental idiot.” *She picks up the brush, looks at the cough line, and does not cross it out.* “Very well. I forgave him. A long time ago. I simply never told my insults, and they went on working without me.”`,
        },
        {
          label: `No. Insult him better. Give me the brush`,
          reply: `*Her eyes light like a furnace catching.* “Oh, you’re wicked.” *She hands you the brush and leans over your shoulder, warm and bare against your arm, as you add a line about his beard looking like a bird’s nest left out in the rain.* *She laughs so hard she has to rest her forehead on your back.* “He’ll know it isn’t my hand. He’ll know exactly whose it is.” *She takes the brush back and, beneath your line, writes another of her own: ‘My Sovereign also sends his regards.’* “There. A drawer full of insults between us, and this is the first one that will truly ruin his summer.”`,
        },
        {
          label: `Tell him: you were right, and it still cost me`,
          reply: `*The fan stops.* “Tell him.” *She says it as if you had suggested she drink lamp oil.* “After all those letters, now I write ‘you were right’?” *You tell her: right, and it still cost her, both, and that a man who sends a letter every summer to see whether she is alive has been waiting for that sentence the whole time.* *She is silent long enough for a moth to circle the lamp twice.* *Then she picks up the brush and writes it, slowly, at the bottom: one line, very small.* “He’ll weep. He’s a soft old thing.” *Her voice is not quite dry.* “So am I, apparently.”`,
        },
      ],
      close: `*She seals the letter with green wax and her thumb, and sets it by the pills for the morning courier.* *The night is too hot for covers, so there are none: only the bamboo mat, the open screens, the fan going slack in her hand.* *At dawn the courier finds the Alchemy Hall door locked and a note pinned to it in atrocious calligraphy: ‘Letter on the step. Physician unavailable. Heat.’*`,
    },
    autumn: {
      title: `The First White Hair`,
      pages: [
        `*Autumn has filled the Alchemy Hall with roots. They hang from every beam in bundles, ginseng and angelica and fleeceflower, and the door has let in a drift of red maple leaves that nobody has swept.* *Shen Lian sits on her apothecary bench among them in a teddy of black lace laced up the front, a robe of wine-red velvet open off her shoulders, and black stockings to the thigh, one heel hooked on the rung.* *On the bench beside her, laid out on a clean white cloth like a specimen, is a single white hair.* “Found it this morning,” *she says.* “Over my left ear. A hundred and forty years without one.” *She looks at it, then at you.* “Don’t you dare say it suits me.”`,
        `*You sit on the bench beside her, and she lets her knee rest against yours.* “I know what it means. Every alchemist past a century knows. The body keeps the furnace lit as long as it can, and then one morning it starts banking the coals.” *She turns the white hair over with a pair of silver tongs.* “Fleeceflower root restores the colour. I could brew it tonight. I won’t. Vanity is a waste of good fleeceflower.” *Her mouth quirks, without much humour.* “Autumn’s the honest season, child. Everything shows what it stored. I always liked that, until it was me.”`,
        `*She rises, unlaces the black lace with three neat tugs as if it had offended her, and lets it drop on the bench with the velvet and the stockings after it.* *She takes a long robe of emerald silk from the hook and does not tie it. It slides off both her shoulders as she kneels at the window, where the leaves have heaped against the sill, and beneath it there is only a bralette and briefs of russet lace and a fine chain of gold and green jade at her waist, a gift she has never explained.* *Moonlight comes through the maples in pieces.* “Do you know the worst of it? It isn’t dying. I’ve watched a thousand people do that. Most of them do it very badly.”`,
        `*She picks up a maple leaf and turns it by the stem.* “The worst of it is you.” *She doesn’t look round.* “I worked it out by the third night at the furnace, child. Your qi has no bottom. Whatever you are, you’re older than my master’s master, and you’re not banking any coals.” *The leaf stops turning.* “I’ll go white. Then I’ll go thin. One autumn I’ll be a sharp-tongued old woman scolding your disciples’ grandchildren from a chair, and you’ll look exactly as you do now, and you’ll have to watch.” *Her voice holds, barely.* “You’ve watched before, haven’t you? A great many times. I can feel it in you.”`,
      ],
      ask: `“It’s the honest season, little Sovereign, so be honest with me. How do you bear it? And will you bear it with me, all the way to the white?”`,
      answers: [
        {
          label: `I remember every one. I’ll keep you longest`,
          reply: `*She turns from the window at last.* “Every one?” *You tell her: every name, every face, every voice, some of them for a very long time, and that carrying people is no burden; only losing them carelessly is.* *She looks you over the way she looks over a pill: for cracks, for heat, for what went in, the robe pooled round her knees.* “Then I’ll give you a great deal to remember.” *She takes your hand and puts it to the side of her throat, where her pulse runs fast and alive.* “Count it. Every autumn, count it, and write it down somewhere in that terrible ancient head of yours. I mean to be the best-documented woman in history.”`,
        },
        {
          label: `Then cultivate. I’ll drag you up the realms myself`,
          reply: `*She laughs, short and astonished.* “Drag me. A hundred and forty, and you want me back at the foot of the stair with the children.” *You tell her that you have opened meridians older and more stubborn than hers, and that a white hair is a symptom, not a sentence.* *Her eyes narrow, interested despite herself, the clinician waking.* “Dual cultivation, then. Every night. Rigorously supervised.” *She rises onto her knees, and the robe slips to the floor entirely.* “You do realise you’ve just prescribed the one treatment the Sanctuary expelled me for. I intend to be very, very diligent about it, child.”`,
        },
        {
          label: `Teach them. An alchemist outlives herself in disciples`,
          reply: `*She drums two fingers on her knee, timing a furnace only she can hear, the maple leaf still in her fingers.* “Ling Su outlived herself in me.” *She says it slowly, like a diagnosis she should have made years ago.* “Every pill I’ve ever made, she’s in it. The breath on the third herb. The way I bank a furnace.” *She sets the leaf on the sill.* “So when I go white and thin and dreadful, there’ll be children at my furnaces breathing on the third herb, and you’ll smell her in the smoke, and me.” *She looks up at you, eyes bright.* “That I can bear. Yes. Watch them for me, after. Make them keep the fire banked low.”`,
        },
      ],
      close: `*She wraps the white hair in a twist of red prescription paper and tucks it into her sleeve, and does not say why.* *The moon moves off the maples. The robe stays where it fell, and the roots sway on their beams as the night wind comes in through the leaves.* *At dawn you wake to find her propped on an elbow, two fingers under your collar, counting and frowning, because for once it is she who has lost count.*`,
    },
  },
};
