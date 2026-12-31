import type { TableWords } from "./types";

/** Light tables (pitch-pot, a few exchanges): Mei Ying, Shu Yao, Yan Luo, Shen Yi, Qing Mo, Ling Xiao, Mo Qing. */
export const LIGHT_D: TableWords[] = [
  /* ============================================================ Mei Ying */
  {
    id: "meiying",
    pick: { pitch: "Pitch-pot, darling liar? One of those pots is real. Oh, you’ve spotted it already. You’re no fun at all." },
    greet: {
      first: "A little game, just us two? How sweet. I should warn you that I cheat. I should also warn you that I’ll be furious if you let me get away with it. Pour, darling.",
      day: [
        "I came as myself today. It took me an hour to choose her. Say something about the earring, darling. There’s only one; I’ll tell you why if you’re good.",
        "Don’t get up. I’ve just spent the morning as a coat stand in the Hall of Elders. My arms ache and I know everything.",
        "I was going to be late and mysterious. Then I smelled the egg tarts. Hand them over, little villain.",
      ],
      night: ["Shh. The guard outside thinks I’m a rather large cushion. Come and sit on the cushion, darling liar. Slowly. She’s been waiting up for you."],
      soon: ["Again, so soon? I hadn’t even finished pretending not to watch the door. You’ve ruined my entrance."],
      missed: ["Days, darling. I had to flirt with your portrait. It’s very stiff. I drew it a moustache on the third day, and I’ve rather fallen for him."],
      afterWin: ["You caught me cheating last time and you won regardless. I went home and stared at the ceiling. Nobody’s ever done both."],
      afterLoss: ["You lost to me last time. I cheated four times. You looked at me after each one and said nothing. That’s flirting, little villain."],
    },
    checkIn: {
      ask: ["Now, no lies. *She props her chin on her hands.* I’ll know; I invented most of them. How was your day, really?"],
      moods: {
        good: {
          say: "Lovely. No tricks",
          back: "It’s true! Look at you, not a seam in it. *She walks a slow circle round you.* How do you do that? I’d need four mirrors. Tell me everything. I want to steal it and wear it out.",
          later: "I tried on your good day, darling. The one you told me about. It was a little big in the shoulders. I looked wonderful.",
        },
        tired: {
          say: "Tired of being looked at",
          back: "Oh. *She lifts one finger, and every lamp but one goes out.* There. Now nobody can see you. I’ve put a very boring wall round us both. Not even I’m looking. Put your face down, darling.",
          later: "Somebody asked where you’d got to last time. I told them you’d turned into a wall. They went and knocked on it. For ages.",
        },
        rough: {
          say: "I wore a smile all day. It hurt",
          back: "I know. I saw it from the gallery. Beautiful work. *She reaches over and pushes the corner of your mouth down with one finger.* You can stop now. It’s only me, and I know what they weigh.",
          later: "You left your brave face here last time, little villain. I kept it safe in a drawer. You don’t need it back, do you?",
        },
      },
    },
    quips: {
      yours: ["Oh, how vulgar. Do it again.", "I moved that! I moved it and you still…!", "Stop being good at things. It’s common."],
      hers: ["Skill, darling. Mostly skill. Look at my face.", "Did I do that? Little me?", "Nine hundred years, and I still want to clap."],
      think: ["You’re watching the wrong hand. Or are you?", "I’m being very good. It’s horrible.", "What a dreadful frown. May I borrow it?"],
      ahead: ["I’m winning honestly. I feel quite ill."],
      behind: ["I’m letting you, darling. *A tail twitches.* I’m not letting you."],
      night: ["My robe’s real. The knot’s an illusion.", "Look at me like that and I’ll drop something."],
    },
    lost: [
      "You won! And you saw every single thing I did! Oh, I could bite you. I might. Come closer and find out.",
      "Beaten. I shall tell everyone I was distracted by your collarbones. It has the charm of being partly true.",
    ],
    won: [
      "Mine! *She bows in five directions, to nobody at all.* And I only cheated twice. That’s practically a vow of chastity.",
      "I win, little villain. Pay up. I’ll take a compliment, a tart, and that sulky look you’ve got. All three.",
    ],
    draw: ["A tie? How dull. Let’s each tell people we won. I’ll do the crying."],
    talks: [
      {
        id: "meiying_earring",
        line: "Everyone thinks I steal earrings in pairs. Amateurs do that. You take ONE, darling. If two vanish, she buys more. If one vanishes, she searches her own bedroom for a month. In a temper. I bring a stool.",
        replies: [
          { say: "Whose is that one?", back: "A Minister of Rites. He’s told his wife that he doesn’t know how it got there, either. *She sighs with bliss.* I don’t even want the earring. I want the breakfast.", later: "The minister’s earring? I put it back, darling liar. On his other ear. He found it at court. I’ve had to lie down twice since." },
          { say: "And the ones you’ve taken off me?", back: "Off you? Never. *Her eyes slide away.* …A button. A ribbon. One sock, in the spring. I don’t do anything with them. They’re just nice to know about." },
        ],
      },
      {
        id: "meiying_dogs",
        line: "I’ve faced hunters, darling, and two holy purges. But there’s a little dog in the kitchens, about so big, with a bow on, and every time I walk past in a perfect face it looks at me and says, “Fox.” Out loud! To everyone!",
        replies: [
          { say: "Bribe it", back: "I’ve tried! It took the chicken. It ate the chicken. It looked me dead in the eye and said it AGAIN. That animal will go far in government.", later: "We’ve come to terms, that dog and I. I scratch its ears and it says “Fox” very quietly. I think it’s an endearment now." },
          { say: "It can see you too, then", back: "Oh. *She stops with a tart half way to her mouth.* So there are two of you. And one has a bow. …I’ll have to be nicer to it. How annoying." },
        ],
      },
      {
        id: "meiying_laughs",
        line: "I collect laughs. Truly. I can do an empress, an abbot, a man falling off a horse. I’ve three hundred. I can’t do yours. I’ve tried in the bath. It comes out like a goose being polite.",
        replies: [
          { say: "Do the goose", back: "*She does. It is, horribly, you.* Don’t laugh! No, do. There, THAT one, I haven’t got that one! Do it again! Stand by the light!", later: "I’ve got it, darling liar. Your laugh. Three weeks I’ve worked. I did it in a corridor and two of your disciples stood to attention." },
          { say: "Maybe that one’s not for stealing", back: "Everything’s for stealing. *But she’s stopped smiling, or she’s started; it’s hard to tell.* Then I suppose I’ll simply have to stay near it. What a nuisance." },
          { say: "Teach me your real one", back: "You have it. *She waves a sleeve in front of her mouth.* It’s the ugly one, with the snort. I’ve been telling people it’s a pig." },
        ],
      },
      {
        id: "meiying_faces_night",
        night: true,
        line: "Do you know what men used to ask me for, darling liar, after dark? Other women. An empress, a neighbour. You’ve never once asked. I had such a good empress ready. What do you want tonight?",
        replies: [
          { say: "The one with the crooked smile", back: "Her? *It’s barely a breath.* She’s so out of practice. She doesn’t know what to do with her hands. *They’re already inside your robe.* …She’s remembering. Oh, she’s quick.", later: "She’s been asking after you. The one with the crooked smile. I’ve told her not to be so eager. She bit me." },
          { say: "Surprise me. I’ll still know you", back: "In the pitch dark? With my mouth shut? *She leans over and blows out the last light.* Prove it. Find me, little villain. I’ll give you one hint, and it’s warm, and it’s moving." },
        ],
      },
    ],
    asks: [
      {
        id: "meiying_ask_teapot",
        title: "Your first ever disguise",
        text: "A teapot. *She covers her eyes.* I was twenty, which is nothing, I was practically a puff of fur. Mother said start with something that doesn’t move. So I was a teapot! Beautiful! Blue! Only I’d kept my ears. And I got stuck. An old monk came along and took me home. He knew, darling. He must have known. I had FUR on the lid. He put me on a shelf in the sun and talked to me for half a month about his knees. When I came loose, he said, “Ah, well. It never did pour properly.”",
      },
      {
        id: "meiying_ask_edict",
        title: "A state secret, please",
        text: "There was an emperor, long before your time, darling. I hope. He hated foxes. He passed an edict: all foxes to leave the capital by the new moon, on pain of death. Seals, drums, the lot. It’s still in force! Nobody’s repealed it. And do look at the signature some day, if you’re ever in the old archive with a lamp. *She’s purring with joy.* He’d a cold that week. He was in bed. I sat through that whole council in his hat, and I thought, well, if I vote against, they’ll suspect.",
      },
      {
        id: "meiying_ask_honest",
        title: "Something you’ve never stolen",
        text: "Shoes. Never shoes. *For once she doesn’t dress it up.* The winter after the warren, I was going from door to door in whatever face I could hold. I wasn’t holding them well. There was a cobbler’s wife with five children and not a thing in the house. She looked at my feet. She must have seen paws, darling; I was so tired by then. She said, “Well, those won’t do,” and she went and got her own boots. I’ve robbed four treasuries. I’ve never been able to pass a pair of shoes on a step without straightening them.",
      },
      {
        id: "meiying_ask_tail",
        night: true,
        title: "What undoes you, Mei Ying?",
        text: "Oh, that’s a wicked thing to win. *She folds her sleeves, unfolds them, and gives up.* It’s not the clever things. I know all the clever things; I taught an empire half of them. It’s when you’re nearly asleep. You reach out, with your eyes shut, and you find the base of my spine as if you’d left your hand there earlier. And you don’t do anything. You just hold on. *She takes your hand and puts it exactly there.* I’ve no lie for that. I go all to water. There. You feel that? That’s nine hundred years of poise, and it’s purring.",
      },
    ],
    hers: [
      {
        id: "meiying_her_first",
        line: "I win, so you confess. The first time you saw me. Every trick I had, and you walked straight through. What did you see, darling liar? I’ve been dying to ask, and I’ve been too proud.",
        replies: [
          { say: "Somebody bored and rather sad", back: "How rude. *She turns her cup round once, then again.* I had fox-fire going. I had music! Hmph. Bored. …What a horrid, horrid man you are. Stay there.", later: "I’ve been thinking about “bored and rather sad”. I looked for her this morning in the glass. She was out, darling. Somebody else had moved in." },
          { say: "The burr in your sleeve", back: "There was a BURR? *She is on her feet.* All that silk, a whole entrance, violet smoke, and there was a burr? And you didn’t say? For how long?!" },
        ],
      },
      {
        id: "meiying_her_lie",
        line: "Tell me the best lie you ever told. Professional interest. I’ll rate it. I should say that nobody’s ever scored above a six.",
        replies: [
          { say: "“I’m fine.” Everyone buys it", back: "Mm. Simple. Old. No moving parts. *She holds up seven fingers, looks at them, and slowly takes your hand instead.* I didn’t buy it, you know. I was only being polite.", later: "Seven out of ten, that “I’m fine”. I lay awake over the other three. Are you, darling? You can lie. I’ll only want to know." },
          { say: "I told you I’d let you win", back: "You did WHAT? *Every tail goes up.* When? Which time? Which time, little villain? Oh, that’s an eight. That’s an eight and I hate it." },
        ],
      },
    ],
    peek: {
      offer: [
        "You won, you wretch, so I pay. I’ll put something on for you. No smoke, no borrowed curves, and not a great deal of silk. You say what. I’ll watch your face. That’s MY prize.",
        "I could be wearing anything by the time you’ve blinked, darling liar. That’s cheating. Tonight I’ll go behind the screen and do it with buttons, like a person. So? Which?",
      ],
      after: [
        "There. Everything you can see is real. Do you know what that costs a fox? *She holds out her wrist, to be pinched.* Stop looking for the edges. There’s no trick. Look at the middle.",
        "Oh, I hoped you’d say that one! I was laughing at you, the whole time I was doing it up. I’ll go and change now. *She doesn’t.* You may keep the pulse.",
      ],
      hints: ["What’s left when the smoke clears", "Something I didn’t conjure", "The truth, more or less", "One tail’s worth of silk", "What I told you I’d burned", "Guess. You’ll be wrong"],
    },
  },

  /* ============================================================ Shu Yao */
  {
    id: "shuyao",
    pick: { pitch: "Pitch-pot, Sovereign. This one was the terror of her street. She was asked to stop playing for money." },
    greet: {
      first: "If it please you, this one will sit here. *She does, and sinks an inch into the cushion.* Forgive her. It’s been some time since anyone set out a second cup. She forgot how much one is supposed to weigh.",
      day: [
        "This one arrived early and came in through the wall. She then went out again and used the door. One should make an effort.",
        "Good evening, Sovereign. Or good morning. The curtains are drawn, and this one has stopped asking them.",
        "Two generals in the lantern hall have been arguing since supper about a bridge. They’ve been dead three hundred years. This one is very glad to see you.",
      ],
      night: ["This one has warmed her hands at the lamp, Sovereign. It took an hour. Give her yours quickly, before it’s wasted. No. Closer than that."],
      soon: ["You’ve come back. *Her lantern gives her away before her face does.* This one had only just finished missing you. She will have to put it all back."],
      missed: ["Eleven evenings, Sovereign. This one doesn’t reproach you. She only mentions the number. She has mentioned it to the cups as well."],
      afterWin: ["You defeated this one last time. She has told all the dead. Some of them laid wagers. You’ve made an old washerwoman very happy."],
      afterLoss: ["This one won last time, and she was not humble about it. She rang her bell. Twice. In an empty corridor. Pray forget it."],
    },
    checkIn: {
      ask: ["And how were the living today, Sovereign? Yours in particular. This one has plenty of time, and she’s fond of the subject."],
      moods: {
        good: {
          say: "The living did well today",
          back: "Then sit nearer, if it please you. *She holds her palms toward you as one does to a stove.* A happy person gives off heat. You wouldn’t notice it. This one can feel it from the stairs.",
          later: "The warmth you brought last time lasted this one two days, Sovereign. She was careful with it. She kept the door shut.",
        },
        tired: {
          say: "Tired enough to haunt something",
          back: "It’s mostly standing about. You would hate it. *Cool fingertips settle over your eyelids, light as paper.* There. This one is very good for headaches. It is the only thing the grave taught her.",
          later: "Your headache, Sovereign. Did it go? This one carried it as far as the door. After that they’re supposed to find their own way.",
        },
        rough: {
          say: "Someone’s name went dark today",
          back: "*She doesn’t say she’s sorry. She takes a slip of white paper from her sleeve, and a brush.* Tell this one how it was written. She will see that they have a light. You needn’t talk about it otherwise.",
          later: "The light is burning well, Sovereign. This one looked in before she came. It leans a little toward your side of the hall.",
        },
      },
    },
    quips: {
      yours: ["Ah. The generals will be insufferable.", "How rude. How very well done.", "This one felt that. She doesn’t feel much."],
      hers: ["Four hundred years of steady hands.", "This one is not smiling. Look closely.", "Oh. Did that go in? How unladylike."],
      think: ["Take as long as you like. This one will keep.", "You breathe so loudly. It’s lovely.", "Somebody’s walked through her. One moment."],
      ahead: ["This one is winning. She feels almost pink."],
      behind: ["It’s no matter. This one’s already lost worse."],
      night: ["You’re warm there. And there. And… oh.", "This one’s sash has slipped. It’s had help."],
    },
    lost: [
      "Defeated. This one shall go and stand in a mirror and not appear in it.",
      "You’ve won, Sovereign. *A bow, deep and exact; then, from the bottom of it:* This one lets nobody else see her pout.",
    ],
    won: [
      "She has won. *The little bell in her sleeve rings, though she hasn’t moved.* That was the wind. It was certainly the wind.",
      "This one’s victory, Sovereign. In life she’d have run into the street to tell someone. You’ll have to be the street.",
    ],
    draw: ["Neither one nor the other. This one knows the condition well. It’s pleasanter with company."],
    talks: [
      {
        id: "shuyao_crust",
        line: "Do you know what this one misses? Not silk. Not sunlight, even. The crust at the bottom of the rice pot. Her mother scraped it out with a shell and they’d fight for it, all of them, with chopsticks. It made such a noise.",
        replies: [
          { say: "I’ll scrape you some tonight", back: "She can hardly taste it, you know. *Her lantern has gone gold round the edges.* It isn’t the tasting. Would you… would you fight her for it? Just a little? She’d like you to lose.", later: "This one still has a piece of that crust, Sovereign. In a box. It’s the first thing she’s won in a scuffle in four hundred years." },
          { say: "Who usually won the fight?", back: "This one. She bit. *Said with perfect composure.* She was a very quiet child. People drew the wrong conclusions." },
        ],
      },
      {
        id: "shuyao_walked",
        line: "A disciple walked through this one today. Straight through, with an armful of laundry. He said “sorry” to a pillar. It isn’t painful, Sovereign. It’s like being a doorway. One would rather be asked.",
        replies: [
          { say: "I’ll have them all wear bells", back: "Forty bells, on forty disciples? *Her mouth moves, about the width of a thread.* That is a haunting, Sovereign. You’d be doing this one’s work for her. …Would they be small bells?" },
          { say: "I’d never walk through you", back: "No. You step round. You’ve done it since the first day, even in the dark. *She looks at her hands.* This one noticed. She’s stood in your way on purpose, once or twice, to have it happen.", later: "You stepped round this one in the corridor this morning, with your nose in a letter. You didn’t even look up. She’s been solid all day." },
        ],
      },
      {
        id: "shuyao_salt",
        line: "The disciples have begun leaving out bowls of salt. To keep this one away, she supposed. She was a little hurt. Then she found a note. It said, “For the ghost lady, in case her food is bland.”",
        replies: [
          { say: "What did you do with it?", back: "She salted everything. *She lifts her chin.* The soup. The tea. A plum. It was dreadful, and she finished every mouthful. One doesn’t waste a kindness because it’s the wrong flavour.", later: "There was pepper this morning, Sovereign. With a drawing of this one. They’ve made her very tall. She has hung it by the generals." },
          { say: "They like you, Shu Yao", back: "They used to scream. *She folds the note, which she has evidently been carrying, back into its creases.* This one was rather good at being screamed at. She has no training for soup." },
          { say: "I’d have guessed they feared you", back: "So had she. She’d prepared a dignified face for it. *A pause.* She wore the dignified face while she read it four times." },
        ],
      },
      {
        id: "shuyao_cold_feet",
        night: true,
        line: "This one owes you an apology. The first night. You yelped, Sovereign. In the bed. She hadn’t thought about her feet. She has since been practising, against a hot brick. She has very nearly married the brick.",
        replies: [
          { say: "Put them on me anyway", back: "They’re still cold. *They are; and then slower, and higher, the rest of her follows, cool as silk drawn out of a stream.* You didn’t yelp. You said something else. This one would like to hear that again.", later: "This one has given away the brick, Sovereign. It went to a good home. She told it there was somebody else." },
          { say: "I yelped because I wanted you", back: "That is a gallant lie. *Her veil slides off by itself and nobody has touched it.* Tell this one another. Tell it to her throat, just here, where it used to be ticklish. …It is still ticklish." },
        ],
      },
    ],
    asks: [
      {
        id: "shuyao_ask_paste",
        title: "Were you ever naughty?",
        text: "This one was a model daughter. *A pause of unusual length.* There was a neighbour. Master Fu, a silk merchant. He called her father’s work “cheerful”. In that voice, Sovereign. So one night she took the lantern paste. It’s rice and alum, it sets like iron. And he always left his shoes out on the step, side by side. She was eleven. She did the soles very evenly. *Her voice hasn’t altered at all.* He stepped into them at dawn, in front of the whole street, and he bowed to a customer. He bowed, Sovereign. And he stayed there.",
      },
      {
        id: "shuyao_ask_generals",
        title: "Who haunts whom in there?",
        text: "The dead are dreadful neighbours. There’s General Pang and General Suo. They killed one another over a bridge; it was washed away the same spring. Every night, on the hour, they fight it again, up and down the corridor. Nobody can sleep. So this one went to them in her best sleeves and said, “Gentlemen, who won?” They looked at each other. They’d never asked. *She sips from an empty cup.* Now they play cards. They cheat. They call each other terrible names, and if one’s late the other goes and stands by his lantern until he comes.",
      },
      {
        id: "shuyao_ask_wedding",
        title: "Something you’d like to do",
        text: "She would like to go to a wedding. You’ve gone quiet, Sovereign. Don’t. Not in the red. Somebody else’s. She’d like to be a guest. The kind who comes for the food, and has opinions on the hat, and sits by a great-aunt. She’d like to be told the groom’s no good, in a whisper, by a stranger. And there’d be dancing, and some boy of six would be made to dance with her, and he’d tread on her feet. *She thinks about it.* He’d go right through, of course. She’d say “ouch”. One must be polite.",
      },
      {
        id: "shuyao_ask_warm",
        night: true,
        title: "What does it feel like?",
        text: "To be touched? *She answers it with care, as she answers everything.* You must imagine a house, Sovereign, with the shutters up. Four hundred winters. The water clock has run dry. And then somebody comes in with one candle. He doesn’t throw the windows open. He goes from room to room, and wherever he stops, there’s a chair, and a cup, and a colour on the wall she’d forgotten she chose. *She undoes the ribbon at her collar and lays your palm on the skin beneath; it is warming as you hold it.* That was the stair. There are more rooms. She would like you to be thorough.",
      },
    ],
    hers: [
      {
        id: "shuyao_her_keep",
        line: "This one has won, so she’ll ask. If you were to haunt a place, Sovereign, a long, long time from now, which would it be? One should choose. This one never got to. She ended up with a corridor.",
        replies: [
          { say: "Wherever this table is", back: "It has a draught, and a short leg. *She rests one hand flat on it.* Yes. This one could bear that. She’d have the side by the lamp. You would have to stop leaving crumbs for eternity.", later: "This one has been looking at the table, Sovereign. For four hundred years’ use, it wants a new leg. She has asked the carpenter. She didn’t say why." },
          { say: "The kitchens, at breakfast", back: "Oh, that’s good. That’s very good. *She seems honestly struck.* All that shouting. This one has been haunting quite the wrong end of the building." },
        ],
      },
      {
        id: "shuyao_her_song",
        line: "Is there a tune you catch yourself humming, and couldn’t say who gave it to you? The dead all have one. This one likes to ask while people can still be asked.",
        replies: [
          { say: "There is. It’s very old", back: "*She listens as you hum it, and her lantern burns lower and lower, until it’s hardly there.* No. This one doesn’t know it. She thought she knew them all. Hum it once more, please.", later: "This one hummed your tune to the oldest lantern in the hall, Sovereign. It flickered. It has never done that for anyone. She thought you might like to know." },
          { say: "Whatever the cook was singing", back: "The one about the miller? *A silence.* This one has heard all nineteen verses. She was in the wall at the time. She could not decently leave." },
        ],
      },
    ],
    peek: {
      offer: [
        "You’ve won handsomely, Sovereign. In this one’s day a lady dropped a handkerchief. She has been considering what else a lady might wear. If it please you, say, and she will go and put it on.",
        "This one kept a few of her things. *She is a little brighter at the edges than she was.* They are two hundred years out of fashion, Sovereign, and there is very little of them. Which would you see? She’ll wait. She’s famous for it.",
      ],
      after: [
        "Mm. This is the good lamp. *She has chosen just where to stand in it.* This one has been a rumour, and a draught, and a cold spot on the stair. She has never before been looked at like that.",
        "You may close your mouth, Sovereign. The dead talk. ...This one is lying. She intends to tell them everything.",
      ],
      hints: ["Something a little sheer. Forgive her", "What she was never buried in", "The one from her own day", "Something for a very late caller", "What the mourners never knew about", "She will drift in. Wait"],
    },
  },

  /* ============================================================ Yan Luo */
  {
    id: "yanluo",
    pick: { pitch: "Pitch-pot. Admissible. I’ve measured the distance. It was short by a thumb. I have corrected it in your favour." },
    greet: {
      first: "You wish me to sit across from you, with no charge read. *He remains standing for a moment.* Forgive me, Sect Master. In three centuries, everyone I’ve shared a table with wanted something moved up the list.",
      day: [
        "I am on time. You are early. I’ve recorded it as eagerness, and shall not say whose.",
        "The kitchen cats came before me this morning over a sardine. I heard both sides. I ate the sardine.",
        "I have left the ledger in my room, Sect Master. My hand keeps going to where it isn’t. Occupy it. Pour something.",
      ],
      soon: ["Returned already. A repeat offender. Good. I’d kept the bench warm; it’s a figure of speech, but I also sat on it."],
      missed: ["You were absent several days. I waited an hour each evening, which is the custom of the court. Then I waited another, which isn’t."],
      afterWin: ["You prevailed last time. I have reviewed the evidence and can find no grounds for appeal. I looked for quite some time."],
      afterLoss: ["You lost last time. I notice you’ve come back to the scene. They always do. Sit, Sect Master. I’m glad of it."],
    },
    checkIn: {
      ask: ["State how you are. *He considers the phrasing.* No. That’s how I ask the other sort of question. How are you, Sect Master?"],
      moods: {
        good: {
          say: "Well. No complaints",
          back: "No complaints. *He looks almost suspicious, and then almost pleased.* I’ve sat in courts for three hundred years and never once heard that entered. Say it again. I’d like to know how it’s spelled.",
          later: "“No complaints.” I wrote it on a slip, Sect Master, and found it in my sleeve during a very bad morning. It served.",
        },
        tired: {
          say: "Tired of deciding things",
          back: "Then I shall decide. You will have the red cup, the left cushion, and an hour. *He takes the papers out of your hands and squares them.* These are adjourned. Anyone who objects may do so to me.",
          later: "Four people objected to your hour of rest, Sect Master. I heard them in alphabetical order. There was one left by the end. He apologised.",
        },
        rough: {
          say: "I was too hard on someone",
          back: "*He pours, and is silent for exactly as long as it takes.* Did you hear them out? Would you do it again? Then sleep on the first and mend the second. It’s all I’ve ever found that works.",
          later: "The person you were too hard on. Have you seen them? I don’t ask as a judge, Sect Master. I once waited a century, and I don’t recommend it.",
        },
      },
    },
    quips: {
      yours: ["Noted. With extreme reluctance.", "Clean. I can find no fault. I’ve looked.", "The court is displeased and impressed."],
      hers: ["One stroke. As it should be.", "I felt nothing. That’s untrue. I enjoyed it.", "Let the record show I smiled."],
      think: ["Take your time. Nobody has ever hurried me twice.", "You’re perspiring. It isn’t a crime.", "I’m listening to your breathing. Old habit. Sorry."],
      ahead: ["The balance of evidence is against you."],
      behind: ["I am losing. How bracing."],
    },
    lost: [
      "I am beaten. *He bares his neck half an inch, with perfect gravity.* It’s a joke, Sect Master. I’ve been working on it since supper.",
      "The verdict is yours. I accept it without appeal, and with a second helping, if there is one.",
    ],
    won: [
      "I win. *A long, thoughtful pause.* Nobody is weeping. What a very pleasant way for something to end.",
      "Judgement for me. The penalty is that you tell me something amusing. I’ll wait. I’m told I laugh like a cellar door.",
    ],
    draw: ["Neither party convicted. *He sounds deeply content.* I’ll have it framed, Sect Master. I’ve never owned one."],
    talks: [
      {
        id: "yanluo_barber",
        line: "I cut my own hair. You’ll have noticed that the left side is stricter than the right. I cannot sit for a barber, Sect Master. He tilts one’s head forward and asks if one is comfortable. I know that question. I used to ask it.",
        replies: [
          { say: "I’ll cut it. Sit facing me", back: "Facing. *He turns the thought over as he might a coin of doubtful origin.* I’d see your hands. Yes. Very well. If you ask me whether I’m comfortable, I shall leave.", later: "I’ve been told that my hair is even. By a guard. Unprompted. He seemed alarmed at having said it. I thanked him. That alarmed him more." },
          { say: "The left side looks stern", back: "It’s the senior side. *There’s no movement in his face whatever.* The right has only been serving since spring. I’m told it shows promise." },
        ],
      },
      {
        id: "yanluo_smile",
        line: "Your steward has asked me to smile more. For the junior disciples. I tried it at breakfast. Nine of them confessed to things. One wasn’t even ours. He’d only come about the drains.",
        replies: [
          { say: "Anything serious?", back: "A window. A pie. Two romances. *He folds his hands.* I sentenced the pie to be replaced. The romances I let off with a warning, and the warning was that he should tell her before someone else does.", later: "One of the two breakfast romances has been to see me, Sect Master. She said yes. He wept on my sleeve. I’ve no procedure for it. I patted him." },
          { say: "Show me the smile", back: "*He does. Behind you, very faintly, a cup cracks.* …Yes. It’s the teeth, I think. I’ve been advised to hold a flower." },
        ],
      },
      {
        id: "yanluo_peppers",
        line: "I’ve planted peppers. In a pot, on the sill. I’m told one should talk to plants. I had nothing prepared, so I read them the property law of my old province. They’ve doubled in size. I think it’s the clauses about boundaries.",
        replies: [
          { say: "Try them on poetry next", back: "I did. They wilted. *He seems privately vindicated.* It was my own poetry. That may be evidence, but I prefer to think they’re simply of a legal temperament." },
          { say: "Are they hot?", back: "I tried one yesterday. I then lay down on the floor. I believe I saw my grandfather, and he told me to drink milk. They’re extraordinary, Sect Master. I’ve brought you two.", later: "You ate the pepper, Sect Master. I heard it from the ridge. I’m so very proud of them." },
          { say: "Property law? Truly?", back: "Chapter nine. Hedges. *He lowers his voice.* One of them leans in." },
        ],
      },
      {
        id: "yanluo_marrow",
        line: "Do you know the finest court I ever sat in? A village fair, in my years on the roads. Their judge had a cold. I ruled on fourteen marrows. Both sides brought cake. Nobody’s mother had to be helped out of the room.",
        replies: [
          { say: "Who won?", back: "A widow with a very plain marrow. Honest shape. The runner-up had polished his with butter. *His eyes narrow at the memory of it.* I found the butter. I always find the butter." },
          { say: "Cloudpeak could hold a fair", back: "With marrows. *He goes so still that you’d think he’d been painted there.* I’d need a rosette. I should like it to say “Judge”. Only that. I’ve been called it so often, and I never had the rosette.", later: "I have drafted rules for the marrow fair. Forty pages. The section on butter is robust. I’m not hurrying you, Sect Master. I’ve only bought the ribbon." },
        ],
      },
    ],
    asks: [
      {
        id: "yanluo_ask_puppets",
        title: "What was a headsman’s son like?",
        text: "Alone. Nobody’s mother would let him in the yard. It wasn’t cruelty; they had a rope to skip with, and nobody wished to think about necks. So I had puppets. Shadow puppets, cut from my father’s old case papers and held up to a candle. I did all the voices. It was the usual play: the bandit, the magistrate, the block. *He makes a small shape with his fingers, and on the wall there is suddenly a man with a hat.* My bandit was acquitted every night, Sect Master. For nine years. There was always a new witness. I was very good at the witnesses.",
      },
      {
        id: "yanluo_ask_statute",
        title: "The oddest law you know",
        text: "In the Velvet Abyss it’s a flogging offence to compliment the Empress before noon. It’s quite real. I’ve enforced it. Some ancestor of the household staff had it slipped in, because she didn’t care for mornings and the poets would start at dawn. *He refills your cup to precisely where it was.* One spring a young envoy came, very handsome, and at a quarter to twelve he told her that she was the moon. The whole court looked at the water clock. She looked at me. I read him the statute. Slowly. I read all the footnotes. By the time I’d finished it was noon.",
      },
      {
        id: "yanluo_ask_dream",
        title: "What do you dream about?",
        text: "Paperwork. *He isn’t joking.* I dream that I’m in an office with a window, and it’s warm, and there’s a queue. And I think, ah. But I look up, and they’ve come about hats. Lost hats, Sect Master. Each one says when he saw it last. And I go into the back, and it’s there. Every time. I bring it out, and I say, “Is this yours?” and he puts it on. *He touches the brim of nothing at all.* That’s the whole dream. I’ve had it perhaps thirty times. I wake up quite worn out, and I’d give a great deal to go back.",
      },
      {
        id: "yanluo_ask_friend",
        title: "Did you ever have friends?",
        text: "One, on the roads. A pickpocket called Little Seven; he was sixty. He’d tried my purse, and I’d told him that his left hand was slow. So he came along with me, to practise. Four years. Every morning he’d steal my spoon, and every morning I’d say, “Slow,” and he’d give it back. *He draws an old tin spoon from his sleeve and lays it on the table.* One morning I hadn’t noticed. It was simply gone. I said nothing. I let him have a whole day of it, Sect Master. He was so happy. I found it in his things, after. He’d polished it.",
      },
    ],
    hers: [
      {
        id: "yanluo_her_sorry",
        line: "I’ve won a question. It’s one I never put to a prisoner, since it seemed unfair. When you are sorry, Sect Master, how does anybody know?",
        replies: [
          { say: "I fix it and say nothing", back: "As I thought. You mended a gate last month, and I wondered whose it was. *He nods.* A word as well, next time. I’ve found that they like to have it in writing, but aloud will do.", later: "I followed my own advice, Sect Master. I said “sorry” to the cook. Aloud. For the knives. She sat down. I’m told it was a good sort of sitting down." },
          { say: "I hope they can tell", back: "They can’t. *Said kindly, for him.* I had a wall full of men who hoped that. I should have liked to tell their wives. Tell somebody this week. I’ll stand behind you, if it helps." },
        ],
      },
      {
        id: "yanluo_her_last",
        line: "Suppose that you had one ordinary day, and you were let off everything. No sect, no war. What would you do with it? I ask everyone. The answers are better than any character witness.",
        replies: [
          { say: "Fish. Badly. In company", back: "“In company.” *He writes on his palm with one finger, as though it were an entry.* That’s the clause that acquits you. The bad ones always say what they’d eat. I can bring a stool.", later: "I’ve acquired a fishing stool, Sect Master. It folds. It’s for no particular occasion. I only thought that the evidence should be to hand." },
          { say: "Sleep until noon", back: "Granted. *He strikes the table once with a knuckle.* I’ll sit outside the door and look at people. It would be the first time I’d guarded one that I hoped would stay shut." },
        ],
      },
    ],
  },

  /* ============================================================ Shen Yi */
  {
    id: "shenyi",
    pick: { pitch: "Pitch-pot, Sovereign. It has eleven rules of courtesy. This one has decided not to recite them." },
    greet: {
      first: "This one accepts your invitation to… sit about. *She checks a small folded paper.* Yes. “Sit about.” She has never done it, Sovereign. Is there a posture? Please correct her if she does it too well.",
      day: [
        "This one has practised slouching. Observe. *It is the straightest slouch you have ever seen.* She holds it for a quarter of an hour at a time.",
        "Good day, Sovereign. This one brought a cushion, and then felt that was forward, and hid it. It’s behind the screen.",
        "This one ate a bun on the way here. While walking. She wishes to report that nothing happened. Heaven did not so much as cough.",
      ],
      night: ["This one bolted the door. Then she checked it. Then she took her hair down, by herself, without being asked. She would like you to notice in that order."],
      soon: ["You’ve returned within the hour. This one hadn’t yet composed herself from the last time. She’ll do it as we go."],
      missed: ["It has been some days. This one kept your seat, by the rites. She also sat in it, by no rite at all. It’s better than hers."],
      afterWin: ["You won last time, Sovereign. This one bowed correctly, went outside, and said a word. She doesn’t know what it means. Qin Shuang taught it to her."],
      afterLoss: ["This one won last time. She has been trying to feel sorry for you. She’s practised in a mirror. It keeps coming out as a smile."],
    },
    checkIn: {
      ask: ["This one would like to ask how you are. Not for a report. She only wants to know. That’s allowed, isn’t it? To only want to know?"],
      moods: {
        good: {
          say: "I’m happy today, Shen Yi",
          back: "You said it so easily! *She leans across the table to look, as if it might be written somewhere.* No form of words. No leave asked. This one is going to try it. I’m… happy today. Oh. It tickles.",
          later: "This one said it again this morning, Sovereign. “I’m happy today.” To a crane. The crane bit her, and it was still true.",
        },
        tired: {
          say: "I can’t be impressive tonight",
          back: "Then neither shall she! *She takes off her crown, her outer sleeves and, after a struggle, her good posture.* There. We’ll be two unimpressive people. Lean here. This one’s shoulder is off duty.",
          later: "This one enjoyed being unimpressive with you. She’d like to do it again. She has written down some ideas. One is socks.",
        },
        rough: {
          say: "I did right. It felt awful",
          back: "Yes. *She takes your sword hand and simply holds it.* Nobody ever warned this one of that. They said a just blade sleeps well. It doesn’t, Sovereign. But it can be sat up with. This one will sit up.",
          later: "The thing that was right and felt awful. This one thought about it all night, so you needn’t have. Did it work? Did you sleep?",
        },
      },
    },
    quips: {
      yours: ["Excellent form! Oh. That was against me.", "This one salutes that. And resents it.", "How is your wrist so rude?"],
      hers: ["This one is not gloating. Is this gloating?", "It went in! Did you see? It went IN!", "The Pavilion would call that adequate. Ha!"],
      think: ["This one is thinking. Please don’t be handsome.", "She’s crossed her ankles. Nobody stopped her.", "What does it mean when you do that eyebrow?"],
      ahead: ["This one is ahead. She’d like it to go on for ever."],
      behind: ["A blade bends. This one is bending a great deal."],
      night: ["You’ve touched her ribbon twice. That’s a vow somewhere.", "By no rite at all, look at me."],
    },
    lost: [
      "This one yields with honour. *She holds the bow, and you hear, from the floor:* Bother. Bother, bother, bother.",
      "You win! It was fair, there were rules, and nobody bled. Sovereign, this one could do this every day of her life.",
    ],
    won: [
      "This one has… I WON! *She sits down again at once, scarlet.* That was loud. Was that loud? I should like to do it again.",
      "Victory. The rites say that the winner pours for the loser. This one always wondered how she’d feel about that. She feels tall.",
    ],
    draw: ["Equal. The Pavilion would have us go again until one of us fell over. Shall we have a biscuit instead?"],
    talks: [
      {
        id: "shenyi_joke",
        line: "This one has learned a joke. *She unfolds a paper.* “Why did the crane stand on one leg?” It’s because if he lifted the other, he’d fall over. That is the whole of it. Is it good? This one has no scale.",
        replies: [
          { say: "Laugh until you can’t speak", back: "It works! *She’s thrilled, and starts laughing at you laughing, and has to hold on to the table.* It works! This one has eight more! Six of them are about cranes!", later: "This one told the crane joke to Ling Xiao. He said, “Tactically sound.” Is that a laugh? She thinks it may have been, inside." },
          { say: "Tell it slower. Wait before the end", back: "Wait. Like a feint! *She takes out a brush and actually writes “like a feint”.* So the laugh is where they thought the blade was. Sovereign, nobody ever told her that joking is swordplay." },
        ],
      },
      {
        id: "shenyi_late",
        line: "This one has never been late. Not once. The bell went, and one was there. Today she thought, what if she simply weren’t? She stood behind a pillar for the count of sixty. Her heart was going like a drum. Then she ran.",
        replies: [
          { say: "Sixty! You rebel", back: "This one knows! *She presses both hands to her cheeks.* Next time she’ll do a hundred. She may even stroll. Have you ever strolled, Sovereign? One goes nowhere, on purpose.", later: "This one strolled, Sovereign. All the way round the pond. Somebody asked where she was going, and she said, “I’ve no idea!” She felt quite faint." },
          { say: "Be late for me sometime", back: "But then this one would have less of it. *She’s puzzled by you, in earnest.* Why would she ever do that? No. She’ll be late for the elders." },
        ],
      },
      {
        id: "shenyi_sword_talk",
        line: "May this one ask something foolish? At night, does everyone say good night to their sword? This one always has. She thought that it was a rite. She looked it up. It isn’t. She made it up herself when she was six.",
        replies: [
          { say: "Does it answer?", back: "It hums. *Very low, as if somebody might write it down.* Only a little. This one tells it what there was for supper. It has always been a great listener. Now you know the worst of her." },
          { say: "I’ll say good night to both of you", back: "To both? Oh. *She looks at her scabbard, then at you, and her composure simply goes.* It’ll be so pleased. It’s never had anybody else. That was the sword I was speaking of. Mostly.", later: "You said good night to this one’s sword, as you promised. It hummed until the second watch, Sovereign. She had to put a pillow on it." },
          { say: "I say it to my tea", back: "And does the tea… you’re teasing. *She narrows her eyes, scandalised and hopeful.* You’re teasing this one. She caught it that time. She’s getting quicker!" },
        ],
      },
      {
        id: "shenyi_layers",
        night: true,
        line: "A formal robe has nine layers. This one counted, tonight, while she dressed. Then she thought of your hands, and she counted again, and she’s wearing two. Nobody in the corridor knew. She walked very, very carefully.",
        replies: [
          { say: "Which two?", back: "The outer one. And a ribbon. *She says it to your collar, not your face.* You’re to find the end of it. She tied it herself, and has forgotten where it stops. You had better be patient. I’m not.", later: "You kept the ribbon. This one saw it, in your sleeve, in council. She lost her place in the minutes. She was the one reading the minutes." },
          { say: "Come here and walk less carefully", back: "*She’s in your lap before the end of the sentence.* Like this? Is this careless? I wanted to all through supper. I didn’t taste one thing. Kiss me, please. Then again, without the please." },
        ],
      },
    ],
    asks: [
      {
        id: "shenyi_ask_bell",
        title: "A crime against the Pavilion",
        text: "There was one. *She looks over both shoulders.* The dawn bell. It rang in the dark, Sovereign, and the little ones cried, every morning. So, in the night, this one climbed the tower with a quilted winter sock. She tied it round the clapper. The bell went… *she does it, very softly* …“fup”. The whole Pavilion slept until the sun was on the beds. The elders held an inquiry! This one was asked to stand up and testify. She said, “It sounds as though the bell has caught a cold.” They gave it a blessing. They gave it a scarf.",
      },
      {
        id: "shenyi_ask_hems",
        title: "Gossip from the Citadel",
        text: "All the ministers’ robes have lead in the hems. It’s for the wind off the cloud-sea. One must look unmoved. *Her eyes are shining.* So there was Minister Bo, who’d had a new robe, very fine, and his tailor forgot. And it was the Patriarch’s own procession. Two hundred people on the high bridge, and everyone solemn. And then a breeze came. This one was the honour guard, Sovereign. She wasn’t permitted to move her face. It went right over his head. He had on drawers with little plums. Nobody has ever said a word. There are poems about the silence.",
      },
      {
        id: "shenyi_ask_wants",
        title: "What’s next on your list?",
        text: "The list! It’s of things that no rite allows. This one shouldn’t read you the next. …It’s puddles. She has always gone round them. White hems. And at Cloudpeak, after the rain, the kitchen children go straight in with both feet, and the noise they make. She stood and watched for so long that one of them said, “Miss, there’s room.” There’s room, Sovereign! He moved over! *She smooths the paper flat.* This one said that she was on duty. It’s the most cowardly thing she’s done all year. So she’s bought boots. They’re red. She keeps them under the bed, and looks at them.",
      },
      {
        id: "shenyi_ask_want_night",
        night: true,
        title: "Say what you want. Plainly",
        text: "Plainly. *She breathes in as if before a duel.* I want you to stop being so gentle. There. You touch me as if I were a relic, Sovereign, as if there’d be an inquiry. I was a relic for nineteen years. I want your hands to be in a hurry. I want my hair pulled, a little. I looked that up, and there was no page for it. I want to make a noise, and not apologise to the furniture. *She’s crimson to the collarbone, and she hasn’t looked away once.* And afterwards I want a bun. In bed. With crumbs. That’s everything. You may begin.",
      },
    ],
    hers: [
      {
        id: "shenyi_her_rule",
        line: "This one has won a question! She prepared one. Is there a rule you keep that nobody gave you? This one only had the other kind. She’d like to see what a homemade one looks like.",
        replies: [
          { say: "I never eat before my people", back: "*She breaks the biscuit she was holding and gives you half.* A good rule. This one shall have it as well. But who makes sure of you, then? There’s a gap in it. I’ll be the gap.", later: "This one has been guarding the gap in your rule, Sovereign. You’d had nothing since dawn. *A bun appears.* She stared at the cook until he understood." },
          { say: "Always leave one door open", back: "For escape? Or for guests? *She considers your face.* You don’t know either. This one is honoured. She thinks that you’ve never said it aloud before." },
        ],
      },
      {
        id: "shenyi_her_company",
        line: "Is this one… good company? You needn’t be kind. She was only ever marked for posture. There was no mark for company. She has been wondering for some time what she would get.",
        replies: [
          { say: "I look forward to you all day", back: "All day? *She sits perfectly still, the way one does with a bird on the hand.* That isn’t a mark. That’s… this one had thought perhaps a seven. She’ll have to go and stand outside for a moment.", later: "This one has come back in from outside. It took her until today. She looks forward to you as well. She thought you should have it in return." },
          { say: "Full marks. Minus one for cheating", back: "She NEVER! *She’s half out of her seat before she sees your face.* …Oh! That was one! That was a joke! Do another one! This one nearly drew steel!" },
        ],
      },
    ],
    peek: {
      offer: [
        "You’ve won with distinction. This one has therefore prepared an award. *She has risen, and bowed, to the wrong wall.* She is to go and get changed. It isn’t a uniform. You are to say into what.",
        "This one was asked what she kept in the locked drawer. She said, “The rites.” She has never told such a lie in her life. *She puts the little key down by your hand.* Which would you like her to wear?",
      ],
      after: [
        "Oh, this isn’t... no. No, it’s good. *She comes out from behind her sleeve, and catches sight of herself in the window.* That’s me. I look as if I know something. I do, don’t I? I do.",
        "You’re staring. This one was taught to lower her eyes when stared at. *She doesn’t.* It’s much better like this. One can see what one has done.",
      ],
      hints: ["Out of uniform", "What’s in the locked drawer", "The one not in the regulations", "Something this one chose herself", "The opposite of the rites", "This one will decide. She can"],
    },
  },

  /* ============================================================ Qing Mo */
  {
    id: "qingmo",
    pick: { pitch: "Pitch-pot. Strictly speaking, scholars invented it for guests who couldn’t shoot. I offer that as history, Sect Master, not comment." },
    greet: {
      first: "A game, for no recorded purpose. *She caps her inkstone with great deliberation.* I have attended sixteen coronations, Sect Master, and no one ever asked me to play. I’m told that one is supposed to enjoy it. I brought no notes.",
      day: [
        "I have left a sentence unfinished to come here. It ended in “although”. I hope you appreciate the scale of that.",
        "There’s a silverfish in the east archive that eats only the bad poetry. I’ve named it the Critic. We’ve had a productive morning.",
        "You have ink on your chin. No, leave it. It’s mine, I believe. I should have to work out how it got there.",
      ],
      night: ["I’ve locked the archive, put out the lamps, and taken off my shoes. Strictly speaking, that’s the most indecent sentence I’ve composed in a century. Come here and annotate it."],
      soon: ["Again? I had hardly blotted the last one. One more, then. History can wait; it’s had a great deal of practice."],
      missed: ["Several days, unaccounted for. I left a blank line for you in the notebook. Then I decorated it. Then I wrote “where IS he” and cut out the page."],
      afterWin: ["You won last time. The entry reads, “The chronicler lost, owing to the light.” There were nine lamps. I stand by it."],
      afterLoss: ["I won last time. I wrote it down in the good ink. I’ve been back to visit it on two occasions."],
    },
    checkIn: {
      ask: ["The official account of your day has reached me. It’s very dull and entirely flattering. I should like the unofficial one, Sect Master, please."],
      moods: {
        good: {
          say: "Good. You may quote me",
          back: "“Good.” *She doesn’t write it down. She only looks at you, brush idle.* I had a sharp remark ready about brevity. It’s gone. You ought to look like that more often; it’s very bad for my prose.",
          later: "You had a good day last time. I never entered it. I wanted there to be one thing about you that only I’d read.",
        },
        tired: {
          say: "Close the book for today",
          back: "Gladly. *She shuts it, sets it on the floor, and puts your feet up on it.* It’s a history of the grain tax. It has waited four hundred years to be useful. I’ll read you something with no facts in it whatsoever.",
          later: "You were asleep by the second page last time. I read on to the end. You missed the duel. I did all the voices. I’ll deny the voices.",
        },
        rough: {
          say: "Strike this one from the record",
          back: "No. *Quietly, and quite kindly.* I don’t do that any more. But I can write very small. *She does: one line, the size of a grain of rice.* There. It happened. Now it’s that big.",
          later: "The bad day is still on its page, Sect Master, very small. I looked at it this morning. I’ve drawn a heron next to it. It’s in good company.",
        },
      },
    },
    quips: {
      yours: ["I shall describe that as luck.", "Citation needed. No. I saw it. Damn.", "Well struck. I’ll misspell your name for it."],
      hers: ["Six centuries of brushwork, Sect Master. Wrists.", "I don’t crow. I’m observing. Loudly.", "Let that be preserved for posterity."],
      think: ["You’ve read that move somewhere. So have I.", "Hush. I’m between clauses.", "I’m not looking at you. I’m consulting a source."],
      ahead: ["The narrative is tending my way."],
      behind: ["A reversal in the middle chapters. Quite usual."],
      night: ["There’s a lotus under this sleeve. And another. Lower.", "You’re making me lose my place."],
    },
    lost: [
      "I concede. The account will say that it was close, that the chronicler was gracious, and that you were unbearable. All of it true.",
      "You’ve won. Strictly speaking I let you. Strictly speaking, that’s the first lie I’ve told this year. How freeing.",
    ],
    won: [
      "Mine. *She allows herself one very small fist, under the table, where she believes you can’t see.* Ahem. An instructive afternoon.",
      "I win! I’ll be gracious about it in a minute. I’m only going to have this minute first.",
    ],
    draw: ["Unresolved. The best endings are. Nobody will believe either of us, and both accounts will be excellent."],
    talks: [
      {
        id: "qingmo_lastpage",
        line: "This could end my career, Sect Master. When I pick up a novel, I read the last page first. I’ve done it for six hundred years. I tell the apprentices that it’s a sin. It is. I can’t bear not knowing.",
        replies: [
          { say: "Doesn’t it spoil the book?", back: "It lets me enjoy it. Once I know that the dog lives, I can bear anything. *She glares at you.* It’s always about the dog. If you repeat that, I’ll give you a very undignified death in volume nine.", later: "I began a novel last night, from the front. I got as far as page forty. There’s a dog, and he’s limping. I’ve not slept. I blame you." },
          { say: "Then how does this one end?", back: "This one? *She looks at the space between your cup and hers.* I haven’t any last page for it. I turned to where it ought to be, and there’s only paper. It’s very alarming. I find that I keep reading." },
        ],
      },
      {
        id: "qingmo_lentbook",
        line: "In the third century of my service I lent a book. To a Minister of Works. He turned down the corner of a page. I’ve outlived him, Sect Master, and his heirs, and his city. I still think of that corner.",
        replies: [
          { say: "I’ve turned down a page or two", back: "You’ve… *She sets her cup down with a click you feel in your spine.* Whose? Which page? No. Don’t tell me. I’ve only just decided that I’m fond of you, and I’m not made of stone.", later: "I’ve forgiven you the corners. It took some days. I have also made you a bookmark. It’s got your name on it, and a small, clear diagram." },
          { say: "What was the book?", back: "Beekeeping. I don’t even keep bees. *A pause.* It had a beautiful plate of a hive. He’d folded the queen in half. That’s when I knew what sort of reign it was going to be." },
        ],
      },
      {
        id: "qingmo_smithy",
        line: "Yan Ming has returned a scroll. With a mug-ring on it. She says that it “gives it character”. It is a treatise on silence! I’ve written her a letter of complaint. I’ve been told that she’s framed it, and hung it in the forge.",
        replies: [
          { say: "Admit it. You enjoy this", back: "I do no such thing. *She straightens a cuff that’s already straight.* I merely lent her another one. On soot. It has wide margins. I may have left room for a reply.", later: "Yan Ming has replied. In the margin. In charcoal. It says “Ha!” It’s the most concise review that I’ve had since the last dynasty." },
          { say: "I’ll speak to her about it", back: "You’ll do nothing of the kind. *Too fast.* That is, it’s a delicate matter. It has taken me months to get it to this pitch. You’d only go and settle it." },
        ],
      },
      {
        id: "qingmo_copyist",
        night: true,
        line: "I have a difficulty of a technical nature. I drew a lotus on your shoulder last night, and I signed it. I’ve signed treaties, Sect Master. I’ve never signed a person. I sat through the budget hearing thinking about the signature.",
        replies: [
          { say: "Sign the other one", back: "One ought to be symmetrical. *Her brush is out already, and so is her hairpin.* Take that off. It’s in the way of the literature. If you shiver, I shall have to begin again. Do shiver.", later: "I looked for my signature this morning, when you reached for the salt. It’s smudged. I shall have to do it over. I’ve cleared my evening." },
          { say: "Let me sign you, then", back: "You? With that handwriting? *She hands you the brush, turns, and lets the robe fall to her waist.* Small characters. There’s limited space, and I’ve things to say about your hooks. Oh. That’s cold. That’s… go on." },
        ],
      },
    ],
    asks: [
      {
        id: "qingmo_ask_note",
        title: "Your worst forgery",
        text: "I was nine. I wished to miss a lecture on drainage. So I composed a note, in my father’s hand, to say that I had a fever. It was perfect. I’d studied his brush for weeks. The pressure, the slant, the impatience on the last stroke. I took it to my tutor, and he read it, and he sent for my father at once. *She closes her eyes.* I’d corrected his grammar, Sect Master. There were three mistakes that Father always made, and I couldn’t leave them in. I simply couldn’t. He had it framed. I still had to go to drainage.",
      },
      {
        id: "qingmo_ask_emperor",
        title: "A lie in the history books",
        text: "The Emperor Jing. “Fell at the Battle of Nine Rivers, sword in hand, facing east.” Every schoolboy can recite it. I’m obliged to say that it’s not my work; it’s before my time, and the hand is slovenly. I went and found the cook’s diary. *She lowers her voice with exquisite pleasure.* It was a peach. He was in the bath. He’d been told not to eat in the bath. The battle was the next morning. They propped him on a horse, and he won it. He’s the only emperor of that line who ever did, and he’d been dead since supper.",
      },
      {
        id: "qingmo_ask_novel",
        title: "What would you write for fun?",
        text: "Nothing. I’m a serious… oh, very well. There’d be a roof. In the rain. She’s a notary by day, and she has a sword-cane. He’s wanted in six provinces. She’s there to serve him with a document. *She has begun to use her hands.* And they fight, and it’s all slates and lightning, and her hat comes off, and he says, “Madam, you’ve dropped your seal.” That’s as far as I’ve got. It has no sources. There isn’t a single date. It’s complete rubbish, Sect Master, and I’ve four hundred pages of it, under the floor, in a box marked “Drainage”.",
      },
      {
        id: "qingmo_ask_unwritten",
        night: true,
        title: "The line you didn’t write down",
        text: "I write down everything. You know that. After the first night, I sat up while you slept, and I ruled the page, and I put the date. And I thought that I’d begin with your hands. *She has taken one of them, and is reading it with her mouth, a finger at a time.* I was there until dawn. The ink dried on the brush. Every word I had was one that I’d used for somebody else’s wedding, or somebody’s war. So there’s a date, and under it, nothing. It’s the only honest page in the Annals. I’d like to not write another one. Now. Put out that lamp.",
      },
    ],
    hers: [
      {
        id: "qingmo_her_epitaph",
        line: "I’ve won a question, and I shall use it professionally. When they write you up, Sect Master, and they will, dreadfully, what’s the one thing that you’d want them to get right?",
        replies: [
          { say: "That I looked after my own", back: "*She’s still for a moment, then crosses out something in her head; you can see her do it.* I had “formidable”. I had a whole paragraph on “formidable”. That’s better. I shall need examples. I’ve already got forty.", later: "I’ve been at your chapter again. “He looked after his own.” I’ve put it first, and moved the wars to a note at the back." },
          { say: "That I was funnier than this", back: "They never keep the jokes. It’s the great scandal of my profession. *She uncaps the ink.* Say something funny. Now. I’ll see to it that it survives you by a thousand years. No pressure." },
          { say: "I’d rather be left out", back: "I know. You’ve got that look sometimes, like a man who’s already had the experience. *She doesn’t press it.* You’re out of luck. I’m stubborn, and I have a great deal of paper." },
        ],
      },
      {
        id: "qingmo_her_opinion",
        line: "Do you find me… dry? I overheard it. Two novices, by the stair. “Dry as a boot,” they said. I’m not wounded. I’m gathering opinions. I’ve thirty-one so far. I’m not wounded.",
        replies: [
          { say: "Dry like good wine", back: "Oh. *She opens her mouth to qualify it, and there’s nothing there.* That’s… I shall have to look at that again later. By myself. With the door closed.", later: "“Dry like good wine.” I’ve looked at it every evening since. It’s held up very well. I found the two novices, and I thanked them. They ran." },
          { say: "You named an insect the Critic", back: "It has standards! *And then, helplessly, she begins to laugh, a cracked, unused, wonderful noise that she tries to put back in with both hands.* Don’t. Don’t look. That isn’t the dignified one." },
        ],
      },
    ],
    peek: {
      offer: [
        "You’ve earned access to a restricted collection. It is hanging behind my dressing-room door. I am prepared to demonstrate one item, without footnotes. Tell me which you’d like to consult.",
        "Strictly speaking, I ought to have sent these back. I catalogued them instead. Choose, Sect Master, and I’ll go and put it on, and you will kindly not make notes.",
      ],
      after: [
        "I had meant to observe your reaction. *Her voice is quite steady; her ears are not.* I find that I can’t look at it for very long at a time. I shall have to do it in instalments.",
        "It took me a quarter of an hour, and I composed two essays to keep my face still. Then I thought of you, and there went the essays. I don’t believe that I’ve ever been so closely read.",
      ],
      hints: ["The restricted item", "What I filed under “Miscellaneous”", "Without footnotes", "A first edition. Uncut", "Something I ought to have sent back", "Consult the author"],
    },
  },

  /* ============================================================ Ling Xiao */
  {
    id: "lingxiao",
    pick: { pitch: "Pitch-pot. Sound choice, Sect Master. I last played it at eight. I was winning when my father came in." },
    greet: {
      first: "Reporting as asked, Sect Master. For… recreation. *He sits exactly in the middle of the cushion.* I should say that I’ve no experience in it. I have read a manual. It was about recreation for horses.",
      day: [
        "I walked here by the long way. There’s a dog on it. We’ve an understanding, that dog and I. I salute. He doesn’t.",
        "I bought radishes this morning. I’m told that I paid for the field. Would you like a radish, Sect Master? I have ninety.",
        "All quiet. I’ve said that at the end of every watch for a century and a half. I find I’m starting to like the sound of it.",
      ],
      soon: ["Back so soon, Sect Master. I hadn’t stood down. I was only sitting, facing the door, in case."],
      missed: ["Several days. I set out the cups each evening regardless. A sergeant asked who they were for. I said it was a drill. He joined in."],
      afterWin: ["You won last time. I’ve analysed where it went wrong. It took me nine pages, and the answer was “you”."],
      afterLoss: ["You lost last time, and you laughed. I’ve been considering that. I had thought it was one or the other."],
    },
    checkIn: {
      ask: ["At ease, Sect Master. *He clears his throat.* That’s all I have. In the Legions it was how one asked. It meant: how are you? Nobody ever answered."],
      moods: {
        good: {
          say: "At ease. Truly at ease",
          back: "Then it does work. *He looks at the words as though they’d turned out to have a door in them.* A hundred and fifty years I gave that order. You’re the first man I’ve seen carry it out.",
          later: "You were at ease last time, Sect Master. I’ve been trying to reproduce it. I got my shoulders down for about the length of a cup of tea.",
        },
        tired: {
          say: "Ready to fall out, Marshal",
          back: "Then fall out. I have the watch. *He takes off his own cloak and folds it into a pillow, corners squared.* That isn’t a courtesy. It’s a rota. You’ve stood yours, and mine starts now.",
          later: "Your watch was covered, Sect Master. Nothing to report. You talk in your sleep. You were polite to someone. I didn’t listen after that.",
        },
        rough: {
          say: "I lost a good argument badly",
          back: "Hm. *He turns the cup a quarter turn.* I won every argument for a century by being the one with the army. I’d have been a better man for losing three. Tell me yours. I’ll lose it with you.",
          later: "That argument, Sect Master. Did you go back? I found that they mostly leave the door on the latch. It’s we who assume that it’s barred.",
        },
      },
    },
    quips: {
      yours: ["Outflanked. Well done.", "I saw it coming. I saw it arrive, too.", "That should be in a manual. I’ll see to it."],
      hers: ["Objective taken, Sect Master.", "Was that a smile? I’ll check.", "My brother always said I threw like a clerk."],
      think: ["One moment. I’m enjoying not being in a hurry.", "Your sleeve’s in the tea, Sect Master.", "Nobody’s shot at us for an hour. Remarkable."],
      ahead: ["I’m winning. I keep looking for the ambush."],
      behind: ["Withdrawing in good order. Mostly good."],
    },
    lost: [
      "The field is yours. *He offers you his hand across it.* I’ve surrendered to one man in my life, Sect Master, and I seem to be making a habit of it.",
      "Beaten. Casualties: my pride, one biscuit. I’ll write to the biscuit’s family.",
    ],
    won: [
      "I won. *He squares the cups, and squares them again.* Permission to be pleased, Sect Master? …I’ve gone ahead without it.",
      "Victory. There’s usually a parade. I’d settle for another cup, and for you to stop laughing at my face.",
    ],
    draw: ["Honours even. Both sides go home. I spent a century and a half trying to arrange one of those."],
    talks: [
      {
        id: "lingxiao_baker",
        line: "The baker in the lower village knows my name. He doesn’t know my rank. He thinks I’m a carter. He says, “Morning, Xiao, how’s the back?” I’ve been going there for twenty days. I’ve begun to walk as if I had a back.",
        replies: [
          { say: "Don’t ever tell him", back: "I’ve no intention of it. *With real alarm.* He gives me the burnt end, because I “do heavy work”. I’ve had medals, Sect Master. I’ve never had the burnt end.", later: "The baker asked what I cart. I said turnips. He’s introduced me to a man who does turnips. We talked for an hour. I believe I’m good at it." },
          { say: "How is the back?", back: "Do you know, it aches. *He’s astonished.* It’s ached since the campaign at Cloudfall. Nobody’d ever put it as a question before. The left side. Lower down." },
        ],
      },
      {
        id: "lingxiao_bed",
        line: "I’ve found that I can’t sit down in a room until I’ve counted its exits. Yours has three, Sect Master, and one of them’s a window. I mention it so that you’ll know why I looked at you oddly when you moved the screen.",
        replies: [
          { say: "I count them too", back: "I’d noticed. You sit where you can see two. *He pours for you both.* Then between us, we have the three covered. That’s the first time I’ve ever sat with my back to one." },
          { say: "What would relax you?", back: "I was told to picture a meadow. I did. *A pause.* Poor cover. A treeline on the left. I had archers in it before I could stop.", later: "I tried the meadow again. I’ve sent the archers home. There’s one still there, but he’s sitting down. He has a bun." },
        ],
      },
      {
        id: "lingxiao_lullaby",
        line: "The junior disciples asked me for a story. I gave them the Siege of White Ford. Casualties, supply lines, the retreat in good order. When I looked up, they were all asleep. I’m unsure if I’ve failed, Sect Master, or succeeded completely.",
        replies: [
          { say: "Completely. Go again tomorrow", back: "I’m engaged for tomorrow. They’ve requested the river crossing. *He consults a slip.* One of them would like there to be a rabbit in it. I’m finding him a rank.", later: "The rabbit has made captain, Sect Master. There was a near mutiny when I left him behind enemy lines. He’ll have to be rescued tonight. I’ve drawn a map." },
          { say: "You could try a happier war", back: "I looked for one. *He says it lightly, but he’s quiet after.* So I changed the end. The relief column came. They all got home by supper. Nobody corrected me. It’s a strange thing, to be let off." },
        ],
      },
      {
        id: "lingxiao_ducks",
        line: "I can tell you now, since I no longer hold the commission. Cloud-horses. Bred for war, fire-breathing, terror of the Upper Realm. They’re afraid of ducks. The whole cavalry. It was the most closely guarded secret that we had.",
        replies: [
          { say: "Any duck?", back: "One will do it. At Silver Marsh, nine hundred lancers went round a pond in single file, on tiptoe. The enemy took it for a feint and withdrew. *His face is stone.* I was decorated.", later: "Somebody has put a wooden duck on my chair, Sect Master. I don’t accuse. I’ll say only that I’ve promoted it over you." },
          { say: "Why did you never tell me?", back: "I was afraid you’d use it. *He looks at you a moment.* You’re using it now. You’re thinking about where you can get ducks." },
        ],
      },
    ],
    asks: [
      {
        id: "lingxiao_ask_helmet",
        title: "Trouble with your brother",
        text: "We had a hall of ancestors. Twenty generations, in bronze, life size. My brother was twelve and I was nine. He’d found an old chamber pot in the stables. He said, “Xiao, does it strike you that Great-Grandfather looks cold?” *He’s holding his mouth very straight.* It fitted, Sect Master. It fitted perfectly. It had been there for eight days when the Patriarch came to dine. My father was making the toast. I watched him see it. He didn’t stop. He finished the toast. And my mother, at the end of the table, put her fan up to her face, and her shoulders shook for an hour.",
      },
      {
        id: "lingxiao_ask_poem",
        title: "Your worst poem",
        text: "All of them have a claim. But there’s one from my second campaign. I’d been told that a proper commander writes about the moon. It was overcast. I waited for four nights. *He takes out a slip, looks at it, and hands it over so that he needn’t say it aloud. He says it aloud.* “The moon is not here. I have asked the scouts. They have not seen it. It may be behind the enemy.” My adjutant found it. He didn’t laugh. He had it copied out and pinned up in the mess tent. A hundred years on, I met a pensioner who knew it by heart.",
      },
      {
        id: "lingxiao_ask_after",
        title: "What frightens you now?",
        text: "The bell for the end of the watch. *He thinks about how to put it.* You hand over the spear. You’ve been a wall for eight hours, and then somebody says, “Right you are, sir,” and you’re a man in a corridor. I used to go back out. I’d find something to inspect. I once inspected a cheese. I’d a hundred and fifty years of evenings, Sect Master, and I walked round the outside of every one. So when you send down to ask if I’ll come and play, I take the stairs fast. I doubt that you’ve noticed. I’m generally straightening my collar when you look.",
      },
      {
        id: "lingxiao_ask_want",
        title: "A small thing you want",
        text: "A chair that’s mine. I’ve had seats. There’s a throne with my crest on it, in the Citadel, and nobody’s ever sat in it for pleasure. I mean one that’s gone to a shape. Your cook’s husband has one, by the stove. It’s dreadful. The stuffing’s out. When he’s not there, nobody takes it. They walk round. They say, “That’s Lao Ding’s.” *He smooths the front of a tunic that has no creases in it.* It takes about twenty years to get one like that, I’m told. You can’t be issued it. You just have to keep coming back, and sitting down.",
      },
    ],
    hers: [
      {
        id: "lingxiao_her_order",
        line: "I won, so I believe I may ask. When you give an order, Sect Master, and it goes well. Who do you tell? I used to tell a map.",
        replies: [
          { say: "You. I’ll tell you", back: "*He gets to his feet, seems to realise there’s no reason for it, and sits down.* Very good. Any hour. I don’t sleep a great deal. I’ll… try to say something better than the map did.", later: "You said that you’d tell me when things went well. I’ve kept an hour free each evening for it. There’s no obligation. I also have radishes." },
          { say: "Nobody. It’s just done", back: "Yes. That’s how I’d have put it. *He looks into the cup.* My sergeants used to bang on a shield. I thought it was childish. I’d hear it through the tent wall. I’d stop writing, and listen." },
        ],
      },
      {
        id: "lingxiao_her_haggle",
        line: "A practical matter. How does one haggle? I’m told that the price is a feint. I offered a man more, to unsettle him. He was unsettled. He gave me the donkey as well.",
        replies: [
          { say: "Walk away. He’ll call you back", back: "A false retreat! *It’s like watching the sun come up on a cliff.* But that’s the oldest there is. Every fishwife in that market has been running a false retreat on me, and I never once saw it.", later: "I walked away from a man selling onions, Sect Master. He called me back. I nearly embraced him. I paid in full. I couldn’t leave him like that." },
          { say: "Keep the donkey. Fire the marshal", back: "The donkey’s name is General. *Not a flicker.* He outranks me, technically. We’ve agreed not to make it awkward at drill." },
        ],
      },
    ],
  },

  /* ============================================================ Mo Qing */
  {
    id: "moqing",
    pick: { pitch: "Pitch-pot, against a man in a blindfold. Feeling guilty, young master? Good. It’ll spoil your aim." },
    greet: {
      first: "Ah, there you are, young master. Mind the stool. I put it there to see if you’d mind the stool. *He pats the seat across from him, delighted.* Seven hundred years old, and I still can’t leave a stool alone. Sit, sit.",
      day: [
        "You’ve come from the kitchens, you slept on your left side, and somebody has annoyed you. No stars in it. You walk like a man with half a bun.",
        "I’d foreseen that you would bring wine. You haven’t? Then I foresee you going back for it. I’m very seldom wrong twice.",
        "Listen to that. Four people on the stair pretending they’re not carrying a cake. This is the best mountain I’ve ever lived on.",
      ],
      soon: ["Back again, young master? I said to the teapot, “He’ll be back before you’re cold.” It doubted me. Look at it now."],
      missed: ["Some days, I think, young master. I made the tea for two each night, and drank both. I’ve been up and down like a bucket."],
      afterWin: ["You beat a blind man last time. I’ve told everyone. I left out that I moved your cup twice and hummed at you."],
      afterLoss: ["I beat you last time, young master! I’d like to say the stars were with me. It was mainly your chair. It creaks before you throw."],
    },
    checkIn: {
      ask: ["Now, I could tell you how your day was, young master. I’ve the ear for it. But I’d much sooner be told. It’s a novelty, being told."],
      moods: {
        good: {
          say: "Sunny. All of it",
          back: "Say that again? *He tips his head, as if to catch the last of a bell.* There. You go up at the end when you mean it. Go on, spread it about. An old man’s bones like sun.",
          later: "I kept a bit of that sunny day of yours, young master. I had it with my porridge. It went very well with porridge.",
        },
        tired: {
          say: "I want a very dull evening",
          back: "Then you’ve come to the right oracle. *He settles himself like a hen.* I shall tell you about the drains at the Starfall Court. There were nine. The first was blocked. Nobody has ever stayed for the fourth.",
          later: "You went at the third drain, young master. Snored like a bear. A record, for the third. I finished the story for the teapot.",
        },
        rough: {
          say: "Tell me it gets better",
          back: "*For once he doesn’t tap at anything.* I could. I’m famous for that sort of thing. But I’d be guessing, young master, and you’d know. So I’ll say what I’ve got: there’s tea, and I’m not going anywhere. Those are facts.",
          later: "Well, young master? Did it get better? I’ve been wanting to know. I’d put a coin on it, with the teapot, and I hate paying teapots.",
        },
      },
    },
    quips: {
      yours: ["Ooh. That sounded expensive.", "Did that go where I heard it go?", "I foresaw that. I did nothing. I’m lazy."],
      hers: ["Two hundred years in the dark, young master!", "Tell me how you look. Slowly. Leave nothing out.", "Ha! I wasn’t even facing that way."],
      think: ["You’re holding your breath. I can hear it.", "Somebody’s frying onions. Where were we?", "Hm, hm, hm. That’s not an omen. I’m humming."],
      ahead: ["I’m not cheating, young master. That comes later."],
      behind: ["Ah, defeat. I knew I’d left it somewhere."],
    },
    lost: [
      "You win, young master. And I didn’t know you would! Do you see what a treat that is? Do it again!",
      "Beaten, and by a man who can see. It hardly seems fair on you. Nobody will ever be impressed.",
    ],
    won: [
      "Mine! I’d like it entered somewhere that the old man did a little dance. Sitting down. It was mostly eyebrows.",
      "I win. Pour the tea, young master, and tell me what the loser’s face is doing. I collect them.",
    ],
    draw: ["Neither of us! I love it when the sky can’t make up its mind."],
    talks: [
      {
        id: "moqing_surprise",
        line: "Nobody’s ever managed to surprise me, young master. It’s a sad thing. They tried, on my six hundredth birthday. Forty astrologers behind a curtain. I could hear them all not breathing. I had to say “oh!” I practised it for a week.",
        replies: [
          { say: "I’ll do it. One day", back: "You? With those boots? *But he’s sitting forward.* Now I shan’t sleep. When? No! Don’t tell me! Oh, this is dreadful. This is wonderful. I shan’t trust a single curtain.", later: "You haven’t surprised me yet, young master. I checked behind the curtain. And in the rice jar. It’s the best time I’ve had in a century." },
          { say: "Your master’s letter surprised you", back: "I’ve had no letter. *A silence. Then he begins to shake.* There’s no letter. You made that up! For one whole breath there was a letter! Ha! Oh, young master. You got me. You horrible man." },
        ],
      },
      {
        id: "moqing_weather",
        line: "I’ve foretold two wars, a plague and the fall of a dynasty. Shall I tell you what I’ve never once got right? Rain. Not once. The washerwomen ask me every morning, and then they do the opposite. We’ve all come to rely on it.",
        replies: [
          { say: "Then what about tomorrow?", back: "Dry as a bone. *He says it with enormous confidence.* Take a cloak. Take two. I’d bring the goats in.", later: "I told you it’d be dry, young master, and I hear that you brought the washing in. Good lad. You’re learning to read an oracle." },
          { say: "So Heaven can surprise you", back: "Every morning, down the back of the neck. *He turns that over, and laughs.* All those centuries I sulked about the rain, and it was the only thing up there with a sense of humour." },
        ],
      },
      {
        id: "moqing_shoe",
        line: "My master invented a constellation, you know. The Lost Shoe. He made it up to stop two students quarrelling. There are sailors who steer by it now, young master. Couples swear oaths on it. I’ve seen a temple. I hadn’t the heart.",
        replies: [
          { say: "Does it work? Steering by it?", back: "Beautifully! They always arrive. *He spreads his hands.* I’ve charted it myself, and it’s nothing, it’s five stars and a gap. But they all think that somebody up there has only one shoe. It makes them drive carefully." },
          { say: "Let’s invent another", back: "Now? *He’s on his feet, one finger already up, sweeping about.* You’ll have to be the eyes. Find me five that aren’t doing anything. What shall it be? Nothing noble. The Second Shoe, young master! We’ll reunite them!", later: "I taught our constellation to the watch, young master. The Second Shoe. One of them says he always knew it was there. It’s how all the good ones start." },
          { say: "Never tell the sailors", back: "Never. I took an oath. *He lays a hand on his heart.* I swore it on the Shoe." },
        ],
      },
      {
        id: "moqing_cooks",
        line: "I’m in disgrace with your cooks. I told the fat one that he’d meet a tall stranger. It’s only what one says! He’s bought a hat, young master. He stands at the gate. It’s been a fortnight. I can’t get a dumpling.",
        replies: [
          { say: "Send someone tall", back: "I thought of Tie Shan. *He winces.* The poor man would say, “You’re not him,” and Tie Shan would say, “No,” and they’d both be so sad. …Although they’d get talking about soup.", later: "I sent Tie Shan to the cook, young master. They’ve talked about onions for three nights. He says he foresaw it in his hat. I’ve got my dumplings back." },
          { say: "Tell him the truth", back: "At my age? *He sighs, right down to his sandals.* You’re right. I’ll tell him that the stranger’s an old fool in a blindfold, and he’s sorry. And hungry. I’m not tall, but I could stand on a step." },
        ],
      },
    ],
    asks: [
      {
        id: "moqing_ask_hen",
        title: "Your first prophecy",
        text: "I was six, and I told my aunt that the brown hen would lay two eggs. And she did! My aunt told the village. By noon there was a queue. They’d brought buns, young master. For buns I foretold anything. You’ll marry. You’ll sneeze. That cow’s thinking of leaving. *He’s rocking with it.* I was sick twice, and I kept going. Then an old fellow in a blue robe came, and he’d no bun. He bent down and said, “It was the first egg from yesterday, wasn’t it? You’d hidden it.” I said yes. He said, “Good. Would you like to learn to do it with stars?”",
      },
      {
        id: "moqing_ask_worst",
        title: "The worst reading you gave",
        text: "A king. Great big fellow, terrible temper. He asked me who’d bring him down. I looked, and young master, it was clear as day. It was a cheese. I said, “Majesty, I see something round.” He had all the shields in the palace made square. He had the moon taken off the flags! *He wipes under the blindfold with one knuckle.* Fifteen years later they rolled one down the hill at a village fair, and he’d stopped to tie his boot. He lived, mind. But he laughed so hard that he abdicated. He took up cheese. He sent me one every winter till he died.",
      },
      {
        id: "moqing_ask_miss",
        title: "What do you miss seeing?",
        text: "Not the stars. Everyone thinks it’s the stars. *He drinks his tea first; he takes his time.* Yawns. You can hear one, but it isn’t the same. Somebody at the end of a long table goes, and tries to hide it, and then it’s got the next one, and it comes all the way down towards you like a wave, and nobody’s in charge of it. Ministers, guards, the lot. I used to start them off, at the Court, in the long sessions. I’d just open my mouth a little. It’s the nearest I ever came to moving Heaven and earth, young master. …Ah. You’re doing one now.",
      },
      {
        id: "moqing_ask_cheat",
        title: "How do you cheat, exactly?",
        text: "Cheat! At my age! *He’s glowing.* Well. I tap. You’ll have noticed that. It’s restful, isn’t it? And after a while, your hand keeps time with it, and I know when you’ll move. That’s one. Then I sigh, just as you’ve made up your mind, so that you’ll think again. That’s two. I ask what time it is. Nobody can throw straight while they’re being kind to an old man. And the tea’s a bit too hot, on your side. *He pushes your cup towards you with one finger.* I’ve told you all of it, young master. And you’ll still fall for the sigh.",
      },
    ],
    hers: [
      {
        id: "moqing_her_colour",
        line: "I’ve won, so I’ll have a colour, please. That’s my price. What’s the best one you saw today? Don’t just give me the name, young master. Anybody can say “green”. Tell me what it was doing.",
        replies: [
          { say: "Steam off a bowl, turning gold", back: "*He holds up a hand for you to stop, and sits with it.* Yes. With the light behind it. It goes, and there’s more, and it goes. Oh, that’s a good one. I shan’t need supper.", later: "I had your gold steam for a whole week, young master. I’m down to the last of it. You wouldn’t have another about you, would you? Any colour." },
          { say: "Red. A child’s mitten, dropped", back: "Just the one? On the path? *His face goes soft, and then crafty.* Whose? There’s a cold hand about somewhere. Come on, young master. Finish your tea. I’m good at lost things. We’ll go and ask at the doors." },
        ],
      },
      {
        id: "moqing_her_future",
        line: "Everybody asks me, so I shall ask you. If I could tell you one thing about what’s coming, young master, only the one, would you want it? Mind how you answer. I’m nosy.",
        replies: [
          { say: "No. Let me find out", back: "Ha! *He slaps the table so that the cups hop.* Seven hundred years! Kings, abbots, a man with a goat! Every one of them said yes. I could kiss you, young master. I shan’t. That’s your one thing.", later: "I nearly told you something on the stair, young master. I bit my tongue. It was only about lunch. But you’d said no. It was dumplings." },
          { say: "Is there tea in it?", back: "*He lifts his face, very grave, fingers fluttering.* I see… a pot. I see an old man, doing all the talking. Yes. There’s a great deal of tea in it, young master, for as far as I care to look." },
        ],
      },
    ],
  },
];
