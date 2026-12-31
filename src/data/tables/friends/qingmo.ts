// Qing Mo, chronicler of the Upper Realm, at her own table: little shogi, and old star charts by lamplight.
import type { FriendWords } from "./types";

export const FRIEND_QINGMO: FriendWords = {
  id: "qingmo",
  game: "shogi",
  pick: "Shogi. I have annotated nine thousand games, Sect Master, and played six. Do be kind to the theory.",
  plays: {
    pitch: {
      in: ["In. I shall describe it as ‘effortless’, and leave out your tongue between your teeth.", "Two. The record is briefly speechless.", "It entered at an angle. So do most facts."],
      inHers: ["In. Primary sources confirm it.", "Two for the scholar. Kindly look less astonished.", "Six hundred years at a desk, and the arm still knows what it is for."],
      ear: ["The ear. I should have required two witnesses. I had one, and she was gaping.", "Three points. This will go in the main text.", "Through the handle. I had already written ‘missed’. Pass me the knife."],
      earHers: ["Three. See also: insufferable, vol. iv, whole of.", "The ear, by a finger’s breadth. I meant it. Do not consult anybody.", "*She regards the vase with cool surprise.* The record will show that I nodded."],
      miss: ["An omission. I note where it ought to have been.", "On the carpet. Later historians will blame the vase.", "Wide, by what I am going to call an inch, because I like you."],
      missHers: ["I appear to have illustrated a common error.", "That was a draft.", "Missed. I had ink on my thumb, and I have it still, and there is now some on the arrow."],
      plan: ["The vase is moved after every throw. Those who forget it are doomed to repeat it, on the floor.", "Two for the mouth, three for an ear. Work out the odds, then notice that you have already decided.", "When I am losing I try the ears. When I am winning, likewise. I am not a cautious woman. It has been misreported."],
    },
    shogi: {
      check: ["Check. My king would like to see that in writing.", "I am in check. Curious. The literature is against it.", "He is attacked. He has moved. Let us say no more of either."],
      checkHers: ["Check. I should have put it in a footnote, but you never read them.", "Your king is cited. He may wish to reply."],
      take: ["You have taken my best argument. It will be used against me, no doubt, and out of context.", "Removed, and entered under your name. I am accustomed to that.", "Yes. I saw it the instant I let go. The word for it is ‘proof-reading’."],
      takeHers: ["Taken. He will appear in the next edition on the opposite side.", "I am borrowing him. I return things. I return them annotated."],
      plan: ["What you capture may be set down again upon any empty square. It is the only board on which history gives anything back.", "Look for the piece doing two duties. Take away one of them, and see which it abandons.", "You are watching your own plan. I should be watching mine. It is longer, and it has you in it."],
    },
  },
  claims: {
    day: [
      {
        line: "I have won, and I am owed a correction. There is a milestone on the south road that says ‘Nine li’. It is ten. You will hold the lantern, and I shall do the carving.",
        pay: ["Is this lawful?", "I’ll bring the lantern"],
        back: "It is accurate, and that has always been my defence. *She is already looking for her small knife.* Four hundred years of carters have arrived late there, and blamed the mule. Bring something to eat. It is ten li.",
      },
      {
        line: "The loser reads aloud, and I correct him. This is the shopping list of a concubine of the Third Dynasty. It is the finest thing I own. Do justice to the fish.",
        pay: ["“Four carp, not old”", "Is there a plot?"],
        back: "There is. She crosses out the wine, and by the last line it has been written in again, larger. *Her chin is on her hand.* Nobody knows her name. I know that she had a bad week, and won.",
      },
    ],
    night: [
      {
        line: "I win. The usual authorities recommend modesty. I have disagreed with them on other points. *She turns up a painting of herself, and lays her brush across the corner of it, like a bookmark.* Your comments, Sect Master. In full.",
        pay: ["It omits your freckle", "Speechless"],
        back: "Then the source is defective, and you had better go back to the original. *She moves the lamp a hand’s breadth, for scholarship.* Take notes. No, not on paper. I have had enough of paper.",
      },
      {
        line: "My prize is a private entry. There will be one copy, and you will be holding it. *It is her own likeness, with the hair coming down.* The date is tonight’s. The rest of the page is blank, deliberately.",
        pay: ["Who took your hair down?", "What goes on the page?"],
        back: "I had supposed that you might. It is a matter of one pin, and I have looked it up, and there is no precedent whatever. Proceed. I shall try not to correct your technique.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "qingmo_g_postscript",
        about: ["xinglan"],
        when: { arc: "b_letter_from_next_spring" },
        line: "Xing Lan’s last letter was one page. The postscript was eleven. It had a postscript of its own. I numbered them, for reference, and the only line that signified was the very last. ‘Is your stove lit?’",
        replies: [
          { say: "And was it?", back: "It had been out since noon. I lit it, in order to answer truthfully. I then found that I was sitting in front of it with my shoes off and somebody’s letter on my knee.", later: "Xing Lan now ends every letter by asking after the stove. I have begun to let it go out on purpose. Do not tell her so. She would be unbearable about it." },
          { say: "What did you write back?", back: "‘Yes.’ And then, I regret to say, a postscript. It was about the weather. It ran to four sides, and only the first concerned the weather." },
        ],
      },
      {
        id: "qingmo_g_kettle",
        about: ["yanming"],
        line: "Yan Ming has made me a kettle. It arrived without a word. It is a handsome kettle, and it whistles between two notes, on neither. I have written to inform her. She has replied that the kettle is in tune, and I am not.",
        replies: [
          { say: "Send it back.", back: "I have carried it as far as the door, twice. It boils in half the time. One is not obliged to respect a thing in order to be unable to do without it. I refer to the kettle.", later: "Yan Ming came to retune the kettle, and struck it once with a spoon. It is now flat in a different way. She stayed for three cups, to make sure." },
          { say: "I’d like to hear it.", back: "You will. They hear it at the gatehouse. Two sentries have set words to it. I have a copy, and the metre is better than one would expect." },
        ],
      },
      {
        id: "qingmo_g_witness",
        about: ["shuyao"],
        line: "Shu Yao came to my desk with a lantern under her arm. She said there was a gentleman in it who wished to dispute my ninth footnote. He had been present, he said. I had not.",
        replies: [
          { say: "Was he right?", back: "On every point, including the hat. I have struck out the footnote and put in his. It is signed ‘a ferryman’. He asked that his name be left out, because of his wife.", later: "The ferryman has been back. He has found something in chapter two. Shu Yao says that they are forming a queue, and could I spare a bench?" },
          { say: "How does one argue with a lamp?", back: "Politely. He flared at ‘allegedly’. I have used the word all my working life, and it had never before been answered by the person concerned." },
        ],
      },
      {
        id: "qingmo_g_wager",
        about: ["moqing"],
        line: "Mo Qing and I keep a small book. He enters what was meant to happen, and I enter what did. Whoever is further from the mark pays for the tea. Since you arrived he has not once been let off paying.",
        replies: [
          { say: "Poor man.", back: "Do not waste it on him. He has begun to order the expensive leaf. I asked if he minded. He said that he had never been so happy to be a bad prophet, and might he have a biscuit?", later: "Mo Qing had one right. ‘She will knock over the ink.’ I maintain that he moved the table. I have paid for the tea, under protest, with a citation." },
          { say: "What was the best one?", back: "‘The seventh of the month: a great sorrow.’ I have the seventh here. You dropped a pie. I looked into it carefully, and I believe that was all it was." },
        ],
      },
      {
        id: "qingmo_g_memoirs",
        about: ["sutang"],
        when: { flag: ["echoes_released"] },
        line: "Several former heroes have sent the Press their memoirs. There is hardly a battle in them. One is entirely about beans. Su Tang reads them to the typesetters, with voices, and the last chapter of the beans had to be read twice.",
        replies: [
          { say: "Will you print the beans?", back: "On good paper. He was promised a throne at fifteen, and he has given three pages to the first morning when nothing whatever was expected of him. It is unscholarly, and I have not altered a word.", later: "The bean book has sold out. Su Tang has planted some, on the strength of chapter four. A reader has written in to dispute the depth." },
          { say: "Do they mention me?", back: "Twice. ‘A tall man, who let me go.’ And in the beans, ‘Somebody ought to thank him.’ Su Tang did that one in her own voice." },
        ],
      },
      {
        id: "qingmo_g_bottle",
        night: true,
        about: ["qingcheng"],
        line: "Gu Qingcheng has sent another bottle. There is a card tied to it. ‘To be shared with whoever can get you away from that desk.’ She has underlined ‘whoever’. I consider it leading the witness.",
        replies: [
          { say: "Put the brush down, then.", back: "I have. The record will show the hour. *She pats her hair, finds nothing, and frowns.* At least I believe I put it down. You had better come and look. It may take you some time.", later: "Gu Qingcheng asks what I thought of the wine. I was obliged to tell her that I could not say. It appears that we never opened it." },
          { say: "Am I a leading witness?", back: "You are a hostile one. You have sat there for an hour looking at my wrists, and I have written the word ‘wrist’ in a treaty. Two nations will have to sign it." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "{realm} is yours. I have opened a new volume. The custom is to begin with the victor’s portrait. I have begun with the price of bread there on the morning you came, and again a week later. It went down.",
          replies: [
            { say: "No portrait at all?", back: "At the back, with the maps. You are shown helping to right a cart. The engraver asked if I was sure. I told him that I had seen a dozen conquerors on horseback and could not tell you one from another." },
            { say: "By how much?", back: "A copper in five. It will not be sung about. But somebody’s grandmother wrote it on a wall, with the date, and in my profession that is a triumphal arch." },
          ],
        },
      ],
      arrival: [
        {
          line: "{who} is with us now. I am told that I stared. I was checking a likeness. Strictly speaking, I had written four lines on the subject already, and three of them will have to come out.",
          replies: [
            { say: "What stays in?", back: "‘Arrived in the rain.’ It was not raining. But that is how {who} looked at the lit windows, and I have decided to let it stand." },
            { say: "Do introduce yourself first.", back: "I did. I said, ‘How do you spell it?’ I have since been told that there is usually something before that." },
          ],
        },
      ],
      wedding: [
        {
          line: "I have entered your marriage to {who}. The form allows one line. I have used nine and the whole of the margin, and I spilt something on it. The record suggests that it was tea.",
          replies: [
            { say: "Was it tea?", back: "No. She laughed in the middle of the vow, Sect Master, because you had got her name right and your own wrong. I had been doing perfectly well until then." },
            { say: "What does the margin say?", back: "That she had a grass stain on the hem, and nobody told her, because she looked so happy. I wanted it kept. In a thousand years they will have the silk, and not know about the grass." },
          ],
        },
      ],
      office: [
        {
          line: "{who} has taken an office. I have looked up the previous holders. I shall not say how they ended. I have sent a cushion. In every case, so far as I can tell, it began with the chair.",
          replies: [
            { say: "The chair?", back: "Hard chairs make harsh minutes. I have traced two famines to a bench. {who} thinks that I am being amusing. I have attached the figures." },
            { say: "How will it go this time?", back: "Better. I asked {who} what the first act would be, and was told, ‘Find out who does the sweeping.’ I went away and wrote that down twice." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. The ink stood up in the well, Sect Master. In a point, like a cat’s ear. I had a visiting scholar with me, and he asked if it was usual. I said that it depended on you.",
          replies: [
            { say: "Did you write it down?", back: "I drew it. My sister used to do faces in the margin, when a thing was too good for prose. It is a poor likeness of an inkwell, and I am told it looks delighted." },
            { say: "And the scholar?", back: "He has cancelled his lecture. It was on why no such thing had occurred since the Second Dynasty. He took it well, and he would like you to sign the title page." },
          ],
        },
      ],
      shadow: [
        {
          line: "I have written up the business of the other night. My first draft read, ‘He was in no danger.’ I crossed it out. It was the only sentence there that I had written for my own sake.",
          replies: [
            { say: "What does it say now?", back: "‘He came back.’ I looked for something better. I had until morning, as it happened, and I was sitting by the gate." },
            { say: "I was in no danger.", back: "Disputed. You have a cut sleeve. I noticed it before I noticed the moon. It has been a good source of light for many centuries, and you may tell it so." },
          ],
        },
      ],
      ruling: [
        {
          line: "Your judgement is copied out. I found one word that might be read two ways. I looked at it for an hour. Then I saw which way each party would read it, and why you had left it there.",
          replies: [
            { say: "You found it, then.", back: "It took the finest editor in the Upper Realm an hour. The parties found it in a moment, and shook hands on it. I am either impressed or insulted. I have put both." },
            { say: "It was a slip.", back: "*A long, cool look.* Then I shall protect you from posterity, and say nothing. It is the most elegant slip that I have ever preserved." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "You were beaten by {who} at {game}. I had it from three people. The accounts agree upon the result, and on nothing else. In one of them you wept.",
          replies: [
            { say: "I never wept.", back: "I assumed not. That version also has a tiger in it. I am keeping it for the tiger." },
            { say: "Correct the record.", back: "I may only correct what is false. I can, however, put it in very small type." },
          ],
        },
        {
          line: "{who} has asked me, very casually, whether results at {game} go into the Annals. I said that they do not. There was such a silence that I have made an exception.",
          replies: [
            { say: "You’re on whose side?", back: "The archive’s. It has forty thousand pages of treaties, and could do with a little light relief." },
            { say: "Then enter a rematch.", back: "In pencil. I have learnt that much about you both." },
          ],
        },
      ],
      won: [
        {
          line: "I understand that you defeated {who} at {game}. I have entered it between an eclipse and a rise in the price of salt. It holds its own.",
          replies: [
            { say: "Closer to the eclipse?", back: "The salt. People will still be talking about the salt." },
            { say: "Did you doubt me?", back: "I am a historian. I doubted you until it was over. Then I said that it had been inevitable." },
          ],
        },
        {
          line: "{who} tells me that the {game} was ‘practically a draw’. I have been six hundred years in this profession. Every lost war I ever wrote up was practically a draw.",
          replies: [
            { say: "It was fairly close.", back: "Then I shall put ‘hard fought’. It costs me nothing, and it will be cut out and kept in a drawer." },
            { say: "What will you write?", back: "The score. It is the cruellest thing that I am able to do, and I need not even dip the brush twice." },
          ],
        },
      ],
    },
    views: {
      xinglan: "She writes as other people fall down stairs. I corrected her for three centuries and supposed that I was improving her. I went back to the early letters last winter. I had been answering faster every year. I made a table of the dates, in good faith, and then I had to sit down.",
      yanming: "She burns, she bellows, and she has never dated a thing in her life. I asked how old one hammer was. ‘Older than my temper,’ she told me, and that gives two possible centuries. I have used her as a source four times. She was right each time, and gave no reference.",
      shuyao: "I dealt in the names of the dead for a living. She would hand me one across the desk, and wait until I had said it aloud. I found that tiresome, for about a year. I say them all aloud now. I have caught the junior scribes doing it.",
      qingcheng: "We robbed the same archive for years, from opposite ends, and were too well bred to mention it. She steals figures as I steal adjectives. When she finally walked out with the ledgers under her skirts, I held the door, and complimented her on the drape.",
      yaoling: "She asked me why I press flowers. I said, to preserve them. She was quite kind about it. Then she took me outside and showed me the same flower, doing something else. I have since had to add a chapter, and it will not stay finished.",
      moqing: "He was a dreadful influence upon my youth, and I was four hundred at the time. He taught me that one may know a thing is written, and still put on one’s hat and go to see. He owes me for a great deal of tea. I have never sent the bill.",
      huaqing: "I wrote her reign for her. She read each volume and returned it with no remarks. I took that for displeasure, for two hundred years. Her secretary has since told me that she kept volume six under her pillow. It is the one in which nothing is conquered.",
      luchen: "He has asked how he will look in the Annals. He wished to know if he was tall. I have measured him, and entered the figure, with ‘still growing’. It is not strictly true. But he stood so very straight against the shelf.",
    },
  },
  pastime: {
    kind: "study",
    title: "The Star Charts",
    place: "The map room, by lamplight",
    start: [
      "This chart is older than the sky it shows. My brush will trace the figure once. Kindly remember it. Nobody else has.",
      "I am mending the star atlas, and need a second pair of eyes. Yours will serve. I have grown used to them.",
      "Six stars, in order, and then the ink fades. It was drawn by a man who did not trust his students.",
    ],
    mid: ["Not that one. It only looks important.", "The order matters. It usually does.", "You hesitated there. So did the copyist.", "Correct. I shall try not to make a noise.", "Keep your cuff off Heaven, if you please."],
    splendid: [
      "Every star, in order, at one showing. I have had assistants with diplomas who could not do that with the chart still in front of them. I shall be sharpening things at them tomorrow.",
      "Perfect. *She inks the last line herself, slowly.* That figure had been lost since the Fourth Dynasty. It seems to be a duck. Let us be discreet about it for a day or two.",
      "Strictly speaking, I had expected to help. I sat here with my finger ready, and had nothing whatever to point at. It was most agreeable.",
    ],
    fair: [
      "One star out of place. I have marked it lightly. Entire religions have rested upon less, and they were very comfortable.",
      "You had the shape, and lost the order. It is the commonest fault in historians. I have three colleagues with chairs for it.",
      "Good, until the turn. Then you began to guess. I could tell. You looked so confident.",
    ],
    poor: [
      "You have invented a constellation, Sect Master. I make it a boot, falling down some stairs. I am tempted to put it in. Heaven could do with the company.",
      "None of those were stars. One was my thumbprint, and one is jam. *She is biting the inside of her cheek.* Shall we call it a survey of the paper?",
    ],
    talks: [
      {
        id: "qingmo_p_sister",
        line: "There is a hand in the margins of this atlas that I know. Qing Yan had it out of the library when she was a student. She has given the Great Bear a hat. I ought to scrape it off. I have been ‘about to’ for a fortnight.",
        replies: [
          { say: "Leave the hat.", back: "The next edition will want a note, then. ‘The hat is contemporary, and by a reliable authority.’ *She turns the lamp a little, to see it better.* She has done the shading. She never shaded anything for her tutors.", later: "The atlas is at the press. The printer queried the hat. I sent back one word, and I am told that he has framed it." },
          { say: "Did she never get caught?", back: "She did. I was twelve, and I reported her for it. She copied out the rules of the library forty times. I found them last month, inside the binding. She had drawn her little sister on every sheet, with enormous eyebrows." },
        ],
      },
      {
        id: "qingmo_p_village",
        line: "The Press has a manuscript from a village called Lower Pan. It is their own history, by all of them. Four hundred pages, and three hundred are about a well. Two families are not speaking. My reader has asked to be moved to something calmer, with a war in it.",
        replies: [
          { say: "Whose well is it?", back: "That is volume two. I ordered it at once, by the fast rider, and paid for him out of my own purse. I have not wanted so badly to know how a thing ends since I was a child.", later: "Volume two of Lower Pan has come. It was the grandmother’s well. She had told nobody, to see how they would behave. I read it standing, with my coat on." },
          { say: "Cut it to a chapter.", back: "I was tempted. Then I came on this: ‘In that year nothing happened, and we were glad.’ Six hundred years of Annals, and there is not a sentence in them that I would exchange for it." },
        ],
      },
      {
        id: "qingmo_p_ink",
        line: "I have run out of star-dust. There is a merchant in the lower city who can get it, for a price that I should describe as fictional. I could use lampblack. It would only write things down. It would not make them so.",
        replies: [
          { say: "Would that be so bad?", back: "I tried a page of it last night. I wrote, ‘The heron stood upon one leg.’ And it was not made to. It simply had. I went to bed absurdly pleased with a bird.", later: "I have sold the last grain of star-dust to the merchant. He was not expecting that. It has bought four hundred reams, and a lamp that does not smoke." },
          { say: "I’ll buy you star-dust.", back: "I know you would. *She rubs a silver thumbnail, which does not come clean.* I should rather have the lampblack, and be contradicted. It is a new sensation. I find that I look forward to the post." },
          { say: "Haggle with him.", back: "I did. I quoted him the price from the reign of Emperor Jing, with the reference. He asked if I would like to be served by Emperor Jing. I thought it rather good." },
        ],
      },
    ],
  },
};
