import type { FriendWords } from "./types";

// Xie Wuyou in full: courtly, malicious, devoted. He runs the Shadow Hall's paper as he once ran an empire's, and is slowly
// discovering evenings: a rod, a pond, spectacles he denies, and people who disagree with him to his face.
export const FRIEND_XIEWUYOU: FriendWords = {
  id: "xiewuyou",
  game: "shogi",
  pick: `A small court where captured ministers change sides by the afternoon. My lord, I feel quite homesick.`,
  plays: {
    pitch: {
      in: [`In, my lord, and with such an air of having meant it.`, `Two points. I had already written ‘narrowly wide’ in the minutes. I shall blot it.`, `A sound appointment. The arrow is suited to its post.`],
      inHers: [`Dear me, it stayed. I had prepared a small speech about the wind.`, `Two to me, by a method I decline to describe.`, `One aims at the servant holding the vase, my lord, and then relents.`],
      ear: [`The ear! Kindly do not look so calm about it. Some of us have pulses.`, `Three. I have known men promoted two ranks for less, and hanged for more.`, `Through the ear. There is no precedent. I shall have to invent one tonight.`],
      earHers: [`The ear, my lord. Pray allow me a moment to be insufferable.`, `Three points. I should like it noted that I was looking at the ceiling.`, `So that is what honest effort feels like. It pulls, slightly, at the shoulder.`],
      miss: [`The floor receives it with every courtesy.`, `Wide, my lord. A bold submission. It has been returned without comment.`, `I looked away. I saw nothing. I heard it, regrettably.`],
      missHers: [`A feint. You will see its purpose in eleven years.`, `On the floor. I was once considered promising.`, `The vase has been bribed. I recognise the posture.`],
      plan: [`The vase takes a new post every round, my lord. Judge it afresh; yesterday’s distance is only a rumour.`, `When one leads, one takes the wide mouth and is thought modest. When one trails, the ear.`, `I shall praise your stance until you begin to think about it. There. You have begun.`],
    },
    shogi: {
      check: [`Check? How forward of you. His Majesty was only just considering lunch.`, `My king is embarrassed, my lord. He asks whether you might come back when he is dressed.`],
      checkHers: [`Check. I do apologise. I believe I knocked.`, `A small matter requiring your king’s attention, my lord. His immediate attention. Check.`],
      take: [`You have turned my best clerk. I trained him to be turned, but not so soon.`, `Gone over to you, with all my secrets. He will find you pay better, and laugh more.`],
      takeHers: [`I have offered your man a desk by the window. He accepted before I named the salary.`, `Mine now, my lord. I bear him no ill will. That is what alarms them.`],
      plan: [
        `What you take, you may set down again on any empty square. I never look at the board, my lord. I look at your sleeve.`,
        `On the little court, a king who walks safely to the far row has won. Mine has been taking such healthful strolls.`,
        `A piece in the hand threatens every empty square at once. On the board it threatens three. Do not be in haste to spend it.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `The victor’s privilege, my lord. For one hour you will address me as ‘Your Excellency’, and I shall address you as ‘Clerk’. I wish to complain about your filing. I have waited years to have somebody to whom I could say it.`,
        pay: ["At once, Your Excellency", "What’s wrong with it?"],
        back: `*He lasts for four breaths before the fan goes up.* Clerk, there is a petition about ducks filed under Warfare. I have read it. I believe that you were right. Dismissed. Oh, this is delightful.`,
      },
      {
        line: `I claim one honest opinion, unsoftened. I have composed a couplet for the new gate. Eleven clerks have wept at it, and all eleven are on my payroll. *He passes it across, face down.* Be a brute.`,
        pay: ["The second line limps", "I’d carve it as it is"],
        back: `Thank you, my lord. *He takes the paper back as if you had returned a purse.* I suspected it on Tuesday, and on Wednesday I had it praised again, to be sure. Now we shall sit here and mend it.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "xiewuyou_g_actwo",
        about: ["waner"],
        line: `I am to be murdered in Lady Ye’s new piece, my lord. In the second act, behind a curtain. I asked whether I had any last words. She said, ‘A gurgle, darling.’ I placed first in the Imperial Examination.`,
        replies: [
          { say: "Demand a speech", back: `I submitted one. Forty lines, with a reversal in the thirtieth. Lady Ye returned it, much cut. It now reads ‘gurgle’, but she has allowed me to choose the pitch.`, later: `I have been murdered, my lord. I extended the gurgle by about a quarter of an hour. They stood on the benches. Lady Ye is not speaking to me, and wants it again tomorrow.` },
          { say: "Who murders you?", back: `The heroine. For excellent reasons; I helped to write them. It is a peculiar sensation to sit at one’s desk and discover, on the merits, that one really does have to go.` },
        ],
      },
      {
        id: "xiewuyou_g_cellar",
        about: ["hanfeng"],
        line: `The wine cellar has two locks, my lord. Someone with a sense of humour has given one key to Captain Han and the other to me. Each evening we go down that stair together, in perfect silence, like two widowers visiting the same grave.`,
        replies: [
          { say: "That was me", back: `I had narrowed it to you and the cook. *He inclines his head an inch or so.* He holds the lantern, I hold the ledger. He says ‘Mind the step’ every night. I have never yet failed to mind the step. I should miss it.`, later: `The Captain had a cold last week, and stayed in bed. I found that I did not care for the cellar at all, my lord. I sent up broth. He sent down his key.` },
          { say: "What do you talk about?", back: `Last night he observed that the third barrel leaks. I agreed. By our standards, my lord, it was a banquet. I lay awake over whether I had been too familiar.` },
        ],
      },
      {
        id: "xiewuyou_g_cipher",
        about: ["qingcheng"],
        when: { office: { id: "spymaster" } },
        line: `I spent a month upon a cipher for your new Spymaster’s office. Nine wheels and a false bottom. Lady Gu Qingcheng had my first letter back to me before supper, my lord. She had not only read it. She had corrected the spelling.`,
        replies: [
          { say: "Was the spelling wrong?", back: `One character. The one I always end too sharply. *He opens the fan and does not hide behind it.* There was a person who used to correct that. I had not expected, at this hour of my life, to be corrected twice.`, later: `Lady Gu has returned my second cipher. No corrections at all. I was a trifle disappointed, my lord, until I found it solved on the back, in red.` },
          { say: "Use hers instead", back: `I asked to. She said that hers was a laundry list. I have studied it for six nights. My lord, I now believe that it is a laundry list. I believe that is what makes it so good.` },
        ],
      },
      {
        id: "xiewuyou_g_passage",
        about: ["huaqian"],
        line: `Lady Hua searches my rooms for assassins once a month, as a courtesy. She finds my secret passage each time, naturally. This month she was longer about it. She has asked me, very civilly, where the second one goes. I did not build a second one.`,
        replies: [
          { say: "Where does it go?", back: `To the kitchens, my lord. It comes out behind the flour. I have been living within forty paces of hot buns, and with all my intelligence I walked round by the yard.`, later: `The passage is now in general use, my lord. Lady Hua goes one way and I go the other. We have agreed that whoever is carrying a bun has the right of way.` },
          { say: "Did you block it up?", back: `We discussed it. She was for a tripwire, and I for a small landslide. Then someone’s grandmother came out of it with a tray and asked us to hold the door. The matter has been referred to committee.` },
        ],
      },
      {
        id: "xiewuyou_g_weiqi",
        about: ["luchen"],
        line: `I am teaching Lu Chen weiqi. He points at the board and announces, ‘I’m going to surround you there, Mister Xie, in about four moves!’ I took it, naturally, for a feint of appalling depth. I defended everywhere else. He surrounded me there. In four moves.`,
        replies: [
          { say: "Honesty as a weapon", back: `There is no defence to it, my lord! I have drawn up tables. If one believes him, one is ashamed, and if one does not, one is surrounded. I toppled a cabinet with less.`, later: `I tried young Lu’s method on an ambassador, my lord. I told him what I meant to do. He laughed for an hour, and signed. I have been wasting a great deal of ink.` },
          { say: "Did you tell him he won?", back: `I told him that I had resigned for reasons of health. He looked so concerned that I told him the truth. He shook my hand with both of his. I had to be helped off the bench.` },
        ],
      },
      {
        id: "xiewuyou_g_mirror",
        about: ["zhaolinyu"],
        when: { flag: ["mirror_swapped"] },
        line: `You will recall a certain mirror, my lord, and a certain copy left upon a certain pedestal. Miss Zhao has engaged me, at a very handsome fee, to discover how the thief did it. I have a list of suspects. You are the whole of it.`,
        replies: [
          { say: "How is the inquiry going?", back: `Slowly. I am paid by the week. I have reported that the culprit is tall, calm, and beloved of his tailor. She wrote ‘Noted’ in the margin, and beneath it, ‘I know, you peacock. Send me the method.’`, later: `I have delivered my findings on the mirror to Miss Zhao: ‘By walking in and picking it up.’ She has changed every lock, and paid me double to be quiet.` },
          { say: "Shall I confess?", back: `And end the correspondence? I beg that you will not. Nobody has sent me such rude letters since the Ministry of Rites. I read them with my oolong. They bring out the bitterness.` },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So {realm} has come into your hands, my lord. I have been through its archives. For ninety years they recorded the weather in rhyme. I have dismissed nobody. I have asked for the summer of the great hail, which I am told is very moving.`,
          replies: [
            { say: "Anything of use in there?", back: `A tax nobody has collected since the founding, upon left-handed fiddlers. I propose that we refund it, with interest, and watch the entire countryside fall in love with you by Thursday.`, later: `The fiddlers of your new realm have sent thanks, my lord. In person. All of them. They are in the lower court now. I had not considered that they would bring the fiddles.` },
            { say: "How are the people?", back: `Waiting to see whether you are the same as the last one. I have had their well mended and said nothing about it. People do not trust a proclamation. They trust a bucket that comes up full.` },
          ],
        },
      ],
      arrival: [
        {
          line: `I have prepared the customary file upon {who}, my lord. Birth, habits, enemies, preferred soup. Then it struck me that one might simply go and ask. I was gone two hours. The file is now mostly soup, and a good deal more accurate.`,
          replies: [
            { say: "What did {who} ask you?", back: `Whether I was happy here. Without preamble, my lord, over the pickles! I gave an evasive answer and passed a restless night. The evasive answer was ‘Yes.’` },
            { say: "Any enemies I should know of?", back: `Three. One is dead, one is a goose, and with the third I have begun a correspondence. He believes that I am a widow with a small vineyard.`, later: `{who}’s third enemy has proposed marriage to my widow, my lord. She is considering it. She has asked him to give up grudges first, as a proof of affection.` },
          ],
        },
      ],
      wedding: [
        {
          line: `My felicitations on your marriage to {who}, my lord. I stood at the back and wept with great economy. Weddings are the one state occasion at which I never spot the conspiracy. I looked. There were only two people, being glad.`,
          replies: [
            { say: "You cried? You?", back: `The left eye only. A minister retains the use of the right. *The fan taps his knee, lightly.* Mine was in the rain. Her veil ran, and we were both quite blue. It is allowed to be a good day still, I find.` },
            { say: "No advice for a husband?", back: `When she says that nothing is the matter, my lord, cancel your afternoon. I once went on to a meeting of the Grain Board. I still know exactly what we decided about the barley.`, later: `I sent {who} a wedding gift, my lord: one blank decree, sealed. She has already used it. You are forbidden to read at table. I drafted the wording. I am sorry.` },
          ],
        },
      ],
      office: [
        {
          line: `{who} has an office, I hear, and a seal. May I say that it is a wise appointment? May I also say that somebody has already tried to bribe the doorkeeper? I know, because he came to me to ask what the going rate was.`,
          replies: [
            { say: "What did you tell him?", back: `That it had fallen sharply. Under the last government a doorkeeper could put three sons through school. Under yours he has had to accept a salary. He seemed resigned to it, and rather proud.` },
            { say: "Look after {who} for me", back: `Discreetly, my lord. I have placed a loyal man in the outer room, and a second to watch the first, and a pot plant. The plant is only a plant. It is for them to worry about.`, later: `{who} has found both of my men, my lord, and set them to stamping envelopes. The plant is still at large.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}, my lord. My inkstone cracked from side to side at the very moment. I had been halfway through a letter describing you to a rival as ‘much as usual’. I have had to add a postscript.`,
          replies: [
            { say: "What does it say now?", back: `‘Disregard the above. Consider moving.’ It is the kindest thing I have ever sent him. I put in the timetable of the southbound ferry.` },
            { say: "I’ll buy you an inkstone", back: `I beg that you will not, my lord. I have had it bound in silver, crack and all. It is the only thing I own that saw it happen.`, later: `The clerks touch my cracked inkstone for luck before their examinations, my lord. I told them that it was superstition. I also told them which end.` },
          ],
        },
      ],
      shadow: [
        {
          line: `You disposed of that business beyond our walls in person, I understand. I had a plan for it, my lord. It ran to nineteen steps and required a false beard. I read your report. It has one step. ‘Went there.’`,
          replies: [
            { say: "Yours sounds more fun", back: `It was exquisite. There was a boat in it. *He sighs, and then brightens.* I shall keep it by. Sooner or later someone will be wicked near a river.` },
            { say: "I was home by supper", back: `So I noticed. One has watched so many great men ride out in the morning, my lord. I should not like you to know how carefully I listen for that gate.`, later: `I have had the hinge of the great gate oiled, my lord, and then I had the oil taken off again. I found that I prefer to hear it.` },
          ],
        },
      ],
      ruling: [
        {
          line: `I read the record of your last audience, my lord. An admirable ruling. I took it to my youngest clerk with the names left out and asked what he would have done. He gave your answer. Then he asked if he was in trouble.`,
          replies: [
            { say: "Promote that boy", back: `I have given him a harder one. If he gets it wrong for the right reasons, I shall promote him. If he gets it right in order to please me, I shall send him to count turnips until it passes.`, later: `That young clerk, my lord. He told me that my question was badly put. He was as white as paper. I gave him the desk by the stove.` },
            { say: "You’d have ruled otherwise", back: `I should have ruled the same, and then arranged for the loser to discover a small inheritance. I did arrange it. An aunt. She never existed, poor lady, but she was extremely fond of him.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `I am told that {who} defeated you at {game}. My lord, I have issued a denial. I then issued a clarification. By this evening, I regret to say, everybody believed it.`,
          replies: [
            { say: "Stop helping me", back: `I hear you, my lord. I shall withdraw the commemorative medal as well.` },
            { say: "It’s true. I lost", back: `Said aloud! In a room with a door! *He looks at you with something like awe.* It took the Empire four hundred years not to manage that.` },
          ],
        },
        {
          line: `A thought upon your loss to {who}, my lord. If it was generosity, it was beautifully concealed. If it was not, I have some notes. They are in two envelopes, and you need only open the one.`,
          replies: [
            { say: "Give me the notes", back: `They consist of a single line. ‘Look at the board and not at the company.’ I have never succeeded in following it here myself.` },
            { say: "Burn them both", back: `Both, my lord? With your permission in writing? *He is already looking round for a candle.* You do spoil me.` },
          ],
        },
      ],
      won: [
        {
          line: `So you have overcome {who} at {game}. I laid out the whole match again from the servants’ accounts of it. There is a moment near the middle where, by every principle I know, my lord was lost.`,
          replies: [
            { say: "I was. I bluffed", back: `You coughed, my lord! The tea-boy mentioned a cough! I have been at it since midnight, and it was a cough. I could weep.` },
            { say: "The tea-boy misremembers", back: `He does nothing else so well. Then I need only reconstruct the tea-boy. I shall want a larger table.` },
          ],
        },
        {
          line: `I passed {who} on the stair, my lord, after that defeat you handed out. I offered my sympathies, and we compared scars like two old campaigners. You leave a very clean edge.`,
          replies: [
            { say: "Did you give advice?", back: `One loser to another: arrive late, sit with the light in his eyes, and praise his mother. You will be ready for it now. I am a wretched ally.` },
            { say: "And yet you still play me", back: `Naturally. What else should I do with my evenings, my lord? Win?` },
          ],
        },
      ],
    },
    views: {
      waner: `Lady Ye and I agree about everything except how it ought to end. I build a trap, my lord, and she asks what it will be wearing. She visited me on a certain date in the spring that I had mentioned to nobody. She brought cards, cheated until dawn, and never once said why she had come.`,
      qingcheng: `Lady Gu Qingcheng keeps accounts as other people keep faith. We sat up once over hers and mine, the Upper Court’s sins against the Empire’s. Towards morning the two halves of a page met in the middle. She passed me a handkerchief, and invoiced me for it.`,
      huaqian: `Lady Hua is the only colleague I have ever had who submits her reports in fewer words than the title. ‘Door. Dog. Done.’ I read it aloud to the clerks as an example of style. She once asked me what a metaphor was for, my lord. I began to explain, and by the end I was no longer certain.`,
      luchen: `I spent twelve years looking for the fault in young men whom fortune smiled upon. Lu Chen has no fortune at all. He falls over, he thanks the floor. I check him from time to time for ambition. There is only breakfast. If they had been like that, my lord, I should have been a very contented archivist.`,
      sutang: `I offered Miss Su Tang a position, once. She filled my cup and said, ‘You’ve got ink on your chin, Secretary Xie, and your man in the kitchen’s been fired since Tuesday.’ I have forty informants, my lord. I sit among them like a man with forty clocks who goes next door to ask the time.`,
      fengzhi: `Her Highness Feng Zhi refuses to have a plot in her city without a permit. I filled in the form for my own amusement, and it came back approved, stamped, and subject to a noise restriction after nine. She would have read my Ledger to the end, I think, and then queried the binding.`,
      linyue: `She brings a lamp to my study at dusk, and she sets it on the side away from the curtains. Nobody told her about the fire. I asked Miss Lin Yue at last, and she said that I look at lamps before I look at people. I had thought that my face was better trained.`,
      moqing: `Mo Qing and I play blind weiqi on Thursdays. He is blindfolded, I am honourable, and each of us steals a stone whenever the other sighs. Last week there were more stones on the board than we own. Neither of us remarked on it. A friendship at our age, my lord, is mostly a matter of not counting.`,
    },
  },
  pastime: {
    kind: "fish",
    title: "A Seat by the Pond",
    place: "The lotus pond, at dusk",
    start: [
      `There was once a minister who sat beside a river until a king found him there. I have found my king, my lord. It appears that I may now attend to the fish.`,
      `Two rods, two stools, and a flask of something regrettable. I have left word that I am in conference. The carp can keep a confidence.`,
      `I should warn you that I have never caught one. I come for the waiting. It is the only thing I was ever trained for.`,
    ],
    mid: [
      `Not yet. He is only reading it over.`,
      `A float is an honest official, my lord. It dips, or it does not.`,
      `If you pull at a rumour, you frighten the fact. Patience.`,
      `When it goes under, do not deliberate. I have lost whole provinces to deliberation.`,
      `That was a dragonfly. I nearly saluted it.`,
    ],
    splendid: [
      `Three casts, my lord, and you were on your feet with the float scarcely wet! I have served under generals who needed a memorandum. I shall carry the basket. I insist upon the basket.`,
      `Look at him. The size of a tax inspector, and with the same expression. *He addresses the fish gravely.* You were beaten by the best, sir. I find that it helps to know.`,
      `Not one of them had time to change his mind. I have been keeping a tally of perfect evenings, my lord. It is a short document. I shall go in and lengthen it.`,
    ],
    fair: [
      `Something for the pan, and something for the story. The one that left us was considerably larger. By the time I have told the clerks, it will have been wearing a crown.`,
      `One slipped the hook. I do not blame you, my lord, I moved my stool. It creaked. I shall have the stool questioned.`,
      `A respectable catch. My father used to say so of anything with a head and a tail. He said it of my first essay.`,
    ],
    poor: [
      `Nothing whatever. The Annals of Ash say: he who comes home with an empty basket has at least not been overcharged. I have an arrangement with the fishmonger. We need tell nobody.`,
      `The carp have dined, my lord, and at our expense. *He bows to the water.* I know that technique. One lets the fool pay for the worm. Shall we call it a loan to the pond?`,
    ],
    talks: [
      {
        id: "xiewuyou_p_glasses",
        line: `I shall tell you something, my lord, and then I shall deny it. *From his sleeve comes a pair of spectacles, held as one holds an arrest warrant.* The characters have been getting smaller. I had two printers dismissed before I grasped that it was not a conspiracy.`,
        replies: [
          { say: "Put them on. Let me see", back: `*He does, with extreme reluctance, and turns to you.* Good heavens. You have a scar there, by the brow. How long has... My lord, I have been composing flattery about your face for years, and I seem to have been guessing.`, later: `I wore the spectacles before the clerks, my lord. I had a remark ready for anyone who smiled. Nobody smiled. The next morning three of them had come in with their own.` },
          { say: "They’ll make you look wise", back: `I have gone to considerable trouble to look dangerous. Wise men are asked for advice about their neighbours’ hedges. *But he has put them on, and he is reading the label on the flask.* Ah. So that is what I have been drinking.` },
        ],
      },
      {
        id: "xiewuyou_p_boy",
        line: `There is a boy who comes to the archive when it rains. Nine or so. He reads beneath the long table, my lord, though we have chairs. I am told that I ought to stop it. I have had the table raised by two inches.`,
        replies: [
          { say: "What does he read?", back: `Campaigns. With his finger. He makes the horses’ noises under his breath. *He watches the float for some time, though it has not moved.* I had forgotten that horses did that. One simply sits above, my lord, and turns one’s own pages very quietly.`, later: `The boy beneath my table has asked if I am the man who knows about generals. I said that I had known one, of about his size. I lent him a book with maps.` },
          { say: "Does he know you’re there?", back: `Yesterday a hand came up over the edge of the desk and left me a dumpling. On my best blotter. Then it withdrew. I have received tribute from four provinces, my lord. I did not know where to look.` },
        ],
      },
      {
        id: "xiewuyou_p_grudge",
        line: `I have been going through my list of enemies, my lord. One should, every year. There is a magistrate on it called Pu, and for the life of me I cannot recollect what he did. It is underlined twice. I must have been furious.`,
        replies: [
          { say: "Strike him off, then", back: `Without a trial? *He contemplates the idea as another man might contemplate a cold bath.* I did rather enjoy hating him. He was reliable. But it does seem hard on the fellow. Very well. Magistrate Pu, you are at liberty. Mind how you go.`, later: `I remembered what Magistrate Pu did, my lord. He sneezed during my address to the throne. I have let the pardon stand. It was a very long address.` },
          { say: "Write and ask him", back: `‘Dear Sir, kindly inform me why I have been ruining you.’ My lord, it’s the most sinister letter that anyone has ever proposed to me. I couldn’t possibly. He would never sleep again. I’ll send him a ham.` },
        ],
      },
    ],
  },
};
