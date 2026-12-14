import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  luchen: [
    {
      id: "luchen_stray_dog",
      minAffection: 0,
      look: "travel",
      title: "The Yellow Dog",
      text: "A thin yellow dog trails you along the ridge path, three steps behind and pretending not to. Lu Chen breaks his rice cake in half without a word and sets it on a stone. “Master fed every stray between here and the sea, Big Brother! Once he spent our last copper on a soup bone and we ate pine nuts for three days.” He grins at the dog. “Master always said a dog remembers who fed it longer than a sect remembers who saved it.”",
      choices: [
        { label: "Give the dog the rest of your own rations", tone: "right", r: 2, qi: 18, affection: 5, msg: "The dog followed you both to the end of the ridge, and Lu Chen named it Little Hat, after his master's old hat." },
        { label: "Tell him a sect that forgets should be reminded", tone: "demon", d: 2, qi: 22, trust: 4, msg: "Lu Chen laughed, then went quiet, then said that sounded exactly like something Han Feng would say." },
        { label: "Ask what pine nuts taste like after three days", tone: "neutral", qi: 20, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "He described them at length and with feeling, then found you a stand of pines worth the climb." },
      ],
    },
    {
      id: "luchen_night_goose",
      minAffection: 0,
      title: "The Goose on Watch",
      text: "Below the ridge a farm wakes in the mist, and a grey goose stands guard on the gatepost, honking at you both. Lu Chen salutes it, perfectly serious. “I owe geese, Big Brother! When I was ten, Master and I slept in a barn like that one, and a goose screamed the place down when bandits crept in at midnight. Master fought six of them barefoot.” He lowers his hand. “Master always said salute anyone who keeps the night watch. He never said they had to be people.”",
      choices: [
        { label: "Salute the goose beside him", tone: "right", r: 2, qi: 16, affection: 5, msg: "Lu Chen beamed so hard that the goose, alarmed, retreated into the barn with great dignity." },
        { label: "Ask whether the goose ended up in the pot", tone: "demon", d: 1, qi: 20, affection: 3, trust: 2, msg: "He looked horrified, then admitted the farmer had eaten it the next winter, and you both laughed." },
        { label: "Ask how a man fights six bandits barefoot", tone: "neutral", qi: 22, trust: 3, skillXp: { skill: "might", amount: 25 }, msg: "He showed you the footwork on the frosty path and slipped twice, which he insisted was part of it." },
      ],
    },
    {
      id: "luchen_fast_hands",
      minAffection: 35,
      look: "travel",
      title: "Fast Hands at Willow Ford",
      text: "Rain drives you both under the eaves of a ruined roadside shrine, where someone has left two dry buns on the offering stone. Lu Chen looks at them a long moment. “I've never told the juniors this. I was a pickpocket at Willow Ford market, Big Brother. Seven years old. I stole Master's purse the day we met.” He rubs his neck. “He caught my wrist, bought me a bun with his own money, and said fast hands should hold something worth keeping. Then he gave me a stick and called it a sword.”",
      choices: [
        { label: "Leave an offering of your own for the next traveller", tone: "right", r: 3, qi: 20, trust: 5, msg: "Lu Chen set his last copper beside yours, and saluted the shrine on the way out." },
        { label: "Bet him he can't lift your purse now", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He failed three times and managed it on the fourth, then returned it with a bow so formal it was an apology." },
        { label: "Tell him the juniors would like him more for it", tone: "neutral", qi: 18, affection: 3, trust: 3, msg: "He chewed on that all the way down the ridge, and seemed lighter for it by the bottom." },
      ],
    },
    {
      id: "luchen_last_morning",
      minAffection: 60,
      title: "The Last Morning",
      text: "On a ledge above the sunset clouds, Lu Chen sits with his master's sword across his knees and, for once, no exclamation marks. “The morning of the duel, I was fourteen. I told Master I wanted a real sect, a real teacher. I said he was only an old man who fed dogs.” His thumb moves along the scabbard. “He laughed and sent me to buy rice. When I came back, the square was full of people cheering.” He looks at you. “I never took it back, Big Brother.”",
      choices: [
        { label: "Tell him a master hears what his disciple became", tone: "right", r: 3, qi: 24, affection: 6, msg: "He cried a little, then laughed, then said Master would have called that a very good speech." },
        { label: "Promise him the man who cheered will remember it", tone: "demon", d: 2, qi: 26, trust: 5, msg: "Lu Chen did not argue, which surprised him far more than it surprised you." },
        { label: "Sit with him until the light goes", tone: "neutral", qi: 30, affection: 4, trust: 2, msg: "The sun went down without a word between you, and he stood up straighter than he sat." },
      ],
    },
  ],
  hanfeng: [
    {
      id: "hanfeng_red_millet",
      minAffection: 0,
      title: "Sorghum Country",
      text: "Below the ridge the valley farms have gone red with ripe sorghum. Han Feng taps his gourd twice and squints down at them. “Grew up in fields like that, kid. Red Millet Village. My mother ran the still-house, and I hauled grain till I got too wide for the door.” He laughs. “Recruiter came through, took one look and said, ‘That one's a wall.’ Mother charged him for the jar he drank while he decided. Heh. Best brewer in three counties, and meaner than any sergeant.”",
      choices: [
        { label: "Ask him to brew her recipe for the sect", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "He remembered most of it, swore at the rest, and promised a jar by the new moon." },
        { label: "Tell him you'd have charged the recruiter double", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He roared so loud a flock of crows left the valley, and said his mother would have hired you." },
        { label: "Ask what a still-house teaches a soldier", tone: "neutral", qi: 20, trust: 4, msg: "Patience, he said, and when to let a thing sit, and never to trust a clear spirit too soon." },
      ],
    },
    {
      id: "hanfeng_standing_sleep",
      minAffection: 0,
      look: "winter",
      title: "Sleeping on Your Feet",
      text: "Snow comes down thick on the ridge, and Han Feng sets his back against a pine and closes his eyes, upright as a gatepost. “Sergeant Wei's trick, kid. Sleep on your feet, wake at a twig snapping. He stood a whole winter watch like that on the north wall.” One eye opens. “Fell over exactly once. In front of the Emperor's uncle. Got flogged and promoted the same week, 'cause the old goat had heard the assassins first.” He taps the gourd twice. “Heh. Taught me everything worth knowing.”",
      choices: [
        { label: "Take the first watch so he can rest properly", tone: "right", r: 2, qi: 20, trust: 5, msg: "He slept a full hour against the pine and woke grumbling that you had let him." },
        { label: "Snap a twig and see if he's bluffing", tone: "demon", d: 2, qi: 22, affection: 5, skillXp: { skill: "ironbody", amount: 25 }, msg: "He had your wrist before the twig finished breaking, and laughed the snow off his beard." },
        { label: "Ask him to teach you the trick", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "You stood under the pine for half an hour; he swore you had dozed, and you had not." },
      ],
    },
    {
      id: "hanfeng_grain_cart",
      minAffection: 35,
      look: "travel",
      title: "The Grain Cart",
      text: "At a rope bridge over a roaring gorge, Han Feng waits for you to cross first, then follows slowly. On the far side he taps his gourd twice. “Don't tell the pups. First fight I ever saw, I was sixteen, and I hid in a grain cart till it was over.” He snorts. “Old Ma found me. Didn't say a word, just handed me his canteen and stood in front of the cart till my legs worked. That's why I never shout at a scared boy, kid. Somebody stood in front of me once.”",
      choices: [
        { label: "Tell him the pups have someone in front of them now", tone: "right", r: 3, qi: 22, affection: 5, msg: "He looked away at the gorge for a long while, then said thank you, roughly, as if it cost him." },
        { label: "Tell him fear is only strength without a target", tone: "demon", d: 2, qi: 26, trust: 4, msg: "He grunted that it sounded like a fan man's line, then repeated it to the pups the next morning." },
        { label: "Ask what was in Old Ma's canteen", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "Vinegar, he said, laughing; Old Ma swore it cured cowardice, and for one boy it had." },
      ],
    },
    {
      id: "hanfeng_letters_home",
      minAffection: 60,
      title: "Letters to Red Millet",
      text: "Lanterns come on in a village far below as you sit on a ledge with the gourd between you. Han Feng taps it twice and doesn't drink. “Never told my mother I was exiled, Commander. Paid a scribe every New Year to write that Captain Han was well and busy at court.” His big hands turn the gourd slowly. “She died nine years in, still boasting to the neighbours. Couldn't go home a disgrace, so I didn't go home at all.” He drinks at last. “Coward's choice. Kindest lie I ever told.”",
      choices: [
        { label: "Offer to ride to Red Millet with him to visit her grave", tone: "right", r: 3, qi: 24, affection: 6, msg: "He said nothing for a long while, then said he would need a clean coat for it." },
        { label: "Say the court owes her for that lie, and you'll collect", tone: "demon", d: 2, qi: 26, trust: 5, msg: "He laughed once, hard, and poured a cup on the ground for her and another for the debt." },
        { label: "Drink with him and let the lanterns burn", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "The village lights went out one by one, and the gourd went round until it was empty." },
      ],
    },
  ],
  xiewuyou: [
    {
      id: "xiewuyou_ferry_monk",
      minAffection: 0,
      look: "summer",
      title: "Pebbles and Pine Cones",
      text: "By a summer stream Xie Wuyou finds a flat stone, scratches a grid on it with his fan and lays out pebbles against pine cones. “My first teacher was a blind monk at the Jinshui ferry, my lord. He played for noodles and never once paid.” He places a cone. “I was eight. I lost forty bowls before I learned he was listening for where my hand hesitated.” The fan opens. “The Annals of Ash say: the board is quiet, the player is loud. I have hesitated nowhere since.”",
      choices: [
        { label: "Play him fairly, and owe him noodles if you lose", tone: "right", r: 2, qi: 20, trust: 4, msg: "You won by two stones and bought him noodles in the village anyway, which he called a cruel kindness." },
        { label: "Close your eyes and play him blind, as the monk did", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He lost by a single pine cone and spent the rest of the walk quietly, luminously delighted." },
        { label: "Ask where his hand hesitates now", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "He smiled and said “Only over you, my lord,” and it was not entirely a joke." },
      ],
    },
    {
      id: "xiewuyou_tea_sweepings",
      minAffection: 0,
      title: "Tea-Room Sweepings",
      text: "Mist fills the valleys, and Xie Wuyou pours bitter oolong from a flask, offering you the first cup. “As a clerk, my lord, I could afford only the sweepings from the Grand Secretary's tea room. Stems, dust, broken leaves.” He sips, content. “When I became Grand Secretary I kept drinking them. The clerks decided it was a test of humility and began fighting over the dust.” The fan taps his chin. “I let them. The cleverest one stopped. I promoted him.”",
      choices: [
        { label: "Drink it and call it the best cup on the mountain", tone: "right", r: 1, qi: 18, affection: 5, msg: "He knew it was a lie and treasured it anyway, and refilled your cup twice." },
        { label: "Ask what became of the clerks who kept fighting", tone: "demon", d: 2, qi: 22, trust: 4, msg: "“They are still clerks,” he said pleasantly, “and very humble ones.”" },
        { label: "Ask what the clever one did with his promotion", tone: "neutral", qi: 20, affection: 2, trust: 3, stones: 20, msg: "He became a magistrate in the south, Xie Wuyou said, and still sends a jar of sweepings every spring." },
      ],
    },
    {
      id: "xiewuyou_facing_door",
      minAffection: 35,
      title: "Facing the Door",
      text: "Hail drives you into a ruined shrine with one doorway, and Xie Wuyou sits against the far wall, facing it, as he always does. “You have noticed, my lord. Of course you have.” He folds the fan. “When I was twenty-one, Minister Pan fell down the archive stair. I was behind the shelves. I heard two pairs of feet go up and one come down.” He smiles at the doorway. “He became the third entry in my Ledger. I have not sat with my back to a door since.”",
      choices: [
        { label: "Sit with your back to the door, so he needn't watch it", tone: "right", r: 2, qi: 22, trust: 5, msg: "He watched you instead of the doorway for the rest of the storm, and it looked like rest." },
        { label: "Ask whether the second pair of feet still walks", tone: "demon", d: 3, qi: 26, affection: 3, trust: 2, msg: "“Until I find him a stair he deserves,” he said softly, and seemed glad you had asked." },
        { label: "Point out the hole in the shrine's back wall", tone: "neutral", qi: 20, affection: 4, msg: "He turned, saw the gap, and laughed until he had to move to a better corner." },
      ],
    },
    {
      id: "xiewuyou_wrong_stroke",
      minAffection: 60,
      look: "winter",
      title: "The Wrong Stroke",
      text: "Fresh snow lies smooth on the ridge. Xie Wuyou stops and, with the tip of his closed fan, writes a single character in it: patience. “My wife corrected this one every evening, my lord. She said I ended the last stroke too sharply, like a man who must have the last word.” He studies it. “I could write it properly. I have chosen not to, for twelve years. While it is wrong, there is still something for her to correct.” The fan does not open.",
      choices: [
        { label: "Write it beside his, correctly, and leave both", tone: "right", r: 3, qi: 24, affection: 6, msg: "He looked at the two characters a long time, and asked you to leave his exactly as it was." },
        { label: "Tell him Heaven will answer for every wrong stroke", tone: "demon", d: 2, qi: 28, trust: 5, msg: "He bowed very low in the snow, and his smile, when he rose, was not a kind one." },
        { label: "Say nothing, and let the snow cover it", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "The character was gone by the next bend; he did not look back, and walked closer at your side." },
      ],
    },
  ],
  baizhan: [
    {
      id: "baizhan_nick_nine",
      minAffection: 0,
      look: "travel",
      title: "Nick Nine",
      text: "Dawn on the ridge road, and Bai Zhan stops to run a thumb down his gilded spearhead. “Nick nine.” A long pause. “Not a bandit. A mule. Old Zhao's best, Iron Belly. Kicked the spear out of my hands at Goose-Neck Pass and saved my life, 'cause the arrow went where my chest had been.” He almost smiles. “Bought him apples every market day after. Mule never forgave me for the spear.” He shoulders it again. “Road's long, Captain. Remember your mules.”",
      choices: [
        { label: "Buy apples for the sect's packhorses on the way back", tone: "right", r: 2, qi: 18, affection: 5, msg: "He nodded first and spoke second, and the horses have liked you better ever since." },
        { label: "Tell him a mule that kicks your spear is stew", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He gave you a long flat look, then barked one short laugh that startled a hawk off the ridge." },
        { label: "Ask for tomorrow night's nick in advance", tone: "neutral", qi: 20, trust: 4, skillXp: { skill: "might", amount: 25 }, msg: "One a night, he said, but he showed you how that arrow should have been parried." },
      ],
    },
    {
      id: "baizhan_salt_bone",
      minAffection: 0,
      look: "summer",
      title: "Not a Drop",
      text: "Midsummer heat sits on the ridge, and Bai Zhan kneels at a thin spring to refill both your flasks, spilling nothing. “Salt-Bone Flats. Four days dry. Lost two horses and a cook.” He caps the flask. “Old Zhao gave his last cup to the drovers and walked the final day with a pebble under his tongue.” He holds the flask out to you. “Rich man. Walked like a drover. Since then I don't waste a drop, Captain. Not one.”",
      choices: [
        { label: "Drink last, after him, as Old Zhao would have", tone: "right", r: 2, qi: 18, trust: 5, msg: "He noticed, nodded once and said nothing, which from Bai Zhan was a long speech." },
        { label: "Splash him from the spring to break the heat", tone: "demon", d: 1, qi: 20, affection: 5, msg: "He stood dripping, looked at the wasted water, and then, very slowly, splashed you back." },
        { label: "Ask how you find water on Salt-Bone Flats", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "Follow the sand-finches at dusk, he said, and dig where the ground feels coolest under your palm." },
      ],
    },
    {
      id: "baizhan_horse_ash",
      minAffection: 35,
      look: "winter",
      title: "A Horse Called Ash",
      text: "First snow on the ridge, and Bai Zhan's limp is worse than usual. He sees you notice. “Winter campaign. My horse, Ash, took a lance meant for me and came down on my leg.” A long pause. “Lay under him all night in the snow. He kept me warm after he was gone.” He looks out at the white slope. “Never rode again, Captain. Told the army it was the leg. It wasn't the leg.” He nods once, at nothing. “Road's long. I walk it.”",
      choices: [
        { label: "Walk at his pace without remarking on it", tone: "right", r: 2, qi: 20, affection: 4, trust: 2, msg: "Halfway down he slowed the pace himself, and you both pretended it was for the view." },
        { label: "Tell him Cloudpeak will breed a horse that won't fall", tone: "demon", d: 2, qi: 24, trust: 4, msg: "He snorted, then asked, very quietly, what colour it would be." },
        { label: "Offer a tempering drill for the old leg", tone: "neutral", qi: 22, affection: 2, trust: 3, skillXp: { skill: "ironbody", amount: 30 }, msg: "He grumbled through three drills and walked the last li with barely a hitch." },
      ],
    },
    {
      id: "baizhan_two_notes",
      minAffection: 60,
      title: "Two Notes",
      text: "In the terraced fields below, two boys whistle to each other across the paddies. Bai Zhan stops and listens. “Ke and I did that. Two notes, high then low. Meant ‘come home’.” He looks at his boots. “I told him to join the Iron Legion, Captain. Steady pay, I said. The Legion always feeds its men.” His jaw works. “He wrote that the food was late. First line. Read that one a hundred times before I knew the rest.” Then, quietly, he whistles: high, then low.",
      choices: [
        { label: "Whistle the two notes back to him", tone: "right", r: 3, qi: 24, affection: 6, msg: "He stopped walking, then laughed his one short bark, and his eyes were wet." },
        { label: "Say the ones who starved the Iron Gate will pay", tone: "demon", d: 2, qi: 26, trust: 5, msg: "He nodded first, slowly, and the words, when they came, were only: “Together, then.”" },
        { label: "Tell him every soldier chose the pay; Ke chose too", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "He chewed on that down the whole slope, and at the bottom said, “He did. Stubborn as me.”" },
      ],
    },
  ],
  guwen: [
    {
      id: "guwen_first_patient",
      minAffection: 0,
      title: "The Goat Was Fine",
      text: "A herd of mountain goats watches you from a high pasture, chewing. Gu Wen regards them with professional suspicion. “Hm. My first patient was a goat, Patient. I was six. My father set bones in a village under the Cinnabar hills, and I splinted the goat's leg while he was out.” He adjusts his medicine chest. “Splinted it beautifully. The wrong leg. The goat was entirely well and limped for a month out of loyalty to my work.” A dry pause. “It's in the folio.”",
      choices: [
        { label: "Ask his opinion of the goat limping up there", tone: "right", r: 2, qi: 16, affection: 4, trust: 2, skillXp: { skill: "vitality", amount: 25 }, msg: "He climbed the pasture, examined the goat thoroughly, and declared it a malingerer of the first order." },
        { label: "Ask how many patients still limp out of loyalty", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Only the ones who argued,” he said, and took your pulse for no reason at all." },
        { label: "Ask to read the goat's entry in the folio", tone: "neutral", qi: 20, trust: 4, msg: "The entry was three lines long and ended, in a child's hand, ‘Goat ungrateful.’" },
      ],
    },
    {
      id: "guwen_taste_once",
      minAffection: 0,
      title: "Taste Everything Once",
      text: "After rain the ridge is thick with mushrooms, and Gu Wen picks one, sniffs it and, alarmingly, licks it. “Hm. Mild. Don't do that.” He drops it. “At Cinnabar Pill Valley my teacher, Old Mistress Ru, made us taste every herb in the hall once. A grain of each. Including the ones that kill.” He packs a second mushroom into his chest. “By the end of my first year I could name sixty poisons by tongue and taste nothing else at all. You've met my tea.”",
      choices: [
        { label: "Help him gather the safe ones for the clinic", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "foraging", amount: 30 }, msg: "You filled his chest by noon, and he only made you spit out one." },
        { label: "Lick one yourself and see if your body cares", tone: "demon", d: 2, qi: 24, affection: 5, msg: "Your body did not care; he took your pulse twice, frowned, and wrote something down." },
        { label: "Ask whether Old Mistress Ru's tea was worse", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "“Far worse,” he said, with deep pride, “and she lived to ninety-four.”" },
      ],
    },
    {
      id: "guwen_back_pages",
      minAffection: 35,
      look: "travel",
      title: "The Back Pages",
      text: "By a campfire on a windy ledge, Gu Wen turns his folio over and opens it from the back. The writing there is smaller. “Hm. Nobody reads these. These are the ones I lost, Patient. Every one, and what I would do differently.” He turns a page. “The first was a ferryman's boy with a fever I called nothing. I was twenty-three and certain.” He closes it gently. “A doctor who stops writing here has started lying to himself. I add one a year, if I'm lucky.”",
      choices: [
        { label: "Ask him to read you the first page aloud", tone: "right", r: 3, qi: 20, trust: 6, msg: "He read it through, steady to the last line, and slept better that night than he had in weeks." },
        { label: "Tell him to burn the back pages; regret slows hands", tone: "demon", d: 2, qi: 26, affection: 4, msg: "“Hm. No,” he said, and then, after a while, “But thank you for not pitying me.”" },
        { label: "Ask how many pages are left at the back", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "alchemy", amount: 25 }, msg: "Plenty, he said, and spent the rest of the night teaching you which fever draughts to brew." },
      ],
    },
    {
      id: "guwen_paper_kite",
      minAffection: 60,
      look: "festival",
      title: "A Kite of Prescriptions",
      text: "Spring wind on the ridge, and in the village below children are flying paper kites for the festival. Gu Wen watches with his hands behind his back. “Qingyang made one at eight, Brother. Rice paper from my prescriptions, string from my chest. I scolded him for the waste.” His fingers find his own wrist, out of habit. “He flew it anyway, off the highest bamboo terrace. I still have it, folded in the folio.” A long breath. “Hm. I'd like to see him fly something without a cauldron in his hands.”",
      choices: [
        { label: "Tell him that boy is still in there somewhere", tone: "right", r: 3, qi: 24, affection: 6, msg: "He nodded slowly and let go of his own wrist, which was answer enough." },
        { label: "Tell him the cauldron can be broken, if he asks", tone: "demon", d: 2, qi: 26, trust: 5, msg: "“Hm. Not yet,” he said, and you could hear how long he had considered it." },
        { label: "Buy a kite in the village and fly it with him", tone: "neutral", qi: 22, affection: 3, trust: 3, msg: "It snagged in a pine on the first try, and he laughed harder than you had ever heard him." },
      ],
    },
  ],
};
