import type { UnwrittenArc } from "./types";

// Unwritten arcs, part G: the Velvet Abyss (Mei Ying, Shu Yao, Yan Luo, Empress Ye Mo) and Shen Yi of the Upper Citadel.
// Written to follow their packs (packC.ts), Ye Mo's court (domains/oath/oath3.ts) and her maiden questline.

export const UNWRITTEN_G: UnwrittenArc[] = [
  // ============================================================== Mei Ying · fox of the Velvet Abyss (wicked)
  {
    companionId: "meiying",
    start: "red",
    role: "Ye Xuan",
    sight: "A red thread from her one true tail, tied in a neat bow to Ye Xuan’s gold",
    rumour: "“The villain of Cloudpeak? A pretty liar who eats saints. I only came to see if he’s better at it than I am.”",
    steps: [
      {
        title: "The Liar With No Lie",
        sight: "Red still, but fraying where her tail keeps curling toward you",
        scene:
          "*For nine nights Mei Ying has followed you in borrowed faces: a kitchen girl, a moth, the third lantern on the left. She came for the lie. Every villain has one, and she has made a nine-hundred-year profession of finding them.*\n\n" +
          "*On the tenth night she gives up and sits on your windowsill as herself.*\n\n" +
          "“I’ve searched everything, darling liar. Your ledgers. Your herb terrace. That dreary little shrine where you burn incense for people with no names.” *She ticks them off on her claws.* “You gave the outer disciples your share of the Moonlight Pearls. You caught a cook stealing and let him keep the knife and the job. You say good night to the dead.”\n\n" +
          "*Her tail flicks, irritated.* “The Abyss says you swallow sects whole. I came expecting a feast. Where is it?”\n\n" +
          "*You tell her you have already eaten.*\n\n" +
          "“That,” *she says, pointing,* “is a lie. At last.” *For a moment she looks relieved. Then she doesn’t.* “It’s the only one I’ve caught. Nine hundred years, and I can’t find the trick in a man who isn’t doing one.”\n\n" +
          "*She stays on the sill until dawn, watching you work, and forgets to wear a face at all.*",
        options: [
          {
            tone: "noble",
            label: "Tell her there is no trick to find",
            prompt: "“There’s no trick, Mei Ying. Only a man who stopped believing the story they tell about him.”",
            reply: "“Men who stop believing their own stories are the easiest marks in the world, darling.” *She doesn’t move to mark you.* “How odd. I don’t want to.”",
            thought: "I came to find his lie and found one of mine: I wanted there to be one.",
          },
          {
            tone: "charm",
            label: "Invite the spy in by the door",
            prompt: "“Keep looking, by all means. Use the door next time; the window lets in a draught.”",
            reply: "“The door? Like a guest?” *Her ears go pink.* “How shamelessly forward of you.”",
            thought: "He invited his spy in for tea. Who does that? Who does that to me?",
          },
          {
            tone: "villain",
            label: "Admit the feast is real, just not here",
            prompt: "“The feast is real. It just isn’t you, or anyone you’d miss.”",
            reply: "“Oh, that’s so much worse. You only eat the ones who deserve it.” *She licks her lip.* “How is a girl supposed to resist a menu like that?”",
            thought: "A predator with a guest list. I’d have killed for one of those, once.",
          },
        ],
      },
      {
        title: "The Page With Her Name",
        sight: "Red, knotted hard where the warren fire burned, the knot working loose",
        scene:
          "*She comes to you plain, no purr, no fox-fire, and sets a cup of wine down without drinking it.* “The hunters were Cardinal Yin’s. The fire was Cardinal Yin’s. Fine. Now show me the rest, darling liar. I know there’s a rest.”\n\n" +
          "*You read her the page.*\n\n" +
          "*A brave fox, saved on the Abyss road, falls for her saviour. On coup night she opens the Obsidian Palace’s back gate for him. Ye Mo goes to the chains. The ghost of the lantern hall is ‘freed’ and given to the hero as a prize. And the fox is rewarded: a pavilion in his courtyard, eleventh of twelve. The warren burned so that she would need saving. Her clan was the cost of a boy’s good first impression.*\n\n" +
          "*She is very still.* “You knew all of it before I arrived.”\n\n" +
          "“Yes.”\n\n" +
          "“You could have let it run. Let the boy take the Abyss, then taken it from him with one hand. Half the court thinks that’s exactly what you’re doing.”\n\n" +
          "“It would have cost the ghost,” *you say.* “And you.”\n\n" +
          "*Her hand finds the cup and doesn’t lift it.* “You said her first,” *she says, very quietly.* “Before me. You know about the lanterns.”",
        options: [
          {
            tone: "noble",
            label: "Promise none of that page gets paid",
            prompt: "“None of that page gets paid. Not by you, not by her, not by your Empress.”",
            reply: "“Never promise a fox anything, darling. We remember for nine hundred years.” *Quietly:* “Remember it too.”",
            thought: "He put her before me, and before the throne. I could kiss him for the order of it.",
          },
          {
            tone: "charm",
            label: "Tell her she’d never have stayed eleventh",
            prompt: "“Eleventh of twelve in a boy’s courtyard? You’d have stolen his throne by spring.”",
            reply: "“By winter. I’m very motivated by insult.” *A real laugh, a little wet at the edges.* “You read me better than the Script does.”",
            thought: "It wrote me grateful. He reads me dangerous. I prefer his draft.",
          },
          {
            tone: "intimate",
            label: "Cover her hand and say what it was worth",
            prompt: "“I’d rather lose the whole Abyss than buy it with you.”",
            reply: "“That is a terrible trade, little villain. Terrible.” *Her fingers turn and grip yours.* “Don’t you dare take it back.”",
            thought: "Nobody has ever priced me above a throne. I don’t know where to put it.",
          },
        ],
      },
      {
        title: "Which Tail Is Real",
        sight: "Red snapping strand by strand, the loose ends curling toward your own",
        scene:
          "*Ye Xuan comes to the Mountain Gate at noon with a red betrothal cord, two Alliance elders for witnesses, and a bronze mirror on a silk cushion.* “Heaven’s Truth-Seeing Mirror,” *he announces to the whole crowd of disciples.* “No more illusions, fox. I saved your life on the Abyss road. Heaven wrote you to me, and a debt of life is paid with a life.”\n\n" +
          "*Mei Ying looks at the mirror, and smiles, and casts nothing at all.*\n\n" +
          "“Good. Then you’ll see this isn’t a trick.” *Her voice is plain, which frightens the elders more than fox-fire would.* “You didn’t save me, young master. Cardinal Yin paid for the hunters. The man who told me so never once asked me to pay him back.”\n\n" +
          "*She walks to your side. Then, before two hundred witnesses, she unwinds one tail from the nine and wraps it twice around your wrist: the real one, silver-violet, ragged at the tip. Two hundred years she has hidden which.*\n\n" +
          "*Ye Xuan raises his mirror. It shows the fox, and you, and no red cord anywhere.*\n\n" +
          "*His certainty goes out of him like air, and he sits down hard on the gate steps.*\n\n" +
          "“It’s an honest mirror, young master,” *you tell him.* “Keep it. It’s the best thing Heaven ever gave you.”",
        options: [
          {
            tone: "noble",
            label: "Have the young master helped to his feet",
            prompt: "“Help Young Master Ye up. He came honestly, which is more than his patron ever did.”",
            reply: "“Generous. Disgustingly generous.” *Her tail tightens on your wrist.* “Do it again later, where only I can watch.”",
            thought: "He handed the boy back his pride and kept me. He always takes the bigger share.",
          },
          {
            tone: "charm",
            label: "Ask if she’ll have to eat the witnesses",
            prompt: "“Half the sect saw which tail it is. Will you have to eat them all now?”",
            reply: "“Only the ones who gossip badly.” *She doesn’t let go.* “Let them look. It’s yours to know, and theirs to envy.”",
            thought: "Two hundred years hiding it, and I showed a crowd. For him. Idiot fox.",
          },
          {
            tone: "villain",
            label: "Wish Ye Xuan joy of his mirror",
            prompt: "“Look in it whenever you feel fated, young master. It will always tell you the truth.”",
            reply: "“Cruel, darling. Perfect, but cruel.” *She purrs against your shoulder.* “He’ll look in it every night. I would.”",
            thought: "No blood, no blade, and he’ll never sleep easily again. I’ve fallen for a craftsman.",
          },
        ],
      },
      {
        title: "Nothing Borrowed",
        sight: "Violet: one true strand, the same colour as your own",
        scene:
          "*The grave lanterns on the Herb Terrace are burning down. Her eight stolen tails lie in the earth beneath them with her clan’s names, and she sits on the terrace wall as she is: one tail, one scar, no glamour left to drop.*\n\n" +
          "“You always see it,” *she says.* “Tell me what you see now. Properly. Like a jeweller.”\n\n" +
          "*You look. The red is gone. Not cut, not torn: simply finished, the way a lie finishes when no one is left to tell it to. What runs from her heart now is violet, a deep fox-fire violet, and it runs nowhere Heaven planned.*\n\n" +
          "“Violet,” *she repeats.* “That’s your colour.”\n\n" +
          "“It belongs to no one. Mine was only the first. No Script holds it.”\n\n" +
          "*She looks at you with the one face she does not wear for anyone else. Then she laughs, small and astonished.* “Nine hundred years. Everything I owned I stole or pretended. This is the first thing that’s simply mine.”\n\n" +
          "*She takes your sleeve and draws you toward the pavilion door, and stops on the threshold, one hand flat on your chest.*\n\n" +
          "“Not tonight.” *Her voice is plain and very brave.* “Tonight I want to sit here and own something. Stay. Don’t look at the tail. Look at me.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the choice was always hers",
            prompt: "“I only watched, Mei Ying. You were the one who stopped telling the lie.”",
            reply: "“Liar.” *Softly.* “You held the lantern. That counts.”",
            thought: "He won’t take the credit. I’ll have to steal it for him. Fitting.",
          },
          {
            tone: "charm",
            label: "Say violet suits her better than red",
            prompt: "“Red never suited you. You always looked like you were wearing someone else’s colour.”",
            reply: "“I was.” *She leans her head on your shoulder.* “This one I’ll wear to court. Ye Mo will be furious she can’t steal it.”",
            thought: "The one thing in the Abyss no thief can take. And I got it from a villain.",
          },
          {
            tone: "intimate",
            label: "Sit with her, close, until the lanterns die",
            prompt: "“Then I’ll stay until the last lantern goes out. And after.”",
            reply: "“After is presumptuous.” *Her tail curls into your lap.* “Accurate. But presumptuous.”",
            thought: "No spell, no scent, no falling petals. Just his warmth, and nothing written.",
          },
        ],
      },
    ],
  },

  // ============================================================== Shu Yao · the ghost bride (grey)
  {
    companionId: "shuyao",
    start: "red",
    role: "Ye Xuan",
    sight: "Red, hanging loose from her veil: a vow-thread waiting for any hand to tie it",
    rumour: "“They say the Sovereign of Cloudpeak eats souls. This one keeps them. She came to see which of us is hungrier.”",
    steps: [
      {
        title: "The Dead Lean Close",
        sight: "Red still, but paling wherever Cloudpeak’s old dead brush against it",
        scene:
          "*Shu Yao knows soul-eaters. She has kept the Abyss’s dead for four hundred years, and she knows how a hall behaves when one walks in: lanterns gutter, the dead press to the far wall, the cold goes thin and frightened.*\n\n" +
          "*Tonight you walk through her new lantern hall beneath the Scripture Tower, and none of that happens.*\n\n" +
          "*The oldest lanterns lean toward you. The nameless ones, the ones that would not light for anyone, dip on their cords as you pass, one after another, like a court bowing to someone who came home late.*\n\n" +
          "*She watches from the shadows with her hands folded.* “Sovereign. If it please you, a question.”\n\n" +
          "“Ask.”\n\n" +
          "“How many of these do you know?”\n\n" +
          "*You look along the rows of silver light.* “All of them.”\n\n" +
          "*The soul-lantern at her wrist sways, though there is no wind.* “In the Abyss they told this one you feed on souls to grow strong. A soul-eater’s shadow is full of hunger.” *She tilts her head at yours.* “Yours is full of names you do not say aloud.”\n\n" +
          "*She lights the last lantern with her own breath.* “Whoever wrote that rumour never asked the dead.”",
        options: [
          {
            tone: "noble",
            label: "Tell her you remember every one of them",
            prompt: "“They were mine once. I remember every name, even the ones Heaven took back.”",
            reply: "“Then this one will help you keep them.” *A small bow.* “Names are heavy alone.”",
            thought: "He carries a whole sect of the dead and asks for nothing. Monsters always ask.",
          },
          {
            tone: "charm",
            label: "Ask whether the dead approve of you",
            prompt: "“Well? You speak for them. Do they approve of me?”",
            reply: "“They are very old and very polite.” *Very dry:* “They say you work too late, and should let the ghost bring you tea.”",
            thought: "That was a joke. He laughed. I made the living laugh. How strange.",
          },
          {
            tone: "villain",
            label: "Let her keep the rumour; it’s useful",
            prompt: "“Let the Abyss believe I eat souls. Fewer of them will try to send me theirs.”",
            reply: "“A villain who wears his own slander like a cloak.” *The faintest smile.* “It hangs well on you, Sovereign. This one will not mend it.”",
            thought: "He lets them fear the wrong thing. I begin to see what the right thing is.",
          },
        ],
      },
      {
        title: "Why He Never Came",
        sight: "Red, knotted at the veil where a groom was called away and never sent back",
        scene:
          "*She asks it on the lantern bridge, in the rain, so softly that the rain nearly takes it.* “You read the Script, Sovereign. Tell this one why Wei Chenzhou never came back.”\n\n" +
          "*You tell her. The cave, the waiting master, the destiny: all written for that night, on purpose. The Script needed its hero unmarried. A bride left at the altar was a single line in his story: ‘and he walked on, unburdened’. The cold that took her was not misfortune. It was punctuation.*\n\n" +
          "*Shu Yao goes perfectly still. Every lantern on the bridge goes out.*\n\n" +
          "*In the dark her voice comes, level.* “And the thread on this one’s veil. Any hand may tie it. You knew that too.”\n\n" +
          "“Yes.”\n\n" +
          "“Ye Xuan meant to tie it, and own this one, and call it freeing. You could have tied it the night you met me.” *A pause long enough for four hundred years.* “You asked what I wanted instead.”\n\n" +
          "*One lantern relights. Then another. She is looking at you, not at the water.*\n\n" +
          "“This one was a line in someone’s story,” *she says.* “You would not even make her a line in yours.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the thread is hers alone",
            prompt: "“That thread is yours, Shu Yao. Not Heaven’s, not his, not mine. Yours.”",
            reply: "“Then this one will keep it.” *She touches the veil.* “Until she knows what it is for.”",
            thought: "Four hundred years it hung there for anyone. He is the first to call it mine.",
          },
          {
            tone: "charm",
            label: "Say you were too busy asking questions",
            prompt: "“I was going to. You kept answering questions, and I forgot.”",
            reply: "“That is a lie, Sovereign.” *A breath that might be a laugh.* “It is a kind one. This one will allow it.”",
            thought: "He turns my grief into a jest and still leaves it whole. No one has the knack of that.",
          },
          {
            tone: "intimate",
            label: "Stay beside her in the dark",
            prompt: "“Take as long as you need. I’ll wait with you, and this time it ends.”",
            reply: "*Her cold fingers find your sleeve and hold it.* “Waiting with someone,” *she murmurs,* “is a different thing entirely.”",
            thought: "The same dark, the same cold. But someone stayed. Someone always should have.",
          },
        ],
      },
      {
        title: "Not a Parcel With a String",
        sight: "Red unravelling from the veil, the vow-thread drawn round her own wrist",
        scene:
          "*Ye Xuan does not come to the ghost altar this time. He comes to Cloudpeak’s lotus pond at dusk, with a righteous elder at his shoulder and half the sect gathered to watch.*\n\n" +
          "“The vow on your veil was left untied,” *he declares.* “Heaven’s rite says it belongs to the hand Heaven sends. I am that hand.” *He reaches for the hanging thread as a man reaches for something already his.*\n\n" +
          "*Shu Yao drifts back half a pace, out of reach. Then she takes the vow-thread from her veil herself and winds it, once, twice, three times, around her own pale wrist.*\n\n" +
          "“This one is not a parcel, young master,” *she says, so quietly that every disciple leans in.* “She does not come with a string for whoever arrives first.”\n\n" +
          "*She turns, before them all, and lays her cold hand in yours.* “She chooses. She chooses the Sovereign.”\n\n" +
          "*Every lantern on the pond flares gold at once.*\n\n" +
          "*The righteous elder looks at the light, then at Ye Xuan, and quietly takes one step away from him.*\n\n" +
          "“But it was written,” *Ye Xuan says.*\n\n" +
          "“So was four hundred years at an altar,” *she answers.* “This one has read enough.”",
        options: [
          {
            tone: "noble",
            label: "Bow to her choice before everyone",
            prompt: "“The lady has spoken. Cloudpeak heard it, and so did Heaven.”",
            reply: "“Heaven,” *she says,* “may write it down.” *Her fingers tighten on yours.* “In ink, if it please you, this time.”",
            thought: "He bowed to my choice in front of a hero. I have never been bowed to.",
          },
          {
            tone: "charm",
            label: "Tell Ye Xuan the lanterns have voted",
            prompt: "“I’d go before the lanterns hold a second vote, young master. They’re unanimous.”",
            reply: "*The ghost of a laugh.* “They have never been unanimous in four hundred years.” *Softer:* “They are now.”",
            thought: "Gold again, in front of everyone. I could not hide it if I tried. I did not try.",
          },
          {
            tone: "villain",
            label: "Offer Ye Xuan a lantern for the road",
            prompt: "“Take a lantern down the mountain, Young Master Ye. Ghost roads are dark for the uninvited.”",
            reply: "“Courteous and merciless at once.” *She watches him go.* “This one would like to learn that.”",
            thought: "He did not raise his voice. The boy will feel it for years. That is how it is done.",
          },
        ],
      },
      {
        title: "A Thread With No Altar",
        sight: "Violet: from her heart and from the vow round her wrist, the colour of yours",
        scene:
          "*The silver bell by your door rings once, very softly, near midnight. Shu Yao stands in the doorway without her veil, its ashes still in the hall below, and the unsent letter is gone from her hands at last.*\n\n" +
          "“Forgive this one. She cannot see her own thread.” *Archaic, formal, a little afraid.* “Would you tell her what colour it is now?”\n\n" +
          "*You look. The red that hung from her veil, waiting for a hand, is gone. What rises from her heart is violet, clear as lantern light through dark paper, and the vow-thread round her wrist has turned with it.*\n\n" +
          "“Violet,” *you tell her.*\n\n" +
          "*She considers this with great seriousness.* “That is the colour of yours.”\n\n" +
          "“Mine was the first. It belongs to no one. It means no Script holds you now, and none ever will again.”\n\n" +
          "*She holds up her wrist and turns it in the lantern light, though she cannot see it.* “Not waiting,” *she whispers.* “Not written. Only walking.”\n\n" +
          "*She steps close, closer than she has before, her cool breath at your jaw. Then she stops herself.* “Not tonight. Ghosts startle.” *A small, rare smile.* “But this one will ring the bell again. Soon.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she wrote this herself",
            prompt: "“You did this, Shu Yao. I only told you that you were allowed to stop waiting.”",
            reply: "“Someone had to tell me.” *She bows, deeply, the old way.* “It was you. This one will not forget it.”",
            thought: "He gives the credit back like a lantern returned. I will keep his, then.",
          },
          {
            tone: "charm",
            label: "Promise to answer the bell promptly",
            prompt: "“Ring whenever you like. I’ll be quicker to the door than any groom in history.”",
            reply: "“That is not difficult, Sovereign.” *Very dry.* “The last one took four hundred years and never arrived.”",
            thought: "I joked about him. About Chenzhou. It did not hurt. When did that happen?",
          },
          {
            tone: "intimate",
            label: "Warm her cold hands in yours",
            prompt: "“Give me your hands. Just your hands, for now.”",
            reply: "*She lays them in your palms, cold, then less cold.* “...Oh,” *she breathes.* “This one had forgotten how slowly warm arrives.”",
            thought: "Violet, he says. I cannot see it. I can feel it, in his hands.",
          },
        ],
      },
    ],
  },

  // ============================================================== Yan Luo · headsman of the Abyss (wicked, m)
  {
    companionId: "yanluo",
    start: "black",
    role: "the headsman Ye Xuan beheads on the palace steps",
    sight: "Black, pulled tight about his neck like a noose saved for a hero’s first swing",
    rumour: "“Cloudpeak’s upstart frames better men than himself and wears their fortunes like rings. I’ve beheaded his kind.”",
    steps: [
      {
        title: "An Audit of the Accused",
        sight: "Black still, but the knot at his throat has slipped a finger’s width",
        scene:
          "*For a month Yan Luo reads the sect’s books. Not the cultivation manuals: the punishment rolls, the debt ledgers, the kitchen accounts. Framers always keep two sets. He has caught eleven men that way.*\n\n" +
          "*He sets his findings on your desk, squared to the edge.*\n\n" +
          "“An outer disciple accused of theft. You found the real thief in a day, cleared the boy in public, and put the thief to work in the Spirit Kitchen at a fair wage.” *He turns a page.* “Sons of Destiny shamed before half the Nine Provinces. Every one still breathing. Debts paid to the families of men you never met, under a seal no one is meant to trace.” *Another.* “I traced it.”\n\n" +
          "“And?”\n\n" +
          "“And you keep one ledger, Sect Master.” *His voice does not change.* “It reads worse for you than the rumour does. You record every man you’ve ruined. You never once record why.”\n\n" +
          "*He closes the book.* “Three hundred years I’ve hunted villains by their double accounts. I have never met one whose books balance.” *A pause.* “It’s unprofessional of you.”",
        options: [
          {
            tone: "noble",
            label: "Tell him to keep auditing",
            prompt: "“Keep reading, headsman. Every page. If you ever find the second ledger, bring it to me first.”",
            reply: "“I intend to.” *He tucks the book under his arm.* “A man who invites the audit is either honest or very good. I’ll find out which.”",
            thought: "He handed me the keys to his own records. Guilty men don’t do that. Clever ones might.",
          },
          {
            tone: "charm",
            label: "Ask what he’d charge you with",
            prompt: "“Well? If you had to write my charge today, what would it be?”",
            reply: "“Excessive mercy, poorly concealed.” *Gravely.* “The sentence would be a lecture. You’d hate it.”",
            thought: "He asked for his own verdict with a straight face. I nearly smiled. Bad for discipline.",
          },
          {
            tone: "villain",
            label: "Admit the second ledger is in your head",
            prompt: "“The second ledger exists. I keep it in my head, and every name on it deserves to be there.”",
            reply: "“Then I’ll be wanting to see it.” *He weighs you.* “If every name earns its place, Sect Master, you’ll find me very useful.”",
            thought: "A list in his head and none on paper. Either a tyrant or a judge. I’ve seen both. I don’t think he’s the first.",
          },
        ],
      },
      {
        title: "The Flourish",
        sight: "Black, fraying at the knot where Heaven tied his ending to a boy’s triumph",
        scene:
          "*On the step outside his door, with the kitchen knives his seven small students sharpened drying on a cloth beside him, Yan Luo asks it straight.* “Read me my sentence, Sect Master. The Script’s. All of it.”\n\n" +
          "*You read it to him. He takes the Cardinal’s gold. On coup night he stands aside. Ye Xuan climbs the palace steps and takes his head in one stroke, and the Abyss cheers, because a hero’s first triumph needs a traitor’s neck. A flourish. Half a line.*\n\n" +
          "*He nods slowly.* “And Gao Ren?”\n\n" +
          "*You tell him that too. The boy who picked a dead salt-seller’s fortune out of the scaffold dust was that era’s Son of Destiny. Gao Ren was framed so a hero could inherit. Yan Luo was the hand the Script used.*\n\n" +
          "*He runs a thumb along the flat of his blade, the way he checks an edge before a sentence.* “It spent my blade feeding one hero. Then it wrote my neck to feed the next.” *He looks at you.* “You know the trade. Fatten the hero on my head, harvest him later, richer. Why didn’t you let it happen?”\n\n" +
          "“I don’t fatten leeks on my people’s necks,” *you tell him.*\n\n" +
          "*Something in the headsman’s face, which has not moved in three hundred years, moves.*",
        options: [
          {
            tone: "noble",
            label: "Tell him his neck isn’t Heaven’s to spend",
            prompt: "“Your neck is not Heaven’s coin, Yan Luo. It never was. It’s yours.”",
            reply: "“Mine.” *He tests the word as he tests an edge.* “I’ll need time to get used to the weight.”",
            thought: "Three hundred years I thought my head belonged to the block. It seems it belongs to me.",
          },
          {
            tone: "charm",
            label: "Remind him he has students now",
            prompt: "“Besides, who’d teach the children to sharpen at the right angle?”",
            reply: "“Nobody competent.” *He looks at the seven knives.* “That is, I admit, a strong argument for my continued existence.”",
            thought: "Seven children and a whetstone. Heaven never thought to price those in.",
          },
          {
            tone: "villain",
            label: "Promise to reap Ye Xuan without his help",
            prompt: "“I’ll take the boy’s fortune in my own time. I don’t need your head to do it.”",
            reply: "“Good.” *The rare, terrible laugh.* “I’d hate to be anyone’s fertiliser.”",
            thought: "He’ll reap the hero without spending me. A ruthless man with a rule. I know that kind. I am that kind.",
          },
        ],
      },
      {
        title: "Verdict in Open Court",
        sight: "Black torn clean through at the knot, the free end swinging toward yours",
        scene:
          "*A Tribunal envoy finds Yan Luo in the Headsman’s Ledger Hall, on a visit home to the Velvet Abyss, with a scroll sealed in gold and a crowd at his back: courtiers, merchants of the Bone Bazaar, two Alliance witnesses.*\n\n" +
          "“By order of the Upper Tribunal,” *he reads,* “the demon of Cloudpeak is condemned. The sworn executioner of the Abyss will carry out the sentence.” *He holds out the scroll to Yan Luo.* “Procedure, headsman. You love procedure.”\n\n" +
          "*Yan Luo takes it. Reads it aloud, every word, as the rites require. Then he opens his own ledger at the page with your name and reads that too: every charge, every ruin, every village quietly fed.*\n\n" +
          "“Verdict,” *he says to the whole hall.* “Guilty of a great many things the Tribunal has never thought to charge. Not guilty of the one thing it does.” *He hands back the scroll.* “And you, envoy. Bearing false witness under a gold seal. Sentence: walk home, and tell them the headsman of the Abyss has stopped taking their work.”\n\n" +
          "*The envoy looks at the red blade. He walks home.*\n\n" +
          "*The Bone Bazaar will be repeating it by nightfall. Yan Luo makes a note.*",
        options: [
          {
            tone: "noble",
            label: "Thank him for a fair hearing",
            prompt: "“Thank you, Yan Luo. Not for the verdict. For reading the whole ledger aloud.”",
            reply: "“The whole ledger is the only kind worth reading.” *He bows, shallow and exact.* “Most men only want the last page.”",
            thought: "He thanked me for procedure. Of all the men to understand it.",
          },
          {
            tone: "charm",
            label: "Ask for a copy to hang on your wall",
            prompt: "“I’d like a copy of that verdict. Framed. In the best sense of the word.”",
            reply: "“That was very nearly wit, Sect Master.” *He writes something.* “Noted. One copy. Unframed, on principle.”",
            thought: "He made a joke of the word that ruined my life, and I let him. Strange days.",
          },
          {
            tone: "villain",
            label: "Send the envoy a message to carry upward",
            prompt: "“Tell Patriarch Cang his warrant was judged and found wanting. In writing.”",
            reply: "“A message with a blade in it.” *Approving.* “He’ll read it twice and sleep badly. As he should.”",
            thought: "The Tribunal lost its executioner in front of a market crowd. The Script did not write that scene.",
          },
        ],
      },
      {
        title: "Two Cups, One Ration",
        sight: "Violet, no knot anywhere, running straight and level beside yours",
        scene:
          "*Late on the cliff above Cloudpeak, Yan Luo sharpens the new blade by lamplight, counting aloud. At three hundred he stops.* “You’re looking at my neck again, Sect Master. What do you see?”\n\n" +
          "*You tell him. The black is gone. Not cut by a hero, not loosened by mercy: gone, the way a sentence is gone when the court that passed it no longer has a say. What runs from him now is violet, plain and straight as a rule, and it is tied to nothing Heaven wrote.*\n\n" +
          "“Violet.” *He frowns at the dark as if it owed him an explanation.* “That’s yours.”\n\n" +
          "“Mine first. Now yours, and no page can touch it.”\n\n" +
          "*He sets the blade down. From his coat he takes the flask of Abyssal blood-wine, his one cup a night, and pours it, carefully, into two cups.* “Procedure for brotherhood in the Nine Provinces: two cups, one vow.” *He hands you the fuller one.* “I only drink one ration. So you’ll have to take half of it.”\n\n" +
          "*He opens the ledger and writes beneath his own name: ‘Thread: his own. Sworn to: {name}.’*\n\n" +
          "*He lifts the cup.* “Brother.” *Gruff, unhurried.* “Don’t make me judge you.”",
        options: [
          {
            tone: "noble",
            label: "Swear the vow back, word for word",
            prompt: "“Brother. Your blade judges, mine protects, and neither of us bows to a page again.”",
            reply: "“So entered.” *He drinks.* “That’s binding, by the way. I’ve never once let a sentence lapse.”",
            thought: "Three hundred years of verdicts. The first one I’ve ever wanted to keep.",
          },
          {
            tone: "charm",
            label: "Complain that half a ration is stingy",
            prompt: "“Half a cup, for a vow of brotherhood? Your ledger says you’re a generous man.”",
            reply: "“My ledger says I’m an exact one.” *The rare laugh.* “Tomorrow you may have the whole cup, brother. I’ll watch.”",
            thought: "He haggled over my wine at my own oath. I appear to have a brother. Unsettling.",
          },
          {
            tone: "villain",
            label: "Drink to the charges still pending",
            prompt: "“To the last page, brother. And to the hand that wrote your noose.”",
            reply: "“Charge: framing. Sentence: pending.” *He touches his cup to yours.* “I’m a patient man. You’re a thorough one. Between us, Heaven is in trouble.”",
            thought: "A brother and a verdict in the same night. I never expected either.",
          },
        ],
      },
    ],
  },

  // ============================================================== Empress Ye Mo · Velvet Abyss ✦ (wicked)
  {
    companionId: "yemo",
    start: "black",
    role: "the empress the Script wrote for Ye Xuan to overthrow",
    sight: "Black, knotted at its end where Heaven wrote her chains and her court handed round",
    rumour: "“The Tribunal writes that a demon of Cloudpeak means to swallow the Abyss. How dull. We have swallowed larger.”",
    steps: [
      {
        title: "What the Victor Didn’t Take",
        sight: "Black still, but the knot at its end has begun, very slightly, to give",
        scene:
          "*Ye Xuan’s banners are down. The war is over. Empress Ye Mo has read her spymaster’s report three times, which she has not done for anything in six hundred years.*\n\n" +
          "*The boy beaten, and walking. Not a single minister hanged, not a single maid taken. The Hall of Gifts as it was: twelve gilded cages over the throne, still empty. A conqueror always fills the cages first. She has watched it done for twelve centuries.*\n\n" +
          "“The Tribunal promised us a demon,” *she says to the empty hall.* “We were looking forward to it.”\n\n" +
          "*From a drawer of black glass she takes a small ivory tablet, smooth and blank, and turns it in the lamplight. She does not mark it. Not yet. A tablet like this is only for surprises, and surprises must be confirmed.*\n\n" +
          "*Then the doors open, and the villain of Cloudpeak walks the length of the hall beneath the cages, alone, at an easy pace, and bows to her beautifully.*\n\n" +
          "*She watches him with her chin on her hand.* “Well, villain? You have won. Everyone takes something from the Abyss. We are waiting to learn what you take.”",
        options: [
          {
            tone: "noble",
            label: "Tell her you came for an ally, not a throne",
            prompt: "“An ally, Empress. Your throne is yours. I have no use for a chair I didn’t earn.”",
            reply: "“An ally.” *She tastes the word like an unfamiliar wine.* “We have only ever had subjects and corpses. How novel.”",
            thought: "He said ‘yours’ about my throne as if it were obvious. It has not been obvious to anyone in centuries.",
          },
          {
            tone: "charm",
            label: "Ask only for an evening of her time",
            prompt: "“An evening of your time, Majesty. I’m told it’s the rarest thing in the Abyss.”",
            reply: "“It is.” *Her nail taps the armrest.* “We shall see whether you are worth an evening, villain. Most are not worth a cup.”",
            thought: "He asked for the one thing I never sell. I find I want to give it.",
          },
          {
            tone: "villain",
            label: "Say you already took the boy’s certainty",
            prompt: "“I’ve taken what I came for. The boy’s certainty. It was the only valuable thing he had.”",
            reply: "*A slow, delighted smile.* “Wicked.” *She sets the tablet face down.* “Do go on being wicked. We may keep you.”",
            thought: "He robbed a hero and left the vault alone. A thief with taste. At last.",
          },
        ],
      },
      {
        title: "A Prologue in Black Glass",
        sight: "Black, frayed now along its length, as if twelve centuries were coming unstitched",
        scene:
          "*One mark on the ivory tablet. She keeps touching it.*\n\n" +
          "*Late, with the chessboard still scattered across the floor where she swept it, she speaks without turning.* “Every few centuries a golden child comes, and the whole world bends to help him take what the old powers hold. I have watched it happen four times. Read me my page, villain. I want to hear it from someone who isn’t frightened of me.”\n\n" +
          "*You read it to her. Twelve hundred years of reign, written as a prologue. A throne made strong so that a boy could take it. An old emperor’s blood kept warm in a foundling’s veins, so that a ‘usurper’ could be unseated by an heir. Her ending in a single line: the empress in silver chains, her court handed round to the hero like sweets.*\n\n" +
          "*She swirls her wine and does not drink.* “Scenery,” *she says at last.* “Twelve centuries, and we were scenery.”\n\n" +
          "*Then she turns.* “You knew. You could have waited one night after the boy fell and bought this court cheap from the Tribunal. Why the chess?”\n\n" +
          "“Because the price was your people.”\n\n" +
          "*For the first time, she forgets to say ‘we’.* “I didn’t expect that.”",
        options: [
          {
            tone: "noble",
            label: "Tell her no page is worth her court",
            prompt: "“No page is worth your court, Empress. Not even one with my name in it.”",
            reply: "“Careful, villain.” *Softly.* “Say things like that and I shall start believing them, and then where will either of us be?”",
            thought: "He put Mei Ying and the ghost and my old headsman above an empire. So would I. I had not known that.",
          },
          {
            tone: "charm",
            label: "Point out that scenery doesn’t win chess games",
            prompt: "“Scenery doesn’t lay traps thirty moves deep, Majesty. You were never the backdrop.”",
            reply: "“Flattery.” *She reaches for the tablet, stops, and laughs.* “Accurate flattery. That is so much worse.”",
            thought: "He remembers the second game. He lost it honestly. Heaven never once let me win honestly.",
          },
          {
            tone: "villain",
            label: "Promise the Script will regret casting her",
            prompt: "“Then let’s teach the author what happens when the scenery bites.”",
            reply: "*Her smile is slow and very old.* “Oh, I should like that.” *She leans close.* “I bite exquisitely.”",
            thought: "Twelve centuries of being cruel to bored men. He offers me something worth being cruel to.",
          },
        ],
      },
      {
        title: "The Succession Decree",
        sight: "Black torn open at the knot, its loose end reaching for your violet",
        scene:
          "*The Tribunal’s envoy reads his decree in the Hall of Gifts before the whole court, the eleven spared ministers kneeling in their rows.* “By the will of Heaven, the Empress of the Velvet Abyss shall abdicate in favour of the blood-heir.” *He smiles thinly.* “The Patriarch notes that Her Majesty has a succession plan already sealed in her own archive. Even the Empress knows she is tired.”\n\n" +
          "*The court does not breathe. It is true. She wrote it a century ago.*\n\n" +
          "*Ye Mo smiles.* “Yan Luo. Fetch it.”\n\n" +
          "*He brings the sealed decree on a black cushion. She breaks the seal herself, glances at her own handwriting, and lays it on the brazier beside the Tribunal’s scroll. They burn together.*\n\n" +
          "“We were tired,” says the Empress of the Velvet Abyss, to every minister who owes her his neck. “I am not.” *She rises.* “Hear us. The Abyss is allied to Cloudpeak by our choosing. Not Heaven’s. Not the Patriarch’s. Ours.”\n\n" +
          "*She sweeps the ashes into a little jar and hands it to the envoy.* “For your master. He collects what is left of other people.”\n\n" +
          "*She does not look at you once until he is gone. Then she cannot stop.*",
        options: [
          {
            tone: "noble",
            label: "Stand at her side while the ashes cool",
            prompt: "“A century of tiredness in one brazier. It suited you to burn it yourself.”",
            reply: "“Everything suits me.” *Her hand finds your sleeve, briefly, where the court can see.* “But that suited me best.”",
            thought: "I let him stand by the throne in front of my ministers. They will gossip for a decade. Good.",
          },
          {
            tone: "charm",
            label: "Ask whether she plans to retire ever",
            prompt: "“So no retirement, Majesty? I’d begun to look forward to your memoirs.”",
            reply: "“My memoirs would get you executed in eleven provinces.” *She marks the tablet.* “I shall write them anyway, villain. You come off very well.”",
            thought: "I nearly gave up the throne for boredom. Now I can’t imagine being bored again. His fault.",
          },
          {
            tone: "villain",
            label: "Note the envoy’s jar will reach the Patriarch",
            prompt: "“He’ll carry that jar all the way to the Patriarch. I’d love to see his face.”",
            reply: "“So should I.” *A wicked look.* “Shall we go and see it together, one day? I hear the Citadel has a very long staircase.”",
            thought: "I said ‘we’ and meant two people. There is a first time for everything, it seems.",
          },
        ],
      },
      {
        title: "A Mark She Didn’t Make",
        sight: "Violet from end to end: no knot, no chain, no cage",
        scene:
          "*After the rite beneath the cages, after the court has gone and Shu Yao’s blue lanterns have settled into the oldest one, Ye Mo finds you on the obsidian balcony above the Abyss.*\n\n" +
          "“You are looking at me with that sight of yours,” *she says.* “Don’t lie. You have the face of a man reading.”\n\n" +
          "*You tell her. The black is gone. No knot at its end, nowhere for a chain to hang, no line in any boy’s story. Her thread runs violet now, dark as black orchid and twice as proud, and no Script holds it.*\n\n" +
          "“Violet,” *she says slowly.* “Yours.”\n\n" +
          "“Yours. I only wore it first.”\n\n" +
          "*She takes out the ivory tablet and holds it, nail poised over the next groove, while her wine goes warm. Then, slowly, she scores the mark.* “That one I did not see coming. I didn’t know a thread could change colour at my age.”\n\n" +
          "*She leans on the balustrade beside you, shoulder to shoulder, the way equals stand.* “Twelve hundred years, I thought I was the author of my reign. I was a prologue.” *Her voice is soft and wholly unimperial.* “Tonight I am a first page. I find I want to read it slowly.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the page is hers to write",
            prompt: "“Then write it, Ye Mo. I’ll only read it if you let me.”",
            reply: "“You’ll read it.” *Her shoulder presses yours.* “You’re in most of the chapters, villain. Behave accordingly.”",
            thought: "He called me by my name and nothing else. No title, no ‘Majesty’. I let him.",
          },
          {
            tone: "charm",
            label: "Ask what happens when the tablet is full",
            prompt: "“And when the tablet is full? You’ve never told me.”",
            reply: "“I still don’t know.” *She smiles, delighted.* “Isn’t it wonderful? I haven’t not known something in twelve hundred years.”",
            thought: "My whole future is blank. I used to fear that. Now I want to fill it slowly, with him.",
          },
          {
            tone: "intimate",
            label: "Draw her close against the night wind",
            prompt: "“Come here. The Abyss wind is cold, even for an empress.”",
            reply: "*She lets you, which no one has dared to ask of her in centuries.* “Not tonight, villain. Tonight I only want this.” *A breath.* “Soon. Somewhere I choose.”",
            thought: "He held me and asked for nothing more. Being met. I keep finding new ways it happens.",
          },
        ],
      },
    ],
  },

  // ============================================================== Shen Yi · Nine-Heavens sword fairy (pure)
  {
    companionId: "shenyi",
    start: "red",
    role: "Jiang Wuya",
    sight: "Red, bound to Jiang Wuya’s gold, a farmer’s black thread wound round her sword hand",
    rumour: "“The warrant names him a demon in a gentleman’s face who feeds on fallen sects. This one was sent to confirm it.”",
    steps: [
      {
        title: "Articles of the Warrant",
        sight: "Red still, but thinning wherever it crosses the farmer’s black",
        scene:
          "*Shen Yi has the Tribunal’s warrant open on her desk, its nine articles copied out in her immaculate hand. Beside each is a line for evidence. She has been filling them in, by the rites, since the day she arrived.*\n\n" +
          "*She asks you to sit, then stands herself, because the accused sits and the judge does not.*\n\n" +
          "“Article Three,” *she says.* “‘He plunders the villages below his mountain.’” *Her voice is very level.* “At the farmer’s field, Li Dahe’s widow told this one that grain has come to her door every month since spring. Rice, salt, seed. Sealed with a cloud.” *She looks at you.* “Since spring, Sovereign. Before this one ever asked to see the field. Before you knew this one would ask.”\n\n" +
          "“The Tribunal’s records reached my Shadow Hall in spring.”\n\n" +
          "“So you read the name of a man this one killed, and fed his family.” *Her hand tightens on the brush.* “And said nothing to the judge sent to condemn you.”\n\n" +
          "*She strikes Article Three through with one clean line. It is the fourth she has struck.*\n\n" +
          "“This is highly irregular,” *she says, and her voice is not quite level now.*",
        options: [
          {
            tone: "noble",
            label: "Tell her the grain was owed, not given",
            prompt: "“It wasn’t a gift, Shen Yi. The Tribunal owed that family a harvest. Someone had to pay it.”",
            reply: "“Owed.” *She writes it in the evidence column.* “This one will remember that word. She has a great deal of it to pay.”",
            thought: "He paid my debt before I knew I had one. A demon would have held it over me.",
          },
          {
            tone: "charm",
            label: "Ask how many articles remain",
            prompt: "“Four struck. Five to go. Shall I clear my evenings?”",
            reply: "“This one does not require your evenings.” *A pause, scrupulously honest.* “She will, however, accept them. For the investigation.”",
            thought: "For the investigation. I said it with a straight face. I am becoming a liar. No. I am becoming something.",
          },
          {
            tone: "villain",
            label: "Say a true demon plans for the long term",
            prompt: "“A clever demon feeds the widow first. It makes the judge’s sword so much heavier.”",
            reply: "“That is precisely what the Tribunal would say.” *She regards you with an iron conscience and soft eyes.* “It is a strange demon who argues the prosecution’s case for it.”",
            thought: "He tried to make me doubt him. It only made me doubt the warrant more.",
          },
        ],
      },
      {
        title: "Why the Farmer Died",
        sight: "Red, knotted round the farmer’s black so tightly the two look like one cord",
        scene:
          "*She brings you a page torn from the Correction Ledger, Patriarch Cang’s seal at its foot. Beside Li Dahe’s name, in a hand that is not the Tribunal’s, a margin note glows faintly gold.*\n\n" +
          "“This one cannot read this script,” *she says.* “You can. Read it to her. Exactly, please.”\n\n" +
          "*You read it aloud.* “For the Saint-Son’s bride: a wound, that he may heal it.”\n\n" +
          "*She does not move. Li Dahe was marked black so that a girl of nineteen would carry his face in her dreams for six years, and so that, at his coronation, Jiang Wuya could speak of destiny and lift the grief from her, and she would fall into his arms in gratitude. A farmer died to make a hero’s courtship easier.*\n\n" +
          "“You saw this,” *she says.* “In this one’s thread. The first day.”\n\n" +
          "“Yes.”\n\n" +
          "“Then you knew the lines. Any man who knew the wound could have played the healer. The role was open.” *Her voice cracks into bluntness.* “Why give me the records instead of the comfort?”\n\n" +
          "“Because a dead man’s grave is no one’s courtship. Not his. Not mine.”\n\n" +
          "*She folds the page and presses it flat with her sword hand, which is shaking.*",
        options: [
          {
            tone: "noble",
            label: "Tell her Li Dahe was never hers to carry alone",
            prompt: "“His name isn’t yours to carry alone. Say it, and I’ll say it with you.”",
            reply: "“Li Dahe.” *Steadier, with you.* “Li Dahe. This one will say it until Heaven learns it too.”",
            thought: "He would not use my grief. He offered to share it. There is no rite for that, either.",
          },
          {
            tone: "charm",
            label: "Admit you’d have made a poor healer",
            prompt: "“Besides, I’d have made a terrible Saint-Son. I can’t give a speech about destiny with a straight face.”",
            reply: "*A breath that is nearly a laugh, and nearly a sob.* “No. You would have laughed in the middle. This one would have struck you.”",
            thought: "I laughed with a farmer’s death in my hands. He knew I needed to. How did he know?",
          },
          {
            tone: "villain",
            label: "Promise the hand that wrote it will answer",
            prompt: "“The man who sealed that page will answer for it. So will the hand that wrote the margin.”",
            reply: "“By the rites, the injured party may attend the sentencing.” *Her eyes are dry and very bright.* “This one intends to.”",
            thought: "I have never wanted to see anyone punished before. I want this. I am not sorry.",
          },
        ],
      },
      {
        title: "One Question, by the Rites",
        sight: "Red snapping loose from Jiang Wuya’s gold, the end turning toward you",
        scene:
          "*Jiang Wuya comes to the Mountain Gate in Saint-Son’s white with four Tribunal elders and a betrothal deed under Patriarch Cang’s own seal. Half of Cloudpeak gathers to watch.*\n\n" +
          "“A betrothal sealed before Heaven is not undone by a scene in a hall,” *he announces.* “Shen Yi is bewitched. I have come to free her and take her home.”\n\n" +
          "*Shen Yi steps forward and bows to him, with perfect form.* “By the Pavilion’s rites, Saint-Son, a betrothed may ask one question before the deed is honoured. This one asks it.” *She straightens.* “Name one thing she loves.”\n\n" +
          "“Heaven,” *he says at once.* “Duty. The Tribunal.” *He smiles, sure.* “Her destined husband.”\n\n" +
          "“Cranes,” says Shen Yi. *Gently.* “The cranes of the Sword Pavilion. She fed them every dawn for thirteen years. You walked past her each morning.”\n\n" +
          "*Behind her, a dozen disciples who have watched her at dawn on the cloud-terrace nod without meaning to. You say nothing at all.*\n\n" +
          "*She draws her sword, lays the deed on the gate stone, and splits Patriarch Cang’s seal with the pommel.* “This one declines.” *She sheathes, and walks to your side.* “And chooses.”\n\n" +
          "*Jiang Wuya looks up at the sky, waiting for it to answer. It does not.*",
        options: [
          {
            tone: "noble",
            label: "Return the broken seal to him courteously",
            prompt: "“Your seal, Saint-Son. Take it home. I’m told cranes like Citadel bread.”",
            reply: "“That was unkind,” *she murmurs.* “Slightly.” *Her shoulder touches yours.* “This one will not correct it.”",
            thought: "He gave the Saint-Son back his seal with a bow. Jiang Wuya will remember the bow longer than the words.",
          },
          {
            tone: "charm",
            label: "Admit you’d have known the cranes too",
            prompt: "“If he’d asked me, I’d have said the cranes as well. And the list you keep in your sleeve.”",
            reply: "*She turns scarlet to the ears.* “That list is classified.” *Very quietly:* “You may see item four. Later.”",
            thought: "He noticed the cranes, and the list, and said neither until I had chosen. Unbearable man.",
          },
          {
            tone: "intimate",
            label: "Take the hand she offers, before them all",
            prompt: "“Then I’ll take your hand where the Tribunal can see it.”",
            reply: "*She gives it, not a vassal’s hand, an equal’s.* “Let them write it down,” *she says.* “Correctly, for once.”",
            thought: "Four elders and a Saint-Son watched me choose. My hand has never been so steady.",
          },
        ],
      },
      {
        title: "The Black Thread Lets Go",
        sight: "Violet, and her sword hand bare of any thread at last",
        scene:
          "*Dawn on the cloud-steps outside the Empress’s hall. She has resigned from the Tribunal and given away the ledger, and the sword at her hip bears no master’s name. The cranes are flying below you, over the cloud-sea.*\n\n" +
          "*She stops on the step above, so that her eyes are level with yours.* “By the rites, the accused may be asked one question. This one asks it.” *She considers the rule.* “What colour is she now?”\n\n" +
          "*You look. For six years a farmer’s black thread has been wound round her sword hand, tight as a binding. This morning it lies loose across her palm, and as you watch it slips away like a ribbon in the wind. And her own thread, red for a Saint-Son who never once looked at the cranes, is violet now: clear and bright as the sky before sunrise. No Script holds it.*\n\n" +
          "“Violet,” *she says.* “Like yours.”\n\n" +
          "“Mine was the first. You wrote yours yourself.”\n\n" +
          "*Her composure cracks, all at once, into blunt honesty.* “This one would like to kiss you, and a great deal more, and she is not ready, and she intends to say both.” *Scarlet.* “There. Said.”\n\n" +
          "“Li Dahe,” *she adds softly, to the morning. She will go on saying it.*",
        options: [
          {
            tone: "noble",
            label: "Tell her both answers are welcome",
            prompt: "“Both are welcome, Shen Yi. Take as long as you like. Nothing is written now.”",
            reply: "“Nothing is written.” *She smiles, astonished.* “Then this one will take her time. And then she will not.”",
            thought: "He waits as though waiting were a gift. It is, from him.",
          },
          {
            tone: "charm",
            label: "Suggest she add it to her list",
            prompt: "“Shall I add ‘a great deal more’ to your list of forbidden things? Item forty-two?”",
            reply: "“It is already item forty-one.” *Mortified.* “This one has said too much. She withdraws.” *She does not move.*",
            thought: "He made me laugh with my face on fire, on the steps of the Upper Citadel. Pure, they called me. I am. I’m also his.",
          },
          {
            tone: "intimate",
            label: "Let her kiss you, and stop there",
            prompt: "“Then kiss me now, and keep the rest for when you’re ready.”",
            reply: "*She does, with no apology at all, and stops herself with a hand on your chest.* “...Soon,” *she whispers.* “This one is very nearly ready.”",
            thought: "I didn’t apologise first. I didn’t even remember the rite. The cranes were watching. I didn’t care.",
          },
        ],
      },
    ],
  },
];
