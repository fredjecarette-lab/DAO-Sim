import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  yanfeiyan: [
    {
      id: "yanfeiyan_grain_chits",
      minAffection: 15,
      look: "travel",
      title: "The First Word He Read",
      text: "A grain cart creaks along the road below the ridge, a clerk perched on the sacks with his tally sticks. Yan Feiyan watches it pass. “Couldn't read till I was seventeen, My Lord. Quartermaster Lü taught me off the legion's grain chits. A word a day.” He holds up one finger. “First word I read on my own: ‘short’.” A second finger. “Then ‘delayed’.” A dry, hoarse laugh. “Took me eleven years to learn ‘delivered’. Rarest word in the army.”",
      choices: [
        { label: "Offer to open a school in the legion's barracks", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "He said the lads would hate it, then had the first class drilling characters within the week." },
        { label: "Swear the only word on Cloudpeak's chits is ‘surplus’", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He made you spell it twice, slowly, and repeated it under his breath all the way to the summit." },
        { label: "Scratch a word in the dust and make him read it", tone: "neutral", qi: 18, affection: 3, trust: 2, stones: 20, msg: "You wrote ‘delivered’; he read it at once, grunted, and wrote ‘noted’ beneath it in a square soldier's hand." },
      ],
    },
    {
      id: "yanfeiyan_where_his_voice_went",
      minAffection: 45,
      title: "Where His Voice Went",
      text: "Wind tears across an open ledge, and when Yan Feiyan calls back to you it takes half his words. He waits for it to drop. “Used to have a voice, My Lord. Tenor. Fatty Gou said it was wasted on drill.” He touches his throat. “At the Gate I called the ration roll myself. Every dawn, from the wall, into a north wind. Every name, who ate and who didn't.” A pause. “Went on the twelfth morning. Never came back.” He shrugs. “Fair trade. Shouldn't have been a pleasant voice reading that.”",
      choices: [
        { label: "Tell him the eight hundred heard every name in it", tone: "right", r: 2, qi: 24, trust: 5, msg: "He was silent a long time, then said hoarsely that they had, and that he hoped it counted for something." },
        { label: "Tell him a ruined voice frightens ministers better", tone: "demon", d: 2, qi: 26, affection: 5, msg: "He laughed, rough as gravel, and promised to read the next corrupt minister his charges personally." },
        { label: "Brew him honey and ginger at the next stream", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 30 }, msg: "It did nothing for the voice, he reported, and drank every drop with his eyes shut." },
      ],
    },
    {
      id: "yanfeiyan_road_till_noon",
      minAffection: 75,
      look: "winter",
      title: "Watching the Road Till Noon",
      text: "The first hard frost of the year silvers the ridge, and Yan Feiyan stops at a bend above the south road and does not move on. The morning wears away. At last he speaks. “First day at the Gate there was frost like this. Carts were due at dawn. I stood on the wall and watched the south road till noon.” His jaw works. “Every first frost since, I wake and watch a road till noon, My Lord.” Quieter: “Afraid one year I'll see them coming. And it'll still be too late.”",
      choices: [
        { label: "Watch the road beside him until noon", tone: "right", r: 3, qi: 26, affection: 4, trust: 4, msg: "Nothing came up the road; at noon he let out a long breath, and you walked on together in silence." },
        { label: "Send a laden cart up that road at noon, every frost", tone: "demon", d: 2, qi: 28, affection: 5, msg: "When the first one rumbled into view the next year, he laughed until he had to sit down in the road." },
        { label: "Ask what was meant to be on those carts", tone: "neutral", qi: 24, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 35 }, msg: "Millet, salt pork and pickled turnip, he recited exactly, like a manifest he had never stopped reading." },
      ],
    },
    {
      id: "yanfeiyan_north_into_the_ice",
      minAffection: 90,
      title: "North Into the Ice",
      text: "Evening on the high ledge, stars coming out over Cloudpeak's lamps. “Something I've told nobody, My Lord. Not even Tie Shan.” He keeps his eyes on the lamps. “On Leng Shuang's border I had a plan. Find somebody to feed the eight hundred. Hand them over. Then walk north into the ice alone, and not walk back.” A long breath. “Had the day picked. Spring thaw.” He turns his helmet in his hands. “Then came a rumour of a mountain that feeds people. Thaw came and went. I was busy.”",
      choices: [
        { label: "Tell him you're glad he was busy, and always will be", tone: "right", r: 3, qi: 30, affection: 5, trust: 5, msg: "He gripped your shoulder hard and kept his hand there, and neither of you needed to say more." },
        { label: "Tell him the ice can't have him; he's yours", tone: "demon", d: 3, qi: 30, affection: 6, msg: "He barked a hoarse laugh and said it was the most possessive order he had ever been given, and the best." },
        { label: "Ask who would have fed the eight hundred", tone: "neutral", qi: 26, affection: 4, trust: 4, msg: "“Leng Shuang, probably, out of spite,” he said, and the laugh came out lighter than he had expected." },
      ],
    },
  ],

  tieshan: [
    {
      id: "tieshan_bread_in_the_wall",
      minAffection: 15,
      title: "Two Loaves in the Wall",
      text: "A red squirrel darts into a crack in a boulder by the trail, cheeks full. Tie Shan watches, approving. “Good wall. Good store.” He knocks twice on the boulder. “Smithy in Redcinder had a crack like that. Every morning a loaf went missing out of it. Orphan boy, nine, thin as a rake. Duan Lie.” Deadpan: “So I started leaving two.” He walks on. “Never said thank you. Left a wild onion in the crack once instead.” A pause. “Best onion I ever ate, Sect Master.”",
      choices: [
        { label: "Leave a bun in the boulder's crack for the squirrel", tone: "right", r: 2, qi: 18, trust: 4, msg: "He nodded once, gravely, as if you had passed some test, and checked the crack on the way back down." },
        { label: "Accuse him of feeding thieves on principle", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Only the hungry ones,” he said, and handed you half his bread without being asked." },
        { label: "Ask what bread he baked for the boy", tone: "neutral", qi: 20, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 30 }, msg: "Black rye with fennel, he said, baked in the forge's banked coals, and promised to show you how." },
      ],
    },
    {
      id: "tieshan_the_kept_dent",
      minAffection: 45,
      look: "travel",
      title: "The Dent He Kept",
      text: "Rain drives you both under a rock overhang, and Tie Shan unslings his shield to wipe it down. His thumb stops on one dent near the rim, deep and ugly. “Yan Ming hammered the rest out after the beast tide. Asked her to leave this one.” He knocks twice on it. “Night after Grey Ford, I heard the grain had been sold, not lost. Punched my own shield.” A pause. “Only time I ever hit something that couldn't hit back. Keep it so I remember how that felt.”",
      choices: [
        { label: "Tell him a man who keeps that dent won't need it", tone: "right", r: 2, qi: 22, trust: 5, msg: "He thought about it through the whole downpour, then said maybe, and kept the dent anyway." },
        { label: "Offer him a minister's door to punch next time", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He gave one short bark of a laugh and said a door would hit back less than a minister did." },
        { label: "Oil the shield with him until the rain stops", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "tempering", amount: 30 }, msg: "You worked rim to boss in silence, and he knocked twice on the finished shield and said it would do." },
      ],
    },
    {
      id: "tieshan_fathers_hands",
      minAffection: 75,
      look: "winter",
      title: "His Father's Hands",
      text: "Frost on the ridge at dawn, and Tie Shan holds his big hands to your small fire, turning them slowly, watching them. “Father's hands went at sixty. Shook so he couldn't set a stone straight.” He flexes his fingers. “Spent his last years by the river, knocking twice on pebbles. Couldn't lift them. Still knocked.” A long quiet. “Some mornings I hold mine out and wait to see if they stay still.” He closes them into fists. “A shield in a shaking hand is just a door, Sect Master.”",
      choices: [
        { label: "Hold his hands still in yours a moment", tone: "right", r: 3, qi: 26, affection: 4, trust: 4, msg: "He let you, gruffly, and when you let go he knocked twice on your shoulder with a perfectly steady hand." },
        { label: "Tell him he'll hold walls for centuries; you'll see to it", tone: "demon", d: 2, qi: 28, affection: 5, msg: "He snorted at the arrogance of it, then looked at his hands as if they had been given new orders." },
        { label: "Show him a tempering drill for the hands", tone: "neutral", qi: 24, affection: 3, trust: 4, skillXp: { skill: "ironbody", amount: 35 }, msg: "He practised it gravely every morning after, and reported weekly, deadpan, that both hands remained in service." },
      ],
    },
    {
      id: "tieshan_the_last_ration",
      minAffection: 90,
      title: "The Last Ration",
      text: "The stew pot sits cooling on a ledge under the stars, and Tie Shan scrapes the last of it into your bowl, not his. “Grey Ford. Last ration. Feiyan split it with me, fair halves.” He knocks twice on the empty pot. “He fell asleep holding his. I tipped mine into his bowl.” A long pause. “Twenty years he's sworn I ate more. I let him.” He looks at you. “Never told him. Never will. Telling you, so somebody knows. Now there's two of us who'd go hungry for that fool.”",
      choices: [
        { label: "Swear to keep it, and to feed Feiyan first, always", tone: "right", r: 3, qi: 30, trust: 6, msg: "He nodded once, satisfied, and from then on the marshal's bowl was always filled before yours." },
        { label: "Tell him both of them are yours now, fools and all", tone: "demon", d: 2, qi: 30, affection: 6, msg: "He weighed that with total seriousness, knocked twice on your shoulder, and said it was a fair claim." },
        { label: "Ask whether Feiyan ever did the same to him", tone: "neutral", qi: 26, affection: 4, trust: 4, msg: "He went very still, then said slowly that his own bowl had been fuller that morning than it had any right to be." },
      ],
    },
  ],

  yanluo: [
    {
      id: "yanluo_letters_at_cost",
      minAffection: 15,
      look: "travel",
      title: "Letters at Cost",
      text: "Market day in the village below, and from the ridge you can see a letter-writer's stall, a little table under a blue awning. Yan Luo stops to look. “I kept a stall like that for nine years, on the roads. A brush, a stool, a sign: Letters at Cost.” He folds his hands into his sleeves. “Mostly love letters. Two hundred and eleven. Forty-one ended in marriage.” A dry pause. “A better rate of conviction than any magistrate I served. I wrote what the client meant, never what he said.”",
      choices: [
        { label: "Ask him to write a letter for someone who can't", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "He wrote one for a shy farmhand at the stall that afternoon, and charged him exactly one copper." },
        { label: "Demand to know if any of the forty-one regretted it", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Three,” he said, “and I advised appeal,” and refused to say anything further, which was worse." },
        { label: "Ask what the oddest letter he wrote said", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "“‘Your goat is safe,’” he said gravely, “at the client's insistence. It was not.”" },
      ],
    },
    {
      id: "yanluo_two_strokes",
      minAffection: 45,
      title: "Two Strokes",
      text: "Dusk on a still ledge, and Yan Luo sits sharpening the red blade, counting aloud. A jay shrieks at forty; he starts again from one. You ask why, at last. He does not stop. “My first sentence, at thirty. A horse thief. My father spoke to me at the whetstone that morning, and I lost the count.” Stroke. “The blade was a hair dull. It took two strokes.” Stroke. “A sentence is one stroke. The second was mine, not the law's.” He reaches the end. “So I count. Every night. From one.”",
      choices: [
        { label: "Sit silent and let him finish the count unbroken", tone: "right", r: 2, qi: 24, trust: 5, msg: "He reached the end without a break, and inclined his head to you as to a well-conducted court." },
        { label: "Cough on purpose, to see him start again", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He started again from one without a word, and made you sit through every stroke of it, twice." },
        { label: "Ask how many strokes a true edge takes", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "forging", amount: 30 }, msg: "“Three hundred and twelve, on this steel,” he said, “and one more for the doubt,” and finished on three hundred and thirteen." },
      ],
    },
    {
      id: "yanluo_year_ninety_one",
      minAffection: 75,
      look: "winter",
      title: "Year Ninety-One",
      text: "Snow falls on the ridge, and Yan Luo has brought the iron-bound ledger, which never leaves his room. Under a ruined shrine's eaves he opens it to a page soft with handling. “Year ninety-one of my service to the Empress. Wen Qiu, a dyer. Poisoning a steward's well.” He touches the line. “I judged her guilty. The evidence held.” A long pause. “I have read her case once a year for a century, Sect Master. It still holds.” He closes the book. “I am afraid of the year it won't.”",
      choices: [
        { label: "Offer to read the case with him, every year", tone: "right", r: 3, qi: 28, affection: 3, trust: 5, msg: "He accepted with a formal bow, and wrote your name beside hers as the second reader." },
        { label: "Tell him to burn the page and stop reading it", tone: "demon", d: 2, qi: 28, affection: 5, msg: "He refused at once and without heat, and seemed oddly steadied that someone had offered him the easy road." },
        { label: "Ask what would make the case not hold", tone: "neutral", qi: 24, affection: 3, trust: 4, skillXp: { skill: "scribing", amount: 35 }, msg: "He listed three things precisely, none yet found, and you realised he had been listing them for a hundred years." },
      ],
    },
    {
      id: "yanluo_term_not_stated",
      minAffection: 90,
      title: "Term Not Stated",
      text: "Twilight on a high rock above the gorge. Yan Luo opens his thin road ledger, then, after a moment, takes out the iron-bound one and turns not to the latest page but to the first. One line, faded brown. “Yan Luo. Count one: the death of Gao Ren, salt-seller, innocent. Sentence: to judge every case myself.” He turns it toward you. “Term: not stated. No court I trusted could set it.” His voice is very even. He holds out his brush. “You are the first court I would let fill it in, Sect Master.”",
      choices: [
        { label: "Write ‘Served’ and sign it as the court", tone: "right", r: 3, qi: 32, trust: 6, msg: "He read it three times, blotted it with great care, and closed the ledger like a man setting down a weight." },
        { label: "Write ‘For life, at the Sect Master's side’", tone: "demon", d: 3, qi: 32, affection: 6, msg: "He studied the verdict a long moment, then said, very dryly, that the court was harsh and he accepted." },
        { label: "Leave it blank, and sign beneath as witness", tone: "neutral", qi: 28, affection: 4, trust: 4, msg: "He nodded slowly, as if that were the only honest ruling, and let your signature dry in the evening wind." },
      ],
    },
  ],

  lingxiao: [
    {
      id: "lingxiao_fire_by_the_manual",
      minAffection: 15,
      look: "travel",
      title: "Fire by the Manual",
      text: "Autumn wind on the ridge, and you stop to boil water for tea. Ling Xiao asks, very formally, to lay the fire. He does it exactly by the Cloud Legion field manual, stick by measured stick, and it goes out twice. “I have commanded legions, Sect Master. Every man in them could light a fire.” A third try; it catches. He regards it with deep satisfaction. “In the Upper Realm a marshal has orderlies. I learned this last month, from a cook's boy. He charged me a Go lesson.”",
      choices: [
        { label: "Praise the fire as if it were a won battle", tone: "right", r: 2, qi: 20, affection: 4, msg: "He accepted the praise with a grave nod and fed the fire one measured stick at a time, very pleased." },
        { label: "Blow it out and ask for a fourth attempt", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He looked at you, said “Again,” exactly as he says it at Go, and lit it first time." },
        { label: "Show him how to bank it against the wind", tone: "neutral", qi: 18, trust: 4, skillXp: { skill: "cooking", amount: 25 }, msg: "He memorised it like a formation, and the next morning inspected the gate guards' fire for correct banking." },
      ],
    },
    {
      id: "lingxiao_forty_years_early",
      minAffection: 45,
      title: "Forty Years Early",
      text: "A star falls over the ridge on a clear night, and Ling Xiao follows it with his eyes. “The oracle Mo Qing once told me the day I would leave the Tribunal. At a banquet, forty years before it came. He leaned over and named it, like the weather.” A pause. “I laughed. I wrote the date on a slip, so that one day I could show him he was wrong.” From his seal-case he takes a yellowed slip and holds it to the starlight. “I still carry it. I have never shown him.”",
      choices: [
        { label: "Tell him to show it to Mo Qing, over tea", tone: "right", r: 2, qi: 24, trust: 5, msg: "He considered it like a campaign, and said he would, once he had decided how to lose gracefully." },
        { label: "Take the slip and read the date aloud", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He let you, after a pause, and the date was right to the hour, which you both found unsettling." },
        { label: "Ask why he keeps proof he was wrong", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "“A marshal keeps the record of his defeats,” he said, and put the slip away with unusual care." },
      ],
    },
    {
      id: "lingxiao_the_only_difference",
      minAffection: 75,
      title: "The Only Difference",
      text: "Spring, and the orchards below have burst into white blossom. Ling Xiao walks the whole stretch with his back to them. At the bend he stops. “My father burned two towns for the Tribunal. I burned one.” His voice is a level report. “For eighty years I told myself that was the difference between us.” He looks at his hands. “I am afraid it is the only difference, Sect Master. That if the order had said two, I would have read the seal and said the words.” Behind him, petals fall.",
      choices: [
        { label: "Tell him the difference is that he now asks why", tone: "right", r: 3, qi: 28, affection: 3, trust: 5, msg: "He turned slowly and looked at the orchard for the first time, and stood there a long while." },
        { label: "Make him turn and face the orchard", tone: "demon", d: 2, qi: 28, affection: 3, trust: 3, msg: "He obeyed stiffly, stood rigid through the falling petals, and afterwards thanked you, which surprised you both." },
        { label: "Ask what he would do if such an order came now", tone: "neutral", qi: 24, affection: 4, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "“Ask why,” he said at once, then, after a pause, “and then refuse,” as if testing the word." },
      ],
    },
    {
      id: "lingxiao_without_the_mirror",
      minAffection: 90,
      look: "winter",
      title: "Without the Mirror",
      text: "A ridge pond has frozen clear, and Ling Xiao stops over his reflection in the ice. “My father said a marshal's face should reveal nothing. At eight I practised in a mirror every morning, until it didn't.” He studies himself. “I was very good. A hundred and fifty years, and no man read me.” A pause. “Last week a junior disciple told me I was smiling at a supply report. I had not noticed.” He looks up. “I have decided not to practise any more, Sect Master. I wanted you to know first.”",
      choices: [
        { label: "Tell him you'd rather see his face than any report", tone: "right", r: 3, qi: 30, affection: 5, trust: 4, msg: "He did not hide the smile that followed, and wore it openly all the way down the ridge." },
        { label: "Order him to smile now, at attention", tone: "demon", d: 2, qi: 30, affection: 6, msg: "He tried, gravely and at full attention, failed completely, and then laughed outright for the first time you had heard." },
        { label: "Crack the ice so the reflection breaks", tone: "neutral", qi: 26, affection: 4, trust: 4, skillXp: { skill: "meditation", amount: 35 }, msg: "He watched the face in the ice split and scatter, and said quietly that this seemed about right." },
      ],
    },
  ],

  moqing: [
    {
      id: "moqing_counting_the_stair",
      minAffection: 15,
      title: "Four Hundred and Twenty",
      text: "On the ridge stair Mo Qing climbs ahead of you, murmuring numbers. At the top he turns, pleased. “Four hundred and twenty, young master. Last spring it was four hundred and eighteen. Someone has added two.” He taps his staff on the last step. “My first post at the Starfall Court, at eleven, was sweeping the observatory stair. One thousand three hundred and twelve steps. I counted them every day for six years.” A wry smile. “I have never stopped. I could tell you every stair in the Upper Realm. Nobody has ever asked.”",
      choices: [
        { label: "Ask him about the stairs of the Upper Realm", tone: "right", r: 2, qi: 20, affection: 4, msg: "He recited them happily for a league, with notes on which steps creaked, and you remembered none of it." },
        { label: "Promise to add a stair every month to vex him", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He laughed, tapped a mischievous rhythm, and promised to notice each one the very morning it appeared." },
        { label: "Count the way down with him, aloud", tone: "neutral", qi: 18, trust: 4, skillXp: { skill: "meditation", amount: 25 }, msg: "You agreed on four hundred and twenty, and he said it was the first time anyone had checked his sum." },
      ],
    },
    {
      id: "moqing_kitchen_string",
      minAffection: 45,
      look: "winter",
      title: "A String to the Kitchen",
      text: "Snow on the ridge path; Mo Qing walks with a hand on your sleeve. “The first month after I tied on the silk, I walked into every wall of the Starfall Court.” He smiles. “A kitchen girl tied a string from my door to the scullery, so I could find breakfast. I followed it for a year. I never asked her name; a Chief Astrologer did not speak to scullery girls.” His fingers tighten. “She is long dead. Every New Year I leave a cup of tea at a kitchen door, for her.”",
      choices: [
        { label: "Leave this year's cup at Cloudpeak's kitchen with him", tone: "right", r: 2, qi: 24, trust: 5, msg: "The cooks found it at dawn and were baffled, and he listened to their puzzlement with quiet joy." },
        { label: "Ask whether the great astrologer ever thanked her", tone: "demon", d: 2, qi: 24, affection: 5, msg: "“Never,” he admitted, “which is why I am still paying,” and tapped a rueful rhythm on your sleeve." },
        { label: "Offer him a string to the Spirit Kitchen", tone: "neutral", qi: 20, affection: 4, trust: 2, stones: 25, msg: "He laughed and declined, then asked very casually which door it would start from." },
      ],
    },
    {
      id: "moqing_hour_before_dawn",
      minAffection: 75,
      title: "The Hour Before Dawn",
      text: "You find Mo Qing awake on a ledge in the deep dark before dawn, the teapot cold beside him. “Forgive me, young master. This is my hour.” He taps a slow rhythm. “Two hundred years ago, at exactly this hour, I saw the last page in the sky. I have woken at it every night since.” A pause. “I do not fear the page any more. I fear that I will never sleep through this hour again; that I will end my days still waiting at a window for something I have already seen.”",
      choices: [
        { label: "Sit the hour with him until the sky greys", tone: "right", r: 3, qi: 28, affection: 3, trust: 5, msg: "Neither of you spoke; when the first grey came, he yawned enormously and said that had never happened before." },
        { label: "Tell him this hour belongs to you now, not the page", tone: "demon", d: 2, qi: 28, affection: 5, msg: "He laughed under his breath and said he would gladly surrender it, provided you brought the tea." },
        { label: "Brew fresh tea and talk of nothing until dawn", tone: "neutral", qi: 24, affection: 4, trust: 3, skillXp: { skill: "meditation", amount: 35 }, msg: "You talked of goats and weather, and somewhere in the middle of it he fell asleep against your shoulder." },
      ],
    },
    {
      id: "moqing_last_colour",
      minAffection: 90,
      title: "The Last Colour",
      text: "Dusk on the ridge, the sky passing through every colour it owns. Mo Qing has asked for each in turn; now he is quiet. “A request, young master, for some very distant and inconvenient century.” “When my time comes, I should like you there. Not to read the stars. Only to tell me what colour the sky is.” He smiles under the black silk. “Seven hundred years I told people what the sky meant. At the end I would like to be told what it looks like. By a brother.”",
      choices: [
        { label: "Promise him, and promise to describe it slowly", tone: "right", r: 3, qi: 32, affection: 4, trust: 5, msg: "He asked you to practise on the dusk, and you described it to him until the last colour went." },
        { label: "Forbid him to die; Heaven can take it up with you", tone: "demon", d: 3, qi: 32, affection: 6, msg: "He laughed until he had to steady himself on your arm, and called it the most comforting threat he had ever heard." },
        { label: "Ask what colour he hopes it will be", tone: "neutral", qi: 28, affection: 4, trust: 4, msg: "“Whatever colour you tell me,” he said after a long while, “I will believe,” and tapped a slow, contented rhythm." },
      ],
    },
  ],
};
