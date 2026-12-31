import type { TableWords } from "./types";

/** Light tables (pitch-pot, a few exchanges): Xiu Yin, Gu Wen, Qin Shuang, Ying Xue, Yan Feiyan, Dugu Xue, Yan Ming, Tie Shan. */
export const LIGHT_C: TableWords[] = [
  /* ============================================================ Xiu Yin */
  {
    id: "xiuyin",
    pick: { pitch: "Pitch-pot. Mm. It’s only an arc and a very small target. I’ve prepared. I mean, I’m ready." },
    greet: {
      first: "You asked if I’d like to play. I said yes before I counted to three. So… mm. I’m here. I’ve never played with someone who might talk back.",
      day: [
        "You’re four minutes later than usual. That isn’t a complaint. I only noticed because I was listening for the third stair.",
        "I straightened the cups while I waited. Then the cushions. Then I moved one back, so it wouldn’t look as if I’d been waiting.",
        "Yao Ling says I should open with a pleasantry. Your collar is… symmetrical. Mm. Sit down, please.",
      ],
      night: ["Everyone’s asleep. I checked twice. I put the good lamp on my side, so you’d have to sit on it with me. That’s the whole plan."],
      soon: ["Again? Already? Good. I hadn’t put anything away. I told myself that was laziness. It was a forecast."],
      missed: ["Mm. You were gone long enough that I played your side as well. You lost, but you were very gracious about it."],
      afterWin: ["You won last time. I redrew the whole match in my notebook. Your fourth throw makes no sense. I’ve looked at it for hours."],
      afterLoss: ["You lost last time. I was going to say something kind. I practised it. Then I got it wrong and told the teapot instead."],
    },
    checkIn: {
      ask: ["How was your day? You can answer slowly. I’m good at slow. Mm. I’d rather have the true one than the short one."],
      moods: {
        good: {
          say: "A good one, actually",
          back: "Good. *She writes it down.* I keep a small column for you. It’s nearly all question marks. That’s the third tick, and I like how it looks.",
          later: "Last time was a tick in the good column. I left room beside it. In case you were planning another.",
        },
        tired: {
          say: "I’m worn thin",
          back: "Then don’t talk. Nobody ever tells people they may stop. *She pushes the tea into your hands.* I’ll be quiet with you. I’m excellent at it.",
          later: "You were worn thin when you left. Did you sleep? Your shoulders are lower. I measured by the window frame.",
        },
        rough: {
          say: "Bad. I’d rather not say",
          back: "Mm. I had three years I’d rather not say. *She moves her cushion until your sleeves touch.* You don’t have to explain a thing for me to sit next to it.",
          later: "You had a bad day and didn’t say why. You still needn’t. I only kept the seat beside me clear.",
        },
      },
    },
    quips: {
      yours: ["Oh. That was… clean.", "Mm. I’d have done that. In an hour.", "Do that again. For the notes."],
      hers: ["I drew that one last night.", "It worked. It actually worked.", "Don’t look so surprised. I’m trying not to."],
      think: ["One, two, three. Mm. No. Again.", "You hum when you’re thinking. B flat.", "Please don’t watch my ears."],
      ahead: ["I’m winning. I don’t know where to put my face."],
      behind: ["This is fine. Failure is only data. Rude data."],
      night: ["You’re sitting inside my margin. Stay.", "I’ve lost count. You did that."],
    },
    lost: [
      "You win. Mm. I had a plan with seven steps, and you walked round it like a puddle.",
      "Lost. I’m not upset. I’m only going to think about it until dawn.",
    ],
    won: [
      "I won. Is there something one says? Teacher used to say “again”. Mm. Again?",
      "Oh. That’s mine. I’d like to run round the room, but I’ll sit here and be very pleased instead.",
    ],
    draw: ["Even. A closed figure. I find that… restful. Don’t tell anyone I’d rather have won."],
    talks: [
      {
        id: "xiuyin_noodles",
        line: "In the Mist Pavilion I ate the same noodles at the same hour for three years. Now the Spirit Kitchen asks me what I want, every day. It’s terrifying. What do people want?",
        replies: [
          { say: "Try one new thing a week", back: "One a week. That’s a curriculum. *She brightens.* I can do a curriculum. Mm. If it’s aubergine I’m stopping.", later: "New dish of the week was pickled radish. It fought me. I’ve given it seven out of ten and an apology." },
          { say: "I’ll order for us both", back: "Then I’d only have to choose to sit with you. That one’s easy. I’ve been choosing it for a while." },
          { say: "Same noodles. They were good noodles", back: "They were! Nobody asks. Everyone hears three years and looks sad. The broth was excellent." },
        ],
      },
      {
        id: "xiuyin_paving",
        line: "I have a confession. The fourth paving stone outside the Scripture Tower was crooked. I moved it. At night. Then the fifth looked wrong. I’ve done… mm. I’ve done the whole path.",
        replies: [
          { say: "That was you? I love that path", back: "You noticed? *Her ears go pink.* Nobody’s supposed to notice. That’s how you know a thing is straight. You noticed." },
          { say: "I’ll go and kick one loose", back: "Please don’t. I’d hear it. I’d be lying in bed and I’d hear it, {name}. Which one? You wouldn’t. Which one?", later: "The ninth stone was turned a finger to the left. I know what your boots look like. I’ve left it. It’s yours." },
        ],
      },
      {
        id: "xiuyin_toast",
        line: "They want me to give a toast at the next feast. A toast. Standing up. I’d rather redraw the mountain. How do you do it, all those faces turned at you like lamps?",
        replies: [
          { say: "I pick one face and talk to it", back: "One face. Mm. Then I know which. You’d have to sit where I can see you, and not smile, or I’ll drop the cup.", later: "I gave the toast. Nine words. I looked at your chair the whole time, even when you’d gone for more wine." },
          { say: "Play it on the flute instead", back: "Is that allowed? *She sits up.* A toast in four bars. Nobody could ask me to repeat it louder. That’s brilliant. That’s cowardly. It’s both." },
          { say: "Badly, mostly. Nobody minds", back: "You don’t do it badly. But it’s kind of you to lie so quickly. You didn’t even count to one." },
        ],
      },
      {
        id: "xiuyin_eleven",
        night: true,
        line: "The first time, that knot at my waist took you thirty breaths. Last time, eleven. I wasn’t timing you on purpose. Mm. I was. I’m interested in where the curve goes.",
        replies: [
          { say: "Tonight I’ll take a hundred", back: "A hundred? *She forgets to breathe for four of them.* That’s… not efficient at all. That’s cruel. Start counting. Out loud, please.", later: "You reached a hundred and six. I wrote the number down and then hid the notebook from myself." },
          { say: "Tie it harder, then", back: "I already did. There’s a second knot under the first. I designed it at supper. I couldn’t hear a word anyone said to me." },
        ],
      },
    ],
    asks: [
      {
        id: "xiuyin_ask_pantry",
        title: "The first ward you broke",
        text: "The pantry. I was five. Grandmother kept candied lotus root on the top shelf behind a little ward, only a door-ward, and I sat in front of it with a bowl of flour, blowing, until I could see the lines. Then I rubbed one out with my sleeve. I ate the entire jar. Teacher found me asleep on the floor, stuck to it. He wasn’t cross at all. *She smiles at her hands.* He asked which line I’d chosen. I showed him. He went and built a harder one, and put more lotus root behind it.",
      },
      {
        id: "xiuyin_ask_mist",
        title: "Why the Pavilion is misty",
        text: "Everyone in the Bamboo Sanctuary says the mist is holy. Pilgrims weep in it. Mm. Teacher showed me the oldest plan once. Under the Pavilion there’s a kitchen ward, for steam. To take it out of the room, so the ceiling wouldn’t drip. The founder drew one line backwards. *She leans in, delighted.* So it’s been putting steam in for eight hundred years. It’s soup. People have found enlightenment in it, so we decided never to say. You’re the first person I’ve told. Please don’t fix it.",
      },
      {
        id: "xiuyin_ask_school",
        title: "Something you want",
        text: "A room. Not a big one. With low desks, and a window that opens, and children who don’t talk much. They bring them to the Tower sometimes, and the mothers say “she’s shy” as if it were a fever. I’d have one rule. Nobody has to speak on the first day. Or the tenth. You could draw your answer, or play it, or push it across the desk and run. *She folds her sleeve very small.* I’d have liked that room. So I thought, well. Somebody will have to be old enough to open it.",
      },
      {
        id: "xiuyin_ask_rehearsed",
        night: true,
        title: "What you rehearsed for me",
        text: "You’ll laugh. All right. I wrote out how to ask you to stay the night. Properly, with headings. I practised on the bamboo outside my window for nine evenings. It had an opening, and a middle, and a very dignified close. Then you sat down beside me, and took your boots off, and your ankle touched mine. I forgot every word I own. *Her fingers find the inside of your wrist.* I still have the page. I’d like to go through it with you. Heading by heading. The third one needs a demonstration.",
      },
    ],
    hers: [
      {
        id: "xiuyin_her_quiet",
        line: "I won, so I may ask. Mm. When it’s quiet, really quiet, what do you hear first? I’ve wondered. Everybody hears something.",
        replies: [
          { say: "My own list of worries", back: "In what order? No. Don’t tell me now. Write them down and I’ll arrange them. They’re smaller in a row. Mine were.", later: "I thought about your list of worries. Put the largest in the middle. It has less room to walk about." },
          { say: "Lately? A flute", back: "That’s… I practise with the window shut. *A long pause.* I practised with the window shut. I’ll leave it open. If you’re listening anyway." },
          { say: "Nothing. It’s why I like it", back: "Then we like it for the same reason. I’ve never met another one. Shall we have some? Now? Until the tea goes cold." },
        ],
      },
      {
        id: "xiuyin_her_wrong",
        line: "What’s the last thing you were wrong about? I collect them. Other people’s. It makes me feel… mm. Less like a crooked line in a straight room.",
        replies: [
          { say: "I thought you’d never talk to me", back: "So did I. We were both wrong about the same thing on the same day. That’s my favourite one so far. I’m putting it on the first page.", later: "I wrote us both down on the first page. Two wrong people. It’s the neatest entry in the book." },
          { say: "I’m rarely wrong", back: "*She turns a page.* The soup. Two days ago. You said it wasn’t hot. You wept." },
        ],
      },
    ],
    peek: {
      offer: [
        "You won properly. So... mm. I’ve something to put on. I’ve three, and I tested the hooks on all of them. Tell me which. I’ll go in there, and you’re to look at the ceiling until I say.",
        "I’ve calculated your odds. One in three, and all three are good. That’s not vanity. I checked with the mirror. Say which I’m to wear, before I get sensible.",
      ],
      after: [
        "You’ve gone very quiet. I know what kinds of quiet there are, {name}. I like that one. Keep it a little longer.",
        "That’s the one I hoped you’d ask for. I may have put it on top of the pile. For balance. *Her ears are scarlet.* Purely for balance.",
      ],
      hints: ["The one I tested most", "Least material, by area", "What the drafting robe is hiding", "An experiment", "The one I can’t find a flaw in", "Unknown variable. Please wait"],
    },
  },

  /* ============================================================ Gu Wen */
  {
    id: "guwen",
    pick: { pitch: "Hm. Good for the wrist, the eye and the temper. I prescribe it to elders. They all miss." },
    greet: {
      first: "Hm. A game. My folio says you haven’t sat down for pleasure since I started keeping count. Sit. No, properly, with your back against something. Consider this an examination.",
      day: [
        "You walked in favouring the left knee. We’ll play first. Then I’ll be unbearable about the knee.",
        "I have one hour before somebody’s child swallows something. There’s always a child, Patient. Quick, sit.",
        "I brought tea. I’m told it’s a threat. Drink it anyway; I put honey in it, and I shall deny that to the juniors.",
      ],
      soon: ["Back already? Hm. Either you enjoy my company or you’re hiding from a petition. I’ll treat both the same way. Sit."],
      missed: ["Days, Patient. Your chair had a cat in it. It had better posture than you and it finished its tonic."],
      afterWin: ["You beat me last time. I’ve since checked my own eyesight. It’s excellent. I was hoping for an excuse."],
      afterLoss: ["You lost last time and took it well. I noted it down. Bad losers get gout. I have no proof, but I say it often."],
    },
    checkIn: {
      ask: ["Before we start: how are you? Not “fine”. I’ve buried two men who were fine."],
      moods: {
        good: {
          say: "Honestly? Rather well",
          back: "Hm. *He takes your wrist, frowns, and lets go.* It agrees with you. How irritating. I had a whole tonic ready. I’ll have to give it to an elder.",
          later: "You were well when I last saw you. I wrote the date down. In my trade one keeps the rare ones.",
        },
        tired: {
          say: "Tired to the bone",
          back: "I know. I heard it in your feet. One round, sitting down, and then you lie on that couch and I read you my notes on foot rot. Nobody’s ever lasted a page.",
          later: "Foot rot, page one, line four. That’s how far you got. A new record for speed. Did it hold until morning?",
        },
        rough: {
          say: "It was an ugly day",
          back: "Hm. Then I’ll put the folio away. *He pours two cups, and it’s the bad wine, not the tea.* I’m off duty. Tell it to me as a man, or don’t, and drink.",
          later: "You had an ugly day last time. I don’t treat those. I only ask afterwards. So: I’m asking.",
        },
      },
    },
    quips: {
      yours: ["Hm. Steady hand. I take the credit.", "Do that at my operating table and I’ll hire you.", "Smug pulse. I can see it from here."],
      hers: ["Thirty years of stitching small children who wriggle.", "Hm. The patient will not recover.", "That was luck. Write that I said skill."],
      think: ["Don’t hold your breath. It’s bad for you.", "You blink twice before you do something foolish.", "Hm. Second opinion. Mine again."],
      ahead: ["Prognosis: poor. Yours, I mean."],
      behind: ["I’ve lost before. It’s all in the back of the book."],
    },
    lost: [
      "Hm. Beaten by a man who skips breakfast. I’m going to have to revise a chapter.",
      "Well played. Put some salve on that wrist, or tomorrow it’ll tell me about it.",
    ],
    won: [
      "I win. Medicine triumphs. The prize is that you eat a vegetable while I watch.",
      "Hm! Twice a year I beat somebody, and I’m insufferable for a week. You’ve been warned.",
    ],
    draw: ["A draw. Neither party injured. Do you know how seldom I get to write that sentence?"],
    talks: [
      {
        id: "guwen_lunch",
        line: "Somebody in the clinic kept stealing my lunch. So I labelled it “purgative, strong”. It worked for a month, Patient. Today it was gone again. I don’t know whether to be angry or fetch a bucket.",
        replies: [
          { say: "Look for whoever walks fast", back: "Hm. Three of them walked fast. One ran. *He writes it down.* I’m now worried there’s a real fever about, and I’ve ruined the evidence.", later: "Lunch thief found. A junior. He says he read the label and thought it was a test of courage. I’ve promoted him." },
          { say: "I’ll have a bun sent daily", back: "For the thief or for me? *A pause.* Two, then. He’s fourteen and thin as a splint. I may have known all along." },
        ],
      },
      {
        id: "guwen_opera",
        line: "I have a vice. Bad opera. Not good opera; it keeps you awake. I want a painted general who can’t find his note, and a horse made of two men who’ve quarrelled. Don’t look at me like that.",
        replies: [
          { say: "I’ll get us two seats", back: "At the back, near the oranges. I weep in the second half. It’s the tenor. It’s always how bad the tenor is.", later: "I’ve found a troupe that’s dreadful. The princess is sixty and has a cold. I’ve been humming since yesterday." },
          { say: "Which half of the horse?", back: "The back half. Obviously. That man’s carrying the whole tragedy, and nobody ever throws him a flower. I’ve treated his knees." },
          { say: "I expected better of you", back: "So did my father. My aunt played villains with a river troupe, painted eyebrows out to here. Best woman in the family. I regret nothing." },
        ],
      },
      {
        id: "guwen_advice",
        line: "I told eleven people today to sit down when they eat. Then I ate a cold bun standing over a boy with a broken arm. There’s a word for a physician like that. It’s “physician”.",
        replies: [
          { say: "Sit. Eat. I’m prescribing it", back: "Hm. No qualifications, no folio, dreadful manner. *He sits. He eats.* …It is better sitting down. Tell no one I tested it." },
          { say: "How’s the boy’s arm?", back: "He fell out of a persimmon tree. He asked if I could set it bent, so it’d hook branches. I was tempted. That boy will go far, or up.", later: "You asked about the boy with the arm. The splint has forty signatures on it. He’s charging for the good spots." },
        ],
      },
      {
        id: "guwen_quiet_ward",
        line: "Do you know what the best sound in the world is? A ward at night with everyone snoring. Two dozen snores, all of them alive. I sit there some evenings. I pretend I’m doing the accounts.",
        replies: [
          { say: "Save me the next stool", back: "You’d fall asleep and be the twelfth. *His mouth twitches.* Hm. That’s not an objection. That’s rather the idea." },
          { say: "You could sleep too, Gu Wen", back: "Physician, heal thyself. I’ve heard it. I usually charge people for saying it. *He rubs his eyes.* One night. If you’ll listen for the coughs.", later: "I slept. A whole night, Patient. You listened for the coughs, they tell me, and gave the porter a cup of water he hadn’t asked for." },
        ],
      },
    ],
    asks: [
      {
        id: "guwen_ask_worst",
        title: "Your worst patient",
        text: "An elder of the Sanctuary, a hundred and ninety. He hated my winter tonic so much that he died of it. Lay on his bed, hands folded, stone cold; he’d slowed his heart to one beat an hour. The disciples were wailing. They’d sent for lilies. I sat down beside him, Patient, and said to the room, very sadly, that by custom his private wine must now be shared among the household. *A dry pause.* He sat up. He drank the tonic, too. He’s outlived his heirs and he still crosses the road when he sees me.",
      },
      {
        id: "guwen_ask_teachers",
        title: "Gossip from Cinnabar Valley",
        text: "I had two teachers there, Old Mistress Ru and Master Lou, and they hadn’t spoken for six years. A quarrel over how long to boil a root. They wrote to each other on jar labels. I carried the jars. “Kindly inform the old goat that this is burnt.” “Kindly inform her that so is her tongue.” I thought it was hatred, Patient. I was young. Then she died, and he drank her tea every morning until the tin was empty. You’ve heard me on the subject of that tea. *He looks into his cup.* Nobody drinks that by accident.",
      },
      {
        id: "guwen_ask_lie",
        title: "A lie you told a patient",
        text: "Hm. One. A widow brought me her dog. Fourteen years old, deaf, tired right through. She asked me if he was in pain, and I’m a truthful man, Patient; it’s cost me friends. I said no. I said he was only very full of dinner and wanted to lie in the sun. So she put him in the sun, and sat with him, and he went that afternoon with his head on her foot. I’ve been over it. I’d say it again. I’ve just never been able to decide where in the folio to file it.",
      },
      {
        id: "guwen_ask_fear",
        title: "What do you not dare treat?",
        text: "Teeth. *He says it at once.* I’ll put a man’s insides back in the right order. I’ve sewn up a soldier while the tent was on fire. But you show me one bad tooth and my knees go. My father pulled them with a cord and a door. I was the one who shut the door, Patient. I was seven. I can still hear it. There’s a barber in the lower village who does all of mine and all of the sect’s, and I pay him double so he’ll never tell anyone I hold his apprentice’s hand.",
      },
    ],
    hers: [
      {
        id: "guwen_her_sleep",
        line: "I won, so you’ll answer without arguing. Hm. What do you do when you can’t sleep? I hear you on the terrace. I’m awake too. I hear everything with feet.",
        replies: [
          { say: "I walk until I’m bored", back: "Then walk past the clinic. There’s a lamp and a bench. I won’t say anything medical. *A pause.* I’ll try not to say anything medical.", later: "I left the lamp lit, if you were walking. I also left a blanket. The blanket isn’t medical. It’s wool." },
          { say: "I lie there and make lists", back: "Same. Mine are of people I should’ve looked at twice. Trade you. Tell me one off yours, and I’ll lie awake over it instead." },
          { say: "I don’t. I just stop needing to", back: "Hm. That’s what the elder with the wine said. Wrist. *He counts.* You’re a dreadful liar for so famous a one." },
        ],
      },
      {
        id: "guwen_her_child",
        line: "Were you a sickly child or a healthy one? Everybody was one or the other. It explains the whole man, and nobody ever thinks to tell their physician.",
        replies: [
          { say: "Healthy. Unbearably so", back: "I knew it. You’ve no idea how to be ill. You do it like a man doing somebody else’s job. We’ll practise. Start with a blanket." },
          { say: "Neither. Mostly hungry", back: "Hm. *He doesn’t write that down.* That stays in a body longer than any fever. Finish the buns. All of them. That’s not a prescription; I just want to see it.", later: "I’ve told the kitchen that nobody is to clear your plate until you say. They didn’t ask why. Good people." },
        ],
      },
    ],
  },

  /* ============================================================ Qin Shuang */
  {
    id: "qinshuang",
    pick: { pitch: "Ha! Throwing things! At last, a game for people with arms! Stand back. Further. No, FURTHER." },
    greet: {
      first: "A table. You want to fight me at a TABLE. Fine! I’ll sit. I’m sitting. This is me sitting. How do people do this without anything to hit?",
      day: [
        "You’re here! I mean, good. I was just passing. I’ve passed four times. Sit down before I pass again.",
        "I had two breakfasts and I’m in a brilliant mood. That’s bad news for you. Loser gets the third.",
        "Don’t say anything about my hair. I slept on it wrong and I’ve already fought two people over it.",
      ],
      night: ["Shh! I’m being quiet. This is me being quiet. I bribed the door guard with skewers. Now come over here and lose to me slowly."],
      soon: ["HA! I knew it! You couldn’t stay away! …I didn’t move either. I was guarding the chair. Shut up."],
      missed: ["Where WERE you? I had to play Ying Xue! She doesn’t talk! She just sniffs and wins! Never do that to me again!"],
      afterWin: ["You won last time. I’ve thought about it. I’ve decided the floor was slanted. I brought a marble to prove it."],
      afterLoss: ["I beat you last time! I told everybody! I told the cook! He said “that’s nice, dear”. It WAS nice!"],
    },
    checkIn: {
      ask: ["So. How are you. That’s a real question! I practised asking it without shouting! How are you!"],
      moods: {
        good: {
          say: "Good day. Really good",
          back: "Yes! *She punches your arm.* Good! That’s for luck! Tell me the best bit first, and then tell me it again with more swords in it.",
          later: "You had a good day last time! Did it keep? Mine usually last until somebody mentions paperwork.",
        },
        tired: {
          say: "I can barely sit up",
          back: "Then don’t! *She shoves her rolled-up cloak behind your back, hard.* Lean. I’ll play one-handed so it’s fair. If anybody knocks, I’ll bite them.",
          later: "You were half dead last time. You snored on my cloak. I didn’t wash it. That’s not… it’s just a clean snore! Shut up!",
        },
        rough: {
          say: "Everything went wrong",
          back: "Who? *Her hand is already on the hilt.* …Not a who? Just a day? Those are worse. You can’t hit those. Right. I’m sitting here till it’s over.",
          later: "That rotten day of yours. Is it dead? I kept the sabre by the door all night in case it came back.",
        },
      },
    },
    quips: {
      yours: ["That doesn’t count! Fine. It counts.", "How?! Show me! No, don’t!", "I hate how good that was."],
      hers: ["HA! Did you see that? Say you saw it!", "One for me! Write it down! BIG!", "I’m not even sweating! Much!"],
      think: ["Stop looking calm. It’s aggressive.", "I’m thinking! This is my thinking face!", "You’ve got crumbs. There. No. THERE."],
      ahead: ["I’m WINNING! Nobody sneeze!"],
      behind: ["I’ve been behind before! Forty-one times! It’s where I LIVE!"],
      night: ["Stop smiling like that. I’ll forget the score.", "Loser takes something off. I just decided."],
    },
    lost: [
      "ARGH! Again! Right now! I had something in my eye! It was you!",
      "Fine. FINE. You won fair. Nobody slipped, nothing cracked. …That’s actually sort of wonderful. Don’t tell anyone I said it.",
    ],
    won: [
      "I WON! And nobody helped! You weren’t being nice, were you? Look at me. You weren’t? HA!",
      "That’s going in the notebook! With a drawing! Of your FACE!",
    ],
    draw: ["A draw?! Bai Ruoxi and I had one of those! We’ve been not talking about it ever since!"],
    talks: [
      {
        id: "qinshuang_moth",
        line: "There was a moth in my room last night. Big one. FURRY. I’m not scared of moths. I slept in the corridor for tactical reasons. Why do they come at your FACE?",
        replies: [
          { say: "I’ll come and deal with it", back: "You’d fight a moth for me? *She goes scarlet.* It’s only a moth. It’s about THIS big. …Bring a jar. And stand in front.", later: "It’s gone! The moth! I checked every blanket! You can still come and check. If you want. Moths are clever." },
          { say: "They like bright things", back: "So they… oh. OH. *She stares at the table.* You can’t just SAY that. I had a whole speech about antennae ready." },
          { say: "The Thunderblade fled a moth?", back: "It was a STRATEGIC WITHDRAWAL! With a pillow! If you tell Ruoxi I’ll put one in your boot! I’d have to catch it first! That’s how serious I am!" },
        ],
      },
      {
        id: "qinshuang_dance",
        line: "Dancing’s just footwork. I’m only saying it because people say I can’t. I’ve been practising with a broom. The broom keeps leading.",
        replies: [
          { say: "Put the broom down. Take my hand", back: "Here? NOW? *She’s already up, wiping her palm on her tunic.* If I tread on you, that’s a point to me. One, two… why are you good at this?", later: "I practised that turn. Without the broom. I put a robe on the hat stand and called it you. It’s a better listener." },
          { say: "Fight me to a drumbeat instead", back: "To a DRUM? *Her eyes go enormous.* That’s the best idea anyone’s ever had! We’d be DANCING and nobody could tell me to stop!" },
        ],
      },
      {
        id: "qinshuang_rice",
        line: "I tried to cook rice. RICE. It’s two things! Rice and water! It set. I had to get it out of the pot with a chisel. Yan Ming says she can use it for a doorstop.",
        replies: [
          { say: "I’d have eaten it", back: "You’d have lost a tooth! *She looks at you sideways.* You would, though. You’d sit there and chew. Idiot. …I’ll make you a soft one." },
          { say: "Less fire. More waiting", back: "WAITING. That’s everybody’s answer! Lu Chen said the same! It’s a grain! Why do I have to be patient with a GRAIN?", later: "I waited! I stood next to that pot and I WAITED! It was only a bit crunchy! Ying Xue had seconds! She said nothing! That’s praise!" },
        ],
      },
      {
        id: "qinshuang_guards",
        night: true,
        line: "The guards heard us. Last time. I told them it was a spar. The old one said, “Aye, miss, sounded like you were winning.” I can’t ever walk through that gate again.",
        replies: [
          { say: "Were you winning?", back: "*She climbs straight over the table into your lap.* Obviously I was winning. You want a rematch, you’ll have to keep me quieter than that. If you CAN.", later: "New guard on the gate tonight. I checked. He’s a bit deaf. I picked him MYSELF. What? It’s good planning!" },
          { say: "Then tonight, whisper", back: "I don’t whisper. *She leans in till her lips are at your ear, and does.* I’ve been thinking about your hands since supper. There. How was that? Your ears are red. HA." },
        ],
      },
    ],
    asks: [
      {
        id: "qinshuang_ask_notebook",
        title: "The back of your notebook",
        text: "Who told you about the BACK? *She claps a hand over it.* The front’s for the accidents. Every slip. Every gust. The back’s different. It’s… evidence. Of the other thing. “Good stance, said Grandmother.” “Not bad, said a man selling boots.” Every time somebody said something decent, I wrote down who and what day, so I’d have proof when it stopped feeling true. There’s eight years of it. It was four pages. *She scowls at the table, crimson.* It’s got longer lately. You talk a lot. You’re taking up all the PAPER.",
      },
      {
        id: "qinshuang_ask_banner",
        title: "The secret of the Qin banner",
        text: "You can’t repeat this! You know our banner? The lightning bolt? It points UP. Everybody’s got a theory. Defiance! Thunder returning to Heaven! There’s a POEM! *She’s wheezing already.* Grandmother told me. The first one got hung upside down. For a wedding. My great-great-grandmother was up the ladder with a wine jug, and by the time anybody noticed, the clan head had already wept and called it magnificent. So nobody said. Two hundred years! We’ve got it on the PLATES! Haoran had it tattooed!",
      },
      {
        id: "qinshuang_ask_girls",
        title: "What would you do with peace?",
        text: "Peace? Ugh. …There’s this one thing. In the hold, the little girls hold the towels. While the boys spar. I held towels. You get really good at towels! So I’d have a yard. Just a yard, with sand in it. And any girl who turned up holding a towel, I’d take it off her and give her a stick. That’s it! That’s all I’ve thought of! *She rubs her nose hard.* And there’d be skewers. For the ones who win AND the ones who lose. Same skewers. Same size. Nobody pats anybody’s head.",
      },
      {
        id: "qinshuang_ask_first",
        night: true,
        title: "When did you first want me?",
        text: "You can’t ask that! …You won. ARGH. The first duel. You caught my wrist. You could’ve thrown me. Anyone would’ve thrown me. You just held it, like you’d got all day, and looked at me, and my whole arm went. I told the healer I’d been struck by lightning again! I went to BED! At noon! With a wet cloth on my head! *She drags your hand up and wraps it round her wrist, right there.* So. That’s where it started. You could do it again now. Harder. I won’t tell the healer this time.",
      },
    ],
    hers: [
      {
        id: "qinshuang_her_beat",
        line: "I won, so talk! Has anyone ever properly beaten you? I mean flattened! And what did you do the day after? The DAY AFTER is the bit I want!",
        replies: [
          { say: "I got up. I was very sore", back: "That’s IT? *Then she grins, slow and huge.* That’s it. That’s what I did. Forty-one times. I thought there was a trick and everybody else knew it!" },
          { say: "You, just now. I’m still working on tomorrow", back: "Stop it. *She hides behind her sleeve.* I’ll tell you what you do. You eat something greasy and you challenge me again. I’ll be here at breakfast.", later: "So? The day after! Did you eat something greasy? I brought you some in case. It’s been in my pocket. It’s FINE." },
        ],
      },
      {
        id: "qinshuang_her_loud",
        line: "Am I too loud? People say it. Aunties, mainly. You can tell me! I won’t shout! …I’ll TRY not to shout!",
        replies: [
          { say: "I can always find you. I like that", back: "Oh. *It’s the quietest sound she’s ever made.* Nobody’s ever said it was USEFUL before. I’m writing that in the back. Don’t ask back of what.", later: "You could hear me coming just now, couldn’t you? From the stairs? GOOD. I was walking loudly on purpose." },
          { say: "Yes. Don’t you dare stop", back: "HA! *Something falls off a shelf.* That was me being HAPPY! You did that! You’re paying for the vase!" },
          { say: "Only at breakfast", back: "Breakfast is when I’ve got the most to SAY! Fine. I’ll do breakfast at half. For you. This is half. Can you tell?" },
        ],
      },
    ],
    peek: {
      offer: [
        "You won. Don’t make a thing of it! I’ve got some... I’ve got CLOTHES. They’re not armour. I’ll put some on! Say which! Quick! Before I throw them all out of the window!",
        "Right! Winner’s prize! I go in there, and I come out, and you don’t LAUGH! I’m not telling you which one I nearly didn’t bring! Go on, say it! You’re SLOWER than usual!",
      ],
      after: [
        "Well? Say something! No, don’t! ...Your mouth’s open. *She grins like a wolf.* That’s one to me. That’s about TEN to me.",
        "Do you know how many HOOKS there are on this? I’ve got in and out of siege plate faster! Worth it. Look at your face. Now stop looking and come here!",
      ],
      hints: ["The one with all the HOOKS", "Not armour! That’s all I’m saying!", "What I won off the sergeant", "I dare you to say this one", "The one I nearly didn’t bring", "Just shut your EYES!"],
    },
  },

  /* ============================================================ Ying Xue */
  {
    id: "yingxue",
    pick: { pitch: "Pitch-pot. Same as hunting. Except the pot doesn’t run. Pity." },
    greet: {
      first: "Never played for fun, Big Cat. Rangers play for who digs the latrine. *She sits, back to the wall.* You’re blocking the draught. Good. Stay there. Show me.",
      day: [
        "Heard you on the path. You drag your heel when you’ve been at the desk. Dragging it now. Sit.",
        "Brought jerky. Hid some of it. You’ll find it in a week. Don’t ask where you’ll be putting your foot.",
        "Zhao Linyu’s been in here. Whole room smells of rich flowers. *She sneezes.* I’ve opened everything that opens.",
      ],
      night: ["Took my boots off. Don’t do that for people. Come round this side, Big Cat. The furs are warm where I’ve been sitting."],
      soon: ["Back. Didn’t even get to the ridge, did you. Saw your tracks turn round."],
      missed: ["Days. Your scent was going off the cushion. Sat on it myself so nobody else would. Now it smells of both of us."],
      afterWin: ["You won last time. Been out back since, practising. Birds are scared of me again."],
      afterLoss: ["You lost last time. Walked home slow. Read it in the mud. Cheer up, Big Cat. Even wolves miss nine in ten."],
    },
    checkIn: {
      ask: ["Smell something on you. Can’t place it. So I’ll ask like normal people. How was the day?"],
      moods: {
        good: {
          say: "Good hunting today",
          back: "Thought so. You smell like bread. *She almost smiles.* Good days smell like bread. Bad ones like wet iron. Keep this one. Don’t wash the shirt.",
          later: "You smelled like bread last time. Been sniffing for it since. Kitchen thinks I’m after the loaves.",
        },
        tired: {
          say: "Dead on my feet",
          back: "Then get off them. *She pulls you down until your head’s on her knee.* Hares sleep in quarter hours. I’ll wake you when something matters. Nothing matters.",
          later: "You slept an hour on my knee last time. Leg went numb. Didn’t move. Don’t make anything of it.",
        },
        rough: {
          say: "Bad one. Very bad",
          back: "Wet iron. Yes. *She takes off her fur and drops it over your head.* Animals go somewhere dark when they’re hurt. There. Dark. I’m sitting outside it.",
          later: "Fur came back smelling of you. Fine by me. Is the bad day gone, or only gone quiet?",
        },
      },
    },
    quips: {
      yours: ["Clean. I’d eat that.", "Hm. Cat’s got claws.", "Didn’t hear that coming. Annoying."],
      hers: ["Never saw me.", "Wind helped. I told it to.", "Breathe out first. Then it’s easy."],
      think: ["*Sniff.* You’re planning something. It’s sour.", "Take your time. I’ve waited days for a hare.", "Your ear moved. Bad sign. For you."],
      ahead: ["You’re limping, Big Cat."],
      behind: ["Letting you run. Tires you out."],
      night: ["Pulse in your neck’s gone quick. Nice.", "Stop looking. Or come here."],
    },
    lost: [
      "You got me. *She turns her throat up a finger’s width, dry as bone.* Ranger custom. Don’t get used to the view.",
      "Lost. Off a full stomach, too. No excuse. Bother.",
    ],
    won: [
      "Mine. You dig the latrine. *A sniff.* Joke. Mostly.",
      "Got you. You were watching my hands. Should’ve watched my feet. Always the feet.",
    ],
    draw: ["Both missed the deer. Still a nice walk."],
    talks: [
      {
        id: "yingxue_dog",
        line: "Kitchen hound had pups. Six good ones. One’s slow. Falls over his own head. Cook says he’s no use. I’m not getting attached. I only go to look.",
        replies: [
          { say: "What have you called him?", back: "Nothing. *A long sniff.* Dumpling. It’s not a name. It’s a description. He came to it, once, by accident.", later: "Dumpling caught a leaf. Brought it to me. Proud as a king. Don’t say anything, Big Cat. He sleeps in my hood." },
          { say: "Keep him. I’m ordering it", back: "Orders are orders. *She’s on her feet before the word’s out, then makes herself sit again.* After the game. He’ll keep. I left him my glove." },
        ],
      },
      {
        id: "yingxue_applause",
        line: "They clapped at me. In the yard. I’d shot three hoops for the little ones and they all clapped. Went up a tree. Stayed there till supper. What’s it FOR?",
        replies: [
          { say: "It means do it again", back: "Then say that. *She frowns.* Where I’m from, a sudden noise from forty people means run. Tell them to nod. I can do nods.", later: "Went back to the yard. Forty of them. All nodded at once. Worse, Big Cat. Much worse. Felt like a trial." },
          { say: "I’d have climbed up with you", back: "You’d have broken the branch. *She thinks.* There was a second branch, though. Lower. Thick. I did notice it." },
        ],
      },
      {
        id: "yingxue_pillows",
        line: "Somebody’s counting pillows in the east wing. Nine missing. Steward’s asking questions. I’m only telling you so you won’t look surprised in my lodge.",
        replies: [
          { say: "Nine? What for?", back: "Never had one till I was twenty-two. Slept on a saddle. *She shrugs, stiff.* Then I had one. Then I thought, what if there’s a winter. For pillows." },
          { say: "I’ll say it was the cat", back: "It’s always the cat. Poor cat. *Sniff.* I’ll leave her a fish. You lie well, Big Cat. No smell on it at all.", later: "Steward apologised to the kitchen cat. Formally. She took it well. Ten now, by the way." },
          { say: "Put mine on the pile", back: "Yours was the first one. *She doesn’t look up.* Back’s for the others. Yours goes under my face." },
        ],
      },
      {
        id: "yingxue_bite",
        night: true,
        line: "Left a mark on you last time. There. Under the collar. You’ve buttoned it up all day like a good boy. I could smell it from across the hall. Made it hard to listen to the grain report.",
        replies: [
          { say: "Leave another. Higher", back: "Where they’d see. *Her breath is on your throat already.* Dangerous thing to offer something with teeth. Tip your head back. More.", later: "High collar today, Big Cat. In this company. Everybody thinks you’ve a cold. I brought you soup, to help the lie." },
          { say: "What did the report say?", back: "Grain. Something. Don’t know. *She pulls the tie of your robe loose with two fingers.* You’ll have to tell me. Slowly. I’ll be busy." },
        ],
      },
    ],
    asks: [
      {
        id: "yingxue_ask_sled",
        title: "The best day with your brother",
        text: "Tomb door. Lu got one off its hinges. Bronze. Some duke’s. Flat as a plate. He sat me on it at the top of Widow’s Slope and I was six and I said will it stop. He said everything stops. *She’s nearly smiling.* Two li. Went through a camp. Took a tent with us. There was a man in it, washing. We went out on to the river ice with a tent and a bare man and a duke’s front door, and Lu was laughing so hard he couldn’t steer. Stopped, though. He was right. Everything does.",
      },
      {
        id: "yingxue_ask_cook",
        title: "Gossip from a star-tomb",
        text: "Third tomb on the Long Ridge. Some king. Gold, chariots, forty clay soldiers. And a kitchen. Real one, with pots, because he was afraid they’d feed him badly over there. They walled his cook’s recipes in with him. *Sniff.* Except the cook knew how to write. Went round behind the stove, where no priest would look. “He never said thank you.” “He had the fish sent back.” “There was nothing wrong with the fish.” Whole wall of it. Six hundred years. I left the gold. Copied out the fish. It’s good fish.",
      },
      {
        id: "yingxue_ask_queen",
        title: "Two winters guarding a queen",
        text: "Leng Shuang? You don’t. Two winters I stood behind her chair. She’d look at a window, I’d go and look out of it. That was a conversation. Once she’d had a bad council. Old men, shouting. She walked all night, up and down, and I walked behind. Near dawn she stops at the kitchens. Cold rice in a bowl. She breaks it in two and holds out the bigger half. Didn’t say a word. *A pause.* Never told anybody that. People think she’s ice. Ice doesn’t check which half is bigger.",
      },
      {
        id: "yingxue_ask_night",
        night: true,
        title: "What do you like best?",
        text: "Weight. *She says it straight out, eyes on yours.* All my life I slept light. One ear up. One hand on a knife. Anything lay on me, it was dead or it was trying to make me dead. Then you. Whole of you, breathing, heavy as a roof. First time, I waited for my hand to go for the knife. It went round your back instead. Stayed there. *She slides down off the cushion and pulls you after her by the belt.* So. That. All the rest’s good too, Big Cat. But start with the weight.",
      },
    ],
    hers: [
      {
        id: "yingxue_her_smell",
        line: "Won. So I get one. What did home smell of? First one. I’ve got tallow and wet dog. Everybody’s got one. It’s the truest thing about them.",
        replies: [
          { say: "Pine smoke, and rain on stone", back: "*She shuts her eyes and breathes in.* Yes. It’s still on you. Under everything else. Thought it was the mountain. It isn’t. It’s older.", later: "Burned some pine for you before you came. Couldn’t do the rain. Threw a cup of water at a rock. Best I had." },
          { say: "I’m not sure I ever knew", back: "Then pick one. No rule against it. *She pushes her sleeve under your nose, gruff.* That’s tallow. You can share mine till you find it." },
        ],
      },
      {
        id: "yingxue_her_run",
        line: "If you had to leave tonight. No goodbyes, one bag. What’s in it? Mine’s been packed since I was nine. Want to know if you’d keep up.",
        replies: [
          { say: "I’d rather carry you", back: "Heavier than I look. *A long sniff.* And I’d be carrying the bag. And the jerky. And Dum… nothing. Fine. That could work.", later: "Unpacked my bag. First time. There was a hard biscuit in it older than my knife. Thought you should know." },
          { say: "A knife, salt, dry socks", back: "Salt. Good. Most people forget the salt. *She looks you up and down as if for the first time.* You’d live. I’d let you walk in front." },
          { say: "I’m done with leaving", back: "Hm. *She turns that over like a stone with something under it.* Me too, maybe. Haven’t told the bag yet." },
        ],
      },
    ],
    peek: {
      offer: [
        "You hunted well. Hunters eat. *She’s off her cushion and stretching, all the way up.* Going to change my coat. Less fur than usual. Say which. No sniffing round the screen.",
        "Good win. Got three things in my den, Big Cat. None of them’s warm. Say one, and I’ll come out in it, and you see how much of the fox is showing.",
      ],
      after: [
        "You stopped breathing. Heard it. *Smug.* Never had anything freeze like that without an arrow in it.",
        "Hm. Cold, this. Didn’t plan for cold. You’re warm. I’ll show you which places need it.",
      ],
      hints: ["My summer coat", "Hardly any fur", "What I dragged home from market", "Good for lying by a fire", "Easy to shed", "Stay. Wait. Good"],
    },
  },

  /* ============================================================ Yan Feiyan */
  {
    id: "yanfeiyan",
    pick: { pitch: "Pitch-pot. We played it with a boot, My Lord. Somebody else’s boot. Usually with his foot still in it." },
    greet: {
      first: "A game, My Lord? In daylight? *He looks behind him for whoever’s really meant.* Noted. Last time an officer asked me to sit, it was bad news. Pour. I’ll adjust.",
      day: [
        "I’ve put a bun by your cup. I’m not asking whether you’ve eaten. I’m just watching the bun.",
        "Eight hundred and twelve at breakfast. Four of them went round twice. I counted them again and gave them jam.",
        "Tie Shan’s watching the wall. He’s told me to enjoy myself. He said it like a sentence of flogging. So. Here I am.",
      ],
      soon: ["Back in the line already, My Lord? Good. The tea’s still warm. In my trade that’s a miracle, so drink it."],
      missed: ["Days, My Lord. I kept your ration back. It’s stale. I ate it. I kept you another. That one’s stale too. Sit down."],
      afterWin: ["You took the field last time, My Lord. I wrote it up as an orderly withdrawal. Tie Shan read it out at supper."],
      afterLoss: ["I beat you last time. The men won’t believe me. Would you sign something? Nothing formal. Just “he did”, and a seal."],
    },
    checkIn: {
      ask: ["Report, My Lord. Not the sect. The granary tells me about the sect. You. How’s the man?"],
      moods: {
        good: {
          say: "In good order, Marshal",
          back: "Noted. *He actually writes it on his cuff.* I had a sergeant who’d ring a pan when somebody had a good day. We’d no other use for the pan. Clang, My Lord.",
          later: "Last report said good order. I told Fatty Gou in a letter. He’s sent you a jar of chilli oil. That’s the northern medal.",
        },
        tired: {
          say: "Running on empty",
          back: "Then halt. *He takes the cup from you and puts a bun there.* Eat half. Now shut your eyes. A quarter watch. I’ve stood guard over worse men for less.",
          later: "You did a quarter watch in that chair, My Lord, and never stirred. I shot a look at a clerk. He’s still walking on tiptoe.",
        },
        rough: {
          say: "We took losses today",
          back: "*He sets everything down.* Then tell me their names, My Lord, if they had any. If it wasn’t that sort of loss, tell me anyway. I’ve nowhere to be.",
          later: "I thought about what you told me. It’s no lighter, I expect. But there’s two of us on the handles now.",
        },
      },
    },
    quips: {
      yours: ["Good order. I hate it.", "Noted. With some bitterness.", "My sergeant would’ve kissed you for that."],
      hers: ["Held the line. Would you look at that.", "Twenty years of boredom made that arm, My Lord.", "Don’t clap. I’ll drop the next one."],
      think: ["No rush. I once waited nineteen days for lunch.", "You’ve not touched the bun, My Lord.", "Third row’s crooked. Always the third row."],
      ahead: ["I’m ahead. Something’s about to catch fire."],
      behind: ["I’ve been outnumbered by better men, My Lord. And hungrier."],
    },
    lost: [
      "Beaten. Fair and fed, too; I can’t even blame my stomach. Well fought, My Lord.",
      "That’s the field lost. We’ll fall back on the soup. The soup’s never let me down.",
    ],
    won: [
      "I won? *He looks round for the catch.* Well. Double rations. That’s the only thing I know how to do with a victory.",
      "Mine, My Lord! Carry on. No, wait. Say it once more, slowly. My good ear’s this side.",
    ],
    draw: ["Nobody won, nobody’s hurt, and there’s tea. My Lord, that’s the finest battle I ever fought in."],
    talks: [
      {
        id: "yanfeiyan_mule",
        line: "We had a mule at the Gate called Minister. Took everything you gave him, delivered nothing, bit the honest ones. The lads loved him. When the ministers’ envoy came, somebody shouted for him to be fed last.",
        replies: [
          { say: "What became of Minister?", back: "He outlived the envoy’s career, My Lord. Wandered off south with a brass bell on. I like to think he’s in office.", later: "A pedlar says there’s an old grey mule with a brass bell running a village down south. I’ve not asked for details. I want it to be true." },
          { say: "Get another. Name him Hope", back: "Then I’d have to shout “Hope’s eaten the tent” across a camp. *He wheezes until he has to hold the table.* All right. All right. I’ll look for one." },
        ],
      },
      {
        id: "yanfeiyan_bed",
        line: "The bed you gave me’s too soft, My Lord. No complaint. It’s a fine bed. I sleep beside it. On the floor, with my boots on. It’s nice to know it’s there.",
        replies: [
          { say: "Try one foot in it first", back: "Advance by stages. *He considers it with great seriousness.* One foot. Tonight. If it holds I’ll bring up the knee.", later: "Foot and knee, My Lord. Three nights running. The bed’s not made any sudden moves. I’m cautiously hopeful." },
          { say: "I’ll have planks put under it", back: "You’d ruin a good bed so an old fool could sleep. *He clears his throat twice.* Oak, then. Oak’s got manners." },
          { say: "I do the same, some nights", back: "Do you. *He’s quiet a bit.* Then there’s the two of us, lying next to perfectly good beds. Somebody ought to post a sentry on us." },
        ],
      },
      {
        id: "yanfeiyan_hay",
        line: "Couldn’t tell my left from my right when I joined. None of us farm lads could. Sergeant tied hay to one boot and straw to the other. I still say it, My Lord. Hay foot, straw foot. Every wall I ever climbed.",
        replies: [
          { say: "Which one’s hay?", back: "*He opens his mouth. Shuts it. Looks at his boots.* …You’ve done that on purpose. I’ve a parade in the morning, My Lord, and I’m going to march into a pond.", later: "Hay’s the left. I checked with Tie Shan. He looked at his own boots for a good while first, so I don’t feel so bad." },
          { say: "Teach the recruits that way", back: "I do. There’s a lad from the Metropolis, silk collar, never seen hay in his life. He’s got a radish on one boot. It works." },
        ],
      },
      {
        id: "yanfeiyan_silence",
        line: "Do you know what frightens me? A quiet mess hall. If they’re grumbling, they’re eating. They were at it today over the turnips, a hundred of them, filthy language. I stood outside and listened like it was a choir.",
        replies: [
          { say: "I’ll keep the turnips coming", back: "Do. Every sixth day. Just often enough to hate. *He lifts his cup.* A man who’s still got breath to insult a turnip is a man who’s coming home." },
          { say: "Go in and grumble with them", back: "A marshal? Over turnips? *He chews on it.* I’ve got opinions, mind you. I’ve had them ready for thirty years. Boiled. Always boiled.", later: "I went in. I said what I thought about boiled turnips. There was a silence, My Lord, and then they carried me round the yard." },
        ],
      },
    ],
    asks: [
      {
        id: "yanfeiyan_ask_parade",
        title: "Your proudest parade",
        text: "The old Emperor wanted six thousand spears past his window. We had three. So we marched past, eyes front, round behind the brewery, swapped hats, and came past again. The Emperor waved both times. *He’s shaking already.* Only the brewery’d put out a table. For heroes. By the third lap, My Lord, the left flank was singing, and there was a goose in the colour guard. Nobody knows whose. His Majesty said it was the finest army he’d ever seen and he particularly liked the mascot. We had to keep the goose. She made corporal.",
      },
      {
        id: "yanfeiyan_ask_coldsupper",
        title: "What would you like, Marshal?",
        text: "You’ll laugh. I want my supper to go cold. Not because it came late. Because I was talking. You see fellows do it. They get to the good bit of the story, and they’re waving the chopsticks, and the soup’s just sitting there with a skin on, and they don’t even look at it. They don’t know it’s there! I’ve watched that across a room like other men watch dancing girls, My Lord. I’ve never let a bowl go cold in my life. I’d like to be that easy, once. I’d like to forget I had soup.",
      },
      {
        id: "yanfeiyan_ask_love",
        title: "Was there ever a girl?",
        text: "There was a baker. North road, blue door. I was twenty-two. I’d no words, so I’d buy a loaf. Every day we were camped there. Forty-one days. The lads never ate so well. On the last morning I’d got it all ready, what I’d say, and I got to the counter, and I said, “A loaf, please.” *He rubs his jaw.* She gave it to me. Halfway up the pass I broke it for the squad, and there was a note baked in it. “You might have asked.” I’ve still got no answer to that, My Lord. She was quite right.",
      },
      {
        id: "yanfeiyan_ask_bun",
        title: "What’s in your pockets?",
        text: "Hm? *He goes still, then sighs and turns them out.* Bun. Half a bun. Dried plum. Cheese, that was, once. Twist of salt. I don’t eat them. It’s only that my hand goes in there, forty times a day, and if there’s something in it I can get on with things. The washing women have had words with me. Tie Shan never said a thing about it; he sewed the holes up. So nothing’d fall out. *He puts it all back, one at a time, in the same order.* You have the plum, My Lord. Go on. That’s me feeling safe, that is.",
      },
    ],
    hers: [
      {
        id: "yanfeiyan_her_meal",
        line: "Victor’s question, My Lord. Best thing you ever ate. Not the grandest. I mean the one you’d walk back for.",
        replies: [
          { say: "Burnt rice, with good people", back: "*He nods for a long time.* It’s always something like that. I’ve asked three thousand men. Not one ever said phoenix liver.", later: "I burnt some rice for you, My Lord. Deliberately. The cook wept. Come and scrape the pot with us after." },
          { say: "I’ve forgotten. That worries me", back: "It’ll come back. It gets in by the nose. You’ll be walking past some old wife’s kitchen and it’ll knock you flat. When it does, send for me. I’ll bring a spoon." },
        ],
      },
      {
        id: "yanfeiyan_her_order",
        line: "Here’s one I’ve asked every lord I served, and never got an answer. What’s an order you wish you’d not given? You needn’t say. I only ever watched their faces.",
        replies: [
          { say: "Ask me when I’m braver", back: "Noted. *He tops up your cup, brim full.* That’s an answer, My Lord. The others all said “none”. I’d marched for them for years by then." },
          { say: "Any that cost someone else", back: "Aye. *He looks at his hands.* You’d be no use to anybody if you didn’t. It never goes. You get so you can carry it and a tray at the same time.", later: "I’ve been thinking on your answer, My Lord. I told it to nobody. But the lads have been saluting straighter, so it may show on me." },
        ],
      },
    ],
  },

  /* ============================================================ Dugu Xue */
  {
    id: "duguxue",
    pick: { pitch: "Throwing. Good. First honest game you’ve offered me. Don’t stand near the pot." },
    greet: {
      first: "You want to sit. And play. With no blood. *She turns the chair round and straddles it.* By the Tomb. People do this on purpose? Fine. Teach me. Then I’ll beat you.",
      day: [
        "Sword’s by the door. Look at that. Whole room between me and it. You should be flattered.",
        "The outer disciples asked where I was going. Said I had a duel. Didn’t say it had biscuits.",
        "I’ve been hit by three people today and I liked two of them. Good morning’s work. Sit. Your move to impress me.",
      ],
      night: ["Door’s barred. Boots are off. I’ve got a jar and nowhere to be. Come and lose something, Sovereign."],
      soon: ["Ha. Barely got the chair cold. You’ve got it bad. Sit down."],
      missed: ["You were gone. I hit the wall till it apologised. Sit. Don’t explain. Just throw something."],
      afterWin: ["You won last time. I thought about it in the bath. Never thought about anything in the bath before. Rematch."],
      afterLoss: ["You lost last time. Walked out whistling. I respect that. I’d have broken the chair."],
    },
    checkIn: {
      ask: ["How are you? Yan Ming says I’m supposed to ask that before I start hitting. So. How are you?"],
      moods: {
        good: {
          say: "Sharp. Never better",
          back: "Ha! *She knocks her jar against your cup.* Good. I like you with your chin up. Bigger target. Drink to it, and then I’ll take it down a notch.",
          later: "You were in high spirits last time. Still got them? Good. I’d hate to beat a sad man. No ring to it.",
        },
        tired: {
          say: "Blunt. I’m blunt",
          back: "Then stop cutting. *She hauls your feet into her lap and starts on your boots.* Gong said a dull blade’s a lazy owner. He never said what to do when it’s tired. I say this.",
          later: "Your boots are by the door, where I put them. You left barefoot. Didn’t notice till the stairs. Good sign.",
        },
        rough: {
          say: "I got cut today. Not on the skin",
          back: "Hm. *She doesn’t laugh.* Those don’t bleed, so nobody binds them. Sit close. I don’t have words. I’ve got a shoulder and a jar. Use both.",
          later: "That cut you had. The kind with no blood. I’ve checked on it in my head a few times. How’s it knitting?",
        },
      },
    },
    quips: {
      yours: ["Ha! There he is!", "Good. Felt that in my teeth.", "Again. I want to see how you did it."],
      hers: ["Didn’t even blink. Did you blink?", "By the Tomb, I’m good.", "That’s for smiling at me."],
      think: ["You breathe through your mouth when you’re worried.", "I’m not staring. I’m measuring.", "Quiet. I’m picking which way to hurt you."],
      ahead: ["You’re bleeding. Want to stop? Didn’t think so."],
      behind: ["Good. Good! Now it’s a fight."],
      night: ["You’re guarding the wrong thing, Sovereign.", "Keep your hands on the table. While you can."],
    },
    lost: [
      "HA! Got me. Clean. I could kiss you or kill you. Give me a breath to choose.",
      "Lost, and nobody died. Still can’t get used to that. Again.",
    ],
    won: [
      "Mine! *She slams the table and everything on it jumps.* That’s a proper noise! Again, before my hand cools!",
      "I win. You lasted, though. Most people crumble when I grin.",
    ],
    draw: ["Nobody wins. In the Tomb there wasn’t a word for that. I like it. I’m going to say it again. Draw."],
    talks: [
      {
        id: "duguxue_baby",
        line: "Cook’s wife handed me a baby. Just handed it to me. Walked off. I stood there an hour. Nobody tells you which end to guard. It got hold of my finger. That’s a GRIP, Sovereign.",
        replies: [
          { say: "Did you drop it?", back: "Drop it? I’d have cut down an army. *She looks at her finger.* It sneezed. I drew on it. The sneeze. Not the baby. Put that away before you laugh.", later: "Baby’s got a tooth. One. She bit me. Drew blood. I told the cook’s wife I’ll take that one as a student. Give it five years." },
          { say: "You’d be good at that", back: "By the Tomb. *She actually stands up.* Don’t. You can’t say that to a person in the middle of a game. …She did stop crying. When I hummed. Forget I said it." },
        ],
      },
      {
        id: "duguxue_tomcat",
        line: "There’s a tomcat on the Arena wall. One eye. Half an ear. Fights everything. I don’t feed him. I drop fish near him. There’s a difference.",
        replies: [
          { say: "Does he have a name?", back: "You. As in, “Oi, you.” He comes to it. Names are for things you mean to keep. *She scratches the back of her neck.* He came in out of the wet last night. Slept on my boots." },
          { say: "Sounds like somebody I know", back: "He’s uglier. *She grins.* And I’ve got both ears. Come and see him. Bring fish. He’ll hit you. That’s how you know you’re in.", later: "The cat hit you, I heard. Twice! He only hits the ones he’ll sit on later. I had to wait a month." },
        ],
      },
      {
        id: "duguxue_polite",
        line: "I tried polite talk. At the last feast. Fellow said it was mild for the time of year. I said, “Who told you that?” He left. What was I supposed to say?",
        replies: [
          { say: "“Yes, very mild”", back: "But that’s nothing. That’s two people saying nothing to each other. *She thinks hard.* Like circling. Before the first blow. …OH. It’s circling!", later: "I circled a minister for a whole hour. Mild, I said. Very mild, he said. By the end he was sweating. It’s wonderful. Nobody told me it was a fight." },
          { say: "I’d have paid to see it", back: "He forgot his shoes. *She laughs so loudly a door opens somewhere.* I’ve got them. They don’t fit anyone. I sent a note. It said, “Come and get them.” He hasn’t." },
          { say: "Stick by me next time", back: "And you’ll do the mouth part? Done. I’ll stand behind you and look mild." },
        ],
      },
      {
        id: "duguxue_robe",
        night: true,
        line: "I’ve got silk on under this. Yan Ming’s idea. She said wear it and say nothing. I’ve lasted a quarter of an hour. That’s the longest ambush of my life.",
        replies: [
          { say: "Show me where the ambush ends", back: "Here. *She takes your hand and puts it on the first tie, at her throat.* And it goes all the way down. Slow. I’ve never been unwrapped. I’ve only been disarmed.", later: "I’ve kept that silk. It’s torn. Your fault. I hung it up like a banner. Yan Ming laughed till she dropped a hammer." },
          { say: "Finish the game first", back: "By the Tomb, you’re a cruel man. *She lets the robe slide off one shoulder and picks up her cup.* Fine. Play. Let’s see who breaks." },
        ],
      },
    ],
    asks: [
      {
        id: "duguxue_ask_twin",
        title: "Tell me about your brother",
        text: "He hated swords. Nobody knows that. We were the same height, same scowl. In the training hood you couldn’t tell us apart. So we’d swap. I’d do his drills, he’d do my letters. Two years. He’d the best hand in the clan, and they praised me for it. *She turns the cup round and round.* So when they shut that door on us, he’d had half of what I had. Because I’d had his half as well. I never told anyone. We thought it was a good joke. It was a good joke, Sovereign. He laughed every time.",
      },
      {
        id: "duguxue_ask_soup",
        title: "A custom of the Wastes",
        text: "Challenges. In the Wastes, if a man throws one down at your table, you have to answer before the soup’s cold. That’s law. Older than the banners. So what do people do? *She’s grinning.* They serve cold soup. Everyone! You go to supper with someone who owes you money, it’s jellied. It’s got ice in it. My first feast, I’m nineteen, I walk in, and it’s steaming. Big bowl. Lid on. I nearly wept. I thought, somebody here wants to fight me. By the Tomb, that was good soup. I let it get warm twice.",
      },
      {
        id: "duguxue_ask_bad",
        title: "Something you’re terrible at",
        text: "Sewing. *She holds out her sleeve; it looks like a wound.* I stitched up Yan Ming’s arm once. She’s got a scar like a drunk centipede and she shows it to people at parties. And waiting. And knocking. And I can’t whisper. I tried to tell a man a secret on a wall once and the enemy answered. And presents! You’re meant to wrap them. I gave Yan Ming a boar for her birthday. She said it’s usually dead, Dugu. I said that’s your half of the present.",
      },
      {
        id: "duguxue_ask_scars",
        night: true,
        title: "Which scar may I kiss?",
        text: "Ha! Bold. *She drags her collar down without looking away from you.* That’s Red Sand. Knife. Boring. That’s a bear. That’s Gong, for yawning. You’ve met those. But there’s one. Here. *She takes two of your fingers and slides them under the silk, along her ribs, to a thin line you can barely feel.* Not a fight. I fell off a wall when I was eight. Reaching for a plum. It’s the only mark on me that nobody gave me. It’s just mine. So. That one. Mouth, Sovereign. Not fingers. And don’t you dare be quick.",
      },
    ],
    hers: [
      {
        id: "duguxue_her_scared",
        line: "I won. So tell me straight. When were you last scared? Really. Knees gone. I’ll know if you’re dressing it up.",
        replies: [
          { say: "When you were late back", back: "*She has no answer ready. You can see her look for one.* …That’s a stupid thing to be scared of. I always come back. It’s the one thing I’m known for.", later: "I’m early. Did you notice? I’ve been early all week. Not for any reason. Shut up." },
          { say: "Often. I just stand still", back: "Ha. I thought that was calm! All this time! *She looks at you with enormous respect.* By the Tomb. That’s much harder. Show me how you do the face." },
        ],
      },
      {
        id: "duguxue_her_keep",
        line: "If I couldn’t fight. Both arms gone, say. What would you want me round for? I’m asking for a friend. The friend is me.",
        replies: [
          { say: "Your laugh. It shakes the cups", back: "*It comes out of her at once, and the cups shake.* That’s cheating. You set that up. …The laugh. Hm. Nobody’s ever going to cut that off.", later: "I laughed at a pigeon this morning. On my own. Then I thought, he’d want to have heard that. Annoying. It was a very fat pigeon." },
          { say: "Terrible advice at feasts", back: "I’d be so good at that. “Hit him.” No arms, just shouting. *She’s delighted.* You’d have to hold my jar for me. All right. I could do that. I could be old." },
          { say: "You’d learn to kick", back: "I ALREADY kick! *She bangs the table.* Ha! Best answer. You didn’t even blink. Most people pat you." },
        ],
      },
    ],
    peek: {
      offer: [
        "You beat me. Properly. So you get spoils. *She unbuckles a shoulder plate and drops it on the table.* I’ll wear what you say. Once. Don’t dither. I can’t stand a ditherer.",
        "I own three things that aren’t armour, Sovereign. They’re not much of anything. Tell me which. I know which I’d say. I’m not going to help you. Ha.",
      ],
      after: [
        "There. *She looks herself over, as she would a new recruit.* By the Tomb. That’s me? Shoulders are good. You’ve gone red. I’m counting that as a hit.",
        "Look as long as you like. I’m not shy. I’m impatient. When you’ve done looking, I’m right here.",
      ],
      hints: ["Off with the plate", "The least I own", "What I’d be buried in. Ha", "Spoils of war", "The one that shows the scars", "Give me an order. Go on"],
    },
  },

  /* ============================================================ Yan Ming */
  {
    id: "yanming",
    pick: { pitch: "Ha! I made that pot, you know. It was going to be a helmet. Nobody’s head is that shape." },
    greet: {
      first: "A game! With a chair! Sovereign, I’ve not sat on anything that wasn’t an anvil since the spring before last. Budge up. Mind the apron, there’s a hot bit.",
      day: [
        "Don’t hug me yet, I’m all soot. Ha! Too late. Suits you. Sit down, you’re ruining the chair now anyway.",
        "I’ve left the apprentices alone with the big bellows. If you hear a bang, that’s learning.",
        "Brought you a bun. It’s got a thumbprint on it. That’s how you know it’s from me.",
      ],
      night: ["I washed. Twice! Smell. That’s pear blossom, that is. Cost me a week’s nails. Get over here and tell me I smell like a lady."],
      soon: ["Back already? Ha! I’ve not even wiped the ale rings off. You must be soft on somebody. It’s the table, isn’t it."],
      missed: ["There you are! I’d started making a new one of you out of scrap. The nose was better. I’ll melt him down."],
      afterWin: ["You won last time, and I went back and hit a horseshoe so hard it’s a plate now. Lovely plate. Thank you."],
      afterLoss: ["You lost last time! I told the lads I’d gone easy. I hadn’t. I’ve got a blister. Don’t tell them."],
    },
    checkIn: {
      ask: ["Come on, let’s have it. How’s the day been? I can hear a crack in a kettle from across the yard, so don’t fib."],
      moods: {
        good: {
          say: "It went beautifully",
          back: "Ha! Listen to that! *She flicks your cup with a fingernail and it sings.* That’s how you sound. No, really. Clear all the way down. Tell me the lot, and go slowly over the good bits.",
          later: "You were ringing like a new bell last time. I went about humming it. Three people asked me what the tune was.",
        },
        tired: {
          say: "I’m burnt out, Ming",
          back: "Then get away from the fire, you daft man. *Two hard warm thumbs find the back of your neck.* There’s the knot. Big as a walnut. Hold still. Swear if you like, everyone does.",
          later: "How’s that neck? I told the lads I’d had tougher work out of a ship’s anchor. They said, whose anchor? Cheeky sods.",
        },
        rough: {
          say: "It nearly broke me",
          back: "Nearly’s the word, though. *She wraps both your hands round her mug and keeps hers on top.* You don’t work iron while it’s like that. You let it sit in the ash. So. We’re in the ash. Drink.",
          later: "You were in a bad way, last time. I kept the ash warm. You all right? I mean it. I can wait for the real answer.",
        },
      },
    },
    quips: {
      yours: ["Ha! Look at that! Whose side am I on?", "Oh, that rang. That properly rang!", "I’d put my maker’s mark on that one."],
      hers: ["That’s twenty years of nails, that is!", "Straight and true! Like my father. He was neither.", "Ha! Go on, feel that arm."],
      think: ["You’ve got a little line there when you think.", "Tap, tap. Don’t rush me, it’ll warp.", "Is that my mug? That’s my mug."],
      ahead: ["I’m not gloating. This is just my face! Ha!"],
      behind: ["It’s only bent. I can work with bent."],
      night: ["You’re warm. I know about warm. Come here.", "One more button and I’ll drop something."],
    },
    lost: [
      "Ha! Beaten flat! Fetch the tongs and pick me up. No, don’t help, it’s funnier from down here.",
      "You won fair, and I’d shake your hand, but I’ve only just got mine clean. Oh, come here, then.",
    ],
    won: [
      "I WON! *She thumps the table and a leg comes off.* I’ll mend that. I’ll mend that tomorrow! I won!",
      "That’s me! Drinks are on the loser, and I’ve a thirst like a quench trough.",
    ],
    draw: ["Even! Like two blades off the same bar. Da would’ve hung them over the door."],
    talks: [
      {
        id: "yanming_auntie",
        line: "The apprentices think I don’t know they’ve named my hammers. The big one’s Auntie. They say, “Mind out, she’s got Auntie down.” I’ve started leaving Auntie on the bench of whoever was late. Just resting there.",
        replies: [
          { say: "What do they call you?", back: "Weather. *She’s trying so hard not to laugh.* “What’s the weather?” “Clear till noon.” They’ve a slate! I sneak in and change it. They think it’s an omen.", later: "The slate said “storms” today. I’d done nothing! So I came in singing and gave everyone a honey cake. You’ve never seen men so frightened." },
          { say: "I’m scared of Auntie too", back: "So you should be. She’s had three marriage proposals. From people I’d mended ploughs for! Not me. The hammer." },
        ],
      },
      {
        id: "yanming_silk",
        line: "Somebody’s sent me a silk handkerchief. Embroidered! What’s it FOR, Sovereign? I sneezed near it and it caught fire.",
        replies: [
          { say: "You look sorry about it", back: "I am! It had a little duck on it! *She shows you a scorched corner with half a duck.* I’ve got him in my apron. I can’t throw him out. He’s been through something.", later: "I’ve set that half a duck in brass. He’s over the forge door. New lads have to salute him. Don’t ask me how it started." },
          { say: "Who’s sending you ducks?", back: "Ooh. *She leans her chin on her fist, thrilled.* Do that again. That voice. It was the harvest guild, for the ploughshares, all nine of them signed it. But do the voice again." },
        ],
      },
      {
        id: "yanming_song",
        line: "I sing when I’m hammering. Everyone’s very kind about it. Then today the youngest lad says, “Mistress, my mam says I’m not to learn the words.” I’ve been singing it for thirty years! It’s about a miller!",
        replies: [
          { say: "Sing me the miller", back: "Ha! All of it? There’s nineteen verses, and he’s only got his trousers on in the first two. Shut the door. No, the OTHER door as well.", later: "You’ve been humming the miller. I heard you! In front of an ambassador! I nearly burst. He tapped his foot!" },
          { say: "What’s it actually about?", back: "Grinding corn. *She stops. You watch thirty years of verses go past behind her eyes.* …Oh, DA. He taught me that when I was SIX!" },
        ],
      },
      {
        id: "yanming_bench",
        night: true,
        line: "You know I can’t look at the long bench any more? Had a buyer in today, very serious, and he sat right THERE, and I went the colour of a poker. Told him it was the heat. It was, in a way.",
        replies: [
          { say: "We should do it more harm", back: "Oh, should we. *Her laugh drops right down low, and she hooks a finger in your belt.* I bolted the legs to the floor this afternoon. I thought, Ming, plan ahead.", later: "The bolts held! I checked this morning. One’s a bit bent. I left it. A smith should be proud of her tests." },
          { say: "Did you sell him anything?", back: "Four sabres and the bench! No! Ha! Not the bench. *She plants herself in your lap, warm and heavy.* He offered good money. I said it’s got sentimental value. I said it’s got DENTS." },
        ],
      },
    ],
    asks: [
      {
        id: "yanming_ask_worst",
        title: "The worst thing you ever made",
        text: "Oh, no. *She’s laughing before she starts.* A warlord. No names. Very grand, seven feet tall. He’s heard I’m the best in the Wastes, and he wants a chamber pot. Bronze! With his crest! So I do it properly. I pour it like a bell. And it was a BEAUTIFUL pour, Sovereign. Not a bubble. First night he used it, they heard it in three valleys. Bong. The garrison stood to arms! He couldn’t send it back, he’d have had to say why. It’s in a temple now. They ring it at new year.",
      },
      {
        id: "yanming_ask_clock",
        title: "What you’d make with no orders",
        text: "A clock. Don’t laugh. For the square at Furnace Town, up where the kids can see. With a door in the front, and on the hour it opens, and out comes a little iron man, this high, big arms, belly on him. And he hits a little anvil. Once for one, twice for two. And at noon he stops halfway, and wipes his forehead, and has a drink. *She does it with her own mug. She’s got the whole gesture.* That’s it. That’s all he does. He’d have Da’s ears. I’ve drawn the ears about forty times.",
      },
      {
        id: "yanming_ask_shy",
        title: "What makes you shy?",
        text: "Me? Nothing! …Clean hands. Other people’s. I’m all right in here, I’m a giant in here. But you put me at one of those long tables with the white cloths and I keep mine in my lap the whole night. I’ve eaten nothing at four feasts. I go home and have a pie. Once a lady asked to see my rings, and I said I’d left them off, and I haven’t got any rings, Sovereign, I’ve got a burn that looks like one. *She turns them over on the table between you.* I don’t do it with you. I only just noticed that.",
      },
      {
        id: "yanming_ask_dark",
        night: true,
        title: "What do your hands know?",
        text: "Ha. That’s a question. *She blows out the nearest lamp.* You learn to read heat in the dark. Da made us. You shut the shutters and hold your palm just off the metal, and you know. Too cold, too hot, now. So I shut my eyes, with you. First night. I went all over, just off the skin, just the heat coming up. *Her palm moves down your chest, a hair away, not touching.* I know where you’ve been hurt. I know where nobody’s been kind. And I know exactly where it’s ready. There. Hold still. Now.",
      },
    ],
    hers: [
      {
        id: "yanming_her_made",
        line: "I won! So. What’s the first thing you ever made with your own two hands? Everyone’s got one. Mine was a nail. It was more of a comma.",
        replies: [
          { say: "A whistle. It didn’t whistle", back: "They never do! *She slaps your arm, delighted.* You’ve got it still? No? We’ll make another. Two holes. I’ll do the blowing, you do the swearing.", later: "I’ve cut you some willow for that whistle. It’s soaking in the trough. The lads think I’ve gone soft. I put Auntie down and they stopped." },
          { say: "A promise. I kept it", back: "Oh. *Her whole face changes.* That’s good work, that. Better than a nail. You can’t drop it on your foot, but it’ll hold a roof up." },
        ],
      },
      {
        id: "yanming_her_laugh",
        line: "Who makes you laugh? I mean the bad kind, where it hurts and something comes out of your nose. I want a name. I want to know who I’m up against!",
        replies: [
          { say: "You. You and your stories", back: "Me? It’s the chamber pot, isn’t it. The warlord’s. The one that went bong. *She only whispers it, and that’s the pair of you finished.* Oh, stop, there’s ale up my nose!", later: "Bong. *She waits.* Ha! Look at you! I’ve been saving that all day. I nearly said it at a funeral." },
          { say: "Nobody, for a long while", back: "Well, that won’t do. *She rolls up her sleeves as if it’s a job of work.* Right. There’s this miller. And I should warn you, I do the voices." },
        ],
      },
    ],
    peek: {
      offer: [
        "Prize! You’ve earned it. I’m going to go and put something on for you, and there’s not an apron in the lot. Well. There’s ONE apron. It’s only an apron. What’ll it be?",
        "Right, close your mouth, you’ve won something. I’ve been to the market, and I wasn’t buying fish. Tell me which, and I’ll go and see if I can do it up. I’m braver than I look in at least two of them.",
      ],
      after: [
        "Ha! Well? Say something, I’m going to burst! That’s my good side. That’s my good everything. ...You like it. Look at you, you’re cherry-red.",
        "I was going to look wistful. I practised it, on a ham. Then I saw your face, and I got the giggles. *She does one slow turn, wiping her eyes.* Turned out all right, didn’t it?",
      ],
      hints: ["Only the apron", "What I bought instead of fish", "Something that might not do up", "Second helpings", "What I wear to bed, near enough", "Never you mind. Budge up"],
    },
  },

  /* ============================================================ Tie Shan */
  {
    id: "tieshan",
    pick: { pitch: "Pitch-pot. Good. Small pot. Big hands. This’ll be funny, Sect Master." },
    greet: {
      first: "You want me to sit there. *He knocks twice on the chair, listens, and shakes his head.* No. I’ll take the floor, Sect Master. I’ve killed four chairs. One was an elder’s. He was in it.",
      day: [
        "Brought stew. It’s a small pot. Feeds nine. Eat what you can and I’ll finish it.",
        "Goat followed me. She’s all right. She’ll just watch. Don’t put your sleeve near her.",
        "Quiet on the wall, Sect Master. Too quiet. Then I remembered that’s what we were after. So I came here.",
      ],
      soon: ["Back. Good. Stew’s not even got a skin on it. Same bowl?"],
      missed: ["Been a while, Sect Master. Kept your bowl washed. Every day. Goat’s been drinking from it. Then I washed it again."],
      afterWin: ["You beat me last time. Told the children. They asked if you’d cheated. Said no. They were disappointed in both of us."],
      afterLoss: ["You lost last time. Thought about it. Next time, bend your knees. That’s all I came up with. Took me two days."],
    },
    checkIn: {
      ask: ["You eaten? *He waits.* That’s one question. Here’s the other. You all right?"],
      moods: {
        good: {
          say: "Both. Yes and yes",
          back: "Hm. *He knocks twice on your shoulder and listens.* Solid. No hollow in it. That’s set my day up, Sect Master. Have a dumpling. For being solid.",
          later: "Knocked on you last time. Sounded good. Been telling people. They don’t ask me what I mean any more.",
        },
        tired: {
          say: "I need to put it down",
          back: "Then put it down. *He moves, all of him, until he’s between you and the door.* I’m here. Nothing gets past. That’s all I’m good for, but I’m very good at it. Sleep.",
          later: "Three people came to see you while you slept last time. I looked at them. They remembered other things to do.",
        },
        rough: {
          say: "Bad day. No appetite",
          back: "*He says nothing. He fills the bowl, puts it by your hand, and sits. After a long while:* Don’t have to eat it. It’s just so your hand’s warm.",
          later: "You ate half, last time. After I’d stopped looking. Saw the bowl. That’s good. Half’s good, on a bad day.",
        },
      },
    },
    quips: {
      yours: ["Hm. Well laid.", "That’ll hold. Bother.", "Good. Do that when I’m not playing."],
      hers: ["Went in. *He looks behind him.* Who did that?", "Slow hand. Like trout.", "Didn’t break it. Better than last time."],
      think: ["Goat thinks you should go left.", "No hurry. Walls don’t.", "You’re thin. Not a remark on the game."],
      ahead: ["Sorry, Sect Master. I’ll get you more stew."],
      behind: ["Been worse. Three days, once. No stew."],
    },
    lost: [
      "You win. *He knocks twice on the table.* Good. Now you’re cheerful, so you’ll eat.",
      "Lost. Goat’s disgusted. Look at her.",
    ],
    won: [
      "I won. *A pause long enough to build something in.* What do I do now?",
      "Hm! That’s one. I’ve got one. I’ll stop there, Sect Master. It’s a good number.",
    ],
    draw: ["Nobody through. That’s not a draw, Sect Master. That’s a wall. Best result there is."],
    talks: [
      {
        id: "tieshan_plaits",
        line: "Four sisters, Sect Master. One brother. They needed somebody to practise on. So I can plait. Fishbone, crown, six-strand. The little Redcinder girls found out. There’s a queue now. Before dawn.",
        replies: [
          { say: "Six-strand? Show me", back: "On you? *He looks at your hair the way he looks at a wall.* Not enough to hold a crown. Could do a rope. Sit. Don’t move. Keep the bowl level.", later: "Found your ribbon, Sect Master. Blue one. You left it. I’ve told nobody you kept the plait in until supper." },
          { say: "Which sister was the bossy one?", back: "All of them. *Deadpan.* I held a breach three days against monsters. It was restful. They never once said, “Sit still, Shan.”" },
        ],
      },
      {
        id: "tieshan_beard",
        line: "We had a goat in the legion. Captain Beard. Real rank. Somebody did it for a joke and the clerk wrote it down. So then the lieutenants had to salute him. Best officer I ever served under. Never gave a bad order.",
        replies: [
          { say: "Did he ever give any order?", back: "One. Grey Ford. Wouldn’t cross a bridge. Sat down on it. We went round. *He holds up a hand and drops it flat.* Bridge went that night. So we listened, after that.", later: "Been thinking of Captain Beard since we spoke. I’ve had a word with the oldest gate goat. She’s sergeant now. It’s gone to her head." },
          { say: "I should promote a goat", back: "You’ve elders worse, Sect Master. *He keeps a perfectly straight face.* I’m not naming any. I’m just looking at the hall." },
        ],
      },
      {
        id: "tieshan_almanac",
        line: "I’ve got one book. Farmers’ almanac. Forty years old. I read it every winter. I know the weather for a year that’s gone. There’s a bit about a pig that gets me every time.",
        replies: [
          { say: "Tell me about the pig", back: "It got out. *He stops. His mouth is not quite steady.* They looked everywhere. Whole village. She was in the bed, Sect Master. With the farmer’s wife’s hat. …No. That’s it. That’s all. She had the HAT on." },
          { say: "I’ll find you a second book", back: "What if it’s not as good? *He’s really troubled by it.* Is there one with a pig? Doesn’t have to be the same pig.", later: "Read that book you sent. No pig. Good duck, though. Cried at the duck. Yan Feiyan asked what was wrong. I said onions." },
        ],
      },
      {
        id: "tieshan_door",
        line: "My room’s got a door. Never shut it. Thirty years of doors, Sect Master, shutting them on things. Now I leave it open and a cat comes in. Then the goats. Then the children. Woke up with ten of them. Couldn’t move my arms.",
        replies: [
          { say: "Sounds terrible", back: "It was. *He’s beaming; you’ve never seen so many of his teeth.* One of them had cold feet. Put them on my neck. I lay there till noon, Sect Master. Never did that before. Noon." },
          { say: "I’ll have a bigger bed built", back: "Hm. *He measures the air with his hands, wide, then wider.* Low. So nobody falls out. I’ll do the frame. You’d do a wonky frame.", later: "Bed’s done. Four of us carried it. Holds fourteen. Goat got in first and wouldn’t shift. So it holds thirteen." },
        ],
      },
    ],
    asks: [
      {
        id: "tieshan_ask_joke",
        title: "Tell me a joke, Tie Shan",
        text: "I’ve got one. The ladder comes to the wall. It’s a siege. Night. And the ladder leans on the wall. And the wall says… *His shoulders have started to go.* The wall says… wait. Wait, Sect Master. The wall says, “Not tonight. I’ve got a headache.” *He is crying. The floor is shaking. It takes a good while.* Bai Zhan told me that nine years ago. I’ve told it at two weddings. I’ve never once got to the end without stopping. Did I do it right?",
      },
      {
        id: "tieshan_ask_sea",
        title: "Somewhere you’d like to go",
        text: "The sea. Never seen it. Fellow in my line was from there. He’d talk about it on watch. I said, how wide? He said it doesn’t stop. I said everything stops. He said no, Shan. You stand there, and it comes at you, and it comes at you, all day, all night. And I said, how do you hold it? And he laughed. He said you don’t. You take your boots off. *He turns the empty bowl in his hands.* I think about that. All my life I’ve held things. I’d like to go and stand in front of one I don’t have to.",
      },
      {
        id: "tieshan_ask_cook",
        title: "Who taught you stew?",
        text: "Nobody. I burnt it for a year. We’d a cook at the first fort, and he died, and somebody had to. I was biggest, so they thought I’d know about food. First night I boiled the rice in the wash copper. With the washing. *He considers this.* They ate it. They were very quiet. One lad found a sock. Next night an old sentry comes in, doesn’t say anything, and puts one onion on the table. Night after, a carrot. He never told me a thing. He’d just look at the pot, and look at me, and put something down. That’s how I teach recruits. ",
      },
      {
        id: "tieshan_ask_afraid",
        title: "What frightens a man your size?",
        text: "Small things. Eggs. Tea cups. Those chairs with the thin legs. Yan Ming gave me a chick to hold once. Yellow. It sat there in my hand, and I could feel its heart going, and I thought, Shan, if you sneeze, that’s the end of it. I didn’t breathe. She thought I’d died. *He holds out the hand, enormous, cupped round nothing.* It went to sleep. Right there. I stood in that yard till dark. I’ve held gates, Sect Master, with the whole Wastes on the other side. I never held anything that hard.",
      },
    ],
    hers: [
      {
        id: "tieshan_her_dish",
        line: "I won, so I ask. What did your mother cook? Or whoever it was. Somebody fed you. I want to know what. For the pot.",
        replies: [
          { say: "Turnip soup. Thin, but hot", back: "*He nods slowly, as if you’ve handed him something breakable.* I can do that. I’ll do it thin. People always want to make it better. It wasn’t better. It was that.", later: "Made it. The turnip soup. Thin. Don’t say if it’s wrong, Sect Master. I’ll look at your face and do it again." },
          { say: "I don’t remember anyone", back: "Hm. *He knocks twice on the table, gently.* Then it’s me. I’ll be it. Late start. Doesn’t matter. What do you want tomorrow?" },
        ],
      },
      {
        id: "tieshan_her_wall",
        line: "Who stands behind you, Sect Master? I know who stands in front. That’s you. Everybody’s in front of somebody. I’m asking about the back.",
        replies: [
          { say: "You do, as far as I can tell", back: "*He takes that in without moving. Then he gets up, goes round behind your chair, and sits down there on the floor with his bowl.* Right. Carry on.", later: "I’ve moved my bed roll, Sect Master. Two doors down from yours. Behind. Doesn’t mean anything. Better for the goats." },
          { say: "Nobody. I prefer a wall", back: "I AM a wall. *It takes you both a moment.* That was a joke. That’s two. I’ve got two jokes now, Sect Master." },
        ],
      },
    ],
  },
];
