// Unwritten arcs (types.ts): Queen Leng Shuang, Dugu Xue, Yan Ming, Tie Shan, War-Queen Feng Ling.
// Leng Shuang and Feng Ling are realm sovereigns (steps follow her realm won, then her three court stages);
// the others join at the gate (steps follow Tales I to IV and their bond scenes).
import type { UnwrittenArc } from "./types";

export const UNWRITTEN_F: UnwrittenArc[] = [
  /* ------------------------------------------------------------------ Queen Leng Shuang */
  {
    companionId: "lengshuang",
    start: "red",
    role: "Qin Haoran’s destined consort",
    sight: "A red thread pulled taut from her crown to Qin Haoran’s, stiff with frost",
    rumour: "“The upstart of Cloudpeak covets thrones. The star-readers say he will come for Ours by the ninth snowfall.”",
    steps: [
      {
        title: "Wages and a Chair",
        sight: "Red still, but thinning where it crosses the frozen lake, like ice in a thaw",
        scene:
          "*Frostveil is allied to Cloudpeak now, and the Frozen Citadel has spent a week bracing for the price. The star-readers’ almanac was very clear: the villain, victorious, would demand the Queen’s hand on the ninth snowfall, and her throne with it. The ministers have drafted three replies. The Snow Guard has sharpened everything.*\n\n*You ask for the quarry crews’ back wages. You ask that Marshal Yan’s soldiers draw rations from the citadel granaries. You ask for a chair.*\n\n*Queen Leng Shuang regards you from the ice throne for a silence long enough to frost the windows.*\n\n“That is the whole of it?”\n\n*You confirm that it is. The chair, you add, need not be comfortable.*\n\n“We have read every prophecy written about you, Sovereign. They are long, and detailed, and they agree.” *Her gauntleted fingers tap once on the armrest.* “None of them mentions wages. None of them mentions chairs.”\n\n*Her eyes move past you to the proclamation that still hangs in the hall, gold on blue silk, naming her destined consort and her destined surrender in the same breath.*\n\n“Either the stars are wrong,” *she says,* “or you are playing a longer game than We can see. We dislike both.” *A pause.* “We will watch you until We know which.”\n\n*She does. All evening. You feel it on the back of your neck like snowfall.*",
        options: [
          {
            tone: "noble",
            label: "Say you came for the wall, not the crown",
            prompt: "“A throne is a cold seat, Majesty, and I have one already. I came for your wall, not your crown.”",
            reply: "“A conqueror who refuses spoils is either a saint or a liar.” *Her eyes narrow.* “You do not look like a saint.”",
            thought: "He left the crown on my head and took a chair. I cannot find the trap. I will keep looking.",
          },
          {
            tone: "charm",
            label: "Tell her the stars have poor taste in villains",
            prompt: "“Your star-readers wrote me very greedy, Majesty. I’m only greedy about chairs.”",
            reply: "*The corner of her mouth does not move. It very nearly does.* “Impertinence is not in the prophecy either. We are making a list.”",
            thought: "A list of things the stars got wrong. It is already longer than I would like.",
          },
          {
            tone: "villain",
            label: "Let her wonder whom you are playing against",
            prompt: "“Watch closely, then. The game is long, Majesty, and you are not the one I’m playing against.”",
            reply: "“Not Us.” *Her gaze flicks, very briefly, to the blue silk on the wall.* “Then We shall watch whom you are playing against instead.”",
            thought: "He looked at the proclamation when he said it. Not at my throne. At the stars.",
          },
        ],
      },
      {
        title: "A Footnote in Her Own Death",
        sight: "Red, but torn at the knot where the Script wrote her last winter for his sake",
        scene:
          "*The hour of silence is over. You passed it as you pass most things in her throne room: drinking tea. The court has gone. The Queen has not dismissed you.*\n\n“You claim to read the Script.” *She does not look at you.* “Read Us Our page.”\n\n*You lay two fingers on the ice of the armrest and let her see what your Fate Sight sees.*\n\n*The ninth snowfall. The frozen lake. A swordsman with an honest face, a queen on her knees in the snow, a wedding the bards will sing for a century. Then, beneath it, in a hand so small it is nearly an afterthought: In the consort’s darkest hour, the Queen spends her last winter to warm his wound.*\n\n*And in the margin, a line item: Border legion, three thousand. Unrationed. Cost of the wedding guard. Accepted.*\n\n*The frost on the floor stops spreading. For a long moment the Queen of Frostveil does not breathe.*\n\n“A footnote.” *Her voice is very level.* “We are a footnote in Our own death.”\n\n*Then her eyes go to the margin, and to you.* “Marshal Yan’s men. You fed them on the road, before you spoke to him. Before you spoke to Us.” *A pause.* “The page had already paid for them with their lives. You refused the bill.”\n\n“…Why?”",
        options: [
          {
            tone: "noble",
            label: "Say they were never a cost",
            prompt: "“Because three thousand men are not a cost, Majesty. Neither are you.”",
            reply: "*Frost creeps along the armrest under her gauntlet.* “Ten years, and not one minister has told Us what We are not.” *Her gauntlet tightens on the armrest.* “Say it less often. We may come to rely on it.”",
            thought: "Not a cost. Not a footnote. I will need to hear it twice more before I believe it.",
          },
          {
            tone: "charm",
            label: "Tell her you dislike stories with short endings",
            prompt: "“I’ve read a great many endings, Majesty. Yours was badly written. I’d like to see a better draft.”",
            reply: "“You speak of Our death like an editor.” *A breath that is almost, not quite, a laugh.* “Very well. We shall be a long book.”",
            thought: "He wants a longer book. So, it seems, do I. I had not known that until tonight.",
          },
          {
            tone: "villain",
            label: "Admit you would rather rob the Script than pay it",
            prompt: "“I never pay Heaven’s bills, Majesty. I prefer to steal the ledger.”",
            reply: "*Her eyes narrow, glacial and interested.* “A thief, then.” *A pause.* “Steal Ours. We authorise it. That is all.”",
            thought: "I have just commissioned a burglary of Heaven. My uncles would have fainted. Good.",
          },
        ],
      },
      {
        title: "The Queen Says I",
        sight: "The red twists loose from Qin Haoran’s and bends, glinting, toward yours",
        scene:
          "*The star-readers return to court the week after the second duel, bringing a fresh proclamation and Qin Haoran. Whatever the lake left him, whether freedom, an ordinary life or a debt to you, the Script has borrowed his mouth for one more afternoon. His eyes shine a gilt not his own.*\n\n*He kneels below the ice throne before the whole court: ministers, the Snow Guard, Ying Xue at the door with her hand on her bow.*\n\n“Majesty. Twice the ice refused me. The stars say the third time is destiny’s.” *He holds out his hand.* “You are my fated consort. Come down.”\n\n*The court waits for the frost. It does not come.*\n\n*Queen Leng Shuang rises. She does not descend. The back of the hall leans in to hear her.*\n\n“I have been told my fate four times. By three uncles, and by the stars.” *The ministers stiffen: the Queen has said I, before them, for the first time in ten years.* “No one asked me. So hear it once. I do not choose you, Qin Haoran. I choose him.”\n\n*Her gauntleted hand points at you.*\n\n*The gilt goes out of the swordsman’s eyes like a lamp in wind. He looks to the high windows for his stars. It is noon. There are none.*\n\n*You rise, bow to him courteously, and tell him his cousin is waiting at the gate with a warm cloak and a very sharp sabre.*",
        options: [
          {
            tone: "noble",
            label: "Thank her before the whole court",
            prompt: "“Frostveil’s Queen has chosen. I’m honoured to be chosen by someone who could have frozen me.”",
            reply: "“You were never in danger.” *A pause, for the court’s benefit.* “Much.”",
            thought: "I said it before all of them. The walls did not fall. The ice did not crack. Only I did, a little.",
          },
          {
            tone: "charm",
            label: "Help the swordsman to his feet, kindly",
            prompt: "“Up you get, Qin Haoran. The floor is cold, and her answer is kinder than the stars ever were.”",
            reply: "*She watches you lift her destined consort by the elbow, courteous as a host.* “You humiliate a man by being kind to him.” *Almost approving.* “We shall study the technique.”",
            thought: "He gave the swordsman back his dignity and took his destiny in the same gesture. Terrifying. Admirable.",
          },
          {
            tone: "villain",
            label: "Ask the star-readers to write it down exactly",
            prompt: "“Star-readers, write it down exactly. The Queen said I. Heaven will want the wording.”",
            reply: "*The star-readers’ brushes shake. The Queen does not quite smile.* “Yes. Your best hand. Then go and count snowflakes on the outer passes until you are accurate.”",
            thought: "Let Heaven read my answer in their ink. I hope it stings.",
          },
        ],
      },
      {
        title: "A Colour Not in the Prophecy",
        sight: "Violet, the colour of the glacier sky the minute before the first star",
        scene:
          "*The hidden warm room behind the throne is small, and its hearth is the only fire in the Frozen Citadel no minister has ever seen. Jade lotus smoke curls over the coals. The blood orchid burns slow and red.*\n\n*Queen Leng Shuang has just sworn herself to you, bare-handed, her right gauntlet on the mantel beside her crown. Her fingers are still in yours. They are very cold.*\n\n“Tell me what colour I am.” *Not We. She does not seem to notice.* “Ying Xue says you see it. Do not soften it.”\n\n*You look.*\n\n*For ten years the thread from her heart has run red and rigid to a swordsman she never chose, frost-stiff, pulling. Tonight it hangs slack. And as you watch, where her bare fingers lie in your palm, the red drains out of it like dye out of snow, and something else comes in: violet, deep and clear, the colour of the glacier sky the minute before the first star.*\n\n*No hand holds the other end. No page.*\n\n*You tell her.*\n\n*She is silent so long the lotus burns down.* “Violet,” *she says at last.* “There is no such colour in the prophecy.”\n\n*She turns her face toward yours, close enough that the frost on her lashes melts, and stops a breath short.*\n\n“Not tonight,” *she murmurs.* “I would like to choose that too. On a day of my own.”",
        options: [
          {
            tone: "noble",
            label: "Promise her the day will be hers",
            prompt: "“Then every day after this one is yours to choose. I’ll wait for the one you pick.”",
            reply: "“You will wait.” *Her fingers stir in yours.* “Every suitor the stars sent Us came to collect. You will wait. For Us. For me. I find I like the sound of it.”",
            thought: "No page holds me now. Only his hand, and that I chose.",
          },
          {
            tone: "charm",
            label: "Tell her violet suits a queen of silences",
            prompt: "“Violet suits you, Majesty. Red was always too loud for a woman who speaks in silences.”",
            reply: "*The corner of her mouth moves, and stays moved.* “Flattery.” *A pause.* “We permit it. Once. That is all.”",
            thought: "I despise flattery. I would like him to say it again.",
          },
          {
            tone: "intimate",
            label: "Warm her hand between yours and stay",
            prompt: "“Let me keep this hand a while longer. The rest can wait for your day.”",
            reply: "*She lets you fold both palms around hers, and closes her eyes.* “Stay,” *she says, as if issuing a border order.* “Until the fire is out. That is all.”",
            thought: "My hand in his and my thread my own. Tonight that is enough.",
          },
        ],
      },
    ],
  },

  /* -------------------------------------------------------------------------- Dugu Xue */
  {
    companionId: "duguxue",
    start: "red",
    role: "Duan Lie’s blade-bride",
    sight: "Red, wound round her own sword hilt, its loose end knotted to Duan Lie’s",
    rumour: "“They say you’re the man Heaven hates most. Then you’re either the strongest blade alive or the easiest kill.”",
    steps: [
      {
        title: "Looking for the Monster",
        sight: "Red still, but fraying at the hilt, as if the grip-wrap had come loose",
        scene:
          "*You are crossing the outer courtyard after midnight when Dugu Xue drops off the roof with her sword drawn and no warning at all. This is not a spar. She means it, the way she means everything.*\n\n*Three exchanges. On the third your fingers rest on her wrist, and her blade is in your other hand. You turn it, check the edge, tell her the grip is wrapped too tight for a wet night, and hand it back hilt-first.*\n\n*Then you walk on, because the medicine in your sleeve is getting cold.*\n\n*She follows. Of course she follows. Through a gap in the shutters she watches the demon of Cloudpeak, the man every inn in the Wastes says eats his disciples, sit on the edge of a cot in the outer dormitory and spoon ginseng broth into a coughing gate-sweeper of sixteen, and tell him a very bad joke, and wait until he sleeps.*\n\n*When you come out, she is sitting on the step with her sword across her knees.*\n\n“I came at you to kill.” *Flat.* “You fixed my grip.” *She glares at the shutters.* “And then that. The Wastes say you’re a monster. I came all this way to fight the monster.”\n\n*She stands, close, studying your face like an opponent’s guard.*\n\n“Where is he? I’ve been looking for a month, and all I keep finding is this.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the boy needed it more than a duel",
            prompt: "“The boy had a fever. You had a bad grip. I dealt with both.”",
            reply: "“Both.” *She snorts.* “You put me on the same list as a sick sweeper.” *A pause, oddly pleased.* “Fine. Higher on the list next time.”",
            thought: "He tended my edge and the boy’s fever with the same hands. I don’t know what to do with that.",
          },
          {
            tone: "charm",
            label: "Say the monster only comes out for duels",
            prompt: "“The monster only comes out for duels, Lady Dugu. Bring a better grip and you might meet him.”",
            reply: "*Her grin flashes, wolfish.* “Promise?” *She rewraps the hilt on the spot, looser.* “Tomorrow. And don’t you dare fix anything.”",
            thought: "If there’s a monster in there, I want it. If there isn’t, I want to know what’s in its place.",
          },
          {
            tone: "villain",
            label: "Ask her who needs you to be a monster",
            prompt: "“Rumours are written by people who need me to be a monster. Ask yourself who.”",
            reply: "*She goes still, the way she does before a strike.* “Somebody writes the rumours.” *Her eyes narrow.* “I’ve never wanted to cut a rumour before.”",
            thought: "Somebody wrote him a monster. Somebody wrote me something too. I can smell it.",
          },
        ],
      },
      {
        title: "Sad in the Right Shape",
        sight: "Red, torn half through where her brother’s thread was cut to sharpen hers",
        scene:
          "*The night after the Tomb, she comes to your door with her brother’s broken sword and a jar of sorghum spirit, and doesn’t drink any of it.*\n\n“The tablet said a hundred children.” *She sits on your floor, back to the wall.* “Was he one line? Or less?”\n\n*You don’t lie to her. You let her see.*\n\n*The page is short. A hundred names in a column, ninety-nine of them crossed through with the same stroke, as if by someone bored. Beside one, a note in the margin: The twin falls at the last door; the blade-bride learns grief, and keeps his sword. Beneath that: Her own blade breaks, so that she carries his.*\n\n*Dugu Xue reads it the way she reads an opponent’s opening, without blinking. Then she looks at the broken sword in her lap.*\n\n“My sword broke because it was written to.” *Her voice is very even.* “He died so I’d be sad in the right shape.”\n\n*She laughs, and it cracks down the middle, and she lets it.*\n\n“You knew this the day I walked through your gate. You could have pointed me at Duan Lie like a spear and let Heaven’s whetstone do the work. Anyone else would have.” *She turns her head.* “You told me his words instead. So the fight would be mine.”\n\n*She sets the jar between you.*\n\n“Why?”",
        options: [
          {
            tone: "noble",
            label: "Say no one should be anyone’s whetstone",
            prompt: "“Because you were sharpened on a hundred children. I won’t add a single name to that list.”",
            reply: "*She stares at the floor.* “Ninety-nine.” *Then, roughly:* “And me. I was on it too, wasn’t I. You crossed me off.”",
            thought: "He won’t use me. Everyone uses a good blade. I don’t know whether to hit him or stay.",
          },
          {
            tone: "charm",
            label: "Tell her a spear can’t drink with you",
            prompt: "“A spear doesn’t drink with me, or bet jars of sorghum against me. I wanted the whole woman.”",
            reply: "*She snorts into the jar at last.* “I haven’t lost that jar yet.” *A swallow.* “Whole woman. The Tomb stopped counting at the sword.”",
            thought: "He wanted the whole of me, not the edge. I’ll have to find out what the rest is.",
          },
          {
            tone: "villain",
            label: "Suggest she choose a bigger target",
            prompt: "“A spear thrown at Duan Lie is wasted. I’d rather you chose your own target. I have a suggestion.”",
            reply: "*Her grin comes back slowly, all teeth, and she tips the jar at the ceiling and the sky beyond it.* “Up there? Good. I’ve always wanted a fight that size.”",
            thought: "Not his spear. His second. That’s a different thing, and I think he knows it.",
          },
        ],
      },
      {
        title: "The Contract in the Ash",
        sight: "The red tears free of Duan Lie’s and whips, like a cut sword-tassel, to yours",
        scene:
          "*The evening after Ashfall Pass, three Dugu elders in grey walk into your camp below the pass with a red lacquer box. Behind them, arm in a sling, comes Duan Lie; whatever the plain of banners made of him, tonight the Script has lent him its voice again.*\n\n*Both camps come out to watch.*\n\n*The eldest elder opens the box: a betrothal contract on yellowed silk, sealed the year the Tomb door opened.* “The hundredth blade was promised to the war-god. A duel changes nothing.”\n\n“You beat me today,” *Duan Lie says, like a man reading.* “It doesn’t matter. It is written. You are my fated blade. Kneel, and come home.”\n\n*Dugu Xue looks at the contract. Then at you, by the fire with a cup of tea, not moving.*\n\n*She draws her brother’s broken sword and cuts the silk in half, top to bottom, through the seal.*\n\n“I was eleven when you signed this,” *she tells the elders, flat.* “Ninety-nine of us were dead.” *Then, to the war-god, loud enough for both ridges:* “I don’t kneel. I don’t go home. I stand next to him because I chose to, and if Heaven wants to argue, it can come down here and lose to me too.”\n\n*Duan Lie opens his mouth. There is no line.*\n\n*You pour him tea. Ashfall is cold at night, you tell him, and it’s a long walk back up.*",
        options: [
          {
            tone: "noble",
            label: "Bow to the elders and let her answer stand",
            prompt: "“Honoured elders, her answer is the only contract here. I’d take the box home before she cuts that too.”",
            reply: "*She grins at the elders over the two halves of the silk.* “Listen to him. He’s being polite. I’m not going to be.”",
            thought: "He let me cut it myself. Didn’t step in front of me once. That’s how I knew.",
          },
          {
            tone: "intimate",
            label: "Take her hand in front of both ridges",
            prompt: "“Then let both ridges see whose hand you chose.”",
            reply: "*She grabs your hand, hard, sword-calluses and all, and lifts it high like a won banner.* “There. Write that down, Heaven.” *Under her breath:* “Sloppy guard. Don’t let go.”",
            thought: "His hand in mine in front of everyone. I thought it would feel like losing. It feels like the first cut of a good fight.",
          },
          {
            tone: "villain",
            label: "Offer Duan Lie his next line",
            prompt: "“Forgotten your line, Duan Lie? I can tell you the next one. I know them all.”",
            reply: "*Dugu Xue laughs so hard she has to lean on your shoulder.* “He does. He really does.” *To the war-god, almost kindly:* “Go home. Neither of us is the villain you were promised.”",
            thought: "Heaven’s hero, out of words. I’ll remember his face when I’m old.",
          },
        ],
      },
      {
        title: "Nobody’s Blade",
        sight: "Violet, plain as unmarked steel, tied to nothing but her own choosing",
        scene:
          "*The nameless sword is finished. It lies across her knees on the Arena wall at midnight, plain steel, no inscription, still warm from Yan Ming’s quench.*\n\n“Ninety-nine names,” *Dugu Xue says.* “I said every one out loud today.” *She turns the blade so the moonlight runs down it.* “Look at me. The way you do. Tell me what it’s tied to now.”\n\n*You look.*\n\n*For nineteen years her thread has been wound round a sword hilt like a grip-wrap, red and tight, and from its end a knot ran to a war-god she never chose. The knot is gone; Ashfall cut that. Tonight the wrap itself is coming loose. Turn by turn it slides off the hilt, and as it falls clear of the steel the red goes out of it, and it is violet: clean as a fresh edge, tied to no blade, no tablet, no god. Only to the woman holding it.*\n\n*You tell her.*\n\n“Not even to the sword.” *A short, startled laugh.* “By the Tomb. Then what am I, if I’m not a blade?”\n\n*She leans back against your chest and tilts her face up, her mouth an inch from yours. Then she grins and stays there.*\n\n“No. Not tonight. Tonight I want to sit here and be nobody’s.” *Her fingers find yours on the hilt.* “Except my own. And yours, a bit.”",
        options: [
          {
            tone: "noble",
            label: "Remind her of the difference she named",
            prompt: "“You told me once: the woman who decided to fight beside me. I haven’t forgotten the difference.”",
            reply: "“Good.” *She bumps her head against your jaw.* “Because if you ever call me your blade, I’ll cut you. Lovingly.”",
            thought: "No page, no tablet, no war-god. Just a choice, and him, and it holds.",
          },
          {
            tone: "intimate",
            label: "Be her wall for the night",
            prompt: "“Then sit. I’ll be your wall till morning.”",
            reply: "*She settles back, sword across her knees, and hums the old four notes into the dark, then the rest, right this time.* “Don’t tell anyone I can sing.”",
            thought: "Nobody’s blade. My own woman. And I chose to lean back.",
          },
          {
            tone: "villain",
            label: "Warn her Heaven should be worried now",
            prompt: "“If you’re not a blade, you’re a swordswoman with a grudge. Heaven should be very worried.”",
            reply: "*Her grin flashes in the dark, wolfish and pleased.* “It should. I owe it for a hundred children, and I always pay my debts.”",
            thought: "Off the page, I can aim wherever I like. I like aiming up.",
          },
        ],
      },
    ],
  },

  /* -------------------------------------------------------------------------- Yan Ming */
  {
    companionId: "yanming",
    start: "black",
    role: "the smith who dies so Duan Lie’s halberd can be born",
    sight: "A black thread banked like a dying coal, wound into a halberd’s gold",
    rumour: "“Cloudpeak’s villain? The Wastes say he buys good smiths and works them till they crack, like cheap anvils.”",
    steps: [
      {
        title: "Hinges Before Swords",
        sight: "Black still, but warm at the edges, like an ingot left too near the fire",
        scene:
          "*A week into the new forge, the commissions board is full: every elder on the mountain wants a sword, a spear, a glaive with a very particular curve. You walk in, read the board, and pin a scrap of paper at the very top.*\n\n*Yan Ming squints at it.* “Twelve hoes for the lower terraces. One cracked wok, Spirit Kitchen. A hinge for the outer disciples’ schoolroom door.” *She turns.* “You’ve got the woman who forged Feng Ling’s war-crown, and you want hinges.”\n\n*You say the schoolroom door has banged all week and the students can’t hear their lessons. The swords can wait. Nobody is fighting this week.*\n\n*She stares at you, then at the board, then at you again, as if you were a blade that came out of the quench a colour she didn’t expect.*\n\n“The Wastes say you buy smiths and work them till they crack.” *She weighs the hinge stock in her palm.* “Every warlord who ever paid me wanted something that kills. Every one. Even the nice ones.”\n\n*She hammers out the hinge before her tea goes cold and fits it herself. You hear her laugh all the way up at the forge when the door closes without a sound.*\n\n*When she comes back she sits on the anvil, arms folded.* “All right, Sovereign. What are you? Because a monster doesn’t care about doors.”",
        options: [
          {
            tone: "noble",
            label: "Say keeping people comes before guarding them",
            prompt: "“Swords guard people. Hinges and hoes keep them. I’d rather start with keeping.”",
            reply: "“Keeping.” *She rubs soot along her jaw, thinking.* “My father used to say that. Then the warlords came, and nobody paid for keeping any more.”",
            thought: "He sounds like Da. That’s either very good or very dangerous.",
          },
          {
            tone: "charm",
            label: "Tell her you just like quiet doors",
            prompt: "“I’m a simple man, Mistress Yan. I like quiet doors and loud smiths.”",
            reply: "*Her laugh shakes the rafters.* “Simple! You’re as simple as a nine-fold blade.” *She pokes your chest.* “Fine. You get one loud smith. Don’t wear her out.”",
            thought: "Simple, my left boot. But he says it so sweetly I could almost believe him.",
          },
          {
            tone: "villain",
            label: "Admit you’re saving her for something greater",
            prompt: "“A smith like you is wasted on swords for elders. I’m saving you for something they couldn’t imagine.”",
            reply: "*Her grin falters for a breath, as if you’d pressed a bruise.* “Careful. The last thing saving me for greatness was a dream.” *Then, brightly:* “Make it something that isn’t a weapon, and you’ve got a deal.”",
            thought: "Saving me for something. The dream says that too. But the dream never once fixed a door.",
          },
        ],
      },
      {
        title: "Four Hundred and Twelve",
        sight: "Black, and knotted hard where a whole town’s grey threads were tied to hers",
        scene:
          "*The drinking contest is long over. Han Feng is still asleep under the quench trough. Yan Ming isn’t laughing any more.*\n\n“You showed me my page,” *she says, turning her cup.* “Show me the rest. The town. Don’t be gentle, Sovereign. I hate gentle.”\n\n*You show her.*\n\n*Emberthroat wakes on the page in a single sentence. Below it, a smaller one: Furnace Town, four hundred and twelve souls, is ash by morning; from the ash the Ember Halberd is drawn. No names. Her father’s bell is mentioned, though: it rings once as it melts, which the Script seems to find poetic.*\n\n*Yan Ming reads it the way she reads a cracked casting, slowly, looking for where the fault began.*\n\n“Four hundred and twelve.” *Her voice is steady; her hands aren’t.* “Old Gao the charcoal-burner. The twins who steal my apricots. Ma Lin, with her baby due in the spring.” *She sets the cup down very carefully.* “For a toy. For a boy’s toy.”\n\n*Then she frowns, because she is a smith, and smiths notice things.*\n\n“Those talisman-masters you sent to Furnace Town last month. To survey the hot springs.” *She turns to you.* “They’re cutting vent channels. Aren’t they.”\n\n*You admit they are.*\n\n“You could’ve let it burn and picked the halberd out of the ashes. Heaven’s best weapon, delivered.” *Her eyes are wet and furious.* “Why didn’t you?”",
        options: [
          {
            tone: "noble",
            label: "Say no weapon is worth a town",
            prompt: "“No blade is worth four hundred and twelve people. Not even Heaven’s.”",
            reply: "*She wipes her face with a sooty wrist and makes it worse.* “You counted them too. Didn’t you.” *A wet laugh.* “Of course you did.”",
            thought: "He knew the number before I did. He’d already started saving them.",
          },
          {
            tone: "charm",
            label: "Say somebody has to keep stealing her apricots",
            prompt: "“I’ve met those twins. Somebody has to keep stealing your apricots.”",
            reply: "*A laugh bursts out of her, half a sob.* “You smooth devil.” *She grabs your sleeve and holds on.* “Don’t you dare make me laugh right now. Do it again.”",
            thought: "He made me laugh at the end of the world. I’m going to forge that into something.",
          },
          {
            tone: "villain",
            label: "Say Heaven can go on wanting it",
            prompt: "“Heaven wants that halberd badly. I’d like it to go on wanting, and never get.”",
            reply: "*Her eyes narrow, and the smith’s grin comes back slowly.* “Spite.” *She nods.* “Good. Spite’s a fine fuel. Burns hot and long.”",
            thought: "Not just mercy, then. Spite too. I can work with spite.",
          },
        ],
      },
      {
        title: "Bring Your Own Anvil",
        sight: "The black cracks like cooling slag, and a thread of new heat leans toward yours",
        scene:
          "*Three days after Emberthroat, Furnace Town is still standing, still coughing ash, and still arguing about why.*\n\n*The Smiths’ Guild of the Wastes has called the town to the square under her father’s old bell-frame. On the steps an envoy of the Righteous Alliance, in clean white, reads from a scroll.*\n\n“…that the mountain was woken by the demon of Cloudpeak, who covets Heaven’s own weapon. The survivor, Mistress Yan Ming, will now bear witness to his crime.”\n\n*Four hundred faces turn to her. The guild-masters nod, encouraging. They have known her since she was a girl. They mean well. They are reading their lines.*\n\n*Yan Ming climbs the steps, soot in her hair, and unties her guild apron: red leather, the master’s apron, earned at twenty-two.*\n\n“Here’s my witness.” *Loud enough for the back rows.* “The mountain was written to eat me, and you with me. Old Gao. The apricot twins. Ma Lin’s baby. Every one of you. He’s the reason it didn’t.”\n\n*She folds the apron and lays it on the envoy’s scroll.*\n\n“The guild can keep that. From today my mark is struck at Cloudpeak. Anyone wants to call him a demon,” *she grins,* “bring your own anvil. I’m not lending you mine.”\n\n*Silence. Then, from the back, the apricot twins start to cheer, and it spreads.*",
        options: [
          {
            tone: "noble",
            label: "Tell her the town will always have its smith",
            prompt: "“Furnace Town will always have its smith. She just lives further up the mountain now.”",
            reply: "*She bumps your shoulder with hers, hard.* “Further up, and better paid.” *Quieter:* “I’ll come back every spring. Ma Lin’s baby needs a godmother who swears.”",
            thought: "I chose him in front of everyone I grew up with. My hands didn’t even shake. Much.",
          },
          {
            tone: "charm",
            label: "Promise to carve her words over the forge",
            prompt: "“‘Bring your own anvil.’ I may have that carved over the forge door.”",
            reply: "*Her laugh rings off the bell-frame.* “Carve it big.” *She hooks her arm through yours in front of the whole square.* “And let them see who I walked home with.”",
            thought: "The whole town watched me take his arm. Good. Let the rumours have something true for once.",
          },
          {
            tone: "intimate",
            label: "Brush the soot from her cheek before them all",
            prompt: "“You’ve soot on your cheek, Mistress Yan. Allow me.”",
            reply: "*She holds very still while you wipe it away, in front of four hundred people.* “Careful, Sovereign,” *she murmurs.* “That’s how rumours start.” *She doesn’t move away.*",
            thought: "Let them talk. It’s the first rumour about him I’d swear to myself.",
          },
        ],
      },
      {
        title: "Under the Bell",
        sight: "Violet, glowing steady as banked coals, held by no halberd and no mountain",
        scene:
          "*Long after the sect has gone to bed, Yan Ming sits on the beam beneath the new bell, boots dangling over Cloudpeak, a jug of amber ale between her knees.*\n\n“The Script had Da’s bell ring once while it melted.” *She looks up at the bronze.* “Poetic, it thought. This one rang nine times today and didn’t crack.” *She pats the beam.* “Come here. Look at me the way you do, and tell me straight. Am I still black?”\n\n*You sit. You look.*\n\n*For three years her thread has burned black and banked, wound tight into the gold of a weapon she was written to die making. The halberd is gone from it now, some other hand’s problem, flaw and all. What is left smoulders alone. And as you watch, beneath the bell she cast for a home instead of a grave, the black cools the way slag cools, and cracks, and falls away. Beneath it glows violet, steady as coals at the end of a good night’s work.*\n\n*No mountain holds it. No war-god. You tell her.*\n\n*She doesn’t laugh. She leans into your side, and her hand finds yours on the beam and squeezes, sooty and warm.*\n\n“Violet. Never forged anything that colour.” *She turns her face to yours, close enough to kiss, and stops.* “Not up here,” *she whispers, smiling.* “I’d fall off the beam. Ask me again by the forge.”",
        options: [
          {
            tone: "noble",
            label: "Tell her every year ahead is hers",
            prompt: "“The bell is yours. So is every year after this one. Spend them on whatever you like.”",
            reply: "“Whatever I like.” *She looks out over the sleeping mountain.* “Then I’d like a lot of years of this. Hinges. Hoes. You.”",
            thought: "A list of things that aren’t weapons. Best commission I’ve ever had.",
          },
          {
            tone: "charm",
            label: "Promise to ask again by the forge",
            prompt: "“By the forge, then. I’ll bring the ale. You bring that grin.”",
            reply: "*She laughs low, and the sound hums in the bronze above you.* “Deal. And Sovereign? Come hungry.”",
            thought: "He’ll ask. I’ll say yes before he’s finished. Good.",
          },
          {
            tone: "intimate",
            label: "Hold her steady on the beam",
            prompt: "“Then I’ll hold on. You won’t fall while I’m here.”",
            reply: "*She lets you, her head on your shoulder, her breathing slowing.* “I know,” *she says softly, as if it surprises her.* “I actually know.”",
            thought: "No dream tonight. Just the bell, and his arm, and the stars over a mountain I chose.",
          },
        ],
      },
    ],
  },

  /* -------------------------------------------------------------------------- Tie Shan */
  {
    companionId: "tieshan",
    start: "black",
    role: "Uncle Shan, written to die so Duan Lie’s blood can wake",
    sight: "A black thread lashed to Duan Lie’s like an anchor rope, drawn taut toward Ashfall",
    rumour: "“The Sect Master of Cloudpeak? Soldiers say he spends men like copper. I’ve served that sort before.”",
    steps: [
      {
        title: "The Last Heel of Bread",
        sight: "Black still, but the knot to Duan Lie’s has slipped a finger’s width",
        scene:
          "*The supply carts are three days late in the first snow, and Tie Shan has seen this before.*\n\n*He is already rationing the gate barracks in his head when the carts come grinding up the switchbacks at midnight, axles iced, mules steaming, and the man walking at the head of the first one, knee-deep in drift with a lantern, is the Sect Master of Cloudpeak.*\n\n*You unload with the porters. You hand out the bread at the gate yourself: guards first, then porters, then the outer disciples, then the mules get the broken crusts. You take the last heel of the last loaf and sit on the wall to eat it.*\n\n*Tie Shan sits down beside you without being asked, and chews his crust slowly, the way soldiers learn to in a siege, and says nothing.*\n\n“Told you about Grey Ford.” *He watches the snow.* “What I didn’t say: on day ninety the throne sent a herald. To ask why we’d eaten the horses.” *Knock, knock on the stone.* “Soldiers in the Wastes say you spend men like copper. I’ve served that sort. They eat first.”\n\n*He looks at the heel of bread in your hand, then at you, steadily.*\n\n“You ate last. You walked the carts up yourself, in the dark, where nobody’d see.” *A grunt.* “Either the soldiers are wrong, or you’re cleverer than any lord I ever served. Haven’t decided which.”",
        options: [
          {
            tone: "noble",
            label: "Say a wall is only as strong as its cooks",
            prompt: "“A wall’s only as strong as the people fed behind it. I learned that a long time ago.”",
            reply: "*He grunts, approving.* “Long time ago.” *He looks at you sideways.* “You keep saying that, for a man your age.”",
            thought: "Talks like an old soldier. Eats like one, too. Odd, in a face that young.",
          },
          {
            tone: "charm",
            label: "Offer him half the heel",
            prompt: "“Half the heel, Tie Shan? It’s mostly crust, but it’s honest crust.”",
            reply: "*He looks at the crust, then at you, and takes it with great seriousness.* “Honest crust.” *He chews.* “Had worse from generals.”",
            thought: "Shares his bread on a wall at midnight. Saint or clever villain, the bread tastes the same.",
          },
          {
            tone: "villain",
            label: "Admit fed soldiers remember who fed them",
            prompt: "“Fed soldiers remember who fed them, Tie Shan. I’m patient about collecting.”",
            reply: "*He snorts.* “Honest, at least.” *He finishes chewing.* “Lords who say that usually forget to feed you the second winter. We’ll see.”",
            thought: "Says it like a schemer, does it like a quartermaster. I’ll watch the second winter.",
          },
        ],
      },
      {
        title: "So the Boy Never Weeps",
        sight: "Black, and knotted so tight to the boy’s that the two threads bruise each other",
        scene:
          "*The stew pot is empty, the kitchen is dark, and Tie Shan is still sitting at the long table with Duan Lie’s two letters side by side under his big hands.*\n\n“Boy’s handwriting changed.” *He taps the second.* “This one’s too neat. Like someone else held the brush.” *He looks up.* “Show me, Sect Master. Show me what they did to him.”\n\n*You show him.*\n\n*The page has the boy at seventeen, handed ten thousand battles he never fought and a god’s certainty in place of his own. It has his armies, larger every morning after a victory, and in small print the villages that emptied to fill them. And at Ashfall Pass it has an arrow, and an old cook stepping into it, and a line: The war-god weeps, and his blood awakens; he does not weep again.*\n\n*Tie Shan reads it with one blunt finger, line by line, like a supply list.*\n\n“It wants him never to weep again.” *Very quiet.* “He cried three days over a dead dog when he was nine.” *A long silence.* “They’re killing me to kill that.”\n\n*He looks at you across the table.*\n\n“Easiest thing for you: put an arrow in the boy first. No war-god, no pass. Nobody’d blame the villain for doing a villain’s job.” *Knock, knock on the table.* “You haven’t. You’ve been working out how to keep us both breathing.”",
        options: [
          {
            tone: "noble",
            label: "Say the boy deserves to weep again someday",
            prompt: "“The boy deserves to cry over a dog again someday. I mean to see he gets the chance.”",
            reply: "*Tie Shan’s jaw works.* “So do I.” *He folds both letters together, carefully.* “Then I’d best not die. Lazy of me, otherwise.”",
            thought: "He wants the boy to keep his tears. No lord I served ever wanted anything that small, or that big.",
          },
          {
            tone: "charm",
            label: "Point out you would miss his stew",
            prompt: "“And lose the only cook on this mountain who makes stew for twenty? I’m not a fool, Tie Shan.”",
            reply: "*A low rumble that might be a laugh.* “Thirty, next time.” *He gets up and relights the stove.* “Sit. Talk of dying makes me hungry.”",
            thought: "He made a joke of it. Right thing. A soldier can’t chew grief, but he can chew stew.",
          },
          {
            tone: "villain",
            label: "Say you would rather steal Heaven’s whole page",
            prompt: "“Killing the boy is just the Script’s ending with a different knife. I’d rather steal its whole page.”",
            reply: "*He grunts, long and slow.* “Thief.” *Knock, knock.* “Steal it, then. I’ll hold the door while you do.”",
            thought: "A thief with honest reasons. I’ve held walls for worse men. Never for a better one.",
          },
        ],
      },
      {
        title: "Where Uncle Shan Stands",
        sight: "The black rope parts from Duan Lie’s, and its frayed end swings toward yours",
        scene:
          "*The herald arrives at the Grand Mountain Gate at noon, in Righteous Alliance white, a writ in one hand and a letter in the other, and asks for Tie Shan of Grey Ford by name, loudly, so the whole gate hears.*\n\n*Gate guards. Porters. A line of families on the switchbacks. Everyone stops.*\n\n“The Alliance offers Tie Shan, hero of Grey Ford and the Iron Gate, honourable release from the demon’s service.” *He holds up the letter.* “And the war-god writes: Come home, Uncle Shan. They say you serve a monster. Come and stand with me, where you belong.”\n\n*Tie Shan reads it twice. His thumb rests on the crooked, blotted characters: the boy’s own hand, this time.*\n\n*Then he picks up his shield, the one Dugu Xue cracked clean through at first snow, the one he refuses to replace, and plants it on the threshold, rim down, with a sound like a bell.*\n\n“Tell the Alliance: thirty years I held walls for men who forgot me. This one, the man came.” *His voice carries down the switchbacks without trying.* “Tell the boy: Uncle Shan stands here.”\n\n*He folds the letter into his breastplate, over his heart.*\n\n“And tell him there’s stew. Any night. Bring no spear.”\n\n*The herald goes white, then red, and leaves. On the switchbacks, raggedly, the families start to cheer.*",
        options: [
          {
            tone: "noble",
            label: "Stand on the threshold beside him",
            prompt: "“Then I’ll stand here too. A wall’s easier to hold with two.”",
            reply: "*He shifts half a step to make room, without looking.* “Always was.” *Knock, knock on the shield.* “Nobody ever stood here with me before.”",
            thought: "He came and stood. Didn’t make a speech. That’s the whole of it, with men worth following.",
          },
          {
            tone: "charm",
            label: "Ask if the stew invitation covers you",
            prompt: "“Is the stew open to Sect Masters too, or only to war-gods?”",
            reply: "*He looks at you, deadpan.* “Sect Masters do the washing up.” *The corner of his beard twitches.* “Come anyway.”",
            thought: "Joked at the gate in front of everyone. Let them see a demon who does the dishes.",
          },
          {
            tone: "villain",
            label: "Send the herald back with a second message",
            prompt: "“Herald, one more thing for the Alliance: the next writ up this road carries its own bread.”",
            reply: "*Tie Shan snorts so hard his shield rings.* “Ha. Yes. Tell them that.” *He watches the herald go.* “Let them think we’re rude. Rude men don’t forget the rations.”",
            thought: "Grey Ford would have liked him. So do I.",
          },
        ],
      },
      {
        title: "Half an Arrow Each",
        sight: "Violet, steady and plain, the colour of a man who has chosen his wall",
        scene:
          "*The Grand Mountain Gate is quiet tonight, with the particular quiet of a wall that has held. Tie Shan sits on the rampart with the arrow from Ashfall across his knees, the one Heaven aimed at his heart, the one he keeps wrapped in cloth like a relic.*\n\n“Old soldiers get a feeling,” *he says, without turning.* “Like a hand on the back of the neck. Had it thirty years. Grey Ford. The Iron Gate. The breach at Redcinder.” *Knock, knock on the stone.* “Woke up this morning and it was gone.” *He looks at you.* “You see these things. Tell me plain. Am I still marked?”\n\n*You look.*\n\n*For as long as you have known him, his thread has been black, lashed to a boy’s like an anchor rope, dragging toward a pass and an arrow. The rope is cut; Ashfall did that. Tonight the black itself is loosening, flaking away like old pitch from a hull, and beneath it is a colour no page ever gave a cook: violet, steady, plain as a man who has decided where he stands.*\n\n*You tell him plain.*\n\n*He nods slowly, as though you’d told him the weather. Then he takes the arrow in both hands and snaps it over his knee, and holds out half.*\n\n“Half each, little brother.” *Gruff.* “Any arrow written for you, I catch. The one written for me, you already caught.”",
        options: [
          {
            tone: "noble",
            label: "Take the half and swear to read his pages first",
            prompt: "“Half each. And any page Heaven writes for you, Tie Shan, I read first.”",
            reply: "*He grips your forearm, hard.* “Read it out loud. Never was much for letters.” *He tucks his half into his breastplate, beside the boy’s.*",
            thought: "No mark on me. No page. Just a wall, a brother, and half an arrow. Enough.",
          },
          {
            tone: "charm",
            label: "Tell him violet is a distinguished colour",
            prompt: "“Violet, Tie Shan. I’m told it’s a very distinguished colour for a cook.”",
            reply: "*His beard twitches.* “Distinguished.” *He considers his scarred hands.* “Tell the kitchen. They’ll want to bow.”",
            thought: "First time in thirty years nobody’s marked me for a grave. I’ll celebrate with stew. Big pot.",
          },
          {
            tone: "villain",
            label: "Promise to send Heaven its arrow back",
            prompt: "“Keep your half sharp, brother. One day I’ll return Heaven its arrow, point first.”",
            reply: "*He tests the broken point with his thumb, and something old and hard comes into his eyes.* “Point first.” *Knock, knock.* “Call me for that. I’ll hold the line while you throw.”",
            thought: "He means to send it back up. Good. A wall can be patient. So can I.",
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- War-Queen Feng Ling */
  {
    companionId: "fengling",
    start: "red",
    role: "Duan Lie’s destined consort",
    sight: "A red thread snarled round her war-crown, its loose end tugging toward Duan Lie",
    rumour: "“The villain of Cloudpeak? Good. Villains pay better than heroes, and they bleed easier.”",
    steps: [
      {
        title: "Everybody Grabs",
        sight: "Still red, but loose at the knot, as if Duan Lie’s end has gone quiet",
        scene:
          "*The war tent smells of molten spirit wine and lamp oil. War-Queen Feng Ling has laid the spoils out on her map table like a merchant laying out silks: the war-god’s baggage train, itemised; the tithe rolls of every village his armies marched through; and on top, her own twelve banners’ pledge, sealed in red wax and unsigned.*\n\n“Go on.” *She leans back on the tiger pelt, sabre across her knees.* “Every man who ever walked in here grabbed with both hands. Duan Lie wanted the banners. The last three warlords wanted the banners and me. Take your pick, villain.”\n\n*You pick up the tithe rolls. You ask how many of those villages are still standing. She doesn’t know. Nobody counted.*\n\n*You ask that the war-god’s grain go back to them, carried by her own quartermasters under her own colours. Then you slide the unsigned pledge back across the table.*\n\n“Keep your banners. They follow you. That’s worth more than a seal.”\n\n*Feng Ling stares at the pledge. Slowly she lifts her other hand from under the map table, and sets down the knife she was holding there.*\n\n“Huh.” *She turns it over.* “I had money on you grabbing.” *Her eyes narrow, bright and hungry.* “Villains grab. Heroes grab. Everybody grabs. What in the Nine Hells are you?”",
        options: [
          {
            tone: "noble",
            label: "Say the grain was never his to take",
            prompt: "“The grain belonged to the villages. I only want it to find its way home.”",
            reply: "“Home.” *She snorts.* “Half those villages fed his army sons as well as grain. You can’t send those back.” *A pause.* “But We can send the grain. Fine.”",
            thought: "I was born in a baggage train. Nobody ever sent anything back to us either.",
          },
          {
            tone: "charm",
            label: "Ask for an apology for the knife, in wine",
            prompt: "“You were holding a knife under the table, Majesty. I’ll take my apology in wine.”",
            reply: "*She barks a laugh and tosses you the wineskin.* “You saw it. Of course you saw it.” *She keeps the knife within reach, grinning.* “Drink. Don’t get comfortable.”",
            thought: "He saw the knife and sat down anyway. Either he’s mad or he’s sure. Can’t tell which I like more.",
          },
          {
            tone: "villain",
            label: "Say you never need to grab",
            prompt: "“I don’t grab, Majesty. I wait, and things come to me.”",
            reply: "*Her grin goes slow and dangerous.* “Is that a threat or a proposal?” *She sheathes the knife without looking.* “Don’t answer. We like not knowing.”",
            thought: "Things come to him. Gods, I want to see whether I’m one of them.",
          },
        ],
      },
      {
        title: "Written Comforted",
        sight: "Red, knotted hard where the page binds her banners to Duan Lie’s march",
        scene:
          "*Camp law ends at dawn, as it always does, with eleven captains snoring under the wine-chests and the twelfth still trying to win back the arm-wrestle he lost to you honestly. Feng Ling sits on a war-drum outside her tent, cup in hand, watching the sun come up red over the black glass.*\n\n“My luck runs strange when his name comes up.” *She doesn’t look at you.* “My captains go soft. My scouts get lost. Show me why. You can, can’t you?”\n\n*You can. You let her see the page.*\n\n*Ashfall Pass. The War-Queen on her knees in the ash, offering her sabre hilt-first. Then her twelve banners under bronze colours, marching behind the war-god: larger every morning after a victory, smaller every night. Their names are not written. Only the numbers. And at the end, one line: The War-Queen mourns her legions at her husband’s side, and is comforted.*\n\n*Feng Ling reads it twice. Her cup cracks in her hand.*\n\n“Comforted.” *The imperial ‘we’ comes back, cold as a blade.* “We are written comforted.”\n\n*Then she turns and looks at you, hard.* “On the plain. You could have met him with my banners in front of yours, spent my boys and kept your own. Any warlord would have. I would have.” *A long breath.* “You sent a talker to send them home instead.”",
        options: [
          {
            tone: "noble",
            label: "Tell her no one’s sons are kindling",
            prompt: "“Your captains’ sons aren’t kindling for anyone’s legend. Not his. Not mine.”",
            reply: "“Not yours.” *She looks at the snoring captains, then at you.* “You say that like you’ll still mean it when it costs you.”",
            thought: "He meant it on the plain when it cost him a battle. That’s worth more than any oath.",
          },
          {
            tone: "charm",
            label: "Say you prefer her uncomforted",
            prompt: "“I prefer you uncomforted, Majesty. You’re much better company angry.”",
            reply: "*A bark of laughter, startled out of her.* “Flatterer.” *She tosses the cracked cup over her shoulder.* “Pour me another. I want to stay angry till noon.”",
            thought: "He looked at the worst page of my life and made me laugh. I’ll kill him for that. Later. Much later.",
          },
          {
            tone: "villain",
            label: "Offer to send Heaven a bill of your own",
            prompt: "“Heaven priced your legions without asking. Let’s send it a bill of our own.”",
            reply: "*Her grin comes back sharp as a drawn sabre.* “Now that’s a war worth sewing a banner for.” *She stands.* “Itemise it. I can’t spell, but I can count.”",
            thought: "A war on the hand that wrote me comforted. I haven’t wanted anything this much since I was seventeen.",
          },
        ],
      },
      {
        title: "A Day Late for the Rescue",
        sight: "The red pulls away from Duan Lie’s and coils, like a banner cord, toward yours",
        scene:
          "*The wyrm sleeps again under the fortress, and the twelve banners are drinking to it in the courtyard, when the gate horns sound one long note: a hero’s arrival, exactly on schedule, exactly a day late.*\n\n*Duan Lie rides in alone. Whatever the plain of banners left of him, the Script has re-inked him for one more scene: the bronze is back in his eyes, and his voice carries like a god’s.*\n\n“War-Queen Feng Ling! Heaven gave me the wyrm, and you. I was to lift you from the dust before your legions.” *He dismounts and holds out his hand.* “The page stands. You are my fated consort. Come.”\n\n*Every captain turns to watch. Feng Ling, ash still in her hair from the shafts, finishes her cup first.*\n\n“Late.” *She stands.* “The wyrm’s asleep. I put it there myself. He held the lamp.”\n\n*She walks past the war-god’s offered hand and stops beside you, shoulder to shoulder, facing him.*\n\n“Hear it, all of you, so nobody sings it wrong: Feng Ling kneels to no hero, marries no page, and marches with the villain of Cloudpeak because she likes his war better.”\n\n*The legions roar. The bronze in Duan Lie’s eyes flickers, uncertain, and goes out.*\n\n*You hand him the lamp, still lit. Someone should take it back down the shafts, you tell him courteously, and he seems to be the only man here with nothing to do.*",
        options: [
          {
            tone: "noble",
            label: "Stand with her, not in front of her",
            prompt: "“The War-Queen has answered. I only came to stand where she put me.”",
            reply: "“Beside me.” *She doesn’t take her eyes off Duan Lie.* “Good. That’s where you go.”",
            thought: "He let me say it. Didn’t say it for me. Twelve banners heard the difference.",
          },
          {
            tone: "charm",
            label: "Invite the war-god to stay for the wine",
            prompt: "“Stay for the wine, Duan Lie. You came a long way to be a day late.”",
            reply: "*Feng Ling laughs from the belly as the war-god turns crimson.* “Hear that? The villain’s asking you to supper.” *Quieter, to you:* “That’s the most humbling kindness I’ve ever seen.”",
            thought: "He shamed a god by offering him a cup. I need to learn that trick.",
          },
          {
            tone: "villain",
            label: "Let the bards get every word",
            prompt: "“Make sure the bards get every word, Majesty. Heaven reads ballads.”",
            reply: "“Bards!” *she bellows, and three of them scramble out from behind the wine-chests.* “Every word. And spell my name right for once.”",
            thought: "Let Heaven hear it in rhyme. I want it humming my refusal in its sleep.",
          },
        ],
      },
      {
        title: "The Crooked Banner",
        sight: "Violet, bright as a fresh-dyed banner, tied to no god and no page",
        scene:
          "*By lamplight, refusing all help, Feng Ling sews.*\n\n*It is the worst banner you have ever seen: good silk, gold thread, stitching that wanders like a drunk captain looking for his tent. Your sigil sits beside hers, lopsided, the two leaning together as if for warmth.*\n\n“Don’t touch it.” *She doesn’t look up.* “Twelve banners I took. This one I make. If it’s crooked, it’s my crooked.”\n\n*She pricks her thumb, swears, keeps going. A drop of blood goes into her own name. She leaves it.*\n\n*You watch her thread while she works. For eighteen years it has run red from her war-crown to a war-god she never chose: snarled, tugging, a leash she could feel and never see. Tonight every stitch that sets her sigil beside yours, as an equal, loosens it. When she bites off the last thread with her teeth, the red simply lets go, and what is left burns violet, bright as fresh dye, tied to no god and no page at all.*\n\n*You tell her.*\n\n*Feng Ling squints at the banner against the lamp.* “Violet. Never seen a banner that colour.” *A slow grin.* “Good. Nobody else has one.”\n\n*She presses her pricked thumb, still beading, to the corner of your sigil: a red seal beside a violet she cannot see.* “There. Signed.” *She doesn’t look up.* “When I kiss you, villain, it’ll be on a battlefield with the whole army watching. The swearing’s for the legions. Tonight, hold the lamp.”",
        options: [
          {
            tone: "noble",
            label: "Hold the lamp, and hold it steady",
            prompt: "“I’ll hold it as long as you need. Every banner deserves a steady light.”",
            reply: "“Every banner.” *She snorts and goes back to a stitch that doesn’t need fixing.* “This one deserves you. Don’t tell it I said so.”",
            thought: "He held the lamp all night and never once reached for the needle. That’s the whole oath, really.",
          },
          {
            tone: "charm",
            label: "Call it the finest banner in the Wastes",
            prompt: "“Crooked or not, it’s the finest banner in the Wastes. It’s the only one sewn by a queen.”",
            reply: "“Finest.” *She snorts, ears red.* “It’s a treaty. With very bad stitching.” *She smooths it flat with surprising care.* “Mostly a treaty.”",
            thought: "Mostly a treaty. The rest is nobody’s business but mine. And maybe his.",
          },
          {
            tone: "villain",
            label: "Promise to carry it straight at Heaven",
            prompt: "“Swear tomorrow, and I’ll carry it straight at the sky that wrote you comforted.”",
            reply: "*Her eyes light like a camp at night.* “Straight at it. No feints.” *She bares her teeth.* “And when we get there, I want the first cut.”",
            thought: "No god holds my thread. Now let me find the one who tried, and answer him in steel.",
          },
        ],
      },
    ],
  },
];
