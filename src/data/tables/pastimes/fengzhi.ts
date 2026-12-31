import type { PastimeWords } from "../friends/types";

// Feng Zhi’s pastime: the whole of her city on the observatory floor, a house at a time, out of offcuts and old seals.
export const PASTIME_FENGZHI: PastimeWords = {
  kind: "build",
  title: "The Small City",
  place: "The observatory floor",
  start: [
    `Shoes off, Sovereign, you’re standing in the harbour. Today it’s the Lower Ward. You stack, and I’ll tell you when you’ve broken the harbour code.`,
    `I’ve a bag of offcuts and a free hour. Ling thinks that I’m reading tariffs. Hand me the corner of Madder Alley. It’s under your knee.`,
    `We’re putting up the Dyers’ Hall. The real one took four years and a riot. I should like to have this one done by tea.`,
    `Somebody dusted, and we have lost six houses and a bridge. No one’s to blame. I’ve written to the survivors. Begin at the canal.`,
  ],
  mid: [
    `Steady. There are people living in that.`,
    `Left a little. They’d like a view of the water.`,
    `That’s higher than my spire! ...Leave it. Let’s see.`,
    `Don’t sneeze. We’ve had one typhoon this week.`,
    `Would *you* live on the top floor of that?`,
    `It’s leaning on its neighbour. So does the real one.`,
    `Gently, gently... I’ve only just put the washing out.`,
  ],
  splendid: [
    `Not one brick out of true! *She lies down flat on the floor to look along the street, with her cheek on her hands.* From here it’s the right size, Sovereign. Come down. You can see in at the windows.`,
    `The guild took four years, and theirs has a draught. *She puts a grain of rice on the doorstep, for a cat.* There. It’s inhabited. I shall have to start collecting the rates.`,
    `I’ve nothing to correct. I looked. *She walks two fingers up the steps, and knocks.* Nobody’s home. They’ve all gone out to have a look at you.`,
  ],
  fair: [
    `It stands, and it has character. The upper floor’s gone its own way, but I know the family, and that’s exactly what they would do.`,
    `One storey fewer than I’d planned. We’ll say that the money ran out. It generally does, about there.`,
    `Not bad at all. I’d give it a licence. I’d also put a small notice on it. ‘Do not lean.’`,
  ],
  poor: [
    `*You both look at the place where the Dyers’ Hall was.* No casualties. They were at lunch. We’ll leave the rubble for tonight, I think. The children will want to play on it.`,
    `Down it all came, and you should have seen your face! I’m not laughing at you, Sovereign. I’m laughing at the *stables*. They’re in my sleeve.`,
    `Well. That was very quick, and very thorough. I’ve paid demolition crews who took a week over that. Pass me the horses.`,
  ],
  talks: [
    {
      id: "fengzhi_p_hundredth",
      line: `There are ninety-nine steps up to my hall. My brothers have a hundred, and I’m not allowed to have as many. *She sets a sliver of wood at the foot of the little stair.* This one has a hundred. I put it in when it was dark. It’s treason, Sovereign, about the size of a fingernail.`,
      replies: [
        { say: "What if they send an inspector?", back: `He’d have to lie on his stomach. And I’d be told of it by the gulls. *She polishes the step with a corner of her sleeve.* I go up it sometimes with two fingers, when the letters from the capital have been especially civil.`, later: `I had an envoy from the capital in here. He admired the small city. He counted the steps, Sovereign. I saw his lips move. Then he said that he was very bad at counting, and asked for some tea.` },
        { say: "Make it a hundred and one.", back: `*Her eyes go quite round.* One doesn’t... *She’s already feeling about in the bag for a splinter.* No. No, that would be *showing off*. Hold the lamp a little closer.` },
      ],
    },
    {
      id: "fengzhi_p_squeak",
      line: `You’re in it. I wasn’t going to mention it, but you’ve very nearly knelt on yourself. *It’s about as big as a bean, on the third bridge, in a black coat.* I had trouble with the left boot. It has to look as though it would squeak.`,
      replies: [
        { say: "Where am I going?", back: `That depends upon the day. I move you about. When you’ve been away you’re at the city gate, coming in. *She turns the little figure round by its shoulders, so that it’s facing the spire.* I find that it takes the edge off the evening.`, later: `I moved you to the harbour last night, and this morning I found you back at my door. It was only Ling, dusting. I asked her. She said, ‘He looked cold, Highness.’` },
        { say: "Where are you?", back: `Me? I’m not in it. I’m the... *She stops. She looks over the whole of it, wall to wall, every lane and lamp.* I’ve put in the night-soil man. I’ve put in his *dog*. Do you know, I never thought of it?`, later: `I’ve put myself in. It took me three goes. I’m at Gan’s stall, from behind, in the grey cloak. I thought that you had better know where to walk to.` },
      ],
    },
    {
      id: "fengzhi_p_lamps",
      line: `When I was small I used to be sent to bed before the lamps were lit. So I built the palace out of pillows, and lit it myself. In my head, you know. Window by window. I’d get as far as my mother’s, and then I’d be asleep. I never once saw it finished.`,
      replies: [
        { say: "Let’s light this one.", back: `With what? *But she has seen the box of rush-ends in your hand.* One in each? It would take us half the night. *She’s down on her elbows already, with a taper.* Start at the ferry steps. Do the poor ones first, they’re always kept waiting.`, later: `I had the small city lit again. By myself, this time, just the one street. I got as far as the noodle stall and woke up at dawn with rice in my hair.` },
        { say: "Which was your mother’s?", back: `The last on the left, over the plum tree. *She takes up a bit of wood that you’d thought was a spare. It’s got one window in it.* It isn’t in the right city. I know that. I carry it about, and I can’t find where it goes. By the water, do you think?` },
      ],
    },
    {
      id: "fengzhi_p_ling",
      line: `Ling pretends that she doesn’t approve of it. She calls it ‘the obstruction’. And yesterday there was washing on the lines, Sovereign. In Saffron Turn. Tiny shirts, made out of blotting paper. Nobody’s sleeves were the same length. I haven’t said anything.`,
      replies: [
        { say: "Leave her something to find.", back: `I have. I put a stewardess on the top step of the customs house, with an abacus the size of a sesame seed. *She’s pressing her lips together hard.* This morning she had an umbrella. It had come on to rain, evidently.`, later: `There are two of them at the customs house now. The little stewardess has a visitor. He’s got odd boots on. I don’t know who he is, and Ling says that it’s none of my business.` },
        { say: "She ought to play with us.", back: `She’d be horrified. She’d say that she had the salt to do. *She thinks it over, tapping a chimney against her lip.* I could *schedule* it. ‘Obstruction, inspection of, one hour.’ She’d never dare to miss that.` },
      ],
    },
    {
      id: "fengzhi_p_flood",
      line: `The children from the lantern school were here. I’d put up a rope. I turned my back to ring for cakes, and when I looked round there were nine of them in the canal. They’d moved the market. They have put it next to the school. It’s a much better place for it.`,
      replies: [
        { say: "Will you move the real one?", back: `I’ve had it costed. *She holds up a stall made out of a walnut shell, and she’s glowing.* I had four surveyors on that market for a year! They recommended a clock. Bean, who is six, says, ‘But that’s where people *are*.’`, later: `The market’s moved. The real one. It was done in a morning, and nobody has complained but the Salt Guild. I’ve sent Bean a surveyor’s hat. It comes down to his chin.` },
        { say: "What did you do about the rope?", back: `It’s a washing line now. *She has one stockinged foot in the harbour, and hasn’t noticed.* They asked me who’s the king of it. I said that nobody was, and they were shocked. They’ve elected a duck.` },
      ],
    },
    {
      id: "fengzhi_p_empty",
      line: `There’s a gap here by the east wall. I’ve never put anything in it. In the real city there’s a very ugly granary, and I couldn’t bring myself to. So I look at it, and I think, what would one *like*? I run out at once. I always end up with drains.`,
      replies: [
        { say: "A place to sit down.", back: `Only that? *She considers the bare bit of floor.* With a wall behind it, for one’s back. And nothing to sign. *She has put two walnut shells in the gap, side by side, upside down, and she moves them until they’re touching.* I’m going to need to see a man about a granary.`, later: `They’ve pulled down the granary. There’s a bench there. I went to try it. An old couple had got there before me, with a bag of plums, and I walked round the block twice, Sovereign, as pleased as anything.` },
        { say: "Leave it. Children need a gap.", back: `For what? For *nothing*? *It clearly goes against everything she was taught.* Untaxed? No sign? *She sets the bag of offcuts down on the far side of the room, out of her own reach.* You’ll have to stop me, then. I get ideas after supper.` },
      ],
    },
  ],
};
