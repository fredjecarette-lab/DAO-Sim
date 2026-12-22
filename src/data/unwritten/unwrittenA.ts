// Unwritten arcs A: the first gate companions of Cloudpeak and Azure Mist (linyue, sutang, qingxue, waner, luchen).
// Each step plays after the tale chapter and bond scene named in types.ts / game/unwritten.ts and echoes them:
// Lin Yue (packA linyue_b1..b4, m1..m3), Su Tang (sutang_b1..b4), Su Qingxue (qingxue_b1..b4), Ye Wan'er
// (waner_b1..b4), Lu Chen (luchen_b1..b4). Lin Feng's own fate (released, harvested, left to grow) belongs to
// chapter 2, so every scene that meets him after it reads true on all three: “whatever the wet grass left of him”.
import type { UnwrittenArc } from "./types";

export const UNWRITTEN_A: UnwrittenArc[] = [
  // =====================================================================================
  // LIN YUE: red thread with a black knot, the Script's grief for Lin Feng
  // =====================================================================================
  {
    companionId: "linyue",
    start: "red",
    role: "the Script’s grief for Lin Feng",
    sight: "Red, running to Lin Feng’s gold, with a black knot tied hard near her wrist",
    rumour: "“Brother says the ghost of Cloudpeak eats the luck of anyone who climbs his stair.”",
    steps: [
      {
        title: "A Lantern for a Hostage",
        sight: "Red still, but the black knot has slipped a finger’s width",
        scene:
          "*Past the second watch, a small figure creeps down the gate stair with a bundle on her back and a letter crushed in her fist. Lin Yue stops dead when she sees you sitting on the broken stone lion, as if you had been waiting. You had.*\n\n“Brother wrote.” *She holds up the letter. The hand is cramped and old, not his.* “He says you keep me as a hostage against him. That the beam and the well were your doing, so I’d think I needed you. He says hostages are never allowed to leave.”\n\n*You hand her the lantern from beside you, already lit, and an oiled umbrella.*\n\n*You tell her the third step from the bottom is loose; take the left side. If the ford floods, the ferryman owes you a favour. Then you open the gate for her yourself. It is never barred to her. Not tonight, not ever.*\n\n*She stands in the gateway a long while, the lantern trembling.*\n\n“Hostages don’t get lanterns,” *she says at last, very quietly.* “Or umbrellas. Or the name of the ferryman.” *She looks at the letter, then at you.* “Why does my own brother’s letter sound less like him than you do?”\n\n*She does not take the third step. She climbs back up and sits beside you on the cold stone, bundle in her lap, until the lantern burns low.*",
        options: [
          {
            tone: "noble",
            label: "Tell her the choice was always hers",
            prompt: "“You were never mine to keep, Lin Yue. Whether you stay is yours to decide, tonight and every night.”",
            reply: "“That’s the strangest thing anyone has ever said to me.” *She hugs her bundle.* “Everyone else decided where I belonged before I could walk.”",
            thought: "He opened the gate himself. Nobody who wants to keep you opens the gate.",
          },
          {
            tone: "charm",
            label: "Ask whether the ghost passes inspection",
            prompt: "“So. Does the ghost of Cloudpeak look like he eats luck?”",
            reply: "*A wet little laugh escapes her.* “He looks like a man who sits on cold stone at midnight to hand a girl an umbrella. That’s a very poor ghost, Senior Brother.”",
            thought: "If he is a ghost, he is the first one who ever kept watch over me.",
          },
          {
            tone: "villain",
            label: "Tell her her brother never wrote that letter",
            prompt: "“Your brother didn’t write that. Something old is holding his brush, and it would like you within reach.”",
            reply: "*She goes pale and folds the letter very small.* “I knew from the first line. I didn’t want to.” *She tucks it into her sleeve instead of the fire.* “I’m keeping it. As evidence.”",
            thought: "Something wants me close to Brother, and the one person who told me so handed me a lantern to leave by.",
          },
        ],
      },
      {
        title: "Ashes Under the Floor",
        sight: "Red to Lin Feng’s gold, the black knot pulled tight again, and scorched",
        scene:
          "*Lin Yue is moving her sickroom bed to make room for forty jars when a floorboard lifts under her heel. Beneath it, laid in a neat row, are talismans: nine of them, every one burnt black from the inside.*\n\n*She brings them to you on a tray, like instruments after surgery.*\n\n“The beam. The well. The fever in my second week. The snake in the lotus bed.” *She sets them down one by one.* “Each of these burned on a night something almost happened to me. And your meridians have been strained for a month. I felt it in your pulse. I thought you were overworking.” *Her voice shakes.* “You were. Weren’t you?”\n\n*You tell her plainly. There is a night written for her. Her brother is meant to hold her while she dies, and the grief is meant to wake his blood. Everything since the gate has been Heaven trying to keep that appointment.*\n\n*She sits down hard on the edge of the bed.*\n\n“So my dying was always for him.” *Her hands curl in her lap.* “You could have sent me home. Let it happen somewhere else. Heaven would have left your mountain alone.” *She looks up.* “Why didn’t you?”\n\n*You take a tenth talisman from your sleeve, still blank, and lay it on the tray beside the others.*",
        options: [
          {
            tone: "noble",
            label: "Tell her you don’t pay Heaven in sisters",
            prompt: "“Because Heaven sends its bills to the wrong people. I don’t pay them in other people’s sisters.”",
            reply: "“Other people’s sisters.” *She turns a burnt talisman over in her fingers.* “Brother never once said I was worth more than a bill.”",
            thought: "Nine nights he burned for me and never said a word. I’m going to brew him a tonic so bitter he has to complain.",
          },
          {
            tone: "intimate",
            label: "Give her the blank talisman to keep",
            prompt: "“Keep the blank one under your pillow. If it ever burns, I’ll be at your door before the smoke clears.”",
            reply: "*She clutches it to her chest.* “That’s a very unprofessional thing to say to a patient.” *Softer:* “Say it again anyway.”",
            thought: "He keeps saying things like that, as if I’m worth the smoke.",
          },
          {
            tone: "villain",
            label: "Tell her disappointing Heaven is a hobby",
            prompt: "“Because Heaven wants it, and I make a habit of disappointing Heaven. You’re the best way I’ve found.”",
            reply: "*A startled laugh breaks through her tears.* “I’m a habit?” *She wipes her eyes on her sleeve.* “Fine. Then I’ll be a very expensive one.”",
            thought: "He says it like a feud. It’s the kindest feud anyone has ever fought on my behalf.",
          },
        ],
      },
      {
        title: "Not Your Anchor",
        sight: "The black knot cut through; the red frays loose of Lin Feng’s gold and drifts toward yours",
        scene:
          "*Three days after the lightning, Lin Feng comes up the mountain. Whatever the wet grass left of him, Heaven has lent him one more morning of a hero’s certainty: two Lin clan elders at his back, half the outer court gathering to stare, his voice pitched to carry.*\n\n“Little Yue. Come home.” *He holds out his hand.* “That bolt was a warning. Your place was always at my side. The elders have seen it. I have seen it.”\n\n*Lin Yue walks down to him with her sleeves still tied back from the sickroom. She takes his outstretched hand, turns it over, and lays two fingers on his wrist.*\n\n“Your pulse is racing, Brother.” *She lets go.* “Senior Brother’s didn’t, when he stood under that bolt for me. I felt it afterwards. Slow as a winter river.” *Her voice never rises.* “I saw you in the crowd at the lotus rites. You weren’t running. You were waiting.”\n\n*The elders look at Lin Feng. Lin Feng looks at you, sitting on the hall steps with a cup of her terrible tonic, and finds nothing there to strike.*\n\n“I’m not your anchor,” *Lin Yue says.* “I’ll come to Azure Mist when I have something to tell you. I won’t be carried there.”\n\n*She climbs back up the steps and sits down beside you, close enough that everyone can see.*",
        options: [
          {
            tone: "noble",
            label: "Offer Lin Feng a cup before he goes",
            prompt: "“It’s a long road down, Lin Feng. Have a cup of your sister’s tonic first. It does wonders for the meridians.”",
            reply: "*Lin Yue covers her mouth as her brother refuses the cup and walks away very straight.* “He always spat it out.” *A small breath.* “Thank you for offering, though.”",
            thought: "He offered Brother my tonic in front of the elders. It was kind, and it was devastating, and I think he knew both.",
          },
          {
            tone: "intimate",
            label: "Take her hand where everyone can see",
            prompt: "“Stay where you’ve chosen to sit, Lin Yue. I’m not letting go of this hand in front of anyone.”",
            reply: "*Her fingers lace through yours, firm.* “Good. Let them look.” *She is scarlet to the ears and does not look away once.*",
            thought: "I always hid behind someone. Today I sat beside someone, which is entirely different.",
          },
          {
            tone: "villain",
            label: "Tell Lin Feng his elders read the wrong page",
            prompt: "“Your elders read the wrong page, Lin Feng. This one ends with her alive. Go home and tell them.”",
            reply: "*She watches her brother’s jaw work and find no answer.* “He’s never been told no in front of people.” *A small, guilty, delighted breath.* “I think it was good for him.”",
            thought: "I should feel sorry for him. I’ll feel sorry for him tomorrow. Today I feel tall.",
          },
        ],
      },
      {
        title: "The Diagnosis Can Wait",
        sight: "Violet, from her wrist to yours, with no knot anywhere",
        scene:
          "*Lin Yue comes home from Azure Mist in the rain, mud to the knees, and walks straight past the gate kitchen to the herb terrace where you are waiting. She has said what she went to say. It is in her shoulders.*\n\n“He listened,” *she says.* “Mostly. Fairy Yun Xi made him.” *She sits on the terrace wall, shaking water from her sleeves.* “I told him I was Lin Yue of Cloudpeak. He didn’t know what to do with that. Neither did I, until I heard myself say it.”\n\n*Through your Fate Sight, as she speaks, the last scrap of the black knot slides off her thread like an old bandage, and the red beneath it deepens into a colour that was never in any Script, from her wrist to yours, without a knot anywhere.*\n\n*She sees your face change.* “It moved. Didn’t it? Don’t tell me the ending. I asked you that already.”\n\n*You tell her only that it is no longer knotted, and no longer red. That it has turned a colour the Script has no word for.*\n\n“Then don’t tell me which.” *She takes your hand and holds it to her wet cheek.* “Tell me after the night I was meant to die. I want to have earned the diagnosis.”\n\n*At your door she lingers, her hair ribbon twisting in her fingers, then laughs at herself and steps back.* “Not tonight. That night.”",
        options: [
          {
            tone: "noble",
            label: "Promise to keep it until she asks",
            prompt: "“Then I’ll keep it until you ask. Not a day sooner, not a day later.”",
            reply: "“Good. A healer should never be told early.” *A very small smile.* “It ruins the bedside manner.”",
            thought: "He’ll keep it for me, like a jar on a high shelf. I already know I’ll like what’s inside.",
          },
          {
            tone: "charm",
            label: "Tell her only that the colour suits her",
            prompt: "“I won’t say which colour. I’ll only say it suits you terribly well.”",
            reply: "*She points a muddy finger at you.* “That’s cheating, Senior Brother. That’s a hint.” *She is laughing, and she does not let go of your hand.*",
            thought: "A colour that suits me. I’m going to guess every flower in the garden and he’ll never say.",
          },
          {
            tone: "intimate",
            label: "Kiss her wrist where the thread is tied",
            prompt: "“Then I’ll mark the place, so you know where to look when the time comes.”",
            reply: "*She watches you press your lips to the inside of her wrist and forgets to breathe.* “That’s not a medical procedure.” *She does not take her hand back.*",
            thought: "Every pulse I take now, I’ll think of this. Shen Lian will notice. I don’t care.",
          },
        ],
      },
    ],
  },

  // =====================================================================================
  // SU TANG: grey thread, nobody's name in the Script
  // =====================================================================================
  {
    companionId: "sutang",
    start: "grey",
    role: "a nameless maid in the Script’s margins",
    sight: "Plain grey and unnamed, the colour the Script gives to furniture",
    rumour: "“Every teahouse says the new master of Cloudpeak eats luck, and smiles like a temple statue while he does it.”",
    steps: [
      {
        title: "The Same Sentence Nine Times",
        sight: "Grey, with one fibre lifting loose like a thread from a hem",
        scene:
          "*Su Tang spreads nine scraps of paper across the gate-kitchen counter, one from each teahouse between here and the Qingyun Border Market.*\n\n“Here’s what bothers me. Rumours never match. Someone adds a dead uncle, someone adds a mistress, that’s half the fun.” *She taps the scraps.* “These match. Word for word. ‘The upstart of Cloudpeak smiles like a saint and feeds on the luck of others.’ Nine teahouses, nine tellers, one sentence. As if somebody handed it out.”\n\n*She folds her arms.* “And then there’s you. The porter’s mother took ill; you sent ginseng before he asked. You tip the laundry girl double and tell her not to mention it. She mentioned it. Everyone mentions everything to me.” *Her eyes narrow.* “A villain who feeds on luck doesn’t learn the porter’s mother’s name.”\n\n*You pour her a cup, for once. She stares at it as though it might be evidence.*\n\n“I’ve sold rumours since I was sixteen, Sect Master. I know what a planted one tastes like.” *She sips.* “This one tastes like somebody very old and very boring wrote it down first.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she has better ears than the tellers",
            prompt: "“You’re the first person in the valley to notice the sentence never changes. That says more about your ears than about me.”",
            reply: "“Flattery. Lovely. I’ll take it.” *She sweeps the nine scraps into her apron like coins.* “But I’m keeping these. Something smells.”",
            thought: "He didn’t deny it and he didn’t confirm it. He praised my ears. That’s a man hiding something interesting.",
          },
          {
            tone: "charm",
            label: "Ask the price of the porter’s mother’s name",
            prompt: "“And what does the porter’s mother’s name cost, at your rates?”",
            reply: "*She bursts out laughing.* “That one’s free. Everybody knows it except the villains.” *A sideways look.* “Which is my whole point.”",
            thought: "A villain who haggles over gossip and pays the porter in ginseng. My ledger doesn’t have a column for him.",
          },
          {
            tone: "villain",
            label: "Tell her to find who wrote it down",
            prompt: "“Then find who wrote it. Follow that sentence back to the first mouth that said it.”",
            reply: "*Her eyes light up like a cat’s at a mousehole.* “Oh, that’s a job. That’s a proper job.” *Then, flatter:* “And if the first mouth isn’t a mouth at all?”",
            thought: "He wants me to chase it. Either he’s innocent or he knows I’ll never catch it. Either way I want to know.",
          },
        ],
      },
      {
        title: "A Split Lip on Cue",
        sight: "Grey, pulled taut and knotted where her fist closed on it",
        scene:
          "*A crowded afternoon at the Willow Teahouse in Qingyun. Su Tang is pouring at the back when Xiao He, her old sister from the tea terraces, carries a tray past a drunken young master. He stands. His hand goes up. Through the window a youth with a gold thread is already striding for the door, sword half drawn, speech half formed.*\n\n*You catch the young master’s wrist before it lands. You do not squeeze. You simply hold it until he sits down again.*\n\n*The youth bursts in on nothing: no weeping maid, no brute to humble. He stands in the doorway with his speech unspoken, glares at you, and leaves.*\n\n*By the river afterwards, Su Tang does not chatter.*\n\n“That was staged.” *Flat. Short.* “She’d have had a split lip. He’d have had his rescue. Tomorrow the owner would have sacked her for causing trouble. I’ve seen it a dozen times. I thought it was just how things are.”\n\n*You tell her what she saw. The slap was written for the villain of Cloudpeak; when you sat down to tea instead, Heaven borrowed the nearest drunk. The Script spends grey threads like copper. A girl bleeds so a hero can shine, and it never writes her a tomorrow.*\n\n“So girls like me are small change.” *Her fist closes.* “And you just wouldn’t spend her.”",
        options: [
          {
            tone: "noble",
            label: "Tell her Xiao He starts at the gate kitchen",
            prompt: "“Xiao He starts at the gate kitchen tomorrow, on a proper wage. Nobody on my mountain is small change.”",
            reply: "*Her chin wobbles, then sets.* “A proper wage. Better than mine, I bet.” *A wet laugh.* “Fine. She’s worth it.”",
            thought: "He hired her before I could ask. I was going to ask. I was going to beg, actually.",
          },
          {
            tone: "villain",
            label: "Say the gold-thread boy will remember you",
            prompt: "“That boy with the gold thread will remember my face. Good. Let him climb the mountain and ask where his scene went.”",
            reply: "“Oh, he’ll come.” *A slow, wicked grin returns.* “And I’ll pour his tea and listen to every word. People talk to the maid.”",
            thought: "Let them climb the mountain angry. I’ll be at the kettle with my ears open.",
          },
          {
            tone: "charm",
            label: "Offer her the rest of the afternoon",
            prompt: "“Take the rest of the afternoon. Sit by the river with me. The teahouses can gossip without you for an hour.”",
            reply: "“They can’t, actually. It’s chaos without me.” *She sits anyway, knees drawn up, and leans against your shoulder.* “One hour. Then I’m charging you for it.”",
            thought: "He just sat with me. Nobody sits with the maid. They leave a tip and go.",
          },
        ],
      },
      {
        title: "The Maid Takes a Side",
        sight: "Grey shot through with something brighter, winding toward yours",
        scene:
          "*Gossip hour at the Willow Teahouse, and every buyer Su Tang ever had is in the room: Lin Hao’s errand boy, an Azure Peak steward with a gold-threaded purse, two sect clerks, a ferryman who sells to everyone. The steward slides a pouch of gold across her counter.*\n\n“Everything about Cloudpeak. His habits, his women, his weak hours. Name your price, girl. You always have one.”\n\n*The room goes quiet. They all know her rates.*\n\n*Su Tang climbs onto the counter with the teapot still in her hand.*\n\n“Item one,” *she announces, bright and carrying, the voice from gossip hour.* “That sentence you’ve all been repeating about the ‘upstart of Cloudpeak’? This gentleman’s purse paid for half of it. I have the dates.” *The steward goes the colour of ash.* “Item two: I’m not for sale any more. Not one word. Not one cup.” *She pulls a ribbon from her sleeve, Cloudpeak blue, and ties it in her hair in front of all of them.* “Item three: I pour for him now. Tell your masters.”\n\n*She hops down, pours the steward a cup of lukewarm tea, and walks out with her chin high.*\n\n*You are waiting by the door. She takes your arm as if she has done it all her life.*\n\n“That,” *she whispers, shaking,* “was the most expensive thing I’ve ever given away.”",
        options: [
          {
            tone: "noble",
            label: "Tell her it outweighs everything she sold",
            prompt: "“That was worth more than every secret you ever sold, and you gave it away in front of witnesses.”",
            reply: "“Witnesses are the point, Sect Master.” *She squeezes your arm, still trembling.* “If it isn’t said in a teahouse, it didn’t happen.”",
            thought: "No going back now. Every teahouse in the valley will know whose maid I am by supper. Good.",
          },
          {
            tone: "charm",
            label: "Ask if the lukewarm tea was necessary",
            prompt: "“Lukewarm tea, Su Tang? That was cruel.”",
            reply: "*She giggles, a little wildly.* “It’s the cruellest thing I know how to do. He’ll feel it for weeks.”",
            thought: "He noticed the tea. Of course he noticed the tea. Nobody else in that room did.",
          },
          {
            tone: "villain",
            label: "Say the steward’s masters will hear by night",
            prompt: "“His masters will hear by nightfall that their sentence has an author. Let’s see who blinks first.”",
            reply: "“They’ll blink. They always blink when the maid talks back.” *Her grin is sharp as a paring knife.* “I’ve waited my whole life to watch it from the front.”",
            thought: "I used to sell people. Today I chose one. It feels like standing on solid ground for the first time.",
          },
        ],
      },
      {
        title: "Not for Sale, Not for Telling",
        sight: "Violet, bright as a new ribbon, where the grey used to be",
        scene:
          "*Midnight in the Shadow Intelligence Hall. The Teacup Network’s first reports have come in: forty-one teahouses, nine ferries, the laundry of the Azure Peak Saintess. Su Tang has read every one aloud to you, doing all the voices, and now the stack is finished and she is quiet.*\n\n*She pulls the hall’s new ledger toward her. On its first page is a line for the keeper’s name. She dips the brush, hesitates, and writes in her best hand: Tang, of Cloudpeak. By choice.*\n\n*Through your Fate Sight, as the ink dries, her thread changes. The grey does not fade. It simply stops being grey, as if it had only been waiting for a name the Script would never give it. It is your colour now, and hers.*\n\n*She catches you looking at her wrist.*\n\n“Don’t.” *She holds up a hand.* “Whatever it is, don’t tell me. If I know, I’ll want to sell it, and I’m never selling anything about me again.” *A small, fierce smile.* “That one stays mine.”\n\n*She slips off the stool, hooks your belt with one finger and tugs you two steps toward her little room behind the tea station. Then she sighs, and lets go.*\n\n“Not tonight. Tonight I’m working.” *She rings her little brass bell.* “Gossip hour. Item one: you.”",
        options: [
          {
            tone: "noble",
            label: "Promise it stays hers, at any price",
            prompt: "“Then it stays yours. I won’t tell you, and I won’t tell anyone, not for any price.”",
            reply: "“Not for any price.” *She tests it like a coin between her teeth.* “That’s my line, you know. You stole my line.”",
            thought: "He keeps my secrets better than I ever kept anyone’s. I should be jealous. I’m mostly smug.",
          },
          {
            tone: "charm",
            label: "Protest that item one can’t be you",
            prompt: "“Item one can’t be me. I’m the Sect Master. I’m above gossip.”",
            reply: "*She rings the bell again, louder.* “Nobody is above gossip. Item one: the Sect Master looked at the maid’s wrist like it was a sunrise. Item two: he’s pretending he didn’t.”",
            thought: "He looked at me like I was something new. I am something new. I just wrote it down.",
          },
          {
            tone: "intimate",
            label: "Tell her the door will keep until tomorrow",
            prompt: "“The door will still be there tomorrow, Tang. So will I.”",
            reply: "*She goes scarlet and rings the bell very hard to cover it.* “Tomorrow’s booked. The day after, perhaps. I’ll check the ledger.”",
            thought: "He called me Tang. Just Tang, like the note in the swaddling. As if it were a whole name. Maybe it is.",
          },
        ],
      },
    ],
  },

  // =====================================================================================
  // SU QINGXUE: red thread, Lin Feng's “first love”
  // =====================================================================================
  {
    companionId: "qingxue",
    start: "red",
    role: "Lin Feng",
    sight: "Red, bright as fresh blood, running from her heart to Lin Feng’s gold",
    rumour: "“The Alliance says Cloudpeak’s new master is a demon wearing a scholar’s patience. I came to find the seam.”",
    steps: [
      {
        title: "A Writ That Was Wrong",
        sight: "Red still, but frost has crept a finger’s length along it",
        scene:
          "*Su Qingxue lays her writ of inspection on your desk and unrolls it to the last panel, the one she was told to open after a month.*\n\n“Point one,” *she says.* “Azure Peak’s writ tells me what I will find. It is very precise. ‘Within the month he will strike a junior for insolence. He will seize the herb field of his weaker neighbour. He will take a disciple’s savings as tribute.’” *She sets a finger on each line.* “Point two. A junior broke the Scripture Tower’s jade lamp. You paid for the lamp and gave him the night off for his burns. Your neighbour’s field flooded; you sent him your own seedlings. And the disciple’s savings…” *Her mouth tightens.* “You doubled them, because he is saving for his sister’s dowry.”\n\n*She rolls the writ up again, very slowly.*\n\n“The elders did not write what they feared you might do. They wrote what you would do, as though they had read it somewhere. They were certain.” *Her frost-blue eyes lift to yours.* “Point three. A month of your life, and they were wrong in every particular.”\n\n*Her sword lies across her knees. Her hand is not on it.*\n\n“I do not yet know which of you is lying, Sect Master {surname}. I only know that the writ is.”",
        options: [
          {
            tone: "noble",
            label: "Invite her to keep inspecting",
            prompt: "“Then keep watching, Saintess. The second month will be as dull as the first.”",
            reply: "“I will.” *Her ears colour very faintly.* “I did not say it was dull.”",
            thought: "He invites inspection. Liars do not invite inspection. Point four. I need a second notebook.",
          },
          {
            tone: "charm",
            label: "Ask whether the writ predicted the cat",
            prompt: "“And the cat? Did the writ foresee the cat?”",
            reply: "*She looks at you coldly for a full breath.* “The cat is not relevant to this inspection.” *A pause.* “It sleeps on my sword rack now. That is also not relevant.”",
            thought: "He teases me in the middle of a heresy. Point five: he is not afraid of me. I find I do not mind.",
          },
          {
            tone: "villain",
            label: "Ask who taught her elders to write the future",
            prompt: "“Ask who taught your elders to write the future as if it had already happened, and why they were so sure.”",
            reply: "*Her hand closes on the writ.* “That is not a question a loyal Saintess should ask.” *She stands.* “I am going to ask it anyway.”",
            thought: "He did not defend himself. He pointed past himself, at my own sect. That frightens me more than any confession.",
          },
        ],
      },
      {
        title: "Do Not Intervene",
        sight: "Red, knotted cold just below her heart, the knot heavy as a well-lid",
        scene:
          "*A sealed letter from Azure Peak’s Grand Elder, for the inspector’s eyes alone. Su Qingxue reads it on the Scripture Tower steps, and from the herb terrace you hear frost crack the flagstones under her boots.*\n\n*She brings it to you herself, held at arm’s length like a dead thing.*\n\n“‘Should the Lin girl fall ill or meet misfortune, the inspector is not to intervene. Heaven has foreseen the young master’s grief, and it is necessary to his awakening.’” *She does not read the rest.* “Necessary. Her death, they mean.” *She sets the letter down.* “She is nineteen. She brews salve for my bruises. And my sect has instructed me to stand by and watch her die.”\n\n*You do not pretend to be surprised. You tell her what she has already guessed: the Script needs Lin Yue to die in her brother’s arms, and her elders have read the page and mean to keep it.*\n\n“And you?” *Her voice is very level.* “The beam that never fell. The well that turned sweet again.”\n\n*You tell her about the beam and the well, and nothing about what they cost you. Her elders’ way is cheaper, you say: a sister for a hero. You do not buy heroes at that price.*\n\n*Her hand goes to her sword, and then, slowly, away from it.*",
        options: [
          {
            tone: "noble",
            label: "Ask her to stand guard over Lin Yue with you",
            prompt: "“I could use a second sword at that girl’s door. Will you stand there with me?”",
            reply: "“I will stand there whether you ask or not.” *She folds the letter into her sleeve.* “But I am glad you asked.”",
            thought: "My sect told me to look away. He asked me to look closer. I know which order I am following.",
          },
          {
            tone: "villain",
            label: "Tell her to keep the letter as evidence",
            prompt: "“Keep that letter, Saintess. One day you’ll want to lay it on the Grand Elder’s table.”",
            reply: "*She studies the seal, Azure Peak’s crane in grey wax, for three slow breaths.* “Point one: I will.” *Her voice is ice.* “Point two: he will not enjoy it.”",
            thought: "Evidence. He thinks like a judge. I am beginning to think like one too.",
          },
          {
            tone: "intimate",
            label: "Take the letter from her trembling hand",
            prompt: "“Give it to me. You’ve held it long enough.”",
            reply: "*She lets you take it, and only then notices that her fingers were trembling.* “I was not shaking.” *Quietly:* “Thank you for noticing that I was.”",
            thought: "I have held a sword steady through three ambushes. One letter, and he had to take it from me.",
          },
        ],
      },
      {
        title: "Nine Pieces of a Writ",
        sight: "Red cut clean through; the severed end, rimed with frost, turns toward yours",
        scene:
          "*Lin Feng comes to Cloudpeak’s Martial Arena at noon, while the outer court is drilling, with an Azure Peak elder at his shoulder and a betrothal writ in his hand. Whatever the wet grass left of him, Heaven has dressed it in a hero’s certainty for one more afternoon.*\n\n“Saintess Su.” *He bows, smiling, as if the snow at the lotus rites had never happened.* “The elders have foreseen it. Heaven has written it. When you look at me, you will feel it.” *He holds out the writ.* “Come away from this place. You belong at my side.”\n\n*Every drill stops. Fifty juniors hold their breath.*\n\n*Qingxue looks at him for a long, cold moment.*\n\n“Point one,” *she says.* “I felt a hook in the snow. I cut it.” *Her sword clears its scabbard and the writ comes apart in the air: nine pieces, one for each form, settling on the sand at his feet.* “Point two. I did not need saving then. I do not need claiming now.”\n\n*She sheathes the blade, crosses the arena, and takes her place at your right hand, the sword-hand side, before the whole court.*\n\n“Point three. I choose where I stand. I am saying it once, so listen.”\n\n*You nod pleasantly to Lin Feng and ask whether he would care to stay for lunch.*",
        options: [
          {
            tone: "noble",
            label: "Let Lin Feng leave with his pride",
            prompt: "“The gate opens both ways, Lin Feng. Go home with your pride. That much you may keep.”",
            reply: "*Qingxue watches him go, back very straight.* “You let him keep his pride.” *One breath, measured.* “That was kinder than I would have been. I am not sure I approve.”",
            thought: "He spared the boy in front of everyone. It made Lin Feng smaller than any blade could.",
          },
          {
            tone: "charm",
            label: "Ask whether she might say it twice",
            prompt: "“Only once? I was hoping for a second hearing.”",
            reply: "*Her ears turn scarlet in front of fifty juniors.* “Do not push your luck, Sect Master {surname}.” *She does not move from your side.*",
            thought: "Once before the court. Again, perhaps, when we are alone. I have not decided. I have decided.",
          },
          {
            tone: "villain",
            label: "Have the nine pieces framed in the Tower",
            prompt: "“Someone gather those nine pieces. I’d like them framed in the Scripture Tower, for the next inspector.”",
            reply: "“Framed.” *She very nearly smiles.* “Very well. Hang them beside my writ. Let the next inspector draw his own conclusions.”",
            thought: "He made a trophy of it. I should object. I am going to inspect that frame personally.",
          },
        ],
      },
      {
        title: "Under the Well-Lid",
        sight: "Violet, clear as ice with a flame inside it, running straight to yours",
        scene:
          "*The burned village is grass now, and a small shrine, and a well with an iron lid rusted half shut. Su Qingxue lays her lotuses on the shrine, then kneels by the well and sets both hands to the lid.*\n\n“Sixteen years,” *she says.* “I have dreamed of this lid every winter. The cold, and the dark, and waiting for someone to lift it.” *She heaves. It grates open. It is only a well: moss, still water, a coin of sky at the bottom.* “It is so small. I thought it was enormous.”\n\n*She sits back on her heels in the thin snow.*\n\n“The Alliance found me under here and told me they had saved me. The Script, you say, kept me alive for a boy.” *She looks at her own hands.* “Point one. They lifted a lid. That is not the same as saving. I had held the knife all night. I have been climbing out ever since.”\n\n*Through your Fate Sight, the cut end of her old red thread stirs. It reaches for no one. It simply changes, frost to fire to something clearer than both, and when it settles it is your colour, running straight to you.*\n\n*You tell her. She listens with her eyes closed.*\n\n*At the inn on the road home she unbuckles her sword at the door, hesitates, and buckles it again, cheeks pink.*\n\n“Under my own roof,” *she says.* “Not an inn’s.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she was never rescued, only watched",
            prompt: "“You were never rescued, Qingxue. You held the knife all night at six, and you climbed out of Azure Peak. I only watched.”",
            reply: "“You did more than watch.” *She opens her eyes.* “But I will let you claim only that much. It is accurate.”",
            thought: "He refuses the credit. Point two: that is exactly why I give it to him.",
          },
          {
            tone: "intimate",
            label: "Close the lid with her, together",
            prompt: "“Shall we close it together? You never need to be under it again.”",
            reply: "*She lays her hand beside yours on the cold iron, and you lower it together until it rests.* “There.” *Very quietly:* “Now it is only a well.”",
            thought: "His hand beside mine on the lid. That is what I will dream of now, instead of the dark.",
          },
          {
            tone: "charm",
            label: "Ask whether this goes in the notebook",
            prompt: "“Will this go in the notebook, Saintess?”",
            reply: "*She writes one line as you watch, in her precise hand: ‘My thread: my own.’* “The rest,” *she says, closing it,* “is classified.”",
            thought: "He teases me at my village shrine and I am laughing. The girl under the lid would never believe it.",
          },
        ],
      },
    ],
  },

  // =====================================================================================
  // YE WAN'ER: black thread, the seductress Lin Feng slays as a lesson
  // =====================================================================================
  {
    companionId: "waner",
    start: "black",
    role: "the seductress Lin Feng slays as a lesson",
    sight: "Black, drawn thin toward Lin Feng’s sword like a wick toward a flame",
    rumour: "“The valley calls him a gentle saint. Nobody is gentle, darling. I came to see which kind of monster he is.”",
    steps: [
      {
        title: "Where Is the Monster?",
        sight: "Black, but slack, as if the wick has lost the flame’s scent",
        scene:
          "*Wan'er arrives at your desk with her fan snapping open and shut like a temper.*\n\n“I went to watch.” *She drops into your chair; you take the other.* “Three ruined elders, darling. The aftermath is the best part. Disciples scattered, households sold off, a few dramatic breakdowns if one is lucky.” *The fan snaps shut.* “There was nothing. Their disciples have places in two other sects. Their debts to the rice merchants are paid. The youngest elder’s maids got a season’s wages and a letter of character. All anonymous. All with Cloudpeak’s seal on the money.”\n\n*She leans across the desk.*\n\n“You ruined three men like an artist and then tidied up after them like a housewife. Explain yourself.”\n\n*You tell her the elders were the target. The rest were bystanders.*\n\n“Bystanders.” *She tastes the word like a wine she cannot place.* “In my father’s house, bystanders were what you stood on to see better.” *She lets the pause run like an actress who knows the house is hers, and the purr goes out of her voice.* “Everyone else gets the saint. I was promised the monster underneath. I climbed a wall for him.” *She taps your chest with the closed fan.* “So where is he, my saint? Because the man I keep finding is worse. He’s decent, and he’s frighteningly good at it.”",
        options: [
          {
            tone: "villain",
            label: "Tell her the monster only eats what deserves it",
            prompt: "“He’s here, Wan'er. He simply keeps a narrow diet. Elders, yes. Their maids, never.”",
            reply: "*Her eyes glitter.* “A monster with standards.” *She laughs, low.* “That’s so much more frightening than the other kind.”",
            thought: "A narrow diet. I’ve never met a predator who chose what not to eat.",
          },
          {
            tone: "charm",
            label: "Offer to ruin someone more untidily next time",
            prompt: "“Disappointed, Lady Ye? I can ruin someone far more untidily next time, just for you.”",
            reply: "“Don’t you dare indulge me.” *She is smiling despite herself.* “I’m not disappointed. I’m confused, and I haven’t been confused since I was nine.”",
            thought: "Confused. Entertained. Something underneath that I’m not naming yet.",
          },
          {
            tone: "noble",
            label: "Tell her decency is simply the longest scheme",
            prompt: "“Decency is the longest scheme there is. Those disciples will remember who paid their way.”",
            reply: "“Oh, that’s good.” *She taps the fan against her lips.* “Twenty years from now, three sects full of people who owe you and don’t know why. I hate how much I like it.”",
            thought: "He calls it a scheme so I’ll swallow it. I think it’s also simply kindness. I can’t tell which frightens me more.",
          },
        ],
      },
      {
        title: "A Vial She Never Bought",
        sight: "Black, knotted tight around her wrist; the knot frays under her nails",
        scene:
          "*Wan'er does not knock. She comes into your study at the third watch and sets two things on your desk: a stoppered vial of pale green, and an invitation on the paper of Lin Feng’s party.*\n\n“I found these in my sleeve.” *Her voice is very even.* “I didn’t buy the drug. I didn’t accept the invitation. I don’t remember either.” *She folds her hands so you won’t see them shake.* “I have poisoned two men, darling. I always remember buying the poison.”\n\n*You know the vial. It is the prop for her page: the seductress, the drugged hero, the righteous sword. Heaven is no longer asking her. It is moving her hands.*\n\n“So that’s how it works.” *One thin laugh.* “Not even a dramatic doom. Just my own fingers, one errand at a time, until I’m standing in front of that boy with a cup.” *She lifts her chin.* “Here’s what I’d do in your place. Let it happen. A woman who climbs walls and knows your face is a liability. Heaven offers to dispose of her for free, and your hands stay clean.” *Her smile is brittle.* “Well?”\n\n*You uncork the vial, pour it into your inkstone, and tear the invitation in half. Heaven does not spend your people, you tell her. Not cheaply. Not at all.*\n\n“Your people,” *she repeats at last, very quietly, as if checking the word for poison.*",
        options: [
          {
            tone: "noble",
            label: "Tell her no price would buy her death",
            prompt: "“There isn’t a price, Wan'er. Not free, not for a fortune. You’re not for spending.”",
            reply: "*The fan stays closed.* “Everyone has a price. I’ve built my whole life on it.” *Very quietly:* “Apparently not with you.”",
            thought: "I offered him the cheapest betrayal in the world and he didn’t even haggle. I don’t know what to do with my hands.",
          },
          {
            tone: "villain",
            label: "Tell her Heaven chose the wrong puppet",
            prompt: "“Heaven picked the one woman on this mountain who hates being directed. I’d like to watch it regret that.”",
            reply: "*The colour comes back to her face, and the purr with it.* “Oh, it will regret it.” *She plucks half the torn invitation from the desk.* “I’m keeping this. For the revenge.”",
            thought: "Men bring me pearls. He handed my own fear back to me, sharpened. The most thoughtful present I've ever had.",
          },
          {
            tone: "intimate",
            label: "Take her shaking hands in yours",
            prompt: "“Give me your hands. Whatever moves them will have to move mine first.”",
            reply: "*She lets you take them, which she has never once done.* “That’s a terrible line, darling.” *She does not pull away.* “Say it again in a month and I’ll believe it.”",
            thought: "His hands are warm. My father never once held my hands. I didn’t know I was cold.",
          },
        ],
      },
      {
        title: "Sold, for One Peach",
        sight: "Black no longer whole: snapped at the knot, the loose end curling toward yours",
        scene:
          "*The Righteous Alliance holds a tea-banquet in Qingyun to mend its face after Lin Feng’s ruinous night. Wan'er walks in uninvited, in her best crimson, and two Azure Peak elders rise to meet her before anyone can throw her out.*\n\n“Lady Ye.” *The senior one smiles like a moneylender.* “A pardon for your past. A seat as the Alliance’s ward. A fortune. For one thing only: swear before this hall that Cloudpeak’s master sent you to drug the boy, and bring us his ledgers.”\n\n*The hall leans in. Everyone knows her reputation. Everyone knows she sells.*\n\n“How much of a fortune?” *she purrs.* “Louder, darling. The back can’t hear.”\n\n*They bid. She makes them bid three times, every figure shouted across the room, while the guests whisper. Then she draws a slim book from her sleeve: every secret of yours she ever gathered, kept since the first week, just in case.*\n\n*She drops it into the brazier.*\n\n“Sold,” *she announces, watching it burn.* “To him. On a gate wall, for one stolen peach, long before you lot thought to bid.” *She lays the elders’ own promissory seals on the table for every guest to read.* “Do keep these. They’re evidence of a bribe.”\n\n*She finds you waiting at the door and walks out on your arm. Behind her, the elders sit down very slowly.*",
        options: [
          {
            tone: "villain",
            label: "Praise the three bids as her finest touch",
            prompt: "“The three bids were a lovely touch. You let them humiliate themselves in their own voices.”",
            reply: "“The only way, darling. Never ruin a man quietly when he’ll do it for you, out loud.” *She is glowing.* “Ten out of ten. Say it.”",
            thought: "He reviewed me. Ten out of ten. I’m going to have that embroidered on something.",
          },
          {
            tone: "noble",
            label: "Ask her what was in the book",
            prompt: "“What was in the book, Wan'er?”",
            reply: "*She considers lying, and doesn’t.* “Everything I meant to sell you for, if you ever bored me.” *A shrug, light and not light at all.* “You never did. So it was only kindling.”",
            thought: "I told him the truth about the book. Twice in a month I’ve told someone the truth for free. It’s becoming a habit.",
          },
          {
            tone: "intimate",
            label: "Tell her you knew about the book all along",
            prompt: "“I knew about that book from the first week. I was curious which fire you’d choose.”",
            reply: "*She stops dead in the street, then laughs until she has to lean on you.* “Of course you knew.” *Softer, against your shoulder:* “And you let me keep it anyway.”",
            thought: "He let me hold a knife to him for months and never asked for it back. He waited for me to throw it away. Who does that?",
          },
        ],
      },
      {
        title: "Front Row, in Violet",
        sight: "Violet, tied to yours in a bow she tied herself",
        scene:
          "*The gate wall again, where she first sat eating your peach. Wan'er has brought two peaches this time, and no fan.*\n\n“I keep reaching for the black.” *She turns her bare wrist in the moonlight.* “Like a tongue going to a missing tooth. It’s gone and I keep checking. Tell me what you see, my saint. I do love a good review.”\n\n*Through your Fate Sight her thread hangs loose from the knot where the Script snapped, the end lifting in a wind nobody else can feel. As you watch, her fingers move in her lap before she knows why, and the loose end ties itself to yours in a showy, impractical bow.*\n\n*The moment the knot closes, the colour turns. Not black, not red: the colour of your own thread. Violet, the colour no Script holds.*\n\n*You tell her what you saw. All of it, including the bow.*\n\n“A bow.” *Her voice cracks into a laugh.* “Of course I tied a bow. I have taste.” *She bites into her peach.* “Nobody wrote that. I did. Let Heaven read it and weep.”\n\n*She leans in until her lips brush your ear, one hand at the ribbon of her collar. Then she lets it go and sits back, smiling like a cat.*\n\n“Not tonight. I have a scene planned. When it opens, it will be the best thing ever staged.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her you’ll wait for opening night",
            prompt: "“Then I’ll wait for opening night. I hear the critics are very demanding.”",
            reply: "“The critic is you, darling, and you’re impossible.” *She licks peach juice from her thumb.* “Rehearsals start tomorrow. Closed set.”",
            thought: "He’ll wait. He’s good at waiting. I’m going to make it worth every night of it.",
          },
          {
            tone: "villain",
            label: "Warn her Heaven will try to write her again",
            prompt: "“Heaven will try to write you again, Wan'er. It hates a loose end.”",
            reply: "*Her smile goes quiet and sharp, the dangerous kind.* “Let it try. If anyone picks up a pen with my name on the tip, I’ll eat the pen.” *She taps your wrist.* “Then I’ll come for whoever handed it to them.”",
            thought: "Let them write. I’ve read the ending I want, and I’m the one holding the brush now.",
          },
          {
            tone: "noble",
            label: "Call the bow the bravest thing you’ve seen",
            prompt: "“That bow was the bravest thing I’ve ever seen anyone do with a free hand.”",
            reply: "“Brave.” *She looks genuinely startled.* “Clever, wicked, beautiful, yes. Brave is for heroines, darling. I was written as the lesson.” *She hides her face in your shoulder.* “Don’t look at me for a minute.”",
            thought: "He called it brave. Not clever. He’s the only one who knows the difference with me.",
          },
        ],
      },
    ],
  },

  // =====================================================================================
  // LU CHEN: grey thread with one red strand, the brother written to betray
  // =====================================================================================
  {
    companionId: "luchen",
    start: "grey",
    role: "the sworn brother the Script writes to betray you",
    sight: "Honest grey, with one red strand pulled taut toward Lin Feng",
    rumour: "“The heralds say Cloudpeak’s master is a demon in a scholar’s robe. I believed them for one whole afternoon!”",
    steps: [
      {
        title: "Sanded Swords at Midnight",
        sight: "Grey, the red strand slack, like a bowstring nobody has drawn",
        scene:
          "*A travelling storyteller passed through the gate market tonight, and Lu Chen has not slept since. He finds you at midnight in the practice yard under one lamp, with a pot of oil and a rasp, sanding the bamboo practice swords one by one.*\n\n“Big Brother! He told it all wrong!” *He sits down hard on the bench.* “The villain of Cloudpeak, who drinks his juniors’ qi to stay young. And his sworn brother, who sees the truth at last and puts a sword through his back, and Heaven smiles.” *He is red with anger.* “Everyone clapped.”\n\n*You hold a practice sword up to the lamp and run your thumb along its edge, feeling for splinters.*\n\n*Lu Chen watches you do it. Then the next. Then the next.*\n\n“You’re sanding them so nobody gets a splinter.” *His voice drops.* “At midnight. With no one watching.” *He picks one up himself and finds it smooth as glass.* “A man who eats his juniors doesn’t care if their hands get splinters. That story doesn’t add up, Big Brother. Master always said, when a story doesn’t add up, look at who’s telling it.”\n\n*He takes the rasp from your hand, very carefully, and starts on the next sword.*\n\n“I’ll do the rest. You’ve got a sect to run.”",
        options: [
          {
            tone: "noble",
            label: "Ask what he’d do if the world believed it",
            prompt: "“And if the whole world believed that story, Lu Chen, what would you do?”",
            reply: "*He doesn’t even look up from the sword.* “Ask the juniors, Big Brother. They’d tell the world who sands their swords.”",
            thought: "Strange question. He asked it as if he already knew the world would believe it.",
          },
          {
            tone: "charm",
            label: "Tell him the storyteller needs a better ending",
            prompt: "“Then go and give that storyteller a better ending. I hear you write wonderful villain speeches.”",
            reply: "*He brightens at once.* “I could! The brother could be the hero! He doesn’t stab anyone, he just turns up with lunch!” *He frowns.* “Needs work.”",
            thought: "Big Brother says I should write it. Maybe I will. Maybe the brother just stays.",
          },
          {
            tone: "villain",
            label: "Tell him someone pays for that story",
            prompt: "“Someone paid for that story, Lu Chen. It’s told the same way in every market. Remember that the next time a crowd claps.”",
            reply: "*He stops sanding.* “Paid.” *His jaw sets, hard and honest.* “Then I’ll clap for the other side. Loudly. Master said one loud man can ruin a whole crowd’s rhythm.”",
            thought: "Somebody is paying to tell people Big Brother is a monster. I want to find them. Politely. With my sword.",
          },
        ],
      },
      {
        title: "The Hand That Moved",
        sight: "Grey, the red strand jerked tight as a puppet string, then caught in his fist",
        scene:
          "*The night after the Azure Peak envoy’s offer, Lu Chen keeps watch at the Spirit Vein while you sit in meditation with your back to the door. It is very quiet. He is very tired.*\n\n*He comes to himself three steps inside the doorway, his sword an inch out of its scabbard.*\n\n*He does not remember drawing it. He does not remember walking.*\n\n*The blade goes home with a clack that rings off the vein-stone. Lu Chen falls to his knees, which he never does any more, grey to the lips.*\n\n“Big Brother. I didn’t. I wasn’t…” *His voice cracks.* “My hand moved. Something moved it.”\n\n*You do not turn around. You open your eyes and tell him the truth: there is a part written for him, the brother who turns at the end, and tonight it reached for his hand to see whether it would come.*\n\n“You knew.” *He stares at your back.* “You knew it was there, and you still sat with your back to me.”\n\n*You tell him the Script leaves the villain another answer: strike first. Exile the brother, or bury him, before the scene can come. You have seen how that story ends. You declined to write it.*\n\n*Only then do you turn, and hand him your own sword, hilt first.*",
        options: [
          {
            tone: "noble",
            label: "Tell him the hand that stopped was his",
            prompt: "“The hand that moved wasn’t yours, Lu Chen. The hand that stopped it was. Remember which one you are.”",
            reply: "*He looks down at his fingers as if they belong to someone else, then makes a fist.* “This one. I’m this one, Big Brother.”",
            thought: "It moved me. I stopped. I stopped. Master, I stopped.",
          },
          {
            tone: "charm",
            label: "Get him off his knees before Han Feng sees",
            prompt: "“Up. If Han Feng finds you kneeling, I’ll never hear the end of it.”",
            reply: "*A shaky laugh escapes him and he scrambles up, saluting twice out of sheer nerves.* “Right! Never kneel. I forgot. I keep forgetting.”",
            thought: "He made a joke so I could breathe. A man who wanted me gone wouldn’t bother.",
          },
          {
            tone: "villain",
            label: "Say whoever pulled the string got careless",
            prompt: "“Whoever pulled that string tonight showed me where it’s tied. That was careless of them.”",
            reply: "*Something fierce and new comes into his face.* “Then cut it, Big Brother. Or show me where, and I’ll cut it myself.”",
            thought: "He said careless like a man noting a weak stone in a wall. I’ve never been so glad to hear that tone.",
          },
        ],
      },
      {
        title: "Hilt First",
        sight: "The red strand snaps clean; the grey swings across and settles toward yours",
        scene:
          "*The Gathering of Righteous Swords fills Qingyun’s market square: Alliance heralds, banners, a hundred sword-errants and half the valley come to watch. Lu Chen only came for the noodles. Then the herald calls his name.*\n\n*Lin Feng steps down from the dais with a sword across his palms, a famous blade from the Alliance armoury, white jade at the hilt. Whatever the wet grass left of him stands tall today, propped up by Heaven for one more hour.*\n\n“Lu Chen of Azure Mist.” *His voice carries to the rooftops.* “I dreamed of you. A true sword at my side against the villain of Cloudpeak. Heaven has made us brothers. Take your blade.”\n\n*The crowd roars. Lu Chen takes the sword. He weighs it in both hands, looks at it for one long, honest moment, and turns it.*\n\n*He hands it back hilt first.*\n\n“Master always said a blade handed back hilt first is a promise.” *His grin is loud and clear, and the whole square hears it.* “It’s just not to you. I’ve already got a brother. He sands the practice swords.”\n\n*Lin Feng stands in the middle of his own scene holding a sword he cannot give away. The herald forgets his next line.*\n\n*Lu Chen walks back through the parting crowd to where you stand, and salutes you twice, shaking with nerves and beaming.* “The noodles are getting cold.”",
        options: [
          {
            tone: "noble",
            label: "Call him Brother before the whole square",
            prompt: "“Brother. You just told the whole valley the truth, and you never raised your sword to do it.”",
            reply: "*He grips your forearm so hard it hurts.* “I didn’t need to! The best fights are the ones where you just hand the sword back.”",
            thought: "Brother. He called me Brother in front of everyone. Not Lu Chen. Brother.",
          },
          {
            tone: "charm",
            label: "Offer to pay for the noodles",
            prompt: "“You came for noodles, I believe. The least I can do is pay.”",
            reply: "*He laughs so loudly the herald flinches.* “Two bowls! I just turned down a legendary sword, Big Brother, I’m starving.”",
            thought: "I turned down a famous blade and a famous brother for noodles with Big Brother. Best trade of my life.",
          },
          {
            tone: "villain",
            label: "Tell him Lin Feng will remember that hilt",
            prompt: "“Lin Feng will remember the feel of that hilt for the rest of his life, every time he picks up a sword.”",
            reply: "*Lu Chen glances back at the dais, a little guilty.* “I didn’t mean to shame him.” *Then, honest to the bone:* “But I’m not sorry. He should have asked who I was before he dreamed about me.”",
            thought: "I didn’t want to humiliate anyone. Turns out the truth does that by itself sometimes.",
          },
        ],
      },
      {
        title: "A Brother’s Colour",
        sight: "Violet from end to end, wound once around yours like a sword-knot",
        scene:
          "*Dawn at the Martial Arena. Twelve juniors are practising the hilt-first pass with terrible solemnity, and Lu Chen is watching them, the sword forged at his master’s grave on his hip and its twin on yours.*\n\n“Big Brother.” *He doesn’t take his eyes off the juniors.* “Will you look at my thread? Just once. Not the ending. I don’t want the ending. Only whether the red bit is still there.”\n\n*You look.*\n\n*The red strand that pulled toward Lin Feng is gone. Not cut: gone, as if it had never been spun. The grey beneath it has changed too, the way iron changes in the forge, and when it settles it is your colour, wound once around your own thread like the knot on a sword-hilt.*\n\n*You tell him.*\n\n*Lu Chen stands very still. Then he wipes his eyes with the back of his wrist and grins, the old grin, all teeth.*\n\n“Your colour. So it’s a brother’s colour.” *He draws his sword, lifts it to the dawn, and for once speaks quietly, so the juniors won’t hear.* “Master. I’m not in anyone’s story now. Only the one I picked.”\n\n*He sheathes it and claps your shoulder.*\n\n“I’m saving the incense for the peach tree, Big Brother. When we do the proper rite, I want Heaven listening.”",
        options: [
          {
            tone: "noble",
            label: "Tell him the colour was his choice, not yours",
            prompt: "“It’s my colour, Lu Chen, but I didn’t give it to you. You chose it every time you handed a sword back.”",
            reply: "*He thinks about that seriously.* “Then I’ll keep choosing it. Every morning. Like drills.”",
            thought: "Every morning, like sword drills. Master said the oath you renew each day is the one that holds.",
          },
          {
            tone: "charm",
            label: "Point out the juniors now copy his grin",
            prompt: "“Look at the juniors. They’ve started copying your grin, not just your pass.”",
            reply: "*He looks, and twelve small faces beam back at him.* “Oh no.” *He is delighted.* “Han Feng is going to say the whole arena looks simple now.”",
            thought: "The sword goes hand to hand. Apparently so does the grin. Master would have laughed for a week.",
          },
          {
            tone: "villain",
            label: "Warn him Heaven will want its traitor back",
            prompt: "“Heaven will want its traitor back, Brother. It doesn’t like losing a scene.”",
            reply: "*He sets his feet at your left side, the shield side.* “Then it comes through me first. I’m a terrible character. I’ll ruin every scene it writes.”",
            thought: "Let Heaven come. I know where I stand. Left side. Shield side. Brother’s side.",
          },
        ],
      },
    ],
  },
];
