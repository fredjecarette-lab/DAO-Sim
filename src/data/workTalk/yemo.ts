import type { WorkWords } from "./types";

// Empress Ye Mo at work beside you: she has an assassin in her wardrobe and a bill she forgot to pay eleven hundred years ago.
export const WORK_TALK_YEMO: WorkWords = {
  id: "yemo",
  threads: [
    {
      id: "yemo_wardrobe",
      title: "In the wardrobe",
      parts: [
        {
          line: `There’s an assassin in my wardrobe, darling. He’s been in there for nine days. I think that he lost his nerve on the first night, and now he doesn’t know how to come out. I’ve started leaving him biscuits.`,
          replies: [
            { say: "Shouldn’t you have him arrested?", back: `For what? He hasn’t DONE anything. He sneezed on Tuesday. *She turns the work over to see its other side.* I said, “Bless you,” before I’d thought, and there was the most appalled silence. I could hear him blushing.` },
            { say: "What sort of biscuits?", back: `The almond ones. He leaves the crumbs in a neat heap. The ginger he puts back. *She shakes her head at it, rather fondly.* Whoever sent him to kill me has sent me a boy who can’t eat ginger.` },
            { say: "Is he any good?", back: `He got past forty guards, two hounds and a moat of something horrid. And then he saw my winter furs, and he thought, just for a moment. I can’t be cross. I’ve done it myself. It’s very soft in there.` },
          ],
        },
        {
          line: `He’s been tidying. I went for my grey gloves, and they were in PAIRS. My stockings are in order of the evening. There were two moth holes in the ermine, and he’s darned them. What do I do? If I say thank you, I’ll frighten him.`,
          replies: [
            { say: "Leave something else to mend.", back: `I’ve left him a hem. *She lowers her voice, although you’re miles from the palace.* I tore it myself, last night, with a fork. I felt like a woman putting out milk for a hedgehog.` },
            { say: "Thank the wardrobe.", back: `Oh, how clever. “What a very good wardrobe this is.” Aloud, to the room. *She rehearses it, with a gesture.* It’ll get about that I’ve gone mad, and there’ll be three plots by Friday. Worth it, I think.` },
          ],
        },
        {
          line: { by: 0, say: [
            `We’ve spoken. Through the keyhole. You’d wanted him arrested, so I asked if he’d like to be, and he said, “Not really, Majesty, if it’s all the same.” He’s called Wen. He’s twenty. It’s his first commission. And then he asked if he might possibly have a candle.`,
            `We’ve spoken. Through the keyhole. I asked if the biscuits were all right, and he said, “Very nice, Majesty, only the ginger gets up my nose.” He’s called Wen. He’s twenty. It’s his first commission. And then he asked if he might possibly have a candle.`,
            `We’ve spoken. Through the keyhole. I told him that you’d asked if he was any good, and he said, “I thought I was, Majesty.” He’s called Wen. He’s twenty. It’s his first commission. And then he asked if he might possibly have a candle.`,
          ] },
          replies: [
            { say: "He’s afraid of the dark.", back: `An ASSASSIN. *She’s got the tool upside down, and hasn’t noticed.* I told him that it was a very sensible thing to be afraid of. I told him that I’d a lamp put outside my own door. I’ve never told anyone that. One says anything to a wardrobe.` },
            { say: "Who sent him?", back: `He won’t say. It’d be unprofessional. He’s right, too. *A sniff.* It was the Duke of Fen, on the cheap. He’d a coupon. I’ve been thinking all day about how little I was going for.` },
            { say: "Did you give him one?", back: `A good one. Beeswax. I had to feed it to him sideways through the crack. *She’s trying not to smile.* And then I lay in bed, and there was this little gold line down the wardrobe door. I slept like a stone.` },
          ],
        },
        {
          line: `It’s fallen due. Wen’s contract. If he hasn’t made an attempt by midnight, the guild will keep his deposit, and it’s his grandmother’s money. So we’ve settled on after supper. I’m to be asleep on my left side. I’ve bought a nightgown for it.`,
          replies: [
            { say: "You can’t be serious.", back: `Darling, it’s his whole career. He’s got to raise the dagger, that’s all the guild asks. We’ve been over it twice. *Rather anxiously:* You don’t think that the nightgown’s too much? It’s got a sort of neckline.` },
            { say: "I’ll be under the bed.", back: `*She stops work entirely.* You’d lie there, in the dust, all evening, on the chance that... *She picks at a thread on your sleeve.* There’s a good rug. I’ll put a cushion down for you. Don’t sneeze, he startles.` },
          ],
        },
        {
          line: `He did it beautifully. He crept up, he raised it, I sighed. I’d worked on that sigh. And then nothing. I opened one eye. He’d seen that my foot was out, and he was tucking the blanket in round it. He’s got the job, of course.`,
          replies: [
            { say: "What job?", back: `Master of the Wardrobe. He’s got a little desk in there now. *She holds out her arm for you to see the cuff, which is perfect.* The Duke of Fen has written for his money back. Wen drafted the reply. “We regret that the goods were kept.”` },
            { say: "What about the grandmother?", back: `Coming on Sunday, with a pie. He’s told her that he’s “in textiles”. *She hesitates.* I’m to be introduced. As his employer. What does one wear to be somebody’s employer? Never mind. I’ll ask him.` },
          ],
        },
      ],
    },
    {
      id: "yemo_hat",
      title: "One hat, unpaid",
      parts: [
        {
          line: `A little man came to audience this morning with a bill. For a hat. I bought it from his ancestor, forty generations back, and it seems that I never paid. With eleven hundred years of interest, darling, I owe him the Abyss.`,
          replies: [
            { say: "Then you’d better pay him.", back: `All of it? He’d have to wear the crown, and he’s got a very small head. *She lays down a neat row of whatever it is you’re doing.* I looked it up, you know. He’s right. There’s my name in the shop book. “Will settle Thursday.”` },
            { say: "Dispute the interest.", back: `I’ve had nine lawyers on it since noon. They came out quite grey. The hatter was careful. He’d written, “compounding, she has a look about her.” *Her mouth twitches.* I do wish I’d known him better.` },
            { say: "What was the hat like?", back: `Do you know, I can’t... Purple. *She has stopped, with her head on one side.* It was the first thing I ever bought. I’d been empress for a week. I didn’t want a crown, I wanted a HAT. Fancy that. I’d forgotten her altogether.` },
          ],
        },
        {
          line: `He’s staying with me till it’s settled. The hatter. His name’s Bu. He’s terrified of the bed. He’d only come because his mother made him, he’d thought that he would get a silver piece and a kick. And now he owns the staircase.`,
          replies: [
            { say: "Is he enjoying it at all?", back: `He asked permission to go up it. *Dreamily.* I said, “It’s yours,” and he went up on the very edge, by the wall, in his socks. I know that way of going up a staircase. I’d his shoes sent after him, with fur in.` },
            { say: "He could be dangerous.", back: `That’s what the court thinks. They’ve begun bowing to him, to be safe. The Marquis has ordered six hats. *She snorts.* Bu came to me, wringing his hands. He says he’s never made a hat for a man with so little underneath it.` },
          ],
        },
        {
          line: `I found out what he really wants. It isn’t money. In his family they’ve told every child about it, for forty generations, how the Empress of the Velvet Abyss wears one of OURS. And nobody has ever seen it. He asked if he might just look.`,
          replies: [
            { say: "Have you still got it?", back: `I must have. I never throw anything away, I only stop looking at it. *She’s begun counting on her gilded nails.* There are four hundred and nine trunks. I’ve told Bu that it’s being aired. Villain, I’ve told him that it’s on a special STAND.` },
            { say: "Tell him you wear it often.", back: `I did tell him that. It came out so easily. “Constantly,” I said. And his whole face... *She works faster.* I’ve had men’s heads for lying to me with less of a flourish. I’ve got to find that hat, {name}.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Found it. It was in the three hundred and eighth trunk. I’d have paid him the Abyss sooner than open that box in front of him, darling. It’s hideous. It’s got a stuffed bird on it, and the moths have been at the bird. It’s looking at me with half a face.`,
            `Found it. It was in the three hundred and eighth trunk. The lawyers all came to look, and they’ve dropped the case, out of pity. It’s HIDEOUS, darling. It’s got a stuffed bird on it, and the moths have been at the bird. It’s looking at me with half a face.`,
            `Found it. It was in the three hundred and eighth trunk, and it’s purple. I was right about that. It’s also hideous. It’s got a stuffed bird on it, darling, and the moths have been at the bird. It’s looking at me with half a face.`,
          ] },
          replies: [
            { say: "Put it on.", back: `I did. In the glass, by myself. *She doesn’t say anything for a good many strokes.* It comes right down over the ears. That’s why she liked it, that girl. Nobody could see what she was thinking. I stood there and I thought, oh, there you are.` },
            { say: "Couldn’t you improve it a little?", back: `One turn of the fan. New feathers. He’d weep for joy. *She’s looking at her own fingers.* I got as far as lifting it. But he’s a hatter, darling. He’d want to see how it was SEWN.` },
            { say: "Will you show him?", back: `He’s downstairs in his good collar. He’s had it on since Tuesday. *She takes a breath, like a woman going under cold water.* Forty generations. Come and stand next to me while I do it. And if you laugh, I’ll have you stuffed and put on top.` },
          ],
        },
        {
          line: `Bu looked at it for a very long time. He turned it over. Then he said, “It’s awful, isn’t it?” And I said, “It’s the worst hat I’ve ever seen.” We had to hold each other up! He says his ancestor must have been about TWELVE.`,
          replies: [
            { say: "And the bill?", back: `Settled. Four silver, the price on the ticket. He wouldn’t take the interest. I gave him a receipt, he gave me a receipt, and he’s taken a tracing of the bird. *Very casually.* It’s on its stand now. There is a stand. I had one made.` },
            { say: "Did he go home happy?", back: `He’s made me a new one, to say thank you. Forty generations of craft in it. *She reaches behind her and puts it on. There’s a silence.* I know. It runs in the family. I’m going to wear it to the Frostveil summit.` },
          ],
        },
      ],
    },
  ],
  own: [
    `The brush knows when you’re lying. It’s the only thing in my palace that’s ever said so. It splutters.`,
    `Never sign the first draft. Never sign the last one either. I sign the third, it’s still got some blood in it.`,
    `I’ve written death in eleven hands, and every one of them was prettier than my shopping. Pass the ink.`,
    `That’s a talisman against ghosts. I’ve told Shu Yao not to take it personally. She corrected the spelling.`,
    `Don’t blow on it, darling. One lets ink make up its own mind. Blow on me, if you must blow on something.`,
  ],
  crafts: {
    mining: `So THIS is where it comes from. I’d always pictured a sort of cupboard. Hold the lamp still, there’s something in there trying not to be noticed.`,
    logging: `I’ve had things felled. I’ve never been in the room. *She looks up, and up.* One feels one ought to have brought it flowers.`,
    foraging: `Cures on the left, deaths on the right. No, my left. ...Put that down very gently, villain, and don’t lick anything until I’ve thought.`,
    hunting: `One stands perfectly still and thinks about something else. It’s exactly how I got my throne.`,
    fishing: `He’s pretending that he hasn’t seen the hook. I’ve had ministers like that. Give him a little line, and look bored.`,
    farming: `I’ve buried a great many things, darling, but it’s the first time I’ve been told to expect them back.`,
    alchemy: `A pinch. Whose pinch? I’ve got a poisoner’s pinch, it’s much smaller. That’s the difference between a tonic and a funeral.`,
    forging: `It’s so LOUD. And one simply hits it until it agrees with one? I’ve been wasting a fortune on diplomats.`,
    cooking: `They won’t tell me what’s in the sauce. I’m the Empress of the Under-Heavens, and a man with a ladle has just said, “That’d be telling.”`,
  },
  find: [
    `Oh, what have you got there? No, don’t tell me its price. I want to like it for a moment without knowing.`,
    `*Out comes the ivory tablet, and one gilded nail goes down it with a small dry scratch.* That’s you again. You’re quite ruining my averages.`,
    `Put it straight in your sleeve and look disappointed. There. You’d have done very well at my court.`,
  ],
  level: [
    `You’ve crossed some line or other, I heard it go. Do it again, darling, and pretend I’m not looking.`,
    `I pay four hundred craftsmen, and not one of them bites his lip like that when it comes right. I’d have doubled the wages.`,
    `Better. That was better than I could do it, and I’ve decided not to mind. I may mind tomorrow.`,
  ],
  late: [
    `It must be past last-lamp. Nobody knows where I am. Isn’t it delicious? I could be anyone. I could be somebody’s aunt.`,
    `I ought to go. I always go about now. *She pulls her stool two inches nearer to yours.* In a minute.`,
  ],
  early: [
    `I don’t do mornings, darling. We haven’t any where I come from. It’s all just LIGHT, isn’t it? It comes right in and looks at one.`,
    `Speak softly. I’ve got only one eye open, and the other one’s a rumour. Is that tea? Is that mine?`,
  ],
};
