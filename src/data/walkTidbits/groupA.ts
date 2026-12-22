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
        { label: "Kneel and fill her sleeve", tone: "right", r: 2, qi: 18, trust: 4, msg: "Your sleeves came back green to the elbow, and Lin Yue thanked you twice on the way down, by name both times." },
        { label: "“Then I’ll only bleed near you”", tone: "demon", d: 1, qi: 20, affection: 5, msg: "“That’s a terrible thing to say,” she whispered, pink to the ears, and walked so close her sleeve brushed yours all the way down." },
        { label: "Ask which mosses truly heal", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 30 }, msg: "She named eleven before the next bend, then quizzed you on every one over supper like a stern little elder." },
      ],
    },
    {
      id: "linyue_counting_song",
      minAffection: 0,
      look: "summer",
      title: "The Counting Song",
      text: "A summer stream runs loud beside the trail, and Lin Yue hums under her breath as she hops from stone to stone. When you ask, she flushes. “It's a counting song from the Azure Mist tea terraces. The pickers sang it to keep time. Fairy Yun Xi taught me to take a pulse by it: one line, ten beats.” She hums the first line again. “Su Tang sings it so badly the bees leave. Please don't tell her I said so.”",
      choices: [
        { label: "Learn the pickers’ song from her", tone: "right", r: 2, qi: 22, affection: 3, trust: 2, msg: "By the next ridge you had the first verse, and she swore your pulse kept better time than Su Tang’s ever had." },
        { label: "“Count mine, if you dare”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Her fingers found your wrist, lost the count at six, began again, and she blamed the stream for being too loud." },
        { label: "Breathe in time with her humming", tone: "neutral", qi: 26, trust: 3, skillXp: { skill: "vitality", amount: 25 }, msg: "Stone by stone your breath slowed into her measure, until the two of you crossed the stream on the same beat." },
      ],
    },
    {
      id: "linyue_stolen_honey",
      minAffection: 35,
      title: "The Stolen Honey",
      text: "Rain drives you both under the eaves of a roofless shrine, where a cracked offering bowl still holds a few dead petals. Lin Yue stares at it a long while. “I stole from a shrine once. I was eight. Brother had a fever and we had no money, so I took a jar of honey from the altar.” She twists her sleeve. “I left my only hair ribbon in its place. Fairy Yun Xi never knew. I still pray to that god every new moon, to say sorry.”",
      choices: [
        { label: "“The god would rather he lived”", tone: "right", r: 3, qi: 20, trust: 5, msg: "She let out a breath held for eleven years and leaned on your shoulder until the rain gave up." },
        { label: "“I’d have taken the altar too”", tone: "demon", d: 2, qi: 18, affection: 5, msg: "The picture undid her: she laughed until she had to sit on the shrine step, and forgot to feel guilty at all." },
        { label: "Leave an offering in the bowl", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "Two pressed flowers from her sleeve went into the cracked bowl. “He looks less disappointed already,” she said." },
      ],
    },
    {
      id: "linyue_grave_flowers",
      minAffection: 60,
      title: "Flowers She Stopped Choosing",
      text: "At sunset you sit on a warm ledge above the valley, and Lin Yue picks at the wild asters by her knee. “When I was little, every fever could have been the last one. So I chose the flowers for my own grave. Asters, because they bloom late.” She lays one on your palm. “I changed my mind every spring. Since I came up your stair, I haven't chosen any.” Her voice drops. “I keep picking flowers for you instead, {name}.”",
      choices: [
        { label: "Tuck the aster in her hair", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "All the way home she kept touching the flower, as if to check that it, and every spring after it, was still there." },
        { label: "“No more grave flowers. Ever.”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She laughed, then went very quiet, and held your hand the whole way down without a word." },
        { label: "Press the aster in your book", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "She watched you close it between two pages. “That’s the most healer-like thing you’ve ever done, Senior Brother.”" },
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
        { label: "Pour your gourd over the stone", tone: "right", r: 1, qi: 20, trust: 4, msg: "“Sentimental saint,” she sniffed, then watched, oddly quiet, until the earth had drunk every drop." },
        { label: "“Whose window is this one for?”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Yours~” she sang, delighted, and made you swear to watch it grow for a thousand years." },
        { label: "Ring the spot with stones", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 25 }, msg: "She declared it Act One of a very long play and appointed you its gardener, unpaid." },
      ],
    },
    {
      id: "waner_wedding_review",
      minAffection: 0,
      look: "festival",
      title: "A Wedding, Reviewed",
      text: "Far below the ridge a mortal wedding winds through a village, red sedan, drums and all. Wan'er sits on a boulder like a woman with a very good seat. “In Father's house a sister married every season. I sat on the roof and graded them~” She points with her fan. “The groom is dull. The bride is pretending. But watch her little sister by the gate: crying since the drums began. She's the real lead. Nobody ever notices the real lead.”",
      choices: [
        { label: "“Did anyone notice you up there?”", tone: "right", r: 2, qi: 18, trust: 4, msg: "Wan’er gave no answer, but she let you sit close and stopped grading the procession." },
        { label: "“I only ever watch the lead”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Her fan snapped shut. She was pleased beyond words, and spent the walk home pretending not to be." },
        { label: "Watch it to the last drum", tone: "neutral", qi: 26, affection: 3, trust: 2, msg: "Until the drums faded she reviewed every guest in a whisper meant only for you. The matchmaker fared worst." },
      ],
    },
    {
      id: "waner_painted_fan",
      minAffection: 35,
      title: "The Painted Fan",
      text: "Mist pours over the ridge until there is nothing but grey and the click of Wan'er's fan. She stops, turning it in her hand. “Everyone thinks I stole this. I let them.” The paint on its ribs is old and flaking. “A travelling troupe played at Father's house when I was seven. The woman who played the villainess found me backstage and gave it to me. She said the villain always gets the best lines.” A small smile. “Gave it. Nobody ever gave me anything.”",
      choices: [
        { label: "“She chose her heir well”", tone: "right", r: 2, qi: 20, trust: 5, msg: "The fan clicked shut against her heart, and not one barb left her lips until the mist lifted." },
        { label: "“Your gifts come from me now”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Careful with promises, darling~” After that she walked close enough for her sleeve to brush yours all afternoon." },
        { label: "Offer to restore the paint", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She agreed only if your own hand held the brush, and hovered over every stroke of the cracked plum branch." },
      ],
    },
    {
      id: "waner_rehearsal",
      minAffection: 60,
      look: "winter",
      title: "The Scene She Rehearsed",
      text: "Snow falls on the high ledge without a sound. Wan'er has let her fan hang from her wrist, which she never does. “As a girl I practised my death scene in the mirror. Every villainess dies, so I meant to die beautifully~” She laughs, thinly. “I had the fall perfect. I never once rehearsed growing old.” She tucks a cold hand into your sleeve. “Teach me that one, {name}. I want the front row for every year of it.”",
      choices: [
        { label: "Promise her every single year", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "Nothing clever passed her lips all the way home, and her hand stayed in your sleeve the whole time." },
        { label: "“No death scene for you now”", tone: "demon", d: 3, qi: 26, affection: 6, msg: "She shivered, and not from the cold. “The best review my life has ever had,” she breathed." },
        { label: "Brush the snow from her hair", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "You walked home slowly while she rehearsed being a cranky old woman complaining about the cold, badly and happily." },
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
        { label: "Ask her for the first form", tone: "right", r: 2, qi: 20, trust: 4, msg: "She corrected your grip four times, very coldly, and plainly enjoyed every one." },
        { label: "“You’re still counting it, aren’t you?”", tone: "demon", d: 1, qi: 22, affection: 5, msg: "“I am not.” Eleven steps later, stiffly: “It was two hundred and six.”" },
        { label: "Cross icicles with her", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "might", amount: 30 }, msg: "Both blades shattered on the third exchange. She declared it a draw, with visible reluctance." },
      ],
    },
    {
      id: "qingxue_candied_hawthorn",
      minAffection: 0,
      look: "festival",
      title: "Candied Hawthorn",
      text: "The trail drops past a mortal village holding its market fair, where a man sells candied hawthorn on sticks. Su Qingxue walks past without looking. Too quickly. “Point one: Azure Peak forbids sweets. Sugar is a softness the sword does not need.” Her eyes slide back to the stall. “Point two: I have never tasted one. Point three: I do not wish to, Sect Master {surname}, so you may stop smiling.”",
      choices: [
        { label: "Buy two and hand her one", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "Four precise bites and it was gone. Then, very quietly: did anyone sell them near Cloudpeak?" },
        { label: "Eat one slowly before her eyes", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She held out for eleven steps, then plucked it from your fingers and declared the matter closed." },
        { label: "“No elder is watching, you know”", tone: "neutral", qi: 24, trust: 4, msg: "She weighed the point, bought one herself, and logged it as an inspection of local goods." },
      ],
    },
    {
      id: "qingxue_grass_ring",
      minAffection: 35,
      title: "The Grass Ring",
      text: "Where a stream cuts the trail, Su Qingxue sits on the bank and plaits three blades of grass without seeming to notice. “My mother tied one of these on my wrist before she put the lid on the well. For luck, she said.” The ring is finished. She looks at it. “The elders threw it in the brazier my first night at Azure Peak. Attachments dull the blade. Point two: I did not cry. Point three: I have regretted point two for sixteen years.”",
      choices: [
        { label: "Offer your wrist for the ring", tone: "right", r: 3, qi: 22, trust: 5, msg: "She tied it with a sword-knot that would never slip, and did not once look at your face while she did." },
        { label: "“Cry now. No elder can see”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She did not cry. She did let you hold her by the stream until the sun had moved a hand’s width." },
        { label: "Set two rings afloat together", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "The rings drifted downstream side by side, and she watched until the current carried them out of sight." },
      ],
    },
    {
      id: "qingxue_schoolhouse",
      minAffection: 60,
      title: "A School Without Elders",
      text: "Dusk on the high pass, and the first flakes of the year settle on Su Qingxue's sleeve without melting. She does not brush them off. “I have a hope. I have told no one. Point one: a village with no sect. Point two: a schoolhouse, small. I would teach the children the first three forms and nothing about destiny.” She turns to you, and for once she numbers nothing. “I would like you to visit it. Often. Perhaps not only visit.”",
      choices: [
        { label: "Offer to raise its walls yourself", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "“It will need a sturdy roof,” she said, and talked about window shutters all the way down the pass." },
        { label: "“I never meant to only visit”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Point one,” she began, and found there was no point two. Her ears burned scarlet all the way down the pass, her shoulder against yours." },
        { label: "“What would the first lesson be?”", tone: "neutral", qi: 30, affection: 3, trust: 2, msg: "“How to fall in snow without fear.” She demonstrated at once, and pulled you down with her." },
      ],
    },
  ],

  shenlian: [
    {
      id: "shenlian_bitter_root",
      minAffection: 0,
      title: "A Year of Bitter Roots",
      text: "Shen Lian stops at a bank of ferns, digs out a knotted root with her thumbnail and holds it out to you. “Chew. Don't swallow, child.” It is unspeakably bitter. She watches your face with clinical delight. “Ling Su made me taste every herb in the Sanctuary raw for a year. For a season I could taste nothing sweet, and my love of honey never came back.” She bites the root herself. “Best year of my life. Breathe through your nose.”",
      choices: [
        { label: "Chew it without pulling a face", tone: "right", r: 2, qi: 20, trust: 4, msg: "She took your pulse afterwards, purely for science, and pronounced you the owner of an apothecary’s tongue." },
        { label: "“You owe me something sweet”", tone: "demon", d: 2, qi: 18, affection: 5, msg: "A candied lotus seed appeared from her sleeve, and she fed it to you herself, in no hurry at all." },
        { label: "“What is this root for?”", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 30 }, msg: "“Stagnant liver qi,” she said, and lectured happily through all seven of its preparations." },
      ],
    },
    {
      id: "shenlian_goat_propriety",
      minAffection: 0,
      look: "summer",
      title: "A Goat Named Propriety",
      text: "From the ridge you can see a border village baking in the summer sun, goats scattered over its terraces. Shen Lian snorts. “I cured a headman's son down there, my second year in exile. He paid me with a goat.” She shades her eyes. “It followed me through three villages and ate my notes twice. I named it Propriety: stubborn, useless, always underfoot.” A pause. “I wept when I sold it. Don't you dare repeat that, little Sovereign.”",
      choices: [
        { label: "“What became of Propriety?”", tone: "right", r: 1, qi: 18, affection: 3, trust: 3, msg: "Sold to a kind widow, she admitted, and visited every spring for years with a pocket of salt." },
        { label: "Swear to tell the whole Alliance", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She promised something dreadful in your next tonic, and laughed all the way to the next bend." },
        { label: "Name a sect goat after it", tone: "neutral", qi: 20, stones: 20, msg: "“The worst idea you have ever had,” she said. By evening she had a list of names." },
      ],
    },
    {
      id: "shenlian_dyers_daughter",
      minAffection: 35,
      title: "The Dyer's Daughter",
      text: "Rain hammers the pine you shelter under, and Shen Lian wrings out her emerald sleeve. Green runs onto her wrist. “Cheap dye. My father would have been ashamed.” She studies the stain. “He was a dyer in a river town. My first furnace was his indigo vat; I could judge its heat by hand before I could read.” She wipes her wrist clean. “The Sanctuary took me at twelve. He never once came to see what I became.”",
      choices: [
        { label: "“He’d be proud of your fire”", tone: "right", r: 2, qi: 22, trust: 5, msg: "“Sentimental child.” Her stained hand settled on your arm all the same, and stayed until the rain stopped." },
        { label: "Read the heat in her wrist", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“My pulse is not a fit subject for study,” she said drily, and did not pull away." },
        { label: "Learn to judge heat by hand", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 25 }, msg: "She held your palm over a rain-cooled stone, then a sun-warmed one, until you could tell them blind." },
      ],
    },
    {
      id: "shenlian_first_winter",
      minAffection: 60,
      look: "winter",
      title: "The First Winter",
      text: "Snow lies thick on the ruined watchtower where you stop to rest, and Shen Lian takes your wrist for the warmth and forgets to count your pulse. “My first winter in exile, a little girl in a border village coughed herself to death. Mei, she was called. Six.” Her breath smokes. “I knew a formula that might have saved her. Gu Wen had the pill. I was too proud to write to him.” She pulls your cloak around you both. “I teach how to tell the dying. I learned it from her mother's face.”",
      choices: [
        { label: "Hold her; let the silence speak", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "She leaned into you and made not a single joke until the snow stopped falling." },
        { label: "“That pride is mine to carry”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "A soft laugh. “Arrogant child,” she murmured, and laced her cold fingers through yours." },
        { label: "“You wrote to Gu Wen, after?”", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "Every winter since, she said: insults on top, her best formula underneath." },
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
        { label: "Run it again at her side", tone: "right", r: 2, qi: 20, trust: 4, msg: "She counted both your breaths aloud and ruled, grudgingly, that yours were acceptable." },
        { label: "Carry her up the stair", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“An insult,” she said, every step of the way, and never once asked to be put down." },
        { label: "Balance a gourd and try it", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "ironbody", amount: 30 }, msg: "Water went down your collar at step sixty, and she sent you back to the bottom with deep satisfaction." },
      ],
    },
    {
      id: "ruoxi_boar_tusk",
      minAffection: 0,
      look: "battle",
      title: "The Boar Tusk",
      text: "A spirit boar bursts from the brush, sees Bai Ruoxi, and thinks better of it. She watches it go with something close to fondness. “First real fight. Age nine. A tusked boar in the larch woods behind the clan hall.” She runs her tongue over a back tooth. “Broken spear. Lost a tooth. Won.” From her collar she draws a yellowed tusk on a cord. “Kept this. Never found the tooth. Grandmother called it a fair trade.”",
      choices: [
        { label: "Ask for the broken-spear grip", tone: "right", r: 2, qi: 18, trust: 4, msg: "She showed you in three moves, then said, almost kindly, that you would have lost the tooth too." },
        { label: "Run down the boar for her", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Poor second tusk,” she judged, and strung it on the cord beside the first." },
        { label: "Track the boar to its run", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "hunting", amount: 30 }, msg: "It led you both to a spring of sweet water, and she drank like a woman who had earned it." },
      ],
    },
    {
      id: "ruoxi_rematch_owed",
      minAffection: 35,
      title: "The Rematch Owed",
      text: "A pine has fallen across the trail in last night's storm. Bai Ruoxi sits on it and does not get up. “One loss I have never marked on any wall. Age twelve. Grandmother. Four exchanges.” She stares at her hands. “She said, next winter, again. She died before the snow came.” Her jaw works. “Every rematch since is that one. Qin Shuang. You. All of it.” She stands, abruptly. “I do not say this to people. Do not make it soft.”",
      choices: [
        { label: "Sit beside her on the trunk", tone: "right", r: 3, qi: 22, trust: 5, msg: "You sat until the wind turned. Once she bumped your shoulder, hard, which from her was a speech." },
        { label: "“Take your rematch. From me. Now.”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She fought you up and down the trail until neither of you could lift an arm, and walked home lighter." },
        { label: "Clear the fallen pine together", tone: "neutral", qi: 24, affection: 2, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "Two strikes each and the trunk rolled off the ridge. She counted the pieces, satisfied." },
      ],
    },
    {
      id: "ruoxi_kitchen_door",
      minAffection: 60,
      look: "winter",
      title: "The Kitchen Door",
      text: "Snow on the high ledge, and the far north lost in white. Bai Ruoxi plants her glaive in the snow and looks that way. “Aunt Hu. The clan cook. She fed me dumplings at the kitchen door whenever I was punished. Which was always.” Her breath smokes. “I left Frostveil without a word to her. Regret one.” She turns to you. “One day I want to go back. Not to the hall. To the kitchen door. With you. Not behind me. Beside.”",
      choices: [
        { label: "“Beside you at that door. Promised.”", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "One nod, as if a treaty had been sealed, and she kept hold of your sleeve all the way down." },
        { label: "“We’ll take the front door”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "Her laugh came short and fierce. “The elders will choke,” she said. “I want to watch.”" },
        { label: "“How did Aunt Hu fold them?”", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "Eighteen pleats, shown in the snow with gloved fingers, and you practised until she grunted yes." },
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
        { label: "“Some things should stay unpriced”", tone: "right", r: 2, qi: 20, trust: 4, msg: "She conceded with a small bow: the first argument she had lost all season, she noted." },
        { label: "“And what are my shoes worth?”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Her gaze went down, then up, very slowly. “I would need a much closer inspection.”" },
        { label: "“Which village is worth backing?”", tone: "neutral", qi: 16, stones: 30, msg: "She named two with three reasons each, and the advice later earned the sect a tidy sum." },
      ],
    },
    {
      id: "qingcheng_candied_plum",
      minAffection: 0,
      title: "One Candied Plum",
      text: "Gu Qingcheng rinses her hands in a cold stream and shows you the hard callus on her middle finger. “Nine years of copying ciphers by lamplight. It never softened.” She dries her hand on her sleeve. “In all that time I took one payment of my own. A maid asked me to copy out a love letter in a scholar's hand. She paid me one candied plum.” A faint smile. “Best fee I ever charged. She married him, I heard.”",
      choices: [
        { label: "“That letter was worth more”", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "“Grossly undercharged,” she agreed, and hummed over it all afternoon, very unlike a spymaster." },
        { label: "“Write me one. Same fee”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“My rates have risen since,” she said. “You may begin paying them on the walk home.”" },
        { label: "Ask to see the scholar’s hand", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She wrote it in the mud with a twig, perfect to the last hook, then smudged it out before anyone could read it." },
      ],
    },
    {
      id: "qingcheng_open_cage",
      minAffection: 35,
      title: "The Open Cage",
      text: "Finches nest in the broken rafters of a hillside shrine, and Gu Qingcheng stops to watch them. “The Patriarch gave me a songbird once. A golden cage, very fine. The kind of gift one gives a possession.” She is quiet a moment. “The night I left, I opened its door. It would not fly. It had never learned how.” Her fingers tighten on her sleeve. “I had no time. I left the door open and walked out. I still wonder whether it ever did.”",
      choices: [
        { label: "“You learned. So might the bird”", tone: "right", r: 3, qi: 22, trust: 5, msg: "She said nothing, but stood with you watching the finches until the light turned gold." },
        { label: "“I’d have stolen you too”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Her laugh was low and pleased. “I shall hold you to that,” she said, “with interest.”" },
        { label: "Scatter grain for the finches", tone: "neutral", qi: 26, affection: 2, trust: 3, msg: "Down they came to eat, and she counted them under her breath like a ledger she liked." },
      ],
    },
    {
      id: "qingcheng_blank_page",
      minAffection: 60,
      look: "festival",
      title: "The Blank Page",
      text: "Lanterns rise from the villages below for the autumn festival, and Gu Qingcheng watches them from the ledge, a cup of amber wine in her hand. “I keep one ledger for myself. Debts, favours, grudges. Every page full.” She turns the cup slowly. “The last page I have never written on. I kept it for something I could not price.” Her shoulder settles against yours. “I believe I finally know what goes on it.”",
      choices: [
        { label: "“Leave it blank. Just stay”", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "The cup went down on the ledge. She stayed exactly where she was, her shoulder on yours, until the last lantern winked out among the stars." },
        { label: "“Write my name. Nothing else”", tone: "demon", d: 3, qi: 26, affection: 6, msg: "A brush came out of her sleeve. She wrote it on the spot and held up the page, as if daring you to object." },
        { label: "Refill her cup; watch the lanterns", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "The sky went dark around the two of you, and not once did she reach for her abacus." },
      ],
    },
  ],
};
