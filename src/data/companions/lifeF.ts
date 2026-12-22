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
      options: s.options.map((op, oi) => ({ id: `${id}_s${si + 1}${"abcdefgh"[oi]}`, ...op })),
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
      `*The fourth bell. Your door opens without a knock. Gu Wen stands there in his field coat, the new Sworn Brother's sash folded into one of its pockets like a bandage.* “Hm. Morning rounds, Brother.” *He sits on the edge of your bed and takes your wrist before you're properly awake.* “Physician of the Sworn Hall. I looked it up. The title comes with no duties at all.” *He frowns at your pulse.* “So I've invented some.”`,
      o("charm", "Pretend to still be asleep", "Keep your eyes shut and snore, very convincingly.",
        `“Your pulse just rose by nine beats, Brother. Sleeping men don't laugh at their physicians.” *He writes something in the folio without letting go of your wrist.* “Entry forty-two: ‘Pretended to be asleep. Badly.’ I'm counting it as a brotherly act. Brothers waste each other's time.”`,
        "He pretended to sleep. Sovereign of Cloudpeak. I've treated children with better technique. I'm unreasonably pleased.", { affection: 3 }),
      o("noble", "Sit up and give him the other wrist", "Sit up and hold out the other wrist as well.",
        `*He takes both, one in each hand, eyes half-closed.* “Left: a scar older than you look. Right: last night's wine.” *He opens his eyes.* “You didn't sleep. You read the Script until the second bell. Your pulse is ink-stained.” *He lets go.* “Duty one: I tell you that every morning until you stop.”`,
        "He gave me both wrists before he was awake. Trust, measured at the radial artery.", { trust: 3, affection: 1 }),
      o("villain", "Ask what he'll do if you refuse rounds", "And if the Sovereign refuses his rounds?",
        `*He considers the question with the seriousness of a man reviewing a dosage.* “I'll come back at the third bell instead.” *Pause.* “Then the second.” *He folds his hands.* “I once outlasted an emperor, Brother. I can outlast your sleep.”`,
        "He tested the edge of the job. Good. A physician should be tested. I found the edge. It's mine.", { awe: 2, trust: 1 })
    ),
    S(
      `*He walks you down through the sect while the mist still sits on the terraces, stopping for every pulse along the way: a gatekeeper, two kitchen girls, Yao Ling barefoot in the herb beds (‘Shoes.’ ‘No.’ ‘Hm.’). At the Grand Mountain Gate a line of villagers is already waiting, sixty or seventy of them, with goitres and coughs and a child with a badly set arm.* “They heard the sect has a physician now.” *He looks at the line, then at you.* “The clinic was built for disciples. I'd like to know what you think it's for.”`,
      o("noble", "For whoever is in the line", "It's for whoever is standing in that line. Disciples or not.",
        `*He nods slowly.* “Whoever's in the line.” *He's already rolling up his sleeves.* “Then I'll need four more beds, a second stove, and someone to tell the elders that their tea will be late.” *He looks at you.* “That's you. You're the someone.”`,
        "Whoever's in the line. He said it without counting the cost. I'll count it for him. That's my job too.", { trust: 3, righteous: 1 }),
      o("villain", "For the sect. Villagers can pay in loyalty", "For the sect first. The villages can have what's left, and remember who gave it.",
        `*He's quiet a moment.* “Remember who gave it.” *He looks at the child with the bad arm.* “They will. I'll make sure it's the right man they remember.” *Dry:* “A physician is the best spy a lord can have, Brother. Everyone tells us where it hurts.”`,
        "He wants gratitude as a harvest. I can live with that, so long as the child's arm gets set first.", { awe: 2, trust: 1 }),
      o("charm", "Ask which of them he's already diagnosed", "Which of them have you diagnosed from here?",
        `“All of them.” *Without looking.* “Goitre, goitre, wet lung, a liar (he wants a pill for his wife's temper), broken arm, pregnant and doesn't know, goitre.” *He sighs.* “Iodine. The well below the ridge. I'll need kelp from the coast. And a word with that liar.”`,
        "He asked how much I see. He likes watching me work. Most lords like watching me bow.", { affection: 2, awe: 1 })
    ),
    S(
      `*Noon. The child's arm is reset and splinted; the child is eating a sweet bun and glaring at Gu Wen with deep betrayal. He washes his hands in a basin and studies the queue that hasn't shortened.* “I need a ruling, Brother. Not a feeling. The stores won't stretch to both. A free clinic at the Gate for the villages, or a war clinic for the sect: surgeons, field kits, triage drills for the battles you keep walking into.” *He dries his hands.* “Choose. I'll make whichever one excellent.”`,
      o("noble", "The free clinic. Every first and fifteenth", "The free clinic. Open the Gate every first and fifteenth of the month.",
        `*He writes it on a board in large characters and hangs it on the Gate himself: ‘Clinic. First and fifteenth. Free. Bring your own liar.’* *He steps back.* “Hm. The last part's a joke.” *Pause.* “Mostly.”`,
        "A free clinic with a sect's name over it. My mother would have walked three days for one.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "guwen_life_free_clinic" }),
      o("villain", "The war clinic. The Script won't wait", "The war clinic. The Script is going to send armies. I want my people stitched and standing.",
        `*He nods once, unsentimental.* “Field kits. Triage drills. Every disciple taught to pack a wound before they're taught to wave a sword.” *He looks at the villagers.* “I'll see these today anyway. Off the books.” *He sets the brush down.* “Don't argue. You'll lose.”`,
        "He chose armies. He's right about the armies. I'll treat the villages at night and he'll pretend not to know.", { awe: 2, trust: 2 }, { setFlag: "guwen_life_war_clinic" }),
      o("intimate", "Both. I'll find the stores myself", "Both. I'll find the stores. You've carried enough rulings alone.",
        `*He takes your measure as he takes a pulse: unhurried, without asking.* “Both.” *He takes your wrist, out of habit, and doesn't check anything.* “Hm. You'd rob the Spirit Vein for my kelp.” *He lets go.* “Free clinic first. War clinic when you've robbed it. Entry forty-three.”`,
        "He'd steal for my clinic. Forty-three entries. I'll need a second folio for him by spring.", { affection: 3, trust: 2 }, { req: { affection: 85 }, setFlag: "guwen_life_free_clinic" })
    )
  ),

  life(
    "guwen_life02",
    "Hands for the Clinic",
    { afterTalk: "guwen_life01", restHours: 30 },
    "Gu Wen needed a second pair of hands and asked you to help him choose them. The choice said as much about him as about the apprentice.",
    S(
      `*The clinic, mid-morning, chaos. Three patients, one stove, one physician, and Gu Wen trying to grind a poultice with his elbow because both hands are busy.* “Brother. Don't stand there looking sovereign. Hold this.” *He hands you a leg.* *It's attached to a disciple.* “I need an apprentice. I've needed one for a month. I've been refusing to admit it.” *Grim:* “It's like admitting you need spectacles.”`,
      o("charm", "Hold the leg and ask what it pays", "Hold the leg steadily and ask what the position pays.",
        `“Gruel and insults.” *He stitches.* “The leg-holder position is filled, though. Excellent grip. Terrible bedside manner.” *To the disciple:* “He's the Sovereign. Don't faint.” *The disciple faints.* “Hm. Told you.”`,
        "He held the leg and joked while I stitched. That's half of an apprenticeship already.", { affection: 3 }),
      o("noble", "Ask what he needs from an apprentice", "What do you need, exactly? Not who. What.",
        `*He ties off the stitch and thinks.* “Steady hands. Someone who can be told they're wrong without bleeding.” *A pause.* “And someone who'll tell me I'm wrong. I'm getting old, Brother. Old physicians get certain.”`,
        "He asked what, not who. That's how I'd have asked it. Irritating.", { trust: 3 }),
      o("villain", "Suggest an apprentice who'll report to you", "Choose someone who'll also tell me what you're too kind to.",
        `*He gives you a long, flat look.* “You want a spy in my clinic.” *He thinks about it.* “Hm. You want someone who'll tell you when I'm working myself sick.” *Dry:* “That's not a spy. That's a nurse. I'll allow it.”`,
        "He wanted eyes on me. He thinks he wanted eyes on the clinic. I know which.", { awe: 1, trust: 2 })
    ),
    S(
      `*Two names are written on the slate by the door. ‘Lin Yue: the Healer. Already better than me at kindness. Will cry at amputations.’ And beneath it: 'Ah Shu: village orphan, 14, set her own brother's arm with a fence post. Can't read.'* *Gu Wen taps the slate with his pestle.* “I'd take either. I can't train both. Hm.” *He doesn't look at you.* “The orphan reminds me of someone. That's not a qualification. It's a symptom.”`,
      o("noble", "Say Mu Qingyang turned out well", "The last orphan with clever hands you trained turned out a genius.",
        `*He's quiet.* “Turned out a genius. Turned out a hero. Turned out a man the Script wanted to watch me die for.” *He sets the pestle down.* “That's what frightens me, Brother. I don't know if I'm choosing her or choosing to do it over.”`,
        "He named it. I couldn't. That's what brothers are for, apparently.", { trust: 3, affection: 1 }),
      o("charm", "Note Lin Yue would bring better tea", "Lin Yue would at least make the tea drinkable.",
        `“Everyone keeps complaining about my tea.” *Offended.* “It's medicinal.” *A pause.* “…She did bring me a jar of her chrysanthemum. I've been drinking it in secret.” *Grudging:* “It's very good. Don't tell her.”`,
        "He knows about the tea. Everyone knows about the tea. I'll have to drink it in public now.", { affection: 2 }),
      o("villain", "Lin Yue was the Script's anchor. Keep her close", "Lin Yue was the Script's anchor once. A sharp physician should keep her close.",
        `*His eyes narrow.* “Hm. You'd put the hero's sister in my clinic so I can watch her pulse for you.” *He considers it without approving.* “I'd watch it anyway. She works too hard.” *He looks at the slate.* “Your reason's ugly. The answer's not.”`,
        "He reasons like a general. I reason like a physician. We arrive at the same bed.", { awe: 2 })
    ),
    S(
      `*He wipes the slate clean with his sleeve and holds the chalk out to you.* “Write the name. I'll argue with it for a day, then I'll do it.” *Hm.* “That's how I took the Sworn sash, too.”`,
      o("noble", "Write 'Lin Yue'", "Write: Lin Yue.",
        `*He reads it.* “The healer.” *He nods slowly.* “She'll teach me as much as I teach her. Probably more about patients.” *A dry ‘Hm.’.* “I'll teach her to stop crying at amputations.” *Another beat.* “No, I won't. She should keep crying. Someone should.”`,
        "Lin Yue. Good hands, gentle heart. I'll guard both.", { trust: 2, affection: 2 }, { setFlag: "guwen_life_apprentice_linyue" }),
      o("intimate", "Write 'Ah Shu'. Do it over, and do it right", "Write: Ah Shu. Then tell him: do it over, and this time stay.",
        `*He stares at the slate for sixty beats of a pulse.* “Stay.” *He takes the chalk from you and adds, under her name, in his cramped hand: ‘Teach to read first.’* “Mu Qingyang never learned to read properly. I was too busy teaching him cauldrons.” *Quietly:* “Thank you, Brother.”`,
        "Do it over and stay. Fourteen years too late for one student. Not for this one.", { affection: 3, trust: 2 }, { setFlag: "guwen_life_apprentice_orphan" }),
      o("charm", "Write both. Make Yao Ling teach the second", "Write both, and tell Yao Ling she's teaching the second one herbs.",
        `*He looks at the slate, then out at the herb beds where Yao Ling is singing to a mandrake.* “Hm. Two apprentices and a three-hundred-year-old fairy who won't wear shoes.” *He sighs.* “Ah Shu goes to the clinic. Lin Yue comes when she can. Entry forty-four: ‘Overruled me. Correctly.’”`,
        "Two students. Three hundred-year-old co-teacher. I'm going to die of this. Happily.", { affection: 3 }, { setFlag: "guwen_life_apprentice_orphan" })
    )
  ),

  life(
    "guwen_life03",
    "The Student Comes Home",
    { afterTalk: "guwen_life02", restHours: 40 },
    "Mu Qingyang visited his old teacher at Cloudpeak. The forged ledger was in a drawer between them the whole time.",
    S(
      `*The clinic has been scrubbed twice. Gu Wen has scrubbed it a third time. He stands at the window watching the Gate.* “He'll be here at noon. He's never been late in his life.” *He straightens a jar that's already straight.* “Hm. I've treated plague. I've told an emperor no. I'm more nervous about a boy and a cup of tea.”`,
      o("charm", "Offer to brew the tea yourself", "I'll make the tea. You'll only poison him with nerves.",
        `*He hands you the kettle with visible relief.* “Yes. Good. Not my recipe.” *A pause.* “He'll notice. He always said my tea tasted like a boiled sandal.” *Faintly:* “So did you. Everyone's a critic.”`,
        "He took the kettle. Small thing. My hands needed something else to do.", { affection: 3 }),
      o("noble", "Ask what he's afraid of", "What exactly are you afraid of, Brother?",
        `*He keeps looking at the Gate.* “That he's grown into his cauldron. That he looks at me and sees the jealous old man the Script wrote.” *He touches the locked drawer.* “That I'll see the boy, and the boy won't be there.”`,
        "Said it out loud. Fear's easier to dose once it has a name.", { trust: 3 }),
      o("villain", "Remind him you can read the boy's thread", "I can see his thread from here. Shall I tell you what it looks like?",
        `*He turns sharply.* “No.” *Then, slower:* “…No. I'd rather see the boy with my own eyes, and be wrong with my own eyes.” *He folds his arms.* “But I'm glad you could. Keep it ready.”`,
        "He offered me the answer early. I refused it. Physicians examine their own patients.", { awe: 2, trust: 1 })
    ),
    S(
      `*Mu Qingyang arrives on time, taller, with a scar across one palm and cauldron-rune ink in the lines of his hands. He bows to Gu Wen the old way, all the way to the floor, and Gu Wen takes his pulse before he's upright.* *Later, while the boy is out admiring Yao Ling's beds, Gu Wen sits very still.* “He's well.” *Hm.* “He asked about the ledger. The forged one. He's heard rumours in the Sanctuary.” *His hand rests on the drawer.* “It's in here. He doesn't know I'm the one it framed.”`,
      o("noble", "He's whole. That's the promise kept", "He's whole, Brother. That was the promise, and it's kept.",
        `*He breathes out.* “Kept.” *He rubs his eyes with the heel of his hand.* “Prognosis: alive. I wrote that. I didn't let myself believe it.” *Very low:* “Thank you.”`,
        "He kept it. Whatever else he did in the Sanctuary, he kept it. That's in the folio in red.", { trust: 3, affection: 2 }, { req: { flag: "guwen_promised_student" } }),
      o("villain", "I promised nothing. And yet here he is", "I promised you nothing. He's here anyway. Remember that, the next time you doubt me.",
        `*He gives you a long, dry look.* “You're asking for credit for an unwritten promise.” *Hm.* “…I'll give you half. He's alive. You didn't swear it. You did it.” *He shakes his head.* “Insufferable.”`,
        "No promise, and the boy's pulse is fine. He likes to be trusted without guarantees. I'm learning to.", { awe: 2, trust: 1 }, { req: { flag: "guwen_no_promise" } }),
      o("charm", "Note the boy still bowed all the way down", "He still bows all the way to the floor. To you, not his cauldron.",
        `*Something eases in his face.* “All the way down. I taught him that.” *A faint huff that might be a laugh.* “Then I told him a physician shouldn't bow to anyone. He never listened to that part.”`,
        "He saw the bow. I saw the bow. Neither of us said 'son'. We both thought it.", { affection: 3 }),
      o("intimate", "Ask what the boy's pulse told him", "What did his pulse tell you, that his face didn't?",
        `“That he's tired.” *Immediately.* “That the cauldron's quieter than it was. That he's lonely.” *A pause.* “That he still holds his breath when he's about to ask me something hard.” *He looks at the drawer.* “He held it for the ledger.”`,
        "He asked the physician's question. Nobody asks me the physician's question.", { affection: 2, trust: 2 })
    ),
    S(
      `*Footsteps outside. Mu Qingyang is coming back up the path. Gu Wen unlocks the drawer, takes out the forged ledger (his own handwriting, better than his own) and holds it in both hands.* “Honesty's my one rule. I learned from Shen Lian to follow it with kindness.” *Hm.* “I don't know which this is. Tell him, or keep it. Brother?”`,
      o("noble", "Tell him. And tell him who stopped it", "Tell him all of it. The forgery, the Script, and that you stayed.",
        `*When the boy comes in, Gu Wen hands him the ledger and talks for a long time, quietly. Mu Qingyang reads every page. At the end he closes it and says, hoarsely,* “Teacher, you should have told me in the valley.” *Gu Wen:* “Yes.” *The boy sits down beside him, as he did at fourteen, and neither of them says anything else.*`,
        "I told the truth and stayed in the room. Twenty years late, and the boy sat down beside me.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "guwen_life_ledger_told" }),
      o("villain", "Keep it. A secret he doesn't need to carry", "Keep it. He has enough to carry. Let the ledger be our burden, not his.",
        `*Gu Wen puts it back in the drawer and locks it.* *When the boy comes in, they drink your tea and talk about drying times and the Sanctuary's new roof.* *After he leaves, Gu Wen sits a long time with the key in his hand.* “That was kind.” *Hm.* “I'm not certain it was honest.”`,
        "Kept it. Kindness without the honesty first. I'll have to write that in the folio and look at it.", { trust: 1, awe: 2 }, { setFlag: "guwen_life_ledger_kept" }),
      o("charm", "Let him find it. Leave the drawer open", "Leave the drawer open and the key in the lock. Let the boy choose.",
        `*He looks at you sharply, then slowly takes the key out of his pocket and sets it in the lock, half-turned.* *Mu Qingyang sees it within a minute. He looks at Gu Wen. Gu Wen looks at the tea.* *The boy doesn't touch the drawer. At the door he says,* “Next visit, Teacher. Tell me then.” *Gu Wen:* “Hm. Next visit.”`,
        "Gave him the choice. He chose to wait for me. He's a better man than the Script wrote either of us.", { affection: 2, trust: 2 }, { setFlag: "guwen_life_ledger_told" })
    )
  ),

  life(
    "guwen_life04",
    "The Forbidden Formula",
    { afterTalk: "guwen_life03", restHours: 36 },
    "Shen Lian asked Gu Wen to co-sign the dual-qi elixir that got her expelled. He brought the question to you, and the folio.",
    S(
      `*The Nine-Tripod Alchemy Hall, late. Two cauldrons, one bottle of spirit-ginseng wine, one formula scroll laid out between Gu Wen and Shen Lian like a body on a table. Shen Lian, on the mountain this week, is smiling. Gu Wen isn't.* *Shen Lian:* “Darling Sovereign. Tell the mushroom his signature is a formality.” *Gu Wen:* “It's not a formality. It's my name.”`,
      o("charm", "Ask what the formula does, exactly", "What does it do, exactly? I'd like to know what I'm mediating.",
        `*Shen Lian leans in, delighted.* “Opens the meridians of two cultivators to each other. Harmonises their qi. Doubles the gain of dual cultivation.” *She winks.* “Among other effects.” *Gu Wen, flatly:* “The other effects are why the Valley expelled her.” *Shen Lian:* “The other effects are why the Valley's elders bought it in secret.”`,
        "He asked for the facts first. Good. Shen Lian will lead with the other effects every time.", { affection: 2, awe: 1 }),
      o("noble", "Ask Gu Wen what he's afraid of signing", "Brother. What is it you don't want to put your name to?",
        `*He sets his cup down.* “Twenty years ago I said, under oath, that this formula was dangerous.” *He looks at the scroll.* “It was. She's fixed it. It isn't now.” *Hm.* “If I sign, I'm saying I was right then and wrong to stay wrong. That's a hard dose.”`,
        "He asked about my fear, not her formula. Brothers ask the right organ.", { trust: 3 }),
      o("villain", "Note the Alliance would pay a fortune for it", "The Righteous Alliance's elders would pay a fortune for this. Quietly.",
        `*Shen Lian's eyes gleam.* “Darling. You're my favourite.” *Gu Wen looks at you with physician's disgust.* “You'd sell a dual-cultivation draught to the men who expelled her for brewing it.” *A pause.* “…That's actually rather funny.” *He hates that it's funny.*`,
        "He'd sell it back to the hypocrites. I laughed. I'll have to examine why.", { awe: 2, corruption: 1 })
    ),
    S(
      `*Shen Lian slides the scroll across. Her voice drops, and the teasing goes out of it.* “Mushroom. I fixed the flaw you testified about. I spent twenty years fixing it, out of spite, in a cave. It's clean.” *She taps the signature line.* “I want one name from the Valley on it. Yours. Because you're the one who'd never lie.”`,
      o("noble", "Ask him to test it before he decides", "Test it. Your way. Every reagent, every dose. Then decide.",
        `*He's already reaching for his tools.* “Three days.” *Shen Lian groans theatrically.* “Three days. You'll test the water.” *Gu Wen:* “I'll test the water.” *But he's looking at her notes with an expression you've seen on him only over very good herbs.*`,
        "Test first. Of course. The only honest signature is a tested one.", { trust: 3, righteous: 1 }),
      o("intimate", "Tell him this is the rest of the apology", "This is the other half of that wine, Brother. The half after the truth.",
        `*He reaches for your wrist, then stops himself.* “Truth, then kindness.” *He looks at Shen Lian. She looks at the cauldron, very hard, for once not saying anything.* “Hm. You've been listening to my folio.”`,
        "He quoted me back to me. I'll never be rid of him. I don't want to be.", { affection: 3, trust: 1 }),
      o("charm", "Offer to be the test subject", "I volunteer as test subject. For the sect's sake.",
        `*Shen Lian chokes on her wine.* *Gu Wen doesn't blink.* “Hm. With whom?” *He writes something.* “No. Volunteer rejected. Your meridians would test the formula, not the other way round.” *He glances at Shen Lian.* “Stop laughing.”`,
        "Volunteered. Shameless. Shen Lian laughed for a quarter-hour. So did I, later.", { affection: 3 })
    ),
    S(
      `*Three days later. The clinic. Gu Wen has the scroll pinned flat under four stones and a page of his own notes beside it, every line ticked.* “It's clean, Brother. Cleaner than mine would be.” *He holds his brush over the signature line.* “Last question before I put my name where I swore it would never go. What would you do?”`,
      o("noble", "Sign it. Truth changes when the formula does", "Sign it. Honesty means telling the truth about the formula in front of you, not the old one.",
        `*He signs: neat, cramped, unmistakable.* *Then, under it, in smaller characters:* ‘Tested. Safe. I was right in the past and wrong to stay there. Gu Wen.’ *He sends it to Shen Lian by runner. Her reply comes inside an hour: a single dried mushroom, wrapped in silk.*`,
        "Signed. Twenty years, and the ink went on smoothly. She sent a mushroom. I'm keeping it.", { trust: 3, affection: 2 }, { setFlag: "guwen_life_cosigned" }),
      o("villain", "Sign, and keep the Alliance's copy for leverage", "Sign it. And keep a copy for the day the Alliance's elders need reminding what they bought.",
        `*He signs, then pauses over a second blank scroll.* “One copy for the Tower.” *He looks at you.* “And one for your Shadow Hall, I suppose.” *He makes it, line by line, with visible distaste.* “Hm. A physician's signature as blackmail. Entry forty-five: 'Made me complicit. I didn't stop him.'”`,
        "Signed it and copied it for his knife. I said it plainly in the folio. Honesty first.", { awe: 2, trust: 1, corruption: 1 }, { setFlag: "guwen_life_cosigned" }),
      o("charm", "Refuse. Make her come and ask in person", "Don't sign yet. Make her come and ask you to your face. Without wine.",
        `*He sets the brush down slowly.* “Without wine.” *A rare, dry smile.* “She'll hate that.” *That evening Shen Lian appears at the clinic door, sober, furious, and saying 'please' for the first time in twenty years. He signs while she watches.* “Hm. Worth it.”`,
        "He made her ask. She asked. I have never enjoyed a signature more.", { affection: 3, awe: 1 }, { setFlag: "guwen_life_cosigned" }),
      o("noble", "Don't sign. Your oath stands", "Don't sign. You swore it under oath. Let the formula stand on her name.",
        `*He lets the silence steep, like a decoction that cannot be hurried, then sets the brush aside.* “My oath stands.” *He rolls the scroll and ties it.* “She'll be angry. She'll publish anyway.” *Hm.* “And she'll be right that I was too proud to say I was wrong. I'll live with that.”`,
        "Kept the old oath. Felt like honesty. Tasted like pride. Noting both.", { trust: 2, awe: 1 }, { setFlag: "guwen_life_refused_sign" })
    )
  ),

  life(
    "guwen_life05",
    "Soul-Rot in the Silk City",
    { afterTalk: "guwen_life04", restHours: 36, minChapter: 9 },
    "After the eclipse coup, the Velvet Abyss had a sickness no one would name. Gu Wen named it, set up a field clinic in a brothel, and made you scrub.",
    S(
      `*The Velvet Abyss, three days after the eclipse coup. In the lower city the silk lanterns are still lit, but the streets are quiet in the wrong way. Gu Wen kneels beside a man in a doorway, two fingers on his throat, and when he looks up his face is grey.* “Soul-rot. Spread by the Cardinal's blood-rites. The rites stopped; the rot didn't.” *He stands.* “Three thousand cases, at a guess. The palace physicians have locked themselves in the palace.”`,
      o("noble", "Tell him he has the sect's stores. All of them", "You have every pill in Cloudpeak's stores. Name what you need.",
        `“Everything.” *Immediate.* “Spirit grass by the cart, clean water, a building with a roof and no court, and forty people who'll do what I say without asking why.” *He's already walking.* “Starting with you.”`,
        "He gave me the stores before I asked. Then he followed me. Good.", { trust: 3, righteous: 2 }),
      o("villain", "Note a sick city is a grateful city", "A city this sick will kneel to whoever cures it.",
        `*He stops walking.* “Yes.” *Flat.* “It will. And you'll be the one it kneels to, because I'll tell them you sent me.” *He looks at you hard.* “That's the price, Brother. You get the gratitude. I get the cure done properly. Don't interfere with the second.”`,
        "He sees the harvest. I see the patients. He'll get his. I'll get mine first.", { awe: 2, demon: 1 }),
      o("charm", "Ask where in this city has clean sheets", "Where in a city like this does one find clean sheets?",
        `*He points, without hesitation, at the largest building on the street: lacquered, red-lanterned, unmistakable.* “There.” *Hm.* “Brothels change their linen more than palaces do. I'll need the madam's cooperation.” *Dry:* “You're better at madams than I am.”`,
        "He asked the practical question. I answered it. We are now commandeering a brothel.", { affection: 3 })
    ),
    S(
      `*The Pavilion of Nine Silks, now a hospital. The madam, a fox-eyed woman who looks at you as if she's heard about you, has turned out every room and is boiling sheets in the courtyard. Gu Wen has rolled his sleeves to the shoulder.* “Brother. Scrub to the elbow. Hot water, lye, count to two hundred.” *He's not joking.* “I don't care whose palace you're dining in next week. You don't touch a soul-rot case with ink on your hands.”`,
      o("noble", "Scrub. Count aloud. All two hundred", "Scrub to the elbow and count aloud. All two hundred.",
        `*He listens to you count all two hundred while he triages the hall. At two hundred he hands you a basin and a man who can't stop shaking.* “Hold his hands. Talk to him. Anything.” *Hm.* “Sovereigns are good at talking.”`,
        "He scrubbed. Counted out loud. Sat with a dying silk-weaver for an hour. My brother.", { trust: 3, affection: 1 }),
      o("charm", "Ask the madam to count for you", "Ask the madam if she'd count for you. She looks like she's good with numbers.",
        `*The madam laughs, low and pleased, and counts to two hundred in a voice that could sell silk to silkworms.* *Gu Wen doesn't look up from his patient.* “Hm. If that's what it takes. Wash the other arm.”`,
        "He flirted with the madam while scrubbing. She found us four more nurses. Results are results.", { affection: 2, awe: 1 }),
      o("villain", "Ask him which ones he can't save", "Tell me which ones you can't save. I'll spend the pills where they count.",
        `*He's silent for a breath. Then he points, quickly, to a row near the back.* “Eleven. I can ease them. Not save them.” *He looks at you.* “You asked. That's the worst question in medicine and you asked it plainly.” *Quieter:* “I hate that I'm grateful.”`,
        "He asked the triage question. Nobody else would. I answered. We'll both remember those eleven.", { awe: 2, trust: 2 })
    ),
    S(
      `*Dawn, the fifth day. The rot has broken. Gu Wen sits on the brothel's back steps with a bowl of the madam's congee, too tired to eat it.* “Two thousand eight hundred and six alive.” *Hm.* “Ninety-one I couldn't.” *He looks at the bowl.* “There was a boy among the volunteers. Carried water five days without sleeping. Demon-blooded. Very polite.” *He glances at you.* “I think you know which boy.”`,
      o("noble", "Ye Xuan. Free of his destiny. Carrying water", "That's Ye Xuan. His destiny burned out. He chose to carry water.",
        `*Gu Wen nods slowly.* “Chose.” *He finally eats a spoonful.* “He asked me how to set a bone. I showed him. He did it right the second time.” *Hm.* “A hero who can set bones. That's an improvement on the standard model.”`,
        "The boy the Script raised to burn a throne set a bone in a brothel. Good morning.", { trust: 2, affection: 2 }, { req: { flag: "ye_xuan_released" } }),
      o("villain", "Ye Xuan. What's left of him, after I drank", "Ye Xuan. What's left of him after I drank his bloodline.",
        `*Gu Wen is quiet.* “Then what's left is a boy who carries water.” *He looks at you without accusation, only precision.* “Hm. You take the destiny. The person stays. I'm keeping a list of what stays, Brother. It's longer than you'd think.”`,
        "He drank the boy's fortune. The boy still carried water. I'm writing down what remains of people. It's my job.", { awe: 2, trust: 1 }, { req: { flag: "ye_xuan_harvested" } }),
      o("charm", "A prince, now. Carrying water for his city", "He wears a crown he owes me for. Carrying water. Good look for a prince.",
        `*A faint huff.* “Better than a sword.” *Gu Wen sets the bowl down.* “Tell your prince the lower city needs a well dug, not a statue.” *Hm.* “He'll listen to you. He listens to everyone, poor boy.”`,
        "His prince carries water. My brother uses everyone. Sometimes the use is a well.", { affection: 2, awe: 1 }, { req: { flag: "ye_xuan_exploited" } }),
      o("intimate", "Sit beside him and eat from his bowl", "Sit beside him on the step and steal a spoonful of his congee.",
        `*He lets you.* *After a while he leans his shoulder against yours, the way exhausted soldiers do on a wall.* “Ninety-one.” *Hm.* “I'll write each name. Not tonight.” *He closes his eyes.* “Wake me if anyone's dying.”`,
        "Fell asleep on a brothel step on my brother's shoulder. Undignified. Necessary.", { affection: 3, trust: 1 }),
      o("noble", "Tell him the ninety-one weren't his failure", "The ninety-one were the Cardinal's work. The two thousand eight hundred were yours.",
        `*“Hm.” Nothing follows it.* “I know that.” *A breath.* “My head knows it. My hands will need a week.” *He picks up the bowl again.* “Thank you for saying it anyway.”`,
        "He divided the dead from the living for me. I couldn't, this morning.", { trust: 3 })
    )
  ),

  life(
    "guwen_life06",
    "Not Cleared",
    { afterTalk: "guwen_life05", restHours: 30 },
    "Gu Wen refused to clear you for a breakthrough, and you went anyway. Then he came to your seclusion chamber to have it out, as brothers do.",
    S(
      `*Outside your Closed-door Seclusion chamber, a notice in Gu Wen's precise hand has been nailed to the door: ‘NOT CLEARED. Meridian stress, third grade. Patient will rest nine days. Physician of the Sworn Hall.’ Somebody has scratched through it with a sword-tip. That somebody was you.* *Gu Wen stands in the corridor with his folio closed, which is how you know he's angry.* “Hm. You went in.”`,
      o("villain", "I outrank my physician. That's the order", "I went in. I outrank my physician. That's the order of things.",
        `*He nods slowly.* “You do.” *He opens the folio, writes one line, closes it again.* “Entry forty-six: ‘Pulled rank.’” *He looks at you.* “First entry I've ever written that doesn't belong in a brother's list. I wrote it there anyway. You'll want to know what it costs.”`,
        "He pulled rank. On my notice. On his own meridians. I've had emperors do it. It's worse from him.", { awe: 2, affection: -1 }),
      o("noble", "Admit it. Explain why it couldn't wait", "Admit it, and tell him why: the Script was moving, and I couldn't wait nine days.",
        `*He listens without moving.* “Couldn't wait.” *Hm.* “Every patient I've ever buried said that. 'Couldn't wait. Had to finish the harvest. Had to march.'” *He meets your eyes.* “You're not every patient. That's why it frightened me more.”`,
        "He explained. He didn't apologise. Reasons first, apology later. That's honest, at least.", { trust: 2 }),
      o("charm", "Point out the breakthrough worked", "In my defence, Brother: it worked.",
        `“It worked.” *Very flat.* “Your third meridian is a scorched riverbed and your left hand's been shaking since you came out, but it worked.” *He reaches for your wrist; you let him.* “Hm. Don't make jokes at me with a pulse like this.”`,
        "He joked. His pulse was a mess. I'm not laughing. I'm going to, later. Not today.", { affection: 1, awe: 1 })
    ),
    S(
      `*He sits on the bench outside the chamber, the folio on his knees, and for a while he doesn't say anything at all. Then:* “I swore my hands for the patient I choose. I chose you.” *He looks at his hands.* “And you made them useless. You walked past my notice like it was a beggar's sign.” *Quietly:* “Is that what I am in this sect? A man who writes notices the Sovereign scratches out?”`,
      o("intimate", "No. You're the one I'd let stop me", "No. You're the only one in this sect I'd ever let stop me. That's why I didn't ask.",
        `*He rubs the bridge of his nose, a physician at the end of a long ward round.* “You didn't ask because I'd have said no and you'd have listened.” *Hm.* “That's…” *He stops. Starts again.* “That's the most backhanded compliment I've ever received. And the most honest thing you've said to me in a month.”`,
        "He didn't ask because he'd have obeyed me. I don't know whether to be furious or flattered. Both. Writing both.", { affection: 3, trust: 2 }),
      o("noble", "Apologise. Plainly", "I'm sorry, Brother. I was wrong to scratch it out. I should have argued with you, not the door.",
        `*He blinks, as though he expected anything but that.* “Plainly.” *Hm.* “You apologise like a man reading a diagnosis.” *He nods slowly.* “Accepted. The notice stays. I'm reissuing it: nine days, starting now.” *Pause.* “Argue with me tomorrow.”`,
        "He said sorry, plain, no ornament. My kind of apology. The nine days restart.", { trust: 3, affection: 1 }),
      o("villain", "Tell him a Sovereign can't be ruled by notices", "A Sovereign can't be ruled by notices, Brother. Not even yours.",
        `*He stands up.* “Then I'll stop writing them.” *He tucks the folio under his arm.* “And when you burn your meridians to ash in some Correction because nobody stopped you, I'll set them. Silently.” *He walks three steps, stops, doesn't turn.* “That's what you want? A quiet physician?”`,
        "He wants a physician who doesn't speak. He hired me to speak. One of us has forgotten that.", { awe: 1, affection: -1, trust: -1 })
    ),
    S(
      `*Evening. You find him in the clinic, alone, mixing a salve for scorched meridians that he clearly started hours ago, before the argument. Your name is on the jar.* *He doesn't look up.* “Hm. Rub it in at the third, sixth and ninth points. Twice a day.” *A pause.* “I'm still angry. I'll be angry until the ninth day. Then I'll be done.”`,
      o("noble", "Ask him to rub it in himself. Nine days", "Then do the third, sixth and ninth points yourself. Twice a day, for nine days.",
        `*He looks up at last.* “Nine days of rounds.” *Hm.* “You're putting yourself on my notice.” *A long breath out, and something in his shoulders lets go.* “Sit down, Brother. Shirt off. Third point first. It'll sting.” *It does.*`,
        "He put himself back under my hands. Nine days. I'll be done being angry on day four. Don't tell him.", { trust: 3, affection: 3 }),
      o("charm", "Offer him a new rule: one veto a year", "New rule. Once a year, you get a veto. Even over me. Use it wisely.",
        `*He considers it like a dosage.* “One a year.” *Hm.* “Not enough.” *He writes 'Two vetoes per annum' on the jar lid and holds it out.* “Sign. Then rub the salve.”`,
        "Two vetoes. Signed on a salve jar. Most binding document in Cloudpeak.", { affection: 3, trust: 1 }),
      o("villain", "Take the jar and leave without a word", "Take the jar, nod once, and leave without a word.",
        `*He watches you go and doesn't call after you.* *The next morning at the fourth bell, your door opens without a knock.* “Hm. Rounds.” *He takes your wrist as though nothing happened.* “Third point's healing. You used it. Good.” *That's the end of it.*`,
        "He took the salve and said nothing. Then he used it twice a day. Brothers don't always need the words.", { awe: 1, trust: 2 })
    )
  ),

  life(
    "guwen_life07",
    "The Emperor's Prescription, Again",
    { afterTalk: "guwen_life06", restHours: 40, minChapter: 9 },
    "In the Upper Citadel's archives, Gu Wen found the recipe he refused twenty years ago. It had been written above the clouds.",
    S(
      `*The Upper Citadel, the Tribunal's alchemical archive: a white jade hall of ten thousand drawers, each labelled in gold. Gu Wen has been here since dawn. You find him standing very still in front of one drawer, a scroll open in his hands.* “Brother. Come here. Read this.” *His voice is too level.* “Longevity Elixir, Imperial Grade. Prescribed to the throne of the lower provinces. Principal reagent: the blood of children under nine.” *He turns the scroll. The Tribunal's seal.* “This is the recipe the Emperor handed me.”`,
      o("noble", "Take the scroll from his hands", "Take the scroll gently out of his hands.",
        `*He lets you. His fingers are cold.* “The Emperor didn't invent it.” *Hm.* “I spent twenty years thinking one man was a monster. It was a subscription.” *He breathes.* “They sent it down like a seasonal tonic.”`,
        "He took it out of my hands before I could tear it. Good. I wanted to tear it.", { trust: 3, affection: 1 }),
      o("villain", "Note Cang's longevity came from somewhere", "Patriarch Cang has lived ten thousand years. Now we know some of what he drank.",
        `*Gu Wen's jaw tightens.* “Script-paid years, you said. The Script pays, and somebody downstairs bleeds.” *He looks at the drawers, all ten thousand of them.* “How many of these are recipes, Brother? And how many are invoices?”`,
        "He found the chain before I did. The Patriarch, the Emperor, the children. Gold labels.", { awe: 2, trust: 1 }),
      o("charm", "Say his refusal is in here too, somewhere", "Somewhere in these drawers is a note that says 'Physician Gu refused'.",
        `*He almost laughs.* “Hm. Filed under 'irritations'.” *He checks the next drawer, then the one after.* *He finds it: a slip in a clerk's hand. ‘Court physician Gu refused. Replaced. No further action.’* *He reads it twice.* “‘No further action.’ I was a line. I thought I was a stand.”`,
        "Found my own refusal in their filing. One line. He made me look. I'm glad. I think.", { affection: 2, awe: 1 })
    ),
    S(
      `*He walks the rows with the slip in his hand.* “‘Replaced.’ Somebody brewed it after I left. Somebody else held the children.” *He stops.* “I walked out of the court and taught orphans to grind herbs and called it clean hands.” *Hm.* “The Emperor's new physician had clean hands too. He used gloves.”`,
      o("noble", "You saved the ones you could reach", "You walked out and saved every child you could reach. That's not a line. That's a life.",
        `*He doesn't answer for a while.* “The ones I could reach.” *He nods slowly.* “Mu Qingyang. My apprentice, now. The free clinic.” *He folds the slip.* “And everyone I couldn't reach is in these drawers.” *He looks up.* “So now I can reach them.”`,
        "He counted the ones I saved. I needed somebody else to count. Thank you, Brother.", { trust: 3, affection: 2 }),
      o("villain", "Then we find the physician who replaced you", "Then we find the man who brewed it after you left. He's somewhere in this Citadel.",
        `*His eyes go hard, which they almost never do.* “Find him.” *Hm.* “Not to kill him. I'm a physician.” *He tucks the slip into his folio.* “To examine him. Ask him what it felt like. Write it down. Then let the courts above the clouds read it.”`,
        "He wants the man. I want the man. Different reasons. Same name at the end.", { awe: 2, demon: 1 }),
      o("intimate", "Ask if he needs to sit down", "Brother. Do you need to sit down?",
        `*He looks at you as if you've asked a stupid question. Then his knees decide for him, and he sits on the white jade floor among the drawers.* “Hm. Yes.” *You sit beside him.* *After a while he says,* “I told you I don't scare. That was true. This isn't fear.” *He doesn't say what it is.*`,
        "Sat on the floor of Heaven's pharmacy. He sat with me. Nobody saw. Good.", { affection: 3, trust: 1 })
    ),
    S(
      `*He stands, dusts off his field coat, and looks down the hall: ten thousand drawers of the Tribunal's medicine, some of it priceless, some of it monstrous, most of it both.* “Here's the ruling I need, Brother.” *Hm.* “There are cures in these drawers no physician below the clouds has ever seen. And there's this.” *He holds up the scroll.* “We burn the monstrous ones and copy the rest. Or we keep all of it. Knowledge is knowledge, and you're a man who keeps knives.”`,
      o("noble", "Burn the blood recipes. Copy every cure", "Burn every recipe that bleeds someone. Copy every cure for the Scripture Tower.",
        `*It takes him four days. On the fourth, in the Citadel's courtyard, he burns three hundred and twelve scrolls in a bronze brazier and reads out each title before it goes in.* *The last is the Emperor's prescription.* “Hm. Refused.” *He drops it in.* “Twice.”`,
        "Three hundred and twelve. I read every name aloud. Refused, twice. That's the entry.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "guwen_life_recipe_burned" }),
      o("villain", "Keep everything. Locked. In your hands only", "Keep all of it, locked, and the only key in your hands. Knowing how monsters brew is how we stop them.",
        `*He looks at you over the top of his folio.* “In my hands only.” *Hm.* “You trust me with a pharmacy of horrors.” *He turns the key over.* “That's either the highest compliment you've ever paid me or the cruellest.” *He pockets it.* “I'll keep it. I'll hate it. That's probably the right way to keep it.”`,
        "He gave the key to the one man who'd never use it. That's how he keeps knives. I see it now.", { awe: 3, trust: 1 }, { setFlag: "guwen_life_recipe_kept" }),
      o("charm", "Burn them where Cang can watch", "Burn them in the Patriarch's courtyard. Let him watch his years go up in smoke.",
        `*Gu Wen considers it with a physician's coldness.* “Diagnostic burning.” *Hm.* “I'll watch his pulse while I do it.” *He does. Afterwards he only says,* “It rose at the ninety-first scroll. That's when he remembered which one was his.”`,
        "Burned them in front of the man they fed. Watched his pulse. Medicine is cruel when it's honest.", { awe: 2, affection: 1 }, { setFlag: "guwen_life_recipe_burned" })
    )
  ),

  life(
    "guwen_life08",
    "A Written Pulse",
    { afterTalk: "guwen_life07", restHours: 36, minChapter: 11 },
    "After Starfall told you your rebirth was written, Gu Wen re-examined the strangest pulse he has ever taken and gave you his diagnosis.",
    S(
      `*Night, after the Starfall Court. Gu Wen has been waiting in your chambers with a lamp, the folio, and the expression he wears when a case has been bothering him for a year.* “Hm. Sit, Brother. I heard what the Saintess told you. That your rebirth was written. That your starved body, your burned sect, the heroes walking up your stair: all of it was a prescription by somebody else.” *He holds out his hand for your wrist.* “I'd like to examine the patient again. With that history.”`,
      o("noble", "Give him your wrist. Ask what he finds", "Give him your wrist and ask what he finds now.",
        `*He takes it, closes his eyes, and stays like that so long the lamp gutters.* “I always said your core was regrowing like a bone set wrong.” *Hm.* “I was wrong about one thing. It wasn't set wrong by accident. It was set wrong on purpose. By a careful hand.” *He opens his eyes.* “And you've been resetting it yourself. Every realm. Breaking it again.”`,
        "He's been rebreaking a bone Heaven set crooked. Every breakthrough. No wonder he never sleeps.", { trust: 3, awe: 1 }),
      o("villain", "Ask whether the Scribe left a weakness", "If the Scribe wrote my body, it left fingerprints. Tell me where.",
        `*His eyes open sharply.* “Fingerprints.” *He moves his fingers along your wrist, up the arm, to the elbow.* “Here. The Lung meridian. It's too perfect. Every other line in you is scarred. This one's clean, like a road built for one cart.” *Hm.* “That's where it planned to bring you down. Don't let anything heavenly touch it.”`,
        "He wanted the weak point. Found it. I'd rather have found it for a patient who wanted to heal.", { awe: 3, trust: 1 }),
      o("charm", "Ask if he's going to charge for the second opinion", "Second opinions cost extra, I assume.",
        `“For you, a compliment.” *Without opening his eyes.* “Your handwriting's still legible.” *Hm.* “Your pulse also.” *He opens one eye.* “That's two this month. Don't get used to it.”`,
        "He joked because he's frightened. I joked back. We're both frightened. Pulses don't lie.", { affection: 3 })
    ),
    S(
      `*He lets go and opens the folio to a page that's blank except for a date. Your chart.* *If he burned it, the page is fresh, written from memory; if he kept it, the old entries are pinned beneath.* “Hm. I've been doing the honest thing, Brother. Writing down what I don't know.” *He taps the blank space.* “And what I don't know is this: if somebody wrote your body, did they write you? The part that chooses?”`,
      o("noble", "My memory's safe in yours. Write what you know", "You burned the chart and kept me in your memory. Write what you know there.",
        `*He nods slowly, and writes, from memory, line after line: every pulse since the intake examination, every scar, every bad night.* *At the bottom he writes:* 'Choices observed: not in any script. Patient argued with his physician. Patient apologised. Scribes don't write apologies.' *He looks up.* “Hm. Evidence.”`,
        "From memory. A year of pulses. And the conclusion was the apology. Of course it was.", { trust: 3, affection: 2 }, { req: { flag: "guwen_pulse_unrecorded" } }),
      o("villain", "Read the old chart. See if it ever lied", "You kept the chart. Read it. See whether my pulse ever followed the Script.",
        `*He unlocks it and turns the pages, a year of entries.* “Pulse rose when you lied to Heaven. Fell when you were kind to the Healer. Didn't move at all when you harvested a hero.” *He closes it.* “Hm. A written man's pulse would match his lines. Yours argues with them.” *He locks it again.* “Glad I kept it. I'll hate admitting that too.”`,
        "Kept the chart. Read the year back. His pulse disagrees with Heaven. Useful thing to have in writing.", { awe: 2, trust: 2 }, { req: { flag: "guwen_pulse_recorded" } }),
      o("intimate", "Ask what he'd do if the answer were yes", "And if the answer is yes? If someone wrote the part that chooses too?",
        `*He sets the brush down.* “Then I'd treat you anyway.” *Simply.* “I've treated men who were made by their fathers, their emperors, their wars. Every one of them was written by somebody.” *Hm.* “You're the first one whose author I'd like to punch.”`,
        "Gu Wen, wanting to punch something. Twice in a lifetime. Both times for him.", { affection: 3, trust: 2 }),
      o("charm", "Ask if he can prescribe something for destiny", "Is there anything in your folio for an overwritten destiny?",
        `“Hm. Page nine hundred.” *He turns to it.* “‘Sleep. Fluids. Stop reading the Script at the second bell.’” *He looks up.* “It's the same prescription I give everyone. You're the only one who's ever needed it this literally.”`,
        "Same prescription as always. He laughed. Then he slept. First full night in a week.", { affection: 2, trust: 1 })
    ),
    S(
      `*He closes the folio.* “My diagnosis, Brother, for what it's worth.” *Hm.* “Somebody wrote you a body made to fail at the end. You've been rebuilding it out of spite for every realm since the ruins.” *He stands.* “I'd like to be there when you reach the last one. With my needles. In case the author tries one more stitch.”`,
      o("noble", "You'll be there. At my side, needles ready", "You'll be there. Beside me, needles ready, when we reach the library beyond the sky.",
        `*He nods once, the way he does over a dosage he's certain of.* “Field kit packed.” *Hm.* “Entry forty-nine: ‘Invited me to the end of the world.’” *He pauses at the door.* “Forty-eight was the apology. I skipped writing it. Writing it now.”`,
        "He wants me at the end of everything. Packing a field kit for Heaven. My father was a farmer.", { trust: 3, affection: 2 }),
      o("villain", "Bring needles for the Scribe, too", "Bring extra needles. If the author has a pulse, I'd like you to find it.",
        `*A slow, very dry smile.* “Hm. The first patient I'd ever examine with intent.” *He packs a second roll of silver needles into his coat.* “I've never hurt anyone with these on purpose.” *He pats the pocket.* “I'll make an exception.”`,
        "Needles for Heaven. I'll go to the end of the sky with this man. That's the honest thing.", { awe: 3, trust: 1 }),
      o("intimate", "Take his wrist this time. Check his pulse", "Take his wrist, for once, and check his pulse.",
        `*He freezes, utterly thrown.* “That's…” *He lets you.* *His pulse is fast and uneven.* “Hm. Elevated.” *He looks away.* “Nobody's ever taken mine back.” *He doesn't pull his hand free for a while.*`,
        "He took my pulse. It was terrible. He didn't say so. Brother.", { affection: 4 })
    )
  ),

  life(
    "guwen_life09",
    "Field Hospital at the Wound",
    { afterTalk: "guwen_life08", restHours: 40, minChapter: 11 },
    "During the Echo War, Gu Wen ran the field hospital at the mouth of the wound in the sky. Somebody perfect came to his tent.",
    S(
      `*The mouth of the Crimson Eclipse, the second night of the Echo War. Gu Wen's field hospital is a long line of tents under a sky that bleeds red light, and every bed is full. He looks up as you come in, blood to the elbows.* “Brother. Don't stand there being Sovereign.” *He doesn't stop working.* “Hold this. And talk. They heal better when the Sovereign talks.”`,
      o("noble", "Hold, and talk to the wounded", "Hold the bandage and talk to the wounded, one by one, by name.",
        `*You know most of their names. Gu Wen notices.* *Later he says, without looking up from a stitch,* “Seventeen names. You knew seventeen.” *Hm.* “Pulses steadied, every one. I'm writing that down as a medicine.”`,
        "Seventeen names. He knew seventeen. That's a medicine I can't brew.", { trust: 3, affection: 1 }),
      o("charm", "Tell the worst-wounded a terrible joke", "Tell the worst-wounded man in the tent the worst joke you know.",
        `*It's terrible. The soldier laughs so hard he forgets his leg is being stitched.* *Gu Wen, very dry:* “Anaesthetic. Effective, unlicensed.” *Hm.* “Tell another one. Somebody write it down.”`,
        "Joke as anaesthetic. I'm noting it. I'll deny it at the Valley.", { affection: 3 }),
      o("villain", "Ask how many can return to the line", "How many can I send back to the line by dawn?",
        `*He keeps stitching.* “Forty, if I lie to them about how bad it is.” *Hm.* “Sixty, if you ask them yourself.” *He ties off.* “I won't lie to them. You can ask. They'll say yes. That's the problem with you.”`,
        "He asked for numbers. I gave him numbers and the cost. He'll pay the cost to their faces. Good.", { awe: 2, trust: 1 })
    ),
    S(
      `*Past midnight. The tent flap opens and someone walks in who should not exist: Mu Qingyang, but perfect: no scar on his palm, no tiredness under his eyes, cauldron humming at his hip like a hymn. The Echo. It looks at Gu Wen with exactly the expression the Script wrote for this scene.* *“Old master,”* it says. *“You stole from me. I've come to see you die as written.”* *Gu Wen doesn't drop his needle.* “Hm. Wrong patient.”`,
      o("noble", "Stand between them. Let Gu Wen speak", "Step between them, and let Gu Wen speak.",
        `*Gu Wen stands up behind you.* “You're not him,” *he says to the Echo, very calmly.* “He has a scar on his left palm. He holds his breath before he asks me something hard. He knows the truth about the ledger.” *Hm.* “You're a chart without a patient.” *The Echo's perfect face flickers, and it hesitates, for the first time in its written life.*`,
        "Told a copy of my son what it lacked. It flinched. Heaven's heroes don't flinch.", { trust: 3, affection: 2 }, { req: { flag: "guwen_life_ledger_told" } }),
      o("villain", "Kill it before it finishes its line", "Don't let it finish the speech. End it.",
        `*Your strike takes it mid-sentence. The Echo comes apart like wet ink.* *Gu Wen looks at the place it stood for the time a decoction takes to clear.* “Hm. It had his face.” *He sits down and goes back to his stitch, and his hands are steady.* “Good. It didn't have his pulse.”`,
        "He killed it before it could say the line about the cauldron. I'm grateful. I'll be sick later.", { awe: 3, demon: 1 }),
      o("charm", "Tell it the real one's on night shift", "Tell it the real Mu Qingyang is on night shift two tents down.",
        `*The Echo's face does something the Script never wrote: confusion.* *From two tents down, a voice calls,* “Teacher? Do you need more spirit grass?” *Gu Wen:* “Hm. Yes. And bring a sword.”`,
        "The real one was two tents down, brewing for the wounded. The copy looked lost. Heaven has no answer for that.", { affection: 3, awe: 1 }),
      o("intimate", "Ask Gu Wen if he wants to do it himself", "Brother. Do you want to be the one?",
        `*He sets down the needle and picks up a silver one from the roll you told him to bring.* “Yes.” *Hm.* *He walks up to the Echo, which is still speaking its line, and places the needle precisely at the base of its skull.* *It stops.* *He looks at what's left.* “No pulse.” *He goes back to his patient.*`,
        "First needle I ever used to hurt. On a copy of the boy. I asked for it. He let me. Writing both.", { affection: 2, trust: 2, awe: 1 })
    ),
    S(
      `*Dawn over the wound. The Echo War is turning. Gu Wen sits on a supply crate outside his tent, too tired to stand, the folio open on his knee to the brothers' list.* “Hm. Fifty-three entries.” *He looks at you.* “I wrote the Script's version of me down once. ‘The jealous old master. Dies in front of his student.’” *He taps the page.* “I'm not jealous. I'm alive. My student is two tents down. The Script got everything wrong about me.” *Quiet:* “Because you did.”`,
      o("noble", "Because you did, Brother. You chose", "Not because of me. Because you chose. You walked out of a court and chose.",
        `*He takes his spectacles off and polishes them.* “Chose.” *He closes the folio.* “I'll accept half of that.” *Hm.* “The other half's yours. Don't argue. I'm the physician.”`,
        "Half mine. Half his. That's a fair dosage.", { trust: 3, affection: 2 }),
      o("charm", "Correct him: you're a little jealous of Shen Lian's liver", "You're a little jealous of Shen Lian's liver. You told me so.",
        `*He actually laughs, cracked and exhausted.* “Her liver is a marvel.” *Hm.* “Fine. One jealousy. Medical.” *He wipes his eyes.* “Don't tell her.”`,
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
      `*The clinic at Cloudpeak, spring. The free clinic line or the war clinic's drills (whichever you chose) have become as ordinary as weather. Gu Wen sits at his desk with the old folio, its spine mended with surgical thread three times over, open to its very last page.* “Hm. Out of pages, Brother.” *He turns it toward you: a blank leaf, and the two dried drops of blood from the oath above it.* “I've written cures in this book since I was nineteen. I'd like the last page to be something other than a cure.” *He rubs a thumb along the blank edge.* “I don't know what.”`,
      o("noble", "Ask what he's proudest of", "What are you proudest of, in all the pages before this one?",
        `*He doesn't need to think.* “Page three hundred and eleven. A village with no physician. Twelve children with summer fever. All twelve lived.” *Hm.* “I've never told anyone. It's not interesting. Nobody died.”`,
        "Twelve children who didn't die. Not interesting to anyone. He asked anyway.", { trust: 3, affection: 1 }),
      o("charm", "Suggest a recipe for decent tea, at last", "Write a recipe for drinkable tea. The sect has suffered long enough.",
        `“Hm.” *He picks up his brush, writes ‘Tea,’ and stops.* “I don't know one.” *He stares at the word, faintly horrified.* “Forty-one years old. I don't know one recipe for decent tea.” *He crosses it out.* “Lin Yue's. I'll ask her. Later.”`,
        "Twenty years and no tea recipe. My brother found the gap in my folio in one sentence.", { affection: 3 }),
      o("villain", "Write the pharmacy of horrors' last secret", "Write down the one Tribunal secret you never told me. The last page should cost something.",
        `*He looks at you and doesn’t look away.* “Hm. There's one.” *He writes a single line, then folds the page over so you can't see it.* “It's an antidote. For something they made for you. In case I'm not there.” *He seals the fold with wax.* “Don't open it unless you need it.”`,
        "He wanted the costly page. I gave him the one I hoped never to write.", { awe: 2, trust: 2 }, { req: { flag: "guwen_life_recipe_kept" } })
    ),
    S(
      `*Outside, the clinic yard is busy: his apprentices are lecturing a line of outer disciples on wound-packing, and somebody is complaining about the noon nap rule, which has survived three wars.* *Gu Wen watches them through the window.* “When I'm gone…” *He raises a hand.* “I'm forty-one, Brother, and a mortal-born physician in a world of immortals. Let me finish a sentence.” *Hm.* “When I'm gone, I'd like the folio to be the sect's. I'd like the clinic to keep being whatever it's become.”`,
      o("noble", "The Gu Wen Clinic. Free, forever", "The Gu Wen Clinic of Cloudpeak. Open to every line at the Gate, forever.",
        `*He winces.* “My name over a door. Terrible.” *Hm.* “…First and fifteenth of every month, forever.” *He looks at the window.* “Fine. But spell it plainly. No gold. Gold flakes into wounds.”`,
        "My name over a free door. Forever. Plain letters. My mother walked three days for less.", { trust: 3, affection: 2, righteous: 1 }, { req: { flag: "guwen_life_free_clinic" } }),
      o("villain", "The Sworn Hall's surgeons will carry your name", "Every surgeon who marches with Cloudpeak's banners will be trained on your folio.",
        `*He nods slowly.* “Field medics.” *Hm.* “In a thousand years, someone will pack a wound the way I taught my apprentices. They won't know my name.” *He seems pleased by that.* “Good. Names are vanity. Packing is medicine.”`,
        "The war clinic will outlive me. In every army. Under a banner I didn't choose and will die for.", { awe: 2, trust: 2 }, { req: { flag: "guwen_life_war_clinic" } }),
      o("intimate", "Tell him you'll outlive him and hate it", "I'm going to outlive you, Brother. I'll hate every day of it.",
        `*He's quiet.* “I know.” *Hm.* “I've known since the intake examination. Three thousand by spine; I left it off your chart.” *He takes your wrist, and for once he's not reading anything.* “Then I'll leave you a prescription. One page. For the days you hate.”`,
        "He said it. I already knew. Somebody had to say it. He always does.", { affection: 4, trust: 1 }),
      o("charm", "Insist the noon nap rule be in the founding charter", "Only if the noon nap rule goes in the founding charter.",
        `*He considers it with grave seriousness.* “Article one.” *Hm.* “Violators will be diagnosed.” *He writes it down.* “Thank you, Brother. That's the most important law in the Nine Provinces.”`,
        "Article one: naps. My legacy. I've never been prouder of a joke that isn't one.", { affection: 3 })
    ),
    S(
      `*He dips his brush and holds it over the last page.* “One page, Brother. I'm thorough. I'd like to be brief, for once.” *He turns the brush and holds it out to you handle first, the way he passes a scalpel.* “You write the first line. I'll write the rest.”`,
      o("noble", "Write: ‘Honesty, then stay.’", "Write: ‘Honesty first. Then kindness. Then stay.’",
        `*He reads it three times.* *Then he writes beneath it, cramped and neat:* ‘Learned late. From a sanctimonious woman, a boy with clever hands, and a patient who lied about his age. Gu Wen, Physician of the Sworn Hall.’ *He blows on the ink.* “Hm. Done.”`,
        "Last page. Three lines. Twenty years. He found the medicine I'd been brewing all along.", { trust: 3, affection: 3 }),
      o("intimate", "Write: ‘The brothers' list continues.’", "Write: ‘The brothers' list continues in the next folio.’",
        `*He looks at the line a long time.* “Next folio.” *Hm.* *He opens the drawer and takes out a new book, blank, bound in green with gold, like the robes he refused.* “Bought it last month. Didn't know why.” *He writes on its first page:* ‘Entry one.’ *He looks at you.* “Well? Do something brotherly.”`,
        "A new folio. He knew I'd bought it. Of course he knew. Entry one.", { affection: 4, trust: 1 }),
      o("charm", "Write: ‘Patient survived. Irritatingly long.’", "Write: ‘Diagnosis confirmed. Patient survived. Irritatingly long.’",
        `*He laughs, helplessly, the laugh from the ceremony.* “Hm. My own words.” *He writes beneath:* ‘Physician also. Surprisingly.’ *He closes the folio, and for the first time since he was nineteen, leaves the ink to dry on its own.*`,
        "He quoted my first diagnosis. I'll be laughing about it on my deathbed. Probably with him there.", { affection: 3, trust: 2 })
    )
  ),
];

// =============================================================================================
// MATRON XUAN JI — Imperial Concubine (domain sovereign; may be wed: wed_xuanji). Tea poured for her, the grove
// at noon, Song Heng's clan, the young ones of the Pavilion (once Dugu Xue has joined), his lantern, cold tea,
// the Patriarch's cup, a second spring of her own, the Echo who asked again, and what a spring-keeper leaves.
// Sets: xuanji_life_you_pour / _brew_lessons (01) · _song_clan_welcomed / _song_clan_refused (03) ·
// _pavilion_elder / _pavilion_apart (04) · _answered_him (05) · _ask_first (06) ·
// _years_earned / _years_gifted (08)
// =============================================================================================

const xuanji: CompanionTalk[] = [
  life(
    "xuanji_life01",
    "Two Cups, Both for Someone",
    { recruited: false, minMilestones: 5, restHours: 24 },
    "On her first morning as yours, Xuan Ji woke before you, as she has every morning for two centuries. What changed was who poured.",
    S(
      `*Grey dawn. The sound of water being poured wakes you. Xuan Ji is sitting cross-legged on the cushion by the window in nothing but your outer robe, the ribbon of her new rank still tied loosely at her waist, two cups steaming in front of her.* “Mm. Good morning, young man.” *Heavy irony on 'young'.* “I've been up since the fifth bell. Habit. Two hundred years of springs that needed opening.” *She slides one cup toward the bed.* “There's nothing to open here. I didn't know what to do with my hands, so I made tea.”`,
      o("intimate", "Pull her back into bed, tea and all", "Lift the cups out of her hands, set them aside, and pull her back under the covers.",
        `*She laughs, low and surprised, as she lands against you.* “The tea will go cold.” *You don't answer.* *She settles, slowly, her cheek on your chest, one hand tracing idle circles.* “Mm. Twice in a lifetime I've let tea go cold for you.” *A pause.* “I'm starting to suspect it's on purpose.”`,
        "He took the cups out of my hands. Nobody has ever taken anything out of my hands. They take things from them.", { affection: 3 }),
      o("noble", "Drink it slowly, and tell her it's perfect", "Sit up, take the cup, and drink it slowly. Tell her it's steeped exactly long enough.",
        `*She watches you drink with frank satisfaction.* “Exactly long enough.” *She sips her own.* “Song Heng used to gulp his. Every morning for a hundred and forty years. I never said a word.” *A dry glance.* “You'll find I've stopped being that patient.”`,
        "He drinks it properly. I'll never tell him how much that pleases me. He knows anyway.", { trust: 2, affection: 2 }),
      o("charm", "Note she's wearing your robe, and it suits her", "That's my robe, Matron. It suits you far better than me.",
        `*She looks down at herself as if she hadn't noticed.* “Is it?” *She draws it a little tighter, which does nothing at all for modesty.* “I took the first one I found. At my age, one isn't particular.” *Mm.* “That's a lie. I was very particular. It smells of you.”`,
        "He noticed the robe. Of course he noticed. That was the point of the robe.", { affection: 3, awe: 1 })
    ),
    S(
      `*Later, dressed, she sits with the pot between her knees and doesn't pour.* “I want to tell you something, and you mustn't laugh.” *She turns the pot a quarter-turn.* “In two hundred and thirty years, no one has ever poured my tea. Not my mother, not my husband, not a single disciple. The spring-keeper pours. That's the custom.” *She looks at her hands.* “At the wedding of the Second Spring you poured mine, and I nearly wept in front of the entire Sanctuary.”`,
      o("noble", "Take the pot from her and pour", "Take the pot from her hands, gently, and pour her cup.",
        `*She watches the stream of tea as if it were something rare.* *When you set the pot down she doesn't drink right away. She holds the cup in both hands and breathes the steam.* “Mm.” *Very quietly:* “It's too strong.” *She drinks it anyway, every drop.*`,
        "Too strong. I drank all of it. I'd drink it every morning, too strong, from his hands.", { affection: 3, trust: 2 }),
      o("charm", "Admit you'll probably ruin it", "I should warn you that my tea will be a disgrace to the Sanctuary.",
        `“Oh, it will.” *Without hesitation.* “You'll scald the leaves and pour too early and fill it to the rim like a peasant.” *She smiles into her cup.* “I'm going to enjoy every terrible cup. It's the first thing since my mother put a kettle in my hands that I don't have to get right.”`,
        "He'll ruin my tea. I'll let him. That's love, at my age. Letting a man ruin your tea.", { affection: 3 }),
      o("villain", "Note customs are only habits with ancestors", "Customs are only habits with good ancestry. You're allowed to break them.",
        `*She considers that over the rim of her cup.* “Habits with ancestry.” *Mm.* “My mother would have slapped you.” *A slow, wicked smile.* “I rather want to break several more. Starting with the one about widows sitting quietly at the back.”`,
        "He talks like Song Heng did, when he'd found a flaw in an old array. I'd forgotten how much I liked it.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sets her cup down, rim exactly aligned with yours.* “Let's settle it, then, since we're breaking customs. Every morning, one of us pours.” *She folds her hands in her lap.* “I'm curious which you'll choose. It will tell me a great deal about the next two hundred years.”`,
      o("intimate", "I'll pour. Every morning. Too strong", "I'll pour. Every morning, badly, too strong. You'll drink it.",
        `*She closes her eyes for a moment.* “Every morning.” *When she opens them they're bright.* “Mm. I'll complain about every cup. You're not to take it personally.” *She touches your hand.* “You're to take it as a love letter.”`,
        "Every morning, for the rest of it, somebody will pour for me. I'm two hundred and thirty and I'm going to cry over a teapot.", { affection: 4, trust: 1 }, { setFlag: "xuanji_life_you_pour" }),
      o("noble", "Teach me to brew it properly, then we'll take turns", "Teach me to brew it properly. Then we'll take turns.",
        `*Her eyebrows rise in delight.* “A student.” *She's already reaching for the leaves.* “Lesson one: water should sound like rain on bamboo, not like a hailstorm.” *Mm.* “This will take years. You're a sovereign; you've never waited for water in your life. You'll be a terrible student.”`,
        "He wants to learn. Something of mine, to keep. I'll make him start with the water. Everyone hates starting with the water.", { trust: 3, affection: 1 }, { setFlag: "xuanji_life_brew_lessons" }),
      o("charm", "Whoever wakes first. I'll start waking first", "Whoever wakes first pours. I'm going to start waking very early.",
        `*She laughs.* “You'll lose. I've woken at the fifth bell since the week I came over the southern hills to scrub kettles.” *Mm.* “Very well. A contest.” *She leans closer.* “And if you win, young man, I suspect neither of us will be thinking about tea.”`,
        "A contest at dawn. He'll cheat. I'll let him win on the mornings worth losing.", { affection: 3, awe: 1 }, { setFlag: "xuanji_life_you_pour" })
    )
  ),

  life(
    "xuanji_life02",
    "The Grove at Noon",
    { recruited: false, afterTalk: "xuanji_life01", restHours: 36 },
    "Xuan Ji took you walking in Song Heng's grove at noon, on a path only the bamboo knew. The Sanctuary had a new scandal by supper.",
    S(
      `*Noon, the Emerald Bamboo Sanctuary. Xuan Ji meets you at the edge of the great grove in a light summer robe of pale green, hair pinned with a single lotus pin, carrying nothing at all, not even tea.* “Walk with me, young man.” *She takes your arm.* “My husband planted these groves as arrays. Walk the right path and the bamboo hides you.” *Mm.* “I've never once walked it for my own purposes. I thought it was time.”`,
      o("charm", "Ask what purposes she has in mind", "And what purposes would those be, Matron?",
        `*She doesn't look at you.* “Oh, botanical ones.” *She steers you off the main path, left, then left again, then sharply right where there's no path at all.* “There's a rare moss in the heart of the grove. I'd like you to admire it.” *Her hand slides from your arm to your wrist.* “At length.”`,
        "Botanical. I said it with a straight face. Every Alliance banquet I ever sat through was practice for this moment.", { affection: 3 }),
      o("noble", "Ask if it's hard, walking his paths", "Is it hard, walking paths he made?",
        `*She stops under a stand of old bamboo and puts her palm flat against a stalk.* “It was. For three years.” *Mm.* “Then I read his letter. Live loudly.” *She looks at you, and her eyes are clear.* “He made these paths to hide the people he loved. I think he'd be very amused to know how I'm using them.”`,
        "He asked if it hurt. It did. It doesn't, now. I needed to say so out loud, in the grove, to him.", { trust: 3, affection: 1 }),
      o("villain", "Note the bamboo hides you from Heaven too", "If this grove hides people from eyes, does it hide them from Heaven's?",
        `*She pauses, intrigued.* “From the Script?” *Mm.* “Song Heng thought so. He walked here when he was reading his line.” *She tightens her hand on your arm.* “Then today, young man, nothing up there is writing a word about us. Only the bamboo is watching. And the bamboo doesn't gossip.”`,
        "He thought of Heaven. Of course he did. An hour off the page, with him. That's the most private thing I own.", { awe: 2, affection: 2 })
    ),
    S(
      `*The heart of the grove: a small clearing of soft moss, sunlight falling green through ten thousand leaves, the sound of the world gone. Xuan Ji sits down on the moss and pulls off her slippers.* “There's no moss,” *she admits.* “There's never been moss.” *She unpins the lotus from her hair, and it comes down in a dark river over her shoulders.* “Two hundred years, I was the most respectable woman in the Sanctuary. I'd like to know what the other thing feels like.” *She looks up at you.* “In daylight.”`,
      o("intimate", "Kneel and kiss her, slowly", "Kneel on the moss in front of her and kiss her, as slowly as she taught you.",
        `*She makes a soft, approving sound against your mouth.* “Mm. You were listening.” *Her fingers find your collar.* “Slower.” *A pause.* “…No. Faster. I've changed my mind. I'm allowed.”`,
        "He remembered how I like it. Then I changed my mind. He followed. Every scandal should have a man who follows.", { affection: 3 }),
      o("charm", "Ask if anyone might take the wrong path", "And if some apprentice takes the wrong path and walks in on us?",
        `“Then they'll walk in circles until supper.” *Serene.* “That's what the arrays are for.” *She tugs your sash.* “Though Yao Ling knows every path. If a barefoot fairy appears, you're to say we were discussing moss.”`,
        "He worried about being seen. He wanted to be talked out of it. I talked him out of it.", { affection: 2, awe: 1 }),
      o("villain", "Tell her you want the whole Sanctuary to know", "Let them find out. I want every auntie in the Sanctuary to know.",
        `*Her eyes widen, then gleam.* “You want a scandal.” *She laughs, low and pleased.* “Mm. So do I. Very well.” *She slides her robe off one shoulder.* “Then we shan't hurry back. And I'll come home with moss in my hair.”`,
        "He wants them to know. So do I. A whole season of aunties whispering about the widow's young husband, and finally I'll have earned it.", { affection: 2, awe: 2, corruption: 1 })
    ),
    S(
      `*The robe is somewhere in the moss. Sunlight dapples her bare shoulders, and the bamboo leans in close, hushing everything.* *She pulls you down with her, two hundred and thirty years of patience coming apart all at once.* “Tell me something, young man,” *she breathes.* “Quickly. Before I stop being able to listen.”`,
      fade("intimate", "'You're the first thing I've kept for myself.'", "You're the first thing you've ever kept for yourself. Keep me.",
        `*Her breath catches.* “Keeping you,” *she whispers.* “All of you. Every hour of it.” *Her hands slide into your hair, and the grove closes its green walls around you both.*`,
        "Kept. In daylight. In his grove. I didn't think about anyone else for an hour. That's the scandal.", { affection: 4, trust: 1 }),
      fade("charm", "‘There really is no moss. I checked.’", "I've looked thoroughly. There really is no moss.",
        `*She laughs, helpless and bright, the laugh the Sanctuary will be gossiping about by supper.* “Then keep looking,” *she murmurs, and pulls you down into the green, and the bamboo whispers and hides you both.*`,
        "I laughed. Out loud, in the grove. They'll have heard it at the spring gate. Good.", { affection: 3, awe: 1 }),
      fade("villain", "‘Live loudly. Starting here.’", "Live loudly, Matron. Starting here.",
        `*Something fierce comes into her face.* “Loudly,” *she agrees,* *and she isn't quiet, not for a long time, and the bamboo, which keeps every secret, keeps none of that one.*`,
        "Loudly. He held me to the letter. I held nothing back. The aunties will need smelling salts.", { affection: 3, corruption: 1 })
    )
  ),

  life(
    "xuanji_life03",
    "The Song Clan Comes Calling",
    { recruited: false, afterTalk: "xuanji_life02", restHours: 40 },
    "Song Heng's younger brother came to the Sunken Spring to reclaim his family's groves, and to tell his brother's widow what he thought of her new husband.",
    S(
      `*The Sunken Spring Pavilion. A grey-bearded man in old-fashioned formation-master robes kneels stiffly before Xuan Ji, flanked by six Song nephews. She has poured him tea. He hasn't touched it.* “Song Ji,” *she murmurs to you.* “Song Heng's younger brother. He didn't come to the execution. He didn't come to the funeral.” *Mm.* “He's come now.”`,
      o("noble", "Bow to him as her late husband's kin", "Bow to Song Ji as family, the courteous way.",
        `*Song Ji's eyes flick to you, startled, then away.* “The villain of Cloudpeak bows nicely,” *he says stiffly.* *Xuan Ji sips.* “He does everything nicely, brother-in-law. It's very irritating. Drink your tea.”`,
        "He bowed to the man who didn't come. I couldn't have. He did it for me.", { trust: 2, affection: 1 }),
      o("villain", "Stand behind her chair and say nothing", "Stand behind her chair, hand on its back, and let your silence speak.",
        `*The nephews shift uneasily. Song Ji's hand tightens on his knee.* *Xuan Ji doesn't look round, but she leans back very slightly, until her shoulder touches your hand.* “Mm. You were saying, brother-in-law?”`,
        "He stood behind me like a wall. Song Ji noticed. The nephews noticed. I enjoyed being noticed.", { awe: 2, affection: 1 }),
      o("charm", "Ask whether he'll be staying for lunch", "Will the Song clan be staying for lunch? I'm told the Matron's peaches are excellent.",
        `*A nephew snorts and is elbowed.* *Song Ji turns red.* *Xuan Ji's mouth twitches.* “They might stay, young man. They haven't said what they came for yet.” *She looks at Song Ji.* “Have you?”`,
        "He made a nephew laugh. The ice cracked. Song Ji hated it. I loved it.", { affection: 2, awe: 1 })
    ),
    S(
      `*Song Ji finally speaks.* “The groves are Song arrays. Planted by a Song.” *His voice is stiff with rehearsal.* “And my brother's widow has married the man the whole Alliance calls a demon. Within three years.” *His voice cracks.* “The groves should come home to the clan. You've no right to them any more, sister-in-law. You've forgotten him.”`,
      o("noble", "She cleared his name. You didn't come", "She cleared his name before the Alliance, in public. You didn't come to his funeral.",
        `*Song Ji goes white.* *Xuan Ji sets her cup down very gently.* “That's enough, young man.” *But she doesn't sound angry.* *She looks at Song Ji.* “He's right, Ji. You didn't come. I stood at the spring gate alone.” *Quietly:* “I know why. You were afraid. So was I. I stood anyway.”`,
        "He said it so I didn't have to. Then I said it anyway. Better from my mouth. He knew that.", { trust: 3, affection: 1 }, { req: { flag: "song_heng_cleared" } }),
      o("intimate", "Let her answer. Hold her hand under the table", "Say nothing. Find her hand beneath the low table, and hold it.",
        `*Her fingers close on yours, hard.* *Then she speaks, very evenly.* “I loved your brother for a hundred and forty years, Ji. He told me, in a letter you've never read, to live loudly.” *She lifts her chin.* “I'm doing what my husband asked. You're doing what you think he'd want. Only one of us has his handwriting.”`,
        "He held my hand. I said everything. I didn't shake until afterwards.", { affection: 3, trust: 2 }),
      o("villain", "Remind him whose arrays protect the groves now", "The groves are warded by Xiu Yin's flute and Cloudpeak's banners now. Ask who'd protect them under you.",
        `*Song Ji's jaw works.* “The Alliance would…” *He stops. He hears it.* *Xuan Ji pours him a fresh cup.* “The Alliance executed your brother, Ji. Mm. Drink. You've had a long road and a bad argument.”`,
        "He frightened Ji with the truth. I poured the tea to soften it. We work well, he and I.", { awe: 2, trust: 1 })
    ),
    S(
      `*Song Ji has finally drunk his tea. He stares at the empty cup.* “Show me the letter.” *Xuan Ji takes it from her sleeve and hands it to him. He reads it three times. His shoulders shake.* *When he's composed himself, Xuan Ji looks at you.* “The groves, young man. I could give the clan the eastern groves, where Song Heng was born. Or I could tell them to go home, and keep every stalk his hands planted.” *Mm.* “I've given things away all my life. You know that better than anyone.”`,
      o("noble", "Share them. Let his blood tend his groves too", "Give the clan the eastern grove, with Xiu Yin to teach them his paths. He'd want both families there.",
        `*Song Ji looks up, stunned.* *Xuan Ji nods slowly.* “The eastern grove. And Xiu Yin will teach the nephews his paths, and they'll learn them properly, not the way you did, Ji.” *She smiles, a little.* “Come for the Lantern Festival. Bring wine. He always drank too much of yours.”`,
        "Shared. Not given away: shared. There's a difference. He taught me the difference with the Spring Heart.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "xuanji_life_song_clan_welcomed" }),
      o("intimate", "Keep them. Every stalk. You've given enough", "Keep them. Every stalk. You've given away enough in two hundred years.",
        `*She closes her eyes for a moment.* “Every stalk.” *She turns to Song Ji.* “The groves stay, Ji. You may walk them whenever you like. You may not have them.” *Song Ji stands, bows stiffly, and leaves.* *At the door he pauses.* “…He'd have said the same,” *he mutters, and goes.*`,
        "Kept them. I didn't apologise. I didn't explain. I just said no, to family. That's the hardest no there is.", { affection: 3, trust: 1 }, { setFlag: "xuanji_life_song_clan_refused" }),
      o("villain", "Lease them, at a Song clan's price", "Lease them the eastern grove. At a fair price, paid in Song formation-masters for Cloudpeak.",
        `*Song Ji opens his mouth to protest. Xuan Ji raises one finger, and he closes it.* “Three formation-masters a generation,” *she says pleasantly,* “to work under Xiu Yin at Cloudpeak. In exchange, the eastern grove.” *Mm.* “Your clan gets its roots back. My husband's art gets a future. And you, Ji, get to visit his widow's new husband every year.” *She smiles.* “Drink to it.”`,
        "A lease. With interest. He taught me to give with strings. I'm finding I like strings.", { awe: 2, trust: 1 }, { setFlag: "xuanji_life_song_clan_welcomed" })
    )
  ),

  life(
    "xuanji_life04",
    "The Young Ones",
    { recruited: false, afterTalk: "xuanji_life03", restHours: 30, minChapter: 7 },
    "In the Inner Pavilion, the young women had begun calling Xuan Ji 'Auntie'. She decided what she wanted to be to them.",
    S(
      `*The Crimson-Jade Inner Pavilion's courtyard. Ye Wan'er lounges on the balustrade, Dugu Xue is sharpening a sword on the edge of the ornamental pond, and someone has left a basket of lotus seeds beside Xuan Ji's cushion with a note: 'For Auntie's joints.'* *Xuan Ji reads the note, folds it, and pours.* “Mm. Sit with me, young man.” *Pleasantly:* “I'm going to need a witness.”`,
      o("charm", "Ask who left the basket", "Who do I thank for the thoughtful basket?",
        `*Ye Wan'er waves languidly from the balustrade.* “Me. I'm devoted to my elders.” *Xuan Ji sips.* “Wan'er, darling, I've buried men who were cleverer than you and less rude.” *Wan'er, delighted:* “Oh, I like her.”`,
        "The crimson girl wants a fight. I've drunk tea with patriarchs who wanted fights. I win those by finishing the pot.", { affection: 2, awe: 1 }),
      o("noble", "Tell them she outranks most sect elders", "Remind the courtyard, mildly, that the Matron outranks most sect elders in the provinces.",
        `*The courtyard goes quiet.* *Xuan Ji sets her cup down with a small click.* “Mm. That was gallant, and quite unnecessary.” *Lower, only for you:* “Never defend me in front of them again. It makes me look like I need it.” *Then, pouring:* “But thank you.”`,
        "He defended me. I scolded him. Both were correct. He'll learn which one I meant.", { trust: 2, affection: 1 }),
      o("villain", "Say nothing. Watch how she handles them", "Say nothing. Drink, and watch how she handles them.",
        `*She notices you watching and seems pleased by it.* *She pours a third cup and holds it out, without looking, toward the pond.* “Dugu Xue. You're sharpening that blade at the wrong angle. Come and drink, and I'll tell you how my husband's guards did it.” *After a long, suspicious pause, Dugu Xue comes.*`,
        "He let me handle it. He wanted to see how. Song Heng used to watch me like that at Alliance banquets.", { awe: 2, trust: 1 })
    ),
    S(
      `*Evening, the two of you alone. She's quieter.* “They're not cruel. They're young.” *She turns her cup.* “Wan'er will be beautiful for a thousand years. Dugu Xue will be sharp for a thousand. And I am a Nascent Soul spring-keeper of two hundred and thirty, who has perhaps two hundred left, if I'm careful and nothing falls on me.” *Mm.* “I'm not jealous of their faces, young man. I'm jealous of their time with you.”`,
      o("intimate", "Tell her you'll find her more time", "Then I'll find you more time. That's a promise, not a comfort.",
        `*She lets the silence steep, as she lets tea steep, exactly as long as it needs.* “A promise.” *Mm.* “Song Heng promised me things too. He kept most of them.” *She sets her cup down.* “I won't hold you to it. I'll just watch, the way I watch tea steep. It'll tell me when it's ready.”`,
        "He promised me years. Men don't promise widows years. I'm going to let myself hope. Slowly.", { affection: 3, trust: 2 }),
      o("noble", "Two hundred years of you outweighs a thousand", "Two hundred years of you outweighs a thousand of anyone else.",
        `*She laughs softly.* “That's a young man's arithmetic.” *But she leans against your shoulder.* “I'll accept it. I've had very little flattery that was also arithmetic.”`,
        "Bad arithmetic. Lovely arithmetic. I'm too old to argue with either.", { affection: 2, trust: 1 }),
      o("charm", "Point out she's already outlasted three rivals", "You've buried three rivals and two generations of friends. I'd bet on you over Wan'er.",
        `*She chokes on her tea.* “Young man.” *She wipes her lips, eyes dancing.* “That's the most morbid compliment I've ever received.” *Mm.* “It's also true. I'm very durable. I intend to dance at that crimson girl's thousandth birthday.”`,
        "He bet on me against the young ones. Morbid. Correct. I'll dance at all their birthdays.", { affection: 3 })
    ),
    S(
      `*She pours the last of the pot.* “Liu Qing came to me this afternoon. And Su Tang, separately. They say the Pavilion needs someone to settle quarrels before they reach you. Someone who's seen every quarrel twice.” *She lifts her eyes.* “They want an elder. A matron, in fact as well as name.” *Mm.* “Or I could keep my springs and my distance and let them sort themselves out. What would you like your old scandal to be, in your own house?”`,
      o("noble", "Their elder. They need someone who pours first", "Be their elder. The Pavilion needs someone who pours tea before anyone draws a sword.",
        `*She nods slowly.* “Tea before swords.” *She looks out at the dark courtyard.* “Very well. Every tenth day, the Pavilion drinks with me, and quarrels are settled before the second cup.” *Dry:* “Wan'er will be first. She'll enjoy it far too much.”`,
        "Matron of his house. Two hundred years of training for exactly this, and I thought I was retiring.", { trust: 3, affection: 1 }, { setFlag: "xuanji_life_pavilion_elder" }),
      o("villain", "Their elder, and you'll know every secret first", "Take it. Every quarrel crosses your teapot first, and every secret with it.",
        `*Her smile is very slow.* “Every secret.” *Mm.* “You want an old woman's ears in your own house.” *She considers.* “I've been the Alliance's medicine chest and its confessor for two centuries. They told me everything over tea.” *She pours.* “They'll tell me everything here, too. I'll tell you what you need.”`,
        "He wants my teapot as a listening post. It always was one. Forty years of envoys drank from it and pretended otherwise. He drank, and said so.", { awe: 2, trust: 1 }, { setFlag: "xuanji_life_pavilion_elder" }),
      o("intimate", "Keep your distance. Be mine, not theirs", "Keep your springs and your distance. You've raised enough children. Be mine.",
        `*She lets the silence steep.* “Mine.” *She says it as if tasting a new tea.* “I've never been anyone's but the springs'.” *She sets the pot down.* “Very well. Let them squabble. I'll sit at the back, as widows do.” *Mm.* “Only I'll be sitting in your lap.”`,
        "Let them sort themselves out. For once, I'm not anyone's elder. I'm just his.", { affection: 4 }, { setFlag: "xuanji_life_pavilion_apart" })
    )
  ),

  life(
    "xuanji_life05",
    "A Light That Drew",
    { recruited: false, afterTalk: "xuanji_life04", restHours: 36, minChapter: 9 },
    "After the eclipse, Xiu Yin told her grandmother what was in the ghost bride's lantern. Xuan Ji came to you that night with two cups and no tea.",
    S(
      `*Midnight. Xuan Ji sits at the spring's edge with two empty cups and no pot. You've never seen her without tea.* “Xiu Yin came to me.” *Her voice is perfectly calm.* “She told me there was a light in the ghost bride's lantern that drew. Arrays, in the dark. Correcting other people's lines.” *Mm.* “For three years, while I couldn't open his letter, he was in a lantern in the Velvet Abyss, drawing.” *She turns one empty cup in her hands.* “I don't know what to pour, young man.”`,
      o("intimate", "Sit beside her. Fill both cups with spring water", "Sit beside her, dip both cups into the warm spring, and hand her one.",
        `*She stares at the water in the cup.* “Spring water.” *A long breath.* “That's what we gave guests who came to us grieving. No leaves. Nothing to taste. Just warmth.” *She drinks.* “I'd forgotten I taught you that.”`,
        "He gave me grief-water. My own custom, from his hands. I'll be able to talk now.", { affection: 3, trust: 2 }),
      o("noble", "Tell her what you saw in the Abyss", "Tell her plainly what you saw in the Velvet Abyss: the lantern, the lights, the one that drew.",
        `*She listens without interrupting, as she listens to petitioners.* *When you finish, she nods slowly.* “Correcting Mu Qingyang's array. Even then.” *Mm.* “He never could leave a line alone.” *Her voice catches on the last word, very slightly.*`,
        "He told me everything, plainly. I needed plain. Xiu Yin couldn't, poor child. She cried the whole time.", { trust: 3 }),
      o("charm", "Say he was probably critiquing the lantern's wards", "If I know your husband, he spent three years critiquing the lantern's wards.",
        `*A startled laugh breaks out of her, wet at the edges.* “Oh, he would.” *She wipes her eyes.* “‘Shoddy work, my dear. Four hundred years and they never closed the eastern node.’” *Mm.* “I can hear him.”`,
        "He made me laugh about my husband's ghost. I haven't been able to laugh about Song Heng since the gate.", { affection: 3 })
    ),
    S(
      `*“Mm.” Nothing hurries her.* “Here's what I can't settle.” *She sets the cup down.* “I've married again. I took a lover in his grove at noon. I've been living loudly, as he asked.” *Her hands tighten.* “And all the while, he was there. Awake, in a fashion. Perhaps watching.” *Mm.* “I don't feel guilty, young man. I feel… caught. As if I've been reading a letter over someone's shoulder, and they turned round.”`,
      o("noble", "He told you to live loudly. He meant it", "He wrote 'live loudly' knowing he'd be watching from somewhere. He meant every word.",
        `*She looks at the dark water.* “Knowing.” *Mm.* “He read one line of the Script. Perhaps he read the line after it too, and didn't tell me.” *A slow breath.* “That would be like him. To give me permission in advance, so I'd never have to ask.”`,
        "Permission in advance. Song Heng, you sly old array-drawer. Of course you did.", { trust: 3, affection: 1 }),
      o("intimate", "Ask if she'd rather I stepped back, for a time", "If you need time with his memory, alone, I'll give it. Say the word.",
        `*She turns and looks at you, startled.* “Step back.” *Mm.* “Two hundred years, every man I knew would have demanded I choose.” *She takes your face in her hands.* “No. Stay exactly where you are. I'm learning to hold two things at once. I'll need something to hold.”`,
        "He offered to step back. That's why I'll never need him to. Stay, young man. Stay.", { affection: 4 }),
      o("villain", "The Script used his soul. That's the insult", "Don't feel caught. Feel angry. The Script put your husband in a jar and used him as ink.",
        `*Something hard moves under her calm.* “Used him.” *She sets the cup down with a click.* “Yes.” *Mm.* “I've been sad about Song Heng for three years. I've never once let myself be angry.” *She looks up at the sky.* “I find I'm very angry.”`,
        "Angry. At last. Two hundred years of pouring tea for the people who wrote my life. No more.", { awe: 2, corruption: 1 })
    ),
    S(
      `*She takes a sheet of paper from her sleeve, and a brush, and sets them on the stone between you.* “He wrote me one letter. I'd like to write him one back.” *Mm.* “I don't know where it would go. Xiu Yin tells me the lantern's lights went where you sent them.” *She looks at you.* “Help me with the first line. I've never written to the dead. Only to the living, about the dead.”`,
      o("noble", "'I opened it. I'm living loudly.'", "Start with: 'I opened it. I'm living loudly. Thank you.'",
        `*She writes it, steady.* *Then she keeps writing for a long time, filling the page in her elegant hand, and when she's done she doesn't show you. She folds it, lays it on the warm water, and lets the spring carry it toward the grove.* “Mm.” *She leans her head on your shoulder.* “There. Now he knows.”`,
        "Answered. Three years late. Carried by our spring into his grove. He'll find it. He always found things.", { trust: 3, affection: 2 }, { setFlag: "xuanji_life_answered_him" }),
      o("charm", "‘Your eastern node is still open.’", "Start with: 'Your eastern node is still open. You'll have to come back and close it.'",
        `*She laughs, and the laugh breaks into tears halfway, and she writes it anyway, word for word.* *Then:* 'I married a man who argues with arrays and pours terrible tea. You'd like him.' *She folds it into a little boat and sets it on the spring.* “Mm. That one he'll laugh at.”`,
        "A letter that made me laugh and cry. That's the only kind he ever wrote me. Now I've written one back.", { affection: 3, trust: 1 }, { setFlag: "xuanji_life_answered_him" }),
      o("intimate", "Tell her to write it alone. You'll wait", "Some letters shouldn't have a second hand on them. Write it alone. I'll wait.",
        `*She looks at you as though you were very young, which, to her, you are, then nods.* *You go and sit at the far side of the spring. For an hour she writes, and stops, and writes. Then she burns the letter in the lantern on the stone and watches the smoke go up toward the grove.* *When she comes back to you, she's smiling.* “Mm. That was a private matter between husbands.”`,
        "He let me write to Song Heng alone. Then he waited, like a husband. Both of them, husbands. I'm a very lucky old woman.", { affection: 3, trust: 2 }, { setFlag: "xuanji_life_answered_him" })
    )
  ),

  life(
    "xuanji_life06",
    "Cold Tea",
    { recruited: false, afterTalk: "xuanji_life05", restHours: 30, minChapter: 9 },
    "You drew water from the Spring Heart for the Citadel campaign without asking her. Xuan Ji served you cold tea, which in the Sanctuary is a declaration of war.",
    S(
      `*You return from the stair to the Upper Realm to find her spring arranged exactly as always: two cups, cushions, the pot. She pours for you with perfect grace.* *The tea is stone cold.* *Xuan Ji sips her own (which steams) and says pleasantly,* “Welcome home, young man. You look tired. Drink.”`,
      o("noble", "Drink it. All of it. Then ask what you did", "Drink the cold tea to the last drop, set the cup down, and ask what you did.",
        `*She watches you drink it, every drop, without expression.* “Mm. You drank it.” *She sets her cup down.* “Most men in the Sanctuary would have thrown it.” *Her voice stays soft.* “You drew from the Spring Heart. Nine cartloads, for the Citadel campaign. Lu told me. You didn't.”`,
        "He drank the insult. All of it. I'm still angry. I'm less angry. Annoying.", { trust: 2 }),
      o("villain", "Push the cup back across the table", "Push the cup back across the table, untouched.",
        `*She looks at the cup, then at you.* “Mm.” *She doesn't move it.* “Nine cartloads from the Spring Heart. For a war in the clouds. Taken while I was asleep.” *Her voice is perfectly pleasant.* “The Spring Heart I refused a hero. The one I kept, for the first time in my life. You drew it like well water.”`,
        "He pushed it back. Fine. I'd rather have the fight than the silence. I've had enough silence for a husband.", { awe: 1, affection: -1 }),
      o("charm", "Ask if the cold tea is a new Sanctuary delicacy", "Is cold tea some new delicacy in the Sanctuary?",
        `“Very old, actually.” *Not a flicker.* “We serve it to people who've robbed us.” *She sips her hot tea.* “Usually tax collectors. Occasionally the Alliance.” *Mm.* “Never, until today, a husband.”`,
        "He joked. I didn't laugh. That's the first time I haven't. He noticed.", { affection: -1, awe: 1 })
    ),
    S(
      `*She sets her cup down and, for the first time since you've known her, doesn't pour another.* “I know why you did it. The Citadel campaign. The wounded. Gu Wen needed the water for his field kits. You were right to take it.” *Her hands are folded very tightly in her lap.* “That's not what I'm angry about, young man. I've been the one who gives for two hundred years. I learned to say no. And then you didn't ask.” *Mm.* “You made me give again without the chance to say yes.”`,
      o("noble", "Apologise. You should have asked", "You're right. I should have asked. I'm sorry, Ji.",
        `*She closes her eyes at the name.* “Ji.” *Mm.* “You've never called me that.” *A long breath.* “I'd have said yes, you know. I'd have said yes in a heartbeat. That's what makes it so maddening.” *She opens her eyes.* “Thank you for saying sorry plainly. Song Heng never managed it without a poem.”`,
        "He said sorry and my name in the same breath. Everything I was holding went out of my hands.", { trust: 3, affection: 2 }),
      o("villain", "A Sovereign at war doesn't wait for leave", "There was a war, Matron. A Sovereign doesn't wait at the spring gate for permission.",
        `*She nods slowly.* “No. He doesn't.” *She stands, and smooths her robe.* “And a spring-keeper doesn't stay married to a man who takes from her springs like a tax collector.” *She doesn't leave. She stands there.* *Very quietly:* “That's not true. I would. That's what frightens me.”`,
        "I threatened to leave. I couldn't even finish the threat. He'll know that. I hate that he'll know.", { awe: 1, affection: -1, trust: -1 }),
      o("intimate", "Take her hands and unfold them", "Reach across, take her tightly folded hands, and gently unfold them.",
        `*She lets you, finger by finger.* “Mm.” *Her palms are marked where her nails dug in.* “Two hundred years I've kept my hands folded in my lap at every grievance.” *She looks at the marks.* “I'm out of practice at being angry with someone I love. I've only ever been angry at people I didn't.”`,
        "He unfolded my hands. Saw the marks. Didn't say anything about them. Just held them.", { affection: 3, trust: 1 })
    ),
    S(
      `*She looks at the pot between you, then at you.* “So. How do we make this up, young man?” *A faint, dangerous glint returns to her eyes.* “In the Sanctuary, a quarrel ends when someone pours the other a fresh, hot cup. But I'm told there are other customs elsewhere.” *Mm.* “I'm curious which kind you'll choose.”`,
      o("noble", "Swear to ask her first. Always", "Pour her a fresh, hot cup, and swear: the Spring Heart is yours, and I ask first. Always.",
        `*She takes the cup in both hands.* “Always.” *She drinks.* “Mm. Too strong.” *She drinks again.* “Very well. The quarrel's over.” *She sets the cup down.* “And so you know, young man: if you'd asked, I'd have given you twenty cartloads.”`,
        "Ask first. Always. He swore it over tea. In the Sanctuary that's binding until the springs run dry.", { trust: 3, affection: 2 }, { setFlag: "xuanji_life_ask_first" }),
      fade("intimate", "Make it up the other way. In the spring", "Skip the tea. Take her hand and lead her down into the warm spring, robes and all.",
        `*She gasps as the water takes the hem of her robe.* “Young man…” *You kiss her, and she stops arguing.* *Later, against your shoulder, voice low and unsteady:* “Mm. That's a custom from elsewhere, is it.” *Her fingers tighten in your wet collar.* “Ask first next time.” *A breath.* “Not about this.”`,
        "Made up in the spring. Wet silk and too much steam. I'll still make him swear tomorrow. Tonight he's forgiven.", { affection: 4 }, { setFlag: "xuanji_life_ask_first" }),
      o("charm", "Serve her a cup of cold tea, very solemnly", "Pour her a cup of cold tea, with great ceremony. Now we're even.",
        `*She stares at the cup.* *Then she laughs, outraged, helpless.* “You impossible man.” *She drinks it, every drop, eyes on yours.* “Mm. Even.” *She sets it down.* “The Spring Heart is mine. You ask. And if you ever serve me cold tea again, you'll sleep in Gu Wen's clinic.”`,
        "He served me cold tea back. I laughed. War over. He'll ask next time. I'll make sure.", { affection: 3, awe: 1 }, { setFlag: "xuanji_life_ask_first" })
    )
  ),

  life(
    "xuanji_life07",
    "The Patriarch's Cup",
    { recruited: false, afterTalk: "xuanji_life06", restHours: 36, minChapter: 10, notFlag: ["cang_released", "cang_devoured"] },
    "Xuan Ji asked to meet Patriarch Cang, whose seal was on her husband's verdict. She brought her own teapot to the Citadel.",
    S(
      `*The Upper Citadel, after the hall of stopped clocks. Xuan Ji has come up the thousand steps in her emerald robe with her own teapot wrapped in silk under one arm, refusing every offer to carry it.* “Mm. I'd like to see him, young man. The Patriarch.” *Her voice is mild.* “Judge Pei confessed it. Song Heng's verdict was written before the trial, on paper with the Upper Tribunal's seal.” *She shifts the teapot.* “I've never served tea to the man who killed my husband. I'd like to.”`,
      o("noble", "Ask what she wants from him", "What do you want from him, Ji? An apology? A reason?",
        `*She considers it on the next step.* “Not an apology. Apologies are cheap above the clouds.” *Mm.* “I want to watch him drink. People tell the truth over my tea. I want to see what his truth looks like.”`,
        "He asked what I wanted. I didn't know until I said it. Watch him drink.", { trust: 3 }),
      o("villain", "Offer to poison the tea for her", "If you want, the tea can be the last thing he ever drinks.",
        `*She stops on the stair and looks at you with real affection.* “That's very sweet, young man.” *She walks on.* “No. My tea is for the living. I've never poisoned a cup in my life, and I won't start with a man who'd enjoy the drama.” *She lets it steep.* “But I'm touched you offered.”`,
        "He offered to poison the Patriarch for me. Romantic. Absurd. I almost said yes.", { affection: 2, awe: 2 }),
      o("charm", "Offer to carry the teapot. Again", "Let me carry the teapot. I'm told I'm very reliable.",
        `“You'll swing it.” *She keeps hold.* “You walk like a man who's about to fight someone.” *Mm.* “I've carried this pot to every hard conversation of my life, young man. Funerals, tribunals, Alliance banquets.” *She pats it.* “It's never been to Heaven. It deserves the view.”`,
        "He wanted to carry my pot. Nobody carries my pot. He'll learn. He never does.", { affection: 3 })
    ),
    S(
      `*Whether Patriarch Cang still keeps his seat at your word or walked down the stair a mortal, he is still able to sit at a table. Xuan Ji sits across from him, unwraps her pot, and pours. He looks at the tea for a long time.* *She says, pleasantly,* “Bamboo Sanctuary leaf. My husband's favourite. Song Heng. You signed his death on paper before his trial.” *Cang's hand trembles. He drinks.* “I signed ten thousand of those,” *he says.* “I don't remember his.”`,
      o("noble", "Tell Cang her husband's name, slowly", "Tell him the name again, slowly, so he'll remember this one.",
        `*Cang looks at you, then at her.* “Song Heng,” *he repeats.* “Bamboo Formation Patriarch.” *Xuan Ji nods.* “He read one line of your Script. You killed him for it.” *Mm.* “Now you'll remember. That's all I came for.”`,
        "One name out of ten thousand. He'll carry it now. That's the only weight I could add.", { trust: 2, affection: 2 }),
      o("villain", "Remind Cang what he is now", "Remind him, quietly, what he is now, and whose mercy he lives on.",
        `*Cang's eyes go to the floor.* *Xuan Ji watches him, unmoved.* “Mm. You live at my husband's pleasure, Patriarch.” *She pours him a second cup.* “Drink it. All of it. Then I'll decide whether you're worth a third.”`,
        "He showed me the leash. I didn't pull it. I poured. That was crueller.", { awe: 3, corruption: 1 }),
      o("intimate", "Hold her hand under the table, again", "Find her hand under the Patriarch's table and hold it, like at the Song clan's visit.",
        `*Her fingers grip yours, hard and steady.* *She keeps her voice mild.* “Ten thousand.” *Mm.* “Then I'll tell you about one of them, Patriarch. So you know what you signed away.” *And she does: Song Heng gulping tea, Song Heng and his arrays, a hundred and forty years. Cang listens to all of it.*`,
        "I told the Patriarch about my husband for an hour while holding my husband's hand. Both of them. It was right.", { affection: 3, trust: 2 })
    ),
    S(
      `*On the Citadel wall afterwards, with the clouds far below.* “He wept, at the end,” *she says.* “Did you see? I told him about the morning tea, and he wept.” *She rewraps her teapot carefully.* “I thought I'd feel avenged. I feel… finished. Like a long steep.” *Mm.* “What should I have felt, young man?”`,
      o("noble", "Finished is the best thing to feel", "Finished is the best thing anyone can feel after something like that.",
        `*She nods slowly.* “Finished.” *She tucks the pot under her arm.* “Then I'll go home and pour the first cup of the rest of my life.” *Mm.* “You'll pour it, actually. That's the arrangement.”`,
        "Finished. Not avenged. Better than avenged. I can go home light.", { trust: 3, affection: 1 }, { req: { flag: "cang_released" } }),
      o("villain", "Feel what you like. He paid, in full", "Feel what you like. He paid for every name, in full.",
        `*She looks down at the clouds.* “In full.” *Mm.* “You took his years back from him.” *A pause.* “Song Heng would say that's not justice, that's accounting.” *She smiles faintly.* “I'm a spring-keeper. I've always liked a good ledger.”`,
        "Accounting. He did the accounts. I poured. Between us, it balanced.", { awe: 2 }, { req: { flag: "cang_devoured" } }),
      o("charm", "He'll be pouring your tea in the Citadel forever", "The Tribunal answers to me now. He'll pour your tea every time you visit.",
        `*She considers that with great interest.* “The Patriarch of the Upper Tribunal, pouring my tea.” *Mm.* “He'll pour too early. They always do, up here.” *She takes your arm.* “Very well. I'll visit often. I'll complain every time.”`,
        "Cang pours my tea now. That's a scandal even the Sanctuary aunties couldn't invent.", { affection: 2, awe: 1 }, { req: { flag: "cang_kept" } }),
      o("intimate", "Feel whatever's true. I'll stand here", "Feel whatever is true. I'll stand here as long as it takes.",
        `*She leans against you on the wall.* *It takes a long time. The clouds move, and the light changes, and she says nothing, and then she says,* “Mm. There. That's gone now.” *She straightens.* “Thank you for not telling me what it was.”`,
        "He waited while I felt it. He never named it. Neither will I.", { affection: 3, trust: 1 }),
      o("noble", "Avenged isn't a feeling. It's a full cup", "Avenged isn't a feeling, Ji. It's just a cup, finally full.",
        `*She smiles slowly.* “A full cup.” *Mm.* “Young man, you've been listening to my metaphors for too long.” *She takes your arm.* “Take me home. I'm tired of Heaven. The tea's terrible.”`,
        "He's speaking tea now. I've ruined him. Good.", { affection: 2, trust: 1 })
    )
  ),

  life(
    "xuanji_life08",
    "A Second Spring of Her Own",
    { recruited: false, afterTalk: "xuanji_life07", restHours: 48 },
    "Xuan Ji asked for something she has never asked for in two hundred and thirty years: more of them. Then she came out of seclusion to collect.",
    S(
      `*The spring at dusk. Xuan Ji has a cultivation manual open on her knees, very old, the pages soft with her mother's handwriting.* “Mm. Young man. I'd like to ask you for something.” *She closes it.* “Every spring-keeper of my line has died at around four hundred. Nascent Soul, never further. It was considered unseemly to want more.” *She looks up.* “I want more. I want to see the Soul Transformation realm. I want years. For me. Not for the springs.”`,
      o("noble", "Then take them. What do you need?", "Then you'll have them. Tell me what you need, and it's yours.",
        `*She lets out a breath.* “Seclusion. Forty-nine days. The Spring Heart's water, the deep chamber, and nobody knocking.” *Mm.* “And somebody at the door I trust not to knock.” *She looks at you.* “You knock constantly.”`,
        "He said yes before I'd finished. I've given two hundred years of yeses. I'd forgotten what receiving one felt like.", { trust: 3, affection: 2 }),
      o("intimate", "Tell her you've wanted this since the Pavilion", "I've wanted to hear you say that since you told me you were jealous of their time.",
        `*She looks down at the manual.* “You remembered.” *Mm.* “I said it as a joke.” *A pause.* “It wasn't a joke.” *She lays her hand on yours.* “I want the long time with you, young man. I'm done being sensible about it.”`,
        "He remembered the jealousy and turned it into a wish. I'll make the wish true. I'm stubborn enough.", { affection: 4 }),
      o("villain", "I have Heaven's stolen fortune. Take some", "Heaven's heroes left a great deal of luck behind. I can redirect some of it into you.",
        `*Her eyebrows rise slowly.* “Stolen fortune.” *Mm.* “Song Heng was executed for reading one line. You'd pour a Son of Destiny's luck into an old widow's meridians.” *She looks very interested.* “That's either the worst idea anyone's ever had, or the most romantic.”`,
        "He'd feed me a hero's fortune. Monstrous. Generous. I'm considering it, which says a great deal about what I've become.", { awe: 2, affection: 1, corruption: 1 })
    ),
    S(
      `*She sets the manual aside.* “I'll tell you which road frightens me.” *She pours, finally.* “If I do it alone, the old way, I may fail. Spring-keepers have died in seclusion before, quietly, of 'old wounds'.” *She smiles a little at the phrase.* “That was my line in the Script, wasn't it. The kindly matron who dies gently.” *Mm.* “If I take your gift, I won't fail. But it won't be mine.”`,
      o("noble", "Earn it yourself. I'll guard the door", "Earn it yourself, the old way. I'll sit outside the door for all forty-nine days.",
        `*She regards you with the amused patience of a woman who has buried better liars.* “All forty-nine.” *Mm.* “You'll be bored by the third.” *She sips.* “Bring a book. Bring Gu Wen, for when you get a cramp. Bring Yao Ling to sing at the door.” *Softer:* “Bring yourself. That's the only part I need.”`,
        "He'll sit outside my door for seven weeks. Song Heng never sat still for seven minutes.", { trust: 3, affection: 2 }, { setFlag: "xuanji_life_years_earned" }),
      o("villain", "Take the gift. Defy the line twice over", "Take the gift. Refuse your scripted death with a hero's own luck. That's twice the defiance.",
        `*A slow, wicked smile.* “Twice the defiance.” *Mm.* “The Script writes me a gentle death, and I live on the fortune of the hero it wrote me to die for.” *She sets down her cup.* “Yes. I like the shape of that very much. It's the most scandalous thing I've ever done.” *A pause.* “Second most.”`,
        "A hero's fortune in my meridians. My mother would faint. I'd pour her tea while she did.", { awe: 3, corruption: 2 }, { setFlag: "xuanji_life_years_gifted" }),
      o("charm", "Do both. My luck, your work", "Do both. A little of my luck as a safety rope, and the work all yours.",
        `*She considers it like a blend.* “A safety rope.” *Mm.* “You don't trust me to do it alone.” *Before you can answer:* “Good. I don't either.” *She smiles.* “My work. Your rope. If I use it, I'll never tell you.”`,
        "A rope I'll never admit to using. He knew I'd want it that way. He always knows how I'd want things.", { affection: 3, trust: 1 }, { setFlag: "xuanji_life_years_earned" })
    ),
    S(
      `*Forty-nine days later. The seclusion chamber's door slides open at dawn, and steam rolls out like a living thing. Xuan Ji steps through it barefoot, hair loose to her waist, skin luminous with new qi, looking not one day younger and somehow entirely new.* “Mm.” *She stretches, slow, every line of her body humming with power.* “Soul Transformation.” *Her eyes find you, still sitting by the door.* “I feel like a girl of two hundred.” *A dangerous smile.* “Come here, young man. I have forty-nine days to make up for.”`,
      fade("intimate", "Rise and let her take you back inside", "Stand, take her hands, and let her lead you back into the steam.",
        `*She pulls you through the doorway, and the door slides shut behind you.* “New realm,” *she murmurs against your mouth, her fingers already at your sash.* “New body, more or less. I'd like to learn it.” *Her qi rolls over you like warm water.* “Slowly. Then not slowly at all.”`,
        "New realm. New years. First thing I did with them was drag him into the chamber. Correct priorities.", { affection: 4 }),
      fade("charm", "Tell her you've been very patient", "I've been very patient, Matron. Forty-nine days. I'd like my reward.",
        `“Patient.” *She laughs, a new brightness in it.* “You knocked on day three, day seventeen and day thirty-one.” *She hooks one finger in your collar.* “I heard every one.” *She pulls.* “You'll be punished for each. Thoroughly.”`,
        "He knocked three times. I counted. I'll collect, one at a time, in order.", { affection: 3, awe: 1 }),
      fade("villain", "Tell her to show you what she's become", "Show me what you've become, Ji. All of it.",
        `*Her eyes darken with new power and old appetite.* “All of it.” *The steam thickens around you both, warm and heavy with her qi, until the chamber walls vanish.* “Mm. You asked.” *Her voice is low and certain.* “Don't make me ask twice.”`,
        "He wanted all of it. I gave it. Two hundred and thirty years of patience and a new realm. He'll need Gu Wen.", { affection: 3, corruption: 1 })
    )
  ),

  life(
    "xuanji_life09",
    "The Guest Who Asked Again",
    { recruited: false, afterTalk: "xuanji_life08", restHours: 40, minChapter: 11 },
    "During the Echo War, the Script sent a perfect Mu Qingyang to Xuan Ji's spring to ask for the Spring Heart one last time. She had an answer ready.",
    S(
      `*Word reaches you at the front of the Echo War: one of the Echoes has broken away from the battle at the wound and gone south. To the Bamboo Sanctuary.* *By the time you arrive at the Sunken Spring, it is already there: Mu Qingyang, perfected, cauldron humming like a hymn, bowing to Xuan Ji with shining eyes, exactly as the Script first wrote the scene.* *Xuan Ji sits at her table with two cups. She glances at you.* “Mm. Sit, young man. We have a guest.”`,
      o("noble", "Sit beside her, as you did the first time", "Sit beside her, exactly as you did the first time she said no.",
        `*She pours your cup first, then the Echo's.* *The Echo doesn't drink. Echoes don't. It bows again.* “Matron. The Spring Heart, for the Sanctuary's future.” *Xuan Ji sips.* “Mm. I heard you the first time. Years ago.”`,
        "Beside me, again. The same place. He knew. Everything the Script wrote, he's sat beside me and unwritten.", { trust: 3, affection: 1 }),
      o("villain", "Stand behind the Echo, sword drawn", "Stand behind the Echo with your sword drawn and wait for her word.",
        `*The Echo doesn't turn. It isn't written to notice you.* *Xuan Ji raises one finger, very slightly: wait.* “Not yet, young man. He's a guest.” *Mm.* “I've never refused anyone at my table violence-first. I won't start with a copy.”`,
        "He drew his sword behind the guest and waited for my finger. A wolf at my tea table, obedient. I like it.", { awe: 2, trust: 1 }),
      o("charm", "Ask the Echo how it takes its tea", "Ask the Echo, very politely, how it takes its tea.",
        `*The Echo's perfect face flickers; there's no line in its script for that.* “I…” *It bows.* “The Spring Heart, Matron.” *Xuan Ji, delighted:* “He doesn't know how he takes his tea, young man. The real one took it with too much honey.” *Mm.* “Poor thing.”`,
        "He found the gap in the Echo with one question. Song Heng would have loved him.", { affection: 3 })
    ),
    S(
      `*The Echo bows a third time. The cauldron's hum deepens, and the spring's water begins to tremble and run toward it. Its voice is beautiful.* “Matron. You have always given. It is your nature. Give, and rest. Your old wounds…” *Xuan Ji sets down her cup.* “I don't have old wounds,” *she says.* “I have a very young husband and a new realm.” *She turns to you.* “Young man. Should I give the Script its line? Just to see its face?”`,
      o("noble", "No. Tell it what you told the real one", "No. Pour it a cup, and say no, pleasantly. Exactly as before.",
        `*She pours.* “No,” *she says pleasantly.* *The Echo waits for her to soften. She doesn't.* *It bows a fourth time, a bow the Script never wrote, and something in its perfect face starts to crack.* “Mm. That's the thing about my no, dear. It doesn't come in copies.”`,
        "No, again. Pleasantly, again. The Script ran out of bows before I ran out of tea.", { trust: 3, affection: 2 }),
      o("intimate", "Say: it's yours to keep. It always was", "It's yours. You kept it. Nobody gets it now, not even the Script.",
        `*She smiles.* “Kept.” *She stands, and puts one hand flat on the stone where the Spring Heart beats below.* “This is mine,” *she tells the Echo.* “I shared it once, with a man I chose. I'll never give it.” *The spring stops trembling. The Echo's cauldron goes quiet.*`,
        "Mine, said aloud to the Script's face. I've been waiting two hundred and thirty years to say it to exactly that face.", { affection: 3, trust: 2 }, { req: { flag: "pact_xuanji" } }),
      o("villain", "Let it reach for it. Then let the spring drown it", "Let it reach for the Spring Heart. Then let the spring take it.",
        `*Her eyes gleam.* “Mm. A trap at a tea table.” *She inclines her head to the Echo.* “Go on, then.” *It reaches for the water, and the Spring Heart, which has known her touch for two hundred years and yours since the pact, rises like a hand and pulls it under. The cauldron sinks last, still humming.* *Xuan Ji sips her tea.* “Rude guest.”`,
        "The spring drowned the Script's hero at my table. I didn't spill a drop. I've never been prouder.", { awe: 3, corruption: 1 }),
      o("charm", "Offer it the cold cauldron from the storehouse", "Offer it the real cauldron, cold in the storehouse. See if it knows the difference.",
        `*Xuan Ji's mouth twitches.* “The old cauldron.” *She sends for it. When the apprentices carry it in, wrapped in silk, the Echo turns toward it like a flower to the sun, and stops, confused, because the cauldron is cold, and so, suddenly, is it.* “Mm.” *She pours.* “Heaven's copy of a hungry thing, meeting the real thing, sated. Fascinating.”`,
        "Two empty vessels facing each other. I thought of it as tea. He thought of it as war. Both worked.", { affection: 2, awe: 2 })
    ),
    S(
      `*The Echo is gone: unmade, drowned, or simply ended for want of a line. Xuan Ji sits for a long time looking at the untouched cup she poured it.* “Mm. Two hundred and thirty years, I never refused a guest.” *She picks up the cup and pours it, carefully, into the spring.* “Now I've refused the same one twice.” *She looks at you.* “Is it wicked of me to be this pleased?”`,
      o("charm", "Wicked would suit you. Try it on", "A little wickedness would suit you. Try it on.",
        `*She laughs.* “At my age?” *Mm.* “Very well. Just this once.” *She pours the last cup (hers) and lifts it, wicked as anything.* “To refusing heroes.” *She drinks.* “Oh, that's delicious.”`,
        "Wicked, for one cup. It tasted better than anything I've brewed in a century.", { affection: 3, awe: 1 }),
      o("noble", "It's not wicked. It's yours", "It's not wicked to be pleased with your own no. It's yours. Enjoy it.",
        `*She smiles slowly.* “Mine.” *Mm.* “Everything's mine lately. My springs, my years, my no.” *She takes your hand.* “My husband.”`,
        "My no. My years. My husband. Two hundred years I owned nothing. Now I'm rich.", { trust: 2, affection: 3 }),
      o("intimate", "Kiss the tea from her lips", "Lean across the table and kiss the taste of tea from her lips.",
        `*She lets you, and kisses back, slow and pleased.* “Mm.” *She draws back just enough to speak.* “Too strong.” *She kisses you again.* “That was a love letter, young man. You know that.”`,
        "Too strong. I said it against his mouth. He knows what it means now. He's the only one who does.", { affection: 4 })
    )
  ),

  life(
    "xuanji_life10",
    "What a Spring-Keeper Leaves",
    { recruited: false, afterTalk: "xuanji_life09", restHours: 48, minChapter: 12 },
    "With the Pen of Heaven settled, Xuan Ji carved one more line into the stone of her spring and asked you what it should say.",
    S(
      `*Spring at the Sunken Spring Pavilion, the first after the Library Beyond the Sky. Over the spring gate, Song Heng's 'Live loudly' has weathered a little. Beside it, Xuan Ji has had a fresh stone set, smooth and blank. She stands before it with a carving chisel in one hand and, of course, a cup of tea in the other.* “Mm. I'd like to leave something, young man.” *She sips.* “Every spring-keeper of my line has left a saying over the gate. My mother's was ‘The water flows out.’” *She looks at the blank stone.* “I'm not sure I agree with her any more.”`,
      o("noble", "Ask what she believes now", "What do you believe now, Ji? After all of it?",
        `*She thinks for a long time, which she rarely does out loud.* “That water flows out. And comes back as rain.” *Mm.* “My mother only knew the first half. She gave everything away and never waited for the rain.” *She smiles.* “I waited. It came.”`,
        "Out, and back as rain. That's my saying. I didn't know until he asked.", { trust: 3, affection: 1 }),
      o("charm", "Suggest ‘Tea first. Judgement second.’", "Carve ‘Tea first, judgement second.’ It's the Sanctuary's real law.",
        `*She laughs.* “Elder Lu would weep with joy.” *She considers it.* “Mm. Too practical. That's a sign for the kitchen.” *She sips.* “I'll put that one on the kitchen.”`,
        "He wants my tea on a stone. I'll put it on the kitchen. Then on the gate, when he's not looking.", { affection: 3 }),
      o("villain", "Carve something that frightens the Alliance", "Carve something that will make every Alliance envoy pause at your gate.",
        `*Her eyes glitter.* “Something like 'The last envoy is still in the spring'?” *Mm.* “Tempting.” *She taps the stone.* “No. The best warning is a widow who looks perfectly happy. They'll never stop wondering why.”`,
        "A happy widow is the most frightening sign there is. He taught me that, without meaning to.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sits on the edge of the spring with her feet in the water, under her mother's weathered line, and waits for you to join her.* “There's a harder question under the easy one.” *She pours you a cup.* “When I go…” *A raised finger.* “I'm not going soon. I've arranged that. But someday. When I go, someone keeps the springs.” *Mm.* “Xiu Yin keeps the bamboo. Elder Lu is ninety. And I've never once trained a spring-keeper of my own. I always thought I'd have time.”`,
      o("noble", "Train one now. A disciple, chosen by you", "Train one now. Choose her yourself. Someone who'll learn to say no.",
        `*She smiles over her cup.* “Someone who'll learn to say no.” *Mm.* “That'll be the first lesson. Before the water, even.” *She looks at the orphans playing at the spring's far edge.* “There's a girl who refuses to share her peaches with anybody. I've been watching her for a month.” *Dry:* “She's perfect.”`,
        "A spring-keeper who says no. The first of a new line. My mother would be appalled.", { trust: 3, affection: 2 }),
      o("intimate", "Tell her she'll keep them a very long time", "You'll keep them a long, long time. I've seen to it. So have you.",
        `*She leans her head against your shoulder.* “Mm. You and your promises.” *A pause.* “You kept that one. The years.” *She laughs softly.* “I'll still train someone. I'm old, not foolish.” *Her hand finds yours.* “But I'll take my time about it. I have time now.”`,
        "Time. He gave me time, or I took it with his help. Either way, I have it.", { affection: 4 }, { req: { flag: "xuanji_life_years_gifted" } }),
      o("intimate", "Tell her she earned every year herself", "You earned every one of those years yourself, behind that door. Spend them slowly.",
        `*She leans her head against your shoulder.* “Mm. Forty-nine days.” *A pause.* “You never knocked after the thirty-first.” *She laughs softly.* “I'll train someone. Eventually. Slowly.” *Her hand finds yours.* “The way I do everything worth doing.”`,
        "Earned. My years. He sat at the door, and I did the work. Both of us. Neither of us alone.", { affection: 4 }, { req: { flag: "xuanji_life_years_earned" } }),
      o("villain", "Let the Spring Heart answer to Cloudpeak after you", "When you go, the Spring Heart answers to Cloudpeak. The pact already joined them.",
        `*She looks at you for a moment.* “Mm. The practical answer.” *She doesn't seem offended.* “One source, two mountains. Song Heng would have drawn it as a single array.” *She sips.* “Very well. Cloudpeak keeps it after me. But a spring-keeper tends it. That's not negotiable.”`,
        "He'd fold my springs into his mountain. They're already folded. I'll insist on the keeper. He'll agree.", { awe: 2, trust: 1 })
    ),
    S(
      `*She stands, takes up the chisel, and sets its point against the blank stone. Then she holds it out to you.* “You carve it, young man. I've had two hundred and thirty years of my own handwriting.” *Mm.* “I'd like the gate to have yours.”`,
      o("noble", "Carve: ‘And comes back as rain.’", "Beneath her mother's line, carve: ‘And comes back as rain.’",
        `*It takes you all afternoon. She sits in the spring, sipping, and corrects your strokes three times.* *When it's done, she reads the two lines together (‘The water flows out. And comes back as rain.’) and doesn't say anything for a long time.* “Mm.” *She touches the new characters.* “Now it's a whole sentence.”`,
        "Mother's line and his, in one sentence. Out and back. That's the whole of my life on a gate.", { trust: 3, affection: 3 }),
      o("intimate", "Carve: ‘She kept something.’", "Carve: ‘Here a spring-keeper kept something for herself.’",
        `*She watches you carve every stroke. When you finish, she reads it twice and laughs, then cries, then laughs again.* “Mm. The aunties will gossip for a century.” *She takes your face in her wet hands.* “Let them. It's the truest thing on any gate in the Nine Provinces.”`,
        "Kept something. Carved on my gate, in his hand, forever. Every keeper after me will read it and wonder what.", { affection: 4, trust: 1 }),
      o("charm", "Carve: ‘Two cups. Both for someone.’", "Carve: ‘Two cups. Both for someone.’",
        `*She folds her hands and waits for the answer to come to her.* “That's what I said, the first morning.” *Mm.* *She watches you carve it, and when you're done she pours two cups, sets one in front of the stone and one in your hand, and keeps none for herself.* “There. Now someone pours for the gate, too.” *She takes your cup back.* “Not you. You pour for me.”`,
        "Two cups, both for someone. My first morning, carved in stone. He remembered every word.", { affection: 3, trust: 2 }, { req: { flag: "xuanji_life_you_pour" } }),
      o("villain", "Carve: ‘Refused a hero. Twice.’", "Carve: ‘Here the spring-keeper refused a hero. Twice.’",
        `*She bursts out laughing.* “Young man.” *She doesn't stop you.* *When it's done she reads it aloud, delighted.* “Mm. Let every Son of Destiny who comes after read that and think very carefully about his manners.” *She sips.* “That's my legacy. A very rude stone.”`,
        "A rude stone. Perfect. The Script will have to walk past it to get to my tea.", { awe: 2, affection: 2 })
    )
  ),
];

// =============================================================================================
// QIN SHUANG — Dao Partner, "Equal Blades". Mornings that start at sabre-point, Bai Ruoxi in her arena, the clan's
// new whetstone, a mountaintop in a storm, silk in the Velvet court, being told to wait, a sabre title, what the
// lightning really was, Haoran's Echo, and the last page of the tally.
// Sets: qinshuang_life_new_tally / _no_tally (01) · _shared_arena / _my_arena (02) · _cousin_taken / _clan_cut (03) ·
// _never_wait (06) · _school / _title_duel (07)
// =============================================================================================

const qinshuang: CompanionTalk[] = [
  life(
    "qinshuang_life01",
    "Dawn, at Sabre-Point",
    { minMilestones: 5, restHours: 24 },
    "Qin Shuang's first morning as your Dao Partner began with a challenge, as everything with her does. It ended with a new notebook.",
    S(
      `*Dawn. Something cold touches your throat. You open your eyes to Qin Shuang sitting cross-legged on the bed in your shirt, the flat of her sabre resting under your chin, the twin-lotus ring glinting on her sword hand.* “Morning.” *She's scarlet.* “I don't know what Dao Partners do in the morning. Nobody told me. So.” *She lifts the blade an inch.* “Spar?”`,
      o("charm", "Yield immediately", "I yield. Completely. What are the terms?",
        `*She stares.* “You can't yield before the fight.” *She thinks about it.* “…That counts. That's one.” *She lowers the sabre, then herself, flopping onto your chest.* “Terms are I win and you make breakfast. Skewers. For breakfast. Don't argue.”`,
        "He yielded in bed. Before the fight. That's cheating. I'm counting it anyway.", { affection: 3 }),
      o("noble", "Take the sabre gently and set it aside", "Take the blade gently by its spine and set it aside. Then ask her what she'd like.",
        `*She lets you. Her hand doesn't know where to go without a hilt; it ends up on your chest.* “What I'd like.” *She glares at the ceiling.* “Don't know. Never got asked that in the morning. In the clan you got up and hit things.” *Quieter:* “…This. I think I'd like this. Don't make it weird.”`,
        "He asked what I want. In the morning. I had nothing to hit. I said 'this'. I'm going to die of embarrassment.", { trust: 2, affection: 2 }),
      o("villain", "Flip her over and take the sabre", "Disarm her in one move and pin her before she's finished the sentence.",
        `*She's on her back with her own sabre across the bedpost before she can blink.* “THAT DOESN'T COUNT. I wasn't ready!” *She's laughing, furious, delighted.* “Again! …After breakfast. Again after breakfast.”`,
        "He pinned me in a bed before I'd finished the sentence. A hundred and seven. Doesn't count. Counts.", { affection: 2, awe: 2 })
    ),
    S(
      `*She sits up, twisting the ring on her finger. It catches on the callus her sabre's left.* “It's on the wrong hand. Sword hand. It'll scratch the hilt.” *She doesn't take it off.* “Ruoxi says Dao Partners wear it on the left. Ying Xue says it doesn't matter. The Queen says…” *She stops.* “The Queen said 'congratulations', very coldly, and gave me a whetstone.” *A pause.* “I think that was a joke.”`,
      o("charm", "That was absolutely a joke", "That was a joke. Leng Shuang made a joke. That's historic.",
        `“I KNOW!” *She grabs your arm.* “I nearly fell over! She's never joked in her life!” *She looks at the ring.* “…I'm keeping the whetstone. On the altar. Next to the ring. It's the funniest thing anyone's ever given me.”`,
        "The Queen joked at me. My partner noticed. Nobody else would have. He notices the Queen.", { affection: 3 }),
      o("noble", "Wear it where it scratches. Let the hilt know", "Wear it on the sword hand. Let every hilt you ever hold know you're married.",
        `*She goes quiet, then very red.* “Every hilt.” *She closes her fist; the ring clicks against her calluses.* “Okay. Sword hand. Forever.” *Mutter:* “That was a good line. Don't do good lines before breakfast.”`,
        "Sword hand. Every hilt knows. He says things like that and I can't fight back.", { trust: 2, affection: 2 }),
      o("intimate", "Kiss the callus where the ring sits", "Take her hand and kiss the callus where the ring rubs.",
        `*She makes a noise like a kettle.* *She doesn't pull away.* “That's… a sword callus. It's ugly. It's from nine thousand hours of drills.” *Her voice cracks.* “…Do it again. The other one. On the palm.”`,
        "He kissed my callus. Nine thousand hours of drills and he kissed them. I'll never hold a hilt the same.", { affection: 4 })
    ),
    S(
      `*She digs under the pillow and pulls out the old tally notebook: forty-one losses, then 'FORTY-TWO' in huge letters across a whole page.* “I've carried this since I was nine.” *She flips through it.* “It's done now. Haoran's done. Losses are done.” *She closes it.* “But I don't know how to not count things. I'll go mad.” *She looks at you.* “What do I count now?”`,
      o("intimate", "Start a new book. Count what's yours now", "Start a new book. Count the things that are yours now.",
        `*She stares at you.* *Then she pulls a blank notebook from her pack (she's been carrying one, just in case) and writes on the first page in big, careful strokes:* ‘MINE.’ *Under it:* '1. Ring.' *She looks up.* “…2. You. Is that allowed? You can't be a thing.”`,
        "Mine. Number one, the ring. Number two, him. I'm going to fill this book by spring.", { affection: 3, trust: 2 }, { setFlag: "qinshuang_life_new_tally" }),
      o("noble", "Stop counting. You don't need the score any more", "Stop counting. You won. You don't need a score any more.",
        `*She looks at the notebook a long time.* “Don't need the score.” *She tries the idea like a new stance.* “…Hard.” *She puts the book in the chest at the foot of the bed and shuts the lid.* “Okay. No counting. If I start counting again, stop me.” *Pause.* “That's one. Oh no.”`,
        "No more tally. I lasted one breath. He laughed. I'll learn. Slowly.", { trust: 3, affection: 1 }, { setFlag: "qinshuang_life_no_tally" }),
      o("charm", "Count your wins against me. You'll need a big book", "Count your wins against me. You'll need a very small book.",
        `“SMALL?” *She's on her feet on the bed.* “Get up. Arena. Now.” *She's already pulling on boots with one hand and writing 'WINS VS HIM' on a fresh page with the other.* “Zero. For now. ZERO FOR NOW.”`,
        "Small book. He said small book. It'll be the biggest book in Cloudpeak. I'll need a cart.", { affection: 3, awe: 1 }, { setFlag: "qinshuang_life_new_tally" })
    )
  ),

  life(
    "qinshuang_life02",
    "Somebody Else's Spar",
    { afterTalk: "qinshuang_life01", restHours: 30 },
    "Qin Shuang found out you'd been sparring with Bai Ruoxi at dawn. She took it exactly as well as you'd expect.",
    S(
      `*The Celestial Martial Arena, dawn. You and Bai Ruoxi, on the mountain this week, are three exchanges into a frost-sword spar when a sabre whistles past both your heads and buries itself in the post behind you.* *Qin Shuang stands at the gate in her nightclothes and boots, hair wild, chest heaving.* “That's MY spar.” *She points at Ruoxi.* “Dawn is MINE. I've had dawn for a year.”`,
      o("charm", "Point out that she was asleep", "In fairness, you were snoring. I didn't want to wake you.",
        `“I DON'T SNORE.” *Ruoxi, mildly:* “You do. Like a bear with a cold.” *Qin Shuang turns to her.* “Who asked you?” *Ruoxi:* “Nobody. I am volunteering.”`,
        "He said I snore. In front of Ruoxi. I'm going to kill them both. After I win.", { affection: 1, awe: 1 }),
      o("noble", "Lower your blade and ask her to join", "Lower your sword. Hold out a hand. There's room for three on this sand.",
        `*She doesn't take the hand. She stalks over, yanks her sabre out of the post, and stands beside you, glaring at Ruoxi.* “Fine. Three.” *To Ruoxi:* “I'm still mad.” *Ruoxi:* “I know. You are always angry. It is restful.”`,
        "He made room. Didn't apologise. Didn't have to. I'm still mad. Less.", { trust: 2, affection: 1 }),
      o("villain", "Tell her dawn belongs to whoever's awake", "Dawn belongs to whoever's awake, Shuang. Wake up earlier.",
        `*Ruoxi winces.* *Qin Shuang goes from scarlet to white.* “Earlier.” *She picks up her sabre.* “Fine.” *She walks out of the arena without another word.* *Ruoxi looks at you.* “That was a mistake.”`,
        "Wake earlier. He said it like an order. I'll wake earlier. I'll wake at midnight. He'll see.", { awe: 1, affection: -2 })
    ),
    S(
      `*Later. She's on the arena wall, sabre across her knees, not looking at you.* “Ruoxi and me, fourteen duels, seven each. She's the only one I like losing to.” *She scrapes the blade with a whetstone: the Queen's.* “And she's beautiful and calm and her family betrayed her and she's…” *She stops.* “She counts everything and says none of it. She doesn't shout. Are you going to like her better? Because she's quiet?”`,
      o("intimate", "Tell her you married the loud one on purpose", "I married the loudest woman in the Nine Provinces. On purpose. In front of witnesses.",
        `*Scrape. Scrape.* “…On purpose.” *She glances at you sideways.* “In front of the whole sect.” *She stops scraping.* “That's true. You did.” *She sets the whetstone down.* “Say it again. The loud part.”`,
        "Loudest woman in the Nine Provinces. On purpose. I'm writing that down. In the MINE book.", { affection: 3, trust: 1 }),
      o("noble", "Tell her Ruoxi's your friend, and hers", "Ruoxi is my friend, and yours. That's not a threat. That's luck. The good kind.",
        `*She chews on that.* “Good luck.” *She's quiet.* “She waited at the edge of the lake for me. Before the duel. Didn't say anything. Just stood there.” *Scowl.* “Okay. She's a friend. I'm still allowed to be jealous.”`,
        "Ruoxi's a friend. He's right. I hate when he's right before lunch.", { trust: 3 }),
      o("charm", "Ask if she's jealous of me or of Ruoxi", "Who are you jealous of, exactly? Me, or her?",
        `*Her mouth opens. Closes.* “…Both?” *She drops her face into her hands.* “That doesn't make sense. You're mine. She's my rival. And you two had a spar without me and I'm mad at both of you for having fun without me.” *Muffled:* “I'm stupid. Don't answer.”`,
        "Jealous of both. He made me say it. That's a terrible technique. It worked.", { affection: 2, awe: 1 })
    ),
    S(
      `*Bai Ruoxi comes up the steps with three cups of hot wine, sits down on Qin Shuang's other side, and hands one over without a word.* *Qin Shuang takes it.* *Ruoxi:* “Dawn rota. Write it down.” *Qin Shuang looks at you.* “Well? You decide. It's your arena.”`,
      o("noble", "A rota. Three of you, every third dawn all together", "Every third dawn, all three of us. The other two, take turns. Ruoxi writes the rota.",
        `*Ruoxi nods.* *Qin Shuang squints.* “Three-way spars.” *A slow grin.* “Two against one. You're the one.” *She clinks cups with Ruoxi.* “Deal.” *Ruoxi, very dry:* “Finally.”`,
        "Two against one. Ruoxi and me. He'll lose every third dawn. I can't wait.", { trust: 2, affection: 2 }, { setFlag: "qinshuang_life_shared_arena" }),
      o("intimate", "Dawn stays Shuang's. Ruoxi gets dusk", "Dawn is Shuang's. It always was. Ruoxi, you get dusk.",
        `*Qin Shuang goes very red and very quiet.* *Ruoxi raises an eyebrow, then shrugs.* “Dusk. Better light anyway.” *She leaves.* *Qin Shuang stares into her wine.* “…Mine.” *She pulls the notebook out of her belt.* “That's number nine.”`,
        "Dawn is mine. He said so in front of Ruoxi. Number nine. I didn't even have to fight.", { affection: 3, trust: 1 }, { setFlag: "qinshuang_life_my_arena" }),
      o("villain", "Make it a ladder. Winner keeps dawn", "Make it a ladder. Whoever wins the week keeps dawn.",
        `*Both women look at you. Then at each other.* *Qin Shuang's grin is terrifying.* “A ladder.” *Ruoxi's smile is very small and very cold.* “Seven each, Shuang.” *Qin Shuang:* “Not for long.” *They're arguing over the rules before you've finished your wine.*`,
        "A ladder. Me and Ruoxi for dawn. He made it a war. He knows what I like.", { awe: 2, affection: 1 }, { setFlag: "qinshuang_life_shared_arena" })
    )
  ),

  life(
    "qinshuang_life03",
    "The Next Whetstone",
    { afterTalk: "qinshuang_life02", restHours: 40 },
    "A letter from the Qin clan told Qin Shuang that Frostveil had found a new golden child, and a new girl to sharpen him on.",
    S(
      `*She comes into your study without knocking and slaps a letter on the desk so hard the inkstone jumps. Frostveil seal. Clan elders' hand.* “Read it.” *She's not red. She's white.* “They've got a new one. Qin Yao, eleven, Haoran's little brother. ‘Showing great promise.’” *Her finger stabs a line.* “And a sparring partner. Qin Lan. Fifteen. ‘A fine whetstone.’ That's what they wrote. That's the word.”`,
      o("noble", "Read it all, slowly, then ask what she wants", "Read the whole letter, slowly. Then ask her what she wants to do.",
        `*She paces while you read.* “What I want.” *She stops.* “I want to go there and break every practice sword in the yard.” *She breathes.* “No. I want… Lan's fifteen. She lost to Yao four times last month. A cracked blade. A slip. A gust.” *She looks at you.* “I want someone to tell her she isn't imagining it.”`,
        "He asked. I said it. ‘Someone to tell her.’ Like he told me. That's what I want.", { trust: 3 }),
      o("villain", "Check the girl's thread for you", "Want me to read her thread? I can tell you from here if Heaven's leaning on her.",
        `*She stops pacing.* “From here?” *She waits, fists clenched, while you look north.* *Red. Thin, but red, tied to the boy's.* *She sees it in your face.* “It's happening again.” *Her sabre hand flexes.* “They're doing it again.”`,
        "He read her thread. Red. Same as mine was. I knew it. I KNEW it.", { awe: 2, trust: 1 }),
      o("charm", "Ask if the elders know she married a demon", "Do the elders know you married the villain of Cloudpeak? Did they send congratulations?",
        `*A short, savage laugh.* “Last page. 'The clan acknowledges Qin Shuang's union.' Acknowledges.” *She flips it over.* “No whetstone. The Queen sent a whetstone. My own clan acknowledges.” *She sits down hard.* “…Okay. That's a little funny. I'm still furious.”`,
        "He made me laugh at the clan. It helped. I'm still going north.", { affection: 2 })
    ),
    S(
      `*She sits on the edge of your desk, boots swinging.* “Here's what frightens me.” *Short sentences, like blows.* “If I go back, they'll want me to stay. Heir to the sabre hall. Haoran's out. I won forty-two. I'm the best blade they've got.” *She looks at her ring.* “And I'd do it. For Lan. I'd stand in that yard every day and make sure nobody slips. And I'd never come home.”`,
      o("intimate", "Then don't stay. Bring her here", "Then don't stay there. Bring her here.",
        `*She stares at you.* “Here.” *She hadn't thought of it.* “Steal her.” *Slowly, a grin.* “Steal my clan's whetstone. In front of the elders. Like you stole me.” *She's on her feet.* “That's… that's the best idea you've ever had.”`,
        "Steal her. Like he stole me. I didn't think of it. He thinks of things.", { affection: 3, trust: 1 }),
      o("noble", "Tell her she can choose both, for a season", "Go for a season. Teach Lan to feel it lean. Then come home. I'll wait.",
        `*She chews her lip.* “A season.” *She looks at you.* “You hate waiting.” *Pause.* “I hate waiting. Neither of us is good at this.” *She takes a breath.* “One season. Then I'm back. If I'm not back, come and get me.”`,
        "One season. He'll wait. He said so. I'll be back in half.", { trust: 3 }),
      o("villain", "Take the sabre hall. Rule the clan for me", "Take the sabre hall. Then the clan answers to you, and through you, to me.",
        `*She frowns.* “Rule them.” *She thinks about it, hard, like a stance she's never tried.* “I don't want to rule them. I want them to stop.” *She looks at you.* “…But if I ruled them, they'd stop.” *She doesn't like how much sense it makes.*`,
        "Rule the clan. For him. I don't like it. I like what it would do. I hate that.", { awe: 2, corruption: 1 })
    ),
    S(
      `*Frostveil, a week later. The Qin sabre hall's yard, snow swept back, the elders on the steps. A thin girl of fifteen with a cracked practice sabre stands across the ice from a confident boy of eleven. Qin Shuang watches from the gate, your hand on her shoulder.* *The boy lunges. The ice under the girl's foot shifts, exactly as it always shifted under Qin Shuang's.* *Qin Shuang's hand goes to her hilt.* “Now?” *she breathes.* “Tell me now.”`,
      o("noble", "Now. Go. Bring her home", "Now. Go and get her.",
        `*She's across the yard before the girl falls. She catches her by the collar, sets her on her feet, takes the cracked sabre out of her hands and snaps it over her knee.* “Qin Lan. You're coming with me. You're not imagining it.” *To the elders, very loud:* “THAT DOESN'T COUNT.” *Lan stares at her as if she's lightning.*`,
        "I said it to her. 'You're not imagining it.' The words he gave me. I gave them on.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "qinshuang_life_cousin_taken" }),
      o("villain", "Let her fall once more. Let the elders see you see it", "Wait one breath. Let her fall, so the elders see you saw it. Then go.",
        `*She trembles, but waits. The girl falls. The boy's sabre stops at her throat.* *Then Qin Shuang walks out onto the ice, slowly, into the silence.* “Forty-one times,” *she says to the elders.* “I fell forty-one times. You watched. You called it luck.” *She lifts Lan up.* “She's mine now. Try to stop me.”`,
        "I let her fall so they'd have to watch me pick her up. He taught me that. It worked. I'll feel bad later.", { awe: 3, trust: 1 }, { setFlag: "qinshuang_life_cousin_taken" }),
      o("charm", "Tell her to challenge the boy herself", "Don't take the girl. Challenge the boy yourself, right now. Show them what a whetstone can do.",
        `*Her grin is all teeth.* “Oh.” *She walks into the ring, takes the girl's cracked sabre, and faces the eleven-year-old golden child.* *It takes three moves. She doesn't hurt him. She just puts him on his back in the snow very, very precisely.* *To the elders:* “Luck's a lie. Train them both properly. I'll be back to check.” *She hands Lan a new sabre: her own spare.*`,
        "Beat their golden boy in three. Gave Lan my spare. Left them to think. Didn't stay. Good.", { affection: 2, awe: 2 }, { setFlag: "qinshuang_life_clan_cut" })
    )
  ),

  life(
    "qinshuang_life04",
    "Struck Twice",
    { afterTalk: "qinshuang_life03", restHours: 36 },
    "A storm broke over the highest peak of Cloudpeak, and Qin Shuang decided to climb into it. With you.",
    S(
      `*Thunderheads pile over Cloudpeak, the biggest storm of the year. Qin Shuang stands at the foot of the highest crag in storm-leathers, sabre on her back, practically vibrating.* “Up there.” *She points at the bare summit, where lightning is already licking the rocks.* “I want to be up there when it breaks. With you.” *Scarlet.* “I've always wanted to. Never had anyone stupid enough to come.”`,
      o("charm", "Ask if this is a romantic proposal or a death wish", "Is this a romantic invitation, or a very elaborate suicide?",
        `“BOTH.” *She grabs your hand and starts climbing.* “I survived astral thunder at seven. Regular thunder's nothing.” *Thunder mutters in her sabre.* “Probably. Hurry up, it's coming.”`,
        "Romantic suicide. He gets me. Nobody else gets me.", { affection: 3 }),
      o("noble", "Climb first and give her a hand up", "Go first and reach back for her at every ledge.",
        `*She glares at your hand the first three times. The fourth time she takes it.* *At the top, wind tearing at both of you, she doesn't let go.* “You went first,” *she shouts over the wind.* “So the lightning hits you first. That's romantic, right? I think that's romantic.”`,
        "He went first. Reached back. Every ledge. I let him the fourth time. I'll let him every time.", { trust: 2, affection: 2 }),
      o("villain", "Race her to the top", "Last one to the summit concedes the night.",
        `*She's gone before you've finished. You catch her at the last ledge; she kicks gravel in your face and wins by a hand's width.* “CONCEDE!” *Lightning cracks the sky behind her.* “Concede the night! You said!”`,
        "Won the race. He let me? Didn't let me? Doesn't matter. I won the night.", { affection: 2, awe: 2 })
    ),
    S(
      `*The summit. Rain sheets sideways. The air tastes of iron. Qin Shuang stands in the middle of it, arms spread, face up, and the lightning scar down her spine is glowing faintly through the wet leather, answering the sky.* “Feel it?” *Her hair is standing on end.* “It knows me. The storm. It's been looking for me since I was seven.” *She turns to you, eyes huge and bright.* “It's never found me with somebody before.”`,
      o("intimate", "Step close and put your hand on her scar", "Step close, slide your hand under her collar, and lay your palm over the glowing scar.",
        `*She gasps (a real, startled gasp) as qi jumps between your palm and her spine like a spark between blades.* “Oh.” *Her knees nearly go.* “That's… don't stop. Don't you dare stop.”`,
        "His hand on the scar in the storm. The sky and him in the same place. I didn't know a body could do that.", { affection: 4 }),
      o("noble", "Ask what it feels like", "Tell me what it feels like.",
        `*She closes her eyes.* “Like someone shouting my name. From very far away. Angry.” *A crack of thunder.* “Used to scare me. Now it's just loud.” *She opens her eyes and looks at you.* “You're louder. That's the thing. You're louder than the storm.”`,
        "He asked. I told him the storm shouts. He's louder. I said that out loud. On a mountain.", { trust: 2, affection: 2 }),
      o("charm", "Note her hair is standing completely on end", "Your hair is standing completely straight up. It's magnificent.",
        `*She grabs at it.* “IT DOES THAT.” *Then she sees yours.* *She laughs so hard she has to hold your shoulders.* “You look like a… a startled cat…” *Lightning cracks twenty paces away and she doesn't even flinch, just keeps laughing into your chest.*`,
        "Both of us like cats in a storm. Laughing on a mountaintop. Best night of my life so far.", { affection: 3 })
    ),
    S(
      `*The storm reaches its height. She pulls you down into the lee of the summit's great stone, out of the worst wind, her hands already at your collar, rain running down both your faces.* “I've been struck by Heaven once,” *she says against your mouth, breathless.* “Wanted to know what it was like to choose it.” *Her scar is blazing now.* “Choose me back. Say something. Fast.”`,
      fade("intimate", "‘I choose you. Every storm.’", "I choose you. In every storm, for the rest of it.",
        `*Her laugh breaks into something else entirely.* “Every storm,” *she repeats,* *and drags you down onto the wet stone as the sky cracks open white above you both.*`,
        "Every storm. He'll regret that. There's a lot of storms in Frostveil. I'll make him keep it.", { affection: 4 }),
      fade("charm", "'That's one hundred and eight.'", "That's one hundred and eight. I'm winning this one.",
        `“THE HELL YOU ARE.” *She flips you onto your back in the rain, knees on either side, scar blazing like a brand.* “My count. My mountain.” *Thunder drowns whatever she says next.*`,
        "He counted. My count. He took my count. I took him. Even.", { affection: 3, awe: 1 }),
      fade("villain", "‘Let Heaven watch. Let it see who you chose.’", "Let Heaven watch. Let it see exactly who you chose.",
        `*Her eyes go fierce.* “Let it watch.” *She tilts her face up to the sky, defiant, and then down to you, and the next bolt strikes the summit so close the stone sings.* *Neither of you notices.*`,
        "Let it watch. It hit me at seven. Now it can watch me pick. Serves it right.", { affection: 3, corruption: 1 })
    )
  ),

  life(
    "qinshuang_life05",
    "Silk Is Not Armour",
    { afterTalk: "qinshuang_life04", restHours: 36, minChapter: 8 },
    "Empress Ye Mo's court required silk, not storm-leather. Qin Shuang wore it, hated it, and found a way to make the evening hers.",
    S(
      `*The Velvet Abyss, the night of the Empress's banquet. Qin Shuang stands in front of a mirror in a gown of deep crimson silk that a fox-eyed seamstress has sewn her into, looking like a cornered wolf.* “There's nowhere to put a sabre.” *She turns. The back is open to the waist; the lightning scar runs down it, bare.* “And everyone will see it. That's on purpose. Mei Ying did it on purpose.”`,
      o("charm", "Tell her she looks dangerous. In the good way", "You look more dangerous in that than in armour.",
        `*She glares at the mirror.* “Dangerous.” *She looks again, harder.* “…I do, a bit.” *She turns sideways.* “The scar looks like a weapon.” *Grudging:* “Fine. Mei Ying's good. Don't tell her I said.”`,
        "Dangerous in silk. He's right. The scar looks like a blade. I can work with a blade.", { affection: 3 }),
      o("noble", "Offer to get her a gown with a high back", "I'll have another gown found. High-backed. You don't have to show it.",
        `*She stops.* “You'd do that.” *She looks at the scar in the mirror for the length of a thunderclap’s echo.* “No.” *Her chin comes up.* “Haoran called it Heaven's mistake. Let them all look. Let them see Heaven missed.”`,
        "He offered me a way to hide it. I didn't need it. That's the gift. Knowing I could.", { trust: 3, affection: 1 }),
      o("intimate", "Trace the scar from collar to waist", "Step behind her and trace the scar with one finger, from her nape to the small of her back.",
        `*She shivers so hard the silk rustles.* “Not… fair…” *She watches you in the mirror, scarlet to the collarbone.* “We have to go to a banquet. With an empress. You can't do that and then make me sit through nine courses.”`,
        "Nine courses, thinking about that. He did it on purpose. I'll get him back under the table.", { affection: 4 })
    ),
    S(
      `*The banquet. Empress Ye Mo presides, ancient and amused. Courtiers drift around you like perfume. A painted courtesan has draped herself over your shoulder to whisper something, and Mei Ying is watching Qin Shuang watch it with open delight.* *Qin Shuang has gone very still, which is how you know she's about to do something loud.* “Who,” *she says quietly,* “is that.”`,
      o("noble", "Gently remove the courtesan, and take Shuang's hand", "Remove the courtesan's arm courteously, and take Qin Shuang's hand on the table.",
        `*The courtesan withdraws with a pout.* *Qin Shuang looks at your hand on hers, on the Empress's table, in front of the whole court.* “…Okay.” *She turns her palm up and laces her fingers through yours, hard enough to hurt.* “Okay. Good. Keep it there.”`,
        "His hand on mine. On the Empress's table. Everyone saw. Mine. Number twenty-three.", { trust: 2, affection: 2 }),
      o("charm", "Introduce Qin Shuang as your terrifying wife", "Turn to the courtesan and introduce your Dao Partner, the thunder-sabre, very warmly.",
        `*The courtesan takes one look at Qin Shuang's face and evaporates.* *Mei Ying laughs out loud.* *Qin Shuang folds her arms, satisfied.* “Terrifying.” *She seems very pleased.* “I'm terrifying. Say it again, louder.”`,
        "Terrifying wife. He said it at the Empress's banquet. I'm having it embroidered on something.", { affection: 3 }),
      o("villain", "Let her handle it. Watch what she does", "Do nothing. Let Qin Shuang handle it, and watch.",
        `*She stands up. The whole table goes quiet.* *She walks round to the courtesan, very calmly, and says,* “Move.” *The courtesan moves.* *Qin Shuang sits down in her place, on your other side, and picks up your wine and drinks it.* “There,” *she announces.* *The Empress is laughing behind her fan.*`,
        "He let me handle it. I handled it. The Empress laughed. Mei Ying owes me money now.", { awe: 2, affection: 1 })
    ),
    S(
      `*Past midnight. The banquet has dissolved into music. Qin Shuang has found Yan Luo, the Abyss's executioner, at the edge of the hall, and is looking at his great blade with naked longing.* “He's the best in the Abyss,” *she whispers to you.* “Everyone says so. I've been sitting still for six hours in silk.” *She vibrates.* “Can I? Just one exchange? Please?”`,
      o("noble", "Ask the Empress's permission. Properly", "Ask the Empress for the honour, properly, on your Dao Partner's behalf.",
        `*Ye Mo raises an eyebrow, then waves her fan.* “One exchange. In silk. I want to see it.” *The court clears the floor.* *Qin Shuang hikes the crimson gown to her knees, takes a borrowed sabre, and fights the executioner to a standstill in eleven moves.* *Yan Luo bows. She bows back, beaming.* “That counted,” *she says.* “That counted.”`,
        "Fought the Abyss's executioner in a ball gown. Draw. The Empress clapped. Best banquet ever.", { trust: 2, affection: 2 }),
      o("charm", "Bet the Empress on the outcome", "Turn to the Empress and offer her a wager on your wife.",
        `*Ye Mo's eyes gleam.* “Name the stakes.” *You do.* *Qin Shuang, hearing them, turns crimson to match the gown.* “You bet WHAT on me?” *She takes the borrowed sabre.* “Fine. I'm winning. I'm winning so hard.”`,
        "He bet on me with an empress. I won't tell anyone what. I won. That's all anyone needs.", { affection: 3, awe: 1 }),
      o("villain", "Tell her not now. Courts are battles too", "Not tonight. Courts are battles too. You've already won this one, sitting still.",
        `*She deflates, visibly.* “Sitting still.” *She looks around the glittering hall, at the courtiers who've given her a wide berth all night.* “…I did win, didn't I.” *She sits.* “Okay. But you owe me a spar. Tomorrow. Dawn. In armour.”`,
        "Won a battle by sitting still. Nobody will believe it. He saw it. That's enough. Barely.", { trust: 2, awe: 1 })
    )
  ),

  life(
    "qinshuang_life06",
    "Told to Wait",
    { afterTalk: "qinshuang_life05", restHours: 30, minChapter: 9 },
    "You told Qin Shuang to stay behind and hold Cloudpeak while you climbed to the Upper Realm. She told you what she thinks of waiting.",
    S(
      `*The foot of the stair to the Upper Realm. The court is assembling. Qin Shuang is in full storm-leather, sabre on her back, pack on her shoulder. She sees your face and stops.* “No.” *Flat.* “Whatever it is. No.”`,
      o("noble", "Explain: Cloudpeak needs its best blade home", "The Tribunal may strike Cloudpeak while we're above the clouds. I need the best blade I have at home.",
        `*She drops the pack.* “Best blade.” *Her jaw is tight.* “So the best blade stands at a gate. While you climb into the place that's been trying to kill you since you were born.” *She doesn't shout. That's worse.* “You said equal. In the arena. In front of everyone.”`,
        "Best blade. At a gate. He means it as praise. It feels like a cage.", { trust: 1, affection: -1 }),
      o("villain", "Make it an order", "It's not a request, Shuang. You stay.",
        `*Everyone on the stair goes quiet.* *Qin Shuang takes her ring off.* *She doesn't throw it. She holds it out on her palm.* “Then give me an order as my Sovereign.” *Her voice shakes.* “Not as my partner. Because my partner doesn't give me orders. So which one are you, right now?”`,
        "He ordered me. In front of everyone. I took the ring off. I didn't mean to. My hand did it.", { awe: 2, affection: -3 }),
      o("charm", "Try to make it sound like a promotion", "Think of it as a command. Marshal of Cloudpeak, for a season.",
        `“Don't.” *She looks at you with something like hurt.* “Don't dress it up. You do that with other people. Not me.” *She folds her arms.* “Say it straight or don't say it.”`,
        "He tried to charm me. Me. Like a minister. That hurt more than the order would have.", { affection: -2, trust: 1 })
    ),
    S(
      `*She walks away from the stair and you follow her to the edge of the cliff, out of earshot. She stands with her back to you.* “Forty-one times the clan told me to wait. Wait your turn. Wait till you're stronger. Wait, Haoran first.” *Her voice cracks.* “And then you came, and you never once told me to wait. You told me where the luck would strike and you let me go.” *She turns.* “Why now? What's up there that you think I can't fight?”`,
      o("intimate", "Tell the truth: you're afraid of losing her", "Because the Script wrote you to die shielding someone. I'm afraid it'll try again up there.",
        `*She stares at you.* *Then she crosses the distance in two strides and grabs your collar.* “I DIDN'T DIE.” *Furious, close.* “You held my wrist and I didn't die and I'm never shielding anyone again unless I choose to.” *She shakes you once.* “You don't get to be scared for me by locking me in. Be scared next to me.”`,
        "He's scared for me. That's why. Idiot. Be scared next to me. I said it. It's true.", { affection: 3, trust: 2 }),
      o("noble", "Admit you were wrong to decide without her", "I was wrong. I decided for you instead of with you. That's not equal.",
        `*She lets out a long breath.* “No. It's not.” *She scrubs her face.* “You're the smartest man in every room. You know that? It makes you stupid sometimes.” *A pause.* “Ask me. Properly. Then I'll decide.”`,
        "He said he was wrong. Plainly. Didn't make it sound clever. That's how I know he means it.", { trust: 3, affection: 1 }),
      o("villain", "Tell her Cloudpeak really needs her", "It's not about fear. Cloudpeak really does need someone the Tribunal can't scare.",
        `*She studies your face for the lie.* “That's true.” *She hates that it's true.* “And Ruoxi could do it. And Ying Xue. And Dugu Xue, she'd love it.” *She folds her arms.* “So it's not about Cloudpeak. Try again.”`,
        "He gave me a true reason. Not the real one. I know the difference. I've lost forty-one duels to true reasons.", { awe: 1, trust: 1 })
    ),
    S(
      `*The court is waiting on the stair. Qin Shuang stands in front of you, ring back on (or still in her fist) and waiting too.* “Well?” *Quietly, which she never is.* “Ask me.”`,
      o("noble", "Ask her to come. Equal. Always", "Will you climb with me, Shuang? Equal blade. Always.",
        `*She grins, sudden and blinding, and slings the pack back on her shoulder.* “Yes.” *She punches your arm, hard.* “And you never tell me to wait again. Ever. Swear it.” *You swear it. She writes it in the MINE book, then and there, on the stair.* “Number forty. 'He'll never tell me to wait.'”`,
        "He asked. I said yes. He swore. Written in ink. I'm climbing to Heaven with my partner.", { trust: 3, affection: 3 }),
      o("intimate", "Ask her to stay, and say why, honestly", "Ask her, honestly, if she'll stay, and tell her that if she says no, you'll take her.",
        `*For once, no tally.* “You'd take me.” *She looks at the gate, then the stair.* “…I'll stay. This once. Because you asked. Because you'd have let me come.” *She grabs your collar and kisses you hard in front of the whole court.* “And if you get hurt up there I'll climb those stairs in an hour and kill whoever did it.”`,
        "I stayed. My choice. Not his. That's the difference. That's the whole difference.", { affection: 3, trust: 2 }),
      o("charm", "Challenge her: win a spar and she comes", "One spar, here, now. You win, you climb. I win, you still climb; you just lose face.",
        `*She stares, then bursts out laughing: her own proposal, thrown back at her.* “You…” *She draws.* *You fight on the cliff edge while the whole court watches, and she wins, fair, and doesn't even care that you let her.* “Climbing,” *she announces.* “With face.”`,
        "My own words. Back at me. On a cliff. I won. He let me. I let him let me. Climbing.", { affection: 3, awe: 1 })
    )
  ),

  life(
    "qinshuang_life07",
    "First Sabre Under Heaven",
    { afterTalk: "qinshuang_life06", restHours: 36 },
    "Qin Shuang told you what she wants next: a title no Frostveil woman has ever held, and someone worth taking it from.",
    S(
      `*The arena. She's drawn a circle in the sand and is standing in the middle of it with a scroll: the Martial Registry of the Nine Provinces, the list of every recognised blade-master, in order.* “Look.” *She unrolls it to the top.* “‘First Sabre Under Heaven.’ Empty. Seventy years. Last one died.” *She points to the sword list beside it.* “Dugu Xue's top of the swords. Nobody's top of sabres.” *She looks at you, burning.* “I want it.”`,
      o("noble", "Then take it. What do you need?", "Then it's yours to take. What do you need from me?",
        `*She's already talking before you've finished.* “Three challenges. Registered. Witnessed. Against three masters the Registry recognises.” *She ticks them on her fingers.* “Then a fourth. Against the best blade in the provinces, sabre or not.” *She doesn't look at you.* “…Which is Dugu Xue. Probably. Or you.”`,
        "He said take it. Didn't ask why. Didn't say 'are you ready'. Just… what do you need. That's love.", { trust: 3, affection: 1 }),
      o("charm", "Ask if she'll make me call her 'First Sabre'", "Will I have to call you 'First Sabre' at breakfast?",
        `“YES.” *Immediately.* “And at dinner. And in bed.” *She goes scarlet.* “…Not in bed. That was a… that's a feint. Forget it.”`,
        "In bed. I said in bed. Out loud. In the arena. Ying Xue was on the roof. Gods.", { affection: 3 }),
      o("villain", "A title is a target. Are you ready to be hunted?", "A title is a target. Every young idiot in the provinces will want your head. Ready for that?",
        `*Her grin is fierce.* “Every single one.” *She swings her sabre once, whistling.* “Fourteen years of being somebody's whetstone.” *She plants the blade.* “Now I want to be the one they sharpen on. Let them come. I'll be nicer to them than I was treated.”`,
        "Hunted. Good. I've been hunted by luck. Real people are easier.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sits on the arena steps, the scroll across her knees.* “Here's the thing.” *She doesn't look up.* “When I won forty-two, everyone looked at you. ‘He told her where the luck would strike.’” *She clenches the scroll.* “I know it was me. I swung the sabre. But they say it was you.” *Quiet:* “I want something that's mine. No luck. No reading. No you. Just me.”`,
      o("intimate", "Then I won't come. Not to a single challenge", "Then I won't be there. Not one challenge. You'll tell me about them after.",
        `*She looks up, shocked.* “You'd stay away?” *She thinks about it.* “…That's…” *She chews her lip.* “That's the hardest thing you could give me. Not being there.” *She nods slowly.* “Yes. Stay away. Then I'll come home and tell you everything. Every move.”`,
        "He'll stay away. For me. So it's mine. That's the opposite of what everyone else would give.", { affection: 3, trust: 2 }),
      o("noble", "Tell her they'll know. Fighters always know", "Every fighter who watched you knows it was you. The crowd forgets. The blades remember.",
        `*She turns that over.* “The blades remember.” *She looks at her hands.* “Ruoxi knew. Yan Luo knew. The Queen knew.” *Slowly:* “Okay. Maybe it doesn't matter what the crowd says.” *She scowls at nothing.* “I still want the title.”`,
        "Blades remember. He talks like a sabre master sometimes. Annoying. True.", { trust: 3 }),
      o("villain", "Make the crowd forget me. Win ugly", "Then make the crowd forget me. Win so hard they're afraid to say my name next to yours.",
        `*Something sharp moves in her eyes.* “So hard.” *She nods slowly.* “No mercy in the challenges.” *She looks at you.* “You want me to be frightening.” *Pause.* “…I want to be frightening.”`,
        "Frightening. He'd make me a monster if I asked. I'm asking a little. Not a lot. A little.", { awe: 2, corruption: 2 })
    ),
    S(
      `*Three registered challenges later (a monk in the Bamboo Sanctuary, an old general in the Ashen Wastes, a duellist in the Jade Metropolis, three clean wins), Qin Shuang stands in the arena with the Registry scroll, her name written in at second place behind an empty line.* “One more. The big one.” *She looks at you.* “Dugu Xue says yes. Or…” *She stops.* “Or I don't fight her. I start a school instead. Teach Lan and the next ones. Become first the slow way. Whichever you think.” *Scarlet:* “Don't say 'whatever you want'. I hate that.”`,
      o("villain", "Fight Dugu Xue. Take it in one night", "Fight Dugu Xue. Take the title in one night, in front of everyone.",
        `*The duel is talked about for a year: sabre against sword, thunder against edge, from dusk until the third bell. It ends with both women on their backs in the sand, laughing like maniacs, and the Registry's judge writing 'Qin Shuang, First Sabre Under Heaven' with shaking hands.* *Dugu Xue, flat on her back:* “Again. Next year.” *Qin Shuang:* “AGAIN!”`,
        "First Sabre Under Heaven. Dugu Xue wants a rematch. I have a rival who loves the edge. Best night of my life.", { awe: 3, affection: 2 }, { setFlag: "qinshuang_life_title_duel" }),
      o("noble", "Start the school. Let the title come to you", "Start the school. Take Lan and every girl they call a whetstone. Let the title come to you.",
        `*She goes red and silent.* “The slow way.” *She rolls the scroll.* “I hate the slow way.” *She looks out at the arena, where Qin Lan is practising alone.* “…The Thunder-Sabre Hall. For whetstones.” *She nods.* “First lesson: feel it lean. Second lesson: THAT DOESN'T COUNT.” *She grins.* “Okay. Slow way.”`,
        "A school for whetstones. Slow way. My name, my students. Mine. Number seventy-something.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "qinshuang_life_school" }),
      o("charm", "Both. Fight her, then teach whoever's watching", "Both. Fight Dugu Xue, and make every girl watching your first class.",
        `*Her eyes go huge.* “Both.” *She grabs your face and kisses you, loud, in the middle of the arena.* “You greedy… both!” *The duel happens. She doesn't win. She doesn't lose either. The Registry writes 'Undecided', and the next morning forty girls are lined up at the arena gate asking for the woman who fought the sword-maniac to a draw.*`,
        "Undecided. Forty girls at the gate. I didn't get the title. I got something better. Don't tell Dugu Xue.", { affection: 3, awe: 1 }, { setFlag: "qinshuang_life_school" })
    )
  ),

  life(
    "qinshuang_life08",
    "What the Lightning Was",
    { afterTalk: "qinshuang_life07", restHours: 40, minChapter: 11 },
    "After Starfall, you told Qin Shuang what the astral thunder at seven had really been. She took it like a punch, and then she asked you to touch the scar.",
    S(
      `*Night, after the Starfall Court. You find her sitting on the end of your bed in her storm-leathers, boots still on, the MINE book closed in her lap.* “Ying Xue says the Saintess read you things. About the Script. About the old pages.” *She doesn't look up.* “Was I in them? The lightning. When I was seven.” *Her hands tighten on the book.* “Tell me. Straight. Don't make it sound nice.”`,
      o("noble", "Tell her plainly: it was a Correction", "It was a Correction. Your thread was born too strong for a whetstone. Heaven struck to trim it.",
        `*She absorbs it like a blow, without flinching.* “Too strong.” *She's very still.* “So it tried to kill me. At seven. Because I was going to be better than Haoran.” *Her voice is flat.* “And then it gave me the sabre arm by accident. Trying to fix its mistake.”`,
        "Heaven tried to kill me at seven for being too strong. I wasn't a mistake. I was a threat. That's different. That's better.", { trust: 3, awe: 1 }),
      o("villain", "Tell her Heaven feared her from birth", "Heaven was afraid of you, Shuang. From the day you were born. It struck to cripple you and failed.",
        `*Her head comes up.* “Afraid.” *Something fierce kindles in her eyes.* “Of me. Seven years old.” *A short, wild laugh.* “Haoran called it Heaven's mistake. It wasn't a mistake. It was Heaven losing its first fight with me.”`,
        "Heaven lost to me at seven. Nobody told me. It's been losing to me ever since. Forty-two.", { awe: 3, affection: 1 }),
      o("intimate", "Sit beside her before you say anything", "Sit beside her, take her hand, and only then tell her.",
        `*She listens to the whole thing holding your hand so tight her ring cuts your fingers.* *When you finish, she chews her lip like it owes her money.* “…I was seven,” *she says at last, very small.* “I was just practising.”`,
        "He held my hand first. Then told me. That's the right order. I was just practising.", { affection: 3, trust: 2 })
    ),
    S(
      `*She stands up and starts unbuckling her storm-leathers, not with the shaking fingers of the first storm night, but quickly, angrily.* “Haoran called it Heaven's mistake. The clan called it a blessing. The healers called it a miracle.” *The leather drops. She turns her back to you, the scar branching from nape to waist in the lamplight.* “You. What do you call it. Now you know.”`,
      o("noble", "Heaven's signature, on a page it couldn't finish", "Heaven's signature, on the one page it couldn't finish.",
        `*Her shoulders shake once.* “Couldn't finish.” *She doesn't turn around.* “You called it that before. At the storm night.” *Her voice cracks.* “You didn't know then. You just said it.” *A breath.* “You were right before you knew.”`,
        "Signature on an unfinished page. He said it before he knew. He was right. He's always right first.", { trust: 3, affection: 2 }),
      o("charm", "The first time you beat Heaven", "Your first win. Forty-one losses after it, but this one came first.",
        `*She laughs, wet and startled.* “First win.” *She cranes round to try to see her own back.* “It's… a tally mark. A big one.” *She wipes her eyes on her wrist.* “Count it. Write it in the book. ‘Zero. Beat Heaven.’”`,
        "Number zero: beat Heaven. Before all the others. He found the first entry.", { affection: 3, awe: 1 }),
      o("intimate", "Say nothing. Kiss the top of the scar", "Say nothing. Step behind her and kiss the top of the scar, where it begins.",
        `*She gasps.* *Then she reaches back blindly, finds your hand, and pulls it round her waist.* “Again,” *she whispers.* “Lower. Where it branches. Nobody's ever…” *She doesn't finish.*`,
        "He didn't call it anything. He kissed it. That's what I call it now.", { affection: 4 })
    ),
    S(
      `*She turns in your arms, eyes bright and furious and soft all at once.* “It tried to kill me for being too strong.” *Her hands are at your collar.* “Then it tried to make me die for Haoran. Then it tried to make me wait.” *She pushes you back toward the bed.* “I'm done with it. Tonight I want to feel strong on purpose.” *Fierce:* “Don't be gentle. I'm not made of anything that breaks.”`,
      fade("intimate", "'Then I won't be.'", "Then I won't be gentle. Not tonight.",
        `*Her breath catches in triumph.* “Good.” *She drags you down with her, all storm and no hesitation, and the lamp goes over and neither of you cares.*`,
        "Not gentle. Not breakable. Not a mistake. Not anyone's. His. Mine.", { affection: 4 }),
      fade("villain", "‘Show me what Heaven was afraid of.’", "Show me what Heaven was so afraid of.",
        `*Her grin is all teeth.* “Everything,” *she says,* *and pins you, and the scar down her back blazes faintly in the dark like the summit in a storm.*`,
        "What Heaven feared. I showed him. He wasn't afraid. That's why he's mine.", { affection: 3, awe: 1 }),
      fade("charm", "'That's one hundred and… I've lost count.'", "One hundred and… I've honestly lost count.",
        `*She laughs into your mouth.* “Good,” *she breathes.* “Stop counting.” *Her hands find your belt.* “That's my line. You stole it. Pay me back.”`,
        "He lost count. Finally. Me too. I'll find the number in the morning. Maybe.", { affection: 3 })
    )
  ),

  life(
    "qinshuang_life09",
    "Forty-Three",
    { afterTalk: "qinshuang_life08", restHours: 40, minChapter: 11 },
    "In the Echo War, the Script sent Qin Haoran back as a perfect hero with perfect luck. Qin Shuang wanted one more duel.",
    S(
      `*The mouth of the Crimson Eclipse. The Echoes have come. Across the scorched field you see him: Qin Haoran, perfected, frost-thunder sword blazing, snow falling around him out of a clear sky because the Script says it should.* *Qin Shuang holds perfectly still beside you.* “Him.” *Her sabre is already out.* “Perfect luck. Every gust, every crack, every slip. On purpose now.” *She looks at you.* “Forty-three. Let me.”`,
      o("noble", "Go. I'll call the luck", "Go. I'll stand at the edge and call every lean, like the forty-second.",
        `*She nods once, the battle nod.* “Like forty-two.” *She steps onto the field.* *The Echo turns to her as the Script wrote (the loyal cousin, here to shield him) and pauses, puzzled, when she raises her sabre against it instead.* “Hello, cousin,” *she says.* “Wrong scene.”`,
        "He'll call it. Like forty-two. I'll swing. Like forty-two. Heaven never learns.", { trust: 3, affection: 1 }),
      o("villain", "Go, and don't call it a duel. Kill it", "Go. And this time it isn't a duel. It's a correction of your own.",
        `*Her jaw sets.* “A correction.” *She tests the word.* “Heaven's been correcting me since I was seven.” *She walks out onto the field.* “My turn.”`,
        "My correction. On Heaven's copy. That's a fair trade for a lightning bolt at seven.", { awe: 2, affection: 1 }),
      o("intimate", "Remind her: you choose this. Not the Script", "You're not going because the Script put you here. Tell me you're choosing it.",
        `*She stops.* *She actually thinks about it, right there, in the middle of the Echo War.* “…I'm choosing it.” *She looks at you.* “It wrote me to die shielding him. I'm choosing to fight him. That's the opposite.” *She kisses you, fast and hard.* “Watch.”`,
        "Choosing. He made me check. I checked. It's me. Not the page. Me.", { affection: 3, trust: 2 })
    ),
    S(
      `*The duel on the burning field. The Echo's luck is relentless: the ground cracks under her feet, wind tears at her eyes, her sabre catches on a falling stone. But she feels every lean a breath early now (your voice calling them from the edge), and she's already moved. Twenty exchanges. Thirty.* *Then from the left, the air goes white with cold: Queen Leng Shuang, arriving with her frost, raising a hand to freeze the Echo where it stands, exactly as the Script's last battle is turning.* *Qin Shuang screams across the field:* “MY QUEEN, THIS ONE'S MINE…”`,
      o("noble", "Ask the Queen to hold. It's Shuang's duel", "Call out to Leng Shuang: hold. This one is Qin Shuang's.",
        `*The Queen's hand stops in the air. For a heartbeat, frost hangs unmoving.* *Then Leng Shuang lowers her hand and says, very coldly,* “Finish it, then. Quickly.” *Qin Shuang laughs out loud, ducks a gust the Echo was written to win with, and puts her sabre through the perfect hero's perfect heart.* “FORTY-THREE.”`,
        "The Queen held for me. He asked her. Forty-three. Mine. The Queen watched.", { trust: 3, affection: 2 }),
      o("villain", "Let the Queen freeze it. Then let Shuang shatter it", "Let Leng Shuang freeze it. Then tell Qin Shuang to break it.",
        `*Frost locks the Echo mid-stride, its perfect face frozen in perfect surprise.* *Qin Shuang doesn't hesitate. One blow, full strength, thunder-sabre against ice.* *The Echo shatters into a thousand pieces of snow.* *She stands in it, breathing hard.* “That counts,” *she says to the Queen.* *The Queen, coldly:* “It counts.”`,
        "The Queen froze it. I broke it. Together. That's how Frostveil should always have fought.", { awe: 2, affection: 2 }),
      o("charm", "Shout that it's a two-on-one. Very fair", "Shout across the field that two-on-one is perfectly fair against an Echo.",
        `*The Queen's mouth does something you've never seen it do.* “Agreed.” *Frost and thunder hit the Echo at the same instant. When the steam clears, there's nothing left but a scorched patch of snow.* *Qin Shuang stares at it.* “…Does that count? Half? Is that half a forty-three?” *The Queen:* “Forty-two and a half.” *She walks away. Qin Shuang is speechless.*`,
        "Forty-two and a half. The Queen made a joke. Again. Second one ever. Both at me.", { affection: 3, awe: 1 })
    ),
    S(
      `*Dawn. The Echo War is turning. Qin Shuang sits on a broken shield at the edge of the field, sabre across her knees, looking at the snow where her cousin's copy fell.* “The real one's alive somewhere,” *she says.* “Or what's left of him.” *She scrapes the blade with the Queen's whetstone.* “I don't hate him any more. Haoran. The real one.” *She looks up.* “Is that weird? I just beat his copy. I feel like writing him a letter.”`,
      o("noble", "Write it. Tell him you're free. So is he", "Write to him. Tell him you're free now, and so is he, wherever he is.",
        `*She nods slowly.* “He went home engaged to nobody.” *A half-smile.* “Bet he's bored. Bet he's terrible at being normal.” *She tears a page from the MINE book.* “‘Haoran. Beat your copy. Feels weird. Come spar sometime. Bring skewers.’” *She folds it.* “That's a good letter.”`,
        "Wrote Haoran. Invited him to spar. Feels like the end of something. Good end.", { trust: 2, affection: 2 }, { req: { flag: "qin_haoran_released" } }),
      o("villain", "He's an empty cup now. Don't waste ink", "He's an empty cup now, Shuang. Whatever you'd say, he can't hold it.",
        `*Her fists unclench.* “Empty.” *She scrapes the blade.* “You took it all off the lake.” *She doesn't sound angry. She sounds tired.* “Okay. No letter.” *A pause.* “I'll visit, though. Once. Bring skewers. He used to like them.”`,
        "No letter. One visit. Skewers. He's empty. I'm not. That's the difference between us now.", { awe: 2, trust: 1 }, { req: { flag: "qin_haoran_harvested" } }),
      o("charm", "He owes me his life. He'll answer a letter fast", "Write. He owes me his life. He'll answer before the ink's dry.",
        `*She snorts.* “He'll answer in three pages and thank you twice.” *She tears a page from the book.* “'Haoran. Beat your copy. Your luck's his luck's my partner's luck now. Funny, right? Come visit.'” *She folds it.* “He'll hate that. Good.”`,
        "Letter to a cousin who owes my partner his life. He'll come. He has to. Ha.", { affection: 2, awe: 1 }, { req: { flag: "qin_haoran_exploited" } }),
      o("intimate", "Not weird. You've won. Winners can be kind", "It's not weird. You've finally won. Winners get to be kind.",
        `*She blinks at you.* “Winners get to be kind.” *She sets the sabre down.* “Nobody told me that.” *She leans her head on your shoulder, in the middle of a battlefield.* “Forty-three. And I'm kind now. Huh.” *A pause.* “Don't tell Dugu Xue.”`,
        "Winners get to be kind. He's always telling me rules nobody told me. Good rules.", { affection: 3, trust: 1 }),
      o("noble", "Write it, and give it to the Queen to carry", "Write it, and ask the Queen to carry it north. Frostveil should hear it from her.",
        `*Her eyes go wide.* “The Queen. Carrying my letter.” *She considers.* “…She'd do it. She'd do it coldly and perfectly.” *She grins.* “Clan elders getting a letter from me, delivered by the Snow Queen. They'll faint.”`,
        "The Queen as my messenger. The elders will choke on their tea. Best letter ever.", { affection: 2, awe: 2 })
    )
  ),

  life(
    "qinshuang_life10",
    "The Last Page of the Tally",
    { afterTalk: "qinshuang_life09", restHours: 48, minChapter: 12 },
    "With the Pen of Heaven settled, Qin Shuang brought you both her notebooks, the old one and the new, and asked what goes on the last page.",
    S(
      `*Dawn, the arena, after everything. Qin Shuang sits on the steps with two notebooks on her knees: the battered old tally with 'FORTY-TWO' scrawled across a page, and a newer one, fat and dog-eared.* “Can't sleep. Heaven's done. Pen's done.” *She looks at the sky as if it owes her money and won't pay.* “Nobody's leaning on anything any more. I keep waiting for the gust.” *She holds up the old book.* “One page left. In each.”`,
      o("charm", "Read me the best entry in the new one", "Read me the best entry in the new book.",
        `*She flips, scarlet, and stops on a page.* “‘Fifty-three. He bet on me with an empress.’” *She flips again.* “'Eighty. Qin Lan beat a boy honestly and cried and I cried and he pretended he didn't see.'” *She closes it.* “That's the best one. You didn't see. Thanks.”`,
        "Read him eighty. He pretended not to see me cry again. Number two hundred and one.", { affection: 3 }, { req: { flag: "qinshuang_life_new_tally" } }),
      o("noble", "Ask what she feels, with nobody leaning", "What does it feel like, with nothing leaning on you?",
        `*She thinks, hard.* “Like the moment after a spar. When you've dropped the sabre and your arms are still ready.” *She flexes her hand.* “I don't know how to put my arms down.” *She looks at you.* “You're going to have to teach me. Like everything else.”`,
        "Arms still ready. Nothing to fight. He'll teach me to put them down. Slowly. I'll argue.", { trust: 3 }),
      o("intimate", "[Stopped counting] Ask why she still carries two books", "You stopped counting. Why are there still two books?",
        "*She looks at the new one as if it has betrayed her.* “It isn't a tally.” *She opens it: no marks, no numbers, only days, each with one line in her big careful hand.* “‘Rain. He burned the rice.’ ‘Lan laughed.’ ‘Nobody leaned.’” *She shuts it, scarlet.* “You said I didn't need the score. You were right. I still needed somewhere to put the days.”",
        "No score. Just days. He told me to stop counting and I did. I didn't stop writing. That's different. It is.", { affection: 3, trust: 3 }, { req: { flag: "qinshuang_life_no_tally" } }),
      o("villain", "Nothing's leaning. So now you lean on the world", "Nothing's leaning on you now. So now you lean on the world.",
        `*A slow grin spreads across her face.* “Me. Leaning.” *She stands, rolls her shoulders.* “Every arena. Every hall. Every clan that ever called someone a whetstone.” *She draws her sabre and looks at it.* “Okay. That I know how to do.”`,
        "Lean on the world. He gives me orders I like. That's not an order. It's a dare.", { awe: 2, affection: 1 })
    ),
    S(
      `*She turns the old notebook over in her hands.* “This was for losses. Everything they took.” *She sets it down.* “I want to leave something. When I'm old. When I'm a mean old woman shouting at students.” *She glares at you.* “Don't laugh. I'll be a great mean old woman.” *Short:* “What do I leave? I'm a sabre. Sabres don't leave things. They get passed on.”`,
      o("noble", "The Thunder-Sabre Hall. Every whetstone's home", "Your school. Every girl anyone ever called a whetstone, taught by you, forever.",
        `*She looks out at the arena, where Qin Lan and a dozen girls are already lined up for the dawn drill, without being told.* “Every whetstone.” *Her voice catches.* “Lan runs the drills now. She shouts THAT DOESN'T COUNT louder than me.” *She wipes her nose on her sleeve.* “Okay. That's the thing. That's what I leave.”`,
        "The Hall. Lan shouting my words. Girls who'll never be anyone's whetstone. That's a legacy.", { trust: 3, affection: 2, righteous: 1 }, { req: { flag: "qinshuang_life_school" } }),
      o("villain", "The title. First Sabre, held until someone takes it", "The title. First Sabre Under Heaven, held until someone can take it from you.",
        `*She grins.* “Nobody'll take it.” *She thinks.* “Dugu Xue's tried every year. Draws.” *She looks at the sabre.* “When someone does, I want it to be a girl from Frostveil they called a whetstone. Then I'll hand it over and buy her skewers.”`,
        "First Sabre till a whetstone takes it. That's my will. Short. Good.", { awe: 2, affection: 2 }, { req: { flag: "qinshuang_life_title_duel" } }),
      o("intimate", "Leave me. I'll be the one who remembers", "Leave me. I'll be the one who remembers every bout you ever fought.",
        `*She goes quiet, then scarlet, then quiet again.* “You'll outlive me.” *Not a question.* “I know. Ying Xue said. The Queen said.” *She grips your hand.* “Then remember them right. Every one. Especially the ones I won.” *Fiercely:* “And don't round up the ones you won.”`,
        "He'll remember. All of them. He'll cheat on the count. I'll haunt him about it.", { affection: 4, trust: 1 }),
      o("charm", "The skewer stall. A monument for the ages", "The skewer stall by the arena. Rename it after you. A monument.",
        `*She laughs so hard she drops both notebooks.* “Qin Shuang's Reparations.” *She wipes her eyes.* “That's… that's actually…” *She stops laughing.* “…I want that. I want people eating skewers after losing and not feeling bad about it.” *She punches your arm.* “You got me again.”`,
        "Qin Shuang's Reparations. Skewers for losers. Most honest monument in the provinces.", { affection: 3 })
    ),
    S(
      `*She opens the old tally to its last blank page and holds out the brush.* “You write the last line in the old one. Then I'll write the next line in the new one.” *She sets her jaw.* “And then the old one goes on the altar with the Queen's whetstone. Finished. No more losses.” *She waits, scarlet.* “Go on.”`,
      o("intimate", "Write her name. Just her name", "Write only her name, carefully, at the bottom of the last page.",
        `*She watches you write it.* *She drums her fingers on her sabre’s hilt.* “Not a score.” *Her voice is rough.* “Just me.” *She closes the old book, very gently, and takes the brush, and in the new book writes, in her big careful hand, your name.* “There,” *she says, quietly. Your name, said quietly.* “Mine.”`,
        "My name on the last page of the losses. His on the next page of mine. That's the whole story.", { affection: 4, trust: 2 }),
      o("noble", "Write: ‘Forty-one losses. Zero of them hers.’", "Write: ‘Forty-one losses. None of them were hers.’",
        `*She reads it, and her chin wobbles, and she scowls furiously to make it stop.* “None of them.” *She closes the book.* “You told me that the first day. I punched you.” *She takes the brush.* “In the new one I'm writing ‘Forty-two. All mine.’” *She does.*`,
        "None of them were mine. He said it on the first day. Now it's written. True forever.", { trust: 3, affection: 2 }),
      o("charm", "Write: 'That doesn't count.'", "Write, in big letters: 'THAT DOESN'T COUNT.'",
        `*She stares at it, then howls with laughter.* “THE WHOLE BOOK?” *She clutches her sides.* “Forty-one losses, and the last line says none of it counts!” *She wipes her eyes, takes the brush, and in the new book writes:* ‘Everything after this counts.’ *She looks at you.* “Everything.”`,
        "The losses don't count. Everything after does. He said it as a joke. It's the truest thing in either book.", { affection: 3, trust: 1 }),
      o("villain", "Write: ‘Heaven: 0. Qin Shuang: everything.’", "Write: ‘Heaven, nothing. Qin Shuang, everything.’",
        `*Her grin is ferocious.* “Heaven, nothing.” *She grabs the brush and underlines it twice, so hard it tears the page.* “Good. That's the score. Final.” *She closes the book with a bang.* “Now spar with me. Sun's up. I want to win something before breakfast.”`,
        "Final score. Heaven lost. I won. Now I want breakfast skewers. Life is good.", { awe: 2, affection: 2 })
    )
  ),
];

// =============================================================================================
// YING XUE — Corrupted Devotee, "the Hound of Cloudpeak". Where a hound sleeps, two knives and an heiress, the band
// that cast her out, first snow, a fox's illusions, a kill you wanted alive, a map of the north, the smell of ink,
// a guide's trap turned round, and the last hunt.
// Sets: yingxue_life_bed / _door (01) · _knives_pact / _linyu_truce (02) · _band_saved / _band_left (03) ·
// _leash_kept / _leash_loose (06) · _new_band / _lone_hunter (07)
// =============================================================================================

const yingxue: CompanionTalk[] = [
  life(
    "yingxue_life01",
    "Where a Hound Sleeps",
    { minMilestones: 5, restHours: 24 },
    "Ying Xue's first night wearing your runes ended with a dead hare on your pillow and a decision about where she sleeps.",
    S(
      `*You wake before dawn to the smell of fresh blood. A snow hare, very neatly killed, lies on the pillow beside your head. Ying Xue sits cross-legged at the foot of the bed in nothing but her wolf-fur cloak, the black-gold runes faint at her throat, cleaning her knife.* “Breakfast.” *Sniff.* “Don't say thank you. Rangers don't.”`,
      o("charm", "Eat it raw, to impress her", "Pick up the hare and ask if she'd like it raw or roasted.",
        `*She stops cleaning the knife.* “Raw?” *She looks at you with sudden, intense interest.* “…You'd do it. You'd actually do it.” *She takes the hare away.* “No. Roasted. I'm not having you sick on day one.” *Under her breath:* “Big Cat.”`,
        "He'd have eaten it raw. To impress me. Worked. Not telling him.", { affection: 3 }),
      o("noble", "Thank her anyway, plainly", "Thank you, Xue. It's a fine hare.",
        `*She sniffs the air.* “Said don't.” *She doesn't look at you.* “…Fine hare. Yes. Clean kill. Through the eye.” *She skins it with great concentration, ears faintly pink.* “Don't do that again. Makes my hands go wrong.”`,
        "He thanked me. Rangers don't. My ears went hot. Stupid ears.", { trust: 2, affection: 2 }),
      o("villain", "Ask what else she killed in the night", "And what else did you kill in the night, besides breakfast?",
        `*A slow, pleased smile.* “Nothing.” *She sniffs.* “Somebody's runner came up the east path at the third bell. Smelled of Tribunal ink. Heard me and went home.” *She tests the knife's edge.* “Let him go. Wanted him to tell them what's sleeping by your door now.”`,
        "He asked the right question. Not what I brought. What I didn't bring. He knows a hound.", { awe: 2, trust: 1 })
    ),
    S(
      `*She roasts the hare over the brazier, crouched, completely unselfconscious in the fur.* “Slept without the knife.” *She turns the spit.* “First time. Since the tomb. Put it under the bed and didn't touch it.” *She sniffs, frowning.* “Think it's the runes. Or you. Can't tell. Don't like not being able to tell.”`,
      o("intimate", "It's both. You're allowed to rest now", "It's both. You've got somebody keeping watch over you, for once.",
        `*She turns the spit very slowly.* “Watch over me.” *Long pause.* “Hound's supposed to watch the master. Not the other way.” *She looks at you sideways.* “…Do it anyway. Some nights. Not every night. I'll get soft.”`,
        "Somebody watching over me. Some nights. He'll do it every night. I'll pretend I don't notice.", { affection: 3, trust: 2 }),
      o("villain", "It's the runes. They mark you as mine", "It's the runes. Every beast in the north can smell whose you are now.",
        `*She touches the collar at her throat, and her eyes go half-lidded.* “Whose I am.” *She says it like tasting fresh snow.* “Good.” *She bites a piece of hare.* “Means I can sleep. Means anything that wants me has to go through you first. Nothing's that stupid.”`,
        "Marked. Owned. Safe. Same thing, from where I'm sitting. Good runes.", { awe: 2, affection: 2, corruption: 1 }),
      o("charm", "Suggest it was the warmest body in the room", "Practical woman. You slept next to the warmest body in the room.",
        `*She snorts.* “Practical.” *She hands you the first piece of hare, hot.* “Yes. Was very practical. Very warm.” *Deadpan:* “You snore like a bear in spring, Big Cat. Practical woman sleeps through it anyway.”`,
        "He used my own excuse on me. I'll let him have it. It wasn't the warmth.", { affection: 3 })
    ),
    S(
      `*She wipes her hands on the fur and looks at your bed, then at your door, with a tracker's frown.* “Hound's place is by the door. Rangers say. Anyone comes in, they go through the hound.” *She sniffs.* “Or the bed. Middle. Where it's warm.” *Flat:* “Can't do both. Choose. I'll do what you say, and I'll sulk if it's wrong.”`,
      o("intimate", "The bed. With me. Every night", "The bed. Beside me. The door can watch itself.",
        `*She looks at you the way she reads fresh snow: for where you have been, then nods once and climbs back in, cloak and all, and arranges herself against your side.* “Bed.” *Muffled, into your shoulder:* “Knife stays under it. In reach.” *A pause.* “Not sulking.”`,
        "Bed. He chose bed. I didn't sulk. I didn't know I was waiting for it.", { affection: 4 }, { setFlag: "yingxue_life_bed" }),
      o("villain", "The door. I want anything that comes to meet you first", "The door. I want anything that comes for me to meet your teeth first.",
        `*Her smile is a wolf's smile.* “Teeth first.” *She drags the wolf-fur to the threshold and lies across it, knife within reach, amber eyes half-shut and watching.* “Good.” *Pause.* “Come down here when it's cold. Door's draughty.”`,
        "The door. His door. Anything that wants him trips over me. Best place in the Pavilion.", { awe: 2, affection: 2 }, { setFlag: "yingxue_life_door" }),
      o("charm", "The door until midnight, the bed after", "Guard the door until the midnight bell. After that, bed, and that's an order.",
        `*She considers it like a trail.* “Shift work.” *Sniff.* “Rangers do it on long hunts.” *She curls up across the threshold.* “Midnight bell. If you're asleep, I'm waking you up cold.” *She does. Every night.*`,
        "Door till midnight, him after. He gave me both. Greedy. Fair.", { affection: 3, trust: 1 }, { setFlag: "yingxue_life_bed" })
    )
  ),

  life(
    "yingxue_life02",
    "Two Knives in the Pavilion",
    { afterTalk: "yingxue_life01", restHours: 30 },
    "Ying Xue and Hua Qian proposed that the Inner Pavilion be guarded by two knives. Zhao Linyu proposed otherwise, with an invoice.",
    S(
      `*The Inner Pavilion's courtyard. Ying Xue and Hua Qian, both on the mountain this week, lounge on opposite ends of a bench, sharing a brazier in comfortable, murderous silence. Zhao Linyu, up on caravan business, stands in front of them with a ledger.* *Linyu:* “Two armed killers in the women's quarters. The insurance alone…” *Ying Xue, without opening her eyes:* “Heiress smells nervous.” *Hua Qian:* “She always smells nervous. It's the abacus.”`,
      o("charm", "Sit down between the two killers", "Sit down on the bench between Ying Xue and Hua Qian.",
        `*They both shift to make room without looking.* *Linyu stares at the three of you.* “Oh, wonderful. Now he's a killer too.” *Ying Xue, eyes still closed:* “Always was. Heiress just didn't have the nose for it.”`,
        "Big Cat sat in the middle. Two knives, one cat. Linyu's face. Worth a winter.", { affection: 3 }),
      o("noble", "Ask what the knives are proposing", "What exactly are you two proposing?",
        `*Ying Xue sniffs and sits up.* “Two watches. Day and night. Her by day; she's prettier in daylight.” *Hua Qian smiles thinly.* “And she by night. She can't see in daylight; it's all that snow.” *Ying Xue:* “Anything comes into the Pavilion, it smells like blood before it smells like perfume.”`,
        "He asked for the plan. Hua Qian and me, we had one. He listened. Linyu didn't.", { trust: 3 }),
      o("villain", "Tell Linyu the knives stay", "The knives stay, Linyu. Send the insurance bill to me.",
        `*Linyu's jaw tightens.* “Fine.” *She writes something.* “Billed.” *She turns on her heel.* *Ying Xue opens one eye and watches her go.* “Big Cat picked the knives.” *Satisfied:* “Hua Qian. You owe me a skewer.”`,
        "He picked us. In front of the heiress. Hua Qian bet he'd waffle. She owes me.", { awe: 2, affection: 1 })
    ),
    S(
      `*Later, the two of you walking the Pavilion's outer wall at dusk. Ying Xue sniffs the air every twenty paces.* “Heiress tried to buy my maps, once. I sent her a map to a bear den.” *Sniff.* “Bear ate two of her caravan guards. Didn't mean that. Meant to make her look stupid.” *She doesn't look at you.* “She's never forgiven me. Fair. I've never said sorry. Rangers don't.”`,
      o("noble", "Tell her this once, a ranger could", "Rangers don't. Hounds of Cloudpeak might, once.",
        `*She walks ten paces in silence.* “Might.” *Sniff.* “Two guards. Didn't know them. Families, probably.” *She scowls at the wind.* “…Heiress counts things. Bet she counted them.” *Flatly:* “Fine. Thinking about it. Don't push.”`,
        "Two guards. I never thought about their names. He made me think. I hate thinking at dusk.", { trust: 3, righteous: 1 }),
      o("villain", "A bear den's a fair answer to a buyer", "Anyone who tries to buy a tracker's maps deserves the bear.",
        `*Her mouth twitches.* “Thought so too.” *Sniff.* “Hua Qian laughed for a week.” *She glances at you.* “You'd have sent her to the bear too.” *Not a question.*`,
        "He'd have sent the bear map. We're the same animal. Good.", { awe: 2 }),
      o("intimate", "Ask why it still bothers her", "It still bothers you. I can tell. Why?",
        `*She stops walking.* “…Can tell?” *Narrow look.* “You're not supposed to smell things. That's mine.” *She sniffs the air.* “Because she's yours too. Heiress. Big Cat's. Pack, now.” *Grudging:* “Rangers don't fight inside the pack. I'm doing it wrong.”`,
        "Pack. I said pack about the heiress. He heard it before I did.", { affection: 3, trust: 1 })
    ),
    S(
      `*At the end of the wall, Ying Xue stops and sniffs toward the lit window of Linyu's counting room, where an abacus is clicking furiously.* “Two choices, Big Cat.” *Flat.* “Hua Qian and me make it official. The Two Knives of the Pavilion. Heiress hates it, gets used to it.” *She flips a knife and catches it without looking.* “Or I go up there and…” *She grimaces as if the words taste bad.* “Make peace. Somehow. Don't know how. Never done it.”`,
      o("villain", "Make it official. The Two Knives", "Make it official. The Two Knives of the Inner Pavilion. Linyu will adjust.",
        `*Her eyes gleam.* “Two Knives.” *She whistles, sharp; Hua Qian appears on the roof as if summoned.* “Big Cat says yes.” *Hua Qian:* “Of course he does.” *By morning there are two thin knife-marks cut into the Pavilion's gatepost, one high, one low. Nobody asks.*`,
        "Two Knives. Official. Marks on the gate. Linyu will invoice us. Let her.", { awe: 2, affection: 2 }, { setFlag: "yingxue_life_knives_pact" }),
      o("noble", "Go up. Bring her something you killed", "Go up there. Bring her something you killed. It's how you say sorry without the word.",
        `*She stares at you.* *Then she disappears into the dusk.* *An hour later, the abacus stops clicking. A fine white fox pelt, perfectly cured, clearly days of work, lies across Linyu's desk, with a crude map drawn on the inside: the real way through the northern passes, every caravan-safe route.* *Linyu's voice, through the window, very quietly:* “…Oh.”`,
        "Brought her the real map. Inside a pelt. Never said the word. She heard it.", { trust: 3, affection: 2 }, { setFlag: "yingxue_life_linyu_truce" }),
      o("charm", "Both. Two Knives, and one bribe for the heiress", "Both. The Two Knives, and bring Linyu something nice, so she can't object.",
        `*She sniffs, considering.* “Bribe the heiress.” *She thinks about it.* “Mink. Southern mink. She likes mink.” *Pause.* “I burned the last one.” *She sighs.* “Fine. I'll catch her a mink. Then she shuts up about the knives.” *She does, and Linyu does, almost.*`,
        "Caught the heiress a mink. She took it. Two Knives stay. Big Cat's a merchant at heart.", { affection: 3 }, { setFlag: "yingxue_life_knives_pact" })
    )
  ),

  life(
    "yingxue_life03",
    "The Band That Cast Her Out",
    { afterTalk: "yingxue_life02", restHours: 40 },
    "The tundra rangers who called Ying Xue a kinslayer were trapped in a star-tomb. Their chief sent for the only tracker who'd ever walked out of one.",
    S(
      `*A ranger stumbles into the Grand Mountain Gate at dawn, half-frozen, a bone token in his fist. Ying Xue takes one look at the token and doesn’t move.* “Ma Shen's,” *she says.* “Chief of the band. Lu's sworn brother.” *She doesn't take it.* “Said I chose the band over Lu, then made sure the band never forgot it.” *The ranger gasps out the rest: the band went into a new star-tomb, the door sealed behind them. Eleven alive. Four days of air.*`,
      o("noble", "Ask her what she wants to do", "Ask her, quietly, what she wants to do.",
        `*She stares at the token.* “Want.” *Sniff.* “Want them to rot.” *She burrows into her fur.* “Want to be the one who walks in and walks them out, so Ma Shen has to look at me.” *She looks at you.* “Both. Same time. Rangers have a word for that. It's not a nice word.”`,
        "He asked what I want. I said both. He didn't flinch. Neither did I.", { trust: 3 }),
      o("villain", "Point out that eleven rangers is a fine debt to hold", "Eleven rangers who owe you their lives is a very useful thing to own.",
        `*She considers it, cold and practical.* “A band that owes the Hound.” *Sniff.* “They'd track for Cloudpeak. Every tomb in the north.” *She takes the token.* “That's a reason. Not my reason. Good enough.”`,
        "He saw the band as a pack I could own. Not wrong. Not why I'm going. Close.", { awe: 2, trust: 1 }),
      o("intimate", "Take her hand. Whatever she decides, you're coming", "Take her hand. Whatever she decides, you're coming with her.",
        `*She looks at your hand on hers.* “Coming.” *Long pause.* “Last time I went into a tomb for someone, I went alone. Three years.” *She closes her fingers.* “Not alone. Okay. That changes the math.”`,
        "Not alone. He said it first. Three years alone in a tomb and he just says it.", { affection: 3, trust: 1 })
    ),
    S(
      `*The new star-tomb, two days north. The sealed door is a slab of star-iron, and behind it, faintly, someone is banging.* *Ying Xue stops dead. Her hand goes to Lu's rusted knife.* *For a long time she just stands there, listening to the banging, and you can see seven years pass across her face.*`,
      o("intimate", "Put your hand over hers on the knife", "Put your hand over hers, on Lu's knife, and say nothing.",
        `*Her breathing slows.* “Same sound.” *Very flat.* “Exactly the same.” *She closes her eyes.* “I held a door. He banged. I held it.” *She opens them.* “Different door. Different side. I'm on the outside this time.” *She draws the knife.* “Okay.”`,
        "Same sound. Different side. He held my hand on Lu's knife. I could breathe again.", { affection: 3, trust: 2 }),
      o("noble", "Tell her: this time, you open it", "This time you're on the outside, Xue. This time you open it.",
        `*Amber eyes, unblinking.* “Open it.” *She steps up to the slab and lays her palm on it.* “Rangers. It's Ying Xue.” *The banging stops.* *Then, through the stone, an old man's voice, cracked:* “…Xue?”`,
        "This time I open it. He said it like it was simple. It was.", { trust: 3, righteous: 1 }),
      o("villain", "Wait. Let them bang a little longer", "Wait. Let them bang a while longer. Let Ma Shen know who's on this side.",
        `*She looks at you.* *Then at the door.* *She sits down on the cold floor with her back against the slab, and listens to the banging for an hour, eyes half-closed.* *Then she stands, and knocks back, three times.* “Ma Shen. It's the kinslayer.”`,
        "An hour. I let them bang an hour. Same as Lu. Then I knocked. That's fair. I think that's fair.", { awe: 2, corruption: 2 })
    ),
    S(
      `*The door can be opened, with your strength and her knowledge of the seals. The star-beast that guards this tomb is stirring further in; open it, and you'll have to hold the passage while eleven rangers crawl out. Ma Shen's voice comes through the stone, hoarse.* “Xue. Didn't send for you to forgive us. Sent because you're the only one who walks out of these.” *A long silence.* “Lu would've wanted us to ask.”`,
      o("noble", "Open it. Hold the passage together", "Open it. We hold the passage together while every one of them walks out.",
        `*It takes the two of you to hold the beast back. Eleven rangers crawl past you, one by one. Ma Shen is last, old, frostbitten, and he stops in front of Ying Xue.* “Kinslayer,” *he says.* *Then he kneels in the tomb dust.* “Sorry. Seven years slow.” *She looks at him a long time.* “…Same,” *she says.*`,
        "Ma Shen knelt. Said sorry. Seven years slow. Same words I said to Lu. We're square. Strange.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "yingxue_life_band_saved" }),
      o("villain", "Open it, for a price: the band swears to her", "Open it, on one condition. The band swears to the Hound of Cloudpeak, or the door stays shut.",
        `*She relays it through the stone, flat.* *A long silence. Then Ma Shen:* “…Sworn.” *You open it. Eleven rangers crawl out and kneel to her, one by one, in the tomb dust.* *Ying Xue looks down at them, collar gleaming.* “Up. You track for Cloudpeak now.” *To you, quietly:* “Feels good. Shouldn't. Does.”`,
        "Eleven rangers kneeling to me. The band that spat at me. Big Cat bought them for me with a door.", { awe: 3, corruption: 2 }, { setFlag: "yingxue_life_band_saved" }),
      o("intimate", "Leave it to her. It's her door", "This is your door, Xue. Your choice. I'll back either one.",
        `*She stands with her hand on the slab for the time snow takes to fill a footprint.* *Then she turns away from it.* “No.” *Ma Shen's voice calls her name through the stone.* *She doesn't stop walking.* *Outside, in the snow, she says, very flat,* “They have three days. There's a back tunnel. I told Ma Shen where, seven years ago. He didn't believe me.” *She sniffs the wind.* “Let's see if he listens now.”`,
        "Didn't open it. Told them the back way seven years ago. They'll live if they listen. My choice. Mine.", { affection: 2, trust: 2, awe: 1 }, { setFlag: "yingxue_life_band_left" })
    )
  ),

  life(
    "yingxue_life04",
    "First Snow",
    { afterTalk: "yingxue_life03", restHours: 36 },
    "The first snow of the year fell on Cloudpeak, and Ying Xue took you hunting in it. She was not interested in deer.",
    S(
      `*The first snow, falling thick and silent before dawn. Ying Xue is at your door in her white wolf-fur, bow on her back, eyes bright.* “First snow. Best tracking of the year. Everything leaves a mark.” *Sniff.* “Come. Hunt with me.” *She looks you up and down.* “Wear less. You'll be warm enough. I'll see to it.”`,
      o("charm", "Ask what exactly we're hunting", "What exactly are we hunting today?",
        `“Deer.” *Deadpan.* *She turns and walks into the snow.* *Ten paces on:* “Maybe.” *Twenty paces on:* “Probably not deer.” *She doesn't look back.* “Keep up, Big Cat.”`,
        "He asked what we're hunting. I said deer. He didn't believe me. Good. Smart cat.", { affection: 3 }),
      o("noble", "Follow her into the snow, matching her silence", "Follow her into the snow without a word, stepping in her tracks.",
        `*She notices by the third step.* *She doesn't say anything, but she slows down, just enough, and begins making her stride shorter, so yours fit.* *An hour in, she says without turning,* “You walk quiet. For a cat.”`,
        "He stepped in my tracks. All morning. Nobody's followed me that close since Lu.", { trust: 2, affection: 2 }),
      o("villain", "Tell her you'll be the one hunting her", "Go ahead. Give me a hundred breaths' start, and I'll hunt you.",
        `*Her eyes flare.* “Hunt me.” *A slow wolf's smile.* “In first snow. Where everything leaves a mark.” *She drops the bow in the snow at your feet.* “Hundred breaths. Count slow.” *She's gone.*`,
        "He wants to hunt me. In first snow. I've been the hound my whole life. Never once the hare.", { awe: 2, affection: 2 })
    ),
    S(
      `*Deep in the snowbound pines, the world gone white and silent. You've found her (or she's let you find her) at the edge of a hot spring steaming in a hollow of black rock, snow melting as it falls on the water.* *She's crouched on a stone, cloak off, watching you come with half-lidded amber eyes.* “Took you long enough.” *Sniff.* “Smelled you from the ridge. Waited.”`,
      o("intimate", "Kneel in the snow in front of her", "Kneel in the snow in front of her stone, so your eyes are level.",
        `*Something shifts in her face.* “Kneeling.” *She reaches out and puts one cold hand flat on your chest.* “Hound kneels. Not the cat.” *Her voice drops.* “…Don't get up yet.”`,
        "He knelt in the snow for me. Hound's supposed to kneel. He did it anyway. My throat went tight.", { affection: 4 }),
      o("charm", "Point out the snow's melting on her shoulders", "The snow's melting on your shoulders. You must be very warm.",
        `“Am.” *She looks down at herself, then at you.* “Ran hard. Rangers run hot.” *She tilts her head toward the steaming water.* “Spring's warmer.” *She stands, and the white winter silks she was wearing slide off into the snow.* “Practical.”`,
        "He noticed the snow melting. Of course he noticed. That's what I wanted him to notice.", { affection: 3, awe: 1 }),
      o("villain", "Tell her you've caught her, and claim her", "Tell her she's been caught, fair and square, and now she's yours.",
        `*She doesn't move.* “Caught.” *Her nostrils flare once, taking your scent off the wind, eyes gleaming.* “Rangers' rule. Whoever tracks the quarry…” *She slides off the stone toward you.* “…eats it.”`,
        "Caught. In first snow. Fair and square. I let him. Mostly. He tracked well.", { affection: 3, corruption: 1 })
    ),
    S(
      `*The hot spring steams. Snow falls into it and vanishes. She pulls you into the water, and the cold and the heat hit at once, and her laugh is low and wild in the white silence.* “Nobody for ten li.” *Her hands are already busy.* “Wind's from the north. Nothing can smell us. Nothing can hear us.” *Her teeth graze your ear.* “Make some noise, Big Cat.”`,
      fade("intimate", "‘Every winter. Every first snow.’", "Every first snow. Here. You and me.",
        `*She goes still for just a heartbeat.* “Every.” *Then her arms lock around your neck and she pulls you under the steam, and the snow goes on falling quietly into the spring.*`,
        "Every first snow. He said it. Every winter, like I asked once. He remembers everything I ask.", { affection: 4 }),
      fade("villain", "'I caught you. Now I'm eating.'", "I caught you, Xue. Now I'm eating.",
        `*Her eyes go dark.* “Rangers' rule,” *she breathes approvingly,* *and lies back against the black rock in the steam, and the noise you both make scares every bird out of the pines.*`,
        "He used the rangers' rule on me. Every bird for ten li left. Good hunt.", { affection: 3, awe: 1 }),
      fade("charm", "‘Practical woman. Very practical.’", "Very practical, Xue. Very, very practical.",
        `*She laughs, a real, startled laugh that echoes off the rocks.* “Shut up.” *She drags you deeper into the water by your collar.* “Shut up and be practical.”`,
        "He laughed at my excuse. I laughed back. In a spring, in the snow. I don't laugh.", { affection: 3 })
    )
  ),

  life(
    "yingxue_life05",
    "A Nose for Foxes",
    { afterTalk: "yingxue_life04", restHours: 36, minChapter: 9 },
    "In the Velvet Abyss after the coup, Ying Xue hunted Cardinal Yin's men through a city of illusions. A nine-tailed fox tried to distract her. With you.",
    S(
      `*The Velvet Abyss, the night after the eclipse coup. The city is a maze of silk and smoke, and half of what you see isn't there: fox-fire illusions spun by Mei Ying to confuse the Cardinal's fleeing men.* *Ying Xue moves through it as if it isn't there at all, nose up.* “Illusions smell of nothing.” *Sniff.* “Cardinal's men smell of incense and fear. Six of them. That way.”`,
      o("noble", "Follow her lead, no questions", "Follow her lead through the illusions without a single question.",
        `*She leads you through a wall that isn't a wall, across a bridge that's actually a bridge, down an alley full of phantom lanterns.* “Good,” *she mutters.* “Didn't ask. Most people ask. Then they stop to look. Then they get lost.”`,
        "He didn't ask. Followed my nose. Trusted it more than his eyes. That's what a cat does with a hound.", { trust: 3 }),
      o("charm", "Ask if she can smell the fox, too", "Can you smell the fox who made all this?",
        `“Everywhere.” *Disgusted.* “Peaches and smoke and trouble.” *Sniff.* “She's watching us. Up there, on the roof.” *She doesn't look up.* “Nine tails. Showing off.”`,
        "He asked about the fox. The fox is watching him. I don't like how she watches.", { affection: 2, awe: 1 }),
      o("villain", "Tell her: alive. I want them talking", "I want them alive, Xue. Every one. They know where the Cardinal ran.",
        `*She nods once, flat.* “Alive.” *A pause.* “Talking's easy. Rangers know how.” *She draws Lu's old knife.* “Alive, with all their fingers. Not promising toes.”`,
        "Alive. Big Cat wants them talking. I can make anything talk. Toes are negotiable.", { awe: 2, trust: 1 })
    ),
    S(
      `*A courtyard full of lanterns. Suddenly there are three of you standing in it: you, and two perfect copies of you, all smiling. One of the copies holds out a hand to Ying Xue and says, in your exact voice,* “Come here, Xue. This way.” *From the roof, Mei Ying laughs, delighted.* “Which one's yours, little wolf?”`,
      o("charm", "Say nothing. Let her sniff it out", "Say nothing at all. Fold your arms and let her work.",
        `*She doesn't even look at the copies. She walks straight past both of them to you, grabs your collar, and sniffs your throat, very thoroughly.* “This one.” *She turns to the roof.* “Others smell of peaches.” *Mei Ying, pouting:* “You didn't even look.” *Ying Xue:* “Don't need to.”`,
        "Didn't look. Smelled him. Ink and cold iron and something nobody else has. Mine.", { affection: 3, awe: 1 }),
      o("intimate", "Call her by a name only you use", "Say her name, quietly, the way you only say it at night.",
        `*Her head snaps toward you before you've finished.* *She crosses the courtyard in four strides and doesn't stop until she's pressed against you.* “Cheat,” *she breathes.* *To the roof, without turning:* “Fox. Copy that one. I dare you.”`,
        "He said it the night way. In front of the fox. That's not fair. That's mine.", { affection: 4 }),
      o("villain", "Tell Mei Ying the next illusion of you costs a tail", "Warn Mei Ying, pleasantly, that the next copy of me she makes costs her a tail.",
        `*The copies vanish.* *Mei Ying lounges on the roof edge, all nine tails flicking, unbothered.* “Possessive. I like it.” *Ying Xue looks up at her, then at you, then back.* “Big Cat. She likes it.” *Flat:* “I'll take the tail myself. Later.”`,
        "He threatened the fox for me. Fox liked it. I'll be watching the fox. Closely.", { awe: 2, affection: 1 })
    ),
    S(
      `*Dawn. Six of the Cardinal's men kneel in the courtyard, tied with ranger's cord, alive; Ying Xue has kept her word on fingers. One of them, an older man in grey, smells different to her. She keeps sniffing him, frowning.* “This one's not incense.” *Sniff.* “Tribunal ink. Like the scout at your door, back then.” *She looks at you, eyes narrow.* “Same office. Maybe the same master.”`,
      o("noble", "The scout I sent home. His master kept him on", "The scout I sent home. His master never stopped watching.",
        `*She nods slowly.* “Mercy has a long trail.” *She doesn't sound angry. She sounds like she's reading tracks.* “You let one go. He went home and told them where to send six more.” *Sniff.* “Still glad you let him go?” *She waits for the answer.*`,
        "Big Cat's mercy came back on him. He'll do it again anyway. That's the kind of cat he is.", { trust: 2, awe: 1 }, { req: { flag: "yingxue_scout_spared" } }),
      o("villain", "The scout who didn't go home. His master noticed", "The scout who never went home. His master noticed the silence.",
        `*A slow, satisfied nod.* “Silence is a message.” *She crouches in front of the man in grey.* “Your friend on the river. He didn't go home. You're going to tell us everything, and maybe you do.” *The man starts talking before she's finished.*`,
        "Dead scouts make the live ones talk. Big Cat's rule. Mine now too.", { awe: 3 }, { req: { flag: "yingxue_scout_killed" } }),
      o("charm", "Hand them to Mei Ying. She'll make them dream it out", "Give them to the fox. Let her dream the truth out of them.",
        `*Ying Xue's lip curls.* “Fox.” *She looks up at the roof.* *Mei Ying blows her a kiss.* *Ying Xue sighs.* “…She'd be good at it.” *Grudging:* “Fine. Fox gets them. I get to watch.” *By noon, the man in grey has told the fox everything, and Ying Xue has been, under protest, impressed.*`,
        "Gave the fox my catch. She was good. Hate it. Watching her work, I learned something. Hate that more.", { affection: 2, awe: 1 }),
      o("noble", "Ask her what she'd do with them", "These are your catch, Xue. What would you do?",
        `*She sniffs the six of them, one by one, slowly.* “Four are hired swords. Smell of cheap wine. Send them home.” *She stops at the man in grey.* “This one comes with us. Questions.” *She looks at you.* “And the last one's a cook. Smells of onions. Abyss needs cooks.” *She cuts his cords.*`,
        "My catch, my call. He let me. I sorted them like a ranger sorts a bag. Fair.", { trust: 3, affection: 1 })
    )
  ),

  life(
    "yingxue_life06",
    "The Wrong Throat",
    { afterTalk: "yingxue_life05", restHours: 30, minChapter: 9 },
    "In the Upper Citadel, Ying Xue killed a Tribunal minister you had wanted alive. Then you had the first real fight of your life together.",
    S(
      `*The Upper Citadel. You come down the white jade corridor to find Ying Xue crouched over a body in a minister's robes, wiping Lu's knife on his sleeve. Minister Wen of the Tribunal's Ledger Office: the man you had spent a month arranging to turn.* *She looks up, completely calm.* “Smelled him plotting. Third time this week. He was going to poison your wine at the ninth bell.” *She stands.* “Not any more.”`,
      o("villain", "Tell her coldly she's ruined a month's work", "That man was mine to turn, Xue. A month of work. You've ruined it.",
        `*Her eyes narrow.* “Yours to turn.” *Flat.* “He was going to poison you.” *She sheathes the knife with a sharp click.* “Next time I'll wait till you've drunk it. Then you can turn him while you die.”`,
        "He's angry. At me. For keeping him alive. I don't understand cats.", { awe: 1, affection: -2 }),
      o("noble", "Ask her why she didn't come to you first", "Why didn't you come to me first, before you struck?",
        `*She stares at you as if you've asked why she breathes.* “Hound doesn't ask. Hound smells the threat. Hound bites.” *Sniff.* “That's what you put the collar on for.” *Her jaw tightens.* “Or isn't it?”`,
        "He asked why I didn't ask. Hound doesn't ask. Does it? Is that what he wanted? I don't know now.", { trust: 1, affection: -1 }),
      o("charm", "Try a joke: was the wine at least good?", "Was it at least good wine he was planning to poison?",
        `*She doesn't smile.* “Not funny.” *She steps over the body.* “He was going to kill you, and you're making a joke, and you're angry.” *She passes you without looking.* “Don't follow me, Big Cat. Not tonight.”`,
        "He made a joke over the body. Usually I like that. Tonight it smelled like he didn't care what I did for him.", { affection: -2, awe: 1 })
    ),
    S(
      `*You find her hours later on the Citadel's outer wall, sitting on the edge above a thousand li of cloud, wolf-fur pulled tight.* *She doesn't turn.* “Rangers have a word for a hound that bites the wrong throat. Means 'put down'.” *Her voice is flat as ice.* “Is that what you came to say?”`,
      o("intimate", "Sit beside her. Tell her you were frightened", "Sit beside her on the edge. Tell her the truth: you were frightened for her, not angry at her.",
        `*Wind moves. She lets it.* “Frightened.” *Sniff.* “Why. I'm the one with the knife.” *You tell her: a Tribunal minister dead in the Citadel, with her scent all over the corridor; what the Tribunal does to those who kill their own.* *Her hand slowly finds yours on the cold stone.* “…Oh.” *Very quiet:* “You weren't angry at the bite. You were scared they'd bite back.”`,
        "He was scared for me. Not of me. I had the trail backwards. I never get trails backwards.", { affection: 3, trust: 2 }),
      o("noble", "Apologise for how you spoke, not what you meant", "I'm sorry for how I said it. I'm not sorry I'd rather you ask.",
        `*She turns her head and looks at you, really looks.* “Not sorry for the asking.” *She considers it like an unfamiliar track.* “…Fair. Honest.” *She turns back to the clouds.* “Don't know how to ask. Hounds don't. You'll have to teach me. I'll be bad at it.”`,
        "He apologised for the snarl, not the rule. That's honest. I can work with honest.", { trust: 3 }),
      o("villain", "Tell her a hound that thinks is worth ten that bite", "A hound that thinks before it bites is worth ten that don't. I want you to be the first kind.",
        `*She sniffs, slowly.* “Ten hounds.” *She looks at you sidelong.* “You want a clever hound.” *Her mouth twitches, just barely.* “Clever hounds are dangerous. They bite the master too.” *She tilts her head to the wind.* “…Fine. I'll think. Then I'll bite.”`,
        "Clever hound. He wants the dangerous kind. Of course he does. Big Cat.", { awe: 2, trust: 1 })
    ),
    S(
      `*The clouds turn gold with sunset. She pulls Lu's knife from her belt and lays it across her knees.* “So.” *Flat.* “New rule. You make it. I keep it.” *She touches the collar at her throat.* “Leash short: I ask before every bite. Or leash long: I bite what I smell, and you clean up after.” *She looks at you.* “Pick. I'll sulk either way. Then I'll stop.”`,
      o("noble", "Short. Ask first, unless I'm in danger that moment", "Ask first, every time, unless the danger is right in front of you, that very moment.",
        `*She turns the rule over carefully.* “Ask first. Unless the knife's already moving.” *She nods once.* “Good rule. Clear trail.” *She sheathes Lu's knife.* “Minister Wen: his knife wasn't moving yet.” *Gruff:* “I should've asked. …Sorry. There. Rangers don't. Hound does.”`,
        "Ask first unless it's moving. Good rule. And I said sorry. To him. On a wall above Heaven.", { trust: 3, affection: 2 }, { setFlag: "yingxue_life_leash_kept" }),
      o("villain", "Long. I'll clean up. I always do", "Long. Bite what you smell. I'll clean up after you. I always do.",
        `*Her eyes gleam in the gold light.* “Long.” *She slides a little closer on the wall.* “You'll clean up.” *Sniff.* “Tribunal won't like it.” *A slow wolf's smile.* “Good. Let them smell me in every corridor.”`,
        "Long leash. He'll clean up. That's not freedom, that's trust with teeth. Best kind.", { awe: 2, affection: 2, corruption: 2 }, { setFlag: "yingxue_life_leash_loose" }),
      fade("intimate", "No leash tonight. Come back to my chamber", "No more rules tonight, Xue. Come back to my chamber. We'll fight about it tomorrow.",
        `*She holds your gaze, then stands and pulls you up off the wall's edge by your collar.* “Tomorrow.” *She doesn't let go of the collar all the way down the corridor.* *At your door, she pushes you through it, rough and fierce.* “Make up first,” *she growls.* “Rules after.”`,
        "Made up before the rules. Rough. Good. Rules in the morning. Short leash. I'll tell him at breakfast.", { affection: 4 }, { setFlag: "yingxue_life_leash_kept" })
    )
  ),

  life(
    "yingxue_life07",
    "A Map of the North",
    { afterTalk: "yingxue_life06", restHours: 36 },
    "Ying Xue unrolled a map of every star-tomb in the north and told you what she wants: the whole frozen dark, hers to keep.",
    S(
      `*She spreads a hide across your desk, scraped thin and covered in charcoal: the whole frozen north, every glacier, every pass, and forty-one black marks.* “Star-tombs.” *Sniff.* “Every one I know. Twelve I've walked. Nine robbed. Three sealed.” *She taps a mark near the edge.* “Lu's tomb.” *She taps another.* “The one with Haoran's name.” *She looks at you.* “Rangers map passes. Not tombs. Want to.”`,
      o("noble", "Ask why. Not the how", "Why do you want this, Xue? Not how. Why.",
        `*She watches you the way she watches a trail.* “Because people go in and don't come out.” *Flat.* “Rangers. Treasure-hunters. Lucky boys looking for inheritances. Brothers.” *She traces Lu's tomb with a finger.* “If someone knew every one, maybe fewer go in blind.”`,
        "He asked why. I said it. Lu. It's always Lu. He didn't say so. He knew.", { trust: 3 }),
      o("villain", "Every inheritance in the north, catalogued for Cloudpeak", "Every inheritance Heaven ever buried for a lucky boy, catalogued for Cloudpeak.",
        `*Her eyes gleam.* “Every one.” *She taps the hide.* “Heaven buries treasures for its heroes. Swords, manuals, sleeping spirits. Waiting.” *A wolf's smile.* “We get there first. Every time. Lucky boys find empty rooms and a note: ‘Too slow.’”`,
        "Rob Heaven's pantry before the heroes get there. Big Cat thinks big. I like big.", { awe: 3, corruption: 1 }),
      o("charm", "Ask if I get to come on every expedition", "Do I get to come on every expedition? I've heard there are hot springs.",
        `*She snorts.* “Hot springs.” *Sniff.* “Seven, on the map. I marked them.” *She points, unembarrassed.* “Red circles.” *A pause.* “Planned the route around them.”`,
        "Seven red circles. He noticed. I planned it. He'll come. Every time.", { affection: 3 })
    ),
    S(
      `*She rolls a stone across the map, idly.* “Problem.” *Flat.* “Forty-one tombs. One hound. Takes my whole life. Takes me away from you for seasons.” *Sniff.* “Or… I make a band. Rangers. Trained right. Mine. Tomb-wardens.” *She doesn't look up.* “Never led anyone. Always went alone. Even with the old band. Point, never chief.”`,
      o("intimate", "Tell her she'd be a good chief", "You'd be a good chief. You already keep everyone alive. You just never admit it.",
        `*She stops the stone.* “Keep everyone alive.” *She thinks about it.* “Qin Shuang. Hua Qian. The heiress's caravans, now.” *Sniff.* “…Ma Shen's band.” *She looks at you sideways.* “Didn't notice. You noticed.”`,
        "I keep everyone alive. He said it like it was obvious. I never noticed. He notices everything.", { affection: 3, trust: 1 }),
      o("noble", "Ma Shen's band owes you. Start there", "Start with Ma Shen's band. Eleven rangers who know what you did for them.",
        `*She nods slowly.* “Eleven.” *She considers.* “Ma Shen's old. He'd teach. Young ones need teaching.” *Grudging:* “…They'd follow me. Now. Wouldn't have before the door.” *She marks something on the hide.* “Start there.”`,
        "Ma Shen's band. They'd follow the kinslayer now. That's because of a door. And a cat.", { trust: 3, affection: 1 }, { req: { flag: "yingxue_life_band_saved" } }),
      o("villain", "Alone is better. Bands get people killed", "Alone is better. Bands get brothers killed. You know that best.",
        `*She sniffs the air.* *Then she nods, once.* “Know that best.” *She looks at Lu's tomb on the map for the length of a tracker’s wait.* “Alone. Always worked.” *Flat:* “Seasons away, though. You'll miss me.” *Not a question.*`,
        "Alone. He's right. He said the cruel true thing. I needed someone to say it.", { awe: 2, trust: 1 })
    ),
    S(
      `*She rolls up the hide and ties it with ranger's cord.* “Decide with me, Big Cat. Wardens of the Star-Tombs. A band, mine, for Cloudpeak. Slow. Seasons home, seasons gone, but not alone.” *Sniff.* “Or the old way. Me and the map and the dark. Faster. Lonelier.” *She holds the roll out.* “Your seal goes on whichever.”`,
      o("noble", "The Wardens. Your band, your rules", "The Wardens of the Star-Tombs. Your band, your rules, Cloudpeak's banner.",
        `*She takes your seal and presses it into the cord's knot herself, hard.* “Wardens.” *She tries the word.* “Rule one: nobody goes in blind. Rule two: nobody gets left behind a door.” *Her voice catches, just slightly.* “Rule three: Big Cat gets the hot springs.”`,
        "Wardens. Rule two is for Lu. Nobody behind a door. That's mine to keep now.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "yingxue_life_new_band" }),
      o("villain", "The old way. Every tomb is yours alone", "The old way. Every tomb is yours. Nobody else's hands on Heaven's treasures.",
        `*A slow, satisfied nod.* “Mine.” *She tucks the roll inside her fur.* “Gone by spring. Back by first snow.” *She looks at you.* “Hot spring, first snow. You remember.” *She leans close and sniffs your throat once, as if memorising.* “So I can find you after.”`,
        "Alone, and his. Back by first snow. He'll be at the spring. He'll be there.", { awe: 2, affection: 2 }, { setFlag: "yingxue_life_lone_hunter" }),
      o("intimate", "A band, and I walk the first tomb with you", "A band. And I walk the first tomb with you, at the front. Then they follow.",
        `*She stares at you.* “The front.” *Silence.* “Point position. That's mine.” *Sniff.* “…Share it. Once. First tomb.” *She grips your wrist, hard.* “If something comes through a door, I'm holding it. Not you. That's the rule.”`,
        "First tomb, side by side. He'll want to hold the door. I won't let him. That's love, for rangers.", { affection: 3, trust: 2 }, { setFlag: "yingxue_life_new_band" })
    )
  ),

  life(
    "yingxue_life08",
    "You Smell of Ink",
    { afterTalk: "yingxue_life07", restHours: 40, minChapter: 11 },
    "After the Starfall Court, Ying Xue told you that you'd started to smell of the Script. She had her own way of covering it.",
    S(
      `*Night, after the Starfall Court. She comes to your chamber without knocking, as always, and stops dead in the doorway, sniffing. Her hackles (there's no other word) are up.* “Big Cat.” *Her voice is very low.* “You smell of ink.” *She doesn't come closer.* “Old ink. Same as the lucky boys smell. Same as the tomb door with Haoran's name.” *She grips Lu's knife.* “What did the star-woman do to you?”`,
      o("noble", "Tell her the truth Xing Lan told you", "Tell her plainly: Xing Lan showed you that your rebirth was written. Every step of it.",
        `*She listens without moving, just her nostrils flaring.* “Written.” *Flat.* “Your body. Your sect burning. Every boy who came up the stair.” *She finally steps inside.* “So the smell was always there. Underneath. Tonight it's on top.” *She circles you, slowly, sniffing.* “Because you know now.”`,
        "Written. He was written, like the boys. But he smells like a cat underneath. I checked.", { trust: 3 }),
      o("villain", "Tell her it's the smell of a hunter who found the den", "It's the smell of a hunter who's just found the den. The Scribe's.",
        `*Her eyes flare.* “The den.” *She comes closer, sniffing at your collar, your wrist.* “Not prey-ink. Hunter-ink.” *A slow, fierce smile.* “You found its trail.” *She grips your sleeve.* “Then I'm coming. To the end of the trail. Don't argue.”`,
        "Big Cat found the den. Ink on him from the trail. I'll track it the rest of the way with him.", { awe: 2, affection: 2 }),
      o("intimate", "Ask her if it frightens her", "Does it frighten you, Xue?",
        `*Wind moves. She lets it.* “Yes.” *Flat, honest.* “Ink killed Lu. Ink put Haoran's name on a door. Ink wanted me dead in a trap.” *She steps close and presses her face into your shoulder, breathing deep.* “Under the ink, you're still you.” *Muffled:* “Checking.”`,
        "Said yes. I'm frightened. Rangers don't say that. He's still under there. I can smell him.", { affection: 3, trust: 2 })
    ),
    S(
      `*She pulls back, nose wrinkled.* “Don't like it on you.” *She starts unlacing her winter silks, briskly, unselfconsciously.* “Rangers cover their scent before a hunt. Roll in pine. Snow. Something strong.” *She drops the silks.* “You're going hunting. I'm what you roll in.” *Flat:* “Very practical.”`,
      o("charm", "Agree it's extremely practical", "That is extremely practical, and I'm in favour.",
        `*Her mouth twitches.* “Thought you'd be.” *She steps in, sniffs your throat once more, and wrinkles her nose.* “Lots of ink. This'll take all night.” *She pushes you backward toward the bed.* “Rangers are thorough.”`,
        "All night. Thorough. He agreed so fast. Big Cat doesn't need convincing.", { affection: 3 }),
      o("intimate", "Let her. Close your eyes", "Let her. Close your eyes and let her do it her way.",
        `*She goes slow.* *Her face at your throat, your wrists, the hollow of your collarbone, breathing you in, marking each place with her cheek like a wolf marking a tree.* “Mine,” *she murmurs at each one.* “Mine. Mine.” *Her voice goes rough.* “Not Heaven's.”`,
        "Marked him. Every place the ink was. Mine on top. Heaven can smell me now when it comes near him.", { affection: 4 }),
      o("villain", "Tell her to mark you so Heaven smells her", "Then mark me so thoroughly that Heaven smells you before it smells me.",
        `*Her eyes darken.* “So it smells me first.” *She bares her teeth in a smile.* “So it knows there's a hound.” *She's already pulling you down.* “It'll learn. Everything that hunts you learns.”`,
        "He wants Heaven to smell the hound first. Then it has to come through me. Good plan.", { awe: 2, affection: 2 })
    ),
    S(
      `*The lamp is guttering. She's above you, white hair loose around both your faces, the black-gold runes at her throat glowing faintly in the dark.* “Ink's going.” *She breathes it against your neck.* “Not gone. Going.” *Her teeth graze your pulse.* “Say something, Big Cat. Something no Scribe wrote.”`,
      fade("intimate", "'Xue. That's not in any book.'", "Xue. That's not written anywhere. That's mine.",
        `*She shudders.* “Not in any book,” *she whispers,* *and the lamp goes out, and whatever's left of the ink is gone by morning.*`,
        "My name, said the night way. Not in any book. He's right. I checked his whole scent. It's not.", { affection: 4 }),
      fade("villain", "‘Bite. Leave a mark it can see.’", "Bite. Leave a mark even Heaven can see.",
        `*Her breath catches.* “Big Cat,” *she growls,* *and does, and the lamp goes over, and in the morning there's a mark at your throat that no collar could hide and no Scribe ever wrote.*`,
        "Left a mark. Real one. Heaven can look at it. It's mine.", { affection: 3, awe: 1, corruption: 1 }),
      fade("charm", "‘Is the ink gone yet? Check again.’", "Is it gone yet? You'd better check again. Thoroughly.",
        `*A low, wicked laugh.* “Still some.” *She sniffs, very slowly, all the way down.* “Here.” *And here.* “Going to take till dawn.”`,
        "He wanted me to check again. I did. Many times. Ink's gone. Cat's still here.", { affection: 3 })
    )
  ),

  life(
    "yingxue_life09",
    "The Guide's Trap",
    { afterTalk: "yingxue_life08", restHours: 40, minChapter: 11 },
    "The Script once wrote Ying Xue as a guide who dies in a trap so a hero can escape. In the Echo War, she guided eight heroes into a trap of her own.",
    S(
      `*The mouth of the Crimson Eclipse, the eve of the Echo War. Ying Xue crouches over a map of the wound's approaches, scratched in charcoal on her own hide.* “Echoes don't smell,” *she says.* “No life in them. Just ink.” *Sniff.* “Can track them anyway. By the hole they leave in the air.” *She taps the map.* “And they need a guide. Script always gives its heroes a guide.”`,
      o("villain", "So you'll be their guide", "So you'll be their guide.",
        `*Her smile is very slow.* “Three lines and a death,” *she says.* “That's what it wrote me. Lead the lucky boy to his treasure, die in the trap so he escapes.” *She draws a line on the map, down into a ravine.* “This time, I lead eight lucky boys. And the trap's mine.”`,
        "He saw it before I said it. Same thought, same moment. Big Cat and Hound.", { awe: 3, affection: 1 }),
      o("noble", "Tell her she doesn't have to play that part again", "You don't have to play the guide again, Xue. Not even backwards.",
        `*She huddles deeper in her fur and watches.* “Don't have to.” *Sniff.* “Want to.” *She taps the ravine.* “It wrote me dying so a hero could run. I want to watch the hero not run. Just once.” *Flat:* “For Lu. For me.”`,
        "He offered me a way out of the part. I don't want out. I want to rewrite it with my own knife.", { trust: 3 }),
      o("intimate", "Ask her to promise you she walks out", "Promise me you walk out of the ravine. That's my only condition.",
        `*She stops drawing.* “Promise.” *She looks at you, amber eyes steady.* “Rangers don't promise. Wind changes.” *A pause.* “…Hound does. I walk out. Every time. That's what I'm good at.” *She grips your wrist.* “You hold the top of the ravine. I'll come back up to you.”`,
        "Promised. First promise in my life. To walk out. I always do. This time it's a promise.", { affection: 3, trust: 2 })
    ),
    S(
      `*The ravine below the wound. Eight perfect Echoes follow a figure in white wolf-fur down a narrow trail between black cliffs, every step the Script's step: the guide leads, the heroes trust. At the ravine's deepest point, the guide stops.* *“Here,”* says the Echo of Lin Feng, perfect and certain, an old soul murmuring in his ring. *“Here's where you die, so we escape.”* *Ying Xue turns around and smiles at them.* “No,” *she says.* “Here's where I leave.” *She looks up the cliff at you.* “Big Cat. Now.”`,
      o("villain", "Bring the cliffs down on all eight", "Bring the cliffs down on all eight of them.",
        `*The ravine roars. Black stone pours down in a single avalanche.* *Ying Xue is already gone: up a ranger's rope she hid there the night before, hand over hand, out of the dust.* *She hauls herself over the edge beside you, coughing, grinning, white with stone dust.* “Three lines,” *she rasps.* “I wrote them a fourth.”`,
        "Eight heroes in a trap. The guide walked out. Script couldn't follow. I promised. I kept it.", { awe: 3, affection: 2 }),
      o("noble", "Wait until she's clear. Then bring them down", "Wait. Don't move until she's on the rope and clear.",
        `*It costs a heartbeat; the Echoes are already lunging. She's on the rope, climbing, and one perfect blade grazes her boot.* *Then she's clear, and you bring the cliffs down.* *She rolls over the edge, panting, and looks at you.* “You waited.” *Sniff.* “Almost lost two of them, waiting.” *She grips your hand.* “Don't care. You waited.”`,
        "He waited for me. Risked two Echoes for a heartbeat of my climb. Big Cat chose the hound.", { affection: 3, trust: 2 }),
      o("charm", "Call down that she's a terrible guide", "Call down to the Echoes that she's the worst guide in the north.",
        `*The Echoes look up, confused; there's no line for that.* *Ying Xue, halfway up the rope, laughs out loud.* “WORST!” *She's over the edge before they've worked it out, and the cliffs come down on eight puzzled heroes.* *She sprawls in the dust beside you.* “Worst guide,” *she wheezes.* “Best trap.”`,
        "Worst guide. Best trap. He made them hesitate with a joke. One breath was enough.", { affection: 3, awe: 1 })
    ),
    S(
      `*After the battle, the two of you sit at the ravine's edge, looking down at the rubble. She's quiet. She pulls Lu's knife out and turns it over in her hands.* “Lu went into a tomb because a lucky boy's band needed a guide. Before me. Before the door.” *Flat.* “Found that out last year. Never told you.” *She looks at the rubble.* “Feels like I just held the door on the other side.”`,
      o("intimate", "Tell her Lu would be proud", "Lu would be proud of you. Not for the trap. For walking out.",
        `*She watches you the way she watches a trail.* *Then she leans sideways until her head rests on your shoulder.* “Walking out.” *Sniff.* “That's what he'd care about.” *Very quiet:* “He used to say 'Xue always walks out'. Was a joke.” *A breath.* “Isn't now.”`,
        "Xue always walks out. Lu's joke. True now. Big Cat made it true.", { affection: 4, trust: 1 }),
      o("noble", "Bury his knife here. Close the trail", "Leave Lu's knife here, at the edge. Close his trail where you closed theirs.",
        `*She looks at the knife a long time.* *Then she drives it, point-down, into the rock at the ravine's edge.* “There.” *Her voice is steady.* “Lu's last door. Held from the right side.” *She stands and doesn't look back.* “Trail's closed.”`,
        "Left his knife. The trail's closed. I never thought I could close it. I did.", { trust: 3, affection: 2 }),
      o("villain", "Tell her she's paid the debt in heroes", "Eight of Heaven's heroes for one ranger. That's a fair price for Lu.",
        `*Her eyes harden, then soften.* “Eight for one.” *She looks at the rubble.* “Lu would've said overpaid.” *A short, dark laugh.* “Lu always said I overpaid.” *She sheathes the knife.* “Good. Overpaid. Let Heaven feel it.”`,
        "Eight for one. Overpaid. Lu would laugh. I'm laughing. Big Cat's laughing. Good dark joke.", { awe: 2, affection: 2 })
    )
  ),

  life(
    "yingxue_life10",
    "The Last Hunt",
    { afterTalk: "yingxue_life09", restHours: 48, minChapter: 12 },
    "With the Pen of Heaven settled, there was nothing left in the sky to hunt. Ying Xue took you to Lu's grave and asked what a hound does now.",
    S(
      `*The snow lotus garden at Cloudpeak, at dawn. Ying Xue kneels at Lu's grave, sweeping fresh snow off the stone with her sleeve.* “Nothing on the wind.” *Sniff.* “Every day since the library. No ink. No lucky boys. No Corrections.” *She sits back on her heels.* “Hound with nothing to hunt.” *Flat:* “Don't know what that is.”`,
      o("charm", "Suggest she hunt me. Every first snow", "You could always hunt me. I hear first snow's the best season.",
        `*Her mouth twitches.* “Every first snow.” *She looks at you sidelong.* “Already do.” *Sniff.* “You let me catch you every time.” *She stands and brushes off her knees.* “Fine. That's one hunt. Need more.”`,
        "Big Cat offered himself as a hunt. Already the best hunt. He knows.", { affection: 3 }),
      o("noble", "A hound with nothing to hunt is a guardian", "A hound with nothing to hunt is a guardian. Nothing comes in, because you're there.",
        `*She considers that, long and slow.* “Guardian.” *She looks at the grave.* “Lu was the guardian. I was the hunter.” *Sniff.* “…Maybe I'm both now.” *She doesn't sound sure. She sounds like she's trying the word on, like a new fur.*`,
        "Guardian. Lu's word. He gave me Lu's word. I'll wear it.", { trust: 3 }),
      o("villain", "There's always something. Wait. It'll come", "There's always something that wants what we have. It'll come. You'll smell it first.",
        `*Her eyes gleam.* “Always something.” *She sniffs the wind again, deeper, as if checking.* “Nothing yet.” *Satisfied:* “But there will be.” *She touches the collar at her throat.* “Good. I'll be here when it does.”`,
        "Always something coming. He's right. He's always right about hunters. Good. I'll wait.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sits down in the snow beside the grave, her back against the stone, and pats the ground beside her.* “Rangers leave trail-signs. Cut on trees. So the next one knows: water here, bear there, don't go in that cave.” *She traces one in the snow with her finger.* “When I'm gone, want to leave signs. Don't know what kind.”`,
      o("noble", "The Wardens. Every tomb mapped, every door marked", "The Wardens. Every tomb mapped, every door marked. Nobody goes in blind again.",
        `*She looks north, toward the passes.* “Forty-one tombs.” *Sniff.* “Wardens have mapped thirty. Ma Shen's training the young ones.” *She traces another sign in the snow: a door, crossed out.* “That one's on every tomb mouth now. ‘Nobody left behind.’ Ranger-sign.” *She looks at you.* “That's mine.”`,
        "Ranger-sign on every tomb: nobody left behind. My trail. For the next Lu.", { trust: 3, affection: 2 }, { req: { flag: "yingxue_life_new_band" } }),
      o("villain", "The map. Only yours. Left to me", "The map. Every tomb, yours alone. Leave it to me, and no one else.",
        `*She pulls the hide map out of her fur, worn soft now, every tomb marked.* “Only you.” *She presses it into your hands.* “When I'm gone. Not before.” *Sniff.* “Heaven's treasure-rooms. Yours to rob forever.” *A short laugh.* “Best gift a hound ever gave.”`,
        "The map's his. When I'm gone. Heaven's pantry, left to a cat. Lu would laugh.", { awe: 2, affection: 2 }, { req: { flag: "yingxue_life_lone_hunter" } }),
      o("intimate", "Leave your name beside Lu's", "Leave your name on this stone, beside his. I'll keep the snow off both.",
        `*She sniffs the air.* *She looks at the stone, at the space beside her brother's name, for a long time.* “Beside Lu.” *Her voice is rough.* “Didn't think I'd want a stone. Rangers don't.” *She touches the empty space.* “…Want this one. You'll sweep it.” *Not a question.*`,
        "Beside Lu. He'll sweep the snow off both of us. I can see it. That's enough.", { affection: 4, trust: 1 }),
      o("charm", "Leave a warning sign: 'Big Cat lives here'", "Leave a ranger-sign on the Gate: ‘Here lives a very large cat. Do not.’",
        `*She snorts, then laughs, then laughs harder.* “Ranger-sign for 'danger'.” *She draws it in the snow: a crude cat with very big teeth.* “That. On the Gate. Every ranger in the north will know.” *She wipes her eyes.* “Best sign I ever cut.”`,
        "Cat with big teeth. On his Gate. Rangers will laugh for a hundred years. They'll also stay out.", { affection: 3 })
    ),
    S(
      `*She stands, brushes the snow off, and draws Lu's knife (or her own, if she left his in the ravine) from her belt. She holds it out to you, hilt first, as she did the day she swore.* “Last hunt, Big Cat.” *Flat.* “Point me at something. Anything. One more. Then I'll know what I am after.”`,
      o("noble", "Point at the Gate. Home. Guard it", "Point her at the Grand Mountain Gate. Home. Guard it.",
        `*She turns and looks at the Gate, far below, with the morning light on it.* “Home.” *Sniff.* “Good hunt. Never ends.” *She sheathes the knife.* “Guarding the den.” *She takes your hand, which she rarely does in daylight.* “Okay. That's what I am.”`,
        "Home. The last hunt is home. It never ends. I'm a hound with a den. Good.", { trust: 3, affection: 2 }),
      o("intimate", "Point at yourself", "Point the knife, gently, at your own heart.",
        `*She stares at you.* *Then she lowers the knife and steps in, and presses her face against your chest, right where the point was.* “Already caught that one,” *she says, muffled.* “Years ago. River.” *Sniff.* “Keeping it. That's the last hunt.”`,
        "Pointed me at himself. Already caught him. Years ago. Keeping him. That's the whole trail.", { affection: 4, trust: 1 }),
      o("charm", "Point at the kitchen. Breakfast", "Point at the Spirit Kitchen. Breakfast. You've been up since the fourth bell.",
        `*She looks at the kitchen. Then at you.* *Then she laughs, a real one, startled out of her.* “Breakfast.” *She sheathes the knife.* “Hare. Roasted. Not raw.” *She walks off, then turns back.* “Don't say thank you.”`,
        "Last hunt was breakfast. Same as the first morning. Circle closed. Big Cat's funny.", { affection: 3 }),
      o("villain", "Point at the sky. Just in case", "Point her at the empty sky. Just in case something up there gets ideas.",
        `*She looks up at the sky for a brazier’s worth of coals, nostrils flaring.* “Nothing there.” *Sniff.* “Today.” *She raises the knife and points it straight up.* “Hear that? Hound's watching.” *She sheathes it.* “Every morning. I'll check.”`,
        "Pointed at Heaven. Told it the hound's watching. Every morning. It knows now.", { awe: 2, affection: 2 })
    )
  ),
];

// =============================================================================================
// YAN FEIYAN — Sworn Brother, Blood Marshal. A peacetime legion, three old soldiers on a wall, a famine with
// familiar signatures, two thousand two hundred unanswered letters, the Cardinal's starving regiment, a list he
// refused to sign, a code of rations, the famine's real author, the Saint-Son's Echo, and the last ration list.
// Sets: yanfeiyan_life_farmers / _drilled (01) · _leave_taken (02) · _grain_city_broken / _grain_bought (03) ·
// _letters_answered (04) · _abyss_recruits (05) · _no_lists (06) · _code_written (07)
// =============================================================================================

const yanfeiyan: CompanionTalk[] = [
  life(
    "yanfeiyan_life01",
    "A Legion With Nothing to Hold",
    { minMilestones: 5, restHours: 24 },
    "Yan Feiyan's first report as Blood Marshal of Cloudpeak was about rice again. The question at the end was about what an army is for when nobody's starving.",
    S(
      `*Dawn, the Blood Banner's barracks. Yan Feiyan stands at parade rest before you in the obsidian commander's cloak, which he wears as if it might be confiscated at any moment.* “Morning report, Brother.” *He still stumbles slightly on the word.* “Three thousand one hundred and six on the roll. Three thousand one hundred and six fed. Granary at nine-tenths.” *A pause.* “Noted. Carried on.” *His hand twitches toward his pocket. There's a bun in it. There's always a bun in it.*`,
      o("noble", "Ask if he's eaten", "Have you eaten, Brother?",
        `*He opens his mouth to say yes, closes it.* “…After the report.” *He looks at you.* “You always ask. Nobody asked, at the Gate.” *Gruff:* “Fine. Now. With you. Mess has congee.”`,
        "Brother asks if I've eaten. Every morning. I keep forgetting he will. I keep being glad.", { trust: 2, affection: 2 }),
      o("charm", "Hold out your hand for the bun in his pocket", "Hold out your hand, palm up, toward the pocket with the bun in it.",
        `*He stares at your hand, then at his pocket.* *Then, slowly, he takes out the bun and puts it in your palm.* “For the line,” *he says, deadpan.* *You eat it. He watches you do it and starts laughing, hoarse and helpless, in the middle of the parade ground.*`,
        "Gave my Brother the line's bun. He ate it. In front of the men. They'll talk about it for a year.", { affection: 3 }),
      o("villain", "Ask how many could march by noon", "How many could march by noon, if I asked?",
        `*No hesitation.* “Two thousand eight hundred. Full kit. Three days' rations on their backs.” *His eyes sharpen.* “Who are we marching on, Brother?” *His jaw sets.* “Nobody. You're checking.” *He nods, approving.* “Good. Check every month.”`,
        "Brother checks the edge of the blade. Every general should. Most don't.", { awe: 2, trust: 1 })
    ),
    S(
      `*He walks you along the lines of men at breakfast, all eating, all fed, many still thin around the eyes.* “Here's the trouble, Brother.” *Clipped.* “Legion's built for one thing. Holding a line while hungry. Nobody's hungry. Nobody's at the line.” *He watches a veteran stare at his full bowl as if it's a trick.* “Men like that, with nothing to hold, they start holding grudges. Or bottles. I've seen it.”`,
      o("noble", "Ask what he'd have them do", "What would you have them do, if it were your choice alone?",
        `*He doesn't need to think.* “Farm.” *Flat.* “Half of them were farmers' sons before the levy. Give them land below the ridge. Let them grow the grain they eat.” *He looks at the granary.* “Then nobody sells it out from under them. Ever.”`,
        "Brother asked what I'd choose. I said farm. Never said that out loud. Sounds soft. It isn't.", { trust: 3 }),
      o("villain", "Keep them sharp. Heaven will send another war", "Keep them sharp. Heaven will send a war; it always does.",
        `*He nods slowly.* “Always does.” *He watches the men.* “Drill keeps them from bottles. Drill keeps them from remembering.” *His jaw tightens.* “Also keeps them soldiers. Forever. Some of them were going to be something else, once.”`,
        "Drill keeps them sharp and keeps them soldiers. Brother's right. I know what it costs.", { awe: 2, trust: 1 }),
      o("charm", "Suggest a cooking competition. Mess versus barracks", "Have them compete. The mess against the barracks. Best dumplings wins a cask.",
        `*He actually stops walking.* “Dumplings.” *He considers it with tactical seriousness.* “…Men would kill for that cask.” *Pause.* “Not literally. I'd make sure.” *His mouth twitches.* “Old Cook Wu would win. He made bread from bark at the Gate. Hm. Good idea, Brother.”`,
        "A dumpling war. Old Wu would weep. Brother thinks of things nobody at the Gate had room to think.", { affection: 3 })
    ),
    S(
      `*Back in the barracks office, he lays a muster roll on the table and two seals beside it: the Blood Banner's war seal and the plain wooden seal of the Cloudpeak granary.* “Need a ruling, Brother. In peace, what's the Banner? Soldiers who farm between wars, or soldiers who drill between wars?” *He folds his hands behind his back.* “I'll make either one the best in the provinces. Just need to know which.”`,
      o("noble", "Soldier-farmers. Their own grain, their own land", "Soldier-farmers. Give every man land below the ridge and a plough beside his spear.",
        `*He picks up the granary seal and presses it to the roll, slowly, as if afraid it might break.* “Land.” *His voice goes rougher than usual.* “Some of them'll cry, Brother. When I tell them.” *He clears his throat.* “I might. Don't watch.”`,
        "Land for the eight hundred. Their own grain. Nobody sells it. Nobody. I'll be a farmer's marshal.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "yanfeiyan_life_farmers" }),
      o("villain", "Drill. The Script isn't done with us", "Drill. Every day. The Script isn't finished with us, and I want the Banner ready.",
        `*He picks up the war seal and presses it down hard.* “Drill.” *A short nod.* “Twice daily, full kit, rations first.” *He meets your eyes.* “They'll be the most dangerous men in the Nine Provinces in a year.” *Quieter:* “Most of them want that. Some of them don't know they don't.”`,
        "Drill. Brother wants the blade sharp. I'll sharpen it. I'll watch the ones who break.", { awe: 3, trust: 1 }, { setFlag: "yanfeiyan_life_drilled" }),
      o("intimate", "Both. Spring planting, autumn drill. Ask them", "Both, and let each man choose. Ask them, Brother. The ministers only ever counted them.",
        `*He stares at you.* “Ask them.” *As if the idea is in a foreign language.* *That afternoon he stands on a barrel in the mess hall and asks three thousand men what they want. It takes four hours. Half choose land. Half choose the spear. Everyone eats twice.* *That night he finds you.* “Nobody ever asked them, Brother.” *That's all he says.*`,
        "Asked them. Three thousand men. Took four hours. Best four hours of my life since the Gate.", { affection: 3, trust: 2 }, { req: { affection: 85 }, setFlag: "yanfeiyan_life_farmers" })
    )
  ),

  life(
    "yanfeiyan_life02",
    "Three Old Soldiers on a Wall",
    { afterTalk: "yanfeiyan_life01", restHours: 30, minChapter: 7 },
    "A night on the barracks wall with Yan Feiyan, Tie Shan and Han Feng's gourd. Someone finally asked the marshal when he last took a day off.",
    S(
      `*The barracks wall, past midnight. Tie Shan and Han Feng are both on the mountain this week. Tie Shan sits with his tower shield across his knees, taking up most of the wall. Han Feng has the gourd. Yan Feiyan is between them, upright, as if on watch.* *Han Feng waves you up.* “Sovereign! Settle a dispute. Tie Shan says the Iron Gate was worse than the Southern Marches. I say the food was better.” *Tie Shan:* “There was no food.” *Han Feng:* “Exactly. Better.”`,
      o("charm", "Sit and claim the worst campaign of all", "Sit down and announce that you've had the worst campaign of anyone here.",
        `*Three old soldiers look at you with deep suspicion.* *You tell them about a siege you lost from the inside: a gate opened by people you had trusted, and a sword you chose not to raise. You leave out the names, and the year.* *Silence.* *Tie Shan:* “…When was that?” “Long ago. I'm older than I look.” *Tie Shan studies you a while, then nods.* “…Fine. You win.” *Han Feng passes you the gourd without a word.* *Yan Feiyan, very quietly:* “Brother. Drink.”`,
        "Brother won the worst-campaign contest. Nobody laughed. Then Tie Shan did. Then all of us.", { affection: 3, trust: 1 }),
      o("noble", "Ask Tie Shan about the breach", "Ask Tie Shan what the breach was like, the nineteenth day.",
        `*Tie Shan lays his palm flat on the tower shield across his knees.* “Feiyan came down to the breach every morning. Before he made the list.” *He nods at the marshal.* “Stood with us an hour. Then went up and decided who ate.” *He looks at you.* “Never once told anyone he stood with us first. So I'm telling you.”`,
        "Tie Shan told him. About the mornings at the breach. Never wanted anyone to know. Glad Brother does.", { trust: 3 }),
      o("villain", "Ask which of them is the worst drunk", "A question for the wall: which of you three is the worst drunk?",
        `*Tie Shan and Han Feng point at each other. Yan Feiyan points at both.* *Han Feng:* “He doesn't drink!” *Yan Feiyan:* “That's why I'm judging.” *Tie Shan:* “Han Feng sings.” *Han Feng:* “Bai Zhan sings. To horses.” *They're off.*`,
        "Brother started a war on the wall. Best kind. No casualties.", { affection: 2, awe: 1 })
    ),
    S(
      `*The gourd has gone round three times. Han Feng leans across Tie Shan, conspiratorial.* “Sovereign. Ask him when he last had a day off.” *Yan Feiyan stiffens.* *Tie Shan, rumbling:* “Before the Gate.” *Han Feng:* “Before the Gate. Ten years. Every morning, a report. Every night, an inspection. He inspected the granary on his own oath day.” *Yan Feiyan:* “Granary needed inspecting.”`,
      o("noble", "Order him to take leave. Seven days", "Then it's an order, Marshal. Seven days' leave. Tie Shan takes the reports.",
        `*He looks at you as if you've drawn a blade on him.* “Seven days.” *Tie Shan grins.* “I'll count the rice, Feiyan. Badly.” *Yan Feiyan's jaw works.* “…What do men do with seven days?” *He's genuinely asking.*`,
        "Seven days. Ordered. I don't know what to do with seven days. Brother will have to tell me.", { trust: 2, affection: 2 }),
      o("charm", "Ask what he'd do with a day off", "Say you had a day off. Just one. What would you do?",
        `*He has to think about it, which is its own answer.* “Sleep past dawn.” *Pause.* “Eat a meal hot. Not standing.” *Longer pause.* “Fish.” *Han Feng and Tie Shan both stare at him.* “My father fished. I never did. Always wanted to.”`,
        "Fish. I said fish. Out loud. To Brother and Han Feng and Tie Shan. They'll never let it go.", { affection: 3 }),
      o("villain", "Say a marshal without rest makes mistakes", "A marshal who never rests makes the mistakes that get men killed. Rest is duty.",
        `*That lands. He stops moving.* “Mistakes.” *Flat.* “Day eleven at the Gate I added a column wrong. Forty men didn't eat who should have.” *He stares at the dark.* “Never told anyone. Was tired.” *He looks at you.* “…Rest is duty. Noted.”`,
        "Brother found the one argument I can't refuse. Forty men. Day eleven. Rest is duty.", { trust: 2, awe: 1 })
    ),
    S(
      `*Dawn's coming. Han Feng is asleep against the parapet with the gourd. Tie Shan is snoring like a landslide. Yan Feiyan sits upright, still on watch.* “Brother.” *Hoarse, low.* “Never had a lord who cared if I slept.” *He looks at his hands.* “Don't know how to take it. Want to. Don't know how.”`,
      o("intimate", "Take the watch. Tell him to sleep, now", "Then start here. I'll take the watch. Sleep, Brother.",
        `*He hesitates. Every muscle in him says no.* *Then he leans back against the parapet, between his two old comrades, and closes his eyes.* *He's asleep in three breaths. You watch the sun come up over Cloudpeak while three old soldiers snore.*`,
        "Slept on watch. Brother took it. First time since the Gate somebody else held my line.", { affection: 3, trust: 2 }, { setFlag: "yanfeiyan_life_leave_taken" }),
      o("charm", "Find him a fishing rod by noon", "By noon there'll be a rod and a quiet stretch of river with your name on it.",
        `*He stares at you.* “A rod.” *Pause.* “I don't know how to fish.” *Tie Shan, still apparently asleep:* “I'll teach you.” *Han Feng, also apparently asleep:* “He'll fall in.” *Yan Feiyan looks at the sky.* “…Fine. Noon.”`,
        "Fishing at noon. Tie Shan teaching. Han Feng heckling. Brother arranged a whole day. A whole day.", { affection: 3, trust: 1 }, { setFlag: "yanfeiyan_life_leave_taken" }),
      o("noble", "Leave it be. He'll learn when he's ready", "Say nothing. Some things a man learns when he's ready.",
        `*He nods slowly.* “When I'm ready.” *He keeps his watch until full light, then stands and stretches.* “Morning report in an hour.” *He pauses.* “…After breakfast. Hot. Sitting down.” *He goes.*`,
        "Didn't push. I'll eat sitting down today. That's a start. That's a day off, nearly.", { trust: 2 })
    )
  ),

  life(
    "yanfeiyan_life03",
    "The Same Signatures",
    { afterTalk: "yanfeiyan_life02", restHours: 40 },
    "A famine broke out in the old Imperial Court's northern prefectures. The seals on the grain-hoarding orders were the same seals that starved the Iron Gate.",
    S(
      `*The war room. Yan Feiyan has spread a set of captured orders across the table and is standing over them very still. His knuckles are white.* “Northern prefectures, Brother. Drought, then locusts. The capital's granaries are full. The orders say hold the grain until the price triples.” *He taps a seal.* “Ministry of Granaries.” *Another.* “Ministry of Revenue.” *His voice doesn't change.* “Same seals. Same hands. Ten years, and they're doing it again.”`,
      o("noble", "Ask how many are starving", "How many, Brother?",
        `“Forty thousand in the prefectures. Maybe more.” *Clipped.* “Children first. Then the old. Then the sick.” *He looks at you.* “That's the order it goes. I know the order. I wrote it once.”`,
        "Brother asked how many. The only question. I gave the number. It's the Gate again, forty times over.", { trust: 3 }),
      o("villain", "Note these are the ministers you spared or marked", "These are the same three ministers. The ones whose tablets you gave me.",
        `*He nods once.* “Same three.” *His hand goes to the hilt at his side.* “I gave you their tablets. Whatever we did with them, they're still at it.” *He looks at you hard.* “I'm done waiting for it, Brother.”`,
        "Same three. Peace or mark, they're still at it. I'm done waiting. Brother knows.", { awe: 2, trust: 1 }),
      o("charm", "Ask whether he's already packed", "Have you already packed your kit, Brother?",
        `*He doesn't smile.* “Packed last night. Before I brought you the orders.” *He looks at the map.* “Didn't march. Came to you first.” *A pause.* “That's new, for me. Ten years ago I'd have been at the city gates by now.”`,
        "He knew I'd packed. Of course. I came to him first. That's the change in me. He saw it.", { affection: 2, trust: 1 })
    ),
    S(
      `*He traces a route on the map: Cloudpeak to the capital's northern grain city, the same one he broke ten years ago.* “Two ways, Brother. Way one: I march. Three thousand, three days. Break the gates again. Feed the prefectures. Declared traitor again, this time with your name next to mine.” *His finger moves.* “Way two: we buy it. Zhao Linyu's houses, Feng Zhi's Metropolis. Triple price. The ministers get rich off the famine. People eat.” *Flat:* “I know which I want. I want you to pick.”`,
      o("noble", "Ask which he wants. Then ask why", "Tell me which you want. Then tell me why.",
        `*He doesn't hesitate.* “March.” *Then he does hesitate.* “Why. Because…” *He stops.* “Because if I buy it, I'm paying them. For what they did to my men.” *He looks at the seals.* “That's not a reason to march. That's a grudge.” *A long breath.* “…Forty thousand don't care about my grudge.”`,
        "Brother made me say why. The why was a grudge. I hate that he can do that. I'm grateful he can.", { trust: 3, affection: 1 }),
      o("villain", "March. Let the capital see the Banner", "March. Let the old court see what the 'bandit general' does with a real army behind him.",
        `*His eyes go hard and bright.* “Let them see.” *He straightens.* “Ten years ago I had eight hundred starving men. Now I've three thousand fed ones and a sect behind me.” *He taps the grain city.* “They'll open the gates before we reach them. Watch.”`,
        "March. Brother wants them to see. So do I. Gods, so do I.", { awe: 3, demon: 1 }),
      o("charm", "Buy it, then send the bill to the ministers", "Buy it at triple. Then send the bill to the three ministers, with the Banner's compliments.",
        `*He stares at you, then makes a sound that might be a laugh.* “Bill them.” *He thinks about it.* “Feng Zhi could make it stick. Debt decree. Their own estates.” *A slow, grim smile.* “They'd pay for the famine they made. Out of their own grain.” *He nods.* “Brother, you're a worse villain than they wrote me.”`,
        "Bill the ministers for their own famine. I'd never have thought it. Soldiers don't think in ledgers.", { affection: 2, awe: 2 })
    ),
    S(
      `*He rolls up the orders and stands at parade rest.* “Your call, Brother. I'll carry it out either way. Same as always.” *A pause, and his voice drops.* “But I'll tell you something I've never said. The night I broke the grain city, I was happy. First time in nineteen days. I'd do it again.” *He meets your eyes.* “That's what frightens me.”`,
      o("villain", "March. Break it again. Be happy", "March, Brother. Break it again. And this time, be happy without being afraid of it.",
        `*Three days later the northern grain city opens its gates to the Blood Banner without a single blow struck. Yan Feiyan rides in at the head of three thousand men and stands in the granary square, distributing rice with his own hands.* *That night he sends you one line by runner:* ‘Happy. Not afraid. Forty thousand fed. Noted, carried on.’`,
        "Broke it again. With Brother's name next to mine. Nobody died. Forty thousand ate. I'm happy. Noted.", { awe: 3, affection: 2 }, { setFlag: "yanfeiyan_life_grain_city_broken" }),
      o("noble", "Buy it. Let the grain move today, not in three days", "Buy it. The grain can move today if we buy it. Three days is a long time to forty thousand.",
        `*He's still a moment.* *Then he nods once, sharp.* “Today.” *He's already writing the orders to Zhao Linyu's houses.* “Three days is a long time.” *Quietly, not looking up:* “Day eleven at the Gate was a long time. Should have thought of that first.” *The grain moves at noon.*`,
        "Bought it. Moved it today. Day eleven taught me. Brother reminded me. Forty thousand ate by nightfall.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "yanfeiyan_life_grain_bought" }),
      o("charm", "Buy it today, and march to collect the bill next month", "Buy it today, so they eat. March next month to collect the bill.",
        `*He looks up from the orders, and for once his ruined voice is almost warm.* “Both.” *He writes two sets of orders: one to Linyu, one to his own quartermaster.* “Rice today. Iron next month.” *He seals both.* “Brother. You'd have made a terrible minister. Too good at it.”`,
        "Rice today, iron next month. Brother does both. Always both. I'm learning.", { affection: 3, awe: 1 }, { setFlag: "yanfeiyan_life_grain_bought" })
    )
  ),

  life(
    "yanfeiyan_life04",
    "Two Thousand Two Hundred Letters",
    { afterTalk: "yanfeiyan_life03", restHours: 36 },
    "Yan Feiyan showed you the chest he never opens: letters from the families of the men who didn't walk out of the Iron Gate. Every one unanswered.",
    S(
      `*The marshal's quarters. A battered army chest sits open at the foot of his cot, packed to the lid with letters, tied in bundles, sorted by village, some ten years old.* *He stands over it at parade rest, which is how he stands when he's afraid.* “Families of the two thousand two hundred, Brother.” *Flat.* “They write. Every year. ‘Where is my son.’ ‘Did he suffer.’ ‘Did he eat.’” *His jaw tightens.* “Never answered one. Couldn't.”`,
      o("noble", "Sit down on the floor beside the chest", "Sit down on the floor beside the chest, and pick up the first bundle.",
        `*He watches you untie it.* *After a while he sits too, stiffly, on the other side.* “That one's Shu village.” *He doesn't need to look.* “Eleven men. I know every name.” *A long breath.* “Read one to me, Brother. I can't read them myself.”`,
        "Brother sat on the floor with the letters. I couldn't, alone. Ten years. He just sat.", { trust: 3, affection: 1 }),
      o("charm", "Ask why he kept them, if he never read them", "If you never answer them, why keep them?",
        `*He counts something on his fingers and stops.* “Because burning them is worse.” *Short.* “Because they're the only ones still asking about my men.” *He looks at the chest.* “Everyone else forgot. The court. The army. Them… they still write.”`,
        "Why keep them. Because they're still asking. Nobody else is. Brother made me say it.", { trust: 2, affection: 1 }),
      o("villain", "Note these families must hate the old court", "Two thousand two hundred families who know the old court starved their sons. That's a province's worth of grievance.",
        `*He gives you a long, flat look.* “That's not why I showed you.” *A pause.* “…But you're right. Every village in that chest hates the capital.” *He closes the lid halfway.* “Don't use them, Brother. Not them. Anyone else.”`,
        "Brother saw a weapon in my letters. He's not wrong. I asked him not to. He'll listen. I think.", { awe: 2, affection: -1 })
    ),
    S(
      `*You read the first letter aloud. A mother in Shu village, ten years ago: 'Marshal Yan. My son Liu Shun wrote that you shared your rice with him on the march north. Please tell me if he was hungry at the end. I need to know if he was hungry.'* *Yan Feiyan has his eyes shut.* “Liu Shun. Nineteen. Sick list.” *His voice is gone to almost nothing.* “He was hungry. At the end. They were all hungry.”`,
      o("intimate", "Put a hand on his shoulder and wait", "Put your hand on his shoulder and wait, as long as it takes.",
        `*He rubs the old rope-burn on his wrist, a habit from the Iron Gate.* *Then his shoulders shake, once, twice, the dry, silent way of men who learned to weep without making noise in a camp.* *You don't say anything. Neither does he.* *When it passes, he wipes his face with the heel of his hand.* “Ten years,” *he says.* “First time.”`,
        "First time in ten years. Brother's hand on my shoulder. Didn't say anything. Didn't need to.", { affection: 4, trust: 1 }),
      o("noble", "Tell him the truth is what she asked for", "She asked for the truth. Ten years she's waited for it. Give it to her.",
        `*He opens his eyes.* “The truth.” *He takes the letter from you.* “She'll hate me.” *He reads it again.* “…She has the right.” *He picks up a brush.* “If she hates me, at least she'll know. Better than not knowing. I'd want to know.”`,
        "Truth. Even if she hates me. She has the right. Brother's right. I'll write it tonight.", { trust: 3 }),
      o("villain", "Tell her he wasn't hungry. Some lies are mercy", "Tell her he wasn't hungry. Some lies are the last ration you can give.",
        `*He studies you.* “Lie to her.” *Flat.* “I lied to my men every morning. 'Supply's coming. Hold on.'” *He holds the letter.* “Not sure I can lie to their mothers.” *A pause.* “…Not sure I can tell them the truth either.”`,
        "Brother offers mercy as a lie. I've given that ration before. Don't know if I can again.", { awe: 1, trust: 1 })
    ),
    S(
      `*He looks at the chest, at two thousand two hundred families.* “If I start, Brother, I can't stop. Every one. Years of it.” *He picks up a brush and turns it over.* “Or I close the lid. Let them go on asking.” *Hoarse:* “Which is kinder? I don't know. I'm a soldier. I don't know kind.”`,
      o("noble", "Answer every one. I'll write beside you", "Answer every one. I'll sit here and write beside you, as many nights as it takes.",
        `*He stares at you.* “Every one.” *He looks at the chest.* “That's… that's a year, Brother.” *You pick up a brush.* *He watches you write the first line of the first letter.* *Then he picks up his own.* *The lamp burns until dawn. And the next night. And the next.*`,
        "Every one. Brother writes beside me. Two thousand two hundred. We've done forty. Good start.", { trust: 3, affection: 3, righteous: 1 }, { setFlag: "yanfeiyan_life_letters_answered" }),
      o("charm", "Answer them, and pension every family from the granary", "Answer every one, and send each family a pension from the Cloudpeak granary. Rice, every year.",
        `*His hand stops on the brush.* “Rice.” *His voice cracks.* “Every year.” *He looks at you as if you've given him something he didn't know he could want.* “They'll know their sons' marshal fed them. Finally.” *He bends over the first letter.* “Brother. I'll never be able to repay this.”`,
        "Rice to their mothers every year. From Cloudpeak. Their sons finally fed, in a way. Brother found the way.", { trust: 3, affection: 3 }, { setFlag: "yanfeiyan_life_letters_answered" }),
      o("villain", "Close the lid. Some wounds should stay shut", "Close the lid, Brother. Some wounds don't heal if you open them.",
        `*He lets the quiet run the length of a roll-call.* *Then he closes the lid of the chest, slowly, and fastens the clasp.* “Stay shut.” *His voice is flat.* “Noted.” *He stands, at parade rest.* “Thank you for reading one, Brother. One's more than I managed in ten years.”`,
        "Closed. Brother said so. I don't know if it's right. One letter read. That's one more than nothing.", { awe: 1, trust: 2 })
    )
  ),

  life(
    "yanfeiyan_life05",
    "The Cardinal's Starved Regiment",
    { afterTalk: "yanfeiyan_life04", restHours: 36, minChapter: 9 },
    "After the eclipse coup, the Blood Banner found the Cardinal's abandoned regiment in the Velvet Abyss: two thousand soldiers he'd starved to keep them obedient.",
    S(
      `*The Velvet Abyss, two days after the eclipse coup. In a barracks behind the Cardinal's palace, the Blood Banner has found his last regiment: two thousand soldiers in grey, still at their posts, thin as rakes. They haven't been fed in a week. The Cardinal fled with the stores.* *Yan Feiyan walks down their lines with a face like a closed gate.* “He starved them, Brother. To keep them loyal. Hungry men don't ask questions.” *Very quietly:* “I know that trick. Never used it on purpose.”`,
      o("noble", "Order the Banner's field kitchens set up here, now", "Get the field kitchens here. Feed them first. Questions after.",
        `*He's already shouting orders before you've finished.* “Cauldrons! Broth, slow, thin first; they'll be sick on rich food.” *He turns back to you.* “Thank you, Brother.” *Then, raising his ruined voice to the whole grey regiment:* “Sit down. Eat. Nobody asks you anything until you've eaten twice.”`,
        "Feed them first. Brother said it. I'd have said it. Same words. We're the same, there.", { trust: 3, righteous: 2 }),
      o("villain", "Note two thousand men who'll owe the Banner their lives", "Two thousand trained men who'll owe the Blood Banner their lives by tonight.",
        `*He looks at you sideways.* “By tonight.” *He watches a grey soldier sway on his feet.* “Fed men owe the man who feeds them.” *Flat:* “I know that too.” *He signals the kitchens.* “I'll feed them because they're hungry, Brother. You can count the debt.”`,
        "Brother counts the debt. I count the bowls. Both counts end up in the same place.", { awe: 2, trust: 1 }),
      o("charm", "Ask whether the Cardinal left any dumplings", "Did the Cardinal at least leave any dumplings behind?",
        `*A grey soldier in the front rank, hollow-eyed, actually laughs: a cracked, startled sound.* *Yan Feiyan glances at him, then at you.* “No dumplings.” *To the soldier:* “There will be. Tonight.” *The soldier's eyes fill.* *Yan Feiyan turns away fast and starts shouting at the cooks.*`,
        "Brother made a starving man laugh. I had to turn around. Old Wu's making dumplings tonight.", { affection: 3 })
    ),
    S(
      `*Night. The grey regiment eats in silence, the slow, careful way of men who don't trust that the bowl will be refilled. Yan Feiyan sits on a barrel among them, eating last.* *A grey officer approaches him.* “Marshal. They say you're the bandit general. The one who broke the grain city.” *A pause.* “They say you know what it is. To starve and still hold.”`,
      o("noble", "Let Yan Feiyan answer him, alone", "Step back and let the marshal answer him, soldier to soldier.",
        `*Yan Feiyan sets down his bowl.* “Nineteen days.” *His voice carries.* “Three thousand in. Eight hundred out.” *He looks at the grey officer.* “You held a week. For a man who left you. That's not loyalty. That's courage, wasted.” *He picks the bowl back up.* “Won't be wasted again. Not while I'm marshal.”`,
        "Told them. Nineteen days. Courage wasted. Brother let me say it. My words. Theirs to keep.", { trust: 3, affection: 1 }),
      o("intimate", "Sit down on the next barrel and eat with them", "Sit down on the barrel beside the marshal and eat a bowl with the grey regiment.",
        `*The whole yard goes quiet.* *The Sovereign of Cloudpeak, eating thin broth on a barrel among the Cardinal's starved soldiers.* *Yan Feiyan looks from you to the broth and back.* *Then he raises his bowl to the yard.* “My lord eats with soldiers.” *Hoarse:* “That's all you need to know about him.”`,
        "Brother ate with them. Thin broth, on a barrel. They'll follow him into the sky now. So will I.", { affection: 3, trust: 2 }),
      o("villain", "Tell the officer the Cardinal will be hunted down", "Tell the officer the man who starved them is being hunted. They may want to help.",
        `*The officer's thin face goes hard.* “Hunted.” *Behind him, two thousand men stop eating.* *Yan Feiyan glances at you, then at the regiment.* “Eat first,” *he says.* “Hunt after.” *But he doesn't stop the murmur running through the grey ranks, and he doesn't try.*`,
        "Brother gave them an enemy. Starved men love an enemy. I know. I'll keep them eating first.", { awe: 2, demon: 1 })
    ),
    S(
      `*Dawn. The grey regiment is fed, twice. Yan Feiyan stands before you with the grey officer at his shoulder.* “Brother. They're asking what happens to them.” *Clipped.* “Cardinal's gone. Empress doesn't trust them. Abyss doesn't want them.” *He looks at the two thousand.* “Banner could take them. Or we could feed them till they're strong, and let them go home. Your call.”`,
      o("noble", "Let them choose. Join, or go home with full packs", "Let each man choose. Join the Banner, or go home with a full pack and a month's rice.",
        `*He relays it to the yard.* *Eleven hundred stay. Nine hundred go home, packs full, and at the Abyss gate many of them turn and salute the marshal before they walk out.* *Yan Feiyan returns every salute.* “Choice,” *he says to you afterward.* “Nobody gave them a choice before. Not the Cardinal. Not the Script.”`,
        "Gave them a choice. Eleven hundred stayed. Nine hundred went home fed. Both are victories.", { trust: 3, affection: 2 }, { setFlag: "yanfeiyan_life_abyss_recruits" }),
      o("villain", "Take all of them. The Banner needs the numbers", "Take all two thousand. The Banner will need every spear for what's coming.",
        `*He nods slowly.* “Every spear.” *He turns to the regiment.* “You're Blood Banner now. Rations first. Always.” *Two thousand voices answer.* *Later, he says quietly,* “Some of them wanted to go home, Brother. I could see it.” *A pause.* “They'll be fed, at least. That's more than the Cardinal gave.”`,
        "Took them all. Brother wants the numbers. I'll feed them. Some wanted home. I'll remember which.", { awe: 2, trust: 1 }, { setFlag: "yanfeiyan_life_abyss_recruits" }),
      o("charm", "Give them to Ye Mo, with a cook and your compliments", "Send them to the Empress with a cook, a full granary, and the Banner's compliments.",
        `*He considers it.* “The Empress gets a regiment that knows who fed it.” *A grim smile.* “And she knows we fed them first.” *He nods.* “Good. She'll owe you, Brother. And they'll never starve under her, or they'll know where to come.” *He sends Old Wu's second-best cook with them.*`,
        "Gave the Empress a fed regiment and our cook. She owes Brother. They know our gate. Good trade.", { affection: 2, awe: 2 })
    )
  ),

  life(
    "yanfeiyan_life06",
    "The List He Wouldn't Sign",
    { afterTalk: "yanfeiyan_life05", restHours: 30, minChapter: 9 },
    "On the stair to the Upper Realm, you ordered the Blood Banner to hold a pass you knew would cost lives. Yan Feiyan refused to sign the order.",
    S(
      `*The base of the stair to the Upper Realm. A Tribunal army is coming down the mountain road to cut off your ascent. You've drawn the plan on the map: the Blood Banner holds the Gorge of White Steps for a day while the court climbs. Fate Sight says four hundred will die there.* *Yan Feiyan reads the order. Then he sets it down, unsigned.* “No, Brother.”`,
      o("villain", "Remind him whose order it is", "It's not a request, Marshal. Sign it.",
        `*He doesn't move.* “I know whose order it is.” *His voice is flat as a parade ground.* “I signed one of these once. Ten years ago. A list of who eats and who doesn't.” *He looks at you.* “You know what's at the bottom of that one. I'm not signing another.”`,
        "Brother gave me an order. I refused. First time. I'm shaking. I'm right.", { awe: 1, affection: -2 }),
      o("noble", "Ask him to tell you why. All of it", "Tell me why, Brother. All of it.",
        `*He stands very straight.* “Four hundred. You know the number. You read it in the sky.” *His voice cracks.* “I've carried a list for ten years, Brother. I won't carry another. Not one you could have changed.” *He looks at the map.* “Find another way. You always find another way.”`,
        "Brother asked why. I told him. He knows the number. I won't carry it. He has to see.", { trust: 2 }),
      o("charm", "Try to lighten it: the pass might hold with fewer", "Maybe the pass needs fewer than you think. You're the best defensive commander I have.",
        `“Don't.” *Sharp.* “Don't flatter me into it.” *He folds his arms.* “You do that with ministers. I'm not a minister.” *Quieter:* “Four hundred, Brother. You know. I can see that you know.”`,
        "He tried to charm me into a list. Brother never does that to me. He's afraid. So am I.", { affection: -2, trust: 1 })
    ),
    S(
      `*He walks away from the map and stands at the edge of the camp, looking at the stair climbing into the clouds.* “Every lord I ever served made lists, Brother. Who eats. Who holds. Who dies so somebody else gets up the stair.” *He doesn't turn around.* “Thought you were different. Thought that's why I swore.” *His ruined voice is barely audible.* “Was I wrong?”`,
      o("intimate", "No. Tell him you were afraid, and chose wrong", "You weren't wrong. I was afraid of losing the climb, and I made the list you hate. I'm sorry.",
        `*Parade-ground silence.* “Afraid.” *He turns.* “You?” *He looks at you properly, the way he looked at the Iron Gate list for ten years.* “…Every lord's afraid. Most don't say so.” *His jaw works.* “You said so. That's the difference. That's why I swore.”`,
        "Brother said he was afraid. Said sorry. No lord ever said sorry for a list. I'm still here.", { affection: 3, trust: 2 }),
      o("noble", "Tell him he's right to refuse. That's the oath", "You're right to refuse. 'They come through eight hundred'; you swore to protect me, not to obey me into a grave.",
        `*He turns slowly.* “Not to obey.” *He considers it like a field report.* “…The oath said 'if they come for you, they come through eight hundred'. Didn't say I'd sign whatever you hand me.” *A breath.* “Didn't know that's what I meant till you said it.”`,
        "Protect, not obey. Brother read my own oath back to me. I meant that. Didn't know I did.", { trust: 3 }),
      o("villain", "Tell him sometimes lists must be signed", "Somebody has to make the lists, Brother. You know that better than anyone.",
        `*He flinches as if struck.* “I know.” *Flat.* “I know it better than anyone alive.” *He looks at the stair.* “That's why I'm asking you not to make me do it again.” *The quiet stretches.* “Find another way. Or sign it yourself. Not me.”`,
        "Brother says someone has to. True. Ten years I've known. I asked him not to make me. Asked.", { awe: 1, trust: 1 })
    ),
    S(
      `*The Tribunal army's dust is rising on the mountain road. Yan Feiyan stands before you at parade rest, the unsigned order between you.* “Brother. Three ways.” *Clipped.* “Find another plan, now, with me. Sign it yourself, and I'll hold the pass anyway, because you asked. Or…” *He stops.* “Or I go up the stair with you and leave the Banner to Tie Shan, and never forgive either of us.”`,
      o("noble", "Another plan. Now. Together", "Another plan. Now, together. Show me what you'd do with the pass.",
        `*He's at the map before you've finished.* “Don't hold the gorge. Collapse it.” *He traces it.* “Two hundred sappers, an hour's work, the White Steps come down. Tribunal goes round: three days.” *He looks up.* “Nobody holds anything. Nobody dies.” *A pause.* “You saw four hundred because you looked at the plan you'd made. Not at the mountain.”`,
        "Collapsed the gorge. Nobody died. Brother let me find it. He'd have found it himself if he wasn't afraid.", { trust: 3, affection: 3 }, { setFlag: "yanfeiyan_life_no_lists" }),
      o("intimate", "Tear up the order. Swear: no more lists for you", "Tear the order in half. Swear, Brother: I'll never hand you a list again.",
        `*He watches you tear it.* “Never.” *His voice is very rough.* “Swear it on the banner.” *You do, there, on the colours.* *Then he turns to the map with a face like a man set free.* “Right. Gorge. We collapse it. Give me two hundred sappers and an hour.” *Nobody dies at the White Steps.*`,
        "Swore it on the colours. No more lists for me. Then I found the way. Didn't need the list. Never did.", { affection: 3, trust: 2 }, { setFlag: "yanfeiyan_life_no_lists" }),
      o("villain", "Sign it yourself. He holds because you asked", "Sign it yourself, in front of him. Then ask him to hold.",
        `*You sign. He watches every stroke.* *Then he takes the order, folds it, and puts it inside his coat beside the old Iron Gate list.* “Holding.” *He salutes.* *The Banner holds the White Steps for a day. Three hundred and seventy die. He reads every name aloud that night, on the stair, and doesn't stop at any of them.*`,
        "Brother signed. I held. Three hundred and seventy. Two lists in my coat now. One his. He'll carry it too.", { awe: 3, affection: -1, demon: 1 })
    )
  ),

  life(
    "yanfeiyan_life07",
    "The Iron Rations Code",
    { afterTalk: "yanfeiyan_life06", restHours: 36, minChapter: 9 },
    "Yan Feiyan and Marshal Ling Xiao wrote a code for feeding armies. He asked you to put Cloudpeak's seal on it, and to send it to every court in the provinces.",
    S(
      `*The war room, late. Yan Feiyan and Ling Xiao (the Upper marshal who defected, on the mountain this week) sit across a table buried in drafts, both in shirtsleeves, both looking like men who've been arguing for nine hours and enjoying every minute.* *Ling Xiao:* “Article four is unenforceable.” *Yan Feiyan:* “Article four is the only one that matters.” *They both look up at you.* “Brother. Settle it.”`,
      o("charm", "Ask what article four says", "What does article four say?",
        `*Yan Feiyan, immediately:* “‘No officer eats before the last soldier.’” *Ling Xiao:* “Which no lord in the provinces will accept.” *Yan Feiyan:* “Which every soldier in the provinces will cheer.” *Ling Xiao, wearily:* “That's not how laws work.” *Yan Feiyan:* “It's how armies work.”`,
        "Brother asked about four. Four is the heart of it. Ling Xiao knows. He's arguing for the sport.", { affection: 2, awe: 1 }),
      o("noble", "Ask them what they're writing", "Tell me what this is, from the beginning.",
        `*Yan Feiyan straightens.* “A code, Brother. For feeding armies. Rations before battles. Officers eat last. Granaries guarded by the men who eat from them. Grain-sellers in wartime hang.” *He pushes a draft across.* “Ling Xiao's from the Tribunal. He knows how laws get written. I know how men starve.”`,
        "Brother wanted the whole thing. Gave it to him. Sounds bigger out loud. It is.", { trust: 3 }),
      o("villain", "Note the grain-seller clause will make enemies", "‘Grain-sellers in wartime hang.’ Half the ministers in the provinces will want you dead.",
        `*Ling Xiao glances at Yan Feiyan.* *Yan Feiyan doesn't blink.* “Good.” *Flat.* “Let them want.” *He taps the clause.* “Three ministers sold my legion's grain. Under this code they'd have hanged before the Gate fell.” *He looks at you.* “That's the point, Brother.”`,
        "Brother sees the enemies. I see the point. Ling Xiao sees both. Good table.", { awe: 2, trust: 1 })
    ),
    S(
      `*Ling Xiao goes to fetch more ink. Yan Feiyan stares at the drafts.* “Never wanted anything for myself, Brother. Not a title. Not land.” *Hoarse.* “Want this. Want my name on something that means no marshal ever makes a list like mine again.” *He looks at you, almost embarrassed.* “Is that vain? Han Feng says it's vain.”`,
      o("noble", "It's the least vain thing I've ever heard", "It's the least vain thing anyone has ever asked me for.",
        `*He lets out a breath.* “Not vain.” *He looks at the drafts.* “Han Feng wants a statue. That's vain.” *A faint smile.* “This is just… arithmetic. Done right, for once.”`,
        "Arithmetic done right. That's what I want. Brother says it's not vanity. I believe him.", { trust: 3, affection: 1 }),
      o("intimate", "Tell him Bai Ke's name should be on it too", "Put Bai Ke's name on it beside yours. The youngest on the list.",
        `*His hand flattens on the drafts the way it once flattened on a ration list.* *Then he picks up the brush and, in the margin of the first draft, very carefully, writes:* ‘For Bai Ke, and the two thousand two hundred.’ *His hand shakes on the last stroke.* “Bai Zhan should see this,” *he says.* “Before anyone.”`,
        "Ke's name on the code. Brother thought of it. I couldn't have. Bai Zhan sees it first.", { affection: 3, trust: 2 }),
      o("villain", "Make it the Banner's law. Then everyone's", "Make it the Blood Banner's law first. Then every army that wants to ally with us accepts it.",
        `*His eyes narrow, considering.* “Terms of alliance.” *He nods slowly.* “Want Cloudpeak's help? Feed your men first.” *A grim smile.* “Ling Xiao said no court would sign it. They'll sign it if the alternative is facing us.”`,
        "Make it a condition. Brother turns a decent law into a weapon. Then the weapon makes it decent everywhere.", { awe: 2, trust: 2 })
    ),
    S(
      `*Ling Xiao returns. The final draft lies between them, every article agreed except the last line: who it's sent to.* *Yan Feiyan:* “Brother. Your seal. And then… just Cloudpeak? Or every court, every sect, every banner in the Nine Provinces?” *A pause.* “Every court means enemies. Cloudpeak alone means safe. Your call.”`,
      o("noble", "Every court. Every banner. Let them refuse it publicly", "Send it to every court and banner in the provinces. Let them refuse it in public, if they dare.",
        `*He presses your seal to the code himself, very carefully, as if it were a wound dressing.* *Within a season, nine banners have adopted it. The old Imperial Court has refused it publicly, and lost two northern prefectures to riots for doing so.* *Yan Feiyan reads the news with no expression at all.* “Noted. Carried on.”`,
        "Nine banners. The court refused, and the prefectures rose. That's the code working. Brother sent it.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "yanfeiyan_life_code_written" }),
      o("villain", "Every court, as the price of Cloudpeak's friendship", "Every court, as the price of Cloudpeak's friendship. Sign or stand alone.",
        `*He seals it.* *Ling Xiao drafts the cover letter, very politely menacing.* *By spring, every army that wants the Blood Banner as an ally feeds its soldiers first. Several ministers have quietly fled their posts.* *Yan Feiyan:* “Fed armies everywhere, Brother. Because they're afraid of us.” *He shrugs.* “Fed is fed.”`,
        "Fed because they're afraid of Brother. I don't care why. Fed is fed.", { awe: 3, trust: 1 }, { setFlag: "yanfeiyan_life_code_written" }),
      o("charm", "Cloudpeak first. Let it spread on its own", "Cloudpeak first. Let soldiers tell other soldiers. It'll spread faster than any decree.",
        `*He considers it.* “Soldiers talk.” *He seals it.* “Han Feng'll tell every tavern in the provinces in a month.” *He almost smiles.* “Drunk. Wrong. Loud.” *A pause.* “That's how it'll spread. Han Feng's version.” *It does, within the year.*`,
        "Han Feng's version, spreading tavern to tavern. Wrong and loud. And true underneath.", { affection: 3 }, { setFlag: "yanfeiyan_life_code_written" })
    )
  ),

  life(
    "yanfeiyan_life08",
    "The Author of the Famine",
    { afterTalk: "yanfeiyan_life07", restHours: 40, minChapter: 11 },
    "After the Starfall Court, you told Yan Feiyan that the Iron Gate famine had been written (every sold wagon, every name on his list) for one line in a hero's story.",
    S(
      `*Night, the barracks wall. You've just told him: the Script needed a rebel general for Qin Haoran to defeat, and a rebel general needs a reason to rebel. So the ministers sold the grain. So the Gate starved. So he broke the grain city. So he became the bandit general. One line in a hero's tale.* *Yan Feiyan has not moved in a long time.* “Two thousand two hundred,” *he says at last.* “For one line.”`,
      o("noble", "Sit beside him and say nothing", "Sit down beside him on the wall and say nothing at all.",
        `*He doesn't look at you.* *After the length of a roll-call:* “Bai Ke. Liu Shun. The Shu village eleven.” *He goes on, name after name, quietly, the way he does on the anniversary.* *This time he doesn't stop at the sick ones.* *Around the third hour, he finishes.* “…They weren't a line,” *he says.* “Tell it that.”`,
        "Said all of them. All. Didn't stop. Brother sat. They weren't a line. They were men.", { trust: 3, affection: 2 }),
      o("villain", "Tell him the author has a name and a library", "The famine had an author, Brother. It has a name and a library, and I know the way there.",
        `*Something terrible and calm comes into his face.* “A name.” *He stands up.* “Ministers I could forgive. Hunger I could forgive. The Gate…” *He grips the parapet.* “Someone wrote it. On purpose. To make me a villain.” *He turns.* “Brother. When you go to that library, the Banner goes first.”`,
        "Someone wrote the Gate. On purpose. The Banner goes first to that library. Nothing will stop it.", { awe: 3, demon: 1 }),
      o("intimate", "Tell him: it wasn't his fault. It never was", "It was never your fault, Brother. It was written. Every morning of it.",
        `*He shakes his head slowly.* “Written.” *A long breath.* “I made the list. Hand on the brush.” *He looks at his hand.* “Written or not, I chose the order.” *His voice breaks.* “…But I didn't choose the empty wagons. Did I.” *It isn't a question. It's the first time he's ever let himself ask it.*`,
        "Not my fault. Brother said it. I've never let anyone say it. I let him.", { affection: 3, trust: 2 })
    ),
    S(
      `*He takes the old Iron Gate ration list from his coat, water-stained, ten years folded, and opens it for the first time in front of you.* “Ten years I carried this as my sin.” *He looks at it.* “Now you tell me it's the Script's handwriting, and mine was just the brush.” *He holds it out over the parapet, over the dark drop.* “So what is it now, Brother? A confession? Evidence?”`,
      o("noble", "Evidence. Bring it to the library", "Evidence. Bring it to the end. Lay it on the Scribe's desk.",
        `*He folds it again, carefully, along the old creases.* “Evidence.” *He puts it back in his coat.* “Every name, on its desk.” *He nods once.* “I'll carry it a little longer, then. Not as a sin. As a charge sheet.”`,
        "Charge sheet. Not a sin. Same paper. Different weight. Brother changed the weight.", { trust: 3, awe: 1 }),
      o("intimate", "A list of men. Nothing else. Keep it for them", "It's a list of men, Brother. That's all it ever was. Keep it for them, not for the guilt.",
        `*He looks at the list for the time it takes to count a granary.* “For them.” *He runs a thumb down the names.* “Not for me.” *He folds it, gently this time.* “…Lighter,” *he says, surprised.* “Same paper. Lighter.”`,
        "For them. Not for me. It weighs less. How does paper weigh less? Brother.", { affection: 3, trust: 2 }),
      o("villain", "A debt. And debts get collected", "A debt, Brother. Two thousand two hundred, owed by Heaven. We collect.",
        `*His hand closes on the list.* “A debt.” *He tucks it away.* “Ten years I thought I owed it.” *A slow, hard breath.* “Heaven owes it.” *He looks up at the stars.* “Good. I'm a quartermaster at heart. I always collect.”`,
        "Heaven owes. Not me. Brother turned the ledger around. I'll collect every grain.", { awe: 3 })
    ),
    S(
      `*He sits back down on the wall, list in his coat, and looks at you sideways.* “Brother. One question.” *Hoarse.* “If it wrote me a villain (a bandit general) to die for a hero.” *He hesitates.* “What did it write you? The same? Worse?”`,
      o("noble", "The same. And we both refused", "The same. A villain to die for a hero. And we both refused it.",
        `*He's quiet.* *Then he holds out his forearm, the Iron Legion grip.* “Two villains.” *You take it.* “Refused.” *He grips hard.* “Brother. I'd follow a villain like you into the sky.”`,
        "Two villains who refused. Gripped arms on the wall. He's my Brother. Written or not.", { trust: 3, affection: 2 }),
      o("charm", "Worse. It gave me terrible dumplings at every feast", "Worse. It gave me ten thousand years of terrible feast dumplings.",
        `*He stares at you, then laughs: the hoarse, helpless laugh from the sect feast, years ago.* “Dumplings.” *He wipes his eyes.* “Old Wu will be offended.” *He pulls a bun out of his pocket and hands it to you.* “For the line, Brother. Heaven owes you better.”`,
        "Brother made me laugh on the worst night. Gave him the bun. For the line. Always.", { affection: 3 }),
      o("villain", "Worse. And I'm going to make it regret every word", "Worse. And I'm going to make it regret every word it ever wrote about either of us.",
        `*He nods once, slowly, a marshal accepting a battle plan.* “Every word.” *He stands and salutes.* “Banner's ready, Brother. Whenever you are.” *He doesn't leave.* *He sits back down.* “…After dawn. Let's watch the dawn first.”`,
        "Regret every word. The Banner's ready. But first the dawn. Brother and me. On the wall.", { awe: 2, affection: 2 })
    )
  ),

  life(
    "yanfeiyan_life09",
    "The Saint-Son's Echo",
    { afterTalk: "yanfeiyan_life08", restHours: 40, minChapter: 11 },
    "In the Echo War, Jiang Wuya, Heaven's final hero, returned at the head of an Echo army and named the 'bandit general' as the first man he'd kill. Yan Feiyan held the line.",
    S(
      `*The mouth of the Crimson Eclipse. Across the scorched plain, the Echo of Jiang Wuya, the Tribunal's Saint-Son, stands at the head of ten thousand perfect soldiers who don't eat, don't sleep, and don't die. He raises his spear and points it straight at the Blood Banner's colours.* *His voice is bronze.* “The bandit general. The Script wrote you first to fall. Come and fall.”`,
      o("noble", "Ask Yan Feiyan what he needs", "Brother. What do you need from me?",
        `*He doesn't take his eyes off the Echo.* “Hold the right flank with the court. Tie Shan holds the centre. I hold the left.” *Clipped.* “And Brother, when it's done, make sure they eat.” *He pulls on his helmet.* “Every one.”`,
        "Brother asked what I need. I need them fed after. Always. He'll see to it. Then I can fight.", { trust: 3 }),
      o("villain", "Tell him to answer the challenge himself", "Answer him, Brother. Let the bandit general speak for once.",
        `*He rides three paces out from the line, alone, and raises his ruined voice across the plain.* “My men ate breakfast!” *It carries.* “Yours never will!” *Behind him, three thousand fed soldiers roar.* *The Echo's perfect army doesn't make a sound. That's worse for them than any answer.*`,
        "Told Heaven's final hero my men ate breakfast. Best war-cry I ever gave. Brother told me to speak. I spoke.", { awe: 3, affection: 1 }),
      o("charm", "Ask how many dumplings the Echoes ate today", "Ask him how many dumplings he thinks the Echoes ate this morning.",
        `*A ripple of laughter runs down the Banner's front rank.* *Yan Feiyan almost smiles under his helmet.* “None, Brother.” *He raises his voice.* “None! Not one!” *The laughter spreads down the whole line.* *Across the plain, ten thousand perfect soldiers stand in perfect silence, and suddenly they look very hungry.*`,
        "Brother made the line laugh before Heaven's hero. Laughing men don't break. I know. I've seen both.", { affection: 3 })
    ),
    S(
      `*The battle. The Echo army hits the left flank like a bronze wave. The Blood Banner bends, and holds. Tie Shan's shield wall in the centre doesn't move an inch. Bai Zhan's drivers run water and arrows under fire. Then the Echo of Duan Lie breaks through to the colours, and Yan Feiyan meets him with shield and sword, a starved marshal against the Saint-Son.* *He's losing. He knows it. He shouts across the field to you:* “Brother… the colours…”`,
      o("noble", "Go to him. Fight beside him", "Go to him. Cut your way to the colours and fight at his side.",
        `*You reach him as the Saint-Son's spear comes down. Two blades meet it.* *Yan Feiyan, blood in his teeth, grins at you over the crossed steel.* “They come through eight hundred,” *he rasps.* “Or they come through you.” *Together you drive the Echo back three paces, then six. Then the line closes behind you.*`,
        "Brother came to the colours. We held them together. Banner never fell. The oath held.", { trust: 3, affection: 2 }),
      o("villain", "Turn the Saint-Son's luck against him", "Turn the Saint-Son's borrowed luck back on him. Let him trip on his own destiny.",
        `*You reach across the field with Fate Sight and pull one gold thread.* *The Echo's perfect footing slips on a perfect stone.* *Yan Feiyan doesn't waste the moment. His sword goes in under the Saint-Son's guard, and the Echo comes apart like scattered ink.* *He stands over the place it fell, breathing hard.* “Luck,” *he says, very dry.* “First time it ever went my way.”`,
        "Brother turned luck for me. First time in my life it broke my way. Felt strange. Felt fair.", { awe: 3, affection: 1 }),
      o("intimate", "Shout: the Banner, not the colours! Hold the men!", "Shout across the field: forget the colours, Brother! The men! Hold the men!",
        `*He hears you.* *For a heartbeat he looks at the banner, two thousand two hundred names.* *Then he lets it fall, turns his back on the Saint-Son, and throws himself into the gap in the line where his men are breaking.* *The line holds. The Saint-Son takes the banner, and finds himself surrounded by three thousand men who no longer need it.* *They bring him down together.*`,
        "Let the colours fall to hold the men. Brother told me to. The names are on the men, not the cloth.", { affection: 3, trust: 2 })
    ),
    S(
      `*Dusk over the battlefield. The Echo army is gone. Yan Feiyan walks the Blood Banner's lines with a ledger in one hand and a ladle in the other, counting.* *He finds you.* “Brother.” *His voice is almost gone.* “Three thousand one hundred in. Two thousand nine hundred and forty out.” *He looks at the ledger.* “A hundred and sixty.” *He doesn't say anything else.*`,
      o("noble", "Ask him if they've eaten", "Brother. Have they eaten?",
        `*He looks up at you.* *Then he laughs, a cracked, exhausted sound.* “Not yet.” *He holds up the ladle.* “Doing it now.” *He hands you a bowl.* “You first. No…” *He stops himself.* “Me last. You second-to-last. Help me ladle.”`,
        "Brother asked. My question. He asked it of me. I ladled. He ladled. Everyone ate. Then us.", { affection: 3, trust: 2 }),
      o("intimate", "Read the hundred and sixty with him. Now", "Sit with him and read the hundred and sixty names aloud, now, before the fire's lit.",
        `*He sits on a broken shield and opens the ledger.* *You read them together, by name, by village. When you reach the end he closes the book.* “Never done it the same day,” *he says.* “Always waited a year. Couldn't face them sooner.” *He looks at you.* “Same day. Better. They're still close.”`,
        "Read them the same day. With Brother. They were still close. Better. I'll always do it that way now.", { affection: 3, trust: 2 }),
      o("villain", "A hundred and sixty against ten thousand Echoes", "A hundred and sixty, Brother, against Heaven's final hero and ten thousand of Heaven's soldiers.",
        `*He nods slowly.* “Against Heaven.” *He looks at the ledger.* “It's a good count. A marshal's count.” *He closes it.* “Doesn't help. Never does.” *A pause.* “But it's true. I'll tell the families that. Their sons beat Heaven's army.”`,
        "A hundred and sixty against Heaven. Good count. Doesn't help. Is true. Families will know.", { awe: 2, trust: 1 }),
      o("noble", "Tell him: the letters. You'll write them together", "The letters to their families. We'll write them together, like the others.",
        `*He looks at you, and keeps looking.* “Like the others.” *He closes the ledger.* “A hundred and sixty. That's a week of nights.” *Gruff:* “Bring better ink this time, Brother. Last lot faded.”`,
        "A week of letters. Brother remembers how. Better ink. We'll do it right.", { trust: 3, affection: 2 }, { req: { flag: "yanfeiyan_life_letters_answered" } })
    )
  ),

  life(
    "yanfeiyan_life10",
    "Everyone Has Eaten",
    { afterTalk: "yanfeiyan_life09", restHours: 48, minChapter: 12 },
    "With the Pen of Heaven settled, Yan Feiyan brought you the Iron Gate ration list one last time, and asked you to help him decide what a marshal leaves behind.",
    S(
      `*The Cloudpeak granary at dawn, full to the rafters. Yan Feiyan walks it end to end as he has every morning for years, patting every sack. He stops at the last one and sits down on it.* “Morning report, Brother.” *Hoarse.* “Everyone's eaten.” *He looks at his hands.* “There's no line. There's no Script. There's no war.” *He pulls the old ration list from his coat.* “And I've still got this.”`,
      o("charm", "Hold out your hand for his bun, one more time", "Hold out your hand, palm up, toward the pocket with the bun in it.",
        `*He looks at your hand. Then he laughs.* *Then he reaches into his pocket, and stops.* “…It's empty.” *He stares at the pocket.* “First morning in ten years I didn't take one.” *He looks up at you, astonished.* “Didn't even notice.”`,
        "No bun. Didn't take one. Didn't notice. Ten years. Brother noticed for me.", { affection: 3, trust: 1 }),
      o("noble", "Ask him what he wants to do with it", "What do you want to do with it, Brother? Now that it's over?",
        `*He turns the list over in his hands.* “Don't know.” *Clipped.* “Burn it, maybe. Bury it, maybe. Frame it, like Gu Wen's appointment.” *He looks at the names.* “Ten years it was a sin. Then a charge sheet. Now…” *He shakes his head.* “Now I don't know what it is.”`,
        "Don't know what it is any more. Brother asked. I don't know. That's new. That's peace, maybe.", { trust: 3 }),
      o("villain", "There'll be other wars. Keep it as a reminder", "There'll be other wars. Keep it, as a reminder of what we refuse to do.",
        `*He nods slowly.* “Other wars.” *He folds it.* “Always are.” *He looks at the full granary.* “Every marshal after me should see this. First day. Before the cloak.” *He holds it a moment longer.* “So they know what a list costs.”`,
        "Every marshal sees it first. Before the cloak. That's what it's for now. Brother found the use.", { awe: 2, trust: 1 })
    ),
    S(
      `*He looks along the granary, at the light coming through the high windows.* “When I'm gone, Brother…” *He holds up a hand before you can speak.* “I'm forty and a soldier. You're Heaven's problem. Let me say it.” *Clipped.* “When I'm gone, I want to leave something. Not a statue. Han Feng can have the statue.” *He pats the sack.* “Something that feeds people.”`,
      o("noble", "The code. Every army fed, forever", "The Iron Rations Code. Every army in the provinces, fed first, forever.",
        `*He nods slowly.* “Nine banners. Then fourteen. Then the Ashen Wastes.” *He looks at you.* “Feng Ling's legions eat before they march now. War-Queen. Never fed a soldier in her life.” *Something almost like pride in his ruined voice.* “That's mine. That'll outlast me.”`,
        "The code. Fourteen banners. Feng Ling's legions eat first. That's my monument. Arithmetic, done right.", { trust: 3, affection: 2, righteous: 1 }, { req: { flag: "yanfeiyan_life_code_written" } }),
      o("intimate", "The farms below the ridge. Their grain, their land", "The farms below the ridge. Eight hundred families on their own land, growing their own grain.",
        `*He looks out the high window toward the terraces below Cloudpeak, green with rice.* “Their land.” *His voice goes very rough.* “Liu Shun's mother lives down there now. Moved last spring. Took her pension in land.” *He stands at ease.* “She sends me rice every harvest. Says it's from her son.”`,
        "Liu Shun's mother on our land. Sending me rice from her son. I can't. I can. I do.", { affection: 4, trust: 1 }, { req: { flag: "yanfeiyan_life_farmers" } }),
      o("charm", "A granary named after him. Han Feng can have the statue", "A granary. The Yan Feiyan Granary. Han Feng can have his statue in front of it.",
        `*He actually laughs.* “A granary.” *He looks around.* “My name over the door of the thing I check three times a day.” *He shakes his head.* “Han Feng's statue will face it. Drunk.” *A pause.* “…Fine. Granary. Full. Forever. That's a good monument for a hungry man.”`,
        "My name on a granary. Full forever. Han Feng's drunk statue in front. Perfect.", { affection: 3 }),
      o("villain", "The Banner itself. Unbroken, forever", "The Blood Banner. The colours never fall. That's what you leave.",
        `*He looks toward the Gate, where the rewoven banner flies.* “Two thousand two hundred names.” *He nods.* “And a hundred and sixty more, now.” *His jaw sets.* “Colours never fall. Swore it. You swore it.” *He grips your forearm.* “Keep it flying, Brother. After me. That's all.”`,
        "Keep the colours flying after me. Brother will. Ten thousand years if he has to.", { awe: 2, trust: 2 })
    ),
    S(
      `*He stands, the old ration list in his hand, and holds it out to you.* “You decide, Brother. You finished the names with me, that first anniversary. You read the letters with me.” *Hoarse:* “Last thing on the list. Your hand.”`,
      o("noble", "Write at the bottom: ‘Everyone has eaten.’", "Take a brush and write at the very bottom of the list: ‘Everyone has eaten.’",
        `*He watches you write it under Bai Ke's name.* *Then he reads the whole list one last time, top to bottom, every name, aloud, and ends with yours.* “Everyone has eaten.” *His voice breaks completely.* *He folds it and puts it, at last, not in his coat but on the granary's altar shelf, under a bowl of rice.* “There. Fed.”`,
        "Everyone has eaten. At the bottom of the list. Under Ke. Brother wrote it. Now it's true.", { trust: 3, affection: 3 }),
      o("intimate", "Burn it together, here, and eat after", "Burn it together, here, in the granary brazier. Then eat breakfast. Sitting down. Hot.",
        `*He looks at the list for a sentry’s turn.* *Then he holds a corner to the brazier, and you hold the other, and it burns slowly from both ends toward the middle, toward Bai Ke's name.* *When it's ash, he takes a deep breath.* “Breakfast,” *he says.* “Hot. Sitting.” *He sits.* *He eats first.* *Then he notices, and laughs until he cries.*`,
        "Burned it with Brother. Ate first. First time in ten years. Didn't notice till after. That's how I know.", { affection: 4, trust: 1 }),
      o("charm", "Write: ‘Noted. Carried on.’", "Write at the bottom, in his own style: ‘Noted. Carried on.’",
        `*He reads it, and his ruined voice cracks into a laugh.* “My words.” *He shakes his head.* “Report closed.” *He folds the list one final time.* “Noted, Brother. Carried on.” *He salutes you: not a marshal's salute, a soldier's, the kind men give each other on the line.*`,
        "Noted, carried on. Report closed. Brother closed it. Ten years. Carried on.", { affection: 3, trust: 2 })
    )
  ),
];

// =============================================================================================
// QUEEN LENG SHUANG — Dao Partner (domain sovereign; may be wed: wed_lengshuang). Mornings without gauntlets, the
// War-Queen at Cloudpeak, an uncle's son at court, the lake at midnight, the Velvet Empress, Cardinal Yin at last,
// a cold she hid, what the stars read now, the swordsman's Echo, and level ground.
// Sets: lengshuang_life_bare_court / _gauntlets_private (01) · _fengling_truce / _fengling_frozen (02) ·
// _cousin_pardoned / _cousin_exiled (03) · _yin_frozen / _yin_judged (06) · _no_secrets (07)
// =============================================================================================

const lengshuang: CompanionTalk[] = [
  life(
    "lengshuang_life01",
    "A Morning Without Gauntlets",
    { recruited: false, minMilestones: 5, restHours: 24 },
    "The Snow Queen woke beside you and did not know how to begin a day that wasn't a reign. You helped her decide where her gauntlets belong.",
    S(
      `*The hidden warm room, dawn. You wake to find Leng Shuang already sitting up beside you in the furs, perfectly straight-backed, hair loose, watching the hearth. Her gauntlets lie on the stone beside the bed, side by side.* “We have been awake for an hour.” *She does not look at you.* “We do not know what a queen does in the morning when there is no one to receive. We have been trying to issue Ourself an order.”`,
      o("noble", "Ask what she would like, not what she should do", "Not what a queen should do. What would you like to do?",
        `*Long silence.* “Like.” *She turns the word over as if it were foreign.* “…I would like to lie down again.” *She says it very stiffly.* “And not get up until the hearth needs wood.” *A pause.* “That is a terrible order. I have never given anyone a worse one.”`,
        "He asked what I would like. I said it. Lie down. A queen does not lie down. I did.", { trust: 3, affection: 1 }),
      o("charm", "Order her back under the furs", "Then I'll issue it for you. Back under the furs, Majesty. That is all.",
        `*Her eyes widen by a hair.* “You used Our dismissal.” *Something moves at the corner of her mouth.* “…Insolent.” *She lies back down, very precisely, as if obeying a court summons.* “We are complying. Under protest.” *She moves closer.* “Considerable protest.”`,
        "He said 'That is all' to me. In bed. I should have him exiled. I moved closer instead.", { affection: 3, awe: 1 }),
      fade("intimate", "Reach for her bare hand, and pull her down", "Take her bare hand, kiss the inside of her wrist, and draw her back down beside you.",
        `*Her breath catches at the wrist: Frostveil's most private place for a kiss, after the hand.* “You know what that means.” *Not a question.* “Of course you know.” *She lets you draw her down, and the formality goes out of her all at once.* “Then mean it,” *she whispers,* *and the hearth burns low before either of you thinks about the morning again.*`,
        "The wrist. He knew. Of course he knew. The morning can wait. Frostveil can wait. I have never said that.", { affection: 4 })
    ),
    S(
      `*Later, dressed, she stands at the hearth with the gauntlets in her bare hands, turning them over.* “Since I was twenty-two I have worn these before anyone. Ministers, envoys, servants. My uncles' graves.” *She looks at her own fingers.* “At the ceremony the court watched Our steel fog in your hands and wondered why it stayed on. Now they are waiting to see whether it ever comes off.” *She lifts her eyes.* “I have not decided.”`,
      o("noble", "Tell her they hid her hands, not her heart", "They were for the cold, not for hiding. You're not cold any more.",
        `*She looks at the gauntlets.* “For the cold.” *Very quietly:* “That is what I told everyone. It was true. It was also not true.” *She sets them on the mantel.* “They hid that my hands shook, the winter I crowned myself. I wore them so no one would see a girl of twenty-two shaking.”`,
        "I told him why I wore them. Not the cold. The shaking. Now he knows. Only him.", { trust: 3, affection: 1 }),
      o("villain", "Note that the court reads every gesture", "Your court will read whatever you do with them as policy. Choose like a queen.",
        `*She nods slowly, approving.* “Like a queen.” *She weighs them.* “Bare hands say 'the Queen is changed'. Gauntlets say 'the Queen is unchanged, and the Sovereign is her exception'.” *Her mouth thins.* “The second is more frightening. I find I like frightening.”`,
        "He reminded me that I am still a queen. Even in love. Especially. I needed that.", { awe: 2, trust: 1 }),
      o("charm", "Offer to wear them yourself, to confuse the court", "I could wear them to court instead. That would confuse everyone.",
        `*She looks at you. She looks at your hands. She looks at the gauntlets, which would not fit you.* *A sound escapes her that might, in another woman, be a snort.* “We would pay to see it.” *She sets them down.* “No. They are Ours. But you may carry them. Sometimes.”`,
        "He would wear my gauntlets to court. Ridiculous. I almost laughed. Twice in a morning.", { affection: 3 })
    ),
    S(
      `*The court bell rings the hour of audience. She picks up the gauntlets one last time.* “Decide with Us.” *Formal again, but her bare fingers are tight on the steel.* “Once the lake has heard Our vow, bare-handed before the court, every day after. Or gauntlets for the court always, and bare hands only for you, here, where no one sees.”`,
      o("noble", "Bare-handed. Let Frostveil see their queen is warm", "Bare-handed, from the lake on. Let Frostveil see that its queen is warm, and that warmth didn't make her weak.",
        `*She sets both gauntlets on the mantel, looks at them there, and takes them down again.* “From the lake, then. Not one day before; the lake hears a vow first, and keeps it until the thaw.” *She draws them on.* *At audience she sits the ice throne in steel as she always has, but now and then she taps one starsteel finger on the arm of the throne, twice, in your direction, and the ministers spend the whole morning wondering what has been decreed.*`,
        "I have set a date for my own bare hands. I have set dates for executions and treaties. Never for myself. The ministers will be told on the lake, with everyone else.", { trust: 3, affection: 2, righteous: 1 }, { setFlag: "lengshuang_life_bare_court" }),
      o("intimate", "Gauntlets for them. Your hands are mine", "Wear them for the court. Your bare hands are mine. Only mine.",
        `*Her breath stops for a moment.* “Only yours.” *She pulls the gauntlets on, slowly, one finger at a time, watching you the whole while.* *At audience she is exactly as cold as ever. But when she passes you on the dais, she brushes one steel-clad knuckle against yours, very lightly, where no one can see.*`,
        "Only his. A secret I wear on both hands before the whole court. The most private thing a queen has ever owned.", { affection: 4 }, { setFlag: "lengshuang_life_gauntlets_private" }),
      o("villain", "Gauntlets. Let them wonder what they're missing", "Gauntlets. Let the court wonder what only I get to see.",
        `*Her eyes glint, glacial and pleased.* “Let them wonder.” *She dons the gauntlets with a snap.* “They will invent stories.” *She adjusts the cuff.* “None of the stories will be as good as the truth.” *She walks to the door.* “That is all.” *A pause.* “That is not all. I will see you at dusk.”`,
        "Let them wonder. He likes the court afraid of what it cannot see. So do I. We are well matched.", { awe: 2, affection: 2 }, { setFlag: "lengshuang_life_gauntlets_private" })
    )
  ),

  life(
    "lengshuang_life02",
    "Two Queens at Cloudpeak",
    { recruited: false, afterTalk: "lengshuang_life01", restHours: 36, minChapter: 7 },
    "War-Queen Feng Ling and the Snow Queen found themselves at Cloudpeak on the same day. Frost reached the third courtyard before anyone thought to send for you.",
    S(
      `*The Crimson-Jade Inner Pavilion's courtyard, which is currently white with frost from the flagstones to the eaves. In the middle of it, War-Queen Feng Ling has an arm slung around your shoulders, laughing about something loudly. At the far end, Leng Shuang stands perfectly still in silver and white. The ornamental pond between them has frozen solid.* *Feng Ling, cheerfully:* “Ice-face! Didn't know you visited!” *Leng Shuang:* “We did not know you were permitted indoors.”`,
      o("noble", "Step out from under Feng Ling's arm, courteously", "Step courteously out from under Feng Ling's arm and walk to Leng Shuang's side.",
        `*Feng Ling's arm slides off. She grins, unbothered.* *Leng Shuang does not look at you as you arrive beside her. But the frost stops spreading.* “Sovereign.” *Very cold.* “Your guest is loud.” *Quieter:* “…Thank you.”`,
        "He walked to me. Across the courtyard. In front of her. The frost stopped. I didn't tell it to.", { trust: 2, affection: 2 }),
      o("charm", "Ask both queens to stop freezing the fish", "Majesties. Could we agree not to freeze the carp?",
        `*Feng Ling bursts out laughing.* *Leng Shuang glances at the pond, where several carp are suspended in ice with expressions of mild surprise.* “…The carp are acceptable losses.” *But she lifts one gauntleted finger, and the pond thaws.* *A carp, released, swims indignantly in a circle.*`,
        "He worried about the fish. In the middle of a war of queens. I thawed them. I am not sure why.", { affection: 2, awe: 1 }),
      o("villain", "Stay exactly where you are and watch", "Stay exactly where you are, Feng Ling's arm and all, and watch what the Snow Queen does.",
        `*The frost reaches the eaves. Icicles form on the roof. Feng Ling's grin falters as her breath begins to steam.* *Leng Shuang walks the length of the courtyard, slowly, and stops in front of you both.* “Remove your arm,” *she says to Feng Ling,* “or We will remove it for you.” *Feng Ling removes it, delighted.* “THERE she is.”`,
        "He watched me be jealous. On purpose. I should be furious. I am. I also crossed the courtyard.", { awe: 2, affection: 1 })
    ),
    S(
      `*Later, in her rooms in the Inner Pavilion, where someone has had the brazier heaped with charcoal for her and she has not let it be lit. She sits with her gauntlets on, which is how you know she's upset.* “Four times she probed my border. Four times I froze her out.” *Clipped.* “She calls me 'Ice-face'. She sends me war-axes as gifts. She puts her arm around my…” *She stops.* “Around you. In your own court. As if she had the right.”`,
      o("intimate", "Tell her nobody has your bare hands but her", "She can lean on my shoulder all she likes. Only one queen has ever had my hands warm hers.",
        `*She looks at the unlit brazier for a while, as if it had said it.* *Then she removes one gauntlet, slowly, and holds out her hand without looking at you.* *You take it between yours.* “…Only one.” *Her fingers tighten.* “I am being childish. I am thirty-two and a queen and I am being childish.” *She doesn't let go.* “Do not stop.”`,
        "Only one queen. Bare hands. He knew exactly what to say. I am childish, and warm, and I don't care.", { affection: 4 }),
      o("noble", "Tell her Feng Ling respects her more than anyone", "She's probed your border four times because you're the only ruler she considers her equal.",
        `*She considers that, coldly.* “Her equal.” *A pause.* “She signs her letters 'your rival'.” *Another pause.* “I sign mine the same way.” *She looks at the cold brazier.* “…Perhaps that is not an insult. Perhaps it never was.”`,
        "Her equal. Eleven years of letters. 'Your rival'. He made me read them differently.", { trust: 3 }, { req: { flag: "fengling_life_queens_allied" } }),
      o("charm", "Note that Feng Ling flirts with everyone, including walls", "Feng Ling flirts with everyone. I watched her compliment a siege tower once.",
        `*Her mouth twitches against her will.* “A siege tower.” *A breath.* “…Was it a good siege tower?” *You assure her it was. She makes a sound that is very nearly a laugh.* “Then she has taste. In towers.”`,
        "He made me laugh about Feng Ling. That is a thing I did not know was possible.", { affection: 3 }),
      o("villain", "Say jealousy suits her. It makes the frost prettier", "Jealousy suits you. The frost was beautiful.",
        `*She turns and looks at you, very slowly.* “You enjoyed it.” *Not a question.* “You stood there with her arm around you and enjoyed watching Us freeze the courtyard.” *Her eyes narrow.* “…You will pay for that tonight.” *It doesn't sound like a threat. It sounds like a promise.*`,
        "He enjoyed my jealousy. I should be offended. I will make him pay. He will enjoy that too.", { awe: 2, affection: 1 })
    ),
    S(
      `*A messenger at the door: War-Queen Feng Ling requests the honour of the Snow Queen's company at dinner. 'Bring your temper, Ice-face. I'll bring the wine.'* *Leng Shuang reads it twice.* “We can accept. Sit across a table from her. Speak of borders, and the Tribunal, and Heaven.” *Glacial:* “Or We can send back a block of ice with her message frozen in it. Advise Us.”`,
      o("noble", "Accept. Two queens, one front", "Accept. Two queens on one front against Heaven is worth more than four border wars.",
        `*She sets the letter down.* “One front.” *She draws on her gauntlets.* “Very well. We will dine with her.” *At the door she pauses.* “If she puts her arm around you at dinner, We will freeze her wine.” *The dinner lasts until the third bell. Both queens leave it insulting each other almost fondly.*`,
        "Dinner with Feng Ling. She called me Ice-face nine times. I called her Ash-brain seven. We have a treaty.", { trust: 3, affection: 1, righteous: 1 }, { setFlag: "lengshuang_life_fengling_truce" }),
      o("villain", "Send the ice. Let her come to you", "Send the ice. Let her come to Frostveil and ask properly.",
        `*A slow, cold smile.* “Properly.” *She freezes the message in a perfect cube and has it carried to Feng Ling's quarters on a silver tray.* *An hour later, a reply arrives: the cube, shattered, and a note.* ‘Fine. Your citadel. Next month. Wear something warm.’ *Leng Shuang reads it.* “She is coming to Us.” *Satisfied:* “As she should.”`,
        "She will come to me. As a rival should. He understood that before I did.", { awe: 2, affection: 1 }, { setFlag: "lengshuang_life_fengling_frozen" }),
      o("charm", "Accept, and seat me between you", "Accept, and insist I'm seated exactly between you.",
        `*She looks at you for a long, cold moment.* “Between us.” *A pause.* “So that neither of us may touch you without reaching across the other.” *Her eyes gleam faintly.* “That is either diplomacy or cruelty.” *She accepts. It is both. Nobody touches you all night, and both queens notice the other noticing.*`,
        "Seated him between us. Feng Ling reached for the wine and stopped. So did I. He enjoyed every moment.", { affection: 3, awe: 1 }, { setFlag: "lengshuang_life_fengling_truce" })
    )
  ),

  life(
    "lengshuang_life03",
    "The Uncle's Son",
    { recruited: false, afterTalk: "lengshuang_life02", restHours: 40 },
    "A young man came to the Frozen Citadel to ask for the lands of the uncle she executed: his father. Leng Shuang asked you to sit beside her while she judged him.",
    S(
      `*The throne room. A young man of perhaps twenty kneels on the ice floor below the throne, in a threadbare mantle with the old Leng family crest picked out on it. He has his father's jaw. Leng Shuang knows it; you can tell by how still she sits.* “Leng Rui,” *she says, without inflection.* “Son of Leng Kuo. Third uncle. We spared you. You were nine.” *A pause.* “You have come back.”`,
      o("noble", "Ask the young man why he came", "Ask him, plainly, why he's come.",
        `*Leng Rui doesn't look up.* “My father's lands, Majesty. The northern valley. I've farmed a tenant's plot on them for ten years.” *His voice shakes, then steadies.* “I don't ask for his title. I ask for his fields. I've earned them. With my hands.”`,
        "He asked the boy. The boy answered like a farmer, not a lord. Leng Kuo never once spoke that plainly.", { trust: 2 }),
      o("villain", "Watch the young man's thread before anyone speaks", "Say nothing. Read the young man's thread before he says a word.",
        `*Grey. Ordinary. No black, no red, no hidden seal.* *You lean toward the Queen and murmur it.* *She doesn't move, but something in her shoulders eases by a hair.* “Grey,” *she repeats, so quietly only you hear.* “Not a pawn. Just a boy.” *Then, louder:* “Speak, Leng Rui.”`,
        "Grey thread. Not another letter from the Cardinal. Just a boy. He checked before I had to ask.", { awe: 1, trust: 2 }),
      o("charm", "Note the young man is kneeling on very cold ice", "He's been kneeling on ice for some time. Perhaps a cushion?",
        `*Leng Shuang's eyes flick to you.* *Then to the young man, whose knees are visibly blue.* *She lifts one finger. A servant brings a cushion.* *Leng Rui stares at it, and then at her, as if no one has been kind to him in ten years.* “…Thank you, Majesty.”`,
        "A cushion. I did not think of it. My uncles never thought of anyone's knees either. I will.", { affection: 2, trust: 1 })
    ),
    S(
      `*She dismisses the court and, for the first time in your presence, speaks from the throne to only you.* “I killed his father in front of him. He was nine. He hid behind a curtain and I saw his boots.” *Her gauntleted hands are very still on the armrests.* “I spared him because he was a child. I have watched him for ten years in case he grew into his father.” *Quiet:* “He grew into a farmer. I do not know what to do with that.”`,
      o("intimate", "Go up the steps and take her hand", "Climb the steps of the ice throne (which no one does) and take her gauntleted hand.",
        `*She stares at you, standing on the throne's steps where no one has stood in ten years.* *Then she removes the gauntlet and gives you her hand.* “His boots,” *she says, very low.* “Small. Red leather. I have dreamed of those boots every winter.” *Her fingers tighten.* “I never told anyone. Not even the stones.”`,
        "He climbed my steps. No one climbs them. I told him about the boots. Ten years.", { affection: 4, trust: 1 }),
      o("noble", "Tell her mercy then was right. Mercy now can be too", "You were right to spare him then. You can be right again now.",
        `*She considers it, utterly still.* “Mercy, twice.” *A long silence.* “The court will say the Queen grows soft.” *Her eyes narrow.* “Let them say it to Our face.” *She looks down at the empty floor where he knelt.* “…They will not.”`,
        "Mercy twice. He says it like it costs nothing. It costs everything. He knows. He said it anyway.", { trust: 3, righteous: 1 }),
      o("villain", "The son of a traitor is a risk forever", "The son of a traitor is a risk for as long as he lives. You know that better than anyone.",
        `*She nods slowly.* “Better than anyone.” *Her voice is flat as a frozen lake.* “My uncles raised me. I was their risk.” *She looks at the door he left by.* “They underestimated me. I will not underestimate him.” *A pause.* “…Even if he is only a farmer.”`,
        "A risk. He's right. I was a risk too, once. My uncles died of underestimating one.", { awe: 2, trust: 1 })
    ),
    S(
      `*She summons Leng Rui back. He kneels on the cushion. She looks down at him for the length of a first snowfall, then at you.* “Advise Us, Sovereign.” *Formal, cold.* “We may give him his father's fields: not the title, not the seal, only the land he has farmed. Or We may send him south, beyond the passes, with silver enough to begin elsewhere, and never see his father's jaw again.”`,
      o("noble", "Give him the fields. He's earned them", "Give him the fields. He's earned them with his own hands. That's the law you want Frostveil to keep.",
        `*She descends one step, only one, and speaks directly to him.* “The northern valley is yours. The fields. Not the title.” *Leng Rui bows until his forehead touches the cushion.* *As he rises, she adds, very coldly,* “You had red boots. You hid behind the curtain.” *He freezes.* “…I am sorry you saw,” *she says.* “That is all.”`,
        "I said sorry. To my uncle's son. From the throne. The ice did not crack. It held.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "lengshuang_life_cousin_pardoned" }),
      o("villain", "Send him south. A queen can't afford that jaw", "Send him south, with silver. A queen can't afford to look at that jaw every winter.",
        `*She nods once.* “South.” *She speaks to him without descending.* “You will leave Frostveil by the next thaw. You will have silver enough for a farm of your own, beyond the passes.” *Leng Rui bows, white-faced.* *After he's gone, she says,* “That was not mercy.” *A pause.* “It was not cruelty either. It was distance. I need distance from those boots.”`,
        "Distance. Not mercy, not cruelty. He gave me a third choice. I took it. I will not dream of boots now.", { awe: 2, trust: 1 }, { setFlag: "lengshuang_life_cousin_exiled" }),
      o("intimate", "Let her judge. Hold her hand while she does", "This is yours, Shuang. Judge him. I'll be here, holding your hand.",
        `*She keeps her bare hand in yours, on the armrest, in full view of the young man.* *Then she gives him the fields.* *Leng Rui sees her hand in yours, and something in his face changes.* “Majesty,” *he says.* “My father never held anyone's hand.” *Leng Shuang:* “No. He did not.” *She doesn't let go.* “Go and farm, cousin.”`,
        "Cousin. I called him cousin. With my hand in his. My uncle's son saw a queen held. Good.", { affection: 3, trust: 2 }, { setFlag: "lengshuang_life_cousin_pardoned" })
    )
  ),

  life(
    "lengshuang_life04",
    "The Lake at Midnight",
    { recruited: false, afterTalk: "lengshuang_life03", restHours: 36 },
    "The Snow Queen took you to the frozen lake where Qin Haoran fell, at midnight, and showed you the one frivolous thing she has never let anyone see her do.",
    S(
      `*Midnight. The frozen lake below the Citadel, black ice under a sky full of stars. Leng Shuang meets you at the shore in a plain white cloak (no crown, no mantle) with two pairs of bone skates in her hands.* “When I was a girl, before my uncles, I skated here every night of winter.” *She holds out a pair without looking at you.* “I have not skated since I took the crown. A queen does not skate.” *A pause.* “Tonight I am not a queen.”`,
      o("charm", "Admit you've never skated in your life", "I should confess: in all my years, and there are more of them than you'd think, I have never once skated.",
        `*She turns and looks at you with naked disbelief.* “Never.” *Something very like delight dawns in her glacial eyes.* “The Sovereign who reads Heaven. Who has never stood on skates.” *She kneels at your feet and begins lacing them for you, very efficiently.* “You will fall. Repeatedly. I will watch.”`,
        "He has never skated. I will teach him. He will fall. I have never anticipated anything so much.", { affection: 3 }),
      o("noble", "Lace them on and follow her onto the ice", "Lace on the skates without a word and follow her out onto the black ice.",
        `*She glides out, and for a moment the Snow Queen is gone and there is only a woman skating fast and sure under the stars, cloak streaming.* *She circles back to you, cheeks pink, and doesn't seem to know she's smiling.* “Keep up,” *she says.* *It's an order. It isn't.*`,
        "He followed me onto the ice without asking anything. I skated. I forgot to be a queen for a whole circle.", { trust: 2, affection: 2 }),
      o("villain", "Note this is where Qin Haoran fell through", "This is the ice that cracked under Qin Haoran.",
        `*She stops lacing.* “Yes.” *She looks out at the black ice.* “The stars said I would wed him on this lake.” *She stands and steps onto it, steady as a blade.* “I would like to skate over the spot where the prophecy drowned.” *She looks back at you.* “Every night, if I could.”`,
        "The spot where the prophecy drowned. He named it. I skated over it. It felt like dancing on a grave. A good grave.", { awe: 2, affection: 1 })
    ),
    S(
      `*Far out on the lake, under the full sweep of stars. She's taught you enough not to fall, mostly. She skates backward in front of you, holding both your hands, bare.* “My mother taught me here.” *Her voice is softer than you've ever heard it.* “Before she died. Before the uncles. She said a queen should know how to do one thing beautifully that is entirely useless.” *She looks down at your joined hands.* “I had forgotten.”`,
      o("intimate", "Tell her it's the most beautiful thing you've seen her do", "Tell her the truth: it's the most beautiful thing you've ever seen her do.",
        `*She stops gliding.* *You coast into her, and she catches you, and for a moment you stand together in the middle of the frozen lake with her face very close.* “More beautiful than killing three uncles?” *Dry, but her voice wavers.* “More beautiful than anything,” *you tell her.* *She kisses you, cold and sweet, under the stars.*`,
        "More beautiful than anything. He said it in the middle of the lake. I kissed him. No one saw. Only the stars.", { affection: 4 }),
      o("noble", "Ask her to tell you about her mother", "Tell me about your mother.",
        `*She skates a slow circle around you, thinking.* “She laughed loudly. The court disapproved.” *A pause.* “She skated badly and didn't care. She called me 'little frost'.” *Another circle.* “My uncles stopped anyone calling me that after she died.” *Very quietly:* “No one has said it in twenty years.”`,
        "Little frost. I said it out loud. Twenty years. He did not use it. He just listened. That was the right thing.", { trust: 3, affection: 1 }),
      o("charm", "Let go of her hands and attempt a spin", "Let go of her hands and attempt, very boldly, a spin.",
        `*You do not spin. You fall, magnificently, flat on your back on the black ice.* *There is a silence.* *Then the Snow Queen of Frostveil laughs, out loud, helplessly, the sound ringing across the frozen lake, and skates over and lies down on the ice beside you, still laughing, looking up at the stars.*`,
        "He fell. I laughed. Out loud, on the lake. Then I lay down beside him. A queen. On the ice. Laughing.", { affection: 3, trust: 1 })
    ),
    S(
      `*The stars wheel overhead. She's lying beside you on the black ice, cloak spread under you both, her bare hand in yours.* “There is a snow pavilion on the far shore. My mother's. No one has opened it in twenty years.” *She turns her head to look at you.* “I had it opened this afternoon. And a fire laid.” *A pause.* “We are very cold, Sovereign. It would be practical.”`,
      fade("intimate", "‘Little frost.’", "Lean close and say, very softly: little frost.",
        `*Frost feathers across the pillow under her cheek, then melts.* *Then she sits up, pulls you up by both hands, and skates for the far shore so fast you can barely keep up, not letting go.* *In the snow pavilion the fire is already burning.* “Say it again,” *she whispers, pulling the cloak from your shoulders.* “Again. All night.”`,
        "He said it. Little frost. He was the first in twenty years. He will be the only one.", { affection: 4, trust: 1 }),
      fade("charm", "Ask whether she's commanding or requesting", "Is that a command, Majesty, or a request?",
        `*She stands, brushing ice from her cloak.* “We do not request.” *She skates two strokes toward the far shore, then looks back over her shoulder, eyes glinting.* “…I am requesting.” *She doesn't wait to see if you'll follow. She knows.*`,
        "I requested. A queen requested. He followed. He always follows when I ask. I will ask more often.", { affection: 3, awe: 1 }),
      fade("noble", "Carry her there. Badly, on skates", "Gather her up in your arms and attempt to skate to the far shore carrying her.",
        `*She stiffens in outrage.* “Put Us…” *You wobble. She clutches your neck.* *You make it, somehow, both of you laughing, and stagger through the pavilion door and fall together onto the furs before the fire.* *She's still laughing when she kisses you.* “You are absurd,” *she breathes.* “Don't stop.”`,
        "He carried me across the lake on skates. Badly. We fell in the door. I have never laughed so much in one night.", { affection: 4 })
    )
  ),

  life(
    "lengshuang_life05",
    "The Velvet Empress",
    { recruited: false, afterTalk: "lengshuang_life04", restHours: 36, minChapter: 9 },
    "Leng Shuang came with you to the Velvet Abyss after the eclipse coup. She dined with Empress Ye Mo, and learned that the Cardinal had slipped away again.",
    S(
      `*The Velvet Abyss, the night after the eclipse coup. Leng Shuang walks through the silk-and-smoke streets in white and silver like a blade drawn through velvet. Every courtesan, every fox-eyed courtier, steps aside.* “Cardinal Yin was here,” *she says, without inflection.* “Nineteen years. Raising a boy to overthrow an empress.” *Frost spreads from her boots across the lacquered street.* “He has gone. Again.”`,
      o("noble", "Tell her you'll find him", "He's fled upward, to the Citadel. We'll find him there.",
        `*She stops walking.* “The Citadel.” *She looks up, past the Abyss's smoky sky.* “Ten years I could not reach him. Now he flees to where We are going anyway.” *Her gauntleted hand closes.* “Good. Let him wait for Us. Let him know We are coming.”`,
        "He is going where we are going. Patience has a destination now. I can be patient a little longer.", { trust: 3 }, { req: { flag: "lengshuang_yin_patience" } }),
      o("villain", "Show her the trail of the cuts she ordered", "Your thousand cuts reached him even here. His agents are gone. He fled with no one.",
        `*A slow, cold satisfaction.* “With no one.” *She looks at the empty palace windows.* “Every hand We froze, one by one. He had to flee the Abyss alone.” *Her voice drops.* “A man who wrote my uncles' letters, alone in the dark. Running.” *She resumes walking.* “Not enough. But a beginning.”`,
        "The cuts worked. He fled alone. Not enough. He knew I'd say that. He agreed.", { awe: 3 }, { req: { flag: "lengshuang_yin_vengeance" } }),
      o("charm", "Note she's frosting the Empress's streets", "You're frosting the Empress's streets, Shuang. She may send a bill.",
        `*She glances down at the ice spreading from each step.* “Let her.” *She doesn't stop it.* “We are a guest.” *A pause.* “A cold one.” *She keeps walking, leaving a trail of frost behind her through the silk city.*`,
        "He noticed the frost. He didn't ask me to stop. I'm angry. He lets me be angry. That is rare.", { affection: 2, awe: 1 }),
      o("intimate", "Take her gauntleted hand as you walk", "Take her gauntleted hand as you walk, steel and all.",
        `*She doesn't look at you.* *But the frost stops spreading, step by step, until her boots leave only ordinary footprints.* “I am still angry,” *she says, very quietly.* “I would like to be angry while holding your hand. Is that permitted?”`,
        "Angry, holding his hand. The frost stopped on its own. He doesn't even have to try.", { affection: 3, trust: 1 })
    ),
    S(
      `*The Empress's banquet. Ye Mo, twelve hundred years old and amused by everything, pours wine for the Snow Queen with her own hand.* “Queen Leng Shuang. Cardinal Yin wrote your uncles' letters. He wrote my coup.” *She smiles.* “We have so much in common.” *Leng Shuang regards the wine without touching it.* “We do not drink with people who let a child be raised as a weapon for nineteen years to learn a name.”`,
      o("noble", "Back Leng Shuang. Firmly, courteously", "Back her, courteously but firmly: the Snow Queen speaks for Cloudpeak on this.",
        `*Ye Mo's eyebrows rise.* *Then she laughs, low and genuinely delighted.* “The Sovereign's queen has a conscience.” *She sets down the wine.* “Very well. I'll drink to the boy, then. Ye Xuan. Who is free.” *Leng Shuang considers this for a long, cold moment, then lifts her cup.* “To the boy.”`,
        "He backed me. Before an empress. She drank to the boy. So did I. That was the right toast.", { trust: 3, affection: 1 }),
      o("villain", "Point out Ye Mo's patience caught the Cardinal's hand", "Ye Mo's patience caught the Cardinal's hand. Yours froze his fingers. You're both hunting the same man.",
        `*Leng Shuang turns her head slowly to look at you.* *Then back at the Empress.* “…The same man.” *Ye Mo smiles.* “Nineteen years I watched him. Ten years you hunted him. Between us, little queen, we know him better than his own mother.” *Leng Shuang, coldly:* “Do not call Us little.” *She drinks.*`,
        "He made an ally of a monster. For me. I drank with her. I'll wash my mouth later.", { awe: 2, trust: 1 }),
      o("charm", "Tell the Empress Leng Shuang only drinks ice wine", "Tell the Empress, gravely, that the Snow Queen only drinks wine colder than her heart.",
        `*Ye Mo laughs aloud.* “Then I have nothing cold enough.” *She snaps her fingers; a servant brings a jar packed in snow from the Abyss's deepest cellar.* *Leng Shuang regards it.* *She touches the jar, and frost blooms over it.* “…Now it is cold enough.” *She drinks. The Empress applauds.*`,
        "He made a joke of my heart, to an empress. I made it true with a touch. She applauded. He grinned.", { affection: 3, awe: 1 })
    ),
    S(
      `*Late, on a balcony above the silk city, alone. She has removed both gauntlets and grips the balustrade with bare hands.* “The Empress let a boy be raised as a weapon.” *Quiet.* “My uncles raised me as a bride for a prophecy.” *She looks out over the Abyss.* “Is that what all thrones are? Children raised for someone else's sentence?”`,
      o("intimate", "Not yours. Not any more", "Not yours. Not any more. You crowned yourself.",
        `*She closes her eyes.* “Crowned myself.” *Her hands loosen on the stone.* “At dawn. With my own hands. Snow in my hair.” *She opens her eyes.* “I have never thought of it like that. I always thought of the night before.” *She turns to you.* “Thank you for the dawn.”`,
        "The dawn. Not the night. He gave me the morning after my worst night. I have never once had it before.", { affection: 3, trust: 2 }),
      o("noble", "Then make Frostveil's the first that isn't", "Then make Frostveil the first throne that isn't. No prophecies. No raised brides. Law.",
        `*Her breath frosts and clears.* “No prophecies.” *She thinks of the Star-Readers' Tower.* “No children raised for sentences.” *A slow nod.* “We will write it. The Winter Law. Article one.” *She looks at you.* “You will help Us word it. You are better with words than We are. We are better at enforcing them.”`,
        "The Winter Law. Article one: no one is raised for someone else's sentence. He'll word it. I'll enforce it.", { trust: 3, righteous: 2 }),
      o("villain", "All thrones. That's why we're taking Heaven's", "All of them, Shuang. That's why we're going to take the one at the top.",
        `*Something hard and bright comes into her face.* “The one at the top.” *She looks up, past the smoke, toward the sky.* “Then that is where We are going.” *She draws her gauntlets back on.* “Not for vengeance. For the next girl. And the next boy.” *A pause.* “Also for vengeance.”`,
        "Take the throne at the top. For the next girl. And for vengeance. Both. He never makes me choose.", { awe: 3, affection: 1 })
    )
  ),

  life(
    "lengshuang_life06",
    "The Hand That Wrote the Letters",
    // Cardinal Yin meets one fate: if Hua Qian already killed him in this cell (huaqian_life07), this closes.
    { recruited: false, afterTalk: "lengshuang_life05", restHours: 36, minChapter: 10, notFlag: "huaqian_life_yin_dead" },
    "In the Upper Citadel, Leng Shuang finally stood before Cardinal Yin, whose hand wrote her uncles' letters. You stood beside her and let her decide.",
    S(
      `*The Upper Citadel, after the Tribunal's fall. In a white-jade cell beneath the Hall of Judgement, Cardinal Yin sits on a stone bench in stained white robes, older than he looked from a distance. He looks up as the Snow Queen enters, and for the first time in his long life he seems unsure of his lines.* “Queen Leng Shuang.” *A thin smile.* “You were a very difficult girl to write.”`,
      o("noble", "Stand at her shoulder. Say nothing", "Stand at her shoulder. This is her room. Say nothing.",
        `*She doesn't look at you. She knows where you are.* *She walks to the Cardinal and looks down at him for the time frost takes to cross a window.* “You wrote 'ensure the girl is ready to kneel'.” *Her voice is perfectly level.* “We have kept that letter for ten years.” *She takes it from her sleeve and holds it before his face.* “Read it to Us. Aloud.”`,
        "He stood at my shoulder and let me speak. Ten years, and I spoke first. My words. My cell.", { trust: 3 }),
      o("villain", "Tell the Cardinal exactly how this will end", "Tell the Cardinal, softly, that this is the scene he never wrote, and it ends very badly for him.",
        `*The Cardinal's smile fades.* *Leng Shuang glances at you, approving, then at him.* “The Sovereign is correct.” *Frost spreads across the cell floor and climbs the Cardinal's boots.* “You wrote many scenes. You did not write this one.” *She bends close.* “We are writing it now.”`,
        "He told the Cardinal the ending. I made it frost. We play well together, he and I.", { awe: 3 }),
      o("charm", "Ask the Cardinal if she was really that difficult", "Was she really that difficult to write? I'd like to hear the specifics.",
        `*The Cardinal blinks, thrown.* “She… executed the uncles. Out of order. Before the swordsman arrived.” *He frowns as if still offended.* “She refused every suitor. She wouldn't cry at the right scenes.” *Leng Shuang, very coldly:* “We do not cry at scenes.” *A pause.* “We cried at one. You were not invited.”`,
        "He made the Cardinal complain about me. I enjoyed it. I am a very difficult girl. I am proud of it.", { affection: 3, awe: 1 })
    ),
    S(
      `*The Cardinal reads his own letter aloud, voice cracking on 'kneel'. When he finishes, Leng Shuang folds it.* “My uncles were hands. You were the head.” *She turns to you.* “And above you there is another head, I am told. A Scribe.” *Back to the Cardinal:* “Did you ever once ask what you were writing? Or were you only ever a hand too?”`,
      o("noble", "Let the Cardinal answer. Listen to it", "Let the Cardinal answer. It's the question she came for.",
        `*The Cardinal turns his cup a full circle on the table before he answers.* “I asked once,” *he says at last.* “Four hundred years ago. The answer was longevity.” *He looks at his spotted hands.* “I never asked again.” *Leng Shuang regards him.* “Then you are a hand. A long-lived one.” *Something in her shoulders eases.* “Hands We know how to judge.”`,
        "A hand. Only a hand, all along. Four hundred years of hand. I can judge a hand.", { trust: 3, affection: 1 }),
      o("villain", "It doesn't matter. Hands that write still pay", "It doesn't matter whether he's a head or a hand. Hands that write still pay.",
        `*She nods slowly.* “Still pay.” *Frost climbs the Cardinal to his knees. He doesn't move.* “My uncles were hands. They paid.” *She looks at him.* “You will not be the exception because your master was higher.”`,
        "Hands pay. He's right. My uncles paid for less. I will not soften now.", { awe: 2, trust: 1 }),
      o("intimate", "Take her bare hand. Remind her: she wasn't written", "Take her bare hand. Whatever he wrote, Shuang, you didn't kneel.",
        `*She looks down at your joined hands.* *Then she holds them up, in front of the Cardinal, bare and warm.* “You wrote that the swordsman's sword would melt Our ice.” *She looks at him over your fingers.* “It did not. Something else did. Something you did not write.” *The Cardinal stares at the hands for a long time.*`,
        "I showed the Cardinal our hands. Warm. Not his swordsman. Mine. He had no line for that.", { affection: 4 })
    ),
    S(
      `*She stands before the frozen Cardinal, the letter in her hand.* “We have two judgments, Sovereign.” *Cold, formal, her voice steady.* “We freeze him here. Now. As We did my uncles. Quickly, cleanly, with Our own hands.” *A pause.* “Or We take him to Frostveil in chains, and judge him before Our court, under Our law, with the letters read aloud for every noble to hear.” *She looks at you.* “Advise Us. Then We will decide.”`,
      o("noble", "Frostveil's law. Let the court hear every letter", "Take him home. Judge him under Frostveil's law, with every letter read aloud.",
        `*She takes the letter from the Cardinal's hands, folds it along its old creases, and puts it back in her sleeve.* “The law.” *She lowers her hand, and the frost on the Cardinal stops climbing.* “My uncles I judged alone, at night. No one saw.” *She turns to the door.* “This one, everyone will see. In daylight. That is the difference between a girl of twenty-two and a queen.”`,
        "Daylight. Law. The letters read aloud before my court. Ten years I have wanted them to know. They will.", { trust: 3, affection: 2, righteous: 2 }, { setFlag: "lengshuang_life_yin_judged" }),
      o("villain", "Freeze him. Here. You've waited long enough", "Freeze him. Here, now. You've waited ten years. Don't wait another hour.",
        `*She nods once.* *She lays her bare hand flat on the Cardinal's chest.* *He looks up at her, and his lips move: perhaps an apology, perhaps a line he once wrote.* *She doesn't let him finish.* *When she takes her hand away, a statue of ice sits on the bench, still faintly surprised.* “That is all,” *she says.* *Her hand is shaking. She lets you hold it.*`,
        "Done. With my own hand. Quickly. As before. It is finished. My hand is shaking. He's holding it.", { awe: 3, affection: 1, corruption: 2 }, { setFlag: "lengshuang_life_yin_frozen" }),
      o("intimate", "Tell her you'll stand beside either judgment", "Whichever you choose, I'll stand exactly here. It's your judgment to make.",
        `*She looks at you and doesn’t look away.* “Exactly here.” *She turns back to the Cardinal.* *Then she freezes him: not to death, but to the neck, in perfect clear ice, alive and conscious.* “Frostveil,” *she says.* “In chains of Our making. Judged in daylight.” *She looks at you.* “Both. You taught Us both is permitted.”`,
        "Both. Frozen and judged. He taught me both. I took both.", { affection: 3, trust: 2 }, { setFlag: "lengshuang_life_yin_judged" })
    )
  ),

  life(
    "lengshuang_life07",
    "The Cold She Hid",
    { recruited: false, afterTalk: "lengshuang_life06", restHours: 30 },
    "You found frost on Leng Shuang's pillow. The Frost Heart had begun to return, and she had hidden it from you for a month. The Queen who demanded you never lie had lied.",
    S(
      `*Dawn. You wake to cold. Not the cold of the Citadel: a deeper cold, coming from beside you. There is frost on Leng Shuang's pillow, a thin rime on her lashes. She is already awake, watching you discover it.* *She says nothing.* *Her hand, under the furs, is ice.*`,
      o("noble", "Ask her how long", "How long, Shuang?",
        `*She looks at the ceiling.* “A month.” *Flat.* “After the Citadel. After the Cardinal.” *A pause.* “It began in the fingertips again. Then the wrists.” *She doesn't look at you.* “I did not tell you.”`,
        "He asked how long. One question. I answered. A month. I did not lie this time. Too late.", { trust: 1 }),
      o("villain", "Remind her of the rule she made", "‘Never lie to Us. Not once.’ Your rule, Majesty.",
        `*She flinches, actually flinches, which you have never seen.* “Our rule.” *She sits up, rigid.* “Yes.” *Her voice is very cold.* “We made the rule for you. We did not think We would need it for Ourself.” *A pause.* “We were wrong. As We are wrong about very little.”`,
        "My own rule. Turned on me. He's right. I'm the one who broke it. I can't freeze my way out of this.", { awe: 1, affection: -2 }),
      o("intimate", "Take her frozen hands without a word", "Take both her frozen hands between yours, without a word.",
        `*She lets you.* *Her fingers are colder than the first day on the ice terrace.* *After a silence of the Frost Court, her voice comes, very small.* “I didn't want you to see.” *Her fingers twitch in yours.* “I wanted to be warm for you. I didn't want to be the queen who froze again.”`,
        "He took my hands. No questions. I told him why. The truth was easier with his hands around mine.", { affection: 3, trust: 1 })
    ),
    S(
      `*She stands at the hearth, both gauntlets on, which is how you know she's frightened.* “The physicians say the rite was good. That the Cardinal's death, or his judgment (the anger of it) called the cold back.” *Clipped.* “They say it may pass. Or it may not.” *She turns to you.* “I asked you never to lie to Us. I lied. A month.” *Her jaw is tight.* “Say it. Whatever you are going to say. We will not ask twice.”`,
      o("noble", "Tell her you're hurt. Plainly", "I'm hurt, Shuang. Not by the cold. By a month of you carrying it alone.",
        `*Her eyes close.* “Hurt.” *She doesn't move.* “I have never hurt you before.” *A breath.* “I did it trying not to.” *She opens her eyes.* “I am sorry.” *She says it as if it costs her blood.* “That word has been out of use in this Citadel since I took the crown. It is stiff. It will loosen if I use it.”`,
        "He said he was hurt. Plainly. I said sorry. Plainly. That is the only way through. I learned it from him.", { trust: 3, affection: 1 }),
      o("villain", "Tell her hiding it was the Script's way, not hers", "Hiding the cold alone is exactly what the Script wrote for you. Don't play its part.",
        `*Snow ticks against the window.* “Its part.” *Her gauntleted hands close.* “The queen who hides her dying from the man she loves, so he can find out too late and weep.” *Ice crackles across the hearthstone.* “Yes. I know that scene. I have read it.” *She looks at you, appalled.* “I was playing it.”`,
        "I was playing its part. He saw it. I didn't. Never again. Not that scene.", { awe: 2, trust: 2 }),
      o("charm", "Ask if she'd have told me when I froze to her in bed", "Were you going to tell me before I froze to you in the night?",
        `*She stares at you.* *Then, despite everything, the corner of her mouth moves.* “We had a plan for that.” *A pause.* “Extra furs.” *A longer pause.* “It was a bad plan.” *She sits down heavily on the edge of the bed.* “I am bad at being afraid. I have had very little practice.”`,
        "Extra furs. I said it out loud. It is ridiculous. He made me see how ridiculous. That helped.", { affection: 2, trust: 1 })
    ),
    S(
      `*She removes both gauntlets and holds out her bare, frost-white hands.* “The rite again, then. If you will.” *Her voice is very low.* “And a new rule. For Us. Not for you.” *She meets your eyes.* “Tell me what it is. You make this one.”`,
      fade("intimate", "No secrets. Not even cold ones. Then the rite", "No secrets between us. Not even cold ones. Then let me warm you.",
        `*She nods once.* “No secrets.” *She lets you draw her down into the furs, and the rite begins as it did before, qi circling between you, slow and deep, and then it becomes something else, her frozen hands warming against your skin as her breath quickens.* “No secrets,” *she whispers against your mouth.* “Then know this. I was terrified.” *The frost on the window runs to water.*`,
        "No secrets. I told him I was terrified. Then he warmed me. Both true. Both needed.", { affection: 4, trust: 2 }),
      o("noble", "Every morning, you show me your hands", "Every morning, you show me your bare hands. Warm or cold. That's the rule.",
        `*She looks at her hands, then at you.* “Every morning.” *She nods slowly.* “Warm or cold. You will see them first.” *She holds them out now, frost-white.* “Then here is this morning's.” *You take them. You begin the rite. By noon, they're pink again.*`,
        "Every morning. My hands, first, for him. A small rule. The hardest one I will ever keep. I will keep it.", { trust: 3, affection: 2 }),
      o("villain", "If you hide it again, I'll tell the whole court", "Hide it again, and I'll announce your temperature to the court every morning.",
        `*She stares at you in genuine horror.* “You would not.” *You would.* *She sees that you would.* “…Tyrant.” *She holds out her hands.* “Very well. No secrets.” *A pause.* “If you ever announce Our temperature to the court, We will freeze your bathwater for a year.”`,
        "He threatened me with the court. I threatened him with bathwater. Fair terms. No secrets.", { affection: 3, awe: 1 })
    )
  ),

  life(
    "lengshuang_life08",
    "What the Stars Read Now",
    { recruited: false, afterTalk: "lengshuang_life07", restHours: 40, minChapter: 11 },
    "After the Starfall Court, you told Leng Shuang who wrote the prophecy she was raised on. She asked to see her own page.",
    S(
      `*The Frozen Citadel, after Starfall. She has had every copy of the old prophecy brought to her throne room (scrolls, tablets, a carved panel from the Star-Readers' Tower) and laid them in a row on the ice floor.* “The Saintess told you the Scribe wrote all of it.” *She walks the row slowly.* “Every swordsman. Every melted crown.” *She stops.* “The line my uncles raised me on was written by the same hand that wrote your death.”`,
      o("noble", "Yes. The same hand. And it failed both times", "The same hand. And it failed both times.",
        `*She considers that, standing over the scrolls.* “Failed.” *A breath.* “Twice.” *She crouches and touches the oldest tablet with a bare finger, and frost spreads across the carved words until they're unreadable.* “Then We are in good company. Failures of the same author.”`,
        "Failures of the same pen. He and I. It's the best thing anyone has ever said about my prophecy.", { trust: 3, affection: 1 }),
      o("villain", "Same hand. Which means you have the right to answer it", "Same hand. Which gives you every right to answer it, in person.",
        `*She straightens, very slowly.* “In person.” *Ice crackles under her boots.* “A letter to my uncles. A sentence for you. A swordsman for me.” *She looks up.* “We have a great many things to say to it.”`,
        "In person. I have things to say to it. He'll take me there. He promised.", { awe: 3 }),
      o("intimate", "Ask her how she feels, under the queen", "And under the queen, Shuang. How do you feel?",
        `*She crouches by the oldest tablet and rests a bare palm on it, as if taking its temperature.* “Small.” *The word comes out very quietly.* “Like a girl in a library who has found the book about her, and it is very short, and badly written.” *She looks at the row of scrolls.* “I had thought my life was at least important enough to be written well.”`,
        "Small. I said it to him. Badly written. He didn't laugh. He knelt down and read it with me.", { affection: 3, trust: 2 })
    ),
    S(
      `*Ying Xue appears in the doorway, sniffing.* “Majesty. Star-Readers sent this. Said you'd want it.” *She hands over a sealed scroll.* *Leng Shuang opens it. Her face does not change. She hands it to you.* *It's a new reading, made last night. In the place where the Queen's fate has always been written (the swordsman, the melting, the kneeling), there is nothing. A blank star-chart, perfectly clean.*`,
      o("noble", "Tell her the page is hers to write", "It's blank, Shuang. The page is yours now. Write it yourself.",
        `*She takes the scroll back and studies it.* “Mine.” *She rolls it up.* “Ten years I ruled a kingdom. I never once had a page of my own.” *She tucks it into her sleeve beside her uncles' letters.* “I will write on it. Slowly. In Our own hand.”`,
        "A blank page. Mine. He said write it myself. I will. I don't know the first line yet.", { trust: 3, affection: 2 }),
      o("charm", "Suggest she write 'That is all' and leave it there", "You could just write 'That is all' and leave it blank forever.",
        `*Her mouth twitches.* “That is all.” *She considers it seriously.* “…No.” *A pause.* “It is not all. That is the point.” *She looks at you.* “We have not dismissed you with those words since the hearth. We find We have lost the knack of it.”`,
        "That is not all. I used to end every audience with the other words. I have not ended anything with him.", { affection: 3 }),
      o("villain", "The Star-Readers work for you now. Have them read the Scribe", "Your readers read the Script for you now. Set them on the Scribe's own page.",
        `*Her eyes gleam.* “The Scribe's page.” *She turns to Ying Xue.* “Tell the readers: every night, the Scribe's fate. Every star of it.” *Ying Xue grins.* “They'll faint.” *Leng Shuang:* “They will be revived. And then they will read.”`,
        "My readers, reading the Scribe's fate for once. Let it feel what it is to be read.", { awe: 2, trust: 1 }, { req: { flag: "frostveil_readers_yours" } })
    ),
    S(
      `*Night. She stands at the throne room's ice window, looking out at the stars over the Shattered Star Domain.* “When we go to the library beyond the sky…” *She doesn't turn.* “I want to see my page. The real one. Before it is unmade, or devoured, or whatever you decide.” *A pause.* “Not to change it. Only to read it once. To know what they thought I was.” *She turns.* “Is that foolish?”`,
      o("noble", "Not foolish. You'll read it beside me", "Not foolish. You'll read it, and I'll be beside you when you do.",
        `*She nods slowly.* “Beside me.” *She returns to the window.* “And afterward, whatever it says, I will tell you what I actually am.” *A faint frost blooms on the glass and spells, in her careful hand, a single character: ‘Mine.’*`,
        "Beside me, at the end of everything. Then I'll tell him what I am. He already knows. I'll say it anyway.", { trust: 3, affection: 2 }),
      o("intimate", "Tell her you already know what she is", "I already know what you are. I'll tell you before you read a word of it.",
        `*She turns.* “Tell me now.” *You do.* *She listens without moving, her bare hands folded, her face perfectly still, and then, slowly, it isn't, and she crosses the room and puts her forehead against your chest.* “That is not in any book,” *she whispers.* “I am sure of it.”`,
        "He told me what I am. Not in any book. I'm sure. I'll check, at the library. I won't need to.", { affection: 4 }),
      o("villain", "Read it, then burn it in front of the Scribe", "Read it. Then burn it in front of its author.",
        `*Her eyes flash.* “In front of it.” *A slow, cold smile.* “Yes.” *She pulls on her gauntlets.* “We will read every line aloud, to its face. Then We will freeze it, and shatter it, and leave the pieces on its desk.” *A pause.* “Is that petty?” *You assure her it is.* “Good.”`,
        "Read it aloud to the Scribe, then shatter it. Petty. Royal. He approves. So do I.", { awe: 3 })
    )
  ),

  life(
    "lengshuang_life09",
    "The Swordsman Comes Again",
    { recruited: false, afterTalk: "lengshuang_life08", restHours: 40, minChapter: 11 },
    "In the Echo War, the Script sent Qin Haoran's perfect Echo to melt the Snow Queen's crown one last time. She met it on the ice she chose.",
    S(
      `*The mouth of the Crimson Eclipse. The Echoes have come. Across the field, the Echo of Qin Haoran rides out of the red light on a white horse, sword blazing with yang intent, snow falling around him from a clear sky, and turns, exactly as the Script would have it, toward the Snow Queen.* *“Majesty,”* it calls, in a voice like a ballad. *“I have come to melt your crown.”* *Beside you, Leng Shuang does not move.* “Again,” *she says.*`,
      o("noble", "Ask her what she wants to do", "This one's yours, Shuang. What do you want?",
        `*She considers the Echo coldly.* “I want to hear the poem.” *She glances at you.* “Once. To see if Heaven improved it.” *She raises her voice across the field.* “Recite, swordsman.” *The Echo does, perfectly.* *She listens to the end.* “No,” *she says.* “It did not improve.”`,
        "Heard the poem again. Heaven's best copy. Still about my face. Still not about my winters.", { trust: 3, affection: 1 }),
      o("villain", "Tell her to let it come close. Then end it", "Let it ride close, Shuang. Let it think it's winning. Then end it.",
        `*Her eyes gleam.* “Close.” *She waits, perfectly still, as the Echo rides toward her, sword blazing, the yang intent licking at the frost around her boots.* *At ten paces, she lifts one bare finger.* *The Echo and its horse stop mid-stride, frozen in perfect clear ice, mid-poem, its mouth still open on the word 'melt'.*`,
        "Let it come close. Then stopped it on 'melt'. He planned it. I timed it. Perfect.", { awe: 3, affection: 1 }),
      o("charm", "Ask if she'd like me to recite a better poem first", "Shall I recite a better poem first? I've been working on one.",
        `*She looks at you, then at the approaching Echo, then back at you.* “Now?” *You begin.* *It's terrible.* *She listens to all four lines with an expression of deep suffering, and then, to the Echo's visible confusion, she laughs out loud on the battlefield.* “Worse,” *she says.* “Much worse. I prefer it.”`,
        "His poem was worse than Heaven's. I laughed at the Echo War. I prefer his. Every time.", { affection: 3, awe: 1 })
    ),
    S(
      `*Qin Shuang is shouting across the field: something about this one being hers. To the right, War-Queen Feng Ling's banners hold the flank. The Echo of the destined swordsman stands before the Snow Queen, sword raised, yang intent burning, waiting for her to kneel as written.* *Leng Shuang removes one gauntlet, slowly.* “You were written to melt Us,” *she says to it.* “Something else did that.” *She looks at you.* “How should this end, Sovereign?”`,
      o("noble", "Let Qin Shuang have him. It's her duel", "Let Qin Shuang have it, Shuang. It's been her duel since she was seven.",
        `*She pauses, the gauntlet half-off.* *She looks at her loudest vanguard, sprinting across the field.* “…Her duel.” *She lowers her hand.* “Finish it, then,” *she calls.* “Quickly.” *Then, to you, very quietly:* “I was going to take it from her. I did not even notice.” *She watches Qin Shuang fight with something like pride.*`,
        "Gave it to Qin Shuang. He reminded me. A queen protects her vanguard by letting her fight.", { trust: 3, affection: 1 }),
      o("villain", "Freeze it. Then let Qin Shuang break it", "Freeze it where it stands. Then let Qin Shuang shatter it.",
        `*She nods once.* *Her bare hand rises; frost locks the Echo mid-stride.* *Qin Shuang arrives at a dead run and brings her thunder-sabre down on it with a shout, and it shatters into a thousand flakes of snow.* *Leng Shuang regards the drift where the destined swordsman used to be.* “That counts,” *Qin Shuang pants.* *Leng Shuang:* “It counts.”`,
        "Frozen by me. Shattered by my vanguard. Frostveil's way. Together. It should always have been this.", { awe: 2, affection: 2 }),
      o("intimate", "Take her bare hand. Show it", "Take her bare hand in yours, and raise them together for the Echo to see.",
        `*She lets you lift their joined hands (hers bare, warm, yours around it) into the red light.* *The Echo stares. Its sword's yang intent flickers, then gutters, as if it has nowhere left to go.* *Leng Shuang speaks to it quietly.* “There is no ice left for you to melt.” *The Echo's perfect face cracks like thin frost, and it falls apart into snow.*`,
        "Our hands, raised. The Echo had nothing to melt. It fell apart. Heaven has no line for warm hands.", { affection: 4, trust: 1 }),
      o("noble", "Look to the right flank. The War-Queen is watching", "Feng Ling's riders hold the right by treaty. Let both queens be seen finishing this.",
        `*Leng Shuang glances right, where Feng Ling sits her warhorse at the head of the Ashen banners, grinning.* *The Snow Queen inclines her head a fraction.* *Then she freezes the Echo solid, and Feng Ling's war-axe shatters it from the other side in the same heartbeat.* *Feng Ling, across the field:* “ADEQUATE!” *Leng Shuang, very quietly:* “Adequate.”`,
        "Two queens, one blow. ‘Adequate.’ Eleven years of letters, and one word. Enough.", { trust: 2, awe: 2 }, { req: { flag: "lengshuang_life_fengling_truce" } })
    ),
    S(
      `*After the battle, she stands on a rise above the field, looking at the place where the destined swordsman's Echo fell. Snow is still settling there, out of a sky that has stopped being clear.* “The prophecy is finished,” *she says.* “Twice.” *She looks down at her bare hand.* “I thought I would feel triumph.” *She closes it.* “I feel… free. It is not the same. I don't know what to do with it.”`,
      o("noble", "Rule. For the first time without a prophecy", "Go home and rule. For the first time, without a prophecy anywhere in Frostveil.",
        `*She nods slowly.* “Without a prophecy.” *She looks north, toward home.* “Every law I made, I made against it. To prove it wrong.” *A pause.* “Now I can make laws for something.” *She looks at you.* “I do not yet know what for.” *The frost on the sill beside her thins, very slightly.* “I will find out.”`,
        "Laws for something, not against. A new kind of ruling. I will learn it. He'll help.", { trust: 3, affection: 1 }),
      o("intimate", "Hold her. Say nothing", "Put your arms around her on the rise, and say nothing at all.",
        `*She stands rigid for a moment, as she did beside her uncles' graves the first time.* *Then she lets her head rest against your shoulder, crown and all.* “Free,” *she says again, into your collar.* “It is very cold, being free.” *She doesn't move.* “Warm it.”`,
        "Free is cold. He's warm. I asked. He held. No words. That's how I like it best.", { affection: 4 }),
      o("charm", "Suggest she celebrate. Skate across the battlefield", "Celebrate. Freeze the field and skate across it. You've earned something useless.",
        `*She looks at you as if you've lost your mind.* *Then she looks at the field.* *Then she lifts her bare hand, and a long pane of black ice spreads across the scorched ground.* *The Snow Queen skates once around the Echo War's battlefield, alone, cloak streaming, while two armies watch in total silence.* *When she comes back to you, her cheeks are pink.* “Useless,” *she says.* “Beautiful.”`,
        "Skated across the Echo War. Something useless and beautiful. Mother would have laughed.", { affection: 3, awe: 1 })
    )
  ),

  life(
    "lengshuang_life10",
    "The Nine Steps",
    { recruited: false, afterTalk: "lengshuang_life09", restHours: 48, minChapter: 12 },
    "With the Pen of Heaven settled, Leng Shuang had the steps of her ice throne cut down. She asked what you would carve where they had been.",
    S(
      `*The throne room of the Frozen Citadel, spring: the first true spring Frostveil has had in a century. The great ice throne still stands, but its nine steps are gone. Masons are smoothing the floor where they were, so the throne sits on level ground.* *Leng Shuang stands beside it, watching the chips of ice fly, and catches one in her palm without looking.* “Ten years I sat above everyone.” *She doesn't look at you.* “I would like the next queen to have to look her people in the eye.”`,
      o("noble", "Tell her it's the bravest thing a ruler can do", "Cutting down your own steps. That's the bravest thing I've ever seen a ruler do.",
        `*She considers it.* “Brave.” *She watches a mason chisel away the last ridge.* “My uncles would have called it weakness.” *A pause.* “My uncles are under three stones.” *She turns to you.* “We find We do not care what they would have called it.”`,
        "Brave, he said. My uncles would say weak. My uncles are stones. I am a queen on level ground.", { trust: 3, affection: 1 }),
      o("charm", "Note she's now much easier to sneak up on", "You realise you'll be much easier to sneak up on now.",
        `*She gives you a long, cold look.* “We have Ying Xue.” *A pause.* “And Qin Shuang, who cannot sneak anywhere and so frightens everyone who tries.” *Her gloved hands fold.* “We are not concerned.”`,
        "Easier to sneak up on. He worries about the strangest things. I have Ying Xue. And him.", { affection: 3 }),
      o("villain", "A queen on level ground still frightens everyone", "On level ground, Shuang, you'll frighten them even more. They'll have no stairs to hide behind.",
        `*Her eyes gleam faintly.* “No stairs to hide behind.” *She sits on the lowered throne, and even on level ground, the room feels colder.* “Yes,” *she says, pleased.* “I can feel it already.”`,
        "Level ground. Still frightening. More so. He always sees the edge in a kindness. So do I.", { awe: 2, affection: 1 })
    ),
    S(
      `*She sits on the lowered throne and looks at you across the level floor.* “When I am gone…” *She raises a bare hand before you can speak.* “The Frost Heart is healed. We will live long. But not as long as you. That is arithmetic, and We do not argue with arithmetic.” *A pause.* “When I am gone, I would like Frostveil to have something of Ours that is not a throne. Something it chose.”`,
      o("noble", "The Winter Law. No one raised for another's sentence", "The Winter Law. No child in Frostveil ever again raised for someone else's sentence.",
        `*She nods slowly.* “Article one.” *She looks at the hall where the Star-Readers' prophecy once hung.* “Every noble in Frostveil has sworn to it. My uncle's son sent his oath in a farmer's hand, and it was the first to arrive.” *She looks at you.* “That is Ours. That will outlast the ice.”`,
        "The Winter Law. Article one. Leng Rui's oath came first, in ink that smelled of a byre. That's the thing Frostveil will keep.", { trust: 3, affection: 2, righteous: 1 }),
      o("intimate", "Bare hands at court. Let every queen after you do it", "Bare hands at court. Let every queen of Frostveil after you rule with them.",
        `*She looks down at her bare hands, folded in her lap on the throne.* “Every queen after.” *Her voice is quiet.* “So no girl of twenty-two hides her shaking behind steel.” *She lifts her eyes.* “Yes. That. A custom. The bare-handed queens.” *She almost smiles.* “They will think it began as a romance. They will be right.”`,
        "Bare-handed queens. A custom from a romance. True. My mother would have loved it.", { affection: 4, trust: 1 }, { req: { flag: "lengshuang_life_bare_court" } }),
      o("intimate", "The gauntlets. Passed down. With the secret", "Pass down the gauntlets, and tell each queen, in private, what they were really for.",
        `*She looks at the gauntlets on the arm of the throne.* “In private.” *Nothing, for a moment.* “‘These are for the court. Your hands are for someone who has earned them.’” *She nods slowly.* “Each queen will be told that, on her first night. By the queen before.” *She looks at you.* “It began with you.”`,
        "A secret passed queen to queen. Hands for someone who has earned them. It began with him.", { affection: 4, trust: 1 }, { req: { flag: "lengshuang_life_gauntlets_private" } }),
      o("villain", "The Frozen Cardinal, kept in the hall forever", "Leave them the lesson. Whatever became of the Cardinal, let Frostveil never forget the hand that wrote its queen.",
        `*Her eyes harden.* “Never forget.” *She looks toward the Citadel's lower halls.* “His letters will be kept in the vault, open, beside his confession or his statue.” *A pause.* “Every heir will read them. And know what is done to those who write other people's lives.”`,
        "The Cardinal's letters, open to every heir. A warning carved in ice. That is also love, in Frostveil.", { awe: 3 })
    ),
    S(
      `*The masons have finished. Where the nine steps stood, there is a smooth, empty stretch of ice floor before the throne. A chisel lies on it.* *Leng Shuang picks it up and holds it out to you, hilt first, the way she once held out her bare hand on the ice terrace.* “Something must be carved there. In the old highland script, which no one has written in three hundred years.” *She waits.* “You choose the words. We will have them carved deep.”`,
      o("intimate", "‘Little frost.’", "Carve, small and deep: ‘Little frost.’",
        `*Her breath frosts and clears.* *She watches you carve it, stroke by stroke, into the floor before her throne where every petitioner will stand.* *When it's done, she kneels on the ice (the Snow Queen, kneeling, for the first time in her life) and traces the characters with a bare fingertip.* “Mother,” *she says, very quietly.* *Then she stands, and takes your hand.* “That is not all.”`,
        "Little frost, before my throne. Every petitioner will stand on it. Only he and I will know. I knelt once. For her.", { affection: 4, trust: 2 }),
      o("noble", "‘Here no one kneels.’", "Carve: ‘Here, no one kneels.’",
        `*She reads it as you carve it.* “No one.” *She sits back on the throne, at eye level with the empty floor.* “Not petitioners. Not queens. Not swordsmen.” *She looks at you.* “We never knelt. We were proud of it. Now no one has to.” *She inclines her head.* “Good words. Highland words. That is all.”`,
        "Here no one kneels. Not me. Not anyone. The prophecy said kneel. The floor says no.", { trust: 3, affection: 2 }),
      o("charm", "‘That is not all.’", "Carve: ‘That is not all.’",
        `*She reads it, and for a long moment says nothing.* *Then she laughs, once, out loud, the sound ringing off the ice walls of the empty throne room.* “Every petitioner, every envoy, every minister, standing on 'That is not all'.” *She shakes her head.* “They will think it is a threat.” *She takes your hand.* “Let them. It is a promise.”`,
        "That is not all, carved in my floor. A threat to them. A promise to me. Both. Always both, with him.", { affection: 3, trust: 1 }),
      o("villain", "‘The one who wrote her was answered.’", "Carve: ‘Here stood a queen whose author was answered.’",
        `*Her eyes glint as you carve it.* “Answered.” *She reads it twice, in the old script.* “Every heir will ask what it means.” *A slow, cold smile.* “And every heir will be told. The whole story. The uncles, the Cardinal, the Scribe.” *She looks at you.* “And the man who walked into my throne room and did not kneel.”`,
        "A queen whose author was answered. Every heir will hear it. Including the part about him.", { awe: 2, affection: 2 }, { req: { flag: "lengshuang_unbowed" } })
    )
  ),
];

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  guwen,
  xuanji,
  qinshuang,
  yingxue,
  yanfeiyan,
  lengshuang,
};
