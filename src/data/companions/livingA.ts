// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Pack A: linyue, waner, qingxue, shenlian, ruoxi. Speech uses “curly quotes”, *actions* in asterisks.
import type { CloseScene, HangoutScene, LivingTogetherPack, SceneOption, Vignette } from "../../types/companionStory";

const o = (
  tone: SceneOption["tone"],
  label: string,
  prompt: string,
  reply: string,
  thought: string,
  deltas: SceneOption["deltas"]
): SceneOption => ({ tone, label, prompt, reply, thought, deltas });

const h = (
  activity: HangoutScene["activity"],
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  options: SceneOption[]
): HangoutScene => ({ activity, feeling, title, scene, options });

const close = (title: string, scene: string, options: SceneOption[]): CloseScene => ({ title, scene, options });

const v = (title: string, text: string, thought: string): Vignette => ({ title, text, thought });

/* ------------------------------------------------------------------ Lin Yue */
// Loves: herb walks, stargazing. Dislikes: sparring (she can't stop treating you mid-bout).

const LINYUE: LivingTogetherPack = {
  companionId: "linyue",
  hangouts: [
    h(
      "tea",
      "likes",
      "Fortunes at the Bottom of the Cup",
      "*On the terrace Lin Yue swirls the dregs of your cup three times, upends it on the saucer and peers at the leaves with great seriousness.* “An auntie at the Azure Mist teahouse taught me to read these.” *She frowns, turns the saucer a little, frowns harder.* “...That one is a bridge. Bridges are good. I've decided bridges are good.”",
      [
        o("noble", "Ask her to read the leaves honestly", "Read them honestly. I'd rather know.", "*She hesitates, then points at a dark clump.* “That's a knot. A hard thing, coming.” *She sets the saucer down gently.* “But it's near the rim, and the rim is where the cup ends. You get past it.”", "He wanted the truth, even from tea leaves. So I gave him the hopeful kind of truth. Healers are allowed that.", { affection: 1, trust: 2 }),
        o("charm", "Read her cup, and find only good things", "My turn. *You take her cup and study it.* A long road, a full house, and someone who drinks your bitterest tonics without complaint.", "*She laughs into her sleeve.* “You made all of that up.” *She takes the saucer back and studies it anyway.* “...I'm keeping it. You can't take a fortune back once it's read.”", "Every fortune I was ever told ended at the Script’s page. He read my cup and found a long road. I know he invented it. I'm going to believe it out of spite.", { affection: 2, trust: 1 }),
        o("villain", "Tell her the leaves never decide anything", "Leaves don't decide anything, Lin Yue. Whoever reads them does.", "*She looks at you over the saucer, very still.* “Then I'll read yours every day, and I'll only ever find bridges.” *She refills your cup with a small, stubborn smile.*", "If the reader decides, I'm going to be a very biased reader. That's not fate. That's medicine.", { affection: 1, awe: 2 }),
      ]
    ),
    h(
      "spar",
      "dislikes",
      "One Move to Break a Hold",
      "*She asked for this herself: one simple move, in case anyone ever grabs her again. In the Martial Arena you take her wrist slowly, she twists exactly as you showed her, and you let yourself go down.* *She is on her knees beside you in an instant.* “Did I hurt you? Let me see… no, hold still, I heard something click…”",
      [
        o("noble", "Tell her that was perfect, and to do it again", "Nothing clicked. That was perfect. Again, and this time don't stop to check.", "*She does it again, flawlessly, and then stops to check anyway.* “I can't help it. Every time you fall I'm already counting the bandages.” *She sits back on her heels.* “I'll learn it. I just won't enjoy it.”", "I wanted to be less breakable. It turns out I also want everyone else to be less breakable. That's a problem in an arena.", { affection: 1, trust: 1 }),
        o("charm", "Let her examine you, and groan theatrically", "*You groan.* I think you'd better check everything. Thoroughly.", "*She pokes your ribs, hard.* “You're perfectly fine and you know it.” *She does check your wrist, though, for much longer than necessary.*", "He was teasing. I checked anyway. I'll never be a fighter, but I'll always be a very thorough healer.", { affection: 1 }),
        o("villain", "Tell her an enemy won't wait while she checks", "If someone grabs you in earnest, you break the hold and you run. You don't kneel and take his pulse.", "*She goes quiet, then nods, jaw set.* “Break, run. Don't kneel.” *A small, unhappy pause.* “...I'm going to kneel afterwards, from a safe distance. You can't stop that part.”", "He's right, and I hate it. I'll practise until my hands know it, so my heart doesn't have to.", { trust: 2 }),
      ]
    ),
    h(
      "herbwalk",
      "loves",
      "The Bud That Opens for Her",
      "*Halfway up the ridge Lin Yue drops to her knees beside a clump of grey, tight-closed buds and forgets you exist for a full minute.* *Then she takes your hand and lays it beside hers.* “Watch. They only open for warm hands that mean no harm.” *Under her fingertip the first bud unfurls, silver-white, and she looks up at you, shining.*",
      [
        o("noble", "Ask her to teach you its name and use", "Teach me. What is it, and what does it heal?", "*She talks for the rest of the climb: night-pearl, for burns, picked only after it opens, never forced.* *At the top she realises she hasn't stopped and covers her mouth.* “Sorry. You asked. People don't usually ask.”", "He listened to every word about a flower most people step on. I could walk this ridge with him forever.", { affection: 3, trust: 1 }),
        o("charm", "Try it yourself; your bud stays stubbornly shut", "*You lay a fingertip on the next bud. It stays shut.* It seems I mean some harm.", "*She laughs so hard she has to sit down in the moss, then takes your hand between both of hers, breathes on it, and sets it back on the bud, which opens at once.* “Your hands were cold, that's all. There. Now it knows you're mine… I mean, with me.”", "I said 'mine'. On a ridge. To his face. The buds didn't care, at least.", { affection: 3, awe: 1 }),
        o("intimate", "Watch her face instead of the flower", "*You don't look at the flower. You look at her.*", "*She notices slowly, the way one notices warmth.* “...You're missing it.” *She doesn't look away either, and the bud under her fingers opens all the way.*", "The night-pearl opens for warm hands. I think I opened a little too. Nobody tell the plants.", { affection: 2, trust: 2 }),
      ]
    ),
    h(
      "cooking",
      "likes",
      "Noodles That Must Not Break",
      "*In the Spirit Kitchen Lin Yue is pulling a single strand of dough longer and longer, tongue caught between her teeth, refusing to let you near it.* “Longevity noodles. One strand, the whole bowl. If it breaks, it's bad luck.” *The strand sags dangerously.* “I need it not to break, Senior Brother. Please don't make me laugh.”",
      [
        o("noble", "Steady the far end for her without a word", "*You take the far end and hold it steady, matching her pace step by step across the kitchen.*", "*The strand stretches the length of the table, whole, and she lays it in the pot as if it were made of glass.* “Unbroken.” *A breath she's been holding for ages.* “Eat every bit of it. That's an order from your healer.”", "One long strand, whole, in his bowl. I know it's only flour. I don't care. I needed it whole.", { affection: 2, trust: 1 }),
        o("charm", "Make a very solemn face at the noodle", "*You say nothing at all. You only make a very solemn face at the noodle.*", "*She snorts, the strand snaps, and you catch both halves before they hit the floor.* “No!” *She stares at the two pieces in your hands.* “...You caught them. Both. Maybe that counts double.”", "It broke and he caught it. I'm going to decide that's even better luck. I'm the healer. I decide.", { affection: 2, awe: 1 }),
        o("villain", "Tell her you've broken stronger things than luck", "Let it break. I've broken stronger things than a superstition.", "*She stops pulling and looks at you, the dough sagging between her hands.* “I know you have.” *Softly:* “But let me have the noodle anyway. You break the big things. I'll look after the small ones.”", "He'd break the sky for me, I think. I'd still rather he ate his noodles whole.", { affection: 1, awe: 2 }),
      ]
    ),
    h(
      "stargazing",
      "loves",
      "Remedies in the Sky",
      "*On the infirmary roof Lin Yue has spread a quilt and a sheet of paper covered in tiny ink dots.* “I've been mapping them. The real names are all generals and emperors, so I gave them new ones.” *She points.* “That's Willow Bark, for headaches. That bright cluster is Sweet Clover. And that one…” *she hesitates* “…I haven't named that one yet.”",
      [
        o("noble", "Ask her to name it after the first thing she healed", "Name it after the first thing you ever healed.", "*Her fingers find her own wrist, as if checking a pulse.* “Brother's arm. He was eight and fell out of a pear tree.” *She writes it in very small characters.* “Pear Tree. It's a silly name for a star. I like it best of all.”", "I used to have only sad memories of him. He found me a happy one and put it in the sky.", { affection: 2, trust: 2 }),
        o("charm", "Suggest she name it after her bitterest tonic", "Name it after that tonic you made me drink. It's certainly bright enough to see from anywhere.", "*She shoves your shoulder, giggling.* “It was good for you!” *She writes it down anyway: Senior Brother's Ordeal.* “There. Now you can never forget it, and neither can the sky.”", "He made me laugh on a roof in the middle of the night. My map has a joke on it now. I love my map.", { affection: 3 }),
        o("intimate", "Lie back and open your arm for her", "*You lie back on the quilt and open your arm for her.* Name it from here. The view's better.", "*She settles against your shoulder, stiff, then not.* “...It's called Heartbeat,” *she says after a while, very quietly.* “Because I can hear yours. Don't laugh.”", "I named a star after his heartbeat. If anyone ever finds this map I'll have to move to the far end of the Nine Provinces.", { affection: 3, trust: 1 }),
      ]
    ),
    h(
      "market",
      "likes",
      "Haggling the Wrong Way",
      "*At the valley market Lin Yue stops at an old woman's stall of dried roots and asks the price of a bundle of goldthread.* *The woman names a sum. Lin Yue looks at her cracked hands and her thin coat, and says firmly:* “No, that's far too little. I'll give you twice that.” *Then she turns to you, mortified.* “I think I'm doing it backwards.”",
      [
        o("noble", "Pay twice the price and tell her it's her way", "*You set down the coins she offered, and a few more besides.* You're not doing it backwards. You're doing it your way.", "*The old woman tucks a sprig of sweetgrass into Lin Yue's basket for free.* *Walking away, Lin Yue holds it like a medal.* “She gave me sweetgrass. For being a terrible customer.”", "He didn't fix me. He just paid. Some people make you feel foolish for being soft. He makes it look like good sense.", { affection: 2, trust: 1 }),
        o("charm", "Offer to haggle the price up even higher", "Let me. I'll get her up to three times.", "*She giggles behind her hand as you argue the price upward with a perfectly straight face, until the old woman, laughing, refuses to take more than double.* “You lost,” *Lin Yue whispers.* “You never lose anything. I'm going to treasure this.”", "He lost an argument on purpose to make an old woman laugh. I'll remember that longer than the goldthread.", { affection: 2, awe: 1 }),
        o("intimate", "Buy the little flower-press she glanced at", "*While she's busy at the stall you buy the small wooden flower-press two stalls down and slip it into her basket.*", "*She finds it on the road home and stops walking.* “You saw me looking. I looked for one breath.” *She hugs it to her chest.* “No more squashing violets in your sutras. ...Mostly.”", "One breath, and he saw. I'm starting to think he sees everything about me. I'm starting not to mind.", { affection: 2, trust: 1 }),
      ]
    ),
  ],
  firstKiss: close(
    "In Front of the Whole Queue",
    "*Noon at the infirmary, and the queue of scraped knees and sprained wrists stretches out of the door and across the yard.* *Lin Yue ties off a splint, looks up, sees you at the gate, and sets down her bandage roll with great care.* “Last time it was pouring, and nobody could see, and I hid my face in your collar afterwards.” *She crosses the yard in front of every single patient, ears already scarlet, and stops before you.* “I'm not hiding today, Senior Brother. I've decided.”",
    [
      o("noble", "Stay where you are and let her finish deciding", "*You stay exactly where you are, in full view of the queue, and let her come the last step.*", "*She rises on her toes and kisses you in broad daylight, and not quickly at all this time.* *Somebody in the queue drops a crutch.* *She turns to face them all, crimson and perfectly steady.* “Next patient, please.”", "I kissed him in front of eleven patients and a goat. I used to apologise to doors. I don't know who this girl is. I like her.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether this one is medicine too", "Is this one medicine too?", "*She laughs, which ruins her composure entirely, and kisses you anyway, still laughing.* “No,” *she says against your mouth.* “That one's just me. Medicine is what you'll need once they've all finished staring.”", "He remembered what I said in the rain. He remembers every silly thing I say. I'm going to keep saying them.", { affection: 3, awe: 1 }),
      o("intimate", "Meet her halfway, in front of everyone", "*You cross the rest of the yard and meet her halfway, in front of everyone.*", "*She catches both your sleeves as if you might escape and kisses you with the sun on her face and her whole heart in it.* *The queue breaks into ragged applause.* *She starts to hide her face in your chest, then thinks better of it and lifts her chin.* “...No. I said I wasn't hiding.”", "Applause, in my infirmary, for me. I'll pretend to be cross about it for a week. I won't manage a day.", { affection: 3, trust: 1 }),
    ]
  ),
  kisses: [
    v(
      "Arms Full of Jars",
      "*Lin Yue comes down the herb-terrace steps with five jars stacked to her chin, sees you, and stops.* “Hold these. No, hold the bottom one.” *While your hands are full she rises on her toes and kisses the corner of your mouth, quick as a sparrow.* “There. Now you can't do anything about it.” *She takes the jars back and trots off, ears pink.*",
      "I planned that for three days. The jars were a strategy. Healers can be strategic."
    ),
    v(
      "One Umbrella, Too Small",
      "*Rain catches you both on the road back from the village, and her umbrella is far too small for two.* *She solves it by standing very close, then closer, and when you look down she's already looking up.* “It's raining,” *she whispers, as if that explains everything, and kisses you while the drops drum on the oil-paper.*",
      "'It's raining' is not a reason. It turns out it's an excellent reason."
    ),
    v(
      "Goodnight, Checked Twice",
      "*At the infirmary door she kisses you goodnight, then takes your wrist, frowning.* “Your pulse is fast. That's my fault. I should see whether it settles.” *She kisses you again, checks again, and shakes her head gravely.* “Worse. I'll have to keep you under observation.”",
      "Medically, kissing him makes his pulse worse. I'm going to need a very long study."
    ),
  ],
  firstNight: close(
    "Two Pillows, Not Hidden",
    "*An ordinary night: no fated date, no lantern, only calm-heart tea going cold in her little room beside the herb terrace.* *Two pillows lie side by side on her bed, set out plainly, and Lin Yue stands beside them twisting her sleeve.* “Under the lotus canopy I pretended to be asleep at dawn so you wouldn't leave yet. I've felt silly about it ever since.” *Then, very small and very steady:* “I don't want to pretend any more. Stay tonight, Senior Brother. Stay until morning, and be here when I wake.”",
    [
      o("noble", "Promise you'll be there when she opens her eyes", "I'll be here when you wake. And you won't have to pretend anything.", "*She lets out a breath she seems to have held for weeks and lays your hand over her heart, where it is racing.* “No pretending. Not even a little.” *She reaches up and blows out the lamp, and in the dark you hear her laugh, shy and pleased, at nothing at all.*", "I asked him out loud to stay, and he said yes. It was that simple. Why did I think it would be hard?", { affection: 3, trust: 2 }),
      o("charm", "Ask gravely which pillow is yours", "*You look from one pillow to the other with great seriousness.* Which one's mine?", "*She covers her face with both hands and laughs until her shoulders shake.* “The one I plumped four times.” *She lowers her hands and holds them out to you.* “...Come and find out which. I'm not telling.”", "He asked which pillow was his, as if he didn't already know. I'm going to plump it every night.", { affection: 3, awe: 1 }),
      o("intimate", "Kiss the inside of her wrist, where the pulse is", "*You take her wrist and press your lips to the inside of it, right where she always takes yours.*", "*Her breath leaves her all at once.* “That's my technique,” *she whispers, and draws you down beside her, and the lamp gutters out behind the screen.* *Near dawn she wakes, finds you still there, and goes back to sleep smiling, without pretending at all.*", "He took my pulse with his mouth, and in the morning he was still there. Both of those are going in my notes. In code.", { affection: 3, trust: 1 }),
    ]
  ),
  nights: [
    v(
      "Resting Pulse",
      "*You wake to find Lin Yue propped on one elbow, watching your mouth, her lips moving as she counts.* *Caught, she doesn't look away.* “Breaths, not pulse. I know your pulse.” *A shy, pleased smile.* “Eleven to the minute when you're asleep, and you sigh on the fourth. Every time. I've checked three nights running.”",
      "Eleven breaths and a sigh on the fourth. Su Tang would pay a fortune for that. She's not getting it. It's the sound of a morning I didn't have to be afraid."
    ),
    v(
      "Rain on the Roof Tiles",
      "*Rain on the roof tiles, a single lamp, and Lin Yue asleep with her ear on your chest, one hand fisted in your robe as if you might drift away.* *Once, half-waking, she murmurs,* “...still counting,” *and goes back to sleep.* *You don't move until the rain stops, and it doesn't stop until morning.*",
      "I fell asleep counting his heartbeat. I never get far. There's always more of it."
    ),
  ],
  reactions: {
    breakthrough: {
      text: "*A paper crane lands on your windowsill, a little lopsided.* “I felt the mountain's qi shift and nearly dropped a whole tray of tinctures. Congratulations, Senior Brother! ...Come and let me check your meridians anyway. Please.”",
      thought: "He climbs and climbs. I'll be at the bottom of every step with bandages, just in case.",
    },
    breakthroughFailed: {
      text: "*Lin Yue is waiting outside your seclusion chamber with a blanket, a bowl of warm broth and very red eyes she blames on the stove smoke.* “Drink first. Talk later, or never, whichever you want.” *She sits down beside you on the step and doesn't leave.*",
      thought: "I can't fix a failed breakthrough. I can fix cold hands and an empty stomach, so I'll start there.",
    },
    welcomeBack: {
      text: "*The infirmary door bangs open and Lin Yue is halfway across the yard before she remembers to be dignified.* “You were gone two whole days. I kept your tea warm for the first one, and I checked the road every hour of the second.” *She grabs your sleeve and doesn't let go.*",
      thought: "Two days. I counted the hours. I'll pretend I didn't.",
    },
    guardianWon: {
      text: "*She is already turning your arm to the light, searching for wounds.* “They say you beat it alone. I don't care how strong it was. Sit down so I can look.” *Only when she finds nothing does she let herself smile.* “...You were wonderful. Now sit.”",
      thought: "Everyone cheered. I counted his scratches. Someone has to.",
    },
  },
};

/* ------------------------------------------------------------------ Ye Wan'er */
// Loves: tea (intrigue), the market (a stage full of strangers). Dislikes: herb walks (no plot).

const WANER: LivingTogetherPack = {
  companionId: "waner",
  hangouts: [
    h(
      "tea",
      "loves",
      "The Language of the Pour",
      "*On the terrace Wan'er pours your tea and stops the stream exactly at the halfway mark, watching you over the spout.* “In my father's house every pour was a message, my saint. Brimming meant 'leave now'. A finger short meant 'I am watching you'. Half meant…” *she sets the pot down, smiling* “…well. Guess~”",
      [
        o("noble", "Guess honestly: half means stay", "Half means stay.", "*Her smile falters for one heartbeat, then returns, softer.* “Half means stay. I poured that cup once, at fourteen, and nobody understood it.” *She nudges the cup toward you.* “Drink it all, darling. Then I'll pour you another half.”", "He read a cup nobody in that house could read. I have never wanted to be understood so badly, or been so frightened of it.", { affection: 3, trust: 2 }),
        o("charm", "Answer by pouring hers a finger short", "*You take the pot and pour her cup a finger short of the brim.*", "*She laughs, delighted, and turns the cup in her fingers.* “‘I am watching you.’ Oh, you wicked man. You learn languages faster than spies do.” *She drinks it slowly, holding your gaze the whole time.*", "He answered in the language of a house that never wanted me, and made it sound like a love letter.", { affection: 3, awe: 1 }),
        o("villain", "Fill her cup to the brim, and smile", "*You fill her cup until it trembles at the brim, and smile your gentlest smile.*", "*Her eyes go wide, then glitter, and she drains it without spilling a drop and sets it down upside down.* “Leave? Now? Too bad, darling. I've already paid for the whole season.”", "He told me to leave in the most elegant way possible. It was a test. He knows I never walk out of a good play.", { affection: 2, awe: 2 }),
      ]
    ),
    h(
      "spar",
      "likes",
      "The Villainess Never Fights Fair",
      "*In the Martial Arena Wan'er has agreed to spar on one condition: no rules.* *Within three exchanges she has thrown sand, feigned a twisted ankle, and tried to unpin your sash with the tip of her fan.* “What?” *She twirls out of reach, utterly unrepentant.* “You said no rules, my saint. I simply listened.”",
      [
        o("noble", "Answer every trick cleanly until her fan is yours", "*You don't answer a single trick. You keep fighting cleanly until her fan is in your hand.*", "*She stares at her empty fingers, then bursts out laughing.* “Unfair! You beat cheating with honesty. Do you know how insulting that is?”", "I used every trick I know. He used none. I'm going to need better tricks, or worse ones.", { affection: 1, awe: 2 }),
        o("charm", "Feign an injury right back at her", "*You stagger, clutch your side, and sink to one knee with a pained gasp.*", "*She drops her guard and darts in at once, all concern, and you tap her chin with two fingers.* “...Oh, you liar.” *She is radiant.* “Again. Do it again, I want to study the gasp.”", "He fooled me with my own trick, and I ran to him. I'd better not tell him how fast I ran.", { affection: 2, trust: 1 }),
        o("villain", "Use her own sand trick against her", "*You flick a toe of sand at her hem and step in while she's watching it.*", "*She ends up flat on the flagstones with your hand beside her head, looking up at you as if you'd brought her jewellery.* “You cheated.” *A slow, pleased smile.* “For me. How thoughtful.”", "He sank to my level just to win. He stooped so beautifully on my account. I’ll be insufferable about it for a week.", { affection: 2, awe: 1 }),
      ]
    ),
    h(
      "herbwalk",
      "dislikes",
      "A Walk With No Plot",
      "*Halfway up the ridge Wan'er sits down on a rock, opens her parasol, and refuses to go any further.* “There's no plot, my saint. The trees just stand there. The birds have no motives.” *She flicks a beetle off her crimson hem.* “I've been on this mountain an hour and nobody has betrayed anyone. How do you bear it?”",
      [
        o("noble", "Sit with her and point out the quiet things", "*You sit beside her and point out a hawk, a fox's den, and a pine split by lightning that healed around the scar.*", "*She listens with her chin on her hand, unconvinced.* “The pine is a decent character. Survived something, kept growing.” *A sigh.* “It's still a dreadful play. The company is acceptable.”", "A tree that healed around its scar. He didn't say it was about me. He didn't have to. Rude.", { affection: 1, trust: 1 }),
        o("charm", "Invent a scandal among the pines", "That pine is courting the birch, but the birch has eyes for the oak, and the oak is very old and very rich.", "*She sits up straight.* “And the birch is only pretending, isn't she. She wants the oak's sunlight.” *She points her parasol at the next tree.* “Go on. What about that sullen one?”", "Thirty more steps up the ridge because of a love triangle among trees. He knows exactly how to walk me anywhere.", { affection: 1, awe: 1 }),
        o("villain", "Leave her to the beetles and walk on", "Then stay with the beetles. I'll tell you how the summit ends.", "*She lasts eleven breaths before she's hurrying after you, holding her hem out of the mud and complaining the entire way.* “Abandoned on a rock. Like a heroine. I hated it.” *She is, however, smiling.*", "He walked away and I followed. I'm going to have words with myself about that.", { awe: 1 }),
      ]
    ),
    h(
      "cooking",
      "likes",
      "Act One: The Pan Catches Fire",
      "*In the Spirit Kitchen Wan'er has tied her sleeves back with a crimson cord and is directing the stove like a stage, while the cook hides behind a sack of rice.* “The oil enters stage left, the pork is our tragic hero…” *The pan catches fire.* *She gazes at the flames, enchanted.* “Oh. A climax.”",
      [
        o("noble", "Smother the fire, then slide her a fresh pan", "*You set a lid on the pan, wait, and slide a fresh one across the stove.* Act two. From the top.", "*She takes up the chopsticks again, oddly docile, and the second batch comes out only slightly blackened.* *She presents it on a plate with a bow.* “The critics will be cruel. Eat it anyway.”", "Nobody ever let me try again in that house. Fail once and you were furniture. He just slid me a new pan.", { affection: 2, trust: 1 }),
        o("charm", "Applaud the flames, slowly", "*You applaud the flames slowly.* Bravo. Most cooks never reach a climax in act one.", "*She curtsies to the burning pan.* “Thank you, thank you. Pacing is everything.” *Then she nudges you with her hip.* “Now put it out, darling, the cook is crying.”", "He applauded my disaster. I've had worse reviews from men who meant them.", { affection: 2, awe: 1 }),
        o("intimate", "Stand behind her and guide her hands", "*Once the fire is out you stand behind her and guide her hands through the stirring, slow and even.*", "*She goes very quiet for her, which is to say she only hums.* “This is a very effective method of instruction,” *she murmurs, leaning back into you.* “I may need to burn things more often.”", "I learned to stir pork. I will claim to have learned nothing, so he has to teach me again.", { affection: 2, trust: 1 }),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Scandals of the Constellations",
      "*On the roof, wrapped in a crimson shawl, Wan'er has decided the official star-lore is far too dull.* “That's a loyal general? No, darling. He's a disgraced chamberlain who poisoned his brother for a hairpin.” *She points elsewhere.* “And that little cluster is the brother's widow, plotting. Look how she glitters.”",
      [
        o("noble", "Ask how the widow's story ends", "And the widow? How does her story end?", "*She's quiet for a moment.* “Badly, usually. Audiences like widows to end badly.” *She tilts her head against your shoulder.* “I've decided to rewrite her. She leaves. She takes the hairpin. She opens a teahouse.”", "I gave a star a better ending than the one written for me. He listened as if it mattered which ending she got.", { affection: 2, trust: 1 }),
        o("charm", "Invent a constellation just for her", "That one, with the red star at its heart. That's the Enchantress on the Wall, eating someone else's peach.", "*She laughs, a real, unlovely snort she covers too late.* “That's slander. It was a very good peach.” *She studies the red star.* “...She looks happy, up there.”", "He put me in the sky, with a stolen peach. The most accurate portrait anyone has ever made of me.", { affection: 2, awe: 1 }),
        o("villain", "Point out the chamberlain got away with it", "Your chamberlain got the hairpin and the throne. Nobody up there ever punished him.", "*Her eyes gleam in the dark.* “No, they didn't, did they.” *She settles back on her elbows, pleased.* “This is why I watch the sky with you. You always pick the right villain.”", "He sided with the chamberlain without a flicker. If I didn't already adore him, that would do it.", { affection: 1, awe: 2 }),
      ]
    ),
    h(
      "market",
      "loves",
      "A Different Woman at Every Stall",
      "*At the valley market Wan'er is a grieving widow at the silk stall, a minor princess at the jeweller's and a stern merchant's wife at the fishmonger's, and she wins a discount at all three.* *Between stalls she hooks her arm through yours, glowing.* “Your turn, my saint. At the next stall you're my husband, and you're terribly jealous. Ready? Curtain up~”",
      [
        o("noble", "Play along, then quietly pay a poor seller in full", "*You play the jealous husband to perfection, then on the way out slip the tired old seller the rest of her price.*", "*She saw. Of course she saw.* “You undid my best work,” *she murmurs, not at all annoyed.* “The saint can't switch off even for a market. ...It's very attractive, darling. Don't tell anyone I said so.”", "He played villain for me and saint for her in the same breath. I've never seen a better double role.", { affection: 2, trust: 2 }),
        o("charm", "Throw yourself into the role, with flourishes", "*At the lantern stall you take her hand, glare at the seller, and demand to know why he's smiling at your wife.*", "*The poor man gives her the lanterns for nothing just to make you leave.* *Around the corner she presses her face into your shoulder, shaking with laughter.* “Too good. Far too good. Now I'll never know if you were acting.”", "His jealousy was perfect. Too perfect. I want to provoke the real thing just to compare.", { affection: 3, awe: 1 }),
        o("intimate", "Keep the role on all the way home", "*On the road home you don't let go of her arm, and you keep calling her 'wife' long after the stalls are out of sight.*", "*Halfway up the mountain she finally says,* “The play's over, darling.” *She doesn't let go either.* “...I'm only pointing out that the play is over.”", "He kept the role on. I kept letting him. I need to find out which of us is the better actor.", { affection: 3, trust: 1 }),
      ]
    ),
  ],
  firstKiss: close(
    "Fan Lowered at Noon",
    "*The noon bell, and the whole sect is filing across the main courtyard toward the dining hall when Wan'er steps into your path, fan open over the lower half of her face, as always.* “On the gate wall I kissed you with nobody watching but the plum wine, my saint. Very private. Very tasteful.” *She snaps the fan shut and tucks it into her sash, and without it her face looks oddly young.* “I'm bored of private. No fan, no screen, no script. Just me, in daylight, choosing you in front of every gossip on the mountain.”",
    [
      o("noble", "Stand still and let the whole courtyard watch", "*You stop where you are, in full view of the courtyard, and wait for her.*", "*She rises on her toes and kisses you in front of the entire sect, unhurried, with nothing performed in it at all.* *A tray of dumplings hits the flagstones somewhere behind you.* *When she pulls back her eyes are bright and furious.* “You didn't even look round to see who was watching. Cruel man. That's worse than gentle.”", "No fan. Everyone saw my real face, and he never once glanced at the crowd. Only at me.", { affection: 3, trust: 2 }),
      o("charm", "Critique her timing: half the sect is on the stairs", "Your timing's off. Half the sect is still on the stairs.", "*She laughs, outraged, and then actually waits, tapping one foot, until the last disciple reaches the courtyard.* “Better?” *She pulls you down by the collar and kisses you while the whole sect forgets how to walk.* “Ten out of ten,” *she breathes.* “Full house.”", "He made me wait for a full house, and he was right. Never let it be said I can't take a note.", { affection: 3, awe: 1 }),
      o("villain", "Make her wait, then take her chin before them all", "*You don't move. You let her wait, in front of everyone, until her breath catches; then you take her chin between two fingers and kiss her.*", "*She melts against you with a sound the whole front row hears and she will later deny.* “You made me wait,” *she whispers.* “In public. On my big entrance.” *She doesn't let go of your robe.* “...Do it again. Slower. The back rows missed it.”", "He outplayed me in front of the whole sect. Let them talk. I want them to.", { affection: 3, awe: 2 }),
    ]
  ),
  kisses: [
    v(
      "Behind the Painted Screen",
      "*While a visiting envoy drones on in the hall, Wan'er hooks two fingers in your sleeve and draws you behind the painted screen for exactly the length of his longest sentence.* *She kisses you thoroughly and steps back out before he reaches the end of it.* “He didn't notice,” *she whispers, delighted.* “Nobody ever notices the best scenes.”",
      "The envoy said 'esteemed' four times. I kissed him through all four. Best audience I've ever sat through."
    ),
    v(
      "Plum Wine, Second-Hand",
      "*She takes a sip of plum wine and, instead of swallowing, leans over and kisses you so you taste it too.* “The vintage of the year I was born,” *she purrs.* “I thought you should try it the proper way.” *She licks the last drop from her own lip.* “Verdict?”",
      "He said it was sweet. He wasn't talking about the wine. I'm going to ration the bottle."
    ),
    v(
      "A Standing Ovation",
      "*Word comes up the mountain that a scheming elder's plan has collapsed exactly as you said it would.* *Wan'er doesn't clap. She takes your hand and kisses each knuckle in turn, slow as a standing ovation.* “Bravo, my saint. Bravo. Bravo.” *She bites the last one, gently.* “Encore.”",
      "Applause is for strangers. For him I do this instead."
    ),
  ],
  firstNight: close(
    "The Door, Not the Window",
    "*Near midnight Wan'er knocks on your door, which she has never once done; she usually comes in through the window.* *No paint, no fan, her hair down and plain, a single lamp in her hand.* “I'm not here for an encore, my saint. No crimson gauze, no ribbon, no third act.” *Her voice is very quiet, which is how you know it's true.* “I'd like to fall asleep before the end of the story for once, and wake up with you still there, and not be interesting at breakfast. Will you let me stay till morning?”",
    [
      o("noble", "Take the lamp, and draw her in from the cold", "*You take the lamp from her hand, set it down, and draw her in out of the corridor's chill.*", "*She steps in as if onto a stage she has never seen.* “No applause,” *she whispers, closing the door behind her.* “If you applaud I'll kill you.” *She curls into your side with not a single line prepared, and before the lamp burns down she is asleep, one hand fisted in your robe.*", "I came in through the door like an honest woman and fell asleep like one. Nobody will ever believe it, and I'll never tell.", { affection: 3, trust: 2 }),
      o("charm", "Promise her the dullest breakfast of her life", "Stay. I promise breakfast will be the dullest scene you've ever sat through.", "*A breath of real laughter escapes her.* “Dull. Heavens, yes. Plain rice and you with your hair in a mess.” *She steps closer, fingers in your collar.* “That beats the dry well, darling, and I've treasured the dry well.” *You reach past her to shut the door.*", "He offered me a boring morning. He wants me when I’m boring. I don’t know what to do with that. I'm going to be so dull for him.", { affection: 3, awe: 1 }),
      o("intimate", "Kiss her without a word, and let the lamp go out", "*You say nothing at all. You take her face in your hands and kiss her, and let her lamp tip and gutter out.*", "*In the dark she laughs, shaky, against your mouth.* “No dialogue at all. How daring of you, darling.” *Then her hands are in your hair and she isn't laughing any more.* *At dawn she is still there, hair everywhere, and makes no move at all to slip out before you wake.*", "No lines, no light, no exit before morning. I've never stayed for the quiet part of a play. It's the best part.", { affection: 3, trust: 1 }),
    ]
  ),
  nights: [
    v(
      "Breakfast in Borrowed Silk",
      "*The next morning Wan'er strolls into breakfast wearing your outer robe, sleeves rolled four times, belt knotted into a bow.* *Three disciples drop their chopsticks.* *She sits beside you, steals your tea, and murmurs,* “Reviews are coming in, darling. The public is shocked. Simply shocked~”",
      "I could have worn my own robe. Where would be the theatre in that?"
    ),
    v(
      "Narrated to Sleep",
      "*In the dark she lies with her head on your chest, narrating the day back to you in a lazy whisper: who lied at dinner, who'll fall by spring, who looked at you too long.* *Her sentences grow slower, and slower, and stop in the middle of a scandal.* *You lie awake a while, listening to the enchantress of the Crimson Moon snore very softly.*",
      "I fell asleep mid-sentence. I never fall asleep before the end of a story. I trust him to finish it."
    ),
  ],
  reactions: {
    breakthrough: {
      text: "*A crimson note slides under your door, smelling of plum wine.* “Another realm, my saint? The audience is on its feet. ...Fine, I'm on my feet. Come and take your bow in my chambers.”",
      thought: "Every time he climbs, the play gets bigger. I'm going to need a better seat.",
    },
    breakthroughFailed: {
      text: "*Wan'er is sitting on the floor outside your seclusion chamber, back against the door, fan closed in her lap.* “Every great play has a bad night, darling. The ones that matter come back the next evening and burn the house down.” *She doesn't mock you once, and she doesn't leave until you open the door.*",
      thought: "Heaven pushed him back down. I'll remember that. I have a very long memory and nothing but time.",
    },
    welcomeBack: {
      text: "*You find her lying across your desk among your papers as if she's been there all along.* “Two days, my saint. Two. I nearly had to be interesting all by myself.” *She hooks your belt with one finger and pulls you closer.* “Never do that again without telling me the plot.”",
      thought: "I was bored for two whole days. I'd forgotten how much I hate it.",
    },
    guardianWon: {
      text: "*She meets you at the gate with slow, deliberate applause, one clap for every step you climb.* “What a finale. The beast had no idea what play it was in.” *She leans close.* “Next time, darling, I want a closer view. I'll bring wine.”",
      thought: "He killed a guardian as if folding a letter. I've never been so glad to be on the right side of him.",
    },
  },
};

/* ------------------------------------------------------------------ Su Qingxue */
// Loves: sparring, stargazing (secretly romantic). Dislikes: the market (flattery and haggling).

const QINGXUE: LivingTogetherPack = {
  companionId: "qingxue",
  hangouts: [
    h(
      "tea",
      "likes",
      "Graded, Out of Ten",
      "*This time Su Qingxue sits on the terrace with her hands folded and the tea service set in front of you, not her.* “You have watched me brew eleven times, Sect Master. Today you brew, and I evaluate.” *She produces a small notebook.* “I will be fair. I will also be strict.”",
      [
        o("noble", "Brew it exactly as she does", "*You brew it exactly as she does: water just off the boil, leaves measured, the first pour discarded.*", "*She tastes, sets the cup down, and writes.* “Point one: correct temperature. Point two: correct timing. Point three…” *she hesitates* “…you remembered I discard the first pour. The Grand Elder took tea from my hands for sixteen years and never saw it. Nine.”", "He watched closely enough to learn the one step nobody sees. I gave him nine. I wanted to give ten. Ten is for no one.", { affection: 2, trust: 1 }),
        o("charm", "Brew it your own way and dare her to mark it", "*You brew it your own way, faster and hotter, and slide the cup across with a smile.* Mark it as you see fit.", "*She tastes it and frowns at the cup, then at you.* “It is wrong in every particular.” *She drinks it all.* “...It is also very good. I do not understand how. Seven, for insolence.”", "Wrong in every particular and very good. That describes the Sect Master entirely. I will not write that down.", { affection: 2, awe: 1 }),
        o("intimate", "Keep your hands round hers on the warm cup", "*You hand her the cup and keep your hands around hers until she has its warmth.*", "*Her ears go scarlet.* “Point one: the cup is warm. I can confirm this without assistance.” *She does not take her hands away.* “...Point two is withdrawn.”", "I had a point two. It was a rebuke. It is gone now and I cannot remember it.", { affection: 1, trust: 1 }),
      ]
    ),
    h(
      "spar",
      "loves",
      "Her Sword in Your Hand",
      "*At first light in the Martial Arena Su Qingxue offers you her frost sword, hilt first, and takes up a willow branch for herself.* “I have studied my forms in water and in mirrors. I have never seen them from the front.” *Frost feathers the blade where your hand closes on it.* “Use my style against me, Sect Master. Do not hold back. I need to see where I am weak.”",
      [
        o("noble", "Fight her honestly, in her own style", "*You take the Azure Peak opening stance, exact to the angle, and fight her with her own forms, holding nothing back.*", "*She loses the branch on the twelfth exchange and stands breathing hard, eyes alight in a way you've rarely seen.* “Point one: the fourth form leaves the left knee open. Point two: you are terrifying with my sword.” *She is almost smiling.* “Again. Immediately.”", "I saw myself from the front, through his hands. Twelve exchanges. I learned more than in a year of mirrors.", { affection: 3, trust: 2 }),
        o("charm", "Show her the single flaw, then let her fix it", "*You strike once, slowly, at the gap below her guard, and stop.* There. That's the only one.", "*She stares at the frosted tip resting at her ribs.* “That one. Since I was nine.” *She resets, closes the gap, and nods to you, cheeks bright with cold and something else.* “Again. Try it now.”", "Thirteen years with one flaw, and he showed me in a single strike instead of letting me lose to it. I could do this all morning.", { affection: 3, awe: 1 }),
        o("intimate", "Return her sword and raise her wrist by hand", "*At the end you hand back her sword, step behind her, and lift her wrist a finger's width higher.*", "*She goes perfectly still.* “That angle.” *Her voice is clipped and her ears are crimson.* “It is not the seventh-form angle. It is a new one. I will need it several times.” *You do. She does not memorise it on the first attempt, or the third.*", "I memorised it on the first attempt. I lied twice. They are the only lies I have ever told him.", { affection: 2, trust: 1, awe: 1 }),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "Frost-Lilies Above the Treeline",
      "*High on the ridge, where the pines thin and frost lingers in the shade, Su Qingxue stops beside a clump of pale blue lilies growing straight out of the ice.* “Frost-lily. It blooms only where nothing else will. Our healers paid well for them.” *She kneels but does not pick one.* “I used to think they were proud. Now I think they simply had nowhere else to grow.”",
      [
        o("noble", "Leave them unpicked, as she has", "Then let them grow where they are. We'll find our herbs lower down.", "*She rises and looks at you a moment longer than she needs to.* “Agreed.” *On the way down she walks closer to you than the path requires.*", "He did not take one. He could have taken them all. I keep finding things he leaves unbroken.", { affection: 2, trust: 1 }),
        o("charm", "Tell her they look like they chose the cold", "They look like they chose the cold. And are quietly pleased about it.", "*She considers the lilies, then you.* “That is an absurd thing to say about a plant.” *A pause.* “...It is also correct. I withdraw 'nowhere else to grow'.”", "Chose the cold, and quietly pleased. He was not talking about the lilies. I am choosing not to notice.", { affection: 1, awe: 1 }),
        o("intimate", "Tuck a wind-snapped bloom behind her ear", "*You find one lily already snapped by the wind and tuck it behind her ear.*", "*Frost crackles faintly at her collar.* “That is not regulation.” *She doesn't remove it; she wears it all the way down the mountain and pretends very hard not to.*", "It was already broken, so it does not count. I put it between the pages of my sword manual. That does not count either.", { affection: 2, trust: 1 }),
      ]
    ),
    h(
      "cooking",
      "likes",
      "Frost Qi in the Kitchen",
      "*A summer heat wave has the Spirit Kitchen sweltering, and the cook has begged Su Qingxue for help.* *She stands over a basin of sweetened milk with two fingers extended, brow furrowed, frost spreading across it in neat rings.* “I was trained to freeze an enemy's blood, Sect Master. Not to make dessert.” *A pause.* “...Do you think the disciples will want it shaved fine or coarse?”",
      [
        o("noble", "Fine, and serve the youngest disciples first", "Fine. And the youngest disciples first; they've been in the sun all day.", "*She nods once as if receiving orders, and shaves it with her sword's edge, flawless and translucent.* *When the little ones cheer for the Saintess, she turns away so they cannot see her face.* “Point one: this is a misuse of technique. Point two: I would do it again.”", "They cheered for dessert, not for a duel. I did not know I wanted that until I had it.", { affection: 2, trust: 1 }),
        o("charm", "Ask for a jasmine bowl named after her", "Make one bowl with jasmine. We'll call it the Saintess's Mercy.", "*She frowns.* “Saintesses do not have mercy. We have rulings.” *She makes it anyway, perfectly, and watches you eat every spoonful.*", "The Saintess's Mercy. A foolish name. I will make it again tomorrow.", { affection: 2, awe: 1 }),
        o("villain", "Say her elders would call it frivolous", "Your elders would call this frivolous. A waste of a righteous art.", "*Her jaw tightens, and then, very deliberately, she freezes a second basin.* “My elders hoarded spirit stones and called it prudence. I am making dessert for children. I know which of us is frivolous.”", "He provoked me on purpose. It worked. I am glad it worked.", { affection: 1, trust: 1 }),
      ]
    ),
    h(
      "stargazing",
      "loves",
      "Point Four Is Not Navigational",
      "*On the roof of the Scripture Tower Su Qingxue has brought a star chart from Azure Peak and a lantern hooded down to a sliver.* “For navigation,” *she says firmly.* “Point one: the Herdsman. Point two: the Weaver, across the river of stars. Point three: once a year a bridge of magpies lets them meet.” *She stops.* “Point four is not navigational. I will skip it.”",
      [
        o("noble", "Ask to hear point four anyway", "Tell me point four. I won't put it in any report.", "*She looks at the chart, not at you.* “Point four: as a child I believed it. I used to wish the magpies would build a bridge to somewhere I was wanted.” *She rolls the chart up very neatly.* “That is all. It is not navigational.”", "I have never told anyone point four. He did not laugh. He only moved a little closer, which is worse.", { affection: 3, trust: 2 }),
        o("charm", "Supply point four yourself, very romantically", "Point four: the Weaver spends the other three hundred and sixty-four nights pretending not to care, and fools no one.", "*She turns, slowly, with frost forming along the edge of the chart.* “That is a slanderous interpretation.” *She does not turn back to the stars.* “...And entirely accurate. You will not say it again.”", "He decoded me with a children's legend. I am going to burn that chart. I am going to keep that chart forever.", { affection: 3, awe: 1 }),
        o("intimate", "Sit close enough that your shoulders touch", "*You don't ask for point four. You simply sit close enough that your shoulder rests against hers.*", "*She stiffens for three breaths. On the fourth she leans, minutely.* “Point four,” *she says to the sky, very quietly,* “is that they would rather have one night than none.”", "I said point four aloud. To the sky, technically. The sky will not repeat it.", { affection: 3, trust: 1 }),
      ]
    ),
    h(
      "market",
      "dislikes",
      "Eleven Lies at One Stall",
      "*At the valley market a silk merchant recognises the Azure Peak saintess and launches into flattery so lavish that Su Qingxue's hand drifts toward her hilt.* *She is counting under her breath.* “Point nine: that colour does not 'bring out my eyes'. Point ten: no saintess has ever worn this. Point eleven…” *She turns to you, rigid.* “Sect Master. Why do people come here voluntarily?”",
      [
        o("noble", "Pay a fair price and lead her out of the crowd", "*You name a fair price, pay it without bargaining, and steer her gently out of the crowd.*", "*Out in the quiet lane she exhales.* “You did not argue with him once.” *She examines the silk, which is, in fact, a good colour.* “...Thank you. I would have drawn on him by point fourteen.”", "He took me out of that market like a man lifting a blade out of a fire. I am grateful. I will never go back.", { affection: 1, trust: 2 }),
        o("charm", "Tell the merchant she's inspecting honest prices", "*You lean over and murmur to the merchant that the lady is conducting an official inspection of honest pricing.*", "*The merchant goes grey and halves his price.* *Su Qingxue stares at you, then at him, and, very slightly, her mouth twitches.* “I have not conducted an inspection in months. ...That was satisfying.”", "He turned my own title on a liar. I should disapprove. I am recording it as a successful tactic.", { affection: 1, awe: 1 }),
        o("villain", "Fold your arms and let her keep counting", "*You fold your arms and let her keep counting.*", "*At point seventeen the merchant flees behind his own bolts of silk.* *She turns to you, sword still sheathed, but not by much.* “You let that happen on purpose.” *A pause.* “...I would like it noted that I did not draw.”", "He wanted to see what I would do. I did nothing. I am proud of nothing. Markets are a trial.", { awe: 1 }),
      ]
    ),
  ],
  firstKiss: close(
    "A Matter of Record",
    "*Midday on the Scripture Tower steps, disciples passing up and down, and Su Qingxue stops you two steps from the top and opens her notebook.* “Correction to an earlier statement, Sect Master. In the snow I said that it did not happen.” *She closes the notebook with a snap.* “It happened. It was not a tactical error. I am going to do it again, here, in daylight, so that it is a matter of record and I cannot take it back.” *Frost glitters at her fingertips; she does not look round to see who is watching.*",
    [
      o("noble", "Stand perfectly still on the step", "*You stand perfectly still on the step and let her.*", "*She kisses you carefully, precisely, in full view of the whole stair, and then a second time, much less precisely.* *When she steps back the frost on her fingers has melted to water, and three disciples are studying the sky with great concentration.* “...Record amended.”", "I withdrew a false statement in public. The elders said that is the hardest thing a cultivator can do. It was easy. The snow was the hard part.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether this goes in the notebook", "Will this be going in the notebook?", "*Her ears flame.* “The inspection notebook. Under ‘Irregularities’.” *A pause.* “It will need its own page. Possibly two.” *She kisses you to stop you asking, which does not work, so she kisses you again until it does, while the whole stair finds somewhere else to look.*", "I filed it as an irregularity. The true entry goes in the other book, the one with no volume number, which he does not know exists.", { affection: 3, awe: 1 }),
      o("intimate", "Lift her chin a finger's width as she leans in", "*As she leans in you lift her chin a finger's width, the way you'd correct a stance.*", "*She makes a small sound of protest that dissolves halfway through, and the kiss that follows is not careful at all, and lasts long enough that someone on the stair coughs.* *She does not let go.* “That angle,” *she whispers.* “...I have memorised it. Let them cough.”", "He corrected my form in front of the whole Scripture Tower. He was right. It was the correct angle.", { affection: 3, trust: 1 }),
    ]
  ),
  kisses: [
    v(
      "A Salute After Practice",
      "*At the end of her morning practice Su Qingxue sheathes her sword, crosses the arena and kisses you once, briefly, exactly as she would salute.* *Then she bows.* “Good morning, Sect Master.” *She returns to the rack as if nothing has happened, and misses the hook twice.*",
      "A morning salute. Regulation, in a sense. Nobody need know I invented the regulation."
    ),
    v(
      "Frost on Your Lips",
      "*She kisses you in the cold of the gate tower and leaves a faint rime of frost on your lower lip.* *She stares at it, mortified.* “That is involuntary.” *She leans in and kisses it away, which melts it, and then has to do it again because it has formed once more.* “...This could take some time.”",
      "I cannot control my qi when he kisses me. I have chosen to regard this as further training."
    ),
    v(
      "Return It in Person",
      "*In the dim stable before dawn, with the column forming outside, Su Qingxue takes your hand, turns it over and kisses the palm, then closes your fingers over it.* “Keep that. Return it to me in person.” *She is mounted before you can answer, and does not look back, which is how you know.*",
      "I have never given a man anything before a battle. I have never wanted anyone so badly to come back."
    ),
  ],
  firstNight: close(
    "A Letter in Nine Points",
    "*After the night bell Su Qingxue arrives at your chamber with a sealed letter, presses it into your hands, and stands at attention while you read.* *Nine numbered points in her strictest calligraphy: that the night her sword lay on the far side of the room was not an exception; that she would like it to become the rule; that she has risen before the dawn bell every day of her life. Point nine says only: ‘I would like to stay until morning. All of it. I will not be practising at the window. I have no further points.’* *When you look up, her hands are clasped so tightly the knuckles are white.*",
    [
      o("noble", "Answer her point by point, formally", "*You fold the letter and answer formally:* Point one, received. Point two, agreed. Point nine... accepted, with all my heart.", "*Her breath leaves her in a rush, and her composure goes with it.* “You numbered it,” *she says, half laughing, half something else.* “You actually numbered it.” *She unbuckles her sword, lays it on the far side of the room without being asked, and you close the door behind her.*", "He answered in my own form. I came prepared for anything except being understood so exactly.", { affection: 3, trust: 2 }),
      o("charm", "Ask how many drafts it took", "How many drafts?", "*Her chin lifts.* “Fourteen.” *Then, much more quietly:* “The first thirteen tried to explain why. This is what was left when I removed everything that was not true.” *She reaches for the ties of her outer robe, and the candle gutters.* *At dawn the bell rings, and she does not move.*", "Fourteen drafts. I told him. I am finished hiding things from him, and I slept through the dawn bell to prove it.", { affection: 3, awe: 1 }),
      o("intimate", "Unclasp her hands, one finger at a time", "*You set the letter aside and unclasp her white-knuckled hands, one finger at a time, and kiss each one.*", "*By the last finger she is trembling, and the water in the washbasin has skinned over with ice.* “That is not in the letter,” *she whispers.* “...Continue anyway.” *The lamp goes out under her hand, and in the grey of morning her hand is still in yours.*", "There was no point ten. There did not need to be. There was only the morning, and he was in it.", { affection: 3, trust: 1 }),
    ]
  ),
  nights: [
    v(
      "Frost Ferns on the Window",
      "*You wake to find every pane of the window covered in fine frost ferns that weren't there at midnight.* *Su Qingxue is sitting up with the sheet held to her collarbone, staring at them in dismay.* “That is my qi. I have not lost hold of it in my sleep since I was six.” *She lies back down, very deliberately, against your side.* “I find I do not mind.”",
      "Something in me relaxed so far in the night that the frost escaped. Good. Let it."
    ),
    v(
      "A Hand Like a Hilt",
      "*Su Qingxue sleeps on her back, perfectly straight, as if lying in state.* *But somewhere in the night her hand finds yours and closes around it the way it closes around a hilt: firm, sure, not letting go.* *In the morning she claims it was a reflex. She doesn't let go then, either.*",
      "I have only ever held one thing that firmly. Now I hold two."
    ),
  ],
  reactions: {
    breakthrough: {
      text: "*A folded note in precise calligraphy is pinned to your door with a small spike of ice.* “Point one: congratulations. Point two: your qi shook the arena racks loose. Point three: I would like to spar with you at your new realm at once.”",
      thought: "He climbs and I chase. That is acceptable. That is, in fact, ideal.",
    },
    breakthroughFailed: {
      text: "*Su Qingxue sits down beside you on the seclusion step without a word and lays her sword across both your knees.* “I failed my first great breakthrough at sixteen. It was in the Red Register by noon, and I trained alone in the snow for a month so no one would see my face.” *Quietly:* “Do not do that. Train with me instead.”",
      thought: "I have no comfort to offer, only company. I hope that is a kind of comfort. I will learn the other kind if I must.",
    },
    welcomeBack: {
      text: "*She is at the gate when you arrive, which she claims is coincidence, though there is a fine rime of frost on her shoulders from standing still so long.* “Point one: you were gone two days. Point two: the sect did not fall. Point three…” *she stops, and looks at you* “…I would prefer that you did not do that again.”",
      thought: "Two days without a sparring partner. That was the only reason. I have decided that was the only reason.",
    },
    guardianWon: {
      text: "*She studies the scorch marks on your sleeve, then you, with fierce concentration.* “Point one: that was reckless. Point two: it was also magnificent.” *A pause.* “I have no point three. I would merely like to stand here a moment longer.”",
      thought: "I wanted to be beside him on that field. Next time I will be. I am informing no one; I am simply going.",
    },
  },
};

/* ------------------------------------------------------------------ Shen Lian */
// Loves: herb walks, cooking (a kitchen is only a furnace with less dignity). Dislikes: stargazing.

const SHENLIAN: LivingTogetherPack = {
  companionId: "shenlian",
  hangouts: [
    h(
      "tea",
      "likes",
      "A Tea That Diagnoses",
      "*On the terrace Shen Lian pours you a cup of something cloudy and amber, then sits back with her chin on her hand to watch you drink.* “Seven herbs, child. Each tastes different depending on what's wrong with you.” *Her eyes narrow.* “So. Bitter, sweet, or faintly of cinnamon?”",
      [
        o("noble", "Answer honestly: faintly of cinnamon", "Cinnamon. Faintly.", "*She sets her cup down with a click.* “Cinnamon means you haven't slept properly in three nights and you've been circulating qi at the third watch.” *She refills your cup.* “Drink another. And tonight you sleep, little Sovereign, or I'll come and make you.”", "Cinnamon. I knew it. He looks rested because he's a liar with excellent skin.", { affection: 2, trust: 1 }),
        o("charm", "Say it tastes of nothing but good company", "It tastes of good company, Elder Shen. Nothing else.", "*She laughs, low and pleased, and wags a finger at you.* “That's not a symptom, child, that's a line.” *She tops up your cup.* “It's a good line. I'll allow it once.”", "He flirted with my diagnostic tea. Either a very healthy man or a very sick one. I'll need more data.", { affection: 2, awe: 1 }),
        o("villain", "Lie, and say it's perfectly sweet", "Sweet. Perfectly sweet.", "*She narrows her eyes, a teacher waiting for a student to get there.* “Sweet means perfect health, and nobody is perfectly healthy, so you're lying.” *She smiles like a cat.* “And lying to your physician is the most interesting symptom of all.”", "He lied to my face and let me catch it. Testing me, the brat. I passed.", { affection: 1, awe: 2 }),
      ]
    ),
    h(
      "spar",
      "likes",
      "Thirty-Six Points, Lightly",
      "*In the Martial Arena Shen Lian refuses a weapon.* “I don't break bodies, child. I know where they keep the switches.” *She steps in, quick as a sparrow, and taps two fingers under your collarbone; your left arm goes briefly, ridiculously numb.* “That's one. There are thirty-six. Shall we see how many you can keep from me?”",
      [
        o("noble", "Defend in earnest, but never strike back", "*You defend in earnest, conceding nothing, but make no move to strike her.*", "*She gets four more points before she stops, flushed and delighted.* “You guard your heart meridian like a man who's had it pierced before.” *She taps your chest, gently this time.* “Interesting. We'll talk about that over something stronger than tea.”", "Five points in a hundred exchanges, and he never once struck back. Gentle hands on a monster. Fascinating.", { affection: 2, trust: 1 }),
        o("charm", "Catch her wrist and press a point of your own", "*On her next lunge you catch her wrist and press the point just inside it, the one that makes the fingers curl.*", "*Her hand curls helplessly and she stares at it, then at you.* “Who taught you that one?” *A slow, wicked smile.* “Never mind. Do it again, slower. Purely for my notes.”", "That point isn't in any manual this side of the Sanctuary. He used it like a caress. I'm going to need a cold bath.", { affection: 2, awe: 1 }),
        o("intimate", "Lower your guard and let her find every point", "*You lower your guard entirely and let her find each point in turn.*", "*She works her way along your arm and shoulder with two warm fingertips, slower and slower.* “That's not sparring, little Sovereign, that's surrender.” *She lingers on the last point, just under your jaw.* “...I accept.”", "Thirty-six points. I counted every one of them twice. Professionally.", { affection: 2, trust: 1 }),
      ]
    ),
    h(
      "herbwalk",
      "loves",
      "On Her Knees in Good Silk",
      "*Halfway along the ridge Shen Lian stops dead, nostrils flaring, then drops to her knees in her best emerald silk and starts digging with her bare hands.* “Smell that, child? No, get down here and smell it properly.” *She drags you down by the sleeve, face alight, soil to the wrists.* “Ghost-ginseng. Sixty years old if it's a day. I haven't smelled one since I was younger than you look.”",
      [
        o("noble", "Dig beside her, sparing every root hair", "*You kneel and dig beside her, slowly, easing the soil from every hair-fine root.*", "*She watches your hands more than the root.* “No hurry, no greed, not one root torn.” *The ginseng comes free whole, and she cradles it like an infant.* “My master dug like that. I haven't met anyone else who does.”", "He dug the way she did. I nearly said so. I'll say so another day, when my voice is steadier.", { affection: 3, trust: 2 }),
        o("charm", "Mourn her ruined silk and lost dignity", "Your silk is ruined, Elder Shen. And your dignity is somewhere under that rock.", "*She doesn't even look up.* “Dignity is for elders who never found anything worth kneeling for.” *She thrusts the muddy root under your nose, grinning.* “Smell. That's what good sense smells like, when you've had it longer than this mountain has had a roof.”", "Mud to the elbows and he still looked at me as if I were the rarest thing on the ridge. Sixty-year ginseng, my foot.", { affection: 3, awe: 1 }),
        o("intimate", "Brush the soil from her cheek when she looks up", "*When she finally looks up, triumphant, you brush a streak of soil from her cheekbone with your thumb.*", "*She goes still, root in hand.* “That's a very bad time to do that, child. My hands are full and filthy.” *She doesn't move away.* “...Do it again on the way down, when they're clean.”", "He touched my face in the dirt and my pulse forgot its manners. I'll blame the altitude.", { affection: 2, trust: 1 }),
      ]
    ),
    h(
      "cooking",
      "loves",
      "The Kitchen Is a Furnace Too",
      "*In the Spirit Kitchen Shen Lian has taken every burner, three clay pots bubbling, a stick of incense timing each, and the head cook taking notes behind her in awed silence.* “Medicinal hotpot, child. Angelica for the blood, goji for the eyes, black chicken for whatever you've been doing to your meridians.” *She hands you a cleaver, beaming.* “Ginger. Fine as hair. If you bruise it, I'll know.”",
      [
        o("noble", "Cut the ginger fine as hair, unhurried", "*You cut the ginger into threads so fine they curl, and lay them out for her inspection.*", "*She lifts one to the light and actually sighs.* “Not one bruise.” *She sweeps them into the pot and pats your cheek with a hand that smells of star anise.* “I'd marry you for your knife work alone, child. Lucky for you I have other reasons.”", "I said marry. In front of the cook. He didn't flinch. The cook did.", { affection: 3, trust: 1 }),
        o("charm", "Bruise one slice on purpose while she watches", "*You flatten one slice with the side of the cleaver, very deliberately, while she's watching.*", "*She gasps as if you'd struck a child.* “You monster.” *She confiscates the cleaver, nudges you aside with her hip and finishes the ginger herself, scolding all the while.* “Now stand there and watch. Closely. Closer.”", "He did it to get me close enough to scold. It worked perfectly. I'm furious and I'm humming.", { affection: 2, awe: 1 }),
        o("intimate", "Stand behind her while the pots simmer", "*While the pots simmer you stand behind her, and when she leans back against you, you stay.*", "*She keeps her eyes on the incense.* “Two more fingers of incense. Don't move.” *She doesn't either, and when the incense burns down she lets it burn a little longer.*", "I let the broth go a hair over time. First time in twenty years. Worth it.", { affection: 3, trust: 1 }),
      ]
    ),
    h(
      "stargazing",
      "dislikes",
      "Stars Don't Do Anything",
      "*On the roof Shen Lian sits wrapped in two shawls with a warming pill dissolving in her tea, glaring at the sky.* “They don't heal, child. They don't even burn properly. They just hang there being admired, like Sanctuary elders.” *She sniffs.* “And the dew is ruining my silk. Remind me why we're up here?”",
      [
        o("noble", "Tell her the old herbals time harvests by them", "The old herbals time half their harvests by those stars. Moonvein only in the Plough's season, frostroot under the Hare.", "*She turns her head slowly.* “...That's true. I'd forgotten that was true.” *She looks up with marginally less hostility.* “Fine. They're a calendar. A very pretentious calendar.”", "He found the one way to make the sky useful to me. Still cold. Still dull. Less dull.", { affection: 1, trust: 1 }),
        o("charm", "Offer to warm her hands, for medical reasons", "Your hands are freezing. Purely as a medical matter, give them here.", "*She narrows her eyes at you, then surrenders both hands.* “Don't use my lines on me, child.” *She inches closer anyway.* “...Excellent circulation. I'll stay for exactly one more star.”", "He used my own bedside manner on me. Insufferable. Effective. I stayed for nine stars.", { affection: 1, awe: 1 }),
        o("villain", "Agree they're useless, and stay anyway", "They are useless. I just like watching you sulk at them.", "*She opens her mouth to argue, closes it, and huffs a laugh into her tea.* “Cruel boy.” *She drinks.* “...It's the sulking that's keeping me warm, you know.”", "He brought me up a cold roof to watch me be bad-tempered. Offended or flattered? I chose both.", { awe: 1 }),
      ]
    ),
    h(
      "market",
      "likes",
      "The Herb-Seller's Worst Morning",
      "*At the valley market Shen Lian picks up a dried lingzhi, sniffs it, snaps a sliver off with her thumbnail and tastes it while the seller watches in horror.* “Smoked to fake its age, dyed with tea to fake its colour, and you're asking a hundred stones?” *She smiles, terribly.* “Child, would you like to tell him what this actually is, or shall I?”",
      [
        o("noble", "Tell him gently, then buy his real roots", "*You tell the man quietly what it is, then point out the three genuine roots at the back of his stall and pay full price for those.*", "*Shen Lian watches the seller go from defiant to sheepish to grateful.* “You let him keep his face and still took his best stock.” *She tucks the roots into her sleeve.* “I'd have had him in tears. Your way's cheaper.”", "He's kinder than me and he still won. I'll never get used to that, and I'll never stop watching him do it.", { affection: 2, trust: 1 }),
        o("charm", "Let her finish him, and enjoy the show", "Oh, you tell him, Elder Shen. I wouldn't miss it.", "*She does, at length and in exquisite clinical detail, until a crowd has gathered and the seller is offering his whole stock at cost just to make her stop.* *She hands you the parcel, glowing.* “Now that, child, was a very good morning.”", "He gave me an audience and let me be dreadful. A man who enjoys my worst side. I'll have to keep him.", { affection: 2, awe: 1 }),
        o("intimate", "Slide the plain jade hairpin into her hair", "*While she's terrorising the herb stall you buy the plain jade hairpin she lingered over two stalls back, and slide it into her hair.*", "*She touches it, and for a moment the sharp tongue has nothing to say.* “I haven't been given anything frivolous in a hundred years.” *A crooked smile.* “...It's crooked. Leave it.”", "A plain jade pin. I've worn phoenix gold at Sanctuary feasts. I'll wear this one until it breaks.", { affection: 2, trust: 1 }),
      ]
    ),
  ],
  firstKiss: close(
    "Without a Single Pretext",
    "*Noon in the Alchemy Hall courtyard, every apothecary on the mountain at the drying racks and a junior reciting dosages aloud, when Shen Lian crosses the flagstones to you with no cup in her hand at all.* “That warming tonic was a lie, child. The dose was perfect. I've been inventing doses ever since.” *She lifts your chin with one finger, exactly as she did then, in full sight of the whole hall.* “No cup this time. No dose, no science, no excuse. Let them all write it down.”",
    [
      o("noble", "Hold still and let her, in front of them all", "*You hold still in the middle of the courtyard and let her.*", "*She kisses you slowly, thoroughly, eyes open, while the recitation of dosages stops dead mid-word.* *Then she turns to the gaping juniors without letting go of your collar.* “Well? Twelve grains, not ten. Carry on.”", "Every kiss I ever stole came with an excuse attached. Not this one. In front of my students, too. Wonderfully indecent.", { affection: 3, trust: 2 }),
      o("charm", "Ask if she's sure there's nothing left to test", "Nothing to test at all, Elder Shen? Not even a little?", "*Her eyes glint.* “Nothing. Obviously nothing, you dreadful…” *She gives up on the insult and kisses you instead, in front of everyone, and forgets it entirely.* “...Nothing,” *she repeats afterwards, dazed, to the silent courtyard.* “Back to work, all of you.”", "He made me say it plainly in front of the whole hall. Nobody has made me say anything plainly in decades. I'm furious and I'm smitten.", { affection: 3, awe: 1 }),
      o("intimate", "Take her pulse first, the way she takes yours", "*Before she can lean in, you take her wrist, two fingers on the pulse, exactly as she does to you.*", "*She laughs, outraged and breathless, and kisses you anyway, wrist still in your hand, in front of the whole hall.* “Using my own technique on me. In public.” *She does it again.* “Your diagnosis, little Sovereign?” *You tell her: racing. She doesn't deny it.*", "Racing, he said. Of course it was. A century and a half of composure, undone by two fingers on my wrist and forty witnesses.", { affection: 3, trust: 1 }),
    ]
  ),
  kisses: [
    v(
      "Ginger and Smoke",
      "*Shen Lian is bent over a simmering furnace when you come in, and without turning round she holds up a hand: wait.* *Then she straightens, catches your collar and kisses you, warm and quick, tasting of ginger and smoke.* “There. Now go away. I've eleven minutes on this pill and you're terrible for my concentration.”",
      "Eleven minutes. I needed three of them to stop smiling. The pill came out perfect anyway."
    ),
    v(
      "An Unproven Remedy",
      "*She finds a bruise on your forearm from the morning's spar and clicks her tongue.* “Careless.” *She rubs a dab of salve into it, then bends and kisses the mark, very lightly.* “Old village remedy,” *she says, deadpan.* “Completely unproven. I'll need to repeat it daily.”",
      "It isn't a remedy. I made it up on the spot. He knew. He held out his other arm."
    ),
    v(
      "Behind the Drying Racks",
      "*In the herb store, between racks of hanging angelica, Shen Lian pulls you out of sight of the doorway and kisses you slowly, with the air of a woman who has never once worried about getting caught.* *A junior apothecary's footsteps pass by outside.* “Breathe through your nose, child,” *she murmurs.* “Angelica's good for the lungs.”",
      "Half the hall has already seen me kiss him at noon. Hiding behind the angelica is purely for the thrill of it."
    ),
  ],
  firstNight: close(
    "The Furnace Goes Out",
    "*In twenty years of exile Shen Lian has never once let her furnace go cold; she says a good fire is the only thing that never left her.* *Tonight, in the east wing, you watch her bank the coals and then smother them, until the red glow fades to nothing.* *She turns to you in the dark, unpinning her hair.* “The twin cauldron had its night, child, and two fine pills to show for it. Tonight there's no formula and no pretext.” *A low, rueful laugh.* “Just an old woman who'd like, for once, to wake beside someone instead of a fire. Stay till morning.”",
    [
      o("noble", "Offer to keep her warm while the fire is out", "Then let me keep you warm instead. Tonight, and every night you let the fire go out.", "*She stops with one pin still in her hair.* “That,” *she says unsteadily,* “is a dreadful, sentimental thing to say.” *She drops the pin, crosses the dark, and pulls you down onto the cushions with her.* *In the morning the furnace is still cold, and she does not light it until noon.*", "He offered to replace my furnace. I'll mock him for it for a century, once I've finished being undone by it.", { affection: 3, trust: 2 }),
      o("charm", "Remind her which of you is the elder", "Old woman? I seem to recall I'm the elder here.", "*She laughs outright, warm in the cooling room.* “Oh, don't you dare pull rank in my own bedchamber.” *She hooks a finger in your sash and tugs.* “Elder or not, little Sovereign, tonight you'll do as you're told. And you'll still be here at breakfast.”", "He's older than the Sanctuary and he still lets me give the orders. I'll never understand him, and I'll never stop trying.", { affection: 3, awe: 1 }),
      o("intimate", "Draw out the last of her hairpins yourself", "*You cross to her and draw out the last of her pins yourself, letting her hair fall heavy over your hands.*", "*She closes her eyes and lets out a long, slow breath.* “Mm. Good hands.” *She opens them again, and there is no teasing in them at all.* “No instructions tonight, child. I want to see what you do without them.” *She draws you down into the dark, and does not let you go until the sun is on the shutters.*", "No instructions. A century of tending my own fire, and tonight I let someone else tend it.", { affection: 3, trust: 1 }),
    ]
  ),
  nights: [
    v(
      "Strictly Academic",
      "*You wake to the scratch of a brush.* *Shen Lian is sitting up against the headboard in nothing but your inner shirt, writing rapidly in a small notebook she slaps shut the moment you stir.* “Research,” *she says primly.* “Circulation, sleep posture, rate of recovery. Strictly academic.” *She will not, under any circumstances, let you read it.*",
      "Page one: ‘He smiles in his sleep.’ Not academic. He's never seeing it."
    ),
    v(
      "Cold Feet",
      "*In the small hours Shen Lian hisses awake.* “Your feet are ice, child. Dreadful circulation for a man of your realm.” *She tucks them firmly between her calves, scolding all the while, and is asleep again before she's finished the sentence, one arm thrown across your chest like the bar on a gate.*",
      "Cold feet, warm hands, steady heart. I'll keep the whole patient."
    ),
  ],
  reactions: {
    breakthrough: {
      text: "*A pill arrives in a jade box, still warm, with a note in sharp brushwork.* “For the meridian strain you're pretending not to feel. Congratulations, little Sovereign. Come to the east wing tonight so I can examine you properly.”",
      thought: "Another realm. His channels must be screaming. I'll be thorough. Very thorough.",
    },
    breakthroughFailed: {
      text: "*Shen Lian sits on the edge of your bed with your wrist in her hand while the night candle burns down past two marks, saying nothing.* “Bruised, not torn. You'll try again in a month and walk through it.” *She still doesn't let go.* “...And if you ever frighten me like that again, child, I'll poison your tea.”",
      thought: "I've told a hundred men they were dying without a tremor. Telling him he was fine nearly broke my voice.",
    },
    welcomeBack: {
      text: "*She is at the furnace when you return, and she doesn't look up.* “Two days. Your herbs went unwatered, your disciples went unscolded, and I had nobody to examine.” *She finally turns, smoke on her cheek, and pulls you in by the collar.* “Don't vanish on your physician, child.”",
      thought: "I kept a pot of congee warm for him for two days. It's glue now. I'll never tell him.",
    },
    guardianWon: {
      text: "*She meets you at the infirmary door with her sleeves already rolled.* “A guardian, alone? Of course you did.” *She inspects your ribs with cold, quick, competent hands.* “Not a scratch. Disgusting. ...Well done, little Sovereign. Now sit still.”",
      thought: "No wounds to treat. I'm almost disappointed. I'm far more relieved than I'll ever show.",
    },
  },
};

/* ------------------------------------------------------------------ Bai Ruoxi */
// Loves: sparring, cooking (Frostveil stew). Dislikes: tea (sitting still with tiny cups).

const RUOXI: LivingTogetherPack = {
  companionId: "ruoxi",
  hangouts: [
    h(
      "tea",
      "dislikes",
      "Cups Too Small to Hold",
      "*On the terrace Bai Ruoxi sits in her best approximation of stillness, which is not still at all: one knee jogging, fingers drumming her bracer.* *She drinks her tea in one swallow, sets the tiny cup down, and regards it with open hostility.* “Third cup. Each one is a thimble.” *A pause.* “What is the purpose of this. Strategically.”",
      [
        o("noble", "Call it a stance: stillness, held like horse stance", "It's a stance. You hold stillness the way you hold the horse stance. Nobody enjoys the first hour.", "*She considers that with real seriousness, sits up straighter, plants both feet, and lasts eleven breaths before she grabs the pot.* “Weak. I am weak at this. Noted.”", "Eleven breaths. Terrible. I will improve. I will hate it the entire time.", { affection: 1, trust: 1 }),
        o("charm", "Swap her thimble for a full rice bowl", "*You take her thimble away and fill a rice bowl to the brim instead.*", "*She looks at the bowl, then at you, and drains it in three long swallows.* “Better.” *She holds it out for more.* “That was not a compliment. It was a supply report.”", "He gave me a bowl instead of a lecture. That is the correct way to conduct tea.", { affection: 1 }),
        o("villain", "Make it a contest: first to fidget loses", "Then let's make it a contest. First to fidget loses.", "*Her eyes light, and for a full incense stick she sits like carved stone while you sip calmly.* *Then a beetle lands on her hand and she slaps the table so hard the cups jump.* “...That was an ambush. It does not count.”", "I lost to a beetle. I will tell no one. I will practise stillness. In secret.", { affection: 1, awe: 1 }),
      ]
    ),
    h(
      "spar",
      "loves",
      "Your Glaive, My Bare Hands",
      "*In the Martial Arena at dawn Bai Ruoxi holds out her frost glaive to you, haft first.* “You fought me unarmed the first day. Today I fight you unarmed. My weapon is yours.” *She sinks into a low Frostveil stance, and for the first time in weeks she is grinning.* “Do not go easy. If you go easy, I will know, and I will not speak to you for three days.”",
      [
        o("noble", "Wield it as she would, and hold nothing back", "*You take her glaive, find its balance in two swings, and come at her with everything it can do.*", "*She dodges eight strikes, catches the ninth on her bracers and goes down on the tenth, laughing up at the sky with her chest heaving.* “Ten. You learned my weapon in two swings.” *She holds out her hand to be pulled up.* “Again. I need eleven.”", "He fought me with my own glaive better than anyone in my clan's hall ever did. I was not angry. I was happy. That is new.", { affection: 3, trust: 2 }),
        o("charm", "Plant the glaive and meet her bare-handed", "*After one exchange you plant the glaive in the sand and step in with empty hands, matching her.*", "*She stops dead.* “Those are not the terms.” *Then she grins wider and comes at you, and it turns into a brawl so fast and close that you both end up sprawled in the dust.* “...Draw,” *she pants.* “I will accept a draw. Once.”", "He threw away the advantage so we were even. Even is the only way I ever want to win.", { affection: 3, awe: 1 }),
        o("intimate", "Pin her, and hold the pin a moment too long", "*On the last exchange you pin her to the flagstones with the glaive's haft across her shoulders, and you don't let go at once.*", "*She glares up at you, breathing hard, and doesn't struggle.* “Pinned.” *Her grip shifts on nothing.* “...Count it. Out loud. Slowly.” *You count to ten. She does not try to break it once.*", "Ten counts. I could have broken it at three. I did not. That is a loss I will not be marking on any wall.", { affection: 3, trust: 1 }),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "The Ridge as a Race",
      "*Bai Ruoxi has turned the herb walk into a race.* *By the time you reach the top of the ridge she is already there, basket crammed with every green thing in sight, sitting on a boulder and barely out of breath.* “Forty-one plants. I do not know what any of them are.” *She holds out the basket.* “Which are medicine and which are weeds. I want to know what I won.”",
      [
        o("noble", "Sort them for her, naming each one", "*You sit beside her and sort the basket, naming each plant and what it's for.*", "*She listens with the focus she gives a new stance.* “Twenty-six medicine. Fifteen weeds. Twenty-six is a win. Fifteen is a lesson.” *She pockets one small blue flower that is neither, and does not explain.*", "Twenty-six. I will learn all their names. Next race I pick only the right ones and win twice.", { affection: 2, trust: 1 }),
        o("charm", "Crown a ragged thistle as her champion", "*You hold up a ragged thistle with great ceremony.* This one's the champion. Utterly useless, and impossible to pull up.", "*She snatches it and inspects it.* “Stubborn. Spiky. Grows anywhere.” *She does not blink.* “...I am keeping it.” *It ends up in a cup on her weapon rack, and nobody is allowed to comment on it.*", "He gave me the thistle and said nothing more. He did not have to. I know what thistles are like.", { affection: 2, awe: 1 }),
        o("villain", "Tell her she won nothing; you weren't racing", "You didn't win anything. I wasn't racing.", "*She stares at you, outraged.* “Then I won by default. Default is not winning. You have ruined it.” *She stands.* “Back to the bottom. This time you race.”", "He refused to race me and somehow I lost. I will make him race me down. Then I will win properly.", { affection: 1, awe: 1 }),
      ]
    ),
    h(
      "cooking",
      "loves",
      "Frostveil Mutton, Done Right",
      "*In the Spirit Kitchen Bai Ruoxi has commandeered the largest pot, a whole leg of mutton and every onion in the store, and she is chopping with the grim precision of a glaive drill.* “Frostveil stew. Eight hours. My grandmother's way.” *She tosses you a knife.* “You do the radish. Even pieces. Uneven pieces cook uneven, and then I will know you are weak at radish.”",
      [
        o("noble", "Cut every radish to exactly the same size", "*You cut the radish into cubes so even she picks one up to measure it against another.*", "*She compares them the way she weighs two blades for balance.* “Even.” *She sweeps them into the pot and stirs, not looking at you.* “...My grandmother would have let you stay in her kitchen. She let nobody stay in her kitchen.”", "He is good at radish. I have never been more pleased about a vegetable. Eight hours. I will keep him here all eight.", { affection: 3, trust: 2 }),
        o("charm", "Ask what happens in the seventh hour", "And what happens in the seventh hour?", "*She doesn't look up from the pot.* “In Frostveil, in the seventh hour, the family sits round the pot and nobody fights.” *A pause.* “...It is the only hour nobody fights. Stay for it.”", "I asked him to stay for the seventh hour. That is the closest a Bai has ever come to begging.", { affection: 3, trust: 1 }),
        o("intimate", "Taste from her ladle and tell her it's home", "*When she holds out the ladle you taste it slowly, and tell her it tastes like a place you've never been and want to go.*", "*She stands very still, ladle in hand, steam between you.* “That is a foolish thing to say about stew.” *Her voice cracks on 'stew'.* “...Taste it again. Hour eight is better.”", "He said it tasted like home. Mine. The one I cannot go back to. I did not cry. It was the onions.", { affection: 3, trust: 1 }),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Wishes Are for Losers",
      "*On the roof Bai Ruoxi lies flat with her hands behind her head, watching for falling stars with the alertness of a sentry.* *One streaks across the sky and she points at it sharply.* “There. In Frostveil, people wish on those.” *She folds her arms.* “I never have. Wishes are for people who do not intend to win.”",
      [
        o("noble", "Offer to wish on the next one for her", "Then I'll wish on the next one. For you. You don't have to.", "*She turns her head and looks at you.* “...What would you wish.” *You don't tell her, and she waits through two more stars before she grumbles,* “Fine. Keep it. If it comes true, I will know.”", "He wished something for me. I do not know what. I am going to watch everything very carefully until I find out.", { affection: 2, trust: 1 }),
        o("charm", "Tell her to declare, not wish", "Don't wish, then. Declare. Tell that star what you intend to take.", "*She considers this, sits up, and points at the next falling star as if challenging it.* “I will beat him cleanly. Before summer.” *She lies back down, satisfied.* “That is not a wish. It is a notice.”", "A declaration, not a wish. He understood exactly. I have now served notice on the sky.", { affection: 2, awe: 1 }),
        o("intimate", "Catch her hand as she lowers it, and keep it", "*When she lowers her pointing hand you catch it, and simply keep it, resting on the roof tiles between you.*", "*She doesn't pull away, and she doesn't look at you either.* “...That is not a wish either,” *she says, two falling stars later.* “I have decided it does not need to be.”", "I did not wish. I did not need to. Some things you take, and some things you just hold.", { affection: 2, trust: 1 }),
      ]
    ),
    h(
      "market",
      "likes",
      "Every Blade on the Table",
      "*At the valley market's smithy stall Bai Ruoxi has picked up, swung and set down eleven swords in a row, each with a verdict.* “Soft.” “Brittle.” “Pretty. Useless.” *The smith is sweating.* *On the twelfth she pauses, flicks the edge, listens to it ring, and goes very quiet.* “This one,” *she says, almost reverent,* “is honest.”",
      [
        o("noble", "Buy it for her, with no ceremony at all", "*You pay the smith his price without haggling and hand her the sword, hilt first, without a word.*", "*She holds it for three exchanges of blades.* “You did not make a speech.” *She belts it at her hip.* “Good. If you had made a speech I would have had to refuse it.”", "No speech. No flattery. Just the sword. He knows the only way I can accept anything.", { affection: 2, trust: 1 }),
        o("charm", "Commission the smith to forge her a better one", "Fine work. Could you forge her one better than it, by spring?", "*The smith's chest swells.* *Ruoxi looks at you sidelong, then hands the blade back almost gently.* “Better than honest. I will hold you to that, smith. Both of you.”", "He did not buy the good sword. He ordered a better one, for later. He plans to keep me through spring. Acceptable.", { affection: 2, awe: 1 }),
        o("villain", "Tell the smith to melt down the eleven she refused", "*You nod at the eleven blades she rejected.* She's just saved your reputation. Melt those down.", "*The smith goes pale, then thoughtful, then starts pulling blades off the table.* *Ruoxi watches him, then you.* “You are worse than me,” *she says, approving.* “I only insulted them. You condemned them.”", "He backed every verdict I gave. In public. The elders never backed one. I will spar extra hard tomorrow, as thanks.", { affection: 1, awe: 2 }),
      ]
    ),
  ],
  firstKiss: close(
    "Not a Strike",
    "*Midmorning on the long mountain stair, the morning class filing past below, and Bai Ruoxi stops two steps above you, so that for once your eyes are level.* “The last time, I had scored a point and needed a prize. It was a strike. Fast. Finished before it landed.” *Her jaw is tight.* “Today I scored nothing. There is no duel. I am doing this slowly, in front of the whole class, and you are not going to dodge.” *She lifts a hand to your jaw as carefully as testing a new edge, and leans in.*",
    [
      o("noble", "Don't move; let her set the pace", "*You don't move at all. You let her set the pace, however long it takes, whoever is watching.*", "*It takes a long time; she has never practised slow.* *But she kisses you slowly anyway, while the morning class stops dead on the stair below, and when she draws back she exhales as if after a long form.* “...That was harder than any duel. Nobody won. I want to do it again until I am good at it.”", "Slow is a technique. I am weak at it. I will train it daily. With him. Only with him.", { affection: 3, trust: 2 }),
      o("charm", "Tell her she may count, if it helps", "You can count, if it helps.", "*She huffs, almost a laugh.* “One,” *she says against your mouth,* “two,” *and then she loses count entirely, for the second time in her life, and this time she is awake for it.* *Afterwards she glares at you, flushed, then at the gaping class below.* “I lost count. You did that. Nobody is to mention it.”", "I always count. I could not. I do not know what number we reached. It was more than three.", { affection: 3, awe: 1 }),
      o("intimate", "Meet her halfway, exactly as slowly", "*You meet her halfway, matching her slowness exactly, the way you'd match a partner's stance.*", "*Her hand tightens on your jaw, and for a long moment neither of you gives ground; then she does, sighing into it, leaning her whole weight against you on the narrow stair in plain sight of everyone.* “Even,” *she murmurs.* “That was even.”", "He matched me. Not ahead, not behind. Even. Even is all I ever wanted.", { affection: 3, trust: 1 }),
    ]
  ),
  kisses: [
    v(
      "A Feint, Technically",
      "*Mid-spar, with your blades locked, Bai Ruoxi darts in and kisses you, hard and quick, and while you're blinking she sweeps your leg.* *You land in the dust and she stands over you, satisfied.* “Feint.” *A pause; her ears are red.* “...It was a feint. It was also not a feint.”",
      "It worked once. It will not work twice. I will try it twice anyway."
    ),
    v(
      "Nineteen and Counting",
      "*She catches you at the arena gate and kisses your cheek, brisk as a salute.* “One.” *That evening in the corridor, another.* “Two.” *By the end of the week she has reached nineteen, keeps the tally inside her bracer, and refuses to say what happens at twenty.*",
      "Twenty is a round number. Round numbers deserve something special. I am still deciding what."
    ),
    v(
      "Snowmelt in Her Hair",
      "*After a winter spar she sits on the arena steps with steam rising off her shoulders, and when you hand her a waterskin she takes your wrist instead and pulls you down beside her.* *The kiss is slow, cold-lipped and warm, with snow melting in her hair.* “Unnecessary,” *she says afterwards, not letting go.* “Do it again.”",
      "Unnecessary things. I keep doing them with him. I have stopped counting those."
    ),
  ],
  firstNight: close(
    "The Glaive by the Door",
    "*No spar tonight, no winner, no wager.* *After the night bell Bai Ruoxi walks into your chamber, leans her frost glaive against the inside of your door, and unbuckles her bracers one by one.* “In Frostveil you leave your weapon by the door only in the house of someone you would let guard your sleep until morning.” *She sets the second bracer down, and her hands, for once, are not steady.* “At the bathhouse I had won, and I took. Tonight I won nothing, so I am asking. Let me stay. All night. Until it is light.”",
    [
      o("noble", "Promise to guard it, tonight and always", "Then I'll guard it. Tonight, and every night you leave it there.", "*She looks at the glaive, then at you, and nods once, the way she accepts terms.* “Accepted.” *She crosses the room, takes your face in both calloused hands, and kisses you with no hurry at all as the candle burns down.*", "I set down my weapon and asked instead of winning. Nothing bad happened. Something very good happened instead.", { affection: 3, trust: 2 }),
      o("charm", "Ask if this is a challenge", "Is this a challenge, Lady Bai?", "*Something like a smile breaks across her face.* “Everything is a challenge.” *She hooks her fingers in your belt and pulls.* “But tonight nobody keeps score.” *She blows out the candle herself.*", "Nobody keeps score. I said that. I, who count everything. I meant it.", { affection: 3, awe: 1 }),
      o("intimate", "Unbind her braid, strand by strand", "*You go to her and undo her braid, strand by strand, until her hair falls loose down her back.*", "*She closes her eyes and lets you, her breathing slow and uneven.* “In Frostveil only one person ever unbinds it,” *she says roughly.* “...You knew that.” *She pulls you down with her before you can answer, and the lamp gutters out.*", "Only one person, for the rest of my life. I knew when I walked in. I did not walk in by accident.", { affection: 3, trust: 1 }),
    ]
  ),
  nights: [
    v(
      "The Dawn Spar, Missed",
      "*At first light Bai Ruoxi's eyes snap open, as they have every day of her life, and she half rises for the dawn spar.* *Then she looks at you, still asleep, and very slowly lies back down.* *When you wake an hour later she is scowling at the ceiling.* “I missed the dawn spar.” *A pause.* “Han Feng will ask. Do not tell him. It was worth it.”",
      "I lay still for an hour. I could have trained. I would do it again tomorrow."
    ),
    v(
      "Back to Back",
      "*Bai Ruoxi sleeps with her back pressed to yours, like two sentries sharing a watch fire.* *Once in the night you stir, and she murmurs without waking,* “I have your back. Sleep,” *and her hand reaches behind her to find yours, and holds it until morning.*",
      "Back to back is how Frostveil soldiers sleep in hostile country. This is not hostile country. I do it anyway. It is the best way to sleep."
    ),
  ],
  reactions: {
    breakthrough: {
      text: "*Bai Ruoxi is waiting at the seclusion chamber door with her glaive already drawn.* “New realm. Good.” *She points the glaive toward the arena.* “I have new marks to make. Now.”",
      thought: "He is stronger again. I will be stronger after him. The wall can wait.",
    },
    breakthroughFailed: {
      text: "*Bai Ruoxi sits down beside you on the seclusion step and holds out her left hand, palm up: three old, white scars across the knuckles.* “Three failed breakthroughs, in Frostveil. Each time I punched the ice until it broke.” *She closes your fingers around hers.* “Do not punch anything. Hold this instead. Then we train.”",
      thought: "I have never shown anyone those scars. He needed them more than I needed to hide them.",
    },
    welcomeBack: {
      text: "*You find a fresh chalk mark on the arena wall, circled, and Bai Ruoxi beside it with her arms folded.* “Two days with no partner. I fought the training posts. I won. It meant nothing.” *She throws you a practice glaive.* “Draw. You owe me two mornings.”",
      thought: "Two mornings without him. I was faster than the posts and stronger than the posts. I was not happy.",
    },
    guardianWon: {
      text: "*Bai Ruoxi walks the length of the ground where you fought, reading every scar in the stone like a letter, then comes back and stands in front of you.* “Clean. Fast. No wasted motion.” *She ticks something off on two fingers, as if each word has been priced and paid for.* “...That was a compliment. You may keep it.”",
      thought: "I gave him a compliment outside the yearly allowance. That fight deserved it.",
    },
  },
};

export const LIVING: LivingTogetherPack[] = [LINYUE, WANER, QINGXUE, SHENLIAN, RUOXI];
