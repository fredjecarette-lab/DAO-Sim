import type { FriendWords } from "./types";

// Ming Yue: slow, musical, “darling”, half asleep and hearing everything; plain and quiet when it matters. Lately: a carter of sixty who
// wants to learn one tune, a crooked bell, an ending she cannot find, and the A she plucks every morning before she opens her eyes.
export const FRIEND_MINGYUE: FriendWords = {
  id: "mingyue",
  game: "crane",
  pick: `The paper crane. One wing-beat, then a rest. It’s the only sport I’ve ever met that’s mostly rests.`,
  plays: {
    pitch: {
      in: [`Oh, that rang. A little brass, and then a little dark. Do that every evening.`, `In, and dead on the beat, darling. Whose beat, I couldn’t say.`, `Two. It went down like a stone into a well, and the well said thank you.`],
      inHers: [`There. I threw on the breath out. One always comes in on the breath out.`, `Mm, two. And I didn’t even have to sit up.`, `In. I aimed for the sound it would make, and there it was, waiting.`],
      ear: [`The ear! That’s a tiny silver sound, darling. I’ve heard it perhaps four times in my life.`, `Three. The whole vase shivered. So did I, a little. It’s been that sort of day.`, `Through the ear, and you went quite silent first. I do love a man who can hold a pause.`],
      earHers: [`Three. That’s the high string. I don’t play it often. It makes people propose.`, `The ear, darling. It’s where I get everything from.`, `Oh! I frightened myself. Did anyone see? I should like someone to have seen.`],
      miss: [`Clatter. A half-step flat, and right across the lullaby next door.`, `Missed, darling. But it bounced in three-four time, which I call effort.`, `The poor floor. It only knows the one note, and you will keep asking for it.`],
      missHers: [`Mm. Wrong octave.`, `That was a sigh with a feather on it. Never mind. I’ll have it back presently.`, `I was listening to your sleeve, darling, and I let go at the wrong moment.`],
      plan: [`It’s changed places again. Tap the table once, throw on the second. You’ve been rushing the second.`, `Fill the big mouth while you’re calm, darling. Little ears are for when you’re desperate.`, `Don’t listen to me humming. I only speed up on purpose when it’s your turn.`],
    },
    crane: {
      past: [`Past me! Oh, he’s singing now, listen to the paper.`, `Higher than mine. Hold that phrase, darling. Hold it.`, `There he goes, right over my last note.`],
      near: [`One beat more. You had it. I’d drawn the breath for you.`, `So nearly. That’s a leading note, darling. It aches.`],
      low: [`Straight into the drum. Softer, and sooner.`, `Oh, a very short song. I’ve been paid for shorter.`],
    },
  },
  claims: {
    day: [
      { line: `I’ve won, so you’re my pillow. *Her head is on your shoulder before you’ve agreed to it.* One nap, darling. Forty bars. If anybody comes with a question, you’re to answer it in a whisper, and wrong.`, pay: ["Forty bars. Sleep", "What if I need to sneeze?"], back: `*She is asleep by the ninth. She wakes at exactly the fortieth, yawns, and pats your chest.* You breathed in time the entire way. Nobody does that. I had a very long dream about a very comfortable ship.` },
      { line: `The loser sings the menu tonight. In the hall, darling, soup first. You needn’t be good. I’d actually prefer it. I’ll be under the table with a flute, in case the radishes want cheering up.`, pay: ["O radish, pale and lonely", "Not the radishes"], back: `*She is laughing too hard to play, and the flute squeaks.* You rhymed “dumpling” with “something”! Darling, the entire third table joined in. That’s a chorus. I’ve waited years for one of those to happen by accident.` },
    ],
    night: [
      { line: `Mine, {name}. And I don’t want a coin for it. *She lets her shawl go, and it takes its time falling, and she sits quite still in the lamplight.* Look, and don’t say anything. I want to hear what your breath does.`, pay: ["You’ll hear it, then", "*You breathe out*"], back: `Oh. It went up, and it caught, and then it came down so slowly. *She has shut her eyes.* I shall never get that on an instrument. Do it again, and look at the shoulder this time.` },
      { line: `The winner chooses the last piece of the evening. *She draws one long pin out of her hair, and hands it to you.* This is only the overture, darling. I’m going to put out the far lamp, and then we’ll see who’s still pretending to listen.`, pay: ["I was never pretending", "Leave one lamp lit"], back: `One, then. The little one. *It makes a small gold room with the two of you in it.* There’s an old rule about lovers and lamps, but I’ve forgotten how it scans. Come here and help me look for it.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "mingyue_g_marketlie",
        about: ["liuqing"],
        when: { arc: "pa_no_sour_notes" },
        line: `Liu Qing’s allowed one lie a week in our rooms, darling. On market day. It’s for her health. She saves up for it. Last week she told me, with tears in her eyes, that she’d always loved my cooking, and I gave it nine out of ten.`,
        replies: [
          { say: "Why only nine?", back: `She smiled a breath too soon. *Her own smile is slow, and not at all lazy.* I used to flinch at every one. Now I lie there the night before, and hear her in the dark, practising. Little false starts.`, later: `She got her ten, darling. She told me she wasn’t cold, and gave me the whole blanket. I didn’t mark it down until morning. Then I marked it twice.` },
          { say: "And the rest of the week?", back: `The rest of the week it’s all terribly true. “You snore.” “I’m jealous of the pipa.” “I was frightened today.” One needs a strong cup of something. I wouldn’t give back a single bar of it.` },
        ],
      },
      {
        id: "mingyue_g_gong",
        about: ["ruoxi"],
        line: `You know that Bai Ruoxi clangs. For a year I’ve lain on that roof while she hit things through my afternoons. Well, it’s stopped being a clang, darling. This week she’s coming in on the third beat, dead on, and I don’t believe that she knows why.`,
        replies: [
          { say: "Tell her!", back: `And have her stop? No. I changed the tune to fit. It’s a slow air now, with a glaive in it. I play, and she strikes, across two courtyards. It’s the longest conversation we’ve ever had.`, later: `I was ill yesterday and didn’t play, darling. At the usual hour there came one clang, very soft. It was a question. I got up and answered it.` },
          { say: "Perhaps she does know.", back: `Mm. I dropped a beat on purpose, to see, and I could hear that glaive hanging. *She holds up one finger, quite still.* Then I put the beat back, and down it came. Oh, she knows. She’d die sooner than say so.` },
        ],
      },
      {
        id: "mingyue_g_doors",
        about: ["chilian"],
        when: { beat: "ch3_b5" },
        line: `Six winters I sang for Chi Lian, and in six winters she never told me why the doors must be left open. “For the steam,” she’d say. It was sour, darling, that little steam. So one night I listened to the room instead.`,
        replies: [
          { say: "What did the room say?", back: `That I wasn’t the first. There’s a note sung deep into those beams, by a lower voice than mine, very tender, always the same one. I moved my song down to meet it. The water went quite still outside.`, later: `I went back to the springs, and I sang the low one again. Chi Lian shouted through the door that I was flat. I wasn’t. She’d gone hoarse.` },
          { say: "You never asked her?", back: `One doesn’t say to a woman like that, “I heard who you miss.” She’d have to drown somebody. I just leave a gap, second verse, eight bars. Anyone who likes may sing in it, from outside, where nobody’s looking.` },
        ],
      },
      {
        id: "mingyue_g_marching",
        about: ["hanfeng"],
        line: `Han Feng is a drinking song that falls over halfway. I’ve always said so. But I’ve had to change the ending, darling. I sat behind him on the wall for an evening, and he doesn’t fall over any more. He sits down. It’s a different cadence altogether.`,
        replies: [
          { say: "Did you play it for him?", back: `I did. He said, “That’s me?” Then he said, “Who’s that who comes in, there at the end?” I told him that was forty recruits wanting their supper. He had to go and look at a gate for a while.`, later: `Han Feng whistles his own tune now when he locks up, darling. He leaves out the end. I think it’s so that he can go indoors and hear it.` },
          { say: "He sings flat, you know.", back: `Magnificently flat. He’s flat the way a bed is flat. *She stretches until something clicks.* I’ve known men with perfect pitch whom I wouldn’t trust to hold my cup. When he hums, I put down whatever I’m carrying.` },
        ],
      },
      {
        id: "mingyue_g_flute",
        about: ["xiuyin"],
        when: { beat: "ch5_b3" },
        line: `There’s a flute across the valley after midnight. It’s Xiu Yin. She plays me a phrase with one note left out, as though she’d mislaid it, and stops. And I lie there in the dark, darling, and I pluck the missing one. We’ve never spoken of it.`,
        replies: [
          { say: "What happens if you’re wrong?", back: `A very long silence, and then the phrase again, slower, with great politeness. I’ve been wrong twice. I think she’s testing the hills. Or me. I got an odd number last week, and somewhere below us a door unlocked itself.`, later: `I left a note out of mine last night, darling. Xiu Yin found it before I’d lifted my hand. And then she added one of her own. It was very nearly naughty.` },
          { say: "You two should have tea.", back: `We did. It was dreadful. She talked to the teapot, and I fell asleep. That same night the flute said sorry, in four bars. And I said sorry back. We’re wonderful friends, so long as there’s a valley in the way.` },
        ],
      },
      {
        id: "mingyue_g_hatverse",
        about: ["sutang"],
        line: `Su Tang washes up to the saddest song I ever wrote, and she’s got every word wrong. There’s a hat in it, darling. There’s a cabbage. I wept over that song for a whole winter, and I was sitting on the scullery floor, crying with laughter into her apron.`,
        replies: [
          { say: "Will you change it back?", back: `Never. I kept my tune, darling, and I threw away my words. I’d been so careful with them, too. I’d put in a drowned moth. *She hums the line about the cabbage, tenderly.* One can’t improve on it.`, later: `They’re singing the cabbage song in the market, darling, and it’s gone wrong again. There’s a boat in it now. I followed a woman three streets to hear what became of it.` },
          { say: "The poor drowned lantern.", back: `Oh, he’ll be all right. He was always rather pleased with himself. *She runs a finger round her cup until it sings.* I do still play it properly, very late. Then I hear “hat”, and I’m quite well again.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}, darling. I went down into the square afterwards and just stood. Do you know what a place sounds like, the evening after? Sweeping. Hundreds of brooms, all out of time. I stayed until they’d found the beat.`, replies: [{ say: "How long did it take?", back: `Until the lamps. Then somebody laughed, two streets off, and a shutter went up, and it was a town again. I’ve written it for brooms. I’ll need eighty. You might ask your disciples.` }, { say: "Did you play for them?", back: `They asked me to. A victory march. I said I didn’t know any, and I played them something for getting children to sleep. *She plucks at your cuff.* It was sour, darling, the thing I told them. I know dozens.` }] }],
      arrival: [{ line: `{who} walked in this morning, and I put my hand flat on the strings. I always do, with a new one. I like to hear a person come through a door before I let anything else get in the way.`, replies: [{ say: "And what did you hear?", back: `Someone counting the steps to the way out. They stopped at eleven, though, and looked at the soup. I’d call that an opening bar.` }, { say: "In tune with us?", back: `Not in the least. Isn’t it lovely? We’d all gone a bit smooth. I’m moving my chair next to {who} at supper, darling, to be rubbed against the grain.` }] }],
      wedding: [{ line: `I played your wedding, darling, and I’ll confess something. When {who} came in, I had a grand processional ready, eleven pages. I looked at your face, and I threw it away and played the first thing my hands knew.`, replies: [{ say: "What was it?", back: `A rowing song. For going home upstream, when one’s tired. Nobody noticed. {who} did. She came past me at the end and squeezed the back of my neck, and walked on.` }, { say: "Did it hurt you?", back: `A little. In the middle, where the two of you breathed at the same time. *There is no tune in it at all.* And then I was glad, all the way down. I’d never had both of those sound at once.` }] }],
      office: [{ line: `So {who} has a seal now. I lay on the roof and listened to the first morning of it. A scratch, a sigh, and then a chair goes back, and it’s nine paces to the window. It’s rather a good rhythm.`, replies: [{ say: "Is that a bad sign?", back: `No, darling. The bad ones don’t get up. I had a very wicked landlord once who never moved from his desk, and it sounded like a tooth. {who} gets up. Something’s being minded.` }, { say: "You could help.", back: `I am helping. When the pacing goes past thirty I play something with a nice slow bottom to it, and the chair comes back. I shan’t mention it. It would sound like work.` }] }],
      realm: [{ line: `{realm}. It woke me, darling. Me! Every string on the rack sounded, all by itself, and then it was so quiet that I could hear dust. I lay there and thought, he’s gone somewhere I can’t hum.`, replies: [{ say: "I’m still here.", back: `I know. I heard you come down, and miss the fourth step, the way you do. *Her hand has closed on yours, and she seems not to have noticed.* I went back to sleep. I’ve never been so fond of a stair.` }, { say: "What note was it?", back: `Yours, but with more floor beneath it. I’ve had to go and buy a thicker string. The man asked what I meant to play on it, and I said I hadn’t the least idea, he keeps going down.` }] }],
      shadow: [{ line: `You went out to that dark business alone, and you came back in at the third bell with your boots in your hand, so as not to wake anyone. I was awake. You’ve one knee that ticks, darling, when it’s been hit.`, replies: [{ say: "You heard my knee?", back: `Through two floors. I counted the stairs for you. Then I heard you stand outside my door, and not knock. I nearly called out. I thought, no, let him have it, he thinks that he’s being so quiet.` }, { say: "It’s only a bruise.", back: `Mm. That one was a semitone off. *She taps the bench beside her, twice.* Put it up here. I’ve no medicine, but I’ll hum on it. It’s what we did on the river, and nobody ever lost a leg.` }] }],
      ruling: [{ line: `I had my window open for your last ruling. One of those men lied to you from start to finish, darling. A long, brown sort of note. And I heard you know it, and wait.`, replies: [{ say: "He told me in the end.", back: `Because you’d left him somewhere to put it. Most people snatch. You held the rest for so long that he simply fell into it. I’ve known great soloists who couldn’t do that.` }, { say: "You could have warned me.", back: `I did cough. *She demonstrates: it is musical, and completely useless.* No, I liked to hear you do it alone. If ever you’re truly stuck, I’ll drop a flowerpot. That’s a G.` }] }],
    },
    tables: {
      lost: [
        { line: `I’m told that you lost to {who}. At {game}, of all things. Come and lie down. I shan’t play you anything tragic. I’ll just do some rain.`, replies: [{ say: "Rain would be nice.", back: `*It is the lightest thing in the world, two strings and a fingernail.* There. You’d never think that anybody ever won anything, would you?` }, { say: "I nearly had it.", back: `I know, darling. “Nearly” is the most beautiful word there is to sing. It’s all mouth.` }] },
        { line: `{who} went by my door humming, after beating you at {game}. Going up, the whole way. I had to shut the window. It was so happy that I couldn’t think.`, replies: [{ say: "What was the tune?", back: `Something about a sailor’s aunt. I’ll teach it to you, darling, and you can hum it back next time. In a minor key. It’ll be very unsettling.` }, { say: "Let them enjoy it.", back: `You mean that. All the way down. *She puts her cheek on her fist, watching you.* What an odd, restful man you are.` }] },
      ],
      won: [
        { line: `You won at {game}, and {who} said, “Well played.” I was passing. It was only a little bit sour, darling. About as much as a good plum.`, replies: [{ say: "Only a little?", back: `One wants a drop of it. If there’s none at all, they weren’t trying, and one ought to be offended.` }, { say: "You just happened to pass?", back: `I was carried past, on a cushion, by my own curiosity.` }] },
        { line: `Do you know that you go up a half-step when you’ve won? “Good morning,” all along the gallery, like a small trumpet. Was it {who}, darling? Was it {game}?`, replies: [{ say: "It was. I was gracious.", back: `You were gracious in C sharp. I’m not complaining. I’d been wondering how to end the second movement.` }, { say: "I do not trumpet.", back: `Say that again. Just the last word. *She listens with her eyes shut, blissful.* Brass, darling. Pure brass.` }] },
      ],
    },
    views: {
      liuqing: `She does her accounts aloud, in our old boat talk, the sort one uses to children and cats. She’s frightened half the Metropolis, darling, and I’ve heard her tell a column of figures that it’s a good boy. I’ve tried to get that into a song since the autumn. I can’t better it.`,
      ruoxi: `She came to a recital, and she stood at the back with her arms crossed, and at the end everybody clapped but her. I was rather hurt. Then next morning there was a new bolt on my roof door, the kind that keeps out wind. She’d done it before dawn, darling. It hadn’t even squeaked.`,
      chilian: `She once paid me a pearl to stop singing. It was a love song. She said it was giving the lobsters ideas. She’d gone very red, and she was up to her chin in hot water, so one couldn’t be sure. I gave her the last verse for nothing, quite quietly, from the other side of the screen.`,
      hanfeng: `He asked me once to play something that had no meaning, because he’d had a long day of it. I’ve been asked for a thousand things, darling. I played him a scale. Up, and then down. He nodded all through it with his eyes closed. He said that it was the best one of mine he’d heard.`,
      sutang: `She was the first person to hear about my box of letters, and she’s the greatest gossip in the Nine Provinces, and it has never once come back to me. I listen for it. People think that she’s all top notes. There’s a great still drone under there, and the whole tune’s been standing on it.`,
      xiuyin: `She apologised to my pipa for touching it. Then she looked along the neck, and said that one fret was off by a hair, and had been for some time. Eighteen years, darling! I’d thought that it was me. I’d been bending that note to make up for it since I was nine.`,
      waner: `She purrs, and it’s all in the front of the mouth, for the gallery. Everybody falls over. But she was sitting on the stair one night, with her shoe off, looking at a blister, and she said, “Ow.” Just that. It was the prettiest sound she’s ever made, and I’ve never told her that I heard it.`,
      linyue: `She tiptoes past my room till noon, and she carries the bucket in both arms so that it won’t clank. She’s the only one who does. So when she’s got a hard day coming, darling, I make myself get up, and I play one small thing at the window as she goes by. She thinks it’s chance.`,
    },
  },
  pastime: {
    kind: "music",
    title: "The Second Voice",
    place: "Her rooftop pavilion, dusk",
    start: [
      `Sit here, darling, close, where I can hear you count. I’ll give you a phrase, you hand it back, and we’ll see how long it grows.`,
      `Five strings, and nobody’s bought a ticket. I’ll begin. When we come to the last note I shall stop, and you’ll have to decide how it ends.`,
      `I’ve had a tune by the tail all day, and it won’t turn round for me. Take the other end, darling. Just play me what I play you.`,
    ],
    mid: [
      `Mm, yes. Now the same again, with a little more road on it.`,
      `Don’t watch my fingers. They’re dreadful gossips. Listen.`,
      `That one you leaned on. I’d only touched it. I like yours.`,
      `You’re holding your breath, darling. The tune needs some of that.`,
      `Nearly the end. I haven’t decided it. I’m leaving that to you.`,
    ],
    splendid: [
      `I had an ending ready, darling. Yours was the other one. The one I couldn’t find. *Her hand is still on the strings.* Don’t tell me how. Just stay where you are.`,
      `Every phrase came back, and by the third they weren’t mine any more. I went under your last note, and there was a floor there. Usually I have to be the floor.`,
      `Listen. No, after. That’s the whole courtyard, not coughing. They put down their brooms, darling. Somebody’s forgotten a kettle. *Her eyes are very bright.* That took two of us.`,
    ],
    fair: [
      `You lost me round the bend, and then I heard you come running to catch up. I shouldn’t like it without the running, now.`,
      `A pretty thing with a hole in its sock. I’d put it on again tomorrow, darling. And your last note was kind. One can’t teach that.`,
      `Two slips, and you kept on. Do you know how many people stop and say sorry? A tune doesn’t want an apology. It wants its other foot.`,
    ],
    poor: [
      `Oh, my darling. That was a cat, falling down a stair, with a tray. *She has collapsed against you, helpless.* And it landed on its feet! Again. I want to meet that cat properly.`,
      `Mm, no. Not one of them. But you know, I’ve sat with great players who never missed and never once looked up to see if I was there. You looked up every time.`,
    ],
    talks: [
      {
        id: "mingyue_p_carter",
        line: `I’ve got a pupil, darling. He’s sixty, he drives a cart, and his hands are like two spades. He wants one tune, only the one, to play for his wife at the new year. He’s paid me in turnips. He’s the most hopeless person I’ve ever loved.`,
        replies: [
          { say: "Will he learn it in time?", back: `He won’t. I’ve counted. So I’m taking notes out, one a week, and not telling him. By new year it’ll be five notes long, and he’ll have every one of them right. That’s all a tune is. The rest is upholstery.`, later: `He played it for her! She said, “Is that it?” and then she made him do it eleven times. There’s another sack of turnips, darling, and I’ve wept on all of them.` },
          { say: "Which tune is it?", back: `The one she sang when he met her. He couldn’t remember it, so he took me to the bridge and pointed at the air. “It went about there,” he said. *Her voice has gone quite plain.* It did go about there. I found it.` },
        ],
      },
      {
        id: "mingyue_p_morning_a",
        line: `Shall I tell you a dull thing? Every morning, before I open my eyes, I still reach out and pluck the A. To see if it’s there. This morning I’d lost the pipa under the bed, darling, and I lay there with my hand on nothing, and it was so quiet.`,
        replies: [
          { say: "What did you do?", back: `I waited. And a rooster went off, the vain one, holding on and on as he does. And I thought, oh, thank heaven, it’s only you. I’ve loathed that bird for years. I sent him down some corn.`, later: `I let the rooster go first now, darling. I lie with my hands under the blanket and wait. He’s flat every single day. It’s like being told that one’s house is standing.` },
          { say: "Reach for me instead.", back: `You haven’t got an A. *She lays two fingers inside your wrist, all the same.* No, but you’ve this. And I’d have this, wouldn’t I, even then? It comes in through the hand. ...Oh. Don’t move, please.`, later: `I’ve been thinking about your wrist, darling. I lost the pipa under the bed again, and I lay there in the quiet and remembered it. I slept until two.` },
          { say: "I’ll describe the rooster to you.", back: `Would you? If it ever came to that? “Today he was brown, and furious”? *She laughs, and wipes one eye with the heel of her hand.* That would do. I believe that would actually do. You must practise being accurate about brown.` },
        ],
      },
      {
        id: "mingyue_p_bell",
        line: `I’m saving up for a bell, darling. There’s one in a junk shop in the harbour, off some drowned temple, with a crack in it. It ought to be a D, and I can’t abide a D, but the crack’s pulled it into something nobody has a name for. I go and visit it.`,
        replies: [
          { say: "Where would it hang?", back: `Here, by the stair, for people to knock with. Everyone rings a cracked bell the same way, darling. Gently, and then they say “sorry” to it. I think I shouldn’t mind being woken by that.`, later: `The bell’s come, darling. It took three men and a donkey. I’ve rung it once. It sounds like somebody clearing their throat before they say something true.` },
          { say: "A bell that’s wrong?", back: `It isn’t wrong. It went down with a temple, and fish have listened to it. *She bends a string, hunting.* There. Just about there. I’ve met a good many perfect bells, darling, and I couldn’t tell you one from another.` },
        ],
      },
      {
        id: "mingyue_p_undress",
        night: true,
        line: `Leave the strings, {name}. They’ll hum for a minute by themselves, they always do when we’ve been good. *She has begun, unhurriedly, to take the pins out of her hair and hand them to you, one at a time.* That’s how long I’m giving you to say something sensible.`,
        replies: [
          { say: "You’ve dropped one.", back: `Have I? *It rolls under the bench, ringing, and neither of you looks at it.* That was sensible. That was dreadfully sensible, darling. You’ve about four beats left. I should use them on something else.`, later: `I found that hairpin, {name}. It was under the bench, where you didn’t look for it. I’ve put it back there. I like to think of it as a bookmark.` },
          { say: "Play me one more?", back: `With what? You’re holding all my pins. *Her mouth finds the corner of yours, and she hums the first bar there, very low.* That’s the tune. You’ll need to come closer for the words. There aren’t many.` },
        ],
      },
    ],
  },
};
