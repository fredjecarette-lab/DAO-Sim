// Everyday moments (see CompanionMoment in src/types/companionStory.ts).
// Short one-beat scenes in each companion's own voice, played on days with no new authored talk.
// Tiers: m01–m04 open, m05–m07 from affection 35, m08–m10 from affection 60.
import type { CompanionMoment } from "../../types/companionStory";

type Opt = CompanionMoment["options"][number];

const o = (
  tone: Opt["tone"],
  label: string,
  prompt: string,
  reply: string,
  thought: string,
  deltas: Opt["deltas"]
): Opt => ({ tone, label, prompt, reply, thought, deltas });

const m = (id: string, minAffection: number, title: string, scene: string, options: Opt[]): CompanionMoment =>
  minAffection > 0 ? { id, minAffection, title, scene, options } : { id, title, scene, options };

/* ------------------------------------------------------------------ Lin Yue */

const LINYUE: CompanionMoment[] = [
  m(
    "linyue_m01",
    0,
    "Bandages on the Washing Line",
    "*A gust sweeps across the infirmary yard just as Lin Yue pegs the last of the boiled bandages to the line, and three clean rolls go bounding away down the steps like startled rabbits.* *She chases them with her sleeves flapping.* “Sorry, sorry, Senior Brother, could you... it's always the clean ones. The dirty ones never run away.”",
    [
      o("noble", "Help her catch every last roll", "*You catch two and fetch the third out of the plum bush.* Here. Not a speck on them.", "*She takes them as if you'd handed her a litter of kittens.* “You checked them for dust. Nobody checks them for dust.” *She rolls them tighter than strictly necessary.* “Thank you. Truly.”", "He picked a bandage out of a bush like it mattered. It does matter. I'm glad someone else knows that.", { affection: 2, trust: 1 }),
      o("charm", "Suggest the bandages are trying to escape her", "Perhaps they've heard how tightly you bind a wrist and are making a run for it.", "*She laughs before she can stop herself, then covers her mouth.* “That's slander. I bind exactly as tight as needed.” *A pause.* “...Maybe a little tighter on people who don't sit still.”", "He made me laugh with my hands full of laundry. That should be against some rule.", { affection: 2, awe: 1 }),
      o("villain", "Weigh the line down with stones and say no more", "*You set two river stones on the pegs without a word, and the line stops dancing.* There. The wind has been told.", "*She stares at the perfectly still line, then at you.* “You didn't chase anything. You just... made it stop.” *She tucks the runaway rolls under her arm.* “That's very efficient and a tiny bit unfair.”", "He doesn't run after things. Things simply stop running from him. I don't know why that makes my neck prickle.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "linyue_m02",
    0,
    "A Splinter and a Brave Boy",
    "*In the gate kitchen a little kitchen boy is howling on a stool while Lin Yue kneels in front of him with tweezers and enormous patience. There is a splinter in his thumb roughly the size of an eyelash.* *She glances up at you, pleading.* “Senior Brother... could you distract him? He won't hold still for me, and I'm too gentle to be frightening.”",
    [
      o("noble", "Tell the boy a story about a brave sword-errant", "Did you know, the bravest sword-errant who ever lived was once beaten by a splinter? Only once. Afterwards he let a healer take it out.", "*The boy stops mid-wail to listen, and Lin Yue's tweezers flash.* “There. All done. He was very brave, wasn't he?” *She smiles at you over the boy's head.* “Both of you were.”", "He made up a hero just for one frightened little boy. I'm going to remember the way he did it, for the next frightened little boy.", { affection: 2, trust: 2 }),
      o("charm", "Pull a silly face until he forgets the thumb", "*You cross your eyes and puff your cheeks at the boy with total solemnity.*", "*The boy hiccups into giggles and Lin Yue, shaking with suppressed laughter, has the splinter out before he notices.* “Senior Brother, I will never be able to look at you at assembly again.” *She is still giggling.*", "The master of the mountain crossed his eyes at a kitchen boy. I'm going to keep that safe like a pressed flower.", { affection: 3 }),
      o("villain", "Inform him gravely that splinters grow if left", "You know that splinters left in too long grow into trees? He'd have a peach tree on his thumb by autumn.", "*The boy goes rigid with horror and presents his thumb like an offering.* “Senior Brother!” *She whispers, scandalised, as she plucks it out.* “That's a lie. A very effective lie. Please don't teach him that you can do that.”", "It worked instantly. He knew exactly which fear would work. I'm a little afraid, and a little impressed, and mostly trying not to laugh.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "linyue_m03",
    0,
    "Oil-Paper Over the Seedlings",
    "*The sky goes slate-grey over the herb terraces, and Lin Yue is on her knees in the mud, racing to lay sheets of oiled paper over the newest seedlings before the storm breaks.* *The first fat drops hit her back.* “They're only three days old... they'll drown. I'm nearly done, I promise, you don't have to stand in the rain for me...”",
    [
      o("noble", "Kneel in the mud and help her finish", "*You kneel beside her and pin the sheets with stones as she lays them.* Faster with four hands.", "*By the last row you are both soaked to the skin.* “Your robe...” *She tries to wipe a smear of mud from your sleeve and only spreads it.* “I'm sorry. Thank you. I'm sorry. ...They'll live, now.”", "He knelt in the mud for seedlings. Brother would have said they were only weeds with ambitions.", { affection: 3, trust: 1 }),
      o("charm", "Hold your outer robe over her like a roof", "*You shrug off your outer robe and hold it over her head like a little roof.* Keep working. I'll be the weather.", "*She ducks under it, cheeks pink, working faster.* “You're going to catch a chill and then I'll have to treat you, and you'll be a terrible patient.” *A tiny smile.* “...I'd still treat you first.”", "I worked under his robe like it was a pavilion. It smelled like ink and cedar. That's a medical observation.", { affection: 3 }),
      o("villain", "Push the clouds aside with a flick of qi", "*You lift two fingers. The clouds over the terrace part for a breath, a neat round hole of sky.* Finish. I can't hold the weather all afternoon.", "*She gapes up at the patch of blue, then bends to the seedlings at a frantic pace.* “You can't just… the weather isn't…” *She lays the last sheet.* “Done! Done. Please let it rain again before anyone sees.”", "He made a hole in the sky so my seedlings wouldn't drown. I don't know whether to thank him or check his pulse.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "linyue_m04",
    0,
    "The Soup That Tasted Bitter",
    "*The whole dining hall is puckering. Lin Yue stands at the cook's elbow, scarlet to the ears, holding an empty jar labelled 'Ginger' in her own neat hand.* “It wasn't ginger. It was dried bitterroot. For fevers. I labelled it wrong.” *She turns to the hall and bows very low.* “Nobody will catch a fever for a month. I'm so sorry.”",
    [
      o("noble", "Drink your bowl to the bottom in front of everyone", "*You raise your bowl and drain it without a flicker.* Healthy, then. I'm grateful to the physician.", "*Half the hall groans and follows your example, grimacing.* *Lin Yue looks at you as if you'd stepped in front of a blade.* “You didn't have to... it's horrible, I know it's horrible.” *Very small:* “Thank you, Senior Brother.”", "He drank the whole bowl so nobody would laugh at me. It must have tasted like a punishment.", { affection: 3, trust: 2 }),
      o("charm", "Ask her to relabel every jar, with you watching", "Then the physician and I will spend the afternoon relabelling every jar on the shelf. Twice.", "*She brightens with relief, then narrows her eyes.* “You're going to make fun of my handwriting.” *She gathers the jars anyway.* “It's very neat. You'll see. Usually.”", "An afternoon of jars and him. I'm supposed to be ashamed. I'm mostly looking forward to it.", { affection: 2, trust: 1 }),
      o("villain", "Suggest she serve it to unwelcome guests on purpose", "Keep the recipe. Next time a guest overstays, we'll serve him the physician's special soup.", "*She tries very hard to look disapproving and fails completely.* “That's... a misuse of medicine.” *A pause.* “...Would it need more bitterroot, or less?”", "I asked him for a dosage. For a prank. What is this mountain doing to me?", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "linyue_m05",
    35,
    "A Flower in the Sutra",
    "*In the Scripture Tower you open an old sutra on breath-cultivation and a pressed violet slides out onto the desk. Then a fern. Then a tiny spray of plum.* *Lin Yue, two shelves away, goes absolutely still.* “Those are... mine. I press them in the heaviest books. I know it's disrespectful. I'll take them all out. All forty. Tonight.”",
    [
      o("noble", "Put the violet back exactly where you found it", "*You lay the violet back on the very same line and close the sutra gently.* The book has been keeping them safe. I wouldn't interrupt.", "*She lets out a breath like a held note.* “You put it on the same line.” *She hugs a scroll to her chest.* “That's where it was. The line about breathing slowly. I chose it on purpose.”", "He put it back exactly where it was. As if my little flowers had a right to be there.", { affection: 3, trust: 2 }),
      o("charm", "Ask which flower she'd press for you", "Forty flowers in the Sect Master's library and not one for the Sect Master?", "*She opens and closes her mouth.* “That's... I'd have to choose very carefully.” *She looks at the shelves, thinking hard, then at you, then away.* “Give me until spring. It has to be the right one.”", "Something blue. Something that stays its colour after it's dried. Oh, I'm already choosing.", { affection: 3, awe: 1 }),
      o("intimate", "Tuck the plum spray behind her ear", "*You pick up the little spray of plum and tuck it behind her ear.* This one has been in the dark long enough.", "*She touches it with two fingers, very carefully, as if it might break or she might.* “It's three years old. It's all dry.” *Her voice is barely there.* “...I'm going to wear it anyway.”", "He put a dead flower in my hair and it felt like spring. Healers are supposed to be sensible.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "linyue_m06",
    35,
    "Until the Fever Breaks",
    "*Past the third watch the infirmary lamp is still burning. An outer disciple tosses with fever on the cot, and Lin Yue sits beside him with a damp cloth, her head drooping and snapping up again.* “I have to stay awake until it breaks... Senior Brother, would you talk to me? About anything. If you're boring enough I'll fall asleep, so please be a little interesting.”",
    [
      o("noble", "Take the cloth and send her to sleep in the chair", "*You take the cloth from her hand.* Sleep. I'll wake you the moment it breaks. You can trust my eyes.", "*She protests for exactly two breaths, then her head finds your shoulder instead of the chair.* “Only... a moment...” *She is asleep before she finishes, mumbling a dosage.*", "I said I'd stay awake. I didn't. And nothing went wrong. I didn't know I was allowed to rest.", { affection: 3, trust: 2 }),
      o("charm", "Tell her about the strangest patient you ever saw", "Once I knew a man who swallowed a spirit beetle on a dare and hummed for three days. Every time he opened his mouth, it sang.", "*She stifles a laugh so as not to wake the patient.* “That's not true.” *A pause.* “...Is it? What did the physician do? Senior Brother, you can't stop there, I need to know the treatment.”", "I'm wide awake now. He did that on purpose. He always knows the exact amount of interesting.", { affection: 2, awe: 1 }),
      o("intimate", "Sit close and keep watch together, her hand in yours", "*You pull a stool beside hers and fold her cold fingers in your hand.* Then we'll both stay awake. Neither of us gets to sleep first.", "*She looks down at your joined hands, then firmly at the patient.* “That's... very unprofessional.” *She does not let go.* “...His fever's breaking. Look. It's breaking.”", "It broke at dawn. I don't remember worrying. I only remember the warm hand.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "linyue_m07",
    35,
    "Rehearsing a Firm No",
    "*Behind the woodshed Lin Yue is facing the water barrel with her fists clenched.* “No. You may not train on that ankle. No. I don't care who your uncle is.” *She hears you and jumps.* “Senior Brother! There's an inner disciple who keeps sneaking out to the arena with a sprain. Every time I tell him to stop, I say 'please' and he laughs. I'm practising without 'please'.”",
    [
      o("noble", "Tell her she's the physician, and that is enough", "You don't need his permission to be right. In the infirmary, your word outranks his.", "*She straightens slowly, as if you'd adjusted her spine.* “My word outranks his.” *She tries it out under her breath.* “...Outranks. Oh, that's a good word. I'm going to use it.”", "He didn't offer to go and scold the boy for me. He told me I could do it myself. That's better. That's much better.", { affection: 2, trust: 2, awe: 1 }),
      o("charm", "Play the stubborn disciple so she can practise", "*You lounge against the woodshed, insufferably.* Little healer, it's only a sprain. I'll be fine.", "*She marches up and jabs a finger at your chest.* “No. Sit down. If you put weight on that ankle again I will bind it to the bench.” *She freezes, then beams.* “I didn't say please! Did you hear? Not once!”", "I poked the Sect Master in the chest. I should apologise. ...Tomorrow. Today I'm too proud of myself.", { affection: 3, awe: 1 }),
      o("villain", "Suggest she tell his uncle instead, sweetly", "Don't argue with him. Write to his uncle, thanking him warmly for a nephew so brave he trains on a broken ankle.", "*She considers this with dawning horror and delight.* “His uncle would come up the mountain himself...” *A slow, unfamiliar smile.* “That's cruel, Senior Brother. It's so kind-sounding and so cruel.”", "I'm going to write the letter. I'm going to use my neatest hand. Who am I becoming?", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "linyue_m08",
    60,
    "Cold Hands at the Stream",
    "*Early winter. Lin Yue is crouched at the mountain stream rinsing frostroot, her fingers red and stiff, and when she sees you she hides both hands in her sleeves as if they had done something wrong.* “I'm fine. Healers have cold hands. It's… it's a known thing.” *Her teeth chatter on the last word.*",
    [
      o("noble", "Finish the rinsing yourself and send her inside", "*You take the basket and kneel at the water.* Go inside and warm up. The roots won't mind a different pair of hands.", "*She hovers at the bank, refusing to leave until you're done.* “You're doing it wrong. Rub the soil off with your thumb, not your nails.” *Her hands find the hem of her apron.* “...Thank you. Thumbs. Gently.”", "He did my chores without making me feel useless. That's a rare kind of person. I should write it in my notes.", { affection: 2, trust: 2 }),
      o("charm", "Ask whether healers prescribe hot soup for cold hands", "What does the physician prescribe for cold hands? I'd guess hot soup, and company.", "*Her mouth twitches.* “That's... actually correct. Hot soup. Company optional.” *She stands, brushing frost from her knees.* “...But recommended. Strongly recommended.”", "He diagnosed me, and he was right, and he made it sound like an invitation. I'm going to make lotus-root broth.", { affection: 3 }),
      o("intimate", "Take her hands and warm them between yours", "*You draw her hands out of her sleeves and close them between your palms, breathing warmth into them.* Hold still. Healer's orders, from the other side.", "*She doesn't pull away. Her fingers slowly uncurl against yours.* “Your hands are always warm,” *she whispers.* “I've been meaning to write down why. For the herbal.” *Her fingers curl tighter.* “Please don't say anything.”", "He warmed my hands and didn't tease me. I almost wish he had. Then I could pretend it was a joke.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "linyue_m09",
    60,
    "A Sachet, Badly Stitched",
    "*Lin Yue is on the infirmary step with a scrap of blue silk, a needle and nine bandaged fingertips.* *She shoves something behind her back.* “It's not ready. It's a sachet. For sleeping. Lavender and calm-heart leaf. The herbs are perfect, the stitching is... I'm a much better surgeon than a seamstress, Senior Brother.”",
    [
      o("noble", "Thank her and hang it by your pillow tonight", "I'd rather have one stitched by a surgeon than a hundred by a seamstress. May I have it now?", "*She hands it over, all lopsided seams and a single proud knot.* “Hang it near your pillow, not on it, or you'll get leaves in your hair.” *She is glowing.* “And tell me tomorrow if you slept.”", "He wants it now, crooked seams and all. I'll stitch the next one straight. There will be a next one.", { affection: 3, trust: 1 }),
      o("charm", "Offer to take her bandaged fingers' pulse", "Nine wounded fingers. Shouldn't someone take the surgeon's pulse for once?", "*She giggles and holds out her hand with mock gravity.* “Diagnosis?” *Before you answer:* “It's fast. It's been fast since you sat down. I know. Don't tell me.”", "I gave him my pulse to read. That's like giving someone your diary. Why did I do that? Why am I glad?", { affection: 3, awe: 1 }),
      o("intimate", "Kiss the bandaged fingertips one by one", "*You take her hand and press your lips, very lightly, to one bandaged fingertip, then the next.*", "*She makes a small sound and stops breathing entirely.* “That's... nine,” *she manages at last.* “There are nine. You'll be here all evening.” *She doesn't take her hand back.*", "I am never going to be able to change these bandages without thinking about this. Every single one.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "linyue_m10",
    60,
    "A Wish on the Lantern",
    "*Lantern night. The terraces are full of disciples sending paper lanterns up into the dark, and Lin Yue is hunched over hers, writing, shielding the paper with her whole body.* *She looks up, flushed in the candlelight.* “You can't read it. That's the rule. If anyone reads it, it doesn't come true... I'm being very careful this year, Senior Brother. This one has to come true.”",
    [
      o("noble", "Turn your back and hold the lantern steady for her", "*You turn your face away and steady the lantern frame with both hands.* I see nothing. Let it fly.", "*She lights it and lets go, and you both watch it climb.* “Thank you for not looking.” *Very quietly:* “It was a greedy wish. For years. Lots of them.”", "He didn't look. I'd have told him if he asked. I'm glad he didn't ask.", { affection: 3, trust: 2 }),
      o("charm", "Write your own wish and guess at hers", "I'll make a wager. Mine and yours are the same wish, and neither of us will ever know.", "*She clutches her lantern.* “That's not a wager, there's no way to win it!” *She lights it anyway, stealing a glance at yours.* “...I hope you're right. That's all. I just hope.”", "The same wish. If it's the same wish, then he's wishing for years too. For me.", { affection: 3, awe: 1 }),
      o("intimate", "Put your hand over hers and release it together", "*You fold your hand over hers on the lantern frame.* Together, then. Twice the wishing.", "*The lantern rises from both your hands. She leans into your side and watches until it is only a star.* “I wished to grow old,” *she whispers.* “Here. ...That's twice now. You can't take it back.”", "I said it aloud. I'm supposed to be dead by now, and I said 'grow old' out loud, and he held my hand while I said it.", { affection: 3, trust: 2, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Su Tang */

const SUTANG: CompanionMoment[] = [
  m(
    "sutang_m01",
    0,
    "The Ribbon Situation",
    "*Su Tang sweeps into the courtyard wearing a ribbon of mustard yellow and violent violet, wound three times around her bun and tied in a bow the size of a cabbage.* “Before you say anything, Sect Master, there's a wager. The laundry girls say nobody on this mountain will dare tell me it's hideous. Two cups of tea if you're honest. Five if you're kind about it.”",
    [
      o("noble", "Tell her honestly that it's hideous, and suits her", "It's hideous. And somehow it suits you perfectly.", "*She claps her hands.* “Ha! Honest and kind, that's both! That's seven cups, they owe me seven cups…” *She stops.* “Wait, does that mean I'm hideous or that I'm perfect? Don't answer. I'm keeping it ambiguous. Ambiguous sells.”", "The truth and a nice thing in one breath. Two favours for the price of none. I should charge more for that combination.", { affection: 2, trust: 1 }),
      o("charm", "Praise it extravagantly until she blushes", "That is the boldest ribbon in the Nine Provinces. Emperors would weep. Lesser bows would retire.", "*She preens, then narrows her eyes.* “You're lying, you're lying beautifully, and I'm keeping every word.” *She flicks the bow.* “Lesser bows would retire. I'm putting that on a sign.”", "He flattered me on purpose and I liked it anyway. That's how I flatter elders. I know exactly what he did. Still liked it.", { affection: 3 }),
      o("villain", "Offer to split the winnings if you say nothing", "What if I say nothing at all, and you tell the laundry girls I was too dazzled to speak? We split the pot.", "*Her eyes go round, then gleam.* “Oh, you're wicked. That's… that's a better scheme than mine.” *She spits in her palm and holds it out, then thinks better of it and wipes it on her apron.* “Partners. Sixty-forty. I did the ribbon.”", "The Sect Master just cut himself in on my gossip racket. I've never been so proud to be swindled.", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "sutang_m02",
    0,
    "Dusting the Same Pillar",
    "*Outside the guest hall Su Tang is dusting a pillar. She has been dusting the same pillar, by the look of it, for an hour; inside, two visiting merchants are haggling over spirit-grain.* *She grabs your sleeve and tugs you behind it.* “Shh. Between you and me, the fat one's lying about the harvest. Listen to how he says 'rain'. Nobody says 'rain' like that unless they're selling something.”",
    [
      o("noble", "Gently pry her away before she's caught", "*You take the duster out of her hand.* The pillar is spotless. Come away before the fat one notices the pillar is spotless.", "*She sighs dramatically and lets you lead her off.* “You've ruined a perfectly good afternoon.” *Then, lower:* “He's lying, though. Check the grain before you pay. That's free. That one's free.”", "He pulled me out before I got caught. Not to scold me. To keep me. People don't usually bother.", { affection: 2, trust: 2 }),
      o("charm", "Crouch behind the pillar and listen with her", "*You crouch beside her behind the pillar.* Move over. Which one says 'rain' funny?", "*She nearly squeals, muffles it in her sleeve, and presses close to whisper the whole merchant's history into your ear.* “…and his wife's cousin owns a mill, so you see…” *She glows.* “You're the best listening partner I've ever had.”", "The Sect Master hid behind a pillar with me. Between you and me, I'm going to be impossible to live with tomorrow.", { affection: 3 }),
      o("villain", "Walk in and ask the merchant about the rain", "*You step out, smile, and walk into the hall.* Gentlemen. Tell me about the rain this season. In detail.", "*Through the doorway she watches the fat merchant go the colour of tallow and drop his price by a third.* *When you come out she's bouncing.* “You used my whisper. You used it so fast. Do you know what that rumour would have been worth on the open market?”", "He spent my secret in a single breath and made it worth triple. I need to learn whatever that was.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "sutang_m03",
    0,
    "The Kettle Feud",
    "*The cook is shouting in the gate kitchen. Su Tang is sitting on a barrel outside with her arms folded and an expression of perfect innocence.* “I don't know where the copper kettle is. Nobody knows. It's a mystery.” *She lowers her voice.* “He boils tea in it, Sect Master. Boils it. Like soup. A kettle like that deserves a woman who respects water.”",
    [
      o("noble", "Broker a peace: the kettle goes on a rota", "Mornings, the kettle is his. Evenings, it's yours. And you both teach me the difference.", "*She opens her mouth to argue, then shuts it, calculating.* “Evenings are when the elders drink... evenings are when people talk...” *She sticks out her hand.* “Deal. You negotiate like a tea-house matron. That's a compliment.”", "He gave me the hours where all the gossip is. Either he's very fair or very clever. I'd bet on both.", { affection: 2, trust: 1 }),
      o("charm", "Ask her to show you how water ought to be respected", "Then teach me. Show me the respectful way, and I'll judge the feud.", "*She hops off the barrel instantly, kettle produced from nowhere.* “First, never boil it hard. Little bubbles, like crab eyes, not big ones like fish eyes.” *She pours with a flourish.* “There. Taste that and tell me he deserves this kettle.”", "Crab eyes. I taught the Sect Master crab eyes. He listened like it was a sword manual.", { affection: 3 }),
      o("villain", "Hide the kettle somewhere even she won't find it", "*You take the kettle from where it's obviously hidden and tuck it into your sleeve.* Now neither of you knows where it is.", "*She stares at your sleeve with real betrayal.* “That's... that's not fair, you're the Sect Master, you can't just…” *A grudging grin.* “All right. You win the kettle war. What do I have to do to get visiting rights?”", "He stole my stolen kettle. I've been out-thieved on my own barrel. I'm going to need tea about this.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "sutang_m04",
    0,
    "The Cake Thief Inquiry",
    "*Su Tang has nailed a sheet of paper to the woodshed door: SUSPECTS, followed by eleven names, a crow and the word ‘GHOST?’. She is interrogating a junior disciple who is on the verge of tears.* “Someone has been stealing my osmanthus cakes, Sect Master. Three a night. I keep them in a tin inside a box inside the rice sack. This is personal now.”",
    [
      o("noble", "Let the junior go and help her set a trap", "Release the witness. We'll catch the thief properly, tonight, with a trap.", "*The junior flees; Su Tang glares after him, then rubs her hands.* “A trap. Yes. Flour on the floor for footprints. A bell on the tin.” *She grins.* “And you on the woodpile, being scary. You're very good at being scary when you sit still.”", "A stakeout with the Sect Master. Over cakes. Nobody in Azure Mist would believe this. I'm going to tell all of them.", { affection: 2, trust: 1 }),
      o("charm", "Confess, deadpan, that you took them", "*You put a hand on your heart.* I confess. They were too good to resist.", "*She points at you, mouth open, then catches the twitch in your face.* “You liar! You don't even like sweets!” *She bursts out laughing.* “Ugh. Now I want you to have done it. That would've been so much better.”", "He'd make a terrible thief. He'd make a wonderful liar. I can't tell which one I'm more impressed by.", { affection: 3 }),
      o("villain", "Point out the mouse droppings and the gnawed tin", "*You tap the corner of the tin, where something has been gnawing very small holes.* Your suspect has whiskers.", "*She looks at the holes. She looks at the list. Slowly she crosses out every name and writes 'MOUSE' in enormous letters.* “I interrogated four people.” *Flatly:* “I'm going to need you to never mention this.”", "Four people and a crow. He solved it in one look. I'm keeping the list. For humility.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "sutang_m05",
    35,
    "A Rumour About the Sect Master",
    "*Su Tang falls into step beside you on the stair, bright as a sparrow.* “I've got a rumour, and it's about you, and it's good. Between you and me, the outer disciples say you're secretly ninety years old and take pills to look young. They've got evidence. You never yawn.” *She holds out her palm.* “Three cups to hear the evidence. Five if you want me to start a better one.”",
    [
      o("noble", "Pay her in full and ask her to let it run", "*You lay five coppers in her palm.* Let it run. People should have something harmless to talk about.", "*She pockets them, surprised.* “You don't mind?” *She studies you.* “Most masters would want it stamped out. You just... let people talk.” *She smiles.* “That's either very generous or very sure of yourself.”", "He didn't deny it. He didn't confirm it. He paid me to keep it alive. I'm going to lie awake about this.", { affection: 2, trust: 2 }),
      o("charm", "Yawn very deliberately, right in front of her", "*You stop on the stair and give an enormous, theatrical yawn.*", "*She doubles over laughing.* “Oh, that's going round the outer court by supper. ‘The Sect Master yawned at me.’ I'm going to dine out on that for a month.” *She wipes her eyes.* “Thank you. Truly. That was worth ten cups.”", "He yawned on purpose to ruin his own legend for me. That's the nicest thing anyone's done to a rumour.", { affection: 3 }),
      o("villain", "Ask her to spread that you're actually much older", "Start a better one. Tell them ninety is a gross underestimate.", "*She stops dead on the step.* “...How much older?” *You only smile.* *Her chatter stops, just for a breath.* “You're doing the smile. I'm going to price that rumour very, very high and never sell it.”", "He said it like a joke. It didn't feel like a joke. Between me and me, I'm keeping that one off the market.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "sutang_m06",
    35,
    "Scalded, and Quiet About It",
    "*In the gate kitchen a kettle hisses and Su Tang snatches her hand back. She keeps pouring with the other one.* *When you come closer, the chatter has stopped completely.* “It's fine. It's nothing. Tea first.” *Her voice is short and flat. The back of her hand is red to the wrist.*",
    [
      o("noble", "Take the kettle and plunge her hand in cold water", "*You take the kettle from her, set it down, and guide her hand into the water barrel.* Tea second.", "*She hisses, then lets out a long, shaky breath.* “Old habit. At the tea house you didn't stop pouring. Not for anything.” *Quietly:* “Thank you. I forget I'm allowed to stop.”", "He made me stop pouring. First time anyone's made me stop pouring. I'm not charging for it. I didn't know how much I wanted someone to.", { affection: 3, trust: 2 }),
      o("charm", "Insist on pouring her a cup for once", "*You set her on the barrel and pour a cup, badly, and put it into her good hand.* House rules. The burnt one gets served.", "*She looks at the cup, then laughs, a little wet.* “You poured it from too high. And it's too strong.” *She drinks it anyway, every drop.* “...It's the best cup I've had in years. Don't tell anyone.”", "Too high, too strong, and the first cup anyone's poured me since Granny Wu. He can't even pour. I'll never forget it.", { affection: 3, trust: 1 }),
      o("villain", "Ask which customer once made her keep pouring", "Who taught you not to stop? Give me a name.", "*She looks up, and for a moment the maid is gone and someone much sharper looks out.* “Old Elder Pang. Azure Mist. He used to say a maid who spills is a maid who starves.” *A small, hard smile.* “I'm not asking you to do anything. I'm just glad someone asked.”", "He asked for a name the way other people ask for the time. I gave it to him. I don't know what he'll do. I hope it's something.", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "sutang_m07",
    35,
    "A Cup for Whoever Left Her",
    "*Late at night on the gate steps you find two cups set out and only one Su Tang. She pours the second one carefully, full to the brim, and doesn't drink it.* “Today's the day they found me on the tea-house steps. Or near enough. I pour one for whoever left me there.” *Very short:* “Not because I forgive them. Just so they know I turned out fine.”",
    [
      o("noble", "Sit down and keep her company in silence", "*You sit on the step beside her and say nothing at all.*", "*After three whole cups of tea she leans her shoulder against yours.* “Most people want to say something wise. You're the first one who just sat.” *She nudges the full cup an inch toward the dark.* “There. Now they've met the Sect Master too.”", "I introduced him to a ghost who never wanted me. It felt like showing off. It felt good.", { affection: 3, trust: 2 }),
      o("charm", "Raise your own cup to how fine she turned out", "*You lift your cup toward the empty one.* To whoever it was. They have no idea what they missed.", "*She snorts, then has to look away very quickly.* “Don't do that. I'll cry and it'll be lukewarm by the time I'm done.” *She clinks her cup to yours.* “...What they missed. Yes. Let's toast that, over and over.”", "What they missed. I'm going to say that to myself every year from now on. In his voice.", { affection: 3 }),
      o("villain", "Offer to find them, if she ever wants to know", "If you ever want to know who it was, I can find them. You'd only have to ask.", "*Her fingers, tallying something on her knee, stop.* “You could, couldn't you.” *She looks at the second cup, then pours it out on the step.* “Not yet. Maybe not ever. But I like knowing the door's there.”", "He offered me the one secret I've never been able to buy. And I said no. I've never said no to a secret before.", { affection: 2, trust: 2 }),
    ]
  ),
  m(
    "sutang_m08",
    60,
    "A Secret She Didn't Sell",
    "*Su Tang swings into your study with a tray and an unusually serious face.* “A merchant from the Metropolis offered me forty silver taels today. Forty! For one thing. What the Sect Master eats for breakfast and when he takes it.” *She sets down the tray.* “I said I didn't know. I've never said I didn't know in my whole life. It felt horrible. Is this what loyalty is? It's awful.”",
    [
      o("noble", "Thank her, and tell her she's worth more than forty", "Thank you. And for the record, you are worth considerably more than forty taels.", "*She sniffs and pretends to adjust the tray.* “I know that. I know exactly what I'm worth. To the copper.” *A pause.* “...Do you know what I'm worth to you? That's the one number I can't find out.”", "He thanked me. Not like a master thanks a maid. Like I'd given him something. I suppose I did.", { affection: 3, trust: 2 }),
      o("charm", "Tell her what you eat: a secret only she will know", "Plain rice, a slice of pickled radish, and whatever tea you've poured. Now you know something nobody else does.", "*She stares, then grins so wide it must hurt.* “Pickled radish. The Sect Master. Oh, this is worth a hundred taels and I'm never telling anyone.” *She hugs the tray.* “It's mine now. My radish.”", "My radish. That's the stupidest, sweetest secret in the Nine Provinces, and it's mine.", { affection: 3, awe: 1 }),
      o("intimate", "Draw her close and tell her loyalty gets easier", "*You catch her wrist as she turns to go, and draw her back to your side.* It gets easier. Especially when it's returned.", "*She stops halfway through turning, tray and all. She looks at your hand on her wrist, then up.* “Returned,” *she repeats, very small.* “That's... a good rate. That's the best rate I've ever been offered.”", "He held my wrist like it was something worth more than forty taels. I didn't even try to haggle.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "sutang_m09",
    60,
    "Up on the Laundry Roof",
    "*You hear a whistle overhead. Su Tang is sitting on the laundry roof among the drying sheets, legs dangling, her hair-ties fluttering in every colour.* “Come up. Nobody looks up, Sect Master. It's the only place on the mountain where nobody tells me anything.” *When you've climbed up beside her, she says nothing at all for a long time, which has never once happened before.*",
    [
      o("noble", "Ask her what she likes about the quiet", "You're quiet. I didn't know you could be. What's it like?", "*She thinks about it with real effort.* “Like putting down a very heavy tray.” *She swings her feet.* “I listen all day. Up here I don't have to remember anything. Only you, and you don't count. You're restful.”", "I told him he's restful. That's not a word I've ever used about a man. It's true, though.", { affection: 3, trust: 2 }),
      o("charm", "Make up gossip about the clouds to tease her", "That cloud is courting the one beside it. You didn't hear it from me.", "*She chokes on a laugh.* “Oh, he's terrible, look at him, he's all wisps and no substance.” *She leans into your arm.* “The one on the left's too good for him. Between you and me.”", "I just gossiped about clouds with the Sect Master. This is the happiest I've been on a roof in my life.", { affection: 3 }),
      o("intimate", "Lie back among the sheets and pull her down beside you", "*You lie back on the warm tiles between the sheets and tug her down beside you.*", "*She lands with a squeak, then settles, her head finding your shoulder like it has always had a place there.* “If anyone looks up now...” *She doesn't finish.* “...Let them. That's a rumour I'd let run for free.”", "Free. I've never given anything away for free. I'd give this away a hundred times.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "sutang_m10",
    60,
    "Lessons in Pouring",
    "*Su Tang has cleared your desk, set out a tray, and is looking at you with the grave patience of a teacher.* “You poured me that awful cup once. I've been thinking about it for weeks. If you're going to pour for me, you're going to do it properly.” *She comes round behind you and lays her hands over yours on the kettle.* “Wrist loose. No. Looser. Like you're not afraid of it.”",
    [
      o("noble", "Follow her every instruction with complete seriousness", "*You loosen your wrist and pour exactly as she guides.* Like this?", "*The stream is clean and quiet and lands without a splash.* “...Yes.” *She sounds surprised, and proud, and something else.* “You listen like it's sword training. Most men just want to look like they already know.”", "He let a maid teach him something. He didn't mind at all. I mind how much I like that.", { affection: 2, trust: 2 }),
      o("charm", "Spill on purpose so she has to start again", "*You let your wrist go stiff and splash a little on the tray.* Oh dear. We'll have to try again.", "*She narrows her eyes against your cheek.* “You did that on purpose.” *Her hands stay exactly where they are.* “...Fine. Again. From the beginning. Slowly.”", "He spilled on purpose. I know it. He knows I know it. We're going to be pouring all evening.", { affection: 3, awe: 1 }),
      o("intimate", "Turn and offer her the first cup with both hands", "*You pour, then turn within her arms and offer the cup with both hands, the way the tea houses serve an honoured guest.*", "*She stares at the cup, and then at you, and for once she has no price ready.* “Nobody serves the maid with both hands.” *She takes it, fingers over yours.* “...I'm going to remember the temperature of this one. Exactly.”", "Both hands. Like I was the guest. All my life pouring, and I finally know what it feels like on the other side.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Ye Wan'er */

const WANER: CompanionMoment[] = [
  m(
    "waner_m01",
    0,
    "A Review of the Morning Assembly",
    "*After morning assembly Ye Wan'er drifts up beside you, fanning herself with a folded sheet of paper.* “I've written a review, my saint~” *She unfolds it.* “The elder's speech: three out of ten, he paused for applause twice and received none. The disciples: charmingly terrified. Your entrance: eight. You did the thing where you don't look at anyone and everyone looks at you. Shall I go on?”",
    [
      o("noble", "Ask her to review the speech's substance, not its staging", "Tell me what he actually said. Was any of it worth hearing?", "*She pouts, then answers properly, and too well.* “One sentence. The part about not hoarding pills. The rest was perfume over a chamber pot~” *She tilts her head.* “You really listen to the words? How quaint. How dangerous.”", "He wanted the substance, not the show. Most audiences only want the show. I keep forgetting he's not an audience.", { affection: 2, trust: 1 }),
      o("charm", "Ask why only eight out of ten", "Eight? What did I lose two points for?", "*She brightens wickedly.* “One point for not smiling at the end. A smile at the curtain is everything.” *She taps your chest with the paper.* “And one for not looking at me. I was in the third row. I wore red. For you.”", "He asked about his score. He cares about his score. Oh, this is going to be such fun.", { affection: 3 }),
      o("villain", "Point out three things she missed from the third row", "You missed the steward pocketing the incense money, two disciples trading notes, and an elder who fell asleep on his feet.", "*Her eyes go wide, then narrow with delight.* “You saw all that while giving an eight-point entrance?” *She tears up her review.* “I'm rewriting it. You're not the lead, my saint. You're the playwright.”", "He watched the audience while they watched him. How did I miss that? How did I not see him seeing?", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m02",
    0,
    "Etiquette in the Poison Garden",
    "*Wan'er is wandering the herb terraces with a parasol, pausing at certain plants the way a lady pauses at jewellery.* “Nightshade-bell: too obvious, everyone knows the taste. Grey cap: slow, dull, like a sermon.” *She stops at a pretty purple flower and sighs.* “Oh, but this one. It tastes of honey. It would be such a romantic way to go~ Which is your favourite, my saint?”",
    [
      o("noble", "Tell her your favourite is the antidote patch", "My favourite is the bed by the wall. Every antidote on that list grows there.", "*She looks at the humble green row by the wall, then back at you, delighted.* “Of course it is. You'd plant the cure next to the knife.” *She twirls the parasol.* “That's the most villainous thing I've ever heard. You just don't know it.”", "He keeps the cure at arm's length from the poison. So he never has to choose which one he is.", { affection: 2, trust: 1 }),
      o("charm", "Pick the honey flower and tuck it into her hair", "*You snap off the purple flower and slip it into her hair.* It suits you. Don't eat it.", "*She laughs, low and delighted, and touches it.* “You put poison in my hair. My father's concubines gave each other hairpins like that, and none of them ever meant it kindly.” *She leans close.* “I'm keeping it until it wilts. Then I'll press it in someone's tea~”", "He decorated me with a poison and told me not to eat it. Like I'd ever waste something he gave me.", { affection: 3 }),
      o("villain", "Name a slower, subtler one she's never heard of", "Not that one. Silver-thread moss. Ground fine, it does nothing for a month. Then the victim forgets their own name.", "*She stops twirling. For once she has no ready answer.* “I've never heard of that.” *She looks at you sideways, eyes glittering.* “Where does it grow, my saint? ...You're not going to tell me, are you. Oh, you're cruel. I love it.”", "He knows a poison I don't. I've been everywhere. Where did he learn it? When? He's so much older than his face.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m03",
    0,
    "A Disciple in Borrowed Robes",
    "*In the outer court lecture hall, sitting in the back row among the newest disciples, is a girl in plain grey robes with her hair in a simple knot, taking diligent notes.* *She is Wan'er.* *She winks at you over her brush.* “Shh. I'm undercover, my saint. I wanted to know what you teach them when you think no one interesting is listening~”",
    [
      o("noble", "Teach the lesson exactly as you would have anyway", "*You give the lesson word for word as you planned it, no more and no less.*", "*Afterwards she drifts up to you, notes in hand.* “You didn't change anything. Not a word. Not even to impress me.” *She looks almost disappointed, then not at all.* “So that's really who you are when no one's watching. How unsettling.”", "He doesn't perform differently for a different audience. I've never met anyone who doesn't. I don't know how to review that.", { affection: 2, trust: 2 }),
      o("charm", "Call on the new girl in the back to answer", "The diligent student in the back row. Stand, please, and explain the third meridian.", "*She rises, utterly composed, and gives a perfect, outrageously flirtatious answer that makes three boys in the front row choke.* *She sits.* “Did I pass, Teacher?”", "He called on me in front of everyone. He wanted to see what I'd do. I gave him a show.", { affection: 3 }),
      o("villain", "Assign the new girl to sweep the courtyard after", "*At the end you nod to the back row.* New disciple. Courtyard sweeping. Every leaf, before sundown.", "*The hall goes silent. Wan'er's smile freezes, then curls into something genuinely thrilled.* “Yes, Teacher.” *That evening the courtyard is spotless and she is sitting on the broom.* “I swept it. Every leaf. Never do that again. Do it again.”", "He made me sweep. Me. In front of everyone. Not a prince, not a duke, not Father ever dared. I am going to dream about it.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m04",
    0,
    "Rain and a Very Bored Cat",
    "*Rain has kept everyone indoors for three days. In the east gallery Wan'er is lying upside down on a bench, head hanging off the end, hair pooled on the floor.* “I'm dying, my saint. Of boredom. It's a real disease. The physician says it's fatal in villainesses~” *She rolls her eyes up to look at you.* “Tell me a story. One where the hero loses.”",
    [
      o("noble", "Tell her a story where nobody needs to lose", "There was a hero and a villain who both stopped, put down their swords, and went home for dinner.", "*She stares at you, upside down, appalled.* “That's the worst story I've ever heard.” *Her heel kicks once against the bench while she frowns at the ceiling.* “...What did they have for dinner? No. Don't tell me. I'll make it up. It was poisoned. It wasn't poisoned. Ugh.”", "A story where nobody wins. It shouldn't work. Why can't I stop thinking about what they ate?", { affection: 2, trust: 1 }),
      o("charm", "Lie down on the bench beside her, also upside down", "*You lie back on the bench next to her and let your head hang off the end as well.* The ceiling's better from here.", "*She turns her head and laughs, delighted and real.* “The great Sect Master, upside down in a gallery.” *She reaches over and pokes your nose.* “All right. I'm cured. You're the medicine.”", "He got upside down for me. In the rain. He was ridiculous for me, in public. I'll dine out on it for a century. Only frightened.", { affection: 3 }),
      o("villain", "Tell her a story where the hero loses, slowly", "Once there was a hero who won everything. And every time he won, someone quietly took one thing from his house. He never noticed until the house was empty.", "*She rolls upright, eyes shining.* “And then? And then?” *When you only smile:* “Oh, you can't stop there, my saint. That's not a story. That's a promise.”", "He told it like he's done it. Like he's been inside the hero's house. Rain, please never stop.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m05",
    35,
    "Heckling at the Teahouse",
    "*In the village teahouse below the mountain a storyteller is reciting the tale of a righteous young hero slaying a wicked seductress. A voice from the corner keeps interrupting.* “She'd never stand there and let him monologue. She'd poison his tea in act one~” *It is Wan'er, sharing a jug of plum wine with no one.* “My saint! Sit. This hack has the villainess die in the rain. Again. The rain is always so convenient.”",
    [
      o("noble", "Tip the storyteller and ask for a kinder ending", "*You set a silver piece on the storyteller's table.* Let the woman live, this once. See what happens.", "*The storyteller, bewildered, improvises: the seductress walks away into the night, unrepentant.* *Wan'er watches the whole thing with her chin on her hand.* “You paid to change her ending.” *Quietly:* “Nobody's ever paid for that before.”", "He bought a stranger a better ending. A made-up woman. I don't know why I want to cry into my wine.", { affection: 3, trust: 1 }),
      o("charm", "Join in heckling, louder than her", "*You lean back and call out:* She'd also have a much better wardrobe.", "*Wan'er nearly falls off the bench laughing, and the whole teahouse joins in.* “He's right! Act one, poison! Act two, silk!” *She refills your cup.* “Oh, my saint. We're going to be banned from every teahouse in the province.”", "He heckled. With me. In public. We're a terrible audience together. We're the best audience.", { affection: 3, awe: 1 }),
      o("villain", "Quietly ask the storyteller who paid him for this tale", "*You lean toward the storyteller after the set.* Who commissioned this one? These tales are always paid for.", "*He stammers a name: a minor elder of a righteous sect, two valleys over.* *Wan'er's eyes narrow to slits of pure joy.* “Propaganda. Cheap propaganda. And you sniffed it out in one breath.” *She stands.* “Shall we go and give him a review?”", "Even the stories are bought. Of course they are. And he knew to ask. I'm going to have such a lovely week.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m06",
    35,
    "A Matter of Sleeves",
    "*After the reception for a visiting sect, Wan'er is sitting alone in the empty hall, very still, turning a cup in her fingers.* *She doesn't purr when you come in.* “The envoy's daughter touched your sleeve, my saint. Twice. Here.” *She lays one finger on the exact spot, quietly.* “I was wondering whether to do anything about it. I wanted to ask first. Wasn't that good of me?”",
    [
      o("noble", "Tell her the girl was nervous, and nothing more", "She was nervous and holding onto something steady. That's all it was. Leave her be.", "*Wan'er looks at you for the length of a scene change, then sighs and becomes, very slowly, herself again.* “You're so tediously kind~” *She drains her cup.* “Fine. She lives. But I'm going to glare at her at breakfast. You can't take breakfast from me.”", "He asked me to leave her be and I agreed. I didn't even bargain. What is happening to me?", { affection: 2, trust: 2 }),
      o("charm", "Offer her the sleeve to hold for the rest of the night", "*You hold out your arm.* Then take it. It's yours for the rest of the evening.", "*She curls her fingers into the fabric exactly where the other girl touched it, as if overwriting a signature.* “There.” *The purr comes back.* “Corrected. Now it's a much better sleeve.”", "He offered me his sleeve like a prize. I'm holding it. I'm not letting go until the moon's down.", { affection: 3, awe: 1 }),
      o("intimate", "Tell her softly that she's the only one who need ask", "You're the only person on this mountain who needs to ask about my sleeve. Everyone else simply doesn't touch it.", "*Her cup stops turning.* “The only one.” *She sets it down very carefully.* “Say that again, my saint. Slowly. I want to memorise the delivery.”", "The only one. I've had lovers, admirers, victims. Nobody ever made me the only one.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "waner_m07",
    35,
    "A Lesson in Smiling",
    "*In a corner of the courtyard Wan'er has a timid junior disciple pinned against a pillar, not with a blade, but with a mirror.* “No, no. A smile with teeth is a threat. A smile without teeth is a promise. Try again. Think of someone who stole your dumplings~” *She sees you and lights up.* “My saint! The child is hopeless. Come and show her how you do it. The one that makes elders sweat.”",
    [
      o("noble", "Tell the junior her own honest smile is enough", "*You crouch to the junior's height.* You have a kind smile. Keep that one. It's rarer.", "*The girl beams, and flees.* *Wan'er watches her go with exaggerated grief.* “You've ruined her. She'll be sincere forever.” *A sidelong look.* “...It was a kind smile, wasn't it. I hadn't noticed.”", "He ruined my lesson with one sentence and the girl will remember it longer than anything I taught her. Infuriating.", { affection: 2, trust: 1 }),
      o("charm", "Ask Wan'er to demonstrate her own best smile first", "You first. Show the student a master's smile.", "*She turns the full force of it on you: slow, curving, all promise and no teeth.* *The junior blushes on your behalf.* “There. That's the one I use when I want something.” *She doesn't stop using it.*", "I demonstrated on him. He didn't flinch. He never flinches. I'm going to have to invent a new smile.", { affection: 3 }),
      o("villain", "Smile at the junior the way you smile at enemies", "*You turn to the junior and smile, perfectly courteous, perfectly pleasant.*", "*The girl goes white and backs into the pillar.* *Wan'er presses a hand to her chest, delighted.* “That's it. That's the one. Everyone thinks it's gentle until it's over.” *She sighs.* “I'll never be able to teach that. It has to be true.”", "It has to be true. The menace under the courtesy. Nobody can fake that. He doesn't have to.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "waner_m08",
    60,
    "A Very Dramatic Cold",
    "*Word reaches you that Ye Wan'er is dying. You find her draped across a couch in her chambers in her finest red robe, one arm flung over her eyes, a single tissue held aloft.* “My saint. You came.” *She sniffs.* “I have a cold. It's tragic. I want you to remember me as I was: dangerous, beautiful, and slightly congested~”",
    [
      o("noble", "Fetch ginger soup and sit with her until she drinks it", "*You return with a bowl of ginger soup and sit on the edge of the couch.* Drink. The tragedy can wait for act two.", "*She peeks out from under her arm, then sits up and drinks, wrinkling her nose.* “It's terrible.” *She drinks it all.* “...You stayed while I drank it. Do you know nobody in my father's house ever did that?”", "He sat with me through a cold. A cold. No scheme, no audience. A bowl of soup and a man who stayed till the bottom of it. I don't know where to put that.", { affection: 3, trust: 2 }),
      o("charm", "Play along: deliver her a magnificent eulogy", "*You place a hand on your heart.* Here lies Ye Wan'er. She was terrible, glorious, and never once boring. The stage will be dim without her.", "*She takes her arm off her eyes, glowing.* “Never once boring.” *She sniffles.* “That's going on my tomb. Exactly that. Say it again, I want to hear the cadence.”", "He wrote my eulogy and it was better than anything I could have written. I have to live now, just to hear him say it at a real funeral.", { affection: 3, awe: 1 }),
      o("intimate", "Lie beside her and let her rest on your chest", "*You stretch out beside her on the couch and draw her head onto your chest.* Rest. I'm not going anywhere.", "*She goes quiet, the performance draining out of her.* *After a while, very softly:* “You'll catch it.” *She doesn't move away.* “...Good. Then I can nurse you, and be terrible at it, and you'll have to let me.”", "His heartbeat is very slow and very steady. I'm going to fall asleep. I never fall asleep near anyone.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "waner_m09",
    60,
    "A Day That Wasn't Boring",
    "*On the high roof of the Scripture Tower at moonrise, Wan'er sits with her knees drawn up, the wind tugging at her sleeves. She doesn't perform when you sit down beside her.* “I counted today, my saint. From waking to now. I was not bored once.” *She says it quietly, as if confessing to a crime.* “That has never happened. Not in twenty-four years. I don't know what to do with it.”",
    [
      o("noble", "Tell her she doesn't need to do anything with it", "You don't have to do anything with it. Just let it be a good day.", "*She rests her chin on her knees.* “Just a good day. No twist. No knife at the end.” *A small, almost frightened laugh.* “How do ordinary people stand it? It's so... soft.”", "Just a good day. He says it like it's easy. Maybe it is, with him. Maybe that's the trick he's been playing on me.", { affection: 3, trust: 2 }),
      o("charm", "Promise her a sequel tomorrow", "Then tomorrow we'll have to do better. A sequel. Higher stakes.", "*Her laugh is back, warm and wicked.* “Sequels are always worse.” *She leans her head on your shoulder.* “...Not this one. I can tell. I have excellent instincts for a long-running show.”", "A sequel. He's promising me tomorrow. Nobody ever promised me tomorrow. They always wanted tonight.", { affection: 3, awe: 1 }),
      o("intimate", "Take her hand and tell her you weren't bored either", "*You lace your fingers through hers.* Neither was I. Not for a moment.", "*She looks down at your hands, and for once has no line ready.* *Then, barely audible:* “Don't let go first. I'll know it's the end of the act.”", "He wasn't bored either. With me. Not as a villainess, not as a scene. Just with me.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "waner_m10",
    60,
    "The Hairpin That Was a Knife",
    "*In your study after midnight Wan'er sits on the edge of the desk with her hair tumbling loose over her shoulders, holding out a slender silver hairpin, point first, as if offering you a dagger. Which it is.* “I can never pin it up myself when it's all down like this. I always do it in front of a mirror and a mirror isn't company~” *She tilts her head.* “Will you? Carefully, my saint. One end is very sharp.”",
    [
      o("noble", "Pin her hair up with careful, steady hands", "*You gather her hair, twist it up, and slide the pin home without a single pull.*", "*She touches the knot, then turns to look at you with an odd, unguarded expression.* “You didn't even hesitate with the sharp end near my neck.” *Softly:* “Neither did I.”", "I let him hold a knife at my neck and I didn't think about it once. That's either love or madness. It might be both.", { affection: 3, trust: 2 }),
      o("charm", "Take your time, and take far too long", "*You take your time. A very long time. Every strand.*", "*She closes her eyes and practically purrs.* “You're doing this on purpose.” *She doesn't open them.* “Slower. I'll know if you skip any. I count.”", "He took forever. I'd let him take longer. Who knew a hairpin was the best scene in the play?", { affection: 3, awe: 1 }),
      o("intimate", "Set the pin aside and leave her hair down", "*You take the pin from her fingers, set it on the desk, and run your hand through her loose hair.* Leave it down. Just for tonight.", "*Her breath catches under your hand, then she leans into it.* “Down is when I'm unarmed, my saint.” *A slow smile.* “...Yes. Just for tonight. I'll be unarmed with you.”", "Unarmed. I've never been unarmed in front of anyone. It's terrifying. I'd like to do it again tomorrow.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Su Qingxue */

const QINGXUE: CompanionMoment[] = [
  m(
    "qingxue_m01",
    0,
    "A Training Dummy, Frozen Solid",
    "*In the Martial Arena a crowd of outer disciples stands around a straw training dummy that is now a block of solid ice, glittering in the sun. Su Qingxue stands before it with her sword sheathed and her jaw set.* “It was an accident. My concentration lapsed. I am aware they need it for the afternoon session, Sect Master.” *A pause.* “I do not know how to undo it.”",
    [
      o("noble", "Tell the disciples to practise on it as it is", "Then the afternoon session will practise striking ice. Few of them will ever get the chance.", "*The disciples cheer and fall upon it.* *Qingxue watches, then glances at you, her expression a careful blank.* “You turned my mistake into a lesson. That is... a sound command decision.” *Her ears are pink.* “I will not lapse again.”", "He did not reprimand me. He made it useful. Azure Peak would have made me kneel on the ice.", { affection: 2, trust: 2 }),
      o("charm", "Admire the craftsmanship of the ice", "It's a very fine dummy now. Perfectly frozen. Not a crack in it.", "*She stiffens.* “It is not meant to be admired. It is a failure.” *She looks at it again despite herself.* “...The structure is very even, is it not. My third form. I did not know it could hold that well.”", "He praised my accident and now I am proud of it. That is not a correct emotion. I will think about it at length.", { affection: 3 }),
      o("villain", "Suggest she freeze the elders' tea next", "If you can do that by accident, I'd love to see what you do on purpose. The visiting elders take their tea hot.", "*She turns on you with ice in her voice.* “That is beneath you, Sect Master.” *Frost creeps, very slightly, over the rim of the nearest cup.* “...And it would require a great deal of precision. I will not do it.” *Another pause.* “I could, though.”", "He provoked me and I answered. That is twice this week. I am counting.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "qingxue_m02",
    0,
    "A Report on the Soup",
    "*In the Scripture Tower Su Qingxue sits over her weekly report to Azure Peak, brush poised. Her points are numbered down the page.* “Point one: the sect's defences are adequate. Point two: there is nothing to report on point two.” *She looks up.* “Sect Master. Point three. Your kitchens are cleaner than Azure Peak's. I cannot write that. It will sound like I have been bribed with soup.”",
    [
      o("noble", "Tell her to write the truth, whatever it sounds like", "Write the truth. If it sounds like soup, it sounds like soup.", "*She considers this as if you had handed her a sword manual.* “The truth.” *She writes, slowly.* “‘Point three. The kitchens are clean. The soup is adequate.’ ...It is better than adequate. I will not write that.”", "He asked me to write the truth even when it helps him only a little. A deceiver would ask for more.", { affection: 2, trust: 2 }),
      o("charm", "Offer to have a bowl sent up as further evidence", "Perhaps the inspector should taste it herself, for thoroughness. I'll have a bowl sent up.", "*She opens her mouth to refuse, then closes it.* “For thoroughness.” *She sets down her brush.* “Very well. One bowl. I will be objective.” *She is not objective. She asks for a second.*", "The soup was excellent. I wrote 'adequate'. I have lied in an official report. Over soup.", { affection: 3 }),
      o("villain", "Dictate a point four for her", "Point four: the Sect Master noticed you have rewritten this report three times.", "*Her brush freezes, and not as a figure of speech: a skin of ice closes over the bristles.* “That is not your concern.” *She chips the ice off with a thumbnail.* “...It is four times. And I will not be including point four.”", "He counts my drafts. He sees everything. I do not know whether that is a threat or a courtesy.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "qingxue_m03",
    0,
    "Dumplings, Executed in Form",
    "*The dining hall is folding dumplings for the winter feast. Su Qingxue stands at the end of the long table, staring at a round of dough as if it has insulted her sect.* “I have never done this. At Azure Peak, meals were provided.” *She folds one with the precision of a sword form. It falls apart.* “Again.” *It falls apart.* “...Sect Master. Do not laugh.”",
    [
      o("noble", "Show her the fold, slowly, the way you'd teach a stance", "Thumb here. Pinch, then turn. Like a wrist rotation, not a strike.", "*She watches your hands intently, then folds one perfectly.* “A wrist rotation.” *She makes twelve more in silence, each identical.* “That was clearly explained. Thank you.” *She lines them up in exact rows.*", "He taught me dumplings like a form. It is the first thing at this table I have done correctly.", { affection: 2, trust: 2 }),
      o("charm", "Fold a deliberately terrible one beside hers", "*You fold one that comes out lopsided and leaking.* There. Now yours isn't the worst on the table.", "*She stares at it.* “That is appalling.” *The corner of her mouth twitches, once.* “You did that on purpose. It is still appalling.” *She quietly takes it and refolds it properly.*", "He made a bad dumpling to keep me company. It was kind. It was also badly made. I fixed it.", { affection: 3 }),
      o("villain", "Tell her the cook is timing her failures", "The cook has been timing you with an incense stick. You're on your sixth attempt.", "*Her shoulders go rigid. She does not turn around.* “I am aware.” *Her next dumpling is flawless out of pure spite.* “I am not failing. I am calibrating. Tell him the stick may be extinguished.”", "I was being timed. Of course I was. And I folded it perfectly, out of spite. That should not have worked.", { affection: 1, awe: 1, trust: 1 }),
    ]
  ),
  m(
    "qingxue_m04",
    0,
    "Snow on the Pine Stair",
    "*A night's snow. On the long pine stair below the main hall Su Qingxue is sweeping, every stroke of the broom the same length, every step cleared to the stone.* “I do not require help, Sect Master. Snow is my element. It is only fitting that I clear it.” *She sweeps a step. Snow falls on it again.* “...It is very persistent.”",
    [
      o("noble", "Take a second broom and sweep from the top down", "*You take a broom from the shed and start from the top.* We'll meet in the middle.", "*She opens her mouth to object, then simply sweeps faster.* *You meet at the hundredth step.* “Eighty-one steps to your nineteen,” *she says, slightly out of breath.* “I won. Thank you for the assistance.”", "He did not take over. He met me in the middle. I won. He let me win? No. I did win. I think.", { affection: 2, trust: 1 }),
      o("charm", "Tell her the snow is clearly following her", "I think the snow is following you. It likes you.", "*She stops sweeping and looks up at the falling flakes with a frown.* “That is not how snow works.” *A flake lands on her eyelashes. She does not brush it off.* “...It is a pleasant thought. Inaccurate, but pleasant.”", "He said the snow likes me. That is absurd. I am going to think about it every winter for the rest of my life.", { affection: 3 }),
      o("villain", "Melt the whole stair clear with a breath of fire qi", "*You exhale, and a ripple of warm qi rolls down the stair. Every step steams dry.*", "*She stands with her broom raised, looking at the perfectly clear stair.* “You could have done that at the start.” *Coldly:* “You watched me sweep forty steps.” *A pause.* “...It was a good breath. Clean.”", "He let me sweep forty steps first. Was it a test? A courtesy? I will never know with him.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "qingxue_m05",
    35,
    "Confiscated Poetry",
    "*In a quiet corner of the Scripture Tower you come upon Su Qingxue reading a crumpled sheet of paper with fierce concentration. She shoves it under a sword manual the instant she sees you.* “Confiscated. A junior dropped it. It is... poetry. Romantic poetry. It is improper, and I was reviewing it to determine the extent of the impropriety.” *Her ears are scarlet.*",
    [
      o("noble", "Tell her to return it, gently, to its author", "Give it back to the junior. Someone wrote it with their whole heart.", "*She looks at the sheet under the manual while the lamp gutters twice.* “Yes. That is correct.” *Then, very quietly:* “The second verse was not bad. I will tell him that. Briefly. Without emotion.”", "He asked me to protect someone's foolish heart rather than punish it. Azure Peak would have burned the page.", { affection: 2, trust: 2 }),
      o("charm", "Ask what the extent of the impropriety was", "And? How improper was it? I'll need a full report. Numbered.", "*She glares at you.* “Point one: the metaphors were excessive. Point two: there was a line about moonlight on a sword that was...” *She stops.* “Point three: I am not continuing this report.”", "Moonlight on a sword. I memorised it. He knows I memorised it. This is a disaster.", { affection: 3 }),
      o("intimate", "Take the page and read the second verse aloud to her", "*You slide the page from under the manual and read the second verse aloud, quietly.*", "*She sits utterly still until you finish.* “That is… you read it better than he wrote it.” *She takes the page back with great care.* “That was very improper, Sect Master. Do not do it again.” *She does not look as though she means it.*", "Do not do it again. I said that. I lied. I lie so often now. He makes me lie about such small things.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "qingxue_m06",
    35,
    "A Cat on the Sword Rack",
    "*It is time for the afternoon session, and Su Qingxue is standing perfectly still in front of the weapon rack. A fat ginger cat is asleep across her sword, belly up.* “It has been there for an hour,” *she says, without moving.* “I cannot draw my sword without disturbing it. I cannot leave my sword unattended. I am therefore standing guard.”",
    [
      o("noble", "Lend her your own sword for the session", "*You unbuckle your blade and offer it.* Take mine. Let the cat keep yours warm.", "*She stares at the offered sword as if it were a vow.* “You would let me use your sword.” *She takes it with both hands, very carefully.* “I will return it unmarked. And I will... thank the cat.”", "His sword. In my hands. In front of the disciples. I will not think about what that means. I am thinking about it.", { affection: 3, trust: 2 }),
      o("charm", "Stand guard with her, at attention", "*You take position beside her, hands clasped behind your back.* Two guards, then. It's an important cat.", "*Disciples drift past and stare. She keeps her eyes front.* “You are making this ridiculous.” *The cat's tail twitches. Neither of you moves.* “...It is snoring. Do you hear it? It is a very small snore.”", "We guarded a cat for an hour. Neither of us moved. It was the most peaceful hour I have spent at Cloudpeak.", { affection: 3 }),
      o("intimate", "Lift the cat into her arms instead", "*You scoop the sleeping cat off the rack and settle it, warm and boneless, into her arms.*", "*She freezes. The cat purrs and kneads her collar. Something in her face breaks open, very quietly.* “I have never held one.” *She does not put it down.* “...The session can wait. Five minutes.”", "I have never held a cat. Six years old under a well-lid, and then swords. He knew. How did he know?", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "qingxue_m07",
    35,
    "A Hairpin Made of Ice",
    "*At the evening meal Su Qingxue's hair is held up by a pin of clear, perfect ice. It is slowly dripping down her neck.* “My jade pin broke in training. I made a replacement.” *A drop runs under her collar and she does not react.* “It is functional for approximately one more hour. Then I will make another. This is an efficient solution, Sect Master. Stop looking at it.”",
    [
      o("noble", "Give her a plain wooden hairpin from your sleeve", "*You take a plain wooden pin from your sleeve and set it beside her bowl.* Until the jade one is mended.", "*She looks at it, then at you, then removes the ice pin and slides the wooden one in its place in a single clean motion.* “Thank you.” *A pause.* “...I will have the jade one mended. Slowly.”", "Plain wood. He carried it in his sleeve. I will have the jade one mended very slowly indeed.", { affection: 3, trust: 1 }),
      o("charm", "Admire the ice pin until it melts", "I'll stop looking when it melts. Not before. It's beautiful.", "*She sets down her chopsticks.* “It is a practical object.” *The pin drips.* “...I spent forty minutes on the carving. There is a plum blossom on the end. You may look at that part.”", "He noticed the blossom. I carved it because no one would notice. He noticed.", { affection: 3 }),
      o("intimate", "Brush the drops from her neck with your sleeve", "*You lean over and catch the next drop with the edge of your sleeve before it reaches her collar.*", "*She goes completely rigid, eyes fixed on her bowl.* “That is... unnecessary.” *Another drop falls. She does not move away. Very quietly:* “There is another one. On the left.”", "On the left. I told him where. I told him where on purpose. The ice pin will be very inefficient from now on.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "qingxue_m08",
    60,
    "Tea, Prepared Without Error",
    "*In her quarters Su Qingxue has laid out a full tea service with military precision: cups aligned, water at the correct heat, jasmine leaves measured by weight.* “Sit, Sect Master. I have practised this eleven times. I wish to serve you tea correctly.” *She pours. Her hand trembles very slightly on the last cup, and she frowns at it as if it were a disobedient disciple.*",
    [
      o("noble", "Drink slowly and give her an honest critique", "*You drink slowly.* The water is perfect. The leaves steeped a breath too long. And it is the best tea I've had this year.", "*She nods, gravely.* “A breath too long. I will correct it.” *Then, quietly:* “You told me the flaw. Everyone else tells me it is perfect. Then I never know when it truly is.”", "He told me the flaw first, then the praise. Now I believe the praise. This is the correct order.", { affection: 3, trust: 2 }),
      o("charm", "Ask why she practised eleven times for you", "Eleven times. For one cup. For me?", "*She sets the pot down with a click.* “For accuracy.” *A silence long enough to hear the kettle tick.* “...For you. Do not make me repeat that. I said it once, which is sufficient.”", "I said it. Once. That is sufficient. My heart does not agree that it is sufficient.", { affection: 3, awe: 1 }),
      o("intimate", "Steady her trembling hand with yours", "*You lay your hand over hers on the pot, quietly, until the tremor stills.*", "*She looks down at your hand and does not pull away.* “It was trembling.” *Her voice is low.* “It does not tremble when I hold a sword. I do not understand why it trembles now.” *She lets you keep your hand there.*", "My hand is steady again. Because of his. I am a swordswoman. I should be ashamed. I am not.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "qingxue_m09",
    60,
    "One Umbrella, Two Points",
    "*A sudden downpour catches you both on the open bridge between the Scripture Tower and the main hall. Su Qingxue has an umbrella. She has one umbrella.* *She holds it out, stiffly.* “Point one: you are the Sect Master and should not be wet. Point two: it is a small umbrella.” *Rain drums on the silk.* “I have not yet arrived at point three.”",
    [
      o("noble", "Insist she keep it and walk beside her in the rain", "Keep it. I don't mind the rain. I'll walk beside you.", "*She walks with you in silence, umbrella over herself, glaring at the rain soaking you.* *Halfway across she gives up and tilts it over both of you.* “Point three: this is inefficient. I have amended my position.”", "He would have walked the whole bridge wet so I could stay dry. I could not let him. That is my point three.", { affection: 2, trust: 2 }),
      o("charm", "Suggest point three is standing very close", "Point three, then: we stand very close.", "*Her ears go scarlet.* “That is a conclusion, not a point.” *She steps in beside you nevertheless, shoulder against your arm.* “...It is a logical conclusion. I accept it.”", "A logical conclusion. That is the word I used. As if I had not been hoping for exactly that.", { affection: 3, awe: 1 }),
      o("intimate", "Take the umbrella and draw her in under your arm", "*You take the umbrella from her hand and draw her in against your side beneath it.*", "*She goes rigid, then, slowly, her hand comes up to rest against your chest.* “This is... inappropriate for a bridge.” *She does not step away.* “Walk slowly, Sect Master. The stones are slippery. That is the only reason.”", "The stones were not slippery. I said they were. He knew. He walked slowly anyway.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "qingxue_m10",
    60,
    "Three Questions Never Asked",
    "*Late at night on the arena steps, under a sky clear and hard with frost, Su Qingxue sits with her sword across her knees. She doesn't look at you when you sit down.* “I prepared nine questions for you once. You answered all of them.” *She turns the hilt in her hands.* “I have three more. I have never asked anyone these. I would like to ask them to you. You may refuse.”",
    [
      o("noble", "Tell her to ask, and promise honest answers", "Ask. I'll answer every one honestly, however long it takes.", "*She takes a breath.* “One. What do you dream of? Two. Are you ever lonely? Three...” *She stops, then shakes her head.* “I will save the third. For a night when I am braver.”", "I asked two. He answered both, honestly. The third question is about me. I will ask it when the ice is thinner.", { affection: 3, trust: 2 }),
      o("charm", "Offer to answer only if she answers them too", "I'll answer. But only if you answer them as well. Fair terms.", "*She almost smiles.* “That is reasonable.” *Long pause.* “I dream of snow without smoke in it. I am often lonely. And the third...” *She looks at you directly.* “The third answer is you. I will not explain that.”", "I said it. The third answer. I will not explain it because there is nothing left to explain.", { affection: 3, awe: 1 }),
      o("intimate", "Take her cold hand and wait, without pushing", "*You fold her cold hand inside yours and wait, without saying anything, as long as she needs.*", "*The frost on her sword slowly melts away to water.* *At last, very quietly:* “The third question was whether you would sit with me like this, if I asked.” *She does not let go.* “You answered before I asked.”", "He answered before I asked. I prepared for a duel. It was not a duel at all.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Shen Lian */

const SHENLIAN: CompanionMoment[] = [
  m(
    "shenlian_m01",
    0,
    "Hangover Cures, Graded",
    "*The morning after the harvest feast, Shen Lian has three steaming cups lined up on the Alchemy Hall bench and a very green outer disciple sitting on a stool in front of them.* “Cure one, cure two, cure three, child. He gets one each hour and I take notes.” *She glances at you.* “You look disgracefully healthy, little Sovereign. Pity. I could have used a second subject.”",
    [
      o("noble", "Ask her to write up the best one for the kitchens", "When you find the best one, write it down for the kitchens. Every disciple deserves a better morning after.", "*She regards you over her notes.* “Public health. How dull. How correct.” *She marks a cup.* “Fine. Number two wins on taste, number three on speed. They'll get three. Nobody deserves to enjoy a hangover.”", "He wanted the cure shared. Bamboo Sanctuary would have sold it. I keep forgetting not everyone's a merchant.", { affection: 2, trust: 2 }),
      o("charm", "Volunteer, with a straight face, to be subject two", "Pour me one of each. I'll be subject two. For science.", "*She narrows her eyes, then pours with relish.* “Healthy man, three hangover cures. You'll be thoroughly unwell.” *She watches you drink all three without flinching.* “...Medically interesting. Again.”", "He drank all three and didn't blink. His meridians must be absurd. I want to look at them. Clinically. Mostly.", { affection: 3 }),
      o("villain", "Suggest she test cure four on the noisiest elder", "There's a visiting elder who sang until the fourth watch. I'd like to see what cure four does to him.", "*Her smile goes slow and scandalous.* “Cure four is a laxative, child.” *She caps a bottle.* “I'll call it a 'restorative'. He'll thank me. In the end. From a distance.”", "He chose the target and I chose the dose. That's the most fun I've had since Bamboo Sanctuary threw me out.", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "shenlian_m02",
    0,
    "A Furnace in a Sulk",
    "*In the Alchemy Hall Shen Lian is lying on her back under the great bronze furnace, prodding at the vents with a brass rod and speaking to it the way one speaks to a moody lover.* “Come now. I fed you good charcoal. I polished you. And you go cold on me at the critical moment.” *She slides out, soot on her cheek.* “Little Sovereign. It likes men better. Bank it for me.”",
    [
      o("noble", "Bank the fire carefully and explain what you see", "*You crouch at the vents and adjust them one by one.* The left draw's choked with ash. It isn't sulking. It's suffocating.", "*She sits up, rubbing her cheek and spreading the soot.* “Suffocating. Huh.” *She peers in.* “You've got good hands for heat, child. Patient. Most men stoke too hard and too fast.”", "He found the real problem and didn't make a joke about it. A rare, useful man. I may keep him.", { affection: 2, trust: 2 }),
      o("charm", "Wipe the soot from her cheek before you start", "*You thumb the soot from her cheek before you kneel at the vents.* There. Now I can concentrate.", "*She lets you, one eyebrow climbing.* “Bold.” *She lies back down beside the furnace and watches you work.* “Keep going. You're doing wonders for its temperature. And mine. Strictly professionally.”", "He touched my face and called it concentration. Oh, I like him. I like him far too much for a furnace morning.", { affection: 3, awe: 1 }),
      o("villain", "Tell the furnace it will be melted for scrap if it sulks", "*You lay a hand on the bronze and say, pleasantly:* Burn properly, or I melt you into doorknobs.", "*The furnace roars into full heat a heartbeat later.* *Shen Lian stares at it, then at you.* “That was the ash shifting. Obviously.” *A pause.* “...Say it again. I want to see if it works twice.”", "The furnace obeyed him. Coincidence. It was coincidence. I've wandered twenty years and that's never once happened for me.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "shenlian_m03",
    0,
    "A Rare Herb Mistaken for a Weed",
    "*In the herb garden a trembling junior disciple holds out a limp clump of silver-veined leaves. Shen Lian looks at it for a long moment.* “That, child, was a forty-year Moonvein Orchid. It takes four decades to grow, and you weeded it.” *Her voice is perfectly calm, which is much worse than shouting.* “Sect Master. Help me decide whether to teach him or bury him under it.”",
    [
      o("noble", "Ask her to teach him so he never forgets", "Teach him. A boy who has killed one never forgets the next.", "*She sighs and takes the junior by the ear, not unkindly.* “Fine. Sit. You're going to draw this leaf a hundred times until you dream of it.” *She glances back.* “You're soft, little Sovereign. It's a good look on you.”", "He chose the lesson. I'd have chosen the lesson too, eventually. He just said it before my temper did.", { affection: 2, trust: 2 }),
      o("charm", "Ask whether forty years makes it about her age", "Forty years. So it was a mere child, by your standards.", "*Her mouth twitches despite herself.* “Careful. I was a physician before your grandfather cut his teeth, and I know where your liver is.” *She tucks the orchid into her sleeve.* “I'll dry it. Nothing goes to waste in my hall. Not even grief.”", "He teased me about my age to break my temper. It worked. I hate that it worked.", { affection: 3 }),
      o("villain", "Point out the roots are intact; the orchid will regrow", "*You crouch and lift the soil.* The root is still whole. Replant it. He'll tend it every day for forty years.", "*The junior goes grey at 'forty years'.* *Shen Lian looks at the root, then at you, a slow wicked smile.* “Every day. Rain or snow. Until he's my age.” *She pats his cheek.* “Congratulations, child. You're a gardener now.”", "A life sentence, sweetly offered. He's crueller than I am and nicer about it. I'm taking notes.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "shenlian_m04",
    0,
    "Clinic Day in the Village",
    "*In the village at the foot of the mountain Shen Lian has set up a table under the old locust tree, and there is a queue of farmers down the street. The headman is hovering, scandalised, while she listens to a woman's chest with her ear pressed to it.* “Little Sovereign. Excellent. Keep the headman away from me. He's lectured me twice on 'decent distance'. I need to hear her lungs, not his opinions.”",
    [
      o("noble", "Take the headman aside and ask about the harvest", "*You draw the headman aside with a warm hand on his shoulder.* Tell me about your harvest. In detail. Every field.", "*An hour later the queue is gone and the headman is still talking.* *Shen Lian packs her kit and walks past, murmuring:* “Seventeen patients. You kept him busy through all seventeen.” *She squeezes your arm.* “Thank you, child. I mean it.”", "He didn't argue with the old prude. He just made him useless. Gracefully. That's a skill they never taught at the Sanctuary.", { affection: 2, trust: 2 }),
      o("charm", "Join the queue and ask to be examined next", "*You stand at the end of the queue with your sleeve rolled up.* I'm next, physician. My chest has been troubling me.", "*She pulls you to the front and presses her ear to your chest with great ceremony, while the headman chokes.* “Hm. Strong. Slow. Deeply suspicious.” *She straightens.* “Prescription: come back tomorrow. Same time.”", "I listened to his heart in front of the whole village. The headman nearly fainted. Worth twenty years of exile.", { affection: 3, awe: 1 }),
      o("villain", "Inform the headman his own cough needs examining", "Headman, that cough of yours. The physician is free now. Shall I hold your arm?", "*He goes pale and backs away into his house.* *Shen Lian laughs, low and wicked, without looking up.* “He doesn't have a cough.” *She listens to the next patient.* “He does now. Every time he sees me. You've cursed him, child.”", "He weaponised my medicine against a prude. Gently. Without lying, quite. I'd marry that technique.", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "shenlian_m05",
    35,
    "Collecting Thunder Rain",
    "*A storm crashes over Cloudpeak. On the roof of the Alchemy Hall Shen Lian stands soaked to the skin among a dozen jade bowls, her emerald robes plastered to her, catching rain as lightning splits the sky.* “Lightning-touched rain! Only the first quarter-hour is any good!” *She waves a bowl at you.* “Get up here, child, and bring the big jar. You can lecture me about safety afterwards.”",
    [
      o("noble", "Climb up and hold the jar steady through the storm", "*You climb up and brace the great jar against the ridge tiles, steady as stone.*", "*She pours bowl after bowl in, laughing at the thunder.* *When it's done she sits on the wet tiles beside you, breathless.* “You didn't once tell me to get down.” *She leans her soaked shoulder against yours.* “Good boy.”", "He didn't call me reckless. He just held the jar. My master used to do exactly that. I'd forgotten.", { affection: 3, trust: 1 }),
      o("charm", "Tell her she looks like a storm spirit up there", "You look like the storm's own physician up here. Very fetching.", "*She pushes wet hair out of her face and grins.* “Fetching. Child, I am drenched and half-electrocuted.” *Lightning flashes.* “...Say it again. I'll take a compliment in this weather. They're so rare.”", "Fetching. In a lightning storm. At my age. I'm going to make him say it every storm from now on.", { affection: 3 }),
      o("intimate", "Shield her with your qi so the lightning can't reach her", "*You raise a thin veil of qi over her head, and the next bolt curves harmlessly away.* Keep collecting. I've got the sky.", "*She looks up at the shimmering veil, then at you, very still for a moment.* “Nobody's ever stood guard while I worked.” *Softly:* “Stay right there, little Sovereign. Close. Don't move.”", "He held off the sky for me. With one hand. I should be studying how. I'm only thinking about the warmth of it.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "shenlian_m06",
    35,
    "A Letter to the Grandmaster",
    "*You find Shen Lian alone in the east wing at dusk, a single candle beside an inkstone and a page of close writing. She doesn't hide it.* “The anniversary of my master's death. I write her every year. Tell her what I've been brewing, who I've insulted.” *She folds it.* “Then I burn it. She can't read anyway; she's dead.” *Dry, but her hand is not quite steady.*",
    [
      o("noble", "Ask what she'd want her master to know this year", "What do you want her to know this year?", "*She looks at the page.* “That I found a hall. A real one. With a furnace that likes me and a sect master who doesn't think I'm filthy.” *She holds it to the candle.* “That I'm not ashamed. Not any more. Mostly.”", "Not ashamed. I wrote that. I believe it a little more each year. This year, almost all the way.", { affection: 3, trust: 2 }),
      o("charm", "Ask to add a line of your own before she burns it", "May I add a line? I'd like to thank her for her student.", "*She stares at you, then pushes the brush across without a word.* *You write. She reads it. She has to look at the candle for a while.* “...She'd have liked you, child. She liked anyone who argued with the elders.”", "He thanked my master for me. On my letter. I'm going to burn it and smell the ink all night.", { affection: 3, awe: 1 }),
      o("intimate", "Hold her as the letter burns", "*When she lifts the page to the flame, you put an arm around her shoulders and watch it burn with her.*", "*She leans into you, all at once, as if something had given way.* *When it's ash she says, roughly:* “That's very improper, child.” *She doesn't move.* “Stay till the candle's done.”", "Twenty years I've burned these alone. He didn't say anything clever. Thank the heavens he didn't say anything clever.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "shenlian_m07",
    35,
    "Bedside Manner, Demonstrated",
    "*Six junior apothecaries sit in a semicircle in the Alchemy Hall, brushes ready. Shen Lian points to the empty cot in the middle of them.* “Today: bedside manner. How to calm a patient who's terrified, stubborn, or lying. I need a patient.” *She turns to you, smiling sweetly.* “Little Sovereign. Lie down. Remove your outer robe. You're about to be a very nervous man.”",
    [
      o("noble", "Lie down and play a terrified patient, honestly", "*You lie down and do your earnest best at a terrified patient.* Physician, I think I'm dying.", "*She sits on the edge of the cot and talks you down so gently and so well that two juniors forget to take notes.* *Afterwards, quietly:* “You played it straight for them. Thank you. They learned more from that than from a month of my lectures.”", "He let them laugh at him to teach them something. I've seen elders who'd rather die.", { affection: 2, trust: 2 }),
      o("charm", "Play a very stubborn patient who flirts with the physician", "*You lie back and raise an eyebrow.* I'm not sick. I only came to see the physician.", "*The juniors erupt. Shen Lian doesn't miss a beat.* “Classic case. Note the elevated pulse.” *She lays two fingers on your throat.* “Treatment for this condition, children, is regular check-ups. Very regular.”", "He flirted with me in front of my students, and I used it as teaching material. We're a dreadful pair.", { affection: 3, awe: 1 }),
      o("intimate", "Play a lying patient, and let her catch you out", "*You smile placidly.* I feel perfectly well, physician. Nothing troubles me at all.", "*She leans close, studies your eyes, and lays her palm flat over your heart.* “Liar,” *she says softly, for you more than them.* *Then, to the class:* “Note: the heart never lies. Even when the patient is very, very good at it.”", "I said 'liar' and meant 'I see you'. He knew. The juniors wrote down the wrong lesson entirely.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "shenlian_m08",
    60,
    "Two Breaths, One Small Furnace",
    "*Late in the east wing Shen Lian has set out a tiny furnace no bigger than a teapot and two cushions facing each other across it.* “A minor restorative, child. Nothing scandalous.” *She sits, folds her hands on her knees.* “But it wants two breaths. Exhale when I inhale. Slowly. It's how my master taught me, and you're the first person I've wanted to teach it to.”",
    [
      o("noble", "Match her breath with careful, respectful focus", "*You sit across from her and match her breath, slow and even, until the little furnace glows gold between you.*", "*When the pill rises, she lets out a long breath.* “Perfect.” *She doesn't reach for it.* “You took it seriously. Not as a joke, not as a seduction. As alchemy.” *Softly:* “Thank you for that.”", "He treated my master's art as an art. Not as something improper. I didn't know how much I needed that.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether the restorative is truly the point", "And is the restorative the point, physician? Or the breathing?", "*Her smile goes slow and dangerous.* “Child. At my age, everything is the point.” *She leans in over the furnace.* “Exhale. Now.”", "He asked the right question. I gave him the honest answer. My master would have laughed until she cried.", { affection: 3, awe: 1 }),
      o("intimate", "Lean in until your breaths mingle over the furnace", "*You lean in over the little furnace until her breath and yours meet in the warm air between you.*", "*The furnace flares bright. Shen Lian doesn't look at it.* “The pill's done,” *she murmurs.* “It's been done for a while.” *Neither of you leans back.*", "I've refined a hundred elixirs this way. None of them felt like this. Medically uninteresting. Personally devastating.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "shenlian_m09",
    60,
    "A Single Grey Hair",
    "*Shen Lian is at her mirror with a pair of silver tweezers, scowling at her reflection.* “One grey hair, child. One. A hundred and forty years without a single grey and now, here, in a sect full of nineteen-year-olds.” *She holds out the tweezers without turning.* “Pluck it. Before anyone sees. Before I think about it too much.”",
    [
      o("noble", "Tell her it's earned, and leave it where it is", "Leave it. You earned it. Every patient, every village, every exile.", "*She looks at you in the mirror for the time a pill takes to set.* “Earned.” *She sets the tweezers down.* “That's a very physician's thing to say. The body keeps an honest ledger.” *She tucks the hair behind her ear.* “...Fine. It stays.”", "He told me to keep the grey. The Sanctuary taught me to hide every mark that showed. He wants this one kept.", { affection: 3, trust: 2 }),
      o("charm", "Pluck it and swear it was a trick of the light", "*You pluck it and hold it up to the lamp.* Silver thread. Trick of the light. There was never anything there.", "*She snatches it and drops it out the window.* “Never anything there.” *She turns, eyes narrowed and warm.* “You'll say that every time, won't you. Even when I'm entirely white.”", "He'll lie for me until I'm white as snow. That's not medicine. That's devotion. I'll accept it.", { affection: 3, awe: 1 }),
      o("intimate", "Kiss the place where the grey hair grew", "*You set the tweezers aside, part her hair gently, and press your lips to the place where the grey strand grows.*", "*She closes her eyes in the mirror.* “That's not a treatment, little Sovereign.” *Her voice is low.* “...But I may need it every morning for a while. To be sure.”", "A century and more, and I never once feared getting old. Tonight I'm only afraid of not getting old with him.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "shenlian_m10",
    60,
    "Congee by the Gram",
    "*In the east wing kitchen Shen Lian is weighing rice on her apothecary scale, one grain at a time, while a pot of water steams.* “Supper, child. For you. Don't look so surprised.” *She tips the rice in with a flourish and checks the time on an incense stick.* “I've never cooked anything that wasn't medicine. If it's dreadful, lie to me. If it's good, tell me it's good, and don't add anything clinical.”",
    [
      o("noble", "Eat every bite and tell her the plain truth", "*You eat every spoonful.* It's a little thick. And it's the warmest meal I've had in a long time.", "*She folds her arms and looks away, very pleased.* “Thick. I'll adjust by two grams.” *Softly:* “You told me the truth and then the nice thing. That's how I talk to patients. I didn't know I liked it.”", "Two grams less rice. And a lifetime more of him at my table. That's the prescription.", { affection: 3, trust: 2 }),
      o("charm", "Declare it medically interesting", "*You take a spoonful and look thoughtful.* Hm. Medically interesting.", "*She points the ladle at you.* “Don't you dare.” *She bursts out laughing anyway.* “That's my line, you thief. Eat it all. Then I'll take your pulse to see if it was poison.”", "He stole my line and used it against me. I'm going to cook for him every week just to see what else he steals.", { affection: 3, awe: 1 }),
      o("intimate", "Feed her the first spoonful yourself", "*You blow on a spoonful and hold it to her lips.* The cook tastes first. Physician's rule.", "*She hesitates, then lets you feed it to her, eyes never leaving yours.* “Hm.” *She licks the spoon slowly.* “It's not bad. It's not bad at all.” *She takes the spoon back and feeds you the second.*", "We ate a whole pot of congee one spoon at a time. My master never wrote down a formula for this. I'll have to invent one.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Bai Ruoxi */

const RUOXI: CompanionMoment[] = [
  m(
    "ruoxi_m01",
    0,
    "Three Hundred Strokes",
    "*Midday, the shady side of the Martial Arena. Bai Ruoxi sits cross-legged with her glaive across her knees and a whetstone in her hand, counting under her breath.* “One hundred and twelve.” *She doesn't look up.* “Three hundred strokes. Then it is sharp. Do not talk until three hundred.” *Stroke.* “One hundred and thirteen.”",
    [
      o("noble", "Sit beside her in silence until she finishes", "*You sit down on the step beside her and wait, saying nothing.*", "*At three hundred she tests the edge on a hair and finally looks at you.* “You did not talk.” *A pause.* “Most people talk at two hundred. Nobody lasts.” *She sets the glaive down.* “Good.”", "He sat for one hundred and eighty-seven strokes without a word. That is discipline. Or he likes the sound. Either is acceptable.", { affection: 2, trust: 2 }),
      o("charm", "Fetch your own blade and sharpen it alongside her", "*You fetch your sword and a second stone, sit down and match her rhythm, stroke for stroke.*", "*She glances at your stone, then keeps counting, a little louder.* “Two hundred and nine. You are too fast. Two hundred and ten. Match me.” *By three hundred you are perfectly in time.* “...Acceptable. Same time tomorrow.”", "Same rhythm. Three hundred strokes. That is the most I have said to anyone this week without speaking.", { affection: 3 }),
      o("villain", "Count aloud, wrong, to throw her off", "One hundred and fifteen. One hundred and nineteen. One hundred and…", "*Her stone stops.* *She turns her head very slowly.* “You did that on purpose.” *She starts again, from one, glaring.* “One.” *Stroke.* “If you do it again, I will challenge you.” *She sounds like she hopes you will.*", "He tried to break my count. Nobody tries. Everyone is afraid. He is not afraid. Interesting.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "ruoxi_m02",
    0,
    "The Third Training Post",
    "*The sect steward is standing over the splintered stump of a training post, wringing his hands. Bai Ruoxi stands beside it with her glaive on her shoulder and no remorse whatsoever.* “Third post this month.” *She looks at you.* “He says it is too many. I say the posts are too weak.” *She points at the stump.* “Iron-oak. Next time. Or I train on the gate.”",
    [
      o("noble", "Approve iron-oak posts, and ask her to help set them", "Iron-oak, then. And you'll help sink them. Properly, so they last.", "*She nods once.* “Fair.” *She is at the woodshed before the steward finishes bowing.* *That evening there are four new posts, each sunk an arm's length deeper than needed.* “They will last a month. Maybe two.”", "He gave me what I asked and made me earn it. That is the correct way. Clan elders never understood.", { affection: 2, trust: 2 }),
      o("charm", "Ask her to show you how she broke it", "Before I decide, show me how you did it.", "*Something lights behind her eyes.* *She takes the next post in a single rising cut. It cracks clean through.* “Like that.” *The steward wails.* *She does not look sorry.* “You asked.”", "He asked to see the strike. Not to scold it. To see it. The clan elders only ever asked me to stop.", { affection: 3, awe: 1 }),
      o("villain", "Make her repay each broken post with a public spar", "Every post she breaks, she spars me once in front of the outer court. Let them watch.", "*The steward relaxes. Ruoxi does not.* “In front of everyone.” *Her jaw tightens.* “...Accepted.” *She looks at the remaining posts with suspicious calm.* “I will break fewer posts. Not because of you.”", "In front of everyone. He knows I hate losing in public. He knows exactly what will make me careful. Unsettling.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "ruoxi_m03",
    0,
    "Eating Like a Siege",
    "*In the dining hall a ring of outer disciples has gathered, at a respectful distance, to watch Bai Ruoxi eat. She is on her fourth bowl of rice. She eats like an army emptying a granary before the walls fall.* *She notices you.* “They stare.” *She doesn't stop.* “Food is fuel. Fast is efficient. Frostveil winters are long.”",
    [
      o("noble", "Sit with her and send the onlookers back to their meals", "*You sit opposite her and glance once at the crowd. They scatter.*", "*She watches them go and puts down her chopsticks for the first time.* “You did not have to.” *She plants her feet.* “...Thank you. Fifth bowl. Slower.” *She eats the fifth bowl at a nearly human pace.*", "He sent them away with a look. I could have done it with a glaive. His way breaks less furniture.", { affection: 2, trust: 2 }),
      o("charm", "Challenge her to a bowl-for-bowl race", "*You set down a bowl of your own.* First to six.", "*Her eyes narrow, delighted.* “Accepted.” *The hall erupts.* *You lose by half a bowl. She wipes her mouth and sits back.* “...One win. Finally.” *She is almost smiling.* “It counts.”", "I beat him at something. Eating. It counts. I am writing it on the wall.", { affection: 3, awe: 1 }),
      o("villain", "Tell the onlookers she's still hungry, and charge admission", "*You turn to the crowd.* Two coppers each to stay and watch. Proceeds to the arena fund.", "*There is a scramble of coins. Ruoxi stares at you, scandalised.* “You are selling me.” *Her eyes follow the coins into your palm, counting.* *She picks up her bowl again.* “...Fine. The arena needs iron-oak. Eat faster.” *She eats faster.*", "He sold my lunch to the outer court for iron-oak posts. I am angry. I am also impressed. That is annoying.", { affection: 1, awe: 2 }),
    ]
  ),
  m(
    "ruoxi_m04",
    0,
    "An Ambush in the Snow",
    "*First real snow. Somebody has thrown a snowball at Bai Ruoxi's back in the outer court. You arrive to find eight junior disciples pinned behind a woodpile under a relentless, perfectly aimed barrage.* *She lobs another without turning to you.* “They attacked first. Eight against one. I am winning.” *Thump.* “Nine against one if you join them. Choose.”",
    [
      o("noble", "Call a truce and teach both sides formation", "*You raise a hand.* Truce. Now. Both sides, regroup. I'll teach you all how to hold a line.", "*She lowers her arm, slowly.* “...Formation snowball.” *She considers the juniors with new interest.* “I take the left flank. They take the right.” *The battle resumes an hour later, much more organised and much louder.*", "He made the game into a drill and the juniors loved it. So did I. I will not admit that.", { affection: 2, trust: 2 }),
      o("charm", "Join her side and hold the flank", "*You scoop up snow and take the place at her shoulder.* Two against eight, then.", "*She glances at you, once, and the corner of her mouth moves.* “Left side is yours.” *Within a minute the juniors surrender in a heap of giggling snow.* *She lets out a breath.* “Clean victory. Good partner.”", "Good partner. I said that aloud. In front of juniors. Snow makes me careless.", { affection: 3, awe: 1 }),
      o("villain", "Join the juniors and lead the counterattack", "*You step behind the woodpile.* Eight against one is badly organised. Let me help.", "*Her eyes widen with something very close to joy.* “Finally.” *The battle that follows is legendary. She loses, buried to the waist.* *She glares up through the snow.* “Again. Tomorrow. Bring more juniors.”", "He took the enemy side. And led it well. And I lost. And I am grinning. What is wrong with me?", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "ruoxi_m05",
    35,
    "Bruised Knuckles",
    "*Behind the arena Bai Ruoxi is wrapping her own knuckles with her teeth and one hand. They are split and purple.* “Punched the iron-oak. Wanted to see.” *She tugs the bandage tight and it slips.* *Flatly:* “Do not send for the healer. I do not need the healer. Healers fuss.” *The bandage slips again.*",
    [
      o("noble", "Wrap them properly yourself, without fuss", "*You take the bandage from her and wrap her knuckles quickly and firmly, without a word of reproach.*", "*She watches your hands the whole time.* “You did not fuss.” *She flexes her fingers.* “Tight. Good. A fighter's wrap.” *A pause.* “Where did you learn it?” *She waits, but doesn't push.*", "He wrapped my hand like a soldier, not a nurse. I would let him do it again. That is a strange thing to know.", { affection: 2, trust: 2 }),
      o("charm", "Ask who won, her or the iron-oak", "And who won? You or the tree?", "*She looks at her knuckles, then at you, deadpan.* “The tree.” *She flexes the split knuckles, considering.* “For now.” *She holds out her hand for you to wrap it.* “Tomorrow I win.”", "He asked who won. Not why I did something stupid. He understands. That is either good or very bad for me.", { affection: 3 }),
      o("intimate", "Hold her bruised hand a moment before you wrap it", "*You take her hand gently, turn it over, and hold it a moment in both of yours before you wrap it.*", "*She stiffens, then doesn't pull away.* “...You are holding it.” *She stares at the wall.* “That is not a technique.” *She doesn't take it back until the bandage is on.*", "Not a technique. I said that. It felt like one. A very effective one. I have no counter.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "ruoxi_m06",
    35,
    "Counting Stars at Midnight",
    "*Past midnight you find Bai Ruoxi lying flat on her back in the middle of the empty Martial Arena, glaive beside her, staring straight up.* “Cannot sleep.” *She doesn't sit up.* “Counting stars. Four hundred and six.” *A pause.* “In Frostveil the sky is closer. More stars. Easier to count. Here they are scattered. Undisciplined.”",
    [
      o("noble", "Lie down and count with her", "*You lie down on the cold flagstones beside her.* Four hundred and seven. That bright one over the pines.", "*She turns her head and looks at you for the time it takes to read a rival’s guard.* “Four hundred and eight.” *They go on, together, until somewhere past six hundred her voice gets slower.* *She falls asleep before you, mid-number.*", "I fell asleep. In the arena. Next to him. I lost count. I have never lost count.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether she misses the closer sky", "Do you miss it? The closer sky?", "*She counts three more stars before she answers.* “Yes.” *Another pause.* “Not the clan. Not the elders. The sky.” *She points.* “That one. Frostveil calls it the Lone Blade. It is here too. So I am not entirely far away.”", "I told him about the Lone Blade. Nobody in the south knows its name. Now someone does.", { affection: 3, trust: 1 }),
      o("intimate", "Draw her head onto your arm as a pillow", "*You lie down beside her and slip your arm under her head, pillowing it against the cold stone.*", "*She goes rigid. Then, one breath at a time, she relaxes.* “Unnecessary.” *She doesn't move away.* *Very quietly:* “...Four hundred and nine. Keep still. I am counting.”", "I counted to nine hundred with my head on his arm. I was not counting stars by the end.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "ruoxi_m07",
    35,
    "A Very Small Student",
    "*A tiny outer disciple, perhaps ten years old, is standing in front of Bai Ruoxi in the arena, gripping a wooden practice glaive taller than she is.* “Teach me,” *the child says.* *Ruoxi looks at her, then at you, deeply uncertain for the first time since you've known her.* “She has asked nine times. I do not teach. I fight.” *A pause.* “...What do I do.”",
    [
      o("noble", "Tell her to teach exactly what she was taught", "Teach her what you were taught at that age. The first stance. Nothing else.", "*She stares at the child, then kneels to her height and corrects her feet with surprising patience.* “Wider. No. Wider. Good.” *Afterwards, to you:* “She held it four breaths. I held it three. At her age.”", "I taught. One stance. She held it longer than I did. I was proud. I did not know I could be proud of someone else.", { affection: 2, trust: 2 }),
      o("charm", "Suggest the child spar you while Ruoxi coaches", "Let her fight me. You coach from the side. Tell her what to do.", "*Ruoxi crouches at the edge of the arena, barking short commands.* “Left. Low. Now!” *The child taps your knee with the practice glaive, and you go down theatrically.* *Ruoxi stands, arms folded, looking almost happy.* “...One win. Hers.”", "She beat him. With my orders. Even though he let her. I did not mind that he let her. That is new.", { affection: 3, awe: 1 }),
      o("intimate", "Watch her teach, and tell her afterwards she's gentle", "*You watch the whole lesson in silence, and afterwards say quietly:* You're gentle with her. I didn't know you could be.", "*She turns away sharply.* “I am not gentle.” *A pause.* “She is small. Small things break.” *Lower:* “...Do not tell anyone. It is not a reputation I want.”", "He saw me be gentle. He will not tell anyone. I am going to be gentle more. Only where he can see.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "ruoxi_m08",
    60,
    "A Frostveil Braid",
    "*After a hard spar Bai Ruoxi sits on the arena steps, her braid half undone and hanging in a tangle over one shoulder. She tugs at it with sweaty fingers and gives up.* “Cannot do it myself. In Frostveil the braid is done by someone who has fought beside you.” *She doesn't look at you.* “Three strands. Over, under. Tight. Can you.”",
    [
      o("noble", "Braid it carefully, three strands, tight", "*You kneel on the step behind her and braid it carefully, tight and even, the way she described.*", "*She reaches back and runs her fingers down the finished braid.* “Tight. Even.” *Very quietly:* “The last braid I had, I did myself, badly, the morning they threw me out. Four years.” *She stands abruptly.* “Spar. Now. Before I say anything else.”", "Four years. He did it right the first time. I will not cry in an arena. I will win instead.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether you've fought beside her enough to qualify", "Have I fought beside you enough? By Frostveil law?", "*She turns her head, just slightly.* “You fight against me. Every morning.” *Her fingers find the loose end of her hair and twist it once.* “...That counts. More, maybe.” *She turns back and waits.* “Three strands. Do not make it loose.”", "Against counts more. I said that. I meant it. I have never met an opponent I wanted to braid my hair.", { affection: 3, awe: 1 }),
      o("intimate", "Take your time, fingers slow through her hair", "*You loosen the tangle slowly, working your fingers through her hair from root to tip before you begin to braid.*", "*Her shoulders drop, one breath at a time.* “That is not part of the braid.” *She doesn't move away.* *Lower:* “...Continue. I will tell you when to stop.” *She never does.*", "I said I would tell him when to stop. I did not. I am supposed to be the one who never yields.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "ruoxi_m09",
    60,
    "A Compliment, Prepared",
    "*Bai Ruoxi is waiting for you at the arena gate at dawn, which is normal, without her glaive, which isn't.* *She stands at attention and speaks as though reciting a technique.* “I have prepared something. Seven days. Do not interrupt.” *A breath.* “Your stance is the best I have ever seen. Better than the masters in my clan's hall. Better than mine.” *Silence.* “...That was a compliment. It is done. Draw.”",
    [
      o("noble", "Thank her gravely, as one master to another", "*You bow, as one master to another.* Thank you. Coming from you, that's worth more than any title.", "*She stares at you, then nods once, sharply.* “Yes. It is.” *She picks up her glaive from behind the gate.* “Now draw. I am not done improving mine.”", "He bowed to me. Master to master. I will remember the angle of it for the rest of my life.", { affection: 3, trust: 2 }),
      o("charm", "Ask for an encore, since you missed the beginning", "I'm sorry, I missed the first part. Could you repeat it?", "*She goes red to the ears, then very slowly narrows her eyes.* “You heard it.” *She turns away.* “No repeats. One compliment per year. You have had this year's.” *She is very obviously already working on next year's.*", "He teased me. About my compliment. I am furious. I will write a better one. In six months, not a year.", { affection: 3, awe: 1 }),
      o("intimate", "Return one of your own, just as blunt", "Then here's mine. You're the only opponent I look forward to. Every morning.", "*She stands perfectly still, as if struck.* “...That was a counter.” *Her voice is very quiet.* “Good counter.” *She steps close, closer than in any spar, and rests her forehead briefly against your shoulder.* “Draw.”", "He countered. It landed. It is still landing. I lost that exchange completely.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "ruoxi_m10",
    60,
    "The Warm Side of the Fire",
    "*A bitter night. In the small guard room off the arena Bai Ruoxi has lit a fire and is sitting on the cold side of it, by the door, with a cup of hot wine.* *She nods you to the other side.* “Frostveil custom. The warm side goes to the one you would want guarding your back.” *She drinks.* “It is yours. Sit. Do not argue. It is not sentiment. It is tradition.”",
    [
      o("noble", "Sit where she offers, and pour her a fresh cup", "*You sit on the warm side and pour her a fresh cup of wine.* Then I'll guard yours. Tonight and after.", "*She takes the cup and looks at the fire for a duellist’s count of ten.* “Tonight and after.” *She nods slowly.* “...Accepted.” *She drinks. She does not say anything else, and the silence is warm.*", "Tonight and after. Two words more than I asked for. Good words. I will keep them.", { affection: 3, trust: 2 }),
      o("charm", "Insist the custom has a clause for sharing", "Surely Frostveil has a clause for when both sides want the warm seat.", "*She frowns.* “There is no such clause.” *She sips her wine to buy time. It does not buy enough.* “...There is. For married couples.” *She drinks too quickly and coughs.* “That is not relevant. Sit.”", "Married couples. I said that aloud. In a guard room. I will never live it down. He will never let me.", { affection: 3, awe: 1 }),
      o("intimate", "Pull her over to sit on the warm side with you", "*You take her wrist and draw her round the fire to sit beside you on the warm side.*", "*She resists for half a breath, then lets herself be pulled.* *Her shoulder settles against yours.* “That is not the custom.” *She leans in, very slightly.* “...Your custom is better. I yield. This once.”", "I yield. I have never said that to anyone. Not on the road south. Not ever. It was easy.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Gu Qingcheng */

const QINGCHENG: CompanionMoment[] = [
  m(
    "qingcheng_m01",
    0,
    "An Audit of the Kitchen",
    "*Gu Qingcheng is sitting in the gate kitchen on the only clean stool, a thin account book open on her knee, while the cook sweats beside the stove.* “Sect Master. A small matter. Over the last forty days, the kitchen has received one hundred and twenty more eggs than it has cooked.” *She turns a page with one fingernail.* “Three a day. Consistent. Almost admirable. How would you like the debt settled?”",
    [
      o("noble", "Ask the cook why before ruling on anything", "Before any ruling, I'd like to hear why.", "*The cook stammers: a sick mother in the village, three eggs a day for her broth.* *Qingcheng closes the book.* “A legitimate expense, falsely recorded.” *To the cook:* “Write it as 'charity' from now on. And tell me next time. I don't like surprises in my columns.”", "He asked for the reason before the punishment. Expensive habit. Excellent for loyalty. I'll note it.", { affection: 2, trust: 2 }),
      o("charm", "Compliment her for counting eggs at all", "You audited the eggs. Forty days of eggs. I'm genuinely impressed.", "*The faintest smile.* “Everything is a ledger, Sect Master. Eggs are only the most honest kind.” *She tilts the book toward you.* “Look. The cook's handwriting gets nervous on the third egg. That's how I knew.”", "He was impressed by my method rather than my findings. Men usually only care about the money. I like him.", { affection: 3 }),
      o("villain", "Let the cook keep the eggs, and keep the debt on file", "Let him keep taking them. Keep the record. A man who owes you quietly is more useful than one who's paid.", "*She looks up at you with real, delighted respect.* “Collateral.” *She writes something in red in the margin.* “Sect Master, you understand interest. I wasn't sure you would.”", "He'd rather own the cook than punish him. That is exactly how the Upper Court ran. He runs it with a gentler face.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "qingcheng_m02",
    0,
    "Three Hands, One Letter",
    "*In her lantern wing Qingcheng sits with three brushes laid out, writing the same short line three times on three slips of paper. Each in a completely different hand: a clerk's, an old scholar's, a young girl's.* “Practice, Sect Master. Nine years copying another man's ledgers. If I let my wrist forget, I lose my most valuable asset.” *She holds them up.* “Which one is mine?”",
    [
      o("noble", "Admit honestly that you can't tell", "None of them. Or all of them. I honestly can't tell.", "*She seems pleased by the honesty more than the compliment.* “Good. Neither could the Patriarch.” *She folds the slips into a lantern and burns them.* “My own hand I keep for very few letters. You'll know one when you see it.”", "He didn't pretend to know. Liars always pick one. He'll receive one of my real letters someday. I've decided.", { affection: 2, trust: 2 }),
      o("charm", "Pick the young girl's hand, and say why", "That one. The young girl's. It's the only one that's trying not to be noticed.", "*Her brush stops.* *She rests her chin on one knuckle and lets the moment appreciate.* “That's the hand I wrote in at fourteen.” *She folds it away, carefully, and doesn't burn it.* “You read people uncomfortably well, Sect Master.”", "Fourteen. He found the girl I was, under three disguises. I'll have to charge him for that.", { affection: 3, awe: 1 }),
      o("villain", "Write a fourth slip in her own hand to show you can", "*You take a brush and write the same line in a fourth hand: hers.*", "*She looks at it. Then at you. Then she laughs, softly and genuinely.* “That's mine. That's exactly mine.” *She slips it into her sleeve.* “I'll keep this as a receipt. Never do that on any document I sign.”", "He forged me after one look. I should be alarmed. I'm the most interested I've been in a decade.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "qingcheng_m03",
    0,
    "A Gift That Wasn't",
    "*A lacquered box sits open on Qingcheng's desk: a jade comb, a bolt of cloud-silk and a small sealed letter. She is weighing the comb on a tiny scale.* “From a salt merchant in the Metropolis, Sect Master. He calls it a gift. It is, in fact, an opening offer.” *She sets the comb down.* “Thirty taels of jade, sixty of silk. He wants something worth five hundred. I'm trying to decide what he thinks we have.”",
    [
      o("noble", "Return it all with a polite note and no promises", "Send it all back, with thanks. If he wants something, he can ask plainly.", "*She considers, then nods.* “Return a gift unopened, and you're proud. Return it opened, with thanks, and you're expensive.” *She reseals the box.* “He'll come in person within the month. That's the correct answer, Sect Master.”", "He chose dignity, and dignity raised our price. I could not have negotiated it better. I'll stop trying to teach him.", { affection: 2, trust: 2 }),
      o("charm", "Suggest she keep the comb; it suits her", "Return the silk and the letter. Keep the comb. It suits you better than it would suit his wife.", "*She lifts an eyebrow and slides the comb into her hair without a mirror.* “Accepting a token creates an obligation, Sect Master.” *A cool smile.* “...I'll consider it an obligation to you, then, not to him.”", "He gave me another man's bribe as if it were his own gift. I accepted. We both know whose debt it is now.", { affection: 3 }),
      o("villain", "Read the letter's seal and name what he wants", "The seal on the letter is pressed off-centre. He's nervous. He wants the salt road through our valley, and he's afraid someone else has asked first.", "*She looks at the seal, then at you, eyes narrowing in pure professional appreciation.* “Off-centre.” *She writes a figure in her ledger.* “Then we double the price. Thank you, Sect Master. That's the most profitable thing anyone's said to me this week.”", "He read a merchant from the angle of a seal. I've trained spies for years who couldn't. Collateral noted.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "qingcheng_m04",
    0,
    "The Abacus Hour",
    "*In the outer court, six young disciples sit cross-legged in a row, each with a battered abacus, while Gu Qingcheng walks behind them like a general reviewing troops.* “If the grain costs nine and you are offered eight, you are being cheated. If you are offered eleven, you are being bribed. Both require a response.” *A child's beads clatter.* *She doesn't turn around.* “Wrong, little one. Again.”",
    [
      o("noble", "Sit in the row and take the lesson with them", "*You fold yourself down at the end of the row and pick up a spare abacus.*", "*The children gape. Qingcheng doesn't miss a beat.* “Our final student. A late enrolment.” *She sets you a sum. You answer.* “Correct. Though slower than the girl on the end.” *The girl on the end glows for a week.*", "He sat with the children and let one of them beat him. That girl will remember it her whole life. So will I.", { affection: 2, trust: 2 }),
      o("charm", "Ask what the correct response to a bribe is", "And the correct response to being offered eleven?", "*She turns, and the smile is slow and dangerous.* “Count it. Accept nothing. Remember everything.” *She looks at the children.* “Then, one day, collect.” *Six small faces nod gravely.*", "He asked the question I wanted asked in front of them. He's good at feeding me lines. We'd make a fine act.", { affection: 3 }),
      o("villain", "Offer each child a copper for catching her in an error", "A copper to any child who catches Lady Gu in a mistake. Today only.", "*Six abacuses go silent. Six pairs of eyes fix on her with predatory attention.* *She looks at you with cool, amused fury.* “That's sabotage, Sect Master.” *She doesn't make a single mistake all afternoon. She is visibly enjoying it.*", "He set six hungry children on me with a bounty. I didn't slip once. He knew I wouldn't. He wanted them to see that.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "qingcheng_m05",
    35,
    "A Scent, Appraised",
    "*After a visiting lady leaves the guest hall, Qingcheng stands where she stood and breathes in delicately.* “Southern rose oil cut with cheap camphor. Eight taels a bottle, sold as forty.” *She turns to you.* “She's being cheated by her perfumer and doesn't know it. I find that tells you most of what you need to know about a person.” *She tilts her head.* “What do I wear, Sect Master? You've had weeks to notice.”",
    [
      o("noble", "Admit you don't know the name, but describe it", "I don't know the name. Something like rain on cedar, and old paper. It's always there before you are.", "*She is quiet for a breath.* “Rain on cedar. That's the base note. The paper is me, I'm afraid; ink doesn't wash out.” *A small smile.* “You noticed the part I didn't pay for. That's worth more.”", "The part I didn't pay for. He noticed me, not the bottle. That's a terrible thing to do to a negotiator.", { affection: 3, trust: 1 }),
      o("charm", "Name it, and its price, exactly", "Blackwood resin and white plum. From a single shop in the Metropolis. And you pay too much, deliberately.", "*Her eyes widen by a hair, which on her is a gasp.* “I pay too much so that he never sells it to anyone else.” *She steps closer.* “You've been paying attention. I'd like to know how much it cost you.”", "He knew the shop. He's been studying me as I study everyone. That's either a courtship or an audit. I hope it's both.", { affection: 3, awe: 1 }),
      o("intimate", "Step close, as if to check, and take your time", "*You step close, closer than courtesy, and take your time breathing in.* I'll need a moment to be certain.", "*She doesn't move back an inch.* “Take as long as you need, Sect Master.” *Her voice drops.* “I'm told thoroughness is a virtue. I'll be expecting a full report.”", "He came close enough to count my heartbeat. I've let kings stand further off. I'll raise his allowance.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "qingcheng_m06",
    35,
    "Copying by Lamplight",
    "*Past the third watch, a single lamp burns in Qingcheng's wing. She is copying, in exquisite tiny script, a kitchen recipe book she borrowed from the cook.* *She doesn't look up.* “I can't sleep unless I've copied something. Nine years of lamplight; the habit stayed when the ledgers didn't.” *A dry smile.* “Tonight it's braised pork. I'm told it's very important to the cook.”",
    [
      o("noble", "Bring a second lamp and read beside her", "*You bring a second lamp, sit across from her with a book of your own, and read without a word.*", "*After an hour she sets down her brush.* “You didn't try to stop me.” *She studies you.* “Everyone tries to stop me. As if I could be fixed.” *She picks up her brush again.* “Stay. It's easier to copy with company.”", "He didn't try to cure the habit. He just kept it company. I may finally sleep before dawn tonight.", { affection: 3, trust: 2 }),
      o("charm", "Ask her to copy something of yours instead", "If you must copy something, copy something of mine. I'll write it now.", "*She sets down the recipe and holds out a fresh page.* “Dictate, then.” *You dictate a short poem. She copies it in her own true hand and doesn't give it back.* “Mine. You can write another.”", "He gave me something to copy that wasn't a debt or a crime. It's the first page I've wanted to keep.", { affection: 3, awe: 1 }),
      o("intimate", "Take the brush gently from her hand", "*You reach across and take the brush from her fingers, very gently, and set it on the rest.* Enough copying. Come and rest.", "*She looks at her empty hand as though it belonged to someone else.* “You're taking my brush.” *Her fingers close on nothing, out of nine years' habit.* “...Very well. On one condition.” *She doesn't name it. She simply leaves the lamp burning and follows you.*", "He took the brush and I let him. Nine years and nobody ever took the brush. I didn't know it could be put down.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "qingcheng_m07",
    35,
    "One Cup, With Interest",
    "*Qingcheng intercepts you on the gallery with a jug of amber wine and a slip of paper.* “A debt, Sect Master. Thirty-one days ago you wagered me a cup of wine that the rain would stop before noon. It did not.” *She lays the slip on the rail.* “One cup. Compounded daily at a modest rate.” *She has done the arithmetic.* “You now owe me nine cups. I've come to collect.”",
    [
      o("noble", "Pay in full, cup by cup, without haggling", "*You take the jug and pour the first cup.* Nine cups. Let's start.", "*By the sixth she is laughing more than she has in a month.* “You didn't haggle. Not once.” *She pushes the seventh back toward you.* “Forgiven. The rest of the debt. Consider it an investment in your character.”", "He paid without haggling and I forgave the rest. That is not how I do business. Apparently it's how I do him.", { affection: 3, trust: 1 }),
      o("charm", "Dispute the interest rate with mock outrage", "Compounded daily? That's usury. I demand to see the contract.", "*She produces one, signed by you, thirty-one days ago, in perfect forgery of your hand.* “Article nine.” *Her smile is pure silk.* “You should always read what you sign, Sect Master.” *She pours the first cup herself.*", "He disputed. I produced the contract. He laughed. Most men would have been angry. He was proud of me.", { affection: 3, awe: 1 }),
      o("intimate", "Offer to pay the whole debt another way", "Nine cups is a great deal of wine. Perhaps we could settle on different terms.", "*She sets the jug down very slowly.* “Name them.” *She waits, perfectly still, eyes on yours.* “...No. Don't name them here. Bring the terms to my wing tonight. I'll draw up the paperwork.”", "Different terms. He said it so calmly. I'm going to draft that contract for an hour and burn every version.", { affection: 3, awe: 1 }),
    ]
  ),
  m(
    "qingcheng_m08",
    60,
    "Terms for a Free Day",
    "*You come into your study at dawn to find Qingcheng already there, dressed for court, sitting in your chair with a single sheet of paper and a brush.* “No audiences today, Sect Master. I've rearranged everything. You owe me a free day.” *She reads aloud.* “Article one: breakfast, here. Article two: no ledgers, including mine. Article three...” *She pauses.* “Article three is blank. I thought you might like to propose something.”",
    [
      o("noble", "Sign without reading further, and smile", "*You take the brush and sign at the bottom without reading another word.*", "*She looks at the signature for a whole column of figures.* “You signed without reading.” *She folds the page and tucks it away.* “Never do that with anyone else.” *Softer:* “...With me, I'll allow it.”", "He trusts me with a blank article. In the Citadel a blank article was how you lost a province. He signed one for breakfast.", { affection: 3, trust: 2 }),
      o("charm", "Propose article three: she leaves her hair down all day", "Article three: you leave your hair down all day. Even if someone calls.", "*She touches her perfect, pinned hair, then begins removing pins one by one, without hurry.* “That's a significant concession.” *She sets the last pin aside.* “I'll require something equally significant in exchange. I'll think of it at breakfast.”", "Hair down all day. It's absurd. I've already taken the pins out. I'm a terrible negotiator with him.", { affection: 3, awe: 1 }),
      o("intimate", "Draw her out of your chair and say the article can wait", "*You take the paper from her hand, set it aside and draw her up out of your chair and into your arms.* Article three can wait. Breakfast can wait.", "*She lets herself be pulled, laughing low.* “That's a breach of article one.” *Her fingers curl in your collar.* “...I'll waive it. Just this once. I'll note it in the margin.”", "I waived a clause. For him. I'll waive every one he asks. I've never wanted to lose a negotiation before.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "qingcheng_m09",
    60,
    "A Ledger With One Blank Price",
    "*In her lantern wing Qingcheng opens a small ledger bound in plain grey silk, not red. She lays it before you without explanation.* *Every page is a list of things she owns, has owned, or has been offered, each with its price.* *On the last page there is a single line: ‘The Sect Master.’ The price column is empty.* “I've tried for months,” *she says quietly.* “I can't value it. I've never failed to value anything.”",
    [
      o("noble", "Tell her some things aren't meant to be priced", "Leave it blank. Some things aren't meant to have a price. That's how you know they're real.", "*She looks at the empty column for the time it takes a contract to dry.* “Everything has a price. I've built my life on it.” *She closes the book.* “...Nearly everything. I'll make an exception. Just one. Don't tell anyone.”", "One exception. After thirty-four years. He's the only thing in my ledgers I won't ever sell.", { affection: 3, trust: 2 }),
      o("charm", "Write a price yourself: one cup of wine a night", "*You take her brush and write in the price column: ‘One cup of amber wine, nightly.’*", "*She stares at it, then begins, softly, to laugh.* “That's absurdly undervalued.” *She doesn't strike it out.* “...I'll take it. I'll hold you to it for the rest of your life. With interest.”", "One cup a night. The worst deal in the history of the Jade Metropolis. I've never been happier with a contract.", { affection: 3, awe: 1 }),
      o("intimate", "Write her name beside yours, on the same line", "*You take the brush and write her name on the same line as yours, and leave the price blank for both.*", "*She weighs you as she weighs a secret: by the ounce.* *Then she reaches out and touches the two names with one fingertip, very lightly.* “A joint account.” *Her voice isn't quite steady.* “...I accept those terms. I accept them entirely.”", "A joint account with no price. The Upper Court would call it bad accounting. I call it the only thing I'll never audit.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "qingcheng_m10",
    60,
    "Unpicking the Phoenix Sleeves",
    "*Qingcheng sits by the window with her old phoenix-embroidered court robe across her lap and a small silver knife, carefully unpicking the hidden pockets sewn inside each sleeve.* “I walked out of the Citadel with these full,” *she says, without looking up.* “I've sewn something into every sleeve I've worn since. Just in case I need to leave in a hurry.” *A stitch parts.* “I'm finding I don't need them any more.”",
    [
      o("noble", "Sit with her and help her unpick the stitches", "*You sit beside her, take the other sleeve, and begin unpicking it as carefully as she does.*", "*They work in silence until both sleeves are empty.* *She holds the robe up to the light.* “Just a robe now.” *She folds it, very neatly.* “Thank you for not asking what used to be in them.”", "He didn't ask. He just helped. The last of the Citadel left my sleeves tonight, and he was unpicking the other one when it went.", { affection: 3, trust: 2 }),
      o("charm", "Offer her a new robe with one honest pocket", "Then I owe you a new robe. With one pocket. For love letters only.", "*She lowers the knife and gives you a long, measuring look.* “One pocket. Love letters only.” *A slow smile.* “You'll need to write a great many to make it worth the tailor.”", "One pocket for letters. He's already writing the first, I can see it in his face. I'll keep every one.", { affection: 3, awe: 1 }),
      o("intimate", "Take her hand and say she never needs to run again", "*You take the silver knife from her, set it down, and lace your fingers through hers.* You'll never need to leave in a hurry again. Not from me.", "*She looks at your joined hands for three beads of the abacus.* “That's not a promise anyone can make.” *Her grip tightens.* “...You made it anyway. I'll hold you to it. I've never held anyone to anything I wanted this much.”", "Never again. I've heard men swear a thousand things. This is the first oath I've wanted to be collateral for.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Lu Chen */

const LUCHEN: CompanionMoment[] = [
  m(
    "luchen_m01",
    0,
    "An Apology to a Goose",
    "*By the kitchen pond Lu Chen is bowing deeply to a large white goose, which is hissing at him with its wings spread.* “Honoured goose! I saluted you last week without a proper introduction! It was rude!” *The goose lunges. He holds his bow.* “Big Brother! It won't accept my apology! Master always said a sincere apology always works! Master never met this goose!”",
    [
      o("noble", "Bow beside him and apologise on his behalf too", "*You bow beside him, gravely.* My junior brother is sincere. Please accept his apology.", "*The goose stares at you both, then, astonishingly, waddles off.* *Lu Chen straightens, glowing.* “It worked! It accepted! Big Brother, you have a way with geese!” *He is going to tell everyone.*", "Big Brother bowed to a goose with me. Without laughing. Master would have liked him so much.", { affection: 2, trust: 2 }),
      o("charm", "Offer the goose a handful of grain as a peace gift", "Try a gift. Apologies go down better with grain.", "*He scatters a handful. The goose eats it all, then bites him on the ankle anyway.* “OW! Big Brother, it took the gift AND the bite!” *He hops in a circle, laughing.* “That's a very good negotiator!”", "It ate the grain and bit me. Big Brother laughed so hard he had to sit down. It was worth the ankle.", { affection: 3 }),
      o("villain", "Inform the goose it is on the menu for the winter feast", "*You look at the goose, pleasantly.* Winter feast is in a month. Behave.", "*The goose snaps its wings shut and retreats with great dignity.* *Lu Chen stares at you in awe.* “Big Brother! You threatened a goose! It understood!” *A pause.* “...We're not actually eating it, are we? It has a strong spirit.”", "Big Brother can scare a goose with one look. I need to learn that. For bandits. Not geese.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "luchen_m02",
    0,
    "A Mountain of Firewood",
    "*Beside the woodshed stands a pile of split logs taller than the gate. Lu Chen, shirtless and steaming in the cold, is still chopping.* “Big Brother! I had extra energy! So I did the sect's wood for the winter! Then I did the village's! Then I thought, the next village probably needs some too!” *He wipes his brow and beams.* “Master always said idle hands make a weak heart!”",
    [
      o("noble", "Organise disciples to carry it down to the villages", "Then let's finish the job properly. I'll have the juniors carry it down. You lead them.", "*His face lights up.* “Lead them? Me? Yes, Big Brother!” *By sundown three villages have firewood and twenty juniors have sore backs and a new hero.* “They're calling it the Woodpile Brigade!”", "He gave me command of the wood. It's only wood. It's the first thing I've ever led. I'm going to do it perfectly.", { affection: 2, trust: 2 }),
      o("charm", "Pick up an axe and race him for the next pile", "*You pick up the second axe.* Next hundred logs. First one done buys the wine.", "*He roars with delight and the two of you split wood until the sun sets.* *He wins by four logs and collapses, laughing.* “I beat Big Brother! At chopping! I'm going to tell my grandchildren!”", "I beat him by four logs. He might have let me. I don't care. Best day this month.", { affection: 3 }),
      o("villain", "Sell the surplus to the rich valley sect downhill", "That sect downhill hoards its firewood every winter. Let's sell them ours, at a price, and buy rice for the poor villages.", "*He blinks, working through it.* “Sell to the rich... to feed the poor...” *His face splits into a grin.* “That's like the outlaw heroes in the old stories! Big Brother, you're a righteous bandit!”", "A righteous bandit! Master would say that's not a real thing. Master never saw Big Brother do it.", { affection: 2, awe: 1, trust: 1 }),
    ]
  ),
  m(
    "luchen_m03",
    0,
    "A Speech for the New Disciples",
    "*Lu Chen corners you on the stair with a sheet of paper covered in crossed-out lines and exclamation marks.* “Big Brother! The elders asked me to say a few words to the new disciples tomorrow! A few words! I wrote four pages!” *He holds it out.* “Will you listen? Tell me honestly if it's too much. Master always said honesty is a gift, even when it hurts.”",
    [
      o("noble", "Listen to all four pages, then help him find one line", "*You listen to all four pages.* Keep one line. 'Protect those who can't protect themselves.' That's the whole speech.", "*He looks at his four pages, then at you, then folds them away.* “One line.” *Slowly:* “That's Master's line. It was always the only line.” *He grins.* “I'll say it loud. Really loud.”", "Four pages and he found Master's words in the middle. I'll say them so loudly the mountain shakes.", { affection: 3, trust: 2 }),
      o("charm", "Act out the speech as a dramatic reading", "*You take the pages and perform them with sweeping gestures and great feeling.*", "*He laughs so hard he has to hold the banister.* “It sounds ridiculous when you say it like that!” *He wipes his eyes.* “...It sounds ridiculous when I say it like that too, doesn't it. Help me cut it down?”", "Big Brother performed my speech like a stage hero. I've never laughed so much at my own writing.", { affection: 3 }),
      o("villain", "Suggest he skip the speech and just salute them all", "No speech. Walk out, salute every one of them, and walk off. They'll talk about it for years.", "*He stares at you, then breaks into a slow, awed grin.* “Salute them all... and walk away...” *He tears up the pages.* “That's the most heroic thing I've ever heard! Big Brother, you're a genius!”", "No words. Just a salute. That's how real heroes do it. Big Brother knows these things.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "luchen_m04",
    0,
    "A Stray Dog at the Gate",
    "*At the mountain gate Lu Chen is crouching beside a thin, mangy yellow dog, sharing his breakfast bun with it bite for bite.* “Big Brother! He's been sleeping by the gate lions for three nights! Master always fed every stray on the road.” *The dog licks his face.* “Can he stay? He'd make a good guard! He's very fierce! He's just... sleeping right now.”",
    [
      o("noble", "Tell him the dog can stay, if he looks after it", "He stays. You feed him, you wash him, and he guards the gate with you.", "*He hugs the dog so hard it yelps.* “Thank you, Big Brother!” *He thinks.* “His name is Gate. No, Lion. No, Gate Lion!” *The dog wags. It is decided.*", "Gate Lion. Master would have named him something better. Master isn't here. Big Brother said yes.", { affection: 3, trust: 1 }),
      o("charm", "Crouch down and share your own bun with the dog", "*You crouch beside him and tear off half your own bun for the dog.*", "*The dog wolfs it and looks up at you with total devotion.* *Lu Chen laughs.* “He likes you better already! That's not fair, I was here first!” *He doesn't sound upset at all.*", "Big Brother crouched in the mud to feed a stray. The great Sect Master. Just like Master used to.", { affection: 3 }),
      o("villain", "Suggest training him to bite visiting elders", "He can stay if you teach him to growl at elders who come up here making demands.", "*Lu Chen gasps.* “Big Brother!” *A pause.* “...Only the ones who bully juniors?” *He looks down at the dog, very seriously.* “We'll start training tomorrow.”", "Only the bullies. Big Brother says that kind of thing like a joke. I'm taking it completely seriously.", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "luchen_m05",
    35,
    "Mending Master's Sash",
    "*In the barracks Lu Chen sits on his cot with a faded blue sash across his knees and a needle, stitching very badly, tongue between his teeth.* “It was Master's. It tore on a branch.” *He holds it up; the seam wanders like a drunk.* “I'm a terrible sewer, Big Brother. Master used to do the mending. I always did the fighting. I never thought I'd have to learn.”",
    [
      o("noble", "Sit and show him a simple, strong stitch", "*You sit beside him and take the needle.* Like this. Small, even, back over the last one. It holds better than it looks.", "*He watches closely and copies you, stitch by stitch.* *When it's done the seam is crooked but strong.* “It'll hold,” *he says, his voice thick.* “Thank you, Big Brother. He'd have laughed at my stitches. Then he'd have been proud.”", "Big Brother taught me Master's job. Now I can keep the sash. Now I can keep a little of him.", { affection: 3, trust: 2 }),
      o("charm", "Ask him to tell you about his master while he sews", "Tell me about him while you sew. What was he like on an ordinary day?", "*He talks for an hour: about stew, and stray dogs, and how his master sang badly on the road.* *The stitches get steadier as he talks.* “I haven't talked about the ordinary days in so long. Only the fight at the end.”", "I remembered how he sang. I'd forgotten. Big Brother asked about the ordinary days and I found him again.", { affection: 3, trust: 1 }),
      o("villain", "Point out his master would mock that seam mercilessly", "Your master would take one look at that seam and laugh at you for a week.", "*Lu Chen stares at you, then bursts out laughing, eyes wet.* “He would! He absolutely would! 'Chen'er, you sew like a bear in mittens!'” *He wipes his eyes.* “...Thank you, Big Brother. I needed someone to laugh.”", "Big Brother knew I needed to laugh, not to be gentle. How does he always know?", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "luchen_m06",
    35,
    "Beaten by an Outer Disciple",
    "*Lu Chen is sitting on the arena wall with a bruised cheek and an expression of tremendous, conflicted joy.* “Big Brother! A first-year outer disciple beat me in a spar! Clean! She found a gap in my guard I didn't know I had!” *His voice wobbles a little.* “I'm so proud of her. I'm also... a tiny bit... devastated? Is that allowed? Master never said what to do when you lose to someone you're cheering for.”",
    [
      o("noble", "Tell him that's what a good teacher feels", "That's exactly what a good teacher feels. You're allowed both. Your master would have felt both.", "*He thinks about it, then grins, wincing at the bruise.* “A good teacher.” *He touches his cheek.* “Then I'll go and help her close that gap in her guard. And then I'll close mine. And then we'll spar again!”", "A good teacher. Big Brother thinks I could be one. I'll be the kind Master was.", { affection: 2, trust: 2 }),
      o("charm", "Ask to see the gap in his guard", "Show me. Where's the gap?", "*He drops into stance at once.* *You tap him, very gently, exactly there.* “There! Oh. There it is!” *He laughs and tries again, and again.* “Big Brother, how did you see it in one breath? Teach me that!”", "Big Brother found the gap with one finger. And then he made me laugh about it. Losing isn't so bad.", { affection: 3, awe: 1 }),
      o("villain", "Suggest he challenge her to a rematch in public", "Challenge her again. In front of everyone. If she wins again, her name is made. If you win, so is yours.", "*His eyes go wide.* “Either way, someone gets a name!” *He leaps off the wall.* “That's brilliant! It's not even about winning! It's about the crowd!” *He pauses.* “...Big Brother, are you being clever again?”", "Big Brother turned my loss into a stage. I don't fully understand it. I trust it.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "luchen_m07",
    35,
    "Chestnuts on Night Watch",
    "*Past midnight on the eastern wall Lu Chen is walking the night watch with a lantern and a bag of roasted chestnuts, which he keeps offering to the empty dark.* “Big Brother! Want some? I always bring extra in case someone's lonely on the wall.” *He peels one and hands it over.* “Big Brother, can I ask you something? What do you think a sect should be? Not a big answer. A small one.”",
    [
      o("noble", "Tell him: a place where people come home", "A place where people come home. Every night. That's all.", "*He chews slowly, looking out at the dark valley.* “A place where people come home.” *Very seriously:* “Then I'll walk the wall every night so everybody can.” *He offers you another chestnut.* “That's my small answer.”", "Big Brother's answer was smaller than mine and bigger at the same time. I'll walk the wall a hundred years.", { affection: 3, trust: 2 }),
      o("charm", "Answer: a place with enough chestnuts", "A place where there are enough chestnuts for everyone on the wall.", "*He laughs, delighted.* “That's a good answer!” *He hands over the whole bag.* “Then we're a good sect. There are enough. There are always enough when we share.”", "Big Brother made a joke and it was still true. He does that. I want to learn to do that.", { affection: 3 }),
      o("villain", "Answer: a place its enemies are afraid to touch", "A place no one dares lay a hand on. That's the first thing. Everything else comes after.", "*He considers that soberly.* “So people can sleep. Because the wall is strong.” *He squares his shoulders.* “Then I'll be the frightening part, Big Brother. You can be the home part.” *He grins.* “Or we can both do both!”", "Frightening first, then home. Master protected people by being frightening. Maybe Big Brother is like that too.", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "luchen_m08",
    60,
    "A Race Up the Thousand Steps",
    "*At the bottom of Cloudpeak's long stair Lu Chen is bouncing on his toes, grinning like a boy.* “Big Brother! The juniors say no one's ever run all thousand steps without stopping! Race me! No qi, no tricks, just legs!” *He's already crouched.* “Loser carries the winner's laundry for a week! Master always said a wager makes the legs honest!”",
    [
      o("noble", "Race him honestly, and keep pace step for step", "*You drop into a crouch beside him and run, honestly, step for step, the whole way.*", "*You reach the top together, gasping.* *He collapses on his back on the top step, laughing at the sky.* “A tie! A perfect tie!” *He holds up a hand for you to clasp.* “We both carry each other's laundry! That's practically an oath!”", "A tie. Neither of us stopped. I'll remember the sound of both of us breathing at the top. One day I'll ask him for the real oath. Not yet. I want to be worth it first.", { affection: 3, trust: 2 }),
      o("charm", "Let him win by one step, very convincingly", "*You run hard and let him take the last step a hair before you.*", "*He whoops and spins round.* “I WON! I beat Big Brother!” *He looks at you narrowly.* “...You didn't let me, did you? Big Brother. Look me in the eyes.” *He is laughing too hard to be angry.*", "I'm almost sure he let me. I'm going to pretend he didn't for at least a month.", { affection: 3 }),
      o("villain", "Win by a hundred steps and wait at the top with tea", "*You run, and win by a hundred steps, and are sitting at the top pouring tea when he arrives.*", "*He staggers up, wheezing, and stares at the teacup.* “You had TIME to MAKE TEA?” *He falls on the step, laughing helplessly.* “Big Brother, you're a monster! I'll carry your laundry with honour!”", "He made tea while waiting. I'm going to train until I can make tea at the top first. One day.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "luchen_m09",
    60,
    "A Terribly Kept Secret",
    "*Lu Chen has been acting oddly for days: hiding things behind his back, whistling loudly when you come near, covered in wood shavings.* *Today he blocks the door of the woodshed with his whole body.* “Big Brother! Nothing's in here! Don't go in! It's not a surprise! There's no surprise!” *A small carved thing falls out of his sleeve and clatters on the step.*",
    [
      o("noble", "Pretend you saw nothing, and walk away whistling", "*You step over the carved thing without looking down and walk away, whistling as loudly as he did.*", "*Three days later he presents you with it: a small, lopsided wooden sword-errant, saluting.* “It's you! Well. It's a hero. It's you being a hero.” *He's red to the ears.* “You didn't peek, did you?”", "He didn't peek. I know he saw it. He pretended anyway, so I could have my surprise. That's Big Brother.", { affection: 3, trust: 2 }),
      o("charm", "Pick it up and admire it aloud, very seriously", "*You pick it up and examine it gravely.* Hm. A fine piece. Who's it for? Whoever it is, they're very lucky.", "*He groans and hides his face in his hands.* “It's YOU, Big Brother, it's for you, you KNOW it's for you!” *He grabs it back.* “It's not done! The salute's crooked! Give me three more days!”", "He knew and he teased me and I wasn't even mad. I'll fix the salute. It has to be perfect for him.", { affection: 3 }),
      o("villain", "Inform him a hero shouldn't lie so badly", "A sword-errant who lies this badly would never survive an ambush, little brother.", "*He drops his hands, horrified.* “Then teach me to lie better!” *A pause.* “...No, wait, that's wrong. Heroes shouldn't lie.” *He holds out the carving, defeated and grinning.* “It's you. Saluting. Happy... it's not a festival. Happy Tuesday.”", "Happy Tuesday. I gave it to him on a Tuesday. He's keeping it on his desk. On a Tuesday. I'm so happy.", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "luchen_m10",
    60,
    "A Toast to the Old Sword-Errant",
    "*At dusk on the cliff edge behind the arena, Lu Chen has set out a cracked cup of clear wine and his master's old sword on a flat stone. He doesn't shout when you come. He just looks up.* “Big Brother. It's the day he died. I usually do this alone.” *He holds out a second cup.* “But Master always said a sword-errant needs someone worth protecting. I wanted him to meet you.”",
    [
      o("noble", "Raise the cup and speak to his master directly", "*You raise the cup toward the sword.* Your disciple keeps your oath every day. You'd be proud. I am.", "*He stands as straight as a disciple at inspection, waiting. Then he wipes his face with his sleeve and lifts his own cup.* “He heard that. I know he did.” *He drinks.* “Thank you, Big Brother. Now he knows I'm not alone.”", "Big Brother told Master he was proud of me. I've been waiting eight years for someone to say it to him.", { affection: 3, trust: 2 }),
      o("charm", "Ask him to tell you his master's favourite joke", "Tell me his favourite joke. He should hear someone laugh today.", "*He thinks, then tells it: a terrible joke about a monk and a turnip.* *You laugh, genuinely.* *He laughs too, tears running.* “He told it every night. It's so bad. It's so bad, Big Brother.”", "We laughed at Master's awful joke on his death day. I think that's the best way anyone's ever honoured him.", { affection: 3, trust: 1 }),
      o("villain", "Honour him another way: clear the bandit camp tonight", "Your master fought bandits for free. There's a camp on the east road preying on the salt carts. We ride tonight, in his name.", "*Lu Chen stares at you, then at the sword on the stone, and slowly stands.* “Tonight? In his name?” *He buckles the old sword on with shaking hands.* “...He'd have liked that better than wine, Big Brother. He always said wine was for after.”", "Big Brother offered me a fight instead of a funeral. Master, forgive me. I think you'd have gone too.", { affection: 2, trust: 1, awe: 2 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Han Feng */

const HANFENG: CompanionMoment[] = [
  m(
    "hanfeng_m01",
    0,
    "Ribs on a Spear",
    "*Behind the gate kitchen a fire is crackling in a ring of stones, and Han Feng is turning a rack of beast ribs on an old spear-shaft, the fat hissing in the flames.* “Kid. Good timing.” *He tears off a rib and holds it out on the point of his knife.* “Cook says this isn't proper cuisine. Cook never ate on a frontier. Sit. A full belly holds the line.”",
    [
      o("noble", "Sit on the ground and eat with your hands, soldier-style", "*You sit on a stone by the fire and eat with your hands, the way soldiers do.*", "*He watches you, then grunts with satisfaction.* “Didn't wipe your fingers on your robe. Good. Wasteful, that.” *He hands you another.* “Most young masters want a plate. You'll do, kid.”", "Ate like a soldier. Not like a noble playing at it. Kid's been in a camp before. A long time ago, I'd wager.", { affection: 2, trust: 2 }),
      o("charm", "Ask for the frontier seasoning secret", "What's the secret? It's better than anything the kitchen makes.", "*He taps his nose.* “Salt, smoke, and hunger. The hunger's the important bit.” *He grins.* “Heh. Don't tell the cook. He'll try to bottle it.”", "Kid asked about the cooking, not the war. Nice change. Fewer ghosts round a fire when you talk about salt.", { affection: 3 }),
      o("villain", "Invite a few hungry juniors to make the cook jealous", "*You whistle, and four hungry junior disciples appear around the corner almost at once.*", "*Han Feng roars with laughter as they descend on the ribs.* “The cook'll see the smoke and go purple!” *He hands out ribs like rations.* “You're a menace, kid. A useful menace. Heh.”", "Kid turned a quiet supper into a mutiny against the kitchen. Fine instinct. Commander's instinct.", { affection: 2, awe: 1 }),
    ]
  ),
  m(
    "hanfeng_m02",
    0,
    "Morning Drills, Old Guard Style",
    "*In the outer court Han Feng has forty juniors standing in rows, holding buckets of water at arm's length, arms trembling.* “Nobody drops! A guard holds the line! A guard holds the line until the line is a wall!” *A bucket wobbles.* “You! Think of something you love and hold it for them!” *He spots you and grins.* “Kid! Want a bucket?”",
    [
      o("noble", "Take a bucket and stand in the front row", "*You take a bucket, fill it to the brim, and step into the front row.*", "*The juniors' arms stop shaking out of pure shock.* *Han Feng watches you hold it without a tremor for the full stick of incense.* “See that? That's how. No complaining, no showing off.” *Quietly, to you:* “Thanks, kid. They'll remember that.”", "Kid stood in the line with the juniors. That's an officer. The kind I'd have followed into the pass.", { affection: 2, trust: 2 }),
      o("charm", "Hold your bucket one-handed and ask what's next", "One-handed, then? Or is that only for officers?", "*He barks a laugh.* “Show-off.” *The juniors groan.* “Right, you lot! The Sect Master just doubled your drill. Thank him!” *Forty miserable voices thank you.* *Han Feng is enjoying himself enormously.*", "Kid made the drill harder and got thanked for it. Heh. That's the job.", { affection: 3 }),
      o("villain", "Quietly add a pebble to each bucket as they hold them", "*You walk the line dropping a single pebble into each bucket, one by one.*", "*The juniors' faces go grim and determined.* *Han Feng watches with deep, wicked approval.* “Little weight. Every minute. Like a siege.” *He props a boot on the bench.* “You've done this to soldiers before, kid. Don't tell me you haven't.”", "Pebbles. Same trick my old captain used. Kid knows the old ways. Too old for his face, that one.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m03",
    0,
    "The Gourd Has Sprung a Leak",
    "*Han Feng is sitting on the gate steps cradling his wine gourd like a wounded comrade. A thin trickle of wine runs down its side.* “Kid. Bad news.” *He holds it up gravely.* “Twenty years. Through three provinces. Two prison cells. One avalanche. And today it cracked on a bench.” *He taps it twice, very softly.* “Can't even tap it properly. Sounds wrong.”",
    [
      o("noble", "Offer to have the best craftsman in the valley mend it", "I'll take it to the lacquer-master in the valley myself. He'll seal it so it outlives us both.", "*He hesitates, then hands it over like a sword.* “Gently, kid. Gently.” *Three days later it comes back with a fine gold seam along the crack.* *He taps it twice and grins at the sound.* “Better than new. Better than me.”", "Kid carried my gourd down the mountain himself. Doesn't sound like much. It's everything.", { affection: 3, trust: 2 }),
      o("charm", "Hold an impromptu funeral with wine", "Then it deserves a send-off. We'll drink what's left in its honour.", "*He snorts, then gets out two cups.* “To the gourd. Twenty years. Never once ran dry when it mattered.” *You drink. He sighs, much happier.* “Right. Mend it after the funeral. That's tradition. Heh.”", "A funeral for a gourd. Kid's daft. I love the daft ones. They're the ones who stay.", { affection: 3 }),
      o("villain", "Point out the crack is too clean to be an accident", "This crack's too clean for a bench. Somebody's knife slipped. Someone tired of hearing you tap.", "*He stops tapping mid-beat. Then he looks around the courtyard slowly.* “...The steward's boy. Been giving me looks since I drank his rice wine.” *He stands.* “Thanks, kid. I'll have a quiet word. Very quiet.” *He taps it twice. It leaks.*", "Kid looked at a crack and saw a culprit. Should've seen it myself. Getting soft up here.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m04",
    0,
    "Arm-Wrestling the Blacksmith",
    "*In the village square below the mountain a crowd has gathered around a barrel. Han Feng is arm-wrestling the village blacksmith, both of them red-faced and roaring, a pile of coppers on the barrel lid.* *He spots you over the man's shoulder.* “Kid! Put your money on me! I'm about to…” *His arm goes down a hair.* “…I'm about to make it dramatic!”",
    [
      o("noble", "Cheer for both of them with equal enthusiasm", "*You put a copper on each of them and cheer both men equally.*", "*Han Feng wins by an inch. He pulls the blacksmith up in a bear hug.* “Good arm! Best I've had in a year!” *He shoves your two coppers back at you.* “You bet on both. Coward's move or a statesman's, kid. I'll decide which later. Heh.”", "Kid wouldn't take sides against a village man. Good. Our people are our people.", { affection: 2, trust: 2 }),
      o("charm", "Bet a whole silver on Han Feng, loudly", "A silver on the old guard!", "*The crowd roars. Han Feng's arm comes up like a drawbridge and slams the blacksmith's down.* “You hear that? The Sect Master believes in me!” *He's beaming.* “Now I've got to buy everyone drinks with your winnings. Heh.”", "Kid put silver on me in front of the whole village. I'd have lost for anyone else. I won for that.", { affection: 3 }),
      o("villain", "Challenge the winner yourself", "*When it's done, you step up and roll back your sleeve.* Winner faces me.", "*Han Feng looks at your arm, then your face, and grins like a wolf.* “Oh, kid. You're going to regret this.” *He doesn't. He loses in a breath.* *He stares at his hand.* “...Best two of three?”", "Lost in one breath. To a scholar's arm. Kid's hiding a mountain in those sleeves. Knew it.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m05",
    35,
    "A Coat With Thirty Patches",
    "*In the barracks Han Feng sits on his bunk patching an old, faded imperial guard's coat. It has so many patches it looks like a map.* “Sect Master. Pull up a stool.” *He holds it up.* “Captain's coat. Every patch is a fight. This one's a spear at the river. This one, a dog. Don't ask about the dog.” *He threads the needle with surprising delicacy.* “Wore through again.”",
    [
      o("noble", "Offer him a new coat, and promise to keep the old one safe", "I'll have a new coat made for you. And this one hung in the hall. It's earned a place of honour.", "*He stops sewing. He looks at you the way old soldiers look at new recruits, and then at the road.* “In the hall.” *He folds the coat across his knees.* “Maybe. When I'm too old to wear it.” *He blows out his cheeks.* “...Not yet, Sect Master. Not yet.”", "Hang it in the hall. Like it meant something. It did. Kid knows. Sect Master. Has to stop calling him kid.", { affection: 3, trust: 2 }),
      o("charm", "Ask about the dog anyway", "I have to ask about the dog.", "*He groans.* “Course you do.” *A long pull on the gourd first, then a reluctant grin.* “A noble's lapdog. Size of a turnip. Took a lump out of me during a palace parade. Couldn't strike it. Regulations.” *He taps the patch.* “Worst wound of my career. Heh.”", "Told him about the turnip-dog. Haven't laughed about it in fifteen years. Felt good.", { affection: 3 }),
      o("villain", "Point at an old patch and ask who put that hole there", "And this one? Stitched badly, in a hurry. Someone you didn't want to talk about.", "*His needle stops.* *He looks at the patch for a long watch’s worth.* “...Black Reed Pass. Stitched it the night after.” “You see too much, Sect Master. It's a good quality in a commander. Rotten one in a drinking partner.”", "Kid spotted the one patch I never talk about. Didn't push. Just let me know he saw. That's a commander.", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "hanfeng_m06",
    35,
    "Resting His Eyes on Watch",
    "*At the top of the watchtower in the grey before dawn, Han Feng is sitting with his back to the post, arms folded, chin on his chest, snoring like a rockslide.* *When your boot touches the top step, he speaks without opening his eyes.* “Not asleep. Resting my eyes. Listening.” *A snore.* “...There's a fox on the east path. Three deer by the stream. And you, Sect Master, trying not to laugh.”",
    [
      o("noble", "Sit beside him and take the rest of the watch", "*You sit down beside him.* Rest properly. I'll take the rest of the watch.", "*He opens one eye.* “Commander on watch. Old guard asleep.” *A slow grin.* “Things are upside down on this mountain.” *He shuts it again.* “...Wake me if the fox does anything interesting.”", "Sect Master took my watch. I slept like a recruit. Haven't slept like that since the guard.", { affection: 3, trust: 2 }),
      o("charm", "Ask how he can hear deer while snoring", "You heard three deer through your own snoring?", "*He opens both eyes.* “Snoring's camouflage. Enemy hears a snore, they get careless.” *He raises one finger, solemn.* “Old guard trick. Snore loud, sleep light.” *He rubs his knuckles.* “Also I was asleep. Heh.”", "Got caught. Made a joke. Kid laughed. Best kind of getting caught.", { affection: 3 }),
      o("villain", "Inform him the 'fox' on the east path is you, testing", "*You smile.* The fox was me. Earlier. I wanted to see if you'd hear it.", "*He sits up straight, very awake now.* “You walked the east path at the fourth watch, to test an old man.” *He chews on the silence like a strip of jerky, then laughs, low and pleased.* “And I heard you. So we're both good at our jobs, Commander.”", "Tested me. I passed. Hadn't been tested in twenty years. Felt like being in the guard again.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m07",
    35,
    "How to Fall Properly",
    "*On the soft sand pit behind the arena, Han Feng is throwing junior disciples one by one, gently, and making them roll.* “Lesson one of fighting: falling! Everybody falls! The ones who know how get up!” *A junior lands badly and squeaks.* *Han Feng turns to you.* “Sect Master. They need to see it done right. Let me throw you. I'll be gentle. Heh.”",
    [
      o("noble", "Let him throw you, and roll up perfectly", "*You step into the pit and let him throw you, rolling up onto your feet in a single clean motion.*", "*The juniors gasp.* *Han Feng nods, satisfied.* “That's how. Over, round, up. Like water.” *He claps you on the shoulder.* “Good fall, Sect Master. Takes a humble man to let himself get thrown in front of juniors.”", "Let me throw him in front of everyone. A proud man wouldn't. He's not proud. He's something better.", { affection: 2, trust: 2 }),
      o("charm", "Fall dramatically, with a theatrical groan", "*You let him throw you and land with a tremendous, theatrical groan, sprawled in the sand.*", "*The juniors burst out laughing.* *Han Feng roars.* “That's how NOT to do it, you lot!” *He hauls you up.* “Heh. They'll never be scared of falling again. Thanks, Sect Master.”", "Made himself look a fool so the juniors would laugh. Old trick. Good officer's trick.", { affection: 3 }),
      o("villain", "Reverse the throw and put him in the sand", "*As he grabs you, you shift your weight. Han Feng flies over your hip and lands in the sand.*", "*A stunned silence.* *He lies there looking up at the sky.* “...And that, children, is lesson two.” *He holds up a hand for you to pull him up.* “Never assume. Even with the scholarly ones. Especially with the scholarly ones.”", "On my back in the sand in front of forty juniors. Haven't been thrown in ten years. Grinned the whole way down.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m08",
    60,
    "An Old Marching Song",
    "*On the gate steps at dusk, Han Feng is humming something low and rough, a rhythm like boots on a road.* *He stops when you sit beside him.* “Guard marching song. Haven't sung it in twenty years. Came back on its own this week.” *He rolls his bad shoulder.* “Commander. Would you learn it? Somebody should know it when I'm gone. The young ones don't need the words. Just somebody.”",
    [
      o("noble", "Ask him to teach it verse by verse", "Teach me. Verse by verse. I'll remember every word.", "*He sings it slowly, gravel-voiced, and you sing it back.* *By the third verse his voice cracks and he keeps going anyway.* *At the end he sits with the last note until the cicadas start up again.* “Good. Now it's safe.”", "The Commander knows the song. Thirty-one voices used to sing it. Now there's two. That's two more than yesterday.", { affection: 3, trust: 2 }),
      o("charm", "Hum along before he's finished the first verse", "*You start humming along under his voice, finding the tune before he's done the first verse.*", "*He stops and stares at you.* “How'd you know the tune?” *You only smile.* *He shakes his head, grinning.* “Doesn't matter. Sing louder. It's a marching song, not a lullaby.”", "Kid knew the tune. Couldn't have. Somehow did. I've stopped asking how. I just sing.", { affection: 3, awe: 1 }),
      o("villain", "Suggest teaching it to the whole sect as its own anthem", "Teach it to everyone. Make it Cloudpeak's song. Then no one can ever take it away.", "*He looks at you, startled, then out at the dark valley.* “The guard's song. Sung by a whole sect.” *He scratches his jaw, slowly, the way he does before a plan he likes.* “...That'd be a kind of revenge, wouldn't it. On everyone who wanted us forgotten.”", "The guard's song in a hundred mouths. Kid knows how to win a war nobody else noticed was still being fought.", { affection: 2, trust: 1, awe: 2 }),
    ]
  ),
  m(
    "hanfeng_m09",
    60,
    "The Morning After, Quietly",
    "*Han Feng is sitting in the shade of the Spirit Kitchen eaves with a cold cloth over his eyes and a cup of plain water.* “Commander. Don't talk loud.” *He lifts the cloth an inch.* “Funny thing. Used to drink like this every night. Now it's once a month, and it hurts twice as much.” *He drops the cloth back.* “Body's getting used to being happy. Doesn't know what to do with wine any more.”",
    [
      o("noble", "Sit with him and say that's a good change", "Then it's a good change. I'd rather you happy and out of practice.", "*He grunts, but there's a smile under the cloth.* “Happy and out of practice.” *A pause.* “Didn't think I'd say this, but I'm glad the gourd's lighter these days.” *He shakes it gently and listens to it slosh.* “Still full, though. For emergencies.”", "Commander said he'd rather me happy. Didn't lecture. Didn't pity. Just said it. Good man.", { affection: 3, trust: 2 }),
      o("charm", "Bring him a bowl of hangover soup from the kitchen", "*You return with a steaming bowl from the kitchen and set it beside him.* The cook's emergency recipe.", "*He sits up and drinks it in one go.* “Gah. That's foul.” *He wipes his mouth.* “Works, though.” *He looks at you.* “The Sect Master fetching soup for the old drunk. What would the elders say?” *A grin.* “Heh. Let 'em.”", "Brought me soup. Like a son would. Never had one. Didn't know I wanted one till now.", { affection: 3 }),
      o("villain", "Tap his gourd twice, loudly, right beside his ear", "*You pick up his gourd and tap it twice, very loudly, right beside his ear.*", "*He groans and swats at you blindly.* “Traitor. Mutineer.” *He's laughing under the cloth.* “Twenty years nobody dared tap that gourd. You'd better have a serious sentence coming.”", "Tapped my gourd. Nobody taps my gourd. Laughed so hard my head nearly split. Worth it.", { affection: 2, awe: 1, trust: 1 }),
    ]
  ),
  m(
    "hanfeng_m10",
    60,
    "The Second Cup",
    "*Late at night Han Feng finds you on the wall and sets down two cups, not one. He fills both from the gourd, carefully, not spilling a drop.* “Commander.” *He doesn't drink yet.* “Twenty years I've poured cups for dead men. Thought that was the only way I'd ever pour for anyone again.” *He pushes one toward you.* “This one's for a living man I'd follow. Don't make it a speech. Just drink.”",
    [
      o("noble", "Drink it in silence, then pour him one back", "*You drink without a word, then take the gourd and pour him one back, just as carefully.*", "*He looks at the cup you poured for the length of a pipe’s worth of quiet.* “...Two living men.” *He drinks it in one swallow and sets the cup down hard.* “That's enough sentiment for ten years. Heh.” *He doesn't leave.*", "Poured me one back. Didn't say a word. That's how you know. The ones who mean it don't talk.", { affection: 3, trust: 2 }),
      o("charm", "Clink cups and call him the best guard you've ever had", "To the best guard I've ever had.", "*He snorts, but his eyes are bright.* “Best guard. You've had a lot, have you, kid?” *He catches himself.* “...Commander.” *He clinks your cup anyway.* “To the best commander I never asked for.”", "Best guard. From him, that's worth a medal. Better than a medal. Medals are for dead men.", { affection: 3, awe: 1 }),
      o("villain", "Promise him he'll never have to pour for you", "Then here's an order, guard. You'll never have to pour a cup for me. I'll outlive every one of them.", "*He stares at you, then laughs, rough and wet.* “Arrogant order.” *He looks at the gourd as if it had said something.* “...Best one I ever got.” *He drinks.* “I'll hold you to it, Commander. I'm too old to start another row of cups.”", "Promised he'd outlive me. Said it like a man who's already outlived plenty. I believe him. Gods help me, I do.", { affection: 2, trust: 2, awe: 2 }),
    ]
  ),
];

/* ------------------------------------------------------------------ Fairy Yun Xi */

const YUNXI: CompanionMoment[] = [
  m(
    "yunxi_m01",
    0,
    "A Crane That Will Not Leave",
    "*On the lotus terraces of Azure Mist, Yun Xi walks her morning round with perfect serenity, followed at a distance of three paces by a gangly young crane that stops whenever she stops.* “It hatched in my spring this year, Young Master, and has decided I am its mother.” *The crane pecks at her hem.* “I have explained that I am a saintess of a hundred and twenty. It does not find this persuasive.”",
    [
      o("noble", "Suggest she let it stay; the terraces need guarding", "Perhaps it's not following you. Perhaps it's learning the round. Every guardian needs a successor.", "*She looks down at the crane with renewed, slightly appalled interest.* “A successor.” *The crane honks.* “...It has very poor posture for a guardian.” *She resumes walking, a little slower, so it can keep up.*", "A successor. I had not let myself think of one. A crane, of all things. He makes the strangest things seem possible.", { affection: 2, trust: 2 }),
      o("charm", "Walk the round behind the crane, making a procession", "*You fall in three paces behind the crane, matching its solemn high-stepping walk.*", "*She glances back at the two of you and stops. Her lips press together very hard.* “Young Master, you are making a procession of my morning.” *A small sound escapes her that might be a laugh.* “...Keep pace. It dislikes stragglers.”", "A crane and a young master, walking behind me in step. I have not laughed on my morning round in fifty years.", { affection: 3 }),
      o("villain", "Note the crane is the only one who never says 'Fairy'", "At least it doesn't call you 'the Fairy'. It just follows you.", "*She stops walking. The crane stops.* *She looks at you as though she were listening for something beneath the words, and the mist around her goes a degree cooler, then warmer.* “...That is a very precise observation, Young Master.” *She walks on.* “I had not thought of it that way.”", "He noticed what I never say. He said it lightly, as if it were nothing. It is not nothing.", { affection: 2, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "yunxi_m02",
    0,
    "Rice at the Pavilion Door",
    "*Outside Yun Xi's pavilion three sacks of rice, a basket of eggs and a single lopsided cake have been left on the step, as they are every week.* *She regards them with gentle resignation.* “The villagers' offerings, Young Master. For a hundred years. I have eaten more rice than any saintess in recorded history.” *A pause.* “I would give a great deal for someone to leave me a fish.”",
    [
      o("noble", "Suggest sharing the rice with poorer villages downstream", "Then share the rice with the villages downstream. Let the offerings go where they're needed.", "*She considers this as if it were an elegant solution to an old equation.* “They would be offended.” *A small smile.* “...Unless I asked the villagers to carry it there themselves, as an act of piety. Yes. That will do nicely.”", "A century of rice, and he solved it in a breath. I could have done it decades ago. I never thought to ask anyone.", { affection: 2, trust: 2 }),
      o("charm", "Catch her a fish from the stream yourself", "*You walk to the stream, wait, and come back with a silver fish in your hand.*", "*She looks at the fish for a long, quiet moment.* “That is the first thing anyone has brought me that I asked for.” *She takes it with great dignity.* “I will cook it myself. I believe I remember how. It has been some time.”", "A fish. Only a fish. I nearly wept over a fish, and he pretended not to notice.", { affection: 3, trust: 1 }),
      o("villain", "Leave a note at the shrine: the Fairy prefers fish", "*You take a brush and leave a neat note at the village shrine: ‘The guardian is grateful. She prefers fish.’*", "*The next week there are seven fish on her step and not a grain of rice.* *She looks at the fish, then at you, with grave, ancient reproach.* “You meddled in my offerings, Young Master.” *A pause.* “...They are very good fish.”", "He manipulated my villagers with one sentence. Gently. It worked perfectly. I should be offended. I am eating fish.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "yunxi_m03",
    0,
    "Weeding the Lotus Basin",
    "*You find the guardian saintess of Azure Mist knee-deep in a lotus basin, her white robes hitched up and knotted, pulling waterweed out by hand and tossing it into a basket.* *She does not look up.* “Young Master. Do not look so surprised. Mist cannot weed. Neither can saintliness.” *She tugs a long root free.* “Some things one still does with one's hands.”",
    [
      o("noble", "Roll up your sleeves and step into the basin to help", "*You roll up your sleeves, step into the cold water, and begin pulling weeds beside her.*", "*She watches you for a while from the corner of her eye.* “You do not mind your robes.” *She pulls one more weed and shakes the mud from its roots.* “No one has weeded this basin with me since... a very long time ago. A friend. She has been gone eighty years.”", "Eighty years since anyone stood in the water with me. I did not mean to tell him that. The water made me careless.", { affection: 3, trust: 2 }),
      o("charm", "Hand her the basket so she needn't reach", "*You pick up the basket from the bank and hold it out at the water's edge, exactly where her hand reaches.*", "*She drops a weed into it, then another, without breaking rhythm.* “That is very attentive, Young Master.” *A dry glance.* “Are you courting my lotus basin, or merely helping it?”", "He held the basket. Such a small kindness. I have been offered great treasures by men who never thought to hold the basket.", { affection: 3 }),
      o("villain", "Remark that the hero who drained her spring never weeded it", "I imagine the boy who drained your spring never once weeded it.", "*Her hands go still in the water. The mist cools sharply.* “No. He did not.” *She resumes, more slowly.* “That is a cruel thing to say, Young Master. It is also entirely true. I do not yet know which I will remember.”", "He said what I have not let myself say. It stung. It was also a relief. Both. Always both, with him.", { affection: 1, trust: 1, awe: 2 }),
    ]
  ),
  m(
    "yunxi_m04",
    0,
    "Lost in Her Own Mist",
    "*The mist over Azure Mist is so thick this morning that you can barely see your own hand. Somewhere ahead, a calm voice says:* “Young Master. Is that you?” *Yun Xi steps out of the white, perfectly composed.* “I may have breathed a little too deeply at dawn. I have been walking in a circle for some time.” *A pause.* “Please do not tell the villagers that the guardian of the mist got lost in it.”",
    [
      o("noble", "Offer your arm and lead her back by the sound of the stream", "*You offer your arm.* The stream is to our left. We'll follow its sound home.", "*She takes your arm with great dignity.* “Thank you, Young Master. I have walked this valley a hundred years.” *A wry note.* “It has been a long time since anyone guided me through it.”", "He led me home through my own mist. I should be humiliated. I am oddly comforted.", { affection: 2, trust: 2 }),
      o("charm", "Tell her to enjoy being lost for once in a century", "A hundred years, and you've never once been lost? Then enjoy it. It's a new experience.", "*She considers this.* “A new experience.” *She looks around at the endless white, then smiles faintly.* “...You are right. It is quite pleasant. Let us be lost a little longer, Young Master. The valley will wait.”", "Lost, on purpose, with him. In my own mist. A new experience at a hundred and twenty. I had forgotten they existed.", { affection: 3 }),
      o("villain", "Blow the mist away with one breath", "*You draw a long breath and exhale. The mist rolls back across the whole valley like a curtain.*", "*She stands on the suddenly clear terrace, very still.* “That was my mist, Young Master.” *Her voice is soft and very cold, then, slowly, not cold at all.* “...No one has done that in a century. I find I do not know whether to be angry.”", "He moved my mist with one breath. My whole valley's. I should be alarmed. Instead I am curious. Dangerously curious.", { affection: 2, awe: 2 }),
    ]
  ),
  m(
    "yunxi_m05",
    35,
    "Lotus Seeds in the Embers",
    "*On the pavilion veranda as evening falls, Yun Xi kneels beside a small brazier, turning lotus seeds in their shells among the coals with a pair of silver tongs.* “Sect Master. Sit. They are nearly ready.” *A shell cracks softly.* “I have roasted these alone every autumn for a century. I confess I do not know how many to roast for two. I have made too many.”",
    [
      o("noble", "Sit and shell them for her while she roasts", "Then I'll shell, and you roast. That's the correct division of labour for two.", "*She hands you the first one, still warm.* *You work side by side until the bowl is full.* “You are very quick with your thumbs, Sect Master.” *A small smile.* “I will make too many again next year. On purpose.”", "Too many, on purpose. Next autumn. I have not planned for next autumn with anyone in a very long time.", { affection: 3, trust: 2 }),
      o("charm", "Eat one straight from the coals and burn your fingers", "*You pluck one straight from the embers and immediately regret it.*", "*She makes a soft sound of exasperation and catches your hand, blowing on your fingertips.* “A hundred years of patience and you could not wait one breath.” *She doesn't let go of your hand.* “...Foolish. Very foolish.”", "I held his hand and blew on it like a child's. He let me. I did not want to let go.", { affection: 3, awe: 1 }),
      o("intimate", "Feed her the first one, shelled and warm", "*You shell the first seed carefully and hold it out to her lips.*", "*She looks at it, then at you. The mist around the veranda stirs.* *Slowly, she leans forward and takes it.* “...It is very sweet this year,” *she says, softly.* “Sweeter than I remember.”", "A century of roasting them alone. One from his fingers and the whole century tastes different.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "yunxi_m06",
    35,
    "Choosing Something for Herself",
    "*Market day in the valley town. Yun Xi stands in front of a stall of hairpins and silk sashes, perfectly still, as if facing a difficult opponent.* “Sect Master. I have been told I should choose something for myself. I have not done that in...” *She thinks.* “I genuinely cannot recall.” *She looks at the stall.* “Everything I look at, I think of whom it would suit instead.”",
    [
      o("noble", "Ask her what she liked as a girl, before the valley", "What did you love when you were young? Before you were anyone's guardian.", "*She looks down at her own sleeves, guardian's white for a hundred years.* “...Blue. Very dark blue, like the bottom of the spring.” *She reaches out and picks up a plain hairpin set with a single deep-blue stone.* “This. I would like this. For myself.”", "I chose something blue. For me. I had forgotten I liked blue. He asked, and I remembered.", { affection: 3, trust: 2 }),
      o("charm", "Choose for her, and insist she argue with you", "This one. Now tell me why I'm wrong. That'll tell you what you want.", "*She looks at the ribbon you've picked, an eye-watering pink, and says at once:* “That is entirely wrong.” *She takes up a dark blue pin instead.* “This. Obviously this.” *She pauses, startled.* “...Oh. That was clever of you, Sect Master.”", "He made me argue my way to what I wanted. He knew I would. A century of patience, outmanoeuvred by a pink ribbon.", { affection: 3, awe: 1 }),
      o("intimate", "Tell her quietly you'll wait as long as she needs", "*You stand beside her and say quietly:* Take as long as you need. I'll wait. No one else is waiting for anything.", "*She unfolds her hands, one finger at a time, as if setting down a tray.* *She takes her time. A very long time.* *At last she chooses a plain blue pin and holds it out to you.* “Put it in for me. I want to know what it feels like to be given something I chose.”", "He waited. Without impatience. Like a man who has outlived as many years as I have. Perhaps more.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "yunxi_m07",
    35,
    "A Cedar Box of Old Letters",
    "*In her pavilion study a cedar box stands open, full of letters in faded ink. Yun Xi sits with one in her lap, not reading it, simply holding it.* “From friends, Sect Master. Every one of them has been dead for longer than you have been alive.” *She smiles, very slightly.* “Or so I assume. You speak sometimes as if that were not true.” *She folds the letter.* “I read them once a year. It is a way of visiting.”",
    [
      o("noble", "Ask her to introduce you to one of them", "Introduce me to one. Tell me who they were.", "*She unfolds a letter written in a bold, untidy hand.* “Rong. A swordswoman who never learned to spell and never needed to.” *She reads you a line, and laughs, softly, for the first time all day.* “She would have liked you. She liked anyone who listened properly.”", "I introduced him to Rong. Eighty years dead, and she was alive for a moment, in my laugh. He gave me that.", { affection: 3, trust: 2 }),
      o("charm", "Offer to write her a letter she can keep", "Then I'll write you one. One that won't have to be read as a visit.", "*She looks at you as she once watched two orphans sleep: patiently, without hurry, grave and moved.* “That is a very kind promise, Sect Master.” *She closes the box, gently.* “I will hold you to it. And I will keep it somewhere other than this box.”", "Somewhere other than this box. A letter from someone living. I had forgotten that was a thing one could receive.", { affection: 3 }),
      o("intimate", "Sit beside her and stay through the reading", "*You sit beside her on the cushion, close enough that your shoulders touch, and stay while she reads every letter.*", "*She reads in silence. Halfway through, without looking, she leans into your shoulder and stays there.* *When the last is folded, she says only:* “Thank you for not making them sad.”", "He sat with me among the dead and did not make them sad. I leaned on him. I do not lean on anyone.", { affection: 3, trust: 1 }),
    ]
  ),
  m(
    "yunxi_m08",
    60,
    "A Boat on Still Water",
    "*Moonrise on the Azure Mist lake. Yun Xi has untied a small flat boat from the pavilion steps and is standing in it with a pole, very straight, waiting.* “Sect Master. Come. The lake is perfectly still tonight. It happens perhaps twice a year.” *Her voice is calm; her eyes are not.* “I have always crossed it alone. I would like, just once, not to.”",
    [
      o("noble", "Take the pole and let her sit and watch the water", "*You step in and take the pole from her.* Sit. Watch the water. Tonight someone else can steer.", "*She sits at the bow and trails her fingers through the moonlight.* *Halfway across she says, very softly:* “I have never seen this lake from the bow. A hundred years, and I have only ever stood at the stern.”", "From the bow. The whole lake looked different. He gave me my own valley back from a new angle.", { affection: 3, trust: 2 }),
      o("charm", "Ask what she usually thinks about when she crosses alone", "What do you think about, when you cross it alone?", "*She is quiet for several strokes.* “Whether anyone would notice if I did not come back.” *She glances at you.* “Tonight I was thinking whether you would let me steer badly.” *The faintest smile.* “That is a great improvement.”", "I told him the old thought. He did not flinch. And the new thought replaced it. Just like that.", { affection: 3, trust: 1 }),
      o("intimate", "Sit close behind her and let the boat drift", "*You step in, sit close behind her, and let the pole rest. The boat drifts out onto the silver water on its own.*", "*She leans back against your chest, slowly, as if testing whether it will hold.* *Her mist drifts across the water around you both like a curtain.* “No one can see us now,” *she murmurs.* “I made sure.”", "I raised the mist so no one could see. For a hundred years I raised it to protect the valley. Tonight, only for us.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "yunxi_m09",
    60,
    "A Laugh, Unexpectedly",
    "*You've said something entirely trivial over tea, a small remark about the crane's posture, and Yun Xi laughs. Not the soft breath of amusement she allows herself, but an actual, startled laugh, loud enough to send a bird off the eaves.* *She claps her hand over her mouth and stares at you over it, wide-eyed.* “...I did not know I still made that sound, Sect Master.”",
    [
      o("noble", "Tell her quietly it's the loveliest thing you've heard", "It's the loveliest sound I've heard in this valley.", "*She lowers her hand slowly, colour rising in her cheeks.* “That is a very forward thing to say to a woman of a hundred and twenty.” *A pause.* “...Say something else trivial. I would like to see if it happens again.”", "It happened again. Twice. He did not even try very hard. I am entirely undone and I have never been happier.", { affection: 3, trust: 2 }),
      o("charm", "Make the same remark again, deadpan", "*You set down your cup.* The crane's posture really is very poor.", "*She laughs again, helplessly, and covers her face with both hands.* “Stop. That is not even funny. Why is it funny?” *Her shoulders shake.* “Sect Master, I am a guardian saintess. I have a reputation.”", "A reputation. I have spent a century building a reputation for serenity. One remark about a crane and it is in ruins.", { affection: 3, awe: 1 }),
      o("intimate", "Draw her hand from her mouth and keep holding it", "*You reach across, draw her hand gently down from her mouth, and keep holding it.* Don't hide it. Not from me.", "*She looks at your hand around hers, and her smile stays this time, uncovered.* “Not from you.” *She turns her hand to lace her fingers through yours.* “...Very well. Nothing hidden. That is a frightening promise, at my age.”", "Nothing hidden. A century of veils and mist and courtesy. And I promised him nothing hidden over a cup of tea.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
  m(
    "yunxi_m10",
    60,
    "Say My Name",
    "*At the pavilion rail at dusk, mist pooling silver around your feet, Yun Xi turns to you with a question she has clearly been holding for days.* “Sect Master. A strange request.” *Her hands are folded very tightly.* “For a hundred years I have been 'the Fairy', 'the Guardian', 'Saintess'. I cannot remember the last time someone said my name only because it was mine.” *Quietly:* “Would you?”",
    [
      o("noble", "Say her name, gently and plainly", "Yun Xi.", "*She closes her eyes, as if listening to a bell long after it's struck.* “Again.” *You say it again.* *She opens her eyes, and they are wet.* “Thank you. I had begun to think it belonged to somebody else.”", "My name. In his voice. Plain and gentle. It is mine again. I did not know I had lost it.", { affection: 3, trust: 2 }),
      o("charm", "Say it as if it were a line of poetry", "*You say it slowly, as if it were the first line of a poem worth finishing.*", "*A faint flush rises in her cheeks.* “That is not how one says a name, Sect Master. That is how one says a vow.” *She looks away, then back.* “...Do not stop saying it that way.”", "Like a vow. He said my name like a vow. I am blushing at the rail like a girl. Disgraceful. Lovely.", { affection: 3, awe: 1 }),
      o("intimate", "Take her face in your hands and say it softly", "*You take her face gently in both hands and say her name, softly, close enough that it is only for her.*", "*The mist rises around you both, silver and clinging.* *She lays her hands over yours.* “Again,” *she whispers.* “And then again. I have a hundred years of not hearing it to make up for.”", "A hundred years. He will say it a hundred years. I will not be 'the Fairy' to him ever again.", { affection: 3, trust: 1, awe: 1 }),
    ]
  ),
];

export const MOMENTS: Record<string, CompanionMoment[]> = {
  linyue: LINYUE,
  waner: WANER,
  qingxue: QINGXUE,
  shenlian: SHENLIAN,
  ruoxi: RUOXI,
  qingcheng: QINGCHENG,
  sutang: SUTANG,
  luchen: LUCHEN,
  hanfeng: HANFENG,
  yunxi: YUNXI,
};
