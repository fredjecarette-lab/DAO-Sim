// Throne Audience petitions, part A (src/types/throne.ts). See src/data/throne/petitions.ts.
// Chapters III-V, regions 0-4. Leans and reactions index rulings from 0. Stones below zero are costs.
import type { AudiencePetition } from "../../types/throne";

export const PETITIONS_A: AudiencePetition[] = [
  // ── 0 · The Bamboo Hollows · ch3: a demonic cultivator seeks sanctuary (Chu Tianming’s chapter) ──
  {
    id: "aud_toad",
    title: "The Toad in the Ferry Shed",
    region: 0,
    minChapter: 3,
    petitioner: { name: "Elder Gama of the Steaming Shallows", figure: "demon_envoy" },
    text: "A squat old man with gold-flecked eyes and a fresh sword cut across his back kneels and leaves a damp patch on the stone. “Sovereign. I have kept the Gorge’s steam vents for two hundred years and eaten nobody worth mentioning. A young hero with peach blossoms in his hair called me a monster and tried to prove it, so Old Qiu ferried me over the Hollows and hid me in his boat shed. Now the village wants me gone and the hero wants me dead, and I would like neither.”",
    offices: ["justice", "physician", "chancellor"],
    voices: {
      justice: { line: "“A demonic cultivator on our side of the river, sheltered without leave. Mercy can wait until we know what he has eaten. Hold him, and ask the Gorge.”", leans: 1 },
      physician: { line: "“The cut is clean and the wound is real. I can close it by morning. Whether he deserves the morning is another office’s question.”", leans: 0 },
      chancellor: { line: "“A hero’s quarry who owes us his life is a key to the Gorge. Keep him, keep him grateful, and keep him where we can see him.”", leans: 2 },
    },
    overrides: {
      hanfeng: { line: "*He looks the old toad up and down.* “I’ve seen men called monsters because someone wanted their post. Two hundred years tending steam, and the boy needed a villain for his song. Heh. Give him a roof, Sect Master, and a bell on the door.”", leans: 0 },
      shenlian: { line: "“Peach-blossom qi in the wound, child. It sours the blood of anything the boy decides is ugly.” *She sniffs.* “I can draw it out. I’d like to keep a little, for study.”", leans: 3 },
      xiewuyou: { line: "*His fan opens a finger’s width.* “The Annals of Ash say the hunted hare knows every burrow. He knows the Gorge’s vents and its mistress’s moods, my lord. Shelter is cheap; gratitude is dear. Let us buy the dear thing cheaply.”", leans: 2 },
    },
    empress: {
      pure: "“He came to us bleeding and asked only not to die. That is the smallest thing anyone can ask of a throne.”",
      grey: "“Shelter him, by all means. But I should like to know what the Gorge would pay to have him back.”",
      wicked: "“A hero’s prize, delivered to our door with a bow on it. I would hate to waste such a present.”",
      brides: {
        chilian: "“Old Gama? He kept my springs warm before your great-grandfather was a rumour, boy. If the peach-blossom child wants him, he can come and ask me first.”",
        waner: "“A hero chasing a toad across a river. How very second act~ Keep him, my saint. I want to see what the boy does when his monster has a patron.”",
      },
    },
    rulings: [
      {
        label: "Grant him sanctuary under Cloudpeak’s banner",
        path: "right",
        outcome: "Elder Gama takes a stall by the ferry and sells steamed buns that are, suspiciously, always warm. The village grumbles for a month; when the peach-blossom hero comes looking for his monster, it points him the wrong way.",
        renown: 5,
        order: -3,
      },
      {
        label: "Hold him at the gate until the Gorge answers for him",
        outcome: "Letters go down to the Gorge and come back slowly, smelling of sulphur. Elder Gama waits forty days in a guest cell, eats his rations without complaint, and leaves with a clean name and a mild grudge.",
        influence: 2,
        order: 5,
      },
      {
        label: "Shelter him, then send him home as your eyes",
        path: "villain",
        outcome: "He goes back through the vents with a Cloudpeak token under his tongue. Every month since, a damp letter arrives describing the demoness’s moods, the hero’s movements and, at tedious length, the steam.",
        influence: 6,
        order: 2,
        setFlag: "aud_toad_eyes",
      },
      {
        label: "Draw the hero’s peach-blossom qi from the wound and keep it",
        path: "demon",
        outcome: "You draw the pink-gold thread out of the cut and roll it between your fingers. Elder Gama lives, leaves at once, and tells every vent in the Gorge that Cloudpeak eats heroes’ luck off its guests’ backs.",
        dread: 6,
        order: -4,
      },
    ],
    reactions: {
      justice: ["“A fair ruling, and a plain one. Good.”", "“Then the record shows he came in by the boat shed. The next one will too.”"],
      physician: ["“The wound is closed. So is the question, I hope.”", "“I’ve stitched worse for worse reasons. I will stitch whoever comes next.”"],
      chancellor: ["“A debt incurred, a door opened. A good ruling.”", "“A favour spent on nothing is still a favour. Someone in the Gorge will remember it.”"],
    },
  },

  // ── 1 · The Misty Thickets · ch3: plague on the pilgrims’ road ──
  {
    id: "aud_fogchill",
    title: "Fog-Chill on the Road",
    region: 1,
    minChapter: 3,
    petitioner: { name: "Physician Gou of the valley road", figure: "scholar" },
    text: "Physician Gou bows between coughs. “The fog-chill is back, Sovereign, and this time it rides the valley road. The pilgrims climbing to Cloudpeak since the tournament carry it from hamlet to hamlet. The woodcutters want the road shut with logs; the inns want it open and the coughing kept quiet; I want a week’s sleep and two hundred doses I cannot brew.”",
    offices: ["physician", "chancellor", "justice"],
    voices: {
      physician: { line: "“Shut the road and the chill burns out in the hamlets that already have it. Leave it open and it climbs our stair. Close it for a month.”", leans: 0 },
      chancellor: { line: "“A closed road is a closed purse, and pilgrims remember who turned them away. Brew the cure here and sell it at the inns.”", leans: 2 },
      justice: { line: "“Whatever is decided, someone will try to climb the logs. Decide what happens to them before they do.”", leans: 0 },
    },
    overrides: {
      shenlian: { line: "“I have an elixir that would burn the chill out of a whole hamlet in a night, child.” *She smiles too sweetly.* “It is the reason they expelled me. It also works.”", leans: 3 },
      guwen: { line: "“Hm. Fog-chill spreads by breath and by bedding.” *His hand drifts towards a wrist that is not there.* “A quarantine without medicine is only a slower burial. Send pills, Brother, and send them today.”", leans: 1 },
      hanfeng: { line: "“A full belly holds the line, Sect Master, and so does a guarded log. Shut the road, put two of ours on the ford, and feed whoever waits on the wrong side.”", leans: 0 },
    },
    empress: {
      pure: "“There are children on that road. Send the pills first and count the cost after.”",
      grey: "“Close it if we must, but let the hamlets hear that Cloudpeak fed them through the logs.”",
      wicked: "“Sickness is a teacher. Let the valley learn whose medicine works.”",
      brides: {
        linyue: "“I can go myself. I know how fog-chill sounds in a chest. Please, {name}. Let me be useful where it matters.”",
        yunxi: "“That road runs to Azure Mist, Sect Master, and my people walk it. Whatever you decide, decide it as though they were yours.”",
      },
    },
    rulings: [
      {
        label: "Close the valley road for a month",
        outcome: "Logs go across the road at the ford, and the chill burns itself out in three hamlets that will not soon forget being left to it. Up the valley, nobody coughs.",
        order: 6,
        influence: -3,
      },
      {
        label: "Send Cloudpeak’s alchemists down with pills, at the sect’s cost",
        path: "right",
        outcome: "Your alchemists walk the valley road with baskets of pills and come back coughing, then cured, then insufferable about it. Physician Gou finally sleeps, through two festivals.",
        renown: 6,
        order: 3,
        stones: -1500,
      },
      {
        label: "Brew the cure at Cloudpeak and sell it through the inns",
        path: "villain",
        outcome: "Every inn on the valley road sells Cloudpeak’s fog-chill pill at a fair price, with Cloudpeak’s seal on the paper. The poor buy it on credit, and the credit is held by you.",
        influence: 5,
        stones: 1200,
        order: -3,
      },
      {
        label: "Dose the hamlets with the forbidden dual-qi elixir",
        path: "demon",
        outcome: "The chill is gone by dawn, and so is every hamlet dog’s willingness to bark. The woodcutters sweat red for a week, recover, and speak of Cloudpeak’s medicine in lowered voices.",
        dread: 5,
        order: 4,
        trust: { shenlian: 3 },
      },
    ],
    reactions: {
      physician: ["“The chill is down and my hands are steady. Good.”", "“It is done, then. I will keep the burial count, and hope it stays short.”"],
      chancellor: ["“A sickness turned into a ledger line. Elegant.”", "“Generous. Generosity is the most expensive word in any language.”"],
      justice: ["“Clear orders. The ford will hold.”", "“Then the logs are only a suggestion. I will watch who takes it.”"],
    },
  },

  // ── 3 · The Blood-Lotus Marshes · ch3: crime and mercy (the lantern-festival assassin’s boatman) ──
  {
    id: "aud_lantern",
    title: "The Boy Who Rowed the Knife",
    region: 3,
    minChapter: 3,
    needs: { recruited: ["huaqian"] },
    petitioner: { name: "Granny Hong, lantern-keeper of the causeway", figure: "widow" },
    text: "Granny Hong sets a lotus lamp on the throne’s lowest step as if the hall were a pond. “On the night of the lantern festival my grandson Ah Shui rowed a woman up the marsh channel to Cloudpeak’s cliff. She paid him in a jade seal from above the clouds, and he thought it was his lucky night. Your watch took him three days ago. He is fifteen, Sovereign, and very stupid, and all I have.”",
    offices: ["justice", "chancellor", "spymaster"],
    voices: {
      justice: { line: "“He carried a killer to the Sect Master’s window and was paid for it. Ignorance lightens a sentence. It does not erase one.”", leans: 1 },
      chancellor: { line: "“The seal he was paid with is worth more than the boy. Keep it, and let him row for us.”", leans: 2 },
      spymaster: { line: "“A boatman who knows the channel and owes us his neck is a door left open in our favour. Better ours than theirs.”", leans: 2 },
    },
    overrides: {
      hanfeng: { line: "“Fifteen. Heh. At fifteen I’d have rowed a tiger across for a copper.” *He rubs his jaw.* “A season on the gate wall, Sect Master. Let him see what he nearly let in.”", leans: 1 },
      yanluo: { line: "*He turns a page of his ledger.* “A boy paid in a seal he cannot read, by a client who meant him to drown on the way home. The guilty party is above the clouds. I do not hang the oar for the hand.”", leans: 0 },
      huaqian: { line: "*From behind a pillar.* “He rowed well.” *A pause.* “Asked nothing. Spare him.”", leans: 0 },
    },
    empress: {
      pure: "“He was a child holding an oar. Heaven used him. We need not use him too.”",
      grey: "“Spare him, but let his grandmother know she owes us a lamp for every year he lives.”",
      wicked: "“Whoever rowed death to the Sovereign’s window rows it back for us, or never rows again.”",
      brides: {
        sutang: "“Ah Shui! He sells crayfish on the causeway, Sect Master, and between you and me he overcharges, but he’d never hurt anyone. Two cups of tea says he cried the whole way back.”",
      },
    },
    rulings: [
      {
        label: "Pardon him: he was used, not guilty",
        path: "right",
        outcome: "Ah Shui goes home to the causeway and spends the summer floating his grandmother’s lamps, very carefully, and saluting anyone in Cloudpeak grey. The marsh hears that the Sovereign forgives the foolish, and several more fools come forward about other things.",
        renown: 5,
        order: 3,
        trust: { huaqian: 2 },
      },
      {
        label: "A season on the gate wall, then home",
        outcome: "Ah Shui stands the night watch for a season, learns to tell an owl from a footstep, and goes home taller. Granny Hong sends a lamp up to the gate every festival since.",
        order: 5,
      },
      {
        label: "Keep the seal; let him row for anyone, and report to you",
        path: "villain",
        outcome: "Ah Shui rows the marsh channel for whoever pays, and by morning you know who they were. Twice that year a jade seal from above the clouds crosses his palm; twice its owner is met at the top of the cliff.",
        influence: 6,
        order: 2,
        setFlag: "aud_lantern_boatman",
      },
      {
        label: "Flog him on the causeway, before every lantern-keeper",
        path: "demon",
        outcome: "Ten strokes on the causeway, with the whole marsh watching. Ah Shui lives and limps, and no boatman on the Blood-Lotus water will take a stranger’s jade again, or meet a Cloudpeak eye.",
        dread: 6,
        order: 4,
        renown: -2,
      },
    ],
    reactions: {
      justice: ["“The sentence fits the boy. Rare, and welcome.”", "“Recorded. I will keep this page open.”"],
      chancellor: ["“A witness kept and a seal banked. Good business.”", "“As you rule. The seal will be missed more than the boy.”"],
      spymaster: ["“As I hoped. The channel stays ours.”", "“A pity. Doors like that do not stay unlocked for long.”"],
    },
  },

  // ── 1 · The Misty Thickets · ch4: an amnesty (Ma Six-Fingers, after the tea house) ──
  {
    id: "aud_amnesty",
    title: "The Six-Fingered Amnesty",
    region: 1,
    minChapter: 4,
    petitioner: { name: "Ma Six-Fingers, a bandit chief gone honest (he says)", figure: "bandit" },
    text: "Ma Six-Fingers kneels on the hall’s cold stone in his best robe, which still has someone else’s initials on the cuff. “Sovereign. Thirty of my old band came down from the thickets last night. They want what I got: an honest road. They also brought every blade they own, which I told them was rude.”",
    offices: ["justice", "chancellor", "spymaster"],
    voices: {
      justice: { line: "“Men who robbed the valley road for ten years do not turn honest in one night. Let them earn it, under watch.”", leans: 1 },
      chancellor: { line: "“Thirty blades who know every fog-path to Azure Mist. Better they guard the road for us than wait beside it.”", leans: 2 },
      spymaster: { line: "“Thirty men, thirty stories. Put them to work where my people can watch, and within a year I will tell you which stories were true.”", leans: 1 },
    },
    overrides: {
      yanluo: { line: "*He does not look up from his ledger.* “I have the names of eleven of them. Two of the names are in red ink.”", leans: 3 },
      hanfeng: { line: "*He uncorks his gourd.* “I was a guard who got thrown out, Sect Master. Some of these lads were guards who got thrown out first. Give them a wall to stand on.”", leans: 2 },
      xiewuyou: { line: "“A bandit pardoned is grateful for a season, my lord. A bandit employed is grateful for as long as the wages last. Pay them, and keep the wages small enough to need.”", leans: 2 },
    },
    empress: {
      pure: "“If we turn away a man for asking to be better, we teach the valley not to ask.”",
      grey: "“Thirty swords in our debt are worth more than thirty heads on poles. Spend them well.”",
      wicked: "“Pardon them, by all means. Then let them wonder, every night, whether you meant it.”",
      brides: {
        qingxue: "“Sect Master {surname}, one of them robbed Azure Peak’s tribute cart when I was twelve. I remember his face. I also remember that he let the cart-boy keep his shoes.”",
      },
    },
    rulings: [
      {
        label: "Pardon them all; let the tea house hire them",
        path: "right",
        outcome: "Thirty men lay their blades on Ma’s counter and pick up teapots. Most stay; three drift back into the fog by midsummer, and the valley road learns that mercy has a leak in it.",
        renown: 4,
        order: -5,
      },
      {
        label: "A year clearing the old road, then pardon",
        outcome: "A year of axes and shovels, and the old road runs clear to the Azure Mist gate for the first time in a decade. The men are pardoned at the end of it, sunburnt and thoroughly sick of trees.",
        order: 5,
        stones: 600,
      },
      {
        label: "Swear them in as Cloudpeak’s road wardens, in your debt",
        path: "villain",
        outcome: "Thirty grey threads loop once around your own and go quiet. By spring the travellers on the valley road complain only of the tolls, which are very fair, and of the wardens, who are very polite.",
        influence: 5,
        order: 8,
        setFlag: "aud_amnesty_wardens",
      },
      {
        label: "Pardon the many; hang the two in red ink at the crossroads",
        path: "demon",
        outcome: "Two ropes at the crossroads, twenty-eight pardons, and not a word of complaint from anyone. Ma Six-Fingers serves the hangman’s tea himself, and his hands only shake a little.",
        dread: 5,
        order: 10,
        req: { office: "justice" },
      },
    ],
    reactions: {
      justice: ["“Judged, and on the record. Good.”", "“Noted. Mercy has its own column in the ledger.”"],
      chancellor: ["“Thirty blades bought for the price of a pardon. A bargain.”", "“We paid for their gratitude and may get only their absence.”"],
      spymaster: ["“My people will keep the list. Thank you.”", "“As you rule. I will keep the list anyway.”"],
    },
  },

  // ── 4 · The Cold-Iron Caverns · ch4: a debt (Fang Yi’s debts, now Cloudpeak’s) ──
  {
    id: "aud_fangdebt",
    title: "The Ledger Under the Mountain",
    region: 4,
    minChapter: 4,
    needs: { flag: "fang_yi_exploited" },
    petitioner: { name: "Foreman Pan of the Metropolis quarry gangs", figure: "soldier" },
    text: "Foreman Pan has washed the cold-iron dust off his hands for the audience and missed his eyebrows. “Sovereign, the Fang clan owed my gangs four months’ wages for the deep galleries. Now the whole city says the Fang debts are yours, bought quietly and held tight. So I have come to collect from the man who holds them. Politely. With two hundred picks waiting outside the city, also politely.”",
    offices: ["chancellor", "envoy", "justice"],
    voices: {
      chancellor: { line: "“A debt bought is a debt owed, and the city is watching to see whether Cloudpeak pays what it holds. Pay the wages, and take the quarry for them.”", leans: 1 },
      envoy: { line: "“Two hundred picks outside the Metropolis is a story the Princess will hear before supper. Settle it quickly, before someone tells it for us.”", leans: 0 },
      justice: { line: "“Wages earned are wages owed, whoever holds the paper. Anything else is theft with better handwriting.”", leans: 0 },
    },
    overrides: {
      zhaolinyu: { line: "*An abacus bead clicks.* “Noted. Four months, two hundred men, deep-gallery rates. Let’s call it two thousand stones, and the Fang quarry is worth six. Pay them, Sect Master, and buy the mountain with the change.”", leans: 1 },
      xiewuyou: { line: "“The Fang boy believes you forgave him, my lord. The miners believe he still owes them. Let everyone keep believing. A debt that points elsewhere costs us nothing.”", leans: 2 },
      baizhan: { line: "*A nod first.* “Brother. I’ve walked caravans past quarry towns that went unpaid. Road’s long. They remember who fed them on it.”", leans: 0 },
    },
    empress: {
      pure: "“Men who dig in the dark for four months should not have to walk this far to be paid.”",
      grey: "“Pay them, and make certain the whole city knows whose coin it was.”",
      wicked: "“He brought two hundred picks to a negotiation. I like him. Pay him in fear, then hire him.”",
      brides: {
        waner: "“Oh, my saint. You bought a boy’s debts and inherited his miners. Every villain’s second act~ Pay them. I want the Metropolis to wonder why.”",
      },
    },
    rulings: [
      {
        label: "Pay the wages in full from Cloudpeak’s purse",
        path: "right",
        outcome: "Two hundred picks go back underground with four months’ pay and a story about the Sovereign who honours other men’s debts. The Fang clan hears it too, and sends a very small, very embarrassed letter of thanks.",
        renown: 5,
        order: 6,
        stones: -2000,
      },
      {
        label: "Pay them, and take the Fang quarry for the debt",
        outcome: "The wages are paid, the Fang seal comes off the quarry gate and Cloudpeak’s goes up. Foreman Pan now answers to your stewards, which he says is the same work with better tea.",
        influence: 4,
        order: 3,
        stones: -1000,
      },
      {
        label: "Make Fang Yi pay them himself, in public, with coin you lend him",
        path: "villain",
        outcome: "Fang Yi pays the miners before the whole quarry, in coin you lent him at interest you set. They cheer him, he thanks you, and somewhere in his chest the leash grows one link shorter.",
        influence: 6,
        order: -3,
        setFlag: "aud_fangdebt_leash",
      },
      {
        label: "Remind Foreman Pan that men who threaten Cloudpeak are owed nothing",
        path: "demon",
        outcome: "You do not raise your voice. Foreman Pan leaves the hall pale, and two hundred picks go back down the galleries unpaid and very quiet. The deep seams yield more cold iron that season than any in living memory, and nobody sings.",
        dread: 6,
        stones: 1500,
        order: -6,
      },
    ],
    reactions: {
      chancellor: ["“The ledger balances, and the city will see it. Good.”", "“As you rule. I will find the cost somewhere else in the books.”"],
      envoy: ["“Settled before supper. The Princess will hear only that it was handled.”", "“The story will travel. I will do what I can with how it is told.”"],
      justice: ["“Wages owed, wages paid. Most days that is all justice is.”", "“Recorded. The men who dug will remember it longer than the ledger.”"],
    },
  },

  // ── 2 · Ironback Ravine · ch4: a spy from a rival sect, with a second master ──
  {
    id: "aud_forgespy",
    title: "The Apprentice with Clean Hands",
    region: 2,
    minChapter: 4,
    petitioner: { name: "Smith Tie of the ravine camp", figure: "merchant" },
    text: "Smith Tie hauls in a thin young man by the collar and sets him down like a sack of ore. “Took him on as an apprentice in spring. Too-clean hands, Sovereign, and I let it pass. Last night I caught him copying the temper marks off the blades I forge for Cloudpeak.” He drops a roll of notes sealed with Azure Peak’s cloud crest beside the boy, and then a small jade seal that is not Azure Peak’s at all.",
    offices: ["spymaster", "envoy", "justice"],
    voices: {
      spymaster: { line: "“Two seals on one spy means two masters, and neither knows about the other. That is worth more alive than any verdict.”", leans: 3 },
      envoy: { line: "“He wears Azure Peak’s crest. Send him home with a courteous letter, and the Alliance will have to pretend to be ashamed.”", leans: 0 },
      justice: { line: "“A spy taken in the act is a spy. What we do with this one tells every sect what Cloudpeak does with theirs.”", leans: 1 },
    },
    overrides: {
      qingcheng: { line: "*She turns the jade seal over once.* “The cloud crest is Azure Peak’s. This one is the Tribunal’s, from the very ledger series I walked out with. The boy has two employers, Sect Master, and the arithmetic of neither. Let me teach him.”", leans: 3 },
      luchen: { line: "*He flushes.* “Big Brother {surname}, Azure Peak tried to buy me the same way! They pick the ones with nothing. Send him home. Let them see we don’t butcher boys.”", leans: 0 },
      baizhan: { line: "“Brother. A caravan that catches a thief and lets him walk gets robbed twice.” *A nod.* “Keep him. Work him. Watch him.”", leans: 1 },
    },
    empress: {
      pure: "“He is someone’s apprentice and someone’s son. Send him back better than he came.”",
      grey: "“Two masters and one spy between them. I would hate to waste a thread like that.”",
      wicked: "“Send his hands home first. The rest of him can follow when it likes.”",
      brides: {
        qingxue: "“Sect Master {surname}, that is Elder Rui’s cloud crest. He taught me to read a blade’s temper. One: he always sends the poor ones. Two: he never sends for them back.”",
      },
    },
    rulings: [
      {
        label: "Send him home to Azure Peak with his notes and a courteous letter",
        path: "right",
        outcome: "The apprentice walks home with his notes, his life and a letter in your own hand thanking Azure Peak for its interest in Cloudpeak’s steel. The Alliance elders read it aloud twice, hunting for the insult, and cannot find one.",
        renown: 5,
        influence: -2,
      },
      {
        label: "A year at the bellows, under guard",
        outcome: "A year at Smith Tie’s bellows gives the young man calluses, shoulders and strong opinions about charcoal. He goes home with no secret worth selling and a very good temper line on his own knife.",
        order: 5,
        stones: 500,
      },
      {
        label: "Break his hands at the anvil and send him home to show them",
        path: "demon",
        outcome: "He goes back to Azure Peak with two splinted hands and no notes. Nobody else comes to the ravine asking to learn the trade, and Smith Tie works alone that year, faster than ever and very quietly.",
        dread: 6,
        order: 3,
        renown: -3,
      },
      {
        label: "Feed him false temper marks, and let both masters pay for them",
        path: "villain",
        outcome: "The boy escapes, as arranged, with a roll of beautifully wrong temper marks. Azure Peak ruins a season of blades on them, the Tribunal pays him to copy more, and your Spymaster files the receipts from both.",
        influence: 7,
        stones: 800,
        setFlag: "aud_forgespy_double",
        req: { office: "spymaster" },
      },
    ],
    reactions: {
      spymaster: ["“Two masters, one string, and the string is ours.”", "“As you rule. I will keep the seal in a drawer for another day.”"],
      envoy: ["“Well judged. Every sect will read it the way we want.”", "“They will tell the story their way now. I will tell it ours.”"],
      justice: ["“The sentence is plain, and every sect can read it.”", "“Recorded. I hope the next one is as easy to catch.”"],
    },
  },

  // ── 0 · The Bamboo Hollows · ch5: land (farmers driven off by Mu Qingyang’s cauldron) ──
  {
    id: "aud_withered",
    title: "Fields the Cauldron Ate",
    region: 0,
    minChapter: 5,
    needs: { recruited: ["guwen"] },
    petitioner: { name: "Elder Bo of the Sanctuary terraces", figure: "farmer_elder" },
    text: "Elder Bo holds out a handful of grey dust that was once silver-leaf ginseng. “Three generations my family farmed the Sanctuary’s outer terraces, Sovereign. Since the cauldron fell, nothing grows there but bronze-coloured weeds. Sixty families came down the hill to your Bamboo Hollows and broke ground by the stream, and Hunter Wen’s people say that ground has been theirs since their great-grandfathers’ day.”",
    offices: ["chancellor", "physician", "envoy"],
    voices: {
      chancellor: { line: "“Skilled hands without land are the cheapest labour a sect will ever be offered. Settle them on our terms, and the Hollows will pay for itself.”", leans: 2 },
      physician: { line: "“Their fields are sick; they are not, yet. Give them clean ground near us and they will heal faster than the terraces.”", leans: 0 },
      envoy: { line: "“The Sanctuary let this happen to its own. Send the farmers home under our banner, and it will find them land remarkably quickly.”", leans: 3 },
    },
    overrides: {
      guwen: { line: "“Hm. I treated half these families for cauldron-ache: dizziness, bleeding gums, dreams of bronze.” *Dry as old paper.* “Hunters are cured by venison. Farmers are cured by soil. Give them the stream, Brother.”", leans: 0 },
      xiewuyou: { line: "“The Annals of Ash say a refugee given land becomes a farmer, my lord, and a refugee given a lease becomes a subject. We are short of subjects.”", leans: 2 },
      baizhan: { line: "*A nod first.* “Brother. Hunters and farmers have shared streams since there were streams. Draw a line and they’ll fight over it a week, then marry across it.”", leans: 1 },
    },
    empress: {
      pure: "“Heaven’s gift ate their fields. The least the rest of us can do is give them new ones.”",
      grey: "“Divide it fairly, and make sure both sides know who drew the line.”",
      wicked: "“Their sect let a pot eat them. Let the Sanctuary learn what that costs.”",
      brides: {
        linyue: "“Senior Brother... I came down a hill once with nothing, and someone gave me a gate to stand behind. Please give them a stream.”",
      },
    },
    rulings: [
      {
        label: "Grant the farmers the stream; pay the hunters from the treasury",
        path: "right",
        outcome: "The hunters take their silver and grumble their way up the ridge, and by autumn the stream banks are green with ginseng that has never heard of a cauldron. Hunter Wen’s grandson trades a fox pelt for a basket of it and decides farmers are tolerable.",
        renown: 5,
        order: 3,
        stones: -800,
      },
      {
        label: "Divide the stream: the farmers plant, the hunters keep their paths",
        outcome: "A line of white stones runs along the stream, and every dawn a farmer and a hunter argue over it, then share breakfast. It is not peace. It is better than peace; it is a habit.",
        order: 6,
        influence: 2,
      },
      {
        label: "Settle them as tenants of the Mystic Herb Terrace",
        path: "villain",
        outcome: "Sixty families farm the stream for Cloudpeak at a fair share and grow grateful, skilled and entirely dependent. The Sanctuary’s best herb lines now climb your stair every harvest.",
        influence: 5,
        stones: 1200,
        order: -3,
        setFlag: "aud_withered_tenants",
      },
      {
        label: "Send them home under your banner, and make the Sanctuary yield its own valleys",
        path: "demon",
        outcome: "Your banner goes up the hill beside them. The Sanctuary elders, who let a cauldron eat their farmers’ fields, cede two sheltered valleys before the second cup of tea, and do not ask what would have happened after the third.",
        dread: 5,
        influence: 4,
      },
    ],
    reactions: {
      chancellor: ["“Hands, land and terms, all ours. A tidy ruling.”", "“Generous. The treasury will remember it longer than the farmers.”"],
      physician: ["“Clean ground. They will heal now.”", "“They will survive it. I would have liked better than survive.”"],
      envoy: ["“The Sanctuary will hear this very clearly. Good.”", "“As you rule. The Sanctuary will be relieved, and relief is a debt too.”"],
    },
  },

  // ── 3 · The Blood-Lotus Marshes · ch5: an inheritance (Fisherwoman Lu’s daughter, widowed) ──
  {
    id: "aud_pearls",
    title: "A Dowry of Pearls, Returned",
    region: 3,
    minChapter: 5,
    petitioner: { name: "Lu Xiaolian, the fisherwoman’s daughter", figure: "widow" },
    text: "A young widow kneels with a baby asleep on her shoulder. “Sovereign, my mother scraped the marsh bare for my dowry pearls, and I married into the Tang hot-spring house of the Gorge. This winter my husband drowned. Now his mother says the pearls go back to the Tang, his spring goes to his cousin, and my son goes to her to be raised a proper Tang. I would keep my son. The pearls she may choke on. Nicely.”",
    offices: ["justice", "chancellor", "envoy"],
    voices: {
      justice: { line: "“By the Gorge’s own custom the spring follows the blood, and the boy is the blood. Neither cousin nor grandmother may take what is the child’s.”", leans: 0 },
      chancellor: { line: "“The Tang house holds a hot spring and the pearl trade of half the marsh. A ruling for it buys it; a ruling against it makes an enemy with warm water.”", leans: 2 },
      envoy: { line: "“This is a house of the Gorge, and the Gorge has a mistress. A ruling sent with her leave will be obeyed. One without it will be argued for a generation.”", leans: 1 },
    },
    overrides: {
      hanfeng: { line: "*He looks at the baby for a long moment.* “I’ve watched houses fight over a dead man’s purse while his widow went hungry, Sect Master. Give the boy his father’s spring, and let the old woman visit.”", leans: 0 },
      liuqing: { line: "*A soft hum.* “A spring, a son and a box of pearls, patron. Shall we say the Tang house would pay rather a lot to keep two of the three?”", leans: 2 },
      luchen: { line: "“Big Brother {surname}, Master always said you judge a house by how it treats its widows! The Tang house has told us everything already!”", leans: 0 },
    },
    empress: {
      pure: "“No one takes a child from his mother in this hall. Begin from there.”",
      grey: "“Give the boy his spring, and let his grandmother owe us for her visiting days.”",
      wicked: "“A house that waits for a funeral to rob a widow can wait a little longer, in the dark.”",
      brides: {
        chilian: "“The Tang? Their spring is warm because I allow it, boy. Tell the old woman that if she wants the child, she may come and ask me for him. In my water.”",
      },
    },
    rulings: [
      {
        label: "The spring and the pearls are the boy’s; his mother raises him",
        path: "right",
        outcome: "The boy keeps his father’s spring, his mother keeps the boy, and the pearls sit in a box she opens only to annoy her mother-in-law. The Tang house sulks loudly in every bathhouse in the Gorge.",
        renown: 5,
        order: -3,
      },
      {
        label: "Send it to the Gorge’s mistress with Cloudpeak’s recommendation",
        outcome: "The case goes down the steam paths under your seal and comes back under hers, your recommendation word for word, with one clause added: the grandmother may visit on festival days and must bring sweets.",
        influence: 3,
        order: 5,
      },
      {
        label: "Let the Tang keep the spring, for a price; bring the widow and her son to Cloudpeak",
        path: "villain",
        outcome: "The Tang keep their spring and pay handsomely for the privilege. The widow climbs your stair with her son and her pearls, and in twenty years Cloudpeak will have a Tang heir who owes everything to you and nothing to the Tang.",
        influence: 6,
        stones: 1500,
        setFlag: "aud_pearls_heir",
      },
      {
        label: "Hold the spring in Cloudpeak’s name until the boy is grown",
        path: "demon",
        outcome: "Cloudpeak’s guards stand at the Tang spring, and its takings climb your stair until the boy comes of age. The grandmother calls it theft; the cousin calls it nothing at all, because nobody asked him.",
        dread: 5,
        stones: 2000,
        order: -4,
      },
    ],
    reactions: {
      justice: ["“The boy keeps what is his. A clean verdict.”", "“Recorded. The Gorge’s custom is older than this ruling, and will outlast it.”"],
      chancellor: ["“A spring, a house and a debt, all leaning our way. Well judged.”", "“Righteous, and costly. Both will be remembered.”"],
      envoy: ["“Well ruled. The Gorge will take it from us.”", "“They will obey. They will also talk. I will listen.”"],
    },
  },
];
