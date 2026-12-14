import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  yemo: [
    {
      id: "yemo_first_snow",
      minAffection: 0,
      look: "winter",
      title: "Snow Above Ground",
      text: "Snow begins to fall on the ridge, slow and fat as moths. Ye Mo stops and holds out her palm, watching the flakes melt on her gilded nails with the look she usually saves for poisoners. She has seen snow twice, she tells you: once through the bars of a tribute cage on the road south, and once when a rival duke had a cartload of it dragged down into the Abyss to mock her. “I had him buried in it. It seemed the polite reply.”",
      choices: [
        { label: "Put your outer robe around her shoulders", tone: "right", r: 2, qi: 18, trust: 4, msg: "She wore it all the way down and somehow made it look like a coronation mantle." },
        { label: "Catch a flake on her lashes and tell her to keep still", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She kept still, which no one has ordered her to do in twelve centuries, and smiled the whole time." },
        { label: "Show her how to pack a snowball", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "Her first snowball hit you squarely in the ear, and she called it a diplomatic incident." },
      ],
    },
    {
      id: "yemo_walking_the_edges",
      minAffection: 0,
      look: "travel",
      title: "Walking the Edges",
      text: "An old pilgrim road crosses the ridge here, its flagstones cracked and tilted by roots. Ye Mo walks only on the edge stones, never the middle, without seeming to notice she does it. When you ask, she laughs softly. “The emperor I replaced had the centre tiles of his halls hinged. He liked to watch new girls drop through them.” She steps neatly over a gap. “Twelve hundred years, and I still walk the edges. Habit is the only courtier I never managed to dismiss.”",
      choices: [
        { label: "Walk the edges beside her without a word", tone: "right", r: 2, qi: 16, trust: 4, msg: "She glanced at your feet, then at you, and walked a little closer for the rest of the road." },
        { label: "Stride down the middle and offer her your arm", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She hesitated for one breath, then took it, and laughed when no stone gave way beneath her." },
        { label: "Tap the stones ahead with your scabbard", tone: "neutral", qi: 14, trust: 3, stones: 20, msg: "One stone rang hollow over a pilgrim's forgotten purse, and she declared it a tax on the road." },
      ],
    },
    {
      id: "yemo_the_hairpin",
      minAffection: 35,
      title: "The First Thing She Stole",
      text: "Rain drives you both into a ruined shrine where the god has lost his head. Ye Mo draws a plain iron pin from beneath her jewelled ones and lays it on the altar, then thinks better of it and takes it back. “The first thing I ever stole. From the eunuch who locked our cage.” She turns it in the grey light. “I sharpened it on the bars and kept it in my hair for nine years. I never used it. Knowing I could kept me civil.”",
      choices: [
        { label: "Tell her it kept her free, not civil", tone: "right", r: 2, qi: 20, trust: 5, msg: "She was quiet for a long while, then slid the pin back into her hair as if it were a crown." },
        { label: "Ask to hold it, then pin it back yourself", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She tilted her head for you with unnerving obedience and told you, very softly, that no one else had ever touched it." },
        { label: "Ask whether the eunuch ever missed it", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "He blamed a kitchen girl, she said, and she found that girl years later and repaid her in gold." },
      ],
    },
    {
      id: "yemo_three_notes",
      minAffection: 60,
      title: "Three Notes",
      text: "At sunset you sit on a ledge above a mortal village while its lamps come on, one window at a time. Ye Mo watches them with her chin on her knees, the way no court has ever seen her sit. “Before the cage, someone braided my hair and hummed. I don't remember her face. I remember three notes.” She hums them, low, and stops. “I have listened to every musician in the Abyss for twelve centuries. None of them has played the fourth.”",
      choices: [
        { label: "Hum the three notes back to her, softly", tone: "right", r: 2, qi: 20, trust: 5, affection: 3, msg: "She closed her eyes while you hummed, and did not tell you to stop until the stars were out." },
        { label: "Promise to find the fourth if you rob every court", tone: "demon", d: 2, qi: 18, affection: 6, msg: "She said that was the most romantic threat she had heard in a millennium, and leaned against your shoulder." },
        { label: "Sit with her until the last lamp goes out", tone: "neutral", qi: 30, affection: 2, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "Neither of you spoke again, and the village went dark one window at a time below you." },
      ],
    },
  ],

  shenyi: [
    {
      id: "shenyi_crane_named_patience",
      minAffection: 0,
      title: "A Crane Named Patience",
      text: "A skein of cranes passes low over the misty ridge, calling. Shen Yi stops dead and counts them under her breath, as the Sword Pavilion's foundlings were taught. Each child there was given a crane to tend, she explains; hers was lame in one leg and bit every elder but her. “Her name was Patience. At this one's sword-oath she bit the Grand Elder on the ear.” A pause. “This one was punished for laughing. It was worth the punishment.”",
      choices: [
        { label: "Ask what became of Patience", tone: "right", r: 1, qi: 18, trust: 4, msg: "Patience lived to a great age, she said, and still has grain sent to her nest every spring." },
        { label: "Tell her you would have bitten the Elder too", tone: "demon", d: 1, qi: 20, affection: 4, msg: "She tried very hard to look disapproving and failed for most of a li." },
        { label: "Scatter rice to call the cranes down", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "Two cranes landed on the trail and Shen Yi bowed to them with full Pavilion form." },
      ],
    },
    {
      id: "shenyi_bitter_melon",
      minAffection: 0,
      look: "summer",
      title: "Bitter Melon",
      text: "A farmer passes you on the summer trail with a basket of bitter melons on his back, and Shen Yi goes faintly pale. The Pavilion served them on every fast day, she admits, and she ate them for thirteen years without a word. “Complaint at table is a breach of the eleventh rite.” She watches the basket out of sight with grave hostility. “This one has never complained. This one has also never forgiven a single melon.”",
      choices: [
        { label: "Tell her the rites cannot follow her up here", tone: "right", r: 1, qi: 18, trust: 4, msg: "She considered this with great seriousness and then said, quite loudly, that bitter melon is vile." },
        { label: "Buy one and eat it slowly in front of her", tone: "demon", d: 1, qi: 20, affection: 4, msg: "She watched, appalled, then stole a bite to prove she could bear it, and lost." },
        { label: "Trade the farmer for his steamed buns instead", tone: "neutral", qi: 16, affection: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "The farmer's wife taught you her bun fold, and Shen Yi took notes as if it were a sword form." },
      ],
    },
    {
      id: "shenyi_plum_quilt",
      minAffection: 35,
      look: "winter",
      title: "The Plum-Blossom Quilt",
      text: "A wild plum blooms against the late snow on the ridge. Shen Yi touches the hilt of her sword, where a scrap of faded cloth is wound beneath the binding. “This one was found on the Pavilion steps in a quilt with plum blossoms on it.” Her voice stays level. “As a child, every woman in a plum-blossom robe might have been her. At nine, this one followed one for half a day. She was a fishmonger. She gave me a fish.”",
      choices: [
        { label: "Say whoever left her chose those steps with care", tone: "right", r: 2, qi: 20, trust: 5, msg: "She looked at the plum tree a long time, and bowed to it before you walked on." },
        { label: "Tell her she belongs to Cloudpeak now, quilt and all", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She went scarlet to the ears and said that was a very forward claim, without disputing it." },
        { label: "Ask what she did with the fish", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "She admitted, very gravely, that she had tried to raise it, and that it had not been a success." },
      ],
    },
    {
      id: "shenyi_paper_boats",
      minAffection: 60,
      title: "Paper Boats",
      text: "Autumn leaves turn in an eddy of a mountain stream. Shen Yi kneels, folds a page from her rite-book into a little boat and sets it on the water. “There was a girl at the Pavilion, Xiao Ru. We sailed these in the cistern at night.” She watches it go. “She failed the trials at ten and was sent below. We were ordered not to say goodbye.” Her hands are very still. “This one obeyed. It is the rule I regret most.”",
      choices: [
        { label: "Offer to have the Shadow Hall look for her", tone: "right", r: 2, qi: 18, trust: 6, msg: "She said yes, then no, then yes, and held your sleeve the whole time she was deciding." },
        { label: "Say you would have broken that rule, and still would", tone: "demon", d: 2, qi: 20, affection: 6, msg: "She looked at you with wet, furious eyes and leaned her head on your shoulder anyway." },
        { label: "Fold a second boat and set it beside hers", tone: "neutral", qi: 24, affection: 3, trust: 3, msg: "The two boats rode the current together round the bend, and she did not look away until they were gone." },
      ],
    },
  ],

  qingmo: [
    {
      id: "qingmo_ten_thousand_eternals",
      minAffection: 0,
      look: "summer",
      title: "Ten Thousand Eternals",
      text: "Cicadas shrill around a weathered boundary stele by the trail. Qing Mo brushes the moss from its carving and frowns at one character. “Eternal. My father made me write it ten thousand times when I was five. He said a chronicler who could write ‘eternal’ properly could write anything.” She traces the last stroke with a fingertip. “Strictly speaking, I still can't. The hook bothers me. It has bothered me for six hundred years. I see it bothered this mason too.”",
      choices: [
        { label: "Ask her to show you the hook that bothers her", tone: "right", r: 1, qi: 18, trust: 4, msg: "She demonstrated it in the dust eleven times and pronounced the twelfth almost tolerable." },
        { label: "Write it badly in the dust to provoke her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She corrected your hand with her own, at length, and forgot for some time to let go." },
        { label: "Copy the stele for the Scripture Tower", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She footnoted your copy before the ink was dry, and filed it under ‘promising’." },
      ],
    },
    {
      id: "qingmo_things_too_small",
      minAffection: 0,
      look: "travel",
      title: "Things Too Small",
      text: "A sudden rain sends you both under an overhang of grey rock. Qing Mo tucks a small oilcloth bundle inside her robe before she thinks to shelter herself. It is a plain notebook, not the Annals. “The Annals are for the world. This is for things too small for the world.” She opens it at random and reads, perfectly dry: “‘A heron stood on one leg for an hour. It did not explain itself.’” She closes it. “The record suggests it was right not to.”",
      choices: [
        { label: "Ask her to read you another small entry", tone: "right", r: 1, qi: 18, trust: 4, affection: 2, msg: "She read you seven, each drier than the last, and the rain stopped before she did." },
        { label: "Ask whether you are in the small book", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She closed it at once and said, strictly speaking, that information was privileged." },
        { label: "Wring out her sleeve and wait out the rain", tone: "neutral", qi: 26, affection: 2, trust: 2, msg: "The storm passed in its own time, and she wrote a line about it that she would not show you." },
      ],
    },
    {
      id: "qingmo_eleven_skips",
      minAffection: 35,
      title: "Eleven Skips",
      text: "A wide mountain stream runs flat and clear below the trail. Qing Mo chooses a stone with scholarly care and skips it: seven bounces. She looks displeased. “I had an elder sister once. The record says otherwise.” She picks up another stone. “She could do eleven. I have been practising for three hundred years, and the Annals have never troubled to note my progress.” Six bounces. “Strictly speaking, the water is against me.”",
      choices: [
        { label: "Skip one for her sister, and count it aloud", tone: "right", r: 2, qi: 20, trust: 5, msg: "Your stone made eight, and she counted every one with you, under her breath." },
        { label: "Bet her a secret you can beat eleven", tone: "demon", d: 2, qi: 18, affection: 5, msg: "You managed nine; she collected her secret anyway and wrote it down at once." },
        { label: "Find her the flattest stones on the bank", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "With your stones she reached ten, and declared the matter closed pending further evidence." },
      ],
    },
    {
      id: "qingmo_the_harvest_song",
      minAffection: 60,
      look: "festival",
      title: "The Harvest Song",
      text: "Below the autumn ridge a mortal village is lighting lanterns for its harvest feast, and singing drifts up the slope. Qing Mo stops. “That song. The Tribunal had me write their lantern festival out of the Annals when I was nineteen. My first correction.” She listens, very still. “They forgot it, and I remembered it for them, alone, for six hundred years.” Her voice catches on the next line. “They have written it back themselves. Without any ink at all.”",
      choices: [
        { label: "Take her down to hear it close", tone: "right", r: 2, qi: 18, trust: 5, affection: 3, msg: "She stood at the edge of the lantern light and mouthed every word with them." },
        { label: "Tell her the past is yours to rewrite now, together", tone: "demon", d: 2, qi: 20, affection: 6, msg: "She took your hand and held it like a brush she meant to use." },
        { label: "Write the song down so it cannot be lost again", tone: "neutral", qi: 20, affection: 2, trust: 3, skillXp: { skill: "scribing", amount: 35 }, msg: "She refused her star-dust ink and used plain soot, so the song would belong to them." },
      ],
    },
  ],

  huaqing: [
    {
      id: "huaqing_silkworms",
      minAffection: 0,
      look: "summer",
      title: "Mulberry Leaves",
      text: "A wild mulberry overhangs the summer trail, heavy with dark fruit. Empress Hua Qing plucks a leaf, crushes it and breathes in. “Before I was crowned, I fed silkworms. My house was minor and the worms were most of its fortune.” She lets the leaf fall. “They were the last subjects I ever had who did not flatter me. They simply ate, and judged the leaves. I have been trying to run a court like that ever since.”",
      choices: [
        { label: "Ask her to show you how she fed them", tone: "right", r: 1, qi: 18, trust: 4, msg: "She sorted a handful of leaves by age with brisk, practised fingers, and looked young doing it." },
        { label: "Tell her you would make a poor silkworm and worse subject", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She agreed, at length and in detail, and seemed to enjoy every word of it." },
        { label: "Pick mulberries for the road", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "Her fingertips were purple by the summit, and she forbade you to mention it at court." },
      ],
    },
    {
      id: "huaqing_lighter_crown",
      minAffection: 0,
      title: "A Lighter Crown",
      text: "The trail climbs a steep stair cut into the cliff, slick with mist. Empress Hua Qing refuses to slow, or to rest, or to be seen breathing hard. At the turn she remarks, apropos of nothing, that she fainted at her coronation. “The old crown was solid gold. My first decree was a lighter one.” She takes the next step without a pause. “The court called it vanity. It was arithmetic. Do not assume I am tired, villain. Everyone who has assumed it is dead.”",
      choices: [
        { label: "Slow your pace so she need not ask", tone: "right", r: 2, qi: 18, trust: 4, msg: "She noticed at once, said nothing, and matched you step for step to the top." },
        { label: "Offer to carry her the rest of the way", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She informed you she would have you arrested, and took your arm on the very next stair." },
        { label: "Pass her your water gourd without comment", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "She drank, handed it back and said it was the first sensible tribute she had received all year." },
      ],
    },
    {
      id: "huaqing_two_oaths",
      minAffection: 35,
      title: "Two Oaths",
      text: "Below a ledge of spring blossom, a village child is practising sword forms with a stick. Empress Hua Qing watches with an expression you have never seen at court. “Shen Yi swore her sword to me at twelve. She was so frightened she swore the oath twice, word-perfect both times.” The corner of her mouth moves. “I accepted both. So she owes me two swords, and I have never collected. If you repeat this to her, villain, I will deny it with great dignity.”",
      choices: [
        { label: "Tell her Shen Yi would treasure hearing it", tone: "right", r: 2, qi: 18, trust: 5, msg: "She said some things are better kept, and kept looking at the child long after you had walked on." },
        { label: "Threaten, smiling, to tell Shen Yi everything", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She said she had outlived better blackmailers, then bought your silence with a peach." },
        { label: "Toss the village child a proper practice sword", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "The child bowed to the Empress without knowing who she was, and she bowed back exactly as deep." },
      ],
    },
    {
      id: "huaqing_without_a_title",
      minAffection: 60,
      look: "winter",
      title: "Without a Title",
      text: "Night snow falls on a high ledge, and the valley below is lost in white. Empress Hua Qing draws off one ring and sets it on the stone between you, as if laying down a piece in a game. “Three thousand years,” she says, “and no one has spoken my name without a title before it. Not once.” She does not look at you. “I am not asking you to. I am remarking on it. Empresses are permitted to remark.”",
      choices: [
        { label: "Say her name once, with nothing before it", tone: "right", r: 3, qi: 20, trust: 4, affection: 4, msg: "She closed her eyes as if listening to the last note of a bell, and asked you to say nothing more." },
        { label: "Tell her she will have to earn hearing it", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She laughed outright, the sound carrying down the snow, and said she had all the patience in Heaven." },
        { label: "Pocket the ring before the snow buries it", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "She let you keep it as far as the gate, and only then held out her hand for it." },
      ],
    },
  ],

  xinglan: [
    {
      id: "xinglan_little_toad",
      minAffection: 0,
      title: "Little Toad",
      text: "A storm breaks over the ridge out of a clear afternoon, and Xing Lan stands in it, outraged and soaked. “The draft had today as fair.” She wipes her eyes. “I haven't been rained on by surprise in five hundred years.” Then, unexpectedly, she smiles. “Before the Court took me, I used to run out in storms to catch frogs. My mother called me her little toad. Don't. I can see you composing it.”",
      choices: [
        { label: "Hold your sleeve over her head", tone: "right", r: 1, qi: 18, trust: 4, msg: "She said she disliked being protected, and stayed under your sleeve until the rain had passed." },
        { label: "Pull her out into the rain properly", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She protested in full sentences, then in half sentences, then not at all." },
        { label: "Catch a frog and present it to her formally", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "She named it after a Starfall archivist she disliked and released it with full ceremony." },
      ],
    },
    {
      id: "xinglan_fox_and_scholar",
      minAffection: 0,
      look: "travel",
      title: "The Fox and the Scholar",
      text: "Outside a tea-house on the pass, a storyteller is telling a crowd of children the tale of the fox who married a scholar. Xing Lan stops so abruptly that you walk into her. “I smuggled that book into the Court when I was seven. A pedlar's copy, read under the blanket.” Her lips move with the next line before he speaks it. “Mo Qing confiscated it at the wedding chapter. I have never forgiven him. I know how it ends anyway. I know how everything ends.”",
      choices: [
        { label: "Stay and listen to the end beside her", tone: "right", r: 1, qi: 18, trust: 4, msg: "She knew every word, and still held her breath when the fox reached the scholar's door." },
        { label: "Wager she cannot keep silent through the ending", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She lost before the fox reached the scholar's gate, and paid without complaint." },
        { label: "Tip the storyteller to tell it a new way", tone: "neutral", qi: 16, affection: 3, trust: 2, msg: "He let the fox refuse the scholar, and Xing Lan applauded alone and very loudly." },
      ],
    },
    {
      id: "xinglan_reading_the_drop",
      minAffection: 35,
      title: "Reading the Drop",
      text: "The trail narrows to a ledge above a gorge, and Xing Lan presses her back to the rock. Her voice stays crisp. Her knuckles do not. “Five hundred years on the highest spires in the world, and I have never once looked down. One reads the sky. One does not read the drop.” She edges forward. “Mo Qing thinks I prefer the dome for the acoustics. If you tell him otherwise, I will know before you do it.”",
      choices: [
        { label: "Walk on the outside and let her keep the wall", tone: "right", r: 2, qi: 18, trust: 5, msg: "She said she disliked being protected, and kept the wall the whole way across." },
        { label: "Take her hand and have her look down once", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She looked, swore in an archaic Starfall dialect, and did not let go until the trail widened." },
        { label: "Describe the view below in dull detail", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "By your fourth tedious shrub the ledge was behind you, and she was laughing despite herself." },
      ],
    },
    {
      id: "xinglan_the_orchid",
      minAffection: 60,
      title: "The Orchid in the Crater",
      text: "On a clear night a meteor shower crosses the sky above the ridge, and Xing Lan lies on the cold grass to watch it, uncatalogued. “I was born the night one of those fell. The next spring an orchid grew in the crater, and my mother named me for it.” A streak of light crosses her face. “The Court renamed me Heaven's Daughter. I liked the orchid better.” She keeps her eyes on the sky. “I should like to be called something small. By someone.”",
      choices: [
        { label: "Call her Lan, quietly, and nothing grander", tone: "right", r: 2, qi: 20, trust: 4, affection: 4, msg: "She went very still, then said it again under her breath, as if checking the spelling." },
        { label: "Tell her she will be called yours, small enough", tone: "demon", d: 2, qi: 18, affection: 6, msg: "She said that was presumptuous, and moved her head onto your shoulder to argue the point." },
        { label: "Watch for the next star and name it first", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "You called three before she did, and she accused you of reading a draft she had not seen." },
      ],
    },
  ],

  chiyue: [
    {
      id: "chiyue_no_pears",
      minAffection: 0,
      title: "No Pears",
      text: "A wild pear tree leans over the trail, its fruit ripe and humming with wasps. Matriarch Chi Yue regards it with open dislike. “Thirty thousand years, boy, and I still can't abide a pear.” She steps around it as if it might bite. “An Immortal Monarch once served me nothing else for a whole banquet, as an insult. Pear soup, pear wine, pears in honey.” She smiles, slow and fond. “So I ate his palace instead. Wonderful masonry. Terrible pears.”",
      choices: [
        { label: "Pick the pears for the village children instead", tone: "right", r: 1, qi: 16, trust: 4, msg: "She watched you fill a basket for the village and said you were still a terribly decent boy." },
        { label: "Eat one slowly in front of her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She watched you with narrowed crimson eyes and called you the bravest fool on the ridge." },
        { label: "Ask which Monarch it was", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "The second, she said, and told the rest at such length that you reached the summit unaware." },
      ],
    },
    {
      id: "chiyue_a_goat_named_general",
      minAffection: 0,
      look: "travel",
      title: "A Goat Named General",
      text: "Where the trail ends at a sheer outcrop, Chi Yue simply climbs it, scarlet silks and all, finding holds you cannot see. She looks down at you from the top. “Before I ever drew in qi, I herded goats on a mountain much like this.” She dusts her palms. “Everything I know about storming Heaven, boy, I learned from a goat called General. He went up anything. He ate whatever was at the top. A sound philosophy.”",
      choices: [
        { label: "Ask what became of General", tone: "right", r: 1, qi: 18, trust: 4, msg: "He lived to twenty-two out of pure spite, she said, and she has admired him ever since." },
        { label: "Race her to the top of the next rock", tone: "demon", d: 2, qi: 24, affection: 4, msg: "She beat you by a hand's width and claimed your cloak as her forfeit." },
        { label: "Take the long way round by the path", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "vitality", amount: 25 }, msg: "She waited at the top, eating something she had found there, and did not say a word about it." },
      ],
    },
    {
      id: "chiyue_the_scar",
      minAffection: 35,
      title: "The Scar That Aches",
      text: "Thunder walks the ridge, and lightning strikes so close the pines smoke. Chi Yue turns up her left palm to the storm. A thin white line crosses it, the only scar on her. “From the night the sky tore. Every other wound Heaven ever gave me healed out of courtesy.” She flexes her fingers slowly. “This one aches when it storms. Thirty thousand years, boy, and it still aches.” Her eyes go crimson. “Tell anyone and I'll eat them.”",
      choices: [
        { label: "Hold her scarred palm against the cold", tone: "right", r: 2, qi: 20, trust: 5, msg: "She let you, which she said was a thing no Monarch had ever been permitted, and did not pull away." },
        { label: "Raise your own hand to the lightning beside hers", tone: "demon", d: 3, qi: 28, affection: 5, msg: "The lightning drew back from you both, and she laughed like a girl at the sky." },
        { label: "Find an overhang and wait out the storm", tone: "neutral", qi: 26, affection: 2, trust: 3, msg: "She sat beside you in the dry, flexing her hand now and then, and told you old weather stories." },
      ],
    },
    {
      id: "chiyue_something_planted",
      minAffection: 60,
      title: "Something Planted",
      text: "At dusk on an autumn ledge, Chi Yue kneels in the earth in her scarlet silks and presses a flame lily bulb into the soil with her thumb. “Thirty thousand years I have broken things, boy. Heaven, mostly. Palaces. A dragon or two.” She smooths the earth over it with surprising care. “I should like, once, to watch something come up that I put into the ground.” She does not look up. “If it blooms in spring, you'll bring me. If it doesn't, you'll lie.”",
      choices: [
        { label: "Kneel and plant a second bulb beside hers", tone: "right", r: 2, qi: 20, trust: 5, msg: "She watched you work, then reached over and pressed your bulb a little deeper, exactly as she had hers." },
        { label: "Promise to bring her, and to lie if you must", tone: "demon", d: 2, qi: 18, affection: 6, msg: "She said that was the most honest promise she had heard in an age, and held your hand to the gate." },
        { label: "Water it from your gourd and mark the spot", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "farming", amount: 30 }, msg: "You set a white stone beside it, and she memorised the place with a sovereign's thoroughness." },
      ],
    },
  ],
};
