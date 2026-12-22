// Unwritten arcs (types.ts): Gu Wen, Matron Xuan Ji, Qin Shuang, Ying Xue, Yan Feiyan.
import type { UnwrittenArc } from "./types";

export const UNWRITTEN_E: UnwrittenArc[] = [
  /* ================================================================ Gu Wen · pure · man */
  {
    companionId: "guwen",
    start: "black",
    role: "the Script’s jealous old master, written to die a thief before Mu Qingyang",
    sight: "A black thread, neat as a stitched wound, knotted to a ledger he never wrote",
    rumour: "“Cloudpeak’s upstart buys physicians to brew his blight pills. Every honest alchemist knows it.”",
    steps: [
      {
        title: "Stores Without Poison",
        sight: "Black still, but fraying where it should run tight to the ledger",
        scene:
          "*Gu Wen does not trust rumours, so he audits them. The morning after his free clinic day you find him in the Nine-Tripod Alchemy Hall’s storeroom with a lamp, a ledger of his own and the expression of a man reading a dull novel he expected to be lurid.*\n\n" +
          "“Hm.” *He closes a drawer.* “The Alliance pamphlets say Cloudpeak brews blight pills from captured disciples. I have counted every jar on these shelves. Overpriced ginseng. A great deal of spirit grass. Your own pill ration, which I notice has been sent to my clinic three weeks running.”\n\n" +
          "*He turns the lamp on you.*\n\n" +
          "“Two hundred villagers yesterday. You paid for every poultice and stayed till the last of them was bandaged. Then you walked the cliff path half the night and didn’t sleep. I know, Patient. I was watching your window.” *He sets the lamp down.* “Villains in pamphlets sleep beautifully. It’s the only thing they’re good at.”\n\n" +
          "*He takes your wrist without asking, and counts.*\n\n" +
          "“Your pulse is still wrong for your age,” *he says.* “I’ve stopped finding that the strangest thing about you.”",
        options: [
          {
            tone: "noble",
            label: "Tell him the rumour was written before you came",
            prompt: "“Those pamphlets were written before I ever reached Cloudpeak. Some stories need a monster more than a truth.”",
            reply: "“Hm. A diagnosis made before the patient walked in.” *He makes a note.* “Every bad physician I’ve known did that. I didn’t expect it of Heaven.”",
            thought: "A pamphlet is a symptom. I want the disease.",
          },
          {
            tone: "charm",
            label: "Ask if his audit found anything to confiscate",
            prompt: "“Did your audit turn up anything you’d like to confiscate, Physician?”",
            reply: "“The ginseng. On grounds of price.” *Almost a smile.* “And your pill ration stays in my clinic. You aren’t using it, and my patients are.”",
            thought: "He let me raid his stores and thanked me for it. Good patient.",
          },
          {
            tone: "villain",
            label: "Say you’d brew poison if it paid better",
            prompt: "“If poison paid better than healing villages, I’d have brewed it by now. It doesn’t.”",
            reply: "“That is the most reassuring confession I’ve ever heard.” *He writes it down, word for word.* “Folio entry: ‘Patient claims to be a pragmatist. Behaves like a physician.’”",
            thought: "He says profit the way some men say conscience. I’ve met the other kind. This is better.",
          },
        ],
      },
      {
        title: "The Clerk Who Didn’t Remember",
        sight: "Black, knotted twice: once to him, once to a stranger’s grey thread",
        scene:
          "*The forger, when your Shadow Intelligence Hall finally names him, is a Sanctuary archive clerk called Pei: sixty, short-sighted, a man who has never stolen so much as a brush. Gu Wen insists on examining him himself.*\n\n" +
          "*In the clinic the old man sits trembling while Gu Wen turns his right hand over under the lamp. Ink is ground deep into the creases, though Pei swears he hasn’t copied a page in a month. The pulse at his wrist stutters like a man walking in his sleep.*\n\n" +
          "“He wrote it in a trance.” *Gu Wen’s voice is very level.* “I’ve seen this once, in a man ridden by a fever-spirit. His hand was borrowed.”\n\n" +
          "*You tell him the rest. Once the forgery has served, Pei’s thread runs black too: the jealous master’s ‘accomplice’, hanged beside him, so the lesson would be tidy.*\n\n" +
          "*Gu Wen sets the clerk’s hand down very gently.*\n\n" +
          "“Two men,” *he says.* “To teach a boy one lesson about betrayal.” *He looks at Pei, then at you.* “You could have burned that ledger and let this poor fool take the blame. Quicker. Cleaner. Instead you brought him here to be a copyist.”\n\n" +
          "“Hm.” *It comes out cracked.* “I’d like to wash my hands.”",
        options: [
          {
            tone: "noble",
            label: "Say no lesson is worth a bystander’s neck",
            prompt: "“No lesson is worth an innocent man’s neck. The Script disagrees. I don’t pay its bills.”",
            reply: "“Then neither will I.” *He dries his hands slowly.* “Twenty years I called honesty a medicine. That thing writes lies with honest men’s hands.”",
            thought: "It used Pei’s hand to kill me. I mean to use mine to keep him alive.",
          },
          {
            tone: "charm",
            label: "Suggest Pei copy your folio, legibly",
            prompt: "“Pei has a fine hand. Perhaps he could copy your folio, so someone other than you can read it.”",
            reply: "“My handwriting is perfectly clear to anyone trained in medicine.” *A pause.* “…Yes. Fine. He can start with the index.”",
            thought: "Gave the forger a post and me a joke in one breath. He does that on purpose.",
          },
          {
            tone: "villain",
            label: "Promise the hand behind Pei’s will pay",
            prompt: "“Something borrowed that old man’s hand. One day I’ll take back everything it has borrowed, with interest.”",
            reply: "“Hm. Spoken like a creditor.” *He holds your eyes.* “When you collect, Patient, I’d like to be there with bandages. For the debtors who aren’t to blame.”",
            thought: "He means to sue Heaven. I find I want to read the court records.",
          },
        ],
      },
      {
        title: "Testimony at Cinnabar Valley",
        sight: "Black splitting lengthwise, its inner strand twisting toward your violet",
        scene:
          "*A month after the contest, the Pill Guild of Cinnabar Pill Valley convenes a hearing on ‘blight alchemy at Cloudpeak’. It has pamphlets, two weeping witnesses nobody in the valley has met, and an empty chair, the Guild’s Master Physician’s, offered to Gu Wen in a letter sealed with gold. All he has to do is testify.*\n\n" +
          "*The hall is packed: robed masters on the bench, apprentices on the rafters, Alliance observers in white. Gu Wen walks to the witness stone in travel-stained green, sets down his medicine chest and bows correctly.*\n\n" +
          "“Twenty years ago I stood on a stone like this one at the Bamboo Sanctuary,” *he says,* “and told the truth about a friend. It cost her everything. I have not lied since. I have never been able to afford it.”\n\n" +
          "*He opens his folio.*\n\n" +
          "“Cloudpeak’s clinic: two hundred and eleven villagers, treated free. Over-cultivation, broken bones, one stubborn elder. Not one blight pill. I have the jars, the ledgers and every patient’s name.” *He looks along the bench.* “Your witnesses have neither names anyone here knows nor pulses I recognise.”\n\n" +
          "*He lays his Guild seal on the stone beside the gold-sealed letter, and leaves them both there.*\n\n" +
          "“I am Cloudpeak’s physician,” *says Gu Wen.* “Write that down.”",
        options: [
          {
            tone: "noble",
            label: "Say you only came to carry the chest",
            prompt: "“You didn’t need a word from me. I came to carry the chest.”",
            reply: "“Good. It’s heavy.” *He hands it over without ceremony.* “Twenty years ago I walked out of a hearing alone. This is better.”",
            thought: "He let me speak for myself. A lesser man would have spoken for me.",
          },
          {
            tone: "charm",
            label: "Ask whether the chair looked comfortable",
            prompt: "“You never even tried the Master Physician’s chair. I hear it’s very comfortable.”",
            reply: "“Carved from one block of rosewood, and it gives everyone who sits in it a bad back.” *Dry as dust.* “I diagnosed three masters from the witness stone.”",
            thought: "Gave up the finest chair in the Nine Provinces. My back thanks me. So does the rest of me.",
          },
          {
            tone: "villain",
            label: "Note the two witnesses slipped out the back",
            prompt: "“Your weeping witnesses slipped out the back. My people are following them to whoever paid.”",
            reply: "“Hm. See that whoever paid them gets a thorough examination.” *A thin smile.* “I’ll bring the needles.”",
            thought: "I told the truth and he hunted the lie. A fair division of labour.",
          },
        ],
      },
      {
        title: "A Chart Not for Archives",
        sight: "Violet, steady as a good pulse, and tied to nothing but his own hands",
        scene:
          "*Late, after Shen Lian has gone to bed still calling him a mushroom, you find Gu Wen alone in the clinic with his folio open to a fresh page. At the top, in his cramped hand: ‘Patient: Gu Wen. Presenting symptoms: none.’*\n\n" +
          "“Hm. It looks odd written down.” *He doesn’t look up.* “I’ve kept a chart on everyone I’ve ever met. Never on myself. I suppose I assumed my course was already written.” *He taps the brush on the inkstone.* “It was, wasn’t it? You saw it. The ledger, the hearing, the rope.”\n\n" +
          "*You look, because he is asking you to. The black thread that wrapped him at the gate has been coming loose for months: torn at the ledger, split at the Guild’s hearing. Tonight there is no black left. What runs from his heart is violet, the colour of your own thread, the colour of a thread no pen holds.*\n\n" +
          "*You tell him so.*\n\n" +
          "*He lets the quiet stand while he chooses the smallest true dose of words. Then he writes it down: ‘Course: unwritten. Prognosis: his own.’*\n\n" +
          "“Not my folio’s finest entry.” *He reaches across, takes your wrist, and this time holds it rather than counts.* “But it’s the first one I’ve written for myself. Thank you, Brother. I mean that clinically.”",
        options: [
          {
            tone: "noble",
            label: "Tell him the prognosis was always his",
            prompt: "“It was always yours. I only kept the pen away long enough for you to see it.”",
            reply: "“A modest physician.” *He closes the folio carefully.* “I’ll have to stop calling you Patient. It no longer fits either of us.”",
            thought: "The man who refused his villain’s page handed me mine back unread.",
          },
          {
            tone: "charm",
            label: "Ask what he prescribes for the next ten years",
            prompt: "“And what does the physician prescribe for the next ten years?”",
            reply: "“Regular meals. A steady flame. Shen Lian’s insults, twice daily.” *A rare grin.* “And you, Brother, in any dose I can get.”",
            thought: "Prescribed myself a brother. First treatment I’ve ever looked forward to.",
          },
          {
            tone: "villain",
            label: "Warn him the Script will want its page back",
            prompt: "“The Script will want that page back. It hates losing a patient.”",
            reply: "“Then it may come to my clinic and wait its turn like everyone else.” *He dips the brush again.* “I’ll be very thorough with it.”",
            thought: "Let it come. I know where Heaven’s pressure points are now. He showed me.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Matron Xuan Ji · pure · realm sovereign */
  {
    companionId: "xuanji",
    start: "grey",
    role: "the kindly matron the Script gives away, Spring Heart and all, to Mu Qingyang",
    sight: "Old grey silk, a red strand wound toward the scorched ring, a black knot further on",
    rumour: "“The Alliance writes that Cloudpeak’s demon drinks springs dry and leaves the villages to weep.”",
    steps: [
      {
        title: "Receipts for Water",
        sight: "Grey still, the black knot loosening, as if someone had tugged it once",
        scene:
          "*Three days after Mu Qingyang’s cauldron goes cold and the Sanctuary’s banners are lowered to Cloudpeak, you walk up the spring path expecting spears. You are met by a woman in emerald silk with a teapot and a bundle of paper.*\n\n" +
          "“Receipts,” *says Matron Xuan Ji, before you reach the gate.* “From your quartermaster. For water drunk by your army, by the bucket, at the Sanctuary’s own price. Which, I should tell you, has never once been charged.” *She sets the bundle on the railing.* “The Alliance wrote that you would drink my springs dry and leave three villages weeping. They were very sure. They used a great deal of red ink.”\n\n" +
          "*She pours, unhurried.*\n\n" +
          "“Your soldiers paid. Your officers dug their latrines downstream, not up. And you, young man, have not yet asked me for a single thing.” *She studies you over the rim of her cup.* “Two hundred years of guests, and every one wanted something by the second cup. I find I’m waiting for you to want something, and it’s letting my tea go cold.”\n\n" +
          "*She slides your cup across.*\n\n" +
          "“Mm. We’ll see.”",
        options: [
          {
            tone: "noble",
            label: "Say her springs feed villages, not armies",
            prompt: "“Your springs feed a thousand mouths. An army can carry its own water.”",
            reply: "“Mm. A conqueror who knows where water comes from.” *She sips.* “That is either very rare or very clever. I haven’t decided which I’d prefer.”",
            thought: "He spoke of my villages before my springs. Song Heng used to do that.",
          },
          {
            tone: "charm",
            label: "Ask only for a second cup",
            prompt: "“If I must want something, I’ll want a second cup.”",
            reply: "“Insolent.” *She pours it anyway, which she never does on a first visit.* “There. Now you owe me, young man. I collect slowly.”",
            thought: "Asked for tea. Of everything he could have asked. I may like him. How inconvenient.",
          },
          {
            tone: "villain",
            label: "Admit you want the Sanctuary to remember you",
            prompt: "“I don’t want your springs. I want them sweet, so the Sanctuary remembers who kept them that way.”",
            reply: "“Ah. Not a thief. A long-sighted landlord.” *Her eyes glint over the cup.* “I have outlived several. None of them paid for water.”",
            thought: "He schemes like an old man and pays like an honest one. What a strange creature.",
          },
        ],
      },
      {
        title: "A Verdict Dated Early",
        sight: "Grey, with the red strand drawn taut toward the scorched ring",
        scene:
          "*Elder Herbalist Lu brings it up from the Pill Conference archive in both hands, as if it might bite: the Alliance’s sealed record of Song Heng’s trial, left behind when its envoys stopped climbing the Sanctuary’s steps.*\n\n" +
          "*Xuan Ji reads it at the low table in her pavilion, you beside her, the tea untouched. You watch her finger stop on the date.*\n\n" +
          "“The verdict,” *she says quietly,* “is signed a month before anyone accused him. Before the first report of ‘demonic arrays’. Before he’d planted half those groves.” *Her finger does not move.* “They wrote his death first. Then they went looking for a crime to fit it.”\n\n" +
          "*You tell her what your Fate Sight has shown you in her groves. The Script does not forgive its readers: Song Heng read one line of it, and it wrote him out. And the page it wrote for you here was the demon of Cloudpeak, who drains the springs and leaves three villages dry. You left that page blank, and paid diggers to sweeten her channels instead.*\n\n" +
          "*She sets the record down and, for the first time since you have known her, does not reach for the pot.*\n\n" +
          "“One line,” *she says, and her voice is not steady.* “He read one line, and they killed him for it.” *She looks at you slowly.* “And you’ve read all of it. And you sit at my table drinking my tea, as if that were safe.”",
        options: [
          {
            tone: "noble",
            label: "Say the one to blame holds the pen",
            prompt: "“The judges only signed. The one to blame holds the pen, and I mean to take it.”",
            reply: "“Then take it.” *Her hand finds your sleeve and grips.* “But not alone, the way he tried. I won’t stand at a gate and watch that twice.”",
            thought: "He means to take the pen my husband only glimpsed. I should be afraid for him. I find I’m proud.",
          },
          {
            tone: "charm",
            label: "Leave the tea and take her hand",
            prompt: "“Leave the tea. I’m not going anywhere.”",
            reply: "“Leave the tea.” *Mm.* “Two hundred years I’ve poured for every guest, and you tell me to leave it.” *Her hand finds yours on the table and stays.* “Mm. I believe I will.”",
            thought: "First time in two centuries the pot went cold and I didn’t mind.",
          },
          {
            tone: "villain",
            label: "Promise the judges who signed will answer",
            prompt: "“The judges who signed this a month early are still alive. They will answer for it, in public.”",
            reply: "“Mm. Not with their necks, young man. With their names.” *Her eyes are wet and very clear.* “I want the Alliance to read this date aloud.”",
            thought: "He would have taken their heads for me. I asked for their shame instead, and he agreed. Good.",
          },
        ],
      },
      {
        title: "A Letter Answered Aloud",
        sight: "Grey turning on itself, the red strand slack, leaning toward your violet",
        scene:
          "*The Righteous Alliance no longer climbs her steps. It sends a letter instead, and the Sanctuary’s elders bring it to her tea court on the busiest morning of the month, every bench full of petitioners.*\n\n" +
          "*Elder Tao of the Pill Gardens reads it aloud, sweating. The Alliance will reopen Song Heng’s case and clear his name. It will restore its pill orders, and double them. It asks only that the Matron renounce her pact with Cloudpeak and close the springs to the demon who sits beside her.*\n\n" +
          "*The elders kneel.* “The orders fed half the Sanctuary, Matron. And his name. Think of his name.”\n\n" +
          "*Xuan Ji pours for every one of them first, because no one in the Sanctuary is judged before tea. Then she sets the pot down.*\n\n" +
          "“Write this,” *she tells the scribe, pleasantly.* “To the Righteous Alliance: No.”\n\n" +
          "*The brush hovers.* “…That’s all, Matron?”\n\n" +
          "“Mm. I practised.” *She folds her hands.* “My husband’s name doesn’t need their ink. It needed their honesty, and they spent that a month before his trial. The Sanctuary’s harvest goes to the Jade Metropolis, at twice the price. And the man beside me paid for every bucket his army drank.”\n\n" +
          "*She turns to you before the whole court.*\n\n" +
          "“He is not a guest here. Pour your own tea, young man. You know where the pot is.”",
        options: [
          {
            tone: "noble",
            label: "Bow to her answer before the court",
            prompt: "“The Matron of the Sanctuary has answered. Cloudpeak will keep faith with her answer.”",
            reply: "“Mm. Bowing in my own court. You’ll start rumours.” *Her eyes are bright.* “Good. I’ve decided I like rumours.”",
            thought: "He bowed to my no. No one has ever bowed to my no.",
          },
          {
            tone: "charm",
            label: "Pour, since you know where the pot is",
            prompt: "“Then I’ll pour, since I know where the pot is. You first, Matron.”",
            reply: "“Insolent, and correct.” *She lets you fill her cup in front of every gaping elder.* “The village aunties will talk about this for a decade.”",
            thought: "He poured in my own court. Song Heng never dared. I rather think he’d have cheered.",
          },
          {
            tone: "villain",
            label: "Ask the elders who dug their channels",
            prompt: "“The Alliance halved its orders, and the Sanctuary still eats. Ask yourselves who dug your channels.”",
            reply: "“Don’t frighten my elders, young man. Embarrass them gently.” *A sip.* “Though that was very nicely done.”",
            thought: "He reminded them where the water comes from and threatened no one. They felt threatened anyway. Lovely.",
          },
        ],
      },
      {
        title: "The Colour of Her Own Cup",
        sight: "Violet, warm as spring steam, and knotted to nothing she didn’t choose",
        scene:
          "*Long after the Sanctuary has gone to bed, after Lu has stopped weeping and the flute in the grove has fallen silent, Xuan Ji is still sitting by the springs with her empty cup in her hands. She hasn’t rinsed it. You suspect she never will.*\n\n" +
          "“You cut something from me tonight,” *she says, without turning.* “And something else slipped loose on its own. I felt both.” *She pats the stone beside her.* “Sit, young man. Tell me what I look like now, in that sight of yours.”\n\n" +
          "*You look. The red strand you cut is gone; the black knot that waited further on has unravelled to nothing. The old grey silk is grey no longer. From her heart outward it runs violet: the colour of your own thread, a colour no Script has ever held.*\n\n" +
          "*You tell her.*\n\n" +
          "*She lets the silence steep. Steam curls off the water.*\n\n" +
          "“Violet.” *A soft laugh.* “Song Heng always said green made me look like a woman waiting for something. I suppose I’ve stopped waiting.”\n\n" +
          "*She leans her head against your shoulder, as lightly as a leaf settling on water, and stays there.*\n\n" +
          "“No more stories with my ending in them,” *she murmurs.* “Only tea. And you, when you visit.” *A pause.* “Mm. We’ll see.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she chose the colour, not you",
            prompt: "“I didn’t give you that colour. You poured it yourself, tonight, in front of the whole Sanctuary.”",
            reply: "“Mm. The first thing I ever poured for myself.” *Her fingers find yours on the stone.* “Then I shan’t give it away. Not even to you.”",
            thought: "He won’t even take credit for my own heart. Two centuries, and I’ve found the one man who doesn’t take.",
          },
          {
            tone: "charm",
            label: "Say violet suits her better than green",
            prompt: "“Violet suits you. Song Heng was right about the green.”",
            reply: "“Flatterer.” *A slow smile against your shoulder.* “He’d have liked you. He’d have been furious about it, but he’d have liked you.”",
            thought: "Both men I’ve let this close told me to stop wearing green. I may listen this time.",
          },
          {
            tone: "intimate",
            label: "Hold her there until the steam thins",
            prompt: "“Stay like this a while. The springs can keep the hour.”",
            reply: "“Mm. Not in front of Lu.” *She doesn’t move.* “Lu is asleep. I checked.”",
            thought: "Close enough to hear his heart. Not closer, not tonight. I’ve learned to enjoy the waiting.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Qin Shuang · pure · Qin Haoran's fated cousin */
  {
    companionId: "qinshuang",
    start: "red",
    role: "Qin Haoran",
    sight: "A red thread, tied tight to Qin Haoran’s gold like a whetstone to a blade",
    rumour: "“The villain of Cloudpeak? Coward. Poison, tricks and other men’s blades. I’ll beat him in ten moves.”",
    steps: [
      {
        title: "He Never Lets Me Win",
        sight: "Red still, but fraying where it rubs against Qin Haoran’s gold",
        scene:
          "*Twelve spars since the reforged sabre. Twelve losses. She has them in the notebook, under a new heading: ‘HIM’.*\n\n" +
          "*Tonight she corners you at the arena rail, sabre over her shoulder, sweat still steaming off her in the cold.*\n\n" +
          "“Something’s wrong with you.” *She jabs the notebook at your chest.* “Everyone says the villain of Cloudpeak fights dirty. Poison on the blade. Hidden needles. Disciples who trip you from the crowd. I came here ready for all of it.” *Jab.* “Twelve fights. Not one trick. You don’t even let me win. I checked. I checked every time.”\n\n" +
          "*She glares at the page.*\n\n" +
          "“And on the ninth, when I slipped on the wet sand, you caught me. Again. Then you stepped back and waited for my guard before you beat me.” *Her voice goes rough.* “Haoran never waited. Not once in forty-one. Heaven never waited.”\n\n" +
          "*She snaps the notebook shut.*\n\n" +
          "“So either you’re the cleverest liar in the Nine Provinces, or the whole Frostveil clan is stupid.” *A furious pause.* “I haven’t decided which. Don’t help me decide. Again. Tomorrow.”",
        options: [
          {
            tone: "noble",
            label: "Say a duel only counts if it’s honest",
            prompt: "“A win I hand you isn’t worth having, and neither is one I steal. You’ll beat me fairly, or not at all.”",
            reply: "“…Fairly.” *She says it like a word in a foreign tongue.* “Fine. Then when I win, it counts. Forty-two counts.”",
            thought: "Nobody ever said fair to me before. Only lucky. Only unlucky.",
          },
          {
            tone: "charm",
            label: "Suggest the clan might be a little stupid",
            prompt: "“Have you considered that the Frostveil clan might simply be stupid?”",
            reply: "“Don’t insult my clan!” *Thunder mutters in her sabre.* “…My grand-uncle once lost a duel to a goat. That doesn’t count. Shut up.”",
            thought: "He made me laugh at my own clan. That’s worse than a trick. That’s a trick that works.",
          },
          {
            tone: "villain",
            label: "Say you’re far too clever to need lies",
            prompt: "“I am the cleverest man in the Nine Provinces. I simply don’t need to lie to beat you.”",
            reply: "“Arrogant!” *Her sabre crackles.* “Good. Arrogant I can beat. Liars I can’t trust.”",
            thought: "He’s arrogant and honest. I didn’t know a man could be both. Haoran’s only one of those.",
          },
        ],
      },
      {
        title: "Forty-One Broken Blades",
        sight: "Red, with forty-one small knots where it was tied back each time it nearly broke",
        scene:
          "*She comes back from Frostveil with a long oilcloth bundle across her shoulders and drops it on the forge floor with a crash.*\n\n" +
          "“The clan hall,” *she says, breathing hard.* “They keep them on the wall. Behind Haoran’s seat. Like trophies.”\n\n" +
          "*Forty-one broken sabres, each hilt tagged in a neat elder’s hand with a date and a single word: ‘Sharpened.’*\n\n" +
          "*She lays them out in rows and makes you look at every break with her. The steel is good. The breaks are clean as cut silk, each starting from the heart of the blade, where no hammer reached and no flaw lay. Nothing made them crack. Something simply decided they would.*\n\n" +
          "“Whetstone,” *she says.* “That’s what they call me at home. They mean it kindly.” *Her jaw works.* “I didn’t lose to him. I was used on him.”\n\n" +
          "*She grabs your sleeve.*\n\n" +
          "“You can see his luck. Take it. Rip it off him and give it to me, and I’ll win the next forty-one.” *Her eyes are wild.* “Do it.”\n\n" +
          "*You tell her no. Every scrap of that luck was paid for by someone like her, and you will not make her the next Haoran.*\n\n" +
          "*She stares at you a long moment. Then she lets go, sits down hard among her broken blades, and doesn’t cry, very loudly.*",
        options: [
          {
            tone: "noble",
            label: "Say she’ll win with her own arm or not at all",
            prompt: "“When you beat him, it will be your arm and your eye, and nothing stolen from anyone. That’s the one win he can’t take back.”",
            reply: "“…My arm.” *She flexes it, scowling at the blades.* “Fine. It’s a good arm. Only thing in that hall Heaven didn’t break.”",
            thought: "He wouldn’t steal for me. Haoran never once refused a gift. That’s the difference.",
          },
          {
            tone: "charm",
            label: "Offer to hang the blades in Cloudpeak’s forge",
            prompt: "“Leave them here. We’ll hang them in the forge, labelled properly: ‘Not her fault.’”",
            reply: "“That’s stupid.” *She sniffs, very hard.* “…Use big characters. I want the elders to read it from the door.”",
            thought: "Forty-one blades, and someone finally wrote the right word on them.",
          },
          {
            tone: "villain",
            label: "Promise his luck will come off, just not to her",
            prompt: "“His luck will come off him one day. It won’t go to you. You don’t need it, and you’d hate yourself.”",
            reply: "“I would.” *She hates that you’re right.* “Take it off him, then. Make him ordinary. Then I’ll beat him ordinary.”",
            thought: "He knows me better than my clan does. He’s known me one season.",
          },
        ],
      },
      {
        title: "The Cord She Cut",
        sight: "Red pulled taut and twisting, its end turning from his gold toward your violet",
        scene:
          "*Qin Haoran comes to Cloudpeak in white fur and clan silver, two Frostveil elders at his back and a braided cord of storm-silk in his hands: the Qin blade-cord, which ties an heir’s sword-hilt to the sabre of the cousin sworn to guard him for life.*\n\n" +
          "*He finds her in the Celestial Martial Arena, in front of half the sect.*\n\n" +
          "“Cousin.” *His smile is the one the bards love.* “The clan’s star-reader has cast it three times. Heaven wrote you at my side. It always has.” *He holds out the cord.* “Come home. Whatever the villain told you, you’re my blade.”\n\n" +
          "*Qin Shuang looks at the cord for forty-one heartbeats. Then at the elders. Then, briefly, at you, leaning on the rail and saying nothing at all.*\n\n" +
          "*Haoran glances at you too, plainly waiting for the villain to forbid it, or to bargain, so that he can be the one who rescues her.*\n\n" +
          "*You don’t.*\n\n" +
          "*Her sabre leaves its sheath with a crack of thunder. The storm-silk parts in the air, and both halves drift to the sand.*\n\n" +
          "“I’m not your blade,” *she says.* “I was your whetstone, and then I was nearly your corpse. Heaven can write itself a new cousin.” *She sheathes.* “I choose where I stand.”\n\n" +
          "*She walks across the arena and stands beside you. Haoran’s smile does not survive the walk.*",
        options: [
          {
            tone: "noble",
            label: "Tell Haoran the choice was hers alone",
            prompt: "“You came to fetch a blade, Qin Haoran, and found a woman who chooses. I’d respect it, if I were you.”",
            reply: "“He’ll respect it on the way home.” *She doesn’t look back at him.* “It’s a long walk. He’ll have time.”",
            thought: "He didn’t claim me. He just stood there and let nobody claim me. That’s why I walked to him.",
          },
          {
            tone: "charm",
            label: "Offer Haoran a spar, since he came so far",
            prompt: "“Since you’ve come so far, would you like a spar? She’s free this afternoon.”",
            reply: "“I’m busy this afternoon.” *She’s fighting a grin and losing.* “Busy watching his face. Look at it. Look.”",
            thought: "Never once in my life did I watch Haoran lose face. It’s better than spicy skewers.",
          },
          {
            tone: "villain",
            label: "Hand Haoran back his half of the cord",
            prompt: "“Your half, I believe. Keep it. Heaven may want you to tie something else.”",
            reply: "“That was cruel.” *Her voice shakes with something that isn’t anger.* “Do it again sometime. When I’m watching.”",
            thought: "He handed Haoran a broken cord and a smile, and Haoran took both. I’ve never loved anything so much. Liked. I mean liked.",
          },
        ],
      },
      {
        title: "A Page Nobody Wrote",
        sight: "Violet, bright as a lightning branch, running from her heart to her own sword hand",
        scene:
          "*She finds you on the arena steps after dark with the battered notebook in one hand and an ink brush in the other, and sits a little closer than she means to.*\n\n" +
          "“Forty-two,” *she says.* “I’ve written it on everything. The quartermaster’s complained.” *She turns the pages: forty-one tallies, each with its ‘accident’ beside it in her furious hand; then the forty-second, underlined so hard the brush tore the paper.*\n\n" +
          "*After that, the pages are blank.*\n\n" +
          "“You told me once my thread was red. Tied to him.” *She doesn’t look at you.* “What is it now? Don’t make it sound nice.”\n\n" +
          "*You look. The red is gone: not cut, not snapped, but changed, the way iron changes in a forge. Her thread burns violet now, the same as yours, and it is tied to nothing but her own sword hand.*\n\n" +
          "*You tell her plainly. She listens with her jaw set.*\n\n" +
          "*Then she holds the brush out to you, and as you reach for it, snatches it back.*\n\n" +
          "“No. Mine.” *Across the first blank page, in big uneven characters, she writes: ‘Qin Shuang. Unwritten.’ Beneath it, much smaller: ‘Rival: {name}.’*\n\n" +
          "*She shoves the notebook into your hands, scarlet to the ears.*\n\n" +
          "“First entry,” *she mutters.* “Don’t read into it.”",
        options: [
          {
            tone: "noble",
            label: "Tell her it’s the best page in the book",
            prompt: "“It’s the best page in the book. And you wrote it yourself.”",
            reply: "“I know it is.” *Still scarlet.* “Forty-one pages of Heaven’s handwriting and one of mine. Mine’s uglier. I like it more.”",
            thought: "He didn’t reach for the brush twice. He let me keep it. That’s the whole thing, really.",
          },
          {
            tone: "charm",
            label: "Point out ‘Rival’ is written very small",
            prompt: "“You wrote ‘Rival’ very small. Was there a larger word you were considering?”",
            reply: "“No!” *She grabs for the notebook; you hold it out of reach.* “It’s small because I ran out of ink. Give it back. Don’t laugh!”",
            thought: "There was a larger word. I’m not writing it till I’ve won it.",
          },
          {
            tone: "intimate",
            label: "Draw her in against the cold",
            prompt: "“Come here. You’re shivering, and it isn’t the cold.”",
            reply: "“It’s the cold.” *She lets you pull her in anyway, forehead to your shoulder, the notebook crushed between you.* “…It isn’t the cold. Don’t tell anyone.”",
            thought: "His heart’s going fast too. Good. Then nobody won. I can live with that.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Ying Xue · grey */
  {
    companionId: "yingxue",
    start: "grey",
    role: "a three-line guide the Script spends on Qin Haoran’s inheritance",
    sight: "Grey and thin as snare-wire, ending in a black knot at a tomb door",
    rumour: "“Queen’s court says the Cloudpeak upstart is a demon in a scholar’s face. Good. Demons hunt honest.”",
    steps: [
      {
        title: "Spoor in the Snow",
        sight: "Grey still, but the wire slackening, as if the snare forgot what it was set for",
        scene:
          "*Ying Xue tracks everyone she lives near. It’s a ranger’s courtesy: you learn a creature’s trails before you trust it in your den. So the night after she gives you the wolf-fur cloak, she follows you down the mountain.*\n\n" +
          "*She tells you about it the next evening at the brazier, boots off.*\n\n" +
          "“River village. Second hour of the night.” *She sniffs.* “You left the pack leader’s meat at a widow’s door. All of it. Then you went back to the den I cleared and found the cubs I missed. Four.” *Her amber eyes narrow.* “Carried them to the hunters’ lodge on the north road and paid the keeper to raise them for sled-wolves.”\n\n" +
          "*She pokes the coals.*\n\n" +
          "“Big Cat doesn’t feed other creatures’ young. Big Cat doesn’t leave meat on doorsteps.” *A long, assessing look.* “I’ve tracked killers my whole life. I know the spoor. Yours is wrong.”\n\n" +
          "*She settles against your side anyway, furs and all.*\n\n" +
          "“Wind’s turned. Not sure which way yet.” *She shuts her eyes before you can answer.* “Don’t explain. I’ll work it out from the tracks. Explanations lie. Tracks don’t.”",
        options: [
          {
            tone: "noble",
            label: "Say a hunter leaves the rest to grow",
            prompt: "“A hunter who takes everything starves by spring. I take what I need and leave the rest to grow.”",
            reply: "“Ranger’s rule.” *She sounds almost offended that you know it.* “Most lords never learn it. They eat the seed grain and blame the snow.”",
            thought: "He hunts the way Lu hunted. Lu left the cubs too.",
          },
          {
            tone: "charm",
            label: "Say she could have walked beside you",
            prompt: "“You could have walked beside me instead of forty paces behind. It was a fine night.”",
            reply: "“Thirty-two paces.” *She doesn’t open her eyes.* “And no. Then I’d have watched you, not your tracks.”",
            thought: "He knew I was there the whole way and never once turned round. Trust, or arrogance. Both, with him.",
          },
          {
            tone: "villain",
            label: "Say loyal sled-wolves are useful in a war",
            prompt: "“Four sled-wolves raised loyal to Cloudpeak. In a winter war, that’s an advantage.”",
            reply: "“Liar.” *A slow smile, eyes still shut.* “You say that so I’ll keep thinking you’re dangerous. You are. It’s not why you saved the cubs.”",
            thought: "He hides kindness behind schemes. Most men hide schemes behind kindness. I prefer his way.",
          },
        ],
      },
      {
        title: "Her Name in the Trap",
        sight: "Grey, the black knot drawn close and tight, a tomb’s dust on it",
        scene:
          "*After Qin Haoran’s party limps south, frostbitten and furious, Ying Xue asks you to take her into the real inheritance chamber. She wants to see what she buried.*\n\n" +
          "*It is a long, narrow vault of star-iron, empty now but for one thing: a pressure stone set into the floor before the last door, where a guide would have to kneel to open it. You saw it on your way in. You stepped around it.*\n\n" +
          "*She crouches and brushes the frost from it with her glove. There are characters carved into the stone, old and worn, cut centuries before she was born.*\n\n" +
          "*Ying Xue. Guide. Here.*\n\n" +
          "*She reads it twice. Her breath smokes very slowly in the cold.*\n\n" +
          "“It knew my name,” *she says.* “Before my mother did.”\n\n" +
          "*You tell her the rest. In the Script she kneels here, the floor gives, and the boy whose name is on the door runs out over her: three lines and a death. And you could have hired her as your own guide and let the stone take her. The Script would have counted its debt paid, and asked nothing more of either of you.*\n\n" +
          "*She stands, wipes her glove on her furs, and reads you the way she reads tracks, boots first.*\n\n" +
          "“You stepped round it,” *she says.* “And you sent me the long way.”",
        options: [
          {
            tone: "noble",
            label: "Say no manual is worth the guide who finds it",
            prompt: "“There’s no manual in any tomb worth the guide who finds it.”",
            reply: "“Most hunters think the opposite.” *She toes the stone.* “Most hunters don’t come home with all their guides, either.”",
            thought: "He walked round my grave so I’d never have to see it. Then he showed me anyway, because I asked.",
          },
          {
            tone: "charm",
            label: "Offer to have the stone re-carved",
            prompt: "“Shall I have it re-carved? ‘Ying Xue. Guide. Far too quick for this.’”",
            reply: "“‘Too slow.’” *Her mouth twitches.* “That’s what I left Haoran. Carve that. Let Heaven read my note.”",
            thought: "My own grave, and he made me laugh at it. Only thing that ever made a tomb smaller.",
          },
          {
            tone: "villain",
            label: "Tell her you’ll hunt whatever carved it",
            prompt: "“Whatever carved your name here is still out there. I intend to hunt it.”",
            reply: "“Then I’m on the hunt.” *Her knife is already in her hand, though there’s nothing to cut.* “Biggest prey there is. I want first blood.”",
            thought: "He means Heaven. He’s serious. I’ve never wanted to follow anyone so badly.",
          },
        ],
      },
      {
        title: "The Moot at the Tomb Mouth",
        sight: "Grey twisting free of its knot, pulling toward your violet like a hound to a horn",
        scene:
          "*Every spring the tundra rangers hold their Moot at the mouth of the third star-tomb: forty hunters, their bands’ banners, old grudges settled with knives or mulled wine. Ying Xue has not been welcome there for seven years. This year they send for her.*\n\n" +
          "*You go with her, in the white wolf-fur, and stand at the back.*\n\n" +
          "*Old Ma, who led her band the day she sealed the door on Ying Lu, rises before them all. They have heard she went back for Lu. They have heard she carried him out. The Moot forgives her; her band-place is hers again, and her brother’s name goes back on the band’s roll.*\n\n" +
          "*Then Qin Haoran steps out of the crowd in borrowed rangers’ furs. He has hired the Moot to find his lost inheritance, and everyone knows who stole it. They ask only that she name the thief, and guide them to Cloudpeak.*\n\n" +
          "*Ying Xue turns her old band over in her gloved fingers, twice. Seven years she wanted this.*\n\n" +
          "“I took it,” *she says.* “Gave it to him.” *She jerks her chin at you.* “Big Cat keeps faith. You didn’t, when I needed it. Keep my band-place. I’ve got a pack.”\n\n" +
          "*She walks back through the Moot to your side, and nobody stops her. Qin Haoran opens his mouth to protest, and the wind, for once not on his side, fills it with snow.*",
        options: [
          {
            tone: "noble",
            label: "Thank the Moot for her brother’s name",
            prompt: "“The Moot honours Ying Lu’s name. Cloudpeak thanks you for it, whatever she chooses.”",
            reply: "“Lu’s name was always on my roll.” *She sniffs the air, eyes too bright.* “Still. Good that they said it. Good that you heard.”",
            thought: "He thanked them for my brother while they were trying to buy me. Better manners than any of us.",
          },
          {
            tone: "charm",
            label: "Offer Haoran a guide home",
            prompt: "“Qin Haoran, you look lost. Would you like a guide? I hear the good ones are expensive.”",
            reply: "“Don’t.” *Her shoulders shake.* “He’ll cry. Heaven’s darling crying in front of forty rangers. They’ll sing about it for a hundred years.”",
            thought: "Made a guide joke at the hero, at my Moot. The old hunters laughed. Even Old Ma laughed.",
          },
          {
            tone: "intimate",
            label: "Take her cold hand in front of them all",
            prompt: "“Your hands are freezing.”",
            reply: "“Rangers don’t hold hands at the Moot.” *She doesn’t let go.* “…Rule seven. New one. Only with you.”",
            thought: "Forty hunters watching. Didn’t care. Wind’s turned for good.",
          },
        ],
      },
      {
        title: "What the Tracks Say",
        sight: "Violet, like the sky just before snow, and no knot anywhere along it",
        scene:
          "*Ying Lu lies under snow lotus on the north slope now, a lock of white hair on his stone. That night Ying Xue builds the brazier higher than she needs to, and sits against you without a word until it has burned down to coals.*\n\n" +
          "“Rule three,” *she says at last.* “Nobody talks about the dead.” *A sniff.* “Broke it for him. Twice now. Feels all right.”\n\n" +
          "*The coals tick. Outside, snow is falling, soft and straight.*\n\n" +
          "“Big Cat.” *She doesn’t look up.* “You read threads like I read spoor. Read mine. What’s it say now? No lying. I’ll know.”\n\n" +
          "*You look. The grey wire that ended in a black knot at a tomb door is gone. In its place runs a thread of violet, your own colour, and nothing holds the far end of it. No knot. No door. Only a trail going on into fresh snow, with no prints in it but hers and yours.*\n\n" +
          "*You tell her.*\n\n" +
          "*She is quiet. Then she huffs a laugh into your shoulder.*\n\n" +
          "“Violet. Sky goes that colour right before it snows.” *She burrows closer.* “Means good tracking tomorrow.”\n\n" +
          "*Her breathing slows. One hand fists in your robe, as if you might leave tracks without her.*",
        options: [
          {
            tone: "noble",
            label: "Promise the trail stays hers to walk",
            prompt: "“Nobody walks your trail but you. I’ll only ever walk beside it.”",
            reply: "“Beside’s good.” *Mumbled, eyes closed.* “Downwind of me, though. Always downwind.”",
            thought: "Fresh snow, two sets of tracks. Best map I’ve ever been given.",
          },
          {
            tone: "charm",
            label: "Ask if good tracking means a hunt",
            prompt: "“Good tracking tomorrow. Shall we hunt?”",
            reply: "“Mm-hm. Something big.” *She yawns against your neck.* “You carry it home. I carried Lu. My turn to rest.”",
            thought: "Asked me to hunt with him, not for him. A pack, not a leash.",
          },
          {
            tone: "intimate",
            label: "Draw the furs over you both",
            prompt: "“Sleep. I’ll keep the brazier.”",
            reply: "“Never goes out,” *she murmurs.* “You promised.” *Her hand tightens on your robe.* “Stay. Rule six. Nobody else allowed in.”",
            thought: "Warmest spot in the north. Not cold anywhere now. Not even inside.",
          },
        ],
      },
    ],
  },

  /* ================================================================ Yan Feiyan · grey · man */
  {
    companionId: "yanfeiyan",
    start: "black",
    role: "the Script’s bandit general, a head on a pike for Qin Haoran",
    sight: "A black thread, with eight hundred grey ones knotted to it like men to a rope",
    rumour: "“The villain’s sect buys starving soldiers cheap and spends them first. Served lords like that. Three.”",
    steps: [
      {
        title: "The Bottom of the Pot",
        sight: "Black still, but the grey threads easing, as if the men had stopped pulling",
        scene:
          "*Six weeks of broth and rice, and eight hundred men who climbed your mountain like fence-posts now walk like soldiers. Yan Feiyan has drilled them every morning since the second week. Every evening he waits for the order.*\n\n" +
          "*It doesn’t come. He raises it himself, on the barracks wall, with the field kitchen steaming below.*\n\n" +
          "“My Lord. They’re ready.” *Hoarse, clipped.* “Name a fight. Bandits, a rival sect, the border. You fed us. We pay.”\n\n" +
          "*You tell him they fight nothing for a season. Not until the last man has his weight back.*\n\n" +
          "*He stares at you.*\n\n" +
          "“Served three lords.” *He says it slowly, like a report.* “Every one bought starving men because they’re cheap. Spent them first, because they’re cheap.” *His jaw works.* “And last night I watched you take your bowl from the bottom of the pot. After the cooks. After the boy who scrubs it.”\n\n" +
          "*He looks down at the kitchen fires.*\n\n" +
          "“Righteous sects say you’re the villain of the age. Noted.” *A rough breath.* “Never seen a villain eat last, My Lord. Never seen a hero do it either.”",
        options: [
          {
            tone: "noble",
            label: "Say a lord who eats first has already lost",
            prompt: "“A lord who eats before his men has already lost the war. He just hasn’t noticed yet.”",
            reply: "“Wrote that once.” *A short, ugly laugh.* “In charcoal, on the wall of the ministers’ granary. Got me named traitor.”",
            thought: "My words, in his mouth. He never saw that wall.",
          },
          {
            tone: "charm",
            label: "Confess the crust is the best part",
            prompt: "“The crust at the bottom of the pot is the best part. Don’t tell the cooks.”",
            reply: "“It is.” *He looks scandalised, then grins, gap-toothed.* “Thought I was the only one who knew. Noted. Carry on, My Lord.”",
            thought: "Burnt rice. He eats the burnt rice. Gods help me, I like him.",
          },
          {
            tone: "villain",
            label: "Say a fed army is worth ten starving ones",
            prompt: "“A fed army is worth ten starving ones. I’m not being kind. I’m being patient.”",
            reply: "“Hah. Patient.” *He doesn’t believe a word of it.* “Most men lie to sound kind. You lie to sound hard. Odd habit, My Lord.”",
            thought: "He wants me to think him cold. A cold man doesn’t eat the crust.",
          },
        ],
      },
      {
        title: "The Strap Cut Clean",
        sight: "Black and fraying, with eight hundred grey threads still knotted to its end",
        scene:
          "*The staged duel went as planned. Qin Haoran rode off with a captured banner and a story; eight hundred men reappeared at Cloudpeak in new colours. Yan Feiyan has been quiet ever since.*\n\n" +
          "*He comes to the war room with his breastplate under one arm and sets it on the map table.*\n\n" +
          "“Look at the strap, My Lord.”\n\n" +
          "*The leather that held the plate over his heart is cut clean through, as if by a razor. No blade touched it.*\n\n" +
          "“Went on the boy’s third pass. Plate swung loose. His spear came for the gap.” *Flat, a field report.* “Boy didn’t know it was staged. His luck didn’t care. Something knocked his point a finger wide.” *He looks at you.* “Felt it. A pebble’s worth of qi. From the hill where you stood.”\n\n" +
          "*You tell him what the Script wrote: his head on a pike, and the eight hundred grey threads tied to his black one scattered into the snow, no banner, no rice. Not a battle. A famine, with a hero standing in front of it.*\n\n" +
          "*He stands at parade rest, which is what he does instead of speaking.*\n\n" +
          "“Wrote my men to starve,” *he says at last,* “so the boy could look brave.” *His big hand flattens over the cut strap.* “How many were you ready to lose, My Lord?”\n\n" +
          "*You tell him: none. He looks at the strap, and believes you.*",
        options: [
          {
            tone: "noble",
            label: "Say his men were never anyone’s price",
            prompt: "“Your men were never the price of anyone’s legend. Not his. Not mine.”",
            reply: "“Not yours.” *He turns it over like a coin.* “Every lord I served had a legend. Paid for it in my men.”",
            thought: "First lord who ever refused to spend us. Makes no sense. Makes all the sense there is.",
          },
          {
            tone: "charm",
            label: "Promise him a new strap and a better smith",
            prompt: "“You’ll have a new strap, and a smith who doesn’t buy his leather from ministers.”",
            reply: "“Hah.” *He actually laughs.* “Make it two. I’ll need the spare once your enemies notice me.”",
            thought: "Jokes about my near death like an officer. Good. Means he’s seen enough to stay calm.",
          },
          {
            tone: "villain",
            label: "Say Heaven owes you for that strap",
            prompt: "“Heaven cut that strap. One day I’ll collect what it owes for it, with interest.”",
            reply: "“Put my name on the collection, My Lord.” *A growl.* “And eight hundred more. We know how to besiege a granary.”",
            thought: "Heaven starved us. He means to starve Heaven. I’ve heard worse war aims.",
          },
        ],
      },
      {
        title: "The Pardon on Parade",
        sight: "Black split open, a violet seam showing through, the grey threads turning with it",
        scene:
          "*The imperial envoy comes up the stair in yellow silk with an escort of twelve and a decree in a lacquered tube. He insists on reading it before the whole legion, on the parade ground, as the court requires.*\n\n" +
          "*It is a pardon. Yan Feiyan restored as Marshal of the Northern Iron Legion. Ten years’ back pay for every man. The ministers who sold the grain are not mentioned. All the court asks is that the Marshal bring his banner home, and ride against the demon of Cloudpeak in the spring.*\n\n" +
          "*Eight hundred men stand in perfect silence. Yan Feiyan takes the decree, reads it twice, and turns to face them.*\n\n" +
          "“Legion. How many?” *His ruined voice carries to the last rank.* “How many want to go home, paid and pardoned? Step forward. No shame in it. I mean that.”\n\n" +
          "*Nobody moves. Not one boot.*\n\n" +
          "*Yan Feiyan rolls the decree up neatly and hands it back to the envoy.*\n\n" +
          "“Pay the widows of the two thousand two hundred,” *he says,* “and we’ll talk about your pardon. Till then: noted.” *He stands at ease.* “Carry on.”\n\n" +
          "*He turns his back on the court that named him traitor and salutes you, fist to chest, before the envoy, the escort and every man he ever led.*",
        options: [
          {
            tone: "noble",
            label: "Return his salute, fist to chest",
            prompt: "“Marshal. Your legion has chosen, and so have you. Cloudpeak is honoured.”",
            reply: "“Not honoured, My Lord. Fed.” *He doesn’t lower his fist.* “Same thing, where we come from.”",
            thought: "Turned down ten years’ pay in front of my men. Never been richer.",
          },
          {
            tone: "charm",
            label: "Offer the envoy rice for the road",
            prompt: "“Envoy, it’s a long climb down. Eat with the legion before you go. We have plenty.”",
            reply: "“He’ll choke on it.” *His mouth twitches.* “Good rice, though. Make sure he notices how good.”",
            thought: "Fed the court’s envoy from our own granary. Best insult I ever saw.",
          },
          {
            tone: "villain",
            label: "Note the decree forgets the ministers",
            prompt: "“Your decree forgets the ministers who sold his grain. Tell your court that we haven’t.”",
            reply: "“That’ll frighten them.” *He sounds deeply satisfied.* “Good. Men who sell grain should sleep badly.”",
            thought: "He reads a court the way I read a field. The envoy went white. I enjoyed that more than I should.",
          },
        ],
      },
      {
        title: "Names in the Wind",
        sight: "Violet, with eight hundred grey threads falling in behind it like men behind a banner",
        scene:
          "*The rewoven banner flies over the Grand Mountain Gate, two thousand two hundred names in crimson thread snapping in the night wind. Yan Feiyan stands beneath it on the wall long after the legion has gone to its bunks, and you stand with him.*\n\n" +
          "*He takes a dried bun from his pocket, looks at it, and laughs under his breath.*\n\n" +
          "“Still carry one. There’s no ration line here.” *He turns it over.* “My Lord. You told me once the Script had my thread black. Tied to my men. Rope and a pike.” *Hoarse.* “Look again. Tell me straight. I can take a field report.”\n\n" +
          "*You look. The black is gone. His own thread runs violet now, the same as yours, and no page holds it. And the eight hundred grey threads that hung from his like men from a rope have let go of it, and fallen in behind it instead, the way soldiers fall in behind a banner. Each of them their own. Each of them following.*\n\n" +
          "*You tell him so, plainly, like a report.*\n\n" +
          "*He looks up at the names for a long moment.*\n\n" +
          "“Noted,” *he says, and his voice breaks on it.*\n\n" +
          "*Then he snaps the bun in two and holds out half.*\n\n" +
          "“Iron Legion custom. Last bun in your pocket goes to the man beside you.” *A gap-toothed grin, eyes wet.* “Brother.”",
        options: [
          {
            tone: "noble",
            label: "Take the half and toast the names",
            prompt: "“Brother. To the two thousand two hundred, and the eight hundred, and the rice.”",
            reply: "“To the rice.” *He eats his half in two bites, like a soldier.* “Always the rice. Everything else follows.”",
            thought: "Shared my last bun with the one man who never needed it. That’s an oath. A real one.",
          },
          {
            tone: "charm",
            label: "Point out that it’s a little stale",
            prompt: "“It’s stale, Brother.”",
            reply: "“Three days.” *Proudly.* “Line rations are always stale. That’s how you know they’re real.”",
            thought: "Complained about the bun and ate every crumb. Proper soldier.",
          },
          {
            tone: "villain",
            label: "Say this banner will march on Heaven’s granary",
            prompt: "“One day this banner marches on the granary that starved your men. The one above the clouds.”",
            reply: "“Heaven’s granary.” *He chews on that with the bun.* “Eight hundred will follow you up there, Brother. Two thousand two hundred went ahead already.”",
            thought: "He means to besiege Heaven. I held a gate nineteen days on nothing. I can hold this one.",
          },
        ],
      },
    ],
  },
];
