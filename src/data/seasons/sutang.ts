import type { SeasonWriting } from "./types";

/** Su Tang’s seasons. */
export const SEASONS_SUTANG: SeasonWriting = {
  id: "sutang",
  turn: {
    winter: `*She arrives stamping snow off her boots, a pot already steaming in both hands.* “First snow, Sect Master, and the whole outer court’s gone soft. The gate guard is writing snow poems, the laundry girls have stolen every brazier, and somebody built a snowman with your frown. Not me. Probably me. Drink this before it goes lukewarm, or I’ll never forgive you.”`,
    spring: `“Between you and me, Sect Master, spring is the best gossip season. Everyone’s in love with someone they shouldn’t be, and they all come to the gate kitchen to sigh about it.” *She sets down a cup, pale green and fragrant.* “First-flush tea, from the terraces. Costs a fortune. Yours is free. Don’t tell anyone, I have a reputation.”`,
    summer: `“Too hot for gossip. That’s a lie, nothing is too hot for gossip.” *She fans you with a tray.* “Cold-steeped tea, a whole night down the well, and I’ve tied a ribbon on the bucket so nobody else drinks it. Yellow. Hideous. You can’t miss it.” *She fans harder.* “There. Now you owe me two cups.”`,
    autumn: `“Osmanthus is out on the lower path. Smell that? That’s every autumn I ever had, Sect Master: kitchens and honey and being shouted at.” *She holds out a small cake wrapped in a leaf.* “First of the year. I baked it, I didn’t steal it, I’m reformed.” *A pause.* “Mostly. Eat it while it’s warm.”`,
  },
  outfits: {
    winter2:
      "A padded apricot jacket with mint-green frog fastenings over a peach wool skirt and a clashing orange knitted scarf, carrying a steaming kettle across a snowy courtyard.",
    spring:
      "A light peach-blossom outing dress with layered pink and cream skirts, mint ribbons in her double buns, a picnic basket on her arm, on the blossoming tea terraces.",
    spring2:
      "A green oiled-paper rain cape and wide bamboo hat over a cream tea-picker’s tunic, sleeves tied up with a puce ribbon, a picking basket on her back in drizzle.",
    summer2:
      "A sleeveless mint-green cotton dress with a peach apron, hem kilted to the knee, barefoot on a cool stone well-side, hauling up a bucket of chilled tea.",
    autumn:
      "An amber and cream hanfu embroidered with osmanthus sprigs, rust and gold ribbons in her buns, a basket of golden blossom on her hip, beneath a flowering osmanthus tree.",
    autumn2:
      "A russet silk dancer’s dress with long water sleeves and a gold-trimmed hem, mid-twirl in a lantern-lit tea pavilion, red maple leaves swirling round her feet.",
  },
  festival: {
    title: "Teacups on the Terraces",
    painting:
      "Night on the misty Azure Mist tea terraces: Su Tang in peach festival silk with ribbons in her buns kneels beside the Sovereign at a stone runnel, setting a candlelit teacup afloat among hundreds glowing down the slopes.",
    pages: [
      `*The grand festival is down in the town, all drums and dragon dancers. Su Tang leads you the other way, up the tea terraces of Azure Mist, past the last lantern, to where the stone runnels that water the bushes come down the hill in steps.* “This is the servants’ festival. After the guests go home.” *She is in her best peach silk and four ribbons, none of which agree with each other.* “At moonrise the head picker opens the sluice at the top, and every tea-girl on the mountain sets a cup on the water with a candle in it.” *She hands you a cup with a chip in the rim and keeps one with a crack.* “Only the broken ones. Good cups belong to the house. Broken ones were ours.”`,
      `*Girls are already gathering along the runnels, giggling, shielding candle stubs from the breeze. Su Tang names every one under her breath as you pass, and what each of them is going to wish for.* “That one, the soldier who never writes. That one, a new mistress. That one, between you and me, the soldier’s brother.” *She points down the hill to a low roof under a drying shed.* “That’s the tea house. They found me on that step.” *Then, quickly, before it can matter:* “Uncle Fu, the old cook, cut my first ribbon from a lantern that burst at this festival. Red as a scandal. I was eight. I’ve worn something loud every day since, so blame him.”`,
      `*The sluice opens with a groan far above. Water comes chuckling down the runnels, and then the cups come with it, hundreds of them, small flames bobbing from terrace to terrace like a slow procession of stars.* *Su Tang brushes a wish inside her cracked cup, hiding it with her hand, and pulls a ribbon from her hair to tie round the rim of yours.* “So it doesn’t get lost. They all look alike on the water.” *She sets hers afloat and watches it go.* “Every year I wished for somebody else. Lin Yue, mostly. The new girls. Once for Uncle Fu’s knee.” *A small, sideways look.* “This year I brought two cups. Don’t make a thing of it.”`,
    ],
    ask: "“Now you, Sect Master. Brush it inside, quick, before the candle drowns. What are you wishing for?”",
    wishes: [
      {
        label: "That Cloudpeak never goes cold or hungry",
        reply: `“A sensible wish. You’re very boring, I adore it.” *She nudges your cup into the current with one finger.* “Between you and me, that one’s already half done. Half the tea-girls on these terraces owe me a favour, and favours turn into sacks of rice at harvest if you ask nicely, and nobody writes it down because nobody notices maids.” *She grins.* “So as long as there’s a kettle on somewhere, Cloudpeak eats. That’s a promise. Ribbons count as payment.”`,
      },
      {
        label: "To see the road ahead more clearly",
        reply: `*She watches your cup slip down to the next terrace, its little flame steady.* “Clear sight. You already see too much, it’s unsettling, you read that list of mine the first day like you’d written it.” *She tucks her hands into her sleeves.* “But fine. You look up at the big things. I’ll keep my ears on the small ones. Nobody watches the girl refilling the cups.” *Short, flat, certain:* “Between the two of us, nothing gets past.”`,
      },
      {
        label: "That Su Tang wishes for herself, for once",
        reply: `*She opens her mouth to argue and nothing comes out, which has never happened on this mountain.* “That’s cheating. You can’t spend your wish on my wish.” *She looks at the second cup in her lap, the one she brought and hasn’t floated.* “…Fine. Fine!” *She brushes something inside it, fast, turned away so you can’t see, and sets it on the water right beside yours.* “Don’t you dare read it. It’s not for sale.” *Her ears are pink to the tips.*`,
      },
    ],
    close: `*Long after the last candle has gone round the bend of the hill, she walks you back up the terraces, swinging the empty basket.* *At the top she presses something into your hands: the chipped cup, fished out of the bottom runnel, still wearing her ribbon.* “Keep it. It’s broken, so it’s ours. That’s the rule.”`,
    keepsake: {
      name: "Su Tang’s Ribbon Teacup",
      desc: "A chipped tea-house cup from the servants’ festival on the Azure Mist terraces, a candle stub in its bottom and one of Su Tang’s loud ribbons knotted round the rim.",
      icon: "A small chipped white teacup with a candle stub inside and a bright puce ribbon tied in a bow round its rim.",
    },
  },
  boudoir: {
    winter: [
      "An apricot lace bralette and high-cut briefs under a quilted jacket lined with rabbit fur, hanging open and shoved to her elbows, kneeling bare-legged by a glowing brazier in a little room hung with ribbons, snow on the sill.",
      "A peach lace dudou patterned with plum blossom, tied in a bow at the small of her back, matching lace briefs and thick cream woollen stockings to the thigh, at a frost-flowered window by lamplight, snow falling beyond.",
    ],
    spring: [
      "A sheer blush-pink gauze robe embroidered with peach blossom, hanging open over a mint-green lace bandeau and ribbon-tied lace briefs, kneeling over a tea tray on a petal-strewn veranda in soft spring rain.",
      "A short white lace shift, rain-soaked and clinging over peach lace briefs, an oiled rain cape slipping from her shoulders, wringing out her braids in a doorway with an armful of wet ribbons and blown petals.",
    ],
    summer: [
      "A mint-green lace halter dudou tied with ribbons at the neck and loose peach lace drawers rolled high, bare legs on a cool bamboo mat under a mosquito net, a cold teacup at her throat.",
      "A peach lace bralette and high-cut briefs, a long peach chiffon sash wound loose about her hips, braids undone, knee-deep in a moonlit mountain stream with fireflies drifting over the water.",
    ],
    autumn: [
      "An amber velvet robe embroidered with osmanthus sprigs, open and slipping off both shoulders over a cream lace balconette, garter belt and sheer stockings, kneeling by a brazier with a basket of ledger pages.",
      "A russet lace corset laced up the front with ribbons and gold lace high-cut briefs, a maple-red shawl round her elbows, dancing barefoot in a moonlit courtyard among swirling red maple leaves.",
    ],
  },
  nights: {
    winter: {
      title: "The Warm Side",
      pages: [
        `*Her room behind the tea station has ribbons on every hook and a brazier glowing in the middle of the floor like a small red sun.* *Su Tang kneels beside it in an apricot lace bralette and high-cut briefs and an old quilted jacket lined with rabbit fur, open down the front, its sleeves shoved to her elbows. She is feeding river stones into the coals with a pair of tongs.* “Don’t look at the jacket. It’s hideous. It’s also the warmest thing I own, and I’m not taking it off for anybody.” *A pause.* “Yet.” *She fishes out a hot stone, wraps it in a cloth and shoves it under the quilts at the foot of the bed.* “Tea-house trick. You’ll thank me at third watch.”`,
        `*She sits back on her heels and holds her hands to the coals, and the chatter stops, the way it does when something is true.* “At the tea house the maids slept round the kitchen hearth in winter. Oldest nearest the fire. Youngest by the door.” *She turns a stone.* “I was youngest for seven years. Then a new girl came, and they put her by the door, and I moved up one place.” *Short. Flat.* “I gave her my blanket. Not because I was kind. Because I knew exactly how cold it was by that door.” *Then, all at once, bright again:* “Anyway! Uncle Fu caught me stealing hot stones out of his oven once. He said, very loudly, ‘Must be rats,’ and walked off. Best man in Azure Mist.”`,
        `*The brazier does its work too well. She fans herself with a tray, declares the room a bathhouse, and vanishes behind the painted screen.* *The jacket flies over the top of it. When she comes out she is wearing a peach lace dudou patterned with plum blossom, its strings tied in a bow at the small of her back, matching lace briefs and a pair of thick cream woollen stockings pulled up to the thigh.* “Don’t laugh. My feet are always cold. It’s a known fact. It’s in the ledger.” *She pads to the window, where the frost has grown ferns across the paper panes, and breathes a clear circle to look out at the snow.* “Look. Every brazier in the outer court is lit. I counted them on the way here.”`,
        `*With one fingertip she draws on the frost: a hearth, then little marks round it, one for each girl in her teahouses.* “Forty-one teahouses, and I’ve made every mistress swear the youngest sleeps nearest the fire. They think it’s a Cloudpeak rule. It’s my rule.” *She adds one more mark, a long way from the hearth, and looks at it.* “Silly. I know.” *Her finger stops on the glass.* “But I’m good at being useful, Sect Master. I’m so good at it. I pour, I listen, I fetch, and every winter some little part of me waits to find out whether there’s a place for me when I’m not doing any of it.” *She doesn’t turn round.*`,
      ],
      ask: "“So tell me honestly. Is there a place by the fire that’s mine here? Or am I just very, very good at pouring?”",
      answers: [
        {
          label: "Tell her the warm side of the bed is hers",
          reply: `“The warm side.” *She turns from the window slowly.* “Of your bed.” *You nod. She looks at you as if you had handed her a whole teahouse.* “Nobody’s ever given me the warm side of anything. Not a hearth, not a bench, not a bed. I always got the draughty end, and I always said I liked it.” *She crosses the room in three quick steps and climbs in over you, hot stones and all, and burrows down.* “Mine. I’m writing it in the ledger.” *Her ribbon stops twirling.* “Also I’m putting my feet on you. That’s the price. They’re freezing.”`,
        },
        {
          label: "Say she can have it, for a fair price",
          reply: `*Her eyes light up like a merchant’s at dawn.* “A price. Oh, now you’re speaking my language.” *She folds her arms over the plum blossoms.* “Three cups a night, and for that I get the place by the fire, the good quilt and the last word.” *You counter with two cups and a kiss. She pretends to agonise.* “Two cups, one kiss, the good quilt and the last word, and the brazier stays lit till dawn. Final offer.” *You accept. She rubs the lonely mark out of the frost with her sleeve.* “Done. Best deal I ever made, and I made it in stockings.”`,
        },
        {
          label: "Tell her to stop pouring tonight and see",
          reply: `“Stop.” *She frowns.* “Stop what?” *Everything, you tell her. Pour nothing tonight, fetch nothing, listen for nothing. See whether you leave.* *She tries. It is agony to watch. She sits on the edge of the bed with her hands under her thighs so they can’t reach for the kettle. She hums. She stops humming. The coals tick.* *You stay.* *After the length of a rumour told properly she lets out a breath.* “You’re still here.” *Short. Flat. Wondering.* “I didn’t do anything, and you’re still here.” *She lies down very carefully, as if the bed might notice and object.*`,
        },
      ],
      close: `*Before the lamp goes out she gets up once more, goes to the window and draws the lonely little mark again, right in the middle of the hearth this time.* *Then the lamp hisses out.* *At dawn the snow is deep and the outer court is shouting for its tea. Su Tang lies on the warm side with her cold feet tucked against you, wide awake and listening, and for once she lets the kettle wait.*`,
    },
    spring: {
      title: "A Found Day",
      pages: [
        `*Spring rain whispers on the veranda roof, and the blossom it shakes loose lies pink and wet on every board.* *Su Tang kneels over a tea tray in a sheer blush-pink gauze robe hanging open over a mint-green lace bandeau and a pair of lace briefs tied at the hips with ribbon.* “First flush. Off the high terraces, the slope that gets the morning sun.” *She pours a thread of pale green into a cup no bigger than a thimble.* “Smell first. Then sip. Then tell me which slope.” *You guess. You are wrong.* “The other slope, which is the worse one, but you’re a Sect Master, so you’re forgiven.” *She sips her own and shuts her eyes.* “Perfect. That’s what spring tastes like.”`,
        `*She turns the little cup round and round in her fingers.* “It’s my day today. Sort of.” *The chatter thins out.* “The tea house kept a ledger. Charcoal, tea, broken ladles. And between the charcoal and a ladle, in the spring I was found, a line: ‘One infant, female, on the step, during the first picking.’” *She says it the way she reads out a price.* “That’s my birthday. A line between charcoal and a ladle.” *Then brightly, too brightly:* “So every first flush I drink one cup by myself and don’t tell anyone. Except you. Now. Which was a mistake, so forget it.” *She stops.* “No. Don’t forget it.”`,
        `*A gust drives the rain sideways and she shrieks and leaps up.* “My ribbons! They’re on the line!” *She drops the gauze robe on the tray, snatches a short white lace shift and an oiled rain cape from a peg, and is gone into the courtyard before you can rise.* *She comes back soaked to the skin, cape dropped in the doorway, laughing, an armful of dripping ribbons clutched to her chest. The white lace shift clings to every line of her, peach lace briefs beneath. Her braids drip down her back and she wrings them out one at a time onto the boards.* “Saved them. Mostly. The yellow one’s dead.” *She holds it up, limp.* “It had a good life. It was hideous.”`,
        `*She hangs the ribbons along the brazier screen to steam, one by one, peach and puce and a green like a startled frog.* *Then she sits down in her wet shift with her knees drawn up and goes quiet.* “A found day’s about whoever put me down. Who she was, why she left, what the note meant. It’s never about me.” *She picks at a thread.* “Everyone else has a birthday. A day that’s just theirs. People make noodles. Somebody remembers.” *She looks up at you, rain still on her lashes.* “I don’t want a found day any more, Sect Master. I want a born day. I just don’t know which one it is.”`,
      ],
      ask: "“Will you give me one? A day that’s mine, not the day somebody set me down on a step.”",
      answers: [
        {
          label: "Today, because today she told someone",
          reply: `“Today.” *She frowns.* “Today’s the found day. That’s the whole problem.” *Not any more, you tell her. Today is the day she said it out loud to someone who will remember it.* *She sits very still in her wet shift.* “The day I told you.” *Slowly, a smile.* “That’s not about her at all. That’s about me.” *She reaches for the pot and pours you the last of the first flush, then stops with the pot in the air.* “You’ll have to remember. Every year. Long noodles and everything.” *For once, no chatter.* “I’ll check.”`,
        },
        {
          label: "Promise her a ribbon for every birthday missed",
          reply: `*She counts on her fingers, and her mouth falls open.* “Twenty. Twenty ribbons.” *Then, faster:* “No. Every day I didn’t have one is a day I could have. That’s seven thousand three hundred ribbons, near enough, and I want them in colours that make Wan’er wince.” *You tell her the treasury will survive it.* *She throws herself at you, wet shift and all, and soaks the front of your robe.* “You can’t take it back. I’m starting a list. Puce first.” *Muffled, into your collar:* “I’ll still need a day, though. For the ribbons to arrive on.”`,
        },
        {
          label: "Tell her to choose it herself",
          reply: `“Choose it.” *She looks at you sideways.* “That’s the name thing again.” *You nod. A name is something you choose. So is a day.* *She thinks so hard her nose wrinkles.* “The day I walked up your mountain with a ladle. The day you read my list and went straight to the gold sash.” *She nods, decided.* “That one. I chose Cloudpeak that day, I just didn’t know it yet.” *She wags a finger at you.* “And you have to remember it without me reminding you. Which you will, because you remember everything, it’s very annoying.”`,
        },
      ],
      close: `*The ribbons steam dry along the screen while the rain goes on, and she tells you every birthday she ever stole a taste of: a cook’s son’s noodles, a mistress’s plum wine, a stranger’s candle.* *The lamp goes out somewhere in the middle of the list.* *At dawn there is a new line in her ledger, in her best hand and underlined twice, between the price of charcoal and nothing at all.*`,
    },
    summer: {
      title: "What They Say",
      pages: [
        `*It is too hot to sleep and too hot to pretend otherwise. Su Tang lies on a cool bamboo mat under the mosquito net in a mint-green lace halter dudou tied with ribbons at her neck and a pair of loose peach lace drawers rolled up as high as they will go.* *She holds a cup of cold-steeped tea against her throat and rolls it slowly along her collarbone.* “At the tea house in summer the maids all slept on the roof. Every one of us, in a row, like drying fish.” *She giggles.* “That’s where I learned everything. People talk on summer nights. They think the stars are the only ones listening.”`,
        `*She sets the cup down on the mat and stares up through the netting.* “I heard one today.” *Short.* “About me.” *She turns her head on the mat to look at you.* “The pickers at the lower terrace. They didn’t know I was behind the wall. ‘The maid who poured her way into the Sect Master’s bed.’” *A long pause.* “Isn’t that funny? I’ve sold a thousand like it. Worse ones, about better people. And I sat behind that wall like I’d been slapped.” *She laughs, not very well.* “Professionally, it was a lovely bit of gossip. Short. Easy to repeat. Three words in the middle doing all the work.”`,
        `*She sits up all at once.* “I’m boiling. I’m going to the stream.” *She doesn’t wait for an answer. She takes your hand and pulls you out of the net, out of the door and down the night path to where the mountain stream runs cold over flat stones under the moon.* *At the bank she unties the halter and steps out of the drawers, down to a peach lace bralette and high-cut briefs, and winds a long peach chiffon sash loose about her hips like a ribbon round a gift. She wades in knee-deep, undoes her braids and lets her hair fall.* “Oh, that’s better.” *Fireflies drift over the water around her.* “That’s so much better.”`,
        `*She stands in the stream with the water rushing round her knees and the sash stirring at her hips, looking down at her reflection breaking and mending.* “The thing is, I don’t mind being talked about. I mind not knowing what to say back.” *She kicks a little water at the moon.* “All my life I was the one who knew. Now I’m in it. I’m the gossip.” *She turns to you, and in the dark her face is half laughing and half not.* “It’s very strange, Sect Master, being the person in the story instead of the person pouring the tea while it’s told.”`,
      ],
      ask: "“So. The maid poured her way into the Sect Master’s bed. You’re in it too. What do I say back?”",
      answers: [
        {
          label: "Tell her she was never a maid to you",
          reply: `*She looks at you the way she looks at a secret nobody else knows yet, water to her knees.* “That’s a lovely thing to say and it’s no use at all.” *But she is smiling.* “I can’t go round the lower terrace saying the Sect Master says I was never the maid. They’ll laugh me off the mountain.” *She wades closer.* “I’ll keep it, though. Not to say back. Just to know, when I’m behind the wall and they’re at it again.” *She rests her wet forehead against your chest.* “Knowing’s always been better than saying. I should’ve remembered that.”`,
        },
        {
          label: "Correct them: you did the chasing",
          reply: `*She gasps with pure delight.* “Oh. Oh, that’s wicked.” *She is already working it out, counting on her fingers.* “The Sect Master chased the tea-girl. Three months. Flowers. He sulked when she didn’t pour for him first. He learned to whistle for her and failed.” *She claps her hands, splashing.* “That’s better gossip. That’s much better. Nobody repeats the dull version once the good one’s out.” *She grins up at you.* “Forty-one teahouses by the next market day. You’re going to be so embarrassed. You’ll have earned it.”`,
        },
        {
          label: "Say nothing; gossip starves when unfed",
          reply: `“Nothing.” *She considers it the way she considers a price.* “You’re right. You’re annoyingly right. A rumour nobody answers dies in a week. A rumour somebody answers lives for a year.” *She sighs, and the sash slips, and she hitches it up without embarrassment.* “I taught that to half my girls. I just forgot it the moment it was me.” *Then her eyes narrow.* “I’ll still know who said it, though. Both pickers. And the one who laughed.” *Sweetly:* “I won’t do anything. I’ll just know. Forever.”`,
        },
      ],
      close: `*She wades out of the stream at last, wrings out her hair, and walks back up the path beside you with the wet sash clinging and the fireflies following like a little escort.* *Under the mosquito net the bamboo mat is cool, and she is not.* *At dawn the lower-terrace pickers find a pot of cold tea left on their wall, with a yellow ribbon round it, and no note at all.*`,
    },
    autumn: {
      title: "The Autumn Burning",
      pages: [
        `*Osmanthus is blooming outside her window, and the whole room smells of honey.* *Su Tang kneels by the brazier in an amber velvet robe embroidered with osmanthus sprigs, open and slipping off both shoulders over a cream lace balconette, a garter belt and sheer stockings. Beside her sits a basket heaped with ledger pages in her small, quick hand.* “Every autumn,” *she says, without looking up,* “I burn the year.” *She lifts a page, reads it once, and feeds it to the coals.* “Not all of it. Just the things that would hurt somebody who didn’t do anything. A clerk’s bastard. A disciple’s debts. A laundry girl who cried in a cupboard.” *The page curls black.* “Nobody’s ever seen me do this. Not even Lin Yue.”`,
        `*She burns another, and another, steadily, like a woman shelling peas.* “When I was sixteen I sold a whisper about an outer disciple and a girl from the lower terraces. Good price. I bought a ribbon.” *The chatter has stopped entirely.* “They sent the girl away. Not him. Her. I watched her walk down the terrace road with a bundle, and nobody walked with her.” *There is no bounce in it at all.* “I was the one who knew. So it was me who did it.” *She drops the next page in.* “Since then, every autumn. I keep what’s useful. I burn what would only be cruel. I still remember every word, I can’t help that, but at least nobody can buy it.”`,
        `*When the basket is empty she sits back and lets out a breath, and then, as if a bell has rung that only she can hear, she brightens.* “Done! That’s done. Now the good part.” *She slips behind the screen and comes out in a russet lace corset laced up the front with ribbons and gold lace high-cut briefs, a maple-red shawl round her elbows that flares with every step she takes.* “The autumn-silk dance. They made me learn it for the tea guests. I was very good. They threw coins.” *She takes your hand and pulls you out into the moonlit courtyard, where the maples have dropped red leaves all over the flagstones, and begins to dance barefoot, slowly, for nobody who is paying.*`,
        `*She turns and turns, the red shawl flaring, leaves lifting round her ankles.* *On the last turn she stops in front of you, breathless, and pulls one folded page from inside her corset.* “I couldn’t burn this one.” *She doesn’t unfold it.* “It’s you. The things you do when you think no one’s looking.” *She recites it without reading; she never needs to read.* “Stops on the stair when Ming Yue plays a certain old tune. Doesn’t sleep before the fourth watch. Says names in his sleep that nobody on this mountain has ever had.” *She holds the page against her chest.* “It wouldn’t hurt anybody. So I can’t burn it. And I’d never sell it. So I don’t know what it is.”`,
      ],
      ask: "“So you tell me, Sect Master. What do I do with the page about you?”",
      answers: [
        {
          label: "Tell her to keep it, and keep watching",
          reply: `“Keep it.” *She blinks.* “You don’t mind?” *You tell her she is the one person on the mountain who sees you when you aren’t looking, and you would rather she kept seeing.* *She unfolds the page, smooths it on her knee and reads it over as if for the first time.* “Then I’ll add to it. Every autumn. One more line.” *She tucks it back inside the bodice, over her heart, with great care.* “And when it’s long enough, Sect Master, I’ll read it to you, all of it, and you’ll find out how well you’re known.” *A small, fierce smile.* “Nobody else gets to.”`,
        },
        {
          label: "Burn it together, and tell her one name",
          reply: `*She hesitates, then holds the page out over the brazier with you, and you let it go together.* *As it curls, you tell her one of the names: a disciple, long ago, who burned the rice every morning and swore it was the fire’s fault.* *Su Tang says nothing for a gossip’s idea of forever.* “Long ago.” *Very gently:* “How long?” *You don’t answer. She doesn’t press.* “All right.” *She puts her arms round your waist.* “I’ll remember her for you. The rice girl. I remember everything, so she’s safe with me.”`,
        },
        {
          label: "Burn it; some things are mine to tell",
          reply: `*She looks at the page, then at you, and nods slowly.* “Yours to tell. When you like. If you like.” *She kneels and feeds it to the coals herself, and watches until it is ash.* “There. Gone.” *She brushes off her hands, then taps her temple.* “Not gone from here, mind. I can’t help that.” *She stands and leans against you.* “But nobody will ever read it, and I’ll never say it, not to anyone. Not even to you, unless you ask.” *A pause.* “It’s the first secret I’ve ever kept for free.”`,
        },
      ],
      close: `*She makes you dance the last turn with her, badly, in the leaves, and laughs so hard she has to sit on the courtyard step.* *Later the brazier burns down to a red eye and the osmanthus breathes through the window.* *At dawn there is a plate of honeyed osmanthus cakes by the bed, still warm, and a note in her quick hand: ‘Baked. Not stolen. Burned the year. Kept you.’*`,
    },
  },
};
