import type { WorkWords } from "./types";

// Xie Wuyou at work beside you: somebody in the Lower Village is insulting him in print, beautifully; and he has no toothache.
export const WORK_TALK_XIEWUYOU: WorkWords = {
  id: "xiewuyou",
  threads: [
    {
      id: "xiewuyou_pamphlet",
      title: "The pamphlet",
      parts: [
        {
          line: `Someone is pasting pamphlets on the village pump, my lord, against me. ‘The Reptile of Cloudpeak: A Natural History.’ I have it here. There’s a passage on my digestion that I should have been proud to write.`,
          replies: [
            { say: "Find out who it is.", back: `By lunchtime, if I liked. *He has got it out again; it’s been folded and unfolded a good deal.* But then there wouldn’t be a second number, my lord. It says ‘To be continued’.` },
            { say: "Read me the worst.", back: `‘He does not walk into a room, he is spilled there.’ *The fan goes over his heart.* I tried it last night, before the glass. It’s perfectly true. I’ve been doing it for years.` },
            { say: "Answer it.", back: `In print? A minister does not descend to... *You can see him descending.* Under another name, naturally. A stupid one. Someone who admires me, and can’t punctuate.` },
          ],
        },
        {
          line: { by: 0, say: [
            `The second number is out, my lord. I had not lifted a finger to find the author, as I promised. I had merely been buying my ink at the pump. ‘It is reported that the Reptile now loiters near water.’ I’ve been SEEN.`,
            `The second number is out, my lord. It’s got my entrance to dinner in it, on the night I practised before the glass. ‘Lately he has taken to spilling himself on purpose.’ Who is this? I ask you! Who is watching so closely?`,
            `The second number is out, my lord. It replies to my reply. ‘We have heard from an admirer of the Reptile who can’t spell. We assume that it was the Reptile, being modest.’ I laughed so much that I bit the brush.`,
          ] },
          replies: [
            { say: "You’re enjoying this.", back: `I’m bitterly wounded. I’ve ordered a rack put up at the pump, with a little roof, so that the thing won’t get wet. One wishes to be insulted on dry paper.` },
            { say: "It must be someone who knows you.", back: `Yes. *He works on for a moment without embroidering it.* There’s a turn of phrase on page three. I’ve met it before, in another man’s mouth. He is dead, my lord, I’m sorry to say. He died at a salt station.` },
          ],
        },
        {
          line: `It’s a Miss Yan. She keeps the reading-room behind the dye-works. Her father was Deputy at Revenue. I had him posted to the salt flats, my lord, for being right at the wrong moment. I had it done in a morning. He never came home. She was fourteen.`,
          replies: [
            { say: "What will you do?", back: `What I ought to do is in chapter four: a pension, anonymous, and the matter closes over nicely. *He looks at his hands.* She’s written forty pages about me. She’s owed something better than a pension.` },
            { say: "Then it’s all true.", back: `The digestion was invented. *It isn’t much of a joke, and he lets it lie there.* The rest is generous. She has me doing it out of malice. I did it because it was quicker.` },
            { say: "Go and see her.", back: `I got as far as the rack. I straightened the paper. A woman passed with her washing and said, ‘It’s ever so good this week.’ I said yes. I came away again. I’ll go tomorrow, my lord. Do ask me tomorrow whether I went.` },
          ],
        },
        {
          line: `I went. I took off my hat, and gave her his file. Everything: my own notes on it, and the initials. She read it right through while I stood. Then she said, ‘You’ve spelled his name wrong.’ I had, my lord. All the way down.`,
          replies: [
            { say: "What happened then?", back: `She handed me a pen. I put it right, forty-one times. It took until the lamps. She didn’t offer me a chair, and I was glad of it. At the end she said that number six would be late, as she’d have to begin it again.` },
            { say: "And the next pamphlet?", back: `It came today. ‘A Correction.’ They withdraw the word ‘reptile’. *He unfolds it so that you can see for yourself.* ‘On reflection he is a man, which is worse.’ I’ve asked if I may have it framed. She’s thinking it over.` },
            { say: "Was he fond of puns, her father?", back: `Appalling ones. During audits. *A breath, very nearly a laugh.* I told her the one about the herring. She hadn’t heard it. Her pen stopped, and she said, ‘Is there another?’ I have dozens, my lord. I’m to go on Thursday.` },
          ],
        },
      ],
    },
    {
      id: "xiewuyou_tooth",
      title: "No toothache",
      parts: [
        {
          line: `I haven’t a toothache, my lord. I mention it since there’s a rumour. I started a different one to cover it, that I’m in love. It would account for the soup, you see, and the scarf round my jaw.`,
          replies: [
            { say: "Which side isn’t it?", back: `The left. *A silence.* You are becoming alarmingly good at that. It’s my own fault. I ought to have trained a stupider sovereign.` },
            { say: "Have a walnut, then.", back: `How kind. *He takes it. He admires it. He puts it in his sleeve, from which a faint rattle suggests that it is not the first today.* I’ll save it for a festival.` },
            { say: "Shen Lian could look at it.", back: `Look at what, my lord? *He has moved round so that you’re between him and the path to the infirmary.* I have the very highest regard for Mistress Shen. I admire her most from here.` },
          ],
        },
        {
          line: { by: 0, say: [
            `It has crossed to the right, my lord. The tooth which I haven’t got. I believe that it was only a feint on the left. I’ve been up with it since two, and I’ve begun, God help me, to respect it.`,
            `Eleven walnuts, my lord. They’ve been turning up all day. In my ink. Under my hat. Somebody has issued walnuts to the whole department. When I find out who told the clerks I shall have him promoted.`,
            `Mistress Shen passed me on the stair, my lord. She said, ‘Good morning,’ and she looked at my jaw. That’s all. I’ve been going up and down by the coal chute since. I’ve met Captain Han in it twice.`,
          ] },
          replies: [
            { say: "You’ve faced executioners.", back: `They were strangers! One can be brave for strangers. *He touches the scarf.* She’d say ‘open’, and I should have to do as I was told, in a bib.` },
            { say: "It’ll only get worse.", back: `So I have told four emperors’ worth of generals about a frontier. They said just what I’m going to say to you. ‘It’s quiet today.’` },
          ],
        },
        {
          line: `My father had his own method, my lord. A string, and the schoolroom door. He told me that he’d count to three. He pulled on two. I was seven. I’ve thought since that it was the finest piece of statecraft I ever saw, and I have never forgiven him for it.`,
          replies: [
            { say: "I’d count properly.", back: `I know that you would. *He seems struck by it.* You’d say three, and it would be three. I’m quite unused to it. It makes it a good deal harder to run.` },
            { say: "So that’s where you learned it.", back: `At two! Yes. *He winces, having opened his mouth too far.* My whole career, my lord, has consisted of pulling on two.` },
            { say: "Did it work?", back: `The tooth flew out of the window. The whole school cheered. He gave me a copper for it, and I put the copper out at interest. ...Ow. I ought not to smile on that side.` },
          ],
        },
        {
          line: `It’s out. She sat me down and asked for my views on the grain reform. I’d reached the second objection, with my finger up, and there was a sort of click, and she was showing it to me. She NEVER HEARD THE THIRD OBJECTION, my lord!`,
          replies: [
            { say: "Tell me the third objection.", back: `You’re very good. It’s that... *He stops. He puts his tongue to the place.* It’s gone. It must have been attached. My lord, I do believe I’m in favour of the grain reform.` },
            { say: "What did you do with it?", back: `The tooth? It’s in the Ledger, under Traitors. *He is eating a walnut, very slowly, with his eyes closed.* Forgive me, I can’t talk. I’ve nine days of these to get through.` },
            { say: "You owe your clerks an apology.", back: `I’ve withdrawn the rumour about my being in love. Three of them were dreadfully let down. They had got up a collection. *He clears his throat.* It was for a scarf.` },
          ],
        },
      ],
    },
  ],
  own: [
    `A warmer grey for the second line, my lord. One wants the reader to feel that he’s thought of it himself.`,
    `This character has nine strokes and I have seen men lie in every one of them. You did it honestly. It looks quite foreign.`,
    `The blank part at the end is the most expensive thing on the page. Anyone can fill it. Leave it, and they will write in their own fears.`,
    `You have blotted, my lord. Say nothing. Draw a small pavilion round it, and in a hundred years they’ll call it the Blotted Style.`,
    `I taught an emperor to hold a brush. He held it like a drumstick to the last. You hold it as if it might have opinions.`,
    `Somebody ought to dust. I had a clerk for that, but he’s discovered poetry, and I haven’t the heart.`,
  ],
  crafts: {
    foraging: `I know this one from a trial, my lord. It was in the soup. How pretty it is with its roots on.`,
    mining: `I have sent men to the mines with a stroke of the pen. I should like to apologise to several of them, beginning with my shoulders.`,
    hunting: `It’s looking at me as the Third Elder does. Let us go round, my lord. I’m in no position to shoot at people for that.`,
    cooking: `A pinch, she says. Whose? I’ve governed provinces on clearer instructions. ...That’s rather good. What did I do? Quick, write it down.`,
    alchemy: `Twelve minutes on a low fire. I find that I can wait twelve minutes for nearly anything, provided there’s a reason to disapprove of the colour.`,
    fishing: `The float has not moved in an hour. I have known privy councils like it, my lord, but they smelled worse.`,
    farming: `One puts it in the earth and does nothing further to influence the outcome. I am finding it an extremely violent form of exercise.`,
    logging: `It will fall to the east. I’ve arranged it with the wedge. The tree believes it was its own idea.`,
    forging: `I shall stand here and work the bellows, my lord. After a lifetime of fanning flames I am finally to be seen doing it.`,
  },
  find: [
    `Don’t exclaim, my lord. Put your sleeve over it. Now stroll. Now you may exclaim.`,
    `Why, that’s in the catalogue of things that no longer exist. I drew up the catalogue. How very gratifying to be wrong.`,
    `Heaven must have dropped it. I do hope they’re looking everywhere.`,
  ],
  level: [
    `You are improving, my lord. I shall have to stop letting you win at things. I forget which those were.`,
    `There. Did you feel it? So did the clerk behind the door. He’s dropped his tray.`,
    `I had put that down for next spring in the Ledger. I am delighted to be made a liar of, in that direction.`,
  ],
  late: [
    `It is past two, my lord. The hour for treason and for soup. I’ve sent down for the soup.`,
    `I used to be alone with the lamp at this time, and call it dedication. Would you pass me the... Thank you. This is a great deal better lit.`,
    `Your eyes are closing. I’ll go on talking in an even tone about canal tolls. It has never failed.`,
  ],
  early: [
    `Good morning, my lord. I haven’t been to bed, so for me it is still a most distinguished evening.`,
    `Bitter tea, a cold bench, and one bird, who’s off key. I wouldn’t give it up for a ministry. I had a ministry.`,
  ],
};
