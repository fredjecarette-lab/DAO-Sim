// "Her dream", part D: Xiu Yin, Qin Shuang, Ying Xue and Dugu Xue (sect women). Contract: ./types.ts.
import type { Dream } from "./types";

export const DREAMS_D: Record<string, Dream> = {
  // ------------------------------------------------------------------ Xiu Yin (array scholar, flute; soft, exact, "…mm.")
  xiuyin: {
    title: "The Mountain That Sings at Dawn",
    goal: "To tune the Spirit Vein into a resonance array, so that all Cloudpeak hears the grammar her teacher died for, as a song.",
    opening:
      "*A week after the hearing, the carving over the Scripture Tower door is finished, and Xiu Yin has stopped looking up at it every time she passes. Tonight she brings you Song Heng's last notebook instead, open at a page she has never been able to read: array lines, and between them tiny marks like birds on a wire.* “I thought it was a cipher. It's a score.” *She plays four of the marks on her flute, and the lamp flame leans toward the sound.* “He wasn't only reading Heaven's grammar. He wanted to hear it.” *She closes the book with great care.* “They burned his work because it frightened them. Nobody burns a song they love.” *A breath.* “I want to tune the Spirit Vein so the whole mountain sings at dawn. His grammar, out loud, for everyone. With you. If… mm. Yes. With you.”",
    steps: [
      {
        title: "Pipes of Spirit Timber",
        ask: "Seasoned spirit timber for the resonance pipes: straight-grained, dense, and dry enough to hold a note.",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*The timber arrives at the foot of the Scripture Tower in long pale bundles, and Xiu Yin spends the whole afternoon tapping each length with a knuckle, head tilted, as if listening at a door.* “This one is hollow at the knot. This one is… lazy. This one.” *She holds a length out to you without looking.* “Hold it still. Don't breathe on it. Mm. You can breathe a little.” *She bores the first finger-hole by lamplight, then the second, measuring each against a mark in her teacher's notebook, and when she lifts the pipe to her lips her hands are not quite steady.* *One note: low and round, the note of a door opening onto morning.* *Out by the Spirit Vein, the mist curls toward the sound.* “It heard,” *she breathes.* “The vein heard it. Teacher's mark was right.” *She sets the pipe in your hands very formally, like a gift at a wedding.* “The first one is yours. It's… structural.” *By midnight nine pipes are drying on the tower sill, and she has said more to you in one evening than she once said to anyone in a year.*",
      },
      {
        title: "Nights of Listening",
        ask: "Sit with her above the Spirit Vein through the small hours while she listens to the mountain breathe.",
        need: { kind: "time" },
        scene:
          "*For eleven nights you sit with her on the cold stones above the Spirit Vein, a hooded lantern between you, while she listens.* *She doesn't play. She writes: the vein's slow pulse, the sigh of qi through the rock, the way the whole mountain seems to draw breath an hour before dawn.* “It has a key,” *she says on the fourth night, astonished.* “Cloudpeak is in G. Teacher's note. Mm. Of course it is.” *On the seventh night she starts to talk while she writes, without being asked: about the Mist Pavilion, about the year she stopped speaking because every word felt like evidence, about the soup that came to her door every evening anyway.* *On the ninth you fall asleep against the rock and wake with her cloak over you and a new mark in the margin of her score, very small, beside your name.* “You breathe in a key that fits the mountain's,” *she says, not looking up.* “It's very inconvenient. I keep wanting to listen to you instead.” *On the eleventh night she closes the notebook: forty pages of the mountain's breathing, and not one wasted line.*",
      },
      {
        title: "A Pavilion Tuned to the Vein",
        ask: "The Spirit Vein Pavilion must rise higher, so its chambers can carry the resonance up every ridge of the mountain.",
        need: { kind: "building", id: "spirit_vein" },
        scene:
          "*The builders raise the new chambers of the Spirit Vein Pavilion under Xiu Yin's direction, which at first means she stands at the edge of the site with her notes clutched to her chest and whispers corrections to you, and you repeat them aloud.* *On the third day a mason sets a pipe a finger's width off true. She steps forward before you can speak.* “Not there. Higher. Please. The chamber must speak to the second ridge. Mm. Higher.” *The mason, a broad grey man who has built half the sect, simply nods and resets it.* “Like that, Teacher Xiu?” *She goes completely silent and scarlet, and you watch her decide not to run.* “…Yes. Like that. Thank you.” *That evening, when the last chamber closes and the vein's qi rushes up through the pipes for the first time, the whole pavilion hums a chord, three notes stacked like hands, and every disciple in the outer courtyard stops and looks up.* *Xiu Yin finds your sleeve without looking.* “He called me Teacher,” *she whispers.* “Did you hear? I didn't correct him.”",
      },
      {
        title: "The Ninth Node",
        ask: "Spirit quartz or runic sand for the nine tuning nodes along the ridges; each must ring true, or the chord goes sour.",
        need: { kind: "materials", category: "Arcane" },
        scene:
          "*You carry the quartz and sand up the ridges with her, node by node, and she seats each one with the care of someone setting a bone.* *Eight ring true. The ninth, on the eastern ridge, will not. She re-seats it four times, then five, and by the sixth her lips are pressed white and she has stopped speaking altogether, the old silence coming down over her like mist over the Pavilion she once locked from inside.* *You sit beside her and wait. After a long while you ask, quietly, what her teacher's score says at that place.* *She opens the notebook, ready to say nothing, and stops.* “…There's a mark here. I thought it was a blot.” *She traces it.* “It isn't. It's a dissonance. On purpose.” *She laughs, short and wet.* “He wrote a question into it. The whole song resolves except here, in the east, where it asks something and doesn't answer.” *She leaves the ninth node exactly as sour as it wants to be.* “I'd always thought a flaw meant the drawer was afraid. His isn't a flaw. It's an invitation.” *She leans into your shoulder.* “I'd like that. A song that leaves room to wonder.”",
      },
      {
        title: "The Keynote",
        ask: "Every chord must come home to one keynote, and she wants it to be you. Your cultivation must rise for it to ring true.",
        need: { kind: "realm" },
        scene:
          "*When you come out of seclusion, your qi still settling into its new depth, Xiu Yin is waiting at the door with her flute and the face of a woman who has rehearsed one sentence for a fortnight.* “Don't move. Mm. Please.” *She walks a slow circle round you, listening to something only she can hear, then stops in front of you and plays a single note. Your qi answers it; you feel it ring through your meridians like a struck bell.* “There,” *she whispers.* “That's the keynote. That's you.” *She has explained it a dozen times: every chord of the mountain's song must come home somewhere, and for weeks she didn't know where. Now she writes it into the last line of the score, the line that has always been blank.* “Heaven can't write your thread. I tried nine times. But it doesn't have to be written to be heard.” *She holds the notebook to her chest.* “Tomorrow at dawn the whole mountain will come home to you. Everyone will hear it, and only you and I will know what it means.” *A pause.* “…And anyone who has ever watched me look at you. So, mm. Most of the sect.”",
      },
    ],
    celebration: {
      title: "The First Dawn Song",
      scene:
        "*The whole sect is on the terraces before first light, wrapped in cloaks and yawning, because Xiu Yin asked, and she has never asked anyone for anything. Envoys from the Bamboo Sanctuary stand by the Spirit Vein Pavilion in their misty green. A pot of soup arrived at the tower at midnight, still hot, with a note in an old woman's hand: ‘Eat first.’ And at the back, alone, stands the Alliance envoy who struck the verdict against Song Heng, who came a thousand li to listen.* *Xiu Yin does not play. She stands beside you with the flute held loosely at her side, and waits.* *The sun touches the eastern ridge. Light runs into the vein, the vein breathes out through the pipes, and Cloudpeak begins to sing.* *It starts with one note, the note of a door opening, and grows: chord upon chord climbing the ridges, the nine nodes taking it up one after another, a long rising phrase that a dead man hid in the margins of a book they burned. In the east it asks its question and leaves it hanging in the air. Then every voice of the mountain comes home at once, to a keynote that has no ink at all.* *Somewhere below, a child hums it back. A Sanctuary elder is weeping openly. The Alliance envoy has bowed his head and does not lift it.* *Only then does Xiu Yin raise her flute and play, softly, in counterpoint, until the last echo fades from the peaks.* *She turns to the crowd and speaks without a single stammer.* “This is the grammar my teacher was killed for. It is only a song. You may keep it.” *Then, to you alone, almost too quiet to hear:* “…Mm. I said all of it. And you were standing where I could see you.”",
      glyph: "音",
      boon: "qi",
      boonLabel: "The mountain's dawn song",
      painting:
        "At sunrise on the terrace of the Spirit Vein Pavilion, Xiu Yin in misty green lowers her jade flute as golden light runs along bamboo resonance pipes up the ridges of Cloudpeak, the sect gathered on the terraces below and the Sovereign at her side.",
    },
    beats: [
      {
        stage: 0,
        title: "Humming at Breakfast",
        scene:
          "*At breakfast Xiu Yin is reading her teacher's notebook with one hand and eating with the other, and she is humming: four notes and a pause, over and over, under her breath. She has never once hummed in front of anyone.* *She looks up, sees your face, and stops.* “…Was I making noise?”",
        options: [
          {
            tone: "charm",
            label: "Tell her to keep going; the rice likes it",
            prompt: "Don't stop. I think the rice was enjoying it.",
            reply:
              "*She stares at her bowl, then at you, and the tips of her ears go pink.* “The rice has no opinion.” *A pause. Very quietly, she hums the four notes again, eyes fixed on the page as if that makes it private.* “…Mm. For the rice, then.”",
            thought: "I hummed at the table. In front of him. On purpose, the second time.",
          },
          {
            tone: "noble",
            label: "Ask what the four notes are",
            prompt: "What are the four notes? They sound like his.",
            reply:
              "*Her fingers rest on the page.* “The opening. He wrote it in the margin where a lesser man would have written his name.” *She turns the book so you can see the tiny marks.* “I'd like the mountain to begin with it. I'd like everyone to start their day with something exact.”",
            thought: "He knew they were Teacher's. He listens the way I read: for what's under the line.",
          },
          {
            tone: "intimate",
            label: "Hum the four notes back to her",
            prompt: "Hum the four notes back to her, badly.",
            reply:
              "*She winces at the third, which is nowhere near where it should be, then laughs, a small helpless sound she muffles with her sleeve.* “That's not his.” *She reaches across the table and taps your wrist on each beat, correcting you.* “That's… ours, I suppose. Mm. Wrong in a pleasant way.”",
            thought: "He sang it wrong, and I liked the wrong version better. I'm in a great deal of trouble.",
          },
        ],
      },
      {
        stage: 1,
        title: "Splinters",
        scene:
          "*You find her in the tower at midnight, still boring finger-holes, her fingertips full of bamboo splinters she hasn't noticed. She notices you noticing and hides her hands in her sleeves.* “They don't hurt. I'm almost finished. Twelve more pipes. Mm. Fourteen.”",
        options: [
          {
            tone: "noble",
            label: "Pick the splinters out, one by one",
            prompt: "Give me your hands. The pipes can wait one hour.",
            reply:
              "*She surrenders them reluctantly and watches you work with the lamp pulled close, counting under her breath.* “Seventeen,” *she says when you finish.* “That's a prime. Teacher would have liked that.” *She doesn't take her hands back straight away.*",
            thought: "He held my hands for an hour and called it medicine. I'll let it be medicine.",
          },
          {
            tone: "charm",
            label: "Warn her she'll end up playing like you",
            prompt: "Careful. Splinters like that, and you'll play like me.",
            reply:
              "*She looks genuinely alarmed.* “Nobody plays like you.” *A beat; she hears it.* “That was not a compliment. It was a statement of acoustic fact.” *She holds out her hands anyway.* “Fine. Take them out. I can't risk it.”",
            thought: "The threat of playing like him is the only thing that has ever made me stop working.",
          },
          {
            tone: "villain",
            label: "Order her to put the drill down",
            prompt: "Put the drill down. That's not a request.",
            reply:
              "*She blinks, then sets the drill down very precisely, as if it might go off.* “…Mm. You've never ordered me before.” *She stands, colour rising.* “I don't mind it. I mean, I'll mind it tomorrow. Tonight I'm tired.”",
            thought: "He gave an order and I obeyed it at once. I should examine that. Later. Lying down.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Page in the Wind",
        scene:
          "*A disciple brings you a page that blew off the Scripture Tower sill: the mountain's breathing in Xiu Yin's tiny notation, and down one margin, over and over, the small mark she uses for you. Xiu Yin arrives a moment later at a near run, sees the page in your hand and stops dead.* “That's a draft.”",
        options: [
          {
            tone: "intimate",
            label: "Ask what the mark in the margin means",
            prompt: "What does this mark mean? It's on every line.",
            reply:
              "*She takes a long time to answer.* “It means… where the mountain breathed with you.” *She looks at the floor.* “You breathe a little before it does. Every night. As if you're leading.” *She takes the page back, gently.* “I'm not burning this one.”",
            thought: "I used to burn every page with a name in the margin. Not this one.",
          },
          {
            tone: "charm",
            label: "Swear you read nothing but the word ‘lovely’",
            prompt: "I read nothing. Only the margin. And the bit that says ‘lovely’.",
            reply:
              "*She snatches it.* “It doesn't say…” *She checks. It does, very small, beside your mark, crossed out and rewritten as ‘efficient’.* *She goes completely silent.* “…That's a technical term.”",
            thought: "Lovely. Crossed out. Efficient. He'll never let me forget it, and I don't want him to.",
          },
          {
            tone: "noble",
            label: "Help her pin it back with the others",
            prompt: "Let's put it back with the others before the wind takes another.",
            reply:
              "*She walks beside you up the tower stairs, and halfway up she says, to the wall:* “Thank you for not reading it aloud.” *At the top she pins it in the middle of the forty pages, where anyone could see it, and steps back.* “…There. Where it belongs.”",
            thought: "I hid my notes for three years. Now one of them hangs in the middle of the wall, with his mark all over it.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Joke, With Diagrams",
        scene:
          "*At dinner {other} made you laugh out loud, a real laugh, and Xiu Yin went quiet for the rest of the meal. Now she is waiting outside your door with a sheet of paper.* “I have prepared a joke.” *She clears her throat.* “It has three parts and a resolution. Please don't laugh until the resolution. Mm. Or at all, if it's bad.”",
        options: [
          {
            tone: "charm",
            label: "Listen gravely, and laugh on the resolution",
            prompt: "I'm ready. Three parts and a resolution. Go.",
            reply:
              "*She reads it in a level voice, something about an array master, a goose and a tribunal, and the timing is mathematically perfect.* *You laugh at the resolution, and mean it.* *She lowers the paper, flushed and triumphant.* “Louder than at dinner. I measured.” *Then, quietly:* “…I don't mind that she makes you laugh. I only wanted to as well.”",
            thought: "Louder than at dinner. I measured. I'm not proud of measuring. I'm proud of the joke.",
          },
          {
            tone: "intimate",
            label: "Tell her she never has to compete for you",
            prompt: "You don't have to compete with anyone for me. You know that.",
            reply:
              "*She folds the paper very small.* “I know it. As a theorem.” *She looks up at you.* “Feeling it is a separate proof. I'm… working on it.” *She lets you take her hand.* “Mm. This helps. Please continue the proof.”",
            thought: "A theorem and a feeling. He gave me the second proof without making me ask for it.",
          },
          {
            tone: "noble",
            label: "Ask her to tell it at dinner, to everyone",
            prompt: "Tell it at dinner tomorrow. To the whole table.",
            reply:
              "*She looks at you as if you've asked her to step off the tower roof.* “Everyone.” *A long pause.* “…If it fails, I'm going back to the Mist Pavilion.” *The next evening she tells it to the whole table, and the laugh that comes back is so loud she has to put her chopsticks down.*",
            thought: "I told a joke to a table full of people. Teacher, I told a joke.",
          },
        ],
      },
      {
        stage: 3,
        title: "Teacher Xiu",
        scene:
          "*Since the mason called her Teacher, disciples have taken to waiting outside the Spirit Vein Pavilion with questions written on slips of paper, because she once said she answers paper better than voices. Tonight she comes to bed with a fistful of slips and the dazed look of someone who has talked all day.* “Twenty-six,” *she says.* “I spoke to twenty-six people. Some of them twice.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she's a teacher now, like it or not",
            prompt: "You're a teacher now, Xiu Yin. They've decided.",
            reply:
              "*She lies back and stares at the ceiling.* “Teacher never meant to be one either. People simply kept arriving with questions.” *She turns her head.* “A girl asked why the ninth node is sour. I told her it's a question. She said, ‘Whose?’” *A slow smile.* “I'm going to think about that for a week.”",
            thought: "Whose question. A girl of fifteen asked me the best thing anyone has asked in years.",
          },
          {
            tone: "charm",
            label: "Ask whether anyone asked about the goose",
            prompt: "Did any of them ask about my flute playing?",
            reply:
              "*She holds up one slip without looking: ‘Is it true the Sect Master plays the flute?’* “I told them it was a sect secret.” *She tucks the slip under your pillow.* “It is now. I've decided. Mm. You're welcome.”",
            thought: "I protected his dignity before twenty-six witnesses. Nobody will ever know how badly he plays. Only me.",
          },
          {
            tone: "intimate",
            label: "Take the slips and let her rest",
            prompt: "Give me the slips. No more questions tonight. Not even mine.",
            reply:
              "*She lets them go, finger by finger.* “Not even yours?” *She curls against your side and goes quiet, the good kind of quiet, the kind she used to have only alone.* “…You may ask one,” *she murmurs, nearly asleep.* “Only one. A short one.”",
            thought: "Silence with him in it. That's the kind I'll keep.",
          },
        ],
      },
      {
        stage: 4,
        wed: true,
        title: "Listening for the Keynote",
        scene:
          "*Late at night in the dark of your bedchamber, Xiu Yin lays her ear flat against your chest and stays there, very still.* “Research,” *she murmurs, before you can ask.* “The last line needs a keynote. I'm… listening for it.” *Her hand is spread over your heart, and her breathing is not entirely scientific.*",
        options: [
          {
            tone: "intimate",
            label: "Lie still and let her listen as long as she likes",
            prompt: "Take as long as you need. I'm not going anywhere.",
            reply:
              "*She listens for a long time, and slowly her breath falls into step with yours.* “It's close,” *she whispers.* “Not yet. Higher, one day.” *Her lips brush the place her ear was.* “…Mm. That wasn't research. That was the rest note.”",
            thought: "His heartbeat isn't the keynote yet. It will be. I'd listen every night to find out when.",
          },
          {
            tone: "charm",
            label: "Ask what key your heart is in",
            prompt: "Well? What key is it in?",
            reply:
              "*She lifts her head, hair spilling over your chest, very serious.* “It keeps changing.” *A pause.* “It changed just now. When I said that.” *She puts her ear back down at once, scarlet.* “Hush. You're ruining the data.”",
            thought: "His heart sped up because I lay on it. I have proof now. I'm keeping the proof.",
          },
          {
            tone: "villain",
            label: "Turn her over and give her something louder",
            prompt: "Then let me give you something louder to measure.",
            reply:
              "*She makes a small sound, half protest and half delight, as you turn her beneath you.* “That's… mm. That's not a controlled experiment.” *Her fingers find the ties of your robe, and they don't fumble at all.* “Fine. We'll repeat it. Rigorously.”",
            thought: "Rigorously. I said rigorously, in bed. The improper scrolls were very incomplete.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        wed: true,
        title: "A Morning That Doesn't Need Her",
        scene:
          "*The morning after the first dawn song, the mountain sings again at sunrise, all on its own, and Xiu Yin, who has risen before the light every day of her life to play her teacher's note, does not get up.* *She lies tangled in your quilt, listening to Cloudpeak play it for her.* “It doesn't need me,” *she murmurs.* “Mm. I've never had a morning that didn't need me.”",
        options: [
          {
            tone: "intimate",
            label: "Pull the quilt over you both and stay",
            prompt: "Then stay. Let the mountain work for once.",
            reply:
              "*She burrows closer, cold toes and all.* “Ten more bars,” *she says.* *The song ends. She doesn't move.* “Ten more after that.” *It is nearly noon before either of you thinks of getting up, and she doesn't apologise to anyone.*",
            thought: "A morning that doesn't need me. I spent it on him. Every bar.",
          },
          {
            tone: "noble",
            label: "Tell her the song still needs her, only not at dawn",
            prompt: "It doesn't need your hands. It still needs you. Every song does.",
            reply:
              "*She considers this with her chin on your chest.* “A composer isn't the performer.” *A small, satisfied breath.* “Teacher said that. I never understood it. I thought you had to be there for every note or it wasn't yours.” *She closes her eyes.* “It's mine. And I'm here.”",
            thought: "It's mine whether or not I'm holding the flute. That's the strangest freedom.",
          },
          {
            tone: "charm",
            label: "Hum along, deliberately flat",
            prompt: "Hum along with the mountain, deliberately flat.",
            reply:
              "*She lasts three bars.* “No.” *Four.* “That is a crime against the vein.” *She pushes herself up on one elbow to glare at you and starts laughing instead, and the song ends with both of you laughing, which she says later was not in the score but should be.*",
            thought: "He hummed flat to get a rise out of me. It worked. I'm adding laughter to the score.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Requests",
        scene:
          "*Slips of paper have started appearing at the foot of the Spirit Vein Pavilion, tucked under a stone: a disciple asking for the song of his village, the cook asking for something ‘cheerful, for once’, a child asking whether the mountain knows any lullabies.* *Xiu Yin sits on the steps reading them one by one, deeply troubled.* “They want it to play other things. I don't know if a mountain should take requests.”",
        options: [
          {
            tone: "noble",
            label: "Tell her a song people love gets asked for",
            prompt: "That's what happens to a song people love. They want more of it.",
            reply:
              "*She turns the lullaby slip over in her fingers.* “More of it.” *She is quiet a while.* “Perhaps on festival days. A small variation. Not the score itself.” *She tucks the slip into her sleeve.* “…The lullaby first. Children should have something exact too.”",
            thought: "A child asked the mountain for a lullaby. Teacher, I think they love it.",
          },
          {
            tone: "charm",
            label: "Suggest the cook gets a slow dirge",
            prompt: "Give the cook a dirge. Something long and slow, in a minor key.",
            reply:
              "*She bites her lip hard, and fails.* “He'd deserve it. His congee is a dirge.” *She actually makes a note.* “No. No, I mustn't.” *She looks at the note.* “…Mm. One bar. At the very end. He'll never know.”",
            thought: "I nearly turned a mountain against the cook. He makes me terrible. I like being a little terrible.",
          },
          {
            tone: "intimate",
            label: "Ask what she'd ask for, if it were only hers",
            prompt: "And if it took one request, only from you, what would you ask for?",
            reply:
              "*She doesn't answer for a long time.* “Rain,” *she says at last.* “The sound of rain on bamboo. I'd ask it to play that on dry days, so I could have it whenever I liked.” *She glances at you.* “Is that childish?” *You tell her it isn't, and she leans on your shoulder and reads the rest of the slips aloud.*",
            thought: "He asked what I would want. Nobody asks the composer. He did.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Rain on the Pipes",
        scene:
          "*It rains for the first time since the song began, and Xiu Yin pulls you out of the hall without a word, under a single oiled umbrella, to the Spirit Vein Pavilion.* *Rain is falling through the open pipes, and the mountain is playing by itself, softly, notes no one wrote, scattered like seeds.* “Listen,” *she breathes.* “It's improvising.”",
        options: [
          {
            tone: "intimate",
            label: "Stand close under the umbrella and listen",
            prompt: "Stand close enough that the umbrella covers you both.",
            reply:
              "*She leans into you, the umbrella tilting, and for a long time neither of you speaks.* “Teacher hid a song in a book,” *she says at last.* “And the rain found a new one inside it. I didn't know an array could do that.” *A soft laugh.* “I didn't know I could.”",
            thought: "Rain on bamboo, and him. My two favourite things, playing at once.",
          },
          {
            tone: "charm",
            label: "Close the umbrella",
            prompt: "Close the umbrella and let the rain have you both.",
            reply:
              "*She gasps as it hits her and grabs your sleeve.* “My notes!” *She hasn't brought any.* *She realises it, and stands there with rain running down her face, and laughs out loud in the middle of the courtyard where anyone can see.* “Mm. Soaked. Entirely unscientific. Lovely.”",
            thought: "I said lovely and didn't correct it. Nobody corrected it. It stays.",
          },
          {
            tone: "noble",
            label: "Ask whether she'll write this one down",
            prompt: "Will you write this one down, or let it go?",
            reply:
              "*She thinks about it, watching the rain.* “Let it go.” *She sounds surprised at herself.* “Some songs are only for the people standing in them.” *She slips her hand into yours under the umbrella.* “We'll remember it. That's record enough.”",
            thought: "I let a song go unwritten. Three years ago I'd have called that a death. Now it's a gift.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Letter From a Student",
        scene:
          "*Xiu Yin finds you in the garden with a letter trembling in her hand.* “A formation student. From an Alliance sect. She heard the dawn song from the pass.” *She reads it aloud: ‘Is it true the grammar can be taught? I would like to learn it, if a teacher would have me.’* *She lowers the page.* “…She means me. I'm the teacher.”",
        options: [
          {
            tone: "noble",
            label: "Tell her to answer in her own hand",
            prompt: "Write back in your own hand. Tell her yes.",
            reply:
              "*She sits down on the garden wall and writes then and there, using your back as a desk.* *It takes four drafts. The last one is short.* “‘Yes. Come in spring. Bring questions.’” *She seals it and holds it to her chest.* “The Alliance tried him. Now the Alliance's children are writing to his school.”",
            thought: "His school. I wrote ‘his school’ without thinking. I suppose it is one now.",
          },
          {
            tone: "villain",
            label: "Remind her whose sect judged her teacher",
            prompt: "She's from the Alliance. The same people who judged him. You owe her nothing.",
            reply:
              "*Her face goes still, and for a moment the old silence is there.* *Then she shakes her head.* “She didn't judge him. She was a child.” *She folds the letter carefully.* “If I close the door on her, I'm a tribunal too. Mm. I'd rather be a teacher.” *She looks at you.* “Thank you for saying it, so I could answer it.”",
            thought: "He said the hard thing aloud so I could hear myself answer it. I answered well.",
          },
          {
            tone: "charm",
            label: "Ask if the first lesson is your flute, as a warning",
            prompt: "Will the first lesson be my flute playing? As a warning?",
            reply:
              "*She laughs so suddenly she nearly drops the letter.* “The first lesson is how to say no to a tribunal.” *A pause.* “The second lesson is your flute. As a warning.” *She tucks the letter into her sleeve, still smiling.* “Mm. I'll need you to demonstrate.”",
            thought: "My first student, and my lesson plan already includes him and a goose. Teacher would cry laughing.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "I found eleven more marks in Teacher's notebook. They aren't a cipher; they're a cadence. I've been awake since the third bell and I regret nothing. Mm. Very little.",
        thought: "I wanted to tell someone at the third bell. For the first time in my life there was someone to tell.",
      },
      {
        stage: 0,
        text: "Cloudpeak has a key. I don't know which yet. I'll need timber, patience and you, not necessarily in that order.",
        thought: "I wrote ‘you’ first, then moved it to the end so it wouldn't look like the important part. It's the important part.",
      },
      {
        stage: 1,
        text: "The first pipe is drying on my sill. I keep getting up in the night to look at it. Is this what people mean by happiness? It feels a great deal like insomnia.",
        thought: "Nine pipes. I keep the first on my desk, though I gave it to him. I play it when he isn't looking.",
      },
      {
        stage: 1,
        text: "Please come to the Spirit Vein tonight. Bring a cloak. The mountain is easier to hear when someone is breathing beside me.",
        thought: "I rewrote that four times to keep out the word ‘lonely’. It's still in there. He'll hear it.",
      },
      {
        stage: 2,
        text: "Night nine. You fell asleep. I wrote down your breathing. This is either a scientific record or a love letter; I've decided not to decide.",
        thought: "It's a love letter. I've decided.",
      },
      {
        stage: 2,
        text: "The builders start tomorrow. I'll have to speak to them. If I go silent, please repeat what I whisper. Loudly, but kindly.",
        thought: "I'm frightened of masons. I'm not frightened of Heaven. I'm aware this makes no sense.",
      },
      {
        stage: 3,
        text: "Twenty-six people today. One of them called me Teacher again. I didn't correct her either. That's two.",
        thought: "Teacher Xiu. I keep saying it to the mirror. It doesn't sound wrong. It sounds borrowed, and given back.",
      },
      {
        stage: 3,
        text: "The pavilion hums when the wind is from the north. I sat in the middle of it for an hour. It felt like sitting inside a held breath.",
        thought: "Inside the array instead of outside, reading it. That's new. That's him, I think.",
      },
      {
        stage: 4,
        text: "The ninth node is sour and I'm leaving it sour. Teacher asked a question there. I'd like to leave it open for whoever comes after.",
        thought: "A flaw left on purpose. He taught me hearts aren't arrays. It turns out arrays aren't always arrays either.",
      },
      {
        stage: 4,
        text: "Everything is tuned except the keynote. I know what I want it to be. Take your time. No, don't. Mm. Take exactly the right amount.",
        thought: "I want the mountain to come home to him. I want everyone to hear what I hear. Very selfish. Also correct.",
      },
      {
        stage: 5,
        text: "It played again this morning. I didn't get up. The mountain and I have reached an understanding.",
        thought: "Fifteen years of dawn notes. I've earned a lie-in. He agreed, at length.",
      },
      {
        stage: 5,
        text: "A child stopped me on the stairs and hummed the opening at me, quite seriously, as if testing whether I knew it. I said yes. She said, ‘Good. It's ours.’ Mm. It is.",
        thought: "Teacher's song belongs to a child who doesn't know his name. That's the best thing that could happen to it. I'll teach her the name later.",
      },
    ],
  },
};
