// ---------------------------------------------------------------------------
// CHAPTER V · Bamboo and Cauldron (Foundation → Golden Core) — days 1–2
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** The mirror from lot forty-one, in your sleeve either way, reads the cauldron's map with you. */
const MIRROR_MAP =
  "Shen Lian gets you into Mu Qingyang's courtyard after midnight with a forged delivery slip and a basket of orchids, then goes to charm the night porter. The cracked mirror from lot forty-one, in your sleeve since the Metropolis, turns warm as you lean over the heaven-sent cauldron, and in its rust the bronze becomes a map. Hungry threads run into the herbs, but a few run into nothing at all: into folds in the world where the Script keeps its fortuitous encounters, the cliff a genius falls from onto a manual, the cave where a dying master waits for the right boy. Secret realms. The mirror finds one under the Misty Bamboo Hollows, and its lantern wards are carved in your own hand. Ten thousand years ago it was your vault. The Script has filed it under someone else's luck. Send a party down to take it back.";

export const CH05: MainStoryChapterDef = {
  id: "ch5_bamboo_and_cauldron",
  chapterNum: 5,
  title: "Chapter V · Bamboo and Cauldron",
  realmTheme: "Foundation Establishment → Golden Core · Emerald Bamboo Sanctuary",
  unlockSummary: "Emerald Bamboo Sanctuary · Secret realms & the Refinery · Mountain Gate Lv.2 · The first great Correction",
  beats: [
    {
      id: "ch5_b1",
      title: "A Cauldron Fell from the Sky",
      narrator:
        "In the Emerald Bamboo Sanctuary a bronze cauldron fell out of a clear sky into the courtyard of a young alchemist named Mu Qingyang, and since then every pill he touches comes out perfect. The Sanctuary calls it a blessing. Shen Lian calls it cheating and wants to see it. Through Fate Sight the cauldron is the brightest object you have ever seen, and it is hungry: thin threads run from it into every living herb for a hundred li, and the farmers who grow them have had a poor year without knowing why. Mu Qingyang, twenty-one and courteous to his porters, thanks Heaven for the cauldron in every prayer, and this spring sent each of those farmers a pouch of his perfect pills, to make up for their bad luck. Prepare your own furnace. The Script has scheduled a Pill Conference, and your pill is written to explode.",
      objectiveLabel: "Alchemy Hall Lv.3 and brew 10 pills in total",
      objectiveType: "brewed",
      target: 10,
      more: 3,
      also: [{ objectiveType: "building", target: 3, targetId: "alchemy_hall" }],
      rewardInsight: 2,
      rewardStones: 760,
      rewardHerbs: { orchid: 3, lotus: 3 },
    },
    {
      id: "ch5_realms",
      title: "A Map Inside the Cauldron",
      narrator:
        "Shen Lian gets you into Mu Qingyang's courtyard after midnight with a forged delivery slip and a basket of orchids, then goes to charm the night porter. Up close, through Fate Sight, the heaven-sent cauldron is a map. Its hungry threads run into the herbs, but a few run into nothing at all: into folds in the world where the Script keeps its fortuitous encounters, the cliff a genius falls from onto a manual, the cave where a dying master waits for the right boy. Secret realms. One fold lies under the Misty Bamboo Hollows, and its lantern wards are carved in a hand you know, because it is yours. Ten thousand years ago it was your vault. The Script has filed it under someone else's luck, and thieves never expect the owner to come back. Send a party down before its new heir trips into it.",
      variants: [
        { flag: "mirror_swapped", narrator: MIRROR_MAP },
        { flag: "mirror_claimed", narrator: MIRROR_MAP },
        {
          flag: "chu_tianming_exploited",
          narrator:
            "Shen Lian gets you into Mu Qingyang's courtyard after midnight with a forged delivery slip and a basket of orchids, then goes to charm the night porter. Up close, through Fate Sight, the heaven-sent cauldron is a map, and it agrees with the bamboo slip that reached Cloudpeak this morning: Chu Tianming's latest lucky find, sent with a grateful letter. The cauldron's threads run into the herbs, and a few into folds in the world where the Script keeps its fortuitous encounters. Secret realms. The wanderer's slip names one under the Misty Bamboo Hollows, and its lantern wards are carved in your own hand. Ten thousand years ago it was your vault. The Script filed it under someone else's luck, and the luck you lent a wanderer has tripped over it and posted it home. Send a party down to collect.",
        },
      ],
      objectiveLabel: "Send a party into a secret realm",
      objectiveType: "did",
      targetId: "expedition",
      target: 1,
      quick: true,
      opens: ["realms"],
      rewardInsight: 1,
      rewardStones: 780,
      rewardResources: { spirit_crystal: 3 },
    },
    {
      id: "ch4_refine",
      title: "An Appraiser's Eye",
      narrator:
        "The party's first runner climbs out of your old vault under the Misty Bamboo Hollows with cobwebs on both sleeves and a sword wrapped in rotten silk: one of a rack that has outwaited every dynasty in the Nine Provinces for its owner, and time has been unkind to their temper. In the Sanctuary, Mu Qingyang's cauldron makes every pill perfect without his lifting a finger, and Shen Lian calls it the laziest miracle she has ever seen. Heaven gives its heroes perfection for free and sends the bill to someone else. You learned to see a flaw the slow way, at an anvil, over more years than the Sanctuary has stood: the hairline crack in a fold, the temper a blade is begging for. The Forge's new refinery waits back at Cloudpeak, quenching trough and all. Put a piece of gear on the anvil and temper the flaw out of it.",
      variants: [
        {
          flag: "fang_yi_exploited",
          narrator:
            "The party's first runner climbs out of your old vault under the Misty Bamboo Hollows with cobwebs on both sleeves and a sword wrapped in rotten silk: one of a rack that has outwaited every dynasty in the Nine Provinces for its owner, and time has been unkind to their temper. You send Fang Yi a sketch of it, and his appraisal comes back with the evening courier: ‘Priceless. Ruined. Mendable, but only by whoever forged it.’ He has underlined the last part twice. Heaven gave him his eye for free and sent the bill to someone else; you learned the same sight the slow way, at an anvil, over more years than the Sanctuary has stood. The Forge's new refinery waits back at Cloudpeak, quenching trough and all. Put a piece of gear on the anvil and temper the flaw out of it.",
        },
        {
          flag: "fang_yi_harvested",
          narrator:
            "The party's first runner climbs out of your old vault under the Misty Bamboo Hollows with cobwebs on both sleeves and a sword wrapped in rotten silk: one of a rack that has outwaited every dynasty in the Nine Provinces for its owner, and time has been unkind to their temper. The eye you lifted out of Fang Yi finds every hairline crack in it at a glance, and stops there: Heaven gives its heroes the seeing for free, and never the mending. The mending you learned the slow way, at an anvil, over more years than the Sanctuary has stood: the fold that wants opening, the temper a blade is begging for. The Forge's new refinery waits back at Cloudpeak, quenching trough and all. Put a piece of gear on the anvil and temper the flaw out of it.",
        },
        {
          flag: "mirror_claimed",
          narrator:
            "The party's first runner climbs out of your old vault under the Misty Bamboo Hollows with cobwebs on both sleeves and a sword wrapped in rotten silk: one of a rack that has outwaited every dynasty in the Nine Provinces for its owner, and time has been unkind to their temper. You hang lot forty-one over the Forge's new refinery at Cloudpeak, and in its bronze the old blade shows every hairline flaw, as if the mirror remembers whose bench it once hung above. In the Sanctuary, Mu Qingyang's cauldron makes every pill perfect without his lifting a finger; Heaven gives its heroes perfection for free and sends the bill to someone else. You learned to see a flaw the slow way, at an anvil, over more years than the Sanctuary has stood. Put a piece of gear on the anvil and temper the flaw out of it.",
        },
      ],
      objectiveLabel: "Refine a piece of gear",
      objectiveType: "did",
      targetId: "refine",
      target: 1,
      quick: true,
      opens: ["refine"],
      rewardInsight: 1,
      rewardStones: 790,
      rewardResources: { refining_essence: 10, cold_iron: 8 },
    },
    {
      id: "ch5_b2",
      title: "The Herb Spirit's Question",
      narrator:
        "A barefoot girl with leaves in her hair is hiding in your herb terrace, chatting with your spirit grass. Yao Ling was a lingzhi for three hundred years before she became a person, and she ran from the Sanctuary because Mu Qingyang's cauldron dreams about her. “It wants me as an ingredient,” she says brightly, as if discussing the weather. Then she sniffs you and frowns. “You smell of old roots. Much older than you look.” Gu Wen, the Sanctuary's master physician, arrives an hour later to fetch her, listens to what she has seen, and quietly asks whether he may stay too. Yao Ling will not tell you what else the cauldron dreams until she has watched you work. “Hands that grow things and make things don't lie,” she says. “Mouths do. Show me your hands.”",
      objectiveLabel: "Raise your life skills to a combined level 160",
      objectiveType: "life_total",
      target: 160,
      more: 12,
      rewardInsight: 2,
      rewardStones: 820,
      rewardResources: { dew_grass: 6, spirit_peach: 4 },
    },
    {
      id: "ch5_b3",
      title: "The Flute in the Formation",
      narrator:
        "The Sanctuary's healing springs lie sealed behind a formation no one can open, and Matron Xuan Ji, who has guarded them for two centuries, is too proud to ask a stranger for help; three years ago the Righteous Alliance executed her husband, the formation patriarch Song Heng, for ‘demonic arrays’, and she has asked nobody for anything since. Her spirit-granddaughter Xiu Yin asks instead, in a voice so soft you have to lean in. She has mapped the whole formation on a single sheet of paper, flute tunings in the margins, and found its flaw: it was redrawn last year to open only for Mu Qingyang. In one corner, very small, she has copied the array's oldest lines, the ones her teacher was studying when they came for him. You know that grammar. It is the Script's own. Song Heng was no demon; he was a reader, and the Alliance killed him for it on Heaven's behalf. You do not tell her yet. The sick of the Sanctuary have been waiting at a locked door for a hero's convenience. Raise your Mountain Gate so your banner can stand at the Sanctuary's door.",
      objectiveLabel: "Mountain Gate Lv.2 and recruit 4 companions",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 2,
      more: 1,
      also: [{ objectiveType: "recruited", target: 4 }],
      rewardInsight: 2,
      rewardStones: 880,
      rewardScrolls: { spiritArrayScroll: 1 },
    },
    {
      id: "ch5_b4",
      title: "The Pill Conference",
      narrator:
        "The Pill Conference fills the Sanctuary's great hall, and the Script's scene unfolds as written. Almost. Your furnace shudders at exactly the moment it should explode, but Shen Lian taught you which herbs Heaven would sour, and you never put them in. Mu Qingyang's heaven-sent cauldron hums, opens, and yields a nine-pattern pill so beautiful the hall falls silent. Then it keeps humming, and turns its hunger toward the herb spirit standing behind you. The whole Sanctuary sees it: the hero's miracle, reaching for a girl. Settle the Sanctuary before its hero eats it.",
      variants: [
        {
          flag: "fang_yi_harvested",
          narrator:
            "The Pill Conference fills the Sanctuary's great hall, and the Script's scene unfolds as written. Almost. Since the Metropolis the appraiser's luck has sat behind your eyes like a jeweller's loupe, and from the doorway every herb Heaven soured for your furnace glows like a forged seal. You leave them on the table. Your furnace shudders when it should explode, and settles. Mu Qingyang's heaven-sent cauldron hums, opens, and yields a nine-pattern pill so beautiful the hall falls silent. Then it keeps humming, and turns its hunger toward the herb spirit standing behind you. The whole Sanctuary sees it: the hero's miracle, reaching for a girl. Settle the Sanctuary before its hero eats it.",
        },
        {
          flag: "fang_yi_exploited",
          narrator:
            "The Pill Conference fills the Sanctuary's great hall, and the Script's scene unfolds as written. Almost. A note in Fang Yi's trembling hand reached you at dawn, every herb on the Conference's list appraised and the soured ones marked in red, and you never put them in. Your furnace shudders when it should explode, and settles. Mu Qingyang's heaven-sent cauldron hums, opens, and yields a nine-pattern pill so beautiful the hall falls silent. Then it keeps humming, and turns its hunger toward the herb spirit standing behind you. The whole Sanctuary sees it: the hero's miracle, reaching for a girl. Settle the Sanctuary before its hero eats it.",
        },
      ],
      objectiveLabel: "Resolve 4 domains (Emerald Bamboo Sanctuary)",
      objectiveType: "conquered",
      targetId: "emerald_bamboo_sanctuary",
      target: 4,
      rewardInsight: 2,
      rewardStones: 950,
      rewardResources: { thunder_wood: 6, heaven_jade: 8 },
    },
    {
      id: "ch5_b5",
      title: "What the Cauldron Wanted",
      narrator:
        "Mu Qingyang was never cruel; he simply never asked what his gift was eating. When the cauldron drags at Yao Ling he tries to stop it and cannot, and for one terrible moment the hero of the Sanctuary understands what he is. You lay your palm on the bronze and it goes quiet, the way the Spirit Vein went quiet for you on the first day, the way old things go quiet for their elders. Xiu Yin's flute steadies the girl; Gu Wen steadies the boy. The cauldron's stolen fortune hangs in the air between you, a year of other people's harvests, and the young alchemist looks at you as if you were the hero.",
      variants: [
        {
          flag: "lin_feng_harvested",
          narrator:
            "Mu Qingyang has heard what the villain of Cloudpeak did to Lin Feng, and when the cauldron drags at Yao Ling and he cannot stop it, he braces to be devoured next. You lay your palm on the bronze instead, and it goes quiet the way old things go quiet for their elders. Xiu Yin's flute steadies the girl; Gu Wen steadies the boy. Only then does Mu Qingyang remember the rest of the rumour: Lin Feng is alive, ordinary, teaching village boys their characters below Azure Mist, and by every account sleeping better than he ever did as a hero. The cauldron's stolen fortune hangs in the air between you, a year of other people's harvests, and the young alchemist looks at you as if you were the hero.",
        },
        {
          flag: "lin_feng_exploited",
          narrator:
            "Lin Feng is at the Sanctuary too, climbing again on his own as you knew he would, buying pills with coin he earned guarding caravans, and when the cauldron drags at Yao Ling he is the first to catch her sleeve: a hero, behaving like one, on your side of the room. Mu Qingyang tries to stop his gift and cannot, and for one terrible moment understands what he is. You lay your palm on the bronze and it goes quiet, the way old things go quiet for their elders. Xiu Yin's flute steadies the girl; Gu Wen steadies the boy. The cauldron's stolen fortune hangs in the air between you, a year of other people's harvests, and the young alchemist looks from Lin Feng to you as if he has just learned who the heroes are.",
        },
      ],
      objectiveLabel: "Share 6 bond scenes in all and open 25 acupoints",
      objectiveType: "bond_scenes",
      target: 6,
      more: 1,
      also: [{ objectiveType: "acupoints", target: 25, more: 2 }],
      rewardInsight: 2,
      rewardStones: 1020,
      rewardPills: { tribulationPill: 1 },
      choices: [
        {
          label: "Pour the cauldron's stolen luck back into the bamboo it bled",
          type: "right",
          r: 12,
          d: 0,
          fame: 16,
          setFlag: "mu_qingyang_released",
          outcomeText:
            "You open your hand and the fortune sinks back into bamboo, spring and terrace. By morning the Sanctuary's herbs stand a hand's height taller, and the farmers' fields with them. Mu Qingyang buries the cauldron under the oldest grove with his own hands, then asks Gu Wen to teach him medicine the slow way. Yao Ling plants a lingzhi on the grave, mostly to make a point.",
        },
        {
          label: "Rip the stolen fortune out of the bronze and keep it",
          type: "demon",
          r: 0,
          d: 15,
          infamy: 14,
          setFlag: "mu_qingyang_harvested",
          outcomeText:
            "You close your fist and the cauldron gives up a year of theft: the virtue of a hundred li of herbs, and the hunger it was saving for Yao Ling. It pours into you, dense and sweet as old honey, and you keep every drop; a pot has no use for it, and Cloudpeak has a sky to fight. The bronze cools into ordinary bronze. Mu Qingyang keeps his talent and his life, and loses his miracle. He complains surprisingly little.",
        },
        {
          label: "Carve a leash into the bronze, then hire the boy who holds it",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 14,
          setFlag: "mu_qingyang_exploited",
          outcomeText:
            "One line carved into the cauldron's lip, and it learns it may never again eat anything that breathes. Then you offer Mu Qingyang wages, a room at Cloudpeak and a furnace that answers to you. Heaven's miracle alchemist now brews for the villain, on contract, and believes it was his idea. Somewhere above the clouds a pen keeps rereading the page.",
        },
      ],
    },
    {
      id: "ch5_b6",
      title: "The First Great Correction",
      narrator:
        "As your Golden Core begins to condense, the sky over Cloudpeak darkens into characters. The tribulation comes not as lightning but as handwriting, and through Fate Sight you read what it writes: one of your companions' threads turning black, slowly, the way your disciples' threads turned on the night they raised their swords. You did not see it then. An hour before, you had been teaching the youngest of them a sword form. For one heartbeat you glimpse the hand behind the clouds, vast, ink-stained and patient, and hear a pen scratch. This is a Correction. Heaven has stopped sending heroes against you and started rewriting the people who love you.",
      variants: [
        {
          flag: "mu_qingyang_exploited",
          narrator:
            "The leashed cauldron in your courtyard starts ringing an hour before the sky darkens; it knows its maker's handwriting. As your Golden Core begins to condense, the clouds over Cloudpeak turn into characters, and through Fate Sight you read what they write: one of your companions' threads turning black, slowly, the way your disciples' threads turned on the night they raised their swords. You did not see it then. An hour before, you had been teaching the youngest of them a sword form. This time a bronze pot has warned you, and Mu Qingyang is banging on your door. For one heartbeat you glimpse the hand behind the clouds and hear a pen scratch. This is a Correction. Heaven has started rewriting the people who love you.",
        },
        {
          flag: "mu_qingyang_harvested",
          narrator:
            "The cauldron's reclaimed fortune still sits sweet and heavy in your meridians, and as your Golden Core begins to condense around it, the sky over Cloudpeak darkens into characters. Heaven has noticed where its miracle went. The tribulation comes not as lightning but as handwriting, and through Fate Sight you read what it writes: one of your companions' threads turning black, slowly, the way your disciples' threads turned on the night they raised their swords. You did not see it then. An hour before, you had been teaching the youngest of them a sword form. For one heartbeat you glimpse the hand behind the clouds, vast, ink-stained and patient, and hear a pen scratch. This is a Correction, and it is aimed at the people who love you.",
        },
        {
          flag: "mu_qingyang_released",
          narrator:
            "Far to the south, the herbs you gave back to the Sanctuary lean toward Cloudpeak like a crowd before a storm. As your Golden Core begins to condense, the sky darkens into characters. The tribulation comes not as lightning but as handwriting, and through Fate Sight you read what it writes: one of your companions' threads turning black, slowly, the way your disciples' threads turned on the night they raised their swords. You did not see it then. An hour before, you had been teaching the youngest of them a sword form. For one heartbeat you glimpse the hand behind the clouds, vast, ink-stained and patient, and hear a pen scratch. This is a Correction. Heaven has stopped sending heroes against you and started rewriting the people who love you.",
        },
      ],
      objectiveLabel: "Condense your Golden Core",
      objectiveType: "realm",
      target: 5,
      more: 1,
      rewardInsight: 3,
      rewardStones: 1150,
      rewardResources: { dragon_scale: 4, starsteel: 10 },
      choices: [
        {
          label: "Step under the written lightning before it can reach them",
          type: "right",
          r: 14,
          d: 0,
          fame: 18,
          setFlag: "correction_shielded",
          outcomeText:
            "You stand between the sky and your household and let the sentence strike you instead. It writes itself into your meridians letter by letter, and your Golden Core forms scarred and stubborn around it. Last time you lowered your sword and let them come. This time everyone watching sees who stood in front, and no one's thread stays black.",
        },
        {
          label: "Swallow Heaven's sentence before the pen can finish writing it",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 16,
          setFlag: "correction_devoured",
          outcomeText:
            "You open your mouth to the sky and drink the Correction mid-word. Heaven's ink tastes of iron, old paper and a night you have not forgotten. Your Golden Core forms black-gold with one word sealed inside it, the word the pen was about to write about someone you love, and the thread that was turning black goes back to its own colour, puzzled.",
        },
        {
          label: "Let the black thread run, then be waiting at the end of it",
          type: "neutral",
          r: 7,
          d: 8,
          influence: 16,
          setFlag: "correction_inverted",
          outcomeText:
            "You let the Correction work, for the sky's benefit, and follow the black thread to the one it chose: standing in the dark with a knife they do not remember picking up, not yet one step toward your door. You show them the strings, gently. Heaven records a betrayal that never happened, and the one it chose becomes the most fiercely loyal soul in Cloudpeak. You do not tell them that last time, no one came.",
        },
      ],
    },
  ],
};

/** Display names for this chapter's flags (override MAIN_STORY_FLAG_META where it read too dark). */
export const CH05_FLAGS: Record<string, { label: string; desc: string }> = {
  mu_qingyang_harvested: { label: "Mu Qingyang: Harvested", desc: "You took back everything the heaven-sent cauldron had stolen, and left the boy his talent." },
  mu_qingyang_exploited: { label: "Mu Qingyang: Your Alchemist", desc: "The leashed cauldron eats nothing that breathes, and its boy brews for Cloudpeak." },
};
