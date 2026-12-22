import type { RoadMilestone } from "./types";

export const TOGETHER: Record<string, RoadMilestone[]> = {
  linyue: [
    {
      li: 100,
      title: "Pulse at the Cairn",
      text: "By now Lin Yue runs the walk like a sickroom. She carries the water gourd, though it is nearly as big as her head, and at every third bend she holds it out until you drink. At the leaning cairn halfway up the ridge she sits you down, takes your wrist and counts under her breath, ten beats to a line of the old pickers' song. Then she writes in a little book stitched from spare bandage cloth. You have seen the entries: the weather, the wind, “pulse steady, Senior Brother walked well.” “I used to keep one for Brother,” she admits, not looking up. “Every fever, every cut... so I would know if he was getting worse.” She closes the book. “Yours is the first one that's only good news. I didn't know a record could be like that.”",
      choices: [
        { label: "Take her pulse in turn", tone: "right", r: 2, qi: 30, trust: 5, affection: 3, msg: "Her pulse ran far too fast for a resting healer, and she snatched her wrist back to write ‘inconclusive’ in the book." },
        { label: "“Count for me alone”", tone: "demon", d: 1, qi: 32, affection: 6, msg: "Pink to the ears, she hugged the little book to her chest, then wrote your words in it anyway." },
        { label: "Offer to carry the gourd", tone: "neutral", qi: 28, trust: 4, skillXp: { skill: "vitality", amount: 40 }, msg: "Flatly refused, until she ruled you might carry it downhill only, which was medically sound." },
      ],
    },
    {
      li: 300,
      title: "The Place We Weren't Going",
      text: "There is a hollow below the eastern ridge where a spring comes up under a split camphor tree, and somewhere along the way the two of you stopped walking past it. Lin Yue has tied a strip of bandage to the lowest branch. She calls it “the place we weren't going”, because the first time you found it you were lost. “All my life I only ever walked somewhere for a reason,” she says, dipping her fingers in the spring. “To the market for herbs. Away from Brother's rivals. Up your stair, running.” She watches the ripples go out. “Here I don't have to be useful. I just sit, and you just sit, and nobody is bleeding.” Her voice drops to almost nothing. “Can it stay ours? Even when I'm braver. Even when you're very busy.”",
      choices: [
        { label: "Promise the hollow stays ours", tone: "right", r: 2, qi: 34, trust: 6, msg: "She tied a second strip of bandage beside the first, one for each half of the promise, and knotted yours twice." },
        { label: "“No one else comes here”", tone: "demon", d: 2, qi: 36, affection: 7, msg: "Smiling down at the spring, she did not argue with a word of it, and her fingers found your sleeve." },
        { label: "Suggest it for fever tea", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "foraging", amount: 40 }, msg: "“Now you’ve made it useful,” she scolded, and filled the gourd to the brim anyway." },
      ],
    },
    {
      li: 1000,
      title: "A Book of Good News",
      text: "A thousand li. Lin Yue counted them all, of course. On the high ledge where the road turns home she sits beside you and turns the pages of her bandage-cloth book: rain, wind, the day the gourd froze, the day you carried her across the flooded ford and she pretended to be cross about it. Every page has your pulse on it, and between the pages, pressed flat, a flower from every stop. “It's full,” she says. “I tried to stitch more pages in and then I thought... no. This one is finished. It should be finished.” She puts it in your hands and folds your fingers over it. “Keep it, {name}. When you're far away and you think nobody was counting... I was. Every step.” Her ears are scarlet. She does not take the name back.",
      choices: [
        { label: "Keep it for the hard roads", tone: "right", r: 2, qi: 44, trust: 7, msg: "She nodded as firmly as if she were writing a prescription, and walked the rest of the way at your side." },
        { label: "Claim the next book too", tone: "demon", d: 2, qi: 46, affection: 8, msg: "Scarlet to the collar, she said yes before you had finished, and went hunting for fresh bandage cloth that very night." },
        { label: "Find the flower from the ford", tone: "neutral", qi: 40, affection: 5, trust: 4, skillXp: { skill: "foraging", amount: 50 }, msg: "She turned straight to a squashed river iris, then named every flower in the book from memory before dusk." },
      ],
      keepsake: {
        name: "The Bandage-Cloth Book",
        desc: "Lin Yue's little book of the road, stitched from spare bandage cloth: your pulse at every cairn for a thousand li, a pressed flower on each page. The first record she ever kept that held only good news.",
      },
    },
  ],

  waner: [
    {
      li: 100,
      title: "The Line of the Day",
      text: "Somewhere in the first hundred li the walk grew rules, and Wan'er wrote all of them. She walks on your left, always, close enough that her sleeve keeps finding yours. She hums the opening bars of a court opera at the gate. And at the old stone arch where the ridge path turns home, you each must give the line of the day: the best thing anyone said on the road, be it woodcutter, monk or, if need be, goat. “Mine,” she purrs today, fanning herself, “is that pilgrim's wife: ‘He will be sorry by supper.’ Exquisite. Not a wasted word~” She waits, fan stilled, and she is not pretending to wait. “Well, my saint? Yours. And don't you dare give me something sweet you said yourself. I'll know.”",
      choices: [
        { label: "Give her a line of hers", tone: "right", r: 1, qi: 30, affection: 6, msg: "Wan’er went silent for a whole bend of the path, which from her is a standing ovation." },
        { label: "“Only you walk on my left”", tone: "demon", d: 2, qi: 34, affection: 5, trust: 3, msg: "A low, pleased laugh; she slid her arm through yours, and nobody walked on your left again." },
        { label: "Quote the goat, deadpan", tone: "neutral", qi: 28, trust: 5, stones: 30, msg: "She crowned the goat best player of the season and tossed you a purse for sheer nerve." },
      ],
    },
    {
      li: 300,
      title: "The Royal Box",
      text: "The ruined pavilion on the western ridge has lost half its roof and all its railings, and Wan'er has decided it is the best seat in the Nine Provinces. She calls it the Royal Box. From here Cloudpeak lies below like a stage: the halls lit, disciples crossing like extras, smoke from the kitchens. “I sat here the day before I climbed your wall,” she says, tucking her feet under her. “I'd given you three days before you bored me. I had my exit planned, my saint. Costume and all~” She turns her fan over, closed. “I stopped counting somewhere in the second month. I have never once stopped counting before.” The fan taps your knee. “Don't make that face. I'm only telling you because nobody can hear us up here.”",
      choices: [
        { label: "Thank her for staying", tone: "right", r: 1, qi: 36, trust: 6, msg: "“Sentimental,” she sighed, and rested her head on your shoulder until the lamps below went out." },
        { label: "“I’d have followed you out”", tone: "demon", d: 2, qi: 38, affection: 7, msg: "Her smile turned slow and dangerous, and she kept hold of your sleeve all the way down." },
        { label: "Ask who the real lead is", tone: "neutral", qi: 32, affection: 3, trust: 4, stones: 40, msg: "Her fan picked out a quiet gate guard, and by the next walk you had to admit she was right." },
      ],
    },
    {
      li: 1000,
      title: "Her Front-Row Seat",
      text: "A thousand li, and Wan'er insists on marking it properly: she sits you in the one good corner of the Royal Box and stands before you like a player taking her bow. Then she drops the act, which is rarer than any jewel she owns. “When the troupe came to Father's house, I wasn't allowed in the hall. Daughters like me watched from the kitchen roof.” From her sleeve she draws a small ivory tally, yellowed, cut with a single character: first row. “I stole this from their trunk. I meant to sit in that seat one day and make them all look at me.” She sets it in your palm and closes your hand around it. “I never used it. You've given me the front row for a thousand li, {name}. Now you have mine.”",
      choices: [
        { label: "Promise her no more roofs", tone: "right", r: 2, qi: 44, trust: 7, msg: "A little unsteadily, she claimed the kitchen roof had always had the better wine." },
        { label: "Put her centre stage, always", tone: "demon", d: 2, qi: 46, affection: 8, msg: "Her fan snapped open over a smile you were not meant to see, and she took your arm like a queen." },
        { label: "Ask if the troupe still plays", tone: "neutral", qi: 40, affection: 4, trust: 4, stones: 50, msg: "For years, she confessed, she had followed their posters across the provinces, and then she swore you to silence." },
      ],
      keepsake: {
        name: "The Ivory Tally",
        desc: "A yellowed ivory theatre tally cut with the character for ‘first row’, stolen by Wan'er at seven from a travelling troupe's trunk. She never once used it; she has given you her front row instead.",
      },
    },
  ],

  qingxue: [
    {
      li: 100,
      title: "Half a Step Behind",
      text: "Su Qingxue walks the road the way she drills sword forms, in numbered points. Point one: she walks half a step behind you on your sword side, a guard's place, watching the trees. Point two: at the lookout stone she pours snow-petal jasmine tea from a flask into two plain cups, cooled with a breath of frost to exactly the warmth she likes. Point three: she does not speak until the cups are empty. Today, setting down her cup, she frowns at the path you have walked. “Sect Master {surname}. I have made an error.” She points at your footprints in the frost, and hers beside them, not behind. “For the last forty li I have not been guarding you. I have been walking with you.” Her ears go scarlet. “I do not know when it began. I will not correct it.”",
      choices: [
        { label: "Let her walk where she likes", tone: "right", r: 2, qi: 30, trust: 6, msg: "One grave nod, and she walked home at your shoulder without another word." },
        { label: "“Your place is beside me”", tone: "demon", d: 1, qi: 32, affection: 6, msg: "No answer came, but her sleeve brushed yours on purpose at every turn of the path." },
        { label: "Point out your open back", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "might", amount: 40 }, msg: "She judged it a serious flaw and drilled you in guarding your own back for the rest of the walk." },
      ],
    },
    {
      li: 300,
      title: "Point Four",
      text: "Below the north ridge there is a flat stone by a stream where the snow never settles, and Su Qingxue has named it, with great seriousness, Point Four. She sits there now with her sword across her knees. “You have asked why I number everything. I will tell you here, and only here.” She watches the water. “Under the well-lid, my mother said: count, and I will come back before you reach a hundred. I counted to a hundred. I began again.” Her voice does not change. “The elders lifted the lid at four thousand and twelve. I have never been able to stop counting since. As long as I am counting, someone is coming.” She looks at you. “Point four is this. On this road, with you, I forget to count.”",
      choices: [
        { label: "Sit with her in silence", tone: "right", r: 2, qi: 36, trust: 7, msg: "You sat until the light went gold, and she did not number a single thing all the way home." },
        { label: "“I’m the one who comes now”", tone: "demon", d: 2, qi: 38, affection: 7, msg: "Her hand closed hard on your sleeve and stayed there until the stream was far behind." },
        { label: "Ask if Point Five exists", tone: "neutral", qi: 32, affection: 4, trust: 3, stones: 40, msg: "It had been assigned, she informed you coldly, and with burning ears she refused to say what it was." },
      ],
    },
    {
      li: 1000,
      title: "A Cord No One Burns",
      text: "At the thousandth li Su Qingxue stops you at Point Four, and for once she has prepared nothing. You can tell, because she begins with “Point one” and then says nothing for a long time. At last she kneels by the stream, plucks three blades of grass and plaits them, her fingers quick and certain. Frost creeps along the cord as she works, until it gleams like glass. “My mother tied one of these on my wrist. For luck. The elders burned it.” She takes your wrist and ties the cord there, tightening the knot twice to be sure. “I have walked a thousand li beside you, {name}, and not once been rescued without asking.” Her thumb stays on your pulse. “This one no one burns. Point two: you will not take it off.”",
      choices: [
        { label: "Swear it stays on", tone: "right", r: 2, qi: 44, trust: 8, msg: "She accepted it like a vow in the sword hall, her eyes brighter than the frost." },
        { label: "Tie one on her wrist", tone: "demon", d: 2, qi: 46, affection: 8, msg: "She held out her wrist without a word and watched you tie it, scarlet to the ears, then tested the knot twice." },
        { label: "Ask what point three was", tone: "neutral", qi: 40, affection: 5, trust: 4, skillXp: { skill: "meditation", amount: 50 }, msg: "Classified, she said, and then told you anyway on the last bend before the gate." },
      ],
      keepsake: {
        name: "A Frost-Kept Cord",
        desc: "Three blades of ridge grass plaited into a wrist cord the way Su Qingxue's mother once plaited hers, sealed in a skin of her own frost so it will never wither. For luck, she says. No brazier will have it.",
      },
    },
  ],

  shenlian: [
    {
      li: 100,
      title: "A Tonic Every Rest",
      text: "Shen Lian has turned the walk into a course of treatment. She carries a furnace no bigger than a fist on a chain at her hip, and at every rest she brews you something: pine-needle tonic, a broth of mountain roots, once a tea so foul the birds left the tree. Then two warm fingers slide under your collar to take your pulse, far longer than any diagnosis needs. “Medically interesting,” she pronounces, as she always does. Today she banks the little furnace and looks at it rather than you. “Twenty years in the border villages, child, I brewed for whoever was dying. Strangers. A dose, a fee, the next village.” She snaps the lid shut. “I'd forgotten what it's like to brew for one patient who keeps coming back. It's very bad for my reputation.”",
      choices: [
        { label: "Down the foul one, straight-faced", tone: "right", r: 2, qi: 32, trust: 5, affection: 3, msg: "She watched you drain every drop and admitted, grudgingly, that you had excellent meridians." },
        { label: "“Brew for me alone now”", tone: "demon", d: 2, qi: 34, affection: 6, msg: "That low, pleased laugh of hers followed you down the slope, along with ‘greedy little Sovereign’ every few steps." },
        { label: "Ask for the recipe instead", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "alchemy", amount: 45 }, msg: "She inked it on your palm and charged a scolding for every herb you misnamed." },
      ],
    },
    {
      li: 300,
      title: "The Grandmaster's Bench",
      text: "Halfway down the sunward slope there is a shelf of warm stone that catches the afternoon, and Shen Lian dries her herbs on it now as if it were her own terrace. She has named it the Grandmaster's Bench. “It's the very shape of Ling Su's, at the Sanctuary. She sat there to sort roots and insult me.” She lays out angelica in neat rows. “I'll tell you a thing, child, because it's warm and nobody's listening. I was never ashamed of our elixirs. Not for a day.” Her hands stop. “I was ashamed that I let them make me ashamed. Twenty years of flinching whenever a headman's wife said ‘that woman’.” She turns a sprig over. “I've stopped flinching on this road. I'd like to know what you put in the water.”",
      choices: [
        { label: "“Ling Su would be proud”", tone: "right", r: 2, qi: 36, trust: 7, msg: "She looked away sharply, then let you help turn the angelica, which she allows nobody to touch." },
        { label: "Parade her through the village", tone: "demon", d: 2, qi: 38, affection: 6, msg: "Wickedly delighted, she swept through the next village on your arm with her chin high and every curtain twitching." },
        { label: "Ask which row is yours", tone: "neutral", qi: 32, affection: 3, trust: 3, skillXp: { skill: "foraging", amount: 45 }, msg: "She pointed at the bitterest row with relish and taught you to dry it properly, root and leaf." },
      ],
    },
    {
      li: 1000,
      title: "Bought With a Goat",
      text: "On the high ledge at the thousandth li, Shen Lian brews one last tonic and does not hand it over. She sets the little furnace between you, chain and all, still warm. “I bought this the week I sold Propriety. Goat money.” She watches the coals settle. “It went with me through every village, every fever, every child I saved and the ones I didn't. For twenty years it was the only thing that came along on my roads, child.” She pushes it toward you with one finger. “Now it's yours. Keep it banked. Ask me to light it.” The corner of her mouth lifts. “You'll need me to, you know. You've no hand for a furnace at all, little Sovereign. It's the one flaw I've found in you.”",
      choices: [
        { label: "Promise to always ask her", tone: "right", r: 2, qi: 44, trust: 7, msg: "“A perfectly sound arrangement,” she said, eyes wet, and blamed the smoke." },
        { label: "“No other hand lights it”", tone: "demon", d: 2, qi: 46, affection: 8, msg: "Her breath caught; then she laughed like a girl and lit it for you right there on the ledge." },
        { label: "Learn to bank it yourself", tone: "neutral", qi: 40, affection: 4, trust: 4, skillXp: { skill: "alchemy", amount: 55 }, msg: "She taught you, scolding without pause, then quietly unbanked it so you would still need her." },
      ],
      keepsake: {
        name: "The Fist-Sized Furnace",
        desc: "Shen Lian's travelling furnace on its chain, no bigger than a fist, bought in her exile with the price of a goat named Propriety. It brewed for twenty years of strangers, then every tonic of your road.",
      },
    },
  ],

  ruoxi: [
    {
      li: 100,
      title: "The Third Column",
      text: "The road with Bai Ruoxi has three rules, and she set all of them. One: she carries both packs, because weight is training. Two: no talking uphill. Three: at the birch clearing halfway, three exchanges, every walk, whatever the weather. Afterwards she cuts a mark in the white bark with her glaive. Today you look closer. There are three columns. Hers. Yours. And a third, longer than either. “Walks,” she says, before you can ask. She wipes her blade. “Wins and losses tell me how I fight. That one tells me something else.” She glares at the bark as if it has insulted her. “I do not know what yet. Do not ask me. When I know, I will tell you.” She shoulders both packs again. “Downhill. Talking permitted.”",
      choices: [
        { label: "Wait until she knows", tone: "right", r: 2, qi: 30, trust: 6, msg: "One satisfied nod. She talked the whole way downhill, and every word of it was about steel." },
        { label: "Cut a fourth column", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She stared at the new mark a long while, punched your shoulder hard, and smiled." },
        { label: "Steal back one pack", tone: "neutral", qi: 28, trust: 4, skillXp: { skill: "ironbody", amount: 40 }, msg: "She noticed at once, called it a challenge, and made you carry both the rest of the way." },
      ],
    },
    {
      li: 300,
      title: "The Smallest Frostveil",
      text: "In a north-facing gully below the ridge, a drift of old snow lies in the shade all summer, grey on top and blue beneath. Bai Ruoxi found it in the second month of walks and has called it Frostveil ever since. The smallest Frostveil. Hers. She lies down in it now, arms wide, and breathes as if she has come up from deep water. “I tell you one thing here. Only here.” She stares at the strip of sky. “The elders were not born cowards. They were strong once. Then they got old and afraid, and they sold me to please a stranger Heaven liked.” Her fists close in the snow. “I am afraid of that. Becoming them. Not death. That.” She turns her head. “If I start, you tell me. Then you fight me. Promise.”",
      choices: [
        { label: "Lie in the snow beside her", tone: "right", r: 2, qi: 36, trust: 7, msg: "She said nothing more, but her shoulder stayed against yours until the snow had soaked you both." },
        { label: "“No one sells you again”", tone: "demon", d: 2, qi: 38, affection: 7, msg: "Her jaw set, and she gave one fierce nod, a soldier taking a standing order." },
        { label: "Remind her she’d lose", tone: "neutral", qi: 32, affection: 4, trust: 3, skillXp: { skill: "might", amount: 45 }, msg: "She sat up demanding proof, and you sparred in the snow until neither of you could feel your hands." },
      ],
    },
    {
      li: 1000,
      title: "First Thing Given",
      text: "At the birch clearing on the thousandth li, Bai Ruoxi does not draw her glaive. She cuts one last mark in the third column, steps back and looks at it for the length of a held stance. “I said I would tell you when I knew.” Her voice is flat, which is how you know it costs her. “Wins tell me I am strong. Losses tell me where. Walks...” She stops. Starts again. “Walks are the only count I do not want to win. I want it to go on. That is all.” She lifts the cord from her collar: the yellowed boar tusk, her first victory. She puts it over your head and straightens it on your chest with two hard tugs. “First fight I won. First thing I give.” A pause. “Do not make it soft.”",
      choices: [
        { label: "“Let it go on, every li”", tone: "right", r: 2, qi: 44, trust: 8, msg: "She nodded the way she does before a duel, and her hand stayed on the tusk a moment longer." },
        { label: "“It’s my count now”", tone: "demon", d: 2, qi: 46, affection: 8, msg: "She almost smiled, called it a fair challenge, and walked home closer to you than she ever had." },
        { label: "Ask about the lost tooth", tone: "neutral", qi: 40, affection: 5, trust: 4, skillXp: { skill: "hunting", amount: 50 }, msg: "A snort, then a laugh outright: a sound the road had never once heard from her." },
      ],
      keepsake: {
        name: "The Boar Tusk",
        desc: "The yellowed tusk of a spirit boar on a leather cord, from Bai Ruoxi's first real fight at nine in the larch woods. It cost her a tooth. It is the first thing she has ever given.",
      },
    },
  ],

  qingcheng: [
    {
      li: 100,
      title: "Barley Tea, Haggled",
      text: "Halfway along the ridge road an old widow keeps a tea stall under a tattered awning, and Gu Qingcheng has made it a rite. Every walk, two cups of barley tea. Every walk, she haggles the widow down by one copper, briskly, without mercy, as if the Upper Court's treasury hung on it. And every walk, when the widow turns to the kettle, she slips three coppers under the saucer. Today you catch her at it. She does not blush; Gu Qingcheng does not blush. “A habit, Sect Master. If I paid the asking price she would think me a fool, and charge the next traveller double.” She sips. “The haggling keeps her honest. The coins keep her warm.” Her eyes slide to you over the cup. “You will tell no one. Terms are terms.”",
      choices: [
        { label: "Slip coppers under your saucer", tone: "right", r: 2, qi: 30, trust: 6, msg: "She saw, said nothing, and had paid for the next walk’s tea before you could reach your purse." },
        { label: "Bargain to be her secret", tone: "demon", d: 1, qi: 32, affection: 6, msg: "The price she named was so outrageous you both laughed, and she took your arm for the rest of the way." },
        { label: "Haggle the widow, and lose", tone: "neutral", qi: 28, affection: 4, trust: 3, msg: "The widow fleeced you with a toothless smile while Gu Qingcheng took careful notes on her technique." },
      ],
    },
    {
      li: 300,
      title: "The Toll Bridge",
      text: "An old stone bridge spans a dry gorge on the south ridge, mossed and humped like a cat's back, and Gu Qingcheng has named it the Toll Bridge. The toll, she decided long ago, is one true thing per crossing. Today she pays first, halfway across, leaning on the parapet. “The night I left the Citadel, I walked until dawn on a road very like this one. Ledgers sewn into my sleeves. Every step, I expected a hand on my shoulder.” She smooths a sleeve, an old reflex. “I swore that night never to walk beside anyone again. Beside is where they turn you round.” She looks at the road behind you both. “I have walked three hundred li beside you, my lord, and not once looked over my shoulder. Consider the toll paid. With interest.”",
      choices: [
        { label: "Pay your own true toll", tone: "right", r: 2, qi: 36, trust: 7, msg: "She listened without interrupting once, which from a spymaster is the highest courtesy there is." },
        { label: "“Only I turn you round”", tone: "demon", d: 2, qi: 38, affection: 7, msg: "Her breath caught, and she inclined her head like a woman signing a contract she had drafted herself." },
        { label: "Ask her rate of interest", tone: "neutral", qi: 32, affection: 4, trust: 3, stones: 45, msg: "The rate she quoted was so usurious you laughed aloud, and she paid you the difference in spirit stones." },
      ],
    },
    {
      li: 1000,
      title: "Settled, Nothing Owing",
      text: "On the Toll Bridge at the thousandth li, Gu Qingcheng waves away the toll and takes out a slim wolf-hair brush, its handle worn dark at the grip. “Nine years I copied the Patriarch's ciphers with this. Every debt the Tribunal owed Heaven, every life sold by the year.” She wets it at her lips, a scribe's habit, and on a strip of red silk writes in her beautiful court hand: ‘One thousand li. Settled. Nothing owing.’ “The first entry it has ever made that is mine.” She ties the silk round the brush and lays both across your palm. “Keep it, my lord. Not for ledgers. Write something with it that nobody can collect on.” Her fingers linger on yours, precisely as long as she intends. “I have priced everything I ever owned. Not this.”",
      choices: [
        { label: "Write your first line for her", tone: "right", r: 2, qi: 44, trust: 8, msg: "Her rare unguarded smile came and went, and she said she would hold you to it, without interest." },
        { label: "“You’ll never have a price”", tone: "demon", d: 2, qi: 46, affection: 8, msg: "Her composure slipped for one heartbeat, and she held your hand on the bridge until the light was gone." },
        { label: "Check the silk for clauses", tone: "neutral", qi: 40, affection: 5, trust: 4, stones: 55, msg: "There was a clause, she admitted, laughing, and she would not say where." },
      ],
      keepsake: {
        name: "The Copyist's Brush",
        desc: "The slim wolf-hair brush Gu Qingcheng copied the Patriarch's cipher ledgers with for nine years, carried out of the Citadel in her sleeve. Round it, on red silk, the only entry it ever made for her.",
      },
    },
  ],

  sutang: [
    {
      li: 100,
      title: "Three Rumours, One True",
      text: "Walks with Su Tang come with a game, and she invented it on the first day. Every traveller you pass on the ridge, she gives three rumours, fast and bright, and you have to guess the true one. The charcoal-burner with the limp? Gambling debts, a jealous wife, or a fall off his own roof. “Roof,” she says, before you can open your mouth. “Look at the soot on his left knee, Sect Master. Between you and me, the wife's real too.” She has not lost a round in a hundred li. Today, at the shrine where you always turn back, she stops, and the chatter stops with her. “Now you. Three about me.” Her voice is very flat. “One true. Go on. I want to hear what you've noticed.”",
      choices: [
        { label: "Give three true, kind ones", tone: "right", r: 2, qi: 30, trust: 4, affection: 4, msg: "“Cheating,” she declared, and made you repeat all three the whole way back to the gate." },
        { label: "“No one knows you like me”", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She stopped dead, pink to her ribbons, then talked faster than ever all the way home." },
        { label: "Call the ribbons a disguise", tone: "neutral", qi: 28, trust: 5, stones: 30, msg: "A stare, then a grin: easier to remember, she admitted, and much easier to underestimate." },
      ],
    },
    {
      li: 300,
      title: "The Quiet Kettle",
      text: "On the far side of the ridge stands a woodcutters' hut nobody uses, and somewhere in the last two hundred li Su Tang moved into it. There is a kettle now, a chipped cup for each of you, a ribbon on the door in a colour that should be illegal. She calls it the Quiet Kettle, because it is the one place on earth where she stops talking. Mostly. Today she pours, and then says, short and flat: “The first month you had me, Lin Hao's people paid me to tell them about you. Where you slept. What you ate.” She turns her cup. “I took the silver. I sold them lies. Every word. They're still looking for a hot spring you never had.” She finally looks up. “Never told anyone that. I wanted you to know.”",
      choices: [
        { label: "Pour her cup this time", tone: "right", r: 2, qi: 36, trust: 7, msg: "She let you, which she never allows, and called it the worst tea she had ever loved." },
        { label: "Bleed Lin Hao’s men dry", tone: "demon", d: 2, qi: 38, affection: 5, trust: 3, stones: 40, msg: "Grinning like a cat with a fish, she plotted the next lie aloud all the way down the ridge." },
        { label: "Ask what the spring cured", tone: "neutral", qi: 32, affection: 5, skillXp: { skill: "scribing", amount: 45 }, msg: "Gout, heartbreak and bad poetry, she said, and described it so lavishly you both nearly went looking." },
      ],
    },
    {
      li: 1000,
      title: "Su Tang's, Out Loud",
      text: "A thousand li, and Su Tang has counted every one in cups of tea, which by her reckoning makes four hundred and twelve cups and a scandal. At the Quiet Kettle she makes you sit, then unpins something from inside her collar: a strip of faded red silk, frayed at both ends, soft as old paper. “Uncle Fu cut it from a burst festival lantern when I was eight. The first loud thing I ever owned.” She ties it round the hilt of your sword with a maid's quick knot, tugging it neat. “Everyone remembers the ribbons, Sect Master. Nobody remembers the girl.” She keeps her fingers on the knot. “So you have this one. When somebody asks what it is, you say: Su Tang's. My name. Out loud.” She does not look away. “That's the whole price.”",
      choices: [
        { label: "Shout her name to the ridge", tone: "right", r: 2, qi: 44, trust: 7, msg: "“Su Tang!” came back from every valley, and she laughed until she had to sit on the step." },
        { label: "“Only I wear your colours”", tone: "demon", d: 2, qi: 46, affection: 8, msg: "Scarlet, she called you greedy, and checked the knot on your sword twice more before you left." },
        { label: "Ask how scandal counts in cups", tone: "neutral", qi: 40, affection: 5, trust: 4, stones: 50, msg: "She explained the reckoning at great length and billed you for the explanation, which you paid gladly." },
      ],
      keepsake: {
        name: "The Lantern Ribbon",
        desc: "A frayed strip of red silk cut from a burst festival lantern by Uncle Fu, the old tea-house cook, when Su Tang was eight: the first loud thing she ever owned. Its price is saying her name aloud.",
      },
    },
  ],
};
