// Authored companion conversations B: the Jade Metropolis (Ch4), Bamboo Sanctuary (Ch5) and Frostveil (Ch6) casts.
// See docs/STORY_BIBLE.md, the story packs in ./packB.ts and CompanionTalk in src/types/companionStory.ts.
//
// One talk plays per in-game day: the first unlocked, unfinished talk in list order (see nextAuthoredTalk in
// guidedDialogue.ts). Each talk has three stages (opening → deepening → turning point). Options carry a tone,
// approval deltas, BG3-style hidden requirements (`req`) and lasting consequences (`setFlag`) that later talks
// check through `unlock.flag` / `unlock.notFlag` or an option's `req.flag` / `req.notFlag`.
//
// Flags set here are prefixed with the companion id. Reaction talks also read main-story flags
// (MAIN_STORY_FLAG_META in mainStory.ts) and bond-quest flags (bond_<id>_complete in packB.ts).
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

/** One stage: narration, then the options. */
function S(narrative: string, ...options: DialogueOption[]): TalkStage {
  return { narrative, options };
}

/** A whole talk. Option ids are generated as `${talkId}_s${stage}${a|b|c|d}`. */
function talk(
  id: string,
  title: string,
  kind: CompanionTalk["kind"],
  unlock: CompanionTalk["unlock"],
  conclusion: string,
  ...stages: [TalkStage, TalkStage, TalkStage]
): CompanionTalk {
  return {
    id,
    title,
    kind,
    unlock,
    conclusion,
    stages: stages.map((s, si) => ({
      narrative: s.narrative,
      options: s.options.map((op, oi) => ({ id: `${id}_s${si + 1}${"abcdefgh"[oi]}`, ...op })),
    })) as [TalkStage, TalkStage, TalkStage],
  };
}

// =============================================================================================
// ZHAO LINYU — auction-house heiress; deal-maker romance (flirts in prices, means it late)
// Branches: zhaolinyu_ledger_private / zhaolinyu_ledger_shared (t01) · zhaolinyu_feud_fed /
// zhaolinyu_truce_urged (t05) · zhaolinyu_debt_forgiven / zhaolinyu_debt_held (t08)
// =============================================================================================

const zhaolinyu: CompanionTalk[] = [
  talk(
    "zhaolinyu_t01",
    "Terms of Residence",
    "personal",
    { minChapter: 4 },
    "Zhao Linyu signed her residence terms in red ink and decided who the Ledger of Impossible Luck belongs to. She left her teapot behind: a deposit, she says.",
    S(
      "*Zhao Linyu has taken over the table in your study with three ledgers, a golden abacus and a pot of tea she brought herself, because yours was 'priced for monks'.* “Residence terms, Sovereign. I've drafted them.” *She slides a contract across, one finger pinning it.* “Read it before you sign. Everyone else signs first.”",
      o("noble", "Read every page before signing", "I'll read all of it. A contract you wrote at midnight deserves better than a glance.",
        "*She watches you read, abacus silent, as if counting your blinks.* “Page two, line six. You stopped there.” *A small, surprised breath.* “Nobody stops at line six. That's where I hide the part that matters.”",
        "He reads like an auditor. That's either a compliment to me or a warning.", { trust: 2, affection: 1 }),
      o("charm", "Ask why she isn't listed among the assets", "There's no price listed for the heiress herself. An oversight, or a negotiating position?",
        "*Click.* “Neither. A boundary.” *She taps the blank line with her brush, but the corner of her mouth betrays her.* “Let's call it… an item not yet on the market. Bid early and you look desperate, Sovereign.”",
        "He went straight for the unlisted lot. Of course he did.", { affection: 2, awe: 1 }),
      o("villain", "Sign blind, smiling", "I'll sign without reading. I already know what's in it, including what you left out.",
        "*Her brush stops in mid-air.* “That's either a bluff or the most frightening thing a man has said to me this year.” *She takes the contract back and, very slowly, adds a line.* “There. Now you don't know everything.”",
        "He signed blind and smiled like he'd read it twice. I need a second ledger just for him.", { awe: 3, trust: -1, corruption: 1 })
    ),
    S(
      "Page two concerns the Ledger of Impossible Luck. *She lays the battered book beside the contract without quite letting go of it.* “Ten years of windfalls that shouldn't have happened, and who paid for each one. Father's page is the fortieth.” *Her voice drops.* “The clause says who may read it. I left the name blank.”",
      o("noble", "Only you. It's your father's book", "Only you. It's your grief and your evidence. I'll ask when I need a page, and you may refuse.",
        "*She blinks twice.* “Refuse.” *She tests the word like a coin between her teeth.* “You'd let me refuse the man who reads Heaven's Script.” *Click, very soft.* “Noted. Very noted.”",
        "He gave me a veto. Nobody has given me a veto since Father died.", { trust: 3, affection: 1, righteous: 1 }),
      o("charm", "Write both names: a joint account", "Both of us. A joint account: you keep the book, I keep you company while you read it.",
        "“Joint accounts are how marriages fail, Sovereign.” *She writes your name anyway, small, beneath hers, and blows the ink dry with a little puff.* “Provisional. Subject to audit.”",
        "I wrote his name under mine. My hand did it before my head finished objecting.", { affection: 3 }),
      o("villain", "The Shadow Hall should hold a copy", "Gu Qingcheng's Shadow Hall should hold a copy. A book like that is a weapon, and weapons belong in an armoury.",
        "*Her fingers tighten on the cover.* “Qingcheng would weep with joy. Then she'd match it against the Tribunal's ciphers, and every lucky boy in the provinces would have a price on his head by spring.” *A long look.* “…That's the point, isn't it.”",
        "He wants to turn Father's grief into an arsenal. I hate how sensible that is.", { awe: 2, trust: -1, corruption: 2 })
    ),
    S(
      "*She closes the contract with both palms flat on it.* “Last term. Fang Yi's red thread is knotted around my abacus; you told me so at the gate. When it pulls, I'd like to know who holds the other end.” *She doesn't look up.* “So. Is this book between us, or is it Cloudpeak's property?”",
      o("intimate", "Between us. No one else sees it", "Between us. Not the Shadow Hall, not my council. When it's time to spend a page, we decide together.",
        "*The abacus goes still under her palm.* “Together.” *She tucks the book into her sleeve, then reaches over and straightens your collar as if settling a bill.* “Then we have terms. Don't make me regret the discount.”",
        "A secret held by two is a partnership. Father taught me that. He just never found the right partner.", { trust: 4, affection: 2 },
        { setFlag: "zhaolinyu_ledger_private" }),
      o("villain", "Cloudpeak's. Assets are for using", "Cloudpeak's. It's an asset, and I don't let assets sleep in sleeves.",
        "*A long silence, then a brisk nod, all business.* “Then I'll invoice the sect for it. Monthly.” *She hands the book over without ceremony, but her fingers linger on the cover a heartbeat too long.* “Use it well. It cost more than you know.”",
        "Fine. He's honest about being a predator. I've dealt with worse who pretended to be lambs.", { awe: 2, trust: 1, affection: -1, corruption: 2, demon: 1 },
        { setFlag: "zhaolinyu_ledger_shared" }),
      o("charm", "Let her name the price of deciding", "You're the one who prices things. Name what it costs me to decide, and I'll pay it.",
        "*Her eyes narrow with pure delight.* “Dinner. Weekly. In public, where Feng Zhi's spies can see.” *Click.* “The book stays in my sleeve until the bill is settled, which, at that rate, will be never.”",
        "He handed me the pen. Men hand me invoices, never the pen. I may have overcharged. I don't care.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "zhaolinyu_t02",
    "The Engagement I Never Signed",
    "personal",
    { minChapter: 4, minAffection: 25, afterTalk: "zhaolinyu_t01" },
    "Linyu told you about the engagement banquet her family staged, and how it felt to be a prop in someone else's vow of revenge.",
    S(
      "*You find her on the Golden Vault's balcony, tearing a banquet invitation into very small, very even squares.* “My great-aunt cancelled an engagement in front of half the Metropolis this season. Mine. To Fang Yi.” *Tear.* “I learned I'd been engaged the same evening I learned I'd been un-engaged.”",
      o("noble", "That was done to you, not by you", "Your family used your name to shame a boy. That was done to you, not by you.",
        "*She stops tearing.* “Do you know, you're the first person who's put it that way round?” *She lets the squares drift off the balcony like snow.* “The city decided I was the cruel heiress. It was cheaper than deciding I was furniture.”",
        "Furniture. That's what I was that night. He noticed.", { trust: 3, affection: 1, righteous: 1 }),
      o("charm", "I was there. You looked bored", "I was at that banquet. You were the only person in the hall who looked bored.",
        "“I was bored. I was doing the quarter's accounts in my head.” *A startled laugh escapes her.* “You were the guest mouthing his vow along with him. I thought you were mad. I almost asked you to dance.”",
        "He watched me, not the spectacle. I'm going to think about that more than is profitable.", { affection: 3 }),
      o("villain", "The scene was written. You were cast", "The Script needed a scornful heiress for his revenge. You were cast because you'd look good being regretted.",
        "*Her jaw tightens.* “Cast.” *She folds the last square of paper into a hard little knot.* “Then the playwright should have checked whether the actress reads her lines. I don't.”",
        "Cast. Like a lot in a catalogue. I'll make Heaven regret the casting.", { awe: 2, trust: 1, corruption: 1 })
    ),
    S(
      "“The Script, as you tell it, has me crawl back. ‘The heiress who scorned him comes begging.’” *She says it in a flawless imitation of a storyteller's sing-song, then drops it.* “I've never begged in my life. Not when Father died. Not when the creditors came. What does Heaven think I'll want badly enough?”",
      o("noble", "Safety. It thinks you'll want safety", "Safety. It thinks that after enough losses you'll trade anything for someone who promises the losing will stop.",
        "*Her thumb stops on an abacus bead and doesn't click it.* “…That's horribly accurate.” *Click.* “Then I'll buy my own safety, with my own money, from someone who doesn't need me to beg for it.”",
        "He named the thing I've been afraid of for ten years and didn't use it as leverage.", { trust: 3, affection: 2 }),
      o("intimate", "Someone who sees you, not your vault", "Someone who looks at you and doesn't see the vault behind you. Heaven thinks that's rare enough to sell.",
        "*Her hand stills on the rail.* “It is rare.” *She doesn't look at you; her ears have gone pink.* “I'd pay a great deal for it. I'd never admit the figure.”",
        "He said 'see you' the way other men say 'appraise you'. Except he meant the opposite.", { affection: 4 }),
      o("villain", "Revenge on the family that sold you", "It thinks you'll want revenge on the great-aunt who sold you. And it's right, isn't it?",
        "*A slow, sharp smile.* “She's eighty-one and she has a very nice villa on the harbour.” *Click.* “I've been buying her debts quietly for a year. I'm not going to beg anyone for revenge. I'm going to foreclose on it.”",
        "He guessed. He didn't scold me. Dangerous man. Useful man.", { awe: 2, affection: 1, corruption: 2, demon: 1 })
    ),
    S(
      "*The last of the paper is gone. She turns to face you, arms folded.* “So. A boy swore before the whole city that I'd kneel to him one day. Heaven co-signed it.” *She lifts her chin.* “Tell me honestly, Sovereign: how do I make sure that sentence never gets paid?”",
      o("noble", "Stay standing. I'll stand beside you", "Never kneel to anyone. Not him, not Heaven, not me. Stand, and I'll stand beside you.",
        "“Not you either?” *Her arms unfold slowly.* “That's a strange thing for a man to promise a woman he's courting.” *She lets the bid sit.* “You are courting me. Don't deny it, I've seen the gifts in the ledger.”",
        "Not him either. He said not him either. I'm keeping that.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Make him bid against you for it", "Make his vow an auction. Let him bid for your knee, and outprice him every time.",
        "*She laughs out loud, real and unladylike.* “An auction for my knee. Reserve price: the moon.” *She taps your chest with a fingernail.* “You'd make a terrible husband and a magnificent business partner.”",
        "Terrible husband. I said that out loud. Why did I say husband out loud.", { affection: 3, awe: 1 }),
      o("villain", "Let him come. Then make him pay the bill", "Let him come to collect. Arrange it so the day he arrives, he finds he owes you everything.",
        "*Her eyes glitter.* “Oh, I like that. A debt collector who discovers he's the debtor.” *Click, click.* “I'll start the paperwork tonight. You'll tell me where his luck is going to fall?”",
        "We're going to ruin a boy together. I feel more alive than I have in years. That's probably a bad sign.", { awe: 2, affection: 2, corruption: 2 })
    )
  ),

  talk(
    "zhaolinyu_t03",
    "Heaven Keeps a House Edge",
    "lore",
    { minChapter: 4, minAffection: 30 },
    "Linyu explained the Script the only way she trusts, as a rigged market, and decided whether she means to beat the house or own it.",
    S(
      "*She has drawn a chart on a whole wall of her counting room: every lucky windfall in the Metropolis for ten years, each a red line, and all the red lines bending toward a handful of names.* “I'm a merchant, Sovereign, not a mystic. So I'll explain your Script in the only language I trust.” *She taps the wall.* “This is a rigged market.”",
      o("noble", "Ask who loses in a rigged market", "In a rigged market someone always loses. Show me who.",
        "*She moves her pointer to the bottom of the wall, where the lines start.* “Pawnshop owners. Caravan guards. Old men with debts. My father.” *Quietly:* “Heaven's darlings never steal from the rich. It's cheaper to rob the people nobody writes about.”",
        "He looked at the losers first. Father is down there, in the bottom corner, and he found him without asking.", { trust: 3, righteous: 1 }),
      o("charm", "Compliment the chart, and the analyst", "This is the best map of Heaven's crimes I've ever seen, and I've seen the Script.",
        "“Flatterer.” *But she preens, just slightly, smoothing her sleeve.* “Ten years of evenings. Most women my age embroider.” *A sideways glance.* “I do that too. Gold thread. I'll show you sometime, if you behave.”",
        "He called it the best. From him that's worth more than a royal appraisal.", { affection: 3 }),
      o("villain", "Ask what she'd do if she ran the house", "And if you ran the house instead of Heaven? Who would the lines bend toward?",
        "*Her pointer stops.* “That's a wicked question.” *She considers it with real seriousness.* “Toward people who pay their debts. Toward me.” *The abacus beads stop.* “Toward you, if you kept paying.”",
        "I answered too quickly. I've thought about it before. He knew I had.", { awe: 2, corruption: 1, affection: 1 })
    ),
    S(
      "“Here's what I can't price.” *She sits on the edge of the desk.* “Heaven pays these boys in luck. Luck has to come from somewhere; it's not minted fresh. So someone, somewhere, is keeping the books. You've seen the author's hand. Is it a clerk, Sovereign? Or a gambler?”",
      o("noble", "A clerk who forgot people aren't numbers", "A clerk. Patient and tireless, and it has forgotten that the numbers are people.",
        "*She is quiet for a while.* “I've been that clerk. The year after Father died I foreclosed on forty families and slept fine.” *She looks at her hands.* “I'd like to think I stopped. I'd like you to tell me if I haven't.”",
        "I asked him to audit me. I've never asked anyone to audit me.", { trust: 4, affection: 1, righteous: 1 }),
      o("charm", "A gambler, and it's never met a cheat like me", "A gambler. And it has never sat across the table from someone who can read its cards.",
        "*Click.* “Confident.” *She leans closer, chin on her hand.* “I like confident men exactly until they lose my money. Don't lose my money.”",
        "He talks about cheating Heaven the way other men talk about the weather. It's absurdly attractive.", { affection: 2, awe: 2 }),
      o("charm", "[Renown] Ask what your own name is trading at", "Before you price Heaven: what's my name trading at in the Metropolis this week?",
        "*She doesn't even glance at the wall.* “Up. Sharply. Every teahouse on the harbour quotes it.” *Click.* “Renown is a currency, Sovereign, and you're minting it faster than the house can devalue it.” *She taps the red lines.* “Which is exactly when a rigged house sends its enforcers. Mind your back.”",
        "His stock is rising and he asked me for the figure. Not his clerks. Me.", { affection: 2, awe: 2 },
        { req: { renown: 40 } }),
      o("villain", "A thief who has never been audited", "A thief. A very old thief who has never once been audited. Until now.",
        "*Her smile turns slow and sharp.* “An audit of Heaven.” *She writes it at the top of a fresh page.* “Do you know how long I've wanted to say those words to someone who wouldn't laugh?”",
        "Audit Heaven. I wrote it in the good ink.", { awe: 3, corruption: 1 })
    ),
    S(
      "*She closes the ledger.* “So here's my proposal. A merchant who knows the market is rigged has two choices: refuse to trade, or learn the rig and trade against it.” *She holds out her hand, palm up, the way she seals deals.* “Which kind of partner are you offering to be?”",
      o("noble", "Break the rig so no one trades on it", "Neither. I want to break the rig, so nobody's father pays for a stranger's luck again.",
        "*Her hand stays out.* “That's a terrible business plan.” *Her voice wobbles, just once.* “Shake on it anyway.”",
        "A terrible business plan. Father would have loved him.", { trust: 3, affection: 2, righteous: 2 }),
      o("villain", "Trade against it until we own the house", "Trade against it. Patiently, ruthlessly, until the house belongs to us.",
        "*She shakes your hand firmly, once, like a closing gavel.* “Ten percent to me. Of Heaven.” *She doesn't let go immediately.* “I've never wanted to win anything this much.”",
        "Partners in robbing the sky. Mother would faint. Father would ask for the contract.", { awe: 3, affection: 1, corruption: 3, demon: 1 }),
      o("charm", "Invoice Heaven for your father's debt", "Start with your father. Send Heaven the invoice for his page, with interest.",
        "*She laughs, startled and delighted, and actually writes it out on gold-edged paper: 'To the Heavenly Dao, for one father, ten years' interest compounding.'* “Where do I post it?” *You tell her to burn it on the Spirit Vein. She does, grinning.*",
        "I invoiced Heaven. I've never felt so ridiculous or so free.", { affection: 3, trust: 1 },
        { req: { influence: 30 }, setFlag: "zhaolinyu_invoiced_heaven" })
    )
  ),

  talk(
    "zhaolinyu_t04",
    "Bai Zhan's Tab",
    "banter",
    { minChapter: 4, minAffection: 35 },
    "Zhao Linyu's campaign to make Bai Zhan accept a raise failed again. She has decided you are now an accomplice, whether you like it or not.",
    S(
      "*Linyu storms into your study waving a purse.* “He refused it again. Ten years. Ten years that mule has guarded my life and not once let me pay for a drink.” *She drops the purse on your desk.* “You're going to help me. He takes orders from you.”",
      o("noble", "Some debts he wants to keep", "Maybe he doesn't want it settled. Some men keep a debt open because it's the only thing tying them to a promise.",
        "*She stops pacing.* “…He swore to Father. Over the body.” *She sits down slowly.* “If I pay him, he thinks I'm releasing him. Oh, the stubborn, honourable…” *She puts her face in her hands.* “I need a different plan.”",
        "He understood Bai Zhan in a sentence. I've been trying for ten years.", { trust: 2, affection: 1, righteous: 1 }),
      o("charm", "Offer to be bribed instead", "I'll help. My fee is one evening of your company and the right to watch you lose.",
        "“I never lose.” *Click.* “Fine. Agreed. If he takes the money, you buy me dinner. If he doesn't…” *she thinks about it far too long* “…you still buy me dinner, as compensation for my suffering.”",
        "I negotiated myself into two dinners with him. My finest work this month.", { affection: 3 }),
      o("villain", "Order him to take it", "I could simply order him to accept the money. He'd obey.",
        "*She winces.* “He would. And then he'd go quiet for a month and polish that spear until it shone like a funeral.” *She takes the purse back.* “No. I want him to want it. Is that silly?”",
        "He could have. He asked first instead of doing it. Note that, Linyu.", { awe: 1, trust: -1 })
    ),
    S(
      "*The scheme takes shape over tea: she will 'lose' a wager to Bai Zhan at dice, deliberately. Unfortunately she has never lost at dice in her life and doesn't know how.* “Teach me to lose,” *she says grimly.* “You're the only person I know who loses on purpose.”",
      o("charm", "Teach her by beating her honestly", "The first lesson is how it feels. Roll against me. No tricks.",
        "*You win four throws running. Her face goes through astonishment, outrage and something close to glee.* “Again.” *You win again.* “Oh, this is horrible. Again!”",
        "I've lost five times in a row and I'm smiling. Something is wrong with me. Something nice.", { affection: 3, awe: 1 }),
      o("noble", "Suggest she simply ask him", "Or you could tell him he's family, and family's drinks are on the house.",
        "“Tell him.” *She looks at you as if you've suggested she walk to the harbour naked.* “Out loud. With my face.” *Long pause.* “…I'll write it. On an invoice. Marked 'paid'.”",
        "Saying it out loud. Imagine. I'd rather fight the princess.", { trust: 2, affection: 2 }),
      o("villain", "Load the dice in his favour", "Load the dice. Let him think it's luck. Men accept luck more easily than kindness.",
        "*She stares at you.* “You'd cheat my guard into accepting his wages.” *Then she laughs.* “That's the most considerate villainy I've ever heard. Give me the dice.”",
        "Loaded dice for a good cause. Heaven does it for worse ones.", { affection: 2, corruption: 1 })
    ),
    S(
      "*Evening. Bai Zhan sits across the dice cup from her in the bunkhouse, deeply suspicious. She loses magnificently. He looks at the pile of silver, then at her, then at you in the doorway.* “…Captain.” *He pushes the silver back.* “She's never lost at dice. Never.” *Linyu turns to you in silent despair.*",
      o("noble", "Tell him the truth: she wants to look after him", "She wanted you to have it, Bai Zhan. She's tried for ten years. Let her look after you once.",
        "*Bai Zhan looks at his hands until the lamp gutters. Then he takes one coin, exactly one, and pockets it.* “Road's long.” *He nods to her.* *Linyu walks out very fast and you find her in the corridor, eyes wet, furious about it.* “One coin. One! I'm going to frame it.”",
        "One coin in ten years. Most precious transaction of my life.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Declare the game rigged by Heaven itself", "Clearly a Correction. Heaven can't stand the sight of a Zhao losing. Best take the money before it notices.",
        "*Bai Zhan's mouth twitches. He takes the silver, solemnly, 'to save it from Heaven'.* *Linyu kicks you under the table and doesn't stop smiling all evening.* “I owe you dinner. Two. With interest.”",
        "He made Bai Zhan laugh. Twice in a month. The man's a menace.", { affection: 3 }),
      o("villain", "Confess you loaded the dice", "I loaded the dice. Take the money anyway; she went to a lot of trouble to lose it.",
        "*Bai Zhan regards you both with the patience of a mountain.* “Captain loaded dice. Heiress lost on purpose.” *He sweeps the silver into a bag and hands it to Linyu.* “Buy him dinner. You both need watching.”",
        "Outmaneuvered by my own guard. He's right. We do need watching.", { affection: 1, awe: 1, trust: 1 })
    )
  ),

  talk(
    "zhaolinyu_t05",
    "Two Queens, One Harbour",
    "personal",
    { minChapter: 4, minAffection: 40 },
    "Linyu's rivalry with Princess Feng Zhi is older than either of them will admit. What you said about it will follow you into both their pavilions.",
    S(
      "*The harbour tariff has gone up again. Linyu reads the princess's decree aloud with the expression of a woman eating a lemon.* “‘It is decreed that luxury auction houses shall contribute to harbour maintenance.’ Luxury.” *She slaps it down.* “You took tea with her yesterday. Don't deny it, I bought the rumour at dawn. What did she say about me?”",
      o("noble", "She called you the city's only honest ledger", "She said yours is the only ledger in the Metropolis she doesn't have audited, because she knows it's honest.",
        "*Linyu's mouth opens and shuts.* “She said that.” *Suspicious:* “In those words?” *You confirm it.* *She sits down.* “That is extremely annoying. I was enjoying hating her.”",
        "Feng Zhi respects me. I'll have to raise my prices for her spies again, out of confusion.", { trust: 2, affection: 1, righteous: 1 }),
      o("charm", "Tell her you only spoke about her", "We talked about you the entire time. She's very jealous.",
        "“Liar.” *But she's smiling.* “A good liar. The princess is never jealous; she's too busy being right.” *She toys with an abacus bead.* “…Was she wearing the green silk? She only wears the green when she wants to impress someone.”",
        "He visited her and came back to me with a joke. I'm counting that as a win.", { affection: 3, jealousy: 1 }),
      o("villain", "Repeat what she said, sharpened", "She said you'd sell your grandmother for a commission. I told her you'd at least get a good price.",
        "*Linyu's eyes flash, then narrow at you.* “She'd never say anything that crude; she'd say it in a decree.” *Pause.* “You're stirring the pot. On purpose.” *She doesn't sound as angry as she should.* “Why?”",
        "He's playing us against each other. He's also making sure I notice. Strange courtesy.", { awe: 2, jealousy: 2, corruption: 1 })
    ),
    S(
      "“We were girls together, you know. At the old governor's lessons.” *She says it as if confessing a crime.* “She was the princess the capital sent south every summer to be out of the way, I was the merchant's daughter, and we were the only two who did the sums before the tutor finished the question. We fought over the answers every summer for three years.” *Click.* “Then my father died, and she was called back to court, and we stopped speaking. By the time they exiled her here for good, we'd had years of practice.”",
      o("intimate", "Grief sat between you instead", "Your father died and she was gone before either of you could say anything. Maybe grief sat in the chair between you.",
        "*She stares at the decree for a whole clatter of the abacus.* “She sent flowers. To Father's funeral. White chrysanthemums, no card.” *Very quietly:* “I knew they were hers. I never thanked her.”",
        "I've never told anyone about the chrysanthemums. Not even Liu Qing. Why him.", { trust: 3, affection: 3 }),
      o("charm", "Ask who won more of the arguments", "And who won more of those arguments?",
        "“I did.” *Immediately.* “Fifty-two to forty-nine.” *She weighs it.* “She'd say fifty-one to fifty, because she counts the one about the tutor's wig, which she was wrong about.” *She catches herself smiling.* “Don't tell her I remember.”",
        "Fifty-two to forty-nine. I still keep the tally. That's not normal, is it.", { affection: 2 }),
      o("villain", "Note she's the Script's other heroine", "The Script wrote you both for Fang Yi. Two rivals, one hero to fight over. It likes the drama.",
        "*Her expression goes flat and cold.* “Then the Script can watch us refuse to fight over him and fight over the harbour tariff instead.” *She smooths the decree.* “We'll be enemies on our own terms, thank you.”",
        "Even our rivalry was scripted. I'll be damned if I let it be cast.", { awe: 2, trust: 1 })
    ),
    S(
      "*She folds the decree into a precise square.* “So, Sovereign who drinks tea in both pavilions. What do you want from the two queens of the Metropolis? Peace between us, or the fight?”",
      o("noble", "Make peace. Thank her for the flowers", "Peace. Start small: thank her for the chrysanthemums. Ten years late is still on time for her.",
        "*She lets the quiet run like an auction with no second bid, then takes out her finest paper.* “If she laughs at me, I'm raising the auction fee on her spies by forty percent.” *She writes one line, seals it, and gives it to you.* “Deliver it. Don't read it.”",
        "Ten years, one line. I hope it's enough. I hope it isn't too much.", { trust: 3, affection: 2, righteous: 2 },
        { setFlag: "zhaolinyu_truce_urged" }),
      o("villain", "Keep fighting: a city with two queens is mine", "Keep fighting. A city with two queens at each other's throats needs a man in the middle.",
        "*Click.* “Ah.” *She studies you with fresh respect and a little hurt.* “Divide and keep.” *She tucks the decree away.* “Fine. I'll keep fighting her. But I'll know why, now. And so will she, eventually. She's not stupid.”",
        "He wants us at war so he can rule the peace. I should be angrier. I'm mostly impressed.", { awe: 3, affection: -1, jealousy: 2, corruption: 3, demon: 1 },
        { setFlag: "zhaolinyu_feud_fed" }),
      o("charm", "Keep the rivalry, lose the bitterness", "Keep fighting; you both enjoy it too much to stop. Just stop meaning it.",
        "*She laughs despite herself.* “Fight her for sport.” *She considers this as a business proposition.* “Fifty-three to forty-nine by New Year. I'll need a new tally book.” *She pats your hand.* “You're good at this. Unnervingly.”",
        "Rivals for fun. I can live with that. I think she can, too.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "zhaolinyu_t06",
    "What the Appraiser Was Worth",
    "reaction",
    { minChapter: 5, minAffection: 40 },
    "Linyu closed her file on Fang Yi, or reopened it, depending on what you did to the boy with the heavenly eye.",
    S(
      "*Linyu has a fresh page open in the Ledger of Impossible Luck, headed 'Fang Yi: Final Accounting'. Her brush is dry.* “The whole Metropolis is talking about the night his eye went blank looking at you.” *She turns the book toward you.* “I need to write the last line. Tell me how to word it.”",
      o("noble", "‘Debts paid. Eye closed. Free.’", "Write that his debts were paid and his eye closed, and that he walked out a free man.",
        "*She writes it, slowly.* “Fang clan, solvent. Young master, ordinary.” *She sets down the brush.* “You paid his debts. The boy who swore to make me kneel.” *A strange laugh.* “Father would have called that bad business. I think it's the best investment you've made.”",
        "He bought a boy a quiet life. Nobody bought Father one.", { trust: 3, affection: 2, righteous: 2 },
        { req: { flag: "fang_yi_released" } }),
      o("villain", "‘Fortune harvested. Account closed.’", "Write: fortune harvested, account closed. The rest of him can keep.",
        "*She writes it in a clean, cold hand.* “Heaven's luck, transferred to Cloudpeak. A stone lifted from its setting.” *She studies the line.* “I felt it, you know, that night. Every treasure in the city glowed for a moment. It was the most beautiful thing I've ever seen.” *Quieter:* “It frightened me a little.”",
        "He took Heaven's gift like a jeweller takes a stone. I loved watching. That's what frightens me.", { awe: 4, trust: 1, corruption: 3, demon: 1 },
        { req: { flag: "fang_yi_harvested" } }),
      o("charm", "‘Under new management.’", "Write 'under new management'. He appraises for us now.",
        "*She snorts and writes exactly that.* “He appraised three lots for me last week. Correctly. He bowed so low his hat fell off.” *Click.* “It's the most satisfying thing that has ever happened in my auction house, and I've sold a dragon egg.”",
        "The boy who swore I'd kneel now bows to my appraisers. Ten percent, indeed.", { affection: 3, awe: 2, corruption: 1 },
        { req: { flag: "fang_yi_exploited" } }),
      o("noble", "Ask what she wants written", "It's your book. What do you want the last line to say?",
        "“I want it to say he was never worth what Heaven paid for him.” *She writes something short and covers it with her hand.* “There. Private.”",
        "He let me write it. Of course he did.", { trust: 2, affection: 1 })
    ),
    S(
      "“There's one more entry.” *She turns a page back.* “Lot Forty-One. The rusted mirror. Everyone remembers what happened to it at my auction, but nobody remembers that the auction was mine.” *She looks up.* “I lost face that night either way. I'd like to know whether you thought about me when you decided.”",
      o("noble", "I thought about your house's honour", "I thought about your house. That's why it kept its treasure and its name.",
        "*Her fingers rest on the page.* “The Golden Vault kept its treasure because a guest from the provinces explained to my own appraisers what they'd missed.” *Wry:* “Humiliating. Generous. I've decided to forgive you for the first because of the second.”",
        "He thought of my house. Nobody thinks of my house except me and Bai Zhan.", { trust: 2, affection: 2 },
        { req: { flag: "mirror_returned" } }),
      o("villain", "I thought you'd enjoy the swap", "I thought you'd enjoy watching him pay full price for a fake in your hall.",
        "*She laughs into her sleeve.* “I did. I enjoyed it so much I nearly sold him a second one.” *She leans closer.* “Next time you swap a lot in my house, cut me in. I'd have charged him double.”",
        "He knows me. That's the most alarming part of all of this.", { affection: 3, corruption: 1 },
        { req: { flag: "mirror_swapped" } }),
      o("charm", "I thought only about the mirror. Forgive me", "Honestly? I thought about the mirror. Let me make it up to you.",
        "“Honesty. How refreshing and how expensive.” *She taps the page.* “Make it up to me by thinking about me first next time. I'll know if you don't.”",
        "He admitted it. Men usually lie about where I rank. He's at least honest about the ranking.", { trust: 2, affection: 1, jealousy: 1 })
    ),
    S(
      "*She closes the book. Outside, the Metropolis lanterns are coming on.* “Fang Yi was the first lucky boy I watched lose. There'll be more; you said so.” *She hesitates.* “Promise me something, Sovereign. When it's my turn to be in someone's way, you'll tell me before the Script does.”",
      o("intimate", "You'll hear it from me first. Always", "You'll hear it from me first. Every time. Before the Script, before the Tribunal, before anyone.",
        "*She looks at you the way she looks at a lot the other bidders have overlooked, then nods once.* “Noted.” *But she doesn't let go of your sleeve until you've walked her all the way to her door.*",
        "Before anyone. He said before anyone. I'll hold him to it at full interest.", { trust: 4, affection: 2 }),
      o("noble", "Promise, and give her the page in the Ledger", "I promise. And keep your book where you can reach it. If I ever break my word, write my name in it.",
        "*She stares at you.* “You'd go in the Ledger of Impossible Luck.” *She opens it to the back page and writes your name, then crosses it out neatly.* “Pre-emptively forgiven. Don't make me un-cross it.”",
        "His name is in the book now. Crossed out. I'll check it every night.", { trust: 3, affection: 2 },
        { req: { flag: "zhaolinyu_ledger_private" } }),
      o("noble", "[Cloudpeak's ledger] Promise, and set the Shadow Hall to watch", "I promise. And since the Ledger is Cloudpeak's now, the Shadow Hall reads it every night. If your name ever turns up in someone's way, I'll know before Heaven does.",
        "*She gives a short, surprised laugh.* “You made my book Cloudpeak's property and now you're telling me it's a lookout tower.” *Click.* “Fine. Use it. That's what assets are for, I'm told.” *She closes it gently.* “Just make sure someone reads my page first.”",
        "I gave him the book. He's giving me the eyes that read it. Fair trade. Better than fair.", { trust: 3, affection: 1 },
        { req: { flag: "zhaolinyu_ledger_shared" } }),
      o("villain", "You're never in my way. You're on my board", "You won't be in anyone's way. You're on my side of the board, and I protect my pieces.",
        "*Her eyes narrow.* “A piece.” *Then, surprisingly, she smiles.* “At least you said 'protect'. Most men who call you a piece mean 'spend'.” *Click.* “I'll accept being your queen on the board. Not a pawn.”",
        "A piece. A protected piece. I've been worse things to worse men.", { awe: 2, affection: 1, corruption: 1 })
    )
  ),

  talk(
    "zhaolinyu_t07",
    "Interest Compounds Nightly",
    "romance",
    { minChapter: 4, minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the rooftop, Linyu has been keeping a running tally of kisses owed. Tonight she tried to collect a payment in advance.",
    S(
      "*A small gold-edged invoice is waiting on your pillow when you retire: ‘For services rendered on the Golden Vault roof: one kiss, first instalment. Balance outstanding: considerable. Interest: nightly.’ It is signed with a lipstick print.* *The next morning, Linyu arrives for council looking extremely innocent.*",
      o("charm", "Present the invoice back, 'paid in full'", "I've stamped your invoice 'paid in full'. Shall I deliver the payment now, in front of the council?",
        "*She snatches it with a speed that would impress an assassin.* “You will not settle a private account in public.” *Lower, for your ears:* “…Tonight. My counting room. Bring the stamp.”",
        "He tried to pay in front of the elders. I almost let him.", { affection: 3, awe: 1 }),
      o("intimate", "Tell her you mean to stay in debt", "I'm not paying it off. I like owing you.",
        "*She sets down her abacus very carefully.* “That,” *she says quietly,* “is the most romantic thing a man has ever said to me, and it was about debt.” *Her cheeks are pink.* “Don't you dare tell anyone.”",
        "He likes owing me. I've never wanted to be owed by anyone so badly.", { affection: 4, trust: 1 }),
      o("villain", "Negotiate the interest rate down", "Your rate is extortionate. I'll counter at one kiss a week, payable at my convenience.",
        "*Her eyebrows rise.* “At your convenience.” *She leans across the council table, unhurried.* “Counter-offer: daily, payable at mine, with penalties for lateness.” *A pause.* “You'll accept. You've been staring at my mouth for a full minute.”",
        "He haggled. He lost. He knew he would. Best negotiation of my life.", { affection: 3, awe: 2 })
    ),
    S(
      "*Her counting room after dark. The lamps are low, the ledgers stacked, and Linyu sits on the edge of her desk, ankles crossed, abacus at her hip.* “I've been doing the figures,” *she says.* “For ten years the only thing I let myself want was the Golden Vault. Now I've a second line in the column and it doesn't balance.” *She hooks a finger in your sash.* “Help me audit it.”",
      o("intimate", "Kiss her slowly, counting aloud", "One. *You kiss her slowly.* Two. Tell me when the books balance.",
        "*She is laughing against your mouth by three, and not laughing at all by seven.* “Stop counting,” *she breathes, both hands in your collar.* “I've lost track. I never lose track.” *The abacus slides off the desk and neither of you picks it up.*",
        "I lost count. Zhao Linyu, who counted every coin in the Metropolis, lost count at seven.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Ask to inspect the merchandise first", "Before any audit, I'll need to inspect the books. Thoroughly. Page by page.",
        "“Page by page.” *She unpins the first golden pin from her hair and drops it into your palm.* “That's page one. The rest are under lock and key.” *A slow smile.* “The key is not for sale tonight. Ask me again after the Run.”",
        "One pin. I gave him one pin. I've never given anything away for free in my life.", { affection: 3, awe: 1 }),
      o("noble", "Tell her she doesn't have to balance anything", "You don't have to balance this. Not every column has to come out even.",
        "*She looks at you, bewildered and very young for a moment.* “Then how do I know it's real?” *You tell her: because it doesn't add up and she wants it anyway. She closes her eyes.* “…That's a terrible argument. It's working.”",
        "Something that doesn't add up and I want it anyway. He's described my whole life since I met him.", { trust: 3, affection: 2 })
    ),
    S(
      "*Much later, her hair half down, she rests her chin on your shoulder.* “I should warn you. I'm a jealous creditor. I know about the princess's weiqi evenings, the courtesan's notes, and whoever keeps borrowing your furs.” *Her arms tighten.* “I don't share collateral. Or… I didn't, before. Tell me how this works, in your court.”",
      o("noble", "Honestly: there are others, and you're not less", "There are others in my life, and I won't lie about it. You'll never be the line that gets crossed out.",
        "*She takes her time over it, the way she reads a clause twice.* “Honest.” *She sighs, and it's not entirely unhappy.* “Fine. Others tolerated. At a fee.” *She kisses your jaw.* “The fee is that I'm the one you tell first.”",
        "Tolerated, at a fee. I'll write that clause properly one day.", { trust: 3, affection: 1, jealousy: -1 }),
      o("charm", "Tell her she's the only one who invoices", "I have a court full of extraordinary women. You're the only one who sends me invoices.",
        "“Because the others don't know what you're worth.” *Smug, then softer:* “…Fine. I'll be the one who knows. Let them have the poetry. I'll have the books.”",
        "The only one who invoices him. That's a monopoly. I can work with a monopoly.", { affection: 3, jealousy: -2 }),
      o("villain", "Tell her rivals make her sharper", "I'm not going to choose. Compete for me; I've seen how good you are when you have a rival.",
        "*She pulls back, eyes glittering, half furious, half thrilled.* “You'd put me in a market against the princess.” *Click.* “Fine. I've never lost a market I wanted.” *She kisses you hard, like a bid placed.*",
        "He knows exactly what makes me fight. I'll win him like I won the Metropolis.", { affection: 2, awe: 2, jealousy: 3, corruption: 2 },
        { req: { flag: "zhaolinyu_feud_fed" } })
    )
  ),

  talk(
    "zhaolinyu_t08",
    "After the Run",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "The run on the Golden Vault is over. What Linyu now believes she owes you, and what you told her about it, will be written into her final contract.",
    S(
      "*Three days after the run on the Vault, Linyu has not slept. You find her in the empty strongroom at dawn, sitting on a crate of silver with your seal stamped on every note.* “Every creditor in the city came at once. Father faced that alone.” *She doesn't look up.* “I've done the sums eleven times. I can't work out what I owe you.”",
      o("noble", "Nothing. You owe me nothing", "Nothing. I'd have stood behind those notes if you'd never met me.",
        "*Her laugh cracks.* “That's not how anything works.” *She presses her palms to her eyes.* “Everyone wants something. You must want something.” *Her voice is very small.* “Please want something.”",
        "If he wants nothing I can't pay him. If I can't pay him I can't keep him. That's the arithmetic I was raised on.", { trust: 3, affection: 1, righteous: 1 }),
      o("intimate", "Sit beside her on the crate", "Sit down beside her on the silver and say nothing until she leans.",
        "*She lasts a whole minute. Then she tips sideways until her head is on your shoulder.* “You smell like smoke and ink.” *A long breath.* “Father's creditors came on a Tuesday too. I was nineteen. I hid in this room. Nobody came to find me.”",
        "Somebody came to find me. Ten years late. It still counts.", { affection: 4, trust: 2 }),
      o("villain", "Remind her the Correction targeted her", "That run wasn't the market. It was Heaven, punishing you for refusing your part.",
        "*Her head comes up.* “Punishing me.” *Something hard returns to her eyes.* “Then Heaven has made an enemy of a woman who remembers every creditor's name.” *She stands.* “Good. Grief is useless. Spite I can invest.”",
        "He turned my fear into a target. That's either cruelty or kindness. With him I can't tell.", { awe: 3, corruption: 1 })
    ),
    S(
      "“There was a moment,” *she says,* “when Fang Yi's 'anonymous benefactor' sent an offer for the house. A good offer. Fair, even.” *She turns the paper over in her hands.* “For an hour I thought about signing it. Being poor, and free, and nobody's patroness. Before your convoy came over the hill.”",
      o("noble", "You'd have survived that too", "You'd have survived it. You'd have built something again from nothing. I've seen you do it.",
        "*She looks at you sideways.* “You think so little of my vault and so much of me.” *She folds the offer neatly.* “I'm keeping this. To remember there was a door, and I didn't need it.”",
        "He believes I'd survive anything. It's easier to be brave in front of someone who believes that.", { trust: 3, affection: 2 }),
      o("charm", "Admit you'd have bought it yourself", "If you had signed, I'd have bought the house back the next morning and hired you to run it.",
        "“Hired me.” *Outraged.* “At what salary?” *You name a ridiculous figure.* *She tries very hard not to smile and fails.* “…That's below market. I'd have accepted.”",
        "He'd have bought the house back for me. I'm not crying. Silver dust in my eye.", { affection: 3 }),
      o("villain", "Ask who the benefactor was", "Who signed the offer? Give me the name.",
        "*She hands it to you.* “A shell company. Behind it, a moneylender. Behind him…” *she taps a seal you recognise* “…a man in white who pays in Tribunal silver.” *Her voice is level.* “What will you do to him?”",
        "He didn't comfort me. He asked for a name. Some days that's the better gift.", { awe: 3, trust: 1, corruption: 1 })
    ),
    S(
      "*She stands, brushing silver dust from her skirt, and squares her shoulders like a woman about to make an offer.* “I need to settle this, Sovereign, or it'll sit on my books forever. Either you name a price for what you did, or you tell me what it means that you won't.”",
      o("intimate", "It means it isn't a transaction", "It means it isn't a transaction. I did it because you matter to me. That's the whole entry.",
        "*Her hand stops on the silver.* “Not a transaction.” *She tears a page from her pocket ledger, writes one word on it, 'gift', and folds it into your hand.* “First one I've ever recorded. Don't lose it.”",
        "A gift. I've written it down. That makes it real. Doesn't it?", { trust: 4, affection: 3, jealousy: -1 },
        { setFlag: "zhaolinyu_debt_forgiven" }),
      o("villain", "Keep the debt open. I'll call it in one day", "I'll keep the debt open. One day I'll call it in, and you'll pay without asking why.",
        "*Something flickers in her eyes: fear, and under it, a thrill.* “Without asking why.” *She holds out her hand and you shake on it.* “I've never signed a blank promissory note in my life. Fine. Yours is the first.”",
        "A blank note in his hand. I should be terrified. I'm terrified and I'd sign it again.", { awe: 4, trust: 1, affection: 1, corruption: 3, demon: 1 },
        { setFlag: "zhaolinyu_debt_held" }),
      o("charm", "Name a price: breakfast, here, every morning", "Fine. My price is breakfast with you, every morning, in this ridiculous strongroom.",
        "*She laughs, properly, the first time in three days.* “In the strongroom. On the silver.” *She considers.* “Accepted. But I'm bringing better tea, and you're not allowed to talk about the quarter's figures.”",
        "Breakfast forever. That's the cheapest expensive thing anyone has asked of me.", { affection: 3, trust: 2 })
    )
  ),

  talk(
    "zhaolinyu_t09",
    "Collateral",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "zhaolinyu_t07", minMilestones: 4 },
    "Linyu called in a balance that has been compounding since the private viewing. The ledger for that night has no figures in it at all.",
    S(
      "*A note in gold ink: 'Second notice. Since the private viewing, the balance on your account has grown to a figure I'm no longer comfortable writing down. Settlement is due in person, tonight, at the Golden Vault's top floor. Come alone. Bring nothing; I've accounted for everything.'*",
      o("charm", "Arrive with a single flameberry", "Arrive with a single Phoenix Flameberry and offer it as a down payment.",
        "*She takes it, bites, and licks the red juice from her thumb without breaking your gaze.* “Hot. Sweet. Overpriced.” *A slow smile.* “Like you. Come in. Shut the door. No, lock it. I'm not having Bai Zhan walk in on an audit.”",
        "He brought my favourite fruit. He's been reading my ledger. Or my mind. Either way.", { affection: 3, awe: 1 }),
      o("intimate", "Arrive with nothing, as instructed", "Come exactly as instructed: alone, empty-handed, and early.",
        "*She opens the door in a robe of gold-thread silk and looks you over slowly, appraisingly.* “Early. You've never been early to a council in your life.” *She draws you in by your collar.* “Good. I wanted to see how much you wanted it.”",
        "Early. I've seen elders late to their own promotions. He was early for me.", { affection: 3, trust: 1 }),
      o("villain", "Send a counter-note: settle at my pavilion", "Send back a note: settlement will take place at my pavilion, on my terms.",
        "*She arrives at your pavilion an hour later, furious and magnificent, the note crumpled in her fist.* “Your terms.” *She kicks the door shut behind her.* “Fine. Your terms. I'll still be the one who writes the receipt.”",
        "He made me come to him. I came. We'll discuss that later. Much later.", { affection: 2, awe: 3, corruption: 1 })
    ),
    S(
      "*She has cleared the top floor of everything but lamplight, a low couch, and the Ledger of Impossible Luck lying closed on a side table. No dais. No gavel.* “Last time I put myself up as Lot One and hid behind a gavel all night,” *she says, suddenly serious.* “Tonight you get what I left out of the catalogue. I'm not easy. I count things. I'll invoice you on our wedding night. I'll never stop being afraid you'll leave with the silver.” *Her fingers fumble the first tie of her robe: Zhao Linyu, who drew gold pins from her hair one by one without a tremor.* “That's the full disclosure.”",
      o("intimate", "Untie the robe for her, slowly", "Cover her hands with yours and untie it together, slowly, as if there were all the time in the world.",
        "*Her breath catches.* “You're not even negotiating.” *The silk slips from one shoulder, and she lets it.* “I always negotiate. I can't think of a single term.” *She pulls you down by the sash.* “Tonight the books are closed.”",
        "No figures. No terms. Just his hands. Father, forgive me; I've found something I won't put a price on.", { affection: 4, trust: 2, jealousy: -3 }),
      o("noble", "Disclose something of your own first", "Then here's my disclosure: I'm older than I look, and I've been betrayed by everyone I trusted. I'm still here.",
        "*She stares at you, robe half undone, forgetting it entirely.* “Older than you look.” *Her eyes narrow, pricing it.* “How much older?” *You give her no figure. She files it under liabilities, undisclosed, sits beside you, close, and takes your hand in both of hers.* “Then we're both terrible investments. How wonderful.”",
        "He told me something true and terrifying, and I wasn't afraid. I'm not even afraid of the morning any more.", { trust: 4, affection: 2 }),
      o("charm", "Tell her she can invoice you all she likes", "Invoice me on our wedding night. I'll pay every line, slowly.",
        "“Slowly,” *she repeats, and laughs, low and wicked.* “Line one: the robe.” *She steps out of it entirely and stands in lamplight wearing only her gold earrings.* “Line two is going to cost you a great deal more.”",
        "He made me laugh with my clothes off. I'm adding it to his credit, in the good ink.", { affection: 4, awe: 1 })
    ),
    S(
      "*She draws you down onto the couch, gold thread scattering across the floor, the Ledger forgotten. At the last moment she catches your face in her hands.* “Say it,” *she whispers.* “Say what this is. I need to write it down in the morning.”",
      o("intimate", "This is mine and yours. Not for sale", "This isn't a sale or a loan. It's ours, and it's not for sale at any price.",
        "*Her eyes shine.* “Not for sale.” *She kisses you, and this time there is no counting at all.* *Nobody blows out the lamps. They burn down on their own, and the Ledger of Impossible Luck spends the night closed on its table, with nothing to record.*",
        "Morning. I wrote one line in my ledger, under the private viewing: ‘Assets not for sale: two.’", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "Call it a merger", "A merger. Hostile, if you prefer.",
        "*She bursts out laughing and drags you down.* “Hostile,” *she agrees, eyes bright, and then her mouth is too busy for terms.* *At some point her abacus rolls off the side table and scatters beads across the floor. They lie where they fall until morning.*",
        "A merger. I've closed a thousand deals. This is the only one I've celebrated.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true }),
      o("villain", "Call it a debt she'll owe forever", "This is the debt you'll owe me for the rest of your life. Pay it with interest.",
        "*A shiver runs through her, head to foot.* “Forever,” *she breathes, as if signing.* *She pulls you down into the gold silk, and the last thing she says before the lamps gutter is a figure so outrageous you both laugh.*",
        "I signed something tonight with my whole body. I'd do it again at twice the rate.", { affection: 3, awe: 3, corruption: 2, jealousy: -3 },
        { isFadeToBlack: true, req: { flag: "zhaolinyu_debt_held" } })
    )
  ),

  talk(
    "zhaolinyu_t10",
    "The Blank Page",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Linyu brought you the draft of the contract that will make her an Imperial Concubine of Cloudpeak, nine pages long. Page nine stays blank until the Inner Pavilion, but she knows now what you mean to write on it.",
    S(
      "*The night before she means to carry it to the Inner Pavilion, nine pages, gold-edged, sit on your desk with an abacus bead as a paperweight: the draft. Page one: titles. Page two: the pavilion keys. Page three: the Golden Vault's dividends. Linyu stands at the window, very straight, not looking.* “Read it,” *she says.* “All of it. Line six of every page. I'm not walking into a signing with a single clause unread.”",
      o("noble", "Read every line, aloud", "Read the whole contract aloud, every line, so she can hear you mean it.",
        "*By page four her shoulders have begun to shake. By page seven she's laughing at her own clauses.* “Stop: 'the consort shall not refer to the treasury as cute'. I wrote that at three in the morning…” *She turns at last, eyes wet.* “You read all of it.”",
        "He read all of it. Out loud. Even the clause about the tea.", { trust: 3, affection: 3 }),
      o("charm", "Skip to the clause about other consorts", "Skip straight to page six. I want to know what the other consorts cost me.",
        "“‘Tolerated, at a fee,’” *she quotes from memory, without turning around.* “The fee is a weekly dinner with me in public, and the princess pays double.” *A pause.* “…I may have revised that one.”",
        "He went straight for the jealousy clause. He knows exactly which pages I cried over.", { affection: 3, jealousy: -1 }),
      o("villain", "Ask what she's hiding in page eight", "Page eight is shorter than the others. What did you leave out?",
        "*She turns, startled, then smiles slowly.* “The penalty clause. If you ever leave, I take the Golden Vault and half your sect's treasury.” *Click.* “I took it out. I decided if you leave, I don't want the money.”",
        "He found the missing clause. I'm glad. I wanted him to know I took it out.", { awe: 2, trust: 2 })
    ),
    S(
      "*Page nine is blank but for one thin gold rule where the signatures will go.* “Tomorrow I sign first,” *she says.* “I've never signed first in my life. I'm told that's what trust looks like.” *She turns from the window at last.* “Before you write anything, tell me one thing. Why me? You could have the Metropolis without marrying the woman who owns its gold.”",
      o("intimate", "Because you counted me and stayed", "Because you looked at me, couldn't price me, and stayed anyway.",
        "*She closes her eyes.* “Lot one I could never appraise.” *Her voice wobbles.* “I still can't. I've stopped trying. I just keep walking past it, wanting to touch it.”",
        "He remembered my words from the counting room. Months ago. He keeps everything I say.", { affection: 4, trust: 2 }),
      o("noble", "Because you refused to pay Heaven's bill", "Because Heaven wrote you a bill for your whole life, and you read it and refused to pay.",
        "*Her chin lifts.* “I did, didn't I.” *A proud, shaky smile.* “And then I found the only man who reads the Script and doesn't send me invoices.” *She clicks a bead, considering.* “Much.”",
        "He's proud of me. Not of the vault. Of me.", { trust: 3, affection: 3, righteous: 1 }),
      o("villain", "Because together we own the city", "Because the heiress and the Sovereign together own every coin and every secret in the Metropolis.",
        "“Romantic,” *she says dryly, and then laughs.* “It's true, though. Feng Zhi will have to ask us for loans.” *Softer:* “Say the other reason too. I know there's another one.”",
        "He gave me the business reason first. Then he gave me the other one, and it wasn't about money at all.", { awe: 3, affection: 1, corruption: 1 })
    ),
    S(
      "*She gathers the nine pages and squares them, twice.* “Tomorrow you write page nine in front of witnesses, so I can't pretend I dreamt it. I've decided I can live with any term you write.” *Her hand isn't quite steady on the stack.* “But I've never once walked into a signing without knowing the other party's line. Tell me tonight. One line. I'll pretend to be surprised.”",
      o("intimate", "Promise: ‘Assets I will not sell: you.’", "Tell her what page nine will say: her father's column heading, 'Assets I will not sell', and beneath it, her name.",
        "*She has to sit down.* “That's Father's column.” *Her face crumples, and she presses the back of her wrist to her mouth until it passes.* “Tomorrow,” *she manages.* “Write it tomorrow, in front of all of them. And never, ever let me check the figures.”",
        "Father's column, with my name in it. He found the one line that could undo me, and now I have to survive it twice.", { affection: 4, trust: 4, jealousy: -4 }),
      o("noble", "Promise: ‘Debt collected. Nothing owed.’", "Tell her what page nine will say: ‘Debt collected. Nothing owed, by anyone, ever again.’",
        "*She stares at you, then laughs through sudden tears.* “You'd write my father's last line for me.” *She takes up her jade seal and turns it over and over, pressing it to nothing yet.* “Tomorrow I'll press this beside it so hard it cracks. Paid in full.”",
        "Nothing owed. For once in my life I believe it.", { affection: 3, trust: 4, righteous: 2 },
        { req: { flag: "zhaolinyu_debt_forgiven" } }),
      o("villain", "Promise: ‘The balance is still open.’", "Tell her page nine will say only: ‘The balance remains open. Interest: forever.’",
        "*Her thumb stops on a bead halfway down the abacus and stays there. Then she smiles the slow, sharp smile she uses at auctions.* “Forever.” *She slides the blank page back into the stack.* “A man who will never let me finish paying. Write it tomorrow and I'll sign beside it with a flourish.” *She seals the promise with a kiss instead of the jade.*",
        "Open forever. He knew exactly what I wanted and phrased it as a threat. I adore him.", { affection: 3, awe: 3, corruption: 2, jealousy: -3 },
        { req: { flag: "zhaolinyu_debt_held" } }),
      o("charm", "Promise: ‘Price: one morning-after.’", "Tell her page nine will say: ‘Price agreed: every morning-after, forever. No refunds.’",
        "*She bursts out laughing and throws the brush at you.* “That was not on the market!” *She picks it up again, grinning.* “It is now. Write it tomorrow and I'll sign it. Sold, to the man with no manners.”",
        "The morning-after. Finally on the market, and sold in one bid. Tomorrow it goes in ink.", { affection: 4, trust: 2, jealousy: -3 })
    )
  ),
];

// =============================================================================================
// LIU QING — courtesan information broker; languid, layered, eager once she chooses
// Branches: liuqing_secret_bought / liuqing_secret_gifted (t01) · liuqing_mingyue_urged /
// liuqing_mingyue_hidden (t05) · liuqing_rong_ruined / liuqing_rong_spared (t08)
// =============================================================================================

const liuqing: CompanionTalk[] = [
  talk(
    "liuqing_t01",
    "The Going Rate",
    "personal",
    { minChapter: 4 },
    "Liu Qing offered the Sovereign a secret at the Pavilion's going rate. How you answered told her what kind of patron you mean to be.",
    S(
      "*The Silk-Lantern Wing still smells of fresh lacquer. Liu Qing reclines on a cushion amid half-unpacked crates, a cup of plum wine in one hand and a folded note in the other.* “Housewarming custom, patron. Every new house gets a secret.” *She waves the note gently.* “Shall we say… one secret, one evening's conversation, one honest answer? The usual rate.”",
      o("charm", "Ask what the secret is about first", "I never buy a lot unseen. What's it about?",
        "“About?” *A soft hum.* “A man, a debt and a door left unlocked. Or a woman, a lie and a letter. Or you.” *She tucks the note into her collar.* “Now you'll have to come closer to find out which.”",
        "He asked about the contents before the price. A careful buyer. My favourite kind to disappoint.", { affection: 2, awe: 1 }),
      o("noble", "Pour her wine before she pours yours", "Take the jug from her and refill her cup before she can reach for yours.",
        "*She watches the wine rise in her cup, hands folded in her lap as if they might misbehave.* “You keep doing that.” *She doesn't drink it yet.* “Eighteen years I poured for every man who walked in. Do you know what it does to a woman, to be poured for?”",
        "He did it again. I'm going to have to stop being surprised. I don't want to.", { trust: 3, affection: 2 }),
      o("villain", "Remind her she already sold you once", "You sold my plans to Fang Yi on my first night. I think you owe me a secret for free.",
        "*Her smile sharpens.* “Owe.” *She sips.* “I sold him exactly what you wanted sold, patron. I was a pipe you poured into, and you know it.” *The lantern gutters.* “But yes. I owe you. I hate that.”",
        "He keeps the tally. So do I. Neither of us will ever say who's ahead.", { awe: 2, trust: -1, corruption: 1 })
    ),
    S(
      "*She sets the note on the table between you, unopened.* “Here's the thing about my trade. Everything I've ever owned, I bought with what other people whispered. My freedom. My rooms. A pipa player's contract.” *She traces the fold.* “If I sell to you, you're a client. If I give it to you, you're something else. I haven't decided which I want.”",
      o("noble", "Tell her she doesn't have to decide yet", "You don't have to decide tonight. Keep the note until you know.",
        "*Her finger stops.* “Until I know.” *She laughs softly.* “Patience. From a man with your eyes.” *She leaves the note exactly where it is.* “Then it'll sit there between us. A little unpaid thing. I rather like that.”",
        "He's giving me time. Nobody gives a courtesan time. They rent it.", { trust: 3, affection: 1 }),
      o("charm", "Ask what a client gets that 'something else' doesn't", "What does a client get that 'something else' doesn't?",
        "“A receipt.” *She leans in, her orchid perfume close.* “And 'something else' gets… let's say, my evenings. My bad moods. My best gossip before Zhao Linyu pays for it.” *Hum.* “The receipt is much safer.”",
        "He wants to know what I'd give for free. So do I.", { affection: 3 }),
      o("villain", "Say you'll take it either way", "I'll take it either way. Secrets are worth the same, however they arrive.",
        "*A pause, a small cooling.* “Spoken like a broker.” *She refills her own cup this time.* “You're right, of course. They're worth the same.” *Very lightly:* “The giver isn't.”",
        "He said the true thing, and it stung. Good. I need someone who says true things.", { awe: 2, affection: -1 })
    ),
    S(
      "*She picks up the note at last and holds it out between two fingers.* “Decide for me, patron. Pay the going rate (a secret of yours for this one) or refuse to buy, and see what I do.”",
      o("charm", "Pay: trade her a secret of your own", "I'll pay. My secret: I play the flute like a goose with a grievance.",
        "*She laughs so suddenly she spills her wine.* “That's worthless!” *She hands over the note anyway, eyes dancing.* “It's worthless and I'll treasure it. Here: a Tribunal envoy is lodging at the Harbour under a salt merchant's name. Third floor. He snores.”",
        "He paid in nonsense. I accepted. My standards are collapsing beautifully.", { affection: 3, trust: 1 },
        { setFlag: "liuqing_secret_bought" }),
      o("noble", "Refuse to buy. Keep it, or give it", "I won't buy it. If you want me to have it, give it. If not, keep it.",
        "*She lets the pause do her talking, as she taught it to, then unfolds the note herself and reads it aloud: a Tribunal envoy on the Harbour's third floor, under a salt merchant's name.* “There. A gift.” *Quieter:* “My first. You'll be sorry; I'm going to keep giving you things now.”",
        "I gave a secret away. The world didn't end. My hands are shaking a little.", { trust: 4, affection: 2, righteous: 1 },
        { setFlag: "liuqing_secret_gifted" }),
      o("villain", "Take it from her fingers without paying", "Take the note from her fingers before she can choose, and smile.",
        "*She lets you.* “Rude,” *she says, and her voice is lower than it should be.* “Thief.” *A slow hum.* “Do you do that with everything you want?” *She doesn't wait for an answer.* “Don't tell me. I'll find out.”",
        "He took it. I let him. I've charged men for less than the look he gave me.", { awe: 3, affection: 1, corruption: 2 })
    )
  ),

  talk(
    "liuqing_t02",
    "One Girl, Sound Teeth",
    "personal",
    { minAffection: 25, afterTalk: "liuqing_t01" },
    "Liu Qing told you about the day she was sold at nine, and about the first secret she ever kept for herself.",
    S(
      "*She is practicing calligraphy at her window when you visit, writing the same two characters over and over: her own name.* “I learned to write at twenty-three,” *she says without looking up.* “Before that, the only document with my name on it read: ‘Liu girl, one, sound teeth.’” *Hum.* “Shall we say I've been making up for lost time?”",
      o("noble", "Ask who wrote that bill of sale", "Who wrote it?",
        "“Madam Rong's clerk. A thin man with a cough.” *Brush strokes, unhurried.* “My father stood beside him and counted. He counted twice. He was very careful about money, once he'd gambled all of his.”",
        "He asked who. Not why, not how terrible. Who. He's filing it away.", { trust: 3, righteous: 1 }),
      o("intimate", "Take the brush and write her name with her", "Stand behind her and guide the brush with her, one stroke at a time.",
        "*She goes still under your hand, then lets you guide it.* “Liu… Qing.” *The characters come out bolder than hers.* “Hm. That looks like someone who's never been for sale.” *She doesn't move away.* “Do it again.”",
        "His hand over mine on the brush. Men have held my hand to sign their bills and to pour their wine. Never like that.", { affection: 4, trust: 1 }),
      o("charm", "Note that the teeth are still excellent", "The clerk was right about one thing. The teeth are still excellent.",
        "*A startled, very real laugh.* “Oh, you terrible man.” *She bares them at you, wicked.* “They bite, too. Ask Madam Rong's nephew. Actually, don't; he still lisps.”",
        "He made a joke of the worst day of my life and I laughed. How did he know I'd laugh?", { affection: 3 })
    ),
    S(
      "“Madam Rong's pleasure boat taught me three things. That drunk men talk. That sober men lie. And that a girl who listens can own a room without ever raising her voice.” *She sets the brush down.* “Four years ago I bought my freedom with a sheaf of blackmail. The day I signed it, I walked off that boat and straight back in through the Jade Pavilion's front door. Do you know why?”",
      o("noble", "Because of someone you'd spent years protecting", "Because of someone. Whoever you'd been protecting all those years, you didn't know how to stop.",
        "*Her eyes flick to the pipa hanging on her wall, then back.* “…One person. A girl I taught to play on that boat, when she was nine and I was thirteen.” *A soft hum, a little uneven.* “I bought her contract the same day as mine. She thinks we did it together, out of a tin of saved coins. We didn't, and it wasn't coins.” *She picks the brush back up.* “She said something unforgivable on the dock that afternoon. I said something worse. Then I went back to the only house I knew how to rule.” *Hum.* “You're too good at this, patron.”",
        "He saw Ming Yue in one breath. Four years without a word between us, and he still found her in my face.", { trust: 4, affection: 1 }),
      o("charm", "Because you like holding the room", "Because you like holding the room. Freedom outside was quieter, and you hate quiet.",
        "“Wicked and correct.” *She toasts you with an empty cup.* “Outside, I'd be a woman with a past. Inside, I was the woman who knew everyone else's.” *Her smile slips, then returns.* “Both true. You picked the flattering one.”",
        "He gave me the vain reason so I could keep the real one. Courteous of him.", { affection: 2, awe: 1 }),
      o("villain", "Because outside the walls you had no leverage", "Because outside those walls you had no leverage. Inside, you owned every man who walked through the door.",
        "*She tilts her head.* “You make it sound so cold.” *A slow smile.* “It was. It was also the first time in my life anyone was afraid of me.” *Hum.* “I liked it. Does that frighten you?”",
        "He said the ugly part aloud and didn't flinch from it. Neither did I. Interesting.", { awe: 2, corruption: 1, affection: 1 })
    ),
    S(
      "*She folds the practice sheet carefully and holds it out to you.* “Here's a secret no one's bought, at any price. My father came back once, when I was twenty. Wanted money. I gave him exactly what Madam Rong paid him for me, and had him thrown off the gangplank.” *She watches your face.* “So. Am I a monster, or a businesswoman?”",
      o("noble", "Neither. A daughter who settled a debt", "Neither. A daughter who settled a debt he should never have run up.",
        "*Something in her shoulders comes down.* “Settled.” *She lets you take the sheet.* “That's the word I used to myself, that night. I've never heard anyone else use it.”",
        "He agreed with me. I didn't know I'd been waiting eleven years for someone to agree.", { trust: 3, affection: 2 }),
      o("villain", "A businesswoman. I'd have charged interest", "A businesswoman. Though I'd have charged him interest before the gangplank.",
        "*She laughs, delighted and a little shocked.* “Interest.” *She tucks the sheet into your sleeve herself.* “I knew you'd be good company. I didn't know you'd be such bad company.”",
        "He'd have been crueller. That's horrible. That's comforting. I need to think about why.", { affection: 2, awe: 2, corruption: 2 }),
      o("intimate", "Kiss the ink on her fingers", "Neither. Take her ink-stained hand and kiss the knuckles, one by one.",
        "*She stops breathing for a moment.* “That's not an answer, patron.” *She doesn't take her hand back.* “…It's a very good answer.” *Her voice has gone low and warm.* “Ask me another question. Any question.”",
        "He kissed my writing hand. The hand I bought back. Eighteen years of being paid for, and no one ever touched me there.", { affection: 4 },
        { req: { affection: 30 } })
    )
  ),

  talk(
    "liuqing_t03",
    "The Pipe Heaven Drinks Through",
    "lore",
    { minChapter: 4, minAffection: 30 },
    "Liu Qing asked whether a woman the Script uses as a pipe can ever own her own words. You gave her an answer she can live with, or one she can use.",
    S(
      "*Liu Qing has laid out a year of her informants' reports in a long fan across the floor.* “I've been tracing my own whispers,” *she says.* “Every secret I sold this year. Do you know where most of them ended up? In one ragged young master's ear, by accident, every time.” *She looks up.* “I've been a pipe, patron. Heaven poured luck through me like water through bamboo.”",
      o("noble", "It used your trade, not your will", "It used your trade, not your will. You never chose to feed him.",
        "“Didn't I?” *She picks up a report.* “I chose to sell. I chose the buyers. I just never noticed every buyer was a step on his staircase.” *Hum.* “That's worse than being forced, somehow.”",
        "He wants me innocent. I'm not sure I'd like that version of myself.", { trust: 2, righteous: 1 }),
      o("charm", "Admire the map she's made of it", "You mapped Heaven's plumbing with nothing but gossip. That's genius.",
        "*She preens, just a little.* “Gossip is the oldest science.” *She runs a finger along the fan of papers.* “Every whisper leaves a trail. Heaven's are just… very neat. Like a clerk's.”",
        "Genius. He said genius. Men usually say 'clever girl' and pat my head.", { affection: 2, awe: 1 }),
      o("villain", "Point out you used the same pipe", "I poured through it too, that first night. Heaven isn't the only one who knows where you lead.",
        "*Her eyes narrow, then she laughs.* “So I'm a pipe with two masters.” *She sweeps the reports together.* “I'd rather be a pipe with none. But if I must have two, I'll pick the one who admits it.”",
        "He confessed using me in the same breath he accused Heaven. That's either honest or terrifying.", { awe: 2, trust: 1, corruption: 1 })
    ),
    S(
      "“Here's what keeps me up.” *She sits back on her heels.* “If Heaven can route my words to whoever it pleases, then how do I know any of my choices are mine? This one…” *she gestures at you, at the room* “…could be scripted too.”",
      o("noble", "Your thread changed colour when you came here", "When you walked up my mountain, your thread changed colour. Scripted roads don't do that.",
        "*No hum at the end of the line. Just the line.* “What colour was it?” *You tell her: red, bound to Fang Yi, and now grey and her own.* *She presses a hand to her chest.* “Grey. Ordinary.” *She laughs, shakily.* “I've never wanted to be ordinary so badly.”",
        "Grey. My own. I'm going to dream about that word.", { trust: 4, affection: 2 }),
      o("intimate", "Test it: do something no script would", "Then test it. Do something no story would have you do. Right now.",
        "*She considers you, then leans over and bites your earlobe, lightly, precisely, and entirely without warning.* “There,” *she murmurs, sitting back.* “No playwright in the world would have the nerve.”",
        "I bit the Sovereign. I'm almost certain Heaven didn't write that. I'm almost certain I'll do it again.", { affection: 4, awe: 1 }),
      o("villain", "Choice is a luxury. Leverage is enough", "Does it matter? Choice is a luxury. Leverage is what keeps you alive.",
        "*She has three answers ready. She gives you none of them.* “Spoken like a man who's never been sold.” *She gathers her reports.* “It matters, patron. It's the only thing that does.” *Then, quietly:* “…But you're right about leverage. I'll keep both.”",
        "He doesn't understand that part of me. Good. Something of mine he can't read.", { awe: 1, affection: -1, trust: 1 })
    ),
    S(
      "*She ties the reports with a silk cord.* “Cardinal Yin's men are buying news of you, you know. Generous coin, poor manners. I could stop selling to them. Or…” *a lazy hum* “…I could sell them something.”",
      o("villain", "Sell them a weak, sickly Sovereign", "Sell them a harmless scholar with a weak heart. Let the Tribunal underestimate me.",
        "*Her smile blooms slow and wicked.* “A weak heart.” *She writes it down in her best hand.* “Coughs blood in winter. Faints at the sight of swords. Sleeps alone.” *A glance under her lashes.* “I'll make the last one very convincing.”",
        "Lying to Heaven's own lapdogs for him. I've never enjoyed my work more.", { awe: 2, affection: 2, corruption: 2, demon: 1 },
        { setFlag: "liuqing_yin_fed_lies" }),
      o("noble", "Stop selling. Don't put yourself at risk", "Stop selling to them. Those men don't leave loose threads, and you'd be one.",
        "*She studies you with an odd expression.* “You'd rather lose the intelligence than risk the broker.” *She unties the cord and reties it, slower.* “I'll stop. Not because you asked. Because you asked like that.”",
        "He chose me over the advantage. I'll have to find him the advantage some other way. I want to.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Sell them a love story instead", "Sell them gossip about my romances. Let the Tribunal waste its time on who I'm courting.",
        "“Oh, that's cruel.” *She laughs, delighted.* “They'll have clerks cross-referencing your gifts for a month.” *She taps your chest.* “And which romance shall I tell them is serious, patron?” *She waits, eyebrows raised, far too interested in the answer.*",
        "I asked which one is serious. I asked like it was a joke. It wasn't a joke.", { affection: 3, jealousy: 1 })
    )
  ),

  talk(
    "liuqing_t04",
    "Read Aloud by Mistake",
    "banter",
    { minAffection: 35, waitsFor: "bond_mingyue_complete" },
    "One of Liu Qing's banquet notes was not intelligence. You read it aloud anyway. The council will be talking about it for weeks.",
    S(
      "*Council, with whoever is on the mountain this week. Gu Qingcheng is mid-report on Tribunal movements when a warm folded note slides into your sleeve from somewhere to your left. Liu Qing is studying the ceiling.* *The note is unsigned. Qingcheng pauses, expectant.* “The Sovereign has new intelligence?”",
      o("charm", "Read it aloud, confidently", "Unfold it and read it aloud to the council, with total confidence.",
        "“'After this meeting, I'd like to untie your sash with my teeth and then…'” *Silence. Gu Qingcheng's brush snaps. Zhao Linyu chokes on her tea.* *Liu Qing, serene, adds:* “It's a cipher.” *Nobody believes her. She's beaming.*",
        "He read it! Out loud! In council! I've waited months for this. Best investment of ink in my life.", { affection: 3, awe: 1 }),
      o("noble", "Skim it first, then pocket it smoothly", "Skim it silently, then announce it can wait until after the meeting.",
        "*Liu Qing's eyes flick to you, faintly disappointed.* *But when you pass her chair afterward she murmurs:* “You blushed at line two. Line two is the mild one.” *Hum.* “Read the rest tonight. Alone. Slowly.”",
        "He blushed. The Sovereign who stares down Heaven blushed at my handwriting. I'll frame that.", { affection: 2, trust: 1 }),
      o("villain", "Hand it to Qingcheng to decode", "Hand it to Gu Qingcheng. 'You're the cipher expert.'",
        "*Qingcheng reads it, raises one immaculate eyebrow, and passes it back without a word.* “Not a Tribunal cipher. A very old one.” *Across the table, Liu Qing is laughing silently into her sleeve and pointing at you.* “Cruel,” *she mouths.* “I'll get you for that.”",
        "He handed my love note to a spymaster. I've never respected a man more. I'm plotting revenge.", { awe: 2, affection: 1 })
    ),
    S(
      "*After council, Liu Qing corners you in the corridor with two more notes, one in each hand.* “A game, patron. One of these is a real report: Tribunal couriers moving through Qingyun Border Market. The other is…” *hum* “…not a report. Pick one. Whichever you pick, you act on tonight.”",
      o("charm", "Pick the left hand", "Left.",
        "*She unfolds it with ceremony: the courier report.* “Duty.” *She sighs theatrically and tucks the other one into your collar anyway.* “Keep that for later. It improves with age.”",
        "He picked duty. Of course he did. The other note will keep. So will I.", { affection: 2, trust: 1 }),
      o("intimate", "Pick neither; take both hands instead", "Take both of her hands, notes and all, and ask what she'd choose for me.",
        "*She looks down at your hands around hers.* “That's cheating.” *Her voice is soft.* “I'd choose… the courier first, then the other. Because I want you to come back to me finished, not distracted.”",
        "He asked what I'd choose, and I had the answer ready. I didn't know I'd been keeping one.", { affection: 3, trust: 2 }),
      o("villain", "Read her face instead of the notes", "Watch her eyes, then pick the one she doesn't want you to choose.",
        "*She holds your gaze, then her eyes flicker, just once, to the right.* *You take it. The intimate note.* “Unfair,” *she breathes.* “You read me like a ledger.” *She doesn't sound unhappy.* “The couriers can wait an hour.”",
        "He read my tell. I don't have tells. Apparently I have one, and it's him.", { awe: 3, affection: 2 })
    ),
    S(
      "*Ming Yue finds you both in the corridor, pipa on her back, and takes in Liu Qing's flushed face and the note in your collar.* “Sister,” *she says sweetly,* “are you corrupting the Sovereign again?” *Liu Qing goes, for once, entirely silent.*",
      o("charm", "Say Liu Qing is a terrible influence", "Terribly. I've lost all my morals. Will you play us a dirge for them?",
        "*Ming Yue laughs and plucks three mournful notes.* *Liu Qing recovers enough to elbow you.* “Both of you. Out.” *But as Ming Yue goes, Liu Qing watches her walk away with an expression you've never seen on her face.*",
        "Ming Yue laughed at his joke. I watched her laugh. I always watch her laugh.", { affection: 2 }),
      o("noble", "Invite Ming Yue to join for tea", "Ask Ming Yue to join you both for tea, since she's here.",
        "*Ming Yue accepts with a look at Liu Qing that is very knowing and very fond.* *Over tea Liu Qing is quieter than you've ever seen her, and keeps refilling Ming Yue's cup before it's empty.* *You notice. She notices you noticing.*",
        "He saw me pour for her. I've never poured for anyone because I wanted to. Except her.", { trust: 3, affection: 1 }),
      o("villain", "Tell Ming Yue she's welcome to the next note", "Corrupting? She was just about to write you a note too.",
        "*Liu Qing makes a sound you didn't know she could make. Ming Yue's eyebrows climb.* “Was she.” *She strolls off humming.* *Liu Qing turns on you, scarlet.* “You. You absolute…” *She can't find a word. She kisses your cheek, hard, furious, and flees.*",
        "He outed me to her in one sentence. I want to kill him. I want to thank him. Both. Tonight.", { affection: 2, awe: 2, jealousy: -1 })
    )
  ),

  talk(
    "liuqing_t05",
    "Eighteen Years of 'Sister'",
    "personal",
    { minAffection: 40, waitsFor: "bond_mingyue_complete" },
    "Liu Qing finally said Ming Yue's name the way she means it. What you advised will shape the Silk-Lantern Wing's founding day.",
    S(
      "*Late at night, the Silk-Lantern Wing is dark except for one lamp. Through the wall (Ming Yue took the room next door 'for the acoustics' the week she came back up the mountain) comes the sound of a pipa: the same eight bars, over and over, slightly different each time.* *Liu Qing sits with her back to the wall, eyes closed, listening.* “She's writing something,” *she murmurs.* “She won't tell me what for.”",
      o("noble", "Sit and listen with her", "Sit down beside her against the wall and listen until the music stops.",
        "*It takes half an hour. Neither of you speaks.* *When the last note fades she lets out a breath.* “Four years I didn't hear her play a single note. Now it's every night, through that wall.” *A crack in her voice.* “I don't sleep until she stops.”",
        "He sat. He listened. He didn't ask. I'll tell him everything now. Damn him.", { trust: 3, affection: 2 }),
      o("charm", "Ask if the song is about her", "It sounds like it's about someone. Someone in this room, perhaps?",
        "“You flatter yourself, patron.” *A pause, a soft hum.* “…It isn't about you.” *She opens her eyes.* “I think it might be about me. I'm too frightened to ask.”",
        "I've asked kings their secrets without blinking. I can't ask her about one song.", { affection: 2, trust: 1 }),
      o("villain", "Remark that she bought the girl's contract", "You bought her contract and never told her. That's a long time to own someone.",
        "*Her eyes snap open, cold.* “I don't own her.” *Then, quieter, as the cold fades:* “…That's exactly why I've never told her. Not on the dock, and not now. I didn't want her to feel she owed me. I've seen what owing does.”",
        "He made it sound ugly so I'd say why it isn't. He does that. I hate that it works.", { awe: 1, trust: 1, affection: -1 })
    ),
    S(
      "“We called each other 'sister' from her first week on the boat. It was safe. Nobody on Madam Rong's boat could sell a sister.” *She turns her cup around and around.* “And now we're speaking again, after four years of nothing, and I'm…” *a short laugh* “…I'm courting you, patron, very openly, and she watches me do it, and she plays better when I'm happy. What do I do with that?”",
      o("noble", "Love isn't a single lantern", "Love isn't a single lantern you hang in one window. You can light more than one.",
        "*She looks at you the way she looks at a guest she has not yet decided to like.* “Says the man with a court full of lanterns.” *But she's smiling, a little wet.* “…You don't mind. You actually don't mind.”",
        "He doesn't want me to choose. Every patron I ever had wanted to be the only lamp lit. He wants the whole wall lit.", { trust: 3, affection: 2, jealousy: -2 }),
      o("intimate", "Ask what she wants, for once", "Forget what you should do. What do you want?",
        "*The question lands like a stone in still water.* “I want her,” *she says, very quietly, as if testing whether the room will collapse.* “And I want you. And I want not to have to pay for either.” *She covers her face.* “Three things. I always list three things.”",
        "I said it aloud. All three. He didn't laugh, or leave. He just nodded.", { affection: 3, trust: 3 }),
      o("villain", "Keep it unspoken; it's power while it's hidden", "Some things are more powerful unspoken. The moment you say it, she has leverage.",
        "*She turns her cup one more full circle.* “That's how I've lived for eighteen years,” *she says.* “Holding everything back so no one could hold it over me.” *Her voice thins.* “I thought you'd tell me to stop.”",
        "He's right, by the rules I taught myself. I'm so tired of those rules.", { awe: 1, trust: -1, corruption: 1 })
    ),
    S(
      "*The pipa starts again: the eight bars, and this time a ninth.* *Liu Qing stands, smoothing her robe, her hands not quite steady.* “Tell me what to do, patron. I've never asked anyone that. Not once in thirty-one years.”",
      o("noble", "Knock on her door. Tonight", "Go and knock on her door. Tonight, before you can price it.",
        "*She stares at you, then at the wall.* “Tonight.” *She walks to the door, stops, comes back, kisses your cheek (quick, fierce, grateful) and goes.* *Through the wall the pipa stops mid-note. Then, after the space of one held breath, it begins again, softer.*",
        "I knocked. She opened. We didn't say anything for an hour. We didn't need to.", { trust: 4, affection: 3, jealousy: -3, righteous: 1 },
        { setFlag: "liuqing_mingyue_urged" }),
      o("charm", "Write her a note, your specialty", "You're a courtesan. Write her a note. Slip it under her door. It's what you're best at.",
        "*She laughs, startled.* “In my hand? She'd know it in a heartbeat.” *She sits down at her desk, takes up a brush, and writes three lines, crossing out the third twice.* “…Deliver it for me? I can't. My knees won't.”",
        "He carried my note to her door. I heard her read it through the wall. I heard her laugh, then go quiet.", { affection: 3, trust: 2, jealousy: -2 },
        { setFlag: "liuqing_mingyue_urged" }),
      o("villain", "Wait. Let her come to you", "Wait. Let her be the one to knock. Then you'll hold the advantage.",
        "*She sits back down slowly.* “Wait.” *She listens to the ninth bar, over and over.* “I've been waiting eighteen years, patron. What's another year.” *Her smile doesn't reach her eyes.* “You're probably right.”",
        "I took his advice. It's good advice. Why does it feel like a door closing?", { awe: 1, affection: -1, corruption: 2 },
        { setFlag: "liuqing_mingyue_hidden" })
    )
  ),

  talk(
    "liuqing_t06",
    "Where the Whispers Went",
    "reaction",
    { minChapter: 5, minAffection: 40 },
    "Liu Qing reviewed her long account with Fang Yi now that his luck has been settled, and asked you what a pipe becomes when the water stops.",
    S(
      "*Liu Qing is burning a stack of old reports in a brazier, one by one, reading each before it goes in.* “Every tip I ever sold that reached Fang Yi. Two hundred and six.” *Another page curls.* “I heard how it ended for him. I want to hear it from you.”",
      o("noble", "His luck went home. He's just a merchant now", "His luck went back where it came from. He's a merchant now, with paid debts and no miracles.",
        "*She feeds another page to the fire.* “A merchant.” *A soft hum, almost fond.* “He'll be terrible at it. He never had to learn anything; the whispers did it for him.” *She lets the room wait.* “I hope he learns. Isn't that strange?”",
        "I fed that boy for a year without knowing. I'm glad he'll go hungry honestly. Strange gladness.", { trust: 2, righteous: 1, affection: 1 },
        { req: { flag: "fang_yi_released" } }),
      o("villain", "I took the eye's fortune. All of it", "I took the eye's fortune like a stone from a ring. He has nothing left but his name.",
        "*She stops with a page halfway to the flames.* “Everything my whispers built, in one breath.” *She drops it in and watches it burn.* “I should feel cheated. I feel… avenged. Two hundred and six times.”",
        "He swallowed everything Heaven made of my words. I feel lighter. That can't be right. It is.", { awe: 3, corruption: 2, demon: 1 },
        { req: { flag: "fang_yi_harvested" } }),
      o("charm", "He works for me now. You'll see him at auctions", "He appraises for Cloudpeak now. You'll see him bowing at every auction.",
        "*She laughs into her sleeve.* “I saw him last week. He bowed to me. He has no idea who I am.” *She burns a page with relish.* “I'm going to sell him a rumour about himself, just to watch him buy it.”",
        "The boy I fed is now a dog in my patron's kennel. I've never enjoyed a story's ending more.", { affection: 2, awe: 2, corruption: 1 },
        { req: { flag: "fang_yi_exploited" } }),
      o("noble", "Ask why she's burning them", "Why burn them? They're records.",
        "“Because they're not records.” *She feeds in another page.* “They're receipts. And I'm done paying for that boy's luck.”",
        "He asked why, not what. He always asks why.", { trust: 2 })
    ),
    S(
      "*The last page goes into the fire.* “Now I don't know what I am,” *she says lightly, too lightly.* “A broker whose best customer was Heaven. A pipe with no water. Shall we say… unemployed?”",
      o("noble", "You're the one who decides where words go now", "You're a woman who decides where her words go. That's never been true before.",
        "*She watches the ashes rise.* “Where they go.” *She holds out her hand, palm up, as if feeling for rain.* “It feels like breathing,” *she says, and then looks embarrassed to have said something so plain.*",
        "Like breathing. I've used ten thousand words in my trade and that's the truest two.", { trust: 3, affection: 2 }),
      o("charm", "[Renown] Tell her the whole Nine Provinces are whispering now", "Every teahouse in the Nine Provinces is whispering about Cloudpeak. Somebody ought to be listening.",
        "*She tilts her head, and the broker's gleam comes back into her eyes.* “Your name's in every teahouse from the Harbour to the Gorge, my dear. Half of it's lies.” *A hum.* “Someone should sort the useless lies from the useful ones.” *She smiles.* “Shall we say... re-employed?”",
        "He's the loudest name in the provinces and he wants me to hold the ear-trumpet. Unemployed for one whole minute. A record.", { affection: 3, awe: 1 },
        { req: { renown: 40 } }),
      o("charm", "You're hired. Terms: I pay you in dewflowers", "You're hired. I'll pay you in Moonlight Dewflowers and late nights.",
        "*She laughs, warm and surprised.* “Dewflowers. How did you…” *She stops.* “Of course you know. You know everything.” *She tucks the cup closer.* “Terms accepted. Late nights negotiable. Upward.”",
        "Dewflowers. I've never told a soul I love them. They open only once and at night. Like me.", { affection: 4 }),
      o("villain", "You're mine now. Heaven's loss", "You're my pipe now. Heaven's loss.",
        "*Her eyes glitter.* “Yours.” *She considers the word like a contract clause.* “I'd slap any other man for that.” *Pause.* “I'll allow it from you, on the condition that I choose what flows through me.”",
        "He claimed me. I set terms. We both know who'll win. I'm not sure it matters.", { awe: 2, affection: 1, corruption: 2 })
    ),
    S(
      "*She stands and brushes the ash from her hands.* “One last thing about Fang Yi. That first night, when I sold him your plans…” *she hesitates* “…did you really plan for me to betray you? Or did you just know I would?”",
      o("noble", "I knew you would. I also knew you'd come back", "I knew you would. I also knew you'd climb the mountain afterward to ask why.",
        "*She stares.* “You planned for me to come back.” *A slow, helpless laugh.* “You bet on my curiosity. On a courtesan's curiosity.” *She shakes her head.* “That's the most flattering insult I've ever received.”",
        "He bet on me. Men buy. They don't bet. He bet.", { trust: 3, affection: 2 }),
      o("intimate", "I hoped you would, so I could meet you", "I hoped you would. It was the quickest way to meet you.",
        "*She is silent for a moment, then steps closer, close enough that her orchid perfume wraps around you.* “Liar,” *she whispers.* “Lovely liar.” *She kisses the corner of your mouth.* “Keep lying to me like that. I'll pretend to believe every word.”",
        "He made my betrayal sound like a courtship. Maybe it was. Maybe I'll let it be.", { affection: 4 }),
      o("villain", "You were my best move. I'd make it again", "You were the best move I've ever made, Liu Qing. I'd make it again, knowing everything.",
        "*Something flickers: hurt, then a strange, dark pleasure.* “A move.” *She tilts her head.* “Not a pawn. Pawns get spent. Moves get remembered.” *She taps your chest with her closed fan.* “Again, knowing everything. With your eyes open.” *She smiles slowly.* “That's the most honest thing a patron has ever said to me.”",
        "He didn't lie. I've had so many men lie to me sweetly. The truth is sharper. I like the cut.", { awe: 3, corruption: 2, trust: 1 },
        { req: { flag: "liuqing_yin_fed_lies" } })
    )
  ),

  talk(
    "liuqing_t07",
    "That One Was Free",
    "romance",
    { minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the night you told her about the Script, Liu Qing has stopped charging for her secrets. She has started charging for something else.",
    S(
      "*She is waiting in your study, curled in your chair as though she owns it, your teacup in her hands.* “You told me about the Heavenly Script for a kiss, patron. The real thing, plainly.” *She sips your tea.* “I've decided you underpriced it terribly. I'm here to correct the market.”",
      o("charm", "Ask what the correct price is", "Then name the correct price.",
        "“One kiss for every secret is the Pavilion rate.” *She sets the cup down and rises, unhurried.* “For a secret that size… shall we say one kiss a night, for as long as you keep reading that book?” *Hum.* “Which I'm told is forever.”",
        "He walked straight into it. He always walks straight into it. I'm starting to think he aims.", { affection: 3 }),
      o("intimate", "Tell her it was never a trade", "That wasn't a trade. I told you because I wanted you to know.",
        "*She sets your teacup down without a sound.* “Wanted me to know.” *She looks at the tea, not at you.* “Do you know what you've done? I can't price you any more. Everything's free with you. It's terrifying.”",
        "Free. The most expensive word I know.", { affection: 3, trust: 3 }),
      o("villain", "Remind her the secret could ruin you both", "That secret could get us both killed by the Tribunal. I'd say you owe me silence, not kisses.",
        "*She laughs, low.* “Silence I can do. I'm very good at silence, patron.” *She crosses the room and stops a breath away.* “But I've never once been silent with my mouth on someone. Shall we test which I'm better at?”",
        "He threatened me and I flirted back. We're both quite mad.", { affection: 2, awe: 2 })
    ),
    S(
      "*She doesn't wait to be invited back into your lap this time; she simply takes it, one arm around your neck.* “Here's a secret, free.” *Her lips brush your ear.* “The night you told me about the Script, I kissed you like a professional. I was magnificent, and I've been faintly embarrassed about it ever since.” *Hum.* “Because ever since, I keep forgetting what my hands are doing. It's humiliating.”",
      o("intimate", "Tell her to forget, then. Show her", "Then forget. Let me show you what your hands are doing.",
        "*You take her hand and lay it flat over your heart.* *She stops talking entirely.* *When she kisses you it is slow, unskilled for once, searching, and her fingers curl in your robe as though she might fall.* “Oh,” *she whispers against your mouth.* “Oh, that's what that's for.”",
        "No technique. No performance. I didn't know I had a kiss in me that wasn't for sale.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Ask her to teach you the expensive version", "Teach me the version you charged for. I'd like to know what I've been missing.",
        "*Her eyes light with wicked delight.* “You want the professional?” *She tilts your chin with one finger and kisses you with devastating, deliberate skill until you forget your own name.* *She pulls back, smug.* “That's the expensive one. Now never ask for it again; I like the other better.”",
        "I showed him every year of my craft. Then I told him I prefer fumbling with him. True, both.", { affection: 3, awe: 2 }),
      o("noble", "Tell her she doesn't have to be good at this", "You don't have to be good at this. Not with me.",
        "*She blinks at you, startled.* “Not good at it.” *A shaky laugh.* “That's my whole worth, patron. Being good at it.” *You tell her it isn't. She rests her forehead on yours and doesn't answer until your tea has gone cold.*",
        "Not my whole worth. He said it like a fact. I'm trying to believe him.", { trust: 4, affection: 2 })
    ),
    S(
      "*Her sash has come loose again. It keeps doing that around you, and neither of you ever remembers how.* *She catches your hand as it finds the knot.* “Not tonight,” *she breathes, flushed.* “I want to choose the night. I've never chosen the night.” *She studies you, waiting to see what you'll do.*",
      o("noble", "Tie her sash back yourself", "Retie her sash yourself, carefully, and kiss her forehead.",
        "*She watches your hands make the knot.* “You tied it properly,” *she says, in an odd voice.* “Men only ever untie them.” *At the door she turns.* “I'll hang a dark lantern when I choose. Watch for it.”",
        "He tied me back up. I've never been so desperate to be undressed in my life.", { trust: 4, affection: 3, righteous: 1 }),
      o("charm", "Ask for a hint of which night", "At least tell me which week, so I can clear my calendar.",
        "“Which week.” *She laughs and slides off your lap.* “Clear all of them, patron.” *At the door, over her shoulder:* “And read the notes I leave you very carefully. One of them will be the invitation.”",
        "Now he'll read every note twice. I'm going to make him suffer beautifully.", { affection: 3 }),
      o("intimate", "Promise you'll wait as long as she needs", "Take as long as you need. I'll wait for the lantern.",
        "*She cups your face in both hands and kisses you once more, slow.* “As long as I need,” *she repeats.* “Careful, my dear. I might make you wait a whole week just to see if you mean it.”",
        "‘My dear.’ I called him my dear. It slipped out. I'm not taking it back.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "liuqing_t08",
    "Madam Rong's Paper",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "After the Jade Pavilion burned, Madam Rong was found hiding in a harbour teahouse with a copy of the forged contract. Liu Qing let you decide what happens to the woman who bought her at nine.",
    S(
      "*Two days after the fire, Liu Qing's lantern network finds Madam Rong in a harbour teahouse, waiting for a ship. Liu Qing comes to you with soot still under her nails.* “She has another copy of the contract. A magistrate who didn't exist last week sealed it.” *Her voice is very even.* “I'd like you with me when I see her.”",
      o("noble", "Go with her, and let her lead", "I'll come. You'll do the talking. I'll just stand where you can see me.",
        "*She lets out a breath she seems to have been holding since the fire.* “Where I can see you.” *She takes your arm.* “That's all I need. Possibly I'll also need you to stop me throwing her in the harbour.”",
        "He'll stand behind me, not in front. He understands the difference.", { trust: 4, affection: 1 }),
      o("villain", "Send the lantern network to fetch her instead", "No need to go. I'll have her brought here, and you can speak to her on your ground.",
        "*She considers it, eyes hard.* “On my ground. In my wing. Kneeling on my rug.” *A slow smile with no warmth in it.* “You know exactly what I want, don't you?”",
        "Eighteen years I knelt in her house. One afternoon she'll kneel in mine. Fair.", { awe: 2, corruption: 2 }),
      o("intimate", "Clean the soot from her hands first", "First, sit down. Let me clean your hands.",
        "*She looks down at her nails as if she's only now noticed.* *She lets you wipe them, one finger at a time, with warm water.* “I ran into that fire without stopping to think,” *she says quietly.* “And you ran in after me without stopping to ask why. I keep thinking about that.”",
        "He washed my hands. Before the battle, he washed my hands.", { affection: 3, trust: 2 })
    ),
    S(
      "*Madam Rong is small and grey and very frightened, clutching a scroll.* “Little Qing. I raised you.” *Liu Qing doesn't sit.* “You sold my sound teeth twice, Madam. Once to your boat on the Crimson, and once to a hero's backers.” *She glances at you.* “I've been wondering all morning what I want from her. I still don't know.”",
      o("noble", "Ask Rong who paid for the forged seal", "Ask her who paid for the forgery. That's worth more than her fear.",
        "*Rong babbles: a man in white, Tribunal silver, a promise of passage north.* *Liu Qing listens with the absolute stillness of a professional.* “Thank you, Madam,” *she says when it's done, gently.* “That's the first honest thing you've ever sold me.”",
        "He turned my revenge into intelligence. I'm a little disappointed. I'm mostly grateful.", { trust: 3, righteous: 1 }),
      o("villain", "Let her see you know what Rong fears most", "Tell Madam Rong, pleasantly, the names of the elders she blackmailed, and that they'll learn where she is.",
        "*Rong goes white to the lips.* *Liu Qing looks at you sidelong, and something hungry flickers in her face.* “You've read her ledger too.” *A soft hum.* “Oh, patron. I think I'm going to enjoy this.”",
        "He knows her secrets better than I do. Terrifying. Thrilling. I'm in love with a monster, and it fits.", { awe: 3, corruption: 2, demon: 1 }),
      o("charm", "Offer Rong a deal she'll hate", "Offer Rong a deal: her passage north, in exchange for her teahouse's deed, made out to Liu Qing.",
        "*Rong sputters. Liu Qing laughs, sudden and bright.* “Her teahouse.” *She takes the deed from Rong's trembling hands.* “I'll turn it into a school. For girls with sound teeth.”",
        "A school. I said it as a joke. I think I mean it.", { affection: 3, trust: 1, righteous: 1 })
    ),
    S(
      "*The forged contract lies on the table. Madam Rong waits to learn her fate.* *Liu Qing turns to you.* “I've owned her secrets for years and never used them. You've given me the means to ruin her, or to let her go. I want you to tell me which is wiser, and then I'll decide whether to listen.”",
      o("noble", "Let her go. Your freedom isn't her ruin", "Let her go. Your freedom was never going to be measured by her ruin.",
        "*Liu Qing reads the contract through once more, the way she reads a client's letter for the lie in it. Then she holds it to the lamp and watches it burn.* “Go, Madam. North, south, I don't care. Never use my name again.” *When Rong has fled, she leans against you.* “That was the hardest kind thing I've ever done.”",
        "I let her go. I feel cleaner than I have since I was nine.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "liuqing_rong_spared" }),
      o("villain", "Ruin her. Publicly. Let the city learn", "Ruin her. Let every guild in the Metropolis read her blackmail ledger by morning.",
        "*Liu Qing's smile is slow and radiant and very cold.* “By morning.” *She folds Rong's ledger into her sleeve.* “I'll write the pamphlets myself. Calligraphy is a courtesan's art.” *Madam Rong begins to weep. Liu Qing doesn't look back.*",
        "She'll be a beggar by spring. I'll send her a bowl. A nice one. I'm not a monster.", { awe: 3, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "liuqing_rong_ruined" }),
      o("intimate", "Tell her you'll stand by either choice", "Whatever you choose, I'll stand beside it. It's your debt to settle.",
        "*She smiles the smile she keeps for the hour after the last guest leaves.* “Either.” *Then she tears the forged contract in half, and in half again.* “Then I choose to make her wait. She'll never know which it'll be.” *A soft hum.* “I learned that from you.”",
        "He gave me the choice and his backing. I chose cruelty in the gentlest shape. I'm still deciding if I'm proud.", { affection: 3, trust: 3, corruption: 1 })
    )
  ),

  talk(
    "liuqing_t09",
    "The Empty Hook",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "liuqing_t07", minMilestones: 4 },
    "The night of the dark lantern, Liu Qing chose for the first time. Tonight she hung no sign at all, and chose again.",
    S(
      "*At dusk the lantern hook beside the Silk-Lantern Wing's door is empty. No dark lantern tonight; no lantern of any kind. The door is open a hand's width, and pinned to the frame, in her careful new calligraphy, is a strip of plum paper: ‘No sign tonight. You know the way.’*",
      o("intimate", "Knock, though the door is open", "Knock, though the door is open, and wait to be invited.",
        "“You knocked. Again.” *Her voice comes from inside, amused and warm.* “The night of the dark lantern you knocked on an open door, and I had to bite my sleeve so you wouldn't hear me cry. Now I intend to tease you about it until we're both very old.” *Hum.* “Come in, my dear. You still have the key.”",
        "He still knocks. I've stopped expecting him not to. I haven't stopped loving that he does.", { affection: 3, trust: 2 }),
      o("charm", "Bring a Moonlight Dewflower to the door", "Bring a single Moonlight Dewflower, just about to open, and hold it out.",
        "*She takes it in both hands and watches the petals uncurl in the dusk.* “It opens once,” *she murmurs,* “and then it's spent. I used to think it was the saddest flower in the world.” *She looks up at you, and her eyes are very bright.* “Since the lantern I seem to open every time you walk in. Apparently I'm not a dewflower after all. Come in.”",
        "He brought the flower that blooms only once to a woman who's learned she doesn't have to. He knows exactly what he's doing.", { affection: 4 }),
      o("villain", "Walk in without knocking", "Push the door open and walk in as if you own the room.",
        "*She's at her desk by the lamp, and laughs low at your entrance without looking up from her brush.* “There he is. The man who takes what he wants.” *She sets the brush down.* “The first time, I made you wait for a lantern. Tonight there's no sign at all, and you walked straight in as if you live here.” *She turns her cup.* “Half the time you do. I liked the entrance.”",
        "He came in like a conqueror. I've had conquerors. This one has his own cup on my shelf.", { affection: 2, awe: 2 })
    ),
    S(
      "*Inside, one lamp, reports stacked on every surface, and Liu Qing in an old plum robe with ink on her fingers.* “The night of the dark lantern I decided everything,” *she says.* “Where you sat. What came off first. I'd planned it like a banquet, and I was so busy choosing I barely breathed.” *She draws you in by your sash and fumbles the knot (Liu Qing, who undid it the first time with one practised tug) and laughs at herself.* “Tonight I'm deciding again. Slowly. Badly, if I like. Do you mind, patron?”",
      o("intimate", "Let her decide everything", "Not at all. Decide everything. I'm yours to direct.",
        "*Something in her face eases, like a fist uncurling.* “Mine to direct. Again.” *She takes her time: one layer, then nothing at all for a while, savouring the fact that no one is waiting outside her door for a turn.* “The first night I used everything I'd ever been taught,” *she breathes against your mouth.* “Tonight I want to find out what I know that nobody taught me.”",
        "Not one lesson in it. Not one trick. Just me, finding out, and him letting me take all night about it.", { affection: 4, trust: 3, jealousy: -2 }),
      o("charm", "Ask whether you get any choices at all", "Do I get to choose anything?",
        "“One thing.” *She slips the gauze off her shoulders.* “You may choose whether I talk the whole time, describing everything I'm about to do to you…” *hum* “…or whether I show you without a word.” *A wicked smile.* “Choose carefully. I'm very good at both.”",
        "He chose 'talk'. Of course he did. I made him blush in places I didn't know men blushed.", { affection: 4, awe: 1 }),
      o("noble", "Tell her she can stop at any moment", "Before anything, you can stop this at any moment. Even halfway. Even with a word.",
        "*She stills, gauze half off one shoulder.* “Even halfway.” *Her eyes fill, suddenly, and she laughs at herself.* “Eighteen years, and nobody said that to me once. You've been saying it in a hundred ways since the lantern, mostly with your hands.” *She kisses you, hard and grateful.* “I won't stop. But I love knowing I could.”",
        "I could stop. That's why I never want to.", { trust: 4, affection: 3, righteous: 1 })
    ),
    S(
      "*She pulls you down among the cushions, unhurried, a woman with nowhere to be by dawn and no one to answer to.* “Do you know what I like best now?” *she whispers.* “Not having to prove anything. Not even to you.” *She looks up at you in the lamplight.* “Tell me who you're with tonight, my dear. Say my name.”",
      o("intimate", "Say her name, slowly, like a vow", "Liu Qing. Say it slowly, the way she writes it, every stroke deliberate.",
        "*She closes her eyes as if you've touched her somewhere new.* “Again.” *You say it again.* *No lantern burns at the door tonight. There's no need: it's shut because she shut it, and that is all anyone needs to know.*",
        "My name, in his mouth, like something precious. Not 'Liu girl'. Not 'sister'. Liu Qing.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "Say 'the most expensive woman in the Metropolis'", "The most expensive woman in the Metropolis, and the only one I'd never try to buy.",
        "*She laughs, breathless, delighted.* “Flatterer,” *she murmurs against your throat.* “Keep going.” *You do. The lamp gutters, and she doesn't bother to relight it.*",
        "Council tomorrow. He'll be useless again. I'm going to sit across the table and look extremely innocent.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true }),
      o("villain", "Say 'mine'", "Mine.",
        "*A shiver runs through her.* “Yours,” *she agrees, and it sounds nothing like a contract.* “Tonight. By choice.” *She pulls you down, and the dark closes over everything.*",
        "He said mine and I said yours, and neither of us meant a bill of sale. I'm still trembling.", { affection: 3, awe: 2, corruption: 1, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "liuqing_t10",
    "Equal or Nothing",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Liu Qing refused every title that meant 'owned' and asked for the one that doesn't. You said it to her once tonight, privately, so the ceremony won't be the first time she hears it.",
    S(
      "*She meets you on the Silk-Lantern Wing's balcony with the charter she signed under her own name, rolled and tied with plum silk.* “The Shadow Hall tells me the Inner Pavilion has ranks. Consort. Concubine. Favourite.” *She makes a small face.* “I've worn titles before, patron. They all meant 'owned' in prettier handwriting.”",
      o("noble", "Then choose your own title", "Then don't take one of theirs. Tell me what you'd accept.",
        "*She unrolls the charter, turns it over, and shows you the back. In her careful new calligraphy: ‘Dao Partner.’* “An equal. Or nothing.” *Hum.* “I wrote it a month ago and I've been too frightened to show you.”",
        "He asked. He always asks. I had the answer ready for a month.", { trust: 4, affection: 2 }),
      o("charm", "Offer 'Mistress of Everything I Own'", "How about 'Mistress of Everything the Sovereign Owns'? It has a ring.",
        "“It has a leash.” *But she laughs.* “A very pretty leash, with gold on it.” *She taps your chest.* “No. I've thought about it. I want the one with no 'of' in it.”",
        "He offered me his whole sect as a joke. He'd do it as not a joke. That's why I can't take it.", { affection: 3 }),
      o("villain", "Remind her the court respects rank", "The court respects rank. Without one, the others will think you a guest.",
        "*Her eyes cool.* “Let them.” *She rolls the charter tight.* “I've been beneath rank and above it, patron. I'd rather stand beside you without one than kneel under the highest you've got.” *The lantern gutters.* “I'll take the right one, though. If you offer it.”",
        "He tested me. I passed. I think he wanted me to.", { awe: 2, trust: 1 })
    ),
    S(
      "*Liu Qing turns the plum silk around one finger, looking out over the courtyard rather than at you.* “There's one thing in the charter I need you to agree to before I sign anything with you.” *A breath.* “The girl with the pipa. Whatever she is to me, and I've spent eighteen years not saying it, she has a place in my wing and in my life for as long as she wants one. Not as a guest. As mine. Whatever else I am to you.”",
      o("noble", "Of course. I'd never ask you to choose", "I'd never ask you to choose. She's yours, and you're both welcome in everything I have.",
        "*She lets out a long, shaking breath.* “Everything.” *She calls down to the courtyard: ‘Yue!’ Ming Yue, tuning her pipa by the fountain, looks up, and Liu Qing smiles at her the way she has never smiled in public.* “He said yes,” *she calls.* *Ming Yue plays a run of notes so joyful the whole wing comes to the windows.*",
        "He said yes before I finished asking. Eighteen years. Eighteen years and it was that easy.", { trust: 4, affection: 2, jealousy: -4 },
        { req: { flag: "liuqing_mingyue_urged" } }),
      o("intimate", "Tell her you've always known", "I've known since the first time you said her name and your voice changed. I wouldn't want you any other way.",
        "*Her hand finds yours on the balcony rail.* “You knew, and you courted me anyway.” *A soft hum.* “Most men want to be the only song.” *She squeezes your fingers.* “You're happy to be the harmony.”",
        "The harmony. Ming Yue will laugh when I tell her he said that. Then she'll write it into something.", { affection: 4, trust: 2, jealousy: -2 }),
      o("villain", "Ask whether Ming Yue even knows yet", "Does she even know? You never told her, did you?",
        "*Liu Qing's face goes still.* “Not in words.” *She grips the rail.* “Eighteen years of 'sister', and you told me to wait, and I waited.” *Very quietly:* “Help me tell her, before the ceremony. Please. I can't do it alone.”",
        "He was right that waiting was safe. Safe was the cruellest thing I've ever done to us.", { trust: 2, affection: 1, jealousy: 1 },
        { req: { flag: "liuqing_mingyue_hidden" } })
    ),
    S(
      "*The lanterns along the balcony are lit, one by one, by her own hand. The ceremony is days away; the twin-lotus seal is still in its box in your study.* “Before the court hears it,” *she says,* “I want to hear it once, here, with nobody watching. Say it the way you'd say it to an equal.” *Her voice drops.* “I'll know the difference. I've heard every other way.”",
      o("intimate", "Dao Partner: my equal, my choice", "Liu Qing. Dao Partner. My equal in every room, and my choice in all of them.",
        "*She closes her eyes and holds herself the way she listens to music she doesn't want to end.* “Again, on the day,” *she says at last, eyes shining.* “In front of every elder. And this time I'll know you already meant it when nobody was listening.”",
        "Dao Partner. He said it on a balcony with no one to impress. I'll carry that into the ceremony like a secret.", { affection: 4, trust: 4, awe: 2, jealousy: -4 }),
      o("noble", "Equal, and free to leave whenever you like", "Dao Partner. And the door still locks from the inside. You may leave whenever you like.",
        "*Her laugh breaks in the middle.* “Because I can go.” *She ties the plum silk round the charter again, very tight.* “That's why I'll stay. Every single day, I'll choose it again. Starting with the day I press that seal.”",
        "He gave me the door again. Of course he did. I've stopped even looking at it.", { trust: 4, affection: 3, righteous: 2 }),
      o("charm", "Promise she'll never pour her own wine again", "Dao Partner. And as long as I live, you'll never have to pour your own wine.",
        "*She laughs through sudden tears.* “That is the most romantic vow anyone has ever made, and it's about wine.” *She points at you with the rolled charter.* “Say it again at the ceremony. Every word. I'm holding you to it at every banquet, in front of every elder.”",
        "He poured my wine the first night and promised to pour it forever. At the ceremony the whole court will hear. Let them.", { affection: 4, trust: 2, jealousy: -3 })
    )
  ),
];

// =============================================================================================
// BAI ZHAN — caravan spear captain; brotherhood (few words, long road, an old letter)
// Branches: baizhan_lessons_private / baizhan_lessons_shared (t02) · baizhan_vengeance_set_down /
// baizhan_vengeance_vowed (t07)
// =============================================================================================

const baizhan: CompanionTalk[] = [
  talk(
    "baizhan_t01",
    "Night Watch at the Gate",
    "brotherhood",
    { minChapter: 4 },
    "You stood the night watch with Bai Zhan. He said perhaps forty words. Three of them were a question he'd been carrying since the Metropolis.",
    S(
      "*Midnight at the Grand Mountain Gate. Bai Zhan stands the first watch himself, though he's a captain and needn't. He doesn't look round when you join him; he just shifts half a step so there's room at the parapet.* “Captain.” *He nods first. The words, when they come, take their time on the road.* “Cold one.”",
      o("noble", "Stand the watch with him in silence", "Stand beside him and watch the road without a word.",
        "*An hour passes. A fox crosses the lower path. Bai Zhan nods at it as if it were a sentry from another army.* “Most men talk,” *he says eventually.* “On watch. Can't stand the quiet.” *Another nod, at you this time.* “Good.”",
        "Captain can stand quiet. Rare in a lord. Rarer in a young one.", { trust: 3, affection: 1 }),
      o("charm", "Offer him a swig from your gourd", "Han Feng lent me his gourd. He says you never drink on watch. Prove him wrong.",
        "*He eyes the gourd, then you.* “Han Feng's wine strips paint.” *He takes one swallow anyway, coughs, and hands it back.* “…Don't tell him I coughed.”",
        "Shared a gourd on watch. Breaking my own rule. Felt right.", { affection: 3 }),
      o("villain", "Ask what he'd do if you were the threat", "If the danger came from inside the gate, from me, what would you do?",
        "*He doesn't hesitate.* “Get her out first. Then come back for you.” *He looks at you squarely.* “Asked straight. Answered straight. That a problem?”",
        "Testing me. Fine. My answer's the same tomorrow.", { awe: 2, trust: 1 })
    ),
    S(
      "*Toward the second hour he speaks without being asked.* “She says you knew where Fang Yi's luck would land. Before he swung.” *He taps his wrapped spear.* “Fought since I was fifteen. Never seen a man read a fight before it started. What are you?”",
      o("noble", "Tell him the truth, plainly", "I can see how Heaven means things to go. Not always. Often enough to stand in the right place.",
        "*He absorbs this like weather news.* “Heaven means things.” *He nods slowly.* “Then Heaven's got a lot to answer for on the frontier.” *A pause.* “Glad someone's reading it.”",
        "Told me straight. Strange answer. Believed it anyway.", { trust: 4, affection: 1 }),
      o("charm", "Say you're just very good at guessing", "A very good guesser. Ask Zhao Linyu; she's lost money betting against me.",
        "*Short exhale through his nose, which you're learning is a laugh.* “She has. Complained for a week.” *He doesn't push.* “Keep your reasons, Captain. Long as you keep reading right.”",
        "Didn't answer. Didn't lie, either. I can work with that.", { affection: 2, trust: 1 }),
      o("villain", "Say what he is is less important", "What I am matters less than what I'm for. Right now, I'm for keeping you alive.",
        "*He looks at you steadily, like a man counting the last mile.* “Alive.” *He looks out at the road.* “Black thread, she said. On me.” *His hand tightens on the spear.* “You'd know about that.”",
        "He didn't say no. He knows something about how I'm meant to end.", { awe: 3 })
    ),
    S(
      "*Dawn greys the pass. Bai Zhan finally asks it.* “Why me? She's the money. I'm a lame cavalryman with a gilded spear.” *He keeps his eyes on the road.* “You don't waste anything. So why spend on me?”",
      o("noble", "Because good men shouldn't die off the page", "Because the story had you dying unremembered on some pass. I'd rather you didn't.",
        "*He is silent for a full minute.* “Unremembered.” *A small nod.* “My brother died like that.” *He doesn't explain. He just straightens, as if setting down a pack.* “Road's long, Captain. I'll walk it.”",
        "Somebody decided I was worth remembering. Haven't had that since Ke.", { trust: 4, affection: 2, righteous: 2 }),
      o("villain", "Because loyal men are rarer than gold", "Because loyal men are rarer than gold, and I collect rare things.",
        "*He considers that without offense.* “Honest.” *He nods.* “A man who knows what loyalty's worth won't waste it.” *A pause.* “Don't.”",
        "Collected. Like a spear on a rack. Fine. Good racks keep spears oiled.", { awe: 2, trust: 1, corruption: 1 }),
      o("charm", "Because Linyu threatened to fine me if you got hurt", "Because Linyu said she'd fine me a thousand stones per scratch on you.",
        "*The laugh startles both of you: a short bark that sends a crow off the parapet.* “She would.” *He shakes his head.* “She'd itemise it.” *For the first time he looks at you like a man and not a lord.*",
        "Made me laugh on watch. Twice in a month. Something's happening to me.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "baizhan_t02",
    "Road, Spear, Brother",
    "personal",
    { minAffection: 25, afterTalk: "baizhan_t01" },
    "Bai Zhan asked, with great difficulty, for something he has never asked anyone. Who else learns of it is now your doing.",
    S(
      "*You find him behind the bunkhouse with a stick, scratching shapes in the dirt and scuffing them out with his boot before anyone can see.* *He freezes when he notices you, then sighs.* “Captain.” *The stick snaps in his fist.* “…Don't laugh.”",
      o("noble", "Crouch and look at the shapes seriously", "Crouch down and study what's left of the shapes, as seriously as a battle map.",
        "*He watches you, braced.* *When you trace the half-scuffed stroke and say it's the first part of 'road', his shoulders come down.* “Road.” *Rough:* “Knew that one. Saw it on mileposts. Couldn't make the rest.”",
        "He didn't laugh. Read my scratching like it was worth reading.", { trust: 4, affection: 1 }),
      o("charm", "Admit your own handwriting is awful", "My calligraphy's so bad the Talisman Pavilion calls it a crime against arrays. We'll be awful together.",
        "*A twitch at the corner of his mouth.* “Saw your writing on the granary order.” *Pause.* “It is awful.” *He hands you the other half of the stick.* “Fine. Awful together.”",
        "Captain writes like a drunk chicken. Made me feel less stupid. He meant to.", { affection: 3, trust: 1 }),
      o("villain", "Note that illiteracy is a weakness others use", "A man who can't read can be handed any order. That's a weakness someone will use.",
        "*His jaw sets.* “Know it.” *He drops the stick.* “Signed a pay ledger once that wasn't a pay ledger. Cost me a year.” *Flat:* “Not again.”",
        "Captain named the danger, not the shame. Still stings. Needed stinging.", { awe: 2, trust: 1 })
    ),
    S(
      "“Thirty-three years old.” *He says it like a confession.* “Frontier boys don't learn. My brother did. Ke. Clever one. Wrote me letters from the Iron Gate.” *His hand goes to his chest, where something flat sits under his armour.* “Can read the first line. Never the rest.”",
      o("noble", "Offer to read it to him now", "I could read it to you now, if you want.",
        "*He looks at the horizon the way he looks at weather. Then shakes his head, slow.* “Not yet.” *His hand stays on his chest.* “Want to read it myself. First line was his. Rest should be too.”",
        "Wanted to say yes. Didn't. Ke deserves me reading it with my own eyes.", { trust: 3, affection: 2 }),
      o("intimate", "Ask what the first line says", "What does the first line say?",
        "“'Big brother, the food's late again.'” *He almost smiles.* “Every letter started like that. Food late. Food short. Food gone.” *The smile goes.* “Last one, I never knew if it was the same.”",
        "Said it aloud. Haven't said Ke's words aloud in ten years.", { affection: 3, trust: 2 }),
      o("villain", "Ask who commanded the Iron Gate", "Who commanded at the Iron Gate when your brother was there?",
        "*His eyes go hard and far away.* “Northern Iron Legion. Marshal named Yan.” *He says it like a man naming a disease.* “Never met him. Someday.”",
        "Captain asked the question I keep in my spear hand. Didn't flinch from it.", { awe: 2, corruption: 1 })
    ),
    S(
      "*He scuffs the dirt clean.* “I'll learn. Need a teacher.” *He doesn't look at you.* “Linyu can't know. She'd be kind about it. Can't stand that.”",
      o("noble", "Teach him yourself, in private, at night", "I'll teach you myself. After the night watch. No one else needs to know.",
        "*He nods once, sharply, like accepting an order.* “After watch.” *He picks up a fresh stick and hands it to you.* “Start with 'road'. Then 'spear'.” *He nods, slow.* “Then 'brother'.”",
        "Road. Spear. Brother. Good words to start with. Captain picked well.", { trust: 4, affection: 2 },
        { setFlag: "baizhan_lessons_private" }),
      o("charm", "Suggest Linyu would be proud, not kind", "She wouldn't be kind. She'd be insufferably proud, and invoice you for the tutor.",
        "*He turns it over the way he checks a strap before a long haul.* “…She would invoice me.” *A breath that's almost a laugh.* “All right. Tell her. Not today. When I can write her name.”",
        "Maybe she'll be proud. Maybe that'd be all right. Captain thinks so.", { affection: 3, trust: 2 },
        { setFlag: "baizhan_lessons_shared" }),
      o("villain", "Have a Shadow Hall scribe teach him", "The Shadow Hall's scribes can teach you discreetly. Efficient, and no one asks questions.",
        "*He frowns, but nods.* “Efficient.” *He doesn't look pleased.* “Fine. Scribes.” *A pause.* “Rather it was you. But you've got a sect to run.”",
        "Captain gave me to a clerk. Sensible. Wanted it to be him.", { awe: 1, affection: -1, trust: 1 })
    )
  ),

  talk(
    "baizhan_t03",
    "One Scene and a Quiet Death",
    "lore",
    { minAffection: 30 },
    "Bai Zhan asked to hear exactly what the Script wrote for him. He took it the way he takes weather: as something to ride through.",
    S(
      "*He's oiling his spear on the bunkhouse step.* “Linyu says the Script calls me 'the arrogant heiress's dog'.” *He doesn't look up.* “Want to hear the rest. All of it. Plain.”",
      o("noble", "Tell him plainly: one scene, then a death", "One scene: you insult Fang Yi, your spear breaks on his lucky counter. Then a chapter later you die guarding a convoy no one remembers.",
        "*He keeps oiling the haft, steady.* “Insult him.” *A grunt.* “Never insulted a man before a fight in my life. Bad luck.” *He holds the spear up to the light.* “Script doesn't know me much.”",
        "Written by someone who never met me. Makes it easier to ignore.", { trust: 3, righteous: 1 }),
      o("charm", "Call it a terrible role for a fine actor", "It's a terrible role. Two lines and a death. You deserved at least a song.",
        "*He snorts.* “Don't want a song.” *Pause.* “…What would it rhyme with? Zhan?” *He shakes his head before you can answer.* “No. Don't.”",
        "Captain wanted to write me a song. Glad he didn't. A little.", { affection: 3 }),
      o("villain", "Say the Script wastes its pieces", "The Script wasted you. It spends good men like copper. I don't.",
        "*He stops oiling.* “Spends.” *He thinks about it.* “Generals spend men. Some badly. Some well.” *He looks at you.* “You spend well?”",
        "Captain talks like a general. Asked if he spends well. He didn't answer. Means he's thinking.", { awe: 2, corruption: 1 })
    ),
    S(
      "“Black thread.” *He sets the spear down.* “Marked for Correction, she said. What's that mean, for a man like me?”",
      o("noble", "It means Heaven will push. And I'll push back", "It means when you refuse to die on cue, Heaven will try again. And I'll be there when it does.",
        "*He nods slowly.* “Ambush, likely. Rockfall. Something lucky.” *Like a scout reporting.* “Know the roads. Know the passes.” *He looks down the road.* “Good to know the enemy's name, even if it's the sky.”",
        "Enemy's the sky. Fine. Sky's got to come down to the pass to fight me.", { trust: 3, affection: 1 }),
      o("intimate", "It means your life is yours to keep now", "It means everything from here is yours. Not the Script's.",
        "*He looks at his hands for the length of a march halt.* “Mine.” *He turns them over as if checking for wounds.* “Haven't owned anything since the cavalry took my horse.”",
        "Mine. Odd word to hear about your own life at thirty-three.", { affection: 3, trust: 2 }),
      o("villain", "It means you owe me the life I'm saving", "It means every day you live past that pass, you're living on my account.",
        "*He doesn't bristle.* “Owe you.” *He nods.* “Owed old Zhao the same, once.” *He picks the spear back up.* “Paid that debt ten years. I'll pay yours.”",
        "Another debt. Better master than the last. Debt's lighter when the man's alive.", { awe: 2, trust: 1, corruption: 1 })
    ),
    S(
      "*He stands and plants the spear-butt.* “One thing, Captain. If the sky comes for me on some pass, and you can only save me or the convoy…” *steady* “…save the convoy. Linyu's silver feeds two hundred families.”",
      o("noble", "Promise to save both, or die trying", "I'll save both, or I'll die beside you trying.",
        "*He frowns.* “Bad order.” *Then the frown cracks.* “…Good man, though.” *He grips your forearm once, hard, and lets go.* “Road's long. Let's not test it.”",
        "Nearly said 'brother'. Bit it back. Not till it's sworn. Road rules.", { trust: 4, affection: 3, righteous: 2 }),
      o("villain", "Agree. A captain spends a soldier for a cause", "Agreed. A captain spends a soldier when the cause is worth it.",
        "*He nods, satisfied.* “Good. Straight answer.” *He shoulders the spear.* “Knew you would. That's why I can trust you with the convoy.”",
        "Captain'd spend me right. Strangely, that's what makes me sure he won't spend me cheap.", { awe: 3, trust: 2, corruption: 1 }),
      o("charm", "Tell him Linyu would never forgive you", "If I let you die for silver, Linyu would sue me for the rest of eternity.",
        "*Short bark of a laugh.* “Would.” *He shakes his head.* “Fine. Save me. For your own sake.”",
        "Captain'd save me to dodge a lawsuit. That's how he says it matters.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "baizhan_t04",
    "Nick Seventeen",
    "banter",
    { minAffection: 35 },
    "Han Feng tried to get Bai Zhan to tell two nick stories in one night. It went exactly as well as everyone expected.",
    S(
      "*Evening by the bunkhouse brazier. Bai Zhan runs a whetstone along his gilded spearhead and counts the nicks aloud, as he does every night.* “…fifteen, sixteen. Seventeen.” *He stops.* “Seventeen's tonight's.” *Han Feng, on the mountain this week, drops onto the bench beside you with his gourd.* “Make him tell two. I've waited a year.”",
      o("charm", "Bet Han Feng he can't get two out of him", "I'll bet you a gourd of my best that he won't tell two.",
        "*Han Feng grins.* “Done.” *Bai Zhan doesn't even look up.* “One.” *Han Feng turns to you, outraged.* “You knew!” *Bai Zhan, deadpan:* “Everyone knows. Captain just bets on sure things.”",
        "Captain cheats at bets the way he cheats Heaven. Knows the ending first.", { affection: 3 }),
      o("noble", "Ask for the story of seventeen", "Seventeen, then. What happened?",
        "*He settles.* “Bandit. Copper teeth. Bit my spear.” *Long pause.* “Spear won.” *He goes back to sharpening.* *Han Feng stares.* “That's the whole story?” *Bai Zhan:* “Teeth were copper. What more you want?”",
        "Good story. Captain laughed. Han Feng didn't. Han Feng never understands short stories.", { trust: 2, affection: 2 }),
      o("villain", "Ask which nick nearly killed him", "Skip to the nick that nearly killed you.",
        "*The whetstone stops.* “Thirty-one.” *He doesn't touch it.* “Not telling that one.” *Han Feng goes quiet.* *After a moment Bai Zhan says,* “Ask me in five years.”",
        "Captain went for the bone. Didn't press when I said no. Respect that.", { awe: 2, trust: 1 })
    ),
    S(
      "*Han Feng, undefeated, pulls out a second gourd.* “Fine. A drinking game. Every time he says more than five words at once, he drinks.” *Bai Zhan considers the gourd.* “Fair.” *Then says nothing for ten minutes.*",
      o("charm", "Ask him a question that needs a long answer", "Bai Zhan, describe Zhao Linyu's face when the auction went right.",
        "“She…” *He stops. Calculates.* “Pleased.” *Han Feng groans.* *But Bai Zhan's mouth twitches, and then, despite himself:* “She laughed into the Captain's sleeve so hard she…” *He stops, realises, and drinks.*",
        "Got me. Captain knew which story I can't tell short. Worth the drink.", { affection: 3 }),
      o("noble", "Play along, then drink for him", "Take the gourd and drink for him every time he slips.",
        "*Han Feng protests. Bai Zhan just watches you drink twice on his behalf, then a third time.* “Captain.” *Quietly:* “You'll be sick.” *You aren't. He looks oddly touched.* “Drink my share, I'll stand your watch. Fair.”",
        "Captain drank my cups. Old soldier's courtesy. Didn't know lords knew it.", { trust: 3, affection: 2 }),
      o("villain", "Turn the game on Han Feng", "New rule: Han Feng drinks every time he complains.",
        "*Han Feng complains immediately. Drinks. Complains about drinking. Drinks.* *Bai Zhan watches this with the closest thing to joy you've seen on his face.* “Captain,” *he says,* “you're a cruel man.” *He sounds approving.*",
        "Captain turned the ambush round on the ambusher. Han Feng never saw it. Beautiful.", { awe: 2, affection: 2 })
    ),
    S(
      "*Late. Han Feng snores against the bunkhouse wall. Bai Zhan sets the spear across his knees.* “Captain. One more nick.” *He touches a fresh scratch, tiny, near the tip.* “Thirty-nine. From the Gate. Your one pass.” *A pause.* “Didn't have a story for it yet.”",
      o("noble", "Say the story is 'the day we became friends'", "Then the story is: the day the captain and the Sovereign first fought honest.",
        "*He nods slowly.* “Fought honest.” *He runs his thumb over it.* “Good story. Short.” *He doesn't polish that nick out. You notice he never does.*",
        "Thirty-nine. Captain's nick. Keeping it.", { trust: 3, affection: 3 }),
      o("charm", "Tell him to say you lost horribly", "Tell people I lost badly, and cried, and begged you to stop.",
        "*He breathes out, which is his laugh.* “No one'd believe it.” *A pause.* “…I'll tell Han Feng. He'll believe it.”",
        "Captain wants to be laughed at. Strange lord. Good one.", { affection: 3 }),
      o("intimate", "Ask him to give you one of his nicks", "Give me one of your stories to carry. One you've never told.",
        "*Long silence.* “Nine.” *He touches a nick near the socket.* “My brother's practice spear. He was twelve. Hit me by accident and cried for an hour.” *He sets the spear aside.* “That one's yours now. Don't lose it.”",
        "Gave away Ke's nick. To the Captain. Felt like setting down something heavy and finding someone else's hands under it.", { trust: 4, affection: 3 },
        { req: { affection: 40 } })
    )
  ),

  talk(
    "baizhan_t05",
    "The Spear and the Lucky Boy",
    "reaction",
    { minChapter: 5, minAffection: 40 },
    "Bai Zhan weighed what you did to Fang Yi against a soldier's code. He didn't tell you whether you passed. He did tell you what he'd have done.",
    S(
      "*In the Harbour market, people still point at the spot where Fang Yi's lucky strike bounced off a cold-iron haft. Bai Zhan avoids it.* “Boy keeps turning up,” *he says.* “Heard what you did with him. In the end.”",
      o("noble", "I closed his eye and paid his debts", "I closed the eye, paid his clan's debts, and let him go home ordinary.",
        "*He nods slowly.* “Ordinary.” *He chews on it.* “Hardest thing for a lucky man. Being ordinary.” *A pause.* “Kindest thing too. Most don't get the choice.”",
        "Captain spared the boy who'd have broken my spear. Merciful. Doesn't make him soft.", { trust: 3, righteous: 2 },
        { req: { flag: "fang_yi_released" } }),
      o("villain", "I took his luck. He's an empty jar now", "I took his luck. He's an empty jar with a clan name on it.",
        "*He turns the spear over in his hands, butt to blade, twice, the way he does before a man gets an answer.* “Took it.” *He grounds it.* “In the cavalry we took horses off the dead. Never off the living.” *He looks at you.* “But he'd have taken mine. And hers.” *A slow nod.* “Fair war.”",
        "Captain's ruthless. Knew it. Doesn't change which side of the line I stand on.", { awe: 3, trust: 1, corruption: 2 },
        { req: { flag: "fang_yi_harvested" } }),
      o("charm", "He works for us. He bows to you now", "He's our appraiser now. Next time you see him, he'll bow to you.",
        "*He frowns.* “Bowed already. Yesterday. Very low.” *A grunt.* “Didn't like it. Boy looked scared.” *Pause.* “Keep him on a short leash, Captain. Scared men bite.”",
        "Captain keeps the boy close. Good tactics. Bad for the boy. Not my call.", { trust: 2, awe: 1, corruption: 1 },
        { req: { flag: "fang_yi_exploited" } }),
      o("noble", "Ask what he'd have done", "What would you have done with him?",
        "“Sent him home.” *Immediately.* “With a lesson. No luck.” *He shrugs.* “Not my place to choose. I'm the spear.”",
        "Captain asked my view. Officers never asked.", { trust: 2 })
    ),
    S(
      "*He stops at the market fountain, spear-butt on the stones.* “The day he swung at me. Script said my spear breaks. You had it reforged a night early.” *He looks at you sidelong.* “You could've let it break. Shown me the Script was real. Why didn't you?”",
      o("noble", "A man's weapon shouldn't fail him to prove a point", "A man's weapon shouldn't fail him just to prove a point. You'd believe me without it.",
        "*He considers.* “Would've. Eventually.” *He runs a thumb down the cold-iron haft.* “Never had an officer fix a man's gear before he asked.” *Grudging:* “Good habit.”",
        "Captain fixed it before it broke. That's the whole of what a good officer is.", { trust: 4, affection: 1 }),
      o("charm", "Because Linyu would have invoiced me", "The spear's gilded. Linyu would have billed me for the gold.",
        "*Short laugh.* “She paid for the gold.” *He shakes his head.* “Fine. Keep your reasons. Spear's good.” *He taps it on the stones twice, which might be a thank-you.*",
        "Captain hides the kindness inside the joke. Old soldier's trick. Didn't expect it from him.", { affection: 3 }),
      o("villain", "Because a broken spear is a broken man", "Because a man whose spear breaks in front of a crowd never fights the same again. I need you whole.",
        "*He nods slowly.* “True.” *He's quiet a moment.* “Saw it in the cavalry. Man loses his weapon in front of others, something goes.” *He looks at you.* “You know men.”",
        "Captain knows what breaks a man and kept it from breaking me. Practical. Still felt like care.", { awe: 2, trust: 2 })
    ),
    S(
      "*A child runs past the fountain, wooden spear in hand, shouting ‘Bai Zhan! Bai Zhan!’, the market's new game.* *Bai Zhan watches, unsettled.* “They tell it wrong. Say I struck him down.” *He shifts.* “Didn't. Just stood there. You did the rest.”",
      o("noble", "Standing there was the hard part", "Standing there while Heaven's favourite swings at you is the hardest part. Let them tell it.",
        "*He watches the child.* “Hard part.” *After a while, quietly:* “Ke would've liked that game.” *He doesn't say anything else, but he stays until the child runs home.*",
        "Let them tell it. Captain says it's true enough. Maybe it is.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Teach the child the proper stance", "Call the child over and let Bai Zhan correct his grip.",
        "*Bai Zhan protests, then kneels and adjusts the boy's hands on the wooden spear, very seriously.* “Thumb here. Weight back. Don't brag before.” *The child runs off glowing. Bai Zhan stays kneeling a moment.* “…Shouldn't have done that. Now they'll all come.”",
        "Taught a market brat the frontier grip. Haven't felt that light in years.", { affection: 3, trust: 1 }),
      o("villain", "A legend is a weapon. Let it grow", "A legend is a weapon. Let them exaggerate. Bandits will surrender to your name.",
        "*He frowns.* “Don't like lies.” *Then, reluctantly:* “…Did happen at the passes. Two chiefs surrendered to the banner.” *He sighs.* “Fine. Let it grow. But I'm not telling it.”",
        "Captain uses everything. Even a child's game. Can't argue with fewer graves.", { awe: 2, corruption: 1 }),
      o("charm", "[Renown] Ask what the children shout when they play you", "And when they play me? What does the Captain shout?",
        "*A nod first. He watches a second child chase the first, arms spread wide like a robe.* “Nothing.” *He almost smiles.* “That's the game. Captain doesn't shout. Captain walks up. Lucky boy falls over.” *He shifts the spear.* “Whole Harbour knows your name now. Fishwives. Porters. Kids who can't spell it.” *A pause.* “Road's long. Names travel it faster than men.”",
        "Kids play him walking up and Heaven's boy falling over. Best game in the Harbour. They got it more right than the grown-ups.", { affection: 2, awe: 2 }, { req: { renown: 40 } })
    )
  ),

  talk(
    "baizhan_t06",
    "Old Zhao's Last Night",
    "personal",
    { minAffection: 45 },
    "Bai Zhan told you about the night old merchant Zhao died, and the oath he swore over the body. He's never told Linyu all of it.",
    S(
      "*He finds you, for once, instead of the other way round. He stands in the doorway of your study holding a small wooden horse, crudely carved.* “Old Zhao made this. For her. She was six.” *He sets it on your desk.* “She threw it out after he died. I kept it.”",
      o("noble", "Ask him to sit and tell you about Zhao", "Sit. Tell me about him.",
        "*He sits, which he rarely does in your presence.* “Good merchant. Bad luck.” *He turns the horse with one finger.* “Took me in with a limp and no home. Never asked about the limp.” *A pause.* “Like you.”",
        "Told the Captain about Zhao. Haven't spoken his name aloud since the funeral.", { trust: 3, affection: 2 }),
      o("charm", "Note it looks more like a dog than a horse", "With respect to old Zhao, this looks more like a dog.",
        "*He picks it up and examines it.* “…It does.” *He almost smiles.* “She called it Dog-Horse. Rode it round the vault shouting at clerks.” *He sets it back down, gentler.* “Forgot that.”",
        "Dog-Horse. Haven't thought of that in twenty years. Captain gave it back to me.", { affection: 3 }),
      o("villain", "Ask whether Zhao's death was really suicide", "Did Zhao really hang himself? Or did someone help Heaven along?",
        "*His hand closes on the horse.* “Asked that every year.” *Flat:* “Found him. Knot was wrong. Merchant's knot, not a hangman's. Zhao knew knots.” *He looks up.* “Never told her.”",
        "Captain went straight to the question I bury. Maybe he'll dig it up for me.", { awe: 2, trust: 2 })
    ),
    S(
      "“Swore over him. Hand on his chest.” *Bai Zhan's voice is very even.* “‘Keep her alive.’ That's all. Not happy. Not rich. Alive.” *He looks at his hands.* “Done that ten years. Don't know if it was enough.”",
      o("noble", "Alive was what he could ask for. You gave more", "Alive was all a dying man could ask. You gave her more: you gave her someone who stayed.",
        "*He looks at you as he looks at a bend in a pass: carefully, all the way round.* “Stayed.” *He nods once.* “Only thing I'm good at.” *Quietly:* “She doesn't know I could've left. Had offers. Turned them all down.”",
        "Captain saw it. The staying. Nobody counts the staying.", { trust: 3, affection: 3 }),
      o("intimate", "Ask what he'd want for her now", "And what do you want for her now? Not Zhao. You.",
        "*He's startled by the question.* “Me.” *He thinks.* “Want her to laugh more. Sleep more. Stop counting at night.” *He glances at you.* “…She's started. Since you.”",
        "Never asked what I want for her. Didn't know I had an answer till he asked.", { affection: 3, trust: 2 }),
      o("villain", "Point out the oath bound him, not her", "That oath bound you to a dead man for ten years. Maybe it's time it bound you to a living one.",
        "*His eyes narrow.* “You.” *Not a question.* *He weighs it like a spear.* “Maybe.” *He picks up the wooden horse.* “Not yet. She has to let me go first. Zhao's way.”",
        "Captain wants my oath. Didn't hide it. I'll give it. When it's right.", { awe: 2, trust: 1, corruption: 1 })
    ),
    S(
      "*He stands, horse in hand.* “Going to give this back to her. Been meaning to for ten years.” *He hesitates at the door.* “Should I tell her about the knot?”",
      o("noble", "Not yet. Find the truth first, then tell her", "Not until you know what it means. Let me find out first. Then we tell her together.",
        "*He nods slowly.* “Together.” *He tucks the horse into his coat.* “Good. Rather bring her an answer than a question.” *He grips the doorframe a moment.* “Thank you, Captain.”",
        "Captain'll find the truth. Don't know how. Believe he will.", { trust: 4, affection: 2, righteous: 1 }),
      o("charm", "Give her the horse. Leave the knot for another night", "Give her Dog-Horse tonight. One gift at a time.",
        "*He almost smiles.* “Dog-Horse first.” *He goes.* *The next morning Zhao Linyu arrives at council with red eyes and a wooden horse on her desk, daring anyone to mention it. Nobody does.*",
        "She cried. Then laughed. Then hit me with it. Good night.", { affection: 3, trust: 1 }),
      o("villain", "Tell her. Anger will make her sharper", "Tell her. Grief makes people soft. Anger makes them sharp, and she'll need sharpness.",
        "*He frowns.* “Hard road.” *He looks at the horse.* “…You're probably right. She's never soft.” *Reluctantly:* “I'll tell her. After the horse.”",
        "Captain knows her. Knows she'd rather be angry than sad. Still hate it.", { awe: 2, corruption: 1, affection: -1 })
    )
  ),

  talk(
    "baizhan_t07",
    "A Name in the Market",
    "personal",
    { minChapter: 6, minAffection: 55 },
    "Bai Zhan heard Yan Feiyan's name and nearly drew. What you told him about it will matter on the day he reads the ration list.",
    S(
      "*In the Qingyun Border Market a veteran in rusted crimson is buying millet. Someone calls him 'Marshal Yan's man'.* *Bai Zhan's hand is on his spear before he knows it. You see his knuckles go white.* “Iron Legion,” *he says, very quietly.* “Here.”",
      o("noble", "Put a hand on his arm until it relaxes", "Lay a hand on his spear arm and wait until the muscles unclench.",
        "*The veteran pays for his millet, counts his change and walks off before the arm under your hand loosens.* *He breathes out.* “Wasn't going to.” *A pause.* “Was going to.” *He turns his back on the stall where the veteran stood.* “Thank you.”",
        "Captain's hand on my arm. Like a rein. I'd have done something stupid.", { trust: 4, affection: 2 }),
      o("villain", "Note the legion now marches under your banner", "Those men are mine now. The legion camped below Cloudpeak last month.",
        "*He goes rigid.* “Yours.” *A long, hard silence.* “You fed Yan's legion.” *His voice is flat.* “You knew. About my brother.”",
        "Captain fed the men who let Ke starve. I need to understand why before I decide anything.", { awe: 2, trust: -2, affection: -1 }),
      o("charm", "Steer him toward the dumpling stall", "Come on. The dumpling stall. You haven't eaten since dawn.",
        "*He lets himself be steered.* *He eats six dumplings without tasting them, staring at nothing.* “Ke liked these,” *he says finally.* “Pork and chive. Always pork and chive.”",
        "Captain pulled me away like a horse from a cliff edge. Didn't make me talk. Made me eat.", { affection: 3, trust: 1 })
    ),
    S(
      "“Northern Iron Legion held the Iron Gate nineteen days. No rations.” *He recites it like a report he's read a thousand times, though he can't read.* “Three thousand marched. Eight hundred came back. Ke didn't.” *He looks at you.* “Someone decided who ate. I want that name.”",
      o("noble", "Tell him you'll help him find the truth, all of it", "I'll help you find the truth. All of it, not just a name. Why, and how, and who chose.",
        "*He nods slowly.* “All of it.” *He considers.* “Might be worse than a name.” *His jaw sets.* “Still want it.”",
        "Captain didn't promise me a man to kill. Promised me the truth. Harder. Better.", { trust: 3, righteous: 1 }),
      o("intimate", "Ask what he'll do with the name", "And when you have the name, what then?",
        "*He thumbs the spear-shaft, finding one of its old notches.* “Don't know.” *Honest, raw.* “Ten years I thought I'd kill him. Now…” *he shakes his head* “…now I've got a sect. A Captain. Things to lose.”",
        "Captain made me say I don't know. Haven't said that about Ke ever.", { affection: 3, trust: 2 }),
      o("villain", "Say a name can be given, and a spear pointed", "I can give you the name. And if you want him dead, I can arrange the field.",
        "*He looks at you for a long, unreadable moment.* “You'd give me your own marshal.” *Not a question.* “Why?”",
        "Captain would trade his own man for my grief. Dangerous lord. Don't know if I want that.", { awe: 3, corruption: 2 })
    ),
    S(
      "*He grounds the spear in the market dust.* “I need you to tell me what kind of man to be, Captain, when I find out. I don't trust myself on this one.”",
      o("noble", "Be the man Ke wrote to. Hear the man out first", "Be the man your brother wrote letters to. Hear the marshal out before you decide.",
        "*He closes his eyes.* “The man Ke wrote to.” *A long breath.* “Ke always said I was too slow to anger.” *He opens his eyes.* “All right. Hear him out. Then decide.” *He puts his hand flat on his chest, over the letter.*",
        "Ke's brother. That's who I'll be. Captain gave me that back.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "baizhan_vengeance_set_down" }),
      o("villain", "Be the spear. Justice is owed", "Be the spear. Justice is owed, and you're owed it most.",
        "*Something hardens in his face: something old and cavalry-cold.* “Owed.” *He lifts the spear.* “Then I'll collect.” *He walks on, and doesn't speak again until the Gate.*",
        "Captain pointed me at it. Felt like being given permission to be what I've been for ten years.", { awe: 2, corruption: 3, demon: 2 },
        { setFlag: "baizhan_vengeance_vowed" }),
      o("charm", "Be a man who eats before he decides", "Be a man who eats a proper meal and sleeps on it. Every bad decision I've ever made, I made hungry.",
        "*He snorts, despite himself.* “Every bad decision.” *He picks up his spear.* “Fine. Eat. Sleep. Decide.” *A sideways look.* “You've made bad decisions?” *He seems genuinely surprised.*",
        "Captain's made bad decisions. Didn't know that. Makes me trust the good ones more.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "baizhan_t08",
    "Borrowed Time",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "After Tiger-Throat Pass, Bai Zhan decided what to do with the days Heaven didn't mean him to have.",
    S(
      "*He's sitting on the same broken wagon wheel, a week after the ambush, though the wagons were salvaged long ago and the wheel hauled back to Cloudpeak as a joke by the drivers.* *His arm is still bandaged.* “Rockfall came for me like it knew my name, Captain.” *He flexes his fingers.* “Every day since feels borrowed.”",
      o("noble", "Not borrowed. Yours, outright", "Not borrowed. You fought for them. They're yours outright.",
        "*He considers his bandaged hand.* “Mine.” *He seems to taste it.* “Ke would say I'm wasting them. Sitting on a wheel.”",
        "Mine outright. Captain keeps saying it. Starting to believe it.", { trust: 3, affection: 2 }),
      o("charm", "Admire the wagon wheel's new seat of honour", "The drivers hauled this wheel all the way home so you'd have somewhere to brood. That's devotion.",
        "*He looks down at the wheel as if noticing it.* “…They did.” *A breath of a laugh.* “Idiots.” *He pats the rim.* “Good idiots.”",
        "Drivers hauled my wheel home. Captain noticed. Made me notice.", { affection: 3 }),
      o("villain", "Tell him Heaven will try again", "Heaven will try again. It doesn't like loose ends.",
        "*He nods, unbothered.* “Let it.” *He stands, testing his arm.* “Know its tricks now. Rockfall. Curving arrows. Lucky bandits.” *He picks up his spear.* “Next time I'll be waiting.”",
        "Captain doesn't comfort. Warns. Warning's better. Warning I can use.", { awe: 2, trust: 1 })
    ),
    S(
      "“Thinking about how to spend them.” *He turns his spear over.* “Linyu says buy a house. Han Feng says drink. Ke…” *he touches his chest* “…Ke would say find out how he died.” *He looks at you.* “You?”",
      o("noble", "Do all three, in Ke's order", "Find out about Ke first. Then the house. Then drink with Han Feng to celebrate.",
        "*He almost smiles.* “Ke's order.” *He nods.* “Ke always made lists.” *A pause.* “Help me with the first one?”",
        "Captain made me a list. Like Ke would. Like a brother would.", { trust: 3, affection: 3 }),
      o("intimate", "Spend some of them on me", "Spend a few of them on the long road with me. I'd like the company.",
        "*He looks at you steadily, like a man counting the last mile.* “Company.” *He nods slowly.* “Lords don't want company. They want guards.” *A long breath through the nose.* “You want company.” *He seems to file it away as something important.*",
        "He asked for my company. Not my spear. My company. Strange lord. Ke asked me for that once. Last letter.", { affection: 4, trust: 1 }),
      o("noble", "[Golden Core] Point out your own days just got much longer", "Mine got longer this season. A Golden Core buys centuries. Pace yourself.",
        "*He looks at you sidelong, then longer.* “Golden Core.” *A slow nod.* “Heard what that means. Centuries.” *He turns the spear over.* “Then I'll spend mine fast and well. You'll be the one carrying the stories after.”",
        "Captain's got centuries now. I've got borrowed years. Fine. Mine'll be the ones he tells.", { affection: 3, trust: 2 },
        { req: { realmIndex: 5 } }),
      o("villain", "Spend them where they hurt Heaven most", "Spend them where they hurt Heaven most. Every day you're alive is a line it can't write.",
        "*He thinks.* “Spite.” *A grunt.* “Not much of a reason to live.” *Then:* “…Good reason to fight, though.”",
        "Captain wants me to live out of spite. Han Feng'd approve. Not sure I do. Works.", { awe: 2, corruption: 1, demon: 1 })
    ),
    S(
      "*He stands and faces you squarely, the stance he uses for oaths and fights.* “Linyu's going to release me. From Zhao's oath. She said so.” *His jaw works.* “When she does, I'll swear again. To you. Need to know you want it.”",
      o("noble", "I want it. And I'll swear back", "I want it. And I'll swear mine back to you; a brother's oath goes both ways.",
        "*He stares.* “Both ways.” *He shakes his head slowly.* “Never heard of a lord swearing back.” *A long breath.* “Frontier oath, then. Salt and blood. When it's time.”",
        "Both ways. Captain'll swear back. Never had that. Not even from Zhao.", { trust: 4, affection: 3, righteous: 2 }),
      o("charm", "Only if you stop calling me Captain", "Only if you stop calling me Captain afterward. I've a name.",
        "*He considers this very seriously.* “Not 'Captain'.” *Long pause.* “…Brother.” *He tries it out.* “Brother. Road's long, Brother.” *He looks almost embarrassed.* “After the oath.”",
        "Brother. Practiced it in my head a hundred times. Out loud's different.", { affection: 4, trust: 2 }),
      o("villain", "I want it, and every road your spear can reach", "I want it. Your spear, your roads, and every man on them who'd stand against me.",
        "*He nods once.* “Spear and roads.” *He holds your eyes.* “Not innocents. Not children. Rest, yes.” *It's a condition, stated plainly.* “That's my oath. Take it or don't.”",
        "Captain wants everything. I gave everything but the line I won't cross. He took it.", { awe: 3, trust: 2, corruption: 1 })
    )
  ),

  talk(
    "baizhan_t09",
    "The Officer Who Ate Last",
    "reaction",
    { minChapter: 6, minQuestStage: 4, minAffection: 75 },
    "The reports from the north reached Bai Zhan at last. Whatever you told him in the market, he remembered it when he walked into the barracks.",
    S(
      "*The Shadow Hall's report sits on your desk: the Iron Gate ration list, Yan Feiyan's seal at the top, Bai Ke's name at the bottom, among the sick. Bai Zhan stands in front of it. He's been practicing his letters for months. He can read every word.* “He put the sick last,” *he says.* “Ke was sick.”",
      o("noble", "Ask him to read the rest aloud", "Read the rest aloud. All of it. Not just his name.",
        "*He reads haltingly, every name, two hundred of them. His voice gives out at Ke's and you finish it.* *Then he finds the line at the very bottom, in the marshal's own hand: ‘Marshal: no ration. Eats last.’* *He reads it with one finger under each character, the way you taught him, three times.* “…Ate last.”",
        "He ate last. Ke's letter said so. I never read that part till now.", { trust: 4, affection: 2, righteous: 2 }),
      o("intimate", "Stand beside him and say nothing", "Stand beside him in silence, close enough that he can lean if he needs to.",
        "*He doesn't lean. But after a while, his shoulder touches yours, and stays.* “Thought I'd feel rage,” *he says.* “Feel tired. Ten years tired.”",
        "Captain stood there. Didn't fill the silence. Brother's silence.", { affection: 4, trust: 2 }),
      o("villain", "Remind him the marshal is in your barracks", "He's two halls away, eating rice I paid for. The choice is in your hands.",
        "*His fingers close on the list.* “Two halls.” *He looks at the door.* “You'd let me walk in there.”",
        "Captain put it in my hands. All of it. Heavy.", { awe: 3, corruption: 1 })
    ),
    S(
      "*He walks into the legion barracks with his spear. Yan Feiyan rises from the long table and does not reach for a weapon.* *The spear stops at the marshal's throat.* “I put the sick last,” *Yan Feiyan says.* “I'd do it again.” *Bai Zhan's arm trembles.*",
      o("noble", "Remind him of the man Ke wrote to", "Bai Zhan. Ke's brother. Hear him out; you promised.",
        "*The spear holds.* *Then, slowly, Bai Zhan grounds it.* “Ke wrote you were the only officer who ate last.” *He says it to Yan Feiyan, not to you.* *He walks out. The next morning he's at the legion's breakfast, ladling rice.*",
        "Didn't kill him. Ladled his men's rice. Ke would've laughed. Ke would've understood.", { trust: 4, affection: 3, righteous: 3 },
        { req: { flag: "baizhan_vengeance_set_down" } }),
      o("villain", "Say nothing. It's his collection to make", "Say nothing. You told him justice was owed. Let him decide whether to collect.",
        "*Long, terrible silence.* *The spear point draws a single bead of blood from the marshal's throat.* *Then Bai Zhan lowers it.* “Not owed,” *he says hoarsely.* “He paid already. Every day. I can see it.” *He turns to you, eyes hard.* “You'd have let me.”",
        "Captain would have let me kill a brother. I stopped myself. That's mine. Not his.", { awe: 3, trust: 1, corruption: 1 },
        { req: { flag: "baizhan_vengeance_vowed" } }),
      o("charm", "Step between them and ask for breakfast", "Step between them, take the spear-butt gently, and ask whether anyone's eaten.",
        "*Both men stare at you.* *Yan Feiyan, absurdly, answers:* “Not yet. Men first.” *Bai Zhan's face cracks: a sound that might be a sob or a laugh.* “Same,” *he says.* “Ke said. Same.” *He lowers the spear.*",
        "Captain asked if we'd eaten. In the middle of it. And it worked.", { affection: 3, trust: 2 }),
      o("noble", "Let him choose, but stay in the room", "Stay in the doorway where he can see you. Let him choose.",
        "*Bai Zhan looks at you over the marshal's shoulder.* *Whatever he sees in your face, he lowers the spear.* “Not today,” *he says.* “Maybe not ever.” *He leaves. You find him later on the wall, rereading Ke's letter.*",
        "Captain was there. That was enough to stop me. Need to think about why.", { trust: 3, affection: 2 })
    ),
    S(
      "*That night, on the wall, he hands you Ke's letter, worn soft as cloth.* “Read it to me again. All the way. Then I'll read it to you.” *He looks out at the dark road north.* “Then I'm done carrying it.”",
      o("intimate", "Read it, then listen to him read it back", "Read it slowly, then listen while he reads it back to you, every word.",
        "*His reading is slow and stumbling and perfect. At 'I'm proud of you, big brother,' his voice cracks, and he reads it again until it doesn't.* *When he finishes, he folds the letter and puts it in your hand.* “Keep it. Safest place I know.”",
        "Read Ke's letter myself. Every line. Then gave it to my brother. Ke'd approve of the trade.", { affection: 4, trust: 4 }),
      o("noble", "Suggest he bury it at the banner instead", "Stitch it into the legion's new banner, with the names. Ke belongs with them.",
        "*His thumb finds the place inside his coat where the letter has ridden for ten years, and rubs it, back and forth, until the fire in the brazier has settled.* “With the names.” *He nods slowly.* “Ke'd want to be with his unit. Not in my coat.” *He grips your shoulder.* “Good. I'll stitch it myself. After the marshal's heard it once.”",
        "Ke goes on the banner. With the others. Flying. Better than my coat.", { trust: 4, affection: 2, righteous: 2 }),
      o("charm", "Make him read the line about the food", "Read me the first line again. The food's late. I want to hear you read it.",
        "*He reads it, and laughs, actually laughs, rough and wet.* “'Big brother, the food's late again.'” *He wipes his face.* “Always late. Up here it's never late.” *He looks at the Granary's lights below.* “Up here everyone eats.”",
        "Laughed at Ke's line. First time. Wasn't sad. Was just Ke.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "baizhan_t10",
    "Salt for the Road",
    "brotherhood",
    { minAffection: 85, minQuestStage: 4, minMilestones: 4 },
    "Bai Zhan asked how a frontier oath becomes a sect title. He'd rather have the oath. He'll accept the title tomorrow, for the banner.",
    S(
      "*He comes to you with a twist of paper in one hand, salt kept from the crossroads shrine, and stands in the doorway like a man with a request too large for his vocabulary.* “Linyu says there's a ceremony. Titles. Sworn Brother of the Sect.” *He grimaces.* “Don't like ceremonies. Like oaths.”",
      o("noble", "Remind him the real oath is already sworn", "We swore the old way already, at the shrine. The ceremony is for everyone else.",
        "*Visible relief.* “Old way's done.” *He opens his hand: a thin white line across the palm.* “Salt for the road, blood for the man. Rest is noise.” *He thumbs a notch on the shaft.* “Linyu wants noise.”",
        "Captain remembers the shrine the way I do. Rest is noise. Fine. I'll stand in the noise for him.", { trust: 3, affection: 2 }),
      o("charm", "Promise the ceremony will be short", "I'll make the ceremony very short. Three words. You can count them.",
        "“Three.” *Suspicious.* “Han Feng'll make a speech.” *You promise to have Han Feng gagged.* *He breathes out his laugh.* “Fine. Three words. I'm counting.”",
        "Three words. Captain'll keep it to three. Probably. Han Feng won't.", { affection: 3 }),
      o("villain", "Remind him a title binds men to follow", "The title matters. Men follow a Sworn Brother of the Sect into fights they'd never take for a caravan captain.",
        "*He considers.* “Men follow titles.” *Grudging.* “True on the frontier too.” *He sighs.* “Fine. Title's for them. Oath's for you.”",
        "Captain thinks about what the title does, not what it says. Practical. Like me.", { awe: 2, trust: 1 })
    ),
    S(
      "*He unfolds the paper and tips the salt into your palm.* “Oath's sworn. Doesn't need saying twice.” *He looks at the salt, not at you.* “But frontier lets you add a line, after. You never added yours. Add it now. I'll say it tomorrow, when they hand me the banner.”",
      o("noble", "Add: 'And no one is left unremembered'", "Close your hand on the salt and add: ‘And no one on our road dies unremembered.’",
        "*He lets the quiet run like a road with no inn on it.* “Unremembered.” *His voice goes rough.* “Ke.” *He nods hard.* “Good line. Best line.” *He closes his hand over yours, salt and all, and holds on longer than he needs to.*",
        "Captain added Ke to the oath without saying his name. That's a brother.", { trust: 4, affection: 3, righteous: 2 }),
      o("intimate", "Add: 'And where you rest, I keep watch'", "Add: ‘And where you rest, I keep the watch.’",
        "*He looks at the salt in your palm.* “Keep watch.” *Something in his face softens all at once.* “No one's kept watch for me. Thirty-three years.” *He clears his throat.* “Accepted.”",
        "He'll keep my watch. Never had anyone stand mine. Strange. Good.", { affection: 4, trust: 2 }),
      o("villain", "Add: 'And whoever hunts you, I hunt'", "Add: ‘And whoever hunts you, Heaven included, I hunt in turn.’",
        "*A slow, fierce nod.* “Heaven included.” *He grips your salted fist like a sword hilt.* “Accepted. Same from me.”",
        "Hunt Heaven for each other. Never sworn anything that big. Feels right.", { awe: 3, trust: 2, demon: 1 })
    ),
    S(
      "*The night before the ceremony. The hall is empty, and a bare pole waits where his spear-banner will hang tomorrow.* “Linyu'll cry and pretend she isn't. Somebody'll raise a gourd.” *He looks at the pole, not at you.* “You'll say three words. Tell me now. So I don't make a face in front of everyone.”",
      o("noble", "‘Sworn Brother, Bai Zhan.’", "Sworn Brother. Bai Zhan.",
        "*He counts them silently on his fingers (three, if you don't count his name) and almost laughs.* “Good. Short.” *He grips your forearm.* “Say it like that tomorrow. I'll hold still.”",
        "Three words, and one of them's my name. I'll practise not smiling. Won't work.", { affection: 4, trust: 4, awe: 2, righteous: 3 }),
      o("charm", "'Road's long, Brother.'", "Road's long, Brother.",
        "*His own words, back to him. He stares, then barks a laugh that sets the horses stamping outside.* “Stealing my line. In front of the whole sect.” *He grips your forearm hard.* “Do it. It's yours too now.”",
        "Captain's going to steal my line in front of everyone. Best theft I'll ever see.", { affection: 4, trust: 3, awe: 1 }),
      o("intimate", "‘Ke would be proud.’", "Lean close and say it only for him: Ke would be proud.",
        "*His face crumples for one second, alone in the empty hall, and then he masters it.* “Not tomorrow,” *he says roughly.* “Say that one now. Only now. Can't hear it in front of people and stay standing.” *He grips your forearm with both hands.* “Brother.”",
        "The right three. He said them where nobody could see my face. He always knows.", { affection: 4, trust: 4 },
        { req: { flag: "baizhan_lessons_private" } })
    )
  ),
];

// =============================================================================================
// PRINCESS FENG ZHI — exiled princess, domain sovereign; romance as a power game (weiqi, decrees)
// Branches: fengzhi_told_script / fengzhi_kept_mystery (t01) · fengzhi_brothers_spared /
// fengzhi_brothers_marked (t07). Reads zhaolinyu_truce_urged (talksB) and the Fang Yi flags.
// =============================================================================================

const fengzhi: CompanionTalk[] = [
  talk(
    "fengzhi_t01",
    "The Board Already Laid",
    "personal",
    { recruited: false, minChapter: 4, minAffection: 10 },
    "Princess Feng Zhi asked how you knew the Lantern Festival's ending before it happened. What you told her decided how she plays you from here.",
    S(
      "*The emerald spire's observatory. Feng Zhi sits at a weiqi board whose stones were laid before you arrived: a game half-played by someone who isn't here.* “Sit. We've been playing against your shadow all week.” *She taps a white stone against her lips.* “It keeps winning. We find that impertinent.”",
      o("noble", "Study the board and name her next move", "Study the board a while, then point to the intersection she means to play next.",
        "*Her stone stops halfway to the board.* “…That was Our move.” *She sets it down exactly where you pointed, slowly, like signing a treaty.* “Do you know how long it's been since anyone in this city saw Our next move?”",
        "He saw it. He saw it and told me, instead of using it. Why would anyone do that?", { awe: 3, trust: 1 }),
      o("charm", "Tell her the shadow cheated", "If my shadow's winning, it's cheating. I'd never be so rude to a princess.",
        "“How gallant.” *Dry as dust.* “Your shadow has no manners and excellent opening theory.” *She slides the black bowl toward you.* “Prove you're the more courteous of the two. Lose to Us.”",
        "He flirts like a man who has never been refused. Let's see.", { affection: 2, awe: 1 }),
      o("villain", "Remove one of her stones without asking", "Reach across, lift one of her white stones off the board, and set it aside.",
        "*A long, cold silence.* *Then she looks at the board again, and sees what the removal reveals: a trap in her own formation she hadn't noticed.* “…Insolent.” *Her eyes glitter.* “Correct, but insolent. Do it again and We shall have your hand.”",
        "He touched my board. My board. I am furious and enchanted in equal measure.", { awe: 4, trust: -1, corruption: 1 })
    ),
    S(
      "“We arranged the Lantern Festival assassins Ourselves,” *she says, placing a stone,* “to see who Heaven would send to rescue Us. It sent a fool who tripped into the knife's path. You were the only guest who already knew how it would end.” *She looks up.* “How?”",
      o("noble", "Admit you can see the story Heaven writes", "Because Heaven writes stories, and I can read them. You were written to be rescued.",
        "*Her hand stills over the bowl.* “Written.” *The word lands like a dropped seal.* “To be rescued.” *A slow, terrible smile.* “Then Heaven has never met Us. Go on. Tell Us everything.”",
        "Written. Like a decree I never signed. I want to see the clerk.", { trust: 3, awe: 2 }),
      o("charm", "Tell her you simply know her type", "I know your type. Princesses who hire their own assassins don't intend to be saved.",
        "*A short, surprised laugh.* “Our 'type'.” *She places a stone with a sharp click.* “Name another woman of Our type in the Nine Provinces.” *You can't.* “Exactly.”",
        "He dodged and flattered in the same breath. A courtier's move. I've beheaded men for less. Not him. Yet.", { affection: 2, awe: 1 }),
      o("villain", "Tell her the Upper Tribunal is watching her", "Because I know who else was watching, and they weren't from this city.",
        "*The brush in her hand stops above the page, and a drop of ink gathers at its tip and falls.* “The Upper Court.” *Not a question.* *She taps her jade seal against her lips, thinking.* “You change the subject from your secret to a greater one. A good feint.” *Pause.* “It worked.”",
        "He handed me a bigger threat to make me stop asking about him. I'll ask again later.", { awe: 3, trust: 1 })
    ),
    S(
      "*The game reaches its middle. She sets down a stone that threatens your entire left side.* “Here is Our offer. Tell Us the true source of what you know, everything, and We become your ally in this city. Or keep it, and We remain… curious.” *She folds her hands.* “We play either game well.”",
      o("noble", "Tell her about the Heavenly Script, plainly", "Tell her about the Heavenly Script, the Sons of Destiny, Fang Yi's place in it, and hers.",
        "*She listens without interrupting for a quarter of an hour. When you finish she sweeps every stone off the board into the bowls.* “Then this game was never the real one.” *She sets out a fresh board.* “Teach Us the real one. We learn quickly.”",
        "Heaven wrote me a lucky boy and a grateful heart. I shall write it a tax bill.", { trust: 4, awe: 2, affection: 1 },
        { setFlag: "fengzhi_told_script" }),
      o("villain", "Keep the secret and win the game instead", "Keep your secret, answer her threat on the board, and win by one stone.",
        "*She counts. Recounts. Sits back.* “One stone.” *Her voice is very soft.* “You kept your secret and took Our game.” *She smiles, slow and dangerous.* “Then We shall have to take your secret some other way. We look forward to it.”",
        "He refused me. No one refuses me. I haven't been this interested in years.", { awe: 4, affection: 1, corruption: 1 },
        { setFlag: "fengzhi_kept_mystery" }),
      o("charm", "Offer one truth for one of hers", "One truth for one truth. You first: why did you really hire the assassins?",
        "*A pause, then something unguarded crosses her face.* “Because if Heaven was going to send Us a husband, We wanted to see his face before he saw Ours.” *She places a stone.* “Your turn. And it had better be worth it.”",
        "I told him the true reason. I never tell anyone the true reason. He'll pay for that.", { affection: 3, trust: 2 })
    )
  ),

  talk(
    "fengzhi_t02",
    "The Third Daughter",
    "personal",
    { recruited: false, minAffection: 25 },
    "Feng Zhi spoke of her exile, her mother and the brothers who now borrow from her. She dropped the royal 'We' twice. She noticed both times.",
    S(
      "*She receives you in her private study, among stacks of harbour-court verdicts. On the wall hangs a small portrait of a woman in a minor consort's robes.* “Our mother,” *Feng Zhi says without looking at it.* “The court painter made her chin weaker than it was. We've never had it corrected. It reminds Us what the palace does to women it doesn't need.”",
      o("noble", "Ask what her mother was like", "Tell me about her. Not the court's version.",
        "*She sets down her brush.* “She played weiqi badly and cheated worse. She taught me both.” *She considers the board.* “She told me, ‘Never let them see you need anything.’ Then she died of a cough no physician would treat, because the physicians were for consorts who mattered.”",
        "I said 'me'. Not 'Us'. He heard it. He didn't remark on it. Merciful.", { trust: 3, affection: 1 }),
      o("charm", "Note her chin is decidedly not weak", "The painter made a mistake. I can see the true chin from here, on you.",
        "*Her jaw lifts, which only proves your point.* “Flatterer.” *But she glances at the portrait, then touches her own chin almost unconsciously.* “…Mother would have liked you. She liked men who lied pleasingly.”",
        "He compared me to her and meant it kindly. I've no idea what to do with my face.", { affection: 3 }),
      o("villain", "Ask whether the physicians still live", "The physicians who refused her. Are they still alive?",
        "*Her eyes flick to you, sharp and approving.* “Two of them.” *She returns to her verdicts.* “One now treats Our brothers' horses. The other sweeps the harbour court.” *Cool:* “We are patient. Exile teaches patience.”",
        "He asked about the physicians first. He thinks the way I do. That should alarm me.", { awe: 3, corruption: 1 })
    ),
    S(
      "“We were exiled at nineteen for being cleverer than both crown princes. That was the formal charge, more or less: 'excessive acuity'.” *A dry laugh.* “Now they borrow from Us. Every quarter, a very polite letter. We charge them interest at exactly the rate they charged Our mother for her funeral.”",
      o("charm", "Laugh at the poetry of the interest rate", "That's the most elegant revenge I've heard in a century.",
        "*She allows herself a small, pleased smile.* “A century. You speak as though you've heard many.” *She studies you over her teacup.* “…You have, haven't you. We'll find out how. We always do.”",
        "He called it elegant. Everyone else calls it petty. It is both.", { affection: 2, awe: 1 }),
      o("noble", "Ask whether she misses them at all", "Do you miss them? Even a little?",
        "*The question catches her off guard.* “The second one. Feng Ruo.” *She looks at her verdicts.* “He used to sneak me sweets during lessons. He signed the exile order anyway.” *Quietly:* “I keep his letters in a separate box.”",
        "A separate box. I've never told anyone about the box.", { trust: 3, affection: 2 }),
      o("villain", "Suggest she could own them outright", "With their debts in your hands, you could own the throne without ever sitting on it.",
        "*She tilts her head.* “Could. Have considered it.” *Tap, tap of the seal against her lips.* “The difficulty with owning a throne is that it then owns you back.” *A thin smile.* “We prefer creditors to subjects. Creditors can't be beheaded.”",
        "He offered me the empire like a weiqi move. I've played it in my head a hundred times. I liked hearing it aloud.", { awe: 2, corruption: 2 })
    ),
    S(
      "*She rises and stands before the portrait at last.* “The Script you speak of, it would have given Us a rescuer and a grateful heart and an ending in some lucky boy's household.” *Her voice drops to an 'I'.* “Tell me honestly. Did I ever have a chance of being anything else?”",
      o("noble", "You already are something else", "You already are. You made this city with your own hands before I ever arrived.",
        "*She doesn't turn around.* “Before you arrived.” *Her shoulders straighten.* “Yes. I did, didn't I.” *When she faces you again, she's composed… almost.* “That is the correct answer. We shall pretend it was not also the kind one.”",
        "He gave me back my own work. Not his gift. Mine. He understands what that's worth.", { trust: 4, affection: 2, righteous: 1 }),
      o("intimate", "Not alone. Now you have a partner at the board", "Alone, maybe not. But you're not playing alone any more.",
        "*She is very still.* “A partner.” *She turns, and for a moment her face is entirely unguarded.* “Mother said never let them see you need anything.” *Softly:* “I'm told that's bad advice. I'm considering it.”",
        "I almost said yes. Aloud. To a man I've known a month.", { affection: 4, trust: 1 }),
      o("villain", "The Script feared you. That's why it wrote you small", "Heaven wrote you small because it was afraid of you. Prove it right.",
        "*Her smile is slow and very sharp.* “Afraid.” *She takes the portrait down from the wall and turns it to face the window.* “Then We shall give it something worth fearing.”",
        "He wants me to be what Heaven fears. I've wanted that since I was nineteen.", { awe: 3, affection: 1, corruption: 2, demon: 1 })
    )
  ),

  talk(
    "fengzhi_t03",
    "The Fool Who Saved Us",
    "reaction",
    { recruited: false, minChapter: 5, minAffection: 30 },
    "Feng Zhi delivered her verdict on how you dealt with Fang Yi, the boy Heaven sent to rescue her, and then asked for a lesson in your methods.",
    S(
      "*A harbour-court clerk is reading her the week's petitions. One is from Fang Yi. She dismisses the clerk with two fingers and turns to you.* “Our 'rescuer' petitions the court. We wish to know what you did to him before We decide what to do with the petition.”",
      o("noble", "I freed him. He's an honest merchant now", "His luck went home and his debts were paid. He's a merchant now, with nothing special about him.",
        "*She reads the petition again.* “A permit for a noodle stall.” *She stares at it, then laughs: a short, genuine, very unroyal laugh.* “Heaven's chosen. A noodle stall.” *She stamps it.* “Granted. At standard rates. He'll be the first lucky boy in history to pay taxes like everyone else.”",
        "Mercy that ends in a noodle stall. He's either a saint or the cruellest man I've met.", { awe: 2, trust: 2, righteous: 1 },
        { req: { flag: "fang_yi_released" } }),
      o("villain", "I harvested him. The petition is all he has left", "I took his fortune. That petition is all that's left of Heaven's investment.",
        "*She sets the petition aside, unhurried.* “Then We shall deny it, of course. Let him learn what it is to petition a court that owes him nothing.” *She looks at you.* “You took his luck and left his pride to rot. We approve.”",
        "He doesn't kill. He hollows. I've always preferred hollowing.", { awe: 3, affection: 1, corruption: 2 },
        { req: { flag: "fang_yi_harvested" } }),
      o("charm", "He appraises for me. Grant whatever he asks", "He's my appraiser now. Grant whatever he asks; he'll owe you as well as me.",
        "*She tilts her head.* “Two creditors, one lucky boy.” *Tap of the seal.* “How generous of you to share.” *She grants it with a flourish.* “We shall send him a bill for the stamp.”",
        "He offered me a share of his leek. Courtship by co-ownership. I find it charming. I would.", { affection: 2, awe: 2, corruption: 1 },
        { req: { flag: "fang_yi_exploited" } }),
      o("noble", "Ask what the petition requests", "What does he want?",
        "“A permit. A small one.” *She studies you.* “You already know what he wants. You're testing whether We'll grant it.” *She stamps it without looking.* “We are not petty about small things. Only large ones.”",
        "He tests me constantly. I've started testing back. It's like breathing.", { trust: 1, awe: 1 })
    ),
    S(
      "“The night of the Lantern Festival,” *she says,* “he stumbled into Our assassin's knife by pure accident. It struck a jade token in his sleeve. The crowd called it a miracle.” *Her lip curls.* “We had to thank him. In public. Do you know what that cost Us?”",
      o("charm", "Ask what she said in her thank-you speech", "What did you say in the speech?",
        "“'The Princess is grateful for the young master's courage.'” *She recites it in a flawless monotone.* “Nine words. We counted. We had them written by a clerk Ourselves so We'd not have to compose them.” *One brow rises a hair.* “It was the worst speech of Our reign. It was received rapturously.”",
        "He made me laugh about the most humiliating evening of my life. I'll have to promote him.", { affection: 3 }),
      o("noble", "Say being saved is no shame", "Being saved isn't a shame, even by a fool.",
        "*A cool look.* “It is when you didn't need it.” *She considers.* “…It's no shame when you do. We've never needed it. We'd like to keep it that way.” *She studies you.* “You've never tried to save Us. We noticed.”",
        "He's never once tried to rescue me. It's the most romantic thing any man has done.", { trust: 3, affection: 1 }),
      o("villain", "Note she could have had the assassin finish him", "You could have had your assassin finish the job on him instead.",
        "*She doesn't blink.* “Considered it. Heaven would have sent another.” *She refills her tea.* “Kill the hero, Heaven writes a new one, angrier. Ruin the hero, Heaven has to watch.” *A sideways look.* “You taught Us that, without meaning to.”",
        "He thinks like a knife. I think like a ledger. Together we'd be unbearable.", { awe: 3, corruption: 1 })
    ),
    S(
      "*She rises and walks to the window overlooking the harbour.* “Here is what We wish to learn from you, Sovereign. Heaven will write Us another rescue. It always does. When it comes, how do We refuse a story without becoming another character in it?”",
      o("noble", "Refuse it out loud, in your own words", "Refuse it in your own words, out loud, where people can hear. Stories hate being contradicted.",
        "*She is silent, watching the ships.* “Out loud.” *A slow breath.* “Like a decree.” *She turns.* “It is decreed that the Princess shall not be rescued. Hm. It has a certain ring.”",
        "A decree against fate. I'll draft it tonight. In my best hand.", { trust: 3, awe: 1, righteous: 1 }),
      o("villain", "Make the rescue cost the rescuer", "Let it happen, and make the rescuer pay for it. Heaven stops sending what it can't afford.",
        "*A slow, delighted smile.* “Tax the rescue.” *She taps her seal against the window glass.* “A tariff on miracles. Payable on the spot.” *She turns to you, eyes gleaming.* “You have just given Us the most wonderful idea.”",
        "A Windfall Tariff. I'll have it drafted by morning. Heaven's favourite will meet my assessors.", { awe: 3, affection: 2, corruption: 2 }),
      o("intimate", "Stand beside her when it comes", "When it comes, I'll be standing beside you. Not in front. Beside.",
        "*She considers you with the patience of a princess who has outwaited three brothers.* “Not in front.” *She sets down her seal.* “You understand the difference. No one in this city does.” *Quietly, the 'I':* “I think I'd like that.”",
        "Beside, not in front. I keep turning the words over like a stone I can't place.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "fengzhi_t04",
    "Decrees of Petty Things",
    "banter",
    { recruited: false, minAffection: 35 },
    "You spent an evening helping Feng Zhi draft decrees she will never issue. Several of them concern Zhao Linyu. One of them concerns you.",
    S(
      "*She has a stack of jade paper and a mischievous expression you've never seen on her before.* “Every month, We draft the decrees We'd issue if We were a tyrant. Then We burn them.” *She dips her brush.* “It's very relaxing. Assist Us.”",
      o("charm", "Draft: 'It is decreed that Zhao Linyu shall smile once'", "Try this one: ‘It is decreed that the heiress Zhao Linyu shall smile at the Princess once per quarter.’",
        "*She writes it out in full imperial calligraphy, then adds, beneath: ‘Penalty for non-compliance: the Princess shall smile at her first.’* “Cruel,” *she says with satisfaction.* “She'd never recover.”",
        "Writing nonsense decrees with him is the most fun I've had since exile. Don't tell anyone.", { affection: 3 }),
      o("noble", "Draft one for the harbour's orphans", "‘It is decreed that every orphan in the harbour receives a hot meal daily.’",
        "*She pauses, brush over paper.* “That one isn't petty.” *She writes it anyway.* “…And We won't burn it.” *She sets it aside on a separate pile, frowning at you as if you've cheated.* “You ruined the game.”",
        "He slipped a real one in. I'll enact it. I'm annoyed. I'm proud of him.", { trust: 3, righteous: 2 }),
      o("villain", "Draft a decree dissolving the Righteous Alliance", "‘It is decreed that the Righteous Alliance shall be dissolved for crimes against good taste.’",
        "*She laughs aloud.* “For crimes against good taste.” *She writes it with relish and adds a footnote: ‘Their robes.’* “We'd need an army.” *She looks at you sidelong.* “…You have an army.”",
        "He jokes about dissolving a federation of sects. I'm not entirely sure he's joking. I don't mind.", { awe: 2, corruption: 1, affection: 1 })
    ),
    S(
      "*Several decrees later, she pauses, brush raised.* “Your turn to be decreed upon.” *She writes swiftly, then turns the paper toward you: ‘It is decreed that the Sovereign of Cloudpeak shall lose at weiqi to the Princess no fewer than…’* *She stops.* “Name a number. We're feeling generous.”",
      o("charm", "Say 'zero', and smile", "Zero.",
        "*Her eyes narrow.* “Zero.” *She writes it down.* “'…no fewer than zero times.'” *She sets the brush down.* “We shall enforce it personally. Tonight. Bring your stones.”",
        "Zero. Insufferable. Wonderful. I'll beat him if it takes until dawn.", { affection: 3, awe: 1 }),
      o("intimate", "Say 'as many times as she likes'", "As many as you like. I don't mind losing to you.",
        "*She crosses out ‘no fewer than’ with one hard stroke, and the brush stays on the paper after it.* “You don't mind.” *She studies your face.* “…That's worse. We wanted to win against your best.” *Quietly:* “Don't let Us win. Ever. Promise.”",
        "He'd lose to me gladly. That's the most dangerous thing a man has offered me. I refused it.", { trust: 2, affection: 3 }),
      o("villain", "Counter-decree: she shall lose once, publicly", "Counter-decree: the Princess shall lose to the Sovereign once, publicly, at the harbour tea-house.",
        "*She sets her brush down with great precision.* “Publicly.” *A slow, dangerous smile.* “Accepted. If you win, We lose face before the whole city. If you lose…” *she taps her seal against her lips* “…you'll wear Our colours to the next festival.”",
        "He raised the stakes. I accepted. I don't know who's courting whom any more.", { awe: 3, affection: 1 })
    ),
    S(
      "*The burning bowl is full of ash. One decree remains on the desk: one she hasn't shown you.* *She covers it with her palm.* “This one We wrote before you arrived. We were going to burn it with the rest.” *She doesn't move her hand.*",
      o("noble", "Let her keep it private", "Keep it. Some decrees are only for the one who writes them.",
        "*She looks at you as though deciding which of your moves to allow, then folds it and slides it into her sleeve.* “Only for the writer.” *Softly:* “You'd make a very bad tyrant, Sovereign. You keep giving people their privacy.”",
        "He didn't ask. I nearly showed him anyway. Next time.", { trust: 3, affection: 2 }),
      o("charm", "Bet her a weiqi game for it", "One game. If I win, I read it.",
        "*She considers, then slides the paper under the board.* “Done.” *You win by two stones. She hands it over with dignity.* *It reads: ‘It is decreed that the Princess may, once, be kissed without first being consulted.’* *She looks at the ceiling.* “It was a hypothetical.”",
        "He won. He read it. He didn't laugh. He just looked at me like he was memorising the clause.", { affection: 4, awe: 1 }),
      o("charm", "Mention Linyu's chrysanthemums instead", "Linyu told me about the white chrysanthemums at her father's funeral. Someone sent them without a card.",
        "*Her seal hand comes down flat on the paper, as if to keep it from blowing away in a room with no wind.* “She spoke of the flowers.” *She reads the decree again without seeing it.* “Did she say whether she knew who…” *She stops before the question can finish itself.* “No. Do not tell Us. If We are to hear it, We will hear it on a better evening than this one.” *She burns the hidden decree without looking at it, distracted.* “Excuse Us. We find We need to draft a reply to someone.”",
        "She talks to him about the flowers. Ten years I've wondered whether she knew, and tonight I could have asked. I didn't. Coward and princess: the same word, this once.", { trust: 3, affection: 2, righteous: 1 },
        { req: { flag: "zhaolinyu_truce_urged" } })
    )
  ),

  talk(
    "fengzhi_t05",
    "What the Script Calls a Princess",
    "lore",
    { recruited: false, minAffection: 40 },
    "Feng Zhi asked to understand the Script as a statesman would: who writes the laws, who enforces them, and who profits.",
    S(
      "*She has a map of the Nine Provinces spread across her desk, weighted with jade seals at the corners.* “We have been thinking about your Script, Sovereign, the way We think about any government. Every government has an author, enforcers, and beneficiaries.” *She taps the map.* “Tell Us about the enforcers.”",
      o("noble", "Explain Corrections: Heaven pushing back", "When someone leaves their role, Heaven pushes. Accidents, coincidences, envoys. We call them Corrections.",
        "*She makes a precise note.* “Unaccountable enforcement. No appeal.” *She frowns.* “Every tyranny on this map works that way.” *She looks up.* “How do you appeal a Correction?”",
        "Corrections. Heaven has bailiffs. I'll learn their habits like I learned the harbour magistrates'.", { trust: 2, awe: 2 },
        { req: { flag: "fengzhi_told_script" } }),
      o("villain", "[Kept your secret] Let her deduce the government without the source", "You still don't know where I learned it. Deduce it. I'll tell you when you're wrong.",
        "*Her eyes narrow with pure pleasure.* “You won the board and kept the secret, and now you want Us to reconstruct it from the map.” *She sets a seal on the Upper Citadel.* “Enforcers here.” *Another on the sky above it.* “Author here.” *She looks up.* “Well? Are We wrong?” *You say nothing. She smiles slowly.* “We are not wrong.”",
        "He never told me. I worked it out. I suspect that was the gift, and I suspect he knew it.", { awe: 3, affection: 1 },
        { req: { flag: "fengzhi_kept_mystery" } }),
      o("charm", "Tease her for treating Heaven as a ministry", "You'd audit Heaven like a provincial ministry, wouldn't you?",
        "“Of course.” *Entirely serious.* “Everything powerful is a ministry if you look at it long enough. Even love.” *She marks the map.* “Especially love. Terribly corrupt department.”",
        "He laughed at my method. Then he used it. That's the highest compliment I know.", { affection: 2, awe: 1 }),
      o("villain", "Name the Upper Tribunal as Heaven's bailiffs", "Its enforcers on earth wear white and sit above the clouds. The Upper Tribunal serves the Script for longevity.",
        "*Her finger moves to the top of the map, past the edge, to empty space.* “Patriarch Cang.” *Very soft.* “Gu Qingcheng has told Us stories. We assumed exaggeration.” *She weights the empty space with her own seal.* “We assume nothing now.”",
        "There are men above my brothers who answer to a book. I've never wanted to read something so badly.", { awe: 3, corruption: 1 })
    ),
    S(
      "“And the beneficiaries. The Sons of Destiny.” *She sets out stones on the map, one per province.* “Lucky boys, borrowed fortune, heroines for each. Women written as rewards.” *Her voice is level, but her hand isn't.* “How many of Us did it write as prizes, Sovereign?”",
      o("noble", "Too many. And every one of them is refusing", "Too many. And every one I've met so far is refusing to be claimed.",
        "*She studies the stones.* “Refusing.” *A slow nod.* “Then it's not a government. It's a failing one.” *A small, cold smile.* “We've overthrown failing governments before. Usually by lending them money.”",
        "Every one of them refusing. A rebellion of prizes. I'd like to meet them all.", { trust: 3, righteous: 1 }),
      o("intimate", "Say she was never a prize to you", "Whatever it wrote, you were never a prize to me. You're the other player.",
        "*Her hand stops above the map.* “The other player.” *She sets the last stone down very carefully.* “Do you know, that's the only title I've ever wanted. Not princess. Not consort.” *She doesn't look at you.* “Opponent.”",
        "Opponent. I've had suitors call me a jewel, a flower, a moon. He called me his opponent. I could kiss him.", { affection: 4, trust: 1 }),
      o("villain", "Say prizes can be redistributed", "Prizes can be redistributed. The heroines are finding their own way, some of them to me.",
        "*One elegant eyebrow rises.* “To you.” *She considers the stones.* “You speak of a harem as a matter of statecraft.” *Tap of the seal.* “…It is, of course. Every court is.” *A thin smile.* “Which stone am I?”",
        "He's collecting Heaven's heroines like provinces. I should be insulted. I'm calculating my position.", { awe: 2, jealousy: 2, corruption: 1 })
    ),
    S(
      "*She sweeps the stones off the map into her palm.* “Last question, and then We'll let you go. The author. If you could stand before the one who writes the Script, what would you do with its pen?”",
      o("noble", "Break it. No one should write anyone", "Break it. No one should hold that pen: not Heaven, not me.",
        "*She lets the pause sit until it becomes a ruling.* “Not you.” *She sets down the stones.* “You'd give up the greatest power in existence because no one should have it.” *Very quietly:* “That is either the stupidest or the noblest thing We have ever heard.”",
        "He'd break the pen. I would have kept it. Now I'm not sure. Damn him.", { trust: 3, righteous: 2, awe: 1 }),
      o("villain", "Keep it, and write quietly", "Keep it. And write so quietly that no one ever knows the story changed hands.",
        "*Her smile is slow and very, very pleased.* “Quietly.” *She closes her hand around the stones.* “That's the answer We'd have given. We've never heard anyone else give it.” *She looks at you differently.* “We see what you are. We don't mind it.”",
        "He'd keep it. Of course he would. So would I. We're the same animal in different silks.", { awe: 4, affection: 2, corruption: 3, demon: 1 }),
      o("charm", "Write her a better ending first", "First I'd write you a better ending. Then decide what to do with the pen.",
        "“A better ending.” *She raises an eyebrow.* “Presumptuous. What would it say?” *You tell her. Her ears go faintly pink.* “…That's not an ending, Sovereign. That's a beginning. We'll allow it.”",
        "He'd write me before he'd write himself. I don't know whether to slap him or draft a marriage contract.", { affection: 4 })
    )
  ),

  talk(
    "fengzhi_t06",
    "The Portrait in the Upper Court",
    "personal",
    { recruited: false, minAffection: 45 },
    "Feng Zhi asked about the Empress of the Upper Heavens, the woman she means one day to surpass, and about Gu Qingcheng, the friend who walked out of that court.",
    S(
      "*Gu Qingcheng has just left the observatory, and the two cups of New Year wine she and Feng Zhi shared are still on the table, though it isn't New Year.* “She tells Us the Upper Court still keeps Our portrait,” *Feng Zhi says.* “Among the 'candidates' they never summoned. We hope it's an unflattering one. We'd hate to be missed.”",
      o("charm", "Say no portrait could flatter her enough", "No painter alive could manage a flattering one. You'd always look better in person.",
        "“Smooth.” *She refills one cup and pushes it to you.* “Qingcheng said you'd say something like that.” *A sip.* “She also said you'd mean it. That is the part We find inconvenient.”",
        "Qingcheng warned me he'd be dangerous. She didn't warn me I'd like it.", { affection: 3 }),
      o("noble", "Ask what Qingcheng's leaving cost her", "What did it cost her, walking out of that court?",
        "*Feng Zhi's expression sobers.* “Everything a woman in that court is allowed to have. Name, protection, family.” *She turns her cup.* “We were exiled; she exiled herself. We toast to it every year, and every year she drinks first, because she chose it.”",
        "He asked about her, not me. He sees what women pay. I'm not used to that from men.", { trust: 3, righteous: 1 }),
      o("villain", "Ask what the Upper Court wants with candidates", "Why would the Upper Court keep portraits of women it never summons?",
        "*She sets her cup down.* “Inventory.” *Flat.* “Qingcheng says the Tribunal keeps a ledger of every woman of good family and better talent, in case Heaven needs one for a hero.” *Her knuckles whiten.* “We are a reserve. A stockpile.”",
        "Inventory. I've been on a shelf in a court I've never seen. I will burn that shelf.", { awe: 2, corruption: 1 })
    ),
    S(
      "“The Empress of the Upper Heavens.” *She says the title the way a student says a master's name.* “Three thousand years on that throne. Wary of Patriarch Cang. Never once deposed.” *She sets a weiqi stone on the table between the cups.* “We study her the way you study the Script. Do you think she's the Script's creature, or her own?”",
      o("noble", "Her own; she's survived it three thousand years", "Her own. You don't survive three thousand years as anyone's creature.",
        "*She nods slowly.* “That's Our hope.” *Quietly:* “Because if she survived it, so can We.” *She pockets the stone.* “When We meet her, We want to be the first woman in a millennium to surprise her.”",
        "He thinks the Empress chose herself. Then so can I. I needed someone to say it.", { trust: 2, affection: 2 }),
      o("villain", "Both. She feeds it what it wants, and keeps the rest", "Both. She gives the Script what it wants and keeps everything else for herself.",
        "*Her eyes light.* “Tribute and autonomy.” *She taps the stone.* “That's how We've managed Our brothers for eight years.” *A slow smile.* “So We're already playing her game. We merely need a bigger board.”",
        "He sees the shape of power the way I do. I'll have to keep him close and watch him closer.", { awe: 3, corruption: 1 }),
      o("charm", "Bet her she'll outplay the Empress within a decade", "I'll bet you a game that you outplay her within ten years.",
        "“Ten years.” *She considers this seriously.* “Optimistic. Twenty.” *She extends her hand.* “If We do it in ten, you'll owe Us something We haven't decided yet.”",
        "He bets on me against a three-thousand-year-old empress. I'll make him win.", { affection: 3, awe: 1 })
    ),
    S(
      "*She stands at the observatory lens, looking up toward the invisible Citadel above the clouds.* “Qingcheng and the Empress are old enemies. When the time comes, We may have to choose between a friend's vendetta and an empress's alliance.” *She doesn't turn.* “What would you have Us do?”",
      o("noble", "Keep faith with the friend who never left you", "Keep faith with Qingcheng. Alliances can be rebuilt. Friends who walked out of palaces with you can't.",
        "*A long silence.* “Friends can't be rebuilt.” *She turns from the lens.* “…Our mother would have said the opposite. She'd have been wrong.” *She refills Qingcheng's empty cup, as if she were still there.*",
        "He chose loyalty over advantage for me. I'll remember that when he has to choose for himself.", { trust: 4, affection: 1, righteous: 2 }),
      o("villain", "Use both. Let each think you're hers", "Use both. Let Qingcheng believe you're her weapon and the Empress believe you're her heir.",
        "*She lets the quiet stand the way the Jade Capital lets a tariff stand: until someone pays.* “Lie to my oldest friend.” *She looks at you, unreadable.* “You'd do it without blinking.” *Then, slowly:* “So would I. That's what frightens me: how easy it would be.”",
        "He said what I was thinking. I'm not sure I wanted to hear it in his voice.", { awe: 3, corruption: 3, trust: -1 }),
      o("intimate", "Tell her she won't face that choice alone", "When it comes, you won't have to make that choice alone.",
        "*Her hand comes to rest on the lens, steadying.* “Not alone.” *She breathes out.* “We've made every hard choice alone since We were nineteen.” *The 'I', barely audible:* “…I'm told it's lighter, with two.”",
        "Lighter, with two. I'll test the claim. Rigorously.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "fengzhi_t07",
    "Forty Guards, Black Threads",
    "reaction",
    { recruited: false, minQuestStage: 3, minAffection: 55 },
    "After the imperial edict failed, Feng Zhi had to decide what to do about the brothers who sent it. You were the only one she asked.",
    S(
      "*Forty palace guards have gone home without their princess. Feng Zhi sits alone in the observatory with the edict unrolled before her, her brothers' three seals at the bottom.* “Feng Ruo signed it too,” *she says.* “The one who brought Us sweets. His seal is on the end, smudged. He always smudges when he's nervous.”",
      o("noble", "Sit and let her talk about him", "Sit with her. Ask about Feng Ruo.",
        "“He is eight years younger. He used to make Us fly his kites for him, because his always crashed into the plum trees.” *Her finger traces the smudge.* “He signed Our exile because the crown prince told him to. He signed this because he's still afraid.” *Softly:* “I don't hate him. That's the problem.”",
        "I told him about Ruo. I've never told anyone about the kites.", { trust: 3, affection: 2 }),
      o("villain", "Point out that fear is useful", "A frightened man signs whatever's put in front of him. That works both ways.",
        "*Her eyes lift from the seal.* “Both ways.” *She sees it at once.* “If he signs for the crown prince out of fear, he'll sign for Us out of greater fear.” *A pause.* “You're suggesting We frighten Our brother.”",
        "He found the lever in seconds. I'd found it too. I'd hoped he wouldn't.", { awe: 3, corruption: 1 }),
      o("intimate", "Take the edict from her hands", "Gently take the edict from her hands and set it face-down.",
        "*She lets you.* *For a moment she simply stares at her empty hands.* “Thank you for not rescuing Us,” *she says.* “On the road. You stood beside Us while We refused them.” *Quietly:* “I've been thinking about that for three days.”",
        "Three days, and all I can think of is him standing beside me in the dust.", { affection: 4, trust: 1 })
    ),
    S(
      "“The black threads on those guards,” *she says.* “You saw them. Marked for Correction. If they'd taken Us, they'd have died 'heroically' when Fang Yi rescued Us on the road.” *Her voice is level.* “My brothers sent forty men to die in Heaven's play, and never knew it.”",
      o("noble", "They're alive because you refused. Remember that", "Forty men are alive because you refused your part. Remember that before you judge yourself for anything.",
        "*She is silent.* “Forty men.” *She counts something on her fingers, an old habit.* “We've signed death warrants. We've never once been told We saved anyone.” *She looks at you.* “Say it again. We need to hear it twice.”",
        "Forty men alive because I said no. I'll put it in the record. My own record.", { trust: 3, affection: 2, righteous: 2 }),
      o("villain", "Your brothers serve the Script. That makes them its tools", "Your brothers are the Script's tools, whether they know it or not. Tools can be taken away.",
        "*She looks at the three seals.* “Taken away.” *Very cold, very calm.* “From Heaven.” *She closes her hand around her own seal.* “Yes. That's a different thing from vengeance, isn't it? That's confiscation.”",
        "Confiscation. Such a clean word for what I'm considering.", { awe: 2, corruption: 2 }),
      o("charm", "Ask whether she wants to send them a reply", "Shall we draft a reply? You're good at decrees.",
        "*A reluctant smile.* “We are.” *She pulls a fresh sheet toward her.* ““The Princess will come home when she chooses, at the head of an army, by invitation.” We said that to the guards. It deserves to be in writing.”",
        "He made me laugh over my brothers' death warrant for me. Only he could.", { affection: 3 })
    ),
    S(
      "*She sets her brush down.* “Here is the choice. We can leave Our brothers to Heaven's play, in their palace, signing whatever they're told. Or We can mark them: their debts called in, their ministers bought, one by one, until the throne answers to Us.” *She meets your eyes.* “Advise Us.”",
      o("noble", "Spare them. Write to Feng Ruo yourself", "Spare them. Write to Feng Ruo yourself, in your own hand. Give him a way to stop being afraid.",
        "*A long silence. Then she takes out a sheet of plain paper, not jade, not imperial.* “In my own hand.” *She writes ‘Brother,’ and stops, and looks at you, and keeps going.* “If he answers, I'll forgive him. If he doesn't, I'll forgive him slower.”",
        "I wrote 'Brother'. First time in eight years. The brush didn't break.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "fengzhi_brothers_spared" }),
      o("villain", "Mark them. Quietly. Let the throne come to you", "Mark them. Buy their ministers, call their debts, and let the throne fall into your lap without a single sword drawn.",
        "*A slow, beautiful, frightening smile.* “Without a single sword.” *She draws three small black marks on the edict beside her brothers' seals.* “It will take five years.” *She looks at you.* “Will you still be beside Us in five years?”",
        "Three marks. Five years. He'll be beside me. I asked him to be. I never ask.", { awe: 4, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "fengzhi_brothers_marked" }),
      o("intimate", "Tell her you'll stand by either", "Whatever you choose, I'll stand beside it. This is your family to decide.",
        "*She studies you.* “Mine to decide.” *She rolls up the edict, ties it, and sets it on a shelf.* “Then I'll decide when I know which of my brothers I'm deciding about.” *Softly:* “Thank you for letting it be mine.”",
        "He handed me the choice and didn't watch to see which way I'd lean. That's trust.", { trust: 3, affection: 3 }),
      o("villain", "[Dread] Point out your name alone would make them sign", "One letter with my seal beside yours and your brothers will sign whatever you send.",
        "*She considers you with frank professional admiration.* “They speak of you in the capital the way old men speak of plague years.” *A thin smile.* “Yes. They would sign.” *She does not reach for the brush.* “Not yet. When Our brothers kneel, We would rather they were afraid of Us.”",
        "His name would do it in a day. I want it done in mine. He understood. He always understands that.", { awe: 3, affection: 1 },
        { req: { dread: 40 } })
    )
  ),

  talk(
    "fengzhi_t08",
    "Who Puts the Hairpin Back",
    "romance",
    { recruited: false, minAffection: 62, minQuestStage: 2, minMilestones: 2 },
    "Feng Zhi let her golden hairpin slide loose beside the star maps, and waited to see who would be the one to put it back.",
    S(
      "*She dismisses the attendants from the observatory one by one (the clerk, the tea-maid, the guard) until only you remain.* *Then, without comment, she leans over a star map, and her golden hairpin slides loose and rolls across the table toward you.* *She doesn't reach for it. She doesn't look at you. She simply keeps reading.*",
      o("charm", "Pick it up and hold it, saying nothing", "Pick up the pin and turn it in your fingers. Say nothing. Wait.",
        "*A full minute passes.* *Her hair loosens, strand by strand.* “You're holding something of Ours,” *she says at last, still reading.* “We wonder what you intend to do with it.” *Her voice is perfectly steady. Her ears are not.*",
        "He waited me out. No one waits me out. I've lost the first move.", { affection: 3, awe: 2 }),
      o("intimate", "Slide it back into her hair yourself", "Stand behind her and slide the pin back into her hair, slowly.",
        "*She stops breathing when your fingers touch her hair.* *When the pin is set, she turns her head just enough to look up at you.* “Presumptuous,” *she whispers.* “We didn't decree it.” *She doesn't move away.*",
        "He put it back. He touched my hair and put it back. I've never been so disappointed and so delighted.", { affection: 4 }),
      o("villain", "Pocket it and leave", "Pocket the hairpin, bow, and turn to leave.",
        "*“Stop.”* *It's the first time she has ever raised her voice in your hearing.* *She rises, hair half-down, and holds out her hand.* “That pin was Our mother's.” *A pause, her eyes dark.* “Make Us ask nicely, then. We're waiting to see if you will.”",
        "He took it and walked. I shouted. I never shout. I'm going to make him pay for that in ways he'll enjoy.", { awe: 3, affection: 2, corruption: 1 })
    ),
    S(
      "*She turns to face you fully, her hair falling loose over imperial silk.* “Since the first kiss,” *she says,* “We have been trying to decide who leads in this. We lead in everything. And yet you keep placing your stones before We've decided where We want them.” *She steps closer.* “It is intolerable.”",
      o("charm", "Offer her the lead, for tonight", "Then lead. Tonight, every move is yours.",
        "*Her eyes narrow, then gleam.* “Every move.” *She puts one hand flat on your chest and walks you backward until you're sitting in her chair.* “Hands on the armrests.” *She considers you.* “We'll tell you when you may move them. Possibly never.”",
        "He gave me the board. I've never been so careful with a gift.", { affection: 4, awe: 1 }),
      o("villain", "Take the lead without asking", "Take her by the waist and kiss her before she finishes deciding.",
        "*She makes a sound of pure outrage against your mouth, and then grips your collar and kisses you back, hard, as though she means to win it.* *When you part she's breathless and furious and radiant.* “Again,” *she commands.* “And this time We lead.”",
        "He didn't ask. I'd have had any other man flogged. I demanded a rematch.", { affection: 3, awe: 3, corruption: 1 }),
      o("noble", "Suggest you take turns, like the board", "Take turns. Like the board. Black, then white.",
        "*A slow smile.* “Turns.” *She considers it with genuine interest.* “Very well. We are white. White moves second and wins more often.” *She kisses you once, lightly: a single stone placed.* “Your move.”",
        "Turns. Equal play. He keeps offering me fairness and I keep not knowing what to do with it.", { trust: 3, affection: 3 })
    ),
    S(
      "*Much later, her head rests on your shoulder, hair spilled across both of you, the golden pin forgotten on the floor.* “Mother said never let them see you need anything.” *Her fingers trace your collar.* “I'm going to say something now, and you will not make me repeat it.”",
      o("intimate", "Listen, and promise never to repeat it", "Then say it. I'll never ask you to repeat it, and I'll never forget it.",
        "*A long silence.* “I need you,” *she says, so quietly it's almost a breath.* “There. Decreed. Irrevocable.” *She hides her face in your shoulder and refuses to come out for a very long time.*",
        "I said it. Mother's rule broke in my mouth like a sugared plum, and nothing else broke with it. I'll say it again in twenty years.", { affection: 4, trust: 3, jealousy: -2 }),
      o("charm", "Bet her she'll say it twice before dawn", "I bet you'll say it twice before dawn.",
        "*She lifts her head, scandalised.* “We shall not.” *She says it anyway: once, low, against your throat.* *Then again at the observatory door, as she sends you home before the night watch changes, so quietly the guards can't hear.* *At council the next day she denies both with great dignity.*",
        "Twice. He won the bet. I'll pay him in the only coin I've got that he wants.", { affection: 4, awe: 1 }),
      o("villain", "Tell her you already know what she'll say", "You don't need to say it. I know already.",
        "*She props herself up on one elbow and glares down at you.* “You don't know everything.” *She kisses you, fierce.* “I need you,” *she says against your mouth, like a challenge.* “Now you know. Now it's a weapon. Use it well.”",
        "I handed him the sharpest weapon I own. He knows how to hold a knife. I trust him not to cut.", { affection: 3, awe: 2, corruption: 1 })
    )
  ),

  talk(
    "fengzhi_t09",
    "Starlight Concessions",
    "romance",
    { recruited: false, minAffection: 75, minQuestStage: 3, afterTalk: "fengzhi_t08", minMilestones: 4 },
    "Feng Zhi summoned you back to the observatory after midnight to review the record of your first night there. She found one error in it, and corrected it thoroughly.",
    S(
      "*An official summons, on jade paper: 'It is decreed that the Sovereign of Cloudpeak shall attend the Princess in the observatory after midnight, unaccompanied, to review the record of a previous engagement.' Beneath, in her own hand, smaller: ‘There is no record. We burned it. Come anyway.’*",
      o("charm", "Arrive with a Crimson Blood Orchid", "Arrive with a single Crimson Blood Orchid and lay it on the weiqi board.",
        "*She picks it up, turns it in the starlight, and smiles: slow, dark, pleased.* “A schemer's flower.” *She tucks it behind her ear.* “How well you know Us.” *The last guard is already leaving; she doesn't watch him go.* “Lock the door.”",
        "He brought the flower of midnight plots. He knows exactly who I am. He likes it.", { affection: 3, awe: 1 }),
      o("noble", "Arrive with no gift, and early", "Arrive early, with nothing in your hands.",
        "*She looks at your empty hands, then up at your face.* “No gift.” *A pause.* “Good. Tonight We want nothing but you.” *The guards are already gone. The lamps, this time, she leaves burning.* “We want to see your face,” *she says, as if reading out a treaty clause.* “Last time We saw mostly stars.”",
        "He came with nothing. I wanted nothing else. How did he know?", { trust: 2, affection: 3 }),
      o("villain", "Send a counter-decree before arriving", "Send back a counter-decree: ‘The Sovereign accepts, on the condition that the Princess wears her hair down.’",
        "*When you arrive, her hair is down, every strand, and she is furious about it.* “We complied,” *she says, eyes blazing.* “Do not expect it to become a precedent.” *She locks the door herself.*",
        "He issued me a decree. I obeyed it. I'll hate him for that until morning, enthusiastically.", { awe: 3, affection: 2 })
    ),
    S(
      "*Beside the star-map cushions a weiqi board waits, a game already laid on it.* “Our first night here, stone for stone, from memory,” *she says, working the ties of your outer robe loose one by one, as if initialling clauses.* “We offered to play you for it, and you declined, and We decided everything, and We have been reviewing the record ever since.” *She steps back.* “We found one error. We never discovered what you would choose if you knew what you were giving up. So. The offer stands again.”",
      o("intimate", "Let her decide everything", "I'd rather not play. Decide everything. Again.",
        "*She laughs, delighted, and doesn't trouble to hide it.* “Wise. And consistent. We do approve of consistency.” *Her imperial silks slip to her feet in one practised movement; she has clearly had time to practise.* “Kneel,” *she says softly, and when you do, her hand in your hair is gentler than her voice, gentler even than the first time.*",
        "He knelt. Not as a subject. As a man who knew exactly what the gesture was worth to me.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Play for it: one game, stakes undefined", "One game. Winner decides. Stakes: everything.",
        "*Her eyes light.* “Everything.” *She sets out stones on a board beside the cushions.* *The game lasts eleven moves before she sweeps it aside with a sound of impatience.* “Draw. We decree a draw. Come here.”",
        "Eleven moves. I couldn't concentrate. I've never once failed to concentrate.", { affection: 4, awe: 1 }),
      o("villain", "Reverse it: tell her what she'll take off", "Turn it back on her: tell her, calmly, what she'll take off first.",
        "*She goes perfectly still.* “Insolent.” *She looks at you for a long, dangerous moment, then does exactly what you said, slowly, holding your gaze the whole time.* “Once,” *she breathes.* “We concede once. Remember how rare that is.”",
        "I conceded. To him. The first night he did all the conceding. Now the record is even, and I can't decide whether I mind.", { affection: 3, awe: 3, corruption: 1 })
    ),
    S(
      "*She draws you down among the star-map cushions, her hair a dark river over both of you, and stops a breath from your mouth.* “The first night here, We swore to be no one's princess until dawn,” *she whispers.* “We failed. We were a strategist the entire time.” *A breath, and the 'We' falls away.* “Tonight, tell me what I am, and I'll try to be only that.”",
      o("intimate", "'Mine, and entirely your own'", "Mine. And entirely your own. Both, always.",
        "*She holds the word in her mouth a moment, as if weighing whether it can be taxed.* “Both,” *she breathes, and kisses you, and this time she doesn't trouble with the curtains; the stars may watch.* *The last thing you see is the golden pin, discarded on the floor, catching the starlight.*",
        "Not a princess. Not a strategist. For nearly an hour, I managed it. A personal record.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "'The only opponent I'd ever lose to'", "The only opponent I'd ever be glad to lose to.",
        "*She laughs, breathless.* “Then lose,” *she commands,* *and pulls you down.* *Somewhere beneath the cushions a weiqi stone from the first night's game clicks against the floor and rolls away into the dark.*",
        "He lost. I lost. We both won. The scoring system is in disarray. I'll redraft it.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true }),
      o("villain", "'The Empress I'm going to make you'", "The Empress I'm going to make you.",
        "*Her breath catches, not at your hands, at the words.* “Empress,” *she repeats, like a vow.* *She pulls you down into the silks with a hunger that has nothing to do with thrones and everything to do with them.* *Someone's elbow knocks the lens aside, and the starlight goes out.*",
        "He promised me a crown in bed. I'll hold him to it. In bed, and out of it.", { affection: 3, awe: 3, corruption: 2, jealousy: -3 },
        { isFadeToBlack: true, req: { flag: "fengzhi_brothers_marked" } })
    )
  ),

  talk(
    "fengzhi_t10",
    "Whatever You Need Ruined",
    "romance",
    { recruited: false, minAffection: 85, minQuestStage: 4 },
    "Feng Zhi told you what she means to become in your court, and asked what you will say when she kneels in the Crimson-Jade Inner Pavilion. What she becomes depends on it.",
    S(
      "*The emerald spire's observatory, late. For once the weiqi board has been cleared; in its place lies a single sheet in her own hand, her jade seal resting on it as a paperweight. She is in black-and-gold silk.* “We have been considering what title We wish to hold in your court. Consort is too small. Partner is too mild.” *Her eyes are perfectly calm and a little frightening.* “We've drafted something. Hear it before you answer.”",
      o("noble", "Ask her to sit, as an equal, first", "Sit with me first. As an equal. Then tell me.",
        "*She hesitates, then sits, seal in her lap.* “As an equal.” *A faint smile.* “You'd make a queen of anyone you sat beside.” *She turns the seal over.* “But We don't want to be your equal, Sovereign. We want to be your blade.”",
        "He offered me equality. It's the right offer. It isn't the one I came for.", { trust: 3, affection: 2 }),
      o("charm", "Ask whether the draft has a penalty clause", "Does the draft have a penalty clause? Yours usually do.",
        "“One.” *Dry.* “If you ever let anyone else ruin something beautifully on your behalf, We shall ruin them, and then you, a little.” *She smiles thinly.* “We thought it fair.”",
        "He made a joke and I made a threat and we both smiled. That's our courtship.", { affection: 3, awe: 1 }),
      o("villain", "Tell her you already know what she'll ask", "You want to be the knife I don't have to hold. I know.",
        "*She lifts the jade seal off the sheet and turns it face up, so you can read the characters cut in it.* “You always see the move before We play it.” *She inclines her head.* “Yes. The court sees a gentle young master with a kind smile. We have played you at weiqi for a year. We know what sits behind the smile.” *Softly:* “We have no complaints about it.”",
        "He named it first. He always does. I've stopped resenting it. It means I'm seen.", { awe: 4, corruption: 1 })
    ),
    S(
      "“Every court in the Nine Provinces will come for you eventually,” *she says.* “Righteous sects, the Upper Tribunal, Our own brothers. You'll need someone who can sit at their tables, smile, and leave them bankrupt by spring.” *She sets her seal on the table between you.* “Make Us that. Whatever you need ruined…” *She lets the sentence hang.* “We'll finish it on Our knees, in your Pavilion, where it counts.”",
      o("villain", "Accept. Make her your blade in every court", "I accept. Be my blade in every court in the Nine Provinces.",
        "*Something fierce and joyful lights her face.* “Every court.” *She takes your hand and presses it to the seal, her fingers over yours.* “Then from that day We are no longer a princess in exile. We are a princess in service, of the only master We've ever chosen.” *Her seal taps her lips.* “Name the day.”",
        "I chose a master. The word should taste of chains. It tastes of victory.", { awe: 4, affection: 3, corruption: 3, demon: 2 }),
      o("noble", "Offer her an alternative: rule beside, not serve", "I'd rather you rule beside me than serve under me. Think about it before you kneel.",
        "*She looks at you the way she looks at a board she has already counted to the last stone.* “You'd still offer Us the clean road. Even now.” *She doesn't take her seal back.* “It's why We trust you with the dark one.” *Quietly:* “We've thought about it for a year. We choose this. Let Us choose.”",
        "He tried one last time to keep my hands clean. That's exactly why I'll dirty them for him.", { trust: 4, affection: 2, righteous: 1 }),
      o("intimate", "Ask what she wants for herself, not the court", "And what do you want? Not for the court. For you.",
        "*The question catches her off guard.* *After three stones placed:* “To never be rescued. To never be inventory. To be the one thing in your court you'd burn a province to keep.” *She meets your eyes.* “Is that too much?”",
        "I told him. All three. Mother, forgive me, I let him see I need something.", { affection: 4, trust: 3 })
    ),
    S(
      "*She doesn't kneel; she says an observatory floor is no place for it.* “In your Pavilion, before witnesses, We will kneel (the first time in Our life) and hold up this seal, and you will say the words, and black-gold runes will bloom on Our collar. The elders will whisper that you have darkened Us. Let them whisper; We chose the ink.” *Her voice is steady.* “Tonight, tell Us what you will say. We never walk onto a board We haven't seen.”",
      o("villain", "‘Rise, my Shadow Empress.’", "When you kneel, I'll say: ‘Rise, my Shadow Empress. Every court is yours to unmake.’",
        "*For one moment her calm breaks into a smile so radiant and so dangerous the starlight seems to dim.* “Shadow Empress.” *She tries the title the way she tastes a new wine, slowly, twice.* “Say it exactly so, on the day. We shall be listening to every syllable, and so will Heaven.”",
        "Shadow Empress. He named me a night early, so I'd have time to grow into it. I'll make the name true in every province.", { affection: 4, trust: 3, awe: 4, corruption: 4, demon: 2 },
        { req: { awe: 50 } }),
      o("intimate", "Promise to kneel and meet her", "When you kneel, I'll take the seal, then kneel too, so we're face to face, and say: together.",
        "*Her breath catches.* “You'd kneel back.” *She looks at you as if you'd played an illegal move and won with it.* “In front of the whole court.” *She presses her knuckles to her mouth until her voice steadies.* “Together, then. And do not dare warn anyone. We want to watch the elders' faces.”",
        "He'll kneel back. A Sovereign, on his knees, to meet me. I'll ruin the world for him. Gently, where he asks.", { affection: 4, trust: 4, awe: 3, corruption: 2 }),
      o("charm", "‘It is decreed: the Princess shall be mine.’", "When you kneel, I'll say: ‘It is decreed that the Princess shall be mine. Irrevocably.’",
        "*She laughs (genuinely, helplessly) and has to sit down on the edge of the star map.* “Irrevocable.” *She taps the seal against her lips.* “We checked the precedents. You're right; it can't be revoked. Say it on the day, in exactly that voice, and watch the elders choke.”",
        "He used my own words. In my own voice. I've never loved anyone for stealing from me before.", { affection: 4, trust: 3, awe: 2, corruption: 2 }),
      o("noble", "Remind her of the letter to Feng Ruo", "Before the runes, I'll remind you of Feng Ruo's letter. Be a blade that still knows who it spares.",
        "*She is quiet, the seal still in her hand.* “He wrote back,” *she says softly.* “Three pages. All smudged.” *She lowers her head.* “A blade that knows who it spares. Yes.” *A breath.* “Say it to Us just before the runes, on the day. We'll remember it when they bloom.”",
        "He made me remember my brother on the eve of giving myself to the dark. I'll be a kinder knife for it.", { affection: 3, trust: 4, awe: 2, righteous: 2 },
        { req: { flag: "fengzhi_brothers_spared" } })
    )
  ),
];

// =============================================================================================
// YAO LING — three-hundred-year-old lingzhi spirit; curious, sunny, shy-then-eager romance
// Branches: yaoling_promise_kept / yaoling_promise_hedged (t01) · yaoling_xiuyin_nudged /
// yaoling_xiuyin_untold (t05). Reads the Mu Qingyang and Correction flags.
// =============================================================================================

const yaoling: CompanionTalk[] = [
  talk(
    "yaoling_t01",
    "Good Dirt",
    "personal",
    { minChapter: 5 },
    "Yao Ling asked a question no one had ever answered honestly for her: whether Cloudpeak's furnaces will ever be hungry for her kind.",
    S(
      "*You find Yao Ling on her new plot of the Mystic Herb Terrace, elbow-deep in soil, chatting to a row of spirit-grass seedlings.* “…and that's the Sovereign, he's the one I told you about, no, he won't pick you, he's not that sort.” *She beams up at you, smudged to the shoulders.* “Sunlight! Come and meet everybody. Mind the third one, she's shy.”",
      o("noble", "Crouch and greet the seedlings properly", "Crouch down and greet the seedlings one by one, very politely.",
        "*She claps her muddy hands.* “Oh! You did it properly! Most people just pat them.” *She leans in, confidential.* “The third one's blushing. That's a good sign. Mm-hm.”",
        "He bowed to the grass. He didn't think it was silly. Or he did and he bowed anyway. Either's lovely.", { affection: 3, trust: 1 }),
      o("charm", "Ask the shy one what she thinks of you", "Ask the shy third seedling what she thinks of me.",
        "*Yao Ling puts her ear to the soil with enormous seriousness.* “She says…” *a giggle* “…she says you smell like old roots and she'd like you to stand there a bit longer because you're warm.” *Pause.* “That might be me. I might be translating badly.”",
        "I said the warm part. Not the seedling. Oops. Mm-hm. He noticed.", { affection: 3 }),
      o("villain", "Note the terrace soil is excellent for alchemy herbs", "This soil will grow excellent alchemy herbs. The Alchemy Hall will be pleased.",
        "*Her hands go still in the dirt.* “Alchemy herbs.” *She looks at her seedlings.* “…Mm. They're all alchemy herbs, really. Everything green is, to someone.” *She smiles, but her leaves droop just slightly.*",
        "He meant nothing by it. Humans never do. It still prickles.", { awe: 1, affection: -1 })
    ),
    S(
      "*She sits back on her heels.* “When I was a mushroom, for two hundred years, I watched people walk up the cliff and pick my brothers and sisters. They'd hold them up and say ‘Oh, a good one,’ and then they'd go into a basket and then into a furnace and then into somebody's mouth.” *Cheerfully:* “It's why I took human shape, mostly. Spite. Nobody puts a person in a basket.”",
      o("noble", "Tell her she was right to be spiteful", "Spite's a good reason to become a person. Better than most.",
        "*She laughs, delighted.* “Isn't it?” *She wipes her nose and leaves a streak of dirt.* “Shen Lian says I should have a nobler reason by now. I've had three hundred years and spite's still working.”",
        "He agreed with my spite. I like him so much. Is that allowed this quickly?", { affection: 3, trust: 1 }),
      o("intimate", "Ask what it felt like, watching", "What did it feel like, watching?",
        "*The cheer flickers.* “Like… a field when the frost comes. Everything going quiet one by one.” *She picks at the soil.* “I used to count them. I lost count somewhere in the second century. It's the only thing I've ever lost count of. Mm.” *Then, brightly:* “Anyway! Want to see my compost?”",
        "Nobody ever asked what it felt like. I told him and then panicked and offered compost.", { trust: 3, affection: 2 }),
      o("charm", "Point out people do put people in baskets", "In my experience people put people in baskets all the time.",
        "“Not physically.” *She thinks about it.* “…Well. Sometimes physically.” *She looks horrified, then giggles.* “Oh no. I've been a person for a hundred years under a false impression.”",
        "He made my worst memory a joke and I laughed. Shen Lian does that too. It helps.", { affection: 2 })
    ),
    S(
      "*She pats the soil around the last seedling and doesn't look up.* “Can I ask you something, Sunlight? Your Alchemy Hall has nine tripods. They're very good tripods. If one day the sect needed a pill that only a spirit herb could make…” *her voice stays light* “…what would you do?”",
      o("noble", "Promise: never, at any price", "Never. Not at any price. No furnace on this mountain will ever take a spirit, and I'll break any that tries.",
        "*She looks up, and her eyes are very bright.* “At any price.” *She wipes her face with a muddy wrist.* “Mm-hm. I'm going to tell the seedlings. They'll want to hear it from me.” *She whispers to each, then crawls over and hugs your knees, briefly, fiercely.*",
        "Never. He said never. I'll plant that word somewhere it can't be dug up.", { trust: 4, affection: 3, righteous: 2 },
        { setFlag: "yaoling_promise_kept" }),
      o("villain", "Answer honestly: it would depend on the need", "I won't lie to you. It would depend on the need, and on whether you agreed.",
        "*She tilts her head like a sprout leaning toward light.* “On whether I agreed.” *She pats the seedling.* “…That's more honest than anyone's been. They usually say 'never' and keep the basket behind their back.” *A wobbly smile.* “I'll remember you asked me first.”",
        "He didn't lie. It frightened me. It's also the first time a human has said 'if you agreed'.", { awe: 2, trust: 1, affection: -1, corruption: 1 },
        { setFlag: "yaoling_promise_hedged" }),
      o("charm", "Say the tripods are terrified of her", "The tripods are terrified of you. Shen Lian told them you bite.",
        "*She bursts out laughing.* “I do bite!” *She bares her teeth at the distant Alchemy Hall.* “Good. Let them be scared.” *Then, quieter:* “…That wasn't an answer, Sunlight. But I liked it. Ask me again another day.”",
        "He dodged. Kindly. I'll let him dodge. For now.", { affection: 3 })
    )
  ),

  talk(
    "yaoling_t02",
    "The Year the Bamboo Flowered",
    "personal",
    { minAffection: 25, afterTalk: "yaoling_t01" },
    "Yao Ling told you a story from her mushroom centuries, the kind she usually hides behind cheerful asides. The scar on her forearm has a history.",
    S(
      "*Rain on the Herb Terrace. Yao Ling sits under a broad lotus leaf like a parasol, bare feet in a puddle, perfectly content.* “When I was a sprout this valley was a swamp,” *she announces as you join her.* “And the year the bamboo flowered, every rat in the province came to eat the seeds. I watched a fox eat nine in an afternoon. I was very impressed.”",
      o("charm", "Ask how a mushroom watches anything", "How does a mushroom watch anything? You don't have eyes.",
        "“Rude!” *She splashes you.* “I had… a sense. Of things.” *She wiggles her fingers.* “Like when you know someone's behind you. All the time. In every direction.” *She tilts her head.* “You've got it too, a bit. You always know where everyone is.”",
        "He wanted to know how I saw. Not what I saw. How. Shen Lian never asked that.", { affection: 3, trust: 1 }),
      o("noble", "Sit in the puddle with her", "Kick off your boots and put your feet in the puddle beside hers.",
        "*She stares at your bare feet, then squeals.* “You did it!” *She wiggles her toes against yours.* “Gu Wen would faint. Two of us! It's a movement now.”",
        "His feet in my puddle. A Sovereign! I'm going to tell the whole grove.", { affection: 4 }),
      o("villain", "Ask what the fox tasted like to her", "Did you envy the fox? Something that eats and isn't eaten?",
        "*She blinks.* “Oh.” *She thinks about it very seriously.* “…Yes. A bit. For a century or so.” *She looks at her hands.* “Then I decided I didn't want to be the fox either. I wanted to be the thing that grows back.”",
        "He asked the dark question. I gave him the answer I worked out over a hundred years. It held.", { awe: 2, trust: 1 })
    ),
    S(
      "*She rolls up her sleeve, almost absently, and you see it: a pale ring-shaped scar on her forearm.* “Someone cut a slice off me once. When I was still a mushroom.” *Her voice stays bright, too bright.* “It went into a longevity pill for a king. He lived to ninety. I like to think I helped.”",
      o("intimate", "Take her arm gently and look at it", "Take her arm gently and look at the scar without saying anything.",
        "*She stops humming, and the grove seems to stop with her.* *Her leaves rustle, though there's no wind.* “It doesn't hurt,” *she says.* “Mostly. In winter it aches.” *She doesn't pull her arm away.* “People look at it and then look away. You're still looking.” *A leaf by her ear curls shut, then slowly opens again.*",
        "He looked. He didn't look away. My whole body went quiet like before a storm.", { affection: 3, trust: 3 }),
      o("noble", "Ask the king's name", "What was the king's name?",
        "“King Rui of the Western Marches.” *Instantly.* “He had a nice beard. He died in his sleep.” *She pulls her sleeve down.* “I looked it up, when I learned to read. I wanted to know if he was a good king.” *Small voice:* “He wasn't, really.”",
        "He asked the name. He'll remember it. Somebody besides me will remember King Rui owes me.", { trust: 3, righteous: 1 }),
      o("charm", "Say the king got the better end of the deal", "The king got ninety years. You got to be you. I'd say you won.",
        "*She considers this with her head on one side.* “I did win, didn't I?” *A grin spreads.* “He's dead and I'm in a puddle with the Sovereign of Cloudpeak.” *She splashes triumphantly.* “Ha! King Rui! Ha!”",
        "He turned my scar into a victory. I'm going to gloat at the king's tomb one day.", { affection: 3 })
    ),
    S(
      "*The rain eases. She pulls her sleeve down, then up again, then down.* “Shen Lian says I should be angrier about it. Gu Wen says I should be sadder. Xiu Yin…” *her ears go pink* “…Xiu Yin didn't say anything, she just played a very sad tune. What do you think I should be, Sunlight?”",
      o("noble", "Whatever you are. There's no should", "Whatever you actually are. There isn't a 'should' for something like that.",
        "*She lets out a long breath that rustles her hair.* “No should.” *She leans her head on your shoulder.* “That's the nicest thing. I'm mostly… cross. And a bit proud. And it aches in winter.”",
        "No should. I'll tell Shen Lian. She'll grumble. Then she'll agree.", { trust: 4, affection: 2 }),
      o("villain", "Angry. Anger grows back stronger", "Angry. Anger is like you: cut it, and it grows back thicker.",
        "*She sits up and considers this.* “Like pruning.” *Slowly:* “…I've never been properly angry. Not once in three hundred years. I wouldn't know where to put it.” *She looks at her hands.* “Show me sometime?”",
        "He wants me angry. It feels like a seed I don't know the name of.", { awe: 2, corruption: 2 }),
      o("charm", "Ask about Xiu Yin's very sad tune", "Xiu Yin played you a sad tune? Just for you?",
        "*Her whole face goes scarlet.* “It wasn't for me! It was… she was practicing! By the bamboo! Near my window!” *She hides under the lotus leaf entirely.* “…It was a very good tune,” *comes the muffled voice.*",
        "He noticed I mentioned her. I didn't notice I mentioned her. I mention her a lot, don't I.", { affection: 2, jealousy: -1 })
    )
  ),

  talk(
    "yaoling_t03",
    "The Most Beautiful Sacrifice",
    "lore",
    { minAffection: 30 },
    "Yao Ling made you read her the line the Script wrote for her death. Then she told you what she thinks of the Heavenly Dao, in a mushroom's terms.",
    S(
      "*She marches into your study with a determined expression and a cup of spirit-grass tea for you.* “Sunlight. I want to hear the line. The one the Script wrote about me and the cauldron.” *She sits very straight.* “Shen Lian won't tell me. She says I'd cry. I won't cry. I'm three hundred.”",
      o("noble", "Tell her exactly, without softening", "It calls your death 'the most beautiful sacrifice of the era'. You offer your heart to his cauldron for the Nine-Leaf Pill.",
        "*She doesn't cry. She sits very still, and her leaves go flat against her head.* “Beautiful.” *Even the moss around her goes quiet.* “Whoever wrote that has never been a mushroom.”",
        "Most beautiful. As if I'd be decorative while dying. Mm. I'm not crying. I said I wouldn't.", { trust: 4 }),
      o("intimate", "Tell her, and hold her hand while you do", "Take her hand first. Then tell her, quietly.",
        "*Her fingers tighten on yours with each word.* *When you're done she breathes out slowly.* “Oh. “Offer.” It says I'd offer.” *Small voice:* “That's the worst part. That it thinks I'd want to.”",
        "He held on through the whole sentence. I think I'd have run if he hadn't.", { trust: 3, affection: 3 }),
      o("charm", "Paraphrase it as badly written melodrama", "It's dreadful prose. ‘Most beautiful sacrifice of the era.’ I've read better on teahouse walls.",
        "*She snorts tea.* “It doesn't!” *You assure her it does.* “Oh, that's…” *She giggles helplessly.* “Even my death is badly written! How insulting! I'd at least want a good line.”",
        "He made Heaven's poetry sound like a bad tavern song. It's much less frightening now.", { affection: 3 })
    ),
    S(
      "“Here's what I think about your Heavenly Dao.” *She sets down her cup, very serious, very small, very old.* “It's a gardener. A big one. And it decided some plants are crops and some are weeds and some are compost for the crops.” *She frowns.* “Gardeners do that. I've watched. But gardeners don't usually lie to the compost about how lovely it'll be.”",
      o("noble", "A good gardener asks the plants", "A good gardener would ask the plants what they want to be.",
        "*She beams at you as though you've passed a very important test.* “Yes! Exactly! Nobody ever asks the plants!” *She grabs both your hands.* “You'd be a good gardener. You asked me. On the first day. You asked if I wanted to stay.”",
        "He'd ask the plants. He's the first gardener I've ever liked.", { affection: 3, trust: 2, righteous: 1 }),
      o("villain", "Then we'll uproot the gardener", "Then the gardener's the one that needs pulling up by the roots.",
        "*Her eyes go wide.* “Uproot Heaven?” *She looks at the ceiling as if expecting lightning.* *None comes.* *A slow, wondering grin.* “Mm-hm. I'd help. I'm very good at roots. I know exactly where they're weakest.”",
        "Uproot the gardener. It sounds wicked. It sounds like spring.", { awe: 3, corruption: 2 }),
      o("charm", "Ask what kind of plant she thinks I am", "Then what kind of plant am I? Crop, weed or compost?",
        "*She wriggles her bare toes and thinks about it with narrowed eyes.* “None. You're… a very old tree that somebody cut down, and it grew back from the stump without asking.” *She shrugs.* “Those are the scariest. Gardeners hate them.”",
        "I said the true thing without meaning to. He went quiet. I think I was right.", { awe: 2, affection: 2 })
    ),
    S(
      "*She hugs her knees.* “The cauldron's been humming at me across the valley for a year, Sunlight. Like a hungry person looking at a bowl. I was too polite to say so.” *She looks up.* “I don't want to be polite any more. What should I do with it? The hunger, I mean. It's still out there.”",
      o("noble", "Out-grow it. Your own pill, your own hands", "Beat it at its own art. Enter the contest it means you to die in, and make your own pill, with your own hands.",
        "*She sits bolt upright.* “Enter the contest?” *Her leaves rustle wildly.* “I've watched humans make pills for three hundred years. I know every mistake they make.” *A slow, dazzling smile.* “Oh. Oh, that would be so rude. Mm-hm. Yes.”",
        "Make my own pill. In front of the cauldron. Oh, I'm going to be so rude to it.", { trust: 3, affection: 2, awe: 1 }),
      o("villain", "Starve it. Then let it choke", "Starve it. Let it reach for you and find nothing. Hungry things make mistakes.",
        "*She shivers, not entirely from fear.* “Starve it.” *She hugs her knees tighter.* “I'd like to watch it choke. Is that awful?” *You tell her it isn't. She smiles, small and sharp.* “Then I'd like to watch it choke.”",
        "I want to see it choke. I've never wanted anything to hurt before. It feels like thorns growing.", { awe: 2, corruption: 2 }),
      o("intimate", "Tell her she can hide behind you until then", "Until then, if it hums too loudly, come and stand behind me. It can't hear you over me.",
        "*She tilts her head, listening to something far away.* “…It's quieter here. It is. Near you.” *She shuffles closer on the cushion until her shoulder touches your arm.* “I'll just stay here, then. For the acoustics.”",
        "It's quieter next to him. I'm not imagining it. I tested it twice.", { affection: 4, trust: 1 })
    )
  ),

  talk(
    "yaoling_t04",
    "Shoes",
    "banter",
    { minAffection: 35 },
    "Gu Wen and Yao Ling have been at war over shoes for months. You were drafted as a mediator. Nobody won. Everyone got socks.",
    S(
      "*Gu Wen, on the mountain this season with his medicine chest, is standing in the clinic doorway holding a pair of soft cloth shoes like a peace treaty. Yao Ling is standing on the Herb Terrace wall, barefoot, arms folded.* “Patient,” *Gu Wen says without turning,* “please inform the herb spirit that frostbite does not care how old she is.” *Yao Ling:* “Please inform the physician I'm three hundred years old and I have roots.”",
      o("charm", "Take Yao Ling's side, loudly", "I'm with the herb spirit. Shoes are a human conspiracy.",
        "*Yao Ling cheers and jumps off the wall into your arms.* “Sunlight agrees!” *Gu Wen closes his eyes.* “Hm. Two patients with no sense. My burden doubles.” *He sets the shoes on the wall anyway, in case.*",
        "He took my side! In front of Gu Wen! I'm going to need a bigger wall.", { affection: 3 }),
      o("noble", "Ask Gu Wen why it matters to him", "Gu Wen, why does it matter so much to you?",
        "*He's quiet a moment.* “Spirit herbs pull qi from the soil through the feet. In frost, they pull cold instead.” *He looks at Yao Ling, not you.* “She went pale last winter. She didn't notice. I did.” *Yao Ling stops grinning.*",
        "Gu Wen noticed I went pale. I didn't know anyone noticed. The shoes aren't about shoes.", { trust: 2, affection: 2 }),
      o("villain", "Order her to wear the shoes", "Yao Ling. Shoes. That's an order.",
        "*She gasps, scandalised.* “An order!” *She hops down, snatches the shoes, puts them on with enormous dignity… on the wrong feet.* “There. Obeyed.” *Gu Wen covers his face.* *She sticks her tongue out at you.*",
        "He ordered me. I obeyed perfectly wrongly. He laughed. I win.", { awe: 1, affection: 1 })
    ),
    S(
      "*Negotiations move to the clinic steps, with tea.* “Compromise,” *Gu Wen proposes.* “Shoes in frost. Bare feet in rain.” *Yao Ling:* “Bare feet in frost, shoes in…” *she thinks hard* “…in council meetings, because the floor is boring.” *They both look at you.*",
      o("noble", "Propose socks: soft, knitted, root-friendly", "Socks. Knitted spirit-silk, thin enough to feel the soil through, warm enough for frost.",
        "*A long silence.* *Gu Wen strokes his chin.* “…Hm. Breathable. Qi-permeable.” *Yao Ling narrows her eyes.* “Can they be green?” *They can.* “…Mm-hm. Fine. Green socks. But I'm choosing the pattern.”",
        "Socks! The Sovereign solved the shoe war with socks! Gu Wen looked like he wanted to kiss him.", { trust: 2, affection: 3 }),
      o("charm", "Suggest she wear shoes only to annoy Shen Lian", "Wear them only when Shen Lian's around. She'll be so confused.",
        "*Yao Ling's eyes go round with delight.* “She'd think I'd grown up.” *Gu Wen, unexpectedly:* “She'd think I'd won.” *He considers.* “…I accept this compromise.” *Yao Ling high-fives him. Gu Wen looks at his own hand in mild astonishment.*",
        "Gu Wen high-fived me. Three hundred years and I've finally seen everything.", { affection: 3 }),
      o("villain", "Declare a sect-wide barefoot day to spite Gu Wen", "I hereby declare tomorrow a sect-wide barefoot day.",
        "*Gu Wen sets his tea down with great precision.* “Seventeen cases of chilblains. I'll bill you.” *Yao Ling is laughing so hard she falls off the step.* “Barefoot day! I'm going to tell everybody! Even Shen Lian! She'll pretend not to laugh!”",
        "Barefoot day! The whole sect! Gu Wen is going to be so busy. I'm going to bring him tea.", { affection: 3, awe: 1 })
    ),
    S(
      "*Later, alone with you on the terrace, Yao Ling wiggles her toes in the grass and goes thoughtful.* “Gu Wen fusses like a nervous uncle. Shen Lian scolds like a mother. You…” *she squints at you* “…you don't fuss. Why don't you fuss, Sunlight? Don't you worry?”",
      o("intimate", "I worry. I just trust you more", "I worry. I just trust you to know your own roots better than I do.",
        "*She stops wiggling.* “Trust me.” *She says it like a word in a new language.* “Everybody looks after me. Nobody trusts me.” *She tucks her feet under her, suddenly shy.* “I'll wear the socks. For you. Not for Gu Wen. Don't tell him.”",
        "Trust. He trusts me. I'll wear a hundred pairs of socks.", { affection: 4, trust: 3 }),
      o("charm", "I fuss secretly. I bribed the frost", "I do fuss. I just do it secretly. I've had words with the frost.",
        "*She giggles.* “You can't bribe frost.” *A pause.* “Can you?” *She looks at the sky suspiciously.* “…It has been very mild this year. Sunlight. Did you bribe the weather?”",
        "I think he bribed the weather. I've decided to believe it.", { affection: 3 }),
      o("noble", "Admit you were afraid at the Pill Conference", "I fussed once. At the Pill Conference, when the cauldron turned toward you. I haven't stopped since.",
        "“You were scared.” *She goes as quiet as the herb rows before rain.* “You didn't look scared. You looked like a mountain.” *Softly:* “Thank you for being scared for me.”",
        "He was scared for me. Under all that mountain. Nobody's ever been scared for me except Shen Lian.", { trust: 3, affection: 3 })
    )
  ),

  talk(
    "yaoling_t05",
    "Very Well-Watered Bamboo",
    "personal",
    { minAffection: 40 },
    "Yao Ling asked why her leaves rustle when Xiu Yin plays the flute. Whether she finds out now or later is partly up to you.",
    S(
      "*Dusk. Yao Ling is watering the bamboo outside the Scripture Tower with a very large can. The bamboo is visibly drowning.* *From the tower window above, a flute is playing.* “Sunlight!” *She doesn't stop watering.* “Is it possible to over-water bamboo? Asking for a… for the bamboo.”",
      o("charm", "Note it's the third time today", "That's the third time today. The bamboo is going to need a boat.",
        "*She looks down at the swamp around her feet.* “…Oh.” *She looks up at the window.* *The flute pauses, then continues.* “I like the sound from here,” *she mumbles.* “It's good acoustics. For the bamboo.”",
        "He counted my watering trips. Of course he did. He notices everything. Does Xiu Yin?", { affection: 2 }),
      o("noble", "Take the can and set it down gently", "Take the watering can, set it down, and sit with her under the window.",
        "*She sits without protest.* *For a while you both just listen. The flute plays something slow and complicated.* “She writes it in her array notes,” *Yao Ling whispers.* “The music. As diagrams. I saw one once. It was the most beautiful thing.”",
        "He sat and listened with me. He didn't say why I was there. I think he knows why I was there.", { trust: 3, affection: 2 }),
      o("villain", "Ask whether she knows she's courting", "You know you're courting her, don't you?",
        "*She drops the watering can on her own foot.* “I'm… what? No! I'm watering!” *The flute above misses a note.* *Yao Ling stares up at the window in horror, then back at you.* “…Oh no. Am I?”",
        "He said it out loud and now it's true. Things are true once someone says them. That's the rule.", { awe: 1, affection: 1 })
    ),
    S(
      "“My leaves rustle when she plays,” *Yao Ling confesses, hugging her knees.* “Only for her. Not for Shen Lian or the birds or anyone. And when she talks to me my roots go warm. And I keep wanting to show her things. Moss. Beetles. A really good stone.” *She looks at you helplessly.* “Is that a disease? Gu Wen would know. I'm too embarrassed to ask Gu Wen.”",
      o("noble", "It's not a disease. It has a name", "It's not a disease. It has a name. You know what it is.",
        "*She counts something in leaves, under her breath, and loses her place.* *The flute plays on above.* “…Mm.” *Very small:* “But I also… with you… Sunlight, my leaves rustle for you too. Different. Both. Is that allowed? Is that a thing people do?”",
        "Two names. Both rustling. Nobody wrote a diagram for this.", { trust: 3, affection: 3 }),
      o("charm", "Diagnose her with 'beetle-showing syndrome'", "Severe beetle-showing syndrome. Incurable, I'm afraid. Highly contagious.",
        "*She giggles helplessly.* “Contagious!” *Then, slowly:* “…Do you think she's caught it? She did show me a diagram once. That's like a beetle. For her.”",
        "A diagram is like a beetle. She showed me one. Oh. Oh!", { affection: 3 }),
      o("intimate", "Tell her hearts can hold more than one", "Hearts aren't pots. They can hold more than one root.",
        "*She looks up at you, startled.* “More than one.” *Her leaves rustle, hard.* “You'd… you wouldn't mind? If I liked her too? Even while…” *she goes pink* “…even while I like you?”",
        "He said more than one. He meant it. I could cry. I'm going to water something instead.", { affection: 4, trust: 1, jealousy: -2 })
    ),
    S(
      "*The flute stops. The tower window creaks. Xiu Yin's face appears briefly, sees Yao Ling, goes scarlet, and vanishes.* *Yao Ling grips your sleeve.* “Sunlight. What do I do? Tell her? Don't tell her? You're good at knowing what happens next.”",
      o("noble", "Bring her something. A beetle, even", "Bring her something you found. The really good stone. She'll understand.",
        "*Yao Ling stares at you, then digs in her pocket and produces a smooth grey stone with a white ring around it.* “I've been carrying it for a week,” *she whispers.* *She climbs the tower stairs. Ten minutes later the flute begins again: the same piece, but brighter.*",
        "She took the stone. She held it like an array crystal. She played me a song with my name in it. I think. I'll ask her. Someday.", { trust: 3, affection: 3, jealousy: -2, righteous: 1 },
        { setFlag: "yaoling_xiuyin_nudged" }),
      o("charm", "Water the bamboo one more time, loudly", "Water the bamboo one more time. Very loudly. Let her come down.",
        "*Yao Ling takes the can and pours with enormous ceremony, humming.* *The tower door opens. Xiu Yin comes out, pretending to check the bamboo.* “…It's very wet,” *she says faintly.* “Mm-hm,” *says Yao Ling.* *You quietly leave them both standing in the swamp.*",
        "She came down! For the bamboo! We stood in the mud for an hour and didn't say anything and it was perfect.", { affection: 3, jealousy: -1 },
        { setFlag: "yaoling_xiuyin_nudged" }),
      o("villain", "Wait. Let it ripen", "Wait. Let it ripen a while. Fruit picked too early is sour.",
        "*Yao Ling considers this with the seriousness of a herbalist.* “…That's true about fruit.” *She lets go of your sleeve.* “I'll wait. I'm good at waiting. I waited two hundred years to have legs.” *But she looks up at the window until the flute stops for the night, and a while after.*",
        "Wait, he said. I'll wait. It's easy, waiting. It's the easiest thing I know. Why does it ache?", { awe: 1, affection: -1 },
        { setFlag: "yaoling_xiuyin_untold" })
    )
  ),

  talk(
    "yaoling_t06",
    "The Boy Who Couldn't Stop It",
    "reaction",
    { minChapter: 6, minAffection: 40 },
    "Yao Ling made peace, or didn't, with what you did to Mu Qingyang and his cauldron. She has opinions. She's three hundred.",
    S(
      "*A letter has arrived for Yao Ling. It smells of cauldron smoke. She holds it at arm's length with two fingers.* “From Mu Qingyang. I haven't opened it.” *She looks at you.* “Tell me what happened to his cauldron first. All of it. Then I'll decide whether to read it or compost it.”",
      o("noble", "Its luck went back to the herbs it fed on", "The cauldron's stolen fortune went back into the Sanctuary's herbs. He buried the cauldron and asked Gu Wen to teach him medicine the slow way.",
        "*Her leaves lift, every one.* “Back to the herbs.” *She closes her eyes.* “The bamboo grew a hand's height overnight. I felt it from here. I thought I dreamed it.” *She opens the letter at last.* “…He's apologising. He spelled 'lingzhi' wrong.”",
        "All those little lives it ate, given back. I'll forgive him the spelling. Mm-hm.", { trust: 3, affection: 3, righteous: 2 },
        { req: { flag: "mu_qingyang_released" } }),
      o("villain", "I drank it. Every year of virtue it stole", "I drank the cauldron's hunger and every year of herb-virtue it ever stole.",
        "*Every leaf in her hair folds shut at once, like a touched mimosa.* “Every year.” *Very small:* “There were herb spirits caught in it, Sunlight. Old ones. Older than me.” *She looks at your chest, where your qi sits.* “Did… did they get out first?” *When you nod, she lets out a breath.*",
        "He ate the thing that wanted to eat me. My cousins got out first. I don't know what I feel. Two things. Both loud.", { awe: 3, trust: -1, corruption: 2 },
        { req: { flag: "mu_qingyang_harvested" } }),
      o("charm", "It brews for us now. On a short chain", "The boy and the cauldron brew for Cloudpeak now. It answers to me.",
        "*She frowns at the letter.* “It's still hungry, then.” *She looks toward the Alchemy Hall.* “Just… fed on a schedule.” *She rubs one bare foot over the other, the way she does when the ground feels wrong.* “Does it hum at me still? Here?” *You promise it doesn't. She seems to believe you. Mostly.*",
        "It's on a leash. His leash. I trust his hand on a leash more than Heaven's. Still. I'll walk the long way round the Alchemy Hall.", { trust: 1, awe: 2, corruption: 1 },
        { req: { flag: "mu_qingyang_exploited" } }),
      o("noble", "Ask what she'd want for him", "Before I say, what would you want for him?",
        "“I'd want him to stop.” *Simply.* “Not die. Just stop. Like a frost stops.” *She turns the letter over.* “He wasn't cruel. He just never asked what it ate.”",
        "He asked what I'd want. He always asks me first. I'll never get used to it.", { trust: 2, affection: 1 })
    ),
    S(
      "“When the cauldron dragged at me at the Pill Conference,” *she says,* “he tried to stop it. He couldn't. And for one moment he looked at me and understood what he was.” *She rubs her arms.* “I keep seeing his face. Is it strange to feel sorry for the boy whose pot wanted to eat me?”",
      o("noble", "No. It's the most person thing in the world", "No. It's the most human thing in the world. You're better at being a person than most people.",
        "*She sniffles.* “Better than most people.” *A wet giggle.* “That's a very low bar, Sunlight. I've watched people for three hundred years.” *She leans against you.* “…Thank you, though.”",
        "Better at being a person. Mm. That's going in the grove, carved on a stone.", { trust: 3, affection: 2 }),
      o("villain", "Pity is a luxury. Don't spend it on him", "Pity's a luxury. Don't waste it on the boy who carried the knife.",
        "*She frowns.* “He didn't know it was a knife.” *A pause.* “…But he carried it.” *She folds the letter very small.* “I'll keep a little pity. A seed's worth. Not the whole field.”",
        "He's right and I'm right. A seed's worth of pity. Enough to grow back, not enough to choke.", { awe: 2, corruption: 1 }),
      o("intimate", "Tell her she saved him too, in a way", "When he looked at you and understood, that was the first true thing Heaven ever let him see. You gave him that.",
        "*She stares at you.* “I gave him something.” *She turns the letter over twice, as if the answer were written on the back.* “…That's nicer than being the thing he took.” *She tucks the letter in her sleeve.* “I'll write back. Short. Very short.”",
        "I gave him a true thing. I didn't know I could give and not be eaten. That's new.", { affection: 3, trust: 2 })
    ),
    S(
      "*She picks up a trowel and stabs it into the soil, decisive.* “Shen Lian says I should let it go. Gu Wen says I should talk about it. I want to do something with my hands. What would you do, if a pot had tried to eat you?”",
      o("noble", "Plant something where it can't reach", "Plant something. Somewhere it can never reach. Something that's only yours.",
        "*She brightens like sunrise.* “Plant something.” *She's already digging.* “A snow lotus. Gu Wen has one in the clinic he's been trying to keep alive. I'll steal it and save it. That's a good revenge.”",
        "A snow lotus, stolen and saved. Best revenge in three hundred years. Mm-hm.", { affection: 3, trust: 2 }),
      o("charm", "Make your own perfect pill and send it to him", "Make a perfect pill with your own hands, and send it to him with a note: 'This is how it's done.'",
        "*She gasps, delighted.* “That's so rude!” *She's already reaching for her clay furnace.* “No cauldron, no hearts, just herbs and skill.” *A wicked little grin.* “I'll put a bow on it.”",
        "A pill with a bow. Shen Lian will laugh herself sick. He'll understand. He'll hate it. Perfect.", { affection: 3, awe: 1 }),
      o("villain", "Burn something that belonged to it", "Burn something. I kept one of the cauldron's bronze runes. It's yours.",
        "*She takes the small bronze plate from your hand and turns it over. It's still faintly warm.* *She holds it up to her ear first, the way she listens to seeds, and her mouth goes thin.* *Then she walks to the brazier and drops it in.* *When it melts, every leaf in her hair unfolds at once.* “Gone. Mm-hm.”",
        "I watched a piece of it melt. I felt big. I didn't know I could feel big.", { awe: 2, affection: 2, corruption: 1 })
    )
  ),

  talk(
    "yaoling_t07",
    "Shen Lian's Forbidden Diagrams",
    "romance",
    { minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the kiss on the dewy terrace, Yao Ling has been doing research. She has questions. Many of them are illustrated.",
    S(
      "*She ambushes you in the Scripture Tower stacks with a scroll clutched to her chest and a look of tremendous scholarly purpose.* “Sunlight. I have questions. About the bits humans do after the bit on the terrace.” *Her ears are already pink.* “Shen Lian's notes are very thorough but they're written for two humans and I'm not entirely sure which parts apply to lingzhi.”",
      o("charm", "Ask which chapter she's reached", "How far have you got in the notes?",
        "“Chapter four.” *Instantly.* “I've read it six times. Four before the terrace and two after, which is a completely different experience.” *She unrolls the scroll a crack and then snaps it shut, scarlet.* “There's a diagram in chapter four that I think is physically impossible. I'd like a second opinion.”",
        "Chapter four. I said chapter four out loud to the Sovereign. Three hundred years of dignity, gone.", { affection: 3 }),
      o("noble", "Tell her there's no hurry to any chapter", "There's no hurry. We can stay on chapter one as long as you like.",
        "*She frowns at you, puzzled.* “But I want to get to chapter four.” *She considers.* “…Slowly, though. Shen Lian says the first chapters are the best part and people rush them.” *She tucks the scroll under her arm.* “Can we do chapter one again? Now?”",
        "No hurry. He means it. That makes me want to hurry. That's backwards. Plants are backwards sometimes.", { trust: 3, affection: 2 }),
      o("intimate", "Offer to read it with her", "Show me. We'll read it together.",
        "*She hesitates, then unrolls it on the reading desk between you.* *Within a page her shoulder is pressed against yours and her breath has gone quick.* “This bit,” *she whispers, pointing.* “Is it nice? It looks nice. It looks complicated.” *She doesn't take her finger off the diagram.*",
        "Reading chapter four next to him was much worse than reading it alone. Better. Worse. Both.", { affection: 4 })
    ),
    S(
      "*She's backed up against the shelves now, scroll forgotten on the floor, your hands on her waist.* “I've worked out the main problem,” *she says breathlessly.* “The notes are written for two humans, and I'm a lingzhi wearing a human shape. Sometimes, when I'm happy, the shape forgets itself.” *A leaf has sprouted behind her ear as she speaks.* *She looks up, very earnest.* “Do you mind? That I'm not all the way a person?”",
      o("intimate", "Kiss her, then tell her she's every bit a person", "Kiss her, slowly, then tell her: you're every bit a person, and green is my favourite colour.",
        "*She melts against the shelves.* *When you pull back her eyes are enormous and a small vine has curled out of her hair and around your wrist without either of you noticing.* “Favourite colour,” *she whispers.* “I'm going to grow so much green.”",
        "A vine grew out of me and held him. I didn't do it on purpose. I didn't take it back either.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Insist on a thorough inspection for science", "This requires a thorough inspection. Strictly for science.",
        "*She giggles, then gasps as your hands find her waist through the thin gauze.* “For… for science,” *she agrees faintly.* “Notes. Someone should take notes.” *Nobody takes notes.*",
        "We did not take notes. I remember everything anyway. For science.", { affection: 4, awe: 1 }),
      o("noble", "Ask her what she wants, chapter by chapter", "I don't mind anything. But you set the pace. Tell me what you want, one thing at a time.",
        "*She thinks about it with enormous seriousness, flushed to the collar.* “One thing at a time.” *She takes your hand and puts it on her waist.* “That. Now.” *Then, shyly:* “…And then that again, but slower.”",
        "He let me choose every step. I chose very well. I'm a natural.", { trust: 3, affection: 3 })
    ),
    S(
      "*Footsteps on the stairs: Xiu Yin, who borrows the Tower's formation texts whenever she is on the mountain. Her voice: ‘Yao Ling? Are you up there? Grandmother sent soup.’* *Yao Ling freezes in your arms, scarlet, scroll kicked under the desk.* “Sunlight,” *she hisses,* “what do I do?”",
      o("charm", "Calmly invite Xiu Yin up for soup", "Call down: Come up, Xiu Yin. We're studying.",
        "*Xiu Yin appears, takes in Yao Ling's hair, your collar and the scroll's corner under the desk, and goes absolutely silent.* *Then, very carefully:* “…Mm. Chapter four?” *Yao Ling makes a sound like a kettle.* *Xiu Yin sets down the soup and flees.*",
        "She knew the chapter. Xiu Yin knew the chapter. Xiu Yin has read chapter four. I need to lie down in a field.", { affection: 3, jealousy: -1 }),
      o("noble", "Straighten her hair and let her go down", "Smooth her hair, straighten her collar and kiss her forehead. Go on; she's waiting.",
        "*She goes down the stairs patting her own hair.* *You hear her voice, too high:* “Soup! How lovely! I was studying!” *And Xiu Yin, softly:* “…You have a vine in your hair.” *A long silence. Then, impossibly, both of them laughing.*",
        "He sent me down to her. Like it was the most natural thing. Maybe it is.", { trust: 3, affection: 2, jealousy: -2 },
        { req: { flag: "yaoling_xiuyin_nudged" } }),
      o("intimate", "Hide with her behind the shelves", "Pull her behind the tall shelves and keep very, very still.",
        "*You both press into the dark between the shelves. Xiu Yin calls twice, sets the soup down and leaves.* *Yao Ling is shaking with silent giggles against your chest.* “We hid from soup,” *she whispers.* “I've never hidden from soup. Let's never come out.”",
        "We hid from soup. Best afternoon of my life. Possibly of anyone's life.", { affection: 4 })
    )
  ),

  talk(
    "yaoling_t08",
    "Brown at the Tips",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "After the Correction tried to take its sacrifice, Yao Ling admitted how frightened she was, and asked you to promise something no one can promise.",
    S(
      "*A week after the Heartwood crisis, she's back on her terrace, but sitting rather than digging. Her leaves are green again, except one, still brown at the tip, which she keeps touching.* “Shen Lian says it'll fall off on its own. I don't want it to. I want to remember.” *She looks up.* “Your hands have healed. Mine are still shaking.”",
      o("intimate", "Hold her hands until they stop", "Take both her hands in yours and hold them until they stop shaking.",
        "*Her fingers stop shaking one at a time, smallest first.* *She watches your hands around hers as though they're a very interesting plant.* “The dream keeps coming back,” *she whispers.* “The ground tipping, and a hand on my stem. Then another hand, holding on underneath it, that won't let go.” *Her fingers go still.* “I always wake before I see whose. I don't need to see.”",
        "His hands, again. Holding on. I'm going to dream about that instead now.", { affection: 4, trust: 3 }),
      o("charm", "[After a failed breakthrough] Tell her you know about wilting", "I know a little about browning at the tips. My last breakthrough didn't take.",
        "*She looks up quickly.* “You failed one?” *She touches the brown leaf, then your wrist, very gently.* “Did it brown you inside? At the tips?” *You admit it did.* *She nods, mushroom to Sovereign, very serious.* “Then we're both a bit brown. It grows out.” *A pause.* “Mostly. Mm-hm.”",
        "Sunlight wilts too. That's the most comforting thing anyone has ever told me.", { affection: 3, trust: 2 },
        { req: { flag: "breakthrough_failed" } }),
      o("noble", "Ask what she remembers of it", "What do you remember?",
        "“Being pulled. Toward the Sanctuary. Toward the cauldron.” *She hugs herself.* “Like being a root and the ground tipping. And Heaven saying 'beautiful, beautiful' the whole time.” *She shivers.* “It sounded pleased.”",
        "Heaven was pleased. I'll never forgive it for sounding pleased.", { trust: 3 }),
      o("charm", "Admire the brown leaf as a battle scar", "That leaf is a battle scar. You fought Heaven and kept your stem. Wear it proudly.",
        "*She touches it, and a small, fierce grin breaks through.* “I did fight it. I bit someone in the dream.” *She tucks the leaf behind her ear.* “A scar. Like a warrior. Real warriors all have one. Mine's shaped like a leaf.”",
        "A battle scar. I'm going to show everyone. Everyone.", { affection: 3, awe: 1 })
    ),
    S(
      "“It wasn't just me.” *She picks at the grass.* “At your Golden Core, the sky wrote things. I felt them land all over Cloudpeak. One of them landed on me.” *She looks at you.* “What did you do, up there, when the words came?”",
      o("noble", "I stood in front and took them", "I stood in front of everyone and let the sentence strike me instead.",
        "*Her eyes fill.* “In front.” *She crawls across the grass and puts her ear against your chest, like listening to a tree.* “It's in there, isn't it. Some of what it wrote.” *Muffled:* “Mm-hm. I can hear it. It's quiet now. You won.”",
        "He stood in front. Of all of us. I'll never let a bug near his roots again. Never.", { trust: 4, affection: 3, righteous: 2 },
        { req: { flag: "correction_shielded" } }),
      o("villain", "I ate them. Every word", "I opened my mouth and swallowed the sentence whole.",
        "*She stares at you, horrified and awed.* “You ate Heaven's words.” *She puts her small hand flat on your stomach, as if checking for a fever.* “…They're still there. Something's still there. It's very old and very cross.” *She doesn't take her hand away.*",
        "He ate the thing that wanted to eat me. Again. He keeps doing that. I don't know if it's love or hunger. Maybe both.", { awe: 4, corruption: 2 },
        { req: { flag: "correction_devoured" } }),
      o("charm", "I let it think it won, then cut the strings", "I let it think it worked. Then I showed the one it chose who was pulling the strings.",
        "*She tilts her head, puzzling it through.* “You tricked the sky.” *A slow grin.* “Like a fox tricking a farmer. Pretending to be caught.” *She giggles.* “Heaven's going to be so embarrassed when it reads its own notes.”",
        "He tricked Heaven. Like the fox I watched in the bamboo year. Foxes are my favourite.", { awe: 2, affection: 2 },
        { req: { flag: "correction_inverted" } }),
      o("intimate", "Tell her it doesn't matter now. She's here", "It doesn't matter now. You're here, and the words are gone.",
        "*She leans against you.* “Here.” *She digs her toes into the soil.* “Mm-hm. Here. Roots and everything.”",
        "Here. I keep saying it to myself. Here.", { affection: 3, trust: 1 })
    ),
    S(
      "*She turns to face you on her knees in the grass, very serious, very small.* “I want you to promise something, Sunlight. Even though you can't. Promise that if it ever comes back for me, you'll hold on again.”",
      o("noble", "Promise. And mean every word", "I promise. However many times it comes, I'll hold on.",
        "*She holds out her pinky finger, solemn.* “Spirit promise.” *When you hook yours around it, a tiny green shoot springs up from the soil between your knees and curls around both your fingers.* “There. Now it's planted. It can't be dug up.”",
        "A promise with a root. He let me plant it. He'll keep it. I know he will.", { trust: 4, affection: 3, righteous: 1 },
        { req: { flag: "yaoling_promise_kept" } }),
      o("noble", "[Answered honestly] Promise, and remind her you once hedged", "The first week, you asked about the tripods and I said 'it depends'. This time it doesn't. I'll hold on.",
        "*She sits back on her heels in the dirt and thinks with her whole face.* “You said 'it depends'.” *Her fingers close on your sleeve.* “I thought about that every night for a month. It was honest. It was horrible.” *A wobbly smile.* “This is honest too. I'll keep both. The one you said then and the one you're saying now.”",
        "He told me the truth when it was ugly. So I believe him now it's beautiful.", { trust: 4, affection: 3 },
        { req: { flag: "yaoling_promise_hedged" } }),
      o("intimate", "Promise, and then some", "I promise. And I'll do better than hold on. I'll make sure it never reaches you at all.",
        "*She throws her arms around your neck and holds on so tight her vines leave little marks.* “Better than hold on,” *she whispers.* “Mm-hm. Plant your roots here. Mine are going to grow around them.”",
        "Better than hold on. I believe him. I've never believed anyone about the future before.", { affection: 4, trust: 3 }),
      o("villain", "Promise, if she promises to grow stronger", "I'll promise. If you promise to grow strong enough that it never dares try.",
        "*She sits back on her heels, considering this like a herbalist's problem.* “Grow stronger.” *A determined nod.* “Mm-hm. I'll grow thorns. Lots. Heaven won't be able to pick me without bleeding.” *She holds out her hand.* “Deal.”",
        "Thorns. I'm going to grow thorns. For him. For me. For all the little ones who couldn't.", { awe: 2, trust: 2, corruption: 1 })
    )
  ),

  talk(
    "yaoling_t09",
    "Second Bloom",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "yaoling_t07", minMilestones: 4 },
    "Some lingzhi bloom once in their whole lives and never again. Since the night under the heartwood, Yao Ling had been afraid she was that kind. She isn't.",
    S(
      "*A note pinned to your door with a thorn, in round, careful characters: 'Sunlight. Come to the grove after moonrise. Don't bring a lamp. Don't tell Shen Lian. Don't tell Gu Wen. Definitely don't tell Gu Wen. Y.L. (P.S. I've finished chapter seven.)'*",
      o("charm", "Arrive with a Jade Snow Lotus", "Arrive with a Jade Snow Lotus, still cold from the mountain.",
        "*She takes it in both hands and presses it to her cheek.* “It's a cousin!” *She sets it carefully in the moss.* “Snow lotus are very proper. Very chaste.” *A pause.* “She can watch the door. Facing away.”",
        "He brought me a snow lotus. My favourite. She's facing the other way. She's very discreet.", { affection: 3 }),
      o("noble", "Come exactly as asked: no lamp, no word to anyone", "Come exactly as she asked: no lamp, no word to anyone, just you.",
        "*She's waiting under the heartwood sapling, a pale shape in the dark.* “You didn't tell Gu Wen,” *she whispers.* “I can tell. You'd have socks with you.” *She takes your hand.* “Come and sit. There's something I need to ask.”",
        "He came alone, in the dark, because I asked. That's all I needed to know.", { trust: 3, affection: 2 }),
      o("intimate", "Ask what chapter seven was about", "Arrive and ask her, very quietly, what chapter seven was about.",
        "*Even in the dark you can feel her blush.* “Repeat blooms,” *she whispers.* “It's about repeat blooms. Sort of.” *She tugs you down beside her on the cool moss.* “I'll explain. With demonstrations.”",
        "He asked about chapter seven. I didn't faint. Major progress.", { affection: 4 })
    ),
    S(
      "*Under the heartwood sapling the moss is still littered with the pale ghosts of petals from that first night.* “Some lingzhi bloom once,” *she whispers, her hand in yours.* “Once in their whole lives, and then never again. Shen Lian told me that afterwards, as a fun fact, and I haven't slept properly since.” *She wriggles out of her emerald gauze (not shy this time, simply impatient) and then sits there in the moss, luminous, a tendril of green winding round one wrist, uncertain after all.* “What if I'm that kind? What if it was only the once?”",
      o("intimate", "Show her, slowly, that it's more than all right", "Show her, slowly, without words, that it is far more than all right.",
        "*She stops worrying somewhere around the third kiss, and stops talking altogether somewhere after that.* *Above you, one pale petal opens on the heartwood sapling. Then another.* “Sunlight,” *she breathes,* “Sunlight, it's doing it again…” *But neither of you looks up for a long time.*",
        "Not only the once. I'm the kind that keeps blooming. Shen Lian is going to need a much bigger notebook.", { affection: 4, trust: 3, jealousy: -3 }),
      o("noble", "Tell her she's beautiful, every green inch", "You're beautiful. Every green inch. Never once the wrong kind.",
        "*She covers her face with both hands, then peeks through her fingers.* “Every inch?” *You promise.* *She lowers her hands and reaches for your sash with sudden, fierce determination.* “Then I'd like to see all of yours. Fair's fair. Mm-hm.”",
        "Every inch. He said every inch. I'm going to make him prove it.", { affection: 4, trust: 2 }),
      o("charm", "Ask whether chapter seven covered green", "Did chapter seven have a section on green?",
        "*She bursts into giggles, all the shyness cracking.* “No! That's what I'm saying! We have to keep writing our own!” *She tackles you into the moss, laughing, vines everywhere.* “Chapter eight was the first night under the heartwood. This is chapter nine. Field research.”",
        "We wrote chapter nine. It was even better than chapter eight. Both much better than Shen Lian's. Don't tell her.", { affection: 4, awe: 1 })
    ),
    S(
      "*The grove answers the way it did the first night, only faster, as if it remembers how: pale petals unfurling overhead until their faint glow on her skin is the only light.* *She pulls you down beside her in the moss and whispers against your ear:* “Call me something, Sunlight. Not 'little herb'. Not 'rare spirit'. Something that's only mine.”",
      o("intimate", "‘Yao Ling.’", "Yao Ling.",
        "*Every flower in the grove opens at once.* “Again,” *she whispers, and pulls you closer, and then there are no more words for a very long time.*",
        "Second bloom. Third, if you count the little one by the stream at dawn. I'm not a once kind of lingzhi. I'm an every-time kind.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "‘My night-blooming lingzhi.’", "My night-blooming lingzhi.",
        "*She laughs, breathless and delighted.* “Your night-blooming lingzhi,” *she repeats, trying it on.* “Mm-hm. Still true. I bloom. Present tense.” *She kisses you, eager and green and glowing, and the petals close the dark around you both.*",
        "Night-blooming. I am. Not was. Am. I bloom for him, again and again.", { affection: 4, jealousy: -3 },
        { isFadeToBlack: true }),
      o("noble", "‘Yao Ling, who chose where to grow.’", "Yao Ling. Who chose where to grow.",
        "*Her eyes fill with light.* “Who chose.” *She wraps herself around you, vines and all.* “I chose here. I chose you.” *The last of the starlight goes out behind the petals.*",
        "Chose. Not picked. Chose. I'll never be picked again.", { affection: 4, trust: 3, jealousy: -3, righteous: 1 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "yaoling_t10",
    "A Vine for Two Wrists",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Yao Ling wants the ceremony in the grove, barefoot, with Shen Lian officiating. She has opinions about the guest list.",
    S(
      "*She's sitting in the middle of the heartwood grove with a very long list, chewing her brush.* “Sunlight! I'm planning. The furnace lady's going to officiate because she's more pompous than me. The grumpy physician's bringing socks as a gift, I already know. And…” *she hesitates over the list* “…and I want the bamboo girl to play her flute. But I'm scared to ask.”",
      o("noble", "Ask her yourself. She'll say yes", "Ask her yourself. She'll say yes before you finish the question.",
        "*Yao Ling chews the brush harder.* “Before I finish.” *Small:* “Sunlight, she's been playing outside my window every night since the stone. Every single night.” *She looks up, eyes shining.* “I think… I think she'll say yes to a lot of things.”",
        "Every night since the stone. I counted. I count everything in leaves. It's a lot of leaves.", { trust: 3, affection: 2, jealousy: -2 },
        { req: { flag: "yaoling_xiuyin_nudged" } }),
      o("charm", "Offer to ask Xiu Yin with her, as a duet", "We'll ask together. I'll offer to play a duet with her. She'll say yes just to stop me.",
        "*Yao Ling laughs so hard she falls over in the moss.* “She'd do anything to stop you playing! Your flute sounds like a goose with a grievance!” *She sits up, wiping her eyes.* “Mm-hm. That's the plan. Terror.”",
        "We're going to ask her using his terrible flute as a threat. Best plan ever made.", { affection: 3 }),
      o("intimate", "Tell her it's time to tell Xiu Yin everything", "Maybe it's time to tell Xiu Yin. Not just the music. Everything.",
        "*She takes the brush out of her mouth.* “Everything.” *She looks at the list, at the name she's written and crossed out and written again.* “…I waited, like you said. It ripened.” *A wobbly smile.* “I think it's ripe now. I think it's been ripe for ages and I was too scared to pick it.”",
        "I waited too long. He's helping me stop waiting. That's love, I think. Helping someone stop waiting.", { trust: 3, affection: 2, jealousy: -1 },
        { req: { flag: "yaoling_xiuyin_untold" } })
    ),
    S(
      "*She sets the list aside and pulls up a living vine from the moss, pale green, flowering at the tip.* “Here's the thing I actually want to ask.” *She turns it over in her hands.* “I'll probably outlive you. Herb spirits live a long time if no one eats them. Three thousand years, maybe.” *She doesn't look up.* “Does that make you sad?”",
      o("noble", "Then I'll have to keep cultivating", "Then I'll just have to keep cultivating until I catch up.",
        "*She looks up, startled, and then a gap-toothed grin spreads across her face.* “Keep cultivating.” *She giggles.* “You will, too. You're so stubborn. Mm-hm. I'll make you pills. Good ones. No hearts in them.”",
        "He'll keep cultivating so I'm not alone. I'll make him the best pills in the world. All grass. No cousins.", { trust: 3, affection: 3 }),
      o("intimate", "Tell her you've lived longer than she knows", "I'm older than you think. Much older. I don't plan on leaving you behind.",
        "*She looks at you with the old eyes she usually hides behind the young ones.* “You smell like old roots,” *she says slowly.* “I said so on the first day. Much older than you look.” *She puts her small hand over your heart.* “How old, Sunlight?” *You tell her what you tell everyone: older than you look. She sniffs your sleeve, unconvinced and delighted.* “Older than the grove,” *she decides.* “Oh good. Then I'm the young one.”",
        "Older than the grove. He's the old tree that grew back from the stump. He won't say how old. Roots don't lie. I knew it!", { trust: 4, affection: 3, awe: 2 }),
      o("charm", "Joke that she'll have to visit his grave barefoot", "If I go first, you'll have to visit my grave barefoot. Gu Wen will be furious.",
        "*She gasps, then laughs, then hits you with the vine.* “That's not funny!” *It is a little funny. She laughs again, wetter.* “…I'd plant something on it. Something that blooms at night.”",
        "He made me laugh about the saddest thing. I'll plant him a grove someday. A very long time from now.", { affection: 3 })
    ),
    S(
      "*She holds out the vine.* “Dao Partner, the grown-ups call it. I call it a vine for two wrists.” *She turns it over and over.* “I'll tie it on the day, in the grove, barefoot, with everybody watching. But I want to know now. I can't plan a guest list for a maybe.” *She hums at a seedling.* “Will you, Sunlight?”",
      o("intimate", "Let her practise the knot on your wrist", "Hold out your wrist and let her practise the knot.",
        "*She ties it with tremendous concentration, tongue between her teeth, then frowns and unties it.* “Practice,” *she explains.* “The real one has to be perfect, because it's going to grow.” *She ties it again. The vine buds at the knot without being asked.* “Oh. It's impatient.” *A gap-toothed grin.* “Me too.”",
        "It budded on a practice knot. Imagine what it'll do on the real day. Best day in three centuries, and it hasn't even happened yet.", { affection: 4, trust: 4, awe: 2, jealousy: -4, righteous: 3 }),
      o("noble", "Swear on the grove you'll never let her be picked", "Swear it over the heartwood: as long as I live, no one picks you.",
        "*She doesn't tie anything. She presses the vine into your palm and closes your fingers over it, listening to the words the way she listens to roots.* “Never picked,” *she whispers.* *She throws her arms around you.* “Mm-hm. Say it again on the day, in front of everyone. I chose you. Remember that.”",
        "He swore on the grove. The grove heard. It's in the roots now. It can't be dug up.", { affection: 4, trust: 4, jealousy: -4, righteous: 3 },
        { req: { flag: "yaoling_promise_kept" } }),
      o("charm", "Ask if Xiu Yin gets a vine too", "Before I say yes, is there a second vine? For the flute player?",
        "*She turns scarlet to the roots of her hair.* “Sunlight!” *But she's looking at the edge of the grove, where Xiu Yin has appeared with her flute, very quiet.* *Yao Ling presses your vine into your hand, laughing, and pulls a second one from the moss, and doesn't let go of either.*",
        "Two vines. He asked. He wasn't joking. Xiu Yin heard every word. She's going to play a wrong note on the day, I just know it.", { affection: 4, trust: 3, jealousy: -4 })
    )
  ),
];

// =============================================================================================
// XIU YIN — formation scholar and flutist; shy slow burn who speaks in measured lines
// Branches: xiuyin_grammar_shared / xiuyin_grammar_weapon (t02) · xiuyin_thanked_guwen (t03) ·
// xiuyin_line_failsafe / xiuyin_line_trap (t08). Reads the Correction and Mu Qingyang flags.
// =============================================================================================

const xiuyin: CompanionTalk[] = [
  talk(
    "xiuyin_t01",
    "A Hundred Words",
    "personal",
    { minChapter: 5 },
    "Xiu Yin, who has spoken perhaps a hundred words in three years, spent a good many of them on you. She counted.",
    S(
      "*The top room of the Scripture Tower. Xiu Yin sits at her desk among her teacher's scrolls, flute across her knees, and doesn't look up when you enter. After a long silence:* “…You can sit. If you like.” *Another silence.* “I don't talk much. I should warn you. I'm told it's unsettling.”",
      o("noble", "Sit and say nothing at all", "Sit down across from her and say nothing. Let the quiet be comfortable.",
        "*A quarter of an hour passes. She unrolls a diagram, studies it, makes one small mark.* *Then, without looking up:* “…Thank you. Most people fill the silence. Like pouring water into an array that's meant to stay empty.”",
        "He sat in the rest note with me. He didn't rush the resolution. Mm.", { trust: 3, affection: 2 }),
      o("charm", "Say you'll talk enough for both", "Then I'll talk for both of us, and you can correct my grammar.",
        "*The corner of her mouth moves, almost a smile.* “Your grammar is… adequate. Fine. Good, I mean.” *She sets the flute aside.* “You may talk. I'll listen. I'm better at listening than at…” *she gestures vaguely at her own mouth* “…this.”",
        "He offered to fill my silences and made me want to fill them myself. Inefficient. Pleasant.", { affection: 3 }),
      o("villain", "Note her silence is a fortress", "Silence is a fortress. Nobody can use against you what you never said.",
        "*She looks up for the first time, startled.* “…Yes.” *Not even a trailing mm. Nothing at all.* “That's why I started. After the tribunal. Everything Teacher said, they used.” *She looks down again.* “I didn't expect anyone to understand it as a strategy.”",
        "He understood my silence as a wall, not a weakness. That's… precise of him.", { awe: 2, trust: 1 })
    ),
    S(
      "*She turns the diagram toward you. It's your fate, drawn in nine interlocking formations. Every line is inked in fine black, except one, which is just bare paper.* “I drew you nine times. In every array I know.” *Her finger hovers over the blank.* “Heaven writes everyone. Even me. Not you. You're a… gap. A rest in the score.”",
      o("noble", "Ask what she thinks the gap means", "What do you think it means?",
        "*She considers it with total seriousness.* “Either Heaven forgot you. Or…” *her voice drops* “…or something erased you, and Heaven hasn't noticed the hole. Like a missing stitch that hasn't run yet.” *She looks up.* “…Which is it?”",
        "He asked what I thought before he told me what he knew. Teacher used to do that.", { trust: 3, awe: 1 }),
      o("intimate", "Say a rest is still part of the music", "A rest is still part of the music. You said so yourself: the most important part.",
        "*She starts to correct her own silence and can't find the right word.* “I didn't say that. Aloud.” *A pause.* “…I wrote it. In a margin. Three years ago.” *She looks at you with something like alarm.* “How did you… never mind. Mm. Never mind.”",
        "He quoted a margin note I never showed anyone. Either he reads minds, or we think alike. The second is worse.", { affection: 3, awe: 1 }),
      o("charm", "Ask to see how she drew herself", "Show me how you drew yourself.",
        "*She hesitates, then unrolls a much smaller scroll. Her own fate: a single thin line, beautifully drawn, ending abruptly in a knot labeled 'siege'.* “I drew it once,” *she says.* “I didn't like the ending. I haven't drawn it since.”",
        "I showed him my own ending. I haven't shown anyone. Mm. Why did I.", { trust: 3, affection: 1 })
    ),
    S(
      "*She rolls the scrolls up, slowly.* “Teacher used to say an array with no wasted line is the most beautiful thing in the world.” *She hesitates.* “I've been counting my words since I came to Cloudpeak. I've used more today than in a month. I'd like to know if they were… wasted.”",
      o("noble", "Tell her none were wasted", "None. Every word was worth the wait.",
        "*She ducks her head, ears turning faintly red.* “Mm.” *She counts something on her fingers and loses her place.* “…Then I'll spend some more. Tomorrow. If you come back.”",
        "Not wasted. I'll count tomorrow's too. I hope there are many.", { trust: 2, affection: 3 }),
      o("charm", "Ask her for exactly one more word", "Give me one more word, then. Your choice.",
        "*She turns the flute end over end three times, weighing every word she owns.* “…Stay.” *She looks horrified at herself.* “For tea. I meant for tea. There's tea.”",
        "Stay. I chose 'stay'. Of every word I know. Mm. I'm going to lie down after he leaves.", { affection: 4 }),
      o("villain", "Say words are spent best on enemies", "Words are never wasted on friends. Save the sharp ones for your enemies.",
        "*She considers this.* “…The tribunal.” *Her hand tightens on the flute.* “I have three years of words saved for them. Every line. Every one.” *She looks at you, and for a moment her eyes are not soft at all.*",
        "He's right. I've been saving them. One day I'll spend them all at once. I'd like him there.", { awe: 2, corruption: 1, trust: 1 })
    )
  ),

  talk(
    "xiuyin_t02",
    "Sentences No One Wrote",
    "lore",
    { minAffection: 25 },
    "Xiu Yin showed you the grammar her teacher found hidden in the oldest arrays. What you want to do with it decides what kind of scholar she becomes.",
    S(
      "*She has laid out three ancient array plates on the floor, each covered in faint carved lines.* “Teacher found this the year before they killed him.” *She points with her flute.* “Look. These aren't qi channels. They're too regular. They repeat. They're… sentences.” *She glances up.* “In a language no one taught anyone.”",
      o("noble", "Ask her to read one aloud", "Read one to me.",
        "*She kneels, traces a line with one fingertip, lips moving silently.* “…'And the guardian of the eastern gate shall fall, that the young master may pass.'” *She sits back.* “This array is four thousand years old. The young master's name is carved underneath. He became a sect founder.”",
        "I read it aloud to someone. It sounded realer. Mm. Terrible and real.", { trust: 3, awe: 1 }),
      o("charm", "Tell her she reads it like poetry", "You read arrays the way other people read poetry.",
        "*She ducks her head.* “Arrays are poetry. Lovely. Efficient, I mean.” *She corrects herself, then gives up.* “…Lovely. Teacher said the same. People laughed.”",
        "He said poetry. He didn't laugh. Mm.", { affection: 3 }),
      o("villain", "Ask whether the grammar can be written, not just read", "Can it be written? Not just read… written?",
        "*She freezes.* *A long, careful silence.* “…Teacher wondered that. In his last notes.” *She looks at you, and there's fear and something hungrier under it.* “He tried once. One word. That's when the tribunal came.”",
        "He went straight to the question that killed Teacher. I should be frightened. I'm frightened and curious. Both lines at once.", { awe: 3, corruption: 1 })
    ),
    S(
      "“The Righteous Alliance called it 'demonic arrays'.” *Her voice stays soft, but each word is placed like a stone.* “They tried him for three days. I sat in the gallery. I didn't say anything.” *She looks at her hands.* “Gu Wen spoke for him. I didn't. I had a hundred words for every charge and I didn't say one.”",
      o("noble", "You were twenty-two and terrified", "You were twenty-two, alone, and terrified. Silence kept you alive to finish his work.",
        "*Her fingers find a hole of the flute at her belt and stop it, though she isn't playing.* “…Alive to finish.” *She touches the array plate.* “I've never thought of it as… as a strategy. Only as cowardice.” *Very quietly:* “Thank you for the other word.”",
        "Not cowardice. A rest before the resolution. He reframed three years in one sentence.", { trust: 4, affection: 2 }),
      o("intimate", "Ask what she would have said", "If you could go back, what would you have said?",
        "*She closes her eyes.* *Then, in a voice you've never heard from her: clear, carrying, steady:* “‘He found a grammar in the sky, and you are killing him for reading.’” *She opens her eyes, shaking.* “…Fourteen words. I've rehearsed them every night for three years. I know exactly how many.”",
        "I said it aloud. Three years late, to one listener. My hands won't stop.", { affection: 3, trust: 3 }),
      o("villain", "They feared what he'd found. Make them right to", "They killed him because they feared what he'd found. Prove them right to fear it.",
        "*Her fingers whiten on the flute.* “Prove them…” *She stops.* *Then, very softly:* “…They'd call me demonic too.” *A pause, a strange small smile.* “Mm. They'd be correct. I'd like them to be correct.”",
        "He offered me their fear as a gift. I want it. I didn't know I wanted it.", { awe: 2, corruption: 3, demon: 1 })
    ),
    S(
      "*She gathers the plates into a careful stack.* “I've never shown anyone this much. Not Grandmother.” *She looks up at you.* “So I'd like to know what you want with it, Sovereign. With the grammar. With me reading it.”",
      o("noble", "Teach me to read it. Side by side", "Teach me to read it. Side by side, as his students.",
        "*Something unguarded moves across her face.* “His students.” *She sets the first plate between you.* “…Then we start with nouns. Heaven uses very few verbs. It mostly… assigns.” *She doesn't look up, but she's smiling.*",
        "A student. In Teacher's chair. I'll make him the best reader the Tower has ever had.", { trust: 4, affection: 3, righteous: 1 },
        { setFlag: "xiuyin_grammar_shared" }),
      o("villain", "Learn to write it. Then we edit Heaven", "Learn to write it. And then, one day, we edit Heaven.",
        "*She is very still.* “Edit.” *She holds the word up like a crystal to the light.* “…Yes.” *Barely audible:* “Teacher was killed for one word. I'd like to write a whole sentence. In his name.”",
        "Edit Heaven. He said it like a proposal. I said yes like a bride. Mm. Mm.", { awe: 3, affection: 1, corruption: 3, demon: 1 },
        { setFlag: "xiuyin_grammar_weapon" }),
      o("charm", "Ask nothing; just be glad she showed you", "I don't want anything with it. I'm just glad you showed me.",
        "*She blinks at you, thrown.* “Nothing?” *She seems to search for the trick.* “…Everyone wants something from it.” *Slowly:* “Mm. Then I'll show you more. Because you don't.”",
        "He wanted nothing. It's the strangest thing anyone's ever wanted from me.", { affection: 3, trust: 2 })
    )
  ),

  talk(
    "xiuyin_t03",
    "Tea Without a Note",
    "personal",
    { minAffection: 30 },
    "Xiu Yin tried to thank Gu Wen for speaking at her teacher's tribunal. Whether she managed it in words is partly your doing.",
    S(
      "*Gu Wen is on the mountain this week. You find her standing outside his clinic with a teacup, very still, as though she's been there some time.* *She doesn't look surprised to see you.* “…I've been here for half an hour.” *She stares at the door.* “He spoke for Teacher. At the tribunal. When no one else would. I've never thanked him.”",
      o("noble", "Offer to knock for her", "Shall I knock?",
        "*She considers it, then shakes her head.* “…No. It should be me.” *But she doesn't move.* “Could you stand there. Where I can see you. That's all.”",
        "He offered to knock. I want to do it. I can't. Mm. Not yet.", { trust: 3, affection: 1 }),
      o("charm", "Note the tea's gone cold", "That tea's been cold for twenty minutes.",
        "*She looks down at it, dismayed.* “…It has.” *She tilts the cup and watches the cold surface not move.* “Gu Wen will diagnose it. He'll say ‘Hm, cold tea, chronic hesitation.’” *One corner of her mouth lifts and is put back.* “He'd be correct.”",
        "He made me laugh outside the door I'm afraid of. A little less afraid now.", { affection: 3 }),
      o("villain", "Point out Gu Wen also testified against Shen Lian", "He also testified against Shen Lian, years ago. His honesty cuts both ways.",
        "*She frowns.* “…I know.” *She turns the cup.* “Shen Lian hasn't forgiven him. Yao Ling says they call each other names at breakfast.” *Quietly:* “Honesty is a blade with no handle. He holds it anyway. That's why I want to thank him.”",
        "He tried to complicate it. It didn't. Gu Wen's still the only one who spoke.", { awe: 1, trust: 1 })
    ),
    S(
      "“I tried to write it.” *She produces a sheet of paper from her sleeve: eleven drafts of one sentence, all crossed out.* “Words are different on paper. Lines. I'm good at lines.” *She looks at you helplessly.* “But every version is either too much or too little. How do people thank someone for something this big?”",
      o("noble", "Sometimes the plainest line is right", "Sometimes the plainest line is the right one. ‘Thank you for speaking for him.’",
        "*She looks at the sentence for the length of an array’s hum.* “…Six words.” *She writes it beneath the eleven crossed-out drafts.* “No wasted line.” *She folds the paper very small.* “Teacher would approve of the economy.”",
        "Six words. It was always six words. I needed someone to say them first.", { trust: 3, affection: 2 }),
      o("intimate", "Tell her she can say it with music", "You don't need words. You have a flute. Play it for him.",
        "*She stares at you.* “…Play.” *She looks at the flute at her belt as though it's new.* “I've only ever played for…” *she stops, ears reddening* “…for practice. By bamboo.” *Pause.* “…That would be easier. Mm. Much easier.”",
        "Play it. Of course. That's my language. He knew my language before I did.", { affection: 3, trust: 2 }),
      o("charm", "Suggest she just leave the tea on his desk", "Leave the tea on his desk. No note. He'll know.",
        "*She tilts her head.* “…No note.” *She seems to like the idea a great deal.* “That's a speech, for me. He'll understand.” *She looks at the cold cup.* “But fresh tea. Not this one. This one is chronic hesitation.”",
        "No note. A cup of tea is a sentence. He reads me like an array.", { affection: 2, trust: 1 })
    ),
    S(
      "*She takes a breath, squares her small shoulders, and lifts her hand to the clinic door.* *Then she pauses and looks back at you.* “…If I can't do it. If I stand there and say nothing, like at the tribunal. What then?”",
      o("noble", "Then you try again tomorrow. I'll stand here again", "Then you come back tomorrow, and I'll stand here again. As many days as it takes.",
        "*She knocks.* *Gu Wen opens the door, sees her, and goes still.* *She holds out the tea in both hands and says, all at once:* “Thank you for speaking for him.” *Gu Wen takes the cup. His hand shakes.* “Hm,” *he says, and has to clear his throat twice.*",
        "Six words. I said them. He shook. I didn't know he'd been waiting too.", { trust: 4, affection: 2, righteous: 2 },
        { setFlag: "xiuyin_thanked_guwen" }),
      o("intimate", "Then I'll hold your hand until you can", "Then I'll hold your hand until the words come.",
        "*She takes your hand without looking at it, and knocks with the other.* *When Gu Wen opens the door, she doesn't speak; she plays. Eight bars, soft, the tune Song Heng used to hum.* *Gu Wen sits down on his own doorstep, very suddenly, and covers his eyes.*",
        "I said it in music. He understood every note. I didn't let go of the Sovereign's hand once.", { affection: 4, trust: 3 },
        { setFlag: "xiuyin_thanked_guwen" }),
      o("villain", "Then he'll never know. Is that so bad?", "Then he never knows. Some debts are better left unpaid; they keep people loyal.",
        "*She lowers her hand.* “…Loyal.” *She looks at the door for the length of a flute phrase.* “He's not loyal to me. He was loyal to the truth.” *She sets the cold tea on the step and walks away.* “Mm. Another day.”",
        "He's not wrong about debts. He's wrong about Gu Wen. I'll come back alone.", { awe: 1, affection: -1, trust: -1 })
    )
  ),

  talk(
    "xiuyin_t04",
    "A Goose With a Grievance",
    "banter",
    { minAffection: 35 },
    "Xiu Yin attempted to teach the Sovereign of Cloudpeak the flute. Musically, this was a disaster. Otherwise, it went rather well.",
    S(
      "*The Scripture Tower roof at dusk. Xiu Yin hands you a practice flute with the expression of a physician handing over a dangerous medicine.* “Grandmother says I should teach someone. To 'practice speaking'.” *She sits beside you.* “Your fingers go here. And here. Breathe. Gently. Like… like not disturbing a pond.”",
      o("charm", "Play one note, as badly as possible", "Breathe into it with tremendous confidence.",
        "*The sound that emerges is not a note. It is a complaint. Somewhere below, a goose answers.* *Xiu Yin holds her composure for three whole breaths, then folds over her knees, shaking with silent laughter.* “That was worse than the duet.” *Muffled, into her knees:* “I didn't think there was anywhere worse to go. You found a door.”",
        "Worse than the duet. I've started a list of his notes. It's the only list of his failures anyone has. Mm. I'm keeping it.", { affection: 4 }),
      o("noble", "Ask her to play the note first, so you can listen", "Play it first. I'd like to hear what it's meant to sound like.",
        "*She plays the note: one pure, round tone that hangs in the dusk.* *She lowers the flute.* “Like that.” *A pause.* “…You closed your eyes. People don't usually close their eyes for one note.”",
        "He listened to one note like it was a whole piece. Mm.", { trust: 2, affection: 2 }),
      o("villain", "Point out flute-songs can carry qi like orders", "Ming Yue's pipa carries sonic qi. Can your flute command qi the same way?",
        "*She considers.* “…Yes. Formations listen to music. I use it to tune them.” *Quietly:* “Teacher said a perfect enough melody could make an array do anything.” *She looks at the flute in your hands.* “Not that one. That one could only frighten geese.”",
        "He wanted to know if music is a weapon. It is. I've never said that aloud. I'll teach him that, properly.", { awe: 2, trust: 1 })
    ),
    S(
      "*Twenty minutes later you have produced four distinct animal noises and one accidental chord. Xiu Yin has stopped trying to correct you and is simply writing down each sound in her notebook, very seriously.* “For research,” *she explains.* “I've never heard anyone produce a tritone on a single-bore flute. It shouldn't be possible.”",
      o("charm", "Offer to perform for the whole sect", "I think I'm ready to perform for the sect at the New Year banquet.",
        "*She looks genuinely alarmed.* “No.” *Then she sees your face, realises, and covers hers with her hands.* “…That was a joke. I knew that.” *Muffled:* “Mm. Please don't.”",
        "He teased me and I believed him for a full breath. I'm going to have nightmares about the banquet.", { affection: 3 }),
      o("intimate", "Ask her to guide your fingers", "Show me. Put my fingers where they should be.",
        "*She hesitates, then reaches over and adjusts your fingers on the holes, one by one, very precisely.* *Her hands are cold and not quite steady.* “…There. Now breathe.” *The note is almost right. She doesn't take her hands away immediately.*",
        "I corrected his fingering. My hands didn't want to stop correcting. That's not technically an error in his playing.", { affection: 4 }),
      o("noble", "Ask her to play something of her own", "You've earned a rest. Play me something of yours.",
        "*She lifts her own flute and plays: something slow, intricate, shaped like a formation folding open.* *Halfway through, from the Herb Terrace below, a voice starts humming along off-key: Yao Ling.* *Xiu Yin misses a note entirely, then keeps playing, ears scarlet.*",
        "She hummed along. She doesn't know the tune. She hummed anyway. I'll write her a part.", { trust: 2, affection: 2, jealousy: -1 })
    ),
    S(
      "*Dark has fallen. She packs the flutes away in their silk cases.* “Grandmother will ask how the lesson went.” *She hesitates.* “I'll have to tell her you're the worst student I've ever had.” *A pause.* “…And that I'd like to teach you again. Is that… would you come back? For more lessons?”",
      o("charm", "Only if she keeps the goose recordings", "Only if you keep the notebook. I want my tritone remembered by history.",
        "*She hugs the notebook to her chest.* “It will be. In the Tower archive. Catalogued.” *A tiny, wicked smile.* “Under 'Anomalies'.”",
        "Under Anomalies. Where he belongs. Mm. Where I've filed him from the start.", { affection: 3 }),
      o("noble", "Say yes. Every week, same hour", "Every week. Same hour. Same roof.",
        "*She nods once, sharply, like setting a stone in an array.* “Same hour.” *She writes it down in her notebook, then underlines it.* “…Then it's a fixed point. Fixed points are important.”",
        "A fixed point in my week. I've never had one that wasn't Grandmother's soup.", { trust: 3, affection: 2 }),
      o("intimate", "Say you'd come for the teacher, not the flute", "I'll come back. Not for the flute. For the teacher.",
        "*She goes completely silent, the flustered silence, total and red.* *Finally, very small:* “…Mm.” *She flees down the tower stairs, then comes back up, retrieves her forgotten flute, and flees again.*",
        "Not for the flute. I didn't sleep. I wrote a melody instead. It's terrible. It's all about one sentence.", { affection: 4 })
    )
  ),

  talk(
    "xiuyin_t05",
    "The Blank Line",
    "lore",
    { minAffection: 40 },
    "Xiu Yin asked to draw your fate a tenth time, this time with you sitting for it. She found something in the blank she didn't expect.",
    S(
      "*She's set up a drawing desk in the tower with formation compasses, spirit ink, and a blank scroll.* “I want to try once more. With you here. Sitting.” *She avoids your eyes.* “Arrays drawn from life are more accurate. That's… that's the only reason.”",
      o("charm", "Ask whether you should hold a pose", "Shall I hold a heroic pose? Hand on sword, gaze into the distance?",
        "*She looks at you over the compass.* “…Please don't.” *Then, quietly, without looking up:* “Just sit how you sit. When you're reading. You do a thing with your hand on your jaw.” *She stops.* “I mean… I've observed. For accuracy.”",
        "I've observed his reading posture. In detail. Over weeks. For accuracy. Mm.", { affection: 3 }),
      o("noble", "Sit quietly and let her work", "Sit down and be still. Let her work.",
        "*She works for an hour without speaking, ink and compass moving in precise arcs.* *Once, she reaches over and turns your chin slightly toward the window, then snatches her hand back.* “…Light. For the light.”",
        "He held still for an hour. Most people fidget. He just watched me work, and I didn't mind.", { trust: 3, affection: 1 }),
      o("villain", "Ask if the Tribunal's readers could draw you too", "Could the Tribunal's own fate-readers draw me? Or am I blank to them as well?",
        "*She stops.* “…If you're blank to the grammar, you're blank to anyone reading it.” *She thinks.* “Which means they can't find you by divination. Only by eye.” *She looks up, sharp.* “That's why they need agents. Spies. People.”",
        "He's thinking about what his blankness hides him from. I'll draw him a map of every reader in the provinces.", { awe: 2, trust: 1 })
    ),
    S(
      "*The array takes shape: nine formations, every line inked, and in the centre, again, a blank. But this time she leans closer, frowning, and holds a lens over it.* “…There's something here.” *Her voice drops to a whisper.* “Not ink. Under the paper. Like a line that was written and then scraped away. Very old.”",
      o("noble", "Tell her something was written there once", "Something was written there once. Then Heaven scraped it out. Leave it scraped, for now.",
        "*Her lens trembles.* “Scraped.” *She stares at the blank line, then at you, then back.* “Then you're not a gap. You're a palimpsest.” *Very quietly:* “…Teacher would have given anything to see one. A rewritten page.”",
        "A palimpsest. He's a scraped page with an older text underneath. I could study him for a hundred years.", { trust: 4, awe: 2 }),
      o("intimate", "Ask what she can read in the scraped line", "Can you read any of it?",
        "*She bends very close, lens almost touching the paper.* “…One character. Maybe. It's…” *She stops.* “It's the character for 'founder'.” *She looks up at you, and her face is very pale and very soft.* “Who were you?”",
        "Founder. He was someone's founder. I want to know everything. I want to be careful with it.", { affection: 3, awe: 2 }),
      o("villain", "Tell her to burn the drawing", "Burn that drawing when you're done. No one else should see what's under the blank.",
        "*She lets the silence stand, a blank line in the array.* “…You're right.” *She finishes the last line, studies it once, memorising, and then holds it to the lamp.* “It's in my head now. That's the safest archive in the Tower.”",
        "I burned my best work for him. It's still in my head. Only mine. I find I like that.", { awe: 2, trust: 2 }),
      o("noble", "[Golden Core] Ask whether the blank has changed since your core", "Has it changed? Since my Golden Core formed?",
        "*She holds the lens closer, then sets it down and looks at you instead.* “It's wider.” *She measures it with the compass, twice.* “The blank grows when you do. Heaven's grammar is losing ground around you, a little at a time.” *Very softly:* “Mm. I'm going to measure it every season.”",
        "The blank is wider. He grows and the grammar shrinks around him. I'll keep a chart. A secret chart.", { affection: 2, awe: 3 },
        { req: { realmIndex: 5 } })
    ),
    S(
      "*She sets down her compass.* “Grammar has exceptions,” *she says slowly.* “Teacher used to say that. Every rule has one case it doesn't cover.” *She looks at you, and for once she doesn't look away.* “You're the exception. Heaven's grammar doesn't cover you. That means… you can say things in it that no one else can.”",
      o("noble", "Then help me say the right things", "Then help me say the right things. I'd rather not speak it alone.",
        "*She nods slowly.* “Not alone.” *She picks up her flute and turns it over.* “…I'm better at grammar than at speaking. You're better at speaking than grammar.” *A small smile.* “That's a balanced array. Mm.”",
        "A balanced array. Two lines that make one shape. I drew that thought in my notebook. Twice.", { trust: 3, affection: 3 }),
      o("villain", "Then I'll write what I please", "Then I'll write whatever I please, and Heaven will have to read it.",
        "*Something sharp and bright moves in her eyes.* “Whatever you please.” *She breathes out.* “…That's terrifying.” *Pause.* “Mm. I'd like to watch.”",
        "He'd write Heaven's sentences. I'd like to be the one holding the inkstone. That thought should frighten me more.", { awe: 3, corruption: 2 },
        { req: { flag: "xiuyin_grammar_weapon" } }),
      o("intimate", "Say exceptions are worth studying closely", "Exceptions deserve close study. Will you keep studying me?",
        "*She goes scarlet from collar to hairline.* “…For academic purposes.” *A very long silence.* “Mm. Yes.” *She doesn't say anything else for the rest of the evening, but she keeps glancing at you, and every time she does she almost smiles.*",
        "Close study. He asked me to study him closely. I've been doing it for weeks. Now it's sanctioned.", { affection: 4 })
    )
  ),

  talk(
    "xiuyin_t06",
    "A Typo in the Sky",
    "reaction",
    { minChapter: 6, minAffection: 40 },
    "Xiu Yin wanted to understand what you did at your Golden Core, when the sky wrote sentences. She has drawn every bolt.",
    S(
      "*Her tower wall is covered in sketches: the tribulation clouds over Cloudpeak, drawn character by character, every bolt of lightning annotated like a line of verse.* “I recorded all of it,” *she says, a little feverishly.* “Every word it wrote. I haven't slept much. I need you to tell me what you did. Up there. When it wrote.”",
      o("noble", "I took it on myself", "I stood in front of everyone and let the sentence strike me instead.",
        "*She runs her finger to the last sketch: a single massive bolt, and beneath it one small figure, arms open.* “…That's you.” *Her voice breaks very slightly.* “I drew it without knowing. I thought it was a structural element.”",
        "I drew him shielding everyone and didn't recognise him. I recognise him now. I'll never stop.", { trust: 4, affection: 2, righteous: 2 },
        { req: { flag: "correction_shielded" } }),
      o("villain", "I ate the ink", "I swallowed the sentence. The ink is in my Golden Core.",
        "*She stares at you.* “…You ate grammar.” *She grabs a fresh sheet and begins sketching furiously.* “That shouldn't be possible. That's… a sentence inside a cultivator…” *She stops, looks up.* “Does it say anything? In there? Can you read it?”",
        "He has a word of Heaven's inside him. I need to read it. I need to read it more than I need to sleep.", { awe: 4, corruption: 1 },
        { req: { flag: "correction_devoured" } }),
      o("charm", "I let it think it won", "I let the sentence finish, then showed the one it chose who was holding the pen.",
        "*She sits down hard.* “…You let Heaven record a false event.” *She looks at her sketches.* “Then this, all of this, is a record of a lie. Heaven's own archive is wrong.” *A slow, wondering smile.* “Teacher. Teacher, someone corrupted the source text.”",
        "Heaven's archive has an error in it. A deliberate one. I've never loved a typo more.", { awe: 3, affection: 2 },
        { req: { flag: "correction_inverted" } }),
      o("noble", "Ask what she saw from the tower", "First, what did you see, from here?",
        "“Words.” *She touches the wall.* “Big ones. Slow ones. Like a hand that knew where every line went.” *Her fingers tighten on the flute.* “…And then I saw you, and the words went wrong.”",
        "He asked what I saw. I saw him. I'll put that in the record.", { trust: 2, affection: 1 })
    ),
    S(
      "“I helped,” *she says suddenly, as though confessing.* “With the Spirit Vein formation. I rewrote one line to scramble its grammar. Just one.” *She looks at her bandaged fingertips.* “I edited Heaven. One character, in its own handwriting. And then I threw up.”",
      o("noble", "Tell her she was extraordinary", "You were extraordinary. You saved more than me that night.",
        "*She shakes her head, then stops.* “…Mm.” *She looks at her fingers.* “Teacher found the grammar. All I did was spell something.” *Her eyes fill.* “Proud and frightened and happy, all at once. I can't make one feeling out of it.”",
        "Extraordinary. He said it plainly. I'm keeping it on a shelf where I can see it.", { trust: 3, affection: 3 }),
      o("charm", "Note even Heaven needs an editor", "Heaven's been writing for ten thousand years without an editor. You were overdue.",
        "*A startled laugh escapes her.* “Overdue.” *She wipes her eyes.* “I've been an editor for one night and I already have notes. Heaven uses far too many subordinate clauses.”",
        "He made Heaven a bad writer and me its editor. I laughed. I haven't laughed since the tower.", { affection: 3 }),
      o("villain", "Ask what else she could rewrite", "One line, and the sky stumbled. What could you do with ten?",
        "*She goes very quiet.* “…Ten.” *She looks at the sketches.* “Ten lines, and it would have struck itself.” *She whispers:* “I've already drafted them. I couldn't stop. I'm sorry. I'm not sorry.”",
        "I wrote ten lines that could turn Heaven's lightning back on Heaven. He asked. I showed him. I'm not sorry.", { awe: 3, corruption: 3, demon: 1 })
    ),
    S(
      "*She starts taking the sketches down, one by one, very carefully.* “Heaven will know someone edited it. It'll look for the editor.” *Her hands are steady, which is how you know she's frightened.* “I want to know what you'll do if it comes looking for me.”",
      o("noble", "Stand in front, again", "The same thing I did on the night of my Golden Core. Stand in front.",
        "*She stops with a sketch in her hands.* “…In front.” *She sets it down and, very carefully, reaches out and takes a fold of your sleeve between two fingers, not quite holding on.* “Mm. Then I'll stand behind you and keep writing.”",
        "He'd stand in front. I'll stand behind and write. That's a formation. That's our formation.", { trust: 4, affection: 3 }),
      o("intimate", "Hide her where Heaven can't read", "Stand close to me. I'm blank. Next to me, you're hard to read.",
        "*She looks at you, then very slowly moves her chair until it's right beside yours.* “…Like standing in a shadow.” *A pause.* “It's warmer than a shadow.” *She stays there for the rest of the evening, sketching quietly, her shoulder against your arm.*",
        "Hidden in his blank line. Warm. I could work here forever.", { affection: 4, trust: 2 }),
      o("noble", "[Side by side] Then we read it coming, as you taught me", "Then we'll read it coming. You taught me the nouns, side by side.",
        "*She almost laughs.* “You still conjugate Heaven's verbs wrong.” *She lays a sketch between you.* “But you read nouns well now. 'Editor' is a noun. So is 'Sovereign'.” *She taps two characters.* “If it comes looking, we'll see our names before it finishes writing them.”",
        "My student, in Teacher's chair, reading the sky with me. We'll see it coming. Together. Mm.", { trust: 3, affection: 3 },
        { req: { flag: "xiuyin_grammar_shared" } }),
      o("villain", "Strike first. Make it fear its editor", "Let it come. We'll have the next sentence written before it arrives.",
        "*She looks at the ten lines she drafted, then at you.* “…Before it arrives.” *A slow breath.* “Mm. Yes. I've waited for things my whole life. I'd like to be early, for once.”",
        "Early. For once in my life, early. He makes me want to be early.", { awe: 2, corruption: 2 },
        { req: { flag: "xiuyin_grammar_weapon" } })
    )
  ),

  talk(
    "xiuyin_t07",
    "The Resolution, Revisited",
    "romance",
    { minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the rest note on the rainy roof, Xiu Yin has been trying to compose what comes after a resolution. She asked for your help with the next bar.",
    S(
      "*A letter in her perfect formal calligraphy: ‘The Sovereign is requested at the Scripture Tower at the hour of the rat to evaluate a composition.’ Below, smaller, then crossed out, then rewritten: ‘It is about the rain. It is not about the rain.’*",
      o("charm", "Arrive and ask about the crossed-out line", "Arrive and ask, gently, what the crossed-out line said.",
        "*She goes completely still, flute halfway to her lips.* “…You weren't meant to read that.” *A long, red silence.* “It said ‘Please come.’ I thought it was too much. Then I thought it wasn't enough. So I…” *She gives up.* “Mm.”",
        "He read the crossed-out line. Of course he did. I should have burned the letter and sent a blank page.", { affection: 3 }),
      o("noble", "Arrive early and listen from the doorway", "Arrive early and listen from the doorway while she practices.",
        "*She plays the piece three times before she notices you. When she does, she lowers the flute very slowly.* “…How long?” *You tell her. She covers her face.* “Then you've already evaluated it. Mm. Badly, probably.”",
        "He listened from the door. Three times. He didn't interrupt. That's the most respectful thing.", { trust: 3, affection: 2 }),
      o("intimate", "Bring her a Phoenix Flameberry for her cold fingers", "Bring a Phoenix Flameberry, still warm, for her cold fingers.",
        "*She takes it in both hands and holds it like a hearth.* “…They're always cold. When I play. How did you…” *She stops.* “You observed. For accuracy.” *A tiny smile.* “Mm. Thank you.”",
        "He brought a flameberry for my hands. He's been watching my hands. I've been watching his. Mm.", { affection: 4 })
    ),
    S(
      "*She plays the piece for you: it begins with rain, rises, reaches a rest (a long silence) and then a single resolving note. And then stops.* “That's the problem,” *she says.* “I don't know what comes after the resolution. I've never written that far. Everything I've written ends there.”",
      o("intimate", "Show her what comes next", "Set the flute down, and show her what comes after.",
        "*She lets you take the flute from her hands.* *This time the kiss is yours, not hers: slow, unhurried, a second phrase answering the first.* *When you draw back she's breathing in short, uneven bars.* “…Counterpoint,” *she whispers.* “It's counterpoint. Mm. Again. I need to hear the phrase twice to transcribe it.”",
        "Counterpoint. Two voices. I've written a hundred harmonies and never understood the word until now.", { affection: 4, trust: 2, jealousy: -2 }),
      o("noble", "Suggest she doesn't need to know yet", "You don't need to know yet. Write the next bar when it comes to you.",
        "*She considers this with her head tilted.* “…Improvise.” *She says it like a foreign word.* “I don't improvise. Everything I do is calculated.” *Then, after a rest of exactly four beats (you can see her counting them), she leans over and kisses your cheek, lightly, unplanned.* “…There. Improvised.”",
        "I improvised. On his cheek. It was extremely unscientific. I'd like to repeat the experiment.", { affection: 3, trust: 3 }),
      o("charm", "Suggest the next movement is a duet", "After the resolution comes the second movement. A duet.",
        "“…You can't play.” *But she's smiling.* “A duet with a goose.” *She hands you back the practice flute.* “Fine. Play the goose part. I'll write around it.” *The result is terrible and she laughs until she has to lean against you.*",
        "A duet with a goose. The worst composition in the Tower's history. My favourite.", { affection: 3, awe: 1 })
    ),
    S(
      "*Later, sitting close on the window seat, rain beginning again outside, she speaks without looking at you.* “There's something I should say. About margins. I write a name in them, then I burn the page. Lately there are… two names.” *She twists the flute's tassel.* “I don't know how to resolve two melodies at once.”",
      o("noble", "Then don't resolve them. Let both play", "Then don't resolve them. Let both melodies play.",
        "*She turns the tassel round her finger until it runs out of length.* “…Both.” *She breathes out.* “I've been trying to balance them. Like weights. It's not a balance. It's a chord.” *Very quietly:* “Thank you.”",
        "A chord. Not a balance. He said it so easily. I'll stop burning the pages. Perhaps.", { trust: 4, affection: 2, jealousy: -3 }),
      o("charm", "Suggest she ask Yao Ling to the next lesson", "Invite Yao Ling to our next flute lesson. She hums. We need a third part.",
        "*She turns scarlet.* “She hums off-key.” *Long pause.* “…Beautifully off-key.” *Another pause.* “Mm. I'll ask. If you're there. I can't ask alone. I'll lose my words.”",
        "A trio. He wants a trio. I'm going to have to write a trio now. I'm going to have to talk to her.", { affection: 3, jealousy: -2 }),
      o("intimate", "Ask which melody she hears now", "And right now? Which melody do you hear?",
        "*She folds her hands over her flute and says nothing, listening to the rain.* “…Yours.” *She leans her head, very carefully, against your shoulder.* “Right now it's yours. Tomorrow by the bamboo it'll be hers.” *A tiny breath.* “Is that terrible?” *You tell her it isn't. She doesn't move her head.*",
        "Right now it's his. I'm allowed to say that. I said it. The rain didn't stop.", { affection: 4, trust: 2, jealousy: -2 })
    )
  ),

  talk(
    "xiuyin_t08",
    "The Missing Line",
    "reaction",
    { minQuestStage: 2, minAffection: 60 },
    "Xiu Yin checks the missing line in Mu Qingyang's great array every night, like a pulse. She asked you what it's for.",
    S(
      "*Midnight. She stands before a scale model of Mu Qingyang's protective array, every line exact, with a single gap near the eastern node.* “I check it every night,” *she says.* “The real one. Through a resonance thread. Like taking a pulse.” *She touches the gap.* “It's still there. He's never noticed.”",
      o("noble", "Ask how it feels, holding it", "How does it feel? Holding that secret?",
        "*She considers.* “…Heavy. And light.” *Her finger traces the gap.* “The Script wanted me to die inside these walls. Now I could unmake them with one note.” *Quietly:* “I've never held that much power over anyone. I don't like how much I like it.”",
        "He asked how it feels. I told him the truth. I like it. Mm. I'll have to watch that.", { trust: 3, awe: 1 }),
      o("villain", "Note what it could do, at the right time", "At the right moment, that gap could bring his whole sect down around him.",
        "*She leaves her fingertip in the gap and holds it there, the way she holds a note to its full count.* “…Yes.” *She looks at the model.* “Three hundred disciples live inside those walls. Most of them don't know what the cauldron eats.” *She turns to you.* “So. What is the right moment?”",
        "He went straight to the destruction. I'd already calculated it. I'm frightened we think so alike.", { awe: 3, corruption: 1 }),
      o("charm", "Admire the elegance of the flaw", "It's the most elegant flaw I've ever seen. Invisible to everyone but its author.",
        "*She ducks her head, pleased.* “It's not a flaw. It's a… signature.” *A small, sharp smile.* “Mm. Teacher signed every array that way. A line only the maker knows.”",
        "A signature. My name, written as an absence. He saw it as art. It is art.", { affection: 3, awe: 1 })
    ),
    S(
      "“The array protects three hundred disciples,” *she says.* “It also protects Mu Qingyang. And… now…” *she glances at you* “…whatever you've made of him.” *She waits.*",
      o("noble", "He's free now. The walls protect people", "He let the cauldron go. The walls protect people now, not a hero.",
        "*She touches the model's eastern node.* “…Then it's just a wall. A good one.” *She seems relieved.* “Mm. I'll keep the line. But I don't think I'll need it.”",
        "Just a wall. I'm glad. I built it well.", { trust: 3, righteous: 1 },
        { req: { flag: "mu_qingyang_released" } }),
      o("villain", "He's mine now. The walls protect my alchemist", "He brews for Cloudpeak now. Those walls protect my alchemist.",
        "*A small, thoughtful nod.* “Then the line is a leash.” *She runs a finger along it.* “If he ever turns, I can drop the walls in a breath.” *She looks at you.* “You'll want me to keep it sharp.”",
        "A leash with my name on it. He'll want it sharp. I'll keep it sharp.", { awe: 2, corruption: 2 },
        { req: { flag: "mu_qingyang_exploited" } }),
      o("charm", "He's empty now. You could take the walls down for fun", "His cauldron's gone into me. He's just a boy in a fortress now.",
        "*She counts the model's gates under her breath, all nine, as though one might have gone.* “…An empty fortress.” *She sighs.* “Then it's a monument to a story that didn't happen.” *Quietly:* “I'll leave it standing. Monuments are useful. They remind people.”",
        "A fortress around nothing. I'll leave it as a gravestone for the story I was meant to die in.", { awe: 2, trust: 1 },
        { req: { flag: "mu_qingyang_harvested" } }),
      o("noble", "Ask what she thinks it's for", "What do you think it's for?",
        "“I don't know yet.” *She considers the gap.* “That's why I asked you.”",
        "He handed the question back to me. Teacher did that. I hated it then. I like it now.", { trust: 2 })
    ),
    S(
      "*She turns from the model and faces you.* “I want to decide what this line is, permanently. A failsafe I'll only use if he turns on someone. Or a trap I'll spring when you tell me to.” *Her hands are folded very tightly.* “You choose. I'll abide by it.”",
      o("noble", "A failsafe. Only to protect, never to strike", "A failsafe. You use it only if he turns on the people inside. Never on my word alone.",
        "*She lets out a long breath.* “…Never on your word alone.” *She inks a tiny mark beside the gap: the character for 'guard'.* “Then it's mine to hold. Thank you for not taking it.”",
        "He gave it back to me. Not as a weapon. As a responsibility. Teacher would have chosen the same.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "xiuyin_line_failsafe" }),
      o("villain", "A trap. Spring it when I say", "A trap. Keep it sharp, and spring it when I give the word.",
        "*She inks a mark beside the gap: a character you don't recognise, then realise is your name in the Script's grammar.* “…When you give the word.” *Her voice is very steady.* “I've never been anyone's weapon. Mm. It's simpler than I thought.”",
        "I'm his weapon now. A thin, quiet one. I'll be perfect at it.", { awe: 3, affection: 1, corruption: 4, demon: 2 },
        { setFlag: "xiuyin_line_trap" }),
      o("intimate", "Tell her it's hers. Whatever she decides, you trust it", "It's your line, your signature. Whatever you decide, I trust it.",
        "*She looks at you the way she looks at an array, for the one line that does not belong.* “…You trust my judgment.” *She picks up her brush and, very slowly, writes nothing at all beside the gap.* “Then it stays unwritten. Like you. I'll know what it means when I need it.”",
        "He trusted me with a city's walls. Mm. I'll be worth it.", { trust: 3, affection: 3 })
    )
  ),

  talk(
    "xiuyin_t09",
    "One Draft",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "xiuyin_t07", minMilestones: 4 },
    "Xiu Yin invited you back to the tower. The first time she rewrote the note eleven times. This time she wrote it once, nearly.",
    S(
      "*A letter, formal, flawless: ‘The Sovereign is cordially invited to the Scripture Tower this evening.’ Beneath it, in a smaller and much steadier hand than last time: 'One draft. I didn't rewrite it at all. Mm. Progress.' And beneath that, smaller still: ‘Two. But only because of the ink.’*",
      o("charm", "Write back: 'Three. I'm coming.'", "Send back a reply: 'Three. I'm coming.'",
        "*When you arrive, your reply is pinned to her desk beside her two drafts, and beside those, in a neat folder, the eleven from the first time.* “…You numbered yours,” *she says, unaccountably moved.* “It completes the series. Both series.”",
        "He continued the sequence. He knew it was a sequence. He's seen the eleven from the first night as well now, and I don't even mind.", { affection: 3 }),
      o("noble", "Go at once, without replying", "Go at once. No reply. Just arrive.",
        "*She opens the door before you knock, as though she's been listening for your step.* “…You came.” *She stands aside.* “I wasn't sure. I'm never sure. Mm. Come in.”",
        "He didn't write back. He came. Faster than a reply. I should have predicted that.", { trust: 2, affection: 3 }),
      o("intimate", "Arrive with a Crimson Blood Orchid for her ink", "Bring a Crimson Blood Orchid for her red array ink.",
        "*She takes it with both hands.* “For the ink. The only pigment that holds a living line.” *She sets it on her desk beside the inkstone, then doesn't look at it again, because she's looking at you.* “…It's not about the ink. You know that.”",
        "He brought me the flower I grind for my reddest ink. The ink I only use for things that matter.", { affection: 4 })
    ),
    S(
      "*The tower is warm tonight, a brazier lit, her flute already in its case as if to say there will be no hiding behind it.* “The first night, I fumbled the first knot twice,” *she says.* “So I've been practising. On the curtain cords. Grandmother thinks I've taken up macramé.” *She sets her fingers to her sash… and fumbles the first knot twice.* “…Mm. The practice did not transfer.”",
      o("intimate", "Cover her hands and untie it together", "Cover her hands with yours and untie the knots together, one at a time.",
        "*She watches your hands on hers as if they're writing a line she already knows by heart.* “Da capo,” *she whispers.* “From the beginning. Again.” *The knots give, one by one, and this time she isn't shivering at all.* “…Mm. Better. Don't stop.”",
        "He untied it with me again. A repeat sign. Music is allowed to repeat. It's the only way anyone learns a piece properly.", { affection: 4, trust: 3, jealousy: -2 }),
      o("noble", "Tell her she doesn't have to be good at it", "You don't have to be good at it. We'll learn the piece together, from the first bar.",
        "*She breathes out.* “…From the first bar.” *She lets her hands fall.* “Then… start with the rest note. Where nothing happens.” *You hold her for a long silent moment, nothing happening at all, and she relaxes into it bar by bar.*",
        "We started from silence. By the time the music came I'd forgotten the knots existed.", { trust: 4, affection: 3 }),
      o("charm", "Ask which improper scrolls, specifically", "Which improper scrolls? I'd like a reading list.",
        "*She turns crimson to her collarbones.* “…The Rain-Cloud Correspondences. Volumes two through six.” *Pause.* “Volume four is annotated. In my hand. Since the first night it has corrections, too. Several just say 'inaccurate'.” *She covers her face.* “Mm. I'm going to die. Untie the knot before I die.”",
        "I confessed to correcting volume four. He laughed and kissed my wrist. I've never been so mortified or so happy.", { affection: 4, awe: 1 })
    ),
    S(
      "*She draws you down onto the window seat, rain beginning to tap at the glass, her breath coming in uneven bars.* “The first night, I learned what comes after the resolution,” *she whispers.* “Tonight I'd like to learn the variations.” *Her fingers find your collar.* “…Will you play it with me?”",
      o("intimate", "‘All the way to the last bar.’", "All the way to the last bar.",
        "*She kisses you, no longer careful at all, and this time she is the one who leans over and puts out the lamp.*",
        "The variations were better than the theme. Grandmother sent soup this morning with a new note: ‘Again?’", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "'Only if I'm not playing the goose part.'", "Only if I'm not playing the goose part.",
        "*She bursts into helpless laughter against your shoulder, and the last of her nerves goes with it.* “No goose,” *she manages.* “Never again.” *The laughter turns into something else, and the lamp gutters out.*",
        "I laughed in the middle of it. I didn't know you could. I'm going to write a whole treatise.", { affection: 4, jealousy: -3 },
        { isFadeToBlack: true }),
      o("noble", "'Whatever comes after, you'll write it.'", "Whatever comes after, it's yours to write. I'll follow your lead.",
        "*Her eyes go wide and then very soft.* “…Mine to write.” *She takes your hand and guides it, deliberately, as precise as any array she's ever drawn.* *The rain covers everything else.*",
        "I wrote it. He followed every line. I've never been so sure of a composition.", { affection: 4, trust: 4, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "xiuyin_t10",
    "A Room With Windows",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Xiu Yin is rehearsing what she'll say when you offer her a title. She finished the hardest sentence once, for you, in private, and asked to hear the title before anyone else does.",
    S(
      "*The plans of the Crimson-Jade Inner Pavilion lie across her desk, weighted with inkstones. Three rooms are circled; two of the circles are crossed out.* “You're going to offer me a title,” *she says, without looking up.* “Grandmother says I must know what I want before you ask, or I'll say nothing at all and you'll think I'm refusing.” *Her fingertip rests near the last circle, a small room on the east side, and doesn't quite point.* “I don't want a throne. I've been practising how to say what I do want. I keep stopping at the same word.”",
      o("noble", "Ask her to finish the sentence", "Practise on me. Say the whole sentence, and finish it.",
        "*A long, red silence.* “I want a room in the court you're building. Near the people I…” *The next word lands like a single note in an empty hall.* “…love. Mm. I said it. Grandmother. Yao Ling. You.” *She finally looks up.* “In that order alphabetically. Not in any other order.” *A breath.* “I won't manage it on the day. On the day I'll stop at 'I'. You'll know the rest.”",
        "I finished the sentence. Out loud. With all three names. Now he knows the ending, so I'm allowed to stop early in front of everyone.", { trust: 3, affection: 3 }),
      o("charm", "Note the room is the smallest in the Pavilion", "That's the smallest room in the Pavilion. Are you sure?",
        "“It has the best acoustics.” *Instantly.* “I measured. From the plans.” *A pause.* “…And the best view of the bamboo. Which is very well-watered.”",
        "He teased me about the size. I told him about the acoustics. He knew I meant the bamboo.", { affection: 3 }),
      o("intimate", "Tell her she can have every window she wants", "Have that room. Have every window in the Pavilion if you like.",
        "*She looks at you.* “…Not every window. Just that one.” *She rolls the plans up very carefully.* “Three years I lived in a pavilion locked from inside. I want one window. With people outside it I can see.”",
        "One window, with him outside it. I'll point to it on the day and try very hard not to cry.", { affection: 4, trust: 2 })
    ),
    S(
      "“There's something I need to tell you first.” *She folds her hands.* “I've carved Teacher's name over the Tower door. ‘Song Heng, Patriarch of Bamboo Formations. Innocent.’ I did it myself.” *She hesitates.* “Grandmother cried. The physician didn't speak for an hour. I want… I'd like the ribbon to be tied under it. At the Tower. Not in the Pavilion.”",
      o("noble", "Of course. Where he can see", "Of course. Under his name. Where he can see.",
        "*Her eyes fill.* “Where he can see.” *She nods, fast, several times.* “Mm. Yes. That's… yes.” *She takes a breath.* “He'd be appalled by the ceremony. He hated ceremonies. He'd be proud of the window.”",
        "Under Teacher's name. He'd have liked the Sovereign. Mostly because he wouldn't fill silences.", { trust: 4, affection: 2, righteous: 2 }),
      o("charm", "Suggest Gu Wen stand witness", "Ask Gu Wen to stand witness. He's earned it twice over.",
        "*She looks startled, then thoughtful.* “…He'd lecture through the whole thing.” *A small smile.* “He'd take everyone's pulse.” *Pause.* “Mm. Yes. I'll ask. In words. Six of them.”",
        "Gu Wen as witness. He spoke for Teacher. He'll speak for me. Right.", { trust: 2, affection: 2 },
        { req: { flag: "xiuyin_thanked_guwen" } }),
      o("villain", "Suggest the Alliance envoys be invited to watch", "Invite the Alliance envoys who condemned him. Let them watch you under his name.",
        "*Her mouth sets in the straight, exact line she uses for an array's outer edge.* “…Let them watch.” *A slow breath.* “They'd have to bow. Under his name. To me.” *A small, cold smile.* “Mm. Yes. Front row.”",
        "The judges, bowing beneath Teacher's name. I'll play the flute while they do it. Very slowly.", { awe: 3, corruption: 2 })
    ),
    S(
      "*She walks you down to the Scripture Tower door in the dusk and stands beneath her teacher's carved name, where the ribbon will be tied.* “On the day there'll be people. Grandmother will weep. The physician will take someone's pulse.” *She folds her hands.* “Tonight there's nobody but the bamboo. Say the title now. Once. So I can hear how it sounds before everyone else does.”",
      o("intimate", "‘Imperial Concubine, Xiu Yin. Who edited Heaven.’", "Imperial Concubine Xiu Yin. Who edited Heaven.",
        "*She laughs (out loud, on the Tower steps) and then claps both hands over her mouth and looks round for witnesses. There are none but the bamboo.* *She lowers her hands and says, very clearly:* “Mm. Correct. Say it exactly like that on the day.”",
        "Who edited Heaven. He'll say it in front of everyone, and I'll have to stand there being correct. I can't wait.", { affection: 4, trust: 4, awe: 2, jealousy: -4 }),
      o("noble", "'Imperial Concubine, Xiu Yin. Song Heng's student.'", "Imperial Concubine Xiu Yin. Song Heng's student.",
        "*She closes her eyes as though listening to a long-awaited resolution.* “…His student.” *She opens them, bright and wet, and looks up at the carved name.* “Yes. That's the order. That's the correct order.” *She takes your hand on the empty steps and doesn't let go.*",
        "His student first. Then the rest. He put Teacher first. I'll love him for that until the Tower falls.", { affection: 4, trust: 4, jealousy: -4, righteous: 2 }),
      o("charm", "Promise Yao Ling the second ribbon", "Say the title, then tell her there'll be a second ribbon on the day, and Yao Ling will tie it.",
        "*Xiu Yin, scarlet to the ears, says nothing at all: the total, flustered silence.* *From somewhere in the bamboo comes a crash and a muffled 'ow': Yao Ling, who was very definitely not listening.* *Then, very small, to both of you:* “…Mm. That's the chord.”",
        "A chord. Three voices. He arranged it without asking me, and it was exactly what I'd have written. She'll tie a double knot. I know she will.", { affection: 4, trust: 3, jealousy: -4 },
        { req: { flag: "yaoling_xiuyin_nudged" } })
    )
  ),
];

// =============================================================================================
// GU WEN — principled field medic; brotherhood (dry wit, honesty vs kindness, a student to save)
// Branches: guwen_promised_student / guwen_no_promise (t03) · guwen_pulse_unrecorded /
// guwen_pulse_recorded (t07). Reads the Mu Qingyang flags.
// =============================================================================================

const guwen: CompanionTalk[] = [
  talk(
    "guwen_t01",
    "Intake Examination",
    "brotherhood",
    { minChapter: 5 },
    "Gu Wen gave the Sovereign of Cloudpeak a full physical, uninvited. His findings were alarming. His bedside manner was worse.",
    S(
      "*Gu Wen's new clinic smells of camphor and fresh paint. He's waiting with a brush, a blank chart and the expression of a man who has been looking forward to this.* “Sit, Patient. Every member of a sect I serve gets an intake examination.” *He gestures to a stool.* “Including sovereigns. Especially sovereigns. They lie the most.”",
      o("noble", "Sit and submit with good grace", "Sit down and hold out your wrist.",
        "*He takes your pulse, frowns, takes it again, then takes it at the other wrist.* “Hm.” *He writes something, crosses it out.* “Pulse of a man three times your age. Possibly more. Meridians like old riverbeds: wide, deep, scarred.” *He looks up.* “You're not going to explain, are you.”",
        "First lord who sat for my examination without complaint. Also the strangest pulse I've ever taken.", { trust: 3, affection: 1 }),
      o("charm", "Claim to be in perfect health", "I'm in perfect health. You'll be bored.",
        "“Hm.” *He takes your wrist anyway.* “Every man who says that is lying. You're lying in a new way, though. Interesting.” *He writes 'claims perfect health' and underlines it twice.*",
        "Patient made a joke during examination. Noted. Patients who joke are usually hiding something serious.", { affection: 2, awe: 1 }),
      o("villain", "Ask what he'd do with what he learns", "And what will you do with everything you learn about me?",
        "*He sets his brush down.* “Treat you.” *Flat.* “I refused an emperor once. I can refuse anyone who asks for your chart.” *He takes your pulse without asking.* “That includes you, if you ever ask me to misuse someone else's.”",
        "Testing my discretion. Fair. I've been tested by worse. He'll find it holds.", { awe: 2, trust: 2 })
    ),
    S(
      "*He presses two fingers to your dantian, then to your temple, then sits back and stares at you for the time it takes to clean a needle.* “Hm. Your Golden Core, if it's what I think it's forming into, isn't growing. It's re-growing. Like a bone that broke long ago and was set wrong.” *He folds his hands.* “How old are you, Patient?”",
      o("noble", "Tell him: older than you look", "Older than I look, Physician. Write that down.",
        "*He absorbs this without blinking, then writes it down in neat characters: ‘Older than he looks. Possibly very.’* “Hm. That explains the meridians.” *He looks up.* “I won't write the rest. Some charts don't belong in archives.”",
        "Older than he looks. Scar tissue older than the sect registers. I'll need a new folio section.", { trust: 4, awe: 2 }),
      o("charm", "Ask him to guess", "Guess.",
        "“Thirty by face. Three hundred by liver. By spine…” *His brush stops above the chart, and he doesn't write the number.* “The spine's lying, surely. Spines don't lie. Hm.” *He sets down his brush, unsettled.* “I'll take your pulse again next week. Something's wrong with my fingers.”",
        "The spine's number. I didn't write it down. I've never misdiagnosed a spine. I don't think I have now.", { affection: 2, awe: 2 }),
      o("villain", "Tell him some answers are dangerous to know", "Some answers carry a death sentence for whoever knows them. Are you sure you want it?",
        "*He considers you.* “I've treated plague villages. I've refused an emperor's poisons.” *He picks his brush back up.* “Patient, I'm a physician. Dangerous answers are the only kind that matter.”",
        "He warned me. I told him I don't scare. Both true. Both noted.", { awe: 2, trust: 1 })
    ),
    S(
      "*He closes the chart.* “Diagnosis: you'll live, irritatingly long. Prescription: sleep, which you won't do, and someone who tells you the truth when you're wrong, which you may not have.” *He looks at you squarely.* “I'd like to apply for that position. The second one. It's unpaid.”",
      o("noble", "Accept. Tell him he's hired", "Accepted. Tell me the truth, always. Even when I'm the patient who doesn't want it.",
        "*He nods once, satisfied.* “Good. First truth: you've been holding your left shoulder high all morning. Old injury. Fix your posture.” *Pause.* “Second truth: I think you're a good man doing a frightening thing. We'll see if I'm right.”",
        "He took the job. I'll be the most annoying advisor he's ever had. Good.", { trust: 4, affection: 2, righteous: 1 }),
      o("charm", "Negotiate for at least one compliment a week", "Only if I get one compliment a week. To balance the truths.",
        "“Hm. Compliments are bad medicine. Habit-forming.” *He considers.* “One a month. Your handwriting's legible. That's this month's.” *His mouth twitches.* “Don't spend it all at once.”",
        "He bargained for compliments. I gave him one. The Sovereign's handwriting is legible. That's practically a love poem, from me.", { affection: 3 }),
      o("villain", "Warn him truth-tellers don't last long near you", "Truth-tellers don't usually last near men like me.",
        "“They don't last near emperors either.” *Unbothered.* “I'm still here. The emperor isn't.” *He puts the chart away.* “Apply the same logic, Patient. It's sound.”",
        "He tried to frighten me off. I told him about the emperor. He smiled. I think that was the right answer.", { awe: 2, trust: 2 })
    )
  ),

  talk(
    "guwen_t02",
    "The Emperor's Prescription",
    "personal",
    { minAffection: 25 },
    "Gu Wen told you about the day he refused a court appointment, and about the prescription that came with it.",
    S(
      "*He's grinding herbs with more force than the herbs require. On the clinic wall hangs a framed document you haven't seen before: an imperial appointment scroll, its seal broken, its text neatly crossed through in physician's ink.* “Hm. You're looking at my diploma.”",
      o("noble", "Ask why he framed a refusal", "Why frame something you refused?",
        "“To remember the price.” *He grinds.* “The appointment came with a prescription. Longevity elixirs for the Emperor. The principal ingredient was children's blood. Ten a month.” *He sets the pestle down.* “I framed it so that on bad days I remember what a worse day looks like.”",
        "He asked why. Not what. He knows the why is where the wound is.", { trust: 3, righteous: 1 }),
      o("charm", "Compliment the calligraphy of the crossing-out", "Your crossing-out is better calligraphy than the original.",
        "“Hm.” *A dry glance.* “I practiced. Took four drafts.” *A pause.* “It's the only time I've ever crossed out an emperor. One wants to do it properly.”",
        "He looked past the emperor to the crossing-out. The craft of a refusal. Hm. Visitors usually admire the frame.", { affection: 3 }),
      o("villain", "Ask whether he still has the recipe", "Do you still have the recipe?",
        "*His pestle stops.* *A long silence.* “Yes.” *Flat.* “In my head. I can't unlearn it.” *He looks at you very steadily.* “Why do you ask, Patient?”",
        "He asked about the recipe. I'm watching him now. Carefully.", { awe: 1, trust: -2 })
    ),
    S(
      "“I walked out of the court that night.” *He resumes grinding, slower.* “Took myself to the Bamboo Sanctuary. Thought I'd do the most useless thing I could think of: teach orphans to grind herbs.” *A faint smile.* “Found one with clever hands and a stolen cooking pot he was brewing in.”",
      o("noble", "Mu Qingyang", "Mu Qingyang.",
        "*He nods slowly.* “Mu Qingyang. Seven years old. Hands like a pickpocket.” *His smile fades.* “I taught him everything for thirteen years. Then a real cauldron fell out of the sky, and I thought it was the blessing. I should have taught him to ask what it ate.”",
        "He knew. Of course he knew. He knows everything about my life before I tell it.", { trust: 3 }),
      o("intimate", "Ask what the boy was like then", "What was he like? Before the cauldron changed him.",
        "*He stops grinding.* “Kind.” *Simply.* “He used to give his rice to the dogs. He cried when we lost a patient. He asked me once why herbs had to die to make medicine.” *A long breath.* “I told him that was the way of things. I wish I'd had a better answer.”",
        "Nobody's asked what he was like before. Everyone asks about the cauldron.", { affection: 3, trust: 2 }),
      o("villain", "Note that good intentions grow monsters", "You fed and taught a boy, and Heaven made him a monster. Good intentions are excellent fertilizer.",
        "“Hm.” *He doesn't flinch.* “Accurate.” *He sets the pestle down.* “Though I'd argue Heaven made him a hero. The monster is what heroes look like from the side the cauldron eats.”",
        "He's cynical. I'm worse when I'm honest. We'll get on.", { awe: 2, corruption: 1 })
    ),
    S(
      "*He takes the framed scroll down from the wall and holds it.* “Honesty, Patient. My one rule. It got me exiled from a court, it got a friend expelled, it kept my hands clean.” *He looks at you.* “Sometimes I wonder whether clean hands are just a way of letting other people get dirty for you.”",
      o("noble", "Clean hands saved ten children a month", "Clean hands saved ten children a month. That's never nothing.",
        "*He is silent a while.* “…Ten a month.” *He hangs the scroll back on the wall, straighter.* “I've never done the arithmetic. It's quite a lot of children, over twenty years.” *A dry, unsteady breath.* “Hm. Thank you, Patient.”",
        "Ten a month for twenty years. Two thousand four hundred. I never counted. He did it in his head.", { trust: 4, affection: 2, righteous: 2 }),
      o("villain", "Yes. Someone always gets dirty. Better us", "Yes. Someone always gets dirty. Better it's people who know what they're doing.",
        "*He sets down his brush and folds his hands, which is how he begins bad news and good.* “You're offering to be the dirty hands.” *He nods slowly.* “Hm. I suspected that was your role. I'm still deciding whether I'll let you take it alone.”",
        "He'd get his hands dirty so mine stay clean. I don't like that bargain. I'm not sure I'll refuse it.", { awe: 3, trust: 1, corruption: 1 }),
      o("charm", "Offer him a Dragon Ginseng for his conscience", "Here. Golden Dragon Ginseng. Excellent for an over-exercised conscience.",
        "*He takes it, sniffs it, and raises an eyebrow.* “Root of this grade costs a month's stipend.” *He pockets it.* “Hm. Not good for the conscience. Very good for the knees.” *A dry smile.* “I'll prescribe it to myself.”",
        "He brought me a ginseng worth a month's wages and made a joke of it so I'd take it. Good man.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "guwen_t03",
    "A Boy With Clever Hands",
    "personal",
    { minAffection: 30 },
    "Gu Wen asked you, as plainly as a diagnosis, whether you would let his student live. Your answer is now in his folio.",
    S(
      "*He's holding a letter from Mu Qingyang. The handwriting has begun to look like the runes on a cauldron.* “Hm. Look at the strokes. He writes the way his cauldron hums now.” *He sets it down.* “I taught him for thirteen years. I've watched it change him for one. I came to Cloudpeak to ask the only man who isn't surprised by that.”",
      o("noble", "Ask what he's seen change", "Tell me what you've seen.",
        "“He used to cry over dead patients. Now he takes their pulses for practice.” *He folds the letter.* “He used to ask why. Now he only asks how much. The cauldron answers him. I don't any more.”",
        "He wanted the clinical history. Good. I've been keeping it for fourteen years and no one asked.", { trust: 3 }),
      o("villain", "Note the cauldron is a gift Heaven gave to a pawn", "The cauldron isn't his. It's Heaven's. He's just the hands it borrowed.",
        "*A long, dry silence.* “Hm. That's the diagnosis I've been avoiding.” *He rubs his eyes.* “If the cauldron is the patient and he's the symptom, then I've spent this whole year treating a symptom.”",
        "He named it more coldly than I would. He's not wrong. He's rarely wrong. It's exhausting.", { awe: 2, trust: 1 }),
      o("charm", "Admire that he still writes to his teacher", "He still writes to you. A boy who forgot his teacher wouldn't bother.",
        "*He looks at the letter again.* “…He does write.” *Something eases slightly in his face.* “Once a month. Polite. Distant.” *Pause.* “He always asks about my knees.”",
        "He found the one hopeful symptom. I'd stopped looking for those.", { affection: 2, trust: 2 })
    ),
    S(
      "“I'll tell you what I know.” *He sets out three dried herbs on the table like evidence.* “There's a forged ledger in my name. There's a script (your word) where I try to steal the cauldron and die disgraced. And there's a boy who'll watch it happen and grow stronger.” *He looks at you.* “You know all this. So the question is: what does the boy become, with you around?”",
      o("noble", "A healer again, if I can manage it", "A healer, if I can manage it. Someone who asks why again.",
        "*He studies you, as though taking your pulse by eye.* “Hm. You'd try.” *He picks up one of the herbs.* “I don't know if you'll succeed. But I believe you'd try.” *That seems to settle something for him.*",
        "He'd try to give me my student back. Nobody's tried since the cauldron fell. Not even me, lately.", { trust: 3, affection: 2, righteous: 1 }),
      o("villain", "Useful. That's the honest answer", "Useful. He'll grow, and when he's ripe, he'll be very useful to me. That's the honest answer.",
        "*He sets the herb down very precisely.* “Honest.” *A long silence.* “A good doctor knows when to let a fever run.” *He looks at you.* “I'm learning you know it too. I don't have to like it.”",
        "He's farming my student. He told me so to my face. That's either contempt or respect. I think respect.", { awe: 3, trust: 1, corruption: 2 }),
      o("charm", "Someone who owes you a long apology", "Someone who'll owe you a very long apology one day. I'll make sure he delivers it.",
        "*A short exhale that might be a laugh.* “An apology.” *He shakes his head.* “I'd settle for a visit. With the apology implied.” *Dryly:* “He can bring his own tea. Mine's apparently undrinkable.”",
        "He made me imagine Qingyang at my door. Small dose of hope. Careful, Gu Wen.", { affection: 3 })
    ),
    S(
      "*He takes your wrist, not to read the pulse, just to hold it, a habit.* “I'll ask once, plainly, as I'd ask any physician about a patient. Will you keep him alive? Whatever else you do to him?”",
      o("noble", "Yes. On my word", "Yes. Whatever else happens, he lives. On my word.",
        "*His grip tightens briefly, then releases.* “On your word.” *He opens his folio to a blank page and writes, in his neat cramped hand: ‘Mu Qingyang. Prognosis: alive. Guarantor: the Sovereign.’* “Hm. Now it's in the record. I'll hold you to it.”",
        "He promised. I wrote it in ink. Ink doesn't fade the way words do.", { trust: 4, affection: 2, righteous: 2 },
        { setFlag: "guwen_promised_student" }),
      o("villain", "I promise nothing I can't guarantee", "I don't make promises I can't guarantee. Heaven may have its own plans for him.",
        "*He lets go of your wrist slowly.* “Hm. Honest.” *His usual Hm never comes.* “I'll take honesty over comfort. I always have.” *Quietly:* “Then I'll keep him alive myself. If you won't promise, I'll be the one who does.”",
        "No promise. Fine. I'll be the guarantor, then. It's what a teacher is for.", { awe: 2, affection: -1, corruption: 1 },
        { setFlag: "guwen_no_promise" }),
      o("charm", "Promise, if Gu Wen promises to drink better tea", "I'll keep him alive if you promise to stop drinking that boiled sandal you call tea.",
        "*He stares at you, then laughs, once, surprised.* “That's extortion.” *He holds out his hand.* “Accepted. My tea for my student.” *He shakes firmly.* “Hm. The worse bargain was yours.”",
        "He bargained my student's life against my tea. He'll keep both promises. I can tell.", { affection: 3, trust: 2 },
        { setFlag: "guwen_promised_student" })
    )
  ),

  talk(
    "guwen_t04",
    "Mandatory Naps",
    "banter",
    { minAffection: 35 },
    "Gu Wen declared war on over-cultivation. Cloudpeak's outer disciples are now required to nap. The Sovereign was asked to set an example.",
    S(
      "*A notice is pinned to the Celestial Martial Arena gate in Gu Wen's precise hand: ‘By order of the Clinic: all outer disciples will nap for one quarter-hour after the noon meal. Violators will be diagnosed.’* *Gu Wen stands beside it, arms folded.* “Seventeen cases of over-cultivation this week, Patient. Seventeen. I've had enough.”",
      o("noble", "Endorse the notice with your seal", "Take out your seal and stamp the notice. Sect law, effective today.",
        "*Gu Wen watches you stamp it with the expression of a man watching a miracle.* “…You stamped it.” *He clears his throat.* “Stamped. My notices. Hm. That goes in the folio. They're usually torn down by dinner.”",
        "He stamped it. With the Sovereign's seal. I'm going to make so many notices.", { trust: 3, affection: 2 }),
      o("charm", "Ask if the Sovereign is exempt", "And is the Sovereign exempt?",
        "“The Sovereign,” *he says,* “is the worst offender in the sect.” *He produces a second notice, already written: ‘The Sovereign will also nap.’* “I drafted it last night. I was waiting for you to ask.”",
        "He walked into it. I had the notice ready. I've been waiting for weeks.", { affection: 3 }),
      o("villain", "Point out exhausted disciples make better soldiers", "Exhausted disciples learn to fight tired. That's useful.",
        "“Hm. Exhausted disciples learn to die tired.” *He doesn't raise his voice.* “I've treated soldiers. The tired ones bleed out first.” *He looks at you levelly.* “You know that. You're testing me again.”",
        "He tested my conviction. It held. He looked pleased. Strange man.", { awe: 1, trust: 1 })
    ),
    S(
      "*Noon. The outer disciples lie in obedient rows across the arena, mostly not sleeping. Yao Ling has joined them, barefoot, and fallen asleep instantly. Gu Wen paces between the rows like a general.* “You,” *he says, pointing at you.* “Lie down. You're setting the example.”",
      o("charm", "Lie down and snore loudly at once", "Lie down and immediately begin snoring, very loudly.",
        "*Thirty disciples dissolve into giggles.* *Gu Wen closes his eyes.* “Hm. Theatrical malingering.” *But when he thinks no one's looking, his mouth twitches.* *Within a quarter-hour, half the rows are actually asleep, lulled by the joke.*",
        "He snored on purpose. Half of them fell asleep laughing. Unorthodox treatment. Effective.", { affection: 3 }),
      o("noble", "Lie down and actually rest", "Lie down and actually close your eyes.",
        "*You wake an hour later to find a blanket over you and Gu Wen sitting nearby, reading his folio.* “Hm. You slept.” *He turns a page.* “Pulse dropped eleven beats. First time I've seen your shoulders down.” *A pause.* “Don't tell anyone I put the blanket there.”",
        "He slept. Properly. I sat and watched like a nursemaid. Ridiculous. Necessary.", { trust: 3, affection: 2 }),
      o("villain", "Order Gu Wen to nap too", "Physician, heal thyself. You nap too. Sovereign's orders.",
        "*He stares at you.* “I'm supervising.” *You repeat the order. He lies down stiffly beside Yao Ling, folio on his chest.* *Five minutes later he's asleep with his mouth open. The entire arena watches in awed silence.*",
        "I slept in the arena in front of a hundred disciples. I've lost all authority. It was a very good nap.", { awe: 2, affection: 2 })
    ),
    S(
      "*Afterward, walking back to the clinic, he hands you a small bound book.* “My folio's index. The over-cultivation section. I'd like it copied for the Scripture Tower so the next physician doesn't start from nothing.” *He hesitates.* “Hm. I've never given anyone my index. It's rather personal.”",
      o("noble", "Copy it yourself, by hand", "I'll copy it myself. By hand. No scribes.",
        "*He looks at you sideways.* “Your handwriting is legible but not beautiful.” *A pause.* “…That would mean a great deal, Patient.” *He walks the rest of the way in silence, which from him is a speech.*",
        "He'll copy my folio himself. A Sovereign, transcribing a field medic's notes. Hm.", { trust: 3, affection: 3 }),
      o("charm", "Ask what the personal entries are", "Personal? What's in the personal entries?",
        "“Notes.” *Evasive.* “On colleagues.” *Under pressure:* “‘Shen Lian: liver of iron, tongue of acid, heart of…’ illegible.” *He clears his throat.* “I spilled tea on it. Twenty years ago. I never rewrote the line.”",
        "He found the line I never finished about her. I may finish it now.", { affection: 3, trust: 1 }),
      o("villain", "Suggest knowledge this good should be kept private", "Knowledge this good shouldn't go in a public tower. Keep it for Cloudpeak's healers only.",
        "“Hm. Medicine hoarded is medicine wasted.” *He tucks the index back into his sleeve.* “I'll give it to the Tower. You can lock the Tower if you like.” *A dry look.* “I can't stop a lord from locking things. I can stop myself from hiding them.”",
        "He'd hoard my notes. I won't. We'll have this argument again. Good. Arguing keeps me honest.", { awe: 1, trust: 1 })
    )
  ),

  talk(
    "guwen_t05",
    "The Villain in the Folio",
    "lore",
    { minAffection: 40 },
    "Gu Wen asked you what the Script is, as a physician asks about a disease: its cause, its course, its cure.",
    S(
      "*He's opened his folio to a fresh page headed, in neat characters: ‘The Heavenly Script: Presenting Symptoms.’* “Hm. I don't understand mysticism, Patient. I understand disease. So I'd like you to describe this Script to me as if it were one.” *He dips his brush.* “Cause?”",
      o("noble", "Heaven chooses favourites and feeds them luck", "Heaven chooses favourites each era and feeds them luck. Someone else always pays.",
        "*He writes: ‘Cause: preferential allocation of fortune. Cost borne by unrelated parties.’* “Hm. Like a fever that burns the village to warm one house.” *He looks up.* “That's not mysticism. That's corruption with better weather.”",
        "Corruption with better weather. I'll use that in a lecture someday.", { trust: 2, awe: 1 }),
      o("charm", "Call it a contagious case of plot", "Call it a chronic case of plot. Highly contagious. Symptoms include lucky boys and swooning maidens.",
        "*He writes 'chronic plot' down before he can stop himself, then looks at it.* “Hm. I'm going to have to leave that in now.” *Very dry:* “Symptoms include dramatic speeches. I've observed several in Mu Qingyang.”",
        "He made me write 'chronic plot' in my folio. Twenty years of serious entries, ruined. I don't mind.", { affection: 3 }),
      o("villain", "Say the Script is a parasite with a pen", "A parasite with a pen. It feeds on the people it writes as villains.",
        "*He writes: ‘Parasitic. Feeds on designated hosts.’* *His brush pauses.* “Hm. Then I'm a designated host.” *He looks at you.* “And so are you.”",
        "He called it a parasite. I'm one of its hosts. I'd like to know what kills it.", { awe: 2, trust: 1 })
    ),
    S(
      "“Course of illness.” *He taps the page.* “In my case, I'm told, I become 'the jealous old master'. I try to steal the cauldron, I'm exposed, I die in front of my student.” *He sets the brush down.* “I've never been jealous of anything in my life except Shen Lian's liver. What happens to a man the Script writes against his nature?”",
      o("noble", "It pushes. Forges evidence. Arranges accidents", "It pushes. It forges evidence, arranges witnesses, tilts the room until you look like what it wrote.",
        "*He regards you with a physician’s patience.* “Forged evidence.” *He looks at his own hands.* “So the treatment isn't to change who I am. It's to make sure no one believes the forgery.” *A slow nod.* “Hm. Prevention. I believe in prevention.”",
        "Prevention. The best medicine. He's thinking like a physician now. Good.", { trust: 3, righteous: 1 }),
      o("villain", "Sometimes it wins. People become their parts", "Sometimes it wins. Men turn into their parts if they're pushed long enough.",
        "*A long silence.* “Hm.” *He looks at the ceiling.* “Then I should watch myself for jealousy. Unfamiliar symptom. I might not recognise it.” *He meets your eyes.* “You'll tell me if I start presenting?”",
        "He's right that people change. I'll watch myself. I'll ask him to watch me. Odd comfort.", { awe: 2, trust: 2 }),
      o("charm", "Note he's terrible at being jealous", "You'd be the worst jealous old master in history. You'd keep stopping to take the cauldron's pulse.",
        "*He snorts.* “I would, wouldn't I.” *He writes in the margin: ‘Prognosis: role poorly suited to patient.’* “Hm. That's the most reassuring thing anyone's said about my death.”",
        "Poorly cast. That's going on my headstone, should I need one. Hopefully not soon.", { affection: 3 })
    ),
    S(
      "“Treatment.” *He sets down his brush and looks at you very directly.* “You read this disease. You walk through it. I'd like to know your treatment plan, Patient, and whether the patient survives it. Because I've heard you let heroes grow before you harvest them. Like letting a fever run.”",
      o("noble", "Cure the cause, not just the symptom", "The cause, not the symptom. One day I mean to break the pen.",
        "*He sets down his brush and folds his hands, which is how he begins bad news and good.* “Radical surgery.” *He writes it down.* “Very high risk.” *Then, quietly:* “Hm. I'd like to assist. Even with poor odds.”",
        "Radical surgery on Heaven. Absurd. I volunteered. Shen Lian will laugh at me for a week.", { trust: 4, affection: 2, righteous: 2 }),
      o("villain", "I let fevers run. Then I harvest what they burn", "I let the fever run, yes. And when it breaks, I take what it burned through.",
        "*He doesn't look away.* “Hm. That's what I thought.” *He closes the folio.* “A good doctor knows when to let a fever run. A great one knows when it's going to kill the patient.” *Steady:* “I'll be watching for that line. I won't let you cross it in my clinic.”",
        "He's harvesting heroes. I've set my line. He nodded. That's an agreement, from him.", { awe: 3, trust: 1, corruption: 2 }),
      o("charm", "Prescribe yourself as the cure", "My treatment plan is me. One dose. Repeated as needed.",
        "*He stares at you.* “That is the most arrogant prescription I have ever heard.” *He writes it down anyway: ‘Treatment: the Sovereign. Dose: daily.’* *He looks at it a long time.* “Hm. It does seem to work.”",
        "Dose: daily. I wrote it as a joke. I'm not sure it is one.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "guwen_t06",
    "What the Cauldron Cost",
    "reaction",
    { minChapter: 6, minAffection: 40 },
    "Gu Wen came to terms with what you did to his student and the cauldron. He kept score against the promise you made him.",
    S(
      "*He's sitting outside the clinic in the cold, a letter from Mu Qingyang open on his knee.* “Hm. Sit, Patient. I've read this nine times.” *He doesn't look up.* “Tell me in your own words what you did at the Sanctuary. I'd like to compare it with his.”",
      o("noble", "I sent the luck back to the herbs", "The cauldron's fortune went back into the herbs it fed on. He buried it.",
        "*He reads a line from the letter aloud:* “'Teacher, I'd like to learn medicine the slow way. Will you still have me?'” *He folds it.* “He asked why again. In this letter. First time in years.” *His voice is rough.* “Hm. You gave me my student back.”",
        "He asked why. In ink. My student is back. I need to sit down. I'm already sitting down.", { trust: 4, affection: 3, righteous: 2 },
        { req: { flag: "mu_qingyang_released" } }),
      o("villain", "I drank the cauldron's hunger", "I drank the cauldron's hunger and everything it swallowed. He keeps his talent. Not his miracle.",
        "*He reaches for the boy's wrist that isn't there, catches himself, and takes his own pulse instead, two fingers, counting.* “His talent.” *He reads a line:* “'I can't feel the herbs any more, Teacher. They're just herbs.'” *He looks at you.* “He's alive. You kept your word.” *Flat:* “I'll need a while before I thank you.”",
        "He took the miracle and left the boy. Alive. Hollowed. I'll treat what's left.", { awe: 3, trust: 1, corruption: 2 },
        { req: { flag: "mu_qingyang_harvested" } }),
      o("charm", "He brews for Cloudpeak now. In your Alchemy Hall", "He brews for Cloudpeak. In the Alchemy Hall, under your nose.",
        "*He lowers the letter.* “Under my nose.” *He reaches for a wrist, yours, out of habit, and holds it instead of reading it.* “He bowed to me yesterday. Very correctly. Like an employee.” *Dryly:* “I suppose I'll have to teach him again, then. Since he's here. Hm.”",
        "My student's in the next hall, on a leash. Still breathing. Still teachable. I'll take it.", { trust: 2, awe: 2, corruption: 1 },
        { req: { flag: "mu_qingyang_exploited" } }),
      o("noble", "Ask what his letter says", "What does his letter say?",
        "“That he's sorry.” *He folds it.* “That he didn't know what it ate.” *Quietly:* “Nobody does, until it's too late. Hm.”",
        "He asked about the letter first. Good bedside manner.", { trust: 2 })
    ),
    S(
      "*He opens his folio to the page where he once wrote ‘Mu Qingyang. Prognosis: alive.’* “I wrote a guarantor's name here, once.” *He taps it.* “I'd like to know whether you remembered.”",
      o("noble", "I remembered. Every moment of it", "I remembered. When I laid my hand on the cauldron, that line was the first thing I thought of.",
        "*He looks at the page a long time, then draws a neat tick beside it.* “Promise kept.” *His hand isn't entirely steady.* “Hm. I've had a lot of patients make promises to me. Take your medicine, rest the leg. You're the first to keep one this large.”",
        "One tick on the page. Biggest thing I've ever written in this folio.", { trust: 4, affection: 3 },
        { req: { flag: "guwen_promised_student" } }),
      o("villain", "I made no promise. He lived anyway", "I promised you nothing. He lived anyway. Draw your own conclusions.",
        "*He studies the page.* “Hm.” *He writes beside it: ‘Guarantor: declined. Outcome: favorable.’* “Then he lived because you chose it, not because you owed me.” *He closes the folio.* “Somehow that's more reassuring.”",
        "He didn't promise. He did it anyway. I respect that more than I wanted to.", { awe: 3, trust: 2 },
        { req: { flag: "guwen_no_promise" } }),
      o("charm", "Ask whether the tea clause has been honoured", "I kept my side. Have you been drinking better tea?",
        "*He looks guilty.* “…Mostly.” *Under scrutiny:* “Twice I relapsed. Boiled sandal is a comfort.” *He sighs.* “Hm. Fine. I'll honour the clause. Yao Ling brews something with flowers in it. It's appalling. I'll drink it.”",
        "He remembered the tea clause. I'm going to have to drink Yao Ling's flower tea. A fair price.", { affection: 3 })
    ),
    S(
      "*He folds the letter and puts it inside the folio, carefully, like a pressed herb.* “He wants to visit. Here. Next month.” *He looks at you.* “Should I let him? The boy who'll one day be told his teacher plotted against him?”",
      o("noble", "Yes. And tell him the truth about the forgery", "Let him come. And tell him about the forged ledger yourself, before anyone else can.",
        "*He considers this as he'd consider a treatment.* “Honesty first. Before the infection sets in.” *A slow nod.* “Hm. Yes. That's my medicine.” *A pause.* “You'll be in the room?”",
        "He'll be in the room. I can tell the truth if he's there. I always could. I just needed a reason.", { trust: 3, affection: 2, righteous: 2 }),
      o("villain", "Yes, but keep the forgery as leverage", "Let him come. But don't tell him about the forgery. Keep it. A grateful student is worth more than an informed one.",
        "*He frowns.* “Hm. That's not honesty.” *A long silence.* “…I'll tell him eventually. When I judge he can bear it. That's a physician's prerogative.” *Dryly:* “Not a villain's. Close, though.”",
        "He wants me to hold it back. I'll hold it back for medical reasons. I'll tell myself that.", { awe: 2, corruption: 1 }),
      o("charm", "Yes, and make him drink your old tea", "Yes. And serve him the boiled sandal. If he drinks it, he's forgiven.",
        "*He laughs, surprised.* “A trial by tea.” *He shakes his head.* “Hm. He always drank it. Every cup, when he was seven. Never complained.” *His face softens.* “I think he'll pass.”",
        "Trial by tea. He'll pass. He always passed. I'd forgotten he always passed.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "guwen_t07",
    "Off the Record",
    "brotherhood",
    { minAffection: 55 },
    "Gu Wen asked whether your pulse belongs in an archive. He's been keeping your chart in a locked drawer. You decided what happens to it.",
    S(
      "*The clinic after closing, lamps trimmed low. Gu Wen has your chart open on the table: months of entries, each pulse reading stranger than the last.* “Hm. I've stopped writing it down, Patient. Three weeks ago.” *He taps the page.* “Your pulse isn't a pulse. It's a history. I don't think it belongs in a clinic archive.”",
      o("noble", "Ask what he's found", "What have you found?",
        "“Scar tissue in your meridians older than any sect on the continent. A Golden Core that remembers being a Nascent Soul.” *He turns a page.* “And something in your dantian that I can only describe as… grief. More years of it than I have columns for, compressed.” *He looks up.* “I'm sorry, Br…” *He stops, and takes off his spectacles.* “Patient. I'm sorry, Patient.”",
        "Nearly called him 'Brother'. Didn't mean to. Would have meant it. Not yet. Hm.", { trust: 4, affection: 2 }),
      o("charm", "Ask if it's terminal", "Is it terminal?",
        "“Hm. Everything's terminal, eventually.” *Dry.* “In your case, 'eventually' appears to have been postponed several times.” *He closes the chart.* “You'll outlive me. Possibly the mountain. I find that oddly comforting.”",
        "He joked about dying. I joked back. That's how two old men say 'I'm afraid' on a clinic stool.", { affection: 3 }),
      o("noble", "[Nascent Soul] Ask what the Nascent Soul did to the chart", "Did the Nascent Soul change any of this?",
        "*He turns three pages at once.* “Hm. Since your Nascent Soul I've had to rule a second column.” *He taps it.* “There are two pulses in you now. One's a cultivator's. The other is older than the mountain, and it's started to beat in time with the first.” *He closes the chart.* “Medically speaking, Patient, that's either a recovery or a haunting. I'm not writing down which.”",
        "Two pulses, falling into step. I've never seen a man recover from being dead before. That one doesn't go in any archive.", { trust: 3, awe: 3 },
        { req: { realmIndex: 6 } }),
      o("villain", "Ask who else could read what he's read", "Could anyone else read this from a chart? A Tribunal physician?",
        "*He rubs the bridge of his nose, a physician at the end of a long ward round.* “A good one, yes.” *He looks at the chart as if it were a weapon left on a table.* “Hm. Which is why I stopped writing.” *A pause.* “I'm glad you asked that. It means you think like a man who'll stay alive.”",
        "He thinks of the chart as an exposure. So do I. We should burn it.", { awe: 2, trust: 2 })
    ),
    S(
      "“There was a man in my village once,” *he says,* “who came back from the war with a wound that never healed. Every physician who treated him wrote it down. Within a year, everyone knew. He couldn't get work, couldn't marry. The chart became the man.” *He looks at you.* “I won't let a chart become you.”",
      o("noble", "Thank him plainly", "Thank you. Plainly. That's a kindness most physicians wouldn't think of.",
        "*He waves it away, uncomfortable.* “Hm. It's not kindness. It's confidentiality.” *A pause.* “…It's kindness. Don't tell Shen Lian. She thinks I'm incapable.”",
        "He thanked me. I said it was protocol. It wasn't protocol. It was him.", { trust: 3, affection: 3 }),
      o("intimate", "Ask about the man in his village", "What happened to the man?",
        "*He cleans his spectacles on his sleeve, slowly, though they were clean.* “He was my father.” *He sets the chart down very carefully.* “I became a physician to find a treatment. I found one. Too late.” *Dryly, his voice not quite steady:* “Hm. That's why my notes are so thorough.”",
        "Told him about Father. I don't tell anyone about Father. I don't know why I told him. I know why.", { affection: 4, trust: 3 }),
      o("villain", "Note a chart is also a hostage", "A chart can be a hostage too. Whoever holds yours, holds a piece of you.",
        "*He considers this.* “True. Which is why no one should hold yours but you.” *He slides it across the table toward you.* “Hm. Your hostage, Patient. Do as you like with it.”",
        "He sees everything as leverage. I gave him his own leverage. That's the healthiest way to deal with him.", { awe: 2, trust: 2 })
    ),
    S(
      "*The chart lies between you on the table, next to the lamp.* “Your decision,” *Gu Wen says.* “I keep it locked in my clinic, in case I ever need to treat what's in there. Or we burn it, and I treat you from memory.”",
      o("noble", "Burn it. Your memory is the safest archive", "Burn it. Your memory is the safest archive on this mountain.",
        "*He holds the first page to the lamp and watches it catch.* “Hm. Twenty years and I've never burned a chart.” *He feeds in the rest, page by page.* “Some charts aren't for archives.” *He taps his temple.* “It's all here. Safe as a locked jar.”",
        "Burned it. First time. He trusted my head over my paper. I'll be worthy of that.", { trust: 4, affection: 3 },
        { setFlag: "guwen_pulse_unrecorded" }),
      o("villain", "Keep it, locked, in case it's ever needed", "Keep it. Locked. Knowledge is never wasted, and one day you may need it to save me.",
        "*He nods slowly, closes the chart, and locks it in a drawer with a small iron key.* *He hands you the key.* “Hm. You keep the key. I keep the lock. Neither of us can open it alone.” *Dryly:* “It's the closest I come to a conspiracy.”",
        "A drawer with two keys. A physician's conspiracy. He likes those. So, it turns out, do I.", { awe: 2, trust: 2 },
        { setFlag: "guwen_pulse_recorded" }),
      o("charm", "Ask him to write one last entry, then burn it", "Write one last entry. Then burn it.",
        "*He dips his brush and writes, very small, at the bottom of the last page:* ‘Patient is my brother.’ *He looks at it, then holds the chart to the lamp.* “Hm. Some entries are better burned. They stay truer that way.”",
        "One last line, then fire. Brother. I said it in ink, then I let it go. It's still true.", { affection: 4, trust: 3 },
        { setFlag: "guwen_pulse_unrecorded" })
    )
  ),

  talk(
    "guwen_t08",
    "Losing Gracefully",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "Gu Wen lost to his student at Cinnabar Pill Valley (cleaner pill, worse verdict) because he chose to. Afterward he asked whether he chose well.",
    S(
      "*Two days after the contest, Gu Wen is still cleaning his alchemy tools. They were clean yesterday.* “Hm. Everyone with eyes knows my pill was cleaner.” *He polishes a ladle.* “I bowed. I congratulated him. I watched him glow in front of the whole valley.” *He sets the ladle down.* “I chose it. I'd like to discuss whether I chose well.”",
      o("noble", "Ask how he feels, not what he thinks", "Not what you think about it. How you feel.",
        "*He folds his hands the way he does at a bedside when there is nothing left to prescribe.* “Proud of him. Ashamed of me. Angry at you.” *He picks the ladle up again.* “Hm. In roughly equal doses. That's a terrible prescription.”",
        "He asked how I feel. I told him. It's less heavy with the anger named. Small mercy.", { trust: 3, affection: 2 }),
      o("villain", "Remind him what the Script wanted: disgrace, not defeat", "The Script wanted you disgraced. Losing was the only way to give it less than it asked for. It was the right move.",
        "*His jaw tightens.* “The right move.” *He sets the ladle down.* “It was. I know it was.” *Very quiet:* “I just don't like how neatly it suited your board as well as mine.”",
        "My choice, and it suited him too. Both can be true. I'll make my peace with it. Slowly.", { awe: 3, corruption: 1, affection: -1 }),
      o("charm", "Offer him a Qi Pill as consolation", "Here. A Qi Pill. Brewed by the second-best alchemist in Cinnabar Pill Valley.",
        "*He stares at it, then you, then laughs: short, helpless.* “Second-best.” *He takes it.* “Hm. You're a terrible man.” *He swallows it.* “It's a good pill. Mine's better.”",
        "Second-best alchemist. He made me laugh about the worst bow of my life. Damn him. Bless him.", { affection: 3, trust: 1 }),
      o("noble", "[Renown] Ask whether the clinic's been busy since the contest", "Has the clinic been quiet since the contest? Or busier?",
        "*He stops polishing.* “Busier. Hm.” *He nods at the door, where strangers wait on the clinic steps in the cold.* “Three provinces. They didn't come because Gu Wen lost gracefully at Cinnabar Pill Valley. They came because word's gone round that the Sovereign of Cloudpeak keeps a physician who bows to his own student.” *He sets the ladle down.* “Your name sent me forty patients in two days, Brother. I lost a contest and gained a waiting list.” *Dryly:* “I'll treat every one of them. I'm merely noting that a lord's reputation shouldn't do this much for his physician's caseload. It's unhygienic.”",
        "Forty strangers climbed the mountain on the strength of his name. I bowed, and the credit went to him. Fine. It's the queue that matters.", { awe: 2, affection: 2 },
        { req: { renown: 50 } })
    ),
    S(
      "“Here's the part I can't settle.” *He sits.* “Afterward Qingyang came to me. Quietly. He said, ‘Teacher, your pill was better. Why did you let me win?’” *He looks at his hands.* “I didn't know what to tell him. Honesty is my one rule. And the honest answer was: ‘Because Heaven wanted me disgraced, and losing was the only way to refuse it.’”",
      o("noble", "Tell him he could have told the truth", "You could have told him. I wouldn't have stopped you.",
        "*He looks up, surprised.* “…You wouldn't.” *A long breath.* “I told him I was tired. That was a lie.” *Quietly:* “First lie I've told a student in fourteen years. I'd like to fix it.”",
        "He'd have let me tell. I lied anyway. That's on me, not him. I'll fix it.", { trust: 3, righteous: 1 }),
      o("villain", "A small lie to protect a large truth", "A small lie to protect a very large truth. Even physicians do that, to the dying.",
        "*He's quiet.* “To the dying.” *He considers.* “Hm. Yes. I've done it. Told a man he'd see spring.” *He looks at you.* “But Qingyang isn't dying.” *A pause.* “…Unless the Script still means him to. Is that what you're saying?”",
        "He framed it as palliative. I don't like how well it fits.", { awe: 2, corruption: 1 }),
      o("intimate", "Ask what Qingyang said next", "What did he say when you said you were tired?",
        "*Gu Wen almost smiles.* “He took my pulse.” *His voice cracks.* “Like I taught him. He said, 'You're not tired, Teacher. You're lying. Your pulse jumps when you lie.'” *He covers his eyes.* “I taught him that. Fourteen years ago.”",
        "He took my pulse. My student. He remembered. The cauldron didn't take that.", { affection: 4, trust: 2 })
    ),
    S(
      "*He stands and goes to the window.* “It'll try again, won't it. Not with me. With him.” *He turns.* “Whatever you made of him at the Sanctuary, the Script isn't finished with a boy it loved that much. When it comes back for him, will you tell me first?”",
      o("noble", "Yes. And you can stand between them if you want", "Yes. And if you want to stand between him and the page that day, I'll let you.",
        "*He lets the silence steep, like a decoction that cannot be hurried.* “Stand between.” *A slow nod.* “Hm. That's all a teacher wants. A place to stand.” *He grips your forearm, two fingers settling on the pulse out of habit.* “Thank you.”",
        "A place to stand between them. That's the whole of what I asked for. He gave it without bargaining.", { trust: 4, affection: 3, righteous: 2 }),
      o("villain", "Yes. But you won't stop it", "I'll tell you first. But neither of us will stop it coming, and you'll know that.",
        "*He meets your eyes.* “Hm. Honest.” *He nods once.* “I'll know. I'll be there. I'll treat what's left.” *A pause.* “That's what physicians do at battlefields. We don't stop the war. We count the living.”",
        "The Script will come for my student again. He'll warn me first. I'll be there with bandages. That's the deal.", { awe: 3, trust: 2, corruption: 1 }),
      o("charm", "Promise to make its next try embarrassing", "I'll tell you first. And I'll make its next try the most embarrassing scene it ever wrote.",
        "*He snorts.* “Embarrassing.” *He considers.* “Hm. Like lancing a boil. Quick, messy, and the patient complains for a week.” *Dryly:* “I'll bring the bandages. You bring the embarrassment.”",
        "He made Heaven sound like a boil. I almost believe it can be lanced.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "guwen_t09",
    "Sanctimonious Mushroom",
    "personal",
    { minQuestStage: 4, minAffection: 75 },
    "After two hours of silence and one shattered cup, Gu Wen and Shen Lian were laughing over spirit-ginseng wine. He came to you afterward with something he'd worked out.",
    S(
      "*It's past midnight. Gu Wen appears on the terrace with a half-empty bottle of spirit-ginseng wine and an expression you've never seen on him: slightly drunk and entirely at peace.* “Hm. She called me a sanctimonious mushroom.” *He sits heavily beside you.* “Twenty years, Patient. Twenty years I've waited to be called a mushroom again.”",
      o("charm", "Ask if she called him anything else", "Anything else? I want the full list.",
        "“‘Self-righteous decoction.’ ‘Ambulatory folio.’ ‘Ginseng-faced prig.’” *He counts on his fingers, beaming.* “She saves the best ones for people she's forgiven. That's how I knew.” *He drinks.* “I've never been so happy to be insulted.”",
        "Ambulatory folio. I'm having it engraved on my medicine chest.", { affection: 4 }),
      o("noble", "Tell him you're glad", "I'm glad. Truly. That's been a long time coming.",
        "*He looks at you, eyes a little wet.* “Hm. I spent twenty years drafting what I'd say to her. Eleven drafts. I burned them all.” *He offers you the bottle.* “And you just… found a hall with two cauldrons in it.” *A slow shake of the head.* “I'd have arranged it myself if I'd known it was that simple.”",
        "He said he was glad. Simple words. That's his medicine. I'm learning to take it.", { trust: 3, affection: 3 }),
      o("villain", "Ask whether the testimony still weighs on him", "And the testimony? Does it still weigh on you?",
        "*He sobers slightly.* “Less.” *He turns the bottle in his hands.* “She said she'd have done the same in my place. She said she'd have been crueller about it.” *A dry laugh.* “Hm. That helped more than an apology would have.”",
        "He went straight to the wound. It's healing. He checked it anyway. Good doctor's instinct, in a lord.", { awe: 1, trust: 2 })
    ),
    S(
      "“Here's what I worked out, sitting there with her.” *He holds up one finger, slightly unsteadily.* “Honesty was the right medicine. I simply forgot to follow it with kindness.” *He looks at you.* “Twenty years ago I told the truth and walked away. I should have told the truth and stayed.”",
      o("noble", "Write it in your folio", "That belongs in your folio. In the good ink.",
        "*He pulls the folio from his sleeve (he always carries it) and writes, carefully despite the wine:* ‘Honesty: first dose. Kindness: follow-up. Never omit the follow-up.’ *He blows on the ink.* “Hm. My most important entry. Half my life to learn it.”",
        "Twenty years. One line. He made me write it down so I'd keep it. Good man.", { trust: 3, affection: 2, righteous: 2 }),
      o("intimate", "Ask whether he ever told her the rest", "Did you tell her the rest? The line in your folio you never finished?",
        "*His thumb closes over the folio's spine as if someone might read it over his shoulder.* “…'Heart of…'” *He looks at the bottle.* “No.” *He pours himself half a cup, then doesn't drink it.* “Hm. Some things one says sober. In daylight.” *He corks the bottle firmly.* “Tomorrow. Perhaps. If my nerve holds.”",
        "He remembered the unfinished line. I'll finish it someday. To her. Sober.", { affection: 3, trust: 2 }),
      o("villain", "Note kindness can be weaponised too", "Careful. Kindness is a medicine too. In the wrong dose, it poisons.",
        "*He frowns, then nods.* “True. I've seen men killed by too much care.” *He considers you.* “Hm. You'd know about that. You're very careful with your doses.” *Dryly:* “I've noticed.”",
        "He warned me off kindness. He doesn't mean it. He means 'use it well'. I'll use it well.", { awe: 2 })
    ),
    S(
      "*He sets down the bottle and lays two fingers on your wrist, out of habit, counts, and forgets to take them away.* “Hm. Steady. It always is.” *He doesn't let go.* “I'd like to swear something. A medic's oath, in blood, on the last page of the folio.” *He glances at the bottle.* “Not tonight. The words matter, and I'm drunk.” *He looks at you.* “But tell me now. Do you object to being chosen?”",
      o("noble", "Not at all. I'll swear mine back", "Not at all. And I'll swear back: your hands will always have work worth doing.",
        "*He laughs, slightly drunk and entirely sincere.* “Work worth doing.” *He grips your wrist harder.* “Hm. That's the only thing I've ever wanted from a lord. No emperor ever promised it.” *A pause.* “Tomorrow. With needles. Properly.”",
        "Work worth doing. He promised me that. It's worth more than any appointment scroll.", { trust: 4, affection: 3, righteous: 2 }),
      o("charm", "Only if he swears sober", "Only if you swear it again when you're sober.",
        "“Hm.” *He looks at the bottle, then at you.* “Fair. I'll swear it tomorrow at dawn, sober as a corpse.” *He lets go of your wrist.* “I'll still mean it. I've always meant things drunk. I just don't usually say them.”",
        "He wants it sober. Good instinct. I'll be sober and I'll mean every word.", { affection: 3, trust: 2 }),
      o("intimate", "Hold his wrist back, and say 'Brother'", "Take his wrist in turn, as he takes yours, and say: Brother.",
        "*He looks at your hand on his wrist (a physician being examined for once) and laughs, softly.* “Hm. Pulse jumped. Mine, not yours.” *He doesn't let go either.* “Brother.” *They sit that way, holding each other's pulse, until the bottle is empty.*",
        "He took my pulse. Nobody takes my pulse. It jumped. I let it.", { affection: 4, trust: 3 })
    )
  ),

  talk(
    "guwen_t10",
    "Dose: Daily",
    "brotherhood",
    { minAffection: 85, minQuestStage: 4, minMilestones: 4 },
    "Gu Wen chose his coat, read you his folio at the hall doors, and heard what you would say to him before the sect did.",
    S(
      "*The morning of the ceremony. Gu Wen is in his clinic, refusing to put on the formal robes laid out for him.* “Hm. They're green. With gold. I look like a ginseng root at a wedding.” *He holds them at arm's length.* “I'll wear my field coat. It has pockets. Ceremonies need pockets. Someone always faints.”",
      o("charm", "Agree: pockets are non-negotiable", "The field coat it is. I'll declare pockets mandatory for all Sworn Brothers.",
        "*He looks deeply relieved.* “Hm. Sensible.” *He pauses.* “You'll actually decree it?” *You will.* *He nods slowly.* “Then I'll put on the robe over the coat. Compromise. Like socks.”",
        "He'd decree pockets for me. That's a lord who understands field medicine.", { affection: 3 }),
      o("noble", "Tell him the coat suits him better anyway", "Wear the coat. It's what you've saved lives in. That's the honest robe.",
        "*He's quiet a moment, fingering the patched sleeve.* “Hm. Saved lives in.” *He puts the formal robes away.* “The honest robe. Yes.” *He straightens his collar.* “Shen Lian will mock it. Good. She'll mean it kindly.”",
        "The honest robe. He understands why I wear it. I'll wear it to my grave.", { trust: 3, affection: 2 }),
      o("villain", "Insist on the robes; appearances matter", "The robes. The sect needs to see what a Sworn Brother looks like.",
        "*He sighs heavily.* “Hm. Appearances.” *He puts the robes on with the expression of a man swallowing his own tea.* “Fine. Appearances. But I'm keeping the needle roll in my sleeve.” *He does.*",
        "Ginseng at a wedding. For him. Fine. The sect will laugh. Let them.", { awe: 1, affection: 1 })
    ),
    S(
      "*Waiting by the hall doors, he takes out his folio and flips to a page near the back.* “Before we go in. Our oath: blood on the last page. I've been adding to it.” *He shows you: beneath the two drops of blood, in his cramped hand, a list.* “Every time you did something a brother would do. Forty-one entries. Hm. I'm a thorough man.”",
      o("noble", "Ask him to read you one", "Read me one.",
        "*He finds it at once.* “‘Entry nine. Drank two cups of my tea to spare my pride.’” *He clears his throat.* “'Entry twenty-two. Read Xiu Yin's teacher's name in the Alliance court and didn't look away.'” *He closes it.* “Hm. That's enough. I'll cry in front of the sect otherwise.”",
        "He wanted to hear one. I read two. My voice didn't hold. He didn't comment. Brother.", { trust: 3, affection: 3 }),
      o("charm", "Demand to know entry one", "What's entry one?",
        "*He doesn't have to look.* “'Entry one. Didn't flinch when I took his pulse at the gate.'” *A dry smile.* “Everyone flinches. Emperors flinch. You just held out your wrist like you'd been waiting.” *He tucks the folio away.* “Hm. I think you had.”",
        "Entry one. He was waiting for someone to take his pulse. I think he's been waiting longer than my folio has pages.", { affection: 3, trust: 2 }),
      o("intimate", "Take the folio and add an entry yourself", "Take the brush and add an entry of your own: everything he's done as a brother.",
        "*He watches you write, frowning, then reads it upside-down.* *‘Entry forty-two. Burned a chart to keep me safe. Took my pulse every morning without being asked. Became my brother before I asked.’* *He takes the folio back very carefully.* “…Hm. Bad handwriting. Excellent content.”",
        "He wrote in my folio. My folio. Nobody writes in my folio. I'll never let anyone else.", { affection: 4, trust: 3 },
        { req: { flag: "guwen_pulse_unrecorded" } })
    ),
    S(
      "*The hall doors are about to open; inside, the sect is waiting with the Sworn Brother's sash. Gu Wen straightens his collar, takes your wrist out of habit, and does not let go.* “Hm. In a moment you'll say something to me in front of all of them, someone will shout from the back, and I'll forget every word.” *He looks at you.* “Say it now. So I have it once without an audience.”",
      o("noble", "‘Brother. Physician of the Sworn Hall.’", "Brother. Physician of the Sworn Hall.",
        "*He reads your pulse while you say it, out of habit.* “Hm. Not even a flutter.” *He lets go and grips your forearm properly.* “Say it exactly like that in there. I'll hold still.” *Through the doors comes the sound of Shen Lian clearing her throat, which is never a good sign.*",
        "He said it to me first, in a corridor, with my pulse under his thumb. In there it'll be the second time. I'll pretend.", { affection: 4, trust: 4, awe: 3, righteous: 3 }),
      o("charm", "‘Dose: daily. No refills needed.’", "Dose: daily. No refills needed.",
        "*He stares at you, then laughs so hard the doorkeeper turns round.* “You read my folio!” *He grips your forearm, eyes wet.* “Hm. Say that in there and I'll laugh in front of the whole hall. Say it anyway.”",
        "He's going to quote my own folio at my ceremony. ‘Sworn brotherhood: excellent for the heart. Dose: daily.’ I'll never live it down. Good.", { affection: 4, trust: 3, awe: 2, righteous: 2 }),
      o("intimate", "‘Your student is here.’", "Lean close and say quietly: look, your student came.",
        "*He turns. Down the corridor, in plain physician's grey, Mu Qingyang is slipping into the back of the hall, and stops to bow to his teacher very low.* *Gu Wen's grip on your arm goes white-knuckled.* “…Hm.” *It's all he can manage. It's enough.*",
        "Qingyang came. In grey, not gold. He bowed to me like a student. I'll remember it until my pulse stops.", { affection: 4, trust: 4, righteous: 3 },
        { req: { flag: "guwen_promised_student" } })
    )
  ),
];

// =============================================================================================
// MATRON XUAN JI — widowed matriarch of the springs, domain sovereign; unhurried, wry, sensual
// Branches: xuanji_age_told / xuanji_age_kept (t02) · xuanji_letter_urged / xuanji_letter_waited (t07) ·
// xuanji_judges_spared / xuanji_judges_humbled (t08). Reads the Mu Qingyang flags.
// =============================================================================================

const xuanji: CompanionTalk[] = [
  talk(
    "xuanji_t01",
    "Two Cups Already Poured",
    "personal",
    { recruited: false, minChapter: 5, minAffection: 10 },
    "Matron Xuan Ji poured you tea before you sat down and watched you drink it. She learned more from that than most people learn in a conversation.",
    S(
      "*Steam rises from the Sanctuary springs. Xuan Ji sits on a low bench beside the water with two cups already poured, as if she knew the hour you'd come.* “Sit, young man.” *She pushes a cup toward you.* “It's brewed exactly long enough. That's the only thing I'm vain about.”",
      o("noble", "Sit and drink it slowly, savouring it", "Sit down beside her and drink slowly, giving the tea its due.",
        "*She watches you drink with frank, unhurried interest.* “Mm. You let it sit on the tongue. The young gulp.” *She sips her own.* “Either you were raised by a tea-master, or you're older than your face. I'll decide which over the next pot.”",
        "He drinks tea like someone who's had a great deal of time. I like him already. We'll see.", { trust: 2, affection: 2 }),
      o("charm", "Compliment the tea extravagantly", "This is the finest tea in the Nine Provinces, and I've tasted the Emperor's.",
        "*A slow, amused smile.* “Flattery, at my age, has to be very good to land.” *She refills your cup without being asked.* “That was quite good. Save the rest for a day I'm in a worse mood, young man. I've been flattered by better and married to the best.”",
        "He flirts. Well. Like a man who isn't afraid of the answer. Interesting.", { affection: 3 }),
      o("villain", "Ask how she knew the hour you'd arrive", "How did you know when I'd arrive?",
        "*She sets down her cup.* “The springs ripple when someone with heavy qi crosses the valley.” *A pause.* “Yours rippled like a stone the size of a mountain.” *She refills her cup, unbothered.* “I'm two hundred and thirty. Very little surprises me. You came close.”",
        "He wanted the mechanism, not the mystery. Practical. And under the gentle face, very heavy. We'll see.", { awe: 2, trust: 1 })
    ),
    S(
      "“I'm told you know what's written for me,” *she says, not looking at you.* “The young ones whisper. Xiu Yin, mostly, which is remarkable: she whispers nothing.” *She pours again.* “I'm the kindly matron who gives the hero the Spring Heart and dies gently of old wounds. Is that it?”",
      o("noble", "Confirm it gently", "That's how it's written. You give him everything, and the story thanks you with a quiet grave.",
        "*She sips her tea for a long time.* “Mm. That sounds like me.” *Very dry:* “I've been giving things away for two centuries. I suppose Heaven assumed I'd never stop.” *She sets down her cup.* “How tedious of me.”",
        "He didn't soften it. I'm too old to be lied to gently. He knew that.", { trust: 3, awe: 1 }),
      o("charm", "Say you'd never let a story bore her to death", "That's how it's written. I'd never let a story that dull be the end of you.",
        "*She laughs: a warm, low sound like water over stones.* “Dull. Yes. That's the worst of it, isn't it? Not the dying. The dullness.” *She pats your knee.* “Mm. You'll do, young man.”",
        "He called my death dull. He's right. I'd much rather a scandalous one. In two hundred years.", { affection: 3 }),
      o("villain", "Note the Spring Heart is worth more than the hero", "The Spring Heart feeds a thousand people. The hero would use it to temper one cauldron. Heaven's arithmetic is poor.",
        "*Her eyebrows rise.* “Arithmetic.” *She considers you over her cup.* “You talk about my heart like a ledger, young man.” *Then, slowly:* “…But you're right. A thousand people. One pot.” *She sets her cup down.* “Mm. I hadn't counted.”",
        "He counted what my generosity would cost. No one counts that. I've never counted that.", { awe: 2, trust: 2 })
    ),
    S(
      "*She sets the teapot down and looks at you, once, slowly, from head to foot, the way she looked at you on arrival.* “The gentle young master wears his face the way I wear mine. Over something very old.” *A small smile.* “I won't ask what. Not yet. But I'll ask this: why have you come to an old widow's springs?”",
      o("noble", "To make sure you outlive the Script", "To make sure the story's quiet grave stays empty.",
        "*She turns her cup and lets the moment brew.* “Mm. A gallant answer.” *She refills both cups.* “I'm too old to be rescued, young man. But I'm not too old to be… accompanied.” *She sips.* “Come back tomorrow. Same hour. I'll brew something better.”",
        "Too old to be rescued. Not too old to be accompanied. I said that. I'd forgotten I believed it.", { trust: 3, affection: 2, righteous: 1 }),
      o("intimate", "Because you're the first person who's seen through me", "Because you're the first person in a long time who looked at me and saw through the face.",
        "*She's very still.* “Mm.” *She reaches over and, unhurried, straightens your collar with her painted fingertips.* “Then we're both wearing masks, and both see the other's.” *Her hand lingers.* “How restful. Come back tomorrow, young man.”",
        "He admitted it. Over my tea. They all do, eventually. He did it on the first pot.", { affection: 4 }),
      o("villain", "For the springs. And for you, if you'll come", "For the springs, honestly. And for you, if you'll walk with Cloudpeak.",
        "*She laughs again, warmer.* “Honest. The springs first.” *She tops up your cup.* “I've had suitors who wanted my springs and pretended they wanted me. You're the first who said it in the right order.” *A dry look.* “Mm. We'll see.”",
        "He wants my springs. He said so. I find honesty more seductive than poetry. At my age.", { awe: 2, affection: 1 })
    )
  ),

  talk(
    "xuanji_t02",
    "They All Tell Me Eventually",
    "romance",
    { recruited: false, minAffection: 25 },
    "Xuan Ji has a game: she guesses everyone's true age over her tea. Everyone tells her eventually. You decided whether you would.",
    S(
      "*Third pot. She's been guessing your age one decade at a time all afternoon, watching your face with frank delight.* “Forty? No.” *Sip.* “Two hundred? Closer, I think.” *Sip.* “Five hundred?” *She narrows her eyes.* “You don't flinch at any of them. That's the tell, you know. The young flinch at 'old'.”",
      o("charm", "Flinch theatrically at 'five hundred'", "Flinch dramatically at five hundred.",
        "*She laughs into her sleeve.* “Liar.” *She refills your cup.* “Five hundred is wrong, then. Too low.” *She tilts her head.* “Mm. A thousand?” *You don't flinch.* *Her smile widens.* “How lovely. I'm the younger one.”",
        "He's playing. He's older than a thousand. How lovely, to be the younger one for once.", { affection: 3 }),
      o("noble", "Ask her how old she feels", "How old do you feel?",
        "*The question stops her mid-pour.* “…Today? About ninety.” *She finishes pouring.* “When my husband was alive, about forty. When Xiu Yin was small, about twenty.” *She looks at you.* “Since you came up the valley, oddly, about thirty-five.”",
        "He asked how old I feel. No one asks a widow that. They assume.", { trust: 3, affection: 2 }),
      o("villain", "Turn the game: guess her real secret instead", "Let me guess something of yours instead. You haven't slept a full night in three years.",
        "*Her hand stills on the teapot.* “…Mm.” *She sets it down.* “No. Not since they took him.” *A long, quiet look.* “You're a dangerous guest, young man. You play my game better than I do.”",
        "He read me. Over my own tea. No one's done that in a century.", { awe: 3, trust: 1 })
    ),
    S(
      "“Everyone tells me eventually,” *she says.* “Over my tea. Patriarchs, sect masters, a very old fox once.” *She pours, unhurried.* “There's something about a woman who doesn't need to know that makes people want to tell her.” *She slides the cup to you.* “I don't need to know yours. I'd like to.”",
      o("intimate", "Ask why she'd like to", "Why would you like to?",
        "*She considers the question as she considers her tea: thoroughly.* “Because I've been the oldest person in every room for a century.” *Softly:* “It's lonely, young man. Being the one who remembers. I'd like not to be the only one.”",
        "I told him I'm lonely. Over tea. I haven't told anyone that, including myself.", { affection: 3, trust: 3 }),
      o("charm", "Say a gentleman never tells his age first", "A gentleman never reveals his age before a lady reveals hers.",
        "“Two hundred and thirty.” *Instantly, amused.* “I told you on the first day. You owe me.” *She leans back.* “Mm. I'm very patient. I can wait two hundred more years to collect.”",
        "He tried the gentleman's dodge. I'd already paid. He's caught. I enjoy catching him.", { affection: 2, awe: 1 }),
      o("villain", "Warn her the answer is dangerous", "The answer would put you in danger. People have died for knowing less.",
        "*She sets her cup down slowly.* “Mm. I buried a husband for reading one line of a book.” *Her voice stays warm, but something hard sits beneath it.* “I'm not afraid of dangerous answers, young man. I'm afraid of being kept from them.”",
        "He wants to protect me from knowing. Kind. Wrong. I've been protected from too much.", { awe: 2, trust: -1 })
    ),
    S(
      "*She pours the last of the pot, slowly, exactly to the rim.* “So. Over my fourth cup or my four hundredth, you'll tell me eventually.” *She lifts her eyes.* “Why not now?”",
      o("noble", "Tell her the true part: older than he looks", "Older than I look. Older than any guess you've made this afternoon, and you guessed high. The number I'll keep a while longer.",
        "*She doesn't drop the cup. She sets it down very carefully, as though it's suddenly much heavier.* “Older than five hundred.” *She lets that steep, the way she lets a pot, and you watch her run back through every century she knows and keep going.* *Then, unexpectedly, she laughs, warm, delighted.* “Oh, how wonderful. I might be a girl. A mere girl.” *She takes your hand.* “Keep the number. You've told me the part that matters.”",
        "Older than five hundred, if he isn't teasing. I'd be a girl beside him. I haven't felt like a girl since my wedding night. Mm. Dangerous.", { trust: 4, affection: 3, awe: 3 },
        { setFlag: "xuanji_age_told" }),
      o("charm", "Promise to tell her on a special occasion", "I'll tell you on the night you finally let the tea go cold.",
        "*Her eyebrows rise slowly.* “The night I let the tea go cold.” *A long, amused look.* “I haven't let tea go cold since I was a hundred.” *She sips.* “Mm. You're very confident, young man. We'll see.”",
        "He set a condition I've never once failed. He seems sure I will. I'm half sure he's right.", { affection: 3, awe: 1 },
        { setFlag: "xuanji_age_kept" }),
      o("villain", "Keep it. Some masks should stay on", "Not yet. Some masks are worth keeping, even with friends.",
        "*She nods slowly, without offense.* “Mm. I've worn mine two hundred years. I understand.” *She stands and gathers the cups.* “But I'll keep guessing. Every pot.” *A sideways smile.* “You've given an old woman a hobby, young man.”",
        "He keeps his mask. So do I. Two masks at one table. We'll see which of us takes it off first.", { awe: 2, trust: 1 },
        { setFlag: "xuanji_age_kept" })
    )
  ),

  talk(
    "xuanji_t03",
    "A Husband Who Read One Line",
    "lore",
    { recruited: false, minAffection: 30 },
    "Xuan Ji told you about Song Heng, who found a grammar in the oldest arrays. She wanted to know whether he was mad or merely early.",
    S(
      "*She has brought an old array plate to the spring: small, worn smooth by hands.* “My husband's. He carried it everywhere for the last year of his life. Turning it over and over.” *She sets it between you.* “Song Heng was a sensible man. A formation patriarch. And one day he told me he'd found sentences in the arrays. I thought he'd had a stroke.”",
      o("noble", "Tell her he was right", "He was right. The grammar is real. It's the Script: the story Heaven writes for everyone.",
        "*She's very still.* “Right.” *Her hand rests on the plate.* “I told him to rest. I made him tonics.” *A long breath.* “Mm. A hundred and forty years of marriage and the one time he needed me to believe him, I brewed him tea.”",
        "He was right. I made him tea. I'll make tea for the rest of my life and remember.", { trust: 3, affection: 1 }),
      o("intimate", "Ask what he was like when he found it", "What was he like, when he found it?",
        "*A small, private smile.* “Like a boy. Two hundred years old and giddy as a boy.” *She turns the plate.* “He woke me at midnight to show me a single line. I threw a pillow at him.” *Her voice softens.* “He kissed me anyway and said I'd understand one day.”",
        "I told him about the pillow. I'd forgotten the pillow. I'm glad I remembered.", { affection: 3, trust: 2 }),
      o("villain", "Note the Alliance killed him for it", "And for that one line, the Righteous Alliance executed him.",
        "*Her face doesn't change. Her hand on the plate does: the knuckles whiten.* “For 'demonic arrays'.” *Very evenly:* “Twelve judges. I know all their names. I've never said them aloud.” *She looks at you.* “Mm. I suspect you'd like me to.”",
        "He wants the names. I've kept them three years like stones in my sleeve. Heavy. Waiting.", { awe: 2, corruption: 1 })
    ),
    S(
      "“He said there's a script, my dear. That's how he put it. He'd read one line.” *She pours tea, slowly.* “He wouldn't tell me which line. He said it would frighten me.” *She lifts her eyes.* “I think it was about me, young man. Was it?”",
      o("noble", "Probably. The Spring Heart, and the quiet grave", "Probably. The line where you give the Spring Heart away and die of old wounds.",
        "*She sips her tea for a long time.* “Mm. Then he spent his last year trying to rewrite my ending.” *Her voice catches, just slightly.* “The old fool. He should have been rewriting his own.”",
        "He read my death and spent his life fighting it. And he never told me. The old fool. My dear old fool.", { trust: 3, affection: 2 }),
      o("charm", "Maybe it was about how he'd love you forever", "Maybe it was the line about how he'd love you for a hundred and forty years.",
        "*She laughs, and it cracks in the middle.* “That's not in any script.” *She wipes her eye with one painted fingertip.* “Mm. That was entirely his own work.”",
        "A hundred and forty years. Not scripted. His. Mine. Ours. I needed someone to say so.", { affection: 3, trust: 1 }),
      o("villain", "Maybe it was about Xiu Yin dying in a siege", "Maybe it was Xiu Yin's line. She's written to die holding a hero's array.",
        "*The cup stops halfway to her lips.* *For the first time since you've known her, she sets it down with a clatter.* “Xiu Yin.” *Very quietly:* “Tell me that won't happen, young man. Tell me now.”",
        "My girl. Written to die. He said it to see me move. I moved. I'll keep moving until it's unwritten.", { awe: 2, trust: 1, affection: -1 })
    ),
    S(
      "*She turns the old plate over in her hands.* “Xiu Yin has his notes. She reads the grammar now. She's better at it than he was.” *She sets it down.* “I've been afraid to ask her what she's found. I'll ask you instead. What do you mean to do with what they found?”",
      o("noble", "Clear his name, and finish his work", "Clear his name first. Then finish what he started: read the Script, and stop it writing deaths.",
        "*She closes her eyes.* “Clear his name.” *She breathes it like steam.* “Mm. Three years I've wanted to hear someone say that who could actually do it.” *She opens her eyes, bright.* “Then I'll help. I'm very good at waiting, and very good at not forgetting.”",
        "Clear his name. He said it like a plan, not a wish. I'll hold him to it. Gently. Relentlessly.", { trust: 4, affection: 2, righteous: 2 }),
      o("villain", "Use it. Against the people who killed him", "Use it against the people who killed him. Their story can be rewritten too.",
        "*She lets the quiet go on, unhurried as the spirit springs.* “Rewritten.” *She pours a fresh cup, exactly to the rim, and doesn't drink it.* “Mm. I've spent two hundred years being kind.” *She looks up.* “I'd like to see what I'm like when I'm not.”",
        "Two hundred years of kindness. One sentence from him and I wonder what lies under it. Something cold. Something patient.", { awe: 3, corruption: 3, demon: 1 }),
      o("intimate", "Keep it from hurting anyone else she loves", "Make sure it never takes anyone else you love.",
        "*She looks at you, and her eyes are very old and very soft.* “Anyone else.” *She reaches over and lays her hand on yours.* “Mm. That's the only promise I'd want. And you'd have to include yourself in it, young man. I'm not burying another one.”",
        "Anyone else I love. He didn't notice he'd included himself. I noticed. I'll tell him when he's ready.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "xuanji_t04",
    "Two Hundred Years of Barefoot",
    "banter",
    { recruited: false, minAffection: 35 },
    "Yao Ling has been barefoot in Xuan Ji's spring again. Shen Lian came to drink. Gu Wen came to object. Xuan Ji presided, amused.",
    S(
      "*Afternoon at the springs. Yao Ling is wading in the sacred spring up to her knees, singing to the lotuses. Shen Lian lounges on the bank with a wine jar. Gu Wen stands at the edge with a towel and a pained expression.* *Xuan Ji pours you tea without looking up.* “Two hundred years,” *she murmurs.* “I've stopped mentioning it.”",
      o("charm", "Take off your boots and join Yao Ling", "Take off your boots and wade in beside Yao Ling.",
        "*Yao Ling shrieks with delight. Gu Wen closes his eyes.* *Shen Lian raises her jar.* “The Sovereign's corrupted!” *Xuan Ji only smiles over her cup.* “Mm. The spring likes him. It's warmer where he's standing.”",
        "He waded in. With the herb spirit. In front of Gu Wen. I haven't laughed like that in years.", { affection: 3 }),
      o("noble", "Ask her why she never stopped Yao Ling", "Why haven't you ever stopped her?",
        "*She considers.* “Because she's the only thing that's ever made the springs laugh.” *She sips.* “Since my mother's day, disciples have tiptoed around my water like a shrine. Then a mushroom wades in singing.” *A fond look.* “I'd sooner stop the rain.”",
        "He asked why. I told him. I'd never put it into words before. The springs laugh.", { trust: 2, affection: 2 }),
      o("villain", "Point out the spring is a sacred site", "That's the Sanctuary's sacred spring. Anyone else would be punished.",
        "“Mm. And they have been.” *Unruffled.* “A sect master's son tried it once. I had him carry water uphill for a month.” *She sips.* “Rules are for people who'd break them for the wrong reasons. Yao Ling breaks them for joy. I've no rule against joy.”",
        "He tested whether I'm fair or just fond. I'm both. He seemed to approve.", { awe: 1, trust: 1 })
    ),
    S(
      "*Shen Lian staggers over with her wine jar and drops onto the bench beside Xuan Ji.* “Matron. Tell the Sovereign what we drink to.” *Xuan Ji gives her a long look.* “We don't discuss what we drink to, Lian.” *Shen Lian grins.* “She's never once let me say it aloud.”",
      o("noble", "Say you don't need to know", "Then don't. Some toasts are private.",
        "*Xuan Ji looks at you over Shen Lian's head, and something in her face eases.* “Mm. Thank you, young man.” *Shen Lian pouts.* “Spoilsport.” *But she pours you a cup anyway, and the three of you drink without a word.*",
        "He let it be private. Lian will sulk. Song Heng would have liked him for that.", { trust: 3, affection: 2 }),
      o("charm", "Guess: to men who couldn't hold their wine", "Let me guess: to men who couldn't hold their wine.",
        "*Shen Lian bursts out laughing. Xuan Ji almost does, catching it in her sleeve.* “…That's not inaccurate.” *Shen Lian:* “Song Heng fell into this exact spring once, Sovereign. Drunk. In his formal robes.” *Xuan Ji, very dryly:* “Lian.” *But she's smiling.*",
        "Song Heng in the spring. In his robes. I'd forgotten. Lian never forgets. Bless her.", { affection: 3, trust: 1 }),
      o("villain", "Ask Shen Lian to say it, since Xuan Ji won't", "Go on, Shen Lian. Say it.",
        "*Shen Lian lifts her jar.* “To the twelve judges who…” *Xuan Ji's hand closes on her wrist, very gently.* “Lian.” *Silence.* *Shen Lian lowers the jar.* *Xuan Ji looks at you, and her eyes are not amused at all.* “Mm. Not today, young man.”",
        "He pushed. Lian nearly said it. I stopped her. I'm not ready to hear those names in daylight.", { awe: 2, trust: -1, affection: -1 })
    ),
    S(
      "*Gu Wen finally wins: Yao Ling emerges, wrapped in his towel, grumbling. Shen Lian dozes. The afternoon goes golden.* *Xuan Ji sets down her cup.* “You know what I like about you, young man? You make my household louder. I had forgotten I liked loud.”",
      o("intimate", "Say you'd make it louder still", "I'd make it louder still, if you let me.",
        "*She raises one eyebrow, very slowly.* “Louder.” *Her lips curve.* “Mm. Careful. I remember every promise poured at this spring since the Sanctuary had a wall.” *She refills your cup, her fingertips brushing yours.* “We'll see.”",
        "Louder. He said it like an invitation. I heard it as one. We'll see, indeed.", { affection: 4 }),
      o("noble", "Tell her she deserves noise and company", "You deserve a loud house. You've kept a quiet one long enough.",
        "*She looks at the spring, at Yao Ling and Gu Wen bickering, at Shen Lian snoring.* “Mm. Long enough.” *She breathes out.* “Three years of silence. Xiu Yin in her tower. Me at my spring.” *She smiles at you.* “Thank you for the noise.”",
        "Three years of quiet. He's ended it. I hadn't noticed how loud the silence was.", { trust: 3, affection: 2 }),
      o("charm", "Offer her a Phoenix Flameberry", "Offer her a Phoenix Flameberry from your sleeve.",
        "*She takes it, bites, and closes her eyes.* “Mm. Hot. Sweet. A scandalous fruit for a widow.” *She licks her thumb, unhurried, watching you.* “You know my tastes, young man. I wonder how.” *She eats the rest very slowly.*",
        "A flameberry. A widow isn't supposed to like them. Too fiery. He knew I do.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "xuanji_t05",
    "The Guest Who Always Says Yes",
    "personal",
    { recruited: false, minAffection: 40 },
    "Xuan Ji confessed she has never refused a guest in two hundred years. You asked her to practice saying no. She found it harder than dying.",
    S(
      "*A delegation from a minor sect has just left the springs with three cartloads of spirit water, a recipe, and one of her best disciples on loan. Xuan Ji waves them off pleasantly, then sits down rather heavily.* “Mm. That's the fourth this month.” *She pours tea.* “I've never refused a guest, young man. Not in two hundred years.”",
      o("noble", "Ask what she wanted to say to them", "What did you want to say to them?",
        "*She considers.* “'The water is for the Sanctuary's orphans, the recipe is mine, and the girl is frightened of you.'” *She sips.* “Instead I said, ‘Of course.’” *A dry laugh.* “I always say 'of course'. It's like a cough.”",
        "He asked what I wanted to say. I knew the exact words. I've known them for decades.", { trust: 3 }),
      o("charm", "Joke that she should refuse him first, for practice", "Refuse me something. For practice.",
        "*She looks at you, amused.* “What are you asking for?” *You ask for a second cup.* *She opens her mouth… and pours it.* “…Mm.” *She stares at the full cup in dismay.* “I can't even refuse tea. It's a disease.”",
        "I couldn't refuse him tea. To be fair, I wanted him to have it. That's no test.", { affection: 3 }),
      o("villain", "Note people have learned to exploit it", "They've learned you never refuse. Every sect in the region is milking you.",
        "*Her cup pauses.* “Milking.” *She sets it down.* “…Yes. I suppose they are.” *A long breath.* “I told myself they needed it. Some of them did.” *Very dry:* “The ones with three cartloads, perhaps not.”",
        "Milked. He put it ugly. It's ugly. I've been letting it be ugly for two hundred years.", { awe: 2, trust: 1 })
    ),
    S(
      "“My mother gave everything away,” *she says.* “So did hers. We're spring-keepers. The water flows out; that's the whole point.” *She looks at the steaming spring.* “Song Heng used to say I tended other people's gardens and let my own go wild.” *Softly:* “He was right. I don't know what my garden even looks like.”",
      o("intimate", "Ask what she'd plant if it were only hers", "If you had a garden that was only yours, what would you plant?",
        "*She lets the question steep, the way she lets a pot, and only lifts the lid when it's ready.* “…Flameberries.” *She laughs, embarrassed.* “Scandalous fruit. Song Heng hated them: too sweet. I never planted them, out of courtesy.” *She looks at you.* “Isn't that silly? A hundred and forty years without my favourite fruit, out of courtesy.”",
        "Flameberries. I said it aloud. I'll plant a whole row. Several rows.", { affection: 4, trust: 2 }),
      o("noble", "Tell her the springs don't need her to drain herself", "The springs refill. You don't. They don't need you to empty yourself to keep flowing.",
        "*She looks at the water for the time a cup takes to cool.* “Mm. The springs refill.” *She sets down her cup.* “I've never thought of myself as something that doesn't.” *Quietly:* “Thank you, young man. That's a very old thing to have to learn.”",
        "I don't refill. I've been draining for two centuries. He saw it in a month.", { trust: 3, affection: 2 }),
      o("villain", "Say generosity is a tax the strong pay to the weak", "Generosity is a tax the strong pay to the weak. You're allowed to stop paying.",
        "*Her eyes narrow, thoughtful.* “A tax.” *She turns the cup.* “I'd always thought of it as a gift.” *Long pause.* “…The weak don't usually come with three carts, though. Mm.”",
        "A tax I never voted for. He's dangerous with words. He's right too often.", { awe: 2, corruption: 1 }),
      o("charm", "[Golden Core] Start with me. My core needs tending.", "Start with me. My Golden Core formed this season, and nobody on Cloudpeak knows how to brew for one.",
        "*She looks at you over the rim of her cup for a long, amused moment.* “A garden that asks to be tended.” *She sets the cup down and lays two fingers on your wrist, listening, the way she listens to a spring.* “Mm. It hums like new water. Too hot, too fast, very proud of itself.” *She is already reaching for a different tea.* “Sit. You'll drink what I give you for a month, young man, and you won't argue.”",
        "He asked me to tend him. Not the Sanctuary. Him. My own garden came to me and sat down at my table.", { affection: 3, trust: 2 }, { req: { realmIndex: 5 } }),
    ),
    S(
      "*A messenger appears at the spring gate: Mu Qingyang, the young hero of the Sanctuary, requests an audience with the Matron next week. On a matter of 'great importance to the Sanctuary's future'.* *Xuan Ji finishes pouring her cup to the rim before she answers, not one drop over.* “Mm,” *she says.* “That will be the Spring Heart.” *She looks at you.* “I've never said no to a guest. Tell me how.”",
      o("noble", "Sit beside her when she does it", "I'll sit beside you when he comes. You won't have to say it alone.",
        "*She lets out a long breath.* “Beside me.” *She sets down her cup very precisely.* “Mm. Then I'll practice. A word a day. ‘No.’ It's a very short word. It ought to be easy.” *Dryly:* “I expect to fail magnificently twice before I manage it.”",
        "He'll sit beside me. For a word I've never said. I'll say it for him. For me.", { trust: 4, affection: 2, righteous: 1 }),
      o("charm", "Teach her: pour him tea and say no pleasantly", "Pour him tea. Smile. Say ‘No.’ Then keep pouring.",
        "*She tries it on you: pours, smiles, says “No,” and keeps pouring until your cup overflows.* *She looks down in dismay, then laughs, delighted.* “Mm! That felt marvelous.” *She wipes the table.* “Again. I need practice.”",
        "I said no and spilled tea and laughed. I've never said no with a smile. It was the best thing.", { affection: 4 }),
      o("villain", "Make him pay so much he regrets asking", "Don't refuse him. Name a price so high he regrets asking.",
        "*She tilts her head.* “A price.” *She considers.* “That isn't refusing.” *A slow smile.* “…It's worse. It's teaching him what a gift costs.” *She sips.* “Mm. I'll consider it. But I'd like to try 'no' first. Just once.”",
        "A price for the Spring Heart. Wicked. Tempting. I want to try the simple thing first.", { awe: 2, corruption: 1 })
    )
  ),

  talk(
    "xuanji_t06",
    "The Boy Who Asked for the Spring",
    "reaction",
    { recruited: false, minChapter: 6, minAffection: 45 },
    "Xuan Ji reflected on what became of Mu Qingyang, the boy she refused, and on how wonderful it was to refuse him.",
    S(
      "*She's laughing softly to herself when you arrive, alone at the spring with a fresh pot.* “Forgive me, young man. I was remembering his face.” *She pours.* “When I said no. He waited for me to soften. I didn't. He bowed three times. I poured him tea.” *She sips, delighted.* “Two hundred years, and I've finally had fun.”",
      o("charm", "Ask her to describe the third bow", "Describe the third bow. In detail.",
        "“Lower than the second. Slower. With a little tremble at the bottom, as though he expected the floor to give him the Spring Heart instead.” *She laughs again.* “Mm. I gave him a second cup of tea. He drank it out of pure confusion.”",
        "I described every bow. He laughed at each one. I haven't laughed this much since the wedding.", { affection: 3 }),
      o("noble", "Tell her you're proud of her", "I'm proud of you. That was hard.",
        "*She stops laughing.* “Proud.” *She looks at her cup.* “Mm. No one's said that to me since my mother died.” *She smiles, smaller and truer.* “It was hard. It was also wonderful. Both at once. I didn't know that was possible.”",
        "Proud of me. At two hundred and thirty. I'll keep that one somewhere warm.", { trust: 3, affection: 2 }),
      o("villain", "Note he'll be back, hungrier", "He'll be back. Refused heroes come back hungrier.",
        "“Mm. I know.” *She sets down her cup.* “Heroes don't hear 'no' as an answer. Only as a delay.” *She looks at you.* “Which is why I'd like to know what you've done with him since.”",
        "He doesn't let me enjoy it long. He's right not to. I'll enjoy it later.", { awe: 2, trust: 1 }),
      o("charm", "[Renown] Ask whether the carts still come", "And the delegations with their carts? Have they stopped coming, now that you say no?",
        "*She laughs into her tea.* “Mm. They still come. But they've changed.” *She sets the cup down.* “Yesterday a sect elder walked up from the valley on foot, carrying his own gift, and asked very nicely whether the springs were under the protection of the Sovereign of Cloudpeak. He'd heard you take tea here.” *Her eyes dance.* “I said I couldn't possibly say. He apologised for troubling me and left with nothing at all.” *She pours you a second cup without asking.* “My mother couldn't teach our guests manners, young man, and neither could I. Your name has done it in a season.” *A pause.* “I'm not sure whether to be grateful or offended. Grateful, I think. I'll be offended later.”",
        "My guests mind their manners now because of his name. I refused the hero on my own. But I won't pretend the quiet isn't lovely.", { affection: 2, awe: 2 },
        { req: { renown: 45 } })
    ),
    S(
      "“The young ones tell me things have changed for Mu Qingyang. His cauldron.” *She pours, slowly.* “Tell me, young man. The springs feed a thousand people. I'd like to know whether they'll keep flowing.”",
      o("noble", "His cauldron's luck went back into the Sanctuary", "The cauldron's stolen fortune went back into the herbs and springs. Your vein is stronger than it's been in a century.",
        "*She puts her hand flat on the stone of the spring's edge, as if feeling for a pulse.* “…It is.” *Her eyes widen.* “I thought I was imagining it. The water's warmer. The lotuses…” *She stops, and laughs, a little wet.* “Mm. You gave it back. All of it.”",
        "The springs are stronger. I thought it was grief making me fanciful. It was him.", { trust: 4, affection: 2, righteous: 2 },
        { req: { flag: "mu_qingyang_released" } }),
      o("villain", "I drank the cauldron. It won't hunger for your spring again", "I drank the cauldron's hunger. Nothing will reach for your Spring Heart again.",
        "*She is very still.* “Drank.” *A long, assessing look.* “Mm. Then the hunger is in you now.” *She pours you tea anyway.* “I'll keep an eye on it, young man. Gently. As I do with everyone who drinks from my springs.”",
        "He swallowed the thing that wanted my springs. I'm grateful. I'm watching. I can be both.", { awe: 3, corruption: 1 },
        { req: { flag: "mu_qingyang_harvested" } }),
      o("charm", "He brews for Cloudpeak. He'll ask you nicely now", "He brews for Cloudpeak now. If he ever asks for your spring again, he'll ask me first.",
        "*She raises an eyebrow.* “You've made yourself the gatekeeper of my springs.” *A slow smile.* “Presumptuous.” *She sips.* “Mm. I find I don't mind. Gatekeeping is tiring. You may have the job.”",
        "He's put himself between my springs and the hero. Uninvited. I'd be angry if I weren't relieved.", { affection: 2, awe: 2 },
        { req: { flag: "mu_qingyang_exploited" } }),
      o("noble", "Ask what she'd like to have happened", "What would you have wanted for him?",
        "“For him to ask what his gifts cost.” *Simply.* “I'd have given him tea and the answer.” *She sighs.* “He never asked. They never do.”",
        "He asked my wish first. Always. The Script never asks anyone.", { trust: 2 })
    ),
    S(
      "*She sets the pot down and looks at the spring for the length of a slow pour.* “I'm going to say something I've never said, young man. I'd like the Spring Heart to stay mine. Not given. Not lent. Mine, as long as I live.” *She looks at you.* “Is that selfish?”",
      o("noble", "No. It's two hundred years overdue", "It's not selfish. It's two hundred years overdue.",
        "*She closes her eyes.* “Overdue.” *She breathes the word out with the steam.* “Mm. Song Heng would agree. He'd say 'finally', and kiss me on the forehead, and go back to his arrays.” *She opens her eyes.* “Thank you for saying it in his stead.”",
        "Overdue. He gave me permission I didn't know I needed. From him, it doesn't feel like permission. It feels like agreement.", { trust: 3, affection: 3 }),
      o("intimate", "Tell her you'd like to be one of the things she keeps", "Keep the springs. And if you're keeping things now, keep me too.",
        "*She turns to you slowly, and her smile is very old and very warm and a little wicked.* “Keep you.” *She lets the words steep.* “Mm. That's a forward request, young man.” *She reaches over and lays her palm against your cheek.* “I'll consider it. Thoroughly.”",
        "Keep him. He asked to be kept. I've been asked to give things all my life. Never to keep.", { affection: 4 }),
      o("villain", "Selfish is how the strong survive", "It's selfish. Good. Selfishness is how the strong survive the Script.",
        "“Mm.” *She considers it without offense.* “Then I'll be strong. A little. In small doses.” *A dry smile.* “I'll start with the Spring Heart. Next, perhaps, the good tea.”",
        "Selfish. He says it like a virtue. I'll try it on. Like a new robe. See if it fits.", { awe: 2, corruption: 1 })
    )
  ),

  talk(
    "xuanji_t07",
    "The Sealed Letter",
    "personal",
    { recruited: false, minAffection: 55 },
    "Xuan Ji showed you the letter Song Heng left her, still sealed after three years. What you advised will shape the night she finally reads it.",
    S(
      "*Late evening at the spring. Xuan Ji draws a letter from her sleeve: old paper, a wax seal pressed with a formation sigil, the edges soft from three years of handling.* “He left it on the desk the morning they took him.” *She turns it over.* “I've carried it every day. I've never been able to open it.”",
      o("noble", "Ask what she's afraid it says", "What are you afraid it says?",
        "*She considers for a second steeping.* “That he was afraid.” *Quietly:* “He never was, in two hundred years. If he was afraid at the end… if he wrote it down…” *She stops.* “Mm. Or that he says goodbye. I'd rather he hadn't.”",
        "Afraid of his fear. Afraid of his goodbye. I said both out loud. They're smaller now.", { trust: 3, affection: 2 }),
      o("intimate", "Hold her hand, and the letter, together", "Close your hand over hers, letter and all, and say nothing.",
        "*She lets you.* *For a long while you sit like that, her fingers and yours around the seal.* “…Mm. It's warm,” *she says, surprised.* “It's always cold. Even in my sleeve.” *She doesn't let go.*",
        "His hand on mine, on the letter. It was warm. For the first time, it was warm.", { affection: 4, trust: 2 }),
      o("villain", "Ask whether the Alliance knows it exists", "Do the Righteous Alliance know he left a letter?",
        "*Her hand closes on it.* “…No.” *She looks at you sharply.* “You think it says something they'd want.” *Her thumb runs once along the soft edge of the paper, the way it has every day for three years.* “Mm. Perhaps it does. Perhaps that's why I've never opened it. I didn't want to have to hide it.”",
        "He thinks of the letter as evidence. It might be. I hate that he might be right.", { awe: 2, trust: 1 })
    ),
    S(
      "“Xiu Yin says he'd read one line of the Script.” *She traces the seal.* “If he wrote what it was… if this tells me how I'm meant to die…” *She puts the letter back in her sleeve.* “I'm two hundred and thirty, young man. I've been brave about a great many things. Not this.”",
      o("noble", "Tell her she already knows the line, and has refused it", "You already know the line. The Spring Heart, the quiet grave. And you've already refused it.",
        "*She's silent.* “…I have, haven't I.” *She touches her sleeve.* “I said no to the hero. The story's already broken.” *A slow, wondering breath.* “Then whatever he wrote can't frighten me with my own ending. It's not my ending any more.”",
        "Not my ending any more. I refused it. I keep forgetting I'm allowed to have done that.", { trust: 4, affection: 2, righteous: 1 }),
      o("charm", "Suggest it might just be a grocery list", "It might be a grocery list. Three years of dread over 'buy more ink'.",
        "*She laughs: surprised, warm.* “He'd do that. He absolutely would.” *She wipes her eye.* “‘Buy ink, the good kind. Tell Ji the formation on the east wall is crooked.’” *Softly:* “Mm. I'd like that, actually. I'd like it to be that.”",
        "A grocery list. I laughed about his last letter. He'd have laughed too. That's the right way to hold it.", { affection: 3, trust: 1 }),
      o("villain", "Say fear of the past is the Script's last leash", "Fear of what's in that letter is the last leash the Script has on you.",
        "*She sets her cup down.* “A leash.” *She looks at the spring.* “Mm. I don't like being on a leash. I never have.” *Her jaw sets very slightly.* “Not even a leash made of my husband's handwriting.”",
        "A leash. He's right. I'll cut it. Not tonight. Soon.", { awe: 2, corruption: 1 })
    ),
    S(
      "*She takes the letter out once more and holds it up to the lantern light.* “I'll ask you plainly, young man, because you seem to know when things should happen. Should I open it now? Or wait until I'm ready?”",
      o("noble", "Open it soon, with lotus incense and company", "Soon. Not alone. Choose a night, burn lotus incense, and let me sit with you while you read it.",
        "*She lowers the letter.* “With incense. With company.” *She nods slowly.* “Mm. He liked lotus incense. Said it smelled like the springs in spring.” *She tucks it away.* “A night soon. You'll sit with me. You'll stay while I read.”",
        "A night soon. Not alone. I can do it if he's beside me. I know I can.", { trust: 4, affection: 3 },
        { setFlag: "xuanji_letter_urged" }),
      o("intimate", "Wait until she's ready. You'll wait with her", "Wait until you're ready. However long. I'll wait with you.",
        "*She lets the silence steep, as she lets tea steep, exactly as long as it needs, and her eyes fill.* “However long.” *She tucks the letter back into her sleeve.* “Mm. Young man, you have no idea how long I can wait.” *A wet smile.* “Then again, perhaps you do. You've the patience of something much older than you look.”",
        "However long. He'd wait. Whatever he's waited for before, he's waited longer than I've been alive. I don't have to rush.", { affection: 4, trust: 2 },
        { setFlag: "xuanji_letter_waited" }),
      o("villain", "Open it now. Fear only grows in the dark", "Now. Here. Fear only grows in the dark.",
        "*Her fingers close on the seal.* *For a long moment she seems about to break it.* *Then she lowers it.* “…Not tonight.” *A shaky breath.* “But closer. Mm. I got my thumb under the wax. That's three years' progress in one evening.”",
        "My thumb was under the seal. He pushed me there. I'll go the rest of the way. Soon.", { awe: 2, trust: 1 },
        { setFlag: "xuanji_letter_urged" })
    )
  ),

  talk(
    "xuanji_t08",
    "White Robes at the Gate",
    "reaction",
    { recruited: false, minQuestStage: 3, minAffection: 65 },
    "The Righteous Alliance came again in white, with the same judges and the same verdict. They left differently. Xuan Ji asked what to do with the ones who fled.",
    S(
      "*The day after the envoys withdrew. Xuan Ji sits at the spring gate where she stood beside you, a fresh pot untouched.* “I've stood at this gate every morning for three years,” *she says, her voice steady.* “This is the first morning it's only a gate.” *She finally pours.* “I'd like to talk about the judges, young man. Four of the twelve were among the envoys.”",
      o("noble", "Ask how she's holding up", "First, how are you?",
        "*She pauses, pot in hand.* “Mm. I slept. All night. First time in three years.” *She sets the pot down.* “I woke and forgot, for a moment, that he's gone. That was cruel and wonderful.” *She looks at you.* “Thank you for asking before the judges.”",
        "He asked about me first. Before the strategy. Before the names. Me.", { trust: 3, affection: 2 }),
      o("villain", "Say you have the four names", "I know which four. They're lodged at an inn in Cinnabar Pill Valley.",
        "*Her cup stops.* “…You know where they are.” *A long silence.* “Mm. Of course you do.” *She sets the cup down very gently.* “I've known their names for three years. I've never known their addresses. That's a different kind of knowledge.”",
        "He knows where they sleep. I've imagined that for three years. Now it's real and I don't know what to do with my hands.", { awe: 3, corruption: 1 }),
      o("intimate", "Take her hand; it's still shaking", "Take her hand. It's still shaking, a little.",
        "*She looks down at your fingers around hers.* “Mm. It's been shaking since yesterday. I hoped no one would notice.” *She doesn't take it back.* “Steady at every funeral I ever poured for, and one afternoon at a gate undoes them. How very undignified.”",
        "He noticed my hand. I'd forgotten what it's like to have someone notice my hand.", { affection: 4, trust: 2 })
    ),
    S(
      "“They called him demonic.” *Her voice stays soft, but every word is set like a stone.* “They called my springs 'reparation'. They came with the same verdict and expected me to sign it.” *She looks at you.* “Two hundred years I've given people what they asked. I'd like, just once, to give someone what they deserve.”",
      o("noble", "What they deserve is the truth, in public", "What they deserve is the truth, in public. Xiu Yin can prove Song Heng read the Script. Make them hear it.",
        "*She turns her cup a quarter turn on its saucer, then another, until the glaze crack faces her.* “In public.” *She lets go of the cup.* “Xiu Yin speaking. In front of them.” *Her eyes fill slowly.* “Mm. That's not vengeance, young man. That's better. That's a verdict overturned.”",
        "Not revenge. A verdict overturned. Song Heng would choose that. He was always more patient than me.", { trust: 4, affection: 2, righteous: 3 }),
      o("villain", "What they deserve is to learn fear", "What they deserve is to wake every night afraid, as you have for three years.",
        "*She looks at you for a long, still moment.* “Afraid.” *She pours tea, exactly to the rim, and doesn't drink it.* “Mm. I could do that. I know their wives. Their disciples. Their debts.” *Quietly:* “Pour for a man's wife long enough and she tells you where he keeps his debts.”",
        "I could make them afraid. I know exactly how. I've known for years. I never let myself think it.", { awe: 3, corruption: 3, demon: 1 }),
      o("charm", "Suggest she send them her tea", "Send each of them a pot of your tea. With a note: ‘I remember.’",
        "*She laughs: short, sharp, delighted.* “A pot of tea and two words.” *She considers it.* “Mm. They'd never sleep again. They'd wonder every night if it was poisoned.” *A slow smile.* “It wouldn't be. That's the beauty of it.”",
        "Tea and two words. Wicked and harmless. The best kind of revenge for a woman my age.", { affection: 3, awe: 1 })
    ),
    S(
      "*She sets down her cup and folds her hands.* “Here's my choice, young man. I can let them go, back to their Alliance, frightened and diminished. Or I can let you do whatever it is you'd do to four men who killed my husband.” *She looks straight at you.* “I'd like your counsel before I decide.”",
      o("noble", "Let them go; their verdict will be overturned", "Let them go. Their verdict will be overturned before the whole Sanctuary. That will follow them longer than any knife.",
        "*She breathes out, long and slow.* “Longer than any knife.” *She nods.* “Mm. Yes. Let them carry it.” *She pours fresh tea for you both.* “Song Heng would have said exactly that. I'd have argued with him all night and agreed at dawn.”",
        "I let them go. Song Heng would be proud. I'm proud. I'm also a little disappointed. Both is fine.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "xuanji_judges_spared" }),
      o("villain", "Let me humble them. Quietly, completely", "Let me take care of them. Quietly. They'll keep their lives. Nothing else.",
        "*She turns her cup and lets the moment brew.* “Nothing else.” *She looks at the spring.* “Mm.” *Very softly:* “Yes.” *She doesn't ask what you'll do. She pours your tea with perfectly steady hands.* “Don't tell me the details, young man. Tell me when it's done.”",
        "I said yes. I'll never ask what he did. I'll sleep well. I'm not sure what that says about the kindly matron of the springs.", { awe: 4, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "xuanji_judges_humbled" }),
      o("intimate", "It's your choice. I'll carry out either", "It's yours to choose. Whichever you choose, I'll carry it out, and you'll never be alone with it.",
        "*She looks at you with very old, very soft eyes.* “Never alone with it.” *She sets her hand over yours.* “Then I choose to wait. To see what Xiu Yin can do with the truth first.” *A small smile.* “I'm good at waiting. You've taught me I'm also good at choosing.”",
        "He'd carry either for me. That made it possible to choose the gentle one. Strange how that works.", { affection: 3, trust: 3 },
        { setFlag: "xuanji_judges_spared" })
    )
  ),

  talk(
    "xuanji_t09",
    "Reheated",
    "romance",
    { recruited: false, minAffection: 75, minQuestStage: 3, minMilestones: 4 },
    "Xuan Ji invited you back to the Cloudpeak spring, and this time she left every lantern lit. She has decided she is too old to be shy about being seen.",
    S(
      "*A folded note left beside your teacup, in an unhurried, elegant hand: 'The spring is very warm tonight. I made sure, again. Come after supper, young man. I'm leaving the lanterns lit this time. Bring nothing. Don't knock; springs don't have doors.'*",
      o("charm", "Bring a Crimson Blood Orchid anyway", "Bring a single Crimson Blood Orchid, despite the instructions.",
        "*She's already in the water, lantern-light gilding the steam. She takes the orchid and tucks it behind her ear.* “A midnight flower. A scheming flower.” *A slow, amused smile.* “I told you to bring nothing, young man. You disobeyed. I find I like that in you.”",
        "He brought the orchid. The scandalous one. I'm due one scandal per century. He seems to know.", { affection: 3, awe: 1 }),
      o("noble", "Come exactly as asked: empty-handed, after the lanterns", "Come as asked: after the last lantern, bringing nothing at all.",
        "*She's waiting in the warm water, her hair loose again, a thing that, these days, only you are allowed to see.* “You came with nothing.” *Her smile is very soft.* “Good. Tonight I'd like to be the only thing you're holding.”",
        "He followed my note to the letter. Patriarchs, envoys, my own husband: not one of them ever did exactly what I asked.", { trust: 2, affection: 3 }),
      o("intimate", "Arrive early, to find her already waiting", "Arrive early, before the last lantern has gone out.",
        "*She's sitting on the spring's edge, feet in the water, and turns at your step.* “Early.” *A slow, delighted look.* “Mm. Impatient, young man? At your age?” *She draws her robe aside on the warm stone to make room.* “Sit. Last time I put out every lantern but one. Tonight they all stay lit. I've decided I'm far too old to be shy about being seen.”",
        "He came early. I like a man who comes early to a widow's spring. I like it a great deal.", { affection: 4 })
    ),
    S(
      "*Every lantern still burns, and the steam glows gold.* “The last time, I asked you very nicely,” *she says, amused.* “I was rather proud of how nicely. Tonight I'm not asking at all. At my age a woman is allowed to assume.” *She catches your sash from the water without even looking, and it comes undone as if it had been waiting to.*",
      o("intimate", "Let her draw you down into the heat", "Let her draw you down into the warm water.",
        "*She pulls you in by the open robe, laughing low against your ear.* “There.” *Her hands are warm and unhurried and very certain.* “Last time I showed you what patience is good for. Tonight I'd like to find out what an old woman can still learn from a young man.” *A nip at your ear.* “Don't disappoint me.”",
        "I taught him patience on the last night. Tonight I didn't want to be patient at all. How undignified. How lovely.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Tell her she undid that sash suspiciously fast", "You undid that sash suspiciously fast.",
        "“Practice, young man. I've had a good deal more of it lately.” *Utterly unembarrassed.* “You were very good last time, and I promised to show you things if you were very good. I keep my promises.” *She tugs you into the water by the open robe.* “Mm. Here's the next one.”",
        "He teased. I answered. He came in anyway. I'm going to make him very glad he did, again.", { affection: 4, awe: 1 }),
      o("noble", "Ask whether she's certain, for Song Heng's sake", "Are you sure? I'll wait as long as you need.",
        "*She stills, water lapping at her shoulders.* “For Song Heng's sake.” *She smiles, sad and warm and not at all uncertain.* “He told me to live loudly. I've read it now. In his hand.” *She reaches for you.* “I was sure the first night. I'm surer now. Come here.”",
        "He asked. For Song Heng. Then I had to tell him I'm sure, and saying it made it truer.", { trust: 4, affection: 3 },
        { req: { flag: "bond_xuanji_complete" } })
    ),
    S(
      "*She settles against you in the heat, unhurried, and says something low and specific that would make Shen Lian ask for notes.* *Then, very softly, against your mouth:* “Tell me something true. Not sweet. True. I've had a great deal of sweet in my life.”",
      o("intimate", "‘You let the tea go cold for me.’", "You let the tea go cold for me. I saw. I've been waiting for that since the first pot.",
        "*She laughs against your mouth, and it turns into a gasp.* “I did, didn't I.” *Her hands tighten.* “Mm. Then you owe me your age, young man. Tell me later. Much later.” *The last of the steam closes over everything.*",
        "Live loudly. I was louder than last time. The cranes have given up on the terrace entirely.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true, req: { flag: "xuanji_age_kept" } }),
      o("noble", "‘All my years, and never wanted anyone more.’", "I'm a great deal older than I look, and in all those years I've never wanted anyone more than this.",
        "*She stills, then smiles slowly: the most wicked, delighted smile you've ever seen on her face.* “Never. In all those years you won't number for me.” *She pulls you closer.* “Mm. Then I'd better make it worth the wait.” *The steam swallows the rest.*",
        "All the years he hides from me, and never more. I've been given compliments by emperors. That one I'll keep.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "'You're the best scandal I'll ever cause.'", "You're the best scandal I'll ever cause.",
        "*She laughs, low and pleased, and bites your lower lip, gently, deliberately.* “One scandal per century, young man. Make it count.” *You do your best. The spring takes care of the rest.*",
        "One scandal per century. This century's is being spent very thoroughly. Worth every year I waited.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "xuanji_t10",
    "One Scandal Per Century",
    "romance",
    { recruited: false, minAffection: 85, minQuestStage: 4 },
    "Tomorrow Xuan Ji will come to the Crimson-Jade Inner Pavilion in lotus-embroidered silk. Tonight, at the spring, she decided to live loudly.",
    S(
      "*She sits across from you at the spring with a pot of tea brewed exactly long enough, and a sheet of paper with the Inner Pavilion's ranks written on it in her neat hand.* “Imperial Concubine,” *she reads aloud, tasting it.* “At my age. The whole Sanctuary will talk for a century, and my granddaughter will pretend she isn't listening.” *She sets the paper down.* “I'd like your honest opinion, young man. Is it absurd?”",
      o("noble", "No. It's exactly right", "No. It's exactly right. You've given everyone everything for two centuries. Take something.",
        "*She sips her tea for a long while.* “Take something.” *She sets down the cup.* “Mm. Song Heng would say 'finally.' He'd say it in that tone. You know the one; you've used it.” *She smiles.* “Then I'll take it. Gladly.”",
        "Take something. The spring-keeper of the Sanctuary, taking a title and a man. Live loudly, indeed.", { trust: 3, affection: 3 }),
      o("charm", "Say it's absurd, and that's the point", "It's completely absurd. That's why it's perfect.",
        "*She laughs, delighted.* “Absurd.” *She tops up your cup.* “Mm. Then let's be absurd together. The young ones will gossip for a decade.” *A wicked glint.* “I'll enjoy every word.”",
        "Absurd. He's right. I haven't been absurd since the night I married. I'd forgotten how good it feels.", { affection: 4 }),
      o("villain", "Point out rank protects her springs politically", "It's not absurd. An Imperial Concubine of Cloudpeak can't have her springs seized by any Alliance.",
        "“Mm. Practical.” *She raises one eyebrow.* “You'd make me your concubine for political protection.” *A slow, amused smile.* “How romantic, young man. I accept the protection. I'll take the romance separately, if you have any left.”",
        "He gave me the political reason. I made him give me the other one too. He did. Eventually.", { awe: 2, affection: 1 })
    ),
    S(
      "*She sets down her cup and looks at you, once, slowly, the way she did on the first day.* “On the first day I said you'd tell me your age eventually. Over my tea.” *She folds her hands.* “Everyone does. Before I take any title, young man, I'd like to know who I'm taking it from.”",
      o("noble", "Tell her the part you can: older than he looks", "Older than you'd believe, and younger tonight than I've felt in a long while. The number I'll give you the day saying it won't bring Heaven to your springs.",
        "*She doesn't flinch.* *She pours you another cup, exactly to the rim.* “Older than I'd believe.” *She says it carefully, as though returning something lost.* “Mm. Then I'll keep a pot warm for the day you can say the rest. Someone should be waiting with tea.”",
        "Older than I'd believe. Not a number. A truth with the lid still on. Everyone tells me eventually. He's begun.", { trust: 4, affection: 3, awe: 3 },
        { req: { flag: "xuanji_age_kept" } }),
      o("intimate", "Remind her she already knows", "You already know the part that matters. I told you over your tea. You laughed and said you were a girl.",
        "*She smiles, slow and very fond.* “I did. I am.” *She reaches over and takes your hand.* “I only wanted to hear you say it again, before the ceremony. A girl likes to be sure.”",
        "He remembered I laughed. I laughed because it was the happiest thing I'd heard in three years.", { affection: 4, trust: 2 },
        { req: { flag: "xuanji_age_told" } }),
      o("charm", "Old enough to know better, young enough not to care", "Old enough to know better. Young enough not to care.",
        "*She laughs.* “That's not a number, young man.” *She sips, considering.* “Mm. It's a good answer, though. Better than a number.” *She sets down her cup.* “I'll get the number out of you eventually. Over my tea.”",
        "He dodged again. I'll keep guessing. Forever, now. I've time.", { affection: 3 })
    ),
    S(
      "*She lifts the robe she'll wear tomorrow from its wrappings: emerald silk, embroidered along the hem with lotuses she grew herself. Song Heng's jade ring hangs on a chain at her throat.* “Tomorrow you'll tie the ribbon, and the young concubines will go quiet. I intend to enjoy that very much.” *She folds the silk away with care.* “Tonight, say something to me, young man. Something worthy of a scandal. I'd like to know you can manage it before you have to do it in front of everyone.”",
      o("intimate", "‘Live loudly. Starting now.’", "Live loudly. Starting now. With me.",
        "*Her eyes fill, and then she laughs, out loud, loud enough to send the cranes off the terrace.* “Live loudly,” *she repeats.* “Mm. The old fool would be appalled. He'd also be proud.” *She kisses you, unhurried and thorough, with no one to see but the steam.* “Again tomorrow, please. In front of all of them.”",
        "Song Heng, my dear, tomorrow I do something you'd have pretended to disapprove of. I've started tonight.", { affection: 4, trust: 4, awe: 3, jealousy: -4 }),
      o("charm", "'You're the best scandal of all my years.'", "You're the best scandal of all my years. Every one of them, and there are more than you think.",
        "*Xuan Ji only smiles, slow and radiant.* “All those years you won't count for me, and I'm the best.” *She pats your cheek.* “Mm. Save that line for tomorrow, young man. I want the young concubines to hear it and gasp. I'll have my answer ready.”",
        "The best of all his years, however many he's hiding. Better than any compliment an emperor's envoy ever poured into my tea.", { affection: 4, trust: 3, awe: 2, jealousy: -4 }),
      o("noble", "‘Imperial Concubine Xuan Ji, who refused a hero.’", "Imperial Concubine Xuan Ji. Who refused a hero, and kept her springs.",
        "*She closes her eyes, as if tasting the title.* “Who refused.” *She opens them, shining.* “Mm. Put that on my seal. The young ones should know it can be done.”",
        "Who refused. That's my title, really. The rest is ribbon.", { affection: 4, trust: 4, jealousy: -4, righteous: 2 },
        { req: { flag: "xuanji_judges_spared" } }),
      o("villain", "‘And the four judges sent their congratulations.’", "Lean close: the four judges sent their congratulations. Very sincerely.",
        "*Her smile doesn't change at all, but her hand tightens on yours.* “Did they.” *She lets out a long, satisfied breath.* “Mm. How gracious of them.” *She lifts your hand and kisses your knuckles, slowly.* “I'll write back. In my best hand. After the ceremony.”",
        "They sent congratulations. I'll never ask what it cost them. I'll sleep beautifully.", { affection: 3, trust: 3, awe: 3, corruption: 2, jealousy: -4 },
        { req: { flag: "xuanji_judges_humbled" } })
    )
  ),
];

// =============================================================================================
// QIN SHUANG — thunder-sabre duellist; loud, proud, reluctant slow burn
// Branches: qinshuang_tally_kept / qinshuang_tally_new (t01) · qinshuang_duel_mercy /
// qinshuang_duel_crush (t08). Reads the Qin Haoran flags.
// =============================================================================================

const qinshuang: CompanionTalk[] = [
  talk(
    "qinshuang_t01",
    "Forty-One",
    "personal",
    { minChapter: 6 },
    "Qin Shuang showed you the notebook where she has recorded every 'accident' that cost her a duel. You decided together what it's for now.",
    S(
      "*She drops a battered notebook on the arena bench beside you hard enough to bounce.* “There. Forty-one duels against Haoran. Forty-one losses.” *She stands over you, arms crossed, glaring.* “You said none of them were mine. Read it. Then tell me again. To my face.”",
      o("noble", "Read every entry carefully, aloud", "Read every entry aloud, slowly, without skipping.",
        "*“Duel nine: ice cracked under left foot. Duel twenty: sabre snapped at the guard. Duel thirty-three: gust of wind. Indoors.”* *By the end she's sitting beside you, staring at the arena sand.* “…Indoors,” *she mutters.* “I wrote 'indoors' and never thought about it. Why didn't I think about it?”",
        "He read all of it. Out loud. Every stupid gust and bootlace. It sounded different in his voice. It sounded like evidence.", { trust: 3, affection: 1 }),
      o("charm", "Say her handwriting is terrible", "Your handwriting is atrocious. Duel twelve says you lost to a 'dandelion'.",
        "“BANDOLIER.” *She snatches the notebook.* “His bandolier caught my sabre. Not a…” *She looks.* “…That does look like dandelion.” *She glares at you, ears red.* “Don't laugh! Stop laughing! That doesn't count!”",
        "He laughed at my notebook. I wanted to hit him. I wanted to laugh too. I did both.", { affection: 3 }),
      o("villain", "Note that she kept score, but Heaven cheated", "You kept score. Heaven cheated forty-one times. That's not losing; that's being robbed.",
        "*For once, Qin Shuang doesn't want a rematch.* “Robbed.” *Her hand tightens on her sabre hilt.* “Fourteen years they called me the whetstone. Sharpening their hero.” *Low, dangerous:* “I want it back. Every one.”",
        "Robbed. Not beaten. Robbed. I've been angry at myself for fourteen years. Now I know who to be angry at.", { awe: 2, corruption: 1 }),
      o("charm", "[Ruoxi's letter] Ask whether she came to lose in person", "Bai Ruoxi sent you four characters. Did you come to lose in person?",
        "*She goes red from the collar up.* “*She* sent that? It wasn't signed.” *She snatches the notebook back.* “...Nobody else writes 'lose' like a sword cut. I knew. I burned it. I kept the ash.” *She glares.* “I came for Haoran's notebook. I am staying to settle the draw. Don't you dare tell her.”",
        "Come lose in person. I've read it a hundred times. She wrote it in her duelling hand. She wanted me to know it was her.", { affection: 3, awe: 1 }, { req: { flag: "ruoxi_invited_qinshuang" } })
    ),
    S(
      "“You say Heaven leans on the fight.” *She scowls at the sky like it owes her money.* “How? I've never felt anything. Just… slip, crack, gust. Bad luck.” *She jabs a finger at you.* “And don't say 'it's complicated'. Elders say that when they don't know.”",
      o("noble", "Explain plainly: it bends small things", "It bends small things. A loose stone, a flaw in steel, a breath of wind. Never the big things. Small ones are cheaper.",
        "*She thinks hard, frowning.* “Cheaper.” *Slowly:* “So it's lazy.” *She brightens with sudden fury.* “Heaven's lazy! It cheats like a tavern drunk! A loose stone!” *She kicks the arena wall.* “I lost forty-one times to laziness!”",
        "Heaven cheats cheap. I can fight cheap. I grew up fighting cheap.", { trust: 3, affection: 1 }),
      o("charm", "Offer to show her, with a pebble", "Let me show you. Stand there. Watch the pebble by your foot.",
        "*She stands, sabre ready, suspicious.* *You nudge the pebble with qi just as she shifts weight. Her foot slides.* *She catches herself and rounds on you.* “YOU did that!” *Then it lands.* “…Oh. Like that. Exactly like that.” *She stares at the pebble.* “Do it again. Slower.”",
        "He showed me with a pebble. A pebble! Forty-one losses and it's a pebble.", { affection: 2, awe: 2 }),
      o("villain", "Say she'll only feel it when she stops trusting luck", "You'll feel it when you stop believing in luck at all. Every slip is an enemy move.",
        "*Her jaw sets.* “No such thing as luck.” *She grips her sabre.* “Every slip is an attack.” *A slow, fierce grin.* “That's… actually, that's easy. I'm good at attacks.”",
        "No luck. Only attacks. I can parry attacks. I can't parry luck.", { awe: 2, trust: 1 })
    ),
    S(
      "*She picks up the notebook and turns it over in her calloused hands.* “So what do I do with this? Burn it?” *She doesn't sound sure.* “I've carried it since I was nine.”",
      o("noble", "Keep it. It's the evidence that you were right", "Keep it. It's fourteen years of proof that you were right and they were wrong.",
        "*She looks at the battered cover for a whole storm’s worth.* “Evidence.” *She tucks it into her armour, over her heart.* “…Fine. I'll keep it. And one day I'll read it out loud to the whole clan.” *A fierce grin.* “Every 'indoors'.”",
        "Evidence. Not a list of failures. Evidence. I'll keep it till I'm old.", { trust: 4, affection: 2, righteous: 1 },
        { setFlag: "qinshuang_tally_kept" }),
      o("charm", "Start a new tally: of fights against me", "Start a new one. Duels against me. Honest ones.",
        "*She stares at you.* “Against you.” *A slow, dangerous grin spreads.* “You're on.” *She tears a clean page from the back, writes 'THE RIVAL' at the top, and a single tally mark.* “That's for the gate arch. You won. It still doesn't count.”",
        "A new tally. His name at the top. I'm going to fill a hundred pages. I'm going to win one.", { affection: 3, awe: 1 },
        { setFlag: "qinshuang_tally_new" }),
      o("villain", "Burn it, and promise forty-one victories back", "Burn it. Then go collect forty-one victories from your cousin.",
        "*She holds it over the brazier for forty-one heartbeats.* *Then she pulls it back.* “…No. Not yet.” *She grips it hard.* “I'll burn it the day I win the forty-second. In front of him.” *Her eyes are blazing.* “Then I'll start on the other forty.”",
        "I'll burn it in front of him. Then I'll take everything back. Everything.", { awe: 2, corruption: 2 },
        { setFlag: "qinshuang_tally_kept" })
    )
  ),

  talk(
    "qinshuang_t02",
    "Heaven's Mistake",
    "personal",
    { minAffection: 25 },
    "Qin Shuang told you about the day she was struck by astral thunder at seven. She didn't show you the scar. Not yet.",
    S(
      "*Thunderclouds over the Celestial Martial Arena. Everyone else has gone inside. Qin Shuang stands in the middle of the sand, face turned up, sabre crackling.* “Storm's coming,” *she says without looking at you.* “Best part of the day. Don't tell me to come in.”",
      o("charm", "Stand beside her in the rain instead", "Walk out into the sand and stand beside her, face up to the clouds.",
        "*She glances at you sidelong, startled.* “You'll get soaked.” *You do.* *She snorts, then (grudgingly) shifts so her shoulder almost touches yours.* “Fine. Stay. But if lightning hits you it's your fault.”",
        "He came out into the storm. Nobody comes out into the storm with me.", { affection: 3 }),
      o("noble", "Ask why she loves storms", "Why the storms?",
        "“Because they don't care who you are.” *Rain drips off her nose.* “Haoran's luck doesn't work in a storm. Nobody's does. Everyone's equal when the sky's angry.” *She grins, fierce.* “I'm good when everyone's equal.”",
        "He asked why. Not 'you'll catch cold'. Why. I told him. Huh.", { trust: 3 }),
      o("villain", "Note storms can be used, like anything", "Storms are tools. Ask your sabre; it's been drinking that thunder for years.",
        "*She looks down at her blade, crackling.* “…It has.” *She swings it in a slow arc; lightning trails behind.* “Never thought of it as using the storm. Thought it was the other way round.”",
        "Using the storm. Not being used by it. He keeps flipping things over. Annoying. Useful.", { awe: 2, trust: 1 })
    ),
    S(
      "*The first thunder rolls.* “I was seven,” *she says abruptly.* “Astral thunder. Hit the practice yard. Hit me.” *Rain on her face.* “Healers said I'd die. I didn't. Woke up with a sabre arm no elder could match.” *A pause.* “And a scar. Haoran called it 'Heaven's mistake'.”",
      o("noble", "Say Heaven doesn't make mistakes; it got scared", "Heaven doesn't make mistakes. It got scared of what it made.",
        "*She turns to stare at you.* “Scared.” *Lightning flickers.* “Of me?” *A disbelieving laugh, then a long silence.* “…Fourteen years, I thought I was the mistake. Not the…” *She stops, jaw working.* “Say it again.”",
        "Not Heaven's mistake. Heaven's fear. I'm going to carve that on my sabre.", { trust: 3, affection: 2 }),
      o("intimate", "Ask if it still hurts", "Does it still hurt?",
        "*She looks at you the way she looks at a storm coming in over the ice.* “In storms.” *Her hand goes, unconsciously, to the back of her neck.* “Like the lightning's saying hello.” *She drops her hand fast.* “Doesn't matter. I like storms. I said.”",
        "He asked if it hurts. Nobody asks that. They ask what it looks like.", { affection: 3, trust: 2 }),
      o("charm", "Call Haoran a fool with no eye for art", "Haoran's a fool with no eye for art. Lightning doesn't make mistakes. It makes signatures.",
        "*She blinks, rain streaming.* “Signatures.” *A slow, incredulous grin.* “Heaven signed me?” *She laughs out loud, into the thunder.* “Then I'm a masterpiece! Ha! Take that, Haoran!”",
        "A signature. I'm Heaven's signature. Haoran's going to hate that. I'm going to say it every time I see him.", { affection: 3, awe: 1 })
    ),
    S(
      "*The rain is heavy now. She doesn't move.* “Everyone stares at it. So I don't show anyone.” *She looks at you, then away, scarlet even in the cold.* “…Don't ask to see it. I'm not… I'm not showing you. Not yet.”",
      o("noble", "Tell her you'll never ask", "I won't ask. If you ever want to show me, you'll choose when.",
        "*Her shoulders come down a fraction.* “…Choose when.” *She nods, once, fierce.* “Good. Fine. That's… good.” *She turns her face back to the storm.* “You're annoying, you know that?” *It doesn't sound like an insult at all.*",
        "He won't ask. I'll have to decide. That's so much worse. That's so much better.", { trust: 4, affection: 2 }),
      o("charm", "Say 'not yet' is a promise", "'Not yet' sounds like a promise to me.",
        "“It's NOT a promise!” *She rounds on you, sabre crackling.* “It's a… a tactical delay!” *She stalks off toward the bunkhouse, then stops at the edge of the arena.* “…Maybe a promise,” *she mutters, without turning.* “Shut up.”",
        "Not yet. I said not yet. He heard it as a promise. It is one. I hate him. I don't.", { affection: 4 }),
      o("villain", "Say a scar shown is a weakness revealed", "Wise. A scar shown is a weakness revealed. Keep it covered.",
        "*She frowns.* “It's not a weakness.” *She grips her sabre.* “It's where my strength came from.” *A pause.* “…But yeah. People would aim for it. Huh.” *She pulls her collar higher.*",
        "He thinks it's a weakness. I thought he'd think it was strength. Fine. I'll show him I'm right.", { awe: 1, affection: -1 })
    )
  ),

  talk(
    "qinshuang_t03",
    "Whetstone",
    "lore",
    { minAffection: 30 },
    "Qin Shuang demanded to know exactly what the Script wrote for her. She took it like a punch, and then she punched back.",
    S(
      "*She corners you outside the Scripture Tower, arms folded, blocking the door.* “Ying Xue says the Script has a part for me. She won't tell me what. Says you should.” *Glare.* “So tell me. All of it. Don't make it sound nice.”",
      o("noble", "Tell her plainly", "You lose every duel. At the destined duel an avalanche falls, you throw yourself in front of Haoran, and you die. His grief wakes his sword intent.",
        "*She doesn't move.* *Her face goes white, then red, then very calm.* “I die.” *Her fingers drum on the hilt.* “For him.” *Her voice cracks on the last word, and she hates it.* “…So I'm not even the whetstone. I'm the sacrifice.”",
        "Sacrifice. Not a rival. Not even a sparring partner. A death scene for his story.", { trust: 4 }),
      o("villain", "Tell her, and add what it means", "You're the loyal cousin who dies to wake his sword. Heaven fed you to him, one loss at a time, to prepare the meal.",
        "*She slams her fist into the tower wall. Stone cracks.* “Prepare the meal.” *She's breathing hard.* “Fourteen years. Fourteen years they sharpened me so he could…” *She stops.* “No. NO.” *Her eyes blaze at you.* “Teach me how to ruin it.”",
        "Fed to him. I was the meal. I'll be the knife instead. I'll be the worst meal Heaven ever cooked.", { awe: 3, corruption: 2 }),
      o("charm", "Tell her, then say she's badly cast", "It casts you as a tragic sacrifice. Frankly, you're far too loud for tragedy.",
        "*She stares at you.* *Then, despite herself, a laugh bursts out: short, furious, real.* “Too LOUD.” *She shoves your shoulder.* “I'd be terrible at dying quietly! I'd yell the whole time!” *Her eyes are wet. She doesn't wipe them.*",
        "Too loud for tragedy. He made me laugh while telling me how I die. How does he do that.", { affection: 3, trust: 1 })
    ),
    S(
      "“How does it lean?” *She's pacing now.* “You said small things. Stones. Wind. But the avalanche, that's big.” *She jabs a finger.* “How do I fight an avalanche?”",
      o("noble", "You don't fight it. You don't run into it", "You don't fight the avalanche. You just don't run toward it. Heaven needs you to choose to die.",
        "*She stops pacing.* “Choose.” *She stares at you.* “It needs me to run in.” *Slowly:* “So if I don't…” *Her hands are shaking.* “Out of habit. I'd run out of habit. I've always run to him.”",
        "It needs me to choose. I always chose him. What if I don't. What if I just… stand still.", { trust: 3, affection: 2 }),
      o("charm", "Promise to hold her back if she forgets", "If you forget, I'll grab your wrist. You'll be furious. You'll be alive.",
        "*She glares at you.* “You'd have to be strong enough.” *Thunder mutters in her sabre.* “I'm very strong.” *Another beat.* “…You're stronger. Annoyingly.” *She looks away.* “Fine. Grab my wrist. But I'll hate you for it.”",
        "He'd hold me back. I'd fight him. He'd win. I'd be alive. I hate this plan. I'm keeping it.", { affection: 3, trust: 2 }),
      o("villain", "Turn it on him. Let the avalanche find Haoran", "Learn where it'll fall. Then make sure he's the one standing there.",
        "*She goes very quiet.* *For a long moment she seems to consider it.* “…No.” *Fierce, but not certain.* “He's an idiot. He's still family. I won't kill him with Heaven's own trick.” *She looks at you.* “I'll beat him with mine.”",
        "He offered me Haoran's death. I said no. I wanted to say yes for one breath. I'll never tell anyone that.", { awe: 2, trust: 1 })
    ),
    S(
      "*She squares off in front of you, sabre drawn but pointed at the ground.* “Teach me to feel it lean. Before it leans. I don't care how hard. I don't care if it takes a hundred spars.” *Her jaw is set.* “I'm not anybody's whetstone any more.”",
      o("noble", "Agree. Every day. Starting now", "Every day, starting now. In the rain, if you like.",
        "*A fierce, blazing grin.* “Now.” *She's already in her stance.* “Again! And again! And then again!” *You spar until dark. She loses every bout. She doesn't stop smiling once.*",
        "Lost twelve times. Didn't count a single one as a real loss. He was teaching. I was learning. That's different.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Agree, for a price: skewers after each lesson", "I'll teach you. My fee is one mutton skewer per lesson.",
        "“Skewers.” *She narrows her eyes.* “The spicy ones?” *You confirm.* *She looks almost offended at how easy it is.* “Fine. Deal. But I pick the stall. And I get one too. For every lesson. Even if I lose.”",
        "Skewers for lessons. He knows I love the spicy ones. How does he know.", { affection: 3 }),
      o("villain", "Agree, but she has to fight dirty from now on", "I'll teach you. But from now on, you fight dirty. Heaven does.",
        "*She hesitates.* “Dirty.” *She hates poison and tricks; you can see it in her face.* “…Not poison.” *Grudging:* “Feints. Sand. Footwork. Fine.” *She points her sabre at you.* “But no poison. Ever.”",
        "Fighting dirty. Not poison. Never poison. But feints. Sand. I can do sand.", { awe: 2, corruption: 1 })
    )
  ),

  talk(
    "qinshuang_t04",
    "Skewer Reparations",
    "banter",
    { minAffection: 35 },
    "Qin Shuang demanded mutton skewers as reparations for losing to you. Again. The tally of skewers is now longer than the tally of duels.",
    S(
      "*The arena steps, after dark. You've beaten her nine times this week; she's demanded skewers as reparations each time. Tonight she's eaten eleven and is glaring at you over the twelfth.* “You're doing that thing.” *Chew.* “Where you look at me like I'm interesting.”",
      o("charm", "Admit you are", "I am. You're the most interesting person on this mountain.",
        "*She chokes on her skewer.* *After a coughing fit, scarlet:* “That's not… you can't just SAY that.” *She shoves a skewer at your mouth.* “Eat. Don't talk. Tomorrow I'm winning.”",
        "Most interesting person on the mountain. He said it while I had chili on my face. Doesn't count. Counts.", { affection: 4 }),
      o("noble", "Ask what she'd eat if she won", "What will you order the day you finally win?",
        "*She thinks about it with enormous seriousness.* “Whole roast lamb. Frostveil style. With the cumin.” *She waves a skewer.* “And you have to eat it with me. And admit I'm better. Out loud. In front of Ying Xue.”",
        "He asked what I'd want. Like it's going to happen. Like he thinks I'll win.", { trust: 2, affection: 2 }),
      o("villain", "Point out reparations are what losers pay", "Technically, reparations are what the loser pays the winner.",
        "*She freezes mid-bite.* “…What?” *She counts on her fingers.* “So you've been paying me for winning?” *Pause.* “…That doesn't make sense.” *She thinks harder.* “That DOESN'T COUNT.” *She eats the skewer anyway, furious.*",
        "He's been paying me to lose. Or paying me for losing. I can't work it out. I'm eating the skewer.", { affection: 2, awe: 1 }),
      o("noble", "[Nascent Soul] Tell her all nine were against a Nascent Soul", "For the record, all nine of those were against a Nascent Soul. You're closing the gap faster than anyone I've seen.",
        "*She stops chewing.* “Nascent.” *She counts on her skewer sticks, lips moving.* “So I lost nine times to a realm I'm not even in.” *A slow, dangerous grin.* “That's not losing. That's lessons. Nine lessons.” *She licks her thumb and changes the tally in her notebook.* “Tomorrow I take a lesson off a Nascent Soul. Ten.”",
        "A Nascent Soul. He didn't say it to brag. He said it so the nine wouldn't sting. It worked. I hate that it worked.", { affection: 3, trust: 2, awe: 2 },
        { req: { realmIndex: 6 } })
    ),
    S(
      "*Ying Xue, on the mountain this week, drops onto the step beside you both without a sound, steals a skewer from Qin Shuang's pile, and sniffs the air.* “Smells like courtship.” *Qin Shuang turns crimson.* “It's REPARATIONS.” *Ying Xue, deadpan:* “That's what I said.”",
      o("charm", "Agree with Ying Xue, solemnly", "Ying Xue's an expert tracker. If she says it smells like courtship…",
        "*Qin Shuang makes a strangled noise and grabs her sabre.* “BOTH of you!” *Ying Xue doesn't flinch.* “Big Cat agrees. Two to one.” *Qin Shuang stands, sits back down, and eats three skewers in furious silence.*",
        "Ying Xue and him. Ganging up. I'm outnumbered. I'm not leaving. These are MY skewers.", { affection: 3 }),
      o("noble", "Defend Qin Shuang's honour", "These are strictly reparations. I'll duel anyone who says otherwise.",
        "*Qin Shuang looks at you, startled, then smug.* “See? Strictly reparations.” *Ying Xue licks chili off her fingers.* “You'd duel me for her.” *A slow, amused look.* “Smells even more like courtship now.” *Qin Shuang throws a skewer stick at her.*",
        "He defended me. Then Ying Xue made it worse. He defended me though.", { trust: 2, affection: 2 }),
      o("villain", "Bribe Ying Xue with your own skewers to leave", "Ying Xue. Three skewers if you leave now.",
        "*Ying Xue takes them without hesitation and vanishes.* *Qin Shuang stares after her, then at you, suspicious.* “…Why'd you want her gone?” *You don't answer.* *She goes very red and very quiet and eats much more slowly.*",
        "He paid Ying Xue to leave. So he could be alone with me. On the steps. Oh no.", { affection: 3, awe: 1 })
    ),
    S(
      "*The last skewer. She holds it between you, the spiciest one, the one she always saves.* “…This one's yours,” *she mutters.* “I always save it. For… I just always save it.” *She shoves it at you, not looking.*",
      o("intimate", "Take it from her hand with your teeth", "Lean in and take it straight from her hand.",
        "*She stops breathing.* *Her fingers are still on the stick when your mouth closes on the skewer, inches from her hand.* *She snatches her hand back as if burned.* “That's… you…” *She stands so fast she nearly falls off the step.* “TOMORROW. I'm winning TOMORROW.” *She flees.*",
        "He took it from my hand. With his mouth. Inches. I'm never sleeping again.", { affection: 4 }),
      o("charm", "Split it with her", "We'll share it. Half each.",
        "*She hesitates, then nods once, fierce.* *You pull off half; she eats the other.* *For a while you sit there in the dark, chili burning, shoulders not quite touching.* “…Good skewer,” *she says eventually.* “Best one this week.”",
        "We shared the spicy one. He didn't make it weird. I made it weird. In my head. All night.", { affection: 3, trust: 2 }),
      o("noble", "Ask why she always saves it", "Why do you always save the spiciest one?",
        "*She goes completely red and completely silent.* *Then, very small, scowling at the arena sand:* “…Because you always look happy when you eat it.” *She shoves the skewer into your hand.* “Don't read into it! That doesn't count!”",
        "He asked. I told him. Why did I tell him. He looked so happy. That's why.", { affection: 4, trust: 1 })
    )
  ),

  talk(
    "qinshuang_t05",
    "Ruoxi Won Today",
    "personal",
    { minAffection: 40 },
    "Bai Ruoxi beat Qin Shuang in the sparring yard today, cleanly. It doesn't go in the record, which still stands at seven each. Qin Shuang laughed. She came to find out why that felt so good.",
    S(
      "*She bursts into your study without knocking, still in sparring leathers, a fresh bruise on her cheek and an expression of total bewilderment.* “Ruoxi beat me.” *She sits down hard.* “Sparring. Doesn't go in the record. But clean. No stones, no wind. She was just better today.” *She stares at you.* “And I LAUGHED. Every time she's beaten me since we were girls I've broken something. Today I laughed. Something's wrong with me.”",
      o("noble", "Nothing's wrong. Now you know an honest loss", "Nothing's wrong. Now you know what losing to luck feels like, you can finally tell when a loss is honest. That one was.",
        "*She sits very still.* “…Honest.” *She touches the bruise.* “Ruoxi was faster. That's all. Just faster. Not a gust, not a crack in the ice.” *A slow, astonished grin.* “I lost because she's good. And I knew it while it was happening. That's… that's the best loss I've ever had.”",
        "An honest loss, and I knew it was honest. I didn't know I'd been starving for that.", { trust: 3, affection: 2 }),
      o("charm", "Ask if she's sure she isn't concussed", "Are you sure you weren't hit on the head?",
        "“I WAS hit on the head.” *She points at the bruise.* “That's not why!” *She glares, then breaks.* “…It's a little why. She hits hard.” *A grin.* “She hits so hard, Sovereign. It was great.”",
        "He teased me about my bruise. I'm going to show it to everyone. Ruoxi gave me that. Honestly.", { affection: 3 }),
      o("villain", "Ask whether Ruoxi is a threat to your position", "Should I worry? A rival who beats you honestly is more dangerous than one who cheats.",
        "*She frowns.* “Dangerous?” *She thinks.* “…She's going to keep getting better.” *A fierce grin spreads.* “Good. Then so will I. I'm not afraid of good. I was only ever afraid of luck.”",
        "Ruoxi's dangerous. That's the best thing about her.", { awe: 2, trust: 1 })
    ),
    S(
      "“We've been fighting since we were kids. Frostveil heiresses. Both of us.” *She picks at a strap.* “Her elders sold her out. Mine sharpened me for Haoran. We used to compare who had it worse.” *A short laugh.* “She always won that one too.”",
      o("noble", "Ask whether she's ever told Ruoxi she's glad she's here", "Have you ever told her you're glad she made it out?",
        "*She looks at you like you've suggested she dance.* “TELL her?” *Pause.* “…No.” *Longer pause.* “We don't tell each other things. We hit each other.” *She considers.* “That's the same thing, mostly. Right?”",
        "Tell Ruoxi I'm glad. I'd rather fight a star-beast. Maybe I'll hit her extra hard tomorrow. She'll understand.", { trust: 2, affection: 2 }),
      o("intimate", "Say she doesn't need to compete for worst any more", "You don't need to compete for who had it worse any more. You both got out.",
        "*She goes quiet.* “…Got out.” *She hugs her knees, unusual for her.* “Yeah. We did.” *She glances at you.* “You got us out. Both of us. You never said so. Ruoxi noticed. She told me.”",
        "Ruoxi said he got us out. She's right. Neither of us knows how to say thank you. We'll fight about it.", { affection: 3, trust: 2 }),
      o("charm", "Ask what the score is between them now", "What's the score with Ruoxi now?",
        "“Even.” *Instantly, proudly.* “Fourteen duels since we were girls. Seven each. And a fifteenth on a frozen river that neither of us will call a draw, and we're both still furious about it.” *A fierce grin.* “She counts everything. So do I. Every time one of us pulls ahead, the other catches up. It's the only rivalry I've ever enjoyed losing.” *A pause.* “…Except yours. Yours I hate. Mostly.”",
        "Even with Ruoxi. Hopeless with him. Mostly hate it. Mostly.", { affection: 3 })
    ),
    S(
      "*She stands, rolling her bruised shoulder.* “Here's the thing.” *She won't look at you.* “Since you came, since I started training with you, I lose to everybody now. Ruoxi, Ying Xue, you, the Queen.” *She scowls.* “And I don't mind. Why don't I mind? Did you break something?”",
      o("noble", "You're not losing to luck any more. You're learning", "You're not losing to luck any more. You're losing to people. That's how you learn.",
        "*She stops.* “Losing to people.” *She chews on it.* “…Haoran's luck never taught me anything. Ruoxi teaches me something every time.” *A slow nod.* “Okay. Okay. That makes sense. I'm still going to win.”",
        "Learning. I'm learning. I haven't learned anything from losing since I was nine.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Say she's finally happy, and it's suspicious", "You're happy. It's very suspicious. I'm investigating.",
        "*She sputters.* “I'm NOT…” *She stops.* *She thinks about it.* “…I am, though.” *She looks almost frightened.* “That's so weird. Don't investigate. Don't. I'll fight you.”",
        "Happy. He said it and it's true. I'm going to need to spar for an hour to cope.", { affection: 4 }),
      o("villain", "Say you've broken her chains. That's what she feels", "You're not chained to his story any more. What you're feeling is the chain falling off.",
        "*She looks at her hands, flexing them.* “Chains.” *She breathes out slowly.* “Feels light. Like after a storm.” *She grips her sabre.* “…I'm never putting them back on. For anybody. Not even you.”",
        "Not even him. I said it. I meant it. He smiled like he wanted me to mean it.", { awe: 2, trust: 2 })
    )
  ),

  talk(
    "qinshuang_t06",
    "The Frozen Lake",
    "reaction",
    { minChapter: 7, minAffection: 40 },
    "Qin Shuang watched her cousin's destined duel on the frozen lake. Now she wants to know what you did to him, and how she's supposed to feel about it.",
    S(
      "*She's been sitting on the arena wall for an hour, sabre across her knees, when you find her.* “I watched it. The duel on the lake.” *She doesn't look at you.* “The ice cracked under HIM for once.” *Her voice is odd.* “I've been trying to figure out what I feel. I need you to tell me what you did after. Straight.”",
      o("noble", "I pulled him out and released his destiny", "I pulled him out of the water and let his borrowed fortune drift away. He went home a free man.",
        "*The sparks that always crawl along her sabre's spine die down to nothing.* “Free.” *She runs a thumb along the blade.* “No more lucky gusts. No more cracking ice for me.” *A strange, wobbly laugh.* “He's just… Haoran now. A guy who's okay with a sword.” *She wipes her face hard.* “Good. That's… good.”",
        "Just Haoran. Not Heaven's darling. Just my idiot cousin. I can fight my idiot cousin fair.", { trust: 3, affection: 2, righteous: 2 },
        { req: { flag: "qin_haoran_released" } }),
      o("villain", "I took his destiny while the lake took his pride", "I gathered his destiny while he floundered. He walked off the lake ordinary.",
        "*Her knuckles go white on the sabre.* “You took it.” *A long breath.* “All of it. All the luck that beat me forty-one times.” *She turns to look at you, and her eyes are blazing, not angry. Hungry.* “What did it feel like?”",
        "He took the luck that robbed me. All of it. I should be angry for Haoran. I'm not. I'm not even a little.", { awe: 3, corruption: 2 },
        { req: { flag: "qin_haoran_harvested" } }),
      o("charm", "I saved him theatrically. He owes me his life", "I saved him before the whole court, very dramatically. He's sworn me a life-debt.",
        "*She snorts despite herself.* “Dramatically.” *Then she frowns.* “So he's still got the luck. But it points where you point it.” *She chews on that.* “…So if you pointed it at me…” *She stops.* “You wouldn't.” *She looks at you.* “Would you?”",
        "His luck's on a leash. His leash. I trust his leash more than Heaven's. I think.", { awe: 2, trust: 1, corruption: 1 },
        { req: { flag: "qin_haoran_exploited" } }),
      o("noble", "Ask what she felt, watching", "Before I answer, what did you feel, watching?",
        "“Like it was supposed to be me.” *Quiet.* “The ice. The cracking.” *She grips the sabre.* “Then it wasn't. And I didn't know what to do with my hands.”",
        "He asked first. He always asks first. Damn him.", { trust: 2, affection: 1 })
    ),
    S(
      "“Here's the thing I can't figure out.” *She hops down from the wall.* “He's family. He's an idiot, but he gave me my first sabre. He held my hand after the lightning.” *Her jaw sets.* “And I'm glad. I'm GLAD the ice cracked under him. Does that make me a bad person?”",
      o("noble", "It makes you someone who was wronged for fourteen years", "It makes you someone who was wronged for fourteen years. You can love him and be glad.",
        "*She stares at you.* “Both.” *She sits down on the sand.* “Love him and be glad.” *A long breath.* “…Yeah. That's it. That's exactly it.” *She looks up.* “How do you always know the word?”",
        "Both. I can feel both. He said I'm allowed. I believe him. I always believe him. Annoying.", { trust: 3, affection: 2 }),
      o("villain", "It makes you honest. Be glad louder", "It makes you honest. Be glad louder. You've earned every bit of it.",
        "*A slow, fierce grin.* “Louder.” *She throws her head back and shouts at the sky:* “THE ICE CRACKED UNDER HIM!” *Echoes ring off the mountain.* *She's laughing, a little wild.* “That felt amazing. Is that bad?”",
        "I yelled it at the sky. Felt like lightning in reverse. He grinned. He liked it.", { awe: 2, affection: 2, corruption: 1 }),
      o("charm", "Say Haoran would be glad too, in her place", "If it were the other way round, Haoran would be glad too. He's just better at hiding it.",
        "*She snorts.* “He's terrible at hiding things. He cried at a poetry reading once.” *She considers.* “…Yeah. He'd be glad. Then he'd feel guilty. Then he'd write a poem about it.” *She grins.* “I'm not writing a poem.”",
        "He made Haoran funny instead of a ghost. That helps.", { affection: 3 })
    ),
    S(
      "*She plants her sabre in the sand.* “The forty-second duel. I'm still going to fight him. Even now.” *She looks at you squarely.* “I need to know I can beat him. Not his luck. Him. Will you help me?”",
      o("noble", "Yes. And I'll stand at the ring's edge", "Yes. And on the day, I'll stand at the edge of the ring.",
        "*She nods once, sharp.* “The edge.” *She pulls her sabre from the sand.* “Not in it. At the edge.” *A fierce, grateful look.* “That's the right place. That's exactly the right place.”",
        "He'll stand at the edge. Not fight for me. Watch me. That's what I want. How does he know.", { trust: 4, affection: 2, righteous: 1 }),
      o("charm", "Yes: if she wins, you buy the whole skewer stall", "Yes. And if you win, I buy you the entire skewer stall.",
        "*Her eyes go wide.* “The ENTIRE stall?” *She considers this with deadly seriousness.* “…The cart too?” *You agree.* *She points her sabre at you.* “You're going to regret that. I'm going to win so hard.”",
        "The whole stall. I'm going to win just for the stall. Not for him. For the stall.", { affection: 3, awe: 1 }),
      o("villain", "Yes. And we make it humiliating", "Yes. And when you win, we make sure the whole clan watches him lose.",
        "*She hesitates.* “The whole clan.” *Her jaw works.* “…They called me the whetstone. For fourteen years.” *A slow, hard nod.* “Yeah. Let them watch. Let them all watch.”",
        "The clan watching. Every elder who called me whetstone. Front row.", { awe: 2, corruption: 2 })
    )
  ),

  talk(
    "qinshuang_t07",
    "That Was a Feint",
    "romance",
    { minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the pin in the arena sand, Qin Shuang has insisted it was a feint. She has been insisting it very loudly, to everyone, all week.",
    S(
      "*She ambushes you in the empty arena at dawn, sabre drawn, scarlet to the ears.* “Rules. For sparring. New rules.” *She points the blade at you.* “Rule one. No looking at me like that when I pin you. Rule two. If anything happens during a pin, it was a feint. Rule three…” *She runs out of rules.* “…Rule three is also a feint.”",
      o("charm", "Ask what exactly 'like that' means", "Look at you like what, exactly?",
        "“Like…” *She waves her sabre vaguely.* “Like THAT! Like you're doing now!” *She takes a step back.* “Stop it! That's… you're doing it on purpose!” *You are.* *She lunges at you, furious and flushed, and it becomes a spar.*",
        "He did it on purpose. The look. I attacked him. That was the only option. Obviously.", { affection: 3 }),
      o("noble", "Agree to every rule, gravely", "I accept all three rules. With honour.",
        "*She blinks. She'd prepared for an argument.* “…Good.” *She lowers the sabre an inch.* “Good. Fine. Rules accepted.” *A long, uncertain pause.* “…You're not going to argue?” *You aren't.* *She looks oddly disappointed.*",
        "He accepted. All three. Without arguing. I wanted him to argue. Why did I want him to argue.", { trust: 2, affection: 2 }),
      o("villain", "Point out that feints are meant to deceive", "A feint is meant to deceive your opponent. Who were you deceiving: me, or yourself?",
        "*She opens her mouth. Closes it.* *Goes, if possible, redder.* “…Shut up.” *She charges you with a battle cry that cracks in the middle.* *You let her pin you. She stares down at you, breathing hard, and doesn't say anything for a long time.*",
        "Deceiving myself. He said it like a tactics lesson. It is one. I'm losing the war.", { awe: 2, affection: 2 })
    ),
    S(
      "*It happens again, the way it did the first time: you flat in the sand, her sabre at your collar, both of you gasping.* “Yield,” *she says, breathless.* *You don't. You only smile up at her, the way you did then.* *Her expression stalls.* “Stop… I said stop… last time I…” *She doesn't move away. Not this time.*",
      o("intimate", "Reach up and touch her cheek", "Reach up slowly and brush the sand from her cheek.",
        "*She goes absolutely still.* *The sabre drops into the sand beside your head.* “…Cheat,” *she whispers.* “That's a cheat.” *She kisses you (clumsy, fierce, nothing like a feint) and doesn't scramble away this time.*",
        "I didn't run. I didn't say feint. I just… stayed. On top of him. In the arena. Anyone could have walked in.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Yield, finally, with conditions", "I yield. On one condition: no feints this time.",
        "*She stares down at you.* “No feints.” *Her voice cracks.* “You can't… that's not a…” *She stops.* *Very quietly:* “…Fine. No feints.” *She leans down and kisses you, slow and serious and terrified, and when she pulls back her eyes are shining.* “That one counts. Don't you dare tell anyone.”",
        "That one counts. I said it out loud. The first one that counts. I'm going to tell Ying Xue. No I'm not. I am.", { affection: 4, trust: 1 }),
      o("noble", "Tell her she can stop if she wants", "You can let me up. Whatever happens next, you choose it.",
        "*She hesitates, sabre still at your collar.* “…I choose.” *Her grip loosens.* *She doesn't let you up. She sits back on her heels on your chest, very red, and says, to the sky:* “I choose to not get off yet. That's a tactical decision.”",
        "I choose. He let me choose. I chose to sit on him in the arena. Tactically. For tactics.", { trust: 3, affection: 3 })
    ),
    S(
      "*Footsteps at the arena gate. Ying Xue's voice: 'Wind's turned.' Then Bai Ruoxi's: ‘Is Qin Shuang in there?’* *Qin Shuang freezes, still sitting on your chest, sabre in the sand, hair full of grit.* “Oh no,” *she whispers.* “Oh NO.”",
      o("charm", "Shout that you're losing badly", "Call out: She's beating me terribly! Send help!",
        "*Ruoxi appears at the gate, takes in the scene, and raises one eyebrow very slowly.* “…I see.” *Ying Xue, behind her:* “Told you. Courtship.” *Qin Shuang leaps up, grabs her sabre and points it at all three of you.* “THAT WAS A FEINT.” *Nobody believes her. She's grinning.*",
        "Everyone knows now. Ruoxi knows. Ying Xue knew first. I don't care. Mostly. I care a little. I'm grinning.", { affection: 3, awe: 1 }),
      o("noble", "Help her up and step away calmly", "Help her up, hand her the sabre, and step away as if it was a normal spar.",
        "*She takes the sabre, flustered, and faces the gate as Ruoxi walks in.* “Sparring,” *she says, too loudly.* “Just sparring.” *Ruoxi looks between you.* “Your hair is full of sand.” *Qin Shuang, very dignified:* “Yes.” *She doesn't elaborate. She doesn't stop smiling.*",
        "He covered for me. Smooth. Ruoxi didn't buy it. I don't care. He covered for me.", { trust: 3, affection: 2 }),
      o("intimate", "Pull her down behind the weapon rack", "Pull her down behind the weapon rack, out of sight.",
        "*She lands half on top of you behind the rack, smothering a laugh against your shoulder.* *Ying Xue's voice:* “Empty.” *A pause.* “…Smells like courtship, though.” *Footsteps retreat.* *Qin Shuang lifts her head, eyes bright.* “We hid. From RUOXI.” *She kisses you again, quick and fierce.* “That one counts too.”",
        "We hid behind a weapon rack. Like kids. Best morning of my entire life.", { affection: 4 })
    )
  ),

  talk(
    "qinshuang_t08",
    "Don't Let Go Yet",
    "reaction",
    { minQuestStage: 3, minAffection: 62 },
    "After the avalanche parted around her cousin, Qin Shuang stopped being anyone's shield. She came to you to decide what kind of victor she'll be in the forty-second duel.",
    S(
      "*Three days after the avalanche. She hasn't sparred. She sits on the arena wall, sabre sheathed, looking at the wrist you held, the bruise still faintly purple.* “Everyone keeps telling me I'm lucky to be alive,” *she says.* “Lucky. Me.” *A short laugh with nothing in it.* “Three days I've been trying to be angry about the snow. It's hard to be angry at snow.” *She touches the bruise.* “It's fading. I keep pressing it so it won't.”",
      o("intimate", "Take her wrist again, gently this time", "Take her bruised wrist gently, the way you didn't have time to on the ice.",
        "*She lets you.* *She watches your thumb trace the bruise for the time a sabre takes to stop ringing.* “…I fought you,” *she says.* “Screaming his name. You didn't let go.” *Her voice breaks.* “Don't let go yet. Not yet.”",
        "He's holding my wrist again. Gently, this time. I could stay like this.", { affection: 4, trust: 3 }),
      o("noble", "Tell her she's not anyone's shield now", "You're not his shield any more. You never were. You were his sacrifice. That's over.",
        "*She closes her eyes.* “Over.” *She breathes it out.* “Fourteen years. Every duel I lost, I thought I was making him stronger to protect the clan. Protect…” *She laughs, wet.* “He didn't need protecting. Heaven had him covered.”",
        "Over. Not his shield. Not his sacrifice. Just me. Who's just me?", { trust: 3, affection: 2 }),
      o("villain", "Tell her the anger she feels is fuel. Use it", "That anger in your chest is fuel. Don't waste it on grief.",
        "*Her eyes open, hard.* “Fuel.” *She stands on the wall, sabre in hand.* “Yeah.” *Lightning crackles along the blade.* “I've been sad for three days. That's enough sad.” *She jumps down.* “Spar with me. Now.”",
        "Done being sad. He's right. I'll be angry. Angry, I know how to be.", { awe: 2, corruption: 1 })
    ),
    S(
      "“The forty-second duel.” *She draws a line in the sand with her sabre tip.* “Before the whole clan. You'll tell me where his luck strikes. I'll beat him.” *She looks up.* “Then what? What do I do to him, when my blade's at his throat and the elders are watching?”",
      o("noble", "Lower the blade. Let them see you didn't need to", "Lower your blade and walk away. Let them see you never needed to cut.",
        "*She's quiet.* “Walk away.” *She thinks.* “…Like Ruoxi does. When she wins. She just walks.” *Slowly:* “Like it's nothing. Like winning is normal.” *A grin creeps in.* “That's the most insulting thing I could do to him, isn't it.”",
        "Walk away like it's nothing. That's how real winners walk. I'm going to practice the walk.", { trust: 3, righteous: 2 }),
      o("villain", "Make him yield aloud. Every elder hears it", "Make him say 'I yield' aloud, at blade-point. Every elder who called you whetstone hears it.",
        "*Her jaw sets.* “I yield.” *She tastes it.* “From him. In front of them.” *A long breath.* “…Yeah.” *Low and fierce:* “Yeah. I want to hear it. Just once.”",
        "I want him to say it. Just once. I've said it forty-one times.", { awe: 2, corruption: 2 }),
      o("charm", "Kiss someone in front of the elders afterward", "Win, then do something so scandalous the elders forget the duel entirely.",
        "*She stares at you.* *Then goes crimson from collar to hair.* “SCANDALOUS.” *She points her sabre at you.* “Are you suggesting… in front of the CLAN…” *She can't finish.* *She turns away, shoulders shaking: with laughter, or something like it.* “…Maybe. Maybe I will. Don't read into it.”",
        "He basically asked me to kiss him in front of the elders. I'm going to. I'm absolutely going to.", { affection: 4 }),
      o("noble", "[Renown] The clan will be watching me as closely as you", "The elders know my name now. On that day they'll be watching me as much as you.",
        "*She snorts.* “Watching you? They're building you a viewing stand.” *She stabs the sand.* “The elders wrote. Polite letter. Very polite. Asking whether 'the esteemed Sovereign of Cloudpeak' will grace the forty-second duel.” *Her voice climbs.* “GRACE. The same old men who called me the whetstone for fourteen years. Now they want to know what tea you drink.” *She glares at the line in the sand, and then, slowly, grins.* “So when my blade's at his throat, every elder will be looking at you to see if you nod.” *She points the sabre at you.* “Don't nod. Don't do anything. Stand at the edge and let them sweat. What happens next is mine.”",
        "They'll look at him for permission. He won't give it. That's when they'll finally have to look at me.", { trust: 2, affection: 2 },
        { req: { renown: 50 } })
    ),
    S(
      "*She sheathes her sabre and faces you.* “Okay. Decide with me. When I win, do I give Haoran his dignity back, or do I take it? Because I can do either. I've been thinking about both for fourteen years.”",
      o("noble", "Give it back. You're better than his luck ever was", "Give it back. Prove you're better than the luck that robbed you.",
        "*She stops keeping score.* “Better than luck.” *A slow nod.* “I'll beat him, I'll lower my blade, I'll bow. Properly. Like a duellist.” *She grins.* “And he'll know the bow is the worst part.”",
        "Give it back. That's the strongest thing I can do. Stronger than his whole destiny.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "qinshuang_duel_mercy" }),
      o("villain", "Take it. He took fourteen years of yours", "Take it. Every scrap. He took fourteen years of yours, whether he knew or not.",
        "*Her eyes blaze.* “Every scrap.” *She grips her sabre hilt.* “I'll make him yield on his knees. In the snow. Where I fell forty-one times.” *She looks at you, and there's something new and hard in her face.* “You'll be there?”",
        "On his knees in the snow. Where I knelt. I'll be fair. I'll just also be cruel. He taught me fair isn't enough.", { awe: 3, affection: 1, corruption: 4, demon: 2 },
        { setFlag: "qinshuang_duel_crush" }),
      o("intimate", "Tell her you'll love whatever she chooses", "Whatever you choose, I'll be standing there. Proud of you either way.",
        "*She stares at you.* *Then, very slowly, goes red from collar to ears.* “…Proud of me.” *She doesn't seem to have noticed the other word.* *Then she does.* “Wait. You said…” *She stops.* *She points at you, scarlet.* “That doesn't count until I win!”",
        "He said it. Not the word. Close to the word. That doesn't count until I win. I'll win.", { affection: 4, trust: 2 },
        { setFlag: "qinshuang_duel_mercy" })
    )
  ),

  talk(
    "qinshuang_t09",
    "Storm Warning",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "qinshuang_t07", minMilestones: 4 },
    "The first big storm since that night rolled over Cloudpeak, and this time Qin Shuang ran the whole way to your door.",
    S(
      "*Thunder shakes the shutters: the first big storm since that night. A fist hammers your door. When you open it, Qin Shuang stands there in the rain, soaked to the skin, sabre on her back, grinning like she's already won something.* “Storm,” *she says.* “Last one, I stood out here twenty minutes working up to knocking. This one I ran the whole way.” *Lightning flashes behind her.* “I'm not here to fight. Obviously.”",
      o("intimate", "Draw her in out of the rain", "Take her hand and draw her inside, out of the rain.",
        "*She comes in dripping, still gripping your hand.* “Don't laugh,” *she says, very fast, and then laughs herself.* “I said that last time. I'm going to say it every time now. It's tradition.” *She shakes rain out of her hair all over you, on purpose.*",
        "He pulled me in, same as before. I didn't have to be brave this time. I just had to run.", { affection: 4, trust: 2 }),
      o("charm", "Ask if this is a challenge", "Is this a challenge?",
        "“YES.” *She glares at you through the rain, grinning.* “No. Maybe. Last time I didn't know what it was. That's why I came.” *She grabs your collar.* “This time I know exactly what it is. I want to hear you say it first.”",
        "I yelled at him in a doorway again. In the rain. I'm going to make it a habit.", { affection: 3, awe: 1 }),
      o("noble", "Ask whether she's sure", "Are you sure? You can come in and just dry off.",
        "*She stares at you, rain running down her face.* “You asked me that last time too.” *She steps over the threshold.* “I was sure then. I'm surer now. Ask me again and I'll hit you.” *She chews her lip.* “Affectionately.”",
        "He still asks. Every time. I've stopped being annoyed about it. Mostly. It's the mostly that makes me like him.", { trust: 3, affection: 3 })
    ),
    S(
      "*By the brazier she starts on her armour buckles, and gets the first one at once.* “HA.” *She holds it up like a trophy.* “Practised. In the dark. Ying Xue asked what I was doing and I said sabre drills.” *She can't get the second one.* *She looks at you, furious and laughing.* “Help. Don't laugh.”",
      o("intimate", "Undo them one by one, slowly", "Kneel and undo the buckles one by one, slowly, letting each fall like a surrendered blade.",
        "*She watches every one fall.* *By the last, she's breathing hard, and not from nerves this time.* “Last time each one felt like surrendering,” *she breathes against your mouth.* “Now they're just buckles. Stupid, slow buckles. Hurry up.”",
        "Not surrendering. Not losing. Just impatient. That's new. I like new.", { affection: 4, trust: 3, jealousy: -2 }),
      o("charm", "Tell her the buckles never stood a chance", "These buckles have never faced a real opponent before. They're terrified.",
        "*She laughs (startled, real) and gives up on dignity entirely.* “Terrified.” *She lets you work the buckles, laughing harder as each one falls.* “Forty-two,” *she says, as the last drops.* “That's… forty-two buckles. I mean pieces. I'm counting.”",
        "He made me laugh. I wasn't even scared this time, and he still made me laugh. That's how he wins every fight.", { affection: 4, awe: 1 }),
      o("noble", "Tell her no one's keeping score tonight", "No tally tonight. No wins, no losses. Just us.",
        "*She goes still, half out of her armour.* “No tally.” *She glares at you as if you were the forty-second duel.* “…I've kept score since I was nine. The only night I ever forgot was the last storm.” *She lets the last buckle go herself.* “Okay. No tally. Again. Just… us.”",
        "No tally. The second time in twelve years I didn't count. Both times him. I'm noticing a pattern.", { trust: 4, affection: 3 })
    ),
    S(
      "*Thunder rolls overhead. She's pressed against you, the lightning scar along her spine under your fingertips, and this time she doesn't shiver at all; she just holds on.* “Don't call me rival tonight,” *she whispers.* “Or cousin. Or whetstone. Call me something that isn't a job.”",
      o("intimate", "‘Qin Shuang.’", "Qin Shuang.",
        "*She closes her eyes as if the lightning has struck again.* “Again.” *You say it again, against her scar, and this time she laughs before the thunder takes the rest.*",
        "Morning again. Rain's stopped again. He's asleep and I'm still here and nobody won. Again. I'm starting a new tally: draws.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "‘My favourite opponent.’", "My favourite opponent.",
        "*She laughs, breathless, and bites your shoulder.* “Opponent,” *she agrees fiercely,* “and I'm winning this round.” *She doesn't win. She doesn't lose. The storm doesn't let up until dawn.*",
        "Nobody won. Nobody lost. I didn't keep score. I think I won anyway.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true }),
      o("noble", "'Heaven's signature.'", "Heaven's signature. The best thing it ever wrote.",
        "*Her breath catches.* “Signature,” *she whispers, remembering.* *She pulls you down, fierce and certain, and the lightning outside writes its own signatures across the sky until dawn.*",
        "He remembered. The signature. From the storm months ago. He remembers everything I say.", { affection: 4, trust: 3, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "qinshuang_t10",
    "Equal Blades",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Qin Shuang rehearsed her proposal in the empty arena at dusk. Tomorrow she means to make it the way she does everything: at sabre-point, with all of Cloudpeak on the benches.",
    S(
      "*The Celestial Martial Arena at dusk, empty for once. Qin Shuang stands in the centre of the sand, sabre drawn, scarlet to the ears but chin up.* “Tomorrow,” *she announces, to you and the empty benches,* “I'm going to stand right here in front of the whole sect and challenge you. I've got a speech. Mostly.” *She falters.* “The 'what if you win' part keeps coming out wrong.” *She points the sabre at you.* “So tonight's the rehearsal. Get in the ring!”",
      o("charm", "Ask what happens if it's a draw", "And if it's a draw?",
        "*She opens her mouth. Closes it.* *The empty benches wait.* “…Then we're both each other's,” *she says finally, very loudly, as though it's a battle cry.* *Ying Xue whistles from the top row, where she has apparently been all along.* “THAT DOESN'T COUNT AS A DRAW CLAUSE. IT'S A REAL CLAUSE. It's going in the speech.”",
        "Draw clause. I made it up on the spot. It's the best clause I've ever invented. Tomorrow everyone hears it.", { affection: 4 }),
      o("noble", "Step into the ring and bow, properly", "Step into the ring and bow to her: a full duellist's bow, as to an equal.",
        "*She stares at your bow.* *Then she returns it (deep, formal, Frostveil style) and when she straightens her eyes are shining.* “Equal,” *she says.* “Good. Do exactly that tomorrow, in front of everyone. That's how it starts.”",
        "He bowed like I'm his equal. Nobody saw. Tomorrow everybody will. I'm not going to cry. I'm in a rehearsal.", { trust: 3, affection: 3 }),
      o("villain", "Accept, and promise not to hold back", "Accepted. And I won't hold back. You'd never forgive me.",
        "*Her grin goes fierce and blazing.* “Never.” *She drops into her stance.* “Full strength. Like the first time on the gate arch.” *Thunder crackles along her sabre.* “Come on, then. My rival.”",
        "Full strength. He'd never insult me by holding back. That's why I'm marrying him.", { awe: 3, affection: 2 })
    ),
    S(
      "*The rehearsal bout runs until the sun touches the peaks. She's faster than she's ever been; she feels every lean before it comes; she laughs out loud twice. Neither of you can land the final blow.* *Breathing hard, blades locked, she grins at you over the crossed steel.* “You're… not holding back.” *Gasp.* “I can tell.” *Gasp.* “I'm going to win. Tonight or tomorrow.”",
      o("noble", "Lower your blade at the same moment she does", "Lower your blade at the exact moment she lowers hers. Call it.",
        "*Both sabres drop into the sand together.* “Draw,” *you say.* *She stares at you, then bursts out laughing.* “The draw clause works!” *She's laughing and furious at once.* “No… don't you dare do that tomorrow, it'll ruin the speech…” *She stops.* “…Actually, do. Do exactly that.”",
        "A draw in an empty arena. If he does it again tomorrow in front of the whole sect, I'll fall over. I'll fall over and I won't even mind.", { affection: 4, trust: 3, righteous: 2 }),
      o("charm", "Feint, then kiss her mid-duel", "Feint left, close the distance and kiss her mid-lock.",
        "*She freezes.* *Then she grabs your collar and kisses you back so hard you both stagger.* *When she pulls away she points at you, breathless:* “That was a FEINT…” *She stops.* *She grins.* “No. That one counts. They all count now.” *She scowls at nothing.* “Don't do that tomorrow. The elders will faint.” *Another beat.* “Do it a little.”",
        "He feinted me with a kiss. All of them count now. Every single one. Tomorrow the elders can count them too.", { affection: 4, awe: 2 }),
      o("villain", "Win, then offer her your sabre", "Win. Disarm her cleanly. Then offer her your own sabre, hilt first.",
        "*She stares at her empty hands, then at the hilt you offer.* “…You won.” *She takes your sabre slowly.* “And you gave me your blade.” *She turns it over.* “That's… that's a Frostveil marriage custom. You know that.” *Very small:* “You know that.”",
        "He won and handed me his sabre. In Frostveil that's a proposal. He knew. I'm keeping it forever.", { affection: 4, awe: 3 })
    ),
    S(
      "*The sun is down. She drops into the sand beside you, sabre across her knees, and holds out her calloused hand, palm up and empty.* “Tomorrow there'll be a ring and the whole sect, and I'll probably shout.” *Her voice finally cracks.* “Tonight just say it to me. The title. Once. I want to hear it before everyone does.”",
      o("intimate", "‘Dao Partner. My equal.’", "Dao Partner. My equal in everything.",
        "*She closes her fingers around nothing, as if you'd already put the ring there.* “Equal,” *she repeats.* “Good. Equal's the only thing I'd ever say yes to.” *She throws her arms around your neck in the empty arena.* “Say it exactly like that tomorrow. Then I'll cry in front of everyone and it'll be your fault.”",
        "Dao Partner. Equal. I'm going to write it in the notebook tonight. Tomorrow I'm going to make it true.", { affection: 4, trust: 4, awe: 3, jealousy: -4, righteous: 3 }),
      o("charm", "‘Dao Partner. Forty-two, and counting.’", "Dao Partner. Forty-two, and counting.",
        "*She laughs through tears.* “Forty-two and counting.” *She jabs one finger into your palm, right where the ring will sit.* “Tomorrow I'm putting it on myself before you can. Then I'm keeping score forever. Every day. Every spar.” *She kisses you hard.* “That's one. Day zero.”",
        "Forty-two and counting. He remembered. I'll count forever, starting tomorrow. Every single day.", { affection: 4, trust: 3, awe: 2, jealousy: -4 },
        { req: { flag: "qinshuang_tally_kept" } }),
      o("noble", "‘Dao Partner. Qin Shuang, who stopped being a shield.’", "Dao Partner. Qin Shuang, who stopped being anyone's shield and chose her own fight.",
        "*For once Qin Shuang, who has never stood still in her life, stands still.* *Then, quietly, so only you can hear:* “…Not a shield. Not a whetstone.” *She grips your hand.* “Just me. And you.” *Louder, to the empty benches:* “EQUAL! He said equal! The benches heard!”",
        "Not a shield. Tomorrow he'll make the whole sect hear it. I'll never be anyone's shield again. Except his. By choice.", { affection: 4, trust: 4, jealousy: -4, righteous: 3 },
        { req: { flag: "qinshuang_duel_mercy" } }),
      o("charm", "[The Rival page] ‘Dao Partner. Write that on THE RIVAL page.’", "Dao Partner. Write it at the top of THE RIVAL page, under the gate arch.",
        "*She pulls the notebook out of her armour and opens it at the back, where your page begins with one mark for the gate arch and runs on, mark after mark, for six more pages.* *She stares at the last line for the length of a thunderclap’s echo.* “Pages, not a page. I never added it up.” *She writes it in, big and careful, and shows you.* “‘Rival. Then Dao Partner.’ The tally stays open. I'm still winning one.”",
        "THE RIVAL. I started that page to beat him. It turned into the longest thing I ever wrote about anyone.", { affection: 4, trust: 3, awe: 2, jealousy: -4 },
        { req: { flag: "qinshuang_tally_new" } })
    )
  ),
];

// =============================================================================================
// YING XUE — tomb tracker sworn to the Snow Queen; predator romance, eager and deadpan
// Branches: yingxue_rule_kept / yingxue_rule_broken (t02) · yingxue_scout_spared /
// yingxue_scout_killed (t04). Reads the Frost Emperor's sword flags.
// =============================================================================================

const yingxue: CompanionTalk[] = [
  talk(
    "yingxue_t01",
    "Downwind",
    "personal",
    { minChapter: 6 },
    "Ying Xue told you what she smelled on you from the bottom of the mountain. She has decided you're not prey. She's still deciding what you are.",
    S(
      "*You find her crouched on the roof of the ranger's lodge at dusk, motionless, watching the valley.* *She doesn't turn around.* “Downwind of you all day, Big Cat.” *She sniffs the air.* “Eleven people on this mountain smell scared of you. Four smell in love with you. One smells like both.”",
      o("charm", "Ask which one smells like both", "Which one smells like both?",
        "*She drops down beside you, silent as snowfall.* “Not telling.” *She sniffs your collar, unhurried.* “…Might be me. Haven't decided.” *Deadpan:* “Wind'll tell me eventually.”",
        "Asked the right question. Most men ask what they smell like. He asked about the dangerous one.", { affection: 3, awe: 1 }),
      o("noble", "Ask what she smells on you", "And what do I smell like?",
        "*She considers seriously.* “Pine. Old ink. Something under it.” *A long sniff.* “Something that's been dead a long time and came back angry.” *She shrugs.* “Not prey. Never prey. Rest of this mountain smells like prey.”",
        "Told him the truth. Dead and angry. He didn't flinch. Of course he didn't.", { trust: 3 }),
      o("villain", "Ask who smells most afraid", "Who smells most afraid of me?",
        "*A slow, approving grin.* “Good question.” *She points with her chin toward the outer disciples' quarters.* “Tribunal spy. Third bunk from the door. Smells like a rabbit in a snare.” *She tilts her head.* “Want me to check?”",
        "Went straight for the threat. Predator's question. I like him more every hour.", { awe: 3, corruption: 1 })
    ),
    S(
      "*She settles on the lodge step, wolf-fur cloak around her, and offers you a cup of mulled wine from a pot on the brazier.* “Queen sent me to look at you.” *Sip.* “I'm going to tell her you're dangerous.” *Sip.* “Then I'm going to stay. Figured I'd tell you first. Polite.”",
      o("noble", "Ask why she's staying", "Why stay?",
        "*She sniffs the air.* “Safest place in the north is next to the biggest predator.” *Amber eyes, unblinking.* “Also the brazier's good.” *Longer beat.* “Also you knew about the inheritance I buried and didn't use it against me. Most men would.”",
        "Three reasons. Gave him all three. Never give anyone three reasons.", { trust: 3, affection: 1 }),
      o("charm", "Say you're glad she's staying", "Good. I'd hate to lose the best tracker in the north to a report.",
        "“Flattery.” *She drinks.* “Works, though.” *She leans her shoulder against yours without asking.* “You're warm. Note for my report: ‘Sovereign is warm.’ Queen will love that.”",
        "Leaned on him. Practical. He's warm. That's all. Mostly all.", { affection: 3 }),
      o("villain", "Ask what she'll tell the Queen exactly", "What exactly will you tell her?",
        "*She considers.* “That you see fate like I see tracks. That you let the hero think he's the hunter.” *A pause.* “That you'd be a terrible enemy and a good master.” *She looks at you sideways.* “That last part's just for me.”",
        "Told him I'd call him a good master. Never called anyone master. Testing the word.", { awe: 2, trust: 1 })
    ),
    S(
      "*Full dark. She pours you more wine without asking.* “Rangers have a saying. Never sleep downwind of something you can't kill.” *She looks at you, amber eyes catching the coals.* “Can't kill you. Checked. Tracked you three days.” *She drinks.* “Going to sleep downwind anyway. Tonight. Tell me if that's stupid.”",
      o("noble", "Not stupid. Trust goes both ways", "Not stupid. I'll sleep downwind of you too. Trust goes both ways.",
        "*She stares at you a long moment.* *Then she nods, once.* “Both ways.” *She sets down her cup.* “Rangers don't say that. Rangers say 'keep your knife close'.” *Pause.* “I'll keep my knife close. I'll keep you closer.”",
        "Both ways. Haven't slept without a hand on my knife in seven years. Might tonight.", { trust: 4, affection: 2 }),
      o("charm", "Say she'd be safer upwind, with you", "It's stupid. You'd be much safer right here, next to me.",
        "*A slow, deadpan look.* “Next to you.” *She shifts closer on the step until her fur cloak covers both your knees.* “Practical,” *she says.* “Warmth.” *She doesn't move away for the rest of the night.*",
        "Next to him. Practical. Warmest spot in the north. Not giving it up.", { affection: 4 }),
      o("villain", "Say it's stupid, and you like stupid", "It's stupid. Do it anyway. I like a predator who knows when to bare her throat.",
        "*Her eyes glint.* “Bare my throat.” *She tilts her head back, slowly, deliberately, exposing her neck in the firelight.* “There.” *Very low:* “Don't make me regret it, Big Cat.”",
        "Showed him my throat. Never shown anyone. He looked like he understood exactly what it meant.", { awe: 3, affection: 2 })
    )
  ),

  talk(
    "yingxue_t02",
    "Rule Three",
    "personal",
    { minAffection: 25 },
    "Ying Xue explained the rules of a ranger's brazier. Rule three is that nobody talks about the dead. You decided whether to respect it or test it.",
    S(
      "*The ranger's lodge brazier, late. She's laid out the rules on a strip of hide with charcoal: 1. Furs off. 2. Boots off. 3. Nobody talks about the dead. 4. Warmest body sits in the middle. 5. No squirming.* *She's pushed you into the middle and arranged herself against your side.* “Rule six,” *she says, eyes closed,* “is new. Qin Shuang's not allowed in.”",
      o("charm", "Ask why Qin Shuang is banned", "What did Qin Shuang do?",
        "“Walked in. Saw us. Went red. Walked out.” *Eyes still closed.* “Twice.” *She settles closer.* “Banned for her own health. Her face can't take it.”",
        "He laughed. Felt it through his ribs. Good laugh. Deep.", { affection: 3 }),
      o("noble", "Ask what rule three is for", "Why rule three?",
        "*One amber eye opens.* *A long silence.* “Because rangers die a lot.” *Eye closes.* “If we talked about all of them, nobody'd ever sleep.” *Very quietly:* “Some of us wouldn't anyway.”",
        "He asked about the rule, not the dead. Respectful. Smart. He knows there's a dead one.", { trust: 3 }),
      o("villain", "Point out rules exist to be broken", "Every rule's written to be broken eventually. Which one will you break first?",
        "*She opens her eyes.* “Five,” *she says flatly, and squirms closer.* *Then, after a moment:* “…Three, someday. Not tonight.” *She closes them again.* “Don't push, Big Cat.”",
        "He asked which rule. I told him. Didn't mean to. Three. Someday.", { awe: 2, affection: 1 })
    ),
    S(
      "*The coals settle. Her breathing slows, but she isn't asleep; her hand stays on the knife at her belt.* “Seven years,” *she says, out of nowhere,* “I didn't sleep without this.” *She taps the knife.* “Since the third tomb.” *She stops, abruptly.* “…Rule three.”",
      o("noble", "Let it go. Say nothing more", "Say nothing. Let the silence stand.",
        "*She waits, tense, for you to ask.* *You don't.* *Slowly, her hand comes off the knife.* *It rests on your knee instead.* “…Huh,” *she says.* *Nothing else.*",
        "He didn't ask. Seven years everyone's asked. He didn't. Hand came off the knife on its own.", { trust: 4, affection: 2 }),
      o("intimate", "Cover her knife hand with yours", "Lay your hand over hers on the knife hilt.",
        "*She lets the silence stretch, cold and clear.* *Then her fingers loosen around the hilt, one by one, until it's just her hand under yours.* “Warm,” *she mutters.* “Your hands are stupid warm.” *She doesn't move.*",
        "His hand on mine on the knife. Let go of the knife. Didn't let go of him.", { affection: 4, trust: 1 }),
      o("villain", "Ask who's on the other side of the door", "Who was on the wrong side of the door, Ying Xue?",
        "*Her whole body goes rigid.* *For a moment you think she'll draw the knife.* *Then, very flat:* “You know.” *She stares into the coals.* “You know everything. Why ask?” *Long pause.* “…Because you want me to say it.”",
        "He knows about Lu. Wants me to say it. I'm not ready. I'm closer than I've been in seven years.", { awe: 2, trust: -1 })
    ),
    S(
      "*She sits up, cloak sliding off her shoulders.* “Here's the deal, Big Cat.” *She sniffs the air, deciding.* “Rule three stays. For everyone else. For you…” *A pause.* “For you I might break it. Someday. Not because you push. Because I want to.” *She looks at you.* “That good enough?”",
      o("noble", "More than good enough. Your rules, your timing", "More than good enough. Your rules, your time.",
        "*She nods slowly, satisfied.* “My time.” *She lies back down against your side, cloak over both of you.* “Rule seven: Big Cat waits.” *A pause.* “He's good at waiting. I've seen.”",
        "He'll wait. Hunters who wait are the ones that eat. He'll eat well, eventually.", { trust: 4, affection: 2 },
        { setFlag: "yingxue_rule_kept" }),
      o("villain", "Not good enough. Secrets fester", "Not good enough. Secrets fester in the cold. Tell me now.",
        "*A long silence.* “…Lu.” *She says it to the coals.* “My brother. I sealed a door with him on the other side. Seven years ago.” *She doesn't cry. Her voice doesn't change.* “There. Broken. You happy?” *She turns away, and doesn't speak again until dawn.*",
        "He made me break it. I broke it. It's out. It's colder now. Or warmer. Can't tell.", { awe: 2, trust: 1, affection: -1, corruption: 1 },
        { setFlag: "yingxue_rule_broken" }),
      o("charm", "Ask what you get for waiting", "And what do I get for waiting?",
        "*A slow, wicked look.* “Warmest spot.” *She pulls you back down by your collar.* “Every night. Middle of the brazier. Me on top if it's cold.” *Deadpan:* “It's always cold.”",
        "Bribed him with body heat. Fair trade. Very fair. For me.", { affection: 4 },
        { setFlag: "yingxue_rule_kept" })
    )
  ),

  talk(
    "yingxue_t03",
    "Let the Buck Grow Antlers",
    "lore",
    { minAffection: 30 },
    "Ying Xue explained the Sons of Destiny the way a hunter would. She has been watching you farm them and approves of your technique.",
    S(
      "*She takes you out on the north ridge at dawn, crouches in fresh snow and points at a set of hoofprints.* “Young buck. Two days old trail.” *She touches one print.* “Could take him now. Small. Not much meat.” *She looks up.* “You don't take young bucks. You let them grow antlers. Then you eat in winter.” *She tilts her head to the wind.* “That's what you do with the lucky boys. Isn't it.”",
      o("noble", "Say not all of them get eaten", "Some of them. Not all. Some bucks I let walk away.",
        "*She considers this.* “Walk away.” *She sniffs the wind.* “Huh. Rangers don't do that.” *A pause.* “…Old rangers do, sometimes. Ones who've eaten enough.” *She looks at you sidelong.* “You've eaten a lot, haven't you, Big Cat.”",
        "Lets some walk. Strange hunter. Old hunter. Fed enough not to be greedy.", { trust: 2, righteous: 1 }),
      o("villain", "Confirm it, plainly", "Yes. Let them grow fat on Heaven's luck. Then harvest when it's worth harvesting.",
        "*A slow, approving grin.* “Thought so.” *She stands, brushing snow off her knees.* “Most men here think you're gentle. Prey always thinks that.” *She sniffs the air.* “Right up until the end.”",
        "He said it straight. No mask on the ridge. I like him better without it.", { awe: 3, affection: 2, corruption: 1 }),
      o("charm", "Ask whether she'd ever let a buck go", "Have you ever let one go?",
        "*She's quiet.* “Once.” *She looks at the tracks.* “Doe with a fawn. Winter was hard. I was hungry.” *A shrug.* “Let her go. Ate bark for a week.” *Deadpan:* “Bark's bad. Don't recommend it.”",
        "Told him about the doe. Never told anyone. Makes me sound soft. He didn't say I sound soft.", { affection: 3, trust: 1 })
    ),
    S(
      "“Here's what I don't get.” *She follows the buck's trail along the ridge, talking without looking back.* “Heaven feeds them. Luck, treasure, a pretty girl at every turn. Why? Wolf doesn't feed the deer.”",
      o("noble", "Heaven isn't a wolf. It's a herdsman", "Heaven isn't a wolf. It's a herdsman. It fattens the ones it means to show off, and slaughters the rest.",
        "*She stops.* “Herdsman.” *She turns.* “So everybody else is just… other cattle.” *She spits into the snow.* “I hate herdsmen. Fences everywhere. Dogs.” *She looks at you.* “You're the wolf that got into the pen.”",
        "Herdsman. That's why Heaven smells like a fence. Always has.", { trust: 3, awe: 1 }),
      o("charm", "Say Heaven is a bad hunter with favourites", "Heaven's a bad hunter. It has favourites. Good hunters don't.",
        "“Ha.” *A short, real laugh.* “Bad hunter. Feeds its pets. Lets the herd starve.” *She shakes her head.* “Wouldn't last a winter in Frostveil.” *Pause.* “Hasn't met a Frostveil winter. Should.”",
        "Heaven's a bad hunter. He made it funny. I'll think about that every time I see a lucky boy.", { affection: 3 }),
      o("villain", "Heaven is fattening them, for something bigger", "Heaven feeds them because something above it eats. Every era. I mean to find out what.",
        "*She drops into a crouch in the snow, the way she does when a track turns out to be bigger than she thought.* “Something above.” *She sniffs the sky, slowly, as if she could smell it.* “…Bigger predator.” *She stays crouched, counting something on her fingers.* “You're hunting the thing that hunts Heaven.” *A slow grin.* “Best hunt I ever heard of. I'm in.”",
        "He's hunting the top of the food chain. I'll follow him up there. Always wanted to see what's at the top.", { awe: 4, corruption: 1 })
    ),
    S(
      "*At the ridge's end, the buck's trail vanishes into a forest. She crouches, studying it.* “Qin Haoran's one of them. The lucky boys. My tomb had his name on the door.” *She looks up.* “Lake or no lake, Heaven'll keep sending him north. When it does, you let me be there. Fair?”",
      o("villain", "Fair. You'll have the first cut", "Fair. You found the trail first. You'll have the first cut.",
        "*She grins: a wolf's grin, all teeth.* “First cut.” *She stands.* “Never had first cut. Always the band's. Always someone else's.” *She falls into step beside you, very close.* “Good hunting later, Big Cat.”",
        "First cut. My own kill. He gives his pack the first cut. Real pack leader.", { awe: 3, affection: 2, corruption: 2 }),
      o("noble", "Fair, but if I let him walk, you let him walk", "Fair. But if I decide to let him walk away, you let him walk too.",
        "*She frowns.* “Walk.” *She considers it, sniffing the wind.* “…Your hunt. Your call.” *A pause.* “Rangers follow the pack leader's call. Even when it's stupid.” *Deadpan:* “Especially when it's stupid. That's how you know it's loyalty.”",
        "He'd let Haoran walk. Maybe. I'd let him. For him. That's what I just promised.", { trust: 3, affection: 1, righteous: 1 }),
      o("charm", "Ask what she'd do with the first cut", "And what would you do with it?",
        "*She thinks about it seriously.* “Bring it to you.” *Simple.* “Lay it at your feet. Ranger custom.” *A sidelong look.* “Means something. In the north.” *She doesn't say what. Her ears have gone faintly pink.*",
        "Told him I'd lay it at his feet. In the north that's a proposal. He doesn't know. Yet.", { affection: 4 })
    )
  ),

  talk(
    "yingxue_t04",
    "A Gift at the Door",
    "personal",
    { minAffection: 35 },
    "Ying Xue caught a Tribunal scout and brought him to your door, tied up, as a present. What happened to him next is on your account.",
    S(
      "*At dawn there is a man on your doorstep: Tribunal grey, bound hand and foot with ranger's cord, gagged, very much alive and very frightened.* *Ying Xue sits on the step beside him, cleaning her knife.* “Tracked him from the river. Third bunk from the door.” *She doesn't look up.* “Present.”",
      o("charm", "Thank her for the thoughtful gift", "How thoughtful. You shouldn't have.",
        "“Should've.” *She sheathes her knife.* “Better than flowers.” *Deadpan:* “Flowers don't talk.” *She nudges the scout with her boot; he whimpers.* “This one will.”",
        "He said I shouldn't have. Rangers know that means 'perfect gift'. He knows too.", { affection: 3 }),
      o("noble", "Ungag the man and give him water", "Kneel, take out the gag and give the man some water.",
        "*Ying Xue watches you with mild interest.* “Being nice to the rabbit.” *Not a criticism.* “Good trick. Rabbits talk more when they're not scared.” *She leans back on her elbows.* “Go on. I'll watch.”",
        "Treated my catch like a guest. Either soft or smart. With him, always smart.", { trust: 2, righteous: 1 }),
      o("villain", "Ask what she's already learned from him", "What has he told you already?",
        "*A slow, pleased look.* “Smart.” *She ticks off on her fingers.* “Reports to a man in white at the Border Market. Every ten days. He's late.” *She taps the scout's forehead with her knife hilt.* “Man in white'll come looking. Could be waiting for him.”",
        "Didn't waste time being shocked. Went straight to what I'd squeezed out. Pack leader.", { awe: 3 }),
      o("villain", "[Feared] Ask how many more she smelled on the road", "Only one? How many others did you smell on the road?",
        "*She sniffs the morning air.* “None. That's the thing.” *She nudges the scout with her boot.* “Used to be three a month. Now they turn back at the river. Smell your name on the wind and go home.” *A slow, approving look.* “This one's the last rabbit brave enough. Or stupid. Same thing, in rabbits.”",
        "Whole valley's gone quiet downwind of him. Even the Tribunal's rabbits know. Less tracking. More brazier.", { awe: 3, affection: 2 },
        { req: { dread: 40 } })
    ),
    S(
      "*The scout, ungagged, babbles: Cardinal Yin's office pays for reports on the Sovereign's health, his companions, his habits. He's been sending them for a month.* *Ying Xue sniffs him, unimpressed.* “Smells like he's telling the truth.” *She looks at you.* “So. What do you want from him?”",
      o("villain", "Have him keep reporting: false reports", "Let him keep reporting. Every word we choose.",
        "*Her eyes light.* “Turn him.” *She considers the scout, who is nodding frantically.* “Rabbit that runs back to the fox with the wrong directions.” *She grins.* “I'll follow him every time. If he squeaks wrong, he's dinner.”",
        "Turned the rabbit. Smart. Big Cat plays long. I play long too. Good pack.", { awe: 3, corruption: 2 }),
      o("noble", "Ask him why he took the job", "Why did you take this job?",
        "*The scout's answer is small and miserable: debts, a sick mother, a Tribunal recruiter who promised a pension.* *Ying Xue listens, expressionless.* “Common story,” *she says.* “Half the rangers I knew had it.” *She looks at you.* “Doesn't make him safe.”",
        "Big Cat asked why. Rabbit had a reason. Rabbits always do. Doesn't change what's good for the pack.", { trust: 2, righteous: 1 }),
      o("charm", "Ask what he's reported about you so far", "What have you told them about me?",
        "*The scout stammers: weak heart, scholarly, coughs blood in winter, very gentle.* *Ying Xue snorts so hard she has to turn away.* “Gentle.” *Her shoulders shake.* “Coughs blood.” *She wipes her eyes.* “Somebody's been feeding him good lies. Not me. Wish it was me.”",
        "Weak heart. Gentle. Best thing I've heard all year. Somebody in this sect is very good.", { affection: 3 })
    ),
    S(
      "*She stands, knife in hand, beside the bound man.* “Rangers have one rule for scouts on our ground. Not a brazier rule. A real rule.” *Flat.* “They don't go home.” *She looks at you.* “Your ground. Your rule now. Say it and it's done.”",
      o("noble", "Let him go. Send him home with a warning", "Let him go. He goes home, and he tells them Cloudpeak spared him.",
        "*She watches you with the steady amber stare of something at the edge of the firelight.* *Then she cuts the cords with one stroke.* “Run, rabbit.” *He runs.* *She sheathes the knife.* “He'll talk. Tell them you're merciful.” *A sniff.* “Maybe that's what you want them to think.” *A shrug.* “Your hunt.”",
        "Let him go. Not my rule. His. He's got reasons I can't smell yet. I'll trust the nose that's bigger than mine.", { trust: 3, affection: 1, righteous: 2 },
        { setFlag: "yingxue_scout_spared" }),
      o("villain", "Your rule stands. He doesn't go home", "The ranger rule stands. He doesn't go home.",
        "*She nods once.* *She hauls the scout up by his collar and walks him toward the tree line without a word.* *She comes back alone an hour later, and brings you his boots.* “Good boots,” *she says.* “Shame.” *She sits down on your step as if nothing happened.*",
        "He gave the order like a pack leader. No wobble. I brought him the boots. That's our custom. He understood.", { awe: 4, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "yingxue_scout_killed" }),
      o("charm", "Hand him to Liu Qing. She'll make him sing", "Give him to Liu Qing. She'll make a much better use of him than either of us.",
        "*Ying Xue considers.* “Courtesan.” *She sniffs.* “She smells like orchids and lies. Good lies.” *She hauls the scout up.* “Fine. She can have him. If he's useless, I get him back.” *She drags him off, muttering.* “Waste of good boots.”",
        "Gave my catch to the courtesan. He's building a pack where everyone eats. Smart leader.", { affection: 2, awe: 2, corruption: 1 },
        { setFlag: "yingxue_scout_spared" })
    )
  ),

  talk(
    "yingxue_t05",
    "The Heiress's Fur",
    "banter",
    { minAffection: 40 },
    "Zhao Linyu sent Ying Xue a fine fur as a peace offering. Ying Xue burned it. Then she came to explain, at length, why her own fur is better.",
    S(
      "*There's a smell of burnt mink drifting over the ranger's lodge. Ying Xue sits on the step beside a small heap of ash, perfectly content.* “Heiress sent me a fur.” *Sniff.* “Fine fur. Southern mink.” *She points at the ash.* “Burned it.”",
      o("charm", "Ask what the heiress did to deserve it", "What did Zhao Linyu ever do to you?",
        "“Tried to buy my tomb maps.” *Flat.* “Two years ago. Offered gold.” *A slow grin.* “Sent her a map to a bear den.” *She pokes the ash with a stick.* “She's been trying to make up ever since. With furs.” *Deadpan:* “Bad furs.”",
        "He laughed at the bear den story. Everybody laughs at the bear den story. It's my best story.", { affection: 3 }),
      o("noble", "Point out it was probably a real peace offering", "That was probably a real peace offering, you know.",
        "*She shrugs.* “Probably.” *She pokes the ash.* “Didn't smell like a trick. Smelled like… trying.” *She sniffs the air before answering, and then doesn't answer.* “…Burned it anyway. Habit.” *She looks at you sidelong.* “Should I send her something back?”",
        "He thinks the heiress meant it. Maybe she did. I'll think about it. Not long.", { trust: 2, righteous: 1 }),
      o("villain", "Say the heiress wants your maps, not peace", "She doesn't want peace. She still wants your maps.",
        "“Course she does.” *Unbothered.* “Merchant. Always wants something.” *She sniffs.* “That's why I trust her more than the ones who pretend not to want anything.” *She looks at you.* “Like you. You want everything. You just don't pretend.”",
        "He sees the heiress the way I do. Wants things. Honest about it. Like him.", { awe: 2 })
    ),
    S(
      "*She stands and shrugs off her own heavy wolf-fur cloak, holding it up for inspection.* “THIS is a fur.” *She shakes it.* “Frost wolf. Pack leader. Biggest one. Killed it myself, winter I was twenty.” *She drapes it over your shoulders without asking.* “Feel that. Feel the weight.”",
      o("intimate", "Pull her under it with you", "Hold the cloak open and pull her under it with you.",
        "*She ends up pressed against your chest under her own cloak, startled, a very rare thing.* “…That's not how you inspect a fur.” *She doesn't move.* *After a moment, muffled:* “Okay. That's how you inspect a fur.”",
        "Under my own cloak. With him. Mink's never been this warm. Never will.", { affection: 4 }),
      o("charm", "Declare it the finest fur in the provinces", "This is the finest fur in the Nine Provinces. I'll tell the heiress so personally.",
        "*She looks deeply satisfied.* “Tell her.” *She smooths the fur on your shoulders, lingering.* “In front of people. Loud.” *A pause.* “…And then keep it. It's yours. Looks better on you.”",
        "Gave him my cloak. Didn't mean to. Did mean to. Looks right on him.", { affection: 3, trust: 1 }),
      o("noble", "Ask about the winter she was twenty", "Tell me about that winter.",
        "*She's quiet a moment.* “First winter alone. After the tomb.” *She runs her hand along the fur.* “Pack came for me. I was going back into the tomb, looking. Pack leader stood between me and the entrance.” *Flat:* “Killed him. Wore him. Went in anyway.”",
        "Told him about the winter. Not rule three exactly. Close. He didn't push.", { trust: 3, affection: 1 })
    ),
    S(
      "*Zhao Linyu herself, on the mountain on caravan business, appears at the lodge gate, holding a second fur and an expression of grim determination.* “Ying Xue. I'm told the first one was the wrong mink.” *Ying Xue stares at her. Then at you. Then back.* “…Big Cat. Help.”",
      o("noble", "Suggest she accept this one, graciously", "Accept it, Ying Xue. She walked up here herself.",
        "*Ying Xue sniffs the air for a long moment.* *Then she takes the fur, inspects it, and nods once.* “…Better mink.” *Linyu's face lights up.* *Ying Xue, deadpan:* “Still not as good as mine.” *Linyu:* “Noted.” *They don't quite smile at each other. Close.*",
        "Took the heiress's fur. Didn't burn it. Big Cat's making me soft. I'll bite someone later to make up for it.", { trust: 3, affection: 2, righteous: 1 }),
      o("charm", "Propose a fur contest, judged by you", "Settle it properly: a fur contest. I'll judge.",
        "*Both women look at you with identical narrowed eyes.* *Then, unexpectedly, both laugh.* *Linyu:* “He'll pick yours, he's wearing it.” *Ying Xue:* “Smart heiress.” *She takes the fur.* “Truce. One winter. Then I'm burning it.”",
        "Laughed with the heiress. That's never happened. Big Cat's fault. Everything good is his fault.", { affection: 3, jealousy: -1 }),
      o("villain", "Tell Linyu the maps aren't for sale, ever", "Tell her plainly: Ying Xue's maps aren't for sale. Not for any fur.",
        "*Linyu's expression flickers, then settles.* “…Understood. Not for sale.” *She holds out the fur anyway.* “It's not a bid. It's an apology.” *Ying Xue takes it, surprised.* *Later, privately:* “You stood between me and the heiress. Like the wolf at the tomb.” *Low:* “I like that.”",
        "He protected my maps. My secrets. My territory. Pack leader marks territory. He marked mine as mine.", { awe: 2, affection: 2 })
    )
  ),

  talk(
    "yingxue_t06",
    "The Frost Emperor's Tomb",
    "reaction",
    { minChapter: 7, minAffection: 40 },
    "Ying Xue watched what you did in the Frost Emperor's tomb when no one important was looking. She has been deciding what it means ever since.",
    S(
      "*She walks beside you on the north road, the glacier where the Frost Emperor's tomb lies glittering far behind.* “Watched you in the last chamber,” *she says.* “When no one important was looking.” *She runs a thumb along her knife's spine, the way she reads an old blaze on a tree.* “Most men show what they are when no one important's looking. Want to tell you what I saw.”",
      o("noble", "I resealed it", "I resealed the tomb. That blade would have frozen a province.",
        "*She nods slowly.* “Poured your own qi into the seals. I felt it from the doorway.” *A pause.* “Rangers don't do that. Rangers take.” *She looks at you.* “Took the long way home so I could walk beside you. You noticed?” *You did.* *She looks pleased.*",
        "He left the treasure. For a province he'll never see. Strange predator. Best kind.", { trust: 4, affection: 2, righteous: 2 },
        { req: { flag: "frost_sword_sealed" } }),
      o("villain", "I took it, and the luck inside it", "I took the sword and the luck asleep inside it, and left the hero a note.",
        "*A slow, deeply satisfied grin.* “The note.” *She laughs, short.* “Watched you write it. ‘With compliments.’” *One short, hard nod, a ranger's whole speech of approval.* “Blade bit your palm, then bowed. Never seen steel bow.” *Low:* “Never seen anything bow like that. Except me, maybe. Someday.”",
        "He took the hero's prize with a note. Best kill I've watched. Didn't even bleed.", { awe: 4, affection: 2, corruption: 2 },
        { req: { flag: "frost_sword_taken" } }),
      o("charm", "I left it, with a flaw only I can see", "I left it where he'd find it. With a flaw only I can see.",
        "*She sniffs, impressed.* “Wounded the deer. Let it run.” *She nods slowly.* “Bleeds out later. When you want.” *A sidelong look.* “Ranger trick. Old one. Didn't know lords knew it.”",
        "Left the blade broken inside. Patient. Like a snare. He hunts like the old rangers.", { awe: 3, affection: 1, corruption: 1 },
        { req: { flag: "frost_sword_cracked" } }),
      o("noble", "Ask what she saw", "Tell me what you saw.",
        "“Saw you think.” *Simply.* “Most men grab. You stood there a long time.” *She taps two fingers on her own breastbone, where a ranger keeps the map she doesn't write down.* “Means you're the kind who decides. Not the kind who wants.”",
        "He asked what I saw before telling me what he did. Good habit.", { trust: 2 })
    ),
    S(
      "“That tomb's under the glacier,” *she says.* “Third star-tomb's further north. Mine.” *She doesn't look at you.* “Inheritance chamber with Haoran's name on it. I buried it deeper. Something told me the boy it waited for would get me killed.” *The wind turns. She doesn't remark on it.* “Was it right? The something?”",
      o("noble", "Yes. You'd have died guiding him there", "It was right. In the Script you lead him to it and die in the trap that lets him escape.",
        "*She stops walking.* *For a long moment she doesn't move.* “…Three lines and a death.” *She sniffs the cold air, slow.* “Huh. Knew it. Smelled it.” *She starts walking again.* “Good nose. Saved my own life. Didn't know.”",
        "Three lines and a death. My nose saved me. Then Big Cat came. Now it's two noses.", { trust: 4, awe: 1 }),
      o("villain", "Yes. And we'll use that tomb as bait", "It was right. And one day we'll use that buried chamber as bait.",
        "*Her eyes glint.* “Bait.” *She considers.* “Lure him in. Wrong tunnels. Let him starve a bit. Get angry. Get luckier.” *A slow grin.* “Then eat.” *She bumps your shoulder.* “You think like winter.”",
        "He thinks like winter. Patient. Hungry. Cold. Best compliment I know.", { awe: 3, corruption: 2 }),
      o("intimate", "Say her instinct is the thing you trust most", "It was right. Your nose is the thing on this mountain I trust most.",
        "*She sniffs, embarrassed, a sound you've never heard her make.* “…Most.” *She walks closer, shoulder to shoulder.* “More than the queen's spymaster?” *You confirm.* *Very low:* “Good. Should.”",
        "Trusts my nose most. More than the spymaster. That's the best thing anyone's said to me since Lu.", { affection: 4, trust: 2 })
    ),
    S(
      "*The road forks: one way to Cloudpeak, one north toward the third tomb.* *She stops at the fork, looking north.* “Something's waking up there. Wolves are running south. I can smell it on the wind.” *Flat:* “Someday I'll go back in. Don't know if I'll ask you to come.”",
      o("noble", "Tell her you'll come whether she asks or not", "When you go, I'm coming. Whether you ask or not.",
        "*She stares north for the time snow takes to fill a footprint.* “Whether I ask.” *A slow breath.* “Rangers go into tombs alone. That's the rule.” *She turns toward Cloudpeak.* “…Wrong rule. Burning that one.” *She walks on.* “You're coming.”",
        "He's coming. Not asked. Burning the alone rule. Should've burned it seven years ago.", { trust: 4, affection: 3 }),
      o("charm", "Say you'll wait at the tomb mouth with mulled wine", "Then I'll wait at the tomb mouth with mulled wine for when you come out.",
        "*She snorts.* “Mulled wine.” *Pause.* “…With cloves?” *You promise cloves.* *She nods solemnly.* “Then I'll come out. Have to. Can't waste good wine.” *She bumps your shoulder hard.* “Still might ask you in. Bring two cups.”",
        "He'd wait with wine. With cloves. I'll come out of any tomb for that.", { affection: 3 }),
      o("villain", "Say the thing waking there might be worth eating", "Whatever's waking might be worth hunting. We'll go when it's fattest.",
        "*A slow grin.* “When it's fattest.” *She looks north, eyes bright.* “Beast that ate my brother. Waking up hungry. Getting bigger.” *Very soft:* “Let it grow, Big Cat. Then we eat it. Together.”",
        "Let it grow. Then eat it. The beast that took Lu. With him. I can wait for that.", { awe: 3, corruption: 2 }),
      o("intimate", "[Void Tribulation] Say whatever's waking will smell me coming now", "Whatever's waking up north, it'll smell me coming. I'm not the man who stood in that last chamber.",
        "*She turns from the fork and sniffs you, close and slow, the way she checks a trail.* “Smell different, Big Cat. Since the lightning.” *Sniff.* “Like the air after a strike. Like the sky got into you and couldn't find the way out.” *She looks north.* “Wolves came down the ridge this morning. Didn't run from you. Ran around you. Like you were weather.” *A slow, wolfish grin.* “Beast'll smell it too. Good. Let it wake up scared.” *She bumps your shoulder, hard.* “Still deciding if I ask you in. Getting easier.”",
        "He came back from Heaven's lightning smelling like a storm. The wolves went round him. I didn't. I walked closer.", { awe: 3, affection: 2 },
        { req: { realmIndex: 8 } })
    )
  ),

  talk(
    "yingxue_t07",
    "Wind's Turned",
    "romance",
    { minAffection: 55, minQuestStage: 2, minMilestones: 2 },
    "Since the kiss on the bloody snow, Ying Xue has stopped pretending she wants anything but you. She has, however, kept the rules of the hunt.",
    S(
      "*She drops from a tree onto the path in front of you, silent, and lands in a crouch.* “Been following you all morning.” *She stands, unhurried, and steps close enough that you can smell cold air and iron on her.* “Since the hunt, I keep wanting to do that again.” *Sniff.* “So do you. Can smell it. Wind's turned, Big Cat.”",
      o("charm", "Ask why she followed instead of asking", "You could just ask, instead of stalking me through the trees.",
        "“Could.” *She circles you once, slowly.* “Stalking's better. Builds appetite.” *She stops behind you and says, very close to your ear:* “Rangers don't ask. Rangers wait for the moment. Then they pounce.” *She doesn't pounce. Yet.*",
        "Circled him. He didn't turn. Didn't need to. Knew where I was. Big Cat.", { affection: 3, awe: 1 }),
      o("intimate", "Close the distance yourself", "Close the last of the distance before she can.",
        "*Her eyes widen: a hunter outmaneuvered.* *Then her teeth flash and she kisses you back the way she does everything, all at once and without apology, until you're backed against the tree she dropped from.* “…Cheat,” *she mutters against your mouth.* “I was going to pounce.”",
        "He pounced first. Nobody pounces on me first. Want him to do it again.", { affection: 4, jealousy: -1 }),
      o("noble", "Ask whether she's sure about this, about us", "Are you sure about this? About us?",
        "*She tilts her head, considering, sniffing the air.* “Sure as snow in winter.” *Flat.* “Been sure since the river.” *She steps closer.* “You're the one who smells unsure, Big Cat. Not about me. About something else.” *Pause.* “Tell me later. Kiss me now.”",
        "He asked if I'm sure. Sweet. He's the one with doubts. Not about me. About being worth it, maybe.", { trust: 3, affection: 2 })
    ),
    S(
      "*Later, sprawled together on a sun-warmed rock above the valley, her head on your chest, she speaks without opening her eyes.* “Some hunters wait.” *Sniff.* “Not me. Never have been. Bloody snow, remember? Didn't wait then either.” *Sniff.* “Neither do you. You just look patient. Under the face you're starving.” *Her hand spreads flat over your heart.* “For what?”",
      o("noble", "For a home that won't burn", "For a home that won't burn down around me. Again.",
        "*She lifts her head.* *She looks at you the way she looks at a fresh trail, deciding whether to follow it.* “Again.” *She lays her head back down.* “…Got it. Pack that stays. Den that stays.” *Very quiet:* “Lost mine too. Different fire. Same smell.”",
        "He wants a den that doesn't burn. So do I. Maybe we build one.", { trust: 4, affection: 2 }),
      o("villain", "For everything Heaven ever took from me", "For everything Heaven ever took from me. Back. With interest.",
        "*She grins against your chest.* “With interest.” *She shifts, propping her chin on your sternum to look at you.* “Thought so. Smelled it at the river.” *A slow, hungry smile.* “Starving wolf. Best kind. Never stops hunting.”",
        "Starving for revenge. I know that hunger. Lived on it seven years. His is bigger. Good.", { awe: 3, corruption: 1 }),
      o("intimate", "For this. Exactly this", "For this. A rock in the sun and you on my chest.",
        "*She lets the quiet settle like snow over tracks.* *Then, very softly, deadpan:* “…That's small, for a starving man.” *Her fingers curl into your robe.* “Good thing I'm big enough to fill it.”",
        "He said this. Me. The rock. That's all he's starving for. I can feed that. Every day.", { affection: 4, trust: 1 })
    ),
    S(
      "*She sits up, brushing her white hair out of her eyes, and looks at you seriously.* “Rangers mate for winter. One winter, then you see.” *She sniffs the wind, as if checking the season.* “I don't want one winter. Never said that to anyone.” *Flat:* “Your turn. What do you want?”",
      o("intimate", "Every winter. Every one", "Every winter. Every one there is.",
        "*She stares at you, then nods once, decisively, like a ranger choosing a trail.* “Every winter.” *She lies back down on your chest.* “Good. Saves me hunting for someone else.” *Muffled:* “Wasn't going to. Just so you know.”",
        "Every winter. He said every. I'm going to make sure there are a lot of winters.", { affection: 4, trust: 2, jealousy: -2 }),
      o("charm", "Start with this winter, and see", "Let's start with one winter. If you still like me by spring…",
        "“Spring.” *She snorts.* “I'll still like you by spring.” *She bites your shoulder, lightly.* “Question is if you'll survive the winter.” *Deadpan:* “I run hot. Hope you like blizzards.”",
        "One winter, he said. Teasing. He'll get every one. He knows.", { affection: 3, awe: 1 }),
      o("noble", "Tell her honestly: there are others in your life", "Honestly, you know there are others. I won't hide that from you.",
        "*She sniffs.* “Know.” *Unbothered.* “Smell them on you. Heiress. Courtesan. The fox-faced princess. The Queen, almost.” *She shrugs.* “Pack leader has a pack. Rangers don't mind.” *She sniffs the air.* “Just don't make me share the brazier spot.”",
        "He told me about the others. Didn't need to. Knew. He told me anyway. Honest wolf.", { trust: 3, affection: 2, jealousy: -1 })
    )
  ),

  talk(
    "yingxue_t08",
    "Seven Years Slow",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "In the third tomb, Ying Xue found her brother's bones and said ‘Sorry I was slow.’ Afterward, by the brazier, she broke rule three on her own.",
    S(
      "*The ranger's lodge, the night after you came back from the third tomb. Ying Xue has laid out the rules on the brazier hide again. She takes a stick of charcoal and, very deliberately, crosses out rule three.* “Lu was banging on the other side of the door,” *she says, staring into the coals.* “I held it. The beast stopped. So did the banging.”",
      o("intimate", "Sit close and let her talk", "Sit close against her side and let her talk.",
        "*She leans into you without seeming to notice.* “Rangers said I chose the band over my brother. They're right.” *She turns, and her amber eyes are dry and frightening.* “I'd do it again. You'd do it too. That's why I'm not scared to tell you.”",
        "Everyone else wants me to be sorry. He just understood. That's worse and better.", { affection: 4, trust: 3 }),
      o("noble", "Tell her she chose the many over the one", "You chose eleven lives over one. That's the cruellest arithmetic there is. You did it right.",
        "*Her jaw works.* “Right.” *She stares at the coals.* “Rangers say 'had to'. Queen says nothing. Tavern says 'poor girl'. You said right.” *A long breath.* “Right's better. Right I can carry.”",
        "Right. Not had to. Not poor girl. He thinks I did it right. Lu would've too. He'd have held the door for me.", { trust: 4, affection: 2, righteous: 1 }),
      o("villain", "Tell her you'd have done the same, without hesitation", "I'd have done the same. Without hesitating as long as you did.",
        "*She looks at you sharply.* *Then, slowly, nods.* “Thought so.” *She seems almost relieved.* “Hesitated three breaths. Lu banged three times.” *Flat:* “You'd have held it on the first. That's why you lead. I follow.”",
        "He'd have held it faster. Doesn't make me feel worse. Makes me feel like I chose the right pack leader.", { awe: 3, corruption: 1 }),
      o("noble", "Note she broke rule three herself, unasked", "You crossed out rule three yourself. I never asked.",
        "*She looks at the charcoal line through the rule.* “…Didn't.” *A slow breath.* “Told you I'd break it when I wanted. Not when you pushed.” *She leans her head on your shoulder.* “Wanted. Tonight. Because you waited.”",
        "He waited. Months. Never pushed. That's why I could. Rangers trust the ones who wait.", { trust: 4, affection: 3 },
        { req: { flag: "yingxue_rule_kept" } }),
      o("noble", "Remind her you already know his name", "You told me his name once, at this brazier. Lu. Tell me the rest.",
        "*She tilts her head, a tracker listening to the wind.* “You made me say it, that night.” *Flat, but not angry.* “Hated you for a week.” *She stares at the coals.* “…Was easier tonight. Because it was already out. Maybe that's what you wanted.”",
        "He pushed, back then. I hated it. Tonight it was easier. Maybe he knew. Maybe he just got lucky.", { trust: 3, awe: 1 },
        { req: { flag: "yingxue_rule_broken" } })
    ),
    S(
      "*She takes a ranger's knife from her belt: not hers. Older, rust-pitted. Lu's.* “Was still in his hand.” *She turns it over.* “Seven years. Kept his grip.” *A pause.* “Queen's coming tomorrow. Says she'll release half my oath. ‘Other half you can give where you like.’” *She looks at you.* “Want to know who I'm giving it to before I decide.”",
      o("noble", "Tell her she doesn't owe it to anyone", "You don't owe that half to anyone. Keep it for yourself, if you want.",
        "*She stares at you.* “Keep it.” *She snorts.* “Rangers don't keep oaths. We give them. That's what they're for.” *She looks at Lu's knife.* “…But I like that you said it.” *She burrows into her fur.* “Still giving it to you. Obviously.”",
        "He told me to keep it. That's why it's his. Stupid Big Cat.", { trust: 3, affection: 3 }),
      o("villain", "Tell her you'll take it, and what you'll do with it", "Give it to me. I'll point you at things worth killing, and you'll never be in a tomb alone again.",
        "*A slow, fierce grin.* “Never alone.” *She grips Lu's knife.* “Deal.” *She holds it out to you, hilt first.* “Then this goes on your wall. Lu's. So he sees who I hunt for now.”",
        "Pointed at things worth killing. Never alone. That's the best oath anyone ever offered me.", { awe: 3, affection: 2, corruption: 2 }),
      o("charm", "Offer to trade: half your oath for half hers", "Trade me. Half your oath, half mine.",
        "*She blinks.* “Pack leader swearing to the pack?” *She considers it, sniffing the air like checking for traps.* “…Never heard of it.” *Slowly:* “Good. Don't care. Deal.” *She spits in her palm and holds it out.*",
        "He swore half back. Pack leaders don't do that. Mine does.", { affection: 3, trust: 2 })
    ),
    S(
      "*Lu's knife lies on the brazier hide between you.* “Want to bury him here,” *she says.* “Cloudpeak. Under snow lotus. Where I can visit.” *She looks at you.* “First time in seven years I've wanted to stay anywhere long enough to visit a grave.” *Very flat:* “That's your fault.”",
      o("noble", "Choose the spot together, tomorrow", "We'll choose the spot together tomorrow. Somewhere high, where the wind comes from the north.",
        "*She nods slowly.* “North wind.” *She sniffs.* “He'd like that. Smelling home.” *She picks up Lu's knife and holds it against her chest.* “…Thanks.” *She freezes.* *She's never said it before.* “Didn't say that. Bringing you a deer tomorrow.”",
        "Said thanks. Out loud. First time. Bringing him a deer to fix it. A big one.", { trust: 4, affection: 3, righteous: 1 }),
      o("intimate", "Tell her you'll plant the snow lotus yourself", "I'll plant the snow lotus myself. Every year.",
        "*She looks at you the way she reads fresh snow: for where you have been.* *Then she leans in and presses her forehead to yours: a wolf's greeting.* “Every year,” *she says.* *Later, you'll find out she's never shown anyone that.* *Right now she just stays there, breathing.*",
        "Forehead to forehead. Wolf greeting. For pack. Only pack. He's pack.", { affection: 4, trust: 3 }),
      o("charm", "Ask what Lu would think of you", "What would Lu have thought of me?",
        "*She actually laughs: short, surprised.* “Lu?” *She thinks about it.* “He'd have tried to arm-wrestle you. Lost. Tried again. Lost. Bought you a drink.” *Softer:* “He'd have liked you. He liked anyone who could beat him and didn't brag.”",
        "Lu would've liked him. Haven't imagined Lu liking anyone in seven years. Imagined it just now.", { affection: 3, trust: 2 })
    )
  ),

  talk(
    "yingxue_t09",
    "Pray for Snow",
    "romance",
    { minAffection: 75, minQuestStage: 3, afterTalk: "yingxue_t07", minMilestones: 4 },
    "After the first blizzard, Ying Xue started praying for snow. This winter the wind listened, and she took you back to the same hut on the north pass. One pelt, on purpose.",
    S(
      "*She has been sniffing the sky every morning for a week. When the blizzard finally comes she is at your door with two packs before the first flake lands.* “Prayed for snow,” *she says flatly.* “Snow came. North pass. Same hut.” *By the time you reach it the wind is screaming and the door has to be forced shut against it.* *Inside: one pelt, a handful of kindling, a fire that won't last.* *Ying Xue sniffs the air, completely calm.* “Two days, this one. Three, if the wind's grateful.”",
      o("charm", "Ask if she planned this", "Did you plan this blizzard?",
        "“Can't plan weather.” *Flat.* *She's already unlacing her winter silks.* “Can pray for it. Did. Every night since the last one.” *A slow, entirely unrepentant look.* “Same hut. Same pelt. Didn't bring a second. On purpose.”",
        "He asked if I planned it. Didn't plan the snow. Asked for it. Planned the pelt. Big difference. Very little difference.", { affection: 3, awe: 1 }),
      o("noble", "Get the fire going first", "Build up the fire before anything else.",
        "*She watches you coax the kindling into flame, crouched beside you.* “Good fire,” *she says.* “Ranger fire. Small. Smart.” *She sits back on her heels.* “Did the fire first last time too. That's why I don't mind the rest.”",
        "He built the fire first. Again. Took care of the den. Then he looked at me. Again.", { trust: 3, affection: 2 }),
      o("intimate", "Spread the pelt and hold out your hand", "Spread the single pelt by the fire and hold out your hand.",
        "*She looks at your hand. Then at you.* *A slow smile, all teeth.* “Body heat,” *she says, taking it.* “Ranger survival.” *Amber eyes, unblinking.* “Not pretending it's practical this time. You know. I know.”",
        "He held out his hand. In a blizzard. Second-best invitation I've ever had. First was the last one.", { affection: 4 })
    ),
    S(
      "*Under the pelt her hands are as cold as ever, and you shiver exactly as you did the first time, and she laughs low in her throat exactly as she did then.* “Still shiver,” *she says, satisfied.* “Good. Means I'm doing it right.” *She settles her full weight on you, eyes glinting.* “Rule five's suspended. Squirm all you like, Big Cat.”",
      o("intimate", "Roll her under you, out of the cold", "Roll her beneath you, under the pelt, out of the draft.",
        "*She goes still, startled, outmaneuvered again, then her grin turns feral.* “There it is.” *She hooks a leg around yours.* “Predator under the gentle face.” *Her hands are warm now.* “Don't hold back. I'll know.”",
        "He doesn't hold back. Didn't think he would. Wanted to see. Saw.", { affection: 4, awe: 2, jealousy: -2 }),
      o("charm", "Complain her hands are freezing", "Your hands are freezing.",
        "“Your fault.” *She doesn't move them.* “You're the warm one.” *She slides them higher, deliberately.* “Rangers warm their hands on the biggest beast in the hut.” *A wicked look.* “That's you. Hold still.”",
        "Complained about my hands. Didn't stop me. Wanted me to keep going. Kept going.", { affection: 4 }),
      o("noble", "Ask her if she's warm enough", "Are you warm enough?",
        "*She stops.* *For a moment the wolf goes out of her face and something much younger looks at you.* “…First time anyone asked that in seven years.” *She buries her face in your neck.* “No. Hold tighter.”",
        "He asked if I'm warm. Like Lu used to. Didn't cry. Held tighter.", { trust: 4, affection: 3 })
    ),
    S(
      "*The fire is dying. The wind howls over the hut. She lifts her head, white hair tangled, amber eyes catching the last embers.* “Two days,” *she whispers.* “Nobody comes. Nobody looks.” *Her teeth graze your jaw.* “Say something true before the wind takes it.”",
      o("intimate", "‘You were never prey. Not once.’", "You were never prey. Not once. Not even in the tomb.",
        "*She goes still, then kisses you, fierce and certain, and pulls the pelt over both your heads.* *This time not even the wind gets a word in.*",
        "Prayed for snow. Got snow. Going to keep praying. Wind owes me now.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("charm", "'I'm praying for a third day.'", "I'm praying for a third day of snow.",
        "*She laughs against your throat, low and delighted.* “Third day.” *She bites, lightly.* “I'll tell the wind.” *The fire goes out. Neither of you notices.*",
        "Third day. I asked the wind. Wind listened. Best winter of my life.", { affection: 4, jealousy: -3 },
        { isFadeToBlack: true }),
      o("villain", "‘Mine. Every winter, every hunt.’", "Mine. Every winter, every hunt, every kill.",
        "*A shiver runs through her that has nothing to do with the cold.* “Yours,” *she growls, and it's a vow.* *She drags you down under the pelt, and the blizzard swallows everything.*",
        "His. Said it like an oath. Felt it like a collar. Want the collar. Want it real.", { affection: 3, awe: 3, corruption: 2, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "yingxue_t10",
    "Point Me at Something",
    "romance",
    { minAffection: 85, minQuestStage: 4 },
    "Ying Xue doesn't want a ring or a ribbon. She wants a collar of black-gold runes, and tomorrow she'll kneel for it in the snow. Tonight she laid out her knives and asked you for a first hunt.",
    S(
      "*Night in the ranger's lodge. Ying Xue kneels by the brazier in her white wolf-fur, every knife she owns laid out in a precise row on the hide before her, Lu's rusted one in the centre. Choosing.* *She doesn't look up when you come in.* “Tomorrow. In the snow, outside the Inner Pavilion.” *Flat.* “Not a ring. Not a ribbon. Heard the princess got runes. Want those.”",
      o("noble", "Ask why the runes and not a ring", "Why the runes? You could have any rank you like.",
        "*She sniffs the air.* “Rings are for people who might leave.” *She touches Lu's knife.* “Runes don't come off. Marks you. Everyone smells it.” *She looks up.* “Want everyone to smell it.”",
        "He asked why. Told him. Runes don't come off. Neither do I.", { trust: 3, affection: 2 }),
      o("charm", "Ask if she's been jealous of the princess", "Jealous of Feng Zhi, are we?",
        "“No.” *Instantly.* *Pause.* “…Little.” *Deadpan:* “She got hers first. I was tracking a scout.” *She sniffs.* “Won't happen again. Kneeling early this time.”",
        "Admitted I was jealous. Of the princess. Little bit. He laughed. Didn't mind.", { affection: 3, jealousy: -1 }),
      o("villain", "Inspect each knife before answering", "Walk the row of knives slowly, inspecting each one, before you say anything.",
        "*She watches you with total stillness.* *When you reach Lu's knife, you stop.* *She breathes out, very slowly.* “Knew you'd stop there.” *Low:* “That's the one that means it.”",
        "He inspected every blade. Stopped at Lu's. Knew which one mattered. Of course he did.", { awe: 3, trust: 1 })
    ),
    S(
      "“Court thinks you're soft. Fine. Let it.” *Her voice is low, almost gentle.* “Tomorrow I say the rest in front of them, properly. Tonight…” *she looks up, amber eyes steady* “…tell me you'll say yes when I do. Mean it. I'll smell it if you don't.”",
      o("villain", "Yes. Hound of Cloudpeak", "Yes. You'll be the Hound of Cloudpeak, and nothing that threatens me will ever sleep safely.",
        "*Her grin is pure wolf.* “Hound.” *She bows her head, baring the back of her neck to the brazier light.* “Mean it. Smell it.” *Low:* “Tomorrow. Put the runes there.”",
        "Hound. He named me a night early. Tomorrow it's real, and everything else is prey.", { awe: 4, affection: 3, corruption: 3, demon: 2 }),
      o("noble", "Yes, but she hunts for the pack, not just for you", "Yes. But you hunt for the whole pack. Everyone on this mountain, not just me.",
        "*She tilts her head.* “Whole pack.” *She considers.* “…Herb girl. Thunder idiot. The heiress.” *A long-suffering sigh.* “Fine. Even the heiress.” *She looks up.* “You lead a big pack. I'll guard the edges.”",
        "Whole pack. Even the heiress. He's making me guard everyone. Good leader. Annoying leader.", { trust: 4, affection: 2, righteous: 2 }),
      o("intimate", "Kneel to meet her eyes", "Kneel on the hide in front of her, so your eyes are level, and say yes.",
        "*Her nostrils flare once, and then she stops breathing altogether, like a hunter who has just heard the thing she was tracking breathe back.* *Pack leaders don't kneel to the pack.* “…Big Cat.” *Her voice cracks for the first time you've ever heard.* “Yes. Yes. Smelled it. You mean it.” *She presses her forehead to yours.*",
        "He knelt. To me. Pack leader knelt. Never seen it. Never will again. Don't need to.", { affection: 4, trust: 3 })
    ),
    S(
      "*She tilts her head back, baring her throat to the firelight: the same gesture as the first night on the lodge steps.* “Runes go there. Tomorrow.” *Her voice is low.* “Last thing tonight. Give me a first hunt. Something to go after, after. Name it. I'll bring you its heart by spring.”",
      o("villain", "Name the man in white at the Border Market", "The man in white at the Border Market, who pays for reports on me.",
        "*A wolf's smile.* “Man in white.” *She sniffs, as if he were already downwind.* “Day after the runes, I'm gone. By spring.” *She presses Lu's knife into your palm.* “Hold that till I'm back.”",
        "First hunt. Man in white. Already smell him. Tomorrow the runes, and then there's only his side of the door. Everything else is prey.", { affection: 4, trust: 3, awe: 4, corruption: 4, demon: 2 },
        { req: { awe: 50 } }),
      o("noble", "Name the beast's mate, still in the north", "The star-beast's mate. Still out there, still hungry. Before it finds another ranger.",
        "*She looks up at you, and her amber eyes are wet for the first time.* “For Lu.” *She touches her bare throat, where the runes will go.* “For all the slow ones.” *She sweeps up her knives.* “By spring, Big Cat.”",
        "First hunt is for Lu. And for every ranger who'll never have to hold a door. He gave me that.", { affection: 4, trust: 4, awe: 3, righteous: 2 }),
      o("charm", "Name a deer. For dinner. Tonight", "A deer. A fat one. For dinner tonight, with mulled wine, by your brazier.",
        "*She stares at you.* *Then she laughs (loud, startled, real) loud enough to rattle the lodge shutters.* “A DEER.” *She grabs her knives.* “Biggest one on the mountain. Pack leader eats first, night before the runes.” *At the door she turns back.* “With cloves. The wine. Don't forget.”",
        "A deer for dinner. First hunt for the pack leader, the night before the runes. Best hunt. Brought it back before moonrise. Cloves and everything.", { affection: 4, trust: 3, awe: 2 }),
      o("villain", "Name the scout's master; you remember the boots", "You brought me boots once. Bring me his master's.",
        "*Her grin is all teeth.* “His master's boots.” *She gathers her knives in one sweep.* “Remember the size?” *She doesn't wait for an answer.* “I do. Day after the runes.”",
        "Boots for boots. He remembered. Pack leader keeps the tally. So do I.", { affection: 3, trust: 3, awe: 4, corruption: 3, demon: 2 },
        { req: { flag: "yingxue_scout_killed" } })
    )
  ),
];

// =============================================================================================
// YAN FEIYAN — starved-out legion marshal; brotherhood (gallows humour, a list he never burned)
// Branches: yanfeiyan_ministers_spared / yanfeiyan_ministers_marked (t05) · yanfeiyan_list_told /
// yanfeiyan_list_hidden (t07). Reads the Qin Haoran and Bai Zhan vengeance flags.
// =============================================================================================

const yanfeiyan: CompanionTalk[] = [
  talk(
    "yanfeiyan_t01",
    "Have They Eaten?",
    "brotherhood",
    { minChapter: 6 },
    "Yan Feiyan made his first report as a Cloudpeak officer. It was entirely about rice. Then it wasn't.",
    S(
      "*The new barracks below the Celestial Martial Arena. Yan Feiyan stands at parade rest before you, thin as a fence-post, voice like gravel in a bucket.* “Morning report, My Lord. Eight hundred and four on the roll. Eight hundred and four fed. Eleven sick, all eating. Two fistfights over the last dumpling.” *Pause.* “Noted. Carried on.”",
      o("noble", "Ask whether he has eaten", "And you, Marshal? Have you eaten?",
        "*He blinks, as though the question were in a foreign language.* “…After the men, My Lord.” *You wait.* *He shifts.* “Haven't yet. Will.” *Long pause.* “Last man who asked me that was Tie Shan. Ten years back. Over a pot of boiled boot.”",
        "My Lord asked if I've eaten. Like it matters. Went and ate. Felt strange. Felt good.", { trust: 3, affection: 2 }),
      o("charm", "Ask who won the dumpling fight", "Who won the fight over the dumpling?",
        "*He rubs the rope-burn on his wrist.* “Neither. I ate it.” *Gravely:* “Command decision. Morale.” *Another twitch.* “…They're still arguing about it. Good sign. Starving men don't argue over dumplings. They just take them.”",
        "My Lord laughed at the dumpling. Men heard. They'll fight harder for a lord who laughs.", { affection: 3 }),
      o("villain", "Ask how many can fight now", "How many of them can fight?",
        "*Instantly:* “Five hundred today. Seven hundred in a month, fed right.” *He doesn't bristle.* “You fed them. You'll want them. Fair trade.” *A hard look.* “Just don't spend them stupid, My Lord. They've been spent stupid before.”",
        "Asked the commander's question. Fine. I'd ask it too. Watching how he spends.", { awe: 2, trust: 1 })
    ),
    S(
      "*He hands you a ledger: rations, stores, a column for each man's weight, week by week.* “They're putting it back on. Slowly.” *His finger stops on a line.* “Some of 'em hide food under their bunks still. Can't stop. I don't stop them.” *He looks up.* “I do it too. Pocket a bun. For the line.” *A grimace.* “There's no line.”",
      o("noble", "Tell him to keep pocketing buns as long as he needs", "Keep pocketing them. As long as you need to. There's no shame in it.",
        "*He's silent a moment.* “No shame.” *He pats his pocket. There's a bun in it.* “Han Feng says it's a soldier's sickness. Hunger in the head after it's gone from the belly.” *Gruff:* “Noted, My Lord. I'll keep 'em. Give 'em to the cook's kid.”",
        "My Lord said keep them. No order to stop. No pity. Just keep them. Right answer.", { trust: 3, affection: 2 }),
      o("charm", "Pocket a bun yourself, in solidarity", "Take a bun from the tray and pocket it yourself.",
        "*He stares at your pocket.* *Then he barks a laugh: hoarse, startled, real.* “For the line, My Lord?” *You nod gravely.* *He laughs harder, until he has to lean on the table.* “Gods. Gods. Ten years, and I'm still feeding ghosts.”",
        "My Lord stole a bun to make an old soldier laugh. There are worse men to follow. Most of them, actually.", { affection: 4 }),
      o("villain", "Note hungry men remember who fed them", "Hungry men remember forever who fed them. That's worth more than any oath.",
        "“True.” *He closes the ledger.* “Fed 'em once, they'll follow you. Fed 'em twice, they'll die for you.” *He looks at you squarely.* “You know that. That's why you fed 'em first.” *Not an accusation. An observation.*",
        "He fed them for loyalty. Doesn't matter why. They ate. I'll take any reason that ends with full bellies.", { awe: 2, corruption: 1 })
    ),
    S(
      "*He stands, squares his shoulders.* “One more thing in the report, My Lord. Not in the ledger.” *He doesn't ask how many. For once, he doesn't want the count.* “There's a hero riding north to put my head on a pike. I'm told you know his name and his day.” *He looks at you.* “I'd like to know if I'm worth more to you alive.”",
      o("noble", "Alive. Eight hundred men need their marshal", "Alive. Eight hundred men need their marshal more than any hero needs a story.",
        "*His jaw works.* “Eight hundred.” *He salutes, parade-ground perfect, though his hand shakes a little.* “Then I'll stay alive, My Lord. Out of discipline.” *Gruffly:* “Never been ordered to do that before. Noted.”",
        "Ordered to stay alive. First order like that in my career. I'll follow it to the letter.", { trust: 4, affection: 2, righteous: 1 }),
      o("villain", "Alive, and useful. We'll stage your death instead", "Alive. We'll give the hero his victory, and you'll keep your head. Staged.",
        "*He considers it like a battle plan.* “Staged.” *A slow nod.* “Lose on purpose. Never done that.” *A gap-toothed grin.* “Always lost by accident. Be a nice change.”",
        "Stage my own defeat. My Lord thinks three moves ahead. I'll learn to think two.", { awe: 3, affection: 1, corruption: 1 }),
      o("charm", "Alive. Who else would count the dumplings?", "Alive. Who else would count the dumplings?",
        "*He snorts.* “Fair point, My Lord.” *He tucks the ledger under his arm.* “Somebody's got to.” *At the door he stops.* “…Thank you.” *Then, quickly, before you can answer:* “Noted. Carrying on.”",
        "Said thank you. Didn't plan to. Slipped out. My Lord didn't make a thing of it. Good.", { affection: 3, trust: 1 })
    )
  ),

  talk(
    "yanfeiyan_t02",
    "Nineteen Days",
    "personal",
    { minAffection: 25 },
    "Yan Feiyan told you about the Iron Gate. Not the battle. The mornings.",
    S(
      "*Night on the barracks wall. He's sitting with his back to the parapet, looking north.* “Nineteen days at the Iron Gate,” *he says, without preamble.* “Everyone asks about the fighting. The fighting was easy. Hordes came, we killed them.” *He rubs his face.* “It was the mornings.”",
      o("noble", "Ask what happened in the mornings", "What happened in the mornings?",
        "“Ration list.” *Flat.* “Every morning, I decided who ate.” *He holds up his hands.* “These. Signed it. Nineteen times. Healthy men first: they could fight. Wounded next. Sick last.” *A long silence.* “Sick last.”",
        "Told him about the list. Not the names. Not yet. The list.", { trust: 3 }),
      o("intimate", "Sit beside him and look north too", "Sit beside him against the parapet and look north with him.",
        "*He lets the silence march past, eyes on the snow.* *Then:* “Snow looked like this. That last morning.” *He breathes out.* “Supply wagons were due. Never came. Ministers sold the grain in the capital for triple.” *His voice doesn't change at all.* “I knew by noon.”",
        "My Lord sat with me. Looked where I looked. Didn't ask. I told him anyway.", { affection: 3, trust: 2 }),
      o("villain", "Ask how many died because of the list", "How many died because of the list?",
        "*He answers instantly, the way a man answers a question he asks himself every night.* “Three hundred and twelve. Hunger directly. Rest died fighting, weak.” *He looks at you.* “I know every name. Three hundred and twelve.”",
        "Asked the number. Men ask about the fighting. He asked the number. I know it like my own name.", { awe: 2, trust: 1 })
    ),
    S(
      "“I ate last,” *he says.* “Every day. Not noble. Practical. Officer who eats first gets a knife in the back.” *A rasping laugh.* “Ate last and still lived. Healthy men, wounded men, died around me. I lived on snow and boot leather.” *He looks at his hands.* “Why me, My Lord? You read the sky. Why me?”",
      o("noble", "Because someone had to lead the eight hundred out", "Because eight hundred men needed someone to walk them out. You were that someone.",
        "*He's quiet.* “Walk them out.” *He nods slowly.* “Did that. Broke the ministers' grain city. Fed them.” *A long breath.* “Got called a traitor for it.” *A rough smile.* “Worth it. Every man who ate. Worth it.”",
        "My Lord says I lived to lead them out. Rather believe that than luck.", { trust: 3, affection: 2, righteous: 1 }),
      o("villain", "Because the Script needed a rebel general to kill later", "Because the Script needed a rebel general for its hero to defeat. You were kept alive to die on cue.",
        "*His hand stops on the parapet stone, flat, like a man feeling for a tremor in a wall.* “Kept.” *He spits over the parapet.* “Like a pig fattened for New Year.” *He counts something under his breath, and stops.* “…Good to know. Changes nothing. Changes everything.” *He stands.* “I'll die when I choose, My Lord. Not on cue.”",
        "Kept alive for slaughter. Like the ministers kept the grain. Heaven's just another minister.", { awe: 3, corruption: 1 }),
      o("charm", "Because you're too stubborn to die hungry", "Because you're too stubborn to die while anyone else is still hungry.",
        "*A bark of laughter.* “Stubborn.” *He nods.* “Han Feng says the same. Says I'll live to a hundred out of spite.” *He pats his pocket: the bun.* “Maybe.” *Softer:* “Still carrying a bun for a line that isn't there, My Lord.”",
        "Stubborn. That I can believe. Better than chosen. Better than kept.", { affection: 3 })
    ),
    S(
      "*He looks north for a sentry’s turn.* “Never told anyone about the mornings. My shield-brother was there; he knows. Nobody else.” *He turns.* “Why'd I tell you? Ten years, I didn't tell anyone.”",
      o("noble", "Because I'll carry it with you now", "Because you needed someone to carry part of it. I will.",
        "*His eyes are wet; he doesn't wipe them.* “Carry it.” *He grips the parapet.* “Can't put it down, My Lord. Tried.” *Low:* “Lighter with two, though. Noted.”",
        "Lighter with two. Didn't know. Should've known. My shield-brother tried to tell me ten years ago.", { trust: 4, affection: 2 }),
      o("charm", "Because I fed you first, and you can't help yourself", "Because I fed your men first. You'd tell me anything after that.",
        "*A rough laugh.* “True.” *He shakes his head.* “Cheap, aren't I? Bowl of rice and I'm spilling my guts.” *He sobers.* “Not cheap. You know it wasn't the rice. It was who you fed first.”",
        "He made a joke so I wouldn't have to be sad. Kind man under the gentle face. Or a clever one. Both.", { affection: 3, trust: 1 }),
      o("villain", "Because you know I'll use it well", "Because you know I'll use what you tell me well.",
        "*He considers that.* “Use it.” *A slow nod.* “Yeah. Ministers used my men badly. You'll use the story well.” *He looks at you squarely.* “Make the ministers pay with it. That's all I ask.”",
        "He'll use it. Good. Something should come of those mornings besides graves.", { awe: 2, corruption: 1 })
    )
  ),

  talk(
    "yanfeiyan_t03",
    "The Bandit General",
    "lore",
    { minAffection: 30 },
    "You told Yan Feiyan exactly what the Script wrote for him. He took it like a field report and asked about logistics.",
    S(
      "*He finds you in the war room with a map of Frostveil's border and a handful of wooden markers.* “Show me, My Lord.” *He sets down one red marker.* “The hero's ride. The Script's version. Where do I die?”",
      o("noble", "Show him plainly on the map", "Lay out the hero's route plainly: here's the border, here's the single combat, here's where your legion scatters.",
        "*He studies it like a battle plan.* “Single combat.” *He taps the spot.* “Stupid. I'd never accept single combat with eight hundred behind me.” *A grunt.* “Unless…” *He looks at you.* “Unless the men were starving. And he offered to feed them if I lost.”",
        "Read the Script like a war map. Saw the trap at once. Hunger. Always hunger.", { trust: 3, awe: 1 }),
      o("villain", "Show him, and point out what the hero gains", "Show him the route, and what Qin Haoran gains: glory, a captured banner, the Snow Queen's favour.",
        "*He sets down a second marker for the Queen.* “So I'm the toll.” *He spits.* “Hero pays my head to cross into her favour.” *His eyes narrow.* “Ministers used my men as a toll once. Not again.”",
        "I'm a toll on a hero's road. Heaven's a minister after all. Same game. I know the game.", { awe: 2, corruption: 1 }),
      o("charm", "Note he dies very heroically, at least", "On the bright side, you die very heroically. There's a speech.",
        "*He stares at you.* “A speech.” *Deadpan:* “What do I say?” *You recite it. He listens, expression growing more pained.* “…'Tell my men I died free'? I'd never say that. I'd say 'feed my men, you bastard'.” *He grins.* “Better speech.”",
        "Bad speech. Mine's better. My Lord laughed at mine. Good.", { affection: 3 })
    ),
    S(
      "“Here's what I don't get.” *He pushes the markers around.* “Why a bandit general? I'm nobody. A marshal of a dead legion.” *He looks up.* “Heaven's got kings to give its hero. Why me?”",
      o("noble", "Because heroes need villains who look like villains", "Because heroes need villains that look like villains. A ragged rebel looks right.",
        "*He snorts.* “Ragged.” *He looks at his rusted armour.* “Fair.” *Then, slower:* “So the costume makes the villain. Not what you did.” *A long breath.* “Ministers sold grain in silk. I broke a granary in rags. I'm the villain.” *He laughs, rough.* “Course I am.”",
        "Costume makes the villain. Heaven dresses its villains in rags and its thieves in silk.", { trust: 3, righteous: 1 }),
      o("villain", "Because no one will mourn eight hundred deserters", "Because no one mourns eight hundred deserters. You're cheap to kill.",
        "*He sets his jaw the way men do on the nineteenth day.* “Cheap.” *His voice is very quiet.* “That's what the ministers thought. Cheap men. Expendable.” *He sets down the marker very carefully.* “I've been cheap before. I'd like to be expensive, My Lord. Very.”",
        "Cheap. Heaven thinks we're cheap. I'll make our deaths cost more than Heaven can pay.", { awe: 3, corruption: 2 }),
      o("charm", "Because you're the only general it couldn't buy", "Because you're the only general in the north who can't be bought. Heaven hates what it can't buy.",
        "*A slow grin.* “Can't be bought.” *He seems to like that.* “True. Ministers tried. Offered me a dukedom to leave the men.” *He shrugs.* “Ate the dukedom's dinner. Left with the men.”",
        "Can't be bought. My Lord says that's why Heaven wants me dead. Proudest thing anyone's said about me.", { affection: 3, awe: 1 })
    ),
    S(
      "*He sweeps the markers off the map.* “So. The boy's coming. Duel on the border. What's your play, My Lord?” *He folds his arms.* “I'll follow it. I'd just like to know if I'm a piece or a player.”",
      o("villain", "A player. We stage it together", "A player. We'll stage the defeat together: your men vanish, reappear in my colours. The boy rides off with a banner and a story.",
        "*He thinks it through, the way he'd think through a siege.* “Lose on purpose. Scatter on purpose. Regroup at Cloudpeak.” *A gap-toothed grin.* “And the boy keeps growing. Luckier. Fatter.” *He looks at you sidelong.* “You're farming him.” *A short bark.* “Glad I'm on this side of the field.”",
        "Farming the hero. Like I farmed millet. Patiently. Then all at once. Good general.", { awe: 3, affection: 2, corruption: 2 }),
      o("noble", "A player. You choose whether to fight at all", "A player. You choose whether to fight him at all. I'll back either.",
        "*He's surprised.* “Choose.” *He considers.* “…Wouldn't fight. Boy's not my enemy. Ministers are.” *He looks at you.* “But if not fighting means the Script sends worse…” *He sighs.* “Give me the play, My Lord. I'll choose it. That's choosing.”",
        "He gave me the choice. I gave it back. That's how real officers work. Trust both ways.", { trust: 3, affection: 2 }),
      o("charm", "A player, who gets to write a better speech", "A player. And you'll get to give the speech you want. ‘Feed my men, you bastard.’",
        "*He laughs, hard and hoarse.* “In front of the hero?” *You nod.* “In front of the bards?” *You nod.* *He wipes his eyes.* “Gods, My Lord. That's worth losing for.”",
        "Going to say it in front of the bards. Feed my men, you bastard. Best line in the story.", { affection: 4 })
    )
  ),

  talk(
    "yanfeiyan_t04",
    "Granary Inspection",
    "banter",
    { minAffection: 35 },
    "Yan Feiyan inspects the granary three times a day. Today you came along. So did three recruits who had wasted rice.",
    S(
      "*Dawn. He walks the granary end to end, running his hand along every sack, counting under his breath.* “Third inspection, My Lord.” *Pat. Count.* “Full.” *Pat.* “Still full.” *He stops.* “Old habits. Han Feng says it's madness. I say it's arithmetic.”",
      o("charm", "Count with him, aloud", "Walk beside him and count the sacks aloud with him.",
        "*He stops, startled, then keeps going, counting louder.* *By the far wall you're both nearly shouting numbers.* *Three recruits peering in the door look terrified.* “Four hundred and twelve,” *he finishes, satisfied.* “Full. Noted.” *He glances at you.* “You count like a quartermaster, My Lord.”",
        "My Lord counted sacks with me. Out loud. The recruits think we're both mad. Good. Keeps them alert.", { affection: 3 }),
      o("noble", "Ask what he sees when he looks at them", "What do you see, when you look at all these sacks?",
        "*He's quiet a moment, hand on a sack.* “Faces.” *Simple.* “Every sack's a man who eats this winter.” *He moves to the next.* “At the Gate I counted sacks too. Got fewer every day.” *A rough breath.* “Here they don't. Have to check. Every day. Make sure.”",
        "Told him about the faces. Didn't mean to. He asks the right questions.", { trust: 3, affection: 1 }),
      o("villain", "Note a full granary is a weapon", "A full granary is the most dangerous weapon in the north. Whoever holds it holds the armies.",
        "“Aye.” *He nods slowly.* “Ministers knew that. Starved my men with it.” *He pats a sack.* “Now I hold one. For you.” *He looks at you.* “Never use it to starve anyone, My Lord. That's my one ask.”",
        "He sees grain as a weapon. It is. Asked him never to aim it at the hungry. He'll remember.", { awe: 2, trust: 1 }),
      o("noble", "[Renowned] Tell him the grain comes to us now", "You don't need to beg for it any more, Marshal. Farmers bring it to us.",
        "*He stops mid-pat.* “Bring it.” *He looks down the long row of sacks.* “Heard it in the market. Three provinces sell to Cloudpeak first. Your name, My Lord.” *He pats the nearest sack, slowly.* “Ten years I begged for grain. Never thought I'd serve a name the grain walks towards.” *A rough breath.* “Still counting. Noted. Just slower.”",
        "Grain walks to his name. I spent ten years chasing wagons. Now they find us. I'll still count them.", { trust: 3, affection: 2, awe: 1 },
        { req: { renown: 40 } })
    ),
    S(
      "*He turns to the three recruits at the door, who have been caught leaving half their rice at the morning meal.* “You three.” *His voice drops into the parade-ground register.* “Food left on a plate.” *Silence.* “My Lord. Shall I tell them the punishment, or will you?”",
      o("charm", "Let him do it; you want to watch", "Your granary, Marshal. I'd like to watch.",
        "*He turns back to the recruits.* “Every sack. Up the mountain. To the Spirit Kitchen.” *Pause.* “All of them.” *The recruits blanch.* *He adds, gravely:* “And then you'll eat a full bowl. Every grain.” *To you, aside:* “Works every time.”",
        "My Lord watched me work. Didn't take over. Good lord. Lets officers be officers.", { affection: 2, trust: 2 }),
      o("noble", "Tell the recruits about the Iron Gate", "Before he punishes them, tell them why it matters.",
        "*He hesitates, then speaks to the recruits plainly: nineteen days, the list, the snow.* *The recruits go very quiet.* *When he's done, one of them, without being told, picks up a sack and starts up the mountain.* *Yan Feiyan watches him go.* “…Huh. Never told them before.”",
        "Told the boys about the Gate. Didn't have to punish them after. My Lord knew that would happen.", { trust: 3, righteous: 2 }),
      o("villain", "Double the punishment", "Make it two trips. Waste is a disease; cut it out early.",
        "*He nods approvingly.* “Two trips.” *The recruits groan.* *He leans toward you.* “Harsh, My Lord.” *A gap-toothed grin.* “Good. They'll remember. Remembering keeps men alive.”",
        "My Lord's harder than me about waste. Didn't think anyone was. Respect.", { awe: 2, corruption: 1 })
    ),
    S(
      "*The recruits gone, he sits on a sack and pulls a dried bun from his pocket, then another, then a third.* *He stares at them.* “…Didn't even notice I took these.” *He offers you one.* “Want a bun, My Lord? For the line.”",
      o("charm", "Take it, and eat it ceremonially", "Take it, bow, and eat it with great ceremony.",
        "*He laughs until he has to wipe his eyes.* “Ceremony.” *He eats his own the same way, with an exaggerated bow.* *Between bites:* “Han Feng'll want in. He'll want wine with it.” *He sobers, just slightly.* “…Good to share a bun, My Lord. Used to share one between four.”",
        "Shared a bun. One each, now. Not one between four. My Lord doesn't know how much that is. Maybe he does.", { affection: 4 }),
      o("noble", "Suggest he give them to the cook's child", "Give them to the cook's child. She'll love them more than we would.",
        "*He considers the buns.* “Cook's kid.” *He nods.* “She likes the sweet ones.” *He tucks them away carefully.* “Ten years I've been feeding ghosts. Better to feed a kid.” *A rough breath.* “Noted, My Lord.”",
        "Feed the kid, not the ghosts. Good order. Easiest order I ever followed.", { trust: 3, affection: 2, righteous: 1 }),
      o("intimate", "Ask who he used to share them with", "Who did you share the last bun with, at the Gate?",
        "*He goes still, bun halfway to his mouth.* “…Young lad. Sick list.” *He turns the bun over once, looking for something on the underside.* “Gave him half. Shouldn't have; he was going to die anyway. Did it anyway.” *He sets the bun down.* “Don't remember his face. I remember his hands. Shaking.”",
        "Told him about the half-bun. The sick boy's hands. Won't tell him the name. Not yet. Can't.", { trust: 3, affection: 2 })
    )
  ),

  talk(
    "yanfeiyan_t05",
    "The Ministers Who Sold the Grain",
    "personal",
    { minAffection: 40 },
    "Yan Feiyan named the three ministers who sold his legion's grain. He asked what a lord does with a list like that.",
    S(
      "*He lays three wooden tablets on your desk, each carved with a name.* “Minister of Revenue. Minister of Granaries. Vice-Minister of the Northern Roads.” *Flat.* “They sold our wagons in the capital for triple. I carved these the night I broke their grain city.” *He looks up.* “Still alive. All three. Fat.”",
      o("noble", "Ask what justice he wants", "What does justice look like to you?",
        "*He turns the first tablet face down before he answers.* “Them hungry.” *Simply.* “Not dead. Hungry. For nineteen days. Ration list, signed by me.” *A grim little smile.* “Then they'd understand. Then I'd forgive 'em. Maybe.”",
        "He asked what I want. Not what's fair. What I want. Hunger. That's all.", { trust: 3, righteous: 1 }),
      o("villain", "Say you already know where they live", "I know where all three live. Their houses, their debts, their mistresses.",
        "*His hand closes on the tablets.* “Their houses.” *A long breath.* “Ten years I've wanted those addresses.” *He looks at you, very steady.* “You're giving me the choice, My Lord. Or you're giving me the temptation. Which?”",
        "He has their addresses. My hands want them. My head's asking why he's offering.", { awe: 3, corruption: 1 }),
      o("charm", "Note the Minister of Granaries is now very fat", "The Minister of Granaries has grown so fat he needs four bearers for his palanquin.",
        "*A bark of laughter.* “Four bearers!” *He wipes his eyes.* “Ate my men's rations and grew so fat four men have to carry him.” *He sobers, but not entirely.* “…Justice has a sense of humour, My Lord.”",
        "Four bearers. Gods. That's the best news I've heard in ten years.", { affection: 3 })
    ),
    S(
      "“The old court called me a traitor.” *He sets the tablets in a row.* “For breaking the grain city. Not for losing two thousand men; that was 'acceptable losses'. For feeding the rest.” *His voice cracks.* “Who was the traitor, My Lord? Them, or me?”",
      o("noble", "Them. You kept faith with your men", "Them. You kept faith with your men. They kept faith with their purses.",
        "*He breathes out slowly.* “Kept faith.” *He touches the third tablet.* “Han Feng says the same. He was disgraced by the same court.” *A rough laugh.* “Two traitors drinking to the court's collapse. We do it every month.”",
        "Them. My Lord says them. I knew it. I needed to hear it from someone who reads the sky.", { trust: 3, affection: 2, righteous: 2 }),
      o("villain", "Both. And only one of you is still hungry", "Both of you, by their law. But only one of you is still hungry. That's the one that wins.",
        "*He considers.* “Still hungry.” *A slow, hard nod.* “Yeah. They're fat. Fat men don't fight.” *He grips the tablets.* “I'm still hungry, My Lord. Ten years.”",
        "Both traitors. Only one hungry. I'm the hungry one. Hungry wins.", { awe: 2, corruption: 2 }),
      o("charm", "The Script calls you the traitor. That settles it", "The Script calls you the bandit. That settles it: you're obviously the good one.",
        "*He laughs, startled.* “Heaven calls me the bad guy, so I'm the good guy?” *He considers it.* “…That's terrible logic, My Lord.” *A grin.* “I'll take it.”",
        "Terrible logic. Good result. That's how My Lord works.", { affection: 3 })
    ),
    S(
      "*He pushes the three tablets across the desk toward you.* “Here. I've carried them ten years. Can't decide. Never could.” *He stands at parade rest.* “Your call, My Lord. Mark them, or let them rot in peace. Either way, I'll stop carrying them.”",
      o("noble", "Let them rot. Burn the tablets", "Burn them. The ministers will rot on their own. Your men are fed. That's the victory.",
        "*He watches you hold the first tablet to the lamp.* *It catches slowly.* “…Ten years.” *He watches all three burn.* “Feels lighter than I thought. Feels heavier too.” *He salutes.* “Noted, My Lord. Carrying on. Without them.”",
        "Burned. Ten years of carved names. My Lord's right. The men are fed. That's the win.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "yanfeiyan_ministers_spared" }),
      o("villain", "Mark them. Hunger, nineteen days, by your hand", "Keep them. One day you'll sign their ration list: nineteen days, by your hand.",
        "*A slow, terrible grin.* “By my hand.” *He takes the tablets back and tucks them inside his armour, over his heart.* “Nineteen days. Healthy first. Sick last.” *Low:* “Thank you, My Lord. I'll wait. I'm good at waiting hungry.”",
        "He'll give me their ration list. One day. I'll wait. I can wait forever on that.", { awe: 3, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "yanfeiyan_ministers_marked" }),
      o("charm", "Send them a ration of millet each, anonymously", "Send each of them one bowl of plain millet. Anonymously. Every year, on the day the Gate fell.",
        "*He stares at you.* *Then he laughs so hard he has to sit down.* “A bowl of millet.” *He wheezes.* “They'll know. They'll know exactly what it means.” *He wipes his eyes.* “They'll never sleep that night. Every year.” *He keeps the tablets.* “I'll do the delivering.”",
        "A bowl of millet every year. Better than a knife. They'll wonder who else knows. Forever.", { affection: 3, awe: 2 },
        { setFlag: "yanfeiyan_ministers_spared" })
    )
  ),

  talk(
    "yanfeiyan_t06",
    "The Boy on the Lake",
    "reaction",
    { minChapter: 7, minAffection: 40 },
    "Yan Feiyan watched the destined duel on the frozen lake from the shore with his officers. He had professional opinions about the hero, and about you.",
    S(
      "*He's in the barracks mess with his officers, re-enacting the duel on the frozen lake with bowls and chopsticks.* “…and then the ice goes, and the boy goes in, and My Lord just…” *He sees you and stands at once.* “My Lord. We were reviewing tactics.” *Pause.* “Would you tell it? Officers want to hear it from you.”",
      o("noble", "Tell how you pulled him out and let his destiny go", "I hauled him out by the collar, dripping. Whatever Heaven lent him, I sent back on the wind. He went home a swordsman like any other.",
        "*The officers murmur.* *Yan Feiyan nods slowly.* “Pulled out the enemy. Sent him home.” *He looks at his men.* “That's a commander, lads. Doesn't waste a life, even Heaven's.” *To you:* “Boy fought well. Deserved better than his script. Got it.”",
        "My Lord spared the boy who was sent to kill me. And gave him a better life. Good commander.", { trust: 3, affection: 2, righteous: 2 },
        { req: { flag: "qin_haoran_released" } }),
      o("villain", "Tell how you took his destiny as he floundered", "I gathered his destiny while he floundered. He crawled out ordinary.",
        "*The officers go quiet.* *Yan Feiyan considers this, then nods once, grim.* “Took the spoils off the field.” *He looks at his men.* “That's war, lads. The boy came to kill us.” *To you, quieter:* “Left him alive, though. Noted.”",
        "Took the boy's luck. Left the boy. Spoils, not slaughter. I can follow that.", { awe: 3, corruption: 2 },
        { req: { flag: "qin_haoran_harvested" } }),
      o("charm", "Tell how you saved him theatrically for a life-debt", "I saved him in front of the whole court, very theatrically. He swore me a life-debt.",
        "*The officers laugh.* *Yan Feiyan grins.* “Theatrical.” *He slaps the table.* “Boy who was riding north for my head now owes his life to my lord.” *He raises his cup.* “To the bandit general's revenge. Never had to lift a sword.”",
        "The boy owes My Lord his life. And My Lord is mine. Funny how roads turn.", { affection: 3, awe: 2, corruption: 1 },
        { req: { flag: "qin_haoran_exploited" } }),
      o("noble", "Ask what the officers saw from the shore", "First tell me what you saw from the shore.",
        "“Saw a lucky boy step on cursed ice.” *Gruff.* “And a lord who didn't wobble.” *He shrugs.* “That's all a soldier needs to see.”",
        "My Lord wanted our view first. Officers liked that.", { trust: 2 })
    ),
    S(
      "*The officers dismissed, he stays behind, turning a chopstick in his fingers.* “The boy. Qin Haoran. Before the lake, he rode past our old camp. Didn't know it was us.” *A pause.* “Gave my sentries his own rations. Said soldiers shouldn't go hungry.” *He looks up.* “The boy Heaven sent to kill me fed my men. How do I hate him, My Lord?”",
      o("noble", "You don't have to. He wasn't your enemy", "You don't have to hate him. He was never your enemy. The Script was.",
        "*He sets the chopstick down.* “Never my enemy.” *He breathes out.* “Good. Didn't want to hate a boy who feeds soldiers.” *A rough smile.* “Ministers, I can hate. Boy, no.”",
        "Don't have to hate him. My Lord gives permissions I didn't know I needed.", { trust: 3, righteous: 1 }),
      o("villain", "Generosity is part of the hero's role. Don't be fooled", "Kindness to soldiers is part of a hero's script. It makes the bards love him.",
        "*He frowns.* “Part of the script.” *He picks up the chopstick, snaps it.* “…Maybe.” *He lines the halves up side by side, as if they might be re-joined.* “Rice tasted real, though. My sentries ate it.” *He looks at you.* “Script or not, they ate.”",
        "My Lord says the kindness was scripted. Rice was real. I'll keep the rice.", { awe: 2, trust: 1 }),
      o("charm", "Suggest he buy the boy a drink someday", "Buy him a drink someday. Tell him whose sentries he fed.",
        "*He laughs.* “The bandit general buys the hero a drink.” *He thinks.* “…He'd faint.” *A gap-toothed grin.* “Then he'd buy the second round. That kind of boy.” *He nods.* “Someday, My Lord.”",
        "Buy the hero a drink. My Lord's mad. Good mad. I'll do it.", { affection: 3 })
    ),
    S(
      "*He stands, squares his shoulders.* “Officers want to know, My Lord. Next lucky boy who comes north: do we fight him, farm him or feed him?” *A pause.* “I've told them I'll ask. They'll follow whatever you say. So will I.”",
      o("noble", "Feed him first. Then see", "Feed him first. Then we'll see what kind of man he is.",
        "*He laughs, hoarse and approving.* “Feed him first.” *He salutes.* “That's the Cloudpeak way, lads'll say.” *At the door:* “Wish the old court had that rule.”",
        "Feed him first. My Lord's whole philosophy. I'll put it on the barracks wall.", { trust: 3, affection: 2, righteous: 2 }),
      o("villain", "Farm him. Let him grow. Then harvest", "Farm him. Let him grow fat on Heaven's luck. Then we harvest, at the peak.",
        "*He nods slowly.* “Like millet.” *A grim grin.* “Plant, water, wait. Then all at once.” *He salutes.* “Officers'll understand that. Half of 'em were farmers.”",
        "My Lord farms heroes like I farmed millet. Patiently. Then all at once.", { awe: 3, corruption: 2 }),
      o("charm", "Depends on whether he brings his own rations", "Depends. Does he bring his own rations?",
        "*A bark of laughter.* “Ha! If he brings rations, he's a guest!” *He wipes his eyes.* “If he eats ours, he's a recruit.” *He salutes, grinning.* “Clear orders, My Lord. Best I've had.”",
        "Rations decide. Best rule of engagement I've ever heard. Han Feng will love it.", { affection: 3 }),
      o("villain", "[Dread] They've stopped coming north. Tell the officers why", "Tell your officers the truth: the lucky boys have started riding the long way round my mountain.",
        "*A grim bark of a laugh.* “Noticed, My Lord.” *He lays a chopstick across the bowls like a border.* “Scouts saw two this season. Fine horses, fine swords, destinies you could smell from the ridge. Both turned at the border stone when they read whose mountain it was.” *He looks at the bowls a long moment.* “Iron Gate never scared anyone. We starved, and they laughed.” *Flat:* “Don't mind you being feared, My Lord. Long as it's you they fear, and not your soldiers' hunger.” *He salutes.* “I'll tell the lads. They'll sleep better. Then they'll sharpen everything, in case the brave one comes anyway.”",
        "Heroes turn their horses at his border stone. At mine they rode through and took the grain. Don't know if it's pride I feel. It's close.", { awe: 3, trust: 1 },
        { req: { dread: 45 } })
    )
  ),

  talk(
    "yanfeiyan_t07",
    "The Bottom of the List",
    "personal",
    { minAffection: 55 },
    "Yan Feiyan told you the name at the bottom of his ration list. He has carried it for ten years. He asked what to do about the man who carries a gilded spear.",
    S(
      "*Late on the barracks wall. He's holding a folded, water-stained paper: the original Iron Gate ration list.* “Never burned it.” *He doesn't open it.* “Every year on the anniversary I read the names. Stop at the sick ones. Can't say them.” *He looks at the Grand Mountain Gate, where Bai Zhan's lantern burns.* “One name I can't say most of all.”",
      o("noble", "Ask him the name, gently", "Whose name?",
        "*A long, terrible silence.* “…Bai Ke.” *He says it like a stone dropped down a well.* “Young lad. Sick. Clever. Wrote letters home every week.” *His voice cracks.* “His brother's at your gate, My Lord. With a spear. I see him every day.”",
        "Said it. Bai Ke. First time in ten years. My Lord didn't flinch. Didn't know already. Or did. Didn't show it.", { trust: 4, affection: 1 }),
      o("intimate", "Sit with him; say you already know", "Sit beside him. Say quietly: I know. Bai Ke.",
        "*He goes rigid.* *Then all the parade-ground stiffness goes out of him at once.* “…You know.” *He covers his face with one hand.* “Course you know. You read the sky.” *Muffled:* “Ten years. Ten years, and someone knew, and didn't spit on me.”",
        "He knew. All along. Fed my men anyway. Called me Marshal anyway. Gods.", { affection: 4, trust: 3 }),
      o("villain", "Ask whether Bai Zhan suspects", "Does Bai Zhan suspect?",
        "*He looks at the gate lantern.* “Hand goes to his spear when he hears my name.” *Flat.* “Doesn't know why yet. Instinct.” *He folds the list smaller.* “Good instinct. If I were him, I'd kill me.”",
        "Asked the tactical question. Is the enemy aware. Fair. I'm the enemy, to Bai Zhan. I'd ask too.", { awe: 2 })
    ),
    S(
      "“Bai Ke was the youngest on the sick list.” *He stares at the paper.* “Fever. Would've lived with food. Didn't get food. I chose the healthy ones.” *He looks up.* “I'd do it again. That's what I can't forgive. I'd do it again, and I'll dream about it till I die.”",
      o("noble", "Tell him that's what makes him worth following", "That's what makes you worth following. A commander who'd do it again, and still dreams about it.",
        "*He folds the list in half, then in half again, until it won't fold any smaller.* “Worth following.” *A rough breath.* “My old shield-captain said that. Ten years ago. Big man. Snored like a siege engine. Didn't believe him.” *He looks at you.* “Still don't. But two men saying it, that's a pattern, My Lord. Noted.”",
        "Two men say it. A pattern. Maybe I'll believe it in another ten years.", { trust: 3, affection: 2, righteous: 1 }),
      o("villain", "Say a commander's arithmetic is never forgiven, only obeyed", "A commander's arithmetic is never forgiven. It's only obeyed. You did your job.",
        "*He nods slowly.* “Obeyed.” *He folds the list.* “Men obeyed. Ate in order. Didn't riot. Didn't eat each other.” *Very flat:* “That happened at other gates. Not mine.” *A pause.* “Did my job. Doesn't help. Helps a little.”",
        "Did my job. Cold comfort. Comfort, though. My Lord's comfort's always cold. Always works.", { awe: 2, corruption: 1 }),
      o("intimate", "Ask about Bai Ke himself, not the list", "Tell me about Bai Ke. Not the list. Him.",
        "*He blinks, surprised.* *Then, slowly, something almost like a smile.* “Wrote letters every week. To his brother.” *He looks at the gate lantern.* “Always started the same. 'Big brother, the food's late again.'” *His voice breaks completely.* “He made jokes about it. Hungry, dying, making jokes.”",
        "Told him about Bai Ke's letters. The jokes. Haven't let myself remember the jokes.", { affection: 4, trust: 2 })
    ),
    S(
      "*He stands, the list in his fist.* “Bai Zhan's searching through your Shadow Hall. He'll find this one day.” *He looks at you squarely.* “Should I tell him first? Or let him find it? Or…” *A hard breath.* “Or should you lose it, My Lord? You could. Nobody'd know.”",
      o("noble", "Tell him yourself. Face to face", "Tell him yourself. Face to face. He deserves to hear it from the man who signed it.",
        "*He looks at the gate lantern until the flame has steadied.* “Face to face.” *He nods once.* “Hardest thing. Right thing.” *He tucks the list inside his armour.* “When the reports come in, I'll go to him first. Before he walks into my barracks.” *A grim, steady look.* “If he kills me, he kills me. Noted.”",
        "Face to face. My Lord makes me do the hard thing. That's why I follow him.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "yanfeiyan_list_told" }),
      o("villain", "I could lose it. I won't. Let him find it", "I won't lose it. And you won't tell him. Let him find it, and we'll see what he becomes.",
        "*He stares at you.* “See what he becomes.” *His jaw sets.* “You'd test your own men against each other.” *He folds the list in half, then in half again, very square.* “…The Script would love that.” *He hands you the list.* “Your call. I'll be in my barracks. I won't reach for a weapon.”",
        "He's going to let Bai Zhan find it. A test. Of both of us. I'll pass. I hope Bai Zhan does.", { awe: 3, trust: -1, corruption: 2 },
        { setFlag: "yanfeiyan_list_hidden" }),
      o("intimate", "Promise to be there either way", "Whatever happens when he finds it, I'll be in the room.",
        "*He breathes out, long and shaky.* “In the room.” *He nods.* “That's all I need. Someone who knows both of us.” *A pause.* “…Someone who knows Bai Ke ate last on my list and I ate after him.”",
        "My Lord'll be in the room. Then whatever happens, it won't be just Heaven watching.", { affection: 3, trust: 3 },
        { setFlag: "yanfeiyan_list_told" })
    )
  ),

  talk(
    "yanfeiyan_t08",
    "Why Didn't You Burn It?",
    "reaction",
    { minQuestStage: 3, minAffection: 65 },
    "After Bai Zhan's spear stopped at his throat, Yan Feiyan found you on the wall and asked the question he'd been holding since the barracks: why didn't you burn the list?",
    S(
      "*The wall above the Grand Mountain Gate, the morning after. Below, in the legion's mess, Bai Zhan is ladling rice without a word.* *Yan Feiyan stands beside you, a thin scab across his throat where the spear-point drew blood.* “He's serving my men breakfast,” *he says hoarsely.* “I don't understand anything any more, My Lord.”",
      o("noble", "He forgave you, in his way", "That's his answer. He forgave you, the only way he knows how.",
        "*He watches Bai Zhan hand a bowl to a scarred veteran.* “Forgave.” *His voice gives out.* *He clears his throat hard.* “Said Bai Ke wrote I was the only officer who ate last.” *Very quietly:* “The lad wrote about me. To his brother. Kind things.”",
        "Bai Ke wrote kind things about me. In the letters. While I was choosing who starved. Gods.", { trust: 3, affection: 2 }),
      o("charm", "Note Bai Zhan's ladling technique is excellent", "His ladling's excellent. Full bowls, no spills. You should promote him.",
        "*A cracked laugh escapes him.* “Full bowls.” *He wipes his face roughly.* “He's better at it than my quartermaster.” *He shakes his head.* “Man came to kill me, stayed to serve breakfast. Only at Cloudpeak, My Lord.”",
        "My Lord made me laugh with a scab on my throat. Only he could.", { affection: 3 }),
      o("villain", "Note it could have gone the other way", "It could have gone the other way. Another breath and you'd be dead.",
        "*He touches the scab.* “I know.” *Flat.* “Felt his arm decide. Twice.” *He looks at you.* “You'd have let it.”",
        "My Lord would have let it happen. I knew that. I didn't reach for a weapon. Neither did he, in the end.", { awe: 2, trust: 1 })
    ),
    S(
      "*He grips the parapet.* “You could have burned that list, My Lord. Months ago. Bai Zhan would never have known. I'd never have had a spear at my throat.” *He turns to face you.* “Why didn't you?”",
      o("noble", "Because both of you deserved the truth", "Because you both deserved the truth more than you deserved to be comfortable.",
        "*He looks at you the way he looks at a granary report: twice.* “The truth.” *He looks down at Bai Zhan.* “Ten years I hid from it. He carried a letter he couldn't read. Both of us in the dark.” *A long breath.* “You made us face it. A real lord does that.” *Rough:* “Gods, it hurt.”",
        "He made me face it instead of hiding it. A real lord does that. Gods, it hurt.", { trust: 4, affection: 2, righteous: 3 }),
      o("villain", "Because a secret like that rots a legion from inside", "Because a buried secret rots an army from the inside. I needed it lanced.",
        "*He nods slowly.* “Lanced.” *Grim:* “Like a wound. Let it fester, lose the arm.” *He looks at you.* “Practical.” *A pause.* “…Still the right call. Even if you made it for practical reasons.”",
        "Practical. Lance the wound. My Lord thinks like a field surgeon. Hurts the same. Heals the same.", { awe: 3, trust: 1, corruption: 1 }),
      o("intimate", "Because you told me to be in the room", "Because you asked me to be in the room. I couldn't be in a room that never happened.",
        "*He stares at you.* “…I asked.” *Slowly:* “You remembered.” *His eyes are wet.* “You were there. In the doorway. I saw you when the spear stopped.” *He grips your forearm.* “Thank you, My Lord.”",
        "He was there. Like I asked. That's why I didn't reach for a weapon. That's why Bai Zhan stopped.", { affection: 4, trust: 3 },
        { req: { flag: "yanfeiyan_list_told" } }),
      o("villain", "Because I wanted to see what you'd both become", "Because I wanted to see what you'd both become when it came out. You became brothers.",
        "*His jaw works.* “A test.” *Flat.* “You tested us.” *He looks down at Bai Zhan ladling.* “…We passed.” *A hard breath.* “Don't do it again, My Lord. Next time I'll fail on purpose.”",
        "He tested us. We passed. I'm angry. I'm also… Gods, I'm proud we passed.", { awe: 3, trust: -1, corruption: 2 },
        { req: { flag: "yanfeiyan_list_hidden" } })
    ),
    S(
      "*Bai Zhan looks up from the mess, sees you both on the wall, and sets down the ladle before he nods, once.* *Yan Feiyan nods back.* “He's going to stitch a name on the banner,” *he says quietly.* “I want to reweave it. The Iron Legion banner. All two thousand two hundred. Bai Ke's among them.” *He looks at you.* “Will you help?”",
      o("noble", "Yes. Every name, by hand", "Yes. Every name, by hand. I'll stitch some myself.",
        "*He turns away, shoulders shaking.* *When he turns back, his eyes are red and his salute is ready.* “By hand.” *His voice is wrecked.* “…Two thousand two hundred names. We'll need every hand in the sect.” *He salutes, badly.* “Noted, My Lord. Carrying on.”",
        "Two thousand two hundred. He'll stitch them himself. They'll fly over a mountain where everyone eats.", { trust: 4, affection: 3, righteous: 2 }),
      o("charm", "Yes, and Bai Zhan stitches the last one", "Yes. And Bai Zhan stitches the last name. Ke's.",
        "*He looks down at Bai Zhan for the length of a dispatch.* “His brother's hand.” *A slow nod.* “Right. That's right.” *He grips the parapet.* “You always know where the last stitch goes, My Lord.”",
        "Bai Zhan stitches the last one. Ke's. Of course. My Lord always knows the right order.", { affection: 3, trust: 2 }),
      o("villain", "Yes. Fly it where every Righteous sect can see", "Yes. And fly it over the Grand Mountain Gate, where every sect that called you a traitor can see.",
        "*A slow, fierce grin.* “Where they can see.” *He straightens.* “Two thousand two hundred names, flying over the villain's mountain.” *Low:* “Let 'em read every one.”",
        "Fly it where the Righteous can see. Let them read the names their silence killed. Good.", { awe: 3, corruption: 2, demon: 1 })
    )
  ),

  talk(
    "yanfeiyan_t09",
    "Tie Shan Hates Stairs",
    "brotherhood",
    { minChapter: 7, minAffection: 75 },
    "Tie Shan found the Iron Legion's old war drum in a Redcinder pawnshop and carried it up every one of Cloudpeak's stairs to Yan Feiyan's barracks. He complained about every one of them.",
    S(
      "*Yan Feiyan bursts into your study for the first time ever without knocking, breathing hard, eyes wild.* “My Lord. Tie Shan. On the barracks stair.” *He can barely get it out.* “He's got the drum. Our drum. The Iron Legion's. Last beat it gave was the retreat from the Gate.” *A cracked laugh.* “And he's complaining about the stairs.”",
      o("charm", "Ask how many stairs he's complained about", "How many stairs so far?",
        "“All of them!” *He's laughing, half-crying.* “He's counting them aloud and cursing each one by name! He's on four hundred and twelve!” *He grabs your arm.* “Come. Come see. Ten years I thought that drum was firewood.”",
        "Tie Shan's got the drum. Cursing stairs. My Lord laughed. Everything's right.", { affection: 4 }),
      o("noble", "Go with him at once", "Then let's go. Now.",
        "*He's already at the door.* *Halfway down the path he stops, turns, and says, very fast:* “We left it at the breach. Nineteen days, then we couldn't carry it. Couldn't carry the sick either.” *A rough breath.* “Don't ask him where he found it. Ask about his shield. He loves his shield.”",
        "My Lord came at once. Didn't make me wait. Didn't make me explain.", { trust: 3, affection: 2 }),
      o("villain", "Ask what a drum is worth to the legion", "Before we go: what's an old drum worth to eight hundred men?",
        "*He stops dead.* *For a moment the wild joy goes out of his face.* “Worth.” *Flat:* “It beat the ration call. Nineteen mornings. Men lined up to it to hear whether they'd eat.” *A breath.* “…Worth more than I want it to be, My Lord. Come and see what they do when they hear it.”",
        "He asked the price. Right to ask. Some things you only learn the price of when they come back.", { awe: 2, trust: 1, affection: -1 })
    ),
    S(
      "*At the top of the barracks stair, a huge man sits on an old war drum with his shield on his back, wheezing.* “Feiyan.” *He doesn't get up.* “Too many stairs.” *Yan Feiyan just stands there.* *Tie Shan knocks twice on the drumhead; it booms, and every veteran in the yard below turns.* “Redcinder pawnshop. Cost me a goat. Not Captain.” *He looks at you.* “Sect Master. Make him say something. He's gone quiet. Bad sign.”",
      o("charm", "Offer Tie Shan a Golden Dragon Ginseng for his knees", "Offer Tie Shan a Golden Dragon Ginseng. For the knees.",
        "*Tie Shan takes it, sniffs it, and looks at you with dawning respect.* “Good root.” *He bites into it.* “Knees thank you, Sect Master.” *To Yan Feiyan:* “Told you. He brings food to the top of stairs.”",
        "My Lord gave Tie Shan ginseng for his knees. Tie Shan approved. That's the hardest test in the north.", { affection: 3, trust: 1 }),
      o("noble", "Sit down on the step beside him", "Sit down on the top step beside Tie Shan.",
        "*Tie Shan shifts along the drum to make room.* *Yan Feiyan, after a moment, sits on his other side.* *The three of you sit there in silence while the veterans gather below and look up at the drum, not one of them saying a word.* “…Good view,” *Tie Shan says eventually.* “Worth the stairs. Almost.”",
        "Three of us on the step. Tie Shan, me, My Lord. Like the breach. But nobody's dying.", { trust: 3, affection: 3 }),
      o("villain", "Ask Tie Shan about the breach", "Tell me about the breach. The nineteen days.",
        "*Tie Shan's face closes.* *Yan Feiyan goes rigid.* *Then Tie Shan says, very evenly:* “We held it.” *He looks at you.* “That's the whole story, Sect Master.” *Yan Feiyan exhales.* *Later, privately:* “Told you not to ask, My Lord.”",
        "My Lord asked about the breach. I warned him. He asked anyway. Tie Shan closed like a gate. Some things don't get told.", { awe: 1, trust: -1 })
    ),
    S(
      "*That night the drum stands in the barracks yard, and the three of you share a gourd of Han Feng's wine on the wall above it. Tie Shan has fallen asleep sitting up, shield across his knees.* *Yan Feiyan watches the drum until the gourd has come round twice.* “Never thought I'd hear it again. Thought it went for firewood the week after we left.” *He turns to you.* “You keep doing this, My Lord. You and yours. Bringing back things I'd buried.”",
      o("noble", "Say the Script buries things. You dig them up", "The Script buries things it doesn't need. I dig them back up.",
        "*He takes off his helmet and holds it against his chest, the way the legion stood for roll-call.* “Dig them up.” *He looks at Tie Shan, at the drum, at the granary below.* “Eight hundred fed. The drum home. Tie Shan snoring.” *His voice cracks.* “You dug up my whole life, My Lord.”",
        "He digs up what Heaven buries. Including me. I was buried at the Gate. He dug me out.", { trust: 4, affection: 3, righteous: 2 }),
      o("intimate", "Tell him he deserves to have his people back", "You deserve to have your people back. All of them, as many as I can find.",
        "*He stares at you.* *Then he puts his arm around your shoulders: rough, awkward, a soldier's grip.* “Bro…” *He stops at the word like a soldier at a line he hasn't been ordered across.* “My Lord.” *He doesn't take the arm back.* “Noted. Carrying on.”",
        "Nearly called him Brother. Didn't plan it. That word's for oaths. When there's an oath, I'll say it and keep it.", { affection: 4, trust: 3 }),
      o("charm", "Suggest Tie Shan be put in charge of the stairs", "I'm putting Tie Shan in charge of building a lift.",
        "*He laughs so hard he wakes Tie Shan, who mutters “Too many stairs” and falls asleep again.* *Yan Feiyan wipes his eyes.* “A lift. He'd love you forever.” *He grins.* “So would I. My Lord.”",
        "A lift for Tie Shan. Laughed till my ribs hurt. Haven't done that since the Gate.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "yanfeiyan_t10",
    "Monsters Who Eat",
    "brotherhood",
    { minAffection: 85, minQuestStage: 4, minMilestones: 4 },
    "On the eve of the war drums, Yan Feiyan asked what his legion would be called, now that the Script's 'bandit general' is your marshal.",
    S(
      "*The rewoven banner hangs over the Grand Mountain Gate, two thousand two hundred names in crimson thread. Below it Yan Feiyan stands at parade rest before you, eight hundred veterans drilling in the yard behind him.* “My Lord.” *His voice is a ruin.* “Righteous sects are calling us monsters. Villain's army.” *A pause.* “Men want to know what we're called. Officially.”",
      o("villain", "'The Blood Banner of Cloudpeak'", "The Blood Banner of Cloudpeak. Let them say it with fear.",
        "*A slow, fierce grin.* “Blood Banner.” *He turns to the legion and bellows it.* *The roar shakes snow from the eaves.* *He turns back, eyes blazing.* “They'll say it with fear, My Lord. And then they'll say it with respect. In that order.”",
        "Blood Banner. Fear first. Then they'll learn it eats. I'll take it.", { awe: 4, affection: 2, demon: 2 }),
      o("noble", "'The Iron Legion, restored'", "The Iron Legion. Restored. Under its own name.",
        "*His salute stops halfway to his brow.* “Our own name.” *He looks up at the banner.* “…Ministers stripped it. Called us deserters.” *His voice breaks entirely.* “Iron Legion.” *He turns to the men and can't say it. The front rank says it for him, and the men roar it back.*",
        "Our own name back. Two thousand two hundred names and our own. Rest, lads. You're the Iron Legion again.", { trust: 4, affection: 3, righteous: 3 }),
      o("charm", "'The Army That Ate First'", "The Army That Ate First.",
        "*He stares at you.* *Then he laughs, hoarse, helpless, and turns to the legion.* “THE ARMY THAT ATE FIRST!” *Eight hundred veterans dissolve into cheering laughter.* *He wipes his eyes.* “Best name in the Nine Provinces, Brother.”",
        "The Army That Ate First. The bards'll hate it. The men love it. I love it.", { affection: 4, awe: 1 })
    ),
    S(
      "*He kneels on one knee (not a soldier's kneel, an oath-kneel) and lays his marshal's baton across both palms.* “Blood on the banner, Brother. You've seen it. The colours never fall.” *He looks up.* “Before you give me any title, tell me what I'm marching for. Not who against. For.”",
      o("noble", "For a world where no one decides who starves", "For a world where no commander ever has to sign a ration list like yours again.",
        "*His hands tighten on the baton.* “Never again.” *A long, shaking breath.* “That's… that's worth marching for. That's worth dying for.” *He rises.* “Better yet, living for. Noted, Brother.”",
        "Never again a list like mine. I'll march to the end of the world for that.", { trust: 4, affection: 2, righteous: 3 }),
      o("villain", "For everything Heaven owes us", "For everything Heaven and its ministers owe us. We collect.",
        "*His eyes go hard and bright.* “Collect.” *He grips the baton.* “Every ration they sold. Every man they called acceptable.” *He rises.* “We collect, Brother. All of it. With interest.”",
        "Collect. The ministers, the court, the sky. Everyone who called my men cheap. Good.", { awe: 3, corruption: 2, demon: 2 }),
      o("intimate", "For full bowls and men who come home", "For full granaries and men who come home. That's all.",
        "*He looks at you as he looks at a line that has held: once, hard, and then away.* “Men who come home.” *His voice gives out.* *When it comes back:* “That's all I ever wanted, Brother. Since the Gate.” *He rises and grips your forearm.* “You're the only lord who ever said it back.”",
        "Men who come home. My favourite thing in the world. He knew. He said it back.", { affection: 4, trust: 3 })
    ),
    S(
      "*The drums are for tomorrow. Tonight the obsidian commander's cloak lies folded on the gatehouse table between you, and he will not touch it.* *He waits, as he waited at the Mountain Gate on the first day, at parade rest, for you to tell him what you will call him when the drums roll.*",
      o("villain", "'Blood Marshal of Cloudpeak'", "Blood Marshal of Cloudpeak. Every army I field marches under your banner.",
        "*He says it once under his breath, testing the weight, the way he tests a sack.* “Blood Marshal.” *A slow, fierce grin.* “Tomorrow I say a thing to the legion that'll curdle every Righteous elder in the north.” *He doesn't tell you what. He's saving it.* “Tonight it's just for us, Brother.”",
        "Blood Marshal. Said it once, quietly, to him. Tomorrow eight hundred hear it, and the Righteous after them.", { affection: 4, trust: 3, awe: 4, demon: 3 },
        { req: { awe: 50 } }),
      o("noble", "'Marshal of Cloudpeak, Brother of the Banner'", "Marshal of Cloudpeak. Brother of the Banner. The man who ate last.",
        "*He looks out through the gatehouse window at the two thousand two hundred names.* “The man who ate last,” *he repeats.* *Then he leans out and bellows down at the barracks:* “Legion! Have you eaten?” *Eight hundred voices roar back out of the dark: YES, MARSHAL!* *He turns back to you, tears on his face.* “Then I'll eat too, Brother.”",
        "Have you eaten. Yes, Marshal. First time I ever heard it from all of them at once. I can eat now.", { affection: 4, trust: 4, awe: 2, righteous: 3 }),
      o("villain", "'Blood Marshal, and first, a ration list for three'", "Blood Marshal of Cloudpeak. And your first order: a ration list. Three names. Nineteen days.",
        "*His eyes blaze.* *He draws three wooden tablets from inside his armour: the ministers' names, carried all this time.* “Nineteen days, Brother.” *He rises, squaring his shoulders as if the cloak were already on them.* “Healthy first. Sick last. Ministers… what my men got.”",
        "Three names. My first order as Blood Marshal. I'll sign their list myself. Ten years I waited.", { affection: 3, trust: 3, awe: 4, corruption: 3, demon: 3 },
        { req: { flag: "yanfeiyan_ministers_marked" } }),
      o("charm", "'Marshal, and Keeper of the Granary, forever'", "Marshal of Cloudpeak. And Keeper of the Granary. You can inspect it as often as you like.",
        "*He bursts out laughing, loud enough that the sentries look up.* “Keeper of the Granary!” *He leans out of the window.* “Hear that, lads? I can check the sacks whenever I want! Officially!” *The roar from the barracks is half laughter.* *He grips your forearm.* “Best title in the world, Brother.”",
        "Keeper of the Granary. Officially. I'll check it every hour now. Han Feng will despair.", { affection: 4, trust: 3, awe: 2 })
    )
  ),
];

// =============================================================================================
// QUEEN LENG SHUANG — the Snow Queen, domain sovereign; glacial slow burn that thaws very late
// Branches: lengshuang_unbowed / lengshuang_bowed (t01) · lengshuang_yin_patience /
// lengshuang_yin_vengeance (t07). Reads the Qin Haoran flags and qinshuang_duel_crush.
// =============================================================================================

const lengshuang: CompanionTalk[] = [
  talk(
    "lengshuang_t01",
    "Speak Carefully",
    "personal",
    { recruited: false, minChapter: 6, minAffection: 10 },
    "The Snow Queen received you alone in a throne room cold enough to freeze breath. You spoke carefully. Whether you knelt is now a matter of court record.",
    S(
      "*The Frozen Citadel. Queen Leng Shuang sits her ice throne alone: silver crown, white gauntlets, eyes like the inside of a glacier. The silence stretches long enough that your breath falls as small crystals.* “Everyone who has ever told Us Our fate has died at Our hand.” *A pause.* “Kneel…” *She stops. Her eyes narrow slightly.* “…Speak.”",
      o("noble", "Remain standing, and bow your head once", "Remain standing. Incline your head once, as one sovereign to another, and speak plainly.",
        "*The silence lengthens.* *Then, so faint it might be imagined, the corner of her mouth moves.* “You did not kneel.” *Not a question. She never repeats a question.* “We have decided this was correct. Continue.”",
        "He did not kneel. Every man kneels. Even Qin Haoran knelt, and recited poetry. He stood like a mountain. Correct, I said. I have not yet decided whether correct is the same as welcome.", { awe: 3, trust: 2 },
        { setFlag: "lengshuang_unbowed" }),
      o("charm", "Kneel, gracefully, with a smile", "Kneel with perfect grace, and smile up at her.",
        "*She studies you from the throne for the length of a royal pause.* “You knelt as though it cost you nothing.” *Coldly:* “Flattery.” *A pause.* “…Graceful flattery. Rise. We dislike flatterers. We dislike them slightly less when they kneel well.”",
        "He knelt and smiled. As if it were a game. It is a game, to him. I don't know if I like that.", { affection: 2, trust: -1 },
        { setFlag: "lengshuang_bowed" }),
      o("villain", "Answer the threat in kind", "Then I'll be the first who tells you your fate and doesn't die for it.",
        "*Frost spreads across the throne room floor from her boots, a slow white tide.* *It stops a hand's breadth from your feet.* “…Arrogant.” *Her voice is very quiet.* “Arrogance has frozen better men.” *The frost does not advance. It does not withdraw, either.* “Proceed. Carefully.”",
        "He threatened me back. In my own hall. The frost stopped before it reached him. I stopped it. Why.", { awe: 4, affection: -1 },
        { setFlag: "lengshuang_unbowed" })
    ),
    S(
      "“They say you know where the destined swordsman's luck will fall.” *She doesn't move.* “A wandering swordsman. A destined duel. A crown that melts.” *Silence.* “We have been told this prophecy since We could walk. Tell Us what you know that the prophecy does not.”",
      o("noble", "Tell her the uncles' letters bore a Tribunal seal", "The uncles who raised you on that prophecy were writing to someone above the clouds. Their letters carried an Upper Tribunal seal.",
        "*The frost on the floor cracks, very softly, all at once.* *For one moment her face is entirely still in a different way.* “…The letters.” *Her voice drops.* “We never broke the cipher.” *A long breath.* “You will tell Us how you know this. Not today. Soon. That is all.”",
        "The letters. Ten years I could not read them. A stranger walks in and names the seal. I hate him. I need him.", { trust: 3, awe: 3 }),
      o("charm", "Say the prophecy is badly written", "The prophecy's badly written. Whoever wrote it never met you.",
        "*A long, glacial silence.* “…Never met Us.” *She considers this.* “No. They did not.” *Coldly:* “Your flattery has improved. It now resembles insight.” *A pause.* “We will allow it.”",
        "He insulted the prophecy instead of praising me. I find that I prefer it.", { affection: 2, awe: 1 }),
      o("villain", "Tell her the cure for her cold is in it", "The prophecy hides something else. The swordsman's yang intent is the only cure the old texts name for your Frost Heart.",
        "*She goes absolutely still.* *No one in the Citadel knows about the Frost Heart.* “…You know this.” *Her gauntleted hand tightens on the throne's arm until the ice creaks.* “No one knows this.” *Very low:* “Leave. Return tomorrow. We will decide tonight whether to kill you.”",
        "He knows I am dying. No one knows I am dying. I should have him killed. I will not. I will think about why until dawn.", { awe: 4, trust: -1 })
    ),
    S(
      "*She rises from the throne (the first time she has moved) and descends one step. Only one.* “Everyone who comes to this hall wants something. The swordsman wants Our hand. The War-Queen of the Ashen Wastes wants Our border.” *Her eyes are glacial.* “You have not said what you want. Say it. We will not ask twice.”",
      o("noble", "To see you outlive the prophecy", "To see you outlive the prophecy. On your own terms. That's all.",
        "*She looks at you with Frostveil in her eyes.* “Our own terms.” *She returns to the throne and sits.* “…No one has wanted that for Us before. Only from Us.” *A pause.* “You may return tomorrow. That is all.”",
        "On my own terms. He wants nothing from me but that. I do not believe him. I want to.", { trust: 3, affection: 2, righteous: 1 }),
      o("villain", "An ally against the War-Queen and the Tribunal", "An ally. Frostveil's ice and Cloudpeak's banners against the War-Queen and the Tribunal.",
        "*A slow inclination of the head.* “An alliance.” *Cold, but not displeased.* “Honest.” *She studies you.* “We prefer men who say 'ally' to men who say 'love'. The first can be held to terms.” *A pause.* “Return tomorrow. Bring terms.”",
        "Terms. He offered terms, not poetry. I can trust terms. I think.", { awe: 2, trust: 2 }),
      o("intimate", "To sit in your silence again tomorrow", "To come back tomorrow and sit in your silence. I haven't heard a room this quiet in a very long while.",
        "*Her eyes flicker.* *She lets the silence that follows belong to you, to see what you will do with it. You do nothing with it.* “…You came to an audience to hear nothing.” *But the frost on the floor recedes, very slightly.* “Then come tomorrow and hear nothing again.”",
        "He wants my silence. Of all things. Envoys ask for passes and grain and my hand. No one has ever asked for the one thing I have in plenty.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "lengshuang_t02",
    "The Face Beneath the Ice",
    "lore",
    { recruited: false, minChapter: 7, minAffection: 25 },
    "While keeping watch over your seclusion, Leng Shuang saw a face in the frost that was not yours, and the night that face remembered. She has questions. She will ask each only once.",
    S(
      "*Her private hall, late. She has not summoned you; you came. She is standing by a frosted window, not looking at you.* “When your Nascent Soul opened its eyes, We were keeping watch.” *Frost creeps a finger's width up the glass while she decides how to say it.* “The frost on the walls reflected a face. It was not yours. It stood in a burning hall with its sword lowered, and the people around it wore its colours.” *She turns.* “Whose was it?”",
      o("noble", "Tell her the truth, all you can: your own, from long ago", "Mine. Older than this one. That night happened, and I let it. More than that I can't give you yet.",
        "*She does not move.* *The frost on the window stops creeping and holds.* “Older than this one.” *She looks at the glass as if it might show her again.* “That is not an answer. We will keep it as one keeps a sealed letter, until the seal is Ours to break.” *Softly, the 'I':* “I am glad it was me who watched.”",
        "Older than he looks. Betrayed by his own, and he lowered his sword. I know that cold. I did not know anyone else did.", { trust: 4, awe: 3 }),
      o("charm", "Ask whether she liked it better than this one", "Did you prefer that face to this one?",
        "*A long, glacial look.* “…The question is beneath Us.” *Pause.* “It was older. Sterner.” *Another pause.* “This one is…” *She stops.* “That is all.”",
        "I nearly answered. I nearly said this one is kinder. I will not say it. I said 'that is all' instead. He knows.", { affection: 3, awe: 1 }),
      o("villain", "Warn her that knowledge has a price", "That face belongs to a man Heaven tried very hard to erase. Knowing it puts you in its way.",
        "*Her chin lifts.* “Heaven has been in Our way since We were born.” *Frost spreads from her boots.* “Three uncles, a prophecy, a swordsman. Heaven is not a new enemy.” *Cold:* “Answer the question.”",
        "He tried to frighten me off. I do not frighten. I told him so. I think he wanted to see if I would.", { awe: 2, trust: 1 })
    ),
    S(
      "“Your own people.” *She says it flatly, the way she says everything.* “People you raised. People you trusted. We saw their faces in the frost.” *She turns from the window.* “My uncles raised me. Taught me to read and ride. Planned to sell me to a prophecy.” *A pause.* “Did you punish them? Your own?”",
      o("noble", "Not yet. You haven't decided", "Not yet. I haven't decided what I'll do about them.",
        "*She is silent.* “Not decided.” *She studies you as if measuring how long a man would have to carry a night like that to stay undecided.* *Slowly:* “I decided in one night. I come to their graves every year to make sure I was right.” *Her gloved hands fold.* “Perhaps you are wiser.”",
        "He has not decided. I decided in one night. I am not sure which of us is braver.", { trust: 3, affection: 1 }),
      o("villain", "Not yet. But whoever is left will answer for it", "Not yet. But whoever is left of them will answer for it. In full.",
        "*Something in her face sharpens with recognition.* “In full.” *She nods once.* “Good.” *Very cold:* “Traitors who live are an insult to the ones who died loyal.” *She looks at you.* “When you collect, We would like to watch.”",
        "He is collecting a debt older than he looks. I understand him completely. That frightens me less than it should.", { awe: 3, corruption: 2 }),
      o("intimate", "Ask if she regrets her uncles", "Do you regret them? Your uncles?",
        "*Her eyes go very still.* *She never repeats a question; she does not have to answer one, either.* *But after a long silence:* “…I regret that it was necessary.” *The 'I', unguarded.* “I do not regret doing it. Those are different. No one at court understands that.”",
        "I told him. The difference. He nodded as though it were obvious. It is obvious, to anyone who has done it.", { affection: 3, trust: 2 })
    ),
    S(
      "*She crosses the room and stops before you, closer than she has ever stood.* “I will tell no one what I saw in the frost.” *Her voice is very low.* “In return, We require one thing. Never lie to Us. Not once. A man who keeps a face like that beneath this one has surely learned how to lie very well.”",
      o("noble", "Promise. Never once", "Never once. Whatever I tell you will be true, or I'll tell you nothing.",
        "*She studies your face from a hand's breadth away, the way she reads a frozen lake before she trusts her weight to it.* “True, or nothing.” *She nods once.* “Accepted.” *She turns back to the window.* “Then I will believe everything you tell me. That has not been true of anyone for ten years.”",
        "True or nothing. He swore it. I believe him. I have not believed anyone since the night of the letters.", { trust: 4, affection: 2 }),
      o("charm", "Promise, with one exception: compliments", "Never, except when I tell you you're beautiful. You'll think I'm lying. I won't be.",
        "*She stares at you.* *A faint colour rises in her pale cheeks, the first you've ever seen.* “…Impertinent.” *She turns sharply to the window.* “That exception is denied.” *A pause.* “…Noted. But denied.”",
        "He called me beautiful as a clause in an oath. I denied it. My face did not deny it. He saw.", { affection: 4 }),
      o("villain", "Promise only what you can keep", "I'll promise never to lie to you. I won't promise to tell you everything.",
        "*She considers this with the gravity of treaty terms.* “Silence is not a lie.” *A slow nod.* “I understand silence. It is Our oldest weapon.” *She almost smiles.* “Accepted. You may keep your silences. We will keep Ours.”",
        "Two people who keep silences. Agreed in silence. I have never felt so understood by a treaty.", { awe: 2, trust: 2 })
    )
  ),

  talk(
    "lengshuang_t03",
    "A Poem in the Privy",
    "banter",
    { recruited: false, minAffection: 30 },
    "Qin Haoran wrote the Snow Queen a poem about her 'icy beauty'. She had it framed. You were shown where.",
    S(
      "*A summons, formal and immediate. You find the Queen standing in a corridor of the Frozen Citadel, beside a door, with Ying Xue leaning against the wall nearby looking far too pleased.* “Sovereign. We wish to show you a work of art.” *She opens the door. It is the privy. On the wall, framed in silver, hangs a poem.*",
      o("charm", "Read the poem aloud, with great feeling", "Read the poem aloud, with tremendous dramatic feeling.",
        "“‘O Queen of ice, whose beauty frozen lies, / like snow upon the…’” *Ying Xue makes a choking sound.* *The Queen's face does not change at all.* “Continue,” *she says.* “The second stanza rhymes 'bosom' with 'blossom'.” *Her eyes are glinting.*",
        "He read it aloud. In my privy. With feeling. Ying Xue will never recover. I may not either.", { affection: 3, awe: 1 }),
      o("noble", "Ask why she kept it at all", "Why keep it at all?",
        "*She regards the poem.* “To remember what Heaven thinks of Us.” *Cold:* “An object to be described. Ice to be melted.” *A pause.* “And because it is very bad, and bad things should be kept where they can be useful.”",
        "He asked why. Not to mock. To understand. I gave him the true answer and the joke. He took both.", { trust: 2, affection: 1 }),
      o("villain", "Suggest she send a copy back to Qin Haoran", "Send him a portrait of it, framed, in its current location.",
        "*Ying Xue laughs out loud and claps a hand over her mouth.* *The Queen's lips press together: a muscle twitches at the corner.* “…That would be unqueenly.” *She adjusts one gauntlet that did not need adjusting.* “Ying Xue. Fetch a painter.”",
        "He suggested cruelty so elegant I commissioned it. I have not laughed since I was twenty-two. I almost did.", { awe: 2, affection: 2 })
    ),
    S(
      "*Ying Xue pushes off the wall.* “Majesty, tell him about the latrine patrol.” *The Queen's gaze turns, very slowly, to her ranger.* “Ying Xue said the Sovereign brings out a softness in Us.” *Glacial.* “Ying Xue is on latrine patrol this week.” *Ying Xue, unrepentant:* “Worth it.”",
      o("charm", "Ask whether Ying Xue is right", "Is she right? Do I bring out a softness?",
        "*A silence so cold the privy door frosts over.* “…Ying Xue. Two weeks.” *Ying Xue salutes and leaves, grinning.* *The Queen does not look at you for some time.* “That question,” *she says finally,* “is also on latrine patrol.”",
        "He asked. I sent the question to latrine patrol. He laughed. I did not. My face did something. I do not know what.", { affection: 3, awe: 1 }),
      o("noble", "Defend Ying Xue's honesty", "She's the only person in your court who tells you the truth. That's worth protecting.",
        "*The Queen looks at Ying Xue for a long moment.* “…Yes.” *Quietly:* “She is.” *To Ying Xue:* “One week, then. Not two.” *Ying Xue bows, surprised.* *Later the Queen says:* “You defended my subject to my face. Few would dare.”",
        "He defended her. To me. He was right. I halved her punishment. I have never halved a punishment.", { trust: 3, righteous: 1 }),
      o("villain", "Suggest Ying Xue's tongue could be put to better use", "A ranger with that tongue would be wasted on latrines. Send her to annoy Feng Ling's envoys.",
        "*Something like approval crosses the Queen's face.* “…Feng Ling's envoys.” *She considers.* “Ying Xue, you are reassigned. Insult the War-Queen's diplomats. Daily.” *Ying Xue looks thrilled.* “Better than latrines, Majesty.”",
        "He turned my punishment into a weapon. Ying Xue will be insufferable. Feng Ling's envoys will be miserable. Excellent.", { awe: 2, affection: 1 })
    ),
    S(
      "*Alone in the corridor now.* *She looks at the closed privy door.* “Qin Haoran recited that poem to Us on one knee. In this hall. We let him finish.” *A pause.* “Every word of it was about Our face. Not one about Our rule, Our laws, Our winters.” *She turns to you.* “What would you have written, Sovereign?”",
      o("noble", "'Killed three traitors, spared a starving legion'", "Something about the queen who executed three traitors in one night and let a starving legion live on her border without asking why.",
        "*The rime on her gauntlets thaws to bright water and runs.* “…You know about the legion.” *A long breath.* “In ten years no one at court has praised Us for that. They praise Us for the uncles, as a terror.” *Very low:* “Not for the eight hundred.” *She looks away.* “That would be a poem worth framing. Somewhere better.”",
        "He saw the legion. The thing I did that no one sees. He would write about that. Not my face.", { trust: 4, affection: 3 }),
      o("charm", "Make up a terrible couplet on the spot", "'O Queen whose gauntlets never come off / I'd like to hold your hand. (Cough.)'",
        "*She stares at you.* *There is a long, dangerous silence.* *Then a sound escapes her: a very small, very brief exhalation that is, unmistakably, a laugh.* *She looks horrified.* “That did not happen.” *She walks away very fast.* “That is all.”",
        "I laughed. In a corridor. At a terrible couplet about my gauntlets. Ten years. That is all.", { affection: 4 }),
      o("villain", "'Nothing. You don't need poems. You need allies'", "Nothing. Poems are for those who want to be admired. You want to be obeyed.",
        "*Her eyes narrow, approving.* “Obeyed.” *She nods once.* “Correct.” *A pause.* “…Though it would be pleasant, occasionally, to be both.” *She turns.* “That was not an instruction. That is all.”",
        "He understands I want obedience. He does not understand I want something else as well. I almost told him. Almost.", { awe: 2, trust: 1 })
    )
  ),

  talk(
    "lengshuang_t04",
    "Three Uncles",
    "personal",
    { recruited: false, minAffection: 35 },
    "Leng Shuang told you, in her own words, about the winter night she executed three uncles and crowned herself at dawn.",
    S(
      "*The snow garden of the Frozen Citadel. Three unmarked stones stand in a row under fresh snow.* *The Queen has brought you here without explanation and stands before them, very straight.* “Tonight is the anniversary.” *She does not look at you.* “We come every year. Alone. You are the first We have brought.”",
      o("noble", "Stand beside her in silence", "Stand beside her, a little behind, and wait.",
        "*The snow falls. Neither of you speaks for a long time.* *Eventually:* “They raised me.” *Her voice is level.* “They taught me to read and ride. My eldest uncle carried me on his shoulders at festivals.” *A pause.* “They were going to sell me to a prophecy.”",
        "He waited. He stood where I could feel he was there without seeing him. Like a wall at my back.", { trust: 3, affection: 2 }),
      o("intimate", "Brush the snow from the first stone", "Kneel and brush the snow from the first stone.",
        "*She watches you do it, very still.* “…Elder Uncle Leng Han.” *She says it quietly.* “I have not said his name aloud in ten years.” *She kneels beside you and brushes the second stone herself.* “Second Uncle. Leng Yao.”",
        "He knelt at their graves. I have never let anyone else touch them. I said their names. All three. With him.", { affection: 3, trust: 3 }),
      o("villain", "Ask how she found out", "How did you find out what they planned?",
        "“Letters.” *Flat.* “In Elder Uncle's study. Written to someone with a seal I could not read. Promising Us to a swordsman.” *She folds her gauntleted hands.* “I read three. Then I took my sword and went to their rooms. One by one. Before dawn.”",
        "He wanted the mechanism. I told him. I have told it to no one. It sounds colder aloud. It was cold.", { awe: 3 })
    ),
    S(
      "“I don't regret it.” *She says it to the stones.* “I come here every year to make sure.” *Her voice falters, just once, so slightly a lesser listener would miss it.* “Everyone at court thinks I feel nothing. That I am ice all the way through.” *She doesn't turn.* “Tell me the truth, Sovereign. Do you think a woman who did this can be… held?”",
      o("intimate", "Open your arms", "Don't answer in words. Open your arms.",
        "*She stands rigid for a long, long moment.* *Then she steps into them, crown and all, and her shoulders shake without a sound.* *She does not cry. She simply leans, the whole weight of ten years, until the snow has covered both your shoulders.*",
        "I have not been held since I was a child. I had forgotten the body knows how to lean.", { affection: 4, trust: 4, jealousy: -2 }),
      o("noble", "Yes. By someone who's done the same", "Yes. I've had a night like yours, on the other side of the sword. I know what it costs. It doesn't make you ice.",
        "*She turns, slowly.* *Her eyes are dry and very bright.* “You know.” *Not a question.* “…Yes. You would.” *She looks back at the stones.* “Then I am not alone in it. That is…” *She stops.* “That is a great deal.”",
        "He knows that night. He has lived one like it, longer ago than he will say. I am not the only one. I have always been the only one.", { trust: 4, affection: 2 }),
      o("villain", "Say she should be feared, not held", "You shouldn't want to be held. You should want to be feared. You are.",
        "*The snow stops falling around her: a small, cold circle of stillness.* “Feared.” *She considers it.* “Yes. I am feared.” *Around her boots the frost thickens, white on white.* “…It is very cold, Sovereign.” *She turns away.* “I asked a different question. You answered the one you preferred.”",
        "He told me to be feared. I am. I asked if I could be held. He did not answer. I will not ask him again.", { awe: 2, affection: -2, trust: -1 })
    ),
    S(
      "*When she finally steps back, the snow has stopped.* *She straightens her crown with a gauntleted hand.* “I would like to know one more thing. The seal on the letters. You named it in Our throne room. Who was writing to my uncles?”",
      o("noble", "Tell her what you know: the Upper Tribunal", "The Upper Tribunal. Their enforcer's office. I'll help you decode the letters and find the hand that wrote them.",
        "*Her jaw sets.* “The Upper Tribunal.” *She looks at the three stones.* “Then they were only the hands.” *A long breath.* “Help me find the head. That is not a request. It is a…” *She stops.* “…It is a request. Please.”",
        "Please. I said please. To him. In front of my uncles' graves. I have not said please since I was a girl.", { trust: 4, affection: 2, righteous: 1 }),
      o("villain", "Promise her the name, and the head", "I'll give you the name. And when you're ready, the head that goes with it.",
        "*Her eyes go to the stones, then to you.* “The head.” *Very quietly:* “Three uncles were only hands. I have spent ten years punishing hands.” *She grips your arm.* “Give me the head, Sovereign. I will be patient. I am very patient.”",
        "He will give me the one who wrote them. I will be patient. Snow is patient. Then it is an avalanche.", { awe: 3, corruption: 2 }),
      o("charm", "Ask her to share a fire before the answer", "I'll tell you everything. But somewhere warm. You've been standing in snow for an hour.",
        "*She looks down at her own boots, buried to the ankle, as if noticing for the first time.* “…An hour.” *A pause.* “There is a room. With a hearth.” *She hesitates.* “No one else goes there.” *She turns and walks, and after a moment, you realise you're meant to follow.*",
        "I nearly took him to the hearth room. I took him to the corridor outside it. Closer than anyone has come. Not yet.", { affection: 3, trust: 2 })
    )
  ),

  talk(
    "lengshuang_t05",
    "The Destined Consort, Soaked",
    "reaction",
    { recruited: false, minChapter: 7, minAffection: 40 },
    "Leng Shuang watched Qin Haoran's destined duel on the frozen lake. She has delivered her verdict on what you did to him, and on the prophecy.",
    S(
      "*The Queen's audience chamber. On a side table, someone has placed a single sodden boot: Qin Haoran's, retrieved from the frozen lake.* *The Queen regards it without expression.* “Ying Xue brought it. As a trophy.” *A pause.* “We have not yet decided whether to have it bronzed.”",
      o("noble", "I pulled him out and let his destiny go", "I fished him out of your lake and cut the gold thread that tied him to you. He rode home engaged to no one.",
        "*Snow settles on her crown and she does not brush it off.* “Engaged to no one.” *She looks at the boot.* “You did not humiliate him. You released him.” *Coldly approving:* “Frostveil's crown was to melt for a destined swordsman. There is no longer a destined swordsman; there is a wet young man riding home.” *A pause.* “…Thank you.”",
        "He freed the boy and freed me in one stroke. No destiny left to yield to. Only choices.", { trust: 4, affection: 2, righteous: 2 },
        { req: { flag: "qin_haoran_released" } }),
      o("villain", "I took his destiny while he floundered", "I took his destiny as he floundered. He walked off the lake ordinary.",
        "*Her eyes go to you, sharp.* “Then you carry the prophecy's luck now.” *A long, glacial look.* “The swordsman to whom We were destined to yield.” *Very quietly:* “Is that a threat, Sovereign, or a proposal?”",
        "He holds the luck that was meant to conquer me. I should be afraid. I am curious. That is worse.", { awe: 4, corruption: 1 },
        { req: { flag: "qin_haoran_harvested" } }),
      o("charm", "I saved him theatrically. He owes me his life", "I rescued him before the whole court. Very gallantly. He's sworn me a life-debt.",
        "*She holds herself straighter.* “Gallantly.” *She looks at the boot.* “Our court wept at your grace. We did not.” *A pause.* “The prophecy's swordsman now owes his life to you. So his destiny, in a sense, is yours.” *Dry:* “How efficient.”",
        "The destined consort owes his life to the Sovereign. If I yield to anyone it will be on my terms, to the man who holds the leash. Efficient.", { awe: 2, affection: 2, corruption: 1 },
        { req: { flag: "qin_haoran_exploited" } }),
      o("noble", "Ask what she saw from the shore", "What did you see, from where you stood?",
        "“Ice that remembered my uncles.” *Flat.* “And a man who did not slip.”",
        "He asked what I saw. Not what I felt. He knows I'd answer one and not the other.", { trust: 2 })
    ),
    S(
      "“The morning of the duel he came to Us again, on one knee, to explain the poem. In case We had missed its meaning.” *She turns from the boot.* “He would melt Our crown, he said, with his sword and his love. In that order.” *Glacial:* “He believed it. Completely. He believed We would kneel because a book told him so.” *She looks at you.* “Did you ever believe it? The prophecy?”",
      o("noble", "Never. You were never going to kneel", "Never. You'd have frozen first. I've known that since your throne room.",
        "*Something eases, very slightly, in her shoulders.* “Frozen first.” *A pause.* “Yes.” *The 'I', quiet:* “I would have. I had decided. If he won, I would have walked onto the ice myself and let it take me.” *She looks at you.* “You knew that too.”",
        "He knew I'd have died rather than yield. He did not try to talk me out of it. He changed the ice instead.", { trust: 4, affection: 2 }),
      o("charm", "Say you only worried she'd freeze him solid", "I only worried you'd freeze him solid mid-poem.",
        "*The faintest exhalation, not quite a laugh.* “We considered it.” *A pause.* “During the second stanza.” *She looks away.* “The one that rhymed 'bosom'.”",
        "I nearly laughed again. Twice in a season. Something is happening to me.", { affection: 3 }),
      o("villain", "Say the prophecy wasn't wrong, just the swordsman", "The prophecy may not be wrong. It just named the wrong man.",
        "*The room goes very cold.* *She looks at you for a long, dangerous moment.* “…Arrogant.” *Then, slowly:* “We yield to no one, Sovereign.” *A pause, the 'I' slipping through:* “But I may choose. That is a different word. Remember it.”",
        "He implied he is the swordsman. I told him I choose. He smiled as if that was what he'd wanted to hear.", { awe: 3, affection: 1 })
    ),
    S(
      "*She picks up the sodden boot and examines it.* “Our court asks what to do with the prophecy now. The priests want to revise it. The ministers want to bury it.” *She sets the boot down.* “What would you do with a prophecy that failed?”",
      o("noble", "Burn it. Write your own law in its place", "Burn it in the throne room before the whole court, and write your own succession law in its place.",
        "*Her gauntleted fingers close on the arm of the throne, and the ice there creaks.* “Our own law.” *She nods slowly.* “Frostveil's crown shall pass by the Queen's choosing. Not by prophecy.” *A glint in her eyes.* “The priests will faint. Good.”",
        "Burn the prophecy. Write the law. I have wanted to do it for ten years. I needed someone to say it was permitted. It was always permitted.", { trust: 3, righteous: 2, affection: 1 }),
      o("villain", "Keep it. Let Heaven think it's still in effect", "Keep it. Let Heaven think it's still running. Enemies who think they're winning are careless.",
        "*A slow, cold nod.* “Let Heaven think it is winning.” *She considers the boot.* “Patient. Like snow.” *She looks at you with something almost like admiration.* “You think in winters, Sovereign. We approve.”",
        "He wants Heaven deceived. So do I. I will keep the prophecy in a box, like a captured banner.", { awe: 3, corruption: 1 }),
      o("charm", "Bronze the boot. Display it beside the prophecy", "Bronze the boot. Hang it beside the prophecy. Let visitors draw their own conclusions.",
        "*The Queen looks at the boot. Then at you.* *Then, very slowly, she rings for a servant.* “Fetch a bronze-smith.” *The servant flees.* *She does not smile. Her eyes do.* “That is all.”",
        "A bronzed boot beside the prophecy. Ying Xue will weep with joy. I may display it in the throne room. That is all.", { affection: 3, awe: 1 })
    )
  ),

  talk(
    "lengshuang_t06",
    "Flatterers by Trade",
    "personal",
    { recruited: false, minAffection: 45 },
    "Leng Shuang has opinions about the women in your court, especially the courtesan, and about the War-Queen probing her border. She told you all of them, in a single cold paragraph.",
    S(
      "*She has received an envoy from Liu Qing's Silk-Lantern Wing and dismissed him with three words. She turns to you as the doors close.* “Your courtesan sends Us 'compliments and intelligence'.” *Glacial.* “We have never once received a compliment from a flatterer by trade that was not also a knife.” *A pause.* “Explain her.”",
      o("noble", "She bought her freedom with what she overheard", "She was sold at nine. She bought her freedom at eighteen with what drunk men told her. Her compliments are how she survived.",
        "*The frost that had begun to spread toward the door draws back to the Queen's boots.* “…Sold at nine.” *She looks at the closed door.* “I was raised to be sold. She was sold.” *A long breath.* “Different cages. Same lock.” *Coldly:* “I will still not trust her compliments. I will read her intelligence.”",
        "Sold at nine. I was spared that by an accident of birth. I will read her letters more fairly. Not warmly. Fairly.", { trust: 3, righteous: 1 }),
      o("charm", "Say Liu Qing has never flattered her once, on principle", "She told me she's never flattered you once. On principle. She thinks you'd see through it.",
        "*One pale eyebrow lifts very slightly.* “On principle.” *She considers this.* “…Then her 'compliments' are sincere.” *She frowns at that as if at an unbalanced ledger.* “That is worse. Sincere compliments from a courtesan require a response.” *She looks pained.* “Tell her We are… adequately pleased.”",
        "The courtesan's compliments are sincere. I do not know what to do with sincere. I sent 'adequately pleased'. That is a great deal, from me.", { affection: 3, awe: 1 }),
      o("villain", "Say she's useful precisely because she's a knife", "She's a knife. That's why she's useful. Every court needs one that's honest about being sharp.",
        "*The Queen inclines her head.* “A knife that admits it.” *Cold approval.* “Better than a courtier who pretends to be a pillow.” *A pause.* “Very well. We will use her intelligence. We will not turn Our back to her.”",
        "He keeps knives and admits it. I keep a sword. We understand each other better than I would like.", { awe: 2, trust: 1 })
    ),
    S(
      "*She walks to a map of Frostveil's southern border, marked with red flags.* “Feng Ling's banners. Her third probe. There will be a fourth; she counts in fours.” *Her gauntleted finger traces the line.* “She wants the passes. She will not get them.” *A pause.* “Your court will meet her eventually. When it does, I want to know where Cloudpeak stands.”",
      o("noble", "Beside Frostveil. Without conditions", "Beside Frostveil. If Feng Ling crosses that border, she crosses Cloudpeak's.",
        "*She is very still.* “Without conditions.” *She looks at you.* “Every ally We have ever had asked for something first.” *Slowly:* “You did not.” *She turns back to the map.* “…Noted. That is all.” *Her voice is not quite steady.*",
        "Beside Frostveil. No conditions. No price. I will not thank him. I will remember it until I die.", { trust: 4, affection: 2, righteous: 1 }),
      o("villain", "Wherever benefits both, and Feng Ling may be useful", "Wherever benefits us both. Feng Ling may be more useful bent than broken.",
        "*Her finger stops on the map.* “Bent.” *A long, cold look.* “You would court Our rival.” *Not a question.* “…Do as you like with Feng Ling, Sovereign.” *Very low:* “But if she ever crosses Our border again, We will freeze her banners, whatever she is to you.”",
        "He would bend my rival. Perhaps bed her. I will not ask. I will freeze her banners anyway.", { awe: 2, jealousy: 3, corruption: 1 }),
      o("charm", "Offer to deliver Feng Ling's next envoy back frozen", "I'll personally escort her next envoy home. Frozen, if you like.",
        "*The faintest exhalation.* “Frozen.” *She considers.* “…Partially.” *She almost smiles.* “Ying Xue insults them daily now. They are already very cold.” *A pause.* “You may help. It is a pleasant duty.”",
        "He offered to freeze an envoy for me. As a courtship gesture. It worked. I hate that it worked.", { affection: 3 }),
      o("villain", "[Dread] Her captains already know whose ally you are", "Wherever I stand, her captains already know it. Ask your scouts.",
        "*Her finger stops on the map.* “We have heard what your name does in the south.” *She taps a red flag.* “This probe turned back from the pass a day early. Our scouts say her captains asked a shepherd whether it was true the Sovereign of Cloudpeak had wintered in Frostveil.” *A pause.* “The shepherd lied and said yes. We have rewarded him.” *Glacial, and not displeased:* “For ten years Frostveil has been feared because We froze Our own uncles. We find We do not mind sharing the distinction.” *The 'I', very low:* “Stand beside Us, then. Where they can see you.”",
        "His name turned back a war-queen's probe before he ever set foot on the pass. I have never borrowed anyone's fear. It fits better than I expected.", { awe: 3, affection: 2 },
        { req: { dread: 50 } })
    ),
    S(
      "*She turns from the map.* “Qin Shuang fought her cousin. The forty-second duel. We had the bells rung.” *A pause.* “She cried. We did not.” *Another pause.* “Much.” *She looks at you.* “She told Us you taught her to see Heaven lean. You did for my vanguard what We could not.” *Very cold, very sincere:* “What do We owe you?”",
      o("noble", "Nothing. She did it herself", "Nothing. She did it herself. I only told her where to look.",
        "*She lets the pause go on until it is a verdict.* “You refuse payment.” *A slow nod.* “Then We will owe it. Silently. For a long time.” *The 'I':* “I do not like owing. For you, I will make an exception.”",
        "He refused payment. Now I owe him. I have owed no one in ten years. It is strange. It is warm.", { trust: 3, affection: 3 }),
      o("charm", "Ask her to remove one gauntlet, as payment", "One gauntlet. Removed. For one minute.",
        "*The silence is absolute.* *In Frostveil, the gesture is very nearly a proposal, and you both know it.* *Her fingers go to the buckle at her wrist, rest there, and do not open it.* *Instead she holds out her gauntleted hand, white starsteel, without looking at you.* “…Not that. Not yet. You may hold this one minute,” *she says.* “That is all.” *It is closer to five.*",
        "He asked for the gauntlet. I reached for the buckle. My hand knew what it wanted before the Queen did. One minute, I said. Four minutes and forty breaths.", { affection: 4, trust: 1 }),
      o("villain", "Say Qin Shuang crushed him. That's payment enough", "She made her cousin yield in the snow before the whole clan. That's payment enough for both of us.",
        "*The Queen is quiet a moment.* “She did.” *Something unreadable crosses her face.* “I watched her stand over him. She did not look like a whetstone.” *Low:* “She looked like Us, at twenty-two.” *A pause.* “I do not know if that is a compliment to her.”",
        "Qin Shuang was cruel to Haoran. She learned it somewhere. From me. From him. Both.", { awe: 2, corruption: 1 },
        { req: { flag: "qinshuang_duel_crush" } })
    )
  ),

  talk(
    "lengshuang_t07",
    "Cardinal Yin's Hand",
    "reaction",
    { recruited: false, minQuestStage: 2, minAffection: 55 },
    "The cipher on her uncles' letters is broken: Cardinal Yin's hand. Leng Shuang asked how a queen should hold a name like that.",
    S(
      "*The night after the cipher broke. The decoded letters still lie on the vault table; she has let no one tidy them. Yesterday's frost has not melted; it has thickened, and climbed the walls to the ceiling.* “I have read it forty times,” *she says in a perfectly level voice.* “It does not improve.” *She looks up.* “All night I have thought about the girl it was written about. She was twenty-two, and she believed she was going mad.”",
      o("intimate", "Cross the frost and stand beside her", "Walk across the frozen floor and stand beside her at the table.",
        "*The frost cracks under your feet with every step. She watches you come.* *When you reach her, she doesn't look at you; she just lets her shoulder rest against your arm, very slightly.* “Ten years,” *she says.* “Ten winters at their graves, making sure I still believed myself.”",
        "He walked across my frost. It broke under him. He kept walking. No one has ever walked across it.", { affection: 4, trust: 2 }),
      o("noble", "Tell her she was right all along", "You were right. Every year at those graves, you were right.",
        "*She closes her eyes.* “Right.” *The frost on the walls stops spreading.* “…I have needed to hear someone say that for ten years.” *A long breath.* “Not that it was justified. That I was right. Those are different.”",
        "Right. Not forgiven. Not excused. Right. The ice in my chest moved.", { trust: 4, affection: 1 }),
      o("villain", "Note Cardinal Yin is still alive, and still writing", "Cardinal Yin is still alive. Still writing letters. Still deciding which girls should kneel.",
        "*The frost surges up the walls, white and sudden.* *Her gauntleted hand closes on the letter until it crumples.* “Still.” *Very quiet:* “How many other girls, Sovereign?” *She doesn't wait for an answer.* “Find out. I want the count.”",
        "Still writing. Other girls. Other uncles. Other nights like mine. I want the count. I want every one.", { awe: 3, corruption: 2 })
    ),
    S(
      "*She smooths a crumpled letter, slowly.* “I have spent ten years punishing hands.” *She looks up.* “The head lives in the Upper Realm and signs himself in Tribunal ink.” *A pause.* “We cannot reach the Upper Realm. Not yet. Tell me what to do with a name I cannot reach.”",
      o("noble", "Say it every morning. Don't let it fade", "Say it every morning. Don't let it fade. The day will come when you can reach it.",
        "*She is still.* “Every morning.” *A slow nod.* “Cardinal Yin.” *She says it as if testing a blade.* “…Yes. I will say it each morning, so as not to forget it.” *A pause.* “And you will tell me when the day comes.”",
        "Cardinal Yin. I will say it each morning. Like a prayer, but the opposite.", { trust: 3, righteous: 1 }),
      o("villain", "Make him reach for you instead", "You don't reach him. You make him reach for you, and freeze the hand that does.",
        "*Her eyes narrow, thinking.* “Bait.” *Slowly:* “He wants Frostveil kneeling. If he thinks We are close to kneeling…” *She stops.* *A cold, slow smile: the first true smile you've seen on her.* “He will send another hand. And I will have it.”",
        "Make him reach. Freeze the hand. He thinks like winter. I have never met anyone who thinks like winter.", { awe: 3, corruption: 2, affection: 1 }),
      o("charm", "Write him a letter. In his own cipher", "Write him a letter. In his own cipher. Unsigned. Just: ‘We have read your mail.’",
        "*She looks at you as though you were weather she has not yet decided to permit.* *Then, very slowly, she picks up a brush.* “‘We have read your mail.’” *She writes it in the Tribunal cipher, perfectly.* “He will not sleep for a month.” *She seals it.* “…That is petty. I find I enjoy petty.”",
        "Petty. I have never been petty. Feng Zhi is petty. Perhaps there is something to it.", { affection: 3, awe: 1 }),
      o("noble", "[Soul Transformation] Tell her the Upper Realm is closer than she thinks", "Not yet is shorter than you think, Shuang. Feel it.",
        "*She studies you across the vault table, and the frost on the walls stops climbing.* “Your soul has changed.” *Not a question; she can feel the weight of it from where she sits.* “Soul Transformation. In a season.” *She sets the letter down, very precisely.* “Then 'not yet' is shorter than We had planned for.” *Very quietly:* “I find I can be patient for a man who climbs that fast.”",
        "He climbs the way a storm climbs a mountain. The Upper Realm is a staircase now, not a sky.", { trust: 3, awe: 3, affection: 1 },
        { req: { realmIndex: 7 } })
    ),
    S(
      "*She rolls up the letters and binds them with white silk.* “Here is Our choice, Sovereign. I can wait, patient as snow, for the day you take Cloudpeak above the clouds, and face him there. Or I can begin now: spies, letters, hands frozen one by one, until he bleeds from a thousand cuts.” *She looks at you.* “Advise Us.”",
      o("noble", "Wait. Face him openly, with the truth", "Wait. When we reach the Citadel, you'll face him in the open with these letters in your hand. Let the whole Upper Realm see.",
        "*She considers.* “In the open.” *A long breath.* “Not a thousand cuts. One verdict.” *She sets the letters in a lacquered box.* “I executed my uncles in the dark. I will face their master in the light.” *She closes the box.* “Patience, then.”",
        "In the light. I did the first thing in the dark. I will do the last thing in the light. With him beside me.", { trust: 4, affection: 2, righteous: 3 },
        { setFlag: "lengshuang_yin_patience" }),
      o("villain", "Begin now. A thousand cuts", "Begin now. Every agent, every letter, every hand he sends north: freeze them. Let him bleed slowly.",
        "*A slow, terrible smile.* “A thousand cuts.” *She hands you the first letter.* “Then the first cut is yours. Find me the courier who carried these.” *The frost on the walls glitters.* “I have waited ten years. I would like to begin tonight.”",
        "Tonight. I begin tonight. He gave me permission to stop waiting. I will never forget who gave it.", { awe: 4, affection: 2, corruption: 4, demon: 2 },
        { setFlag: "lengshuang_yin_vengeance" }),
      o("intimate", "Tell her you'll stand beside whichever she chooses", "Whichever you choose, I'll be beside you when you face him.",
        "*She lets the silence fall like the first snow at court, when no one may speak.* *Then she lays her gauntleted hand flat on the box of letters, and the frost that had climbed to the ceiling stops climbing.* “Then I choose patience,” *she says.* “Because you will be there. A woman alone needs vengeance. A woman with an ally can wait.”",
        "I chose patience because he'll be there. I would not have chosen it alone. That is what allies are.", { affection: 4, trust: 3 },
        { setFlag: "lengshuang_yin_patience" })
    )
  ),

  talk(
    "lengshuang_t08",
    "The Gauntlet, Again",
    "romance",
    { recruited: false, minAffection: 62, minQuestStage: 2, minMilestones: 2 },
    "Since the ice terrace, the Snow Queen has held out her gauntleted hand to be warmed three times, and reached for its buckle once. She has never once mentioned it. Tonight she did.",
    S(
      "*The ice terrace at dusk. A sparring session has just ended; frost is in your hair, and hers. She stands at the balustrade looking out over the Shattered Star Domain, both gauntlets on.* “We kissed you,” *she says, without turning.* “Here. After the spar. We commanded Ourself not to.” *A pause.* “Ourself declined. We have been holding the inquiry ever since, and the accused will not stop smiling.”",
      o("charm", "Ask whether you're about to be executed", "Am I about to be executed, then?",
        "*She turns. Her expression is glacial. Her eyes are not.* “The disobedience was Ours.” *Frost runs along the balustrade under her hand and stops.* “We are considering Our own punishment.” *She holds out her right hand, the white starsteel still on it.* “It is severe. You will warm this. For an hour.”",
        "My punishment for kissing him is holding his hand for an hour. I wrote the law. I can be lenient with myself. Once.", { affection: 4 }),
      o("noble", "Tell her she doesn't need to command herself with you", "You don't have to command yourself, with me. You can just choose.",
        "*The frost along the balustrade stops spreading.* “…Choose.” *She looks at her gauntleted hands.* “I have commanded myself every moment for ten years. It is how I survived.” *Slowly, she holds one of them out to you, starsteel and all.* “I do not know how to simply choose. Teach me.”",
        "Teach me to choose. I said it. A queen asking to be taught. He didn't laugh. He took my hand.", { trust: 4, affection: 2 }),
      o("villain", "Say disobedience suits her", "Disobedience suits you. You should practice it more.",
        "*Frost flickers along the balustrade.* “Practice.” *Her eyes narrow.* “You would encourage a queen to disobey her own laws.” *A pause.* “…Which law did you have in mind?” *Her voice has dropped very slightly.*",
        "He asked me to disobey more. I asked which law. I am playing his game. I have never played anyone's game.", { awe: 2, affection: 2 })
    ),
    S(
      "*Her gauntleted hand is between yours, the starsteel cold as river stone. She is staring straight ahead.* “In Frostveil,” *she says, very evenly,* “a woman removes a gauntlet for a man in one circumstance only.” *A pause.* “You know this.” *Another pause.* “It is why it is still on.”",
      o("intimate", "Lift her hand and kiss her knuckles", "Lift her hand and press your lips to the frozen steel over her knuckles.",
        "*For a moment the Queen of Frostveil forgets to breathe, exactly as she did on this terrace the first time.* *Then she turns, takes your collar in her gauntleted hand, and kisses you: cold, imperious, and this time not over almost before it starts.* *When she pulls back she is breathing fast, frost and colour both in her cheeks.* “…That is not all,” *she says.* “That is not all.”",
        "I said 'that is not all'. I have never said it. It is not all. There is more. I want more.", { affection: 4, trust: 2, jealousy: -2 }),
      o("noble", "Ask her what she wants it to mean", "I know what it means in Frostveil. What do you want it to mean?",
        "*Under your palms her fingers flex inside the steel, once, the way a sleeper's do.* “…I want it to mean what it means.” *Very low.* “And I want to not have decided it because of a prophecy, or a custom, or a swordsman.” *She looks at you.* “When it comes off, I want to have chosen it. Will I have chosen it?”",
        "I asked him if I would choose it. He said only I could know. I know. When the day comes, I will have chosen.", { trust: 4, affection: 2 }),
      o("charm", "Note she has reached for the buckle four times now", "You've reached for that buckle four times now. By Frostveil law, I believe that's a binding contract.",
        "*Her eyes widen (genuine alarm) then narrow.* “There is no such law.” *A pause.* “…There is a very old one.” *Another pause.* “It was repealed.” *She does not take her hand back.* “By Us. Just now.”",
        "I repealed a law on the spot to avoid admitting he was right. He was right. The law was real.", { affection: 4, awe: 1 })
    ),
    S(
      "*Night has fallen over the terrace. Her gauntleted hand is still between yours, and the starsteel has stopped drinking the heat from your palms.* *She looks down at it as if it belonged to someone else.* “The Frost Heart.” *Quietly:* “Ten years this hand has been ice inside the steel. Tonight it is only cold.” *She looks up.* “You said you were searching for another cure. Not the swordsman's. Have you found one?”",
      o("noble", "A rite: qi circulated between equals", "There's a rite. Two cultivators of matched strength circulating qi together, until the Frost Heart learns warmth without breaking.",
        "*Her breath stops showing in the air; she is holding it.* “Matched strength.” *She understands at once what it requires: how close.* “…That is a great deal of trust, Sovereign.” *A long silence.* “I will need three days to answer.” *She doesn't let go of your hand.*",
        "Three days. I'll need three days. I already know the answer. I need three days to be brave enough to say it.", { trust: 3, affection: 3 }),
      o("intimate", "Tell her you're holding it right now", "I think I'm holding it right now.",
        "*She looks down at your joined hands.* *Her breath catches.* “…That is a romantic notion, not a cure.” *But she doesn't argue further.* *She steps closer instead, until her forehead rests against your shoulder.* “Find the real one,” *she whispers.* “I want to keep this one too.”",
        "He said he's holding the cure. It is not a cure. It is better than a cure. I will want both.", { affection: 4, trust: 2 }),
      o("villain", "Say there is, and it requires her to trust you completely", "There's a cure. It requires you to trust me with your meridians… completely.",
        "*Her gaze sharpens.* “Completely.” *She studies you.* “You could kill me, with that trust.” *A long, glacial pause.* “…You could have killed me a dozen times already.” *She lifts her chin.* “Very well. I will think on it. You have earned the asking.”",
        "He could kill me with my own meridians. He told me so plainly. That is why I may say yes.", { awe: 3, trust: 2 })
    )
  ),

  talk(
    "lengshuang_t09",
    "Ten Years Without Fingertips",
    "romance",
    { recruited: false, minAffection: 75, minQuestStage: 4, minMilestones: 4 },
    "Weeks after the rite, the Queen still keeps her gauntlets off in the warm room deep in the Frozen Citadel. She asked you to stay again, and this time she gave no command at all.",
    S(
      "*Some weeks after the rite. The one warm room deep in the Frozen Citadel: the hearth only she knew, and now you. She sits before the fire with both gauntlets off, as she always does in this room now, a stack of petitions on her knee that she is not reading. She keeps laying her palms on things instead, the fur rug, the hearthstone, the side of her cup, the way a physician lays a palm on a fevered brow.* “Fur is warmer than silk,” *she says, without looking up.* “That much my hands tell me now. Not the weave. Not the grain of the stone. Only which is warmer.” *A pause.* “Every day I learn which things are warm. It is a longer list than I was told.”",
      o("intimate", "Kneel and take her hands", "Kneel before her by the hearth and take her warm hands in yours.",
        "*She lets you.* *Then she frees one hand and lays it on your face, as she did the morning after the rite. She still cannot feel the shape of you, only the heat, and she frowns at it as she did then.* “This much I have,” *she says quietly.* “Every morning, this much.” *Her palm stays.* “The rest the physicians promise when it pleases them. I would like to be holding something warm when it comes.”",
        "His face under my palm. Heat, not shape. I know his jaw by sight; one day I will know it by touch. I want to be touching it that day.", { affection: 4, trust: 2 }),
      o("noble", "Sit beside her and let her feel the fire", "Sit beside her and simply let her feel the fire.",
        "*For a long time she just holds her hands to the hearth.* *Then she leans sideways, a small, careful movement, until her shoulder rests against yours.* “Still warm,” *she says.* “Every morning I wake and test it. Every morning it is still here.” *The 'I':* “I am still afraid it will go away.”",
        "I told him I'm still afraid the warmth will leave. He said it won't. I believe him. He has never lied to me.", { trust: 4, affection: 2 }),
      o("charm", "Offer her a Phoenix Flameberry", "Offer her a Phoenix Flameberry, warm from your sleeve.",
        "*She takes it in her bare fingers and turns it slowly, feeling the heat.* “A fire-fruit. For the Snow Queen.” *She bites. Her eyes close.* “…I have eaten eleven of these since the rite. Ying Xue keeps count. She disapproves.” *She eats it very slowly, licking the juice from her fingertip, and doesn't seem to realise what that does to you.*",
        "A flameberry. Hot. Sweet. I licked my fingers like a peasant. He stared. I realised why. I did it again.", { affection: 4, awe: 1 })
    ),
    S(
      "*She sets the petitions aside, rises before the fire and unfastens her silver mantle slowly, by heat and by memory, since her fingertips still tell her nothing of the clasp.* “The first night in this room, We commanded you to dare.” *The mantle falls.* “I had rehearsed it for three days. I was rather proud of it.” *Then the 'I', with no Queen standing in front of it at all:* “Tonight I have no command. I only want you here. Is that permitted?”",
      o("intimate", "Cross the room to her", "Cross the room to her.",
        "*She meets you halfway, as she did the first night and every night since: the Snow Queen, who once never moved toward anyone.* *Her warm hands slide into your collar.* “Slowly,” *she whispers.* “I want to feel all of it. I am still catching up on ten years.”",
        "Half the room, again. I used to think meeting in the middle was a concession. It is the best part.", { affection: 4, trust: 3, jealousy: -2 }),
      o("noble", "Ask her once more if she is certain", "Are you certain? Not as a queen. As you.",
        "*She is still.* *She never repeats a question, but she answers this one twice.* “I was certain the first night.” *Softer:* “I am more certain now.” *She reaches for your hand.* “Do not ask a third time. Come here.”",
        "He asked as me, not the queen. Again. I answered twice. He is the only one I answer twice.", { trust: 4, affection: 3 }),
      o("charm", "Say ‘Kneel…’ and stop yourself, as she always does", "Look at her steadily and say, “Kneel…” then stop, just as she always does.",
        "*Her eyes widen.* *For a moment you think she'll freeze the room.* *Then she laughs: the low, startled laugh that, before you, no one in Frostveil had heard in ten years.* “Impertinent,” *she breathes, and pulls you down with her before the hearth.* “Insufferable. Come here.”",
        "He used my own word on me. I laughed. Out loud. In my own Citadel. Then I stopped laughing, for good reasons.", { affection: 4, awe: 2 })
    ),
    S(
      "*Before the fire, her hair loose, crown set aside on the stone, she looks up at you with eyes that are no longer cold at all.* “Say something to me,” *she whispers.* “Not to the Queen. To me.”",
      o("intimate", "‘Leng Shuang.’", "Leng Shuang.",
        "*Her breath catches as if you've touched her somewhere no one ever has.* “Again.” *You say it again.* *There is no frost on the window tonight. There hasn't been for weeks.*",
        "I woke warm again. I have stopped lying still to check. I know it will be there.", { affection: 4, trust: 3, jealousy: -4 },
        { isFadeToBlack: true }),
      o("noble", "'You're warm. And you chose it.'", "You're warm. And you chose it. No prophecy did.",
        "*Her eyes fill.* “I chose it,” *she whispers.* *She pulls you down, and the last thing you see is her bare hands (warm, alive) on your shoulders, and then the fire takes the rest of the light.*",
        "Warm, and chosen, and chosen again. The Script still has no word for it. I have stopped needing one.", { affection: 4, trust: 4, jealousy: -3 },
        { isFadeToBlack: true }),
      o("charm", "‘That is not all.’", "That is not all.",
        "*She laughs again, against your mouth.* “No,” *she agrees.* “That is not all. Not nearly.” *The crown rolls a little way across the stone. Neither of you picks it up until morning.*",
        "That is not all. My own words, turned. I will never dismiss anyone with them again. They mean something else now.", { affection: 4, awe: 1, jealousy: -3 },
        { isFadeToBlack: true })
    )
  ),

  talk(
    "lengshuang_t10",
    "Level Ground",
    "romance",
    { recruited: false, minAffection: 85, minQuestStage: 4 },
    "On the night before the ceremony, the Queen of Frostveil came down her throne steps once, for you alone, to practise meeting you on level ground. Tomorrow she does it before her court.",
    S(
      "*The night before the ceremony, she summons you to the throne room: empty, cold, lit only by starlight through the ice. She stands at the foot of the throne, not on it.* “Tomorrow We will descend before the court.” *She looks at the throne.* “Ten years I have not come down those steps for anyone. I would like to know how you will receive Us.”",
      o("noble", "As an equal. On level ground", "On level ground. Not one step above or below.",
        "*She looks at the steps for a long time.* “Level ground.” *A slow nod.* “Yes. That is correct.” *Quietly:* “In other courts a consort kneels to be raised, or is led up by the hand like a bride at a fair.” *She lifts her chin.* “I will not kneel. I will not be lifted. I will stand where you stand.”",
        "Level ground. He offered it before I asked. He knows exactly what I am.", { trust: 4, affection: 2 }),
      o("charm", "Offer to carry her down the steps", "I could carry you down. Save time.",
        "*She stares at you.* *A long, appalled silence.* “…You will do no such thing.” *A pause.* “Before the entire court.” *Another pause, much quieter.* “…Perhaps afterward. Privately. Once.”",
        "He offered to carry me. Absurd. I said perhaps afterward. I meant it. What is happening to me.", { affection: 4 }),
      o("villain", "Say the court should see her choose a superior", "Let the court see their Queen descend to meet the one man she considers above her.",
        "*Frost spreads from her boots, sharp and sudden.* “Above Us.” *Glacial.* “No one is above Us.” *A long silence.* “…You are beside Us. That is a different place, and it is the only one I offer.” *Cold:* “Accept it, or do not come tomorrow.”",
        "He tested whether I'd kneel to him. I will not. He smiled when I refused. He wanted me to refuse.", { awe: 3, trust: 1 })
    ),
    S(
      "“Our court will expect a speech.” *She turns to face you.* “For thirty years they have been told what We would yield to, and on which lake, and in what season.” *A pause.* “I would like to say something to them that undoes it. But I have only ever said ‘That is all.’” *Very low:* “Help me.”",
      o("noble", "‘We yield to no one. I choose.’", "Say: ‘We yield to no one. I choose.’ Let them hear both voices.",
        "*She repeats it silently, lips moving.* “We yield to no one. I choose.” *She looks at you.* “Both voices. The Queen and… me.” *A slow breath.* “Yes. They have only ever heard one of them.” *Softly:* “Tomorrow they will hear the other.”",
        "Both voices. The court has never heard the 'I'. Tomorrow they will. Because he asked.", { trust: 4, affection: 2, righteous: 2 }),
      o("intimate", "Tell her to say nothing; just hold your hands", "Say nothing. Take my hands in your gauntlets and hold them until the steel warms. They'll understand.",
        "*Her gauntleted hands close, slowly, into fists, and open again.* “Not bare.” *She weighs it as she weighs a border.* “No. Our hands come off before witnesses once, on the lake, for a vow; not in a hall, for a speech.” *A pause.* “But steel that warms in front of them…” *She looks at her hands.* “They will see it fog. They will know what it costs Us to leave it on. That is a speech no prophecy can answer.”",
        "Steel, warming, before the whole court. They will understand that the rest is promised elsewhere. The lake will hear it. The court can watch the steel.", { affection: 4, trust: 2 }),
      o("villain", "Say: 'The prophecy's author will answer to me'", "Tell them: ‘The ones who wrote that prophecy will answer to Us. Personally.’",
        "*A slow, cold smile.* “Personally.” *She considers.* “Cardinal Yin will hear of it by spring.” *She nods.* “Yes. Let him.” *She looks at you.* “And then… the other part. After. I will say that part too.”",
        "Let the Cardinal hear it. Let him know I'm coming. Then I'll say the part that's only for him.", { awe: 3, corruption: 2 },
        { req: { flag: "lengshuang_yin_vengeance" } })
    ),
    S(
      "*She climbs the steps, turns at the top, and comes down them again, slowly, deliberately, for an audience of one.* *She stops before you on level ground, gauntlets still on; those are for tomorrow.* “That is how it will be done,” *she says.* “Tonight I wished to do it once where no one could see Us falter.” *A breath.* “Tomorrow I will say ‘I choose.’ Tell me now what you will answer.”",
      o("intimate", "‘Dao Partner. My equal in all things.’", "Dao Partner. My equal in all things.",
        "*Her gauntleted hands tighten on yours.* “Dao Partner,” *she repeats under her breath, testing its weight.* “My equal in all things.” *A pause, and then, in the empty dark, she smiles.* “Say it exactly so tomorrow. I shall not smile in front of the court.” *The room cools a degree.* “I shall try not to.”",
        "He answered before I had finished asking. Tomorrow the court will hear it. Tonight it was only mine.", { affection: 4, trust: 4, awe: 3, jealousy: -4, righteous: 3 }),
      o("noble", "‘You never knelt. Not once.’", "You never knelt. Not to the prophecy, not to the swordsman, not to me. That's why I'm here.",
        "*She closes her eyes briefly.* “…Not once.” *She opens them, and they shine.* “And you never asked Us to.” *A breath.* “Tomorrow I will tell the court that the Sovereign did not kneel when he met Us, and that We decided this was correct.” *Softer:* “Tonight I will tell only you. I decided it was everything.”",
        "He did not kneel. I did not kneel. We will meet in the middle tomorrow. That is what Dao Partner means.", { affection: 4, trust: 4, awe: 2, jealousy: -4, righteous: 2 },
        { req: { flag: "lengshuang_unbowed" } }),
      o("charm", "‘Warm hands, cold queen, one winter.’", "Two thrones, one winter. And I'll keep your hands warm in all of it.",
        "*In the empty throne room there is no one to gasp. The Queen's lips press together, then curve.* “Two thrones, one winter,” *she says.* “Accepted. That is…” *She stops.* “No. That is not all. Say it again tomorrow. Ying Xue will whistle, and I shall pretend not to hear.”",
        "Not 'that is all'. The beginning. Tomorrow I say it before my whole court. I will never be cold again.", { affection: 4, trust: 3, awe: 2, jealousy: -4 }),
      o("villain", "'Together, we'll freeze the Tribunal's pen.'", "Together we'll freeze the hand that wrote your prophecy, and the pen it used.",
        "*Frost and fire both seem to flicker in her eyes.* “The pen.” *She grips your hands tighter.* “Yes.” *To the empty hall, rehearsing, glacial and triumphant:* “Frostveil and Cloudpeak, one winter. Let the Upper Realm feel it.” *Softly, to you:* “Tomorrow I say it to them. And then, my equal, we will come home to the hearth.”",
        "One winter for our enemies. One hearth for us. Tomorrow I have both.", { affection: 4, trust: 3, awe: 4, corruption: 2, jealousy: -4 },
        { req: { flag: "lengshuang_yin_patience" } })
    )
  ),
];

export const TALKS: Record<string, CompanionTalk[]> = {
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
};
