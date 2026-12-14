import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  linyue: [
    {
      id: "linyue_moss_bandages",
      minAffection: 0,
      look: "travel",
      title: "Moss for Bandages",
      text: "Halfway up the north trail, Lin Yue drops to her knees beside a wet rock and starts peeling grey-green moss into her sleeve. “Sorry, Senior Brother, this will only take a moment... When Brother and I were small we never had cloth. I packed his cuts with moss and tied them with grass. He said I would grow a forest on him one day.” She smiles at the moss. “It stops bleeding better than silk, you know. Nobody believes me.”",
      choices: [
        { label: "Kneel and help her fill her sleeve", tone: "right", r: 2, qi: 18, trust: 4, msg: "Your sleeves came back green to the elbow, and Lin Yue thanked you by name twice on the way down." },
        { label: "Promise to bleed only where she can reach", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She called you terrible, went pink to the ears, and walked very close to you for the rest of the trail." },
        { label: "Ask which mosses heal and which only look it", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 30 }, msg: "She named eleven mosses before the next bend and quizzed you on every one of them at supper." },
      ],
    },
    {
      id: "linyue_counting_song",
      minAffection: 0,
      look: "summer",
      title: "The Counting Song",
      text: "A summer stream runs loud beside the trail, and Lin Yue hums under her breath as she hops from stone to stone. When you ask, she flushes. “It's a counting song from the Azure Mist tea terraces. The pickers sang it to keep time. Fairy Yun Xi taught me to take a pulse by it: one line, ten beats.” She hums the first line again. “Su Tang sings it so badly the bees leave. Please don't tell her I said so.”",
      choices: [
        { label: "Ask her to teach you the words", tone: "right", r: 2, qi: 22, affection: 3, trust: 2, msg: "By the next ridge you could sing the first verse, and she said your pulse kept perfect time." },
        { label: "Hold out your wrist and dare her to count it", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She counted, lost her place, started again, and pretended the stream was too loud to hear." },
        { label: "Walk beside her and breathe to the tune", tone: "neutral", qi: 26, trust: 3, skillXp: { skill: "vitality", amount: 25 }, msg: "You walked in step with her humming, and your breath settled into the same slow measure as hers." },
      ],
    },
    {
      id: "linyue_stolen_honey",
      minAffection: 35,
      title: "The Stolen Honey",
      text: "Rain drives you both under the eaves of a roofless shrine, where a cracked offering bowl still holds a few dead petals. Lin Yue stares at it a long while. “I stole from a shrine once. I was eight. Brother had a fever and we had no money, so I took a jar of honey from the altar.” She twists her sleeve. “I left my only hair ribbon in its place. Fairy Yun Xi never knew. I still pray to that god every new moon, to say sorry.”",
      choices: [
        { label: "Tell her a god would rather the fever broke", tone: "right", r: 3, qi: 20, trust: 5, msg: "She let out a breath she seemed to have held for eleven years, and leaned on your shoulder until the rain passed." },
        { label: "Admit you would have stolen the altar as well", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She laughed so hard at the thought that she had to sit down on the shrine step, and forgot to feel guilty." },
        { label: "Leave an offering in the bowl together", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "You set two pressed flowers from her sleeve in the bowl, and she said the god looked less disappointed already." },
      ],
    },
    {
      id: "linyue_grave_flowers",
      minAffection: 60,
      title: "Flowers She Stopped Choosing",
      text: "At sunset you sit on a warm ledge above the valley, and Lin Yue picks at the wild asters by her knee. “When I was little, every fever could have been the last one. So I chose the flowers for my own grave. Asters, because they bloom late.” She lays one on your palm. “I changed my mind every spring. Since I came up your stair, I haven't chosen any.” Her voice drops. “I keep picking flowers for you instead, {name}.”",
      choices: [
        { label: "Tuck the aster in her hair: many springs to come", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She touched the flower in her hair all the way home, as if checking it was still really there." },
        { label: "Forbid her ever to choose grave flowers again", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She laughed, then went very quiet, and held your hand the whole way down without saying a word." },
        { label: "Press the aster in your book to keep it", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "She watched you press it between two pages and said it was the most healer-like thing you had ever done." },
      ],
    },
  ],

  waner: [
    {
      id: "waner_peach_stones",
      minAffection: 0,
      title: "An Orchard of Evidence",
      text: "Ye Wan'er spits a peach stone into her palm, crouches by the trail and presses it into the soft earth with one painted nail. You have seen her do this before. “Every peach I steal, I plant the stone~” she purrs. “The first was from Father's table, when I was five. He had me whipped, so I planted it under his window where he'd have to look at it.” She dusts off her hands. “It grew. He hated that tree. I adore it.”",
      choices: [
        { label: "Water the stone from your gourd", tone: "right", r: 1, qi: 20, trust: 4, msg: "She called you a sentimental saint, then watched, oddly quiet, until the earth had drunk every drop." },
        { label: "Ask whose window this one is meant to haunt", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She said yours, delighted, and made you promise to watch it grow for a thousand years." },
        { label: "Ring the spot with stones so no one treads on it", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 25 }, msg: "She declared it the first act of a very long play and appointed you its gardener." },
      ],
    },
    {
      id: "waner_wedding_review",
      minAffection: 0,
      look: "festival",
      title: "A Wedding, Reviewed",
      text: "Far below the ridge a mortal wedding winds through a village, red sedan, drums and all. Wan'er sits on a boulder like a woman with a very good seat. “In Father's house a sister married every season. I sat on the roof and graded them~” She points with her fan. “The groom is dull. The bride is pretending. But watch her little sister by the gate: crying since the drums began. She's the real lead. Nobody ever notices the real lead.”",
      choices: [
        { label: "Ask whether anyone noticed her on the roof", tone: "right", r: 2, qi: 18, trust: 4, msg: "Wan'er did not answer, but she let you sit close and stopped grading the procession." },
        { label: "Tell her you only ever watch the real lead", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She snapped her fan shut, pleased beyond words, and spent the walk home pretending not to be." },
        { label: "Watch the procession to the end with her", tone: "neutral", qi: 26, affection: 3, trust: 2, msg: "You watched until the drums faded, and she reviewed every guest in a whisper meant only for you." },
      ],
    },
    {
      id: "waner_painted_fan",
      minAffection: 35,
      title: "The Painted Fan",
      text: "Mist pours over the ridge until there is nothing but grey and the click of Wan'er's fan. She stops, turning it in her hand. “Everyone thinks I stole this. I let them.” The paint on its ribs is old and flaking. “A travelling troupe played at Father's house when I was seven. The woman who played the villainess found me backstage and gave it to me. She said the villain always gets the best lines.” A small smile. “Gave it. Nobody ever gave me anything.”",
      choices: [
        { label: "Tell her the actress chose her heir well", tone: "right", r: 2, qi: 20, trust: 5, msg: "She tucked the fan against her heart and did not tease you once until the mist lifted." },
        { label: "Say every gift she gets from now on is yours", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She warned you to be careful with promises, then walked close enough that her sleeve brushed yours all afternoon." },
        { label: "Offer to restore the flaking paint", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She agreed only if you did it yourself, and supervised every stroke of the cracked plum branch." },
      ],
    },
    {
      id: "waner_rehearsal",
      minAffection: 60,
      look: "winter",
      title: "The Scene She Rehearsed",
      text: "Snow falls on the high ledge without a sound. Wan'er has let her fan hang from her wrist, which she never does. “As a girl I practised my death scene in the mirror. Every villainess dies, so I meant to die beautifully~” She laughs, thinly. “I had the fall perfect. I never once rehearsed growing old.” She tucks a cold hand into your sleeve. “Teach me that one, {name}. I want the front row for every year of it.”",
      choices: [
        { label: "Promise her every year of it, one at a time", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She said nothing clever all the way home, and kept her hand in your sleeve the whole time." },
        { label: "Tell her she will never get a death scene now", tone: "demon", d: 3, qi: 26, affection: 6, msg: "She shivered, not from the cold, and called it the best review her life had ever received." },
        { label: "Brush the snow from her hair and walk on", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "You walked home slowly while she rehearsed being an old woman complaining about the cold, badly and happily." },
      ],
    },
  ],

  qingxue: [
    {
      id: "qingxue_icicle_swords",
      minAffection: 0,
      look: "winter",
      title: "Swords of Ice",
      text: "Icicles hang from a pine above the winter trail. Su Qingxue snaps one off, weighs it and trims its edge with two fingers of frost. “Point one: Azure Peak did not waste steel on children. Point two: we trained with these.” She cuts a falling twig cleanly in half. “In my first winter I broke three hundred and twelve. Elder Pei made me count each one aloud.” A pause. “I miscounted once. I still remember which one.”",
      choices: [
        { label: "Snap an icicle and ask for the first form", tone: "right", r: 2, qi: 20, trust: 4, msg: "She corrected your grip four times, very coldly, and seemed to enjoy every one of them." },
        { label: "Tease that she is still counting it now", tone: "demon", d: 1, qi: 22, affection: 5, msg: "She informed you that she was not, and then admitted, stiffly, that it was number two hundred and six." },
        { label: "Spar a few exchanges with icicle blades", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "might", amount: 30 }, msg: "Both blades shattered on the third exchange, and she declared it a draw with visible reluctance." },
      ],
    },
    {
      id: "qingxue_candied_hawthorn",
      minAffection: 0,
      look: "festival",
      title: "Candied Hawthorn",
      text: "The trail drops past a mortal village holding its market fair, where a man sells candied hawthorn on sticks. Su Qingxue walks past without looking. Too quickly. “Point one: Azure Peak forbids sweets. Sugar is a softness the sword does not need.” Her eyes slide back to the stall. “Point two: I have never tasted one. Point three: I do not wish to, Sect Master {surname}, so you may stop smiling.”",
      choices: [
        { label: "Buy two and hand her one without a word", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "She ate it in four precise bites, then asked, very quietly, whether anyone sold them near Cloudpeak." },
        { label: "Eat one slowly right in front of her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She lasted eleven steps before taking it out of your hand, and refused to discuss the matter further." },
        { label: "Point out that no Alliance elder is watching", tone: "neutral", qi: 24, trust: 4, msg: "She weighed the point carefully, bought one herself, and called it an inspection of local goods." },
      ],
    },
    {
      id: "qingxue_grass_ring",
      minAffection: 35,
      title: "The Grass Ring",
      text: "Where a stream cuts the trail, Su Qingxue sits on the bank and plaits three blades of grass without seeming to notice. “My mother tied one of these on my wrist before she put the lid on the well. For luck, she said.” The ring is finished. She looks at it. “The elders threw it in the brazier my first night at Azure Peak. Attachments dull the blade. Point two: I did not cry. Point three: I have regretted point two for sixteen years.”",
      choices: [
        { label: "Hold out your wrist and let her tie it there", tone: "right", r: 3, qi: 22, trust: 5, msg: "She tied it with a sword-knot that would not slip, and did not look at you once while she did it." },
        { label: "Tell her to cry now, where no elder can see", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She did not cry, but she let you hold her by the stream until the sun had moved a hand's width." },
        { label: "Plait a ring of your own and set both afloat", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "The two rings drifted downstream together, and she watched them until they were out of sight." },
      ],
    },
    {
      id: "qingxue_schoolhouse",
      minAffection: 60,
      title: "A School Without Elders",
      text: "Dusk on the high pass, and the first flakes of the year settle on Su Qingxue's sleeve without melting. She does not brush them off. “I have a hope. I have told no one. Point one: a village with no sect. Point two: a schoolhouse, small. I would teach the children the first three forms and nothing about destiny.” She turns to you, and for once she numbers nothing. “I would like you to visit it. Often. Perhaps not only visit.”",
      choices: [
        { label: "Offer to raise the schoolhouse with your own hands", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She said it would need a sturdy roof, and talked about window shutters all the way down the pass." },
        { label: "Tell her you never meant to only visit", tone: "demon", d: 2, qi: 22, affection: 6, msg: "Her ears went scarlet, and she walked the rest of the pass with her shoulder pressed to yours." },
        { label: "Ask what the first lesson would be", tone: "neutral", qi: 30, affection: 3, trust: 2, msg: "She said it was how to fall in snow without fear, demonstrated, and pulled you down with her." },
      ],
    },
  ],

  shenlian: [
    {
      id: "shenlian_bitter_root",
      minAffection: 0,
      title: "A Year of Bitter Roots",
      text: "Shen Lian stops at a bank of ferns, digs out a knotted root with her thumbnail and holds it out to you. “Chew. Don't swallow, child.” It is unspeakably bitter. She watches your face with clinical delight. “Ling Su made me taste every herb in the Sanctuary raw for a year. I lost all taste for sweetness for a season, and never got my love of honey back.” She bites the root herself. “Best year of my life. Breathe through your nose.”",
      choices: [
        { label: "Chew it to the end without pulling a face", tone: "right", r: 2, qi: 20, trust: 4, msg: "She took your pulse afterwards, purely for science, and said you had the tongue of an apothecary." },
        { label: "Tell her she owes you something sweet for that", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She produced a candied lotus seed from nowhere and fed it to you herself, without any hurry at all." },
        { label: "Ask what the root is good for", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 30 }, msg: "It cleared stagnant liver qi, she said, and then lectured you happily on its seven preparations." },
      ],
    },
    {
      id: "shenlian_goat_propriety",
      minAffection: 0,
      look: "summer",
      title: "A Goat Named Propriety",
      text: "From the ridge you can see a border village baking in the summer sun, goats scattered over its terraces. Shen Lian snorts. “I cured a headman's son down there, my second year in exile. He paid me with a goat.” She shades her eyes. “It followed me through three villages and ate my notes twice. I named it Propriety: stubborn, useless, always underfoot.” A pause. “I wept when I sold it. Don't you dare repeat that, little Sovereign.”",
      choices: [
        { label: "Ask gently what became of the goat", tone: "right", r: 1, qi: 18, affection: 3, trust: 3, msg: "She admitted she had sold it to a kind widow, and looked in on it every spring for years." },
        { label: "Promise to tell every elder in the Alliance", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She threatened to put something dreadful in your next tonic, and laughed all the way to the next bend." },
        { label: "Suggest the sect keep a goat in its honour", tone: "neutral", qi: 20, stones: 20, msg: "She called it the worst idea you had ever had, and that evening began choosing names." },
      ],
    },
    {
      id: "shenlian_dyers_daughter",
      minAffection: 35,
      title: "The Dyer's Daughter",
      text: "Rain hammers the pine you shelter under, and Shen Lian wrings out her emerald sleeve. Green runs onto her wrist. “Cheap dye. My father would have been ashamed.” She studies the stain. “He was a dyer in a river town. My first furnace was his indigo vat; I could judge its heat by hand before I could read.” She wipes her wrist clean. “The Sanctuary took me at twelve. He never once came to see what I became.”",
      choices: [
        { label: "Say she keeps a fire he would have been proud of", tone: "right", r: 2, qi: 22, trust: 5, msg: "She called you a sentimental child, then rested her stained hand on your arm until the rain stopped." },
        { label: "Take her stained wrist and read its heat yourself", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She told you drily that her pulse was not a fit subject for study, and did not pull away." },
        { label: "Ask her to teach you to judge heat by hand", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 25 }, msg: "She held your palm over a rain-cooled stone and a sun-warmed one until you could tell them blind." },
      ],
    },
    {
      id: "shenlian_first_winter",
      minAffection: 60,
      look: "winter",
      title: "The First Winter",
      text: "Snow lies thick on the ruined watchtower where you stop to rest, and Shen Lian is quiet for a long time. “My first winter in exile, a little girl in a border village coughed herself to death. Mei, she was called. Six.” Her breath smokes. “I knew a formula that might have saved her. Gu Wen had the pill. I was too proud to write to him.” She pulls your cloak around you both. “I teach how to tell the dying. I learned it from her mother's face.”",
      choices: [
        { label: "Hold her and let the silence say it", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She leaned into you and did not make a single joke until the snow stopped falling." },
        { label: "Tell her that pride is yours to carry now", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She laughed softly, called you an arrogant child, and laced her cold fingers through yours." },
        { label: "Ask whether she ever wrote to Gu Wen after", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "She said she wrote to him every winter since, insults on top and her best formula underneath." },
      ],
    },
  ],

  ruoxi: [
    {
      id: "ruoxi_ninety_one_steps",
      minAffection: 0,
      title: "Ninety-One Steps",
      text: "An old stone stair climbs the ridge, worn hollow in the middle. Bai Ruoxi takes it at a run, counting under her breath, and waits for you at the top. “Ninety-one.” She is not out of breath. “The Bai clan stair had three hundred and four. Grandmother made me run it every dawn with a bucket of snow on my head. Spill, start again.” She looks down the stair. “I spilled for two years. Then never. Again?”",
      choices: [
        { label: "Run it again beside her, matching her pace", tone: "right", r: 2, qi: 20, trust: 4, msg: "She counted both your breaths aloud and said, grudgingly, that yours were acceptable." },
        { label: "Run it again with her on your back", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She called it an insult the whole way up, and did not once ask to be put down." },
        { label: "Balance a full gourd on your head and try it", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "ironbody", amount: 30 }, msg: "You spilled on step sixty, and she made you start again, which she seemed to find deeply satisfying." },
      ],
    },
    {
      id: "ruoxi_boar_tusk",
      minAffection: 0,
      look: "battle",
      title: "The Boar Tusk",
      text: "A spirit boar bursts from the brush, sees Bai Ruoxi, and thinks better of it. She watches it go with something close to fondness. “First real fight. Age nine. A tusked boar in the larch woods behind the clan hall.” She runs her tongue over a back tooth. “Broken spear. Lost a tooth. Won.” From her collar she draws a yellowed tusk on a cord. “Kept this. Never found the tooth. Grandmother called it a fair trade.”",
      choices: [
        { label: "Ask her to show you the broken-spear grip", tone: "right", r: 2, qi: 18, trust: 4, msg: "She showed you in three moves and said, almost kindly, that you would have lost the tooth too." },
        { label: "Run the boar down and bring her its tusk", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She told you it was a poor second tusk, and then strung it on the cord beside the first." },
        { label: "Track the boar a while to see where it runs", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "hunting", amount: 30 }, msg: "It led you both to a spring of sweet water, and she drank as if she had earned it." },
      ],
    },
    {
      id: "ruoxi_rematch_owed",
      minAffection: 35,
      title: "The Rematch Owed",
      text: "A pine has fallen across the trail in last night's storm. Bai Ruoxi sits on it and does not get up. “One loss I have never marked on any wall. Age twelve. Grandmother. Four exchanges.” She stares at her hands. “She said, next winter, again. She died before the snow came.” Her jaw works. “Every rematch since is that one. Qin Shuang. You. All of it.” She stands, abruptly. “I do not say this to people. Do not make it soft.”",
      choices: [
        { label: "Say nothing; sit beside her on the trunk", tone: "right", r: 3, qi: 22, trust: 5, msg: "You sat until the wind turned, and she bumped your shoulder once, hard, which from her was a speech." },
        { label: "Tell her to take her rematch from you, now", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She fought you on the trail until neither of you could lift an arm, and walked home lighter." },
        { label: "Clear the fallen pine with her, side by side", tone: "neutral", qi: 24, affection: 2, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "Two strikes each and the trunk rolled off the ridge; she counted the pieces and seemed satisfied." },
      ],
    },
    {
      id: "ruoxi_kitchen_door",
      minAffection: 60,
      look: "winter",
      title: "The Kitchen Door",
      text: "Snow on the high ledge, and the far north lost in white. Bai Ruoxi looks that way a long time. “Aunt Hu. The clan cook. She fed me dumplings at the kitchen door whenever I was punished. Which was always.” Her breath smokes. “I left Frostveil without a word to her. Regret one.” She turns to you. “One day I want to go back. Not to the hall. To the kitchen door. With you. Not behind me. Beside.”",
      choices: [
        { label: "Promise to stand beside her at that door", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She nodded once, as if a treaty had been sealed, and did not let go of your sleeve on the way down." },
        { label: "Say you will march her through the front door", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She laughed, short and fierce, and said the elders would choke, and that she would like to watch." },
        { label: "Ask her how Aunt Hu folded the dumplings", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "She showed you in the snow with gloved fingers, eighteen pleats, and made you practise until you had it." },
      ],
    },
  ],

  qingcheng: [
    {
      id: "qingcheng_pricing_view",
      minAffection: 0,
      title: "Pricing the View",
      text: "At the lookout the whole valley lies open: terraces, rivers and a dozen mortal villages. Gu Qingcheng studies it the way other women study jewellery. “A habit, Sect Master. At fourteen I had to know the price of every gift that came to the Empress's door. Silk by touch, jade by sound, men by their shoes.” She tilts her head. “This view? Priceless. Which only means no one has been foolish enough to sell it yet.”",
      choices: [
        { label: "Tell her some things should stay unpriced", tone: "right", r: 2, qi: 20, trust: 4, msg: "She conceded with a small bow, and noted it was the first argument she had lost all season." },
        { label: "Ask what price she would put on your shoes", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She looked down, then up, very slowly, and said she would need a much closer inspection." },
        { label: "Ask which village down there is worth backing", tone: "neutral", qi: 16, stones: 30, msg: "She named two, gave three reasons for each, and her advice later earned the sect a tidy sum." },
      ],
    },
    {
      id: "qingcheng_candied_plum",
      minAffection: 0,
      title: "One Candied Plum",
      text: "Gu Qingcheng rinses her hands in a cold stream and shows you the hard callus on her middle finger. “Nine years of copying ciphers by lamplight. It never softened.” She dries her hand on her sleeve. “In all that time I took one payment of my own. A maid asked me to copy out a love letter in a scholar's hand. She paid me one candied plum.” A faint smile. “Best fee I ever charged. She married him, I heard.”",
      choices: [
        { label: "Say the letter was worth far more than a plum", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "She agreed she had undercharged badly, and seemed rather pleased about it all afternoon." },
        { label: "Ask her to write one for you, same fee", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She said her rates had risen since, and that you could begin paying them on the walk home." },
        { label: "Ask her to show you the scholar's hand", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She wrote it in the mud with a twig, perfectly, then smudged it out before anyone else could read it." },
      ],
    },
    {
      id: "qingcheng_open_cage",
      minAffection: 35,
      title: "The Open Cage",
      text: "Finches nest in the broken rafters of a hillside shrine, and Gu Qingcheng stops to watch them. “The Patriarch gave me a songbird once. A golden cage, very fine. The kind of gift one gives a possession.” She is quiet a moment. “The night I left, I opened its door. It would not fly. It had never learned how.” Her fingers tighten on her sleeve. “I had no time. I left the door open and walked out. I still wonder whether it ever did.”",
      choices: [
        { label: "Tell her she learned, and so might the bird", tone: "right", r: 3, qi: 22, trust: 5, msg: "She said nothing to that, but stood with you watching the finches until the light turned gold." },
        { label: "Say you would have taken the cage and his hand", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Her laugh was low and pleased, and she told you she would hold you to the hand." },
        { label: "Scatter grain for the finches before you go", tone: "neutral", qi: 26, affection: 2, trust: 3, msg: "The finches came down to eat, and she counted them under her breath like a ledger she liked." },
      ],
    },
    {
      id: "qingcheng_blank_page",
      minAffection: 60,
      look: "festival",
      title: "The Blank Page",
      text: "Lanterns rise from the villages below for the autumn festival, and Gu Qingcheng watches them from the ledge, a cup of amber wine in her hand. “I keep one ledger for myself. Debts, favours, grudges. Every page full.” She turns the cup slowly. “The last page I have never written on. I kept it for something I could not price.” Her shoulder settles against yours. “I believe I finally know what goes on it.”",
      choices: [
        { label: "Ask her to leave it blank, and simply stay", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She set down her cup and stayed exactly where she was until the last lantern drifted out of sight." },
        { label: "Tell her to write your name and nothing else", tone: "demon", d: 3, qi: 26, affection: 6, msg: "She took a brush from her sleeve, wrote it on the spot, and showed you the page as if daring you to object." },
        { label: "Refill her cup and watch the lanterns", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "You watched until the sky went dark, and she did not once reach for her abacus or her ledger." },
      ],
    },
  ],
};
