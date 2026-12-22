import type { UnwrittenArc } from "./types";

// Unwritten arcs, part C: Hua Qian, Xie Wuyou, Demoness Chi Lian, Gu Qingcheng, Zhao Linyu.

export const UNWRITTEN_C: UnwrittenArc[] = [
  /* ================================================================ Hua Qian */
  {
    companionId: "huaqian",
    start: "black",
    role: "the Script’s knife, thrown once and left to rust",
    sight: "Black with contract poison, a gold strand wound through it, leading up to the sky",
    rumour: "“Cloudpeak’s new master. Eats disciples. Smiles while he does it. Big fee. Easy.”",
    steps: [
      {
        title: "Seven Blossoms",
        sight: "Black still, but fraying at the edge where it brushes yours",
        scene:
          "*The dossier came with the contract: three pages of the Pavilion’s neat certainties about you. Hua Qian has been checking it against the rafters for a week.*\n\n*Tonight she drops onto your desk, unrolls it, and lays a plum blossom beside each line she has crossed out.*\n\n“‘Eats disciples.’” *A blossom.* “Carried one down the mountain. Midnight. Fever. Sat with him till dawn.”\n\n“‘Robs the weak.’” *A blossom.* “Paid the tile-mender double. He overcharged you. You knew.”\n\n“‘Cruel to servants.’” *A blossom.* “Kitchen girl broke your cup. You asked if her hand was cut.”\n\n*Seven blossoms. The page is nearly bare.*\n\n“Pavilion never lies on a dossier. Bad for business.” *She taps the last line, the only one still standing: ‘Dangerous.’* “That one. True.” *Her eyes lift to yours, narrow and puzzled, like a blade turned over to look for the flaw.* “Rest is wrong. Someone wrote you wrong. On purpose.”\n\n*She does not ask who. She sits on the edge of the desk, steals your tea, and waits, which for Hua Qian is the same as asking.*",
        options: [
          {
            tone: "noble",
            label: "Tell her the world needs a villain",
            prompt: "“The world needs a villain, and someone chose me for the part. You can keep the last line.”",
            reply: "“Chose wrong.” *She folds the dossier into her sleeve.* “Keeping it. Evidence.”",
            thought: "Seven lies on one page. The Pavilion never wastes ink. Someone paid for those lies.",
          },
          {
            tone: "charm",
            label: "Ask what she’d write in their place",
            prompt: "“Seven lines crossed out. What would you write in their place?”",
            reply: "*She takes your brush, writes two words, and covers them with her palm before you can read them.* “Later. Attempt fifteen.”",
            thought: "Wrote ‘worth sparing’. Covered it. Too soon to be read.",
          },
          {
            tone: "villain",
            label: "Say the last line is the only one that matters",
            prompt: "“Keep the last line. It’s the only one that matters to people who send knives.”",
            reply: "*A slow, approving stillness.* “Good. Dangerous I understand.” *She leans closer.* “Kind, I don’t. Explain later.”",
            thought: "Dangerous I can trust. It’s the kindness that keeps me up on the roof at night.",
          },
        ],
      },
      {
        title: "A Gift for a Stranger",
        sight: "Black, knotted hard where a stranger’s gold thread hooks into it",
        scene:
          "*The second moon is past and the tonic holds. But a stranger has started waiting at the foot of whatever roof Hua Qian sleeps on.*\n\n*He is young and bright-eyed, with a sword too fine for his coat, and he cannot say why he is there.* “Heaven showed me in a dream,” *he tells the night watch, earnest as a monk.* “A crimson petal blade, waiting on a rooftop under the third full moon. Someone will need me. With her last breath she gives me her blade, and her guild’s secret manual.”\n\n*Hua Qian hears every word from the eaves. When she drops into your study she is paler than the poison ever made her.*\n\n“Her last breath.” *Flat.* “Mine. He’s waiting for it. Brought a cloak.”\n\n*You tell her what your Fate Sight showed you on the first night: her thread ending at the third moon, written as a present for a boy who has never met her, so that he can weep once and rise.*\n\n“You knew.” *She studies you.* “Let the poison take me. Problem gone. Cheaper than ginseng.” *She turns the cup a quarter, and back.* “Why didn’t you.”\n\n*You tell her the Script does not get to spend her. She looks into the cup of tonic in her hands until it stops steaming.*",
        options: [
          {
            tone: "noble",
            label: "Promise the boy will wait for nothing",
            prompt: "“He can stand under that roof all he likes. The third moon will find you alive, and annoyed.”",
            reply: "“Annoyed.” *Something very close to a laugh.* “Yes. Very.” *She drinks the tonic in one swallow.* “Send him home.”",
            thought: "My death was a present for a stranger. He refused to wrap it.",
          },
          {
            tone: "charm",
            label: "Offer to send the boy a sweet bun",
            prompt: "“Shall I send him a sweet bun? He’ll be hungry by the third moon.”",
            reply: "*She stares at you.* “...Steal it first. Mine.” *Then, quieter:* “He can starve.”",
            thought: "He makes my death a joke. Only way I can look at it. He knew that.",
          },
          {
            tone: "villain",
            label: "Let her decide what the boy finds up there",
            prompt: "“The Script wrote him a treasure on that roof. You decide what he actually finds.”",
            reply: "*Her eyes go bright and cold.* “A plum blossom.” *A pause.* “And a note. ‘Wrong roof.’”",
            thought: "Heaven wrote me as loot. I’ll leave it a receipt instead.",
          },
        ],
      },
      {
        title: "The Board at the Thousand Knives",
        sight: "Torn loose from the gold strand, the black twisting toward your colour",
        scene:
          "*The Thousand-Knife Teahouse is where the south buys its deaths: a board by the door, a ledger of names, and forty blades drinking quietly in the dark.*\n\n*This morning there is a new paper on the board. The Sovereign of Cloudpeak, triple fee, sealed in gold thread. Every eye in the room goes to Hua Qian, the Pavilion’s best and its only failure.*\n\n*She crosses the floor without a sound, pulls the paper down and reads it. Then she cuts it in half, pins one half back to the board with her petal blade, and writes beneath it in plum-blossom ink.*\n\n‘Taken. By me. Retired.’ *And under that:* ‘Anyone else tries: me first.’\n\n*A big man by the hearth laughs.* “The Lotus has gone soft for her mark.”\n\n*Hua Qian looks at him. Only looks. Then she tips her head toward the corner table, where you have been drinking the house’s terrible tea since before she arrived.*\n\n“Mark’s here. Ask him.”\n\n*Forty blades look at you. You raise your cup, and pour a second for her. Nobody moves. The big man finds his own tea very interesting.*\n\n*She sits across from you in front of all of them, her back to the room.* “Said it out loud.” *She says it into the cup.* “Can’t take it back now.”",
        options: [
          {
            tone: "noble",
            label: "Tell her you’d never ask her to",
            prompt: "“I’d never ask you to take it back. Say it as often as you like.”",
            reply: "“Once is enough.” *She sips the terrible tea without flinching.* “South heard. South remembers.”",
            thought: "Said it where knives can hear. Not a secret any more. Not a contract either. Mine.",
          },
          {
            tone: "charm",
            label: "Praise her brushwork, threat and all",
            prompt: "“Your brushwork is lovely. Even the threat.”",
            reply: "*A single blink.* “Practised the threat. Twice.” *She steals your cup instead of drinking her own.*",
            thought: "He liked the threat. Of course he did.",
          },
          {
            tone: "intimate",
            label: "Take her hand on the table, before them all",
            prompt: "“Let them look. They should see who you chose.”",
            reply: "*She doesn’t pull away. She turns her palm up under yours, slow and deliberate, in front of forty blades.* “Seen.” *Very soft.* “Good.”",
            thought: "Held a man’s hand in the Thousand-Knife. They’ll talk for years. Let them.",
          },
        ],
      },
      {
        title: "A Knot, Not a Contract",
        sight: "Violet from end to end: no gold strand, no poison, nothing owed",
        scene:
          "*The plum tree on the ledge has flowered early. Hua Qian sits under it with her knees drawn up, on the first morning since she was six that no poison counts the days in her veins.*\n\n“Your sight.” *She doesn’t look at you.* “What colour. Now.”\n\n*You look. For as long as you have known her, her thread has been black, bitter with the contract, a gold strand wound through it like a hook on a line. The gold is gone, cut clean the night the guild hall burned. The black is draining out the way ink leaves water: slowly, then all at once.*\n\n*What is left is violet. Your colour. A thread no Script has ever held, because no Script can.*\n\n*You tell her. She says nothing; her thumb rubs her wrist, where the thread would be if she could see it.* “Yours.”\n\n*You tell her no: hers. It only looks like yours because yours is the only other thread that colour.*\n\n*She unwinds a strip of old blade-wrap from the tree’s trunk, ties one end round her wrist and the other round yours, and pulls it snug with her teeth.*\n\n“Not a contract.” *Her forehead rests against your shoulder.* “Just a knot. Can cut it whenever.” *A pause.* “Won’t.”\n\n*At dusk she walks you as far as your door, stops, and leaves a blossom on your sill instead of coming in.* “Roof tonight. Alone. Want to sit with it.” *A pause.* “The colour. Before I share it.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she owes no one anything now",
            prompt: "“No contract, no guild, no Script. You owe nobody anything, me included.”",
            reply: "“Know.” *She tugs the blade-wrap once.* “That’s why it counts.”",
            thought: "Owe nothing. Chose him anyway. First free thing I ever did, and I did it twice.",
          },
          {
            tone: "charm",
            label: "Ask what number this attempt is",
            prompt: "“And what number shall we give this attempt?”",
            reply: "“None.” *She looks at the knot.* “Ran out of numbers. Stopped counting at you.”",
            thought: "Every attempt had a number. This one has a name. His.",
          },
          {
            tone: "intimate",
            label: "Kiss the knot at her wrist",
            prompt: "“Then let me seal it.”",
            reply: "*She watches you press your lips to the knot at her wrist, and her breath catches, very small.* “...Cheat.” *She doesn’t take her wrist back.*",
            thought: "He sealed it with his mouth. Pavilion sealed in blood and wax. This one holds better.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Xie Wuyou */
  {
    companionId: "xiewuyou",
    start: "black",
    role: "the Script’s madman, burned once and left unfinished",
    sight: "Black, scorched at one end: a thread the Script set alight and forgot to finish",
    rumour: "“The Gorge calls him the demon of Cloudpeak. Splendid. Demons make the most useful instruments.”",
    steps: [
      {
        title: "One White Stone",
        sight: "Black still, but the scorch has stopped spreading where it lies near yours",
        scene:
          "*Xie Wuyou brings you his first gift as your strategist: a scheme, laid out on the weiqi board in black and white stones, every move annotated in cipher ink.*\n\n“Azure Peak’s deacon receives his orders by courier, my lord. A boy of seventeen, very loyal, very poor.” *The fan points.* “Here, an accident on the cliff road. Here, a forged letter in his satchel. The deacon is disgraced by sundown, and Heaven’s darling loses a patron.” *He smiles.* “Elegant, no?”\n\n*You study the board. Then you move a single white stone.*\n\n*The courier is not killed. He is hired: double wages, a post at the Border Market, and the satchel, forged letter and all, delivered to the Alliance by the deacon’s own hand.*\n\n*Xie Wuyou looks at the board for a full minute. The fan does not move.*\n\n“The same result,” *he says slowly.* “The deacon falls. The boy lives. It costs you forty stones more.” *He looks up.* “I have served six masters who called themselves righteous, my lord. Not one of them would have paid forty stones for a courier.” *His voice drops.* “The Gorge says you are a demon. A demon would have kept the forty stones.”",
        options: [
          {
            tone: "noble",
            label: "Say the boy was never on the board",
            prompt: "“The boy was never on the board. Only the deacon was.”",
            reply: "*He bows, slowly, and lower than he means to.* “Then I have been playing on the wrong board for twelve years.”",
            thought: "Twelve years I have moved pieces. He sees people. I had forgotten there was a difference.",
          },
          {
            tone: "charm",
            label: "Say you like your elegance without funerals",
            prompt: "“You still get your disgraced deacon. I simply prefer my elegance without funerals.”",
            reply: "*The fan snaps open, delighted.* “Elegance without funerals. The Annals of Ash would call that heresy, my lord.” *A pause.* “I shall write a new annal.”",
            thought: "He wins the game and keeps the pieces. I did not know the rules allowed it.",
          },
          {
            tone: "villain",
            label: "Note a grateful courier talks more than a dead one",
            prompt: "“A dead courier tells no one anything. A grateful one tells me everything.”",
            reply: "*He laughs softly.* “Ah. Kindness as an investment.” *His eyes stay on yours, searching.* “But you would have done it at a loss, I think.”",
            thought: "He calls it strategy. I watched his face. It was not strategy.",
          },
        ],
      },
      {
        title: "A Wooden Sword",
        sight: "Black, knotted tight around a smaller thread that was cut too soon",
        scene:
          "*Xie Wuyou has never asked anything of your Fate Sight. Tonight, in the Shadow Hall, with the Ledger open beside him, he sets a child’s wooden sword on the table between you, scorched along one edge.*\n\n“My son’s. All the fire left me.” *His voice is perfectly courteous.* “You see threads, my lord. Does a thread leave anything behind?”\n\n*It does. On the charred wood lies the end of a thread no thicker than a hair: grey, but flecked with gold, the kind the Script snips early. In thirty years that boy would have been a general who refused to kneel to a fortunate prince.*\n\n*You tell him. He does not move. Then he turns the Ledger to the year of the fire, runs a finger down the page, and stops at a prince’s name. The same birth year. No rival in his whole long, lucky life.*\n\n“So I was not the target.” *A smile, terrible and polite.* “I was what was left over.”\n\n*For a moment the schemer looks at you the way he looks at a board.* “Lin Feng has a sister in your sect, my lord. Heaven’s ledger would call it a fair trade.”\n\n*You tell him no. That is the Script’s arithmetic, and you do not pay its bills in other people’s children.*\n\n*He closes the Ledger very gently.*",
        options: [
          {
            tone: "noble",
            label: "Tell him his son would have refused it too",
            prompt: "“Your son was written to refuse a fortunate man. I won’t make a liar of him.”",
            reply: "*Xie Wuyou closes his eyes.* “...He would have liked you, my lord. He wanted to be a general who said no.”",
            thought: "A dead boy’s refusal, kept for him by a stranger. I will not offer that trade again.",
          },
          {
            tone: "charm",
            label: "Ask what the boy called his sword",
            prompt: "“Did he name it? Every boy who means to be a general names his sword.”",
            reply: "*A sound escapes him, half a laugh.* “Thunder-Cleaving Dragon of the Northern Pass.” *He wipes his eyes with his sleeve.* “He could not yet spell it.”",
            thought: "The first time in twelve years I have said its name aloud. It did not burn.",
          },
          {
            tone: "villain",
            label: "Say the prince’s luck is still owed",
            prompt: "“The prince who rose on your son’s thread is still alive. His luck is still owed.”",
            reply: "*The fan opens, slowly.* “Owed.” *He tastes the word.* “Yes. Collect it correctly, my lord, and I will keep the receipt.”",
            thought: "Not the sister. The debtor. He always finds the correct target.",
          },
        ],
      },
      {
        title: "No Fires Without Asking",
        sight: "Black gone to ash at the edges, the thread bending toward your colour",
        scene:
          "*The Righteous Alliance does not send assassins for Xie Wuyou. It sends an envoy in white to the Grand Mountain Gate, at noon, with half the sect watching.*\n\n“A full pardon, Secretary.” *The envoy unrolls it with ceremony.* “Your seal of office restored. The verdict of madness struck from the record. Your wife and son honoured with a shrine.” *He smiles.* “The Alliance asks only your testimony: that every scheme you wove in the Gorge was ordered by the demon of Cloudpeak.”\n\n*The square goes silent. Every disciple knows how the story goes: the clever minister always sells his master in the end.*\n\n*Xie Wuyou takes the pardon and reads it twice, very carefully. Then he turns, in front of everyone, and bows to you.*\n\n“My lord. May I set something on fire?”\n\n*You nod.*\n\n*He holds the pardon to a lantern and lets it burn down to his fingertips.* “I have read the Script’s third act, Envoy. The minister betrays his lord, is pardoned, and is executed in the fourth by a grateful hero.” *He brushes the ash from his sleeve.* “I decline the part. Tell your Alliance I asked permission for the fire. They will find that the most frightening thing of all.”",
        options: [
          {
            tone: "noble",
            label: "Tell the envoy Secretary Xie speaks for himself",
            prompt: "“Secretary Xie answers for himself in this sect. You have heard his answer.”",
            reply: "*Xie Wuyou inclines his head, and for once he does not smile.* “For myself. Yes.” *Quietly:* “No master ever said that before witnesses.”",
            thought: "Twelve years I have spoken only through other men’s seals. He gave me my own voice, in front of the Alliance.",
          },
          {
            tone: "charm",
            label: "Thank him for asking first",
            prompt: "“Thank you for asking first. It sets the disciples a good example.”",
            reply: "“I am a reformed arsonist, my lord.” *The fan snaps open.* “Reformed. Not retired.”",
            thought: "Half the sect laughed. The envoy did not. Perfect.",
          },
          {
            tone: "villain",
            label: "Invite the envoy to stay for the fourth act",
            prompt: "“Stay for the fourth act, Envoy. I hear the hero has a very short part in it.”",
            reply: "*Xie Wuyou laughs, soft and delighted, as the envoy backs away down the steps.* “Oh, my lord. I would have paid to write that line.”",
            thought: "The Alliance sent a pardon. It will carry home a warning it cannot repeat aloud.",
          },
        ],
      },
      {
        title: "His Back to the Door",
        sight: "Violet, steady as ink that has dried, with no scorch left anywhere",
        scene:
          "*It is late, and you are playing weiqi in his study, and it takes you forty moves to notice what he has done.*\n\n*Xie Wuyou is sitting with his back to the door.*\n\n*In twelve years no one has seen him do it. Not in the Gorge, not in your Shadow Hall, not at your own table. Tonight the door stands open behind him, the corridor is dark, and he places his stones as calmly as a man in his own house.*\n\n“You are staring at the door, my lord.” *He doesn’t look round.* “I know. I am letting it be someone else’s problem.” *A stone.* “What colour am I now? You have been looking for an hour.”\n\n*You tell him the truth. The black the fire left on him has gone, all of it: no scorch, no unfinished end. His thread runs violet, the colour of a line the Script cannot hold, and it lies beside yours across the board like two players’ hands.*\n\n*His fan stops mid-stroke. Then he sets it down, which he has never once done in the middle of a game.*\n\n“The Annals of Ash say nothing about this,” *he says.* “I shall have to write it myself.” *He looks up.* “The thread is mine, then. And I give it to the board you play on.” *Very simply:* “Brother.”",
        options: [
          {
            tone: "noble",
            label: "Call him brother, and keep watch on the door",
            prompt: "“Brother. Keep your back to that door as long as you like. I’ll watch it.”",
            reply: "*He smiles, the small true smile nobody else is shown.* “I know you will. That is why I can.”",
            thought: "A man who watches my door. Twelve years I believed that was a myth.",
          },
          {
            tone: "charm",
            label: "Resign the game in his favour",
            prompt: "“Then I resign. Let the first game you play off the Script be a win.”",
            reply: "*He stares at the board, then laughs until he has to wipe his eyes.* “You are a dreadful loser, my lord. I accept anyway.”",
            thought: "My first win in years, and he handed it to me. I will hang the board beside the other one.",
          },
          {
            tone: "villain",
            label: "Ask whose board he means to take next",
            prompt: "“Then let’s choose whose board we take next, Brother.”",
            reply: "*The fan comes back up, and behind it the old sharp smile.* “I have a list, Brother. It is alphabetical, and very long.”",
            thought: "Off the Script at last, and still scheming. My wife would sigh. She would also help.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Demoness Chi Lian · Crimson Lotus Gorge */
  {
    companionId: "chilian",
    start: "red",
    role: "Chu Tianming",
    sight: "Red, a silk leash looped from her wrist to Chu Tianming’s peach-gold thread",
    rumour: "“Cloudpeak’s upstart? Another boy conqueror. He’ll want my throne, my springs and my bed, in that order.”",
    steps: [
      {
        title: "The Conqueror’s Bill",
        sight: "Red still, but the leash hangs slack where it should pull tight",
        scene:
          "*The Gorge has been won the old way: Chu Tianming beaten, his peach blossoms trampled into the mud of the rim road, the Crimson Steam Throne bound to Cloudpeak by treaty. Chi Lian has watched four conquerors come through her steam in three hundred years. She knows the order of the evening. Tribute, throne, bed.*\n\n*She waits for you on the lotus-stone throne, one leg over the rim, wine warm, a list of the Gorge’s treasures floating on a lily pad.*\n\n*You read the list and hand it back. You ask Captain Hong how many of her guards were wounded on the rim road, and send Cloudpeak’s healers to them before your own.*\n\n*Then you pay for the lotus-stone step your vanguard cracked at the gate.*\n\n*Chi Lian watches the purse land on the water. It floats. Nobody in her court breathes.*\n\n“You’re paying me,” *she says at last.* “For a step.” *Her eyes narrow to slits of red.* “Boy, three centuries of men have waded into my steam to take something. You walk in having won, and you take nothing.” *She sets down her cup.* “Either you’re playing a much longer game than mine, or someone has lied to me about you very badly.”\n\n*A slow, suspicious smile.* “I can’t decide which excites me more.”",
        options: [
          {
            tone: "noble",
            label: "Say you came for an ally, not a throne",
            prompt: "“The Gorge is yours. I came for an ally, not a throne.”",
            reply: "*She laughs, low and disbelieving.* “An ally. To a demoness.” *She fishes the purse out of the water and weighs it.* “Very well, boy. I’ll let you keep pretending.”",
            thought: "He means it. That is the worst part. I have no move for a man who means it.",
          },
          {
            tone: "charm",
            label: "Say you’d rather be given than take",
            prompt: "“I never take what’s more fun to be given.”",
            reply: "*Her toes stop moving in the water.* “Given.” *A long, hot look.* “Oh, you’ll regret saying that to me, boy. Eventually.”",
            thought: "In my spring, men grab. He waited to be given. I want to see how long he waits.",
          },
          {
            tone: "villain",
            label: "Tell her to assume the longer game",
            prompt: "“Assume the longer game. You’ll sleep better.”",
            reply: "*She leans back, purring.* “I never sleep well, boy. But for once it will be interesting.”",
            thought: "A longer game than mine. Three hundred years, and finally an opponent.",
          },
        ],
      },
      {
        title: "A Cord That Smells of Peaches",
        sight: "Red, pulled taut into a cord, a gold seal knotted at her wrist",
        scene:
          "*Captain Hong finds it in the baggage Chu Tianming left behind on the rim road: a cord of red silk in a lacquered box, smelling of peach blossom, knotted around a gold seal no one in the Gorge can read.*\n\n*Chi Lian dangles it from two fingers at court and laughs.* “A love token, boy. How sweet. Shall I try it on?”\n\n*Before you can answer, she loops it round her wrist.*\n\n*The cord tightens by itself. The steam around her throne stops moving. Her qi, three centuries deep, goes still as a frozen pond, and for one long breath the Demoness of the Gorge cannot lift her hand.*\n\n*You cut it with two fingers. The seal hisses in the spring and sinks.*\n\n*She stares at the red mark on her wrist. When her voice comes, it is very quiet.* “That was a leash.”\n\n*You tell her what your Fate Sight has shown you since the day you met: her red thread, written to end in that cord. The flower-reaper’s heir ties it in her own spring, and Heaven has the Chi blood tame, wed and harmless at last.*\n\n“You knew.” *Her eyes come up, burning.* “Any conqueror in the Nine Provinces would kill for that cord. You could have tied it yourself.”\n\n*You tell her you have no use for a queen on a leash.*",
        options: [
          {
            tone: "noble",
            label: "Tell her no one ties her, ever",
            prompt: "“No one ties you. Not Heaven, not its boy, not me.”",
            reply: "*She rubs the mark on her wrist, slowly.* “Not you.” *A dangerous half-smile.* “Careful, boy. I might start believing you.”",
            thought: "He cut it before I could ask. I didn’t have to beg. I would have died before begging.",
          },
          {
            tone: "charm",
            label: "Suggest she find a better use for silk",
            prompt: "“Silk is wasted on leashes. You’ll think of a better use for it.”",
            reply: "*Her laugh comes back, rough at the edges.* “Oh, I will.” *She looks at your wrist, measuring.* “Some day soon, boy.”",
            thought: "A ribbon. On his wrist. Before my whole court. Yes.",
          },
          {
            tone: "villain",
            label: "Offer to return the seal to its maker",
            prompt: "“I’ll return that seal to whoever made it. With interest.”",
            reply: "*Her nails click on the arm of the throne.* “Do. And tell them the Chi blood thanks them for the warning.”",
            thought: "Heaven wanted a pet. It has made an enemy, and handed her an ally.",
          },
        ],
      },
      {
        title: "Up to His Knees",
        sight: "The leash snapping strand by strand, the red twisting toward your colour",
        scene:
          "*Chu Tianming comes back to the Gorge with peach blossoms in his hair, an Alliance matchmaker at his elbow, and a betrothal writ sealed in gold. He has chosen his stage well: court day, the six rim sects’ envoys on the steps, Captain Hong’s guards at the rail.*\n\n*The rule of the Crimson Steam Throne is old and simple. Petitioners wade in to their knees. The fated hero, in his best silk, wades in to his knees.*\n\n“Lady Chi.” *His smile still holds a little of Heaven.* “The mutiny was a sign. Your guards felt what the Script wrote: you and I, in this spring. I’ve come to set things right.”\n\n*Chi Lian lets him finish. Then she rises, steam sliding from her shoulders, and takes the writ from the matchmaker’s hands.*\n\n“Fated.” *She reads it aloud to the six envoys, every word.* “To be tamed. To be cherished. To bear his heirs.” *She drops it in the spring.* “Three hundred years, darling, and no one has ever told me what I’m fated for. I choose. That is the whole of the Chi blood.”\n\n*She wades past him and sits on the rim beside you, where you have been quietly drinking her wine.*\n\n*You offer the young master a towel. Somewhere between the sinking writ and the towel, his certainty breaks.*",
        options: [
          {
            tone: "noble",
            label: "Tell Chu Tianming to go home warm",
            prompt: "“Take the towel, young master, and go home warm. The Gorge has chosen.”",
            reply: "*Chi Lian watches him wade out, soaked to the thigh and silent.* “You’re far too kind to him, boy.” *She leans into your shoulder.* “I love how much worse that makes it.”",
            thought: "Kindness, in front of six sects. Worse than any slap. I’m keeping this man.",
          },
          {
            tone: "charm",
            label: "Offer her the towel instead",
            prompt: "“Your feet must be cold. The towel’s yours, if he doesn’t want it.”",
            reply: "*She laughs, loud enough to carry to the rim.* “Cold? Boy, I’m burning.” *She hooks her ankle round yours, for the envoys’ benefit.*",
            thought: "He offered me the towel in front of the fated hero. I chose right. I always choose right.",
          },
          {
            tone: "villain",
            label: "Thank the matchmaker for a memorable court",
            prompt: "“Thank you, Matchmaker. The six sects will talk about this court day for a century.”",
            reply: "*Chi Lian’s smile is pure, wicked delight.* “Two centuries. I’ll see to it.” *To Captain Hong:* “Write it in the court annals. In red.”",
            thought: "The Alliance sent a writ. My laundresses will fish it out with the petals.",
          },
        ],
      },
      {
        title: "She Looks at the Sky",
        sight: "Violet, running along a ribbon from her wrist to yours, tied by her own hand",
        scene:
          "*The court has gone. The ribbon is still on your wrist where she tied it before them all: crimson silk, knotted with her teeth, the oath of the Gorge sworn from her own throne.*\n\n*Night comes down red. Over the valley the Crimson Eclipse scar glows, the wound her grandmother tore in the sky, the one no child in the Gorge may point at. Chi Lian has not looked at it in three hundred years.*\n\n“Tell me what you see, boy.” *She doesn’t mean the sky.*\n\n*You look. The leash is gone. The red that Heaven spun for her, peach-scented and pulling toward a stranger, has burned away to nothing, and what runs from her heart now is violet, the colour of a thread no Script holds. It lies along the ribbon, from her wrist to yours, as if it had been tied there on purpose.*\n\n*You tell her. Violet. Like yours.*\n\n*Steam lifts off her shoulders into the cold. Then, slowly, for the first time in her life, Chi Lian tips back her head and looks straight up at the scar.*\n\n“There, Grandmother.” *Her voice is rough.* “I didn’t chase you, and I didn’t leave. I chose.” *Her hand finds yours in the steam.* “Stay tonight. Just stay. I want to watch the sky with someone who isn’t afraid of it.”",
        options: [
          {
            tone: "noble",
            label: "Stay, and watch the sky with her",
            prompt: "“I’ll stay. As long as you want to look.”",
            reply: "*She rests her head on your shoulder.* “Then don’t blink, boy. I mean to win this one too.”",
            thought: "Three hundred years I looked away. One night beside him, and the sky is only a sky.",
          },
          {
            tone: "charm",
            label: "Tell her the ribbon suits you",
            prompt: "“The ribbon suits me. I may never take it off.”",
            reply: "*She tugs it, slowly, until you lean in.* “You won’t. I tied it, so only I can untie it.” *A smile against your jaw.* “I haven’t decided when.”",
            thought: "His wrist is mine by a ribbon. My thread is mine by choice. Fair trade.",
          },
          {
            tone: "intimate",
            label: "Kiss her under the scar",
            prompt: "“Then let your grandmother watch this.”",
            reply: "*She takes your face in both wet hands and kisses you, slow and fierce, under the red sky.* “Let her,” *she breathes.* “Let her see a Chi woman who stays.”",
            thought: "The scar watched. I didn’t care. For the first time in my life, I didn’t care.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Gu Qingcheng */
  {
    companionId: "qingcheng",
    start: "grey",
    role: "the Tribunal’s copyist, a hand to be Corrected when spent",
    sight: "Grey, a clerk’s thread, with one small black knot where her name meets the Tribunal",
    rumour: "“The Tribunal calls him an anomaly to be corrected. Anomalies are where the money is. Let’s see what he costs.”",
    steps: [
      {
        title: "A Letter Returned Unread",
        sight: "Grey still, but the black knot loosens a little whenever she looks at you",
        scene:
          "*In the Phoenix Pavilion’s trade, a letter is never just a letter. Gu Qingcheng knows the Tribunal’s file on you by heart: the anomaly is ruthless, the anomaly gathers leverage, the anomaly will use her past against her within the season.*\n\n*So when your Shadow Hall stops a courier of the Empress’s, carrying a letter in Hua Qing’s own hand addressed to her, Qingcheng sits in her lantern wing and waits for the price.*\n\n*It arrives on a tray with her morning tea. The letter. Its seal unbroken.*\n\n*She turns it over twice, then comes to find you, and lays it on your desk like a contract she cannot parse.*\n\n“You could have read this, Sect Master. You could have sold it back to me, or to her, or held it over my head for a year.” *Her voice is ledger-flat.* “That is what the Tribunal’s file says you would do. It is what I would have done.”\n\n*She taps the seal.* “Nobody returns leverage unread. It isn’t generosity, it’s bad accounting.” *Her eyes narrow, more curious than she would like.* “So either the file is wrong, or you deal in a currency I haven’t learned to price.”",
        options: [
          {
            tone: "noble",
            label: "Tell her her letters are her own",
            prompt: "“Your letters are yours, Lady Gu. That isn’t a price. It’s a rule.”",
            reply: "*She is quiet a moment.* “A rule.” *She slides the letter into her sleeve, still sealed.* “I haven’t lived under a rule I liked in eighteen years.”",
            thought: "He kept a rule that cost him something. I shall need a new column for that.",
          },
          {
            tone: "charm",
            label: "Call it an advance, repaid in conversation",
            prompt: "“Call it an advance. I’ll collect the interest in conversation.”",
            reply: "*Her mouth curves.* “Conversation compounds, Sect Master. You may find it expensive.”",
            thought: "He prices himself in my time. Flattering. Very bad business, for me.",
          },
          {
            tone: "villain",
            label: "Say the file is right about leverage, wrong on its use",
            prompt: "“The file is right that I collect leverage. It’s wrong about whom I use it on.”",
            reply: "*Her eyes sharpen.* “Then show me the list one day.” *A pause.* “I should like to know I’m not on it.”",
            thought: "He keeps a list, and I am not on it. I have never stood on the safe side of anyone’s ledger.",
          },
        ],
      },
      {
        title: "Three Words",
        sight: "Grey, and the black knot drawn tight around her name",
        scene:
          "*Qingcheng audits everything, so she finds it: a Tribunal letter in your Shadow Hall’s files, dated the week she arrived, sealed in Cardinal Yin’s grey wax.*\n\n*The terms are generous. Return the Phoenix Matriarch and her stolen ledgers, and Cloudpeak’s name will be struck from the Tribunal’s list of Corrections. One woman for a whole sect’s safety. Any ruler in the Nine Provinces would have signed by noon.*\n\n*She takes it to the red-bound ledger, and finds the other half of the bargain in the Tribunal’s own cipher, an entry she had never reached: ‘Gu, concubine-designate. Hand for the ledgers. On retrieval: Correct.’*\n\n*Pinned to the letter is your answer, in a clerk’s copy. Three words.*\n\n‘Not for sale.’\n\n*She brings you both pages and sets them down side by side, very precisely.*\n\n“You never told me, my lord.” *Her voice is perfectly even. Her hands are not.* “You let me sit at your table for months, free to sell you to anyone, and never once mentioned that I was the price of your safety.”\n\n*You tell her that a woman who stays because she owes you is a debtor, not an ally.*\n\n“The Empress traded me for ten years of peace.” *She looks at the three words.* “You were offered ten thousand years of it, and you wouldn’t.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she was never on the table",
            prompt: "“You were never on the table, Qingcheng. The letter just didn’t know it.”",
            reply: "*She closes her eyes for a breath.* “Never on the table.” *When she opens them the ledger voice is gone.* “Eighteen years I have been on every table in the Nine Provinces.”",
            thought: "Not for sale. Three words, and he wrote them before he knew me.",
          },
          {
            tone: "charm",
            label: "Admit you’ve overpaid again",
            prompt: "“I overpaid again, didn’t I? It’s becoming a habit.”",
            reply: "*A laugh breaks out of her, unsteady.* “Ruinously, my lord.” *She folds your answer into her sleeve, over her heart.* “I’m keeping the receipt.”",
            thought: "He turned down a sect’s safety and calls it a poor bargain. I will spend my life making it a good one.",
          },
          {
            tone: "villain",
            label: "Offer to answer Cardinal Yin together",
            prompt: "“Cardinal Yin is still waiting for a proper reply. Shall we write it together?”",
            reply: "*Her smile turns slow and dangerous.* “In my hand, my lord. He’ll recognise it.” *She reaches for a brush.* “I’ll make it itemised.”",
            thought: "The Tribunal priced my life in a margin. I shall price theirs in full.",
          },
        ],
      },
      {
        title: "The Lot Withdrawn",
        sight: "The knot pulled loose, the grey thread twisting toward your colour",
        scene:
          "*The Phoenix Pavilion holds its Lantern Auction once a season: every broker in the Jade Metropolis, the Empress’s buyers in one gallery, the Tribunal’s in the other, and Gu Qingcheng at the lectern selling the Nine Provinces by the ounce. She has never in her life refused a fair bid.*\n\n*Tonight a Tribunal clerk rises before the last lot is called.* “A private lot, Matriarch. Everything your house knows of Cloudpeak.” *He names a sum that sets both galleries murmuring, then adds, softly,* “And a certain entry in our ledgers, struck through. Your own.”\n\n*Every lantern in the hall seems to lean toward her. Her life, for a ledger. It is the best price anyone has ever offered her.*\n\n*Qingcheng closes her catalogue.*\n\n“Not for sale.” *She says it clearly enough for both galleries.* “Nor is anything of his, at any price, while this house stands. From tonight the Phoenix Pavilion no longer sells to the Tribunal, or to the Empress.” *She smiles at the clerk, courteous and lethal.* “Keep my entry. I am making my own arrangements.”\n\n*She steps down, crosses the floor before every broker in the city, and takes the seat beside you in the front row, the one that has always been kept empty.*\n\n“There,” *she murmurs.* “Now the whole market knows whose side I’m on.”",
        options: [
          {
            tone: "noble",
            label: "Say she just closed her two richest accounts",
            prompt: "“You just closed your two richest accounts, in public.”",
            reply: "“Two accounts closed. One opened.” *She lays her hand over yours on the armrest.* “I’ve done the arithmetic, my lord. I’m well ahead.”",
            thought: "Eighteen years of hedging, and one sentence ended it. I should have said it years ago.",
          },
          {
            tone: "charm",
            label: "Offer to place a bid of your own",
            prompt: "“If anything here is still for sale, I’d like to place a bid.”",
            reply: "*Her eyes glint.* “Out of order, my lord. That lot was withdrawn.” *Softly:* “It’s yours for nothing. Don’t tell the market.”",
            thought: "The first thing I have ever given away, in front of every broker in the city. Ruinous. Wonderful.",
          },
          {
            tone: "intimate",
            label: "Kiss her wrist before both galleries",
            prompt: "“Then let both galleries see the terms.”",
            reply: "*She turns her hand over as your lips touch her wrist, in full view of the Empress’s buyers and the Tribunal’s.* “Signed and witnessed,” *she breathes.*",
            thought: "Two galleries watched him kiss my wrist. Both will report it by dawn. Let them.",
          },
        ],
      },
      {
        title: "A Page Nobody Has Priced",
        sight: "Violet, the black knot gone, no margin anywhere to write on",
        scene:
          "*The ledgers are ash now, every page memorised and burned, the contract between you signed in their smoke. For the first night since she was sixteen, Gu Qingcheng has no accounts on her desk.*\n\n*She finds she doesn’t know what to do with her hands. So she pours amber wine over her fingertips and holds them out across the table, as always.*\n\n*You catch the drop, as always. She doesn’t pour again.*\n\n“My lord.” *Her voice is careful.* “Tell me what you see. Not what it’s worth. What it is.”\n\n*You look. The grey of a clerk’s thread is gone, and the black knot the Tribunal tied where her name met its ledger has come undone, the way a debt dissolves when the book that held it burns. What runs from her now is violet: a thread no Script has written in, with no margin anywhere to write on.*\n\n*You tell her.*\n\n“Violet.” *She tries the word the way she tries a vintage.* “Not on any price list in the Nine Provinces.”\n\n*She rises, comes round the table, and loosens your sash by a single fold. Then she stops, her fingers resting there, breathing slowly.* “Not tonight.” *A small, crooked smile.* “The first night is a contract of its own, my lord. I mean to write it fresh, on a page nobody has ever priced.”",
        options: [
          {
            tone: "noble",
            label: "Tell her you’ll wait for the page",
            prompt: "“Write it whenever you like. I’ll wait for the page.”",
            reply: "*She rests her forehead against yours.* “I know you will. That’s what makes it worth writing.”",
            thought: "He will wait. Nobody has ever waited for me. They bid, or they took.",
          },
          {
            tone: "charm",
            label: "Ask to see a draft of the terms",
            prompt: "“May I at least see a draft of the terms?”",
            reply: "*She laughs softly against your cheek.* “Clause one runs to three pages, my lord. Clause two is illustrated.”",
            thought: "I have never teased a man and meant every word. The first draft starts tonight.",
          },
          {
            tone: "intimate",
            label: "Hold her hand where it rests on your sash",
            prompt: "“Then leave your hand there, and let me hold it.”",
            reply: "*Her fingers stay at your sash, yours over them.* “Unfair,” *she breathes.* “You’ve made waiting expensive.”",
            thought: "Unpriced. I have never owned anything that couldn’t be sold. Now I am one.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Zhao Linyu */
  {
    companionId: "zhaolinyu",
    start: "red",
    role: "Fang Yi",
    sight: "Red, knotted three times round her abacus and pulled toward Fang Yi’s gold",
    rumour: "“The demon of Cloudpeak buys great houses to gut them. Let’s see what he bids for mine.”",
    steps: [
      {
        title: "Tears, Prevented",
        sight: "Red still, but one knot has slipped loose from the beads",
        scene:
          "*Zhao Linyu audits every deal she makes, including the ones she makes with demons. So the morning after Lot Thirty-Seven, she goes through your side of the books line by line.*\n\n*It doesn’t balance.*\n\n*The real seal, ancient and priceless, is still in her sleeve: you never asked for it. Your share of the forgery’s profit is nothing. And there is one payment she never authorised: a year’s wages to old Master Qiu, her senior appraiser, the man the Script would have had weeping in front of the whole hall when the ‘trash young master’ saw what he had missed.*\n\n*The note on the payment, in your hand: ‘For the tears he won’t have to cry.’*\n\n*She finds you in her counting room and sets the ledger down hard.*\n\n“Explain this line.” *A click of the abacus.* “The Metropolis says you buy great houses to gut them, Sovereign. A demon’s books have entries like ‘bribes’ and ‘debts called in’. Not ‘tears, prevented, one old man’.” *She frowns at the figure.* “You paid for something that never happened, to a man who will never know why.”\n\n*For once she doesn’t say ‘Noted.’ She only looks at you, the way she looks at a lot she can’t appraise.*",
        options: [
          {
            tone: "noble",
            label: "Say an old man’s dignity came cheap",
            prompt: "“His dignity was worth more than that. I got it cheap.”",
            reply: "*The abacus stays silent.* “You did.” *Quietly:* “My father would have paid it too. Once.”",
            thought: "Paid for tears that never fell. There is no column for that. I’ll have to rule one.",
          },
          {
            tone: "charm",
            label: "Invite her to invoice you for the shock",
            prompt: "“Invoice me for the shock. I’ll pay promptly.”",
            reply: "*Her mouth twitches.* “Shock is billed by the hour, Sovereign. You’ve been shocking me since breakfast.”",
            thought: "Billing him for my own confusion. Clever. Useless. He’d pay.",
          },
          {
            tone: "villain",
            label: "Call a grateful appraiser a fine investment",
            prompt: "“A grateful appraiser is the best investment in any vault.”",
            reply: "*She narrows her eyes.* “Plausible. Profitable.” *A click.* “And not why you did it. I know a cover story when I read one.”",
            thought: "He gave me a reason I’d accept, then let me see it wasn’t the reason. Cruel or kind. I’m leaning kind.",
          },
        ],
      },
      {
        title: "The First Course",
        sight: "Red, knotted hard, and one old knot that ends at her father’s name",
        scene:
          "*Fang Yi leaves the Moon-Pearl Auction red to the ears, with a cracked inkstone and a receipt. At the door he turns on the laughing hall, and the Script gives him one last proud line.*\n\n“Laugh. Ten years ago I bought a jade at this house’s clearance sale for three coppers. It made me.” *His eyes find Linyu’s box.* “Heaven doesn’t forget its own.”\n\n*Linyu does not move until the doors close. Then she opens the Ledger of Impossible Luck to her father’s page and runs a finger down the clearance sale, item by item, until it stops.*\n\n*‘One jade pendant, green, flawed. Three coppers. Buyer: a beggar boy.’*\n\n*Her father hanged himself the following spring.*\n\n“He was the first course.” *Her voice is very level.* “Father was the first course, and I’m the second. The Script wrote me pouring the Vault into that boy until I’m as empty as he was.” *She turns to you.* “You read it on the first day. You could have let it run, let him grow fat on my house, and taken the whole harvest at the end. Any clever villain would.”\n\n*You tell her you don’t fatten anyone on a dead man’s daughter.*\n\n*She stops counting. Her sentences get very short.* “...Thank you. I mean it. Put it in no ledger.”",
        options: [
          {
            tone: "noble",
            label: "Promise her father’s debt will be collected",
            prompt: "“Your father’s debt will be collected. And not by you alone.”",
            reply: "*She closes the ledger on one finger, keeping the place.* “Not alone.” *A breath.* “Noted. Underlined.”",
            thought: "Ten years I carried that page by myself. He just picked up the other end.",
          },
          {
            tone: "charm",
            label: "Pretend you missed the first one",
            prompt: "“Say it twice. I’ll pretend I didn’t hear the first one.”",
            reply: "*A startled, wet laugh.* “Liar.” *She clicks one bead, then another.* “Thank you. There. Twice. Interest paid.”",
            thought: "He made me laugh on my father’s page. Father’s ledgers never once made me laugh.",
          },
          {
            tone: "villain",
            label: "Offer to buy the jade back at three coppers",
            prompt: "“I’ll buy that jade back from him. For three coppers.”",
            reply: "*Her eyes go bright and hard.* “Three coppers.” *A slow, gilded smile.* “Make him take two. I want to see his face.”",
            thought: "The first course comes back to the table. It will be on Father’s shrine by spring.",
          },
        ],
      },
      {
        title: "Appraised Value: Nothing",
        sight: "The knots slipping off the beads, the red twisting toward your colour",
        scene:
          "*Quarter day at the Merchants’ Guild: every creditor who tried to break the Golden Vault last month, settling up now with forced smiles. Fang Yi chooses this hall, and these witnesses, to come and claim her.*\n\n*He bows deeply, gold flickering in his eyes, a betrothal contract held out in both hands.* “Miss Zhao. My heavenly eye has seen it: you and I, written together. Your house was always meant to be my foundation.” *His voice rings to the rafters.* “Sign, and I’ll forgive the inkstone. Heaven wants this.”\n\n*Bai Zhan shifts his spear. Linyu stops him with two fingers, and takes the contract.*\n\n*She reads it the way she reads every lot: slowly, aloud, for the room.* “Assets: one heavenly eye, borrowed. Liabilities: one inkstone, one run on my vault, one father.” *Click.* “Appraised value: nothing.” *She hands it back.* “The Golden Vault stands with Cloudpeak, young master. So do I, by my own choice. I don’t sign anything Heaven drafted.”\n\n*The hall laughs. Fang Yi’s certainty cracks down the middle. He turns to go, and the guild steward coughs: his tab from last season is still unpaid.*\n\n*You settle it from your sleeve without a word.*\n\n“There,” *Linyu tells Fang Yi sweetly.* “Now you owe him instead of me.”",
        options: [
          {
            tone: "noble",
            label: "Tell Fang Yi to leave with his head high",
            prompt: "“Go home, young master. Keep your head high. That much is free.”",
            reply: "*Linyu watches him go, her hand slipping into yours under the table.* “You’re generous to bankrupts.” *Softer:* “It’s one of your better qualities.”",
            thought: "Free. The one thing in the hall Fang Yi could still afford, and he handed it over.",
          },
          {
            tone: "charm",
            label: "Ask what she’d appraise you at",
            prompt: "“And what would you appraise me at?”",
            reply: "*She doesn’t look at you, and her ears go pink in front of the whole guild.* “Not on the market,” *she says crisply.* “Next question.”",
            thought: "Not for sale. I said it about a man. Out loud. In the Merchants’ Guild.",
          },
          {
            tone: "intimate",
            label: "Give the guild something for its minutes",
            prompt: "“Let’s give the guild something to enter in the minutes.”",
            reply: "*She takes your collar and kisses you, brisk and thorough, before every creditor in the Metropolis.* “Itemised,” *she says against your mouth.* “Instalment, publicly witnessed.”",
            thought: "Kissed him in the Merchants’ Guild. Father would have fainted. Twice.",
          },
        ],
      },
      {
        title: "The Abacus on the Shelf",
        sight: "Violet, slid free of the abacus, owing nothing to anyone",
        scene:
          "*Her father’s page is closed now, struck through in red: ‘Debt collected.’ The Golden Vault is Cloudpeak’s treasury. Late at night, in her counting room, Zhao Linyu has run out of sums.*\n\n*She sits with the ledger shut and the golden abacus in her lap, turning one bead back and forth without counting.*\n\n“Tell me what it looks like.” *She doesn’t say what.* “The thread. You look at it every time you walk in here. Don’t pretend.”\n\n*You look. For as long as you have known her, the red has been knotted three times round that abacus: Fang Yi’s knots, pulling her toward a man who would have spent her to the last coin. Tonight the knots are gone. The thread slides free of the beads like silk off a spindle, and as it slides the red bleeds out of it. What is left is violet. Yours. The colour of a thread no Script can bill.*\n\n*You tell her. She listens without a single click.*\n\n“Owing nothing.” *Short sentences now.* “I’ve never owed nothing. Not since nineteen.”\n\n*She sets the abacus on the shelf, out of reach, and leans into you.* “A night is ruinous. I told you that once.” *Her fingers curl in your sleeve.* “Not tonight. Soon. When I can afford it properly.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she was never a debt",
            prompt: "“You were never a debt, Linyu. Only someone who kept paying other people’s.”",
            reply: "*She is quiet.* “...Noted.” *Then, very small:* “No. Not noted. Kept.”",
            thought: "Never a debt. I’m writing that down somewhere no one will ever find it.",
          },
          {
            tone: "charm",
            label: "Ask what interest ‘soon’ accrues",
            prompt: "“And what interest does ‘soon’ accrue?”",
            reply: "*A laugh, half a sob.* “Compound. Nightly.” *She taps your jaw with one finger, no bead in it.* “Don’t you dare be in a hurry.”",
            thought: "Interest without the abacus. I’m learning to count on my fingers. On his jaw.",
          },
          {
            tone: "intimate",
            label: "Hold her until the lamp burns down",
            prompt: "“Then stay here with me until the lamp burns down.”",
            reply: "*She pulls your arm round her and settles in, gold-stitched sleeves and all.* “Lamp oil’s expensive.” *A pause.* “Let it burn.”",
            thought: "Wasted a whole lamp doing nothing with him. Best spend of the year.",
          },
        ],
      },
    ],
  },
];
