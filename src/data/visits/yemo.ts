import type { VisitWords } from "./types";

// Empress Ye Mo when you go to her: languid and wicked, caught at something small, and at great pains to call it sinister.
const HALL = { art: "realmhall/velvet_abyss_citadel_hall", name: "The Great Hall" };
const STREET = { art: "realmplaces/velvet_abyss_citadel_lanterns", name: "The Street of Lanterns" };

export const VISIT_YEMO: VisitWords = {
  id: "yemo",
  home: HALL,
  hello: {
    morning: [
      "You’re early, villain. Or I’m late. One of us ought to be beheaded, and I haven’t done my hair.",
      "Don’t bow, darling, it’s hardly first-lamp. *She holds out her cup.* It’s empty. That’s a hint.",
      "In, and shut it quickly. The Minister of Rites is out there with a scroll.",
    ],
    day: [
      "There you are. I’ve been unbearable since noon. Ask anyone. Ask them from a distance.",
      "We are in council. *She flaps a hand, and eleven ministers get up.* We aren’t now.",
      "Villain! Sit where I can see you. No, nearer. My sight’s perfectly good.",
      "Look busy. The Duke of Fen’s behind that pillar, and he’s brought a speech.",
    ],
    night: [
      "I said that I wasn’t to be disturbed. I’ve sat here for an hour, being furious that nobody’s disturbed me.",
      "Mind the third board, it tells on people. *She moves her feet off the other chair.*",
      "You’ve got cold on your coat. Is there a moon? Do tell me, I’ve only got a ceiling.",
    ],
  },
  back: ["That was quick. Did you forget something? Do say it was me.", "I’d only just arranged my face for your being gone. Now I’ve got it all to do again."],
  scenes: [
    {
      id: "yemo_vs_tour",
      place: STREET,
      hour: "day",
      find: "“And THAT,” says the man with the flag, “is the window she throws them from.” Twenty visitors look up. They’ve paid a silver each for The Dreadful Abyss on Foot, and they’re getting it. “Her lovers?” breathes a wool merchant. “Every one, sir. At dawn.” “How many is it by now?” asks the lady at the back. She’s in a plain grey veil, and she’s eating toffee. “Nine hundred, madam.” “Goodness,” says the lady. “She must be exhausted.” You know that voice. You know that window, too; it’s the linen cupboard. The veil turns round, and finds you, and one gilded nail comes up to about where its lips would be.",
      answers: [
        {
          label: "“Has she ever done anything kind?”",
          tone: "righteous",
          reply: "The flag comes down. The guide looks over both shoulders, and beckons you all in, veil and toffee included. “You never heard it from me,” he whispers. “She paid for my leg.” There’s a shocked silence. “It’d be the end of me if that got about,” says the guide. “It’d be the end of HER.” “I should think so,” says the lady at the back, in a very odd voice. He straightens up, and shows you a perfectly ordinary drain where she drowned a choir. He’s hardly got a limp at all. At the end the visitors give him a copper each, and the lady in the veil gives him the rest of her toffee.",
          later: "I’ve had the man with the flag looked into. He’s told eleven people about that leg, villain. ELEVEN. Somebody’ll have to start a worse rumour, and I’m so tired.",
        },
        {
          label: "“My cousin heard that she eats them.”",
          tone: "demon",
          reply: "“Cold,” says the lady in the veil. “With a little vinegar.” You say that it was hot, in your cousin’s day. “She’s had to give up hot. It’s her digestion.” The guide’s writing on his cuff as fast as he can go. By the bridge she’s got a tail. By the fish stalls there are three of her, sisters, and the other two are worse; and the wool merchant has had to be sat down on a step. “I’ve lived here all my life,” the guide says to you, badly shaken. “I never knew the half of it.” He tries to give you both your money back.",
          later: "They’ve put the tail in, darling. It’s a copper extra. I passed the man this morning in full state, and I saw him look for it.",
        },
        {
          label: "Take her arm. “We’re on our honeymoon.”",
          tone: "neutral",
          reply: "“Ahh,” says the whole party. “Where from?” asks the wool merchant’s wife. “Qingyun,” says the Empress of the Velvet Abyss. “He’s in pickles.” After that you’re given the good places at all the drownings. An old woman presses two boiled eggs on you, for your strength. The whole way up Gibbet Lane the merchant’s wife explains how to manage you, and Ye Mo listens with her head bent, and twice you hear her say, “And does that work?” When they’ve all gone she stands there with an egg in each hand. “I’m to let you win on small things,” she tells you, “and hide the good biscuits.”",
          later: "You’re quite right, darling. You win. It’s a small thing. *She folds her hands and waits.* The wool lady says that I shall feel the benefit presently.",
        },
      ],
    },
    {
      id: "yemo_vs_toad",
      place: { art: "realmhall/velvet_abyss_citadel_treasury", name: "The hall of unfortunate gifts" },
      find: "“Uglier,” says the Empress. Two footmen put down a marble baby with a fish, and go back up the ladder. The treasury of the Velvet Abyss has nine halls, and this one’s for the things that can’t be looked at. “It’s Chi Lian’s birthday,” says Ye Mo. “Last year she sent me a clock with a bear in it, villain. It DANCES. It’s solid gold, so I can’t throw it out, and she knew that, and she laughed. I want something so hideous that it hurts, and so valuable that she’ll have to keep it.” The footmen come staggering back. It’s a golden toad, the size of a stove. It has eyelashes. Ye Mo puts a hand to her heart.",
      answers: [
        {
          label: "“And what would she really like?”",
          tone: "righteous",
          reply: "“That isn’t the GAME,” says Ye Mo. But she’s walking round the toad. “She’d like this,” she admits presently. “There were two of them. She’s got the other, right at the bottom of her hoard. She sits on it when she’s low. I’ve seen her.” Nobody says anything. One of the footmen has taken his cap off. She does the toad up in red silk herself, right to the eyelashes. She signs the card; and then she tears the card in half. “No name,” says the Empress. “She’ll know. And she’ll have to say thank you.” It breaks over her slowly, like a sunrise. “Oh, darling. She’ll be FURIOUS.”",
          later: "Chi Lian’s written about the toad. I had it looked over for poison. It’s one line. It says that they’re facing each other, and that I’m a cow.",
        },
        {
          label: "“Send her an empty box.”",
          tone: "neutral",
          reply: "She turns round. “With nothing in it?” “With a card. ‘Handle gently.’” You can see it going in, like a key. They find a black chest with a dragon for a lock. They pack it with straw. The Empress lays nothing inside, using both hands, and steps back to see whether it’s straight. “She’ll look for the catch,” says Ye Mo. “She’ll look for WEEKS. She’ll have the bottom out of it.” It’s on its way by noon. At supper she puts down her cup, and you see her shoulders go. “She’ll have written to thank me,” she says. “By return, villain. Before she dared to open it.”",
          later: "Not a word from Chi Lian about the box. But I hear that she’s moved out of the room it’s in.",
        },
        {
          label: "“Can we make the toad sing?”",
          tone: "demon",
          reply: "There’s a man in the lower bazaar who does musical boxes, and by evening he has his arm down the toad to the shoulder. “What’s it to play, Majesty?” “What would she hate the most?” says Ye Mo. You mention the one that wharf boys sing, about the pirate queen and the abbot. She hums it to him herself, all eleven verses, without a blush. It goes off whenever somebody walks past. Six men carry it down to the gate, and then you can hear it going away along the road under three blankets, as cheerful as a bird. The Empress stands and listens till it’s out of earshot. “I shall miss him,” she says.",
          later: "There’s a twelfth verse, darling. It came back by courier, at three in the morning. I’m in it. So, I’m sorry to say, are you.",
        },
      ],
    },
    {
      id: "yemo_vs_rite",
      place: HALL,
      hour: "day",
      find: "There are thirty-one chairs in a ring, and round them, in robes of state, at a slow and terrible walk, go thirty-two of the most dangerous people in the Abyss. A zither’s playing. It stops. There’s a crash. When the dust has settled the Duke of Fen’s sitting on the Marquis of the Third Pit, and a minister’s been left standing with his face in his hands. “The Rite of the Vanishing Thrones,” Ye Mo says in your ear, hardly moving her lips. “I saw it in an alley. They were about six. I’ve told everyone that it’s three thousand years old. Look at them, villain. They were up all night PRACTISING.”",
      answers: [
        {
          label: "Join in. Lose to the smallest page.",
          tone: "righteous",
          reply: "He was only sent in to pick up a hat. But he’s in the ring now, going round between two generals with his eyes like saucers, and you see him, and slow down. And so, one by one, does everybody. It’s a remarkable thing to watch. Assassins trip. The Duke of Fen misses a chair by a yard. At last there’s one seat left in the middle of all that marble, and the music stops, and the boy sits down on it, with the hat in his lap. “What does he win?” whispers the Marquis. Nobody’s thought. “The realm,” says Ye Mo, “until bedtime.” There’s plum cake for supper. There’s nothing else.",
          later: "The boy only made the one law, darling. “No shouting on the stairs.” Nobody’s had the courage to repeal it, and it’s done wonders for my head.",
        },
        {
          label: "Take over the zither. “You go in.”",
          tone: "neutral",
          reply: "“I couldn’t possibly,” says the Empress, with her shoes already off. You play it badly, and watch her over the strings. She goes round with her chin up and her train over one arm, and when you stop she strikes like a snake. She puts out an earl. She puts out both the generals. By the end it’s her and the Duke of Fen, who has never crossed her in his life. You lift your hand. There’s a bump. “MINE!” shouts the Duke of Fen; and then he hears himself. Ye Mo’s on the floor with her legs straight out in front of her. It’s some time before anybody dares to believe that she’s laughing.",
          later: "Fen’s had the chair sent home, villain. He’s put a rope round it. His grandchildren get taken in to see it on feast days.",
        },
        {
          label: "“Let’s steal the chairs. You take that side.”",
          tone: "demon",
          reply: "She considers it for as long as it takes to put down her fan. The zither starts up, and the great and the terrible set off again, and you stroll along behind them like a man admiring the ceiling. You hook a stool away with your foot. She gets the next one under her train. It’s two rounds before they notice, and by that time there are nine of them to one footstool, and it’s war. Somebody’s beard comes off. “There were NINE!” howls the Marquis. “There has always been one,” says Ye Mo. “It’s in the scriptures.” She says it standing perfectly still, in a train that’s gone oddly square.",
        },
      ],
    },
    {
      id: "yemo_vs_drip",
      place: { art: "realmhall/velvet_abyss_citadel_hall", name: "The long gallery, after last-lamp" },
      hour: "night",
      find: "*Plink.* The Empress of the Velvet Abyss is standing in the middle of the gallery in her nightgown, with her hair down, and a candle, and one finger up. “Don’t breathe,” she says. You don’t. The palace is asleep. It goes on being asleep. *Plink.* “THERE!” says Ye Mo. “Four nights, villain! I’ve had Minister Gao out of his bed. I’ve had the panels off. And the minute that anybody comes it stops, and they all look at me so kindly.” She holds the candle up to your face. There’s dust all down her front; she’s been lying on the floor to listen. “Tell me that you heard it,” she says.",
      answers: [
        {
          label: "“I heard it. Come on, we’ll find it.”",
          tone: "righteous",
          reply: "It’s behind the tapestry, and then it’s above the tapestry, and you go up by a servants’ stair, and out on your stomachs over the vault. There’s a crack. Out of the crack comes a root. It’s as fine as a hair, and it’s come down through all that rock, and it’s wet. “But it never rains here,” says Ye Mo. She puts out a finger, and the next drop hangs from the nail with the candle in it. “It rained on somebody,” she says. “Up there. Last month, would it be? Some wretched man with a hay cart.” She won’t have it mended. She sends down for a better bowl.",
          later: "It’s going faster, darling, my drip. Somebody up there’s having a filthy time of it. I lie in bed, perfectly dry, and listen to it coming down on him.",
        },
        {
          label: "Put a cup under it.",
          tone: "neutral",
          reply: "*Tonk.* You look at each other. “That’s worse,” says Ye Mo, and she goes away, and comes back with the soup tureen. That’s flat. By midnight you’ve got half the state silver out along the floor, tipping one thing into another, and the pair of you are crawling about in the wet, shoving at sauceboats with your elbows. An eggcup turns out to be perfect. It’s got five notes now, and it takes as long over them as a man coming upstairs with a parcel. She lies back on the boards, with her head on your arm, to wait for the fifth. By the time that it comes, she’s asleep.",
        },
        {
          label: "“It’s only water. Threaten it.”",
          tone: "demon",
          reply: "She draws herself up. It’s a thing to see, even barefoot. “We are Ye Mo,” she informs the ceiling. “Generals have wept for less. We shall count to three.” It goes rolling away down the gallery. “One,” says the Empress. “Two.” You wait. The candle burns straight up. There isn’t a sound, and she turns round to you, radiant. *Plink.* It gets her on the back of the neck. And out comes that dreadful laugh of hers, like an owl in a chimney; and once it’s out it won’t go back, and all along the gallery doors are opening, one after another, on people in nightcaps, looking kind.",
          later: "It’s stopped, villain. Three nights! I lay there and couldn’t sleep for the quiet. I had to go out and tell it that I hadn’t meant it.",
        },
      ],
    },
    {
      id: "yemo_vs_exam",
      place: { art: "realmplaces/velvet_abyss_citadel_caverns", name: "The tasting steps" },
      find: "Nine cups stand on a stone table, and behind them stand nine apprentices, the colour of candles. It’s the poisoners’ final paper. Each of them has made the Empress a cup of tea with a death in it, and she goes along, and sips, and says what it was, and where they bought it. “Monkshood. Rather loud.” Sip. “Toad. You’ve let it boil.” At the ninth cup she stops, and sips again. She looks at the girl. “What’s in this?” “Tea, Majesty,” whispers the girl. You can see it dawn on her. “I was so careful about the TEA. I left it out. I forgot to...” She shuts her eyes. Ye Mo turns to you, holding out the cup. “Villain,” she says. “A second opinion.”",
      answers: [
        {
          label: "Drink it. “It’s the best cup here.”",
          tone: "righteous",
          reply: "“It’s the best I’ve had in four hundred years,” says Ye Mo, “and it isn’t what she was asked for.” The other eight study their boots. She turns the cup round in her fingers. “Anyone can be killed by a cup of tea, child. It’s going on all over. When did somebody last make you one that you’d cross a city for?” The girl opens one eye. Her name’s Qiu. She’s failed, of course. It’s read out, and entered in the book. And she’s to come up to the palace every day at first-lamp, with her own kettle, and fail again.",
          later: "Qiu remembered it this morning. The poison. She was so proud! I drank it all up, darling, and told her that it was very nearly as good.",
        },
        {
          label: "Drink it. Clutch your throat. Fall down.",
          tone: "demon",
          reply: "You take the tray with you. Somebody shrieks. There’s a rush of silk, and a great deal of scent, and the Empress of the Velvet Abyss has your head in her lap. “No smell,” she says, in a hushed voice. “No colour. No TASTE. Nine hundred years I’ve waited for this. What do you call it, child?” “I,” says the girl. “She won’t tell us,” says Ye Mo. “Quite right.” You go on dying for some time. The other eight are taking notes. The girl’s called Qiu, and she passes with honours, and goes home with a medal on, utterly bewildered. “The leg was too much,” the Empress tells you behind her fan.",
          later: "They’re all after Qiu’s secret, villain. She keeps telling them that it’s only tea. And every time she says it, they stand a little further back.",
        },
        {
          label: "“What did you mean to put in it?”",
          tone: "neutral",
          reply: "“Sleeping orchid,” says the girl. “Two grains. It’s ever so gentle. You’d have thought of someone you liked, and nodded off.” She’s stopped shaking; she’s on her own ground now. “I think that I didn’t like to spoil it, Majesty. It’s my grandfather’s tea. He only made it for people who came in cold.” Nobody on the steps says a word. Ye Mo looks into the cup. She drinks it, slowly, right down to the leaves. “Pass,” she says to the clerk. And she puts the cup up her sleeve; and the clerk, who’ll have to account for nine of them, takes a sudden interest in the roof.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yemo_v_crane",
      ask: "What do you do when a council drags on?",
      line: "I move the crane. *She nods down the hall, to where there’s a tall bronze bird beside the door.* It used to stand by my chair. I’ve been shifting it by one inch a day, for three years. Nobody’s said a word. The Minister of Rites hangs his hat on it, and every day he has to lean a little further.",
      replies: [
        { say: "I’m going to tell him.", back: "You’ll do nothing of the kind! *She’s got hold of your sleeve.* It’s the longest joke I’ve ever made. And he’s up on his toes now, darling. He thinks that he’s shrinking. He’s been to a physician about it.", later: "The Minister of Rites came in today with heels on. I had to look at my papers for quite a long while." },
        { say: "What happens when it gets to the door?", back: "It goes out. *She hasn’t thought beyond that. You can see her do it now.* It goes out, and it goes down the steps, and... How far is it to your mountain, villain? In inches?", later: "It’s got out of the door. The porter says that it must have been the wind. We don’t HAVE wind, darling. He was so firm about it." },
      ],
    },
    {
      id: "yemo_v_landing",
      ask: "How far has the crane got?",
      after: "yemo_v_crane",
      by: 1,
      line: "The second landing. *She sounds rather shaken.* I’d a cold, villain. I was in bed for two days with a hot brick, and I couldn’t get down there. And when I did, it had MOVED. Two inches. Somebody’s known. All this while, somebody’s been standing there in council with a perfectly straight face, and known.",
      replies: [
        { say: "Who d’you think it is?", back: "Don’t find out! I’ve been going along that table, looking into their eyes. It could be any of them. *She’s hugging her own elbows.* I haven’t enjoyed a council so much since the one with the snake.", later: "The crane’s got a scarf on, darling. It’s badly knitted. I looked at all their hands this morning, and I still don’t know." },
        { say: "It was me.", back: "*She looks at you for a long moment. She’d love it to be, and she’d hate it.* You were on your mountain. I check. *She pats your cheek.* But it was a beautiful lie, and so quick." },
      ],
    },
    {
      id: "yemo_v_run",
      ask: "Is there anything that you can’t do?",
      line: "Run. *She looks at the door before she says it.* An Empress gets waited for, darling, so one falls out of the way of it. I tried it last week, in the gallery. I’d forgotten what one does with one’s arms. I went along like somebody with two buckets, and there was a footman at the end, and he asked me who’d died.",
      replies: [
        { say: "Race me to the door.", back: "In these shoes? In MY position? I’ve never heard anything so... *She’s gone. There’s a slipper on the carpet, and a long way off somebody’s shouting that you cheated.*", later: "I’ve been practising, while they’re all at supper. Look. *She puts out a foot, and turns it to and fro.* Flat heels, villain. I’d be afraid, if I were you." },
        { say: "What were you running for?", back: "I’d heard your boots on the stair. *She hunts about for her fan, and finds that she’s sitting on it.* It turned out to be the coalman. We had quite a nice talk.", later: "That wasn’t running, just now. That was a brisk arrival. Ask anybody." },
      ],
    },
    {
      id: "yemo_v_ninth",
      ask: "What’s the finest thing you’ve got down here?",
      line: "The Ninth Dungeon. *She lowers her voice for it.* Nobody’s ever come back from the Ninth. Strong men confess on the way down the stairs, it saves such a lot of time. *She looks round, and leans in.* Nobody’s ever been SENT, villain. There isn’t anyone in it. There’s a man called Lu, with very good lungs, and I pay him to scream at noon.",
      replies: [
        { say: "What does Lu do the rest of the day?", back: "He grows mushrooms. It’s the damp, he’s taken prizes. He’d lost his voice in the autumn, and we had to put his wife on, and three spies gave themselves up before lunch.", later: "Lu would like a day off. I said, of course. And now it’s nearly noon, and there’s nobody to scream. Are you doing anything, darling?" },
        { say: "I’ve heard him. It could be better.", back: "Could it? *She’s really anxious.* It’s his long vowels. Well, go on, if you know so much. Not too LOUD. *You do your best. Along the passage something’s dropped with a crash, and somebody begins to confess.*" },
      ],
    },
    {
      id: "yemo_v_stairs",
      ask: "May I see the Ninth Dungeon?",
      after: "yemo_v_ninth",
      line: "Nobody may. *She thinks.* You’d have to go as a prisoner. I’d have to drag you. *She’s up already, looking for a chain.* It’s eleven flights, and you’ll weep, for the look of the thing, and at the bottom Mrs Lu will give us soup. They’ve got a little table, and a geranium. It’s never once been told where it is.",
      replies: [
        { say: "“Mercy! Mercy!” Is that it?", back: "From the KNEES, darling. Good. *She has you out by the collar, and two ministers flatten themselves against the wall. She holds her face till you’re round the corner.* That was Rites. He’ll have paid his taxes by tonight.", later: "They ask after you, you know. The whole court, in whispers. I said that you’d been let out for good behaviour, and they went quite limp." },
        { say: "What’s the charge?", back: "*She thinks about it all down the first flight, and most of the second.* Loitering. You looked in for an afternoon, I believe, and there’s been no shifting you. How do you plead? *You tell her.* Good. Mind this step. It’s life." },
      ],
    },
    {
      id: "yemo_v_wicked",
      ask: "What’s your wickedest deed this week?",
      line: "I agreed with the Duke of Fen. *She savours it.* He’d come with nineteen papers and three witnesses. I said, “You’re perfectly right.” He went GREY, darling. He hasn’t slept since. He’s certain that it’s the first move in something. He’s sent me his own parrot, to be going on with.",
      replies: [
        { say: "What was he right about?", back: "It was a toll. On a... *Nothing comes.* Do you know, I haven’t the faintest idea. I was watching his ears. They go back, when he’s frightened, like a mule’s." },
        { say: "What’ll you do to him next?", back: "Nothing! That’s the beauty of it. One does nothing, and one smiles at him across rooms. I’ve had assassins out for years, and got less for it.", later: "The Duke of Fen’s made it up with his brother, darling. They hadn’t spoken for ninety years. He wanted to have his affairs in order. I only SMILED at him." },
      ],
    },
    {
      id: "yemo_v_parrot",
      ask: "What became of the Duke’s parrot?",
      after: "yemo_v_wicked",
      line: "It’s in my dressing room. *She shuts the door before she goes on.* It’s been sixty years in that man’s study, villain. He can’t have thought. It does him rehearsing. “You’re looking very well, Majesty. You’re LOOKING very well.” It does him losing at cards. And when I put the cloth over it, it says, “Good night, Little Cabbage,” so gently that I nearly answered.",
      replies: [
        { say: "Who’s Little Cabbage?", back: "His wife. She’s been dead for forty years. I asked my people. *She’s smoothing down the tablecloth, where it’s already smooth.* I’d got such a lot of plans for that parrot. I sent it back. I said that it bit.", later: "Fen came up to me after council, and he hadn’t got a speech. He said, “It doesn’t bite, Majesty.” And he bowed, and went away." },
        { say: "Teach it something to take back.", back: "I’ve begun! *She’s all lit up.* Every morning, with a bit of apple. “Fen, you’re a good fellow. Fen, you’re a good fellow.” He’ll never know who said it. He’ll have the whole house down looking.", later: "The parrot went home. And Fen’s been humming, villain. In COUNCIL. I’ve never regretted anything so much." },
      ],
    },
    {
      id: "yemo_v_revenge",
      ask: "Was it worth it? Your revenge?",
      line: "It’s overpriced. *She holds her cup out to be filled.* Oh, have one, if you must. I don’t regret mine. But people save up for it for years, villain, they go without, and then it’s over in the time that it takes to drink a cup of wine. And there’s the whole of the rest of the evening. Nobody ever tells you about the rest of the evening.",
      replies: [
        { say: "What did you do with yours?", back: "I was hungry. I went to look for the kitchens. It took me an hour, no one had ever shown me where they were, and I ate cold rice out of the pot with my hands. In a crown. *She drinks.* It was too big. It kept on coming down." },
        { say: "I’ve thought about one of my own.", back: "I know. I’ve seen you counting it. *She reaches across, and turns your collar down for you.* Then book something for after, darling. Have a supper ordered. Have somebody expecting you.", later: "I’m expecting you to supper. After. Whatever it is, and whoever it is. I’ve told the cook, and he didn’t ask, he only said would you want the duck." },
      ],
    },
    {
      id: "yemo_v_will",
      ask: "What have you left me in your will?",
      line: "Nothing. *She’s cross at once.* I’ve tried, villain! It’s my fourteenth. Everyone’s down for something horrible. And I get as far as “To my villain”, and then I’d have to be dead, and you’d be standing about with your hat in your hands, and nobody seeing to your supper. And I get so angry that I have to go for a walk.",
      replies: [
        { say: "What’s everybody else getting?", back: "Each other’s letters. I’ve been collecting for nine hundred years. It’ll be the most dreadful afternoon, darling, and I shan’t be there! *She stops. You can see it arrive.* Unless I were behind a curtain.", later: "I’ve been trying the curtains, for after I’m dead. The green one does very well, so long as I don’t sneeze." },
        { say: "Then don’t die.", back: "Is that an order? *She’s pulled a sheet of paper across.* Put it in writing. Nobody ever has. And sign it. *She blots it, and reads it over, and lays it in the box with the fourteen wills, on the top.*", later: "Rites has come upon your order, in with my wills. He says that it isn’t in the proper form. I said it was going to be obeyed, darling, whatever it had on." },
      ],
    },
    {
      id: "yemo_v_watched",
      ask: "Do you still have me watched?",
      line: "Naturally. *She’s rather hurt that you should ask.* He’s the best man I’ve got, you’ve never once seen him. He used to send four pages. And now he sends “Fine.” I said, what’s “Fine”? He said, well, ma’am, you know how he is. I’ve LOST him, villain. He wrote last week for the day off, to help you shift a cupboard.",
      replies: [
        { say: "What was in the four pages?", back: "That you talk to the kettle. That you go back to see whether you’ve shut the gate. I had them read to me over supper. *She sets one of her rings straight.* For reasons of state. If there was a bit with the kettle, I’d have it twice.", later: "He’s sent me four pages again! It’s all about his daughter’s wedding. You’re making a speech, I gather. Nobody tells me anything." },
        { say: "You could call him off.", back: "I did. He said that he’d as soon stay, if it was all the same to me. He’d got used to you. *She looks into her cup.* I knew precisely what he meant. I docked him a week’s pay, darling, and I sent him a ham." },
      ],
    },
    {
      id: "yemo_v_door",
      ask: "Is there one that you’d take back?",
      line: "*She doesn’t ask you one what.* There was a boy on the door. The night of the wine. He was nineteen, and he’d a cold. He said, “Who’s that?” and I had a knife, so I didn’t answer him. *She turns a ring round.* I think now that he only wanted to be told. I might have said, “It’s me. Go back to sleep.” It hadn’t crossed my mind that one could.",
      replies: [
        { say: "What was his name?", back: "Tan. He’s the first in the book. The emperor’s only second. *The ring goes round again.* I’ve had a Tan on my door ever since, father to son. They think that it’s an honour. I’ve never known how to tell them.", later: "I told him. Young Tan, on the door. He said, “We know, ma’am. It’s in the family.” And then he asked if I wanted the lamp up a bit." },
        { say: "You were frightened.", back: "Was I? *It seems to be quite a new idea to her.* I’ve always put it down to character. *She sits very close to you for the rest of the evening, and is perfectly foul about everybody.*" },
      ],
    },
    {
      id: "yemo_v_nails",
      ask: "Don’t those nails ever get in the way?",
      line: "Never. *There’s a short struggle.* One of them shut me in a cabinet, once. I’d only reached in for a cup. I had an hour and a half of it, up to the elbow, and then they showed in the ambassador from the Jade Capital. I told him that it was our custom. And he came across, darling, and he put his arm in at the other door.",
      replies: [
        { say: "What did you talk about?", back: "Salt. He was very sound on it. *She’s got her knuckles against her mouth.* They do it at the Jade Capital now. On solemn occasions. Hua Qing’s written to ask me what it signifies.", later: "I’ve answered Hua Qing, about the cabinets. I’ve said that the left arm is for sincerity. I’m not proud of it. I am, actually." },
        { say: "Take one off for me.", back: "*She looks at you, and draws off the smallest, slowly, like someone in a play with a glove. There’s a plain finger under it. There’s ink on it, and the nail’s been bitten.* You’re not to tell a soul.", later: "I’ve left the little one off. *She waggles a plain finger at you.* Three people have asked me whether somebody’s died." },
      ],
    },
    {
      id: "yemo_v_tall",
      ask: "Who else is there, when you say “We”?",
      line: "*Nobody can have asked her before.* Well, there’s me. And there’s the tall one. She does the doorways, and the dreadful silences, and she’s never once been tired. I’ll be sitting there with my shoes off underneath, thinking about noodles, and out she comes. “We are displeased.” I used to look round for her myself.",
      replies: [
        { say: "Is she here now?", back: "She doesn’t come when you’re in. *She has a look in the corners, to be certain.* She disapproves of you. She says that you’ll bring mud in. I said, we’ve got nine halls of floor, let him.", later: "We are not pleased to have been kept waiting. *And then, behind her hand, in quite another voice.* That’s HER, darling. I was only going to say hello." },
        { say: "I rather like the tall one.", back: "DO you? *She stands up, and it comes down over her like a curtain, the chin, the eyelids, that yard and a half of neck. All the lamps draw in.* We are obliged to you. *It lasts for one breath.* She’s blushing, villain! She’s never had an admirer of her own." },
      ],
    },
    {
      id: "yemo_v_side",
      ask: "Why d’you always lie on the door side?",
      night: true,
      line: "*She doesn’t open her eyes.* So as to be the first. If somebody comes in. We drew lots for it, the twelve of us, and I was the smallest, and I lost. And then it was habit. And now there’s you on the far side with your back to me, snoring, as if there were no such thing as a door.",
      replies: [
        { say: "Change places with me.", back: "Whatever for? I’m perfectly... *You’ve climbed over her. She lies in the warm, where you were, and doesn’t know what to do with her hands.* There’s nothing here. It’s only wall. *And some time afterwards, indistinctly.* It’s a very good wall.", later: "I slept till noon, villain. On the wall side. They’d sent for a physician." },
        { say: "I’d wake if anyone came.", back: "*A cold foot finds yours.* You didn’t wake for the tray. You didn’t wake for the GONG. *The foot stays where it is.* But I dare say that you’d be very angry with them in the morning." },
      ],
    },
    {
      id: "yemo_v_weather",
      ask: "What do you make of our weather, up there?",
      line: "It’s so PERSONAL. I went up in a good silk, and it came down on me. On ME, villain! I hadn’t done anything. I said, “Do you know who I am?” And there was a man going by with a sack on his head, and he said, “It’ll brighten up by three, missus.” And it did! Who TELLS them?",
      replies: [
        { say: "You get used to it.", back: "I hope not. *She’s quite serious.* I stood about in it for an hour. I’d never had something thrown at me before by anybody who didn’t want anything." },
        { say: "What’s the worst of it?", back: "The top. There isn’t a lid! One looks up, and it simply goes on, and nobody seems to be holding it. I walk about underneath with one hand on a wall. You’ve none of you noticed, you all think it’s how I lean.", later: "I looked at your sky again, darling. Right up. Without a wall. I’d got hold of a cow, but I’m counting it." },
      ],
    },
    {
      id: "yemo_v_whistle",
      ask: "What do you and Yan Luo do in there?",
      line: "On our Wednesdays? With the door locked? *She’s got her fan up.* The whole court thinks that we’re choosing. They can hear something, you see, and it’s a dreadful sound, two barons have left the country. *The fan comes down an inch.* He’s teaching me to whistle.",
      replies: [
        { say: "Go on, then. Let’s hear it.", back: "*She composes herself. She purses that celebrated mouth. It’s mostly air, and a little toffee.* That was “The Miller’s Daughter”. *She sees your face.* The second verse goes better.", later: "I got a NOTE. A real one! We both heard it. Yan Luo put down his pen, and he came round the desk and shook my hand." },
        { say: "Can Yan Luo whistle?", back: "Like a blackbird. He’s ashamed of it, he does it with his back turned. I said, how did you learn? He said, one’s kept waiting a good deal, in the profession. *She fans herself for a bit.* I’ve started being late for them, so that he’ll get to the end of the tune." },
      ],
    },
  ],
  favours: [
    {
      id: "yemo_vf_lane",
      title: "Eleven feet of nobody",
      glyph: "灯",
      ask: "Why are you measuring the street?",
      asked: "The Empress has got one end of a knotted string, and a small page has the other. “Eleven feet,” she says. “It’s always eleven. Watch.” She takes a step, and the whole Street of Lanterns takes a step back. It’s like a drop of oil in a bowl.\n\n“I came down last night as a washerwoman,” says Ye Mo. “With a BASKET, villain. Eleven feet! They bowed to the basket. It’s something in how I walk.” She winds the string up round her fingers. “It’s the lantern fair this week. People come here to be squashed. I’ve seen them from the wall, they tread on each other, and say sorry, and eat things on sticks. Nobody’s trodden on me in twelve hundred years.” She regards her foot. “I shall want a gown for it. What does one wear to be bumped into?”",
      answers: [
        {
          label: "“A flower as big as a cabbage.”",
          tone: "righteous",
          reply: "“On my HEAD?” “On one side,” you say. “So that it wobbles.” “And the rest of me quite magnificent, so that they can see it’s a mistake.” She’s begun to walk up and down. “They’d want to laugh, darling. And they wouldn’t dare, and it would get stuck. One can’t keep eleven feet off somebody with a laugh stuck in one.” She stops dead. The page has got his lips pressed together, and has gone purple. “LOOK at him,” breathes Ye Mo. “We haven’t even bought it yet.”",
        },
        {
          label: "“Have one thing on it sewn wrong.”",
          tone: "neutral",
          reply: "“Wrong?” “A phoenix, say. With two left feet.” A shudder goes through her. “I couldn’t. I’d know. Every time I put out my arm, I’d...” She stops. “So would THEY,” says Ye Mo slowly. “Oh, villain. There isn’t a woman in the Abyss with a needle who could bear it.” Her eye falls on the page, who’s done his collar up by the wrong button, and her hand’s gone out to it before she knows. They both look at the hand. “You see?” says the Empress.",
        },
        {
          label: "“Tax them. A copper if they don’t.”",
          tone: "demon",
          reply: "She gives a small scream, behind her fan. “A levy on not bumping into the Empress! With clerks at both ends!” She’s already feeling about for a pen. “Elbows, shoulders, and feet by arrangement. And I shall want something enormous, darling, all over gold, so that there can’t be any dispute as to whether they’ve hit it.” She writes for some time, on the page’s back. “It’s a shocking abuse of power,” says Ye Mo happily. “I ought to have been deposed for it years ago.”",
        },
      ],
      needs: [
        { kind: "resource", key: "immortal_wood", qty: 3, use: "Mulberry. The silkworms won’t look at anything else" },
        { kind: "resource", key: "bloodvine", qty: 6, use: "Dye. Wine-red, so that spills won’t show" },
        { kind: "resource", key: "pheasant_plume", qty: 8, use: "For the embroiderer to copy her phoenix from" },
      ],
      bring: "Send her to the fair",
      made: [
        "The street’s so full that it hums. And here comes the gap, eleven feet across, with the Empress in the middle of it. She’s in wine-red, crawling with gold, with a phoenix down the length of her sleeve and a crown like a small palace. And over one ear there’s an orchid, as big as a saucer, and it nods.\n\nNobody laughs. You can hear them not doing it. Then there’s a very small voice. “That lady’s got a FLOWER on her.” Somebody of about three walks out across the eleven feet to have a look. So her mother has to run out after her; and then the grandmother; and a man behind, who can’t see why they’ve all stopped, comes straight on with a tray of buns.\n\nWhen you get through to her, she’s minding somebody’s lantern for them, and there’s flour on the phoenix. “He said, ‘Mind your BACK,’ villain,” says Ye Mo.",
        "The street’s so full that it hums. And here comes the gap, eleven feet across, with the Empress in the middle of it, in wine-red and a crown like a small palace. She’s walking slowly, and holding one arm well out. There’s a gold phoenix down the whole length of the sleeve, and it’s superb, and it’s got two left feet.\n\nShe gets as far as the noodle stall. “No,” says somebody. “I’m sorry, Majesty. I can’t.” An old woman has come right out across the stones, scarlet in the face, with a needle. “Who DID that? Hold still. Give her a light, somebody!” There’s another behind her, who says that it isn’t the foot, it’s the ankle. And then there isn’t any gap.\n\nWhen you’ve got your way in, the Empress is holding up the lantern for them, as she’s been told to. Someone’s standing on her train. “I’ve asked them to look at the other sleeve,” says Ye Mo.",
        "There are clerks at both ends of the street, and for the first hour nobody knows how hard. Minister Gao goes first, to set an example. He touches her on the elbow with one finger, and has to sit down. Then there’s a butcher, who doesn’t see why he should pay. By the second hour they’ve got the way of it, and there’s a granny who’s been round three times.\n\nYou find her washed up against the lantern stall, in wine-red and gold, with a phoenix all down her sleeve and an orchid over one ear, under a crown like a small palace. Someone’s given her a lantern to mind, so as to have both elbows free. It’s lit up her whole face.\n\n“Two hundred and six,” says Ye Mo, “and a wheelbarrow. We haven’t made a copper.” She’s got all her weight on the one foot. “I believe that my toe’s broken, darling.” You’ve never seen anybody so pleased.",
      ],
      thanks: [
        { label: "Take her arm, and go in.", tone: "righteous", reply: "You don’t get far. You’re parted by a wedding, and then by a pig, and each time you see her she’s further off, going along like a cork, with that lantern held up above the heads. She isn’t trying to get back to you at all. It’s long past last-lamp when you find her, on the edge of a horse trough, with one shoe. There’s sugar on her chin. “I was LOST,” says the Empress. “For an hour, darling! Nobody knew where I was. I didn’t know where I was.” She moves up, to make room." },
        { label: "“What’ll you have to eat?”", tone: "neutral", reply: "“What does one have?” says Ye Mo. One has it on a stick. One has it too hot, and breathes like a horse, and it runs down to the elbow. She’s appalled. She has four. Then a man jogs her arm, and the fifth goes down the front of all that gold. He turns round, and sees, a bit at a time, who it is. “Oh, gods,” he says. “Sorry, love.” She gazes after him with the stick in her hand. “I told him that it was quite all right,” she says. “Did you hear me?”", later: "They wanted to get that stain out, villain, off the wine-red. I’ve posted a guard on it." },
        { label: "Bump into her. Hard.", tone: "demon", reply: "“Do you MIND?” says the Empress; and then she sees who it is. “Clumsy,” she says, and gives you her shoulder. You give it back. You go down the whole street like that, first one side and then the other, like two men with a wardrobe, and wherever people begin to move out of the way she calls to them to stay where they are, there’s plenty for everybody. At the bridge you’re wedged. She’s got her forehead against your collar. “It’s so WARM,” she says into it. “All these people. Did you know about this?”" },
      ],
      look: "festival",
    },
    {
      id: "yemo_vf_mouth",
      title: "The mouth in the wall",
      glyph: "口",
      ask: "Why is your arm inside that demon?",
      asked: "There’s a bronze demon’s head in the palace wall, as high as a man, with its jaws open. You put your petition in between its teeth, and if there’s a lie in it, it bites your hand off. The Empress has her arm in to the shoulder. “Empty,” says Ye Mo. “It’s been empty for a hundred and six years.”\n\n“Does it really bite?” “It doesn’t do ANYTHING. It’s a box.” She gets her sleeve off a tooth. “I started that story myself. I thought that it would keep down the spelling. And now they’d sooner go without than ask, villain. There’s a well been dry in Candle Lane for eleven years, and I heard of it from a man selling water.” She gives the dreadful nose a pat. “I can’t take it down. They’d say that it had got OUT. What would you put a letter in?”",
      answers: [
        {
          label: "“Something low down, without teeth.”",
          tone: "righteous",
          reply: "“Low down?” “For whoever gets sent with the letter.” She bends her knees until she’s about as tall as somebody’s errand boy, and looks up from there into the jaws. “Goodness,” says the Empress presently. “I did mean it to be horrid. But one never comes round to this side.” She stays where she is, with her chin on her knees, looking along the wall. “It ought to have a step,” she says. “And a plain sort of face. As if it had been asleep, and didn’t mind.”",
        },
        {
          label: "“Keep him. Teach him to say thank you.”",
          tone: "neutral",
          reply: "“In what sort of a voice?” says Ye Mo. You do her one. It’s very deep, and rather shy. She claps both hands across her mouth. “As if he’d always MEANT to,” she says through them, “and nobody had ever waited to hear.” She looks the monster in the eye, and tries it herself, a good deal lower, and down the street a man drops a ladder. “He’ll need something soft to do it with,” says the Empress. “One can’t manage a ‘th’ in bronze.”",
        },
        {
          label: "“Tell them he’s starving. He eats complaints.”",
          tone: "demon",
          reply: "“He gets such PAINS,” says Ye Mo at once. She’s off; you can’t catch her. “He groans in the night, if he isn’t fed, and nobody in the street can sleep. And he can’t abide flattery. It comes straight back up.” She’s walking round and round him. “They’d do it out of spite, darling! They’d bring him their mothers-in-law!” She strokes the bronze lip. “It’s a wicked lie,” she says tenderly. “I’ll have it all over the city by supper.”",
        },
      ],
      needs: [
        { kind: "resource", key: "ironwood", qty: 6, use: "A proper box behind, and a step in front" },
        { kind: "resource", key: "beast_hide", qty: 5, use: "Something soft, where the teeth were" },
        { kind: "resource", key: "lodestone", qty: 4, use: "So that the jaw shuts by itself, and gently" },
      ],
      bring: "Fit the new mouth",
      made: [
        "It’s in the wall at the height of your belt, just under the demon: a broad wooden face, like somebody’s uncle after dinner. There’s a step. Where the teeth would be there’s a roll of soft hide.\n\nYe Mo watches from behind a cart, with her nails in your arm. All morning nobody stops. Then a boy comes along with a hoop. He looks at it. He puts his hand in, up to the elbow, and waits, and takes it out, and counts the fingers. He goes back round the corner. There’s a shout; and nine more of them come, and they’ve all got to have a turn.\n\nBy last-lamp you can’t get the lid down for paper. “‘Dear Face,’” the Empress reads out, by the light from someone’s doorway. “‘Our roof.’” She turns it over. There’s nothing on the back. “That’s all it says. ‘Our roof.’ Get your hat, darling.”",
        "They’ve given him a tongue of soft hide, and a bellows. A scrap of paper goes in. The jaw comes to, as gently as a drawer, and from a long way down there’s a voice like a cellar clearing its throat. *Thank you.*\n\nThe first man to hear it’s a baker. He gets as far as the corner. You watch him stand there. He comes back, a bit at a time, and takes his hat off. “Not at all,” says the baker. The next day there’s a queue, and somebody’s asked the demon whether he’s warm enough.\n\nThe Empress is on the floor in a drift of paper, with her shoes off. There’s a roof, and a well, and a bad landlord, and she’s done those. “But listen to this,” says Ye Mo. “‘Dear Sir, nothing is the matter, but my wife’s away.’” She reads it through again. “There are thirty like that, villain. What does one DO?”",
        "It’s done with a bellows, and a great deal of loose hide. At first-lamp he groans so that the cups walk along the shelves. By noon there’s a crowd, and somebody’s pushed a fishwife to the front. “It’s the drains in Eel Street!” she says, and shoves it in, and jumps. The jaw goes round and round. There’s a swallow. There’s a long, low sigh, like someone undoing his belt; and a hundred and fifty people all say, “Ahh.”\n\nAfter that they can’t bring it to him fast enough. A poet tries him with an ode, and he spits it clean across the road.\n\nRound at the back, where the paper comes out, Ye Mo’s kneeling in it up to her waist. “They’ve been SAVING it, villain,” she says. She holds one up to the lamp. “Four pages. About me! He’s so right. He’s right about the curtains.” She’s looking for the name at the bottom. “I must have him to lunch.”",
      ],
      thanks: [
        { label: "“Take the top one. We’ll go and see.”", tone: "righteous", reply: "It’s a gate that won’t shut, in Thimble Court. You bring a hammer, and the Empress of the Velvet Abyss brings the nails, in her mouth, because she’s seen that done. It takes you both an hour, and it isn’t a good job. An old man comes out, and opens the gate, and shuts it. “I’ve been climbing over that since the last rain,” he says. He’s watching the latch go down. You can hear it all the way back up the lane, open and shut, open and shut. “What’s next?” says Ye Mo, round a nail." },
        { label: "Put one in yourself.", tone: "demon", reply: "You write it up against the wall, with your back to her, and post it, and she’s round behind before it can have landed. “‘The Empress works too late,’” she reads, “‘and has cold feet.’” There’s a very long pause. “It isn’t signed.” “I was afraid for my hand.” She folds it up small. These things take time, villain, she says; there’s a procedure; it’ll have to go before somebody. But at last-lamp that evening she puts down her pen in the middle of a word, and gets up, and starts looking for her slippers.", later: "About your complaint, darling. I’ve gone into it. I’m told that there’s nothing to be done about the feet but to come closer." },
        { label: "“What would you ask for?”", tone: "neutral", reply: "“Me?” She laughs, and then she stops. “One can’t petition ONESELF, villain. It isn’t in the rules.” But she’s got hold of a bit of paper. She’s a long time over it, and she keeps her other hand curled round it, like a girl at school. In it goes. “Don’t you dare,” says Ye Mo, and she sweeps indoors. You go round to the back, since somebody’s got to deal with these. It’s in her best hand, with a seal. *Could there be pancakes?*" },
      ],
    },
    {
      id: "yemo_vf_dark",
      title: "A small dark",
      glyph: "暗",
      ask: "What’s that you’re counting?",
      asked: "She’s got a lamp in front of her, and a brass cup upside down in her hand, and she’s watching it as you’d watch a strange dog. “Eleven,” says Ye Mo. “That’s my best. I put this over it, and I count, and I’ve got to eleven.” She’s burnt her fingers.\n\nShe doesn’t look at you. “They all think that the light outside my door’s for show. I don’t care for the dark, villain. There. I was let down into it when I was small, and I’ve lit every street in this city since, and I can’t put out one candle. It’s so SUDDEN. It’s like a lid.” The cup goes round in her fingers. “I should like to be able to. That’s all. I shouldn’t dream of making a habit of it.” She sets it down. “You’re good with your hands. How would you go about it?”",
      answers: [
        {
          label: "“A shutter, and you hold the string.”",
          tone: "righteous",
          reply: "“I hold it?” “Nobody else. It’s as dark as you like, and no darker. And you let go, and it’s light.” She winds a bit of imaginary string about her finger, and pulls. Her eyes shut, to go with it, and then they open again. “I’ve had a great many things done to me for my own good,” says Ye Mo. “I can’t recall that I was ever given the string.” And she holds out her hand to you, palm up, as if you might have it on you.",
        },
        {
          label: "“One that dies down slowly, by itself.”",
          tone: "neutral",
          reply: "“How slowly?” “So that you couldn’t say when.” She thinks that over. “Like a party,” she says. “One looks up, and they’ve all gone home, and one’s quite comfortable.” “Like that.” “And I’d be doing something else. I’d be reading you something rude.” She’s picked the cup up again without noticing, and is wearing it on one finger. “It’s cheating,” says the Empress. “It’s creeping up on me. Could it be got to look as if it were only sleepy?”",
        },
        {
          label: "“Get a dark small enough to bully.”",
          tone: "demon",
          reply: "“A small one?” “In a box, with a lid. You look in whenever you feel like it.” Her lips have parted. “I could keep it on my desk,” says Ye Mo. “I could put my hand in it. I could say, ‘You’re not so big!’” She does say it, rather loudly, to the inkwell; and it does her good, you can see her shoulders come down. “I’ve got nine dungeons, darling. I’ve got chains for practically everything. I can’t think why I never had it ARRESTED.”",
        },
      ],
      needs: [
        { kind: "resource", key: "bat_leather", qty: 4, use: "There’s nothing blacker on the inside" },
        { kind: "resource", key: "frost_opal", qty: 2, use: "A little pane, to look through" },
        { kind: "resource", key: "blind_cavefish", qty: 3, use: "Oil. They’ve never minded the dark" },
      ],
      bring: "Bring in the small dark",
      made: [
        "It’s a squat little lamp, with an opal pane and a shutter of bat leather, and a cord that goes across the table to where she’s sitting on her hands. She gets one of them out, and takes hold. “If you say anything encouraging,” says Ye Mo, “I’ll have you strangled.”\n\nThe light gets narrower. It’s a door, and then it’s a crack, and it’s a thread, and there isn’t any. You can hear the cord creak. You can hear her breathing through her nose. She counts in a small flat voice, like somebody paying a bill. Eleven goes by. Neither of you mentions it. Somewhere after ninety the numbers begin to come further apart.\n\n“A hundred and forty,” says the dark. “A hundred and... Have you got an itch? I’ve got an itch.” There’s some rustling. “Villain,” says Ye Mo, in tones of the deepest astonishment, “I’m BORED.”",
        "She’s reading to you out of Minister Gao’s memoirs, with the voices. The new lamp’s at her elbow, a round thing with an opal pane. She’s given it one hard look, and told it that she knows what it’s up to.\n\nYou’ve reached the great blockage. She DOES the blockage. The gold goes out of the tassels, and the red goes out of the rug, and she holds the book nearer to her nose, and goes on. She turns over a page that you couldn’t have read yourself. She must have it by heart, you think, she’s been going for so long; and then she stops, in the middle of a flood.\n\n“Who put the light out?” “Nobody.” You feel along the rug until you come to her hand. It isn’t cold. “Well, don’t FUSS,” says the Empress. “I was just getting to the good part.” And on she goes, in the pitch dark, doing the pump.",
        "It’s about the size of a tea chest, black hide inside and out, with a little opal pane in the lid. She sets it on her desk between two lamps, and pulls up a chair. “So,” says Ye Mo. “You’re IT.”\n\nShe questions it for some time. She lifts the lid, and shuts it quickly. She puts in a finger; and then a hand, right to the bangles. “It isn’t even cold,” she reports. “It’s rather like a pocket.” After a while she’s got her chin on the desk, and her eye to the pane, and she’s gone quite quiet.\n\n“It’s only sitting there,” says the Empress. “Look at it. It’s TINY.” She looks round at her own two lamps, blazing away on either side. And when you get up to go, you see that she’s blown one of them out, so as not to frighten it.",
      ],
      thanks: [
        { label: "Take your boots off, and stay.", tone: "righteous", reply: "“There’s no NEED,” she says, and moves the cushions over. Nobody brings up the subject again. You talk about whether fish get thirsty, and who it is that eats all the almonds. In the small hours one of the lamps along the wall burns out by itself, with a small *pff*. She’s in the middle of telling you about a cook. She looks across at the place where it was. “As I was saying,” says Ye Mo." },
        { label: "“Oughtn’t it to have a name?”", tone: "neutral", reply: "“One shouldn’t,” says Ye Mo. “One gets attached.” She’s got her head on one side already. It can’t be anything grand, she says, when it’s only little. She tries it with Fen, and it doesn’t suit. “Eleven,” she decides. “After my old best.” And that night she says good night to it, very casually, over her shoulder, and then waits with her hand on the door to see whether you’re laughing.", later: "I’d a whole night with Eleven, darling. Not a lamp lit. Shu Yao came at dawn to put out the blue one, and it hadn’t been on. She thought that I’d died. She’d brought a cake." },
        { label: "Put out every lamp. “Now find me.”", tone: "demon", reply: "There’s a shriek. There’s a silence, and it’s got a smile in it. “That’s TREASON,” says the dark. Something falls over. “I’ve a good many knives in this room,” it remarks, from over by the stove, “and I know where I put them, and you don’t.” And then she’s right behind you, and she’s got you round the neck with both arms. Her heart’s going like a drum. “Sixty-three,” she says in your ear. “I was counting the whole time. I kept forgetting to be frightened.”" },
      ],
    },
  ],
  enough: [
    "That’s the whole of me for today, darling, unless I start making it up. I could start making it up.",
    "I’ve run dry. Sit there and be decorative, and I’ll try to get into some trouble before you’re next here.",
    "Stay, if you like. I’m going to be dull, with papers. *She pushes half of the papers over to you.*",
  ],
  bye: [
    "Go on, then. Don’t look back. ...You didn’t look BACK!",
    "Leave by the front, villain. I want them to talk.",
    "Take the stairs slowly. I like to hear how many there are.",
    "If anyone asks, I was perfectly horrible to you.",
    "Off you go, before I pass a law against it.",
  ],
};
