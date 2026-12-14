import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  sutang: [
    {
      id: "sutang_soggy_cake",
      minAffection: 0,
      look: "travel",
      title: "The First Thing Stolen",
      text: "Below the trail, a village child pinches a peach from a carter's barrow and bolts. Su Tang whistles, impressed. “Clean hands. Bad exit.” The first thing she ever stole, she says, was one osmanthus cake off an inner disciple's plate, at seven. She panicked, hid it in a teapot, and it went to mush in the dregs. “Ate it anyway, with a spoon. Between you and me, I've stolen far better since. Nothing's tasted half as good.”",
      choices: [
        { label: "Pay the carter for the peach, and for her cake", tone: "right", r: 2, qi: 18, trust: 4, msg: "The carter took the coins in utter confusion, and Su Tang laughed so hard she had to sit on a milestone." },
        { label: "Wager she couldn't lift one from that barrow now", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She came back with two peaches and the carter's purse, then made you go down and return the purse." },
        { label: "Ask her to bake the teapot cake properly one day", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She worked out the recipe aloud for a whole li and declared that mush was, in fact, a texture." },
      ],
    },
    {
      id: "sutang_lantern_ribbon",
      minAffection: 0,
      title: "Red as a Scandal",
      text: "A lightning-split pine by a ruined shrine is hung with faded prayer ribbons, and Su Tang adds one of hers, a violent shade of green. When she was eight, she says, the drunk disciples at the tea house called her ‘the grey mouse’, so the old cook, Uncle Fu, cut her a strip from a burst festival lantern to tie up her hair. “Red as a scandal. I've worn something loud every day since. Nobody calls a girl in a ribbon like that grey.”",
      choices: [
        { label: "Tie a ribbon of your own beside hers", tone: "right", r: 2, qi: 20, trust: 4, msg: "She chose the colour for you, a dreadful orange, and looked back at the pine twice on the way down." },
        { label: "Take the green one back and tie it in her hair", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She went pink to the ears and told every pine on the ridge that it had been a fair trade." },
        { label: "Ask whether Uncle Fu still cooks", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "He did, she thought, so she wrote him a letter on the shrine step and charged you nothing to read it." },
      ],
    },
    {
      id: "sutang_thirty_three_coppers",
      minAffection: 35,
      title: "Thirty-Three Coppers",
      text: "Rain drives you both under an overhang, and Su Tang wrings out her sleeves in silence, which is rare. At fourteen, she says, she ran away with thirty-three coppers. She got as far as the river ferry, where the ferryman asked her name for his book. “I said ‘Tang’. He waited for the rest. There wasn't any.” She walked back in the dark. Lin Yue was on the tea-house step with a lantern. “She didn't ask. She just said the kettle was on.”",
      choices: [
        { label: "Tell her the kettle will always be on here", tone: "right", r: 3, qi: 22, trust: 5, msg: "She said nothing at all, which from Su Tang was a speech, and leaned on your shoulder until the rain stopped." },
        { label: "Tell her no ferry will ever take her from you now", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“Possessive,” she said, delighted, and wrote it in her ledger under a heading she would not show you." },
        { label: "Ask what became of the thirty-three coppers", tone: "neutral", qi: 18, affection: 3, trust: 2, stones: 15, msg: "Six were still sewn into her hem; she paid you one for listening and would not take it back." },
      ],
    },
    {
      id: "sutang_names_in_snow",
      minAffection: 60,
      look: "winter",
      title: "Names in the Snow",
      text: "Snow on the high ledge. Su Tang writes names in it with a stick: Lin Yue, Han Feng, the laundry girl, the gate guard, everyone's. “I remember everything anybody ever says in front of me. Every word. It's my whole trade.” She scuffs the names out with her boot. “Just once I'd like to be the one somebody remembers. Not the tea. Me.” She doesn't look up. “Silly. Forget I said it. No. Don't.”",
      choices: [
        { label: "Tell her three small things you have noticed about her", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "You named her first ribbon, her counting hum and the old burn on her thumb, and she cried, briefly and furiously." },
        { label: "Write her name in the snow, larger than all the rest", tone: "demon", d: 2, qi: 20, affection: 6, msg: "She stood over it until fresh snow began to fill it in, then made you write it again, larger." },
        { label: "Ask her to quiz you on everything she's told you", tone: "neutral", qi: 22, affection: 3, trust: 3, msg: "You missed one detail in forty, and she was so pleased she forgave you before you had finished." },
      ],
    },
  ],

  yunxi: [
    {
      id: "yunxi_snoring_in_the_fog",
      minAffection: 0,
      title: "Chosen by Snoring",
      text: "Dawn fog fills the trail to the knees, and it parts around Yun Xi like water round a heron. When she was six, she says, she fell asleep in a fog bank above her father's lotus ponds, and the valley's old guardian, Fairy Lan Shu, found her by following the snoring. “She told my parents the mist had chosen me. I have always suspected it was the snoring that chose her.” She smiles at the fog. “It has followed me ever since.”",
      choices: [
        { label: "Ask her to describe her father's lotus ponds", tone: "right", r: 2, qi: 20, trust: 4, msg: "She named every pond, one by one, and the fog warmed a little as she spoke." },
        { label: "Tell her you would have followed the snoring too", tone: "demon", d: 2, qi: 18, affection: 5, msg: "“Sect Master,” she said, with frost, and then laughed until the fog curled up like a cat." },
        { label: "Walk in her wake and let the mist settle your breath", tone: "neutral", qi: 28, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "For a li you breathed as she breathed, and your meridians felt rinsed clean." },
      ],
    },
    {
      id: "yunxi_jar_of_seeds",
      minAffection: 0,
      look: "summer",
      title: "The Jar That Refilled",
      text: "By a summer stream Yun Xi roasts lotus seeds in their shells on a flat stone, turning each with two fingers. When Little Yue was small, she says, the child could never crack the shells and would weep over them, so every autumn Yun Xi cracked a hundred by lamplight and left them in a jar by the kitchen door. “She still believes the jar refilled itself. I have never had the heart to tell her it was only the Fairy.”",
      choices: [
        { label: "Promise to keep her secret from Little Yue", tone: "right", r: 2, qi: 18, trust: 5, msg: "She pressed a warm seed into your palm, as solemn as a seal on a treaty." },
        { label: "Threaten to tell Lin Yue unless she shells yours too", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She shelled a whole handful for you, with immense dignity and one very cold look." },
        { label: "Crack the next batch beside her and count", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She won by eleven seeds and was far more pleased about it than any saintess ought to be." },
      ],
    },
    {
      id: "yunxi_memorial_stone",
      minAffection: 35,
      look: "winter",
      title: "Names Worn Away",
      text: "A ruined shrine on the snowy ridge keeps a memorial stone, its names half worn away. Yun Xi traces them with a fingertip. In her valley, she says, she can read every such stone, because she knew every name: the ferryman's girl, the potter who sang flat, her own mother. “When my turn comes, they will carve ‘the Fairy’. No one below has said ‘Yun Xi’ in eighty years.” She says it lightly. The air around her is colder than the snow.",
      choices: [
        { label: "Say her name, plainly, the way it should be said", tone: "right", r: 3, qi: 22, trust: 5, msg: "“Yun Xi,” you said, and the frost on the stone melted into small bright beads." },
        { label: "Swear the only stone with her name will be yours", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She told you that was a morbid thing to swear, and held your arm the rest of the way down." },
        { label: "Clear the moss and read the old names aloud", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "rites", amount: 30 }, msg: "She listened to each stranger's name as if they were her own villagers, and thanked you at the end." },
      ],
    },
    {
      id: "yunxi_never_seen_the_sea",
      minAffection: 60,
      look: "travel",
      title: "A Glint Like the Sea",
      text: "At sunset the ridge looks out over a hundred li of hills, and on the very edge of sight something glints like a blade laid flat. Yun Xi asks, very quietly, whether that is the sea. It is only a lake. “Ah.” She keeps looking. “A century in one valley, Sect Master. I have read of tides in forty books and never felt one.” Her hand finds yours. “When the sky is quiet, I should like to stand in it. With you, preferably.”",
      choices: [
        { label: "Promise to take her to the sea when the sky is quiet", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She made you name the season, and wrote it on a lotus leaf to keep." },
        { label: "Tell her you will bring the tide to her if you must", tone: "demon", d: 3, qi: 22, affection: 6, msg: "She laughed, low and startled, and called it the most arrogant promise anyone had ever made her." },
        { label: "Describe the sea for her, wave by wave", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "She closed her eyes and listened until the sun was gone, her mist rising and falling like breath." },
      ],
    },
  ],

  mingyue: [
    {
      id: "mingyue_rudder_in_d",
      minAffection: 0,
      look: "summer",
      title: "The Rudder Creaked in D",
      text: "Cicadas shrill in the summer pines, and Ming Yue tilts her head. “E flat, darling. Every one of them. Very provincial.” She learned her pitch, she says, on the pleasure boat, from the boat itself: the bilge dripped in G, the oars knocked in A, and the rudder creaked in a long, sour D. “I still can't hear a D without feeling seasick.” She plucks one on her pipa to prove it, and pulls a face.",
      choices: [
        { label: "Hum her a D steady enough to cure seasickness", tone: "right", r: 2, qi: 20, trust: 4, msg: "She listened with her eyes shut and declared your D medicinal, if a little flat." },
        { label: "Sing a D in her ear until she laughs", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She swatted you with the pipa case, then asked you to do it again." },
        { label: "Ask her to name the key of the stream below", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "You sat by the water while she named every note in it, and your breathing found its rhythm." },
      ],
    },
    {
      id: "mingyue_brown_pear",
      minAffection: 0,
      look: "festival",
      title: "Paid in Pears",
      text: "Drums rise from a harvest festival in the village below, badly out of time. Ming Yue winces, then softens. The first fee she ever kept, she says, was a pear: at ten, a fisherman's widow passed her one through the boat's window for a lullaby, where Madam Rong couldn't see. “I didn't eat it, darling. I kept it in my sleeve until it went brown. It was the only thing on that boat that was mine.”",
      choices: [
        { label: "Buy her the best pear at the village stall", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "She ate it slowly on the ridge wall and pronounced it nearly as good as one gone brown." },
        { label: "Go down and make the drummers keep time", tone: "demon", d: 2, qi: 22, affection: 4, msg: "The drummers kept perfect time under your eye, terrified, and Ming Yue played along until dusk." },
        { label: "Ask her how the lullaby went", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "She sang it under her breath, and two village children followed you halfway up the trail." },
      ],
    },
    {
      id: "mingyue_one_wrong_chord",
      minAffection: 35,
      title: "One Wrong Chord",
      text: "Wind keens through the arrow slits of a ruined watchtower, and Ming Yue stops to listen, unsmiling. On the boat, at fourteen, she says, a customer struck the littlest girl for spilling his wine. Ming Yue played him one chord, low and wrong, and felt his heart stumble under it. He lived. He never came aboard again. “Everyone thought the drink had given him a fright, darling.” She looks at her fingers. “I've never told anyone I meant it.”",
      choices: [
        { label: "Tell her she was protecting a child", tone: "right", r: 2, qi: 20, trust: 5, msg: "She let out a breath she seemed to have held for thirteen years, and played something gentle on the way down." },
        { label: "Tell her you would have liked to hear that chord", tone: "demon", d: 3, qi: 22, affection: 4, trust: 2, msg: "She studied you a long while, then hummed it very softly, and the watchtower stones trembled." },
        { label: "Ask whether she could play it softer, as a warning", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "rites", amount: 25 }, msg: "She worked out a gentler version on the spot and named it ‘Last Call’, with a wicked little smile." },
      ],
    },
    {
      id: "mingyue_voice_at_eight",
      minAffection: 60,
      title: "The Voice Nobody Bought",
      text: "Night on a high meadow, nobody within ten li. Ming Yue lies in the grass and sings a children's counting rhyme, thin and a little off key, nothing like her court voice. She stops, embarrassed. “That's the voice I had at eight, darling. Before the boat taught me to sing for whoever paid.” She turns her head toward you. “I've been looking for it for years. I think it only comes out when nobody is buying.”",
      choices: [
        { label: "Ask her to sing the rest, just as it was", tone: "right", r: 3, qi: 22, affection: 3, trust: 4, msg: "She sang it to the end, off key and unashamed, and fell asleep with her head on your arm." },
        { label: "Tell her that voice is yours now, and no one else's", tone: "demon", d: 2, qi: 20, affection: 6, msg: "“Greedy,” she murmured, delighted, and sang the next verse against your neck." },
        { label: "Sing the rhyme back to her, wrongly", tone: "neutral", qi: 24, affection: 3, trust: 3, msg: "She corrected every note you missed, laughing harder each time, until the stars had wheeled." },
      ],
    },
  ],

  huaqian: [
    {
      id: "huaqian_goat_bell",
      minAffection: 0,
      look: "travel",
      title: "The Goat's Bell",
      text: "A goat on the ridge path wears a tin bell that clanks with every step. Hua Qian watches it, then moves. The goat walks on in perfect silence; the bell is in her palm, its clapper wrapped in blade-cloth. “Guild rang one,” she says. “Every lesson. Every mistake.” She weighs it. “Six years old. Hated it by seven.” She sets the bell on a rock, very gently, as if it might wake. “Goat's happier.”",
      choices: [
        { label: "Return the bell to the goatherd, muffled", tone: "right", r: 2, qi: 18, trust: 4, msg: "She approved the muffling with a single nod, which from Hua Qian was applause." },
        { label: "Crush the bell flat in your fist for her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She pocketed the flattened tin like a love letter and was smug for an hour." },
        { label: "Ask how many bells she has silenced", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "hunting", amount: 25 }, msg: "“Forty-three.” She showed you how to stop a clapper mid-swing with one finger." },
      ],
    },
    {
      id: "huaqian_indigo_vat",
      minAffection: 0,
      title: "Blue for a Month",
      text: "Below the ridge, a river town hangs its washing out in long coloured rows. Hua Qian points with her chin. “Learned rooftops there. Age eight.” The guild made the children run the lines at night, she says, rope to rope, never touching a roof. Once she slipped into a dyer's vat. “Indigo. Blue for a month.” A pause. “Nobody laughed.” Another pause, longer. “Twice.”",
      choices: [
        { label: "Tell her blue would suit her better than black", tone: "right", r: 2, qi: 16, affection: 4, msg: "She said nothing, and next morning a blue thread was wound into her blade-wrap." },
        { label: "Ask who laughed, and whether they still can", tone: "demon", d: 2, qi: 20, trust: 4, msg: "“Can't,” she said, very satisfied, and walked closer to you for the next li." },
        { label: "Race her along the ridge without touching the path", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "She won by three strides and was not even breathing hard, which she pointed out twice." },
      ],
    },
    {
      id: "huaqian_eat_slowly",
      minAffection: 35,
      title: "Eat Slowly",
      text: "You share flatbread on a stone by a cold stream. Hua Qian finishes hers in four bites, as always, then stops with the crumbs in her palm. “Before the guild. One thing left.” She frowns at the water. “Woman's voice. ‘Eat slowly, little one.’ No face.” She tips the crumbs to the fish. “Mother, maybe. Never ate slowly since.” Her eyes cut to you. “Don't tell Wan'er.”",
      choices: [
        { label: "Break your bread in half and eat slowly with her", tone: "right", r: 2, qi: 20, trust: 5, msg: "She matched you bite for bite, frowning with effort, and it took her a whole stick of incense." },
        { label: "Feed her the next piece yourself, slowly", tone: "demon", d: 2, qi: 18, affection: 6, msg: "She allowed it once, glaring, and then a second time without the glare." },
        { label: "Hand her more bread and say nothing", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "She ate the second piece slower. Not much slower. You both noticed." },
      ],
    },
    {
      id: "huaqian_face_in_the_pool",
      minAffection: 60,
      title: "The Face Under the Mask",
      text: "At a still pool on the heights, Hua Qian kneels and pushes her mask up into her hair. She studies her reflection for a long time. “Mask at ten. Mirrors are for targets.” She touches her own cheek, as if checking a wound. “Don't know this face. Not really.” Then she looks at you, not the water. “Tell me what you see. Short. Honest.” It is the longest she has ever held still in daylight.",
      choices: [
        { label: "Tell her honestly, in six words or fewer", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She mouthed your words back to herself twice, and did not pull the mask down until the trail turned." },
        { label: "Cup her face and tell her it is yours to keep", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She leaned into your palm for one breath, then two, and counted them under her breath." },
        { label: "Hold the mask while she looks as long as she likes", tone: "neutral", qi: 26, affection: 2, trust: 4, msg: "She looked until the pool went gold with evening, then took the mask back with a small, warm nod." },
      ],
    },
  ],

  chilian: [
    {
      id: "chilian_nineteen_cats",
      minAffection: 0,
      look: "winter",
      title: "Nineteen Cats",
      text: "Snow lies thick on the ridge, and wherever Chi Lian steps it sighs into steam; behind her runs a trail of small puddles. As a girl, she says, she was so warm that every cat in the Gorge palace slept on her: nineteen of them, in a heap, all winter. “They only came for the heat, boy. I knew it.” She flicks snow from her sleeve. “I let them anyway. Nineteen cats is a court.”",
      choices: [
        { label: "Tell her the cats knew a good queen when they saw one", tone: "right", r: 2, qi: 18, trust: 4, msg: "“Flatterer,” she said, but the snow melted in a wider circle around her all the way down." },
        { label: "Step into her circle of warmth and stay there", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She let you, and made a great show of complaining that you were colder than any cat." },
        { label: "Ask what became of the nineteenth cat", tone: "neutral", qi: 24, affection: 3, trust: 2, msg: "The nineteenth, she admitted, lived to forty on spirit fish and bit everyone but her." },
      ],
    },
    {
      id: "chilian_the_carp",
      minAffection: 0,
      look: "summer",
      title: "Fish Have No Eyelids",
      text: "A mountain trout hangs in a clear pool below the trail, staring up at you both. Chi Lian stares back. She lost her very first staring contest, she admits, at eleven, to a carp in the palace spring. “I sat on the rim until dawn, boy. Nobody told me fish have no eyelids.” She narrows her eyes at the trout. “I've hated fish ever since. Delicious, but hated.”",
      choices: [
        { label: "Spare the trout and toss it a crumb", tone: "right", r: 2, qi: 16, trust: 4, msg: "She called you soft, then fed it the rest of your bread herself when she thought you weren't looking." },
        { label: "Dare her to outstare the trout now, for a forfeit", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She lost again, swore magnificently, and paid the forfeit, a cup poured by her own hand, with very bad grace." },
        { label: "Catch the trout for supper", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "fishing", amount: 30 }, msg: "You grilled it on a flat stone, and she ate it with great satisfaction and no forgiveness." },
      ],
    },
    {
      id: "chilian_snow_lotus",
      minAffection: 35,
      title: "The Lotus Under Crystal",
      text: "On a frozen ledge grows a single snow lotus, white as bone. Chi Lian stops well short of it. In her palace, she says, a snow lotus stands under crystal, tended by an old gardener who keeps that one room cold. She has owned it for two hundred years and never touched it. “It would wilt in my hand, boy. Everything delicate does.” She says it as if remarking on the weather, and does not step closer.",
      choices: [
        { label: "Pick it and hold it in your cold palm for her to see", tone: "right", r: 2, qi: 20, trust: 5, msg: "She looked at one up close for the first time, and said nothing clever at all." },
        { label: "Put it in her hand and let her see what happens", tone: "demon", d: 2, qi: 22, affection: 4, trust: 2, msg: "It wilted slowly, and she laughed, low and rueful, and kept the limp thing in her sleeve." },
        { label: "Wrap it in a cold talisman and give it to her", tone: "neutral", qi: 18, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "The talisman held, and she carried the lotus all the way down in both hands, like a girl." },
      ],
    },
    {
      id: "chilian_clear_sunrise",
      minAffection: 60,
      title: "A Sunrise Without Steam",
      text: "You climb to the eastern ledge before dawn because she demanded it. The Gorge is always veiled, she says; in three hundred years every sunrise she has seen came through steam, pink and blurred. Then the sun clears the hills, hard and gold, and Chi Lian goes very still. “Oh.” She does not look away from it. “Don't speak, boy. Don't you dare.” Her hand is hot around yours, and tight.",
      choices: [
        { label: "Say nothing, and stay until it has fully risen", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She watched every moment of it, then called it ‘adequate’ in a voice that shook." },
        { label: "Tell her every sunrise from now on is yours to give", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Presumptuous boy,” she said, and kissed your knuckles like a queen sealing a treaty." },
        { label: "Promise to bring her back tomorrow", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "She came three mornings running, and on the third pretended she had only come for the tea." },
      ],
    },
  ],

  zhaolinyu: [
    {
      id: "zhaolinyu_soap_cicada",
      minAffection: 0,
      look: "travel",
      title: "The Soap Cicada",
      text: "A pedlar on the ridge trail sells ‘ancient relics’ off a blanket. Zhao Linyu clicks an abacus bead and prices the lot in one breath: soapstone, soapstone, a genuine pot lid. Her father, she says, taught her to appraise with her eyes shut when she was eight. Her first lot was a jade cicada; she swore it was Old Dynasty. “It was glazed soap. He laughed for a week.” Click. “Noted: I have never guessed since.”",
      choices: [
        { label: "Buy the genuine pot lid at a fair price", tone: "right", r: 2, qi: 18, trust: 4, msg: "The pedlar nearly wept with gratitude, and Linyu told him he had undercharged you by half." },
        { label: "Let her haggle the pedlar down to nothing, for sport", tone: "demon", d: 2, qi: 20, affection: 5, stones: 20, msg: "She left him his blanket and his dignity, barely, and you walked on richer and laughing." },
        { label: "Shut your eyes and appraise the soapstone yourself", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "mining", amount: 25 }, msg: "You named it by weight alone, and she clicked her abacus twice, the highest mark she gives." },
      ],
    },
    {
      id: "zhaolinyu_lotus_pond_invoice",
      minAffection: 0,
      look: "summer",
      title: "Dignity Outstanding",
      text: "A mountain tarn lies thick with water lilies, and Zhao Linyu gives it a wide berth. At twelve, she says, during lessons at the governor's house, Princess Feng Zhi tripped her into his lotus pond. Linyu climbed out and sent the princess an invoice that same afternoon: one silk jacket, one pair of slippers, one afternoon's dignity. “She paid for the silk and the slippers.” Click. “The dignity is still outstanding. With seventeen years' interest.”",
      choices: [
        { label: "Suggest the debt might be forgiven one day", tone: "right", r: 2, qi: 18, trust: 4, msg: "She said she would consider it, in the tone of a woman who would not, and then considered it." },
        { label: "Offer to collect the dignity from Feng Zhi yourself", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Linyu laughed aloud, then drew up the terms of your commission before the next bend." },
        { label: "Work out the compound interest for her", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "scribing", amount: 25 }, msg: "Your figure matched hers to the copper, and she looked at you with real alarm and some delight." },
      ],
    },
    {
      id: "zhaolinyu_first_wage",
      minAffection: 35,
      title: "The First Wage",
      text: "At a wayside shrine, travellers have left coins for luck. Zhao Linyu takes a worn copper from her sleeve, rubs it with her thumb, and does not leave it. Her first wage, she says: one copper from her father, for her first correct appraisal, at nine. She carried it through his funeral and three seasons of rebuilding the Vault. “Never spent it. Never will.” No click this time. “Bad accounting. I know.”",
      choices: [
        { label: "Leave a coin of your own for her father", tone: "right", r: 3, qi: 20, trust: 5, msg: "She watched it settle in the bowl and said, very quietly, “Paid in full,” and nothing else for a while." },
        { label: "Hold the coin for her until she asks for it back", tone: "demon", d: 2, qi: 20, affection: 4, trust: 2, msg: "She let you keep it to the foot of the ridge, longer than she had let anyone, and then asked." },
        { label: "Ask what it would fetch at auction", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "“Less than nothing,” she said, satisfied, and tucked it back into her sleeve like a jewel." },
      ],
    },
    {
      id: "zhaolinyu_lying_in_grass",
      minAffection: 60,
      title: "A Day Off the Books",
      text: "An autumn meadow on the ridge, warm in the last of the sun. Zhao Linyu sits, then, after visible negotiation with herself, lies down in the grass with her abacus face down on her chest. Ten years, she says, since her father's funeral, and not one day without a ledger open. “I'm told people do this. Lie in grass. Do nothing.” She shuts her eyes. “Stay. Don't tell me what it costs.”",
      choices: [
        { label: "Lie down beside her and keep the ledger shut", tone: "right", r: 3, qi: 26, affection: 3, trust: 4, msg: "She fell asleep within the hour, and woke embarrassed, rested and holding your sleeve." },
        { label: "Take the abacus and hide it until sundown", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She hunted for it for exactly three breaths, then gave up and used your shoulder as a pillow." },
        { label: "Count the clouds aloud so she has something to tally", tone: "neutral", qi: 24, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 25 }, msg: "She corrected your count twice, then stopped correcting, then stopped counting, and simply lay there smiling." },
      ],
    },
  ],
};
