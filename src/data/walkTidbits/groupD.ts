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
        { label: "Pay the carter for the peach", tone: "right", r: 2, qi: 18, trust: 4, msg: "The carter took two coins in utter bewilderment, one for the peach and one for a cake twenty years gone, and Su Tang had to sit on a milestone to laugh." },
        { label: "“Bet you can’t lift one now”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Back she came with two peaches and the carter’s purse, and then sent you down to return the purse." },
        { label: "“Bake me a teapot cake”", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "For a whole li she argued the recipe with herself, and concluded that mush was, in fact, a texture. A noble one." },
      ],
    },
    {
      id: "sutang_lantern_ribbon",
      minAffection: 0,
      title: "Red as a Scandal",
      text: "A lightning-split pine by a ruined shrine is hung with faded prayer ribbons, and Su Tang adds one of hers, a violent shade of green. When she was eight, she says, the drunk disciples at the tea house called her ‘the grey mouse’, so the old cook, Uncle Fu, cut her a strip from a burst festival lantern to tie up her hair. “Red as a scandal. I've worn something loud every day since. Nobody calls a girl in a ribbon like that grey.”",
      choices: [
        { label: "Tie your own ribbon beside hers", tone: "right", r: 2, qi: 20, trust: 4, msg: "She chose your colour, a dreadful orange, and looked back at the pine twice on the way down." },
        { label: "Tie her ribbon in her hair", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She went pink to the ears and informed every pine on the ridge that it had been a fair trade." },
        { label: "“Does Uncle Fu still cook?”", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "She thought so, and wrote him a letter on the shrine step, and for once charged you nothing to read it." },
      ],
    },
    {
      id: "sutang_thirty_three_coppers",
      minAffection: 35,
      title: "Thirty-Three Coppers",
      text: "Rain drives you both under an overhang, and Su Tang wrings out her sleeves in silence, which is rare. At fourteen, she says, she ran away with thirty-three coppers. She got as far as the river ferry, where the ferryman asked her name for his book. “I said ‘Tang’. He waited for the rest. There wasn't any.” She walked back in the dark. Lin Yue was on the tea-house step with a lantern. “She didn't ask. She just said the kettle was on.”",
      choices: [
        { label: "“Here the kettle’s always on”", tone: "right", r: 3, qi: 22, trust: 5, msg: "Su Tang said nothing at all, which was unheard of, and leaned on your shoulder until the rain stopped." },
        { label: "“No ferry takes you from me”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“Possessive,” she said, thrilled, and wrote something in her little ledger under a heading she hid with her whole arm." },
        { label: "“And the thirty-three coppers?”", tone: "neutral", qi: 18, affection: 3, trust: 2, stones: 15, msg: "Six were still sewn into her hem. She paid you one for listening and would not take it back." },
      ],
    },
    {
      id: "sutang_names_in_snow",
      minAffection: 60,
      look: "winter",
      title: "Names in the Snow",
      text: "Snow on the high ledge. Su Tang writes names in it with a stick: Lin Yue, Han Feng, the laundry girl, the gate guard, everyone's. “I remember everything anybody ever says in front of me. Every word. It's my whole trade.” She scuffs the names out with her boot. “Just once I'd like to be the one somebody remembers. Not the tea. Me.” She doesn't look up. “Silly. Forget I said it. No. Don't.”",
      choices: [
        { label: "List three things you’ve noticed", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "Her first ribbon, her counting hum, the old burn on her thumb: at the third she cried, briefly and furiously." },
        { label: "Write her name biggest of all", tone: "demon", d: 2, qi: 20, affection: 6, msg: "She stood over it until fresh snow began to fill it, then made you write it again, larger." },
        { label: "“Quiz me on everything you’ve said”", tone: "neutral", qi: 22, affection: 3, trust: 3, msg: "Thirty-nine out of forty. She was so pleased she forgave the fortieth before you had finished getting it wrong." },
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
        { label: "“Tell me about the lotus ponds”", tone: "right", r: 2, qi: 20, trust: 4, msg: "She named every pond, the Moon Pond, the Crooked Pond, Father’s Pond, and the fog around her warmed as she spoke." },
        { label: "“I’d have followed the snoring too”", tone: "demon", d: 2, qi: 18, affection: 5, msg: "“Sect Master.” Pure frost. Then she laughed, and the fog curled round her ankles like a cat." },
        { label: "Breathe with the mist behind her", tone: "neutral", qi: 28, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "For a li you breathed as she breathed, and the mist ran through your meridians like cool water through a stone channel." },
      ],
    },
    {
      id: "yunxi_jar_of_seeds",
      minAffection: 0,
      look: "summer",
      title: "The Jar That Refilled",
      text: "By a summer stream Yun Xi roasts lotus seeds in their shells on a flat stone, turning each with two fingers. When Little Yue was small, she says, the child could never crack the shells and would weep over them, so every autumn Yun Xi cracked a hundred by lamplight and left them in a jar by the kitchen door. “She still believes the jar refilled itself. I have never had the heart to tell her it was only the Fairy.”",
      choices: [
        { label: "“Your secret’s safe from Little Yue”", tone: "right", r: 2, qi: 18, trust: 5, msg: "She pressed a warm roasted seed into your palm, solemn as a seal set on a treaty." },
        { label: "“Shell mine, or Lin Yue hears”", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She shelled you a whole handful with immense dignity and one look cold enough to frost the stream." },
        { label: "Race her shelling the next batch", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She beat you by eleven seeds and was far more pleased about it than any saintess of the Azure Mist ought to be." },
      ],
    },
    {
      id: "yunxi_memorial_stone",
      minAffection: 35,
      look: "winter",
      title: "Names Worn Away",
      text: "A ruined shrine on the snowy ridge keeps a memorial stone, its names half worn away. Yun Xi traces them with a fingertip. In her valley, she says, she can read every such stone, because she knew every name: the ferryman's girl, the potter who sang flat, her own mother. “When my turn comes, they will carve ‘the Fairy’. No one below has said ‘Yun Xi’ in eighty years.” She says it lightly. The air around her is colder than the snow.",
      choices: [
        { label: "Say her name, plainly", tone: "right", r: 3, qi: 22, trust: 5, msg: "“Yun Xi.” The frost on the memorial stone melted into small bright beads, and she said it back to herself, softly, twice." },
        { label: "“Your name goes beside mine”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“A morbid thing to swear,” she told you, and held your arm the rest of the way down." },
        { label: "Read the worn names aloud", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "rites", amount: 30 }, msg: "She bowed her head to each stranger’s name as if they had been her own villagers, and at the last one thanked you." },
      ],
    },
    {
      id: "yunxi_never_seen_the_sea",
      minAffection: 60,
      look: "travel",
      title: "A Glint Like the Sea",
      text: "At sunset the ridge looks out over a hundred li of hills, and on the very edge of sight something glints like a blade laid flat. Yun Xi asks, very quietly, whether that is the sea. It is only a lake. “Ah.” She keeps looking. “A century in one valley, Sect Master. I have read of tides in forty books and never felt one.” Her hand finds yours. “When the sky is quiet, I should like to stand in it. With you, preferably.”",
      choices: [
        { label: "“The sea, when the sky’s quiet”", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She made you name the season, then the month, then the day, and wrote all three on a lotus leaf to keep." },
        { label: "“I’ll bring the tide to you”", tone: "demon", d: 3, qi: 22, affection: 6, msg: "Her laugh came low and startled. “The most arrogant promise anyone has ever made me.”" },
        { label: "Describe the sea, wave by wave", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "Eyes closed, she listened until the sun was gone, and her mist rose and fell around you both like a tide." },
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
        { label: "Hum her a steady D", tone: "right", r: 2, qi: 20, trust: 4, msg: "Eyes shut, she listened, then declared your D medicinal, if a little flat." },
        { label: "Sing a D in her ear", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She swatted you with the pipa case, then: “Again, darling. Lower this time.”" },
        { label: "“What key is the stream in?”", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "“A, darling, with a little F under it.” She named every note in the water until your breath fell into its rhythm." },
      ],
    },
    {
      id: "mingyue_brown_pear",
      minAffection: 0,
      look: "festival",
      title: "Paid in Pears",
      text: "Drums rise from a harvest festival in the village below, badly out of time. Ming Yue winces, then softens. The first fee she ever kept, she says, was a pear: at ten, a fisherman's widow passed her one through the boat's window for a lullaby, where Madam Rong couldn't see. “I didn't eat it, darling. I kept it in my sleeve until it went brown. It was the only thing on that boat that was mine.”",
      choices: [
        { label: "Buy her the best pear below", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "Juice ran down her wrist. She ate it slowly on the ridge wall, every bite, and judged it almost as fine as one gone brown." },
        { label: "Make the drummers keep time", tone: "demon", d: 2, qi: 22, affection: 4, msg: "Under your eye the drummers found perfect time, terrified, and Ming Yue played along until dusk." },
        { label: "“How did the lullaby go?”", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "She sang it under her breath, and two village children trailed you halfway up the mountain to hear the end." },
      ],
    },
    {
      id: "mingyue_one_wrong_chord",
      minAffection: 35,
      title: "One Wrong Chord",
      text: "Wind keens through the arrow slits of a ruined watchtower, and Ming Yue stops to listen, unsmiling. On the boat, at fourteen, she says, a customer struck the littlest girl for spilling his wine. Ming Yue played him one chord, low and wrong, and felt his heart stumble under it. He lived. He never came aboard again. “Everyone thought the drink had given him a fright, darling.” She looks at her fingers. “I've never told anyone I meant it.”",
      choices: [
        { label: "“You were protecting a child”", tone: "right", r: 2, qi: 20, trust: 5, msg: "Her shoulders came down as if for the first time in thirteen years, and she played something gentle on the way down." },
        { label: "“I’d have liked to hear it”", tone: "demon", d: 3, qi: 22, affection: 4, trust: 2, msg: "She tapped a rhythm on her knee, considering you. Then she hummed it, barely, and the old watchtower’s stones shivered in their mortar." },
        { label: "Ask for a gentler warning chord", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "rites", amount: 25 }, msg: "She worked one out on the spot and named it ‘Last Call’, with a wicked little smile." },
      ],
    },
    {
      id: "mingyue_voice_at_eight",
      minAffection: 60,
      title: "The Voice Nobody Bought",
      text: "Night on a high meadow, nobody within ten li. Ming Yue lies in the grass and sings a children's counting rhyme, thin and a little off key, nothing like her court voice. She stops, embarrassed. “That's the voice I had at eight, darling. Before the boat taught me to sing for whoever paid.” She turns her head toward you. “I've been looking for it for years. I think it only comes out when nobody is buying.”",
      choices: [
        { label: "“Sing the rest, just like that”", tone: "right", r: 3, qi: 22, affection: 3, trust: 4, msg: "To the very end, off key and unashamed, and then she was asleep in the grass with her head on your arm." },
        { label: "“That voice is mine alone now”", tone: "demon", d: 2, qi: 20, affection: 6, msg: "“Greedy, darling.” She sang the next verse very softly, against your neck." },
        { label: "Sing the rhyme back, wrongly", tone: "neutral", qi: 24, affection: 3, trust: 3, msg: "She corrected every wrong note, laughing harder each time, until the stars had wheeled halfway round." },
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
        { label: "Return the bell, muffled", tone: "right", r: 2, qi: 18, trust: 4, msg: "She approved the muffling with one nod. From Hua Qian, that was applause." },
        { label: "Crush the bell in your fist", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The flattened tin went into her sleeve like a love letter. She was smug for an hour." },
        { label: "“How many bells have you silenced?”", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "hunting", amount: 25 }, msg: "“Forty-three.” Then she showed you how to stop a clapper mid-swing with one finger." },
      ],
    },
    {
      id: "huaqian_indigo_vat",
      minAffection: 0,
      title: "Blue for a Month",
      text: "Below the ridge, a river town hangs its washing out in long coloured rows. Hua Qian points with her chin. “Learned rooftops there. Age eight.” The guild made the children run the lines at night, she says, rope to rope, never touching a roof. Once she slipped into a dyer's vat. “Indigo. Blue for a month.” A pause. “Nobody laughed.” Another pause, longer. “Twice.”",
      choices: [
        { label: "“Blue would suit you better”", tone: "right", r: 2, qi: 16, affection: 4, msg: "She said nothing. Next morning a blue thread was wound into her blade-wrap." },
        { label: "“Who laughed? Can they still?”", tone: "demon", d: 2, qi: 20, trust: 4, msg: "“Can’t.” Deeply satisfied. She walked a hand’s width closer to you for the next li." },
        { label: "Race her without touching the path", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "She won by three strides, not even breathing hard, and pointed that out twice." },
      ],
    },
    {
      id: "huaqian_eat_slowly",
      minAffection: 35,
      title: "Eat Slowly",
      text: "You share flatbread on a stone by a cold stream. Hua Qian finishes hers in four bites, as always, then stops with the crumbs in her palm. “Before the guild. One thing left.” She frowns at the water. “Woman's voice. ‘Eat slowly, little one.’ No face.” She tips the crumbs to the fish. “Mother, maybe. Never ate slowly since.” Her eyes cut to you. “Don't tell Wan'er.”",
      choices: [
        { label: "Eat slowly, bite for bite", tone: "right", r: 2, qi: 20, trust: 5, msg: "She matched you, frowning with effort, and the flatbread lasted her a whole stick of incense." },
        { label: "Feed her the next piece yourself", tone: "demon", d: 2, qi: 18, affection: 6, msg: "She allowed it once, glaring. Then a second time, without the glare." },
        { label: "Pass her more bread, silently", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "The second piece went slower. Not much slower. You both noticed, and neither said so." },
      ],
    },
    {
      id: "huaqian_face_in_the_pool",
      minAffection: 60,
      title: "The Face Under the Mask",
      text: "At a still pool on the heights, Hua Qian kneels and pushes her mask up into her hair. She studies her reflection the way she studies a stranger in a doorway. “Mask at ten. Mirrors are for targets.” She touches her own cheek, as if checking a wound. “Don't know this face. Not really.” Then she looks at you, not the water. “Tell me what you see. Short. Honest.” It is the longest she has ever held still in daylight.",
      choices: [
        { label: "Tell her, short and honest", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She mouthed your words back to herself twice, and kept the mask up until the trail turned." },
        { label: "“Yours to keep. Mine to see”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She leaned into your palm for one breath, then two, counting them under her breath." },
        { label: "Hold her mask while she looks", tone: "neutral", qi: 26, affection: 2, trust: 4, msg: "She looked until the pool turned gold with evening. Then she took the mask from your hands, slowly, with a small, warm nod." },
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
        { label: "“The cats knew a good queen”", tone: "right", r: 2, qi: 18, trust: 4, msg: "“Flatterer,” she said, but the snow hissed into steam in a wider ring around her all the way down." },
        { label: "Step into her warmth and stay", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She allowed it, and complained loudly the whole way that you were colder than any of her cats and twice as heavy." },
        { label: "“And the nineteenth cat?”", tone: "neutral", qi: 24, affection: 3, trust: 2, msg: "Lived to forty on spirit fish, she admitted, and bit everyone but her." },
      ],
    },
    {
      id: "chilian_the_carp",
      minAffection: 0,
      look: "summer",
      title: "Fish Have No Eyelids",
      text: "A mountain trout hangs in a clear pool below the trail, staring up at you both. Chi Lian stares back. She lost her very first staring contest, she admits, at eleven, to a carp in the palace spring. “I sat on the rim until dawn, boy. Nobody told me fish have no eyelids.” She narrows her eyes at the trout. “I've hated fish ever since. Delicious, but hated.”",
      choices: [
        { label: "Spare the trout a crumb", tone: "right", r: 2, qi: 16, trust: 4, msg: "“Soft,” she called you, then fed it the rest of your bread herself when she thought you weren’t looking." },
        { label: "Dare her to outstare it", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The trout won. She swore like a palace guard and paid the forfeit, a cup of wine poured by her own royal hand, with appalling grace." },
        { label: "Grill the trout for supper", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "fishing", amount: 30 }, msg: "Grilled on a flat stone, it vanished with great satisfaction and no forgiveness whatsoever." },
      ],
    },
    {
      id: "chilian_snow_lotus",
      minAffection: 35,
      title: "The Lotus Under Crystal",
      text: "On a frozen ledge grows a single snow lotus, white as bone. Chi Lian stops well short of it. In her palace, she says, a snow lotus stands under crystal, tended by an old gardener who keeps that one room cold. She has owned it for two hundred years and never touched it. “It would wilt in my hand, boy. Everything delicate does.” She says it as if remarking on the weather, and does not step closer.",
      choices: [
        { label: "Pick it cold and show her", tone: "right", r: 2, qi: 20, trust: 5, msg: "For the first time she looked at one up close, and said nothing clever at all." },
        { label: "“Hold it. Let’s see”", tone: "demon", d: 2, qi: 22, affection: 4, trust: 2, msg: "It wilted slowly. She laughed, low and rueful, and kept the limp thing in her sleeve." },
        { label: "Seal it in a cold talisman", tone: "neutral", qi: 18, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "The frost seal held. She carried the lotus all the way down cupped in both hands, like a girl with a bird." },
      ],
    },
    {
      id: "chilian_clear_sunrise",
      minAffection: 60,
      title: "A Sunrise Without Steam",
      text: "You climb to the eastern ledge before dawn because she demanded it. The Gorge is always veiled, she says; in three hundred years every sunrise she has seen came through steam, pink and blurred. Then the sun clears the hills, hard and gold, and the steam that always rises off Chi Lian stops rising. “Oh.” She does not look away from it. “Don't speak, boy. Don't you dare.” Her hand is hot around yours, and tight.",
      choices: [
        { label: "Stay silent till it’s risen", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She watched it all, unblinking. “Adequate,” she pronounced at last, in a voice that shook." },
        { label: "“Every sunrise from now is yours”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Presumptuous boy.” She lifted your hand and kissed your knuckles, a queen setting her seal on a treaty." },
        { label: "“Same ledge, tomorrow?”", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "She climbed back three dawns running, and on the third insisted she had only come for the tea." },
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
        { label: "Buy the pot lid, fair price", tone: "right", r: 2, qi: 18, trust: 4, msg: "The pedlar nearly wept with gratitude, and Linyu informed him he had undercharged you by half." },
        { label: "Set her on the pedlar", tone: "demon", d: 2, qi: 20, affection: 5, stones: 20, msg: "Click, click, click. She left the pedlar his blanket and his dignity, barely, and you walked on richer and laughing." },
        { label: "Shut your eyes and appraise it", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "mining", amount: 25 }, msg: "You named it by its weight alone. Two clicks of her abacus: the highest mark she gives." },
      ],
    },
    {
      id: "zhaolinyu_lotus_pond_invoice",
      minAffection: 0,
      look: "summer",
      title: "Dignity Outstanding",
      text: "A mountain tarn lies thick with water lilies, and Zhao Linyu gives it a wide berth. At twelve, she says, during lessons at the governor's house, Princess Feng Zhi tripped her into his lotus pond. Linyu climbed out and sent the princess an invoice that same afternoon: one silk jacket, one pair of slippers, one afternoon's dignity. “She paid for the silk and the slippers.” Click. “The dignity is still outstanding. With seventeen years' interest.”",
      choices: [
        { label: "“Forgive the debt someday?”", tone: "right", r: 2, qi: 18, trust: 4, msg: "“I shall consider it,” she said, in the tone of a woman who would not. Then, quietly, she did." },
        { label: "“I’ll collect from Feng Zhi myself”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Linyu laughed aloud, a rare sound, and had the terms of your commission drawn up before the next bend. Ten per cent." },
        { label: "Work out the compound interest", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "scribing", amount: 25 }, msg: "Your figure matched hers to the copper. She looked at you with real alarm, and then with something closer to delight." },
      ],
    },
    {
      id: "zhaolinyu_first_wage",
      minAffection: 35,
      title: "The First Wage",
      text: "At a wayside shrine, travellers have left coins for luck. Zhao Linyu takes a worn copper from her sleeve, rubs it with her thumb, and does not leave it. Her first wage, she says: one copper from her father, for her first correct appraisal, at nine. She carried it through his funeral and three seasons of rebuilding the Vault. “Never spent it. Never will.” No click this time. “Bad accounting. I know.”",
      choices: [
        { label: "Leave a coin for her father", tone: "right", r: 3, qi: 20, trust: 5, msg: "She watched it settle in the bowl. “Paid in full,” she said, very quietly, and nothing else for a while." },
        { label: "Keep the coin until she asks", tone: "demon", d: 2, qi: 20, affection: 4, trust: 2, msg: "She let you carry it to the foot of the ridge, longer than she had let anyone, and then asked." },
        { label: "“What would it fetch at auction?”", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "“Less than nothing,” she said, satisfied, and tucked it into her sleeve as if it were the Vault’s finest jade." },
      ],
    },
    {
      id: "zhaolinyu_lying_in_grass",
      minAffection: 60,
      title: "A Day Off the Books",
      text: "An autumn meadow on the ridge, warm in the last of the sun. Zhao Linyu sits, then, after visible negotiation with herself, lies down in the grass with her abacus face down on her chest. Ten years, she says, since her father's funeral, and not one day without a ledger open. “I'm told people do this. Lie in grass. Do nothing.” She shuts her eyes. “Stay. Don't tell me what it costs.”",
      choices: [
        { label: "Lie down beside her", tone: "right", r: 3, qi: 26, affection: 3, trust: 4, msg: "She fell asleep within the hour and woke embarrassed, rested, and holding your sleeve." },
        { label: "Hide her abacus till sundown", tone: "demon", d: 2, qi: 22, affection: 6, msg: "Three breaths of hunting, exactly. Then she gave up, noted the loss, and used your shoulder as a pillow." },
        { label: "Count the clouds for her", tone: "neutral", qi: 24, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 25 }, msg: "She corrected your count twice. Then she stopped correcting, then stopped counting, and lay in the grass smiling at nothing." },
      ],
    },
  ],
};
