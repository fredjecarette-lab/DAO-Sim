import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  liuqing: [
    {
      id: "liuqing_auntie_jiu_brows",
      minAffection: 15,
      look: "summer",
      title: "Auntie Jiu's Brows",
      text: "A stream on the ridge pools still as a mirror, and Liu Qing kneels to check her brows in it, licking a fingertip to smooth one. “On the boat old Auntie Jiu painted every girl's brows the same willow-leaf shape. Twenty faces, one frown.” A soft hum. “At fourteen I plucked mine into an arch she'd never drawn. Two nights in the hold for it.” She admires the reflection. “Worth every hour, patron. Shall we say I've drawn my own face ever since?”",
      choices: [
        { label: "Tell her the arch suits her far better than willow", tone: "right", r: 1, qi: 16, affection: 4, msg: "She pretended not to be pleased, and touched her brow twice more before the next bend." },
        { label: "Wet your thumb and smooth her brow yourself", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She held quite still under your thumb and told you, very softly, that Auntie Jiu had never been so thorough." },
        { label: "Ask what else Auntie Jiu taught the girls", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "Ink for brows, rouge for lies and silence for everything else, she said, and laughed at the third." },
      ],
    },
    {
      id: "liuqing_cannot_swim",
      minAffection: 45,
      look: "travel",
      title: "A Girl Who Can Swim",
      text: "Spring rain has swollen the stream at the ford, and Liu Qing stops at the first stepping stone with her skirts gathered and does not move. “Eighteen years on a river, patron, and I cannot swim a stroke.” She says it lightly; her knuckles are white. “Madam Rong forbade it. A girl who can swim is a girl who can leave. Uncle Pei offered to teach me once, and she docked his wages a month.” A hum. “Shall we say I've never forgiven water for it?”",
      choices: [
        { label: "Take her hand and cross the stones with her", tone: "right", r: 2, qi: 18, trust: 5, msg: "She crossed every stone without looking down, and only let go of your hand on the far bank, slowly." },
        { label: "Sweep her up and carry her through the water", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She protested in three elegant sentences and wound her arms round your neck before the second." },
        { label: "Offer to teach her in a calm pool this summer", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "vitality", amount: 25 }, msg: "She considered it for a full bend of the trail, then asked whether the lessons came with a fee." },
      ],
    },
    {
      id: "liuqing_washing_stones",
      minAffection: 75,
      title: "The Washing Stones",
      text: "Below the ridge, village women beat linen on the river stones, and Liu Qing watches the oldest of them a long while. “On the boat, when a girl's face grew tired, they sent her to the washing stones. Sister Hong had the finest voice on the river. At thirty-two she scrubbed my sleeves.” Her own voice stays light. “I'm thirty-one, my dear. I've been counting since I was twelve.” She turns from the river. “It isn't the work I fear. It's the day nobody looks up when I walk in.”",
      choices: [
        { label: "Tell her you look up every time she walks in", tone: "right", r: 2, qi: 20, affection: 5, trust: 2, msg: "She laughed at the flattery, then stopped laughing and held your sleeve all the way down to the next pine." },
        { label: "Say no room she rules will ever dare look away", tone: "demon", d: 2, qi: 24, affection: 3, trust: 3, msg: "Her eyes glittered at that, and she walked the rest of the ridge as if the whole valley were her audience." },
        { label: "Ask what became of Sister Hong", tone: "neutral", qi: 18, affection: 2, trust: 4, msg: "Liu Qing had quietly paid her rent for six years, she admitted, and made you swear never to tell her." },
      ],
    },
    {
      id: "liuqing_incense_unwatched",
      minAffection: 90,
      look: "winter",
      title: "Incense Unwatched",
      text: "Snow lies on the ruined shrine at the crest, and a pilgrim's incense stick burns down to ash while you sit beside it. Liu Qing only notices when the last thread of smoke goes out, and she stares at it. “On the boat every hour with a guest was one stick. I learned to watch the ember without turning my head.” She touches the cold ash. “I haven't watched one once with you, my dear. I didn't know I could stop.” A soft hum. “Light another?”",
      choices: [
        { label: "Light another and sit with her until it burns out", tone: "right", r: 2, qi: 22, affection: 6, msg: "Neither of you watched it, and the ash had long gone cold when she finally lifted her head from your shoulder." },
        { label: "Tell her she will never count your hours again", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "She hummed that it was a very possessive thing to say, and that she would hold you to every word." },
        { label: "Snap a stick in two and hand her the longer half", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "She lit both halves together and declared that the shrine owed the pair of you a far better bargain." },
      ],
    },
  ],

  fengzhi: [
    {
      id: "fengzhi_hawthorn_stick",
      minAffection: 15,
      look: "festival",
      title: "One Stick of Hawthorn",
      text: "A peddler has carried his tray of candied hawthorn up to the crest for the pilgrims, and Feng Zhi studies it the way she studies a treaty. “We know the tariff on ten thousand carts of hawthorn. Three coppers a cart in autumn, five in spring.” She taps her jade seal against her lips. “We have never once bought a single stick. A servant always paid.” She holds out a silver tael to the astonished peddler. “Is this too much? Do not tell Us. We would rather not know.”",
      choices: [
        { label: "Pay the peddler in coppers and hand her the stick", tone: "right", r: 1, qi: 16, affection: 4, msg: "She ate it with great dignity and a sticky chin, and decreed the peddler exempt from her hawthorn tariff." },
        { label: "Let her overpay, then tease her about it for a li", tone: "demon", d: 2, qi: 18, affection: 3, trust: 2, msg: "She endured it in regal silence, then taxed you one bite of hawthorn for every joke." },
        { label: "Show her how to haggle him down to two coppers", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "She haggled with terrifying grace, paid one copper, and the peddler thanked her for the honour." },
      ],
    },
    {
      id: "fengzhi_nurse_wen",
      minAffection: 45,
      look: "travel",
      title: "Nurse Wen's Stipend",
      text: "In the village below an old woman sits on her doorstep shelling beans, and Feng Zhi slows to watch her hands. “Nurse Wen had hands like those. When the barge left, she threw her own winter coat aboard.” She drops the ‘We’ without seeming to notice. “Every month since, a stipend reaches her in the capital through three merchants who think it comes from a temple. My brothers would use her if they knew.” She walks on. “A kindness they can trace is a hostage. So I am kind invisibly.”",
      choices: [
        { label: "Promise to keep her secret as well as she does", tone: "right", r: 2, qi: 18, trust: 5, msg: "She inclined her head, a princess accepting an oath, and then said ‘Thank you’ like a girl." },
        { label: "Say your court would guard Nurse Wen openly", tone: "demon", d: 2, qi: 22, affection: 3, trust: 3, msg: "She weighed it like a move on the board, then smiled slowly at the thought of her brothers trying." },
        { label: "Ask whether she kept the coat", tone: "neutral", qi: 16, affection: 3, trust: 2, msg: "It hangs in her observatory wardrobe, she admitted, three sizes too small and never once lent to anyone." },
      ],
    },
    {
      id: "fengzhi_stone_behind",
      minAffection: 75,
      title: "The Stone Behind Us",
      text: "Autumn wind shakes acorns onto the slate roof of a hillside shrine, each landing with a small hard click, and Feng Zhi flinches at every one. “My father did not look up when the exile was read. He was at his own board.” She speaks very evenly. “I bowed and turned to go, and before I reached the door I heard him place his next stone. Click.” Her seal is still in her fingers. “I have never borne a stone played behind my back since. Walk on the roof side, please.”",
      choices: [
        { label: "Walk on the roof side so she hears only your steps", tone: "right", r: 2, qi: 22, affection: 4, trust: 3, msg: "You walked between her and the shrine, and she did not flinch again until the clicks fell far behind." },
        { label: "Tell her one day he will hear her stone played", tone: "demon", d: 2, qi: 26, trust: 4, msg: "She was silent a while, then said that was not a kind thought, and that she would keep it anyway." },
        { label: "Ask what move he played", tone: "neutral", qi: 20, affection: 2, trust: 4, msg: "A poor one, she said: a wasted stone on the edge, and she had never understood why that hurt worse." },
      ],
    },
    {
      id: "fengzhi_permitted_tired",
      minAffection: 90,
      look: "summer",
      title: "Permitted to Be Tired",
      text: "Late sun warms a grassy shoulder of the ridge, and Feng Zhi, who never sits on the ground, sits on the ground. She decrees nothing; she simply leans until her head rests on your shoulder. “Eight years, and no one has seen me tired. A tired princess is a rumour by noon and a revolt by spring.” Her eyes close. “I am very tired. I find I am only tired here, with you.” A long breath. “It is decreed that you stay still. That is the only decree today.”",
      choices: [
        { label: "Stay still and let her sleep in the sun", tone: "right", r: 2, qi: 24, affection: 6, msg: "She slept nearly an hour, and woke to inform you that she had not snored, which was a lie." },
        { label: "Draw her closer: she may rest only with you", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "She murmured that it was a monopoly and quite illegal, and did not move an inch away." },
        { label: "Fold your outer robe under her head", tone: "neutral", qi: 22, affection: 3, trust: 4, msg: "She took the robe home afterwards for laundering, she said, and did not return it for a week." },
      ],
    },
  ],

  yaoling: [
    {
      id: "yaoling_soup_funeral",
      minAffection: 15,
      look: "summer",
      title: "A Funeral for Soup",
      text: "The smell of mushroom broth drifts up from a woodcutter's hut, and Yao Ling stops dead on the path, nose wrinkled. “My first winter with legs, a noodle seller at the herb market gave me a bowl of that. He was being kind.” She sighs. “I took it to the willow by the canal and buried it properly, Sunlight. With a speech.” A pause. “He followed me. He cried at the speech. He never sold mushroom soup again, and now his grandson sells very good tofu.”",
      choices: [
        { label: "Ask to hear the funeral speech", tone: "right", r: 1, qi: 16, affection: 4, msg: "She gave it again from a tree stump, and a squirrel stayed to the very end with you." },
        { label: "Tease her that you rather like mushroom soup", tone: "demon", d: 2, qi: 18, affection: 3, trust: 2, msg: "She gasped, declared you a cannibal by association, and walked upwind of you for nearly a whole li." },
        { label: "Steer her upwind of the woodcutter's hut", tone: "neutral", qi: 14, affection: 2, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "Upwind she found wild garlic, and spent the rest of the walk telling you how tofu ought to be cooked." },
      ],
    },
    {
      id: "yaoling_too_small_yet",
      minAffection: 45,
      title: "Too Small Yet",
      text: "On a cliff path a girl with a basket stops at a small lingzhi, then leaves it and climbs on. Yao Ling watches her go, unusually still. “A hundred and thirty years ago an apprentice picker did that to me. Little thing, ten or so, scabby knees. She said, ‘Too small yet. Grow.’” A rustle in her hair. “Eighty years ago I heard that voice in the herb market and wandered into her path on purpose. She thinks she found me.” A finger to her lips. “Shen Lian doesn't know, Sunlight. She'd be unbearable.”",
      choices: [
        { label: "Promise to keep Shen Lian's secret", tone: "right", r: 2, qi: 18, trust: 5, msg: "She sealed the promise by tucking a leaf behind your ear, which she said was binding among lingzhi." },
        { label: "Threaten, grinning, to tell Shen Lian at supper", tone: "demon", d: 2, qi: 20, affection: 4, trust: 2, msg: "She chased you down half the ridge with a nettle and laughed so hard she had to sit in the ferns." },
        { label: "Ask whether the girl today will come back for it", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "foraging", amount: 25 }, msg: "Yao Ling whispered to the little lingzhi to grow quickly, just in case, and patted its cap twice." },
      ],
    },
    {
      id: "yaoling_silver_line",
      minAffection: 75,
      look: "summer",
      title: "The Silver Line",
      text: "On a very clear morning a thin silver line shows at the edge of the world, and Yao Ling insists it is the sea. “Three hundred years, and I've never seen it. Lingzhi can't grow near salt. It burns our roots.” She shades her eyes. “Shen Lian says I'd wilt in a week. I probably would.” Her toes curl into the moss. “I want to go anyway, Sunlight. Once. Put my feet in it and taste it and be a bit frightened.” She looks at you. “Would you hold my hand while I'm frightened?”",
      choices: [
        { label: "Promise to take her and hold her hand the whole time", tone: "right", r: 2, qi: 20, affection: 5, trust: 2, msg: "She made you hook little fingers on it, the human way, and checked twice that you had done it properly." },
        { label: "Say you'd carry her in if she lost her nerve", tone: "demon", d: 2, qi: 24, affection: 5, msg: "She squeaked, then admitted she would probably like that, and made you swear to carry her back out." },
        { label: "Suggest she take a pot of Cloudpeak soil along", tone: "neutral", qi: 18, affection: 2, trust: 4, skillXp: { skill: "farming", amount: 25 }, msg: "She thought it brilliant and began planning which soil, which pot and which seedling would come too." },
      ],
    },
    {
      id: "yaoling_keeping_pace",
      minAffection: 90,
      title: "Keeping Pace",
      text: "Crickets sing in the dark grass below the ridge, and Yao Ling takes your hand and presses two of your fingers to her wrist. “Count,” she whispers. You do. “Herb spirits have slow hearts. Shen Lian measured mine once: one beat to a human's three, like a tree in winter.” She smiles in the dark. “Since you, it's been catching up. It runs at your pace now, Sunlight. I think I'm becoming a person all the way through.” She doesn't let go. “Keep counting. I like it when you count.”",
      choices: [
        { label: "Keep counting, softly, until she falls asleep", tone: "right", r: 2, qi: 24, affection: 6, msg: "You lost count somewhere past a thousand, and she was asleep against you long before you stopped." },
        { label: "Kiss her wrist and count how fast it goes", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "Her pulse leapt so wildly she accused you of cheating and demanded that you start the count again." },
        { label: "Press her fingers to your own wrist in turn", tone: "neutral", qi: 22, affection: 3, trust: 4, msg: "She counted yours very seriously and announced that the two of you were exactly in step." },
      ],
    },
  ],

  xiuyin: [
    {
      id: "xiuyin_upside_down_kite",
      minAffection: 15,
      look: "summer",
      title: "The Upside-Down Kite",
      text: "Village children fly a paper kite off the ridge's windy shoulder, and Xiu Yin follows it with her eyes, counting its loops. “Teacher once built a kite shaped like a nine-point array. To read the wind, he said.” Her mouth twitches. “It wouldn't rise. Then a gust took it and it flew perfectly, upside down. Grandmother laughed until she sat down in the spring.” A pause. “I was seven. I laughed so hard I fell in after her.” Softer: “…Mm. Teacher wrote it up as a success.”",
      choices: [
        { label: "Ask her to help you build one that flies upside down", tone: "right", r: 1, qi: 16, affection: 4, skillXp: { skill: "scribing", amount: 25 }, msg: "She drew the plan on her knee before the next bend, corrected it twice, and smiled the whole time." },
        { label: "Bet her the children's kite flies better than his", tone: "demon", d: 1, qi: 18, affection: 3, trust: 2, msg: "She took the bet very seriously, lost it, and insisted the result was not statistically meaningful." },
        { label: "Point out that it read the wind, only backwards", tone: "neutral", qi: 14, trust: 4, msg: "She stared at you, then wrote ‘inverted reading’ in her notebook as if you had solved an old problem." },
      ],
    },
    {
      id: "xiuyin_speaking_in_time",
      minAffection: 45,
      look: "travel",
      title: "Speaking in Time",
      text: "A woodpecker drums on a dead pine, steady as a water clock, and Xiu Yin taps the rhythm on her flute without thinking. “When I was small I stammered. Badly. Whole sentences stuck behind my teeth.” She says it carefully, on the beat. “Teacher played a slow pulse on his flute and had me speak in time with it. One word to a beat.” Her ears colour. “I still count three in my head before a hard sentence. You've heard me pause.” She stops tapping. “I counted three before this one.”",
      choices: [
        { label: "Tell her you'll wait out every count she needs", tone: "right", r: 2, qi: 18, trust: 5, msg: "She said nothing at all, which from Xiu Yin was a very long and grateful answer." },
        { label: "Say now you'll know when she's about to be honest", tone: "demon", d: 2, qi: 20, affection: 4, trust: 2, msg: "She went scarlet and silent, then counted three, quite audibly, before telling you that was unfair." },
        { label: "Tap the woodpecker's rhythm back for her", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "You kept the beat on a pine root while she talked of array timing for a whole li without one pause." },
      ],
    },
    {
      id: "xiuyin_voice_in_pines",
      minAffection: 75,
      title: "The Voice in the Pines",
      text: "Wind roars through the pine grove on the north slope, low and long, and Xiu Yin stops with her eyes shut. “Teacher's voice was like that. Low. He laughed from somewhere under his ribs.” Her fingers tighten on her flute. “I have every line he wrote. Thousands of pages. I can copy his hand perfectly.” The wind fills the pause. “But I can't hear him any more. Not truly. His voice is wearing away like ink in rain.” Quietly: “…Mm. I'm frightened that one day it will be blank.”",
      choices: [
        { label: "Ask her to tell you one thing he used to say", tone: "right", r: 2, qi: 22, affection: 2, trust: 5, msg: "She told you three, in his cadence, and for a moment the pines seemed to say them back." },
        { label: "Tell her the living voice to listen to is yours", tone: "demon", d: 2, qi: 24, affection: 4, trust: 2, msg: "She looked at you a long time, then admitted, very quietly, that she had been listening to it for months." },
        { label: "Suggest she ask Xuan Ji to tell his stories aloud", tone: "neutral", qi: 20, affection: 2, trust: 4, msg: "She wrote it down at once, and that evening Grandmother talked of Song Heng until the lamp ran dry." },
      ],
    },
    {
      id: "xiuyin_what_hands_know",
      minAffection: 90,
      look: "winter",
      title: "What My Hands Know",
      text: "Frost silvers the ledges at dawn, and Xiu Yin's fingers are too stiff to play, so she tucks them, without asking, into your hand. “My hands are the only part of me that was never shy,” she says, studying them in yours. “They knew the flute before I could speak properly. They knew arrays before I could read.” Her ears go red, but she keeps going. “And they've wanted this since the gate. I only… caught up.” She doesn't let go. “That isn't technical. I've stopped pretending it's technical.”",
      choices: [
        { label: "Warm her fingers in both of yours", tone: "right", r: 2, qi: 24, affection: 6, msg: "When her fingers were warm she played a short tune, then put her hand straight back in yours." },
        { label: "Lace your fingers through hers and keep them", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "She let you, flute forgotten, and walked the whole ridge one-handed without a single complaint." },
        { label: "Offer her your gloves or your hand", tone: "neutral", qi: 22, affection: 3, trust: 4, msg: "She took the gloves, considered them gravely, and gave them back, choosing the hand." },
      ],
    },
  ],

  xuanji: [
    {
      id: "xuanji_little_tadpole",
      minAffection: 15,
      look: "summer",
      title: "Little Tadpole",
      text: "Village children shriek and splash in a pool below the falls, and Xuan Ji settles on a warm rock to watch them, fanning herself. “I taught swimming in the springs for a hundred years. One boy, Little Tadpole, sank eleven times in a single morning.” She sips from her flask. “He is Elder Fu now, of a sect in the south. White beard to his belt. When we meet he bows very correctly and goes pink to the ears.” A dry smile. “I fished him out by the topknot, young man. Twice.”",
      choices: [
        { label: "Wade in and help the smallest child float", tone: "right", r: 2, qi: 18, affection: 2, trust: 3, msg: "Xuan Ji watched from her rock and pronounced your technique adequate, which the children found very funny." },
        { label: "Ask whether she'd fish you out by the topknot", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She studied your hair thoughtfully and said it would depend entirely on how prettily you sank." },
        { label: "Ask who taught her to swim", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "fishing", amount: 25 }, msg: "Nobody, she said: she fell into the springs at four, and the water simply decided to keep her." },
      ],
    },
    {
      id: "xuanji_burnt_rice",
      minAffection: 45,
      title: "Burnt Rice",
      text: "Smoke and the smell of scorched rice drift from a charcoal burner's hut, and Xuan Ji sighs with deep sympathy. “Two hundred years, young man, and I cannot boil rice.” She pours from her flask before going on. “Song Heng cooked. Every meal for a hundred and forty years, humming. He taught me one soup, the one Xiu Yin likes, and nothing else.” She studies the smoke. “So I make that soup, and I burn everything else. Mm. Very few people know why the Matron dines out so often.”",
      choices: [
        { label: "Offer to cook for her when she stays at Cloudpeak", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "She accepted with great dignity, and reminded you that she would be judging the rice." },
        { label: "Tease her that the Matron has a weakness at last", tone: "demon", d: 2, qi: 22, affection: 4, trust: 2, msg: "She tapped your nose with her fan and said a woman her age was allowed one weakness, and this was not it." },
        { label: "Ask her to teach you the one soup", tone: "neutral", qi: 16, affection: 2, trust: 4, skillXp: { skill: "cooking", amount: 30 }, msg: "She recited it from memory, ingredient by ingredient, in a voice that was very nearly his." },
      ],
    },
    {
      id: "xuanji_cup_poured",
      minAffection: 75,
      title: "The Cup I Poured Them",
      text: "Cold drizzle beads on the bamboo of a roadside shelter, and Xuan Ji warms her hands on her cup without drinking. “When the envoys came for Song Heng, I poured them tea.” She says it very slowly. “I had never refused a guest. I didn't know how. They drank it at my table, thanked me, and took him out through the spring gate.” The rain fills the silence. “One of those cups sits on my shelf still. I've never washed it.” She looks at you. “Now you know why saying no came so hard.”",
      choices: [
        { label: "Take her cold hands and hold them", tone: "right", r: 2, qi: 22, affection: 4, trust: 3, msg: "She let you, and after a while she drank her tea and said it had steeped exactly long enough." },
        { label: "Ask, quietly, for those envoys' names", tone: "demon", d: 2, qi: 24, trust: 5, msg: "She gave you every name, slowly, and did not ask what you meant to do with them." },
        { label: "Suggest she break the cup at last", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "She thought about it for the rest of the walk, and said she might one day, but not yet." },
      ],
    },
    {
      id: "xuanji_without_title",
      minAffection: 90,
      look: "winter",
      title: "Just the Name",
      text: "Evening mist fills the valley until the ridge floats above it like a jetty, and Xuan Ji stands at its edge with her flask forgotten. “Matron, they call me. Grandmother. Elder Xuan. Two hundred years of titles.” She smiles into the mist. “Song Heng called me Ji'er, as if I were still thirty and running off with a sword. No one has said my name plainly in three years.” She turns, and for once pours nothing first. “I should like to hear it, young man. Just the name. From you.”",
      choices: [
        { label: "Say her name, quietly, and nothing more", tone: "right", r: 2, qi: 24, affection: 6, msg: "She closed her eyes as if tasting a tea she had not had in years, and asked you to say it again." },
        { label: "Call her Ji'er, boldly, as if it were yours", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "She went pink to the ears for the first time in a century and threatened you, very fondly, with her fan." },
        { label: "Say her name and pour her tea, for once", tone: "neutral", qi: 22, affection: 3, trust: 4, msg: "She took the cup in both hands, drank it without a word of criticism, and held it out for more." },
      ],
    },
  ],

  qinshuang: [
    {
      id: "qinshuang_eleven_names",
      minAffection: 15,
      title: "Eleven Names",
      text: "Hammers ring from a smithy in the village below, and Qin Shuang cocks her head at every stroke like a hound. “Broke eleven sabres on Haoran. Cracked on cue, every one.” She counts on her fingers. “Named them all. Spite. Spite Again. Grudge. Little Grudge. Thunderous Spite.” She frowns. “Ran out of ideas around seven. Eight was called Sabre.” Her hand drops to the hilt at her hip. “This one hasn't got a name yet. Not cracking it to find out. Don't you dare suggest one.”",
      choices: [
        { label: "Promise not to name it, and mean it", tone: "right", r: 1, qi: 16, trust: 4, msg: "She eyed you suspiciously for a whole li, then muttered that you could suggest one later, maybe." },
        { label: "Suggest she name it after you", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She went red, threatened to name it Idiot, and did not deny that she was considering it." },
        { label: "Ask which of the eleven she misses most", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "forging", amount: 25 }, msg: "Little Grudge, she admitted: the lightest of them, and it broke on the one day she was sure she'd win." },
      ],
    },
    {
      id: "qinshuang_thunder_collar",
      minAffection: 45,
      look: "winter",
      title: "Thunder in the Collar",
      text: "Frost has stiffened the ridge grass, and when Qin Shuang turns up her collar against the wind you glimpse tiny stitching inside it: a silver thundercloud, no bigger than a thumbnail. She snaps the collar down. “Grandmother Qin taught me. Needlework. Said a sabre hand's steady enough for anything.” She glares at the path. “One in every collar I own. Forty-odd.” A beat. “Ying Xue doesn't know. Bai Ruoxi doesn't know. If either of them finds out, I'll know who told.”",
      choices: [
        { label: "Ask her to stitch one into your collar", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, msg: "She scowled for a long time, then held out her hand for your robe without a word." },
        { label: "Admire it loudly enough to make her blush", tone: "demon", d: 2, qi: 20, affection: 4, trust: 2, msg: "She tackled you into a snowdrift to stop you, and kept a fistful of your collar long after." },
        { label: "Swear secrecy on your blade, Frostveil style", tone: "neutral", qi: 16, trust: 5, msg: "She made you say it twice, properly, then nodded once as if a treaty had been signed." },
      ],
    },
    {
      id: "qinshuang_rice_chest",
      minAffection: 75,
      title: "The Rice Chest",
      text: "Thunder grumbles far off over the eastern peaks, and Qin Shuang watches it with a look you haven't seen on her before. “Before the lightning hit me, I was scared of storms. Hid in Grandmother's rice chest. Twice.” She says it fast. “Seven years old. Came out of the healers loving thunder and holding a sabre like I was born with it.” She stares at her hand. “What if it's borrowed too? Like Haoran's luck. What if the sky takes it back, and I'm just the girl in the rice chest?”",
      choices: [
        { label: "Tell her the girl in the rice chest was brave too", tone: "right", r: 2, qi: 22, affection: 3, trust: 4, msg: "She said that made no sense, then thought about it, then held your sleeve until the thunder faded." },
        { label: "Say if the sky takes it, you'll take it back", tone: "demon", d: 2, qi: 26, affection: 4, trust: 3, msg: "She laughed, a startled crack of a laugh, and said it was the most arrogant promise she'd ever liked." },
        { label: "Point out that every lesson since was her own", tone: "neutral", qi: 20, affection: 2, trust: 5, skillXp: { skill: "might", amount: 25 }, msg: "She counted the scars on her knuckles one by one, and admitted that none of them came from the sky." },
      ],
    },
    {
      id: "qinshuang_said_quietly",
      minAffection: 90,
      look: "summer",
      title: "Said Quietly",
      text: "Dusk settles over a quiet meadow on the crest, and Qin Shuang has been silent for a whole li, which has never happened. At last she stops. “Everything I say comes out loud. Battle cries. Tallies. Insults.” She scuffs the grass. “Been practising one word quiet. In the empty arena. Every night for a month.” Her ears are already crimson. She doesn't look at you; then she does. “{name}.” Barely a breath. She swallows. “There. That's the whole thing.” A beat. “Don't you dare laugh.”",
      choices: [
        { label: "Say her name back, just as quietly", tone: "right", r: 2, qi: 24, affection: 6, msg: "She closed her eyes for a moment, then punched your shoulder very gently, which was its own kind of answer." },
        { label: "Tell her to say it again, closer", tone: "demon", d: 2, qi: 26, affection: 5, trust: 2, msg: "She did, stepping in until her forehead touched your shoulder, and the second time was quieter still." },
        { label: "Tell her it was well practised, and walk on with her", tone: "neutral", qi: 22, affection: 3, trust: 4, msg: "She walked the rest of the crest so close that your sleeves brushed, and did not shout once." },
      ],
    },
  ],
};
