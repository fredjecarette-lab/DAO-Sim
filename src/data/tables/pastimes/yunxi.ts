import type { PastimeWords } from "../friends/types";

// Fairy Yun Xi's pastime: a marrow, grown in secret behind the drying-house, for the valley's autumn show, under a false name.
export const PASTIME_YUNXI: PastimeWords = {
  kind: "garden",
  title: "The Secret Marrow",
  place: "Behind the drying-house",
  start: [
    `Come round by the back, and do not trip over the string. Nobody knows about this bed. I have told Qing that it is a burial mound.`,
    `He has put on two fingers since Tuesday. I measured him with my sash. Bring the can, {name}, and do not make any sudden remarks.`,
    `Every marrow in this valley is grown by somebody’s grandmother. I am a hundred and twenty, and I mean to win. Kneel there. Mind the slugs.`,
    `Lift up that leaf for me, gently. *Gently*. He has been asleep. Now, what do you think? You may be honest, but be quick.`,
  ],
  mid: [
    `A little water at the feet, and none upon the face.`,
    `That is a slug. That is another. They have sent an army.`,
    `Pinch out that flower. I know. It is for his own good.`,
    `If anyone comes, we are mourning.`,
    `You have mud on your cheek. So have I now.`,
    `Turn him to the sun. Slowly! He is not a mill wheel.`,
    `My mother sang to hers. I am only going to hum.`,
  ],
  splendid: [
    `He is glossy, {name}. He is positively conceited. I do not believe that there is a finer marrow between here and Azure Peak.`,
    `Not one slug. Not one yellow leaf. Put your hand there, on his side. That is what a clear conscience feels like.`,
  ],
  fair: [
    `He will do. He has a flat side where he has been lying on it, but then so have I, on some mornings.`,
    `Well, he is wet, he is weeded, and he has not fallen off. I am told that this is all one can hope for from the young.`,
  ],
  poor: [
    `Oh dear. We appear to have watered the slugs. *She holds one up on the trowel.* Look at him. He has never been so well in his life.`,
    `I have stood on the one next to him. *She looks at her foot, and at what was a marrow.* That was the understudy. We shall not tell him.`,
  ],
  talks: [
    {
      id: "yunxi_p_name",
      line: `One has to enter them under a name. I could not put my own. If I did, it would win; it would win if it were a turnip with a hat on. So I am down in the book as “Mistress Wu, of the lower terraces”.`,
      replies: [
        { say: "Is there a Mistress Wu?", back: `There is now. She is a widow. She has a bad hip, and strong views about manure. I had not meant to give her any character, but the clerk would keep asking me things.`, later: `Somebody has left a pot of balm at the drying-house, {name}, “for Mistress Wu’s hip”. I have rubbed it on my own. It seemed ungrateful not to. It is excellent.` },
        { say: "And if you lose?", back: `Then I shall have *lost*. To somebody’s marrow. *She sits back on her heels to take in the full splendour of it.* I shall go home in a rage, and kick a bucket. I can hardly wait to find out.` },
      ],
    },
    {
      id: "yunxi_p_slug",
      line: `There is one slug I cannot bring myself to move. He is very old. He comes along that wall every evening at the same time, with his head up, like an elder going to temple. And then he eats my best leaf. He never touches any of the others.`,
      replies: [
        { say: "Move him to Qing’s bed.", back: `*Her eyes grow large.* Qing’s cabbages are on the other side of that wall. They took the ribbon last year. *There is a dreadful silence.* No. No, I am the holy guardian of... How far does a slug walk in a night, would you say?` },
        { say: "Let him have the leaf.", back: `Yes. I thought so too. I have tied a thread to it, so that I shall not water it by mistake. *She lowers her voice.* I call him the Venerable. If you laugh, he will hear you.`, later: `The Venerable was late tonight. I stood out there with the lamp for a quarter of an hour. When he came round the corner I very nearly bowed.` },
      ],
    },
    {
      id: "yunxi_p_dung",
      line: `Granny Wen’s are bigger. I went by her fence yesterday, for quite another reason, and looked. I should like to know what she is giving them. I asked her, as one woman to another, and she said, “Kindness.” And she *winked*.`,
      replies: [
        { say: "It’s goat dung.", back: `*Goat!* *She has both hands in her hair.* Of course it is. Father always... It was in front of my nose. {name}, where does one go, at night, with a bucket, for that? You need not answer. I believe that I know of some goats.` },
        { say: "Perhaps it’s kindness.", back: `She called her largest one a fat lazy pudding, in my hearing. *She considers her own.* He has only ever been spoken to politely. Do you suppose it is holding him back? *Leaning down, with an effort:* You great... lump. *She pats him at once.*` },
        { say: "Shall I look over her fence?", back: `You are the lord of a great sect. *A decent interval.* There is a loose board on the left. She has her nap at two.`, later: `She caught you at the fence. I know, because she sent me up a basket of dung with a ribbon round it, and a note: “For Mistress Wu. Tell your young man to use the gate.”` },
      ],
    },
    {
      id: "yunxi_p_given",
      line: `They bring me flowers every day, {name}. White ones. I am very fond of them, and I have never planted one. It is a strange thing to be given the end of so much work. It is like being told only the last line of every joke.`,
      replies: [
        { say: "What would you plant?", back: `Something that one could trip over. *She thinks about it.* Onions. Nobody has ever laid an onion at my feet. I should like to walk into a kitchen with an armful of my own onions, and have someone say, “Oh, not *more*.”` },
        { say: "Tell them you’d like onions.", back: `If I were to say so tonight, there would be a hundred and eight families without an onion in the morning. *She presses the earth down with the flat of her hand.* No. One has to steal one’s vegetables, in my position.`, later: `Someone has left an onion on my step. A single onion, rather a small one, and no note. I have asked nobody. I have it on my desk. It has started to grow.` },
      ],
    },
    {
      id: "yunxi_p_show",
      line: `I have been to look at the hall where they hold it. There is a long table, with a white cloth. There are cards. “First.” “Second.” And one that says, “Also Shown.” I stood in front of that one for quite some time.`,
      replies: [
        { say: "Which one do you want?", back: `First. I have thought it over in my heart, as one should, and I want to *crush* them. *She waters the marrow tenderly.* But “Also Shown” is a very friendly card. I would not be sorry to have it said of me.` },
        { say: "They’ll know that he’s yours.", back: `How? He looks nothing like me. *She turns the lantern on him, and then for a while neither of you says anything.* It is the way he is lying. *She moves a leaf.* Oh, dear. He looks as though he were about to receive a petition.` },
      ],
    },
    {
      id: "yunxi_p_prize",
      line: `Second. *Second*, {name}! Granny Wen had it by a thumb. And the judge shook my hand without looking up, and told me, “Hard luck, Mistress Wu. You want to give it a bit more dung.” I have not washed the hand.`,
      replies: [
        { say: "Did you kick a bucket?", back: `I kicked it *twice*. It hurt a great deal, and it went into the lotus. *She is glowing like a lamp.* I shall be ready for her next year. I have kept the seeds. They are under my pillow, in a sock.` },
        { say: "What became of him?", back: `Soup. Granny Wen put both of them into the one pot, hers and mine, and everybody who had shown had a bowl. She made it, so it was fit to eat. *She folds a small stiff card in half, and puts it in her sleeve again.* He was delicious. I cried a little into him.`, later: `I have found out why the judge never looked up. His ears were bright red, Qing says. He is the carpenter’s uncle. He had known me by my *feet*. And he still gave me second.` },
      ],
    },
  ],
};
