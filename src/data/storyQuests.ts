import {
  Companion,
  CompanionBondQuestDef,
  CompanionBondStepDef,
  EncounterChoice,
  GameState,
  MainStoryBeatDef,
  StoryDispatchEvent,
} from "../types/game";
import { getIdleSkillLevel } from "./craftingData";
import { getCompanionPack } from "./companions";
import { layerOf } from "./cultivation/layers";
import { levelForXp } from "./skills/xp";

// The main story (12 chapters) lives in ./mainStory; re-exported here for existing imports.
export { MAIN_STORY_CHAPTERS } from "./mainStory";

export const COMPANION_BOND_QUESTS: CompanionBondQuestDef[] = [
  {
    companionId: "linyue",
    title: "Threads Beneath Her Brother's Shadow",
    subtitle: "Gentle Dew Healing & Quiet Courage",
    steps: [
      {
        id: "ly_q1",
        title: "I. Dew-Steeped Remedy",
        storyPrompt:
          "Lin Yue mixes trembling herbal poultices for wounded outer disciples—yet lacks fresh Spirit Grass and a Spirit Qi Pill to stabilise her Gentle Dew vein.",
        completionReply:
          "*She breathes out softly as the warm pill melts between her palms.* 'My brother always called healing arts weak... Yet with you beside me, I feel strong enough to guard the whole courtyard.'",
        innerThought: "Every stone and herb he spares for me feels heavier than gold.",
        reqAffection: 26,
        reqHerbs: { grass: 2 },
        reqPills: 1,
        rewardInsight: 1,
        rewardStones: 60,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "hunting", amount: 40 },
      },
      {
        id: "ly_q2",
        title: "II. Carve a Sanctuary Hairpin",
        storyPrompt:
          "Before rival disciples intimidate her again, forge an artifact in the sect anvil and bring Spirit Bamboo so Lin Yue carries your sect's quiet protection.",
        completionReply:
          "*Her fingers trace the warm spirit-bamboo carving before tucking it into her hair.* 'If anyone from Lin Feng's faction dares threaten me again, I'll show them whose courtyard protects me now.'",
        innerThought: "I'm done hiding behind my brother's loud name.",
        reqAffection: 38,
        reqResources: { spirit_bamboo: 10 },
        reqForgedCount: 1,
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 9,
        trustGain: 8,
        aweGain: 6,
      },
      {
        id: "ly_q3",
        title: "III. Midnight Lantern Promise",
        storyPrompt:
          "Share a quiet Spirit Array Scroll or warm companionship by the lotus terrace so Lin Yue steps past her brother's shadow forever.",
        completionReply:
          "*She leans softly against your shoulder beneath the rain-soaked eaves.* 'Brother swore you were ruthless... Maybe I prefer being spoiled by a ruthless man who never lets me cry alone.'",
        innerThought: "Whatever path he chooses next, my Gentle Dew meridian belongs to him.",
        reqAffection: 52,
        reqTrust: 42,
        reqStones: 110,
        rewardInsight: 2,
        rewardStones: 150,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_linyue_complete",
      },
    ],
  },
  {
    companionId: "waner",
    title: "The Crimson Cipher & Velvet Stakes",
    subtitle: "Shadow Intrigue & Wicked Games",
    steps: [
      {
        id: "wn_q1",
        title: "I. Ink of Three Elders",
        storyPrompt:
          "Ye Wan'er taps her silk fan impatiently—she needs fresh Spirit Ink and Spirit Stones to forge counterfeit debt seals against two greedy Law Hall elders.",
        completionReply:
          "*Her crimson eyes dance as she blots the forged seal.* 'Two greedy elders ruined before breakfast~ Care to guess whose names land in your treasury ledger tonight, Master?'",
        innerThought: "No man in the Nine Provinces plays dirty with half his elegance.",
        reqAffection: 28,
        reqStones: 70,
        reqResources: { spirit_ink: 6 },
        rewardInsight: 1,
        rewardStones: 100,
        affGain: 8,
        trustGain: 6,
        aweGain: 6,
        xpBonus: { skill: "scribing", amount: 50 },
      },
      {
        id: "wn_q2",
        title: "II. Blood-Siphon Betrothal",
        storyPrompt:
          "Scribe a Blood-Siphon Seal in the Talisman Workshop so Wan'er can test your boldest shadow craftsmanship.",
        completionReply:
          "*She catches your wrist and presses the talisman playfully against your chest.* 'Ooh, dark crimson runes~ Tell me, Sovereign—are you sealing enemies, or trying to bind me a little tighter?'",
        innerThought: "Even his talismans carry his scent. I want more.",
        reqAffection: 42,
        reqScrolls: { bloodSeal: 1 },
        rewardInsight: 1,
        rewardStones: 140,
        affGain: 10,
        trustGain: 7,
        aweGain: 6,
      },
      {
        id: "wn_q3",
        title: "III. Unmask the Crimson Moon",
        storyPrompt:
          "Light Velvet Lotus Incense in a private pavilion chamber to hear what Ye Wan'er truly left behind when she climbed your mountain wall.",
        completionReply:
          "*For once her teasing fan drops beside the velvet cushions as she curls against your throat.* 'I spent years wearing masks to survive my father's house... With you, I finally don't have to pretend.'",
        innerThought: "If the world burns around us, I'll pour the wine while we watch.",
        reqAffection: 56,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_waner_complete",
      },
    ],
  },
  {
    companionId: "qingxue",
    title: "Tempering the Frost Sword-Heart",
    subtitle: "Orthodox Doubt & Thawing Steel",
    steps: [
      {
        id: "qx_q1",
        title: "I. Cold Iron Scabbard",
        storyPrompt:
          "Su Qingxue's frost blade is chipping under mounting tribulation pressure. Bring Copper Ore or Cold Iron to reinforce her sheath.",
        completionReply:
          "*She runs gloved fingers over the newly balanced scabbard.* 'Even the Sword Pavilion artisans rarely temper cold edges this cleanly. Thank you... Senior Brother.'",
        innerThought: "Why does his attention feel steadier than all of Azure Peak's elders?",
        reqAffection: 26,
        reqTrust: 30,
        reqResources: { copper_ore: 12 },
        rewardInsight: 1,
        rewardStones: 80,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "mining", amount: 50 },
      },
      {
        id: "qx_q2",
        title: "II. Proof Beneath Falling Snow",
        storyPrompt:
          "Prove your martial & crafting foundation (2+ Artifacts forged, 250+ Party Power) in a moonlit spar beside the Pavilion.",
        completionReply:
          "*Snow swirls around her breathless silhouette as she lowers her frost sword.* 'You matched my seventh stance without drawing blood... Perhaps I judged your silent smile too harshly.'",
        innerThought: "When he stands that close, my sword-heart forgets how to freeze.",
        reqAffection: 40,
        reqPower: 250,
        reqForgedCount: 2,
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 10,
        trustGain: 8,
        aweGain: 8,
      },
      {
        id: "qx_q3",
        title: "III. Snow-Petal Oath",
        storyPrompt:
          "Present 2 Jade Lotuses in quiet candour—asking the Frost Saintess to choose your side over Azure Peak's stale decrees.",
        completionReply:
          "*Her pale cheeks warm crimson as she accepts the frost-white lotus.* 'If the Grand Elders ever force my sword between duty and your pavilion... I already know where I will stand.'",
        innerThought: "Even orthodoxy bends when a single heart refuses to let go.",
        reqAffection: 55,
        reqTrust: 45,
        reqHerbs: { lotus: 2 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_qingxue_complete",
      },
    ],
  },
  {
    companionId: "shenlian",
    title: "The Forbidden Twin-Cauldron",
    subtitle: "Alchemical Heat & Unspoken Longing",
    steps: [
      {
        id: "sl_q1",
        title: "I. Stabilising the Emerald Flame",
        storyPrompt:
          "Grand Alchemist Shen Lian needs Jade Lotuses and Spirit Stones to restore her banned Dual-Harmony cauldron notes.",
        completionReply:
          "*Steam curls against her flushed collar as the cauldron hums smoothly.* 'Sixty years of elders calling my research reckless—and one night with you brings it alive.'",
        innerThought: "My hands haven't trembled at an alchemy bench since I was twenty.",
        reqAffection: 26,
        reqStones: 75,
        reqHerbs: { lotus: 1 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 7,
      },
      {
        id: "sl_q2",
        title: "II. Crimson Orchid Infusion",
        storyPrompt:
          "Deliver 2 Blood Orchids so Shen Lian can refine a potent meridian-awakening tonic—testing its warmth on your pulse.",
        completionReply:
          "*Her warm palm lingers right beneath your throat while she checks your pulse.* 'Your Qi surges remarkably fast... Careful, little Sovereign—this tonic heats more than meridians.'",
        innerThought: "Every 'pulse check' is just an excuse to touch him longer.",
        reqAffection: 40,
        reqHerbs: { orchid: 2 },
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 10,
        trustGain: 8,
        aweGain: 5,
      },
      {
        id: "sl_q3",
        title: "III. Sealed Apothecary Chamber",
        storyPrompt:
          "Bring Velvet Lotus Incense after midnight to finish the forbidden Twin-Cauldron refinement together.",
        completionReply:
          "*She locks the alchemy hall latch with a soft click and loosens her emerald outer sash.* 'Tonight no disciples enter this furnace room... Let your senior alchemist tend your meridians personally.'",
        innerThought: "Sixty lonely winters burned to ash in a single glance.",
        reqAffection: 54,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 240,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_shenlian_complete",
      },
    ],
  },
  {
    companionId: "ruoxi",
    title: "Steel, Sweat & Northern Frost",
    subtitle: "A Warrior's Pride Won Fairly",
    steps: [
      {
        id: "rx_q1",
        title: "I. Heavy Glaive Whetstone",
        storyPrompt:
          "Bai Ruoxi's northern glaive craves denser metal. Bring 15 Copper Ore & prove 180 Party Power.",
        completionReply:
          "*Sparks fly off the grindstone before she flashes a sharp grin.* 'Good weight! You don't hand out flimsy ceremonial trinkets—that already puts you ahead of ten outer elders.'",
        innerThought: "Strength and steel—this man speaks my language.",
        reqAffection: 22,
        reqPower: 180,
        reqResources: { copper_ore: 15 },
        rewardInsight: 1,
        rewardStones: 90,
        affGain: 8,
        trustGain: 7,
        aweGain: 8,
        xpBonus: { skill: "forging", amount: 55 },
      },
      {
        id: "rx_q2",
        title: "II. Five Hundred Blows",
        storyPrompt:
          "Meet Bai Ruoxi in the Martial Arena at 450+ Party Power and bring a Jade Shield Talisman to match her fiercest storm thrust.",
        completionReply:
          "*Chest heaving beside the stone railing, she tosses back a swig of liquor and glares up flushed.* 'You actually held the ring cleanly! Fine... if anyone orders me around, it might as well be you.'",
        innerThought: "My knees are shaking—and not just from the spar.",
        reqAffection: 36,
        reqPower: 450,
        reqScrolls: { shieldTalisman: 1 },
        rewardInsight: 1,
        rewardStones: 165,
        affGain: 10,
        trustGain: 8,
        aweGain: 9,
      },
      {
        id: "rx_q3",
        title: "III. Reclaiming the Northern Banner",
        storyPrompt:
          "Provide 10 Starsteel to reforge her fallen clan's crest beside yours.",
        completionReply:
          "*She kneels on one knee, clasping your hand to her brow—before rising swiftly to steal a bold kiss.* 'My clan's glaive and my stubborn heart both answer to Cloudpeak now.'",
        innerThought: "Let those treacherous elders wait—their reckoning comes with us.",
        reqAffection: 52,
        reqResources: { starsteel: 10 },
        rewardInsight: 2,
        rewardStones: 260,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_ruoxi_complete",
      },
    ],
  },
  {
    companionId: "qingcheng",
    title: "Phoenix Ledger of the Upper Court",
    subtitle: "Blackmail, Wine & Shared Ambition",
    steps: [
      {
        id: "qc_q1",
        title: "I. Greasing the Courier Guilds",
        storyPrompt:
          "Fund Gu Qingcheng's Phoenix courier network with 100 Spirit Stones & 8 Spirit Ink.",
        completionReply:
          "*She seals three midnight dispatches in one fluent motion.* 'By sunrise we'll know which elder owes gambling debts to Crimson Gorge. Careful, darling—competence makes you terribly attractive.'",
        innerThought: "He funds empires without blinking. My kind of predator.",
        reqAffection: 26,
        reqStones: 100,
        reqResources: { spirit_ink: 8 },
        rewardInsight: 1,
        rewardStones: 120,
        affGain: 8,
        trustGain: 7,
        aweGain: 6,
      },
      {
        id: "qc_q2",
        title: "II. Amber Wine & Rival Ledger",
        storyPrompt:
          "Prove your court stature (350+ Party Power) and bring 2 Blood Orchids for a quiet intelligence toast.",
        completionReply:
          "*She pours amber wine across her own ring-adorned fingers, smiling lazily.* 'Still think you're merely a mountain sect master? Half the provinces are already dancing to our tune.'",
        innerThought: "With him, I don't need an emperor's cage—we'll build our own throne.",
        reqAffection: 42,
        reqPower: 350,
        reqHerbs: { orchid: 2 },
        rewardInsight: 1,
        rewardStones: 190,
        affGain: 10,
        trustGain: 8,
        aweGain: 7,
      },
      {
        id: "qc_q3",
        title: "III. Two Halves of One Crown",
        storyPrompt:
          "Light Velvet Lotus Incense inside her upper ledger wing to seal an unspoken sovereign pact.",
        completionReply:
          "*Her golden hairpin clinks softly against the lacquered table as she guides your hand to her waist.* 'Let the others play at loyalty, Sovereign. You and I share the entire chessboard.'",
        innerThought: "Nobody else gets to stand beside him at the summit.",
        reqAffection: 58,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_qingcheng_complete",
      },
    ],
  },
  {
    companionId: "luchen",
    title: "Oath of Cloud & Iron",
    subtitle: "Brotherhood Tested in Battle",
    steps: [
      {
        id: "lc_q1",
        title: "I. Bamboo Sword-Frames",
        storyPrompt:
          "Lu Chen drills the outer vanguard daily. Bring 12 Spirit Bamboo to rebuild training dummies.",
        completionReply:
          "*He wipes sweat from his brow with a bright grin.* 'With proper bamboo frames, our junior disciples won't break wrists on day one. Much obliged, Brother!'",
        innerThought: "A senior brother who actually equips his front line is worth dying for.",
        reqAffection: 24,
        reqTrust: 28,
        reqResources: { spirit_bamboo: 12 },
        rewardInsight: 1,
        rewardStones: 80,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "logging", amount: 50 },
      },
      {
        id: "lc_q2",
        title: "II. Vanguard Shieldwall",
        storyPrompt:
          "Reach 320 Party Power & deliver 1 Lightning Scroll so Lu Chen can practice breaking enemy arrays.",
        completionReply:
          "*Thunder crackles across his sword edge cleanly.* 'That lightning talisman split the practice boulder clean in two! Wherever you point our banner next, I charge first.'",
        innerThought: "No hypocrite elder could ever inspire steel like this.",
        reqAffection: 36,
        reqPower: 320,
        reqScrolls: { lightningScroll: 1 },
        rewardInsight: 1,
        rewardStones: 140,
        affGain: 9,
        trustGain: 9,
        aweGain: 8,
      },
      {
        id: "lc_q3",
        title: "III. Twin Swords Under Dawn",
        storyPrompt:
          "Provide 10 Starsteel and 120 Spirit Stones to forge Lu Chen's sworn vanguard edge.",
        completionReply:
          "*He slams his fist to his chestplate, eyes shining.* 'From Azure Peak to the Nine Heavens—alive or dead, my sword guards your flank, Brother!'",
        innerThought: "May heaven witness this brotherhood never rusts.",
        reqAffection: 50,
        reqTrust: 45,
        reqResources: { starsteel: 10 },
        reqStones: 120,
        rewardInsight: 2,
        rewardStones: 230,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_luchen_complete",
      },
    ],
  },
  {
    companionId: "hanfeng",
    title: "The Broken Legion's Wine-Gourd",
    subtitle: "Old Scars & Unyielding Fists",
    steps: [
      {
        id: "hf_q1",
        title: "I. Spiced Sorghum & Herbs",
        storyPrompt:
          "Han Feng misses frontier liquor steeped with 3 Spirit Grass and 70 Spirit Stones.",
        completionReply:
          "*He takes one roaring gulp and laughs till the rafters shake.* 'Hah! That burns just like the northern frontier! You've got good taste, kid!'",
        innerThought: "First warm cup since my old platoon fell.",
        reqAffection: 24,
        reqStones: 70,
        reqHerbs: { grass: 3 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "hf_q2",
        title: "II. Beast-Hide Gauntlets",
        storyPrompt:
          "Gather 12 Beast Hide from Hunting so Han Feng can wrap fresh knuckle-straps for body tempering.",
        completionReply:
          "*He cracks his knuckles with a deafening snap.* 'Solid hide! Come on—let me teach you three body-tempering stances that crack iron gates.'",
        innerThought: "This young master doesn't shrink from real sweat.",
        reqAffection: 36,
        reqResources: { beast_hide: 12 },
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 9,
        trustGain: 8,
        xpBonus: { skill: "hunting", amount: 65 },
      },
      {
        id: "hf_q3",
        title: "III. Toast to Fallen Brothers",
        storyPrompt:
          "Pour 150 Spirit Stones' worth of memorial spirit-liquor beside the gate ridge at 48+ Brotherhood.",
        completionReply:
          "*He pours half the gourd onto the mountain stone before gripping your shoulder hard.* 'My old platoon's banner died in snow... Today Cloudpeak gives me a reason to carry fists again.'",
        innerThought: "Count on this old iron mountain whenever storms roll in.",
        reqAffection: 48,
        reqStones: 150,
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_hanfeng_complete",
      },
    ],
  },
  {
    companionId: "xiewuyou",
    title: "Ten-Thousand Schemes on the Weiqi Board",
    subtitle: "Obsidian Strategy & Ruthless Trust",
    steps: [
      {
        id: "xw_q1",
        title: "I. Cipher Ink & Sleeves",
        storyPrompt:
          "Xie Wuyou needs 8 Spirit Ink and 80 Spirit Stones to map rival sect supply routes.",
        completionReply:
          "*His gilded fan snaps shut cleanly.* 'Every trade lane mapped down to the mule cart. Watching you fund shadow-work without preaching makes serving you effortless, Sovereign.'",
        innerThought: "Finally, a master who understands weiqi requires sacrificing pawns.",
        reqAffection: 22,
        reqStones: 80,
        reqResources: { spirit_ink: 8 },
        rewardInsight: 1,
        rewardStones: 110,
        affGain: 7,
        trustGain: 8,
        aweGain: 7,
      },
      {
        id: "xw_q2",
        title: "II. Runic Sand Counter-Seals",
        storyPrompt:
          "Bring 12 Runic Sand from Mining to forge untraceable shadow dispatches.",
        completionReply:
          "*He smiles thinly as silver-flecked sand seals the scroll.* 'By dawn, two rival elders will blame each other for missing spirit ores—while our vaults grow fatter.'",
        innerThought: "We think in the exact same shadows.",
        reqAffection: 36,
        reqResources: { runic_sand: 12 },
        rewardInsight: 1,
        rewardStones: 160,
        affGain: 8,
        trustGain: 9,
        aweGain: 8,
      },
      {
        id: "xw_q3",
        title: "III. Burning the Past Archives",
        storyPrompt:
          "Deliver 1 Companion Manual (or 180 Stones) when Trust reaches 44+ to cement an unbreakable strategist covenant.",
        completionReply:
          "*He folds his obsidian fan and bows deeply—rare sincerity replacing his courtly mask.* 'I burned my academy rather than kneel to fools. For you, I'll lay the Nine Provinces at your boots.'",
        innerThought: "My sharpest moves belong exclusively to Cloudpeak's Sovereign.",
        reqAffection: 48,
        reqTrust: 44,
        reqStones: 180,
        rewardInsight: 2,
        rewardStones: 250,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_xiewuyou_complete",
      },
    ],
  },
  {
    companionId: "sutang",
    title: "Lanterns Along the Mist Terrace",
    subtitle: "Sweet Tea, Gossip & Secret Devotion",
    steps: [
      {
        id: "st_q1",
        title: "I. New Bamboo Tea-Screens",
        storyPrompt:
          "Su Tang wants 10 Spirit Bamboo to mend the breezy tea veranda where she gathers outer-sect rumours.",
        completionReply:
          "*She claps delightedly as you set down the emerald bamboo.* 'Now nobody will eavesdrop on us while I tell you everything the elders whispered over breakfast~'",
        innerThought: "He actually listens to every tiny wish I mention.",
        reqAffection: 28,
        reqResources: { spirit_bamboo: 10 },
        rewardInsight: 1,
        rewardStones: 75,
        affGain: 8,
        trustGain: 7,
      },
      {
        id: "st_q2",
        title: "II. Osmanthus Spirit Tea",
        storyPrompt:
          "Bring 2 Spirit Grass & 1 Spirit Qi Pill so Su Tang can steep sweet calming tea for your late evenings.",
        completionReply:
          "*She kneels beside your cushion, pouring steaming tea before leaning close.* 'Careful, Master—this batch is extra sweet. Drink too much and you'll have to stay till sunrise~'",
        innerThought: "Every cup I pour pulls him back to my veranda.",
        reqAffection: 42,
        reqHerbs: { grass: 2 },
        reqPills: 1,
        rewardInsight: 1,
        rewardStones: 120,
        affGain: 10,
        trustGain: 8,
      },
      {
        id: "st_q3",
        title: "III. Embroidered Ribbon Vow",
        storyPrompt:
          "Gift 130 Spirit Stones for silk bolts to weave matching courtyard lantern sashes.",
        completionReply:
          "*She loops a soft autumn-pink ribbon around your wrist and kisses your knuckles shyly.* 'I may just be a tea maid to outsiders—but here in your pavilion, I'm yours first.'",
        innerThought: "Never letting go of this sleeve.",
        reqAffection: 56,
        reqStones: 130,
        rewardInsight: 2,
        rewardStones: 185,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_sutang_complete",
      },
    ],
  },
  {
    companionId: "huaqian",
    title: "Plum Ink on Rooftop Steel",
    subtitle: "Shadow Assassin's Quiet Warmth",
    steps: [
      {
        id: "hq_q1",
        title: "I. Oiled Dagger Wraps",
        storyPrompt:
          "Hua Qian needs 10 Beast Hide to re-wrap her concealed wrist sheaths.",
        completionReply:
          "*She tests a silent draw so swift the lantern flame doesn't flicker.* 'Supple hide. Most masters fear an assassin's blades; you upgrade them.'",
        innerThought: "Strange... I feel safest leaving my back unguarded near him.",
        reqAffection: 24,
        reqResources: { beast_hide: 10 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "hq_q2",
        title: "II. Coded Plum Verse",
        storyPrompt:
          "Deliver 10 Spirit Ink & 1 Blood Orchid so she can transcribe her shadow-guild escape ciphers.",
        completionReply:
          "*She tucks the crimson petal behind her mask ribbon before glancing sideways.* 'One line of poetry for my freedom... and another just for tonight.'",
        innerThought: "No guild contract ever felt worth keeping until now.",
        reqAffection: 40,
        reqResources: { spirit_ink: 10 },
        reqHerbs: { orchid: 1 },
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 10,
        trustGain: 8,
      },
      {
        id: "hq_q3",
        title: "III. Mask Off at Midnight",
        storyPrompt:
          "Meet her atop the Pavilion eaves with 420+ Party Power & 54+ Affection.",
        completionReply:
          "*For the first time, she unhooks her dark silk veil and rests her warm forehead against yours.* 'Only one name stays in my ledger now, Sovereign—and I guard it with every shadow I cast.'",
        innerThought: "Nobody else will ever see my face behind moonlight.",
        reqAffection: 54,
        reqPower: 420,
        rewardInsight: 2,
        rewardStones: 235,
        affGain: 12,
        trustGain: 11,
        setFlag: "bond_huaqian_complete",
      },
    ],
  },
  {
    companionId: "yaoling",
    title: "Bloom of the Nine-Leaf Spirit",
    subtitle: "Sunlit Herb Fairy & Gentle Touch",
    steps: [
      {
        id: "yl_q1",
        title: "I. Morning-Dew Planters",
        storyPrompt:
          "Yao Ling wants 3 Spirit Grass & 10 Spirit Bamboo to nurture rare spirit seedlings.",
        completionReply:
          "*Tiny green buds unfurl straight into her palms as she beams.* 'Look! Even the seedlings adore your Qi aura!'",
        innerThought: "His hands are so warm whenever we tend the terraces together.",
        reqAffection: 26,
        reqHerbs: { grass: 3 },
        reqResources: { spirit_bamboo: 10 },
        rewardInsight: 1,
        rewardStones: 85,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "yl_q2",
        title: "II. Twin-Lotus Salve",
        storyPrompt:
          "Bring 2 Jade Lotuses so Yao Ling can blend cooling meridian balm for your post-combat bruises.",
        completionReply:
          "*She kneels softly to smooth fragrant lotus salve across your collarbone, cheeks bright pink.* 'Hold still... if you move closer like that, my Wood-Spirit Qi goes all dizzy!'",
        innerThought: "Why does healing him make my heart beat faster than fighting?",
        reqAffection: 42,
        reqHerbs: { lotus: 2 },
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 10,
        trustGain: 9,
      },
      {
        id: "yl_q3",
        title: "III. Sanctuary Blossom Promise",
        storyPrompt:
          "Deliver 180 Spirit Stones & reach 56+ Affection to plant an eternal spirit-lotus grove in her name.",
        completionReply:
          "*She twines emerald blossoms around your wrist and hugs your arm tightly.* 'Wherever your sect marches, I'll bloom beside you forever!'",
        innerThought: "My favourite season is whichever one he stays near the garden.",
        reqAffection: 56,
        reqStones: 180,
        rewardInsight: 2,
        rewardStones: 225,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_yaoling_complete",
      },
    ],
  },
];

interface DispatchTemplate {
  id: string;
  title: string;
  subtitle: string;
  category: "companion" | "sect" | "wilds" | "rival";
  speakerId?: string;
  repeatable?: boolean;
  condition: (state: GameState) => boolean;
  text: (state: GameState) => string;
  choices: EncounterChoice[];
}

/** True when the companion with this id has joined Cloudpeak. */
const hasRecruited = (s: GameState, id: string) => s.companions.some((c) => c.id === id && c.recruited);

const DISPATCH_TEMPLATES: DispatchTemplate[] = [
  // ---------------------------------------------------------------------------
  // Companion threads (gated by recruitment, so they never run ahead of the story)
  // ---------------------------------------------------------------------------
  {
    id: "pop_linyue_broth",
    title: "Lotus Broth in the Rain",
    subtitle: "Companion Encounter · Lin Yue",
    category: "companion",
    speakerId: "linyue",
    condition: (s) => hasRecruited(s, "linyue"),
    text: () =>
      `Rain drums on the eaves of your cave abode. Lin Yue waits beneath them with a covered tureen, her hems soaked to the ankle.

"You missed the evening meal again." She lifts the lid; lotus root and ginger. "My brother used to forget to eat whenever he was sulking at the sky. I suppose all great men are alike."

To your Fate Sight her thread is a soft red, and near its end sits a small black knot you have not yet told her about.`,
    choices: [
      {
        tag: "[Warmth] Bring her in out of the rain and share the broth",
        type: "right",
        r: 4,
        d: 0,
        qi: 38,
        stones: 20,
        fame: 3,
        msg: "You ate by candlelight while she talked about Azure Mist. The knot in her thread did not tighten tonight (+Qi).",
      },
      {
        tag: "[Tease] Tell her the cook is sweeter than the soup",
        type: "demon",
        r: 1,
        d: 4,
        qi: 34,
        stones: 30,
        msg: "Lin Yue went red to the ears, scolded you, and stayed until the storm passed (+Qi, +Stones).",
      },
      {
        tag: "[Cultivate] Thank her warmly and return to circulation",
        type: "neutral",
        r: 2,
        d: 1,
        qi: 55,
        stones: 15,
        msg: "Her broth carried a healer's touch; it ran through your meridians like warm water (+55 Qi).",
      },
    ],
  },
  {
    id: "pop_waner_ledger",
    title: "Crimson Silhouette on the Sill",
    subtitle: "Companion Encounter · Ye Wan'er",
    category: "companion",
    speakerId: "waner",
    condition: (s) => hasRecruited(s, "waner"),
    text: () =>
      `Your lattice window slides open without a sound. Ye Wan'er sits on the sill in loose crimson silk, a deacon's seal ring spinning on one finger.

"Deacon Zhou fell asleep over his accounts. Careless of him." Her eyes are bright with the one thing she came for: to watch what you do. "The whole mountain thinks you are a gentle young master. Show me the other one."`,
    choices: [
      {
        tag: "[Fated Villain] Copy his treasury seal and return the ring before dawn",
        type: "demon",
        r: 2,
        d: 6,
        qi: 30,
        stones: 85,
        infamy: 5,
        msg: "By morning Zhou's skimmed silver sat in your vault, and he thanked you for finding his ring. Wan'er laughed for an hour (+85 Stones).",
      },
      {
        tag: "[Immortal] Take the ring and return it to him in front of the Law Hall",
        type: "right",
        r: 6,
        d: 0,
        qi: 30,
        stones: 40,
        fame: 8,
        msg: "Zhou confessed before you asked. Wan'er pouted, then admitted it was the more frightening move (+8 Renown).",
      },
      {
        tag: "[Charm] Lift her down from the sill and call the ring a finder's fee",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 42,
        stones: 55,
        msg: "She let herself be caught, which with Wan'er is never an accident. The ring stayed on your desk (+Stones).",
      },
    ],
  },
  {
    id: "pop_qingxue_scabbard",
    title: "Frost Blade by Starlight",
    subtitle: "Companion Encounter · Su Qingxue",
    category: "companion",
    speakerId: "qingxue",
    condition: (s) => hasRecruited(s, "qingxue"),
    text: () =>
      `On the high terrace Su Qingxue oils her frost blade. She does not turn when you approach.

"You walk more quietly than any elder of Azure Peak." A pause. "Lin Feng still writes to me. Every letter says we were meant to meet. I have begun to hate that word." She raises the blade. "Tell me if my seventh stance leaves an opening."`,
    choices: [
      {
        tag: "[Immortal] Correct her wrist and her stance, nothing more",
        type: "right",
        r: 5,
        d: 0,
        qi: 45,
        stones: 25,
        fame: 6,
        msg: "Her stance closed. Her ears did not quite stop burning (+Qi, +Renown).",
      },
      {
        tag: "[Villain] Tell her a stance written by someone else will always have an opening",
        type: "demon",
        r: 1,
        d: 5,
        qi: 48,
        stones: 35,
        infamy: 4,
        msg: "Su Qingxue glared at you, then tried the stance your way. It was better. She hated that too.",
      },
      {
        tag: "[Pragmatic] Trade sword notes over a pot of jade tea",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 55,
        stones: 30,
        msg: "Two sword-hearts sharpened under the mountain stars (+55 Qi).",
      },
    ],
  },
  {
    id: "pop_shenlian_tonic",
    title: "Steam from the Late Furnace",
    subtitle: "Companion Encounter · Shen Lian",
    category: "companion",
    speakerId: "shenlian",
    condition: (s) => hasRecruited(s, "shenlian"),
    text: () =>
      `Shen Lian steps out of the Nine-Tripod Alchemy Hall with two jade cups, hairpins askew from the furnace heat.

"Dual-Lotus cordial. The same recipe that got me thrown out of Cinnabar Valley." She offers one cup and keeps the other. "The elders called it forbidden. They also bought it by the crate. Drink before it cools, my lord. I need a second opinion that isn't a coward."`,
    choices: [
      {
        tag: "[Intimate] Drink from her cup instead of your own",
        type: "demon",
        r: 1,
        d: 5,
        qi: 68,
        stones: 25,
        msg: "She arched one brow, then laughed low. The furnace embers were long dim before either of you left (+68 Qi).",
      },
      {
        tag: "[Immortal] Circulate it slowly through both your meridians, safely",
        type: "right",
        r: 6,
        d: 0,
        qi: 62,
        stones: 30,
        fame: 5,
        msg: "Clean dual circulation, no backlash. Shen Lian looked almost disappointed (+62 Qi).",
      },
      {
        tag: "[Alchemical] Bottle half the batch for the sect's reserves",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 35,
        stones: 65,
        msg: "Passing guild merchants paid well and asked no questions (+65 Stones).",
      },
    ],
  },
  {
    id: "pop_ruoxi_spar",
    title: "Rooftop Challenge at Dusk",
    subtitle: "Companion Encounter · Bai Ruoxi",
    category: "companion",
    speakerId: "ruoxi",
    condition: (s) => hasRecruited(s, "ruoxi"),
    text: () =>
      `Bai Ruoxi lands on your courtyard roof with two wooden staves and a grin.

"My clan elders sat on cushions too. Right up until they sold me to pay their debts." She tosses one staff down to you. "So. Ten breaths. Show me the cushion hasn't made you soft."`,
    choices: [
      {
        tag: "[Martial] Meet her at full strength and win by half a step",
        type: "right",
        r: 5,
        d: 1,
        qi: 44,
        stones: 45,
        fame: 7,
        msg: "Ruoxi sat on the ridge tiles, breathless and delighted. Strength is the only flattery she trusts (+Qi, +Renown).",
      },
      {
        tag: "[Dominate] Hook her staff away and pin it against the eaves",
        type: "demon",
        r: 1,
        d: 5,
        qi: 40,
        stones: 55,
        infamy: 4,
        msg: "Flushed and furious, she demanded a rematch after dinner. You suspect she will lose on purpose to get it.",
      },
      {
        tag: "[Tactical] Drill vanguard counter-steps together until dark",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 52,
        stones: 40,
        msg: "Your vanguard footwork noticeably tightened (+52 Qi).",
      },
    ],
  },
  {
    id: "pop_qingcheng_auction",
    title: "Two Black-Gold Invitations",
    subtitle: "Companion Encounter · Gu Qingcheng",
    category: "companion",
    speakerId: "qingcheng",
    condition: (s) => hasRecruited(s, "qingcheng"),
    text: () =>
      `Gu Qingcheng slides two black-gold auction passes across your desk.

"An unappraised relic box surfaces at the Jade Harbour river market tonight. The only other serious bidder is a 'trash young master' who buys rusted junk for copper and somehow walks out with treasures." She smiles. "Heaven gave him an appraising eye. It did not give him a purse. Shall we bid politely, or arrange for him to lose it?"`,
    choices: [
      {
        tag: "[Fated Villain] Tip off his creditors and buy the box at half price",
        type: "demon",
        r: 2,
        d: 6,
        qi: 32,
        stones: 110,
        infamy: 6,
        msg: "His creditors arrived mid-bid. Qingcheng toasted you as the hammer fell (+110 Stones).",
      },
      {
        tag: "[Immortal] Bid openly and outclass the room",
        type: "right",
        r: 6,
        d: 0,
        qi: 40,
        stones: 60,
        fame: 10,
        msg: "The merchants bowed to Cloudpeak's open hand. The young master glared at you all the way home (+10 Renown).",
      },
      {
        tag: "[Broker] Sell your second pass to the young master at a tidy markup",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 28,
        stones: 85,
        msg: "Let him find his treasure; you were paid either way (+85 Stones).",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Lin Feng aftermath (flag-gated)
  // ---------------------------------------------------------------------------
  {
    id: "pop_linfeng_retaliation",
    title: "Whispers from Lin Feng's Faction",
    subtitle: "Flag Event · Framed the Exiled Genius",
    category: "rival",
    condition: (s) => s.storyFlags.includes("framed_lin_feng"),
    text: () =>
      `Since Lin Feng's disgrace, his hot-blooded cousin Lin Hao has been cornering outer disciples on the stone steps, swearing your evidence was forged.

He is right, of course. A Shadow Intelligence Hall scout waits for your instructions with the expression of a man who would very much like to be told it was not.`,
    choices: [
      {
        tag: "[Fated Villain] Leak Lin Hao's own gambling slips to the Law Hall",
        type: "demon",
        r: 2,
        d: 8,
        qi: 36,
        stones: 95,
        infamy: 9,
        msg: "Within the hour Lin Hao was scrubbing cauldrons, and nobody remembered what he had been shouting about (+95 Stones).",
      },
      {
        tag: "[Saint's Mask] Pardon him publicly, in front of the elders",
        type: "right",
        r: 8,
        d: 2,
        qi: 32,
        stones: 45,
        fame: 12,
        msg: "The elders wept at your magnanimity. Lin Hao's friends could not meet his eyes afterward.",
      },
      {
        tag: "[Neutral] Double the night patrols and let the rumour starve",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 40,
        stones: 50,
        msg: "Order returned to Cloudpeak's outer steps.",
      },
    ],
  },
  {
    id: "pop_linfeng_rematch",
    title: "Lin Feng's Bow",
    subtitle: "Flag Event · Merciful Restraint",
    category: "rival",
    condition: (s) =>
      s.storyFlags.includes("spared_lin_feng") &&
      !s.storyFlags.includes("lin_feng_released") &&
      !s.storyFlags.includes("lin_feng_harvested"),
    text: () =>
      `Lin Feng waits outside your gate without shouting this time. He holds a box of Spirit Stones in both hands.

"You could have broken me on that stage. You didn't." His jaw works. "The old voice in my ring says you are dangerous. I came to ask how you balance sword and stillness anyway."

Fate Sight shows his gold thread fat with borrowed luck, and still growing.`,
    choices: [
      {
        tag: "[Immortal] Give him honest sword advice and make a friend",
        type: "right",
        r: 8,
        d: 0,
        qi: 48,
        stones: 70,
        fame: 12,
        msg: "Lin Feng bowed low. Whatever the Script had planned for you two, it was not this (+12 Renown).",
      },
      {
        tag: "[Let the Leeks Grow] Teach him a stance with a flaw only you can see",
        type: "demon",
        r: 2,
        d: 7,
        qi: 42,
        stones: 85,
        infamy: 6,
        msg: "He left grateful and stronger. When he peaks, the flaw will open, and his destiny will be ripe (+85 Stones).",
      },
      {
        tag: "[Neutral] Accept the stones politely and part in peace",
        type: "neutral",
        r: 4,
        d: 1,
        qi: 35,
        stones: 80,
        msg: "A clean end to an old grudge (+80 Stones).",
      },
    ],
  },
  {
    id: "pop_courtyard_tea_clash",
    title: "Two Tea Trays at One Door",
    subtitle: "Pavilion Intrigue · Crowded Courtyard",
    category: "companion",
    condition: (s) =>
      s.companions.filter((c) => c.recruited && !c.staysInDomain && c.gender === "female").length >= 2,
    text: () =>
      `You step out of meditation to find two of your companions three paces apart outside your door, each holding a tea tray, each wearing a perfectly polite smile.

Neither has moved in some time. The disciples sweeping the courtyard have swept the same flagstone eleven times.`,
    choices: [
      {
        tag: "[Immortal] Set one table and praise both teas equally",
        type: "right",
        r: 6,
        d: 0,
        qi: 42,
        stones: 35,
        fame: 6,
        msg: "Neither won. Both softened. The disciples were free to sweep elsewhere.",
      },
      {
        tag: "[Fated Villain] Drink one cup in a single swallow and tease them both",
        type: "demon",
        r: 1,
        d: 6,
        qi: 45,
        stones: 45,
        infamy: 5,
        msg: "Laughter and sharp whispers echoed down the lantern hall until midnight.",
      },
      {
        tag: "[Pragmatic] Declare an impromptu Pavilion Council over snacks",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 40,
        stones: 55,
        msg: "Rivalry became very productive gossip (+55 Stones).",
      },
    ],
  },
  {
    id: "pop_envoy_crane",
    title: "Paper Crane from Above the Clouds",
    subtitle: "Flag Event · Envoy's Debt",
    category: "sect",
    condition: (s) => s.storyFlags.includes("crimson_envoy_debt"),
    text: () =>
      `A vermilion paper crane lands on your sleeve and unfolds itself. It is from the Upper Realm courier who once collapsed at your gate.

"A debt is a debt," it reads. "Someone very high above the clouds has asked for the name of the man who rebuilt Cloudpeak. I gave them a false one. Burn this." A satchel of tribute stones is tucked inside the fold.`,
    choices: [
      {
        tag: "[Immortal] Send back healing herbs and decline any further favours",
        type: "right",
        r: 7,
        d: 0,
        qi: 55,
        stones: 90,
        fame: 10,
        msg: "The courier's next crane carried only one word: Understood (+Renown).",
      },
      {
        tag: "[Fated Villain] Ask, gently, who exactly was asking",
        type: "demon",
        r: 2,
        d: 7,
        qi: 50,
        stones: 145,
        infamy: 8,
        msg: "He sent shipping tariffs, patrol routes and a list of names. You kept all of it (+145 Stones).",
      },
      {
        tag: "[Neutral] Keep the stones and burn the crane, as asked",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 45,
        stones: 115,
        msg: "Ash and silver, no strings (+115 Stones).",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Wilds and sect life (repeatable)
  // ---------------------------------------------------------------------------
  {
    id: "pop_mine_relic",
    title: "A Sword in the Ore Shaft",
    subtitle: "Gathering Discovery · Mining",
    category: "wilds",
    repeatable: true,
    condition: (s) => getIdleSkillLevel(s.skillXp?.mining ?? 0) >= 2 || (s.counters?.forged ?? 0) >= 1,
    text: () =>
      `Three fathoms down, your miners strike hollow jade. Inside a shell of Spirit Quartz lies a rusted sword-core of the old Cloudpeak make.

A disciple's name was engraved on the guard. Someone has scraped it away so thoroughly that not even the shape of the strokes remains. You know that kind of erasure. You have seen it on your own name.`,
    choices: [
      {
        tag: "[Artisan] Refine the quartz for the Forge stockpile",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 35,
        stones: 95,
        msg: "The quartz paid for itself twice over (+95 Stones).",
      },
      {
        tag: "[Immortal] Lay the old sword-intent to rest and take only its Qi",
        type: "right",
        r: 6,
        d: 0,
        qi: 85,
        stones: 35,
        fame: 5,
        msg: "Ten thousand years late, someone said a disciple's farewell (+85 Qi).",
      },
      {
        tag: "[Heavenly Demon] Crack the core and drink what is left of its owner",
        type: "demon",
        r: 0,
        d: 7,
        qi: 105,
        stones: 55,
        infamy: 6,
        msg: "Old, bitter sword-marrow flooded your meridians (+105 Qi).",
      },
    ],
  },
  {
    id: "pop_bamboo_fox",
    title: "Spirit Kit in the Bamboo",
    subtitle: "Gathering Discovery · Wilds",
    category: "wilds",
    repeatable: true,
    condition: (s) =>
      getIdleSkillLevel(s.skillXp?.logging ?? 0) >= 2 ||
      getIdleSkillLevel(s.skillXp?.hunting ?? 0) >= 2 ||
      s.day >= 3,
    text: () =>
      `A silver-furred spirit fox drops out of the bamboo with a stolen pouch of herbs in its jaws. It tilts its head at you, weighing whether you are worth running from.`,
    choices: [
      {
        tag: "[Immortal] Toss it a spirit fruit and follow it home",
        type: "right",
        r: 6,
        d: 0,
        qi: 75,
        stones: 45,
        fame: 5,
        msg: "It led you to an untouched dew spring in a moss hollow (+75 Qi).",
      },
      {
        tag: "[Hunter] Find its hoard of shiny river stones",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 35,
        stones: 90,
        msg: "The kit fled up a stalk, chattering insults. Its hoard was mostly Spirit Stones (+90 Stones).",
      },
      {
        tag: "[Demon] Draw out its illusion pearl before you let it go",
        type: "demon",
        r: 0,
        d: 6,
        qi: 90,
        stones: 60,
        infamy: 5,
        msg: "Cold fox-fire settled in your dantian (+90 Qi, +60 Stones).",
      },
    ],
  },
  {
    id: "pop_sutang_mingyue_duet",
    title: "Pipa Lessons on the Lotus Bridge",
    subtitle: "Pavilion Duet · Su Tang & Ming Yue",
    category: "companion",
    condition: (s) => hasRecruited(s, "sutang") && hasRecruited(s, "mingyue"),
    text: () =>
      `On the lotus bridge Ming Yue is teaching Su Tang to hold a pipa. Su Tang keeps stopping to repeat gossip; Ming Yue keeps tapping her knuckles with a plectrum.

"She hears everything on this mountain," Ming Yue tells you, amused. "If she could play as well as she listens, I would be out of work."`,
    choices: [
      {
        tag: "[Warm] Applaud and ask for a song",
        type: "right",
        r: 5,
        d: 0,
        qi: 55,
        stones: 35,
        fame: 4,
        msg: "Ming Yue played; Su Tang managed three whole bars. Sonic qi rippled across the pond (+Qi).",
      },
      {
        tag: "[Playful] Sit between them and request the gossip instead",
        type: "demon",
        r: 1,
        d: 5,
        qi: 60,
        stones: 45,
        msg: "Su Tang told you which elder is skimming herbs and which disciple is in love. Ming Yue pretended not to listen.",
      },
      {
        tag: "[Quiet] Leave honey wine at the rail and withdraw",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 40,
        stones: 50,
        msg: "Their music followed you up to your meditation window.",
      },
    ],
  },
  {
    id: "pop_merchant_caravan",
    title: "A Caravan Below the Ridge",
    subtitle: "Sect Road · Trade Opportunity",
    category: "sect",
    repeatable: true,
    condition: (s) => s.realmIndex >= 1 || s.day >= 2,
    text: () =>
      `Lantern wagons with Jade Metropolis crests stop beneath Cloudpeak Ridge. The caravan master offers surplus stock for a quick escort through the pass.

"They say a gentle young master rebuilt the ruins up there," he tells your gate disciple. "Polite fellow, I hear. Wouldn't hurt a fly." The gate disciple says nothing at all.`,
    choices: [
      {
        tag: "[Immortal] Grant free road talismans and earn guild goodwill",
        type: "right",
        r: 6,
        d: 0,
        qi: 40,
        stones: 70,
        fame: 10,
        msg: "The caravan master sang Cloudpeak's praises all the way to Jade Harbour (+10 Renown).",
      },
      {
        tag: "[Fated Villain] Levy a courteous 'mountain fog maintenance toll'",
        type: "demon",
        r: 2,
        d: 6,
        qi: 30,
        stones: 135,
        infamy: 6,
        msg: "They paid with smiles, thanking you for your kindness (+135 Stones).",
      },
      {
        tag: "[Trade] Barter sect surplus at a fair price",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 35,
        stones: 105,
        msg: "A brisk, honest roadside deal (+105 Stones).",
      },
    ],
  },
  {
    id: "pop_disciple_petition",
    title: "A Petition at Midnight",
    subtitle: "Sect Governance · Cloudpeak Hall",
    category: "sect",
    repeatable: true,
    condition: (s) => s.companions.filter((c) => c.recruited).length >= 1,
    text: () =>
      `Two exhausted outer disciples kneel outside your hall with conflicting herb ledgers. One accuses a senior deacon of skimming the morning harvest from the Mystic Herb Terrace.

Neither dares look up. Rumour says the master of Cloudpeak never raises his voice. Rumour also says he never needs to.`,
    choices: [
      {
        tag: "[Immortal] Audit the ledger and restore the stolen share",
        type: "right",
        r: 7,
        d: 0,
        qi: 45,
        stones: 60,
        fame: 9,
        msg: "The terraces cheered your swift justice (+9 Renown).",
      },
      {
        tag: "[Fated Villain] Fine the deacon double and keep half",
        type: "demon",
        r: 3,
        d: 6,
        qi: 35,
        stones: 125,
        infamy: 5,
        msg: "Both disciples bowed in gratitude while your vault grew heavier (+125 Stones).",
      },
      {
        tag: "[Neutral] Reassign both shifts and dismiss them",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 50,
        stones: 75,
        msg: "Quiet administration kept the harvest moving.",
      },
    ],
  },
  {
    id: "pop_heavenly_comet",
    title: "Violet Comet over Cloudpeak",
    subtitle: "Celestial Omen · Cultivation Surge",
    category: "wilds",
    repeatable: true,
    condition: (s) => s.realmIndex >= 2,
    text: () =>
      `A streak of violet starlight splits the night above the Scripture Tower and showers the peaks in dense primordial Qi.

Through Fate Sight the falling light is threaded with gold, and every thread bends the same way: toward wherever this era's Sons of Destiny happen to be sleeping. Heaven does not like to waste a miracle on you.`,
    choices: [
      {
        tag: "[Meditate] Pull the starlight down into your own dantian",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 140,
        stones: 40,
        msg: "Starlight Qi flooded your meridians like molten jade (+140 Qi).",
      },
      {
        tag: "[Immortal] Spread it across your companions' pavilions",
        type: "right",
        r: 8,
        d: 0,
        qi: 90,
        stones: 50,
        fame: 10,
        msg: "Every pavilion woke to silver mist that washed away fatigue (+Renown).",
      },
      {
        tag: "[Heavenly Demon] Bend the gold threads and keep the miracle",
        type: "demon",
        r: 0,
        d: 8,
        qi: 110,
        stones: 110,
        infamy: 7,
        msg: "Somewhere a Son of Destiny woke with nothing in his hands. The comet shards cooled in yours (+110 Qi, +110 Stones).",
      },
    ],
  },
  {
    id: "pop_harem_tea_rivalry",
    title: "Frost and Fire over Jasmine Tea",
    subtitle: "Inner Court · Su Qingxue & Ye Wan'er",
    category: "companion",
    repeatable: true,
    condition: (s) => hasRecruited(s, "qingxue") && hasRecruited(s, "waner"),
    text: () =>
      `On the Inner Court veranda Su Qingxue and Ye Wan'er share a tea table. Frost rimes one half of the pot; crimson fire keeps the other half boiling.

"She cheats at weiqi," Qingxue says. "She thinks I can't tell," Wan'er answers, and smiles at Qingxue a beat too long. Then both of them look at you, as if you had started it.`,
    choices: [
      {
        tag: "[Sovereign] Sit between them and claim both cups",
        type: "demon",
        r: 2,
        d: 6,
        qi: 95,
        stones: 65,
        msg: "Qingxue's ears went pink; Wan'er leaned on your shoulder in triumph. The tea stayed half frozen, half boiling (+95 Qi, +65 Stones).",
        setFlag: "velvet_court_truce",
      },
      {
        tag: "[Warm] Praise Qingxue's sword and Wan'er's wit in equal measure",
        type: "right",
        r: 6,
        d: 1,
        qi: 85,
        stones: 50,
        fame: 6,
        msg: "Both softened and poured snow-lotus tea into your cup together (+85 Qi).",
      },
      {
        tag: "[Playful] Suggest they settle it with a sparring match instead",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 105,
        stones: 45,
        msg: "The match ended in a draw and a great deal of laughter. Neither will say who suggested the rematch (+105 Qi).",
      },
    ],
  },
  {
    id: "pop_crowned_favorite_envy",
    title: "Whispers under the Plum Arch",
    subtitle: "Inner Court · Crowned Favourite",
    category: "companion",
    repeatable: true,
    condition: (s) =>
      Boolean(s.favoriteCompanionId) &&
      s.companions.filter((c) => c.recruited && c.gender === "female").length >= 2,
    text: (s) => {
      const fav = s.companions.find((c) => c.id === s.favoriteCompanionId);
      const other = s.companions.find(
        (c) => c.recruited && c.gender === "female" && c.id !== s.favoriteCompanionId
      );
      return `${other?.name ?? "One of your companions"} meets you beneath the plum-blossom arch with a jar of spiced peach wine and a carefully casual expression.

"${fav?.name ?? "Your favourite"} has a hairpin now, I hear." She uncorks the jar. "I don't want a hairpin. I want an evening."`;
    },
    choices: [
      {
        tag: "[Indulgent] Give her the evening, starting now",
        type: "demon",
        r: 1,
        d: 6,
        qi: 100,
        stones: 60,
        msg: "The jar was empty by moonrise, and her pout was long gone (+100 Qi, +60 Stones).",
      },
      {
        tag: "[Harmonious] Invite her to join you and your favourite under the lanterns",
        type: "right",
        r: 6,
        d: 2,
        qi: 90,
        stones: 70,
        fame: 6,
        msg: "Three cups, one table, and by midnight the two of them were trading stories about you (+90 Qi, +70 Stones).",
      },
      {
        tag: "[Regal] Give her a carved jade token of her own",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 75,
        stones: 80,
        msg: "She turned the token over in her fingers and smiled like she had won something (+75 Qi, +80 Stones).",
      },
    ],
  },
  {
    id: "pop_linyue_alchemy_steam",
    title: "Steam in the Pill Hall",
    subtitle: "Midnight Visit · Lin Yue",
    category: "companion",
    speakerId: "linyue",
    repeatable: true,
    condition: (s) => hasRecruited(s, "linyue"),
    text: () =>
      `A paper-crane talisman taps at your window: "The healing pill is condensing and I can't hold the fire alone. Please hurry!"

In the Alchemy Hall Lin Yue is flushed from the furnace heat, both hands on the tripod. "Brother always said I was too soft for alchemy," she pants. "Help me prove him wrong."`,
    choices: [
      {
        tag: "[Close] Steady her hands from behind and hold the fire with her",
        type: "demon",
        r: 2,
        d: 5,
        qi: 115,
        stones: 50,
        msg: "The pill condensed. Lin Yue did not step away right away, and you did not ask her to (+115 Qi).",
      },
      {
        tag: "[Immortal] Feed calm Wood Qi into the tripod and let her lead",
        type: "right",
        r: 7,
        d: 0,
        qi: 95,
        stones: 75,
        fame: 5,
        msg: "Three extra pills chimed into being. Lin Yue nearly cried with pride (+95 Qi, +75 Stones).",
      },
      {
        tag: "[Merchant] Bottle the surplus pill-dew for the Qingyun market",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 60,
        stones: 130,
        msg: "Noble matrons paid handsomely for Cloudpeak healing dew (+130 Stones).",
      },
    ],
  },
  {
    id: "pop_shenlian_moon_hotspring",
    title: "A Petal on the Desk",
    subtitle: "Private Invitation · Shen Lian",
    category: "companion",
    speakerId: "shenlian",
    repeatable: true,
    condition: (s) => hasRecruited(s, "shenlian"),
    text: () =>
      `A single crimson lotus petal rests on your desk, scented with Shen Lian's sandalwood. On the back, in her sharp hand: "The upper spring is empty tonight. Bring the wine. Leave the guards. Leave the saintly face too, my lord; I find it tiresome."`,
    choices: [
      {
        tag: "[Passion] Go, and leave the mask at the door",
        type: "demon",
        r: 1,
        d: 7,
        qi: 125,
        stones: 55,
        msg: "Steam, low laughter, and a lamp that went out early (+125 Qi).",
      },
      {
        tag: "[Refined] Listen to her zither by the warm pool and circulate Qi together",
        type: "right",
        r: 6,
        d: 1,
        qi: 110,
        stones: 65,
        fame: 6,
        msg: "Her music settled into your dantian like warm rain (+110 Qi, +65 Stones).",
      },
      {
        tag: "[Leverage] Ask to see her ledger of the elders who bought her 'forbidden' elixirs",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 70,
        stones: 140,
        msg: "Three righteous sects sent 'gifts' within the week, for reasons they did not explain (+140 Stones).",
      },
    ],
  },
  {
    id: "pop_ancient_stele_rubbing",
    title: "The Stele behind the Scripture Tower",
    subtitle: "Cloudpeak Lore · Old Ruins",
    category: "wilds",
    repeatable: true,
    condition: (s) => (s.buildings.scripture_tower ?? 0) >= 1 || s.realmIndex >= 1,
    text: () =>
      `Clearing ivy behind the Scripture Tower, disciples uncover a cracked basalt stele from Cloudpeak's founding, ten thousand years old.

It records the first oath of the sect. Where the founder's name should be, the stone is smooth as water. The disciples think it weathered away. You recognise the handwriting of everything that remains. It is yours.`,
    choices: [
      {
        tag: "[Scholar] Copy the surviving text into the Scripture Tower",
        type: "right",
        r: 7,
        d: 0,
        qi: 105,
        stones: 65,
        fame: 8,
        msg: "Old breathing cadences, in your own words, rejoined the archive (+105 Qi, +8 Renown).",
      },
      {
        tag: "[Sovereign] Unearth the sect seal you buried beneath it",
        type: "demon",
        r: 1,
        d: 7,
        qi: 95,
        stones: 120,
        infamy: 6,
        msg: "Your fingers found the hiding place before your memory did. The old seal woke at your touch (+95 Qi, +120 Stones).",
      },
      {
        tag: "[Artisan] Sell ink rubbings to collectors in the Metropolis",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 65,
        stones: 135,
        msg: "Collectors paid generously for 'anonymous ancient calligraphy' (+135 Stones).",
      },
    ],
  },
  {
    id: "pop_ruoxi_midnight_spar",
    title: "Steel under the Full Moon",
    subtitle: "Midnight Arena · Bai Ruoxi",
    category: "companion",
    speakerId: "ruoxi",
    repeatable: true,
    condition: (s) => hasRecruited(s, "ruoxi"),
    text: () =>
      `After midnight, a heavy glaive whistles in the Celestial Martial Arena. Bai Ruoxi trains alone, sleeves tied back, breath steaming in the cold.

She sees you at the edge of the ring and does not stop. "Frostveil rule," she calls. "If you step in, you fight."`,
    choices: [
      {
        tag: "[Dominant] Disarm her in three moves",
        type: "demon",
        r: 1,
        d: 7,
        qi: 120,
        stones: 55,
        msg: "Back against the arena pillar, Ruoxi lifted her chin and asked, very quietly, for the fourth move (+120 Qi, +55 Stones).",
      },
      {
        tag: "[Martial] Trade a hundred full-strength exchanges",
        type: "right",
        r: 7,
        d: 0,
        qi: 135,
        stones: 50,
        fame: 7,
        msg: "The shockwaves cleared a bottleneck in both your meridians (+135 Qi).",
      },
      {
        tag: "[Tender] Toss her a jar of northern ice-wine and see to her sore shoulder",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 95,
        stones: 70,
        msg: "She told you about the clan that sold her, for the first time, between sips (+95 Qi, +70 Stones).",
      },
    ],
  },
  {
    id: "pop_qingcheng_caravan_bet",
    title: "The Ledger in the Candlelit Study",
    subtitle: "Treasury Intrigue · Gu Qingcheng",
    category: "companion",
    speakerId: "qingcheng",
    repeatable: true,
    condition: (s) => hasRecruited(s, "qingcheng"),
    text: () =>
      `Gu Qingcheng sits on the edge of your desk after hours, a gilded abacus in her lap.

"I cornered three spirit-silk futures in Jade Harbour today, using a cipher the Upper Court still thinks nobody can read." She clicks a bead into place. "Guess the margin, Sovereign, and you may name my reward."`,
    choices: [
      {
        tag: "[Intimate] Guess correctly, and name it",
        type: "demon",
        r: 1,
        d: 7,
        qi: 115,
        stones: 110,
        msg: "The abacus slid off the desk. Neither of you picked it up for some time (+115 Qi, +110 Stones).",
      },
      {
        tag: "[Sovereign] Reinvest half into the Spirit Vein and reward her with a jade seal",
        type: "right",
        r: 6,
        d: 1,
        qi: 90,
        stones: 145,
        fame: 7,
        msg: "Qingcheng approved of your long sight. She does not approve of much (+90 Qi, +145 Stones).",
      },
      {
        tag: "[Shrewd] Liquidate the whole position tonight",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 60,
        stones: 185,
        msg: "Silver chests rolled through the Grand Mountain Gate before sunrise (+185 Stones).",
      },
    ],
  },
  {
    id: "pop_pavilion_lantern_banquet",
    title: "Lanterns on the Lotus Pond",
    subtitle: "Seasonal Festival · Crimson-Jade Inner Pavilion",
    category: "companion",
    repeatable: true,
    condition: (s) => s.companions.filter((c) => c.recruited && c.gender === "female").length >= 3,
    text: () =>
      `Your companions have moored a painted boat in the middle of the lotus pond and strung it with red lanterns. Someone has brought wine; someone else has brought a pipa; someone has brought a list of grievances, and is pretending she hasn't.

"Sovereign," they call across the water. "You're late."`,
    choices: [
      {
        tag: "[Emperor] Recline among the cushions and let them pour",
        type: "demon",
        r: 2,
        d: 8,
        qi: 145,
        stones: 75,
        setFlag: "velvet_court_truce",
        msg: "Wine, laughter and fluttering sleeves; the grievances were forgotten by the third cup (+145 Qi).",
      },
      {
        tag: "[Harmonious] Compose a verse for each of them",
        type: "right",
        r: 8,
        d: 0,
        qi: 125,
        stones: 85,
        fame: 10,
        setFlag: "velvet_court_truce",
        msg: "Every verse was kept, and compared, and argued over for a week (+125 Qi, +85 Stones, +10 Renown).",
      },
      {
        tag: "[Playful] Release a hundred wish-lanterns together",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 115,
        stones: 90,
        msg: "Golden reflections danced on the water until dawn (+115 Qi, +90 Stones).",
      },
    ],
  },
  {
    id: "pop_domain_maiden_tribute",
    title: "A Palanquin from an Allied Domain",
    subtitle: "Domain Sovereign · Envoy",
    category: "companion",
    repeatable: true,
    condition: (s) => Object.keys(s.realmStatus ?? {}).length >= 1,
    text: (s) => {
      const maiden = s.companions.find((c) => c.staysInDomain && c.recruited);
      return `A gilded palanquin arrives from ${maiden?.name ?? "one of your allied domain rulers"}, bearing tribute chests and a jade voice-slip that plays only against your ear.

"My domain is quiet. The Script has stopped sending heroes to my door since you came." A pause, and a softer voice. "It is strange how quiet a throne can be."`;
    },
    choices: [
      {
        tag: "[Sovereign] Reply with a Qi-imprinted talisman promising a visit",
        type: "demon",
        r: 2,
        d: 6,
        qi: 120,
        stones: 130,
        msg: "Her answer came within the hour, with an extra chest (+120 Qi, +130 Stones).",
      },
      {
        tag: "[Righteous] Send Cloudpeak wards for her border garrisons",
        type: "right",
        r: 8,
        d: 0,
        qi: 105,
        stones: 115,
        fame: 10,
        msg: "Allied domains praised your covenant (+105 Qi, +115 Stones, +10 Renown).",
      },
      {
        tag: "[Treasury] Feed the tribute into the Spirit Vein",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 85,
        stones: 165,
        msg: "Domain tribute enriched the mountain (+85 Qi, +165 Stones).",
      },
    ],
  },
  {
    id: "pop_spirit_beast_tide_warning",
    title: "Wolves at the Palisade",
    subtitle: "Frontier Defence · Cloudpeak Watch",
    category: "wilds",
    repeatable: true,
    condition: (s) => s.realmIndex >= 1,
    text: () =>
      `Watchtower bells ring at dusk. A pack of Iron-Back Spirit Wolves is pressing against the outer palisade, fleeing a tremor deep in the mountains.

It is the third beast tide this season, and each one has arrived on the night you sat down to break through. Through Fate Sight, the alpha's thread is black. It was sent.`,
    choices: [
      {
        tag: "[Vanguard] Lead your party out, cull the alpha and spare the pack",
        type: "right",
        r: 8,
        d: 0,
        qi: 100,
        stones: 95,
        fame: 9,
        msg: "The pack scattered once the black thread snapped. Prime beast cores were yours (+100 Qi, +95 Stones).",
      },
      {
        tag: "[Heavenly Demon] Raise a Blood-Siphon array and eat the Correction whole",
        type: "demon",
        r: 0,
        d: 9,
        qi: 150,
        stones: 70,
        infamy: 8,
        msg: "Heaven sent you wolves. You sent back bones (+150 Qi).",
      },
      {
        tag: "[Tactical] Funnel the stampede toward a rival clan's illegal mine",
        type: "neutral",
        r: 1,
        d: 6,
        qi: 80,
        stones: 135,
        msg: "The wolves wrecked the rival camp; your disciples salvaged the ore (+135 Stones).",
      },
    ],
  },
  {
    id: "pop_sword_washing_assembly",
    title: "Envoys of the Sword-Washing Assembly",
    subtitle: "Righteous Alliance · Grand Mountain Gate",
    category: "sect",
    repeatable: true,
    condition: (s) => s.realmIndex >= 3,
    text: () =>
      `Young sword prodigies from three Righteous Alliance sects arrive at the Grand Mountain Gate, "to witness Cloudpeak's revival." Their leader wears a jade pendant engraved with a hero's name and the expression of a man who has rehearsed a speech.

You have read this scene before, in the Script. In it, a visiting prodigy humiliates the villain's sect. The prodigy is looking at you right now.`,
    choices: [
      {
        tag: "[Immortal] Answer with a single sword-intent that teaches rather than wounds",
        type: "right",
        r: 10,
        d: 0,
        qi: 130,
        stones: 90,
        fame: 14,
        msg: "They came to slap Cloudpeak's face and left bowing to the ground, with gifts (+130 Qi, +14 Renown).",
      },
      {
        tag: "[Fated Villain] Let their champion speak his piece, then end it in one breath",
        type: "demon",
        r: 1,
        d: 10,
        qi: 120,
        stones: 155,
        infamy: 12,
        msg: "His rehearsed speech ended mid-sentence. His sect's wagered manuals did not (+155 Stones).",
      },
      {
        tag: "[Host] Sell gallery seats and Cloudpeak talismans",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 85,
        stones: 170,
        msg: "The talisman stall sold out by noon (+170 Stones).",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // The Script and its Corrections
  // ---------------------------------------------------------------------------
  {
    id: "pop_correction_falling_tile",
    title: "The Tile That Fell Twice",
    subtitle: "Heavenly Script · Correction",
    category: "wilds",
    condition: (s) => s.realmIndex >= 1,
    text: () =>
      `A roof tile slides from the Scripture Tower and shatters exactly where you stood a breath ago. A moment later, a second tile falls on the exact same spot.

No wind. No loose mortar. To Fate Sight, a single black filament hangs in the air where your head should have been, already fading.

Heaven is not subtle. It is merely patient.`,
    choices: [
      {
        tag: "[Immortal] Check that no disciple was standing nearby, then let it go",
        type: "right",
        r: 6,
        d: 0,
        qi: 60,
        stones: 30,
        fame: 5,
        msg: "Nobody else was hurt. That, you decide, is the only part that matters (+Qi).",
      },
      {
        tag: "[Fated Villain] Thank the heavens loudly for their kind attention",
        type: "demon",
        r: 1,
        d: 6,
        qi: 75,
        stones: 40,
        infamy: 4,
        msg: "The disciples thought you were joking. The sky, perhaps, did not (+Qi).",
      },
      {
        tag: "[Scholar] Trace the black filament back as far as Fate Sight allows",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 90,
        stones: 20,
        msg: "It led upward, past the clouds, and snapped. You learned what a Correction feels like from the inside (+90 Qi).",
      },
    ],
  },
  {
    id: "pop_script_coincidence_market",
    title: "Too Many Coincidences",
    subtitle: "Heavenly Script · Correction",
    category: "rival",
    condition: (s) => s.realmIndex >= 3,
    text: () =>
      `In one week: the Qingyun herb broker raised his prices only for Cloudpeak, a respected elder "accidentally" accused your disciples of theft, and a hailstorm fell on your Mystic Herb Terrace and nowhere else.

Your Shadow Intelligence Hall scout lays out the reports in a neat row. "My lord, either the whole province has decided to dislike us on the same day..." He does not finish the sentence. He has worked out the other possibility.`,
    choices: [
      {
        tag: "[Immortal] Answer each misfortune openly and fairly",
        type: "right",
        r: 8,
        d: 0,
        qi: 70,
        stones: 80,
        fame: 10,
        msg: "Every accusation collapsed in daylight. The province decided it liked Cloudpeak after all (+10 Renown).",
      },
      {
        tag: "[Fated Villain] Let each 'accident' land on someone who deserves it",
        type: "demon",
        r: 1,
        d: 8,
        qi: 80,
        stones: 125,
        infamy: 7,
        msg: "The broker, the elder and the hail all found new targets. Heaven's ink, redirected (+125 Stones).",
      },
      {
        tag: "[Patient] Change nothing and record every coincidence",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 95,
        stones: 70,
        msg: "Patterns emerged. The Script has habits, and now you know three of them (+95 Qi).",
      },
    ],
  },
  {
    id: "pop_fate_harvest_glimmer",
    title: "Loose Gold in the Wind",
    subtitle: "Fate Harvest · After the Battle",
    category: "rival",
    repeatable: true,
    condition: (s) => Object.keys(s.realmStatus ?? {}).length >= 1,
    text: () =>
      `Days after the campaign, a filament of loose gold drifts across Cloudpeak Ridge like gossamer. It is a scrap of borrowed luck that snapped free when a Son of Destiny fell short of his Script.

It is warm to the touch, and it hums with stories that will now never happen.`,
    choices: [
      {
        tag: "[Release] Let it go back into the world for whoever needs it",
        type: "right",
        r: 9,
        d: 0,
        qi: 80,
        stones: 70,
        fame: 10,
        msg: "Below the ridge, a mortal farmer found his lost son that afternoon. You choose to believe it was connected (+10 Renown).",
      },
      {
        tag: "[Harvest] Draw it into your dantian",
        type: "demon",
        r: 0,
        d: 9,
        qi: 160,
        stones: 60,
        infamy: 6,
        msg: "Heaven's favour tastes of honey and iron (+160 Qi).",
      },
      {
        tag: "[Redirect] Weave it into the sect's Spirit Vein",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 90,
        stones: 150,
        msg: "For a week, every disciple's cauldron came out a grade higher (+150 Stones).",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Rumours of the Sons of Destiny (gated by realm so they arrive with their arcs)
  // ---------------------------------------------------------------------------
  {
    id: "pop_rumor_ring_grandpa",
    title: "The Exile with the Talking Ring",
    subtitle: "Rumour · Azure Mist Spirit Valley",
    category: "rival",
    condition: (s) => s.realmIndex >= 1,
    text: () =>
      `Tea-house talk from Qingyun Market: Lin Feng, the Azure Mist genius whose meridians were crippled and whose clan cast him out, has suddenly recovered. He mutters to his ring when he thinks no one is listening. The ring, people swear, mutters back.

"Exiled genius, ancient soul in an heirloom, broken engagement," you murmur. The tea girl, pouring, has no idea why you are smiling.`,
    choices: [
      {
        tag: "[Immortal] Send word to Azure Mist that Cloudpeak bears him no ill will",
        type: "right",
        r: 6,
        d: 0,
        qi: 45,
        stones: 40,
        fame: 6,
        msg: "Fairy Yun Xi's reply was brief and wary, but warmer than you expected (+Renown).",
      },
      {
        tag: "[Let the Leeks Grow] Quietly arrange for a treasure to 'fall' in his path",
        type: "demon",
        r: 1,
        d: 6,
        qi: 50,
        stones: 60,
        infamy: 4,
        msg: "Let him grow fat on fortune. A fuller harvest later (+Stones).",
      },
      {
        tag: "[Neutral] Pay the storyteller for everything else he knows",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 40,
        stones: 55,
        msg: "Three stories, two lies, one useful detail about the ring's voice: it calls itself Elder Mo.",
      },
    ],
  },
  {
    id: "pop_rumor_peach_blossom",
    title: "The Peach-Blossom Wanderer",
    subtitle: "Rumour · Crimson Lotus Gorge",
    category: "rival",
    condition: (s) => s.realmIndex >= 3,
    text: () =>
      `A travelling courtesan at the Qingyun inn has a story: a handsome wanderer named Chu Tianming fell off a cliff into the Crimson Lotus Gorge, landed in a hot spring, and climbed out holding a forbidden manual and the attention of three different women.

"They call him the flower-reaper's heir," she says. "Peach blossoms follow him wherever he walks." Your Fate Sight agrees. So many red threads trail from him that he looks like a man caught in a net.`,
    choices: [
      {
        tag: "[Immortal] Warn the Gorge's women that his luck is not their fate",
        type: "right",
        r: 7,
        d: 0,
        qi: 50,
        stones: 45,
        fame: 8,
        msg: "Some laughed. A few listened. One red thread, somewhere, came loose (+8 Renown).",
      },
      {
        tag: "[Fated Villain] Make sure he hears that Cloudpeak's master mocked him",
        type: "demon",
        r: 1,
        d: 7,
        qi: 55,
        stones: 70,
        infamy: 6,
        msg: "Heroes who come to slap your face always arrive on schedule. Now you know when (+Stones).",
      },
      {
        tag: "[Neutral] Buy the courtesan's map of the Gorge's hot springs",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 45,
        stones: 65,
        msg: "Every spring, every guard post, and one note in the margin: Chi Lian bites.",
      },
    ],
  },
  {
    id: "pop_huaqian_contract",
    title: "The Price on Your Head",
    subtitle: "Companion Encounter · Hua Qian",
    category: "companion",
    speakerId: "huaqian",
    condition: (s) => hasRecruited(s, "huaqian"),
    text: () =>
      `Hua Qian drops a blood-red contract slip onto your table and sits on the windowsill to watch you read it.

"The Blood-Lotus doubled the bounty on you. Anonymous client. Paid in gold that has never been handled by a mortal." She tilts her head. "I could take it, you know. Then I'd be rich, and terribly bored. Tell me why I shouldn't."`,
    choices: [
      {
        tag: "[Immortal] Tell her the truth: she already chose, the night she spared you",
        type: "right",
        r: 7,
        d: 0,
        qi: 60,
        stones: 50,
        fame: 5,
        msg: "She tore the slip in half without a word and stayed on the sill until dawn (+Qi).",
      },
      {
        tag: "[Fated Villain] Suggest she accept the money and deliver a corpse that isn't yours",
        type: "demon",
        r: 1,
        d: 8,
        qi: 55,
        stones: 150,
        infamy: 7,
        msg: "Hua Qian's laugh was the most delighted sound you have heard from her. The bounty paid out (+150 Stones).",
      },
      {
        tag: "[Curious] Ask her to trace where the heavenly gold came from",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 70,
        stones: 80,
        msg: "Every trail ended at a cloud. Someone above the Nine Provinces wants this story to go a certain way (+70 Qi).",
      },
    ],
  },
  {
    id: "pop_rumor_trash_young_master",
    title: "The Trash Young Master's Rusted Pot",
    subtitle: "Rumour · Jade Merchant Metropolis",
    category: "rival",
    condition: (s) => s.realmIndex >= 4,
    text: () =>
      `The talk of Jade Harbour: Fang Yi, the useless third son of a fallen merchant clan, bought a rusted cooking pot at a roadside stall for three coppers. Under the rust was a Heaven-grade cauldron.

Last month it was a cracked jade that held a sword spirit. The month before, a "worthless" scroll. Heiress Zhao Linyu has started following him to every auction. The appraisers have started crying.`,
    choices: [
      {
        tag: "[Immortal] Buy out the roadside stalls so honest sellers aren't cheated",
        type: "right",
        r: 7,
        d: 0,
        qi: 45,
        stones: 70,
        fame: 9,
        msg: "Stall keepers were paid fair prices for once. Fang Yi found nothing that week (+9 Renown).",
      },
      {
        tag: "[Fated Villain] Plant a 'treasure' in his path that you want him to find",
        type: "demon",
        r: 1,
        d: 7,
        qi: 50,
        stones: 95,
        infamy: 6,
        msg: "His heavenly eye found exactly what you put there. Where it leads him is your business (+95 Stones).",
      },
      {
        tag: "[Shrewd] Hire someone to follow him and buy whatever he looks at twice",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 40,
        stones: 120,
        msg: "Heaven gave him the eye. It never said anything about the purse (+120 Stones).",
      },
    ],
  },
  {
    id: "pop_rumor_heaven_cauldron",
    title: "A Cauldron That Fell from the Sky",
    subtitle: "Rumour · Emerald Bamboo Sanctuary",
    category: "rival",
    condition: (s) => s.realmIndex >= 4,
    text: () =>
      `A herb peddler from the south has been gossiping with your terrace disciples: in the Emerald Bamboo Sanctuary, a quiet young alchemist named Mu Qingyang was struck by a falling star and woke holding a cauldron that refines pills by itself.

The Sanctuary calls it a blessing. The Sanctuary's own alchemists, whose recipes keep appearing in his pills, have stopped calling it anything at all.`,
    choices: [
      {
        tag: "[Immortal] Send the Sanctuary's alchemists Cloudpeak's protection",
        type: "right",
        r: 7,
        d: 0,
        qi: 60,
        stones: 55,
        fame: 8,
        msg: "Three disgraced alchemists came to Cloudpeak with their notebooks and their gratitude (+8 Renown).",
      },
      {
        tag: "[Heavenly Demon] Wonder aloud what a heaven-sent cauldron is made of",
        type: "demon",
        r: 0,
        d: 7,
        qi: 75,
        stones: 70,
        infamy: 5,
        msg: "Your alchemists grew very quiet. Your Nine-Tripod Hall grew very ambitious (+75 Qi).",
      },
      {
        tag: "[Neutral] Buy a sample of his pills and study them",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 85,
        stones: 40,
        msg: "Flawless pills with no soul in them. The cauldron does the thinking (+85 Qi).",
      },
    ],
  },
  {
    id: "pop_golden_core_omen",
    title: "The Sky Takes Notice",
    subtitle: "Heavenly Script · Correction",
    category: "wilds",
    condition: (s) => s.realmIndex >= 5,
    text: () =>
      `Since your Golden Core formed, the clouds over Cloudpeak have not moved. They hang in the same shape every morning, like a held breath.

The disciples have started calling it "the Watching Sky." The bold ones call it flattering. The healers call it a bad omen and have begun sleeping in the infirmary. You call it what it is: the Script has stopped treating you as a minor villain.`,
    choices: [
      {
        tag: "[Immortal] Strengthen the sect arrays and keep everyone close",
        type: "right",
        r: 8,
        d: 0,
        qi: 120,
        stones: 90,
        fame: 8,
        msg: "Whatever comes next will have to go through the Grand Mountain Gate first (+120 Qi).",
      },
      {
        tag: "[Heavenly Demon] Stand on the peak and stare back",
        type: "demon",
        r: 0,
        d: 9,
        qi: 160,
        stones: 60,
        infamy: 8,
        msg: "On the third morning, the clouds moved first (+160 Qi).",
      },
      {
        tag: "[Fated Villain] Hold a festival so the sky sees only a harmless young master",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 100,
        stones: 130,
        msg: "Lanterns, wine and a great deal of visible frivolity. The clouds thinned, a little (+130 Stones).",
      },
    ],
  },
  {
    id: "pop_rumor_destined_consort",
    title: "The Snow Queen's Destined Consort",
    subtitle: "Rumour · Frostveil Shattered Star Domain",
    category: "rival",
    condition: (s) => s.realmIndex >= 5,
    text: () =>
      `Frostveil's couriers bring a story the whole north is singing: a wandering swordsman named Qin Haoran was found frozen in a glacier, thawed, and declared by three star-readers to be the "destined consort" of Queen Leng Shuang.

The Queen, who killed three treacherous uncles to keep her throne, has reportedly not been consulted. Qin Haoran has reportedly already picked out a wedding robe.`,
    choices: [
      {
        tag: "[Immortal] Send the Queen a letter: no one's throne should be decided by a star chart",
        type: "right",
        r: 8,
        d: 0,
        qi: 70,
        stones: 60,
        fame: 9,
        msg: "Her reply was one line, in frost-script: 'Agreed. Come and say it to my court.' (+9 Renown).",
      },
      {
        tag: "[Fated Villain] Send Qin Haoran a congratulatory gift, and a tailor's bill",
        type: "demon",
        r: 1,
        d: 7,
        qi: 65,
        stones: 95,
        infamy: 6,
        msg: "Nothing makes a destined duel more satisfying than a hero who arrives already embarrassed (+95 Stones).",
      },
      {
        tag: "[Neutral] Pay the couriers for the full star-reading",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 80,
        stones: 70,
        msg: "The prophecy was very specific about the hero. It said nothing at all about who else might come.",
      },
    ],
  },
  {
    id: "pop_rumor_war_god",
    title: "The War-God Remembers",
    subtitle: "Rumour · Ashen Blade Wastes",
    category: "rival",
    condition: (s) => s.realmIndex >= 6,
    text: () =>
      `Refugees from the Ashen Blade Wastes speak of Duan Lie, a slave-pit fighter who woke one morning remembering a past life as a god of war. He broke his chains with his bare hands and has been winning battles he has no right to win ever since.

"He says War-Queen Feng Ling will kneel to him," one refugee mutters. "He says it like it's already written." It is. You have read the page.`,
    choices: [
      {
        tag: "[Immortal] Shelter the refugees on Cloudpeak's lower terraces",
        type: "right",
        r: 9,
        d: 0,
        qi: 80,
        stones: 70,
        fame: 12,
        msg: "Mortal hands rebuilt three terraces in a week. Every family remembers who opened the gate (+12 Renown).",
      },
      {
        tag: "[Heavenly Demon] Ask the refugees exactly how a war-god bleeds",
        type: "demon",
        r: 0,
        d: 8,
        qi: 110,
        stones: 85,
        infamy: 7,
        msg: "Every scar he gave them taught you something about his style (+110 Qi).",
      },
      {
        tag: "[Neutral] Hire the hardiest of them as mine guards",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 70,
        stones: 130,
        msg: "Wastes-born guards fear nothing below the sky. The mines have never been safer (+130 Stones).",
      },
    ],
  },
  {
    id: "pop_cardinal_violet_letter",
    title: "A Letter Sealed in Violet Wax",
    subtitle: "Intrigue · The Upper Tribunal",
    category: "rival",
    condition: (s) => s.realmIndex >= 7,
    text: () =>
      `A letter arrives on a black kite, sealed in violet wax with the sigil of the Upper Tribunal. It is signed "Yin, Cardinal of the Tribunal."

"Empress Ye Mo of the Velvet Abyss is an affront to Heaven's order. A young man I raised from childhood will soon set it right. The Tribunal would be grateful if Cloudpeak stood aside. The Tribunal is generous to those who stand aside."

The handwriting is beautiful. The thread attached to the letter is black.`,
    choices: [
      {
        tag: "[Immortal] Burn it, and send word of the plot to the Velvet Abyss",
        type: "right",
        r: 9,
        d: 0,
        qi: 120,
        stones: 80,
        fame: 10,
        msg: "Empress Ye Mo's reply was a single violet petal. From her, that is almost a confession of debt (+10 Renown).",
      },
      {
        tag: "[Fated Villain] Write back warmly, agree to everything, and keep the letter",
        type: "demon",
        r: 1,
        d: 9,
        qi: 110,
        stones: 160,
        infamy: 8,
        msg: "Cardinal Yin now believes you are an ally. The letter in your drawer says otherwise (+160 Stones).",
      },
      {
        tag: "[Neutral] Ask your spymasters what they know of this Cardinal",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 130,
        stones: 90,
        msg: "They knew a great deal, and none of it was pleasant. The Tribunal's reach is longer than you thought (+130 Qi).",
      },
    ],
  },
  {
    id: "pop_tribunal_summons",
    title: "Summons from the Upper Tribunal",
    subtitle: "Intrigue · Patriarch Cang",
    category: "sect",
    condition: (s) => s.realmIndex >= 8,
    text: () =>
      `A herald descends on a column of white light and unrolls a scroll before the Grand Mountain Gate.

"By order of Patriarch Cang of the Upper Tribunal: the master of Cloudpeak shall present himself at the Citadel, to be examined by the Saint-Son Jiang Wuya, Heaven's chosen."

The herald clearly expects you to tremble. Your disciples have seen you smile like that before, and several of them take a careful step back.`,
    choices: [
      {
        tag: "[Immortal] Accept courteously, and bring witnesses",
        type: "right",
        r: 10,
        d: 0,
        qi: 160,
        stones: 120,
        fame: 14,
        msg: "Half the Nine Provinces will be watching the examination now. The Tribunal did not plan for an audience (+14 Renown).",
      },
      {
        tag: "[Fated Villain] Accept humbly, and ask the herald many friendly questions",
        type: "neutral",
        r: 4,
        d: 5,
        qi: 140,
        stones: 180,
        infamy: 8,
        msg: "He left with a gift and no idea how much he had told you about the Saint-Son's habits (+180 Stones).",
      },
      {
        tag: "[Heavenly Demon] Send the herald back with a message: 'Come down yourself.'",
        type: "demon",
        r: 0,
        d: 10,
        qi: 190,
        stones: 100,
        infamy: 10,
        msg: "The column of light flickered on his way up. Above the clouds, someone was very angry (+190 Qi).",
      },
    ],
  },
  {
    id: "pop_starfall_dream",
    title: "A Reader in Your Dream",
    subtitle: "Omen · Starfall Celestial Court",
    category: "wilds",
    condition: (s) => s.realmIndex >= 9,
    text: () =>
      `You dream of a library made of starlight. A young woman in silver sits at its centre, reading a thick book with your face painted on its cover. She turns a page, and you feel it in your spine.

"You're further along than you should be," she says without looking up. "Good. I hate this chapter." When you wake, there is starsteel dust on your pillow.`,
    choices: [
      {
        tag: "[Immortal] Meditate on her words and seek her honestly",
        type: "right",
        r: 9,
        d: 0,
        qi: 220,
        stones: 120,
        fame: 10,
        msg: "Your divine sense brushed the edge of the Starfall Court, and something there brushed back (+220 Qi).",
      },
      {
        tag: "[Heavenly Demon] Gather the starsteel dust and refine it before it fades",
        type: "demon",
        r: 0,
        d: 8,
        qi: 260,
        stones: 150,
        infamy: 6,
        msg: "Stardust that remembers being read. It burns going down (+260 Qi).",
      },
      {
        tag: "[Fated Villain] Write a reply on your pillow and go back to sleep",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 200,
        stones: 180,
        msg: "In the morning, beneath your line, someone had written: 'Cheeky.' (+180 Stones).",
      },
    ],
  },
  {
    id: "pop_eclipse_echo",
    title: "A Face You Already Defeated",
    subtitle: "Heavenly Script · Echo",
    category: "rival",
    condition: (s) => s.realmIndex >= 10,
    text: () =>
      `On the mountain road, a young man steps out of the mist wearing Lin Feng's face, Lin Feng's ring and Lin Feng's arrogant half-smile. But his eyes are empty white, and he does not cast a shadow.

"Villain," he says, in a voice like ink scratching paper. "The story is not finished with you." Above the clouds, a red seam has opened in the sky.`,
    choices: [
      {
        tag: "[Immortal] Grant the Echo a quick, clean end",
        type: "right",
        r: 10,
        d: 0,
        qi: 260,
        stones: 160,
        fame: 14,
        msg: "It came apart into ink and blew away, and the red seam above narrowed by a hair (+260 Qi).",
      },
      {
        tag: "[Heavenly Demon] Devour the Echo and taste the Script's ink",
        type: "demon",
        r: 0,
        d: 11,
        qi: 340,
        stones: 120,
        infamy: 10,
        msg: "Heaven's ink is bitter, and full of plans. Now some of them are yours (+340 Qi).",
      },
      {
        tag: "[Fated Villain] Let it lose to you exactly as written, then rewrite the ending",
        type: "neutral",
        r: 5,
        d: 5,
        qi: 280,
        stones: 220,
        msg: "It recited its lines; you recited different ones. It did not know how to answer (+220 Stones).",
      },
    ],
  },
  {
    id: "pop_blank_page",
    title: "A Page Falls from the Sky",
    subtitle: "Heavenly Script · The Author",
    category: "wilds",
    condition: (s) => s.realmIndex >= 12,
    text: () =>
      `A single sheet of paper drifts down onto the Grand Mountain Gate. It is perfectly blank except for one line at the top, written as you watch, stroke by stroke, in ink that smells like rain:

"And then the villain..."

The brush hesitates. It has been hesitating for some time now.`,
    choices: [
      {
        tag: "[Immortal] Leave the page blank and hang it in the Scripture Tower",
        type: "right",
        r: 12,
        d: 0,
        qi: 420,
        stones: 260,
        fame: 16,
        msg: "Disciples come to look at it every day. Some say it is the most hopeful thing they have ever seen (+16 Renown).",
      },
      {
        tag: "[Heavenly Demon] Eat the page",
        type: "demon",
        r: 0,
        d: 12,
        qi: 520,
        stones: 200,
        infamy: 12,
        msg: "Far beyond the sky, a brush stopped moving altogether (+520 Qi).",
      },
      {
        tag: "[Fated Villain] Finish the sentence yourself",
        type: "neutral",
        r: 6,
        d: 6,
        qi: 450,
        stones: 320,
        msg: "Your handwriting held. The ink did not fade. That has never happened before (+320 Stones).",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // More companion threads (pairs and personal stories from the bible)
  // ---------------------------------------------------------------------------
  {
    id: "pop_sutang_linyue_gossip",
    title: "Best Friends on the Tea Terrace",
    subtitle: "Pavilion Gossip · Su Tang & Lin Yue",
    category: "companion",
    speakerId: "sutang",
    condition: (s) => hasRecruited(s, "sutang") && hasRecruited(s, "linyue"),
    text: () =>
      `Su Tang and Lin Yue are sorting tea leaves on the terrace, heads together. They fall silent as you arrive, which means they were talking about you.

"Lin Yue thinks you're kind," Su Tang says brightly. "I told her you're kind the way a cat is kind to a sparrow it's decided to keep." Lin Yue throws a tea leaf at her.`,
    choices: [
      {
        tag: "[Warm] Tell them both they are under Cloudpeak's protection, whatever the sky says",
        type: "right",
        r: 6,
        d: 0,
        qi: 60,
        stones: 40,
        fame: 5,
        msg: "Lin Yue looked at you a long moment. Su Tang, for once, said nothing clever (+Qi).",
      },
      {
        tag: "[Wry] Agree with Su Tang, and ask what else she has noticed",
        type: "demon",
        r: 1,
        d: 5,
        qi: 55,
        stones: 70,
        msg: "Su Tang has noticed a great deal. Some of it you will be acting on by morning (+70 Stones).",
      },
      {
        tag: "[Quiet] Sit with them and help sort the leaves",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 70,
        stones: 35,
        msg: "An ordinary afternoon. You had forgotten what those were like (+70 Qi).",
      },
    ],
  },
  {
    id: "pop_sworn_brothers_wine",
    title: "Wine Gourds and Old Scars",
    subtitle: "Sworn Brothers · Lu Chen & Han Feng",
    category: "companion",
    speakerId: "hanfeng",
    condition: (s) => hasRecruited(s, "luchen") && hasRecruited(s, "hanfeng"),
    text: () =>
      `Han Feng and Lu Chen sit on the training ground steps, passing a wine gourd. Lu Chen's knuckles are bloody from the morning's body-tempering; Han Feng's are scarred from twenty years of imperial service.

"The boy wants to know why I left the Imperial Guard," Han Feng says. "I told him I'd tell him when he could knock me down." Lu Chen grins. "So, Big Brother. Help me knock him down."`,
    choices: [
      {
        tag: "[Brotherhood] Spar with Lu Chen against Han Feng, two on one",
        type: "right",
        r: 7,
        d: 0,
        qi: 80,
        stones: 40,
        fame: 6,
        msg: "Han Feng went down laughing. The story he told afterward was about a prince, an order, and the day he refused it (+80 Qi).",
      },
      {
        tag: "[Cunning] Get Han Feng drunk first",
        type: "demon",
        r: 1,
        d: 5,
        qi: 65,
        stones: 70,
        msg: "Lu Chen won. Han Feng claimed foul play. Both of them looked at you with deep, wary respect (+70 Stones).",
      },
      {
        tag: "[Quiet] Take a turn with the gourd and just listen",
        type: "neutral",
        r: 4,
        d: 1,
        qi: 75,
        stones: 45,
        msg: "Three men, one gourd, and the sunset. Sometimes that is the whole of brotherhood (+75 Qi).",
      },
    ],
  },
  {
    id: "pop_liuqing_mingyue_secret",
    title: "Two Sisters Who Aren't",
    subtitle: "Pavilion Secret · Liu Qing & Ming Yue",
    category: "companion",
    speakerId: "liuqing",
    condition: (s) => hasRecruited(s, "liuqing") && hasRecruited(s, "mingyue"),
    text: () =>
      `Late at night you pass the music room and see Liu Qing and Ming Yue on the window bench, foreheads together, her hand over the other's on the pipa's neck.

Liu Qing sees you first and does not let go. "Twelve years we've called each other sisters," she says evenly. "It was easier in the pleasure quarter. Is it going to be harder here?"`,
    choices: [
      {
        tag: "[Immortal] Tell them Cloudpeak needs no lies from either of them",
        type: "right",
        r: 8,
        d: 0,
        qi: 70,
        stones: 50,
        fame: 6,
        msg: "Ming Yue played something new that night, with the window open (+70 Qi).",
      },
      {
        tag: "[Wry] Tell them you knew on the first day, and wondered when they'd notice",
        type: "demon",
        r: 2,
        d: 4,
        qi: 60,
        stones: 80,
        msg: "Liu Qing laughed for the first time since she bought her freedom. She paid you back in very good secrets (+80 Stones).",
      },
      {
        tag: "[Discreet] Nod, bid them goodnight, and close the door softly",
        type: "neutral",
        r: 4,
        d: 1,
        qi: 65,
        stones: 55,
        msg: "Some answers need no words (+65 Qi).",
      },
    ],
  },
  {
    id: "pop_xiuyin_yaoling_flute",
    title: "A Flute among the Lingzhi",
    subtitle: "Herb Terrace · Xiu Yin & Yao Ling",
    category: "companion",
    speakerId: "xiuyin",
    condition: (s) => hasRecruited(s, "xiuyin") && hasRecruited(s, "yaoling"),
    text: () =>
      `On the Mystic Herb Terrace, Xiu Yin plays her flute while Yao Ling dances barefoot between the lingzhi beds, and every mushroom on the terrace has turned to face the music.

"She says it's a growth formation," Yao Ling announces. "I think she just likes watching me dance." Xiu Yin misses a note, badly, and goes red to the collar.`,
    choices: [
      {
        tag: "[Warm] Praise the formation, and the dancing",
        type: "right",
        r: 6,
        d: 0,
        qi: 75,
        stones: 45,
        fame: 4,
        msg: "Xiu Yin managed a whole verse without missing a note. Yao Ling kept dancing (+75 Qi).",
      },
      {
        tag: "[Teasing] Ask Xiu Yin which one it really is",
        type: "demon",
        r: 1,
        d: 4,
        qi: 60,
        stones: 70,
        msg: "Xiu Yin fled. Yao Ling chased her, laughing. The lingzhi grew a hand's breadth overnight anyway (+70 Stones).",
      },
      {
        tag: "[Practical] Note the formation for the whole terrace",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 55,
        stones: 85,
        msg: "Your herb yields will be talked about in Cinnabar Pill Valley (+85 Stones).",
      },
    ],
  },
  {
    id: "pop_qinshuang_ruoxi_rivalry",
    title: "Thunder Sabre, Frost Glaive",
    subtitle: "Martial Arena · Qin Shuang & Bai Ruoxi",
    category: "companion",
    speakerId: "qinshuang",
    condition: (s) => hasRecruited(s, "qinshuang") && hasRecruited(s, "ruoxi"),
    text: () =>
      `The arena floor is scorched and frosted in alternating stripes. Qin Shuang and Bai Ruoxi have been duelling since dawn and have agreed on nothing except that the other is cheating.

"My cousin Haoran says it's my destiny to be the best sabre in the north," Qin Shuang pants. "Your cousin," Ruoxi answers, "says a lot of things."`,
    choices: [
      {
        tag: "[Immortal] Referee fairly and point out each of their openings",
        type: "right",
        r: 7,
        d: 0,
        qi: 90,
        stones: 50,
        fame: 6,
        msg: "Both fixed their openings. Both blamed you for it. Both thanked you later, separately (+90 Qi).",
      },
      {
        tag: "[Villain] Tell Qin Shuang a destiny someone else wrote is a leash",
        type: "demon",
        r: 1,
        d: 6,
        qi: 80,
        stones: 60,
        infamy: 4,
        msg: "Qin Shuang went very quiet. She did not argue. The next morning she trained without mentioning her cousin once.",
      },
      {
        tag: "[Practical] Sell tickets to the rematch",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 60,
        stones: 110,
        msg: "The outer disciples paid gladly. So did two elders, in disguise (+110 Stones).",
      },
    ],
  },
  {
    id: "pop_shuyao_meiying_bicker",
    title: "The Ghost and the Fox",
    subtitle: "Pavilion Quarrel · Shu Yao & Mei Ying",
    category: "companion",
    speakerId: "meiying",
    condition: (s) => hasRecruited(s, "shuyao") && hasRecruited(s, "meiying"),
    text: () =>
      `Every lantern in the east wing has gone blue. Shu Yao, four hundred years a ghost, is sulking in the rafters; Mei Ying, nine hundred years a fox, is sulking on the floor directly beneath her.

"She hid my tails' combs," Mei Ying says. "She put an illusion on my soul-lantern," Shu Yao whispers from above. "It's been showing butterflies for a week." Neither of them sounds truly angry. Both of them sound like they want you to take a side.`,
    choices: [
      {
        tag: "[Harmonious] Make them apologise to each other, properly",
        type: "right",
        r: 7,
        d: 0,
        qi: 95,
        stones: 55,
        fame: 4,
        msg: "The apology took an hour and ended with Shu Yao combing Mei Ying's tails herself (+95 Qi).",
      },
      {
        tag: "[Wicked] Side with whoever offers the better bribe",
        type: "demon",
        r: 1,
        d: 6,
        qi: 85,
        stones: 120,
        infamy: 3,
        msg: "Mei Ying offered fox-gold; Shu Yao offered a secret from four centuries ago. You took both (+120 Stones).",
      },
      {
        tag: "[Patient] Leave them to it and enjoy the butterflies",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 100,
        stones: 60,
        msg: "By midnight the lanterns had turned gold again, and the two of them were whispering in the rafters together (+100 Qi).",
      },
    ],
  },
  {
    id: "pop_qingmo_unwritten_name",
    title: "Ink That Will Not Hold",
    subtitle: "Companion Encounter · Qing Mo",
    category: "companion",
    speakerId: "qingmo",
    condition: (s) => hasRecruited(s, "qingmo"),
    text: () =>
      `Qing Mo has filled your desk with ruined paper. On each sheet she has tried to write your name, and on each sheet the ink has crawled away from the strokes like water from oil.

"Six hundred years I have bound history with this ink," the chronicler says softly. "Kings, saints, Sons of Destiny. It has never refused me." She looks up. "Who erased you, Sovereign, and how do I write you back?"`,
    choices: [
      {
        tag: "[Immortal] Tell her you would rather be remembered by people than by ink",
        type: "right",
        r: 9,
        d: 0,
        qi: 180,
        stones: 90,
        fame: 8,
        msg: "Qing Mo put down her brush. 'Then I will remember you,' she said, 'the old way.' (+180 Qi)",
      },
      {
        tag: "[Fated Villain] Suggest she write you into someone else's story instead",
        type: "demon",
        r: 1,
        d: 8,
        qi: 160,
        stones: 150,
        infamy: 6,
        msg: "Her ink took to a hero's chronicle with no resistance at all. She looked at the result for a long, thoughtful time (+150 Stones).",
      },
      {
        tag: "[Scholar] Study the ruined sheets with her",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 200,
        stones: 70,
        msg: "The ink flinches from the same place on every page: where your past life ends (+200 Qi).",
      },
    ],
  },
];

export const REALM_UNLOCK_ROADMAP: {
  realmIndex: number;
  title: string;
  unlocks: string;
}[] = [
  {
    realmIndex: 1,
    title: "Qi Condensation I",
    unlocks:
      "Chapter II · The Exiled Genius · Azure Sword & Nine-Nether Techniques · Closed-door Seclusion · Spleen & Large Intestine Meridians · Crimson Marshal Wardrobe",
  },
  {
    realmIndex: 2,
    title: "Qi Condensation II",
    unlocks:
      "Companion Mentoring (Train/Corrupt) · Secret Grove Raids · Travelling Comet Events · Small Intestine & Bladder Meridians",
  },
  {
    realmIndex: 3,
    title: "Qi Condensation III",
    unlocks:
      "Chapter III · Lotus and Lantern · Myriad Illusion Sovereign Mask · Crimson Lotus Gorge Campaign · Tier 3 Gathering Nodes · Kidney & Pericardium Meridians",
  },
  {
    realmIndex: 4,
    title: "Foundation Establishment",
    unlocks:
      "Chapters IV–V · The Golden Ledger · First Heart Demon at the threshold · Taiyi Dual-Harmony Method · Nine-Heavens Imperial Wardrobe · Tier 3–4 Forge & Scrolls · Conception & Governing Vessels",
  },
  {
    realmIndex: 5,
    title: "Golden Core",
    unlocks:
      "Chapter VI · The Frost Crown · Golden Core grade · Frostveil & Ashen Wastes Campaigns · Dragon Scale / Starsteel Mastery · Liver Meridian",
  },
  {
    realmIndex: 6,
    title: "Nascent Soul",
    unlocks:
      "Chapter VII · Ash and Iron · Sovereign Title Evolution · Velvet Abyss & Upper Citadel Domains · Thrusting & Girdle Vessels",
  },
  {
    realmIndex: 7,
    title: "Soul Transformation",
    unlocks:
      "Chapter VIII · The Velvet Throne · Samsara Reincarnation Cycle (Dao Marks Prestige) · Void Essence Gathering",
  },
  {
    realmIndex: 8,
    title: "Void Tribulation",
    unlocks: "Chapter IX · The Upper Tribunal · A Heart Demon guards the breakthrough · Yin & Yang Linking Vessels",
  },
  {
    realmIndex: 9,
    title: "Dao Sovereign",
    unlocks: "Chapter X · The Starfall Oracle · The truth of your erased past life",
  },
  {
    realmIndex: 10,
    title: "Mahayana Ascension",
    unlocks:
      "Chapter XI · Crimson Eclipse · A Heart Demon guards the breakthrough · Yin & Yang Heel Vessels (all 60 acupoints)",
  },
  {
    realmIndex: 11,
    title: "Half-Step Immortal",
    unlocks: "The last mortal threshold · The Echoes of the Sons of Destiny gather",
  },
  {
    realmIndex: 12,
    title: "True Immortal",
    unlocks: "Chapter XII · The Pen of Heaven · A Heart Demon guards the breakthrough · The library beyond the sky",
  },
  {
    realmIndex: 13,
    title: "Eternal Dao Monarch",
    unlocks: "The final Heart Demon · Choose your ending · The final realm: its 9 layers are the endgame",
  },
];

/** Current progress for one objective type (shared by main beats and their extra conditions). */
export function storyObjectiveProgress(
  type: MainStoryBeatDef["objectiveType"],
  targetId: string | undefined,
  state: GameState,
  playerPower: number
): number {
  const counters = state.counters ?? {
    meditates: 0,
    forged: 0,
    scribed: 0,
    brewed: 0,
    harvested: 0,
    chats: 0,
    groves: 0,
  };
  switch (type) {
    case "meditates":
      return counters.meditates;
    case "harvested":
      return counters.harvested;
    case "forged":
      return Math.max(counters.forged, (state.inventoryGear ?? []).length);
    case "scribed":
      return counters.scribed;
    case "brewed":
      return counters.brewed;
    case "chats":
      return counters.chats;
    case "groves":
      return counters.groves;
    case "realm":
      return state.realmIndex;
    case "power":
      return playerPower;
    case "building":
      return targetId ? state.buildings[targetId] ?? 0 : 0;
    case "recruited":
      return state.companions.filter((c) => c.recruited && !c.staysInDomain).length;
    case "conquered":
      return Object.keys(state.realmStatus ?? {}).length;
    case "gather_level":
      return Math.max(
        getIdleSkillLevel(state.skillXp?.mining ?? 0),
        getIdleSkillLevel(state.skillXp?.logging ?? 0),
        getIdleSkillLevel(state.skillXp?.hunting ?? 0)
      );
    case "affection":
      return state.companions.filter((c) => c.recruited).reduce((max, c) => Math.max(max, c.affection), 0);
    case "layer":
      return state.realmIndex * 9 + layerOf(state.realmIndex, state.qi);
    case "acupoints":
      return state.cultivation?.acupoints.length ?? 0;
    case "life_total":
      return Object.values(state.skillXp ?? {}).reduce((sum, xp) => sum + levelForXp(xp ?? 0), 0);
    case "heart_demons":
      return state.cultivation?.heartDemonsPassed.length ?? 0;
    case "bond":
      return state.companions.find((c) => c.id === targetId)?.affection ?? 0;
    case "flag":
      return targetId && state.storyFlags.includes(targetId) ? 1 : 0;
  }
  return 0;
}

export function evaluateStoryObjective(
  beat: MainStoryBeatDef,
  state: GameState,
  playerPower: number
): { current: number; target: number; met: boolean } {
  const current = storyObjectiveProgress(beat.objectiveType, beat.targetId, state, playerPower);
  const extraMet = (beat.also ?? []).every(
    (c) => storyObjectiveProgress(c.objectiveType, c.targetId, state, playerPower) >= c.target
  );
  return {
    current: Math.min(beat.target, current),
    target: beat.target,
    met: current >= beat.target && extraMet,
  };
}

export function pickEligibleDispatch(state: GameState): StoryDispatchEvent | null {
  const seen = new Set(state.seenDispatchIds ?? []);
  const pendingDefIds = new Set(
    (state.pendingDispatches ?? []).map((d) => d.defId)
  );

  // Prefer unseen eligible events first
  const unseen = DISPATCH_TEMPLATES.filter(
    (t) => !seen.has(t.id) && !pendingDefIds.has(t.id) && t.condition(state)
  );
  const pool =
    unseen.length > 0
      ? unseen
      : DISPATCH_TEMPLATES.filter(
          (t) => t.repeatable && !pendingDefIds.has(t.id) && t.condition(state)
        );

  if (pool.length === 0) return null;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  return {
    id: `disp_${chosen.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    defId: chosen.id,
    title: chosen.title,
    subtitle: chosen.subtitle,
    category: chosen.category,
    speakerId: chosen.speakerId,
    text: chosen.text(state),
    choices: chosen.choices,
    triggeredAt: Date.now(),
  };
}

export interface ActiveBondCommission {
  companionId: string;
  companionName: string;
  portraitUrl: string;
  questTitle: string;
  stepTitle: string;
  stepPrompt: string;
  stageNum: number;
  totalStages: number;
  canComplete: boolean;
  rewardText: string;
  category: "forge" | "scrolls" | "alchemy" | "other";
}

const HALL_DISPLAY_NAMES: Record<string, string> = {
  spirit_vein: "Spirit Vein Pavilion",
  herb_terrace: "Mystic Herb Terrace",
  alchemy_hall: "Nine-Tripod Alchemy Hall",
  scripture_tower: "Scripture & Technique Tower",
  martial_arena: "Celestial Martial Arena",
  jade_pavilion: "Crimson-Jade Inner Pavilion",
  shadow_hall: "Shadow Intelligence Hall",
  grand_gate: "Grand Sect Mountain Gate",
  artifact_forge: "Celestial Artifact Forge",
  talisman_pavilion: "Scribe & Talisman Workshop",
};

/**
 * Returns the full 5-Chapter Personal Story Progression Questline for any companion.
 * Chapters cover:
 *   I. Arrival & First Footing at Ruined Cloudpeak
 *   II. Duty & Stewardship in the Restored Halls (Unlocks First Kiss readiness at 5♥)
 *   III. Courtyard Bonds, Friends & Rivals (Unlocks Bedchamber Tryst readiness at 7♥)
 *   IV. Shadows of the Past & Personal Crisis (Unlocks Formal Elevation at 8♥)
 *   V. Red-Thread Sovereign Covenant
 */
export function getCompanionBondQuest(
  companion: Companion,
  state?: GameState
): CompanionBondQuestDef {
  // Authored personal quest from the companion's story pack comes first.
  const packQuest = getCompanionPack(companion.id)?.bondQuest;
  if (packQuest && packQuest.steps.length > 0) return packQuest;
  const baseDef = COMPANION_BOND_QUESTS.find((q) => q.companionId === companion.id);
  const isMale = companion.gender === "male";
  const fav = companion.favoriteThings?.[0] ?? "spirit tea";
  const peeve = companion.petPeeves?.[0] ?? "arrogant sect elders";
  const quirk =
    companion.spicyQuirk ??
    (isMale
      ? "He grips his hilt with steady martial resolve."
      : "Her lashes tremble softly whenever you step within arm's reach.");

  // Resolve named ally & rival from roster for Chapter III (Courtyard Bonds & Friction)
  const allyComp = state?.companions.find((c) => companion.likes.includes(c.id));
  const rivalComp = state?.companions.find((c) => companion.dislikes.includes(c.id));
  const allyName = allyComp?.name ?? "Lin Yue";
  const rivalName = rivalComp?.name ?? "Ye Wan'er";

  // Check assigned hall if any
  const assignedHallEntry = Object.entries(state?.buildingMasters ?? {}).find(
    ([, m]) => m?.companionId === companion.id
  );
  const assignedHallName = assignedHallEntry?.[0]
    ? HALL_DISPLAY_NAMES[assignedHallEntry[0]] ?? "Sect Pavilion"
    : companion.combatRole === "Vanguard"
    ? "Celestial Martial Arena"
    : companion.combatRole === "Tactician"
    ? "Scripture & Shadow Halls"
    : "Mystic Herb & Alchemy Terraces";

  if (baseDef) {
    // Normalize existing 3 bespoke steps to slow-burn stat gains and append Chapters IV & V
    // so every bespoke companion also has a complete 5-stage saga!
    const tunedBaseSteps: CompanionBondStepDef[] = baseDef.steps.map((s, idx) => ({
      ...s,
      chapterTheme: idx === 0 ? "arrival" : idx === 1 ? "duty" : "crisis",
      reqAffection: idx === 0 ? 20 : idx === 1 ? 34 : 60,
      reqTrust: idx === 0 ? 18 : idx === 1 ? 26 : 48,
      affGain: idx === 0 ? 4 : idx === 1 ? 5 : 6,
      trustGain: idx === 0 ? 4 : idx === 1 ? 4 : 5,
      aweGain: idx === 0 ? 2 : idx === 1 ? 3 : 4,
    }));

    const step3Courtyard: CompanionBondStepDef = {
      id: `${companion.id}_q_courtyard`,
      title: `III. Courtyard Friction & ${allyName}'s Counsel`,
      chapterTheme: "courtyard",
      storyPrompt: `${companion.name} is finding ${isMale ? "his" : "her"} footing among the other disciples—warming to ${allyName} while clashing with ${rivalName}'s habits. Share 80 Spirit Stones and 2 Spirit Grass over an evening courtyard mediation so ${companion.name} truly feels at home in Cloudpeak.`,
      completionReply: isMale
        ? `*${companion.name} clinks his cup against yours after settling the dispute with ${rivalName}.* "A sect where brothers and sisters actually watch each other's backs... You've built more than stone halls here, Sovereign."`
        : `*${companion.name} exhales softly as the courtyard lanterns glow, leaning closer to your sleeve.* *${quirk}* "Between ${allyName}'s kindness and your steady hand over ${rivalName}, this mountain finally feels like my real home."`,
      innerThought: isMale
        ? "No matter how many experts gather under Cloudpeak, his word holds us together."
        : "He didn't just give me a roof—he gave me a place beside his heart.",
      reqAffection: 46,
      reqTrust: 36,
      reqStones: 80,
      reqHerbs: { grass: 2 },
      rewardInsight: 1,
      rewardStones: 135,
      affGain: 5,
      trustGain: 5,
      aweGain: 3,
    };

    const step5Covenant: CompanionBondStepDef = {
      id: `${companion.id}_q_covenant`,
      title: isMale
        ? "V. Eternal Banner of the Risen Peak"
        : "V. Red-Thread Covenant Under Ten-Thousand Lanterns",
      chapterTheme: "covenant",
      storyPrompt: isMale
        ? `At 74+ Brotherhood and 62+ Trust, forge a final blood-and-spirit oath with ${companion.name} (160 Spirit Stones & 1 Spirit Qi Pill) as Cloudpeak's halls stand fully restored.`
        : `At 74+ Affection and 62+ Trust, bring 160 Spirit Stones and 1 Velvet Lotus Incense (or Spirit Qi Pill) to seal your Red-Thread Covenant with ${companion.name} beneath the restored eaves of Cloudpeak.`,
      completionReply: isMale
        ? `*${companion.name} kneels on one knee before the risen sect banner, blade across his palms.* "When I first walked through your ruined gate, I only hoped for a fair fight. Now my life, my blade, and my name belong to Cloudpeak forever!"`
        : `*${companion.name} presses her palm over your heart as lantern light dances across her eyes.* *${quirk}* "From the day I stepped into your mossy ruins to tonight beneath these golden eaves—every step of my Dao led me into your arms, my Sovereign."`,
      innerThought: isMale
        ? "Through ten thousand tribulations, this brotherhood is unbreakable."
        : "Body, meridian, and soul—I am his across every lifetime.",
      reqAffection: 74,
      reqTrust: 62,
      reqStones: 160,
      reqPills: 1,
      rewardInsight: 2,
      rewardStones: 280,
      affGain: 6,
      trustGain: 6,
      aweGain: 5,
      setFlag: `covenant_${companion.id}_complete`,
    };

    return {
      ...baseDef,
      steps: [
        tunedBaseSteps[0],
        tunedBaseSteps[1],
        step3Courtyard,
        {
          ...tunedBaseSteps[2],
          title: tunedBaseSteps[2].title.replace(/^III\./, "IV."),
        },
        step5Covenant,
      ],
    };
  }

  // Dynamic 5-Stage Personal Saga for all other companions in the 46-character roster
  const steps: CompanionBondStepDef[] = [
    {
      id: `${companion.id}_s1_arrival`,
      title: `I. Footsteps in the Ruined Courtyard`,
      chapterTheme: "arrival",
      storyPrompt: `${companion.name} (${companion.title}) has only recently settled into Cloudpeak's recovering quarters. Prepare ${isMale ? "his" : "her"} residence with 50 Spirit Stones and 2 Spirit Grass so ${isMale ? "he" : "she"} knows your sect honours its own.`,
      completionReply: isMale
        ? `*${companion.name} surveys the repaired timber and fresh spirit mats with a slow nod.* "Most patriarchs treat newcomers like expendable pawns. You actually care how your vanguard lives, Brother."`
        : `*${companion.name} runs her fingers along the freshly swept lattice window, a soft warmth softening her gaze.* *${quirk}* "I expected a cold, crumbling ruin when I arrived... Thank you for making a place for me beside you, Sovereign."`,
      innerThought: isMale
        ? "This Sovereign leads with action, not empty bragging."
        : "Perhaps coming to Cloudpeak was the luckiest turn of my fate.",
      reqAffection: 20,
      reqTrust: 18,
      reqStones: 50,
      reqHerbs: { grass: 2 },
      rewardInsight: 1,
      rewardStones: 80,
      affGain: 4,
      trustGain: 4,
      aweGain: 2,
    },
    {
      id: `${companion.id}_s2_duty`,
      title: `II. Stewardship of the ${assignedHallName}`,
      chapterTheme: "duty",
      storyPrompt: `As ${companion.sectRole}, ${companion.name} is working late to restore the ${assignedHallName}. Deliver 1 Spirit Qi Pill and 75 Spirit Stones to support ${isMale ? "his" : "her"} hall duties and prove your trust.`,
      completionReply: isMale
        ? `*${companion.name} catches the elixir vial and grins.* "With your backing, the ${assignedHallName} is running twice as fast. Say the word and I'll push our output even higher!"`
        : `*${companion.name} accepts the warm elixir as lantern light flickers across the ${assignedHallName}.* *${quirk}* "Working under your banner doesn't feel like a chore when you come check on me yourself..."`,
      innerThought: isMale
        ? "Serving a leader who notices hard work makes every drop of sweat worthwhile."
        : "Whenever he visits my hall, my heart beats faster than my Qi.",
      reqAffection: 34,
      reqTrust: 26,
      reqStones: 75,
      reqPills: 1,
      rewardInsight: 1,
      rewardStones: 115,
      affGain: 5,
      trustGain: 4,
      aweGain: 3,
    },
    {
      id: `${companion.id}_s3_courtyard`,
      title: `III. Between ${allyName} & ${rivalName}`,
      chapterTheme: "courtyard",
      storyPrompt: `Living inside the sect means navigating other strong personalities: ${companion.name} enjoys sharing ${fav} with ${allyName}, but bristles at ${rivalName} and ${peeve}. Bring 1 Jade Lotus and 95 Spirit Stones to host a private reconciliation tea.`,
      completionReply: isMale
        ? `*${companion.name} laughs after clearing the air.* "You know how to keep a courtyard of proud cultivators from drawing blades on each other. Even ${rivalName} had to respect your judgment!"`
        : `*${companion.name} sips her ${fav} beside you, her fingers brushing your wrist beneath the table.* "I don't mind ${rivalName}'s temper anymore—so long as you keep saving your warmest smile for me."`,
      innerThought: isMale
        ? "He commands both strength and wisdom."
        : "I'm not just a guest in his sect anymore; I want to be the one closest to him.",
      reqAffection: 46,
      reqTrust: 36,
      reqStones: 95,
      reqHerbs: { lotus: 1 },
      rewardInsight: 1,
      rewardStones: 145,
      affGain: 5,
      trustGain: 5,
      aweGain: 3,
    },
    {
      id: `${companion.id}_s4_crisis`,
      title: `IV. Severing Shadows of the Past`,
      chapterTheme: "crisis",
      storyPrompt: `Old troubles from ${companion.name}'s past (${companion.backstory ? companion.backstory.slice(0, 90) + "..." : companion.bio.slice(0, 90) + "..."}) resurface at the mountain gate. Stand with ${isMale ? "him" : "her"} at 300+ Party Power and provide 125 Spirit Stones to settle the score permanently.`,
      completionReply: isMale
        ? `*${companion.name} sheathes his weapon as the last remnants of his old grievance scatter into the mountain mist.* "For years I carried that weight alone. Today, you helped me bury it for good, Brother!"`
        : `*${companion.name} steps straight into your embrace, hiding her flushed face against your collar as the crisis passes.* *${quirk}* "No one has ever protected me like that without demanding a price... My heart is yours, Sovereign."`,
      innerThought: isMale
        ? "My past is dead; my future belongs to Cloudpeak's Sovereign."
        : "Every wall around my heart just crumbled completely.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 300,
      reqStones: 125,
      rewardInsight: 2,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 4,
      setFlag: `bond_${companion.id}_complete`,
    },
    {
      id: `${companion.id}_s5_covenant`,
      title: isMale
        ? `V. Sworn Pillar of Cloudpeak`
        : `V. Red-Thread Vow Behind Crimson Silk`,
      chapterTheme: "covenant",
      storyPrompt: isMale
        ? `At 74+ Brotherhood and 62+ Trust, bring 160 Spirit Stones and 1 Blood Orchid to toast ${companion.name}'s unbreakable place at the summit of your restored sect.`
        : `At 74+ Affection and 62+ Trust, bring 160 Spirit Stones and 1 Blood Orchid to seal an intimate, lifelong vow with ${companion.name} in the Crimson-Jade Pavilion.`,
      completionReply: isMale
        ? `*${companion.name} drains the crimson spirit wine and clasps your forearm with fierce pride.* "Let the Nine Heavens send whatever tribulations they dare—we'll break them together!"`
        : `*${companion.name} tilts her chin up for a slow, breathless kiss beneath the crimson silk lanterns.* *${quirk}* "You rebuilt this sect from ruins, and you rebuilt my life along with it. Keep me beside you forever, my Lord."`,
      innerThought: isMale
        ? "One banner, one brotherhood, for ten thousand years."
        : "Nothing in the three thousand worlds could part me from him now.",
      reqAffection: 74,
      reqTrust: 62,
      reqStones: 160,
      reqHerbs: { orchid: 1 },
      rewardInsight: 2,
      rewardStones: 280,
      affGain: 6,
      trustGain: 6,
      aweGain: 5,
      setFlag: `covenant_${companion.id}_complete`,
    },
  ];

  return {
    companionId: companion.id,
    title: `Chronicle of the ${companion.title}`,
    subtitle: `${companion.sectRole} · 5-Chapter Personal Saga`,
    steps,
  };
}

export function getActiveBondCommissions(
  state: GameState,
  playerPower: number
): ActiveBondCommission[] {
  const forgedCount = Math.max(
    state.counters?.forged ?? 0,
    state.inventoryGear?.length ?? 0
  );
  const results: ActiveBondCommission[] = [];

  for (const comp of state.companions) {
    if (!comp.recruited || comp.staysInDomain) continue;
    const q = getCompanionBondQuest(comp, state);
    const stage = state.companionQuests?.[comp.id] ?? 0;
    if (stage >= q.steps.length) continue;
    const step = q.steps[stage];
    if (!step) continue;

    let met = comp.affection >= step.reqAffection;
    if (step.reqTrust !== undefined && comp.trust < step.reqTrust) met = false;
    if (step.reqStones && state.stones < step.reqStones) met = false;
    if (step.reqPower && playerPower < step.reqPower) met = false;
    if (step.reqPills && (state.pills.qiPill ?? 0) < step.reqPills) met = false;
    if (step.reqIncense && (state.pills.lotusIncense ?? 0) < step.reqIncense)
      met = false;
    if (step.reqForgedCount && forgedCount < step.reqForgedCount) met = false;

    if (step.reqHerbs) {
      for (const [k, amt] of Object.entries(step.reqHerbs) as [
        keyof GameState["herbs"],
        number
      ][]) {
        if ((state.herbs[k] ?? 0) < amt) met = false;
      }
    }
    if (step.reqResources) {
      for (const [k, amt] of Object.entries(step.reqResources) as [
        keyof GameState["resources"],
        number
      ][]) {
        if ((state.resources?.[k] ?? 0) < amt) met = false;
      }
    }
    if (step.reqScrolls) {
      for (const [k, amt] of Object.entries(step.reqScrolls) as [
        keyof GameState["scrolls"],
        number
      ][]) {
        if ((state.scrolls?.[k] ?? 0) < amt) met = false;
      }
    }

    let category: ActiveBondCommission["category"] = "other";
    if (step.reqScrolls) {
      category = "scrolls";
    } else if (step.reqForgedCount || step.reqResources) {
      category = "forge";
    } else if (step.reqPills || step.reqIncense || step.reqHerbs) {
      category = "alchemy";
    }

    results.push({
      companionId: comp.id,
      companionName: comp.name,
      portraitUrl: comp.portraitUrl,
      questTitle: q.title,
      stepTitle: step.title,
      stepPrompt: step.storyPrompt,
      stageNum: stage + 1,
      totalStages: q.steps.length,
      canComplete: met,
      rewardText: `+${step.rewardInsight} Dao Insight · +${step.rewardStones} Stones · +${step.affGain} Aff · +${step.trustGain} Trust`,
      category,
    });
  }

  return results;
}

