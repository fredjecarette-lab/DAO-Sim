// Unwritten arcs (types.ts): the Upper Citadel's three gate companions (Qing Mo, Ling Xiao, Mo Qing) and the last three
// realm sovereigns (Empress Hua Qing, Saintess Xing Lan, Matriarch Chi Yue).
import type { UnwrittenArc } from "./types";

export const UNWRITTEN_H: UnwrittenArc[] = [
  // ===================================================================================
  // QING MO · the Upper Court's chronicler (grey: a copyist in the Script's margins)
  // ===================================================================================
  {
    companionId: "qingmo",
    start: "grey",
    role: "a copyist in the margins of the Tribunal’s Annals",
    sight: "A grey thread, fine as a brush hair, bound into a ledger she never wrote herself",
    rumour: "“The Annals record the Sect Master of Cloudpeak as a robber of graves. I copied the entry myself.”",
    steps: [
      {
        title: "A Footnote That Won’t Hold",
        sight: "Grey still, but fraying where the Tribunal’s ink is knotted on",
        scene:
          "*The Tribunal’s entry on you is eleven lines long. Qing Mo copied it herself, years ago, and never once checked a source. Tonight, after three hundred pages of your answers, she checks.*\n\n" +
          "*She goes down to the Qingyun Border Market in a plain cloak, with a notebook, and asks the first old woman she finds about the demon of Cloudpeak who taxes the border villages to the bone.*\n\n" +
          "*She comes back after midnight and lays the notebook on your desk. Forty-one interviews. Her handwriting has gone small and furious.*\n\n" +
          "“Line six: ‘He extorts the border villages.’ The well at Lower Qingyun was dug at your expense. Line eight: ‘His disciples are taken by force.’ Nineteen mothers asked me to thank you for the rice.” *She turns a page.* “A potter told me you haggled him down by a third and then paid full price because his kiln had cracked. That one isn’t even flattering. It’s simply untidy.”\n\n" +
          "*She sits, very upright.* “Strictly speaking, a chronicler who has copied a false entry for years has two choices. Correct it, or stop checking.”\n\n" +
          "*Her brush hovers over the Tribunal’s eleven lines. It does not come down.*\n\n" +
          "“I haven’t decided,” *she says.* “I should like that noted.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the record is hers to keep honestly",
            prompt: "“Don’t correct it for my sake. Correct it because you went and looked.”",
            reply: "“That is a historian’s argument, Sect Master. It’s very annoying to be handed one.” *She caps the ink, slowly.*",
            thought: "He didn’t ask me to flatter him. He asked me to footnote him properly.",
          },
          {
            tone: "charm",
            label: "Admit the kiln story is true",
            prompt: "“The kiln was cracked. I could hardly haggle a man into the cold.”",
            reply: "“You could. Every sect master in the Annals did.” *Her mouth twitches.* “I shall file you under ‘untidy’. It’s a new category.”",
            thought: "Untidy. I invented a category for him. That is how it starts with the dangerous ones.",
          },
          {
            tone: "villain",
            label: "Say the rumour keeps bandits off the road",
            prompt: "“Leave the eleven lines. A feared name keeps bandits off the border road.”",
            reply: "“So the demon is a scarecrow you put up on purpose.” *She studies you over her brush.* “Worse for the record, better for the villages. I’ll need a longer footnote.”",
            thought: "He wears the lie like a cloak he chose. The Tribunal never chose anything; it only copied.",
          },
        ],
      },
      {
        title: "The Bill in the Margin",
        sight: "Grey, knotted hard where her sister’s thread was cut away beside it",
        scene:
          "*The vault is quiet again. Qing Yan’s record lies open between you, and Qing Mo has not looked away from it in an hour.*\n\n" +
          "“There’s a margin,” *you say.*\n\n" +
          "*She frowns. To her the page’s edge is blank vellum. To your Fate Sight it is crowded: a column of fine grey script in Heaven’s own hand, running beside the Son of Destiny’s miracle like the tally at the foot of a merchant’s bill.*\n\n" +
          "*You read it to her. A river that rose to save him: three ferrymen. A sword found in a fallen shrine: one hermit. The doubt of the court silenced: one archivist, Qing Yan, to be removed, and her sister to do the removing, so that the line stays tidy.*\n\n" +
          "*Qing Mo’s face does not change. Her hand on the table does.*\n\n" +
          "“It wrote me into her bill,” *she says.* “As the eraser.”\n\n" +
          "*Then she reaches past it, to the oldest shelf, for the Annals of the era the blot sits on. You know what she will find before she finds it: the same column, ten thousand years older, every name on it struck through in a hand she half recognises. Unpaid. Refused.*\n\n" +
          "“Someone sent the bill back,” *she says slowly.* “All of it. And the Annals erased him for it.”\n\n" +
          "*She looks at you over the page, and does not ask.*",
        options: [
          {
            tone: "noble",
            label: "Tell her Qing Yan’s bill is void now",
            prompt: "“It was. And hers isn’t settled either. You wrote her back in; the debt is void.”",
            reply: "“Void.” *She touches the struck-through column with one fingertip.* “Six hundred years, and I have never once been allowed to cancel anything.”",
            thought: "He cancels debts as if he had a seal for it. Perhaps he does. Perhaps he always did.",
          },
          {
            tone: "intimate",
            label: "Cover her shaking hand with yours",
            prompt: "“You were written as the eraser. You chose to be the one who kept her name.”",
            reply: "“Strictly speaking, I kept it on a locked page.” *She does not take her hand away.* “Don’t move. I need something in this vault that isn’t paper.”",
            thought: "His hand is warm and his history is older than the oldest shelf. I should like to know both.",
          },
          {
            tone: "villain",
            label: "Promise the Tribunal will settle with interest",
            prompt: "“Heaven keeps accounts. So do I. The Tribunal can settle hers, with interest.”",
            reply: "“With interest.” *Something cool and bright wakes behind her eyes.* “I keep their ledgers, Sect Master. I know exactly where they hid the interest.”",
            thought: "Six hundred years of copying their accounts. It never occurred to me that I could audit them.",
          },
        ],
      },
      {
        title: "The Public Reading",
        sight: "Grey draining out of it, the thread bending away from the Annals toward you",
        scene:
          "*Once a year the Upper Court hears the Annals read aloud in the Hall of Records, and the hereditary line of chroniclers stands in grey robes to hear its work become the world’s memory. This year the head of the line, Great-Aunt Qing Shu, comes to Cloudpeak first.*\n\n" +
          "“Scrape out the reed-pen line,” *she says, before the whole Scripture Tower.* “Before the Reading. Or the line disowns you.”\n\n" +
          "*Qing Mo goes to the Reading anyway. You go with her, and stand at the back among the minor clerks.*\n\n" +
          "*When her turn comes she does not read the Tribunal’s entry. She reads her own, in the voice of a woman reading a receipt.* “He is not a demon. I was there.” *A ripple runs along the benches.* “Further: three hundred years ago the archivist Qing Yan refused to falsify a miracle. She was erased. By me.” *She lets that sit.* “It is hereby corrected.”\n\n" +
          "*Qing Shu rises, white with fury, and holds out her hand for the hereditary seal.*\n\n" +
          "*Qing Mo unties it from her sash and gives it over without a tremor. Then she takes the cheap reed pen from her sleeve, the one from your desk, and holds it up for the benches to see.*\n\n" +
          "“I have kept the pen. Strictly speaking, it was always the only part that worked.”\n\n" +
          "*At the back of the hall you are the first to applaud. You are not the last.*",
        options: [
          {
            tone: "noble",
            label: "Bow to her before the whole Court",
            prompt: "“The Chronicler has read the truth. I should like it noted that I bowed.”",
            reply: "“Noted,” *she says, scarlet to the ears before six hundred clerks.* “In ink. Permanently. You will regret that.”",
            thought: "He bowed to me in the Hall of Records. Let them try to erase that.",
          },
          {
            tone: "charm",
            label: "Wish Great-Aunt Qing Shu joy of the seal",
            prompt: "“Madam, the seal is yours. You may find it heavier than the pen.”",
            reply: "“Don’t provoke my great-aunt,” *Qing Mo murmurs, eyes dancing.* “She has a very long memory, and as of today it is wrong.”",
            thought: "My great-aunt has never once been answered. He did it with manners. I shall treasure her face.",
          },
          {
            tone: "intimate",
            label: "Take her ink-stained hand on the stair",
            prompt: "“You’re trembling now. You weren’t up there.”",
            reply: "“I saved it for afterwards. It seemed tidier.” *Her fingers lace through yours, ink and all.* “Walk slowly. I want the clerks to see.”",
            thought: "Disowned, unsealed, and holding his hand in public. My finest entry yet.",
          },
        ],
      },
      {
        title: "No Personal History of Note",
        sight: "Violet, a colour no ink of the Tribunal ever held",
        scene:
          "*Cloudpeak’s first page has been read at last, as much of it as Heaven’s ink will give up. Tonight the Annals lie open at a different entry: her own. ‘Qing Mo, of the hereditary line. No personal history of note.’ Beside it, in your hand: ‘Disputed.’*\n\n" +
          "“I meant to rewrite it tonight,” *she says.* “I have drafted it nine times. Six centuries, a sister, a demon who wasn’t, a hall full of clerks.” *She sets down the brush.* “Every draft read like a correction order. Someone else’s hand, telling the world what I was.”\n\n" +
          "*She draws a single line through the old entry, neat as a ruler. Then she writes nothing at all.*\n\n" +
          "“There. Blank. The only page Heaven cannot correct is one with nothing on it to correct.”\n\n" +
          "*Your Fate Sight stirs. The thread that has run from her for six hundred years, a grey hair caught in a binding, lifts off the page. Its grey thins and clears and deepens, the way ink blooms when water takes it, until it is exactly the colour of your own: violet, held by nothing and no one.*\n\n" +
          "*She watches your face instead of the thread.* “Tell me.”\n\n" +
          "*You tell her.*\n\n" +
          "*She sets the brush across the inkstone, square to its edge. Then she reaches up and undoes the first tie of her collar, stops, and does it up again, very precisely.*\n\n" +
          "“Not tonight,” *she says, a little breathless.* “I want something left that I’ve decided not to write down.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the blank page suits her",
            prompt: "“Leave it blank. Whatever you do next, you’ll do it before anyone writes it.”",
            reply: "“That is the most frightening thing anyone has ever said to me.” *She smiles.* “Say it again in a year. I’ll check it against the facts.”",
            thought: "Violet. I shall grind an ink that colour and use it for nothing at all.",
          },
          {
            tone: "charm",
            label: "Insist on disputing the blank",
            prompt: "“I’ll have to dispute it. ‘No history of note’ is still wrong, even unwritten.”",
            reply: "“You may annotate the margin. Once. Briefly.” *She hands you the brush and watches your hand.* “And legibly, this time.”",
            thought: "Older than he looks, he says, and he still dots his characters too hard. I have decided to love it.",
          },
          {
            tone: "intimate",
            label: "Kiss the inside of her wrist",
            prompt: "“Then I’ll make a note of my own, where you keep drawing lotuses on me.”",
            reply: "“That is not a recognised form of annotation.” *Her pulse races under your mouth.* “I’ll allow it. Unrecorded.”",
            thought: "My thread is his colour now. Strictly speaking, that makes it a joint work.",
          },
        ],
      },
    ],
  },

  // ===================================================================================
  // LING XIAO · the Upper marshal (black: written to die shielding Jiang Wuya)
  // ===================================================================================
  {
    companionId: "lingxiao",
    start: "black",
    role: "the escort who dies shielding Jiang Wuya",
    sight: "A black thread, straight as a halberd shaft, tied off at Jiang Wuya’s gold",
    rumour: "“The demon of Cloudpeak kills me at the coronation, and Heaven calls it the Saint-Son’s awakening.”",
    steps: [
      {
        title: "The Quartermaster’s Books",
        sight: "Black still, but the knot at Jiang Wuya’s end has begun to slip",
        scene:
          "*A marshal learns an army from its supply lines, not its banners. On his ninth night at Cloudpeak Ling Xiao asks for the quartermaster’s books, and you hand them over without a word.*\n\n" +
          "*He reads them the way he reads a battlefield: fast, then slowly, then again.*\n\n" +
          "*At dawn he finds you on the drill ground with the ledger under his arm.* “The Tribunal’s file on you is forty pages. It says you strip the lower provinces to feed your sect.” *He opens the ledger.* “Your grain goes down the mountain, not up. Three border villages draw on your stores in winter. Your outer disciples eat what your inner disciples eat. And the Sect Master’s ration is entered in the same column as a third-year sweeper’s.”\n\n" +
          "*He closes it.* “I have marched beside princes since the year I could first lift a halberd. Not one of them ate from the sweepers’ column. Not when anyone was counting.”\n\n" +
          "“Nobody was counting,” *you say.*\n\n" +
          "“I was.” *He watches the disciples run the forms he taught them, sloppy and fierce.* “The Tribunal’s file is very thorough. It cites eleven sources. I am no longer certain it has met you.”\n\n" +
          "*He hands the ledger back and salutes, not quite the Tribunal’s salute.* “I’ll want next quarter’s books as well, Sect Master.”",
        options: [
          {
            tone: "noble",
            label: "Give him the keys to the stores",
            prompt: "“Take the books and the keys. If a column is wrong, change it.”",
            reply: "“That is not how keys are given in the Upper Realm.” *He weighs them in his palm.* “I find I prefer it.”",
            thought: "He handed a defector his granary keys. Either a fool, or the most honest man above or below the clouds.",
          },
          {
            tone: "charm",
            label: "Invite him to eat from the sweepers’ column",
            prompt: "“Dine with me tonight, Marshal. Third-year sweeper’s rations. I hear the soup is improving.”",
            reply: "“Every victory banquet the Tribunal ever threw me, I sat at the high table.” *The faintest twitch at the corner of his mouth.* “I accept. I shall report on the soup.”",
            thought: "I ate the sweepers’ soup beside a man the Tribunal calls a demon. The soup was honest too.",
          },
          {
            tone: "villain",
            label: "Admit the grain buys you loyalty",
            prompt: "“Fed villages don’t sell my disciples to the Tribunal. Generosity is cheaper than walls.”",
            reply: "“A quartermaster’s reason.” *He nods slowly.* “The Tribunal never learned it. It built walls and wondered why they kept being climbed.”",
            thought: "He gives me the cold reason first. I think he’s testing whether I can find the warm one myself.",
          },
        ],
      },
      {
        title: "The Second Sheet",
        sight: "Black, with three thousand black threads tied in file behind it",
        scene:
          "*Ling Xiao has kept the sealed order for his death folded in his armour since the day you gave it to him. Tonight, by the Arena lamps, he notices what a lifetime of obedience taught him never to look for: the fold is thicker than one sheet.*\n\n" +
          "*The second sheet is a roster. The Third, Fifth and Ninth Cloud Legions, by name, to fall around their marshal at the coronation, ‘so that the Saint-Son’s grief has a field to stand in’.*\n\n" +
          "*He reads every name. He knew most of them as boys.*\n\n" +
          "“You saw this,” *he says.* “When your Shadow Hall stole it.”\n\n" +
          "*You tell him the truth. Your Fate Sight showed you three thousand black threads tied behind his, like soldiers in file behind a standard. The cheapest move on the board was to let the coronation happen: it would have cost you nothing, and cost the Tribunal its finest legions, and Heaven would have paid for the Saint-Son’s awakening in other men’s blood, as it always does.*\n\n" +
          "“An enemy marshal and three legions, gone,” *he says slowly.* “For free.”\n\n" +
          "“Nothing Heaven sells is free,” *you tell him.* “Someone else always pays.”\n\n" +
          "*He folds the roster along its old creases, very carefully.* “Riverbend was four hundred. This would have been three thousand. And I would have died thinking it was glory.” *He looks up.* “They need to hear it. All of them. Tonight.”",
        options: [
          {
            tone: "noble",
            label: "Go with him to tell the legions",
            prompt: "“Then we tell them together. They should hear it from their marshal, with me beside him.”",
            reply: "“Beside, not behind.” *He straps on his helm.* “Yes. That is the right order.”",
            thought: "He will stand next to me while I tell three thousand men they were written to die. No Patriarch ever stood next to anyone.",
          },
          {
            tone: "charm",
            label: "Ask for a report on it, in his style",
            prompt: "“Write me a report afterwards. Short. ‘Hour one: told the truth. Report ends.’”",
            reply: "*A breath that is almost a laugh.* “Hour one: told the truth. Hour two: they did not desert me.” *Quieter:* “I shall hope to write that one.”",
            thought: "He made me laugh with a death roster in my hand. I didn’t know a man could do that kindly.",
          },
          {
            tone: "villain",
            label: "Tell him to name who held the pen",
            prompt: "“They wrote three thousand of your men into a grave. Tell your legions who holds the pen.”",
            reply: "“I will.” *His voice goes very quiet, the field voice.* “And then I will ask them, as I should have asked myself, whose orders they wish to follow.”",
            thought: "I came here for an answer to ‘why’. He gave me a name to aim it at.",
          },
        ],
      },
      {
        title: "The Marquis Asks for the Baton",
        sight: "Black only at the root now, the rest of it bent hard toward your own",
        scene:
          "*The Star Marquisate comes down from the clouds in full state: forty retainers in starsteel, the banners of twenty generations, and at their head the Marquis himself, Ling Xiao’s elder brother, who has never before set foot in a lower realm.*\n\n" +
          "*He halts on the Celestial Martial Arena before the whole Cloud Legion and holds out a gloved hand.*\n\n" +
          "“The marshal’s baton. The house strikes your name from the register at sunset unless you return, accept the Tribunal’s pardon and take your post. Twenty generations have done their duty. You will not be the one who didn’t.”\n\n" +
          "*Ling Xiao looks at the hand. Then at you. You say nothing; it is not your answer to give.*\n\n" +
          "“Brother,” *he says.* “Why?”\n\n" +
          "*The Marquis blinks.* “Why what?”\n\n" +
          "“Why should I go back? Give me the reason. Not the order. The reason.”\n\n" +
          "*The Marquis opens his mouth. He has twenty generations of answers, and not one of them is a reason. The silence stretches until the legion begins, very quietly, to grin.*\n\n" +
          "*Ling Xiao unhooks the baton from his belt and lays it in his brother’s hand, gently.* “That was my answer at Riverbend too. Take the baton. Strike the name. I’ll keep the banner.”\n\n" +
          "*He turns his back on the family standards and walks to stand at your side. Three thousand halberds ground behind him like a single drum.*",
        options: [
          {
            tone: "noble",
            label: "Offer the Marquis your hospitality",
            prompt: "“My lord, stay the night. Your brother drills my disciples at dawn. You should see what your house made.”",
            reply: "“He won’t stay,” *Ling Xiao says, low.* “But he looked at the drill ground. Twice. Our father never looked once.”",
            thought: "My brother looked. It’s a start. Twenty generations didn’t manage that much.",
          },
          {
            tone: "charm",
            label: "Complain that the legion is grinning",
            prompt: "“Marshal, your men are grinning at a Marquis. Discipline has collapsed.”",
            reply: "“Completely.” *He doesn’t turn round.* “I’ll put them on extra drill. They will grin through that too.”",
            thought: "Struck from twenty generations of the register today, and I am trying not to laugh.",
          },
          {
            tone: "villain",
            label: "Hand the Marquis a reason to take home",
            prompt: "“My lord, here’s a reason for your register: the Tribunal sold your brother’s life. Ask what it sold yours for.”",
            reply: "“Cruel,” *Ling Xiao says, watching his brother go pale,* “and true. He’ll ask. We Lings always ask, eventually.”",
            thought: "He gave my brother the question I needed two hundred years to find. I hope he finds it faster.",
          },
        ],
      },
      {
        title: "No Death Owed",
        sight: "Violet from root to end, and tied to no one",
        scene:
          "*New Riverbend has a gate, a bakery and a bell that rings the hours badly. At dusk Ling Xiao finds you on the hill above it, where the two of you read four hundred names, and sits without asking.*\n\n" +
          "“There is a question I haven’t asked,” *he says.* “I’ve been afraid of it. I’d like to ask it now, while the bell is ringing and I can pretend not to hear the answer.”\n\n" +
          "*You wait.*\n\n" +
          "“What colour is my thread?”\n\n" +
          "*You look. Since the day he knelt on your threshold it has been black: a debt written to Heaven, owed in his own blood on a coronation floor. You watched the knot to Jiang Wuya slip, and the three thousand threads behind it come untied one by one as his legion chose.*\n\n" +
          "*Tonight the last of the black lets go, like ash lifting off a hearth when the door opens, and beneath it is a colour you know from your own hands. Violet. Tied to no hero, owed to no one.*\n\n" +
          "“Violet,” *you say.* “The same as mine.”\n\n" +
          "*He does not move. Down in the valley the bell finishes, three strokes late.*\n\n" +
          "“Then no one is owed my death.” *His voice is perfectly level.* “I had assumed I would spend my life repaying it. I find I can simply live it.” *He looks at you sidelong.* “Next to you, brother. If the post is open.”",
        options: [
          {
            tone: "noble",
            label: "Clasp his forearm, brother to brother",
            prompt: "“The post was always open. Live loudly, brother. Riverbend should hear you laugh once.”",
            reply: "“Once, perhaps. I will need practice.” *His grip is hard as starsteel.* “You’ll tell me when I get it wrong.”",
            thought: "Twenty generations died owing Heaven. I am the first Ling who owes nothing but a friend.",
          },
          {
            tone: "charm",
            label: "Challenge him to Go at the bakery",
            prompt: "“Come down to the bakery. I’ll buy, and then I’ll beat you at Go.”",
            reply: "“The baker doesn’t know who I am. Keep it that way.” *He rises.* “And you won’t beat me. I have a great deal more time to practise now.”",
            thought: "Time. I have time. I keep turning the word over like a stone I found in my boot.",
          },
          {
            tone: "villain",
            label: "Tell him Heaven now owes him",
            prompt: "“No one is owed your death. Heaven, though, owes you four hundred lives. We’ll collect.”",
            reply: "“Together,” *he says,* “and in the open. I have done enough in the dark on other men’s orders.”",
            thought: "He speaks of collecting from Heaven as if it were a tax office. I’ve served far worse masters than that tone.",
          },
        ],
      },
    ],
  },

  // ===================================================================================
  // MO QING · the blindfolded star-oracle (gold: Heaven's herald to Jiang Wuya)
  // ===================================================================================
  {
    companionId: "moqing",
    start: "gold",
    role: "the oracle who hands Jiang Wuya his prophecy",
    sight: "A thin gold thread, worn like a herald’s ribbon, tied to Jiang Wuya’s brighter gold",
    rumour: "“The charts name you the Devouring Star: the era’s last calamity, the shadow that eats heroes’ halos.”",
    steps: [
      {
        title: "The Stars Around the Devourer",
        sight: "Gold still, but loose, as if the knot at Jiang Wuya’s end was tied in haste",
        scene:
          "*Mo Qing has the true astrolabe on the ridge under a moonless sky, his fingers on its rings, and he is frowning, which on him is a small event.*\n\n" +
          "“Young master, describe the stars nearest your own.”\n\n" +
          "*You do. A scatter of small, dull lights, the kind every chart leaves unnamed: the stars of ordinary people.*\n\n" +
          "“Now describe them as they were last spring.” *He taps the rim.* “I kept notes. Forgive me.”\n\n" +
          "*You compare. He listens, tapping a slower and slower rhythm.*\n\n" +
          "“The Starfall charts call you the Devouring Star,” *he says at last.* “A devourer’s sky is always the same. The little lights around it gutter. Its neighbours go dark one by one, and the charts call it fate.” *His blindfolded face turns toward the sect below, where a lamp still burns in the outer disciples’ hall.* “Yours are brighter. Every one. A cook. Two sweepers. A boy from the border villages who will, I think, live to be very old.”\n\n" +
          "*He lays both hands flat on the astrolabe, as if to steady it.* “Seven hundred years, and I have never seen a calamity make its neighbours shine. Either the charts are wrong, or the word is.”\n\n" +
          "“Which do you think?”\n\n" +
          "*He smiles, gentle and wry.* “I think I recalibrated the wrong instrument seventy years ago.”",
        options: [
          {
            tone: "noble",
            label: "Offer him the small stars’ names",
            prompt: "“They have names. I’ll tell you every one, if you’ll chart them.”",
            reply: "“A chart of cooks and sweepers.” *He taps a slow, pleased rhythm.* “The Starfall Court would faint. Begin with the cook.”",
            thought: "He knows the names of the small stars. The devourers I have charted never learned a single one.",
          },
          {
            tone: "charm",
            label: "Suggest you were the nearest dark patch",
            prompt: "“Perhaps the Starfall Court needed a villain and I was simply the nearest dark patch.”",
            reply: "“The nearest dark patch.” *He laughs into his sleeve.* “Young master, seven hundred years of verse have described you, and none of it was that honest.”",
            thought: "Calamities do not joke about their own reviews. I am fairly sure of this.",
          },
          {
            tone: "villain",
            label: "Say bright neighbours make a better harvest",
            prompt: "“A wise farmer keeps the field around him green. Bright neighbours, better harvest.”",
            reply: "“Hm.” *His fingers pause on the rim.* “You say it like a devourer. Your stars say it like a gardener. I shall go on trusting the stars.”",
            thought: "He hides his kindness behind a harvest. The founder’s disciples said he did that too.",
          },
        ],
      },
      {
        title: "Whose Light Went Out",
        sight: "Gold tarnished through, knotted where a hundred dimmed stars hang off it",
        scene:
          "*He came home from the Citadel tapping a delighted rhythm. Three nights later it has gone slow and uneven, and he asks you to describe a star he cannot read by memory: your own.*\n\n" +
          "*It is dimmer. Not much. A finger’s width of light gone from its edge. He makes you describe it twice, then a third time, as if the words might change.*\n\n" +
          "“A prophecy is paid for,” *he says.* “I always knew it in theory. Heaven speaks through the oracle, and the Script settles the cost somewhere below, out of sight.” *His hand finds the astrolabe and does not tap.* “When I moved that star, the cost should have fallen on the oracle who moved it. On me. It fell on you.”\n\n" +
          "“I asked for the change,” *you say.* “It was mine to pay.”\n\n" +
          "*He turns his face to the lower provinces, where the small stars are.* “Seven hundred years of prophecies. Do you know, young master, I never once looked to see whose light went out when I spoke? A village here. A ferryman there. I told myself it was written.”\n\n" +
          "*He tilts his head, listening to some sky only he can hear.*\n\n" +
          "“You could have let it fall on me. Or on some poor nameless light below. That is what Heaven does. That is what I did, for seven centuries, without looking.” *His fingers are not quite steady on the rings.* “You sent the bill to yourself.”",
        options: [
          {
            tone: "noble",
            label: "Tell him the light was well spent",
            prompt: "“A finger’s width of light for an old friend’s safety. I’d pay it every night.”",
            reply: "“Old friend.” *He taps once, very softly.* “Do not say such things to a blind man at midnight, young master. He has no way to hide his face.”",
            thought: "The founder paid for his disciples the same way. The stories said so. I didn’t believe the stories.",
          },
          {
            tone: "charm",
            label: "Call it a vain star that needed humbling",
            prompt: "“It was a vain star anyway. It could stand to be humbled.”",
            reply: "“Vain.” *A reluctant laugh escapes him.* “I shall enter it in my notes: the Devouring Star, slightly dimmer, entirely unrepentant.”",
            thought: "He jokes about his own light going out. I have known emperors who wept over a grey hair.",
          },
          {
            tone: "villain",
            label: "Swear Heaven will pay it back in full",
            prompt: "“Heaven took a finger’s width from me. In time I’ll take the whole sky from it.”",
            reply: "“I believe you.” *His rhythm quickens, fast and bright.* “And for the first time in seven hundred years, I find I should like to watch.”",
            thought: "Seven hundred years I served the sky. I have just agreed to help rob it. I feel twenty.",
          },
        ],
      },
      {
        title: "The Era’s Last Reading",
        sight: "Gold only where it was tied; the rest turning, slowly, toward your star",
        scene:
          "*Every era the Righteous Alliance asks the great oracle of the day to read the era’s last page aloud, so the sects may know what Heaven intends and act on it. This era fifty sect masters have gathered in the Star Hall of the Upper Citadel and asked for Mo Qing by name. They want the Correction around Cloudpeak confirmed. They have brought swords.*\n\n" +
          "*You go with him, and stand among the servants at the back.*\n\n" +
          "*He climbs the oracle’s dais in his faded star-robes, blindfolded, and the hall goes silent.*\n\n" +
          "“You wish to hear the last page,” *he says pleasantly.* “The erasure. The villain struck from the sky, and all of you made righteous for helping.”\n\n" +
          "*Fifty sect masters lean forward. He unties the blindfold and lets it fall.*\n\n" +
          "“I looked. Two hundred years I didn’t dare, and this season I looked.” *His old eyes are clear and very amused.* “There is no erasure. There is a gap where it should be, in the shape of a man who refuses. Heaven has not written your crusade. If you march on Cloudpeak, you march on your own authority, and I would not.”\n\n" +
          "*Uproar. A sect master demands his oracle’s seal.*\n\n" +
          "*Mo Qing takes it from his belt and tosses it to him underhand.* “Keep it. I am Cloudpeak’s astrologer now. We do our own stars.”\n\n" +
          "*He walks out through the servants’ door, tapping a jaunty rhythm on your arm.*",
        options: [
          {
            tone: "noble",
            label: "Thank him for the reading",
            prompt: "“That was the truest reading the Star Hall has heard in an era. Thank you, Mo Qing.”",
            reply: "“It was the first one I enjoyed.” *He ties the blindfold loosely back on.* “Seven hundred years of solemnity, and it turns out the truth is rather funny.”",
            thought: "He thanked me by name, in a corridor, as if I had done him a kindness. I did. Finally.",
          },
          {
            tone: "charm",
            label: "Ask how long he rehearsed the last line",
            prompt: "“‘We do our own stars.’ How long did you practise that?”",
            reply: "“Since the Drunken Abbot,” *he admits.* “I have waited seventy years for an audience that deserved it.”",
            thought: "He caught me rehearsing. Of course he did; the whole world has been rehearsing at him since before the Annals began.",
          },
          {
            tone: "villain",
            label: "Note which sect masters reached for swords",
            prompt: "“Eleven of them touched their hilts. I counted. Name them for me tomorrow.”",
            reply: "“Twelve.” *A thin smile.* “The one in green did it under his sleeve. I may be blind, young master. I am not deaf.”",
            thought: "An oracle who tells the young master which enemies flinched. I think I have found my true calling.",
          },
        ],
      },
      {
        title: "The Colour of the Nameless Star",
        sight: "Violet, the same as the nameless star he climbed a mountain to follow",
        scene:
          "*Mo Qing pours the midnight blend for two, and this time he pours yours first. He has done it on purpose since the night of the rite, to annoy you.*\n\n" +
          "“There is a thing I have never asked,” *he says.* “Seven hundred years I read stars. I never once learned to read threads. That was always your gift, young master, not mine.” *He turns his cup.* “What colour was mine, the night I came to your gate?”\n\n" +
          "“Gold. Thin. Tied to Jiang Wuya like a messenger’s ribbon.”\n\n" +
          "“Heaven’s herald.” *A dry little laugh.* “Apt. And now?”\n\n" +
          "*You look. Through the seasons you have watched the gold tarnish, loosen and turn. Tonight, as he waits with his hands folded round his cup, the last of it flakes away like gilt off an old frame, and the thread beneath is violet: the colour of your own, the colour of the nameless star he followed here.*\n\n" +
          "*You tell him.*\n\n" +
          "*He sits very still. Then, slowly, he unties the blindfold and looks not at the sky but at you.*\n\n" +
          "“Ten thousand years my line kept a name for a man no one remembered,” *he says.* “We thought that was our whole purpose.” *His eyes are wet and bright.* “It seems the purpose was to end up the same colour as him.”\n\n" +
          "*Overhead your star burns a little brighter than it did.*",
        options: [
          {
            tone: "noble",
            label: "Raise your cup to his line",
            prompt: "“To every disciple who kept the name. You were the last of them, and the best.”",
            reply: "“The last of them, and the first of something else.” *He touches his cup to yours.* “I am still getting used to being something else. I like it more each night.”",
            thought: "The disciple line ends tonight in a cup of tea. It is the happiest ending I have ever read.",
          },
          {
            tone: "charm",
            label: "Accuse him of pouring first on purpose",
            prompt: "“You poured mine first again. You’re doing it to annoy me.”",
            reply: "“Entirely,” *he says serenely.* “The stories say the founder was always served first, and always grumbled. I am keeping to the text.”",
            thought: "He grumbles at being served like an elder, as I grumbled at my master. We are even.",
          },
          {
            tone: "villain",
            label: "Ask him to chart the Scribe’s blind spots",
            prompt: "“Off the Script, you see what it can’t hide. Chart me the Scribe’s blind spots.”",
            reply: "“I began last week.” *He taps a quick, gleeful rhythm.* “It has a great many. It never imagined it would need to look behind itself.”",
            thought: "Violet, and plotting with my brother against the sky. My master would be scandalised. My master would be thrilled.",
          },
        ],
      },
    ],
  },

  // ===================================================================================
  // EMPRESS HUA QING ✦ · Upper Citadel (red: written to crown Jiang Wuya and retire, moved)
  // ===================================================================================
  {
    companionId: "huaqing",
    start: "red",
    role: "Jiang Wuya",
    sight: "A red thread from her crown, down the Verdict Stair, to Jiang Wuya’s waiting gold",
    rumour: "“Cang’s demon from the lower realm: a sect master with stolen luck and a very pretty bow.”",
    steps: [
      {
        title: "The Quarter-Hour",
        sight: "Red still, but slack, as if the hand at the far end forgot to pull",
        scene:
          "*Every conqueror who has taken the Verdict Stair has been left alone in the Cloud Hall for a quarter of an hour. It is an old courtesy and an older test. Empress Hua Qing has watched every one through a lattice in the gallery, and every one has done the same thing: climbed the dais and tried the Cloud Throne for size.*\n\n" +
          "*Tonight she watches you.*\n\n" +
          "*You cross the hall. You look at the throne for perhaps three breaths. Then you turn your back on it, sit down on the lowest step, and unroll the Tribunal’s verdict scrolls its guards dropped in their flight.*\n\n" +
          "*Grand Chancellor Lü, at her elbow, whispers,* “Majesty, he is reading.”\n\n" +
          "“I can see that, Chancellor.”\n\n" +
          "*You read for the whole quarter-hour. Twice you take a brush from your sleeve and mark something. When the bell sounds you roll the scrolls up neatly and wait, standing, for her to enter.*\n\n" +
          "*Later she sends for the scrolls. The marks sit beside names: a lower-realm village condemned as demonic, a family of herb farmers sentenced for a Son of Destiny’s convenience, an old archivist who disappeared. In each margin, in a hand she does not know: ‘Review.’*\n\n" +
          "*The Empress of the Upper Heavens sits a long while with the scrolls across her knees.*\n\n" +
          "“Cang told me a demon was coming,” *she says to nobody.* “He did not tell me it would be literate.”",
        options: [
          {
            tone: "noble",
            label: "Ask to review the marked verdicts with her",
            prompt: "“Those verdicts were Heaven’s convenience, not justice. I’d like them reviewed, with you.”",
            reply: "“With me.” *Her face does not move.* “You conquered my stair and now you ask leave to read my archives. I shall have to think what that makes you.”",
            thought: "He sat on the lowest step. Three thousand years, and no conqueror ever thought of the lowest step.",
          },
          {
            tone: "charm",
            label: "Admit the throne looked uncomfortable",
            prompt: "“The throne looked uncomfortable, Majesty. The step was warmer.”",
            reply: "“It is uncomfortable. I had it made so, to keep me awake.” *The barest pause.* “You are the first to notice. I find I mind less than I ought.”",
            thought: "He guessed the throne’s one secret in three breaths. I dislike being guessed. I seem to enjoy it.",
          },
          {
            tone: "villain",
            label: "Say you were counting Cang’s debts",
            prompt: "“I wasn’t being virtuous. Every name in those scrolls is a debt Cang owes. I was counting.”",
            reply: "“Counting.” *Something sharpens behind her eyes.* “So was I, for a thousand years. Bring your tally to my next audience. We shall compare.”",
            thought: "Virtue I would have distrusted. A ledger of Cang’s debts I understand perfectly.",
          },
        ],
      },
      {
        title: "The Thunder Terrace",
        sight: "Red, knotted at the root to a second thread, long since cut",
        scene:
          "*On the east rim of the Citadel lies a terrace of black jade, marked by a long star-shaped scorch that no polishing has ever lifted. Here, a thousand years ago, Wen Jue met a tribulation that should have been gentle, and did not walk away.*\n\n" +
          "*The Empress brings you there alone, without a guard.*\n\n" +
          "“You read threads,” *she says.* “Read this.”\n\n" +
          "*Your Fate Sight finds it at once: an old thread, faded almost to nothing, lying across the scorch. It was not burned through, as lightning burns. It was cut, clean, like a line struck out with a ruler. And at the cut, faint as a watermark, the Script’s own note.*\n\n" +
          "*You read it to her word for word, because she would know if you softened it.* “That the Empress stand alone when the Saint-Son comes, and be moved.”\n\n" +
          "*Hua Qing does not move.*\n\n" +
          "“It widowed me a thousand years in advance,” *she says at last,* “so that a boy would find me lonely enough.” *Her voice is perfectly level. Her hand on the jade rail is white.*\n\n" +
          "“This era’s page has a part for me too,” *you say.* “The villain storms the Cloud Hall and burns your court, so the boy can avenge it.”\n\n" +
          "*She turns her head.* “And?”\n\n" +
          "“I took the stair. I left your court standing.”\n\n" +
          "*She opens her mouth, and closes it, and looks down the stair at her court, every window lit, as if counting them.*",
        options: [
          {
            tone: "noble",
            label: "Stand on her windward side and wait",
            prompt: "“Take as long as you need, Majesty. I’ll keep the wind off.”",
            reply: "“The wind has never troubled me.” *She stays exactly where she is, a hand’s breadth from your sleeve.* “Keep it off anyway.”",
            thought: "He did not comfort me. He stood where the wind was. Wen Jue would have done the same.",
          },
          {
            tone: "intimate",
            label: "Cover her white-knuckled hand on the rail",
            prompt: "“Let go of the rail, Majesty. It has held on long enough for both of you.”",
            reply: "*Her fingers uncurl, one by one, and do not quite leave yours.* “No one touches the Empress’s hand without leave.” *A breath.* “You will note that I have not withdrawn it.”",
            thought: "The jade was cold. His hand wasn’t. I have been cold so long I mistook it for dignity.",
          },
          {
            tone: "villain",
            label: "Promise that Cang will answer for the ruler",
            prompt: "“The Script held the pen. Cang held the ruler. Both will answer to me, and to you.”",
            reply: "“To us.” *The word comes out like a seal pressed into wax.* “Then I shall be there. I have dressed for a great many funerals. I should like to dress for a verdict.”",
            thought: "For a thousand years I suspected. Today I know, and the man who told me is already sharpening the answer.",
          },
        ],
      },
      {
        title: "Moved Twice",
        sight: "Red pulled taut toward Jiang Wuya, then falling slack as she turns to you",
        scene:
          "*Jiang Wuya comes to the Cloud Hall in the Saint-Son’s white, with a scroll of Heaven’s gold in his hands and a page of the Script shining faintly in his eyes. The whole court is assembled; you sit in the single chair below the throne.*\n\n" +
          "“Majesty.” *He bows, beautifully.* “Heaven has written that the Empress of the Upper Heavens, moved by my destiny, shall stand at my side and set her crown in my keeping. I have come for what is mine.” *He smiles at you kindly, as at a scene about to end.* “The villain may stay and watch. That too is written.”\n\n" +
          "*The Empress lets the silence lengthen until it creaks.*\n\n" +
          "“Chancellor Lü. How long have I sat this throne?”\n\n" +
          "“Three thousand years, Majesty.”\n\n" +
          "“And in three thousand years, how many times has the Empress been moved?”\n\n" +
          "“Once, Majesty.”\n\n" +
          "*She rises. She descends the dais, one step, two, three, and stops: not before the Saint-Son, but beside your chair.*\n\n" +
          "“Twice,” *she says.* “Write it down. Heaven may have the details: neither time by a boy.”\n\n" +
          "*Jiang Wuya’s scroll shakes. The page in his eyes stutters and goes dark.* “It is written,” *he says, very young all at once.* “You were written for me.”\n\n" +
          "“Then Heaven should have asked me. Chancellor, see the Saint-Son out. Gently. He has had a long morning.”\n\n" +
          "*You rise and bow to him with perfect courtesy. It is the bow that finishes him.*",
        options: [
          {
            tone: "noble",
            label: "Tell the court the choice was hers alone",
            prompt: "“Let the Annals say the Empress chose. Not Heaven, not I. She did.”",
            reply: "“Generous.” *She does not look at you; the court is watching.* “Also accurate. I may make you a minister for it. You would hate it.”",
            thought: "He handed the choice back to me before my whole court. Most men would have taken the credit and the crown.",
          },
          {
            tone: "charm",
            label: "Murmur a question about the first time",
            prompt: "“Twice, Majesty? The court will wonder who the first was.”",
            reply: "“The court may wonder.” *Under her breath, crisp as frost:* “You may not. You were there when I wrote his name.”",
            thought: "He nearly made me laugh in open court. I shall have to think of a suitable punishment. Something slow.",
          },
          {
            tone: "villain",
            label: "Advise her to let the boy keep his scroll",
            prompt: "“Let him keep his scroll, Majesty. Every time he reads it, he’ll remember this morning.”",
            reply: "“Cruel.” *A thin, approving curve of her mouth.* “And economical. He reads it nightly, I am told. Let it be a very long education.”",
            thought: "The boy walked out holding Heaven’s promise like a cracked cup. I did not lift a finger. Neither did he.",
          },
        ],
      },
      {
        title: "Nobody’s Page",
        sight: "Violet, the colour of the lotus smoke still hanging in the Cloud Hall",
        scene:
          "*The Chancellor has gone to the vault with the plain cup, and the kitchen girl has gone home to be famous for the rest of her life. The incense has burned down. Violet smoke still drifts among the dragon pillars, unhurried, like courtiers with nowhere to be.*\n\n" +
          "*The Empress has kept the other cup, the one with the thumbprint, and turns it in her fingers.*\n\n" +
          "“Before I swore, you told me what you saw,” *she says.* “A thread from my crown, all the way down the Verdict Stair, to a boy. Tell me what you see now. Exactly. I shall know if you are kind.”\n\n" +
          "*You look. The red is gone: not torn, not cut the way Wen Jue’s was cut, but let go of, as a hand lets go of a rail. What remains rises from her straight as a column of smoke and is the colour of the smoke itself, the colour of your own. Violet, tied to no stair, no Saint-Son and no page.*\n\n" +
          "“Violet,” *you say.* “Unwritten. Nobody’s.”\n\n" +
          "*She sets the thumbprinted cup on the jade arm of the throne, exactly where she once wrote a name in ash.*\n\n" +
          "“For three thousand years,” *says the Empress,* “I have known every morning what Heaven expected of me before I rose.” *Very dry, not quite steady.* “Tomorrow I shall wake and have to decide. How appalling.” *A pause.* “Stay for breakfast. I may need advice.”",
        options: [
          {
            tone: "noble",
            label: "Promise to come as an equal",
            prompt: "“I’ll come to breakfast as I came to the oath, Majesty. Beside you, not below.”",
            reply: "“See that you do. I have had a chair made at my own level.” *Crisp.* “This morning. It is very uncomfortable. You will love it.”",
            thought: "An equal at breakfast. Three thousand years of banquets, and it is breakfast that frightens me.",
          },
          {
            tone: "charm",
            label: "Point out that she looks pleased",
            prompt: "“For someone appalled, Majesty, you look remarkably pleased.”",
            reply: "“I am an Empress. I may look any way I like.” *She does not quite hide the curve of her mouth.* “Today, apparently, I like this.”",
            thought: "He saw me smile and said so aloud. I have exiled men for less. I did not even consider it.",
          },
          {
            tone: "intimate",
            label: "Take the cup and warm her hands",
            prompt: "“Give me the cup a moment. Your hands are cold.”",
            reply: "*She lets you take it, and lets you keep her hands between yours in the empty hall.* “Not tonight,” *she says softly, a breath from your mouth.* “I have waited three thousand years. I intend to enjoy waiting a little longer.”",
            thought: "Nobody’s thread. Nobody’s page. And yet I find myself choosing, very deliberately, whose hands.",
          },
        ],
      },
    ],
  },

  // ===================================================================================
  // SAINTESS XING LAN ✦ · Starfall Court (gold: Heaven's own Daughter of Destiny)
  // ===================================================================================
  {
    companionId: "xinglan",
    start: "gold",
    role: "Heaven’s own Daughter of Destiny, the prize of every era",
    sight: "A gold thread so bright it aches, woven into every hero’s page at once",
    rumour: "“Page nine hundred and four: the villain of Cloudpeak covets Heaven’s Daughter, and dies of it. Very tedious.”",
    steps: [
      {
        title: "Nobody Invited Me",
        sight: "Gold still, but flickering where the draft keeps rewriting her line",
        scene:
          "*Heng’s charts are broken. The draft hangs over the Starfall Court in moving starlight, and Xing Lan, at her observatory window, already knows tonight’s page. She has read it nine hundred times.*\n\n" +
          "*‘The villain, victorious, climbs to the observatory, breaks its door, and claims Heaven’s Daughter as his spoil.’*\n\n" +
          "*She has dressed for it. She has chosen which knife.*\n\n" +
          "*He does not come.*\n\n" +
          "*She looks down. The victor of the Starfall Court is sitting on the bottom stair of her spire with his back to the door, sharing a pot of tea with Star-Maiden Rou and two kitchen girls, and asking what rice costs in the floating markets.*\n\n" +
          "*Above her the draft flickers. ‘The villain climbs to the observatory.’ He pours more tea. ‘The villain, impatient, climbs.’ He asks Rou about her mother. ‘The villain…’*\n\n" +
          "*For the first time in five centuries Heaven’s draft is revising in front of her, and losing.*\n\n" +
          "*At the end of three hours she sends Rou down with a note: ‘Why haven’t you come up?’ Rou climbs back with one line, in a hand Xing Lan has never seen in any draft.*\n\n" +
          "‘Nobody invited me.’\n\n" +
          "*She reads it eleven times. Then she sets down the knife, sits on the floor beside the window, and watches the bottom of the stair until dawn.*",
        options: [
          {
            tone: "noble",
            label: "Send word that the door is hers to open",
            prompt: "“Tell the Saintess the door is hers. I’ll wait until she opens it, or doesn’t.”",
            reply: "“I haven’t decided,” *she calls down from the window, which is in no draft at all.* “Stay where you are.”",
            thought: "Hers to open. Five hundred years, and every door in my life was opened from the other side.",
          },
          {
            tone: "charm",
            label: "Call up that there’s a cup for her",
            prompt: "“The tea is good and the rice prices are fascinating. There’s a cup for you.”",
            reply: "“Rice prices,” *she says from the window, quite loud and quite cold.* “I foresaw sieges, sonnets and a knife fight. Not rice.” *She does not close the shutter.*",
            thought: "I could go down. Nobody wrote whether I would. That is the most frightening sentence I own.",
          },
          {
            tone: "villain",
            label: "Say a villain who breaks doors is dull",
            prompt: "“Tell her a villain who breaks doors is a dull villain. I prefer to be asked.”",
            reply: "“He prefers to be asked.” *She reads it twice.* “Insufferable. The draft keeps trying ‘arrogant’, and arrogant doesn’t fit.”",
            thought: "Heaven drafted a brute. Heaven has never met him. I begin to suspect Heaven has never met anyone.",
          },
        ],
      },
      {
        title: "Lessons Prepared in Advance",
        sight: "Gold, cracked, with three old black threads sewn into it like stitches",
        scene:
          "*The stolen hour has become a habit. Tonight, inside it, she speaks of Bao, Lu Wen and Mei-mei.*\n\n" +
          "*She does it the way she does everything, in order and without mercy to herself. A stablehand, a scholar, a girl who braided her hair. Three centuries, three escapes, three accidents she watched from the observatory window.*\n\n" +
          "“I stopped after Mei-mei. They died because I wouldn’t be what I was written to be. I won’t make that trade again.”\n\n" +
          "*Your Fate Sight has rested on her thread since she began. Three knots in it, black, sewn in like stitches. Old stitches. Too old.*\n\n" +
          "“When did Bao first help you run?” *you ask.*\n\n" +
          "“The year I turned ninety.”\n\n" +
          "“His thread was marked black at his birth. Lu Wen’s, the day he entered the Court. Mei-mei’s, years before she ever touched your hair.” *You hold her gaze.* “Heaven didn’t kill them because you ran, Xing Lan. It wrote their deaths first, then let you run into them. A lesson, prepared in advance.”\n\n" +
          "*She goes white to the lips.*\n\n" +
          "“It sent me the same bill once,” *you say.* “Obey, or the people near you pay. I sent it back. I have been sending it back all this era. When it aims at the people around me, I stand where it’s aiming.”\n\n" +
          "*She stares at you. For once she cannot finish your sentence.*",
        options: [
          {
            tone: "noble",
            label: "Tell her the guilt was a forgery",
            prompt: "“You didn’t kill them. Heaven wrote them dead first and handed you the guilt.”",
            reply: "“Handed me the guilt.” *Her voice is very small and very precise.* “Five hundred years I carried a forgery. I should have checked the hand.”",
            thought: "Not mine. Not my fault. I shall have to read that a thousand times before I believe it.",
          },
          {
            tone: "intimate",
            label: "Hold out your hand across the tea",
            prompt: "“Give me your hand. It’s shaking, and you can’t foresee what I’ll do with it.”",
            reply: "*She gives it, and you only hold it.* “That,” *she says unsteadily,* “was a terrible line. I didn’t see it coming at all.”",
            thought: "He held my hand and did nothing else. Heaven’s drafts have never once imagined restraint.",
          },
          {
            tone: "villain",
            label: "Promise Heaven will pay for all three",
            prompt: "“Heaven drafts its lessons in advance. So do I. It will pay for Bao, Lu Wen and Mei-mei.”",
            reply: "“Then draft carefully.” *Her eyes go cold and clear as winter starlight.* “I shall proofread.”",
            thought: "Proofreading Heaven’s ruin. At last, a use for five hundred years of reading.",
          },
        ],
      },
      {
        title: "Heaven’s Daughter Retires",
        sight: "Gold flaking away in the starlight, the thread beneath turning toward your hand",
        scene:
          "*Every morning for five hundred years Heaven’s Daughter has stood on the Meteor Terrace and read the day’s draft aloud, and the Starfall Court has done what she read. This morning the terrace is crowded: star-maidens, astrologers, and a delegation of Righteous Alliance elders, come to hear Heaven’s Daughter pronounce the villain of Cloudpeak’s doom in person. They were promised it. It is in the draft.*\n\n" +
          "*You stand among them in a plain robe. Nobody has noticed.*\n\n" +
          "*Xing Lan steps to the rail, her palms still nicked from the glass, and the starlight draft unrolls above her.*\n\n" +
          "“‘In this hour,’” *she reads,* “‘Heaven’s Daughter declares the villain of Cloudpeak accursed, and keeps to her page.’” *She stops.*\n\n" +
          "*The terrace waits. The draft waits.*\n\n" +
          "*She lifts the Daughter’s star-diadem from her hair, five hundred years of it, and lays it on the rail.*\n\n" +
          "“Heaven’s Daughter is retired,” *she says, clear enough to reach the lowest terrace.* “She has read enough. Elders, if you want Heaven’s orders, read them yourselves.” *She hands the eldest the draft-scroll. Starlight script cannot be read by anyone Heaven has not chosen. To him it is blank.*\n\n" +
          "*Above her the draft rewrites the line three times, faster each time. On the fourth it simply stops.*\n\n" +
          "*She turns, finds you in the crowd at once, and finishes nobody’s sentence.* “You’re late,” *she says.* “I didn’t foresee it. Come up.”",
        options: [
          {
            tone: "noble",
            label: "Bow to her, and not to the diadem",
            prompt: "“Saintess Xing Lan. I don’t believe we’ve been introduced without the title.”",
            reply: "“We haven’t.” *She glances at the diadem on the rail, then back at you.* “Xing Lan. Reader, retired. I have no idea what I do now. Isn’t it marvellous?”",
            thought: "He bowed to me, not the diadem. Nobody has ever been able to tell us apart before.",
          },
          {
            tone: "charm",
            label: "Offer the elders a lamp to read by",
            prompt: "“Elders, perhaps a lamp would help. Or a Daughter. I’m told there’s a vacancy.”",
            reply: "“Don’t,” *she says, and her mouth is trembling, not with tears.* “If I laugh on this terrace the Court will think the sky has fallen.”",
            thought: "The elders went red, then grey. One sentence and a lamp. I may be in some difficulty about him.",
          },
          {
            tone: "intimate",
            label: "Climb up and take her nicked hands",
            prompt: "“You read one line and stopped. That took more nerve than breaking glass.”",
            reply: "*She lets you take her hands before the whole Court.* “It took five hundred years,” *she murmurs.* “Don’t let go yet. The draft is still watching, and I want it to see.”",
            thought: "Let it watch. Let it try to write this. It can’t; I didn’t know I would do it.",
          },
        ],
      },
      {
        title: "A Page She Can’t Read",
        sight: "Violet, the one colour that has never appeared in any of Heaven’s drafts",
        scene:
          "*The meteors are finished. The lamps on the lower terraces go out one by one, and the catalogue lies open on the rail at tonight’s entry: ‘alone’ struck through, her own words in the margin beside it.*\n\n" +
          "*She does not look up at the sky. She has looked up at it every night of her life.*\n\n" +
          "“I want to try something,” *she says.* “Don’t help.”\n\n" +
          "*She closes her eyes and reads ahead, as she always has, into the next page of her own life. You watch her face. You watch her thread.*\n\n" +
          "*For five hundred years it has been gold: bright as a prize, woven into every hero’s page at once, so that whichever one won the era would find her waiting at the end of it. Tonight the gold thins like leaf rubbed from a picture frame, and the thread beneath shows through, the colour of the lotus smoke still curling at the rail. The colour of yours. Violet, woven into no one’s page at all.*\n\n" +
          "*She opens her eyes. They are wet, and astonished.*\n\n" +
          "“There’s nothing there,” *she whispers.* “My next page. I can read everyone’s but mine.” *She presses her knuckles to her mouth.* “Five hundred years, and I don’t know what I’ll say next.”\n\n" +
          "*You tell her what you see: violet.*\n\n" +
          "“Your colour.” *Then, very carefully, as if testing ice:* “I didn’t foresee that either.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the page is hers alone",
            prompt: "“Then nobody reads it first. Not Heaven. Not even you.”",
            reply: "“Not even me.” *She laughs, shaky.* “That is the worst idea I have ever heard. I want it more than anything.”",
            thought: "Nobody reads my next page first. I shall have to live it to find out. Like everyone else. Like him.",
          },
          {
            tone: "charm",
            label: "Wager she says something foolish next",
            prompt: "“I’ll wager the next thing you say is something foolish.”",
            reply: "“Certainly not. I am Heaven’s… I was Heaven’s…” *She stops, flustered, and begins to laugh.* “Fine. You win. That was foolish.”",
            thought: "I tripped over my own title. Five hundred years without a stumble, and I tripped. Gloriously.",
          },
          {
            tone: "intimate",
            label: "Lean close enough that she must guess",
            prompt: "“Then guess what I’ll do next. You can’t.”",
            reply: "*She tilts her face up a breath from yours, eyes half-closed, and waits, and does not know.* “I can’t,” *she whispers.* “It’s unbearable. Don’t you dare hurry.”",
            thought: "Not knowing was my nightmare for five centuries. Tonight it is the most beautiful thing I own.",
          },
        ],
      },
    ],
  },

  // ===================================================================================
  // MATRIARCH CHI YUE ✦ · Crimson Eclipse Abyss (black: the oldest Correction mark)
  // ===================================================================================
  {
    companionId: "chiyue",
    start: "black",
    role: "the old witch at the top of the stair, slain by Heaven’s final hero",
    sight: "A thread black as the scar she tore, the oldest Correction mark you have ever seen",
    rumour: "“The Script says the boy came back a villain at last. Good. I’ve waited ten thousand years for a villain I could use.”",
    steps: [
      {
        title: "Names for Borrowed Faces",
        sight: "Black still, but worn shiny in one place, like a blade someone keeps testing",
        scene:
          "*The Echo Legion has fallen back up the wound. What it left on the rubble-islands is ash and ink and pale borrowed faces, slowly coming apart in the red light.*\n\n" +
          "*Chi Yue watches from her throne with a cup of eclipse-wine, waiting for the part she has looked forward to for ten thousand years: the boy, back at last as the villain Heaven always wanted, walking among his enemies’ remains and laughing.*\n\n" +
          "*He walks among them. He does not laugh.*\n\n" +
          "*He kneels beside one Echo after another, the ones that still have faces, and looks at each until he knows it. Then he says a name. Not the Echo’s: the hero’s whose face it wears, the young man the Script built, spent and threw away. He closes its eyes before the ink takes it.*\n\n" +
          "“Lin Feng.” *A pause.* “Chu Tianming.” *Then older names, from eras she remembers and he should not.*\n\n" +
          "*Blood-Banner Marshal Tu clears his throat.* “Matriarch. Is he… mourning them?”\n\n" +
          "“Be quiet, Tu.”\n\n" +
          "*Her wine has gone warm in her hand.*\n\n" +
          "*Thirty thousand years she has watched villains made, and she knows the recipe: grief turned to hunger, hunger turned to a blade. She planned for a blade. She has a very fine plan for a blade.*\n\n" +
          "*This one is closing the eyes of the boys who were written to kill him.*\n\n" +
          "“Ten thousand years,” *she murmurs,* “and the boy still hasn’t learned to gloat.”",
        options: [
          {
            tone: "noble",
            label: "Tell her they were the Script’s victims too",
            prompt: "“They were written to die for a story, like everyone else here. Someone should say their names.”",
            reply: "“Someone.” *She drinks the warm wine anyway.* “Thirty thousand years, boy, and the someone is always you. It is very irritating.”",
            thought: "I wanted a blade. I got a man who mourns the sword that was swung at him. I can’t decide whether I’ve been cheated.",
          },
          {
            tone: "charm",
            label: "Ask whether you have ink on your face",
            prompt: "“You’re staring, Matriarch. Have I got ink on my face?”",
            reply: "“Ash. Left cheek.” *She does not offer to wipe it.* “Leave it. It suits you better than righteousness did.”",
            thought: "He caught me watching. Ten thousand years ago he’d have blushed. He only smiled. Worse.",
          },
          {
            tone: "villain",
            label: "Claim you learn faces to kill them twice",
            prompt: "“They’ll be back. I like to know whose face I’m breaking the second time.”",
            reply: "“Liar,” *she says, delighted.* “A good one. You closed their eyes, boy. Tu saw it. I saw it. Heaven saw it, and it will be furious.”",
            thought: "He plays the villain for my benefit. Thirty thousand years, and someone finally lies to me kindly.",
          },
        ],
      },
      {
        title: "The Page for Chi Lian",
        sight: "Black, and near its end a red knot someone else once tried to pull tight",
        scene:
          "*Coming down the tomb ladder, the Matriarch is in a good mood, which in her is a weather event. So you choose the moment, and say the name she does not allow.*\n\n" +
          "“Chi Lian.”\n\n" +
          "*She stops on the rung above you. The red light stops pulsing.*\n\n" +
          "“You have not been given leave, boy.”\n\n" +
          "“No. But you’ve listened to her steam for three hundred years, and you’ve never read her page.” *You tell her anyway. The Script’s page for the Crimson Lotus Gorge: a flower-reaper’s heir named Chu Tianming, given peach-blossom luck to walk into the deepest spring, win the dangerous Chi blood’s heart and put it on a leash. Her granddaughter, written as a trophy, so that Heaven could at last tame the line it never tamed in her.*\n\n" +
          "*The ladder creaks under her grip.*\n\n" +
          "“I could have let the page run,” *you say.* “It cost me nothing. Instead I wrote a paper ward on Lantern Night, one that lets a heart choose for itself, and hung it in her Gorge. She chose. He arrived on schedule, sword drawn, and found her laughing at him.”\n\n" +
          "*A long silence.* “Laughing?”\n\n" +
          "“Laughing.”\n\n" +
          "*The Matriarch of the Crimson Eclipse rests her forehead against the rung of a dead Monarch’s ladder and laughs until her shoulders shake. It does not sound entirely like laughing.*\n\n" +
          "“It went after the girl,” *she says into the wood,* “because it could never catch me.”",
        options: [
          {
            tone: "noble",
            label: "Offer to carry a word to the Gorge",
            prompt: "“If you ever want her to hear something from you, I know the road.”",
            reply: "“Do you.” *Her voice is dangerously quiet. Then, quieter still:* “Not yet, boy. Thirty thousand years have made me a coward about exactly one door.”",
            thought: "He offered to carry a letter I haven’t written. I have written it. Three hundred years ago. He can’t know that. Can he?",
          },
          {
            tone: "charm",
            label: "Tell her the girl laughs like her",
            prompt: "“She laughs like you, you know. Same pitch. It frightened Chu Tianming badly.”",
            reply: "“Of course it did. It’s a very good laugh.” *She wipes her eyes with the back of her wrist, unashamed.* “It frightened two Monarchs before him.”",
            thought: "The child laughs like me. Heaven wrote her a leash and she laughed at it. That is my blood. That is mine.",
          },
          {
            tone: "villain",
            label: "Say Heaven was right to fear her blood",
            prompt: "“It went after your blood because it feared it. Let’s show it that it was right to.”",
            reply: "“Careful, boy.” *But her eyes have gone crimson and pleased.* “You are starting to sound like someone I’d have liked thirty thousand years ago.”",
            thought: "He speaks of Heaven fearing my blood like a man who means to give it cause. I approve. Enormously.",
          },
        ],
      },
      {
        title: "Heaven’s Offer at Her Table",
        sight: "Black at the root, pulling free of its knot and leaning toward your chair",
        scene:
          "*The chair at the far end of her table has been yours for three days when Heaven sends a herald to sit facing it.*\n\n" +
          "*It comes up the wound under a white flag: an Echo, wearing the face of the first Immortal Monarch, the man on whose tomb she drinks. It bows.*\n\n" +
          "“Chi Yue. Heaven tires of this war. Its offer: your Correction lifted, your thread made clean, the way above opened to you at last. Thirty thousand years of exile, ended.” *Its borrowed eyes turn to you.* “The price is small. Deliver the villain bound to the rim, and climb.”\n\n" +
          "*On the ledges the exiles stop drinking. Every one of them knows the Matriarch’s old plan, because she has boasted of it for millennia: one day Heaven would make a villain sharp enough to cut its own sky, and she would use him for the key and climb over him.*\n\n" +
          "*Chi Yue laughs, softly.*\n\n" +
          "“It’s a very good offer. I would have made it myself. I did make it, boy, in my head, the day you came up my rubble.” *She rises.* “Tell your master I had a plan to spend him, and I’ve changed it. I’m keeping him. He’s far too expensive to spend.”\n\n" +
          "*She tips her wine over the Echo’s borrowed face. It runs like ink.*\n\n" +
          "“And tell the old man,” *she adds, sitting back down,* “he still has no sense of humour.”",
        options: [
          {
            tone: "noble",
            label: "Thank her for confessing the plan aloud",
            prompt: "“You told your whole court you meant to use me. That was braver than refusing.”",
            reply: "“Braver, and far more fun.” *She looks at you down the length of the table.* “You’re not even angry. Thirty thousand years, and I still can’t get a rise out of you.”",
            thought: "I confessed a betrayal at my own table and he thanked me for it. Heaven never could have written him.",
          },
          {
            tone: "villain",
            label: "Ask what price she’d have taken",
            prompt: "“Out of curiosity, Matriarch, what price would you have taken for me?”",
            reply: "“The sky,” *she says at once.* “And now that I’ve seen what you cost, boy, the sky looks cheap.”",
            thought: "He asked my price like a merchant and smiled like a thief. I want to keep him and fight him. Both, daily.",
          },
          {
            tone: "intimate",
            label: "Walk the length of the table to her throne",
            prompt: "“That chair faces yours. I’d rather sit closer, now that I’m not for sale.”",
            reply: "*She lets you come all the way to the throne, then stops you a breath short with one finger at your chest.* “Not yet, boy. I said I was keeping you. Keeping is slow. Savour it.”",
            thought: "One finger, and he stopped. Thirty thousand years, and the most powerful thing in this Abyss is his restraint.",
          },
        ],
      },
      {
        title: "The Oldest Black",
        sight: "Violet, bright against the scarlet wound, and held by no one’s hand",
        scene:
          "*The exiles have gone back to their islands, and the wound still hisses where two goblets of wine went into it. Chi Yue sits on the lip of the rock with her legs over thirty thousand years of nothing, as if it were a garden wall.*\n\n" +
          "“Well, boy?” *She doesn’t look round.* “You’ve been staring at my thread since I poured.”\n\n" +
          "*You sit down beside her.*\n\n" +
          "*When you first saw it, it was the oldest black you had ever seen: not a Correction mark laid on a thread but the thread itself, dyed through, as if Heaven had written her ending before it wrote her name. Tonight the black is coming away in flakes, like old lacquer in a fire, drifting up into the scar. What lies beneath is not grey, nor gold, nor Heaven’s red. It is violet. Yours.*\n\n" +
          "“Violet,” *you say.*\n\n" +
          "*For once her goblet is empty and she does not call for more, which in thirty thousand years has rarely happened.*\n\n" +
          "“Every era it wrote me the same scene. The old witch at the top of the stair. I’ve read it so often I know where I’m meant to fall.” *Her mouth twists.* “I kept the stair just to spite it.”\n\n" +
          "*She laces her fingers through yours without asking and looks up at the wound she made.*\n\n" +
          "“It seems I never needed to tear the whole sky. Only one thread.” *A low, wicked laugh.* “Don’t you dare tell anyone I said something sentimental.”",
        options: [
          {
            tone: "noble",
            label: "Promise her the climb, side by side",
            prompt: "“When we climb, Matriarch, it won’t be over you or under you. Beside.”",
            reply: "“Beside.” *She tastes the word like an old vintage.* “Ten thousand years ago you wouldn’t stand beside me. You’ve improved, boy. Considerably.”",
            thought: "Beside. Not a key, not a weapon, not a footstool. The one thing I never thought to plan for.",
          },
          {
            tone: "charm",
            label: "Threaten to tell everyone, Chi Lian first",
            prompt: "“I’ll tell everyone. Chi Lian first.”",
            reply: "“You would.” *Her eyes go crimson, and very fond.* “Do it, then. I should like to see her face. I should like that a great deal, boy.”",
            thought: "My granddaughter’s name in his mouth, and I didn’t throw him off the rock. Violet makes one soft.",
          },
          {
            tone: "intimate",
            label: "Kiss her knuckles over the abyss",
            prompt: "“Then I’ll say something sentimental instead, and you can’t stop me.”",
            reply: "*She lets you lift her hand to your mouth, eyes half-lidded, her thumb brushing your lip.* “Thirty thousand years, and nobody ever dared begin with the hand.” *A slow, wicked smile.* “Clever boy. Now you’ll have to work your way up.”",
            thought: "He kissed my hand over the abyss like a boy at a lantern fair. I may let him finish what he started.",
          },
        ],
      },
    ],
  },
];
