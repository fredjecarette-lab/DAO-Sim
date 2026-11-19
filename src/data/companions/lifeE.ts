// "Life together" conversations, batch E (after her final bond scene / wedding; for men, after
// sworn brotherhood). See docs/COMPANION_FRAMEWORK.md §10. Ten talks each for Hua Qian, Xie Wuyou,
// Demoness Chi Lian (domain sovereign: recruited: false) and Gu Qingcheng.
// They play after her main ten talks, in order, spaced by real rest hours (unlock.restHours).
// Choices react to flags from the first-tier talks (talksA.ts), the bond quests, her court
// (courtsA.ts) and the main story, and set new `${id}_life_*` flags that later life talks check.
// Speech inside replies uses “curly quotes”; *asterisks* mark actions. Steamy scenes cut away
// (isFadeToBlack). Everyone is an adult; every game of power is mutual and enjoyed.
import type { CompanionTalk, TalkStage } from "../../types/companionStory";
import type { DialogueOption, DialogueTone } from "../../types/game";

type Line = Omit<DialogueOption, "id">;
type Deltas = NonNullable<DialogueOption["deltas"]>;
type Extra = Pick<DialogueOption, "req" | "setFlag" | "isFadeToBlack">;
type StageDraft = { narrative: string; options: Line[] };

/** One option: tone, short label, what you say, her/his answer, private thought, approval changes. */
function o(
  tone: DialogueTone,
  label: string,
  prompt: string,
  localReply: string,
  localThought: string,
  deltas: Deltas,
  extra: Extra = {}
): Line {
  return { tone, label, prompt, localReply, localThought, deltas, ...extra };
}

/** One stage: narration, then 2–4 options. */
function st(narrative: string, ...options: Line[]): StageDraft {
  return { narrative, options };
}

/** A life talk; option ids are derived from the talk id (e.g. huaqian_life01_2b = stage 2, option b). */
function talk(
  id: string,
  title: string,
  unlock: CompanionTalk["unlock"],
  conclusion: string,
  s1: StageDraft,
  s2: StageDraft,
  s3: StageDraft
): CompanionTalk {
  const stages = [s1, s2, s3].map(
    (s, i): TalkStage => ({
      narrative: s.narrative,
      options: s.options.map((op, j) => ({ id: `${id}_${i + 1}${"abcde"[j]}`, ...op })),
    })
  ) as [TalkStage, TalkStage, TalkStage];
  return { id, title, kind: "life", unlock, conclusion, stages };
}

const FADE = { isFadeToBlack: true } as const;

// =====================================================================================
// HUA QIAN — Corrupted Devotee; a knife with no number, learning what a bed is for.
// Sets: huaqian_life_bed / _rafter (01) · _school / _lone_blade (02) · _cabal (03) ·
// _sister_spared / _sister_killed (05) · _asks_first / _free_hand (06) ·
// _yin_dead / _yin_numbered / _yin_spared (07) · _echo_taken (09)
// =====================================================================================
const HUAQIAN_LIFE: CompanionTalk[] = [
  talk(
    "huaqian_life01",
    "The Bed Is Too Soft",
    { minMilestones: 5, restHours: 24 },
    "Hua Qian slept through a whole night for the first time since she was six. She calls it a tactical experiment. She has scheduled another.",
    st(
      "*Dawn, the morning after the Shadow Hall. The other half of the bed is cold. Hua Qian is crouched on the rafter above it, wrapped in your outer robe, glaring down.* “Bed's soft.” *Accusing.* “Too soft. Fell asleep. Didn't count exits.” *A pause.* “Woke up. Didn't know where I was.” *Another.* “Knew who.”",
      o("noble", "Tell her it's allowed, not knowing where she is", "You're allowed to wake up not knowing where you are. As long as you know who's beside you.", "*She considers this from the rafter.* “...Who's beside.” *She drops down without a sound and sits on the edge of the bed, still in your robe.* “Knew. First breath.” *She looks at her hands.* “Strange. Who before where.”", "Who before where. Assassins learn where first. Always. He changed the order.", { affection: 3, trust: 3 }),
      o("charm", "Lift the blanket: come down, it's still warm", "*You lift the edge of the blanket.* Come down. My side's still warm.", "*She stares at the blanket like a snare.* “Ambush.” *A long pause.* *Then she drops from the rafter straight under it, robe and all, and lies rigid as a sheathed blade.* “...Warm.” *Grudging.* “Five minutes.” *It is an hour before she moves.*", "Warm side. Five minutes. Lied. Didn't care.", { affection: 4, awe: 1 }),
      o("villain", "My Devotee sleeps where I say. I say here", "My Devotee sleeps where I tell her. I say here.", "*Her eyes glint.* “Order.” *She tests the word.* “...Good order.” *She drops onto the bed beside you and lays the twenty-third knife on the pillow between you, exactly centred.* “Obeying. Knife stays.”", "Gave me an order. Orders I know. Sleeping beside him I don't. The order made it allowed.", { affection: 2, trust: 2, awe: 2, corruption: 1 })
    ),
    st(
      "*Breakfast. Su Tang brings warm buns to your chamber, sees Hua Qian on your bed, and nearly drops the tray.* *Hua Qian takes three without looking.* *Su Tang, in a strangled whisper:* “Do I call her Lady Devotee now? Do I knock? Does *she* knock? Does she ever use the door?” *Hua Qian chews.* “No.”",
      o("charm", "The door's optional. The buns aren't", "Tell the kitchens: the door is optional. The buns are not.", "*Su Tang laughs and sets down the whole tray.* “Optional door, mandatory buns. I'll put it in the household book.” *Hua Qian slides one bun back toward her without a word.* *Su Tang stares at it.* “...Did she just share?” “Paid,” *says Hua Qian.* “For buns. Fair.”", "Gave the maid a bun. Payment. Not friendship. Bit of friendship.", { affection: 3, trust: 1 }),
      o("noble", "Ask Hua Qian what she'd like to be called", "What would you like them to call you?", "*She stops chewing. Nobody has asked.* “...Hua Qian.” *A pause.* “Not Lady. Not Devotee. Not forty-one.” *She looks at Su Tang.* “Just name.” *Su Tang nods very seriously.* “Hua Qian, then. They'll still bow.” “Let them. Won't bow back.”", "Just name. He asked. Su Tang wrote it down. My name, in a household book.", { affection: 3, trust: 3 }),
      o("villain", "Lady Devotee. And let them fear the title", "Lady Devotee. And make sure the kitchens know what the last man who forgot a title looked like.", "*Su Tang goes pale and delighted at once.* “The guild master.” *Hua Qian, mildly:* “Courtyard. Throat.” *Su Tang:* “I'll... phrase it gently.” *She flees.* *Hua Qian finishes her bun, satisfied.* “Good maid. Spreads fear fast.”", "Lady Devotee. Feared by kitchens. Fine. Fear's familiar. Buns come faster.", { affection: 2, awe: 2, corruption: 1 })
    ),
    st(
      "*Night again. She stands at the foot of the bed, the old way, unbuckling knives. She stops at eleven.* “Can't sleep with twenty-two.” *A pause.* “Can't sleep with none.” *She holds up the eleventh, frowning at it like a riddle.* “How many. Tell me. Normal people. How many knives in bed.”",
      o("charm", "Normal people? None. You? Pick a number", "Normal people keep none. You aren't normal people. Pick a number you like.", "*She considers it seriously.* “...Three.” *She sets eight down.* “Wrist. Pillow. Yours.” *She slides into the bed and, after a long hesitation, lies down on the soft side, not the edge.* “Three. Normal enough.”", "Three knives. Normal enough. Soft side. Trying.", { affection: 3, trust: 2 }, { setFlag: "huaqian_life_bed" }),
      o("noble", "Keep all of them. You'll take the door side", "Keep all twenty-two. I'll sleep on the side nearest the door.", "*She goes very still.* “Door side.” *Slowly.* “Guard's side.” *She looks at you a long time.* *Then she sets down every knife, all of them, and lies down against the wall, where she has never once in her life let herself be trapped.* “...Guard me, then.”", "He took the door side. Set them all down. Wall at my back. Never once. Slept.", { affection: 4, trust: 4 }, { setFlag: "huaqian_life_bed" }),
      o("villain", "Sleep wherever you sleep best. Even the rafters", "Sleep wherever you sleep best, Hua Qian. Even if that's the rafters.", "*She looks up at the beam, then down at you.* “...Rafters.” *She is up in one silent movement, settled along the beam like a cat.* *A long silence in the dark.* “Watching you.” *Another.* “Best view. Better than the bed.” *You can hear that she is almost smiling.*", "Rafters. Over him. Watching. That's my bed. He let me keep it.", { affection: 3, awe: 1 }, { setFlag: "huaqian_life_rafter" })
    )
  ),

  talk(
    "huaqian_life02",
    "No Numbers in the Yard",
    { afterTalk: "huaqian_life01", restHours: 36 },
    "Hua Qian has decided what to do with her hands now that no one pays them. It involves the Shadow Hall, a great many knives, and a sign she painted over a door herself.",
    st(
      "*The Shadow Intelligence Hall. Xie Wuyou lays a folded paper before Hua Qian with a courtly bow.* “An offer, Lady Hua. The Hall's quiet work. The letters that must not arrive; the men who must not wake. All yours.” *Hua Qian doesn't touch the paper. She looks at you.* “He wants me useful.” *Flat.* “Am I. Still.”",
      o("noble", "Useful is something you choose now", "You're not a blade for hire anymore. Useful is something you choose to be, not something you have to be.", "*She looks at the paper a long time.* “Choose.” *She pushes it back toward Xie Wuyou with one finger.* “Not yet.” *He inclines his head, unoffended.* “The Annals of Ash say: the best knife chooses its own sheath.” *Hua Qian, to you:* “He invents those.” “I do,” *he agrees.*", "Not yet. Said not yet to work. Never refused work. Felt like a door.", { affection: 3, trust: 3 }),
      o("villain", "You're my best weapon. I'd rather you lead", "You're the finest weapon I own. Xie Wuyou wants to borrow it. I'd rather you lead.", "*Her eyes glint.* “Lead.” *She picks up the paper.* “Not his knife. Mine. My knives.” *Xie Wuyou smiles, delighted.* “A department, then. With a budget.” *Hua Qian repeats it as if it were obscene.* “Budget.” *A pause.* “...Fine. Budget.”", "Lead. Not the knife. The hand that holds knives. Never thought of being a hand.", { affection: 2, trust: 2, awe: 2, corruption: 1 }),
      o("charm", "Ask Xie Wuyou what the post pays, in buns", "What does the post pay, Xie Wuyou? She'll want it in buns.", "*Xie Wuyou opens his fan in grave calculation.* “A standing order with the Spirit Kitchen. Warm. Daily.” *Hua Qian's head turns very slowly toward him.* “...Warm.” *She takes the paper.* “Negotiating.” *Xie Wuyou, to you, under his breath:* “My lord, I have never been so afraid of a pastry.”", "Warm buns daily. He knows my price. Dangerous man. Good friend. Same thing.", { affection: 3, awe: 1 })
    ),
    st(
      "*The yard behind the Shadow Hall. Twelve outer disciples, all grown, all chosen by Xie Wuyou for quiet feet, stand in a line.* *Hua Qian walks it once and stops.* “They have names.” *Not a question.* *She looks at the first one, a lanky woman with ink on her fingers.* “Pavilion took names first. Day one.” *Her jaw tightens.* “Won't.”",
      o("noble", "Teach them the way no one taught you", "Then teach them the way no one taught you. Names first. Knives second.", "*She nods once.* *To the lanky woman:* “Name.” “Shu Pei, Lady Hua.” “Shu Pei.” *She repeats it carefully, like learning a guard position.* “Holds the blade like a brush. Good. Fix later.” *She goes down the line. Twelve names. She forgets none.*", "Twelve names. Learned them all. First thing. Before stance. Before anything.", { affection: 3, trust: 3, righteous: 1 }),
      o("villain", "Names are leverage too. Use both edges", "Names are useful. A blade who knows you know her name doesn't run.", "*She looks at you sidelong.* “Leverage.” *She considers the line.* “...Both.” *To the disciples, flat:* “Know your names. Know your families. Know your debts.” *They pale.* *Quieter, for you alone:* “Also mean it kindly. Some.”", "Leverage and kindness. He taught me both are knives. Different edges.", { affection: 2, awe: 3, corruption: 1 }),
      o("charm", "Test them: attempt one, on Xie Wuyou", "Test them the way you tested me. Attempt one, tonight. The target is Xie Wuyou.", "*Xie Wuyou's fan stops.* “On me.” *Hua Qian's eyes glitter.* “Good test.” *To the line:* “Strategist's study. Midnight. Touch his tea without him knowing. Pass.” *Xie Wuyou, faintly:* “My lord, I will not sleep.” “Never do,” *says Hua Qian.*", "Attempt one on Xie Wuyou. He'll catch nine. Three will pass. Good odds. Good school.", { affection: 3, awe: 2 })
    ),
    st(
      "*Evening. She has painted something over the yard's gate, in rough, careful strokes; Lu Chen's heavy book taught her more than how to press flowers.* *Very large characters:* NO NUMBERS. *She steps back and frowns at it.* “Ugly.” *A pause.* “Wrong?”",
      o("noble", "Best calligraphy on the mountain", "It's the best calligraphy on the mountain.", "*She snorts.* “Liar.” *But she doesn't repaint it.* “Xie Wuyou laughed. Then didn't. Then bowed to it.” *A pause.* “Bowed to a gate.” *She looks at it again.* “...Leaving it.”", "Ugly gate. True gate. Xie Wuyou bowed. Leaving it forever.", { affection: 4, trust: 2 }, { setFlag: "huaqian_life_school" }),
      o("villain", "Add a line beneath: 'Except on the enemy's door'", "*You take the brush and add a smaller line beneath: 'Except on the enemy's door.'*", "*She reads it. A slow, real smile, mask down.* “Except enemy's.” *She takes the brush back and adds a tiny plum blossom after it.* “Better. True.” *She steps back.* “School. Mine.” *The word seems to frighten her a little.* “...Ours.”", "Except the enemy's. He knows I'm still what I am. Wants me to be. School and knife. Both.", { affection: 3, awe: 3, corruption: 1 }, { setFlag: "huaqian_life_school" }),
      o("intimate", "Or stay one blade, for me alone", "Or paint over it, and stay what you were. One blade. Mine alone.", "*She looks at the gate a long time.* “...Alone.” *She hands Shu Pei the brush.* “Yours. Run it.” *To you:* “Teach once a week. Not more.” *A pause.* “Rest of the time. Yours. Only.” *Shu Pei looks terrified and thrilled.*", "Gave the school away. Kept me for him. Selfish. Good selfish.", { affection: 4, awe: 1 }, { setFlag: "huaqian_life_lone_blade" })
    )
  ),

  talk(
    "huaqian_life03",
    "Left Side",
    { afterTalk: "huaqian_life02", restHours: 30 },
    "Hua Qian and Su Qingxue now spar every dawn. Neither has won. Both of them have started to look forward to it, and both deny it to you separately.",
    st(
      "*The Celestial Martial Arena, morning. Su Qingxue has asked you for a spar, and the whole sect has found reasons to walk past.* *Her frost sword sings very close to your sleeve. It is very good, and very close.* *From the roof a dart lands, thunk, in the post an inch from her ear.* *Hua Qian, on the eaves:* “Too close.” *Qingxue doesn't look up.* “It's a spar.” “Too close,” *Hua Qian repeats.*",
      o("noble", "Call a halt and invite Hua Qian down to spar", "Hua Qian. Come down. Your turn.", "*Qingxue lowers her sword, cool and amused.* “By all means.” *Hua Qian drops into the sand without a sound.* *The fight lasts eleven breaths. At the end Qingxue's hairpin is in Hua Qian's hand and Hua Qian's mask-string is cut.* *Qingxue:* “...Again tomorrow?” *Hua Qian:* “Dawn.”", "Saintess. Fast. Didn't flinch. Annoying. Dawn.", { affection: 3, trust: 2 }),
      o("villain", "Keep sparring and let her stew on the roof", "*You don't stop. You let the next exchange come closer still, and keep your eyes on Qingxue.*", "*A second dart. A third. They land in a tight, perfect ring around the post.* *Qingxue finally breaks off, laughing.* “Your devotee is writing you a letter in steel.” *On the roof Hua Qian has gone very still and very quiet, which is worse.*", "He kept going. On purpose. Watching me watch. Cruel. Want him to stop. Want him to do it again.", { affection: 2, awe: 2, jealousy: 3 }),
      o("charm", "Call up to her: “Jealous?”", "*You call up to the roof.* Jealous?", "*Silence from the eaves.* *Then, flat:* “No.” *A dart lands in the sand between your feet.* “...Bit.” *Qingxue hides her mouth behind her sleeve.* *Hua Qian:* “Saintess laughs. Noted.”", "Admitted it. In front of the saintess. In front of everyone. Bit jealous. Bit is a lie.", { affection: 3, jealousy: 2 })
    ),
    st(
      "*That evening Ye Wan'er drifts into your study towing Hua Qian by the wrist, which no one has ever survived.* “Darling, an intervention. Our little knife thinks the saintess is stealing you.” *Hua Qian:* “Didn't say that.” *Wan'er:* “She said 'left side'. Twice. In her sleep. On a rafter.” *Hua Qian looks at the ceiling as if planning to return to it.*",
      o("noble", "She's the one I never need to see to know is there", "Qingxue stands at my left with a sword. You're the one I don't need to see to know you're there.", "*Hua Qian goes still.* “...Behind.” *Wan'er sighs happily.* “Behind and above, darling. Like a guardian demon.” *Hua Qian:* “Not demon.” *A pause.* “...Bit demon.” *She lets Wan'er keep her wrist.*", "Don't need to see me to know. That's the place. Not left. Not right. Mine.", { affection: 4, trust: 3 }),
      o("villain", "If the saintess is a threat, you two deal with her", "If Qingxue's a threat, deal with it. You and Wan'er have been wanting a project.", "*Wan'er's eyes light like lanterns.* “A project!” *Hua Qian, slowly:* “...Not kill.” “No, no, darling. Worse. We make her blush in public.” *Hua Qian considers it with professional interest.* “Harder than kill.” “*Much.*” *They leave together, plotting.*", "Alliance with Wan'er. Target: saintess. Weapon: blushing. New kind of contract.", { affection: 2, awe: 2, corruption: 1 }, { setFlag: "huaqian_life_cabal" }),
      o("charm", "Ask Wan'er what else she says in her sleep", "And what else does she say in her sleep, Wan'er?", "*Hua Qian's knife is at Wan'er's throat before she finishes inhaling.* *Wan'er, delighted:* “'Attempt one hundred,' and then your name, and then a sort of—” *Hua Qian's other hand covers her mouth.* *Muffled:* “—a sort of *sigh*, darling.” *Hua Qian, very red above the mask:* “Lies.”", "Wan'er heard. Rafter. Sigh. Will kill her. Later. After she stops being right.", { affection: 3, awe: 1 })
    ),
    st(
      "*Night. Hua Qian is on your rafter, not asleep.* “Saintess asked. After the spar.” *A long pause.* “Asked if I hate her.” *Another.* “Said no. Said... envy. Her face. Never needed a mask.” *She drops down onto your desk.* “Stupid thing to envy.”",
      o("noble", "Tell her the mask was never what you looked at", "I never looked at your mask, Hua Qian. Not even on attempt one.", "*She touches it.* *Then, slowly, she takes it off and sets it on the desk.* “What, then.” *When you tell her, she listens to every word without moving.* “...Eyes.” *She looks away.* “Hm. Saintess can keep her face.”", "Eyes. He looked at my eyes, over a knife. Since attempt one. Saintess can keep her face.", { affection: 4, trust: 3 }),
      o("intimate", "Take off her mask and kiss the scar by her mouth", "*You untie her mask yourself and kiss the faint scar at the corner of her mouth.*", "*She lets you. She stops breathing, the way she always does.* “...Unfair.” *She pulls you down by the collar.* “Saintess never gets this. Ever.” *Very low:* “Mine.”", "Mine. Said it. Saintess gets left side. I get this. Better side.", { affection: 4, awe: 1, jealousy: -2 }),
      o("villain", "Envy's a blade. Aim it", "Envy's a good blade if you aim it. Aim it at becoming more, not at her.", "*She considers.* “Aim it.” *A slow nod.* “Saintess fast. Get faster.” *A pause.* “Then beat her. Dawn. Every dawn.” *She seems cheered.* “Good. Plan.”", "Aim the envy. Like a knife. He makes everything a knife. Good. I understand knives.", { affection: 2, trust: 2, awe: 2 })
    )
  ),

  talk(
    "huaqian_life04",
    "Attempt One Hundred and One",
    { afterTalk: "huaqian_life03", restHours: 40 },
    "Cloudpeak's great bell rang an hour early last night. Lu Chen turned out the whole guard. The culprit has not been found, and Hua Qian has been very smug all morning.",
    st(
      "*A note on your pillow in perfect calligraphy: 'Reversed. You hunt. Midnight. Rooftops. Catch me before the dawn bell, you win. Don't, I win.' Below it, smaller: 'Prize undecided. Don't be slow.'* *At midnight the lamp goes out without a breath of wind.*",
      o("villain", "Don't move. Wait for her to come to you", "*You sit in the dark and do not move at all.*", "*An hour. Two. Then, from the rafter, very close:* “...Cheating.” *You smile in the dark.* “Hunter's supposed to hunt.” *A soft thump: she's on the desk.* “Fine. Caught. Prize: mine anyway.” *She's gone again before you can reach her.* “Round two. Move this time.”", "He didn't chase. Waited. I came. Every time. How does he do that.", { affection: 3, awe: 3 }),
      o("charm", "Climb out the window and give chase", "*You go out of the window after her.*", "*Over the Inner Pavilion roofs, over the Scripture Tower, a shadow always one roof ahead, laughing under her breath.* *She lets you get close twice and vanishes both times.* *At last she waits for you on the bell-tower, perched on the bell itself, mask down.* “Slow.” *Breathless.* “Good slow.”", "He chased. Over every roof. Laughing. I laughed. On a roof. With a man chasing me who didn't want me dead.", { affection: 4, awe: 1 }),
      o("noble", "Find her by her fate thread instead", "*You close your eyes and look for the one thread on the mountain that is black and red and wound with plum-pink.*", "*You step out beside her on the third roof and she startles.* “...Thread.” *Accusing.* “Followed my thread.” *A pause.* “What colour.” *When you tell her it isn't black anymore, she goes very still.*", "Not black anymore. My thread. He looked. Told me. Didn't know threads could change colour.", { affection: 3, trust: 3 })
    ),
    st(
      "*The bell-tower, an hour before dawn. She sits on the great bronze bell with her legs dangling, the bell-rope wound twice around her wrist.* “Bell rings at dawn. Rope's mine.” *Her eyes glint.* “Want to win, take it.” *A pause.* “Careful. Ring it, whole mountain wakes. Sees us.”",
      o("villain", "Unwind the rope so slowly the bell never hums", "*You close your hand over hers and unwind the rope, one turn, then the second, so slowly the bell doesn't hum.*", "*She stops breathing.* “...Steady hands.” *Very low.* “Taught that at nine. Nobody's steadier.” *She lets go of the rope. She doesn't let go of you.*", "Steady. Steadier than me. Nobody's steadier than me. He is. Want to see what else he's steady at.", { affection: 4, awe: 2 }),
      o("charm", "Ring it. Let the whole mountain see", "Ring it. Let the whole mountain see.", "*She stares at you.* *Then she yanks the rope.* *The great bell booms over Cloudpeak an hour early; lamps flare in every hall; somewhere Lu Chen bellows “Ambush!”* *Hua Qian, laughing into your shoulder:* “Mad.” *She hauls you down behind the bell's rim before the first lantern reaches the tower.*", "Rang it. Whole mountain awake. Hiding behind a bell with him. Lu Chen yelling. Best night.", { affection: 4, trust: 1 }),
      o("noble", "Keep the rope. The prize is yours either way", "Keep it. Whatever the prize is, it's yours either way.", "*She looks at the rope, then at you.* “...Either way.” *She unwinds it from her wrist and loops it, carefully, around yours instead.* “Then mine is this.” *She tugs it gently.* “Come down. Not the stairs.”", "Prize was him. Always. Tied him with the bell rope. Gently. Wan'er's influence.", { affection: 4, trust: 2 })
    ),
    st(
      "*Your chamber. She stands at the foot of the bed with her mask in her hand.* “Attempt one hundred and one.” *She unbuckles the first knife.* “No counting.” *The second.* “Not knives. Not exits.” *Her voice drops.* “Count something else.”",
      o("intimate", "Then tell me what to count", "Then tell me what to count.", "*She tells you. In four words. Then in none at all.* *Somewhere past the third, she forgets the rule and starts counting anyway, breathless, against your ear, and loses her place, and starts again.* *The dawn bell rings. Neither of you hears it.*", "Told him what to count. Lost count. Started over. Lost it again. Best number. No number.", { affection: 4, trust: 2 }, FADE),
      o("charm", "Count slowly. We have all morning", "Count slowly. We have all morning.", "*She huffs, almost a laugh.* “Slowly.” *The third knife takes a very long time to unbuckle. So does the fourth.* *By the twelfth she has given up on knives entirely and is working on your sash, and by then nobody is counting anything at all.*", "Slowly. He likes slowly. Didn't know I did. Do.", { affection: 4, awe: 1 }, FADE),
      o("noble", "[Her side] Turn back the blanket on her side", "*You turn back the blanket on her side of the bed. The soft side, where she sleeps now.*", "*She looks at it, and at you, and something in her face gives way.* “My side.” *She slides in, knives and all, and pulls you down with her.* “Mine. You. Side.” *The last knife clatters to the floor. She doesn't count it.*", "My side. He keeps it warm now. Never had a side of anything.", { affection: 4, trust: 3 }, { req: { flag: "huaqian_life_bed" }, isFadeToBlack: true }),
      o("villain", "[Rafters] Swing up onto her beam and pull her up", "*You catch her wrist and swing up onto the rafter, pulling her after you.* Your bed tonight.", "*She lands beside you on the beam, perfectly balanced, and stares.* “...On the beam.” *A slow, wicked smile.* “Narrow.” *She shifts, deliberately, until there is no space between you at all.* “Don't fall.” *Nobody falls. It is a near thing, several times.*", "On my rafter. With him. Narrow. Didn't fall. Mostly. Best beam on the mountain.", { affection: 4, awe: 3 }, { req: { flag: "huaqian_life_rafter" }, isFadeToBlack: true })
    )
  ),

  talk(
    "huaqian_life05",
    "Thirty-Eight",
    { afterTalk: "huaqian_life04", restHours: 36 },
    "There were two Blood-Lotus girls on Cloudpeak's roof last night. Hua Qian came down alone at dawn and has said only four words about it since.",
    st(
      "*A plum blossom on your windowsill, but not one of hers: the petals are cut, not plucked.* *Hua Qian sees it and goes white beneath the mask.* “Not mine.” *She turns it over. On the stem, a tiny carved number.* “Thirty-eight.” *Flat as a blade.* “Trained beside me. Bunk below. Was out on a contract the night the Pavilion burned.” *A pause.* “Still alive.”",
      o("noble", "Ask if Thirty-Eight was her friend", "Was she your friend?", "*A long silence.* “...No friends. Pavilion.” *She turns the blossom.* “Shared bread. Age seven. She stole it. Gave me half.” *Her thumb runs over the carved number.* “That's not friend. Is it.”", "Half a bun. Age seven. He asked if she was my friend. Didn't know the word then. Know it now. Bad timing.", { affection: 3, trust: 3 }),
      o("villain", "Ask who's paying her", "Who's paying her?", "*Her eyes narrow.* “Right question.” *She sniffs the stem.* “Fresh cut. Mountain plum. She's close.” *Flat.* “Pavilion's ash. Someone kept the contract books. Someone sold my name.” *She looks at you.* “Find who. Then her.”", "Right question. Always the right question. The Pavilion's dead and it's still selling me.", { affection: 2, trust: 3, awe: 2 }),
      o("charm", "Tell her tonight you'll pour three cups", "Then tonight I'll pour three cups of tea.", "*She stares at you.* “...Three.” *Something almost like a laugh.* “Attempt one. On her.” *She sets the blossom on the desk.* “She'll sit.” *A pause.* “She'll hate it. Like me.”", "Three cups. He's going to do to her what he did to me. Poor Thirty-Eight. Lucky Thirty-Eight.", { affection: 3, awe: 2 })
    ),
    st(
      "*Midnight. The candle goes out. When it relights, a thin woman in grey sits across your desk with a blade resting on the tea tray and the third cup untouched before her.* *Hua Qian is on the rafter above her, perfectly still.* *Thirty-Eight doesn't look up.* “Forty-one. Contract's on you, not him.” *Her voice is as sparse as Hua Qian's.* “Remnant guild. Sold me your name. Fulfil or poison.” *She taps her wrist.* “Same as you. Second moon.”",
      o("noble", "There's a third option. There was one for her", "There's a third option. There was one for Forty-One. There's one for you.", "*Thirty-Eight finally looks at you.* “...Heard. Fake corpse.” *She glances up.* “That you? Forty-one?” *From the beam, flat:* “Hua Qian.” *A long pause below.* “...Names now.” *She almost sounds envious.* “Show me the trick.”", "He offered her what he offered me. Same voice. Same tea. She'll say yes. Everyone says yes to him.", { affection: 3, trust: 4, righteous: 1 }),
      o("villain", "This is yours, Hua Qian. Her life's in your hand", "This is yours, Hua Qian. Her life is in your hand.", "*Hua Qian drops from the rafter and lands behind Thirty-Eight, blade at her throat, exactly as she once stood behind you.* *Thirty-Eight doesn't flinch.* “...Knew you'd do that.” *Hua Qian:* “Knew you'd let me.” *They stay like that a long time: two numbers and one blade.*", "Her life in my hand. He gave it to me. Heavy. Heavier than any contract.", { affection: 2, awe: 3, corruption: 1 }),
      o("charm", "Drink your tea first. Dying can wait", "Drink your tea first. Dying can wait.", "*Thirty-Eight stares at the cup.* *From the rafter, very dry:* “Do it. He doesn't stop.” *Thirty-Eight drinks.* *She makes exactly the face Hua Qian made once.* “...Good tea.” *She sounds betrayed.*", "Same face. Same tea. I'm watching myself from a rafter. Strange. Funny.", { affection: 3, awe: 1 })
    ),
    st(
      "*Dawn. Thirty-Eight sits on the floor with the remnant guild's contract on the desk between three empty cups.* *Hua Qian stands over it.* “Her name's not Thirty-Eight.” *She looks at you.* “Never asked. Never had one.” *She looks at the woman on the floor.* “What happens. Decide. With me.”",
      o("noble", "Forge her death too, and let her pick a name", "We forge her death like we forged mine, and she picks a name. Then she's free.", "*Hua Qian nods once.* *Thirty-Eight stares at the floor a long time.* “...Name.” *She looks up.* “Pick for me. Can't.” *Hua Qian thinks very hard.* “Mei. Plum.” *A pause.* “Bad name. Fast. Fix later.” *The woman tries it, and never fixes it.*", "Named her. Plum. Bad name. She kept it. Two of us off the books now.", { affection: 4, trust: 3, righteous: 2 }, { setFlag: "huaqian_life_sister_spared" }),
      o("villain", "She hunts the remnant guild for us", "She hunts the remnant guild with you. Whoever sold your names, she brings them to us.", "*Thirty-Eight's eyes light, cold and grateful.* “Hunt.” *Hua Qian:* “I point. She goes.” *A pause.* “Then name.” *Within a week three men who kept the Pavilion's books are found in three cities with plum blossoms on their chests. Thirty-Eight comes back with a name she chose herself: Mei.*", "Hunting together. Like the yard. Except this time we pick the targets. Better.", { affection: 3, awe: 3, corruption: 2 }, { setFlag: "huaqian_life_sister_spared" }),
      o("villain", "[Lone blade] Let her settle it the Pavilion's way", "Settle it the Pavilion's way. Whatever she asks of you.", "*Hua Qian looks at Thirty-Eight a long moment.* “...Pavilion way.” *Thirty-Eight nods, as if she has been waiting her whole life to be asked.* *It is quick, and quiet, and kind in the only way the yard ever taught them.* *Afterwards Hua Qian sits on the rafter until noon.* *When she comes down, she says only:* “Half a bun. Paid back.”", "She wanted it. I gave it. Pavilion way. Don't want to talk. Want him near.", { affection: 2, awe: 3, corruption: 3 }, { req: { flag: "huaqian_life_lone_blade" }, setFlag: "huaqian_life_sister_killed" })
    )
  ),

  talk(
    "huaqian_life06",
    "Three Days on the Roof",
    { afterTalk: "huaqian_life05", restHours: 30 },
    "Hua Qian came down from the Scripture Tower after three days. She has a rule now, like Wan'er and Xie Wuyou. She is unreasonably proud of it.",
    st(
      "*Elder Gao of the Righteous Alliance's war council has been found dead in his bath, a plum blossom floating on the water.* *Three sect envoys are waiting in your hall, demanding Cloudpeak's head.* *Hua Qian sits on your desk cleaning a blade with no blood on it.* “Plotting against you. Letters. Saw them.” *Flat.* “Fixed it.” *She doesn't look up.* “You're angry.”",
      o("noble", "Yes. You killed without asking me", "I am. You killed a man without asking me, and now three sects are at my gate.", "*Her hands stop.* “...He wrote your death. Seventeen letters.” *She looks up, cold.* “Ask first, he lives. Letters go out.” *A pause.* “Asked the Pavilion first, once. Age nine. They said wait. Girl in my bunk died waiting.” *She sets the blade down.* “Won't wait. Not when it's you.”", "Angry. He's angry. I'd do it again. Both true. Hate that both are true.", { affection: -1, trust: 2 }),
      o("villain", "I'm angry you signed it. A plum blossom?", "I'm not angry he's dead. I'm angry you signed it. A plum blossom, Hua Qian?", "*She goes very still.* “...Signature.” *A long pause.* “Wanted him to know. Who.” *She looks at the blade.* “Pavilion never let us sign.” *A muscle moves in her jaw.* “Sloppy.” *She says it like the worst word she knows.*", "Sloppy. He called it what it was. Wanted my name on it. First kill that was mine. Sloppy.", { trust: 1, awe: 2 }),
      o("charm", "Start from the beginning. I'm listening", "Start from the beginning. All of it. I'm listening.", "*She tells you. Thirty words, which for her is an epic: the letters, the hired cultivators, the poison planned for your next Alliance banquet.* *She pulls seventeen letters from her sleeve and drops them on the desk.* “Proof.” *A pause.* “Should've brought these first.” *Very quietly:* “Know that. Now.”", "Listened. All thirty words. Didn't shout. Made me hear it myself. Worse than shouting.", { affection: 1, trust: 3 })
    ),
    st(
      "*You go down to the envoys. Behind you, on the rafters, nothing: she has gone.* *The envoys leave three hours later with seventeen letters and very pale faces.* *Hua Qian does not come back that night, or the next. Su Tang reports a shape on the Scripture Tower roof that has not moved in two days and has refused four trays of buns.*",
      o("noble", "Climb up with two cups of tea", "*You climb the Scripture Tower with a teapot and two cups.*", "*She doesn't turn when you sit beside her on the tiles.* *You pour. She doesn't take it.* *After a long time:* “...Didn't ask.” *Barely audible.* “Should've. Know. Hard.” *She takes the cup.* “Hate asking. Asking is waiting. Waiting is someone dying.”", "He climbed up. With tea. Didn't make me come down. Came up. Like attempt one, backwards.", { affection: 3, trust: 3 }),
      o("villain", "Leave one warm bun on the bottom step", "*You don't go up. You leave a single warm bun on the bottom step of the tower and go back to work.*", "*On the third night the bun is gone, and the plate is washed and upside down on your desk: 'not tonight', in assassin's custom.* *Under it, a slip of paper:* 'Tomorrow. If still angry. Bring two.'", "One bun. No words. He waited me out. Like the staring games with the demoness. Lost. Fine.", { affection: 2, trust: 1, awe: 2 }),
      o("charm", "Send Lu Chen up with a very heavy book", "Lu Chen. Take her a book. A heavy one.", "*Lu Chen climbs the tower with 'On Patience' under his arm and comes down an hour later with a dead fly in his collar and an enormous grin.* “She talked to me, Big Brother! Four words!” *He holds up four fingers.* “'Tell him. Come up.'”", "Sent the boy. With a book. Coward. Clever coward. Book's heavy. Good for flowers.", { affection: 3, awe: 1 })
    ),
    st(
      "*The tower roof under the moon. She sits close now, shoulder to your shoulder, mask off, the old scar pale.* “Rule. Want one.” *She doesn't look at you.* “Wan'er has one. Xie Wuyou has one. Kills. Fires.” *A pause.* “Give me mine.”",
      o("noble", "Tell me before. Unless there's no time", "Tell me before. Unless there's no time; then tell me after, first.", "*She weighs it.* “Before. Unless.” *A slow nod.* “After, first. Before buns.” *She holds out her hand the way Lu Chen does for an oath.* *When you take it she squeezes once, very hard.* “Sworn.”", "One rule. Before, unless. Fair. Sworn. First oath not in blood.", { affection: 3, trust: 4 }, { setFlag: "huaqian_life_asks_first" }),
      o("villain", "No rule. Judge for yourself. Just never sign it", "No rule. Kill whoever you judge needs killing. Just never leave your name on it again.", "*Her eyes glint in the dark.* “Free hand.” *She weighs it.* “...Heavy.” *She leans against you.* “Won't sign. Promise.” *A pause.* “Will tell you. After. Because want to. Not because rule.”", "Free hand. Heavier than any rule. He trusts my judgement. Nobody ever trusted my judgement.", { affection: 3, awe: 3, corruption: 2 }, { setFlag: "huaqian_life_free_hand" }),
      o("intimate", "Whatever you do, you come home after", "One rule. Whatever you do, you come home after.", "*She's quiet a long time.* “...Come home.” *She tests it.* “Not a rule. Leash.” *Then she leans in and kisses you, hard, tasting of cold tea.* “Good leash.” *She comes home every night after that, sometimes very late, always through the window.*", "Come home. Not a rule. A leash made of tea and a window left open. I'll wear it.", { affection: 4, trust: 2 })
    )
  ),

  talk(
    "huaqian_life07",
    "A Number for the Cardinal",
    { afterTalk: "huaqian_life06", restHours: 48, minChapter: 9 },
    "Hua Qian met the man who paid for your death. Whatever she did with him, she walked out of the white-jade cell lighter than she walked in.",
    st(
      "*The Upper Citadel, after the Tribunal's fall. In a white-jade cell beneath the Hall of Judgement sits Cardinal Yin, his gold-threaded robes stripped of their seals: very old now, and very ordinary.* *Hua Qian stands in the doorway. She has been standing there an hour.* “Him.” *Perfectly calm.* “Paid to kill you. Before you were anyone.” *She does not go in.*",
      o("villain", "He's yours. Whatever you decide", "He's yours, Hua Qian. Whatever you decide.", "*She nods once and walks in.* *The Cardinal looks up and knows her at once, by the way the candle didn't flicker.* “Forty-one.” *She stops.* *For a long moment nothing in the cell moves.* “No,” *she says.* “Not anymore.”", "He knew my number. Of course he did. He bought it. Doesn't get to say it again.", { affection: 2, awe: 3 }),
      o("charm", "Ask if she still wants this. She doesn't have to", "Do you still want to meet him? You don't have to.", "*She considers.* “...Want to see.” *She takes one step in.* “Not kill. See.” *She studies the old man like a target she's no longer paid for.* “Small.” *She sounds almost disappointed.* “Thought he'd be bigger.”", "Small old man. Paid for my best contract. Should be bigger. Villains in stories are bigger. Except mine.", { affection: 3, trust: 2 }),
      o("villain", "[Hunting Yin] Hold the cell door, as promised", "*You hold the cell door open, exactly as you once promised.*", "*She looks at the open door, then at you.* “Held it.” *She steps through.* *The Cardinal looks up and, for the first time in his very long life, sees a knife he didn't buy walking toward him without fear.* “Know me,” *she asks.* “No,” *he says.* *She smiles.* “Correct.”", "He held the door. Rooftop promise. Velvet Abyss. Remembered. Kept it. Walking through.", { affection: 3, trust: 3, awe: 2 }, { req: { flag: "huaqian_hunts_yin" } }),
      o("noble", "[Waited] Walk in beside her, as promised", "*You step into the cell beside her, side by side, as you once promised.*", "*She looks at you once.* “Together.” *They stand before the Cardinal shoulder to shoulder.* *He looks from one to the other and understands, very slowly, what he bought and what it became.* *Hua Qian:* “Hired me. To kill him. Same knife.” *A pause.* “Bad investment.”", "Together. Waited for together. Worth it. His face. Worth everything.", { affection: 3, trust: 4 }, { req: { flag: "huaqian_waits_for_you" } })
    ),
    st(
      "*She sits on the cell's single stool across from him, knees almost touching, like a cup of tea across a desk.* *The Cardinal talks: the Script, the necessity, a hero's path that had to be cleared.* *Hua Qian lets him finish.* *Then she turns to you.* “Talks a lot.” *A pause.* “Like Wan'er. Less fun.” *She holds out her hand, palm up, without looking.* “What do I do.”",
      o("noble", "Put a cup of tea in her hand", "*You put a cup of tea in her hand.*", "*She looks at the cup. Then she laughs, short and rusty, and hands it to the Cardinal.* “Drink.” *He stares at it, certain it's poisoned.* *It isn't. It's very good tea.* *Watching him drink it, shaking, she looks happier than you have ever seen her look at a kill.*", "Gave him tea. He shook. Thought it was poison. Tea is worse than poison. To men like him.", { affection: 3, trust: 3, righteous: 1 }),
      o("villain", "Put the twenty-third knife in her hand", "*You take the twenty-third knife, the one engraved with your name, from your sleeve, and lay it in her palm.*", "*Her fingers close on it.* *The Cardinal sees the engraving and something in his face finally breaks.* “...You'd let her.” *Hua Qian, mildly:* “He'd let me.” *She tests the edge with her thumb.* “Haven't decided.”", "His knife. My hand. The Cardinal saw the name on it. He'll see it in his sleep. If he sleeps.", { affection: 3, awe: 3, corruption: 2 }),
      o("charm", "Tell her: give him a number", "Give him a number. Let him find out what it's like.", "*Her eyes go very bright.* “Number.” *She looks at the Cardinal.* *He doesn't understand yet. She does.* “Yes.” *Very soft.* “Number.”", "Number. He knows exactly what that means. To me. Wants me to have it. Cruel. Perfect.", { affection: 2, awe: 3, corruption: 1 })
    ),
    st(
      "*She stands. She has decided.* *From the middle of the cell she looks back at you once, petal blade loose in one hand, nothing at all in her face.* “Watch.”",
      o("villain", "Watch her kill him", "*You watch.*", "*It is one cut, exactly where she was taught at nine.* *The Cardinal of the Upper Tribunal dies in a white cell without a word, with the surprised look of a man who has never once been the target.* *She wipes the blade clean, slowly.* *At the door she says, very quietly:* “Contract closed.” *She leaves no blossom. Unsigned.*", "Closed. One cut. Unsigned. Lighter than I thought. Lighter than anything.", { affection: 3, awe: 3, corruption: 3 }, { setFlag: "huaqian_life_yin_dead" }),
      o("charm", "Watch her give him a number", "*You watch her give him one.*", "*She crouches before him and, with the tip of the petal blade, scratches a number into the white jade of his wall: one.* “Yours.” *Flat.* “No name. Number. Every morning someone says it. Never your name again.” *She stands.* *Behind her the Upper Realm's most feared enforcer stares at a scratch on a wall and begins, very quietly, to weep.*", "Gave him a number. One. Pavilion taught me how. First time it was ever useful.", { affection: 3, awe: 4, corruption: 2 }, { setFlag: "huaqian_life_yin_numbered" }),
      o("noble", "Watch her walk away without touching him", "*You watch her sheathe the blade and walk out without touching him.*", "*In the corridor she leans against the white jade and breathes.* “Left him.” *Disbelief.* “Nothing. Not a cut.” *She looks at her empty hands.* “Not worth a knife.” *A long breath.* “Paid to kill. Chose not. Feels... expensive.” *She takes your arm.* “Buy me buns. Lots.”", "Walked away. He's nothing. Not worth a knife. Never chose not to kill someone I wanted dead. Expensive. Good expensive.", { affection: 4, trust: 4, righteous: 2 }, { setFlag: "huaqian_life_yin_spared" })
    )
  ),

  talk(
    "huaqian_life08",
    "The Poem Nobody Planted",
    { afterTalk: "huaqian_life07", restHours: 40 },
    "Hua Qian has painted five lines inside her mask in plum-blossom ink. She reads them every morning before she puts it on. The fifth is underlined.",
    st(
      "*A rare sight: Hua Qian in the Scripture Tower in daylight, mask pushed up, scowling at a shelf of poetry.* “Lost it.” *She doesn't turn.* “The poem. Name poem. Book's gone. Twenty years.” *She pulls out a volume and shoves it back.* “Remember four lines. Not five.”",
      o("noble", "Help her search, shelf by shelf", "*You take the next shelf down and start searching with her.*", "*You search until the lamps are lit. She reads every title with her lips moving.* *Around the third hour she stops searching and simply watches you search.* “...Could stop.” *You don't.* “Stubborn.” *She sounds pleased.*", "Three hours. For a poem. Mine. He didn't stop. I stopped looking at books. Looked at him.", { affection: 3, trust: 3 }),
      o("charm", "Ask her to recite the four she remembers", "Say the four you remember.", "*She goes still.* *Then, quietly and flatly, as if reporting a target:* “'No hand set it in the stone. / No rain was asked to come. / It opened on the cliff alone, / and did not ask for sun.'” *A long pause.* “Fifth line's gone.” *She looks at her hands.* “Fifth was best. Think.”", "Said it out loud. Never said it out loud. Four lines. Fifth is in there somewhere. Hiding.", { affection: 4, awe: 1 }),
      o("villain", "Let Xie Wuyou's network find the book", "Xie Wuyou can find any book in the Nine Provinces in a week.", "*She considers.* “...Network.” *A pause.* “Cheating.” *Another.* “Good cheating.” *She writes four lines on a slip in her perfect calligraphy and hands it to you.* “Give him this. Tell him: don't read.” *He will read it. She knows.*", "Cheating. Using his spies for a poem. Spies should be used for poems more.", { affection: 2, trust: 1, awe: 2 })
    ),
    st(
      "*Three nights later: a thin, water-stained book on your desk, found in a Metropolis pawnshop, wrapped in silk with Xie Wuyou's note: 'I did not read it. I read it four times.'* *Hua Qian opens it to the right page without searching.* *She reads the fifth line. Her mouth moves. No sound comes out.* *She holds the book out to you.* “Read it. Out loud. Can't.”",
      o("noble", "Read all five lines aloud, slowly", "*You read it slowly: 'No hand set it in the stone. No rain was asked to come. It opened on the cliff alone, and did not ask for sun. Whoever climbed that far, stayed.'*", "*She is very still.* “...Stayed.” *Her voice is gone.* “Forgot that line. Twenty years. Only that one.” *She takes the book back and holds it against her chest.* “Thought the poem was about alone.” *A long, shaking breath.* “Wasn't.”", "Fifth line. Someone climbed. Stayed. Forgot it on purpose, maybe. Didn't want it true. It's true.", { affection: 4, trust: 4 }),
      o("charm", "Read only the fifth line, into her ear", "*You lean close and read the last line, low, into her ear.* Whoever climbed that far, stayed.", "*She shivers.* *For a long time she says nothing.* *Then:* “...Climbed.” *She looks at you.* “Cloudpeak. Highest cliff on the map.” *A crooked smile, mask down.* “Stayed.”", "Said it in my ear. My line. Like a secret. It's ours now.", { affection: 4, awe: 1 }),
      o("villain", "It's a contract. Tell her you've signed it", "It's a contract, Hua Qian. I've signed it.", "*She looks at you sharply.* “Contract.” *She thinks.* “...Terms?” *When you tell her (forever; no poison; no third moon) she nods slowly.* “Good terms.” *She closes the book.* “Accepted. Sealed in—” *She stops.* “Not blood. Something else. Later.”", "A contract with no poison in it. Didn't know they made those. He does.", { affection: 3, trust: 3, awe: 1 })
    ),
    st(
      "*Night. She has painted the five lines inside her mask in plum-blossom ink, where she will see them every morning.* *She stands at the foot of the bed, the mask in her hand.* “Want something.” *She has never said it like this before.* “For me. Not you. Me.” *A pause.* “Scared. Saying.”",
      o("intimate", "Say it. I'll give it", "Say it. Whatever it is, it's yours.", "*She tells you, in six words: the longest sentence she has ever spoken about wanting.* *Then she sets the mask down, poem-side up, and comes to take it.* *Somewhere in the night she whispers the fifth line against your throat, exactly where the blade once rested, and doesn't stop to count anything at all.*", "Said what I want. Six words. Got all of it. Said the fifth line into his throat. Ours.", { affection: 4, trust: 3 }, FADE),
      o("noble", "Lie back and let her decide everything", "*You lie back and let her decide everything.*", "*She stands there a long time, deciding.* *Then she climbs onto the bed and kneels over you, slow, as deliberate as a first cut.* “...Mine. Tonight.” *Every touch is a question she answers herself. She takes all night to finish asking.*", "Let me decide. All of it. Never decided anything for me. Decided slowly. Very slowly.", { affection: 4, trust: 4 }, FADE),
      o("villain", "[Free hand] You have a free hand. Take it", "You have a free hand, remember. Take.", "*Her eyes ignite.* “Free hand.” *She is across the room before you finish the word. The mask hits the floor, poem-side up, and she does not ask for anything else all night. She takes it.*", "Free hand. Used it. On him. All night. Best use.", { affection: 4, awe: 3 }, { req: { flag: "huaqian_life_free_hand" }, isFadeToBlack: true }),
      o("charm", "[Her rule] Remind her: before, unless no time", "Rule's rule. Before. Unless there's no time.", "*She laughs, rusty and real.* “Rule.” *She climbs onto the bed.* “Asking. Before.” *Her mouth is at your ear.* “...No time.” *There is, in fact, no more asking.*", "Used my own rule on me. Asked. Then no time. He laughed into my hair. Good rule.", { affection: 4, awe: 1 }, { req: { flag: "huaqian_life_asks_first" }, isFadeToBlack: true })
    )
  ),

  talk(
    "huaqian_life09",
    "The One That Finished",
    { afterTalk: "huaqian_life08", restHours: 36, minChapter: 11 },
    "Heaven resurrected the assassin it once wrote for you: the one who never hesitated. Hua Qian met her on your roof. Only one of them hesitates now, and she is proud of it.",
    st(
      "*Heaven has begun raising its heroes again as Echoes: perfect, scripted, endless.* *Tonight it raised something else.* *On your study roof crouches a woman in Blood-Lotus black with a crimson petal blade and a gold-threaded seal on her wrist, and no face at all beneath the mask: Hua Qian as the Script wrote her. The one who did not hesitate.* *The real Hua Qian stands on the opposite roof, very still.* “Me.” *Flat.* “Version that finished.”",
      o("villain", "Then let's see which of you is better", "Then let's find out which of you is better. I already know my answer.", "*Her eyes glint.* “Better.” *She draws.* “Never lost to anyone. Except you.” *She studies the Echo the way she once studied you.* “I hesitated, attempt one. It won't.” *A pause.* “That's why I'll win.”", "It never hesitated. That's its weakness. Never learned anything. I learned everything from one breath.", { affection: 2, trust: 1, awe: 3 }),
      o("noble", "That thing is everything you chose not to be", "That's everything you chose not to be, Hua Qian.", "*She looks at the Echo a long time.* “Chose not.” *Slowly.* “Didn't feel like choosing. Felt like tea.” *She draws her blade.* “...Same thing. Maybe.”", "Chose not to be it. Didn't know I was choosing. Tea was the choice. He poured it.", { affection: 3, trust: 3 }),
      o("charm", "Ask whether the Echo likes warm buns", "Does it like warm buns, do you think?", "*She almost laughs.* “...No.” *Certain.* “Never had one. Never will.” *She draws.* “Poor thing.” *She means it, which is a strange thing to hear from her.*", "Poor thing. Never had a warm bun. Never had a him. Just a contract. I remember.", { affection: 3, awe: 1 })
    ),
    st(
      "*The Echo moves first, perfect, exactly where she would have struck on attempt one: a breath with no hesitation in it.* *Hua Qian is already there to meet it.* *For eleven exchanges they are mirror images.* *On the twelfth, the Echo turns and goes for your throat instead.*",
      o("noble", "Don't move. Trust her to catch it", "*You don't move. You trust her.*", "*She catches the Echo's blade between two fingers, exactly as you once caught hers.* *The Echo freezes. That move was never in its script.* *Hua Qian, very quietly:* “Learned that. From him.” *She leans in.* “Tea first?”", "He didn't move. Trusted me with his throat. Caught it. His trick. My hand.", { affection: 4, trust: 4 }),
      o("villain", "Catch the blade between two fingers yourself", "*You catch the Echo's blade between two fingers, as you once caught hers.*", "*The Echo freezes, its script running out of lines.* *Behind it Hua Qian laughs, low and dangerous.* “Same trick.” *Her blade comes up under its mask.* “Never learns. Script.”", "Same trick on the same knife. Heaven never learns. I did. Took one cup of tea.", { affection: 2, awe: 4 }),
      o("charm", "[School] A glance at the eaves: twelve shadows strike", "*You glance once at the eaves, where twelve shadows have been waiting since dusk.*", "*Twelve throwing knives sing out of the dark at once, from twelve named hands.* *The Echo, scripted to fight one assassin alone, has no lines for a school.* *Hua Qian, mid-strike, flat and very proud:* “Mine. No numbers.”", "My school. Twelve names. Shu Pei threw first. The Echo never had anyone. I have twelve. And him.", { affection: 3, trust: 1, awe: 3 }, { req: { flag: "huaqian_life_school" } }),
      o("noble", "[Mei] Her sister drops in beside her", "*A second shadow in grey drops from the bell-tower.*", "*Mei, once Thirty-Eight, lands back to back with Hua Qian on the tiles: two Blood-Lotus girls who split a stolen bun at seven.* *The Echo was written alone. It dies alone.*", "Back to back. Mei and me. Like the yard. Except we chose this one.", { affection: 3, trust: 3 }, { req: { flag: "huaqian_life_sister_spared" } })
    ),
    st(
      "*The Echo kneels on the tiles, dissolving into gold ink.* *Hua Qian crouches in front of it, as she crouched before the Cardinal.* *Its faceless mask turns up toward her.* *She looks at you.* “Heaven's. Or mine.” *The ink is running out.* “Decide fast.”",
      o("noble", "Give it one thing the Script never gave it", "Give it something its script never did.", "*She thinks. Then she pulls a bun from her sleeve, cold and squashed, and presses it into the dissolving hands.* *The Echo holds it.* *For one breath before the ink runs out, the faceless mask tilts exactly as she tilts her head at things she doesn't understand.* *Then it's gone, and the bun drops onto the tiles.* *Hua Qian picks it up and eats it.* “Waste.”", "Gave it a bun. It tilted its head. Like me. Then gone. I ate the bun. Waste is a sin.", { affection: 4, trust: 3, righteous: 1 }),
      o("villain", "Take its thread and give its luck to her", "Let me take the thread Heaven spun for it. It was always meant to be yours.", "*You draw the gold thread out of the ink and lay it across her wrist.* *She shivers.* *For a moment you can see the assassin the Script wrote, perfect and unhesitating, settle into her like a second shadow.* *She flexes her fingers.* “...Faster.” *A slow smile.* “Still hesitate. Attempt one.” *She looks at you.* “Only for you.”", "Its luck. In me. Faster now. Colder. Still hesitate. Only for him. Always.", { affection: 3, awe: 3, corruption: 3, demon: 1 }, { setFlag: "huaqian_life_echo_taken" }),
      o("charm", "It's yours. You know what it is better than I do", "It's yours. You know what it is better than I ever will.", "*She leans close to the faceless mask.* “Name?” *It has none.* *She thinks about that.* “...Forty-one.” *She says it gently, the only time she will ever say that number gently.* “Rest.” *The ink runs out. She sits on the roof a long time afterward with her mask off, and lets you sit with her.*", "Gave it my number. Gently. Number was hers. Name's mine. Fair trade.", { affection: 4, trust: 3 })
    )
  ),

  talk(
    "huaqian_life10",
    "Whoever Climbed That Far",
    { afterTalk: "huaqian_life09", restHours: 48, minChapter: 12 },
    "There is a poem carved into Cloudpeak's highest cliff now, where nothing grows. Five lines, and a mark beneath them. Hua Qian says whoever climbs that far will know what it means.",
    st(
      "*After the pen. Whatever the sky is now, it is quiet.* *Hua Qian sits on Cloudpeak's highest cliff, the one where nothing grows, legs over the edge and a bag of buns in her lap.* “Counted.” *She doesn't look at you.* “Days. Since attempt one.” *A pause.* “Lost count. Twice. On purpose.”",
      o("noble", "Sit beside her and take a bun", "*You sit beside her and hold out your hand.*", "*She puts a bun in it without looking.* *It's warm.* *She has been keeping them warm in her sleeve, against her skin, for an hour.* “Waited.” *A shrug.* “Habit.”", "Kept them warm for an hour. Against my skin. For him. Habit. Not habit.", { affection: 3, trust: 2 }),
      o("villain", "Ask what she'll count now, instead of days", "And now? If not days, what do you count?", "*She considers.* “...Nothing.” *Then:* “Buns.” *Then, very quietly:* “Mornings. With you.” *She glares at the horizon.* “Don't laugh.”", "Mornings. Counting mornings now. Told him. He didn't laugh. Almost. Fine.", { affection: 3, awe: 1 }),
      o("noble", "[Pen broken] No one writes her death now", "There's no pen anymore. No one will ever write a contract on you again.", "*She's quiet a long time.* “Nobody.” *She looks up.* “Sky's empty.” *She doesn't sound afraid.* “Good. Empty roofs. Best kind.”", "Nobody writes me now. Not Heaven. Not guilds. Sky's an empty roof. I like empty roofs.", { affection: 4, trust: 4, righteous: 1 }, { req: { flag: "ending_pen_broken" } }),
      o("villain", "[New Dao] Heaven is you now. She's its knife", "Heaven is me now. Which makes you the knife at the gate of the sky.", "*Her eyes glint.* “Even the sky.” *She remembers saying it, kneeling on a black-lacquer roof.* “Said that.” *A slow, satisfied nod.* “Kept it.” *She bites a bun.* “Good contract.”", "Knife at the gate of the sky. Said even the sky. Meant it. Got it.", { affection: 3, awe: 4, demon: 1 }, { req: { flag: "ending_script_devoured" } })
    ),
    st(
      "*She takes a small chisel from her sleeve, and the twenty-third knife, and begins carving into the bare rock beside her. Five lines. A poem.* “Leaving it.” *Flat.* “For whoever climbs. After us.” *She blows the dust out of a character.* “Need a mark. Under it. Name? Number? Nothing?” *She holds the chisel out to you.* “Decide. Together.”",
      o("noble", "Carve her name: Hua Qian, chosen at fifteen", "*You carve her name, and beside it, smaller: 'chosen at fifteen'.*", "*She reads it a long time.* “Chosen.” *She lays her hand flat over it.* “Good. True.” *She leans against your shoulder.* “Somebody reads it. Thousand years. Knows somebody chose.”", "Chosen at fifteen. In stone. Forever. A thousand years of climbers will know I chose.", { affection: 4, trust: 3 }),
      o("charm", "Carve a small plum blossom. Unsigned", "*You carve a small, plain plum blossom, and nothing else.*", "*She laughs, short and real.* “Unsigned.” *She looks at it.* “Everyone will know.” *A pause.* “Nobody can prove.” *Satisfied.* “Perfect.”", "Unsigned blossom. Everyone knows. Nobody proves. That's my whole life. In one flower.", { affection: 3, awe: 2 }),
      o("villain", "[Numbered him] Carve the Cardinal's number: one", "*You carve a single stroke beneath the poem: one.*", "*She stares at it, then laughs until she has to hold the cliff edge.* “His.” *She wipes her eyes.* “Under my poem. Forever.” *She pats it like a dog.* “Stays small.”", "His number under my poem. Forever small. Best joke I've ever carved.", { affection: 3, awe: 3, corruption: 1 }, { req: { flag: "huaqian_life_yin_numbered" } }),
      o("intimate", "[Pen kept] One word with Heaven's pen: Stayed", "*You take out the pen of Heaven and, very lightly, write one character on the rock beneath her poem.*", "*'Stayed.' It sinks into the stone like rain.* *She touches it.* “...Unwritten. Said.” *A long pause.* “One word. Allowed.” *She kisses the side of your jaw, quick.* “Only one.”", "One word. Heaven's pen. Not my fate. Just a fact. Allowed one.", { affection: 4, awe: 2 }, { req: { flag: "ending_pen_kept" } })
    ),
    st(
      "*Sunset over the quiet sky. She stands, brushes stone dust from her knees, and looks at you with no mask at all.* “Attempt one thousand.” *Her voice is soft.* “Different kind.” *She holds out her hand.* “Home. Bed. Rafter.” *A crooked smile.* “Or here. Now.”",
      o("intimate", "Here, under the empty sky", "Here.", "*She laughs, rusty and wicked, and pulls you down onto the sun-warm stone beside the poem.* “Nobody watching.” *Her mouth is at your ear.* “Sky's ours.” *The sun goes down. Nobody counts anything at all.*", "Here. Under the sky that hired me. Nobody watching. Sky's ours now.", { affection: 4, awe: 1 }, FADE),
      o("noble", "Home. Walk beside her through every hall", "Home. The long way. Through the halls, not over the roofs.", "*She nods once.* *She walks home beside you, not on the roofs, not behind: beside, through every hall of Cloudpeak, past every bowing disciple, and does not once look at an exit.* *At your door she stops.* “Zero knives,” *she says.* “Counted.”", "Walked through the halls. Beside him. Everyone saw. Zero knives. Never felt safer.", { affection: 4, trust: 4 }),
      o("charm", "[Rafters] The rafter. Your beam, your view", "The rafter. Your beam. Your view.", "*Her eyes light.* “Rafter.” *She is up the beam before you reach the door.* *She doesn't come down. She reaches down, and pulls.* “Narrow.” *Very low:* “Still don't fall.”", "My beam. Him on it. Thousand nights from now, still my beam. Still don't fall.", { affection: 4, awe: 2 }, { req: { flag: "huaqian_life_rafter" }, isFadeToBlack: true }),
      o("villain", "[Took the Echo] Bare your throat to her", "*You tip your head back and bare your throat to her, the way she first found it.*", "*Something gold flickers in her eyes: the perfect assassin Heaven wrote, unhesitating.* *She lays her mouth exactly where the blade would go.* “Here. One cut.” *Her teeth graze.* “...Hesitated.” *She is smiling against your skin.* “Always will.”", "Heaven's perfect knife in me. Still hesitates at his throat. Always will. That's the whole story.", { affection: 4, awe: 3 }, { req: { flag: "huaqian_life_echo_taken" }, isFadeToBlack: true })
    )
  ),
];

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  huaqian: HUAQIAN_LIFE,
};
