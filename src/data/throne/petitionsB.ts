// Throne Audience petitions, part B (src/types/throne.ts). See src/data/throne/petitions.ts.
// Chapters V-VIII, regions 3-7 (the Lotus Marshes to the Wyrm Trench's edge of the Wastes). Region NPCs from
// data/petitions.ts return (Granny Hong, Foreman Pan, Grandmother Ulan, Quartermaster Su, Old Shen); their lines
// never assume the player granted their deliveries.
import type { AudiencePetition } from "../../types/throne";

export const PETITIONS_B: AudiencePetition[] = [
  // ── Chapter V · 3 · The Lotus Marshes: a cult ──
  {
    id: "aud_b_lamps",
    title: "The Lamp Congregation",
    region: 3,
    minChapter: 5,
    petitioner: { name: "Brother Dengxin, a wandering monk", figure: "monk" },
    text: "Brother Dengxin comes barefoot, marsh mud to the knee, a lotus lamp in each hand. Each dusk two hundred souls now gather on the Gorge causeway to float lamps for the drowned, then drink the ash in water, which he swears keeps a body from ever sinking. “They call themselves the Sovereign’s Congregation,” he says, beaming. “I ask only that you bless the ash. Granny Hong says she has never met me.”",
    offices: ["justice", "physician", "spymaster"],
    voices: {
      justice: { line: "“A preacher who borrows the Sovereign’s name without leave is a forger with a softer voice. Break it up before it grows teeth.”", leans: 2 },
      physician: { line: "“Ash in water is ash in the belly. Half the causeway’s children have the gripes. Keep the lamps; take away the cup.”", leans: 0 },
      spymaster: { line: "“Two hundred people who meet at dusk and love your name. I would not scatter that. I would count it.”", leans: 1 },
    },
    overrides: {
      hanfeng: { line: "*He sniffs the ash, then his gourd, as if comparing.* “Commander, in the guard we drank worse to stay warm, and it never kept a man afloat either. Let them have their lamps. Take the cup before somebody tests it in deep water.”", leans: 0 },
      shenlian: { line: "*She dabs a fingertip in the ash and tastes it.* “Lotus husk, furnace soot and a pinch of chalk to make it sparkle. That came out of a bathhouse stove, child, not a temple. Bless the lamps if you must. Give me the cup.”", leans: 0 },
      sutang: { line: "*She sets down a teacup that is not hers.* “The ash is sold by the sack at the Gorge springs, Sect Master. Not by monks. By a family who sniff at fisherfolk.” *Sweetly.* “I asked.”", leans: 3 },
    },
    empress: {
      pure: "“They are frightened of the water. Take away the ash, not the lamps, or we teach them that comfort is a crime.”",
      grey: "“A congregation that loves your name is useful. One that sickens its children in your name is a scandal. Choose which story the causeway tells.”",
      wicked: "“Two hundred people already kneel to you at dusk. How generous of the monk. Let him keep collecting; we keep the book.”",
      brides: {
        chilian: "*She stretches like a cat in the Gorge sun.* “The springs have sold ash to fools since my grandmother’s day. Let me guess which family. I will go and be rude to them.”",
        linyue: "*She is already rolling up her sleeves.* “Children with the gripes, Sect Master? I can be on the causeway by dusk. The lamps can stay. I like the lamps.”",
      },
    },
    rulings: [
      {
        label: "Bless the lamps, forbid the ash, and send a physician to the causeway",
        path: "right",
        outcome: "The Congregation keeps its lamps and loses its ash-water, and the causeway’s children stop clutching their bellies. Brother Dengxin now preaches that the Sovereign forbade the ash in person, which is true, and that you wept for the drowned, which you let stand.",
        renown: 4,
        order: 5,
        trust: { physician: 2 },
      },
      {
        label: "Bless the ash. Let the Congregation grow, and keep its ledger",
        path: "villain",
        outcome: "By midsummer the Congregation floats six hundred lamps and keeps a tithe box and a shrine with your face on it, slightly too handsome. Its ledger reaches Cloudpeak every new moon. So do the fevers, which you pay for quietly.",
        influence: 6,
        order: -4,
        trust: { physician: -2 },
      },
      {
        label: "Tip the lamps into the marsh and tie the monk to the lantern post",
        path: "demon",
        outcome: "Your wardens sink two hundred lamps at dusk and leave Brother Dengxin tied to the lantern post until dawn. The causeway learns that the Sovereign’s name has an owner; the drowned, with no lamps to keep them down, are restless for a week.",
        dread: 6,
        renown: -2,
        order: 4,
      },
      {
        label: "Follow the ash to whoever sells it",
        outcome: "The ash comes by the sack from a hot-spring family’s furnace, sold to a monk who honestly believed it holy. The family pays the causeway’s physicians for a year, and Brother Dengxin, appalled, takes a vow of silence that lasts nearly a whole afternoon.",
        stones: 800,
        influence: 3,
        order: 6,
        setFlag: "aud_b_lamps_ash",
        req: { office: "spymaster" },
      },
    ],
    reactions: {
      justice: ["“The causeway will remember whose name it borrowed. Good.”", "“We will hear that monk again, and louder.”"],
      physician: ["“The children will sleep tonight. That is the whole of medicine.”", "“I will keep a bed free on the causeway. I expect to need it.”"],
      spymaster: ["“Every name on the causeway, in my book by the new moon.”", "“A pity. Devotion is so rarely come by honestly.”"],
    },
  },

  // ── Chapter VI · 3 · The Lotus Marshes: the Righteous Alliance's first envoy, a guild monopoly ──
  {
    id: "aud_b_charter",
    title: "The Pill Charter",
    region: 3,
    minChapter: 6,
    petitioner: { name: "Envoy Lan Shouzheng of Azure Peak", figure: "righteous_envoy" },
    text: "Envoy Lan Shouzheng of Azure Peak bows exactly as deep as courtesy demands, and not a hair lower. Since the Pill Conference, Cloudpeak’s pills have reached the Gorge marsh markets at half the price of the Righteous Alliance’s Pill Charter, which has held the sole right to sell medicine there for three hundred years. “The Alliance asks nothing unreasonable, Sect Master {surname},” he says. “Only that Cloudpeak sell through the Charter’s stalls, at the Charter’s price, for the safety of the common folk.”",
    offices: ["envoy", "physician", "chancellor"],
    voices: {
      envoy: { line: "“The Alliance came asking, not demanding. Give it a seat at the table now, and the next envoy will ask again instead of marching.”", leans: 1 },
      physician: { line: "“The Charter’s price is one only the comfortable can pay. The marsh folk cannot. That is a medical fact before it is a political one.”", leans: 0 },
      chancellor: { line: "“Three hundred years of trade on one charter means three hundred years of debts against it. One could buy a great deal of righteousness at a discount.”", leans: 2 },
    },
    overrides: {
      luchen: { line: "*He has stood very straight since the envoy came in.* “Big Brother {surname}, Envoy Lan judged my first sword trial under Azure Peak’s banner. He was fair to me.” *He swallows.* “He isn’t wrong to ask. Let them keep their face.”", leans: 1 },
      guwen: { line: "*He sets a Charter pill and a Cloudpeak pill side by side on his palm.* “I sat on the Charter’s examiners before I left the Sanctuary, Sovereign. Theirs is a third filler. I signed off on the filler. I would rather not sign off on it again.”", leans: 0 },
      zhaolinyu: { line: "*Her abacus is already moving.* “Five Charter elders, Sovereign, and three of them borrowed against their stalls last winter. From my family’s house, as it happens. Shall I tell you what a charter costs?”", leans: 2 },
    },
    empress: {
      pure: "“Medicine should not cost a fisherman his boat. Whatever we decide, decide it for the marsh folk, not for the Alliance and not for us.”",
      grey: "“They came politely. Answer politely, and make sure the marsh remembers who was cheaper.”",
      wicked: "“Three hundred years of overcharging the poor, and they call it safety. I would enjoy watching their stalls close.”",
      brides: {
        qingxue: "*She does not look at the envoy.* “Instructor Lan taught me that a sword drawn for profit is a butcher’s knife. I wonder whether he still teaches it.”",
      },
    },
    rulings: [
      {
        label: "Refuse the Charter; sell at cost from Cloudpeak’s own stalls, a physician at each",
        path: "right",
        outcome: "The marsh folk buy Cloudpeak pills at cost, and the Charter’s stalls sell mostly shade. Envoy Lan writes a very polite letter home, which you hear the Alliance read twice.",
        renown: 5,
        influence: -2,
        order: 4,
      },
      {
        label: "Join the Charter on Cloudpeak’s terms: our price, their stalls, a tenth for the courtesy",
        outcome: "The Charter’s stalls carry Cloudpeak pills at Cloudpeak’s price and keep a tenth for their trouble. Envoy Lan calls it a fine compromise, then asks, very quietly, whether Azure Peak might buy a few for itself.",
        stones: 1500,
        influence: 3,
        order: 2,
      },
      {
        label: "Accept with gratitude, then buy up the Charter’s debts",
        path: "villain",
        outcome: "You sign everything Envoy Lan brought and thank him so warmly that he colours. By autumn three of the Charter’s five elders owe Cloudpeak more than their stalls are worth, and the Alliance’s medicine in the Gorge is sold under a seal it still believes is its own.",
        influence: 7,
        renown: -2,
        setFlag: "aud_b_charter_bought",
      },
      {
        label: "Refuse, and undersell the Charter until its stalls close",
        path: "demon",
        outcome: "Cloudpeak pills fall to a third of the Charter’s price, then a quarter. The stalls close one by one, and Envoy Lan leaves the marsh market with the stiff back of a man composing a much less polite letter.",
        stones: 2000,
        dread: 4,
        order: -3,
      },
    ],
    reactions: {
      envoy: ["“The Alliance will remember that Cloudpeak answered a courtesy with one.”", "“The next envoy will bow less deeply. I shall measure the angle.”"],
      physician: ["“Fishermen will keep their boats. Good.”", "“The marsh will pay for this in fevers. I will keep the count.”"],
      chancellor: ["“A charter is only paper. It is good paper to hold.”", "“Righteousness on sale, and we did not buy. A pity.”"],
    },
  },

  // ── Chapter VI · 4 · The Cold-Iron Caverns: a disputed mine ──
  {
    id: "aud_b_gallery",
    title: "The Ninth Gallery",
    region: 4,
    minChapter: 6,
    petitioner: { name: "Foreman Pan of the quarry gangs", figure: "farmer_elder" },
    text: "Foreman Pan kneels with cold-iron dust still in the creases of his knuckles. Digging out a trapped shift, his gangs broke into a ninth gallery nobody knew was there, and its walls glitter with golem heartstone. Master Qian of the Jade Metropolis holds the quarry charter and has already sent men with ropes and contracts. “His charter names the eight galleries on his map, Sovereign,” says Pan. “The ninth is on nobody’s map. We dug it with our hands, by lamplight.”",
    offices: ["chancellor", "justice", "spymaster"],
    voices: {
      chancellor: { line: "“Heartstone pays tribute only once it is dug. Give Qian the picks, the gangs a share, and let our assayer weigh every cart.”", leans: 1 },
      justice: { line: "“The charter names eight galleries. The law does not stretch to a ninth because a rich man wishes it. Those who dug it hold the claim.”", leans: 0 },
      spymaster: { line: "“Master Qian’s heir is short of money and long of opinions. A share bought from the son is a share the father cannot unsell.”", leans: 2 },
    },
    overrides: {
      xiewuyou: { line: "*The fan opens slowly.* “My lord, the Classic of Rites holds that what lies beneath the earth belongs to Heaven.” *A smile.* “And who, these days, speaks for Heaven in the Cold-Iron Caverns? Claim it, and let them take it up with the Classic.”", leans: 3 },
      hanfeng: { line: "*He turns Pan’s hand over and looks at the knuckles.* “Commander, I’ve seen hands like these dig out men a rich man had already written off. He had a charter too. Give it to the diggers.”", leans: 0 },
      liuqing: { line: "*She does not look up from her nails.* “Third Young Master Qian owes two gambling houses and a poet, patron. He would sell his father’s left boot for a quiet week. A share in a gallery is nothing.”", leans: 2 },
    },
    empress: {
      pure: "“They went into the dark for their own and came out with a fortune. It would be a strange law that gave the fortune to the man who stayed at home.”",
      grey: "“Qian has gold and friends in the Metropolis. The gangs have hands and long memories. We need both, so let neither leave this hall empty.”",
      wicked: "“Nobody’s map. How tempting. If no one owns it, I see no reason anyone else should.”",
      brides: {
        waner: "*She props her chin on one hand, delighted.* “A rich man and a poor man quarrelling over glitter in the dark. Whichever you choose, my saint, choose it slowly. I want to watch Qian’s face.”",
      },
    },
    rulings: [
      {
        label: "The gallery to the gangs who dug it, as a free company under Cloudpeak’s seal",
        path: "right",
        outcome: "The quarry gangs register as the Ninth Gallery Company and carve your seal over the entrance, slightly crooked. Master Qian sends a letter of protest so long it needs its own porter.",
        renown: 5,
        influence: -2,
        order: 5,
      },
      {
        label: "Split the seam: Qian digs, the gangs take a third, Cloudpeak weighs every cart",
        outcome: "Nobody likes the split, which is how you know it is fair. The carts come up heavy, Cloudpeak’s assayer comes up grumbling, and the tribute comes up the mountain on the first of every month.",
        stones: 1000,
        order: 4,
      },
      {
        label: "Let Qian have it, then buy a third through his son",
        path: "villain",
        outcome: "Master Qian keeps his charter and his pride. Third Young Master Qian, short of an allowance his father will not give, quietly sells you a third of the ninth gallery, and the gangs learn whose name to curse, which is not yours.",
        influence: 6,
        stones: 1500,
        order: -3,
      },
      {
        label: "Claim the gallery for Cloudpeak: no map, no owner, no argument",
        path: "demon",
        outcome: "Cloudpeak’s banner goes up at the ninth gallery by nightfall. Qian’s men coil their ropes and leave; Pan’s gangs dig for Cloudpeak at Cloudpeak’s wage, and sing nothing while they do it.",
        stones: 2500,
        dread: 5,
        order: -6,
      },
    ],
    reactions: {
      chancellor: ["“The carts will be counted, and so will the tribute.”", "“As you rule. A fortune left to quarrel over is an expensive thing.”"],
      justice: ["“The law held. It does not always, under that much glitter.”", "“Eight galleries on the charter, and now the law has learned to count to nine.”"],
      spymaster: ["“The son signed before he finished reading. They always do.”", "“We might have owned a piece of the Qian house cheaply. Ah, well.”"],
    },
  },

  // ── Chapter VI · 5 · The Frostveil Steppe: deserters (The Frost Crown) ──
  {
    id: "aud_b_deserters",
    title: "Deserters in the Snow",
    region: 5,
    minChapter: 6,
    needs: { recruited: ["yanfeiyan"] },
    petitioner: { name: "Sergeant Bao Shi of the Frostveil wedding guard", figure: "soldier" },
    text: "Sergeant Bao Shi has frost-black fingertips and a wedding-guard sash he has turned inside out. Forty of the guard walked off the southern pass after a winter unpaid, every coin in Frostveil spent on silk and sentries for a wedding, and they now shelter in Grandmother Ulan’s yak camp, eating her herd. “Marshal Yan says you feed soldiers before you speak to them,” he says. “Frostveil hangs deserters. We came to see which of you was right about us.”",
    offices: ["justice", "envoy", "physician"],
    voices: {
      justice: { line: "“Desertion is desertion, whoever forgot to pay. Shelter forty this winter and we shelter four hundred the next. Send them back as they came.”", leans: 3 },
      envoy: { line: "“Frostveil’s court will read whatever we do as a message. Send them home with our word around their necks, and the message is that Cloudpeak keeps the peace.”", leans: 1 },
      physician: { line: "“Those fingers will be gone in a week without care, and Grandmother Ulan’s herd in two. Whatever you rule, rule it warm.”", leans: 0 },
    },
    overrides: {
      baizhan: { line: "*He looks at the sergeant’s fingers a long time.* “My brother starved at the Iron Gate, Sovereign. Paid in promises.” *A pause.* “Pay them. Feed them. Send them back proud.”", leans: 2 },
      guwen: { line: "*He has unwrapped the sergeant’s hand without asking.* “Frostbite to the second joint, Sovereign. I can save the fingers if he stays a month. I cannot save them on the road north in chains.”", leans: 0 },
      hanfeng: { line: "*He uncorks the gourd and hands it to the sergeant first.* “Commander, I got thrown off a post once, twenty years back. Nobody fed me either. Took me ten years to stop hating the whole guard.” *He takes the gourd back.* “Keep them.”", leans: 0 },
    },
    empress: {
      pure: "“They left because they were hungry, not because they were cowards. Feed them first. Judge them after, if anyone still wants to.”",
      grey: "“Forty trained guards who already know the southern pass. Whatever we do, make sure they owe it to us.”",
      wicked: "“A wedding guard that runs before the wedding. Send them back in chains; Frostveil will thank us, and the next forty will think twice.”",
      brides: {
        qingxue: "*Quietly.* “Azure Peak once sealed a well over a child to keep its records tidy. I will not have Cloudpeak hang hungry men for the same reason.”",
        sutang: "*She is counting yaks on her fingers.* “Forty men, one herd, two weeks. Whatever you decide, Sect Master, decide it before Grandmother Ulan runs out of patience. She has a very big ladle.”",
      },
    },
    rulings: [
      {
        label: "Take them in; pay Grandmother Ulan for every yak, and set them to guard the steppe roads",
        path: "right",
        outcome: "Forty former guardsmen patrol the steppe roads in Cloudpeak grey, keep all their fingers, and pay Grandmother Ulan back one yak at a time. Frostveil’s court calls it poaching; the herders call it the first quiet winter in years.",
        renown: 5,
        order: 4,
        trust: { envoy: -1 },
      },
      {
        label: "Send them home under Cloudpeak’s word that no rope waits for them",
        outcome: "Frostveil’s court takes the forty back with Cloudpeak’s word around their necks, and finds it can pay their wages after all, now that someone is watching. Grandmother Ulan sends you the bill for the yaks anyway.",
        influence: 3,
        order: 3,
      },
      {
        label: "Pay their arrears from Cloudpeak’s purse and send them back to the pass, as yours",
        path: "villain",
        outcome: "Forty guardsmen return to their posts with a winter’s pay in their purses and your name on their tongues. Frostveil is grateful for the sudden loyalty of its southern pass, and does not ask whose it is.",
        influence: 7,
        order: 2,
        setFlag: "aud_b_deserters_bought",
      },
      {
        label: "Return them in chains, and send Frostveil the bill for the yaks",
        path: "demon",
        outcome: "The forty go north in chains, and Frostveil pays handsomely for the courtesy and the yaks. Grandmother Ulan counts her silver in silence, and the steppe camps stop leaving their doors unbarred for strangers in sashes.",
        dread: 5,
        stones: 1000,
        order: -5,
      },
    ],
    reactions: {
      justice: ["“Well judged. The southern pass will remember it.”", "“As you rule. Next winter will tell us who was right.”"],
      envoy: ["“Frostveil will read it as friendship. So will the sentries.”", "“Frostveil’s court will have something to say about this. I will be the one who hears it.”"],
      physician: ["“Ten fingers each, all forty. I counted.”", "“The road north is long and cold. I did what I could before they left.”"],
    },
  },

  // ── Chapter VII · 5 · The Frostveil Steppe: a duel of honour (after the duel on the frozen lake) ──
  {
    id: "aud_b_wager",
    title: "The Unfinished Duel",
    region: 5,
    minChapter: 7,
    petitioner: { name: "Wei Jinbao, who kept the book on the frozen lake", figure: "merchant" },
    text: "Wei Jinbao kept the book on the destined duel, and half the lords of Frostveil bet their estates on the hero. Since the ice cracked they refuse to pay, calling the duel unfinished, and Lord Tuoba Heng has challenged Wei to a duel of honour, Frostveil’s old way of settling a disputed debt. Wei has never held a sword. “You were in that duel, Sovereign,” he says, sweating in the cold. “Only you can say whether it ended. Or, if it pleases you, stand for me.”",
    offices: ["envoy", "justice", "chancellor"],
    voices: {
      envoy: { line: "“Frostveil’s lords will remember who shamed them longer than who beat them. Return the stakes, and they owe us their pride.”", leans: 0 },
      justice: { line: "“A wager is a contract. Cracked ice does not void it. If they wanted a cleaner duel, they should have bet on the ice.”", leans: 1 },
      chancellor: { line: "“Nine estates, all written in one frightened bookmaker’s ledger. I do not see a dispute. I see a sale.”", leans: 3 },
    },
    overrides: {
      luchen: { line: "*He has gone red to the ears.* “Big Brother {surname}, a duel of honour against a man who can’t lift a sword isn’t honour! If somebody has to stand on that ice, let it be one of us.”", leans: 2 },
      duguxue: { line: "*She tests her edge on a thumbnail.* “A lord who bets his house, loses, and wants blood instead. I like him already. Send me.” *A pause.* “I will not kill him much.”", leans: 2 },
      xiewuyou: { line: "*He fans himself, though the hall is cold.* “My lord, I confess I placed a small wager on that duel myself. On you, through Wei, as it happens.” *Mildly.* “I would be honoured to buy out my fellow creditors.”", leans: 3 },
    },
    empress: {
      pure: "“No one should lose a house or a life over a duel Heaven staged. Give back the stakes, and let the lake be only a lake.”",
      grey: "“Let the debts stand. Lords who gamble their estates on Heaven’s favourite should learn what Heaven’s favour is worth.”",
      wicked: "“A lord who wants to duel a bookkeeper should meet someone who is not one. I will watch from the shore.”",
      brides: {
        waner: "*She laughs behind her sleeve.* “You were the long odds, my saint. I bet on you too. Not with Wei. With Su Qingxue.” *Sweetly.* “She still owes me.”",
      },
    },
    rulings: [
      {
        label: "Rule it no contest: every stake returned, every estate kept",
        path: "right",
        outcome: "You rule that a duel Heaven staged on rotten ice was no duel at all. Every stake goes home, Lord Tuoba keeps his estate and his sword sheathed, and Wei Jinbao loses a fortune he never quite had, which he takes better than expected.",
        renown: 5,
        order: 4,
      },
      {
        label: "Rule it finished; the debts stand, payable over ten years",
        outcome: "The book stands, the lords pay in instalments, and Wei Jinbao sends Cloudpeak a tithe of every one, each with a thank-you note in a very shaky hand.",
        stones: 1200,
        influence: 2,
        order: -3,
      },
      {
        label: "Stand for him: Cloudpeak’s blade meets Lord Tuoba on the ice",
        path: "demon",
        outcome: "Lord Tuoba Heng walks onto the frozen lake in his grandfather’s armour and walks off it without his sword, which is now at the bottom. Every outstanding debt in Frostveil is settled within the week, several of them early.",
        dread: 6,
        renown: 2,
        order: 3,
        setFlag: "aud_b_wager_duel",
      },
      {
        label: "Buy the whole book from Wei, and hold the lords’ debts yourself",
        path: "villain",
        outcome: "Wei Jinbao sells you the book for a tenth of its worth and the right to sleep at night. Nine Frostveil lords now owe Cloudpeak their estates, and none of them can quite remember agreeing to it.",
        influence: 8,
        order: -2,
      },
    ],
    reactions: {
      envoy: ["“Frostveil will remember this ruling longer than the duel. Good.”", "“Someone in Frostveil will be bitter about this for a generation.”"],
      justice: ["“Settled. On ice or off it, a thing should be settled.”", "“As you rule. The ice will want a real answer one day.”"],
      chancellor: ["“Nine estates in one ledger, and the ledger in our vault.”", "“All that paper, and we left it in a frightened man’s hands.”"],
    },
  },

  // ── Chapter VII · 6 · The Ashen Blade Wastes: a famine (Ash and Iron) ──
  {
    id: "aud_b_millet",
    title: "Millet Left Standing",
    region: 6,
    minChapter: 7,
    petitioner: { name: "Widow Kang of the Wastes’ edge villages", figure: "widow" },
    text: "Widow Kang brings a sheaf of millet so ripe it has begun to rot on the stalk. The war-god’s recruiters went through the villages on the edge of the Ashen Blade Wastes in spring and took every son who could hold a spear; there is no one left to bring the harvest in, and the first frost is ten days off. “Quartermaster Su says the legions have grain to spare, but not for widows,” she says. “They call you the villain of the age. I came to see whether villains can reap.”",
    offices: ["chancellor", "physician", "justice"],
    voices: {
      chancellor: { line: "“Grain stored is tribute later. Bring the harvest in, and let a share of it sit in a granary with our seal on the door.”", leans: 2 },
      physician: { line: "“Ten days to frost, then a hungry winter, then fever in the spring. Every day lost now is a grave at the thaw.”", leans: 0 },
      justice: { line: "“The recruiters took the sons. Let the recruiters bring in the millet. Justice is often only a question of who carries the sickle.”", leans: 3 },
    },
    overrides: {
      xiewuyou: { line: "*He folds the fan.* “My lord, half the banners on the Wastes are farm boys with borrowed spears. Empty granaries are how wars recruit.” *Lightly.* “Bread is cheaper than persuasion. Feed the villages for nothing.”", leans: 0 },
      guwen: { line: "*He crumbles a millet head between his fingers.* “Smut on the lower stalks already, Sovereign. Bring this in and half of it is food, half a winter of bellyaches. Clean grain is safer, and faster.”", leans: 1 },
      hanfeng: { line: "*He takes the sheaf from the widow very gently.* “Recruiters came through my village too, Commander, when I was fifteen. Nobody ever made them pay for it.” *He hands it to you.* “I’d like to see it once.”", leans: 3 },
    },
    empress: {
      pure: "“There is no clever answer to hunger. Send hands, send bread, and send them today.”",
      grey: "“A widow who walked all this way will tell every village how she was answered. Answer well, and the whole Wastes will hear it.”",
      wicked: "“The recruiters took the sons and left the millet. Let them learn which is heavier.”",
      brides: {
        linyue: "*She takes the widow’s hands in hers.* “My brother and I went hungry the winter before the Fairy found us. Nobody came.” *To you, softly.* “Somebody should come, Sect Master.”",
      },
    },
    rulings: [
      {
        label: "Send Cloudpeak’s disciples to bring in the harvest, and ask nothing for it",
        path: "right",
        outcome: "Three hundred Cloudpeak disciples spend ten days learning that a sickle is harder than a sword. The millet comes in a day before the frost, and the villages scratch a crude Sovereign into the threshing floor, holding a very large sickle.",
        renown: 6,
        order: 5,
      },
      {
        label: "Buy the legions’ spare grain for the winter, and let the millet go",
        outcome: "Quartermaster Su sells you the legions’ spare grain at a price he calls charitable and you call creative. The villages eat through the winter; the millet feeds the crows.",
        influence: 2,
        order: 4,
      },
      {
        label: "Bring it in with hired hands, and keep a third in a Cloudpeak granary",
        path: "villain",
        outcome: "Hired gangs bring in the millet, and a third of it goes into a new granary with Cloudpeak’s seal on the door. The villages are grateful, mostly, and the granary keeper is soon very well informed about everyone’s debts.",
        influence: 5,
        stones: 1200,
        order: 2,
        setFlag: "aud_b_millet_granary",
      },
      {
        label: "Round up the recruiters and make them reap it, under guard",
        path: "demon",
        outcome: "The war-god’s recruiters, collected from three taverns, bring in every stalk under the eyes of Cloudpeak’s guards. They are poor reapers and worse company, and the villages enjoy watching them enormously.",
        dread: 6,
        order: 3,
      },
    ],
    reactions: {
      chancellor: ["“The millet comes in, and the Wastes remember who sent for it. Well ruled.”", "“As you rule. I will find out what it costs us.”"],
      physician: ["“The villages will see the spring. That is all I asked.”", "“I will send what medicine I can before the thaw.”"],
      justice: ["“The sickle in the right hands, at last.”", "“As you rule. The recruiters will be back next spring, and they will remember they were never made to answer.”"],
    },
  },

  // ── Chapter VIII · 6 · The Ashen Blade Wastes: War-Queen Feng Ling's envoy, a hostage ──
  {
    id: "aud_b_surety",
    title: "The War-Queen’s Surety",
    region: 6,
    minChapter: 8,
    petitioner: { name: "Captain Shi Kuo, envoy of War-Queen Feng Ling", figure: "bandit" },
    text: "Captain Shi Kuo of the Seventh Banner delivers the War-Queen’s greetings with his helmet under his arm and his sword left, under protest, at the door. By custom Feng Ling keeps a son of each banner-lord at her camp as surety for the banner’s loyalty, and the Ninth Banner’s boy, Gongsun Yao, fourteen, slipped away a month ago; he is hiding with Old Shen the gravedigger, on Cloudpeak’s side of the line. “Her Majesty asks for him back,” says the captain. “Or, since you have him, that Cloudpeak keep all twelve, and stand surety for the whole peace.”",
    offices: ["justice", "envoy", "spymaster"],
    voices: {
      justice: { line: "“A surety who runs breaks a bargain his father made. Return him; the custom is the War-Queen’s, and it is not ours to unmake in an afternoon.”", leans: 1 },
      envoy: { line: "“The War-Queen offers us the keys to twelve banners and calls it a favour. Take them. Few sovereigns hand over their own leash.”", leans: 2 },
      spymaster: { line: "“A boy of fourteen does not cross the Wastes alone in winter. Someone carried him. I would know who before we give him to anyone.”", leans: 3 },
    },
    overrides: {
      yanluo: { line: "*He is counting under his breath, and stops.* “Sect Master, I kept the Abyss ledger two hundred years. Every hostage who ran had been written down the week before, in someone else’s hand.” *He resumes counting.* “Return him in irons. Then find the hand.”", leans: 1 },
      baizhan: { line: "*He says it to the floor.* “Boy’s fourteen. Somebody signed him away before he could read the paper.” *A long breath.* “Send him home, Sovereign.”", leans: 0 },
      qingcheng: { line: "*She sets a single silver coin on the arm of her chair.* “Found in the gravedigger’s hut, Sect Master. Upper Realm mint. The Cardinal pays in these.” *Pleasantly.* “The boy did not run. He was bought.”", leans: 3 },
    },
    empress: {
      pure: "“He is fourteen. Whatever bargain his father made, the boy never signed it. Send him home.”",
      grey: "“Twelve banners held by twelve boys. Whoever keeps the boys keeps the peace. I would rather it were us.”",
      wicked: "“The War-Queen keeps her leashes short. Send the boy back in irons, and she will see that ours are shorter.”",
      brides: {
        chilian: "*She winds a lock of red hair around one finger.* “Feng Ling sends a mercenary to ask nicely. How unlike her.” *To you.* “She is testing whether you bite. Bite a little.”",
        sutang: "*Quietly, from behind the tea tray.* “Old Shen has been hiding that boy in an open grave so the patrols won’t look, Sect Master. He takes him soup every night. Please don’t let it have been for nothing.”",
      },
    },
    rulings: [
      {
        label: "Send the boy home to his father, and ask the War-Queen to end the custom",
        path: "right",
        outcome: "Gongsun Yao goes home to the Ninth Banner under a Cloudpeak escort, carrying your letter asking the War-Queen to end an old custom. She does not answer the letter, but the next surety to run is not chased.",
        renown: 5,
        influence: -2,
        order: -4,
      },
      {
        label: "Return him in irons, and bill the Ninth Banner for his keep",
        path: "demon",
        outcome: "Gongsun Yao goes back to the War-Queen’s camp in irons, and the Ninth Banner pays Cloudpeak fifteen hundred stones for his board on the way. No banner-lord’s son runs again; most of them stop speaking above a whisper.",
        dread: 6,
        stones: 1500,
        order: 4,
      },
      {
        label: "Accept: Cloudpeak keeps all twelve sureties, as honoured students",
        path: "villain",
        outcome: "Twelve banner-lords’ sons arrive at Cloudpeak with trunks, tutors and homesickness. They are taught well, fed better and sent home for every festival, and twelve banners now find it very hard to march anywhere Cloudpeak would dislike.",
        influence: 8,
        renown: -2,
        order: 6,
        setFlag: "aud_b_surety_twelve",
      },
      {
        label: "Send the War-Queen proof of who paid to carry the boy off",
        outcome: "The boy never ran: his father’s men carried him off, paid in Tribunal silver to pry the Ninth Banner away from the War-Queen. You send her the coins. Feng Ling settles the Ninth Banner herself, and writes to thank you in a hand that cuts the paper.",
        influence: 5,
        order: 8,
        setFlag: "aud_b_surety_cardinal",
        req: { office: "spymaster" },
      },
    ],
    reactions: {
      justice: ["“Settled, and the Wastes know by whose word.”", "“As you rule. I will write it down, and I will watch the Ninth Banner.”"],
      envoy: ["“The War-Queen will read the answer as it was meant. Good.”", "“As you rule. Captain Shi will carry it home with a long face.”"],
      spymaster: ["“The silver traced, the boy safe, and a Tribunal hand on the table. Lovely.”", "“The boy is answered for. Whoever bought him is not. Yet.”"],
    },
  },
];
