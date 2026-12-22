// Companion story packs A: the Cloudpeak, Azure Mist, Crimson Gorge and Jade Metropolis cast
// (linyue, waner, qingxue, sutang, luchen, hanfeng, yunxi, mingyue, huaqian, xiewuyou, chilian,
// ruoxi, shenlian, qingcheng). Written to docs/STORY_BIBLE.md (cast table, tone rules, genre
// dynamics) and src/types/companionStory.ts. Speech inside narration uses “curly quotes”.
import type { CompanionStoryPack } from "../../types/companionStory";
import type { MilestoneSceneDef } from "../../types/game";

type StageGate = Pick<MilestoneSceneDef, "stageNum" | "reqAffection" | "reqTrust" | "reqQuestStage">;

/**
 * Milestone thresholds, copied from genericMilestones so pacing stays the same.
 * Pack bond quests have four steps, so stage V asks for the finished quest (4) instead of 5.
 */
const STAGE: Record<1 | 2 | 3 | 4 | 5, StageGate> = {
  1: { stageNum: 1, reqAffection: 28, reqTrust: 24, reqQuestStage: 1 },
  2: { stageNum: 2, reqAffection: 48, reqTrust: 38, reqQuestStage: 2 },
  3: { stageNum: 3, reqAffection: 68, reqTrust: 52, reqQuestStage: 3 },
  4: { stageNum: 4, reqAffection: 78, reqTrust: 62, reqQuestStage: 4 },
  5: { stageNum: 5, reqAffection: 92, reqTrust: 78, reqQuestStage: 4 },
};

// =====================================================================================
// LIN YUE — Lin Feng's sister, the luck anchor the Script needs dead
// =====================================================================================
const LINYUE: CompanionStoryPack = {
  id: "linyue",
  age: 19,
  ageText: "19",
  maturity: "young",
  nature: "pure",
  chapter: 1,
  title: "Fallen Chosen's Sister",
  sectRole: "Lotus Healer",
  bio: "Lin Feng's gentle little sister, a healer with a rare Gentle Dew vein. Your Fate Sight shows her thread is red, bound to her brother's, with a black knot tied in it: the Script has already written the night she dies.",
  backstory:
    "Lin Yue grew up in exile beside her brother, mending his broken bones with a Gentle Dew vein that could knit flesh before she could read. Fairy Yun Xi sheltered the two orphans in Azure Mist, and for years Lin Yue was simply the quiet girl who boiled the medicine. Then the ring on Lin Feng's finger began to whisper, and her brother began to change. What she does not know is that the Script has cast her as his luck anchor: her death in his arms is the grief that will awaken his true bloodline. The 'accidents' around her are not accidents. When she flees a pack of her brother's rivals and stumbles to your ruined gate, you are the first person who looks at her as if she were already a corpse, and then decides she will not be one.",
  personalityTags: ["Soft-Spoken Healer", "Stubborn Underneath", "Quietly Brave"],
  favoriteThings: ["Lotus-root broth on rainy nights", "Pressed flowers between scripture pages", "Being thanked by name"],
  petPeeves: ["People who say 'it was fated'", "Wasted bandages", "Being talked over like a child"],
  spicyQuirk:
    "Takes your pulse far longer than any diagnosis needs, notices it quicken when she leans closer, and pretends she lost count so she has to start over.",
  likes: ["sutang", "yunxi", "shenlian", "qingxue"],
  dislikes: ["waner"],
  relations: [
    { id: "sutang", kind: "friend", note: "Her best friend since the Azure Mist tea terraces; the only one who calls her 'Little Mushroom'." },
    { id: "yunxi", kind: "kin", note: "Fairy Yun Xi raised her and Lin Feng; she still writes to her every new moon." },
    { id: "shenlian", kind: "mentor", note: "Teaches her pulse reading and how to tell a man he is dying without flinching." },
    { id: "waner", kind: "rival", note: "Wan'er watches her like a cat watches a songbird. Lin Yue keeps her distance." },
  ],
  voice:
    "Soft, polite, a little breathless; trails off with '...' and apologises too often. Uses healer's metaphors (pulse, fever, binding). Calls the player 'Senior Brother' early, '{name}' only when she is very brave. As the arc goes on her sentences get shorter and firmer.",
  arrivalScene:
    "Dusk, and rain hissing on the broken roof tiles of Cloudpeak's gate. A girl in a mud-soaked healer's apron climbs the last of the broken steps with a medicine basket hugged to her chest, three torch-carrying disciples of the Lin clan laughing somewhere below. She asks for water, not shelter. Through your Fate Sight her thread is red, bound to a gold one far away, and a hand's breadth from her wrist it is tied in a black knot, pulled very tight.",
  recruitSteps: [
    {
      title: "1. A Black Thread at the Gate",
      desc: "Lin Yue shelters beneath your ruined gate, fleeing her brother's rivals. Her thread is red, pulled into a hard black knot: the Script has marked her to die tonight.",
      dialogueLine:
        "Stepping between her and the torches, calm as still water: “This mountain is mine. Whoever chases a healer up it will find nothing at the top but me.”",
      replyLine:
        "*She stares at your back as the torches hesitate, then retreat.* “You didn't even raise your voice... I'm Lin Yue. I can pay you back. I can set bones, brew fever tea, anything. Just please don't send me to my brother.”",
      innerThought: "Everyone says Cloudpeak's ruins are haunted. The ghost here is gentler than my own family.",
    },
    {
      title: "2. Warm Tea and a Room by the Herbs",
      desc: "Brew Spirit Grass tea and give Lin Yue a modest stipend and a room beside the herb terraces.",
      reqHerbs: { grass: 1 },
      reqStones: 15,
      dialogueLine:
        "Setting a steaming cup in her cold hands: “Stay. Heal what breaks here. And if anything strange happens near you (a falling beam, a bad well), tell me first.”",
      replyLine:
        "*She wraps both hands around the cup and laughs shakily.* “You talk as if bad luck follows me. ...It does, doesn't it. Fine. I'll tell you first, Senior Brother.”",
      innerThought: "Why does he look at me as though he's memorising me? As though he's afraid I'll vanish?",
    },
  ],
  bondQuest: {
    companionId: "linyue",
    title: "The Girl Who Was Written to Die",
    subtitle: "Luck anchor, a brother's grief, and the night that never happens",
    steps: [
      {
        id: "linyue_b1",
        title: "I. Accidents That Aren't",
        chapterTheme: "arrival",
        storyPrompt:
          "A roof beam cracks over Lin Yue's sickroom; the well beside her terrace turns bitter overnight. Your Fate Sight shows the black knot tightening. Bring Dew Grass and a Qi Pill so she can brew a purging tonic, and reinforce her eaves before the Script tries again.",
        completionReply:
          "*She sniffs the tonic, then the new beam above her bed, then you.* “You fixed the roof before it fell, and the well before I drank. ...Senior Brother, how do you always know?”",
        innerThought: "He doesn't answer. He just smiles, the way you smile at a patient you've decided not to lose.",
        reqAffection: 30,
        reqResources: { dew_grass: 6, ironwood: 6 },
        reqPills: 1,
        rewardInsight: 1,
        rewardStones: 90,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "foraging", amount: 50 },
      },
      {
        id: "linyue_b2",
        title: "II. The Healer's Ward",
        chapterTheme: "duty",
        storyPrompt:
          "Lin Yue asks to run the sect's sickroom herself. Stock it with herbs and a Shield Talisman for the door, so that whatever the Script sends next finds a healer standing her ground instead of a victim waiting in bed.",
        completionReply:
          "*She ties her sleeves back with a strip of bandage and plants her feet in the doorway.* “If something comes for me now, it'll have to get past forty jars of bitter medicine and a very rude girl. Is that a good ward?”",
        innerThought: "For the first time I want to be dangerous. Only a little. Only to the things that come for us.",
        reqAffection: 45,
        reqTrust: 30,
        reqHerbs: { grass: 3, lotus: 1 },
        reqScrolls: { shieldTalisman: 1 },
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 4,
        xpBonus: { skill: "alchemy", amount: 60 },
      },
      {
        id: "linyue_b3",
        title: "III. The Scene Her Brother Was Promised",
        chapterTheme: "crisis",
        storyPrompt:
          "The Script has not given up on its page. At the Azure Mist lotus rites, where Lin Yue kneels to bless the springs that raised her, it writes a 'stray' tribulation bolt for her terrace, so that her brother can hold her body and grieve his way back into Heaven's favour. You read the page. Prove your strength and stand in the lightning's path, so the brother the Script keeps rewriting watches the villain save his sister instead.",
        completionReply:
          "*Smoke curls off your sleeve. Lin Yue's hands are already on your burns, shaking, furious.* “You knew. You knew it would hit me and you stood there anyway! And my brother just... watched. He stood in the crowd like a man waiting for his cue.”",
        innerThought: "The thread around my wrist used to feel cold. Tonight it feels like nothing at all, as if it's been cut.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 220,
        reqScrolls: { breakTalisman: 1 },
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "linyue_anchor_broken",
      },
      {
        id: "linyue_b4",
        title: "IV. What To Do With Lin Feng",
        chapterTheme: "covenant",
        storyPrompt:
          "Lin Yue knows now: she was written to die so her brother could rise. She asks you one thing: whatever you have done with his luck, and whatever you still mean to do, let him live. Not for his sake, but because she wants to be the one who tells him what he became. Fund her journey to Azure Mist and give her your answer. Whether you mean it as mercy or as patience is yours to know.",
        completionReply:
          "*She folds your answer into her sleeve like a prescription.* “I'm not his anchor any more. I'm not anyone's ending. I'm Lin Yue of Cloudpeak, and I choose where I stand.” *A pause; a very small smile.* “Next to you. In case you couldn't tell.”",
        innerThought: "Maybe he spared Brother for my sake, or maybe for some reason darker than I can see. I find I don't mind, as long as he keeps looking at me like that.",
        reqAffection: 75,
        reqTrust: 55,
        reqStones: 280,
        reqHerbs: { lotus: 2 },
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_linyue_complete",
      },
    ],
  },
  milestones: [
    {
      id: "linyue_m1",
      ...STAGE[1],
      title: "The Bitterest Tea in Cloudpeak",
      subtitle: "She has been practising a tonic. You are the test subject.",
      kind: "fun",
      sceneText:
        "*Lin Yue presents a cup with the solemnity of a sect elder. It is green-black and smells of regret.* “It's for your meridians. Drink it all. ...Please?” *You drink it all. She watches your face, waiting for the grimace that never comes, and finally bursts out laughing.* “You're impossible! Brother spat out my medicine for ten years and you just… thank you. Truly. I'll make it sweeter next time. Maybe.”",
      innerThought: "He drank something terrible because I made it. Brother used to pour mine into the plum pots when he thought I wasn't looking.",
      deltas: { affection: 2, trust: 2, awe: 1 },
    },
    {
      id: "linyue_m2",
      ...STAGE[2],
      title: "Rain on the Herb Terrace",
      subtitle: "A storm, a covered lotus bed, and one brave decision.",
      kind: "kiss",
      sceneText:
        "*A summer storm catches you both covering the lotus beds with oilcloth. When the last stake is in, she is soaked, laughing, and much closer than she meant to be.* “Senior Brother, the black knot you keep looking at… is it still there?” *You tell her it is looser every day.* “Then I'm going to do something before it changes its mind.” *She rises on her toes and kisses you, quick and clumsy and certain, then hides her face in your wet collar.* “...That was medicine too.”",
      innerThought: "I used to think courage was what Brother had. It turns out it's just deciding, and then not taking it back.",
      deltas: { affection: 3, trust: 2 },
    },
    {
      id: "linyue_m3",
      ...STAGE[3],
      title: "Night Watch in the Sickroom",
      subtitle: "She keeps watch over your wounds. You keep watch over her thread.",
      kind: "fun",
      sceneText:
        "*After the lightning at the lotus rites she refuses to leave your bedside. Near the third watch she gives up pretending and curls against your good shoulder.* “Senior Brother... {name}. When you look at people, you see how their stories end, don't you?” *You do not deny it.* “Then don't tell me mine. I want to find out with you.” *She falls asleep holding your wrist, two fingers still resting on your pulse.*",
      innerThought: "He has the steadiest pulse I have ever felt. Like a man who has already died once and isn't afraid of it.",
      deltas: { affection: 3, trust: 3, awe: 1 },
    },
    {
      id: "linyue_m4",
      ...STAGE[4],
      title: "Lantern Under the Lotus Canopy",
      subtitle: "The night she was written to die passes. She spends it with you.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*The date the Script once set for her death comes and goes in the silence of the herb terrace. Lin Yue lights a single lantern, then unties her hair ribbon and presses it into your palm.* “Tonight was supposed to be the end of me. I'd like it to be... something else.” *Her fingers fumble the knot of your sash, twice; she laughs at herself, scarlet to the throat, and lets you guide her hands.* “I've bandaged a hundred men and I've never once been shy. Why am I shaking?” *You kiss the pulse fluttering under her jaw until she stops asking, and the lantern burns low behind the lotus screen.* *At dawn she is wrapped in your inner robe, sleeves past her fingertips, pretending to be asleep so you won't leave yet.*",
      innerThought: "Not anyone's anchor. Not anyone's grief. Just his, because I chose it. ...And I would very much like to choose it again.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "linyue_m5",
      ...STAGE[5],
      title: "A Thread No Script Can Read",
      subtitle: "Crown Lin Yue as your Dao Partner.",
      kind: "elevation",
      elevationRank: "Dao Partner",
      sceneText:
        "*Before the restored Cloudpeak hall, with Su Tang crying openly and Fairy Yun Xi's blessing sent on a mist-crane, you tie a red cord around Lin Yue's wrist. Through your Fate Sight the black knot is long gone, and the red that bound her to her brother has frayed loose; in its place runs a colour the Heavenly Script has no word for.* “I don't need to know where it ends,” *she says, lacing her fingers through yours.* “I already know who's holding the other side.”",
      innerThought: "They wrote me as a tragedy. I'm going to be the happiest woman on this mountain out of spite.",
      deltas: { affection: 4, trust: 4, awe: 2, righteous: 4 },
    },
  ],
  idleThoughts: [
    "Senior Brother looked at my wrist again today. I think he's checking on something only he can see.",
    "Su Tang says half the sect is in love with him. I told her that's a very unscientific number.",
    "The well water tastes sweet again. I tested it four times anyway.",
    "Brother's last letter didn't sound like him. It sounded like an old man using his hand.",
    "New moon. I wrote to Fairy Yun Xi about the roof, the well and the tea. I didn't write about the way he looks at my wrist.",
    "If I'm fated to die young, I'd better finish this herbal before then. Out of principle.",
    "Wan'er asked me which of my jars is the bitterest. I moved that jar to a higher shelf.",
    "Gentle Dew runs stronger in the rain. Fairy Yun Xi said the sky was lending a hand. I've decided this sky owes me several.",
  ],
};

// =====================================================================================
// SU TANG — tea-terrace maid, gossip scout, sees more than she lets on
// =====================================================================================
const SUTANG: CompanionStoryPack = {
  id: "sutang",
  age: 20,
  ageText: "20",
  maturity: "young",
  nature: "grey",
  chapter: 1,
  title: "Peach-Blossom Attendant",
  sectRole: "Courtyard Maid & Scout",
  bio: "A tea-terrace maid who pours, smiles, and remembers every word said in front of her. People talk freely around servants; Su Tang has been counting on it for years.",
  backstory:
    "Su Tang was left on the steps of an Azure Mist tea house as a baby and raised among kettles, ledgers and drunk inner disciples. She learned early that a maid is furniture, and furniture hears everything. By sixteen she was selling whispers to anyone who paid: elders, rival sects, even Lin Feng's hot-headed cousin Lin Hao. Lin Yue was the one person she never sold, the friend who stitched her burns and never asked what the coins were for. Su Tang heard the Lin clan's plans for her friend over the teacups a day early, and was already climbing toward Cloudpeak's ruins with a basket and a list of everyone who wanted Lin Yue dead when its new master first saw her. Through your Fate Sight her thread is plain grey; the Script did not even give her a name. She is beginning to suspect that is the most useful thing about her.",
  personalityTags: ["Chatterbox With a Ledger", "Fiercely Loyal Friend", "Opportunist"],
  favoriteThings: ["Honeyed osmanthus cakes", "A secret nobody else knows yet", "Ribbons in absurd colours"],
  petPeeves: ["Stingy tippers", "People who think maids are deaf", "Lukewarm tea"],
  spicyQuirk:
    "Refills your cup whether it's empty or not, leaning in to breathe the day's gossip against your ear, then asks with wide innocent eyes whether the Sect Master would like anything else poured tonight.",
  likes: ["linyue", "mingyue", "hanfeng"],
  dislikes: ["xiewuyou"],
  relations: [
    { id: "linyue", kind: "friend", note: "Best friends since the tea terraces. Su Tang would burn the Nine Provinces for her and pour tea on the ashes." },
    { id: "xiewuyou", kind: "rival", note: "They deal in the same whispers. He pays better; she listens better." },
    { id: "hanfeng", kind: "friend", note: "He tips well, swears colourfully and never pinches. Her favourite customer." },
    { id: "mingyue", kind: "friend", note: "Trades gossip for songs on the Inner Pavilion roof." },
  ],
  voice:
    "Fast, bright, run-on sentences full of 'they say…', 'between you and me', 'you didn't hear it from me'. Prices everything in cups of tea. When she is frightened or serious, the chatter stops dead and she speaks in very short, flat sentences.",
  arrivalScene:
    "The tea-terrace maid you saw climbing the slope, gossiping to herself, turns up at your gate with a bamboo tea chest on her back and a wooden ladle held like a sword. “So you're the new master of the haunted mountain.” She looks you up and down. “Less haunted than advertised. Listen: a friend of mine may come up this stair soon with torches behind her, and I'd like somebody up here who isn't afraid of torches.” Her thread is plain grey, and it glints when she lies; it does not glint now. “Do you need a maid? I'm very cheap, and I know who's been paid to poison your well.”",
  recruitSteps: [
    {
      title: "1. The Maid Who Brought a List",
      desc: "Su Tang offers you a scrap of paper: the names of everyone in Azure Mist who has asked questions about Lin Yue lately.",
      dialogueLine:
        "Reading the list without a flicker: “Lin Hao, two Azure Peak outer elders, and a man in a gold-threaded sash. You have very good ears, Miss Su.”",
      replyLine:
        "*Her eyes widen; then she grins like a cat with a whole fish.* “Most people ask how I got it. You went straight to the gold sash. ...Oh, I'm going to like working for you.”",
      innerThought: "He read the dangerous name first. People who do that are either very smart or very scary. Possibly both. Lovely.",
    },
    {
      title: "2. A Stipend and a Tea Station",
      desc: "Pay Su Tang a proper wage and give her the old gate kitchen for her tea station, the best listening post on the mountain.",
      reqStones: 45,
      dialogueLine:
        "Handing her the kitchen key: “Pour for anyone who climbs this mountain. Remember everything. Sell nothing about Lin Yue, ever.”",
      replyLine:
        "*She bites the key like a coin, then tucks it into her collar.* “Never sold her before, won't start now. Everyone else, though? You'll know what they had for breakfast by noon.”",
      innerThought: "First employer who's told me what not to sell. That's how you know he's serious.",
    },
  ],
  bondQuest: {
    companionId: "sutang",
    title: "Nobody's Name in the Script",
    subtitle: "Teacups, spies, and the power of being overlooked",
    steps: [
      {
        id: "sutang_b1",
        title: "I. Screens for the Gate Kitchen",
        chapterTheme: "arrival",
        storyPrompt:
          "Su Tang wants bamboo tea-screens for the gate kitchen, thin enough to hear through and thick enough that guests forget she's there. Bring Spirit Bamboo and she'll turn a ruined kitchen into Cloudpeak's ear.",
        completionReply:
          "*She taps the new screens with approval.* “Perfect. Three visitors today already argued about you behind these thinking I was scrubbing pots. One thinks you're a saint. One thinks you're a fraud. One is sleeping with the other one's wife. Shall I go on?”",
        innerThought: "He laughed at the wife part. Good. A master with no sense of humour is a master who sells you out.",
        reqAffection: 30,
        reqResources: { spirit_bamboo: 10 },
        rewardInsight: 1,
        rewardStones: 85,
        affGain: 8,
        trustGain: 7,
        xpBonus: { skill: "logging", amount: 50 },
      },
      {
        id: "sutang_b2",
        title: "II. The Mole in the Kitchen",
        chapterTheme: "duty",
        storyPrompt:
          "Someone in the outer court is passing notes to Lin Hao. Su Tang knows who, but proving it needs marked tea leaves and a forged letter for bait. Supply Spirit Ink and Stones, then watch her work.",
        completionReply:
          "*She sets the intercepted letter in front of you like a tray of cakes.* “Outer disciple Feng, third bunk from the door. He'll swear it's a love letter. It isn't. Do I get a bonus? I'd like a bonus. Ribbons count.”",
        innerThought: "I used to sell this kind of thing to whoever paid. Now there's a whole mountain I'd rather keep safe. That's new.",
        reqAffection: 45,
        reqTrust: 30,
        reqStones: 120,
        reqResources: { spirit_ink: 6 },
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 3,
        xpBonus: { skill: "scribing", amount: 50 },
      },
      {
        id: "sutang_b3",
        title: "III. The Poisoned Pot",
        chapterTheme: "crisis",
        storyPrompt:
          "Su Tang's old contacts offer her a fortune to put 'one harmless powder' into Lin Yue's evening tea: another Correction wearing a merchant's face. She comes to you white-faced and silent. Supply an antidote pill and herbs so she can play along, switch the pots, and catch the buyer in the act.",
        completionReply:
          "*Her hands are steady until the buyer is dragged away. Then she sits on the kitchen floor.* “They offered me more than I've earned in my whole life. Before you, I might've... no. No, I never would have, not her. But I'd have taken their money and run. Today I didn't even think about it.”",
        innerThought: "The Script didn't bother naming me. Fine. Nobody watches the maid, and the maid just saved the anchor.",
        reqAffection: 60,
        reqTrust: 42,
        reqPills: 2,
        reqHerbs: { grass: 3, orchid: 1 },
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 10,
        trustGain: 11,
        setFlag: "sutang_refused_the_poison",
      },
      {
        id: "sutang_b4",
        title: "IV. The Teacup Network",
        chapterTheme: "covenant",
        storyPrompt:
          "Su Tang proposes something bigger: a web of maids, porters, ferrymen and tea-girls across the Nine Provinces, all reporting to Cloudpeak. People nobody looks at. Fund the network and give her a seat in the Shadow Intelligence Hall.",
        completionReply:
          "*She sits in the Shadow Hall chair, then stands, then sits again, swinging her feet.* “Forty-one teahouses, nine ferries and the laundry of the Azure Peak Saintess. Every person the Script forgot to name, listening for you. ...Say it's good. I want to hear you say it.”",
        innerThought: "He said 'brilliant'. Not 'good'. I'm going to remember that word until I die, and I'm not even in the book.",
        reqAffection: 75,
        reqTrust: 55,
        reqStones: 300,
        reqResources: { spirit_ink: 8, silver_minnow: 6 },
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        aweGain: 4,
        setFlag: "bond_sutang_complete",
      },
    ],
  },
  milestones: [
    {
      id: "sutang_m1",
      ...STAGE[1],
      title: "Gossip Hour",
      subtitle: "Every evening, one pot of tea, every rumour on the mountain.",
      kind: "fun",
      sceneText:
        "*Su Tang has decided that gossip hour is now official, with a little brass bell to open it.* *She rings it.* “Item one: the gate guard is learning poetry to impress the laundry girl, and it's going very badly. Item two: somebody keeps leaving rice cakes on the founder's old shrine, and I will find out who.” *She rings it again and taps your nose with her brush.* “Item three: the Sect Master owes me a secret. One. I've told you a hundred.” *You admit you cannot whistle. She stares at you as if you had handed her a pearl.* “That's the worst secret I've ever bought. I'm keeping it forever.”",
      innerThought: "One secret out of him at last, and it's that he can't whistle. I'm going to test it at breakfast. I'm going to test it every breakfast.",
      deltas: { affection: 2, trust: 2 },
    },
    {
      id: "sutang_m2",
      ...STAGE[2],
      title: "The Secret She Doesn't Sell",
      subtitle: "She finally has a piece of gossip she'll keep to herself.",
      kind: "kiss",
      sceneText:
        "*On the gate-kitchen steps she is unusually quiet, turning a ribbon over and over.* “I worked out who you're sweet on. I worked it out ages ago, actually. I just didn't want to be wrong.” *She kisses you before you can reply, then pulls back with flaming cheeks.* “That's not for sale. That's the first thing I've ever had that isn't for sale. Don't you dare tell anyone. ...Well. Tell Lin Yue. She'll squeal.”",
      innerThought: "Years of selling secrets, and the best one I'll never sell.",
      deltas: { affection: 3, trust: 2 },
    },
    {
      id: "sutang_m3",
      ...STAGE[3],
      title: "What the Maid Remembers",
      subtitle: "She tells you the one thing she has never told anyone.",
      kind: "fun",
      sceneText:
        "*Late, with the kettle cold, she tells you the truth: the night she was left at the tea house, someone tucked a note into her swaddling. She has never shown anyone.* “It just says 'Tang', in a nice hand. That's all I got. Not even a family name.” *You tell her a name is something you choose, not something you're given. She snorts, then leans her head on your arm.* “That's a very Sect Master thing to say. ...Say it again, slower.”",
      innerThought: "I spend all day learning other people's secrets. He's the first one who made me want to give one away.",
      deltas: { affection: 3, trust: 3 },
    },
    {
      id: "sutang_m4",
      ...STAGE[4],
      title: "The Kettle Can Wait",
      subtitle: "For one night the gossip stops.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*She tugs you into her little room behind the tea station by your belt, ribbons on every hook, and kicks the door shut with her heel.* “I've poured for you a hundred nights and wondered every single one.” *She pulls the ribbon from her hair, then the one at her collar, watching your face the whole time.* “There. Now you know a secret about me nobody's ever bought.” *For once she runs out of words entirely, and the lamp goes out with a hiss.* *Outside, the kettle boils dry; in the morning she serves the whole outer court with a smug little hum and a bruise of a kiss she hasn't bothered to hide.*",
      innerThought: "Let them gossip about the maid for once. I'll know every word they say, and I'll be smiling.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "sutang_m5",
      ...STAGE[5],
      title: "Lady of the Teacup Court",
      subtitle: "Raise Su Tang to Imperial Concubine of the Inner Pavilion.",
      kind: "elevation",
      elevationRank: "Imperial Concubine",
      sceneText:
        "*Su Tang walks into the Crimson-Jade Inner Pavilion in silk for the first time in her life, nearly trips on the hem, and catches herself on your arm with a scandalised giggle.* “A maid with a court title. The Script must be furious.” *You fasten the phoenix ribbon at her waist; she ties one of her own ridiculous ribbons around your wrist in return.* “Fair trade. Now everyone will know whose tea you drink.”",
      innerThought: "Nobody's name in the book. My name on his court rolls. I'll take that trade every time.",
      deltas: { affection: 4, trust: 4, awe: 2 },
    },
  ],
  idleThoughts: [
    "Granny Wu could read a man by which hand holds his cup. He holds it with whichever hand is farther from the door. I'm still working out what that means.",
    "Three teahouses in Qingyun Border Market say a 'gentle young master' rebuilt Cloudpeak. Gentle. Ha!",
    "Porters can smell a man who's never carried anything. That's why the expensive spies get half the truth.",
    "Little Mushroom went scarlet when he walked past the herb terrace. I knew it. I KNEW it. Pay up, Han Feng.",
    "Willow Teahouse rule: pour from the left, so the guest's sword hand stays free. I pour from the left for him. Habit. Probably.",
    "I should learn to fight. Then again, I already have a Sect Master who glares people to death.",
    "Wan'er tips in pearls and Han Feng in coppers. Han Feng's coppers buy more, because he never asks for anything back.",
    "Every teahouse in Azure Mist has a girl like me. Not one of them is in anybody's story. I checked. I asked.",
  ],
};

// =====================================================================================
// YE WAN'ER — Crimson Moon enchantress who saw through the mask on day one
// =====================================================================================
const WANER: CompanionStoryPack = {
  id: "waner",
  age: 24,
  ageText: "24",
  maturity: "young",
  nature: "wicked",
  chapter: 1,
  title: "Crimson Moon Enchantress",
  sectRole: "Shadow Tactician",
  bio: "The only person on the mountain who saw the predator behind your gentle smile on the first day. She doesn't want to stop you. She wants a front-row seat.",
  backstory:
    "Ye Wan'er is the unacknowledged daughter of a Crimson Moon marquis, raised in a house where every smile hid a knife and she learned to wear both. She has poisoned two suitors, ruined a minor sect for sport, and been bored nearly every day of her life. The Script has a page for her too: the wicked seductress who drugs Lin Feng in the second chapter and is slain by him in a righteous fury, a lesson for the hero about the dangers of beautiful women. Your Fate Sight shows her black thread, but Wan'er does not see it. What she sees is a soft-spoken young master who looked at her like he already knew how her story ended and found it dull. She had never once been found dull. She climbed your wall that same night.",
  personalityTags: ["Delighted Villainess", "Theatrical", "Possessive Admirer"],
  favoriteThings: ["Watching a hypocrite realise he's been played", "Spiced plum wine", "Front-row seats"],
  petPeeves: ["Sermons", "Boring endings", "Anyone else touching his sleeve"],
  spicyQuirk:
    "Narrates your schemes back to you in a stage whisper while sitting on your desk, and rewards every clever twist by sliding a little further into your lap, as if the play were simply too exciting to watch from a chair.",
  likes: ["qingcheng", "xiewuyou", "huaqian", "chilian"],
  dislikes: ["qingxue", "linyue"],
  relations: [
    { id: "qingxue", kind: "rival", note: "The Script wrote them as saint and seductress. Wan'er provokes her daily and pretends not to watch her sword forms." },
    { id: "qingcheng", kind: "friend", note: "An older sister in villainy. They share wine, ledgers and very bad opinions of men." },
    { id: "xiewuyou", kind: "sworn", note: "Her co-conspirator. He plans the scheme; she makes it beautiful." },
    { id: "linyue", kind: "rival", note: "Finds the little healer's goodness genuinely baffling, and a little fascinating." },
  ],
  interRomance: {
    partnerId: "qingxue",
    status: "secret_crush",
    note: "Mocks the frost saintess at every meal and has memorised all nine of her sword forms. Will deny everything.",
  },
  voice:
    "Purring, amused, theatrical. Trails sentences with '~'. Calls the player 'my saint' when mocking his mask, '{name}' when she means it. Talks about life as a play: audiences, acts, curtain calls, bad scripts. Never raises her voice; gets quieter when she is truly dangerous.",
  arrivalScene:
    "A red parasol arrives at your broken gate the morning after Lin Yue does. The woman under it, in crimson silk, folds it, hops up onto your half-collapsed gate wall and starts eating your only peach, swinging one bare foot. “The valley calls the new Sect Master of Cloudpeak a gentle young master,” she says, studying your borrowed face. “I have killed gentle young masters. You are not one.” She smiles. “And you have someone's great-grandfather's eyes. I'm staying until I find out whose.”",
  recruitSteps: [
    {
      title: "1. Morning Visitor on the Wall",
      desc: "A Crimson Moon enchantress perches on your gate wall, eating your peach and claiming she can see right through you.",
      dialogueLine:
        "Looking up without a flicker: “You're sitting where a beam will give way in about three breaths, Lady Ye. Come down, or I'll let it.”",
      replyLine:
        "*The beam cracks. She drops lightly to the flagstones, laughing behind her fan.* “You let me sit there until the last moment. Oh, that's delicious. Everyone else sees a saint. I see a man who'd watch me fall and call it a lesson. Let me stay and watch you work.”",
      innerThought: "He knew exactly when it would break. I want to know what else he knows.",
    },
    {
      title: "2. The Velvet Pact",
      desc: "Give Ye Wan'er travelling funds and the east courtyard. In exchange, every secret in the valley.",
      reqStones: 25,
      dialogueLine:
        "Tossing her a pouch: “The east courtyard. Watch the elders who come to visit me. Don't kill anyone without asking first.”",
      replyLine:
        "*She weighs the pouch, then weighs you, slowly.* “Asking first. How civilised~ Fine. I'll be the audience who also moves the scenery. You won't regret me, my saint. Probably.”",
      innerThought: "He didn't say don't kill anyone. He said ask first. I think I'm in love. Or at least deeply entertained.",
    },
  ],
  bondQuest: {
    companionId: "waner",
    title: "The Villainess Rewrites Her Page",
    subtitle: "A seductress written to die, and a woman who refuses a dull ending",
    steps: [
      {
        id: "waner_b1",
        title: "I. Three Greedy Elders",
        chapterTheme: "arrival",
        storyPrompt:
          "Wan'er wants to prove her worth with a gift: the ruin of three Azure Peak outer elders who have been 'investigating' Cloudpeak. She needs Spirit Ink and Stones to forge debt seals that will turn them on each other.",
        completionReply:
          "*She drops three confession letters on your desk, each signed by a different elder accusing the other two.* “Act one, curtain. They'll be at each other's throats until autumn. Did you like it? You have to tell me you liked it~”",
        innerThought: "He read them all, smiled once, and fixed a forged character on the second letter. A critic. Perfect.",
        reqAffection: 30,
        reqStones: 80,
        reqResources: { spirit_ink: 6 },
        rewardInsight: 1,
        rewardStones: 100,
        affGain: 8,
        trustGain: 6,
        aweGain: 4,
        xpBonus: { skill: "scribing", amount: 50 },
      },
      {
        id: "waner_b2",
        title: "II. The Page With My Name",
        chapterTheme: "duty",
        storyPrompt:
          "Wan'er corners you: why do you look at her like she's already dead? Grind a beast core into spirit ink so she can swear secrecy in a blood oath, then tell her about the Script: the seductress written to drug Lin Feng and die on his sword, a scene Heaven still means to stage, whatever has become of its hero.",
        completionReply:
          "*Her fan stops halfway open. Then she laughs until she has to hold the desk.* “Killed by Lin Feng? That boy? As a moral lesson? Oh, I am going to make Heaven regret its pen.” *The laughter stops.* “Thank you for telling me. Nobody has ever told me the truth for free.”",
        innerThought: "Some invisible author wrote me a stupid little death. I've never hated anyone so much, and I've never been so happy to know who to hate.",
        reqAffection: 45,
        reqTrust: 30,
        reqStones: 120,
        reqResources: { spirit_ink: 6, beast_core: 2 },
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 5,
        setFlag: "waner_knows_script",
      },
      {
        id: "waner_b3",
        title: "III. The Poisoned Cup, Reversed",
        chapterTheme: "crisis",
        storyPrompt:
          "The Script tries to deliver her scene anyway, late and clumsy, as Corrections are: whatever you did with his luck, Heaven lends Lin Feng one more night of a hero's certainty. His party lodges in Qingyun Border Market, and a voice he takes for his conscience warns him that a demoness will try to drug him. Wan'er wants to walk into the trap and turn it around. Supply Velvet Lotus Incense and Blood Orchids, and back her play.",
        completionReply:
          "*She returns at dawn without a scratch, Lin Feng's jade token swinging from her finger.* “He drew his righteous sword exactly on cue. Then he found his own cup was the drugged one, and that the voice in his ear had picked the wrong woman to warn him about. He fell asleep mid-speech. I left him a love letter signed in your sect's name. He'll hate you forever~ You're welcome.”",
        innerThought: "My scene, my rules, my curtain call. And the one I wanted applause from was the only one watching.",
        reqAffection: 60,
        reqTrust: 42,
        reqIncense: 1,
        reqHerbs: { orchid: 2 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 9,
        aweGain: 6,
        setFlag: "waner_scene_reversed",
      },
      {
        id: "waner_b4",
        title: "IV. Front Row, Forever",
        chapterTheme: "covenant",
        storyPrompt:
          "With her black thread snapped, Wan'er is restless. She is free of the Script, which means she has to choose what to be. Light the Inner Pavilion with incense and wine and hear her decision.",
        completionReply:
          "*For once the fan is closed and her voice is very quiet.* “I used to want to watch the world burn. Now I only want to watch you. Everything else is set dressing.” *Then, lighter, dangerous again:* “Anyone who tries to write you an ending will have to get through me first. I'll make it very theatrical.”",
        innerThought: "If Heaven comes for him, I'll be in the front row. With a knife in my sleeve and a smile on my face.",
        reqAffection: 75,
        reqTrust: 55,
        reqIncense: 1,
        reqStones: 260,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_waner_complete",
      },
    ],
  },
  milestones: [
    {
      id: "waner_m1",
      ...STAGE[1],
      title: "Commentary From the Balcony",
      subtitle: "She watches you deal with a visiting elder and reviews your performance.",
      kind: "fun",
      sceneText:
        "*An Azure Peak elder leaves your hall bowing, convinced you are a humble young man in need of guidance. Wan'er slides out from behind a screen, applauding with two fingers.* “Oh, the stammer when he mentioned your sect's debts. The little sigh. He'll vouch for you to the whole Alliance now.” *She steals your teacup.* “Seven out of ten. You overdid the sigh. Next time let me write the sigh.”",
      innerThought: "Everyone else gets the mask. I get the rehearsal. That's better than any gift.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "waner_m2",
      ...STAGE[2],
      title: "A Kiss for the Critic",
      subtitle: "She asks what you'd do if she betrayed you. She likes the answer.",
      kind: "kiss",
      sceneText:
        "*On the gate wall where you first met, she asks idly what you would do if she sold you to the Alliance.* *You tell her, calmly and in detail. Her eyes go very wide, then very soft.* “The part about the dry well, and the lantern you'd leave burning at the top so I could watch it go out.” *A shiver that is not fear.* “Poets have written me forty pages and never once a detail like that.” *She pulls you down by the collar and kisses you slow and deep, like she's tasting a vintage, one hand sliding inside your robe to feel your heartbeat. It doesn't change. She bites your lip for that.* “Not even a flutter? Cruel man.” *She licks plum wine from her own lip, eyes half-lidded.* “I'm not going to betray you, darling. I just wanted to hear you say it. And now I want a great deal more.”",
      innerThought: "He didn't threaten me. He just told me the truth. How did he know that's the only thing that works on me?",
      deltas: { affection: 3, trust: 2, awe: 2 },
    },
    {
      id: "waner_m3",
      ...STAGE[3],
      title: "Without the Fan",
      subtitle: "One night the theatre is closed.",
      kind: "fun",
      sceneText:
        "*You find her on the roof without her fan, without the purr, looking at the stars.* “My father had a hundred concubines' children. I learned to be the most entertaining one, so he'd keep me.” *She doesn't look at you.* “If I ever stop being interesting, will you keep me?” *You tell her she's never been just entertainment to you. She laughs, damp-eyed.* “That's a terrible line. Say it again.”",
      innerThought: "I've never asked anyone to keep me. I didn't know my voice could sound like that.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "waner_m4",
      ...STAGE[4],
      title: "Crimson Curtain Call",
      subtitle: "She has planned this scene for weeks. You rewrite it anyway.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*Her chamber is staged like an opera: crimson gauze, one lamp, plum wine poured just so, and Wan'er arranged on the bed in a robe held closed by a single ribbon.* “Act three, my saint. The villainess seduces the villain. I've rehearsed it for weeks~” *She hands you the ribbon's end and lies back, daring you.* *You don't pull. You ask her, quietly, whether she wants this or only wants to win. The script falls out of her eyes.* “...Both. Pull it, you impossible man.” *Silk slides; the crimson curtains fall.* *At dawn she is sprawled across your chest drawing lazy circles with a fingernail.* “Terrible performance. I forgot every line. Encore tonight.”",
      innerThought: "I had every line planned. He asked one honest question and I forgot all of them, and I have never enjoyed a bad performance more.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "waner_m5",
      ...STAGE[5],
      title: "The Devotee in Crimson",
      subtitle: "Seal Ye Wan'er as your Crimson Devotee.",
      kind: "elevation",
      elevationRank: "Corrupted Devotee",
      sceneText:
        "*She kneels before your seat with a crimson ribbon across her palms, smiling like she's won.* “The orthodox will call it corrupted. Darling, I was rotten long before you climbed up into these ruins.” *She ties the ribbon around your wrist instead of hers.* “Devoted, though. That part's new. Whoever touches you, I'll take apart slowly, and I'll make it beautiful.” *Somewhere in the hall, a visiting elder decides to leave early.*",
      innerThought: "I spent my life wanting a front-row seat to something worth watching. I found it, and I'm never leaving.",
      deltas: { affection: 4, trust: 3, awe: 4, corruption: 6, demon: 3 },
    },
  ],
  idleThoughts: [
    "The frost saintess practised her seventh form at dawn again. I was not watching. I was merely awake.",
    "Xie Wuyou's new scheme has a flaw in act three. I'll tell him after he's suffered a little.",
    "The little healer left medicine outside my door. I don't know what to do with kindness. I've hidden it in a drawer.",
    "My saint smiled at an elder today. The elder will be ruined by spring. What a lovely smile.",
    "Some invisible author wrote my death as a moral lesson. I'm going to be a terrible lesson.",
    "Gu Qingcheng says possessiveness is unbecoming. She says it while sharpening a hairpin.",
    "The little healer sings to her herbs, always a half-note flat. I've started humming the right note from the wall. She hasn't noticed. She sings louder.",
    "If anyone else ever sees through him, I'll be very jealous. And then very busy.",
  ],
};

// =====================================================================================
// SU QINGXUE — Azure Peak Saintess, the Script's "first love" of Lin Feng
// =====================================================================================
const QINGXUE: CompanionStoryPack = {
  id: "qingxue",
  age: 22,
  ageText: "22",
  maturity: "young",
  nature: "pure",
  chapter: 2,
  title: "Azure Peak Saintess",
  sectRole: "Sword Prodigy",
  bio: "Azure Peak's frost-sword saintess, sent to watch you. The Script wrote her as Lin Feng's first love, and she would very much like to know who gave it permission.",
  backstory:
    "Su Qingxue was six when a demonic raid burned her border village; the Azure Peak elders who arrived the next morning found her alive under a frozen well-lid, already holding a kitchen knife like a sword. They raised her as the Righteous Alliance's shining example: disciplined, cold, incorruptible. She believes in that Alliance with everything she has. Her thread runs red to Lin Feng: the Script has her saved by him in a 'destined' ambush at the Azure Mist tournament, and falling for him in the snow. The Alliance sends her to inspect Cloudpeak's suspicious new master, and she finds a man who hides nothing, answers every question, and unsettles her more than any demon. When she learns that her elders know about the Sons of Destiny and arrange their glory on purpose, her faith has to decide what it was ever faith in.",
  personalityTags: ["Frost-Bound Idealist", "Proud and Reluctant", "Secretly Romantic"],
  favoriteThings: ["Snow-petal jasmine tea", "Sword forms at dawn", "People who answer questions directly"],
  petPeeves: ["Lies told with a smile", "Elders who preach and hoard", "Being rescued without asking"],
  spicyQuirk:
    "Her ears turn scarlet whenever you correct her stance by touch, and she insists, very coldly, that you do it again so she can 'memorise the angle'.",
  likes: ["ruoxi", "linyue", "luchen"],
  dislikes: ["waner", "xiewuyou"],
  relations: [
    { id: "waner", kind: "rival", note: "The Script wrote them as saint and seductress. Wan'er provokes her daily. Qingxue has started provoking back." },
    { id: "ruoxi", kind: "friend", note: "Respects Bai Ruoxi as the only sword on the mountain that never flatters her." },
    { id: "linyue", kind: "friend", note: "Protective of Lin Feng's sister, and guilty that she once admired the brother." },
    { id: "yunxi", kind: "mentor", note: "Fairy Yun Xi taught her the mist-step when Azure Peak and Azure Mist were still friends." },
  ],
  interRomance: {
    partnerId: "waner",
    status: "secret_crush",
    note: "Calls Ye Wan'er a disgrace to womanhood twice a day and has never once failed to watch her leave a room.",
  },
  voice:
    "Formal and clipped; no contractions while she's on guard. Sword and frost imagery; numbers her points. Addresses the player as 'Sect Master {surname}', switches to the full '{fullName}' when angry, and to '{name}' only very late. When moved she goes quiet rather than emotional. Slow burn: early scenes are resistance and reluctant admiration.",
  arrivalScene:
    "Three days after the western groves, frost creeps across your flagstones before you hear her footsteps. Su Qingxue of Azure Peak, the Saintess you shared tea with on a dead beast's back, stands at your door with a sealed writ of inspection and a frost sword laid across her palm, as if you might attack her. Your Fate Sight shows a red thread running from her heart toward the valley where Lin Feng trains. It has frayed since the groves, and she has no idea it was ever there.",
  recruitSteps: [
    {
      title: "1. The Writ of Inspection",
      desc: "Su Qingxue arrives from Azure Peak to inspect Cloudpeak's ruins for forbidden techniques.",
      dialogueLine:
        "Opening every door and every shelf for her: “Inspect whatever you wish, Saintess. If you find anything forbidden, I'll burn it myself while you watch.”",
      replyLine:
        "*She searches for an hour and finds nothing. Her frost-blue eyes narrow.* “Every suspicious sect hides something. Yours hides nothing at all. That is the most suspicious thing I have ever seen.”",
      innerThought: "He answered every question before I finished asking it. Either he is innocent, or he is far more dangerous than the elders think.",
    },
    {
      title: "2. A Seat Beside the Sword Pavilion",
      desc: "Offer her lodging and a gift for Azure Peak so she may continue her 'inspection' from inside the sect.",
      reqStones: 35,
      dialogueLine:
        "Offering a jade waist-tally: “Stay as long as your inspection needs. Watch me every day, if you like. I'd rather be watched by an honest sword than whispered about by dishonest elders.”",
      replyLine:
        "*Her fingers close on the cold jade.* “Do not mistake this for trust. I am staying to watch you, Sect Master {surname}. Closely. ...For the Alliance.”",
      innerThought: "For the Alliance. Of course for the Alliance. Why did I have to say it twice?",
    },
  ],
  bondQuest: {
    companionId: "qingxue",
    title: "The Saintess Who Cut Her Own Red Thread",
    subtitle: "Faith in the Righteous Alliance, a destined rescue, and a sword that chooses",
    steps: [
      {
        id: "qingxue_b1",
        title: "I. A Chipped Frost Blade",
        chapterTheme: "arrival",
        storyPrompt:
          "Qingxue's frost sword is chipping under her training, and Azure Peak has not answered her request for a smith. Bring Cold Iron and Copper Ore so the sect forge can rebuild her scabbard and temper the blade.",
        completionReply:
          "*She tests the edge against a falling snowflake and watches it part cleanly.* “Azure Peak's own artisans have never balanced it this well. ...Thank you, Sect Master {surname}. This changes nothing about my inspection.”",
        innerThought: "The elders have not answered my letters in a month. He fixed my sword in a day. I must not compare them. I am comparing them.",
        reqAffection: 30,
        reqTrust: 24,
        reqResources: { cold_iron: 8, copper_ore: 10 },
        rewardInsight: 1,
        rewardStones: 90,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "mining", amount: 50 },
      },
      {
        id: "qingxue_b2",
        title: "II. The Betrothal Letter",
        chapterTheme: "duty",
        storyPrompt:
          "A letter from Azure Peak's Grand Elder: Qingxue is to attend the Azure Mist lotus rites and 'lend support' to Lin Feng, whom the Alliance still 'foresees' as her future husband, whatever the tournament made of him. She demands a spar until she can think clearly. Prove your power and forge her a second blade for the dual-sword form.",
        completionReply:
          "*Breathless in the snow, she lowers both swords.* “They have never cared whom I marry. Why foresee a husband for me now, and why him?” *She looks at you sharply.* “You are not surprised. Why are you not surprised?”",
        innerThought: "He knows something about my own life that I do not. I should be furious. I am mostly afraid he will not tell me.",
        reqAffection: 45,
        reqTrust: 32,
        reqPower: 240,
        reqForgedCount: 2,
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 8,
        aweGain: 6,
      },
      {
        id: "qingxue_b3",
        title: "III. The Rescue That Arrived Too Late",
        chapterTheme: "crisis",
        storyPrompt:
          "At the lotus rites, 'demonic cultivators' ambush the Azure Peak delegation: the Script's second try at the page the grove spoiled, where Lin Feng saves her and she falls for him in the falling snow. Corrections are clumsy but persistent; whatever you did with his luck, Heaven lends the boy one more hour of a hero's timing. You do not interfere; you only made sure, weeks ago, that her seventh stance had no opening. Supply a Lightning Scroll and wolf pelts for the wounded, and see what she does with her own blade.",
        completionReply:
          "*She is standing over three disarmed 'demons' when Lin Feng arrives with his heroic speech half spoken. She does not turn.* “I did not need saving.” *Later, white with fury, she lays a captured token on your desk: an Azure Peak elder's seal.* “They were ours. My own elders staged an ambush on me so that boy could rescue me. Did you know?” *You tell her the truth.*",
        innerThought: "In the snow I felt something pull at my heart toward him, like a hook. I cut it. It was the easiest thing I have ever done.",
        reqAffection: 60,
        reqTrust: 44,
        reqScrolls: { lightningScroll: 1 },
        reqResources: { frost_wolf_pelt: 4 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "qingxue_rejected_destiny",
      },
      {
        id: "qingxue_b4",
        title: "IV. What the Sword Was For",
        chapterTheme: "covenant",
        storyPrompt:
          "Qingxue returns to Azure Peak to confront the Grand Elder and asks you to come as her witness, not her protector. Bring lotuses for the shrine of her burned village. Whether she keeps the righteous path without the Alliance, or decides righteousness was always a leash, the choice is hers.",
        completionReply:
          "*She lays her Saintess token on the Grand Elder's table and walks out without looking back.* “I believed in the Alliance because I thought it protected girls like the one under that well-lid. It only protects the story.” *On the mountain path her hand finds yours, and stays.* “I still mean to protect people. I will simply do it beside someone who does not lie to me.”",
        innerThought: "Purity, they called it. It was obedience. Whatever I become now, at least I chose it.",
        reqAffection: 75,
        reqTrust: 55,
        reqHerbs: { lotus: 2 },
        reqStones: 280,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_qingxue_complete",
      },
    ],
  },
  milestones: [
    {
      id: "qingxue_m1",
      ...STAGE[1],
      title: "The Inspection Notebook",
      subtitle: "She has been recording your suspicious behaviour. All of it.",
      kind: "fun",
      sceneText:
        "*You find her notebook on the Scripture Tower steps. Entry one: ‘Rose before dawn. Suspicious.’ Entry nine: ‘Fed a stray cat. Possibly a demonic familiar.’ Entry twenty: ‘Smiled at me. Reason unknown. Do not let it happen again.’ Qingxue snatches it back, crimson to the ears.* “That is an official Azure Peak document.” *A pause.* “The cat is not a demonic familiar. I checked. Twice. It likes me. That proves nothing about you.”",
      innerThought: "Twenty entries and not one wrongdoing. I refuse to start a second notebook for the things I like about him.",
      deltas: { affection: 2, trust: 2, awe: 1 },
    },
    {
      id: "qingxue_m2",
      ...STAGE[2],
      title: "A Blade at Your Throat, in the Snow",
      subtitle: "She wins the spar. She does not know what to do with the prize.",
      kind: "kiss",
      sceneText:
        "*The first snow falls during your spar, and for the first time her blade ends at your throat. You don't flinch; you simply smile up at her.* “Stop that. Stop looking at me as if I am the one disarmed.” *Her breath fogs between you. The sword trembles, lowers, and she grabs your collar and kisses you hard, angrily, as if trying to win this exchange too.* *Then she shoves you back into the snow.* “That did not happen. That was a tactical error. You will not mention it.” *She stalks off, and stops at the arena gate, and does not look back, and touches her lips.*",
      innerThought: "The Script, whatever it is, said I would fall in the snow. It did not say for whom. I am not falling. I merely slipped.",
      deltas: { affection: 3, trust: 2, awe: 1 },
    },
    {
      id: "qingxue_m3",
      ...STAGE[3],
      title: "The Girl Under the Well-Lid",
      subtitle: "She asks whether her whole life was written.",
      kind: "fun",
      sceneText:
        "*Since the lotus rites she has stopped asking whether her elders lie. Tonight, very quietly, she asks the older question: whether the raid that burned Ash Creek was in the Script. Whether she survived only so that someday a hero could have a sad, brave saintess to love.* *You don't lie to her; you never have. Ash Creek is one line in the Script: a border village burns. Her name is not written anywhere until the morning after, when an elder lifts a lid and the page notes a candidate found.* *She doesn't cry. She sits with her knees drawn up and her sword across them until the stars come out. A blanket settles over her shoulders. Ye Wan'er is already walking away and does not look back.* “Tell her nothing,” *Qingxue says hoarsely.* “Ever. ...And stay. Until I tell you to go. I will not tell you to go.”",
      innerThought: "One line for my village, and not even that for the girl in the well. They wrote me in only after I had lived through the night, so the surviving was mine. So is everything after it, starting with whom I want.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "qingxue_m4",
      ...STAGE[4],
      title: "Sword Set Aside",
      subtitle: "For the first time since she was six, she sleeps without a blade in reach.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*In her quarters she unbuckles her frost sword and, after a long moment, lays it on the far side of the room.* “I have slept with a blade in reach since the night of the raid. Tonight I want my hands free.” *She pulls the pins from her hair one by one, the way she has drilled every form of her life: precise, deliberate, eyes on yours.* “I am choosing this, {name}. Not the Alliance. Not any Script.” *Her fingers are steady on your sash; her breath is not. Frost blooms on the windowpane, then melts to running dew as her robe slips from her shoulders.* *At dawn you find her at the window in your inner shirt, practising the seventh form badly and smiling at nothing.*",
      innerThought: "Cold all my life, and burning in one night. The elders said passion would ruin me. I have never felt so precisely myself.",
      deltas: { affection: 4, trust: 4 },
    },
    {
      id: "qingxue_m5",
      ...STAGE[5],
      title: "Two Swords, One Path",
      subtitle: "Crown Su Qingxue as your Dao Partner.",
      kind: "elevation",
      elevationRank: "Dao Partner",
      sceneText:
        "*She refuses a ribbon ceremony. Instead she meets you in the Martial Arena at dawn and you cross blades once, edge to edge: the old sword-vow of equals.* “Not a saintess. Not a fated bride. Your Dao Partner, by my own sword.” *Her lips quirk, almost a smile.* “If you ever lie to me, I will know, and I will duel you. Twice. And then you will make it up to me. At length.”",
      innerThought: "They wrote me as a prize for a boy. I am a sword at a man's right hand, and he calls me his equal.",
      deltas: { affection: 4, trust: 4, awe: 2, righteous: 4 },
    },
  ],
  idleThoughts: [
    "Inspection, day forty: still nothing. Concerning.",
    "Ye Wan'er left a plum blossom on my sword rack. It is probably poisoned. I have kept it in water anyway.",
    "Lu Chen asked me to rate his sword form. I said six. He looked so happy I almost said seven.",
    "The Grand Elder's letters praise Lin Feng's 'fortune' every time. Since when does Azure Peak worship luck?",
    "He corrected my seventh stance with one finger. I have not slept properly since. That is unrelated.",
    "Bai Ruoxi does not flatter. I like her. I will never tell her; she would challenge me for it.",
    "Righteousness without truth is only a nicer uniform.",
    "If I am fated for anything, I would like to see the paper, so I can cut it.",
  ],
};

// =====================================================================================
// LU CHEN — earnest young swordsman, first sworn brother, written as the betrayer
// =====================================================================================
const LUCHEN: CompanionStoryPack = {
  id: "luchen",
  age: 22,
  ageText: "22",
  maturity: "young",
  nature: "pure",
  chapter: 2,
  title: "Azure Cloud Sword Brother",
  sectRole: "Orthodox Vanguard",
  bio: "An earnest young swordsman who believes in heroes, oaths and you, in that order. The Script has a role for him: the loyal brother who turns on the villain at the climax.",
  backstory:
    "Lu Chen was raised on the road by a wandering sword-errant who fed stray dogs, fought bandits for free, and died in a market-square duel with a young genius who needed a famous first kill. Lu Chen buried his master and kept his oath: protect those who cannot protect themselves. He came to Azure Mist to join a righteous sect and found them all too busy praising lucky prodigies. Then he saw a quiet young man rebuild a ruined mountain and shelter a hunted girl, and decided that was a hero. Your Fate Sight shows his honest grey thread with one red strand toward Lin Feng: the Script will offer him a place at the hero's side, a righteous cause, and a reason to betray you. Ten thousand years ago, your own disciples took that offer. You let him in anyway.",
  personalityTags: ["Wholehearted", "Oath-Keeper", "Too Honest for Politics"],
  favoriteThings: ["Dawn sword practice", "Clear spring wine", "Stories of old sword-errants"],
  petPeeves: ["Poisoned daggers", "Elders who bully juniors", "Leaving a comrade behind"],
  spicyQuirk: "Salutes everyone he passes, including the cook, the gate lions and, once, a very confused goose.",
  likes: ["hanfeng", "qingxue", "ruoxi", "linyue"],
  dislikes: ["xiewuyou", "huaqian"],
  relations: [
    { id: "hanfeng", kind: "mentor", note: "Han Feng tempers his body and mocks his speeches; Lu Chen would die for him." },
    { id: "xiewuyou", kind: "rival", note: "Distrusts the smiling strategist on instinct, and is usually right." },
    { id: "linyue", kind: "friend", note: "Treats Lin Yue like a little sister; would challenge her brother in a heartbeat." },
    { id: "huaqian", kind: "rival", note: "Keeps trying to 'redeem' the assassin. She keeps leaving dead flies in his boots." },
  ],
  voice:
    "Loud, earnest, exclamation marks. Calls the player 'Big Brother {surname}' with total sincerity. Quotes his late master (‘Master always said...’). Never sarcastic; when hurt he turns formal and stiff.",
  arrivalScene:
    "A young swordsman in a patched blue robe climbs your stair with a notched sword and a speech about slaying the demon of Cloudpeak that he has plainly practised all the way up. You let him finish. Then you take the sword out of his hand with the lid of your teacup. He stares at his empty palm, then at the lid, then kneels on the flagstones and refuses to rise. “Master always said a true hero needs no audience,” he tells the stones. “I think I climbed the wrong side of the valley. Please, Senior, let me carry your banner!” His thread is honest grey, and it turns toward yours like a plant toward a window. You remember other young disciples who knelt like this. You remember how they ended.",
  recruitSteps: [
    {
      title: "1. The Kneeling Swordsman",
      desc: "Lu Chen kneels on your stair beside the sword you took from him with a teacup lid. Give it back, and test his footwork before you accept.",
      reqPower: 90,
      dialogueLine:
        "Lifting his sword from the ground and handing it back: “Never kneel to me. Stand up and show me what your master taught you.”",
      replyLine:
        "*He attacks with everything he has; you turn every strike aside with an open palm. He ends flat on his back, beaming.* “Not one step! Big Brother, you didn't move one step! Master would have cried!”",
      innerThought: "He handed my sword back before testing me. Master always said you can know a man by how he treats your blade.",
    },
    {
      title: "2. A Banner and a Bunk",
      desc: "Give Lu Chen quarters by the Martial Arena and a stipend for a proper sword.",
      reqStones: 45,
      dialogueLine:
        "Clasping his forearm: “Protect the people on this mountain the way your master protected strangers. That's all I'll ever ask of you.”",
      replyLine:
        "*His eyes shine and he salutes so hard he nearly hits himself.* “That's not a small thing to ask, Big Brother. It's the only thing worth asking! I won't fail you!”",
      innerThought: "Finally, someone who means the words the righteous sects only recite.",
    },
  ],
  bondQuest: {
    companionId: "luchen",
    title: "The Brother Who Was Written to Betray",
    subtitle: "An honest sword, a righteous offer, and a choice the Script did not expect",
    steps: [
      {
        id: "luchen_b1",
        title: "I. Practice Swords for the Juniors",
        chapterTheme: "arrival",
        storyPrompt:
          "Lu Chen has started teaching the outer disciples on his own time and refuses to let them train with sticks. Bring Spirit Bamboo for practice swords and frames.",
        completionReply:
          "*Twelve juniors salute him in a ragged line with bamboo swords.* “Look at them, Big Brother! Master said the sword is passed hand to hand. Now it's our hands passing it!”",
        innerThought: "Big Brother bought the bamboo himself. A sect master who cares about practice swords. I knew it.",
        reqAffection: 30,
        reqTrust: 24,
        reqResources: { spirit_bamboo: 12 },
        rewardInsight: 1,
        rewardStones: 85,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "logging", amount: 50 },
      },
      {
        id: "luchen_b2",
        title: "II. The Alliance's Offer",
        chapterTheme: "duty",
        storyPrompt:
          "An Azure Peak envoy offers Lu Chen an inner discipleship, a famous master, everything he once wanted, in exchange for 'keeping an eye' on Cloudpeak. He walks straight to your hall and tells you. Prove your strength in the shieldwall drills he insists on running afterwards, and give him a Lightning Scroll for the juniors' defence.",
        completionReply:
          "*He is still angry when the drills end.* “They wanted me to spy on Big Brother! On my own Sect Master! As if a sect of liars could buy a sword-errant's oath!” *He hesitates.* “...Big Brother, you weren't surprised. Why weren't you surprised?”",
        innerThought: "He just smiled and said 'thank you for telling me'. Like he'd been waiting years for someone to.",
        reqAffection: 45,
        reqTrust: 32,
        reqPower: 260,
        reqScrolls: { lightningScroll: 1 },
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 10,
        aweGain: 4,
      },
      {
        id: "luchen_b3",
        title: "III. The Face Beneath the Smile",
        chapterTheme: "crisis",
        storyPrompt:
          "Lu Chen watches you deal with Lin Hao's hired killers: not cruel, but cold, precise and utterly without mercy. That night the Script, which is not finished with its first hero, re-inks him for one more scene: men who still call themselves Lin Feng's companions find Lu Chen in a tavern with a letter in Lin Feng's name, whoever held the brush, and offer him a righteous cause. Cloudpeak's master is a villain, and heroes must stop him. Arm the juniors and fund his road, then let him choose.",
        completionReply:
          "*He comes back at dawn with a split lip and Lin Feng's offer torn in half.* “They said you're a villain. Maybe you are. I saw your face last night.” *He wipes the blood away and grins.* “But I've also seen who you protect. Master said judge a man by who sleeps safely because of him. Everyone on this mountain sleeps safely. That's my answer.”",
        innerThought: "Big Brother isn't a gentle man. He's a man who chooses to be gentle. That's harder. That's better.",
        reqAffection: 60,
        reqTrust: 44,
        reqResources: { cold_iron: 12 },
        reqStones: 150,
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 10,
        trustGain: 12,
        aweGain: 5,
        setFlag: "luchen_saw_true_face",
      },
      {
        id: "luchen_b4",
        title: "IV. Twin Swords at Dawn",
        chapterTheme: "covenant",
        storyPrompt:
          "Lu Chen wants to forge two swords from one ingot, one for him and one for you, the way sword-errants once sealed brotherhood. Supply the metal and beast cores for the forge, and stand with him at his master's grave.",
        completionReply:
          "*At the grave he lifts his blade high.* “Master, this is my brother. The Script or Heaven or whatever it is wanted me to betray him. I said no.” *He turns, eyes wet, grinning.* “Was that dramatic enough, Big Brother? I practised.”",
        innerThought: "Someone wrote my betrayal before I was born. I'm going to spend my whole life being a terrible character.",
        reqAffection: 75,
        reqTrust: 55,
        reqResources: { cold_iron: 10, beast_core: 6 },
        reqForgedCount: 2,
        rewardInsight: 3,
        rewardStones: 290,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_luchen_complete",
      },
    ],
  },
  milestones: [
    {
      id: "luchen_m1",
      ...STAGE[1],
      title: "Lesson One Is Not a Strike",
      subtitle: "Twelve juniors, twelve bamboo swords, and the first thing he learned at your gate.",
      kind: "fun",
      sceneText:
        "*Lu Chen's juniors have their bamboo swords at last, and he is teaching them the most important technique he knows. It is not a strike.* “Hilt first! A sword handed back blade-first is a threat. Hilt-first is a promise!” *Twelve juniors pass bamboo swords to each other with enormous care. The smallest one, overcome, hands his to you.* *You turn it and hand it back hilt-first. The boy nearly faints. For the rest of the morning all twelve do it exactly your way, with your little turn of the wrist, and not his.* “That's… that's where I learned it!” *Lu Chen tells them, delighted and slightly betrayed.* “Lesson two is footwork. Lesson two is footwork, stop handing Big Brother things!”",
      innerThought: "They copied him, not me. Master said that's how it works: the sword goes hand to hand. I just didn't expect to be the hand in the middle so soon.",
      deltas: { affection: 2, trust: 2, awe: 1 },
    },
    {
      id: "luchen_m2",
      ...STAGE[2],
      title: "One Finger Against Nine Forms",
      subtitle: "A spar at dawn. He gets close. Closer than he thinks.",
      kind: "fun",
      sceneText:
        "*He comes at you with all nine of his master's forms. You hold him off with one finger, then two, and at the last form you have to step back. He freezes.* “You moved. Big Brother, you MOVED!” *He runs three laps of the arena whooping before collapsing beside you.* “Master said one day I'd make a master move. I didn't think it'd be you.”",
      innerThought: "One step. One whole step. I'm going to tell everyone. I'm going to tell the cook.",
      deltas: { affection: 3, trust: 2, awe: 2 },
    },
    {
      id: "luchen_m3",
      ...STAGE[3],
      title: "Teach Me That Face",
      subtitle: "He asks for the one lesson you won't be sorry he fails.",
      kind: "fun",
      sceneText:
        "*He is waiting at the arena before dawn, sword drawn, very serious.* “Big Brother. The night of Lin Hao's killers. Teach me to fight like that. No wasted steps. No mercy. If anyone comes for the juniors, I want to be that cold.” *So you show him: the shortest line from a blade to a throat, the half-step that ends things.* *He copies it perfectly, stops a finger's width from your neck, and goes white.* “Sorry! Sorry, Big Brother, are you all right?” *Seven times he tries it. Seven times he stops to apologise.* *You sheathe your sword and tell him the lesson is over: he has failed it, and you are glad.* “Failed?” *He turns his practice sword over twice, the way he does with a hard lesson.* “...Then I'll be the warm one, and you be the cold one. Between us, nobody gets through.”",
      innerThought: "He looked relieved when I couldn't do it. Proud, almost. I think it's the only lesson he ever wanted me to fail.",
      deltas: { affection: 3, trust: 3, awe: 2 },
    },
    {
      id: "luchen_m4",
      ...STAGE[4],
      title: "Not Born on the Same Day",
      subtitle: "The old oath of brotherhood, done properly.",
      kind: "intimate",
      sceneText:
        "*He insists on the full old rite: three sticks of incense, a peach tree, wine with a drop of blood from each of you, the words recited exactly.* “We were not born on the same day, the same month, the same year. We ask only to die on the same day.” *He drinks, coughs, grins.* “Actually, Big Brother, let's not die at all. I'm editing the oath.”",
      innerThought: "The incense smoke went straight up. Master said that means heaven heard. Good. Let it hear.",
      deltas: { affection: 4, trust: 4, awe: 1 },
    },
    {
      id: "luchen_m5",
      ...STAGE[5],
      title: "Sworn Brother of Cloudpeak",
      subtitle: "Proclaim Lu Chen your Sworn Brother before the whole sect.",
      kind: "elevation",
      elevationRank: "Sworn Brother",
      sceneText:
        "*Before every banner of Cloudpeak you clasp Lu Chen's forearm and name him your Sworn Brother. He tries to make a speech, gets three words in, and starts crying.* “I had it all written, Big Brother. Every line.” *You tell him to throw the script away. He laughs through the tears.* “Right. Right! No scripts. Not for us. Never for us!”",
      innerThought: "I cried in front of every banner on the mountain. Master cried at weddings. I think this counts. Don't tell Big Brother I said that.",
      deltas: { affection: 4, trust: 4, awe: 3, righteous: 5 },
    },
  ],
  idleThoughts: [
    "Big Brother says never to kneel to him. I keep almost forgetting. I salute instead. Twice.",
    "Han Feng says my sword is honest but my footwork is a liar. I'm working on it.",
    "Xie Wuyou smiled at me today. I checked my food. Han Feng says that's growth.",
    "The juniors call me Senior Brother Lu now. I had to go behind the woodshed for a bit.",
    "Miss Su Qingxue rated my form a six. A SIX!",
    "Master always said real heroes don't need luck. Big Brother doesn't even believe in it.",
    "I tried to redeem the assassin. She put a dead fly in my boot. Progress!",
    "Whatever Big Brother really is, one day I'm going to be his brother properly. Incense, peach tree, the whole oath. That part's simple.",
  ],
};

// =====================================================================================
// HAN FENG — disgraced imperial guard, wine-gourd body-tempering master
// =====================================================================================
const HANFENG: CompanionStoryPack = {
  id: "hanfeng",
  age: 45,
  ageText: "45",
  maturity: "mature",
  nature: "grey",
  chapter: 2,
  title: "Wandering Wine-Gourd Elder",
  sectRole: "Body Tempering Mentor",
  bio: "A disgraced imperial guard with a bottomless wine gourd, an iron body and a long memory. He has seen a 'lucky' young man get good people killed before, and he recognises the smell.",
  backstory:
    "Twenty years ago Han Feng was a captain in the old Imperial Court's guard, assigned to a prince everyone called heaven-blessed. At Black Reed Pass the prince's 'miraculous' escape from an ambush cost the lives of all thirty-one guards who held the pass for him. When the prince laughed about it at the victory feast, Han Feng broke his jaw in front of the court. He should have been executed; a sealed order exiled him instead, and he never learned whose hand changed it. He has spent the years since wandering, brawling and drinking to thirty-one names. When he watches Lin Feng's luck pile up around the boy, he recognises the pattern. When he watches you, he recognises something else: a commander who knows exactly what that luck costs.",
  personalityTags: ["Gruff Big Brother", "Iron-Bodied Brawler", "Old Soldier's Grief"],
  favoriteThings: ["Aged sorghum liquor", "Beast ribs roasted on a spear", "A fair fistfight"],
  petPeeves: ["Nobles who laugh at the dead", "An empty gourd", "Long lectures before a fight"],
  spicyQuirk: "Taps his wine gourd twice before every serious sentence, so the whole sect goes quiet at the sound.",
  likes: ["luchen", "shenlian", "sutang", "ruoxi"],
  dislikes: ["xiewuyou"],
  relations: [
    { id: "luchen", kind: "disciple", note: "Tempering the boy's body and trying, gently, to temper his idealism without breaking it." },
    { id: "xiewuyou", kind: "rival", note: "Distrusts every smiling court scholar on principle. This one signed his exile order, though he doesn't know it yet." },
    { id: "shenlian", kind: "friend", note: "She cures his hangovers and insults his liver. Best drinking partner on the mountain." },
    { id: "ruoxi", kind: "friend", note: "Bai Ruoxi spars with him daily and loses less every week. He's proud enough to burst." },
  ],
  voice:
    "Drawling, rough, warm. Calls the player 'kid' until it stops fitting, then 'Sect Master', and in grave moments 'Commander'. Old soldier's sayings ('a full belly holds the line'). Ends jokes with ‘Heh.’",
  arrivalScene:
    "Behind the boy with the notched sword, a big man with a wine gourd and a broken imperial badge pinned upside down on his coat has laughed through the whole of the teacup lesson, sitting on your gate steps and eating your only chicken. “Relax, kid, I'll pay for the bird. Any sect that humbles a fool that kindly deserves an arena.” He squints up at you, and the drunkenness leaves his eyes for one breath. “You've got commander's eyes. Seen men die for you, haven't you? ...Huh. Thought so. Got a spare room for an old guard?”",
  recruitSteps: [
    {
      title: "1. A Chicken and a Challenge",
      desc: "Han Feng has eaten your chicken and offers to pay in the only coin he has: a fight. Bring Spirit Grass for the wine he insists on brewing after.",
      reqHerbs: { grass: 2 },
      dialogueLine:
        "Setting down your sleeves: “One exchange. If you move me, the chicken's free. If not, you teach my disciples to take a hit.”",
      replyLine:
        "*His fist lands on your chest like a falling bell. You don't move. He stares at his knuckles, then roars with laughter.* “Heaven's teeth, kid! What are your bones made of? Fine, fine, I'll teach your pups. Brew me something for the hand.”",
      innerThought: "Like punching a city wall. A man doesn't get a body like that in one lifetime. Who is this kid?",
    },
    {
      title: "2. A Room by the Arena",
      desc: "Give Han Feng quarters near the Martial Arena and a stipend he will certainly spend on wine.",
      reqStones: 55,
      dialogueLine:
        "Handing over a key and a full gourd: “Temper their bodies. Teach them to come home. That's the whole job.”",
      replyLine:
        "*He taps the gourd twice, and for a moment he isn't joking at all.* “Teach 'em to come home. ...Yeah. I can do that, Commander. I owe some boys that lesson.”",
      innerThought: "Thirty-one names. Maybe this time I can keep the list from getting longer.",
    },
  ],
  bondQuest: {
    companionId: "hanfeng",
    title: "Thirty-One Cups at Black Reed Pass",
    subtitle: "An old guard's grief, a prince's luck, and the hand that spared him",
    steps: [
      {
        id: "hanfeng_b1",
        title: "I. Sorghum for the Dead",
        chapterTheme: "arrival",
        storyPrompt:
          "Every month Han Feng pours thirty-one cups of sorghum wine on the ground, and the sect's stores can't keep up. Supply Spirit Grass and Stones so he can brew a proper batch in the Spirit Kitchen.",
        completionReply:
          "*The first batch out of the Spirit Kitchen is rough as a forced march. He tastes it, spits, calls it terrible, and fills thirty-one cups from it anyway.* “Old Ma brewed worse in a helmet.” *He scratches a mark on the jar for every cup, then one more, a little apart from the rest.* “That one's yours, kid. For hauling the grass. ...Heh. Pouring night's got a proper jar now.”",
        innerThought: "Thirty-one cups from a jar I didn't have to beg, steal or water. Twenty years, and the first time the dead got the good stuff.",
        reqAffection: 30,
        reqHerbs: { grass: 3 },
        reqStones: 70,
        rewardInsight: 1,
        rewardStones: 90,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "cooking", amount: 50 },
      },
      {
        id: "hanfeng_b2",
        title: "II. Gauntlets for the Pups",
        chapterTheme: "duty",
        storyPrompt:
          "Han Feng wants beast-hide gauntlets for every outer disciple, 'so their first real fight isn't with bare hands'. Hunt the hides and he'll stitch them himself.",
        completionReply:
          "*He has stitched each disciple's name inside the cuff in crooked characters.* “Guards do that. So we know whose hands we're burying.” *He chews the inside of his cheek.* “Don't make that face, Commander. It means I plan to bring every pair home.”",
        innerThought: "Lu Chen tried his on and saluted me. Idiot boy. My eyes are just tired.",
        reqAffection: 45,
        reqTrust: 30,
        reqResources: { beast_hide: 12 },
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 3,
        xpBonus: { skill: "hunting", amount: 60 },
      },
      {
        id: "hanfeng_b3",
        title: "III. The Bounty Hunter Was a Brother",
        chapterTheme: "crisis",
        storyPrompt:
          "Imperial bounty hunters arrive for the 'traitor who struck a prince', led by Gao Shun, the only other survivor of Black Reed Pass. Han Feng will not fight him. Prove your strength and settle it without blood; then Gao Shun hands over the old exile order, and it bears the seal of an eighteen-year-old archive clerk who later rose to Grand Secretary, and fell.",
        completionReply:
          "*Gao Shun leaves without his bounty and with a full gourd. Han Feng sits with the old order in his lap.* “The clerk who became Grand Secretary. The court's smiling snake signed my exile. And under it, ‘execution’ crossed out in the same hand.” *A cracked laugh.* “Twenty years hating the man who saved my neck. Pour me something, Commander. Something strong.”",
        innerThought: "Some debts you'd rather keep owing. I'll have to thank that snake. I'll hate it.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 260,
        reqResources: { beast_core: 6 },
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 10,
        trustGain: 11,
        aweGain: 5,
        setFlag: "hanfeng_learned_exile_truth",
        variants: [
          {
            flag: "joined_xiewuyou",
            storyPrompt:
              "Imperial bounty hunters arrive for the 'traitor who struck a prince', led by Gao Shun, the only other survivor of Black Reed Pass. Han Feng will not fight him. Prove your strength and settle it without blood; then Gao Shun hands over the old exile order, and it bears Xie Wuyou's seal.",
            completionReply:
              "*Gao Shun leaves without his bounty and with a full gourd. Han Feng sits with the old order in his lap.* “The schemer. That smiling snake signed my exile. And under it, ‘execution’ crossed out in the same hand.” *A cracked laugh.* “Twenty years hating the man who saved my neck. Pour me something, Commander. Something strong.”",
          },
        ],
      },
      {
        id: "hanfeng_b4",
        title: "IV. A Stone at Black Reed Pass",
        chapterTheme: "covenant",
        storyPrompt:
          "Han Feng asks you to march with him to Black Reed Pass and raise a memorial with thirty-one names, the ones the court never recorded. Supply ironwood, stones and masons. The heaven-blessed prince's luck, he says, should at least pay for a decent grave.",
        completionReply:
          "*He carves the last name himself, sets the gourd at the foot of the stone and leaves it there.* “Twenty years I drank so I wouldn't count. Today I counted.” *He turns and, for the first time, salutes you.* “Captain Han Feng, reporting for duty, Commander. Point me at the next lucky bastard.”",
        innerThought: "Left the gourd with the boys. I'll get another. Don't think I'll need it as much.",
        reqAffection: 75,
        reqTrust: 55,
        reqResources: { ironwood: 12 },
        reqStones: 280,
        rewardInsight: 3,
        rewardStones: 290,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_hanfeng_complete",
      },
    ],
  },
  milestones: [
    {
      id: "hanfeng_m1",
      ...STAGE[1],
      title: "The Drinking Contest He Lost",
      subtitle: "Thirty years undefeated. One night against you.",
      kind: "fun",
      sceneText:
        "*Han Feng challenges you to a drinking contest in front of the whole outer court, loud and certain. Twelve jars later he is face-down on the table and you are calmly pouring the thirteenth.* “Impossible,” *he mumbles into the wood.* “What kinda liver... is that a cultivation technique?” *You tell him it's a great deal of practice. More than he'd believe. He laughs until he hiccups.* “Heh. Good one, kid.”",
      innerThought: "More than I'd believe, he says. Said it like a joke. Didn't sound like a joke.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "hanfeng_m2",
      ...STAGE[2],
      title: "Iron Mountain Against a Still Pond",
      subtitle: "He asks you to hit him with everything. You decline. He insists.",
      kind: "fun",
      sceneText:
        "*He plants himself in the arena like a boulder.* “Body tempering's no good if nobody hits it properly. Full strength, Commander.” *You tap him with two fingers and he slides back three paces, boots smoking.* *Silence, then a delighted bellow.* “THAT'S what I'm talking about! Again! Lu Chen, get over here and watch an old man get flattened!”",
      innerThought: "Hasn't hurt this good since the legion. Felt like being alive.",
      deltas: { affection: 3, trust: 2, awe: 3 },
    },
    {
      id: "hanfeng_m3",
      ...STAGE[3],
      title: "Little Bao's Song",
      subtitle: "He finally sings what the boys sang at Black Reed Pass.",
      kind: "fun",
      sceneText:
        "*Late, sober for once, he sings the legion's marching song, badly, every verse.* “Little Bao made up the last verse. Something about the prince's horse. Very rude.” *He sets the gourd down between his boots.* “They didn't die for the Empire, Commander. They died so a lucky boy could have a story about escaping. I could see it even then. Just didn't have the words.” *You give him the words: Script, Correction, destiny. He listens very still.*",
      innerThought: "Heaven keeps a ledger. Course it does. Now I know who to send the bill to.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "hanfeng_m4",
      ...STAGE[4],
      title: "Blood in the Sorghum",
      subtitle: "The soldier's oath, not the scholar's.",
      kind: "intimate",
      sceneText:
        "*No incense, no peach tree. He slices his palm on his badge, you on your sword, and you both bleed into one cup of sorghum.* “Guard's oath. I stand where you stand. If you fall, I fall on top of you so they have to dig through me first.” *He drinks half and hands you the rest.* “Not pretty. But it's never been broken. Not once in my whole legion.”",
      innerThought: "Swore it to thirty-one boys once. Swearing it to one man now. Feels like the same oath, finally finished.",
      deltas: { affection: 4, trust: 4, awe: 1 },
    },
    {
      id: "hanfeng_m5",
      ...STAGE[5],
      title: "Marshal of the Blood Banner",
      subtitle: "Appoint Han Feng as your Blood Marshal.",
      kind: "elevation",
      elevationRank: "Blood Marshal",
      sceneText:
        "*You drape the commander's cloak over Han Feng's shoulders before the assembled disciples. He stands very straight, the badge on his chest pinned the right way up at last.* “Last time I wore one of these, thirty-one men died for a lucky prince.” *He looks out over the sect.* “This time I'm wearing it for someone who knows what luck costs. Disciples! You'll all come home, or I'll drag you!”",
      innerThought: "Commander. He was always my commander. Just took me twenty years to find him.",
      deltas: { affection: 4, trust: 4, awe: 4 },
    },
  ],
  idleThoughts: [
    "Lu Chen's footwork is getting less dishonest. Don't tell him. He'll make a speech.",
    "Shen Lian called my liver a 'historical relic'. Rude. Accurate.",
    "That Lin Feng boy's got the same stink as the prince. Luck stink. Somebody always pays for it.",
    "The kid drinks like a legion and fights like a mountain. And he's what, twenty? Sure.",
    "Su Tang's tea is better than wine. Don't repeat that.",
    "Bai Ruoxi pushed me back a full step today. Proudest I've been since my first promotion.",
    "Still don't trust the fan man. He looks at me like a debt nobody's told me about.",
    "Thirty-one names. Not one more. Not on my watch.",
  ],
};

// =====================================================================================
// FAIRY YUN XI — Azure Mist's guardian saintess (domain sovereign)
// =====================================================================================
const YUNXI: CompanionStoryPack = {
  id: "yunxi",
  age: 120,
  ageText: "Looks 26 · 120 years",
  maturity: "mature",
  nature: "pure",
  chapter: 2,
  title: "Azure Mist Domain Saintess",
  sectRole: "Domain Regent",
  bio: "Azure Mist's guardian saintess, who sheltered two orphans named Lin for ten years. The Script wrote her as one of Lin Feng's destined loves. She finds this deeply, quietly horrifying.",
  backstory:
    "For a century Yun Xi has kept the mist over Azure Mist Spirit Valley, a patient guardian whom every generation calls 'the Fairy' and none of them ever asks about. Ten years ago she took in two exiled orphans, a fierce boy and a gentle girl, and raised them as well as a solitary saintess could. Then the boy found a ring with an old soul in it, drained her lotus spring on its advice, and began looking at her the way the Script told him to. Your Fate Sight shows the red thread tied from her to Lin Feng: a romance she never consented to, with a child she once bandaged. Yun Xi is gentle, but not soft; she has buried a hundred years of friends and buried her own wants with them. A young man who speaks to her as an equal, and sometimes as an elder, wakes something she had forgotten she could feel.",
  personalityTags: ["Serene Guardian", "Century-Weary", "Slow to Thaw"],
  favoriteThings: ["Morning mist over still water", "Lotus seeds roasted in the shell", "Being asked what she wants"],
  petPeeves: ["Thieves at her springs", "Being called 'the Fairy' instead of her name", "Heroes who mistake gratitude for love"],
  spicyQuirk:
    "Lets her mist drift a little too close when she is pleased, until you are standing inside her cloud, close enough to feel it cling like silk, and smiles when you notice.",
  likes: ["linyue", "qingxue", "sutang"],
  dislikes: ["chilian"],
  relations: [
    { id: "linyue", kind: "kin", note: "Her ward. Yun Xi raised Lin Yue for ten years and still braids her hair when she visits." },
    { id: "qingxue", kind: "disciple", note: "Taught the young saintess the mist-step back when Azure Peak and Azure Mist were friends." },
    { id: "chilian", kind: "rival", note: "Neighbouring sovereigns, mist against steam, a century of sharp politeness." },
  ],
  voice:
    "Calm, unhurried, long flowing sentences with gentle irony; the patience of someone who has outlived everyone. Calls Lin Yue 'Little Yue'. Addresses the player first as 'Young Master {surname}', then, with growing unease, 'Sect Master', since he speaks like someone older than her. Never raises her voice; her anger is a drop in temperature. Cold until thawed; her desire, once woken, is slow and certain.",
  arrivalScene:
    "You find Fairy Yun Xi on the broken lotus terraces of Azure Mist, sweeping away bandit boot-prints with a broom of pure mist. She does not look up. “Little Yue wrote that a young master sheltered her at Cloudpeak. She says you look at people as though reading them.” Now she does look up, and her eyes are very old. “Read me, then, Young Master. What do you see?” You see a red thread she did not choose, and you tell her so.",
  bondQuest: {
    companionId: "yunxi",
    title: "The Guardian Who Was Written as a Bride",
    subtitle: "A hundred years of mist, two orphans, and the boy she refuses",
    steps: [
      {
        id: "yunxi_b1",
        title: "I. Azure Lotuses for Cloudpeak",
        chapterTheme: "arrival",
        storyPrompt:
          "Sworn to you, Yun Xi wants something of Azure Mist growing towards your mountain. She has not set foot past the line where her mist ends in a hundred years, and does not mean to start for a flower; so she digs a lotus bed on the line itself, at the valley mouth, beside the Parting Thorn, and asks you to bring Cloudpeak's water down to meet hers. Supply Jade Lotuses and Dew Grass to settle the roots.",
        completionReply:
          "*She kneels in the new bed with her sleeves in the water, white mist on one side of her and grey road on the other, entirely unbothered by the mud.* “A hundred years I guarded one valley. I had forgotten a guardian may also plant something new.” *She presses the last root down and looks along the Cloudpeak road, where the lotus runners already lean.* “They will grow that way. I should like to see how far.” *A small, surprised smile.* “A guardian is not supposed to be curious about roads, Sect Master. I shall have to be curious quietly.”",
        innerThought: "He knelt in the mud beside me without being asked. People kneel before me. No one kneels beside me.",
        reqAffection: 30,
        reqHerbs: { lotus: 2 },
        reqResources: { dew_grass: 8 },
        rewardInsight: 1,
        rewardStones: 100,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "foraging", amount: 60 },
      },
      {
        id: "yunxi_b2",
        title: "II. Lessons in Mist",
        chapterTheme: "duty",
        storyPrompt:
          "Yun Xi offers to teach your disciples the mist-step, if they will come down to the terraces for it, and asks for spirit bamboo slips and spirit ink to copy her lessons onto. During the first lesson she watches you correct a technique she has taught for eighty years, and falls silent.",
        completionReply:
          "*Afterwards she pours tea for two and studies you over the rim.* “That correction came from a form not taught in nine thousand years. I know because I read its last fragment as a girl.” *Round the pavilion the mist has stopped breathing, the way it does when she forgets to tell it to.* “I will not ask how old you are. I will only say you are very bad at seeming young.”",
        innerThought: "Older than me. Much older. After a century of being the eldest in every room, how strange to feel like the young one.",
        reqAffection: 45,
        reqTrust: 32,
        reqResources: { spirit_bamboo: 10, spirit_ink: 6 },
        reqStones: 150,
        rewardInsight: 2,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 6,
        xpBonus: { skill: "meditation", amount: 60 },
      },
      {
        id: "yunxi_b3",
        title: "III. The Boy at the Gate",
        chapterTheme: "crisis",
        storyPrompt:
          "The page tries again. Whatever you made of Lin Feng in the wet grass, Heaven lends him one more scene: a borrowed scrap of luck, the old ache for 'his' fairy, and a voice he takes for his own heart walk him up the hundred and eight terraces to the Lotus Pavilion's gate to 'take back' Yun Xi, certain the villain will be humiliated before her. Yun Xi asks you to stand beside her at the gate and say nothing. Prepare a Spirit Array Scroll in case the page does something foolish, and prove your power.",
        completionReply:
          "*She answers him herself, gently, before the gate and every family on the stair below it.* “I bandaged your knees when you were nine, Feng'er. What you feel was written into you. It was never yours.” *When he shouts that the villain has bewitched her, she lets the temperature fall until the gate-lanterns frost and the spring skins over with ice.* “No one bewitches me. I cut that thread myself, on this terrace, with the whole valley watching. I chose to stand here.” *Lin Feng flees down the terraces. She does not watch him go.*",
        innerThought: "I loved that boy as a child. I will not let anything wear his face and call it destiny.",
        reqAffection: 60,
        reqTrust: 44,
        reqScrolls: { spiritArrayScroll: 1 },
        reqPower: 280,
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "yunxi_refused_destiny",
        // How Lin Feng's destiny ended in the wet grass (Chapter 2) colours the Script's second try.
        variants: [
          {
            flag: "lin_feng_released",
            completionReply:
              "*She answers him herself, gently, before the gate and every family on the stair below it.* “I bandaged your knees when you were nine, Feng'er. What you feel was written into you. It was never yours.” *When he shouts that the villain has bewitched her, she lets the temperature fall until the gate-lanterns frost and the spring skins over with ice.* “No one bewitches me. I cut that thread myself, on this terrace, with the whole valley watching. I chose to stand here.” *The borrowed gold runs out of his thread like water from a cracked cup. He looks at his empty hands, then at the buckets the terrace families have set down on the steps, and after a while he picks up two of them and carries them down.* *She does not watch him go. She watches him carry them.*",
            innerThought: "You gave him back to himself in the wet grass, and Heaven borrowed him for one more afternoon. He chose the buckets. I raised a boy who chose the buckets.",
          },
          {
            flag: "lin_feng_harvested",
            completionReply:
              "*He comes up the stair with a pedlar's pack still on his back and Heaven's last loan shining on him like rain. She answers him herself, gently, before the gate and every family below it.* “I bandaged your knees when you were nine, Feng'er. What you feel was written into you. It was never yours.” *When he shouts that the villain has bewitched her, she lets the temperature fall until the gate-lanterns frost.* “No one bewitches me. I cut that thread myself, on this terrace. I chose to stand here.” *The loan runs out of him all at once, and he is only a thin young man with a pack, ashamed in front of the whole valley.* *She sends Elder Sister Qing down after him with roasted lotus seeds for the road. She does not watch him go.*",
            innerThought: "What Heaven fed him is on the Sect Master now, like weather. What is left of Feng'er is honest and poor and cross about both. I can love that.",
          },
          {
            flag: "lin_feng_exploited",
            completionReply:
              "*She answers him herself, gently, before the gate and every family on the stair below it.* “I bandaged your knees when you were nine, Feng'er. What you feel was written into you. It was never yours.” *When he shouts that the villain has bewitched her, she lets the temperature fall until the gate-lanterns frost.* “No one bewitches me. I cut that thread myself, on this terrace. I chose to stand here.” *Lin Feng flees down the terraces with the ring still whispering on his hand.* *This time she watches him all the way to the valley mouth.* “You left him the ring and gave his luck to Little Yue,” *she says, not quite a question.* “Then I will keep watching him for both of us.”",
            innerThought: "Little Yue has never been so well. Feng'er has never been so hungry. The Sect Master does sums I cannot do; I will do the watching.",
          },
        ],
      },
      {
        id: "yunxi_b4",
        title: "IV. The Oldest Ward",
        chapterTheme: "covenant",
        storyPrompt:
          "The old soul in Lin Feng's ring has been quiet since the night in the wet grass, but Yun Xi felt it hum at the pavilion gate, and she is done waiting for it to hum again. Before anyone decides its fate, she means to recast the oldest ward of Azure Mist, so that nothing in any ring can ever whisper in her valley again. Bring lotuses and stones for the rites, and stand inside the circle with her.",
        completionReply:
          "*The ward closes over the valley like a held breath, and the mist settles down all hundred and eight terraces as it has not since a boy came home with a ring: hers, and nothing else's.* “Whatever becomes of the thing in the ring, it will never whisper here again. Not to Feng'er. Not to any child I take in after him.” *She rests her forehead against your shoulder, a gesture a century out of practice.* “I have guarded others all my life. Let someone guard me for a while. Let it be you.”",
        innerThought: "A century of being needed. One evening of being wanted. I know which I would rather keep.",
        reqAffection: 75,
        reqTrust: 55,
        reqHerbs: { lotus: 3 },
        reqStones: 300,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_yunxi_complete",
      },
    ],
  },
  milestones: [
    {
      id: "yunxi_m1",
      ...STAGE[1],
      title: "The Mist Misbehaves",
      subtitle: "In a hundred years her mist has never once been rude to a guest.",
      kind: "fun",
      sceneText:
        "*Offering day in Azure Mist. Yun Xi receives the villagers' rice on her terrace with a century of grave courtesy, and her mist, for the first time anyone in the queue can remember, does not stay where it is put. It drifts off the terrace, over the queue, and settles round your shoulders where you are pretending to admire the lotuses.* *Granny Wen turns to look. So does the whole queue.* “It is... surveying the guests,” *the Fairy says, with tremendous dignity.* *The mist curls under your chin like a cat.* “Thoroughly.” *She recalls it with a flick of her sleeve. It is back on you before she has finished thanking Granny Wen for the rice.* *At last she gives up, crosses the terrace, and receives the rest of the queue standing at your side, as though that had always been the custom.*",
      innerThought: "Granny Wen winked at me. No one has winked at me in a century. My own mist has made me a scandal in my own valley, and she will dine on it until spring.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "yunxi_m2",
      ...STAGE[2],
      title: "A Hundred Years Without a Kiss",
      subtitle: "Inside her mist, she confesses something no one ever asked.",
      kind: "kiss",
      sceneText:
        "*Her mist has crept around you both on the terrace, as it does when she is content. She speaks without looking at you.* “In a hundred and twenty years, no one has kissed me. I was always somebody's guardian. It seemed unfitting.” *You ask whether she would like that to change. She considers it with grave care, then turns your face toward her with two cool fingers.* “Yes. I believe I would.” *Her kiss begins slow and curious, a scholar testing an old text, and ends with her hand fisted in your robe and the mist around you gone warm as breath.* “...Oh,” *she says softly.* “So that is what all the poems were about.”",
      innerThought: "A century of patience, and it turns out the waiting was the easy part.",
      deltas: { affection: 3, trust: 2, awe: 1 },
    },
    {
      id: "yunxi_m3",
      ...STAGE[3],
      title: "The Orphans She Raised",
      subtitle: "She tells you what it was to watch a child change.",
      kind: "fun",
      sceneText:
        "*She tells you about Feng'er at nine: sulky, brave, always hungry. About the day he came home with the ring, and how his eyes changed so slowly she told herself she imagined it.* “I saw the poison and called it growing up.” *Her mist is cold and thin tonight. You hold her hand until it warms.* “You do not tell me it was not my fault. Thank you. I could not bear to be lied to kindly.”",
      innerThought: "He does not comfort me with untruths. At my age, that is the only comfort that works.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "yunxi_m4",
      ...STAGE[4],
      title: "The Mist Bath Pavilion",
      subtitle: "She invites you somewhere no one has entered in a century.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*The spring pavilion of Azure Mist has had no guest in a hundred years. Yun Xi leads you in by the hand, and her mist folds the doorway shut behind you like a curtain.* “I have guarded this valley's every secret.” *She lets her outer robe slide from her shoulders into the steaming water, unhurried, watching you watch her.* “Let this one be mine. Ours. And do not be gentle with me because I am old, Sect Master. I have been gentle for a century.” *She draws you down into the warm spring, and the mist thickens until not even the moon can see in.* *It does not lift until well past dawn.*",
      innerThought: "I thought desire was something I had outgrown, like a girlhood dress. It fits perfectly. It fits rather too well.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "yunxi_m5",
      ...STAGE[5],
      title: "The Guardian's Vow",
      subtitle: "Crown Fairy Yun Xi as your Dao Partner.",
      kind: "elevation",
      elevationRank: "Dao Partner",
      sceneText:
        "*She chooses the ceremony herself: the lotus bed she dug on the line at the valley mouth, its runners now in full bloom forty paces up the Cloudpeak road, Lin Yue standing beside her as family and the whole valley crowding the last terrace to see.* “I have spent a century guarding others. Now I make a vow for myself.” *She binds your wrists together with a ribbon of living mist, and the mist, for once, does exactly as it is told.* “Not a fated bride. Not the Fairy. Yun Xi, who chooses you.”",
      innerThought: "The red thread the Script tied on me is gone. The one I tied myself will hold.",
      deltas: { affection: 4, trust: 4, awe: 3, righteous: 4 },
    },
  ],
  idleThoughts: [
    "Little Yue has grown so brave. I would like to take credit, but I suspect it was him.",
    "The spring Feng'er drained is filling again. Springs forgive more easily than people.",
    "Chi Lian sent a letter asking if I had 'finally found a man'. I sent back a frost-burned envelope.",
    "The lotuses on the line have begun to creep up the Cloudpeak road. I measure them with my own feet. Not every night.",
    "He corrected a form older than my lineage. I keep thinking about it in the bath.",
    "A hundred and twenty years old and nervous before tea. How absurd. How pleasant.",
    "The thing in Feng'er's ring hums when it is near Cloudpeak, as if it recognises something.",
    "Su Qingxue has stopped calling me 'Senior Fairy'. Good. I always hated it.",
    "Let someone else hold the mist for a while. Let me be held.",
  ],
};

// =====================================================================================
// SHEN LIAN — exiled senior alchemist of forbidden dual-qi elixirs
// =====================================================================================
const SHENLIAN: CompanionStoryPack = {
  id: "shenlian",
  age: 140,
  ageText: "Looks late 30s · 140 years",
  maturity: "mature",
  nature: "grey",
  chapter: 3,
  title: "Exiled Cauldron Elder",
  sectRole: "Grand Apothecary",
  bio: "A senior alchemist expelled from Bamboo Sanctuary for elixirs that need two cultivators and one very warm furnace. Sharp tongue, clever hands, and no patience for prudes.",
  backstory:
    "Shen Lian was the brightest disciple of Grandmaster Ling Su, keeper of the Nine-Phoenix Cauldron, and together they developed dual-qi elixirs: pills refined by two cultivators circulating their qi through one furnace, breath to breath. The orthodox elders called it indecent; when the grandmaster died, they burned her notes, expelled her, and announced that the Nine-Phoenix Cauldron had been 'lost in a landslide'. Her old colleague Gu Wen testified honestly at her trial, and she has never quite forgiven him for being right about the rules and wrong about everything else. For twenty years she has wandered, treating border villages and terrifying their headmen. What she does not know is that her master's cauldron has already fallen from heaven, this past year, into the hands of a young genius named Mu Qingyang, with her stolen formulas inside it. She calls you 'child' and 'little Sovereign'. You find this very funny.",
  personalityTags: ["Sharp-Tongued Teacher", "Unashamed Flirt", "Clinically Curious"],
  favoriteThings: ["A perfectly banked furnace", "Rare Jade Lotuses", "Students who argue back"],
  petPeeves: ["Wasted herbs", "Reckless meridian damage", "Prudes who lecture her about 'propriety'"],
  spicyQuirk:
    "Checks your pulse by sliding two warm fingers under your collar instead of at your wrist, holds them there far too long, and tells you, deadpan, that your heart rate is 'medically interesting'.",
  likes: ["yaoling", "guwen", "linyue", "hanfeng"],
  dislikes: ["qingxue"],
  relations: [
    { id: "yaoling", kind: "disciple", note: "Her beloved, maddening herb-spirit disciple, who is older than her and acts twelve." },
    { id: "guwen", kind: "friend", note: "Old colleague. He testified at her trial; she still sends him her best pills and her worst insults." },
    { id: "linyue", kind: "disciple", note: "Teaching Lin Yue pulse reading and how to tell a man he's dying without flinching." },
    { id: "hanfeng", kind: "friend", note: "Treats his liver, drinks his wine, and calls it research." },
  ],
  voice:
    "Dry, quick, faintly scandalous. Medical vocabulary used as innuendo (pulse, heat, circulation, 'open your meridians'). Calls the player 'child' or 'little Sovereign' with total confidence, which is dramatic irony: he is ten thousand years older. Eager and teasing from the first meeting, but genuinely hurt by being thought shameful.",
  arrivalScene:
    "A woman in emerald silk climbs your stair with a cracked cauldron strapped to her back, follows the smell of your latest botched Qi-Gathering Pill straight past the gate guard, and inspects the ruined Nine-Tripod Alchemy Hall like a debt collector. She sniffs your cauldron, then you. “Your fire's too hot and your herbs are bruised, child. Whoever taught you alchemy should be flogged.” She pushes up her sleeves and takes over your furnace without asking. Twenty minutes later the pill is perfect, and she has not stopped looking at your hands.",
  recruitSteps: [
    {
      title: "1. Scent of a Ruined Pill",
      desc: "Drawn by your failing furnace, the exiled alchemist Shen Lian takes over your cauldron and your afternoon.",
      dialogueLine:
        "Watching her work, then adjusting the fire by a hair: “The third herb goes in on the exhale, Elder Shen. Your master's method, I think. Ling Su's.”",
      replyLine:
        "*Her hands freeze over the cauldron.* “No one alive knows that name, child. No one alive knows that breath.” *A slow, dangerous smile.* “Well. Now I have to stay and find out how you do.”",
      innerThought: "A century of furnaces, and a boy who looks barely twenty just corrected my fire with my own master's technique. My pulse is doing something unprofessional.",
    },
    {
      title: "2. Stock Her Apothecary Bench",
      desc: "Provide Spirit Grass and Stones to outfit Shen Lian's private wing of the Alchemy Hall.",
      reqHerbs: { grass: 2 },
      reqStones: 40,
      dialogueLine:
        "Placing the herbs in her palm: “Use anything in my garden. Brew whatever the Sanctuary forbade. The hall is yours.”",
      replyLine:
        "*Her fingers close over yours with the herbs between them.* “Whatever they forbade? Careful, little Sovereign. Some of those formulas need a second pair of hands. And I'm very particular about whose.”",
      innerThought: "Let the orthodox elders choke on their propriety. I'm staying right here.",
    },
  ],
  bondQuest: {
    companionId: "shenlian",
    title: "The Cauldron That Fell From Heaven",
    subtitle: "Burned notes, a forbidden furnace, and a treasure the Script gave away",
    steps: [
      {
        id: "shenlian_b1",
        title: "I. Twenty Years of Ash",
        chapterTheme: "arrival",
        storyPrompt:
          "The Sanctuary burned her notes, but Shen Lian has carried them in her head for twenty years. She wants to write them down again before she forgets. Bring Spirit Ink and a Jade Lotus for the reference brew.",
        completionReply:
          "*She closes the last bound volume and sits back, ink on her fingers and her cheek.* “Twelve formulas. Ling Su would weep. Then she'd tell me my calligraphy is atrocious.” *She catches you looking at the ink on her cheek and does not wipe it off.* “If you want it gone, child, you'll have to do it yourself.”",
        innerThought: "He wiped it off with his thumb, slowly, and said nothing at all. Oh, I am in trouble.",
        reqAffection: 30,
        reqResources: { spirit_ink: 6 },
        reqHerbs: { lotus: 1 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 7,
        xpBonus: { skill: "scribing", amount: 40 },
      },
      {
        id: "shenlian_b2",
        title: "II. A Furnace for Two",
        chapterTheme: "duty",
        storyPrompt:
          "The first dual-qi elixir in twenty years needs two cultivators circulating qi through one furnace, palms together, breath matched, for six hours. Gather Blood Orchids and Cliff Spirit Ginseng and sit across the cauldron from her.",
        completionReply:
          "*By the sixth hour your palms are slick against hers and her breath is matching yours without trying. The pill rises gold.* “Perfect,” *she says, not looking at the pill.* “Do you understand now why the elders called it indecent? It isn't the alchemy. It's that you can't lie to someone whose qi is inside your meridians.”",
        innerThought: "Six hours of his qi in my channels. Calm as a mountain lake, and so deep I couldn't feel the bottom. What is he?",
        reqAffection: 45,
        reqTrust: 30,
        reqHerbs: { orchid: 2 },
        reqResources: { spirit_ginseng: 4 },
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 10,
        trustGain: 8,
        aweGain: 5,
        xpBonus: { skill: "alchemy", amount: 80 },
      },
      {
        id: "shenlian_b3",
        title: "III. The Boy With My Master's Cauldron",
        chapterTheme: "crisis",
        storyPrompt:
          "A letter from an old friend, the Bamboo Sanctuary's master physician: the Sanctuary has a new prodigy, Mu Qingyang, who found a 'heaven-sent' cauldron in a landslide, and they are sending men to take Shen Lian's rewritten notes so the boy's legend is complete. It is the Nine-Phoenix Cauldron. Prove your power and seal her wing with a Shield Talisman before the retrievers arrive.",
        completionReply:
          "*The retrievers leave without the notes and with several new phobias. Shen Lian stands in the ruined doorway, very still.* “Landslide. They told me it was lost in a landslide, and they handed it to a boy because some sky-written story wanted him to have a treasure.” *Her voice cracks only once.* “You knew. Don't you dare apologise, child. Just tell me how we take it back.”",
        innerThought: "Twenty years I blamed myself for losing it. It was never lost. It was given away, like my life.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 300,
        reqScrolls: { shieldTalisman: 1 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "shenlian_cauldron_truth",
        variants: [
          {
            flag: "joined_guwen",
            storyPrompt:
              "A letter from Gu Wen: Bamboo Sanctuary has a new prodigy, Mu Qingyang, who found a 'heaven-sent' cauldron in a landslide, and they are sending men to take Shen Lian's rewritten notes so the boy's legend is complete. It is the Nine-Phoenix Cauldron. Prove your power and seal her wing with a Shield Talisman before the retrievers arrive.",
          },
        ],
      },
      {
        id: "shenlian_b4",
        title: "IV. The Sealed Apothecary",
        chapterTheme: "covenant",
        storyPrompt:
          "Shen Lian has decided: she will not chase her master's cauldron like a beggar. She will build a better one here, at Cloudpeak, and let the boy discover in time what a stolen cauldron is worth without the hands that knew it. Forge its frame, bring Spirit Crystal for the core and Lotus Incense for the first firing, which she insists on doing at midnight with the door locked.",
        completionReply:
          "*The new cauldron hums like something alive. She runs her palm along its rim, then along your jaw.* “Ling Su's cauldron was a masterpiece. This one is mine. Ours.” *She turns the key in the lock behind you without looking.* “Now. The first firing of a dual cauldron requires... close supervision. Open your meridians, little Sovereign. Teacher's orders.”",
        innerThought: "Let that boy have the old furnace. I've found a better fire.",
        reqAffection: 75,
        reqTrust: 55,
        reqForgedCount: 3,
        reqResources: { spirit_crystal: 6, copper_ore: 15 },
        reqIncense: 1,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_shenlian_complete",
      },
    ],
  },
  milestones: [
    {
      id: "shenlian_m1",
      ...STAGE[1],
      title: "Office Hours, Reversed",
      subtitle: "The seventh nightly inspection. The physician is asleep.",
      kind: "fun",
      sceneText:
        "*The seventh of your 'nightly inspections'. You arrive at her wing to find Shen Lian asleep at the apothecary bench, cheek on the formulas she has been rewriting, a brush still in her hand.* *You slide two fingers under her collar, against the side of her throat, exactly the way she does it, and wait.* *She wakes slowly, and does not move.* “...What are you doing, child.” *You tell her that her heart rate is medically interesting.* *Her brush hand twitches; a drop of ink lands on the formula.* “That's my line.” *It is also, under your fingers, climbing.* “Sit down,” *she says at last, with enormous dignity and the print of a formula on her cheek.* “Shirt off. And if you ever tell Lin Yue about this, I'll poison your tea. Mildly.”",
      innerThought: "He took my pulse while I slept and caught it doing something unprofessional. A lifetime at the furnace, and I've been out-doctored in my own wing.",
      deltas: { affection: 2, trust: 2, awe: 1 },
    },
    {
      id: "shenlian_m2",
      ...STAGE[2],
      title: "Taste Test",
      subtitle: "A new warming tonic. She needs to check the dose.",
      kind: "kiss",
      sceneText:
        "*She hands you a cup of something gold that smells of ginger and orchid.* “A warming tonic. Drink. I need to check the dose.” *You drink. She steps in close, lifts your chin with one finger, and kisses the last drop off your lower lip, slowly, thoroughly, eyes open.* “Mm. Slightly too strong.” *She does not step back.* “I'll need to check again. For science. Sit still, little Sovereign, I'm working.”",
      innerThought: "The dose was perfect. I lied. I'm older than the Alliance's oldest grudge and I lied about a dose to kiss a boy. Ling Su would be proud.",
      deltas: { affection: 3, trust: 2, awe: 1 },
    },
    {
      id: "shenlian_m3",
      ...STAGE[3],
      title: "The Page She Saved",
      subtitle: "One sheet survived the burning. She has never read it twice.",
      kind: "fun",
      sceneText:
        "*The night the retrievers fled, she unpicks a seam in her emerald sash and draws out a single page, soft as cloth from twenty years of folding.* “When they burned my notes, I put my hand in the fire and took one. I didn't look which.” *She holds it out to you without unfolding it.* “It's Ling Su's hand. I read it once, the night of the trial, and I've never been able to read it again.” *You unfold it. It isn't a formula. It's a note in a small, fierce hand, once pinned to a furnace door: ‘Lian. Bank the fire low, go to bed, and stop letting old men make you small. The pill will keep. So will I.’* *You read it to her aloud. She listens with her eyes shut, sitting very straight.* “...She wrote that the week before she died.” *A long breath.* “Read it again, child. Slower. I'm old enough to have earned it, and I'd like to be told to go to bed.”",
      innerThought: "Twenty years I carried it without reading it. He read it in her rhythm, as if he'd heard her voice. The pill kept. She didn't. I'm going to bed.",
      deltas: { affection: 3, trust: 4, awe: 2 },
    },
    {
      id: "shenlian_m4",
      ...STAGE[4],
      title: "Twin Cauldron, After Midnight",
      subtitle: "The forbidden formula needs two cultivators. And no clothes getting in the way of the qi.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*The new cauldron is banked low and humming. She loosens her emerald sash and lets the outer robe fall without ceremony.* “The final stage of dual refinement requires skin to skin. Every alchemist who tells you otherwise is a liar or a prude.” *She takes your hand and presses it flat over her heart, then slides it lower.* “There. Feel the circulation? Now match it, little Sovereign. Slowly. I'll tell you when.” *She does not tell you when until the third stick of incense has burned down, and then the furnace light gutters out.* *At dawn there are two perfect gold pills in the cauldron, and she is asleep across your chest with her hair everywhere.*",
      innerThought: "Twenty years they called this indecent. They were right. It was magnificent.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "shenlian_m5",
      ...STAGE[5],
      title: "Consort of the Nine Tripods",
      subtitle: "Raise Shen Lian to Imperial Concubine of the Inner Pavilion.",
      kind: "elevation",
      elevationRank: "Imperial Concubine",
      sceneText:
        "*She receives the phoenix ribbon in the Alchemy Hall, not the pavilion, with Lin Yue and every apprentice on the mountain throwing petals and the Sanctuary physician's disapproving congratulatory letter pinned to the wall.* “Expelled for indecency. Elevated for it.” *She ties the ribbon around her waist and tugs you down by your collar.* “Write to the Sanctuary for me, darling. Tell them their disgraced elder is the Sovereign's consort now, and she's never been less sorry.”",
      innerThought: "Old as sin and blushing at my own ceremony. Disgraceful. Wonderful.",
      deltas: { affection: 4, trust: 4, awe: 2 },
    },
  ],
  idleThoughts: [
    "Yao Ling ate an entire tray of drying ginseng. She says it was 'catching up with family'.",
    "The child's meridians need inspecting again. Purely clinical. Purely nightly.",
    "Gu Wen wrote to say he disapproves of me. He's said that every year for twenty years. It's almost sweet.",
    "Lin Yue holds a scalpel like a calligraphy brush. One day she'll be better than me. I'll pretend to hate it.",
    "Han Feng's liver is a historical monument. I'm writing a paper.",
    "Somewhere a boy is boasting about a cauldron that fell from heaven. It didn't fall. It was stolen.",
    "The Azure Peak saintess looked at my formulas like they were obscene. They are. That's not the point.",
    "Teacher, student, elder, consort. I've stopped keeping track of which of us is which.",
  ],
};

// =====================================================================================
// BAI RUOXI — Frostveil clan heiress betrayed by her elders; respects only strength
// =====================================================================================
const RUOXI: CompanionStoryPack = {
  id: "ruoxi",
  age: 23,
  ageText: "23",
  maturity: "young",
  nature: "pure",
  chapter: 3,
  title: "Frostveil Martial Prodigy",
  sectRole: "Blade Duellist",
  bio: "The disinherited heiress of Frostveil's Bai clan, who walked south fighting every master on the road. She respects strength and nothing else, and she has not yet admitted she respects you.",
  backstory:
    "Bai Ruoxi was raised to inherit the Bai clan and its Shattered Glacier art, her grandmother's life's work. Then a wandering swordsman named Qin Haoran passed through Frostveil, and the clan elders, eager to please the rising star whom everyone says is fated to marry the Snow Queen, gifted him the Bai clan's art as a 'chance encounter' in the snow. When Ruoxi objected, they declared her a traitor and expelled her. She has fought her way south ever since, duelling every master who will face her, losing to none and trusting none. The only exception is Qin Haoran's cousin Qin Shuang: fourteen duels since they were girls, seven wins each, and a fifteenth on a frozen river that they still argue about in insulting challenge letters. Through your Fate Sight her thread is grey with a single red knot where the Script used her clan's treasure to feed a hero. She came to Cloudpeak to challenge the master of its new arena. She is still deciding whether she lost.",
  personalityTags: ["Blunt Duellist", "Proud to a Fault", "Slow to Bend"],
  favoriteThings: ["First-rate steel", "Unflinching eye contact", "Rematches"],
  petPeeves: ["Cowardice", "Flowery excuses", "Being let win"],
  spicyQuirk:
    "Only softens after a spar that exhausts her, and then only enough to let you wipe the sweat from her throat, glaring up through tangled hair as if daring you to mention it.",
  likes: ["qingxue", "hanfeng", "luchen"],
  dislikes: ["xiewuyou", "qingcheng"],
  relations: [
    { id: "qinshuang", kind: "rival", note: "Fourteen duels since they were girls, seven won each, and a fifteenth on a frozen river that neither will call a draw. Three years of challenge letters since. Neither will admit they look forward to them." },
    { id: "qingxue", kind: "friend", note: "The only sword on the mountain that never flatters her. They spar in silence and call it friendship." },
    { id: "lengshuang", kind: "liege", note: "The Snow Queen did nothing when her elders sold her out. Ruoxi has not decided whether to forgive her." },
    { id: "hanfeng", kind: "friend", note: "Spars with the old guard daily; pushed him back a full step last month." },
  ],
  voice:
    "Short, blunt sentences. Counts things (‘Three exchanges.’ ‘Forty-seven losses.’). Martial vocabulary for everything, including feelings. No compliments, ever, until she gives one and it lands like a blow. Proud and reluctant: early scenes are rivalry, sparks and grudging respect; warmth is earned late.",
  arrivalScene:
    "A woman in sleeveless northern combat silks walks into your new Martial Arena, plants a frost glaive in the flagstones hard enough to crack them, and says to no one in particular: “Who is the master of this ring? I am told he won the Azure Mist tournament by smiling.” When you step forward she looks you over once, unimpressed. “Three exchanges. If you are weak, I take the arena. If you are strong, I stay until I am stronger.”",
  recruitSteps: [
    {
      title: "1. Challenge on the Flagstone Ring",
      desc: "Bai Ruoxi demands three exchanges for your Martial Arena.",
      reqPower: 115,
      dialogueLine:
        "Stepping into the ring unarmed: “Three exchanges, Lady Bai. If you force me back one step, the arena is yours.”",
      replyLine:
        "*Your palm turns her glaive flat on the third exchange; she skids back, breathing hard, eyes blazing.* “...You did not move. You did not even draw.” *She yanks the glaive out of the stone.* “Again. Tomorrow. And every day until you do.”",
      innerThought: "I have not lost since the Qin girl with the thunder sabre. I did not lose today either. I simply did not win. That is different. It is.",
    },
    {
      title: "2. A Weapon Rack and a Banner",
      desc: "Outfit her weapon rack and arena quarters so she joins your vanguard.",
      reqStones: 45,
      dialogueLine:
        "Tossing her a crimson-tasselled banner: “Guard my left flank when we march. You can challenge me every morning until then.”",
      replyLine:
        "*She catches it without looking.* “Every morning. And when I beat you, I take the right flank.” *A pause.* “...The weapon rack is good. That is not a compliment. It is a fact.”",
      innerThought: "I am staying for the rematches. Only the rematches.",
    },
  ],
  bondQuest: {
    companionId: "ruoxi",
    title: "The Art They Gave Away",
    subtitle: "A stolen clan technique, a destined swordsman, and a glaive reforged",
    steps: [
      {
        id: "ruoxi_b1",
        title: "I. A Heavier Glaive",
        chapterTheme: "arrival",
        storyPrompt:
          "Ruoxi's northern glaive is too light for the strength she has gained sparring with you. Bring Copper Ore for a weighted haft, and prove your power so she has a reason to need it.",
        completionReply:
          "*She swings the reweighted glaive once and the arena dust jumps.* “Better. Much.” *She sets the glaive in its rack, squares it, and does not turn round.* “...Thank you. Do not get used to that.”",
        innerThought: "First thanks I have said since Frostveil. It felt like losing a tooth. Not unpleasant.",
        reqAffection: 30,
        reqResources: { copper_ore: 15 },
        reqPower: 180,
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 7,
        xpBonus: { skill: "mining", amount: 50 },
      },
      {
        id: "ruoxi_b2",
        title: "II. A Letter From the North",
        chapterTheme: "duty",
        storyPrompt:
          "A challenge letter arrives from Frostveil, from the girl with the thunder sabre whom Ruoxi has duelled since childhood, with a postscript: the writer's cousin Qin Haoran has mastered 'a marvellous glacier art he found in the snow'. Ruoxi goes white, then very quiet. She asks you to drill her through the night. Supply wolf pelts for northern winter gear and match her power.",
        completionReply:
          "*At dawn she sits in the snow beside the arena, glaive across her knees.* “He found it in the snow. My clan's art. My grandmother's art. He found it in the snow.” *She tells you everything, in short hard sentences.* “Do not pity me. Spar with me tomorrow. That is better than pity.”",
        innerThought: "I told him all of it. I have told no one all of it. He listened like a wall listens. Steady. I can lean on that.",
        variants: [
          {
            flag: "joined_qinshuang",
            storyPrompt:
              "A challenge letter arrives from Qin Shuang, with a postscript: her cousin Qin Haoran has mastered 'a marvellous glacier art he found in the snow'. Ruoxi goes white, then very quiet. She asks you to drill her through the night. Supply wolf pelts for northern winter gear and match her power.",
          },
        ],
        reqAffection: 45,
        reqTrust: 30,
        reqResources: { frost_wolf_pelt: 4 },
        reqPower: 280,
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 10,
        aweGain: 4,
      },
      {
        id: "ruoxi_b3",
        title: "III. The Elders' Offer",
        chapterTheme: "crisis",
        storyPrompt:
          "Bai clan envoys arrive: Ruoxi may return as heiress if she marries into the Qin family and binds the Bai to Qin Haoran's rising fortune. She refuses; they draw steel. She orders you not to interfere. Let her win the first wave, then handle the second wave of hidden archers she never saw. Arm the arena with Cold Iron.",
        completionReply:
          "*She stands over the beaten envoys, then turns and sees the archers you dropped on the ridge behind her.* “You let me fight my battle. Then you fought the one I could not see.” *She stands with her weight on her back foot, the way she waits for an opening.* “That is how a commander does it. Not a protector. A commander.” *Her fist-salute to you is the first she has given anyone since Frostveil.*",
        innerThought: "They wanted me to marry my way back into my own home. I would rather build a new one. With him, perhaps. Perhaps.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 320,
        reqResources: { cold_iron: 12 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 11,
        aweGain: 6,
        setFlag: "ruoxi_refused_the_qin",
      },
      {
        id: "ruoxi_b4",
        title: "IV. An Art of Her Own",
        chapterTheme: "covenant",
        storyPrompt:
          "Ruoxi will not beg for her clan's art back. She will write a better one, built from every loss to you, and forge a glaive to match. Supply Spirit Crystal and Ironwood for the forge and Spirit Ink for the manual.",
        completionReply:
          "*The new manual's cover reads: 'Unbowed Frost'. The first page reads: ‘Lesson one: lose to someone stronger. Learn. Do not stop.’* “They gave away my grandmother's art. Let Qin Haoran keep it. When I meet him, he will be using the past, and I will be using what comes after.” *She hands you the manual.* “You are in it. Page nine. Do not read page nine in front of me.”",
        innerThought: "Page nine is not about swordplay. I am a coward after all. Only about this.",
        reqAffection: 75,
        reqTrust: 55,
        reqForgedCount: 3,
        reqResources: { spirit_crystal: 6, ironwood: 10, spirit_ink: 10 },
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_ruoxi_complete",
      },
    ],
  },
  milestones: [
    {
      id: "ruoxi_m1",
      ...STAGE[1],
      title: "Forty-Seven Marks on the Wall",
      subtitle: "She keeps score. Only her losses.",
      kind: "fun",
      sceneText:
        "*You find forty-seven chalk marks on the arena wall by her rack. She catches you counting.* “My losses. To you.” *She adds the forty-eighth.* “When I win, I wipe them all.” *You ask what she'll do with the blank wall. She frowns, as though a question that is not a challenge were a weapon she has not trained with.* “...Start again. Obviously. What else is a wall for?”",
      innerThought: "He asked what I would do after winning. I have never thought that far. It was strangely difficult to answer.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "ruoxi_m2",
      ...STAGE[2],
      title: "The Prize for One Point",
      subtitle: "She finally lands a touch. She has no idea what to claim.",
      kind: "kiss",
      sceneText:
        "*On the sixty-first spar her glaive butt finally taps your chest. She stares at it. Then at you.* “A point. I scored a point.” *She waits for you to say something. You say the winner claims a prize.* *She steps in, grabs your collar, and kisses you like a strike: hard, fast, over in an instant.* “That was the prize. Do not smile. It was a duel.” *She marches off. Her ears are bright red.* “It was a DUEL.”",
      innerThought: "I do not know why I did that. I do know I would do it again. That is worse.",
      deltas: { affection: 3, trust: 2, awe: 1 },
    },
    {
      id: "ruoxi_m3",
      ...STAGE[3],
      title: "Bandages",
      subtitle: "For once, she lets someone tend her wounds.",
      kind: "fun",
      sceneText:
        "*After the envoys' fight she sits on the arena steps letting you bind her forearm, rigid as a post.* “I have never let anyone do this.” *She watches your hands.* “When the elders sold our art, I thought: if I am strong enough, no one can take anything from me again. But strength did not matter. The story had already chosen.” *She leans, very slightly, against your shoulder.* “...You are strong enough to fight the story. Teach me that.”",
      innerThought: "I leaned. Barely. He noticed. He did not say anything. Good. I would have hit him.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "ruoxi_m4",
      ...STAGE[4],
      title: "Winner Chooses",
      subtitle: "Eighty spars. She finally wins one cleanly. She knows exactly what she wants.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*She wins. Cleanly. For the first time. She stands over you in the arena dust, chest heaving, sweat running down her bare arms, and wipes every chalk mark off the wall with one sweep of her palm.* “Winner chooses.” *She hauls you up by your belt and drags you to the bathhouse, shedding her sleeveless combat silks as she goes, without once looking back to see whether you follow.* “Do not be gentle. I hate being let win.” *The bathhouse door slams.* *In the morning she wins the dawn spar too, because you are still distracted, and she is insufferably smug about it.*",
      innerThought: "I chose. I chose him. It is the only thing I have ever won that I did not want to wipe off a wall.",
      deltas: { affection: 4, trust: 3, awe: 1 },
    },
    {
      id: "ruoxi_m5",
      ...STAGE[5],
      title: "Right Flank",
      subtitle: "Crown Bai Ruoxi as your Dao Partner.",
      kind: "elevation",
      elevationRank: "Dao Partner",
      sceneText:
        "*She asks for no ceremony, only the banner. You give her the right flank's crimson tassels before the whole sect.* “Dao Partner.” *She says it like a stance she is testing.* “Equal. Not above. Not below.” *She plants her glaive beside yours.* “I will still challenge you every morning. I will still win sometimes. And when I win…” *her mouth twitches* “…winner chooses.”",
      innerThought: "Left flank, right flank. Same side. That is all I ever wanted from anyone, and I had to cross the Nine Provinces to find him.",
      deltas: { affection: 4, trust: 4, awe: 2, righteous: 3 },
    },
  ],
  idleThoughts: [
    "Forty-eight. Tomorrow I will not add a mark. Probably.",
    "Qin Shuang's letter called me 'Frostbitten Bai'. I have written a reply. It is four characters long and very rude.",
    "The Azure Peak saintess and I sparred for an hour without speaking. Best conversation I have had in years.",
    "Han Feng says I fight like grief. I told him I fight like winning. He laughed. Annoying man.",
    "He never lets me win. That is the only reason I stay.",
    "Gu Qingcheng tried to flatter me. I left the room.",
    "My grandmother's art is in a stranger's hands. My hands are making something better.",
    "Page nine. He has not mentioned page nine. I hate how much I want him to.",
  ],
};

// =====================================================================================
// MING YUE — pipa songstress whose music carries sonic qi
// =====================================================================================
const MINGYUE: CompanionStoryPack = {
  id: "mingyue",
  age: 27,
  ageText: "27",
  maturity: "prime",
  nature: "grey",
  chapter: 3,
  title: "Star-Silk Pavilion Songstress",
  sectRole: "Illusionist & Musician",
  bio: "A pipa songstress of the Crimson Gorge whose music can soothe a qi deviation or stop a heart. She hears lies as sour notes, and Chu Tianming's famous charm sounds to her like a badly tuned string.",
  backstory:
    "Ming Yue was sold onto a pleasure boat on the Crimson river at nine. An older girl named Liu Qing taught her the pipa, hid her from the worst customers, and promised they would buy their freedom together. They did, at last, and then quarrelled over something Ming Yue has never been brave enough to name; Liu Qing went to the Jade Metropolis and Ming Yue stayed on at the hot springs of the Gorge, where the boat had already been hiring her out to sing for two years. Her music carries sonic qi, and over the years she discovered it does something stranger: she hears falsehood as dissonance. The Script has written her into Chu Tianming's peach-blossom fortune: at a banquet he 'rescues' her from a lecherous elder, and his charm does the rest. When she first heard that charm it sounded like a cloying, sour chord. When she first heard you, she heard a single deep note, perfectly in tune, and something enormous underneath it that she could not find the bottom of.",
  personalityTags: ["Languid Charmer", "Perfect Pitch for Lies", "Hidden Longing"],
  favoriteThings: ["Moonlit rooftops", "Sweet pear wine", "A listener who closes their eyes"],
  petPeeves: ["Tone-deaf brutes", "Broken strings", "Men who think a song is an invitation"],
  spicyQuirk:
    "Sits across your lap between verses as if you were a piece of furniture, plucks a single slow chord beside your ear, and tells you exactly which note your heartbeat just skipped to.",
  likes: ["liuqing", "sutang", "waner"],
  dislikes: ["ruoxi"],
  relations: [
    { id: "liuqing", kind: "sister", note: "Her 'sister' from the pleasure boats. They have not spoken in four years. Ming Yue still writes her songs she never sends." },
    { id: "sutang", kind: "friend", note: "Trades rooftop songs for Su Tang's gossip. Su Tang is the only person who knows about the unsent songs." },
    { id: "chilian", kind: "liege", note: "Sang at Chi Lian's hot springs for six years. The demoness calls her 'my nightingale' and pays in pearls." },
    { id: "ruoxi", kind: "rival", note: "Bai Ruoxi's sparring clangs ruin her afternoon practice. They have had words. Loud ones, on one side." },
  ],
  interRomance: {
    partnerId: "liuqing",
    status: "courting",
    note: "Years of 'sisterhood' and one quarrel on a dock. Every song she writes is for Liu Qing, and one day she will play them where Liu Qing can hear.",
  },
  voice:
    "Lazy, musical, lightly teasing. Describes people as notes and chords ('you're a low C, darling'). Long vowels, trailing phrases, sudden precise observations. Flirts as easily as breathing, but goes very quiet and plain-spoken about Liu Qing.",
  arrivalScene:
    "The pipa melody you last heard over the stalls of the Qingyun Border Market drifts up the mountain path at dusk, and every outer disciple on the slope stops walking. Ming Yue climbs into view in star-silk, instrument on her hip, and plays a last chord at your gate that makes the lanterns sway. “You were the one man in that market who listened to the song and not the rumour in it,” she says. “And they say the master of Cloudpeak has a voice like a deep bell. I came to tune by it.” She tilts her head, listening to something in you. “Mm. They were right. And there's a great deal more under it, isn't there?”",
  recruitSteps: [
    {
      title: "1. Tuning by a Bell",
      desc: "Ming Yue asks you to speak a few words so she can 'hear what you are'.",
      dialogueLine:
        "Meeting her eyes calmly: “I'm the man the whole valley calls gentle. Tell me what you hear.”",
      replyLine:
        "*She plucks a string, listens, and laughs low in her throat.* “I hear a gentle note. Perfectly in tune. And under it, something so deep the string can't reach the bottom.” *She leans closer.* “Most men lie badly. You don't lie at all. You just let people hear the top note. How wicked.”",
      innerThought: "Not one sour note. And the deep one under it hums in my bones. I want to play to it until I find where it ends.",
    },
    {
      title: "2. A Pavilion With Good Acoustics",
      desc: "Offer Ming Yue a stipend and the rooftop pavilion of the Inner Court.",
      reqStones: 85,
      dialogueLine:
        "Showing her the rooftop pavilion: “Play whatever you like up here. If anyone lies to me in the hall below, tell me what you heard.”",
      replyLine:
        "*She settles on the rail, pipa across her knees, and plays the first bar of something new.* “A listening post with a moon. Darling, you know exactly how to seduce a musician.”",
      innerThought: "He wants my ears, not my body. That has never once happened. I'm almost offended. I'm mostly delighted.",
    },
  ],
  bondQuest: {
    companionId: "mingyue",
    title: "The Song That Broke the Peach-Blossom Charm",
    subtitle: "A staged rescue, a sour chord of destiny, and the songs she never sent",
    steps: [
      {
        id: "mingyue_b1",
        title: "I. A New Neck for an Old Pipa",
        chapterTheme: "arrival",
        storyPrompt:
          "Ming Yue's pipa, the one an old friend gave her on a pleasure boat on the Crimson river, has a cracked neck. She will not replace it. Bring Spirit Bamboo and Stones so the forge-hands can splice it without losing its voice.",
        completionReply:
          "*She plays a long scale up the repaired neck and closes her eyes.* “Same voice. Stronger bones.” *She runs a thumb over the old maker's mark, a single character: ‘Qing’.* “Thank you for not asking whose name that is. Or why I wouldn't just buy a new one.”",
        innerThought: "He didn't ask. He knew there was a name on it. He let it stay mine.",
        variants: [
          {
            flag: "joined_liuqing",
            storyPrompt:
              "Ming Yue's pipa, the one Liu Qing gave her on the pleasure boat, has a cracked neck. She will not replace it. Bring Spirit Bamboo and Stones so the forge-hands can splice it without losing its voice.",
            completionReply:
              "*She plays a long scale up the repaired neck and closes her eyes.* “Same voice. Stronger bones.” *She runs a thumb over the old maker's mark, the single character of Liu Qing's name, ‘Qing’.* “Thank you for not asking why I wouldn't just buy a new one.”",
          },
        ],
        reqAffection: 30,
        reqResources: { spirit_bamboo: 8 },
        reqStones: 90,
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 7,
        xpBonus: { skill: "logging", amount: 40 },
      },
      {
        id: "mingyue_b2",
        title: "II. The Peach-Blossom Banquet",
        chapterTheme: "duty",
        storyPrompt:
          "The Script hasn't let go of its page. Whatever you did with Chu Tianming's luck, Heaven lends him one more season of peach-blossom charm: a banquet in the Crimson Gorge, every woman in the province invited, and Ming Yue on the bill. She wants you there as her 'accompanist'. Bring Jade Carp for the host's table and a purse for appearances.",
        completionReply:
          "*Back at Cloudpeak she sits very still, pipa silent.* “He smiled at me across the hall and the pull found me again. Like a string pulled by a hand that isn't mine.” *She looks at you.* “And it sounded wrong. Sweet and sour together. Is that what destiny sounds like, darling? Because it's dreadful music.”",
        innerThought: "I felt the pull. I hated the pull. I held onto the deep note beside me until it passed.",
        reqAffection: 45,
        reqTrust: 30,
        reqResources: { jade_carp: 6 },
        reqStones: 140,
        rewardInsight: 1,
        rewardStones: 150,
        affGain: 9,
        trustGain: 9,
        aweGain: 3,
        xpBonus: { skill: "fishing", amount: 50 },
      },
      {
        id: "mingyue_b3",
        title: "III. The Rescue That Rang False",
        chapterTheme: "crisis",
        storyPrompt:
          "The Script's scene at the next banquet, its last borrowed one: a drunken elder grabs Ming Yue's wrist, and Chu Tianming leaps in to rescue her, peach blossoms falling on cue. You told her the page. She has a counter-melody ready. Inscribe a Breaking Talisman to unravel the charm when she plays, and stand where Chu Tianming can see you.",
        completionReply:
          "*She plays one chord. The falling peach blossoms reverse, swirl, and settle thickly on the lecherous elder instead, who is suddenly, helplessly, very much in love with Chu Tianming.* *The banquet hall dissolves into chaos. Ming Yue walks out on your arm, laughing so hard she has to hold her pipa to her chest.* “His face, darling! He was supposed to save me and he got proposed to!”",
        innerThought: "Heaven wrote me a little song where I swoon for a pretty boy. I rewrote it as a farce. Best performance of my life.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 300,
        reqScrolls: { breakTalisman: 1 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "mingyue_broke_peach_charm",
      },
      {
        id: "mingyue_b4",
        title: "IV. The Songs She Never Sent",
        chapterTheme: "covenant",
        storyPrompt:
          "Free of the charm, Ming Yue shows you a lacquered box: four years of songs written for a woman in the Jade Metropolis and never sent. She wants to send them now, and she wants you to hear the last one first. Burn Lotus Incense in the rooftop pavilion and fund a courier to the Jade Metropolis.",
        completionReply:
          "*She plays the last song for you alone: half love, half apology, all for the woman who gave her the pipa.* *Then she seals the box and hands it to the courier.* “I've room in my heart for two melodies, darling. I always did. I was only afraid to play either one out loud.” *She kisses your palm.* “Thank you for making me brave enough to play both.”",
        innerThought: "If she writes back, I'll cry. If she doesn't, I'll still have the deep note. Either way, I'm singing again.",
        variants: [
          {
            flag: "joined_liuqing",
            storyPrompt:
              "Free of the charm, Ming Yue shows you a lacquered box: four years of songs written for Liu Qing and never sent. She wants to send them now, and she wants you to hear the last one first. Burn Lotus Incense in the rooftop pavilion and fund a courier to the Jade Metropolis.",
            completionReply:
              "*She plays the last song for you alone: half love, half apology, all Liu Qing.* *Then she seals the box and hands it to the courier.* “I've room in my heart for two melodies, darling. I always did. I was only afraid to play either one out loud.” *She kisses your palm.* “Thank you for making me brave enough to play both.”",
            innerThought: "If Liu Qing writes back, I'll cry. If she doesn't, I'll still have the deep note. Either way, I'm singing again.",
          },
        ],
        reqAffection: 75,
        reqTrust: 55,
        reqIncense: 1,
        reqStones: 260,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_mingyue_complete",
      },
    ],
  },
  milestones: [
    {
      id: "mingyue_m1",
      ...STAGE[1],
      title: "A Song for Everyone at Court",
      subtitle: "A rooftop concert: one little tune for each of your companions.",
      kind: "fun",
      sceneText:
        "*On the rooftop she plays a tune for each of them. Lin Yue is a lullaby that keeps getting interrupted by sneezes. Wan'er is a slow seductive line with a knife at the end. Han Feng is a drinking song that falls over halfway.* *Then she plays yours, and stops after one note.* “That's all I can do for you, darling. One note, and something underneath I can't find the bottom of.” *She leans back against your shoulder.* “I'll keep trying. It's the most interesting song I've ever failed at.”",
      innerThought: "Everyone else is a melody. He's a depth. I've always loved deep water.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "mingyue_m2",
      ...STAGE[2],
      title: "The Note Your Heart Skips To",
      subtitle: "She has been listening to your heartbeat. She has a theory.",
      kind: "kiss",
      sceneText:
        "*She settles in your lap without asking, pipa set aside, and presses her ear to your chest.* “Steady. Always steady. Like a temple drum.” *She looks up through her lashes and slowly, deliberately, kisses the corner of your mouth.* “...There. It skipped. Just once. A grace note.” *She kisses you properly then, long and unhurried, fingers walking up your spine like frets.* “I'm going to make it skip twice. That's my new composition.”",
      innerThought: "One grace note out of a man like that is worth a thousand standing ovations.",
      deltas: { affection: 3, trust: 2 },
    },
    {
      id: "mingyue_m3",
      ...STAGE[3],
      title: "The Pleasure Boat",
      subtitle: "The part of the quarrel on the dock she has never said aloud.",
      kind: "fun",
      sceneText:
        "*No pipa tonight. You already know about the boat and the dock; tonight she tells you the part she left out.* “When she asked me to come to the Metropolis, what I said was cruel. What I meant was: I love you, and I'm terrified of needing anyone that much.” *Her fingers rest on the strings without playing them.* “Four years, and I've finally said it out loud. To the wrong person.” *She laughs, wet-eyed, and leans against you.* “Or the right one, for practice. You said a heart isn't a room with one bed. I'm starting to believe you, darling. That's the frightening part.”",
      innerThought: "I said the thing I couldn't say on the dock. To him first, like a rehearsal. He listened as if it were the real performance.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "mingyue_m4",
      ...STAGE[4],
      title: "A Duet Without Instruments",
      subtitle: "She has always wanted to play something that plays back.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*She sets her pipa on its stand and turns to you in the rooftop pavilion, the moon behind her, star-silk sliding loose from one shoulder.* “I've played for a thousand people. I've never had an instrument that plays back.” *She takes your hands and places them where her fingers would go on the strings: waist, ribs, the long line of her spine.* “Find the chords, darling. I'll tell you if you're in tune.” *Her voice drops into a low hum that you feel more than hear, and the hum becomes something else entirely as the silk falls away.* *By dawn she has a new composition and refuses to let anyone else hear it.*",
      innerThought: "Two grace notes. Then three. Then I lost count and stopped caring about music theory entirely.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "mingyue_m5",
      ...STAGE[5],
      title: "Songstress of the Inner Court",
      subtitle: "Raise Ming Yue to Imperial Concubine of the Inner Pavilion.",
      kind: "elevation",
      elevationRank: "Imperial Concubine",
      sceneText:
        "*She takes the phoenix ribbon on the rooftop where she first played for you, and instead of a vow she plays a song: your single deep note, at last with a melody built over it.* “It took me this long to find a tune that fits on top of you.” *She sets the pipa down and twines the ribbon round both your wrists.* “The Script wanted me swooning for a pretty boy with petals in his hair. I'd much rather be your songbird, darling. I choose my own cage, and I leave the door open.”",
      innerThought: "I've sung for kings and drunks and demons. This is the first audience I want to sing to forever.",
      deltas: { affection: 4, trust: 4, awe: 2 },
    },
  ],
  idleThoughts: [
    "Bai Ruoxi clanged straight through my afternoon practice again. I've written her a very passive-aggressive étude.",
    "Su Tang says Liu Qing has become the best information broker in the Jade Metropolis. Of course she has. She always did know which elder was lying.",
    "Chu Tianming's charm sounds like honey poured over a broken string. How do other women stand it?",
    "Wan'er hums when she schemes. Always in a minor key. I find it adorable. Don't tell her.",
    "Every lie in the hall below sounds like a flat note. The Azure Peak envoy was practically a dirge.",
    "Two grace notes now. I'm going for three.",
    "I wrote another song for her today. This one I might actually send.",
    "The deep note under him never changes. Whatever he really is, it's not afraid of anything.",
  ],
};

// =====================================================================================
// HUA QIAN — Blood-Lotus assassin hired to kill you; keeps coming back
// =====================================================================================
const HUAQIAN: CompanionStoryPack = {
  id: "huaqian",
  age: 28,
  ageText: "28",
  maturity: "prime",
  nature: "wicked",
  chapter: 3,
  title: "Moonshadow Blade",
  sectRole: "Velvet Assassin",
  bio: "The Blood-Lotus Pavilion's best assassin, contracted to kill you. She failed. She has been 'trying again' every few nights since, and getting closer each time, though not with a knife.",
  backstory:
    "Hua Qian has no family name; the Blood-Lotus Pavilion bought her at six and gave her a number instead. At fifteen she killed her own handler for cheating her on a fee, and the guild kept her because she had never failed a contract. Blood-Lotus contracts are sealed in the assassin's own blood with a slow poison: fulfil the contract by the third full moon, or the poison fulfils it for you. The seal does not read paper. It waits on the target's thread, and nothing else will quiet it. Her contract on the new master of Cloudpeak came with an unusually large fee, no patron's name, and a gold-threaded seal she has never seen before. Through your Fate Sight her thread is black with that poison, and wound through with a gold strand that leads up toward the Upper Realm. She came through your window on the first night of the lantern festival with a throat-petal blade, and found the lamp lit, two cups poured, and her target reading her contract. She has not stopped coming back.",
  personalityTags: ["Silent Killer", "Dry as a Blade", "Thaws in Secret"],
  favoriteThings: ["Rooftops under a full moon", "Oiled blades", "Plum-blossom ink"],
  petPeeves: ["Noisy bells", "Sloppy targets", "Empty threats"],
  spicyQuirk:
    "Drops silently from the rafters behind your chair, presses a cold blade or a warm hip against your shoulder, you never know which until it lands, and says 'attempt number' and a number.",
  likes: ["xiewuyou", "waner", "yingxue"],
  dislikes: ["luchen", "qingxue"],
  relations: [
    { id: "xiewuyou", kind: "friend", note: "Wary allies. He decodes her ciphers; she lets him live. Neither turns their back on the other." },
    { id: "waner", kind: "friend", note: "Wan'er thinks the assassin is the most romantic thing on the mountain. Hua Qian thinks Wan'er talks too much." },
    { id: "luchen", kind: "rival", note: "He keeps trying to 'redeem' her. She keeps leaving dead flies in his boots. It is, in its way, fondness." },
    { id: "shenlian", kind: "friend", note: "The only alchemist who can slow the Blood-Lotus poison. Hua Qian brings her rare herbs and says nothing." },
  ],
  voice:
    "Sparse. Whispers. Two to six words where possible. No exclamations, no questions she doesn't need. Counts her attempts (‘Attempt nine.’). Cold until thawed; once thawed, wicked, dry and shamelessly forward, still in very few words.",
  arrivalScene:
    "The festival lanterns are still strung across the Gorge when she comes back, through the window again, out of habit. Hua Qian sits on your sill with her knees drawn up and the petal blade sheathed, and looks at the second cup you left out as if it were a trap whose spring she cannot find. “Contract,” she says, and touches her wrist, where her blood went into the wax. “Still in here.” Her eyes go from the cup to you. “Target poured my tea. Came to see why.”",
  arrivalVariants: [
    {
      flag: "hua_qian_spared",
      text: "Three nights after the lantern festival she comes back by the door, like a guest, with her hands empty and in plain sight, which for Hua Qian is a kind of undressing. The contract you burned in your lamp is ash. The seal pressed into her blood is not, and she has been counting the days on her fingers. “Burned my paper,” she says. “Poured my tea. Asked for nothing.” She looks at the second cup, already poured again. “Came to find out why.”",
    },
    {
      flag: "hua_qian_bound",
      text: "She comes back at dawn with blood drying on her cuffs and the Blood-Lotus ledger under her arm. Hua Qian sets it on your desk, opens it to the page with your name, and turns it so you can read the brokers' marks beneath, every one of them struck through. “Sold me. Ordered me silenced after.” She wipes her knife on your blotter, one side, then the other. “Not any more.” Then she sits on your windowsill as if it had been hers for years, and waits for the tea.",
    },
    {
      flag: "hua_qian_turned",
      text: "She comes back from above the clouds four days later, the double fee already spent on new knives, wearing an expression you have not seen on her yet: amusement. Hua Qian drops a receipt on your desk, stamped with the Tribunal's own seal. “You're dead. Official.” She takes the cup you left out on the sill. “Clerk wept. At the reading.” She drinks. “Paid me twice to kill you. Didn't. Want to see what you pay for staying.”",
    },
  ],
  recruitSteps: [
    {
      title: "1. Attempt One and a Half",
      desc: "Whatever the lantern night made of her contract, the Blood-Lotus assassin is back on your windowsill. Show her the target is still not easy.",
      reqPower: 140,
      dialogueLine:
        "Not turning from the desk, sliding the second cup an inch toward the window: “You came back. The tea's still warm. Sit, or try again. I don't mind which.”",
      replyLine:
        "*Three breaths on the sill. She counts them; you can see her lips move.* “...Attempt one. And a half.” *She sits instead, and takes the cup.* “Contract's still open. Seal's still in me.” *She drinks.* “Still came back. Don't know why. Annoying.”",
      innerThought: "He read my contract before I'd finished climbing in. Either he is mad or he is the most dangerous man I have ever been paid to kill. Came back to count which.",
      variants: [
        {
          flag: "hua_qian_spared",
          desc: "Three nights after he burned her contract in his lamp, the Blood-Lotus assassin is back on your windowsill. Show her the target is still not easy.",
          replyLine:
            "*Three breaths on the sill. She counts them; you can see her lips move.* “...Attempt one. And a half.” *She sits instead, and takes the cup.* “Paper's ash. Your way. Not mine.” *She drinks.* “Still came back. Don't know why. Annoying.”",
          innerThought: "Burned my contract in his own lamp. Poured my tea. Either he is mad or he is the most dangerous man I have ever been paid to kill. Came back to count which.",
        },
        {
          flag: "hua_qian_bound",
          desc: "Her brokers are struck out of their own ledger, and the Blood-Lotus assassin is back on your windowsill. Show her the target is still not easy.",
          replyLine:
            "*Three breaths on the sill. She counts them; you can see her lips move.* “...Attempt one. And a half.” *She sits instead, and takes the cup.* “Brokers settled. My knife. Your list.” *She drinks.* “Still came back. Don't know why. Annoying.”",
          innerThought: "He read me the line under my own contract. The one that killed me after. Handed me the names and asked no share. Came back to count why.",
        },
        {
          flag: "hua_qian_turned",
          desc: "Officially you are dead, and your killer is back on your windowsill with the receipt. Show her the corpse is still not easy.",
          replyLine:
            "*Three breaths on the sill. She counts them; you can see her lips move.* “...Attempt one. And a half.” *She sits instead, and takes the cup.* “Already killed you. On paper. Doesn't count.” *She drinks.* “Still came back. Don't know why. Annoying.”",
          innerThought: "Paid double to have himself killed on paper. Laughed while he dictated it. Either he is mad or he is the most dangerous man I have ever been paid to kill. Came back to count which.",
        },
      ],
    },
    {
      title: "2. A Counter-Offer",
      desc: "Give the assassin a reason to stay that isn't a contract: a room under the eaves, wages, and leave to keep trying.",
      reqStones: 95,
      dialogueLine:
        "Setting a key beside the purse: “A room under the east eaves. Wages, not a fee. Try again whenever you like. I'd rather know where you are.”",
      replyLine:
        "*She weighs the purse. Weighs the key. Weighs you.* “Wages.” *She tastes the word like a new poison.* “Paid by the target. To sleep under his roof.” *One corner of her mouth moves before she can stop it.* “Deal. Attempt two. Soon.”",
      innerThought: "Seal's in the blood. Blood doesn't read paper. Two moons. Plenty of time to figure him out. Or not.",
      variants: [
        { flag: "hua_qian_spared", innerThought: "Paper's ash. Seal isn't. Blood doesn't read paper. Two moons. Plenty of time to figure him out. Or not." },
        { flag: "hua_qian_bound", innerThought: "Brokers struck out. Seal isn't. Blood doesn't read ledgers. Two moons. Plenty of time to figure him out. Or not." },
        { flag: "hua_qian_turned", innerThought: "Dead on paper. Breathing in the blood. Blood doesn't read reports. Two moons. Plenty of time to figure him out. Or not." },
      ],
    },
  ],
  bondQuest: {
    companionId: "huaqian",
    title: "Three Moons and a Gold-Threaded Seal",
    subtitle: "A blood contract, a hidden patron, and the night you died",
    steps: [
      {
        id: "huaqian_b1",
        title: "I. Oiled Wraps",
        chapterTheme: "arrival",
        storyPrompt:
          "Hua Qian's blade-wraps are wearing thin, and she will not buy from the Gorge markets where the guild watches. Hunt beast hides so she can wrap her hilts, and leave them on your windowsill. She'll find them.",
        completionReply:
          "*The hides vanish from the sill in the night. In their place: a plum blossom, and a note in perfect calligraphy.* “Attempt four. Postponed. Hands busy.” *The next morning every one of your sect's blades has also been oiled.*",
        innerThought: "Oiled his blades too. Habit. Not gratitude. ...Some gratitude.",
        reqAffection: 30,
        reqResources: { beast_hide: 10 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 6,
        xpBonus: { skill: "hunting", amount: 50 },
      },
      {
        id: "huaqian_b2",
        title: "II. The Second Moon",
        chapterTheme: "duty",
        storyPrompt:
          "You find Hua Qian on the roof, coughing blood into a black sleeve: the contract poison, waking with the second full moon. Whatever became of the paper on the lantern night, the seal was pressed in her blood, and blood keeps its own count. She tells you, in eleven words, what it is. Bring Blood Orchids, Cliff Spirit Ginseng and Qi Pills so the Alchemy Hall can slow it.",
        variants: [
          {
            flag: "hua_qian_spared",
            storyPrompt:
              "You find Hua Qian on the roof, coughing blood into a black sleeve: the contract poison, waking with the second full moon. The paper burned in your lamp on the lantern night; the seal was pressed in her blood, and blood keeps its own count. She tells you, in eleven words, what it is. Bring Blood Orchids, Cliff Spirit Ginseng and Qi Pills so the Alchemy Hall can slow it.",
          },
          {
            flag: "hua_qian_bound",
            storyPrompt:
              "You find Hua Qian on the roof, coughing blood into a black sleeve: the contract poison, waking with the second full moon. The brokers who sold her are struck out of their own ledger, but the seal was pressed in her blood, not their ink, and blood keeps its own count. She tells you, in eleven words, what it is. Bring Blood Orchids, Cliff Spirit Ginseng and Qi Pills so the Alchemy Hall can slow it.",
          },
          {
            flag: "hua_qian_turned",
            storyPrompt:
              "You find Hua Qian on the roof, coughing blood into a black sleeve: the contract poison, waking with the second full moon. The sky has your death report on file, in her hand; the seal was pressed in her blood, and blood keeps its own count, and it can hear your pulse from the roof. She tells you, in eleven words, what it is. Bring Blood Orchids, Cliff Spirit Ginseng and Qi Pills so the Alchemy Hall can slow it.",
          },
        ],
        completionReply:
          "*The Alchemy Hall's tonic steadies her breathing. Hua Qian sits on the alchemy bench, watching you over the rim of the cup.* “Could have let it take me. Problem solved.” *You tell her that's not the kind of problem you solve. She looks away.* “...Stupid target.”",
        innerThought: "Pavilion paid to keep me useful. He paid to keep me breathing. Counted the coins twice. Not the same coins. Want to learn the difference.",
        reqAffection: 45,
        reqTrust: 30,
        reqHerbs: { orchid: 1 },
        reqResources: { spirit_ginseng: 4 },
        reqPills: 2,
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 9,
        trustGain: 10,
        aweGain: 3,
        xpBonus: { skill: "alchemy", amount: 50 },
      },
      {
        id: "huaqian_b3",
        title: "III. Who Paid for Your Death",
        chapterTheme: "crisis",
        storyPrompt:
          "A night of cipher work in the Shadow Hall breaks the contract's gold-threaded seal: it belongs to the Upper Tribunal, the private mark of Cardinal Yin, Patriarch Cang's enforcer. That same night her guild master comes to finish both of you, the failed blade and the unkillable target. Supply Spirit Ink for the cipher work and match the guild master's power.",
        completionReply:
          "*The guild master falls on your courtyard stones with Hua Qian's petal blade in his throat. She wipes it clean, slowly.* “Cardinal Yin. Upper Realm. Paid to kill you before you were anyone.” *She looks up at you, and for the first time there is something hot under the ice.* “He knew what you'd become. I want to meet him. Very much.”",
        innerThought: "Someone in the sky wanted him dead early. Then the sky is my new target.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 340,
        reqResources: { spirit_ink: 8 },
        rewardInsight: 2,
        rewardStones: 230,
        affGain: 10,
        trustGain: 11,
        aweGain: 6,
        setFlag: "huaqian_patron_tribunal",
      },
      {
        id: "huaqian_b4",
        title: "IV. A Night Without a Villain",
        chapterTheme: "covenant",
        storyPrompt:
          "The third moon rises, and the seal in Hua Qian's blood still waits on one thing: the end of the thread it was sealed against. Whatever the sky was told on the lantern night, it has noticed that the villain of Cloudpeak is still breathing, and a Tribunal clerk is on his way down to check his file. But the contract never named you. Fate Sight reads the line under the blood: ‘the villain of Cloudpeak, as written’. It named a part. For one night you mean to step out of it. Forge a blade fine enough to cut a written line, burn Lotus Incense to keep the Script's eye heavy, and put the knife in her hand.",
        completionReply:
          "*At midnight she cuts the gold line that runs from your shoulder to the sky: one stroke, the way she was taught at nine. For one night the Script has no villain. The clerk stands in your courtyard, reads his file by lantern light, and writes ‘fulfilled’ with a shaking brush; the file wants a funeral bell, so Xie Wuyou has the hall bell rung once for the villain of Cloudpeak, the only bell she has ever wanted to hear, and the poison leaves her veins before the clerk reaches the gate. At dawn the line settles back across your shoulders, because Heaven has no one else to cast, and she climbs through your window and stands at the foot of your bed.* “Contract fulfilled. Villain's gone. Was. One night.” *She burns the last scrap of the contract over your candle.* “Guild's gone too. Burned the hall on the way back.” *Then, very softly:* “Off the books. Nobody owns me.” *She counts something on her fingers, and stops.* “...Choosing you anyway.”",
        innerThought: "No number. No contract. No guild. Cut Heaven's line off him with my own hand, and he held still for it. Better than any fee.",
        reqAffection: 75,
        reqTrust: 55,
        reqForgedCount: 2,
        reqIncense: 1,
        reqStones: 260,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_huaqian_complete",
        variants: [
          {
            flag: "hua_qian_spared",
            storyPrompt:
              "The third moon rises, and the seal in Hua Qian's blood still waits on one thing: the end of the thread it was sealed against. The sky was sent nothing on the lantern night but smoke from your lamp, and it has noticed that the villain of Cloudpeak is still breathing; a Tribunal clerk is on his way down to check his file. But the contract never named you. Fate Sight reads the line under the blood: ‘the villain of Cloudpeak, as written’. It named a part. For one night you mean to step out of it. Forge a blade fine enough to cut a written line, burn Lotus Incense to keep the Script's eye heavy, and put the knife in her hand.",
          },
          {
            flag: "hua_qian_bound",
            storyPrompt:
              "The third moon rises, and the seal in Hua Qian's blood still waits on one thing: the end of the thread it was sealed against. The sky has noticed its brokers going quiet one by one, and the villain of Cloudpeak still breathing; a Tribunal clerk is on his way down to check his file. But the contract never named you. Fate Sight reads the line under the blood: ‘the villain of Cloudpeak, as written’. It named a part. For one night you mean to step out of it. Forge a blade fine enough to cut a written line, burn Lotus Incense to keep the Script's eye heavy, and put the knife in her hand.",
          },
          {
            flag: "hua_qian_turned",
            storyPrompt:
              "The third moon rises, and the seal in Hua Qian's blood still waits on one thing: the end of the thread it was sealed against. The sky filed your death on the lantern night, in her hand, and has just noticed that the corpse is still breathing; a Tribunal clerk is on his way down to check his own file. But the contract never named you. Fate Sight reads the line under the blood: ‘the villain of Cloudpeak, as written’. It named a part. For one night you mean to step out of it. Forge a blade fine enough to cut a written line, burn Lotus Incense to keep the Script's eye heavy, and put the knife in her hand.",
          },
        ],
      },
    ],
  },
  milestones: [
    {
      id: "huaqian_m1",
      ...STAGE[1],
      title: "Attempts Eleven Through Fourteen",
      subtitle: "Her assassination attempts are getting... creative.",
      kind: "fun",
      sceneText:
        "*Attempt eleven: a dart in your bedpost. Attempt twelve: a snake in your boot, which turns out to be very friendly. Attempt thirteen: your tea is poisoned. With sugar. Three spoons.* *Attempt fourteen: she simply sits on your desk and stares at you until you look up.* “Out of ideas.” *She steals a sweet bun.* “You're hard to kill. Annoying. Keep it up.”",
      innerThought: "Thirteen was a joke. He laughed. I made a man laugh on purpose. Never done that.",
      deltas: { affection: 2, trust: 2, awe: 2 },
    },
    {
      id: "huaqian_m2",
      ...STAGE[2],
      title: "Where to Cut",
      subtitle: "A blade at your throat on the rooftop. Then not a blade.",
      kind: "kiss",
      sceneText:
        "*She drops beside you on the moonlit roof and lays her petal blade along your throat, cold and very precise.* “Here. One cut. Taught that at nine.” *She moves the blade aside. Replaces it with her lips, in exactly the same place, warm against your pulse.* “...Here. Different cut.” *Then she finds your mouth, slow, dry, devastatingly deliberate, and pulls away a hair's breadth.* “Attempt twenty. Closer.”",
      innerThought: "His pulse didn't change under the blade. It changed under my mouth. Interesting. Very interesting.",
      deltas: { affection: 3, trust: 2, awe: 1 },
    },
    {
      id: "huaqian_m3",
      ...STAGE[3],
      title: "Where the Blossoms Come From",
      subtitle: "Every attempt leaves a plum blossom. She finally shows you the tree.",
      kind: "fun",
      sceneText:
        "*She wakes you before dawn with two fingers on your collar, not a blade.* “Come.” *She leads you up the back of the ridge by a goat-path you did not know Cloudpeak had, to a ledge where a young plum tree grows out of bare rock, its roots wedged in a crack and its trunk tied up against the wind with old blade-wrap.* “First week. Before attempt three.” *She touches a branch.* “Every blossom. From here.” *You have walked every path on this mountain and you have never seen this tree.* “Nobody plants things on cliffs.” *A pause.* “Planted one anyway. Wanted something that stayed.” *She does not look at you. She does not let go of your sleeve, either.*",
      innerThought: "Showed him the tree. Only thing I ever planted. He didn't ask what it means. Good. He knows.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "huaqian_m4",
      ...STAGE[4],
      title: "Twenty-Three Knives",
      subtitle: "She disarms herself, one blade at a time.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*She drops from your rafters at midnight and stands at the foot of your bed.* “Never undressed for anyone. Too many knives.” *She starts unbuckling them, one by one, setting each on your table with a soft click, counting under her breath. Wrist. Thigh. Small of the back. Hair-pin. Boot. The slit silk loosens as each sheath comes away.* “Twenty-two.” *She keeps the last one in her hand, kneels over you on the bed, and slides it under your pillow.* “Twenty-three. Yours. In case I bore you.” *Then her mouth is on yours and she is not counting any more.* *At dawn she is gone. On your pillow, a plum blossom. Under it, the twenty-third knife, engraved with your name.*",
      innerThought: "Disarmed. Completely. First time in my life. Didn't feel weak. Felt like flying.",
      deltas: { affection: 4, trust: 3 },
    },
    {
      id: "huaqian_m5",
      ...STAGE[5],
      title: "The Blade That Chose Its Hand",
      subtitle: "Swear Hua Qian in as your Sworn Blade.",
      kind: "elevation",
      elevationRank: "Corrupted Devotee",
      sceneText:
        "*She kneels before your seat in the Shadow Hall, the petal blade laid flat across her palms, the way a sword is offered to a liege.* “Was paid to kill you. Now I kill for you.” *She lifts her eyes, and there is nothing cold in them at all.* “Anyone. Anywhere. Even the sky.” *She rises and leans close enough to whisper.* “And at night I stop counting knives.”",
      innerThought: "Counted what's left. No guild. No contract. No number. One hand on the blade. Chose it.",
      deltas: { affection: 4, trust: 4, awe: 4, corruption: 5, demon: 3 },
    },
  ],
  idleThoughts: [
    "Attempt thirty-one. He was asleep. Watched him for an hour. Didn't count it.",
    "Lu Chen left a book on 'redemption' outside my door. Used it to press plum blossoms.",
    "Xie Wuyou smiled at me. Smiled back. He flinched. Good.",
    "Alchemy Hall tonic tastes like punishment. Drinking it anyway.",
    "Wan'er asked if I've kissed him. Left a dead fly in her wine.",
    "Cardinal Yin. Upper Realm. Gold thread. Patience.",
    "Twenty-three knives. Twenty-two now. One's under his pillow.",
    "The roof's colder without him. Noted.",
  ],
};

// =====================================================================================
// XIE WUYOU — disgraced scholar-minister who found the Script's pattern in court archives
// =====================================================================================
const XIEWUYOU: CompanionStoryPack = {
  id: "xiewuyou",
  age: 38,
  ageText: "38",
  maturity: "prime",
  nature: "wicked",
  chapter: 3,
  title: "Obsidian Fan Strategist",
  sectRole: "Shadow Advisor",
  bio: "A disgraced Grand Secretary who once proved, from court archives, that Heaven rigs every generation for a lucky few. Everyone called him mad. You are the first person who agreed, and he has never forgiven anyone else.",
  backstory:
    "Xie Wuyou was the youngest Grand Secretary the old Imperial Court ever had, a brilliant archivist who noticed a pattern no one else would: every generation one fortunate youth rises impossibly, and every minister who opposes him dies in an accident. He compiled the proof in a document he called the Ledger of Fortunate Men. The night he presented it, his house burned with his wife and son inside: a lightning strike, the coroner said, on a cloudless night. The court declared him mad. Years before, as an eighteen-year-old clerk of that archive, he had quietly altered one order, changing a disgraced guard captain's execution to exile, because that guard's case was the first entry in his Ledger. On the night he fled he burned the entire archive so Heaven's favourites would have no record to be proud of. For twelve years he has schemed in the Crimson Gorge for anyone who paid, despising them all. Then a reborn Sovereign looked at his fan, his ledger and his ruin, and said 'you were right'. He has been yours since that sentence, in the way a blade is a hand's.",
  personalityTags: ["Smiling Schemer", "Vindicated Madman", "Unnervingly Devoted"],
  favoriteThings: ["Weiqi games that end in a trap", "Bitter oolong", "Being proven right"],
  petPeeves: ["Short-sighted brawlers", "Heroes who call luck virtue", "Clumsy spies"],
  spicyQuirk: "Snaps his obsidian fan shut at the exact moment a scheme completes, wherever he is, so that across the sect people have learned to fear the sound.",
  likes: ["waner", "qingcheng", "huaqian"],
  dislikes: ["hanfeng", "luchen", "qingxue"],
  relations: [
    { id: "waner", kind: "sworn", note: "His co-conspirator. He builds the trap; she makes it beautiful. They argue about act three constantly." },
    { id: "hanfeng", kind: "rival", note: "Signed the old guard's exile order to save his life. Han Feng has hated him for it for twenty years without knowing." },
    { id: "qingcheng", kind: "friend", note: "Her Upper Court ledgers and his burned archives are two halves of the same proof." },
    { id: "huaqian", kind: "friend", note: "Wary allies. He decodes her ciphers; she lets him live. He finds her delightful." },
  ],
  voice:
    "Elegant, quiet, courtly; weiqi metaphors and invented classical quotations (‘The Annals of Ash say...’). Calls the player 'my lord' with absolute and slightly frightening sincerity. Smiles at the worst moments. A habit, not a quirk: he never sits with his back to a door, except, eventually, in the player's presence.",
  arrivalScene:
    "When you open your eyes after laying your Foundation, a thin scholar in faded ministerial black is sitting on your steps with a closed fan across his knees, playing both sides of a weiqi board against himself. “Forgive the intrusion, Sect Master. I have followed your name across two provinces.” He places a stone. “You rebuilt a sect the Script ruined, sheltered the girl it marked for death, and smiled at Azure Peak while they thanked you for it. Every hero they send you loses.” He looks up, and his eyes are very bright. “I have waited twelve years for someone else to see the board. I would like to serve whoever keeps winning.”",
  recruitSteps: [
    {
      title: "1. The Board on Your Steps",
      desc: "Xie Wuyou has carried his weiqi board across two provinces to propose an alliance over a game.",
      dialogueLine:
        "Sitting opposite him and placing a single stone: “You were right, Secretary Xie. About all of it. The Ledger, the accidents, the fire.”",
      replyLine:
        "*His hand stops above the board, the stone pinched between two fingers, and stays there.* “...Twelve years I have said those words to walls.” *He sets down his stone with great care, and resigns the game.* “My lord. Whatever you require. Forever.”",
      innerThought: "Not mad. Never mad. And the man who knows it sits across from me with something older than the Annals in his eyes. I will burn the world for him if he asks. I will burn it if he doesn't.",
    },
    {
      title: "2. A Study of His Own",
      desc: "Grant Xie Wuyou a stipend, a study and a key to the Shadow Hall's archives.",
      reqStones: 90,
      dialogueLine:
        "Handing him a key: “The Shadow Hall's archives. Rebuild your Ledger. And no fires without asking me.”",
      replyLine:
        "*He bows exactly as deep as a Grand Secretary bows to an Emperor, and not a hair less.* “No fires without asking. How restrained of you, my lord.” *The fan opens with a whisper.* “I will ask very politely.”",
      innerThought: "He gave me a key and a rule. One rule. That is how you know a true master: he knows which leash matters.",
    },
  ],
  bondQuest: {
    companionId: "xiewuyou",
    title: "The Ledger of Fortunate Men",
    subtitle: "A burned archive, a guard he saved, and an oath written in ink",
    steps: [
      {
        id: "xiewuyou_b1",
        title: "I. Cipher Ink and Hidden Sleeves",
        chapterTheme: "arrival",
        storyPrompt:
          "Xie Wuyou needs special ink that fades in daylight and returns under moonlight, and sleeves lined for carrying it. Supply Spirit Ink and Stones, and he will begin rebuilding the Ledger of Fortunate Men from memory.",
        completionReply:
          "*Three nights later he lays the oldest page before you, blank by day and silver under the moon: a fortunate young man of two centuries ago, and the minister who fell from his horse the week after.* “I began at the beginning, my lord. The newest pages I could write in my sleep.” *He watches you read, and stops breathing when your finger pauses on a date.* “...That one is wrong. Isn't it.”",
        innerThought: "My lord read every page and corrected two dates. From memory. He was there. Heaven help me, he was there for some of them.",
        reqAffection: 30,
        reqResources: { spirit_ink: 8 },
        reqStones: 90,
        rewardInsight: 1,
        rewardStones: 110,
        affGain: 8,
        trustGain: 6,
        aweGain: 4,
        xpBonus: { skill: "scribing", amount: 60 },
      },
      {
        id: "xiewuyou_b2",
        title: "II. Counter-Seals for Every Gate",
        chapterTheme: "duty",
        storyPrompt:
          "Xie Wuyou proposes to seal Cloudpeak's correspondence with runic counter-seals, so that any letter opened by Azure Peak, the Alliance or 'Heaven's accidents' will rewrite itself into nonsense. Supply Runic Sand and Stones.",
        completionReply:
          "*An intercepted Azure Peak report arrives on your desk, its secret contents transformed into a recipe for pickled radish.* “They opened it, my lord. The Grand Elder now knows a great deal about radishes.” *The fan snaps shut.* “This is the most fun I have had since before the fire.”",
        innerThought: "My lord laughed. A quiet laugh, but real. I would build a thousand radish ciphers for that sound.",
        reqAffection: 45,
        reqTrust: 30,
        reqResources: { runic_sand: 12 },
        reqStones: 140,
        rewardInsight: 1,
        rewardStones: 160,
        affGain: 9,
        trustGain: 9,
        aweGain: 4,
      },
      {
        id: "xiewuyou_b3",
        title: "III. The Exile Order",
        chapterTheme: "crisis",
        storyPrompt:
          "Han Feng storms into the Shadow Hall with an old exile order bearing Xie Wuyou's seal, and 'execution' crossed out beneath it. The schemer does not reach for his fan. Imperial censors are also at the gate with a twelve-year-old warrant for the 'madman who burned the archive'. Prepare a Spirit Array Scroll for the censors, and stand between the old guard and the man who saved his neck.",
        completionReply:
          "*The censors leave with a forged death certificate. Han Feng stays, staring at Xie Wuyou.* “Why?” *The schemer answers without a smile, for once.* “Because your case was in my Ledger, Captain. You were one of the few who struck a fortunate man and lived. I wanted one to live.” *Han Feng hands him the gourd. After a long moment, Xie Wuyou drinks.*",
        innerThought: "Twenty years I told no one. My lord made it safe to tell. That is a power the Emperor never had.",
        reqAffection: 60,
        reqTrust: 42,
        reqScrolls: { spiritArrayScroll: 1 },
        reqStones: 180,
        rewardInsight: 2,
        rewardStones: 230,
        affGain: 10,
        trustGain: 11,
        aweGain: 5,
        setFlag: "xiewuyou_faced_hanfeng",
      },
      {
        id: "xiewuyou_b4",
        title: "IV. Struck From the Registry",
        chapterTheme: "covenant",
        storyPrompt:
          "Xie Wuyou asks for a final rite: to strike his name from the Imperial registry in his own hand and write it into Cloudpeak's. He wants the Ledger completed too, with a new column: the fortunes you will harvest, release or redirect. Supply ink, sand and Stones for the binding.",
        completionReply:
          "*He writes his name into Cloudpeak's registry, then turns the Ledger to the new column and inks its heading again, larger, in his finest hand.* “Two hundred years they fed on households like Lan's and Ming's, my lord. Now we keep the accounts.” *He kneels, fan laid flat before you.* “Point at any board in the Nine Provinces. I will make it yours.”",
        innerThought: "A madman serves no one. A man who was right serves the only one who saw it. Until the end of every board.",
        reqAffection: 75,
        reqTrust: 55,
        reqResources: { spirit_ink: 10, runic_sand: 8 },
        reqStones: 300,
        rewardInsight: 3,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        aweGain: 6,
        setFlag: "bond_xiewuyou_complete",
      },
    ],
  },
  milestones: [
    {
      id: "xiewuyou_m1",
      ...STAGE[1],
      title: "The First Loss in Twenty Years",
      subtitle: "A game of weiqi. He is beaten. He is overjoyed.",
      kind: "fun",
      sceneText:
        "*Your stones close around his last group in the hundred-and-ninth move. Xie Wuyou stares at the board for a full minute.* “I have not lost a game since I was eighteen.” *Then he begins to laugh, delighted, helpless, wiping his eyes with his sleeve.* “Again, my lord. At once. I must know how you saw the ladder from the fortieth move.” *You play until dawn. He loses every game and grows happier each time.*",
      innerThought: "Every loss is a lesson from someone who has seen ten thousand boards. I would pay in years for each one.",
      deltas: { affection: 2, trust: 2, awe: 3 },
    },
    {
      id: "xiewuyou_m2",
      ...STAGE[2],
      title: "A Test You Already Passed",
      subtitle: "He stages a fake coup to test you. You were three moves ahead.",
      kind: "fun",
      sceneText:
        "*Xie Wuyou arranges a 'mutiny' of outer disciples, a forged letter and a poisoned cup, all to see how you respond. You respond by sending him a note before it begins: ‘The cup is in the second cabinet. The letter has the wrong seal year. Lu Chen will refuse to mutiny and you will have to pay him in dumplings.’* *He reads the note three times, then sits on the floor of his study and laughs until Wan'er comes in to see whether he has died.*",
      innerThought: "He saw my whole scheme. And let me finish it, so I could enjoy watching it fail. What a generous god.",
      deltas: { affection: 3, trust: 2, awe: 3 },
    },
    {
      id: "xiewuyou_m3",
      ...STAGE[3],
      title: "Lightning on a Cloudless Night",
      subtitle: "He tells you about the fire.",
      kind: "fun",
      sceneText:
        "*No fan tonight. He tells you about his wife, who corrected his calligraphy, and his son, who was five and wanted to be a general. About the lightning on a cloudless night, the coroner's report, the court's polite condolences.* “They called it fate, my lord. I called it murder. Only one of us was laughed out of the capital.” *His hands are perfectly still.* “You will tell me, someday, who holds the pen.” *It is not a question. You tell him: someday soon.*",
      innerThought: "I do not need revenge to be quick. I need it to be correct. My lord understands the difference.",
      deltas: { affection: 3, trust: 4, awe: 1 },
    },
    {
      id: "xiewuyou_m4",
      ...STAGE[4],
      title: "An Oath Written in Ink and Blood",
      subtitle: "A scholar's blood oath, signed on a weiqi board.",
      kind: "intimate",
      sceneText:
        "*He mixes a drop of his blood and a drop of yours into his finest ink and writes the oath on the back of the weiqi board you first played on.* “The Annals of Ash say: a brother is the man who sees the same board.” *He signs it, then passes you the brush.* “I have sworn to emperors, my lord. They all made me kneel. You are the first who sat opposite me.” *When you sign, he looks at the characters for a very long time and says nothing at all.*",
      innerThought: "Signed in blood on a game board. My wife would have called it melodramatic. She would have approved.",
      deltas: { affection: 4, trust: 4, awe: 2 },
    },
    {
      id: "xiewuyou_m5",
      ...STAGE[5],
      title: "Brother in Ink",
      subtitle: "Proclaim Xie Wuyou your Sworn Brother.",
      kind: "elevation",
      elevationRank: "Sworn Brother",
      sceneText:
        "*He accepts the title before the whole sect without a smile, which frightens the disciples far more than his smiles ever did.* “Sworn Brother. Not minister. Not advisor. Brother.” *Then the fan opens, and the old smile is back, wider and sharper than ever.* “Do tell Heaven, my lord. I would so enjoy watching it understand what it has made.”",
      innerThought: "They called me mad for seeing the pattern. Now I sit beside the one who will break it.",
      deltas: { affection: 4, trust: 4, awe: 4, demon: 3 },
    },
  ],
  idleThoughts: [
    "Lu Chen checks his food after I smile at him. Wise boy. Unnecessary, but wise.",
    "Wan'er says my third act is dull. She's right, which is intolerable.",
    "Han Feng drank from the same gourd as me. Twenty years of hatred, settled in one sip. Remarkable man.",
    "The Ledger has a new entry today. Lin Feng. I've left plenty of room below him.",
    "Gu Qingcheng's ciphers are the second-best in the Nine Provinces. I have told her so. She was not grateful.",
    "Hua Qian smiled at me. I did not sleep for two nights.",
    "My lord corrected a date from two hundred years ago. From memory. I have stopped asking.",
    "Heaven keeps accounts. So do I. Mine are more accurate.",
  ],
};

// =====================================================================================
// DEMONESS CHI LIAN — hot-spring demoness of the Crimson Gorge (domain sovereign)
// =====================================================================================
const CHILIAN: CompanionStoryPack = {
  id: "chilian",
  age: 300,
  ageText: "Looks 25 · 300 years",
  maturity: "mature",
  nature: "wicked",
  chapter: 3,
  title: "Crimson Lotus Sovereign",
  sectRole: "Domain Demoness",
  bio: "The demoness who rules the Crimson Gorge from a throne of hot-spring steam. The Script says a charming wanderer is fated to tame her. She would much rather do the taming herself, and she has her eye on you.",
  backstory:
    "Chi Lian is the granddaughter of Matriarch Chi Yue, the rebel who tore the sky open thirty thousand years ago and vanished into the Crimson Eclipse Abyss, leaving behind a bloodline Heaven has feared ever since. Her mother died chasing the old woman's legend; Chi Lian decided at fifteen she would chase nothing, and instead made everything come to her. For nearly three hundred years she has ruled the Gorge's hot springs, keeping six rival sects too charmed, too indebted or too frightened to invade. Sometimes, in the steam above the deepest spring, she hears a voice she will not name. The Script has written Chu Tianming, the flower-reaper's heir, to win her heart in that spring and put the dangerous Chi blood on a leash. Chi Lian has never been leashed in her life. When she first sees a quiet young sovereign walk into her steam unafraid, she decides the game will be far more interesting if she picks her own opponent.",
  personalityTags: ["Imperious Siren", "Three Centuries of Games", "Proudly Untameable"],
  favoriteThings: ["Velvet lotus incense", "Crimson wine warmed in the spring", "An opponent who doesn't look away"],
  petPeeves: ["Cowardly mutineers", "Cold beds", "Being called 'fated' to anything"],
  spicyQuirk:
    "Lounges in the steam with one bare leg over the rim of the spring, beckons you with a single crooked finger, and then makes you wait a very long time before she says what for.",
  likes: ["waner", "mingyue", "huaqian"],
  dislikes: ["yunxi", "qingxue"],
  relations: [
    { id: "chiyue", kind: "kin", note: "Her estranged grandmother, the rebel who tore the sky. Chi Lian sometimes hears her voice in the steam and refuses to answer." },
    { id: "mingyue", kind: "friend", note: "Her 'nightingale', who sang at the springs for six years. Chi Lian pays her in pearls and will gut anyone who touches her." },
    { id: "yunxi", kind: "rival", note: "Neighbouring sovereigns, steam against mist. A century of exquisitely polite insults." },
    { id: "waner", kind: "friend", note: "Recognises a fellow wicked woman with taste. They drink together and judge men." },
  ],
  voice:
    "Languid, amused, imperious. Calls younger men 'boy', including the player, which he finds very funny given his true age. Steam and heat imagery. Romance is a power game for her: every exchange is a contest of who looks away, who kneels, who asks first. Three centuries of boredom under it, and a granddaughter's old hurt under that.",
  arrivalScene:
    "Crimson steam parts like a curtain. On a throne carved from red lotus-stone in the heart of the hot spring, a woman lounges with a wine cup and a smile that has outlived empires. “So you're the one Azure Mist won't stop talking about.” Chi Lian looks you over slowly, from boots to eyes. “The Script sent me a pretty boy with peach blossoms in his hair, you know. I sent him home crying.” She tilts the cup toward you. “Let's see if you last longer, boy.”",
  bondQuest: {
    companionId: "chilian",
    title: "The Leash the Script Wrote",
    subtitle: "A flower-reaper's destiny, a grandmother in the steam, and a demoness who chooses",
    steps: [
      {
        id: "chilian_b1",
        title: "I. A Spring Worthy of Her",
        chapterTheme: "arrival",
        storyPrompt:
          "Chi Lian has deigned to keep a second residence at Cloudpeak for her visits, and informs you that she does not bathe in 'puddles'. Supply Spirit Crystal to heat a new spring behind the Inner Pavilion, and a great many Stones to line it in red lotus-stone.",
        completionReply:
          "*She tests the water with one toe, then sinks in to her shoulders with a long, indecent sigh.* “Acceptable.” *She crooks one finger at you from the steam.* “Don't stand there like a servant, boy. A queen's spring is wasted on one queen.”",
        innerThought: "He didn't jump in when I called. He sat on the rim and made me wait. Oh, he's going to be such fun.",
        reqAffection: 30,
        reqResources: { spirit_crystal: 6 },
        reqStones: 200,
        rewardInsight: 1,
        rewardStones: 110,
        affGain: 8,
        trustGain: 6,
        aweGain: 4,
      },
      {
        id: "chilian_b2",
        title: "II. The Flower-Reaper Returns",
        chapterTheme: "duty",
        storyPrompt:
          "The Script hasn't let go of its page. Whatever you did with his luck, Heaven lends Chu Tianming one more season of peach-blossom charm, and he comes back to the Gorge with a new plan: the Script's page where he wins the demoness's heart in her own hot spring. Chi Lian invites him. She also invites you. Supply Blood Orchids and Lotus Incense, and enjoy the show.",
        completionReply:
          "*Chu Tianming arrives with petals in his hair and finds the Sovereign of Cloudpeak already in the spring, Chi Lian's head on his shoulder. She makes the fated hero pour wine for you both for an hour while his peach blossoms wilt in the steam.* “Fated to tame me, darling?” *she purrs as he flees.* “You couldn't tame a kettle.” *She turns to you, eyes gleaming.* “That was the best evening I've had in a century.”",
        innerThought: "Heaven wrote me a leash with a pretty face. I fed it wine and sent it home. Now let's see what I do with the man who didn't need to try.",
        reqAffection: 45,
        reqTrust: 30,
        reqHerbs: { orchid: 2 },
        reqIncense: 1,
        rewardInsight: 1,
        rewardStones: 170,
        affGain: 10,
        trustGain: 8,
        aweGain: 5,
        setFlag: "chilian_humiliated_chu",
      },
      {
        id: "chilian_b3",
        title: "III. The Voice in the Steam",
        chapterTheme: "crisis",
        storyPrompt:
          "The deepest spring in the Gorge cracks open, and a voice rises from the steam: her grandmother's, or something wearing it, offering Chi Lian the sky-tearing art if she renounces you and comes to the Eclipse alone. At the same moment Tribunal enforcers arrive to seal the crack, and the Chi heir with it. Prove your power, ward the spring with a Heaven-Stabilising Ward, and let her answer.",
        completionReply:
          "*The enforcers lie broken on the lotus-stones. Chi Lian stands over the crack, steam curling around her ankles, and answers the voice at last.* “Three hundred years you've whispered in my steam and never once said my name, Grandmother, and now you want me alone? No. When I come to the Eclipse, I come with him, and you will receive us both.” *The crack hisses shut. Her hands are shaking. She hides them in your sleeves.*",
        innerThought: "Everyone in my line leaves. I am going to be the first who stays, and makes the sky come to me.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 380,
        reqScrolls: { breakTalisman: 1 },
        rewardInsight: 2,
        rewardStones: 240,
        affGain: 10,
        trustGain: 11,
        aweGain: 6,
        setFlag: "chilian_answered_chiyue",
      },
      {
        id: "chilian_b4",
        title: "IV. The Crimson Lotus Seal",
        chapterTheme: "covenant",
        storyPrompt:
          "Chi Lian offers you the crimson lotus seal of her bloodline: a flame that can never be put out by anyone but her. It needs Blood Orchids, Beast Cores and a great many Stones to ignite. In return she asks for one thing: that when you go to the Eclipse, she walks in beside you and not behind.",
        completionReply:
          "*The flame blooms in her palm and she presses it, burning but painless, into yours.* “There. Now Heaven can see whose you are.” *A slow, wicked smile.* “And whose I am, I suppose. Mark it, boy. I chose this. That makes me the winner.”",
        innerThought: "Every game of my life, and this is the first I'm glad to call a draw.",
        reqAffection: 75,
        reqTrust: 55,
        reqHerbs: { orchid: 3 },
        reqResources: { beast_core: 10 },
        reqStones: 320,
        rewardInsight: 3,
        rewardStones: 320,
        affGain: 12,
        trustGain: 10,
        aweGain: 5,
        setFlag: "bond_chilian_complete",
      },
    ],
  },
  milestones: [
    {
      id: "chilian_m1",
      ...STAGE[1],
      title: "Whoever Looks Away Pours",
      subtitle: "Her favourite game. She has not lost it since she was fifteen.",
      kind: "fun",
      sceneText:
        "*She has wanted to finish the game you poured your way out of on the night you first walked into her steam, and tonight she has one set: the spring cleared, the wine warming on the rim, two of her guards to judge.* “Whoever looks away first pours. No excuses. No interruptions.” *You hold her gaze. An hour passes. The wine goes cold. The judges change shifts twice. A bird lands on her head.* *She breaks first, laughing so hard she slides under the water, and comes up spluttering, hair everywhere.* “Pour it yourself, you monster! ...No, wait. I'll pour. Winner drinks from my cup.”",
      innerThought: "He outwaited me. Me. What is he, a mountain? I want to find out how long he can last at other things.",
      deltas: { affection: 2, trust: 2, awe: 3 },
    },
    {
      id: "chilian_m2",
      ...STAGE[2],
      title: "Kneel, Boy",
      subtitle: "She gives the order. You don't obey. She likes that better.",
      kind: "kiss",
      sceneText:
        "*From her throne in the steam she points to the stone at her feet.* “Kneel, boy.” *You don't. You simply look at her, calm and amused, until the steam itself seems to hold its breath.* *Then she rises, wades across the spring, takes your face in both wet hands and kisses you like she's declaring war: deep, slow, her nails grazing your jaw.* *When she pulls back, she is the one breathing hard.* “...I came to you. Don't you dare gloat.” *She bites your lower lip, very gently.* “Next time I'll make you kneel.”",
      innerThought: "I waded across my own spring to a man who wouldn't come to me. I've finally lost a game I wanted to lose.",
      deltas: { affection: 3, trust: 2, awe: 2 },
    },
    {
      id: "chilian_m3",
      ...STAGE[3],
      title: "Everyone in My Line Leaves",
      subtitle: "Steam, cold wine, and the grandmother who tore the sky.",
      kind: "fun",
      sceneText:
        "*Late, with the spring gone quiet, she tells you about her mother: brilliant, restless, gone into the Eclipse after Chi Yue and never back.* “Grandmother tore the sky and walked away. Mother chased her. Every Chi woman leaves.” *She traces the rim of her cup.* “So I made a throne and stayed on it for three hundred years so nobody could see me want to.” *You tell her she doesn't have to choose between leaving and being left. She sinks until the water reaches her lips and blows a slow line of bubbles across the spring, which is what she does instead of crying.* “...Don't be wise at me, boy. It's unattractive.” *She does not let go of your hand.*",
      innerThought: "I told him the one story I never tell. In my own spring. Sober. Something has gone very wrong with me. I hope it stays wrong.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "chilian_m4",
      ...STAGE[4],
      title: "Crimson Silk, Rising Steam",
      subtitle: "Tonight she leads. Mostly.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*She draws you into the deepest spring, where the steam is so thick the lanterns turn to red smudges. The red ribbon from her oath, which she has worn in her hair ever since, slides loose and loops around your wrist.* “Tonight, I lead.” *She ties the knot, slow, with her teeth, then guides your bound hand to the tie of her robe.* “Pull. ...There. Now look at me, boy. Don't you dare look away.” *You don't. Halfway through the night the ribbon somehow ends up around her wrist instead, and she laughs, delighted and breathless, as the steam swallows the last of the light.* *At dawn she is draped across you on the warm stones, smug as a cat.* “A draw. I'll allow it.”",
      innerThought: "Every man before him wanted to tame me or kneel to me. He wanted to play. I'm keeping him.",
      deltas: { affection: 4, trust: 3, awe: 1 },
    },
    {
      id: "chilian_m5",
      ...STAGE[5],
      title: "Concubine of a Demoness's Choosing",
      subtitle: "Raise Demoness Chi Lian to Imperial Concubine of the Inner Pavilion.",
      kind: "elevation",
      elevationRank: "Imperial Concubine",
      sceneText:
        "*She arrives at the Inner Pavilion with six rival sect masters carrying her train, and accepts the phoenix ribbon as if accepting tribute.* “Concubine.” *She rolls the word around like wine.* “I've had sects kneel to me, boy. Very well. But know this: the Inner Pavilion is mine now, the springs are mine, and on the nights you are mine, I set the rules.” *She leans in to whisper.* “And on the nights I'm yours, you'd better make me forget there were ever any rules at all.”",
      innerThought: "Heaven wanted me on a leash. I tied a ribbon around a sovereign's wrist instead. Grandmother would laugh. I hope she does.",
      deltas: { affection: 4, trust: 4, awe: 3, demon: 3 },
    },
  ],
  idleThoughts: [
    "Yun Xi's mist touched my steam at the border again. I've sent her a strongly worded cloud.",
    "Chu Tianming wrote me a poem. I used it to light the incense.",
    "The boy calls me 'my lady' in public and something much ruder in private. I approve of both.",
    "Ming Yue sang in my spring for six years. Anyone who makes her cry will be boiled. Slowly.",
    "Grandmother's voice was quiet in the steam last night. Waiting, I think.",
    "Queen of the Gorge and losing staring contests. Humiliating. Delicious.",
    "Wan'er and I have ranked every man in the Nine Provinces. There is a gap between first and second the size of the Gorge.",
    "Every Chi woman leaves. I've decided to be a terrible Chi woman.",
  ],
};

// =====================================================================================
// GU QINGCHENG — concubine-designate turned spymaster, walked out with the Tribunal's ledgers
// =====================================================================================
const QINGCHENG: CompanionStoryPack = {
  id: "qingcheng",
  age: 34,
  ageText: "34",
  maturity: "prime",
  nature: "grey",
  chapter: 4,
  title: "Phoenix Ledger Spymaster",
  sectRole: "Diplomat & Spymaster",
  bio: "A former imperial concubine-designate who walked out of the Upper Court with its cipher ledgers in her sleeves. She runs the Phoenix Pavilion in the Jade Metropolis, sells secrets by the ounce, and treats romance as a negotiation she intends to win.",
  backstory:
    "Gu Qingcheng was Empress Hua Qing's favourite lady-in-waiting at fourteen and her political gift at sixteen: presented to Patriarch Cang of the Upper Tribunal as a concubine-designate to buy the Empress a decade of peace. The Patriarch had no interest in her beyond her handwriting, and for nine years she copied his cipher ledgers by lamplight: records of what the Tribunal paid and was paid for its services to Heaven, in lifespans. At twenty-five she walked out of the Citadel with half of them sewn into her phoenix sleeves, and has lived in the Jade Metropolis ever since, running an intelligence house so good that both the Empress and the Patriarch would rather buy from her than kill her. She has never forgiven Hua Qing for giving her away. She has never let anyone own her since. In the oldest ledger, copied forward through ten thousand years of Tribunal clerks, there is a single entry she has never understood: 'Cloudpeak: Corrected'.",
  personalityTags: ["Regal Negotiator", "Velvet Dominance", "Keeps the Receipts"],
  favoriteThings: ["Blackmail ledgers bound in red silk", "Vintage amber wine", "A counter-offer she didn't see coming"],
  petPeeves: ["Sloppy lies", "Men who think she's for sale", "Cheap perfume"],
  spicyQuirk:
    "Pours amber wine over her own fingertips and holds her hand out across the table, waiting to see if you dare catch the drop on your tongue without breaking eye contact. You always do. She always pours again.",
  likes: ["waner", "xiewuyou", "sutang"],
  dislikes: ["huaqing", "qingxue"],
  relations: [
    { id: "huaqing", kind: "enemy", note: "The Empress gave her away at sixteen like a jade ornament. Qingcheng has a ledger page for her, and it is very long." },
    { id: "waner", kind: "friend", note: "Her younger sister in villainy. They share wine, ledgers and very bad opinions of men." },
    { id: "xiewuyou", kind: "friend", note: "Her Upper Court ledgers and his burned archives are two halves of one proof. They bicker over ciphers like old married scholars." },
    { id: "sutang", kind: "disciple", note: "Recognised the maid's talent instantly and is teaching her to price a secret properly." },
  ],
  voice:
    "Measured, courtly, every sentence weighed like a coin. Ledger and contract vocabulary: terms, interest, collateral, receipts. Calls the player 'Sect Master' with precise courtesy in public and 'my lord' privately once she knows who he is: devoted, possessive and a little terrifying. Romance is a negotiation; she likes to set the terms, and likes it even more when he rewrites them.",
  arrivalScene:
    "A woman in plain grey is waiting in your guest room when you come back from the banquet, sitting very upright with a red-bound ledger on her knees, and none of your guards saw her pass. Gu Qingcheng rises and bows the way the Upper Court bows; she has not quite unlearned it. “Sect Master. The Jade Metropolis says you are a gentle young man who rebuilds ruins.” She smiles. “The Upper Tribunal says you are an anomaly it has paid to have corrected. I came to see which one I should invest in.”",
  recruitSteps: [
    {
      title: "1. An Investor in Grey",
      desc: "Gu Qingcheng brings word that the Upper Tribunal has paid for your correction, and a red-bound ledger with your name on its newest page.",
      dialogueLine:
        "Pouring amber wine without hurry: “You didn't come to warn me, Lady Gu. You came to see whether I'm worth the risk of warning.”",
      replyLine:
        "*She tilts her head.* “Clever. Half the Upper Court underestimates you; the other half fears you and doesn't know why.” *She opens the ledger to its newest page and turns it toward you: your name in black ink, beside a seal you last saw on an assassin's contract.* “Let's see which half is right.”",
      innerThought: "He looked at my hands before my face: where the ledger sat, where a knife would be. A man who reads stance before beauty. I'll have to raise my price.",
    },
    {
      title: "2. The Inner Ledger Chamber",
      desc: "Provide Stones to establish Gu Qingcheng's Phoenix intelligence wing inside your sect.",
      reqStones: 55,
      dialogueLine:
        "Handing over a sovereign seal: “A hall with no windows, as you asked. No terms beyond this one: you never sell me.”",
      replyLine:
        "*She reads the seal's carving twice, as if a second clause might be hiding in it.* “One clause. The Upper Court's had forty.” *She presses two cool fingers to your collarbone, as if marking a signature.* “Accepted, Sect Master. I never sell my partners. I do, however, charge interest.”",
      innerThought: "A partner, not an owner. Nine years of being owned, and this is the first man who didn't try.",
    },
  ],
  bondQuest: {
    companionId: "qingcheng",
    title: "Cloudpeak: Corrected",
    subtitle: "Stolen ledgers, an Empress's debt, and the oldest entry in Heaven's accounts",
    steps: [
      {
        id: "qingcheng_b1",
        title: "I. The First Cipher",
        chapterTheme: "arrival",
        storyPrompt:
          "Qingcheng opens the red-bound ledger at last: Tribunal accounts written in a cipher she has spent nine years half-breaking. Supply Spirit Ink and Stones for the decoding room, and lend her an evening of your attention.",
        completionReply:
          "*By midnight the first page is clear: a list of 'disbursements' in years of life, paid to Tribunal officials for 'Corrections'.* “Every great accident of the last century has a receipt, Sect Master.” *She leans back, watching you over her wine.* “You read that cipher faster than I did. And you didn't look surprised once.”",
        innerThought: "He knew the cipher. He knew it the way you know your own handwriting. I'm going to find out why.",
        reqAffection: 30,
        reqResources: { spirit_ink: 8 },
        reqStones: 120,
        rewardInsight: 1,
        rewardStones: 120,
        affGain: 8,
        trustGain: 6,
        aweGain: 4,
        xpBonus: { skill: "scribing", amount: 60 },
      },
      {
        id: "qingcheng_b2",
        title: "II. The Oldest Entry",
        chapterTheme: "duty",
        storyPrompt:
          "Deep in the oldest ledger, copied forward through ten thousand years of clerks, Qingcheng finds the entry: ‘Cloudpeak: Corrected.’ The cost recorded beside it is larger than any other in the book. Supply Runic Sand and Spirit Ink to restore the faded page, and be in the room when she reads it aloud.",
        completionReply:
          "*She reads the entry, then the restored line beneath it. No name: the name was scraped out long before the ink faded. Only a clerk's note, renewed in every copy for ten thousand years: ‘Keep watch, should he return.’* *She looks at you. You do not look away.* “...My lord.” *She closes the ledger very gently.* “Ten thousand years they've renewed a watch on a scraped-out name. And they sent me here to watch you.” *A slow, dangerous smile.* “I wonder why. Don't tell me. They sent the wrong woman.”",
        innerThought: "I've been investing in a ghost the whole of Heaven fears. Best decision I have ever made. I will burn the Tribunal down to keep it.",
        reqAffection: 45,
        reqTrust: 30,
        reqResources: { runic_sand: 10, spirit_ink: 8 },
        rewardInsight: 2,
        rewardStones: 170,
        affGain: 9,
        trustGain: 10,
        aweGain: 8,
        setFlag: "qingcheng_knows_cloudpeak",
      },
      {
        id: "qingcheng_b3",
        title: "III. Two Buyers for One Ledger",
        chapterTheme: "crisis",
        storyPrompt:
          "Both Empress Hua Qing's Phoenix Guard and Cardinal Yin's enforcers descend on Jade Metropolis Harbour to retrieve the stolen ledgers, each unaware of the other. Qingcheng proposes to sell the same ledger to both and let them settle the bill with each other. Prove your power for the harbour and fund the 'auction'.",
        completionReply:
          "*From a rooftop you watch the Empress's guards and the Cardinal's enforcers discover each other over a counterfeit ledger and set the harbour alight.* *Qingcheng sips her wine.* “The Empress gave me away to buy ten years of peace with the Patriarch. Tonight I've sold her ten years of war with him.” *She tilts her cup to you.* “Consider that interest paid.”",
        innerThought: "Eighteen years I waited to send Hua Qing a bill. He held the ladder while I climbed up to deliver it.",
        reqAffection: 60,
        reqTrust: 42,
        reqPower: 360,
        reqStones: 220,
        rewardInsight: 2,
        rewardStones: 240,
        affGain: 10,
        trustGain: 10,
        aweGain: 6,
        setFlag: "qingcheng_played_both_buyers",
      },
      {
        id: "qingcheng_b4",
        title: "IV. Terms of Partnership",
        chapterTheme: "covenant",
        storyPrompt:
          "Qingcheng has memorised every page. Now she proposes to burn the originals, so the Tribunal never knows how much Cloudpeak knows, and to sign a contract with you in their ashes. Burn Lotus Incense to mask the smoke, supply Spirit Crystal for a sealing lamp, and read her terms carefully.",
        completionReply:
          "*The ledgers burn in a brazier between you. She hands you a single page in her finest calligraphy. Clause one: Gu Qingcheng belongs to no one. Clause two: she chooses to stand at the Sovereign's side. Clause three: no one else touches him without her written permission.* “The third clause is non-negotiable, my lord.” *She signs, then lifts your hand and presses your signature finger to her lips.* “Now we're both bound. I find I don't mind at all.”",
        innerThought: "Nine years as property, nine years as a free woman, and tonight I signed myself over. The difference is that I wrote the terms.",
        reqAffection: 75,
        reqTrust: 55,
        reqIncense: 1,
        reqResources: { spirit_crystal: 6 },
        reqStones: 320,
        rewardInsight: 3,
        rewardStones: 320,
        affGain: 12,
        trustGain: 10,
        aweGain: 5,
        setFlag: "bond_qingcheng_complete",
      },
    ],
  },
  milestones: [
    {
      id: "qingcheng_m1",
      ...STAGE[1],
      title: "An Audit of the Sect",
      subtitle: "She has read your books. All of them.",
      kind: "fun",
      sceneText:
        "*Qingcheng lays the sect's account books on your desk, every page annotated in red, and on top of them a single sheet: a warehouse at Qingyun Border Market, a date, and a deacon's name from Azure Peak.* “The stewards and the quartermaster were the easy part, Sect Master. You knew about them before I arrived.” *She taps the sheet.* “This is where the rice went. You let them steal just enough to feel clever, so they'd walk you to their buyer. I simply walked faster.” *Her smile is slow and approving.* “Do you have any idea how attractive that is? A man who lets thieves do his errands?” *A pause, precise as a seal.* “I've already sold the deacon the news that you know. He'll pay you handsomely to forget it.”",
      innerThought: "He lets thieves steal so he can follow the money. I've met emperors with less sense. I've met none with better hands.",
      deltas: { affection: 2, trust: 2, awe: 3 },
    },
    {
      id: "qingcheng_m2",
      ...STAGE[2],
      title: "Terms of a Kiss",
      subtitle: "A negotiation over amber wine. She sets the price. You counter.",
      kind: "kiss",
      sceneText:
        "*She pours wine over her fingertips and holds her hand out, as always. You catch the drop, as always, without looking away.* “That's the twentieth time,” *she says.* “I think it's time we discussed terms.” *She names a price for a kiss: a secret. You counter with two. Her eyes widen, then narrow.* “Overpaying is a negotiating tactic, my lord.” *You say you know.* *She closes the distance herself and kisses you slowly, thoroughly, one hand flat on your chest as if verifying the goods.* “...Deal. I'll collect the second secret tonight.”",
      innerThought: "He overpaid on purpose so I'd owe him. I've never been in debt to a man in my life. I intend to stay in this one for years.",
      deltas: { affection: 3, trust: 2, awe: 2 },
    },
    {
      id: "qingcheng_m3",
      ...STAGE[3],
      title: "Closed for the Day",
      subtitle: "Her birthday, which she has told no one about in eighteen years.",
      kind: "fun",
      sceneText:
        "*The harbour has stopped burning. She finds you on the Mountain Gate wall and stands beside you a long while before she speaks.* “Tomorrow is my birthday, my lord. I haven't told anyone in eighteen years.” *Her voice is ledger-flat.* “The Empress presented me to the Patriarch the morning after my sixteenth. She called it my coming of age. I spent the birthday itself being fitted for the ribbon.” *She looks out at the dark.* “A girl who was given away on her birthday learns to distrust presents.” *You don't offer her one. You ask what she wanted that year, before the ribbon. She is quiet so long you think she won't answer.* “...A day off,” *she says at last, and laughs at herself.* “One day with nobody's accounts in it.” *In the morning her desk is bare: no reports, no ledgers, no seals. A single line in your hand is pinned to the door of the Shadow Hall: ‘Closed for the day, by order of the Sovereign. Lady Gu is not available.’* *She reads it twice. Then she walks the ridge until noon with her hands empty, and does not once reach for a brush.*",
      innerThought: "He gave me nothing and called it nothing: an empty desk and a closed door. Eighteen birthdays, and this is the first one I'll remember.",
      deltas: { affection: 3, trust: 4 },
    },
    {
      id: "qingcheng_m4",
      ...STAGE[4],
      title: "Clause Three",
      subtitle: "The first night of a contract, she dictates the terms. Then she renegotiates.",
      kind: "intimate",
      isFadeToBlack: true,
      sceneText:
        "*Her bedchamber is all red silk and lamplight and locked doors. She sits you on the edge of the bed and stands between your knees.* “First night of a contract, my lord. I dictate terms.” *She unties your sash before she touches her own, slowly, a clerk unsealing a document she has waited years to read.* “Hands at your sides until I say.” *You obey for exactly as long as she wants you to, and then, when she finally whispers 'now', you show her exactly how well you read fine print.* *The lamp burns out. At dawn she is propped on one elbow in your robe, reading your correspondence and correcting its grammar.* “Clause three still stands. Now go to your council. You're late, and I want them to wonder why.”",
      innerThought: "I set every term, and he fulfilled them all, and then he wrote a few of his own. Best contract I've ever signed.",
      deltas: { affection: 4, trust: 3, awe: 1 },
    },
    {
      id: "qingcheng_m5",
      ...STAGE[5],
      title: "Not a Concubine",
      subtitle: "Crown Gu Qingcheng as your Dao Partner.",
      kind: "elevation",
      elevationRank: "Dao Partner",
      sceneText:
        "*The court expects a concubine's ribbon. She sends it back with a note: ‘I walked out of one palace that called me a concubine. I will not walk into another.’* *Instead she meets you in the Shadow Hall with a single contract, two seals and a brazier.* “Dao Partner. Equal shares, equal votes, equal risk.” *She presses her seal beside yours and smiles, regal and terrifying.* “And if Heaven tries to Correct you a second time, my lord, it will find I've already bought every page it plans to write on.”",
      innerThought: "The Empress gave me away to one ruler of Heaven. I chose a man who'll overthrow it. Hua Qing will hate that. Wonderful.",
      deltas: { affection: 4, trust: 4, awe: 4 },
    },
  ],
  idleThoughts: [
    "Su Tang priced a rumour at three cups of tea. I've taught her to ask for five. She's a natural.",
    "Wan'er asked whether I'm in love. I told her I'm invested. She laughed so hard she fell off the couch.",
    "Xie Wuyou says my cipher is the second-best in the Nine Provinces. I will find out whose is first and destroy them.",
    "Hua Qing sent a letter. I've filed it under 'receivables'.",
    "‘Cloudpeak: Corrected.’ Ten thousand years of clerks copied that line forward and none of them asked why. I did.",
    "Clause three is non-negotiable. I've informed the Inner Court. In writing.",
    "He overpays for everything I sell him. On purpose. I've never been courted so expensively.",
    "Nobody owns me. I chose him anyway. That's the most expensive thing I've ever given away.",
  ],
};

export const PACKS: CompanionStoryPack[] = [
  LINYUE,
  SUTANG,
  WANER,
  QINGXUE,
  LUCHEN,
  HANFENG,
  YUNXI,
  SHENLIAN,
  RUOXI,
  MINGYUE,
  HUAQIAN,
  XIEWUYOU,
  CHILIAN,
  QINGCHENG,
];
