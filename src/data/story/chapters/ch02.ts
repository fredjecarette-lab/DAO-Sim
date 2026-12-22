// ---------------------------------------------------------------------------
// CHAPTER II · The Exiled Genius (Qi Condensation I → III) — hours 1–3
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Chapter II's flags as the story now reads them (they override MAIN_STORY_FLAG_META). */
export const CH02_FLAGS: Record<string, { label: string; desc: string }> = {
  ch2_fox_freed: { label: "The Goad Drawn", desc: "You pulled Heaven's goad from the mist fox and sent her home to her cubs." },
  ch2_fox_claimed: { label: "The Hero's Mount", desc: "You broke Heaven's goad, kept its stolen luck, and the fox meant for Lin Feng chose you." },
  ch2_fox_staged: { label: "The Taming That Wasn't", desc: "The village gathered to watch Lin Feng tame a fox that lay down at your feet instead." },
  spared_lin_feng: { label: "Hilt-First", desc: "You beat Lin Feng cleanly in the Azure Mist ring and handed his sword back." },
  lin_feng_broken_in_ring: { label: "The Third Fall", desc: "You let Lin Feng spend his borrowed luck on two wins, then broke the ring's hold in the final." },
  framed_lin_feng: { label: "Returned to Sender", desc: "The forged talisman meant for your sleeve turned up in the sleeve it came from." },
  lin_feng_harvested: { label: "Lin Feng: Harvested", desc: "You took the fortune Heaven fed the first Son of Destiny for Cloudpeak, and left him whole." },
  lin_feng_exploited: { label: "Lin Feng: Left to Grow", desc: "You gave his luck to the sister it was stolen from, and left him to climb on his own." },
};

export const CH02: MainStoryChapterDef = {
  id: "ch2_exiled_genius",
  chapterNum: 2,
  title: "Chapter II · The Exiled Genius",
  realmTheme: "Qi Condensation I → III · Azure Mist Spirit Valley",
  unlockSummary: "Azure Mist Spirit Valley · Martial Arena & Forge · The first Fate Harvest",
  beats: [
    {
      id: "ch2_b1",
      title: "The Ring and the Old Man Inside",
      narrator:
        "Su Tang brings the gossip with your morning tea: an exiled genius named Lin Feng has camped below Azure Mist, cutting down bandits by day and talking to his ring by night. You do not need Fate Sight to recognise the story (the cast-out prodigy, the cruel clan, the ancient master asleep in a ring), but you look anyway. His thread is gold enough to hurt. Coiled inside the ring sits a second soul, old and patient, and it has already told the boy that Cloudpeak's new master is a demon who stole his sister.",
      objectiveLabel: "Reach Qi Condensation I, Layer 5",
      objectiveType: "layer",
      target: 14,
      more: 2,
      rewardInsight: 1,
      rewardStones: 130,
      rewardResources: { copper_ore: 15, spirit_bamboo: 12 },
    },
    {
      id: "ch2_walk",
      title: "The Ridge Where Rumours Walk",
      narrator:
        "At night the ridge roads are quiet enough to think on. Ten thousand years ago every path down Cloudpeak was paved and lantern-lit; now they are goat tracks through the bamboo, and your feet still find steps that are no longer there. Whoever cannot sleep keeps you company, tonight Su Tang with a lantern and far too many questions. The rumours walk with you. Peddlers swear the exiled genius's ring glows at midnight, that an old man's voice inside it names hidden caves and buried manuals. You know that kind of luck. The Script plants it along roads, a cave here, a dying master there, and waits for its hero to trip over each one. Roads are where chance encounters are written. Walk them before he does, and see what was meant for him.",
      objectiveLabel: "Walk the Spirit Walk",
      objectiveType: "did",
      targetId: "walk",
      target: 1,
      quick: true,
      opens: ["walk"],
      rewardInsight: 1,
      rewardStones: 140,
      rewardHerbs: { grass: 3 },
      variants: [
        {
          flag: "lin_yue_sheltered",
          narrator:
            "At night the ridge roads are quiet enough to think on. Ten thousand years ago every path down Cloudpeak was paved and lantern-lit; now they are goat tracks through the bamboo, and your feet still find steps that are no longer there. Lin Yue keeps you company. She has stopped flinching at footsteps, and now she stops every twenty paces to name a herb for you, as if you might not know. You let her. The rumours walk with you: the exiled genius's ring glows at midnight, an old man's voice in it names hidden caves and buried manuals. She goes quiet at that. “Feng-ge talked to it when he thought I was asleep.” The Script plants its chance encounters along roads and waits for its hero to trip over them. Walk them before he does.",
        },
        {
          flag: "lin_yue_anchor_held",
          narrator:
            "At night the ridge roads are quiet enough to think on. Ten thousand years ago every path down Cloudpeak was paved and lantern-lit; now they are goat tracks through the bamboo, and your feet still find steps that are no longer there. Lin Yue keeps you company with a lantern. The nearer the road bends toward Azure Mist, the harder her brother's luck tugs at the tether in your fist, like a kite that has felt the wind. She sees you flex your hand. “Is he well?” You tell her the truth: strong, and very badly advised. The rumours say his ring names hidden caves and buried manuals at midnight. The Script plants its chance encounters along roads and waits for its hero to trip over them. Walk them before he does, and see what was meant for him.",
        },
        {
          flag: "lin_yue_rescued_by_villain",
          narrator:
            "At night the ridge roads are quiet enough to think on. Ten thousand years ago every path down Cloudpeak was paved and lantern-lit; now they are goat tracks through the bamboo, and your feet still find steps that are no longer there. Lin Yue keeps you company, and tells every peddler you pass how the demon of Cloudpeak saved her, with improvements. By the third telling you have fought forty men. The peddlers trade back their own rumours: the exiled genius's ring glows at midnight, and an old man's voice in it names hidden caves and buried manuals. You know that kind of luck. The Script plants its chance encounters along roads and waits for its hero to trip over them. Walk them before he does.",
        },
      ],
    },
    {
      id: "ch2_b2",
      title: "A Brother Worth Swearing",
      narrator:
        "Lu Chen climbs your mountain with a notched sword and a speech about slaying demons that he has clearly practised on the way. You let him finish, then disarm him with the lid of your teacup. He stares at his empty hand, then kneels and asks to learn, and his ordinary grey thread turns toward yours like a plant toward a window. Behind him a scarred man with a wine gourd laughs: Han Feng, once an imperial guard, says any sect that humbles a fool that kindly deserves an arena. Cloudpeak had one, and a forge under the cliff where your first smith sang while she worked; her hammer marks are still on the anvil. Raise the arena where the Training Grounds stood, light the Forge, and make the boy something that will not notch. Then wear what you make: the Script dresses its villains in borrowed finery, and you would rather walk in your own.",
      objectiveLabel: "Build the Martial Arena, forge 1 artifact and wear it",
      objectiveType: "forged",
      target: 1,
      more: 2,
      also: [
        { objectiveType: "building", target: 1, targetId: "martial_arena" },
        { objectiveType: "did", targetId: "equip", target: 1 },
      ],
      opens: ["forge", "training"],
      rewardInsight: 1,
      rewardStones: 150,
      rewardResources: { cold_iron: 8, beast_hide: 8 },
    },
    {
      id: "ch2_hunt",
      title: "The Mount Heaven Ordered",
      narrator:
        "Fate Sight finds a thread where no thread should be: gold, wound round the neck of a mist fox in the Bamboo Hollows below the ridge, like a leash. The Script has set her aside for Lin Feng. Tomorrow at dusk the goad in her neck will drive her raving into a woodcutters' village; she will maul two families, and then the exiled genius will arrive, tame her before a weeping crowd, and ride her into legend. A hero needs a mount, and a mount needs a tragedy. The Script was fond of this page before Cloudpeak had a gate. Lu Chen insists on coming, wearing his new sword like a medal. The hollows are thick with beasts the goad has stirred. Go down before dusk, cut a path through them, and reach her first.",
      objectiveLabel: "Fell a creature on the hunting grounds",
      objectiveType: "did",
      targetId: "hunt",
      target: 1,
      quick: true,
      opens: ["hunt"],
      rewardInsight: 1,
      rewardStones: 160,
      rewardResources: { beast_hide: 6, mistfox_fang: 2 },
      variants: [
        {
          flag: "vow_unwritten",
          narrator:
            "Fate Sight finds a thread where no thread should be: gold, wound round the neck of a mist fox in the Bamboo Hollows below the ridge, like a leash. The Script has set her aside for Lin Feng. Tomorrow at dusk the goad in her neck will drive her raving into a woodcutters' village; she will maul two families, and then the exiled genius will arrive, tame her before a weeping crowd, and ride her into legend. You count the village's roofs from the ridge: eleven. You made a vow about exactly this. Lu Chen insists on coming, wearing his new sword like a medal. The hollows are thick with beasts the goad has stirred. Go down before dusk, cut a path through them, and reach her first.",
        },
        {
          flag: "vow_devour",
          narrator:
            "Fate Sight finds a thread where no thread should be: gold, wound round the neck of a mist fox in the Bamboo Hollows below the ridge, like a leash. The Script has set her aside for Lin Feng. Tomorrow at dusk the goad in her neck will drive her raving into a woodcutters' village; she will maul two families, and then the exiled genius will arrive, tame her before a weeping crowd, and ride her into legend. Look closer and the goad is a splinter of fortune, spun in advance from the two families it was meant to cost. A line in your ledger. Lu Chen insists on coming, wearing his new sword like a medal. The hollows are thick with beasts the goad has stirred. Go down before dusk, cut a path through them, and reach her first.",
        },
        {
          flag: "vow_villain",
          narrator:
            "Fate Sight finds a thread where no thread should be: gold, wound round the neck of a mist fox in the Bamboo Hollows below the ridge, like a leash. The Script has set her aside for Lin Feng. Tomorrow at dusk the goad in her neck will drive her raving into a woodcutters' village; she will maul two families, and then the exiled genius will arrive, tame her before a weeping crowd, and ride her into legend. The Script has even marked where the audience should stand. It would be a pity to waste a good audience. Lu Chen insists on coming, wearing his new sword like a medal. The hollows are thick with beasts the goad has stirred. Go down before dusk, cut a path through them, and reach her first.",
        },
      ],
      choices: [
        {
          label: "Draw Heaven's goad from her neck and send her home to her cubs",
          type: "right",
          r: 6,
          d: 0,
          fame: 6,
          setFlag: "ch2_fox_freed",
          outcomeText:
            "The gold needle comes out with a sound like a snapped harp string. The madness drains from her eyes; she licks the wound, looks up at you with eyes gone clear and amber, and goes back into the mist, where three small foxes are waiting. Tomorrow the woodcutters will eat supper in peace, and Lin Feng will arrive to an empty glade and a very confused ring.",
        },
        {
          label: "Snap the goad, pocket its stolen gold, and take the beast meant for him",
          type: "demon",
          r: 0,
          d: 6,
          infamy: 5,
          setFlag: "ch2_fox_claimed",
          outcomeText:
            "You snap Heaven's goad between two fingers and draw out the luck it carried, two families' worth, which will be spent on Cloudpeak now and on no one's tragedy. The fox, free and furious, weighs you up, then lies down at your feet as if she has settled something. She follows you home. Lin Feng's destined mount sleeps on your stair, and growls at anything in Lin clan colours.",
        },
        {
          label: "Gather the village to watch Lin Feng tame a fox you already tamed",
          type: "neutral",
          r: 3,
          d: 3,
          influence: 6,
          setFlag: "ch2_fox_staged",
          outcomeText:
            "You draw the goad, soothe the fox, and send a boy to every hut: the hero of Azure Mist will tame a beast at dusk. They bring snacks. Lin Feng strikes his pose, blade raised, voice ringing; the fox yawns, walks past him, and lies down at your feet. The village laughs until it cries. Inside the ring, Elder Mo says a word no elder should know.",
        },
      ],
    },
    {
      id: "ch2_b3",
      title: "The Rescue That Came Too Late",
      narrator:
        "The Script says Su Qingxue, Saintess of Azure Peak, will be wounded by a spirit beast in the western groves tonight, and that Lin Feng will save her and win her heart. So you go hunting first. When Lin Feng bursts through the bamboo with his sword blazing, he finds the beast already dead, the Saintess unharmed, and the two of you sharing tea on its back. She looks at him, then at you, and asks him very politely whether he is lost.",
      objectiveLabel: "Win 2 grove duels (World › Hunt, below the hunting grounds)",
      objectiveType: "groves",
      target: 2,
      more: 2,
      rewardInsight: 1,
      rewardStones: 170,
      rewardScrolls: { shieldTalisman: 1 },
      variants: [
        {
          flag: "ch2_fox_claimed",
          narrator:
            "The Script says Su Qingxue, Saintess of Azure Peak, will be wounded by a spirit beast in the western groves tonight, and that Lin Feng will save her and win her heart. So you go hunting first, with a mist fox at your heel who has strong opinions about other beasts in her woods. When Lin Feng bursts through the bamboo with his sword blazing, he finds the beast already dead, the Saintess unharmed, and the two of you sharing tea on its back while his own destined mount licks your hand. She looks at him, then at you, and asks him very politely whether he is lost.",
        },
        {
          flag: "ch2_fox_staged",
          narrator:
            "The Script says Su Qingxue, Saintess of Azure Peak, will be wounded by a spirit beast in the western groves tonight, and that Lin Feng will save her and win her heart. So you go hunting first. When Lin Feng bursts through the bamboo with his sword blazing, still red to the ears from the village and its snacks, he finds the beast already dead, the Saintess unharmed, and the two of you sharing tea on its back. She looks at him, then at you, and asks him very politely whether he is lost. He has the look of a man who has been asked that a great deal lately.",
        },
      ],
    },
    {
      id: "ch2_vein",
      title: "Ore Beneath the Old Vein",
      narrator:
        "Lin Feng's luck runs on caves and buried manuals. A sect runs on ore. So you go down into the Spirit Vein itself, the deep seam under Cloudpeak that you first opened with your own hands. The galleries are flooded and the props have rotted, but the vein knows your step and lights the walls ahead of you: copper glinting in black rock, spirit bamboo pushing up the old shafts, herbs in the cracks where the Qi leaks, a cold spring that once filled every kettle on the mountain. Nine disciples dug the first gallery beside you, arguing about where to put the shrine. You still know which of them was right. Sons of Destiny are handed their treasures; a sect digs for them, and keeps what it digs. Take up a pick, an axe or a basket, and bring something up from the vein.",
      objectiveLabel: "Gather at the Spirit Vein",
      objectiveType: "did",
      targetId: "gather",
      target: 1,
      quick: true,
      opens: ["gather"],
      rewardInsight: 1,
      rewardStones: 185,
      rewardResources: { copper_ore: 12, spirit_bamboo: 10 },
    },
    {
      id: "ch2_b4",
      title: "The Tournament Written for You",
      narrator:
        "Azure Mist will not wait for you to be ready. The valley's lesser sects have rallied behind Lin Feng, and Fairy Yun Xi, its guardian, calls a tournament to settle the quarrel before it becomes a war. You read the page before you arrive: the villain cheats, is exposed, and is beaten bloody by Lin Feng before the whole valley, and the sects march on Cloudpeak's ruins by nightfall. So you march first, pass by pass and post by post, until no one is left to march with him. Then you enter the ring. Lin Feng meets you certain of his lines, Elder Mo whispering in his ring. You bow like a gentle young master and ask him to go easy on you. The crowd laughs. Lin Feng laughs. Only Yun Xi, who can see a little of what you see, does not.",
      objectiveLabel: "Resolve 1 domain: Azure Mist Spirit Valley",
      objectiveType: "conquered",
      targetId: "azure_mist_valley",
      target: 1,
      opens: ["campaigns"],
      rewardInsight: 2,
      rewardStones: 200,
      rewardResources: { beast_core: 4, cold_iron: 10 },
      choices: [
        {
          label: "Beat him in three clean exchanges, and hand his sword back hilt-first",
          type: "right",
          r: 10,
          d: 0,
          fame: 12,
          setFlag: "spared_lin_feng",
          outcomeText:
            "Three exchanges, no cruelty. You catch his falling sword and hand it back hilt-first. The valley cheers, and Lin Feng does not know where to put his eyes. In the stands, Yun Xi unclenches her hands from the rail, one finger at a time, and the gold characters over the ring blur as if rain has reached them.",
        },
        {
          label: "Let him spend his borrowed luck on two wins, then break the ring's hold",
          type: "demon",
          r: 0,
          d: 10,
          infamy: 10,
          setFlag: "lin_feng_broken_in_ring",
          outcomeText:
            "You let him spend Heaven's luck on two easy wins, the way a gambler spends a stranger's purse. In the final you strike the ring, not the boy; the hand that wears it breaks with it, a clean break a healer can set in a month. A wisp of gold luck snaps loose, and you take back what was never his.",
        },
        {
          label: "Let the forged talisman meant for your sleeve go home to its maker",
          type: "neutral",
          r: 5,
          d: 6,
          influence: 10,
          setFlag: "framed_lin_feng",
          outcomeText:
            "The forged talisman Elder Mo slipped toward your sleeve in the second round turns up, somehow, in Lin Feng's. You plead for leniency with tears in your eyes; the elders praise your mercy as he is led off, cursing a ring that has suddenly gone very quiet. Yun Xi watches you over the bowed heads of the elders, and then, very slightly, smiles.",
        },
      ],
    },
    {
      id: "ch2_b5",
      title: "Elder Mo Wakes",
      narrator:
        "That night the ring speaks without its host. Elder Mo rises out of it, an old cultivator made of smoke, and stares at you until the smoke of him begins to shake, like a man finding a face he once watched burn. “You,” he whispers. “They erased you. It cannot be.” He will not say whom he means; he does not get the chance. The Script turns a page: the old soul seizes Lin Feng's body, and the black knot in Lin Yue's thread pulls tight and runs, until her red thread is black from end to end. The Correction has decided she dies tonight, by her own brother's hand, so that his grief will make him a hero. Stand beside her.",
      objectiveLabel: "Reach 30 affection with Lin Yue and open 8 acupoints",
      objectiveType: "bond",
      targetId: "linyue",
      target: 30,
      also: [{ objectiveType: "acupoints", target: 8, more: 2 }],
      rewardInsight: 2,
      rewardStones: 220,
      rewardPills: { qiPill: 1, meridianPill: 1 },
      variants: [
        {
          flag: "lin_yue_sheltered",
          narrator:
            "That night the ring speaks without its host. Elder Mo rises out of it, an old cultivator made of smoke, and stares at you until the smoke of him begins to shake, like a man finding a face he once watched burn. “You,” he whispers. “They erased you. It cannot be.” Then the Script turns a page. The knot you loosened on your stair pulls tight again, and the black runs out of it along Lin Yue's whole thread: Heaven does not accept a cancelled appointment twice. The old soul seizes Lin Feng's body, and the Correction has decided she dies tonight by her own brother's hand, so that his grief will make him a hero. Stand beside her.",
        },
        {
          flag: "lin_yue_anchor_held",
          narrator:
            "That night the ring speaks without its host. Elder Mo rises out of it, an old cultivator made of smoke, and stares at you until the smoke of him begins to shake, like a man finding a face he once watched burn. “You,” he whispers. “They erased you. It cannot be.” Then the Script turns a page, and you feel it pull at the tether in your fist. The old soul seizes Lin Feng's body and turns him toward Cloudpeak. The Correction needs Lin Yue dead by her brother's hand, so that his grief will make him a hero, and to reach her it must first take her thread out of your grip. Let it try. Stand beside her.",
        },
        {
          flag: "lin_yue_rescued_by_villain",
          narrator:
            "That night the ring speaks without its host. Elder Mo rises out of it, an old cultivator made of smoke, and stares at you until the smoke of him begins to shake, like a man finding a face he once watched burn. “You,” he whispers. “They erased you. It cannot be.” Then the Script turns a page. It has spent weeks listening to the valley praise the demon who saved Lin Feng's sister, and it wants its tragedy back, in public. The old soul seizes Lin Feng's body, and the black knot in Lin Yue's thread runs until there is no red left: she dies tonight by her own brother's hand, so that his grief will make him a hero. Stand beside her.",
        },
      ],
    },
    {
      id: "ch2_b6",
      title: "The First Fate Harvest",
      narrator:
        "One finger on the boy's brow breaks Elder Mo's grip, and the old soul shrieks back into the ring. Lin Feng kneels in the wet grass with his sister alive behind you, his gold thread fraying where Heaven's luck no longer knows whom to serve. For the first time you see a Fate Harvest from the inside: a whole destiny, loose and shining, paid for in other people's lives and waiting for a hand. Your own cultivation surges toward it; Qi Condensation III is one breath away. Decide what a Son of Destiny owes.",
      objectiveLabel: "Break through to Qi Condensation III",
      objectiveType: "realm",
      target: 3,
      more: 1,
      rewardInsight: 2,
      rewardStones: 260,
      rewardResources: { starsteel: 4, spirit_quartz: 6 },
      variants: [
        {
          flag: "spared_lin_feng",
          narrator:
            "One finger on the boy's brow breaks Elder Mo's grip, and the old soul shrieks back into the ring. Lin Feng kneels in the wet grass, the sword you handed back hilt-first lying beside him, his sister alive behind you. “You could have killed me in the ring,” he says. “Why does everyone call you the demon?” His gold thread frays where Heaven's luck no longer knows whom to serve. For the first time you see a Fate Harvest from the inside: a whole destiny, loose and shining, paid for in other people's lives. Qi Condensation III is one breath away. Decide what a Son of Destiny owes.",
        },
        {
          flag: "lin_feng_broken_in_ring",
          narrator:
            "One finger on the boy's brow breaks Elder Mo's grip, and the old soul shrieks back into the ring. Lin Feng kneels in the wet grass, cradling the splinted hand you broke in the final, his sister alive behind you. He looks at her, then at you, and for the first time he looks at the ring as if it belonged to a stranger. His gold thread frays where Heaven's luck no longer knows whom to serve. For the first time you see a Fate Harvest from the inside: a whole destiny, loose and shining, paid for in other people's lives. Qi Condensation III is one breath away. Decide what a Son of Destiny owes.",
        },
        {
          flag: "framed_lin_feng",
          narrator:
            "One finger on the boy's brow breaks Elder Mo's grip, and the old soul shrieks back into the ring. Lin Feng kneels in the wet grass, still in the plain robe the elders put on him after the talisman was found, his sister alive behind you. “The ring put it there,” he says hoarsely. “Didn't it.” You do not answer. You do not need to. His gold thread frays where Heaven's luck no longer knows whom to serve: a whole destiny, loose and shining, paid for in other people's lives. Qi Condensation III is one breath away. Decide what a Son of Destiny owes.",
        },
      ],
      choices: [
        {
          label: "Release his stolen luck back into the valley it was taken from",
          type: "right",
          r: 12,
          d: 0,
          fame: 15,
          setFlag: "lin_feng_released",
          outcomeText:
            "The gold scatters over Azure Mist like warm rain, and lotus springs that were dry for years run clear. Lin Feng, now simply a talented young man, bows to you and takes his sister's hand. Elder Mo falls silent in the ring. Far above, a page about a hero goes blank, and the Script does not know what to write on it.",
        },
        {
          label: "Take every thread for Cloudpeak; he never earned a single one",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 14,
          setFlag: "lin_feng_harvested",
          outcomeText:
            "You draw the destiny into your dantian in one long breath. It was bought with a sister meant to die and a village meant to bleed for his legend, and now it will build your sect instead. Lin Feng lives, an ordinary man with an empty ring and his own two hands; whatever he earns from now on will be his. The Script's ink around his name smears. Your meridians sing.",
        },
        {
          label: "Pour his luck into Lin Yue, who paid for it, and let him earn his own",
          type: "neutral",
          r: 6,
          d: 7,
          influence: 14,
          setFlag: "lin_feng_exploited",
          outcomeText:
            "His luck flows into his sister's thread, which was its price all along. You leave him the ring and the hunger. He will climb again, believing you merciful, and if the Script tries to feed him a second time, you will know exactly where to come and collect.",
        },
      ],
    },
  ],
};
