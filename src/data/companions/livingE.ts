// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Part E: Gu Wen, Xuan Ji (Emerald Bamboo Sanctuary) · Qin Shuang, Ying Xue, Yan Feiyan (Frostveil).
import type { CloseScene, HangoutScene, LivingTogetherPack, SceneOption, Vignette } from "../../types/companionStory";

type Deltas = NonNullable<SceneOption["deltas"]>;

/** One reply: tone, label, prompt, reply, thought, deltas. */
function o(tone: SceneOption["tone"], label: string, prompt: string, reply: string, thought: string, deltas: Deltas): SceneOption {
  return { tone, label, prompt, reply, thought, deltas };
}

function h(
  activity: HangoutScene["activity"],
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  ...options: [SceneOption, SceneOption, SceneOption]
): HangoutScene {
  return { activity, feeling, title, scene, options };
}

function cs(title: string, scene: string, ...options: [SceneOption, SceneOption, SceneOption]): CloseScene {
  return { title, scene, options };
}

function v(title: string, text: string, thought: string): Vignette {
  return { title, text, thought };
}

export const LIVING: LivingTogetherPack[] = [
  // =================================================================================================
  // GU WEN — calm, precise, dry; "Hm." before a diagnosis; reaches for a wrist; quotes his folio.
  // "Patient" in daily life, "Brother" once sworn. Loves tea and herb walks; dislikes rooftops.
  // =================================================================================================
  {
    companionId: "guwen",
    hangouts: [
      h(
        "tea",
        "loves",
        "Seventy Beats",
        "*On the terrace at dusk, Gu Wen has set out a clay pot and two cups, and nothing at all to time the steeping.* “Hm. No hourglass, Patient. I time tea by my own pulse. Seventy beats.” *He rests two fingers on his wrist, eyes half closed, then pours.* “This is the only place on the mountain where nobody comes to me sick. Sit. We will not discuss anyone's health. Including yours.”",
        o("noble", "Drink and leave him his quiet", "Then we'll say nothing at all. Pour.",
          "*He pours. For a long while there is only the wind in the pines and the small click of cups being set down.* “Hm.” *He refills yours without looking.* “Best consultation I've had all month. No complaints, no symptoms, no lies.”",
          "He sat in silence with me as if it were a gift, not a chore. Most men fidget by the third cup.", { affection: 3, trust: 1 }),
        o("charm", "Offer to time the next pot by his pulse", "Next pot, I'll time it. Give me your wrist.",
          "*He hesitates, then lays his wrist in your palm with poor grace.* “Hm. Count properly. Not too fast. My heart is not a festival drum.” *At seventy you nod and he pours. The tea is perfect, and he looks faintly betrayed.*",
          "My own pulse, read by someone else, and the tea came out the same. I'm not sure what to make of that. Something good.", { affection: 3 }),
        o("villain", "Ask what he'd brew for a man you hated", "And if I asked you to brew a pot for a man I hated?",
          "“Hm. I'd brew him this one.” *He sips.* “Then I'd tell him to sleep more and drink less, and he'd hate me back. That's the only poison I deal in, Patient.” *A dry glance.* “Ask again and I'll make yours bitter.”",
          "He knocks on my oath every few weeks, like a man tapping a wall to hear if it's hollow. It isn't. He knows. He keeps knocking.", { affection: 2, trust: 1, awe: 1 })
      ),
      h(
        "spar",
        "likes",
        "Triage Under Fire",
        "*In the Celestial Martial Arena, Gu Wen has propped a straw dummy against a post and tied a red rag around its leg.* “Field drill, Patient. That is a broken thigh bone. I splint it. You try to stop me.” *He rolls up his sleeves, a bandage roll between his teeth.* “Don't hold back. Battlefields don't.”",
        o("noble", "Press him hard, but fair", "Fair enough. I'll come at you the way a battle would.",
          "*You drive him round the dummy three times; on the fourth pass he ducks under your arm and knots the splint tight.* “Hm. Done. Eleven breaths.” *He is winded and very pleased.* “At the river crossing it took me forty. I'll take eleven.”",
          "He pushed me like a real battle and let me finish like a real medic. That's exactly the drill I wanted.", { affection: 2, trust: 1 }),
        o("charm", "Collapse beside the dummy, groaning", "Groan theatrically and fall down beside the dummy. Two patients now, Doctor.",
          "*He looks at you. He looks at the dummy.* “Hm. Triage.” *He steps over you, splints the dummy, and only then kneels to take your pulse.* “Patient faking. Pulse insolent. Second priority.” *The corner of his mouth gives him away.*",
          "He made himself a casualty to see who I'd treat first. The honest wound, always. He laughed when I passed him by.", { affection: 2 }),
        o("villain", "Snatch the bandages out of his hands", "Battlefields don't hand you your supplies. Knock the roll away mid-knot.",
          "*The bandage roll goes skittering across the sand. Gu Wen stares at his empty hands, then tears a strip from his own sleeve without a word and finishes the splint with it.* “Hm. Correct lesson. Rude, but correct.” *He holds up the ruined cuff.* “You're buying me a new robe.”",
          "He took my bandages and I found another. That is what a battlefield teaches. I'll drill the disciples on it tomorrow.", { affection: 1, awe: 2 })
      ),
      h(
        "herbwalk",
        "loves",
        "The Dew-Hour Orchid",
        "*Before dawn on the ridge, Gu Wen goes down on both knees in the wet grass and parts a clump of fern as gently as a wound dressing.* “Hm. Patient. Come here. Slowly.” *Beneath the fronds, a small white orchid with nine petals is opening in the dew.* “Ghost-thread orchid. I have seen one other in my life, and it saved a man's lungs. Don't breathe on it.”",
        o("noble", "Kneel beside him and let it bloom", "Leave it in the ground. We'll know where it lives.",
          "*He sits back on his heels, relieved and faintly surprised.* “Hm. Most men ask what it sells for.” *He sketches it in his folio, petal by petal, and marks the spot with a cairn of three stones.* “It will seed. In ten years there'll be a slope of them. Medicine takes patience.”",
          "He let it live. A sect master who leaves medicine in the ground for ten years from now. I could work beside that for the rest of my life.", { affection: 3, trust: 2 }),
        o("charm", "Suggest he name the slope after himself", "Somebody should name a slope of these. The Physician's Orchid has a ring to it.",
          "“Hm. Physicians who name plants after themselves end up as footnotes.” *He studies the orchid for the length of a careful diagnosis.* “...Though the folio does have a blank line under the heading.” *He writes something small and covers it with his thumb before you can read it.*",
          "I wrote it down. Not my name; I'm not that vain. The date, and 'found with him'. Close enough.", { affection: 3 }),
        o("villain", "Ask who else knows this ridge", "One in your lifetime, and now it's on my mountain. Who else walks this ridge?",
          "*He follows your thought to its end and doesn't like it, then likes it anyway.* “Hm. Nobody. Keep it that way.” *He brushes the fern back over the bloom.* “A plant this rare brings collectors with shovels. Post a guard, Patient. A quiet one.”",
          "He thought like a thief to protect a flower from thieves. That's how his mind works. I'm starting to rely on it.", { affection: 2, awe: 2 })
      ),
      h(
        "cooking",
        "likes",
        "Salt by the Pill Scale",
        "*The Spirit Kitchen has gone very quiet. Gu Wen stands at the stove weighing salt on a brass pill scale, one pinch at a time, while the head cook watches with a hand pressed to his heart.* “Hm. Medicinal congee, Patient. The ratio is everything.” *He adds a grain, then removes it.* “Stir. Clockwise. Thirty turns. I'll know if you cheat.”",
        o("noble", "Stir exactly as prescribed", "Clockwise. Thirty turns. Then you taste.",
          "*You stir with perfect discipline. He tastes, frowns, tastes again.* “Hm. Edible. Nourishing. Bland as a prescription.” *Behind his back the cook slips in a spoon of ginger. Gu Wen tastes once more.* “...Much improved. My ratio was clearly correct.”",
          "He followed every instruction and the congee was better for it. The ginger had nothing to do with it.", { affection: 2, trust: 1 }),
        o("charm", "Throw in a pinch by eye", "Grab a pinch of salt with your fingers and toss it in, unmeasured.",
          "*He makes a sound as if you had stabbed a patient.* “That was not a dose. That was a guess.” *He tastes, and goes still.* “Hm.” *He tastes again.* “...Folio entry: some cooks measure with their fingers. Inexplicable. Accurate.”",
          "He salted by hand and got it right. I spent twenty minutes with a scale. I'll be thinking about this for weeks.", { affection: 2 }),
        o("villain", "Point out his scale has been tampered with", "Your scale's off. Someone filed the counterweight. Who sold it to you?",
          "*He lifts the brass weight to the window and finds the shaved edge.* “Hm.” *His voice goes very calm.* “The alchemy supplier in the valley. Eleven years ago.” *He pockets it.* “Eleven years of slightly wrong doses. I'll be writing him a letter, Patient. You may read it first.”",
          "He saw a filed weight from across a kitchen. I've used it every day for eleven years. Who is this man.", { affection: 1, awe: 2 })
      ),
      h(
        "stargazing",
        "dislikes",
        "Fall Risk",
        "*On the roof of the Scripture Tower, Gu Wen sits bolt upright with one hand clamped to a ridge tile and the other holding his collar shut against the night air.* “Hm. Patient. I have set eleven bones from roof falls this year. Eleven.” *He does not look up at the stars once.* “Night damp settles in the lungs. Show me the pretty one and we can go down.”",
        o("noble", "Take him down to watch from the courtyard", "Come on. The stars look the same from the courtyard.",
          "*He is down the ladder before you finish the sentence, and only on solid flagstones does he tip his head back.* “Hm. They do look the same.” *A pause.* “Better, actually. Nobody here is about to fracture a wrist.”",
          "He took me off the roof without making me say I was afraid. I wasn't afraid. I was clinically concerned.", { affection: 1, trust: 1 }),
        o("charm", "Name the stars after his remedies", "That bright one is Ginger. That cluster is Bitter Tonic. The faint one's a missed dose.",
          "“Hm.” *Despite himself, he looks up.* “That one would be Willow Bark. Pale, and nobody takes it seriously.” *He names four more, still gripping the tile with white knuckles.* “I'm going down now. This was tolerable. Don't tell anyone it was tolerable.”",
          "He gave the sky a pharmacopoeia so I'd look at it. I looked. I'm still never climbing up there again.", { affection: 1 }),
        o("villain", "Say the roof is the one place nobody listens", "Nobody can overhear us up here. That's why I come.",
          "*He considers the drop, then you, then the drop again.* “Hm. Also nobody can reach us quickly when one of us breaks a leg.” *But he lowers his voice.* “Fine. Say what you came to say, Patient. Quickly. My knees are drafting a complaint.”",
          "He brings secrets to the roof because nobody follows him there. Sensible. I hate that it's sensible.", { affection: 0, trust: 1, awe: 1 })
      ),
      h(
        "market",
        "likes",
        "The Immortal Vigour Hawker",
        "*In the valley market, a hawker on an upturned crate is selling red pills by the handful.* “Immortal Vigour! Ten years of life a pill!” *Gu Wen has stopped dead in front of him, folio already open.* “Hm. Patient. That's flour, honey and cinnabar. The cinnabar is the part that takes the ten years.”",
        o("noble", "Buy the crate and let him lecture", "I'll buy the whole crate. Now, Doctor, tell these people what's in it.",
          "*The hawker takes your silver and vanishes. Gu Wen climbs onto the empty crate with great reluctance and lectures a growing crowd on cinnabar for a quarter of an hour.* “Hm. Questions?” *Thirty hands go up. Most of them are about rashes.*",
          "He bought poison to stop it being sold, then handed me a pulpit. I treated nine rashes in a market square. Good day.", { affection: 2, trust: 2 }),
        o("charm", "Ask the hawker to take the Doctor's pulse", "Ten years a pill? My friend should take one. Check his pulse first, master.",
          "*The hawker, cornered, seizes Gu Wen's wrist and declares him dangerously weak.* *Gu Wen takes the hawker's wrist in return.* “Hm. Liver like old saddle leather. You've been eating your own stock.” *The man goes pale, and the crowd roars.*",
          "He set the quack to diagnose me, and the quack diagnosed himself instead. Beautifully done.", { affection: 2 }),
        o("villain", "Follow the cinnabar to whoever supplies it", "Leave him. Someone in this valley mines that cinnabar and sells it to fools. Find him.",
          "*His brush stops.* “Hm. You want the well, not the bucket.” *He watches the hawker a moment longer, then closes his folio.* “Find the mine, Patient, and I'll write the guild a letter they cannot ignore. The man on the crate gets a free examination. Whether he wants it or not.”",
          "He looks past the liar to the people who sell the lies. I treat the patient in front of me. Between us we might cover the whole disease.", { affection: 1, awe: 2 })
      ),
    ],
    firstOath: cs(
      "Not for Medicinal Use",
      "*Late in the clinic, after the last patient, Gu Wen reaches down a dusty jar from the top shelf. The label, in his own cramped hand, reads: not for medicinal use.* “Hm. Shelved it the year I came to the Sanctuary. There was never anyone to open it with who wasn't a patient.” *He sets out two cups, then, very deliberately, folds his hands in his lap.* “For the length of this jar I won't take your pulse. You'll tell me how you are, Patient, and I'll take your word for it. Novel treatment. Untested.”",
      o("noble", "Tell him honestly how you are", "Tired. Glad to be here. Better than my pulse would tell you.",
        "*His fingers twitch toward your wrist, and he sits on his hand.* “Hm. Better than the pulse would say.” *He pours, and studies you over the cup.* “I believe you. That's harder than it sounds, for a physician.” *He drinks.* “Same again in a month. That's a follow-up, not a prescription.”",
        "Took a man's word over his pulse. Twenty years of medicine, and I've never once done that. The jar was worth the wait.", { affection: 3, trust: 2 }),
      o("charm", "Ask what his folio prescribes for this", "What does the folio prescribe for two men and an unopened jar?",
        "“Hm. Nothing. There's no entry.” *He takes out his brush, writes a single line, and turns the folio round so you can read it: wine, shared, unmeasured; dose as needed.* *Then he uncorks the jar.* “Peer review welcome, Patient.”",
        "A new page in the folio with no patient's name on it. I'll have to think of a heading. Something dry.", { affection: 3, awe: 1 }),
      o("villain", "Lie to him, and see if he reaches for your wrist", "Never better. Meridians like a child's.",
        "*His hand gets halfway to your wrist before he stops it and lays it flat on the table.* “Hm. That was a lie. I'm almost certain.” *He pours anyway.* “I said I'd take your word. I didn't say it would be easy.” *He drinks.* “Lie again after the second cup. I'm told it gets easier.”",
        "He lied to test me, and I didn't check. That's trust, I suppose. It itches like a wound closing.", { affection: 2, trust: 2, awe: 1 })
    ),
    drinks: [
      v(
        "One Jar, Measured",
        "*Gu Wen pours the wine in exact half-cups and writes the date on the jar in ink.* “Hm. Two cups each. Physician's orders.” *By the third he has stopped measuring, and by the fourth he is telling you about a goat that once ate an entire medicine chest at Cinnabar Pill Valley.*",
        "Folio entry: wine, shared. Measured at first, unmeasured after. Both correct."
      ),
      v(
        "Needles at Dawn",
        "*He turns up at the arena with his roll of silver needles and a rare gleam in his eye.* “Hm. I've been practising on the dummy.” *He has three of your sleeves pinned to the posts before you catch his wrist, and he laughs the whole time you are twisting him into the sand.*",
        "Three sleeves before he caught me. I'll set his shoulder afterwards either way. That's friendship, with a physician."
      ),
      v(
        "The Fever Watch",
        "*Third watch in a full fever ward. You trim the lamps while Gu Wen dozes upright on a stool, ten minutes at a time.* *Each time a patient stirs, his eyes open before yours do.* “Hm. Still breathing. All of them.” *He passes you the tea and goes back to sleep sitting up.*",
        "He kept watch over twelve fevers with me. Didn't ask to. Didn't need to."
      ),
    ],
    reactions: {
      breakthrough: {
        text: "*A note arrives in his small, cramped hand, with a sprig of dried ginseng tucked inside.* “Hm. Breakthrough confirmed. I felt your qi from the clinic and three of my patients sat up in bed.” *Underneath:* “Come by tomorrow, Patient. I'm taking your pulse whether you like it or not.”",
        thought: "His meridians will have shifted again. I've started a new page. I'll need several.",
      },
      breakthroughFailed: {
        text: "*Gu Wen is at the door of your seclusion chamber before the dust settles, satchel open, and says nothing at all until he has checked both your wrists.* “Hm. Nothing torn. Nothing that won't knit.” *He sits down on the floor beside you.* “The body isn't ready yet, Patient. That isn't failure. That's a diagnosis, and we'll treat it.”",
        thought: "I've watched good cultivators break themselves trying again the very next day. He won't. I'll sit here until I'm sure.",
      },
      welcomeBack: {
        text: "*Gu Wen meets you at the gate with a chart already drawn up.* “Hm. Two days, Patient. Possibly three. You've slept badly and eaten on the road.” *He takes your wrist, and for once holds it a moment longer than he needs to.* “...Welcome back. The clinic was quiet. I disliked it.”",
        thought: "Missed him. Charted it as 'mild unease'. It was not mild.",
      },
      guardianWon: {
        text: "*A runner arrives with a jar of his best wound salve and a note.* “Hm. A guardian beaten. I'm told you led with your left shoulder again, Patient.” *Underneath, smaller:* “Well fought. Come and be examined. Today.”",
        thought: "Proud of him. Furious about the shoulder. A physician can be both.",
      },
    },
  },

  // =================================================================================================
  // XUAN JI — slow, warm, dryly amused; tea and water metaphors; "Mm. We'll see."; "young man".
  // Domain sovereign of the Emerald Bamboo Sanctuary: scenes at her court, or when she visits.
  // Loves tea and stargazing; dislikes sparring (she simply won't run about).
  // =================================================================================================
  {
    companionId: "xuanji",
    hangouts: [
      h(
        "tea",
        "loves",
        "Water From Three Springs",
        "*In her tea pavilion above the Sanctuary springs, Xuan Ji has set out three kettles, each filled from a different spring, and the same leaf in three cups.* “Mm. Taste, young man. Same tea. Different water.” *She folds her hands in her lap.* “I've done this every morning for a hundred and eighty years. You're the first person I've asked to join me.”",
        o("noble", "Taste each slowly and name the difference", "The first is bright. The second is heavy. The third tastes like rain on stone.",
          "*She lets the silence steep, as she would a leaf.* “The third comes up through granite older than the Sanctuary.” *She refills only that cup.* “Rain on stone. Mm. My husband used to say ‘wet roof’. You'll do much better, young man.”",
          "He tasted the granite. My mother could. No one since, not even Song Heng. I'd stopped expecting a third.", { affection: 3, trust: 2 }),
        o("charm", "Say they all taste of her company", "Honestly? They all taste of your company. I can't tell them apart.",
          "*She laughs, low and warm.* “Shameless.” *She pours you a fourth cup from the first kettle.* “That one is plain hot water, young man, and you didn't notice. I'll take it as praise of my company rather than an insult to your tongue.”",
          "He flattered me and failed my test in one breath. Somehow that was the best part of my morning.", { affection: 3 }),
        o("intimate", "Ask to taste the third from her cup", "Let me taste the third from your cup. I suspect it's different.",
          "*One eyebrow rises, very slowly.* “Mm.” *She turns her cup so the rim her lips touched faces you, and holds it to your mouth herself.* “Well, young man? Is it different?” *She doesn't wait for an answer before she drinks from the same place.*",
          "Bold, and not rushed about it. He asked like a man who knows how long a leaf needs. I'm not too old to blush, it seems.", { affection: 3, trust: 1 })
      ),
      h(
        "spar",
        "dislikes",
        "She Doesn't Move",
        "*The Sanctuary's practice court. You asked for a bout; Xuan Ji has accepted by sitting down on a cushion in the exact centre of the ring and pouring herself tea.* “Mm. Begin whenever you like, young man.” *She sips.* “I've always found running about rather undignified. My husband did the fighting. I did the waiting, and I was much better at it.”",
        o("noble", "Bow, sit opposite, and call it a draw", "Then we'll call it a draw. May I have a cup?",
          "*She pours without looking up.* “A draw. How diplomatic.” *A small, dry smile.* “The disciples will say you lost your nerve. Let them. Old women and sovereigns can afford a little gossip.”",
          "He didn't drag me into it and didn't pretend to let me win. A draw, with tea. Sensible boy. Old boy.", { affection: 1, trust: 1 }),
        o("charm", "Lunge at her, politely, and see what happens", "Lunge at her, very politely, and see what she does.",
          "*She tilts one shoulder a finger's width. Your own momentum carries you past her, off the edge of the court and into the lotus pool.* *When you surface, she is still sipping.* “Mm. That's why I don't move, young man. Everyone else does it for me.”",
          "A lifetime of watching young men lunge. They always lunge. He laughed when he came up wet; that's the rare part.", { affection: 1, awe: 1 }),
        o("villain", "Tell her you won't go easy because she's old", "I won't go gently because you're old. Stand up.",
          "*For a moment the springs go perfectly still.* *She sets down her cup and rises, and the weight of two hundred and thirty years of cultivation rolls across the court like a tide coming in.* “Good. I'd have been insulted.” *She sits back down.* “That's enough, I think. My tea is getting cold.”",
          "He didn't treat me like porcelain. I showed him a little of the tide. A little was plenty, for both of us.", { affection: 1, awe: 2 })
      ),
      h(
        "herbwalk",
        "likes",
        "Moss That Remembers",
        "*She walks you along the stream that feeds her springs, so slowly that the bamboo seems to pass you rather than the other way round.* *At a mossy stone she kneels, presses her thumb into the moss and holds up a damp green print.* “Spring-moss. It only grows where the water has never once been fouled.” *She offers you her thumb.* “Smell it, young man. That's what clean smells like. Most people never learn.”",
        o("noble", "Ask where it no longer grows", "And where has it stopped growing?",
          "*She stands, and her face goes still as a pond.* “Below the old dye-works, forty years ago. Below the Alliance camp, three years ago.” *She brushes off her knee.* “Mm. You ask the right questions. I'll show you the dead places next time. Bring stones; they'll need a new channel.”",
          "He asked where the harm is, not where the beauty is. That's how a keeper thinks.", { affection: 2, trust: 2 }),
        o("charm", "Say her wrist smells of lotus, and ask which he prefers", "Clean, yes. And your wrist smells of lotus. Which should I prefer?",
          "*She lets you hold her wrist and doesn't hurry to take it back.* “Mm. That's a dangerous question to ask a widow alone in a bamboo grove, young man.” *She reclaims her hand at last, without blushing in the slightest.* “Moss. The correct answer was moss. We'll see if you learn.”",
          "He chose, and I didn't let him say it. He'll say it again. I hope.", { affection: 2 }),
        o("villain", "Note whoever fouls this stream poisons her court", "So whoever fouls this stream poisons the whole Sanctuary.",
          "*She turns her head slowly.* “Yes, young man. That's why I walk it every morning, and why nobody else may.” *She resumes her pace.* “I've never told anyone that. You worked it out from a pinch of moss. Mm. I shall have to be more careful around you.”",
          "He sees weak points the way I see water. One look, and he knows where it runs. I'm glad he's on my side of the stream.", { affection: 1, awe: 2 })
      ),
      h(
        "cooking",
        "likes",
        "Twenty-One Pleats",
        "*In her private kitchen at the Sanctuary, Xuan Ji is folding bamboo-shoot dumplings, and every one has exactly twenty-one pleats.* *She slides a round of dough across the board to you.* “Twenty-one, young man. Fewer and the soup escapes. More and you're showing off.” *She doesn't look up.* “I'll know.”",
        o("noble", "Fold slowly, counting under your breath", "One. Two. Three... Fold slowly and count every pleat aloud.",
          "*She listens to you count all the way to twenty-one, then inspects the result.* “Mm. Lopsided. Honest.” *She sets it in the steamer beside hers, in the place of honour.* “My first was lopsided too. My mother-in-law ate it and said nothing. I loved her for that.”",
          "He counted like a disciple and didn't rush. The dumpling was dreadful. I've put it in the middle.", { affection: 2, trust: 1 }),
        o("charm", "Fold twenty-two and confess to showing off", "Twenty-two pleats. I may have been showing off.",
          "*She takes it, counts, and laughs into her sleeve.* “Twenty-two. And you admit it.” *She pinches one pleat flat with a fingertip.* “There. Now it's modest. Don't tell anyone a sovereign tried to impress an old woman with a dumpling.”",
          "Showing off for me, with dough. At my age. It worked.", { affection: 2 }),
        o("intimate", "Ask her to guide your hands through the folds", "Show me. Put your hands over mine.",
          "*She rises without a word, comes round behind you and lays her floury hands over yours.* “Pinch. Turn. Pinch.” *Her voice is very close to your ear and entirely unhurried.* “Mm. You're tense, young man. Dough can tell. So can I.”",
          "I taught him twenty-one folds with my hands on his. It took rather longer than necessary. I'm not sorry.", { affection: 2, trust: 1 })
      ),
      h(
        "stargazing",
        "loves",
        "The Star That Isn't Listed",
        "*On the roof of her lotus pavilion at the Sanctuary, Xuan Ji has spread a quilt and set a pot of tea on a tray, as if the stars were guests.* *She points, without hurry, to a faint reddish star low over the bamboo.* “My husband named that one. It isn't in any almanac. He said it was the only star as stubborn as I was.” *She pours.* “I've never shown it to anyone, young man. Lie down. Your neck will thank you.”",
        o("noble", "Ask what he called it", "What did he call it?",
          "*She smiles up at the sky.* “Mule.” *A long, warm laugh.* “He was not a poet, young man. He was right, though.” *She tucks her arm through yours under the quilt.* “I'm glad someone else knows. A star ought to have more than one person who remembers its name.”",
          "Someone else knows the Mule now. I didn't think I'd ever share it. It didn't take anything away.", { affection: 3, trust: 2 }),
        o("charm", "Ask her to choose a star for you", "Then pick one for me. Whichever looks most like me.",
          "*She studies the sky with great seriousness.* “Not that bright one. Too sure of itself.” *She points instead to a dimmer star beside it, one that seems to hide.* “That one. Much older than it looks.” *She sips her tea, thoroughly pleased with herself.*",
          "Named him a sly star. He knew exactly why, and he laughed anyway.", { affection: 3, awe: 1 }),
        o("intimate", "Lie closer, under the same quilt", "Your stars are very far away. I'd rather be closer to you.",
          "*She lifts the edge of the quilt without a word, and you lie down so close her hairpins catch your sleeve.* “Mm. I was hoping you'd be bold, young man. I didn't want to have to arrange it.” *She rests her head on your shoulder and goes on naming stars, much more slowly than before.*",
          "I named every star in the eastern sky to keep him there. He knew. He stayed.", { affection: 3, trust: 1 })
      ),
      h(
        "market",
        "likes",
        "The Third Price",
        "*In the market town below the Sanctuary, Xuan Ji sits down on a porcelain seller's porch as if she owned it, and accepts a cup of his tea.* *She has been looking at the same pale green teapot for half an hour.* “Mm. Patience, young man. The first price is for travellers. The second is for the impatient.” *The merchant is sweating.* “The third price is for me.”",
        o("noble", "Sit and wait beside her", "Then I'll wait for the third price with you.",
          "*You sit. You drink. The shadows move along the porch.* *Somewhere in the second hour, the merchant simply wraps the teapot and sets it in her lap.* “Mm.” *She pays him more than the third price.* “You see? He wanted to be waited for. Most people do, young man.”",
          "He sat two hours on a porch for a teapot and didn't sigh once. I'm keeping him.", { affection: 2, trust: 1 }),
        o("charm", "Tell the merchant she's enjoying his company", "Master, you've misjudged her. She isn't haggling. She's enjoying your company.",
          "*The merchant blinks. Xuan Ji turns her head slowly toward you, eyes glinting.* “Young man. You've undone my mother's technique and mine in one sentence.” *The flustered merchant drops his price on the spot. She sighs.* “...And improved it. Mm. I shall have to rethink everything.”",
          "He told a stranger the truth about me and got me a better price. Infuriating. Charming. Both.", { affection: 2 }),
        o("villain", "Point out the merchant's tea comes from her springs", "Your tea, master. It's from her springs, isn't it? Bought cheap and sold dear.",
          "*The merchant goes white. Xuan Ji takes another sip, very slowly.* “Mm. So it is.” *She sets down her cup.* “The teapot as a gift, I think. And then we'll discuss your supplier.” *A sidelong look at you.* “You have a nose for theft, young man. I find it rather attractive.”",
          "He tasted my own springs in a stranger's cup and named the thief. I'd been drinking it for half an hour and missed it.", { affection: 1, awe: 2 })
      ),
    ],
    firstKiss: cs(
      "Served Hot, in Daylight",
      "*Morning on the Sanctuary's open tea terrace, where pilgrims queue for a cup from the Matron's own hand.* *Xuan Ji pours yours in front of all of them, unhurried, the way she pours everyone's.* “Mm. The last time, young man, I let the tea go cold.” *She sets the cup aside, rounds the counter, and stops so close her sleeve brushes yours.* “This time it's hot, and it's morning, and I find I'm too old to keep good things in back rooms.”",
      o("noble", "Stand still and let her decide", "Stand still, in front of everyone, and let her choose.",
        "*She takes your face in both hands, in full sight of forty pilgrims and two scandalised disciples, and kisses you slowly, as if there were no queue at all.* *Then she goes back behind the counter and pours the next cup without spilling a drop.* “Mm. Next.”",
        "For three years they've called me the widow at the springs. Let them find a new name. I'll answer to it.", { affection: 3, trust: 2 }),
      o("charm", "Ask whether every cup comes with one", "Is this included with every cup, Matron?",
        "*Laughter runs down the queue.* “Mm. Certainly not.” *She kisses you anyway, unhurried, while the whole terrace watches.* “Tea is for pilgrims, young man.” *She hands you the cup, still hot.* “That was for regulars. There's only the one.”",
        "He made them laugh first, so they were laughing with me. Clever young man. I'll keep him.", { affection: 3, awe: 1 }),
      o("intimate", "Meet her halfway, and take your time", "Meet her halfway, in the open, and take your time about it.",
        "*You meet her halfway, and she laughs low against your mouth.* *Her hand comes to rest over your heart, exactly where it rested over the cold pot.* “Mm. Still jumps like a boy's,” *she murmurs, for your ears only, while the pilgrims pretend not to look.*",
        "In daylight, at my own springs, in front of everyone. I should have done it decades ago. He wasn't here decades ago.", { affection: 3, trust: 1 })
    ),
    kisses: [
      v(
        "Never Interrupt a Pour",
        "*She is in the middle of pouring when you kiss the side of her neck.* *She doesn't spill a drop; she finishes the cup, sets the pot down, and only then turns her face up to yours.* “Mm. Never interrupt a pour, young man.” *Then she kisses you like a reward for waiting.*",
        "Not a drop spilled. A lifetime of steady pouring, for exactly this."
      ),
      v(
        "On Her Own Schedule",
        "*At the edge of the spring she draws one painted fingertip along your jaw, studying you like an old lotus she is deciding where to trim.* “Hold still.” *Her kiss is slow and entirely on her own schedule.* “There. Now you may move.”",
        "I take my time with everything I love. He's learning that's a compliment."
      ),
      v(
        "In Front of Everyone",
        "*She arrives at Cloudpeak unannounced, and before the gate steward has finished his bow she has crossed the courtyard and kissed you in full view of forty disciples.* “Mm. The young ones kiss in corridors,” *she murmurs.* “I prefer courtyards.”",
        "Forty disciples saw. Good. Let them talk. I was discreet through a hundred and forty years of marriage and three of mourning."
      ),
    ],
    firstNight: cs(
      "Rain on the Bamboo Roof",
      "*Night at the Sanctuary, and rain is drumming softly on the bamboo roof of her own chambers.* *Xuan Ji draws the pins from her hair one by one and lays them in a row on the lacquer table, never hurrying, until only one is left.* “Mm. At the warm spring, young man, the night belonged to the spring.” *She turns the last pin in her fingers.* “I have woken alone in this bed for a very long time. I'd like to find out whether I still remember how to wake beside someone. Stay until morning.”",
      o("noble", "Promise to be there when she wakes", "I'll be here when you wake. However early that is.",
        "*She smiles at that and takes both your hands in hers.* “Early. The fifth bell. Habit.” *She leans over and turns down the lamp.* “I may reach for the springs out of habit, and find you instead. Let me.” *Then there is only the sound of the rain.*",
        "He promised me the morning. Mornings are the hardest part of being alone. I'd never told anyone that.", { affection: 3, trust: 2 }),
      o("charm", "Ask where breakfast is served", "And breakfast? Served in bed, or at the springs?",
        "*She laughs, low and warm.* “Mm. In bed, young man, and late, and I'll pour.” *She pinches out the lamp, and the dark comes in soft as the rain.* “Don't expect it every morning. Only the ones you stay for.”",
        "Breakfast for two. I'll have to remember how many leaves. I used to know.", { affection: 3, trust: 1 }),
      o("intimate", "Take the last pin from her fingers", "Take the last pin from her fingers and lay it with the others.",
        "*You set it at the end of the row, and her hair slides loose down her back.* *She lets out a breath she seems to have held for years.* “Mm. Good. Now I can't put it up again until morning.” *Her fingers find your sash, unhurried, and the lamp gutters; neither of you reaches to save it.*",
        "My hair down till morning, my pins in a row, and him still here at dawn. The Sanctuary will survive one late sunrise.", { affection: 3, trust: 1 })
    ),
    nights: [
      v(
        "The Springs Can Wait",
        "*You wake to the smell of tea and find her at the window in a loose emerald robe, hair still down, pouring two cups.* “Mm. Good morning, young man.” *She hands you one and settles back beside you as though the Sanctuary could run itself for a morning.* “It can. I've decided.”",
        "Every dawn since I came over the southern hills I rose for the springs. This morning they waited. They didn't mind."
      ),
      v(
        "The Guest Bed Is Too Narrow",
        "*Visiting Cloudpeak, she doesn't trouble with the guest pavilion.* *She simply appears at your door after the last bell with a single lantern in her hand and her robe loosely tied.* “Mm. The guest bed is far too narrow, young man. I checked.” *She blows out the lantern on the threshold, and the door slides shut behind her.*",
        "A whole life of propriety. I've decided it's overrated. He agrees."
      ),
    ],
    reactions: {
      breakthrough: {
        text: "*A letter arrives from the Sanctuary, sealed with a pressed lotus.* “Mm. Every one of my springs rippled at dawn, young man, all at once. I knew it was you before the messenger did.” *Beneath, smaller:* “Come and tell me how it felt. The tea will be poured.”",
        thought: "Stronger again, and still he'll come to an old woman's springs to tell her about it. I'll make sure he does.",
      },
      breakthroughFailed: {
        text: "*Xuan Ji comes to Cloudpeak herself and sits down beside you without a word, pouring two cups.* “I've watched a great many young people fall short at the gate, young man. Most rush back at it the next morning, and break.” *She presses a cup into your hands.* “You won't. Drink. Water wears through stone in the end, and it never once runs.”",
        thought: "He fell short and I came at once. I haven't hurried like that since the morning they took Song Heng to the tribunal. Don't tell him.",
      },
      welcomeBack: {
        text: "*A sealed note from the Sanctuary, smelling faintly of lotus.* “Mm. You've been away, young man. My springs have been sulking. So have I, rather more quietly.” *A single dried tea leaf is folded inside.* “Visit soon. I've saved the good leaves.”",
        thought: "Two days. At my age two days is nothing. It felt like a season.",
      },
      guardianWon: {
        text: "*A letter in her slow, steady hand.* “I heard about the guardian, young man. My disciples are telling it with far more swordplay than you likely used.” *A pause in the ink.* “I'm glad you're whole. Now rest. Even rivers pool.”",
        thought: "I pretended to read the news calmly. I read it three times.",
      },
    },
  },

  // =================================================================================================
  // QIN SHUANG — loud, blunt, short sentences; keeps score; "Again!", "That doesn't count!";
  // "you" with a glare, later "my rival". Loves sparring and the market; dislikes sitting still for tea.
  // =================================================================================================
  {
    companionId: "qinshuang",
    hangouts: [
      h(
        "tea",
        "dislikes",
        "Thirty-One Sips",
        "*On the terrace, Qin Shuang sits cross-legged with a teacup clutched in both fists, one knee bouncing so hard the tray rattles.* “This is it? We just sit here?” *She takes a sip and counts it under her breath.* “Thirty-one. Thirty-one sips and nothing's happened. Quiet's the worst. Quiet means thinking.”",
        o("noble", "Ask what she thinks about when it's quiet", "What do you think about, when it's quiet?",
          "*Her knee stops bouncing.* *For a long moment she glares into her cup.* “Losing.” *She sets the cup down hard.* “Forty-one times, every time it's quiet. That's why I don't sit still. Now you know. Happy? Spar me.”",
          "Told him. In the stupid quiet. It's his fault for having such a quiet terrace.", { affection: 1, trust: 2 }),
        o("charm", "New rule: first one to speak loses", "New rules. First one to speak loses.",
          "*Her eyes light up. She sets her jaw and holds out for one magnificent, crimson-faced minute.* *Then a sparrow lands on the tray.* “Ha!” *She claps a hand over her mouth, then glares at you through her fingers.* “That doesn't count. Birds don't count. Again.”",
          "I lost at being quiet. To him. That's a whole new category of losses.", { affection: 1 }),
        o("villain", "Tell her the bouncing knee betrays her feints", "Your knee's been telling me your next feint for ten minutes.",
          "*She looks down at her knee as if it has sold her to the enemy.* “It… what? Since WHEN?” *She pins it down with both hands and drains the cup in one swallow.* “Fine. I'm learning to sit still. Not because I like it. Because you're a cheater.”",
          "My knee's been giving away my feints. For how many duels? I have to sit on this terrace every day now. I hate him.", { affection: 1, awe: 1 })
      ),
      h(
        "spar",
        "loves",
        "Blind Bout",
        "*In the arena at noon, Qin Shuang tosses a strip of black cloth at your chest and ties another over her own eyes.* “New drill. Blind. Eyes lie. Ears don't.” *Her sabre hums with eager static.* “I've lost to you with my eyes open more times than I can count, and I can count very high. Come on!”",
        o("noble", "Tie the cloth on properly and fight for real", "Blindfold on, no peeking. Come at her for real.",
          "*Twenty passes by sound alone, sand hissing, steel ringing.* *On the twenty-first her sabre stops a finger's width from your ear and yours stops at her ribs.* *She tears the blindfold off, wild-eyed and grinning.* “Draw! A real one! I'm writing that down. In ink!”",
          "He didn't peek. I checked. He fought blind as honestly as he fights with his eyes open. A real draw. My first.", { affection: 3, trust: 2 }),
        o("charm", "Hum a tune so she can always find you", "Hum while you fight. Make it easy for her to find you.",
          "*She finds you three times running by the humming alone, and on the fourth she stops dead.* “...That's the Frostveil wedding song.” *She whips off the blindfold, scarlet to the collar.* “Do you KNOW that song? Don't answer! That doesn't count! Again, and hum something else!”",
          "He hummed the wedding song. On purpose? By accident? I lost the next three bouts thinking about it.", { affection: 3 }),
        o("intimate", "Let her blade find you, then step closer", "Stop moving. Let her blade find you, then step in past it.",
          "*Her sabre stops at your throat; you step in past it until there is barely a breath between you.* *She can feel you there. She goes perfectly still, blindfold on, lips parted.* “...That's not a technique,” *she whispers.* *She doesn't move away for a very long count.*",
          "Couldn't see him. Could hear him breathing. That's worse. That's so much worse.", { affection: 3, trust: 1 })
      ),
      h(
        "herbwalk",
        "likes",
        "The Lightning Pine",
        "*On the ridge path, Qin Shuang is bored for exactly as long as it takes to find a pine split down the middle by some old lightning strike.* *She stops in front of it, very quiet, and lays her palm on the blackened wood.* “Struck, and still growing.” *She glances at you, then away.* “Don't make it a thing. It's a tree.”",
        o("noble", "Say nothing; lay your hand on the bark too", "Stand beside her with your hand on the bark beside hers.",
          "*For a while neither of you says anything.* *Then she bumps your shoulder with hers, hard, which is how she says most things.* “Good tree,” *she mutters.* “Tough. I like tough.”",
          "He didn't say a word about the scar. He just stood with me. That's the right move. How does he always know the right move.", { affection: 2, trust: 2 }),
        o("charm", "Call it the best-looking tree on the ridge", "Best-looking tree on the whole ridge. The scar makes it.",
          "*She goes red from the collar up.* “It's a TREE.” *She stomps on up the path, then stops, comes back, and carves a small tally mark into the bark with her knife.* “...So I can find it again. Not for any other reason.”",
          "The scar makes it. He said it about a tree. He meant it about me. I think. I'll be thinking about it for a week.", { affection: 2 }),
        o("intimate", "Trace the lightning split slowly with a finger", "Trace the blackened split down the trunk, slowly.",
          "*She watches your finger follow the split from crown to root, and her breath catches.* “...Stop it.” *She doesn't stop you.* “That's not fair. You know what that's… you know.” *She grabs your hand mid-trace and doesn't let go of it for the rest of the walk.*",
          "He traced that tree like it was something precious. I know what he meant. I held his hand all the way down the ridge. In daylight.", { affection: 2, trust: 1 })
      ),
      h(
        "cooking",
        "likes",
        "The Stew Fights Back",
        "*The Spirit Kitchen is full of red smoke, and three cooks have fled coughing.* *Qin Shuang stands at the wok with a fistful of dried chilies in each hand, eyes streaming.* “It's FINE. It's a Frostveil stew. It's supposed to fight back.” *She throws in both fists.* “Stir! Don't let it win!”",
        o("noble", "Grab a ladle and fight the stew beside her", "Give me a ladle. Nobody fights alone in this kitchen.",
          "*You stir side by side through the smoke, coughing, until the stew finally thickens into something dark and fearsome.* *She tastes it and her eyes water harder.* “Perfect. That's how my grandmother made it.” *Very quietly:* “...Thanks for not running.”",
          "He stayed in the smoke with me. Every cook ran. My rival didn't. Obviously. He doesn't run from anything.", { affection: 2, trust: 1 }),
        o("charm", "Taste it straight-faced and ask for more chili", "Taste it, keep a perfectly straight face, and ask for more chili.",
          "*She stares at you, horrified and thrilled.* “MORE?” *You last four heartbeats before your eyes give you away.* *She points the spoon at you, cackling.* “Your ears went red! I saw it! That's one to me, my rival. I'm writing it down.”",
          "He lasted four heartbeats against Frostveil stew. Impressive. Still my point.", { affection: 2 }),
        o("villain", "Suggest feeding it to the next challenger first", "Serve this to the next swordsman who challenges us. Before the duel.",
          "*She considers it with deep, serious interest, then shakes her head hard.* “No. No tricks. I win clean.” *A pause.* “...After the duel, though. After I win. Then he eats it.”",
          "He wanted to cheat with soup. I said no, and he smiled like that was the answer he wanted. Was it a test? I hate tests.", { affection: 1, trust: 1 })
      ),
      h(
        "stargazing",
        "likes",
        "Counting the Far Lightning",
        "*On the gallery roof above the arena, Qin Shuang lies on her back with her arms folded, glaring at a clear sky.* “Stars are boring. They just sit there.” *Far off over the north, a faint thread of heat-lightning flickers, and she sits bolt upright.* “There! Count with me. One, two…”",
        o("noble", "Count with her until the thunder comes", "Three. Four. Five... Count with her, side by side.",
          "*You reach thirty-eight before a faint grumble of thunder rolls over the ridge.* *She flops back down, satisfied.* “Thirty-eight. Told you. Miles and miles off.” *She doesn't notice her shoulder is pressed against yours. Or she notices, and doesn't move.*",
          "Counted thunder with him on a roof. Stupid. Best night this month.", { affection: 2, trust: 1 }),
        o("charm", "Point out a line of stars shaped like a sabre", "That line of stars there. Looks like a sabre to me. A Frostveil one.",
          "*She squints, then lights up.* “It does! That's the guard. That's the edge.” *She traces it with a finger.* “...Fine. Stars can stay. That one can, anyway. It's mine now. I'm calling it Forty-Two.”",
          "He found a sabre in the sky and gave it to me. I named it after the win I'm going to get.", { affection: 2 }),
        o("intimate", "Lie back and pull her down beside you", "Lie back. Here. The lightning's better from down here.",
          "*She lets you pull her down, stiff as a sentry, and lies rigid beside you for a long count.* *Then the far lightning flashes again and she forgets to be stiff, and her head ends up on your shoulder.* “...This is a tactical position,” *she mutters.* “For counting. Shut up.”",
          "My head was on his shoulder for the whole storm. A tactical position. I will never admit it wasn't.", { affection: 2, trust: 1 })
      ),
      h(
        "market",
        "loves",
        "Arm-Wrestling the Smith",
        "*At the valley market a crowd has gathered round the blacksmith's stall, where Qin Shuang has her elbow on an anvil and her hand locked with the smith's huge fist.* *Her teeth are gritted, her face is scarlet, and the smith is sweating.* “If I win, the whetstone's free!” *She doesn't take her eyes off him.* “Bet on me! Somebody bet on me!”",
        o("noble", "Bet everything you carry on her", "Set a pouch of spirit stones on the anvil. On her.",
          "*The crowd gasps at the stake. Qin Shuang sees it, and something in her arm turns to iron.* *The smith's fist goes down with a bang that rattles every pair of tongs.* *She leaps up, whetstone held high.* “You bet on me! Everything! Before I'd won!” *She's beaming so hard she forgets to glare at you.*",
          "He bet everything on me before I'd won. In the clan they bet on Haoran. Every bout. Even I did.", { affection: 3, trust: 2 }),
        o("charm", "Cheer louder than the whole crowd", "Cheer for her at the top of your voice.",
          "*She glances over at the noise, startled, and nearly loses.* “STOP… you're… distracting…” *She slams the smith down anyway and rounds on you, crimson.* “The whole market heard that! The WHOLE market!” *She buys you a skewer with the money she saved. The hottest one on the grill.*",
          "He shouted for me in front of a hundred strangers. I almost lost. I'm buying him lunch forever.", { affection: 3 }),
        o("intimate", "Take the winner's challenge yourself", "My turn. Elbow on the anvil. Loser buys lunch.",
          "*She slaps her elbow back onto the anvil before you've finished and grabs your hand.* *It's a long, even, straining minute, her palm hot against yours, your faces close over the iron.* *Then she realises how close, her arm wavers, and the whole market cheers you.* “That… doesn't… count,” *she gasps, not letting go.*",
          "Lost because his face was too close. That's not a weakness. It's a... new weakness. I'll train it out.", { affection: 3 })
      ),
    ],
    firstKiss: cs(
      "Not a Feint",
      "*Midday in the arena, the galleries half full of disciples watching drills.* *Qin Shuang finishes her bout, sheathes her sabre, and marches across the sand straight at you, jaw set.* “Everyone keeps saying it. That time I pinned you. They say it wasn't a feint.” *She stops a pace away, ears scarlet, glaring up at the whole gallery.* “They're right. So I'm doing it again. In daylight. With witnesses. Hold still.”",
      o("noble", "Hold still and let her land it", "Holding still. Your move.",
        "*She grabs your collar and kisses you, hard and deliberate and not clumsy at all this time, while the gallery goes dead silent.* *Then she rounds on them.* “That was not a feint! Anyone who calls it one fights me!” *Nobody does.*",
        "Kissed him in front of the whole sect. On purpose. Called it what it was. My hands only shook after.", { affection: 3, trust: 2 }),
      o("charm", "Ask if this one goes in the tally", "Does this one go in the tally?",
        "“Obviously.” *She kisses you, fierce and thorough, then pulls out her battered notebook right there on the sand and makes a mark while forty disciples watch.* “One to me. Witnessed.” *She snaps it shut.* “Nobody gets to say it didn't count.”",
        "Witnessed. Counted. In ink. Let them talk. I want them to.", { affection: 3, awe: 1 }),
      o("intimate", "Pull her back when she turns away", "Catch her wrist as she turns, and pull her back for another.",
        "*She kisses you, quick and fierce, and turns to stalk off; you catch her wrist and pull her back.* *For a moment she just stares at you, red to the hairline.* “...In front of everyone,” *she says, very small, and kisses you again, slowly, until the gallery starts cheering.*",
        "He pulled me back. In public. I didn't run. I didn't say feint. I didn't say anything. Me.", { affection: 3, trust: 1 })
    ),
    kisses: [
      v(
        "A Mark on the Hidden Page",
        "*After every kiss now she pulls out her battered notebook and makes a mark on a page she won't let you see.* *Tonight she kisses you hard against the arena wall, then whips the book out.* “Don't look!” *Scribble.* “...You're winning. Barely. Don't read over my shoulder.”",
        "That page is nearly full. I'm going to need a second notebook. Don't tell him."
      ),
      v(
        "Ambush",
        "*She drops from the arena gallery as you walk beneath it, lands in front of you and kisses you before you can say a word.* “Ambush!” *She's already backing away, sabre half drawn, grinning wildly.* “That's one to me. You didn't see it coming. Admit it!”",
        "He saw it coming. He let it land. I'm counting it anyway."
      ),
      v(
        "Medical Purposes",
        "*Both of you are sitting in the sand, sweaty and bruised after a long bout.* *She leans over without warning and kisses your split lip, very carefully, then pulls back scowling.* “That's medical. You're bleeding. Don't read into it.” *She does it again, slower, for no medical reason at all.*",
        "The second one wasn't medical. He knows. I know. Neither of us said it. That's a draw."
      ),
    ],
    firstNight: cs(
      "No Storm Tonight",
      "*A clear, still night, not a cloud over Cloudpeak.* *Qin Shuang is waiting outside her own quarters in a plain linen robe, no armour, no sabre, the door open behind her.* “Last time there was a storm. I came to you soaked, in full armour, like I was walking into a duel.” *She glares at the stars as if they've cheated.* “No storm tonight. Nothing to blame. My room. I'm asking.” *Her voice cracks, and she squares her jaw.* “Stay. All night. I want to wake up first and win.”",
      o("noble", "Take her hand and step inside", "No storm needed. I'm staying.",
        "*She lets out a breath like she's been holding it since dusk.* *She pulls you in by the hand and shuts the door herself, then stands there, suddenly unsure what to do with her arms.* “...I didn't plan this part.” *You help. She laughs, small and cracked, and the lamp goes out.*",
        "No storm. No armour. I asked, out loud, and he said yes. That's braver than any duel I've fought.", { affection: 3, trust: 2 }),
      o("charm", "Ask if she ordered the clear sky specially", "Did you order the clear sky specially?",
        "*She goes scarlet to the hairline, and then, astonishingly, she laughs.* “Waited nine days for one.” *She grabs your collar and walks you backwards into the room, kicking the door shut.* “Stop talking, my rival.” *She knocks the lamp shade askew on the way past, and neither of you fixes it.*",
        "Nine days waiting for a clear sky. He'll never know I counted. He knows. Of course he knows.", { affection: 3, awe: 1 }),
      o("intimate", "Kiss the top of her lightning scar", "Step in behind her and kiss the nape of her neck, where the scar begins.",
        "*Your lips find the first branch of the scar just below her hairline, and her whole body shivers so hard she has to grab your arm.* “That's… cheating,” *she breathes.* “Still no guard for that.” *She turns in your arms, her mouth finds yours, and behind her the door slides shut.*",
        "He went to the scar again. As if it's the best part. My own room, no storm to hide in, and I didn't want to hide.", { affection: 3, trust: 1 })
    ),
    nights: [
      v(
        "Awake First",
        "*At dawn she wakes before you, sits up in the tangled sheets and pokes you in the ribs until you open your eyes.* “I'm awake first. That's a win.” *Her hair is a disaster and she's grinning like she's taken a castle.* “Rematch tonight. Don't argue.”",
        "Rematch. I'll call it a rematch. Every night if I have to. Nobody needs to know what we're rematching."
      ),
      v(
        "Frostveil Feet",
        "*Snow at the shutters and the brazier low; she's curled against your back, wrapped in nothing but your blanket.* “Frostveil women don't feel the cold,” *she mutters.* *She tucks her freezing feet against your legs anyway, and laughs into your shoulder when you flinch.*",
        "Home was always cold. This isn't. I didn't know I'd been waiting for warm until I found it."
      ),
    ],
    reactions: {
      breakthrough: {
        text: "*Qin Shuang kicks your door open before the light has even faded.* “You broke through! I felt it from the arena, my sabre jumped off the rack!” *She jabs a finger into your chest.* “Doesn't matter. I'm catching up. Spar me tomorrow. Dawn. Don't be late!”",
        thought: "Further ahead again. Good. I'd hate a rival I could catch easily.",
      },
      breakthroughFailed: {
        text: "*She doesn't shout and she doesn't challenge you. She just sits down on the floor beside you, shoulder to shoulder, and holds out her battered notebook, open to a page crowded with marks.* “Forty-one losses. I got up after every one.” *Her voice is rough.* “So you get up. That's an order, my rival. I'm staying till you do.”",
        thought: "First time I've ever been glad of all those losses. They meant I knew what to say.",
      },
      welcomeBack: {
        text: "*She's waiting on the gate arch, sabre over her shoulder, scowling at the road.* “Two days! You were gone TWO DAYS!” *She hops down, punches your arm, and doesn't let go of your sleeve.* “I didn't miss you. I missed sparring. There's a difference. Shut up.”",
        thought: "There isn't a difference. There never was.",
      },
      guardianWon: {
        text: "*A note in big, furious characters, smudged with sabre oil.* “You beat a guardian WITHOUT ME?!” *Below, much smaller:* “...Good. Well fought. The next one's mine. That's not a request.”",
        thought: "He's fine. I checked twice. Now I'm angry I wasn't there.",
      },
    },
  },

  // =================================================================================================
  // YING XUE — terse, dry, deadpan; tracker's words (wind, spoor, sign); sniffs before answering;
  // "Big Cat"; never says thank you, brings a kill instead. Loves herb walks and stargazing; hates crowds.
  // =================================================================================================
  {
    companionId: "yingxue",
    hangouts: [
      h(
        "tea",
        "likes",
        "Tea, Improved",
        "*Ying Xue sits on the terrace rail with her wolf-fur around her, sniffing the cup you've poured her with deep suspicion.* “Leaves. In water.” *She produces a flask from inside her furs and adds a long splash of something dark and spiced.* “There. Tea, improved.” *Sniff.* “Talk, Big Cat. Terraces are for talking. Everyone says so.”",
        o("noble", "Ask her to tell you something about the north", "Tell me something about the north. Anything.",
          "*She swirls the cup, considering.* “Snow owls.” *Sniff.* “Hunt by ear under a foot of snow. Hear a vole's heart.” *A pause.* “My brother said I was born an owl. Bad joke. Told it every winter.”",
          "Told him about owls, and then about my brother. Didn't mean to. Tea's dangerous.", { affection: 2, trust: 2 }),
        o("charm", "Ask her to improve yours as well", "Improve mine too. Same amount.",
          "*She tilts her head, a tracker listening to the wind, then pours you twice as much.* “Big Cat drinks like a ranger.” *She knocks her cup against yours and settles against your side on the rail.* “Good. Staying till it's gone.”",
          "Shared the flask. Never share the flask. Shared it twice.", { affection: 2 }),
        o("villain", "Ask whose tracks she followed at dawn", "You came up the north path at dawn. Whose tracks were you on?",
          "*A slow, approving look.* “Noticed.” *Sniff.* “Peddler. Boots too new for a peddler. Went round the Herb Terrace twice, stopped at the treasury wall.” *She sips.* “Not a peddler. I'll have him by tonight. Drink your tea.”",
          "He tracks me while I track them. Good. A pack should know where the pack is.", { affection: 1, awe: 2 })
      ),
      h(
        "spar",
        "likes",
        "Tombs Don't Bow",
        "*In the arena, Ying Xue circles you in a low crouch, barefoot in the sand, a wooden knife held reverse-grip.* “No sword forms. No bowing. Tombs don't bow.” *She flicks sand at your eyes with her toes before you've finished drawing breath.* “Lesson one, Big Cat. There's no lesson one.”",
        o("noble", "Ask her to teach you how a tomb fights", "Fine. Teach me how a tomb fights.",
          "*She spends the next hour knocking you down with every filthy trick a ranger knows: elbows, sand, a borrowed belt, a perfectly timed sneeze.* *By the end you've learned to pin her once.* *She lies under your arm, panting, and grins.* “Learn fast. Good. Tombs don't give second tries.”",
          "He asked to learn the dirty way. Swordsmen usually sulk. He just got better at it every time he fell.", { affection: 2, trust: 1 }),
        o("charm", "Kick sand right back at her, laughing", "Kick sand right back at her, and laugh.",
          "*She takes it full in the face, sputters, and then, astonishingly, laughs: a short wild bark.* “Big Cat bites back.” *She launches herself at you and you go down together in a heap of fur and sand.* *She stays on top a beat longer than the bout requires.*",
          "Sand in my teeth and didn't care. Haven't played like that since I was a cub.", { affection: 2 }),
        o("intimate", "Let her pin you, then hold her there", "Let her take you down. Then don't let her up.",
          "*She has you flat on your back in two moves, knife at your throat, knee on your chest.* *Then your arms close round her waist and she discovers she can't get up.* *She sniffs, very slowly, very close.* “...Trap.” *Her amber eyes glint.* “Good trap. Not getting up.”",
          "Walked into a trap with my eyes open. First time. Not the last.", { affection: 2, trust: 1 })
      ),
      h(
        "herbwalk",
        "loves",
        "Not for Eating",
        "*On the ridge path, Ying Xue drops into a crouch so suddenly you nearly trip over her.* *She touches two fingers to a scuff in the frost, sniffs them, and points up the slope without a word.* *Thirty paces on, a snow fox lifts her head from a burrow under a pine root and stares at you both.* “Vixen. Kits under the root.” *She sounds almost gentle.* “Not for eating. Just for knowing.”",
        o("noble", "Leave the den in peace and mark the path", "Then we leave her be. Mark the path so nobody else comes this way.",
          "*She watches you lay a branch across the trail, then nods once.* “Big Cat leaves the kits.” *Sniff.* “Most hunters wouldn't. Pelt's worth a month of rations.” *She falls in at your shoulder, closer than before.* “Good. Pack doesn't take what it doesn't need.”",
          "He left the den and marked it. Thinks like a ranger who's eaten well. Rare. Good.", { affection: 3, trust: 2 }),
        o("charm", "Ask her to teach you to read the print", "Show me. How did you know it was a vixen from that?",
          "*She takes your wrist and presses your fingers into the frost beside the print.* “Feel. Light at the front, deep at the heel. Heavy with milk.” *Her hand stays over yours.* “You're slow, Big Cat.” *She doesn't move her hand.* “Again. Slower.”",
          "Taught him to read a print with my hand on his. Took longer than it needed to. Didn't mind.", { affection: 3 }),
        o("intimate", "Kneel beside her, shoulder to shoulder, and watch", "Kneel beside her in the frost and watch the den with her.",
          "*You crouch together in the cold until the kits tumble out, three of them, white as the frost.* *Ying Xue doesn't speak; she leans her shoulder into yours, then her head.* “...Like this every morning,” *she murmurs.* “Would be good.” *She says nothing else. She doesn't need to.*",
          "Said too much. Every morning. He heard it, and didn't laugh. Leaned back.", { affection: 3, trust: 1 })
      ),
      h(
        "cooking",
        "likes",
        "A Ranger's Oven",
        "*Ying Xue has taken over the Spirit Kitchen hearth, scraped a pit in the coals and is packing two whole pheasants in river clay with her bare hands.* *The head cook hovers, aghast.* “Ranger's oven.” *Sniff.* “No pots. Pots are for people who stay in one place.” *She pats the clay shut.* “Two hours. Sit, Big Cat. Nobody steals from a ranger's fire.”",
        o("noble", "Sit by the hearth and keep watch with her", "Two hours, then. I'll watch the fire with you.",
          "*She settles against your side on the hearthstone, her fur over both your laps, and says almost nothing for two hours.* *When she cracks the clay with the back of her knife, the feathers come away with it and the smell fills the whole kitchen.* “Done right.” *She hands you the first piece on the point of her knife.*",
          "Two hours at a fire with him and no need to talk. That's what a pack is.", { affection: 2, trust: 1 }),
        o("charm", "Ask who the second bird is for", "You brought two birds. Who's the second one for?",
          "*She doesn't look up.* “You.” *Sniff.* “First one's for you too. Second's for me.” *A sideways glance.* “...Rangers don't share a fire. Not with anyone. Shut up, Big Cat. Eat.”",
          "Two birds, both for him. Said one was mine. He knew. Ate the first one slowly.", { affection: 2 }),
        o("villain", "Ask if scouts could cook like this unseen", "Can you cook like this without smoke? Scouts on enemy ground would want that.",
          "*Her eyes narrow with interest.* “Can.” *Sniff.* “Dry wood, deep pit, thick clay. No smoke. No smell past twenty paces.” *A slow grin.* “Big Cat's thinking about long hunts. Good. I'll teach them. They'll hate me.”",
          "Turned my supper into a war lesson. Sensible. I'll make the scouts dig the pits.", { affection: 1, awe: 2 })
      ),
      h(
        "stargazing",
        "loves",
        "Hunter's Eye",
        "*On the roof of the ranger's lodge, Ying Xue has laid out two wolf pelts and a jar of hot spiced wine, and lies on her back with her amber eyes full of stars.* “Rangers walk by these. No roads in the north.” *She points to a cold blue star.* “Hunter's Eye. Keep it on your left, you walk home.” *A pause.* “Didn't walk home for a long time. Looked at it anyway.”",
        o("noble", "Ask her to teach you the way home", "Teach me the rest. If I'm ever lost in the north, I'll want to walk home.",
          "*She names them slowly, finger tracing: the Sledge, the Broken Spear, the White Doe.* “Learn them all, you never die in the north.” *She turns her head on the pelt and looks at you.* “...Home's here now. Don't need the Eye. Still teaching you. In case.”",
          "Taught him the way home. Then realised I'm already there. Said it out loud. Stupid. True.", { affection: 3, trust: 2 }),
        o("charm", "Steal a sip from her jar while she points", "Reach over and drink from her jar while she's pointing.",
          "*She catches you without looking.* “Thief.” *Sniff.* “Big Cat steals from a ranger. Bold.” *She takes the jar back, drinks from the exact same spot, and hands it to you again.* “There. Now it's shared. Different law.”",
          "Shared the jar. Same mouth. Rangers' law says that's a promise. Didn't tell him. Maybe later.", { affection: 3 }),
        o("intimate", "Pull the second pelt over you both", "It's cold. Pull the other pelt over the two of us.",
          "*She's under it and against your side before you've finished moving.* “Practical.” *Her cold nose presses into your neck, and she breathes you in slowly.* “Pine. Smoke. Big Cat.” *Her voice drops.* “Stars can wait. They've been there a long time.”",
          "Didn't look at a single star after that. Hunter's Eye will forgive me.", { affection: 3, trust: 1 })
      ),
      h(
        "market",
        "dislikes",
        "Too Many Smells",
        "*At the valley market, Ying Xue walks at your shoulder with her hood up and her knife hand free, flinching at every shout.* *She sniffs, sneezes, sniffs again.* “Fish. Pepper. Sixty people. Somebody's boots squealing on every step.” *She glares at a man selling bells.* “Can't hear. Can't smell. Anyone could be behind us, Big Cat. Everyone is behind us.”",
        o("noble", "Buy what you need quickly and take her home", "Let's be quick, then. One stall, then home.",
          "*She sticks to your shoulder through the crowd like a shadow, and the moment the gate is behind you she pushes back her hood and breathes out hard.* “Better.” *That evening there's a fat grouse on your doorstep. No note.*",
          "He got me out fast and didn't ask why. Good grouse, that. He'll know what it means.", { affection: 1, trust: 1 }),
        o("charm", "Let her guard your back while you haggle", "Stand at my back, then. You watch them. I'll do the haggling.",
          "*She settles at your back like a drawn bow, and three pickpockets change their minds within the hour.* *When a merchant laughs too loudly she growls at him, quite audibly, and he knocks a third off the price.* “...Useful,” *she admits.* “Still hate it.”",
          "Guarded his back in a crowd. Felt like a hunt. Better. Still smelled of fish.", { affection: 1 }),
        o("intimate", "Pull her into a quiet alley for a breath", "Pull her into a quiet side alley, away from the crowd.",
          "*In the shade between two walls she shuts her eyes and breathes in slowly, forehead against your collar.* “...Pine.” *Sniff.* “Just you. Nothing else.” *She stays until her shoulders come down.* “All right. Back in. Don't let go of my sleeve.”",
          "Used him to clear my nose. Practical. Didn't let go of his sleeve the rest of the market. Also practical.", { affection: 1, trust: 1 })
      ),
    ],
    firstKiss: cs(
      "Marked Before the Pack",
      "*Morning muster at the rangers' camp, a dozen hard-faced trackers stamping their feet in the snow.* *Ying Xue walks down the line sniffing the wind, then stops in front of you instead of the trail map.* “Last time was after a kill. Blood on the snow, no audience.” *Sniff.* “Rangers keep talking. Saying the Big Cat's only passing through.” *She looks back at the line, then at you.* “Wind's turned. Time they knew.”",
      o("noble", "Stand still and let her decide", "Stand still in front of them all, and let her decide.",
        "*She grabs your collar and kisses you, cold-lipped and unhurried, in front of every ranger in the band.* *When she pulls back she turns to them.* “Marked. Anyone wants to argue, take it up with my knives.” *Nobody does. Somebody whistles.*",
        "Showed the pack. He didn't flinch, didn't preen. Just stood there being mine. Good.", { affection: 3, trust: 2 }),
      o("charm", "Ask if this makes you a ranger now", "Does this make me a ranger now?",
        "*Sniff.* “No. Rangers can track.” *She kisses you anyway, brisk and thorough, then bites your lower lip, very lightly.* “Makes you mine. Different rank. Higher.” *Somebody in the line laughs. She doesn't look round.*",
        "Bit him in front of the band. Rangers' mark. He laughed, and didn't wipe it off.", { affection: 3, awe: 1 }),
      o("intimate", "Say nothing; tilt your head back and bare your throat", "Say nothing. Tilt your head back and let her decide.",
        "*She goes perfectly still.* *Then her lips touch your throat, just once, where your pulse beats, before they climb to your mouth, in full view of the line.* “Big Cat showed his throat,” *she says, low, to the rangers rather than to you.* “To me. In the open. Remember it.”",
        "He bared his throat with a dozen knives watching. Trusts me more than they do. Now they've seen it.", { affection: 3, trust: 2 })
    ),
    kisses: [
      v(
        "Patrol Report",
        "*She comes in from patrol with snow in her hair and kisses you without taking off her cloak: cold nose, cold lips, warm everything else.* “Report,” *she says against your mouth.* “Ridge clear. Missed you. Report ends.”",
        "Shortest report I've ever given. Most accurate."
      ),
      v(
        "Too Slow",
        "*You never hear her coming. One moment you're alone at your desk; the next there's a hand on your jaw and a kiss at the back of your neck, and she's gone again before you can turn.* *From the eaves outside:* “Too slow, Big Cat.”",
        "Stalked him across the whole room. He knew at the last step. Let me land it anyway."
      ),
      v(
        "Fair Trade",
        "*She drops a brace of fat grouse on your desk, then stands there with her arms folded, waiting.* *When you look up she leans down and kisses you, brisk and businesslike.* “Payment.” *Sniff.* “For the birds. Fair trade.” *She doesn't leave.*",
        "Never say thank you. Found a better way. He pays well."
      ),
    ],
    firstNight: cs(
      "Rule Seven",
      "*Her ranger's lodge on a clear, still night, the brazier banked to a red glow.* *Ying Xue recites the rules like a ranger at council.* “Furs off. Boots off. Nobody talks about the dead.” *She kicks her boots into the corner, one after the other.* “Last time a blizzard did the deciding. Not tonight. Sky's clear, Big Cat. Door's unbarred. You could walk out any time.” *Her amber eyes catch the coals.* “New rule. Rule seven. Nobody leaves before morning.”",
      o("noble", "Agree to rule seven, no blizzard needed", "Rule seven. Agreed. No blizzard needed.",
        "*Something fierce and soft crosses her face.* “No blizzard needed,” *she repeats, like she's testing a trail.* *She unlaces your collar with steady, practical fingers, then not so practical ones.* “Rangers keep their word, Big Cat,” *she murmurs, drawing you down onto the furs.* *The last red glow goes dim.*",
        "Clear sky. Open door. He stayed anyway. Snow kept him last time. Tonight he chose.", { affection: 3, trust: 2 }),
      o("charm", "Ask the penalty for breaking it", "And the penalty for breaking rule seven?",
        "*She considers it seriously, head tilted.* “Tracked. Caught. Brought back.” *A slow, wolfish smile.* “I always catch what I track.” *She pushes you down onto the furs and follows, cold hands warming fast, and the brazier pops once in the dark.*",
        "He asked the penalty. Wasn't planning to run. Just wanted to hear me say I'd catch him.", { affection: 3, awe: 1 }),
      o("intimate", "Catch her by the waist and pull her down", "Catch her by the waist and pull her down into the furs.",
        "*She lets herself be caught, which she has never let anyone do.* *She lands on top of you laughing low in her throat, her loose white hair falling around both your faces like a curtain of snow.* “Big Cat hunts too,” *she breathes.* “Good. Hunt till morning.” *She leans down, the coals hiss, and the rest is dark.*",
        "Let him catch me. Never let anything catch me before. Woke up still caught. Best hunt of my life.", { affection: 3, trust: 1 })
    ),
    nights: [
      v(
        "Patrol, Delayed",
        "*Grey light at the shutters. She should already be on the ridge; instead she's curled against your chest with one leg thrown over yours, amber eyes open and watching you.* “Patrol's late,” *she murmurs.* “Wind's from the south. Nothing coming.” *She tucks her head under your chin and goes back to sleep.*",
        "First patrol I've ever been late for. The ridge can wait. He's warm."
      ),
      v(
        "Territory",
        "*Her wolf-fur is spread across your floor like claimed territory, and she's sprawled in the middle of it under your blanket.* “Your bed's too soft,” *she says.* “Floor's better.” *She lifts the edge of the fur in invitation, and her smile is not practical at all.*",
        "Moved him to the floor. He came. Bigger predator, following me. Feels good."
      ),
    ],
    reactions: {
      breakthrough: {
        text: "*A fresh-killed snow hare appears on your doorstep with a knot of red thread tied round one paw.* *Pinned beneath it, in rough charcoal:* “Felt the mountain shake. Big Cat's bigger. Good.”",
        thought: "Every predator on the ridge felt it. Smelled them all go quiet. Proud. Won't say so.",
      },
      breakthroughFailed: {
        minTale: 3, text: "*Ying Xue slips in through the window, sits down against the wall beside you and says nothing for the time a wolf takes to circle.* “Lost a trail once,” *she says at last.* “Three years, lost. Found it again.” *She leans her shoulder into yours, warm and steady.* “Stumbling isn't dying, Big Cat. Sleep. I'll watch the door.”",
        thought: "Didn't tell him it was all right. It isn't. Told him I'd watch the door. That's what I'm good for.",
      },
      welcomeBack: {
        text: "*You find her asleep in your chair, fully armed, boots on, and a row of fresh kills hanging from your rafters.* *She opens one amber eye.* “Took you long enough.” *Sniff.* “You smell of road and strangers. Go wash. Then sit. I've been keeping the chair warm.”",
        thought: "Brought him something every day he was gone. Ran out of rafter. Next time I'll use the porch.",
      },
      guardianWon: {
        text: "*A wolf's fang on a leather cord is waiting on your pillow, polished clean.* *Beside it, scratched into the bedpost with a knife point:* “Saw it from the ridge. Good kill. Next time, take me.”",
        thought: "Gave him a trophy for a kill I didn't make. Means I'm proud. He'll work it out.",
      },
    },
  },

  // =================================================================================================
  // YAN FEIYAN — hoarse, clipped, parade-ground short; counts men; "Noted, carry on."; "How many?";
  // asks if everyone's eaten. "My Lord" until the oath, then "Brother". Loves cooking and sparring;
  // dislikes tea ceremonies (ministers sold his grain over tiny cups).
  // =================================================================================================
  {
    companionId: "yanfeiyan",
    hangouts: [
      h(
        "tea",
        "dislikes",
        "Thimbles",
        "*On the terrace, Yan Feiyan sits on the edge of a cushion like a man on sentry duty, holding a porcelain teacup the size of his thumb.* “Ministers drank tea like this, My Lord. At the Iron Gate inquiry.” *He turns the cup.* “Tiny cups. Long pauses. Sold my grain between sips.” *He drinks it in one swallow.* “Noted. Is it done?”",
        o("noble", "Pour the whole pot into a soldier's bowl", "Here. The whole pot, in a bowl. Drink it like a soldier.",
          "*He looks at the bowl, then at you, and something in his shoulders unlocks.* “Bowl.” *He drinks half of it in one go.* “Better, My Lord. Still tastes of leaves. But better.”",
          "Gave me a bowl. Didn't make me sit through the ceremony. Understood without me saying it.", { affection: 1, trust: 1 }),
        o("charm", "Race him: twenty cups for the last bun", "Twenty cups. First to finish wins the last bun on the plate.",
          "*He empties eleven thimbles before you've lifted your third, and slams the last one down like a captured standard.* “Victory, My Lord.” *He pockets the bun.* *A moment later, sweating:* “...How much tea was that? I can feel my teeth.”",
          "Turned tea into a fight so I'd stop thinking about ministers. Clever. Also I can hear my own heartbeat.", { affection: 1 }),
        o("villain", "Ask which minister poured the tea", "The ministers at that inquiry. Which one of them poured?",
          "*His hand goes still on the cup.* “Third chair from the left. Round face. Gave the order to reroute the grain.” *He sets the thimble down very carefully.* “Why, My Lord?” *You don't answer. He nods, slowly.* “...Noted.”",
          "He asked who poured. Not who was guilty. Who poured. He'll find a round-faced man someday. I won't stop him.", { affection: 0, awe: 2 })
      ),
      h(
        "spar",
        "loves",
        "Shield-Push",
        "*The arena at noon. Yan Feiyan tosses you a battered legion shield and keeps one for himself.* “Shield-push, My Lord. Old Iron Gate game. Push the other man out of the circle. No weapons, no qi, no mercy.” *He plants his feet in the sand.* “Loser carries water for the barracks. Eight hundred men drink a lot of water.”",
        o("noble", "Meet him shield to shield, without qi", "No qi, then. Just weight and will.",
          "*It takes a long, grunting minute, shields locked and boots ploughing furrows in the sand, before you shove him over the line.* *He sits down hard and laughs up at you.* “No qi. Honest push.” *He holds up a hand to be pulled up.* “I'll carry the water. Worth it, My Lord.”",
          "Fought me on my terms with all that power tied behind his back. Won or lost, that's a man you march with.", { affection: 3, trust: 2 }),
        o("charm", "Step aside and let him charge past", "Let him charge, then simply step out of the way.",
          "*He thunders across the circle into empty air and out over the line on his own momentum.* *From the sand:* “That's not a push.” *You point out that he said no rules.* *A wheezing laugh.* “Fair. Fair, My Lord. Ten years in a shield wall and I never once thought of stepping aside.”",
          "Beat me by not being there. A shield wall can't do that. A captain can. I'll teach the lads.", { affection: 3, awe: 1 }),
        o("villain", "Raise the stakes: loser cooks for the legion", "Water's too easy. Loser cooks for all eight hundred tonight.",
          "*His eyes light up.* “Done.” *He fights like a man with eight hundred mouths behind him, and when you finally put him out of the circle he's grinning anyway.* “Lost. Good. I wanted to cook.” *Already rolling up his sleeves:* “You fell for it, My Lord.”",
          "He raised the stakes thinking I'd fear them. Cooking for eight hundred isn't a punishment. It's a holiday.", { affection: 2, awe: 1 })
      ),
      h(
        "herbwalk",
        "likes",
        "What a Ridge Will Feed",
        "*On the ridge path, Yan Feiyan walks like a scout, eyes on the ground, and every few paces he stops to pull something up and sniff it.* “Bitter dock. Edible, boiled twice.” *He pockets it.* “Pine bark, the inner part. Kept a company alive four days on that, My Lord.” *He looks out over the valley as though counting it.* “Habit. Every hill, I work out how many men it'd feed.”",
        o("noble", "Ask how many this ridge would feed", "And this ridge, Marshal? How many?",
          "*He looks it over properly, lips moving.* “Forty men, a week. Sixty if they're not fussy.” *A pause.* “Never have to now. Still good to know.” *He hands you a stalk of dock.* “Chew that. Tastes of nothing. That's how you know it's honest.”",
          "Asked the number like it was a real report. Didn't laugh. Didn't pity. Just asked.", { affection: 2, trust: 1 }),
        o("charm", "Pick him a ripe wild plum instead", "Here. This one isn't for surviving. It's just good.",
          "*He turns the plum over in his scarred fingers like an unfamiliar coin.* “Just good.” *He bites it, and juice runs into his beard.* “...Gods. It's very good, My Lord.” *He eats it slowly, which you have never seen him do with anything.*",
          "Ate something only because it tasted good. Can't remember the last time. Did it slowly, too.", { affection: 2 }),
        o("villain", "Note a ridge stripped bare beats a foraging army", "Good to know. An army living off a ridge can be beaten by stripping it first.",
          "*He stops on the path, and his eyes go to the ridgeline before they come back to you.* “Yes, My Lord. That's how the horde meant to beat us. Burn the hills and wait.” *He grunts.* “It's a real strategy. I'd ask you never to use it. I know you might.”",
          "He saw the starving tactic at once. Of course he did. Better on my side of the field than across it.", { affection: 1, awe: 2 })
      ),
      h(
        "cooking",
        "loves",
        "Shield Bread",
        "*In the Spirit Kitchen, Yan Feiyan has turned a legion shield face-down over the coals and is slapping rounds of flatbread onto it with his bare hands.* “Shield bread, My Lord. Flour, water, salt, fire. Feeds a company in an hour.” *He flips one with his fingers and doesn't flinch.* “Cooks here use pans. Soft. Roll your sleeves up.”",
        o("noble", "Work beside him until the last round is done", "How many rounds? We'll do every one.",
          "*He holds up two fingers, then two more.* “Two hundred.” *You make them all, side by side, until your forearms are white with flour.* “Every man in the east barracks eats warm tonight.” *He hands you the best round and keeps the burnt one for himself.*",
          "My Lord kneaded dough for two hundred soldiers he'll never meet. They'll hear about it. They won't forget.", { affection: 3, trust: 2 }),
        o("charm", "Flip one bare-handed and burn your fingers", "Flip one bare-handed. How hard can it be?",
          "*It is very hard. You shake your fingers while he laughs, hoarse and delighted, until he has to lean on the stove.* “Took me a year, My Lord. A year and a lot of swearing.” *He presses a cold wet cloth into your hand.* “First lord ever to burn his fingers on my bread. Noted.”",
          "He burned his hand trying my trick. I laughed at a sovereign and he laughed too. Good kitchen.", { affection: 3 }),
        o("villain", "Ask how far the legion could march on this", "How far could the legion march on nothing but this?",
          "*Instantly:* “Twelve days. Fourteen if I ration the salt.” *He slaps another round down.* “You're planning a long campaign, My Lord.” *Not a question. He keeps cooking.* “Tell me where. I'll start baking now.”",
          "Asked about range. Thinking of a war I can't see yet. Fine. My men will be fed for it.", { affection: 2, awe: 2 })
      ),
      h(
        "stargazing",
        "likes",
        "The Iron Nail",
        "*On the barracks roof at night, Yan Feiyan lies flat on his back with his hands behind his head and points straight up.* “Iron Nail, My Lord. Never moves. March away from it, you're heading south, toward grain.” *His finger drifts.* “March toward it, you reach the Gate. Marched toward it once. Never again.”",
        o("noble", "Ask him to teach you the marching stars", "Teach me the rest. Every star a soldier steers by.",
          "*He names them slowly, in a voice gone soft with use: the Ladle, the Cook's Fire, the Deserter.* “The Deserter blinks out in winter. Men used to bet on it.” *He falls quiet.* “Haven't said those names aloud in years, My Lord. Good to hear them.”",
          "Taught him the soldier's sky. Nobody's asked since the Gate. Felt like setting down a pack.", { affection: 2, trust: 1 }),
        o("charm", "Rename the Iron Nail the Full Pot", "Tonight it's not the Iron Nail. Call it the Full Pot. Everyone on this roof has eaten.",
          "*He snorts.* “The Full Pot.” *He looks at it for the length of a dispatch.* “...Suits it, My Lord. Bright. Doesn't move. Always there when you look.” *He doesn't say anything else, but he doesn't stop looking.*",
          "Renamed the star I hate. Now I'll see the new name every night. Damn him. Thank him.", { affection: 2 }),
        o("villain", "Note men who read stars can march by night", "Men who read these can march at night. Nobody expects an army at night.",
          "*He sits up.* “Night march. Iron Legion did three. Hardest thing in war.” *He looks at the sky with a commander's eyes now.* “Needs fed men, My Lord. Fed and rested. We've got those now.” *A slow, hungry grin.*",
          "Turned the stars into a battle plan. I did too, once. Good to have someone to plan with again.", { affection: 1, awe: 2 })
      ),
      h(
        "market",
        "likes",
        "Thumb in the Grain Sack",
        "*At the valley market, Yan Feiyan has gone straight to the grain merchants and is pushing his thumb deep into the top of every sack.* “Damp under the top layer, My Lord. Old trick.” *He moves to the next sack, and the next.* “Dry rice on top, mould at the bottom. The ministers taught it to every merchant in the Nine Provinces.”",
        o("noble", "Buy only from the honest seller, at his price", "Find the honest sack. We'll pay that man's price, no haggling.",
          "*It takes him nine stalls. At the last, an old farmer with a single cart, his thumb comes up dry from top to bottom.* “This one, My Lord.” *You buy the whole cart. The farmer weeps a little. So, very briefly, does the marshal, who blames the chaff.*",
          "Paid an honest man his price for honest grain. That's what the court never did. It's all I ever wanted.", { affection: 2, trust: 2 }),
        o("charm", "Haggle with his thumb as evidence", "Master merchant, my friend's thumb has some questions about your rice.",
          "*Yan Feiyan holds up his thumb, grey with damp flour, like a captured standard.* *The merchant halves his price on the spot.* *Walking away:* “Gods, My Lord. Twenty years I've been angry about that trick. Never once thought to make it funny.”",
          "Used my thumb as a weapon. Merchant crumbled. Better than shouting, and I've done a lot of shouting.", { affection: 2 }),
        o("villain", "Have the cheat's name painted at the market gate", "Have the damp merchant's name painted on the market gate. Let the valley decide.",
          "*He weighs it like a punishment detail.* “Public. No blood.” *A grunt of approval.* “He'll sell dry by tomorrow or not at all.” *He glances at you.* “Gentler than the ministers deserved, My Lord. Hope they hear of it.”",
          "No beating. Just his name, in daylight. My Lord knows exactly where shame cuts.", { affection: 1, awe: 2 })
      ),
    ],
    firstOath: cs(
      "Grain Enough to Waste",
      "*Dusk on the barracks wall. Yan Feiyan sets down a clay jar still sticky from the mash, and two chipped cups.* “Legion brewed it, My Lord. From what your granary swept off the floor. First time in ten years we've had grain enough to waste on drink.” *He pours one, holds it out, then stops, frowning at his own hand.* “Habit. Was about to ask if you'd eaten.” *He sets the jar down between you instead, square in the middle.* “Tonight nobody serves anybody. We just drink. If you'll sit with an old traitor that long.”",
      o("noble", "Sit beside him and pour your own", "Then nobody serves. Pour your own, Marshal. I'll pour mine.",
        "*He stares at the jar a moment, then laughs, hoarse, and pours his own cup first.* *The sky goes dark while you talk about nothing: boots, weather, a mule that once bit a general.* “Ten years,” *he says at the bottom of the jar,* “since I talked about nothing. Forgot I could.”",
        "Poured my own cup first. Sky didn't fall. My Lord didn't even notice. That was the point.", { affection: 3, trust: 2 }),
      o("charm", "Tell him it tastes like boiled boots", "Tastes like boiled boots, Marshal.",
        "*He barks a laugh so loud the sentries turn.* “Boots'd be an improvement. Quartermaster brewed it. Man can't count past forty.” *He drinks anyway, grimacing.* “Still. Grain in a jar instead of a grave.” *He refills both cups.* “Noted, carry on, My Lord. It gets worse.”",
        "Made me laugh about grain. Didn't think anybody could. Bad drink, good company. I'll take that trade.", { affection: 3, trust: 1 }),
      o("villain", "Ask what he'd do if your granary ran dry", "And if my granary ran dry, Marshal? What then?",
        "*He doesn't hesitate.* “Same as last time, My Lord. Go and get some from whoever's sitting on it.” *He turns his cup slowly.* “Difference is, I'd come back and tell you which door I broke.” *He drinks.* “Never told the last one anything. Look where that got us both.”",
        "He asked the hard question over the first good jar. I gave the true answer. He poured again.", { affection: 2, trust: 2, awe: 1 })
    ),
    drinks: [
      v(
        "Thumbnail Tally",
        "*He drinks like a soldier, fast and grimacing, and keeps count of the cups with his thumbnail on the tabletop.* “Seven. Legion record was eleven.” *He frowns at the marks.* “Man who set it couldn't find the latrine for a day. We'll stop at nine.”",
        "Stopped at nine. First time I've stopped at anything. Didn't need the drink to stop thinking."
      ),
      v(
        "Break the Line",
        "*At dawn he throws you a practice spear and forms up the front rank of his veterans behind him.* “He breaks the line, the legion buys breakfast.” *You break it on the fourth charge, and forty grey-haired men groan and dig in their pockets for coin.* *He's laughing louder than any of them.*",
        "Lost the bet. Paid for breakfast. Best money I've spent in years."
      ),
      v(
        "Counting Lights",
        "*You stand the second watch together on the north wall, with nothing but a brazier and the wind.* *He doesn't talk much; every quarter hour he asks how many lights are burning in the valley, you tell him, and he nods.* “Same as last count. Good.” *By dawn the count hasn't changed once, and that seems to be the whole point.*",
        "Counted lights with him all night. Nothing happened. Best kind of watch."
      ),
    ],
    reactions: {
      breakthrough: {
        text: "*A runner arrives out of breath with the marshal's message, word for word.* “Felt it from the barracks, My Lord. Eight hundred men stood up at once, like a drum had gone.” *Then, added at the end:* “Legion's cooking you a feast. No arguments. Noted.”",
        thought: "Stronger again. Good. Strong lords keep men alive.",
      },
      breakthroughFailed: {
        text: "*Yan Feiyan turns up with a bowl of plain broth and sits down on the step outside your chamber without coming in.* “Lost a battle once, My Lord. Lost a lot of them.” *He sets the bowl inside the door.* “You eat. You sleep. You count who's still standing. Everyone's still standing. Eat.”",
        thought: "Didn't tell him it was fine. It wasn't. Told him to eat. That's what works.",
      },
      welcomeBack: {
        text: "*He is waiting at the gate at parade rest, as though he hasn't moved since you left.* “Welcome back, My Lord. Stores counted. Men fed. Nobody died.” *A pause, gruffer.* “...Have you eaten? You look like you haven't. Kitchen's kept something warm.”",
        thought: "Two days gone. Counted the road every hour. Won't say so.",
      },
      guardianWon: {
        text: "*A note arrives in big, blunt characters.* “Guardian down. Good. How many of ours hurt? None? Then good again.” *Folded inside is a dried bun.* “For the line, My Lord.”",
        thought: "No losses. That's the only victory I count.",
      },
    },
  },
];
