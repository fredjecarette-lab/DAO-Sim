// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Pack C: mingyue, huaqian, xiewuyou, chilian, zhaolinyu.
import type { HangoutId, HangoutScene, LivingTogetherPack, SceneOption, Vignette } from "../../types/companionStory";

const o = (
  tone: SceneOption["tone"],
  label: string,
  prompt: string,
  reply: string,
  thought: string,
  affection: number,
  trust = 0,
  awe = 0
): SceneOption => {
  const deltas: NonNullable<SceneOption["deltas"]> = {};
  if (affection) deltas.affection = affection;
  if (trust) deltas.trust = trust;
  if (awe) deltas.awe = awe;
  return { tone, label, prompt, reply, thought, deltas };
};

const h = (
  activity: HangoutId,
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  options: SceneOption[]
): HangoutScene => ({ activity, feeling, title, scene, options });

const v = (title: string, text: string, thought: string): Vignette => ({ title, text, thought });

/* ------------------------------------------------------------------ Ming Yue */

const MINGYUE: LivingTogetherPack = {
  companionId: "mingyue",
  hangouts: [
    h(
      "tea",
      "loves",
      "Tea Poured on the Right Note",
      "*The terrace at mid-afternoon. Ming Yue has laid the pipa aside for once and is listening to the kettle instead, head tilted, one finger raised for silence.* “Wait. Not yet.” *The water climbs from a hiss to a soft, rising whistle.* “There. That's a G. Tea poured below a G sulks, and above it it's shrill.” *She pours and slides the cup across as if handing over a secret.*",
      [
        o("noble", "Drink slowly and tell her it tastes in tune", "It tastes like it was poured at exactly the right moment.",
          "*She props her chin on her hand and watches you drink, absurdly pleased.* “Most people gulp, darling. You listened to it first.” *She refills your cup before it's half empty.* “Stay until the pot's gone. I'll know if you leave early. The silence changes key.”",
          "He drank it like a slow movement. I could watch that for a whole afternoon. I did.", 3, 1),
        o("charm", "Ask what note you were the day you arrived", "And what note was I, the first time you heard me?",
          "*She doesn't need to think.* “A low C. Deep as a well. Everyone else at your gate was clattering like a dropped tray.” *She sips.* “Now you're the same C with a little warmth on top. I put it there. Don't argue.”",
          "Same note. Warmer. My doing. I'm unbearable about it, privately.", 3, 0, 1),
        o("intimate", "Close your eyes and ask her to play while it cools", "*You set the cup down and close your eyes.* Play something while it cools.",
          "*A pause, then a soft rustle as she moves to sit against your side instead of across from you, and the pipa begins very low, close to your ear.* “Only while it cools, darling.” *It cools. She keeps playing.*",
          "Everyone watches my hands. He shut his eyes and listened. I nearly forgot the tune.", 3, 1),
      ]
    ),
    h(
      "spar",
      "dislikes",
      "The Arena Is Out of Tune",
      "*The arena at noon, every rack of practice blades rattling in the wind. Ming Yue stands at the edge of the sand holding a wooden sword the way one holds a dead fish.* “Darling, I agreed to come. I did not agree to enjoy it.” *Behind her two disciples cross staves with a crack, and she flinches as if struck.* “Every blow in this place lands a half-step flat. How do you think in here?”",
      [
        o("noble", "Teach her a guard set to a slow count of three", "Forget the noise. Raise the blade on one, turn on two, step on three.",
          "*She tries it, frowning, and on the third repetition her feet find the count.* “...Oh. It's a waltz. A brutish one.” *She lowers the sword.* “I still hate it. But now I hate it in time.”",
          "He turned the arena into a metre for me. Still loathsome. Slightly less.", 1, 1),
        o("charm", "Yield at the first touch and call her devastating", "*You let your sword drop at the first touch of hers.* I yield. Your technique was devastating.",
          "*She looks at the sword in the sand, then at you, eyes narrowed.* “That was a lie, darling. I heard it. Sour as vinegar.” *She drops her own sword beside it, smiling despite herself.* “A kind lie, though. Take me somewhere quiet and I'll forgive it.”",
          "He lied to get me out of there. Flat as a cracked bell, and the sweetest thing he's said all week.", 1),
        o("villain", "Show her a fight can be fought in silence", "*You step onto the sand and move without a sound.* Listen. No clatter at all.",
          "*Three passes against a disciple, and not one crack of wood; you turn every blow aside with breath alone, and the benches forget to clap.* *Ming Yue lets out a long breath.* “Now that is a terrifying piece of music, darling. All rests.”",
          "He fought in silence. Rests are the hardest notes to play. I think he plays nothing else.", 0, 0, 2),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "The Reeds That Sing Back",
      "*The ridge path after rain, the slopes thick with wild mint and bellflower. Ming Yue walks barefoot with her slippers swinging from one hand, stopping every few steps to listen to things.* “Hush, darling. The bees are humming a fifth.” *She crouches by a stand of tall hollow reeds and runs a nail along one, and it gives back a thin, pure tone.* “Oh. Oh, I want these.”",
      [
        o("noble", "Cut the reeds at the joint so they'll grow back", "*You cut five reeds cleanly at the joint, so the plant will grow again.* Which ones? I'll carry them.",
          "*She holds each one to her ear before she lets you take it.* “That one, that one, not that one, it's lying.” *She trails after you down the path humming the five notes in a row.* “I'll make you a flute, darling. You'll play it badly. I'll love it.”",
          "He cut them so they'd grow back. He even thinks about the reeds' next song.", 2, 1),
        o("charm", "Name the bellflower after the note she hummed", "That bellflower you just hummed at. From today it's called the Songstress's A.",
          "*She laughs, a lazy, delighted sound.* “Darling, it was an F sharp. You've misnamed a flower in front of a professional.” *She tucks one behind her ear anyway.* “I'll allow it. Botanists have done worse.”",
          "Wrong note. Right impulse. I'm wearing his mistake behind my ear.", 2),
        o("intimate", "Sit her on a sunny rock and tend her muddy feet", "Your feet are muddy to the ankle. Sit. Give them here.",
          "*She sits on the warm stone and, after a moment of theatrical reluctance, sets her bare feet in your lap.* “I'm a delicate instrument, darling. Mind the tuning.” *She leans back on her hands, eyes closed in the sun, humming something slow and unmistakably pleased.*",
          "Mud, sun, his hands. A three-part harmony nobody's ever written down.", 2, 1),
      ]
    ),
    h(
      "cooking",
      "likes",
      "A Recipe Sung in Rounds",
      "*The Spirit Kitchen, steaming. Ming Yue has been given exactly one task, stirring the plum sauce, and has turned it into a performance, singing the recipe to the tune of an old river round.* “Sugar on the third verse, vinegar on the fourth.” *She stirs in time.* “An old cook on the river taught it to me this way. She couldn't read a word, and she never once burned a sauce.”",
      [
        o("noble", "Learn the round and sing the fourth verse with her", "Teach me the fourth verse. I'll bring the vinegar.",
          "*She sings it once; you sing it back, and she stops stirring to stare.* “Darling, you're on pitch. Completely on pitch.” *The sauce bubbles, forgotten, and she laughs and rescues it just in time.* “That old woman would have adored you.”",
          "Her song, in his voice, in my kitchen. I need a moment. I need several.", 2, 1),
        o("charm", "Steal a taste from her spoon mid-verse", "*You lean in and taste the sauce from her spoon before she can lift it away.*",
          "*She gasps, outraged, in perfect rhythm.* “That's a rest you've stolen, darling. Thieves pay in kind.” *She holds out the spoon again, this time to your mouth, and watches you with heavy-lidded interest.* “Well? Sweet enough, or does it need another verse?”",
          "He stole from my spoon. I let him do it twice. Terrible cook. Worse chaperone.", 2),
        o("villain", "Point out she's adding the sugar a verse early", "The round says sugar on the third verse. You're still on the second.",
          "*Her spoon stops.* *She counts back under her breath, and her face turns slowly scandalised.* “...I've been singing it wrong for eighteen years.” *She looks at you with real respect.* “You caught that from one hearing, darling. That's frightening.”",
          "Eighteen years off by a verse, and he caught it in one. I must sing more carefully around him.", 1, 0, 2),
      ]
    ),
    h(
      "stargazing",
      "loves",
      "Stars, Sharp and Flat",
      "*The Inner Pavilion roof past midnight, the sky so clear the stars look close enough to tune. Ming Yue lies on a quilt with the pipa propped on her stomach, plucking one soft note for every star she points at.* “That one's a C. That one's a little sharp, poor thing.” *She pats the quilt beside her without looking.* “Come here. I need someone to tell me which ones are lying.”",
      [
        o("noble", "Tell her the old song of the Weaver's Loom", "That cluster is the Weaver's Loom. The old court astronomers swore it sings at midsummer.",
          "*She turns her head toward you, slow and interested.* “Sings? In what key?” *You tell her what the oldest records said, and she plays it softly back to the sky, note by note, as if checking.* “...They were right, darling. Somebody up there is humming.”",
          "He knows songs older than any I know. He gave me one tonight and didn't even make me pay for it.", 3, 1),
        o("charm", "Say none are lying; they're only outshone", "None of them are lying. They're just outshone tonight.",
          "*She plucks a deliberately sour note.* “Flat, darling. Shamelessly flat.” *But she's smiling at the sky, and the next note she plays is warm and very sweet.* “...Mostly flat. There was a true thing in the middle of it. I heard that too.”",
          "A silly compliment with an honest note hidden inside. He knows I'll hear both. He means me to.", 3, 0, 1),
        o("intimate", "Draw the quilt over you both and listen to her heart", "*You draw the quilt over you both and lay your ear over her heart.* My turn to count yours.",
          "*The pipa goes still.* *There is the night wind, and under your ear a pulse that has picked up very noticeably.* “...Don't you dare tell me what note that is.” *Her fingers slide into your hair and stay there.*",
          "He turned my own trick on me, and my heart skipped, and he heard it. Unforgivable. Do it again.", 3, 1),
      ]
    ),
    h(
      "market",
      "likes",
      "Busking for a Bolt of Silk",
      "*The valley market on a feast day, loud with drums and hawkers. Ming Yue has stopped before a silk-seller's stall and is fingering a bolt of night-blue star-silk with open longing.* “Twelve silver, darling. Robbery.” *She glances at the crowd, at her pipa, and back at the merchant with a slow, dangerous smile.* “Hold my cup. I'm going to earn it.”",
      [
        o("noble", "Hold the bowl while she plays for her silk", "Play. I'll hold the bowl and glare at anyone who throws copper.",
          "*She plays three songs on an upturned crate, and by the third the street has stopped; you count twelve silver and a little more into the merchant's palm.* *Ming Yue gathers the bolt into her arms like a sleeping child.* “Earned, darling. Every thread. That's the only kind I like to wear.”",
          "He could have bought the whole stall. He let me earn it instead.", 2, 2),
        o("charm", "Haggle with the silk-seller in rhyme", "Good merchant, twelve silver's a price for a prince. This lady's a songstress. Let's settle on six.",
          "*The merchant blinks; the crowd roars; Ming Yue laughs so hard she has to lean on your shoulder.* “That scanned. Badly, but it scanned.” *The merchant, beaten by pure embarrassment, settles on eight.*",
          "He rhymed in a public street for a bolt of silk. For me. There's no recovering from that.", 2, 0, 1),
        o("villain", "Flick the merchant's brass weight and let her listen", "*You flick the brass weight on the merchant's scale.* Listen to that. It's hollow.",
          "*It gives back a thin, cheating ring.* *Ming Yue tilts her head.* “Oh, darling, it's practically screaming.” *The merchant turns grey, and the silk is suddenly six silver, wrapped, and handed over very fast indeed.*",
          "He heard it before I did. Or he simply knew. Either way, the man sang like a sour reed.", 1, 0, 2),
      ]
    ),
  ],
  firstKiss: {
    title: "The Recital Stops",
    scene:
      "*Noon in the main courtyard, and half the sect has come out to hear Ming Yue play beneath the plum trees. Halfway through the second piece she stops mid-phrase, sets the pipa on her stool and walks straight through her own audience toward you.* “Anyone can be brave by moonlight, darling. Night forgives everything.” *She stops in front of you with every eye in the courtyard on her back.* “I want to know if your heart skips in daylight too.”",
    options: [
      o("noble", "Stand still and let her come the whole way", "*You stay where you are and let her close the last step herself.*",
        "*She takes your face in both hands and kisses you slowly, unhurried as a sustained note, in front of everyone.* *Somewhere behind her a teacup drops.* “It skipped,” *she murmurs, and strolls back to her stool to finish the piece as if nothing whatever had happened.*",
        "Kissed him at noon in front of the whole sect. They'll gossip for a month. I'll set the gossip to music.", 3, 2),
      o("charm", "Start the applause before she reaches you", "*You begin to clap, slowly, before she has even reached you.*",
        "*She laughs, warm and delighted, the laugh nobody ever hears from the stage.* “Applause first? Oh, you shameless critic.” *She stills your hands by kissing you over them, then turns to the stunned courtyard.* “The interval is over. Do sit down.”",
        "He clapped before I'd done anything. I've never been so glad to be interrupted.", 3, 0, 1),
      o("intimate", "Step through the crowd and meet her halfway", "*You step forward through the crowd and meet her halfway.*",
        "*She makes a small, pleased sound when you catch her waist, and kisses you right there among the stools and the staring disciples, long enough for plum petals to settle in her hair.* “There. Now they've all heard it,” *she whispers.* “Your heart is terribly loud, darling.”",
        "Halfway, in the sun, with an audience. No hiding the song now. I never want to.", 3, 1),
    ],
  },
  kisses: [
    v("A Grace Note Between Verses",
      "*Between one verse and the next she leans over the pipa and kisses you, quick and sweet, without dropping the rhythm.* *Then she plays on as though nothing happened.* “A grace note, darling. They don't count in the bar.”",
      "They count. I count every one."),
    v("Humming Against Your Mouth",
      "*She kisses you slowly in the doorway of the pavilion, and halfway through she begins to hum, so low you feel the note more than hear it.* “That's your note,” *she murmurs.* “I like to keep it warm.”",
      "His note on my lips. I'll hum it all day and nobody will know why."),
    v("Tuning by Touch",
      "*She stops you on the rooftop stair, lays two fingers on your throat to feel your pulse, and kisses you until it climbs.* *Then she checks again, very professionally.* “Up a whole tone. My best work.”",
      "A whole tone. I'll make it a third by spring."),
  ],
  firstNight: {
    title: "Scales Before Breakfast",
    scene:
      "*Late, in her own room above the Inner Pavilion rather than up on the roof, one lamp lit. The pipa is in its case, and Ming Yue sits on the edge of the bed with her hands folded, which you have never once seen her do.* “Every night up there is a performance, darling. Moon, silk, a duet. I adore it.” *Her voice is plain, almost no music in it.* “But at dawn I practise scales. Ugly ones, over and over, and nobody has ever heard them.” *She looks up.* “Stay tonight. And still be here when I play them.”",
    options: [
      o("noble", "Promise to stay for every ugly scale", "I'll stay. For the scales too. Every one of them.",
        "*Something in her shoulders lets go.* “They really are dreadful, darling.” *She takes your hand, draws you down beside her and blows out the lamp.* *At dawn you wake to a slow, stubborn scale, and to her laughing softly at your sleepy face.*",
        "He stayed for the dull part. The part with no applause. That's the whole difference.", 3, 2),
      o("charm", "Ask if she takes requests in the morning", "Will you take requests in the morning?",
        "*A laugh escapes her, soft and real.* “No requests before breakfast. That's the rule.” *She pulls you down by the collar, star-silk spilling over you both.* “...I might make an exception for you.” *The lamp gutters out.*",
        "He asked for an encore of my worst hour. Ridiculous man. I'll play him three.", 3, 1, 1),
      o("intimate", "Kiss her folded hands open, fingertip by fingertip", "*You take her folded hands and kiss each fingertip, the ones hardened by the strings.*",
        "*Her breath catches on the third.* “Those are my working hands, darling. That's what you'll hear at dawn.” *By the fifth she has pulled you down onto the bed, and by the tenth the lamp is out and neither of you remembers who reached for it.*",
        "He kissed the calluses. In the morning he heard what made them, and he stayed anyway.", 3, 2),
    ],
  },
  nights: [
    v("Rain on the Roof Tiles",
      "*Rain on the tiles all night, and Ming Yue beside you under the quilt, counting the drops against your shoulder with one fingertip.* *Somewhere near dawn she stops counting and simply holds on.* “Stay, darling. The rain's in a lovely key and I don't want to hear it alone.”",
      "Rain and him. The only duet I've ever needed."),
    v("A Lullaby, Unfinished",
      "*She hums you to sleep, which she swears she has not done for anyone since the boat, and falls asleep first, mid-phrase, her head heavy on your chest.* *In the morning she insists she finished the song.* “Every note. You simply weren't listening.”",
      "Fell asleep on him mid-bar. Never happened before. Will happen again tonight."),
  ],
  reactions: {
    breakthrough: {
      text: "*A message arrives tied with a pipa string, wound in a neat coil.* “I felt it from across the mountain, darling. Your note dropped half an octave and the whole roof shivered.” *Below, in a hurried hand:* “Come up and let me hear it close.”",
      thought: "Deeper, and still perfectly in tune. How does he do that?",
    },
    breakthroughFailed: {
      text: "*No words, only a song scribbled on one sheet: a slow piece in your note that falters in the middle bar and then, deliberately, carries on.* *At the bottom:* “Every piece I ever finished broke somewhere first, darling. Come up to the roof. I'll play it until it stops hurting.”",
      thought: "His note wobbled today. It's still his. I'll hold the tuning until he's back.",
    },
    welcomeBack: {
      text: "*A pipa chord rings out from the Inner Pavilion roof the moment you pass the gate, loud and slightly accusing.* “Two days. The whole mountain went out of tune.” *Another chord, softer.* “...Come up. I've been saving a song.”",
      thought: "There he is. Everything sounds right again.",
    },
    guardianWon: {
      text: "*A note on scented paper, the brushwork lazy and pleased.* “The whole sect is singing about you, darling, and every one of them is flat. I'll write you a proper one.” *A postscript:* “With drums. You've earned drums.”",
      thought: "He won. I'll write him something loud and pretend it was hard.",
    },
  },
};

/* ------------------------------------------------------------------ Hua Qian */

const HUAQIAN: LivingTogetherPack = {
  companionId: "huaqian",
  hangouts: [
    h(
      "tea",
      "likes",
      "Tea, Tasted First",
      "*The terrace, late afternoon. Hua Qian sits across from you with her mask pulled down to her chin, and before you can lift your cup she takes it, sniffs it, touches the rim to her tongue, and hands it back.* “Clean.” *She does the same to the pot, the honey and the plate of sesame cakes.* “Habit.” *A pause.* “You poured. First night. Remember.”",
      [
        o("noble", "Pour her cup and taste it first yourself", "*You pour her cup and sip from it before you pass it over.* Clean.",
          "*She stares at the cup.* *Then at you.* “...Pavilion made us taste for the handlers. Never the other way.” *She drinks slowly, both hands around it.* “Good tea.” *The blade turns on her fingertip.* “Better tasted second.”",
          "He tested mine. Target guarding the assassin. Backwards. Good.", 2, 2),
        o("charm", "Ask whether she'd notice if the cakes were poisoned", "And if I'd poisoned the cakes?",
          "*She takes a cake and eats it whole, watching you.* “Would know.” *She takes another.* “Would eat them anyway.” *Dry.* “Good cakes.”",
          "Would. Shouldn't say that aloud. Said it.", 2),
        o("intimate", "Hold a sesame cake to her lips", "*You hold a sesame cake to her lips.* Then test this one.",
          "*She takes it from your fingers with her teeth, unhurried, eyes on yours.* *Chews. Swallows.* “Poisoned.” *Very flat.* “Dying. Slowly.” *She does not move away.*",
          "Attempt reversed. He's good at it. Worrying.", 2, 1),
      ]
    ),
    h(
      "spar",
      "loves",
      "Wooden Knives at Dawn",
      "*The arena at dawn, empty. Hua Qian is already in the centre of the sand with two practice daggers of wood, and a third one hidden somewhere you can't see.* “Spar.” *She tosses you one.* “No qi. No tricks.” *Her eyes crinkle above the mask, the closest she comes to grinning.* “Lying. Tricks allowed.”",
      [
        o("noble", "Fight her straight, at full speed", "Full speed, then. Don't hold back for my sake.",
          "*She doesn't. Ten exchanges, twenty, the sand hissing underfoot, until she lands flat on her back with your wooden blade at her throat and begins, very quietly, to laugh.* “Again.” *She's already rolling up.* “Again. Again.”",
          "Nobody's not held back. Not since the guild. Missed this. Didn't know.", 3, 1, 1),
        o("charm", "Pluck the hidden third dagger from her sleeve", "*You twist aside mid-lunge and pluck the third dagger from her sleeve.* Looking for this?",
          "*She freezes. Looks at her empty sleeve. Looks at you.* “...Nobody finds that one.” *She takes it back, fingers lingering on yours longer than a blade needs.* “Lost.” *Pleased.* “Again.”",
          "Found the sleeve knife. Hidden since the yard. His hands are too fast. Interesting hands.", 3, 0, 2),
        o("intimate", "Let her pin you, then roll her under", "*You let her bear you down to the sand, then turn the fall so she lands beneath you.*",
          "*She lands with a soft huff, your weight on her, the dagger forgotten somewhere by her ear.* “Cheated.” *She doesn't push you off.* *Her knee hooks around yours.* “...Allowed.”",
          "Pinned. Didn't mind. Should mind. Not sorry.", 3, 1),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "Not Every Flower Kills",
      "*The ridge in late morning. Hua Qian moves through the long grass without bending it, naming plants under her breath as she passes.* “Wolfsbane. Kills.” *A purple spray of nightshade.* “Kills.” *She stops at a clump of small white flowers and frowns down at them.* “...Don't know this one.”",
      [
        o("noble", "Tell her it's moon-thistle, and it heals burns", "Moon-thistle. Crushed, it heals burns. Herbalists call it the kind one.",
          "*She crouches and studies it.* “Kind one.” *She picks a single sprig, carefully, and tucks it into her sleeve beside a knife.* “Learned forty poisons by twelve. No cures.” *A pause.* “Teach me more.”",
          "One flower that doesn't kill. Kept it. Odd thing to keep.", 2, 2),
        o("charm", "Say it's the only thing up here less dangerous than her", "Then it's the only thing on this ridge less dangerous than you.",
          "*She looks at the flower. Looks at you.* “Wrong.” *She points two fingers at your chest.* “You.” *She walks on, slightly faster, and for once the grass rustles behind her.*",
          "He's the dangerous one. Said so. Rustled the grass. Careless. His fault.", 2, 0, 1),
        o("villain", "Remark that she named the wolfsbane very quickly", "You named the wolfsbane rather quickly.",
          "*She doesn't look back.* “Teachers.” *Three more steps.* “Tested it on me. Then I tested back.” *A small shrug.* “Fewer teachers now.”",
          "He asked. Didn't flinch at the answer. Good target. Very good.", 1, 1, 1),
      ]
    ),
    h(
      "cooking",
      "loves",
      "Knife Work in the Kitchen",
      "*The Spirit Kitchen, and the cook has stopped protesting. Hua Qian stands at the board with a borrowed cleaver and a heap of spring onions she has reduced, in under a minute, to green confetti of identical size.* “Next.” *She holds out her hand.* *The cook, pale, puts a whole fish in it.*",
      [
        o("noble", "Take the next board and match her cut for cut", "*You take the next board and start on the ginger, cut for cut beside her.*",
          "*She watches your knife from the corner of her eye. Then speeds up.* *Then speeds up again.* *When the ginger runs out the kitchen staff are watching in silence, and she sets the cleaver down, breathing slightly hard.* “...Tie.” *Under the mask, unmistakably, a smile.* “Garlic. Tomorrow.”",
          "Matched me. Ginger, a tie. Tomorrow, garlic. Will win.", 3, 1),
        o("charm", "Say you've never seen a fish filleted so lovingly", "I've never seen anyone fillet a fish so lovingly.",
          "*The fish is in four perfect pieces before you finish the sentence.* “Not love.” *She wipes the cleaver.* “Respect.” *She puts the best piece on a plate and pushes it toward you without comment.* *Then, quietly:* “...Bit of love.”",
          "Gave him the cheek. Best piece. Don't think about why.", 3),
        o("intimate", "Step behind her and ask her to guide your knife", "*You step close behind her.* Show me how you hold it.",
          "*She turns her blade once on her fingertip, then puts it away.* *Then she covers your hand with hers on the cleaver, her back against your chest, and walks your blade through the fish in one long, clean stroke.* “Wrist loose.” *Her voice has dropped very low.* “Like that.” *Neither of you moves for some time after.*",
          "Taught him one cut. Forgot the fish. Forgot the kitchen. Bad lesson. Repeat it.", 3, 1),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Moonless, Working Hours",
      "*A moonless night on the roof, black as ink. Hua Qian lies flat on the tiles, invisible except for the pale strip of face above her mask.* “No moon. Working nights, these.” *She points at a bright star low over the ridge.* “That one sets at fourth watch. Guards change.” *Her finger moves.* “That one. Time to leave.”",
      [
        o("noble", "Ask which star she'd follow home", "And which one shows you home?",
          "*Her hand stops in the air.* *Silence, the kind she keeps on rooftops.* “...Never had one.” *Slowly she moves her finger across the sky until it points straight down, at the roof beneath you both.* “This. Maybe.”",
          "Asked about home. Pointed at his roof. Too honest. Blame the dark.", 2, 2),
        o("charm", "Name a faint star Attempt One", "That faint one there. I'm naming it Attempt One.",
          "*She follows your finger.* “Small.” *She considers.* “Dim. Nearly missed it.” *A pause.* “Accurate.” *Then she picks a much brighter one beside it.* “That's ninety. Got better.”",
          "Named stars after me. Have to keep counting now. Need more sky.", 2),
        o("intimate", "Lift your arm; the tiles are cold", "*You lift your arm.* The tiles are cold. Come here.",
          "*She is beside you at once, without a sound, tucked into your side.* “Not cold.” *She pulls your arm tighter across her.* “Tactical.” *She keeps naming stars, quieter and quieter, until she is only breathing.*",
          "Tactical. Lie. Warm. Fell asleep counting. On a roof. Careless. Didn't care.", 2, 1),
      ]
    ),
    h(
      "market",
      "dislikes",
      "Forty-Two Exits",
      "*The valley market at its loudest. A temple bell clangs on one corner and a hawker beats a gong on the next, and Hua Qian walks pressed to your shoulder, eyes moving like a cat's.* “Forty-one exits.” *A child bumps her, and her hand is on a hilt before she stops it.* “Forty-two. Hate this.” *The bell clangs again, right beside her ear, and she flinches as if stabbed.*",
      [
        o("noble", "Run one errand, then take her home over the roofs", "One errand, then we go home over the roofs.",
          "*Her shoulders come down half an inch.* “Roofs.” *The errand takes three minutes; she spends them guarding your back like a bodyguard at a coronation.* *On the first rooftop she pulls the mask down at last and breathes.* “...Better. Thank you.”",
          "Took me up, away from the bells. He noticed. Notices everything. Annoying. Kind.", 1, 2),
        o("charm", "Put a sticky rice cake in her hilt hand", "*You press a sticky rice cake into her hand.* Hold this instead of a hilt.",
          "*She looks at the rice cake as if it were an unfamiliar weapon.* *She eats it in two bites, still scanning the crowd.* “...Hand's free again.” *She holds it out, palm up, expectant.* “Another.”",
          "Bribed with rice. Worked. Market still terrible. Cake not.", 1),
        o("villain", "Point out the pickpocket she's already tracking", "The boy in the blue cap. You've been tracking him for three stalls.",
          "*Her eyes flick to you.* “Four.” *The boy's hand slips toward a merchant's purse; Hua Qian nudges a pebble with her toe, and he trips headlong into a basket of turnips.* *She doesn't break stride.* “Amateur.” *For the first time since the gate she sounds almost content.*",
          "He saw the boy too. Working the crowd together. Market almost bearable. Almost.", 1, 0, 1),
      ]
    ),
  ],
  firstKiss: {
    title: "Attempt Sixty, at Noon",
    scene:
      "*Noon in the training yard, disciples everywhere, sun on every blade. Hua Qian walks out of the armoury's shadow in plain sight, which she never does.* “Attempt sixty.” *She stops in front of you and, with half the yard watching, pulls her mask down.* “Rooftops. Too easy. Dark hides everything.” *A breath.* “Daylight. Witnesses. Harder.”",
    options: [
      o("noble", "Stand still in the sun and let her", "*You stand still in the full sun.* Go on, then.",
        "*She rises on her toes and kisses you, precise and unhurried, while the whole yard forgets to breathe.* *Then she pulls the mask back up and turns to the gaping disciples.* “Saw nothing.” *They all nod at once.*",
        "In daylight. Forty watching. He didn't look away. Neither did I. Counts.", 3, 2),
      o("charm", "Point out she has forty witnesses", "You know there are forty witnesses.",
        "*A breath that is almost a laugh.* “Forty-one.” *She kisses you once, quick, then again, slower, as if correcting her technique for an audience.* *Mask up, ears scarlet:* “Sixty-one. Better. Witnessed.”",
        "Two attempts in one noon. Record. Everyone saw. Don't care.", 3, 0, 1),
      o("intimate", "Draw her out into the sunlight by the wrist", "*Before she can choose, you catch her wrist and draw her into the sun.*",
        "*She goes still, the stillness of a drawn blade.* *Then her hand fists in your collar and she kisses you hard, in the middle of the yard, as if daring the sun to say something.* *After, forehead to yours:* “...Stole my attempt.” *She does not sound sorry.*",
        "Pulled me into the light. Nobody does that. Didn't flinch. Mine.", 3, 1),
    ],
  },
  kisses: [
    v("Attempt, Unnumbered",
      "*She lands on your windowsill, kisses you once with the precision of a striking snake, and is gone before you've set the brush down.* *A single plum blossom remains on the sill.*",
      "Didn't count that one. Too fast. Doing it again."),
    v("Between Two Racks of Blades",
      "*She kisses you in the armoury, sitting on the bench between two racks of blades, mask hooked around one finger.* “Quiet here.” *Another, slower.* “Nobody looks for me near knives. Too obvious.”",
      "Hidden in plain sight. Best place for it. Best kiss this week."),
    v("Before the Night Watch",
      "*Before she goes out onto the roofs for the night she stops at your door, pulls the mask down and kisses you without a word.* *Then the mask goes back up and she is only a shadow again.* “Back by dawn.”",
      "Said I'd be back. Never promised that to anyone. Will keep it."),
  ],
  firstNight: {
    title: "The Window Side",
    scene:
      "*She comes in by the door for once, which is somehow more alarming than the window. Hua Qian locks it, tests the bolt twice, and puts the key in your hand.* “Always gone by dawn. Habit.” *A glance at your pillow, where the twenty-third knife still lives.* “Never asked to stay. Till morning.” *She looks at the bed as if it were a contract she hasn't read yet.* “Window side. Mine. Want to stay. Tonight.”",
    options: [
      o("noble", "Leave the key on her side of the bed", "*You set the key on the pillow by the window.* Window's yours. So is the key.",
        "*She looks at the key for the time it takes a candle to gutter.* *Then she slides it under the pillow, beside the knife, and pulls her mask down.* “Key, knife, you,” *she whispers.* “Only need one.” *The candle goes out. No wind at all.*",
        "Gave me the key. Gave me the exit. Didn't use it. Still there at dawn. Strange. Good.", 3, 2),
      o("charm", "Ask what number this attempt is, exactly", "Attempt what number, exactly?",
        "*She steps close enough that the question becomes very small.* “No number.” *She pulls her mask off and lets it drop to the floor.* “Counting hours instead. Till sunrise.” *She pushes you gently back onto the bed and follows, and the candle, obligingly, goes out.*",
        "Counted hours. Then lost count. Woke up counting his breaths. Better number.", 3, 1, 1),
      o("intimate", "Hold out your hand and wait for her to take it", "*You hold out your hand and wait.*",
        "*She takes it.* *She lets herself be drawn down onto the window side, her heart going hard under your palm, and breathes against your neck for a watch’s worth of silence.* “Wake me.” *A whisper.* “If I try to leave.” *Her hand finds the lamp and snuffs it.*",
        "Asked him to stop me leaving. Didn't try. Didn't want to. Who am I.", 3, 2),
    ],
  },
  nights: [
    v("Still Here at Dawn",
      "*You wake at dawn and she is still there: window side, one hand under the pillow on the key, her face slack and young in sleep.* *When she wakes she checks the window, the door, then you, in that order, and lies back down.* “...Still here.” *As if reporting.*",
      "Woke up. Didn't leave. Getting worse. Getting better."),
    v("Thunder on the Shutters",
      "*A storm rattles the shutters all night, and Hua Qian, who sleeps through arrows, wakes at every thunderclap.* *Around the third watch she stops pretending and curls into you, cold feet on your shins.* “Tell no one.” *Muffled.* “Thunder. Hate it.”",
      "Told him a weakness. He held on. Weakness noted. Fine."),
  ],
  reactions: {
    breakthrough: {
      text: "*A plum blossom on your pillow, and a note in perfect calligraphy.* “Stronger. Harder to kill.” *Below it, smaller:* “Good.”",
      thought: "Every realm, more attempts needed. More nights. Good.",
    },
    breakthroughFailed: {
      text: "*She is on your rafters when you come back to your room, and she doesn't drop down; she simply stays, a quiet shape keeping watch over the bed.* “Failed a contract once.” *A pause.* “Yours. Best thing that happened to me.”",
      thought: "He fell short. Stayed up there all night. Nobody gets near him while he's hurting.",
    },
    welcomeBack: {
      text: "*The candle by your desk goes out the moment you sit down, and a familiar weight lands on the arm of your chair.* “Two days.” *Flat.* “Counted.”",
      thought: "Counted every hour. Won't say so. Said 'counted'. Close enough.",
    },
    guardianWon: {
      text: "*A note pinned to your door by a petal blade, sunk to the hilt.* “Watched. From the cliff.” *Smaller:* “Clean work. Proud.”",
      thought: "Proud. Wrote it in ink. Can't unwrite ink.",
    },
  },
};

/* ------------------------------------------------------------------ Xie Wuyou */

const XIEWUYOU: LivingTogetherPack = {
  companionId: "xiewuyou",
  hangouts: [
    h(
      "tea",
      "loves",
      "The Language of Teacups",
      "*The terrace in the slow hour after noon. Xie Wuyou has set out not two cups but seven, arranged in a careful pattern on the tray, and pours with great ceremony into only three of them.* “At the old court, my lord, ministers could not speak freely, so we spoke with cups.” *He turns one a quarter-circle with a fingertip.* “That one says 'the Chancellor is listening'. This one says 'I have a knife, but not today'.” *He smiles pleasantly.* “Would you care to reply?”",
      [
        o("noble", "Turn all seven cups upright to face him", "*You set every cup upright and turn all seven toward him.*",
          "*He looks at the tray for three moves of a weiqi game, and his smile falters into something younger.* “All seven open, all facing the guest.” *He clears his throat.* “It means 'I hide nothing from you', my lord. No minister ever used it. It was considered a purely theoretical position.”",
          "Seven open cups. Thirty years I waited to see that move played. He played it over afternoon tea.", 3, 2),
        o("charm", "Give one cup a half-turn and refuse to explain", "*You give one cup a sly half-turn and say nothing at all.*",
          "*He leans in, studies it, and begins to laugh, delighted.* “There is no half-turn in the cup language, my lord. You have invented a word.” *He refills the cup with great respect.* “The Annals of Ash would call it a coup. I shall spend all night deciding what it means.”",
          "A new word in a dead language. He knew I'd lose sleep over it. I shall. Gladly.", 3, 0, 1),
        o("villain", "Ask which cup says the Chancellor stopped listening", "And which cup says 'the Chancellor is no longer listening'?",
          "*His fan snaps shut.* *From his sleeve he produces an eighth cup and lays it on its side, empty, with exquisite gentleness.* “This one, my lord. We used it only twice.” *He sips his tea, smiling.* “Both times, it was accurate.”",
          "He asked for the death cup with a perfectly straight face. Heaven help the chancellors of this era.", 2, 0, 2),
      ]
    ),
    h(
      "spar",
      "likes",
      "A Duel Fought With a Fan",
      "*The arena in the cool of evening. Xie Wuyou has agreed to spar, and has arrived in full ministerial black with nothing in his hands but his obsidian fan.* “I must warn you, my lord, I fight like a scholar.” *The fan opens with a whisper.* “That is to say, dishonestly, and only after I have already won.”",
      [
        o("noble", "Fight honestly and see how a scholar really fights", "Then show me how a scholar fights. I'll fight like a swordsman.",
          "*He fights the way he plays weiqi: every feint a stone laid three moves early, the fan snapping open exactly where your eyes should be.* *You still win, and he bows from the sand with dust on his black sleeves and his eyes shining.* “Forty-one moves, my lord. I had planned for thirty.”",
          "Eleven moves past my plan. No one in twenty years has made me improvise.", 2, 1, 1),
        o("charm", "Point out the dried beans scattered under your feet", "You've scattered dried beans across the sand exactly where I'm likely to step.",
          "*He looks at the sand. He looks at you. He closes the fan with a soft click.* “Since noon, my lord. With a broom, so it would look natural.” *He sighs, enchanted.* “There is no pleasure in the world like being caught by the right man.”",
          "He saw the beans from the gate. I spent an afternoon on them. Worth every one.", 2, 0, 2),
        o("villain", "End it in one move before the fan opens", "*You step through his guard before the fan has finished opening.*",
          "*The fan stops half-open against your palm, and your fingers rest on his throat before his weight has even shifted.* *He does not so much as swallow; then he smiles, slow and radiant.* “The Annals of Ash say: the best general wins before the drum.” *A pause.* “I wrote that line, my lord. I never expected to see it done to me.”",
          "One move. I have never been so happy to lose so quickly.", 1, 0, 2),
      ]
    ),
    h(
      "herbwalk",
      "dislikes",
      "A Strategist in a Meadow",
      "*The ridge path, an hour in. Xie Wuyou picks his way through the wet grass with his black hem gathered in one hand, like a magistrate crossing a pigsty.* “My lord. I do not wish to complain.” *A burr has fastened itself to his sleeve; he removes it as if defusing a trap.* “But a meadow has no plan. Things simply grow wherever they like. It is an affront to strategy.”",
      [
        o("noble", "Teach him to read the slope like a board", "It has a plan. Water runs here, so mint grows here, and the bees follow the mint.",
          "*He stops. He looks down the slope again, and you can see him laying out stones in his head.* “...Territory. Liberties. The mint holds the water like a corner group.” *He walks on with new interest, though he will not let go of his hem.* “Very well, my lord. I withdraw half the complaint.”",
          "A meadow is a board after all. Only very slow. I still prefer the indoor kind.", 1, 1, 1),
        o("charm", "Tuck a wild bellflower into the ribs of his fan", "*You tuck a little bellflower into the ribs of his folded fan.*",
          "*He regards the flower for some time with the air of a man handed an unexpected legal document.* “My lord. This fan has carried poisoned letters, two forged decrees and a death warrant.” *He does not remove the flower.* “...It has never carried anything this ridiculous.”",
          "I kept it in until supper. People stared. Let them.", 1),
        o("villain", "Observe that this ridge would make a superb ambush", "Admit it. This ridge would make a superb ambush.",
          "*He brightens at once.* “Archers on the crest, my lord, a false trail through the mint, and the stream to cut off the retreat.” *He is suddenly striding uphill, burrs forgotten.* “I take it all back. The countryside has hidden depths.”",
          "The ridge was tedious until it became a battlefield. My lord knows which key fits my lock.", 0, 0, 1),
      ]
    ),
    h(
      "cooking",
      "likes",
      "The Lucky Dumpling",
      "*The Spirit Kitchen on a quiet evening. Xie Wuyou is folding dumplings with alarming precision, each one pleated exactly eighteen times, and has just sealed a copper coin inside one of them.* “An old court custom, my lord. Whoever finds the coin is lucky for a year.” *He sets it among the others with a pleasant smile.* “I have, of course, already arranged which one you will be served.”",
      [
        o("noble", "Swap the plates so the luck goes to the kitchen boy", "*While his back is turned, you swap the plates and send the lucky one out to the kitchen boy.*",
          "*A yelp from the scullery: the kitchen boy has found the coin and is dancing on the spot.* *Xie Wuyou watches him for the time it takes oolong to go bitter, fan still, smiling in a way that reaches for nothing at all.* “You gave the luck away, my lord.” *Softly.* “That is the only kind I have ever wished to see.”",
          "He moved the luck to someone small. The Ledger has no column for that. It should.", 2, 2),
        o("charm", "Fold a lopsided one with your own coin for his plate", "*You fold a lopsided dumpling, slip in a coin of your own, and drop it onto his plate.*",
          "*He bites, finds the coin, and stops chewing.* *He turns it over: an ordinary copper, still warm from your hand.* “My lord.” *He sets it down with great care, as if it were jade.* “In thirty-eight years I have never once been served the lucky dumpling.”",
          "Seven pleats, a torn edge, one copper. I shall keep the coin. I shall not explain why.", 2, 1),
        o("villain", "Tell him the coin's been in your sleeve for an hour", "The coin's in my sleeve. I swapped it for a pebble an hour ago.",
          "*He freezes mid-pleat.* *Then he laughs, a real laugh, startled out of him.* “My lord, I watched that dumpling the entire time.” *He bows over the flour with sincere reverence.* “Whoever bites the pebble will be luckiest of all. They will learn something.”",
          "Cheated in my own kitchen, with a pebble. I have never been so well cheated.", 2, 0, 2),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Omens by Appointment",
      "*The roof at midnight. Xie Wuyou sits with a star chart unrolled across his knees, weighted at the corners with weiqi stones, and a brush he is not using.* “I once served beside the Imperial Astronomer, my lord. He read the heavens for the throne.” *He smiles at the sky as one smiles at an old colleague.* “He also took bribes to read them favourably. I kept his accounts. The stars never noticed.”",
      [
        o("noble", "Ask what the sky says tonight, read honestly", "And what does it say tonight, read honestly?",
          "*He looks up for the length of a memorial read aloud, and the smile goes.* “Honestly, my lord?” *He lays the brush down.* “That it is very large, and does not know my name.” *A pause.* “I find, tonight, that I don't mind.”",
          "I sat under the sky without reading anything into it. A small, strange peace. I shall write it down later.", 2, 2),
        o("charm", "Name a dim star the Disgraced Secretary", "That small star by the river. Let's call it the Disgraced Secretary.",
          "*He laughs softly into his sleeve.* “Disgraced, my lord? It has kept the same post for ten thousand years.” *He studies it.* “...Steady, unremarkable, overlooked. Very well. I accept the appointment.”",
          "A star with my title. Dim. Correctly placed. My lord's estimates are always accurate.", 2, 0, 1),
        o("villain", "Propose a forged comet to unsettle a rival sect", "A comet over a rival sect's peak next month would unsettle their elders considerably.",
          "*His eyes light like lanterns.* “A false omen, my lord. A paper comet on a kite, lit at the second watch. The Astronomer did it twice.” *He is already sketching on the chart.* “Their elders will postpone everything for a season. And we shall have tea.”",
          "He thinks in my language. Even the stars can be put to work.", 1, 0, 2),
      ]
    ),
    h(
      "market",
      "loves",
      "Counting the Informants",
      "*The valley market at noon, and Xie Wuyou is happier than you have ever seen him in daylight. He strolls between the stalls with his fan half-open, murmuring.* “Fish-seller: honest. Tea merchant: honest, poor man. Fortune-teller: a spy for three different sects, my lord, and paid on time by none of them.” *He lowers his voice.* “Shall we play? Whoever spots the most informants before the drum tower buys the wine.”",
      [
        o("noble", "Point out a starving boy informant and feed him", "The boy at the noodle stall is one, and he's starving. Whoever runs him pays in copper.",
          "*Xie Wuyou looks at the boy, thin as a rake, watching the crowd with hungry eyes.* *Then he walks over, buys two bowls of noodles, and leaves a silver piece under the second.* “My lord's point, and my lord's informant now,” *he says on his return.* “Loyalty bought with noodles is the most durable kind.”",
          "He saw a hungry child where I saw a piece on the board. I must keep better accounts of that.", 3, 1),
        o("charm", "Win with the man who's been tailing him since the bridge", "Eleven. Twelve, counting the man who has followed you since the bridge.",
          "*His fan stops.* *He does not turn around.* “...Since the bridge, my lord?” *A slow, delighted smile spreads across his face.* “Someone has finally sent a competent one. I shall have to invite him to dinner.”",
          "Followed for a whole street and I missed it. My lord did not. I shall buy the wine with pleasure.", 3, 0, 2),
        o("villain", "Sit down and read the fortune-teller's palm for him", "*You sit at the fortune-teller's table and take his hand instead of offering yours.*",
          "*By the end of your reading the fortune-teller is pale, sweating, and has promised to sell all three sects nothing but nonsense for a year.* *Xie Wuyou fans himself, glowing.* “A triple agent made quadruple in a quarter of an hour, my lord.” *He bows.* “I concede the game and the wine.”",
          "He told a spy his own future and the man believed every word. Because every word was true.", 2, 0, 2),
      ]
    ),
  ],
  firstOath: {
    title: "A Cup That Is Not a Move",
    scene:
      "*Xie Wuyou arrives at your door near midnight with a jar of old yellow wine, two cups and, for once, no fan in his hand.* “My lord. At court I drank with ministers for ten years, and every cup was a move: a compliment, a test, a poison declined with thanks.” *He glances at the seat facing the door, as he always does, then quite deliberately takes the other one, his back to it.* “This cup is not a move. I have checked. Will you drink with me?”",
    options: [
      o("noble", "Take the seat facing the door for him", "*You settle where you can see the door.* I'll watch it. Pour.",
        "*He pours, and his shoulders, which have been set against the world for twelve years, come down a fraction.* “The Annals of Ash say a man is known by whom he lets stand behind him.” *He drinks.* “I have just invented that, my lord. It is nonetheless true.”",
        "My back to a door, and I did not count the hinges once. A very strange evening. I should like another.", 3, 2),
      o("charm", "Swap the cups before you drink", "*You swap your cup for his, very slowly, and smile.*",
        "*He laughs, startled and genuine, and swaps them back.* “My lord, if I wished to poison you I would have used the third cup, the one you have not seen.” *He drinks first anyway, to show you.* “There is no third cup. Tonight there is only wine.”",
        "He teased me with my own trade, and I laughed. I have not laughed over wine since the capital.", 3, 1, 1),
      o("villain", "Drink to everyone who called him mad", "To everyone who called you mad. May they live long enough to see you proved right.",
        "*For a moment he only looks at you, and then he smiles, the real smile, the frightening one.* “My lord has proposed the one toast I never dared.” *He drinks his cup straight down and refills both.* “Long enough to see it, my lord. Not one day longer.”",
        "He drank to my enemies' slow disappointment. I have tasted forty-year vintages that were thinner.", 3, 1, 2),
    ],
  },
  drinks: [
    v("A Jar and a Terrible Poem",
      "*He brings a jar of yellow wine and no agenda whatsoever, and after the second cup he begins, for no reason, to recite the worst poem ever submitted to the Imperial Examination.* *He knows all forty lines.* “The candidate passed, my lord. His uncle was an examiner.” *He refills your cup, laughing.*",
      "Wine, my lord and a dreadful poem. A better evening than any I spent at court."),
    v("Fan Against Open Hand",
      "*A dawn spar in the empty arena, his fan against your open hand, and neither of you trying very hard to win.* *He calls out each move a breath before he makes it, like a patient tutor, and then makes a different one.* “Old habits, my lord.” *He bows, entirely unrepentant.*",
      "I told him every lie and he caught every one. Excellent morning exercise."),
    v("Back to Back on the Wall",
      "*A night on the gate wall when the scouts report lights on the ridge. Xie Wuyou sits back to back with you on the parapet, each of you facing one road.* “For twenty years I have sat with my back to stone, my lord.” *His shoulders settle against yours.* “This is considerably warmer.”",
      "No door before me, no wall behind. Only my lord's back. It is enough."),
  ],
  reactions: {
    breakthrough: {
      text: "*A folded note arrives weighted with a white weiqi stone, in his precise ministerial hand.* “My lord has gained a realm, and I have lost a wager with myself: I had estimated next month.” *A postscript:* “I am revising all my calculations upward. Again.”",
      thought: "Ahead of schedule. Always ahead of schedule. Splendid.",
    },
    breakthroughFailed: {
      text: "*A note arrives with a single black stone folded inside it.* “I have lost a house, a name and a court, my lord, and I have never lost a game I learned nothing from.” *Below:* “The board is set up in my study. Come and show me where this one turned. There is tea, and no hurry.”",
      thought: "They called me mad and I lost everything. He lost one breakthrough. I'll sit with him until it is only a board again.",
    },
    welcomeBack: {
      text: "*A note under your door, in ink that has plainly waited several days.* “Welcome home, my lord. In your absence I have foiled one plot, begun two and rearranged the council chamber.” *Underneath, smaller:* “The house was very quiet. I did not care for it.”",
      thought: "Back. I shall not mention that I sat facing the gate the whole time he was gone.",
    },
    guardianWon: {
      text: "*A note sealed with a small fan-shaped stamp.* “The Annals of Ash will record that the guardian was overconfident, my lord. I am drafting the entry now.” *Below:* “I have left out the part where I was holding my breath.”",
      thought: "Won. I snapped my fan shut at the exact moment. Three disciples dropped their brooms.",
    },
  },
};

/* ------------------------------------------------------------------ Chi Lian */

const CHILIAN: LivingTogetherPack = {
  companionId: "chilian",
  hangouts: [
    h(
      "tea",
      "likes",
      "Tea Is for Monks, Boy",
      "*Her palace balcony above the Gorge, red steam drifting past the rail. Chi Lian has had tea served because you asked for it, and regards the pale cup in her hand the way she regards a petitioner's sincere poem.* “Tea, boy. Leaves in hot water. My springs have done that for free since before your grandmother was born.” *She sips anyway.* *Then, very casually, she tips a thread of red wine into it from a flask in her sleeve.*",
      [
        o("noble", "Make her drink one cup plain before she drowns it", "One cup the way it's meant to be. Then you can drown the next.",
          "*She narrows her eyes at you over the rim.* *Then she drinks the plain cup slowly, with the air of a queen tasting for poison, and sets it down.* “...It's quiet. Like you.” *She pours herself a second cup of tea and leaves the flask alone.* “Tell no one in the Gorge I drank water, boy.”",
          "Plain tea. I liked it. If anyone at court finds out, I'll boil them.", 2, 1),
        o("charm", "Hold out your own cup for a splash of her wine", "*You hold your cup out toward the flask.*",
          "*A slow, delighted smile.* “There it is. I knew you weren't a monk.” *She tips wine into your tea and, deliberately, into hers again, and clinks the cups together.* “Tea for the court, boy. Wine for us. Now it's a conspiracy.”",
          "He took the wine. He knows exactly what a shared secret is worth. Lovely.", 2),
        o("intimate", "Steal the flask from her sleeve", "*You slip the flask out of her sleeve and into yours.*",
          "*Her eyes follow it, then rise to yours, glittering.* “Thief.” *She leans across the little table, close enough that the steam beads on her lashes.* “I won't ask, boy. I never ask.” *A pause, her breath warm on your mouth.* “...Bring it here.”",
          "I nearly asked. Nearly. That doesn't count. It doesn't.", 2, 0, 1),
      ]
    ),
    h(
      "spar",
      "loves",
      "Barefoot on the Lotus-Stones",
      "*The red lotus-stone courtyard of her palace at dusk, cleared of servants. Chi Lian has kicked off her slippers and stands barefoot on the warm stones in a crimson robe tied high at the hip, a long silk sash wound around one hand.* “Spar with me, boy. No weapons. No mercy.” *She cracks the sash like a whip, and steam leaps where it lands.* “First one into the spring pours for the other until the thaw.”",
      [
        o("noble", "Fight her as the most dangerous sovereign in the Gorge", "Then I'll treat you as the most dangerous sovereign in the Gorge.",
          "*She laughs, fierce and bright, and comes at you with an age of practice.* *It goes on until the lanterns are lit and her hair has come down, and in the end you throw her, gently, into the spring.* *She surfaces streaming and radiant.* “Again, boy. Nobody has made me sweat in a century.”",
          "He fought me like a real opponent and threw me into my own spring. Best evening in years.", 3, 1, 1),
        o("charm", "Let the sash catch your wrist, then reel her in", "*You let the sash wrap your wrist, then pull.*",
          "*She stumbles forward into your chest, laughing, the silk pulled taut between you.* “Cheat.” *She doesn't let go of her end.* “I meant to tie you up, boy, not be reeled in like a carp.” *She looks up, very close.* “...I'm deciding whether I mind.”",
          "Caught in my own sash. I'll tell the court I let it happen. They'll believe me. Mostly.", 3, 0, 1),
        o("villain", "Stand still in the centre and make her come to you", "*You stand still at the centre of the courtyard and wait.*",
          "*She circles you for a long time, sash trailing, testing your stillness, and you do not move.* *At last she lunges, and finds herself sitting on the rim of the spring with no idea how she got there.* “...Boy.” *Her voice is low and thrilled.* “Do that again. Slower. I want to see it.”",
          "He made me come to him. I've done that to sect masters since I was fifteen. Now it's done to me. I adore it.", 3, 0, 2),
      ]
    ),
    h(
      "herbwalk",
      "dislikes",
      "The Queen Doesn't Walk",
      "*On a visit to Cloudpeak, Chi Lian has agreed to walk the ridge with you and has regretted it since the first step. She stands on the path in a fur-lined crimson cloak, looking at a muddy slope of wild herbs as though it has personally betrayed her.* “Boy. Things grow here, out in the open, and you go to them.” *Her lip curls.* “In the Gorge, if I want a flower, it's brought to me on a cushion.”",
      [
        o("noble", "Gather one of every herb and bring them to her", "*You climb down, gather a sprig of every herb on the slope, and lay them across your sleeve before her.*",
          "*She looks at the offering. Then at your muddy boots. Then, slowly, at you.* “...You brought them to me.” *She picks one up and turns it in her fingers with reluctant interest.* “This is acceptable, boy. The rest of your mountain is still not.”",
          "He fetched things for me without being told. I didn't have to command it. Strange feeling.", 1, 1),
        o("charm", "Offer to carry the queen the rest of the way", "If the queen won't walk, the queen can be carried.",
          "*She pretends to consider it with great reluctance for almost a whole breath.* *Then she holds out her arms, imperious.* “To the top, boy. Slip once and I'll tell the Nine Provinces.” *She settles against your chest and regards the ridge with considerably more approval.*",
          "Better view from up here. Warmer, too. I still hate the ridge.", 1),
        o("villain", "Ask why she has never gone to find anything herself", "All that time, and you've never once walked out to find something yourself?",
          "*The amusement leaves her face for a breath.* “The women of my line go out to find things, boy. They don't come back.” *She pulls the fur tighter and starts up the path, briskly, ahead of you.* “So I don't go. Things come to me. That's all.”",
          "He asked the one question, on a muddy hill, and I answered it. I hate this ridge.", 0, 2),
      ]
    ),
    h(
      "cooking",
      "likes",
      "Eggs in the Hot Vent",
      "*The Crimson Steam Throne after petitions, the hall emptied. Chi Lian, bored, has lowered a basket of eggs on a silk cord into the hottest vent of her spring and is timing them by how long she can hold her breath.* “A Gorge children's trick, boy. Every brat by the river knows it.” *She hauls the basket up and cracks one on the arm of her throne.* “I haven't done this since I was eight. Don't tell my ministers their queen can cook.”",
      [
        o("noble", "Eat one and praise it honestly", "*You peel one and eat it.* Perfect. Soft at the heart.",
          "*She watches you eat with an intensity entirely out of proportion to an egg.* “Of course it's perfect.” *A pause, quieter.* “My mother taught me that. Before she left.” *She cracks another and hands it over before you can say anything.* “Eat, boy. They don't keep.”",
          "I mentioned Mother over an egg. Ridiculous. He just ate it and let me. Good.", 2, 2),
        o("charm", "Suggest she could halve her kitchen budget this way", "You could cut your palace kitchen's budget in half.",
          "*She laughs, head tipped back against the lotus-stone.* “And let my ministers see me fishing eggs out of the steam? I'd never be feared again.” *She tosses you one, then another.* “No. This is for one guest at a time, boy. Very exclusive.”",
          "One guest. That's the whole list. He's the whole list.", 2),
        o("intimate", "Peel one and feed it to her yourself", "*You peel an egg and hold it to her lips.*",
          "*She takes a slow bite, watching you over it the whole time, as if it were a contest of who looks away first.* *It probably is.* “Mm. You're a very attentive servant, boy.” *Her bare foot finds your ankle at the water's edge.* “I may have to promote you.”",
          "Fed by hand on my own throne, and not one courtier there to see it. A shame. Also not a shame.", 2, 0, 1),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Stars in the Spring's Mirror",
      "*Midnight in her palace, the spring gone still and black. Chi Lian lies on the lotus-stone rim with her chin on her folded arms, looking not up but down into the water, where every star of the sky lies reflected.* “Gorge custom, boy. You don't stare at the sky. It might stare back.” *She trails one finger through the reflection and scatters a constellation.* “So we look down. Same stars. Less presumptuous.”",
      [
        o("noble", "Lie beside her and look down with her", "*You lie on the warm stone beside her and look into the water.*",
          "*She shifts until her shoulder rests against yours, both of you gazing into the dark mirror.* “See the bright one by my hand? My mother called it the Lantern.” *She doesn't scatter it.* “Hm. It's nicer with two heads in the reflection.”",
          "Two faces in the water with the stars around them. I'll have it painted. No. I'll just remember it.", 2, 1),
        o("charm", "Say you're already looking at the brightest one", "I'm already looking at the brightest one.",
          "*She rolls her eyes so hard it is nearly audible.* “Every sect master south of the river has sent me poems, boy, and you bring me that?” *But she's smiling at the water, and she flicks a little starlight at you with one wet finger.* “...Say it again. Slower. I'll grade it.”",
          "Terrible line. I made him say it twice. It improved.", 2),
        o("intimate", "Slip into the spring and hold out your hand", "*You slip into the still spring and hold out your hand to her.*",
          "*She looks at your hand, at the stars rippling around you, and smiles slowly.* *She slides in beside you, crimson silk drifting, and the reflected sky breaks into a thousand pieces around her shoulders.* “Bold boy.” *She floats closer.* “Now we're the constellation.”",
          "Swimming in the stars. Nobody in the Gorge has done anything so foolish. I'll do it every night.", 2, 0, 1),
      ]
    ),
    h(
      "market",
      "loves",
      "The Red Lantern Market",
      "*The night market at the foot of her palace, lanterns red as embers. Chi Lian moves through it on your arm and the crowd parts like steam, every merchant bowing low and every price, mysteriously, halving as she approaches.* “I adore this, boy. They're terrified and they want my silver.” *She lifts a red coral hairpin to the light.* “Now buy me something, and let me watch you haggle with a man who's afraid of me.”",
      [
        o("noble", "Pay the merchant full price, and a little more", "*You pay full price for the coral pin and add a tip.* Fine work. Don't halve it for anyone.",
          "*The merchant stares at the silver as if it might bite.* *Chi Lian watches you, head tilted, with something new in her face.* “You paid a man who would have given it to me for nothing.” *She slides the pin into her hair.* “They'll say you're fair. The whole Gorge, for a month. Infuriating, boy.”",
          "He won my people over with one purchase. I've spent a lifetime on fear. Hm.", 3, 1),
        o("charm", "Choose a plain jade pin for her instead", "Not the coral. This one. The plain jade.",
          "*She raises an eyebrow at the small green pin, worth a tenth of the coral.* “You think I'd wear that?” *You slide it into her hair.* *She looks at herself in the merchant's bronze mirror for a long, surprised moment.* “...Fine. It's the right choice. Pay the man, boy, before I change my mind.”",
          "Nobody chooses for me. He chose, and he was right. I'll be insufferable about it.", 3, 0, 1),
        o("villain", "Give the merchant one calm, unhurried look", "*You give the merchant one calm look and say nothing.*",
          "*The merchant glances at Chi Lian, then at you, and something in your calm sends him quietly to his knees, offering the pin with both hands, free.* *Her eyes widen, then glitter.* “Oh, boy.” *She takes your arm tighter.* “He's more frightened of you than of me. I've never been jealous of a hairpin seller before.”",
          "Always the most frightening thing in this market. Not tonight. Delicious.", 2, 0, 2),
      ]
    ),
  ],
  firstKiss: {
    title: "Who Comes to Whom, at Noon",
    scene:
      "*Midday in the Cloudpeak courtyard, the whole sect at its noon drills, and Demoness Chi Lian sweeps through the ranks in full crimson as if she owned the flagstones.* *She stops before you, and a hundred disciples forget their forms.* “I crossed my own spring to you once, boy, in steam so thick nobody could see.” *Her smile is pure challenge.* “I've decided I don't care who sees. Let them all watch who comes to whom.”",
    options: [
      o("noble", "Hold her gaze and let her finish crossing", "*You don't move. You simply hold her gaze, unhurried, in front of everyone.*",
        "*She closes the last step herself and kisses you in the full noon sun, slow and deliberate, like a queen setting her seal on a treaty.* *Then she turns to the gaping courtyard.* “Drills, children. You've seen a demoness kiss before.” *They have not.*",
        "In daylight, in his own courtyard. A lifetime of hiding what I want. Done hiding.", 3, 1, 1),
      o("charm", "Ask if this is where she makes you kneel", "Is this where you finally make me kneel?",
        "*Her laugh rings across the yard.* “In front of your own disciples? Tempting.” *She takes your chin between two fingers and kisses you instead, thoroughly, taking her time.* “No. I want them to see you standing, boy. It's far more flattering to me.”",
        "He remembered the threat. I remembered I'd rather have him tall. Let the sect gossip.", 3, 0, 2),
      o("intimate", "Step forward and meet her in the middle", "*You step forward and meet her in the middle of the courtyard.*",
        "*She makes a low, pleased sound when you meet her, and kisses you there in the sun before a hundred witnesses, fingers sliding up into your hair.* “A draw, in public,” *she murmurs against your mouth.* “The whole mountain will be talking by sunset. Good.”",
        "Met me halfway where everyone could see. Never once ashamed of me. I could get used to daylight.", 3, 2),
    ],
  },
  kisses: [
    v("The Length of the Throne Room",
      "*In the empty throne room she crooks one finger, makes you walk the whole length of the hall, and kisses you lazily from her seat without rising.* “Good, boy.” *She lets you go.* “Now walk back. Slowly. I'm watching.”",
      "Made him cross the hall. Kissed him from my throne. Being a queen is wonderful."),
    v("Through the Carriage Window",
      "*As your carriage is about to leave the Gorge she stops it with one hand on the door, leans in through the window, and kisses you until the horses grow restless.* “So you remember where you're coming back to,” *she says, and slaps the door.*",
      "The women of my line leave. He's the one who comes back. I make sure of it."),
    v("Spiced and Warm",
      "*She kisses you with spiced red wine still on her lips, warm from the steam, and doesn't let you breathe until you've tasted all of it.* “Vintage, boy. Older than your sect.” *She refills her cup.* “So am I.”",
      "Shared a cup the old way. Better than the cup."),
  ],
  firstNight: {
    title: "The Queen Asks",
    scene:
      "*Late, in her own bedchamber above the springs, where in all your visits you have never once been invited. Chi Lian stands at the window in a robe of red gauze, her back to you, and for once the steam outside is the only thing moving.* “The springs are a game, boy. Games end at dawn, and everyone pretends nobody wanted anything.” *She turns, and her voice is low and very steady.* “Six sects have never had a please out of me, boy. You've had two, and a season. Stay. Here, in my bed, until morning.” *A breath.* “...That makes three. Don't count them aloud.”",
    options: [
      o("noble", "Cross the room and simply answer yes", "*You cross the room, take both her hands, and say only:* Yes.",
        "*She searches your face for the gloat and doesn't find one, and something in her finally unclenches.* *She draws you toward the great bed by both hands, walking backward, the gauze slipping from one shoulder.* “No winner tonight,” *she murmurs.* “Just us.” *A wave of her hand, and every lamp in the room goes out.*",
        "He didn't win, and he didn't let me lose. He just came. That's the move I never learned.", 3, 2),
      o("charm", "Gloat, just a little, then kiss the gloat away", "You asked first. I'll remember that for a very long time.",
        "*Her eyes flash.* “You little…” *You kiss the rest of it off her mouth, and she laughs into you, low and wicked, and pulls you down onto the silks with her.* “Remember it, then.” *Her fingers find the knot of your sash.* “I'll give you something else to remember.” *The lamps die in a breath of red steam.*",
        "He gloated. I'll make him pay all night. Luckiest woman in the Gorge.", 3, 1, 1),
      o("intimate", "Kneel and press your lips to the inside of her wrist", "*You kneel at her feet and press your lips to the inside of her wrist.*",
        "*She inhales sharply.* *Then she sinks down to the rug before you, eye to eye, both of you kneeling, the gauze pooling around her.* “No,” *she whispers.* “Not tonight. Tonight neither of us kneels alone.” *She draws you down with her, and the lamps go out one by one, as if the room itself were holding its breath.*",
        "He knelt, and I didn't want him to. I wanted him level, and still here at sunrise. I've never wanted either before.", 3, 2),
    ],
  },
  nights: [
    v("The Warmest Room in the Gorge",
      "*She sleeps sprawled across most of the bed, one leg flung over yours, radiating heat like a hearthstone.* *Near dawn she wakes enough to drag the furs higher and mutters into your shoulder.* “Your mountain's freezing, boy. Stay here where it's warm.”",
      "Three hundred winters. This is the first one that's warm."),
    v("A Breath of Red Steam",
      "*She wakes you in the dark by blowing a breath of red steam across your neck, and laughs softly when you shiver.* “Awake? Good.” *She pulls you back under the furs.* “I've had an idea, and it won't wait until morning.”",
      "Patience is for the young. I've waited enough."),
  ],
  reactions: {
    breakthrough: {
      text: "*A lacquered box arrives from the Gorge, still warm, a red lotus inside.* “I felt the steam shift all the way from my spring, boy. Come and show me up close.” *Beneath, in a hastier hand:* “Don't keep a queen waiting.”",
      thought: "Stronger. He'll be insufferable. I'll have to get stronger too.",
    },
    breakthroughFailed: {
      text: "*Her letter is short, the brush pressed hard enough to tear the paper.* “I've watched a great many sect masters fall short of a realm, boy. The ones worth anything tried again.” *Below:* “My spring is hot and my door is open. Come and soak until it stops aching. That's an order.”",
      thought: "He's hurting and I can't reach him from here. I hate distance. I hate it.",
    },
    welcomeBack: {
      text: "*A courier from the Gorge, sweating in red livery, presents a single line on a cushion.* “Two days of silence, boy. My spring went lukewarm out of spite.” *A second line, smaller:* “It's hot again now. You know where it is.”",
      thought: "He's back. I won't say I counted. I'll say the spring noticed.",
    },
    guardianWon: {
      text: "*A jar of wine arrives from the Gorge, sealed with a crimson lotus and a note.* “The whole Gorge is gossiping about your guardian, boy. I've told them I taught you everything.” *A postscript:* “Come and drink to my excellent teaching.”",
      thought: "He won, and I'm taking the credit. It suits me.",
    },
  },
};

/* ------------------------------------------------------------------ Zhao Linyu */

const ZHAOLINYU: LivingTogetherPack = {
  companionId: "zhaolinyu",
  hangouts: [
    h(
      "tea",
      "loves",
      "Blind Tasting, Five Lots",
      "*The terrace, an afternoon she has blocked out in her ledger with a gold line. Zhao Linyu has set out five tiny cups, each holding a different tea, with a slip of paper face-down under each.* “Blind tasting, Sovereign. Five lots. Name the region and the price per catty.” *Click.* “My appraisers manage three. My father managed four.” *She settles back with the air of a woman who has been looking forward to this all week.*",
      [
        o("noble", "Name four with confidence, and admit the fifth is a guess", "Mountain spring, harbour green, red cliff, smoked pine. The fifth, honestly, is a guess.",
          "*She turns the slips one by one: four correct, prices to the copper.* *Then the fifth, and her face does something complicated.* “It's from Father's old stall. Cheap leaves. You’re the first to guess it.” *She doesn't touch the abacus.* “...You guessed it was worth keeping. That's the right answer.”",
          "Four of five, and an honest guess on the last. Better than perfect. Noted. Treasured.", 3, 2),
        o("charm", "Price the porcelain instead of the tea", "The tea I'll leave to you. The cups are old court porcelain, about forty silver the set.",
          "*She stares at you, then at the cups, then laughs, bright and surprised.* “Forty-two, Sovereign. Forty-two.” *Click.* “You priced the wrong lot and nearly got it right. That's either genius or showing off.” *She pours you a proper cup.* “Let's call it both. I approve of both.”",
          "He went off the board and still landed within two silver. I want him at my next auction. Also elsewhere.", 3, 0, 1),
        o("intimate", "Ask what the prize is for five out of five", "And the prize for five out of five?",
          "*Click.* “There isn't one. Five of five isn't in the ledger.” *She leans across the low table, slow, and taps a gold abacus bead against your lower lip.* “Let's call it negotiable, Sovereign. Taste the first one again. Carefully.”",
          "Bribing a taster with promises. Father would be appalled. Father would understand.", 3, 1),
      ]
    ),
    h(
      "spar",
      "dislikes",
      "Terms of Engagement",
      "*The arena, and Zhao Linyu has arrived for her first spar in silk slippers and full embroidery, carrying a contract instead of a sword.* “Terms, Sovereign. No bruising above the collar. No damage to the gold thread.” *Click.* “The loser pays a forfeit, already itemised.” *She eyes the practice sword in the rack with deep distrust.* “Twenty-nine years, and someone else has always done the hitting. I pay them very well.”",
      [
        o("noble", "Skip the forfeits and teach her one simple guard", "No forfeits. Just one guard, so you never need to pay anyone for it.",
          "*She tries the stance, stiff as a ledger, and you correct her wrist twice.* *On the third try her sword stops yours, cleanly, and she stares at it.* “...Noted.” *She hands it back quickly, as if it were hot.* “One guard. I'll invoice you for the blisters.”",
          "One parry. Mine, not bought. I hated every minute. I'm keeping it.", 1, 2),
        o("charm", "Sign, tap her blade once, and yield on the spot", "*You sign, tap her sword once, and drop to one knee.* I yield. What's the forfeit?",
          "*She blinks at the sword, then at you kneeling on the sand.* *Click.* “That's not a spar, Sovereign, that's fraud.” *She consults the contract with tremendous dignity.* “Forfeit is dinner. Expensive. You're paying.” *She marches off the sand before you can see her smile.*",
          "Out of the arena with my embroidery intact and a dinner to show for it. Best deal of the week.", 1),
        o("villain", "Point out clause four ends the bout if her hem is dusty", "Clause four ends the bout if anyone's hem gets dusty. You haven't moved an inch.",
          "*She looks down at her spotless hem.* *She looks up.* “It's a valid clause, Sovereign.” *Her beads stop clicking. Then, very quietly:* “I don't like things I can't price. Fists. Falls.” *Click.* “Can we go to the market instead?”",
          "He read the fine print. I wrote it so I'd never have to try. He knew that too.", 0, 1, 1),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "Appraising the Ridge",
      "*The ridge path in the morning. Zhao Linyu has pinned up her embroidered hem with two gold pins and crouches over a stand of wild spirit-ginseng, abacus in one hand and a jeweller's lens in the other.* “Sovereign. Do you know what this would fetch in the Metropolis?” *Click, click, click.* “And it's just... growing here. For nothing. Nobody's bidding.” *She sounds almost offended.*",
      [
        o("noble", "Leave it to grow and come back next year", "Leave it. In a year it'll be worth twice that.",
          "*She looks up sharply.* “Twice. In a year.” *Click.* *She rises, brushing her knees, and marks the spot on a little sketched map.* “Patient capital. I underestimated you again, Sovereign.” *She glances back at the root as you walk on, as if at a sleeping child.*",
          "Leaving money in the ground on purpose. Father did that once. With me, not with ginseng.", 2, 1),
        o("charm", "Pick a small blue wildflower and ask her to price it", "*You pick a small blue wildflower and hold it out.* And this? What's it worth?",
          "*She turns it under the lens with full professional gravity.* “Market value: nothing.” *She tucks it behind her ear.* “Let's call it withdrawn from sale.”",
          "Worthless flower, priceless gesture. I'll need a new column for those.", 2),
        o("intimate", "Help her up and keep her hand all the way down", "*You offer her a hand up, and don't let go.*",
          "*She glances at your joined hands, then at the path, as if calculating a toll.* “This is inefficient, Sovereign. I can't hold the abacus.” *She tucks the abacus into her sash and laces her fingers properly through yours.* “Restructured,” *she announces.* “Much better terms.”",
          "Put the abacus away for him. Never did that for anyone. Good trade.", 2, 1),
      ]
    ),
    h(
      "cooking",
      "likes",
      "The True Cost of a Noodle",
      "*The Spirit Kitchen, and Zhao Linyu has insisted on making the noodles herself, from scratch, to see where the money goes. There is flour on her sleeves, her cheek and, somehow, her abacus.* “Flour, two coppers. Egg, one. Labour…” *She draws a long, wobbly, deeply uneven noodle from the dough and stares at it.* “Labour is clearly much harder than I've been paying for.”",
      [
        o("noble", "Show her how to fold and stretch the dough", "*You take the dough, fold it, stretch it, and hand it back.* Fold, pull, fold. Don't fight it.",
          "*She copies you, tongue between her teeth, and on the fifth fold a decent noodle hangs from her hands.* “Oh.” *She looks at it the way she looks at a first-edition scroll.* “I'm raising the kitchen's wages. Ten percent. Don't argue.”",
          "One good noodle and I've given the cooks a raise. Sentiment is ruinously expensive. Worth it.", 2, 1),
        o("charm", "Brush the flour off her cheek with your thumb", "*You brush the flour from her cheek with your thumb.*",
          "*She goes still under your hand, which almost never happens.* “That's... a service, Sovereign.” *Click, very small.* “I suppose I'll have to bill myself for it.” *She turns back to the dough with pink ears and very fast hands.*",
          "He touched my face in a kitchen and I lost count. I never lose count.", 2),
        o("villain", "Tell her the valley noodle seller charges four times cost", "At those costs, the noodle seller in the valley is charging you four times over.",
          "*Her eyes narrow, delighted.* “Four point two.” *She wipes her hands and pulls out the ledger, flour and all.* “He waters his broth, too. I've let it slide, out of nostalgia.” *Click.* “No longer. Thank you, Sovereign.”",
          "He handed me a market inefficiency over a lump of dough. Most romantic thing anyone's done. Don't tell him.", 1, 0, 2),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "Stars Nobody Owns",
      "*The roof at midnight. Zhao Linyu sits wrapped in a gold-embroidered shawl, and for a while she says nothing at all, which is rare.* *Then:* “I started counting them, Sovereign. Out of habit.” *Click.* “Stopped at four hundred. You can't count something that keeps going.” *She frowns at the sky with professional dismay.* “Nobody owns any of it. It makes me nervous.”",
      [
        o("noble", "Tell her some things are worth more uncounted", "Some things are worth more because nobody can count them.",
          "*She's quiet for a while.* “Father used to say that. About me.” *Her hand finds the abacus in her lap and, very deliberately, sets it aside.* “...Let's call it a long-term holding. I'll stop counting.”",
          "He said Father's line without knowing it. Or he knew. With him I can never tell.", 2, 2),
        o("charm", "Offer to sell her the bright star by the ridge", "I'll sell you that bright one over the ridge. Fair price. One kiss.",
          "*She considers the star, then you, with narrowed eyes.* “Do you hold the deed?” *You don't.* *She touches two fingers to her own lips, then to yours, briskly: a deposit.* “The balance on delivery of the paperwork, Sovereign. Not before.”",
          "Bought a star without a deed and paid the deposit with two fingers. Worst purchase of my career. Already delighted with it.", 2),
        o("intimate", "Draw her shawl around both your shoulders", "*You lift the edge of her shawl and draw it around both your shoulders.*",
          "*She leans into you at once, as if she'd already calculated the angle.* “Shared overhead,” *she murmurs.* “Very sensible.” *Her head settles on your shoulder, warm and heavy, and around the third watch she falls asleep halfway through a sentence about interest rates.*",
          "Fell asleep on him under the stars, explaining compound interest. He let me. Romance, apparently.", 2, 1),
      ]
    ),
    h(
      "market",
      "loves",
      "A Gift With No Resale Value",
      "*The valley market on a bright morning, and Zhao Linyu is in her element: she has priced every stall on the street before you reach the well, cheated no one, and been cheated by nobody.* *Now she has stopped dead at a stall of plain brushes and inkstones, frowning harder than at any auction.* “I'm buying you something, Sovereign.” *Click.* “I've never bought a gift I couldn't resell. Don't watch. You'll put me off.”",
      [
        o("noble", "Turn your back and wait as long as she needs", "*You turn and study the well with great interest.* Take your time.",
          "*It takes a quarter of an hour, three changes of mind and one quiet argument with herself.* *Then she presses a brush into your hand: plain bamboo, good hair, no ornament at all.* “It writes well. That's all. It will never be worth anything to anyone else.” *Short, now.* “Just you.”",
          "No resale value. No receipt. Something only he can use. My hands are shaking. Ridiculous.", 3, 2),
        o("charm", "Secretly buy her a gift at the same moment", "*While she isn't looking, you buy a little gold-thread tassel for her abacus.*",
          "*You trade gifts by the well at the same moment, and she stares at the tassel in her palm.* *Click.* “You spent less than me.” *She ties it to her abacus at once.* “Noted. I'm keeping it anyway. Best value in the whole market.”",
          "Three coppers, and he outbid my entire morning. I'll see it every time I count.", 3, 0, 1),
        o("villain", "Whisper to the brush-seller exactly who she is", "*You lean toward the brush-seller.* That's the heiress of the Golden Vault. Price accordingly.",
          "*The brush-seller goes white and tries to give her the whole stall.* *Linyu rounds on you, scandalised, abacus raised like a weapon.* “Sovereign! I wanted to pay full price. That was the point!” *She pays it anyway, double, and stalks off with the brush, muttering about market distortions.*",
          "He nearly spoiled my first honest gift. I paid double out of spite. Worth every copper.", 2, 0, 1),
      ]
    ),
  ],
  firstKiss: {
    title: "Witnessed on the Auction Floor",
    scene:
      "*Midday at the Golden Vault, the auction floor packed with Metropolis buyers, and Zhao Linyu at the rostrum with her gavel raised over the last lot.* *She sees you at the back of the hall, sets the gavel down, and walks the length of the floor through a sea of turning heads.* “Instalments on a rooftop are all very well, Sovereign. Discreet.” *Click of the abacus bead at her hip.* “But no contract is binding until it's witnessed. Let's call this the witnessing.”",
    options: [
      o("noble", "Stand still and let the whole floor see", "Then let them witness it.",
        "*She kisses you in front of three hundred buyers, careful at first, then not careful at all.* *When she pulls back she turns to the hall without letting go of your sleeve.* “Lot closed. Not for sale. Next item.” *Nobody bids on anything for the rest of the afternoon.*",
        "Three hundred witnesses, half of them my competitors. Best publicity I've ever bought.", 3, 2),
      o("charm", "Ask what this does to her asking price", "What does this do to your asking price?",
        "*A startled laugh, loud enough to carry to the galleries.* “Ruins it, Sovereign. I've just taken myself off the market in front of the whole Metropolis.” *She kisses you again, briskly, as if stamping a receipt.* “Noted. Worth it.”",
        "Every buyer in the city watched me take myself off the market. I've never closed a better deal.", 3, 0, 1),
      o("intimate", "Walk down the aisle to meet her halfway", "*You walk down the aisle to meet her halfway.*",
        "*She stops dead, as though no one has ever come to collect her before.* *Then she hooks one finger in your collar and kisses you in the middle of the aisle, slow and thorough, while her assistant quietly sits down on the floor.* “Delivered in person,” *she breathes.* “No handling fee.”",
        "He came to collect, in front of everyone. I'd forgotten what it's like to be wanted out loud.", 3, 1),
    ],
  },
  kisses: [
    v("Payment on Account",
      "*She stops you in the corridor, kisses you once, briskly, and makes a little tick in a notebook.* “Instalment.” *Then she kisses you again, slower, and makes no tick at all.* “That one was off the books.”",
      "Two kisses, one recorded. My accounts have never been so disorderly. I adore it."),
    v("Behind the Ledger",
      "*During a long audit she lifts the ledger like a fan to hide both your faces from the clerks and kisses you behind it.* *When she lowers it her expression is perfectly professional.* “Column four is wrong. Fix it, Sovereign.”",
      "Kissed him in a meeting. The clerks saw nothing. The clerks saw everything."),
    v("Silk in the Rain",
      "*Caught in a sudden downpour between the gate and the hall, she stops in the middle of the courtyard, ruins her embroidered hem in a puddle, and kisses you in the rain.* “Silk's ruined.” *Rain runs down her smile.* “Worth it. Don't tell anyone I said that.”",
      "Forty silver of embroidery in a puddle. Best money I ever lost."),
  ],
  firstNight: {
    title: "The Ledger Lamp Goes Out",
    scene:
      "*Her ledger room past midnight, the lamp that has burned on her desk every night for ten years throwing gold light across the shelves. Zhao Linyu closes the last book and doesn't reach for the next.* “The vault was an auction, Sovereign. You bid, I lent.” *Click of a bead.* “Months ago I quoted you a morning-after and told you it wasn't on the market.” *Her fingers hover by the wick.* “Revised terms: no charge. Stay here, in my own rooms, and be here for breakfast. I'm the one asking.”",
    options: [
      o("noble", "Lay your hand over hers and put it out together", "*You lay your hand over hers at the wick.* Together, then.",
        "*The flame dies between your fingers, and the room goes dark and soft and very quiet.* *She finds your collar, your jaw, your mouth, and her sentences get very short.* “Stay. Till morning. No counting.” *She leads you through the door behind the shelves.*",
        "Ten years of that lamp. He put it out with me, and he was still there at breakfast. Off the market. Gladly.", 3, 2),
      o("charm", "Ask whether breakfast is included", "Is breakfast included in the revised terms?",
        "*She laughs, low and a little shaky.* “Congee, Sovereign. Two kinds. I ordered it this afternoon.” *She pinches the wick out, catches your sash in the dark and walks backward, drawing you with her.* “Let's call it a long-term arrangement,” *she murmurs against your mouth.*",
        "Ordered breakfast for two before I'd even asked. Presumptuous. Correct.", 3, 1, 1),
      o("intimate", "Draw the gold pins from her hair, one by one", "*You reach up and draw the first gold pin from her hair.*",
        "*She stands very still and lets you, counting under her breath from pure habit: one, two, five, seven.* *Her hair falls; she loses count; she blows out the lamp without looking.* “...I stopped at seven,” *she whispers in the dark.* “Stay anyway. Till I can count again.”",
        "Lost count at seven pins. Woke at sunrise still not counting, and he was there. Lose it again tomorrow.", 3, 2),
    ],
  },
  nights: [
    v("Three Meetings Cancelled",
      "*You wake to find her already awake, chin on your chest, watching you with an expression she has never once worn at her desk.* “I've cancelled the morning,” *she says.* “All of it. Three meetings.” *She settles back down.* “Let's call it an investment.”",
      "Three meetings cancelled. I'll lose money. I'm not sorry. Who am I?"),
    v("Gold Beads on the Floor",
      "*Sometime in the night the abacus slides off the bedside table and scatters its gold beads across the floorboards.* *She lifts her head, considers the mess, and lays it back down on your shoulder.* “Tomorrow.” *Her fingertip traces idle sums on your chest instead, adding up nothing at all.*",
      "Beads all over the floor and I didn't get up. The old me would have fainted."),
  ],
  reactions: {
    breakthrough: {
      text: "*A gold-edged slip arrives by runner, in her immaculate hand.* “Valuation revised upward, Sovereign. Again.” *Below:* “I'm running out of columns. Come and let me appraise the difference in person.”",
      thought: "He keeps appreciating. The one asset I'd never sell.",
    },
    breakthroughFailed: {
      text: "*Her note is short, and there isn't a single number in it.* “Father lost everything once and never got back up. You will. I've seen your books.” *A last line, pressed hard:* “Come home. Tea's on. No accounts tonight.”",
      thought: "No figures. He'd know something was wrong if I sent figures. I'm not counting this. I'm holding it.",
    },
    welcomeBack: {
      text: "*A gold-edged invoice waits on your desk.* “Two days' absence, Sovereign. Late fees accrued: considerable. Payable in person.” *Underneath, smaller, with no figure beside it:* “Missed you.”",
      thought: "Two words without a price. The most I've ever written in a margin.",
    },
    guardianWon: {
      text: "*A note arrives with a single gold abacus bead folded inside.* “The whole valley's betting on you now, Sovereign. I bought in early.” *Below:* “Best return of the year. Come and let me congratulate my investment.”",
      thought: "Bought in when nobody else would. Being right about him is my favourite feeling.",
    },
  },
};

export const LIVING: LivingTogetherPack[] = [MINGYUE, HUAQIAN, XIEWUYOU, CHILIAN, ZHAOLINYU];
