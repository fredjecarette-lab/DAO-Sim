import type { UnwrittenArc } from "./types";

// Han Feng, Fairy Yun Xi, Shen Lian, Bai Ruoxi, Ming Yue: each one's turn off the Script (types.ts).

export const UNWRITTEN_B: UnwrittenArc[] = [
  /* ================================================================ Han Feng (brotherhood) */
  {
    companionId: "hanfeng",
    start: "black",
    role: "the thirty-second name at Black Reed Pass",
    sight: "Black, a soldier’s knot the Script tied at Black Reed Pass and never came back for",
    rumour: "“Valley says the Cloudpeak brat feeds his disciples to the furnace. Said worse of princes. Usually true.”",
    steps: [
      {
        title: "The Kid Counts Heads",
        sight: "Black still, but the knot has slipped a turn, as if someone tugged it",
        scene:
          "*Past midnight. Han Feng is up on the outer wall with the new jar of sorghum, because a man who pours for the dead does not sleep well after. Below him, a lantern moves through the disciples’ barracks.*\n\n*He knows that walk. Door, bunk, bunk, door. A pause at every cot. A longer pause at the one under the leaking roof.*\n\n*It is you. You straighten a blanket, set a bowl under the drip, and move on. At the last door your lips move, and he does not need to hear the number.*\n\n*He drops off the wall and falls in beside you, the way a sergeant falls in.* “Valley says this sect eats its young, kid. Says pups go up this mountain and don’t come down.” *He jerks his chin at the barracks.* “Funny sort of demon. Counts ’em at night like a captain after a battle.”\n\n*He drinks, and the sorghum tastes of the pass.*\n\n“Did that once. After Black Reed. Got to one and kept on counting to thirty-two, out of habit.” *He wipes his mouth.* “Nobody counts like that unless he lost a count, once. So who’d you lose?”",
        options: [
          {
            tone: "noble",
            label: "Admit you lost more than he’d believe",
            prompt: "“More than you’d believe, Han Feng. That’s why I count.”",
            reply: "*He uncorks his gourd, doesn’t drink, and corks it again.* “Then count out loud next time, kid. Two of us, we’ll get there quicker.”",
            thought: "A demon doesn’t put a bowl under a pup’s leaking roof. Whatever the valley’s selling, I’m not buying.",
          },
          {
            tone: "charm",
            label: "Say you are fattening them up for supper",
            prompt: "“The valley’s right. I’m fattening them up. A leaking roof spoils the flavour.”",
            reply: "*He barks a laugh loud enough to wake bunk four, then hushes himself.* “Worst liar I ever drank with, kid. Good. Liars are the ones who don’t count.”",
            thought: "Joked it off. Didn’t deny losing a count, though. That’s an answer.",
          },
          {
            tone: "villain",
            label: "Ask why he still counts to thirty-two",
            prompt: "“You first. Why do you still count to thirty-two?”",
            reply: "*He stops walking.* “Thirty-one boys and me. Always figured the last one was owed.” *He holds the jar out to you.* “Sharp, kid. Sharper than a demon needs to be.”",
            thought: "He heard the thirty-second. Twenty years, and nobody ever heard the thirty-second.",
          },
        ],
      },
      {
        title: "The Road That Opened",
        sight: "Black, frayed thin where the rockslide should have ended it",
        scene:
          "*A hunting march below Cloudpeak, twelve outer disciples in Han Feng’s stitched gauntlets. Then the slope above the gully lets go.*\n\n*He knows the sound. He heard it at Black Reed Pass. Rock comes down behind the column and in front of it, and the pups are in the middle, shouting.*\n\n*And to one side, exactly where the dust parts, a clear path opens up the hill, wide enough for one man. In the raw scar of the slide something gleams: a hilt of old jade, half out of the earth, as if laid there for whoever walks that way.*\n\n*Han Feng sees it and goes cold. Same as the prince’s horse. Same clean road, for one.*\n\n*You do not look at it. You put your back under the falling slab and hold it, and say, quite calmly,* “Out. One at a time. Names as you pass.” *Twelve names. Han Feng calls them, hoarse. Twelve pairs of gauntlets go by.*\n\n*When the last is clear you step aside, and the slope buries the gully, the path and the jade hilt together.*\n\n*Han Feng sits down in the dust.* “It opened a road for you. I saw it. Somebody handed you the prince’s road, with a sword at the end of it.”",
        options: [
          {
            tone: "noble",
            label: "Tell him the sword wasn’t worth twelve names",
            prompt: "“No sword is worth twelve names. Not that one. Not any.”",
            reply: "“Twenty years I called the prince a coward.” *He stares at the buried gully.* “Coward’s not the word. Somebody handed him a road, and he took it.”",
            thought: "Somebody keeps the books up there. And the kid just tore out the page.",
          },
          {
            tone: "charm",
            label: "Say jade hilts are vulgar anyway",
            prompt: "“Jade hilts are vulgar. I’d have had to wear it to dinners.”",
            reply: "*A laugh cracks out of him, half a sob.* “Vulgar. He says vulgar.” *He wipes his face with a stitched gauntlet.* “My thirty-one would’ve liked you, kid.”",
            thought: "Joked about a treasure while holding up a mountain. The prince never joked. He ran.",
          },
          {
            tone: "villain",
            label: "Say whoever lays such roads will be disappointed",
            prompt: "“Whoever lays roads like that will keep laying them. They’ll learn I don’t walk them.”",
            reply: "*He looks up the hill the way a soldier looks at a ridge with archers on it.* “Whoever. So there is a whoever.” *He cracks his knuckles.* “I’d like a word with them someday.”",
            thought: "Twenty years I blamed a boy on a horse. There was a hand behind him. I’ll find it.",
          },
        ],
      },
      {
        title: "A Pardon on the Steps",
        sight: "Black gone ashen, the knot pulled loose by his own hand",
        scene:
          "*An imperial herald climbs the Mountain Gate in yellow silk, with four guardsmen and a scroll under a vermilion seal. He reads it from the top step, loudly, so the whole outer court will hear.*\n\n*His Highness, whose fortune Heaven has never failed, has learned that his old guard Han Feng lives among demons. In his boundless mercy he pardons the blow struck twenty years ago. Han Feng may return to the prince’s escort as a captain, on one condition: that he name the master of Cloudpeak a demonic cultivator before witnesses, and leave with the herald today.*\n\n*Two hundred disciples go silent.*\n\n*Han Feng takes the scroll. He reads it twice, which for him is a great deal of reading.*\n\n“Captain again. Escort.” *He looks at the herald.* “Riding behind His Highness’s horse, I suppose. Where the rocks come down.”\n\n*The herald does not understand. He was not written to.*\n\n*Han Feng uncorks his gourd and pours sorghum over the vermilion seal until the ink runs pink, then hands the scroll back, dripping.*\n\n“Tell His Highness thirty-one men say no. Tell him the thirty-second says it loudest.” *He turns his back on the herald and plants himself one step below you, where a guard stands.* “I’ve got a commander. He counts.”",
        options: [
          {
            tone: "noble",
            label: "Send the herald down with a jar for the road",
            prompt: "“You climbed a long way, herald. Take a jar for the road, and tell the prince his old guard is well.”",
            reply: "*Han Feng snorts.* “Wine for the messenger. Course you would.” *Quieter:* “Prince never once fed the men who carried his letters.”",
            thought: "Gives the prince’s dog a drink on the way out. That’s the difference, right there.",
          },
          {
            tone: "charm",
            label: "Tell Han Feng he wasted the good sorghum",
            prompt: "“That was the good jar, Han Feng. You owe the dead a refill.”",
            reply: "“Worth it, kid. Best pour I ever made.” *He grins at the herald’s back all the way down the stair.* “I’ll brew another. The boys won’t mind waiting for that one.”",
            thought: "Twenty years I’d have crawled up any stair for that pardon. Didn’t even want it. Funny, that.",
          },
          {
            tone: "villain",
            label: "Invite the prince to climb your stair and ask",
            prompt: "“Tell His Highness that if he wants his guard back, he may climb my stair and ask him himself. I’ll pour.”",
            reply: "*Han Feng laughs so hard he has to lean on the gate.* “He won’t come. Never walked a step he could ride.” *He wipes his eyes.* “Heaven, though, I’d pay to watch him try.”",
            thought: "Commander just told a prince to come and beg. Calm as tea. I’d follow that anywhere.",
          },
        ],
      },
      {
        title: "The Thirty-Second Cup",
        sight: "Violet, steady as a banner pole, tied to nothing the Script can reach",
        scene:
          "*The night after the stone at Black Reed Pass. Han Feng has no gourd; he left it with the boys. He sits by the campfire with his hands empty, as if he has forgotten what they are for.*\n\n*Through your Fate Sight his thread hangs as it always has: black, with that old soldier’s knot where the Script tied him to the pass and then forgot to collect. Twenty years overdue. The Script does not forget for ever.*\n\n*He fills two cups from the water skin. Water. He looks at it with disgust.*\n\n“Thirty-one names on that stone. Counted ’em all.” *He turns a cup in his fingers.* “There was a thirty-second line, Commander. Blank. Masons left it for luck. I know who it was for.”\n\n*He sets the first cup on the ground, untouched, the way he pours for the dead.* “That one’s for the man who should’ve died at the pass. He did his time. Let him rest.” *He picks up the second.* “And this one’s mine. Whatever’s left of me.”\n\n*He drinks. And the knot, at last, comes undone. The black runs out of the thread like ink out of wet silk, and what is left glows violet: your colour, the colour of a thread no hand above the clouds is holding.*\n\n“You’re staring, Commander. What d’you see?”",
        options: [
          {
            tone: "noble",
            label: "Tell him the thirty-second is off every list",
            prompt: "“Your thread’s gone violet, Han Feng. You’re off every list in Heaven. Nobody is owed you now.”",
            reply: "*He looks at his hand as if the colour might be on it.* “Off the list.” *Rough:* “Then I’ll put myself on yours, Brother. By choice. Only list I ever picked.”",
            thought: "Twenty years owing Heaven a death, paid in full with a cup of water. Brother. Came out like it lived there.",
          },
          {
            tone: "charm",
            label: "Say it’s the colour of a terrible plum wine",
            prompt: "“Violet. Like that plum wine you swore you’d never drink.”",
            reply: "*He laughs, wet and loud, and the fire jumps.* “Course it is. Heaven’s got no taste.” *He bumps your shoulder with his.* “Pour me some anyway, Brother. I’ll learn to like it.”",
            thought: "Plum wine. I’ll drink a barrel of it. Called him Brother, and he didn’t even blink.",
          },
          {
            tone: "villain",
            label: "Say whoever held his thread has just lost it",
            prompt: "“Whoever held the other end of your thread has just lost it. I’d like to see their face.”",
            reply: "*His grin is all teeth in the firelight.* “So would I.” *He holds out his scarred palm.* “When you go and find them, Brother, I’m walking point. Don’t argue.”",
            thought: "Walked point for a prince once. This time I know who I’m walking it for.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Fairy Yun Xi (realm sovereign, Azure Mist) */
  {
    companionId: "yunxi",
    start: "red",
    role: "Lin Feng",
    sight: "Red, thin as a hurried brushstroke, from her smallest finger to Lin Feng",
    rumour: "“A young master who reads people like ledgers. Little Yue writes of him too kindly; she was always kind to strays.”",
    steps: [
      {
        title: "The Bottom Step",
        sight: "Red still, but slack, as if the far end had stopped pulling",
        scene:
          "*Lin Feng’s followers are broken. Their ropes are cut from the springs, their borrowed robes are in the reeds, and every terrace family in Azure Mist is waiting behind its shutters for whatever conquerors do next.*\n\n*Yun Xi waits at the top of the hundred and eight terraces, where the guardian always waits. She has decided how she will receive him: courteous, cold and unbent. She has rehearsed it for an hour.*\n\n*He does not come up.*\n\n*At dusk she sends her mist down to look, and it brings back the picture: the young master of Cloudpeak sitting on the bottom step with his sleeves over his knees, as any petitioner sits until the guardian calls him. Behind him, twenty boys in torn Azure Peak robes, the ones who roped off her springs, are carrying water up the terraces in buckets to the lotuses they trampled. No one is guarding them. No one has been executed.*\n\n*It is full dark before she goes down herself.*\n\n“Young Master {surname}. Conquerors usually climb.”\n\n*You look up at her, unhurried.* “It’s your stair, Lady Yun. I was told the custom is to wait until you’re called.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the valley was never yours to climb into",
            prompt: "“I came to break the men who broke your springs. The valley was never mine to walk into uninvited.”",
            reply: "*The mist about her stirs, uncertain.* “Every story I have read says otherwise.” *A pause.* “Come up, then. Slowly. I should like to watch you do it.”",
            thought: "He waited at the bottom like a farmer with a quarrel. The stories have no conquerors like that.",
          },
          {
            tone: "charm",
            label: "Say the bottom step has the better view",
            prompt: "“The view is better from down here. One sees the whole valley, and the guardian coming down to it.”",
            reply: "“You are impertinent, Young Master.” *Her mist, treacherously, drifts a little nearer to you.* “The guardian came down because it grew dark. That is all.”",
            thought: "That is not all. I have not walked down my own stair for a petitioner in a hundred years.",
          },
          {
            tone: "villain",
            label: "Say you would rather be invited than feared",
            prompt: "“Fear is cheap, Lady Yun. I’ll wait for the invitation. I’m very patient.”",
            reply: "“Patience is my art, not yours.” *Her eyes narrow, old and searching.* “And yet you sit there as if you had a thousand years to spare. Who taught you that?”",
            thought: "A boy who waits the way a mountain waits. Little Yue was not being kind. She was being accurate.",
          },
        ],
      },
      {
        title: "The Book in the Reeds",
        sight: "Red, frayed where it crosses the reeds, a few fibres standing loose",
        scene:
          "*The reed-cutters found it by the lower pools: a hut of woven rushes where Lin Feng used to train, and under its floor a journal in a boy’s hand. Yun Xi brings it up to the rebuilt pavilion and, for once, does not pour the tea.*\n\n“I taught him to write,” *she says.* “I know every stroke.” *She opens it and turns it to you.*\n\n*The entries are short, the way a boy writes when an old voice is dictating. Elder Mo says the spring is mine to drain; the Fairy will forgive me, she always does. Elder Mo says Yue’er’s fate is already written. Elder Mo says a hero’s heart is tempered in grief, and I must not go after her when she runs.*\n\n*The last line is underlined twice. The villain of Cloudpeak will do it. Then I will have a reason.*\n\n*Her voice does not rise. The mist about the pavilion turns to frost on the new cedar.* “That voice told my boy his sister would die on your stair, Sect Master. By your hand. So that he could hate you properly.”\n\n*She closes the book.* “You knew it the first night she came to your gate. What would it have paid you, to let it happen?”",
        options: [
          {
            tone: "noble",
            label: "Admit it would have paid a great deal",
            prompt: "“A great deal. Her brother would have grown fat on that grief, and I could have reaped him at his peak. I gave her a room instead.”",
            reply: "*Yun Xi is silent a long while.* “You tell me the price you refused, not the virtue.” *She sets the journal on the brazier.* “I believe the price. I will learn to believe the rest.”",
            thought: "He weighed her life and found everything else too light. The Script never weighed her at all.",
          },
          {
            tone: "charm",
            label: "Say you got a snoring healer out of it",
            prompt: "“I got a healer who snores through the wall and makes terrible tea. I keep her anyway.”",
            reply: "*A laugh escapes her, shocked out of a century of composure.* “She does snore. I never told her.” *Her fingers rest on the closed journal.* “Thank you for answering with her, and not with yourself.”",
            thought: "He grumbled about Little Yue the way family grumbles about family. A demon would have told me what he gave up.",
          },
          {
            tone: "villain",
            label: "Say the voice owes her valley a debt",
            prompt: "“The thing that dictated this owes your valley a debt, Lady Yun. I collect debts.”",
            reply: "“Then collect it for me.” *The frost on the cedar thickens.* “I have spent a hundred years being gentle. I find I should like to watch someone be otherwise, on my behalf.”",
            thought: "I asked a man to be ruthless for me. I did not know I could. I am not ashamed of it.",
          },
        ],
      },
      {
        title: "No Louder Than the Mist",
        sight: "Red pulled taut and twisting, its fibres turning away from Lin Feng",
        scene:
          "*He comes up the hundred and eight terraces on petition day, alone, his followers long scattered, with whatever the Script still lends him burning behind his eyes. Every family on the stair stops to watch.*\n\n*Lin Feng halts three steps below the pavilion.* “Her mist always opened for me,” *he says, loud, for the whole valley.* “I’ve come to take her home. Heaven wrote her for me; everyone knows it. The villain has bewitched her with his tea and his lies, and today I end it.”\n\n*The mist does not open. It thickens about him, gently, the way it would wrap a child who had wandered too near the edge, and his great speech drowns in it. The families see his mouth moving and hear nothing past the third step.*\n\n*Yun Xi rises. She speaks no louder than a woman asking for more tea, and all hundred and eight terraces hear her.*\n\n“No.”\n\n*Then, to the valley:* “I keep Azure Mist with Cloudpeak, by my own choice. Not by spell, and not by any page. Feng’er, go down and drink something warm.”\n\n*Lin Feng looks from her to you. You have not stood up. You are pouring a second cup. His certainty breaks like river ice in spring.*",
        options: [
          {
            tone: "noble",
            label: "Offer Lin Feng the second cup",
            prompt: "“Sit, Lin Feng. The tea is hot, and no one on this stair is your enemy but the page.”",
            reply: "*She watches the boy refuse it and stumble down the terraces.* “He called you a liar before my whole valley, and you offered him a cup.” *Her hand rests on your sleeve a moment too long.* “I chose well.”",
            thought: "I said no before every family I have ever kept, and my voice did not shake. Neither did his hand on the teapot.",
          },
          {
            tone: "charm",
            label: "Say one word was a whole sermon",
            prompt: "“One word, Lady Yun. I’ve sat through sermons that said less in a day.”",
            reply: "“A century of practice.” *The faintest colour touches her cheek.* “I had been saving that word for the right occasion. It turned out to be a boy I used to tuck in.”",
            thought: "He teases me in front of the families, and they smile. Let them. I have nothing left to hide from my own stair.",
          },
          {
            tone: "villain",
            label: "Tell Lin Feng to return when he can be heard",
            prompt: "“Come back when your voice carries past the third step, Lin Feng. We’ll still be here.”",
            reply: "*The terrace families laugh, the easy laughter of people who were frightened a month ago. Yun Xi lets it run one breath, then lifts her hand, and it stops.* “Enough. He is still my boy. Only not my groom.”",
            thought: "He struck the boy’s pride and not one hair of him. I would not have forgiven the hair.",
          },
        ],
      },
      {
        title: "What a Cut Thread Becomes",
        sight: "Violet, from her smallest finger to no one, the colour of your own",
        scene:
          "*The lanterns have gone back down the stair. The families are home. The revived spring talks to itself in the dark, and Yun Xi stands at the terrace edge where, an hour ago, she cut the thread Heaven tied for her.*\n\n*Through your Fate Sight it still hangs from her smallest finger: a short cut length, colourless as a snapped lute string, its end stirring in the mist. A cut thread is still a thread. You have watched them before. Some wither. Some the Script picks up again, and reties.*\n\n“Tell me,” *she says, without turning.* “I cut it. I felt it part. But a guardian learns not to trust what she cannot see. What is there now?”\n\n*Before you can answer, it changes. The colourless end draws in on itself, warms, and fills from her finger outward with a slow violet light: your own colour, the colour no Script has ever held. It does not reach for Lin Feng. It does not reach for you. It simply belongs to her.*\n\n*Her mist, which has never once obeyed her where you are concerned, goes perfectly still, as if it can see it too.*\n\n“Sect Master. You have stopped breathing. Is it so very bad?”",
        options: [
          {
            tone: "noble",
            label: "Tell her it is violet: hers, held by no one",
            prompt: "“It’s violet, Yun Xi. The colour of a thread nobody is writing. It belongs to you.”",
            reply: "*She lifts her hand and turns it in the mist-light, as though it were someone else’s.* “To me.” *A small, astonished laugh.* “A hundred and twenty years, and this is the first thing I have ever owned.”",
            thought: "Not a bride’s fate. Not a guardian’s duty. Mine. I do not yet know what to do with it. I will learn slowly, beside him.",
          },
          {
            tone: "intimate",
            label: "Take her hand and say it matches yours",
            prompt: "“It’s the same colour as mine. I have never seen it on anyone else.”",
            reply: "*Her fingers close round yours and stay.* “Then we are two strays the Script has mislaid.” *She leans in until there is only a breath between you, and stops there, smiling.* “Not tonight. I should like to want it a little longer first.”",
            thought: "So near. A century of waiting has made me greedy even for the waiting.",
          },
          {
            tone: "villain",
            label: "Say Heaven must climb her stair and ask now",
            prompt: "“From tonight, if Heaven wants to write you, it will have to climb your stair and ask.”",
            reply: "“On foot.” *The air cools, very pleasantly.* “And I shall serve it the bitterest tea in the valley.”",
            thought: "Let it climb. I have a stair, a spring, and a man who waits at the bottom of it. Heaven can wait too.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Shen Lian */
  {
    companionId: "shenlian",
    start: "grey",
    role: "the disgraced elder in Mu Qingyang’s legend",
    sight: "Grey, its end singed, drawn thin toward a gold thread in the Bamboo Sanctuary",
    rumour: "“The Cloudpeak upstart? A pretty boy who’ll sell my formulas to the first sect that pays, and call it patronage.”",
    steps: [
      {
        title: "Ten Thousand Stones, Refused",
        sight: "Grey, the singed end cooling, as if someone had blown on it",
        scene:
          "*Twelve bound volumes sit on her bench, the ink barely dry. By noon a buyer from Cinnabar Pill Valley is standing in the Alchemy Hall, smiling like a man who has smelt money from three provinces away.*\n\n*Shen Lian has been here before. Twenty years of border villages taught her how it goes: the patron praises your genius, the patron counts your pages, and one morning the pages are gone, and so is the patron’s smile.*\n\n*The buyer names ten thousand spirit stones for the set. The sect could use ten thousand stones. Everyone in the hall knows it.*\n\n*You hand him back his purse unopened, see him politely to the door, and on your way past the bench drop the wing’s only key into her ink-stained palm.*\n\n“They’re hers,” *you tell the buyer.* “Ask her, not me.”\n\n*He does not ask her. He leaves.*\n\n*Shen Lian weighs the key on her palm, the way she weighs a pinch of cinnabar.* “Child. Every sect master I have ever met would have sold those, or locked them in his own vault and called it protecting me.” *She turns the key over.* “You haven’t even read them. Have you.”",
        options: [
          {
            tone: "noble",
            label: "Say you won’t read them unless she asks",
            prompt: "“Not unless you invite me. Twenty years of your life shouldn’t be anybody’s purchase.”",
            reply: "*Her fingers close round the key.* “No one has said that to me since Ling Su.” *Briskly, to hide it:* “Don’t look so pleased with yourself. I’ll probably invite you.”",
            thought: "I waited for the catch all afternoon. There wasn’t one. That’s the most suspicious thing about him.",
          },
          {
            tone: "charm",
            label: "Say you hoped she would read them to you",
            prompt: "“I was hoping you’d read them to me. Slowly. In that voice.”",
            reply: "“Shameless.” *Her mouth twitches.* “Volume seven has a chapter on dual circulation, little Sovereign. You’ll want to be sitting down.”",
            thought: "He turned down ten thousand stones to flirt with me over my own key. I’ve been bribed worse. Never better.",
          },
          {
            tone: "villain",
            label: "Say ten thousand was an insult",
            prompt: "“Ten thousand was an insult. When you’re ready to sell, we’ll ruin him properly.”",
            reply: "*She laughs, startled and low.* “We. Listen to him.” *She pockets the key.* “Fine. I keep the key, and you keep the insult.”",
            thought: "Not refusing out of virtue. Refusing because the price was wrong and the pages were mine. I can work with that.",
          },
        ],
      },
      {
        title: "A Fever With a Date on It",
        sight: "Grey and knotted now, a hard snag where the Sanctuary’s gold still pulls",
        scene:
          "*The headman of Mulberry Ford, a border village she once terrified into boiling its water, carries his granddaughter up the mountain at dawn. A burning fever. Black-veined wrists. Eleven more down below, he says, and two already dead.*\n\n*Shen Lian takes the girl’s pulse and goes white.* “This isn’t a fever. It keeps time. Three beats and a rest, like a drum someone else is playing.” *She looks up at you.* “Diseases don’t keep time, child.”\n\n*You tell her the page. The fever is written. In thirty days a young genius of the Bamboo Sanctuary will walk into Mulberry Ford with a miracle, cure the survivors in one night, and leave with a name. The dead are the price of his entrance. The Script needs them the way a stage needs a hushed house before the hero speaks.*\n\n*Shen Lian sits down on the floor of the Alchemy Hall.* “And if someone cures it first?”\n\n“Then the boy gets a smaller story, and someone pays for the difference. Probably me.” *You are already banking the furnace, with two places set across it.* “Six hours, Elder. Breath to breath. We’ve done it before.”\n\n*The pill rises gold at noon. The drum in the girl’s pulse stops.*",
        options: [
          {
            tone: "noble",
            label: "Say no legend is worth eleven children",
            prompt: "“No boy’s legend is worth eleven children, Shen Lian. Let him find another entrance.”",
            reply: "“Eleven. You counted them before you counted the cost.” *She takes your hand, still warm from the furnace, and holds it like a pulse.* “Twenty years they called me indecent. That page is indecent.”",
            thought: "Heaven writes fevers with dates on them. And this child tore one up and asked for a second pair of hands.",
          },
          {
            tone: "charm",
            label: "Tell her she was magnificent at the furnace",
            prompt: "“You were magnificent. I’d sit across a furnace from you every morning, if fevers allowed.”",
            reply: "“Don’t you dare wish for fevers.” *She swats your arm, then leaves her hand there.* “Ask me without one, little Sovereign. I might say yes.”",
            thought: "He saved a village and flirted as if it were nothing. It wasn’t nothing. I felt what it cost his qi. He won’t mention it, so I won’t.",
          },
          {
            tone: "villain",
            label: "Picture the genius arriving to find no one ill",
            prompt: "“In thirty days a genius will walk into Mulberry Ford with a miracle, and find a village eating dumplings.”",
            reply: "*A slow, wicked smile.* “Oh, I want to be there. I want to sell him tea.” *Then, quieter:* “Who writes a thing like that, child? Who decides a girl’s fever is scenery?”",
            thought: "Scenery. My patients were scenery. I always knew the world lied. I didn’t know it lied in ink.",
          },
        ],
      },
      {
        title: "Reinstated, If She Teaches",
        sight: "Grey and turning, the snag torn loose, the thread swinging toward yours",
        scene:
          "*The spring pill fair at Cinnabar Pill Valley: three hundred alchemists, forty furnaces, and on the central dais an elder of the Bamboo Sanctuary in green, who has come a long way to be gracious in public.*\n\n*He unrolls a scroll. The Sanctuary, in its wisdom, will lift the expulsion of Shen Lian and restore her rank. Her old formulas will be honoured. In return she will come home and instruct its new prodigy, Mu Qingyang, in the breath-work his heaven-sent cauldron will not open without.*\n\n*Every alchemist in the valley turns to look at her. Some of them testified against her. Some of them bought her pills in secret for twenty years.*\n\n*Shen Lian climbs the dais. She takes the scroll and reads it slowly, the way she reads a bad prescription.*\n\n“You burned my notes,” *she says pleasantly, to the whole fair,* “and now you want me to teach them to the boy you gave my master’s cauldron to. So that his legend has a wise old teacher in it.” *She rolls the scroll up and tucks it into the elder’s sleeve.* “Tell him to find another. I’m the Grand Apothecary of Cloudpeak.”\n\n*She steps down and takes your arm in front of all three hundred.* “And I’m busy.”",
        options: [
          {
            tone: "noble",
            label: "Thank the fair for twenty years of quiet trade",
            prompt: "“Cloudpeak thanks every furnace here that bought her pills when it wasn’t safe to.”",
            reply: "*Half the fair suddenly finds its own shoes fascinating.* “Look at them blush.” *Her grip on your arm tightens.* “You paid twenty years of my debts in one sentence, child. Don’t do it again. I’ll cry in public.”",
            thought: "He thanked the cowards for their small courage, so now they’ll have to keep buying. Clever and kind. Always both.",
          },
          {
            tone: "charm",
            label: "Murmur that she is lovely when rude to elders",
            prompt: "“You’re very attractive when you’re being rude to elders.”",
            reply: "“I know.” *She doesn’t look at you, but her ears are pink.* “Walk faster, little Sovereign. If you kiss me here, the Sanctuary will write a pamphlet.”",
            thought: "I just turned down my own name in front of three hundred colleagues. I feel twenty. I feel indecent. Wonderful.",
          },
          {
            tone: "villain",
            label: "Say the prodigy may climb your mountain and ask",
            prompt: "“Tell Mu Qingyang that if he wants lessons, he may climb my mountain and ask her. Politely. She charges by the hour.”",
            reply: "“Double for prodigies.” *She smiles at the elder like a scalpel.* “Triple if he brings my master’s cauldron. I’ll want to inspect the damage.”",
            thought: "Twenty years I begged the Sanctuary to hear me. Now they can beg. The child makes it look so easy.",
          },
        ],
      },
      {
        title: "The First Pill of Her Furnace",
        sight: "Violet, warm as a banked fire, tied to no legend but her own",
        scene:
          "*The new cauldron has been cooling since dawn. She will not open it until you are there; the first pill of a new furnace must be witnessed, she says, or it doesn’t count.*\n\n*She lifts the lid. One pill sits at the bottom, round and clear as a drop of light, a colour no formula of Ling Su’s ever made.*\n\n“Mine,” *she says.* “Not the Sanctuary’s. Not my master’s. Not some boy’s miracle with my handwriting inside it.” *She takes a brush and writes on the cauldron’s rim, in her atrocious calligraphy: Ling Su taught. Shen Lian made. Then, after a moment, a third line, smaller. She does not let you read it.*\n\n*Through your Fate Sight her thread lies where it has always lain: grey, its singed end trailing off toward the Sanctuary and the gold of a boy who keeps her master’s cauldron. As the ink dries, the singed end crumbles to ash and falls away. What is left warms slowly, like a furnace coming up to heat, and settles into violet: your colour, the colour of a thread that no story is writing.*\n\n“You have that look, child.” *She sets the brush down.* “The one where you see something I can’t. Tell me. Clinically.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she is off every page now",
            prompt: "“Violet. You’re off every page, Shen Lian. No one’s legend has a use for you now but your own.”",
            reply: "*She sits down rather suddenly on the furnace step.* “No use to anyone’s legend.” *A shaky laugh.* “Do you know, that’s the kindest thing anyone has ever said to me.”",
            thought: "Twenty years a footnote in somebody else’s miracle. Now a woman with a furnace and no page. Look, Ling Su.",
          },
          {
            tone: "intimate",
            label: "Tell her it is the same colour as yours",
            prompt: "“It matches mine. I’ve waited a very long time to see that colour on someone.”",
            reply: "*She slides two fingers under your collar and holds them there.* “Pulse is up, little Sovereign.” *She kisses you once, slowly, then pushes you back a step.* “Out. I’m not finished being moved, and I refuse to do it in front of you. Come back at midnight.”",
            thought: "He waited ten thousand years to see it on someone, and it was me. I need an hour alone with that. Then I need him.",
          },
          {
            tone: "villain",
            label: "Say a boy’s cauldron just lost some shine",
            prompt: "“Somewhere in the Sanctuary, a boy’s cauldron just went a little duller. It was polished with your name.”",
            reply: "“Good.” *She doesn’t even pretend to be sorry.* “Let it rust. I hope he learns what a furnace is without the hands that loved it.”",
            thought: "Petty. Glorious. I’m off his page and he’s still on mine. I’ll be generous someday. Not today.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Bai Ruoxi */
  {
    companionId: "ruoxi",
    start: "grey",
    role: "a stepping-stone in Qin Haoran’s snow",
    sight: "Grey and hard as a bowstring, one red knot where her clan’s art feeds Qin Haoran",
    rumour: "“Cloudpeak’s master wins with smiles and poison and old men’s tricks. Strong men do not smile. I will see.”",
    steps: [
      {
        title: "Twelve Walked Out",
        sight: "Grey, the red knot loosened a hair, as if the cord had flexed",
        scene:
          "*She has been counting. She always counts.*\n\n*Twelve challengers have come up the gate since she arrived. A sword-saint’s grandson from the Alliance. Two brothers with chain-whips. A woman who called you a demon to your face and spat on the arena stone.*\n\n*The rumours Ruoxi carried south say the upstart of Cloudpeak cripples his rivals quietly, a touch to the meridians that kills a cultivation within a month. She has been watching for that touch. She has watched all twelve.*\n\n*Zero. Not one meridian. You turned their blades, fixed the grandson’s footwork, fed the brothers, and handed the spitting woman a cloth to clean the stone with.*\n\n*Today she stops you at the weapon rack, the reweighted glaive on her shoulder.*\n\n“Twelve. All walked out. Most of them better than they walked in.” *Her jaw is tight.* “In the north, a master who lets a rival leave whole is weak or a liar. You are not weak. I have a wall of chalk marks to prove it.” *She stares at you.* “So which lie is it? What do you gain?”",
        options: [
          {
            tone: "noble",
            label: "Say they may stand beside you someday",
            prompt: "“Twelve swords that may stand beside me someday, instead of twelve grudges. That is the gain.”",
            reply: "“That is a long game.” *She weighs it as she would a stance.* “Long games are not weak. I will think about it. Do not look pleased.”",
            thought: "A master who keeps his rivals whole so they can become allies. The north never taught me that move.",
          },
          {
            tone: "charm",
            label: "Praise how well the spitting woman cleaned",
            prompt: "“The woman who spat did a beautiful job on that stone. I may hire her.”",
            reply: "*Her mouth twitches before she can stop it.* “That is not an answer.” *A pause.* “It was very clean, though.”",
            thought: "He jokes where another man would boast. I wanted a boast to hate. He gives me nothing to hate.",
          },
          {
            tone: "villain",
            label: "Say a crippled rival is a wasted rival",
            prompt: "“A crippled rival teaches me nothing. I would rather beat them again next year, and the year after.”",
            reply: "“Again and again.” *Her eyes flash.* “That is how I fight. That is exactly how I fight.” *She turns away abruptly.* “Rumours are stupid. Tomorrow. Dawn.”",
            thought: "He fights the way I fight. Someone lied to me about him. Who? And why does it make me so angry?",
          },
        ],
      },
      {
        title: "Her Name on the Bill",
        sight: "Grey, the red knot drawn tight, the cord torn at both ends of it",
        scene:
          "*The herald from Frostveil is very polite. He hands her a lacquered card, bows, and leaves before she reads it, which is the only wise thing he does all day.*\n\n*The Snow Assembly. Qin Haoran will show the north his glacier art. His first bout is already set: the disinherited daughter of the Bai, so that all may see the art in its true master’s hands.*\n\n*Her name, entered by her elders. Nobody asked her.*\n\n*Ruoxi reads it three times in the arena. The fourth time she reads it aloud, and stops at the last line, because the card has written the end of the bout as well: the glaive broken, the daughter on her knees in the snow, the hero’s mercy.*\n\n“They wrote the ending.” *Her voice is flat.* “Before I drew.”\n\n*She looks at you. You are not surprised, and she sees it.* “You knew.”\n\n*You tell her what you saw on her first day: that red knot was never only the art. It was this bout. She was written to carry her grandmother’s art into his hands twice, once in the snow and once on her knees. And had you let her go to it, the hero would have come out of the Assembly fatter and riper, worth far more to you on the day you took it all back.*\n\n“Then why did you not let me go?”",
        options: [
          {
            tone: "noble",
            label: "Say you don’t pay for harvests with your people",
            prompt: "“Because I don’t pay for my harvests with my own people. Not even a rich one.”",
            reply: "“Your own people.” *She folds the card once, twice, very small.* “I came here to take your arena. You have been guarding my flank ever since.”",
            thought: "He could have spent me to fatten an enemy for later. He chose the poorer harvest. He chose me.",
          },
          {
            tone: "charm",
            label: "Say no one else glares at you like she does",
            prompt: "“Because then I’d need someone else to push me back a step at dawn, and nobody glares like you.”",
            reply: "“I do not glare.” *She glares.* “I am staying for the rematches. Only the rematches.” *Her hand is shaking around the card. She lets you see it.*",
            thought: "He made a joke so I would not have to cry. I did not cry. Because of the joke. That counts.",
          },
          {
            tone: "villain",
            label: "Call the ending lazy writing",
            prompt: "“Because it was badly written. The Bai daughter on her knees? Lazy. You have never knelt for anyone.”",
            reply: "*Something fierce lights in her eyes.* “No. I have not.” *She tears the card in half.* “Let them write what they like. I do not lose on someone else’s day.”",
            thought: "A story. A whole story, with my defeat as one line in it. So that is what I have been fighting since the north.",
          },
        ],
      },
      {
        title: "The Name Cut From the Stele",
        sight: "Grey and twisting, the red knot half undone, the cord bending toward you",
        scene:
          "*Qingyun Border Market. The Righteous Alliance has raised its bout-stele for the Snow Assembly in the square, and a crowd of young sword-cultivators is reading it aloud, as crowds do. The first line is cut deepest: Qin Haoran against Bai Ruoxi.*\n\n*Someone spots her. Then someone spots you behind her, and the whisper runs through the square like frost across a pond. The demon of Cloudpeak. The disinherited Bai girl is his creature now.*\n\n*An Alliance herald steps forward, smiling.* “Lady Bai. The Assembly is honoured. Shall I note that you accept?”\n\n*Ruoxi does not answer him. She walks to the stele, draws her glaive, and with one clean stroke shaves her own name off the stone. Granite chips patter on the herald’s boots.*\n\n*Then she cuts two characters in its place, hard and square. Cloudpeak.*\n\n“I do not fight on someone else’s day,” *she tells the crowd, not loudly.* “When I meet Qin Haoran, it will be on ground I chose. Until then I hold the left flank of the man you call a demon.” *She shoulders the glaive.* “Anyone who wants to repeat that word may step into the square. One exchange. I am in a hurry.”\n\n*No one steps forward.*",
        options: [
          {
            tone: "noble",
            label: "Open Cloudpeak’s arena to the whole crowd",
            prompt: "“Cloudpeak’s arena is open to any of you. Come and see the demon. Bring your own wine.”",
            reply: "“Generous.” *Under her breath, as the crowd scatters:* “Too generous. Half of them will come, and I will have to beat them all.” *She sounds delighted.*",
            thought: "I cut my name off the Alliance’s stone, and he invited the whole Alliance to visit. Mad man. My commander. My...",
          },
          {
            tone: "charm",
            label: "Point out the second character is crooked",
            prompt: "“The second character is a little crooked.”",
            reply: "“It is not.” *She looks at it.* “It is. Granite fights back.” *She taps your chest with the glaive butt, exactly where she once scored her point.* “Tell no one. Except me, later.”",
            thought: "He teases me in front of a hundred swords and I want to kiss him again. Discipline, Ruoxi. Discipline.",
          },
          {
            tone: "villain",
            label: "Offer to fill the empty line yourself",
            prompt: "“Herald, you have an empty line. Write my name in it. Qin Haoran may try the Bai art on me.”",
            reply: "*The herald goes white. Ruoxi looks at you sidelong and laughs out loud, in front of the whole square.* “No. He is mine. You may have whoever is left.”",
            thought: "He would take my bout for me, and I would not let him. That is the right answer for both of us.",
          },
        ],
      },
      {
        title: "Unbowed Frost, First Form",
        sight: "Violet, a clean cord with no knot in it, the colour of your own",
        scene:
          "*Dawn in the arena, frost on the flagstones. She has asked you to stand at the edge, and not move, and not speak, and not make that face.*\n\n*She performs the first form of Unbowed Frost. Not her grandmother’s art; not the Bai art at all. Every cut is one she learned losing to you, folded into something new, and the frost rises off the stones behind her glaive like breath.*\n\n*Through your Fate Sight her thread is a hard grey cord, and the red knot sits in it as it always has: her grandmother’s art, tied off into Qin Haoran’s gold, the place where the Script spent her to feed a hero.*\n\n*On the last cut the knot simply fails. It does not snap. It runs out of anything to hold, as if the art it was tied around had been left behind in the north and the cord had walked on without it. The red drains away. What remains turns violet from end to end: your colour, and no Script’s.*\n\n*She grounds the glaive, breathing hard.* “Well?”\n\n*She does not mean the form. She has seen your eyes.*\n\n“You are looking at me the way you looked at that card. Tell me straight. What did you see?”",
        options: [
          {
            tone: "noble",
            label: "Tell her the knot is gone and she is her own",
            prompt: "“The knot’s gone, Ruoxi. Nothing of theirs is left in you, and nothing is written. Your thread is your own.”",
            reply: "*She stands very still in the frost.* “My own.” *Then, low:* “I fought every master between Frostveil and here to hear that. You did not even draw.”",
            thought: "Not the clan’s. Not a hero’s stepping-stone. Mine. I will put it on page one. No. Page nine.",
          },
          {
            tone: "intimate",
            label: "Tell her the colour matches yours",
            prompt: "“Violet. The same colour as mine. Nothing in the Script is that colour.”",
            reply: "*She crosses the arena in three strides and stops so close the frost between you melts.* “The same.” *Her fist closes in your collar, and holds, and does not pull.* “Not yet. When I win. Winner chooses.”",
            thought: "I almost did not wait. I will win soon. I will win very soon.",
          },
          {
            tone: "villain",
            label: "Say Qin Haoran’s art just went colder",
            prompt: "“Somewhere in the north, Qin Haoran’s glacier art just went a little colder in his hands.”",
            reply: "“Good.” *A fierce, slow smile.* “Let him keep my grandmother’s art. It will never answer him the way it answered her.”",
            thought: "Her art stays with him. Her granddaughter stays with me. I kept the better half.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Ming Yue */
  {
    companionId: "mingyue",
    start: "red",
    role: "Chu Tianming",
    sight: "Red, tied in a peach-blossom bow to Chu Tianming; a fainter strand runs east",
    rumour: "“The Gorge says Cloudpeak’s young master collects women like pearls, and smiles while he strings them.”",
    steps: [
      {
        title: "The Confession Chord",
        sight: "Red still, but the bow has slipped, one loop hanging loose",
        scene:
          "*There is a chord the pleasure boats taught her. Three low strings, a breath of sonic qi beneath them. Play it near a man and he tells you what he wants from you, plainly, before he can dress it up. It has never once failed. It has never once been pleasant.*\n\n*She has waited a month to play it on you. The Gorge has told her what you are: a smiling collector, a healer here, a saintess there, and now a songstress to complete the set. She would like to hear it in your own voice, so she can stop wondering.*\n\n*Tonight, on the rooftop, with the mended pipa across her knees, she plays it.*\n\n*The chord settles over the pavilion like warm water. On the stair below, two outer disciples confess to each other that they want more dumplings.*\n\n*You look up from your tea.* “I want you to eat something. You’ve played since dawn, and your hand shakes on the high strings.”\n\n*She stops. Plucks the chord again, harder.*\n\n“And I want the neck of that pipa to hold. The splice was expensive.”\n\n*Ming Yue sets the instrument down very carefully.* “Darling. That chord makes kings tell me where they’d like me to sit. You just told me to have supper.”",
        options: [
          {
            tone: "noble",
            label: "Admit you knew the chord and let it play",
            prompt: "“I knew the chord. I let it play. I wanted you to hear the answer yourself, not take my word for it.”",
            reply: "*She listens to you the way she listens to a string, for the lie in it.* “Not one sour note. Not even a little one, at the bottom.” *She picks up a dumpling and glares at it.* “This is very inconvenient for my opinion of you.”",
            thought: "The Gorge said collector. The chord said supper. I trust the chord. I always have.",
          },
          {
            tone: "charm",
            label: "Ask her to play it again tomorrow",
            prompt: "“Play it again tomorrow. The disciples’ confessions were wonderful.”",
            reply: "*A laugh bursts out of her, low and helpless.* “Dumplings! Two grown men, and their deepest wish was dumplings.” *She wipes her eyes.* “You’re a terrible audience, darling. I adore you for it.”",
            thought: "He turned my best weapon into a party trick, and I let him. What is happening to me?",
          },
          {
            tone: "villain",
            label: "Say you want nothing she hasn’t offered",
            prompt: "“Your chord finds what a man wants from you. I don’t want anything from you that you haven’t offered.”",
            reply: "*Her fingers go still on the strings.* “That’s worse, you know.” *She looks at you sidelong.* “Now I’ll have to start offering things, just to see what you do.”",
            thought: "A man who wants nothing he isn’t given. The Gorge has no song for that. I’ll have to write one.",
          },
        ],
      },
      {
        title: "The Hand Meant for Her Wrist",
        sight: "Red, its peach-blossom bow knotted hard and torn on one side",
        scene:
          "*Two nights after the peach-blossom banquet she still has not touched the pipa. She asks you to tell her the page. All of it. She will listen for sour notes.*\n\n*So you tell her. At the next banquet a hand is written to seize her wrist before the whole hall. Chu Tianming vaults the table, petals fall on cue, and she swoons into his arms while the hall applauds. After that, a pavilion in his peach garden, one of eleven. She sings his songs until he tires of them, and when the twelfth blossom comes her strings go quiet, and the page forgets her.*\n\n*She listens with her eyes shut, and your voice carries the page from first line to last without a note going flat.*\n\n“And the hand on my wrist? Whose was it written to be?”\n\n*You tell her that too. The villain of Cloudpeak, drunk at a banquet, grabbing a songstress so the hero could save her from the demon. The part was offered to you the day she climbed your stair. You declined it.*\n\n“Then who plays it now that you’ve refused?”\n\n“Some drunken old elder who doesn’t deserve it either. The Script always finds a hand.”\n\n*She opens her eyes.* “So you didn’t only refuse to hurt me. You knew it would hire someone else, and you mean to make it regret the hire.”",
        options: [
          {
            tone: "noble",
            label: "Promise to stand where he can see you",
            prompt: "“I’ll be standing where he can see me at that banquet. No one will drag you anywhere.”",
            reply: "“No.” *She picks up the pipa at last.* “Let them grab. And then I’ll play.” *A slow, dangerous smile.* “You just stand there, darling, and be in tune.”",
            thought: "Eleven pavilions and a silent string, and he told it without a single sour note. I am going to make Heaven blush.",
          },
          {
            tone: "charm",
            label: "Say you would have been badly miscast",
            prompt: "“Besides, I’ve no talent for drunken grabbing. I’d have been dreadfully miscast.”",
            reply: "*Her laugh shakes, but it is a laugh.* “Dreadfully. You’d have seized my wrist and asked if it was cold.” *She hooks her little finger through yours.* “Stay miscast, darling.”",
            thought: "The Script wrote him as the villain of my song, and he turned the part down to keep me whole. On the boat, men played whatever part paid.",
          },
          {
            tone: "villain",
            label: "Swear the twelfth blossom will never come",
            prompt: "“There won’t be a twelfth blossom. By the time I’m done with his garden, there won’t be a first.”",
            reply: "*She shivers, and it is not fear.* “That’s a very low note, darling.” *She leans closer.* “Play it again.”",
            thought: "Eleven pavilions, and mine only the next. The Script calls that romance. I call it a cage with petals on.",
          },
        ],
      },
      {
        title: "His Charm, Played for the Room",
        sight: "Red fading to rust, the bow undone, the thread swinging toward your note",
        scene:
          "*The Red Lantern Pavilion on the Crimson river is full: boatmen, merchants, three demon-sect captains and half the Gorge, all come to hear Ming Yue sing after the banquet everyone is still laughing about.*\n\n*Chu Tianming arrives at the second verse. No borrowed charm this time; the Script spent the last of it at the banquet. Only his own certainty, and a few peach petals still caught in his hair from habit.*\n\n“Ming Yue.” *He stands in the middle of the floor, where the room can see.* “I’ve dreamed of you since I was fifteen. A songstress on red water. The heavens showed you to me; you were written for me. Whatever he has done to you, I forgive it. Come.”\n\n*The room waits. Everyone knows the shape of this scene.*\n\n*Ming Yue plucks a chord. It is his voice, his charm, the sweet sour thing she heard at the banquet, played back exactly, so the whole pavilion hears what she has always heard: honey poured over a broken string. Someone winces. A boatman laughs.*\n\n*Then she plays a single deep note, lets it ring, and moves to sit on the bench beside you.*\n\n“I’ve heard your heaven, darling. It’s out of tune.” *She settles her pipa on her knee.* “I’m staying with the one who never asked.”",
        options: [
          {
            tone: "noble",
            label: "Invite Chu Tianming to sit and hear the song",
            prompt: "“Sit, Chu Tianming. Have some pear wine. She’s about to play, and it would be a shame to leave before the best part.”",
            reply: "*He does not sit. He leaves, shedding petals step by step, and Ming Yue watches him go almost gently.* “You offered him the best seat in the house. He’ll never forgive you for that.”",
            thought: "Another man would have laughed at him. He poured. I think that cut Tianming deeper than anything I played.",
          },
          {
            tone: "charm",
            label: "Ask her to play the deep note again",
            prompt: "“Play that note again. I’ve never heard what I sound like from outside.”",
            reply: "*She plays it, and the pavilion goes quiet in a different way.* “That’s you, darling. I’ve been trying to write a melody over it for months.” *She leans on your shoulder in front of half the Gorge.* “I’ll get there.”",
            thought: "I played him to the whole Gorge and all he wanted was to hear it again. Vain. Lovely. A little mine.",
          },
          {
            tone: "intimate",
            label: "Take her hand where every lantern can see",
            prompt: "“Let them look. I’d like the Gorge to know whose side you sit on.”",
            reply: "*She laces her fingers through yours and lifts them for the room.* “There. Now the boatmen have a new song.” *Low, for you alone:* “Kiss me later, darling. In here they’d charge admission.”",
            thought: "Every lantern in the Gorge saw it. I wanted them to. The Script wrote me swooning; I chose sitting down.",
          },
        ],
      },
      {
        title: "What Violet Sounds Like",
        sight: "Violet from end to end; the strand east still holds, tied by her own hand",
        scene:
          "*The courier left at noon with four years of songs in a lacquered box. Ming Yue has spent the evening on the rooftop with the pipa in her lap, not playing it, which for her is a kind of shouting.*\n\n*Through your Fate Sight her thread lies across the tiles in the moonlight. Red, as it has been since her first day, tied in that peach-blossom bow to Chu Tianming, though the bow has hung slack and rusty since the Red Lantern Pavilion. And beneath it, faint, the strand that runs east toward the Jade Metropolis, which no Script ever tied.*\n\n*She plucks one string. Only one. Not a chord, not a song: a single note of her own, the first she has played since the courier went.*\n\n*The bow comes apart. It does not tear; it unknots, loop by loop, like a sash undone by someone in no hurry, and drops away. The red bleeds out of the thread after it. What is left is violet, end to end, the same as your own, and no hand holds the far end of it. The strand to the east stays exactly where it was.*\n\n“You’re listening very hard, darling.” *She does not look up.* “I can hear it. Tell me what it looks like. I want to know what I sound like now.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the east strand still holds",
            prompt: "“Violet, Ming Yue. No one is writing you now. And the strand to the east is still there. You tied that one yourself.”",
            reply: "*She shuts her eyes, and a tear runs, and she lets it.* “Both still there.” *She plays the note again, softer.* “Two melodies, darling. I can play them both now, and no one is conducting.”",
            thought: "Violet. And Qing, still there in the east. Nobody wrote either. I chose them. I chose them both.",
          },
          {
            tone: "intimate",
            label: "Tell her she plays in your key now",
            prompt: "“It’s the same colour as mine. I’ve never heard anyone else play in my key.”",
            reply: "*She slides into your lap, pipa and all, and rests her ear on your chest.* “Your key.” *She listens, fingers tapping the beat on your collarbone.* “Mm. It skipped. Not tonight, darling. Tonight I want to hear myself. Another night you can make me lose count.”",
            thought: "One night as a single note before I become a duet. He understood without my explaining. Of course he did.",
          },
          {
            tone: "villain",
            label: "Picture a peach tree shedding over his head",
            prompt: "“Somewhere in the Gorge, a peach tree just dropped every blossom at once. I hope he’s standing under it.”",
            reply: "*She laughs, delighted, and plucks a mocking little trill.* “Petals in his hair again. Poor darling. Habit.” *She sobers.* “Let him find a song of his own. I’ve found mine.”",
            thought: "A cruel joke from a kind man: he wishes Tianming petals, not pain. That is the sound of him. I would know it anywhere.",
          },
        ],
      },
    ],
  },
];
