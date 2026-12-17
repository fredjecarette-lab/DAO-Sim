// Story-choice consequences: Fate Ledger effects and companion reactions (see types/consequence.ts).
//
// One entry per choice flag in the story chapters (src/data/story/chapters: 76, including the three endings;
// a test checks none is missing). Effects are small and permanent, with trade-offs; reactions only fire for
// companions already in your court.
// Strain is always recoverable (see mends.ts), so no choice costs a companion for good.
import type { ChoiceConsequence } from "../../types/consequence";

export const CHOICE_CONSEQUENCES: ChoiceConsequence[] = [
  // ===========================================================================
  // CHAPTER I · Ashes of Cloudpeak
  // ===========================================================================
  // ch1_b3 · The Script Unrolls
  {
    flag: "vow_unwritten",
    title: "The Unwritten Vow",
    ledger:
      "You swore to an empty courtyard that no one would die to feed the Script. Somewhere above the clouds the pen paused, and Heaven began to watch Cloudpeak more closely.",
    effects: { heartWard: 0.05, breakBonus: -1 },
    effectText: "+5% Heart Demon ward, −1% breakthrough chance",
    reactions: [
      { companionId: "sutang", affection: 3, line: "*She stops mid-pour.* “Between you and me, nobody up here has said anything that kind out loud in years. ...I'm going to pretend I didn't hear it, so it stays mine.”" },
      { companionId: "linyue", affection: 4, line: "“No one... at all? Not even the people the story says should?” *She says it softly, like a pulse she is afraid to lose count of.*" },
      { companionId: "waner", affection: -2, line: "“A vow in the first act? How very earnest of you, my saint~ I'll hold you to it, purely for the entertainment.”" },
    ],
  },
  {
    flag: "vow_devour",
    title: "The Ledger of Stolen Luck",
    ledger:
      "You read the Script as a ledger now: every gold thread was bought with someone else's life, and you have decided to collect. Your black thread darkened, and the luck of this era began, very faintly, to lean towards Cloudpeak.",
    effects: { powerMult: 0.03, heartWard: -0.02 },
    effectText: "+3% combat power, −2% Heart Demon ward",
    reactions: [
      { companionId: "waner", affection: 5, line: "*She laughs low, delighted.* “There you are. I knew the saint was only a costume~”" },
      { companionId: "sutang", affection: -2, line: "“They say wolves are polite right up until dinner. ...You didn't hear that from me, Sect Master.”" },
      { companionId: "linyue", affection: -3, line: "“You looked at that gold thread like... like a fever you wanted to catch. I'm sorry. I'm probably wrong.”" },
    ],
  },
  {
    flag: "vow_villain",
    title: "The Courteous Villain",
    ledger:
      "You resolved to learn every line of the Script and play your role better than its author. From now on, the world underestimates you on schedule.",
    effects: { skillXp: 0.03, gatherSpeed: 0.02 },
    effectText: "+3% skill XP, +2% gathering speed",
    reactions: [
      { companionId: "waner", affection: 4, line: "“A villain who has read the script and means to steal the play? Oh, I'm buying a seat for every act~”" },
      { companionId: "sutang", affection: 3, line: "“Smile while they underestimate you? Between you and me, that's the oldest trick on the tea terraces. It's worth a thousand cups.”" },
      { companionId: "linyue", affection: 1, line: "“You smile very gently, Senior Brother... I think I'll keep watching to see if it reaches your eyes.”" },
    ],
  },

  // ch1_b4 · A Girl Running Uphill
  {
    flag: "lin_yue_sheltered",
    title: "Lin Yue, Sheltered",
    ledger:
      "You stood between the Script's swords and Lin Feng's sister in plain sight. The black ebbed from her thread, and the evening written for her death never came.",
    effects: { heartWard: 0.03, injuryReduce: 0.05 },
    effectText: "+3% Heart Demon ward, +5% shorter injuries",
    reactions: [
      { companionId: "linyue", affection: 7, line: "*She still has your sleeve in her fist.* “I'm sorry, I'll let go in a moment... Senior Brother, nobody has ever stood in front of me before.”" },
      { companionId: "sutang", affection: 5, line: "*The chatter stops.* “You saved her. Little Mushroom. You saved her.” *Then, brighter:* “I owe you a lifetime of tea. Free. Don't tell anyone.”" },
      { companionId: "waner", affection: -1, line: "“Rescuing the little songbird in broad daylight? Bold casting, my saint~ Now the audience will expect you to keep it up.”" },
    ],
  },
  {
    flag: "lin_yue_anchor_held",
    title: "The Tether in Your Fist",
    ledger:
      "Three swordsmen paid to make Lin Yue's death look like bandits' work left their blades on your stair in pieces. Then you closed your fist round the knot where Lin Feng's luck is tied to her thread: while you hold it, her death buys him nothing, and the Script has no reason left to spend her.",
    effects: { qiMult: 0.03, heartWard: -0.02 },
    effectText: "+3% idle Qi, −2% Heart Demon ward",
    reactions: [
      { companionId: "linyue", affection: 3, line: "“I slept through it? All of it?” *She looks at the broken swords on the stair, then at you.* “Next time... wake me. I'd like to have been frightened properly, with you there.”" },
      { companionId: "sutang", affection: -5, strain: true, line: "*The chatter stops dead.* “You reached into her thread while she slept and never asked her. She's not a knot for anyone's fist, not even a kind one. Ask her next time, or don't let me hear of it.”" },
      { companionId: "waner", affection: 5, line: "“Three swords in pieces, and Heaven's own string in your fist~ My saint, the quietest girl on the mountain is now the most interesting piece on the board.”" },
    ],
  },
  {
    flag: "lin_yue_rescued_by_villain",
    title: "The Kind Demon of Cloudpeak",
    ledger:
      "By morning the whole valley said the 'demon' of Cloudpeak saved Lin Feng's sister. The Script's evening scene curdled, and your mask gained its first admirers.",
    effects: { gatherSpeed: 0.03, craftSpeed: 0.02 },
    effectText: "+3% gathering speed, +2% crafting speed",
    reactions: [
      { companionId: "linyue", affection: 6, line: "“Everyone says you're a demon... They're wrong, aren't they, Senior Brother?” *She says it like a diagnosis she is sure of.*" },
      { companionId: "sutang", affection: 2, line: "“I've told that story at every tea table since dawn; you owe me forty cups. ...It was kind, though. Even if you meant it to be heard.”" },
      { companionId: "waner", affection: 4, line: "“Saving the girl so the hero hears of it? Oh, that's a curtain line. I applauded alone in my room, my saint~”" },
    ],
  },

  // ===========================================================================
  // CHAPTER II · The Exiled Genius
  // ===========================================================================
  // ch2_hunt · The Mount Heaven Ordered
  {
    flag: "ch2_fox_freed",
    title: "The Goad Drawn",
    ledger:
      "You drew Heaven's goad from the mist fox's neck and sent her home to her cubs, and eleven roofs in the woodcutters' village ate supper in peace. Lin Feng found an empty glade where his mount and his tragedy should have been, and the Bamboo Hollows have been gentler with your hunters ever since.",
    effects: { heartWard: 0.04, huntSpoils: -0.02 },
    effectText: "+4% Heart Demon ward, −2% hunting spoils",
    reactions: [
      { companionId: "linyue", affection: 5, line: "“You let her lick the wound herself, and go home to her little ones...” *She smiles at the mist.* “That's the right way, Senior Brother. A wound heals better when it's let.”" },
      { companionId: "luchen", affection: 5, line: "“You didn't even keep her! Big Brother {surname}, Master always said a true swordsman never keeps a thing that came to him on a leash!”" },
      { companionId: "sutang", affection: 3, line: "“Eleven roofs, and supper under every one. Between you and me, nobody in that village will ever know whom to thank. ...I'll know.”" },
      { companionId: "waner", affection: -2, line: "“A needle of pure Heaven's gold, and you sent it off with a fox to her babies? My saint, you keep wasting the best props~”" },
    ],
  },
  {
    flag: "ch2_fox_claimed",
    title: "The Hero's Mount",
    ledger:
      "You snapped Heaven's goad, kept the two families' worth of luck it was spun from, and the fox meant for Lin Feng followed you home. She sleeps on Cloudpeak's stair, hunts at your side, and growls at anything in Lin clan colours.",
    effects: { huntAttack: 0.04, heartWard: -0.02 },
    effectText: "+4% hunting attack, −2% Heart Demon ward",
    reactions: [
      { companionId: "waner", affection: 5, line: "“Heaven's gold in your pocket and the hero's own mount asleep on your stair~ My saint, you've started stealing the scenery.”" },
      { companionId: "hanfeng", affection: 3, line: "“Beast that size, growling at Lin colours on our own stair? Best gate guard this mountain's had in years, kid. Heh. Feed her before me.”" },
      { companionId: "luchen", affection: 3, line: "“She's ours? She's really ours? Big Brother {surname}, can I name her? ...She bit me. I'll name her tomorrow.”" },
      { companionId: "linyue", affection: -3, line: "*She looks down at her sleeve.* “She growls at me, Senior Brother. These are the only clothes I brought from home... I'm sorry. I'll find something else to wear.”" },
    ],
  },
  {
    flag: "ch2_fox_staged",
    title: "The Taming That Wasn't",
    ledger:
      "The whole village came out with snacks to watch Lin Feng tame a beast, and the fox yawned, walked past his raised blade and lay down at your feet. Azure Mist laughed until it cried, the golden boy's legend began with a joke, and the woodcutters have kept your table supplied ever since.",
    effects: { huntSpoils: 0.03, heartWard: -0.01 },
    effectText: "+3% hunting spoils, −1% Heart Demon ward",
    reactions: [
      { companionId: "waner", affection: 6, line: "“They brought SNACKS. My saint, you've invented an entire form of theatre, and I want a seat at every performance~”" },
      { companionId: "sutang", affection: 4, line: "“The pose, the ringing voice, and then the yawn! Between you and me, I'll be telling this one at weddings till I'm ninety.”" },
      { companionId: "hanfeng", affection: 3, line: "“Saw the boy's face when she walked past him. Twenty years in the guard, kid, never saw a cleaner rout. Heh.”" },
      { companionId: "luchen", affection: -1, line: "“Big Brother {surname}, Master always said never laugh at a man with his sword raised. ...I laughed. I'm sorry. I'm going to go and polish something.”" },
      { companionId: "linyue", affection: -3, line: "“They laughed at him until they cried... He's proud, Senior Brother. Pride bruises deeper than skin, and I'm the one who'll have to set it.”" },
    ],
  },

  // ch2_b4 · The Tournament Written for You
  {
    flag: "spared_lin_feng",
    title: "Lin Feng, Beaten Cleanly",
    ledger:
      "You beat the Son of Destiny in three exchanges and handed back his sword hilt-first. The valley cheered, and the Script's humiliation scene became a lesson in grace.",
    effects: { heartWard: 0.03, breakBonus: 1 },
    effectText: "+3% Heart Demon ward, +1% breakthrough chance",
    reactions: [
      { companionId: "linyue", affection: 5, line: "“You gave it back to him hilt-first... He didn't know where to look. Neither did I, Senior Brother.”" },
      { companionId: "qingxue", affection: 4, line: "“One: you did not cheat. Two: you did not gloat. Three… I have no third point, Sect Master {surname}. That is unusual for me.”" },
      { companionId: "luchen", affection: 6, line: "“Big Brother {surname}! Hilt-first! Master always said that's how a true swordsman ends a duel!”" },
      { companionId: "yunxi", affection: 4, line: "“You left the boy his pride, Young Master {surname}, which is more than his own ring has done for him this year. I will remember the courtesy.”" },
      { companionId: "waner", affection: -2, line: "“Three exchanges and a bow? You had him in the palm of your hand, my saint, and you wrote him a happy ending. Tragic~”" },
    ],
  },
  {
    flag: "lin_feng_broken_in_ring",
    title: "The Third Fall",
    ledger:
      "You let the hero spend his borrowed luck on two easy wins, then struck the ring, not the boy, in the final. The hand that wore it broke clean, and the first wisp of an era's stolen luck came home to your lungs.",
    effects: { powerMult: 0.04, heartWard: -0.03 },
    effectText: "+4% combat power, −3% Heart Demon ward",
    reactions: [
      { companionId: "linyue", affection: -5, strain: true, line: "*She sets his splint with shaking hands and does not look at you.* “You let him spend it all on two wins first... I heard the bone go, Senior Brother. It's a clean break. I'll be in the infirmary.”" },
      { companionId: "qingxue", affection: -3, line: "“You struck the ring, not the boy. I saw. You still let the whole valley watch him fall from that height, {fullName}. I will remember it.”" },
      { companionId: "luchen", affection: -3, line: "*Stiffly formal.* “Master always said... No. I do not want to say what Master always said, Sect Master.”" },
      { companionId: "hanfeng", affection: 2, line: "“I've seen that boy's kind get good men killed. Still, kid, a broken hand's a long debt. Don't make it a habit. Heh.”" },
      { companionId: "waner", affection: 5, line: "“Two little victories, then the fall from on high~ My saint, that was the best act I've seen in years.”" },
    ],
  },
  {
    flag: "framed_lin_feng",
    title: "Returned to Sender",
    ledger:
      "The forged talisman the Script meant for your sleeve turned up in the sleeve it came from. The elders praised your mercy as Lin Feng was led away, and Azure Mist learned to doubt its golden boy.",
    effects: { gatherSpeed: 0.04, heartWard: -0.02 },
    effectText: "+4% gathering speed, −2% Heart Demon ward",
    reactions: [
      { companionId: "qingxue", affection: -5, strain: true, line: "“One: the talisman was in your sleeve before it was in his. Two: I saw it move. Three: I stood silent while the elders praised you, {fullName}. I will not forgive either of us quickly.”" },
      { companionId: "yunxi", affection: -4, line: "“You turned my tournament into a stage, Young Master {surname}, and made my elders read lines they never knew were written for them. I find I am very cold toward you this evening.”" },
      { companionId: "linyue", affection: -3, line: "“They're saying he cheated... He didn't, did he? Please don't answer. I don't think I could bandage that.”" },
      { companionId: "waner", affection: 6, line: "“Tears in your eyes while they dragged him off! I may have to marry you purely to watch you do it again, my saint~”" },
      { companionId: "sutang", affection: 1, line: "“The whole valley's talking. Between you and me, they're talking exactly the way you wanted. That's the scary part.”" },
    ],
  },

  // ch2_b6 · The First Fate Harvest
  {
    flag: "lin_feng_released",
    title: "Azure Mist's Warm Rain",
    ledger:
      "Lin Feng's stolen luck fell over Azure Mist as warm rain, and lotus springs dry for years ran clear. He walked home an ordinary talented young man, holding his sister's hand.",
    effects: { heartWard: 0.04, breakBonus: 2 },
    effectText: "+4% Heart Demon ward, +2% breakthrough chance",
    reactions: [
      { companionId: "linyue", affection: 8, line: "*She holds her brother's hand and reaches for yours with the other.* “He's just Lin Feng again. Just my brother. {name}... thank you.”" },
      { companionId: "yunxi", affection: 6, line: "“The springs I tended for ten years are running again, and the boy I raised is only a boy. You have given an old guardian a very good evening, Sect Master.”" },
      { companionId: "qingxue", affection: 3, line: "“You held a whole destiny and let it rain on frogs and lotus roots. I do not understand you, Sect Master {surname}. I find I would like to.”" },
      { companionId: "luchen", affection: 4, line: "“You gave it all back! Big Brother {surname}, that's… that's what heroes are supposed to do! Why is it you doing it?!”" },
      { companionId: "waner", affection: -3, line: "“A whole feast, poured out for the frogs~ Exquisite restraint, my saint. I'm almost disappointed.”" },
    ],
  },
  {
    flag: "lin_feng_harvested",
    title: "Lin Feng's Luck, Harvested",
    ledger:
      "You drew a Son of Destiny's whole fortune into your dantian. Lin Feng lives, an ordinary man with an empty ring, and the Script's ink around his name has smeared.",
    effects: { qiMult: 0.05, heartWard: -0.03 },
    effectText: "+5% idle Qi, −3% Heart Demon ward",
    reactions: [
      { companionId: "linyue", affection: -4, line: "“He's alive... I keep telling myself that. He's alive.” *She presses two fingers to her own wrist, as if to check her pulse is still steady.*" },
      { companionId: "yunxi", affection: -6, strain: true, line: "“I sheltered that boy for ten years, Young Master {surname}. You emptied him in a single breath and looked so very satisfied. Do not visit Azure Mist for a while.”" },
      { companionId: "waner", affection: 6, line: "*She watches the gold vanish into you, lips parted.* “Do that again sometime where I can sit closer~”" },
      { companionId: "hanfeng", affection: -2, line: "“Ten years of a boy's luck in one breath. Hope it tasted worth it, kid. Heh. ...Mostly heh.”" },
    ],
  },
  {
    flag: "lin_feng_exploited",
    title: "Lin Feng: Left to Grow",
    ledger:
      "Lin Feng's luck flowed into his sister's thread, which was its price all along, and you left him the ring and the hunger. He will climb again believing you merciful, and if the Script feeds him a second time, you know where to collect.",
    effects: { doubleDrop: 0.03, gatherSpeed: 0.02 },
    effectText: "+3% double-drop chance, +2% gathering speed",
    reactions: [
      { companionId: "linyue", affection: 4, line: "“It's warm... his luck, in me. Is this what being lucky feels like? I'm sorry, I don't know how to hold it yet...”" },
      { companionId: "yunxi", affection: -3, line: "“You left him the hunger and the ring that feeds it. That is not mercy, Sect Master. It is gardening.”" },
      { companionId: "qingxue", affection: -2, line: "“You are planting him like a crop, Sect Master {surname}. I do not yet know what to call that.”" },
      { companionId: "waner", affection: 5, line: "“Letting the leek grow taller before the harvest~ Patience is so attractive on you, my saint.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER III · Lotus and Lantern
  // ===========================================================================
  // ch3_b3 · A Knife in the Lantern Light
  {
    flag: "hua_qian_spared",
    title: "The Contract in the Lamp",
    ledger:
      "You burned the Blood-Lotus contract and let the assassin walk free. She came back three nights later without a knife, and the Pavilion lost its best blade to curiosity.",
    effects: { heartWard: 0.03, huntDefense: 0.03 },
    effectText: "+3% Heart Demon ward, +3% hunting defence",
    reactions: [
      { companionId: "huaqian", affection: 6, line: "*She watches the paper curl.* “Contract burned. ...Why.” *A pause.* “Attempt one, then.”" },
      { companionId: "luchen", affection: 5, line: "“You let her go?! Big Brother {surname}, that's exactly what Master would have done! I'm going to redeem her. Watch me!”" },
      { companionId: "waner", affection: 3, line: "“A burned contract and an empty window~ The most romantic exit of the season.”" },
      { companionId: "hanfeng", affection: -1, line: "“Letting a knife walk out the door. Heh. Sleep with your boots on, kid.”" },
    ],
  },
  {
    flag: "hua_qian_bound",
    title: "A Knife Turned Upward",
    ledger:
      "You read Hua Qian the broker's name from her own contract, and the line that ordered her silenced. She came back at dawn with blood on her cuffs and the Blood-Lotus ledger under her arm, and the Pavilion that sold her no longer sells anyone.",
    effects: { huntAttack: 0.05, heartWard: -0.02 },
    effectText: "+5% hunting attack, −2% Heart Demon ward",
    reactions: [
      { companionId: "huaqian", affection: 7, line: "“Never sold again.” *She lays the Blood-Lotus ledger on your desk, her cuffs still red.* “...There are other girls' names in it. Help me find them.”" },
      { companionId: "luchen", affection: -4, line: "“You read her a name and she went out with her knife! Master always said a blade needs a hand to stay it, Sect Master, not a name to point it at!”" },
      { companionId: "xiewuyou", affection: 5, line: "“A blade that cannot be bought is worth more than a treasury, my lord. The Annals of Ash would call it a sound investment.”" },
      { companionId: "linyue", affection: -3, line: "“She'll come home with blood on her sleeves... I'll keep bandages by the door. That's all I can do, isn't it?”" },
      { companionId: "waner", affection: 3, line: "“Our own little knife in the dark~ My saint, you do know how to furnish a household.”" },
    ],
  },
  {
    flag: "hua_qian_turned",
    title: "Reported Dead",
    ledger:
      "Your 'death' went back to an employer above the clouds in a report you dictated. Someone up there believes it, and the Corrections aimed at Cloudpeak have gone quiet for a while.",
    effects: { breakBonus: 2, gatherSpeed: 0.02 },
    effectText: "+2% breakthrough chance, +2% gathering speed",
    reactions: [
      { companionId: "huaqian", affection: 5, line: "“Double pay. Dead man.” *The corner of her mouth moves.* “Funny.”" },
      { companionId: "xiewuyou", affection: 6, line: "“Feeding the enemy a false endgame; the Annals of Ash would weep with envy, my lord. I certainly am.”" },
      { companionId: "sutang", affection: 3, line: "“They say you died horribly, by the way. Very sad. I cried into three pots of tea for the customers.”" },
      { companionId: "luchen", affection: 1, line: "“Lying to Heaven... is it really lying if Heaven started it? I'll ask Master's tablet tonight.”" },
    ],
  },

  // ch3_b5 · Peach Blossoms in the Wrong Season
  {
    flag: "chu_tianming_released",
    title: "Spring in the Gorge",
    ledger:
      "Chu Tianming's peach-blossom luck sank into the Crimson Gorge and every lotus bloomed at once. Freed of a charm he never chose, he left to court someone the slow way.",
    effects: { heartWard: 0.04, gatherSpeed: 0.02 },
    effectText: "+4% Heart Demon ward, +2% gathering speed",
    reactions: [
      { companionId: "mingyue", affection: 5, line: "“His charm always sounded like a badly tuned string. Now he's just a man humming, darling. So much better.”" },
      { companionId: "chilian", affection: 2, line: "“Boy, you gave my springs a season of blossom for nothing. Generous. Suspicious. I'll allow it.”" },
      { companionId: "shenlian", affection: 3, line: "“Lotus everywhere, child. Do you know what that does for my elixirs? Come by the furnace later and I'll show you.”" },
      { companionId: "waner", affection: -2, line: "“All that pink luck, and you gave it to the flowers~ My saint, the flowers didn't even clap.”" },
    ],
  },
  {
    flag: "chu_tianming_harvested",
    title: "Chu Tianming: Harvested",
    ledger:
      "You tore out Chu Tianming's peach-blossom charm, the luck that chose for every woman he met, and sealed it in your own thread where it will never choose for anyone again. He left the Gorge an ordinary, pretty wanderer, and you left it a shade more dangerous to look at.",
    effects: { tapQiMult: 0.04, heartWard: -0.02 },
    effectText: "+4% meditation Qi, −2% Heart Demon ward",
    reactions: [
      { companionId: "chilian", affection: 6, line: "*She tilts your chin up through the steam.* “Boy. You were dangerous to look at before. Now it is simply rude.”" },
      { companionId: "mingyue", affection: 2, line: "“Good riddance to the sour note. Though you hum a little louder now, darling. Careful who hears.”" },
      { companionId: "shenlian", affection: 3, line: "“Your pulse is running warm, little Sovereign. Peach-blossom luck does that. Come to the furnace and I'll... examine it.”" },
      { companionId: "qingxue", affection: -3, line: "“You did not need his luck, Sect Master {surname}. You took it because it was there.”" },
      { companionId: "waner", affection: 5, line: "“You stole the flower-reaper's perfume~ Now everyone's going to stare at you, and I'll have to be jealous.”" },
    ],
  },
  {
    flag: "chu_tianming_exploited",
    title: "Chu Tianming: Sent Wandering",
    ledger:
      "Forgiven over wine, Chu Tianming now wanders into the sects that mocked Cloudpeak, stumbling onto treasure the way heroes do. Much of it was carried off your burning mountain ten thousand years ago, and each month a piece of it stumbles home.",
    effects: { huntSpoils: 0.04, doubleDrop: 0.02 },
    effectText: "+4% hunting spoils, +2% double-drop chance",
    reactions: [
      { companionId: "mingyue", affection: -4, strain: true, line: "*The pipa goes silent mid-phrase.* “You let him keep the charm. Somewhere a girl will hear that sour note and think it's music. I can't play for you tonight, darling.”" },
      { companionId: "chilian", affection: 3, line: "“Using a hero as a truffle-hound. Boy, my grandmother would have liked you.”" },
      { companionId: "xiewuyou", affection: 6, line: "“Let the enemy carry the treasure to your gate: the oldest move on the board, my lord, played beautifully.”" },
      { companionId: "sutang", affection: 2, line: "“They say he found a spirit-iron vein in Azure Peak's backyard last week. Between you and me, half of it is in our storehouse.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER IV · The Golden Ledger
  // ===========================================================================
  // ch4_b3 · Lot Forty-One
  {
    flag: "mirror_returned",
    title: "The Mirror Exposed",
    ledger:
      "You showed the auction room what lot forty-one was before the bidding opened. Zhao Linyu's house kept its treasure and its honour, and Fang Yi's great moment became an ordinary afternoon.",
    effects: { heartWard: 0.03, craftSpeed: 0.02 },
    effectText: "+3% Heart Demon ward, +2% crafting speed",
    reactions: [
      { companionId: "zhaolinyu", affection: 6, line: "*Click.* “Noted. Let's call it a debt of honour: the only kind my house pays in full.”" },
      { companionId: "baizhan", affection: 5, line: "*A nod first.* “Clean work, Captain. Road's long. I'll remember who walked it straight.”" },
      { companionId: "liuqing", affection: 2, line: "“You gave away the best secret in the room for nothing? Shall we say... I'm intrigued, patron?” *A soft hum.*" },
      { companionId: "qingcheng", affection: -1, line: "“A treasure returned at full value, no interest charged. Sect Master, you are a terrible banker.”" },
      { companionId: "fengzhi", affection: -2, line: "“We note that the heiress's house grows richer on your honesty. We are not delighted.”" },
    ],
  },
  {
    flag: "mirror_claimed",
    title: "Lot Forty-One, Four Coppers",
    ledger:
      "You outbid the Son of Destiny by one coin and the Heaven-forged mirror shed its rust in your hands. The Golden Vault was made a laughingstock in its own hall.",
    effects: { powerMult: 0.04, gatherSpeed: -0.02 },
    effectText: "+4% combat power, −2% gathering speed",
    reactions: [
      { companionId: "zhaolinyu", affection: -5, strain: true, line: "*She does not touch the abacus.* “You robbed my father's house in front of the whole city for four coppers. We're done talking today.”" },
      { companionId: "baizhan", affection: -4, line: "“That was her house's lot, Captain. Road's long. I'll be walking it a step behind you for a while.”" },
      { companionId: "fengzhi", affection: 4, line: "*Her seal taps her lips.* “It is decreed: the heiress's face this evening was the finest thing sold today.”" },
      { companionId: "liuqing", affection: 3, line: "“Four coppers! Shall we say I'll be selling that story for four hundred? Mm.”" },
      { companionId: "waner", affection: 4, line: "“The rust fell off in your hands and the hero turned grey~ My saint, I nearly swooned into the soup.”" },
    ],
  },
  {
    flag: "mirror_swapped",
    title: "The Fake on the Pedestal",
    ledger:
      "Fang Yi won his lot and walked out glowing with a fake, while the true mirror rode home in your sleeve. The leek grows a little taller, believing every word of its own legend.",
    effects: { doubleDrop: 0.03, craftSpeed: 0.02 },
    effectText: "+3% double-drop chance, +2% crafting speed",
    reactions: [
      { companionId: "liuqing", affection: 5, line: "“The most elegant theft I've ever had the pleasure of not reporting. Shall we say... I'm keeping that secret for free, patron?”" },
      { companionId: "qingcheng", affection: 5, line: "“Collateral held, debtor unaware, interest compounding. Sect Master, I could kiss your ledger.”" },
      { companionId: "zhaolinyu", affection: -2, line: "“The real piece left my hall and nobody noticed. Noted. Do warn me before you rob me politely.”" },
      { companionId: "xiewuyou", affection: 4, line: "“A stone placed where he will never think to look again. Patient play, my lord.”" },
      { companionId: "baizhan", affection: -2, line: "“Didn't see you do it, Captain. Didn't like that I didn't see it.”" },
    ],
  },

  // ch4_b5 · The Eye That Saw Nothing
  {
    flag: "fang_yi_released",
    title: "The Eye Closed, the Debts Paid",
    ledger:
      "Fang Yi's heavenly eye closed for good, and you settled the debts that made a boy desperate. The Metropolis gained a decent merchant and lost a legend nobody needed.",
    effects: { heartWard: 0.03, breakBonus: 2 },
    effectText: "+3% Heart Demon ward, +2% breakthrough chance",
    reactions: [
      { companionId: "zhaolinyu", affection: 4, line: "“You paid a stranger's debts at full price. Noted.” *She stops counting.* “...Thank you. Don't tell anyone I said that.”" },
      { companionId: "baizhan", affection: 4, line: "“Boy just needed the road cleared. You cleared it, Captain.”" },
      { companionId: "fengzhi", affection: 2, line: "“We approve. A solvent merchant pays his tariffs.”" },
      { companionId: "qingcheng", affection: -2, line: "“Principal *and* interest, paid in full. Sect Master, please never do my accounts.”" },
    ],
  },
  {
    flag: "fang_yi_harvested",
    title: "The Appraiser's Luck, Lifted",
    ledger:
      "You lifted the appraiser's fortune out of Fang Yi like a stone from its setting. Every treasure in the Metropolis glowed in your sight for a moment, and its merchants learned to fear Cloudpeak.",
    effects: { qiMult: 0.04, doubleDrop: 0.02, heartWard: -0.02 },
    effectText: "+4% idle Qi, +2% double-drop chance, −2% Heart Demon ward",
    reactions: [
      { companionId: "qingcheng", affection: 4, line: "“Asset seized, debtor left with his life and his debts. Efficient, Sect Master.”" },
      { companionId: "fengzhi", affection: 3, line: "“We have watched that eye price Our city since the night it opened. We are not sorry to see it closed.”" },
      { companionId: "zhaolinyu", affection: 1, line: "“The man the Script said would own me now owns nothing. Let's call it... even.”" },
      { companionId: "baizhan", affection: -3, line: "“‘Left him the rest.’ Generous word for it, Captain.”" },
    ],
  },
  {
    flag: "fang_yi_exploited",
    title: "Fang Yi: Your Appraiser",
    ledger:
      "You forgave Fang Yi's debts in public and kept the promissory note in your sleeve. His heavenly eye now appraises every auction in the Metropolis for Cloudpeak, and his first report, unasked, was on the Tribunal's own accounts.",
    effects: { huntSpoils: 0.04, craftSpeed: 0.03 },
    effectText: "+4% hunting spoils, +3% crafting speed",
    reactions: [
      { companionId: "qingcheng", affection: 6, line: "“A debtor who thanks you every morning. That is the rarest instrument in finance, Sect Master.”" },
      { companionId: "zhaolinyu", affection: 3, line: "*Click, click.* “His eye on our side of the table. Noted. My margins thank you.”" },
      { companionId: "fengzhi", affection: -3, line: "“We dislike private leashes on a public market, Sect Master. It is decreed: We are watching.”" },
      { companionId: "xiewuyou", affection: 4, line: "“Gratitude and terror, in equal measure: the only stable alloy, my lord.”" },
      { companionId: "baizhan", affection: -2, line: "“Kid looks over his shoulder every step now. Road's long for him, Captain.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER V · Bamboo and Cauldron
  // ===========================================================================
  // ch5_b5 · What the Cauldron Wanted
  {
    flag: "mu_qingyang_released",
    title: "The Sanctuary's Herbs Restored",
    ledger:
      "The cauldron's fortune sank back into bamboo and spring, and the Sanctuary's herbs grew a hand's height overnight. Mu Qingyang buried the cauldron and asked Gu Wen to teach him medicine the slow way.",
    effects: { gatherSpeed: 0.04, heartWard: 0.03 },
    effectText: "+4% gathering speed, +3% Heart Demon ward",
    reactions: [
      { companionId: "yaoling", affection: 8, line: "“Mm-hm! Everything's singing, Sunlight: every leaf in the valley just stood up taller!” *She hugs you, then a bamboo stalk.*" },
      { companionId: "guwen", affection: 6, line: "“Hm. The boy asked me to teach him properly.” *He clears his throat.* “Brother, I owe you a folio's worth of thanks.”" },
      { companionId: "xiuyin", affection: 4, line: "“That was… kind. Correct, I mean. The array of it was correct… mm.”" },
      { companionId: "xuanji", affection: 5, line: "*She pours before she answers.* “Water finds its level once you stop damming it, young man. Sit. Drink.”" },
      { companionId: "shenlian", affection: 2, line: "“Herbs a hand taller overnight. Child, you've just doubled my pill output and I didn't even have to flirt with you. Much.”" },
    ],
  },
  {
    flag: "mu_qingyang_harvested",
    title: "The Cauldron Drunk Dry",
    ledger:
      "You drank the cauldron's hunger and its centuries of stolen virtue. Mu Qingyang kept his talent and lost his miracle, and your Qi turned dense and sweet as old honey.",
    effects: { qiMult: 0.05, heartWard: -0.02 },
    effectText: "+5% idle Qi, −2% Heart Demon ward",
    reactions: [
      { companionId: "guwen", affection: -6, strain: true, line: "*He takes your wrist without asking, then lets it go.* “Your pulse is fine. Sweet as honey, even. That boy was my student, Patient. Don't come to the infirmary for a while.”" },
      { companionId: "shenlian", affection: 3, line: "“Centuries of stolen virtue in one swallow? Child, your circulation must be *indecent* tonight.”" },
      { companionId: "yaoling", affection: -2, line: "“It's gone... the thing that bit me. I should be happy. Why does your Qi smell like it now, Sunlight?”" },
      { companionId: "xuanji", affection: -2, line: "“Mm. Honey is sweet because something else did the work, young man. We'll see what it costs you.”" },
      { companionId: "waner", affection: 4, line: "“You drank a cauldron, my saint~ I'm almost afraid to ask what you'll have for dessert.”" },
    ],
  },
  {
    flag: "mu_qingyang_exploited",
    title: "Mu Qingyang: Your Alchemist",
    ledger:
      "One line carved into its lip, and the cauldron may never again eat anything that breathes. Mu Qingyang brews for Cloudpeak now, on wages, at a furnace that answers to you, and believes it was his idea.",
    effects: { craftSpeed: 0.05, heartWard: -0.02 },
    effectText: "+5% crafting speed, −2% Heart Demon ward",
    reactions: [
      { companionId: "yaoling", affection: -6, strain: true, line: "*Her leaves curl shut.* “You kept it. The thing that was eating me. I know it can't eat anyone now... I can still hear it dreaming. Don't call me for the harvest, Sunlight. I'm going to sit in the rain for a while.”" },
      { companionId: "guwen", affection: -3, line: "“You've given my student a master instead of a cure. Hm. I'll be watching his pulse. And yours.”" },
      { companionId: "shenlian", affection: 4, line: "“The most productive furnace in the provinces under my roof? Child, I could kiss you. Possibly I will.”" },
      { companionId: "xiuyin", affection: -2, line: "“The cauldron's array is still open. It's still… hungry. Contained, I mean. Contained… mm.”" },
      { companionId: "qingcheng", affection: 3, line: "“An alchemist who believes he owes you his soul. My lord, that is a very fine receivable.”" },
    ],
  },

  // ch5_b6 · The First Great Correction
  {
    flag: "correction_shielded",
    title: "The Sentence Taken Standing",
    ledger:
      "You stood between the sky and your people and let Heaven's written lightning strike you. Your Golden Core formed scarred and stubborn, and everyone who watched remembers who stood in front.",
    effects: { heartWard: 0.05, breakBonus: 2, powerMult: -0.02 },
    effectText: "+5% Heart Demon ward, +2% breakthrough chance, −2% combat power",
    reactions: [
      { companionId: "linyue", affection: 6, line: "*She is bandaging your hands before the smoke clears.* “You just stood there and let it hit you. Hold still. Please, Senior Brother, hold still.”" },
      { companionId: "luchen", affection: 6, line: "“Big Brother {surname}! You took Heaven's lightning for us! I'm never… I'm never turning my sword on you, Script or no Script!”" },
      { companionId: "hanfeng", affection: 5, line: "“Commander.” *He drinks.* “That's the word. Don't make me say it twice. Heh.”" },
      { companionId: "qingxue", affection: 4, line: "“One: that was reckless. Two: it was correct. Three... I was standing behind you. I will not forget that, {name}.”" },
      { companionId: "huaqian", affection: 3, line: "“Stupid.” *A beat.* “...Brave. Stupid.”" },
    ],
  },
  {
    flag: "correction_devoured",
    title: "Heaven's Ink, Swallowed",
    ledger:
      "You swallowed Heaven's sentence whole and your Golden Core formed black-gold, with a word inside it no one else can read. The sky has not forgotten the taste of your defiance.",
    effects: { powerMult: 0.05, breakBonus: -1 },
    effectText: "+5% combat power, −1% breakthrough chance",
    reactions: [
      { companionId: "waner", affection: 6, line: "“You *ate* the sky's homework, my saint~ I have never been so delighted to be in the audience.”" },
      { companionId: "chilian", affection: 5, line: "“Boy, the last person I saw bite Heaven was my grandmother. She tore the sky. Don't you dare stop at a nibble.”" },
      { companionId: "xiewuyou", affection: 5, line: "“The Annals of Ash say: when Heaven sends a verdict, the wise man digests it. I may have written that just now, my lord.”" },
      { companionId: "shenlian", affection: 2, line: "“Open your mouth, child. Let me see your tongue. ...Iron and paper. You're quite mad. Come back tonight for a proper examination.”" },
      { companionId: "linyue", affection: -2, line: "“Your core... it's black inside, isn't it? I'm sorry. I'll just keep taking your pulse, if that's all right.”" },
    ],
  },
  {
    flag: "correction_inverted",
    title: "The Betrayal That Never Happened",
    ledger:
      "Heaven recorded a betrayal in your household that never happened. The companion it chose saw the strings, and became the most fiercely loyal soul in Cloudpeak.",
    effects: { heartWard: 0.03, skillXp: 0.03 },
    effectText: "+3% Heart Demon ward, +3% skill XP",
    reactions: [
      { companionId: "xiewuyou", affection: 6, line: "“Heaven moved a stone and you let it, then turned the whole corner of the board. My lord, I need to sit down.”" },
      { companionId: "qingcheng", affection: 5, line: "“Heaven paid for a betrayal and received a forged receipt. My lord, I've never been prouder of a fraud.”" },
      { companionId: "huaqian", affection: 3, line: "“Their strings. Your scissors. Good.”" },
      { companionId: "luchen", affection: -2, line: "“You let one of us walk the black thread to the end so Heaven would watch? ...It worked. I hate that it worked, Big Brother {surname}.”" },
      { companionId: "waner", affection: 4, line: "“A false betrayal, played straight to the last line~ Oh, I'm going to have that scene painted.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER VI · The Frost Crown
  // ===========================================================================
  // ch6_b3 · The Tomb of the Frost Emperor
  {
    flag: "frost_sword_sealed",
    title: "The Frost Emperor's Blade, Asleep",
    ledger:
      "You poured your own Qi into the tomb's seals and left the province-freezing sword asleep. Qin Haoran will find nothing beneath the glacier but ice.",
    effects: { heartWard: 0.03, huntDefense: 0.03 },
    effectText: "+3% Heart Demon ward, +3% hunting defence",
    reactions: [
      { companionId: "yingxue", affection: 5, line: "*She sniffs the air.* “Wind's turned. Most men I lead down there come back with their hands full. You came back with them cold. ...Big Cat.”" },
      { companionId: "lengshuang", affection: 4, line: "“We note that you left asleep a weapon that could have frozen Our throne.” *A pause.* “I note it.”" },
      { companionId: "qinshuang", affection: 2, line: "“You left a sword in a tomb?! ...Fine. It doesn't count as a win for HIM either.”" },
      { companionId: "ruoxi", affection: 3, line: "“Restraint. Rare. I counted it.”" },
    ],
  },
  {
    flag: "frost_sword_taken",
    title: "The Frost Emperor's Blade, Claimed",
    ledger:
      "The Frost Emperor's sword bit your palm, then bowed to you. Qin Haoran found an empty block of ice and a courteous note where his destiny should have been.",
    effects: { huntAttack: 0.05, heartWard: -0.02 },
    effectText: "+5% hunting attack, −2% Heart Demon ward",
    reactions: [
      { companionId: "yingxue", affection: 4, line: "“A courteous note. Ha. I'd have left a dead fox.”" },
      { companionId: "qinshuang", affection: 4, line: "“HA! He'll find a NOTE! That's forty-one losses avenged in one afternoon!”" },
      { companionId: "lengshuang", affection: -3, line: "“A blade that freezes provinces now hangs in a stranger's hall. We are... not reassured, Sect Master.”" },
      { companionId: "ruoxi", affection: 2, line: "“Good steel. Bad omen. Still good steel.”" },
    ],
  },
  {
    flag: "frost_sword_cracked",
    title: "A Flaw Only You Can See",
    ledger:
      "You left the Frost Emperor's blade where the hero expects to find it, with a fault no smith could ever find. His destined weapon will fail him at the moment you choose.",
    effects: { craftSpeed: 0.03, huntDefense: 0.02 },
    effectText: "+3% crafting speed, +2% hunting defence",
    reactions: [
      { companionId: "yingxue", affection: 3, line: "“Left the bait in the trap. Patient. I like patient, Big Cat.”" },
      { companionId: "qinshuang", affection: -2, line: "“That's not a fair duel. Is it? It doesn't count if it's not fair! ...Does it?”" },
      { companionId: "xiewuyou", affection: 4, line: "“A flaw placed in the opponent's strongest stone. The Annals of Ash call that 'the courteous ending', my lord.”" },
      { companionId: "lengshuang", affection: 2, line: "“A cracked sword meant for Our 'destined' consort. We cannot decide whether to thank you. We are leaning toward it.”" },
    ],
  },
  {
    flag: "ch6_sword_to_ying_xue",
    title: "The Doorkeeper's Sword",
    ledger:
      "You took the Frost Emperor's sword from his shade and laid it in the hands of the ranger who had kept his door alone for three winters. Ying Xue ranges ahead of your hunters with a blade that could freeze a province, and it was never yours to swing.",
    effects: { huntAttack: 0.03, huntDefense: 0.03, powerMult: -0.01 },
    effectText: "+3% hunting attack, +3% hunting defence, −1% combat power",
    reactions: [
      { companionId: "yingxue", affection: 7, line: "*She holds the hilt like it might bolt.* “Three winters on that door. Nobody ever asked who was cold.” *A sniff.* “...Wind's saying my name, Big Cat. Weird.”" },
      { companionId: "lengshuang", affection: 4, line: "“Our ranger now carries a blade that could freeze Our throne. We find We trust her with it more than any man the prophecy sent.” *A pause.* “I find it.”" },
      { companionId: "qinshuang", affection: 3, line: "“You gave it to HER?! Ha! My idiot cousin gets an empty block of ice and a ranger who can actually use the thing!”" },
      { companionId: "xiewuyou", affection: -2, line: "“A province-freezing blade, my lord, placed in a hand that is not yours to move. Generous. Unwise. ...Very generous.”" },
    ],
  },

  // ch6_b5 · The Destined Duel on the Frozen Lake
  {
    flag: "qin_haoran_released",
    title: "The Destined Consort, Unbetrothed",
    ledger:
      "You hauled Qin Haoran out of the frozen lake and let his borrowed fortune drift away on the wind. He went home a free man, engaged to no one, and the Snow Queen's prophecy died with his destiny.",
    effects: { heartWard: 0.04, breakBonus: 2 },
    effectText: "+4% Heart Demon ward, +2% breakthrough chance",
    reactions: [
      { companionId: "lengshuang", affection: 7, line: "*A long silence on the ice.* “We… I am engaged to no one. That has never been true in my life. ...That is all.” *It is not all; she is still standing there.*" },
      { companionId: "qinshuang", affection: 6, line: "“You pulled him OUT? ...Thanks. He's an idiot, but he's my idiot cousin. That's one I owe you. Don't tell anyone.”" },
      { companionId: "yingxue", affection: 3, line: "“Pulled the pup out of the water. Soft, Big Cat. Wind likes you for it.”" },
      { companionId: "ruoxi", affection: 3, line: "“Won the duel. Saved the loser. Two victories. I counted both.”" },
      { companionId: "yanfeiyan", affection: 2, line: "“Good to see a man pulled out of the ice for once, instead of left in it. Noted, carry on.”" },
    ],
  },
  {
    flag: "qin_haoran_harvested",
    title: "The Consort's Luck, Gathered",
    ledger:
      "As the lake took Qin Haoran's pride, you gathered his snapped destiny. He crawled out alive, ordinary and soaked, and you walked off the ice carrying a destined consort's luck.",
    effects: { powerMult: 0.04, huntHp: 0.03, heartWard: -0.02 },
    effectText: "+4% combat power, +3% hunting health, −2% Heart Demon ward",
    reactions: [
      { companionId: "qinshuang", affection: -6, strain: true, line: "*She doesn't shout. That's the worst part.* “He's my cousin. He was a cheat and an idiot and he was MINE to beat. You took it off him while he was drowning. ...Don't talk to me.”" },
      { companionId: "lengshuang", affection: 2, line: "“The prophecy that was meant to bind Us now sits in your dantian. We find this... acceptable. Do not boast of it.”" },
      { companionId: "yingxue", affection: 2, line: "“Took his luck while he was swimming. Cold, Big Cat. Effective. Cold.”" },
      { companionId: "ruoxi", affection: -1, line: "“He was down. You kept hitting. One point off.”" },
    ],
  },
  {
    flag: "qin_haoran_exploited",
    title: "The Life-Debt on the Ice",
    ledger:
      "You rescued your rival theatrically before the whole court, and the court wept at your grace. Qin Haoran's destiny still burns, sworn to you by a life-debt and pointed wherever you point it.",
    effects: { huntSpoils: 0.03, huntAttack: 0.03 },
    effectText: "+3% hunting spoils, +3% hunting attack",
    reactions: [
      { companionId: "lengshuang", affection: -5, strain: true, line: "“Kneel…” *She stops herself.* “The prophecy says We yield to that man. You did not end it. You kept it, on a leash, in Our own court, while Our people wept. That is all, Sect Master.”" },
      { companionId: "qinshuang", affection: 3, line: "“He owes YOU a life-debt now? Ha! I'm going to remind him every single day!”" },
      { companionId: "xiewuyou", affection: 5, line: "“A rescue staged for a weeping audience, and a hero's destiny on loan. My lord, the Frostveil court will be quoting you for a century.”" },
      { companionId: "yingxue", affection: -1, line: "“Lot of tears for a man who wasn't in danger long. Wind smells like theatre, Big Cat.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER VII · Ash and Iron
  // ===========================================================================
  // ch7_b4 · The Dugu Blood Trial
  {
    flag: "dugu_xue_tempered",
    title: "A Sword That Protects",
    ledger:
      "You fought Dugu Xue until dawn and never once struck to kill. The last blade of the Dugu Tomb has taken a new vow: ‘Again tomorrow.’",
    effects: { huntDefense: 0.04, heartWard: 0.02 },
    effectText: "+4% hunting defence, +2% Heart Demon ward",
    reactions: [
      { companionId: "duguxue", affection: 6, line: "“Never struck to kill. Insulting.” *She wipes her blade.* “...Again tomorrow.”" },
      { companionId: "yanming", affection: 4, line: "*Big laugh.* “A whole night of sword-work and not one of her blades broken? Sovereign, I could kiss you for the repair bill alone!”" },
      { companionId: "tieshan", affection: 4, line: "“Good fight. I'll make stew.”" },
      { companionId: "fengling", affection: 2, line: "“She cut my banner pole in half and still you couldn't make her bleed? Ha! Show me that guard sometime.”" },
    ],
  },
  {
    flag: "dugu_xue_blooded",
    title: "Blood to the Edge",
    ledger:
      "You and Dugu Xue bled to the edge of death and neither fell. She has found the only other person alive who speaks her language, and the Ashen Wastes heard her laugh for the first time.",
    effects: { huntAttack: 0.05, huntHp: -0.02 },
    effectText: "+5% hunting attack, −2% hunting health",
    reactions: [
      { companionId: "duguxue", affection: 8, line: "*Laughing, bleeding.* “By the Tomb. You speak it. You actually speak it.”" },
      { companionId: "yanming", affection: -3, line: "“You two nearly hammered each other into scrap! Some of us have to *mend* that, Sovereign!”" },
      { companionId: "tieshan", affection: -2, line: "“Two fools. ...I'll make extra stew.”" },
      { companionId: "fengling", affection: 4, line: "“Ha! That's the kind of courtship a war camp understands! Next time, sell tickets!”" },
      { companionId: "linyue", affection: -2, line: "*She sets your ribs without a word, which is worse than any word.*" },
    ],
  },
  {
    flag: "dugu_xue_intrigued",
    title: "The Deliberate Feint",
    ledger:
      "You let Dugu Xue nick your sleeve and bowed. She saw the feint at once, and now she follows you to learn what else you are hiding.",
    effects: { skillXp: 0.03, huntAttack: 0.02 },
    effectText: "+3% skill XP, +2% hunting attack",
    reactions: [
      { companionId: "duguxue", affection: 5, line: "“You lost on purpose. Nobody does that to me.” *Her eyes narrow.* “...Show me the rest.”" },
      { companionId: "yanming", affection: 3, line: "“Losing a duel on purpose to win a woman? That's a fold I've never seen in steel, Sovereign. I like it.”" },
      { companionId: "fengling", affection: 2, line: "“A man who loses on purpose is the most dangerous kind in a war camp. Ha! Keep him away from my banners.”" },
      { companionId: "xiewuyou", affection: 3, line: "“Sacrifice the first stone, take the whole corner. Elegant, my lord.”" },
      { companionId: "ruoxi", affection: -2, line: "“You threw a fight. I cannot respect that. ...I am trying.”" },
    ],
  },
  {
    flag: "ch7_dugu_xue_page_read",
    title: "The Page She Was Written On",
    ledger:
      "You never drew; you showed Dugu Xue the page where a hundred cousins were written in as kindling and her name sat in the margin as Duan Lie's prize. She pointed her sword at the sky, and somewhere above the clouds the Script noticed it was being aimed at.",
    effects: { huntAttack: 0.03, breakBonus: 2, heartWard: -0.02 },
    effectText: "+3% hunting attack, +2% breakthrough chance, −2% Heart Demon ward",
    reactions: [
      { companionId: "duguxue", affection: 7, line: "“A hundred cousins. Kindling.” *She does not look away from the sky.* “...Not you. That one.”" },
      { companionId: "tieshan", affection: 4, line: "“Showed her the page. Didn't make her choose. Good.” *He stirs the pot.* “Stew's on.”" },
      { companionId: "fengling", affection: 3, line: "“She's pointing her sword at the SKY? Ha! Now that's a war I'd raise banners for!”" },
      { companionId: "xiewuyou", affection: 4, line: "“You did not take the stone, my lord. You showed it the board, and it chose its own side.”" },
      { companionId: "linyue", affection: -2, line: "“You showed her a hundred cousins dying on paper, and she didn't cry... Someone should be with her when she does, Senior Brother.”" },
    ],
  },

  // ch7_b5 · The Field of Empty Banners
  {
    flag: "duan_lie_released",
    title: "The War-God Taught to Farm",
    ledger:
      "The war-god's bronze thread uncoiled and ten thousand remembered battles finally rested. Duan Lie, a young man again, went off to learn what people do when there is no war.",
    effects: { heartWard: 0.04, gatherSpeed: 0.03 },
    effectText: "+4% Heart Demon ward, +3% gathering speed",
    reactions: [
      { companionId: "tieshan", affection: 6, line: "“Farming. Good. I'll send him seeds.” *A rare pause.* “Well done, little brother.”" },
      { companionId: "yanfeiyan", affection: 5, line: "“Ten thousand soldiers home, and no graves dug. How many? ...None. Noted. Brother, I've nothing to carry on with.”" },
      { companionId: "yanming", affection: 3, line: "“A war-god with a hoe! I'll forge him a good one. First plough I've made in years, Sovereign.”" },
      { companionId: "fengling", affection: -2, line: "“You sent the god of war to plough a field? I had a whole victory speech ready. Ha. Fine.”" },
      { companionId: "duguxue", affection: -1, line: "“Wasted opponent.”" },
    ],
  },
  {
    flag: "duan_lie_harvested",
    title: "Duan Lie: Harvested",
    ledger:
      "You took back the war-god's borrowed battles, every victory the Script bought with someone's son, and kept them: Cloudpeak has a sky to fight. He knelt, mortal and alive and lighter than he had been since seventeen, on a field of dropped flags.",
    effects: { powerMult: 0.04, huntAttack: 0.04, heartWard: -0.03 },
    effectText: "+4% combat power, +4% hunting attack, −3% Heart Demon ward",
    reactions: [
      { companionId: "fengling", affection: 7, line: "*She watches you with open hunger.* “We… I have taken twelve banners and never once wanted to kneel. Do that again where I can see.”" },
      { companionId: "tieshan", affection: -5, strain: true, line: "*He looks at the kneeling boy a long time.* “Heaven wrote me dying to shield him. Didn't want that. Didn't want this either. ...No stew tonight, Sect Master.”" },
      { companionId: "duguxue", affection: 3, line: "“Strong ate strong. Fair.”" },
      { companionId: "yanfeiyan", affection: -2, line: "“He's kneeling in an empty field with nobody to feed. I know that look, my lord. Noted.”" },
      { companionId: "yanming", affection: -2, line: "“You quenched him in one breath, Sovereign. Steel quenched that fast cracks. Be careful what cracks in you.”" },
    ],
  },
  {
    flag: "duan_lie_exploited",
    title: "The War-God's Oath",
    ledger:
      "Duan Lie swore his sword to Cloudpeak for a war against the sky that used him, never noticing that you chose his battlefield first. Your hunters march with a war-god's memory behind them.",
    effects: { huntAttack: 0.03, huntDefense: 0.03 },
    effectText: "+3% hunting attack, +3% hunting defence",
    reactions: [
      { companionId: "fengling", affection: 3, line: "“You took the war-god as your general? We were going to do that! ...Ha! Well played.”" },
      { companionId: "yanfeiyan", affection: 3, line: "“A general who's lost his war knows how to keep an army fed. Noted, carry on.”" },
      { companionId: "xiewuyou", affection: 5, line: "“Feng Ling turned the banners; you turned the god. Two moves, one game, my lord.”" },
      { companionId: "duguxue", affection: 2, line: "“Now I can fight him in the yard. Every morning.”" },
      { companionId: "tieshan", affection: -1, line: "“Gave him a new war. Better than none, maybe. I'll keep his shield-side.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER VIII · The Velvet Throne
  // ===========================================================================
  // ch8_b3 · The Ghost Bride's Lantern
  {
    flag: "lantern_souls_freed",
    title: "A Thousand Lights over the Abyss",
    ledger:
      "Every soul the Script killed off the page rose from Shu Yao's lantern like a festival. The Cloudpeak disciple who waited ten thousand years to apologise finally went on, and the ghost bride wept for the first time in four centuries.",
    effects: { heartWard: 0.06, powerMult: -0.02 },
    effectText: "+6% Heart Demon ward, −2% combat power",
    reactions: [
      { companionId: "shuyao", affection: 8, line: "*Every lantern in the hall glows at once.* “If it please you... this one has nothing left to keep. She would like to stay anyway.”" },
      { companionId: "luchen", affection: 6, line: "“He didn't raise his sword against you, and now he's free. Big Brother {surname}, I'm not crying, it's the smoke!”" },
      { companionId: "linyue", affection: 5, line: "“Girls who died so a hero could grieve... I was meant to be one of them. Thank you for letting them go.”" },
      { companionId: "meiying", affection: 3, line: "*Plain, quiet.* “She wept. Four hundred years, and I never once made her weep the good way. ...Thank you, little villain.”" },
      { companionId: "yemo", affection: -1, line: "“We had grown used to the light in that hall. How sentimental of you.”" },
    ],
  },
  {
    flag: "lantern_souls_devoured",
    title: "The Debt of the Erased",
    ledger:
      "A thousand erased souls poured their grievance against the Script into you, every page that killed them, sealed in your soul like an indictment to be read aloud before the pen that wrote it. Your soul darkened and widened with their witness, and the lantern hall of the Velvet Abyss stands quiet.",
    effects: { powerMult: 0.04, qiMult: 0.02, heartWard: -0.04 },
    effectText: "+4% combat power, +2% idle Qi, −4% Heart Demon ward",
    reactions: [
      { companionId: "shuyao", affection: 5, line: "“Dangerous. Hungry. This one has always liked that in a man.” *Softer:* “If it please you, do not tell the fox.”" },
      { companionId: "luchen", affection: -6, strain: true, line: "*Formal and stiff.* “He waited ten thousand years to say sorry to you, Sect Master, and you asked him to wait longer. I know why. I need to train alone for a while.”" },
      { companionId: "linyue", affection: -4, line: "“Those girls only wanted to rest, and you asked them to stay and bear witness... I know it's just. I'm sorry. I can't look at you right now, Senior Brother.”" },
      { companionId: "yanluo", affection: 4, line: "“A just sentence, carried out. They hated the court that condemned them; you gave their hatred a ledger. My compliments.”" },
      { companionId: "meiying", affection: -2, line: "“Darling liar, she likes you *more* for it. I am trying very hard to forgive that.”" },
    ],
  },
  {
    flag: "lantern_souls_sworn",
    title: "The Unseen Witnesses",
    ledger:
      "The dead swore themselves to Cloudpeak. By the next moon you had ears in every graveyard of the Nine Provinces, and Shu Yao keeps the ledger of what they hear.",
    effects: { skillXp: 0.03, huntSpoils: 0.03 },
    effectText: "+3% skill XP, +3% hunting spoils",
    reactions: [
      { companionId: "shuyao", affection: 6, line: "“A ledger of the dead, and this one keeps it. It is the first gift she has been given that she can use.”" },
      { companionId: "qingcheng", affection: 5, line: "“Informants who need no pay, no sleep and no cover story. My lord, I'm in love with the margins.”" },
      { companionId: "sutang", affection: 3, line: "“Gossip from GRAVEYARDS?! Between you and me, I'm a little jealous.”" },
      { companionId: "luchen", affection: -2, line: "“They waited ten thousand years, and you gave them... a job? I suppose that's not nothing, Big Brother {surname}.”" },
      { companionId: "yanluo", affection: 2, line: "“Witnesses who cannot be bribed. Every court should be so fortunate.”" },
    ],
  },
  {
    flag: "ch8_lantern_names_restored",
    title: "A Thousand Names Restored",
    ledger:
      "You sat with Shu Yao through the night and read every erased light its own name, and Cloudpeak's scribes wrote each one back into the annals beside the page the Script tore out. By dawn a thousand people existed again, the first of them in your own hand, and the long night of reading left you a little slower to strike.",
    effects: { heartWard: 0.04, skillXp: 0.03, powerMult: -0.02 },
    effectText: "+4% Heart Demon ward, +3% skill XP, −2% combat power",
    reactions: [
      { companionId: "shuyao", affection: 8, line: "“This one carried them for four hundred years and never knew half their names.” *The lantern trembles in her hands.* “You knew every one. If it please you, let her hold the ink.”" },
      { companionId: "luchen", affection: 6, line: "“His name went in first, in your hand. Big Brother {surname}, I copied it out too. I wanted mine to sit beside yours.”" },
      { companionId: "sutang", affection: 4, line: "“A thousand names by dawn! Between you and me, I read every one over your scribes' shoulders. Somebody ought to say them more than once.”" },
      { companionId: "yanluo", affection: 3, line: "“A wrongful erasure, struck from the record and the names restored. The proper remedy. My compliments to the clerk.”" },
      { companionId: "yemo", affection: -2, line: "“A thousand names in the annals that Our court found it convenient to forget. We will be answering their grandchildren's petitions for a century.”" },
    ],
  },

  // ch8_b5 · The Coup at the Eclipse
  {
    flag: "ye_xuan_released",
    title: "A Young Man Given His Name",
    ledger:
      "Ye Xuan's stolen destiny burned away and left a young man with his own name. Empress Ye Mo, who was ready to kill him, offered him a seat at her table instead.",
    effects: { heartWard: 0.03, breakBonus: 3 },
    effectText: "+3% Heart Demon ward, +3% breakthrough chance",
    reactions: [
      { companionId: "yemo", affection: 4, line: "“We were going to kill him. Now We must learn his favourite dish. You have made Our evening very tiresome, and I… thank you.”" },
      { companionId: "meiying", affection: 3, line: "“He's still writing poems to my mirror, darling liar. Now at least they're his own poems.”" },
      { companionId: "shuyao", affection: 3, line: "“A boy who was raised as a lantern for someone else's fire. This one is glad he may simply be a boy.”" },
      { companionId: "yanluo", affection: -1, line: "“A sentence commuted. Unusual. I will file it.”" },
      { companionId: "xiewuyou", affection: -2, line: "“A forged weapon released into the wild, my lord. Mercy is a move with no follow-up.”" },
    ],
  },
  {
    flag: "ye_xuan_harvested",
    title: "A Bloodline Drunk in One Breath",
    ledger:
      "You drank a bloodline Heaven spent nineteen years growing. The Velvet Abyss bowed: not to its Empress, not to the boy, but to the guest who walked out of the eclipse carrying their fortune.",
    effects: { qiMult: 0.04, powerMult: 0.03, heartWard: -0.03 },
    effectText: "+4% idle Qi, +3% combat power, −3% Heart Demon ward",
    reactions: [
      { companionId: "yemo", affection: -3, line: "“My court bowed to you. In my throne room. We will be thinking about that for some centuries.”" },
      { companionId: "yanluo", affection: 5, line: "“A clean execution without a blade. My compliments to the headsman.”" },
      { companionId: "meiying", affection: 4, line: "“Darling liar, you just stole a whole court's knees. Teach me.”" },
      { companionId: "shuyao", affection: 2, line: "“The hall bowed and this one bowed with it. She did not mean to. She is not sorry.”" },
      { companionId: "waner", affection: 4, line: "“The whole Abyss on its knees, and you didn't even raise your voice~ I'm keeping this memory forever.”" },
    ],
  },
  {
    flag: "ye_xuan_exploited",
    title: "Two Rulers, One Guest",
    ledger:
      "You brokered a peace in which Ye Xuan wears a prince's crown and Ye Mo keeps her throne, and both owe you everything. The Velvet Abyss has two rulers now, and one guest whose letters they both answer first.",
    effects: { huntSpoils: 0.04, gatherSpeed: 0.03 },
    effectText: "+4% hunting spoils, +3% gathering speed",
    reactions: [
      { companionId: "yemo", affection: 2, line: "“We owe you everything. How novel. I find I don't hate it.”" },
      { companionId: "meiying", affection: 5, line: "“Two crowns, one leash, and both of them thanking you for it. Little villain, I'm almost jealous of my own throne room.”" },
      { companionId: "xiewuyou", affection: 6, line: "“Two kings on one board, both in your debt. My lord, this is the position I dreamed of in exile.”" },
      { companionId: "qingcheng", affection: 4, line: "“Two debtors who will never compare notes. A beautiful structure, my lord.”" },
      { companionId: "yanluo", affection: 1, line: "“Two masters to serve. I'll need a second ledger.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER IX · The Upper Tribunal
  // ===========================================================================
  // ch9_b5 · The Saint-Son
  {
    flag: "jiang_wuya_released",
    title: "The Saint-Son Reads the Ledger",
    ledger:
      "You defeated Heaven's final hero without humiliating him and gave him Qingcheng's ledger. Jiang Wuya read his grandfather's crimes on his knees and let his destiny go himself.",
    effects: { heartWard: 0.04, breakBonus: 3 },
    effectText: "+4% Heart Demon ward, +3% breakthrough chance",
    reactions: [
      { companionId: "shenyi", affection: 7, line: "“This one requests permission to sit down.” *She does, abruptly.* “He let it go himself. You let him. That is the most honourable thing this Hall has ever seen.”" },
      { companionId: "qingcheng", affection: 5, line: "“My ledger, read at last by the one man who most needed it. My lord, I'm going to weep, and I'm charging you for the silk.”" },
      { companionId: "lingxiao", affection: 4, line: "“Report: enemy disarmed, honour intact, truth delivered. Well fought, Sovereign.”" },
      { companionId: "huaqing", affection: 3, line: "“I would have had him executed for less. I'm told that is why no one brings me ledgers.”" },
      { companionId: "moqing", affection: 3, line: "“The brightest star in the Tribunal's sky, young master, and you let it choose its own fall. That is rare weather.”" },
    ],
  },
  {
    flag: "jiang_wuya_harvested",
    title: "Heaven's Final Hero, Harvested",
    ledger:
      "The destiny Heaven spent three generations growing came away in your hand like ripe fruit. The Jade Hall went silent, and somewhere above it a pen scratched in anger.",
    effects: { powerMult: 0.05, qiMult: 0.03, breakBonus: -2 },
    effectText: "+5% combat power, +3% idle Qi, −2% breakthrough chance",
    reactions: [
      { companionId: "shenyi", affection: -6, strain: true, line: "*Her composure cracks.* “He believed every word he said about justice. He was wrong about everything, and he still deserved to keep himself. This one asks to be excused.”" },
      { companionId: "lingxiao", affection: -3, line: "“Report: one Saint-Son, emptied. I drilled beside that boy. Permission not to discuss it.”" },
      { companionId: "huaqing", affection: 2, line: "“Three generations of the Patriarch's investment, gone in one breath. I confess I enjoyed his face.”" },
      { companionId: "qingcheng", affection: 3, line: "“The Patriarch's heir, written off in full. My lord, I've been waiting since I was sixteen to see that line closed.”" },
      { companionId: "xiewuyou", affection: 5, line: "“Heaven's final hero, and you took him like a stone off the board. The pen is angry, my lord. Good.”" },
    ],
  },
  {
    flag: "jiang_wuya_exploited",
    title: "The Halo Turned on the Patriarch",
    ledger:
      "You lost the duel by a hair, gracefully, and then showed the victorious Saint-Son what his grandfather had done. Heaven's own hero now does your work in the Upper Citadel.",
    effects: { gatherSpeed: 0.04, skillXp: 0.02 },
    effectText: "+4% gathering speed, +2% skill XP",
    reactions: [
      { companionId: "shenyi", affection: -3, line: "“You lost on purpose before the whole Hall so he would trust you. This one does not know how to feel about a lie that ends in the truth.”" },
      { companionId: "xiewuyou", affection: 6, line: "“Lose the duel, win the war, and let the hero carry your banner thinking it is his. My lord, I am writing this one down.”" },
      { companionId: "qingcheng", affection: 4, line: "“The Saint-Son, aimed at his own grandfather. My lord, that is the best use anyone has ever made of my ledgers.”" },
      { companionId: "huaqing", affection: 3, line: "“You let the boy win and the grandfather lose. Efficient. I would have done the same, slower.”" },
      { companionId: "lingxiao", affection: 1, line: "“Unorthodox tactics. Effective. I will not include them in the manual.”" },
    ],
  },
  {
    flag: "ch9_wuya_bride",
    title: "The Bride Answered",
    ledger:
      "You bowed to Shen Yi and stepped back, and the bride the Script wrote to adore its final hero beat him in eleven strokes before all the heavens. His halo guttered out on the floor of the Jade Hall, and when she offered him her hand, he took it.",
    effects: { breakBonus: 2, huntAttack: 0.03, powerMult: -0.01 },
    effectText: "+2% breakthrough chance, +3% hunting attack, −1% combat power",
    reactions: [
      { companionId: "shenyi", affection: 8, line: "“This one was written to adore him. She answered him instead, in eleven strokes.” *She sheathes her sword with great care.* “No one has ever stepped aside for her before.”" },
      { companionId: "lingxiao", affection: 4, line: "“Report: Saint-Son defeated by his own intended, eleven strokes, no wasted motion. That goes in the manual.”" },
      { companionId: "huaqing", affection: 4, line: "“The bride declined the Patriarch's heir with a sword. I have waited three thousand years to see a woman refuse that family properly.”" },
      { companionId: "moqing", affection: 3, line: "“His star guttered the moment she drew, young master. No destiny survives the woman written to love it saying no.”" },
      { companionId: "xiewuyou", affection: -2, line: "“The decisive stone, my lord, and you handed it to another player. It won. I still dislike not seeing your hand on it.”" },
    ],
  },

  // ch9_b6 · The First Disciple
  {
    flag: "cang_released",
    title: "The First Disciple Grows Old",
    ledger:
      "You broke the bargain instead of the man. Patriarch Cang's ten thousand borrowed years left him in a breath, and he died an hour later holding your sleeve, only your student.",
    effects: { heartWard: 0.05, breakBonus: 2 },
    effectText: "+5% Heart Demon ward, +2% breakthrough chance",
    reactions: [
      { companionId: "lingxiao", affection: 5, line: "“He died an old man, not a tyrant. Report ends.” *He salutes the stopped clocks, and does not explain why.*" },
      { companionId: "huaqing", affection: 4, line: "“I have waited a very long time for that man to die. I did not expect to be sad. Don't mention it.”" },
      { companionId: "moqing", affection: 4, line: "“Every star has its season, young master. His was overdue. You gave him one more hour of spring.”" },
      { companionId: "shenyi", affection: 4, line: "“This one saw him hold your sleeve. Like a child. ...She would like to light incense for him, if you permit.”" },
      { companionId: "xiewuyou", affection: -2, line: "“A ten-thousand-year asset, released for one hour of sentiment, my lord. ...It was a very good hour.”" },
    ],
  },
  {
    flag: "cang_devoured",
    title: "Ten Thousand Years, Taken Back",
    ledger:
      "You took back every year the Script paid your first disciple, with interest. He crumbled to dust among his stopped clocks, and your soul grew heavy with ten millennia of stolen time.",
    effects: { qiMult: 0.05, tapQiMult: 0.03, heartWard: -0.04 },
    effectText: "+5% idle Qi, +3% meditation Qi, −4% Heart Demon ward",
    reactions: [
      { companionId: "xiewuyou", affection: 5, line: "“Debt recovered, with interest. The Annals of Ash call that justice, my lord. I call it beautiful.”" },
      { companionId: "qingcheng", affection: 4, line: "“Ten thousand years of theft, settled in one sitting. My lord, I have never seen a cleaner audit.”" },
      { companionId: "lingxiao", affection: -4, line: "“He was a tyrant. He was also an old man begging. Report ends, Sovereign.”" },
      { companionId: "huaqing", affection: 2, line: "“Dust. After everything, dust. Good.”" },
      { companionId: "moqing", affection: -3, line: "“Ten thousand years of stolen time weighs on the stars too, young master. Walk carefully under them.”" },
    ],
  },
  {
    flag: "cang_kept",
    title: "The Penitent Patriarch",
    ledger:
      "Patriarch Cang keeps his throne and his title, and you hold the leash the Script once held. The Upper Tribunal's first verdict in your hand reversed every Correction he ever signed, and he will spend his stolen years undoing his own work, one ruling at a time.",
    effects: { gatherSpeed: 0.04, craftSpeed: 0.04, heartWard: -0.02 },
    effectText: "+4% gathering speed, +4% crafting speed, −2% Heart Demon ward",
    reactions: [
      { companionId: "lingxiao", affection: -6, strain: true, line: "“I defected from that man's army. I brought you his order for my own death. And you left him on his throne. Permission to withdraw, Sovereign. I need to think about whose marshal I am.”" },
      { companionId: "huaqing", affection: -5, strain: true, line: "*Crisp.* “You kept my enemy and called him a tool. I'd have done the same; that is what I can't forgive. Don't come to the Cloud Throne this month.”" },
      { companionId: "qingcheng", affection: 5, line: "“The Tribunal, held in trust and unaware of its trustee. My lord, that is the most beautiful contract I've ever read.”" },
      { companionId: "xiewuyou", affection: 6, line: "“You did not take the throne, my lord. You took the hand that moves it. The Annals of Ash have no word for this; I shall invent one.”" },
      { companionId: "shenyi", affection: -2, line: "“He still sits where he sat when he sent us to die. This one will bow to him, because you ask it. She will not like it.”" },
    ],
  },
  {
    flag: "ch9_cang_confessed",
    title: "The Verdict Read Aloud",
    ledger:
      "You put the verdict scroll back in your first disciple's hands, and for three days Cang read the Script's crimes and his own to two hundred judges. The Tribunal dissolved itself on the fourth, his bargain let go, and he walked down the stair a mortal to rebuild what his heroes burned; of his stolen years, you kept none.",
    effects: { heartWard: 0.04, gatherSpeed: 0.03, qiMult: -0.02 },
    effectText: "+4% Heart Demon ward, +3% gathering speed, −2% idle Qi",
    reactions: [
      { companionId: "qingcheng", affection: 6, line: "“Every bargain, in his own voice, before his own judges. My lord, I spent ten years building that ledger, and he read it better than I ever could.”" },
      { companionId: "lingxiao", affection: 5, line: "“Report: the Tribunal dissolved by its own vote. The marshal has no enemy army left.” *He almost smiles.* “Requesting new orders, Sovereign. Gladly.”" },
      { companionId: "shenyi", affection: 4, line: "“He read until his voice broke, and kept reading. This one did not think he had it in him. She would like to help him rebuild one village, if you permit.”" },
      { companionId: "huaqing", affection: -5, strain: true, line: "*Crisp.* “Three days of reading, and he walks down the stair to lay bricks. I sat beside that man for three thousand years. Don't come to the Cloud Throne until I've decided what that was worth.”" },
      { companionId: "xiewuyou", affection: -2, line: "“The whole Tribunal, swept off the board, my lord, when you could have held it. A board swept clean is a board nobody plays on.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER X · The Starfall Oracle
  // ===========================================================================
  // ch10_b2 · Daughter of Destiny
  {
    flag: "xing_lan_unbound",
    title: "The Golden Chain Cut",
    ledger:
      "Heaven's Daughter of Destiny is no one's heroine now. For the first time in five centuries Xing Lan grows a day older each day, and the Script has lost its favourite character.",
    effects: { heartWard: 0.05, skillXp: 0.02 },
    effectText: "+5% Heart Demon ward, +2% skill XP",
    reactions: [
      { companionId: "xinglan", affection: 8, line: "“I…” *She stops; she didn't know the end of that sentence.* “...One day older. I'm going to be insufferable about birthdays.”" },
      { companionId: "moqing", affection: 6, line: "“Five hundred springs I watched her not grow older. Tomorrow I'll get to see her one day older. Thank you, young master.”" },
      { companionId: "qingmo", affection: 4, line: "“Strictly speaking, the record must now include her age. I have never been so glad to amend a footnote.”" },
      { companionId: "huaqing", affection: 3, line: "“She asked me once what I'd do if I were free. I'll finally get to hear her answer.”" },
    ],
  },
  {
    flag: "xing_lan_harvested",
    title: "The Brightest Fortune, Given",
    ledger:
      "With her blessing, you took the brightest destiny the Script ever wrote. Xing Lan is a free woman with a sharp tongue, and you carry Heaven's favourite fortune.",
    effects: { qiMult: 0.05, powerMult: 0.03, heartWard: -0.02 },
    effectText: "+5% idle Qi, +3% combat power, −2% Heart Demon ward",
    reactions: [
      { companionId: "xinglan", affection: 5, line: "“Don't thank me. I've wanted to throw that draft into a fire for five centuries. You were simply the right fire.”" },
      { companionId: "moqing", affection: -3, line: "“She gave it gladly; I know. I still taught her to read those stars, young master, and now they shine on you.”" },
      { companionId: "qingmo", affection: 1, line: "“The record will say she gave it freely. The record will be correct. I will still add a footnote.”" },
      { companionId: "xiewuyou", affection: 3, line: "“Heaven's favourite fortune, handed over with a smile. My lord, no one in history has been given a better gift.”" },
      { companionId: "waner", affection: 4, line: "“Heaven's own darling hands you her whole destiny and asks for nothing? My saint, I'm green with envy~”" },
    ],
  },
  {
    flag: "xing_lan_allied",
    title: "Two Readers, One Script",
    ledger:
      "Xing Lan keeps her golden thread and her place in Heaven's favour, and uses both to lie to it on your behalf. The Script's beloved heroine is your co-conspirator.",
    effects: { breakBonus: 3, gatherSpeed: 0.02 },
    effectText: "+3% breakthrough chance, +2% gathering speed",
    reactions: [
      { companionId: "xinglan", affection: 6, line: "“Two readers. One Script. I've already rewritten your next three chapters in the margin. Don't look, it's a draft.”" },
      { companionId: "qingmo", affection: 3, line: "“The two of you, editing Heaven by candlelight. Strictly speaking, I should report this. I will instead take notes.”" },
      { companionId: "moqing", affection: 2, line: "“She'll lie to the stars and the stars will believe her. I taught her that by accident, young master.”" },
      { companionId: "xiewuyou", affection: 5, line: "“A double agent in Heaven's own heart. My lord, the board has never been this beautiful.”" },
      { companionId: "huaqing", affection: 2, line: "“Heaven's favourite, lying to Heaven for you. Even I would not have dared to ask her.”" },
    ],
  },
  {
    flag: "ch10_xing_lan_ended",
    title: "The Saintess Written Out",
    ledger:
      "Before the whole Starfall Court the villain of Cloudpeak struck down Heaven's beloved Saintess, and the Script wrote her last page and closed her book. Xing Lan climbed out of her own tomb that night, one day older and entirely unwatched, and the world added one more murder to your name.",
    effects: { skillXp: 0.03, breakBonus: 2, heartWard: -0.02 },
    effectText: "+3% skill XP, +2% breakthrough chance, −2% Heart Demon ward",
    reactions: [
      { companionId: "xinglan", affection: 7, line: "“I attended my own funeral. The eulogy was dreadful; I'd have cut the second half.” *She is one day older and cannot stop smiling about it.* “Thank you for killing me so considerately.”" },
      { companionId: "qingmo", affection: 4, line: "“Strictly speaking, I recorded her death in ordinary ink. It will fade within the year. She, I am told, will not.”" },
      { companionId: "waner", affection: 5, line: "“You murdered Heaven's darling before her whole court, and she came to the funeral in a veil~ My saint, that is the best second act I've ever seen.”" },
      { companionId: "huaqing", affection: 2, line: "“A staged death. I've arranged several. Never one the corpse enjoyed quite so much.”" },
      { companionId: "moqing", affection: -5, strain: true, line: "“I heard the stars dim, young master, and I believed them. For one whole night I mourned her. Forgive an old man if he needs some days before he stops hearing it.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER XI · Crimson Eclipse
  // ===========================================================================
  // ch11_b3 · Matriarch Chi Yue
  {
    flag: "chiyue_pact_free",
    title: "The Rebel's Promise, Renewed",
    ledger:
      "You promised Matriarch Chi Yue to free every fate, hers included, and she opened the road. Chi Lian took her grandmother's hand for the first time in three centuries.",
    effects: { heartWard: 0.05, huntDefense: 0.03 },
    effectText: "+5% Heart Demon ward, +3% hunting defence",
    reactions: [
      { companionId: "chilian", affection: 8, line: "*Steam rises off her cheeks; she claims it is the springs.* “Boy. Don't look at me. ...Thank you for making her laugh like that.”" },
      { companionId: "chiyue", affection: 5, line: "“Fool. I made the same promise once, boy. Let's see if you keep it better than I did.”" },
      { companionId: "xinglan", affection: 4, line: "“Every fate, freed. I've read that line in a thousand drafts and never once seen it kept. Keep it.”" },
      { companionId: "yemo", affection: 2, line: "“She told me thrones are only chairs. Now she's helping you burn the furniture. How very like the two of you.”" },
      { companionId: "waner", affection: -2, line: "“Freedom for everyone? Even the audience? You'll ruin the theatre, my saint~”" },
    ],
  },
  {
    flag: "chiyue_pact_feast",
    title: "Chi Yue's Pact: The Reckoning",
    ledger:
      "You promised the oldest rebel in the world the hand that wrote her daughter's death; you keep the pen. Chi Yue opened the road and follows you up it, as hungry as the day she tore the sky.",
    effects: { powerMult: 0.05, huntAttack: 0.03, heartWard: -0.03 },
    effectText: "+5% combat power, +3% hunting attack, −3% Heart Demon ward",
    reactions: [
      { companionId: "chiyue", affection: 8, line: "“At last, someone honest.” *Her laughter shakes the Abyss.* “Boy, I haven't been this hungry in thirty thousand years.”" },
      { companionId: "chilian", affection: -6, strain: true, line: "*The steam goes cold.* “You promised Grandmother the hand that wrote my mother into the Eclipse. I wanted it too, boy. But she'll climb after it the way Mother did. Leave me alone with the springs for a while.”" },
      { companionId: "yemo", affection: 3, line: "“Thrones are only chairs, she told me once. Now she wants the whole table. How very like her. How very like you.”" },
      { companionId: "xinglan", affection: -2, line: "“You're bargaining with the author's corpse before you've reached the last page. Bad habit. Effective. Bad habit.”" },
      { companionId: "waner", affection: 5, line: "“A feast with the woman who tore the sky~ My saint, save me a seat at the head of the table.”" },
    ],
  },
  {
    flag: "chiyue_pact_pen",
    title: "The Pen, Promised in Bad Faith",
    ledger:
      "You promised Chi Yue the pen and let her believe you. She saw the lie, laughed in delight, and opened the road to watch how this ends.",
    effects: { skillXp: 0.03, breakBonus: 2 },
    effectText: "+3% skill XP, +2% breakthrough chance",
    reactions: [
      { companionId: "chiyue", affection: 4, line: "“You're lying, and you're good at it. Boy, I'll enjoy watching you try.”" },
      { companionId: "chilian", affection: 2, line: "“You lied to her face and she *laughed*. Nobody's made her laugh in three hundred years. I don't know whether to slap you or kiss you, boy.”" },
      { companionId: "xiewuyou", affection: 6, line: "“To bluff the oldest player at the table, and have her enjoy losing. My lord, I am in awe.”" },
      { companionId: "xinglan", affection: 3, line: "“You promised her the pen in the exact tone the Script uses for prophecies. I noticed. She noticed. Delicious.”" },
      { companionId: "meiying", affection: 4, line: "“Lying to the oldest liar in creation. Darling liar, I'm swooning.”" },
    ],
  },

  // ch11_b5 · The Hero of Ten Thousand Fates
  {
    flag: "echoes_released",
    title: "An Impossible Spring",
    ledger:
      "Eight destinies fell on the Nine Provinces as a gentle, impossible spring. Somewhere below, eight young men who were once heroes looked up at the same moment and felt free.",
    effects: { heartWard: 0.05, gatherSpeed: 0.04 },
    effectText: "+5% Heart Demon ward, +4% gathering speed",
    reactions: [
      { companionId: "linyue", affection: 6, line: "“Lin Feng wrote to me. He said he woke up and wasn't angry any more... he doesn't know why. I do, {name}.”" },
      { companionId: "qinshuang", affection: 4, line: "“My idiot cousin wrote that he 'feels free' and wants a rematch. A FAIR one. That's forty-two, and it'll count!”" },
      { companionId: "yunxi", affection: 5, line: "“The springs of Azure Mist ran warm this morning, Sect Master, the way they did when the Lin children were small. I think you know why.”" },
      { companionId: "shenyi", affection: 4, line: "“Jiang Wuya was among them. This one hopes he has a quiet spring.”" },
      { companionId: "moqing", affection: 3, line: "“Eight stars set on their own, young master. I took off my blindfold to watch.”" },
    ],
  },
  {
    flag: "echoes_harvested",
    title: "The Last Sentence, Devoured",
    ledger:
      "You took all eight destinies at once and understood, for a moment, why the Scribe loved its heroes. Then they were simply yours, and the Script had no sentence left to write against you.",
    effects: { powerMult: 0.06, qiMult: 0.04, heartWard: -0.04 },
    effectText: "+6% combat power, +4% idle Qi, −4% Heart Demon ward",
    reactions: [
      { companionId: "moqing", affection: -5, strain: true, line: "“I watched those eight stars rise, young master. I hoped to see them set on their own. Forgive an old man for keeping his blindfold on tonight.”" },
      { companionId: "linyue", affection: -4, line: "“My brother's star was in there... I know it was only an echo. I keep telling myself it was only an echo.”" },
      { companionId: "chiyue", affection: 6, line: "“Eight heroes in one swallow. Boy, I tore the sky and never ate that well.”" },
      { companionId: "waner", affection: 6, line: "“Every hero in one body, and that body is yours~ My saint, this is the finale I was promised.”" },
      { companionId: "fengling", affection: 4, line: "“Ha! The war-god's in there somewhere. We've finally conquered him properly!”" },
      { companionId: "xinglan", affection: -1, line: "“That was Heaven's best sentence. I hated it. I still wanted to see how it scanned.”" },
    ],
  },
  {
    flag: "echoes_exploited",
    title: "The Echo Guard",
    ledger:
      "Heaven's perfect heroes kneel to you, still perfect, now unwritten. Wherever you march, the Script's own last sentence goes ahead of you carrying your banner.",
    effects: { huntDefense: 0.05, huntAttack: 0.03 },
    effectText: "+5% hunting defence, +3% hunting attack",
    reactions: [
      { companionId: "xiewuyou", affection: 6, line: "“The opponent's finest pieces, recaptured and set in your own formation. My lord, I have nothing left to teach anyone.”" },
      { companionId: "fengling", affection: 5, line: "“An honour guard of war-gods and saints! Ha! We will parade them past Leng Shuang's border every morning.”" },
      { companionId: "shenyi", affection: -3, line: "“He kneels with the others, wearing Jiang Wuya's face. This one cannot look at your banner today.”" },
      { companionId: "qinshuang", affection: -2, line: "“My cousin's echo is carrying your FLAG?! That doesn't count as a win for anyone!”" },
      { companionId: "meiying", affection: 3, line: "“Eight perfect masks marching in step. Darling liar, I've never been so professionally jealous.”" },
    ],
  },
  {
    flag: "ch11_echoes_bestowed",
    title: "The Prizes Crowned",
    ledger:
      "You gave each of the Echoes' eight destinies to the woman the Script once wrote as its prize, and for one breath it tried to rewrite them all as heroines and could not catch a single one. The luck of eight heroes walks in your court now, and none of it is in your hands.",
    effects: { powerMult: 0.03, huntDefense: 0.03, qiMult: -0.02 },
    effectText: "+3% combat power, +3% hunting defence, −2% idle Qi",
    reactions: [
      { companionId: "qingxue", affection: 6, line: "“One: it hums. Two: it was meant to win me. Three… it is mine now, Sect Master {surname}, and I intend to win something with it myself.”" },
      { companionId: "chilian", affection: 6, line: "*She tucks it into her sleeve, steam rising off her cheeks.* “Chu Tianming's luck, like a stolen sweet. Don't tell Grandmother, boy. She'll want half.”" },
      { companionId: "lengshuang", affection: 5, line: "“The fortune that was to make Us his bride now sits in Our own hand. We weighed it. We are keeping it.” *A pause.* “I am keeping it.”" },
      { companionId: "shenyi", affection: 5, line: "“Jiang Wuya's star, in this one's hand. She was written as its reward. She will carry it as a sword instead.”" },
      { companionId: "waner", affection: -3, line: "“Eight fortunes, and every one to the leading ladies? Nothing for the villainess, my saint~ I'm keeping score.”" },
    ],
  },

  // ===========================================================================
  // CHAPTER XII · The Pen of Heaven — endings (larger effects, no strain)
  // ===========================================================================
  {
    flag: "ending_pen_broken",
    title: "The Pen of Heaven, Broken",
    ledger:
      "You snapped the Pen of Heaven and every thread across the Nine Provinces went pale and free. No one will be a hero or a villain again unless they choose to be.",
    effects: { heartWard: 0.1, breakBonus: 5, gatherSpeed: 0.05 },
    effectText: "+10% Heart Demon ward, +5% breakthrough chance, +5% gathering speed",
    reactions: [
      { companionId: "linyue", affection: 8, line: "*She takes your hand on the long walk home.* “Nobody's written to die any more... {name}, I don't know what happens next. Isn't it wonderful?”" },
      { companionId: "xinglan", affection: 8, line: "“For the first time in five hundred years I don't know how this page ends.” *She goes quiet with surprise.* “Stay and read it with me.”" },
      { companionId: "luchen", affection: 6, line: "“Nobody's the hero now. Nobody's the villain. Big Brother {surname}, Master would have cried. I'm definitely crying!”" },
      { companionId: "chiyue", affection: 5, line: "“You kept the promise I broke, boy. Thirty thousand years, and I finally get to be surprised.”" },
      { companionId: "waner", affection: 2, line: "“No more script? Then I'll have to watch you improvise, my saint~ I suspect it'll be even better.”" },
      { companionId: "xiewuyou", affection: -2, line: "“My lord threw away the only weapon worth having. ...And the board is still his. How?”" },
    ],
  },
  {
    flag: "ending_script_devoured",
    title: "Ending: The New Dao",
    ledger:
      "You consumed the Script page by page until there was no author left but you, and then you stopped eating. Heaven's laws rewrite themselves in your voice, the first of them that no one's fortune is ever again paid for with someone else's life.",
    effects: { powerMult: 0.1, qiMult: 0.08, heartWard: -0.05 },
    effectText: "+10% combat power, +8% idle Qi, −5% Heart Demon ward",
    reactions: [
      { companionId: "waner", affection: 8, line: "*She kneels last and slowest, smiling up at you.* “The whole world is your audience now, {name}. I'm still in the front row.”" },
      { companionId: "chiyue", affection: 8, line: "“You did it, boy. You did what I tore the sky for. Don't you dare get bored.”" },
      { companionId: "xiewuyou", affection: 6, line: "“There is no board any more, my lord. There is only you. The Annals of Ash end here, and I am content.”" },
      { companionId: "yemo", affection: 5, line: "“Thrones are only chairs. You've made the sky into one. I approve.”" },
      { companionId: "linyue", affection: -3, line: "*She kneels with the others, then looks up.* “You're still you under all of that... aren't you? I'll keep checking your pulse. Every day.”" },
      { companionId: "xinglan", affection: -2, line: "“You ate every draft. Even mine. At least the new author has a sense of humour.”" },
    ],
  },
  {
    flag: "ending_pen_kept",
    title: "Ending: The Hidden Author",
    ledger:
      "You tucked the Pen of Heaven into your sleeve and let the world go on as before, except that in every era, now, the sister lives, the village stands, and the villain goes home for supper. No one knows who is writing, and a courteous young master from Cloudpeak gets a few good endings too.",
    effects: { skillXp: 0.06, huntSpoils: 0.08, craftSpeed: 0.06 },
    effectText: "+6% skill XP, +8% hunting spoils, +6% crafting speed",
    reactions: [
      { companionId: "xiewuyou", affection: 8, line: "“The game continues forever, my lord, and you've already won every round. I have never been so happy to be a stone on your board.”" },
      { companionId: "qingcheng", affection: 7, line: "“Every ledger in creation, quietly balanced in your favour. My lord, marry me or audit me; either will do.”" },
      { companionId: "waner", affection: 6, line: "“The most courteous villain in history, writing himself a happy ending in every act~ I knew you'd steal the play, my saint.”" },
      { companionId: "meiying", affection: 5, line: "“The greatest mask ever worn, and no one will ever see behind it. Except me, darling liar. Except me.”" },
      { companionId: "xinglan", affection: 3, line: "“You kept the pen. Of course you did. Write me a decent ending, then, and let me edit.”" },
      { companionId: "luchen", affection: -3, line: "“Every story ends well for you now, Big Brother {surname}. Promise me it ends well for the rest of us too.”" },
    ],
  },
];
