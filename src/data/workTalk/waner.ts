import type { WorkWords } from "./types";

// Ye Wan'er at work beside you: overdressed for it, better at it than she lets on, and never without a story in progress.
export const WORK_TALK_WANER: WorkWords = {
  id: "waner",
  threads: [
    {
      id: "waner_double",
      title: "The other Wan’er",
      parts: [
        {
          line: `There’s a woman going about the Salt Towns calling herself Ye Wan’er. She’s got my name, my hat, and a fan with a hole in it. And do you know what she’s *doing*, my saint? Paying widows’ rents. I’ll never live it down~`,
          replies: [
            { say: "Have her arrested.", back: `On what charge? “She sat up with a sick child, your honour, while pretending to be *that* woman.” I’d be laughed out of the province. *She snips something with real venom.* I’m told there are hymns.` },
            { say: "Go and have a look at her.", back: `In disguise, naturally. As whom, though? I can’t go as myself, she’s got it on. *She holds a leaf against her cheek and considers it.* A widow, I think. I’ll give her a cough. Let’s see how good she is, darling.` },
            { say: "Is she any good as you?", back: `I’ve no *idea*. That’s what has kept me up. What if she’s wonderful? *The basket goes down.* What if she’s got the walk? People have been killed for that walk. I ought to know, I started the rumour~` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I did try the law, my saint. The magistrate said that he’d look into it. He came back yesterday with a pot of her jam, and tears in his eyes, and told me I ought to be ashamed of myself. He thinks that *I’m* the false one~`,
              `I went. I was a widow with a cough and arrears. I was sublime. And in she came, in my hat. She’s fifty, darling. She’s built like a cupboard! She held my hand, she paid my rent, and she told me not to slouch.`,
              `She hasn’t got the walk. I went and saw. She walks like a woman carrying two buckets. She’s fifty and built like a cupboard, and when she came in at the end of the street every shutter opened. Nobody’s *ever* opened a shutter for me~`,
            ],
          },
          replies: [
            { say: "Where does the money come from?", back: `Laundry! She takes in sheets. She does it all night, and puts on my hat, and gives it away in the morning. *She has quite forgotten to be cross.* I’ve robbed four treasuries. I never once thought of sheets.` },
            { say: "So why not use her own name?", back: `That’s what I’d like to know. I could hardly ask, I was busy coughing. *She twists a stem round her finger.* You’d think that if one *was* good, one would want to be caught at it. I always do.` },
          ],
        },
        {
          line: `I’ve asked her. Her name’s Mother Ding. She said that nobody will take money from a washerwoman, they’re too proud, they know what she earns. But they’ll take it from a wicked rich actress, and feel they’ve got one over on her. She’d thought it all out, my saint.`,
          replies: [
            { say: "She’s cleverer than both of us.", back: `She begged my pardon! For the hat! And I heard my own voice saying, “It wants a feather, madam.” *She shakes her head at it.* I’ve sent her three. And the right fan. If you’re going to be me, you may as well be able to afford it~` },
            { say: "And what do you get out of it?", back: `A reputation, darling. A spotless one, it’s hideous. I walked through Saltmere yesterday, and an old man took off his cap. *She’s silent for a snip or two.* I’d a purse in my sleeve. I’d thought she might be running short.` },
            { say: "Offer her a part.", back: `I did! I said, “Come to the Metropolis, I’ll put your name up in lamps.” And she said, “Which name?” *She starts to laugh, and it turns into a sigh.* I hadn’t got an answer to that. She patted my hand again.` },
          ],
        },
        {
          line: `We’ve come to an arrangement, Mother Ding and I. It’s got seals on it. She’s to be Ye Wan’er from the first to the twentieth of the month, and does the good works. And I’m allowed out for the last ten days, provided that I keep it down~`,
          replies: [
            { say: "You signed that?", back: `She beat me down from twelve. *She’s radiant with admiration.* And I’m to send the takings from the wicked nights over to the respectable ones, in a laundry basket, under the pillowslips. I’ve never been swindled so thoroughly by somebody who made me eat soup.` },
            { say: "What if someone sees you both?", back: `Somebody did. A little girl in Saltmere. She looked at the two of us, and she said to Mother Ding, “Who’s that lady being you?” *A small, delighted silence.* I curtseyed, my saint. I said I was only the understudy.` },
          ],
        },
      ],
    },
    {
      id: "waner_hen",
      title: "The Dowager’s eggs",
      parts: [
        {
          line: `I’ve won a hen. I was playing an abbot, and I’d expected a monastery. She’s speckled, she’s got a stare like a mother-in-law, and she’s bitten my dresser, two duchesses, and a man who came about the drains. I call her the Dowager~`,
          replies: [
            { say: "What does she think of you?", back: `Not a great deal. She watched my whole third act from the prompt corner, and turned her back at the death. *She’s doing the turn, with her elbows.* I’ve had bad notices, darling. I’ve never had one from *poultry*.` },
            { say: "Does she lay?", back: `Never. The abbot swore she did. I’ve given her a silk cushion, I’ve given her millet out of a jade dish. She just sits, looking at me as though I’d forgotten my lines. I’ve started checking.` },
            { say: "I’ll take her for the kitchen.", back: `You will *not*. *It’s out before she can dress it up.* I mean that she’d be stringy, my saint. I mean she’d disagree with you. It’s what she does best~` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `Well, the Dowager has reviewed me. I was dying, my saint, I’d got as far as “Farewell, false moon,” and she walked on. From the left. She looked at me, she looked at nine hundred people, and she sat down on my chest and laid an *egg*.`,
              `She lays! I was dying, my saint, I’d got as far as “Farewell, false moon,” and there was a burst of applause for the second lead, and from the wings came this *shriek*. An egg! She wants clapping! She’s been waiting all this time for a hand~`,
              `I’m so glad that you didn’t eat her. I was dying last night, I’d got as far as “Farewell, false moon,” and somebody clapped, and she strode on from the left and laid an egg on my chest. She’ll only do it for applause, my saint. I’ve never felt so *understood*.`,
            ],
          },
          replies: [
            { say: "What did you do?", back: `I sat up! I was dead, and I sat up, and I held it over my head. They’re still talking about it. The critics said that they’d wept at the symbol of rebirth. *She dabs one eye with a dock leaf.* It was double-yolked. She doesn’t do things by halves.` },
            { say: "Did she take a bow?", back: `Two. And she wouldn’t go off. I had to follow her round the stage in my shroud, saying, “After you, madam.” *She thinks, clipping.* I’ve worked with great ladies like that. They were just the same about the wings.` },
          ],
        },
        {
          line: `The Dowager didn’t come for her cue last night. She’s sulking somewhere. I’m not worried. I’ve only had the stage taken up, and the cellar searched, and the company are out with lanterns calling “Your Grace”. I haven’t slept~ It’s the *noise*, my saint.`,
          replies: [
            { say: "You’re worried.", back: `I am not worried about a *hen*. *She’s dug the same hole three times.* It rained, that’s all. She’s vain about her feet. And there’s a fox that hangs about by the scene dock, I’ve seen him. He’s got no feeling for the theatre whatever.` },
            { say: "I’ll help you look.", back: `Would you? She likes warm things, and high things, and things that belong to me. *Her voice isn’t quite level.* Clap as you go. Just quietly. She’d never be able to resist it, not if she could hear.` },
            { say: "She’s left you for the abbot.", back: `*She stops with her mouth open.* She *wouldn’t*. He used to feed her on barley. *A snort gets out, in spite of her.* Oh, you beast. I’ll send to the abbot. I’ll say that I’m enquiring after his health~` },
          ],
        },
        {
          line: `She was in the wardrobe. In my crown, my saint, the big one from *The Wicked Empress*, sitting in it like a teacup. I went to lift her out, and she bit me to the bone. And something underneath her said “peep”.`,
          replies: [
            { say: "How many?", back: `Seven. They’ve got her eyebrows. I’ve closed the piece! There’s no show, I’ve told them the Empress is indisposed. *She lowers her voice, out here, with no one about for a mile.* We’ve all got to clap very softly now, with just the fingertips.` },
            { say: "And who’s the father?", back: `Nobody will *say*. There’s a cockerel at the pie shop with a very shifty air. *Then the wicked look goes, and something rather startled’s left behind.* One of them went to sleep in my hand, {name}. It didn’t do anything. It just put itself there. I had to stand still for two hours.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Never trust a potion that smells of roses, my saint. Nothing honest smells of roses. Not even roses, you should ask who feeds them~`,
    `One drop. *One*. The difference between a love philtre and a purge is a steady wrist and a clear conscience, and I’ve got the wrist.`,
    `It’s blushing. Look at it go. I said something to it in passing, and now it’ll be pink until Thursday.`,
    `I taste everything myself. It’s how I got this voice. There was a good deal of coughing, and then they started paying me~`,
    `The label’s half of it, darling. “Sleeping draught” sells one bottle. “For Husbands” has bought me a roof.`,
  ],
  crafts: {
    mining: `You’ll want to go left. I don’t know anything about rock, my saint, but I know when something’s hiding a jewel up its sleeve~`,
    logging: `It’s falling magnificently. Leave it a moment. No, don’t go near it, let it have its *silence*.`,
    foraging: `Seven sorts of poison before breakfast, and one mushroom that’s only pretending. I’ve put it in my hat. We have a great deal in common.`,
    fishing: `I’ve told that carp I’m not in the least interested in him. Watch. He’ll be frantic by noon~`,
    forging: `You’ve got soot just *there*, darling. No, I shan’t point it out more exactly. I paid for this seat.`,
    cooking: `I can do one dish and it’s candied hawthorn. I do it so well that nobody’s ever asked about the others.`,
    farming: `These are the good boots, my saint, so whatever’s about to happen with that bucket, let it happen over there.`,
    hunting: `I’ll scream, and it’ll run your way. I’ve three screams. For this one I’d suggest “Maid Finds Hand”~`,
    scribing: `I can do you eleven signatures, and four of them are dead. What? It’s a perfectly good hand. It’s just other people’s.`,
  },
  find: [
    `Darling. *Darling.* Don’t look at it like that, it’ll put its price up. Slide it over here, and talk about the weather~`,
    `Well, there goes my composure. I had such a good face ready for finding nothing.`,
    `Oh, you *lovely* thing. Not you, my saint. Well. You as well. Hold it up next to your ear?`,
  ],
  level: [
    `That was an entrance! Did you hear yourself? You’ve stopped doing it, darling, and begun to *play* it.`,
    `I’ve clapped for princes who weren’t worth that wrist. Do the bit with the wrist again. Slowly. I’m a critic~`,
    `You’ve been practising without me. I ought to be wounded. I’m going to stand over here and be wounded, where the view’s better.`,
  ],
  late: [
    `This is my hour, my saint. The paint’s off, and the lamps are half down, and nobody’s bought a ticket. I’ll just sit here and hand you things.`,
    `I yawned. You didn’t see it. It was a small one, and it was *perfectly* in character~`,
  ],
  early: [
    `There’s a sunrise. Did you know they did one of these? And nobody clapped. I’ve half a mind to write to someone.`,
    `Don’t speak to me until the second cup, darling. I haven’t decided who I am today. She’s late.`,
  ],
};
