// "Life together" conversations F (after the final bond scene / wedding): the Bamboo Sanctuary (Ch5) and
// Frostveil (Ch6) casts. See docs/COMPANION_FRAMEWORK.md §10.
//
// Ten talks per companion, `kind: "life"`, played in order after the main ten talks. life01 opens after the fifth
// milestone (`minMilestones: 5`; a wedded domain maiden counts as five); every later talk follows the previous one
// after a real-time rest (`restHours`), and some also wait for a late main-story chapter (8–12).
// Women: life as the Sovereign's Dao Partner / wife / devotee. Men: sworn-brother life (never romance).
// Flags set here are prefixed `<id>_life_`; options also read tier-1 flags (talksB.ts), court and main-story flags.
// Domain sovereigns (xuanji, lengshuang) use `recruited: false`, and read `pact_<id>` / `wed_<id>`.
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
      options: s.options.map((op, oi) => ({ id: `${id}_s${si + 1}${"abcdef"[oi]}`, ...op })),
    })) as [TalkStage, TalkStage, TalkStage],
  };
}

// =============================================================================================
// GU WEN — Sworn Brother, Physician of the Sworn Hall. Rounds, an apprentice, the student's visit, Shen Lian's
// elixir, a quarrel over a breakthrough, the emperor's recipe in the Citadel, a chart of a written life, the Echo
// War's field hospital, and the folio's last page.
// Sets: guwen_life_free_clinic / _war_clinic (01) · _apprentice_linyue / _apprentice_orphan (02) ·
// _ledger_told / _ledger_kept (03) · _cosigned / _refused_sign (04) · _recipe_burned / _recipe_kept (07)
// =============================================================================================

const guwen: CompanionTalk[] = [
  life(
    "guwen_life01",
    "Morning Rounds",
    { minMilestones: 5, restHours: 24 },
    "Gu Wen's first morning as Physician of the Sworn Hall began at the fourth bell with your pulse. By noon he had decided who the clinic was for.",
    S(
      `*The fourth bell. Your door opens without a knock. Gu Wen stands there in his field coat, the new Sworn Brother's sash folded into one of its pockets like a bandage.* "Hm. Morning rounds, Brother." *He sits on the edge of your bed and takes your wrist before you're properly awake.* "Physician of the Sworn Hall. I looked it up. The title comes with no duties at all." *He frowns at your pulse.* "So I've invented some."`,
      o("charm", "Pretend to still be asleep", "Keep your eyes shut and snore, very convincingly.",
        `"Your pulse just rose by nine beats, Brother. Sleeping men don't laugh at their physicians." *He writes something in the folio without letting go of your wrist.* "Entry forty-two: 'Pretended to be asleep. Badly.' I'm counting it as a brotherly act. Brothers waste each other's time."`,
        "He pretended to sleep. Sovereign of Cloudpeak. I've treated children with better technique. I'm unreasonably pleased.", { affection: 3 }),
      o("noble", "Sit up and give him the other wrist", "Sit up and hold out the other wrist as well.",
        `*He takes both, one in each hand, eyes half-closed.* "Left: ten thousand years of scar. Right: last night's wine." *He opens his eyes.* "You didn't sleep. You read the Script until the second bell. Your pulse is ink-stained." *He lets go.* "Duty one: I tell you that every morning until you stop."`,
        "He gave me both wrists before he was awake. Trust, measured at the radial artery.", { trust: 3, affection: 1 }),
      o("villain", "Ask what he'll do if you refuse rounds", "And if the Sovereign refuses his rounds?",
        `*He considers the question with the seriousness of a man reviewing a dosage.* "I'll come back at the third bell instead." *Pause.* "Then the second." *He folds his hands.* "I once outlasted an emperor, Brother. I can outlast your sleep."`,
        "He tested the edge of the job. Good. A physician should be tested. I found the edge. It's mine.", { awe: 2, trust: 1 })
    ),
    S(
      `*He walks you down through the sect while the mist still sits on the terraces, stopping for every pulse along the way: a gatekeeper, two kitchen girls, Yao Ling barefoot in the herb beds ('Shoes.' 'No.' 'Hm.'). At the Grand Mountain Gate a line of villagers is already waiting, sixty or seventy of them, with goitres and coughs and a child with a badly set arm.* "They heard the sect has a physician now." *He looks at the line, then at you.* "The clinic was built for disciples. I'd like to know what you think it's for."`,
      o("noble", "For whoever is in the line", "It's for whoever is standing in that line. Disciples or not.",
        `*He nods slowly.* "Whoever's in the line." *He's already rolling up his sleeves.* "Then I'll need four more beds, a second stove, and someone to tell the elders that their tea will be late." *He looks at you.* "That's you. You're the someone."`,
        "Whoever's in the line. He said it without counting the cost. I'll count it for him. That's my job too.", { trust: 3, righteous: 1 }),
      o("villain", "For the sect. Villagers can pay in loyalty", "For the sect first. The villages can have what's left, and remember who gave it.",
        `*He's quiet a moment.* "Remember who gave it." *He looks at the child with the bad arm.* "They will. I'll make sure it's the right man they remember." *Dry:* "A physician is the best spy a lord can have, Brother. Everyone tells us where it hurts."`,
        "He wants gratitude as a harvest. I can live with that, so long as the child's arm gets set first.", { awe: 2, trust: 1 }),
      o("charm", "Ask which of them he's already diagnosed", "Which of them have you diagnosed from here?",
        `"All of them." *Without looking.* "Goitre, goitre, wet lung, a liar—he wants a pill for his wife's temper—broken arm, pregnant and doesn't know, goitre." *He sighs.* "Iodine. The well below the ridge. I'll need kelp from the coast. And a word with that liar."`,
        "He asked how much I see. He likes watching me work. Most lords like watching me bow.", { affection: 2, awe: 1 })
    ),
    S(
      `*Noon. The child's arm is reset and splinted; the child is eating a sweet bun and glaring at Gu Wen with deep betrayal. He washes his hands in a basin and studies the queue that hasn't shortened.* "I need a ruling, Brother. Not a feeling. The stores won't stretch to both. A free clinic at the Gate for the villages, or a war clinic for the sect—surgeons, field kits, triage drills for the battles you keep walking into." *He dries his hands.* "Choose. I'll make whichever one excellent."`,
      o("noble", "The free clinic. Every first and fifteenth", "The free clinic. Open the Gate every first and fifteenth of the month.",
        `*He writes it on a board in large characters and hangs it on the Gate himself: 'Clinic. First and fifteenth. Free. Bring your own liar.'* *He steps back.* "Hm. The last part's a joke." *Pause.* "Mostly."`,
        "A free clinic with a sect's name over it. My mother would have walked three days for one.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "guwen_life_free_clinic" }),
      o("villain", "The war clinic. The Script won't wait", "The war clinic. The Script is going to send armies. I want my people stitched and standing.",
        `*He nods once, unsentimental.* "Field kits. Triage drills. Every disciple taught to pack a wound before they're taught to wave a sword." *He looks at the villagers.* "I'll see these today anyway. Off the books." *A beat.* "Don't argue. You'll lose."`,
        "He chose armies. He's right about the armies. I'll treat the villages at night and he'll pretend not to know.", { awe: 2, trust: 2 }, { setFlag: "guwen_life_war_clinic" }),
      o("intimate", "Both. I'll find the stores myself", "Both. I'll find the stores. You've carried enough rulings alone.",
        `*He looks at you for a long moment.* "Both." *He takes your wrist—out of habit—and doesn't check anything.* "Hm. You'd rob the Spirit Vein for my kelp." *He lets go.* "Free clinic first. War clinic when you've robbed it. Entry forty-three."`,
        "He'd steal for my clinic. Forty-three entries. I'll need a second folio for him by spring.", { affection: 3, trust: 2 }, { req: { affection: 85 }, setFlag: "guwen_life_free_clinic" })
    )
  ),

  life(
    "guwen_life02",
    "Hands for the Clinic",
    { afterTalk: "guwen_life01", restHours: 30 },
    "Gu Wen needed a second pair of hands and asked you to help him choose them. The choice said as much about him as about the apprentice.",
    S(
      `*The clinic, mid-morning, chaos. Three patients, one stove, one physician, and Gu Wen trying to grind a poultice with his elbow because both hands are busy.* "Brother. Don't stand there looking sovereign. Hold this." *He hands you a leg.* *It's attached to a disciple.* "I need an apprentice. I've needed one for a month. I've been refusing to admit it." *Grim:* "It's like admitting you need spectacles."`,
      o("charm", "Hold the leg and ask what it pays", "Hold the leg steadily and ask what the position pays.",
        `"Gruel and insults." *He stitches.* "The leg-holder position is filled, though. Excellent grip. Terrible bedside manner." *To the disciple:* "He's the Sovereign. Don't faint." *The disciple faints.* "Hm. Told you."`,
        "He held the leg and joked while I stitched. That's half of an apprenticeship already.", { affection: 3 }),
      o("noble", "Ask what he needs from an apprentice", "What do you need, exactly? Not who. What.",
        `*He ties off the stitch and thinks.* "Steady hands. Someone who can be told they're wrong without bleeding." *A pause.* "And someone who'll tell me I'm wrong. I'm getting old, Brother. Old physicians get certain."`,
        "He asked what, not who. That's how I'd have asked it. Irritating.", { trust: 3 }),
      o("villain", "Suggest an apprentice who'll report to you", "Choose someone who'll also tell me what you're too kind to.",
        `*He gives you a long, flat look.* "You want a spy in my clinic." *He thinks about it.* "Hm. You want someone who'll tell you when I'm working myself sick." *Dry:* "That's not a spy. That's a nurse. I'll allow it."`,
        "He wanted eyes on me. He thinks he wanted eyes on the clinic. I know which.", { awe: 1, trust: 2 })
    ),
    S(
      `*Two names are written on the slate by the door. 'Lin Yue — the Healer. Already better than me at kindness. Will cry at amputations.' And beneath it: 'Ah Shu — village orphan, 14, set her own brother's arm with a fence post. Can't read.'* *Gu Wen taps the slate with his pestle.* "I'd take either. I can't train both. Hm." *He doesn't look at you.* "The orphan reminds me of someone. That's not a qualification. It's a symptom."`,
      o("noble", "Say Mu Qingyang turned out well", "The last orphan with clever hands you trained turned out a genius.",
        `*He's quiet.* "Turned out a genius. Turned out a hero. Turned out a man the Script wanted to watch me die for." *He sets the pestle down.* "That's what frightens me, Brother. I don't know if I'm choosing her or choosing to do it over."`,
        "He named it. I couldn't. That's what brothers are for, apparently.", { trust: 3, affection: 1 }),
      o("charm", "Note Lin Yue would bring better tea", "Lin Yue would at least make the tea drinkable.",
        `"Everyone keeps complaining about my tea." *Offended.* "It's medicinal." *A pause.* "…She did bring me a jar of her chrysanthemum. I've been drinking it in secret." *Grudging:* "It's very good. Don't tell her."`,
        "He knows about the tea. Everyone knows about the tea. I'll have to drink it in public now.", { affection: 2 }),
      o("villain", "Lin Yue was the Script's anchor. Keep her close", "Lin Yue was the Script's anchor once. A sharp physician should keep her close.",
        `*His eyes narrow.* "Hm. You'd put the hero's sister in my clinic so I can watch her pulse for you." *He considers it without approving.* "I'd watch it anyway. She works too hard." *He looks at the slate.* "Your reason's ugly. The answer's not."`,
        "He reasons like a general. I reason like a physician. We arrive at the same bed.", { awe: 2 })
    ),
    S(
      `*He wipes the slate clean with his sleeve and holds the chalk out to you.* "Write the name. I'll argue with it for a day, then I'll do it." *Hm.* "That's how I took the Sworn sash, too."`,
      o("noble", "Write 'Lin Yue'", "Write: Lin Yue.",
        `*He reads it.* "The healer." *He nods slowly.* "She'll teach me as much as I teach her. Probably more about patients." *Beat.* "I'll teach her to stop crying at amputations." *Another beat.* "No, I won't. She should keep crying. Someone should."`,
        "Lin Yue. Good hands, gentle heart. I'll guard both.", { trust: 2, affection: 2 }, { setFlag: "guwen_life_apprentice_linyue" }),
      o("intimate", "Write 'Ah Shu'. Do it over, and do it right", "Write: Ah Shu. Then tell him: do it over, and this time stay.",
        `*He stares at the slate for a long time.* "Stay." *He takes the chalk from you and adds, under her name, in his cramped hand: 'Teach to read first.'* "Mu Qingyang never learned to read properly. I was too busy teaching him cauldrons." *Quietly:* "Thank you, Brother."`,
        "Do it over and stay. Twenty years too late for one student. Not for this one.", { affection: 3, trust: 2 }, { setFlag: "guwen_life_apprentice_orphan" }),
      o("charm", "Write both. Make Yao Ling teach the second", "Write both, and tell Yao Ling she's teaching the second one herbs.",
        `*He looks at the slate, then out at the herb beds where Yao Ling is singing to a mandrake.* "Hm. Two apprentices and a three-hundred-year-old fairy who won't wear shoes." *He sighs.* "Ah Shu goes to the clinic. Lin Yue comes when she can. Entry forty-four: 'Overruled me. Correctly.'"`,
        "Two students. Three hundred-year-old co-teacher. I'm going to die of this. Happily.", { affection: 3 }, { setFlag: "guwen_life_apprentice_orphan" })
    )
  ),

  life(
    "guwen_life03",
    "The Student Comes Home",
    { afterTalk: "guwen_life02", restHours: 40 },
    "Mu Qingyang visited his old teacher at Cloudpeak. The forged ledger was in a drawer between them the whole time.",
    S(
      `*The clinic has been scrubbed twice. Gu Wen has scrubbed it a third time. He stands at the window watching the Gate.* "He'll be here at noon. He's never been late in his life." *He straightens a jar that's already straight.* "Hm. I've treated plague. I've told an emperor no. I'm more nervous about a boy and a cup of tea."`,
      o("charm", "Offer to brew the tea yourself", "I'll make the tea. You'll only poison him with nerves.",
        `*He hands you the kettle with visible relief.* "Yes. Good. Not my recipe." *A pause.* "He'll notice. He always said my tea tasted like a boiled sandal." *Faintly:* "So did you. Everyone's a critic."`,
        "He took the kettle. Small thing. My hands needed something else to do.", { affection: 3 }),
      o("noble", "Ask what he's afraid of", "What exactly are you afraid of, Brother?",
        `*He keeps looking at the Gate.* "That he's grown into his cauldron. That he looks at me and sees the jealous old man the Script wrote." *He touches the locked drawer.* "That I'll see the boy, and the boy won't be there."`,
        "Said it out loud. Fear's easier to dose once it has a name.", { trust: 3 }),
      o("villain", "Remind him you can read the boy's thread", "I can see his thread from here. Shall I tell you what it looks like?",
        `*He turns sharply.* "No." *Then, slower:* "…No. I'd rather see the boy with my own eyes, and be wrong with my own eyes." *He folds his arms.* "But I'm glad you could. Keep it ready."`,
        "He offered me the answer early. I refused it. Physicians examine their own patients.", { awe: 2, trust: 1 })
    ),
    S(
      `*Mu Qingyang arrives on time, taller, with a scar across one palm and cauldron-rune ink in the lines of his hands. He bows to Gu Wen the old way—all the way to the floor—and Gu Wen takes his pulse before he's upright.* *Later, while the boy is out admiring Yao Ling's beds, Gu Wen sits very still.* "He's well." *Hm.* "He asked about the ledger. The forged one. He's heard rumours in the Sanctuary." *His hand rests on the drawer.* "It's in here. He doesn't know I'm the one it framed."`,
      o("noble", "He's whole. That's the promise kept", "He's whole, Brother. That was the promise, and it's kept.",
        `*He breathes out.* "Kept." *He rubs his eyes with the heel of his hand.* "Prognosis: alive. I wrote that. I didn't let myself believe it." *Very low:* "Thank you."`,
        "He kept it. Whatever else he did in the Sanctuary, he kept it. That's in the folio in red.", { trust: 3, affection: 2 }, { req: { flag: "guwen_promised_student" } }),
      o("villain", "I promised nothing. And yet here he is", "I promised you nothing. He's here anyway. Remember that, the next time you doubt me.",
        `*He gives you a long, dry look.* "You're asking for credit for an unwritten promise." *Hm.* "…I'll give you half. He's alive. You didn't swear it. You did it." *He shakes his head.* "Insufferable."`,
        "No promise, and the boy's pulse is fine. He likes to be trusted without guarantees. I'm learning to.", { awe: 2, trust: 1 }, { req: { flag: "guwen_no_promise" } }),
      o("charm", "Note the boy still bowed all the way down", "He still bows all the way to the floor. To you, not his cauldron.",
        `*Something eases in his face.* "All the way down. I taught him that." *A faint huff that might be a laugh.* "Then I told him a physician shouldn't bow to anyone. He never listened to that part."`,
        "He saw the bow. I saw the bow. Neither of us said 'son'. We both thought it.", { affection: 3 }),
      o("intimate", "Ask what the boy's pulse told him", "What did his pulse tell you, that his face didn't?",
        `"That he's tired." *Immediately.* "That the cauldron's quieter than it was. That he's lonely." *A pause.* "That he still holds his breath when he's about to ask me something hard." *He looks at the drawer.* "He held it for the ledger."`,
        "He asked the physician's question. Nobody asks me the physician's question.", { affection: 2, trust: 2 })
    ),
    S(
      `*Footsteps outside. Mu Qingyang is coming back up the path. Gu Wen unlocks the drawer, takes out the forged ledger—his own handwriting, better than his own—and holds it in both hands.* "Honesty's my one rule. I learned from Shen Lian to follow it with kindness." *Hm.* "I don't know which this is. Tell him, or keep it. Brother?"`,
      o("noble", "Tell him. And tell him who stopped it", "Tell him all of it. The forgery, the Script, and that you stayed.",
        `*When the boy comes in, Gu Wen hands him the ledger and talks for a long time, quietly. Mu Qingyang reads every page. At the end he closes it and says, hoarsely,* "Teacher, you should have told me in the valley." *Gu Wen:* "Yes." *The boy sits down beside him, as he did at fourteen, and neither of them says anything else.*`,
        "I told the truth and stayed in the room. Twenty years late, and the boy sat down beside me.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "guwen_life_ledger_told" }),
      o("villain", "Keep it. A secret he doesn't need to carry", "Keep it. He has enough to carry. Let the ledger be our burden, not his.",
        `*Gu Wen puts it back in the drawer and locks it.* *When the boy comes in, they drink your tea and talk about drying times and the Sanctuary's new roof.* *After he leaves, Gu Wen sits a long time with the key in his hand.* "That was kind." *Hm.* "I'm not certain it was honest."`,
        "Kept it. Kindness without the honesty first. I'll have to write that in the folio and look at it.", { trust: 1, awe: 2 }, { setFlag: "guwen_life_ledger_kept" }),
      o("charm", "Let him find it. Leave the drawer open", "Leave the drawer open and the key in the lock. Let the boy choose.",
        `*He looks at you sharply, then slowly takes the key out of his pocket and sets it in the lock, half-turned.* *Mu Qingyang sees it within a minute. He looks at Gu Wen. Gu Wen looks at the tea.* *The boy doesn't touch the drawer. At the door he says,* "Next visit, Teacher. Tell me then." *Gu Wen:* "Hm. Next visit."`,
        "Gave him the choice. He chose to wait for me. He's a better man than the Script wrote either of us.", { affection: 2, trust: 2 }, { setFlag: "guwen_life_ledger_told" })
    )
  ),

  life(
    "guwen_life04",
    "The Forbidden Formula",
    { afterTalk: "guwen_life03", restHours: 36 },
    "Shen Lian asked Gu Wen to co-sign the dual-qi elixir that got her expelled. He brought the question to you, and the folio.",
    S(
      `*The Nine-Tripod Alchemy Hall, late. Two cauldrons, one bottle of spirit-ginseng wine, one formula scroll laid out between Gu Wen and Shen Lian like a body on a table. Shen Lian is smiling. Gu Wen isn't.* *Shen Lian:* "Darling Sovereign. Tell the mushroom his signature is a formality." *Gu Wen:* "It's not a formality. It's my name."`,
      o("charm", "Ask what the formula does, exactly", "What does it do, exactly? I'd like to know what I'm mediating.",
        `*Shen Lian leans in, delighted.* "Opens the meridians of two cultivators to each other. Harmonises their qi. Doubles the gain of dual cultivation." *She winks.* "Among other effects." *Gu Wen, flatly:* "The other effects are why the Valley expelled her." *Shen Lian:* "The other effects are why the Valley's elders bought it in secret."`,
        "He asked for the facts first. Good. Shen Lian will lead with the other effects every time.", { affection: 2, awe: 1 }),
      o("noble", "Ask Gu Wen what he's afraid of signing", "Brother. What is it you don't want to put your name to?",
        `*He sets his cup down.* "Twenty years ago I said, under oath, that this formula was dangerous." *He looks at the scroll.* "It was. She's fixed it. It isn't now." *Hm.* "If I sign, I'm saying I was right then and wrong to stay wrong. That's a hard dose."`,
        "He asked about my fear, not her formula. Brothers ask the right organ.", { trust: 3 }),
      o("villain", "Note the Alliance would pay a fortune for it", "The Righteous Alliance's elders would pay a fortune for this. Quietly.",
        `*Shen Lian's eyes gleam.* "Darling. You're my favourite." *Gu Wen looks at you with physician's disgust.* "You'd sell a dual-cultivation draught to the men who expelled her for brewing it." *A pause.* "…That's actually rather funny." *He hates that it's funny.*`,
        "He'd sell it back to the hypocrites. I laughed. I'll have to examine why.", { awe: 2, corruption: 1 })
    ),
    S(
      `*Shen Lian slides the scroll across. Her voice drops, and the teasing goes out of it.* "Mushroom. I fixed the flaw you testified about. I spent twenty years fixing it, out of spite, in a cave. It's clean." *She taps the signature line.* "I want one name from the Valley on it. Yours. Because you're the one who'd never lie."`,
      o("noble", "Ask him to test it before he decides", "Test it. Your way. Every reagent, every dose. Then decide.",
        `*He's already reaching for his tools.* "Three days." *Shen Lian groans theatrically.* "Three days. You'll test the water." *Gu Wen:* "I'll test the water." *But he's looking at her notes with an expression you've seen on him only over very good herbs.*`,
        "Test first. Of course. The only honest signature is a tested one.", { trust: 3, righteous: 1 }),
      o("intimate", "Tell him this is the rest of the apology", "This is the other half of that wine, Brother. The half after the truth.",
        `*He's quiet for a long time.* "Truth, then kindness." *He looks at Shen Lian. She looks at the cauldron, very hard, for once not saying anything.* "Hm. You've been listening to my folio."`,
        "He quoted me back to me. I'll never be rid of him. I don't want to be.", { affection: 3, trust: 1 }),
      o("charm", "Offer to be the test subject", "I volunteer as test subject. For the sect's sake.",
        `*Shen Lian chokes on her wine.* *Gu Wen doesn't blink.* "Hm. With whom?" *He writes something.* "No. Volunteer rejected. Your meridians would test the formula, not the other way round." *He glances at Shen Lian.* "Stop laughing."`,
        "Volunteered. Shameless. Shen Lian laughed for a quarter-hour. So did I, later.", { affection: 3 })
    ),
    S(
      `*Three days later. The clinic. Gu Wen has the scroll pinned flat under four stones and a page of his own notes beside it, every line ticked.* "It's clean, Brother. Cleaner than mine would be." *He holds his brush over the signature line.* "Last question before I put my name where I swore it would never go. What would you do?"`,
      o("noble", "Sign it. Truth changes when the formula does", "Sign it. Honesty means telling the truth about the formula in front of you, not the old one.",
        `*He signs: neat, cramped, unmistakable.* *Then, under it, in smaller characters:* 'Tested. Safe. I was right in the past and wrong to stay there. — Gu Wen.' *He sends it to Shen Lian by runner. Her reply comes inside an hour: a single dried mushroom, wrapped in silk.*`,
        "Signed. Twenty years, and the ink went on smoothly. She sent a mushroom. I'm keeping it.", { trust: 3, affection: 2 }, { setFlag: "guwen_life_cosigned" }),
      o("villain", "Sign—and keep the Alliance's copy for leverage", "Sign it. And keep a copy for the day the Alliance's elders need reminding what they bought.",
        `*He signs, then pauses over a second blank scroll.* "One copy for the Tower." *He looks at you.* "And one for your Shadow Hall, I suppose." *He makes it, line by line, with visible distaste.* "Hm. A physician's signature as blackmail. Entry forty-five: 'Made me complicit. I didn't stop him.'"`,
        "Signed it and copied it for his knife. I said it plainly in the folio. Honesty first.", { awe: 2, trust: 1, corruption: 1 }, { setFlag: "guwen_life_cosigned" }),
      o("charm", "Refuse. Make her come and ask in person", "Don't sign yet. Make her come and ask you to your face. Without wine.",
        `*He sets the brush down slowly.* "Without wine." *A rare, dry smile.* "She'll hate that." *That evening Shen Lian appears at the clinic door, sober, furious, and saying 'please' for the first time in twenty years. He signs while she watches.* "Hm. Worth it."`,
        "He made her ask. She asked. I have never enjoyed a signature more.", { affection: 3, awe: 1 }, { setFlag: "guwen_life_cosigned" }),
      o("noble", "Don't sign. Your oath stands", "Don't sign. You swore it under oath. Let the formula stand on her name.",
        `*He's still for a long moment, then sets the brush aside.* "My oath stands." *He rolls the scroll and ties it.* "She'll be angry. She'll publish anyway." *Hm.* "And she'll be right that I was too proud to say I was wrong. I'll live with that."`,
        "Kept the old oath. Felt like honesty. Tasted like pride. Noting both.", { trust: 2, awe: 1 }, { setFlag: "guwen_life_refused_sign" })
    )
  ),

  life(
    "guwen_life05",
    "Soul-Rot in the Silk City",
    { afterTalk: "guwen_life04", restHours: 36, minChapter: 8 },
    "After the eclipse coup, the Velvet Abyss had a sickness no one would name. Gu Wen named it, set up a field clinic in a brothel, and made you scrub.",
    S(
      `*The Velvet Abyss, three days after the eclipse coup. In the lower city the silk lanterns are still lit, but the streets are quiet in the wrong way. Gu Wen kneels beside a man in a doorway, two fingers on his throat, and when he looks up his face is grey.* "Soul-rot. Spread by the Cardinal's blood-rites. The rites stopped; the rot didn't." *He stands.* "Three thousand cases, at a guess. The palace physicians have locked themselves in the palace."`,
      o("noble", "Tell him he has the sect's stores. All of them", "You have every pill in Cloudpeak's stores. Name what you need.",
        `"Everything." *Immediate.* "Spirit grass by the cart, clean water, a building with a roof and no court, and forty people who'll do what I say without asking why." *He's already walking.* "Starting with you."`,
        "He gave me the stores before I asked. Then he followed me. Good.", { trust: 3, righteous: 2 }),
      o("villain", "Note a sick city is a grateful city", "A city this sick will kneel to whoever cures it.",
        `*He stops walking.* "Yes." *Flat.* "It will. And you'll be the one it kneels to, because I'll tell them you sent me." *He looks at you hard.* "That's the price, Brother. You get the gratitude. I get the cure done properly. Don't interfere with the second."`,
        "He sees the harvest. I see the patients. He'll get his. I'll get mine first.", { awe: 2, demon: 1 }),
      o("charm", "Ask where in this city has clean sheets", "Where in a city like this does one find clean sheets?",
        `*He points, without hesitation, at the largest building on the street: lacquered, red-lanterned, unmistakable.* "There." *Hm.* "Brothels change their linen more than palaces do. I'll need the madam's cooperation." *Dry:* "You're better at madams than I am."`,
        "He asked the practical question. I answered it. We are now commandeering a brothel.", { affection: 3 })
    ),
    S(
      `*The Pavilion of Nine Silks, now a hospital. The madam—a fox-eyed woman who looks at you as if she's heard about you—has turned out every room and is boiling sheets in the courtyard. Gu Wen has rolled his sleeves to the shoulder.* "Brother. Scrub to the elbow. Hot water, lye, count to two hundred." *He's not joking.* "I don't care whose palace you're dining in next week. You don't touch a soul-rot case with ink on your hands."`,
      o("noble", "Scrub. Count aloud. All two hundred", "Scrub to the elbow and count aloud. All two hundred.",
        `*He listens to you count all two hundred while he triages the hall. At two hundred he hands you a basin and a man who can't stop shaking.* "Hold his hands. Talk to him. Anything." *Hm.* "Sovereigns are good at talking."`,
        "He scrubbed. Counted out loud. Sat with a dying silk-weaver for an hour. My brother.", { trust: 3, affection: 1 }),
      o("charm", "Ask the madam to count for you", "Ask the madam if she'd count for you. She looks like she's good with numbers.",
        `*The madam laughs, low and pleased, and counts to two hundred in a voice that could sell silk to silkworms.* *Gu Wen doesn't look up from his patient.* "Hm. If that's what it takes. Wash the other arm."`,
        "He flirted with the madam while scrubbing. She found us four more nurses. Results are results.", { affection: 2, awe: 1 }),
      o("villain", "Ask him which ones he can't save", "Tell me which ones you can't save. I'll spend the pills where they count.",
        `*He's silent for a breath. Then he points, quickly, to a row near the back.* "Eleven. I can ease them. Not save them." *He looks at you.* "You asked. That's the worst question in medicine and you asked it plainly." *Quieter:* "I hate that I'm grateful."`,
        "He asked the triage question. Nobody else would. I answered. We'll both remember those eleven.", { awe: 2, trust: 2 })
    ),
    S(
      `*Dawn, the fifth day. The rot has broken. Gu Wen sits on the brothel's back steps with a bowl of the madam's congee, too tired to eat it.* "Two thousand eight hundred and six alive." *Hm.* "Ninety-one I couldn't." *He looks at the bowl.* "There was a boy among the volunteers. Carried water five days without sleeping. Demon-blooded. Very polite." *He glances at you.* "I think you know which boy."`,
      o("noble", "Ye Xuan. Free of his destiny. Carrying water", "That's Ye Xuan. His destiny burned out. He chose to carry water.",
        `*Gu Wen nods slowly.* "Chose." *He finally eats a spoonful.* "He asked me how to set a bone. I showed him. He did it right the second time." *Hm.* "A hero who can set bones. That's an improvement on the standard model."`,
        "The boy the Script raised to burn a throne set a bone in a brothel. Good morning.", { trust: 2, affection: 2 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "Ye Xuan. What's left of him, after I drank", "Ye Xuan. What's left of him after I drank his bloodline.",
        `*Gu Wen is quiet.* "Then what's left is a boy who carries water." *He looks at you without accusation, only precision.* "Hm. You take the destiny. The person stays. I'm keeping a list of what stays, Brother. It's longer than you'd think."`,
        "He drank the boy's fortune. The boy still carried water. I'm writing down what remains of people. It's my job.", { awe: 2, trust: 1 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "A prince, now. Carrying water for his city", "He wears a crown he owes me for. Carrying water. Good look for a prince.",
        `*A faint huff.* "Better than a sword." *Gu Wen sets the bowl down.* "Tell your prince the lower city needs a well dug, not a statue." *Hm.* "He'll listen to you. He listens to everyone, poor boy."`,
        "His prince carries water. My brother uses everyone. Sometimes the use is a well.", { affection: 2, awe: 1 }, { req: { flag: "ye_xuan_exploited" } }),
      o("intimate", "Sit beside him and eat from his bowl", "Sit beside him on the step and steal a spoonful of his congee.",
        `*He lets you.* *After a while he leans his shoulder against yours, the way exhausted soldiers do on a wall.* "Ninety-one." *Hm.* "I'll write each name. Not tonight." *He closes his eyes.* "Wake me if anyone's dying."`,
        "Fell asleep on a brothel step on my brother's shoulder. Undignified. Necessary.", { affection: 3, trust: 1 }),
      o("noble", "Tell him the ninety-one weren't his failure", "The ninety-one were the Cardinal's work. The two thousand eight hundred were yours.",
        `*He doesn't answer for a long time.* "I know that." *A breath.* "My head knows it. My hands will need a week." *He picks up the bowl again.* "Thank you for saying it anyway."`,
        "He divided the dead from the living for me. I couldn't, this morning.", { trust: 3 })
    )
  ),

  life(
    "guwen_life06",
    "Not Cleared",
    { afterTalk: "guwen_life05", restHours: 30 },
    "Gu Wen refused to clear you for a breakthrough, and you went anyway. Then he came to your seclusion chamber to have it out, as brothers do.",
    S(
      `*Outside your Closed-door Seclusion chamber, a notice in Gu Wen's precise hand has been nailed to the door: 'NOT CLEARED. Meridian stress, third grade. Patient will rest nine days. — Physician of the Sworn Hall.' Somebody has scratched through it with a sword-tip. That somebody was you.* *Gu Wen stands in the corridor with his folio closed, which is how you know he's angry.* "Hm. You went in."`,
      o("villain", "I outrank my physician. That's the order", "I went in. I outrank my physician. That's the order of things.",
        `*He nods slowly.* "You do." *He opens the folio, writes one line, closes it again.* "Entry forty-six: 'Pulled rank.'" *He looks at you.* "First entry I've ever written that doesn't belong in a brother's list. I wrote it there anyway. You'll want to know what it costs."`,
        "He pulled rank. On my notice. On his own meridians. I've had emperors do it. It's worse from him.", { awe: 2, affection: -1 }),
      o("noble", "Admit it. Explain why it couldn't wait", "Admit it, and tell him why: the Script was moving, and I couldn't wait nine days.",
        `*He listens without moving.* "Couldn't wait." *Hm.* "Every patient I've ever buried said that. 'Couldn't wait. Had to finish the harvest. Had to march.'" *He meets your eyes.* "You're not every patient. That's why it frightened me more."`,
        "He explained. He didn't apologise. Reasons first, apology later. That's honest, at least.", { trust: 2 }),
      o("charm", "Point out the breakthrough worked", "In my defence, Brother: it worked.",
        `"It worked." *Very flat.* "Your third meridian is a scorched riverbed and your left hand's been shaking since you came out, but it worked." *He reaches for your wrist; you let him.* "Hm. Don't make jokes at me with a pulse like this."`,
        "He joked. His pulse was a mess. I'm not laughing. I'm going to, later. Not today.", { affection: 1, awe: 1 })
    ),
    S(
      `*He sits on the bench outside the chamber, the folio on his knees, and for a while he doesn't say anything at all. Then:* "I swore my hands for the patient I choose. I chose you." *He looks at his hands.* "And you made them useless. You walked past my notice like it was a beggar's sign." *Quietly:* "Is that what I am in this sect? A man who writes notices the Sovereign scratches out?"`,
      o("intimate", "No. You're the one I'd let stop me", "No. You're the only one in this sect I'd ever let stop me. That's why I didn't ask.",
        `*He goes still.* "You didn't ask because I'd have said no and you'd have listened." *Hm.* "That's—" *He stops. Starts again.* "That's the most backhanded compliment I've ever received. And the most honest thing you've said to me in a month."`,
        "He didn't ask because he'd have obeyed me. I don't know whether to be furious or flattered. Both. Writing both.", { affection: 3, trust: 2 }),
      o("noble", "Apologise. Plainly", "I'm sorry, Brother. I was wrong to scratch it out. I should have argued with you, not the door.",
        `*He blinks, as though he expected anything but that.* "Plainly." *Hm.* "You apologise like a man reading a diagnosis." *He nods slowly.* "Accepted. The notice stays. I'm reissuing it: nine days, starting now." *Pause.* "Argue with me tomorrow."`,
        "He said sorry, plain, no ornament. My kind of apology. The nine days restart.", { trust: 3, affection: 1 }),
      o("villain", "Tell him a Sovereign can't be ruled by notices", "A Sovereign can't be ruled by notices, Brother. Not even yours.",
        `*He stands up.* "Then I'll stop writing them." *He tucks the folio under his arm.* "And when you burn your meridians to ash in some Correction because nobody stopped you, I'll set them. Silently." *He walks three steps, stops, doesn't turn.* "That's what you want? A quiet physician?"`,
        "He wants a physician who doesn't speak. He hired me to speak. One of us has forgotten that.", { awe: 1, affection: -1, trust: -1 })
    ),
    S(
      `*Evening. You find him in the clinic, alone, mixing a salve for scorched meridians that he clearly started hours ago, before the argument. Your name is on the jar.* *He doesn't look up.* "Hm. Rub it in at the third, sixth and ninth points. Twice a day." *A pause.* "I'm still angry. I'll be angry until the ninth day. Then I'll be done."`,
      o("noble", "Ask him to rub it in himself. Nine days", "Then do the third, sixth and ninth points yourself. Twice a day, for nine days.",
        `*He looks up at last.* "Nine days of rounds." *Hm.* "You're putting yourself on my notice." *A long breath out, and something in his shoulders lets go.* "Sit down, Brother. Shirt off. Third point first. It'll sting." *It does.*`,
        "He put himself back under my hands. Nine days. I'll be done being angry on day four. Don't tell him.", { trust: 3, affection: 3 }),
      o("charm", "Offer him a new rule: one veto a year", "New rule. Once a year, you get a veto. Even over me. Use it wisely.",
        `*He considers it like a dosage.* "One a year." *Hm.* "Not enough." *He writes 'Two vetoes per annum' on the jar lid and holds it out.* "Sign. Then rub the salve."`,
        "Two vetoes. Signed on a salve jar. Most binding document in Cloudpeak.", { affection: 3, trust: 1 }),
      o("villain", "Take the jar and leave without a word", "Take the jar, nod once, and leave without a word.",
        `*He watches you go and doesn't call after you.* *The next morning at the fourth bell, your door opens without a knock.* "Hm. Rounds." *He takes your wrist as though nothing happened.* "Third point's healing. You used it. Good." *That's the end of it.*`,
        "He took the salve and said nothing. Then he used it twice a day. Brothers don't always need the words.", { awe: 1, trust: 2 })
    )
  ),

  life(
    "guwen_life07",
    "The Emperor's Prescription, Again",
    { afterTalk: "guwen_life06", restHours: 40, minChapter: 9 },
    "In the Upper Citadel's archives, Gu Wen found the recipe he refused twenty years ago. It had been written above the clouds.",
    S(
      `*The Upper Citadel, the Tribunal's alchemical archive: a white jade hall of ten thousand drawers, each labelled in gold. Gu Wen has been here since dawn. You find him standing very still in front of one drawer, a scroll open in his hands.* "Brother. Come here. Read this." *His voice is too level.* "Longevity Elixir, Imperial Grade. Prescribed to the throne of the lower provinces. Principal reagent: the blood of children under nine." *He turns the scroll. The Tribunal's seal.* "This is the recipe the Emperor handed me."`,
      o("noble", "Take the scroll from his hands", "Take the scroll gently out of his hands.",
        `*He lets you. His fingers are cold.* "The Emperor didn't invent it." *Hm.* "I spent twenty years thinking one man was a monster. It was a subscription." *He breathes.* "They sent it down like a seasonal tonic."`,
        "He took it out of my hands before I could tear it. Good. I wanted to tear it.", { trust: 3, affection: 1 }),
      o("villain", "Note Cang's longevity came from somewhere", "Patriarch Cang has lived ten thousand years. Now we know some of what he drank.",
        `*Gu Wen's jaw tightens.* "Script-paid years, you said. The Script pays, and somebody downstairs bleeds." *He looks at the drawers, all ten thousand of them.* "How many of these are recipes, Brother? And how many are invoices?"`,
        "He found the chain before I did. The Patriarch, the Emperor, the children. Gold labels.", { awe: 2, trust: 1 }),
      o("charm", "Say his refusal is in here too, somewhere", "Somewhere in these drawers is a note that says 'Physician Gu refused'.",
        `*He almost laughs.* "Hm. Filed under 'irritations'." *He checks the next drawer, then the one after.* *He finds it: a slip in a clerk's hand. 'Court physician Gu refused. Replaced. No further action.'* *He reads it twice.* "'No further action.' I was a line. I thought I was a stand."`,
        "Found my own refusal in their filing. One line. He made me look. I'm glad. I think.", { affection: 2, awe: 1 })
    ),
    S(
      `*He walks the rows with the slip in his hand.* "'Replaced.' Somebody brewed it after I left. Somebody else held the children." *He stops.* "I walked out of the court and taught orphans to grind herbs and called it clean hands." *Hm.* "The Emperor's new physician had clean hands too. He used gloves."`,
      o("noble", "You saved the ones you could reach", "You walked out and saved every child you could reach. That's not a line. That's a life.",
        `*He doesn't answer for a while.* "The ones I could reach." *He nods slowly.* "Mu Qingyang. My apprentice, now. The free clinic." *He folds the slip.* "And everyone I couldn't reach is in these drawers." *He looks up.* "So now I can reach them."`,
        "He counted the ones I saved. I needed somebody else to count. Thank you, Brother.", { trust: 3, affection: 2 }),
      o("villain", "Then we find the physician who replaced you", "Then we find the man who brewed it after you left. He's somewhere in this Citadel.",
        `*His eyes go hard, which they almost never do.* "Find him." *Hm.* "Not to kill him. I'm a physician." *He tucks the slip into his folio.* "To examine him. Ask him what it felt like. Write it down. Then let the courts above the clouds read it."`,
        "He wants the man. I want the man. Different reasons. Same name at the end.", { awe: 2, demon: 1 }),
      o("intimate", "Ask if he needs to sit down", "Brother. Do you need to sit down?",
        `*He looks at you as if you've asked a stupid question. Then his knees decide for him, and he sits on the white jade floor among the drawers.* "Hm. Yes." *You sit beside him.* *After a while he says,* "I told you I don't scare. That was true. This isn't fear." *He doesn't say what it is.*`,
        "Sat on the floor of Heaven's pharmacy. He sat with me. Nobody saw. Good.", { affection: 3, trust: 1 })
    ),
    S(
      `*He stands, dusts off his field coat, and looks down the hall: ten thousand drawers of the Tribunal's medicine, some of it priceless, some of it monstrous, most of it both.* "Here's the ruling I need, Brother." *Hm.* "There are cures in these drawers no physician below the clouds has ever seen. And there's this." *He holds up the scroll.* "We burn the monstrous ones and copy the rest. Or we keep all of it. Knowledge is knowledge, and you're a man who keeps knives."`,
      o("noble", "Burn the blood recipes. Copy every cure", "Burn every recipe that bleeds someone. Copy every cure for the Scripture Tower.",
        `*It takes him four days. On the fourth, in the Citadel's courtyard, he burns three hundred and twelve scrolls in a bronze brazier and reads out each title before it goes in.* *The last is the Emperor's prescription.* "Hm. Refused." *He drops it in.* "Twice."`,
        "Three hundred and twelve. I read every name aloud. Refused, twice. That's the entry.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "guwen_life_recipe_burned" }),
      o("villain", "Keep everything. Locked. In your hands only", "Keep all of it, locked, and the only key in your hands. Knowing how monsters brew is how we stop them.",
        `*He looks at you for a long moment.* "In my hands only." *Hm.* "You trust me with a pharmacy of horrors." *He turns the key over.* "That's either the highest compliment you've ever paid me or the cruellest." *He pockets it.* "I'll keep it. I'll hate it. That's probably the right way to keep it."`,
        "He gave the key to the one man who'd never use it. That's how he keeps knives. I see it now.", { awe: 3, trust: 1 }, { setFlag: "guwen_life_recipe_kept" }),
      o("charm", "Burn them where Cang can watch", "Burn them in the Patriarch's courtyard. Let him watch his years go up in smoke.",
        `*Gu Wen considers it with a physician's coldness.* "Diagnostic burning." *Hm.* "I'll watch his pulse while I do it." *He does. Afterwards he only says,* "It rose at the ninety-first scroll. That's when he remembered which one was his."`,
        "Burned them in front of the man they fed. Watched his pulse. Medicine is cruel when it's honest.", { awe: 2, affection: 1 }, { setFlag: "guwen_life_recipe_burned" })
    )
  ),

  life(
    "guwen_life08",
    "A Written Pulse",
    { afterTalk: "guwen_life07", restHours: 36, minChapter: 10 },
    "After Starfall told you your rebirth was written, Gu Wen re-examined the strangest pulse he has ever taken and gave you his diagnosis.",
    S(
      `*Night, after the Starfall Court. Gu Wen has been waiting in your chambers with a lamp, the folio, and the expression he wears when a case has been bothering him for a year.* "Hm. Sit, Brother. I heard what the Saintess told you. That your rebirth was written. That your starved body, your burned sect, the heroes walking up your stair—all of it was a prescription by somebody else." *He holds out his hand for your wrist.* "I'd like to examine the patient again. With that history."`,
      o("noble", "Give him your wrist. Ask what he finds", "Give him your wrist and ask what he finds now.",
        `*He takes it, closes his eyes, and stays like that so long the lamp gutters.* "I always said your core was regrowing like a bone set wrong." *Hm.* "I was wrong about one thing. It wasn't set wrong by accident. It was set wrong on purpose. By a careful hand." *He opens his eyes.* "And you've been resetting it yourself. Every realm. Breaking it again."`,
        "He's been rebreaking a bone Heaven set crooked. Every breakthrough. No wonder he never sleeps.", { trust: 3, awe: 1 }),
      o("villain", "Ask whether the Scribe left a weakness", "If the Scribe wrote my body, it left fingerprints. Tell me where.",
        `*His eyes open sharply.* "Fingerprints." *He moves his fingers along your wrist, up the arm, to the elbow.* "Here. The Lung meridian. It's too perfect. Every other line in you is scarred. This one's clean, like a road built for one cart." *Hm.* "That's where it planned to bring you down. Don't let anything heavenly touch it."`,
        "He wanted the weak point. Found it. I'd rather have found it for a patient who wanted to heal.", { awe: 3, trust: 1 }),
      o("charm", "Ask if he's going to charge for the second opinion", "Second opinions cost extra, I assume.",
        `"For you, a compliment." *Without opening his eyes.* "Your handwriting's still legible." *Hm.* "Your pulse also." *He opens one eye.* "That's two this month. Don't get used to it."`,
        "He joked because he's frightened. I joked back. We're both frightened. Pulses don't lie.", { affection: 3 })
    ),
    S(
      `*He lets go and opens the folio to a page that's blank except for a date. Your chart.* *If he burned it, the page is fresh, written from memory; if he kept it, the old entries are pinned beneath.* "Hm. I've been doing the honest thing, Brother. Writing down what I don't know." *He taps the blank space.* "And what I don't know is this: if somebody wrote your body, did they write you? The part that chooses?"`,
      o("noble", "My memory's safe in yours. Write what you know", "You burned the chart and kept me in your memory. Write what you know there.",
        `*He nods slowly, and writes, from memory, line after line: every pulse since the intake examination, every scar, every bad night.* *At the bottom he writes:* 'Choices observed: not in any script. Patient argued with his physician. Patient apologised. Scribes don't write apologies.' *He looks up.* "Hm. Evidence."`,
        "From memory. A year of pulses. And the conclusion was the apology. Of course it was.", { trust: 3, affection: 2 }, { req: { flag: "guwen_pulse_unrecorded" } }),
      o("villain", "Read the old chart. See if it ever lied", "You kept the chart. Read it. See whether my pulse ever followed the Script.",
        `*He unlocks it and turns the pages, a year of entries.* "Pulse rose when you lied to Heaven. Fell when you were kind to the Healer. Didn't move at all when you harvested a hero." *He closes it.* "Hm. A written man's pulse would match his lines. Yours argues with them." *He locks it again.* "Glad I kept it. I'll hate admitting that too."`,
        "Kept the chart. Read the year back. His pulse disagrees with Heaven. Useful thing to have in writing.", { awe: 2, trust: 2 }, { req: { flag: "guwen_pulse_recorded" } }),
      o("intimate", "Ask what he'd do if the answer were yes", "And if the answer is yes? If someone wrote the part that chooses too?",
        `*He sets the brush down.* "Then I'd treat you anyway." *Simply.* "I've treated men who were made by their fathers, their emperors, their wars. Every one of them was written by somebody." *Hm.* "You're the first one whose author I'd like to punch."`,
        "Gu Wen, wanting to punch something. Twice in a lifetime. Both times for him.", { affection: 3, trust: 2 }),
      o("charm", "Ask if he can prescribe something for destiny", "Is there anything in your folio for an overwritten destiny?",
        `"Hm. Page nine hundred." *He turns to it.* "'Sleep. Fluids. Stop reading the Script at the second bell.'" *He looks up.* "It's the same prescription I give everyone. You're the only one who's ever needed it this literally."`,
        "Same prescription as always. He laughed. Then he slept. First full night in a week.", { affection: 2, trust: 1 })
    ),
    S(
      `*He closes the folio.* "My diagnosis, Brother, for what it's worth." *Hm.* "Somebody wrote you a body made to fail at the end. You've been rebuilding it out of spite for every realm since the ruins." *He stands.* "I'd like to be there when you reach the last one. With my needles. In case the author tries one more stitch."`,
      o("noble", "You'll be there. At my side, needles ready", "You'll be there. Beside me, needles ready, when we reach the library beyond the sky.",
        `*He nods once, the way he does over a dosage he's certain of.* "Field kit packed." *Hm.* "Entry forty-nine: 'Invited me to the end of the world.'" *He pauses at the door.* "Forty-eight was the apology. I skipped writing it. Writing it now."`,
        "He wants me at the end of everything. Packing a field kit for Heaven. My father was a farmer.", { trust: 3, affection: 2 }),
      o("villain", "Bring needles for the Scribe, too", "Bring extra needles. If the author has a pulse, I'd like you to find it.",
        `*A slow, very dry smile.* "Hm. The first patient I'd ever examine with intent." *He packs a second roll of silver needles into his coat.* "I've never hurt anyone with these on purpose." *He pats the pocket.* "I'll make an exception."`,
        "Needles for Heaven. I'll go to the end of the sky with this man. That's the honest thing.", { awe: 3, trust: 1 }),
      o("intimate", "Take his wrist this time. Check his pulse", "Take his wrist, for once, and check his pulse.",
        `*He freezes, utterly thrown.* "That's—" *He lets you.* *His pulse is fast and uneven.* "Hm. Elevated." *He looks away.* "Nobody's ever taken mine back." *He doesn't pull his hand free for a while.*`,
        "He took my pulse. It was terrible. He didn't say so. Brother.", { affection: 4 })
    )
  ),

  life(
    "guwen_life09",
    "Field Hospital at the Wound",
    { afterTalk: "guwen_life08", restHours: 40, minChapter: 11 },
    "During the Echo War, Gu Wen ran the field hospital at the mouth of the wound in the sky. Somebody perfect came to his tent.",
    S(
      `*The mouth of the Crimson Eclipse, the second night of the Echo War. Gu Wen's field hospital is a long line of tents under a sky that bleeds red light, and every bed is full. He looks up as you come in, blood to the elbows.* "Brother. Don't stand there being Sovereign." *He doesn't stop working.* "Hold this. And talk. They heal better when the Sovereign talks."`,
      o("noble", "Hold, and talk to the wounded", "Hold the bandage and talk to the wounded, one by one, by name.",
        `*You know most of their names. Gu Wen notices.* *Later he says, without looking up from a stitch,* "Seventeen names. You knew seventeen." *Hm.* "Pulses steadied, every one. I'm writing that down as a medicine."`,
        "Seventeen names. He knew seventeen. That's a medicine I can't brew.", { trust: 3, affection: 1 }),
      o("charm", "Tell the worst-wounded a terrible joke", "Tell the worst-wounded man in the tent the worst joke you know.",
        `*It's terrible. The soldier laughs so hard he forgets his leg is being stitched.* *Gu Wen, very dry:* "Anaesthetic. Effective, unlicensed." *Hm.* "Tell another one. Somebody write it down."`,
        "Joke as anaesthetic. I'm noting it. I'll deny it at the Valley.", { affection: 3 }),
      o("villain", "Ask how many can return to the line", "How many can I send back to the line by dawn?",
        `*He keeps stitching.* "Forty, if I lie to them about how bad it is." *Hm.* "Sixty, if you ask them yourself." *He ties off.* "I won't lie to them. You can ask. They'll say yes. That's the problem with you."`,
        "He asked for numbers. I gave him numbers and the cost. He'll pay the cost to their faces. Good.", { awe: 2, trust: 1 })
    ),
    S(
      `*Past midnight. The tent flap opens and someone walks in who should not exist: Mu Qingyang, but perfect—no scar on his palm, no tiredness under his eyes, cauldron humming at his hip like a hymn. The Echo. It looks at Gu Wen with exactly the expression the Script wrote for this scene.* *"Old master,"* it says. *"You stole from me. I've come to see you die as written."* *Gu Wen doesn't drop his needle.* "Hm. Wrong patient."`,
      o("noble", "Stand between them. Let Gu Wen speak", "Step between them, and let Gu Wen speak.",
        `*Gu Wen stands up behind you.* "You're not him," *he says to the Echo, very calmly.* "He has a scar on his left palm. He holds his breath before he asks me something hard. He knows the truth about the ledger." *Hm.* "You're a chart without a patient." *The Echo's perfect face flickers—and it hesitates, for the first time in its written life.*`,
        "Told a copy of my son what it lacked. It flinched. Heaven's heroes don't flinch.", { trust: 3, affection: 2 }, { req: { flag: "guwen_life_ledger_told" } }),
      o("villain", "Kill it before it finishes its line", "Don't let it finish the speech. End it.",
        `*Your strike takes it mid-sentence. The Echo comes apart like wet ink.* *Gu Wen looks at the place it stood for a long moment.* "Hm. It had his face." *He sits down and goes back to his stitch, and his hands are steady.* "Good. It didn't have his pulse."`,
        "He killed it before it could say the line about the cauldron. I'm grateful. I'll be sick later.", { awe: 3, demon: 1 }),
      o("charm", "Tell it the real one's on night shift", "Tell it the real Mu Qingyang is on night shift two tents down.",
        `*The Echo's face does something the Script never wrote: confusion.* *From two tents down, a voice calls,* "Teacher? Do you need more spirit grass?" *Gu Wen:* "Hm. Yes. And bring a sword."`,
        "The real one was two tents down, brewing for the wounded. The copy looked lost. Heaven has no answer for that.", { affection: 3, awe: 1 }),
      o("intimate", "Ask Gu Wen if he wants to do it himself", "Brother. Do you want to be the one?",
        `*He sets down the needle and picks up a silver one from the roll you told him to bring.* "Yes." *Hm.* *He walks up to the Echo, which is still speaking its line, and places the needle precisely at the base of its skull.* *It stops.* *He looks at what's left.* "No pulse." *He goes back to his patient.*`,
        "First needle I ever used to hurt. On a copy of the boy. I asked for it. He let me. Writing both.", { affection: 2, trust: 2, awe: 1 })
    ),
    S(
      `*Dawn over the wound. The Echo War is turning. Gu Wen sits on a supply crate outside his tent, too tired to stand, the folio open on his knee to the brothers' list.* "Hm. Fifty-three entries." *He looks at you.* "I wrote the Script's version of me down once. 'The jealous old master. Dies in front of his student.'" *He taps the page.* "I'm not jealous. I'm alive. My student is two tents down. The Script got everything wrong about me." *Quiet:* "Because you did."`,
      o("noble", "Because you did, Brother. You chose", "Not because of me. Because you chose. You walked out of a court and chose.",
        `*He's quiet a long time.* "Chose." *He closes the folio.* "I'll accept half of that." *Hm.* "The other half's yours. Don't argue. I'm the physician."`,
        "Half mine. Half his. That's a fair dosage.", { trust: 3, affection: 2 }),
      o("charm", "Correct him: you're a little jealous of Shen Lian's liver", "You're a little jealous of Shen Lian's liver. You told me so.",
        `*He actually laughs, cracked and exhausted.* "Her liver is a marvel." *Hm.* "Fine. One jealousy. Medical." *He wipes his eyes.* "Don't tell her."`,
        "Laughed at the end of the world over a liver. My brother makes Heaven bearable.", { affection: 3 }),
      o("intimate", "Sit on the crate beside him until he sleeps", "Sit on the crate beside him and say nothing until he sleeps.",
        `*He lasts three breaths. Then his head drops to your shoulder and he's asleep, folio open, brush still in his hand.* *His apprentice comes out of the tent, sees, and quietly takes the brush away.* *Somebody puts a blanket over you both.*`,
        "Slept at the edge of the sky. On my brother. Again. That's becoming a habit. Prescribing it.", { affection: 3, trust: 2 })
    )
  ),

  life(
    "guwen_life10",
    "The Folio's Last Page",
    { afterTalk: "guwen_life09", restHours: 48, minChapter: 12 },
    "With the pen of Heaven settled, Gu Wen came to the last blank page of his folio and asked you to help him decide what goes on it.",
    S(
      `*The clinic at Cloudpeak, spring. The free clinic line or the war clinic's drills—whichever you chose—have become as ordinary as weather. Gu Wen sits at his desk with the forty-year folio open to its very last page.* "Hm. Out of pages, Brother." *He turns it toward you: a blank leaf, and the two dried drops of blood from the oath above it.* "I've written cures in this book since I was nineteen. I'd like the last page to be something other than a cure." *He looks at you.* "I don't know what."`,
      o("noble", "Ask what he's proudest of", "What are you proudest of, in all the pages before this one?",
        `*He doesn't need to think.* "Page three hundred and eleven. A village with no physician. Twelve children with summer fever. All twelve lived." *Hm.* "I've never told anyone. It's not interesting. Nobody died."`,
        "Twelve children who didn't die. Not interesting to anyone. He asked anyway.", { trust: 3, affection: 1 }),
      o("charm", "Suggest a recipe for decent tea, at last", "Write a recipe for drinkable tea. The sect has suffered long enough.",
        `"Hm." *He picks up his brush, writes 'Tea,' and stops.* "I don't know one." *He looks at you, faintly horrified.* "Forty years. I don't know one recipe for decent tea." *He crosses it out.* "Lin Yue's. I'll ask her. Later."`,
        "Forty years and no tea recipe. My brother found the gap in my folio in one sentence.", { affection: 3 }),
      o("villain", "Write the pharmacy of horrors' last secret", "Write down the one Tribunal secret you never told me. The last page should cost something.",
        `*He looks at you a long time.* "Hm. There's one." *He writes a single line, then folds the page over so you can't see it.* "It's an antidote. For something they made for you. In case I'm not there." *He seals the fold with wax.* "Don't open it unless you need it."`,
        "He wanted the costly page. I gave him the one I hoped never to write.", { awe: 2, trust: 2 }, { req: { flag: "guwen_life_recipe_kept" } })
    ),
    S(
      `*Outside, the clinic yard is busy: his apprentices are lecturing a line of outer disciples on wound-packing, and somebody is complaining about the noon nap rule, which has survived three wars.* *Gu Wen watches them through the window.* "When I'm gone—" *He raises a hand.* "I'm forty-one, Brother, and a mortal-born physician in a world of immortals. Let me finish a sentence." *Hm.* "When I'm gone, I'd like the folio to be the sect's. I'd like the clinic to keep being whatever it's become."`,
      o("noble", "The Gu Wen Clinic. Free, forever", "The Gu Wen Clinic of Cloudpeak. Open to every line at the Gate, forever.",
        `*He winces.* "My name over a door. Terrible." *Hm.* "…First and fifteenth of every month, forever." *He looks at the window.* "Fine. But spell it plainly. No gold. Gold flakes into wounds."`,
        "My name over a free door. Forever. Plain letters. My mother walked three days for less.", { trust: 3, affection: 2, righteous: 1 }, { req: { flag: "guwen_life_free_clinic" } }),
      o("villain", "The Sworn Hall's surgeons will carry your name", "Every surgeon who marches with Cloudpeak's banners will be trained on your folio.",
        `*He nods slowly.* "Field medics." *Hm.* "In a thousand years, someone will pack a wound the way I taught my apprentices. They won't know my name." *He seems pleased by that.* "Good. Names are vanity. Packing is medicine."`,
        "The war clinic will outlive me. In every army. Under a banner I didn't choose and will die for.", { awe: 2, trust: 2 }, { req: { flag: "guwen_life_war_clinic" } }),
      o("intimate", "Tell him you'll outlive him and hate it", "I'm going to outlive you, Brother. I'll hate every day of it.",
        `*He's quiet.* "I know." *Hm.* "I've known since the intake examination. Three thousand by spine." *He takes your wrist, and for once he's not reading anything.* "Then I'll leave you a prescription. One page. For the days you hate."`,
        "He said it. I already knew. Somebody had to say it. He always does.", { affection: 4, trust: 1 }),
      o("charm", "Insist the noon nap rule be in the founding charter", "Only if the noon nap rule goes in the founding charter.",
        `*He considers it with grave seriousness.* "Article one." *Hm.* "Violators will be diagnosed." *He writes it down.* "Thank you, Brother. That's the most important law in the Nine Provinces."`,
        "Article one: naps. My legacy. I've never been prouder of a joke that isn't one.", { affection: 3 })
    ),
    S(
      `*He dips his brush and holds it over the last page.* "One page, Brother. I'm thorough. I'd like to be brief, for once." *He looks at you.* "You write the first line. I'll write the rest."`,
      o("noble", "Write: 'Honesty, then stay.'", "Write: 'Honesty first. Then kindness. Then stay.'",
        `*He reads it three times.* *Then he writes beneath it, cramped and neat:* 'Learned late. From a sanctimonious woman, a boy with clever hands, and a patient who lied about his age. — Gu Wen, Physician of the Sworn Hall.' *He blows on the ink.* "Hm. Done."`,
        "Last page. Three lines. Forty years. He found the medicine I'd been brewing all along.", { trust: 3, affection: 3 }),
      o("intimate", "Write: 'Fifty-three entries. And counting.'", "Write: 'The brothers' list continues in the next folio.'",
        `*He looks at the line a long time.* "Next folio." *Hm.* *He opens the drawer and takes out a new book, blank, bound in green with gold—like the robes he refused.* "Bought it last month. Didn't know why." *He writes on its first page:* 'Entry one.' *He looks at you.* "Well? Do something brotherly."`,
        "A new folio. He knew I'd bought it. Of course he knew. Entry one.", { affection: 4, trust: 1 }),
      o("charm", "Write: 'Patient survived. Irritatingly long.'", "Write: 'Diagnosis confirmed. Patient survived. Irritatingly long.'",
        `*He laughs, helplessly, the laugh from the ceremony.* "Hm. My own words." *He writes beneath:* 'Physician also. Surprisingly.' *He closes the folio, and for the first time in forty years, leaves the ink to dry on its own.*`,
        "He quoted my first diagnosis. I'll be laughing about it on my deathbed. Probably with him there.", { affection: 3, trust: 2 })
    )
  ),
];

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  guwen,
  // @@MORE@@
};
