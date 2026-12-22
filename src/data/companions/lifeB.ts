// "Life together" conversations B (after her final bond scene / wedding): the Jade Metropolis (Ch4),
// Bamboo Sanctuary (Ch5) and Frostveil (Ch6) casts. See docs/COMPANION_FRAMEWORK.md §10.
//
// Ten talks per companion, `kind: "life"`, played in order after her main ten talks. life01 opens after the fifth
// milestone (`minMilestones: 5`; a wedded domain maiden counts as five); every later talk follows the previous one
// after a real-time rest (`restHours`), and some also wait for a late main-story chapter (8–12).
// Women: life as the Sovereign's Dao Partner / concubine / devotee. Men: sworn-brother life (never romance).
// Flags set here are prefixed `<id>_life_`; options also read tier-1 flags (talksB.ts), court and main-story flags.
// Domain sovereigns (fengzhi, xuanji, lengshuang) use `recruited: false`, and read `pact_<id>` / `wed_<id>`.
import type { CompanionTalk, TalkStage } from "../../types/companionStory";
import type { DialogueOption, DialogueTone } from "../../types/game";

type Deltas = NonNullable<DialogueOption["deltas"]>;
type Extra = Pick<DialogueOption, "req" | "setFlag" | "isFadeToBlack">;

/** One player option: tone, short label, what you say, the reply, her/his private thought, deltas, extras. */
function o(
  tone: DialogueTone,
  label: string,
  prompt: string,
  localReply: string,
  localThought: string,
  deltas: Deltas,
  extra: Extra = {}
): DialogueOption {
  return { tone, label, prompt, localReply, localThought, deltas, ...extra };
}

/** Same, ending in a cut-away (steamy scenes stop at the explicit moment). */
function fade(
  tone: DialogueTone,
  label: string,
  prompt: string,
  localReply: string,
  localThought: string,
  deltas: Deltas,
  extra: Omit<Extra, "isFadeToBlack"> = {}
): DialogueOption {
  return o(tone, label, prompt, localReply, localThought, deltas, { ...extra, isFadeToBlack: true });
}

/** One stage: narration, then the options. */
function S(narrative: string, ...options: DialogueOption[]): TalkStage {
  return { narrative, options };
}

/** A whole life talk. Option ids are generated as `${talkId}_s${stage}${a|b|c|d|e}`. */
function life(
  id: string,
  title: string,
  unlock: CompanionTalk["unlock"],
  conclusion: string,
  ...stages: [TalkStage, TalkStage, TalkStage]
): CompanionTalk {
  return {
    id,
    title,
    kind: "life",
    unlock,
    conclusion,
    stages: stages.map((s, si) => ({
      narrative: s.narrative,
      options: s.options.map((op, oi) => ({ id: `${id}_s${si + 1}${"abcdefgh"[oi]}`, ...op })),
    })) as [TalkStage, TalkStage, TalkStage],
  };
}

// =============================================================================================
// ZHAO LINYU — Imperial Concubine. Household accounts, a tolerance fee, a great-aunt, a bank.
// Sets: zhaolinyu_life_joint_purse / _two_purses (01) · _bridge_dinner / _bridge_refused (02) ·
// _aunt_spared / _aunt_foreclosed (04) · _silver_hunted / _silver_closed (05) · _bank_fair / _bank_leash (08)
// =============================================================================================

const zhaolinyu: CompanionTalk[] = [
  life(
    "zhaolinyu_life01",
    "Household Accounts",
    { minMilestones: 5, restHours: 24 },
    "Linyu took over the Inner Pavilion's household accounts before breakfast and settled the question of the purse before lunch. She ate most of your breakfast.",
    S(
      `*The morning after the seal, you wake in the Crimson-Jade Inner Pavilion to the sound of an abacus. Linyu sits cross-legged at the foot of the bed in your outer robe, a ledger on her knees.* “Good morning. You breathe eleven times a minute asleep. I've decided that's acceptable.” *Click.* “I've also costed breakfast. Yours is subsidised. Mine isn't, because I'm eating it off your plate.”`,
      o("charm", "Offer to pay for breakfast in kisses", "Put breakfast on my account. I'll settle it now, in the usual currency.",
        `*She lets you collect her by the collar of your own robe and kisses you back, then writes something down.* “Three. And a half; the half was interrupted.” *Click.* “You're running a deficit before you've even had tea.”`,
        "He pays on the spot. Nobody pays on the spot. I'm going to be ruined by this man, beautifully.", { affection: 3 }),
      o("noble", "Ask when she last had a morning off", "When did you last have a morning you didn't put a price on?",
        `*The abacus stops.* “The spring before Father died. I was nineteen. He made dumplings badly and we ate them in the counting room.” *She looks down at the ledger.* “…This is the first one since. I'm pricing it out of nerves.”`,
        "He asked about the morning instead of the money. I almost told him everything before I'd brushed my hair.", { trust: 3, affection: 1 }),
      o("villain", "Ask what rent she'll pay for the robe", "You're wearing my robe. I'll need to name the rent.",
        `*She draws it tighter, delighted.* “Possession is nine-tenths of the contract, Sovereign. Sue me.” *Lower:* “Or come and take it back. I'll make you work for every fold.”`,
        "He haggles in bed. Good. I'd have been bored otherwise.", { awe: 2, affection: 2 })
    ),
    S(
      `*She turns the ledger round: a new book bound in red, 'Household of the Sovereign: Inner Accounts'. Columns for silk, tea, rice, lamp oil, and one headed 'Sundries (Him)'.* “Every consort brings a dowry. Mine is competence. This Pavilion has been run like a bathhouse.” *She taps a figure.* “Someone has been ordering spirit peaches by the cartload.”`,
      o("charm", "Confess the peaches were bribes for peace", "The peaches buy peace in the Pavilion. Cheapest treaty in the provinces.",
        `“Bribes are a line item.” *She writes 'Diplomacy (fruit)' with a perfectly straight face.* “Noted. I'll negotiate a bulk rate with the Herb Terrace. You're overpaying for harmony.”`,
        "He bribes his own court with fruit. Somebody has to run this place properly, and it's going to be me.", { affection: 2, awe: 1 }),
      o("noble", "Hand her the Pavilion's keys outright", "The keys are yours. Run the household as you see fit. I'll only ask for the reports.",
        `*She weighs the ring of keys in her palm as if it were gold bullion.* “Outright.” *Her voice goes small for one breath.* “You've no idea what you've just given a woman like me.” *Then, brisk:* “Monthly reports. Gold-edged. You'll read line six.”`,
        "The keys to his house. Father never gave Mother the keys to anything.", { trust: 3, affection: 2 }),
      o("villain", "Tell her to trim the others' budgets, not mine", "Trim wherever you like. Just not my sundries, and not yours.",
        `*Slow smile.* “Oh, I like you very much this morning.” *She draws a neat red line through someone's silk allowance without saying whose.* “Favouritism is a cost too. I'll charge it to the right account.”`,
        "He handed me a knife and pointed at the household. I shouldn't be this pleased.", { affection: 2, awe: 1, corruption: 2 })
    ),
    S(
      `*She closes the red book.* “Last question, then you may dress, though I'd rather you didn't.” *She smooths the cover.* “Our purses. One, or two? Father kept Mother's silver in a separate chest 'so she'd never have to ask'. She never asked. She also never spent a coin of it.” *Very quietly:* “I don't know which of them was right.”`,
      o("intimate", "One purse. I'll ask you, and you'll ask me", "One purse. When I spend, I'll ask you. When you spend, you'll ask me. That's the whole contract.",
        `*She weighs you the way she weighs an unopened lot.* “Both of us ask.” *She writes it on the inside cover in small, careful characters and signs beneath.* “That's the most expensive clause I've ever agreed to. Asking.”`,
        "One purse. If he breaks it, I'll know exactly how much it cost me.", { trust: 3, affection: 3 }, { setFlag: "zhaolinyu_life_joint_purse" }),
      o("noble", "Two chests, and both keys to you", "Two chests. Yours stays yours, and you hold the key to mine as well.",
        `*She stares at you.* “That's not a marriage, that's a vault with a husband attached.” *A laugh breaks out of her.* “…It's perfect. Mother would have loved it. She'd have spent all of yours first.”`,
        "Both keys. He's not afraid of what I'd do with them. That's either trust or madness, and I'll take either.", { trust: 2, affection: 2 }, { setFlag: "zhaolinyu_life_two_purses" }),
      o("charm", "Keep the Ledger in the same chest. Ours", "One purse, and the Ledger of Impossible Luck goes in the chest beside it. Ours, as we agreed.",
        `*Her hand goes to her sleeve where the book lives.* “Beside the silver.” *She nods once, short and sincere.* “Then everything I've got that matters is in one place. Don't make me regret the locksmith.”`,
        "Father's book and my silver and his name on the same lid. I'm going to cry and bill him for it.", { trust: 2, affection: 3 }, { req: { flag: "zhaolinyu_ledger_private" }, setFlag: "zhaolinyu_life_joint_purse" })
    )
  ),

  life(
    "zhaolinyu_life02",
    "The Tolerance Fee",
    { afterTalk: "zhaolinyu_life01", restHours: 36 },
    "Linyu's Tolerance Fee is the talk of the Inner Pavilion. Feng Zhi's answer is the talk of the Metropolis.",
    S(
      `*A gold-edged invoice has been nailed, nailed, to the Inner Pavilion's noticeboard: ‘Fees for Tolerance, Quarter One.’ Below it, a list of sums in Linyu's immaculate hand. Several women of your court are reading it, and none of them are laughing.* *Linyu walks past with her abacus and does not slow down.* “Clause nine. You signed it.”`,
      o("noble", "Take it down. Our contract is between us", "Take it down, Linyu. What you and I signed is between us, not the noticeboard.",
        `*Her jaw sets. Then, slowly, she pulls the nail out herself.* “Fine. Private billing.” *She folds the invoice into her sleeve.* “I'll send them individually. In envelopes. With seals.” *A pause.* “…You're right, which is annoying.”`,
        "He corrected me in front of nobody. That's the only reason I can stand it.", { trust: 2, affection: 1 }),
      o("charm", "Ask whose fee is the highest", "Out of professional curiosity, whose fee is the largest?",
        `“The princess's. Double, as agreed.” *Click.* “She hasn't paid. She sent a decree informing me that fees are a form of taxation and taxation is her prerogative.” *Her eyes gleam.* “She's wrong. I'm going to enjoy proving it.”`,
        "He asked the right question. Of course he did. He wants to watch two queens fight over him.", { affection: 2, awe: 1 }),
      o("villain", "Suggest she add late fees", "You've forgotten the penalty for late payment.",
        `*She stops dead, turns, and looks at you with naked adoration.* “Compounding,” *she breathes, already writing.* “Weekly. With a surcharge for sarcasm.” *She nails the amendment up beside the original.*`,
        "He made it worse. He made it so much better.", { affection: 2, awe: 1, corruption: 1 })
    ),
    S(
      `*Later, in her counting room, the mask slips.* “They looked at me like a merchant's daughter who wandered into the wrong hall.” *Click, too hard.* “I am a merchant's daughter. I'm also the only one of them who knows what this Pavilion costs to heat.” *A pause.* “…Some of them are kind to me. That's worse. I don't know how to bill kindness.”`,
      o("intimate", "Kindness isn't a debt. You don't owe it back", "Kindness isn't a loan, Linyu. You don't owe it back. You just get to keep it.",
        `*She stares at the abacus as if it has betrayed her.* “Keep it.” *Her voice is short.* “That's not how anything works.” *A long breath.* “…I'll try. I'll be bad at it. Don't watch.”`,
        "Nothing for free. That's what Father's creditors taught me. He keeps trying to unteach it.", { trust: 3, affection: 2 }),
      o("noble", "Invite one of them to tea. Start with Liu Qing", "Start small. Invite one of them to tea. Liu Qing pays on time; she'll understand a ledger.",
        `“Liu Qing.” *She considers it like a promising investment.* “She bought her own freedom. She'd understand the fee.” *A rueful smile.* “She'd probably negotiate it down. I'd let her. Once.”`,
        "Tea with a friend, as an equal, in this house. I'd forgotten that was a thing one could buy.", { affection: 2, trust: 1 }),
      o("villain", "Then let them fear your books instead", "If they won't respect the merchant's daughter, let them fear her ledgers.",
        `*Her smile sharpens to a point.* “Every one of them has a debt somewhere. I know where most of them are.” *She snaps the abacus straight.* “I won't call them in. I'll just let them know I could.”`,
        "He'd rather I was feared than lonely. So would I, if I'm honest.", { awe: 2, corruption: 2 }, { req: { flag: "zhaolinyu_feud_fed" } })
    ),
    S(
      `*A messenger arrives in the Emerald Spire's colours. Linyu reads the jade paper, stops moving, then reads it aloud:* “'It is decreed that the Princess will pay the Concubine's fee in full, in person, over dinner, on the Pearl Bridge. The Princess will choose the wine.'” *She lowers it.* “The bridge neither of us has crossed in six years. What do I do?”`,
      o("noble", "Go. Bring white chrysanthemums, with a card", "Go. Bring her white chrysanthemums, the flowers she sent your father, and this time sign the card.",
        `*All the colour leaves her face, then comes back at once.* “With a card.” *No bead clicks.* “…'Thank you. Late.' That's what I'll write. Two words. It took me ten years to find them.”`,
        "He remembered the flowers. I told him once. He remembered.", { trust: 2, affection: 2, righteous: 1 }, { setFlag: "zhaolinyu_life_bridge_dinner" }),
      o("charm", "Go, and haggle her over the wine", "Go. And don't let her choose the wine without a fight.",
        `“She'll pick the Imperial Plum. Sixty years old, pretentious, overpriced.” *Click.* “I'll bring a southern red that costs a tenth and tastes twice as good, and we'll argue until midnight.” *She is smiling.* “Like girls at the governor's lessons.”`,
        "He knows I can't be kind to her. He told me how to fight her nicely instead.", { affection: 3 }, { setFlag: "zhaolinyu_life_bridge_dinner" }),
      o("villain", "Send your regrets. Let her wait on the bridge", "Send your regrets. Let a princess stand alone on a bridge for once.",
        `*Her eyes glitter.* “She'll be there an hour before she understands.” *She writes the refusal in her best hand, then hesitates with the seal raised.* “…It's petty.” *She presses it anyway.* “I'm allowed one petty thing a year. This is it.”`,
        "He'd keep the city at war if it amused him. I don't hate that I'm amused too.", { awe: 2, affection: 1, corruption: 1 }, { setFlag: "zhaolinyu_life_bridge_refused" }),
      o("intimate", "She's answering the letter you wrote her", "She's answering the letter you wrote her on my advice. Go and hear the rest of it.",
        `*Linyu presses the jade paper flat against her chest.* “She kept it.” *A breath.* “She kept the letter, and now she's choosing the wine.” *She stands, decisive.* “Find me the green silk. She hates the green silk. It'll give us something to talk about.”`,
        "Peace, he said, months ago. I didn't think it would take. It took.", { trust: 2, affection: 3 }, { req: { flag: "zhaolinyu_truce_urged" }, setFlag: "zhaolinyu_life_bridge_dinner" })
    )
  ),

  life(
    "zhaolinyu_life03",
    "An Audit After Dark",
    { afterTalk: "zhaolinyu_life02", restHours: 30 },
    "The audit ran until dawn. Linyu's report is one page long and she won't let anyone read it.",
    S(
      `*A sealed notice under your door: 'Annual audit of the Sovereign's person. The auditor will receive you at the second watch. Discrepancies will be examined closely.' It's signed with an abacus bead pressed into red wax.*`,
      o("charm", "Reply that your books are cooked", "Send a reply: 'The auditor should know the Sovereign's books are thoroughly cooked.'",
        `*Her answer comes back within the hour, one line: ‘Then I shall have to inspect everything.’ The bead in the wax has been pressed so hard it cracked.*`,
        "He confessed to fraud in writing. I'm going to frame it. After.", { affection: 2 }),
      o("intimate", "Arrive early and wait in her chair", "Go early, and sit in her counting-room chair as if you'd always been there.",
        `*She stops in the doorway at the second watch, sees you in her chair, and leans on the frame.* “That chair cost more than your first sect hall.” *Her voice has gone low.* “Don't get up.”`,
        "He was in my chair. Waiting. In my room. I need a moment.", { affection: 3 }),
      o("villain", "Serve her a counter-audit", "Send a counter-notice: the Sovereign will audit the auditor first, at his pavilion.",
        `*She arrives at your door at the second watch, with your counter-notice pinned to her sleeve like a medal.* “Jurisdiction,” *she says,* “is mine. I checked the charter. Twice.” *She shuts the door behind her with her heel.* “Argue.”`,
        "He tried to take the audit from me. I walked straight into his house to fight about it. I see what he did.", { awe: 2, affection: 2 })
    ),
    S(
      `*One lamp. Linyu wears an auditor's dark robe buttoned to the throat and carries a jeweller's loupe.* “Item. One sovereign, slightly used.” *She circles you, unhurried, and unfastens your sash with two fingers, like turning a ledger page.* “Item. Shoulders. Overvalued by the provinces, undervalued by you.” *The loupe touches your collarbone.* “I'll need to see the rest of the inventory.”`,
      o("intimate", "Let her take inventory, slowly", "Stand still and let the auditor work.",
        `*She works.* *Every item is named aloud, in a voice that gets lower and less steady, until somewhere around 'item, the small of the back' she loses count and doesn't seem to care.*`,
        "I've counted treasure for ten years. Nothing ever counted back.", { affection: 3 }),
      o("charm", "Insist the auditor be audited too", "Fair is fair. The auditor's own accounts are subject to review.",
        `*She laughs, and undoes the top button of the dark robe herself.* “Item,” *she says, holding your eyes,* “one auditor. Previously sold.” *Another button.* “Inspect at your leisure. I'll be timing you.”`,
        "He wanted to see my books too. Of course he did. I opened them.", { affection: 3, awe: 1 }),
      o("villain", "Take the loupe and turn it on her", "Take the loupe from her fingers, and begin your own appraisal.",
        `*Her breath catches as the loupe slips from her hand to yours.* “Insolent.” *But she tips her chin up for the examination.* “Flawless,” *she whispers when you tell her what you see.* “That's the only answer I'll accept.”`,
        "He took my instrument and made me the lot. I've never been so happy to be priced.", { affection: 2, awe: 2, corruption: 1 })
    ),
    S(
      `*Somewhere along the way the auditor's robe has ended up on the abacus, and the abacus on the floor. She's on the desk among scattered ledgers, wearing the loupe on its chain and nothing else, pulling you down by the collar.* “Final finding,” *she breathes.* “Say it, so I can write it down in the morning.”`,
      fade("intimate", "‘No discrepancies. Every figure is yours.’", "No discrepancies. Every figure is yours.",
        `*Her eyes shine.* “Every figure.” *She pulls you down into the ledgers, and the lamp gutters, and the last thing she says is a number she has clearly stopped counting.*`,
        "No discrepancies. In ten years I've never written that in good faith.", { affection: 4 }),
      fade("charm", "‘Grossly undervalued. I demand a recount.’", "Grossly undervalued. I demand a full recount, from the beginning.",
        `*She bursts out laughing against your mouth.* “From the beginning,” *she agrees,* “and slowly, and you'll start over every time you lose your place.” *The ledgers slide to the floor.*`,
        "A recount. He's going to make me start again every night. Good.", { affection: 3, awe: 1 }),
      fade("villain", "‘The balance is still open.’", "The balance is still open. It always will be.",
        `*She laughs, low, and sets her teeth to your shoulder like a seal pressed into wax.* “Always,” *she agrees.* *She wraps herself around you and does not mention figures again.*`,
        "An open balance with him is the only debt I've ever wanted to keep.", { affection: 3, corruption: 2 }, { req: { flag: "zhaolinyu_debt_held" } })
    )
  ),

  life(
    "zhaolinyu_life04",
    "The Villa on the Harbour",
    { afterTalk: "zhaolinyu_life03", restHours: 48 },
    "Linyu's great-aunt came to Cloudpeak asking for her house. The heiress she sold decided what it would cost her.",
    S(
      `*Linyu comes back from the Metropolis with salt on her hem and a deed in her sleeve.* “My great-aunt's villa. Her last debt came due this morning. I own it. I own the chair she sat in when she cancelled my engagement in front of half the city.” *She sits; the abacus stays still.* “She's at the Gate. Eighty-one, on foot, asking for me. ‘The proud family comes begging.’ The Script has a sense of humour.”`,
      o("noble", "Ask what she wants to feel when she opens the door", "Before you see her: what do you want to feel when the door opens?",
        `*She thinks about it honestly, which takes a while.* “Tall.” *A short laugh.* “I want to feel tall. And I'm afraid I'll feel nine years old instead.”`,
        "He asked what I wanted to feel. Not what I wanted to do. Nobody separates those for me.", { trust: 2, affection: 1 }),
      o("charm", "Note the Script cast the wrong woman as beggar", "The Script wrote you crawling to a boy. It got the beggar right and the woman wrong.",
        `*Click.* “It did, didn't it.” *A slow smile.* “It wrote 'the scornful Zhao family comes begging' and forgot to say which Zhao. I'm going to have that embroidered on a cushion.”`,
        "Heaven miscast me. I'll make it pay for the costume.", { affection: 2, awe: 1 }),
      o("villain", "Let her wait at the Gate an hour", "Let her wait an hour at the Gate. She made you wait longer.",
        `*Linyu looks at the window, at the long stair down to the Gate.* “An hour.” *She pours tea she doesn't drink.* “I have been waiting for her apology since that banquet. It hasn't come. An hour is a discount.” *She doesn't call for the old woman until the incense burns down.*`,
        "I waited the whole hour. I counted it. I felt nothing, and then I felt everything.", { awe: 2, corruption: 1 }),
      o("noble", "[Dread] Ask why an eighty-one-year-old climbed the stair on foot", "Eighty-one, and on foot. Her family kept carriages. Why did she walk?",
        `*Click.* “Because no one would drive her.” *She says it like a closing price.* “I asked at the harbour. Three carriage houses turned her away. Not her money. Your stair. The Metropolis has decided that anyone who climbs to Cloudpeak with a grievance comes back down in pieces, or not at all.” *Another click, slower.* “Let's call it a tax on rumour. She paid it in blisters.” *She looks at her own hands.* “I thought that would please me more. Noted: it doesn't.”`,
        "Half the city's too frightened of his name to drive an old woman to his gate. She came anyway. I hate that I respect it.", { trust: 2, awe: 2 }, { req: { dread: 60 } })
    ),
    S(
      `*Great-Aunt Zhao is tiny, upright and wearing her best silk, three seasons out of fashion. She does not kneel.* “Linyu. You have your father's chin and his gift for arithmetic.” *Her eyes go to you.* “And his weakness for men who promise everything. I came to ask for my house. I have nowhere else to die.”`,
      o("noble", "Ask her who paid her to shame Fang Yi", "Before anything else: who paid you to cancel that engagement in public?",
        `*The old woman's mouth thins.* “A man in white. He cleared our debts if we shamed the boy loudly enough.” *She looks at Linyu.* “I told myself it was for the family. It was for the villa.” *Linyu's hand tightens on the deed.*`,
        "Tribunal silver again. Even my great-aunt was a line in someone else's ledger.", { trust: 2, affection: 1 }),
      o("villain", "Remind her she sold Linyu once already", "You've sold her once already, madam. What are you offering this time?",
        `*Great-Aunt Zhao flinches, very slightly.* “Nothing. I have nothing.” *Linyu watches her and says, very calmly:* “Now you know what I was worth to you, Auntie. Exactly that.”`,
        "He said it so I didn't have to. I'll thank him later. I'll pay him later.", { awe: 2, corruption: 1 }),
      o("intimate", "Take Linyu's hand under the table", "Say nothing. Find Linyu's hand under the table and hold it.",
        `*Her fingers are ice. They lace through yours and grip hard.* *Her voice, when she speaks to her great-aunt, is perfectly steady.* “You'll have tea first, Auntie. Then we'll talk about the house.” *Under the table, she doesn't let go.*`,
        "I was nine again for a moment. Then I wasn't. His hand was the difference.", { affection: 3 })
    ),
    S(
      `*After the old woman is shown to a guest room, Linyu turns the deed over and over.* “I've wanted this for a year. Every night I imagined handing her an eviction notice in my best calligraphy.” *Click, finally.* “Tell me what you'd do. Then don't let me hide behind it.”`,
      o("noble", "Let her keep the villa. You keep the deed", "Let her live in the villa. You keep the deed, so she knows who let her.",
        `*Her abacus beads stop clicking under her fingers. When they start again, she turns the deed over and writes on the back: ‘Lease: one copper a year, payable in person, over dinner.’* “She'll have to come and sit across from me every year until she dies.” *A shaky smile.* “That's either mercy or the cruellest thing I've ever done. I can't tell.”`,
        "Mercy with a payment schedule. Father would have laughed. Then cried.", { trust: 2, affection: 2, righteous: 2 }, { setFlag: "zhaolinyu_life_aunt_spared" }),
      o("villain", "Foreclose. Let the whole city watch", "Foreclose. Do it on the harbour steps, at noon, where she did it to you.",
        `*Something hard and bright settles in her face.* “At noon.” *She folds the deed with a merchant's precision.* “I'll find her a clean room in a quiet temple. I'm not a monster.” *A pause.* “But the city will watch the villa change hands, and it will remember whose it is now.”`,
        "I'll sleep tonight. I didn't expect to. I'm not sure what that says about me.", { awe: 2, corruption: 3, demon: 1 }, { setFlag: "zhaolinyu_life_aunt_foreclosed" }),
      o("charm", "Rent it to her: for the truth, weekly", "Rent it to her. Payment: one true story about your family, every week.",
        `*She stares at you, then laughs so hard she has to sit.* “Rent in gossip.” *She wipes her eyes.* “She knows where every Zhao skeleton is buried. I'll have the whole family history by spring.” *She writes up the lease at once.*`,
        "He turned my revenge into a library. I'm going to know everything about everyone.", { affection: 3, awe: 1 }, { setFlag: "zhaolinyu_life_aunt_spared" })
    )
  ),

  life(
    "zhaolinyu_life05",
    "Tribunal Silver",
    { afterTalk: "zhaolinyu_life04", restHours: 36, minChapter: 8 },
    "Linyu followed the Cardinal's silver from the Metropolis to the Velvet Abyss. Whether she follows it further is now settled between you.",
    S(
      `*The Velvet Abyss is still smoking from the eclipse coup when Linyu spreads three ledgers across your war table.* “Cardinal Yin ran. Men who run leave debts.” *She taps a column.* “The silver that backed the run on my Vault. The 'man in white' who paid my great-aunt. Same mint. Same Cardinal.” *Her voice is very level.* “He bankrolled half the Script's scenes in the Metropolis, and now his credit is worthless.”`,
      o("villain", "Buy every note he left, a copper on the tael", "Buy every note he left behind, at a copper on the tael. Let his creditors become ours.",
        `*Her eyes light up the way other women's do at jewellery.* “A copper on the tael.” *She's already writing.* “When he comes crawling back down from the clouds, he'll find his whole past owned by the woman he tried to bankrupt.”`,
        "Vengeance at a discount. My favourite kind.", { awe: 2, corruption: 2, demon: 1 }),
      o("noble", "Repay the people he ruined first", "Before anything else, find the people his silver ruined and pay them back from his own accounts.",
        `*She looks up, surprised, and then nods slowly.* “Restitution.” *She opens a fresh column.* “There are hundreds. Father would be one of them.” *Her brush hesitates over the first line.* “…I'll start with the small debts. They always hurt most.”`,
        "He wants the ruined repaid before the ruiners punished. I didn't know I wanted that until he said it.", { trust: 2, righteous: 2 }),
      o("charm", "Ask if she's been waiting for this since Father", "Have you been waiting for this page since your father died?",
        `“Since the funeral.” *Click.* “Ten years of columns without a name at the top.” *She writes 'Cardinal Yin' at the head of the page, carefully, in her best hand.* “There. Now the ledger has a villain. Other than you.”`,
        "A name at the top of the page. I can breathe a little differently now.", { affection: 2, trust: 1 })
    ),
    S(
      `*She turns to a fresh page: 'Velvet Abyss: New Accounts'.* “And the boy. Ye Xuan. Raised as a weapon and never told.” *Click.* “I know what it's like to be a lot in someone else's catalogue. What did you do with him?”`,
      o("noble", "His bloodline burned away. He's only a boy now", "The demon blood burned out. He's just a young man with his mother's eyes.",
        `*She writes it as if closing an account in the black.* “Solvent. Unremarkable. Free.” *A small, real smile.* “That's the best line anyone can hope for in this book.”`,
        "He keeps releasing Heaven's boys like birds. I'm starting to see the pattern.", { trust: 2, affection: 2 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "I drank it. All of it", "I drank his bloodline's luck in one breath.",
        `*She is quiet for a moment.* “Nineteen years of Heaven's investment.” *She writes 'transferred' in a clean, cold hand.* “Then the Abyss owes you. I'll make sure it pays on schedule.”`,
        "He swallows fortunes like wine. I keep his books. I should be frightened. I'm proud.", { awe: 3, corruption: 1 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "Two rulers in the Abyss, and one creditor", "A prince's crown for him, a throne for the Empress, and both of them in my debt.",
        `*She laughs aloud.* “Two rulers, one creditor.” *She underlines it twice.* “That's the most beautiful sentence anyone has ever said to me about a balance sheet.”`,
        "He made a city into a debtor. I may have to marry him again.", { awe: 2, affection: 2 }, { req: { flag: "ye_xuan_exploited" } }),
      o("noble", "Ask what she would have done with him", "What would you have done with him, if it were your choice?",
        `*She considers it honestly.* “Told him the price of everything he'd been given. Before he spent it.” *Click.* “Nobody told me, at nineteen. I had to find out from creditors.”`,
        "He asks my opinion on boys Heaven loved. Nobody ever asked the patroness.", { trust: 2, affection: 1 }),
      o("charm", "Tell her he'd have made a terrible customer", "He'd have been a terrible customer. Heroes never read the fine print.",
        `“Never.” *She snorts.* “They see a cracked inkstone and think 'destiny'. I see a cracked inkstone and think 'wholesale'.” *She looks at you sidelong.* “You read the fine print. That's why you're dangerous.”`,
        "He reads the small clauses. I married the only man who does.", { affection: 2 })
    ),
    S(
      `*She closes the ledgers.* “I could follow the Cardinal's money upward, to whoever minted it. It would take years, and it would make me very dangerous to very old men.” *She looks at you.* “Or I could close the account. Be a concubine who invoices her friends and runs a household. I'd be happy. I think.”`,
      o("noble", "Follow it. Your father deserves the last line", "Follow it. Your father deserves to have his last line written by you.",
        `*Her eyes go bright.* “The last line.” *She ties the ledgers with gold cord and tucks them under her arm.* “Then I'm going upward, Sovereign. Wherever you go, I'll be two steps behind with the receipts.”`,
        "Father's last line. I'll write it in his hand if I have to learn it.", { trust: 3, affection: 1 }, { setFlag: "zhaolinyu_life_silver_hunted" }),
      o("villain", "Follow it, then foreclose on Heaven itself", "Follow it to the top. Then we foreclose on whoever's sitting there.",
        `*She smiles slowly: the auction smile.* “Foreclose on Heaven.” *Click.* “I'll need a very large invoice.” *She doesn't sound like she's joking.*`,
        "I sent Heaven an invoice once as a joke. He's going to make me serve it.", { awe: 2, corruption: 2 }, { setFlag: "zhaolinyu_life_silver_hunted" }),
      o("intimate", "Close it. You've paid enough", "Close the account. You've paid enough for one lifetime.",
        `*She stares at the ledgers for the length of an auction lot going once, twice.* *Then she puts them in a chest, locks it, and gives you the key.* “Hold that. If I ask for it back in a temper, say no.” *Her shoulders drop an inch.* “…Oh. That's what light feels like.”`,
        "He let me stop. The beads went quiet and the sky stayed up. All my life I thought it would fall.", { affection: 3, trust: 1 }, { setFlag: "zhaolinyu_life_silver_closed" })
    )
  ),

  life(
    "zhaolinyu_life06",
    "A Quarrel Over Silver",
    { afterTalk: "zhaolinyu_life05", restHours: 24 },
    "You fought over twelve thousand stones. You made up over something worth more, and set a rule for the next time.",
    S(
      `*Linyu meets you in the Pavilion corridor with an expression that could foreclose on a mountain.* “Twelve thousand spirit stones. From the household chest. For…” *she reads* “…'a gift, purpose undisclosed'.” *Click. Click. Click.* “I have run houses with sixty servants and never lost twelve thousand stones I couldn't name.”`,
      o("noble", "Apologise. You should have told her first", "You're right. I should have told you before I took them. I'm sorry.",
        `*The apology lands and she doesn't know where to put it.* “Don't…” *She shuts her mouth.* “Don't be reasonable at me while I'm angry. It's unfair.”`,
        "He apologised first. Now I can't win the fight, and I wanted to win the fight.", { trust: 2, affection: 1 }),
      o("charm", "Tell her it was a surprise. For her", "It was a surprise. For you. You'll ruin it.",
        `“Everyone says that.” *Her voice is flat.* “Father said that. About the jade screen. And the second villa.” *Click.* “There were a lot of surprises, at the end.”`,
        "A surprise. Of course. They're always surprises, until the rope.", { affection: 1, trust: -1 }),
      o("villain", "Remind her whose stones they were", "They were my stones, Linyu.",
        `*She goes white, then red.* “Your stones.” *Very quietly:* “I see. I'll have the household accounts on your desk by nightfall, my lord. You can audit yourself.”`,
        "My lord. I called him my lord. I haven't done that since the gate.", { affection: -3, awe: 2 }),
      o("intimate", "Admit you broke the promise to ask", "You're right. I promised to ask, and I didn't. I broke our one clause.",
        `*She stops clicking.* “Our one clause.” *Her voice shakes.* “I signed that inside the cover, you know. I look at it every morning.” *She folds her arms tight.* “Thank you for not pretending it was small.”`,
        "He named the broken clause himself. That matters more than the stones.", { trust: 3, affection: 1 }, { req: { flag: "zhaolinyu_life_joint_purse" } })
    ),
    S(
      `*She doesn't throw the abacus. She sets it down very gently, which is worse.* “Father hid things. Small things, then large. I found the last one in a rope.” *Her voice cracks on the word and she hates that it does.* “I'm not angry about the stones. I'm angry that I counted them twice and still felt that cold.”`,
      o("intimate", "Hold her, and tell her where the stones went", "Hold her, and tell her: the stones went to the Metropolis, for a stone for her father.",
        `*She goes rigid in your arms.* “A stone.” *You tell her the rest: a memorial on the harbour where the creditors gathered, his name and 'paid in full' cut beneath it.* *She makes a sound you've never heard from her, and holds on.*`,
        "He bought Father a gravestone that says paid in full. I'm going to cry until the abacus rusts.", { affection: 4, trust: 2 }),
      o("noble", "Hand her your private ledger. Every page", "Here is my private ledger. Every page. Read anything you like.",
        `*She takes it like a live coal.* *She reads one page, then closes it.* “I don't need the rest.” *She hands it back.* “I needed to know you'd give it to me.” *Click, softer now.*`,
        "He opened his books without being asked. Nobody in my life ever did.", { trust: 4 }),
      o("charm", "Offer to repay the stones, with interest", "Bill me. Twelve thousand, and whatever interest you think is fair.",
        `“You can't buy your way out of this one.” *But her mouth twitches.* “…At what rate?” *She catches herself.* “No. Stop it. Tell me where they went.”`,
        "He tried to pay me off with my own favourite game. It almost worked.", { affection: 1, awe: 1 })
    ),
    S(
      `*Later. The storm has passed; the abacus is back on her hip. She sits on the corridor steps beside you, shoulder to shoulder.* “We should have a rule. For fights.” *Click.* “Merchants have one: no deal is closed in anger.”`,
      o("noble", "No one sleeps on an open account", "No one goes to sleep on an open account. We settle before the lamps go out.",
        `“Before the lamps.” *She nods, very businesslike.* “Even if it takes all night.” *She bumps your shoulder with hers.* “Especially if it takes all night.”`,
        "A rule I can keep. A rule he'll keep. That's rarer than gold.", { affection: 3, trust: 2 }),
      o("charm", "Make-up fees, payable in kisses", "Every fight ends with a make-up fee. Payable in kisses, on the spot.",
        `“On the spot.” *She considers.* “Interest accrues per hour of sulking.” *She leans over and collects the first instalment herself.* “There. You're paid up. For now.”`,
        "He turned fights into a revenue stream. This is why I love him.", { affection: 3 }),
      o("villain", "Fight in public, kiss in private", "We fight in public, where the court can learn from it. We make up behind closed doors.",
        `*She laughs, surprised.* “Let them watch me win.” *A sly look.* “And let them wonder what the losing costs you afterwards.” *She stands and offers you her hand.* “Come and pay, then.”`,
        "He'd let me shout at him in front of the whole court. Then he'd let me do anything I liked after.", { affection: 2, awe: 1 })
    )
  ),

  life(
    "zhaolinyu_life07",
    "Lot Without Reserve",
    { afterTalk: "zhaolinyu_life06", restHours: 40 },
    "The Golden Vault's Winter Sale had one lot and one bidder. The lot went for a price she refused to write down.",
    S(
      `*A gilt card on your pillow: 'The Golden Vault's Winter Sale. One lot. No reserve. Viewing by appointment.' The appointment, in her hand, is tonight. The address is your own bedchamber.*`,
      o("charm", "Send back a sealed bid on the card", "Write a sealed bid on the back of the card and send it back.",
        `*It comes back with one word under your figure, in red: ‘Insufficient.’ Then, smaller: ‘Come anyway. Bring a better offer in person.’*`,
        "His first bid was outrageous. I'll make him raise it anyway.", { affection: 2 }),
      o("intimate", "Arrive with the twelve thousand, in velvet", "Arrive with twelve thousand stones in a velvet purse.",
        `*She looks at the purse, then at you, and her composure goes entirely.* “You absolute…” *She laughs and takes it.* “Paid back. With interest.” *She tosses it onto the bed.* “Now I'm the one in debt. I hate it. Come in.”`,
        "He brought the stones from our fight. He remembered the figure exactly.", { affection: 3, trust: 1 }),
      o("noble", "Ask what 'no reserve' means for her", "What does 'no reserve' mean, from you?",
        `*She considers it at the door, more seriously than you expected.* “It means I'm not holding anything back.” *Quietly:* “No price below which I walk away. I've never sold anything like that in my life.”`,
        "No reserve. I meant it. I'm terrified I meant it.", { trust: 2, affection: 2 })
    ),
    S(
      `*She's arranged your chamber like an auction floor: one lamp, one cushion for the bidder, one dais. On the dais stands Linyu in red silk tied with a single gold cord.* “Lot One. No reserve. Previously sold to the same buyer.” *She lets the cord slip between her fingers.* “Opening bid?”`,
      o("intimate", "Bid everything you own", "Everything I own. Sect, mountain, sword. Opening bid.",
        `*The cord stills in her fingers.* “That's not an opening bid,” *she whispers,* “that's a closing one.” *She doesn't bring down the gavel. She beckons instead.*`,
        "Everything. He said it like it was easy. For him it might be.", { affection: 3 }),
      o("charm", "Bid one copper and a promise", "One copper coin. And a promise to outbid myself every night after.",
        `*She laughs, delighted.* “One copper.” *She weighs it.* “It's how you beat Fang Yi. One coin over.” *She tugs the cord a little looser.* “Accepted, on the instalment plan.”`,
        "One copper. The cheapest and dearest coin in the provinces.", { affection: 3, awe: 1 }),
      o("villain", "Don't bid. Walk up and take the cord", "Don't bid at all. Walk up to the dais and take the cord from her hand.",
        `*Her breath catches as your fingers close over hers.* “That's theft.” *She doesn't let go of the cord, but she doesn't stop you either.* “In my own auction house. In front of the lot.”`,
        "He stole the lot. The lot cooperated. I'll file no complaint.", { affection: 2, awe: 2, corruption: 1 })
    ),
    S(
      `*The cord comes undone. She pulls you up onto the dais and the red silk pools around you both; her laugh is low, a little shaky, entirely sincere.* “Sold,” *she whispers,* “to the only bidder who came back for the same lot.” *Her hands are already at your collar.* “Say the hammer price.”`,
      fade("intimate", "'Priceless. Don't write it down.'", "Priceless. And for once, don't write it down.",
        `*She closes her eyes.* “Not writing it down.” *Her arms come around your neck.* “First thing I've ever owned without a receipt.” *The lamp goes out under her elbow and neither of you relights it.*`,
        "No receipt. No record. Only this. I never knew I could live with that.", { affection: 4 }),
      fade("charm", "‘One morning-after, compounding nightly.’", "One morning-after. Compounding nightly.",
        `*She laughs into your mouth.* “Usury,” *she breathes,* “I'll report you to the harbour courts.” *She doesn't. She pulls you down onto the dais instead, and the gavel rolls away into the dark.*`,
        "Compounding nightly. I did the sums. I'll never be out of his debt. Perfect.", { affection: 3, awe: 1 }),
      fade("noble", "‘Nothing owed. There never was.’", "Nothing owed. There never was, Linyu.",
        `*Her eyes fill.* “Never was.” *She kisses you slowly, as if signing something she means to keep.* “Then I'll give you everything for free, and see how you like it.”`,
        "Paid in full, he said once. Nothing owed, he says now. Somewhere Father is laughing.", { affection: 3, trust: 2 }, { req: { flag: "zhaolinyu_debt_forgiven" } })
    )
  ),

  life(
    "zhaolinyu_life08",
    "The Bank of Cloudpeak",
    { afterTalk: "zhaolinyu_life07", restHours: 48 },
    "Linyu chartered a bank under Cloudpeak's crest. What kind of bank it is depends on what you told her it was for.",
    S(
      `*Linyu has commandeered a corner of the Grand Mountain Gate's gatehouse: a counter, a strongbox, and a sign she painted herself: ‘CLOUDPEAK LENDING HOUSE. Rates on Request.’* “Every province has a lucky boy who finds treasure in a well. Nobody has a bank for the people whose wells are dry.” *She looks pleased and terrified at once.* “I want to build one. Ours. I've already hired a clerk.”`,
      o("noble", "A bank for the people Heaven never favoured", "Build it for the ones Heaven forgot. The farmers, the drivers, the widows.",
        `*She lets out a breath.* “The ones with grey threads.” *She straightens the sign.* “Bai Zhan's drivers first. Half of them borrow from men who break fingers.”`,
        "He saw what I saw. Grey threads need credit too.", { affection: 2, trust: 2, righteous: 1 }),
      o("villain", "A bank that owns the heroes' debts", "Build it to own debts. Every sect that ever backed a lucky boy owes somebody. Let it be us.",
        `*Click.* “Own the debts behind the destinies.” *Her eyes go distant with calculation.* “Every Son of Destiny has a patron. Every patron has a creditor.” *Slowly:* “We'd be the creditor.”`,
        "Not a bank. A leash made of paper. He thinks like me on my worst days.", { awe: 2, corruption: 2 }),
      o("charm", "Ask what the rate is for the Sovereign", "What rate does the Sovereign get?",
        `“Ruinous.” *Immediately.* “You'll be my worst customer and I'll lend to you anyway, against all advice.” *She smiles at her sign.* “Like a fool. Like my father. Like a woman in love.”`,
        "I said it out loud at the counter. The clerk heard. Fine.", { affection: 2 }),
      o("charm", "Have Fang Yi appraise the collateral", "Make Fang Yi your appraiser. Heaven gave him the eye; you might as well bill for it.",
        `*She laughs so hard she has to hold the counter.* “The trash young master, appraising farmers' oxen.” *She wipes her eyes.* “He'll be brilliant. He's always brilliant at the wrong job.”`,
        "Heaven's appraiser, working my counter. There's no sweeter interest than that.", { awe: 2, affection: 2 }, { req: { flag: "fang_yi_exploited" } })
    ),
    S(
      `*She spreads out the charter.* “Two ways. One: small loans, low interest, farmers and caravan widows. It grows slowly and everyone loves us.” *Click.* “Two: we buy the debts of every sect and house that ever backed a lucky boy. It grows fast and everyone fears us.” *She doesn't look up.* “I know what Father would have chosen. I don't know what I'd choose.”`,
      o("noble", "Ask what her father would have chosen", "What would your father have chosen?",
        `“The first.” *She weighs it.* “He lent to everyone. He believed everyone. He died of it.” *She looks at the charter.* “I don't want to die of it. I don't want to be the other thing either.”`,
        "He made me say Father's choice out loud. It sounded kinder than I remembered.", { trust: 3 }),
      o("villain", "Fear compounds faster than love", "Love pays simple interest. Fear compounds.",
        `*She writes that in the margin, then studies it.* “It's true.” *Quietly:* “That's what frightens me. It's always been true.”`,
        "He's right. He's always right about the ugly sums.", { awe: 2, corruption: 2 }),
      o("intimate", "Ask which one lets her sleep at night", "Which one lets you sleep at night?",
        `*She blinks.* “Nobody ever asked me that about money.” *She thinks.* “…I sleep fine either way. I sleep badly when you're away.” *She flushes.* “That's irrelevant. Strike it from the record.”`,
        "He asked about my sleep. I told him the truth by accident.", { affection: 3 })
    ),
    S(
      `*The charter waits for a name and a seal.* “Decide with me,” *she says.* “Then the clerk paints the sign properly.”`,
      o("noble", "The Lantern Bank. It lends to the luckless", "Call it the Lantern Bank. It lends to the luckless, and it never breaks fingers.",
        `*She writes 'Lantern Bank' and seals it with both your seals.* “Slow growth,” *she says, smiling.* “Everyone will love us. I'll have to get used to it.”`,
        "A lantern. For the dry wells. Father would have wept.", { trust: 2, affection: 2, righteous: 2 }, { setFlag: "zhaolinyu_life_bank_fair" }),
      o("villain", "The Golden Leash. Buy every debt that matters", "Call it the Golden Leash. Buy every debt that matters and hold it until we need it.",
        `*She writes it without hesitating, then sets the seal with great care.* “The Golden Leash.” *She looks at it.* “Every sect in the provinces will owe us by the next Lantern Festival. I'll make the sign gold.”`,
        "A leash for the whole world, and he handed me the handle.", { awe: 2, corruption: 3, demon: 2 }, { setFlag: "zhaolinyu_life_bank_leash" }),
      o("charm", "Both, and never tell anyone which is which", "Both. A lamp in one hand and a leash in the other, and nobody knows which hand is which.",
        `*She stares at you, then laughs, low and delighted.* “A bank with two faces.” *She paints a lantern on the sign herself, very pretty, very harmless.* “The ledgers in the back room will be bound in black.”`,
        "Kindness out front, teeth in the back. We'll make a fortune and a reputation.", { awe: 3, affection: 2, corruption: 1 }, { setFlag: "zhaolinyu_life_bank_leash" })
    )
  ),

  life(
    "zhaolinyu_life09",
    "The Last Column",
    { afterTalk: "zhaolinyu_life08", restHours: 36, minChapter: 10 },
    "After Starfall, Linyu reread the Ledger of Impossible Luck and found she'd been copying Heaven's books all along. She knows what Fang Yi's Echo will want.",
    S(
      `*Linyu has heard what Xing Lan told you at Starfall (everyone has), and she has not said one word about it, which is how you know.* *You find her in the Golden Vault's strongroom with the Ledger of Impossible Luck open on her knees.* “Ten years I kept this. Every windfall, and who paid. I thought I was keeping accounts.” *Her finger runs down a column.* “I was copying. Badly. From a book someone else was writing.”`,
      o("noble", "You were auditing Heaven. No one else dared", "You weren't copying. You were auditing Heaven, and no one else in the world dared.",
        `*She looks at the pages differently.* “Auditing.” *A slow breath.* “Ten years of evidence against the author.” *She closes the book on her finger, holding the place.* “That's a better story than the one where I'm a clerk.”`,
        "An auditor of Heaven. I'll put it on a card.", { trust: 2, affection: 2 }),
      o("charm", "[Invoiced Heaven] Ask whether Heaven ever paid her invoice", "Did Heaven ever pay that invoice you sent it?",
        `*A short, wet laugh.* “Not a copper.” *She turns to the back cover, where a gold-edged invoice is still pinned: ‘To the Heavenly Dao. For one father, one house, ten years. Payment overdue.’* “Now I know the debtor's name.” *Click.* “I'll send a reminder.”`,
        "The invoice was a joke when I wrote it. Now it has an address.", { affection: 3, awe: 1 },
        { req: { flag: "zhaolinyu_invoiced_heaven" } }),
      o("intimate", "Sit beside her on the silver, as before", "Sit down beside her on the crate of silver, as you did after the run.",
        `*She leans into you without a word, the way she did then.* “Same crate,” *she says eventually.* “Same smell. Smoke and ink.” *She lets the silence sit the way she lets a bid sit, unanswered, until it costs the other side.*`,
        "He remembered the crate. He always remembers where we sat.", { affection: 3 }),
      o("villain", "Then your copy is evidence. Use it", "If you've been copying Heaven's books, you hold a duplicate. Duplicates are evidence. Use it.",
        `*Click, the first in an hour.* “Evidence.” *She sits up.* “Every windfall, matched to its victim. If the Scribe ever stands trial…” *She stops.* “Listen to me. A trial for Heaven.” *She doesn't stop smiling.*`,
        "He made my grief into a case file. I feel better than I have in a week.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She turns to the back page, where your name was once written and neatly crossed out.* “Xing Lan says your page is blank. That it was scraped.” *She touches the crossed-out line.* “I tried to put you in this book. Pre-emptively. I couldn't make the ink sit.” *A shaky laugh.* “I thought my brush was dry.”`,
      o("intimate", "Write me in now, in your father's column", "Write me in now. Not in the windfalls. In your father's column.",
        `*She turns to 'Assets I will not sell' and writes your name.* *This time the ink sits, black and clean.* *She stares at it.* “It took,” *she whispers.* “It took in my book.”`,
        "Heaven can't write him. I can. I'm never going to get over that.", { affection: 3, trust: 1 }),
      o("noble", "Tell her what was on the scraped page", "Let me tell you what was on that page before they scraped it.",
        `*She listens to all of it (the founder, the pen, the burning) without once touching the abacus.* *At the end she only says:* “Then you've been audited once already, and they cheated.” *Her voice is fierce.* “Not in my house.”`,
        "Ten thousand years old, and someone scraped his ledger. I know exactly how that feels.", { trust: 3 }),
      o("charm", "Your brush knew before Heaven did", "Your brush knew I didn't belong in a book of windfalls before Heaven did.",
        `*A startled laugh.* “Smarter than its owner.” *She kisses the brush absurdly, then you, less absurdly.* “I'll have it gilded.”`,
        "My brush refused him. My heart didn't. One of us was wiser.", { affection: 2, awe: 1 })
    ),
    S(
      `*Outside, the eight constellations of the Echoes burn over the Metropolis; one is shaped like a ragged young man with gold in his eyes.* “Fang Yi again,” *she says.* “Perfect this time. No debts, no shame. Coming for you.” *Click.* “What will he want, a boy who never lost an auction?”`,
      o("noble", "To find every lender already paid", "He'll want debts to rise from. He'll find the Lantern Bank already paid them.",
        `*Her eyes widen, then gleam.* “A hero needs a humiliation to climb out of.” *She laughs.* “And every farmer in the Metropolis has a fair loan and nothing to be humiliated about. Our bank starved his story.”`,
        "We beat a hero with low interest rates. I'll tell this at every dinner for a thousand years.", { affection: 2, trust: 2, righteous: 1 }, { req: { flag: "zhaolinyu_life_bank_fair" } }),
      o("villain", "To find his story's debts already bought", "He'll go looking for patrons and find every one of them owes us.",
        `*Slow, sharp smile.* “Every patron in the provinces, on the Golden Leash.” *Click.* “He'll walk into an auction where every bidder works for me.” *She looks almost sorry for him. Almost.*`,
        "Heaven's perfect boy against my black ledgers. I know who I'd bet on.", { awe: 3, corruption: 1 }, { req: { flag: "zhaolinyu_life_bank_leash" } }),
      o("noble", "He'll want the Vault. He won't get it", "He'll want the Golden Vault. He won't get it. Not while I stand.",
        `*She takes your hand, briefly, hard.* “Not while we stand.” *She closes the Ledger.* “Let him come. I've got the receipts this time.”`,
        "He said the Vault is mine in a voice that meant the sky could fall first.", { trust: 2, affection: 2 }),
      o("charm", "He'll want to bid against you. Poor boy", "He'll want to outbid you. Poor boy.",
        `*She laughs, properly.* “Nobody outbids me twice.” *She stands, straightening her skirts like a woman going to an auction.* “I'll even let him win the first lot. For old times' sake.”`,
        "A rematch with Fang Yi. I'm wearing the gold silk.", { affection: 3 })
    )
  ),

  life(
    "zhaolinyu_life10",
    "Assets I Will Not Sell",
    { afterTalk: "zhaolinyu_life09", restHours: 48, minChapter: 11 },
    "Linyu retired the Ledger of Impossible Luck and opened a new book for whatever comes after. She knows what she wants written on its first page.",
    S(
      `*A small private ceremony nobody asked for: Linyu brings a new book to your chamber, bound in plain board, empty.* “The Ledger of Impossible Luck is closed. I've retired it.” *She sets the new one on your knees.* “This is for after. Whatever after is. When the Script's broken or yours or eaten, someone will have to keep honest books.” *Click.* “I'd like it to be us.”`,
      o("noble", "Ask what the first entry will be", "What goes on the first page?",
        `“That's why I brought it to you.” *She sits on the edge of the bed.* “I've written ten thousand first entries. This one I can't start alone.”`,
        "He asked. I hoped he'd ask. I've been carrying this book around for three days.", { trust: 2, affection: 2 }),
      o("charm", "Suggest a title worth the binding", "It needs a title. ‘Accounts Receivable: Everything.’",
        `*She laughs and writes it in very small characters on the spine.* “Pretentious. Accurate.” *She leans against your shoulder.* “Like you.”`,
        "He named it. Now it's ours. That's how it works with him.", { affection: 3 }),
      o("villain", "Ask whose debts it will hold", "Whose debts will this one hold?",
        `“Everyone's.” *Without hesitation.* “Heaven's included.” *A pause.* “Especially Heaven's.”`,
        "He thinks of debts first. So do I. That's why we work.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She opens it to the first page. At the top, in her hand, she has copied her father's heading: ‘Assets I will not sell.’* “The Vault will outlive me, if I'm clever. The bank will outlive the Vault.” *She isn't clicking now; her sentences have gone short.* “I want one thing to outlive all of it. I don't know what to write.”`,
      o("intimate", "‘The two of us, at breakfast, arguing.’", "Write: ‘The two of us, at breakfast, arguing about the bill.’",
        `*She writes it, laughing, and then stops laughing.* “That's the one.” *Her voice is thick.* “That's the thing I'd burn the Vault to keep.”`,
        "Breakfast. Out of everything. He picked the right asset.", { affection: 4 }),
      o("noble", "‘An honest ledger, open to anyone.’", "Write: ‘An honest ledger, open to anyone who asks.’",
        `*She writes it slowly.* “Open.” *She looks at the word as if it were a door.* “Father hid his books. I hid mine. Our heirs won't.” *She nods once.* “Good. Yes.”`,
        "An open book. The opposite of everything I was raised to be. The best of it, too.", { trust: 3, righteous: 1 }),
      o("noble", "‘A family that pays its debts in person.’", "Write: ‘A family that pays its debts in person, over dinner.’",
        `*She laughs, a little wet.* “Great-Aunt's lease.” *She writes it.* “She came on the day, every year, with the copper in a red envelope. She told me Father stole sweets as a boy.” *Quietly:* “I'm glad I let her stay.”`,
        "One copper a year, and I got my family back. Cheapest thing I ever bought.", { affection: 3, trust: 2 }, { req: { flag: "zhaolinyu_life_aunt_spared" } }),
      o("villain", "‘A name this city can never buy back.’", "Write: ‘A name no one in this city can ever buy back.’",
        `*She writes it in strong, cold strokes.* “Zhao.” *She looks at it.* “They watched me take the villa at noon. They'll remember the name a thousand years.” *A small, fierce smile.* “Good.”`,
        "A name that can't be bought. Father's could be. Mine can't.", { awe: 3 }, { req: { flag: "zhaolinyu_life_aunt_foreclosed" } })
    ),
    S(
      `*She writes what you said, blows the ink dry and closes the book on her finger.* “There. A thousand years from now some clerk will find that and wonder who we were.” *She leans into you; her hair smells of ink and gold leaf.* “I'd like to give them something more to wonder about. Tonight. No invoice.”`,
      fade("intimate", "Pull her close. No invoice, no count", "Pull her close. No invoice, no count, nothing written down.",
        `*She sets the book aside very carefully, then forgets it entirely.* “No count,” *she whispers, and for once she means it, and the lamp burns down unwatched.*`,
        "I didn't count. Not once. The clerk in a thousand years can wonder all he likes.", { affection: 4 }),
      fade("charm", "Ask for a receipt anyway", "I'd like a receipt. For the archives.",
        `*She laughs and bites your ear.* “You'll get one in the morning. Itemised.” *She tips you back onto the pillows.* “Very itemised. Every line.”`,
        "He wants a receipt. I'll write him one so detailed he'll blush to file it.", { affection: 3, awe: 1 }),
      fade("intimate", "‘One purse, one book, one bed.’", "One purse. One book. One bed. The whole estate.",
        `*Her eyes shine in the lamplight.* “The whole estate.” *She signs the air with one finger against your chest, as if pressing a seal.* “Consolidated.” *Then she pulls you down and there are no more terms at all.*`,
        "Everything in one place. Nothing held back. I used to think that was how you lost a fortune.", { affection: 4, trust: 2 }, { req: { flag: "zhaolinyu_life_joint_purse" } })
    )
  ),
];

// =============================================================================================
// LIU QING — Dao Partner, an equal. Mornings without paint, Ming Yue, the Snow Queen, the burned Pavilion.
// Sets: liuqing_life_trio / _two_doors (02) · _queen_allied (04) · _school / _listening_house (05) ·
// _network_open / _network_private (09)
// =============================================================================================

const liuqing: CompanionTalk[] = [
  life(
    "liuqing_life01",
    "Mornings Without Paint",
    { minMilestones: 5, restHours: 24 },
    "Liu Qing spent her first free morning as your equal not knowing what to do with it. By noon she'd decided it would be something of her own.",
    S(
      `*Dawn. She is awake at the hour she used to see the last guest out, sitting at the window in your robe, watching the mist lift off Cloudpeak.* “Twenty-two years, my dear, and I've never once seen a morning I didn't owe to someone.” *A soft hum.* “I don't know what one does with them. Sleep? Scheme? Sing? Shall we say… I'm at a loss.”`,
      o("noble", "Ask what she'd do if no one were watching", "If no one were watching and nobody paid, what would you do with it?",
        `*She thinks about it until the mist has cleared the first ridge.* “Read something with no secrets in it. Badly written. A romance.” *Her mouth curves.* “Out loud. With the voices.”`,
        "He asked what I'd do with a morning, not what I'd do for him. All those patrons, and not one asked a courtesan that.", { trust: 3, affection: 1 }),
      o("charm", "Pour her wine at dawn", "Take the jug from the side table and pour for her, as you did at the banquet.",
        `*She laughs, surprised and delighted, and lets you.* “Wine at dawn. How decadent. How deeply improper.” *She drinks.* “Do you know, I've poured ten thousand cups and you're the only man who ever poured one back?”`,
        "He remembered. He always remembers the small reversals.", { affection: 3 }),
      o("intimate", "Pull her back under the covers", "Mornings are for this. Come back to bed.",
        `*She lets herself be pulled, laughing low.* “Oh. So that's what they're for.” *She settles against you.* “The guests always left before dawn. I never knew there was an after.” *A hum against your neck.* “I like the after.”`,
        "Nobody ever stayed till morning. He doesn't even notice it's a thing worth noticing.", { affection: 3 })
    ),
    S(
      `*Later, at her mirror, she reaches for the paint pots out of habit, stops, and sits looking at her own bare face.* “There's a face for every client, you know. The sweet one, the clever one, the sad one for poets.” *She sets the brush down.* “I don't know which face one wears for an equal, my dear. I never learned that one.”`,
      o("noble", "Wear none. That's the one I chose", "Wear none. That's the face I chose. That's the one I'll take to every banquet.",
        `*She turns from the mirror.* “None.” *A long, unsteady breath.* “You'd walk into a hall with a courtesan and no paint.” *Her eyes shine.* “Very well. I'll wear nothing. On my face, I mean.” *She turns her cup.* “Mostly.”`,
        "My own face, to a banquet. I feel more naked than I've ever felt in silk.", { trust: 3, affection: 2 }),
      o("charm", "Offer to have her paint your face instead", "Paint mine instead. You've had twenty years of practice; let's see what you make of a sovereign.",
        `*Her laughter rings off the mirror.* “Sit.” *She paints you with terrible seriousness: a beauty mark, a phoenix brow, a little red at the lips.* “There. Now you're the most beautiful man at Cloudpeak and nobody will listen to a word you say.”`,
        "He let me paint him like a courtesan. I've never laughed so hard at a mirror.", { affection: 3, awe: 1 }),
      o("villain", "One face for the court, this one for me", "Wear the courtesan's face for the court. They should see what they expect. Keep this one for me.",
        `*She considers it.* “A mask for the hall, and the face for the bedroom.” *She picks up the brush again, slowly.* “That's how I lived for twenty years.” *Softly:* “The difference is that now I choose who sees which.”`,
        "He'd let me keep my masks. He just wants to be behind them with me.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sets the paint aside and folds her hands.* “I want something that's ours. Something small, every day, that no one else is in.” *A hum.* “Courtesans have rituals, you know. The first cup. The last note. The lantern at the door. I'd like one that isn't a performance.”`,
      o("intimate", "A note in your sleeve each morning", "Every morning, slip a note in my sleeve. Not intelligence. Just you.",
        `*Her smile is slow and very real.* “Not intelligence.” *She takes a sheet of paper, writes three characters, folds it and tucks it into your sleeve.* “Don't read it until noon.” *It says: ‘Still here.’*`,
        "Still here. I'll write it every morning until I run out of paper or years.", { affection: 3, trust: 2 }),
      o("noble", "Breakfast, unpainted, where the court can see", "Breakfast together, in the open hall, unpainted. Every day.",
        `“In the open.” *She tilts her head.* “So they all learn my real face is boring.” *A low laugh.* “Very well. I'll be the most boring woman at breakfast, and the most interesting one at night.”`,
        "He wants to be seen with the real me. In daylight. Over congee.", { trust: 3, affection: 1 }),
      o("charm", "Read her a bad romance aloud, with voices", "One bad romance, read aloud, a chapter a morning. With voices.",
        `*She claps her hands, delighted.* “With voices!” *She produces a dreadful scroll from somewhere ('The Fox Maiden and the Righteous Scholar') and settles in.* “You'll do the scholar. You're appalling at sincerity. It'll be perfect.”`,
        "He's going to read me trash every morning in a terrible voice. I think I'm actually happy.", { affection: 3, awe: 1 })
    )
  ),

  life(
    "liuqing_life02",
    "A Song for Three",
    { afterTalk: "liuqing_life01", restHours: 30, waitsFor: "bond_mingyue_complete" },
    "Ming Yue asked whether she was a guest or family. Liu Qing, and you, gave her an answer.",
    S(
      `*Pipa music drifts from the courtyard below the Silk-Lantern Wing: Ming Yue, practising something slow. Liu Qing listens from the balcony, her chin on her folded arms.* “She's moved her things into the room beside mine.” *A hum.* “This morning she asked me, very politely, whether she's a guest here or family.” *She doesn't look at you.* “I didn't answer. I wanted to ask you first. Which is new.”`,
      o("noble", "Family. She was family before I was", "Family. She was your family eighteen years before I came along.",
        `*Liu Qing closes her eyes.* “Eighteen years of 'sister'.” *A breath.* “Yes. She was.” *She straightens.* “Thank you, my dear. I needed to hear it said by someone who isn't me.”`,
        "He didn't hesitate. Not even for a breath. He doesn't see her as a rival. I don't know what to do with that.", { trust: 3, affection: 2 }),
      o("charm", "Admit you're jealous only of her pipa", "I'm only jealous of the pipa. It gets your attention every evening.",
        `*She laughs.* “The pipa gets her attention. I get the music.” *She tips her head against your shoulder.* “You get the rest of me. It's a very complicated household, shall we say.”`,
        "He's not jealous. Or he's jealous of a musical instrument. Either way I'm safe.", { affection: 3 }),
      o("villain", "Ask whether Ming Yue has heard it in words yet", "Has she heard it from you in words yet, or only in music?",
        `*Her face goes still.* “In music.” *She grips the balustrade.* “Eighteen years and I've only ever said it in tunes she wrote.” *Very quietly:* “You know, don't you. You always knew I was a coward about one thing.”`,
        "He found my one cowardice and set it on the table. He's right to.", { trust: 2, awe: 1 }, { req: { flag: "liuqing_mingyue_hidden" } })
    ),
    S(
      `*The music stops. Below, Ming Yue is looking up at the balcony, pipa resting on her knee, waiting.* *Liu Qing doesn't wave.* “Does it trouble you?” *Her voice is low.* “That I love her too. Not as a sister. Not as a pastime. As much as you, my dear, differently.” *She lists it like inventory:* “I love you. I love her. I love that you don't make me choose. Three things. One thing.”`,
      o("noble", "Love isn't a ration. Nobody starves", "Love isn't a ration, Qing. Nobody in this house goes hungry.",
        `*She laughs, wet.* “Spoken like a man who's read a quartermaster's ledgers.” *She takes your hand.* “No rations.” *She says it again, as if tasting it.* “I spent my whole childhood being told there wasn't enough.”`,
        "Nobody goes hungry. I'll write that over the door.", { trust: 3, affection: 2 }),
      o("intimate", "Tell her you'd be troubled if she didn't", "It would trouble me if you didn't. She's the one who stayed when no one else did.",
        `*She turns and kisses you, hard and quick, as if to stop herself crying.* “She stayed. Yes.” *She rests her forehead on yours.* “I'm going to tell her what you said. Word for word. She'll play something terrible about it.”`,
        "He loves that I love her. I didn't know men could be built like that.", { affection: 4 }),
      o("villain", "Tell her the court will whisper. Let it", "The court will whisper about a Dao Partner with a lover in the next room. Let it. Whispers are your trade.",
        `*A slow, wicked smile.* “Let them whisper.” *She hums.* “I'll know every word they say, and who said it, and what they'd pay to have it forgotten.” *She leans on the rail.* “Oh, my dear. I'm going to enjoy being a scandal.”`,
        "A scandal I'm in charge of. That's not a scandal. That's a business.", { awe: 2, affection: 1, corruption: 1 })
    ),
    S(
      `*Ming Yue is still waiting below.* “So, my dear.” *Liu Qing straightens her sleeves.* “What do I tell her? That we're one household, the three of us, one table, one door? Or that she and I keep our own door, and you knock?”`,
      o("intimate", "Go down together and ask her, tonight", "Let's go down together, now, and let her answer for herself.",
        `*Liu Qing stares at you, then laughs and takes your hand.* *In the courtyard Ming Yue listens to the question, sets down the pipa, and answers with three words of her own.* “One table, please.” *Then she plays something so joyful the herb terrace birds go quiet to listen.*`,
        "She chose. We all chose. One table.", { affection: 3, trust: 2 }, { setFlag: "liuqing_life_trio" }),
      o("noble", "One household. One table, one door", "One household. One table, one door, the three of us.",
        `*Her eyes go very bright.* “One door.” *She leans over the balustrade.* “Yue'er! Bring the pipa up. You live here.” *Below, Ming Yue drops a whole bar of music, then runs for the stairs.*`,
        "One door. I've spent my life behind other people's doors. Now there's one that's ours.", { trust: 3, affection: 2 }, { setFlag: "liuqing_life_trio" }),
      o("charm", "Two doors. I'll knock, and mind my manners", "Two doors. You two keep your own, and I'll knock politely like a guest.",
        `*She laughs, low and grateful.* “You'd knock.” *She thinks about it.* “Yes. I'd like a door only she and I have the key to. Some things should stay ours.” *She squeezes your hand.* “Knock often, my dear.”`,
        "He'll knock. The Sovereign of Cloudpeak, knocking on a courtesan's door. Ming Yue will laugh for a week.", { affection: 2, trust: 2 }, { setFlag: "liuqing_life_two_doors" })
    )
  ),

  life(
    "liuqing_life03",
    "The Third Note",
    { afterTalk: "liuqing_life02", restHours: 36 },
    "At the autumn banquet Liu Qing slipped you three notes. You read the wrong one aloud. She made you pay for it all night.",
    S(
      `*The autumn banquet in the Celestial Martial Arena, three hundred guests and a Righteous Alliance envoy. Liu Qing moves through the hall unpainted and in grey silk, and somehow every eye follows her.* *As she passes behind your chair, three folded notes slide into your sleeve.* *The envoy turns to you.* “Sovereign, perhaps you'd share the latest intelligence on the northern passes?”`,
      o("charm", "Unfold a note and read it aloud", "Unfold the first note confidently and read it to the hall.",
        `*You read: “‘Short, since you never read past line two: after this, the Silk-Lantern Wing, your belt, my teeth.’” The hall goes silent. Liu Qing, across the room, raises her cup to the envoy with perfect composure.* “The northern passes,” *she says sweetly,* “are clear.”`,
        "He read it. In front of the Alliance. I've never loved anyone more or wanted to kill anyone more.", { affection: 3, awe: 1 }),
      o("noble", "Check the notes discreetly before answering", "Glance at all three under the table before answering.",
        `*One is intelligence. One is a shopping list. The third makes you put your cup down rather carefully.* *You answer the envoy correctly. Across the hall, Liu Qing watches you read the third, and smiles behind her sleeve.*`,
        "He found the right one. And he read the other one twice. I saw.", { trust: 2, affection: 1 }),
      o("villain", "Answer from memory and keep the notes", "Answer the envoy from memory, and keep all three notes unopened in your sleeve.",
        `*The envoy nods, satisfied. Liu Qing's eyebrows rise a fraction; you haven't read them.* *She slides past again on her next round and murmurs:* “Unread? Bold. You'll have to find out what you agreed to the hard way, my dear.”`,
        "He didn't need my intelligence. Now he'll have to deal with the other two unprepared.", { awe: 2, affection: 1 })
    ),
    S(
      `*Before the last course she catches your eye and leaves the hall. You find her in the dim corridor behind the arena's banners, leaning against a pillar with her arms folded.* “You know,” *she murmurs,* “in the Pavilion, a note like that was a business proposal. Here, I find it's a promise.” *She hooks a finger in your belt.* “And I keep my promises, shall we say, literally.”`,
      o("intimate", "Tell her you're holding her to every word", "Then I'm holding you to every word of it.",
        `*Her smile is slow and dangerous.* “Every word.” *She tugs you closer by the belt.* “There were a lot of words. I was very thorough. I always am.”`,
        "He wants the full contract honoured. Good. I wrote it with care.", { affection: 3 }),
      o("charm", "Ask what the third note said", "What did the third note say? I never got to it.",
        `*She leans in and whispers it against your ear, every word, slowly, in her softest voice.* *When she draws back, her eyes are wicked.* “That,” *she says,* “was the restrained one.”`,
        "I made him blush in a corridor. I'm keeping score, and the score is all mine.", { affection: 3, awe: 1 }),
      o("villain", "Remind her the envoy is still in the hall", "The Alliance envoy is twenty paces away, Qing.",
        `*She laughs, low.* “Then you'll have to be very quiet.” *She steps backward into a curtained alcove, pulling you with her.* “I've had a great deal of practice at quiet. You haven't. Let's see how you do.”`,
        "Twenty paces from a Righteous envoy. I've done worse in better company. Never with someone I wanted.", { affection: 2, awe: 1, corruption: 1 })
    ),
    S(
      `*The Silk-Lantern Wing, much later. The belt has been removed exactly as described. She's laughing, breathless, her grey silk half off her shoulders and her hair coming down, pushing you back onto the cushions.* “Twenty-two years I read men like books,” *she whispers.* “You're the only one I want to read aloud.” *Her lips brush your jaw.* “Tell me which page we're on.”`,
      fade("intimate", "'The one you haven't written yet.'", "The one you haven't written yet.",
        `*She stills for a heartbeat, then smiles against your mouth.* “Then I'll write it now,” *she breathes,* “and you'll read every line.” *The lamp goes out under a fall of grey silk.*`,
        "A page I haven't written. I've spent my whole life on other people's pages.", { affection: 4 }),
      fade("charm", "‘The one with the teeth.’", "The one with the teeth. I believe it continues.",
        `*She bursts out laughing.* “It does continue.” *She bites, gently, exactly where the note promised.* “Page two.” *The rest of the reading goes unrecorded.*`,
        "He's going to quote that note at me for a hundred years. I don't mind.", { affection: 3, awe: 1 }),
      fade("villain", "‘Mine. Every page of it.’", "Every page. All of it mine.",
        `*Her breath catches against your mouth.* “Yours,” *she agrees, low,* “and I chose to be.” *She pulls the last silk away herself.* “Never forget the second half of that sentence, my dear.”`,
        "Mine, he says. Chosen, I say. We're both right. That's the trick of it.", { affection: 3, corruption: 1 })
    )
  ),

  life(
    "liuqing_life04",
    "Flatterers by Trade",
    { afterTalk: "liuqing_life03", restHours: 48, minChapter: 6 },
    "The Snow Queen called Liu Qing a flatterer by trade. Liu Qing refused, on principle, to flatter her. Something unexpected came of it.",
    S(
      `*A joint council on the northern borders: Queen Leng Shuang's envoys in white, your officers, and Liu Qing's lantern reports spread across the table. The Queen herself reads one, then sets it down.* “Accurate,” *she says.* “For the work of a flatterer by trade.” *Nobody at the table reaches for their tea.* *Liu Qing does not stop smiling. She doesn't say anything at all.*`,
      o("noble", "Say the report is the best on the table", "That report is the best intelligence on this table, Your Majesty. Its author has earned better words.",
        `*The Queen regards you for a long, cold moment.* “…Noted.” *She inclines her head a fraction toward Liu Qing.* “The report is excellent. That is all.” *Liu Qing's eyebrows rise in genuine astonishment.*`,
        "He defended me to the Snow Queen, and she half-apologised. I'll be dining out on this for a decade.", { trust: 2, affection: 2 }),
      o("charm", "Let Liu Qing answer for herself", "Turn to Liu Qing with an open hand, and say nothing.",
        `*Liu Qing hums.* “Your Majesty is quite right. I am a flatterer by trade.” *She folds her hands.* “Which is why you may be certain I have never once flattered you. On principle. You're my only client I give the truth to for free.” *Somewhere at the back, Ying Xue snorts.*`,
        "He knew I could handle her. He let me. That's more than a defence.", { affection: 3, awe: 1 }),
      o("villain", "Remind the Queen who wrote her uncles' letters", "Your Majesty might recall that a flatterer's network found Cardinal Yin's hand on your uncles' letters.",
        `*Frost spreads a hand's width across the table.* *Then stops.* “…That is true.” *The Queen looks at Liu Qing directly for the first time.* “We were not told whose lanterns those were.” *A pause.* “We will remember it.”`,
        "He used the Queen's own wound to win me her respect. Ruthless. Correct.", { awe: 2, trust: 1 })
    ),
    S(
      `*Afterward, on the balcony, Liu Qing lights a pipe of sweet herb she only smokes when she's thinking.* “She's magnificent, you know. I've hated her for years on principle and admired her for years in secret.” *A lazy ring of smoke.* “Ten years on that throne and nobody's argued with her once. I know what that kind of silence costs.” *She glances at you.* “Do you think she minds sharing you with a courtesan?”`,
      o("noble", "Ask whether you mind sharing me with a queen", "Do you mind sharing me with a queen?",
        `*She laughs, low.* “Mind?” *She considers.* “I mind that she gets the throne room and I get the balcony. I don't mind her.” *Smoke.* “I'd like her to stop calling me a flatterer. That's all. It's a professional insult.”`,
        "He turned the question round. I answered honestly. I'm not sure I meant to.", { trust: 2, affection: 1 }),
      o("charm", "Tell her the Queen is jealous of her ease", "She's jealous of you. You're at ease in every room. She's never once been at ease in her own.",
        `*Liu Qing holds perfectly still, pipe halfway to her lips.* “Jealous of me.” *A slow, astonished smile.* “Oh, my dear. That's the nicest thing anyone's ever said to me about a rival. I'm going to be insufferable.”`,
        "The Snow Queen, jealous of a courtesan. I'll buy that rumour and never sell it.", { affection: 3 }),
      o("villain", "Suggest she make the Queen owe her", "Don't make her like you. Make her owe you. Debts outlast affection.",
        `*Her eyes narrow, interested.* “Owe me.” *She taps the pipe.* “There's a Tribunal cipher-clerk in Frostveil's own chancery. I've known for a month.” *A wicked hum.* “I've been saving him for a special occasion.”`,
        "He wants me to put a queen in my debt. I was already halfway there.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She knocks out the pipe.* “I could go to her tonight and give her the cipher-clerk in Frostveil's chancery. Free. The first free thing I've ever given a queen.” *Hum.* “Or I could keep it in my sleeve and let her keep calling me names. Shall we say… I want to know what you'd like.”`,
      o("noble", "Give it freely. Make a friend of her", "Give it to her freely. You two could be allies, and she has very few.",
        `*She stands, smoothing her grey silk.* “Freely.” *She looks at you sidelong.* “If she calls me a flatterer after this, I'm going to sulk for a century.” *She goes. She comes back very late, a little dazed, with a cup of Frostveil ice wine she says the Queen poured herself.*`,
        "She poured for me. The Snow Queen poured for a courtesan. I'll never tell anyone. I'll tell everyone.", { trust: 2, affection: 2, righteous: 1 }, { setFlag: "liuqing_life_queen_allied" }),
      o("villain", "Trade it, for a favour she can't refuse later", "Trade it. One favour from the Frost Crown, to be named later.",
        `*She smiles.* “One favour, to be named.” *She writes the terms on a slip of white paper.* “She'll hate it. She'll sign it.” *She looks at you.* “And when I name it, it'll be for you.”`,
        "A queen's favour in my sleeve. Twenty-two years ago I was sold for less.", { awe: 2, trust: 1 }, { setFlag: "liuqing_life_queen_allied" }),
      o("charm", "Keep it, and keep sparring with her", "Keep it. The two of you sparring is the best entertainment in the provinces.",
        `*She laughs.* “You just want to watch.” *She tucks the cipher-clerk's name back into her sleeve.* “Very well. I'll keep my secret and my principles. She can keep her throne.” *A hum.* “One day she'll need me. I'll be magnanimous. Mostly.”`,
        "He likes us fighting. Of course he does. So do I, a little.", { affection: 2, awe: 1 })
    )
  ),

  life(
    "liuqing_life05",
    "The Pavilion's Ashes",
    { afterTalk: "liuqing_life04", restHours: 36 },
    "The burned Jade Pavilion went up for sale. Liu Qing bought it, and decided what would stand on its ashes.",
    S(
      `*A letter from the Metropolis: the site of the burned Jade Pavilion is for sale. Three madams are bidding, and one of them has already bought girls for the new house.* *Liu Qing reads it twice, then a third time.* “I was nine. The stairs were cedar. They smelled of it even after the fire.” *She folds the letter into a perfect square.* “I'd like to buy the ashes, my dear. I'd like to know what you think I should do with them.”`,
      o("noble", "Buy it. Free the girls first, before anything", "Buy it. And buy the girls' contracts before the ink dries, before anything else.",
        `*She's already nodding.* “Before anything.” *She writes three names on a slip.* “Lan, Xiao Mei, and one they haven't named yet. Eight years old.” *Her hand is steady.* “Twelve hundred stones. I'll pay it from my own purse.”`,
        "He thought of the girls before the building. That's the order I'd want, too.", { trust: 3, righteous: 2 }),
      o("charm", "Outbid the madams, by one copper", "Outbid them all by one copper. Let them know who's buying.",
        `*A slow, satisfied smile.* “By one copper.” *She hums.* “Linyu taught you that, didn't she? Or you taught her.” *She writes the bid.* “They'll know the name on the deed. Every one of them knew me at nine.”`,
        "One copper over a madam's bid. Revenge, with arithmetic.", { affection: 2, awe: 1 }),
      o("villain", "Buy it, and the madams' debts with it", "Buy the site, and buy the three madams' debts while you're at it.",
        `*Her eyes go cool and glittering.* “All three.” *She considers the letter.* “One of them held my contract for a year. She used to count my teeth.” *Softly:* “I'll count her debts, then. Very carefully.”`,
        "He handed me the madams. Twenty-two years I've waited to be the one holding the paper.", { awe: 2, corruption: 2 }),
      o("villain", "[Dread] Send one line: the Sovereign has taken an interest", "Don't bid yet. Send the auctioneer one line: the Sovereign of Cloudpeak has taken an interest in the site.",
        `*She laughs, low and delighted, then stops and considers it properly.* “One line.” *She turns her brush over.* “Shall we say... the auction closes by evening, two of the madams remember urgent business in the south, and the third sends me the girls' contracts with a very long letter about her health?” *A soft hum.* “That's what your name does in the Metropolis now, my dear. People hear it and start apologising for things you haven't mentioned.” *She writes the line in her best hand and leaves a space beneath it for your seal.* “I'll still pay full price. I want a receipt. I'd just like them frightened while I count it out.”`,
        "One line with his name, and three madams who counted my teeth will be counting their own sins. I'll pay full price. It's the fear I'm buying.", { affection: 2, awe: 3 }, { req: { dread: 60 } })
    ),
    S(
      `*Standing in the burned shell of the Jade Pavilion a week later, she pushes a blackened beam with her shoe.* “Madam Rong taught me to read here. To pour. To listen.” *She looks up at the open sky where the roof was.* “Everything I am was built here. Everything I hate, too.”`,
      o("noble", "You were built here. You're not owned by it", "You were made here, Qing. You aren't owned by it any more.",
        `*She lets the silence hang, a lantern turned low.* “Made, not owned.” *She picks up a scorched cedar splinter and puts it in her sleeve.* “I'll keep that. The rest can go.”`,
        "Made, not owned. I'll teach that to every girl who walks through here.", { trust: 3, affection: 1 }),
      o("intimate", "Hold her among the ashes", "Say nothing. Put your arms around her in the burned hall.",
        `*She stiffens, then lets herself lean.* “Cedar,” *she murmurs against your shoulder.* “It still smells of cedar.” *She stays there until the wind changes.*`,
        "I came here to be strong. He let me not be, for a little while.", { affection: 3 }),
      o("noble", "Rong is gone, and you let her go", "You let Rong walk away. Whatever you build here, she isn't in it.",
        `*She nods slowly.* “I burned her contract in a teahouse lamp.” *A small breath.* “She sends me a letter every new year now. Badly spelled. Apologising.” *A wry hum.* “I read them. I don't answer. Yet.”`,
        "Mercy has a long tail. I'm learning to live with it.", { trust: 2, affection: 1 }, { req: { flag: "liuqing_rong_spared" } }),
      o("villain", "Rong is ruined. Let them see who built after", "Rong is ruined, and the city watched. Now let it watch what you build in her place.",
        `*A cool, satisfied smile.* “Ruined in public, replaced in public.” *She steps over the threshold.* “Yes. Let the whole Metropolis see who stands where she stood.”`,
        "Her name is a cautionary tale now. Mine will be the ending.", { awe: 2, corruption: 1 }, { req: { flag: "liuqing_rong_ruined" } })
    ),
    S(
      `*She stands in the centre of the ashes, where the main hall's stage used to be.* “So. What goes here, my dear?” *She lists it, as always, in threes:* “A school. A house of my own, that listens to the whole Metropolis for us. Or nothing at all: salt the ground and plant a garden.” *Hum.* “One thing.”`,
      o("noble", "A school. Every freed girl learns to read", "A school. Every girl bought out of a contract learns to read, to count, and to say no.",
        `*Her smile is radiant.* “To say no.” *She paces out the classrooms with her feet.* “And to pour wine for herself. And to listen, because listening is power.” *She looks at you.* “I'll teach the listening myself.”`,
        "A school where my Pavilion was. Madam Rong would choke on her tea.", { trust: 2, affection: 2, righteous: 2 }, { setFlag: "liuqing_life_school" }),
      o("villain", "A listening house of our own", "Rebuild it as a listening house, ours. Every secret in the Metropolis passes through here first.",
        `*She looks around the ashes with a new eye.* “Ours.” *She smiles slowly.* “Everyone talks in a pavilion, my dear. Shall we own the first one that only listens?” *She hums.* “No contracts. Paid wages. And every word, mine.”`,
        "The same walls, a new master. That's not a loss. That's a takeover.", { awe: 2, corruption: 2 }, { setFlag: "liuqing_life_listening_house" }),
      o("charm", "Let the girls you freed decide", "Ask the girls you bought out what they want built. It's their ashes too.",
        `*She blinks.* “Ask them.” *She laughs, short and astonished.* *She asks. The eight-year-old wants a school with a garden; Lan wants a teahouse; Xiao Mei wants both.* “A school with a garden and a teahouse,” *Liu Qing reports,* “and they want you to visit and be bad at sums.”`,
        "He let them choose. Nobody let us choose. That's the whole thing, isn't it.", { affection: 3, trust: 1 }, { setFlag: "liuqing_life_school" })
    )
  ),

  life(
    "liuqing_life06",
    "Smoke in the Velvet Court",
    { afterTalk: "liuqing_life05", restHours: 30, minChapter: 9 },
    "After the eclipse coup, Liu Qing went looking for the Cardinal's ears in the Velvet Abyss. She found a fox already listening.",
    S(
      `*Liu Qing comes back from the Velvet Abyss with smoke in her hair and the look of a woman who has been out-gossiped and cannot decide whether to be insulted or enchanted.* “Cardinal Yin ran upward through a crack in the sky. Every informant he owned is for sale tonight, my dear, at fire-sale prices.” *Hum.* “And every one of them has already been bought. By a fox.”`,
      o("charm", "Ask if Mei Ying outbid her", "Did Mei Ying outbid you?",
        `“Out-charmed.” *She sounds personally wounded.* “She wore my face to the auction, my dear. My face. Unpainted. She did the hum.” *A reluctant laugh.* “It was a very good hum.”`,
        "Nine hundred years of practice. I'll catch up. I'll need four hundred more years and a tail.", { affection: 2, awe: 1 }),
      o("noble", "Ask what she learned before the fox arrived", "What did you hear before the fox arrived?",
        `*She smiles, slow.* “The thing everyone missed.” *She sets down a scrap of paper.* “The Cardinal believed my report. The weak heart. The fainting at swords. He told the Tribunal you'd never survive the stair to the Upper Realm.” *Hum.* “He'll be very surprised.”`,
        "My lie went all the way up to the Tribunal's table. Best work I've ever done.", { trust: 2, awe: 1 }, { req: { flag: "liuqing_yin_fed_lies" } }),
      o("noble", "Ask whether anyone was hurt", "Before the gossip: were any of your lanterns hurt in the coup?",
        `*She softens.* “Two. Burned hands, nothing worse. I've sent Gu Wen's salve.” *She looks at you.* “You always ask that first. The Cardinal never did. Neither did my old patrons.”`,
        "He counts my people before my secrets. I'll remember that when the Cardinal's ears come up for sale.", { trust: 3 })
    ),
    S(
      `*She leans on the window frame.* “And the boy at the heart of it. Ye Xuan. Raised by the Cardinal and lied to every day of his life.” *A soft hum.* “I knew boys like him in the Pavilion. Trained to want exactly what someone else needed them to want. What did you do with him, my dear?”`,
      o("noble", "Burned the bloodline away. He's free", "The bloodline's gone. He's only himself now.",
        `*She closes her eyes.* “Only himself.” *A slow breath.* “That's the best thing you can give someone who was raised as a tool. It's terrifying. It's the best thing.” *She smiles faintly.* “I'd know.”`,
        "He freed another trained thing. He keeps doing that.", { trust: 2, affection: 2 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "Drank it, every drop", "I drank the bloodline's luck in a single breath.",
        `*She is quiet a moment, then shrugs, elegant.* “Then the Cardinal's harvest went to the right table.” *She traces a line on the glass.* “The boy will live. Poorer. Freer. That's often the same thing.”`,
        "He eats destinies. I've seen men eat worse at banquets and call it hospitality.", { awe: 2 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "Gave him a crown and a debt", "Gave him a prince's crown, and made sure he owes me for it.",
        `*A delighted hum.* “A crowned debtor.” *She tilts her head.* “The fox will love that. She loves anything with two masters.” *She looks sidelong.* “So do I, a little.”`,
        "Two rulers and one master. Elegant. I couldn't have arranged it better.", { awe: 2, affection: 1 }, { req: { flag: "ye_xuan_exploited" } }),
      o("intimate", "Ask about the boys she knew in the Pavilion", "Tell me about the boys you knew, the ones who were trained.",
        `*She hums half a phrase and lets it drop.* “Three. Musicians. Bought younger than me.” *Very softly:* “One of them is a fisherman now. He sends dried fish every winter. He can't write; it's always fish.” *A small laugh.* “I eat every one.”`,
        "He asked about them. Not about the Cardinal. About the boys.", { affection: 3, trust: 1 }),
      o("villain", "Say a tool that knows it's a tool is useful", "A tool who learns he's a tool is either very dangerous or very useful. Which is he?",
        `*She smiles thinly.* “Both, until someone decides.” *She tucks her hands into her sleeves.* “I was both, once. You decided.” *Hum.* “You decided well.”`,
        "He'd use the boy. I'd use the boy. We're well matched.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She turns from the window.* “Here's my question. The fox owns the Cardinal's ears now. I could fight her for them; it'd be ugly, glorious and very expensive. Or I could offer her a partnership: her nine hundred years, my lanterns.” *A long hum.* “Or I could send everything I've learned somewhere it'll hurt the Cardinal most.”`,
      o("noble", "Offer the fox a partnership", "Offer her a partnership. You'd be the two best ears in the provinces.",
        `*She considers, then laughs.* “She'll say yes just to see what I do with it.” *She drafts a note in her loveliest hand.* “Two brokers, one network. She'll want top billing. She won't get it.”`,
        "An alliance with a nine-tailed fox. I'll have to count my teeth after every meeting.", { trust: 2, affection: 1 }),
      o("villain", "Fight her for them. Win", "Fight her for them. Ugly and glorious. Win.",
        `*Her eyes gleam.* “Ugly and glorious.” *She cracks her knuckles, a thing you've never seen her do.* “She wore my face. I'm going to wear hers to the next auction, and do it better.”`,
        "A war of whispers with a fox. I haven't felt this alive since I bought my contract.", { awe: 2, corruption: 1 }),
      o("charm", "Send it all to the Snow Queen", "Send everything to Leng Shuang. The Cardinal wrote her uncles' letters. She's earned his ears.",
        `*She smiles slowly.* “The Queen.” *She seals a packet with white wax.* “She'll know where it came from. She'll pour me another cup of ice wine and pretend she doesn't.” *Hum.* “I'll pretend too.”`,
        "A gift to a queen who called me a flatterer. Best revenge there is: being useful.", { affection: 2, trust: 2 }, { req: { flag: "liuqing_life_queen_allied" } })
    )
  ),

  life(
    "liuqing_life07",
    "An Old Patron",
    { afterTalk: "liuqing_life06", restHours: 24 },
    "A man who once paid for Liu Qing's evenings came to Cloudpeak as an envoy. You argued about it. You also made up.",
    S(
      `*Minister Wen of the Imperial Court arrives at Cloudpeak with a trade embassy, a silk fan and a very good memory. In the Grand Hall, in front of everyone, he bows to Liu Qing and says, warmly:* “Little Qing! You look well. I still think of your plum wine.” *She smiles the old smile, the one from the Pavilion, and says nothing at all.*`,
      o("villain", "Tell Minister Wen to address her by title", "Minister. You'll address my Dao Partner by her title, or not at all.",
        `*The minister blanches and stammers an apology.* *Liu Qing's smile doesn't move. Later, in the corridor, she rounds on you.* “I didn't ask you to do that.” *Very quietly:* “I've handled Wen for fifteen years. I don't need you to own my insults for me.”`,
        "He defended me like a man defending property. I hate that I liked it for one breath.", { awe: 2, affection: -1 }),
      o("noble", "Let her answer him herself", "Say nothing, and watch her deal with him.",
        `*She lets the silence stretch until the minister shifts.* “Minister Wen. I'm afraid I've given up plum wine. I pour for myself now.” *Later, in the corridor, she isn't smiling.* “You just stood there. He spoke to me like I was still for sale, and you just stood there.”`,
        "He let me handle it, like I asked him to for years. Now I'm angry he did. I'm unfair. I know.", { trust: 2, affection: -1 }),
      o("charm", "Ask Wen how much he owes her still", "Minister, I hear you never settled your last bill at the Jade Pavilion.",
        `*The hall laughs; Wen goes purple.* *Liu Qing's fan snaps open to hide her mouth.* *Later, in the corridor, she says:* “That was very funny, and very cruel, and you made me into a joke about money in front of the whole court.” *Her voice is unsteady.* “I'm not a bill, my dear.”`,
        "Everyone laughed. At him. At me too. I can't tell which.", { awe: 1, affection: -1 })
    ),
    S(
      `*She stands in the corridor with her arms folded, angrier than you've seen her.* “Do you know what the worst part is? Not Wen. Wen is a fool.” *She looks away.* “It's that I felt it. The old smile came up all by itself. Fifteen years, and one fat minister says 'little Qing' and I'm nine on the cedar stairs.” *A breath.* “I'm not angry at you. I'm angry, and you're here.”`,
      o("intimate", "Then be angry at me. I can take it", "Then be angry at me. I'm here. I can take all of it.",
        `*She stares at you, then laughs: short, cracked.* “That's a terrible offer.” *She steps into your chest and lets out a long, shaking breath.* “I accept.”`,
        "He offered to be the wall I hit. Nobody ever offered. I just hit the wall.", { affection: 3, trust: 2 }),
      o("noble", "Ask what she needed from me in that hall", "Tell me what you needed from me in that hall. Next time, I'll do exactly that.",
        `*She thinks about it, honestly.* “To stand beside me. Not in front. Not behind.” *A small, rueful hum.* “I didn't know that until it went wrong. That's how one learns these things, shall we say. Badly.”`,
        "Beside. Not in front, not behind. He'll remember. He remembers everything.", { trust: 3, affection: 1 }),
      o("charm", "Offer to make Wen drink plum wine forever", "I could have him served plum wine at every meal until he leaves. Only plum wine.",
        `*A reluctant, wet laugh.* “Only plum wine.” *She wipes her eyes.* “He'd be drunk for a month.” *She leans against the wall.* “…Do it. But tell the kitchens it's from me.”`,
        "He made me laugh while I was furious. I'm still furious. I'm laughing.", { affection: 2, awe: 1 })
    ),
    S(
      `*Later, in her rooms, the anger has burned down to embers.* *She pours two cups of something that is pointedly not plum wine, and hands you one.* “We should have a word. For when a ghost from the Pavilion walks in. Something only you'll understand.” *Hum.* “So you know to stand beside me without my having to ask.”`,
      o("noble", "‘Cedar.’ For the stairs", "Cedar. For the stairs. If you say it, I'll come and stand beside you.",
        `*She turns her cup so the painted side faces you, an old Pavilion habit.* “Cedar.” *She nods slowly.* “Yes. That's the one.” *She touches her cup to yours.* “I hope I never have to say it. I'm glad I can.”`,
        "One word, and he'll come. I've never had a word like that.", { trust: 3, affection: 2 }),
      o("charm", "‘Plum wine.’ Wen's earned that", "Plum wine. Wen's earned the honour.",
        `*She laughs properly this time.* “He'll be immortalised as a code word for 'help me'.” *She drinks.* “That's the best revenge I've had all year, and I bought a burned pavilion.”`,
        "Wen is a code word now. I'll think of it every time I see him and smile.", { affection: 3 }),
      fade("intimate", "Kiss her instead of choosing a word", "Choose later. Set the cups aside and kiss her.",
        `*She lets the cup fall onto the cushions, uncaring.* “Later,” *she agrees against your mouth, and pulls you down, and the old smile is nowhere in it at all.*`,
        "No word needed tonight. Tomorrow we'll pick one. Tonight he's here.", { affection: 4 })
    )
  ),

  life(
    "liuqing_life08",
    "The Dark Lantern, Again",
    { afterTalk: "liuqing_life07", restHours: 40 },
    "Liu Qing hung the dark lantern at her door again, this time as a joke between you. It stopped being a joke very quickly.",
    S(
      `*A dark lantern hangs at the door of the Silk-Lantern Wing again: 'not receiving'. Beneath it, pinned with a hairpin, a note in her elegant hand: 'Except one. You know who you are. Bring nothing. Knock three times, then twice. If you knock wrong I'll make you start over.'*`,
      o("charm", "Knock wrong on purpose", "Knock four times, then once. Wrong, deliberately.",
        `*The door opens a crack. One eye, very amused.* “Wrong.” *It closes.* *You knock three, then two.* *It opens fully.* “Better. You'll pay for the first attempt.”`,
        "He knocked wrong to see what I'd do. I'll show him what I'll do.", { affection: 2, awe: 1 }),
      o("intimate", "Knock exactly right, softly", "Knock three times, then twice, softly.",
        `*The door opens before the last knock finishes, as if she was standing just behind it.* “You remembered the count.” *She smiles.* “Of course you did.”`,
        "He knocked like a secret. I've been waiting by the door like a girl.", { affection: 3 }),
      o("villain", "Take the lantern down and walk in", "Take the dark lantern off its hook, carry it in, and close the door behind you.",
        `*She's waiting by the lamp and laughs low at the sight of you holding it.* “Confiscating my sign.” *She holds out her hand for it.* “There's a fine for that.”`,
        "He took the lantern. Like it was his to take. Tonight it is.", { awe: 2, affection: 1 })
    ),
    S(
      `*Inside, one lamp and the smell of orchids. She wears plum gauze and nothing beneath it, and she's set out two cups of wine and a pipa (Ming Yue's spare) on the cushions.* “I learned to play badly so the men would feel clever teaching me.” *She plucks one wrong note.* “I can play properly, you know. Very properly. I've never played properly for anyone but her.” *She sets the pipa in her lap.* “Shall I?”`,
      o("intimate", "Ask her to play the real way", "Play the real way. I want to hear it.",
        `*She plays.* *It is nothing like the courtesan's tinkling; it's low and sure and very old, a tune from the river villages, and halfway through she stops looking at the strings and looks at you instead.*`,
        "I played for him like I play for Yue'er. With nothing held back.", { affection: 3, trust: 1 }),
      o("charm", "Ask her to play badly, and teach her", "Play badly. I'd like to feel clever, teaching you.",
        `*She laughs, delighted, and plays deliberately terribly while you correct her fingering.* *Your hands on hers on the strings.* *The lesson doesn't last long.*`,
        "He wanted the old game, but he played it to make me laugh. That's the difference.", { affection: 3, awe: 1 }),
      o("noble", "Tell her she doesn't need to perform tonight", "You don't need to perform anything tonight, Qing.",
        `*She sets the pipa down slowly.* “No performance.” *She looks at her own hands.* “Do you know how hard that is? I don't know what I am without one.” *A small smile.* “Help me find out.”`,
        "No performance. I'll have to improvise. I was never good at improvising.", { trust: 3 })
    ),
    S(
      `*The pipa is set aside. She draws you down onto the cushions, plum gauze sliding off one shoulder and then the other, and pauses with her lips a breath from yours.* “Eighteen years that lantern meant someone else decided,” *she murmurs.* “Now it means you and I are busy.” *Her fingers find your sash.* “Tell me to slow down, my dear. I won't. But tell me anyway.”`,
      fade("intimate", "'Slow down. I'd like to remember all of it.'", "Slow down. I'd like to remember every moment of this.",
        `*She does slow down, deliberately, devastatingly, until every untied knot is an event.* “Remember this, then,” *she whispers,* *and the lamp goes out under her hand.*`,
        "He wants to remember. Then I'll give him something worth it.", { affection: 4 }),
      fade("charm", "'Don't you dare slow down.'", "Don't you dare slow down.",
        `*She laughs, low and wicked.* “As my partner commands.” *She doesn't slow down at all, and the lantern at the door sways for a long time.*`,
        "He commanded. I obeyed. Nobody needs to know which of us was really in charge.", { affection: 3, awe: 1 }),
      fade("intimate", "‘Ming Yue is playing outside. Listen.’", "Listen. Ming Yue is playing under the window.",
        `*Faintly, from the courtyard, a pipa: the melody from your ceremony.* *Liu Qing's eyes fill and she laughs at the same time.* “She knows,” *she whispers.* “She always knows.” *She pulls you down into the music.*`,
        "Yue'er playing below, him above me, and both of them mine. What a strange, rich life.", { affection: 4, trust: 1 }, { req: { flag: "liuqing_life_trio" } })
    )
  ),

  life(
    "liuqing_life09",
    "Ciphers Above the Clouds",
    { afterTalk: "liuqing_life08", restHours: 36, minChapter: 10 },
    "In the Upper Realm, Gu Qingcheng's last ledger broke the Tribunal, and half its ciphers came through Liu Qing's lanterns. She asked what her network is for now.",
    S(
      `*The Citadel's guest pavilion in the Upper Realm, white jade and silence. Liu Qing and Gu Qingcheng are sitting on the floor surrounded by cipher sheets like two girls with a puzzle, and Liu Qing looks up as you enter, eyes very bright.* “We did it, my dear. Every bargain Cang struck with the Script. Qingcheng's ledgers, my lanterns. Every line matched.” *Hum.* “Three thousand years of lies, unpicked by a spy and a courtesan.”`,
      o("noble", "Tell them both they did what armies couldn't", "The two of you did what no army in the Nine Provinces could do.",
        `*Gu Qingcheng hides her face in her sleeve. Liu Qing doesn't.* “We did, didn't we.” *She looks at the cipher sheets as if seeing them for the first time.* “All those drunk elders. All those cups.” *Softly:* “It was for something.”`,
        "Twenty-two years of listening, and it brought down the Tribunal. I'll sleep well tonight.", { trust: 2, affection: 2 }),
      o("charm", "Ask which of them did the hum", "And which one of you hummed when you found the last cipher?",
        `“Both,” *says Gu Qingcheng dryly,* “in different keys.” *Liu Qing laughs and throws a cipher sheet at you.* “She sang. Actually sang. I have witnesses.”`,
        "He made Qingcheng laugh. She hasn't laughed in this city in a decade.", { affection: 3 }),
      o("villain", "Ask what else the ciphers say", "Cang is finished. What else is in those ciphers?",
        `*The two women exchange a look.* “Names,” *Liu Qing says.* “Every family in the Upper Realm that took Tribunal silver. Every one of them.” *She taps a stack.* “They don't know we know.”`,
        "He went straight for the leftovers. The leftovers are the feast.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She stands and stretches, cipher-ink on her fingers.* “And the old man himself. Patriarch Cang.” *Her voice softens.* “Qingcheng says he was your first disciple. The boy with the torch.” *She looks at you carefully.* “What happened in the hall of stopped clocks, my dear?”`,
      o("intimate", "He died holding my sleeve. My student again", "I broke his bargain. He died an hour later, very old, holding my sleeve.",
        `*She crosses the room and takes your hand, ink and all.* “An hour of being only your student.” *A soft hum.* “That's more than most of us get from the people who hurt us.”`,
        "He forgave his betrayer. I forgave Rong, or tried. I know what it costs.", { affection: 3, trust: 2 }, { req: { flag: "cang_released" } }),
      o("villain", "I took back every year he stole", "I took back every year the Script paid him.",
        `*She is quiet a moment.* “Ten thousand years, collected.” *She looks at you with something between awe and a shiver.* “I've seen men call in debts. I've never seen one call in a lifetime.”`,
        "He collected in years. I'll never be able to price him again.", { awe: 3, corruption: 1 }, { req: { flag: "cang_devoured" } }),
      o("charm", "He lives. He rules. For me", "He lives, and keeps his title. The Tribunal rules in my name now.",
        `*A slow, delighted hum.* “A puppet patriarch.” *She gestures at the ciphers.* “Then all of this is yours to read, and he'll sign whatever we decode.” *Her smile is wicked.* “Oh, my dear. That's beautiful.”`,
        "A Tribunal on a string. Qingcheng and I will hold the string.", { awe: 2, affection: 1 }, { req: { flag: "cang_kept" } }),
      o("noble", "Tell her it's done, and she helped end it", "It's finished, Qing. And you were part of how it finished.",
        `*She nods slowly.* “Part of it.” *She looks at her inky hands.* “I've been the tool in so many people's endings. It's strange to be one of the hands.” *She smiles.* “Good-strange.”`,
        "One of the hands. Not the tool. I'll get used to it.", { trust: 2, affection: 1 }),
      o("intimate", "Ask how she feels, so close to the throne", "How does it feel to be here, above the clouds, after everything?",
        `*She looks out at the white jade city.* “Like I'm wearing someone else's shoes and they fit.” *A hum.* “Nine years old on cedar stairs, and now I'm reading the Tribunal's mail.” *Softly:* “I wish Rong could see. I wish she couldn't.”`,
        "He asked how I feel. In the Upper Realm. Of all places to be asked.", { affection: 3 })
    ),
    S(
      `*She gathers the ciphers into a careful pile.* “Here's the real question. My lanterns run from the Harbour to the Upper Realm now. Every whisper in the provinces passes a lantern sooner or later.” *She lists, as always, in threes:* “I could keep it ours: your eyes, only yours. I could open it: let it tell the truth to anyone who asks. Or I could burn it, and go back to being a woman who listens for fun.” *Hum.* “One thing.”`,
      o("noble", "Open it. Let truth be free, like fate", "Open it. Let anyone in the provinces buy the truth for a copper, the way they'll one day buy their own fate.",
        `*She stares at you, then begins to laugh, softly, disbelieving.* “A courtesan's network, open to farmers.” *She writes on the top cipher: ‘For anyone who asks.’* “Madam Rong would die. Linyu will want to invest.”`,
        "Every secret I ever bought, given away. It's the most expensive thing I'll ever do. It feels like breathing.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "liuqing_life_network_open" }),
      o("villain", "Ours. Your eyes, and mine, and no one else's", "Keep it ours. Your eyes and mine, and nobody else's, ever.",
        `*She smiles slowly and ties the ciphers with plum silk.* “Ours.” *She tucks them into her sleeve.* “Then every lie told in the Nine Provinces will be told to us first.” *A low hum.* “I'll wear it like a necklace.”`,
        "The whole world whispering into my ear, and only one person I tell.", { awe: 2, corruption: 2 }, { setFlag: "liuqing_life_network_private" }),
      o("intimate", "Whatever you choose. It's yours, not mine", "It's yours, Qing. You built it. Choose, and I'll stand beside you.",
        `*The soft hum at the end of her breath doesn’t come.* *Then she separates the ciphers into two piles.* “Half open. Half ours.” *She looks at you.* “The open half for the farmers. The other half for the day someone tries to sell me again.” *She smiles.* “Beside, you said. Good.”`,
        "He gave me the choice. I chose both halves of myself.", { trust: 3, affection: 2 }, { setFlag: "liuqing_life_network_open" })
    )
  ),

  life(
    "liuqing_life10",
    "What Whispers Are For",
    { afterTalk: "liuqing_life09", restHours: 48, minChapter: 12 },
    "After the Echo War, Liu Qing told you what she wants to be when no one is writing the story any more. Then she told you something without words.",
    S(
      `*The night after the Echo War. Ming Yue is asleep with her pipa still in her arms; she played until her fingers bled while Chi Lian's fire drowned Chu Tianming's Echo. Liu Qing sits beside her, smoothing her hair, and looks up as you come in.* “She was magnificent,” *she whispers.* “I've only ever seen her play to please people. Tonight she played to kill.” *Hum.* “I didn't know I could love her more. I was wrong about that, it seems.”`,
      o("noble", "Tell her Ming Yue saved a lot of lives tonight", "She saved a great many lives tonight. So did your lanterns.",
        `*She nods.* “We counted the Echo's army by lantern-light. Every one of them, before they reached the line.” *She looks at her sleeping lover.* “And she played. And I counted. And you fought.” *Softly:* “Three things. One thing.”`,
        "We all did our part. I've never been part of something before. Only bought and sold through it.", { trust: 2, affection: 2 }),
      o("intimate", "Sit with them both until morning", "Sit down beside them. Say nothing.",
        `*She leans her head against your shoulder and keeps her hand in Ming Yue's hair.* *Nobody says anything until the candle is a stub. Outside, the wound in the sky glows red over a quiet battlefield.*`,
        "The three of us, in the dark, alive. I'll remember this when I'm a thousand.", { affection: 4 }),
      o("charm", "Ask if Ming Yue's fingers will heal in time", "Will her fingers heal before she demands to play at the victory feast?",
        `*Liu Qing laughs very softly so as not to wake her.* “She'll play with bandages. She'll play badly on purpose so everyone feels clever.” *Hum.* “She learned that from me. I'm so proud.”`,
        "He made me laugh over her bloody fingers. Somehow it helped.", { affection: 3 })
    ),
    S(
      `*Later, on the balcony.* “When it's over (when the pen is broken, or yours, or eaten), what happens to someone like me?” *She lists it lightly, the way she does when it matters most:* “A broker with nothing to broker. A courtesan with no house. A partner with no war.” *A long breath.* “I'm frightened I'll be bored, my dear. I'm frightened I'll be useless. I'm frightened I'll be happy and not know how.”`,
      o("noble", "The school will need its teacher", "The school on the Pavilion's ashes will need its teacher for a very long time.",
        `*Her face softens.* “The girls.” *She smiles.* “Lan can read now. Xiao Mei can lie better than I could at her age.” *A hum.* “There'll always be someone who needs to learn to say no. I'll never be useless.”`,
        "He reminded me of what I built. I forget. He never does.", { trust: 2, affection: 2 }, { req: { flag: "liuqing_life_school" } }),
      o("noble", "The open lanterns will need a keeper", "The lanterns you opened will need someone who knows what truth is worth.",
        `*She looks out at the dark provinces, where lanterns are still burning in a thousand windows.* “Someone who knows the price.” *A slow smile.* “That's me. That's always been me.”`,
        "A keeper of free whispers. I couldn't have invented a better job.", { trust: 3 }, { req: { flag: "liuqing_life_network_open" } }),
      o("villain", "There'll always be secrets. You'll hold them", "There will always be secrets, Qing. Pen or no pen. You'll hold all of them.",
        `*Her eyes go cool and pleased.* “Always.” *She hums.* “People don't stop lying because Heaven stops writing. They lie more.” *She tucks her hands into her sleeves.* “I'll be very busy.”`,
        "He's right. A world with no script is a world full of whispers. My kind of world.", { awe: 2, corruption: 1 }),
      o("intimate", "Then learn happy. I'll teach badly", "Then you'll learn to be happy, and I'll teach you very badly, so you feel clever.",
        `*She bursts out laughing.* “My own trick.” *She leans into you.* “Teach me badly, then. Every day.” *A soft hum.* “I'll be an excellent student. Eventually.”`,
        "Happiness taught badly by the Sovereign of Cloudpeak. I'll pay attention.", { affection: 4 })
    ),
    S(
      `*She turns to you on the balcony, unpainted, grey silk, the red light of the wound in the sky on her face.* “I used to tell men what they wanted to hear. Now I'm going to tell you what I want.” *She ticks it off on her fingers:* “You. Her. A morning every day for a thousand years.” *Then she stops counting.* “That's all. That's everything.”`,
      fade("intimate", "Say her name again, every stroke", "Say her name, slowly, the way you did the night the hook hung empty.",
        `*She closes her eyes as if you'd touched her.* “Again.” *You say it again.* *She takes your hand and leads you inside, past Ming Yue's soft breathing, to the room with the dark lantern, and closes the door.*`,
        "My name, said like a vow. That's what I wanted from the start. I only learned it late.", { affection: 4 }),
      o("noble", "Promise her the thousand mornings", "A thousand mornings. Unpainted. I promise.",
        `*Her eyes shine.* “Unpainted.” *She slips a folded note into your sleeve, the way she does every morning.* *It says: ‘Still here.’*`,
        "Still here. I'll write it for a thousand years.", { trust: 3, affection: 2 }),
      o("charm", "Tell her that's three things, not one", "That's three things, Qing. You said one.",
        `*She laughs, helpless.* “It's one thing. It's always one thing.” *She kisses you, light and certain.* “You've just never learned to count properly, my dear.”`,
        "He'll never understand my arithmetic. Good. Then I'll have to keep explaining.", { affection: 3 })
    )
  ),
];

// =============================================================================================
// BAI ZHAN — Sworn Brother. A letter of his own, Han Feng's gourd, an innkeeper, the marshal, the road's end.
// Sets: baizhan_life_letter_burned / _letter_kept (01) · _courting / _hairpin_kept (03) ·
// _marshal_friend / _marshal_cold (05) · _school (07)
// =============================================================================================

const baizhan: CompanionTalk[] = [
  life(
    "baizhan_life01",
    "A Letter in His Own Hand",
    { minMilestones: 5, restHours: 24 },
    "Bai Zhan wrote his first letter himself, to a brother who can't read it. You decided together where it goes.",
    S(
      `*Bai Zhan stands in your doorway at dawn with a sheet of paper held flat between two fingers, as if it might cut him.* “Brother.” *A nod first, then the words.* “Wrote a letter. Took three nights.” *He doesn't hand it over.* “To Ke.”`,
      o("noble", "Wait until he decides to show you", "Say nothing. Wait for him to decide whether you see it.",
        `*He stands there for the time it takes the sun to clear the Gate. Then he holds it out.* “You taught me. Should see the work.” *His ears have gone red.*`,
        "He waited. He always waits. Makes it easier to hand things over.", { trust: 3 }),
      o("charm", "Offer to check the spelling", "I'll check the spelling. Teachers are allowed.",
        `*A grunt that might be a laugh.* “Spelling's fine.” *Pause.* “Mostly.” *He hands it over.* “'Brother' has two strokes too many. Liked how it looked.”`,
        "He made a joke so I didn't have to stand there feeling it. Good man.", { affection: 2 }),
      o("intimate", "Ask him to read it to you himself", "You wrote it. Read it to me yourself.",
        `*He freezes.* *Then he unfolds the paper and reads, slowly, every stroke a step on a hard road.*`,
        "Out loud. In my own voice. Never thought I'd do that.", { affection: 3, trust: 1 })
    ),
    S(
      `*The letter, in big careful characters:* 'Ke. Big brother writing. Food's on time now. I ride for a man who makes sure. I can read your letter. All of it. You were proud of me. I was proud of you. Should have said. Road's long. Bai Zhan.' *He folds it along the same creases.* “Short. Ke wrote short too.” *He looks at you.* “What does a man do with a letter to the dead?”`,
      o("noble", "Tell him it's the best letter you've read", "It's the best letter I've ever read, Brother. Every word earned.",
        `*He looks at the paper for the length of a mile marker.* “Earned.” *He nods once.* “Road was long. To those words.”`,
        "Best letter he's read. He's read the Tribunal's mail. Still said it.", { trust: 2, affection: 2 }),
      o("intimate", "Ask what he wanted to say and didn't", "Is there anything you left out?",
        `*His jaw works.* “Sorry.” *A breath.* “Wanted to write sorry. For not going north with him. Couldn't make the brush do it.”`,
        "One word I couldn't write. He found it anyway.", { affection: 3 }),
      o("villain", "Say the Script took him. Tell Ke you'll make it pay", "The Script starved him at the Iron Gate. Add a line: you'll make it pay.",
        `*A slow nod.* “Make it pay.” *He takes a brush from your desk and adds a line at the bottom, cramped and hard.* “There. Ke would like that. He liked to win.”`,
        "Vengeance in my own hand. Ke never got to hold a spear against the real enemy.", { awe: 2, trust: 1 })
    ),
    S(
      `*He holds the letter out between you.* “Frontier way is to burn it at a crossroads. Smoke goes where the road goes.” *A pause.* “Or keep it. Fold it with his. Two letters, brothers again.” *He waits.* “Your call too. You taught me the letters.”`,
      o("noble", "Burn it at the crossroads shrine. Together", "Burn it at the crossroads shrine, where we swore. I'll come.",
        `*At dusk, at the shrine below Cloudpeak, the letter catches slowly. He watches the smoke drift north.* “Road's that way,” *he says.* “He'll find it.” *He doesn't move until it's ash.*`,
        "Smoke going north. Ke's road. I said the words out loud and the wind took them.", { trust: 3, affection: 2 }, { setFlag: "baizhan_life_letter_burned" }),
      o("intimate", "Keep it with his. Write one every year", "Keep it with Ke's letter. And write him another every year.",
        `*He considers it, then folds the two letters together, his over his brother's.* “Every year.” *He tucks them inside his coat.* “Get better at it. He'll notice. He was a snob about handwriting.”`,
        "Two letters, one coat. Every year a new one. Something to get better at.", { affection: 3, trust: 1 }, { setFlag: "baizhan_life_letter_kept" }),
      o("charm", "Keep it. Han Feng will want to correct it", "Keep it. Otherwise Han Feng never gets to correct your grammar.",
        `*A real laugh, short and rough.* “He'd try.” *He folds it away.* “Old drunk can barely write his own name.” *He thumbs a notch on the shaft.* “Don't tell him I said.”`,
        "He made me laugh about a dead brother's letter. Ke would've liked him.", { affection: 2, trust: 1 }, { setFlag: "baizhan_life_letter_kept" })
    )
  ),

  life(
    "baizhan_life02",
    "Han Feng's Gourd",
    { afterTalk: "baizhan_life01", restHours: 30 },
    "A night on the wall with Bai Zhan, Han Feng and the gourd. Somebody mentioned an innkeeper. Bai Zhan pretended not to hear.",
    S(
      `*The Grand Mountain Gate's wall, past midnight. Han Feng, on the mountain this week, sits with his famous wine gourd; Bai Zhan sits beside him, polishing the spearhead. Han Feng waves you up.* “Sovereign! Sit. We're telling lies about the frontier. He's losing.” *Bai Zhan:* “Don't lie.” *Han Feng:* “Exactly. Losing.”`,
      o("charm", "Sit and claim you'll out-lie them both", "Sit down and announce you'll out-lie both of them before the gourd's empty.",
        `*Han Feng roars with laughter and passes you the gourd.* “A challenger! Go on, then.” *Bai Zhan, very dry:* “He's older than he looks. He'll win.”`,
        "Brother on the wall with us, drinking from the gourd. Like old campaigns. Better.", { affection: 3 }),
      o("noble", "Ask Bai Zhan for one true story instead", "No lies. Bai Zhan, tell me one true one. The nick for tonight.",
        `*He turns the spearhead.* “Nick twenty-two. Bandit chief at Seven Passes. Threw his axe, missed, cried.” *A pause.* “I bought him dinner. He drives for Linyu now.”`,
        "Brother remembers I tell one a night. Han Feng never does.", { trust: 2, affection: 1 }),
      o("villain", "Ask who's the worse drunk of the two", "Settle a question: which of you is the worse drunk?",
        `*They point at each other at the same moment.* *Han Feng:* “He sings.” *Bai Zhan, outraged:* “Once.” *Han Feng:* “For an hour. To a horse.”`,
        "Han Feng told about the horse. I'll never live it down. Worth it to see Brother laugh.", { affection: 2, awe: 1 })
    ),
    S(
      `*The gourd goes round twice. Han Feng nudges you, loud and conspiratorial.* “Has he told you about the Red Lantern Inn at the Border Market? Keeps a corner room for him. Every convoy. The widow who runs it.” *He winks.* “Mistress Hu. She saves him the good pickled radish.” *Bai Zhan polishes the spear very hard and says nothing at all.*`,
      o("charm", "Ask how good the radish is", "How good is this radish, exactly?",
        `*Bai Zhan stops polishing.* “Good.” *Long pause.* “Very good.” *Han Feng howls.* *Bai Zhan's ears are scarlet in the lantern light.*`,
        "Radish. I said radish twice. Like a boy.", { affection: 2 }),
      o("noble", "Leave it alone. It's his to tell", "That's his to tell or not, Han Feng.",
        `*Han Feng raises his hands, grinning.* “Fine, fine.” *Bai Zhan looks at you sidelong.* *Later, when Han Feng goes to fill the gourd, he mutters:* “…Thanks. Will tell you. Not tonight.”`,
        "He stopped it. Didn't ask. Will tell him. Soon.", { trust: 3 }),
      o("villain", "Note a widow's inn is a fine listening post", "A widow who runs an inn on the Border Market hears everything. Useful woman to know.",
        `*Bai Zhan looks at you flatly.* “She's not a post.” *He nods, slow.* “…She does hear everything.” *Grudging:* “Told me about the Tribunal envoy before Liu Qing did.”`,
        "Brother thinks of everything as useful. She's not. She is. Both.", { awe: 1, trust: 1 })
    ),
    S(
      `*Han Feng is asleep against the parapet, snoring into the gourd. Bai Zhan sits with the spear across his knees, looking at the road north.* “Swore to old Zhao over his body. Keep Linyu alive.” *A long breath.* “Did that. She's fine. Better than fine.” *He turns the spear.* “Then swore to you. Don't know what a man does when the oaths are kept and there's still road.”`,
      o("noble", "Keep riding. Swear to yourself for once", "Keep riding. And for once, swear something to yourself.",
        `*A nod first. The words take longer.* “To myself.” *He tries it, like a new saddle.* “…Don't know what I'd swear.” *A slow nod.* “Will think on it. Road's long.”`,
        "Swear to myself. Never occurred to me. I'm a spear. Spears don't swear to spears.", { trust: 3 }),
      o("intimate", "Tell him the road's better with company", "The oaths are kept. Now you get to choose company.",
        `*He looks at you.* “Company.” *His gaze slides, without meaning to, toward the road south. The Border Market. The inn.* *He catches himself.* “…Don't say anything.”`,
        "He saw where I looked. He didn't laugh. He's my brother.", { affection: 3 }),
      o("charm", "Suggest he start with the radish", "You could start with the radish. Thank her for it properly.",
        `*He snorts.* “Thank her for the radish.” *He considers.* “…Could do that.” *He considers longer.* “Need a reason to go. Convoy's not till the new moon.”`,
        "Thank her for radish. Simple. I can do simple.", { affection: 2, trust: 1 })
    )
  ),

  life(
    "baizhan_life03",
    "The Red Lantern Inn",
    { afterTalk: "baizhan_life02", restHours: 36 },
    "Bai Zhan showed you the hairpin he bought for Mistress Hu of the Red Lantern Inn. You decided together what a frontier man does with it.",
    S(
      `*He comes to you at the stables with his convoy saddlebags and a small wrapped bundle he keeps touching.* “Going to the Border Market. Convoy.” *Nod.* “Also this.” *He unwraps a plain silver hairpin, a lantern worked at its head.* “Bought it last spring. Carried it four convoys. Never gave it.” *A breath.* “Need advice. Never needed this kind.”`,
      o("noble", "Ask him to tell you about her", "Tell me about her first.",
        `*He thinks.* “Hu Mei. Thirty-four. Husband died in a bandit raid. Runs the inn alone. Throws drunks out herself.” *Pause.* “Laughs loud. Saves me radish. Asked me once why I never smile.” *He looks at the pin.* “Didn't answer. Wanted to.”`,
        "Said it all out loud. Sounded like a lot. Is a lot.", { trust: 3 }),
      o("charm", "Note the lantern on it isn't subtle", "A lantern. On a hairpin. For the woman who runs the Red Lantern Inn. Subtle, Brother.",
        `*He looks at it as if seeing it for the first time.* “…Not subtle.” *Silence.* “Is that bad?” *He's genuinely asking.*`,
        "Not subtle. Never been subtle. Don't know how to start now.", { affection: 2 }),
      o("villain", "Ask why four convoys. What stopped him?", "Four convoys. What stopped you, each time?",
        `*He turns the pin.* “Spear.” *He means the black thread you once saw, the one marked for Correction.* “Man marked to die shouldn't give hairpins.” *He looks up.* “Then you cut it. Still felt marked.”`,
        "Said the true thing. Thread's gone. Habit stayed.", { trust: 2, awe: 1 })
    ),
    S(
      `*He wraps the pin again, carefully.* “Frontier men don't court. They ask, once, plain, and ride off if it's no.” *He looks at you.* “Lords court. Poems. Linyu says flowers. Han Feng says sing.” *Grimly:* “Not singing.”`,
      o("noble", "Ask once, plain. That's who you are", "Ask her once, plain. That's who you are; she knows it already.",
        `*Relief crosses his face.* “Plain.” *He nods.* “Can do plain.”`,
        "Plain. He said plain is fine. Plain is all I've got.", { trust: 2, affection: 1 }),
      o("charm", "Offer to write a poem he can recite", "I'll write you a poem. Four lines. You recite.",
        `*He looks at you with deep suspicion.* “Four.” *Pause.* “…Two.” *You negotiate it down to one line. He practises it six times in the stable, to a horse.*`,
        "One line. To a horse. Han Feng can never know.", { affection: 3 }),
      o("intimate", "Tell him to tell her why he never smiled", "She asked why you never smile. Answer her this time.",
        `*He thumbs the spear-shaft, finding one of its old notches.* “Because nobody was coming home.” *He says it to the pin, very quietly.* “That's the answer.” *He breathes out.* “Can say that. Maybe.”`,
        "Found the words in a stable. Brother knew where they were.", { affection: 3, trust: 1 })
    ),
    S(
      `*He swings into the saddle with the bundle inside his coat, over the two letters.* “Last thing. If she says no, I come back and we don't talk about it.” *Nod.* “If she says yes…” *He stops. He hasn't thought that far.* “…Don't know. Never planned for yes.”`,
      o("noble", "Go and ask. I'll keep the road clear", "Go and ask her, Brother. I'll keep your road clear.",
        `*He nods once, sharp as an order.* “Going.” *He rides out of the Gate at a trot, then, halfway down, at a gallop.*`,
        "Rode faster than the convoy. Wagons can catch up.", { trust: 2, affection: 2 }, { setFlag: "baizhan_life_courting" }),
      o("charm", "If she says yes, you buy the whole inn a drink", "If she says yes, you buy the whole inn a round. On me.",
        `*A slow, real smile.* “Whole inn.” *He settles his spear.* “Drivers'll drink the cellar dry.” *He rides out whistling, badly, which nobody at Cloudpeak has ever heard him do.*`,
        "Whistling. I was whistling. Don't tell Han Feng.", { affection: 3 }, { setFlag: "baizhan_life_courting" }),
      o("villain", "Keep the pin until the roads are safe", "Keep the pin one more convoy. Ask when the roads are safe and you can stay.",
        `*He considers it soberly.* “When I can stay.” *He nods, slowly, and doesn't look disappointed so much as relieved.* “One more convoy. Then I'll know what I'm offering.”`,
        "One more convoy. Sensible. Coward's sense, maybe. Will find out.", { trust: 2, awe: 1 }, { setFlag: "baizhan_life_hairpin_kept" })
    )
  ),

  life(
    "baizhan_life04",
    "Grain for the Abyss",
    { afterTalk: "baizhan_life03", restHours: 36, minChapter: 9 },
    "You and Bai Zhan ran a grain convoy into the Velvet Abyss in the days after the eclipse coup. He counted every wagon home.",
    S(
      `*The Velvet Abyss after the eclipse coup: streets of silk and smoke, half the city hungry. Bai Zhan's convoy of forty wagons winds down the cliff road with Cloudpeak grain.* *He rides beside you.* “Ambush ahead. Narrow bend. Cardinal's leftovers, likely.” *He sniffs the wind.* “Twenty men. Bad ones. Want the grain or want us dead. Maybe both.”`,
      o("noble", "Ride ahead and offer them a share", "Ride ahead with me. We'll offer them a share. Hungry men can be fed instead of fought.",
        `*He considers, then nods.* “Ate last at the Iron Gate, those kind.” *You ride into the bend with open hands. Twelve of the twenty come down out of the rocks for bread. The other eight run.*`,
        "Brother fed the ambush. Ke would have liked that. Fewer graves.", { trust: 3, righteous: 2 }),
      o("villain", "Let them strike, then close the trap", "Let them strike the lead wagon. Then close both ends of the bend.",
        `*A slow nod.* “Bait wagon.” *He signals the drivers. When the ambush springs, his spear is already moving.* *Afterward he counts the dead without expression.* “Nineteen. One got away. Told him to tell the others.”`,
        "Clean work. Brother thinks like a frontier captain. Better.", { awe: 2, demon: 1 }),
      o("charm", "Ask how he knows it's twenty", "How do you know it's twenty?",
        `“Birds.” *He points.* “Crows left the bend. Twenty men stink like twenty men.” *A shrug.* “Ying Xue taught me some. Didn't tell her I learned it.”`,
        "He asks how. Makes me feel like the teacher for once.", { affection: 2 })
    ),
    S(
      `*In the city's central square, people crowd the wagons. Among them, a young man with his mother's eyes helps unload sacks without being asked, as though he needs something to do with his hands. Bai Zhan watches him.* “That's him. The boy they raised to take the throne.” *He grunts.* “Lifts properly. Back straight.”`,
      o("noble", "Tell him the boy's free now", "That's Ye Xuan. His destiny burned away. He's just a young man who lifts properly.",
        `*Bai Zhan watches him a while longer.* “Good.” *He hands the boy a sack.* “Hold it from the bottom.” *Ye Xuan does.* “Better.”`,
        "Another one Brother let go. Lifts sacks now. Better life than a throne.", { trust: 2, affection: 2 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "Tell him the boy's luck is in your veins now", "I drank his destiny. What's left is just a boy with good posture.",
        `*Bai Zhan is quiet.* “Took it all.” *He looks at the boy.* “Still lifting.” *A nod.* “Good. Man works with what's left. All of us do.”`,
        "Brother eats fortunes. Boy still lifts sacks. World's strange.", { awe: 2 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "Tell him the boy's a prince who owes us", "He wears a prince's crown now, and owes me for it.",
        `*Bai Zhan snorts.* “Prince unloading grain.” *He watches.* “Better prince than most. Knows what grain weighs.”`,
        "Prince with a sack. Should be more of those.", { affection: 2, awe: 1 }, { req: { flag: "ye_xuan_exploited" } }),
      o("noble", "Ask whether he sees Ke in him", "Do you see your brother in him?",
        `*He takes his time, as roads do.* “Bit.” *The quiet stretches.* “Young. Told what to want.” *He hands the boy a water skin.* “Ke wanted to be a cavalryman because I was. Never asked himself.”`,
        "Brother sees what I see before I say it.", { affection: 3 }),
      o("villain", "Note a hero's hands are a hero's hands", "Destiny or none, a hero's hands remember. Watch him.",
        `*He nods slowly.* “Will watch.” *His grip shifts on the spear.* “Not unkindly. Just watch.”`,
        "Brother doesn't trust easy. Neither do I. Good.", { trust: 1, awe: 1 })
    ),
    S(
      `*Dusk. The wagons are empty. Bai Zhan walks the line, counting.* “Forty wagons. Forty drivers. Forty horses.” *He stops at the last one.* “Everyone home.” *He sits on the tailboard.* “That's the only thing I ever wanted to say at the end of a road.”`,
      o("noble", "Say it with him: everyone home", "Everyone home. Say it again, Brother.",
        `*He looks at you.* “Everyone home.” *Then, with something almost like a grin:* “Everyone home.” *The drivers around the fire pick it up, a ragged chant into the Abyss's smoky dusk.*`,
        "Said it three times. Drivers took it up. That's a new road-song now.", { trust: 2, affection: 2 }),
      o("intimate", "Sit on the tailboard beside him", "Sit on the tailboard beside him and share the waterskin.",
        `*He passes it without a word.* *You sit until the last light goes, two men on an empty wagon in a city of silk.* “Good road,” *he says at last.*`,
        "Good road. Good company. Don't need more words.", { affection: 3 }),
      o("charm", "Tell him Mistress Hu would be proud", "Mistress Hu would be proud. Forty out, forty home.",
        `*His ears go red even in the dusk.* “Would tell her.” *A pause.* “…Will tell her.” *He fiddles with the spear.* “She'd say I'm boasting.” *Another pause.* “I'd let her.”`,
        "Thinking of her in the Abyss. Thinking of telling her. Road's changed.", { affection: 2, trust: 1 }, { req: { flag: "baizhan_life_courting" } })
    )
  ),

  life(
    "baizhan_life05",
    "Spear Against Marshal",
    { afterTalk: "baizhan_life04", restHours: 48, minChapter: 6 },
    "Bai Zhan asked Yan Feiyan for a spar before the whole sect. It was the first time they'd faced each other with weapons since the barracks.",
    S(
      `*The Celestial Martial Arena at dawn. Half the sect is in the stands because word has spread: Bai Zhan has challenged Marshal Yan Feiyan, on the mountain this week, to a spar. Spear against shield.* *Bai Zhan stands at the edge of the sand, checking his grip.* “Asked him myself.” *Nod.* “Need you to call it. Fair.”`,
      o("noble", "Ask what he wants out of it", "What do you want out of this, Brother?",
        `*He thinks.* “To hit him once. Honest. With everyone watching.” *A breath.* “Then stop wanting to.”`,
        "Said it straight. Hit him once, then stop. That's the whole thing.", { trust: 3 }),
      o("charm", "Bet Han Feng a gourd on the outcome", "Turn to Han Feng in the stands and bet a full gourd on Bai Zhan.",
        `*Han Feng takes the bet loudly, on the marshal. Bai Zhan glares at both of you.* “Not a horse race.” *But he rolls his shoulders, and you can see it's loosened something.*`,
        "Brother bet on me. Han Feng bet against. Han Feng's always wrong.", { affection: 2 }),
      o("villain", "Tell him not to hold back", "Don't hold back. Neither will he.",
        `*He nods once.* “Won't.” *He looks across the sand at Yan Feiyan, who is strapping on his shield.* “He'll want me not to. That's the kind he is.”`,
        "No holding back. That's respect, between soldiers.", { awe: 2, trust: 1 })
    ),
    S(
      `*They fight like two halves of a frontier: spear and shield, no flourish, every move a sentence. Sixty exchanges. Then Bai Zhan's spear slips past the shield rim and stops a finger's width from the marshal's throat, exactly where it stopped in the barracks.* *The arena goes silent.* *Yan Feiyan doesn't move.* “Again?” *he says hoarsely.* “Or done?”`,
      o("noble", "Call it: a clean point. Bai Zhan's", "Call it. A clean point to Bai Zhan.",
        `*Bai Zhan grounds his spear.* *Yan Feiyan lowers his shield and, after a moment, salutes him: an officer's salute.* “Clean,” *he says.* “Ke would've cheered.”`,
        "He said Ke's name. In front of everyone. Clean point.", { trust: 2, affection: 2 }),
      o("intimate", "Say nothing. Let Bai Zhan decide", "Say nothing. It's his to decide.",
        `*Bai Zhan stands with the spear at the marshal's throat for a long breath.* *Then he steps back and holds out his hand.* “Done.” *Yan Feiyan takes it.*`,
        "Brother let me choose. Chose done. Felt the weight go.", { affection: 3 }),
      o("villain", "Let the point stay there a moment longer", "Let the silence hold a moment longer before you call it.",
        `*The arena holds its breath. Bai Zhan's arm doesn't waver. Yan Feiyan's eyes don't either.* *At last you call it, and the spear drops.* *Bai Zhan looks at you afterward.* “Long moment.” *A nod.* “Needed it.”`,
        "Brother gave me the long moment. Didn't know I needed it till I had it.", { awe: 2, trust: 1 })
    ),
    S(
      `*After, in the empty stands, the two of them sit three seats apart with you between, not quite looking at each other.* *Yan Feiyan:* “Barracks has wine.” *Bai Zhan:* “Mess has better.” *A long silence.* *They both look at you.*`,
      o("charm", "Declare it a draw. Drink both", "It's a draw. Drink both. In that order.",
        `*Yan Feiyan barks a laugh.* *Bai Zhan's mouth twitches.* *That night the barracks and the mess both run dry, and in the morning the two of them are found asleep on the same bench under the rewoven banner.*`,
        "Drank with the marshal. Ke's marshal. Didn't hurt. Strange.", { affection: 3 }, { setFlag: "baizhan_life_marshal_friend" }),
      o("noble", "Suggest they drink to Ke, together", "Drink to Bai Ke. Both of you. He'd want that more than a duel.",
        `*Both men go still.* *Then Yan Feiyan stands.* “To Bai Ke.” *Bai Zhan stands too.* “Youngest on the list.” *“Best of them,”* says the marshal. *They drink the barracks wine without another word.*`,
        "Drank to Ke with the man who chose. Never thought I could.", { trust: 3, affection: 1 }, { setFlag: "baizhan_life_marshal_friend" }),
      o("villain", "Leave them to it. Some roads stay apart", "Leave them. Some roads only run side by side.",
        `*You go. Behind you, neither man moves.* *Later, Bai Zhan finds you.* “Didn't drink.” *Nod.* “Don't need to. Hit him once. Done.” *He doesn't sound bitter. He sounds finished.*`,
        "Side by side, not together. That's honest. That's enough.", { trust: 2, awe: 1 }, { setFlag: "baizhan_life_marshal_cold" })
    )
  ),

  life(
    "baizhan_life06",
    "She Counts When She's Scared",
    { afterTalk: "baizhan_life05", restHours: 30 },
    "Bai Zhan came to you about Zhao Linyu. He's been her guardian for ten years, and he's noticed something you hadn't.",
    S(
      `*Bai Zhan finds you in the Scripture Tower, which he has never entered voluntarily.* “Brother. About Linyu.” *Nod first.* “She gave me back old Zhao's oath. Said I'm free.” *He shifts his weight.* “Am. Don't feel it. Ten years watching her back. Can't stop.”`,
      o("noble", "Tell him he doesn't have to stop caring", "Being released from an oath doesn't mean you stop caring. It means you choose to.",
        `*He considers that, standing in the doorway.* “Choose to.” *A slow nod.* “Then I'll choose. Same thing as before. Feels different.”`,
        "Choose. Not sworn. Same work, different weight.", { trust: 3 }),
      o("charm", "Ask if she's paying him less now", "Is she still paying your wages, or are you working for free?",
        `*A grunt.* “Tried to stop. She doubled them.” *Pause.* “Out of spite.” *Another pause.* “She's a good girl.”`,
        "Doubled out of spite. That's Linyu. Brother knows her.", { affection: 2 }),
      o("villain", "Note a free spear is a more dangerous one", "A spear that guards by choice is more dangerous than one that guards by oath.",
        `*He looks at you.* “More dangerous.” *He seems pleased by the idea.* “Good. Let them know.”`,
        "Free spear. More dangerous. Brother sees spears clearly.", { awe: 2, trust: 1 })
    ),
    S(
      `*He finally comes in and stands by the window.* “She counts. When she's scared. Clicks the abacus. Counts tiles. Counts steps.” *He holds up his fingers.* “Twenty times this week. Haven't seen that since the creditors.” *He looks at you squarely.* “Don't know what it is. Know it's there. Thought you should.”`,
      o("noble", "Thank him. Say you'll find out", "Thank you, Brother. I'll find out what it is.",
        `*He nods.* “Knew you would.” *A pause.* “Don't tell her I said. She'd count me.”`,
        "Told him. My job done. His now. Good hands.", { trust: 3, affection: 1 }),
      o("intimate", "Ask him what he thinks it is", "You know her better than anyone. What do you think it is?",
        `*He looks down the road as if it might answer.* “Thinks she'll lose something.” *He shrugs.* “Always thinks that. Father, Vault, me.” *He looks at you.* “You, now. Biggest thing she's got. Scares her.”`,
        "Said what I think. Sounded wise. Didn't feel wise.", { affection: 2, trust: 2 }),
      o("villain", "Ask if anyone's threatening her", "Is someone threatening her? Give me a name.",
        `*His hand goes to his spear without thinking.* “Don't know of one.” *A grim nod.* “If there is, you'll have it first. Then me.”`,
        "Brother went straight for the name. So did I. We're the same, there.", { awe: 2 })
    ),
    S(
      `*He turns to go, then stops.* “One more.” *He doesn't look round.* “If you ever make her count like that on purpose…” *A breath.* “Brother or not.”`,
      o("noble", "Tell him he's right to say it", "You're right to say that. Hold me to it.",
        `*He nods once.* “Will.” *Then, almost gently:* “Won't need to. Know you.” *He leaves.*`,
        "Said it. He took it. That's brothers.", { trust: 3, affection: 1 }),
      o("charm", "Ask if that's a threat or a blessing", "Is that a threat, or a blessing?",
        `*He looks back.* “Both.” *He looks down the road.* “Frontier way.”`,
        "Both. Always both, with family.", { affection: 2, awe: 1 }),
      o("intimate", "Grip his forearm. Say 'she's family to me too'", "Grip his forearm and tell him she's family to you too.",
        `*He grips back, hard.* “Family.” *A breath.* “Good. Then we both watch.” *He goes out with his shoulders lighter than they came in.*`,
        "We both watch her now. Load's shared. Never had that before.", { affection: 3, trust: 1 })
    )
  ),

  life(
    "baizhan_life07",
    "Letters for the Road",
    { afterTalk: "baizhan_life06", restHours: 36 },
    "Bai Zhan has started teaching caravan children their letters at the Mountain Gate. He needed a second teacher, and he wanted it to be you.",
    S(
      `*Under the gatehouse eaves, six children of caravan drivers sit on upturned crates with sticks, scratching characters in the dirt. Bai Zhan walks between them like a drill sergeant.* “‘Road.’ Again.” *He spots you and nods.* “Brother. Need help. They ask questions.” *He sounds faintly betrayed.* “Lots.”`,
      o("noble", "Take a stick and sit with the smallest", "Take a stick and sit down with the smallest one.",
        `*The smallest, a girl of five, looks at you suspiciously and writes 'road' better than you do.* *Bai Zhan watches.* “She's the best,” *he says, as proud as a man can sound in three words.*`,
        "Brother sat in the dirt. Sovereign of Cloudpeak. Children don't know. Good.", { trust: 2, affection: 2 }),
      o("charm", "Ask the children what they want to write", "Ask the children what words they want to learn first.",
        `*A dozen answers at once: 'horse!' 'mother!' 'spirit stone!' ‘Uncle Bai!’* *Bai Zhan goes red.* “Not that one.” *They write it anyway, all six, very badly.*`,
        "Uncle Bai. Six times in the dirt. Can't stop looking at it.", { affection: 3 }),
      o("villain", "Ask why not hire a proper tutor", "The sect could hire a scholar for this.",
        `*He shakes his head once.* “Scholar teaches them they're stupid first.” *He looks at the children.* “I learned at thirty-three. Know how it feels. They won't feel it.”`,
        "Brother asked. Gave the reason. Reason is Ke, really. Didn't say.", { trust: 2 })
    ),
    S(
      `*When the children run off, he wipes the dirt-letters flat with his boot, one by one, as if it pains him.* “Drivers can't read their own manifests. Get cheated every market.” *He looks at the road.* “Ke couldn't read the ration list. If he could…” *He stops.* “Wouldn't have changed anything. Still.”`,
      o("noble", "It changes the next Ke's life", "It might not have saved him. It'll change the next Ke's life.",
        `*He's quiet.* “Next Ke.” *A slow nod.* “There's always a next one.”`,
        "Next Ke. That's who the stick's for.", { trust: 3 }),
      o("intimate", "Remind him how he learned. At night, after watch", "Remember how you learned? After watch, every night, with me. Start with 'road', then 'spear'.",
        `*Something softens in his face.* “Then 'brother'.” *He looks at the flattened dirt.* “Teaching them in that order too.”`,
        "He remembers the order. Road, spear, brother. Teaching it forward.", { affection: 3, trust: 1 }, { req: { flag: "baizhan_lessons_private" } }),
      o("charm", "Note Linyu would sponsor it in a heartbeat", "You know Linyu would fund this in a heartbeat. Ink, paper, a roof.",
        `*He snorts.* “And invoice me for it.” *A pause.* “…Already asked her. She bought fifty brushes before I finished the sentence.”`,
        "Linyu bought brushes. Brother guessed. Everybody knows me too well now.", { affection: 2 }, { req: { flag: "baizhan_lessons_shared" } }),
      o("villain", "Readers make better soldiers and spies", "Drivers who read make better scouts. Every caravan becomes a pair of eyes.",
        `*He considers that.* “Eyes on every road.” *He nods slowly.* “True. Not why I'm doing it.” *A pause.* “Won't stop you using it.”`,
        "Brother sees a network. I see six kids. We're both right.", { awe: 2 })
    ),
    S(
      `*He picks up the sticks and stacks them neatly.* “Want to do it proper. A room. A slate. Every convoy family, free.” *He looks at you.* “Need your seal. Not money. Linyu's got money. Need it to be Cloudpeak's.”`,
      o("noble", "Give it: 'The Road School of Cloudpeak'", "You'll have it. Call it the Road School of Cloudpeak.",
        `*He repeats it under his breath.* “Road School.” *A nod, then another, faster.* “Good name. Will paint the sign myself.” *Pause.* “Will spell it right.”`,
        "Road School. With my name on the founding stone. Ke's under it.", { trust: 2, affection: 2, righteous: 1 }, { setFlag: "baizhan_life_school" }),
      o("charm", "Only if you get to teach on feast days", "On one condition: I teach one lesson every feast day.",
        `*He looks at you with deep suspicion.* “You'll teach them the goose flute.” *Pause.* “…Fine. Feast days.”`,
        "Brother wants to teach. Can't play flute. Kids will love it.", { affection: 3 }, { setFlag: "baizhan_life_school" }),
      o("villain", "Yes, and every graduate rides for Cloudpeak", "Yes. And every child who learns there owes a year's service to the caravans.",
        `*He frowns.* “A year.” *He thinks about it.* “Paid?” *You nod.* “Then fine. Year on the road teaches more than slates.” *He sets the sticks down.* “Not a debt, though. A job.”`,
        "Brother makes everything pay. Fine. As long as it's paid fair.", { awe: 2, trust: 1 }, { setFlag: "baizhan_life_school" })
    )
  ),

  life(
    "baizhan_life08",
    "The Stair Above the Clouds",
    { afterTalk: "baizhan_life07", restHours: 40, minChapter: 9 },
    "Bai Zhan guarded the rear on the long stair to the Upper Realm. At the top, another spear was waiting for him.",
    S(
      `*The stair to the Upper Realm, a thousand steps above the clouds. Bai Zhan walks last, behind the whole court, spear on his shoulder.* “Rear guard.” *Nod.* “Somebody has to count everyone up.” *Halfway, he stops and looks down at the sea of cloud.* “Long way to fall.” *Then, very dry:* “Road's long.”`,
      o("charm", "Ask if he's afraid of heights", "Brother. Are you afraid of heights?",
        `“No.” *Immediately.* *Pause.* “Bit.” *Another pause.* “Don't tell the drivers.”`,
        "Admitted it. Halfway to Heaven. Brother laughed. Felt better.", { affection: 2 }),
      o("noble", "Walk the rear with him for a while", "Fall back and walk the rear with him.",
        `*He doesn't comment. But he matches his stride to yours, and after a hundred steps he says:* “Never thought a cart driver's son would climb to the Tribunal.” *A nod.* “Ke would've talked the whole way.”`,
        "Brother walked last with me. Lord walking last. Frontier respect.", { trust: 2, affection: 2 }),
      o("villain", "Note the Cardinal is waiting at the top", "Cardinal Yin will be waiting at the top with the Tribunal's guard.",
        `*His grip on the spear shifts.* “Man in white.” *He says it flatly.* “Paid Linyu's great-aunt. Paid the run on the Vault.” *He starts climbing again, faster.* “Good. Want to see his face.”`,
        "Man in white at the top. Climbing faster now.", { awe: 2 })
    ),
    S(
      `*At the top, the Cardinal has decided to be somewhere else. In his place stands the Tribunal's guard, and at its head, Marshal Ling Xiao, his spear grounded, studying Bai Zhan with professional interest.* “Caravan spear,” *Ling Xiao says.* “Frontier style. Haven't seen it in two hundred years.” *He lifts his weapon slightly.* “Will you show me? Not to the death.”`,
      o("noble", "Let them spar. Soldiers understand each other", "Let them spar. Two soldiers can talk better with spears than we can with words.",
        `*They spar on the white jade for a quarter-hour while the Tribunal's guard watches, baffled. Neither wins.* *Ling Xiao grounds his spear and bows.* “I've been guarding the wrong men for two hundred years.” *Bai Zhan nods.* “Easy mistake. Hard fix.”`,
        "Sparred with the Upper marshal. He fights honest. He's in the wrong army.", { trust: 2, affection: 2 }),
      o("villain", "Tell Bai Zhan to win, for Cloudpeak's face", "Win, Brother. Let the Upper Realm see what a caravan spear does.",
        `*Bai Zhan nods once.* *It takes him nine exchanges.* *Ling Xiao looks at the spear point at his chest and laughs, astonished.* “Nine. Two hundred years, and a cart driver's son does it in nine.” *Bai Zhan:* “Ten. Counted the feint.”`,
        "Won it for Brother's face. Felt good. Felt like old Zhao's convoy.", { awe: 3 }),
      o("charm", "Offer Ling Xiao a drink instead of a duel", "Offer the marshal Han Feng's gourd first. Duels go better with wine.",
        `*Ling Xiao stares at the gourd, then at you.* *Then he takes a long pull and passes it to Bai Zhan.* “Frontier wine.” *Bai Zhan:* “Han Feng's. Terrible.” *They spar afterward, badly, and laugh more than they fight.*`,
        "Upper marshal drank Han Feng's swill. Liked him for it.", { affection: 3 })
    ),
    S(
      `*Later, on the Citadel wall, Bai Zhan looks down at the clouds he climbed through.* “Marshal asked if Cloudpeak has room for a man who's guarded the wrong door for two hundred years.” *He turns the spearhead.* “Told him ask you. Then told him yes.” *Nod.* “Overstepped.”`,
      o("noble", "You didn't. Your word is good as mine", "You didn't overstep. Your word on the road is as good as mine.",
        `*He stands a little straighter.* “Good as yours.” *He doesn't say anything else for a road’s worth of quiet.* “…Will be careful with it.”`,
        "Good as Brother's word. Weight like a banner. Will carry it right.", { trust: 3, affection: 1 }),
      o("charm", "Fine. He reports to you", "Fine. Then he reports to you.",
        `*He looks horrified.* “Me.” *Then thoughtful.* “…Rear guard needs a second.” *A grim nod.* “He'll count stairs.”`,
        "An Upper marshal under me. Han Feng will never believe it.", { affection: 2, awe: 1 }),
      o("villain", "Note a defector is a lever on the Tribunal", "A Tribunal marshal who defects is worth an army. You did well.",
        `*He shrugs.* “Didn't think lever. Thought man.” *A pause.* “Both is fine.”`,
        "Brother thinks levers. I think men. Same marshal either way.", { awe: 2, trust: 1 })
    )
  ),

  life(
    "baizhan_life09",
    "Nick Forty",
    { afterTalk: "baizhan_life08", restHours: 36 },
    "Bai Zhan came back from the Border Market with a new nick on his spear and news he didn't know how to say.",
    S(
      `*Evening. Bai Zhan sits on the Gate steps polishing his spearhead, counting the nicks aloud as he does every night. He stops on a new one.* “Forty.” *He looks up as you come down the steps.* “Got it at the Border Market. Red Lantern Inn. Drunk mercenary. Bothered the wrong woman.” *Nod.* “Story for tonight.”`,
      o("noble", "Ask if she was hurt", "Was anyone hurt?",
        `“Him.” *Flat.* “She hit him with a pot first. I finished it.” *A pause.* “She was fine. Laughed. Loud.” *His mouth twitches.* “Asked why I looked so angry. Said she'd never seen me angry.”`,
        "She laughed with a pot in her hand. Brother asked if she was hurt. Right question.", { trust: 2, affection: 1 }),
      o("charm", "Ask if the pot was involved", "Let me guess. There was a pot.",
        `*He looks at you sharply.* “Han Feng told you.” *Pause.* “Iron pot. She swings well.” *One corner of his mouth moves, which on Bai Zhan is a parade.* “Better than some of my drivers.”`,
        "Brother guessed the pot. Everybody knows her by now. Good.", { affection: 2 }),
      o("villain", "Ask what happened to the mercenary", "And the mercenary?",
        `“Walking.” *A shrug.* “Slowly. Took his sword. She hung it over the bar.” *He polishes.* “Said it's decoration now.”`,
        "Brother asked about the enemy. Enemy's fine. Mostly.", { awe: 1, trust: 1 })
    ),
    S(
      `*He sets the spear across his knees and looks at the road south for a while.* “After. She sat me down. Gave me radish.” *A long breath through the nose.* “Asked about the hairpin. Said she's seen me touch my coat every convoy for a year.”`,
      o("noble", "Ask what he told her", "What did you tell her?",
        `*He takes a breath.* “Told her why I never smiled. Nobody coming home.” *A pause.* “She said 'someone's coming home now.' Then took the pin. Put it in herself.” *His voice goes rough.* “Said 'took you long enough'.”`,
        "Took you long enough. Best words anyone ever said to me. After 'Brother'.", { trust: 2, affection: 3 }, { req: { flag: "baizhan_life_courting" } }),
      o("intimate", "Ask if he finally gave it to her", "Did you finally give it to her?",
        `*He touches his coat. The bundle is still there.* “No.” *He looks down.* “Wanted to be able to stay first. Can't stay yet. Too much road.” *He shakes his head.* “She said she'd wait one more convoy. Then she'd take it herself.”`,
        "She'll take it herself. Should have known. She swings a pot.", { affection: 3 }, { req: { flag: "baizhan_life_hairpin_kept" } }),
      o("charm", "Grin and wait for the rest", "Say nothing. Just grin and wait.",
        `*He glares at you.* *You keep grinning.* *He breaks.* “She knew.” *He covers his face with one big hand.* “Whole inn knew. Drivers knew. Han Feng knew.” *Muffled:* “Everybody knew but me.”`,
        "Everybody knew. Brother grinning like a fool. Can't be angry. Want to.", { affection: 3 }),
      o("noble", "Tell him whatever happened, he did right", "Whatever she said, you went. That was the right thing.",
        `*He nods slowly.* “Went.” *He touches the new nick.* “Forty. Will remember that one.”`,
        "Brother doesn't need the answer. Just glad I went.", { trust: 2, affection: 1 })
    ),
    S(
      `*He stands and grounds his spear, the stance he uses for oaths.* “Frontier way, a man asks a brother to stand witness. When the time comes.” *He looks at you.* “Will you? Don't know when. Just… when.”`,
      o("noble", "Stand witness. And carry the salt", "I'll stand witness, Brother. I'll bring the salt myself.",
        `*He breathes out like a man setting down a heavy pack.* “Salt for the road.” *He grips your forearm.* “Blood for the man. Witness for the woman.” *Nod.* “That's how it goes.”`,
        "Brother will stand. Then it's real. Then it'll happen.", { trust: 3, affection: 2 }),
      o("charm", "Only if Han Feng isn't allowed a speech", "On one condition: Han Feng gets no speech.",
        `*A rough laugh.* “Han Feng gets one line.” *Pause.* “Gagged after.”`,
        "Brother remembers the last ceremony. Han Feng will cry anyway.", { affection: 3 }),
      o("intimate", "Tell him Ke would be standing there too", "Ke would be standing right there too. I'll stand in his place.",
        `*Wind moves through the yard; he waits it out.* *Then he nods, once, hard, and turns away to look at the road north, where Ke's smoke went.* “In his place,” *he says eventually.* “Yes. That's right.”`,
        "Brother in Ke's place. That's the only witness I'd want.", { affection: 3, trust: 2 })
    )
  ),

  life(
    "baizhan_life10",
    "Everyone Home",
    { afterTalk: "baizhan_life09", restHours: 48, minChapter: 12 },
    "After the Echo War, Bai Zhan counted everyone home again. Then he told you what he wants to leave behind when his own road ends.",
    S(
      `*The mouth of the Crimson Eclipse, the morning after the Echo War. Bai Zhan walks the line of the wounded with a list in his own hand, counting.* *He finds you.* “Brother. Drivers. Han Feng. Linyu. Lu Chen.” *He holds up the list.* “Everyone home.” *His voice breaks on the last word, very slightly, and he pretends it didn't.*`,
      o("noble", "Say it with him again", "Everyone home, Brother. Say it again.",
        `*He looks at you.* “Everyone home.” *A breath.* *Then the drivers around the field pick it up, and the chant runs down the line of tents to the edge of the wound in the sky.*`,
        "Road-song from the Abyss, at the edge of Heaven now. Ke would have sung loudest.", { trust: 2, affection: 2 }),
      o("intimate", "Take the list and check his name on it", "Take the list and check that his own name is on it.",
        `*He watches you find it, near the bottom, in his careful hand: ‘Bai Zhan. Home.’* *He clears his throat.* “Almost forgot to write it.” *A pause.* “Habit. Never counted myself.”`,
        "Brother checked my name. Nobody ever checks the rear guard.", { affection: 3, trust: 1 }),
      o("charm", "Ask how many nicks the war cost", "How many new nicks?",
        `*He turns the spearhead.* “Seven.” *He almost smiles.* “Seven stories. Will tell one a night. Week of stories.”`,
        "Seven nicks. Seven nights. Brother will listen to every one.", { affection: 2 })
    ),
    S(
      `*He sits on an overturned supply crate.* “Echo of the war-god came through our flank. Perfect. No doubt.” *He shakes his head.* “Drivers held. Didn't know they could. Kids from the Road School ran water to the line under fire.” *He looks at his hands.* “Didn't send them. They came.”`,
      o("noble", "They came because you taught them", "They came because you taught them to read the road.",
        `*A nod first. The words take longer.* “Taught them 'road'.” *His jaw works.* “They read it straight to the front.”`,
        "They came. I taught them. Both true. Proud. Scared. Both true.", { trust: 2, affection: 2 }, { req: { flag: "baizhan_life_school" } }),
      o("noble", "Echoes have lines. Your drivers didn't", "The Echoes fight like sentences. Your drivers fought like people.",
        `*He nods slowly.* “Like people.” *A grunt.* “Messy. Loud. Won.” *He looks out at the field.* “Ke would've been there. Loudest.”`,
        "Brother says people beat sentences. I believe him. Saw it.", { trust: 2, awe: 1 }),
      o("villain", "Tell him the Script has run out of lines", "The Script's out of heroes. Next is its author.",
        `*His hand closes on the spear.* “Author.” *He stands.* “Then I ride rear guard to the library.” *Nod.* “Somebody has to count everyone up.”`,
        "Author next. Rear guard to the end. Good road.", { awe: 2, trust: 1 }),
      o("intimate", "Ask if Mistress Hu knows he's safe", "Does Mistress Hu know you're safe?",
        `*His ears go red even here, at the edge of the sky.* “Sent a driver. Last night.” *A pause.* “She sent back radish.” *He looks almost helpless.* “Ate it before the battle.”`,
        "Radish at the end of the world. Brother laughed. I let him.", { affection: 3 }, { req: { flag: "baizhan_life_courting" } })
    ),
    S(
      `*He plants the spear-banner in the scorched ground: Cloudpeak's crest above his family's old road-sign.* “When my road ends, Brother…” *He holds up a hand before you can speak.* “It will. I'm a spear. You're Heaven's problem.” *He looks at the banner.* “Want to leave something. Don't know what a caravan man leaves.”`,
      o("noble", "Roads. Every road you made safe", "Roads, Brother. Every road you made safe, every driver who reads, every family that eats.",
        `*He looks up at the banner until the wind has turned it twice.* “Roads.” *A slow nod.* “That's enough. More than old Zhao left. More than I thought.”`,
        "Roads. Not monuments. Roads people use. That's mine.", { trust: 3, affection: 1 }),
      o("intimate", "Promise: wherever you fall, I carry you home", "Wherever your road ends, I carry you home. That was your oath. It's mine too.",
        `*He grips your forearm, hard, like the crossroads shrine.* “Both ways.” *His voice is rough.* “Never heard of a lord swearing back.” *A pause.* “Still haven't. Keep doing it anyway.”`,
        "Both ways. Brother keeps swearing back. Road's long. Road's ours.", { affection: 3, trust: 2 }),
      o("charm", "A road-song the drivers sing for a thousand years", "‘Everyone home.’ The drivers will be singing it in a thousand years.",
        `*He actually laughs.* “Badly.” *He shakes his head.* “They'll sing it badly for a thousand years.” *A pause.* “Good.”`,
        "A song. Badly sung. Mine. Ke's too. That's a legacy for a caravan man.", { affection: 3 })
    )
  ),
];

// =============================================================================================
// PRINCESS FENG ZHI — Corrupted Devotee, "Shadow Empress" (domain sovereign; may be wed: wed_fengzhi).
// Sets: fengzhi_life_bridge_crossed / _bridge_held (02) · _throne_claimed / _throne_refused (04) ·
// _huaqing_pupil / _huaqing_rival (08)
// =============================================================================================

const fengzhi: CompanionTalk[] = [
  life(
    "fengzhi_life01",
    "The First Ruin",
    { recruited: false, minMilestones: 5, restHours: 24 },
    "Feng Zhi brought you a list of things she'd like to ruin, beautifully, in your name. You chose where she would start, and where she would sleep.",
    S(
      `*She arrives in black-and-gold silk with a scroll under her arm and the black-gold runes faintly visible at her collar.* “We have drafted a list.” *She unrolls it across your desk; it falls off the edge and keeps going.* “Every court in the Nine Provinces that would take the Script's side against you, in order of how much We would enjoy ruining it.” *She sets her jade seal on the scroll's curling end to hold it flat.* “Choose the first. We are impatient to be useful.”`,
      o("villain", "Start with the Righteous Alliance's treasury", "The Righteous Alliance. Start with their treasury.",
        `*A slow, delighted smile.* “Their treasury.” *She makes a single neat mark on the list.* “They borrow from three Metropolis houses to pay for their white robes. We own two.” *She rolls the scroll.* “By spring they will be very righteous and very poor.”`,
        "He chose the target I'd hoped for. Of course he did. We think alike in the dark.", { awe: 2, affection: 2, demon: 1 }),
      o("noble", "Ask her to build something first", "Before any ruin, build something. Show the provinces what we make, then what we break.",
        `*She regards you as she regards a weiqi board at dusk.* “Build first.” *She taps her seal.* “A reputation for building makes the ruin look like justice.” *A faint smile.* “You'd make a terrible tyrant and a superb emperor.”`,
        "He still offers me the clean road. Every time. I don't take it, and he doesn't stop offering.", { trust: 2, affection: 1, righteous: 1 }),
      o("charm", "Ask where you appear on the list", "Am I on the list? Somewhere near the bottom, perhaps?",
        `“Last page.” *She doesn't look up.* “Line one: 'the Sovereign's composure.'” *She finally glances up, eyes glinting.* “We've been working on it for months. We are making excellent progress.”`,
        "He found himself on my list. He was pleased. Dangerous man.", { affection: 3 }),
      o("villain", "[Renown] Point out half these courts sent gifts to your gate", "Half the courts on this list sent gifts to my gate this year. Some of them twice.",
        `*She doesn't look surprised; she looks pleased with herself.* “We know. We have the inventory.” *She draws a second scroll from her sleeve, much shorter.* “Seventeen courts have sent tribute to Cloudpeak since the spring. Eleven are on Our list.” *She taps the jade seal against her lips.* “That is the trouble with being famous, Sovereign. Everyone who means to betray you sends a horse first.” *She lays the short list across the long one.* “It is decreed that We begin with whoever sent the finest horse. Gratitude is the easiest disguise to see through.”`,
        "His name brings courts to the gate with gifts, and I get to read the gifts like confessions. Being his is the best intelligence post in the Nine Provinces.", { affection: 2, awe: 2 }, { req: { renown: 60 } })
    ),
    S(
      `*She sets the list aside and sits on the edge of your desk, not in a chair, which she would never do in her own court.* “In the Spire, We have attendants for everything. In your court, I find I don't want them.” *She looks at her own hands.* “I woke this morning and had no one to dismiss. I lay there for an hour not knowing how to begin a day without giving an order.”`,
      o("intimate", "Give her an order: stay in bed tomorrow", "Then I'll give you one. Tomorrow, stay in bed until I bring the tea.",
        `*Her eyebrows rise.* “An order. To Us.” *A slow, wicked pause.* “We shall comply.” *Then, softer, the 'I' slipping:* “I'll be very bad at it. I'll be awake at dawn, staring at the door.”`,
        "He ordered me to rest. I've never obeyed anything so gladly.", { affection: 3 }),
      o("noble", "Begin with something she wants, not owes", "Begin with something you want. Not a duty. A want.",
        `*She considers it like a weiqi problem.* “A want.” *She taps her seal.* “Weiqi at dawn, with you, with no one watching.” *A pause.* “That's the first want I've had in years that wasn't a city.”`,
        "He asked what I want. Mother asked that once. Then she died.", { trust: 3, affection: 1 }),
      o("villain", "Dismiss me, then. Practise", "Practise on me. Dismiss me.",
        `*She laughs, genuinely.* “Out.” *You don't move.* “Disobedient.” *She hooks one finger in your collar and pulls.* “Then stay. That was the correct answer. We were testing you.”`,
        "He refused my dismissal. The first man who ever did. I'm keeping him.", { affection: 2, awe: 2 })
    ),
    S(
      `*She takes her jade seal from her sleeve and sets it beside yours on the desk.* “Two seals. Two courts. We have never shared a desk with anyone.” *She aligns them perfectly.* “Where shall We keep Ours?”`,
      o("intimate", "Beside mine. Always beside mine", "Beside mine. Always.",
        `*She leaves it there.* *Later you find she's carved a tiny groove in the desk so the two seals sit touching.* “There,” *she says without looking up.* “Decreed.”`,
        "Two seals, one desk. I never shared anything. I'm sharing everything.", { affection: 3, trust: 2 }),
      o("noble", "In the Spire. Your city needs you", "In the Spire. The city is yours, and it needs its princess more than I do.",
        `*She lets the silence lie like a stone placed on the board.* “You'd send Us home.” *A slow nod.* “You're right. Stewardess Ling is too efficient. She'll start enjoying it.” *She tucks the seal away.* “Visit often.”`,
        "He didn't want to own me. He wanted me to keep my city. That's the rarest gift.", { trust: 3, affection: 1 }),
      o("charm", "We rule the city together, from this desk", "We already rule the Metropolis together, Lord Protector and Princess. Keep both seals here.",
        `*Her smile is slow and very private.* “Lord Protector.” *She lays her seal over yours, the way they fit together on the wedding decree.* “Very well. Every decree from now on gets both. The guilds will never sleep again.”`,
        "Husband and ruler, at one desk. I married the only man who reads the decrees I write.", { affection: 3, trust: 1 }, { req: { flag: "wed_fengzhi" } }),
      o("villain", "Let the halves meet. The pact made them one", "The pact cut them from one stone. Put them together.",
        `*She fits the halves together; the moon pearl in the join catches the light.* “One stone.” *Very softly:* “I've never given anyone half of anything.” *She leaves them joined.*`,
        "The pact seals fit. Of course they fit. I designed the join myself.", { affection: 2, trust: 2 }, { req: { flag: "pact_fengzhi" } })
    )
  ),

  life(
    "fengzhi_life02",
    "The Bridge No Queen Crosses",
    { recruited: false, afterTalk: "fengzhi_life01", restHours: 36 },
    "Feng Zhi told you about the bridge between the Spire and the Golden Vault, and decided whether to keep crossing it.",
    S(
      `*The observatory of the Emerald Spire. Through the great lens, across the Grand Canal, the Golden Vault glitters back. Feng Zhi stands with her back to you.* “Six years, neither of us crossed the Pearl Bridge. There's a brass line at its centre. Our guilds call it the treaty.” *She turns.* “Zhao Linyu sent Us an invoice last week. A 'tolerance fee'. Double.” *Her voice is very even.* “We have decided how We feel about it.”`,
      o("charm", "Ask how she feels about it", "And how do you feel about it?",
        `“Delighted.” *Not a flicker.* “It is the first time in six years she has written to Us directly.” *She taps her seal.* “We sent a decree back. She will hate it.”`,
        "He asked how I feel. He knows I'll say the opposite. He likes the translation.", { affection: 2, awe: 1 }),
      o("noble", "Tell her the fee was only a door", "The fee was never about money. She was looking for a door.",
        `*She stops tapping the seal.* “A door.” *Long silence.* “…Yes. That would be like her. To make a door out of a bill.” *Quietly:* “I used chrysanthemums. She used an invoice. We were always clever in the wrong direction.”`,
        "He saw the door. I saw the door. Neither of us walked through it.", { trust: 3 }),
      o("villain", "Suggest she pays the fee, in property", "Pay it. In property. Something she can't refuse, and can't keep.",
        `*Her eyes glitter.* “The harbour lighthouse. It costs more to maintain than it earns.” *A slow smile.* “She'll have to accept it or lose face, and then she'll have to light it every night.” *She drafts the deed.*`,
        "A gift that's a burden. He knows exactly how my mind works.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She sits at the weiqi board and sets out stones without playing.* “We were girls together at the governor's lessons. The only two who finished the sums before the tutor finished the question.” *A black stone.* “Then her father died, and I sent four pages from the capital and a cart of white chrysanthemums with no card. She sent the pages back with two characters corrected in red. Of the flowers she said nothing.” *A white stone beside it.* “Then I was sent back here for good, and my mother died, and I said nothing.” *Another.* “I've wondered for ten years whether she knew the flowers were mine.”`,
      o("noble", "She knew. She told me", "She knew, Zhi. She told me she knew.",
        `*Her hand stops over the board.* *For a long moment the princess's face is entirely still, and then it isn't.* “She knew.” *She sets the stone down very gently.* “…Then why…” *She stops.* “No. I know why. Pride. Ours was always the same pride.”`,
        "She knew. Ten years, and she knew. I'm going to have to forgive her for something.", { trust: 3, affection: 2 }),
      o("intimate", "Ask why she never crossed the bridge herself", "Why didn't you ever cross it yourself?",
        `*She looks at the board, not at you.* “Because I was afraid she would turn away.” *Very low, all 'I':* “A princess can survive anything except being turned away by the only person who ever argued with her properly.”`,
        "I said it. 'I.' Not 'We'. He makes me say I.", { affection: 3, trust: 1 }),
      o("charm", "Bet on who'll blink first", "I'll wager the next move is hers. She's never been able to resist answering a decree.",
        `*A faint, reluctant smile.* “Never.” *She sets a stone.* “Fifty-one to fifty, she'd say. In her favour.” *Pause.* “She's wrong. It's fifty-two to forty-nine. In mine.”`,
        "Even our scores disagree. That's our whole friendship.", { affection: 2, awe: 1 })
    ),
    S(
      `*A servant enters with a letter in a gold-edged envelope. Feng Zhi reads it; the corner of her mouth moves.* “She proposes a dinner. On the bridge. Over the brass line. ‘Bring better wine this time.’” *She folds it.* “Do We cross it?”`,
      o("noble", "Cross it. Six years is long enough", "Cross it. Six years is long enough for any treaty.",
        `*She rises and takes her cloak.* “Long enough.” *At the door she pauses.* “If she insults the wine, We shall decree her harbour closed.” *She doesn't sound like she means it at all.*`,
        "Crossing. Six years, and I'm crossing it because he said so. No. Because I wanted to.", { trust: 2, affection: 2, righteous: 1 }, { setFlag: "fengzhi_life_bridge_crossed" }),
      o("intimate", "She's already crossed once. Meet her there", "She came to the bridge with chrysanthemums, didn't she? Meet her there again.",
        `*Feng Zhi doesn’t move.* “With a card.” *Her voice drops.* “‘Thank you. Late.’” *She touches her sleeve where she keeps it.* “I kept the card. I've read it twenty times.” *She stands.* “Yes. Again. Every month.”`,
        "Every month on the bridge. Our guilds will never recover from the shock.", { affection: 3, trust: 2 }, { req: { flag: "zhaolinyu_life_bridge_dinner" }, setFlag: "fengzhi_life_bridge_crossed" }),
      o("villain", "Keep the line. A divided city is easier to hold", "Keep the brass line. A city with two rival queens is easier to hold than one with an alliance.",
        `*She considers you over the letter, very coolly.* “Divide and keep.” *She writes a courteous refusal.* “You're right. It's also lonely.” *She seals it.* “We are used to lonely. It is efficient.”`,
        "He'd keep us apart for the city's sake. He's right. I hate when he's right.", { awe: 2, affection: -1, corruption: 1 }, { setFlag: "fengzhi_life_bridge_held" }),
      o("charm", "Cross it, and bring the worst wine you own", "Cross it, and bring the worst wine in your cellar. Make her complain.",
        `*She laughs, sudden and real.* “The Imperial Plum. Sixty years old, pretentious, overpriced.” *She takes her cloak.* “She'll bring something cheap and better and we'll argue until midnight.” *At the door:* “I've missed that.”`,
        "I've missed arguing with her. I didn't let myself know until he gave me an excuse.", { affection: 3 }, { setFlag: "fengzhi_life_bridge_crossed" })
    )
  ),

  life(
    "fengzhi_life03",
    "Stakes Undefined",
    { recruited: false, afterTalk: "fengzhi_life02", restHours: 30 },
    "Feng Zhi challenged you to weiqi for stakes she refused to name until the end. Neither of you finished the game.",
    S(
      `*A decree on jade paper, sealed: ‘It is decreed that the Sovereign will play weiqi with the Princess tonight. Stakes: undefined. Forfeit: unthinkable.’ Beneath, in her own hand, smaller: ‘Wear something that unties easily.’*`,
      o("charm", "Reply with a counter-decree on the stakes", "Send back a counter-decree: stakes to be named by the winner, after.",
        `*Her reply comes within the hour: ‘Accepted. We intend to name them at length.’ The seal has been pressed twice, which she only does when she is pleased.*`,
        "He negotiated before the game started. He's going to cheat. I'm going to let him.", { affection: 2, awe: 1 }),
      o("intimate", "Arrive in a robe tied with a single knot", "Arrive in a plain robe tied with a single, simple knot.",
        `*She looks at the knot for as long as she would weigh a move in the endgame.* “Compliance,” *she says.* “How unusual for you.” *She doesn't look at the board again for several moves.*`,
        "One knot. He obeyed the postscript. I've already lost the first three moves.", { affection: 3 }),
      o("villain", "Arrive in armour, every buckle fastened", "Arrive in full ceremonial armour, every buckle fastened.",
        `*She stares at you.* *Then she laughs, outraged and delighted.* “Insolent.” *She counts the buckles with her eyes.* “Thirty-one. Very well. Each stone you lose costs one.”`,
        "Thirty-one buckles. He made it a war. I adore him.", { awe: 2, affection: 2 })
    ),
    S(
      `*The observatory, one lamp, the board between you. Halfway through the middle game she sets a black stone that threatens your entire right side, then leans back and pulls her golden hairpin loose. Her hair falls.* “We are told distraction is a legitimate strategy,” *she says.* “We are testing the theory.”`,
      o("intimate", "Concede the right side. Gladly", "Concede the whole right side without a fight.",
        `*She looks at the board, then at you.* “Conceded.” *Her voice drops.* “You gave up thirty points to look at me.” *She sweeps the stones off the right side with one hand.* “I accept the tribute.”`,
        "Thirty points. He'd lose the whole board to watch me take my hair down.", { affection: 3 }),
      o("charm", "Counter with a distraction of your own", "Loosen your collar and place your stone without looking at the board.",
        `*Her eyes follow your hand to your collar and stay there.* *You've placed your stone in a ruinous spot; she doesn't notice for three moves.* “That was cheating,” *she says eventually, breathless.* “We approve.”`,
        "He cheated back. Beautifully. I didn't see the board for three moves.", { affection: 3, awe: 1 }),
      o("villain", "Ignore the hair. Take the right side back", "Don't look up. Play the board, and take the right side back.",
        `*Her eyebrows rise as your stone lands exactly where it hurts.* “Indifferent to Our hair.” *Her voice is soft and dangerous.* “We will have to escalate.” *She unfastens the first clasp of her outer robe.*`,
        "He ignored me and won the corner. Now I have to win him. Correct strategy.", { awe: 2, affection: 2 })
    ),
    S(
      `*The game is forgotten. Stones scatter across the star-map cushions as she pulls you down by the sash, her imperial silks sliding from her shoulders.* “We have decided the stakes,” *she murmurs against your mouth.* “Everything. The winner takes everything.” *Her fingers find the knot.* “Tell Us who won.”`,
      fade("intimate", "‘You did. You always do, here.’", "You did. Here, you always do.",
        `*Her composure, which has survived three brothers and an imperial edict, does not survive the word.* “Always,” *she breathes,* *and pulls the knot loose, and the lamp goes out under a fall of imperial gold.*`,
        "He let me win where it matters. And where it matters, I let him.", { affection: 4 }),
      fade("charm", "'Draw. We'll have to play again.'", "A draw. We'll have to replay it. Several times.",
        `*She laughs, low and pleased.* “Several times.” *She rolls you onto the stones, scattering the last of the game.* “Then We shall play until one of us concedes properly.”`,
        "A draw. Replay. My favourite outcome. He knows.", { affection: 3, awe: 1 }),
      fade("villain", "'I did. Now I'll take my winnings.'", "I won. And now I'm taking everything.",
        `*She laughs once, low, the way she laughs when a guild-master overplays his hand and she has already bought his creditors.* “Take it, then,” *she whispers, and it sounds nothing like surrender and everything like a decree.*`,
        "Take everything, I told him. I've never meant a decree more.", { affection: 3, corruption: 2 })
    )
  ),

  life(
    "fengzhi_life04",
    "Letter from the Capital",
    { recruited: false, afterTalk: "fengzhi_life03", restHours: 48 },
    "The old emperor is dying, and the capital wrote to the daughter it exiled. Feng Zhi decided what she wants from the throne.",
    S(
      `*A courier in imperial yellow kneels at the foot of the Spire's ninety-nine stairs. Feng Zhi reads the letter at the top without letting him climb.* “Our father is dying.” *Her voice is perfectly level.* “The physicians give him a season. Our brothers are already counting the treasury.” *She turns her seal over once in her fingers.* “They have asked Us to come home. To 'mourn as a family'.”`,
      o("noble", "Ask if she wants to see him before he goes", "Do you want to see him, before the end?",
        `*Her jade seal stops against her lips.* “He signed my exile in red ink. He didn't look up while he did it.” *A pause.* “…I want him to look up. Once. I don't know if that's wanting to see him.”`,
        "He asked if I want my father. Not the throne. My father.", { trust: 3, affection: 1 }),
      o("villain", "Note a dying emperor makes a vacant throne", "A dying emperor means a vacant throne in a season.",
        `*Her smile is slow.* “In a season.” *She folds the letter.* “Our brothers will spend the season fighting each other. We will spend it reading their ledgers.” *She looks at you.* “You thought it first. We thought it second. We are a very dangerous couple.”`,
        "He saw the throne before I finished the letter. So did I. We're terrible people. Good.", { awe: 2, corruption: 1 }),
      o("charm", "Ask whether they mentioned an inheritance", "Did they mention what he leaves you?",
        `“A hairpin.” *Dry.* “Mother's other hairpin. The one he took when she died.” *She touches her own golden pin.* “They think it'll bring Us running. It might.” *Annoyed:* “It's a very good hairpin.”`,
        "Mother's pin. They know exactly which thread to pull. So does he.", { affection: 2 })
    ),
    S(
      `*She goes to the window and looks east, toward the capital.* “My brother Feng Ruo.” *It's all 'I' now.* “The younger crown prince. He was eleven the night they read my exile. Afterwards I found him under the council table, red seal-paste on his thumb from the order they'd made him press, crying into his sleeve.” *She folds her arms.* “I've heard he's frightened of the court. Frightened of the elder one. Frightened of me.”`,
      o("noble", "He wrote back to your letter. Three pages", "He wrote back to the letter you sent him. Three pages, smudged.",
        `*She closes her eyes.* “Three pages. All smudged.” *A breath.* “He still cries when he writes. He said he's been afraid of me for eight years.” *She opens her eyes.* “He said he wished I'd been the one to stay.”`,
        "Feng Ruo wishes I'd stayed. I didn't let myself hope for that.", { trust: 2, affection: 2 }, { req: { flag: "fengzhi_brothers_spared" } }),
      o("villain", "His ministers are already marked", "His ministers are already in your debt. You marked them years ago.",
        `*A thin, cold smile.* “Three black marks beside three seals.” *She doesn't turn from the window.* “Five years, I said. It's been barely two, and the throne is already leaning toward Us.” *Softly:* “Will you still be beside Us when it falls?”`,
        "Two years. The throne leans. He's still here. Everything as planned.", { awe: 2, corruption: 1 }, { req: { flag: "fengzhi_brothers_marked" } }),
      o("intimate", "Ask what she'd say to the boy under the table", "What would you say to the boy under the table, if he were here?",
        `*She studies you like a board with one stone left to play.* “'Come out. It's only me.'” *Her voice breaks very slightly.* “That's what I said the night they took me. He didn't come out.”`,
        "I said it out loud. Eight years and I'd never said it out loud.", { affection: 3 }),
      o("noble", "Tell her frightened men make the worst emperors", "Frightened men make the worst emperors. The empire knows it.",
        `*She turns.* “Yes.” *She taps her seal.* “And clever women make the worst exiles.” *A faint smile.* “We have been an excellent exile. We could be an excellent emperor.”`,
        "Exile to emperor. He didn't laugh at the idea. He weighed it.", { trust: 2, awe: 1 })
    ),
    S(
      `*She returns to the weiqi board and sets down a single gold stone in the centre.* “So. The board, plainly.” *She doesn't look up.* “We can take the throne. It would take a season and very little blood. Or We can refuse it, and let Feng Ruo have it with Our help, and remain your princess and nothing more.” *She lifts her eyes.* “What does your Shadow Empress do?”`,
      o("villain", "Take it. Be empress in fact, not just name", "Take it. Be an empress in fact. Then every court on your list is a province of yours.",
        `*Black-gold runes flare faintly at her collar.* “In fact.” *She sets the gold stone at the centre of the board and leaves it there.* “One season.” *She smiles.* “And when We sit the throne, there will be a seat beside it. We trust you know whose.”`,
        "Empress. He said it like a fact. Soon it will be.", { awe: 3, corruption: 3, demon: 2 }, { setFlag: "fengzhi_life_throne_claimed" }),
      o("noble", "Refuse it. Raise Feng Ruo up. Be free of it", "Refuse it. Put Feng Ruo on it and stand behind him. Be free of that palace forever.",
        `*She looks at the gold stone a long time, then slides it across the board to the edge.* “Free of it.” *A slow breath.* “You keep offering Us the clean road.” *Softly:* “This once, I'll take it. For the boy under the table.”`,
        "I refused a throne. My mother would scream. Then she'd smile.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "fengzhi_life_throne_refused" }),
      o("charm", "Put Feng Ruo on it, and rule through him", "Put Feng Ruo on it. Then rule through him, from the Spire, with his gratitude.",
        `*Her eyes gleam.* “A grateful emperor and a sister who reads his mail.” *She places the gold stone next to a black one.* “He gets the crown and the nightmares. We get the empire.” *A stone, placed.* “And he gets to stop being afraid of me. That part's real.”`,
        "Kindness and control in one move. He plays the board like I do.", { awe: 2, affection: 2 }, { setFlag: "fengzhi_life_throne_claimed" })
    )
  ),

  life(
    "fengzhi_life05",
    "The Velvet Precedent",
    { recruited: false, afterTalk: "fengzhi_life04", restHours: 36, minChapter: 8 },
    "Feng Zhi studied how Empress Ye Mo survived nineteen years of a coup she saw coming, and took a lesson you didn't expect.",
    S(
      `*She has had the whole account of the eclipse coup copied for her, and reads it aloud in the observatory as if it were scripture.* “Nineteen years. Ye Mo knew about the boy, the Cardinal and the coup for nineteen years, and let it grow because she wanted to see who held the leash.” *She sets the pages down with reverence.* “That is the most beautiful patience We have ever read.”`,
      o("villain", "Admire it. Patience is a weapon", "Patience is the cruellest weapon there is. She's a master of it.",
        `“A master.” *She taps her seal.* “We have been patient for eight years. She makes Us feel like a girl.” *Her eyes gleam.* “We would like to study under her. Briefly. Before We surpass her.”`,
        "He shares my admiration for monsters. Good. I chose well.", { awe: 2, affection: 1 }),
      o("noble", "Note she nearly let a boy die to prove a point", "She let a boy be raised as a weapon for nineteen years to learn a name.",
        `*She stops.* “…Yes.” *She looks at the pages differently.* “Brilliant. And cold. And a boy paid for her curiosity.” *Quietly:* “My mother would have said that. You sound like her sometimes.”`,
        "He reminded me of the boy. I'd forgotten the boy. That's what admiration does.", { trust: 3 }),
      o("charm", "Ask if she's jealous of the Empress", "Are you jealous of her? Twelve hundred years and still on the throne.",
        `*She considers it honestly.* “Of her years. Not of her throne.” *A sidelong look.* “Nor her dinner guest. I heard she poured the wine herself, for you.” *Cool:* “We will be pouring Ours from now on.”`,
        "Jealous of a twelve-hundred-year-old empress. Over wine. Ridiculous. Real.", { affection: 2 })
    ),
    S(
      `*She turns a page.* “And the boy. Ye Xuan. The weapon who stopped in the middle of his own destiny when he read the Cardinal's orders.” *She sets the page aside.* “We would like to know how you ended his story.”`,
      o("noble", "His destiny burned away. Ye Mo offered him a seat", "His destiny burned away, and the Empress offered him a seat at her table.",
        `*She is quiet.* “A seat, not a cell.” *She taps her seal against her lips.* “That is the second lesson. Patience to see the leash; mercy to cut it.” *She writes both on the margin.*`,
        "Two lessons in one story. He gave me the second.", { trust: 2, affection: 1 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "I drank it, and the Abyss bowed to me", "I drank it. The whole Abyss bowed to the guest, not the throne.",
        `*Her breath catches, very slightly.* “Not to the throne.” *She looks at you with naked admiration.* “You walked into her city a guest and walked out its fortune.” *She closes the pages.* “We have nothing to learn from Ye Mo. We have you.”`,
        "He out-patienced a twelve-hundred-year-old empress in one night. I chose correctly.", { awe: 3, corruption: 1 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "Two rulers, one master", "Ye Xuan wears a prince's crown, Ye Mo keeps her throne, and both owe me everything.",
        `*She laughs aloud, delighted.* “Two thrones, one leash.” *She writes it at the top of a fresh page.* “We are going to copy this exactly, in Our own family.” *She glances east, toward the capital.*`,
        "Two rulers, one master. A pattern I can use at home.", { awe: 2, affection: 2 }, { req: { flag: "ye_xuan_exploited" } }),
      o("noble", "Ask what she'd have done in Ye Mo's place", "What would you have done, in her place, nineteen years ago?",
        `*Nothing is decreed.* “Strangled the boy in his cradle.” *Pause.* “At nineteen. At twenty-seven…” *She looks at you.* “I'd have adopted him. A weapon you raise is a weapon you hold.”`,
        "He asked. I answered twice. I've changed. He changed me.", { trust: 2, awe: 1 }),
      o("intimate", "Tell her she'd have saved the boy", "You'd have saved him. You hide it well, but you would.",
        `*She stares at you.* “Presumptuous.” *Then, quieter:* “…I'd have wanted to. I don't know if I would. That's the difference between Us and the girl Mother raised.”`,
        "He thinks I'd have saved him. I want to be the woman he thinks I am.", { affection: 3 })
    ),
    S(
      `*She stands at the lens, looking out at her city.* “The lesson I take from Ye Mo is this: whoever holds the leash should never be the one the hero sees.” *She turns.* “Our brothers, the guilds, the Alliance: they should never see Our hand. Only yours, smiling.” *She inclines her head.* “Or is that a lesson you would rather I didn't learn?”`,
      o("villain", "Learn it. Be the hand no one sees", "Learn it well. Be the hand no one sees, and let them all look at me.",
        `*She smiles, slow, dark and pleased.* “The hand no one sees.” *She touches the runes at her collar.* “That is what this means, isn't it? The Shadow Empress.” *A bow.* “We accept the role.”`,
        "The shadow behind his smile. I was born for it.", { awe: 2, corruption: 2 }),
      o("noble", "No. Let them see you. You've hidden enough", "No. Let them see you. You spent eight years in exile being invisible. Enough.",
        `*Her jade seal stops against her lips.* “Seen.” *She looks at her reflection in the lens.* “…I don't know how to be seen without being a target.” *Softly:* “Teach me.”`,
        "He wants me seen. Not hidden. I don't know how. I want to learn.", { trust: 3, affection: 1 }),
      o("charm", "Be both. Let them never know which", "Be both. Some days in the light, some days the shadow, and never let them guess which.",
        `*Her eyes gleam.* “Never let them guess.” *She taps her seal.* “Ye Mo was only ever one thing. We shall be two.” *She laughs.* “Three, on holidays.”`,
        "Two faces, both mine. He gave me permission to be more than one thing.", { affection: 2, awe: 2 })
    )
  ),

  life(
    "fengzhi_life06",
    "A Decree of Petty Things",
    { recruited: false, afterTalk: "fengzhi_life05", restHours: 24 },
    "Feng Zhi issued a decree about your evenings. You countermanded it. The fight that followed was the most royal argument the Inner Pavilion has ever overheard.",
    S(
      `*A decree has been posted in the Crimson-Jade Inner Pavilion, in jade ink, sealed: 'It is decreed that the Sovereign's evenings shall be allotted by rota, and that the Princess shall receive every third, every festival, and every evening on which it rains.'* *Somebody has already written 'it rains a LOT in the Metropolis' underneath in a different hand.*`,
      o("villain", "Countermand it, publicly", "Tear it down and post your own beneath: 'The Sovereign's evenings are the Sovereign's.'",
        `*Within an hour she is in your study, very calm, which means she is incandescent.* “You countermanded Us. In public.” *Her seal taps against her lips, very fast.* “No one has countermanded Us since Our father.”`,
        "He tore down my decree. In front of them. I'm furious. I'm a little impressed.", { awe: 2, affection: -2 }),
      o("charm", "Add an amendment: 'and when it doesn't'", "Add an amendment under hers: 'and also when it does not rain.'",
        `*Within an hour she is in your study with the decree in her hand.* “You amended Us.” *Her mouth is fighting itself.* “In public. With a joke.” *Very dry:* “The others are furious. They think We've won.”`,
        "He made it worse in my favour. Now the court hates me. I'm almost pleased.", { affection: 2, awe: 1 }),
      o("noble", "Go to her privately before anyone else sees", "Leave the decree up and go to her privately, first.",
        `*She's at her writing desk.* “You've seen it.” *She doesn't look up.* “And you haven't torn it down.” *A pause.* “We were expecting you to tear it down. We had a speech ready.”`,
        "He didn't fight it in public. He came to me. I wasted a very good speech.", { trust: 2 })
    ),
    S(
      `*The argument, when it comes, is conducted at a perfectly level volume.* “We do not share well. We were never taught. Our father had eleven consorts, and Mother ranked ninth, and she was fed last at every feast.” *Her hands are very still on the desk.* “The decree was petty. We know it was petty. We wrote it anyway, because I would rather be petty than ninth.”`,
      o("intimate", "You'll never be ninth. Not here, not to me", "You will never be ninth. Not in this court. Not to me.",
        `*Her composure holds for one breath, then fails.* “You can't promise that. There are so many of them.” *She looks away.* “…Say it again anyway.”`,
        "Never ninth. I've wanted someone to say that since I was six.", { affection: 3, trust: 2 }),
      o("noble", "Then write a better decree. One that's fair to all", "Then write a better decree. One that makes no one ninth, including you.",
        `*She considers it like a treaty.* “No one ninth.” *She picks up her brush, slowly.* “That is a much harder decree to write.” *A faint smile.* “We like hard decrees.”`,
        "He set me a harder problem. My favourite apology.", { trust: 3, righteous: 1 }),
      o("villain", "You're my blade, not my consort. Act it", "You're not one of eleven consorts. You're my blade. Blades don't queue.",
        `*Her eyes go very sharp.* “Blades don't queue.” *The runes at her collar glint.* “…No. They don't.” *She crumples the decree in one hand.* “We forgot what We are. We will not forget again.”`,
        "He reminded me I'm not a consort. I'm the knife. Knives don't beg for evenings.", { awe: 2, corruption: 1 })
    ),
    S(
      `*Later, the anger has cooled into something softer. She sits on the window seat of your study, decree crumpled in her lap.* “We should have a rule, you and I, for when We are petty.” *She taps her seal.* “In the Spire, any decree may be appealed once, privately, before it takes effect.”`,
      o("noble", "One private appeal, every time. Both ways", "One private appeal before any decree. And it works both ways.",
        `*She nods.* “Both ways.” *She writes it on a fresh sheet, seals it with both seals.* “There. Decreed. The first law of Our household.”`,
        "A law for us. The first one. I'll frame it.", { trust: 3, affection: 1 }),
      o("charm", "Every rainy evening's yours anyway", "Keep the rain clause. It's the only part I liked.",
        `*She laughs, properly, helplessly.* “The rain clause.” *She smooths the crumpled decree and folds it carefully into her sleeve.* “We'll pray for a wet season.”`,
        "He kept the rain clause. I'm going to pray for storms like a farmer.", { affection: 3 }),
      fade("intimate", "Settle the appeal now, in private", "Then let's hear the appeal now. Privately.",
        `*She stands and pulls the curtains closed, one by one.* “The appeal,” *she murmurs, unfastening her outer robe,* “will be lengthy.” *The decree falls from her sleeve to the floor, forgotten.*`,
        "Appeals are heard in chambers. I made sure they were very thorough.", { affection: 4 })
    )
  ),

  life(
    "fengzhi_life07",
    "After Midnight, Again",
    { recruited: false, afterTalk: "fengzhi_life06", restHours: 40 },
    "Feng Zhi summoned you to the observatory after midnight to discuss a treaty. The treaty had one clause.",
    S(
      `*An official summons on jade paper: ‘It is decreed that the Sovereign shall attend the Princess in the observatory after midnight to ratify a treaty.’ Beneath, smaller, in her own hand: ‘The treaty has one clause. You know what it says.’*`,
      o("intimate", "Arrive early, before the lamps are out", "Arrive before midnight, while she's still putting out the lamps.",
        `*She turns from the last lamp, taper in hand, and doesn't put it out.* “Early.” *Her voice is low.* “We said after midnight.” *She sets the taper down.* “We'll overlook it.”`,
        "He came early. He always comes early to the things that matter.", { affection: 3 }),
      o("charm", "Send back: 'I don't know. Read it to me'", "Reply: 'I don't know what it says. You'll have to read it to me.'",
        `*Her reply comes back in under an hour, unsealed: ‘In person. Slowly. Aloud.’ The brushstrokes are not entirely steady.*`,
        "He made me say it. In writing. I'll make him pay in the observatory.", { affection: 2, awe: 1 }),
      o("villain", "Arrive with a treaty of your own", "Arrive with your own treaty, already sealed.",
        `*She reads it at the door. It has one clause, too.* *Her breath catches.* “That is not negotiable,” *she says, very quietly.* “Good. Neither is Ours.”`,
        "His treaty said what mine said, in fewer words. He always uses fewer words.", { awe: 2, affection: 2 })
    ),
    S(
      `*Starlight through the great lens falls in a silver circle on the star-map cushions. She stands in it in black-and-gold silk, the runes at her collar faintly glowing.* “We have spent all day ruining a guild-master who insulted you.” *She unpins her hair, one golden pin at a time.* “We find it… stimulating. We would like you to know exactly how stimulating.”`,
      o("villain", "Tell her to describe the ruin, slowly", "Tell me about the ruin. Slowly. Every detail.",
        `*Her smile is slow and wicked.* *She tells you, pin by pin (the ledgers, the creditors, the moment his face fell), and with each detail another pin drops, until her hair is loose and she has run out of guild-master.*`,
        "He wanted every detail of the ruin. I gave him every detail of me.", { affection: 2, awe: 2, corruption: 1 }),
      o("intimate", "Take the last pin from her hair yourself", "Cross the circle of starlight and draw the last golden pin from her hair.",
        `*She goes still under your hands.* “Who puts the hairpin back,” *she murmurs,* “and who takes it out.” *She closes her eyes.* “You always choose the one I didn't expect.”`,
        "He took out the last pin. The way he put it back that first time.", { affection: 3 }),
      o("noble", "Ask whether she ruined him for me, or for her", "Did you ruin him for me, or for yourself?",
        `*She pauses, a pin in her fingers.* “…Both.” *Honest.* “He insulted you. And I enjoyed it.” *She drops the pin.* “Does that frighten you?”`,
        "He asked the true question. I gave the true answer. He's still here.", { trust: 2, affection: 2 })
    ),
    S(
      `*She pulls you down onto the cushions, her silks pooling around you both, her hair spilled across the star maps.* “The treaty's clause,” *she whispers, very close.* “Read it to Us.”`,
      fade("intimate", "‘Neither party shall leave before dawn.’", "Neither party shall leave before dawn.",
        `*She laughs, low and pleased, and then doesn't laugh at all.* “Ratified,” *she breathes, and pulls the silk curtains closed around the circle of starlight.*`,
        "Ratified. I'll have it carved over the observatory door. In a code only he can read.", { affection: 4 }),
      fade("villain", "‘The Princess is mine. Irrevocably.’", "The Princess is mine. Irrevocably.",
        `*The runes at her collar flare as she pulls you down.* “Irrevocably,” *she agrees, as if pressing a seal,* *and forgets, entirely, to say 'We'.*`,
        "Irrevocable. I've written that word on a hundred decrees. Only meant it once.", { affection: 3, corruption: 2 }),
      fade("charm", "‘The treaty may be renegotiated nightly.’", "This treaty is to be renegotiated nightly.",
        `*She bursts out laughing.* “Nightly.” *She rolls you onto the star maps.* “Then We had better begin the first round.”`,
        "Nightly renegotiation. The guild-masters would faint. I'll never tell them.", { affection: 3, awe: 1 })
    )
  ),

  life(
    "fengzhi_life08",
    "The Empress of the Upper Heavens",
    { recruited: false, afterTalk: "fengzhi_life07", restHours: 40, minChapter: 9 },
    "Feng Zhi met Empress Hua Qing, the ruler she has studied for years. She decided whether to be her pupil or her rival.",
    S(
      `*The Jade Hall of the Upper Citadel, after Gu Qingcheng's ledger turned the Empress against Patriarch Cang. Feng Zhi stands at your side in imperial gold, very straight, watching Hua Qing across the room the way a student watches a master she means to surpass.* “Three thousand years,” *she murmurs.* “We have read every decree she ever issued. We have a copy of her handwriting.” *A pause.* “We are nervous. Never tell anyone.”`,
      o("charm", "Ask whether she brought the handwriting copy", "Did you bring the handwriting copy? To have it signed?",
        `*She turns very slowly.* “That is not funny.” *Pause.* “…It's in my sleeve.” *Her ears are faintly pink.* “In case.”`,
        "He made fun of me. I have the copy in my sleeve. Both facts are true.", { affection: 3 }),
      o("noble", "Introduce her yourself, as an equal", "Take her arm and introduce her yourself, as your equal.",
        `*The Empress turns as you approach, ancient eyes resting on Feng Zhi.* “The exiled princess who ruled a city in eight years.” *A pause.* “We have read your harbour decrees. They are very good.” *Feng Zhi does not breathe for a moment.*`,
        "She's read my decrees. Three thousand years old and she's read my decrees.", { trust: 2, affection: 2 }),
      o("villain", "Remind her the Empress is also on her list", "She's on your list too, isn't she? Somewhere near the top.",
        `*A thin smile.* “Page two.” *She folds her hands.* “Admiration and ambition are not opposites. They are a ladder.” *She steps forward.* “We are about to climb a rung.”`,
        "He remembered the list. He knows I study her to beat her. He doesn't flinch.", { awe: 2 })
    ),
    S(
      `*Later, the two women have been talking for an hour over a weiqi board in a corner of the Jade Hall, and the Empress has lost a corner. Feng Zhi returns to you looking dazed.* “She let Us take it. To see what We'd do with it.” *Quietly:* “She asked Us what We wanted. Not the city. Us.” *She looks at you.* “She offered to teach Us. Three thousand years of statecraft. And she asked a price We don't know if We'll pay.”`,
      o("noble", "Ask what the price is", "What price?",
        `“A century.” *She taps her seal.* “One hundred years at her court, every winter, learning.” *She looks at you.* “Away from you, every winter. For a century.”`,
        "A century of winters. She named the price. He asked it plainly.", { trust: 2 }),
      o("intimate", "Tell her you'll visit every winter", "Then I'll visit every winter. The Upper Realm has very good tea.",
        `*Something eases in her face.* “Every winter.” *A small, real smile.* “You'd climb a thousand steps to drink tea with a student.” *She takes your hand.* “We'll make it very good tea.”`,
        "He'll climb. Every winter. I didn't even have to ask.", { affection: 3 }),
      o("villain", "Learn everything, then surpass her", "Learn everything she knows. Then surpass her.",
        `*Her eyes gleam.* “Learn, then surpass.” *She looks across at the Empress, who is watching her with a faint, knowing smile.* “She knows that's what We'd do. She offered anyway.” *Softly:* “That's the most frightening thing about her.”`,
        "She knows I'll take her place one day. She's training me for it anyway. That's power.", { awe: 2, corruption: 1 })
    ),
    S(
      `*The Empress waits by the window for an answer. Feng Zhi holds her jade seal in both hands.* “We have spent Our life refusing teachers. Mother died. The tutor was a fool. Father exiled Us.” *She looks at you.* “Do We kneel to her as a pupil? Or do We stand across the board, as a rival, and learn the hard way?”`,
      o("noble", "Be her pupil. You've earned a real teacher", "Be her pupil. You've never had a teacher worthy of you. Here is one.",
        `*She closes her eyes, then walks to the window and inclines her head: not quite a bow, more than a nod.* “Teach Us.” *The Empress smiles, very old and very pleased.* “Every winter, then. Bring your Sovereign. He amuses me.”`,
        "A teacher. At last. Three thousand years old, and she said I was worth it.", { trust: 3, affection: 1 }, { setFlag: "fengzhi_life_huaqing_pupil" }),
      o("villain", "Be her rival. Learn by beating her", "Stand across the board. Beat her slowly. That's the only lesson that sticks.",
        `*She walks to the window and does not bow.* “We decline your tuition, Majesty. We will take your corners instead, one at a time.” *The Empress laughs, a sound no one in the Jade Hall has heard in a century.* “Good. Finally. Someone worth losing to.”`,
        "A rival who laughed. She wanted me to refuse. I gave her what she wanted, and took what I wanted.", { awe: 3, corruption: 1 }, { setFlag: "fengzhi_life_huaqing_rival" }),
      o("charm", "Both. Pupil in winter, rival in spring", "Both. Her pupil every winter, her rival every spring.",
        `*She laughs, delighted.* “Pupil and rival.” *At the window she tells the Empress exactly that.* *Hua Qing considers it, then nods.* “Winters, then. And in spring, try to take my corner. I'll enjoy watching you fail.”`,
        "Both. He always finds a third move. She liked it. So do I.", { affection: 2, awe: 2 }, { setFlag: "fengzhi_life_huaqing_pupil" })
    )
  ),

  life(
    "fengzhi_life09",
    "Every Court in the Nine Provinces",
    { recruited: false, afterTalk: "fengzhi_life08", restHours: 36, minChapter: 10 },
    "After Starfall, Feng Zhi asked what a Shadow Empress is for in a world where the Script might end. You told her.",
    S(
      `*The observatory, the night after Xing Lan's revelation. Feng Zhi stands at the great lens, but she isn't looking at the city. She's looking up, at the eight new constellations.* “One of them is Fang Yi.” *Her voice is very level.* “The boy who 'saved' Us at the Lantern Festival. Flawless this time. No debts, no shame.” *She taps her seal.* “The Script is spending its last words. We'd like to know how many it has left.”`,
      o("villain", "Eight. Then it has to write itself in", "Eight heroes. After that, it has to step onto the page itself.",
        `*Her smile is slow.* “Onto the page.” *She turns from the lens.* “Then We shall finally see the author's face. We've been waiting to meet the hand behind Our father's red ink.”`,
        "The author on the page. Within reach. I want to see it bleed ink.", { awe: 2, corruption: 1 }),
      o("noble", "Enough to frighten everyone but you", "Enough to frighten everyone but you, I think.",
        `*She considers this.* “Everyone but Us.” *A small nod.* “Fang Yi frightened Us once, you know. Not him. The story. Being rescued.” *Quietly:* “This time We'll rescue ourselves. Loudly.”`,
        "Not afraid. He said so. Now I have to live up to it.", { trust: 2, affection: 2 }),
      o("charm", "Ask whether she'll fight Fang Yi's Echo", "Will you want to fight Fang Yi's Echo yourself?",
        `“Personally.” *A cold, delighted gleam.* “With a sword We do not know how to use, in front of everyone.” *She taps her seal.* “No. With a Windfall Tariff. Let's see how a perfect hero handles a perfect bureaucracy.”`,
        "A tariff against an Echo. I'll draft it tonight. I'll draft it in red.", { affection: 2, awe: 1 })
    ),
    S(
      `*She sits at the weiqi board.* “Xing Lan says when the Scribe is gone, no one will be a hero or a villain unless they choose.” *She sets down a black stone.* “What is a Shadow Empress in a world with no Script? Whose shadow? Whose blade?” *She looks up.* “We knelt to you as a blade against Heaven. If there is no Heaven, what am I?”`,
      o("intimate", "My partner. You were always more than a blade", "My partner. You were always more than a blade, Zhi.",
        `*She stares at the stone under her finger for the time a seal takes to set.* “More than.” *Very softly, all 'I':* “I knelt because it was the only way I knew to say I'd stay.” *She looks at you.* “Is there another way?”`,
        "He sees past the runes. He always has. It frightens me more than Heaven.", { affection: 3, trust: 2 }),
      o("villain", "There will always be courts to ruin", "There will always be courts, Zhi. Script or not. And they'll always need ruining.",
        `*Her eyes glitter.* “Always.” *She sets a second stone, a cutting move.* “Men don't stop being greedy because Heaven stops writing. They get worse.” *She smiles.* “We'll be very busy.”`,
        "Of course there'll be courts. He's right. I'll never run out of work.", { awe: 2, corruption: 1 }),
      o("noble", "Whatever you choose. That's what the Script ending means", "Whatever you choose to be. That's what the end of the Script means.",
        `*She is quiet.* “Choose.” *She looks at the board as if it's suddenly enormous.* “I've never chosen anything that wasn't a counter-move.” *A breath.* “That's terrifying. I think I like it.”`,
        "Choose. Not respond. Choose. I'll need practice.", { trust: 3 }),
      o("charm", "An empress, if you sit the throne", "An empress. Your own, not Heaven's.",
        `*She lifts her chin.* “Our own.” *She looks east, toward the capital, where a throne now waits for her.* “The first empress in a thousand years who wasn't written.” *A slow, fierce smile.* “Yes. That will do.”`,
        "An empress no one wrote. He said it like a gift. It is one.", { awe: 2, affection: 2 }, { req: { flag: "fengzhi_life_throne_claimed" } }),
      o("noble", "A sister. Feng Ruo will need one", "A sister. Feng Ruo will need one more than an empire needs you.",
        `*She closes her eyes.* “A sister.” *A long breath.* “He wrote again. He wants me at his coronation. In the front row.” *She opens her eyes.* “I've decided I'll go.”`,
        "A sister, not a shadow. I refused the throne to be that. It's enough.", { trust: 2, affection: 2 }, { req: { flag: "fengzhi_life_throne_refused" } })
    ),
    S(
      `*She sets down her last stone and leans back.* “When this ends, however it ends, We want one thing written in no one's hand but Our own.” *She looks at you steadily.* “Tell Us which court you'd have Us ruin last. Or build first. We'll do it on the morning after the pen.”`,
      o("villain", "The Righteous Alliance. Ruin it last and longest", "The Righteous Alliance. Last, slowly, and beautifully.",
        `*She inclines her head.* “Last and longest.” *She writes it on the back of her list in black ink.* “We'll make it last a century. They'll never know why their luck ran out.”`,
        "The Alliance, last. He picked the one I'd have picked. Of course.", { awe: 2, demon: 1 }),
      o("noble", "Build first: a court that can't exile a daughter", "Build first. A court where no one can exile a daughter for being clever.",
        `*Her breath catches.* *She writes it at the top of a fresh page in her best calligraphy.* “No one exiled for cleverness.” *She looks at it.* “Mother would have liked that one.” *Quietly:* “I like it.”`,
        "A court that wouldn't exile me. He built it in one sentence. I'll build it in stone.", { trust: 3, affection: 2, righteous: 2 }),
      o("charm", "Ruin breakfast. Stay in bed till noon", "Ruin breakfast. The morning after the pen, we stay in bed until noon.",
        `*She laughs, startled and delighted.* “Ruin breakfast.” *She writes it on the list, at the very top, in tiny characters.* “First priority. Decreed.”`,
        "First priority: noon. He'd put me before every court in the world.", { affection: 3 })
    )
  ),

  life(
    "fengzhi_life10",
    "The Last Decree",
    { recruited: false, afterTalk: "fengzhi_life09", restHours: 48, minChapter: 11 },
    "Feng Zhi wrote one last decree with no royal 'We' in it. She asked you to seal it.",
    S(
      `*Late. The Echo War is over; the wound in the sky glows red over a quiet world. Feng Zhi sits at her writing desk in the Spire with a single sheet of plain paper: not jade, not imperial.* “We have written ten thousand decrees.” *She doesn't look up.* “This one is the last one We write as a princess. After the pen, We'd like to write as myself.” *She sets the brush down.* “I don't know how to begin.”`,
      o("noble", "Begin with 'I'", "Begin with 'I'.",
        `*She looks at the blank paper a long time.* *Then she writes a single character, 'I', and stares at it.* “It looks very small,” *she says.* “On its own.”`,
        "One character. Mine. It looks so small. It's the biggest thing I've ever written.", { trust: 3, affection: 1 }),
      o("charm", "Begin with 'It is decreed', out of habit", "Begin with ‘It is decreed.’ Habits deserve a farewell.",
        `*She laughs.* “A farewell decree.” *She writes it, then crosses it out with one elegant stroke.* “There. Decreed and undecreed.” *She looks pleased.* “That felt good.”`,
        "I crossed out my own decree. Felt like taking off the crown in my head.", { affection: 3 }),
      o("villain", "Begin with the name of whoever you'll ruin", "Begin with a name. The last court on your list.",
        `*Her smile is thin and fond.* “The habit of a lifetime.” *She writes a name, considers it, and then, surprisingly, sets it aside.* “Tomorrow. Tonight's for something else.”`,
        "He knows my habits. He let me set one down. For tonight.", { awe: 1, affection: 2 })
    ),
    S(
      `*She writes slowly. You read over her shoulder as the characters form:* 'I was exiled for being clever. I made a city. I knelt to a man because it was the only way I knew to say I would stay. I'm still here.' *She stops.* “That's all I have. The rest should be a law, or a promise, or a threat.” *She looks up.* “You choose the last line.”`,
      o("intimate", "‘And I will be, every morning after.’", "Write: ‘And I will be, every morning after.’",
        `*She writes it. Her brush wavers once on 'morning'.* “Every morning.” *She sets the brush down.* “That's a promise, not a law.” *Very softly:* “I prefer it.”`,
        "A promise in my own hand. No seal could hold it better.", { affection: 4 }),
      o("villain", "‘Whoever comes for him comes through me.’", "Write: ‘Whoever comes for him comes through me.’",
        `*She writes it in hard, cold strokes, and the runes at her collar glint.* “A threat.” *She looks at it with satisfaction.* “The only kind of love letter the provinces will understand.”`,
        "A love letter written as a threat. That's us. That's exactly us.", { awe: 2, affection: 2, corruption: 1 }),
      o("noble", "‘No daughter in my lands will be exiled for her mind.’", "Write: ‘No daughter in my lands will ever be exiled for her mind.’",
        `*She writes it, then reads it twice.* “A law.” *Her voice is thick.* “Mother's law.” *She presses her palm flat beside it.* “I'll have it carved over the harbour courts.”`,
        "My mother's law, in my hand. Eight winters late. Red ink, like Father's on my exile, saying the opposite.", { trust: 3, righteous: 2 }),
      o("charm", "‘Except on rainy evenings, which are mine.’", "Write: ‘Except on rainy evenings, which are mine.’",
        `*She bursts out laughing and writes it, very small, at the bottom.* “The rain clause survives.” *She wipes her eyes.* “Every historian will think it's code.”`,
        "The rain clause, in my final decree. A thousand years of scholars, baffled.", { affection: 3 })
    ),
    S(
      `*She sets her jade seal beside the paper and looks at you.* “One seal or two?” *Her voice is all 'I' now.* “If I seal it alone, it's mine. If you seal it beside mine, it's ours.” *She smiles faintly.* “I find I want both. I've never wanted both of anything before.”`,
      o("intimate", "Seal beside hers, so the inks run together", "Press your seal beside hers so the inks run together in the crease.",
        `*The two impressions bleed into one another, red into red.* *She looks at them a long time.* “Ours,” *she says.* *Then she blows out the lamp and leans into you in the dark, and doesn't say anything else.*`,
        "Ours. The inks ran together. I can't tell where my seal ends.", { affection: 3, trust: 2 }),
      o("noble", "Let her seal it alone. It's hers", "Seal it alone. It's yours, Zhi. Your first decree as yourself.",
        `*She presses her seal down, slowly, alone.* “Mine.” *She looks at it.* “First time in my life it doesn't feel lonely.”`,
        "Alone, and not lonely. Ten thousand decrees sealed alone, and this is the first one that didn't echo.", { trust: 3, affection: 1 }),
      fade("intimate", "Seal it, then carry her from the desk", "Seal it beside hers, then lift her from the desk.",
        `*She gasps (the princess of the Metropolis, carried like a bride) and then laughs against your neck.* “Undignified,” *she murmurs.* “Do it again tomorrow.” *The decree dries on the desk behind you, two seals bleeding into one.*`,
        "Carried. Like a girl. I'll decree it a holiday.", { affection: 4 }),
      o("villain", "Seal it in the Lord Protector's name too", "Seal it as husband and Lord Protector both. Let the city know it's from both of us.",
        `*She smiles, slow and very pleased.* “Husband and Lord Protector.” *Three seals now: hers, yours, the city's.* “The guild-masters will read it in the morning and be very afraid of how happy We sound.”`,
        "Married and ruling. The decree says so. The city will never sleep again.", { affection: 3, awe: 1 }, { req: { flag: "wed_fengzhi" } })
    )
  ),
];

// =============================================================================================
// YAO LING — Dao Partner. A bed instead of moss, Xiu Yin, pickers in the valley, a heartwood core.
// Sets: yaoling_life_xiuyin_courted / _xiuyin_waiting (02) · _refuge / _thorns (04) · _core_formed (08)
// Her corruption is her own choice (the thorns), never pushed on her.
// =============================================================================================

const yaoling: CompanionTalk[] = [
  life(
    "yaoling_life01",
    "A Bed, Not Moss",
    { minMilestones: 5, restHours: 24 },
    "Yao Ling spent her first night as your Dao Partner in an actual bed. She has notes.",
    S(
      `*Dawn. You wake to find Yao Ling sitting bolt upright in the middle of the bed, poking the mattress with great suspicion.* “Sunlight. It's soft all the way down. There's no dirt in it anywhere.” *She holds up her wrist: the vine you share has put out a new leaf overnight.* “Look! It grew while we slept! Mm-hm. That means it likes the bed. I'm not sure I do yet.”`,
      o("charm", "Offer to fill a corner with soil for her", "I'll have a corner of the bed filled with good soil. Just for your feet.",
        `*She gasps with delight.* “Really?” *Then, suspicious:* “You're teasing.” *Then, hopeful:* “…Are you teasing? Because I'd really like that.”`,
        "He'd put dirt in his own bed for me. That's love. Shen Lian will say it's madness. It's both.", { affection: 3 }),
      o("noble", "Tell her she can sleep wherever she grows best", "Sleep wherever you grow best. The grove, the bed, the terrace. I'll come and find you.",
        `*She considers this with tremendous seriousness.* “Wherever I grow best.” *She pats the mattress.* “I think I grow best next to you. The vine agrees.” *She flops back down.* “I'll get used to the softness. Probably.”`,
        "He'd follow me to the moss. He doesn't know he's the moss now.", { trust: 2, affection: 2 }),
      o("intimate", "Pull her back down and kiss the new leaf", "Pull her back down and kiss the new leaf on the vine.",
        `*She squeaks and goes pink to the tips of her ears.* “That's… it's sensitive! It's part of both of us!” *She doesn't pull her wrist away.* “…Do it again.”`,
        "He kissed the leaf. I felt it in my roots. I didn't know I could feel things there.", { affection: 3 })
    ),
    S(
      `*Breakfast on the herb terrace, her bare feet in the soil, a bowl of congee she's put three kinds of herb into.* “Three hundred springs and I've never had a *morning* with someone. Herbs don't do mornings together. We just sort of grow in the same direction.” *She chews thoughtfully.* “What do humans do? In the morning? When they're married?”`,
      o("charm", "Argue about breakfast. It's traditional", "Mostly they argue about breakfast. It's traditional.",
        `*She considers her congee.* “Is there too much ginseng?” *You say yes. She gasps, outraged.* “There's exactly enough ginseng! Mm-hm! I'm three hundred years old!” *She is beaming.* “Oh, I like this.”`,
        "Arguing about ginseng. So this is marriage. It's wonderful.", { affection: 3 }),
      o("noble", "Tell her they learn each other, slowly", "They learn each other. Slowly. One morning at a time.",
        `“One morning at a time.” *She nods, very serious.* “Like counting rings in a tree.” *She shuffles closer on the grass.* “Then today I'll learn how you take your tea. Tomorrow, which shoulder you sleep on.”`,
        "Counting his rings. I'll know every one in three hundred years.", { trust: 2, affection: 2 }),
      o("villain", "They plot. Over tea. Who to ruin next", "They plot over tea. Who to ruin next.",
        `*She giggles, then stops, then looks at you sideways.* “Really?” *A pause.* “Can we plot to ruin the man who sells moon-ginseng as spirit ginseng in the Border Market? He's been doing it for forty years and it's *very* rude.”`,
        "He offered me a villain's breakfast. I chose a very small villain. It still counts.", { affection: 2, awe: 1 })
    ),
    S(
      `*She lifts her wrist and the vine catches the sunlight.* “Shen Lian says Dao Partners cultivate together. Share Qi. Breathe at the same time.” *She frowns.* “I've only ever breathed with the grove. Will you teach me? A human way? I want to do it properly. Every morning.”`,
      o("intimate", "Teach her: hands together, breath together", "Sit facing her, palms to palms, and breathe with her.",
        `*She copies you with tongue-between-teeth concentration.* *On the seventh breath the vine on both your wrists blooms a small white flower, all at once.* *She stares at it.* “Oh,” *she whispers.* “That's how.”`,
        "Seven breaths and the vine bloomed. Shen Lian's diagrams don't cover this either.", { affection: 3, trust: 2 }),
      o("noble", "Learn hers instead. Breathe with the grove", "Teach me yours instead. Show me how to breathe with the grove.",
        `*She lights up like sunrise.* “Really?” *She grabs your hand and drags you into the moss.* “Lie down. Feet in the dirt. No, more dirt. Now don't breathe. Let the grove breathe you.” *It takes an hour. At the end you can hear the roots.*`,
        "He wanted my way. Nobody ever wants the herb's way. He did.", { trust: 3, affection: 1 }),
      o("charm", "Agree, if she promises to wear shoes", "Every morning. On one condition: shoes.",
        `*She gasps.* “That's Gu Wen talking!” *She narrows her eyes.* “Socks. Maybe. On Tuesdays.” *She holds out her pinky.* “That's my final offer, Sunlight.”`,
        "He's bargaining with my feet. I'll win. I always win the shoes argument.", { affection: 3 }),
      o("intimate", "[Soul Transformation] Take one breath, and let her hear how long", "*You take one breath, the slow way your Soul Transformation taught you, and let it go on for as long as it needs.*",
        `*She waits. And waits. Her own breath runs out twice before yours turns.* “Sunlight.” *She presses her ear to your chest, then her palm, then, after a moment's thought, one bare foot.* “That's not a breath. That's a season.” *Every leaf in her hair rustles at once.* “When I was a sprout there was a cedar on the ridge that breathed like that. Eight hundred years old. It let me sleep in its roots.” *She grins up at you.* “Mm-hm! New plan. You breathe, I'll count in leaves, and we'll meet in the middle by winter.”`,
        "He breathes like the old cedar. One breath, one season. I'll have to grow a lot to keep pace. Good. I like growing.", { affection: 3, awe: 2 }, { req: { realmIndex: 7 } })
    )
  ),

  life(
    "yaoling_life02",
    "The Bamboo Is Drowning Again",
    { afterTalk: "yaoling_life01", restHours: 30 },
    "Yao Ling asked whether loving Xiu Yin would hurt you. She got her answer, and so did the bamboo.",
    S(
      `*Dusk. Yao Ling is outside the Scripture Tower with the enormous watering can again. The bamboo is underwater. From above, a flute plays. She sees you coming and goes the colour of a ripe peach.* “Sunlight! I'm… this isn't… the bamboo was thirsty.” *The bamboo is visibly not thirsty.* “…Can I ask you something difficult?”`,
      o("noble", "Take the can and sit down beside her", "Take the can, set it down, and sit on the tower steps beside her.",
        `*She sits, knees pulled up.* *The flute plays above you.* “Mm-hm. Thank you. I couldn't put it down by myself.”`,
        "He took the can. He always takes the heavy thing.", { trust: 2, affection: 1 }),
      o("charm", "Note it's the fourth time this week", "That's the fourth time this week, by the gardener's count.",
        `*She covers her face with both hands.* “The gardener's counting?” *Muffled:* “Everybody's counting. The bamboo's counting. I can hear it.”`,
        "Even the gardener knows. I'm the least subtle spirit in three hundred years.", { affection: 2 }),
      o("intimate", "Ask if the flute is playing for her", "Is that flute playing for you?",
        `*Her leaves rustle so hard a few fall.* “I don't…” *She listens.* “…Yes. It's the dusk song. She plays it every evening. At my window. When I'm not at my window, she plays it at the bamboo.” *Very small:* “Where I am.”`,
        "He said it out loud. That she plays for me. Now I can't pretend.", { affection: 3 })
    ),
    S(
      `“I love her,” *Yao Ling says in a rush, to her knees.* “Not like the grove. Like you. Differently, but like.” *She looks up, eyes huge.* “And I don't know if that hurts you. Herbs don't do this. A lingzhi has one root. I thought I had one root and then I had two and I don't know if I'm doing it wrong.”`,
      o("noble", "Some plants have many roots. They grow strongest", "Bamboo has a hundred roots, all one plant. It's the strongest thing in the grove.",
        `*She stares at you, then up at the drowning bamboo, then at you again.* “A hundred roots.” *Her face slowly unfolds into a gap-toothed grin.* “Mm-hm! It is the strongest! Nothing pulls bamboo up!”`,
        "Bamboo. Of course. I've been watering the answer for months.", { trust: 3, affection: 2 }),
      o("intimate", "It doesn't hurt. It makes me glad", "It doesn't hurt, Yao Ling. It makes me glad. She's good for you.",
        `*She throws her arms around your neck so suddenly you both nearly go into the puddle.* “Glad!” *Muffled:* “I was so scared you'd be sad. I'd rather be picked than make you sad.”`,
        "He's glad. Glad! I can have both roots. I'm going to cry on him.", { affection: 4 }),
      o("villain", "Ask if Xiu Yin knows how to share", "The question is whether Xiu Yin knows how to share. She's never had anything of her own.",
        `*Yao Ling goes thoughtful.* “She hasn't, has she.” *She chews her lip.* “She keeps everything in her tower. Notes, songs, feelings.” *Determined:* “I'll teach her. Sharing is just roots touching. I'm very good at roots.”`,
        "He's worried for her, not himself. That's what I love about him. One of the things.", { trust: 2, awe: 1 })
    ),
    S(
      `*The flute stops. The tower window creaks open. Xiu Yin looks down at the two of you, at the flooded bamboo, and stops moving.* *Yao Ling grips your sleeve.* “Sunlight. What do I do? Say it now, in words? She's very slow at saying things. She rewrote one letter twelve times.”`,
      o("noble", "Say it now. In words, this time", "Say it now. Not with water or stones. In words.",
        `*Yao Ling takes a breath that rustles every leaf in her hair, wipes her muddy hands on her gauze, and marches up the tower steps without the can.* *A long silence. Then the flute starts again: a different song, faster, and badly played, as if the player's hands are shaking.*`,
        "I said it in words. Not water, not stones. She dropped her flute. Then she picked it up and played for me. To me.", { trust: 2, affection: 3 }, { setFlag: "yaoling_life_xiuyin_courted" }),
      o("charm", "Water the bamboo once more, loudly", "Water the bamboo one more time. Loudly. Let her come down.",
        `*Yao Ling takes the can and pours with enormous ceremony, humming off-key.* *The tower door opens. Xiu Yin comes down the steps with her flute held like a shield.* “…The bamboo,” *she says,* “is drowning.” *Yao Ling:* “I know.” *They look at each other. You quietly leave.*`,
        "She came down. She said 'the bamboo is drowning' and it meant everything.", { affection: 3 }, { setFlag: "yaoling_life_xiuyin_courted" }),
      o("intimate", "Wait. Let her be the one to say it", "Wait. Let Xiu Yin find her words. She's been writing them for months.",
        `*Yao Ling considers this like a herbalist.* “Let it ripen.” *She sets the can down.* “Mm-hm. Fruit picked early is sour.” *She waves up at the window. Xiu Yin, scarlet, waves back with the flute.* “…I'll wait. But not forever. I'm patient for a mushroom, not for a person.”`,
        "Waiting. She'll say it. She's a slow bloomer. So was I, for two hundred years.", { trust: 2, affection: 2 }, { req: { notFlag: "xiuyin_life_yaoling_confessed" }, setFlag: "yaoling_life_xiuyin_waiting" }),
      o("noble", "Remind her of the stone, months ago", "You brought her a stone once, and she played brighter for a month. She's been waiting for the words that go with it.",
        `*Her eyes go wide.* “The words that go with the stone.” *She touches her pocket, where a second stone, grey with a white ring, has ridden since the first.* “I found its sister in the stream the next day. I kept it for months. I didn't know what it was for.” *She runs up the stairs before she can change her mind.*`,
        "A pair of stones now, and the words to go with them. He remembered the first one. I'd been carrying the second for exactly this.", { trust: 2, affection: 3 }, { req: { flag: "yaoling_xiuyin_nudged" }, setFlag: "yaoling_life_xiuyin_courted" }),
      o("intimate", "She said it first, with soup. Say it back", "She already said it to you, with Grandmother's soup in your hands, and you squeaked. Go and say it back.",
        `*Yao Ling goes scarlet from her toes upward.* “I *squeaked*.” *Her leaves stand on end.* “She said the hardest thing she knows, out loud, and I answered like a door hinge.” *She drops the can, marches up the tower steps, and the window bangs shut behind her.* *The flute starts the third movement and stops in the middle of a bar, because, by the sound of it, someone has kissed the flautist.*`,
        "She went first. In words, which cost her more than anyone. Mine cost me nothing, so I said them three times to be fair.", { trust: 2, affection: 4 }, { req: { flag: "xiuyin_life_yaoling_confessed" }, setFlag: "yaoling_life_xiuyin_courted" })
    )
  ),

  life(
    "yaoling_life03",
    "Chapter Eleven",
    { afterTalk: "yaoling_life02", restHours: 36 },
    "Yao Ling found the second volume of Shen Lian's diagrams. She has many questions and has decided the answers need to be practical.",
    S(
      `*She ambushes you in the Scripture Tower stacks again, a new scroll clutched to her chest, ears already pink.* “Sunlight! There's a *second volume*. Shen Lian hid it behind the pharmacopoeia.” *She unrolls it a crack.* “Chapter eleven is about *seasons*. Different things for spring and autumn. It's very scientific. I think we should test it.”`,
      o("charm", "Ask which season it is", "Which season are we testing first?",
        `“Spring,” *she says instantly.* “Because I'm a spring herb. Obviously.” *She consults the scroll.* “It says 'begin slowly, as sap rises'.” *She looks up.* “I've never begun anything slowly in my life.”`,
        "He asked about seasons. He's taking the science seriously. Good.", { affection: 3 }),
      o("noble", "Tell her to read it to you first", "Read it to me first. All of it. Then we'll see.",
        `*She reads it aloud in a very earnest, very scholarly voice that falls apart completely by the third diagram.* “…and the… oh. *Oh.* Is that possible? With a person?” *She looks at you.* “Is it?”`,
        "I read it out loud to him in the library. I'll never look at that shelf again.", { trust: 1, affection: 2 }),
      o("intimate", "Take the scroll and roll it shut", "Gently take the scroll and roll it shut. 'We'll write our own chapter.'",
        `*She blinks.* “Our own?” *A slow, gap-toothed, wicked grin.* “Shen Lian's going to be so jealous.” *She tucks the scroll into her sash anyway.* “For reference.”`,
        "Our own chapter. He's going to make me a new book. I can't wait.", { affection: 3 })
    ),
    S(
      `*She leads you to the grove at moonrise, barefoot, and pulls you down in the moss under the heartwood sapling.* “I've been practising,” *she whispers.* “Not *that*. This.” *Vines curl up from the moss and twine loosely around your wrists, warm and alive.* “So you can't run away while I'm being scientific.” *She giggles.* “Is that all right? I can stop them.”`,
      o("intimate", "Tell her you're not going anywhere", "I'm not going anywhere. Keep them.",
        `*The vines tighten, very gently, and bloom.* *She sits back on her heels, astonished at herself.* “They like you,” *she whispers.* “I like you. We're all agreed.” *She tugs her emerald gauze over her head.*`,
        "The vines bloomed. They only bloom for things I love. They told on me.", { affection: 3 }),
      o("charm", "Ask whether the second volume covered vines", "I'm almost certain Shen Lian's diagrams didn't cover vines.",
        `*She bursts out laughing.* “No! That's the *point*. We're doing new science!” *She leans down and kisses your nose.* “I'll write it up afterwards. Volume three. By Yao Ling.”`,
        "Volume three. My own diagrams. Shen Lian will die. Then she'll ask to read it.", { affection: 3, awe: 1 }),
      o("noble", "Ask her to stop if she feels anything wrong", "Promise you'll stop if anything feels wrong. Anything.",
        `*She softens all over.* “Mm-hm. Promise.” *She touches your face.* “Same for you.” *The vines loosen to almost nothing.* “There. Now it's just holding hands. With extra hands.”`,
        "He wants me safe even when I'm being bold. I've never been bold before. It's lovely.", { trust: 3, affection: 1 })
    ),
    S(
      `*Petals fall from the heartwood sapling. She is bare and luminous in the moonlight, faintly green at the collarbones, flushed everywhere else, settling over you with tremendous concentration.* “Chapter eleven, spring,” *she whispers.* “‘Begin slowly, as sap rises.’” *Her breath hitches.* “I don't think I can do slowly, Sunlight. Is that all right?”`,
      fade("intimate", "'Then don't. I'll do slow for both of us.'", "Then don't. I'll do slow enough for both of us.",
        `*Her laugh turns into a gasp halfway through.* *Above you, the heartwood sapling opens every bud at once, and pale petals come down like snow on the two of you until there's no moonlight left to see by.*`,
        "Every bud at once. The grove knows. The whole grove knows.", { affection: 4 }),
      fade("charm", "'We'll call it chapter twelve. Summer.'", "Then we'll skip to chapter twelve. Summer.",
        `*She giggles, helpless.* “Summer's *hot*,” *she whispers, delighted,* *and the vines pull you closer, and the giggles stop being giggles.*`,
        "Summer. In spring. We broke the calendar. Shen Lian can fix it.", { affection: 3, awe: 1 }),
      fade("noble", "‘Yao Ling. Whatever pace you choose.’", "Whatever pace you choose, Yao Ling. It's yours.",
        `*She stills, eyes enormous and soft.* “Mine.” *She chooses, slowly after all, deliberately, watching your face the whole time like it's the most interesting thing that ever grew, and the petals keep falling.*`,
        "He gave it to me. So I took my time. I wanted to remember.", { affection: 3, trust: 2 })
    )
  ),

  life(
    "yaoling_life04",
    "Pickers in the Valley",
    { afterTalk: "yaoling_life03", restHours: 48 },
    "Herb-spirit hunters came to the valley below Cloudpeak. Yao Ling chose how the herbs of the world will answer them from now on.",
    S(
      `*Yao Ling comes running up the terrace stairs with dirt on her face and something cradled in her apron: a small, gnarled ginseng root that is crying.* “Sunlight! Pickers! In the valley. Spirit-herb hunters with silver sickles and a cage.” *The root whimpers.* “They had six. This one bit a man and ran. She's only forty. She's a *baby*.”`,
      o("noble", "Go down now. Bring the others out", "We go down now, and we bring the other five out.",
        `*She's already turning back toward the stairs.* “Now. Yes.” *She tucks the little root into her collar.* “Stay. Mm-hm. Sunlight's coming. Sunlight always comes.”`,
        "He didn't even ask how many hunters. He just came.", { trust: 3, affection: 1, righteous: 1 }),
      o("villain", "Ask how many hunters, and whose sickles", "How many hunters? And whose crest is on the sickles?",
        `*She blinks, then answers like a scout.* “Seven. The sickles have a cauldron mark. Cinnabar Pill Valley.” *Her voice goes very small.* “The same mark as the knife that cut me. Two hundred years ago.”`,
        "Same mark. He made me look. Now I can't stop seeing it.", { awe: 2, trust: 1 }),
      o("intimate", "Take the little root gently, and comfort her", "Take the little root in your palms and hush it.",
        `*The root stops crying and curls against your thumb.* *Yao Ling watches, her lip trembling.* “She trusts you. She's never seen a human that wasn't holding a knife.”`,
        "The baby trusted him. Herbs know. Herbs always know.", { affection: 3 })
    ),
    S(
      `*In the valley, the hunters' camp is empty but for the cage. Five spirit herbs huddle inside, and one, an old wild lingzhi, two hundred years at least, has gone grey at the edges. Yao Ling kneels and opens the cage with shaking hands.* “Brother,” *she whispers.* *The old lingzhi looks at her and says something in a language of roots you don't know.* *Even her humming stops.* “He says they'll come back. They always come back. Every spring.”`,
      o("noble", "Then we make sure there's somewhere safe to run", "Then there has to be somewhere safe for them to run to.",
        `*She looks up at you, and the old lingzhi looks too.* “Somewhere safe.” *Her voice cracks.* “Nowhere has ever been safe. Not for us.”`,
        "Somewhere safe. He said it like it was buildable. Maybe it is.", { trust: 3 }),
      o("villain", "Then they need to learn to bite", "Then herbs need to learn to bite. All of them.",
        `*She stares at you.* *Then at the old lingzhi, whose grey edges flare faintly red.* “Bite,” *she repeats.* “I bit someone once. When the Correction pulled me.” *Something sharp moves in her face.* “It felt… good.”`,
        "Bite. He said bite. Some part of me has been waiting three hundred years to hear that.", { awe: 2, corruption: 2 }),
      o("intimate", "Ask what she wants, not what's safe", "Never mind what's safe. What do you want, Yao Ling?",
        `*She turns her brother's grey leaf over and over between two fingers, the way she checks a seedling for blight.* “I want them to be afraid of the dark under the leaves.” *Simply.* “Just once. Just long enough to understand what a basket is from the inside.” *A pause.* “And if understanding isn't enough…” *She doesn't finish.*`,
        "He asked what I want. I didn't like all of my answer. I said it anyway.", { affection: 3, trust: 1 })
    ),
    S(
      `*Back on the terrace, six spirit herbs sit in pots along the wall, being fussed over by every gardener at Cloudpeak.* *Yao Ling sits in the soil, very serious.* “I've decided I can do something. Herb spirits can talk to every root in the provinces, if we're old enough. I'm old enough.” *She looks at you.* “I can tell them: there's a grove at Cloudpeak, run here. Or I can tell them: grow thorns. Grow poison. Let the pickers learn.” *Her hands are shaking.* “I don't know which one I am.”`,
      o("noble", "The grove. Let Cloudpeak be the refuge", "Tell them to come here. Cloudpeak will be the refuge, and I'll stand at the gate.",
        `*She closes her eyes and presses both palms flat to the soil.* *Far below, all through the valley, leaves turn toward the mountain at once.* “There,” *she whispers.* “Every root in a hundred li heard it. They're coming.”`,
        "A refuge. My grove. His mountain. Nobody gets picked here again.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "yaoling_life_refuge" }),
      o("villain", "Thorns. Let the pickers bleed", "Thorns. Poison in every root they cut. Let the pickers learn what herbs cost.",
        `*She looks at you until a beetle has crossed the whole of her knee and gone.* *Then she presses her palms to the soil, and her vines darken from green to deep crimson, and she says something to the roots in the old language.* *Far away, a picker in the valley screams.* *She opens her eyes. They're greener than before, and harder.* “I chose that,” *she says.* “Not you. I want you to know I chose it.”`,
        "I chose thorns. Sunlight didn't push. I wanted it. Three hundred years of baskets, and I wanted it.", { awe: 2, corruption: 5, demon: 2 }, { setFlag: "yaoling_life_thorns" }),
      o("charm", "Refuge, and the pickers come to garden here", "A refuge. And the seven pickers come and work the herb terrace. They'll learn what they were cutting.",
        `*She giggles despite herself, wiping her eyes.* “Pickers. Gardening.” *She considers.* “With Gu Wen supervising. And no sickles.” *She presses her hands to the soil.* “Every root in a hundred li heard that too. They're laughing.”`,
        "The pickers will water my brothers. Every day. It's the best revenge an herb ever had.", { affection: 3, trust: 1 }, { setFlag: "yaoling_life_refuge" })
    )
  ),

  life(
    "yaoling_life05",
    "Lights from the Lantern",
    { afterTalk: "yaoling_life04", restHours: 36, minChapter: 9 },
    "In the Velvet Abyss, Shu Yao's lantern held lights the Script had snuffed out. Some of them were green.",
    S(
      `*The Velvet Abyss. Yao Ling has been very quiet since you arrived, sniffing the smoke-and-silk air like a deer.* *Then you see why: Shu Yao's soul-lantern, and inside it, among the thousand flickering lights of people the Script killed off the page, a cluster of small green flames.* *Yao Ling presses both hands to the glass.* “Herbs,” *she whispers.* “Herb spirits. The ones that went into heroes' cauldrons.”`,
      o("intimate", "Hold her as she looks", "Stand behind her with your arms around her while she looks.",
        `*She leans back into you without taking her hands off the glass.* “That one's a snow lotus. That one's a fire ginseng. That one…” *Her voice breaks.* “That one's my sister. From the cliff. The year before me.”`,
        "My sister. In a lantern. Three hundred years. He held me while I found her.", { affection: 3 }),
      o("noble", "Ask Shu Yao what can be done for them", "Shu Yao. What can be done for them?",
        `*The ghost bride looks at Yao Ling with her old, gentle eyes.* “They've waited a long time for someone to remember them.” *She looks at you.* “That depends on what the Sovereign does with the lantern.”`,
        "The ghost said it depends on him. Everything depends on him. He'll do right.", { trust: 2 }),
      o("charm", "Note her sister has her nose", "That one: your sister. She has your nose. Or whatever an herb has.",
        `*Yao Ling laughs, wet and startled.* “She does! The same root-knot!” *She wipes her face.* “Everyone always said I had her root-knot.”`,
        "He made me laugh at a lantern full of the dead. Only him.", { affection: 2 })
    ),
    S(
      `*Later, after the eclipse, she sits on a step in the Abyss with her knees pulled up.* “Tell me what happened to them, Sunlight. The lantern's lights. Tell me before I go looking.”`,
      o("noble", "They rose. Like a festival. All of them", "The lantern opened. A thousand lights rose over the Abyss like a festival. Your sister with them.",
        `*She closes her eyes and you can see her picturing it.* “Up.” *Very softly:* “Not into a cauldron. Up.” *She smiles through tears.* “She always wanted to see the sky properly. Cliffs face the wrong way.”`,
        "My sister went up. Free. Facing the sky at last, the way the cliff never let her.", { trust: 2, affection: 3 }, { req: { flag: "lantern_souls_freed" } }),
      o("villain", "Their grievance rides with me. They hunt now", "Every erased soul's grievance rides in my shadow. Your sister's too. They're hunting the Script.",
        `*A leaf in her hair trembles.* “Hunting.” *Her vines rustle, uneasy.* “She was gentle. Gentler than me.” *A pause.* “…Maybe nobody stays gentle in a lantern for three hundred years.”`,
        "My gentle sister, hunting. I don't know how I feel. I feel a lot.", { awe: 2, corruption: 1 }, { req: { flag: "lantern_souls_devoured" } }),
      o("charm", "They watch the graveyards now. For us", "They keep watch over every graveyard in the provinces now. For us.",
        `*She considers.* “Watching.” *A small, wobbly smile.* “Herbs are good at watching. We do it for centuries.” *She sniffs.* “She'll be in a herb garden somewhere, I bet. Watching the pickers.”`,
        "My sister's a sentry now. She'd like that. She was always bossy.", { affection: 2, trust: 1 }, { req: { flag: "lantern_souls_sworn" } }),
      o("intimate", "Tell her you'll go and find out together", "I'll find out. And I'll be with you when you hear it.",
        `*She leans her head on your knee.* “Together.” *A breath.* “Mm-hm. I can hear anything together.”`,
        "Together. That's the word that makes everything bearable.", { affection: 3 }),
      o("noble", "Ask her sister's name", "What was your sister's name?",
        `*She blinks.* “Herbs don't…” *She stops.* “…I called her Cliff. Because she was on the cliff first.” *A watery giggle.* “Nobody's said it in three hundred years. Cliff.”`,
        "He asked her name. Nobody asks herbs their names. I'll say it every spring now.", { trust: 2, affection: 2 })
    ),
    S(
      `*She stands, brushing ash off her skirt, decisive.* “I want to do something for the ones that went into cauldrons. All of them. Not just Cliff.” *She holds up her wrist, the vine.* “A memorial. But herbs don't do stones. We do growing things.”`,
      o("noble", "Plant a grove of their kinds, at Cloudpeak", "Plant one of every kind that went into a cauldron, here at Cloudpeak. A living memorial.",
        `*She brightens like sunrise.* “One of every kind!” *She's already counting on her fingers, then toes, then yours.* “That's four hundred kinds. It'll take a century.” *Beaming:* “Good. I've got centuries.”`,
        "A grove of the eaten. Growing. That's the most herb memorial there is.", { trust: 2, affection: 2, righteous: 1 }),
      o("villain", "Brew the finest pill in the world, and burn it", "Brew the finest spirit-herb pill ever made, from herbs that grew freely, and burn it as an offering. Let Heaven smell what it wasted.",
        `*Her eyes go wide, then fierce.* “Burn it.” *A slow nod.* “The smoke goes up. The cauldron makers watch it go.” *She grins, sharp.* “That's rude. I love it.”`,
        "Burning a perfect pill to spite Heaven. I'm becoming a very rude herb.", { awe: 2, corruption: 1 }),
      o("charm", "Name a new herb after Cliff", "Breed a new herb at the terrace, and name it Cliff.",
        `*She gasps, delighted.* “A new kind!” *She hugs you so hard her vines leave marks.* “Cliff lingzhi. Red cap. Grumpy. Grows facing the sky.” *She giggles.* “She'd hate it. She'd love it.”`,
        "Cliff, growing again. Bossy and red. Facing up this time.", { affection: 3 })
    )
  ),

  life(
    "yaoling_life06",
    "Shoes, and Other Fights",
    { afterTalk: "yaoling_life05", restHours: 24 },
    "You left Yao Ling behind from a dangerous mission to keep her safe. She has three hundred years of opinions about that.",
    S(
      `*You come back from a raid on a Righteous Alliance outpost to find Yao Ling standing at the Gate, barefoot in the snow, arms folded, vines bristling.* “You *left* me.” *Her voice is shaking.* “You told Gu Wen to keep me in the Alchemy Hall. Gu Wen *locked the door*. Gu Wen gave me *socks*.”`,
      o("noble", "Admit it. You were afraid for her", "I was afraid. The last Correction nearly took you. I couldn't risk it.",
        `*Her face crumples and then hardens.* “*You* were afraid.” *She stamps a bare foot in the snow.* “I'm three hundred years old, Sunlight! I was afraid for two hundred of them! In a basket! I don't need to be put in a cupboard!”`,
        "He was afraid. I know. I'm still angry. Both are true and I hate it.", { trust: 1, affection: -1 }),
      o("charm", "Note she's not wearing the socks", "I see you're not wearing the socks.",
        `*She glares at you so hard a vine sprouts a thorn.* “I *ate* the socks.” *Pause.* “…I didn't eat the socks. I gave them to the baby ginseng. She's using them as a bed.” *Still glaring:* “Don't make me laugh. I'm *angry*.”`,
        "He tried to make me laugh. It almost worked. I'm not letting it.", { affection: 1 }),
      o("villain", "Remind her you're Sect Master. It was an order", "I'm the Sect Master. It was an order.",
        `*Every vine on her goes rigid.* “An order.” *Her voice goes very quiet and very old.* “Humans gave me orders for two hundred years, Sunlight. They were all 'stay in the basket'.” *She turns and walks away through the snow, barefoot.*`,
        "An order. Like a picker. He's not a picker. He sounded like one.", { affection: -3, awe: 1 })
    ),
    S(
      `*You find her in the grove, sitting in the moss with her back to you, the vine on her wrist curled tight as a fist.* “I know why you did it.” *She doesn't turn.* “I know you love me. That's the *problem*. Everyone who ever loved a lingzhi put it somewhere safe. A jar. A box. A *pill*.” *Small:* “I don't want to be kept, Sunlight. I want to be *with*.”`,
      o("intimate", "Sit behind her and say: ‘With. Not kept.’", "Sit down behind her in the moss. ‘With. Not kept. I heard you.’",
        `*She stays stiff for the time dew takes to dry. Then she tips backward against your chest.* “Heard me.” *The vine on her wrist slowly uncurls.* “Mm-hm. You did.”`,
        "With, not kept. He said it back. He actually heard it.", { affection: 3, trust: 2 }),
      o("noble", "Promise: next time, she rides beside you", "Next time, you ride beside me. Wherever I go. I promise.",
        `*She turns around.* “Beside.” *She studies your face.* “Even if it's dangerous?” *You nod.* *She holds out her pinky, solemn.* “Spirit promise. Breaking it makes your hair fall out.”`,
        "Spirit promise. Beside him. Even into danger. That's what partners are.", { trust: 3, affection: 1 }),
      o("villain", "Then grow strong enough I can't keep you", "Then grow strong enough that nobody could ever keep you anywhere. Not even me.",
        `*She goes still, considering.* “Strong enough.” *A slow, fierce nod.* “Mm-hm. That's fair. That's a gardener's answer.” *She flexes her hands, and the moss around her flares green.* “I'll grow. Watch me.”`,
        "Grow strong enough he can't protect me. Strange gift. The best one.", { awe: 2, trust: 1 })
    ),
    S(
      `*Later, curled together in the moss, the anger gone.* “We should have a rule, Sunlight. For when you're scared for me.” *She thinks.* “Herbs have a rule for frost: when it's coming, you tell the whole grove, and everybody closes up together. Nobody closes up alone.”`,
      o("noble", "'Frost's coming.' And we face it together", "Then that's our word. 'Frost's coming.' And we close up together.",
        `*She nods, very serious.* “Frost's coming.” *She tucks herself under your chin.* “And we close up together. Not you closing me up.” *Muffled:* “Good rule. Best rule.”`,
        "Frost's coming. Our word. Together. He'll remember. He always remembers.", { trust: 3, affection: 2 }),
      o("charm", "Agree, and burn every sock at Cloudpeak", "Agreed. And as penance, I'll burn every sock at Cloudpeak.",
        `*She giggles so hard she gets the hiccups.* “Gu Wen will *cry*.” *Hic.* “Do it. No… don't. The baby ginseng needs her bed.” *Hic.* “Burn the *spare* socks.”`,
        "He'd burn the socks for me. War on Gu Wen. I love him so much.", { affection: 3 }),
      fade("intimate", "Make up properly, in the moss", "Make up properly, right here in the moss.",
        `*She squeaks, then laughs, then pulls you down by the collar.* “This is very unscientific,” *she whispers,* *and the vine on her wrist blooms all at once, and the grove politely looks the other way.*`,
        "Making up is my new favourite chapter. I'll write it into volume three.", { affection: 4 })
    )
  ),

  life(
    "yaoling_life07",
    "Pollen Season",
    { afterTalk: "yaoling_life06", restHours: 40 },
    "It was Yao Ling's flowering season. She was a little giddy. She was also very, very clear about what she wanted.",
    S(
      `*Spring. The whole herb terrace is in bloom, and so, apparently, is Yao Ling: she has tiny pale flowers in her hair that weren't there yesterday, she smells like a meadow after rain, and she has been giggling at nothing for three hours.* “Sunlight!” *She flings herself at you across the terrace.* “It's *flowering season*. I'm *flowering*. Shen Lian says I'm not allowed to operate a furnace.”`,
      o("charm", "Ask how long the season lasts", "How long does flowering season last, exactly?",
        `“Nine days!” *Beaming.* “Or until I'm, um.” *She goes pink to the roots.* “Pollinated.” *She claps both hands over her mouth.* “That's a *botanical term*. Shen Lian said it first!”`,
        "I said pollinated to his face. In public. Flowers make you brave.", { affection: 3 }),
      o("noble", "Ask if she's well, truly", "Are you well? Truly? You're glowing a bit.",
        `*She looks down at her arms, which are, faintly, glowing.* “I'm *wonderful*.” *Then, more honestly:* “I'm a bit dizzy. And everything smells like you. Is that normal? It's my first flowering with a person.”`,
        "He checked on me first. Even with flowers in my hair, he checked.", { trust: 2, affection: 2 }),
      o("intimate", "Pick one of the flowers from her hair", "Gently pick one of the tiny flowers from her hair.",
        `*She shivers from her scalp to her toes.* “Don't…” *Her toes curl in the grass.* “…Don't stop. That one's ready.” *Her eyes have gone very dark and very green.*`,
        "He picked a flower and I nearly fainted. Nine days of this. I'll die happy.", { affection: 3 })
    ),
    S(
      `*She drags you by the hand to the grove, talking very fast.* “I've been very sensible all year. I've read the volumes. I've done the science.” *She stops under the heartwood sapling and turns.* “But it's flowering season and I don't want to be sensible. I want to be *wild*.” *She bites her lip.* “Is that all right? Herbs go a little wild in spring.”`,
      o("intimate", "Tell her to be as wild as she likes", "Be as wild as you like. I'll keep up.",
        `*Her grin is fierce and joyful and three hundred years old.* “Keep up,” *she agrees,* *and the vines come up out of the moss all around you, flowering as they climb.*`,
        "He said wild. He meant it. I'm going to find out what wild means.", { affection: 3 }),
      o("charm", "Ask what 'wild' looks like for a lingzhi", "What does wild look like, for a lingzhi?",
        `*She thinks about it, then giggles.* “I don't know! I've never done it!” *She pulls off her gauze and throws it into a tree.* “That's the start. Let's find out the rest.”`,
        "Gauze in a tree. Step one of wild. I'm improvising. He's laughing. Good.", { affection: 3, awe: 1 }),
      o("noble", "Say wild is fine, so is gentle", "Wild is fine. So is gentle. You don't have to be anything but you.",
        `*She softens all at once, and a few petals drift from her hair.* “Me.” *She takes your hands.* “Then I'm wild *and* gentle. Like a storm in a meadow.” *She tugs you down into the moss.* “Mm-hm.”`,
        "Wild and gentle. Both. He gives me both every time.", { trust: 2, affection: 2 })
    ),
    S(
      `*The whole grove is flowering around you; pollen hangs gold in the air. She is bare and laughing and luminous above you, flowers in her hair, vines wound loosely around both your wrists.* “Sunlight,” *she whispers, suddenly shy in the middle of all the wildness.* “Tell me I'm the best thing you've ever grown.”`,
      fade("intimate", "‘You grew yourself. I just got lucky.’", "You grew yourself. I just got lucky enough to be here.",
        `*Her eyes fill with light.* “Lucky,” *she breathes,* *and every flower in the grove opens at once, and the pollen comes down like golden snow, and there's nothing else to see by.*`,
        "I grew myself. He said so. Then he showed me what I grew into.", { affection: 4 }),
      fade("charm", "‘The best. And the loudest.’", "The best. And by far the loudest.",
        `*She gasps, outraged, and then laughs so hard she nearly falls off.* “Loudest!” *She pins you down with both hands and a great many vines.* “I'll show you *loud*.”`,
        "He called me loud. I proved him right. The bees left.", { affection: 3, awe: 1 }),
      fade("intimate", "‘The best. Every spring, for three thousand.’", "The best. Every spring. For three thousand of them.",
        `*She stills.* “Three thousand.” *The vine on your shared wrists blooms brighter than anything in the grove.* “Promise,” *she whispers,* *and doesn't wait for the answer.*`,
        "Three thousand springs. He'll keep cultivating. He has to. I've decided.", { affection: 4, trust: 1 }, { req: { flag: "yaoling_promise_kept" } })
    )
  ),

  life(
    "yaoling_life08",
    "Roots Go Deep",
    { afterTalk: "yaoling_life07", restHours: 48 },
    "Yao Ling decided to cultivate a core of her own: not a pill's heart, but a heartwood. She asked you to stand guard while she grew it.",
    S(
      `*Yao Ling sits in the middle of the grove with three of Shen Lian's cultivation manuals, two of Gu Wen's folios and a very determined expression.* “I've been thinking, Sunlight. Herb spirits don't form cores. We *are* cores. That's why people eat us.” *She looks up.* “But I want one anyway. Not a pill's heart. A heartwood. Something that's *mine* and that no cauldron could ever use.”`,
      o("noble", "Ask what she needs from you", "What do you need from me?",
        `“Guarding.” *Instantly.* “Seven days. I'll be a tree for seven days. Things will want to eat me.” *She holds out her pinky.* “And you can't help. Not with Qi. It has to be mine.”`,
        "He asked what I need. Not what I should do. That's why I chose him.", { trust: 3 }),
      o("charm", "Ask if she'll still talk while she's a tree", "Will you still talk while you're a tree?",
        `*She considers.* “Probably. Very slowly.” *She giggles.* “One word a day. You'll have to guess the sentence.” *She tilts her head like a sprout.* “It'll probably be 'snack'.”`,
        "He's worried I'll be quiet. I'm never quiet. Not even as a tree.", { affection: 3 }),
      o("villain", "A core nothing can eat is a weapon too", "A core no cauldron can use. That's a weapon against every alchemist in the provinces.",
        `*She tilts her head.* “A weapon.” *She thinks.* “If I can do it, every herb spirit can learn.” *Her eyes widen slowly.* “Nobody would ever be able to eat us again.” *Determined:* “Mm-hm. Then it's a weapon. A good one.”`,
        "A weapon made of not-being-eaten. That's the best kind.", { awe: 2, trust: 1 })
    ),
    S(
      `*On the fifth day, she is a pale young lingzhi tree in the middle of the grove, bark faintly luminous, and three cultivators in Cinnabar Pill Valley grey are creeping through the bamboo toward her with sickles.* *The tree's leaves rustle one word at you, very slowly:* “…Sun…light…”`,
      o("noble", "Stand in front of the tree. Send them away", "Stand in front of the tree, and tell the alchemists to leave while they still can.",
        `*They hesitate, then see your face, and run.* *Behind you, the tree's leaves rustle again, slower:* “…Hero…” *Then, after an hour:* “…Show-off.”`,
        "Two words in five days. Both about him. Hero. Show-off. Both true.", { trust: 3, affection: 2 }),
      o("villain", "Let the thorns she grew handle them", "Don't move. Let her thorns handle them.",
        `*The alchemists reach the tree. The bark splits, and crimson thorns lash out, fast as snakes.* *Two of them run. One doesn't get up for a long time.* *The tree's leaves rustle, slow and satisfied:* “…Mine…”`,
        "Thorns work even when I'm a tree. He trusted my thorns. He let me fight.", { awe: 3, corruption: 2 }, { req: { flag: "yaoling_life_thorns" } }),
      o("charm", "Invite them to join the refuge's gardeners", "Point them toward the herb terrace. ‘The gardeners are hiring. No sickles.’",
        `*The three alchemists stare at you, then at the refuge herbs on the terrace waving their leaves cheerfully.* *One of them, inexplicably, starts crying and puts down his sickle.* *The tree rustles:* “…Ha…”`,
        "He recruited pickers again. One cried. The refuge will be all gardeners soon.", { affection: 3 }, { req: { flag: "yaoling_life_refuge" } }),
      o("intimate", "Put your hand on the bark and stay", "Put your hand on her bark and don't take it away.",
        `*The alchemists see you, and see what's in your eyes, and leave without being asked.* *Under your palm the bark is warm, and beats very slowly, like a heart that has decided something.*`,
        "His hand on my bark. I felt it all the way to the new core.", { affection: 3 })
    ),
    S(
      `*On the seventh dawn the tree folds back into a girl, kneeling in the moss, gasping and laughing at once.* *She holds out her cupped hands: in them pulses a small, pale-gold heartwood core, ringed like a tree.* “I did it.” *She's crying.* “It's mine. Nobody can eat it. Nobody can *ever* eat it.” *She looks up at you.* “What do I call it?”`,
      o("noble", "'Yao Ling's Heartwood. Nobody's harvest.'", "Call it what it is. Yao Ling's Heartwood. Nobody's harvest.",
        `*She presses it back into her chest and it sinks in, glowing.* “Nobody's harvest.” *She throws her arms around you.* “That's going to be carved over the grove gate. In big letters. Rude ones.”`,
        "Nobody's harvest. Three hundred years a herb. Now I'm a cultivator.", { trust: 3, affection: 2 }, { setFlag: "yaoling_life_core_formed" }),
      o("intimate", "'Sunlight's Grove', so it grows toward me", "Call it Sunlight's Grove. So it always grows toward me.",
        `*She giggles through tears.* “That's so vain.” *She presses it back into her chest.* “…It already does, you know. Grow toward you. I couldn't stop it if I tried.”`,
        "Vain and true. My core grows toward him. Of course it does.", { affection: 4 }, { setFlag: "yaoling_life_core_formed" }),
      o("villain", "‘Thornheart.’ Let alchemists learn the name", "Call it Thornheart. Let every alchemist in the provinces learn to fear the name.",
        `*She considers the core, then nods once, sharp.* “Thornheart.” *It glows a little redder as she names it.* “Mm-hm. That's right. That's who I am now.” *She presses it in.* “Both. Gentle and thorny.”`,
        "Thornheart. I chose it. I like who I'm becoming.", { awe: 2, corruption: 2 }, { setFlag: "yaoling_life_core_formed" })
    )
  ),

  life(
    "yaoling_life09",
    "The Cauldron in the Sky",
    { afterTalk: "yaoling_life08", restHours: 36, minChapter: 11 },
    "At the Echo War, Mu Qingyang's Echo came with a perfect cauldron, hungry for exactly one herb. Yao Ling faced it.",
    S(
      `*The mouth of the Crimson Eclipse. Among the eight perfect heroes, one carries a bronze cauldron that sings, and Yao Ling, beside you, goes white to the lips.* “It's calling me.” *Her vines are shaking.* “Not like the old one. That one was hungry. This one is *certain*. Like it's already eaten me and just hasn't told me yet.”`,
      o("intimate", "Take her hand. 'Frost's coming. Together.'", "Take her hand. 'Frost's coming. Together.'",
        `*Her fingers clamp around yours.* “Together.” *The shaking slows.* “Not closing up alone. Not alone.” *She takes a breath.* “Okay. Okay.”`,
        "Our word. In the middle of the war. It still works.", { affection: 3, trust: 2 }),
      o("noble", "Remind her she has a core nothing can eat", "You have a heartwood core now. Nothing can eat it. The cauldron is lying.",
        `*She presses a hand to her chest, where the core beats.* “Nobody's harvest.” *Her chin lifts.* “It's *lying*.” *Her vines stop shaking and start to grow.*`,
        "The cauldron lied. I knew it the moment he said it. My core knew first.", { trust: 3 }, { req: { flag: "yaoling_life_core_formed" } }),
      o("villain", "Then let's feed it something it can't swallow", "Then let's feed it something it can't digest.",
        `*She looks at you, then at the cauldron, and a slow, wicked, very green smile spreads across her face.* “Thorns.” *She cracks her knuckles; she learned that from Liu Qing.* “Mm-hm. Let's.”`,
        "Feed it thorns. Sunlight's idea. My thorns. Our war.", { awe: 2, corruption: 1 }),
      o("charm", "Note even the Echo can't make it look friendly", "Even Heaven couldn't make that cauldron look friendly.",
        `*A startled giggle breaks through her fear.* “It's *so ugly*.” *She wipes her eyes.* “It's got dragons on. Who puts dragons on a cooking pot?”`,
        "He made me laugh at the cauldron. Now it's just an ugly pot.", { affection: 2 })
    ),
    S(
      `*The Echo of Mu Qingyang raises his cauldron, and the pull hits her like a wind. Her feet slide in the ash.* *Then the Echo looks at her, and for one flicker its perfect face is the real Mu Qingyang's: the boy who tried to stop it, at the Pill Conference.* “Sunlight,” *she gasps,* “he's… part of him remembers. What do I do?”`,
      o("noble", "Tell him he stopped it once. He can again", "Call out to him. Tell him he stopped it once.",
        `*She shouts it across the battlefield.* “*You stopped it once! I saw you!*” *The Echo's hands falter on the cauldron. The pull slackens for one breath.* *It's enough.*`,
        "I reminded him. A piece of him heard. Even Echoes have pieces.", { trust: 2, affection: 2 }, { req: { flag: "mu_qingyang_released" } }),
      o("villain", "There's nothing of him in it. I ate it", "There's nothing of him left in that thing. I ate his destiny myself.",
        `*She looks at you, then at the Echo.* “Then it's just a story wearing his face.” *Her vines go crimson.* “I don't owe a story anything.”`,
        "Nothing of him left. Just a mask. Masks don't get mercy.", { awe: 2, corruption: 1 }, { req: { flag: "mu_qingyang_harvested" } }),
      o("charm", "The real one's brewing pills at Cloudpeak", "The real Mu Qingyang is back at Cloudpeak brewing hangover pills. That's a copy.",
        `*She stares, then laughs: a wild, shaky laugh in the middle of a war.* “Hangover pills!” *The Echo flickers, confused by the laughter.* “You're a copy,” *she tells it, very rudely.* “A bad one.”`,
        "The real one brews for us. This one's a forgery. Linyu would sell it as a decoy.", { affection: 3 }, { req: { flag: "mu_qingyang_exploited" } }),
      o("intimate", "Stand behind her so she can't slide back", "Plant yourself behind her so she can't slide back another step.",
        `*Her back hits your chest and stops.* *She digs her bare toes into the ash and grows roots, right there on the battlefield, down through the cinders.* “Not moving,” *she says through her teeth.* “Not *one more step*.”`,
        "Rooted. On a battlefield at the edge of the sky. With him at my back.", { affection: 3, trust: 1 }),
      o("noble", "Tell her to do what she'd want for him", "Do what you'd want for him. Not what the Script wants.",
        `*She closes her eyes.* “Stop.” *Simply.* “I'd want him to stop. Like a frost stops.” *She opens them and reaches toward the cauldron, not to fight it: to cool it.*`,
        "Stop, not die. What I always wanted for him. Even for his copy.", { trust: 3 })
    ),
    S(
      `*When the Echo falls, its cauldron cracks in the ash. Yao Ling walks to it, very slowly, and kneels.* *Inside, among the ash, something small and green is still alive: a single seed, the last herb the perfect cauldron would ever have eaten.* *She cups it in her hands.* “What do I do with it, Sunlight?”`,
      o("noble", "Plant it in the refuge, first of a new grove", "Plant it at Cloudpeak. The first seed of a grove that never feeds a cauldron.",
        `*She tucks the seed against her heartwood core to keep it warm.* “First seed.” *She smiles, tired and fierce.* “I'll call it Echo. Because it'll grow up *different*.”`,
        "Echo. A seed from a hero's pot, growing free. That's how this war should end.", { trust: 2, affection: 2, righteous: 1 }),
      o("intimate", "Plant it in the grove where we were wed", "Plant it in the grove where we were bound, beside the vine.",
        `*She nods, eyes wet.* “Beside the vine.” *She holds it up to you.* “It'll grow as long as we both do.” *A small grin.* “Three thousand years. It's going to be *enormous*.”`,
        "In our grove. Growing with us. The cauldron's last meal, and it's ours.", { affection: 4 }),
      o("villain", "Grind the cauldron to dust. Then plant it there", "Grind the cauldron into dust and plant the seed in it.",
        `*Her eyes gleam.* “In the cauldron.” *She looks at the broken bronze.* “Let it grow up through the thing that wanted to eat it.” *A slow, rude grin.* “Mm-hm. *Very* good.”`,
        "A seed growing through the cauldron's bones. Rude. Perfect. Mine.", { awe: 2, corruption: 1 })
    )
  ),

  life(
    "yaoling_life10",
    "Three Thousand Springs",
    { afterTalk: "yaoling_life09", restHours: 48 },
    "Yao Ling counted the springs ahead of you both on her fingers, then on yours. She ran out of fingers. She didn't mind.",
    S(
      `*The grove at dusk. The vine around your wrists has grown so thick it's become a sort of bracelet of living wood, flowering at random. Yao Ling lies in the moss with her head on your stomach, counting on her fingers.* “Three hundred springs behind me.” *She holds up her hands.* “And how many in front, Sunlight? Really? Because Shen Lian says I'll outlive you and I've decided she's wrong.”`,
      o("noble", "As many as I can cultivate. I'll keep climbing", "As many as I can climb to. I'll keep cultivating. I promised.",
        `*She turns her head to look at you.* “Keep climbing.” *A small, fierce nod.* “Mm-hm. Every realm. And I'll grow every one beside you. Herbs climb too, you know. Ivy does.”`,
        "He'll climb. I'll climb with him. Like ivy. Nobody can pull up ivy.", { trust: 3, affection: 2 }),
      o("charm", "Tell her she'll have to count on my toes too", "More than your fingers. You'll need my toes as well.",
        `*She grabs your foot and starts counting, giggling.* “Ten. Twenty. Thirty…” *She runs out.* “Not enough! I need more people!” *She looks toward the tower.* “Xiu Yin has toes.”`,
        "Not enough toes in the world for our springs. Good. That's the right amount.", { affection: 3 }),
      o("intimate", "Tell her you're older than you look", "I'm older than I look, little lingzhi. A few more years won't frighten me.",
        `*She sits up so fast her flowers fall out.* “Ten thousand?!” *She stares at you.* “You smell like old roots. I *knew* it.” *She flops back down, delighted.* “Then I'm the young one. I'm *never* the young one!”`,
        "Ten thousand. I'm the baby. For once in my life, I'm the baby.", { affection: 3, trust: 1 })
    ),
    S(
      `*She rolls over and props her chin on her hands.* “When I'm a thousand, I want to have a grove in every province. Every herb that runs gets somewhere to run *to*.” *Her eyes are bright.* “And I want to still be barefoot. And I want…” *She hesitates.* “I want the people I love to all be in one grove. Even if it's a strange-shaped grove.”`,
      o("noble", "A grove for every province. I'll build the walls", "A grove in every province. You plant; I'll build the walls.",
        `*She beams.* “Every province!” *She's counting again.* “Nine provinces. Nine groves. The refuge is the first.” *A gap-toothed grin.* “You're very good at walls. You're very bad at gardening.”`,
        "Nine groves. A refuge in every province. He'll build. I'll grow.", { trust: 2, affection: 2 }, { req: { flag: "yaoling_life_refuge" } }),
      o("villain", "A thorn in every province. No picker sleeps easy", "Thorns in every province. No picker anywhere will sleep easy again.",
        `*Her smile goes sharp and green.* “No picker.” *She flexes her fingers and the moss bristles.* “Every herb that's cut will bite back.” *Softly:* “I like that we agree. I didn't used to be like this. I like who I am.”`,
        "Thorns everywhere. I chose this. He walks beside me in it.", { awe: 2, corruption: 1 }, { req: { flag: "yaoling_life_thorns" } }),
      o("intimate", "A strange-shaped grove: you, me, Xiu Yin", "One strange-shaped grove. You, me, and Xiu Yin with her flute.",
        `*She goes pink, then nods hard.* “Strange-shaped.” *She looks toward the tower, where a flute is playing the dusk song.* “She said she'd play every dusk forever. She measured how long forever is. In bars.”`,
        "Three of us. One grove. He said it first. I didn't even have to.", { affection: 3, trust: 1 }, { req: { flag: "yaoling_life_xiuyin_courted" } }),
      o("charm", "And Gu Wen still chasing you with socks", "And Gu Wen, at a thousand, still chasing you with socks.",
        `*She shrieks with laughter.* “He'll be *ancient*!” *She wipes her eyes.* “He'll be a little old mushroom with a sock in each hand.” *Softly:* “I hope he lives that long. I really do.”`,
        "Gu Wen and his socks, forever. That's a family. Ours.", { affection: 3 })
    ),
    S(
      `*Night falls over the grove. The heartwood sapling from your wedding has grown into a real tree, and the seed from the Echo's cauldron is sprouting beside it. Yao Ling sits up and holds out her wrist with the living bracelet.* “It'll keep growing as long as we both do.” *She smiles.* “Will you still let me wind it round you when it's as thick as a tree?”`,
      fade("intimate", "Let her wind it round you, and pull her close", "Hold out your wrist. Then pull her close.",
        `*She winds a fresh tendril around both your wrists with tongue-between-teeth concentration, and it blooms.* *Then she lets herself be pulled down into the moss, laughing, and the grove closes its flowers politely, one by one.*`,
        "Wound together again. Every year a new tendril. Three thousand of them.", { affection: 4 }),
      o("noble", "Swear on the grove, again, for the next spring", "Swear it again, on the grove, for the next spring and every one after.",
        `*She holds out her pinky, solemn as an elder.* “Spirit promise. Every spring.” *When your pinkies hook, every flower in the grove turns toward you.* “There. Now the whole grove's a witness.”`,
        "A spirit promise every spring. The grove will remind us.", { trust: 3, affection: 2 }),
      o("charm", "Only if I get to pick the flowers", "Only if I get to pick the flowers in your hair every flowering season.",
        `*She goes scarlet.* “That's…” *She covers her face.* “That's *very* forward, Sunlight.” *Muffled, through her fingers:* “…Every season. Deal.”`,
        "He wants to pick my flowers every spring. I'm going to bloom extra.", { affection: 3 })
    )
  ),
];

// =============================================================================================
// XIU YIN — Imperial Concubine. A room with windows, a third movement with Yao Ling, Song Heng's name, Heaven's grammar.
// Sets: xiuyin_life_yaoling_confessed / _yaoling_unsaid (02) · _array_cloudpeak (06) ·
// _edit_more / _edit_restraint (09)
// =============================================================================================

const xiuyin: CompanionTalk[] = [
  life(
    "xiuyin_life01",
    "Acoustics",
    { minMilestones: 5, restHours: 24 },
    "Xiu Yin spent her first night in the east room measuring how sound travels. She asked for one note every dawn, and got it.",
    S(
      `*The east room of the Crimson-Jade Inner Pavilion, the one whose window faces the herb grove. Dawn. You wake to the soft scratch of a brush: Xiu Yin is sitting up in bed in a misty green underrobe, sketching a diagram on her knee.* “…Sorry. Acoustics.” *She doesn't look up.* “When you breathe, it resonates off the north wall at a third. I wanted to write it down before I forgot.”`,
      o("charm", "Ask what key you snore in", "What key do I snore in?",
        `*She goes scarlet.* “You don't…” *A pause.* “…Low D. Slightly flat.” *Very quietly:* “It's not unpleasant. It's… grounding. Mm.”`,
        "He asked his key. I told him. I've been listening to him breathe for an hour.", { affection: 3 }),
      o("noble", "Ask her to show you the diagram", "Show me the diagram.",
        `*She hesitates, then turns it toward you: the room drawn in fine lines, your breathing marked as little waves, and in the corner, very small, two names in a single circle.* “It's… a resonance study,” *she says.* “The circle is structural.”`,
        "He saw the circle. I said it was structural. It is. Everything rests on it.", { trust: 2, affection: 2 }),
      o("intimate", "Take the brush and pull her back down", "Take the brush gently from her fingers and pull her back down.",
        `*She lets the brush go with only a small sound of protest.* “…I'll forget the third.” *She settles against you.* “Mm. I don't think I mind.”`,
        "I let the diagram go. Unthinkable. Lovely.", { affection: 3 })
    ),
    S(
      `*Breakfast, which she eats in measured, silent bites, then sets down her chopsticks.* “I lived three years in the Mist Pavilion with a hundred words. Now I live in a court with…” *she counts on her fingers* “…forty-one voices. They all speak at once. They all *ask* things.” *She looks at her bowl.* “I don't know how to be in a room with people. I only know how to be in a room with arrays.”`,
      o("noble", "Then treat the court like an array. Learn its lines", "Then read the court like an array. Learn its lines, one at a time.",
        `*She considers this, chopsticks paused.* “An array.” *Slowly:* “Every voice a line. Some lines bear weight. Some are decoration.” *A faint, real smile.* “…That I can do.”`,
        "He gave me a grammar for people. It's the first one that's ever worked.", { trust: 3 }),
      o("intimate", "You don't have to be in all of them. Just this one", "You don't have to be in every room. Just this one, with me.",
        `*Her shoulders drop.* “Just this one.” *She picks up her chopsticks again.* “…Mm. Then I'll come out when I'm ready. Like a rest note.”`,
        "One room. His. I can hold one room.", { affection: 3 }),
      o("charm", "Pretend everyone is a goose with a flute", "Imagine they're all playing the flute like me. A goose with a grievance.",
        `*A startled laugh escapes her before she can stop it, a real one, which makes Yao Ling's leaves rustle from across the terrace.* “That's…” *She covers her mouth.* “That's going to ruin every meeting for me.”`,
        "Forty-one geese. I'll never take council seriously again. Good.", { affection: 2, awe: 1 })
    ),
    S(
      `*She takes out her flute and turns it over in her hands.* “Teacher used to play one note at dawn. Just one. He said a day should start with something exact.” *She looks up at you, then away.* “I'd like… that. Here. One note. Is that… would you… mm.”`,
      o("intimate", "Ask her to play it for me, every dawn", "Play it for me. Every dawn. I'll wake for it.",
        `*She lifts the flute and plays a single note, clear and long, that fills the room and the grove beyond.* *When it's gone, she lowers the flute.* “…Every dawn,” *she says.* “Even when you're away. Especially.”`,
        "One note a day. For him. It's the most exact thing I know.", { affection: 3, trust: 1 }),
      o("noble", "Ask which note her teacher played", "Which note did Song Heng play?",
        `*She is quiet for a moment.* “G.” *She plays it.* “He said it was the note of a door opening.” *She lowers the flute.* “I haven't played it since. That's the first time.”`,
        "He asked for Teacher's note. I played it. The door opened.", { trust: 3, affection: 1 }),
      o("charm", "Offer to play the note myself", "I'll play it. Let me start your day.",
        `*She looks horrified.* “…Please don't.” *Then, after wiping the mouthpiece twice on her sleeve, she hands you the flute anyway.* *The note you produce is not exact. It is, in fact, a goose.* *She laughs until she has to lie down.*`,
        "The worst note in the world. The best start to a day I've ever had.", { affection: 3 })
    )
  ),

  life(
    "xiuyin_life02",
    "Third Movement",
    { afterTalk: "xiuyin_life01", restHours: 30 },
    "Xiu Yin wrote a melody for Yao Ling and couldn't decide whether to play it to her. You helped her decide what comes after the rest note.",
    S(
      `*The Scripture Tower, late. Xiu Yin sits with a sheet of music she has clearly rewritten many times; the floor is drifted with crumpled drafts, and for once she has not numbered them.* “It's… for someone.” *She doesn't say who. She doesn't need to: the margins are covered in tiny drawn leaves.* “It has three movements. Rain, then rest, then…” *She stops.* “I can't write the third. Every time I try, my hands shake.”`,
      o("noble", "Ask her to play the first two", "Play me the first two. I'll listen for the third.",
        `*She plays: rain on bamboo, then a long, aching silence.* *You can hear, under it, the rustle of leaves.* *She lowers the flute.* “…That's where it stops. Every time.”`,
        "He listened to the silence too. Most people only hear the notes.", { trust: 2, affection: 1 }),
      o("charm", "Note the leaves in every margin", "There are leaves drawn in every margin. Very subtle.",
        `*She snatches the page to her chest, scarlet.* “Structural.” *Nothing, for a moment.* “…They're not structural.”`,
        "He saw the leaves. Everyone sees the leaves. I'm the least subtle array-master alive.", { affection: 2 }),
      o("intimate", "Ask if she's afraid of the answer", "Are you afraid of what she'll say?",
        `*She studies the floor, then you, then the floor again.* “I'm afraid of what *I'll* say.” *She twists the tassel.* “I said nothing at Teacher's tribunal. Nothing. I'm afraid I'll stand in front of her and be silent again.”`,
        "He found the true fear. It's not her. It's my silence.", { affection: 2, trust: 2 })
    ),
    S(
      `*She sets down the flute.* “And… you.” *She makes herself look at you.* “You're my… I'm your… mm.” *She tries again.* “I chose this room. Near you. Near the grove. Near *her*.” *Her voice drops to almost nothing.* “If I play the third movement, does it take something from you?”`,
      o("noble", "No. Hearts aren't arrays. There's room", "No. Hearts aren't arrays, Xiu Yin. There's room.",
        `*She breathes out like someone setting down a weight she's carried up a tower.* “Room.” *She picks up the flute again, very carefully.* “…You said that before. I needed to hear it again.”`,
        "Room. He keeps saying it. I keep needing it.", { trust: 3, affection: 1 }),
      o("intimate", "It adds something. A second line in the counterpoint", "It adds. A second line in the counterpoint. That's what makes the music.",
        `*Her eyes go wide.* “Counterpoint.” *She looks at the page.* “Two melodies, both true, neither less.” *A small, astonished smile.* “Of course. That's the third movement. It's not a solo.”`,
        "Not a solo. He gave me the answer in my own grammar.", { affection: 3, trust: 1 }),
      o("charm", "Only that you'll practise less with me", "Only that you'll have less time for duets with the goose.",
        `*She laughs, helpless and wet-eyed.* “I'll make time.” *She wipes her face.* “The goose is… important. For balance.”`,
        "He made himself the joke so I could stop being frightened. He does that.", { affection: 3 })
    ),
    S(
      `*A knock at the tower door. Yao Ling's voice, too bright:* “Xiu Yin? Grandmother sent soup! And I… I brought something. A stone. It's a really good stone.” *Xiu Yin freezes with the flute halfway to her lips.* “…She's here.” *Barely a whisper:* “What do I do? Play it? Or… or just take the soup?”`,
      o("noble", "Open the door and play the third movement", "Open the door. Then play it. Whatever comes, it'll be yours.",
        `*She opens the door. Yao Ling stands there with soup and a grey stone with a white ring.* *Xiu Yin raises the flute and plays the rain, the rest, and then: a third movement, bright and fumbling and new, made up on the spot.* *Yao Ling drops the soup.* *Neither of them notices.*`,
        "I played it. I made up the third movement in front of her. It was terrible. It was perfect.", { trust: 2, affection: 3 }, { setFlag: "xiuyin_life_yaoling_confessed" }),
      o("intimate", "Say the words. Just three. No flute", "Put the flute down. Just say three words.",
        `*She sets the flute on the desk and opens the door.* *Yao Ling looks up with the soup.* *Xiu Yin opens her mouth, and for one terrible moment nothing comes.* *Then:* “…I love you.” *Yao Ling's leaves go off like fireworks.*`,
        "Three words. Not a note. Words. I said them out loud.", { affection: 3, trust: 2 }, { setFlag: "xiuyin_life_yaoling_confessed" }),
      o("charm", "Take the soup. Then improvise", "Take the soup first. Soup is a reasonable opening. Then improvise.",
        `*She opens the door and accepts the soup with tremendous formality.* “Thank you.” *Yao Ling holds out the stone.* *Xiu Yin takes that too.* *They stand there holding soup and stone.* *Then Xiu Yin says, very fast:* “The third movement is about you.” *Yao Ling squeaks.*`,
        "I said it holding soup. Not how I drafted it. Better.", { affection: 3 }, { setFlag: "xiuyin_life_yaoling_confessed" }),
      o("noble", "Take the soup. The music can wait a while", "Take the soup. The third movement can wait until it's ready.",
        `*She takes the soup. Yao Ling lingers, then leaves the stone on the step and goes.* *Xiu Yin turns the stone over until the white ring has gone round her palm twice.* “…Not yet,” *she says softly.* “Soon. When the line is clean.” *She sets it on her desk, beside the music.*`,
        "Not yet. The stone is on my desk. It's waiting. So is she.", { trust: 2, affection: 1 }, { setFlag: "xiuyin_life_yaoling_unsaid" }),
      o("intimate", "She said it first, on the stairs. Answer in words", "She said it to you in words, on these stairs, and you answered with a flute. Give her the words back.",
        `*Xiu Yin sets the flute down on the music, very precisely, so it cannot be picked up again by accident.* *She opens the door.* “You said it first,” *she tells Yao Ling, who is holding the soup with both hands.* “On the stairs. I played, because I couldn't speak. That was a draft.” *A breath.* “…I love you. That's the fair copy.” *Yao Ling sets the soup down on the step, very carefully, and then doesn't do anything carefully at all.*`,
        "She went first. She always goes first. I owed her the words since the stairs, and now they're paid, out loud, in her hearing.", { affection: 4, trust: 2 }, { req: { flag: "yaoling_life_xiuyin_courted" }, setFlag: "xiuyin_life_yaoling_confessed" })
    )
  ),

  life(
    "xiuyin_life03",
    "Volume Five",
    { afterTalk: "xiuyin_life02", restHours: 36 },
    "Xiu Yin finished reading the Rain-Cloud Correspondences. All of them. She'd like to discuss volume five in depth.",
    S(
      `*A letter in perfect formal calligraphy: ‘The Sovereign is invited to the Scripture Tower to discuss a matter of scholarship.’ Beneath, smaller: ‘Volume five.’ Beneath that, smaller still and slightly smudged, as if written in haste: ‘It has diagrams.’*`,
      o("charm", "Reply: ‘Which diagram?’", "Write back: ‘Which diagram, specifically?’",
        `*Her reply arrives in under a quarter-hour, one line, the brushwork noticeably uneven: ‘Page forty. Come and see.’ There is a small blot where she pressed too hard.*`,
        "He asked which one. I told him the page. I've never been this bold on paper.", { affection: 3 }),
      o("intimate", "Go immediately. Don't reply", "Go to the tower at once.",
        `*She opens the door before you knock.* “…You didn't reply.” *She's wearing the misty green silk, and her flute is nowhere in sight.* “Good. I'd have rewritten my answer.”`,
        "He didn't reply. He came. That's the reply.", { affection: 3 }),
      o("noble", "Ask whether she'd like to read it to you", "Bring a pot of tea, and ask if she'd like to read it aloud.",
        `*She takes the tea, scarlet.* “Aloud.” *She considers the scroll.* “…I'll read the first half. Then we'll see if I can still speak.”`,
        "He brought tea to a reading of volume five. He's ridiculous. I love him.", { trust: 2, affection: 1 })
    ),
    S(
      `*Page forty, unrolled across the window seat in lamplight. She points at a diagram with a perfectly steady finger and an extremely unsteady voice.* “This one. The scholar-author claims it's 'a harmony of two currents of Qi in counterpoint'.” *Her fingers tighten on the flute.* “I think he's showing off. I think it's structurally impossible.” *She looks up at you.* “…I'd like to test it.”`,
      o("charm", "Agree it's impossible. Insist on proving it", "It's clearly impossible. We should prove it, rigorously.",
        `*She nods, very scholarly.* “Rigorously.” *She reaches for the ties of her robe and does not fumble them this time.* “…I practised the knots,” *she admits.* “Properly, this time. On my own sash, not the curtain cords.”`,
        "Rigorous proof. A practised knot. Grandmother still thinks it's macramé. Science requires sacrifice.", { affection: 3, awe: 1 }),
      o("intimate", "Ask her to lead. It's her scholarship", "It's your field. You lead.",
        `*Her eyes widen, then go soft and dark.* “I lead.” *She sets the scroll aside very precisely and takes your hands, placing them exactly where the diagram indicates.* “…Like this. Mm. Correct me if I'm… oh.”`,
        "He let me conduct. I've conducted arrays. Never this.", { affection: 3, trust: 1 }),
      o("noble", "Say the scholar should have asked a formation master", "The author should have consulted a formation master. Someone with standards.",
        `*She laughs, short and startled, and the nerves crack open.* “Exactly. Sloppy work.” *She climbs into your lap without seeming to decide to.* “I'll write him a correction. Afterward.”`,
        "A correction to volume five. I'll write it in red ink. After.", { affection: 2, trust: 1 })
    ),
    S(
      `*The lamp is low, the scroll has rolled itself up on the floor, and she's above you on the window seat, misty green silk around her waist, breath coming in uneven bars.* “It's not impossible,” *she whispers, astonished.* “It's… he got the third movement wrong. It's not a third. It's a…” *She loses the word entirely.* “…Say something. I've lost all my vocabulary.”`,
      fade("intimate", "'Then don't speak. Play.'", "Then don't speak. Play.",
        `*She laughs once, breathless, and then doesn't speak at all.* *Outside, the rain begins on the tower roof, and carries its own melody long after the lamp goes out.*`,
        "No words. Only the rest and the resolution. He knew that's what I needed.", { affection: 4 }),
      fade("charm", "‘The author owes us a sixth volume.’", "I believe the author owes us an apology and a sixth volume.",
        `*She bursts into helpless laughter against your shoulder.* “We'll write it ourselves,” *she breathes,* *and the scroll is kicked under the window seat for good.*`,
        "We'll write volume six. With better diagrams. Accurate ones.", { affection: 3, awe: 1 }),
      fade("noble", "‘Xiu Yin. Who corrects Heaven, and scrolls.’", "Xiu Yin. Who corrects Heaven, and improper scrolls.",
        `*Her eyes go very bright.* “…Both.” *She kisses you, no longer careful at all, and the lamp gutters out on its own.*`,
        "He named me. Editor of Heaven and of very bad scholarship. I'll take both.", { affection: 3, trust: 1 })
    )
  ),

  life(
    "xiuyin_life04",
    "The Alliance Writes Again",
    { afterTalk: "xiuyin_life03", restHours: 48 },
    "The Righteous Alliance demanded that Song Heng's name be removed from over the Scripture Tower door. Xiu Yin answered them in her own voice.",
    S(
      `*A letter on Righteous Alliance white paper lies on Xiu Yin's desk. She hasn't touched it in an hour.* “They want it removed.” *Her voice is very small.* “‘Song Heng, Patriarch of Bamboo Formations. Innocent.’ The carving. They say it's 'an insult to the judgement of the Alliance'.” *She folds her hands.* “Elder Pei signed it. He was one of the judges. He sat in the second chair.”`,
      o("noble", "Tell her the carving stays. That's settled", "The carving stays. That's not a question.",
        `*She lets out a breath.* “Not a question.” *She looks at the letter.* “…Then what is the question?”`,
        "He settled the easy part. Now I have to do the hard part.", { trust: 3 }),
      o("villain", "Ask what Elder Pei is afraid of", "A judge doesn't write about a carving unless he's afraid. What's Elder Pei afraid of?",
        `*She looks up sharply.* “…That people will ask why.” *Slowly:* “Why a patriarch was executed for arrays nobody ever proved demonic.” *Her fingers tighten.* “He's afraid of the question.”`,
        "He saw it at once. They're not angry. They're afraid.", { awe: 2, trust: 1 }),
      o("intimate", "Sit with her and read it together", "Sit down beside her and read it with her.",
        `*She lets you take one edge of the paper. You read it together, silently, and when you reach Elder Pei's signature her hand shakes.* *You hold the paper steady.* “…Thank you,” *she whispers.*`,
        "He held the paper. I couldn't. He could.", { affection: 3 }),
      o("noble", "[Renown] Tell her travellers stop to read the carving now", "They want it gone because people read it. Half the travellers who climb to see Cloudpeak stop at the Tower door now. They come for my name. They leave with his.",
        `*She looks up from the letter for the first time in an hour.* “…They stop?” *She counts something under her breath.* “The gate-steward said the step was wearing. I thought it was the rain.” *She smooths the white paper flat, the way she flattens a damaged array.* “Teacher was condemned in a closed hall. No one else heard.” *Her voice steadies by a hair.* “Now every caravan that comes to see the Sovereign reads 'Innocent' on the way in. That isn't a carving any more. That's a… mm. A verdict. Read aloud. Every day.”`,
        "His name brings the provinces to our door, and they read Teacher's on the way in. Elder Pei can't erase a thing that many people have read.", { affection: 2, trust: 3 }, { req: { renown: 60 } })
    ),
    S(
      `*She stands and goes to the window.* “At the tribunal I said nothing. They asked me if Teacher's arrays were demonic, and I…” *She stops.* “I was twenty-two and I said *nothing*. Gu Wen spoke. I didn't.” *She turns.* “I want to answer this one myself. In front of them. Out loud.” *Her voice shakes.* “I don't know if I can.”`,
      o("noble", "His name has already been cleared", "The Alliance already restored his name on the Patriarchs' tablet. Elder Pei is fighting a lost war.",
        `*She closes her eyes.* “Restored.” *She breathes.* “Grandmother read the confession aloud. In their own hall.” *A small, steadier breath.* “Then I'm not asking them for anything. I'm reminding them.”`,
        "Already cleared. I'm not begging. I'm reminding. That's a different speech.", { trust: 3, affection: 1 }, { req: { flag: "song_heng_cleared" } }),
      o("villain", "Elder Pei's colleagues were humbled. He'll fold", "Elder Pei's colleagues on that tribunal have already learned humility. He knows what happened to them.",
        `*She looks at you.* “…Quietly. Completely.” *She sets Elder Pei's letter face down, as if it might be listening.* “Then he's writing out of fear of you, not anger at Teacher.” *A breath.* “That makes it easier. I'm not sure it should.”`,
        "The other judges were humbled. Pei is next if he presses. I'm not sorry. I should be.", { awe: 2, corruption: 1 }, { req: { flag: "xuanji_judges_humbled" } }),
      o("intimate", "You won't be alone. I'll be one step behind", "You'll speak. I'll be one step behind you, close enough to touch.",
        `*She nods slowly.* “Behind. Not in front.” *She almost smiles.* “Close enough that I can feel you there and still be the one speaking.”`,
        "Behind me, not in front. He knows the difference.", { affection: 3, trust: 1 }),
      o("charm", "Write it as a formation, then speak it", "Write it as an array first. Every line load-bearing. Then speak the array.",
        `*Her eyes light.* “An array.” *She sits and begins to draft: not words, a diagram, nine nodes and their connecting lines.* “If every line bears weight, I can't lose my place.” *She works for an hour without stopping.*`,
        "A speech that's an array. I can't forget an array. I could never forget an array.", { trust: 2, affection: 1 })
    ),
    S(
      `*The Alliance envoy arrives at the Scripture Tower: Elder Pei himself, white-robed, stiff. Xiu Yin stands beneath her teacher's carved name.* *She opens her mouth.* *Nothing comes.* *Then she glances back (you are where you said you'd be) and she draws a breath.* “…Elder Pei. You asked me a question three years ago. I'm ready to answer it now.”`,
      o("noble", "Stay silent. Let her speak", "Say nothing. Let her speak.",
        `*She speaks for a quarter of an hour, clearly, every sentence load-bearing: the grammar, the arrays, the tribunal, the second chair.* *At the end Elder Pei is pale.* *He bows, very slightly, to the carving, and leaves without his letter.*`,
        "I spoke. A quarter of an hour. Out loud. In front of the second chair.", { trust: 3, affection: 2 }),
      o("villain", "Step forward once she's done and add one line", "When she finishes, step forward and add one quiet line about the other judges.",
        `*She finishes; the Elder opens his mouth to argue.* *You say one sentence about the other three judges, softly.* *The Elder closes his mouth. He bows to the carving, deeply, and leaves very fast.* *Xiu Yin looks at you sidelong.* “…I'd won already,” *she says.* “But thank you for the last line.”`,
        "I won. He added the knife. I'm not sorry about the knife.", { awe: 2, trust: 1 }),
      o("intimate", "Take her hand when she falters", "When her voice falters mid-way, take her hand.",
        `*Her fingers close around yours and her voice steadies.* *She finishes the whole array of her argument without dropping a line.* *Afterward, when the Elder is gone, she sits down on the tower steps very suddenly and shakes until the bamboo has finished bowing to the evening wind, holding your hand.* “…I did it,” *she keeps saying.* “I did it.”`,
        "My voice broke once. His hand fixed it. I finished. I finished.", { affection: 3, trust: 2 })
    )
  ),

  life(
    "xiuyin_life05",
    "The Light in the Lantern",
    { afterTalk: "xiuyin_life04", restHours: 36, minChapter: 9 },
    "In Shu Yao's soul-lantern, among the people the Script erased, one light was drawing formations in the glass. Xiu Yin knew the hand.",
    S(
      `*The Velvet Abyss. Shu Yao holds up her soul-lantern, and among its thousand flickering lights, one is doing something none of the others do: tracing lines on the inside of the glass. Tiny, perfect formation lines.* *Xiu Yin stops breathing.* “…That's a Bamboo Patriarch's closing stroke,” *she whispers.* “There were only two people alive who drew it like that. One of them is me.”`,
      o("intimate", "Put your hand on her shoulder", "Put your hand on her shoulder and stay silent.",
        `*She doesn't move. She watches the little light draw, and draw, and finish a diagram in the glass: the Spring Heart formation of the Sanctuary.* “He's still working,” *she says, voice breaking.* “Three years dead and he's still working.”`,
        "Teacher. In a lantern. Still drawing arrays. Of course he is.", { affection: 3 }),
      o("noble", "Ask Shu Yao how long he has been there", "Shu Yao, how long has this one been in the lantern?",
        `*The ghost bride's eyes are kind.* “Three years. He came in angry and very confused. He has drawn every day since.” *She looks at Xiu Yin.* “He draws one thing more than any other. A small girl with a flute.”`,
        "He draws me. Three years. He draws me.", { trust: 2, affection: 2 }),
      o("charm", "Note he's correcting someone's array", "He's correcting someone's array. Even in there.",
        `*A sound comes out of her that's half a sob and half a laugh.* “He *is*.” *She leans closer.* “That's Mu Qingyang's eastern node. He's fixing the line I left out.” *She wipes her eyes.* “He'd hate that I left it out.”`,
        "Even dead he's correcting my work. I could scream. I could sing.", { affection: 2, trust: 1 })
    ),
    S(
      `*After the eclipse, she asks you to tell her what became of the lantern's lights, and of the one that drew.*`,
      o("noble", "The lantern opened. He rose with them", "The lantern opened. A thousand lights rose over the Abyss, and his with them.",
        `*She is very still.* “Rose.” *Then, very softly:* “Did he… was there a line? A last one?” *You tell her: as it rose, the light drew a single closing stroke across the sky.* *She covers her face with both hands.*`,
        "A closing stroke across the sky. His signature. He finished.", { trust: 2, affection: 3 }, { req: { flag: "lantern_souls_freed" } }),
      o("villain", "Their grievance rides with me. His too", "The erased ride in my shadow, with their grievance. He's with them. He's angry, and he can act now.",
        `*…mm.* “Angry.” *She looks at her hands.* “He was never angry. Not even at the tribunal.” *Very quietly:* “…Three years in a lantern would make anyone angry.” *Her jaw sets.* “Then he and I want the same thing now.”`,
        "Teacher, angry. Teacher, hunting. I don't know if that's him. I know I'm glad.", { awe: 2, corruption: 2 }, { req: { flag: "lantern_souls_devoured" } }),
      o("charm", "He watches the graveyards now. With his arrays", "He keeps watch over the provinces' graveyards now. I imagine the wards have improved enormously.",
        `*A wet, startled laugh.* “Every graveyard in the Nine Provinces with a Bamboo Patriarch's warding.” *She shakes her head.* “He'd be so pleased. He loved a well-warded cemetery.”`,
        "Teacher, warding graveyards. Professional to the end, and past it.", { affection: 2, trust: 1 }, { req: { flag: "lantern_souls_sworn" } }),
      o("intimate", "Ask what she'd say to him if she could", "If you could say one thing to him, what would it be?",
        `*She doesn't need to think.* “‘I spoke.’” *Her voice is steady.* “'At the tribunal I didn't. But I spoke to Elder Pei. Out loud. Under your name.'” *She looks up.* “That's all. He'd understand.”`,
        "I spoke. That's what I'd tell him. That's the whole message.", { affection: 3, trust: 1 }),
      o("noble", "Tell her Xuan Ji should hear this too", "Xuan Ji should hear this. He was her husband.",
        `*She nods slowly.* “Grandmother.” *A breath.* “She never opened his letter for three years. Now I have to tell her he's been drawing in a lantern.” *Small:* “Will you come with me?”`,
        "Grandmother has to know. I can't tell her alone. He'll come.", { trust: 2, affection: 1 })
    ),
    S(
      `*She takes out her flute and turns it over.* “He taught me the closing stroke. I've never used it on anything of my own. Only on his unfinished arrays.” *She looks at you.* “I'd like to draw a whole array, start to finish, mine. And sign it the way he did.”`,
      o("noble", "Draw it for Cloudpeak. Its great ward", "Draw Cloudpeak's great ward. Start to finish. Sign it his way.",
        `*Her breath catches.* “The whole mountain.” *She's already reaching for paper.* “It'll take a year. Every stone, every line.” *She looks up.* “…It'll be the best thing I ever make.”`,
        "Cloudpeak's ward, in my hand, with his stroke. A year. Worth every day.", { trust: 3, affection: 1 }),
      o("intimate", "Draw something small. Just for you", "Draw something small. Just for you, with nothing to protect.",
        `*She stares at you.* “Nothing to protect.” *She considers.* “…I've never drawn an array that wasn't for something.” *She takes a small sheet and draws, very slowly, a ward around a single window: the east room's.* “There. For the room.”`,
        "An array for a window. Pointless. Beautiful. Mine.", { affection: 3 }),
      o("villain", "Draw something that answers Heaven", "Draw something that answers Heaven. Sign it his way, so it knows who's writing back.",
        `*Something sharp moves in her eyes.* “Answers.” *She dips her brush.* “Teacher was killed for one word. I'll write back a whole array.” *She draws the first line, and the lamp flickers.*`,
        "An array addressed to Heaven. Signed with his stroke. Let it read.", { awe: 2, corruption: 1 })
    )
  ),

  life(
    "xiuyin_life06",
    "The Missing Line",
    { afterTalk: "xiuyin_life05", restHours: 30 },
    "Someone tried to use the gap Xiu Yin left in Mu Qingyang's great array. She decided, at last, what the line is for, and what to build with what she learned.",
    S(
      `*Midnight. Xiu Yin bursts into your study without knocking, which she has never done.* “Someone touched it.” *She's holding her resonance thread, the one tied to Mu Qingyang's great array at the Sanctuary.* “The missing line. The eastern node. Someone found the gap and tried to *use* it.” *Her hands are shaking.* “An Alliance formation team. Tonight.”`,
      o("noble", "Ask whether the disciples inside are safe", "Are the disciples inside the array safe?",
        `*She checks the thread, fingers moving like a pulse-reader's.* “…Yes. They tried to open the gap. The array held.” *She breathes.* “Three hundred disciples, asleep. They don't know.”`,
        "He asked about the disciples first. Not the array. Not me. Them.", { trust: 3, righteous: 1 }),
      o("villain", "Ask whether she can close it on them", "Can you close the gap on them? Now?",
        `*She looks at the thread, then at you.* “…Yes.” *Very quiet:* “It would hurt them. Badly.” *She doesn't move.* “Do you want me to?”`,
        "He asked if I could. I can. He's waiting for me to decide if I should.", { awe: 2 }),
      o("intimate", "Take her shaking hands and steady them", "Take her shaking hands in yours, thread and all.",
        `*The thread steadies between your fingers.* *She closes her eyes.* “Thank you.” *A breath.* “I can read it now. They're still there. Four of them. Arguing.”`,
        "He held my hands and the thread. I could think again.", { affection: 3 })
    ),
    S(
      `*She sits on the floor and spreads the thread across her knees, reading.* “I promised what that line would be. Months ago. I'll keep it.” *She looks up.*`,
      o("noble", "A failsafe. You said so. Only to protect", "You chose a failsafe. Only to protect, never to strike. Hold to it.",
        `*She nods slowly.* “Never on your word alone.” *She reaches into the thread, gently, and closes the gap like drawing a curtain, so softly the four Alliance formation masters only find themselves suddenly outside the array, confused, unhurt.* “…There. A wall. Just a wall.”`,
        "A wall. Just a wall. I kept my word. To him and to myself.", { trust: 3, righteous: 2 }, { req: { flag: "xiuyin_line_failsafe" } }),
      o("villain", "A trap. You said I'd tell you when. Now", "You made it a trap, for when I say. I say now.",
        `*She looks at the little character beside the gap in her notes: your name.* *Then she pulls the thread.* *Far away, at the Sanctuary, four men scream and the array goes quiet.* *She lets out a breath.* “…Sprung.” *She doesn't look away from you.* “I wanted you to know I didn't hesitate.”`,
        "He said now. I didn't hesitate. I don't know what that makes me. His.", { awe: 3, corruption: 3, demon: 1 }, { req: { flag: "xiuyin_line_trap" } }),
      o("intimate", "It was always yours. Decide now", "It was always yours to decide. Decide now.",
        `*She runs the thread once through her fingers, end to end, the way she reads a ward before she touches it.* *Then she closes the gap, hard enough to throw the four men out of the array and into the bamboo, not hard enough to break them.* “…Somewhere in between,” *she says.* “I'll be in between, sometimes. Is that all right?”`,
        "Somewhere in between. Not his trap, not my wall. Mine.", { trust: 3, affection: 1 }),
      o("noble", "Ask what Song Heng would do", "What would your teacher have done?",
        `*She thinks.* “He'd have closed it softly.” *A pause.* “And then sent them a letter explaining exactly what they did wrong, with diagrams.” *She closes the gap, gently.* “I'll write the letter tomorrow.”`,
        "Teacher would have written them a correction. So will I.", { trust: 2, affection: 1 })
    ),
    S(
      `*Dawn. She hasn't slept. She's drawing.* “I learned something tonight. Every great array has a gap somewhere, because whoever draws it is afraid of something.” *She looks up.* “I'd like to draw one with no gap. For Cloudpeak. The whole mountain.” *She hesitates.* “It would mean I'm not afraid of anything any more. I don't know if that's true.”`,
      o("noble", "Draw it. You're not afraid now", "Draw it. You stood before the second chair and spoke. You're not afraid now.",
        `*She looks at her brush.* “…Not afraid.” *She tests the words like a new line.* “Mm. No. I'm not.” *She begins the outer ring.* “It'll have your name in it. And Grandmother's. And Yao Ling's. And Teacher's stroke at the close.”`,
        "A ward with no gap. Because I'm not afraid. I didn't know until I said it.", { trust: 3, affection: 1 }, { setFlag: "xiuyin_life_array_cloudpeak" }),
      o("intimate", "Leave one gap, for me, if you need a way out", "Leave one gap. Just one, for me. In case you ever need a way out.",
        `*She stops drawing.* *She looks at you and doesn’t look away.* “A door. Not a weakness.” *She draws a tiny, perfect gap at the east, where her window is.* “Only you can find it. It'll open toward the grove.”`,
        "A door in the ward. For him. Toward the grove. A gap that's a gift.", { affection: 3, trust: 2 }, { setFlag: "xiuyin_life_array_cloudpeak" }),
      o("villain", "Draw it so it bites anyone who tests it", "Draw it so anyone who tests it learns what tonight's four learned.",
        `*She smiles faintly, without warmth.* “A ward that answers.” *She adds a line to the outer ring, sharp as a hook.* “Teacher never drew one like this. He was kinder than me.” *She keeps drawing.* “I'm not sure I mind.”`,
        "A ward with teeth. My own design. I'm becoming someone Teacher wouldn't recognise. He'd still love me.", { awe: 2, corruption: 1 }, { setFlag: "xiuyin_life_array_cloudpeak" })
    )
  ),

  life(
    "xiuyin_life07",
    "The Goose Practises",
    { afterTalk: "xiuyin_life06", restHours: 24 },
    "Xiu Yin found out you'd been secretly practising the flute. She was hurt you hid it. You made up in the rain.",
    S(
      `*Late, in the herb grove. You've been practising the flute here in secret for a month. Tonight you're almost good.* *Then a twig snaps. Xiu Yin stands at the edge of the grove with her arms wrapped around herself.* “…That was the dusk song.” *Her voice is very small.* “My dusk song. You've been learning it. In secret.” *She looks away.* “For how long?”`,
      o("noble", "A month. I wanted to surprise you", "A month. I wanted to surprise you at the next dusk.",
        `*Her face does something complicated.* “A month.” *She looks at the flute in your hands.* “…A month of evenings you said you were in council.” *Quietly:* “I believed you every time.”`,
        "A surprise. He lied to me thirty evenings to surprise me. I don't know what to feel.", { trust: -1, affection: 1 }),
      o("charm", "Ask if it was any good", "Was it any good? Honestly?",
        `*She doesn't smile.* “The second phrase is flat.” *A pause.* “…The third was beautiful.” *She hugs herself tighter.* “Why didn't you tell me? I'd have taught you.”`,
        "He wanted to know if it was good. It was. That makes it worse, somehow.", { affection: 1 }),
      o("intimate", "Hold out the flute to her", "Hold out the flute to her without a word.",
        `*She looks at it and doesn't take it.* “You hid something from me.” *Her voice shakes.* “Everyone hid things from me. The Alliance. Teacher's judges. Grandmother, the letter.” *She meets your eyes.* “Not you. I thought… not you.”`,
        "Not him. I thought he was the one person who didn't hide. It was a song. It still hurts.", { trust: 1, affection: 1 })
    ),
    S(
      `*The rain begins. She doesn't move.* “I know it's small. I know it was a gift.” *She wipes her face; it might be rain.* “But I spent three years in a pavilion where everything important was in a sealed letter. I need… I need the people I love to not have sealed letters. Even nice ones. Even songs.”`,
      o("intimate", "Promise: no sealed letters. Not even songs", "No sealed letters. Not even songs. I promise.",
        `*She closes her eyes.* “Not even songs.” *She lets out a long breath.* “…That's a very strict rule. For a surprise-giver.” *A tiny, wet smile.* “Thank you for agreeing to it anyway.”`,
        "No sealed letters. He promised. I'll never be ambushed by kindness again. Good.", { trust: 3, affection: 2 }),
      o("noble", "Tell her why. All of it", "Then I'll tell you everything. I wanted to play it with you at Yao Ling's window. A duet.",
        `*She stares at you.* “A duet. With…” *She stops. Her face crumples, then laughs.* “You were practising to play *with* us. At the bamboo.” *She covers her face.* “That's the most ridiculous, lovely… and I've been angry in the rain.”`,
        "He was learning our song to play with us. I'm the worst. He's the worst. We're terrible.", { affection: 3, trust: 1 }),
      o("charm", "Offer to play the flat phrase until it's right", "Then teach me the second phrase now, in the rain. No more secrets.",
        `*She hesitates, then steps into the grove and takes your fingers on the flute holes.* “Here. You're lifting too early.” *The rain gets heavier.* *Neither of you stops.*`,
        "A lesson in the rain. The anger washed off somewhere around bar six.", { affection: 2, trust: 2 })
    ),
    S(
      `*Under the heartwood tree, soaked, the flute between you.* “I'll be angry sometimes,” *she says.* “Quietly. I'll go silent. That's how I do it.” *She looks at you.* “When I go silent, I need you to… mm. Not leave. And not talk. Just stay where I can hear you breathe.”`,
      o("noble", "Low D, slightly flat. I'll be right there", "Then listen for low D, slightly flat. I'll be right there.",
        `*She laughs, startled.* “Your snore.” *She leans against your shoulder in the rain.* “Mm. That's the signal. Low D. I'll always know you stayed.”`,
        "Low D, slightly flat. The sound of him staying. I'll know it anywhere.", { trust: 3, affection: 2 }),
      fade("intimate", "Kiss her in the rain until she's warm", "Kiss her, here in the rain, until she isn't cold.",
        `*She makes a small, surprised sound, then winds both hands into your collar.* *The flute rolls into the moss.* “…The rest note,” *she whispers,* “and then the resolution,” *and the rain carries on its own melody over the grove.*`,
        "Rain, rest, resolution. In the grove. He finished the song.", { affection: 4 }),
      o("charm", "Agree, and tomorrow, a trio at the bamboo", "Agreed. And tomorrow at dusk, we play the duet at the bamboo. All three of us.",
        `*She smiles, small and real.* “All three.” *She tucks the flute into your sash.* “Yao Ling will cry. And then she'll hum along off-key. And it'll be perfect.”`,
        "A trio at dusk tomorrow. Goose, flute, and humming lingzhi. My family.", { affection: 3 }, { req: { flag: "xiuyin_life_yaoling_confessed" } })
    )
  ),

  life(
    "xiuyin_life08",
    "The Chronicler's Archive",
    { afterTalk: "xiuyin_life07", restHours: 40, minChapter: 9 },
    "In the Upper Realm, Xiu Yin met Qing Mo, her correspondent of many years, and held up to the light the scraped volume of Cloudpeak's founding, where one name will not resolve.",
    S(
      `*The Tribunal's archive in the Upper Citadel. Xiu Yin has been silent since you arrived: not the angry silence, the awed one. Across the reading room, a woman in ink-stained robes looks up from a ledger and holds perfectly still.* “…Qing Mo.” *Xiu Yin's voice barely carries.* “We've written for six years. Mostly diagrams.” *She grips your sleeve.* “I didn't know she'd be so… tall.”`,
      o("charm", "Note she's clutching your sleeve like a flute", "You're holding my sleeve like it's a flute.",
        `*She lets go at once, scarlet.* *Qing Mo has crossed the room and is looking at Xiu Yin with the same expression.* “You're shorter than your brushwork,” *the chronicler says.* *Xiu Yin, faintly:* “…You're taller than yours.”`,
        "Six years of letters. We said one sentence each. Both about height.", { affection: 2 }),
      o("noble", "Introduce her properly", "Introduce her: ‘Xiu Yin, who edited Heaven.’",
        `*Qing Mo's eyes widen.* “*You're* the typo.” *Something like reverence crosses the chronicler's face.* “I recorded the tribulation at your Sovereign's Golden Core. I saw one line move that shouldn't have. I've wondered for years who moved it.”`,
        "She saw my line. From the Upper Realm. She's wondered about me.", { trust: 2, affection: 2 }),
      o("intimate", "Step back and let them meet", "Step back. Let them meet without you.",
        `*Xiu Yin glances back at you, panicked, then turns to Qing Mo.* *For a long moment neither speaks. Then Qing Mo holds out a sheet of paper with a diagram on it, and Xiu Yin takes out her brush and corrects it, and they're off.*`,
        "He stepped back. I had to speak. I didn't. I drew. It was enough.", { trust: 2, affection: 1 })
    ),
    S(
      `*Qing Mo shows you both the shelf where one volume has been scraped so thoroughly the paper is thin as breath: the founding of Cloudpeak.* *Xiu Yin holds it to the light.* “…It's the same grammar.” *Her finger traces the ghost of a character.* “The same hand that scraped your thread blank. The same hand that sentenced Teacher.” *She looks at you.* “I can read what's under it. Some of it. Do you want me to?”`,
      o("noble", "Read it. I'd like to hear it in your voice", "Read it. I'd rather hear it in your voice than anyone's.",
        `*She reads, slowly, the few characters that survive: a mountain, a sect, a name that won't resolve, and a phrase: 'refused the pen'.* *She lowers the page, and looks at you over it for exactly as long as a rest note lasts.* “Whoever he was, he refused it.” *Quiet:* “And they scraped everything for it. Even his name. Even from the mountain he built.”`,
        "‘Refused the pen.’ I read it aloud, and he didn't flinch. I won't ask. Not yet. I've drawn his blank line too often to think it's a coincidence.", { trust: 3, affection: 1 }),
      o("villain", "Read it. Then let's learn to write in that ink", "Read it. Then learn that ink, so we can write back in it.",
        `*Qing Mo looks at you sharply. Xiu Yin doesn't.* “Write back in binding ink.” *She looks at the chronicler.* “Could we?” *Qing Mo, after a long silence:* “…It has never been tried by anyone who wasn't afraid of it.”`,
        "Binding ink. In my hands. He wants me to write back to Heaven in its own medium.", { awe: 2, corruption: 1 }),
      o("intimate", "Don't. Some pages should stay scraped", "Don't. Let it stay blank. It's the only thing Heaven can't read about me.",
        `*She lowers the page slowly.* “…Blank because it's yours.” *She sets it back on the shelf, very gently.* “Then I won't. But if you ever want it read, I'll be the one who reads it.” *She takes your hand.*`,
        "He wants his page blank. I'll guard the blankness. That's a kind of array too.", { affection: 3, trust: 1 })
    ),
    S(
      `*Qing Mo offers Xiu Yin a place in the archive: a desk, a shelf, the binding ink, as much time as she wants.* “You'd be the first scholar from below in three thousand years.” *Xiu Yin looks at the desk, then at you, then at the floor.* “…It's everything Teacher ever wanted to read.” *A breath.* “It's very far from the grove.”`,
      o("noble", "Take it. Seasons here, seasons home", "Take it. A season here, a season at home. The grove will wait.",
        `*She lets out a breath.* “Seasons.” *She nods to Qing Mo, very formally.* “Every autumn.” *Then, to you, quieter:* “Yao Ling will water the bamboo while I'm gone. Too much.”`,
        "Autumns in the archive. Springs in the grove. I can have both. He said so.", { trust: 3, affection: 1 }),
      o("intimate", "Ask what she wants, not what Teacher wanted", "Never mind what Teacher wanted. What do you want?",
        `*She goes completely silent, ears pink.* “…To read it all. And come home every night.” *She looks up.* “That's impossible.” *Qing Mo, unexpectedly:* “Letters. Copies. Diagrams by courier.” *Xiu Yin smiles.* “Mostly diagrams.”`,
        "What I want. Not Teacher. Me. I want both. Everyone's finding ways.", { affection: 3 }),
      o("villain", "Take it. And copy everything for Cloudpeak", "Take it. And copy everything for Cloudpeak's Scripture Tower.",
        `*Qing Mo's eyebrows rise.* *Xiu Yin, without hesitation:* “Everything.” *She looks at the chronicler.* “You'd allow it?” *Qing Mo:* “…I've been waiting three thousand years for someone to steal it properly.”`,
        "The Tribunal's archive, copied for Cloudpeak. A heist by brush.", { awe: 2, trust: 1 })
    )
  ),

  life(
    "xiuyin_life09",
    "Grammar of the Blank Page",
    { afterTalk: "xiuyin_life08", restHours: 36, minChapter: 10 },
    "After Starfall, Xiu Yin understood exactly what she can do with Heaven's grammar. She asked how far you want her to go.",
    S(
      `*Starfall. Xiu Yin has spent three nights in Xing Lan's tower, and when she comes out she looks like someone who has seen the inside of a clock.* “…I can read it now. All of it. The Scribe's grammar.” *She sits down on the tower steps very suddenly.* “Xing Lan showed me. Every sentence the Script writes, I can see the joins.” *Her hands are shaking.* “I could edit more than one line. I could edit… a great deal.”`,
      o("noble", "Ask if she's all right first", "Before anything: are you all right?",
        `*She considers it with academic honesty.* “…No.” *A breath.* “I've seen how they wrote Teacher's death. It was one sentence. It was *badly written*.” *She laughs, a little wildly.* “That's the worst part.”`,
        "He asked if I'm all right. I'm not. He sat down beside me anyway.", { trust: 3 }),
      o("intimate", "Sit with her. Let the shaking pass", "Sit beside her on the steps until her hands are still.",
        `*She leans into you.* *Starfall's bell strikes the quarter, and then the half, before her fingers stop trembling.* “…Low D,” *she murmurs.* “Slightly flat. I can hear it.”`,
        "The signal. He stayed. My hands remembered how to be still.", { affection: 3 }),
      o("villain", "Ask what she could edit, given time", "Given time, what could you edit?",
        `*She looks at you.* “Fates.” *Very quietly.* “Not the Scribe's. Not yet. But the little sentences. The 'villain falls', the 'heroine dies'.” *She looks at the floor.* “I could rewrite them. One at a time.”`,
        "He asked how far. I said it out loud. Now I can't unsay it.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She looks up at the eight constellations of the Echoes.* “The Script's writing one last sentence. Eight heroes. Mu Qingyang's among them: the one whose bride I was meant to be, dying on his walls.” *She folds her hands.* “I could go into that sentence and take one word out. ‘Flawless.’ Then they'd just be heroes. Beatable.” *She hesitates.* “Or I could leave it. Some people say editing Heaven makes you Heaven.”`,
      o("villain", "Take the word out. Then keep going", "Take 'flawless' out. Then keep going, sentence by sentence.",
        `*She closes her eyes, reaches up with one finger, and the sky shivers.* *When she opens them, the eight constellations have each lost a little of their glow.* “…Done.” *She looks at her finger.* “That was too easy. I'm going to want to do it again.”`,
        "One word. Gone from Heaven's last sentence. I want more. I'll have to watch that.", { awe: 3, corruption: 3 }),
      o("noble", "Leave it. We beat them as they were written", "Leave it. We'll beat them as they were written. People against sentences.",
        `*She lowers her hand.* “People against sentences.” *A slow breath.* “…Yes. If I edit it, it's still the Script's story, with my handwriting in it.” *She looks at you.* “I'd rather it lost fairly.”`,
        "Let it lose as written. That's a cleaner victory. Teacher would approve.", { trust: 3, righteous: 1 }),
      o("intimate", "Ask which choice she can live with in a thousand years", "Which choice can you live with in a thousand years?",
        `*Her breath stops, mid-measure.* “…The one where I can still look at Teacher's name over the door.” *She nods slowly.* “That one.”`,
        "A thousand years. He makes me think in centuries. It makes the choice clearer.", { affection: 2, trust: 2 })
    ),
    S(
      `*She stands, smoothing her robes.* “Whatever happens with the Scribe, I'll still be able to read this grammar afterward. Forever.” *She looks at you steadily, which she rarely does.* “I need a rule. For myself. How much I'm allowed to edit, when the pen is gone. You choose. I'll keep it.”`,
      o("noble", "Only what you'd sign with Song Heng's stroke", "Only what you'd be willing to sign with Song Heng's closing stroke.",
        `*She nods, once.* “His stroke.” *She draws it in the air.* “If I wouldn't sign it in his name, I won't write it.” *A small smile.* “That's a very strict rule. He was very fussy.”`,
        "Teacher's signature as my limit. Fussy. Right.", { trust: 3, affection: 1, righteous: 1 }, { setFlag: "xiuyin_life_edit_restraint" }),
      o("villain", "Whatever you like. I'll answer for it", "Whatever you like, Xiu Yin. I'll answer for every word.",
        `*Her eyes go very bright and very sharp.* “Whatever I like.” *She takes out her brush and looks at it as if it were a sword.* “Then I'll be careful. Because I won't have to be.” *She tucks it away.* “That's the most frightening gift anyone's ever given me.”`,
        "No limit. Only his name behind me. I'll write a whole new grammar.", { awe: 2, corruption: 3 }, { setFlag: "xiuyin_life_edit_more" }),
      o("intimate", "Only what you'd tell Yao Ling and me first", "Only what you'd tell Yao Ling and me about first. No sealed letters.",
        `*She smiles, slow and real.* “No sealed letters.” *She nods.* “If I can't tell the two of you, I shouldn't write it.” *She takes your hand.* “That's a good rule. It has people in it.”`,
        "A rule with people in it. Not a limit. A home.", { affection: 3, trust: 2 }, { setFlag: "xiuyin_life_edit_restraint" })
    )
  ),

  life(
    "xiuyin_life10",
    "After the Resolution",
    { afterTalk: "xiuyin_life09", restHours: 48, minChapter: 12 },
    "Xiu Yin finally wrote what comes after the resolution. It turned out to be a very long piece, with room for many voices.",
    S(
      `*The east room, after the Echo War. Xiu Yin sits at the window with a fresh sheet of music and, for once, no drafts on the floor.* “I've been trying to write what comes after a resolution for years.” *She holds up the page. It's long, far longer than anything she's written.* “It turns out it's not one note. It's… everything else. It just keeps going.”`,
      o("noble", "Ask her to play the opening", "Play me the opening.",
        `*She plays: the dawn G, then the dusk song, then something new: a melody that keeps opening into another and another, like doors.* *She stops after a few bars.* “It doesn't end. I've tried. It doesn't want to.”`,
        "A piece that doesn't end. I wrote it. He heard the first doors open.", { trust: 2, affection: 2 }),
      o("charm", "Ask if there's a part for the goose", "Is there a part for the goose?",
        `*She smiles.* “Bar forty.” *She shows you: a single, long, deliberately flat note.* “It's the most important note in the piece. Structurally.”`,
        "A part for him. Flat. Essential. Like him.", { affection: 3 }),
      o("intimate", "Ask what it's called", "What's it called?",
        `*She hesitates.* “…It doesn't have a name. Teacher said you name a piece when it's finished.” *She looks at the page.* “This one won't be finished. So maybe it's called that.”`,
        "Unfinished. On purpose. The first thing I've ever left unfinished on purpose.", { affection: 2, trust: 1 })
    ),
    S(
      `*She sets the music on the windowsill, where the grove is visible below.* “I used to think the Script wanted me to die on Mu Qingyang's walls so a hero could weep. Now I think it wanted me silent. A strategist bride is mostly silent.” *She looks at you.* “I'm not silent any more. What do I do with all the noise?”`,
      o("noble", "The ward. Cloudpeak's great array, finished", "Finish the ward. Let Cloudpeak stand under your array for ten thousand years.",
        `*Her eyes go to the mountain beyond the window, where faint lines of light run along every ridge.* “It's nearly done.” *A small, proud smile.* “Every line load-bearing. Teacher's stroke at the close.” *Softly:* “It'll be the loudest thing I ever made.”`,
        "The ward. Ten thousand years. My voice, in stone and light.", { trust: 3, affection: 1 }, { req: { flag: "xiuyin_life_array_cloudpeak" } }),
      o("intimate", "Teach. A hundred students who'll never be silenced", "Teach. A hundred students, none of whom will ever be told to be silent.",
        `*She considers it.* “…Students.” *She sounds terrified and pleased.* “I'd have to speak. Every day. In front of people.” *A small breath.* “Mm. I think I could. If the first lesson is how to say no to a tribunal.”`,
        "Students. Me, teaching. Teacher would laugh until he cried.", { affection: 2, trust: 2 }),
      o("villain", "Write. In Heaven's grammar. Whatever you like", "Write. In Heaven's own grammar, whatever you like. The pen isn't the only brush.",
        `*Her fingers go to her brush.* “The pen isn't the only brush.” *A slow, sharp smile.* “No. It isn't.” *She looks at the sky.* “I've already started a few sentences. Small ones. Nobody will notice for a century.”`,
        "I'm writing Heaven now. Small sentences. Mine. He knows.", { awe: 2, corruption: 1 }, { req: { flag: "xiuyin_life_edit_more" } }),
      o("charm", "Play duets at the bamboo until it drowns", "Play duets at the bamboo every dusk until Yao Ling drowns it entirely.",
        `*She laughs, out loud, unhidden.* “It's already drowned. Twice.” *She looks down at the grove.* “She's planted water-bamboo now. It likes being drowned.” *Softly:* “She adapts. I'm learning to.”`,
        "Water-bamboo. She grew a plant that likes our music. That's love in herb.", { affection: 3 }, { req: { flag: "xiuyin_life_yaoling_confessed" } })
    ),
    S(
      `*Evening. The dusk song drifts up from the grove: Yao Ling humming it off-key. Xiu Yin listens, then turns to you on the window seat.* “I wrote a hundred melodies that ended at the resolution. Then I met you, and I found out what comes after.” *She reaches for the ties of her robe; her fingers don't fumble at all now.* “…Mm. Let me show you how this movement goes.”`,
      fade("intimate", "‘All the way. Every bar.’", "All the way. Every bar.",
        `*She smiles, unhurried and certain, and draws you down onto the window seat.* *Below, the humming stops; a flute that isn't hers starts, badly; and the lamp goes out on a melody that doesn't end.*`,
        "Every bar. No resolution. Just more. That's what comes after.", { affection: 4 }),
      fade("charm", "'Only if I'm allowed to play the flat note'", "Only if I get to play my part. Bar forty.",
        `*She laughs against your mouth.* “Bar forty is very long,” *she warns,* “and very important,” *and pulls you down, and the long note goes on for some time.*`,
        "Bar forty. Long. Important. Structurally essential.", { affection: 3, awe: 1 }),
      o("noble", "Ask her to play it for Yao Ling first", "Play it for Yao Ling first. She's waiting in the grove.",
        `*She smiles, slow and bright.* “…She is.” *She takes your hand and leads you down to the grove, flute in the other hand, and plays the unfinished piece to Yao Ling and the drowned bamboo while the stars come out.*`,
        "I played it for both of them. Under the stars. It didn't end. It doesn't have to.", { trust: 2, affection: 3 })
    )
  ),
];

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  zhaolinyu,
  liuqing,
  baizhan,
  fengzhi,
  yaoling,
  xiuyin,
  // @@MORE@@
};
