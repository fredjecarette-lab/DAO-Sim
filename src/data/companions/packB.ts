// Companion story packs B: the Jade Metropolis (Ch4), Bamboo Sanctuary (Ch5) and Frostveil (Ch6) casts.
// See docs/STORY_BIBLE.md and src/types/companionStory.ts. Every pack overrides the roster's generic
// text, bond quest and milestone scenes for one companion.
import type { CompanionStoryPack } from "../../types/companionStory";
import type { CompanionBondQuestDef, CompanionBondStepDef, CompanionFormalRank, MilestoneSceneDef } from "../../types/game";

// ---------------------------------------------------------------------------------------------
// Helpers: milestone thresholds mirror genericMilestones (guidedDialogue.ts) so pacing is unchanged.
// Stage 5 asks for quest stage 4 because every pack's bond quest has four steps.
// ---------------------------------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5;
const GATE: Record<Stage, { aff: number; trust: number; quest: number; hearts: string; roman: string }> = {
  1: { aff: 28, trust: 24, quest: 1, hearts: "3♥", roman: "I" },
  2: { aff: 48, trust: 38, quest: 2, hearts: "5♥", roman: "II" },
  3: { aff: 68, trust: 52, quest: 3, hearts: "7♥", roman: "III" },
  4: { aff: 78, trust: 62, quest: 4, hearts: "8♥", roman: "IV" },
  5: { aff: 92, trust: 78, quest: 4, hearts: "9♥+", roman: "IV" },
};

function scene(
  companionId: string,
  male: boolean,
  stageNum: Stage,
  kind: MilestoneSceneDef["kind"],
  title: string,
  sceneText: string,
  innerThought: string,
  deltas: MilestoneSceneDef["deltas"],
  extra: { elevationRank?: CompanionFormalRank; reqAwe?: number; isFadeToBlack?: boolean } = {}
): MilestoneSceneDef {
  const g = GATE[stageNum];
  const stat = male ? "Brotherhood" : "Affection";
  const awe = extra.reqAwe ? ` · Awe ${extra.reqAwe}` : "";
  return {
    id: `${companionId}_m${stageNum}`,
    stageNum,
    title,
    subtitle: `${g.hearts} · ${stat} ${g.aff} · Trust ${g.trust}${awe} · Tale ${g.roman}`,
    kind,
    reqAffection: g.aff,
    reqTrust: g.trust,
    reqQuestStage: g.quest,
    sceneText,
    innerThought,
    deltas,
    ...extra,
  };
}

function bondQuest(
  companionId: string,
  title: string,
  subtitle: string,
  steps: Omit<CompanionBondStepDef, "id">[]
): CompanionBondQuestDef {
  return {
    companionId,
    title,
    subtitle,
    steps: steps.map((s, i) => ({ id: `${companionId}_b${i + 1}`, ...s })),
  };
}

const FADE = "\n\n(Fade to Black)";

// =============================================================================================
// CHAPTER 4 — THE GOLDEN LEDGER (Jade Merchant Metropolis)
// =============================================================================================

const zhaolinyu: CompanionStoryPack = {
  id: "zhaolinyu",
  age: 29,
  ageText: "29",
  maturity: "prime",
  nature: "grey",
  chapter: 4,
  bio: "Heiress of the Golden Vault auction house, who prices everything in the Metropolis except, so far, herself. The Script wrote her as Fang Yi's patroness. She has read the bill and refuses to pay it.",
  backstory:
    "Zhao Linyu inherited the Golden Vault at nineteen, the week her father hanged himself under a mountain of debts no ledger could explain: every treasure that left his vault cheaply turned out, in some lucky young man's hands, to be priceless. She rebuilt the house in three merciless seasons and began keeping a private book she calls the Ledger of Impossible Luck: every windfall in the Metropolis that should not have happened, and who paid for it. In the Heavenly Script she is Fang Yi's patroness: the heiress whose appraisers he humiliates, who falls for the 'trash young master' and pours her fortune into his rise until the Golden Vault is an empty shell. Fate Sight shows the red thread already knotted around her abacus. When the Sovereign reads her own ledger back to her (columns she never showed anyone), she realises the pattern has a name, and that for the first time someone is offering her the other side of the trade.",
  personalityTags: ["Gilded Negotiator", "Ledger-Keeper", "Proud Heiress"],
  favoriteThings: ["Unopened auction lots", "Gold-thread embroidery", "A contract signed in her favour"],
  petPeeves: ["Unpaid tabs", "Luck mistaken for talent", "Appraisers who guess"],
  spicyQuirk:
    "Taps a golden abacus bead slowly along your jaw while she negotiates the 'interest rate' on her affections, and has a habit of collecting payment in kisses, on the spot, wherever she pleases, itemised aloud.",
  likes: ["baizhan", "qingcheng", "liuqing"],
  dislikes: ["fengzhi", "duguxue"],
  relations: [
    { id: "baizhan", kind: "sworn", note: "Swore to her dying father he'd keep her alive. She pays his wages; he'd do it for free." },
    { id: "fengzhi", kind: "rival", note: "Two queens of one city: the princess taxes, the heiress pays, slowly, and in protest." },
    { id: "liuqing", kind: "friend", note: "Buys Liu Qing's rumours by the bushel and has never once caught her lying." },
    { id: "qingcheng", kind: "friend", note: "The only client who haggles better than she does." },
  ],
  voice:
    "Brisk, gilded, amused. Speaks in prices, interest and terms; turns feelings into line items to keep them at arm's length. Tics: ‘Noted.’ / 'Let's call it…' / clicks an abacus bead before answering. When sincere she stops counting and her sentences get short.",
  arrivalScene:
    "A golden palanquin sets down at the Mountain Gate with four spearmen and one ledger. Zhao Linyu steps out holding an invoice. “Itemised,” she says. “One afternoon at my Golden Vault, during which lot forty-one stopped being anyone's bargain. One pot of tea in my own pavilion, during which you showed me the page where I pour my fortune at Fang Yi's feet. And my good mood, which has not come back.” She hands it over. “I'm here to learn what you intend to cost me next, and whether you're worth it.”",
  recruitSteps: [
    {
      title: "1. The Unpaid Invoice",
      desc: "Zhao Linyu waits beneath the gate lanterns with a bill for damages, and a book she has never shown anyone.",
      dialogueLine:
        "Taking the invoice with a courteous smile: “I'll pay it. And then I'll tell you why your father died poor: it's written on page forty of the ledger in your sleeve.”",
      replyLine:
        "*Her abacus goes silent, one bead still raised.* “No one has seen that book. Not Bai Zhan. Not the princess's spies.” *She sets it on the table between you, very carefully.* “Name your price for the rest of the sentence.”",
      innerThought: "He read my columns like a man reading his own handwriting. Either he's a monster or a buyer. Possibly both. Good.",
    },
    {
      title: "2. Seed Capital",
      desc: "Stake the Golden Vault's Cloudpeak branch so Zhao Linyu brings her ledger, her caravans and her appetite under your banner.",
      reqStones: 110,
      dialogueLine:
        "‘A branch house beside the Grand Mountain Gate, a seat in my treasury, and every lucky windfall in the Metropolis reported to you before anyone else. Terms?’",
      replyLine:
        "*She signs with a flourish and blows the ink dry.* “Ten percent of everything you take from the Script's darlings, and first refusal on anything priceless. Let's call it… a long engagement.”",
      innerThought: "I've never signed a contract I didn't fully understand. I'll make an exception. Once.",
    },
  ],
  bondQuest: bondQuest("zhaolinyu", "The Ledger of Impossible Luck", "An auction rigged in reverse, and a debt Heaven never paid", [
    {
      title: "I. Lot Thirty-Seven",
      chapterTheme: "arrival",
      storyPrompt:
        "Fate Sight shows a scene the Script is still drafting for Fang Yi, however his own chapter stands: at the Moon-Pearl Auction a heavenly eye, his own or one Heaven lends him for the night, will spot a cracked inkstone, Lot 37, hiding an ancient seal, buy it for pocket change and make Linyu's appraisers weep. Linyu wants to swap the seal for a flawless decoy first. Bring her spirit crystal and stones for the forgery.",
      reqAffection: 30,
      reqStones: 90,
      reqResources: { spirit_crystal: 4 },
      completionReply:
        "*She holds the decoy up to the lamp; it glows with exactly the right amount of hidden promise.* “Beautiful. It's worthless, and it will look priceless to anyone Heaven loves.” *She tucks the real seal into her sleeve.* “I've never enjoyed cheating more.”",
      innerThought: "For ten years I've been the mark. Tonight I get to watch someone else play the part.",
      rewardInsight: 1,
      rewardStones: 140,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
    },
    {
      title: "II. The Heavenly Eye Bids",
      chapterTheme: "duty",
      storyPrompt:
        "Auction night. Heaven re-inks Fang Yi for one more scene: whatever you did with his luck, gold fills his eyes again for an evening, and he bids everything he has on Lot 37 while the hall laughs at the 'trash young master', exactly as the Script wrote. Then he cracks the inkstone open in front of everyone, and finds nothing but a slip of paper in Linyu's handwriting: ‘Paid in full.’ Fund the night's bidding wars so the hall stays full of witnesses.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 140,
      reqResources: { river_pearl: 6 },
      completionReply:
        "*She waits until the hall's laughter turns on Fang Yi, then rises and bows to him with perfect courtesy.* “The Golden Vault thanks the young master for his generosity. Sales are final.” *Back in her box she presses her face into your sleeve and shakes with silent laughter.*",
      innerThought: "He came for a miracle and found a receipt. I'm going to frame that slip of paper.",
      rewardInsight: 1,
      rewardStones: 190,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
    },
    {
      title: "III. A Run on the Vault",
      chapterTheme: "crisis",
      storyPrompt:
        "Heaven answers with a Correction. Overnight, every creditor in the Metropolis calls in the Golden Vault's debts at once, Princess Feng Zhi's magistrates freeze her strongrooms, and the Script hands Fang Yi an 'anonymous benefactor' to buy her house for a song. Bai Zhan is escorting the last convoy through Tiger-Throat Pass. Stand behind the Vault's notes with stones and steel.",
      reqAffection: 60,
      reqTrust: 48,
      reqStones: 180,
      reqPower: 560,
      completionReply:
        "*When the convoy rolls in with its silver intact and the creditors find your seal beneath hers on every note, the run simply… stops.* “My father faced this alone,” *she says, very quietly.* “I always wondered what it would have taken. Apparently it takes one man who knew it was coming.”",
      innerThought: "He knew the day, the hour and the creditor. I should be afraid of a man like that. I'm not. I'm grateful, and that frightens me more.",
      rewardInsight: 2,
      rewardStones: 230,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Paid in Full",
      chapterTheme: "covenant",
      storyPrompt:
        "Linyu brings the Ledger of Impossible Luck to the Crimson-Jade Inner Pavilion. Fang Yi is ruined but alive, a man the Script keeps trying to write and keeps getting wrong. She wants to close her father's page and open a new account: the Golden Vault as Cloudpeak's treasury. Bring river pearls for the seal-wax and stones for the charter.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 260,
      reqResources: { river_pearl: 8 },
      completionReply:
        "*She strikes a single line through her father's name and writes beneath it, in red: ‘Debt collected.’* “The rest of the book is yours, Sovereign. Every lucky boy in the Nine Provinces, and the price he owes.” *A pause, a click of the abacus.* “I'll want a commission.”",
      innerThought: "Father, I found the one who reads the Script, and I made him my business partner. You'd have fainted.",
      rewardInsight: 2,
      rewardStones: 300,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_zhaolinyu_complete",
    },
  ]),
  milestones: [
    scene("zhaolinyu", false, 1, "fun", "Milestone I: Appraisal by Lamplight",
      "*Linyu circles you in her counting room with a jeweller's loupe, murmuring figures.* “Bones: excellent. Manners: suspiciously excellent. Hidden flaws: at least one, possibly catastrophic.” *She writes a number, crosses it out, writes a larger one.* “I can't price you, Sovereign. It's infuriating.” *When you ask what she'd charge for an evening of her company, she leans across the desk until her pearls brush your sleeve.* “For you? An evening is expensive. A night is ruinous. A morning-after…” *the loupe rolls off the desk* “…is not currently on the market. Ask me again when you can afford it.”",
      "The first lot in ten years I can't appraise. I keep walking past it. I keep wanting to touch it.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("zhaolinyu", false, 2, "kiss", "Milestone II: Interest Accrued",
      "*On the Golden Vault's roof after the Moon-Pearl Auction, the Metropolis lanterns spread below like spilled coins. She tallies your debts aloud (one forged seal, one humiliated rival, one very good night) and frowns at the total.* “I can't settle this in silver.” *She backs you against the balustrade, one finger hooked in your collar, and kisses you, slow, deliberate, thorough, like a woman auditing every inch of a contract, until your hands find her waist and she makes a small, very unprofessional sound. Then she pulls back an inch and flicks one bead across the abacus at her hip.* “That's the first instalment.” *Her lips brush yours as she speaks.* “The interest compounds nightly. Don't you dare be in a hurry to clear the balance.”",
      "I've never kept a debt open on purpose before. I intend to let this one compound.",
      { affection: 3, trust: 2, jealousy: -2 }),
    scene("zhaolinyu", false, 3, "fun", "Milestone III: Assets Not for Sale",
      "*Late at night she opens the ledger to its last page, which has a column she has never used, headed in her father's hand: ‘Assets I will not sell.’ It has been empty for ten years.* “He listed my mother there. Then me. Then he sold the house out from under both of us because a lucky boy smiled at him.” *She dips her brush and, without looking at you, writes the Sovereign's name beneath her own. Then she closes the book before you can say anything.*",
      "If I don't look at him while I write it, it doesn't count as a confession. Those are the rules. I made them up just now.",
      { affection: 3, trust: 3, jealousy: -2 }),
    scene("zhaolinyu", false, 4, "intimate", "Milestone IV: A Private Viewing",
      "*An invitation arrives sealed in gold: ‘A private auction. One lot. One buyer.’ The vault is empty but for lamplight, one cushioned dais and Linyu in a gown of gold thread, holding the gavel.* “Lot One,” *she announces, and draws the first gold pin from her hair.* “Bidding opens with your hands. Let's see if they're as clever as your mouth.” *Another pin; the gown's collar slips from one shoulder.* “The final lot isn't for sale. It may, however, be inspected thoroughly, and borrowed overnight, if the buyer asks nicely.” *You ask very nicely, close against her ear. She drops the gavel without striking it, pulls you onto the dais by your sash, and blows out the lamps one by one between kisses.*" + FADE,
      "Morning. Gold thread everywhere, my ledger under the dais, and a man asleep with his hand on my hip. Best return I've ever made.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("zhaolinyu", false, 5, "elevation", "Milestone V: The Golden Seal of the Inner Pavilion",
      "*She arrives at the Crimson-Jade Inner Pavilion with the nine gold-edged pages she drafted, and before the whole court she does the thing she has never done in her life: she signs first.* *Then she turns to page nine, blank but for one thin gold rule, and holds out the brush.* “That one's yours to write.” *You write a single line. She reads it twice, and for once in her life Zhao Linyu signs a contract with her eyes too wet to check the figures.* “Imperial Concubine,” *she says, testing the words.* “It suits me. Expensive, exclusive, and impossible to buy back.”",
      "Ten years ago I swore no one would ever own the Golden Vault again. He doesn't. We merged.",
      { affection: 4, trust: 4, awe: 3, jealousy: -6 },
      { elevationRank: "Imperial Concubine" }),
  ],
  idleThoughts: [
    "Fang Yi bid on a rock again today. I sold it to him personally. I'm only human.",
    "Bai Zhan asked if I'm happy. I told him the quarter's figures. He said that wasn't the question.",
    "The Sovereign never haggles. It's unnerving. He simply knows what everything's worth.",
    "Note to self: stop smiling at the treasury reports. The clerks are frightened.",
    "Feng Zhi raised the harbour tariff. I've raised my prices for her spies. We're both very mature.",
    "Ten percent of a Son of Destiny's luck. I wonder how one invoices Heaven.",
    "Father's page is closed. I keep opening it anyway, just to see the red ink.",
    "He called me priceless in front of the whole treasury. I fined him for inflating the market.",
  ],
};

const liuqing: CompanionStoryPack = {
  id: "liuqing",
  age: 31,
  ageText: "31",
  maturity: "prime",
  nature: "grey",
  chapter: 4,
  bio: "The Jade Pavilion's most expensive conversation: a courtesan who bought her own freedom with other people's secrets and stayed because she likes holding the room. She sold the Sovereign's secrets on the first day. He let her.",
  backstory:
    "Sold at nine to Madam Rong of the Jade Pavilion to pay her father's gambling debts, Liu Qing was sent to work Rong's pleasure boat on the Crimson river, where she learned that drunk elders talk and that a girl who listens can own them. On that boat she taught a younger girl named Ming Yue the pipa and hid her from the worst customers. Four years ago she bought both their contracts with her savings and a sheaf of blackmail she has never confessed, and let Ming Yue believe they had paid their way out together. They quarrelled on the dock that same day and have not spoken since. Liu Qing went back to the Metropolis a free woman, and stayed at the Pavilion because she likes holding the room. Lately her trade has gone strange: every secret she gathers seems to flow, by some accident, to one ragged young master named Fang Yi; the Script uses her as a pipe through which the hero's lucky tip-offs run. On the Sovereign's first night in the Metropolis she sold his plans to Fang Yi before dawn, and then watched Fang Yi walk into every trap those plans contained. When she comes to Cloudpeak, it is to ask the only man who has ever out-listened her what she is worth to him when she isn't for sale.",
  personalityTags: ["Velvet Broker", "Lantern Strategist", "Freedom-Bought"],
  favoriteThings: ["Orchid perfume", "A secret told sober", "The hour after the last guest leaves"],
  petPeeves: ["Clumsy hands", "Men who think they've bought her", "Wine poured without asking"],
  spicyQuirk:
    "Slips warm folded notes into your sleeve at crowded banquets: half of them intelligence, half of them describing in elegant calligraphy exactly what she'd like to do to you afterwards, and never says which is which until you've read them aloud by mistake.",
  likes: ["mingyue", "qingcheng", "zhaolinyu"],
  dislikes: ["lengshuang"],
  relations: [
    { id: "mingyue", kind: "lover", note: "Called each other 'sister' for eighteen years, and never believed it. Not a word between them since a quarrel on a dock, four years ago." },
    { id: "qingcheng", kind: "friend", note: "Two spymistresses who trade ciphers like other women trade hairpins." },
    { id: "zhaolinyu", kind: "friend", note: "Her best customer, and the only one who pays on time." },
    { id: "lengshuang", kind: "rival", note: "The Snow Queen calls courtesans 'flatterers by trade'. Liu Qing has never flattered her once, on principle." },
  ],
  interRomance: {
    partnerId: "mingyue",
    status: "courting",
    note: "Eighteen years of 'sisterhood' and four of silence. When they finally stop pretending, Ming Yue's pipa will say the one word neither of them has dared yet.",
  },
  voice:
    "Languid, warm, layered with double meanings; answers questions with questions. Calls the Sovereign 'patron' with irony, later 'my dear'. Tics: ‘Shall we say…?’, a soft hum at the end of a line, lists three things when she means one.",
  arrivalScene:
    "A silk lantern sways up the mountain path long after midnight, carried by a woman in plum gauze. Liu Qing bows at the Mountain Gate as if the whole sect were her audience. ‘I sold your plans to Fang Yi on your first night in the Metropolis, patron. He followed every one of them off a cliff.’ Her smile is lazy, her eyes are not. 'You meant me to. I've come to find out why that makes me feel flattered instead of furious.'",
  recruitSteps: [
    {
      title: "1. The Lantern at Midnight",
      desc: "Liu Qing has come to confess a betrayal you arranged, and to find out what else you know.",
      dialogueLine:
        "Pouring her wine yourself: ‘You sold him the truth, so he believed it. I only made sure the truth led somewhere useful. You did beautifully.’",
      replyLine:
        "*She watches the cup fill, and does not reach to take the bottle from you, which visibly costs her.* “Twenty-two years of pouring for men who think they own the bottle…” *She drinks.* “Shall we say the Pavilion has lost its best ear, and you've found one?”",
      innerThought: "He played me like a pipa and thanked me for the song. I should hate that. Why is my pulse doing this?",
    },
    {
      title: "2. A Room of Her Own",
      desc: "Fund a lantern-house wing beside the Shadow Intelligence Hall so Liu Qing can run her network from Cloudpeak, as a partner, not a purchase.",
      reqStones: 100,
      dialogueLine:
        "‘Your own wing, your own informants, your own door that locks from the inside. No contract. You may leave whenever you like.’",
      replyLine:
        "*She turns the key over and over in her fingers.* “No contract.” *A slow, genuine laugh.* “Do you know how few men have ever said that to me? Two. And the other one was lying.” *She pockets the key.* “I'll stay. Because I can go.”",
      innerThought: "A door that locks from the inside. I'll leave it open for him. Just to see what he does.",
    },
  ],
  bondQuest: bondQuest("liuqing", "Whispers Sold Twice", "A broker of secrets learns to keep one", [
    {
      title: "I. A Rumour With a Price Tag",
      chapterTheme: "arrival",
      storyPrompt:
        "Liu Qing proposes a game: let her 'sell' Fang Yi one more Cloudpeak secret (a hidden spirit vein beneath the Qingyun Border Market) and see whether the Script still sends its old favourite running after every tip, whatever his luck now amounts to. Supply orchids for her perfume and stones to bribe the right drunk elder into 'letting it slip'.",
      reqAffection: 30,
      reqStones: 80,
      reqHerbs: { orchid: 1 },
      completionReply:
        "*Three days later Fang Yi digs up half the Border Market and finds a buried chamber pot with a note: ‘Compliments of the Jade Pavilion.’* “I wrote that one myself,” *Liu Qing purrs, hiding her smile behind her sleeve.* “Calligraphy is a courtesan's art.”",
      innerThought: "Heaven feeds him luck. I fed him a chamber pot. I've never been prouder of my work.",
      rewardInsight: 1,
      rewardStones: 130,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "scribing", amount: 60 },
    },
    {
      title: "II. The Lantern Network",
      chapterTheme: "duty",
      storyPrompt:
        "Liu Qing begins weaving a web of silk-lantern informants from Jade Metropolis Harbour to Cinnabar Pill Valley. Her first catch is chilling: Upper Tribunal envoys are buying news of the Sovereign too, exactly as Gu Qingcheng warned. She needs cipher ink and a purse.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 130,
      reqResources: { spirit_ink: 8 },
      completionReply:
        "*She spreads the first reports across your desk like a fan of playing cards.* “Cardinal Yin's men pay well and tip badly. They think they're buying from me.” *Her finger traces your jaw.* “They're selling to me, my dear. They just haven't noticed yet.”",
      innerThought: "For the first time my secrets go where I send them. It feels like breathing.",
      rewardInsight: 1,
      rewardStones: 180,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
    },
    {
      title: "III. The Pavilion Burns",
      chapterTheme: "crisis",
      storyPrompt:
        "The Correction comes for the pipe that stopped carrying Heaven's water. Men who once backed Fang Yi, whatever has since become of him, burn the Jade Pavilion, and Madam Rong produces a 'rediscovered' copy of Liu Qing's old contract, sealed by a magistrate who did not exist yesterday. Liu Qing goes back into the burning wing for the one thing in it she never sold: the cheap child's pipa she taught Ming Yue on, eighteen years ago. Go in after her.",
      reqAffection: 60,
      reqTrust: 48,
      reqStones: 170,
      reqPower: 540,
      completionReply:
        "*Soot-streaked, a child's pipa with three strings clutched to her chest, Liu Qing watches the forged contract curl in the flames.* “Eighteen years owned, and they still think a piece of paper is a leash.” *She holds the pipa on one side and your hand on the other, and doesn't let go of either until the lantern gutters.*",
      innerThought: "I ran into a fire for a toy she's forgotten. He ran in after me without asking why. I've no words for that, and words are my trade.",
      rewardInsight: 2,
      rewardStones: 220,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Her Own Name",
      chapterTheme: "covenant",
      storyPrompt:
        "For the first time in her life, Liu Qing wants to sign a document as someone's equal rather than their property: the charter of the Silk-Lantern Wing, under her own name. She has written to Ming Yue to ask her to play at the founding, and says she expects no answer. Bring river pearls for the lanterns and stones for the feast.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 240,
      reqResources: { river_pearl: 4 },
      completionReply:
        "*Her brush hovers over the charter.* “At nine they wrote ‘Liu girl, one, sound teeth.’ I never learned to write my own name until I could afford a tutor.” *She signs, each stroke slow, every one deliberate, then turns to you with shining eyes.* “There. Now it's a promise, not a price.”",
      innerThought: "Liu Qing. Mistress of the Silk-Lantern Wing. Mine. I could say it all night.",
      rewardInsight: 2,
      rewardStones: 290,
      affGain: 7,
      trustGain: 6,
      aweGain: 3,
      setFlag: "bond_liuqing_complete",
    },
  ]),
  milestones: [
    scene("liuqing", false, 1, "fun", "Milestone I: A Drink Poured Wrong",
      "*At the evening banquet she moves through the hall pouring for elders, collecting a secret with every cup. When she reaches you, you take the jug from her and pour for her instead. Liu Qing misses her own cup entirely; plum wine runs across the table and into a sect elder's lap.* “Look what you did,” *she whispers, delighted, as the elder sputters. She leans in until her lips almost graze your ear.* “Twenty-two years, and I've never once spilled. Be careful, patron: men pay a fortune to make my hands shake, and you did it for free.”",
      "He asked what I wanted to drink. No one has asked me that since I was nine.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("liuqing", false, 2, "kiss", "Milestone II: Paid in Secrets",
      "*In her lantern-lit room she settles into your lap as if she's always sat there and offers a trade: one kiss for one secret, the usual rate.* “Tell me something no one else knows.” *You tell her about the Heavenly Script: the true thing, plainly. Her smile fades into something far more dangerous: belief. Then she kisses you anyway, slow and deep and devastatingly skilled, her fingers sliding into your hair, until you're both breathing hard and her sash has somehow come loose.* “That one was free,” *she murmurs against your mouth.* “The next ones, my dear, are going to cost you your whole night.”",
      "I've sold ten thousand secrets. That one I'll take to my grave, and gladly.",
      { affection: 3, trust: 3, jealousy: -2 }),
    scene("liuqing", false, 3, "fun", "Milestone III: Counting Lanterns",
      "*On the Silk-Lantern Wing's balcony she lights one lantern for every year she spent owned. Nine. Ten. When she reaches the eighteenth, her hands shake and you take the taper and light it for her.* “Ming Yue used to say she played better when I was happy,” *she says quietly.* *She laughs, and it cracks in the middle.* “I had to look the word up.”",
      "Happy. I always thought it was something you bought for other people.",
      { affection: 3, trust: 3, jealousy: -3 }),
    scene("liuqing", false, 4, "intimate", "Milestone IV: No Guests Tonight",
      "*In the Jade Pavilion a dark lantern meant the courtesan was not receiving. Tonight Liu Qing hangs one at her door with her own hands, then turns to you in the doorway.* “For eighteen years that lantern meant someone else decided. This time I'm choosing.” *She draws you in by your sash and unties it with one practised tug, then slows, deliberately, letting her plum gauze slide from her shoulders one layer at a time while you watch.* “Everything I know, I learned to please men I despised,” *she breathes, guiding your hands to the last knot.* “Tonight I'm going to find out what it's like to use it on someone I want.” *Her laughter, low and wicked, is the last thing you hear before the silk screen slides shut.*" + FADE,
      "No performance. No price. Just me. And I was magnificent. He's going to be useless at council this morning. Good.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("liuqing", false, 5, "elevation", "Milestone V: Two Names, One Seal",
      "*From somewhere out of sight a pipa plays the opening bars at the ceremony: a melody no one has heard before, and its player will neither name it nor show herself. Liu Qing stands before you without paint or perfume, in plain grey silk.* “I'll not be anyone's concubine; I've worn enough titles that meant 'owned'. If you want me, Sovereign, it's as an equal or nothing.” *You give her the twin-lotus seal. She presses it beside your name, and then, laughing, turns toward the music as if she could see straight through the wall.*",
      "Dao Partner. A title I didn't have to buy, and can't be sold. I'll hold it until the stars go out.",
      { affection: 4, trust: 4, awe: 2, jealousy: -6 },
      { elevationRank: "Dao Partner" }),
  ],
  idleThoughts: [
    "Cardinal Yin's envoy asked about the Sovereign's health again. I asked about his. He hasn't slept since.",
    "On the boat Ming Yue used to hum my name in her sleep. I pretended not to hear. Four years on, I'm still pretending.",
    "The Sovereign never asks what I've overheard. He already knows. It's like trying to surprise the moon.",
    "Zhao Linyu paid for a rumour in advance. Sweet girl. I'll make it a good one.",
    "Three secrets bought tonight, one sold, two kept. The two are about him.",
    "Fang Yi still thinks the Pavilion fire was an accident. Heaven's darlings are so restful to deceive.",
    "I left my door unlocked again. He knocked anyway. I may have to marry the man.",
    "Eighteen lanterns. I've stopped counting past those. There's no need any more.",
  ],
};

const baizhan: CompanionStoryPack = {
  id: "baizhan",
  age: 33,
  ageText: "33",
  maturity: "prime",
  nature: "pure",
  chapter: 4,
  bio: "Zhao Linyu's caravan captain: a quiet frontier spearman who has guarded the same family across seven bandit passes and one bankruptcy. The Script wrote him a single scene: breaking his spear on Fang Yi's luck, and a quiet death a chapter later.",
  backstory:
    "Bai Zhan rode with the frontier cavalry until a winter campaign left him with a limp, a discharge and no home; old merchant Zhao took him in, and when Zhao died in disgrace Bai Zhan swore over his body to keep the man's daughter alive. His younger brother Bai Ke marched north with the Northern Iron Legion and starved with it at the Iron Gate; Bai Zhan has carried Bai Ke's last letter for ten years without being able to read more than its first line. In the Heavenly Script he is 'the arrogant heiress's dog', there to insult Fang Yi, have his gilded spear snap on the boy's lucky counterstrike, and die a chapter later guarding a convoy no one remembers. Fate Sight shows the Sovereign a black thread around him, marked for Correction, and the Sovereign decides, quietly, that it will not be cut.",
  personalityTags: ["Steadfast Escort", "Road-Wise", "Few Words"],
  favoriteThings: ["Open roads at dawn", "A spearhead with no new nicks", "Kept promises"],
  petPeeves: ["Highway extortion", "Bragging before a fight", "Wasted water"],
  spicyQuirk: "Polishes his gilded spearhead every evening and counts the nicks aloud; each one has a story, and he'll tell you exactly one per night.",
  likes: ["zhaolinyu", "hanfeng", "tieshan"],
  dislikes: ["yanluo"],
  relations: [
    { id: "zhaolinyu", kind: "sworn", note: "Swore over her father's body to keep her alive. Has never once let her pay for his drinks." },
    { id: "yanfeiyan", kind: "rival", note: "His brother starved under Yan Feiyan's banner. He has questions, and a spear." },
    { id: "hanfeng", kind: "friend", note: "Two old soldiers who share a wine gourd and a silence." },
    { id: "tieshan", kind: "friend", note: "Rode in a frontier escort beside him, twenty years ago. Recognised his shield instantly." },
  ],
  voice:
    "Terse, plain, warm underneath. Road and weather metaphors. Calls the Sovereign 'Captain' until the oath, then 'Brother'. Tics: 'Road's long.' / answers with a nod first and words second / never boasts.",
  arrivalScene:
    "Bai Zhan arrives on foot, leading Zhao Linyu's lame packhorse, his gilded spear wrapped in oilcloth. He studies the Mountain Gate's broken stones the way he studied you across the Golden Vault: like a soldier watching the sky before a storm. “She says you're the reason we're still in business. Says I should guard you too.” He shifts the oilcloth bundle from one shoulder to the other. “I'd rather know why first.”",
  recruitSteps: [
    {
      title: "1. A Spear Wrapped in Oilcloth",
      desc: "Bai Zhan has followed his employer to Cloudpeak, but he does not swear to men he has not seen fight.",
      reqPower: 420,
      dialogueLine:
        "'Unwrap the spear. One pass, no holding back. If I'm not worth guarding, you'll know before the dust settles.'",
      replyLine:
        "*One thrust, one parry, one silence. He looks at the place your blade stopped, a finger's breadth from his throat, exactly where the Script said Fang Yi's would.* “You fought that like you'd seen it before.” *He nods slowly.* “All right, Captain.”",
      innerThought: "Never seen anyone read a spear that fast. Felt like he was reading something else.",
    },
    {
      title: "2. Barracks by the Gate",
      desc: "Provide quarters, feed for the caravan horses and a stipend so Bai Zhan can serve Cloudpeak without abandoning his oath to Linyu.",
      reqStones: 105,
      dialogueLine:
        "'Your oath to her stands. Guard her roads; they're my roads now too. Your bunk's beside the Grand Mountain Gate.'",
      replyLine:
        "*He sets his spear against the wall of the bunkhouse like a man hanging up a hat for the first time in years.* “Road's long. Good to have somewhere to come back to.”",
      innerThought: "Old Zhao, I've found her a better house than the one you lost. Rest easy.",
    },
  ],
  bondQuest: bondQuest("baizhan", "The Last Convoy", "A spear the Script meant to break, and a letter he could never read", [
    {
      title: "I. Seven Passes",
      chapterTheme: "arrival",
      storyPrompt:
        "Bai Zhan takes his first Cloudpeak convoy over the seven passes to Jade Metropolis Harbour. He wants proper tack and saddle-hides for the horses: 'the road takes the animals first'.",
      reqAffection: 30,
      reqStones: 90,
      reqResources: { beast_hide: 6 },
      completionReply:
        "*The convoy returns three days early with every crate intact and two bandit chiefs tied to the last wagon.* “They asked whose banner it was.” *He shrugs.* “Told them. They surrendered. Never had that happen before.”",
      innerThought: "Cloudpeak's name is starting to travel faster than the caravans. Good. Means fewer graves.",
      rewardInsight: 1,
      rewardStones: 140,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "hunting", amount: 50 },
    },
    {
      title: "II. The Spear That Doesn't Break",
      chapterTheme: "duty",
      storyPrompt:
        "The Script is not finished with Fang Yi. Whatever is left of him, it lends him one more scene and a borrowed scrap of luck: in the Harbour market he picks a quarrel with Bai Zhan that he could not explain even to himself, and Fate Sight shows the gilded spear snapping on a 'lucky' counter. Before the fight, have the spear's haft reforged in cold iron at the Celestial Artifact Forge. Then let Fang Yi swing.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 130,
      reqResources: { cold_iron: 10 },
      reqForgedCount: 2,
      completionReply:
        "*Fang Yi's lucky strike lands exactly where the Script promised, and bounces off cold iron with a sound like a temple bell. The crowd goes silent. Bai Zhan simply sets the spear-butt down.* “Young master. Go home.” *Later, at the forge, he runs a thumb along the unmarked haft.* “You knew where he'd hit.”",
      innerThought: "Captain knew the exact spot. Don't know how. Don't need to. He fixed it before it broke.",
      rewardInsight: 1,
      rewardStones: 180,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "forging", amount: 60 },
    },
    {
      title: "III. Tiger-Throat Pass",
      chapterTheme: "crisis",
      storyPrompt:
        "The Correction comes for the man who refused to die on cue. At Tiger-Throat Pass the convoy is ambushed by bandits with impossible luck: arrows that curve, rockfalls that miss them and land on the wagons. It's the 'convoy no one remembers' from the Script. Ride out with shield talismans.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 580,
      reqScrolls: { shieldTalisman: 1 },
      completionReply:
        "*Afterwards he sits on a broken wagon wheel, bandaging his own arm, and looks up at you with the bandage half-tied.* “I was supposed to die there. Wasn't I.” *It isn't a question. He nods, slow.* “Then everything from here on's borrowed. I'll spend it well.”",
      innerThought: "Felt the rockfall come for me like it knew my name. Then he was there and it didn't.",
      rewardInsight: 2,
      rewardStones: 220,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. An Oath to a Living Man",
      chapterTheme: "covenant",
      storyPrompt:
        "Zhao Linyu releases Bai Zhan from her father's oath: 'you've paid it ten times over, you stubborn mule'. He asks the Sovereign for one thing before he swears anew: help him find out how his brother really died at the Iron Gate. Fund the search through the Shadow Intelligence Hall.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 240,
      reqResources: { spirit_ink: 6 },
      completionReply:
        "*He kneels on one knee before the Grand Mountain Gate and lays his spear across both palms.* “Not to a dead man. Not to a ledger. To you, and to every road your banner walks.” *When he rises, the reports from the north are already on their way.*",
      innerThought: "Ke, I'll find out what happened to you. And then I'll decide what to do with the man who signed the list.",
      rewardInsight: 2,
      rewardStones: 290,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_baizhan_complete",
    },
  ]),
  milestones: [
    scene("baizhan", true, 1, "fun", "Milestone I: Road Rations",
      "*He teaches you caravan stew over a campfire below the Gate: millet, dried meat, too much pepper and a stone in the pot 'for luck'.* “Don't eat the stone.” *When Zhao Linyu wanders down, wrinkles her nose and steals a bowl anyway, Bai Zhan laughs: one short bark that startles the horses. It's the first time anyone in the sect has heard it.*",
      "Captain ate two bowls. Didn't complain once. Rich men usually complain.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("baizhan", true, 2, "fun", "Milestone II: Spear Against Sovereign",
      "*Dawn in the Celestial Martial Arena. Bai Zhan fights the way he talks: no wasted motion, every thrust a full sentence. Forty exchanges in, he finds an opening, and you let him see that you let him.* “Hm.” *He grounds his spear, breathing hard, and almost smiles.* “Next time don't. I'd rather lose honest.”",
      "He could've ended it at the fourth pass. Held back so I could learn. That's what a captain does.",
      { affection: 3, trust: 2, awe: 2 }),
    scene("baizhan", true, 3, "fun", "Milestone III: A Letter He Can't Read",
      "*Late one night he hands you a creased, rain-stained letter.* “My brother's. Last one from the Iron Gate. I can read the first line: 'Big brother, the food's late again.' The rest I never…” *He looks at his hands.* “Never learned. Never wanted Linyu to know.” *You read it to him, every line, slowly. When you finish he sits very still, and then asks you to read it again.*",
      "Ke wrote that he was proud of me. Ten years I've carried that against my chest and never knew.",
      { affection: 3, trust: 3, awe: 1 }),
    scene("baizhan", true, 4, "fun", "Milestone IV: Salt and Blood on the Road",
      "*On the road home from the north, at a crossroads shrine, Bai Zhan cuts his palm and holds out his hand.* “Frontier oath. Salt for the road, blood for the man.” *You press your bleeding palm to his over a pinch of salt on the shrine stone.* “Where you ride, I ride. Where you fall, I carry you home. That's all it says.” *It is, from him, a speech.*",
      "Swore one oath to a dying man and kept it. This one I'll keep for a living one. Better.",
      { affection: 3, trust: 3, awe: 2 }),
    scene("baizhan", true, 5, "elevation", "Milestone V: Brother of the Long Road",
      "*Before the assembled sect, the Sovereign hands Bai Zhan a new spear-banner: Cloudpeak's crest above his own family's road-sign.* “Sworn Brother,” *you say, and the hall rises.* *Bai Zhan looks at the banner, then at Zhao Linyu crying and pretending she isn't, at Han Feng raising his gourd.* “Road's long, Brother,” *he says finally, gripping your forearm.* “Glad it's ours.”",
      "No more borrowed time. It's all mine now, and I'm spending it on him.",
      { affection: 4, trust: 4, awe: 3, righteous: 3 },
      { elevationRank: "Sworn Brother" }),
  ],
  idleThoughts: [
    "Nick seventeen: the bandit with the copper teeth. Story for tomorrow.",
    "Linyu's working past midnight again. Left tea at her door. She'll pretend a clerk did it.",
    "Captain's practising letters with me. ‘Road.’ ‘Spear.’ ‘Brother.’ Good words to start with.",
    "Fang Yi looks at my spear like it owes him something. It doesn't.",
    "The horses like the Sovereign. Horses know.",
    "Heard Yan Feiyan's name in the market. Hand went to my spear on its own.",
    "Road's long. Better with company.",
    "Han Feng says I talk too little. Told him I'd think about it. He laughed for an hour.",
  ],
};

const fengzhi: CompanionStoryPack = {
  id: "fengzhi",
  age: 27,
  ageText: "27",
  maturity: "prime",
  nature: "grey",
  chapter: 4,
  bio: "The exiled princess who turned Jade Merchant Metropolis into a fortress of gold and tariffs. The Script says Fang Yi will save her life at the Lantern Festival and win her heart. She hired the assassins herself, to see who Heaven would send.",
  backstory:
    "Third daughter of the old Imperial Court, Feng Zhi was exiled at nineteen for the unforgivable sin of being cleverer than both crown princes; her mother, a minor consort, died the winter after. She made the Metropolis her answer: taxes, guilds and harbour courts so efficient that her brothers now borrow from her. In the Heavenly Script she is Fang Yi's princess: the Lantern Festival rescue, the grateful heart, the city's keys handed to a lucky boy who will forget her the moment the next heroine smiles. She has felt the shape of that story for months, and so she arranged the assassination herself as a test; when a ragged young master stumbled into the knife's path by sheer accident and 'saved' her, she was disgusted. The Sovereign was the only other guest who did not look surprised. She has been studying him ever since, and she likes what she sees beneath the jade-gentle mask: a predator with excellent manners, just like her.",
  personalityTags: ["Exiled Princess", "Weiqi Mind", "Gilded Ruthlessness"],
  favoriteThings: ["Imperial jade seals", "Weiqi at dusk", "Enemies who think they're friends"],
  petPeeves: ["Corrupt magistrates", "Being rescued", "Luck dressed up as virtue"],
  spicyQuirk:
    "Dismisses every attendant from her spire observatory except you, then lets her golden hairpin slide loose beside the star maps, and dares you, without a word, to be the one who puts it back.",
  likes: ["qingcheng", "liuqing", "huaqing"],
  dislikes: ["zhaolinyu", "yanluo"],
  relations: [
    { id: "zhaolinyu", kind: "rival", note: "The heiress owns the city's gold; the princess owns the city. Neither will say who is winning." },
    { id: "qingcheng", kind: "friend", note: "Both walked out of a palace with their heads high. They toast to it every New Year." },
    { id: "liuqing", kind: "friend", note: "Her most expensive informant, and worth every coin." },
    { id: "huaqing", kind: "rival", note: "Studies the Empress of the Upper Heavens the way a student studies a master she means to surpass." },
  ],
  voice:
    "Cool, regal, precise; uses the royal 'We' in public and slips into 'I' only when sincere. Weiqi and statecraft metaphors. Tics: ‘It is decreed…’ as a joke; taps her jade seal against her lips while thinking; never raises her voice.",
  arrivalScene:
    "When Cloudpeak's banners are welcomed in Jade Merchant Metropolis, a summons comes on jade paper: the Princess requests the Sovereign's presence in her emerald spire. Feng Zhi receives you alone at a weiqi board with the stones already laid. “We arranged the Lantern Festival assassins ourselves,” she says, placing a black stone. “Heaven sent a fool to stop them. You were the only guest who already knew how it would end. Sit. We would like to know what else you know.”",
  bondQuest: bondQuest("fengzhi", "The Exile's Return", "A princess who would rather write her own decree than be rescued", [
    {
      title: "I. A Seal Without a Throne",
      chapterTheme: "arrival",
      storyPrompt:
        "Sworn to you, Feng Zhi means to spend whole seasons at your side, and the Metropolis needs hands to hold it while she is away. She names a regency council of guild-masters, and, through gritted teeth, Zhao Linyu. Provide spirit crystal for the regency seals and stones for the transition.",
      reqAffection: 30,
      reqStones: 120,
      reqResources: { spirit_crystal: 5 },
      completionReply:
        "*She stamps the last regency seal and hands Linyu the city's ledgers with two fingers, as if they were slightly damp.* “Do not bankrupt it.” *“Do not overtax it,” Linyu replies sweetly.* *Outside, Feng Zhi exhales.* “That was the most painful decree of my reign. Never speak of it.”",
      innerThought: "I trusted my rival with my city because he asked me to. I would not have done it for my father.",
      rewardInsight: 1,
      rewardStones: 160,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
    },
    {
      title: "II. Tax the Lucky",
      chapterTheme: "duty",
      storyPrompt:
        "Whatever you made of him, the Script keeps slipping Fang Yi borrowed windfalls: he has 'found' three more ancient treasures in back alleys. Feng Zhi proposes a law of exquisite cruelty: a Windfall Tariff on any treasure discovered by chance within city walls, payable in full, on the spot. Draft it in spirit ink, fund the assessors, and watch Heaven's favourite meet a bureaucracy.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 160,
      reqResources: { spirit_ink: 8 },
      completionReply:
        "*Fang Yi's next miracle, a dragon-bone sword in a well, is assessed, stamped and taxed at ninety percent before he has finished shouting.* *Feng Zhi watches from her balcony, sipping tea.* “He has Heaven's favour, when it remembers him. We have a tariff schedule. Only one of those is eternal.”",
      innerThought: "I've never had someone to share a joke this petty with. It is wonderful.",
      rewardInsight: 1,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "scribing", amount: 60 },
      // What you made of Fang Yi at the auction (Chapter 4) changes who walks up to the assessors.
      variants: [
        {
          flag: "fang_yi_released",
          completionReply:
            "*His heavenly eye is closed and his debts are paid, and Heaven slips him a dragon-bone sword in a well anyway, out of habit.* *Fang Yi carries it to the assessors' booth himself, dripping, and pays the ninety percent before anyone asks.* *Feng Zhi watches from her balcony, her jade seal stopped halfway to her lips.* “He paid. In full. On the spot.” *She sets the seal down.* “We do not know what to do with an honest man, Sovereign. We shall have him audited, out of respect.”",
          innerThought: "He made the boy honest and left me the tariff. I would have done it the other way round, and been wrong.",
        },
        {
          flag: "fang_yi_harvested",
          completionReply:
            "*Heaven has one coin of luck left for Fang Yi and spends it on a dragon-bone sword in a well.* *It is assessed, stamped and taxed at ninety percent before he has finished shouting, and the assessor notes in the margin that the find was oddly small, as if the luck behind it had been spent elsewhere.* *Feng Zhi reads the margin, then looks at you over her tea.* “Elsewhere,” *she says.* “We know exactly where. Heaven has a favourite. We have a tariff schedule, and a Sovereign who already took the rest.”",
          innerThought: "Every forger in the city felt it when he took that eye's fortune. I felt it too, and I liked it.",
        },
        {
          flag: "fang_yi_exploited",
          completionReply:
            "*Fang Yi's next miracle, a dragon-bone sword in a well, is assessed for the Windfall Tariff by the best appraiser in the city: Fang Yi, on Cloudpeak's wage.* *He values his own find to the copper, winces, and stamps it.* *Feng Zhi watches from her balcony, sipping tea.* “Your appraiser taxed himself at ninety percent and undervalued it by a tenth. We fined him for the tenth.” *A slow, satisfied breath.* “He thanked us. Sovereign, you have built a machine that eats Heaven's luck and pays our taxes. We would like it in writing.”",
          innerThought: "He hired Heaven's lucky boy and pointed his eye at our ledgers. I have never been so jealous of a move.",
        },
      ],
    },
    {
      title: "III. The Imperial Edict",
      chapterTheme: "crisis",
      storyPrompt:
        "The Correction wears her brothers' faces. An imperial edict arrives: the Princess is recalled to the capital to answer for 'treasonous tariffs', escorted by forty palace guards whose fate threads are black. Re-inking an old page, the Script means her to be 'rescued' on the road by Fang Yi, whatever is left of him. Meet the escort first.",
      reqAffection: 60,
      reqTrust: 48,
      reqStones: 200,
      reqPower: 650,
      completionReply:
        "*The guards kneel in the dust, swords surrendered. Feng Zhi reads the edict once more, then hands it back to its bearer, rolled neatly.* “Tell my brothers the Princess will come home when she chooses: at the head of an army, by invitation.” *To you, softly:* “Thank you for not rescuing me. You merely stood beside me while I refused.”",
      innerThought: "He understood the difference. I think I may love him for that alone.",
      rewardInsight: 2,
      rewardStones: 240,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Two Queens, One City",
      chapterTheme: "covenant",
      storyPrompt:
        "Feng Zhi decides what she wants: not her father's throne, but a crown no one can exile her from. She asks you to witness a treaty between the Princess and the Golden Vault (a permanent truce in the Metropolis) and her own oath of alliance with Cloudpeak. Bring river pearls for the treaty seals.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 280,
      reqResources: { river_pearl: 8 },
      completionReply:
        "*Zhao Linyu and Feng Zhi sign on the same breath and glare at each other with something suspiciously like respect.* *Afterwards, the Princess presses her jade seal into your palm and closes your fingers over it.* “Our seal. Use it as you see fit. We trust your judgment.” *A beat.* “I trust you.”",
      innerThought: "Exiled twice: once by my father, once by Heaven's plot. I chose my own kingdom the third time.",
      rewardInsight: 2,
      rewardStones: 320,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_fengzhi_complete",
    },
  ]),
  milestones: [
    scene("fengzhi", false, 1, "fun", "Milestone I: Weiqi at Dusk",
      "*Three games in her observatory as the sun sets over the harbour. You win the first by a single stone, she the second by a landslide, and the third ends with her staring at the board.* “You placed that stone before I had decided to make the move that required it.” *She doesn't sound angry. She sounds enchanted.* “Again. We insist.” *You play until dawn. She loses every game with growing delight, tapping her jade seal against her lips between moves until there is a small red mark there she does not notice.*",
      "Finally. Someone I cannot see the bottom of.",
      { affection: 2, trust: 1, awe: 3 }),
    scene("fengzhi", false, 2, "kiss", "Milestone II: The Seal Pressed Twice",
      "*She drafts a decree in her own hand: 'It is decreed that the Sovereign of Cloudpeak shall dine with the Princess tonight', and presses her jade seal to it.* “There. Official.” *Then, without changing expression, she rises, walks around the desk, pushes you down into her own chair with one hand on your chest, and presses her lips to yours with exactly the same deliberate pressure, and then considerably more, her knee on the cushion beside your thigh, her hairpin loosening, until the decree crumples forgotten under her palm.* *She straightens, flushed and perfectly composed.* “That one is unofficial. We shall be drafting several more amendments after dinner. Do not be late.”",
      "Royal seals can be revoked. That kiss cannot. I checked the precedents.",
      { affection: 3, trust: 2, awe: 2, jealousy: -2 }),
    scene("fengzhi", false, 3, "fun", "Milestone III: Unpinned",
      "*In her private rooms, she lets you draw the golden hairpin free. Her hair falls loose, and so, for once, does her voice.* “My mother wore this the day I was exiled. She told me, ‘Never let them see you need anything.’ She died that winter of a cough no physician would treat.” *Feng Zhi turns the pin once in your fingers, closes your hand round it, and bows her head so that you can reach.* “Put it back. You. From now on, no one else does.” *A breath, very level.* “I find I need something.”",
      "I have never said that sentence aloud. The room did not collapse. Astonishing.",
      { affection: 3, trust: 3, jealousy: -3 }),
    scene("fengzhi", false, 4, "intimate", "Milestone IV: The Observatory After Midnight",
      "*She dismisses the last attendant, then the guards, then, with a flick of her fingers, the lamps, until only the starlight through the observatory lens remains.* “We have spent our whole life deciding,” *she murmurs, unfastening your outer robe with the same unhurried precision she uses on treaties.* “Tonight We decide everything. Where you stand. Where you kneel. What you take off next.” *She steps back and lets her own imperial silks pool at her feet, starlight on bare shoulders, utterly unashamed.* “Unless you'd rather play for it.” *You'd rather not. Her laughter is low and very pleased as she pulls you down onto the star-map cushions, and the silk curtains fall closed.*" + FADE,
      "For one night I was not a princess or a strategist. Well. I was still a strategist. He conceded beautifully. Twice.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("fengzhi", false, 5, "elevation", "Milestone V: The Shadow Empress",
      "*She kneels before you in the Crimson-Jade Inner Pavilion, the third daughter who would not kneel to two crown princes and a father, and offers up her jade seal in both hands.* “Everyone else sees a gentle young master. I see what you are, and I would not change a single thread of it.” *Her eyes, raised to yours, are perfectly calm and a little frightening.* “Make me your blade in every court of the Nine Provinces. Whatever you need ruined, I will ruin beautifully.” *When you take the seal she does not let go at once. She turns it in your grip, breathes on it, and presses it to the hollow of her own throat, where it leaves a mark in black-gold that does not fade.* “It is decreed,” *she says, and for once it is not a joke.*",
      "Let Heaven call him the villain. I have chosen my side of the board, and I never lose twice.",
      { affection: 4, trust: 3, awe: 4, corruption: 4, demon: 2 },
      { elevationRank: "Corrupted Devotee", reqAwe: 50 }),
  ],
  idleThoughts: [
    "The Windfall Tariff has raised four thousand stones this month. Fang Yi is our most reliable taxpayer.",
    "Zhao Linyu sent a gift. We are having it inspected for poison, out of respect.",
    "My brothers have sent a letter of apology. The handwriting is very nervous.",
    "He let me win at weiqi once. I have decreed it shall never happen again.",
    "Gu Qingcheng says the Upper Court still keeps my portrait. I hope it's an unflattering one.",
    "Every man at the Lantern Festival wanted to save me. One wanted to watch me save myself.",
    "I have begun wearing my hair unpinned in private. The maids are scandalised.",
    "If Heaven writes another 'destined rescue' for me, I shall tax it.",
  ],
};

// =============================================================================================
// CHAPTER 5 — BAMBOO AND CAULDRON (Emerald Bamboo Sanctuary)
// =============================================================================================

const yaoling: CompanionStoryPack = {
  id: "yaoling",
  age: 300,
  ageText: "Looks 21 · 300 years",
  maturity: "ancient",
  nature: "pure",
  chapter: 5,
  bio: "A lingzhi that grew a girl around itself three centuries ago: bright, barefoot, endlessly curious, and much older than she lets on. The Script wrote her a love story with Mu Qingyang that ends inside his cauldron.",
  backstory:
    "Yao Ling sprouted on the Sanctuary cliffs three hundred years ago and spent her first two centuries as a mushroom, watching humans pick her brothers and sisters for pills; she took human shape mostly out of spite and stayed in it out of curiosity. Shen Lian found her wandering the herb market eighty years ago, and instead of refining a priceless spirit herb, Shen Lian adopted her as a disciple, which Yao Ling still thinks is hilarious given which of them is older. In the Heavenly Script she is Mu Qingyang's gentle fairy, written to fall in love with the alchemy genius and offer him her lingzhi heart so his heaven-sent cauldron can refine the Nine-Leaf Pill; the text calls it 'the most beautiful sacrifice of the era'. Her secret is that she has felt that cauldron humming at her across the valley for a year, the way a hungry man looks at a meal, and has been too polite to say so. Fate Sight shows the Sovereign a red thread running from her chest straight into Mu Qingyang's cauldron. When he tells her, she goes quiet for the first time in a century, and then asks him to help her choose a different ending.",
  personalityTags: ["Sunlit Herb Spirit", "Older Than She Acts", "Curious Healer"],
  favoriteThings: ["Morning dew on bare feet", "Being called a person", "Xiu Yin's flute at dusk"],
  petPeeves: ["Withered roots", "Being called 'a rare ingredient'", "Cauldrons that hum"],
  spicyQuirk:
    "Smooths cooling salve across your shoulders far longer than any wound requires, chattering about bark density the whole time, and goes pink to the tips of her ears if you ask whether she's finished.",
  likes: ["shenlian", "xiuyin", "guwen"],
  dislikes: ["duguxue"],
  relations: [
    { id: "shenlian", kind: "mentor", note: "Her teacher, a hundred and sixty years her junior. Neither of them finds this as funny as Yao Ling does." },
    { id: "xiuyin", kind: "friend", note: "Her flute makes Yao Ling's leaves rustle. Yao Ling has not yet wondered why." },
    { id: "guwen", kind: "friend", note: "Fusses over her like a nervous uncle. She's older than his great-grandmother." },
    { id: "linyue", kind: "friend", note: "A fellow healer; they trade remedies and gossip on the herb terraces." },
  ],
  interRomance: {
    partnerId: "xiuyin",
    status: "secret_crush",
    note: "Keeps finding reasons to water the bamboo outside Xiu Yin's window. Thinks it's about the bamboo.",
  },
  voice:
    "Bubbly, quick, plant metaphors; sudden flashes of three-hundred-year-old perspective delivered as cheerful asides ('When I was a sprout this valley was a swamp'). Calls the Sovereign 'Sunlight'. Tics: ‘Mm-hm!’, counts in leaves, hums while she works, talks to plants mid-conversation.",
  arrivalScene:
    "Nobody sees her arrive. You find her sitting cross-legged in your herb terrace, a barefoot girl in emerald gauze with leaves in her hair and a basket of wild ginseng on her hip, chatting with the spirit grass. “Is Shen Lian here? She's my teacher. Also, there's a cauldron in the Bamboo Sanctuary that dreams about me, and I'd rather be somewhere it can't hear me.” She sniffs the air, then you. “Oh. You smell of old roots. Much older than you look. How nice. So am I.”",
  recruitSteps: [
    {
      title: "1. Barefoot in the Herb Terrace",
      desc: "Yao Ling has fled the Bamboo Sanctuary looking for her teacher, and away from something she won't name yet.",
      reqHerbs: { grass: 2 },
      dialogueLine:
        "Offering a cup of fresh spirit-grass tea: 'Shen Lian is in the Alchemy Hall. And the cauldron hums because it's hungry. You were right to leave.'",
      replyLine:
        "*She stops mid-sip, leaves rustling in her hair though there's no wind.* “You heard it too?” *A long, ancient look from a very young face.* “Three hundred years I've been eaten at, and you're the first human who said it out loud. Mm-hm. I think I'll stay a while, Sunlight.”",
      innerThought: "He knew. He didn't look at me like a pill. He looked at me like someone worth warning.",
    },
    {
      title: "2. A Plot on the Herb Terrace",
      desc: "Give Yao Ling her own plot on the Mystic Herb Terrace and a stipend so she can grow, heal and stay out of the cauldron's reach.",
      reqStones: 140,
      dialogueLine:
        "‘Your own soil, your own sunlight, and a sect that will fight anyone who comes to dig you up.’",
      replyLine:
        "*She plunges both hands into the terrace soil and laughs as seedlings uncurl around her fingers.* “Good dirt! Proper old mountain dirt.” *She beams up at you, smudged to the elbows.* “You know, nobody's ever offered to plant me before. Usually they offer to pick me.”",
      innerThought: "Roots go down slowly. Mine are going down here. I can feel it already.",
    },
  ],
  bondQuest: bondQuest("yaoling", "Root and Cauldron", "An herb spirit refuses to be the Script's sacrifice", [
    {
      title: "I. The Seedling Terraces",
      chapterTheme: "arrival",
      storyPrompt:
        "Yao Ling wants to replant the last lingzhi of her line (three tiny 'siblings' rescued from a Sanctuary market stall) on the Mystic Herb Terrace, where no one will grind them into powder. They need spirit grass for shade and bamboo for the trellis.",
      reqAffection: 30,
      reqHerbs: { grass: 3 },
      reqResources: { spirit_bamboo: 10 },
      completionReply:
        "*She tucks the last sprout in, pats the soil, and whispers something to it in a language older than the sect.* “I told them they're safe here.” *She leans against your shoulder, smelling of rain.* “First time in two hundred years I haven't lied to them.”",
      innerThought: "Family. I haven't had a word for it until now.",
      rewardInsight: 1,
      rewardStones: 150,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "foraging", amount: 60 },
    },
    {
      title: "II. The Alchemy Contest at Cinnabar Pill Valley",
      chapterTheme: "duty",
      storyPrompt:
        "The page tries again for the sacrifice it lost at the Pill Conference. Whatever you did with his cauldron, Heaven lends Mu Qingyang one more scene: he enters the Cinnabar Pill Valley contest to refine the Nine-Leaf Pill: the scene where, in the Script, a tearful Yao Ling offers him her heart. Instead, she enters the contest herself, as Cloudpeak's alchemist, and you supply her ingredients. Watch his heaven-sent cauldron reach for an ingredient that isn't there.",
      reqAffection: 45,
      reqTrust: 34,
      reqHerbs: { lotus: 2 },
      reqResources: { dew_grass: 6 },
      reqPills: 1,
      completionReply:
        "*Mu Qingyang's cauldron shudders, howls and spits out a lump of black slag before the whole valley. Yao Ling's own pill rises from her little clay furnace, nine-leafed and glowing. The judges stare.* “I've been watching humans make pills for three centuries,” *she tells them sweetly.* “I picked up a few things.” *Then she hides behind you and giggles until she hiccups.*",
      innerThought: "That cauldron wanted me so badly it choked. I won with my own hands instead. It feels like spring.",
      rewardInsight: 1,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "alchemy", amount: 70 },
    },
    {
      title: "III. Heartwood",
      chapterTheme: "crisis",
      storyPrompt:
        "At your Golden Core breakthrough, Heaven's first great Correction strikes, and part of it lands on her. The Script will have its sacrifice one way or another: Yao Ling's body begins to wilt, leaves browning at the tips, her root pulled toward the Sanctuary. Shen Lian, summoned by a frantic letter from wherever she is, says only spirit ginseng and dawn dew grass, poured in by someone strong enough to hold the Correction back, can anchor her.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 760,
      reqResources: { spirit_ginseng: 6, dew_grass: 8 },
      completionReply:
        "*She wakes on the terrace with your hand still pressed over her heart and her teacher asleep in a chair beside her, travel dust still on her hem.* “I dreamt I was being picked,” *she whispers.* “Then someone held the stem so tightly the hand couldn't pull.” *A wobbly smile.* “That was you, wasn't it, Sunlight. Your hands are all scratched.”",
      innerThought: "Three hundred years and I'd never been held onto. I think that's what a heart is for.",
      rewardInsight: 2,
      rewardStones: 250,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Bloom Where You Choose",
      chapterTheme: "covenant",
      storyPrompt:
        "To cut the red thread for good, Yao Ling decides to do something no herb spirit does: move her root. She will plant her true body in Cloudpeak's soil, choosing a home instead of a fate. She'll need ironwood for the new grove and stones for a ward around it.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 260,
      reqResources: { ironwood: 15 },
      completionReply:
        "*The grove takes root at dawn: a ring of young lingzhi around a single heartwood sapling. Somewhere, a cauldron that once dreamed of her falls silent for good.* “There,” *she says, wiping her eyes with muddy hands.* “Now if anyone wants to eat me, they'll have to dig up your whole mountain first.”",
      innerThought: "I chose where to grow. Not the Script. Not the cauldron. Me. Mm-hm.",
      rewardInsight: 2,
      rewardStones: 310,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_yaoling_complete",
    },
  ]),
  milestones: [
    scene("yaoling", false, 1, "fun", "Milestone I: Three Hundred Springs",
      "*Lying in the herb terrace grass, she counts the springs she remembers on her fingers and runs out of fingers, then toes, then borrows yours.* “The year the Sanctuary flooded, the year the bamboo flowered, the year Shen Lian tried to grow her own beard to look wise…” *She giggles.* “Don't tell her I told you. I'm three hundred and she still thinks she's the adult.”",
      "He listened to all three hundred. Even the boring ones about moss. Especially those.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("yaoling", false, 2, "kiss", "Milestone II: Dew on the Terrace",
      "*Before dawn she drags you out to see the dew settle (“it's the best part, it only happens once a day!”) and you both end up soaked to the knees. She turns to say something, finds you closer than she expected, and forgets the something.* “Oh,” *she says.* “Is this the bit humans do?” *You ask if she'd like it to be. She nods, very seriously, and kisses you like she's tasting a new herb: curious, then delighted, then not curious at all, pressing closer through damp gauze until you're both breathless.* *She pulls back, lips pink, eyes enormous.* “Shen Lian's forbidden notes say there's a great deal more after this part. Diagrams and everything.” *A thoughtful, wicked little pause.* “…I've read them four times. For science.”",
      "Three hundred years and nobody told me that's what it's like. I would have taken human form much sooner. I want to try every chapter.",
      { affection: 3, trust: 2, jealousy: -2 }),
    scene("yaoling", false, 3, "fun", "Milestone III: Where the Root Goes",
      "*On her terrace after dark she rolls up her sleeve again, and the ring-shaped scar is pale in the lamplight. This time she isn't showing it to you. She holds her arm out very straight, the way you'd offer a cutting.* “I told you about it in the rain, all bright and silly. I didn't tell you the rest.” *Quietly:* “It never healed. Lingzhi don't, where they've been sold. It still aches when someone looks at me like an ingredient.” *She swallows.* “You never do. I wanted you to know where it hurts.” *When you bend and kiss the scar, she goes completely still, and every seedling on the terrace opens at once.*",
      "Nobody ever kissed a scar of mine before. This morning it's a shade paler. I'm not going to tell anyone. I'm going to tell everyone.",
      { affection: 3, trust: 3, jealousy: -2 }),
    scene("yaoling", false, 4, "intimate", "Milestone IV: Night-Blooming",
      "*Some lingzhi only bloom at night, she explains, in a whisper, in the dark of the grove, her hand in yours.* “I never have. I thought maybe I was the wrong kind.” *She pulls you down into the moss beneath the heartwood sapling and tugs her emerald gauze off over her head in one artless, eager motion, then sits there, bare and luminous and suddenly shy, vines curling up her arms.* “Is… is it all right that I'm a bit green in places? Shen Lian's diagrams didn't cover herb spirits.” *You show her, slowly, that it is more than all right. Her curious little gasps turn into something else entirely, and pale petals open overhead, one by one, until there's no more starlight to see by.*" + FADE,
      "I am the right kind after all. The whole grove bloomed. Shen Lian took one look at it this morning and laughed until she cried.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("yaoling", false, 5, "elevation", "Milestone V: A Grove in Two Names",
      "*She insists the ceremony be held in the grove, barefoot, with Shen Lian officiating (“I'm older, but you're more pompous”) and Xiu Yin playing the flute far better than anyone expected. Yao Ling winds a living vine around your wrist and her own.* “It'll keep growing as long as we both do. Three hundred years, three thousand.” *A gap-toothed grin.* “I'll outlive you, probably. So you'll just have to keep cultivating, Sunlight.”",
      "Dao Partner. Shen Lian cried. Xiu Yin played a wrong note and blushed. Best day in three centuries.",
      { affection: 4, trust: 4, awe: 2, jealousy: -6, righteous: 3 },
      { elevationRank: "Dao Partner" }),
  ],
  idleThoughts: [
    "The sprouts asked about the Sovereign. I said he's like weather: you can't see it coming, but everything grows.",
    "Xiu Yin played by the bamboo again tonight. I watered it twice. It's very well-watered bamboo.",
    "Gu Wen told me to wear shoes. I'm three hundred years old, Gu Wen.",
    "Mu Qingyang sent me a letter. It smelled of cauldron smoke. I composted it.",
    "Shen Lian says I'm in love. Shen Lian says that about everyone. Mm-hm. Still.",
    "When I was a sprout this valley was a swamp. Look at it now. Look at me now!",
    "His hands always smell a bit of old roots. I don't think he knows how old he really is.",
    "Note to self: being called 'a person' is better than sunshine. Don't tell the sun.",
  ],
};

const xiuyin: CompanionStoryPack = {
  id: "xiuyin",
  age: 25,
  ageText: "25",
  maturity: "young",
  nature: "pure",
  chapter: 5,
  bio: "A formation scholar who hasn't left the Mist Pavilion in three years, since the tribunal that condemned her teacher. She reads arrays the way others read poetry, and in every array she draws, the Sovereign's thread is the one blank line.",
  backstory:
    "An orphan raised by Matron Xuan Ji and her husband, the Bamboo Formation Patriarch Song Heng, Xiu Yin learned arrays before she learned to write. Song Heng discovered a strange grammar hidden in the oldest formations (lines that read like sentences in a book no one had written), and three years ago the Righteous Alliance tried him for 'demonic arrays' and executed him; Xiu Yin locked herself in the Mist Pavilion with his unfinished work and has spoken perhaps a hundred words since. In the Heavenly Script she is Mu Qingyang's wise strategist bride, written to design his sect's great protective array and die holding it during a siege that makes him weep handsomely. She has her teacher's notes, which describe that very array, and she has begun to suspect the grammar he found is the Script itself. When the Sovereign's fate thread appears in her divinations as a line with no ink at all, she walks out of the Pavilion to find out what kind of man Heaven cannot write. She also has a crush on Yao Ling that she would rather die than mention.",
  personalityTags: ["Quiet Brilliance", "Array Scholar", "Shy Flame"],
  favoriteThings: ["Rain on bamboo", "An array with no wasted line", "Yao Ling's laugh (she'd deny it)"],
  petPeeves: ["Loud crowds", "Brute force", "People who finish her sentences wrongly"],
  spicyQuirk:
    "Composed as a still pool, until you murmur a compliment near her ear and she misses a note on her flute, then reaches for your sleeve without seeming to notice she's done it.",
  likes: ["xuanji", "yaoling", "qingmo"],
  dislikes: ["chilian"],
  relations: [
    { id: "xuanji", kind: "kin", note: "Grandmother-in-spirit. The only person she ever let into the Mist Pavilion." },
    { id: "yaoling", kind: "friend", note: "Writes the herb spirit's name in the margins of her array notes, then burns the pages." },
    { id: "guwen", kind: "friend", note: "He testified for her teacher when no one else would. She has never thanked him; she doesn't know how." },
    { id: "qingmo", kind: "friend", note: "A chronicler who also reads the hidden ink. Their letters are mostly diagrams." },
  ],
  interRomance: {
    partnerId: "yaoling",
    status: "secret_crush",
    note: "Plays the flute outside Yao Ling's window every dusk and calls it 'practice'. It is not practice.",
  },
  voice:
    "Soft, exact, economical: every sentence like a measured line in an array. Musical and geometric vocabulary. Tics: trails off with '…mm.' instead of finishing awkward sentences; corrects her own wording mid-sentence ('lovely… efficient, I mean'); goes completely silent when flustered.",
  arrivalScene:
    "Mist pours over the Mountain Gate before she does, carrying a single flute note. Xiu Yin steps out of it with the Sanctuary's formation folded in her sleeve (the single sheet she showed you, flute tunings in the margins) and a roll of new diagrams under her arm, and looks at you for an uncomfortably long time. “I drew your fate in nine different formations,” she says at last, so softly you have to lean in. “Every line has ink but yours. Yours is… blank.” She turns the flute over in her fingers. “I hadn't left my pavilion in three years before I came to ask you about Grandmother's springs. I'd like to know why that was worth it.”",
  recruitSteps: [
    {
      title: "1. The Blank Line",
      desc: "Xiu Yin has come down from the Mist Pavilion with nine diagrams and one question.",
      dialogueLine:
        "Studying her diagrams: 'Your teacher found the same grammar in the old arrays, didn't he? Sentences no one wrote. That's why they killed him.'",
      replyLine:
        "*Her flute slips from her fingers. She catches it without looking, knuckles white.* “…I've only ever written that. Never heard it said. Not even by Grandmother.” *She sits down very suddenly on the gate steps.* “You've read it too. The book. Haven't you.”",
      innerThought: "Three years alone with his notes. Three years thinking I was mad. I'm not mad. Mm. I'm not alone.",
    },
    {
      title: "2. A Quiet Room With a Window",
      desc: "Prepare a study in the Scripture Tower (quiet, high, with a view of the Herb Terrace) so Xiu Yin can bring her teacher's work to Cloudpeak.",
      reqStones: 150,
      dialogueLine:
        "‘A room at the top of the Scripture Tower, no visitors unless you invite them, and every array text I own. Finish his work here.’",
      replyLine:
        "*She walks to the window and looks down. Yao Ling is singing to the lotuses on the terrace below. Xiu Yin's ears turn very red.* “The light is… adequate. Excellent. Adequate.” *She sets her teacher's notes on the desk like an offering.* “I'll stay.”",
      innerThought: "Of all the windows in all the towers. He did that on purpose. …Didn't he?",
    },
  ],
  bondQuest: bondQuest("xiuyin", "The Array of Unwritten Lines", "A dead man's formation, a hero's borrowed fortress, and a name to clear", [
    {
      title: "I. Unlocking the Mist Pavilion",
      chapterTheme: "arrival",
      storyPrompt:
        "Xiu Yin wants to bring the rest of Song Heng's work to Cloudpeak, but she sealed the Mist Pavilion behind her with an array only runic sand can safely unpick. Help her open the door she locked three years ago.",
      reqAffection: 30,
      reqStones: 110,
      reqResources: { runic_sand: 8 },
      completionReply:
        "*The seal unravels note by note under her flute. Inside, dust lies over everything except one desk, kept spotless.* “I cleaned it every day,” *she says quietly.* “In case he came back.” *She gathers his brushes into her sleeve, and for the first time she lets you see her cry.*",
      innerThought: "I thought opening that door would break something. It only let the air in.",
      rewardInsight: 1,
      rewardStones: 150,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
    },
    {
      title: "II. Mu Qingyang's Borrowed Fortress",
      chapterTheme: "duty",
      storyPrompt:
        "Heaven re-inks Mu Qingyang for one more scene, whatever is left of him and his cauldron. He arrives with a gift and a request: would the brilliant Miss Xiu Yin design a great protective array for his new sect? It is exactly the scene in her teacher's notes: the array she is meant to die holding. She'd like to build it anyway, with one small line missing that only you and she will know about. Supply a spirit-array scroll and cipher ink.",
      reqAffection: 45,
      reqTrust: 34,
      reqScrolls: { spiritArrayScroll: 1 },
      reqResources: { spirit_ink: 8 },
      completionReply:
        "*Mu Qingyang thanks her with a hero's dazzling smile and a hand on her shoulder. She steps out from under it politely.* *Later, in the tower:* “His array is perfect. It will hold against anything, except the person who knows where the missing line is.” *A very small, very sharp smile.* “Mm. That's us.”",
      innerThought: "The Script wanted me to die inside his walls. Now his walls belong to me. Teacher would have laughed.",
      rewardInsight: 1,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "scribing", amount: 70 },
    },
    {
      title: "III. The Golden Core Correction",
      chapterTheme: "crisis",
      storyPrompt:
        "Your Golden Core breakthrough draws Heaven's first great Correction: tribulation clouds that read like words, lightning that strikes in sentences. Xiu Yin says she can rewrite the formation around the Spirit Vein to scramble its grammar, if someone can stand in the centre and hold while she plays. Bring a heaven-stabilising ward and the strength to endure.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 780,
      reqScrolls: { breakTalisman: 1 },
      completionReply:
        "*When the last bolt fizzles into nonsense above Cloudpeak, Xiu Yin lowers her flute with bleeding fingertips and stumbles. You catch her.* “I edited Heaven,” *she whispers, half laughing, half sobbing.* “Just a little. A typo. A typo in the sky.” *She doesn't let go of your robe for the rest of the night.*",
      innerThought: "Teacher found the grammar. I just wrote a word in it. He would be so proud. I am so frightened. I'm so happy.",
      rewardInsight: 2,
      rewardStones: 250,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Clearing a Dead Man's Name",
      chapterTheme: "covenant",
      storyPrompt:
        "With your Correction survived and documented, Xiu Yin has proof that Song Heng's 'demonic arrays' were a reading of the Script. She means to present it to the Righteous Alliance envoys at Xuan Ji's springs and demand his name restored. Provide spirit crystals for the demonstration array and stones for the hearing.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 260,
      reqResources: { spirit_crystal: 3 },
      completionReply:
        "*Before Xuan Ji, the envoys and half the Sanctuary, Xiu Yin speaks for a quarter of an hour without stopping: more words than she has said in three years. When the envoys bow and strike the verdict, Xuan Ji weeps openly. Xiu Yin simply turns to you, flushed and trembling.* “I said all of it. Every line.” *Then, softer:* “…Thank you for standing where I could see you.”",
      innerThought: "Song Heng, Patriarch of Bamboo Formations. Innocent. I'll carve it over the Scripture Tower door myself.",
      rewardInsight: 2,
      rewardStones: 310,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_xiuyin_complete",
    },
  ]),
  milestones: [
    scene("xiuyin", false, 1, "fun", "Milestone I: Duet in the Wrong Key",
      "*She agrees to play a duet with you on the Scripture Tower roof on the condition that you are 'competent'. You are not; the Sovereign of Cloudpeak, it turns out, plays the flute like a goose with a grievance. Xiu Yin holds her composure for three whole bars, then folds over her knees, shaking with silent laughter.* “That… that was a seventh. Where did you even find a seventh.” *She plays the rest of the evening twice as well, to compensate.*",
      "He's so frighteningly good at everything. I'm glad he's terrible at this. I'll never teach him properly.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("xiuyin", false, 2, "kiss", "Milestone II: A Rest Note",
      "*Rain on the tower roof. She's explaining that the most important note in any melody is the silence before the resolution, and you're standing very close, and the explanation keeps losing its way.* “…The rest note. Where nothing is played. Where the listener waits…” *You wait. She looks up at you, and in the silence she rises on her toes and kisses you, quick and soft, then steps back with both hands over her mouth.* “…Mm. That was the resolution.”",
      "I planned that sentence for four days and it still came out wrong. The kiss didn't. The kiss was correct.",
      { affection: 3, trust: 2, jealousy: -2 }),
    scene("xiuyin", false, 3, "fun", "Milestone III: Two Names in the Margin",
      "*You find a page of her array notes she forgot to burn: your name, worked into the corner of a defensive diagram, and beside it, smaller, Yao Ling's. She snatches it back, scarlet.* “It's… a balancing array. Yin and yang. Sun and root. It's technical.” *A long, miserable silence.* “…Is it terrible? To have two names in the margin?” *You tell her that hearts aren't arrays; there's room for more than one line. She looks at you like you've solved something she'd given up on.*",
      "He didn't laugh. He didn't mind. Mm. Perhaps it isn't a flaw in the formation at all.",
      { affection: 3, trust: 3, jealousy: -3 }),
    scene("xiuyin", false, 4, "intimate", "Milestone IV: Counterpoint",
      "*She invites you to the tower by letter, in perfect formal calligraphy, which she then ruins by adding a postscript: 'Please come. I mean it. I've rewritten this note eleven times.' Inside, the lamps are low and her flute lies set aside.* “I've spent three years with only my own voice,” *she says, and reaches for the ties of her outer robe. Her fingers, which can play a hundred notes a breath, fumble the first knot twice.* “…I'm not good at this. I've only read about it. In very old, very improper scrolls I was definitely not studying.” *You cover her trembling hands with yours and untie it together, slowly, one knot at a time, until the misty green silk slips from her shoulders and she's shivering for reasons that have nothing to do with the cold.* “Counterpoint,” *she whispers.* “Don't stop. I'll tell you if… Mm. Don't stop.” *The rain carries on its own melody long after the lamp is out.*" + FADE,
      "Two voices, one line. I was very loud, apparently. Grandmother sent soup this morning with a note: ‘Finally.’",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("xiuyin", false, 5, "elevation", "Milestone V: A Seat in the Inner Court",
      "*She asked for the ribbon to be tied beneath her teacher's carved name over the Scripture Tower door, and so it is, with half the court crowded onto the tower steps.* *You offer her the title, and she answers before you have finished, clearly, to all of them, without a single stammer:* “Imperial Concubine, if that's what it's called. I don't want a throne. I want a room in the court you're building, with windows, near the people I…” *She doesn't finish.* *When you place the ribbon at her waist, Yao Ling bursts in with flowers, and Xiu Yin, for the first time in public, doesn't hide her smile.*",
      "Not a cell, not a pavilion locked from inside. A room in a home. With windows.",
      { affection: 4, trust: 4, awe: 2, jealousy: -6 },
      { elevationRank: "Imperial Concubine" }),
  ],
  idleThoughts: [
    "Revised the Spirit Vein array. Removed four lines. He noticed. No one ever notices.",
    "Yao Ling fell asleep in the grove again. I played quietly. For the bamboo.",
    "Mu Qingyang's array is holding beautifully. I check the missing line every night, like a pulse.",
    "Grandmother asked if I'm eating. I said yes. She sent soup anyway.",
    "Qing Mo's letter had a diagram of a sentence in the sky. Mm. We're not the only ones.",
    "The Sovereign's thread is still blank. I've started to find that comforting.",
    "Spoke to seven people today. A record. I need to lie down.",
    "Heaven has a grammar. Grammar has exceptions. He is the exception.",
  ],
};

const guwen: CompanionStoryPack = {
  id: "guwen",
  age: 41,
  ageText: "41",
  maturity: "mature",
  nature: "pure",
  chapter: 5,
  bio: "A field medic and master alchemist who refused an emperor's poisons and takes everyone's pulse without asking. He taught Mu Qingyang everything he knows. The Script has written his betrayal of the boy, a betrayal Gu Wen has not committed yet.",
  backstory:
    "Gu Wen trained at Cinnabar Pill Valley, then went as a young physician to the Bamboo Sanctuary, where he worked beside a sharp-tongued alchemist named Shen Lian; when the Sanctuary's elders tried her for brewing forbidden dual-qi elixirs, he testified honestly, and she was expelled, and he has never decided whether honesty was the right medicine. He later refused a court appointment when the Emperor demanded longevity elixirs made from children's blood, and went back to the Bamboo Sanctuary, where he found an orphan boy with clever hands and taught him alchemy like a son. That boy is Mu Qingyang. A year ago a bronze cauldron fell out of a clear sky into his courtyard, and Gu Wen has watched it change the boy month by month. In the Heavenly Script, Gu Wen is 'the jealous old master' who tries to steal the cauldron and is exposed, disgraced and killed in front of the Sanctuary so his student can rise. Fate Sight shows a black thread around him and forged evidence already sitting in a ledger. He comes to Cloudpeak to ask a stranger how to save a student who no longer needs him, and the Sovereign, who would rather let a promising hero ripen than burn him green, agrees to keep the boy alive.",
  personalityTags: ["Principled Healer", "Dry Wit", "Quiet Conscience"],
  favoriteThings: ["A steady flame", "Herbal folios annotated by hand", "Patients who follow instructions"],
  petPeeves: ["Blight alchemy", "Wasted elixirs", "People who say 'I'm fine' with that pulse"],
  spicyQuirk:
    "Takes the pulse of everyone he speaks to, uninvited, and diagnoses them mid-conversation ('Your liver disagrees with that statement').",
  likes: ["yaoling", "xuanji", "linyue"],
  dislikes: ["xiewuyou", "yanluo"],
  relations: [
    { id: "shenlian", kind: "friend", note: "Old colleague. Testified at her expulsion twenty years ago. She says she has never forgiven him; she still sends him her best pills." },
    { id: "yaoling", kind: "friend", note: "Nags her about shoes. She's two hundred and sixty years older than him and finds this delightful." },
    { id: "xuanji", kind: "friend", note: "Brews the Matron's spring decoctions; she pays him in gossip and good tea." },
    { id: "xiuyin", kind: "friend", note: "Spoke in her teacher's defence at the tribunal. He doesn't expect thanks." },
  ],
  voice:
    "Calm, precise, dry. Thinks in dosages and symptoms; humour so deadpan it takes people a moment. Calls the Sovereign 'Patient' at first as a joke, later 'Brother'. Tics: reaches for a wrist when he's worried, ‘Hm.’ before any diagnosis, quotes his own folio.",
  arrivalScene:
    "An hour after Yao Ling, a man in travel-stained green arrives to fetch her home, with a medicine chest on his back and a list of the gate guards' ailments already written out. Gu Wen bows correctly, listens to what the girl has seen with his eyes half closed, then takes your wrist before you can stop him. “Hm. Pulse of a man three times your age. Interesting.” He lets go. “I came for my patient. I find I'd rather stay, for my student's sake: Mu Qingyang's cauldron is eating him, and I'm told you're the only man in the Nine Provinces who isn't surprised by that.”",
  recruitSteps: [
    {
      title: "1. The Pulse at the Gate",
      desc: "Gu Wen has come to Cloudpeak with a medicine chest, a diagnosis and a student he fears for.",
      reqHerbs: { grass: 2 },
      dialogueLine:
        "‘Your student will be fine, for now. The one in danger is you. Someone is forging a pill ledger in your name.’",
      replyLine:
        "*His hand stops halfway to his tea.* “Forging…” *He sets the cup down very precisely.* “Hm. I'd wondered why the Sanctuary's elders have started greeting me so politely.” *A dry look.* “You know a great deal for a stranger, Patient.”",
      innerThought: "Either he's a liar or a seer. His pulse says he isn't lying. That's worse.",
    },
    {
      title: "2. A Clinic Beside the Alchemy Hall",
      desc: "Fund a field clinic beside the Nine-Tripod Alchemy Hall so Gu Wen can practise, and stay safely out of the Script's way.",
      reqStones: 145,
      dialogueLine:
        "'A clinic, clean springs and every patient in the sect. You'll be safer here than in the Sanctuary, and more useful.'",
      replyLine:
        "*He inspects the clinic's shelves, re-labels three jars, and finally nods.* “Acceptable. I'll need a second cauldron and a rule that sect elders follow my instructions.” *A pause.* “The rule will be ignored. I'd like it written down anyway.”",
      innerThought: "Mu Qingyang, I'm not abandoning you. I'm finding a vantage point.",
    },
  ],
  bondQuest: bondQuest("guwen", "The Master Written to Fall", "A teacher, a stolen cauldron that was never stolen, and an old apology", [
    {
      title: "I. Field Clinic at the Gate",
      chapterTheme: "arrival",
      storyPrompt:
        "Gu Wen opens his clinic with a free day for the outer disciples and the villages below Cloudpeak: 'half of them have meridians like knotted string'. He needs spirit grass for poultices and a supply of Qi pills.",
      reqAffection: 30,
      reqHerbs: { grass: 4 },
      reqPills: 1,
      completionReply:
        "*By sunset he has treated two hundred patients and lectured every one of them.* “Seventeen cases of over-cultivation, one broken leg and a sect elder who insisted he was 'fine'.” *He rubs his eyes.* “He was not fine. He is now. Good day's work, Patient.”",
      innerThought: "A sect where the master pays for the villagers' medicine. I'd forgotten those could exist.",
      rewardInsight: 1,
      rewardStones: 150,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "alchemy", amount: 70 },
    },
    {
      title: "II. Evidence in the Pill Ledger",
      chapterTheme: "duty",
      storyPrompt:
        "Whatever becomes of his student, the Script still owes Gu Wen a fall. The forged ledger surfaces in the Sanctuary archive: 'proof' that Gu Wen poisoned a rival alchemist to steal his recipes, timed to be discovered by Mu Qingyang. Fate Sight finds it a night early. Copy the ledger with cinnabar and spirit ink so the forgery can be exposed, and its author traced.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 150,
      reqResources: { spirit_ink: 6, cinnabar_ore: 6 },
      completionReply:
        "*Gu Wen reads the forged pages by lamplight, very still.* “It's my handwriting. Better than mine, actually.” *He closes the book.* “Someone wanted my student to watch me die a thief. And you…” *a long look* “…you read it before it was written. Hm. I'm not going to ask. My pulse can't take the answer.”",
      innerThought: "The world wanted to make a villain of me. The man who saved me is the one they call the villain. Hm.",
      rewardInsight: 1,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
    },
    {
      title: "III. Master Against Student",
      chapterTheme: "crisis",
      storyPrompt:
        "The Script reroutes: if Gu Wen won't be exposed, he'll be beaten. It lends Mu Qingyang one more afternoon of borrowed fire, whatever you made of him and his cauldron, and at the Cinnabar Pill Valley contest the boy challenges his old teacher before the crowd. Gu Wen could win. He means to lose gracefully instead, his own choice and a teacher's last lesson. He'll need pills and steady hands either way.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 760,
      reqPills: 2,
      completionReply:
        "*Gu Wen's pill is cleaner, and everyone with eyes knows it. He bows to his student anyway and congratulates him before the whole valley.* *Afterwards, in the clinic:* “The Script wanted me beaten. It got me beaten. It didn't get me disgraced, and it didn't get me dead.” *He meets your eyes.* “And the borrowed fire went out of him the moment he'd won. Whatever you did at the Sanctuary held, Patient. I wanted to see that with my own eyes.”",
      innerThought: "Let the fever run its last. A good doctor knows when. I hope I knew.",
      rewardInsight: 2,
      rewardStones: 250,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Two Old Alchemists",
      chapterTheme: "covenant",
      storyPrompt:
        "There's one wound Gu Wen has never treated. He asks you to bring Shen Lian to the Nine-Tripod Alchemy Hall, whether she has to be fetched from the next room or the far border: neutral ground, two cauldrons, and a bottle of the spirit-ginseng wine they used to steal from their masters.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 260,
      reqResources: { spirit_ginseng: 4 },
      completionReply:
        "*It takes two hours of silence, one shattered cup and Shen Lian calling him 'a sanctimonious mushroom', and then they are laughing, red-eyed, over the wine.* *Gu Wen finds you afterwards on the terrace.* “Twenty years I carried that. You took it off me with a bottle and a room.” *He takes your wrist, out of habit, and then just holds it.* “Your pulse is steady, Patient. Mine is too, now.” *He doesn't let go for a while. It is the first time he has held a wrist without counting.*",
      innerThought: "Honesty was the right medicine. I simply forgot to follow it with kindness. Never again.",
      rewardInsight: 2,
      rewardStones: 310,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_guwen_complete",
    },
  ]),
  milestones: [
    scene("guwen", true, 1, "fun", "Milestone I: Bitter Tea",
      "*He insists his 'restorative brew' is excellent for the meridians. It tastes like a boiled sandal. You drink it without flinching, and he watches with growing suspicion until you finally ask for a second cup out of sheer spite.* “Hm.” *He tastes his own tea for the first time in years, gags, and laughs until he has to sit down.* “Twenty years. Twenty years everyone has lied to me.”",
      "He drank two cups to spare my pride. That's either kindness or madness. Possibly both. Good patient.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("guwen", true, 2, "fun", "Milestone II: Needles and Spears",
      "*He asks for a spar, and arrives with a roll of silver acupuncture needles instead of a sword.* “Field medics fight differently.” *For a quarter-hour he dances around you, pinning sleeve after sleeve to the arena posts, until a needle grazes a pressure point and your arm goes numb. He beams.* “Fourteen points. Most men fall at nine.” *Then he spends the next hour fixing your arm and apologising, very pleased with himself.*",
      "First man who ever laughed when I numbed his arm. Brother material, that.",
      { affection: 3, trust: 2, awe: 2 }),
    scene("guwen", true, 3, "fun", "Milestone III: The Testimony",
      "*Late in the clinic, among drying herbs, he tells you about the tribunal at the Bamboo Sanctuary.* “They asked if she brewed the forbidden elixirs. She had. I said so. They expelled her and she spat at my feet.” *He turns a pestle in his hands.* “I've told myself for twenty years that a healer can't lie. I've never asked whether a healer should have stayed silent.” *He looks at you.* “What would you have done?” *You tell him the truth. He nods slowly, and doesn't look away from it.*",
      "He didn't absolve me. He just stood beside the thing I did. Strange how that helps more.",
      { affection: 3, trust: 3, awe: 1 }),
    scene("guwen", true, 4, "fun", "Milestone IV: An Oath in Ink and Blood",
      "*He brings out his folio, twenty years of hand-annotated cures, and pricks his finger over the last blank page.* “A medic's oath. My blood, my knowledge, my hands. For the patient I choose.” *He offers you the needle.* “Your blood beside mine, and this book is Cloudpeak's. And so am I.” *Your drop joins his on the page. He writes the date beneath it in his neat, cramped hand.*",
      "Swore once to an emperor and broke it. Swore once to a student and he outgrew me. This one I'll keep.",
      { affection: 3, trust: 3, awe: 2 }),
    scene("guwen", true, 5, "elevation", "Milestone V: Physician of the Sworn Hall",
      "*At the ceremony he submits to being crowned Sworn Brother with the patience of a man having a tooth pulled, until Shen Lian shouts from the back, “Smile, you mushroom!”. And he does, helplessly.* *You grip his forearm.* “Brother.” *He takes your pulse, out of habit, and then laughs.* “Steady as a mountain. Of course it is.”",
      "A sect, a brother, an old friend shouting insults at me. The best prescription I've ever been given.",
      { affection: 4, trust: 4, awe: 3, righteous: 3 },
      { elevationRank: "Sworn Brother" }),
  ],
  idleThoughts: [
    "Mu Qingyang sent a letter. Polite. Distant. His handwriting is starting to look like his cauldron's runes.",
    "Yao Ling: still no shoes. I've given up. I've bought her socks instead.",
    "Shen Lian called me a 'sanctimonious mushroom' at breakfast. We're back to normal. Thank Heaven.",
    "The Sovereign's pulse is wrong for his age. I've stopped writing it down. Some charts aren't for archives.",
    "Seventeen outer disciples over-cultivated this week. I'm instituting mandatory naps.",
    "A good doctor knows when to let a fever run. I'm learning the Sovereign does too.",
    "Xiu Yin left a cup of tea on my desk. No note. That's a speech, for her.",
    "Folio entry: ‘Sworn brotherhood: excellent for the heart. Dose: daily.’",
  ],
};

const xuanji: CompanionStoryPack = {
  id: "xuanji",
  age: 230,
  ageText: "Looks 35 · 230 years",
  maturity: "mature",
  nature: "pure",
  chapter: 5,
  bio: "Widowed matriarch of the Bamboo Sanctuary's spirit springs: unhurried, amused, and very hard to fool. She has buried a husband and two generations of friends. She took one look at the Sovereign and asked how old he really is.",
  backstory:
    "Xuan Ji has tended the Sanctuary's springs for two centuries, raising disciples, outliving rivals and burying her husband, the Bamboo Formation Patriarch Song Heng, after the Righteous Alliance executed him three years ago for 'demonic arrays'. He left her one letter, sealed, which she has never been able to open; she raised their granddaughter-in-spirit, Xiu Yin, and quietly kept the springs running while grief settled into her like silt. In the Heavenly Script she is the kindly matron who gifts Mu Qingyang the Spring Heart, the vein that feeds the whole Sanctuary, and then dies gently of 'old wounds' so the young hero can mourn her. She has always been the one who gives things away. When the Sovereign arrives, she sees something none of the young people do: the gentle young master is wearing his face the way she wears hers, over something very old. It's the first time in decades anyone has made her curious.",
  personalityTags: ["Unhurried Matriarch", "Wry Widow", "Sees Through Masks"],
  favoriteThings: ["Centuries-old lotus", "Tea brewed exactly long enough", "Young people who listen"],
  petPeeves: ["Blight poisoners", "Being treated as fragile", "Haste"],
  spicyQuirk:
    "Greets you in loose emerald lounging robes and feeds you warm spirit peach from her own painted fingertips, letting them linger on your lips, then insists, with a perfectly straight face, that it's purely for your meridians.",
  likes: ["xiuyin", "yaoling", "shenlian"],
  dislikes: ["duguxue"],
  relations: [
    { id: "xiuyin", kind: "kin", note: "Raised her from a squalling infant. Still sends soup to the tower every evening." },
    { id: "yaoling", kind: "friend", note: "Two hundred years of trying to make her sit still. No progress." },
    { id: "guwen", kind: "friend", note: "Her favourite physician, because he's the only one who argues with her." },
    { id: "shenlian", kind: "friend", note: "An old drinking companion. They don't discuss what they drink to." },
  ],
  voice:
    "Slow, warm, dryly amused; the patience of someone who has seen every mistake twice. Tea and water metaphors. Calls the Sovereign 'young man' with heavy irony. Tics: pours tea before answering any serious question; 'Mm. We'll see.'; never hurries a sentence.",
  arrivalScene:
    "When Cloudpeak's banners reach the Emerald Bamboo Sanctuary, steam rises from the spirit springs and a woman in emerald silk is already pouring two cups of tea, as if she knew the hour you'd arrive. Matron Xuan Ji looks you over, once, slowly, and smiles. “Sit, young man. Though I suspect you aren't one.” She pushes a cup across. “I am two hundred and thirty years old. You'll tell me your age eventually. They all do, over my tea.”",
  bondQuest: bondQuest("xuanji", "A Letter Left Unopened", "The matron who always gave things away learns to keep something", [
    {
      title: "I. Springwater Carried Uphill",
      chapterTheme: "arrival",
      storyPrompt:
        "Each time she stays at Cloudpeak, Xuan Ji finds she cannot sleep without the sound of water. She proposes, mildly, that Cloudpeak should have a proper spirit spring; she'll guide one up from the Sanctuary vein if you supply jade lotuses to seed it and stones for the channels.",
      reqAffection: 30,
      reqStones: 120,
      reqHerbs: { lotus: 2 },
      completionReply:
        "*The first spring bubbles up beside the Herb Terrace at midnight. She slips off her shoes and sits on its edge, feet in the warm water, and sighs like a woman setting down a very heavy basket.* “There. Now I can hear myself think.” *She pats the stone beside her.* “Sit. You never do.”",
      innerThought: "Two hundred years of springs and none of them was mine. This one feels like it is.",
      rewardInsight: 1,
      rewardStones: 160,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
    },
    {
      title: "II. The Spring Heart",
      chapterTheme: "duty",
      storyPrompt:
        "The Script is not finished with Mu Qingyang, whatever is left of the luck that made him. It sends him to her with shining eyes and a humble bow, exactly as it wrote the scene long ago, to ask for the Spring Heart: the Sanctuary's living vein, to temper his cauldron. For two hundred years Xuan Ji has never refused a guest. She asks you to sit beside her while she does it for the first time. Bring dew grass and spirit ginseng to strengthen the vein afterward.",
      reqAffection: 45,
      reqTrust: 34,
      reqResources: { dew_grass: 8, spirit_ginseng: 4 },
      completionReply:
        "*“No,” she says pleasantly, and pours him tea. The young hero waits for her to soften. She doesn't. When he finally leaves, bewildered, she lets out a long breath and laughs into her sleeve.* “Do you know, that was rather wonderful? I should have tried it a century ago.”",
      innerThought: "The springs feed a thousand people. Not one cauldron. I'm old enough to say so.",
      rewardInsight: 1,
      rewardStones: 210,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "meditation", amount: 70 },
    },
    {
      title: "III. The Tribunal Revisited",
      chapterTheme: "crisis",
      storyPrompt:
        "The Correction comes dressed in white: Righteous Alliance envoys arrive at the Sanctuary to 'reopen' Song Heng's case, and seize his springs as reparation. They bring the same judges, the same verdict and a great deal of righteous steel. Stand with her at the spring gate.",
      reqAffection: 60,
      reqTrust: 48,
      reqStones: 220,
      reqPower: 800,
      completionReply:
        "*When the envoys withdraw (most on foot, two carried), Xuan Ji is still standing at the spring gate, her hand on your arm a little tighter than it needs to be.* “Three years ago I stood here alone and watched them take him.” *Her voice is steady. Her hand is not.* “Thank you for making this time different, young man.”",
      innerThought: "I'm too old to be rescued. Apparently I'm not too old to be stood beside. I'd forgotten the difference.",
      rewardInsight: 2,
      rewardStones: 260,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. The Letter",
      chapterTheme: "covenant",
      storyPrompt:
        "Song Heng's last letter has sat sealed in her sleeve for three years. Tonight she asks you to burn lotus incense with her by the new Cloudpeak spring, and to stay while she reads it.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 280,
      reqIncense: 1,
      completionReply:
        "*She reads it twice, then hands it to you. In a steady old hand: ‘There is a script, my dear. I have read one line of it. They will say I deserved this. Do not mourn me for long. Live loudly; you never have.’* *Xuan Ji folds the letter, and laughs, and cries, and puts her head on your shoulder.* “Live loudly. The old fool. I'll have to start somewhere, won't I?”",
      innerThought: "Two hundred and thirty years of being sensible. Perhaps it's time for a scandal.",
      rewardInsight: 2,
      rewardStones: 320,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_xuanji_complete",
    },
  ]),
  milestones: [
    scene("xuanji", false, 1, "fun", "Milestone I: Asleep at the Spring",
      "*Two days after the new spring rises, you find the Matron asleep on its edge with her feet in the water, an untouched cup at her side: the first time anyone at Cloudpeak has seen her sleep.* *You shoo the cranes off the terrace, keep the pot at temperature, and test the water's heat every hour with your sleeve.* *She wakes at dusk to a fresh pot and a Sect Master wet to the elbow.* “Mm.” *She looks at the pot, then at you.* “Two hundred years of guests, and not one of them ever thought to brew for the brewer.” *She sips.* “Too long by a breath.” *She sips again, and does not complain a second time.*",
      "Too long by a breath. I'll never tell him it was the best cup I've had in three years.",
      { affection: 2, trust: 2, awe: 2 }),
    scene("xuanji", false, 2, "kiss", "Milestone II: Tea Gone Cold",
      "*For once she forgets to pour. You've been talking (about the Script, about Song Heng, about very old things) and the pot has gone cold between you.* “Two centuries,” *she murmurs, “and I let the tea go cold.”* *She rises, rounds the table with unhurried grace, settles herself on your knee as if it were her own cushion, and kisses you, slow, thorough, devastatingly patient, one hand sliding inside your collar to rest over your heart as though taking its measure.* *When she finally draws back, she licks her lower lip thoughtfully.* “Mm. Don't look so surprised, young man. I was married for a hundred and forty years. I know a great many things the young ones haven't thought of yet.” *A wicked glint.* “I may show you some. If you're very good.”",
      "The tea can be reheated. Some things, it turns out, can too. His pulse jumped like a boy's. Delicious.",
      { affection: 3, trust: 2, jealousy: -2 }),
    scene("xuanji", false, 3, "fun", "Milestone III: The Widow's Ring",
      "*At the Cloudpeak spring she pours two cups, lets both go cold, and turns the jade ring on her finger round and round, the way she stirs tea she has no intention of drinking. Then she slides it off and threads it onto a fine chain around her neck.* “He'd laugh at me for waiting this long. He used to say I'd keep a kettle warm for a guest who left last spring.” *She takes your hand and turns it over, studying the lines.* “I'd like to tend something of my own. If you don't object to being a garden.”",
      "Still his. Also free. I didn't know a heart could be both.",
      { affection: 3, trust: 3, jealousy: -2 }),
    scene("xuanji", false, 4, "intimate", "Milestone IV: Warm Spring, Late Hour",
      "*The lanterns around the spring are out but for one. Xuan Ji is already in the water, steam curling around her bare shoulders, her hair loose for the first time anyone at Cloudpeak has seen.* “Come in, young man. The water is exactly the right temperature. I made sure.” *A slow, amused smile when you hesitate.* “I am two hundred and thirty years old and I'm asking very nicely. Don't make me ask twice; it's undignified.” *She rises from the water just far enough to reach your sash, and her fingers undo it with insulting ease.* “Now. Let me show you what two centuries of patience is good for.” *She draws you down into the heat, wraps her arms around your neck, and murmurs something in your ear that no matron of the Sanctuary has any business knowing, let alone saying slowly. The last lantern gutters out on its own.*" + FADE,
      "Live loudly, he said. I may have been a little loud. I find I don't regret it in the least.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("xuanji", false, 5, "elevation", "Milestone V: One Scandal, Allowed",
      "*She comes to the Crimson-Jade Inner Pavilion in the emerald silk, Song Heng's ring on its chain at her throat, and the young concubines go quiet exactly as she promised they would.* *She lets the silence run, savouring it, while you tie the ribbon.* *Then she does something no consort of Cloudpeak has ever done at her own ceremony: she pours the tea herself. One cup for you, one for her, and a third, set at the empty end of the table, for a man who isn't there.* “So he can see,” *she tells the whole hall, quite calmly.* *She drinks hers, and kisses you in front of all of them, unhurried and thorough, until someone at the back begins to applaud.*",
      "Three cups. One for the man who told me to live loudly, one for the man who showed me how, and one for me. I've never poured my own before.",
      { affection: 4, trust: 4, awe: 3, jealousy: -6 },
      { elevationRank: "Imperial Concubine" }),
  ],
  idleThoughts: [
    "Xiu Yin spoke to seven people today. I sent her favourite soup to celebrate.",
    "Yao Ling is barefoot on my spring again. Two hundred years. I've stopped mentioning it.",
    "Mu Qingyang sent flowers. Pretty. Wrong season. He never did listen.",
    "The young man still won't tell me his age. I've narrowed it to 'impolite to ask'.",
    "Shen Lian and I drank to Song Heng tonight. She cried first. I'll never let her forget it.",
    "Two hundred and thirty years, and I've only just learned to say no. Better late.",
    "The new spring sings slightly off-key. I'm fond of it already.",
    "Live loudly. I'm practising. The Inner Pavilion has noticed.",
  ],
};

// =============================================================================================
// CHAPTER 6 — THE FROST CROWN (Frostveil Shattered Star Domain)
// =============================================================================================

const qinshuang: CompanionStoryPack = {
  id: "qinshuang",
  age: 21,
  ageText: "21",
  maturity: "young",
  nature: "pure",
  chapter: 6,
  bio: "Frostveil's loudest thunder-sabre, who has lost forty-one duels to her cousin Qin Haoran and has started to suspect none of them were fair. She came to Cloudpeak to fight the Sovereign. She did not come to like him, and she resents that she does.",
  backstory:
    "Struck by astral thunder at seven, Qin Shuang survived with a lightning-shaped scar down her spine and a sabre arm no Frostveil elder could match, except her cousin Qin Haoran, the clan's golden wanderer. She has fought him forty-one times since they were children; she has lost forty-one times, always to a slip on the ice, a cracked blade, a gust of wind at the wrong moment. The clan calls her the whetstone that sharpens their hero, and they mean it kindly. In the Heavenly Script that is exactly what she is: the loyal cousin who loses every duel and finally dies shielding him at the Frostveil destined duel, so that grief wakes his Frost-Thunder sword intent before the Snow Queen's eyes. She has kept a tally of every 'accident' in a battered notebook, and when Fate Sight shows the Sovereign a red thread tying her sabre to her cousin's luck, he tells her she is not imagining it. She doesn't thank him. She challenges him to a duel instead.",
  personalityTags: ["Thunder Sabre", "Proud Duellist", "Stubborn Heart"],
  favoriteThings: ["A full-strength spar", "Spicy mutton skewers", "Storms over the ice"],
  petPeeves: ["Poison and tricks", "Being told to wait", "'Bad luck' as an excuse"],
  spicyQuirk:
    "Turns scarlet and reaches for her sabre the moment a conversation drifts from tactics to anything softer, then challenges you to spar, because it's the only way she knows to stand that close to you.",
  likes: ["yingxue", "ruoxi", "yanming"],
  dislikes: ["huaqian", "xiewuyou"],
  relations: [
    { id: "ruoxi", kind: "rival", note: "Fourteen duels, seven wins each. The only rivalry she's ever enjoyed losing." },
    { id: "lengshuang", kind: "liege", note: "Her queen. She would die for her, and has been told very coldly not to." },
    { id: "yingxue", kind: "friend", note: "Taught Ying Xue to swear; Ying Xue taught her to track. Both lessons went well." },
  ],
  voice:
    "Loud, blunt, short sentences, battle words for everything. Keeps score aloud. Calls the Sovereign 'you' with a glare, later 'my rival', much later his name said quietly. Tics: ‘Again!’, 'That doesn't count!', counts tallies ('that's forty-two'); goes silent and red when out of her depth.",
  arrivalScene:
    "Thunder cracks over the Mountain Gate on a cloudless day. The girl who blocked your road to Frostveil lands on the broken arch in storm-black leather, sabre already drawn and humming with lightning; she has followed you home to keep count. “You're the one who says my losses weren't my fault.” Qin Shuang points the blade at your heart. “Prove it. Fight me again. If you're lying, I'll know, and I'll still win.”",
  recruitSteps: [
    {
      title: "1. Duel on the Gate Arch",
      desc: "Qin Shuang won't listen to anyone she hasn't crossed blades with. Fight her. Honestly.",
      reqPower: 650,
      dialogueLine:
        "Drawing your blade without hurry: 'One duel. No luck on either side. When your cousin's ice cracks under you, it will be because Heaven pushed, not because you slipped. Watch for it.'",
      replyLine:
        "*Thirty exchanges. On the thirty-first, the stone under her foot shifts, and your hand catches her wrist before she falls, then lets go.* *She stares at the loose stone, then at you, breathing hard.* “…It moved. It moved on its own.” *She sheathes her sabre with a furious snap.* “That doesn't count. Again. Tomorrow.”",
      innerThought: "He saw the stone before it moved. He didn't let me fall. I hate that I'm grateful. Forty-one losses and not one was mine.",
    },
    {
      title: "2. A Bunk Beside the Arena",
      desc: "Give Qin Shuang quarters beside the Celestial Martial Arena and a stipend, so she can train somewhere Heaven isn't rooting for anyone.",
      reqStones: 165,
      dialogueLine:
        "'Stay. Train here. When you're ready, you'll fight your cousin again, and this time I'll tell you where his luck will strike.'",
      replyLine:
        "*She weighs the arena key in her palm like a blade.* “I'm not joining because I like you.” *She tucks it into her armour anyway.* “I'm joining because you're the strongest thing on this mountain, and I'm going to beat you. Got it?”",
      innerThought: "Forty-two. I'm going to win forty-two. And then I'm going to beat him too. Then… we'll see.",
    },
  ],
  bondQuest: bondQuest("qinshuang", "Forty-One Losses", "A whetstone sharpens herself instead", [
    {
      title: "I. The Tally",
      chapterTheme: "arrival",
      storyPrompt:
        "Qin Shuang shows you her battered notebook: forty-one duels, forty-one 'accidents': a cracked sabre, a gust, a bootlace. Her first demand is a sabre that won't crack on cue. Bring cold iron and stones to the Celestial Artifact Forge.",
      reqAffection: 30,
      reqStones: 130,
      reqResources: { cold_iron: 10 },
      completionReply:
        "*She swings the reforged sabre so hard the forge sparks jump.* “Not one hairline. Not one!” *She catches herself grinning at you and scowls instead.* “Doesn't mean anything. Good steel's good steel.” *She sleeps with it under her pillow that night. Ying Xue tells everyone.*",
      innerThought: "First blade anyone ever made me that Heaven can't break. I'm not going to cry over a sabre. I'm not.",
      rewardInsight: 1,
      rewardStones: 170,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "forging", amount: 70 },
    },
    {
      title: "II. Training Against Luck",
      chapterTheme: "duty",
      storyPrompt:
        "The Sovereign teaches her the thing no master ever could: how to feel the moment Heaven leans on a fight. Sparring in thunderstorms with thunder-wood practice blades, she learns to see the 'accident' coming one breath early. She needs shield talismans to survive the lessons.",
      reqAffection: 45,
      reqTrust: 34,
      reqScrolls: { shieldTalisman: 3 },
      reqResources: { thunder_wood: 6 },
      completionReply:
        "*Lightning strikes the arena exactly where her foot would have been, and she's already moved.* “I saw it! I felt it lean!” *She tackles you into the wet sand in pure triumph, then realises she's on top of you, breathless, rain dripping off her nose onto yours.* *She leaps away like you're on fire.* “That was… a grapple. Training. Shut up.”",
      innerThought: "I felt Heaven lean. And then I felt his heartbeat under my hands, and that was much worse.",
      rewardInsight: 1,
      rewardStones: 220,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "tempering", amount: 70 },
    },
    {
      title: "III. The Shield She Was Written to Be",
      chapterTheme: "crisis",
      storyPrompt:
        "The page tries again. The Script lost its duel on the frozen lake, but it never crossed out her line in it: the loyal cousin who dies shielding him so his grief can wake. When Qin Haoran crosses the Frostveil ice field on his way home, an ordinary man or not, Fate Sight shows an avalanche gathering above him and a black thread tightening around Qin Shuang. When the snow moves, she starts to run toward him, out of habit, out of love. You'll need to be strong enough to hold her back, and have pills ready for what comes after.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 1100,
      reqPills: 2,
      completionReply:
        "*Your hand closes on her wrist. She fights you, screaming his name, and then the avalanche simply parts around Qin Haoran, on a scrap of luck the page lent him for the afternoon, and he walks out without a scratch.* *The sabre at her hip stops humming.* “I'd have died. For nothing. He didn't even need me.” *She turns into your chest and shakes, silently, until the thunder in her sabre has gone quiet.* “…Don't let go yet.”",
      innerThought: "My whole life I thought I was his shield. I was his sacrifice. He held my wrist so tightly it bruised. I'm glad.",
      rewardInsight: 2,
      rewardStones: 270,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Forty-Two",
      chapterTheme: "covenant",
      storyPrompt:
        "Qin Shuang challenges Qin Haoran before the whole Frostveil clan: the forty-second duel. Heaven is not finished with him: whatever is left of his own fortune, the Script lends its old darling one more afternoon of gusts and glints to win with. This time the Sovereign stands at the edge of the ring and tells her, quietly, where that luck will strike. Bring starsteel to finish her sabre's guard and stones for the clan witnesses.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 340,
      reqResources: { starsteel: 4 },
      completionReply:
        "*Heaven's gust comes; she's already turned into it. His blade 'happens' to catch the sun; she's already closed her eyes. Her sabre stops a hair from his throat, and the whole clan goes silent.* “Forty-two,” *she says.* *She walks out of the ring, straight past the elders, straight to you, and kisses you hard in front of everyone, then shoves you back, scarlet.* “That was the victory. Don't read into it.”",
      innerThought: "I won. I won! And then I did… that. In front of the elders. I'm going to have to win a lot more to live this down.",
      rewardInsight: 2,
      rewardStones: 340,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_qinshuang_complete",
    },
  ]),
  milestones: [
    scene("qinshuang", false, 1, "fun", "Milestone I: Whoever Breaks It Pays",
      "*Tonight, for the first time, it is your practice blade that snaps. Her sabre catches it square and the wood splits to the hilt, and she stares at the two halves as if they might be lying.* “Frostveil rule,” *she says at last, hoarse.* “Whoever breaks a blade buys supper.” *She checks the grain of the break, twice, for any sign that you let her.* “Against Haoran it was always mine that broke. I've never paid. Not once.” *An hour later she is counting her stipend onto the skewer cart coin by coin, very solemnly, as if it were a temple offering.* *She buys you the spiciest one and pretends she didn't choose it.* “Eat. Don't talk. Tomorrow I'm breaking your real one.” *She doesn't. She also doesn't stop sitting next to you.*",
      "First supper I ever paid for. I checked the wood. He didn't let me. It just broke. I'm keeping the halves.",
      { affection: 2, trust: 2, awe: 2 }),
    scene("qinshuang", false, 2, "kiss", "Milestone II: Pinned",
      "*For the first time ever, she wins a pin: your back in the arena sand, her knee on your chest, her sabre point at your collar, both of you gasping.* “Yield!” *You don't. You just look up at her, smiling, and something in her expression stalls.* “Stop looking at me like that. I said yield…” *She kisses you instead, angry and clumsy and fierce, then scrambles off, grabs her sabre and points it at you from three paces away.* “That never happened! That was a… a feint!”",
      "A feint. I said feint. Nobody believed me. I didn't believe me. Why did he kiss back like that?",
      { affection: 3, trust: 2, awe: 1 }),
    scene("qinshuang", false, 3, "fun", "Milestone III: The Scar Shaped Like Lightning",
      "*After a hard spar she turns her back to you and, without a word, pulls her storm-leather collar down to show the lightning scar branching down her spine.* “You said I'd choose when.” *Her voice is rough.* “I'm choosing. Don't make it a thing.” *A breath.* “You can… look. If you want.” *When your fingertips trace the first branch, she shivers so hard her sabre rattles in its sheath, and doesn't pull away.* “…That's not fair. I can't counter that.”",
      "Nobody's touched it since the healers. His hands were warm. My knees went. I'm never telling him that.",
      { affection: 3, trust: 3, jealousy: -2 }),
    scene("qinshuang", false, 4, "intimate", "Milestone IV: Storm Night",
      "*A thunderstorm rolls over Cloudpeak and she's at your door, soaked, sabre on her back, jaw set like she's walking into a duel.* “I've lost to you a hundred and six times. I'm tired of losing. So I'm not going to fight this.” *She fumbles her armour buckles with shaking fingers; you help, one by one, and each one falls to the floor like a surrendered blade.* “Don't laugh,” *she breathes against your mouth, and you don't; you pull her in by the waist and she gasps, and the next thunderclap swallows everything else.*" + FADE,
      "Morning. Rain's stopped. He's still asleep and I'm still here and nobody won. That's the best result I've ever had.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("qinshuang", false, 5, "elevation", "Milestone V: Equal Blades",
      "*She proposes the way she does everything: in the arena, at sabre-point, in front of the whole sect.* “One duel. If I win, you're mine. If you win…” *she falters, flushes, recovers* “…you're still mine, I just lose face.” *You let the duel run until the sun goes down, and call it a draw. She laughs so hard she drops her sabre, and you slip the twin-lotus ring onto her calloused hand.* “Dao Partner,” *she repeats.* “Equal. Good. I don't want to be anyone's anything unless it's equal.”",
      "A hundred losses, one victory, one draw that counts more than all of them.",
      { affection: 4, trust: 4, awe: 3, jealousy: -6, righteous: 3 },
      { elevationRank: "Dao Partner" }),
  ],
  idleThoughts: [
    "Lost to him again. That's fifty-three. Doesn't count, I had a cramp.",
    "Ying Xue says I talk about him in my sleep. Ying Xue is a liar and a tracker and I hate that those overlap.",
    "Haoran sent a letter: ‘Cousin, come home.’ I used it to light the forge.",
    "Bai Ruoxi beat me today. I laughed. Something's wrong with me. Something good.",
    "He tracked a sabre cut I made three moves before I made it. I want to marry that eye. I mean study it.",
    "Every time I see a storm I think of that night. Training is hard now.",
    "Forty-two. I write it on everything. The quartermaster has complained.",
    "Rival. That's what he is. A rival I kiss. That's a thing. Probably.",
  ],
};

const yingxue: CompanionStoryPack = {
  id: "yingxue",
  age: 26,
  ageText: "26",
  maturity: "prime",
  nature: "grey",
  chapter: 6,
  bio: "A fur-cloaked tomb tracker sworn to the Snow Queen, who has walked out of three star-tombs that killed everyone else. She knows a predator when she smells one, and she smelled the Sovereign from the bottom of the mountain. She liked it.",
  backstory:
    "Ying Xue grew up in a band of tundra rangers who robbed star-tombs for a living; at nineteen, in the deepest of them, she sealed a door on a waking star-beast to save the rest of the band, with her older brother Ying Lu still on the wrong side. She spent the next three years going back into that tomb alone, looking for his bones, eating what she could catch and killing anyone who tried to follow her in; Queen Leng Shuang found her half-dead at the tomb mouth, forgave her what the rangers wouldn't, and took her oath. In those years she also found a sealed inheritance chamber with a name already carved on its door: Qin Haoran. Something in that tomb told her the boy it waited for would get her killed, so she buried it deeper. In the Heavenly Script she is a guide with three lines and a death: she leads Qin Haoran to his inheritance and dies in the trap that lets him escape. She has never cared what is 'right'; she cares who is strongest and who keeps faith. The Sovereign is both, and she knows exactly what he is under the gentle manners. That's what she likes about him.",
  personalityTags: ["Tomb Tracker", "Cold-Blooded Loyal", "Brazier Hoarder"],
  favoriteThings: ["Warm fur cloaks", "Mulled wine", "Fresh tracks in new snow"],
  petPeeves: ["Squeaky boots", "Spoiled aristocrats", "Being told to stay behind"],
  spicyQuirk:
    "Shrugs off her heavy wolf-fur cloak indoors, settles right against your side 'for the warmth', and calmly informs anyone who stares that she's a practical woman and you're the warmest thing in the room.",
  likes: ["lengshuang", "qinshuang", "huaqian"],
  dislikes: ["zhaolinyu"],
  relations: [
    { id: "lengshuang", kind: "liege", note: "Pulled her half-dead out of a tomb mouth and took her oath. Ying Xue would kill a kingdom for her." },
    { id: "qinshuang", kind: "friend", note: "Taught her to track; learned to swear in return. Teases her mercilessly about the Sovereign." },
    { id: "huaqian", kind: "friend", note: "Two killers who recognise each other across a room and simply share the brazier." },
    { id: "zhaolinyu", kind: "rival", note: "The heiress once tried to buy her tomb maps. Ying Xue sent back a map to a bear den." },
  ],
  voice:
    "Terse, dry, practical; dark jokes delivered deadpan. Tracker's vocabulary: wind, spoor, sign, cold. Calls the Sovereign 'Big Cat'. Tics: sniffs the air before answering, 'Wind's turned.', never says thank you; brings you something she killed instead.",
  arrivalScene:
    "Nobody sees her climb the mountain. One moment the Mountain Gate is empty; the next, the ranger who led you down into the Frost Emperor's tomb is crouched on the gatepost in white wolf-fur, amber eyes fixed on you. “Followed your tracks south,” says Ying Xue. “Everyone else here smells like prey. You don't.” She does not mention the tomb, or what knelt in it. She drops down, light as snowfall. “The Queen sent me to look at you. I'm going to tell her you're dangerous. Then I'm going to stay.”",
  recruitSteps: [
    {
      title: "1. Tracks Going South",
      desc: "Ying Xue has followed you up the mountain to take your measure for her queen.",
      dialogueLine:
        "“You buried an inheritance in the third star-tomb, deeper than anyone would dig, because it had Qin Haoran's name on the door. Smart. The page has you dying for it.”",
      replyLine:
        "*Her hand is on her knife before you finish; then, slowly, it isn't.* “Nobody knows that. Not the Queen.” *She sniffs the air, and something in her shoulders loosens.* “…Big Cat. Thought so.” *She sits down beside you, closer than strangers sit.* “Won't ask what knelt to you down there. Tell me what else you know.”",
      innerThought: "Knows my buried secrets and didn't use them as a knife. Bigger predator than me. Safest place in the north is next to him.",
    },
    {
      title: "2. A Brazier of Her Own",
      desc: "Provide a ranger's lodge near the Grand Mountain Gate (thick furs, a deep brazier) and a stipend so Ying Xue scouts for Cloudpeak.",
      reqStones: 160,
      dialogueLine:
        "‘A lodge, a brazier that never goes out, and every road to Cloudpeak is yours to watch. Your oath to the Queen stands.’",
      replyLine:
        "*She lies down in front of the brazier fully clothed and closes her eyes with a sound almost like a purr.* “Never goes out?” *One amber eye opens.* “You'll regret saying that. I'm going to live here now. And on you, when it's cold.”",
      innerThought: "Warm, fed, trusted. In that order, usually. With him I think it might be the other way round.",
    },
  ],
  bondQuest: bondQuest("yingxue", "Bones Under Starlight", "A tracker who sealed one door goes back to open it", [
    {
      title: "I. The Wolf-Pelt Toll",
      chapterTheme: "arrival",
      storyPrompt:
        "Ying Xue's first gift is a warning: frost wolves have been driven south by something waking in the star-tombs. She wants to thin the packs before they reach the Herb Terrace, and she wants the pelts for a proper cloak for you. Bring wolf pelts and stones for her kit.",
      reqAffection: 30,
      reqStones: 120,
      reqResources: { frost_wolf_pelt: 4 },
      completionReply:
        "*She drapes a heavy white cloak over your shoulders, fastens it at your throat, and steps back to look.* “There. Now you look like what you are.” *She doesn't explain. She just smooths the fur once, lingering, and goes to sharpen her knives.*",
      innerThought: "Made it from the pack leader. The biggest one. Only fitting.",
      rewardInsight: 1,
      rewardStones: 170,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "hunting", amount: 70 },
    },
    {
      title: "II. The Inheritance She Buried",
      chapterTheme: "duty",
      storyPrompt:
        "Heaven re-inks Qin Haoran for one more scene: whatever the frozen lake left him, the Script sends him north to win it back with a 'lost inheritance' in the star-tombs, and his party hires a guide. The Script wants it to be her, dying in the trap that lets him escape. She takes the job, and leads them through every wrong tunnel in the north while you walk into the real chamber. Bring beast cores to bribe the tomb wards and stones for the expedition.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 170,
      reqResources: { beast_core: 6 },
      completionReply:
        "*Three days later Qin Haoran's party emerges from an empty burial vault, frostbitten and furious, to find a note in her hand: ‘Too slow.’ The inheritance, a star-iron sword manual, is already in your sleeve.* *Ying Xue licks snow off her lips, eyes glinting.* “Page'll send him back for it. Lucky or not, it'll keep sending him.” *A slow grin.* “Let it. I like leading him in circles, Big Cat.”",
      innerThought: "Heaven keeps driving its buck to the same salt lick. I keep moving the lick. He keeps the antlers.",
      rewardInsight: 1,
      rewardStones: 220,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
    },
    {
      title: "III. The Sealed Door",
      chapterTheme: "crisis",
      storyPrompt:
        "The wolves were fleeing the star-beast she sealed seven years ago; it's waking, and the Correction means to finish the job it started with her brother. Ying Xue asks you to go into the third tomb with her and open the door she closed. Bring shield talismans and all your strength.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 1150,
      reqScrolls: { shieldTalisman: 1 },
      completionReply:
        "*When the star-beast finally falls, she walks past its corpse without a glance to a small heap of bones by the far wall, a ranger's knife still in the hand.* *She kneels.* “Lu. Sorry I was slow.” *She doesn't cry. She just sits there in the dark with her shoulder against yours until the torch burns out, and then a while longer.*",
      innerThought: "Seven years. He waited. And this time I didn't come alone.",
      rewardInsight: 2,
      rewardStones: 270,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Carried Home",
      chapterTheme: "covenant",
      storyPrompt:
        "Ying Xue wants to bury Ying Lu at Cloudpeak, under snow lotus, where she can visit. Queen Leng Shuang comes in person to release half of Ying Xue's oath: 'the other half you may give where you like'. Bring snow lotuses for the grave and stones for the stone.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 320,
      reqResources: { snow_lotus: 2 },
      completionReply:
        "*At the graveside she draws her knife, cuts a lock of her white hair and lays it on the stone: a ranger's vow. Then she turns and kneels at your feet, knife offered hilt-first.* “Half my oath is the Queen's. The other half's yours. Point me at something.” *Her smile is small and fierce and absolutely sincere.* “I'll bring you its heart.”",
      innerThought: "Brother's home. I've got a pack again. The leader's the most dangerous thing in the Nine Provinces. Perfect.",
      rewardInsight: 2,
      rewardStones: 330,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_yingxue_complete",
    },
  ]),
  milestones: [
    scene("yingxue", false, 1, "fun", "Milestone I: Brazier Rules",
      "*She explains the rules of a ranger's brazier: furs off, boots off, nobody talks about the dead, and the warmest body sits in the middle. Then she pushes you into the middle and arranges herself against your side like a cat claiming a sunbeam.* “Rule five: no squirming.” *A junior disciple comes in with the coal scuttle, goes crimson, and backs out. Ying Xue doesn't open her eyes.* “Rule six: nobody else is allowed in.”",
      "Warmest spot in the north. Not giving it up. Not to the princess, the heiress or the queen. Well. Maybe the queen.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("yingxue", false, 2, "kiss", "Milestone II: Fresh Blood, Fresh Snow",
      "*After the hunt, the snow is red and you're both breathing hard, adrenaline still singing. She wipes her knife on her sleeve, looks at you for a long, assessing moment, the way she looks at tracks, then grabs your collar and kisses you, hungry, tasting of cold air and iron.* “Been wanting to do that since the river,” *she says against your mouth.* “Wind's turned, Big Cat. Keep up.”",
      "Some hunters wait for the prey to come close. I've never been patient. Neither has he.",
      { affection: 3, trust: 2, awe: 2 }),
    scene("yingxue", false, 3, "fun", "Milestone III: What the Wind Took",
      "*She slaps her elbow down on the brazier hide and holds up her hand.* “Lu's rule. Arm-wrestle. Lose, try again, lose, buy the drink.” *She loses. She tries again, scowling, and loses again. Then she pours you mulled wine, very correctly, the way a ranger settles a debt.* *Halfway down the cup, unasked, she starts to talk.* “He hid my boots in the snow every morning till I could track them. Took me a whole winter. I was six. Cried every day.” *Sniff.* “Last morning I found them before he finished hiding them. He laughed so hard he fell in a drift.” *She stares into the coals, and for once there is something almost soft at the corner of her mouth.* “First time I've told one where he's laughing.”",
      "Didn't know I still had a story where Lu's alive. The wind took the rest. Not that one. Gave it to him.",
      { affection: 3, trust: 3, awe: 2 }),
    scene("yingxue", false, 4, "intimate", "Milestone IV: Under One Pelt",
      "*A blizzard traps you both in a ranger's hut halfway up the north pass, one pelt, one dying fire.* “Body heat,” *Ying Xue says reasonably, already unlacing her winter silks.* “Ranger survival. Very practical.” *Her eyes, glinting in the firelight, are not being practical at all. She pulls you down under the fur, cold hands sliding beneath your robe, and laughs low in her throat when you shiver.* “Told you I'd be living on you when it got cold…” *The wind howls over the rest.*" + FADE,
      "Blizzard lasted two days. Nobody froze. I'm going to start praying for snow.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("yingxue", false, 5, "elevation", "Milestone V: The Hound of Cloudpeak",
      "*She doesn't want a ring or a ribbon. She wants a collar of black-gold runes, and she kneels for it in the snow outside the Inner Pavilion with her knives laid out before her.* “Everyone in your court thinks you're gentle. Let them.” *Her voice is soft as falling snow.* “I know what you are. Point me at anyone who threatens you (sect, saint or Son of Heaven) and I'll track them to the end of the world.” *When the runes settle at her throat, she smiles like a wolf at a full moon.*",
      "No more choosing between sides of a door. There's only his side. Everything else is prey.",
      { affection: 4, trust: 3, awe: 4, corruption: 4, demon: 2 },
      { elevationRank: "Corrupted Devotee", reqAwe: 50 }),
  ],
  idleThoughts: [
    "Tracked a Tribunal scout to the river. He won't be reporting back. Brought the Sovereign his boots.",
    "Qin Shuang blushed at breakfast. Told her the Sovereign smells like pine. She choked on her rice.",
    "Wind's turned. Something with luck on it is coming north. Good.",
    "Brazier's warm. He's warmer. I've made my peace with that.",
    "The heiress sent me a fur. Fine fur. Burned it. Mine's better.",
    "Lu's grave has fresh lotus on it. I didn't put it there. I know who did.",
    "Qin Haoran's still looking for his inheritance. Let him look. Page keeps sending him north. I keep sending him round in circles.",
    "Everyone says he's gentle. Prey always thinks that, right up until the end.",
  ],
};

const yanfeiyan: CompanionStoryPack = {
  id: "yanfeiyan",
  age: 40,
  ageText: "40",
  maturity: "mature",
  nature: "grey",
  chapter: 6,
  bio: "Marshal of the Northern Iron Legion, which held the Iron Gate for nineteen days on no rations and came out eight hundred men short of three thousand. The Script needs a rebel general for its hero to defeat. Yan Feiyan just needs his men fed.",
  backstory:
    "Yan Feiyan held the Iron Gate against the northern hordes while corrupt ministers in the old Imperial Court sold his grain shipments; for nineteen days he decided, every morning, who ate and who didn't, and he put the sick at the bottom of the list. Three thousand marched north; eight hundred walked out. He led those eight hundred to the ministers' grain city, broke its gates and fed his men, and was declared a traitor for it. Now he camps on Frostveil's frozen border with eight hundred starving veterans and Queen Leng Shuang's patient silence. In the Heavenly Script he is the 'bandit general' Qin Haoran defeats in single combat to win the Snow Queen's favour: his legion scattered, his head on a pike. Fate Sight shows the Sovereign a black thread on the marshal and eight hundred grey ones tied to it. What Yan Feiyan has never told anyone is the name at the bottom of his ration list: a young soldier called Bai Ke, whose older brother carries a gilded spear.",
  personalityTags: ["Starved Marshal", "Iron Discipline", "Gallows Humour"],
  favoriteThings: ["Unbroken battle lines", "A full granary", "Men who come home"],
  petPeeves: ["Backstabbing courtiers", "Food left on a plate", "Wasted lives"],
  spicyQuirk: "Never leaves a grain of rice on his plate and always pockets a dried bun 'for the line'; years later, with full granaries, he still can't stop.",
  likes: ["tieshan", "hanfeng", "lingxiao"],
  dislikes: ["xiewuyou"],
  relations: [
    { id: "tieshan", kind: "sworn", note: "Held the Iron Gate's breach beside him for nineteen days. They don't need to talk about it." },
    { id: "baizhan", kind: "rival", note: "His brother's name is on the ration list Yan Feiyan signed. One day Bai Zhan will read it." },
    { id: "hanfeng", kind: "friend", note: "Both disgraced by the same rotten court. They drink to its eventual collapse." },
    { id: "lengshuang", kind: "liege", note: "Camped his starving legion on her border. She let them live and never said why." },
  ],
  voice:
    "Hoarse, clipped, parade-ground short; counts men, not years; jokes about hunger so no one else has to. Calls the Sovereign 'My Lord' until the oath, then 'Brother'. Tics: ‘Noted, carry on.’, ‘How many?’, always asks if everyone's eaten before he does.",
  arrivalScene:
    "Eight hundred men in rusted crimson stand at parade rest below the Mountain Gate, thin as fence-posts and perfectly in line; the last time you saw them they were eating your rice at Frostveil's border, and their marshal had not eaten at all. He comes forward alone, banner furled, and drops to one knee. “Yan Feiyan, late of the Northern Iron Legion. Traitor, by decree.” His voice is a ruin. “You fed my men before you asked me a single question. I've brought you all eight hundred. I'll fight anyone you name for every one of their dinners.”",
  recruitSteps: [
    {
      title: "1. Eight Hundred at the Gate",
      desc: "The legion you fed at Frostveil's border stands at parade rest below Cloudpeak, still thin. Its marshal asks for nothing for himself.",
      dialogueLine:
        "“Your men eat first, again tonight. Then you and I talk about the ministers who sold your grain, and about the hero who's coming north to put your head on a pike.”",
      replyLine:
        "*He stays kneeling until the first cauldrons of rice reach the front rank. Only then does he stand, and his eyes are wet.* “Nineteen days at that border I prayed for someone to say ‘your men eat first’. You've said it twice.” *A rough laugh.* “Should've prayed to a villain. Noted. Carry on, My Lord.”",
      innerThought: "Didn't ask what I did at the Gate. Didn't ask what I'm worth. Fed my men. That's the only oath I understand.",
    },
    {
      title: "2. Barracks and a Granary",
      desc: "House the Iron Legion's survivors and stock a granary below the Celestial Martial Arena so Yan Feiyan can pledge his banner.",
      reqStones: 175,
      reqHerbs: { grass: 3 },
      dialogueLine:
        "'Barracks for eight hundred and a granary that's never empty. Your banner flies beside mine, not beneath it.'",
      replyLine:
        "*He walks the granary end to end, running his hand along the full sacks, and stops in the middle as if his legs have given out.* “Full.” *He clears his throat hard.* “Right. Legion! Fall in! We've a new lord, and he keeps his promises!” *The roar shakes snow off the eaves.*",
      innerThought: "Eight hundred. All fed. Bai Ke… I couldn't do this for you. I'll do it for everyone else.",
    },
  ],
  bondQuest: bondQuest("yanfeiyan", "Eight Hundred Mouths", "A traitor general, a staged defeat and a list he never burned", [
    {
      title: "I. Rations for the Legion",
      chapterTheme: "arrival",
      storyPrompt:
        "Eight hundred veterans have stomachs shrunk by hunger; Yan Feiyan wants a proper field kitchen and slow, rich broth before he'll let them train. Bring game meat for the cauldrons and stones for the quartermaster.",
      reqAffection: 30,
      reqStones: 140,
      reqResources: { game_meat: 15 },
      completionReply:
        "*He ladles every bowl himself and won't eat until the last man has. Then he sits on an upturned barrel with his own bowl and laughs, hoarse and helpless.* “Forgot what meat tastes like. Tastes like the old days, My Lord. Before.” *He pockets a bun out of habit and looks embarrassed when you notice.*",
      innerThought: "Watched eight hundred men eat until they slept. Best battle I've won in ten years.",
      rewardInsight: 1,
      rewardStones: 180,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "cooking", amount: 70 },
    },
    {
      title: "II. The Rebel the Script Needs",
      chapterTheme: "duty",
      storyPrompt:
        "The Script is not finished with Qin Haoran. It lost him the frozen lake, so it lends him a borrowed scrap of luck and sends him north for its other page: the 'bandit general' he defeats in single combat to win the Snow Queen's favour. You propose a staged defeat: a duel on the border where Yan Feiyan 'falls' to a lucky strike, his legion 'scatters', and eight hundred men quietly reappear at Cloudpeak in new colours. The page gets its scene; you keep an army. Re-arm the legion with cold iron.",
      reqAffection: 45,
      reqTrust: 34,
      reqPower: 1000,
      reqResources: { cold_iron: 12 },
      completionReply:
        "*Qin Haoran rides away with a captured crimson banner and a story the bards will love. At Cloudpeak, Yan Feiyan unfurls the real one.* “Lost on purpose for the first time in my life.” *He grins, gap-toothed.* “The boy fights well. Lucky today, though. Luck that didn't sit on him right, like a borrowed coat.” *He glances at you sidelong.* “You let Heaven have its scene so it stops writing new ones. Cheaper than a war.” *A short bark of a laugh.* “Glad I'm on this side of the field.”",
      innerThought: "My Lord gave Heaven a lost battle to keep. Kept my men. Longer game than any minister I ever served under.",
      rewardInsight: 1,
      rewardStones: 230,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
    },
    {
      title: "III. The Ration List",
      chapterTheme: "crisis",
      storyPrompt:
        "Your Shadow Intelligence Hall turns up the Iron Gate ration list: Yan Feiyan's seal at the top, Bai Ke's name at the bottom. Bai Zhan, Bai Ke's brother and Zhao Linyu's caravan spear, has hunted that list for ten years. Word reaches him wherever he is, and he climbs your stair and walks into the barracks with his spear. The Correction would love for two of your brothers to kill each other. Be there.",
      reqAffection: 60,
      reqTrust: 48,
      reqStones: 260,
      reqPower: 1100,
      completionReply:
        "*Bai Zhan's spear stops at the marshal's throat. Yan Feiyan doesn't move.* “I put the sick last. Your brother was sick. I'd do it again, and I'll dream about it till I die.” *Long silence.* *Bai Zhan grounds his spear.* “Ke wrote you were the only officer who ate last.” *He walks out. The next morning, he's at the legion's breakfast, ladling.* *Yan Feiyan finds you on the wall, voice cracked.* “You could have burned that list. Why didn't you?”",
      innerThought: "He made me face it instead of hiding it. A real lord does that. Gods, it hurt.",
      rewardInsight: 2,
      rewardStones: 280,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. The Banner Rewoven",
      chapterTheme: "covenant",
      storyPrompt:
        "Yan Feiyan wants to reweave the Iron Legion's banner with the names of the 2,200 who didn't walk out, Bai Ke's among them, and raise it over Cloudpeak. Bring beast hide for the banner backing and stones for the weavers.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 340,
      reqResources: { beast_hide: 10 },
      completionReply:
        "*Two thousand two hundred names in crimson thread. Bai Zhan rides up from the caravan road to stitch the last one himself. When the banner rises over the Grand Mountain Gate, eight hundred veterans salute in perfect silence.* *Yan Feiyan turns to you, and for the first time his parade-ground voice fails him entirely.* *He opens his mouth on a word, and closes it again, like a man stopping at a line he hasn't been ordered across.* “…Not yet,” *he manages.* “At the colours. In blood. Properly.”",
      innerThought: "Carried them for ten years alone. Now they fly over a mountain where everyone eats. Rest, lads.",
      rewardInsight: 2,
      rewardStones: 340,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_yanfeiyan_complete",
    },
  ]),
  milestones: [
    scene("yanfeiyan", true, 1, "fun", "Milestone I: The Bun in His Pocket",
      "*At the sect feast you catch him slipping a steamed bun into his sleeve, then another, then a third.* “For the line,” *he mutters, then realises there is no line, there hasn't been for months, and stares at the buns in his hand.* *You pocket one too. He looks at you, then bursts out laughing so hard he has to sit down on the steps.* “Three buns. Eight hundred men in that hall with full bellies, and I'm stocking a wall that fell ten years ago.” *He hands you one back.* “Two of us mad now. Halves the shame.”",
      "He pocketed a bun beside me in front of the whole hall. The legion saw. Nobody's going to mock the habit now.",
      { affection: 2, trust: 2, awe: 1 }),
    scene("yanfeiyan", true, 2, "fun", "Milestone II: Marshal's Spar",
      "*He fights like a man who learned on a battle line: shield-bash, short guard, no flourishes, and absolutely no mercy.* “Fancy footwork gets you killed in a formation!” *You beat him anyway, and he spits blood, wipes his mouth and grins.* “Again. And this time I'm bringing the shield wall.” *He does. Forty veterans and their marshal against one Sovereign, until the whole legion is laughing in the dirt.*",
      "Beat forty of my best and helped every one of them up. That's not a lord. That's a commander.",
      { affection: 3, trust: 2, awe: 3 }),
    scene("yanfeiyan", true, 3, "fun", "Milestone III: Three Thousand Names",
      "*On the anniversary of the Iron Gate, he sits on the wall all night reciting names. You sit with him. Around the twelve-hundredth, his voice gives out, and you keep going from the list in his lap, name after name, until dawn.* *When you finish, he's staring at you.* “No one's ever… finished it with me.” *He scrubs his face with both hands.* “Every year I stop at the sick ones. Couldn't say them.”",
      "He said them for me. Every one. Bai Ke too.",
      { affection: 3, trust: 3, awe: 1 }),
    scene("yanfeiyan", true, 4, "fun", "Milestone IV: Blood on the Banner",
      "*Before the rewoven banner, he cuts his palm and presses it to the crimson cloth.* “Iron Legion oath. Blood on the colours, and the colours never fall.” *You cut yours and press it beside his. He grips your bloody hand in his and doesn't let go.* “Brother. If they starve you, I'll starve beside you. If they come for you, they come through eight hundred.” *The legion behind him roars the oath back.*",
      "Swore to an emperor once. He sold my grain. Swore to this one. He gave me his.",
      { affection: 3, trust: 3, awe: 3 }),
    scene("yanfeiyan", true, 5, "elevation", "Milestone V: Marshal of the Blood Banner",
      "*War drums roll over Cloudpeak as you lay the obsidian commander's cloak across his shoulders.* “Blood Marshal of Cloudpeak. Every army I field marches under your banner.” *Yan Feiyan rises slowly, eight hundred behind him and thousands more in the valley, and his ruined voice carries to the last rank.* “Legion! The Script wrote us as bandits and corpses. Our lord writes us as conquerors.” *The roar that answers shakes snow from every peak in the range.*",
      "Let the Righteous call us monsters. Monsters who eat, march and win. I'll take it.",
      { affection: 4, trust: 3, awe: 4, demon: 3 },
      { elevationRank: "Blood Marshal", reqAwe: 50 }),
  ],
  idleThoughts: [
    "Granary report: full. I check it three times a day. Old habits.",
    "Bai Zhan ladled my rice this morning. Didn't say a word. Best breakfast in ten years.",
    "The boy Qin Haoran is telling every tavern how he slew the bandit general. My men buy him drinks.",
    "Tie Shan would like this place. Too many stairs, though. He hates stairs.",
    "Caught three recruits wasting rice. Made them carry the sacks up the mountain. All of them.",
    "My Lord farms heroes like I farmed millet. Patiently. Then all at once.",
    "Two thousand two hundred names. Still not used to seeing them in the wind.",
    "Pocketed a bun again. There's no line. I'll give it to the cook's kid.",
  ],
};

const lengshuang: CompanionStoryPack = {
  id: "lengshuang",
  age: 32,
  ageText: "32",
  maturity: "prime",
  nature: "pure",
  chapter: 6,
  bio: "The Snow Queen of Frostveil, who took her throne at twenty-two by executing three treacherous uncles. A prophecy says she will yield to a wandering swordsman. She would sooner freeze.",
  backstory:
    "Leng Shuang's uncles raised her on a prophecy: that the Frost Crown would melt for a destined swordsman, and planned to marry her to whichever wanderer fitted it and rule through him; when she discovered their letters, she executed all three in one winter night and crowned herself at dawn. She has ruled for ten years with justice so cold that her court fears her more than the star-beasts; nobody touches her, nobody argues, nobody stays. Her secret is the price of her power: the Frost Heart art she cultivates is slowly freezing her from within, and the court physicians give her perhaps a few decades. In the Heavenly Script her cure and her leash are the same thing: Qin Haoran's yang sword intent, which melts her ice in a destined duel; she is meant to kneel, wed him, and later spend her Frost Heart to save his life. Fate Sight shows the Sovereign that the uncles' letters bore a seal from the Upper Tribunal. When he tells her he knows exactly where Qin Haoran's luck will strike, she does not thank him. She asks, glacially, why she should trust a man who knows too much. She never repeats a question. This one she asks three times, in three seasons, before she stops.",
  personalityTags: ["Glacial Sovereign", "Proud to the Bone", "Buried Hearth"],
  favoriteThings: ["Snowfall silence", "Defiance without insolence", "A hearth no one else sees her sit beside"],
  petPeeves: ["Prophecies", "Flattery", "Hesitation"],
  spicyQuirk:
    "Never takes her gauntlets off before anyone (in Frostveil a bared hand is very nearly a marriage vow), but in private she hooks one starsteel finger through yours and leaves it there until the metal has drunk your warmth, and she knows you know what it costs her not to take it off.",
  likes: ["yingxue", "qinshuang", "ruoxi"],
  dislikes: ["fengling", "liuqing"],
  relations: [
    { id: "yingxue", kind: "liege", note: "Dragged her half-dead from a tomb mouth and took her oath. The only subject who teases her." },
    { id: "qinshuang", kind: "liege", note: "Her loudest vanguard. The Queen has ordered her not to die for anyone, and means it." },
    { id: "fengling", kind: "rival", note: "The War-Queen of the Ashen Wastes has probed her border three times. Three times she has been frozen out." },
    { id: "ruoxi", kind: "friend", note: "Another Frostveil heiress betrayed by her elders. The Queen sees herself at nineteen, and is gentler than usual." },
  ],
  voice:
    "Formal, spare, glacial; long silences used as weapons. Uses the royal 'We' and drops to 'I' only when something gets through. Snow, silence and blade metaphors. Tics: ‘That is all.’ as dismissal; begins ‘Kneel…’ at people and stops herself around the Sovereign; never repeats a question.",
  arrivalScene:
    "When Cloudpeak's banners reach the Frostveil Shattered Star Domain, the gates of the Frozen Citadel open without a herald. Queen Leng Shuang sits her ice throne alone, silver crown, white gauntlets, eyes like the inside of a glacier. “They say you know where the destined swordsman's luck will fall.” The silence stretches long enough to freeze breath. “Everyone who has ever told Us Our fate has died at Our hand. Speak carefully, Sovereign.”",
  bondQuest: bondQuest("lengshuang", "A Crown That Does Not Freeze", "The Snow Queen learns that warmth is not surrender", [
    {
      title: "I. The Frost Heart",
      chapterTheme: "arrival",
      storyPrompt:
        "Now that she is sworn to you, the Queen tells you what her physicians whisper: the Frost Heart art is freezing her meridians, and the only cure the old texts name is a destined yang sword intent, the kind Heaven gave Qin Haoran to melt her with. She refuses that cure, whoever carries it now. She'll accept frost lotuses to slow the cold while you find another.",
      reqAffection: 30,
      reqStones: 180,
      reqResources: { frost_lotus: 4 },
      completionReply:
        "*She drinks the frost-lotus draught without flinching and sets the cup down.* “The cold has slowed.” *The water clock behind the throne drips four times before she goes on; you have learned that she counts them.* “We have told no one else this. Not Ying Xue. Not Our physicians' families.” *Her gauntleted hand rests briefly on yours, and withdraws.* “Do not make Us regret it. That is all.”",
      innerThought: "I told him I am dying. He didn't flinch, didn't pity me. He only asked how long, and started counting. Like an ally.",
      rewardInsight: 1,
      rewardStones: 220,
      affGain: 6,
      trustGain: 5,
      aweGain: 2,
      xpBonus: { skill: "meditation", amount: 70 },
    },
    {
      title: "II. The Uncles' Letters",
      chapterTheme: "duty",
      storyPrompt:
        "In a sealed vault beneath the Frozen Citadel lie the letters she found the night she executed her uncles. She has never been able to read the cipher on their seals. Gu Qingcheng's cipher ledgers could. Bring spirit ink and stones for the decoding.",
      reqAffection: 45,
      reqTrust: 34,
      reqStones: 220,
      reqResources: { spirit_ink: 8 },
      completionReply:
        "*The cipher unfolds: Upper Tribunal seals. Cardinal Yin's hand. ‘The swordsman will come; ensure the girl is ready to kneel.’* *The Queen reads it once. Frost spreads across the vault floor from her boots.* “Ten years We wondered if We killed them too quickly.” *She looks up at you, and her voice drops to an 'I'.* “I wasn't wrong. I wasn't mad. Someone wrote me.”",
      innerThought: "Three uncles were only the hands. Now I know the name of the head. Cardinal Yin, I will be patient.",
      rewardInsight: 1,
      rewardStones: 260,
      affGain: 6,
      trustGain: 5,
      aweGain: 3,
      xpBonus: { skill: "scribing", amount: 70 },
    },
    {
      title: "III. Banners on the Border",
      chapterTheme: "crisis",
      storyPrompt:
        "With the Queen away on a visit to Cloudpeak, War-Queen Feng Ling's banners cross the Frostveil border for the fourth time, and the Correction makes sure the Citadel's ice walls crack 'by chance' the same night. The Queen will not ask for help. Go anyway, with shield talismans.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 1300,
      reqScrolls: { shieldTalisman: 3 },
      completionReply:
        "*When Feng Ling's last banner withdraws south, the Queen stands on the broken wall beside you, crown askew, breath steaming.* “We did not ask for you.” *You agree. Below the wall a broken icicle finishes falling, and she watches it all the way down.* “…I would have. If I knew how.” *She doesn't look at you. Her gauntleted fingers find yours on the battlement and stay there.*",
      innerThought: "He came without being asked and left without being thanked. My uncles came when they wanted something. I did not know there was another reason to come.",
      rewardInsight: 2,
      rewardStones: 300,
      affGain: 6,
      trustGain: 6,
      aweGain: 4,
    },
    {
      title: "IV. Warm Hands",
      chapterTheme: "covenant",
      storyPrompt:
        "You have found the other cure: not a destined sword, but a meridian-binding rite: two cultivators of matched strength circulating qi together until the Frost Heart learns warmth without breaking. It requires snow lotuses, a great many stones, and a queen willing to let someone that close. She takes three days to answer. She says yes.",
      reqAffection: 75,
      reqTrust: 60,
      reqStones: 380,
      reqResources: { snow_lotus: 3 },
      completionReply:
        "*Dawn. The rite is done. The Queen sits by the hearth in the warm room with both gauntlets off, turning her bare hands in the firelight: pink, warm, alive.* “Warm,” *she says, as if naming a new star.* “Ten years they have been ice.” *She lays her palm against your cheek and frowns at it.* “I cannot feel you yet. Only the heat. The physicians say the fingertips come last, if they come.” *She does not take her hand away.* “Let them take their time. The prophecy was wrong. I did not yield to anyone. I chose.”",
      innerThought: "Not melted. Not conquered. Warm. The Script never had a word for that.",
      rewardInsight: 2,
      rewardStones: 380,
      affGain: 7,
      trustGain: 6,
      aweGain: 4,
      setFlag: "bond_lengshuang_complete",
    },
  ]),
  milestones: [
    scene("lengshuang", false, 1, "fun", "Milestone I: An Audience Without Courtiers",
      "*She dismisses her court and sits in silence, testing you. Ministers break in minutes; envoys babble; Qin Haoran once recited poetry. You simply sit and drink your tea. An hour passes. The Queen's eyes narrow.* “You are not uncomfortable.” *You tell her the silence is the most honest thing in the Citadel. A pause, then, so faint you might have imagined it, the corner of her mouth moves.* “…Impertinent. You may return tomorrow. That is all.”",
      "He out-waited me. Ministers last minutes; my uncles lasted a quarter-hour, and then they were dead. He finished his tea and poured another. I am… irritated. I will see him tomorrow to be irritated again.",
      { affection: 1, trust: 2, awe: 3 }),
    scene("lengshuang", false, 2, "kiss", "Milestone II: The Gauntlet",
      "*On the ice terrace, after a spar that left frost in your hair, she holds out her gauntleted hand, staring straight ahead.* “Our fingers are cold. You will warm them.” *It isn't a request. You take the white starsteel between your palms and breathe on it until it fogs, and the Queen of Frostveil stops breathing.* *When you lift it and press your lips to the cold metal over her knuckles, she turns, seizes your collar with her gauntleted hand, and kisses you, hard, cold, imperious, over almost before it starts.* “…That is all,” *she says, and walks away very fast.*",
      "I kissed him. I commanded myself not to and I did it anyway. I have executed men for less disobedience.",
      { affection: 3, trust: 2, awe: 2 }),
    scene("lengshuang", false, 3, "fun", "Milestone III: Thirty-One Drafts",
      "*A royal summons comes on your breakfast tray, sealed in blue wax: the Queen of Frostveil requires the Sovereign of Cloudpeak in the throne room at noon, on a matter of state.* *At noon the throne room is empty but for her. She holds out a single sheet and looks at the far wall.* *It is not a summons. In her stiff, perfect court hand it says: ‘We do not know how to ask. We are asking. Stay for the Frost Festival.’ Beneath it, smaller, in the same hand grown young: ‘Please.’* *The brazier behind the throne is full of ash and half-burnt seals.* “Thirty-one,” *she says.* “The first thirty were orders.” *You say yes. The corner of her mouth moves, and stays moved.* “…Good. That is all.” *She does not dismiss you. Neither of you notices for an hour.*",
      "Thirty-one drafts for a word I said every day as a girl. He said yes before I had finished being afraid.",
      { affection: 3, trust: 4, jealousy: -2 }),
    scene("lengshuang", false, 4, "intimate", "Milestone IV: The Hearth in the Ice Palace",
      "*She leads you by the hand back to the warm room behind the throne, where she once gave you that hand by the fire, and stands before the hearth, crown off, unfastening her silver mantle with steady, deliberate fingers.* “Ten years no one has dared touch me. You have had my hand.” *The mantle falls. Her eyes, firelit, are not cold at all.* “We command you to dare the rest.” *Then, softer, the 'I' slipping through:* “Please.” *You cross the room. The frost on the window melts, drop by drop, as the fire burns low.*" + FADE,
      "I woke warm. I lay still so as not to wake him and simply felt it. Warm. I may never get up again.",
      { affection: 3, trust: 3, jealousy: -4 },
      { isFadeToBlack: true }),
    scene("lengshuang", false, 5, "elevation", "Milestone V: Two Thrones, One Winter",
      "*Before her assembled court and the Cloudpeak delegation, the Queen of Frostveil descends from her ice throne, the first time in ten years, and stops before you, as an equal, on level ground.* “The prophecy said We would yield to a destined swordsman. We yield to no one.” *She does not bare her hands: a Queen of Frostveil bares them only to make a vow, and she makes hers where she chooses, not where a court expects it.* *She takes your hands in her gauntleted ones instead, and holds them until the white starsteel is warm enough that the front row can see it fog.* “I choose. Dao Partner: my equal in all things. That is all.” *Her court, as one, forgets to breathe.*",
      "Let the bards write I melted. I did not melt. I caught fire, and I chose the match.",
      { affection: 4, trust: 4, awe: 3, jealousy: -6, righteous: 3 },
      { elevationRank: "Dao Partner" }),
  ],
  idleThoughts: [
    "Qin Haoran has written a poem about Our 'icy beauty'. We have had it framed in the privy.",
    "Ying Xue says the Sovereign brings out a softness in Us. Ying Xue is on latrine patrol this week.",
    "The Frost Heart is quieter today. My fingers are warm. I keep checking.",
    "Feng Ling has sent a challenge. How tedious. How satisfying it will be to answer.",
    "Cardinal Yin. We say the name each morning, so as not to forget it.",
    "He did not kneel when he met Us. We have decided this was correct.",
    "Qin Shuang won her forty-second duel. We had the bells rung. She cried. We did not. Much.",
    "My hands were warm at dinner, under the gauntlets. I kept closing them to be sure. The court thought I was angry.",
  ],
};

export const PACKS: CompanionStoryPack[] = [
  zhaolinyu,
  liuqing,
  baizhan,
  fengzhi,
  yaoling,
  xiuyin,
  guwen,
  xuanji,
  qinshuang,
  yingxue,
  yanfeiyan,
  lengshuang,
];
