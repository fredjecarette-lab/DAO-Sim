// ---------------------------------------------------------------------------
// CHAPTER III · Lotus and Lantern (Qi Condensation III → Foundation) — hours 3–6
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Display names for this chapter's flags where the older wording read crueller than the man (overrides MAIN_STORY_FLAG_META). */
export const CH03_FLAGS: Record<string, { label: string; desc: string }> = {
  hua_qian_bound: { label: "A Knife Turned Upward", desc: "Hua Qian took her knife back up the chain, to the brokers who sold her." },
  hua_qian_turned: { label: "Reported Dead", desc: "You dictated your own death, and someone above the clouds believed it." },
  chu_tianming_harvested: { label: "Chu Tianming: Harvested", desc: "You tore out the peach-blossom charm that chose for every woman he met." },
  chu_tianming_exploited: { label: "Chu Tianming: Sent Wandering", desc: "His destined luck now leads Cloudpeak's looted treasures home." },
};

export const CH03: MainStoryChapterDef = {
  id: "ch3_lotus_and_lantern",
  chapterNum: 3,
  title: "Chapter III · Lotus and Lantern",
  realmTheme: "Qi Condensation III → Foundation Establishment · Crimson Lotus Gorge",
  unlockSummary: "Crimson Lotus Gorge · Alchemy, Kitchen & Gate · Talismans · The first Heart Demon",
  beats: [
    {
      id: "ch3_b1",
      title: "Strays at the Gate",
      narrator:
        "Word of the Azure Mist tournament travels faster than you do, and it brings strays. Bai Ruoxi, a Frostveil heiress sold out by her own elders, climbs your stair to duel the man who ‘won by smiling’, loses in three exchanges, and stays so she can lose again tomorrow. Shen Lian, an alchemist expelled from her sect for forbidden dual-qi elixirs, arrives with a cracked cauldron on her back and inspects the ruined Nine-Tripod Alchemy Hall like a debt collector. The earth-fire vein beneath it still breathes. Heaven drops elixirs into its heroes' laps; everyone else has to brew them. Shen Lian taps the oldest tripod and frowns. “This bronze was cast before my sect existed.” You know. You poured it. “Show me you can do something useful with your hands,” she says. Give her a hall worth her temper.",
      objectiveLabel: "Build the Alchemy Hall and brew 3 pills",
      objectiveType: "brewed",
      target: 3,
      more: 3,
      also: [{ objectiveType: "building", target: 1, targetId: "alchemy_hall" }],
      opens: ["alchemy"],
      rewardInsight: 1,
      rewardStones: 280,
      rewardHerbs: { orchid: 2, lotus: 2 },
    },
    {
      id: "ch3_kitchen",
      title: "Su Tang Burns the Rice",
      narrator:
        "Su Tang volunteers for the old Spirit Kitchen because, she says, a sect at war with Heaven should not fight on an empty stomach. By noon the rice is black and the koi in the pond are watching her with open contempt. You roll up your sleeves. The Script feeds its heroes on fallen fruit and lucky feasts; Cloudpeak will have to feed itself, and a disciple who eats well breathes deeper and bleeds less. Your hands remember the rest before you do: minnows split on bamboo, dew-grass salt, the fire kept low, the way a boy with flour on his nose once begged you to teach him. No cookbook in the Nine Provinces still lists it. You stop, knife raised, for one breath. Su Tang pretends not to notice. Catch something from the pond and cook it properly.",
      variants: [
        {
          flag: "lin_feng_exploited",
          narrator:
            "Su Tang volunteers for the old Spirit Kitchen because, she says, a sect at war with Heaven should not fight on an empty stomach. By noon her rice is black, while the pot Lin Yue stirs beside her has not burned once. It is either a miracle or her brother's luck, and you know which. You roll up your sleeves. The Script feeds its heroes on lucky feasts; Cloudpeak will have to feed itself, and a disciple who eats well breathes deeper and bleeds less. Your hands remember the rest: minnows split on bamboo, dew-grass salt, the fire kept low, the way a boy with flour on his nose once begged you to teach him. No cookbook in the Nine Provinces still lists it. You stop for one breath. Su Tang pretends not to notice. Catch something from the pond and cook it properly.",
        },
      ],
      objectiveLabel: "Cook a dish in the Kitchen",
      objectiveType: "did",
      targetId: "cook",
      target: 1,
      quick: true,
      opens: ["kitchen"],
      rewardInsight: 1,
      rewardStones: 260,
      rewardResources: { silver_minnow: 4 },
    },
    {
      id: "ch3_b2",
      title: "The Peach-Blossom Wanderer",
      narrator:
        "A sect without a gate is a ruin; a sect with one is a door to the world. Raise Cloudpeak's arch, and the road runs down to the Qingyun Border Market, the caravan cities and every rumour in the Nine Provinces, most of them about you: the demon of Cloudpeak, who smiles at children and eats them later. You will travel anyway. Ming Yue the pipa songstress plays at the market, and her song carries another rumour: a charming wanderer named Chu Tianming is walking to the Crimson Lotus Gorge to tame the demoness of its hot springs. His thread is gold braided with peach-blossom pink; every woman in his pages is written to fall for him on sight, the songstress included, in a scene set for next week. In the last river town he passed through, a bride walked out of her own wedding to follow him three li down the road, woke at a milestone with no idea why, and went home to find her groom's family had burned the dowry. He never looked back. He never does. Ming Yue mentions him with a small frown, as if she has dreamed of him and disliked it.",
      variants: [
        {
          flag: "lin_feng_broken_in_ring",
          narrator:
            "A sect without a gate is a ruin; a sect with one is a door to the world. Raise Cloudpeak's arch, and the road runs down to the Qingyun Border Market and the caravan cities, where the story of the tournament has grown teeth: the demon of Cloudpeak broke a boy's hand for sport and laughed. You remember the boy's luck feeding on a valley, and you do not correct them. Ming Yue the pipa songstress plays at the market, and her song carries another rumour: a charming wanderer named Chu Tianming is walking to the Crimson Lotus Gorge to tame the demoness of its hot springs. His thread is gold braided with peach-blossom pink; every woman in his pages is written to fall for him on sight, the songstress included. In the last river town he passed through, a bride walked out of her own wedding to follow him three li down the road, woke at a milestone with no idea why, and went home to find her groom's family had burned the dowry. He never looked back. He never does. Ming Yue mentions him with a small frown, as if she has dreamed of him and disliked it.",
        },
        {
          flag: "framed_lin_feng",
          narrator:
            "A sect without a gate is a ruin; a sect with one is a door to the world. Raise Cloudpeak's arch, and the road runs down to the Qingyun Border Market and the caravan cities, where the market cannot decide about you: the merciful young master who wept for a cheat, or the demon of Cloudpeak who wrote the cheat's evidence himself. Both stories sell. Ming Yue the pipa songstress plays at the market, and her song carries another rumour: a charming wanderer named Chu Tianming is walking to the Crimson Lotus Gorge to tame the demoness of its hot springs. His thread is gold braided with peach-blossom pink; every woman in his pages is written to fall for him on sight, the songstress included. In the last river town he passed through, a bride walked out of her own wedding to follow him three li down the road, woke at a milestone with no idea why, and went home to find her groom's family had burned the dowry. He never looked back. He never does. Ming Yue mentions him with a small frown, as if she has dreamed of him and disliked it.",
        },
      ],
      objectiveLabel: "Build the Grand Mountain Gate (Lv.1)",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 1,
      more: 1,
      opens: ["travel"],
      rewardInsight: 1,
      rewardStones: 300,
      rewardResources: { runic_sand: 8, cold_iron: 10 },
    },
    {
      id: "ch3_b3",
      title: "A Knife in the Lantern Light",
      narrator:
        "The assassin comes on the first night of the lantern festival, exactly when the Script promised your death. Hua Qian of the Blood-Lotus slips through your window with a knife that has never missed, and finds the lamp lit, two cups poured, and you reading her contract. “You were meant to be asleep.” “I rarely am.” You tap the seal. “Your client pays in jade seals from above the clouds. He doesn't expect you to come back.” Her thread is crimson and black at once; she is carrying your Correction like a parcel, and her own death is folded inside it. Her knife hand has not moved since you spoke.",
      objectiveLabel: "Open 15 acupoints",
      objectiveType: "acupoints",
      target: 15,
      more: 3,
      rewardInsight: 2,
      rewardStones: 330,
      rewardScrolls: { shieldTalisman: 2 },
      choices: [
        {
          label: "Burn her contract in the lamp and pour her the second cup",
          type: "right",
          r: 10,
          d: 0,
          fame: 8,
          setFlag: "hua_qian_spared",
          outcomeText:
            "The contract curls up in the flame. “No one was ever going to pay you the second half,” you say. She drinks, leaves by the door like a guest, and comes back three nights later without a knife, to find out why her target poured her tea.",
        },
        {
          label: "Send her knife back up the chain, to the broker who sold her",
          type: "demon",
          r: 0,
          d: 10,
          infamy: 8,
          setFlag: "hua_qian_bound",
          outcomeText:
            "You read her the broker's name from her own contract, and the line beneath it that orders her silenced afterwards. She comes back at dawn with blood on her cuffs and the Blood-Lotus ledger under her arm. No one will sell her again. Several brokers will never sell anyone.",
        },
        {
          label: "Dictate your own death report, and pay her double to deliver it",
          type: "neutral",
          r: 5,
          d: 6,
          influence: 10,
          setFlag: "hua_qian_turned",
          outcomeText:
            "You describe your death in loving detail: the poison, the last words, the faint regret. She writes it down, laughing despite herself, and carries it above the clouds. Somewhere up there a pen strikes your name from a page, satisfied, and stops watching you quite so closely.",
        },
      ],
    },
    {
      id: "ch3_talisman",
      title: "Paper Charms for Lantern Night",
      narrator:
        "On the festival's last night the whole Gorge hangs paper charms from the lanterns: love knots, safe roads, a good harvest. The Script will read every one, and where Chu Tianming walks, his peach-blossom luck will quietly rewrite them all to point at him. A talisman is a small fate, written by a mortal hand: a sentence pressed into paper with Qi that says this blade will not break, this fire will not spread. Heaven writes in gold for the chosen, and you know that hand the way a duellist knows an old rival's footwork: the hook it leaves on every fate, the flourish it saves for heroes. You can write a few lines back. Grind the ink in the old workshop, and write a ward that lets a heart choose for itself, to hang among the love knots where his luck will pass.",
      variants: [
        {
          flag: "hua_qian_spared",
          narrator:
            "On the festival's last night the whole Gorge hangs paper charms from the lanterns: love knots, safe roads, a good harvest. Where Chu Tianming walks, his peach-blossom luck will quietly rewrite them all to point at him. Hua Qian is back, without a knife, holding the lamp for you and pretending she came for the festival. A talisman, you tell her, is a small fate written by a mortal hand: a sentence pressed into paper with Qi that says this blade will not break, this fire will not spread. “And mine?” she asks. “Yours was written in a hurry,” you say, “by a clerk who never expected you to read it.” She tilts the lamp to see your face, the way she studies a lock she cannot place. Heaven writes in gold for the chosen, and you know its hand like an old rival's signature. You can write a few lines back. Grind the ink in the old workshop, and write a ward that lets a heart choose for itself, to hang among the love knots where his luck will pass.",
        },
        {
          flag: "hua_qian_turned",
          narrator:
            "On the festival's last night the whole Gorge hangs paper charms from the lanterns, and one of them, by Hua Qian's hand, is a funeral charm for you. She thinks it is the funniest thing she has ever done. Where Chu Tianming walks, his peach-blossom luck will quietly rewrite every love knot to point at him. A talisman is a small fate written by a mortal hand: a sentence pressed into paper with Qi that says this blade will not break, this fire will not spread. Heaven writes in gold for the chosen. You know that hand like an old enemy's signature, every hook of it; you can write a few lines back. Grind the ink in the old workshop, and write a ward that lets a heart choose for itself, to hang among the love knots where his luck will pass.",
        },
      ],
      objectiveLabel: "Scribe a talisman",
      objectiveType: "did",
      targetId: "scribe",
      target: 1,
      quick: true,
      opens: ["talisman"],
      rewardInsight: 1,
      rewardStones: 340,
      rewardResources: { spirit_ink: 6, runic_sand: 4 },
    },
    {
      id: "ch3_b4",
      title: "The Demoness of the Hot Springs",
      narrator:
        "Demoness Chi Lian has ruled the Crimson Lotus Gorge for nearly three hundred years, and she receives you in the steam of her own hot spring with a cup of wine and no intention of being tamed. “A boy with peach blossoms in his hair is coming to save me from you,” she says. “Heaven keeps sending me boys. This one sent a poem ahead about my untamed heart. I fed it to the spring.” She studies you over the cup. “You are not one. You talk to me as if I were the young one here.” At night the old red scar across the sky, the Crimson Eclipse, glows above her valley, and she will not look at it. “My grandmother put that there,” is all she will say. Settle the Gorge before Chu Tianming settles it for you.",
      variants: [
        {
          flag: "hua_qian_turned",
          narrator:
            "Demoness Chi Lian has ruled the Crimson Lotus Gorge for nearly three hundred years, and she receives you in the steam of her own hot spring with a cup of wine and no intention of being tamed. “I heard you died last week,” she says. “You look well for a corpse. A boy with peach blossoms in his hair is coming to save me from you anyway. Heaven keeps sending me boys. This one sent a poem ahead about my untamed heart. I fed it to the spring.” She studies you over the cup. “You are not one. You talk to me as if I were the young one here.” At night the old red scar across the sky, the Crimson Eclipse, glows above her valley, and she will not look at it. “My grandmother put that there,” is all she will say. Settle the Gorge before Chu Tianming settles it for you.",
        },
      ],
      objectiveLabel: "Resolve 2 domains (Crimson Lotus Gorge)",
      objectiveType: "conquered",
      targetId: "crimson_lotus_gorge",
      target: 2,
      rewardInsight: 2,
      rewardStones: 360,
      rewardResources: { beast_core: 6, spirit_quartz: 8 },
    },
    {
      id: "ch3_b5",
      title: "Peach Blossoms in the Wrong Season",
      narrator:
        "Chu Tianming arrives exactly on schedule, peach blossoms in his hair and his sword drawn, to rescue the demoness and the songstress from the villain of Cloudpeak. He is beautiful in the careless way of a man who has not been refused in his life, and he begins his speech before he has looked at the room. But Chi Lian is laughing in your pavilion, Ming Yue is playing for your court and not for him, and the peach-blossom luck he has always worn like perfume finds no one to cling to. It reaches for every heart in the Gorge, meets the small ward you hung among the love knots, and rebounds. Every charm he casts tangles in his own thread until he stands alone in the steam, very handsome and very confused. The women the Script wrote for him have chosen their own story. His luck drifts loose around him like a shed sash, a charm that has never once asked a woman what she wanted.",
      variants: [
        {
          flag: "hua_qian_turned",
          narrator:
            "Chu Tianming arrives exactly on schedule, sword drawn, to rescue the demoness and the songstress from the villain of Cloudpeak, who is reliably reported dead and is pouring wine. He begins his speech before he has looked at the room. Chi Lian is laughing in your pavilion, Ming Yue is playing for your court and not for him, and the peach-blossom luck he has always worn like perfume finds no one to cling to. It reaches for every heart in the Gorge, meets the small ward hanging beside your own funeral charm, and rebounds. Every charm he casts tangles in his own thread until he stands alone in the steam, very handsome and very confused. The women the Script wrote for him have chosen their own story. His luck drifts loose around him like a shed sash, a charm that has never once asked a woman what she wanted.",
        },
      ],
      objectiveLabel: "Share 3 bond scenes with your companions",
      objectiveType: "bond_scenes",
      target: 3,
      more: 1,
      rewardInsight: 2,
      rewardStones: 390,
      // The next scene asks for Foundation Establishment, whose offering is a Breakthrough Elixir (week review, Dec 2026:
      // players stalled there not knowing it is brewed); one is given, the next are yours to brew.
      rewardPills: { foundationPill: 1, breakPill: 1 },
      choices: [
        {
          label: "Unknot his charm and let the peach blossom fall into the springs",
          type: "right",
          r: 12,
          d: 0,
          fame: 15,
          setFlag: "chu_tianming_released",
          outcomeText:
            "The pink gold drifts into the springs and every lotus in the Gorge blooms at once. Freed of a charm he never chose, Chu Tianming leaves to court someone the slow way. He is refused twice in the first month, and writes to tell you he has never been happier.",
        },
        {
          label: "Tear out the charm that chose for every woman, and keep it",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 12,
          setFlag: "chu_tianming_harvested",
          outcomeText:
            "Peach-blossom luck is a theft: it takes the choosing out of a woman's heart. You pull it out of him by the root and seal it in your own thread. It will never choose for anyone again, and it is, you admit, rather nice to own. He walks out of the Gorge an ordinary, pretty wanderer; you walk out a shade more dangerous to look at.",
        },
        {
          label: "Forgive him over wine, and aim his luck at the sects that looted Cloudpeak",
          type: "neutral",
          r: 6,
          d: 7,
          influence: 14,
          setFlag: "chu_tianming_exploited",
          outcomeText:
            "You ‘forgive’ him over wine and point his wandering feet at the sects that mocked Cloudpeak. A destined hero always stumbles onto lost treasure, and the treasures those sects hoard were carried down from your burning mountain while it still smoked. Now, one a month, they stumble home.",
        },
      ],
    },
    {
      id: "ch3_b6",
      title: "Foundation Under a Bleeding Moon",
      narrator:
        "At the threshold of Foundation the Script pushes back in earnest for the first time. Your Heart Demon wears the shape of Cloudpeak burning, and of a young disciple holding the torch who says “Forgive me, Master” in a voice you have not heard in ten thousand years and would know in the dark. You know his name. You taught him to write it, your hand over his on the brush, the summer he was too small to reach the desk. You walk through the fire anyway. When you open your eyes, a fan-wielding scholar is sitting on your steps: Xie Wuyou, a disgraced minister who has followed your name across two provinces. “Every hero they send you loses,” he says, bowing. “I would like to serve whoever keeps winning.”",
      variants: [
        {
          flag: "chu_tianming_released",
          narrator:
            "At the threshold of Foundation the Script pushes back in earnest for the first time. Your Heart Demon wears the shape of Cloudpeak burning, and of a young disciple holding the torch who says “Forgive me, Master” in a voice you have not heard in ten thousand years and would know in the dark. You know his name. You taught him to write it, your hand over his on the brush, the summer he was too small to reach the desk. You walk through the fire anyway. When you open your eyes, a fan-wielding scholar is sitting on your steps: Xie Wuyou, a disgraced minister who has followed your name across two provinces. “Every hero they send you loses,” he says, bowing, “and then the lotus blooms. I have read a great many histories. None of the villains in them made anything bloom. I would like to serve the exception.”",
        },
        {
          flag: "chu_tianming_harvested",
          narrator:
            "At the threshold of Foundation the Script pushes back in earnest for the first time. Your Heart Demon wears the shape of Cloudpeak burning, and of a young disciple holding the torch who says “Forgive me, Master” in a voice you have not heard in ten thousand years and would know in the dark. You know his name. You taught him to write it, your hand over his on the brush, the summer he was too small to reach the desk. You walk through the fire anyway. When you open your eyes, a fan-wielding scholar is sitting on your steps: Xie Wuyou, a disgraced minister who has followed your name across two provinces. “Every hero they send you loses,” he says, bowing, “and leaves a little lighter. The courts call it theft. I was a minister; I know what theft looks like, and it usually wears Heaven's colours. I would like to serve whoever keeps winning.”",
        },
        {
          flag: "chu_tianming_exploited",
          narrator:
            "At the threshold of Foundation the Script pushes back in earnest for the first time. Your Heart Demon wears the shape of Cloudpeak burning, and of a young disciple holding the torch who says “Forgive me, Master” in a voice you have not heard in ten thousand years and would know in the dark. You know his name. You taught him to write it, your hand over his on the brush, the summer he was too small to reach the desk. You walk through the fire anyway. When you open your eyes, a fan-wielding scholar is sitting on your steps: Xie Wuyou, a disgraced minister who has followed your name across two provinces. “Every hero they send you loses,” he says, bowing, “and then goes to work for you without noticing. I have served three courts and never seen it done so politely. I would like to serve whoever keeps winning.”",
        },
      ],
      objectiveLabel: "Break through to Foundation Establishment",
      objectiveType: "realm",
      target: 4,
      more: 1,
      rewardInsight: 3,
      rewardStones: 450,
      rewardResources: { heaven_jade: 6, runic_sand: 10 },
    },
  ],
};
