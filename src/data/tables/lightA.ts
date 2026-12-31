// The lighter tables, first half: a round of pitch-pot and a few words with Lin Yue, Ye Wan'er, Su Qingxue, Shen Lian,
// Bai Ruoxi, Gu Qingcheng, Su Tang and Lu Chen (format and lengths: types.ts).
import type { TableWords } from "./types";

export const LIGHT_A: TableWords[] = [
  {
    id: "linyue",
    pick: { pitch: "I wrapped the arrow tips in lint, Senior Brother... I have only so many bandages, and you throw very hard." },
    greet: {
      first: "You want to sit with me? Just... to play? Nobody’s ill? *She puts her medicine box down, then picks it up again.* Sorry. I’ll keep it by my foot. I play better when it’s near.",
      day: [
        "I brought ginger candy. The winner gets the big piece, and the loser gets... well, also a big piece. I couldn’t choose.",
        "Your colour’s better than yesterday, Senior Brother. I wasn’t looking. I mean, I was, but only medically.",
        "Sit, please. An auntie gave me pickled radish again. That’s eleven jars. I don’t know how to tell her I don’t like radish.",
      ],
      night: ["I finished my rounds early, {name}. Everyone is well. Nobody needs me until morning... *She loosens her braid.* So I’m only yours tonight. Is that all right?"],
      soon: ["Back already? I still had your cup warm. I wasn’t hoping. I was... keeping the temperature steady."],
      missed: ["You were gone for days. I rolled every bandage we own, then unrolled them and began again. Sit down, please, and let me look at you."],
      afterWin: ["I practised since last time. The orderlies saw me. One of them clapped, and I hid in the linen room."],
      afterLoss: ["You weren’t letting me win last time, were you, Senior Brother? I felt guilty all night. And a little bit wonderful."],
    },
    checkIn: {
      ask: ["How do you feel today, Senior Brother? Not ‘fine’. Everyone says ‘fine’. I once had a man say it with an axe in him."],
      moods: {
        good: {
          say: "Truly well. It was a good day",
          back: "Really? *She checks your wrist anyway, and her whole face softens.* Oh. It is. Nice and slow. I want to write that down and paste it over my bed.",
          later: "Your pulse was lovely last time, Senior Brother. I’ve been comparing everybody else’s to it. They’re all very disappointing.",
        },
        tired: {
          say: "Tired to the bone, honestly",
          back: "Thank you for saying it. Then we’ll play slowly, and you’ll drink this, and if you doze off I’ll move your hand for you. I’ll be fair. Mostly.",
          later: "Did you sleep, after last time? I put chrysanthemum by your door and tiptoed so quietly that I walked into the door.",
        },
        rough: {
          say: "It was a bad day",
          back: "Then you needn’t be anyone’s Sovereign here. *She turns her palm up on the table and leaves it there.* You can tell me, or you can just hold on. Both work. I’ve seen it.",
          later: "I thought about your bad day, Senior Brother. I couldn’t mend it, so I made soup. It’s the same feeling, only hotter.",
        },
      },
    },
    quips: {
      yours: ["Oh! That was beautiful. Wait, that’s bad for me.", "How is your hand so steady? Did you eat breakfast?", "Su Tang would have shouted. I’m shouting inside."],
      hers: ["Did I...? I did! Sorry! No, I’m not sorry.", "Please don’t look so proud of me, I’ll lose count.", "Healers have steady hands. It isn’t luck. It’s a little luck."],
      think: ["You frown when you concentrate. I have an ointment for that.", "Take as long as you like. I’m very happy here.", "Hm... no. Hm. Sorry, am I humming?"],
      ahead: ["I’m winning. Should I stop? I don’t want to stop."],
      behind: ["It’s all right. I’ve nursed worse cases than this one."],
      night: ["Your sleeve keeps brushing my knee. Please don’t fix it.", "I forgot the score. It was your fault, {name}."],
    },
    lost: ["You won! I’m so glad. Is that odd? I think I like your face winning more than I like mine.", "That was fair and I’ve no wounds to treat, so... shall I just look at you for a moment?"],
    won: ["I won? *She covers her mouth with both hands.* Don’t tell Su Tang. No, do tell her. Tell her twice, she’ll say she misheard.", "Oh no. I mean, oh good! I’m sorry, Senior Brother. I’m really not sorry at all."],
    draw: ["Nobody lost. That’s my favourite way for things to end. Nobody ever believes me when I say so."],
    talks: [
      {
        id: "linyue_radish",
        line: "Eleven jars of radish, Senior Brother. I smiled once. Once! Now the auntie brings one every market day, and says I’m too thin, and I say thank you. How do people say no?",
        replies: [
          { say: "I’ll eat them for you", back: "You would? All eleven? *She looks at you as if you had offered to fight a dragon.* You don’t know what’s in jar seven. I think it may have started breathing.", later: "Jar seven moved on its own last night, Senior Brother. I’m releasing you from your promise. I couldn’t have it on my conscience." },
          { say: "Practise on me. Tell me no", back: "No... thank you? No, please. No, if it isn’t any trouble? *She hides her face.* I’m so bad at it. Ask me for something I don’t want to give you. Oh. That’s the difficulty.", later: "I said no to someone, Senior Brother! The porter asked if I minded waiting. I said ‘no’. It counts. I’ve decided that it counts." },
          { say: "Maybe she just likes feeding you", back: "I never thought of that... Her daughters all married away. Oh, now I shall have to like radish. I’ll start with a very small piece, and a very large cup of tea." },
        ],
      },
      {
        id: "linyue_herbal",
        line: "If you see me reading the big green herbal and going pink... it isn’t the herbs. Su Tang glued a romance inside the cover. The hero has a scar and terrible manners. I’m on chapter nine.",
        replies: [
          { say: "What happens in chapter nine?", back: "He carries her over a stream. That’s all! It’s only a small stream, she could easily have walked. *Very quietly:* I read it four times.", later: "Chapter ten, Senior Brother. There’s a bigger stream. I thought you’d like to know. No reason." },
          { say: "Does he sound familiar at all?", back: "No! He’s much ruder than you. And shorter. And nobody’s ever brought him soup, so really it’s no wonder. I keep wanting to climb in and check his pulse." },
        ],
      },
      {
        id: "linyue_bell",
        line: "I’d like a little house by the road one day, with a bell on a string low enough for anybody to reach. You ring it, I come. No coins, no questions about whose side you’re on. Is that foolish?",
        replies: [
          { say: "How low should the bell hang?", back: "Low enough for a child to reach. Or for someone crawling. *She stops, surprised at how fast she answered.* I’ve thought about it rather a lot, haven’t I?", later: "I bought the bell. It’s only a goat bell, it goes ‘clonk’. It’s under my pillow until it has a door." },
          { say: "You’d never sleep again", back: "I’d sleep in the afternoons! With a sign. ‘Back at four. If you’re bleeding, ring anyway.’ You see? I’ve learned about limits. Shen Lian is very proud." },
          { say: "I’d ring it every evening", back: "With what wrong with you? *She waits, and the colour climbs to her ears.* Oh. With nothing wrong. Then I’d have to put the kettle on instead, Senior Brother." },
        ],
      },
      {
        id: "linyue_rounds",
        night: true,
        line: "I know where every one of your scars is now. I could draw them. I did draw them, actually... for the medical record. Then I found I’d drawn the rest of you too, and the record’s hidden under my mattress.",
        replies: [
          { say: "I’d like to inspect that record", back: "You can’t, I shaded it! *She is scarlet, and she is also moving her stool closer.* You could let me check it against the original, {name}. I may have guessed at some parts.", later: "I corrected the record, {name}. It’s very accurate now. I’ve had to put a lock on it, and I keep checking the lock." },
          { say: "Which one do you like best?", back: "This one. *Her fingertip finds it through the silk without looking.* It healed well because you let me look after it. You’d only known me a little while. You held so still for me." },
        ],
      },
    ],
    asks: [
      {
        id: "linyue_acorns",
        title: "The games you played, small",
        text: "Hospital. I know... I’m sorry, it’s exactly what you’d guess. I had nineteen acorns, and every one of them had something wrong with him. I tucked them up in a row in moss blankets and went round at dusk with a leaf for a lantern. One of them wouldn’t get better, whatever I did. I was so upset that I planted him, for his funeral. He came up the next spring! I was unbearable for weeks. I told everyone I could cure death. It’s a big tree now, Senior Brother. Somebody’s put a swing on my patient.",
      },
      {
        id: "linyue_lie",
        title: "The lie you tell most",
        text: "‘This won’t taste bad.’ I say it ten times a day, and I look them right in the eye. Everybody thinks I’m too gentle to lie, so it works on generals. Do you know, Han Feng cried? One spoonful, and a tear went straight into his beard, and he told me in this tiny voice that it was delicious, because he didn’t want to hurt my feelings. *She presses her lips together, and loses.* So then I had to give him the second spoonful. He’d said he liked it...",
      },
      {
        id: "linyue_angry",
        title: "When you last lost your temper",
        text: "Oh, please don’t tell. It was a merchant, he sold chalk as fever powder, and he said the poor couldn’t taste the difference. I didn’t shout. I don’t know how. I asked him to sit down because he looked unwell, and he said he felt perfectly fine, and I said ‘are you quite sure?’ very kindly, and kept looking worried at his left ear. He sold his stall by sunset and went on a pilgrimage. There was nothing wrong with his ear at all, Senior Brother. I still don’t feel sorry. Is that what it’s like, being you?",
      },
      {
        id: "linyue_asleep",
        title: "What you do while I sleep",
        night: true,
        text: "I count your breaths. You knew that. But around forty I stop being a healer about it. I look at your mouth. I think about waking you, and I tell myself no, he’s tired, he needs rest, any physician would say so. And then sometimes... I drop something. On purpose. A slipper. *She looks at the table, burning.* And you open your eyes and lift the quilt for me without asking a thing, and I have never once told you it wasn’t an accident. It’s been the same slipper every time, {name}.",
      },
    ],
    hers: [
      {
        id: "linyue_h_sick",
        line: "I won, so you have to answer truthfully. When you’re hurt, really hurt, do you come to me first? Or do you walk about for a day pretending, and hope I won’t see?",
        replies: [
          { say: "I pretend. You always see", back: "I do. You hold your cup in the other hand. I wasn’t going to tell you, because now you’ll stop doing it and I’ll have to find a new way to know.", later: "You held your cup in the proper hand all this time, Senior Brother. I’ve been so relieved. I’ve been watching your cup for days." },
          { say: "From now on, you first", back: "Say it again? No, don’t, I’ll cry on the table. *She holds out her smallest finger, very seriously.* There. That’s binding. I’ve treated breaks in that finger, it’s stronger than people think." },
        ],
      },
      {
        id: "linyue_h_treat",
        line: "My question is only a small one. When you were ill, before all this, who sat with you? What did they bring? I’d like to know what I’m being compared with.",
        replies: [
          { say: "Nobody sat with me, mostly", back: "Then I’ve no competition. *She says it lightly, and her hand is already on your sleeve.* That’s a terrible thing to be glad about. I’m not glad. I’m only bringing two blankets next time.", later: "I put a second stool in the sickroom. It’s for whoever’s sitting with you. It’s mine, I mean. I’ve embroidered it so nobody argues." },
          { say: "Someone who sang very badly", back: "Oh, that’s the best kind. If you’re well enough to wince, you’re well enough to mend. I shall ask Su Tang to teach me how to be flat." },
        ],
      },
    ],
    peek: {
      offer: [
        "You won so nicely, and I... I’ve bought something, {name}. I’ve bought more than one. I keep them under the winter blankets. If I went behind the screen, which would you... would you like to say? Quickly, or I’ll faint.",
        "*She’s standing with her back against the linen cupboard, as if it might open.* It’s good for the patient’s circulation. That’s what I’ll say if anyone asks. What shall I put on for you? Choose, before I’m sensible.",
      ],
      after: [
        "You went quiet. Is that a good quiet? *She peeks between her fingers.* Oh. I’ve seen that look on you. That’s a very good quiet.",
        "I chose it myself, {name}. The shopkeeper asked if it was a gift. I said yes. I didn’t say who was the wrapping.",
      ],
      hints: ["The one under the winter blankets", "Something I can’t hang out to dry", "What I nearly took back to the shop", "Something soft, for a hard week", "The one that isn’t like me at all", "Oh... you’d better let me choose"],
    },
  },

  {
    id: "waner",
    pick: { pitch: "Ooh, sharp little arrows and a helpless vase~ Finally, a drama with a decent victim. After you, my saint." },
    greet: {
      first: "You, me, a table between us. Do you know how many bad plays begin this way, my saint? Someone always ends up poisoned or married~ *She pours two cups and swaps them, twice.* Drink. I’ve lost track myself.",
      day: [
        "There you are. The scene was dying without you~ I’d started flirting with the furniture.",
        "Sit where the light falls. No, a little left. There. Now you look guilty of something~",
        "I brought salted melon seeds. I throw them at bad acting. Do try to be sincere, my saint, I’ve only the one bag.",
      ],
      night: ["Doors shut, lamps low, no audience. *She lays a gold hairpin on the table.* One for every point I lose, {name}~ I do hope I’m dreadful."],
      soon: ["An encore already? Darling, the seats are still warm. So is my cup. So am I~"],
      missed: ["Days, my saint. I had to make my own trouble, like a peasant. Two elders resigned and nobody even wrote a song about it."],
      afterWin: ["Ah, the man who beat me. I’ve told everyone you cheated~ Your reputation has never been better. You’re welcome."],
      afterLoss: ["Come to be humiliated again? I love a revival~ The critics said my last victory was cruel, tasteful and too short."],
    },
    checkIn: {
      ask: ["Drop the smile a moment, my saint, it’s lovely, but I know the actor. How was today, really? I’m asking from backstage."],
      moods: {
        good: {
          say: "Good. Better than I expected",
          back: "Oh, how unfashionable~ A happy villain. *Her eyes have gone warm, and she lifts her fan a beat too late to hide it.* Tell me the best part slowly. I collect them, you know. Yours, I mean.",
          later: "I stole your good day, my saint. I told it to myself in the bath with better lighting. You were magnificent in it~",
        },
        tired: {
          say: "Tired. The mask gets heavy",
          back: "Then hang it on the chair, darling, it can watch. *She moves your cup within reach and her voice loses its lilt.* You needn’t be charming here. I’ll do both parts. I know yours by heart.",
          later: "You look less like a tragedy today~ Did you rest? I frightened off three people at your door. One of them was only delivering turnips.",
        },
        rough: {
          say: "Badly. I’d rather not perform",
          back: "Then the curtain’s down. *She folds her fan and puts it away in her sleeve, all the way.* Names, or silence? I’m good with either. I’ll have you know I’ve cancelled a very promising scandal to sit here.",
          later: "Your bad day, {name}. I didn’t make a joke of it to anyone. I want that noted. It nearly killed me~",
        },
      },
    },
    quips: {
      yours: ["Rude. Do it again~", "Did you see that, imaginary audience? He’s showing off for me.", "Hm. The hero is supposed to miss once first, darling."],
      hers: ["Curtain. Applause. Flowers, preferably stolen.", "Oh, did that hurt? Let me look sorry~", "I meant to do that. I always mean to, afterwards."],
      think: ["Take your time, my saint. I’m looking at your throat.", "I’m not distracting you. This is simply how I sit~", "Someone in the corridor is listening. Say something wicked."],
      ahead: ["The villainess is winning. Somewhere a poet has dropped his brush~"],
      behind: ["This is only the second act, darling. I always bleed prettily in it."],
      night: ["That’s another pin. My hair’s nearly down, {name}~", "Your foot is on mine. Leave it. It’s the best line tonight."],
    },
    lost: ["Beaten~ Give me a moment, I want to swoon properly. There. Did you see the wrist? It’s all in the wrist.", "You won, my saint, and you were gracious about it. Disgusting. Three stars."],
    won: ["I win! Weep a little, won’t you? No? *She sighs behind her fan.* You never give me anything to work with~", "Victory. I’d make a speech, but I wrote it before we sat down and it’s eleven pages."],
    draw: ["Neither of us? Darling, that isn’t an ending, that’s an interval~ Buy me something sticky and we’ll come back."],
    talks: [
      {
        id: "waner_openings",
        line: "I keep a list of the first words heroes say to me, my saint. ‘Unhand her, witch.’ ‘Your evil ends tonight.’ One poor lamb forgot his and shouted ‘Good evening!’ He’s my favourite~",
        replies: [
          { say: "What did you say back?", back: "‘Good evening.’ What else? We discussed the weather over his drawn sword for ten minutes~ He sends me a card at New Year. His mother signs it too.", later: "Good Evening wrote again, my saint! He’s given up vengeance and keeps bees. I take full credit. He enclosed honey~" },
          { say: "Where did mine rank?", back: "Yours? You looked straight at me and said nothing for a whole breath. *Her fan stops.* No one had ever not said something at me before. I underlined the blank space~" },
        ],
      },
      {
        id: "waner_congee",
        line: "I tried to make congee this morning, darling. Rice and water. A child can do it. The cook has asked me, in writing, never to enter the kitchen again, and the pot has been given a small funeral.",
        replies: [
          { say: "Who were you making it for?", back: "Nobody. *Too quickly.* A person who skips breakfast and thinks I don’t notice. It was going to be a very cutting gesture, and instead there was smoke~", later: "I’ve progressed to boiling an egg, my saint. It exploded, but only a little. The ceiling says it’s my best work yet~" },
          { say: "I’d have eaten it anyway", back: "You’d have died, and I’d have looked so guilty~ *She studies you over the fan’s edge.* You would, though, wouldn’t you? Idiot. Never change a line." },
          { say: "Stick to poisons", back: "But that’s the insulting part! I can brew forty poisons blindfolded and every one of them tastes better than that congee. Two of them have a lovely texture~" },
        ],
      },
      {
        id: "waner_whistle",
        line: "Here’s one nobody would pay for, my saint: I can’t whistle. Not a note. I was once meant to whistle the signal for a palace robbery, and I had to say ‘whistle’ out loud.",
        replies: [
          { say: "Please tell me it worked", back: "Perfectly! The guard laughed so hard that he sat down, and we walked straight past him with the emperor’s teapot~ Never underestimate a bad performance given with conviction.", later: "Listen~ *She purses her lips. There is only air.* I’ve been practising since you laughed at me. I think that one frightened a moth." },
          { say: "I could teach you", back: "Could you? You’d have to watch my mouth very closely, darling. For hours. Under a good lamp~ How dreadfully dull for you. When do we begin?" },
        ],
      },
      {
        id: "waner_script",
        night: true,
        line: "I wrote tonight out in advance, {name}. I enter, I tease, you resist for a page and a half. *She slides closer along the bench.* Then I lost the page and a half. Shall we just go on from where it burns~",
        replies: [
          { say: "I hadn’t planned to resist", back: "No, you never do any more, and it ruins my pacing~ *Her mouth is at your ear now, and the purr has a catch in it.* Come here, then. Slowly. I want it to run long.", later: "I’ve rewritten the scene since last time, {name}. It opens later, closes much later, and there’s hardly any dialogue~" },
          { say: "Read me your best line", back: "‘Stay.’ That’s all of it. *She looks almost cross.* I had eleven pages of silk and wit, and every draft kept coming down to that one. Don’t you dare review it." },
        ],
      },
    ],
    asks: [
      {
        id: "waner_role",
        title: "The part you’d love to play",
        text: "The neighbour. Don’t laugh, my saint~ In every play there’s a woman with a basket who comes on in act two and says, ‘Lovely weather, have you heard about the baker?’ and goes home. No curse. No dagger. Nobody writes her a death. I used to watch her in the wings, taking off her shoes and eating a bun, while the rest of us were busy being stabbed. One night only, darling. I’d want a really good basket. I’d want radishes in it. And you may sit in the front row and be bored to tears by how happy I am.",
      },
      {
        id: "waner_prank",
        title: "Your pettiest revenge",
        text: "There was an elder who called me a common actress at a banquet. A lesser woman would have used poison~ I hired nine beggars. For a year, wherever he went, one of them would look up, gasp and say, ‘Is it really you?’ and hurry off weeping. He never found out who he was supposed to be. He had his bloodline checked. He bought a new hat. At last he took me aside, grey as porridge, and asked whether I knew what he had done. *She folds her fan, content.* I told him that he knew very well.",
      },
      {
        id: "waner_soft",
        title: "What makes you truly cry",
        text: "Curtain calls. Horrible, isn’t it? Murder, betrayal, a mother’s last letter, I sit there cracking melon seeds. Then it’s over and the dead get up and hold hands, and the villain is standing beside the girl he strangled and they’re both smiling, and she has paint on her nose... *She waves her fan rather hard.* I’m gone, darling. Streaming. I tell people it’s the lamp smoke. I think it’s that nobody stays dead and nobody stayed angry. If you ever mention it, I’ll say you wept first~",
      },
      {
        id: "waner_undress",
        title: "The compliment you kept",
        night: true,
        text: "You won’t remember it. You’d been half asleep, my hair was in your mouth, my paint was all over your pillow, and I got up to fix my face before you could see it. I always did, before you. You caught my wrist and said, ‘Leave it, it’s you.’ Then you started snoring, you brute. *She says it to the cup, very low.* I’ve been called ravishing in nine dialects by men holding knives and flowers. I lay there with one eyebrow and thought: well, that’s me finished. Come here, {name}. I’ve barely any paint on.",
      },
    ],
    hers: [
      {
        id: "waner_h_genre",
        line: "The victor asks, the vanquished confesses~ Your life, my saint: comedy, tragedy or romance? And don’t say history. Everybody dull says history.",
        replies: [
          { say: "Tragedy, with excellent jokes", back: "Oh, that’s mine too~ *She taps your cup with hers.* Then we’ll share a stage. You brood upstage, I’ll steal the scene, and at the end nobody will know which of us they came to see.", later: "I’ve been thinking about our tragedy with jokes, my saint. I’ve cut the tragedy. It was slowing down my entrances~" },
          { say: "Romance, since you walked in", back: "*The fan snaps open so fast that it nearly takes the lamp.* You can’t just say things like that at ordinary volume! There’s meant to be rain! Say it again. No, wait, let me get my good side." },
          { say: "Comedy. Look who I live with", back: "Ha! The swordsman, the drunk, the saintess who counts her own sentences... and you in the middle with your tea, pretending not to adore every one of us~ Yes. It’s a farce. Thank heaven." },
        ],
      },
      {
        id: "waner_h_bad",
        line: "I’ve won, so I’ll have a secret. A small, embarrassing one, darling, not a grand one~ What do you do when you’re certain that nobody is watching?",
        replies: [
          { say: "I talk to my tea", back: "Do you? What does it say? *She leans in, enchanted.* I knew it. I heard you through the door telling a teapot it was doing its best. I went away and lay on my floor for quite some time~", later: "Good evening, my saint. Good evening, teapot. I hope he’s been treating you well~" },
          { say: "I practise looking sinister", back: "And? Show me. *She watches your face with enormous care.* Oh, no. No, darling. You look as if you’ve mislaid your keys. We’ll work on the eyebrows, every morning, before breakfast~" },
        ],
      },
    ],
    peek: {
      offer: [
        "A good win deserves a private showing~ I’ve a costume trunk that the theatre never sees, {name}, and I behave in none of them. Name your piece. Choose with your heart. Or lower, darling.",
        "There’s a third act that the censors never passed. *She draws the curtain across, and only one bare hand stays on this side of it.* What am I wearing in it? I’ll watch your face. That’s my fee~",
      ],
      after: [
        "There. That look, hold it~ I’ve played to emperors and never had a house go so quiet. *She takes her bow, very slowly.* The other acts are worse. Win again.",
        "I had a whole entrance planned, with a song in it, and one look at you and I dropped the song~ Shall we skip to the encore, {name}?",
      ],
      hints: ["The costume with no play", "What the censor kept for himself", "My entrance in the last act~", "Something for an audience of one", "What’s under the stage paint", "Let me improvise, darling"],
    },
  },

  {
    id: "qingxue",
    pick: { pitch: "One: this game rewards a still wrist. Two: mine is excellent. Three: you may still withdraw, Sect Master {surname}." },
    greet: {
      first: "Point one: I have never played a game that was not also an examination. Point two: I have asked for the rules in writing. Point three: nobody could find any. *She sits very straight.* I am prepared nonetheless.",
      day: [
        "You are on time, Sect Master {surname}. I had prepared a remark for if you were late. I shall have to keep it.",
        "I have cleared a full hour for this. It appears in my schedule as ‘reconnaissance’.",
        "Point one: sit. Point two: I brought tea. Point three: it steeped for one stick exactly, so drink it now, not when you feel like it.",
      ],
      night: ["Point one: my hair is down. Point two: my sword is across the room. Point three... *She looks at your hands.* You know point three, {name}. Sit closer."],
      soon: ["You have returned within the day. I am not displeased. I am noting it."],
      missed: ["You were absent for several days. I trained. I ate. I trained again. I sat at this table once, for a moment, to inspect it."],
      afterWin: ["I have reviewed my defeat in detail. One: I blinked. Two: you smiled at me beforehand. Three: that ought to be forbidden."],
      afterLoss: ["You lost last time and came back. Good. Azure Peak would call that stubborn. I call it correct."],
    },
    checkIn: {
      ask: ["I am told it is customary to ask how a person’s day was. I find that I also wish to know. Answer in full, please."],
      moods: {
        good: {
          say: "It went well, start to finish",
          back: "I see. *Her shoulders come down by the width of a finger.* I had been holding one or two contingency plans. I shall put them away. One of them involved a great deal of ice.",
          later: "You reported a good day last time. I have looked into it, and I can find no fault. I should like you to have more of those.",
        },
        tired: {
          say: "Tired. Too many people today",
          back: "Then I will not require conversation. I have been told I am restful. It was not meant kindly, but I believe it is true. Drink. I will sit here and be restful at you.",
          later: "You were tired, last time. I spoke to the hall steward about the hour of your first meeting. He has moved it. He was very pale.",
        },
        rough: {
          say: "Poorly. I’m still carrying it",
          back: "One: I am sorry. Two: I do not know what to say, and nobody ever taught me. Three: I am not leaving. *She moves her teacup to your side of the table.* I believe three is the important one.",
          later: "I have thought about what I ought to have said to you last time. I wrote four drafts. They all said ‘I am here’. I am here.",
        },
      },
    },
    quips: {
      yours: ["Correct form. Irritatingly so.", "I saw that. I was meant to see that, was I not?", "Again. I wish to study how you did it."],
      hers: ["That was adequate. You may say it was more.", "One.", "I am not smiling. It is the lamp."],
      think: ["Do not hurry. I am not looking at you. I am looking near you.", "Elder Pei would have had me stand on one leg for this.", "You tilt your head before you decide. It is a weakness. Keep it."],
      ahead: ["I am ahead. I had expected it to feel colder."],
      behind: ["I am losing. Point two: I appear to be enjoying myself. That is absurd."],
      night: ["Your hand is on my knee, {name}. That was a statement, not a complaint.", "I have forgotten what number I was on."],
    },
    lost: ["One: you won. Two: it was deserved. Three: I shall now go and practise in secret, which I have just told you about.", "Defeat. I was taught that it is shameful. It seems to be mostly you, looking pleased. I can bear that."],
    won: ["I have won. *She folds her hands, and her ears are pink.* What does one do now? Is there a form? Nobody at Azure Peak ever stayed for this part.", "Victory. You may congratulate me. Slowly, if you like. I have cleared the hour."],
    draw: ["A draw. Point one: unsatisfying. Point two: it obliges us to meet again. Point three: I withdraw point one."],
    talks: [
      {
        id: "qingxue_foodlist",
        line: "I keep a list of foods I had never tasted before I came down from Azure Peak. Fried dough: excellent. Pepper oil: an assassination attempt. Tomorrow I face something called stinky tofu.",
        replies: [
          { say: "I’ll stand beside you", back: "That is brave of you. I have smelled it from forty paces. One: I hold the bowl. Two: you hold my sleeve. Three: if I fall, tell nobody what it was that did it.", later: "I have eaten the tofu, Sect Master {surname}. It has won. I went back the next day and ate it again, so perhaps I have won." },
          { say: "What’s top of the list?", back: "Porridge with sugar. *A pause.* At Azure Peak we were given it with salt, for discipline. I did not know that it could be otherwise. I sat in your kitchen for some time. Your cook was kind and looked away." },
        ],
      },
      {
        id: "qingxue_braid",
        line: "This is not for general circulation: I can cut a falling snowflake in two, but I cannot braid my own hair. At Azure Peak a junior did it each morning. These days I use a cord, and determination.",
        replies: [
          { say: "Let me try", back: "You have hair experience? *She considers you as she would a doubtful bridge.* One: gently. Two: no comment on the knots. Three: if it is crooked, I shall wear it crooked all day and challenge anyone who looks.", later: "I wore your braid for two days. Point one: it was crooked. Point two: I struck a junior’s name off the sparring list for saying so." },
          { say: "The cord suits you", back: "It does not suit me. It restrains me. *She touches it all the same.* However, I had been considering a blue one. For purely structural reasons." },
        ],
      },
      {
        id: "qingxue_noon",
        line: "What do people do on a morning when nothing is required of them? I was given one last week. I polished my sword, I polished the rack, and then I polished your doorstep.",
        replies: [
          { say: "They sleep until noon", back: "Until noon? Lying down, the whole time? *She is quiet, as if you had told her about the sea.* Does one need permission? No. Do not answer. I heard myself.", later: "I attempted noon. I woke at dawn as usual and stayed there out of pure will until mid-morning. It was the hardest thing I have done this season." },
          { say: "So that was you!", back: "One: it was filthy. Two: you walk in mud like a farmer. Three: I found it unexpectedly pleasant, knowing whose boots they were. You will please disregard three." },
          { say: "They waste it with someone", back: "Waste. *She tests the word like thin ice.* Then I shall need instruction. You seem to have a natural talent for it, Sect Master {surname}. That was praise. I think." },
        ],
      },
      {
        id: "qingxue_cold_hands",
        night: true,
        line: "I was told that frost arts leave the body cold for life. *She takes your hand and sets it against her throat, where the pulse runs quick.* I should like to register a correction, {name}.",
        replies: [
          { say: "Let me check thoroughly", back: "One: yes. Two... *Your thumb moves, and her eyes close.* There is no two. I had an entire list. It was very well ordered, {name}, and you have simply walked through it.", later: "I have told the frost-arts text it is mistaken. I wrote so in the margin. I did not say how I had verified it." },
          { say: "Who told you that?", back: "Elder Pei. She also said that no one would ever wish to test it. *Her fingers tighten over yours.* I find I think of her very often in your bed, {name}, and with great satisfaction. She would be appalled." },
        ],
      },
    ],
    asks: [
      {
        id: "qingxue_swordnames",
        title: "A silly thing you do",
        text: "One: I name my practice swords. Two: they are plain steel, all identical, and nobody else can tell them apart. Three: the grey-hilted one is Auntie. She is reliable, and she disapproves of everybody. There is Little Thief, who slips from the hand, and there is one that has never yet struck true, whom I call the Third Elder. *She inspects the table with great severity.* When a junior asks to borrow a sword, I must decide who would suit them. They suppose that I am weighing their talent. I am thinking: no, not Auntie, she would be so cross with you.",
      },
      {
        id: "qingxue_choir",
        title: "Something you were terrible at",
        text: "The choir. Azure Peak sings the dawn office, three hundred voices, very pure. In my second year the choirmaster walked down the rows, listening, and stopped in front of me. He listened for some time. He then informed me that heaven would prefer it if I moved my lips. *She draws a breath through her nose.* I moved my lips for eleven years. The Saintess, in white, in the front row, the image of devotion, and perfectly silent. Pilgrims wept at me. One: it was a fraud. Two: it is the best joke I have ever told, and until today I had no one to tell it to.",
      },
      {
        id: "qingxue_lamp",
        title: "A custom you secretly kept",
        text: "On Azure Peak, on the longest night, each disciple sets a lamp in a window for someone who will come home. It is only a form; everyone writes the founder’s name. My first year I did not know that, so I asked whose name I should put if I had nobody. The older girls laughed. The gate sweeper did not. He said, ‘Leave it blank, small one. Someone will want it later.’ So I left it blank, every year, and I said it was humility. I have kept the custom here, Sect Master {surname}. It is no longer blank. That is all that I will say about it.",
      },
      {
        id: "qingxue_robe",
        title: "What you do with my robe",
        night: true,
        text: "You were not supposed to know that it is gone. Very well. One: I took it from your chair. Two: I sleep in it when you are away. Three: it smells of ink and cedar for four nights, and by the fifth it smells only of me, and I am unreasonably angry with it. *She lifts her chin, scarlet to the collar.* Four: when you return, I put it back on the chair, folded, so that you will wear it, and it can be made ready again. I have been running this as an operation for some months, {name}. You have been an excellent supply line.",
      },
    ],
    hers: [
      {
        id: "qingxue_h_fault",
        line: "I am permitted one question. I have seven, and I have ranked them. First: what do I do that annoys you? Be exact. I should like to know that someone looks closely enough to be annoyed.",
        replies: [
          { say: "You straighten my collar mid-sentence", back: "It is always crooked. *Her hand has started across the table. She looks at it, betrayed.* I see. I had thought it was three times a day at most. I shall not stop. I merely wished to be informed.", later: "Your collar is crooked. I have said nothing about it since you sat down. I want my restraint acknowledged." },
          { say: "Nothing. I’ve looked closely", back: "That is a poor report and I do not accept it. *She turns her cup by one exact quarter.* You did say that you looked closely, however. You may keep doing that, and submit a revision." },
        ],
      },
      {
        id: "qingxue_h_afraid",
        line: "I won, therefore: when you smile at the elders as if you had already read tomorrow, are you ever only guessing? One: I will not tell. Two: I should feel much better if the answer were yes.",
        replies: [
          { say: "More often than you’d think", back: "Truly? *Something unlocks in her face, and she very nearly laughs.* I stood beside you and thought, how certain he is. I have been guessing since I came down that mountain. We might guess together.", later: "I guessed twice today, on purpose. Point one: once I was wrong. Point two: the sky stayed where it was. I wished you to know." },
          { say: "Never. I only pretend to guess", back: "That is precisely what a man who was guessing would say. *She regards you, narrow-eyed, over the rim of her cup.* I shall watch your left eyebrow, Sect Master {surname}. It is the honest one." },
        ],
      },
    ],
    peek: {
      offer: [
        "One: you have won well. Two: a victory should be marked. Three... *She has stood up, and is addressing the door frame.* I shall change into something. Of my own will. Say what, {name}, and do not make me number the rest.",
        "I am told that a prize should be something not freely given to others. *Her eyes are level, and her ears are burning.* I have clothes that nobody has seen. Nobody else will. Tell me which.",
      ],
      after: [
        "You have stopped speaking. I once silenced a full council of elders and it was not nearly so gratifying. *She straightens her back, which does not help you in the least.* You may continue to look, {name}. For now.",
        "I stood behind that screen and told myself to think of something calm. I thought of you. It was not calm. You are seeing the result.",
      ],
      hints: ["The one without a sash", "What the elders would forbid", "Something I did not number", "The one I returned twice, and kept", "Whatever is least like a sword", "Do not ask. Wait there"],
    },
  },

  {
    id: "shenlian",
    pick: { pitch: "Long shaft, narrow neck, all in the wrist. Don’t smirk, child, I didn’t name the parts." },
    greet: {
      first: "A game, little Sovereign? With a woman of a hundred and forty? *She sits, and pushes her sleeves up past the elbow.* I was cheating at tables before your sect had a roof. Hold my cup. No, by the bottom. Good hands.",
      day: [
        "Sit, child. Tongue out. Hm. You’ve had two buns and no vegetables. I can wait while you’re ashamed.",
        "I have a tonic resting that must not be disturbed for an hour. I, on the other hand, may be disturbed at once.",
        "One of my students cried over an equation this morning. I told him it gets worse, then I gave him a plum. I’m a wonderful teacher.",
      ],
      night: ["There you are, {name}. The furnace is banked, the students abed. *She lets the robe slip.* The only thing left to simmer on this mountain is you."],
      soon: ["Back for a second dose already? The label says once a day, child. But then I never did respect the label."],
      missed: ["Days! I had only Gu Wen’s letters for company, and that man writes the way other men yawn. Sit. Let me look at your eyes."],
      afterWin: ["You beat your elder last time. I’ve been telling my knees it was the draught. They aren’t convinced either."],
      afterLoss: ["Come for revenge, little Sovereign? How healthy. It’s wonderful for the circulation, and I should know."],
    },
    checkIn: {
      ask: ["Wrist, please. No, I’m not going to tell you what I find, child. You tell me first, and then we’ll see which of you is lying."],
      moods: {
        good: {
          say: "Strong and cheerful, teacher",
          back: "So it is. *She keeps your wrist rather longer than the pulse needs.* Well, damn. A hundred remedies on that shelf and you walk in needing none. Stay anyway. I’ll invent a condition.",
          later: "Still cheerful, child? I wrote your case down last time. ‘Patient is happy. Cause unknown. Do not treat.’ My finest diagnosis this year.",
        },
        tired: {
          say: "Worn thin, if I’m honest",
          back: "I know, child, I had it at the third beat. I only wanted to hear whether you’d say so. *A small warm cup appears by your hand.* That’s honey, not medicine. Don’t tell anyone I know the difference.",
          later: "You’ve slept. It’s in the corners of your eyes. I was about to dose your supper, little Sovereign, so we’ve both had a narrow escape.",
        },
        rough: {
          say: "Rough. Don’t fuss over it",
          back: "I never fuss. I prescribe. Sit there, say whatever comes, and I’ll be scandalised by none of it. I’ve buried a century of bad days, child. They keep better when somebody helps you dig.",
          later: "That bad day of yours. I found I was still cross with it at breakfast. I snapped at a perfectly innocent carrot.",
        },
      },
    },
    quips: {
      yours: ["Oh, well placed. I felt that from here.", "Who taught you that? I’d like a word, and possibly lessons.", "Vigorous. I’ll make a note."],
      hers: ["Experience, child. It isn’t only good for one thing.", "There. Old hands, slow heat.", "Did you blink? You did. Bless you."],
      think: ["Never rush a thing that wants to ripen.", "Your ears go red when you’re cornered. Clinically fascinating.", "Mm. I’ve let furnaces go cold in less time than this."],
      ahead: ["I’d go easy on you, but it’s bad for the constitution."],
      behind: ["This is my eyesight. Or my age. Whichever you’ll pity more."],
      night: ["I can hear your pulse from here, {name}. It’s being very indiscreet.", "Lose, win, I don’t mind. I’ve plans either way."],
    },
    lost: ["Beaten by a child. *She clutches her heart, thoroughly pleased.* Quickly, come and feel whether it’s stopped. A little lower. There’s my good physician.", "You’ve earned that one, little Sovereign. I only cheated twice, and you coped beautifully."],
    won: ["And that’s for every pupil who ever called me past it. *She pats your cheek.* Don’t sulk. You’ve lovely form, child. We’ll simply have to work on your stamina.", "I win. I shall be insufferable at supper. You may bring me something sweet to slow me down."],
    draw: ["Even? How modest of us both. In my trade, when two elements refuse to give way, child, one turns up the heat."],
    talks: [
      {
        id: "shenlian_manual",
        line: "Do you know the little blue book every bride’s aunt gives her? ‘The Modest Wife’s Companion’, by A Virtuous Widow? I wrote it, child. Third year of exile. I had rent to pay and nobody to scandalise.",
        replies: [
          { say: "The elders swear by that book!", back: "They hand it out at weddings! The Grand Preceptor of the Sanctuary wrote a foreword. *She wipes her eyes.* Not one of those fools has ever asked why chapter six recommends breathing exercises and a sturdy table.", later: "The blue book’s gone into a fortieth printing, child. They’ve added a picture of me on the front: ninety, whiskers, holding a lily. I’ve never been prouder." },
          { say: "Was any of it modest?", back: "The title. *She folds her hands like a nun.* Chapter one is about jam, to tire out the prudes. After that it’s sound medicine from cover to cover, and I’ve had eleven letters of thanks from grandmothers." },
        ],
      },
      {
        id: "shenlian_badpatient",
        line: "I had a cold last week and told no one. Lin Yue found me on the floor of the Alchemy Hall, treating it with plum wine and a very rude song. I’m told I am the worst patient on this mountain.",
        replies: [
          { say: "You are. Next time send for me", back: "To do what, child? Hold the bucket? *Her smile goes a little crooked.* Nobody’s volunteered for the bucket in a hundred years. Very well. I’ll send for you, and you’ll regret it by the second verse.", later: "I sneezed this morning and thought, ‘I must send for the boy.’ It was pepper. I was almost disappointed." },
          { say: "Teach me the rude song", back: "It has nineteen verses and four of them are illegal. We’ll begin at the chorus: it’s chiefly about a monk and a ladder. Close the door first. Not for modesty. For the echo." },
          { say: "Did the wine work?", back: "It did nothing for the cold, but I stopped minding, which is half of all medicine. Put that in your notes. Don’t sign it with my name." },
        ],
      },
      {
        id: "shenlian_honey",
        line: "Your kitchen girl gave me a honey cake for my rounds. I’ve not cared for honey since I was a girl, and there I stood in the corridor, eating it with my eyes shut. I think I’m getting old, child.",
        replies: [
          { say: "Or you’re finally off duty", back: "Off duty. *She turns the words over like an unfamiliar root.* Hm. Is that what this is? It’s sticky, it makes one foolish, and I seem to want more. I’ll need to observe it for a few decades.", later: "I’ve been off duty twice this week. Once for a cake and once to watch some clouds. The students thought I’d been poisoned." },
          { say: "Bring me one next time", back: "I did. *A crumbling square in a twist of prescription paper lands beside your hand.* It lost a corner on the way. That was a quality test, child, and I resent your expression." },
        ],
      },
      {
        id: "shenlian_lesson",
        night: true,
        line: "I’ve been reading my old notes on heat, {name}. A hundred pages on how to raise it, how to hold it, when to let it go. *One finger draws down the inside of your wrist.* I’d like a second opinion on the middle part.",
        replies: [
          { say: "Show me where you’re stuck", back: "There. *She sets your hand exactly where she wants it, and her breath catches in the middle of the lecture.* You see the difficulty. The author keeps losing her thread. Go on, {name}. For scholarship.", later: "I’ve amended those notes, {name}. The new page only says ‘see him’. It’s the shortest formula I’ve ever trusted." },
          { say: "Hold it. All night, if needed", back: "Oh, listen to him. *She laughs, low and a little unsteady, and tugs you up by the collar.* I taught that sort of patience, {name}. I never said that I had any." },
        ],
      },
    ],
    asks: [
      {
        id: "shenlian_colour",
        title: "Why always green",
        text: "Because it’s the hardest colour there is, child. My father told me that. Red’s a show-off, indigo’s a workhorse, but green you have to dye twice: once blue, once yellow, and if you’re careless with either, everyone can see. He made one good green length every year for the river festival, and he never sold it. He hung it out at the front of the shop where people could be jealous. When the Sanctuary asked me what colour I’d take for my robes, all the others chose white. *She smooths a sleeve.* I’ve been hanging out at the front of the shop ever since.",
      },
      {
        id: "shenlian_worst",
        title: "Your most glorious mistake",
        text: "A tonic for courage. Commissioned by a general, paid in advance, meant for four hundred men. I misread a two as a seven. Nobody died, child, don’t make that face. They marched out that morning, bold as cockerels, and every one of them turned round, marched home again and told his mother-in-law precisely what he thought. The whole garrison. By noon there was no war to go to. Both sides had to call a truce until their domestic arrangements had been mended. *She raises her cup.* It’s listed in the histories as a triumph of diplomacy. Nobody’s ever asked for the recipe.",
      },
      {
        id: "shenlian_hands",
        title: "What frightens you now",
        text: "This. *She holds her right hand out flat above the table. It is perfectly steady. She keeps watching it.* Every morning, before I open the hall, I do that. I’ve known the finest alchemists of the age, child, and not one of them was beaten by a rival. It was always a spoon, one day, chattering against the rim of a cup. They laugh. They blame the tea. I’ve told no one that I check. So now you know, and here’s your fee for it: if it ever does shake, you’re not to be kind. You’re to hold the spoon, and let me shout at you.",
      },
      {
        id: "shenlian_first_look",
        title: "When you first wanted me",
        night: true,
        text: "The very first day, naturally. I’ve eyes. You stood in my doorway being calm at me, and I thought, there’s a man who’s never once been thoroughly ruffled. But wanting’s cheap, {name}. I want half the things in the market. *Her knee settles against yours and stays.* The day it became a nuisance, you’d fallen asleep over my worktable with ink on your chin. I had a poultice on the boil. I let it burn. I sat there in the most appalling smoke, watching your mouth, and I thought: Lian, you old fool, you’ve let the furnace go. It’s been over the mark ever since.",
      },
    ],
    hers: [
      {
        id: "shenlian_h_taste",
        line: "I’ve won, so open wide, child. A taste from when you were small, that you’d give a province to have back. I’m asking as an alchemist. I may be able to do something about it.",
        replies: [
          { say: "Burnt sugar, off a spoon", back: "The black bit at the edge? *Her eyes light like a pair of lamps.* Oh, that’s nothing, that’s a morning’s work. The bitterness is the whole secret. I’ll have you weeping into a spoon by the end of the week.", later: "Open. *A spoon, still warm, black at the edge.* I ruined four pans and the hall smells like a fire at a wedding. Well? Was that it?" },
          { say: "I don’t remember any", back: "Hm. Then nobody has set the mark, and I’ve no one to beat. *She has already drawn a slate towards her.* We’ll start with pears, child, and work through the whole world alphabetically. You’ve got time. I’ve checked your pulse." },
        ],
      },
      {
        id: "shenlian_h_old",
        line: "A question from the winner. When I call you ‘child’, there’s a look you get. A tiny one, in the left corner. As if I’d said something very funny. What is it, little Sovereign?",
        replies: [
          { say: "I like how you say it", back: "Flatterer. *But she says it slowly, still studying the corner of your mouth.* That isn’t the whole of it. I’ve read ten thousand faces, and you’re the only one with a footnote. Keep it. I enjoy a long book.", later: "There, child. The look again. I’ve started a page on it. So far it says ‘left corner, smug’, and nothing else." },
          { say: "I’m older than I look", back: "Aren’t we all, dear? *She pats your hand, wonderfully indulgent.* When you find your first grey hair, come to Teacher, and we’ll pluck it out together and drink to its memory." },
        ],
      },
    ],
    peek: {
      offer: [
        "A dose of something strong for the victor. I’ve three remedies laid out in the next room, and I look very well in all of them. One only, {name}. What will you take? It’s habit-forming.",
        "The elders burned my notes for less than this, you know. *She loosens one hairpin and sets it down by your cup.* Tell me what I’m to come back in, little Sovereign, and do sit down first.",
      ],
      after: [
        "Look at that. Flushed, pupils wide, short of breath. *She takes your pulse, and takes her time.* My diagnosis: you’ll live, {name}. My prescription: come round this side of the table.",
        "A hundred and forty, and I can still make a man forget his own surname. Say it. Go on. See? Gone.",
      ],
      hints: ["A small dose, to begin with", "What the doctor wears off duty", "Something quite bad for you", "The strong stuff", "What Xuan Ji wouldn’t buy", "Doctor’s choice"],
    },
  },

  {
    id: "ruoxi",
    pick: { pitch: "Arrows. Vase. No footwork. Fine. I will be fair and stand further back than you." },
    greet: {
      first: "A duel with no blades. Strange. I accept. *She sits as if the stool might attack.* Rules: no mercy, no excuses, no talking during. You are going to talk during. I can see it on your face.",
      day: [
        "You came. Good. I have been sitting here since noon. I was not waiting. I was holding the ground.",
        "Sit. Eat something first. A win against a hungry man counts for half.",
        "Four outer disciples cried today. I was being encouraging. Your move will tell me if I have lost the knack.",
      ],
      night: ["Door is barred. Glaive is outside it. *One hard tug, and her hair is down.* I do not know how to do this slowly. Teach me. Or lose quickly."],
      soon: ["Again already. Good. I like that in an opponent. Sit."],
      missed: ["Six suppers. Your seat was empty for six. I counted it as a siege. Sit down. Do not do that again without telling me."],
      afterWin: ["You won last time. I have marked it on the wall. Small mark. In the corner. I walk past it a lot."],
      afterLoss: ["You lost and came back. That is the only kind of person I can stand."],
    },
    checkIn: {
      ask: ["You. How was today. Real answer. I can tell a limp from across a yard, and that includes the kind without legs."],
      moods: {
        good: {
          say: "Good. I won most of it",
          back: "Hah. Good. *She fills your cup until it stands above the rim.* Tell me the part you won hardest. Do it with your hands. I follow better with hands.",
          later: "Your good day. I used it on the disciples. ‘He won most of it,’ I said. ‘What have you won?’ They ran faster.",
        },
        tired: {
          say: "Dead on my feet",
          back: "Then sit heavier. *She hooks a second stool over with her boot and puts your legs up on it like a sack of grain.* There. Even a wall gets repointed. I will watch the door. Lose slowly if you like.",
          later: "You were tired last time. You still sat straight. Stupid. Impressive. I brought a cushion. Say nothing about the cushion.",
        },
        rough: {
          say: "Bad. I took some hits",
          back: "Who. *A beat. She unclenches her fist, finger by finger.* No. You did not ask for that. Fine. I am no good with words. I am good at staying. I will do that one. Hard.",
          later: "That rough day. I hit a post for it. Forty times. It did not fix your day. The post is also worse. But I thought of you all forty.",
        },
      },
    },
    quips: {
      yours: ["Clean. I hate it.", "That one hurt. Do not apologise.", "Hah! There you are."],
      hers: ["Point. Count it out loud.", "Too slow. Again.", "Did you see? You saw. Good."],
      think: ["You stall. I respect it. Hurry up.", "I would have attacked by now.", "Your shoulder tells me things. Fix your shoulder."],
      ahead: ["I am winning. Do not go soft in the face about it."],
      behind: ["Losing. Fine. I have won from worse. Once with one boot."],
      night: ["Stop looking at my mouth. No. Do not stop.", "My guard is down. I put it down. Notice."],
    },
    lost: ["You win. Clean. *She strikes the table once, and the cups jump.* Again tomorrow. I am not angry. This is how my face looks when it is happy.", "Loss. I have marked it. I sleep better after losing to you than after beating anyone else. Do not repeat that."],
    won: ["Mine. *She holds up one finger, right in front of your nose.* One. I will remember this when I am ninety. I will be very tiresome about it.", "I won. You smiled. Why do you smile when I beat you? It ruins the whole feeling. Do it again."],
    draw: ["Draw. Unacceptable. Nobody goes home from a draw. Sit back down."],
    talks: [
      {
        id: "ruoxi_shield",
        line: "First thing I ever stole. Elder Bai’s ceremonial shield. Silver. Two hundred years old. I was seven and there was snow and a hill. You see where this goes. It went very fast.",
        replies: [
          { say: "How far did you get?", back: "Past the gate. Past the guards. Through a fence. Into a wedding. *Her mouth twitches at one corner.* The bride said it was the best part. The shield still has a dent. They tell visitors that it is from a siege.", later: "I found a hill behind your kitchens. Good slope. Your roasting pans are the right shape. I am only telling you what I noticed." },
          { say: "What did your grandmother say?", back: "Nothing. She walked the track. Counted the paces. ‘Lean left sooner.’ *A pause.* Then a month of stable work. But she said that first." },
        ],
      },
      {
        id: "ruoxi_knitting",
        line: "If you laugh, I leave. I knit. Wool stockings. Frostveil winters, you learn. Every soldier does. Mine are bad. One is always longer. I have worn them under armour in every duel you have seen.",
        replies: [
          { say: "Knit me a pair", back: "They will not match. *She is already looking at the size of your feet, narrow-eyed, like a general reading a map.* One will reach the knee. One will not. You will wear both. That is the condition.", later: "Here. Stockings. *A lumpy parcel hits the table.* I counted the stitches. Then I stopped counting. That has not happened before. Do not make a speech." },
          { say: "In every duel? Even ours?", back: "Lucky pair. Grey. Hole in the left heel. When you had me on one knee, all I could think was: he will see the hole. That is why I got up so fast." },
          { say: "I wasn’t going to laugh", back: "Your eye did something. *She watches it a moment more, then grunts.* Fine. Acceptable. The boy with the pinecone laughed. He now owns a scarf. It is nine feet long. That was the punishment." },
        ],
      },
      {
        id: "ruoxi_praise",
        line: "A disciple landed a clean strike on me today. I wanted to say well done. What came out was ‘Your elbow is a disgrace.’ She bowed and thanked me. I have thought about it for five hours.",
        replies: [
          { say: "Tell her tomorrow. Two words", back: "Two words. *She squares up to it, jaw set, as if they were two men with axes.* Well. Done. Well done. Hm. It feels like taking off a helmet. I will do it at dawn. Before I can think.", later: "I said the two words. She cried. Then I nearly did. Then I made everyone run the stair. But I said them." },
          { say: "She heard what you meant", back: "Maybe. I heard it too, when I was her size. ‘Your elbow is a disgrace’, and she cut my meat for me that night. *She frowns at her own hands.* I would like to be easier to read than that." },
        ],
      },
      {
        id: "ruoxi_surrender",
        night: true,
        line: "Bai clan rule. A warrior never yields on her back. *She holds your eyes across the table, and colour climbs up her throat.* I have been breaking it for some time. I would like to go and break it again.",
        replies: [
          { say: "Then yield, General", back: "Make me. *She is up before the word is out, a fist in your collar, and her forehead comes down gently against yours.* Slowly. I said make me. I did not say hurry.", later: "I looked up that clan rule. It only says ‘in battle’. I have been worrying about nothing. We have time to make up." },
          { say: "I yielded first. Remember?", back: "I remember. *It comes out rough.* You put your hands up. You were laughing. Nobody ever laid down arms for me before. I did not know where to put mine. I know now. Come here." },
        ],
      },
    ],
    asks: [
      {
        id: "ruoxi_drink",
        title: "Your most shameful defeat",
        text: "Wine. Three cups. I will say it fast. Victory feast, age nineteen. Everyone drank. I do not lose, so I drank. Cup one: fine. Cup two: I told the war banner it was doing a good job. Cup three: I challenged the moon. Out loud. By name. I demanded that it come down. It did not come down, so I declared myself the winner and saluted it, and then I slept in a horse trough. *She stares at a point above your head.* There was a song about it. All verses are accurate. Qin Shuang knows it. If she ever offers to sing for you, walk away.",
      },
      {
        id: "ruoxi_legend",
        title: "A Frostveil story",
        text: "The Ice Wife. Every child there knows it. A hunter shelters in a cave. A woman of snow sits across his fire. She says: keep it lit until morning and I will not take you. So he feeds it. Arrows. Bow. Boots. By dawn he has nothing left to burn, and he looks up. She has moved her chair back. All night, a little at a time, so she would not put it out. *A short silence.* They tell it so children gather enough wood. I always thought it was about her. She was cold. She wanted the fire too. She just did not know how to say it.",
      },
      {
        id: "ruoxi_soft",
        title: "What you’d never admit liking",
        text: "Fluff. Do not write that down. Small animals. Ducklings most of all. There were some on the pond behind the barracks. Nine. I went every morning before drills. I told the guards I was checking the perimeter. They walk in a line. No one taught them. The last one is always late, and then it runs. *She has gone red and is ploughing on, grimly.* I named it Rearguard. One day it was not last. It had passed the eighth. I was so proud that I had to go and lift something heavy. That is all. That is the whole confession. Throw something.",
      },
      {
        id: "ruoxi_after",
        title: "What you think of, after",
        night: true,
        text: "After. Hm. *She turns her cup a quarter, then a quarter back.* First I check the door. Habit. Then the window. Then I remember you are lying on my arm and I could not reach a blade if the whole of Frostveil came in. And I do not move the arm. It goes numb. All of it. I lie there with one dead arm and nothing in my hand and I think: this is the worst position I have ever held. *She looks up, straight at you.* And I would hold it against anyone. That is what I think of. Now stop asking. Bring the lamp.",
      },
    ],
    hers: [
      {
        id: "ruoxi_h_rematch",
        line: "I won. My question. If you could fight one battle again, not to win it, only to be in it: which one? Everybody has one. People who say they have none are lying.",
        replies: [
          { say: "The first one against you", back: "*Four beats of silence.* That is not. You are supposed to say a war. You left your left side open. That whole fight. I have thought about that left side every day.", later: "Your answer last time. I went and stood in the yard where we fought. There is a crack in the flagstone. I told the masons not to touch it." },
          { say: "One I never got to finish", back: "Yes. *No jab, no count, only a nod, slow, from one soldier to another.* I have one of those. We could stand in the yard some night. You take yours. I take mine. Back to back." },
        ],
      },
      {
        id: "ruoxi_h_quit",
        line: "Truth now, you lost. When you train until your arms shake: what do you say to yourself? I say ‘one more’. I have said it since I was small. I want to know if yours is better.",
        replies: [
          { say: "‘They’re still behind me’", back: "All of us. The boy, the healer, the cooks. *She thinks it over with her whole face.* That is heavier than mine. Mine only has me in it. I may borrow yours. I will give it back with a dent.", later: "I used your words at the post yesterday. ‘They’re still behind me.’ I did two hundred more. Then I looked behind me. It was a goat. But still." },
          { say: "‘Supper after this one’", back: "HAH! *It bursts out of her.* Supper. All those elders, with their inner fire. And you, the terror of the realms, thinking of dumplings. That is better than mine. I am taking it." },
        ],
      },
    ],
    peek: {
      offer: [
        "You won clean. A clean win gets spoils. *She has one hand on the buckle of her sword belt.* I have clothes that are not for fighting in. I shall put one on. Say which. Fast, before I retreat.",
        "No armour. That is the prize. *Her ears are scarlet and her stare does not move an inch.* I will go in there, and come out, and stand in front of you. Tell me in what, {name}. I will not look away if you do not.",
      ],
      after: [
        "Well. *She waits, arms folded very tight.* Your mouth is open. I will count that as a hit. Critical. That is one to me tonight.",
        "There are scars. I did not cover them. You looked at those first. I saw where you looked. Good. Come here.",
      ],
      hints: ["No buckles", "What I wear under the mail", "The one I cannot draw a sword in", "Something I lost a duel to buy", "Hands off the hilt. Just me", "Wait. Do not turn round yet"],
    },
  },

  {
    id: "qingcheng",
    pick: { pitch: "Pitch-pot. The Empress’s ladies played it for earrings, my lord. I retired with a very full box. Choose your arrows." },
    greet: {
      first: "A friendly game, Sect Master. How novel. Where I was trained, there was no such item. *She arranges her sleeves, and something in one of them clicks.* Shall we agree terms first? No? You alarm me already.",
      day: [
        "I have kept this hour free, my lord. Three ministers were told that I am ill. One has sent soup, so I know which of them wants something.",
        "Do sit. I’ve read four hundred letters today and not one of them said anything. I expect better of your silence.",
        "The cat has declined another bribe. Trout, this time. I am beginning to think of offering it a post.",
      ],
      night: ["The ledgers are closed, {name}, and so are the shutters. *One long earring is set down by your hand.* My opening bid. I intend to lose everything, by slow degrees."],
      soon: ["Twice in one day, my lord. If you were a client, I would raise my price. As it is, I’ve poured your tea."],
      missed: ["I was informed of your route, your inns and the state of your boots. None of my people thought to report how long it felt. I’ve spoken to them."],
      afterWin: ["You are one game in credit, my lord. I dislike owing. I have thought of little else, which is itself a cost."],
      afterLoss: ["Ah, my favourite debtor. You wear it so well that I’ve half a mind never to let you settle."],
    },
    checkIn: {
      ask: ["I have three reports on your day already, my lord. They disagree. I should like the one account I can’t buy. How are you?"],
      moods: {
        good: {
          say: "In profit, for once",
          back: "Then I’ll enter it in red ink, which we keep for weddings. *She truly does take out a brush.* ‘He was happy.’ No source, no price. The most valuable line I have written this month.",
          later: "I looked at that page again, my lord. ‘He was happy.’ I’m told one shouldn’t reread one’s own books for pleasure. I am unmoved.",
        },
        tired: {
          say: "Overdrawn. Badly",
          back: "Then stop spending. *She takes the cup from your hand, fills it, and gives it back the right way round.* I will not ask you for one decision tonight. I’ve told the hall you’re in a delicate negotiation. It’s nearly true.",
          later: "You look more solvent than when we last sat, my lord. I moved two audiences and mislaid a third. I never mislay things. Do keep that to yourself.",
        },
        rough: {
          say: "It cost me something today",
          back: "Yes. I can see where. *Her voice drops its silk.* I won’t ask what. I kept my own losses off the books for nine years. When you wish to write yours down, my lord, I have a blank line.",
          later: "The loss you mentioned. I have not made enquiries. You’ve no notion what that restraint has done to me, but I thought you should hear it from you, or not at all.",
        },
      },
    },
    quips: {
      yours: ["Hm. I shall have to revise my estimate of you. Upward.", "Expensive, but well bought.", "Now where did you hide that, my lord?"],
      hers: ["Collected, with interest.", "I sold you that opening an hour ago.", "Do look surprised. It’s only courteous."],
      think: ["I can wait. I once waited nine years.", "Everything about you is legible, my lord, except the interesting part.", "You’re weighing something. I do so like to watch a man weigh."],
      ahead: ["The balance is mine. I’ll allow you to be charming about it."],
      behind: ["A temporary deficit. I’ve ruined houses from worse positions."],
      night: ["You’re not looking at the game, {name}. Good. Neither am I.", "That was my last earring. We come now to larger items."],
    },
    lost: ["Paid in full. *She inclines her head, and her eyes are bright.* You cannot imagine how restful it is to lose to someone who won’t use it.", "Well played, my lord. I cheated twice and you let both pass. I’d like to know which of us that makes the fool."],
    won: ["I believe the account is mine. *She holds out her palm, imperious.* I’ll take payment in kind: tell me I was brilliant. Slowly. With figures.", "My game. Don’t scowl, my lord. It drives up the interest."],
    draw: ["Balanced to the copper. I distrust a perfect ledger, my lord. One of us is hiding something, and tonight it isn’t me."],
    talks: [
      {
        id: "qingcheng_noodles",
        line: "Once a month I put on a grey cloak and go down to the noodle stall by the lower bridge. Two coppers a bowl. The old man calls me ‘Skinny’. No one in nine provinces would dare, my lord. I tip him nothing.",
        replies: [
          { say: "Why no tip?", back: "Because then he’d wonder who I was. *She turns her cup, smiling a little.* As it is, I’m only Skinny, and he gives me the burnt garlic from the bottom. He thinks I need feeding.", later: "Skinny brought you something, my lord. *A twist of oiled paper, smelling of burnt garlic.* He asked who it was for. I said a friend. He gave me extra." },
          { say: "Take me with you, Skinny", back: "Say that once more in public and I’ll have you audited. *A pause, far too short.* You would need a worse coat, and you must slurp. He is suspicious of people who don’t." },
        ],
      },
      {
        id: "qingcheng_lists",
        line: "My people intercept treaties, confessions, plans of war. Do you know what I read for pleasure? Shopping lists. ‘Two eggs. Lamp oil. Something nice for her.’ I once lost an entire evening over ‘something nice for her’.",
        replies: [
          { say: "Did you find out what?", back: "I had him followed. For eleven stalls. *She lowers her eyes, thoroughly ashamed of herself.* A comb. Pear wood, chipped. He argued them down by a copper, then went back and paid it. That is my best file.", later: "The man with the shopping list, my lord. I’ve another from him. ‘Three eggs. Lamp oil. Cradle.’ I closed the shutters and drank a toast." },
          { say: "What’s on yours?", back: "Ink. Sealing wax. Trout, for a cat with principles. *Her hand stops on the cup’s rim.* And something nice for him. You see, I’m only a plagiarist." },
          { say: "That’s a little sad", back: "Is it? I thought so too, for years. Now I think that somewhere there’s a clerk reading mine, and I’ve begun to put in jokes for him. One has to look after one’s public." },
        ],
      },
      {
        id: "qingcheng_shop",
        line: "Suppose I retired, my lord. A hypothetical. I would keep a stationer’s shop. Paper, brushes, a bell on the door. Nothing under the counter. I’ve tried to imagine a drawer with no false bottom, and I find it makes me giddy.",
        replies: [
          { say: "What would you call it?", back: "‘Gu’s’. Only that, on a small board, in my own hand. *She considers it longer than she means to.* People would come in and say, ‘Ink, please.’ And they’d mean ink. My lord, can you imagine?", later: "I’ve had a sign painted, my lord. ‘Gu’s’. It’s in a trunk. A purely speculative investment. I open the lid now and then to check that it hasn’t moved." },
          { say: "You’d know every customer’s secrets", back: "By the second week, of course. One can’t un-train an ear. *Her mouth curves.* But I’d only use them to stock the right paper. ‘The thin blue, madam? For the gentleman in the south?’" },
        ],
      },
      {
        id: "qingcheng_sleeve",
        night: true,
        line: "You know the drill, {name}. Left sleeve: a blade. Right sleeve: a cipher. Hem: a way out. *She holds both wrists across the table to you, the undersides turned up.* I am carrying one thing tonight. I’d like you to find it.",
        replies: [
          { say: "I’ll be very methodical", back: "I hoped you might. *Her voice stays even for the first sleeve and most of the second.* Colder... no. Don’t stop there to gloat, my lord. An auditor who gloats has to start again from the top.", later: "You left one pocket unsearched, {name}. I’ve been carrying it about for days, on the chance that you’d recall it in a meeting." },
          { say: "I think you’re bluffing", back: "Do you. *She leans over until her breath stirs your collar, and says a single word against your skin.* There. That was the only thing I had on me. I’ve never handed it over before without a receipt." },
        ],
      },
    ],
    asks: [
      {
        id: "qingcheng_cloudgardeners",
        title: "Gossip from the Upper Court",
        text: "The best intelligence service above the clouds, my lord, is the gardeners. They wear grey, they carry shears, and no immortal has ever once looked at them. In my day a Star Marshal kept his entire correspondence in a hollow plum tree. The head gardener read it aloud every evening while the others ate their soup. When the Marshal and the Lady of the Ninth Gate had quarrelled past mending, it was the gardeners who forged the apology. *She sips.* They’ve been married for two hundred years. I found out because I went to rob the tree myself, and someone had left me a note: ‘Wipe your feet.’",
      },
      {
        id: "qingcheng_first_lie",
        title: "The first secret you sold",
        text: "I was nine. My aunt told my mother the cook was stealing eggs. I had seen who took them, and it was my aunt. So I went to my aunt and said nothing at all. I simply stood there and looked at her, holding an eggshell. She gave me a silver hairpin. *A small, reminiscent hum.* I hadn’t asked for one, my lord. That was the revelation. I put the hairpin under the cook’s pillow, since she’d been crying, and I kept the eggshell. I have it still. Every trade has its founding document.",
      },
      {
        id: "qingcheng_birthday",
        title: "Your real birthday",
        text: "Do you know, you’re the first who has ever asked it as a question? There are four dates on file. One I gave to the palace, one to the Patriarch’s clerks, and two were invented by people who hoped to sell them. I have sat through banquets on the wrong day. The true one I’ve told nobody. It isn’t strategy. *Her sentences have grown short.* I liked having it. One day a year that no one could use. I would buy a pear and eat it by myself. *She writes two characters on a slip and slides it over, face down.* Bring your own pear, my lord.",
      },
      {
        id: "qingcheng_nightprice",
        title: "What you charge, after dark",
        night: true,
        text: "Impertinent. *She does not look in the least offended.* Very well. In that house a woman was taught to price everything, {name}. A smile, so much. A hand, so much. I could have told you to the copper what an hour of me was worth, and to whom. Then I came to your bed, and in the morning I lay there doing the sum, from habit. I reached for the figure and it was simply gone. I felt along the shelf for it like a woman hunting her spectacles. *Her fingers slip between yours and close.* I have not priced a night since. Come and ruin me further.",
      },
    ],
    hers: [
      {
        id: "qingcheng_h_bribe",
        line: "The winner may ask. Everyone has a price, my lord, and I have never found yours. What would I have to put on this table for you to do something truly foolish?",
        replies: [
          { say: "You’re already sitting at it", back: "*She opens her mouth to answer, and nothing whatever comes out.* I beg your pardon. That has not happened in a very long time. Kindly give me a moment, and look at the wall.", later: "I’ve prepared a reply to what you said when we last played, my lord. It ran to three pages. I burned it. It said ‘likewise’." },
          { say: "Fried dumplings, on a bad day", back: "That cannot be all. *She watches you for a long, professional moment.* Good heavens, it is. Nine sects have spent a fortune on that question, and it was to be had from any stall on the bridge." },
        ],
      },
      {
        id: "qingcheng_h_know",
        line: "I’ve won, and I’ll be direct, which I seldom am. I know what you eat, whom you meet, how you sleep. Does it trouble you, my lord, to be known by a woman like me?",
        replies: [
          { say: "I sleep better for it", back: "Do you. *Something behind her eyes puts down a weight.* My reports say you turn over less on the nights my lamp is lit across the yard. I took that for a coincidence. I shall have to buy more oil.", later: "I’ve kept the lamp burning later, my lord. The oil goes down in my accounts as ‘security’. It is the only false entry I’ve made here." },
          { say: "Only if I may know you back", back: "Ah. Reciprocal terms. *She taps one nail against the cup, quite slowly.* I’ve never signed those. They always looked ruinous. Leave the page with me, my lord. I find that I haven’t pushed it away." },
        ],
      },
    ],
    peek: {
      offer: [
        "There’s an item that I never entered in the books, {name}. Several, in fact, and they’re hanging in the next room. I’ll model one for you. The others remain an incentive.",
        "I’ve been called priceless by men who then named a sum. *She closes the ledger, with some care.* You named none, so you may say what I put on. Choose, my lord. No refunds.",
      ],
      after: [
        "Forty breaths and you haven’t blinked. *She turns, once, as she would for a tailor.* I’d a figure in mind for that look, {name}. I am going to need a larger abacus.",
        "Only one man is cleared to see me in this. *Her knee finds yours.* Do keep it to yourself. I’d hate to have to silence you. I would be so thorough about it.",
      ],
      hints: ["The unlisted item", "Something I expensed as “sundries”", "What the auditors missed", "Imported. Very lightly", "The one with no price on it", "Leave it to my judgement, my lord"],
    },
  },

  {
    id: "sutang",
    pick: { pitch: "Arrows in a vase! I do it with chopsticks, Sect Master. The east cook owes me nineteen cups." },
    greet: {
      first: "You want me to sit? At the table? Not pour, just sit? *She perches, springs up to fill your cup, catches herself and sits down again.* Right. Sitting. I’m told people do it all the time. Is it always this odd?",
      day: [
        "Sect Master! Sit, sit. I’ve three rumours and one of them’s true, and if you win I’ll tell you which.",
        "I saved you the good stool. The other one wobbles. I know which elder broke it, and what he was doing at the time.",
        "I’ve swapped shifts, bribed the porter and hidden from the head cook to be here. Be fun, please. That’s about forty cups’ worth of fun.",
      ],
      night: ["Shh, bolt’s across. *She tucks two cold feet under your leg.* Everyone thinks I’m on inventory, {name}. Between you and me, I am. I’m starting with you."],
      soon: ["You’re back! I’d only just finished telling everyone what you said last time. With improvements."],
      missed: ["Days, Sect Master! I had to eavesdrop on farmers. Farmers! I know everything about drainage now. I’m a changed woman. Sit down."],
      afterWin: ["It’s all round the kitchens that you beat me. I put it there myself. I said you wept with relief."],
      afterLoss: ["I didn’t tell anyone I’d beaten you, Sect Master. I only told the cat. And the cat’s got a mouth on her."],
    },
    checkIn: {
      ask: ["So how was today, then? Not the version for the elders, I’ve heard that, I was behind the screen. The other one."],
      moods: {
        good: {
          say: "Wonderful, actually. Everything worked",
          back: "I knew it! You did the walk. You’ve a walk, you know, when it’s gone well, sort of bouncy in the left heel, the whole laundry knows it. Go on, tell me, and don’t leave out the clothes.",
          later: "Left heel was going again this morning, Sect Master. I heard it from the pantry. I’ve told the laundry to expect a good week.",
        },
        tired: {
          say: "Shattered. I could sleep here",
          back: "Then do! Give me that cup. *She has your boots half off before you can answer.* I’ll sit here and talk rubbish at you, nice and low. It’s how I got Lin Yue through a fever.",
          later: "You dropped off last time in the middle of my best story. It had a duck in it. I’ll save the ending. You’ll have to stay awake for it.",
        },
        rough: {
          say: "Bad day. Truly bad",
          back: "Oh. *The chatter stops as if someone had shut a door.* Right. Tea first. Then nothing. You don’t have to talk. I’ll sit. If anyone knocks, I’ll tell them you’re dead.",
          later: "I didn’t pass it on. That day you had. Not to anyone. I want you to know there’s one thing in this whole place that I never sold.",
        },
      },
    },
    quips: {
      yours: ["Oi! Who told you about that one?", "That’s going round the kitchens by supper.", "All right, that was lovely. Don’t let it get out."],
      hers: ["Ha! Eyes on the third step, never the cups!", "They say she’s unbeatable. I’m they.", "That’s ten cups you owe me. Eleven. I forgot the tip."],
      think: ["Take your time. I’m listening to next door anyway.", "You’ve got a thinking noise. It’s like a kettle, but noble.", "Don’t mind me. I’m working out what you’d fetch in oolong."],
      ahead: ["Between you and me, you’re losing. You didn’t hear it from me."],
      behind: ["I’m not losing. I’m building up a story."],
      night: ["You’re very warm. I’m putting my other foot there too.", "Say that again, quieter. I like how it sounds in the dark."],
    },
    lost: ["Fine! Fine. You won, and I’ll tell everyone it was close, and you’ll nod. That’s one cup. Two if you nod sadly.", "Beaten by a man who can’t carry three cups at once. I’ve seen you try. That poor rug."],
    won: ["I won! Me! Tea-house Tang! *She has got up on the stool before she remembers who you are, and stays there anyway.* Somebody write it down!", "That’s mine, thank you kindly, and I’ll take payment in gossip. A good one. With names in."],
    draw: ["A draw? You can’t sell a draw, Sect Master. Nobody’s ever leaned over a counter and whispered, ‘Listen, it was quite even.’"],
    talks: [
      {
        id: "sutang_waited_on",
        line: "Ten thousand pots, I reckon. That’s what I’ve poured. And do you know, nobody’s ever poured one for me. Not once. I worked it out on the stairs, and I had to sit down with the tray.",
        replies: [
          { say: "Hand me the pot", back: "What, now? You’ll do it wrong. You’re holding it wrong. *She takes the cup in both hands and drinks, and for once she has nothing to add.* It’s stewed. It’s horrible. Don’t you dare take it back.", later: "I’ve kept that cup you poured me. The cup, not the tea, I’m not mad. It’s on the shelf. I’ve told the others it’s cursed so nobody will use it." },
          { say: "Let’s go out and be served", back: "To a tea house? Sitting down? With a cushion? *Her eyes go huge.* Can I complain? I’ve always wanted to complain. ‘Girl, this is lukewarm.’ Oh, I couldn’t. I’d be washing cups inside the hour." },
        ],
      },
      {
        id: "sutang_holiday",
        line: "Promise you won’t be cross. You know Sweeping Day, when nobody works past noon? Ancient custom, very sacred? I made it up. Four years ago. I wanted a nap.",
        replies: [
          { say: "The elders give speeches on it!", back: "I know! There’s a hymn now! One of them found it mentioned in an old scroll, Sect Master, and I’d like to know how, because I’d said it to the porter over a mop. I’m frightened to stop it.", later: "I’ve looked into Sweeping Day. They hold it in the next valley too. They’ve got a dance. I think I may have started a religion, and all I got was one nap." },
          { say: "Invent another one", back: "Oh, don’t tempt me. Two a month and I could bring down the empire. *She’s counting on her fingers already.* Feast of the Quiet Ladle. Nobody speaks to the kitchen staff before breakfast. Say it as if your grandmother did." },
          { say: "Best thing you ever did", back: "D’you think? *She goes a bit pink and fiddles with a ribbon.* The old laundry woman said it was the first afternoon she’d sat in the sun since she was married. So I can’t be sorry. I’ve tried." },
        ],
      },
      {
        id: "sutang_names",
        line: "I give everyone a name, you know, for the ledger. Han Feng’s the Big Pot. The Saintess is Chilled Water. There’s an elder who’s just ‘Drips’. You’ve got one as well. I’m not telling you.",
        replies: [
          { say: "I’ll trade a secret for it", back: "Ooh. No. Yes. No! *She’s bouncing on the stool.* It’s a tea. That’s all you’re getting. It’s a tea they only keep for one person, and there’s never any on the shelf when somebody else asks.", later: "I nearly told you the name last night. I got as far as your door. Then a guard said good evening, and I sold him a rumour out of sheer nerves." },
          { say: "I bet it’s rude", back: "It was, the first month! You were ‘Overpriced’. *She laughs into her sleeve, and stops a bit sooner than she’d meant to.* Then I changed it. I had to rub it out so hard that there’s a hole in the page." },
        ],
      },
      {
        id: "sutang_quiet",
        night: true,
        line: "Funny thing. I can’t bear a quiet room. I fill it up. Always have. *Her chin comes to rest on your shoulder.* Then there’s this one. With you. After. I lie there, and I don’t want to say a word.",
        replies: [
          { say: "Shall we go and be quiet?", back: "*She does not say anything at all. She takes the lamp in one hand and a fistful of your robe in the other, and looks back over her shoulder.* ...Not that quiet, {name}. Not straight away.", later: "I was quiet at work all morning after last time. The cook sent for Lin Yue. She took one look at me, went bright red and said I’d live." },
          { say: "I like your noise, you know", back: "You’d better, you’ve bolted yourself in with it. *Her mouth is warm just under your ear.* I’ll give you some, then. This is all true, and none of it’s for sale: I thought about your hands through the entire dinner service." },
        ],
      },
    ],
    asks: [
      {
        id: "sutang_bestrumour",
        title: "Your finest rumour ever",
        text: "The bald one! All right. So there was a young master who pinched the maids, right? Horrible. Lovely hair. So I told exactly one person, very worried, that I’d heard the new hair oil from the south makes it fall out after a month, and wasn’t it sad, and please don’t say anything. By the end of the week he had forty people staring at his head. Kindly. He started feeling it. He wore a hat to bed! He washed it so much that it went like straw, and a month later, Sect Master, on my life, it fell out. I never touched him. I was only concerned.",
      },
      {
        id: "sutang_sleeve",
        title: "What’s written on your sleeve",
        text: "Today’s? Let me see. *She turns the cuff back and reads it like a scroll.* ‘Porter’s knee: worse. New guard: homesick, likes dumplings. Laundry: who is crying? Find out.’ That one’s underlined. People think it’s all secrets. It mostly isn’t. When you’re a maid you see who hasn’t eaten. You see who’s mended the same sock four times. Nobody asks you, so you’ve got to do it sideways. I got the new guard put on nights with a boy from his own village, and he thinks that was fate. *She pulls the cuff down.* It washes off by evening. Then I start again.",
      },
      {
        id: "sutang_fancy",
        title: "The poshest thing you’ve done",
        text: "I was a great lady for an afternoon! A real one dropped her invitation in the gutter outside the tea house, and I thought, well, that’s littering. I borrowed a dress off a washing line. It was still damp. I went to this garden party, and I said ‘Hm’ to everything. That’s the whole secret, Sect Master. ‘Hm.’ They were terrified. A lord asked me what I thought of his poetry, and I said ‘Hm’, and he gave it up that same night. I ate thirty-one little cakes. *Wistfully:* Then I started stacking the plates without thinking, and it was all over. I had to go out through a hedge.",
      },
      {
        id: "sutang_wanted",
        title: "When you stopped pretending",
        night: true,
        text: "I’d been laughing about it for months. I said I was after you for the biscuits. It was a good bit. Then you came down to the kitchen one night, late, in that thin robe, and you’d burned your thumb on something, you great lump, and I put it in my mouth. That’s just what you do with a burn. *She isn’t laughing. Her eyes are on your hand.* And you looked at me. And the bit went. Gone. I went to bed and stared at the ceiling until morning. Give me that hand, {name}. I want to finish what I was doing.",
      },
    ],
    hers: [
      {
        id: "sutang_h_first",
        line: "I won, so it’s a real one. First thing you ever noticed about me. Not the nice answer, Sect Master. I can hear a nice answer coming from two corridors away.",
        replies: [
          { say: "You were listening while you poured", back: "You saw that? *Her hand goes flat on the table.* Nobody ever saw that. I was good. I was the best there was. You sat there, stirring your tea, and you knew? ...Say it again. I don’t care if it’s nice.", later: "I tried pouring where you could see me, just now. Same as that first day. Did you look? You did. I heard you looking." },
          { say: "The ribbon. It was alarming", back: "HA! That was the orange! That one’s meant to be looked at, that’s its whole job. Three people walked into the same pillar. Right. Good. That’s honest. You can have a cake." },
        ],
      },
      {
        id: "sutang_h_small",
        line: "Winner’s question! If you weren’t Sovereign of anything, if you woke up tomorrow plain as bread, what’d you do for a living? And don’t say wander. That’s what people say when they can’t cook.",
        replies: [
          { say: "Keep a tea house. Hire you", back: "Hire me? I’d be running it by lunch! You’d be in the back, washing up, happy as anything! Cakes on market days. *She trails off, looking somewhere past your shoulder.* It’d have a blue door. If it was me choosing.", later: "I’ve done the sums on our tea house, Sect Master, the pretend one. We’d go broke by autumn. You keep giving the cakes away. I’d still do it." },
          { say: "Sell radishes, badly", back: "You would be terrible! You’d stand there looking mysterious at people until they ran off. You’d want somebody in front to shout. *She clears her throat.* RADISHES! See? We’d clean up." },
        ],
      },
    ],
    peek: {
      offer: [
        "Right. Not a rumour, this. I’ve been shopping, {name}, and I’m not telling you where. I’ll put one on for you. One! Say which. And if you laugh, I’ll put pepper in everything you ever eat.",
        "This isn’t on the menu. *She unties her apron, and hangs it over your shoulder as she goes by.* Nobody’s seen it, nobody’s heard of it, and I’m the one who decides who does. What’ll you have, Sect Master?",
      ],
      after: [
        "Well? Say something! No, hang on. *She leans in, reading your face like a page of good gossip.* Oh. Oh, that’s better than anything you could’ve said. I’m going to live off that for a month.",
        "I’d a whole saucy remark ready, and I needn’t have bothered, need I, {name}? *She walks past you a second time, a good deal slower, extremely smug.* Didn’t think so.",
      ],
      hints: ["The special. Not on the board", "What I wear when the kitchen’s shut", "Something hot", "The one I’d deny under oath", "Whatever’s under the apron", "Chef’s choice. Sit down"],
    },
  },

  {
    id: "luchen",
    pick: { pitch: "Master always said a straight arrow needs a straight heart! He missed every time, but he looked wonderful!" },
    greet: {
      first: "Big Brother {surname}! You want to play against me? Me? *He bows to you, to the table, and by accident to a chair.* I’ll give it everything I’ve got! Please don’t go easy! Please go a little bit easy!",
      day: [
        "Big Brother! I ran here! Then I got here too early, so I ran round the hall twice and came in again!",
        "I washed my hands, I ate my greens, and I’ve told the juniors where I am in case it takes all night!",
        "Senior Han Feng says I’ve no face for games. He says my eyebrows shout. Do they? They do, don’t they?",
      ],
      soon: ["Back already? Good! My tea’s still hot! Well, I drank it. But the cup’s still hot!"],
      missed: ["Big Brother! You’re home! I kept your seat dusted. Every day. The juniors think that I’ve taken up housework."],
      afterWin: ["I’ve thought about losing last time! Master always said a good defeat is a free lesson. I’ve had so many free lessons!"],
      afterLoss: ["Last time I won. I actually won! I told the goose at the lower farm. He took it better than you did, Big Brother."],
    },
    checkIn: {
      ask: ["How are you, Big Brother? I mean it as a question! Senior Han Feng says people ask it like clearing their throat. I’m really asking!"],
      moods: {
        good: {
          say: "Great. I feel ten feet tall",
          back: "I knew it! I could tell from the gate! *He is beaming as if it had happened to him.* Did you hit something? Did you help someone? Was there a speech? Tell me it had a speech in it!",
          later: "I told the juniors about your good day, Big Brother! By the third telling there was a tiger in it. I don’t know how he got in.",
        },
        tired: {
          say: "Tired, little brother. Very tired",
          back: "Oh! Then I’ll be quieter! *He lowers his voice to something only slightly louder than normal.* Sit back, Big Brother. I’ll stand watch, and I won’t salute anyone. The heels are what wake people up.",
          later: "Did you rest, Big Brother? I stood outside your door that night with my boots off, so I wouldn’t squeak. I got a splinter. It was worth it!",
        },
        rough: {
          say: "Bad. I lost my temper",
          back: "*For once he thinks before he speaks.* Master did, once. He sat on a wall for an hour afterwards, and I sat next to him. He said that was the bit that helped. So... I’ve found us a wall, Big Brother.",
          later: "That wall’s still there, Big Brother. I swept it. In case. You don’t have to need it. I just wanted you to know it’s swept.",
        },
      },
    },
    quips: {
      yours: ["Amazing! Do that again! No, wait, don’t!", "How did you do that? Was it the elbow?", "The juniors are never going to believe this!"],
      hers: ["Did you see? Did you see that, Big Brother?", "Master, if you’re watching, that was me!", "I didn’t even close my eyes that time!"],
      think: ["I’m thinking! This is my thinking face! Sorry about it!", "What would a hero do? Not that. Hm.", "Your hands never shake, Big Brother. I’ve been practising not shaking."],
      ahead: ["I’m in front! Is this what it’s like? It’s terrifying!"],
      behind: ["I’m not beaten! I’ve only got lots of room to improve!"],
    },
    lost: ["You win, Big Brother! *He salutes so fast that he nearly has his own eye out.* That was incredible! Could you do it again tomorrow, slowly, while I take notes?", "I lost! I lost really well, though, didn’t I? Senior Han Feng says that’s my best event."],
    won: ["I won. I won? *He looks behind him, in case it was someone else.* Big Brother, you didn’t let me? Swear you didn’t! Oh, this is going in the notebook!", "Victory! I had a line prepared for this! It was... it had a dragon in it... I’ve forgotten it! Thank you for the game!"],
    draw: ["A tie! Like the duel at Broken Bridge! They bowed, and shared one bowl of noodles! Big Brother, I know where there are noodles!"],
    talks: [
      {
        id: "luchen_challenge",
        line: "I wrote my first formal challenge when I was thirteen, Big Brother! To a real swordsman! I wrote ‘I shall meet your ducks at dawn.’ I meant ‘duel’. It’s one stroke different!",
        replies: [
          { say: "Please tell me he came", back: "He came! With ducks! Six of them! He was very polite about it. He said he’d raised them himself and hoped they were up to standard. We fed them bread. *He sighs happily.* It’s still the best dawn I’ve ever had.", later: "I’ve heard from the duck swordsman, Big Brother! He’s got forty now! He says that I may challenge them whenever I feel ready!" },
          { say: "Your spelling’s not improved", back: "It has! Xie Wuyou checks my letters now! He gives them back with little red marks and a long silence. Last week there were only nine! He said, ‘The Annals of Ash weep more softly.’ I think that’s good?" },
        ],
      },
      {
        id: "luchen_boots",
        line: "Don’t laugh, Big Brother, but my boots have names. The left one’s Courage. The right one’s Also Courage. I couldn’t think of two things that I needed more!",
        replies: [
          { say: "Which one leaks?", back: "Also Courage! It’s always the second one that goes! *He shows you a very neat patch.* The Mending Ghost did that. I left out a bun to say thank you, and in the morning it said ‘Heh’ from behind the door.", later: "I got new boots, Big Brother! But Courage and Also Courage are on the shelf. You can’t throw out veterans." },
          { say: "Mine will need names, then", back: "Really? Can I choose? *He gets down on the floor to inspect them.* This one’s been through a lot. He’s Uncle. And this one keeps up with Uncle. He’s... me! Is that all right? He’s a very good boot!" },
          { say: "What do you do when afraid?", back: "I look down! And there they are, one in front of the other. *He rubs his neck.* Master always said that you don’t need a brave heart, Big Brother. You need brave feet, and the heart jogs along behind." },
        ],
      },
      {
        id: "luchen_laundry",
        line: "I’ve been beaten at arm-wrestling by all three laundry aunties, Big Brother! In a row! Auntie Bo did it while folding a sheet! I asked for her secret and she said, ‘Wet blankets, dear.’",
        replies: [
          { say: "Train with them, then", back: "I am! Every Third Day! I carry water, they shout at me, and I’ve never been stronger! They’ve put me on the drying-line rota. There’s a hat. I think I’ve been adopted, Big Brother!", later: "I beat Auntie Bo’s left arm, Big Brother! She’s right-handed, and she’d a cold! But she gave me a dumpling and said, ‘Not bad.’ I nearly fell over!" },
          { say: "I wouldn’t dare face them", back: "That’s what they said! They said, ‘Send us the Sovereign, he’s skinny in the wrist.’ I defended your wrists, Big Brother! I made a whole speech! Then I lost to the third one!" },
        ],
      },
      {
        id: "luchen_tale",
        line: "All my sword-errant tales end with someone dying nobly in the rain. I’ve started writing one of my own, Big Brother, and I’ve reached the rain, and I don’t want to. Can you do that? Can he just go home?",
        replies: [
          { say: "Let him go home", back: "Really? *His whole face opens.* He’s got an old dog waiting, you see. I put the dog in at chapter two, and I’ve been worrying ever since. He’ll go home. He’ll go home, and it’s soup! I’ll write it tonight!", later: "I finished it, Big Brother! He got home! The dog lived! Senior Han Feng read it by the fire and said there was smoke in his eyes. The fire was out." },
          { say: "What does the rain want?", back: "Want? The rain? *He frowns, all eyebrows.* Maybe it’s only been waiting for somebody to come in out of it. Big Brother, that’s really good. Can I use it? I’ll put your name in! I’ll spell it right!" },
        ],
      },
    ],
    asks: [
      {
        id: "luchen_pinecone",
        title: "The pinecone you keep",
        text: "You know about the pinecone? Everyone laughs at the pinecone! All right. The night after Master’s funeral, I slept under a pine, because I couldn’t think of anywhere else. I didn’t have a plan. I didn’t have supper. And I lay there and asked him, out loud, what I should do now, and a pinecone fell off and hit me right on the forehead. *He taps the exact spot, and grins, though his eyes are a bit bright.* That’s what he always did, Big Brother! When I was moping! One knuckle, just there! So I got up. I’ve kept it in case I ever need telling twice.",
      },
      {
        id: "luchen_scared_of",
        title: "The enemy you can’t face",
        text: "Moths. I know! I’ve fought wolves! I once stood in front of a charging bull, because a lady had dropped her hat! But a moth hasn’t got a style, Big Brother! There’s no footwork! It just comes at you, and it’s soft, and it doesn’t know where it’s going, and then it’s in your collar! One got into the dormitory last month, and I evacuated the juniors. All of them. In good order! Shen Lian’s students had to come over with a cup and a piece of paper. *He straightens his back.* She let it go outside. I saluted it from the window. I’m not a monster.",
      },
      {
        id: "luchen_willowford",
        title: "A tale from Willow Ford",
        text: "There’s a bridge at Willow Ford that’s got one plank missing, right in the middle. It’s been missing for a hundred years! They’ve had carpenters! Every time it’s mended, the plank’s gone by morning, and nobody ever hears a thing. The grannies say it’s the river god, and he likes to look up and see who’s crossing. So everybody who steps over the gap says ‘Good morning, sir’, even at night. Master did it too. I used to think that he was joking. *He leans in and drops his voice to a near shout.* Then I looked down, Big Brother! I was only small! And something waved!",
      },
      {
        id: "luchen_someday",
        title: "What you want to be",
        text: "I used to say the greatest swordsman under heaven! Everybody claps. But you asked properly, so... You know when you’re walking at night, and it’s wet, and you’re not lost but you’re not sure? And there’s a lamp on somebody’s gate, and you think, oh, good. I’d like to be that. Not the sword part. The ‘oh, good’ part. I’d like people to see me coming along the road, some tired person with a bundle, and their shoulders go down. *He is scarlet to the ears.* Yours did that to me, Big Brother. When I came up the stair. Is that allowed, as an ambition? It hasn’t got a title!",
      },
    ],
    hers: [
      {
        id: "luchen_h_young",
        line: "I get to ask one! All right! Big Brother, were you ever bad at things? I mean properly bad, fall-off-the-practice-post bad? You don’t have to say yes to be kind!",
        replies: [
          { say: "I once stabbed my own boot", back: "NO! Which one? Did it hurt? Did you finish the form? *He can hardly stay in the chair.* I did that! I did that last spring! Big Brother, we’ve got the same scar! That’s practically a crest!", later: "I looked at my boot scar this morning, Big Brother, and thought, ‘The Sovereign’s got one too.’ I did six hundred cuts! I only lost count twice!" },
          { say: "Worse than you’ll ever be", back: "*He doesn’t laugh. He looks at you with enormous, terrible attention.* Then it isn’t something you’re born with. It’s just mornings. It’s lots and lots of mornings! Oh, that’s the best news I’ve ever had!" },
        ],
      },
      {
        id: "luchen_h_proud",
        line: "My question’s a bit... I practised it on the training post. If my master came through that door now, Big Brother, and asked you how the boy was turning out. What would you say?",
        replies: [
          { say: "‘You raised him well’", back: "*He nods, very fast, and looks hard at the ceiling.* He’d say, ‘I only fed him.’ He’d say it was the pine nuts! Thank you, Big Brother. You start the next one. I can’t see the table.", later: "I told Master what you said, Big Brother. I went out to the big pine and told him. Nothing fell on me. I think that means he agreed!" },
          { say: "‘He talks through every game’", back: "Ha! He’d say, ‘He talked through every funeral!’ He’d sit right there in his awful hat and ask what there was to eat. *He looks at the empty stool, smiling.* You two would’ve got on. He’d have cheated you blind!" },
        ],
      },
    ],
  },
];
