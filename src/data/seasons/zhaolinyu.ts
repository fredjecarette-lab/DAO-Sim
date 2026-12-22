import type { SeasonWriting } from "./types";

/** Zhao Linyu’s seasons. */
export const SEASONS_ZHAOLINYU: SeasonWriting = {
  id: "zhaolinyu",
  turn: {
    winter: `“Winter, Sovereign. Charcoal triples, the passes close and everyone suddenly remembers what they owe.” *Click: a bead on the abacus at her hip.* “I laid in fuel for the whole sect at autumn rates. You may thank me in instalments.” *She tucks her hand through your arm, brisk as a clerk.* “Starting now. Walk me in. It’s cold, and I’ve appraised you as warm.”`,
    spring: `“Spring. New ledgers, new lots, and new fools with new money.” *Click.* “The auction season opens next week. I’ve kept you a seat at every sale, front row, on the house.” *She sees your face and lifts her chin.* “Wipe that look off. It’s marketing. People bid higher when they see who I sit beside.”`,
    summer: `“Summer. The canal stinks, the silk sweats and every merchant in the Metropolis shuts at noon to nap.” *She fans herself with a contract.* “I don’t nap. I count while they sleep.” *Click.* “This year I may make an exception. One hour in the shade, with you, and nothing written down. Let’s call it an investment in morale.”`,
    autumn: `“Autumn. Harvest accounts. The month I find out who lied to me all year.” *She smiles, delighted.* “My favourite season.” *Then the bead goes still under her thumb.* “Father’s too. He said autumn was when you could see what a year was really worth.” *Click.* “Ours is worth a great deal, Sovereign. I’ve checked twice.”`,
  },
  outfits: {
    winter2: `A gold brocade jacket quilted with silk floss, a high pearl-buttoned collar, umber skirts, a gilt hand-warmer; in the Golden Vault’s lamplit counting room, snow at the lattice.`,
    spring: `An auction-day hanfu of pale gold and peach, gold-thread peonies climbing the hem, pearl hairpins, an ivory gavel in hand; on the Moon-Pearl Auction’s dais strewn with spring blossom.`,
    spring2: `A rain cape of oiled amber silk over a slim gold-brown dress, pearl earrings, a gilded umbrella; on the wet stone Moneychangers’ Bridge in soft spring rain.`,
    summer2: `A short-sleeved cream linen tunic edged in gold, wide trousers, a straw hat with a gold ribbon, abacus at her hip; checking cargo on the sunlit Jade Harbour docks.`,
    autumn: `A russet-and-gold layered robe embroidered with ginkgo leaves, a gold belt holding her abacus, a ledger under one arm; in a counting-house courtyard carpeted with yellow ginkgo.`,
    autumn2: `An evening gown of deep bronze silk with gold-thread chrysanthemums, bare shoulders, a sheer gold shawl, pearls in her hair; at a moonlit harvest banquet on the Vault’s roof.`,
  },
  festival: {
    title: "Debts on the Counting Canal",
    painting: `Night on the Moneychangers’ Bridge in the Jade Metropolis: Zhao Linyu in gold silk and the Sovereign lean on a carved stone balustrade while paper lanterns, each inked with one line, drift down a dark canal between shuttered counting houses.`,
    pages: [
      `*On lantern night the merchant quarter does something it does on no other night of the year: it shuts.* *Every counting house along the canal puts up its shutters at dusk, and the street is dark but for lanterns. Zhao Linyu meets you at the foot of the Moneychangers’ Bridge without a clerk or a spearman in sight, a plain paper lantern under one arm and an ink-stone in her sleeve.* “On time. Noted.” *Click.* “Everyone else goes to the Imperial Avenue for the princess’s dragons. Silk merchants, tourists, poets.” *She takes your arm, brisk.* “Here it’s only moneylenders, and moneylenders don’t wish for things, Sovereign. We write them off.”`,
      `*Along the canal steps, sober men in good dark silk kneel at the water with brushes. Each writes a single line on a lantern, sets it on the water, and walks away without looking back.* “One debt a year,” *she says.* “One you know will never be paid. You write the name and the sum, you let it go, and you never ask for it again. The canal keeps it.” *She uncaps her ink.* “It’s appalling business. Father did it every year. He said a man who can’t let one debt go ends up owned by all the others.” *Her brush hovers.* “I stopped the year he died. I had nothing to forgive with.” *A sidelong look.* “This year I find I have a surplus.”`,
      `*She writes with her sleeve held up to shield the paper, quick, as if the line might change its mind. You see only the end of it, in her neatest hand: one cracked cup.* *She looks at it a long moment, then sets the lantern on the black water and gives it a small push with two fingers.* “Father,” *she says, very short.* “Ten years. And the price of the cup.” *The lantern turns once in the current and goes under the bridge.* *She breathes out and turns to you, brisk again, already lighting a second lantern from the first lamp on the rail.* “A debt written off leaves room on the page. Merchants fill the room with a wish. Yours next.”`,
    ],
    ask: `“The debt’s gone, so there’s space on the page. What do you write in it, Sovereign? Choose carefully. I’ll be auditing.”`,
    wishes: [
      {
        label: "Full coffers for Cloudpeak, every season",
        reply: `*Click, click, click.* “Spoken like a man who has never had to balance them.” *She considers the lantern as it drifts off, already pricing it.* “Done. The Vault’s spring caravans will run past your Gate first, and every lucky windfall in the Metropolis will find itself taxed on the way through.” *She smiles.* “Not by me, you understand. By circumstance. Circumstance keeps excellent books.”`,
      },
      {
        label: "A Dao that owes Heaven nothing",
        reply: `*She stops counting.* “That’s the only wish worth making in this city.” *She watches your lantern pass the lucky houses on the far bank, the ones whose fortunes came out of nowhere.* “Everyone here has borrowed from Heaven without reading the terms. You never did.” *Quietly:* “I’ve seen your receipts, Sovereign. Everything you have, you paid for. That’s a Dao I’d lend against.”`,
      },
      {
        label: "Another lantern night on this bridge, with her",
        reply: `“That isn’t a wish.” *Click.* “That’s a reservation.” *She takes the brush from your fingers and adds a line under yours, in small, firm characters, then lets the lantern go before you can read it.* “Booked. Same bridge, same night, every year. No cancellations.” *Her sentences shorten.* “I’ve never had a standing appointment I wanted. Don’t be late.”`,
      },
    ],
    close: `*The last lanterns turn the bend towards the harbour, and the canal goes dark and quiet.* *On the bridge she twists something off the abacus at her hip: a single gold bead, worn bright by her thumb. She threads it on the red cord of her lantern handle and closes your fingers over it.* “Lot one,” *she says.* “Not for sale. Don’t try.”`,
    keepsake: {
      name: "Zhao Linyu’s Lantern Bead",
      desc: `A gold abacus bead, worn smooth by ten years of her thumb, strung on the red cord of a lantern handle. She clicks it before every answer. Now she clicks yours.`,
      icon: `A single polished gold abacus bead threaded on a short red silk cord, a tiny paper lantern tassel at the end.`,
    },
  },
  boudoir: {
    winter: [
      `Reclining on sable furs before a glowing brazier in the Golden Vault’s private chamber, in a short gold lace camisole and gold-thread lace briefs, pearls at her throat, firelight on bare legs, snow at the sills.`,
      `Sitting in a steaming copper bath by a snowy lattice window in a pearl-white lace balconette and briefs, a gold-embroidered bath sheet slipping from wet shoulders, two gold pins in her piled hair, candlelight and falling snow.`,
    ],
    spring: [
      `Perched in the open window of her counting room in a sheer peach-gold lace slip on narrow straps, knees drawn up, a closed ledger on her knees, spring rain and plum petals blowing onto her bare calves.`,
      `Sitting on the edge of a cushioned auction dais strewn with plum blossom, in an ivory lace dudou stitched with gold peonies and a gauze skirt that hides nothing, bare feet swinging.`,
    ],
    summer: [
      `Kneeling on the Vault’s roof terrace among potted lotuses at dusk, a cream lace chemise wet through from a summer shower and clinging to her body, pearls at her throat, harbour lanterns below.`,
      `Lying back in a shallow marble pool in her courtyard, a sheer gold gauze wrap fallen open over an apricot lace bralette and high-cut briefs, gold anklets, a ripe peach in one hand, warm lantern light.`,
    ],
    autumn: [
      `On her moonlit balcony, a bronze velvet robe sliding off both shoulders over a black lace bodysuit, ginkgo leaves blowing across the boards about her bare feet, her abacus abandoned on the rail.`,
      `Reclining on a chaise among stacked harvest ledgers, in an amber lace corset laced with gold, matching briefs, garter belt and sheer dark stockings, moonlight through the lattice, red maple leaves on the sill.`,
    ],
  },
  nights: {
    winter: {
      title: "What She Counts",
      pages: [
        `*Snow has buried the Metropolis to the sills, and the Golden Vault’s private chamber is the warmest room in the merchant quarter because she has paid for it to be.* *Zhao Linyu lies on a heap of sable furs before the brazier in a short camisole of gold lace and very little else, gold-thread lace briefs at her hips, one strand of pearls at her throat. Her abacus lies on the floor a pace away. She is not touching it, visibly.* “I gave the clerks three days off for the snow.” *Click: a fingernail on a pearl, since the beads are out of reach.* “Three days, Sovereign. I worked out what that costs me. Then I burned the sum. Come here and be worth it.”`,
        `*You lie down beside her, and she settles her cold feet against your shins without apology.* “Winter’s when I learned to count properly.” *She watches the coals rather than you.* “The first winter after Father, the creditors had the furniture, the furs, my good silks. I had one room above the old counter, a brazier I couldn’t afford to light, and a box of coppers.” *Her voice is brisk, the voice she uses to read out losses.* “I counted them every night. Three hundred and twelve. Then three hundred and nine. You learn the sound each coin makes.” *A pause.* “Bai Zhan slept on the stairs outside my door, in his old cavalry coat. I told him to go. He said the stairs were warmer than the road.”`,
        `*Later she rises, announces that the furs make her itch, which they do not, and crosses to the copper bath steaming by the lattice window, where the snow comes down thick and slow beyond the paper.* *She trades the gold lace for a balconette and briefs of pearl-white lace, steps in without looking back, and sits with a gold-embroidered bath sheet slipping from her shoulders, her hair pinned high with two gold pins, wet strands at her nape.* “I still do it,” *she tells the snow.* “Every winter. When the Vault is shut and the passes are closed and nothing is coming in, I wake at midnight and count the strongbox. Every coin. It takes four hours.” *She cups water over one shoulder.* “It’s the only thing that lets me sleep.”`,
        `*She rests her chin on the copper rim and looks at you. The steam has taken the gold off her; she looks nineteen.* “Last night I woke at midnight and went for the keys.” *A small, dry breath.* “You were awake. Sitting at the window. Not reading, not cultivating. Simply awake, the way I am when I count.” *Her wet fingers find your wrist on the rim.* “I stood in the doorway a long time. I didn’t go down to the strongbox. I went back to bed and lay there wondering what a man like you has to count.” *She does not let go of your wrist.* “I’m a merchant, Sovereign. I cannot bear a ledger I haven’t opened.”`,
      ],
      ask: `“Everyone counts something when the night won’t end. I count coppers. What do you count?”`,
      answers: [
        {
          label: "Your breaths, since you first came to bed",
          reply: `*She stares at you, then sinks a little lower in the water.* “That’s a terrible answer. It’s unprofitable, and it can’t be accurate. I breathe irregularly. I’ve been told.” *She addresses this to the bath sheet.* “How many?” *You tell her. She frowns, works a sum on her fingers under the water, and her ears go scarlet.* “That’s from the first night. You’ve kept a running total.” *Click: her nail against the copper.* “Noted. I’m adopting the method. Coppers are cold, and you…” *She stops, and her sentences go short.* “Come here. I want to be counted.”`,
        },
        {
          label: "What Heaven owes me, with interest",
          reply: `“Heaven.” *Her eyes light like a lamp turned up.* “You keep a ledger on Heaven.” *You tell her a little of it: the threads it cut, the names it struck out, the lucky boys it fed on other people’s fortunes.* *She listens the way she listens at an auction, perfectly still, pricing everything.* “The interest on that must be…” *She gives up.* “There isn’t a numeral for it.” *She rises out of the water, bath sheet and all, and leans over you, dripping on your chest.* “Let me keep that book. I’m very good at collecting. And Sovereign? I never forgive a bad debtor.”`,
        },
        {
          label: "Names. Everyone I have ever lost",
          reply: `*She goes still in the water.* “How many?” *You do not answer with a number, and she does not ask again.* *She studies your face as she has studied ten thousand faces across a counter, and for once she cannot seem to price what she sees.* “Some of those are older than you are,” *she says quietly.* “Older than the Metropolis.” *She doesn’t ask how. She takes your hand under the water instead.* “Then we keep two ledgers. You count the ones you lost. I’ll count the ones you have.” *Her thumb moves on your knuckles.* “Mine’s shorter. It grows.”`,
        },
      ],
      close: `*She climbs out at last, the bath sheet left in the copper, and the brazier is allowed to burn as high as she pleases.* *Some time after midnight the snow stops. Neither of you notices.* *At dawn the strongbox keys still hang on their hook, and Zhao Linyu is asleep across your chest with one hand closed round something small and warm: a single copper coin, worn smooth. She has never shown it to anyone.*`,
    },
    spring: {
      title: "A Day Off the Books",
      pages: [
        `*Spring rain drums on the Golden Vault’s roof, and the plum tree in the courtyard has given half its blossom to the wind.* *Zhao Linyu sits in the open window of her counting room with her knees drawn up, in a slip of peach-gold lace so fine the lamplight goes straight through it. Petals blow in past her and stick to her bare calves. A closed ledger rests on her knees like a sleeping cat.* “I’ve done something rash.” *She does not turn round.* “Tomorrow the Vault is shut. I’ve told the clerks it’s for an audit.” *A pause.* “It isn’t. It’s a day off. My first in ten years.”`,
        `*You cross to her, and she lets you lift the ledger from her knees and set it on the desk.* “Father took one every spring,” *she says.* “The day after the first proper rain. He’d shut the old counter, put me on his shoulders and walk me round the market buying things we didn’t need. A kite. A cricket in a bamboo cage. Sugar figures on sticks.” *Click: her fingernail on the window frame.* “I told him it was wasteful. I was eight. I had opinions.” *The rain thickens. She turns her face into it.* “After he died I never took one. Every day off was a day someone luckier could take something from me.” *Her voice tightens.* “Now I have one, and I don’t know what goes in it.”`,
        `*She slides down from the sill and takes your hand.* “Come. I’ll show you where I’d rather be.” *She leads you barefoot down the back stair, stops at the robing alcove where the auctioneers dress, and comes out with the peach slip gone: in its place a dudou of ivory lace stitched with gold peonies and a gauze skirt that hides nothing in particular.* *The auction hall below is empty and dark, already hung with blossom garlands for a sale that will not happen tomorrow. She climbs onto the dais and sits on its edge among fallen plum petals, swinging her bare feet.* “This is where I’m happy. I know it’s strange. The gavel. The room holding its breath. Somebody’s fortune changing hands.”`,
        `“But tomorrow there’s no sale. No lot, no figures.” *She lies back across the dais with her arms flung out among the petals and looks up into the dark rafters.* “I planned it, Sovereign. I made a list. Rise late. Breakfast. A walk. Something involving a kite.” *She laughs at herself, short.* “Then I read the list and realised I’d written a schedule. A day off with a schedule is just work in a nicer dress.” *She tears an invisible list in two in the air above her.* “So I’m not planning it. You are. I’m giving you the whole day, and I am not permitted to audit it.” *A pause.* “I may twitch.”`,
      ],
      ask: `“Tell me what we do tomorrow, all of it. I’ll try very hard not to ask what it costs.”`,
      answers: [
        {
          label: "Nothing at all: lie abed and hear the rain",
          reply: `“Nothing.” *She turns her head on the dais to look at you.* “Nothing has no line on the ledger. It can’t be entered.” *You tell her that is rather the point.* *She considers the rafters for a while.* “Father never did nothing. He always bought a kite.” *Then, slowly, a smile.* “Very well. A bed, the rain on the tiles, you, and no reason whatsoever to get up.” *Click: her nail on the dais.* “If I wake before noon out of habit, you’re to put your arm over me and say ‘no’ in that voice you use on sect elders. Firmly.”`,
        },
        {
          label: "Spend a fortune on useless things at the market",
          reply: `*She props herself up on one elbow, scandalised and delighted.* “Useless things.” *You list them: a kite, a cricket in a cage, sugar figures on sticks, the ugliest lantern in the Metropolis, and anything a stallholder is ashamed to be selling.* “At full price,” *you add.* *She makes a sound as if you had struck her.* “Full price. On a cricket.” *She lies back down and laughs at the rafters until petals stick in her hair.* “I will hate every coin of it. I will remember every coin of it.” *Quieter:* “He would have liked you. He always said I needed someone who’d overpay.”`,
        },
        {
          label: "Go out as nobodies: no gold, no clerks, no names",
          reply: `*She sits up.* “No gold?” *You hold out your hand for her purse.* *A long, real struggle crosses her face. Then she unhooks it and gives it to you, and then, after a pause, the abacus too.* “You’ll carry three coppers for dumplings, and we walk where nobody knows me.” *She tries the idea aloud.* “Nobody bows. Nobody wants a loan. Nobody watches the heiress.” *Her voice goes small with surprise.* “I don’t think I’ve been nobody since I was nineteen.” *She draws her knees up among the petals.* “It sounds like resting. I wonder if I remember how.”`,
        },
      ],
      close: `*She lets you carry her off the dais, because tomorrow has already begun and she is not in charge of it.* *The rain goes on all night, soft on the tiles, and the garlands in the empty hall drop their blossom one petal at a time.* *For the first time in ten years Zhao Linyu sleeps past dawn. When she wakes, near noon, she reaches for her abacus out of habit, finds your hand instead, and keeps it.*`,
    },
    summer: {
      title: "The Controlling Share",
      pages: [
        `*A summer storm has broken over the Metropolis and passed on, and the roof of the Golden Vault steams in the last of the heat.* *Zhao Linyu kneels on the terrace among her potted lotuses in a chemise of cream lace the rain has soaked through; it clings to her like a second skin, and she has not troubled to change it. Below, the lanterns of the harbour come on one by one.* “I’ve done something embarrassing.” *She holds up a sheet of paper.* “I audited the court calendar. Your evenings, this season. Who had them.” *She turns the paper face down on the wet tiles.* “I made a chart, Sovereign. With columns.”`,
        `“I’m not sulking. I want that entered.” *Click: her nail on the lotus pot.* “I like them. Most of them. Some of them are better company than I am and I resent it professionally.” *She looks out over the harbour instead of at you.* “It’s only that I’ve always paid for the front row. The best box, the private room, the sole agency. Father taught me that. ‘Never take a small share in something you can’t bear to lose, Linyu. Own it, or walk away.’” *The chart lies face down between you, going soft in the wet.* “I’ve never once walked away from you. I don’t know how to be a small share of anything.”`,
        `*She rises and goes down the outer stair into her little courtyard, where a shallow marble pool holds the day’s warmth like a cup of tea, and lowers herself into it.* *When you follow, she has shed the wet chemise on the steps and lies back in the water in a sheer gold gauze wrap fallen open over an apricot lace bralette and high-cut briefs, gold anklets glinting under the surface. She has a peach in one hand. She bites it, frowning.* “The princess has a hundred clerks and a whole city. I have a vault and a chart.” *Juice runs down her wrist.* “Do you know, in ten years, I’ve never once been afraid of being poor again. I’ve been very careful.”`,
        `“I’m afraid of being a line in someone else’s book.” *She says it to the peach.* “One entry among many, in a man’s ledger. Correctly valued, fairly treated, and filed.” *She sets the peach on the pool’s edge and sits up, the gauze clinging, water running from her hair.* “I would rather be cheated outright, Sovereign. At least that’s personal.” *She draws one knee up and rests her chin on it, and for once she looks straight at you without a figure between you.* “So. I want the number. I can bear any number. What I can’t bear is not being told.”`,
      ],
      ask: `“Be honest with me. In your books, what am I? Don’t make it pretty. I can read a figure.”`,
      answers: [
        {
          label: "Not an entry. Not in any book",
          reply: `“Everything is in a book.” *Automatic, crisp.* *You take the peach from the edge of the pool and put it back in her hand. You tell her there is no book: you don’t keep one on her, and you never will, because the day you could price her you’d have stopped looking.* *She turns the peach slowly.* “Unrecorded.” *She tries the word as though it might bite.* “Unaudited. Off the books entirely.” *A long breath.* “That’s either very romantic or extremely irregular.” *She leans back into the water and pulls you down with her.* “Both. I’ll allow both.”`,
        },
        {
          label: "The controlling share, and you know it",
          reply: `*Her eyes narrow, then gleam.* “The controlling share.” *Click, though there is no abacus, only her tongue against her teeth.* “That’s a very specific term, Sovereign. Do you know what it entitles me to?” *She ticks it off on wet fingers.* “A voice in every decision. Access to the books. First refusal on your evenings.” *She swims the one stroke between you and settles in your lap.* “And the right to inspect the asset, thoroughly, whenever I please.” *Her mouth brushes your ear.* “Starting now. I’m very thorough. I’ve been told.”`,
        },
        {
          label: "There are others in my house. Only one of you",
          reply: `*She takes it without flinching; she asked for the figure.* *You go on. Nobody else in that house could take her place, because nobody else is Zhao Linyu: no one else reads you your own ledger, or fines you for calling her priceless, or keeps a chart and then shows it to you.* *She lets the silence sit the way she lets a bid sit, unanswered, until it costs the other side.* “That isn’t exclusivity.” *You agree. It is something better.* “Irreplaceable.” *She weighs the word properly, as she weighs everything.* “Irreplaceable assets don’t need an exclusivity clause.” *She tears the soggy chart in half and lets it float.* “Father would have liked that. He loved a sound argument.”`,
        },
      ],
      close: `*The chart dissolves slowly in the warm pool, its columns running into gold-tinged water.* *She finishes her peach. Then she finishes deciding, and the gauze goes the way of the chemise, and the courtyard lanterns burn down to nothing above the water.* *At dawn there is a wet handprint on the marble rim, and Zhao Linyu, asleep in your robe on the warm stones, is smiling like a woman who has just won at auction.*`,
    },
    autumn: {
      title: "What the Year Was Worth",
      pages: [
        `*It is the night of the autumn moon, when every house in the Metropolis closes its books, and the ginkgo in the Vault’s courtyard has turned the colour of new gold coin.* *Zhao Linyu stands at the rail of her balcony in a robe of bronze velvet that has slid off both her shoulders, a bodysuit of black lace beneath, her abacus forgotten on the rail beside a cooling cup of tea. Ginkgo leaves blow across the boards about her bare feet.* “The ledgers are done,” *she says.* “Every account in the Vault, balanced by sunset. The clerks wept.” *Click.* “All but one.”`,
        `*She does not say which. She turns the teacup on the rail instead.* “When I was ten, Father let me close the year’s books with him. On this night, under this moon. A moon cake for every column I balanced.” *A faint smile.* “I balanced eleven. I was sick on the stairs.” *The wind lifts the robe’s hem and she lets it.* “He said autumn shows you what a year was worth. Not what you hoped. Not what you told the clients. What it was worth.” *Her thumb finds the abacus by touch, and stops.* “He closed his last autumn and found it was worth nothing. Everything he’d sold cheap had gone on to make some lucky boy rich. He couldn’t bear the total.”`,
        `*She takes your hand and leads you inside, to the chaise beneath the lattice where the year’s ledgers stand in stacks, and among them one small black book you know: the Ledger of Impossible Luck.* *Somewhere between the balcony and the chaise the bronze robe has stayed behind. She reclines in a corset of amber lace laced with gold, briefs and a garter belt to match, sheer dark stockings on her legs, moonlight lying across her in bars.* *She opens the black book to its last pages, and turns it towards you.* “Every windfall in the Metropolis that shouldn’t have happened,” *she says.* “I added a column this year. Everything that happened to me that I didn’t pay for.” *The column is very long. Every entry is in your name.*`,
        `“It doesn’t balance.” *She says it with a kind of horror.* “I’ve been through it five times. There’s nothing on the other side. I’ve given you a branch house and some caravans and, frankly, a great deal of my time, and none of it comes close.” *She closes the book on her finger.* “I can’t close a year that doesn’t balance, Sovereign. I’ve never done it. Father couldn’t bear a bad total, and I find I can’t bear a good one.” *Click: the bead under her thumb.* “So you’ll have to tell me what it was worth. I can price everything else in this room.”`,
      ],
      ask: `“Father said autumn shows what a year was worth. Tell me what ours was worth. Not in stones. I can do stones.”`,
      answers: [
        {
          label: "List the small things she never wrote down",
          reply: `*You do not give her a figure. You give her an inventory.* *The first time she laughed without checking who was listening. The night she fell asleep on your shoulder over the harbour tariffs. The way she says “noted” when she means “thank you”. The bead she clicks before every answer, except when she answers you.* *She listens with her eyes shut, as though taking dictation.* “Those aren’t assets,” *she whispers.* “They can’t be sold.” *You agree.* *She opens her eyes, wet.* “Then that’s what it was worth. Everything I can’t sell.” *She writes nothing down.*`,
        },
        {
          label: "Not enough yet. I mean to double it",
          reply: `*She blinks.* “Not enough.” *You tell her a year with her is a poor investment unless it compounds: next autumn you intend her column to be twice the length, and she is welcome to try to keep up.* *Her mouth twitches.* “You’re raising the rate.” *Click.* “On me. In my own counting room.” *She sets the black book aside, very deliberately, and reaches for the gold laces of her bodice.* “Then I’d better start paying down the balance tonight. With interest.” *She tugs one lace free.* “Itemised. Aloud.”`,
        },
        {
          label: "Leave it open. Some books should never close",
          reply: `*She stares at you as though you had suggested burning the Vault.* “Never close.” *You tell her some things are worth more mended than new, and some ledgers are worth more open than balanced.* *Her hand goes still on the black book.* “An open account.” *She says it slowly.* “No final total. Nothing to read out at the end.” *The abacus stays where she left it, moonlight across the stockings.* “That’s how he should have kept his. Not as a debt. As a running thing.” *She takes the brush and, instead of a total, draws one thin gold line, and leaves the rest of the page blank.*`,
        },
      ],
      close: `*The moon climbs past the lattice. The black book slides off the chaise and lies open on the floor, and nobody picks it up.* *The year’s last lamp burns down to its dish, and the ginkgo goes on dropping gold into the courtyard all night long.* *At dawn you find her already awake, curled against you with her stockinged feet tucked under your leg, quite happily not counting anything.*`,
    },
  },
};
