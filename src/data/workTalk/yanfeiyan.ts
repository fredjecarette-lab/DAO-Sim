import type { WorkWords } from "./types";

// Marshal Yan Feiyan at work beside you: he brought a tally, a bun, and an opinion about your boots.
export const WORK_TALK_YANFEIYAN: WorkWords = {
  id: "yanfeiyan",
  threads: [
    {
      id: "yanfeiyan_over",
      title: "One too many",
      parts: [
        {
          line: `I’m one over, My Lord. At breakfast. Eight hundred and seven on the roll and eight hundred and eight bowls gone. I’ve been short all my life. I know what to do about short. I’ve never in twenty years been one *over*.`,
          replies: [
            { say: "Somebody had seconds.", back: `Seconds I count separate. There’s a column. *He’s frowning at his tally as if it had winked.* No. There’s a man sat down at my table, and eaten my porridge, and washed his bowl. Washed it! Now I’m certain he’s not one of ours.` },
            { say: "You miscounted.", back: `*It’s very quiet for a while.* I’ll forget you said that, My Lord. *Rather later.* I went back and did it again. I did it from the other end. I did it with beans. Eight hundred and eight.` },
            { say: "A spy.", back: `At breakfast? What’s he going to report? “They’ve raisins.” *But he’s thinking about it.* I hope he’s a spy. I’d like it to get about, about the raisins.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I went down the row looking for a clean bowl. Seventh table, right at the end by the draught. Old fellow. Northern Legion tunic, buttoned to the neck, and it’s buttoned wrong way over. He looked up, and I gave him the salt. I’d gone all that way, My Lord. I had to give him something.`,
            `I went down the row and touched every man on the shoulder. Told them it was for lice. Seventh table, at the end by the draught, there’s an old fellow I’ve never laid eyes on. Northern Legion tunic, buttoned the wrong way over. He looked up, and I gave him the salt. I couldn’t think what else to do.`,
            `I’ve found your spy. Seventh table, at the end by the draught. He’s seventy if he’s a day. Northern Legion tunic, and it’s buttoned the wrong way over. He was making a note of nothing. He was picking out the raisins to have last. He looked up, and I gave him the salt.`,
          ] },
          replies: [
            { say: "Buttoned how?", back: `Right over left. That’s how they do it on the other side of the Gate, My Lord. The people who came down the road at us. *He turns his own top button round and round.* He’ll have got the tunic off somebody. I haven’t said it to the lads.` },
            { say: "Did you ask his name?", back: `He put his hand behind his ear and shook his head. Then he lifted up the bowl, and he said the one word he’d got. “More.” Good accent on it. I got him more. What’d you have done?` },
          ],
        },
        {
          line: `He came into the kitchen. The old one. Walked straight past me and stuck his finger in Deng’s millet, and he made a face, and he went through our spice box till he found the caraway. We all stood there like recruits. Who puts caraway in millet? And then I’d a mouthful, and I’d to sit down on the flour.`,
          replies: [
            { say: "You’d tasted it before.", back: `Once. Fourteenth morning at the Gate. There was a sack outside the culvert. Millet, with seeds in it. We said it had fallen off a wagon. There weren’t any wagons, My Lord. I gave out one spoon a man, and I wrote down “found”.` },
            { say: "He’s a cook!", back: `He’s an army cook. You can tell by the elbows. He’d have been about sixty, then. He’d have been over there with forty pots going, and the wind blowing off us, and there wouldn’t have been one smell of supper on it. *He puts down his tool.* He’d have noticed that. I would have.` },
          ],
        },
        {
          line: `I got a pedlar in who’s got the lingo. It was his sack. He says he’d been sent up to see if we were starved enough yet. He looked over the wall, and he went back and told them, “Not yet,” and it cost him that ear. *He holds up the roll.* I don’t know what to put him under.`,
          replies: [
            { say: "Under cooks.", back: `Under cooks. *He writes it down. It’s a long name, and he does each letter as if it were made of glass.* That’s all right, then. Eight hundred and eight. It comes out even, My Lord. It’s been out by one for ten years, and I’d thought it was me.` },
            { say: "Under “found”.", back: `*He laughs. It’s an awful noise.* He’d like that. I’ll have the pedlar tell him. *He’s got a small dish of something wrapped up in his coat, and he gives you the spoon first.* He sent you this. There’s caraway in it. There’s caraway in everything now. The lads are close to mutiny.` },
          ],
        },
      ],
    },
    {
      id: "yanfeiyan_choir",
      title: "The bad choir",
      parts: [
        {
          line: `There’s a choir. In my barracks. Eleven men, Thursdays, in the wash-house, where there’s an echo. Nobody told me. I took it for a drain. Now they’ve sent a corporal to ask if I’d step in and hear them, and he wouldn’t meet my eye.`,
          replies: [
            { say: "Go. Say something kind.", back: `I can do kind. I’ve been kind about boots. *He works a bit.* You don’t know what it’s like, My Lord. They’re a hair flat. All of them. The same hair. It’s like watching a man walk about with his shirt hanging out.` },
            { say: "How bad was the drain?", back: `I sent for a plumber. He listened, and he took his hat off, and he said, “Sir, somebody’s dying in there.” It was “The Willow Ferry”. All six verses.` },
            { say: "Don’t go. You were a tenor.", back: `*He misses his stroke.* Who’s been... Deng. It’ll have been Deng. That’s not why. *After a bit.* It’s partly why. You don’t ask a man with no legs to come and see your boots.` },
          ],
        },
        {
          line: `I went. Stood at the back by the mangle. I meant to say “Carry on.” And the big lad off the barge comes in half a beat late on the second verse, and my foot went. On its own. I stamped, My Lord. In a wash-house. They all turned round, and they looked so pleased.`,
          replies: [
            { say: "So you’re beating time.", back: `With a washing paddle. Thursdays. I’ve told them it’s drill. *He shows you, very small, against his thigh: down, across, up.* It’s all in the up. Nobody ever looks after the up.` },
            { say: "Did it help?", back: `They all finished together. First time ever. They stood there blinking, as if they’d come over a hill and found a town. The barge lad said, “Is that the end? I’ve never been here before.”` },
          ],
        },
        {
          line: { by: 0, say: [
            `They can’t find the top note in the last verse. I’ve been kind about it for a fortnight, like you said. I’ve hummed it on a pan, I’ve tapped it on a pipe. Last night I’d run out of kind. I opened my mouth and I sang it at them.`,
            `They can’t find the top note in the last verse. Your plumber came back specially, to hear if it had died. I tried it on a pan, and I tried it on a pipe. And last night I lost my temper, and opened my mouth, and I sang it at them.`,
            `They can’t find the top note in the last verse. I said I couldn’t give it them. I said to ask Deng. And they sat there and waited, eleven of them, on the coppers, like hens. So I opened my mouth and sang it. I haven’t done that since the twelfth morning.`,
          ] },
          replies: [
            { say: "What came out?", back: `What you’d think. A hinge. A bad one. *He’s gone red to the neck.* And they all went, “Oh!” and they sang it back to me. Exactly as I’d done it, My Lord. Creak and all. Eleven hinges. They think that’s how it goes.` },
            { say: "Did it hurt?", back: `Like swallowing a file. *He thinks about it honestly.* It was the right note, though. It was still in there, all rusted up. I thought they’d taken it out.` },
          ],
        },
        {
          line: `They sang at the Lower Village last night. Harvest supper. The dog got up and left. Then we came to the top note, and out it comes, eleven fine young lads and every one of them croaking like me. And the old women cried, My Lord. They cried buckets. One said it was how her husband sang.`,
          replies: [
            { say: "And did you sing?", back: `Somebody had to show them where it was. *He goes on working, and presently, under the noise of it, you can hear him. It’s dreadful. It’s dead in tune.*` },
            { say: "You’ll have to teach them right.", back: `I’ve tried! They can all do it properly now, sweet as you like. They won’t. They had a vote. They say it’s not the song without it. *He blows his nose in a way that frightens birds.* Insubordinate pack of... Pass me that, would you?` },
          ],
        },
      ],
    },
  ],
  own: [
    `Stand on the uphill side, My Lord. Trees have fallen on better men than us, and I’ve had to write the letters.`,
    `Don’t hack. Same place, same stroke, count of four. A tree’s only a siege with leaves on.`,
    `I’ve burned a lot of timber in a hurry. It’s pleasant to take one down slowly and say good morning to it.`,
    `That’s forty bowls and a bench in there, if you cut it right. And a leg over. There’s always somebody wants a leg.`,
    `Leave that crooked one. It’s holding up a nest, and it’s doing it off its own bat, with no orders.`,
  ],
  crafts: {
    mining: `I counted the props on the way in. Thirty-one. If I say “Out”, My Lord, you don’t stop for your hat.`,
    hunting: `Quiet now. No, quieter. *His stomach rumbles, and every bird in the thicket goes up.* That was the reserve.`,
    foraging: `We ate that one, at the Gate. We ate that as well. We didn’t eat that twice.`,
    fishing: `Nobody shouting, a bank to sit on, and supper comes to you. If I’d known about this at seventeen the army’d never have seen me.`,
    farming: `My father could do a row before you’d finished yawning. Heel to toe, and don’t look back at it. It’ll come up or it won’t.`,
    alchemy: `What’s it do? How many’s it do? *He looks into the pot, unhappily.* One. All that for one. You’d never run a mess on this.`,
    forging: `I can’t tell a good sword, My Lord, but I’ll know a good ladle by the ring of it. Hit it again. There. That’s soup, that is.`,
    scribing: `I learned my letters at seventeen, off flour sacks. You’ll have to forgive me if everything I write looks like “Coarse, Grade Two”.`,
    cooking: `Salt last. Always salt last. I’ve seen a good cook weep, and it was over that and not the war.`,
  },
  find: [
    `Hold on. That’s not on the list. *He takes his hat off to it.* That’s not on anybody’s list.`,
    `Well, I’m damned. Hide it in your shirt, My Lord, before somebody finds a form for it.`,
    `Entered. In red. I’ve only used the red twice, and the other time was a birthday.`,
  ],
  level: [
    `You’ve stopped looking at your hands. That’s when I used to give a lad his own squad.`,
    `Promoted. Don’t argue. It’s an extra bun, and people will start asking you things.`,
    `That was clean, that was. I’d the drum going in my head, and you landed on every beat of it.`,
  ],
  late: [
    `Lamps are out along the barracks. I’ve had a look. You go on, My Lord, I like the sound of somebody else being up.`,
    `There’s a bun in this pocket and a bun in that one. That’s one each, and then we’re stopping. Well. Then we’ll see.`,
  ],
  early: [
    `Morning, My Lord. You’ve one boot on. It’s all right. I’ve seen battles won like that.`,
    `This is my favourite bit of the day. It’s been counted, and nothing’s gone missing from it yet.`,
  ],
};
