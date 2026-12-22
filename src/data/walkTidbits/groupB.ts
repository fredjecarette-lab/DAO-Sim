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
        { label: "Give the dog your rations", tone: "right", r: 2, qi: 18, affection: 5, msg: "The dog trailed you both to the end of the ridge, and Lu Chen named it Little Hat, after his master’s old hat." },
        { label: "“A sect that forgets gets reminded”", tone: "demon", d: 2, qi: 22, trust: 4, msg: "Lu Chen laughed, then went quiet. “That sounds exactly like Han Feng, Big Brother.”" },
        { label: "“Three days of pine nuts?”", tone: "neutral", qi: 20, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "He described them at length and with feeling, then led you to a stand of pines worth the climb." },
      ],
    },
    {
      id: "luchen_night_goose",
      minAffection: 0,
      title: "The Goose on Watch",
      text: "Below the ridge a farm wakes in the mist, and a grey goose stands guard on the gatepost, honking at you both. Lu Chen salutes it, perfectly serious. “I owe geese, Big Brother! When I was ten, Master and I slept in a barn like that one, and a goose screamed the place down when bandits crept in at midnight. Master fought six of them barefoot.” He lowers his hand. “Master always said salute anyone who keeps the night watch. He never said they had to be people.”",
      choices: [
        { label: "Salute the goose with him", tone: "right", r: 2, qi: 16, affection: 5, msg: "Lu Chen beamed so hard that the goose, alarmed, withdrew into the barn with enormous dignity." },
        { label: "“So who ate the goose?”", tone: "demon", d: 1, qi: 20, affection: 3, trust: 2, msg: "He looked horrified, then confessed the farmer had roasted it the next winter, and you both laughed." },
        { label: "“Six bandits, barefoot? Show me”", tone: "neutral", qi: 22, trust: 3, skillXp: { skill: "might", amount: 25 }, msg: "He showed you the footwork on the frosty path and slipped twice, which he insisted was part of the form." },
      ],
    },
    {
      id: "luchen_fast_hands",
      minAffection: 35,
      look: "travel",
      title: "Fast Hands at Willow Ford",
      text: "Rain drives you both under the eaves of a ruined roadside shrine, where someone has left two dry buns on the offering stone. Lu Chen looks at them a long moment. “I've never told the juniors this. I was a pickpocket at Willow Ford market, Big Brother. Seven years old. I stole Master's purse the day we met.” He rubs his neck. “He caught my wrist, bought me a bun with his own money, and said fast hands should hold something worth keeping. Then he gave me a stick and called it a sword.”",
      choices: [
        { label: "Leave a copper on the stone", tone: "right", r: 3, qi: 20, trust: 5, msg: "Lu Chen dug out his last copper, set it beside yours with great ceremony, and saluted the shrine on the way out." },
        { label: "“Bet you can’t lift mine now”", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He failed three times, managed it on the fourth, then returned it with a bow so formal it was an apology." },
        { label: "“Tell the juniors. They’d love it”", tone: "neutral", qi: 18, affection: 3, trust: 3, msg: "He chewed on that all the way down the ridge, and walked lighter by the bottom." },
      ],
    },
    {
      id: "luchen_last_morning",
      minAffection: 60,
      title: "The Last Morning",
      text: "On a ledge above the sunset clouds, Lu Chen sits with his master's sword across his knees and, for once, no exclamation marks. “The morning of the duel, I was fourteen. I told Master I wanted a real sect, a real teacher. I said he was only an old man who fed dogs.” His thumb moves along the scabbard. “He laughed and sent me to buy rice. When I came back, the square was full of people cheering.” He looks at you. “I never took it back, Big Brother.”",
      choices: [
        { label: "“He saw who you became”", tone: "right", r: 3, qi: 24, affection: 6, msg: "He cried a little, then laughed. “Master would have called that a very good speech, Big Brother.”" },
        { label: "“The man they cheered will answer”", tone: "demon", d: 2, qi: 26, trust: 5, msg: "For once Lu Chen did not shout or argue. He only gripped the sword across his knees, and nodded, and nodded again." },
        { label: "Sit with him till dark", tone: "neutral", qi: 30, affection: 4, trust: 2, msg: "The sun went down without a word between you, and he stood up straighter than he had sat." },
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
        { label: "Ask him to brew her recipe", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "He recited most of it from memory, cursed the parts he had lost, and swore on his mother’s still you would have a jar by the new moon." },
        { label: "“I’d have charged him double”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "His roar sent a flock of crows out of the valley. “Mother would’ve hired you, kid.”" },
        { label: "“What did the still-house teach you?”", tone: "neutral", qi: 20, trust: 4, msg: "Patience, he said. When to let a thing sit, and never to trust a clear spirit too soon." },
      ],
    },
    {
      id: "hanfeng_standing_sleep",
      minAffection: 0,
      look: "winter",
      title: "Sleeping on Your Feet",
      text: "Snow comes down thick on the ridge, and Han Feng sets his back against a pine and closes his eyes, upright as a gatepost. “Sergeant Wei's trick, kid. Sleep on your feet, wake at a twig snapping. He stood a whole winter watch like that on the north wall.” One eye opens. “Fell over exactly once. In front of the Emperor's uncle. Got flogged and promoted the same week, 'cause the old goat had heard the assassins first.” He taps the gourd twice. “Heh. Taught me everything worth knowing.”",
      choices: [
        { label: "Take the first watch yourself", tone: "right", r: 2, qi: 20, trust: 5, msg: "He slept a full hour against the pine, snoring like a siege engine, and woke grumbling that you had let him." },
        { label: "Snap a twig to test him", tone: "demon", d: 2, qi: 22, affection: 5, skillXp: { skill: "ironbody", amount: 25 }, msg: "He had your wrist before the twig finished breaking, and laughed the snow out of his beard." },
        { label: "Learn to sleep standing up", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "Half an hour under the pine. He swore you had dozed; you swore you had not. Neither of you budged." },
      ],
    },
    {
      id: "hanfeng_grain_cart",
      minAffection: 35,
      look: "travel",
      title: "The Grain Cart",
      text: "At a rope bridge over a roaring gorge, Han Feng waits for you to cross first, then follows slowly. On the far side he taps his gourd twice. “Don't tell the pups. First fight I ever saw, I was sixteen, and I hid in a grain cart till it was over.” He snorts. “Old Ma found me. Didn't say a word, just handed me his canteen and stood in front of the cart till my legs worked. That's why I never shout at a scared boy, kid. Somebody stood in front of me once.”",
      choices: [
        { label: "“The pups have you in front”", tone: "right", r: 3, qi: 22, affection: 5, msg: "He stared at the roaring gorge a long while. “Thanks, kid,” he said at last, gruff as gravel, and tapped the gourd twice." },
        { label: "“Fear is strength without a target”", tone: "demon", d: 2, qi: 26, trust: 4, msg: "“Sounds like a fan man’s line,” he grunted. Next morning you heard him bellow it at the pups, word for word." },
        { label: "“What was in Old Ma’s canteen?”", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "“Vinegar,” he said, laughing. Old Ma swore it cured cowardice, and for one boy it had." },
      ],
    },
    {
      id: "hanfeng_letters_home",
      minAffection: 60,
      title: "Letters to Red Millet",
      text: "Lanterns come on in a village far below as you sit on a ledge with the gourd between you. Han Feng taps it twice and doesn't drink. “Never told my mother I was exiled, Commander. Paid a scribe every New Year to write that Captain Han was well and busy at court.” His big hands turn the gourd slowly. “She died nine years in, still boasting to the neighbours. Couldn't go home a disgrace, so I didn't go home at all.” He drinks at last. “Coward's choice. Kindest lie I ever told.”",
      choices: [
        { label: "Ride with him to her grave", tone: "right", r: 3, qi: 24, affection: 6, msg: "He said nothing for a long while. Then: “I’ll need a clean coat for it.”" },
        { label: "“The court owes her. I’ll collect”", tone: "demon", d: 2, qi: 26, trust: 5, msg: "He laughed once, hard, and poured one cup on the ground for her and another for the debt." },
        { label: "Pass the gourd; watch the lanterns", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "One by one the lanterns below went dark, and the gourd passed between you until it rattled empty." },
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
        { label: "Play him for a noodle bowl", tone: "right", r: 2, qi: 20, trust: 4, msg: "You won by two stones and bought him noodles in the village anyway. “A cruel kindness,” he said." },
        { label: "Play him with your eyes shut", tone: "demon", d: 2, qi: 24, affection: 5, msg: "You beat him by a single pine cone. He folded his fan, bowed to the board, and glowed with delight for the rest of the walk." },
        { label: "“Where does your hand hesitate now?”", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "“Only over you, my lord,” he said with a smile, and it was not entirely a joke." },
      ],
    },
    {
      id: "xiewuyou_tea_sweepings",
      minAffection: 0,
      title: "Tea-Room Sweepings",
      text: "Mist fills the valleys, and Xie Wuyou pours bitter oolong from a flask, offering you the first cup. “As a clerk, my lord, I could afford only the sweepings from the Grand Secretary's tea room. Stems, dust, broken leaves.” He sips, content. “When I became Grand Secretary I kept drinking them. The clerks decided it was a test of humility and began fighting over the dust.” The fan taps his chin. “I let them. The cleverest one stopped. I promoted him.”",
      choices: [
        { label: "“Best cup on the mountain”", tone: "right", r: 1, qi: 18, affection: 5, msg: "He knew it was a lie, treasured it anyway, and refilled your cup twice." },
        { label: "“And the clerks who kept fighting?”", tone: "demon", d: 2, qi: 22, trust: 4, msg: "“Still clerks,” he said pleasantly, sipping his dust, “and the humblest in the empire.”" },
        { label: "“What became of the clever one?”", tone: "neutral", qi: 20, affection: 2, trust: 3, stones: 20, msg: "A magistrate in the south now, Xie Wuyou said, who still sends a jar of sweepings every spring." },
      ],
    },
    {
      id: "xiewuyou_facing_door",
      minAffection: 35,
      title: "Facing the Door",
      text: "Hail drives you into a ruined shrine with one doorway, and Xie Wuyou sits against the far wall, facing it, as he always does. “You have noticed, my lord. Of course you have.” He folds the fan. “When I was twenty-one, Minister Pan fell down the archive stair. I was behind the shelves. I heard two pairs of feet go up and one come down.” He smiles at the doorway. “He became the third entry in my Ledger. I have not sat with my back to a door since.”",
      choices: [
        { label: "Guard the doorway for him", tone: "right", r: 2, qi: 22, trust: 5, msg: "For the rest of the storm he watched you instead of the doorway, and it looked like rest." },
        { label: "“Does the second pair still walk?”", tone: "demon", d: 3, qi: 26, affection: 3, trust: 2, msg: "“Until I find him a stair worthy of him,” he murmured, and his fan opened with a soft, pleased snap." },
        { label: "Point out the hole behind him", tone: "neutral", qi: 20, affection: 4, msg: "He turned, saw the gap in the back wall, and laughed until he had to move to a better corner." },
      ],
    },
    {
      id: "xiewuyou_wrong_stroke",
      minAffection: 60,
      look: "winter",
      title: "The Wrong Stroke",
      text: "Fresh snow lies smooth on the ridge. Xie Wuyou stops and, with the tip of his closed fan, writes a single character in it: patience. “My wife corrected this one every evening, my lord. She said I ended the last stroke too sharply, like a man who must have the last word.” He studies it. “I could write it properly. I have chosen not to, for twelve years. While it is wrong, there is still something for her to correct.” The fan does not open.",
      choices: [
        { label: "Write it correctly beside his", tone: "right", r: 3, qi: 24, affection: 6, msg: "His fan stilled over the two characters; then he asked you to leave his exactly as it was." },
        { label: "“Heaven will pay for every stroke”", tone: "demon", d: 2, qi: 28, trust: 5, msg: "He bowed very low in the snow, and the smile he rose with was not a kind one." },
        { label: "Let the snow cover it", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "By the next bend the character was gone. He did not look back, and walked a little closer at your side." },
      ],
    },
  ],
  baizhan: [
    {
      id: "baizhan_nick_nine",
      minAffection: 0,
      look: "travel",
      title: "Nick Nine",
      text: "Dawn on the ridge road, and Bai Zhan stops to run a thumb down his gilded spearhead. “Nick nine.” Nod. “Not a bandit. A mule. Old Zhao's best, Iron Belly. Kicked the spear out of my hands at Goose-Neck Pass and saved my life, 'cause the arrow went where my chest had been.” He almost smiles. “Bought him apples every market day after. Mule never forgave me for the spear.” He shoulders it again. “Road's long, Captain. Remember your mules.”",
      choices: [
        { label: "Buy apples for the packhorses", tone: "right", r: 2, qi: 18, affection: 5, msg: "One nod. “Good.” The packhorses have nosed your sleeves for apples ever since." },
        { label: "“That mule should’ve been stew”", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "A long flat look, then one short bark of a laugh that startled a hawk off the ridge." },
        { label: "“Tell me tomorrow’s nick now”", tone: "neutral", qi: 20, trust: 4, skillXp: { skill: "might", amount: 25 }, msg: "“One a night,” he said, but he showed you how that arrow should have been parried." },
      ],
    },
    {
      id: "baizhan_salt_bone",
      minAffection: 0,
      look: "summer",
      title: "Not a Drop",
      text: "Midsummer heat sits on the ridge, and Bai Zhan kneels at a thin spring to refill both your flasks, spilling nothing. “Salt-Bone Flats. Four days dry. Lost two horses and a cook.” He caps the flask. “Old Zhao gave his last cup to the drovers and walked the final day with a pebble under his tongue.” He holds the flask out to you. “Rich man. Walked like a drover. Since then I don't waste a drop, Captain. Not one.”",
      choices: [
        { label: "Drink last, as Old Zhao did", tone: "right", r: 2, qi: 18, trust: 5, msg: "He noticed, and the nod he gave you was slower than his usual one." },
        { label: "Splash him from the spring", tone: "demon", d: 1, qi: 20, affection: 5, msg: "He stood there dripping, mourned the wasted water for a moment, then very slowly scooped up a double handful and soaked you." },
        { label: "“How do you find water there?”", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "“Sand-finches at dusk. Follow them. Dig where the ground’s cool under your palm.” The longest lesson he had ever given you." },
      ],
    },
    {
      id: "baizhan_horse_ash",
      minAffection: 35,
      look: "winter",
      title: "A Horse Called Ash",
      text: "First snow on the ridge, and Bai Zhan's limp is worse than usual. He sees you notice. “Winter campaign. My horse, Ash, took a lance meant for me and came down on my leg.” He shifts his weight off it. “Lay under him all night in the snow. He kept me warm after he was gone.” He looks out at the white slope. “Never rode again, Captain. Told the army it was the leg. It wasn't the leg.” He nods once, at nothing. “Road's long. I walk it.”",
      choices: [
        { label: "Match his pace without a word", tone: "right", r: 2, qi: 20, affection: 4, trust: 2, msg: "Halfway down he slowed of his own accord, and you both admired a view that neither of you looked at." },
        { label: "“I’ll find a horse that holds”", tone: "demon", d: 2, qi: 24, trust: 4, msg: "He snorted. Then, very quietly, he asked what colour it would be." },
        { label: "Offer a drill for the leg", tone: "neutral", qi: 22, affection: 2, trust: 3, skillXp: { skill: "ironbody", amount: 30 }, msg: "Three drills, grumbled through in snow to the shins, and he walked the last li with barely a hitch." },
      ],
    },
    {
      id: "baizhan_two_notes",
      minAffection: 60,
      title: "Two Notes",
      text: "In the terraced fields below, two boys whistle to each other across the paddies. Bai Zhan stops and listens. “Ke and I did that. Two notes, high then low. Meant ‘come home’.” He looks at his boots. “I told him to join the Iron Legion, Captain. Steady pay, I said. The Legion always feeds its men.” His jaw works. “He wrote that the food was late. First line. Read that one a hundred times before I knew the rest.” Then, quietly, he whistles: high, then low.",
      choices: [
        { label: "Whistle the two notes back", tone: "right", r: 3, qi: 24, affection: 6, msg: "He stopped walking, barked his one short laugh, and his eyes were wet." },
        { label: "“Whoever starved them will pay”", tone: "demon", d: 2, qi: 26, trust: 5, msg: "He nodded, slowly. When the words came, they were only: “Together, then.”" },
        { label: "“Ke chose the pay too”", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "Silence down the whole slope. At the bottom, gruffly: “He did. Stubborn as me.”" },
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
        { label: "Ask him to examine that goat", tone: "right", r: 2, qi: 16, affection: 4, trust: 2, skillXp: { skill: "vitality", amount: 25 }, msg: "He climbed the pasture, examined it thoroughly, and pronounced it a malingerer of the first order." },
        { label: "“How many still limp for you?”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Hm. Only the ones who argued,” he said, and took your pulse for no medical reason whatsoever." },
        { label: "Ask to read the goat’s entry", tone: "neutral", qi: 20, trust: 4, msg: "Three lines long, and it ended in a child’s hand: ‘Goat ungrateful.’" },
      ],
    },
    {
      id: "guwen_taste_once",
      minAffection: 0,
      title: "Taste Everything Once",
      text: "After rain the ridge is thick with mushrooms, and Gu Wen picks one, sniffs it and, alarmingly, licks it. “Hm. Mild. Don't do that.” He drops it. “At Cinnabar Pill Valley my teacher, Old Mistress Ru, made us taste every herb in the hall once. A grain of each. Including the ones that kill.” He packs a second mushroom into his chest. “By the end of my first year I could name sixty poisons by tongue and taste nothing else at all. You've met my tea.”",
      choices: [
        { label: "Gather the safe ones with him", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "foraging", amount: 30 }, msg: "His chest was full by noon. He only made you spit out one, and only after you had chewed it." },
        { label: "Lick one and dare your body", tone: "demon", d: 2, qi: 24, affection: 5, msg: "Your body did not care. He took your pulse twice, frowned, and wrote something down." },
        { label: "“Was her tea worse than yours?”", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "“Far worse,” he said, with the deepest pride you had ever heard in him. “She lived to ninety-four.”" },
      ],
    },
    {
      id: "guwen_back_pages",
      minAffection: 35,
      look: "travel",
      title: "The Back Pages",
      text: "By a campfire on a windy ledge, Gu Wen turns his folio over and opens it from the back. The writing there is smaller. “Hm. Nobody reads these. These are the ones I lost, Patient. Every one, and what I would do differently.” He turns a page. “The first was a ferryman's boy with a fever I called nothing. I was twenty-three and certain.” He closes it gently. “A doctor who stops writing here has started lying to himself. I add one a year, if I'm lucky.”",
      choices: [
        { label: "“Read me the first page”", tone: "right", r: 3, qi: 20, trust: 6, msg: "His voice held steady to the last line. That night by the fire he slept like a man with one less stone in his chest." },
        { label: "“Burn them. Regret slows hands”", tone: "demon", d: 2, qi: 26, affection: 4, msg: "“Hm. No.” Then, after a while: “But thank you for not pitying me.”" },
        { label: "“How many blank pages are left?”", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "alchemy", amount: 25 }, msg: "“Plenty,” he said, and spent the rest of the night teaching you which fever draughts to brew." },
      ],
    },
    {
      id: "guwen_paper_kite",
      minAffection: 60,
      look: "festival",
      title: "A Kite of Prescriptions",
      text: "Spring wind on the ridge, and in the village below children are flying paper kites for the festival. Gu Wen watches with his hands behind his back. “Qingyang made one at eight, Patient. Rice paper from my prescriptions, string from my chest. I scolded him for the waste.” His fingers find his own wrist, out of habit. “He flew it anyway, off the highest bamboo terrace. I still have it, folded in the folio.” A long breath. “Hm. I'd like to see him fly something without a cauldron in his hands.”",
      choices: [
        { label: "“That boy is still in there”", tone: "right", r: 3, qi: 24, affection: 6, msg: "His fingers let go of his own wrist. “Hm,” he said, softly, and watched the kites until the wind dropped." },
        { label: "“Ask, and I’ll break the cauldron”", tone: "demon", d: 2, qi: 26, trust: 5, msg: "“Hm. Not yet,” he said, and you could hear how long he had already weighed it." },
        { label: "Buy a kite and fly it", tone: "neutral", qi: 22, affection: 3, trust: 3, msg: "It snagged in a pine on the first try, and he laughed harder than you had ever heard him laugh." },
      ],
    },
  ],
};
