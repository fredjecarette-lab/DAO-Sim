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
  // ------------------------------------------------------------------ Qin Shuang (thunder sabre; loud, blunt, keeps score)
  qinshuang: {
    title: "The Tower That Catches Thunder",
    goal: "To raise a lightning tower on Cloudpeak's highest crag and catch Heaven's thunder herself, so the storms that marked her temper the sect's blades instead.",
    opening:
      "*The night after Forty-Two, a storm rolls in from the north-west and Qin Shuang is on the roof of the Martial Arena before the first drop falls. You climb up after her. She doesn't look round.* “I was seven, practising in the yard. It came down out of a clear sky and hit me, and when I woke up I had this.” *She touches the back of her neck, where the scar begins.* “I used to think one day I'd beat it. You can't beat lightning. I checked.” *Thunder rolls. Her grin flashes white.* “But you can catch it. A rod on the high crag. A tower under it. Every bolt Heaven throws, down into the forge, and every blade on this mountain tempered in it.” *She looks at you at last, scarlet.* “Heaven's thrown thunder at me my whole life. I want to keep some. You're helping. That's not a question.” *A beat.* “…It's a little bit a question.”",
    steps: [
      {
        title: "A Rod to Scrape the Clouds",
        ask: "Spirit iron or other hard ore for the lightning rod: the tallest, straightest bar she can beat into shape herself.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*She insists on forging it herself, which is how you come to spend three days holding the tongs while Qin Shuang beats a bar of glowing ore with the same fury she brings to a duel and roughly the same technique.* “Don't say anything.” *Clang.* “I know it's bent.” *Clang.* “It's bent less than yesterday. That counts.” *The smiths have stopped pretending not to watch. On the second day she burns off the end of her braid and doesn't notice until you smother it with your sleeve. On the third, the bar comes out of the quench long and dark and, against all odds, true.* *She sights down it like a sabre, then at you over the end of it.* “Straight.” *Her voice cracks on the word.* *You carry it up the high crag together at dusk, her in front, refusing help on every ledge but the last, and plant it in a cleft of the summit rock.* *It stands there humming faintly in the wind, the highest thing on Cloudpeak.* “There,” *she says, breathless and fierce.* “Come and get it, Heaven. I dare you.”",
      },
      {
        title: "Counting Storms",
        ask: "Every storm this month, she wants you on the crag beside her, counting where the lightning lands.",
        need: { kind: "time" },
        scene:
          "*Nine storms come over Cloudpeak that month, and you sit through every one of them on the summit with her, wrapped in an oiled cloak, while she keeps a new tally in the back of her notebook.* *Not wins. Strikes. Where they land, how long the thunder takes to follow the flash, which way the wind leans just before.* “North-west,” *she shouts over the gale on the fourth night.* “They come up the valley from the north-west! Every time!” *She is soaked to the skin and happier than you have ever seen her.* *On the sixth night she tells you about Frostveil storms, the ones she climbed the sabre hall roof for as a girl, alone, while the rest of the clan slept.* *On the ninth she falls asleep against your shoulder between flashes, and you finish the tally for her in your own hand.* *She wakes at dawn and finds it.* “You wrote in my book.” *A long, dangerous pause.* “Your sevens are terrible.” *She doesn't cross them out. She draws a little box round them, the way she marks a win.*",
      },
      {
        title: "Thunder in the Forge",
        ask: "The Artifact Forge must be raised high enough to hold stored thunder without melting its own anvils.",
        need: { kind: "building", id: "artifact_forge" },
        scene:
          "*The new chamber goes in beneath the old forge: coils of copper as thick as your wrist, jars of storm-glass lined up like soldiers, a quenching trough cut from a single block of black stone.* *Qin Shuang supervises the way she fights: loudly, and from very close.* “Thicker! Thunder doesn't knock!” *The first catch is a small one, a stray bolt off the edge of a passing squall, but it runs down the rod from the crag and into the coils with a crack that shakes dust from every rafter, and one jar begins to glow a living blue.* *Nobody breathes.* *Then Qin Shuang draws her sabre, the one reforged for her when her tale began, and plunges it into the trough beside the jar.* *Steam explodes. When it clears her blade is singing, one high clean note, faint blue light crawling along the edge.* *She stares at it. Then she turns to you, steam still curling off her hair, and grins so wide it must hurt.* “That's one! That's ONE!” *She tackles you into the coal heap, and the smiths will talk about it for a year.*",
      },
      {
        title: "Granite for the Tower",
        ask: "Stones for granite, masons and a stair cut up the crag: the rod needs a proper tower to stand on.",
        need: { kind: "stones" },
        scene:
          "*The masons come up from the valley with carts of grey granite, and within a day Qin Shuang has decided that carrying blocks up the crag is the finest training ever devised.* *Within two days half the outer disciples agree with her, mostly because she races them.* “Last one up carries two!” *By the end of the week there is a stair cut into the rock and a tower rising round the rod, course by course, with sweating disciples cheering every block.* *On the keystone she carves two names, then stops you with a hand flat on your chest before you can look.* “Same size. I measured. Don't check.” *You check. Hers is very slightly bigger.* “That doesn't count, the chisel slipped.” *Beneath the names, small, she has carved a number: forty-two.* *That night she sits on the unfinished parapet with her legs hanging over a thousand feet of nothing and looks north toward Frostveil.* “I'm going to invite them,” *she says.* “The clan. The elders. All of them.” *Quietly:* “I want them to see what their whetstone built.”",
      },
      {
        title: "Hold the Rod With Me",
        ask: "The great storm of the year is coming. She wants you strong enough to stand atop the tower with her when it strikes.",
        need: { kind: "realm" },
        scene:
          "*A trial strike in early autumn threw her clean off the parapet; you caught her by the belt, and she has not stopped thinking about it since.* “When the big one comes, I'm holding the rod,” *she told you.* “You're holding me. And neither of us falls.” *So when you come out of seclusion, your new strength still settling in your bones, she is waiting in the arena with her sabre drawn and no warning at all.* *She hits you with everything: full power, thunder crackling down the blade, the hardest strike you have ever seen from her.* *You take it on your forearm and don't give a step.* *She stares at your arm, then at your face, breathing hard.* “…Good.” *She sheathes the sabre with a snap.* “Now you won't fall off my tower.” *She is trying very hard to make it sound like tactics.* *It isn't, and she can't keep it up; she steps in and presses her forehead to your shoulder, just for a breath.* “The almanac says three days. The wind says two. I trust the wind.” *Her fingers close on your sleeve.* “Stand next to me. Equal. Got it?”",
      },
    ],
    celebration: {
      title: "The Night She Caught the Thunder",
      scene:
        "*The storm comes up the valley from the north-west, exactly as her tally said, the biggest in twenty years. The whole sect crowds the terraces in oiled cloaks. Down from Frostveil, because she wrote and asked, have come the Qin clan's elders, grim in their furs, the same men who once called her the whetstone and meant it kindly.* *Qin Shuang climbs the tower stair with you behind her, sabre on her back, and on the last flight her hand reaches back for yours without being asked.* *At the top she grips the rod. You grip her.* *The sky goes white.* *The bolt comes down out of the dark like Heaven's own sabre, and this time it does not find a seven-year-old in a practice yard. It finds iron she beat straight with her own hands and granite her disciples carried, and it runs down through the tower into the forge with a roar that shakes the whole mountain, and every jar in the deep chamber blazes blue at once.* *Qin Shuang stands in the heart of it, hair lifting, unhurt, laughing up into the rain.* “THAT'S ONE!” *she bellows at the sky.* “Throw another! I'm keeping count now!” *On the terraces nobody makes a sound. Then the eldest of the Qin elders, the one who first called her a whetstone, lowers his hood and begins to clap, slowly, alone, until one by one the others join him.* *She comes down the stair soaked, singed and shining, walks straight past every elder of her clan, and kisses you in front of them all, exactly as she did after Forty-Two.* *This time she doesn't shove you away afterwards.* “That wasn't the victory,” *she says against your mouth.* “That was just you.”",
      glyph: "雷",
      boon: "power",
      boonLabel: "Thunder-tempered blades",
      painting:
        "At night atop a granite tower on Cloudpeak's highest crag, Qin Shuang in storm-black leather laughs with her hair lifting as a great bolt of lightning strikes the iron rod she grips, the Sovereign holding her steady, while the sect and Frostveil's fur-clad elders watch from the rain-swept terraces below.",
    },
    beats: [
      {
        stage: 0,
        title: "Drawn in the Tally Book",
        scene:
          "*Qin Shuang is sitting cross-legged on the arena bench with her notebook, tongue between her teeth, drawing. When you look over her shoulder she slams it shut.* “It's a tower.” *She opens it a crack.* “It's a good tower. Don't laugh.” *It looks like a carrot that has been struck by lightning.*",
        options: [
          {
            tone: "charm",
            label: "Call it the most fearsome carrot you've seen",
            prompt: "That's the most fearsome carrot I've ever seen.",
            reply:
              "“It's NOT a…” *She looks at it again.* *Her shoulders start to shake.* “…It's a bit of a carrot.” *She draws a sabre beside it, very fiercely, as if that settles the matter.* “There. Now it's an armed carrot. Shut up.”",
            thought: "He called my tower a carrot. It is a carrot. I laughed so hard a disciple asked if I'd been hit on the head.",
          },
          {
            tone: "noble",
            label: "Ask where the rod goes, and draw it in with her",
            prompt: "Where does the rod go? Show me.",
            reply:
              "*She hesitates, then hands you the brush.* “Top. Higher. No, higher than that, it has to scrape the clouds.” *You draw it together, her hand pushing yours up the page until the rod runs off the edge.* “Good,” *she says, satisfied.* “Now it's a tower.”",
            thought: "We drew it together. The rod goes off the page. That's right. That's how high.",
          },
          {
            tone: "villain",
            label: "Point out the base would topple in a gale",
            prompt: "Base is too narrow. It'll fall over in the first gale.",
            reply:
              "*She glares at the drawing, at you, back at the drawing.* “It will NOT…” *She measures with her thumb. It will.* *She goes red and silent and draws a much wider base, pressing so hard the brush splays.* “There. Happy? That's strategy. I was going to do that.”",
            thought: "He's right. He's always right about bases. I'm going to build the widest base in the Nine Provinces to spite him.",
          },
        ],
      },
      {
        stage: 1,
        title: "Singed",
        scene:
          "*Qin Shuang comes to dinner straight from the forge with soot on her nose, the end of her braid burned to a frizzled stump, and no idea of either.* *Three disciples at the next table stop eating to stare.* “What?” *She looks round, sabre hand twitching.* “What's everyone looking at?”",
        options: [
          {
            tone: "intimate",
            label: "Brush the soot off her nose with your thumb",
            prompt: "Lean over and brush the soot off her nose with your thumb.",
            reply:
              "*She goes completely still while you do it.* “…Oh.” *She looks at your thumb, then at the whole staring table, and turns slowly scarlet.* “You can't just… in the hall.” *She doesn't move away until you've finished.* “Is it gone? Check again.”",
            thought: "He wiped my nose in front of everyone. And I asked him to check again. What is wrong with me.",
          },
          {
            tone: "charm",
            label: "Admire her fierce new hairstyle",
            prompt: "I like the new style. Very fierce. Very thunder.",
            reply:
              "*She grabs the end of her braid, sees it, and makes a noise like a kettle.* “My HAIR.” *A beat.* “…It does look fierce.” *She sits down and unbraids it with enormous dignity.* “It was a sacrifice. To the rod. That counts as a battle wound.”",
            thought: "A battle wound. I'm keeping it short. It's fierce. He said so.",
          },
          {
            tone: "noble",
            label: "Pass her a handkerchief under the table",
            prompt: "Hand her a handkerchief under the table without a word.",
            reply:
              "*She takes it, baffled, then catches her reflection in her soup.* *She scrubs her face fast and furious and slides the handkerchief back, then snatches it back again.* “Forge rag,” *she mutters.* “Mine now. Don't ask for it.”",
            thought: "He didn't laugh. He just handed it to me. I'm keeping it with the sabre halves.",
          },
        ],
      },
      {
        stage: 2,
        title: "Weather-Wise",
        scene:
          "*Since the month on the crag, Qin Shuang has become unbearable about weather. At breakfast she sniffs the air, glances at the sky and announces,* “Rain by the fourth bell. Wind from the north-west. Bring a cloak,” *to an outer disciple who did not ask.* *She notices you watching.* “What? I'm right.”",
        options: [
          {
            tone: "charm",
            label: "Bet her a skewer it stays dry",
            prompt: "A skewer says it stays dry all day.",
            reply:
              "“DONE.” *She slaps the table.* *At the fourth bell the heavens open. She is waiting for you on the steps holding two skewers, soaked and beaming.* “Rain. Fourth bell. North-west.” *She hands you the spicier one.* “I'm buying, so it still counts as me winning twice.”",
            thought: "Fourth bell exactly. He bet against me on purpose so he could watch me win. I know it. I don't care.",
          },
          {
            tone: "noble",
            label: "Ask her to teach the disciples to read the sky",
            prompt: "You should teach them. Half of them get caught on the paths every storm.",
            reply:
              "*She opens her mouth to refuse, then closes it.* “…Teach them.” *She looks at the outer disciple, who is clutching his cloak like a lifeline.* “Fine. Dawn. On the crag. Anyone late gets rained on.” *She tries to look stern. It doesn't stick.*",
            thought: "Teach them. Me. Like a master. I'm going to be so strict. I'm going to be so good at it.",
          },
          {
            tone: "villain",
            label: "Call weather-reading a farmer's trick",
            prompt: "Reading the weather's a farmer's trick, not a duellist's.",
            reply:
              "*Her eyes narrow to slits.* “A farmer's trick.” *She stands.* “Arena. Now. I'll show you what a farmer's trick does with the wind at my back.” *She does, twice, and you end up flat in the wet sand while she stands over you with rain dripping off her nose.* “Farmer,” *she says, very satisfied.*",
            thought: "He insulted my weather so I'd fight him. I fought him. I won. He planned it. I still won.",
          },
        ],
      },
      {
        stage: 2,
        title: "Somebody Else on My Crag",
        scene:
          "*Qin Shuang has found out that {other} climbed the high crag with you last night to watch the lightning. She says nothing at training. She says nothing at lunch. At dusk she corners you by the forge, arms folded, jaw set.* “That's MY crag. Storms are mine.” *A furious pause.* “…Did she at least not flinch?”",
        options: [
          {
            tone: "intimate",
            label: "Tell her nobody sits in her spot",
            prompt: "She sat on the lower ledge. Nobody sits in your spot.",
            reply:
              "*Her arms uncross by slow degrees.* “The lower ledge.” *She thinks about it.* “That's a fine ledge. For guests.” *She steps in and bumps her forehead against your chest, hard.* “Next storm, you're on the top ledge. With me. And I'm counting.”",
            thought: "Lower ledge. Guests' ledge. Mine's the top. I'm being ridiculous. I'm right, though.",
          },
          {
            tone: "noble",
            label: "Suggest she take her up herself next storm",
            prompt: "Take her up yourself next time. Show her how it's done.",
            reply:
              "*She scowls. Then the scowl turns thoughtful.* “Show her the north-west.” *Grudging:* “She'd need a cloak. And a rope. People fall.” *An enormous sigh.* “Fine. Next storm. I'll teach her. But I'm standing in front.”",
            thought: "Me, teaching her my storms. Fine. Equal. I said equal. I just meant me equal first.",
          },
          {
            tone: "charm",
            label: "Admit she flinched, twice",
            prompt: "She flinched. Twice. I counted for you.",
            reply:
              "*Her whole face lights up; she tries to hide it and fails.* “Twice!” *She punches your arm.* “You counted. For me.” *She is still grinning when she walks off, then turns back.* “Two-nil to me. Doesn't matter. It counts.”",
            thought: "Twice. He counted. I'm a terrible person. I'm a very happy terrible person.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "A Storm She Didn't Count",
        scene:
          "*A storm rolls over Cloudpeak in the middle of the night, the kind she would usually be out on the crag for. Instead you wake to find Qin Shuang lying beside you with her eyes open, listening to the thunder through the shutters, her notebook untouched on the floor.* “I'm not counting it,” *she whispers.* “I'm busy.”",
        options: [
          {
            tone: "intimate",
            label: "Ask what's keeping her busy",
            prompt: "Busy with what?",
            reply:
              "*She rolls over and pins your wrists to the pillow, eyes bright in the next flash.* “You.” *Her face is burning, but her voice doesn't shake.* “I'm keeping you busy. That's tactics.” *The thunder rolls on unrecorded for the rest of the night.*",
            thought: "First storm I haven't counted since I was seven. I counted something else instead. Lost track of that too.",
          },
          {
            tone: "charm",
            label: "Offer to count it for her",
            prompt: "I'll count it for you. One. Two…",
            reply:
              "*She clamps a hand over your mouth.* “Don't you dare.” *She's laughing.* “If you count, I'll have to get up and check you're right, and then I'll be on the crag and you'll be in here.” *She takes her hand away and kisses you instead.* “Bad trade. I'm not making it.”",
            thought: "He tried to count my storm. I stopped him with my mouth. Good tactic. Repeatable.",
          },
          {
            tone: "noble",
            label: "Pull her close and listen to it with her",
            prompt: "Pull her into your arms and just listen.",
            reply:
              "*She settles against you, the scar warm under your palm where it runs down her spine.* “It used to sound like Heaven yelling at me,” *she murmurs.* *Thunder.* “Now it sounds like… weather. Just weather.” *She is asleep before the next flash.*",
            thought: "Just weather. Thunder's only weather, with him. Nobody ever told me it could be.",
          },
        ],
      },
      {
        stage: 4,
        title: "What If It Hits Me Again",
        scene:
          "*The tower is finished. You find Qin Shuang at the top of it at midnight, sitting very still with her back against the rod, which she never does.* *She doesn't look round.* “Don't tell anyone.” *A long breath.* “What if it hits me again? Not the rod. Me. Like when I was seven.”",
        options: [
          {
            tone: "noble",
            label: "Remind her she was seven then, and alone",
            prompt: "You were seven and alone, and nobody saw it coming. Now you've got a tower, a tally and me.",
            reply:
              "*She is quiet for a long time.* “A tower, a tally and you.” *She counts them on her fingers, as if checking odds.* “That's three. It was none, last time.” *She leans her head back against the rod.* “Three's good odds. Three's very good odds.”",
            thought: "Three. I counted. It was none when I was seven. I'll take three against anything.",
          },
          {
            tone: "intimate",
            label: "Sit down beside her, back to the rod",
            prompt: "Sit down beside her, back to the rod, shoulder to shoulder.",
            reply:
              "*She leans into you all at once, as if she has been holding herself up by force.* “I'm not scared,” *she says into your collar.* “I'm… assessing.” *Her hand finds yours and grips it like a sabre hilt.* “Stay. Just till I've finished assessing.” *She takes until dawn.*",
            thought: "Assessing. I assessed all night. He knew it was fear. He let me call it assessing.",
          },
          {
            tone: "villain",
            label: "Tell her Heaven should be the one afraid",
            prompt: "If it hits you again, it'll find out what it made. It should be the one afraid.",
            reply:
              "*Her head comes up slowly, and something in her eyes catches like flint.* “Afraid of me.” *She gets to her feet and lays a hand on the rod, looking up at the clear sky.* “Hear that? Come and try.” *She looks down at you, fierce again.* “…Thanks. I needed someone to say it rude.”",
            thought: "Heaven should be afraid. He said it like it was obvious. I'm going to believe it till the storm comes.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Static",
        scene:
          "*The morning after the great storm, Qin Shuang's hair is still standing out from her head in every direction, crackling faintly whenever she moves. She has tried water, oil and a comb, and broken the comb.* “It won't go down!” *She glares at you.* “Don't. Don't say anything.”",
        options: [
          {
            tone: "charm",
            label: "Say nothing, and touch one strand",
            prompt: "Say nothing. Reach out and touch one strand.",
            reply:
              "*It sparks. You both yelp.* *She stares at your finger, then bursts out laughing.* “It bit you! My hair bit you!” *She shakes her head, scattering little cracks of light.* “Fine. It's staying. It's a weapon now.”",
            thought: "My hair shocked him. Second-best morning of my life. The storm was first. He was there for both.",
          },
          {
            tone: "noble",
            label: "Tell her to leave it: she caught lightning",
            prompt: "You look like a woman who caught lightning. Because you did. Leave it.",
            reply:
              "*She stops fighting it.* *She looks at herself in a polished shield on the wall for a long moment, hair standing out like a crown.* “…I did, didn't I.” *She turns and walks into the dining hall exactly like that, chin up, and nobody laughs.*",
            thought: "I walked in with my hair standing up and nobody laughed. They looked at me like I was the storm.",
          },
          {
            tone: "intimate",
            label: "Sit her down and smooth it with your hands",
            prompt: "Come here. Let me.",
            reply:
              "*She sits between your knees, grumbling, while you smooth it down strand by strand; each one snaps at your palms.* *Halfway through, she stops grumbling.* *By the end she is leaning back against you with her eyes closed.* “It's still up,” *she murmurs.* “Do it again anyway.”",
            thought: "He did my hair. It didn't work. I asked him to do it again. I'll ask every morning.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Heaven's Down Six",
        scene:
          "*Qin Shuang has painted a column of marks on the inside of the tower door: one for every bolt the rod has caught since the great storm. There are six. She stands back to admire them with a paint pot in one hand and her sabre in the other, for no clear reason.* “Six,” *she says.* “Heaven's down six to nothing.”",
        options: [
          {
            tone: "charm",
            label: "Say Heaven's being rather generous",
            prompt: "Six in three days. Heaven's being rather generous with you.",
            reply:
              "*She narrows her eyes at the sky.* “Generous.” *She considers.* “No. It's trying to fill the jars so I get bored.” *She jabs the brush at the clouds.* “Won't work. I don't get bored of winning.”",
            thought: "Heaven's trying to bore me. It doesn't know me. Nothing bores me. Except clan meetings.",
          },
          {
            tone: "noble",
            label: "Ask how many blades she's tempered",
            prompt: "And how many blades have you tempered with them?",
            reply:
              "*Her face changes, prouder than the tally.* “Thirty-one.” *She ticks them off.* “Every outer disciple who asked. The cook's cleaver. The cook cried.” *She grins.* “That one's my favourite.”",
            thought: "Thirty-one blades. The cook cried. I didn't beat anyone. It feels like winning anyway.",
          },
          {
            tone: "villain",
            label: "Suggest she sell thunder-steel to other sects",
            prompt: "Other sects would pay a fortune for thunder-tempered steel.",
            reply:
              "*She stares at you, horrified and delighted.* “Sell it.” *You can see her thinking of the Frostveil elders, and what they'd pay.* “…To my clan. Double.” *A slow grin.* “Triple. And they have to say thank you in writing.”",
            thought: "Triple, and a thank-you in writing. He's a monster. My monster. Good.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Spark",
        scene:
          "*Since the great storm, a little of the thunder seems to have stayed in Qin Shuang. When she kisses you goodnight there is a tiny crackle and a jolt all the way down your spine.* *She pulls back, eyes wide.* “Did you feel that?” *She sounds far too pleased.*",
        options: [
          {
            tone: "intimate",
            label: "Kiss her again, slower",
            prompt: "Again. Slower. I want to be sure.",
            reply:
              "*She kisses you again, slower, and this time the spark runs all the way down.* *You both shiver.* “That's…” *Her voice is unsteady.* “That's not fair. That's my thunder.” *She pushes you back onto the bed by the shoulders.* “I'm going to need to test this. Thoroughly. All night.”",
            thought: "My own thunder, in his mouth. I'm never sleeping again. I don't need to.",
          },
          {
            tone: "charm",
            label: "Claim you felt nothing at all",
            prompt: "Felt what? Nothing. Must have been your imagination.",
            reply:
              "“LIAR.” *She kisses you again, harder, and the crackle snaps between you like a whip.* *You flinch.* “HA! That counts!” *She's laughing too hard to stay upright and collapses onto you.* “Liar. One to me.”",
            thought: "He pretended he felt nothing so I'd try harder. I tried harder. It worked. On both of us.",
          },
          {
            tone: "villain",
            label: "Hold her wrists and tell her to do it on purpose",
            prompt: "Do it on purpose. Show me you can control it.",
            reply:
              "*Her breath catches as you hold her wrists above her head.* “On purpose,” *she repeats.* *She concentrates, scowling, and kisses you with exactly the right amount of thunder, a slow fizz that leaves you both gasping.* “Controlled,” *she breathes.* “Told you I train hard.”",
            thought: "On purpose, with control. Best technique I've ever learned. Not teaching it to anyone.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Letter Under the Qin Seal",
        scene:
          "*A letter arrives from Frostveil under the Qin clan seal. Qin Shuang reads it standing, reads it again sitting down, then hands it to you without a word.* *The elders would like a tower of their own on the sabre hall roof, and ask, most respectfully, whether the clan's daughter would come home and show them how.*",
        options: [
          {
            tone: "noble",
            label: "Tell her to go, and that you'll carry the tongs",
            prompt: "Go and build it. I'll carry the tongs.",
            reply:
              "*She looks at the letter, then at you.* “‘The clan's daughter.’” *She traces the words with her thumb.* “Not whetstone. Daughter.” *She folds it carefully into her notebook.* “Spring. You carry the tongs. I'll shout at the elders. They'll love it.”",
            thought: "Daughter. Fourteen years a whetstone, one tower, and now I'm a daughter. I'll build them the best one in the north.",
          },
          {
            tone: "charm",
            label: "Ask if the elders will race the granite up",
            prompt: "Will the elders be racing the blocks up the stairs?",
            reply:
              "*She bursts out laughing.* “Oh, they will.” *She is already planning.* “Last one up carries two. The eldest is eighty-three.” *A pause.* “…He gets a cart. I'm not a monster. He still has to push it.”",
            thought: "Making the elders haul stone up the sabre hall. I've wanted that for fourteen years and didn't know.",
          },
          {
            tone: "villain",
            label: "Suggest she make them write twice",
            prompt: "Make them wait. Let them write a second letter.",
            reply:
              "*She considers it, tapping the paper against her chin.* “A second letter.” *A slow, wicked smile.* “Signed by all of them. Each one.” *Then she sighs.* “…One week. Then I go. I want to build it too much.” *She glares at you.* “Don't tell them that.”",
            thought: "One week of them waiting. That's fair. They made me wait fourteen years. I'm generous.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "Drew the tower. Don't look in my notebook. If you looked, it's not a carrot.",
        thought: "He's going to look. I left it open on his desk. That's not on purpose. It's a bit on purpose.",
      },
      {
        stage: 0,
        text: "Found the highest crag on the mountain. Climbed it twice to check. It's the one. Bring the tongs tomorrow; you're my striker.",
        thought: "I've never asked anyone to help me make anything. He'll say yes. I hate that I know that.",
      },
      {
        stage: 1,
        text: "The rod's up. It hummed all night. I couldn't sleep. That's its fault, not yours.",
        thought: "Lay awake listening to the rod. Thought about him carrying it up behind me. Both. Mostly him.",
      },
      {
        stage: 1,
        text: "Storm coming. Three days, north-west. Be on the crag. Bring a cloak. Bring two, I always forget mine.",
        thought: "I didn't forget mine. I want to wear his.",
      },
      {
        stage: 2,
        text: "Nine storms. Nine strikes on the rod. You fell asleep twice, so that's two to me.",
        thought: "He fell asleep once. I fell asleep once. I'm not counting mine.",
      },
      {
        stage: 2,
        text: "The smiths say the forge can't hold a full bolt yet. The smiths say a lot of things. Can you make it hold?",
        thought: "I asked him. Not told him. Asked. I'm getting soft. Don't tell Frostveil.",
      },
      {
        stage: 3,
        text: "One jar. Glowing. My sabre sings now. You should hear it. Come and hear it. Now.",
        thought: "It sings. Best sound I've ever heard. Second best. His laugh in the coal heap was first.",
      },
      {
        stage: 3,
        text: "The tower needs granite. A lot. Disciples are already fighting over who carries. I'm winning.",
        thought: "They call it the Qin Punishment. They queue for it. Is that a school? Don't think about it.",
      },
      {
        stage: 4,
        text: "Wrote to Frostveil. Invited them all. If they don't come, that's their loss, and I'm fine.",
        thought: "Please come. I want them to see. I want them to see me.",
      },
      {
        stage: 4,
        text: "The almanac says a big storm by the month's end. I believe the almanac when it agrees with me. Get stronger. That's an order, from your equal.",
        thought: "Equals can give orders. I checked the rules. There aren't any. I made one.",
      },
      {
        stage: 5,
        text: "Six bolts caught. Heaven's still sending them. Either it's stupid or it likes me now.",
        thought: "Maybe it isn't losing. Maybe it's just weather. Weather that comes to my tower.",
      },
      {
        stage: 5,
        text: "The clan wants a tower. I said yes. You're coming. That's not a question this time either.",
        thought: "Going home with him to build them something, then coming back. Home is here. First time I've thought that without arguing.",
      },
    ],
  },
  // ------------------------------------------------------------------ Ying Xue (tomb tracker; terse, dry, sniffs, "Big Cat")
  yingxue: {
    title: "Lu's Road",
    goal: "To lay a road of waystations across the frozen north, a hut and a brazier at every day's walk, so that no one else freezes in the dark the way her brother did.",
    opening:
      "*The night after Lu is laid under the snow lotus, Ying Xue doesn't sleep. You find her in her lodge by the Gate, crouched at the brazier, feeding it one stick at a time.* “Lu died cold.” *Flat.* “Seven years in the dark. No fire.” *She sniffs and turns a stick in the coals.* “Gate to the third tomb's eleven days' walk. Eleven nights. People die on four through nine. Not beasts. Cold. They lie down in the snow, it feels warm, they don't get up.” *She looks at you, amber eyes steady.* “You said my brazier never goes out. Want eleven more. One every day's walk, all the way north. A hut, a fire, a rope to the next.” *A pause.* “Lu's Road.” *She goes back to the coals.* “Big job. Needs a Big Cat.”",
    steps: [
      {
        title: "Walking the First Stages",
        ask: "Walk north with her through the snow while she reads the ground and marks where every fire should stand.",
        need: { kind: "time" },
        scene:
          "*Six days north on foot, through snow to the knee, with only what you can carry.* *Ying Xue reads the land the way other people read a letter: a drift that means a hollow beneath, a raven circling where something froze, a lip of rock that turns the wind.* “Here,” *she says the first evening, and kicks a cairn together under an overhang.* “Water downhill. Wind goes over, not in. Day's walk from the Gate for a fit man. Less for a child.” *She cuts a sign into the rock with her knife: a little boot.* *You ask. She doesn't answer until the fire is lit.* “Lu hid my boots in the snow every morning. Till I could track them.” *Sniff.* “Boot means: someone's looking out for you here.” *Each evening she finds another place, and each night you share one pelt in a snow hollow while she tells you, in short flat sentences, which of her old band died where, and how far they were from warmth.* *On the sixth night she says nothing at all. She just puts her cold feet on your stomach and goes to sleep, and in the morning there are six boots cut into six rocks behind you.*",
      },
      {
        title: "Iron That Won't Crack",
        ask: "Spirit iron or other hard ore for braziers that won't split in a tundra frost.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*The braziers come out of the forge squat and black and heavy as sleeping bears, and Ying Xue doesn't trust a single one of them.* *She carries the first out to the snowfield behind the Gate, builds a fire in it till the iron glows, then empties a bucket of meltwater over it.* *It screams. It holds.* *She grunts, and does the same to the next. And the next.* *The ninth cracks clean in two with a sound like a frozen lake breaking.* *She stares at it a long time.* “That one'd have killed someone.” *Flat.* “Night six. Storm. Fire goes out. Nobody wakes.” *She kicks the halves aside and looks at you.* “Need another.” *The second casting holds. All eleven stand steaming in a row in the snow, and she walks the line, cutting a small boot into each rim with her knife.* *At the last one she stops and runs her thumb along the cut.* “Lu would've laughed at this. Big sister fussing over pots.” *A sniff that might be the cold.* “Let him.”",
      },
      {
        title: "The Mother Fire",
        ask: "The Grand Mountain Gate must be raised to house a waystation: where the road begins and every traveller reports in.",
        need: { kind: "building", id: "grand_gate" },
        scene:
          "*The new Gate goes up with a ranger's lodge built into its northern tower: thick walls, bunks for twenty, a board for messages and, in the middle of the floor, a brazier as wide as a cart wheel.* “Mother fire,” *Ying Xue says.* “Every fire on the road gets lit from this one. One goes out, somebody walks it back here.” *She lights it herself, kneeling, cupping the first flame like something alive.* *Disciples drift in and hold out their hands to it.* *That same evening a fur trader staggers through the Gate half-frozen, his eyebrows white with rime, and she has him out of his wet boots, wrapped in a pelt and holding mulled wine before he has finished saying his name.* “Idiot,” *she tells him, quite kindly.* “Travelling alone. In this.” *He mumbles that there was nowhere to stop on the way.* *Ying Xue looks at you over his head.* *Neither of you says anything. She just sniffs, and goes to cut a twelfth boot into the lintel above the door.*",
      },
      {
        title: "Past the Star-Tombs",
        ask: "The last stages pass the star-tombs, where beasts smell weakness. Your scent must be strong enough to keep them off.",
        need: { kind: "realm" },
        scene:
          "“Beasts read sign,” *she said, the day she asked.* “Past the third tomb, things live that'd eat a caravan and lick the bowl. Fires won't scare them. You might.” *So when you come out of seclusion stronger, she takes you north to the last stretch without a word: the black mouths of the star-tombs and the long white silence between them.* *For two days you walk the road she has marked. Things watch you from the drifts. None of them come closer.* *On the third night something huge circles your camp in the dark, sniffs the wind, and leaves.* *Ying Xue laughs out loud, a rare low sound.* “Smelled you. Changed its mind.” *In the morning she takes the white cloak she made you from the pack leader's pelt, her very first gift, and rubs it on every post and cairn and doorframe of the last four stages.* “There,” *she says, satisfied.* “Whole road smells of Big Cat now.” *She buries her nose in the fur at your collar, briefly.* “Best ward in the north.”",
      },
      {
        title: "Keepers for the Fires",
        ask: "Stones to pay the tundra rangers who will keep the fires lit all winter, stage by stage.",
        need: { kind: "stones" },
        scene:
          "*The rangers come in from the tundra bands in ones and twos, lean and wary and smelling of smoke, and some of them know exactly who Ying Xue is: the girl who sealed a door on her own brother.* *She knows they know. She meets them at the mother fire with her knives laid out on the table and the purse beside them.* “Fires stay lit. All winter. Stage you take is yours.” *She names a wage. It is nearly double what any band would pay.* *An old ranger with one ear asks why.* *Ying Xue is quiet for a long breath.* “Because nobody gets left in the cold.” *She doesn't look at you. She doesn't need to.* “And the stones aren't mine. Big Cat's paying.” *The old ranger looks at you, at her, at the boots cut into the lintel, then spits into his palm and holds it out.* *She takes it.* *By nightfall eleven stages have keepers, and every one has sworn on the road the ranger way, with a knife-cut and a drink.* *That night she sits by the mother fire long after they've gone, and lets you hold her hand in the open, where anyone could walk in.*",
      },
    ],
    celebration: {
      title: "The Night the North Was Lit",
      scene:
        "*First dusk of winter. Snow is falling on the Grand Mountain Gate, soft and steady, and half the sect has climbed the walls in furs to watch. The keepers went north days ago, one to each stage; tonight they wait in the dark beside cold braziers, watching south.* *Ying Xue went to Lu's grave first. She doesn't say what she told him. She comes back with snow on her shoulders and goes straight to the mother fire.* *She lights a torch from it, climbs to the top of the northern tower, and holds it high.* *For a long breath, nothing.* *Then, far out on the white, a spark: the first stage, a day's walk off, flaring up to answer. Then another beyond it. Then another, and another, a chain of small gold lights running away across the dark tundra faster than any rider, until the last of them, eleven days off at the mouth of the third tomb, is a pinprick at the edge of the world.* *On the walls nobody speaks. Below the Gate a caravan of fur traders, their children bundled in the carts, stands looking north at the road they will walk tomorrow without fearing the night.* *Ying Xue lowers the torch. She sniffs, once, hard.* “Lu,” *she says to the snow.* “Road's lit.” *She doesn't cry. She stands there until her hands start to shake with cold, and then she turns and walks into your arms and stays there, wrapped in your fur, under the whole sky.* “Warmest spot in the north,” *she says into your collar.* “Still mine.” *A pause.* “New rule. Nobody walks it cold again.”",
      glyph: "火",
      boon: "gather",
      boonLabel: "Lu's Road waystations",
      painting:
        "At dusk on the snow-covered northern tower of the Grand Mountain Gate, Ying Xue in white wolf-fur holds a torch aloft as a chain of beacon fires lights one after another across the dark frozen tundra, the Sovereign at her side and a caravan of fur traders with lanterns watching from below.",
    },
    beats: [
      {
        stage: 0,
        title: "Charcoal on the Desk",
        scene:
          "*You come back to your study to find Ying Xue crouched barefoot on your desk, drawing the frozen north in charcoal straight onto your papers. Your reports. Your letters. A trade agreement.* *She doesn't look up.* “Desk's flat. Good for maps.” *Sniff.* “Night four's here. On your seal.”",
        options: [
          {
            tone: "charm",
            label: "Point out that was a trade agreement",
            prompt: "That was a trade agreement.",
            reply:
              "*She looks down at it.* “Was.” *She blows charcoal dust off a mountain range.* “Better now. Has a river.” *She hands it to you, very serious.* “Send it. Tell them it's a map of where they'll be buried if they cheat.”",
            thought: "Ruined his agreement. Improved it. He laughed. He'll send it like that. I know him.",
          },
          {
            tone: "noble",
            label: "Move it to the floor and draw it bigger with her",
            prompt: "Move it to the floor. Use the whole room.",
            reply:
              "*She stares at you, then slides off the desk.* *You spend the evening on your knees with her, the whole north spreading across every sheet of paper you own, until she sits back on her heels with charcoal to the elbows.* “Eleven nights,” *she says.* “Never seen it all at once before.”",
            thought: "Whole north on his floor. Eleven fires on paper. Never seen it before. Now I can't stop seeing it.",
          },
          {
            tone: "intimate",
            label: "Lift her off the desk by the waist",
            prompt: "Lift her off the desk by the waist and set her down in front of you.",
            reply:
              "*She lets you, which she would allow nobody else on the mountain.* *Then she reaches up and draws a little boot on your cheek in charcoal.* “Marked,” *she says.* “Stage one. Day's walk from my bed.”",
            thought: "Drew on his face. Stage one. He wore it to dinner. Didn't wipe it off. Big Cat.",
          },
        ],
      },
      {
        stage: 1,
        title: "Tundra Feet",
        scene:
          "*Back from the walk north, Ying Xue has apparently decided that the arrangements of the snow hollow will continue indoors. She climbs into your bed without a word and plants two ice-cold feet against your legs.* “Tundra feet,” *she says, unrepentant.* “Take a week to thaw. Your problem now.”",
        options: [
          {
            tone: "intimate",
            label: "Take her feet in your hands to warm them",
            prompt: "Give them here.",
            reply:
              "*She watches you chafe her feet between your palms with the face of a wolf being scratched behind the ears and refusing to enjoy it.* *A long pause.* “…Don't stop,” *she says eventually.* “Ranger survival.” *She is asleep in minutes, toes still in your hands.*",
            thought: "Warmed my feet. Asked nothing back. Slept like a pup. Not telling anyone.",
          },
          {
            tone: "charm",
            label: "Yelp and flee to the far edge of the bed",
            prompt: "Yelp and roll to the far edge of the bed.",
            reply:
              "*She follows, relentless, feet first.* “Nowhere to run, Big Cat.” *She hooks a cold ankle round yours and drags you back to the middle.* “Rule five. No squirming.” *She is grinning against your shoulder.* “Rule six. No escaping.”",
            thought: "He ran. I tracked him. Two paces. Easiest hunt of my life.",
          },
          {
            tone: "villain",
            label: "Tell her cold feet in your bed carry a price",
            prompt: "Cold feet in my bed. That'll cost you.",
            reply:
              "*One amber eye opens.* “Cost.” *Sniff.* “Name it.” *You do.* *She considers it, then rolls onto you, all cold limbs and warm mouth.* “Paying,” *she murmurs.* “Ranger's honour.”",
            thought: "Paid in full. Going to keep coming to his bed with cold feet. Running up a debt.",
          },
        ],
      },
      {
        stage: 2,
        title: "Find Your Boots",
        scene:
          "*You wake at dawn and your boots are gone. Ying Xue is sitting by the brazier with a cup of mulled wine, perfectly innocent.* “Snowed last night.” *Sniff.* “Good tracking weather.” *There are faint marks leading out of the door.*",
        options: [
          {
            tone: "noble",
            label: "Go out barefoot and track them properly",
            prompt: "Go out barefoot, read the snow, and track them.",
            reply:
              "*It takes you most of the morning. They are under a drift by the herb terrace, one inside the other.* *When you come back with blue toes and both boots, she is waiting at the door with a warm pelt and something in her face you have never seen.* “Took Lu's little sister a whole winter,” *she says.* “You did it in a morning.” *Sniff.* “Show-off.”",
            thought: "Hid his boots. Like Lu hid mine. He found them. Had to go outside so he wouldn't see my face.",
          },
          {
            tone: "charm",
            label: "Promise to hide hers tomorrow",
            prompt: "Fine. Tomorrow I'm hiding yours.",
            reply:
              "*She snorts.* “Try.” *The next morning her boots are gone. She finds them in nine breaths, on the roof, and comes down looking deeply insulted.* “Nine breaths.” *She throws them at you.* “Hide them properly. Practise. I'll teach you.”",
            thought: "He hid my boots. Badly. Nine breaths. I'll teach him. He'll get better. I'll get slower at finding them, on purpose.",
          },
          {
            tone: "intimate",
            label: "Carry her out with you to look",
            prompt: "Pick her up, wine and all, and carry her out to look with you.",
            reply:
              "*She doesn't spill a drop.* “This is cheating,” *she says, perfectly comfortable in your arms.* *She doesn't help. She sips her wine, sniffs, and twice says “Colder,” when you are getting warmer.* *You find them anyway. She seems very pleased with the whole business.*",
            thought: "He carried me on his own hunt. I lied about colder. He knew. Found them anyway. Good cat.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Middle Spot",
        scene:
          "*You come into the Gate lodge to find {other} sitting in the middle of the brazier furs, the warmest spot, chatting with you about nothing in particular. Ying Xue is crouched in the doorway behind her, very still, watching the back of her head the way she watches a fresh track.* *When {other} leaves, Ying Xue walks straight to the middle and lies down in it.* “Smells wrong now.” *Sniff.* “Fixing it.”",
        options: [
          {
            tone: "intimate",
            label: "Lie down beside her: the middle is hers",
            prompt: "Lie down next to her. The middle's yours. Always was.",
            reply:
              "*She shifts over exactly enough to let you in, and not a finger more.* “Always.” *She settles her head on your chest.* “Said it out loud. Can't take it back.” *Her voice is lazy, but her hand is fisted in your robe.* “Rule six. Nobody else in the middle.”",
            thought: "The middle's mine. He said always. I'll lie here till the furs smell right. Might take years.",
          },
          {
            tone: "charm",
            label: "Point out that she's growling",
            prompt: "You're growling. Did you know you were growling?",
            reply:
              "*She stops. She looks offended.* “Wasn't.” *She starts again, quieter.* *You laugh; she throws a fur at your head.* “Fine. Growling.” *A pause.* “She can have second spot. Second's good. Second's warm.” *Grudging:* “Smells fine, really. Just not middle-fine.”",
            thought: "I was growling. Didn't notice. He noticed. Laughed. Letting her have second. Big of me.",
          },
          {
            tone: "noble",
            label: "Remind her the lodge is for anyone who's cold",
            prompt: "It's a waystation, Xue. It's for anyone who's cold. That's the whole point.",
            reply:
              "*She opens her mouth to argue, then shuts it.* *She looks at the boots cut over the door.* “…Anyone cold.” *Sniff.* “Right.” *She shifts to one side of the furs, deliberately, leaving room.* “Lodge is for anyone. Middle's still mine. Different rule.”",
            thought: "He used my own road on me. Fair. Anyone cold. But the middle's earned.",
          },
        ],
      },
      {
        stage: 3,
        title: "Mittens",
        scene:
          "*A trader's caravan came through the Gate lodge today, and among the carts was a girl of six or so with chapped red hands. Ying Xue watched her all through supper.* *Now the girl is asleep in the bunk by the mother fire, wearing a pair of white fur mittens far too big for her, and Ying Xue sits at the brazier with bare hands, pretending not to notice you noticing.*",
        options: [
          {
            tone: "noble",
            label: "Sit beside her and say nothing",
            prompt: "Sit down beside her and hold your hands out to the fire, saying nothing.",
            reply:
              "*After a long while she speaks, low.* “Six. Same as I was.” *Sniff.* “Lu gave me his, my first winter out. Too big.” *She looks at the sleeping girl.* “Grew into them.”",
            thought: "Gave away Lu's mittens. Kid's six. She'll grow into them. Good.",
          },
          {
            tone: "charm",
            label: "Offer her yours, which are also too big",
            prompt: "Here. Mine are too big for you as well. Call it a family tradition.",
            reply:
              "*She looks at your mittens. At you.* *Then she puts them on, flapping hugely at the ends of her arms.* “Ridiculous.” *She holds them up.* “Keeping them.” *She does not take them off all evening, even to drink.*",
            thought: "Wearing his mittens. Huge. Ridiculous. Warm. Not giving them back.",
          },
          {
            tone: "intimate",
            label: "Take her bare hands between yours",
            prompt: "Take her cold hands between yours and hold them.",
            reply:
              "*She lets you, and leans her shoulder into yours.* “Those were Lu's,” *she says, so quietly it's nearly lost under the crackle of the coals.* *She watches the girl sleep.* “Right place for them. Right place for me.” *Her fingers tighten on yours.*",
            thought: "Told him whose they were. Didn't plan to. His hands were warm. It came out.",
          },
        ],
      },
      {
        stage: 4,
        wed: true,
        title: "The Furthest Fire",
        scene:
          "*The last waystation, at the mouth of the third tomb, is a stone hut with one bunk, one brazier and one window on the endless white. Ying Xue bars the door, banks the fire and shrugs out of her furs with a ranger's total lack of ceremony.* “Furthest fire on the road.” *Amber eyes in the firelight.* “Wife tests it first. Ranger survival.”",
        options: [
          {
            tone: "intimate",
            label: "Pull her down into the furs",
            prompt: "Pull her down into the furs with you.",
            reply:
              "*She comes willingly, cold hands sliding under your robe, laughing low in her throat when you shiver.* “Body heat,” *she murmurs against your neck.* *Outside, the wind howls over the tombs where her brother waited seven years in the dark.* *Inside, the fire holds all night, and so does she.*",
            thought: "Furthest fire on the road. Warmest night of my life. Lu would cover his eyes. Then laugh.",
          },
          {
            tone: "charm",
            label: "Ask whether the bunk was built for two",
            prompt: "Was that bunk built for two?",
            reply:
              "*She looks at it, then at you, and shrugs.* “Find out.” *It wasn't, quite. You find that out together, a while later, when one leg gives way and tips you both onto the floor furs.* *She laughs until she can't breathe.* “New rule,” *she gasps.* “Sturdier bunks.”",
            thought: "Broke the bunk at the furthest stage. Keepers'll find it and wonder. Let them wonder.",
          },
          {
            tone: "villain",
            label: "Tell her to test it properly, until dawn",
            prompt: "Then test it properly. All of it. Until dawn.",
            reply:
              "*Her grin is all teeth.* “Until dawn.” *She pushes you down onto the furs and climbs over you like a cat claiming a sunbeam, unhurried and merciless.* “Ranger's honour,” *she breathes.* “Always finish the hunt.” *She does. Twice.*",
            thought: "Finished the hunt. Twice. He told me to. Best order he ever gave.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Slept Past Dawn",
        scene:
          "*The morning after the north was lit, Ying Xue sleeps past dawn for the first time since you have known her. You wake to find her sprawled across most of the bed with her face in your shoulder, snoring faintly, and a keeper's runner waiting outside the door with the first report from the road.*",
        options: [
          {
            tone: "noble",
            label: "Take the report quietly and let her sleep",
            prompt: "Take the report at the door, quietly, and let her sleep.",
            reply:
              "*It's short: all eleven fires lit through the night, the caravan safe at stage one.* *When she finally wakes near noon you hand it to her without a word.* *She reads it twice, puts it under her pillow and rolls back over.* “More sleep,” *she mutters.* “Road's working. Hound's off duty.”",
            thought: "Slept past dawn. First time since I was a girl. The road kept watch for me. So did he.",
          },
          {
            tone: "charm",
            label: "Read it to her in a terrible ranger voice",
            prompt: "Read the report aloud in your very worst ranger voice.",
            reply:
              "“‘Fires lit,’” *you growl.* “‘Wind's turned. Sniff.’” *One amber eye opens, murderous.* *Then she starts laughing into the pillow.* “Don't sniff like that. Nobody sniffs like that.” *A pause.* “…Read it again. Properly.”",
            thought: "He did my voice. Badly. I laughed before I was awake. Road's lit. All eleven.",
          },
          {
            tone: "intimate",
            label: "Send the runner off and stay in the furs",
            prompt: "Send the runner away and pull the furs back over both of you.",
            reply:
              "*She doesn't wake properly; she only shifts closer and sighs into your neck.* “Report?” *she mumbles.* *You tell her: all eleven lit.* *She smiles without opening her eyes.* “Good.” *Her hand finds your chest and stays there.* “Nothing to hunt, then. Stay.”",
            thought: "Nothing to hunt this morning. Just him. Stayed in the den. That's allowed now.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Nobody, This Week",
        scene:
          "*The weekly runner comes in from the road, and Ying Xue reads his report by the mother fire while you eat. Then she sets it down and picks up her cup.* “Nobody died this week.” *She says it like weather.* *Her hand, on the cup, is not quite steady.*",
        options: [
          {
            tone: "intimate",
            label: "Cover her hand with yours",
            prompt: "Put your hand over hers on the cup.",
            reply:
              "*She doesn't look at you.* “Every winter I can remember,” *she says,* “somebody froze on that road.” *Sniff.* *She turns her hand over under yours and holds on.* “Going to say it every week now. Get used to it.”",
            thought: "Nobody. Every week I'll say it. Every week he'll hold my hand when I do.",
          },
          {
            tone: "noble",
            label: "Ask her to read it to the families at the Gate",
            prompt: "Read that to the families at the Gate. They'll want to hear it.",
            reply:
              "*She considers that.* “Out loud.” *She doesn't like out loud.* *But that evening she stands up in the lodge before the traders and the keepers' wives and reads it, short and flat, and when she sits down a woman she has never met kisses her on both cheeks.* *She looks scandalised all night.*",
            thought: "Kissed by a stranger. On both cheeks. For a report. Big Cat set me up. I'll get him back.",
          },
          {
            tone: "charm",
            label: "Raise a cup of mulled wine to it",
            prompt: "Then that's worth a toast. Mulled. Hot.",
            reply:
              "*She snorts and holds out her cup.* “Ranger toast.” *She knocks it against yours hard enough to slop it.* “To nobody.” *She drinks the whole thing in one go and holds it out again.* “Again. Nobody's very thirsty.”",
            thought: "To nobody. Best toast I ever drank. Twice.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Den Rules",
        scene:
          "*Ying Xue has carved the rules of the brazier into the beam above your bed in ranger-sign, one under another. You count eight. There is room for a ninth, and she is sitting cross-legged on the quilt with her knife, considering it.* “Wife gets a rule. This one's yours, Big Cat. Pick.”",
        options: [
          {
            tone: "intimate",
            label: "Rule nine: when it's cold, she sleeps on you",
            prompt: "Rule nine: when it's cold, you sleep on me. When it isn't, too.",
            reply:
              "*She carves it, slow and careful, then sets the knife down out of reach and comes to collect.* “Fair rule,” *she murmurs, settling the whole warm weight of herself over you.* “Strict, though. Have to enforce it.” *She enforces it thoroughly, until the lamp burns down.*",
            thought: "Rule nine. Already did it. Now it's law. Good law.",
          },
          {
            tone: "charm",
            label: "Rule nine: no dead animals on the pillow",
            prompt: "Rule nine: no dead animals on the pillow.",
            reply:
              "*She looks at you as if you've proposed abolishing the sun.* “No.” *She carves something else entirely: a hare, crudely, at the pillow end of the beam.* “Rule nine. Breakfast on the pillow.” *She looks extremely pleased with herself.* “Wife's privilege.”",
            thought: "He tried to ban the hare. Overruled. Carved it. It's law now. He'll find one tomorrow.",
          },
          {
            tone: "noble",
            label: "Rule nine: when she's tired of watching, you watch",
            prompt: "Rule nine: when you're tired of watching the door, you tell me, and I watch it.",
            reply:
              "*She goes still with the knife against the wood.* *Then she carves it, very carefully, every stroke deep.* “Hardest one,” *she says, not looking at you.* “Never said that to anyone.” *She lies down beside you, and after a while, very low:* “Tired tonight.” *You watch the door till morning.*",
            thought: "Said it. Tired. He watched. Slept with my back to the door. First time since the tomb.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Embers for Lu",
        scene:
          "*At dawn you find Ying Xue at Lu's grave under the snow lotus, kneeling, a little iron pot cradled in her lap with coals from the road's first brazier still glowing in it.* *She sets it on the stone.* “Brought him some of the road.” *Sniff.* “He'd want to see it. Too far to walk.”",
        options: [
          {
            tone: "noble",
            label: "Kneel and sweep the snow off his name",
            prompt: "Kneel beside her and brush the fresh snow off his name.",
            reply:
              "*She watches you do it and says nothing for a long time.* “Told him it's lit,” *she says at last.* “All eleven. Told him about the boots.” *A sound almost like a laugh.* “Told him you found yours in a morning. He'd have hated that.”",
            thought: "Big Cat swept Lu's stone. Lu would've liked him. Hated him a bit. Liked him.",
          },
          {
            tone: "intimate",
            label: "Put your arm round her and stay",
            prompt: "Put your arm round her shoulders and stay as long as she does.",
            reply:
              "*She leans into you with the whole weight of seven years.* *The coals tick in the cold.* “Seven years he waited in the dark,” *she says.* “Now there's fire all the way to his door.” *She doesn't cry. She just stays, shoulder to yours, until the pot goes cold, and a while after.*",
            thought: "Fire all the way to his door. Took me too long. Got there. Not alone.",
          },
          {
            tone: "charm",
            label: "Tell Lu you'd have let him hide your boots once",
            prompt: "Tell Lu I'd have let him hide my boots. Once.",
            reply:
              "*She snorts so suddenly she has to wipe her nose.* “Once.” *She pats the stone.* “Hear that? Big Cat says once.” *Sniff.* “He'd have done it every day. And you'd have found them. And he'd have fallen in a drift laughing.” *She's smiling at the stone.* “Would've liked you.”",
            thought: "Big Cat talked to my brother. Made me laugh at his grave. That's allowed. Lu would allow it.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "Eleven nights to the third tomb. Counted again. Still eleven. Pack light. We walk in three days.",
        thought: "He'll say yes before I finish. Already packed his bag. Didn't ask.",
      },
      {
        stage: 0,
        text: "Wind's turned north. Good walking. Bring the cloak I made you, not the pretty one.",
        thought: "Pretty one doesn't smell of him yet. Mine does.",
      },
      {
        stage: 1,
        text: "Six boots cut. Six rocks. Five stages left. Your feet held up. Surprised.",
        thought: "Not surprised. Wanted to say something nice. That was it.",
      },
      {
        stage: 1,
        text: "Forge says braziers in a week. Told them three days. They'll take five. Wake me if they finish early.",
        thought: "Won't sleep anyway. Never sleep before a new fire.",
      },
      {
        stage: 2,
        text: "Eleven braziers. One cracked, recast. Every rim has a boot. Come and see.",
        thought: "Want him to see the boots. He knows what they mean. Only one who does.",
      },
      {
        stage: 2,
        text: "Gate needs a lodge. Big one. Fire in the middle the size of a cart wheel. Don't argue, Big Cat.",
        thought: "He won't argue. Said don't so he'd laugh. He laughs at my letters. Can hear it from here.",
      },
      {
        stage: 3,
        text: "Mother fire's lit. Trader came through frozen. He's fine now. Idiot.",
        thought: "Twelve fires. One for every stage and one for the door. Could've used one at nineteen.",
      },
      {
        stage: 3,
        text: "Past the tombs, things move at night. Fires won't stop them. You would. Get bigger.",
        thought: "Never asked anyone to be stronger for me. Asked him. Easy.",
      },
      {
        stage: 4,
        text: "Road smells of you to the third tomb now. Beasts keep off. Rangers ask what the smell is. I tell them: cat.",
        thought: "Rubbed his cloak on forty posts. Worth every one.",
      },
      {
        stage: 4,
        text: "Rangers coming in for the keepers' oath. Some of them called me kinslayer once. Paying them double. Your stones.",
        thought: "Paying the bands that turned their backs on me to keep fires burning. Lu'd laugh. Or cry. Both.",
      },
      {
        stage: 5,
        text: "Nobody froze on the road this week. Going to write that every week.",
        thought: "Nobody. Best word I know now.",
      },
      {
        stage: 5,
        text: "Caravan from the north reached the Gate. Brought you a stag. From me. Don't say it.",
        thought: "He'll say thank you. I'll pretend I didn't hear. That's how it goes. That's us.",
      },
    ],
  },
};
