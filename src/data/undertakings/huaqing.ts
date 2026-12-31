import type { Undertaking } from "./types";

/**
 * Hua Qing’s undertaking: a quilt of a hundred families, each square begged at a door, worn before it was given. She knows
 * every cloth there is by touch, and she cannot sew, and she has never in three thousand years been in a position to be told no.
 * Somebody began this quilt before her. The sweepers of the Verdict Stair have kept a patch ready for it for forty generations.
 */
export const UNDERTAKING_HUAQING: Undertaking = {
  id: "huaqing",
  title: "The Quilt of the Open Stair",
  hook: `Somebody has dropped something in the Cloud Hall, and the Empress has kept it.`,
  place: { art: "realmplaces/immortal_citadel_verdict_stair", name: "The Verdict Stair" },
  chapters: [
    {
      title: "Lost Property",
      open: {
        place: { art: "realmhall/immortal_citadel_hall", name: "The Cloud Hall, after the audience" },
        pages: [
          `The ministers have gone. They went backwards, as they do, and the last of them drew the doors to behind him without letting them touch. Empress Hua Qing sits on the Cloud Throne with her hands in her sleeves.\n\n“I missed a word this morning,” she says. “In the Minister of Works’ report. I had to ask him to say it again. He turned grey, villain. He thought that it must have been the word.”\n\n“What were you thinking about?”\n\nShe looks at the doors. Then she takes something out of her left sleeve and holds it out to you, flat on her palm, as one might show a person a bird.`,
          `It’s a patch. It’s the size of a hand, brown, or it has been brown, and it’s as thick as a slice of bread.\n\n“It was on the floor nine days ago, beside the seventh pillar. I had the guards asked whether a child had been in here. They assured me that it was impossible. They had searched the whole hall for a child, and reported to me that there was no child, and the entire time I had this up my sleeve.” She turns it over with one finger. “It has been darned on top of a darn. I have counted forty layers. That is hemp, and that one is nettle. This red was somebody’s wedding. I have had to guess at the very lowest.”`,
          `She does not have to look. Her thumb goes over the edge of it, layer by layer, as other people tell beads. House Hua kept silkworms before it kept anything else.\n\n“And here is what I cannot get past,” she says. “There are no holes along the edge. It has been mended for longer than most dynasties, and it has never once been sewn *on* to anything.”\n\nShe puts it back up her sleeve, where it has already worn itself a place.\n\n“I am given ten thousand robes a year, and when a thread goes they are taken away. I do not know where. I have never owned a mended thing in this house.” She clears her throat. “I should like to make a quilt.”`,
        ],
        ask: `*Beside the throne, on a gold tray, lie forty needles, a gift of the Ministry of Rites. She considers them as she’d consider forty ambassadors.* “I have been told that one begins with a needle. Which end, villain?”`,
        answers: [
          {
            label: "“The end that hurts.”",
            tone: "demon",
            reply: `*She tries one against the ball of her finger, frowns, and shows you a very small red bead.*\n\n“That is admirably clear,” *says the Empress of the Upper Heavens.* “I have had treaties explained to me with less economy.” *She puts the finger in her mouth. It lasts for a second, and then she sees you watching, and takes it out again and looks severely at the clouds until they move along.*`,
          },
          {
            label: "“The end with the hole. Look, here.”",
            tone: "righteous",
            reply: `*You sit down on the top step with her, and hold the needle up against the light from the doors, so that the eye shows. She bends to it. She smells of cold air and ink, and one long hairpin ticks against your ear.*\n\n“But it is minute,” *she says.* “Are they all like that? Does everybody know?”\n\n“Everybody who mends.”\n\n“How very patient of them,” *says Hua Qing. She says it quite humbly.*`,
          },
          {
            label: "“I’ve no idea. Shall we find out?”",
            tone: "neutral",
            reply: `“You do not know?”\n\n“I know which end I’ve sat on.”\n\n*There’s a silence, and then the corner of her mouth goes down, which on her is a smile being sat upon.*\n\n“I have thirty-one ministers,” *she says,* “and any one of them would have explained it to me for an hour, sooner than say that.” *She moves her train aside to make room for you on the step.* “Then we shall be two fools with a tray. Sit down.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "starsteel", effort: 2, use: "One needle that will not bend" },
        { kind: "resource", key: "roc_feather", effort: 1, use: "Its quill makes a thimble" },
        { kind: "dish", key: "cloudcap_skewers", qty: 2, use: "For the guards, who are bewildered" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "huaqing_u1a",
          line: `My mother made one, for my brother, the winter that he would not thrive. She went to a hundred doors for it. It has to be begged. You may not buy a piece, and it must have been worn by somebody. Then a hundred households are standing round the child, and what is looking for him cannot get through.`,
          replies: [
            { say: "Did it work?", back: `He grew extremely fat. *She turns the needle over in the lamplight.* I had the use of it after him. There was a green square that had been a butcher’s, and I used to go to sleep with my nose in it. I was last warm at nineteen, villain. I mention it for the record.` },
            { say: "Who is yours for?", back: `I do not know. I thought that one ought to begin with somebody who was cold, and I went through the list, and there was only myself. *She says it quite without pathos, as she might give a figure.* It did not seem enough of a reason to knock on a door.` },
          ],
        },
        {
          id: "huaqing_u1b",
          line: `Lü has objected. He observes that there is no precedent for an Empress with a needle. I told him that there had been no precedent for an Empress. He went away and looked it up. He has just been back, to concede it.`,
          replies: [
            { say: "What did he object to, exactly?", back: `The noise. I had said a word, when it went under the nail. It was a hillside word. I have not used it for three thousand years, and it came out as fresh as paint. All six of my diary clerks looked at the ceiling.` },
            { say: "Does he sew?", back: `I should as soon ask whether he sheds his skin. *She pauses, with the thread between her fingers.* I have worked beside him for six hundred years, and I do not know. How odd. One could go on for a long time being told about grain.` },
          ],
        },
      ],
      make: {
        kind: "bow",
        title: "Threading the Needle",
        start: `It is a matter of aim, I believe. I will hold the needle and you will bring the thread, and neither of us is to breathe. Now, villain. Slowly.`,
        mid: [
          `Left. No. It has moved. I have not moved, *it* has.`,
          `You are breathing. I can see it in the thread.`,
          `That was my thumb.`,
          `Lick it, I am told. I beg your pardon? The thread.`,
        ],
        splendid: `Through! *She holds the needle up by its tail and watches it swing.* At the first attempt. I have seen comets do less. No one is to touch it. I shall put it to bed threaded.`,
        fair: `It is through. We will not enter the number of attempts. Lü has a figure, but he was counting aloud, and it put me off.`,
        poor: `We have split the thread in three, and one part of it has gone through. I say that a third of a victory is a third of a victory. I have had wars reported to me that came to less.`,
      },
      close: {
        place: { art: "realmplaces/immortal_citadel_verdict_stair", name: "The first landing, lamp-lighting" },
        pages: [
          `She practises on a handkerchief until dusk. The result can’t be described as a seam; it is more like the track of something small that was being chased. And then, before she can think better of it, she takes a basket and goes out onto the stair to ask for her first piece.\n\nThere’s a man on the landing, up a ladder, seeing to the lamps. He’s called Fen. He has a brown coat, gone at both elbows.\n\n“Good evening,” says the Empress. “I wonder whether I might trouble you for a piece of...”\n\nFen looks down. He falls off the ladder. By the time you’ve picked him up he is out of the coat.`,
          `He gives her the coat. He gives her his hat. He takes off his sandals and puts them in the basket, side by side, and says that there’s a cousin with a house. His teeth are chattering. It is snowing slightly.\n\n“I only wished for a small piece,” says Hua Qing. “One that you could spare.”\n\n“All of it, Majesty! Take all of it!”\n\n“If you would rather not...”\n\n“No, no, no,” says Fen, and he goes down nine steps backwards on his bare feet, bowing at each of them, and runs.`,
          `The Empress stands on the landing with a lamplighter’s whole wardrobe in her arms. The snow comes down on her crown and doesn’t melt.\n\n“He could not say no,” she says presently. “Did you see him? He was looking for it. He turned out his pockets for it.” She has gone the colour of the step. “I have been thinking of it as asking. I put my head on one side. I said ‘I wonder’. It was robbery, villain, with very good manners.”`,
        ],
        ask: `*The coat’s still warm. You see her notice that, and mind it.* “What does one do,” *she says,* “with a thing that has been given to one in that way?”`,
        answers: [
          {
            label: "“Take it back to him. Tonight. Knock.”",
            tone: "righteous",
            reply: `*It takes an hour to find the door. It’s down an alley behind the bell-founders’, under a line of washing. She knocks. She’s plainly never done it before; she does it once, and then stands listening with interest to see what will happen.*\n\n*Fen’s wife opens it, with a spoon. She sees the coat. She doesn’t look up any further than the coat.*\n\n“There you are, you daft lump, where’ve you been in this weather with no...” *And then she does look up.*`,
          },
          {
            label: "“Mend the elbows, then give it back.”",
            tone: "neutral",
            reply: `*It takes her three nights. She uses the lining of her own second-best state robe, since nobody has told her that one doesn’t. The coat goes back to Fen in brown paper, with two patches of imperial cloud-brocade on the elbows, sewn by a drunken spider.*\n\n*He’s seen on the ladder that evening. He is holding his arms rather oddly, out from his sides, so that they’ll show.*\n\n“He waved to me,” *the Empress tells you, with some constraint.* “He then apologised for it. But he did wave.”`,
          },
          {
            label: "“You need somebody who’ll tell you no.”",
            tone: "demon",
            reply: `“You tell me no a great deal.”\n\n“And I’ve had practice. You haven’t.”\n\n*She walks along the landing and back, with the sandals dangling from her fingers. The guards on the gate have been studying the horizon so hard that one of them’s begun to lean.*\n\n“Then I had better be taught to hear it,” *says the Empress.* “Tomorrow. After the grain reports. You will refuse me things, villain, and I shall endeavour to bear up. Send for a boy to take this man his shoes.”`,
          },
        ],
      },
    },
    {
      title: "How to Ask",
      open: {
        place: { art: "realmplaces/immortal_citadel_long_gallery", name: "The Long Gallery, door closed" },
        pages: [
          `“You are a seller of radishes,” says the Empress. “I have come to your stall. You do not know who I am.”\n\nYou have been put on an upturned bucket, in the Long Gallery, underneath the eleven emperors who once proposed to her. Chancellor Lü’s at a small desk, taking notes. She has come in by the far door in a plain grey robe with only four hundred pearls on it.\n\n“Good morning,” she says to you. “I desire a piece of your shirt.”\n\n“No,” you say.\n\nThe guards at the door have their swords half out before they remember. Lü’s brush goes straight off the edge of the paper.`,
          `“I beg your pardon?” says the Empress.\n\n“I said no. I’m fond of this shirt.”\n\nShe stands there. A small line has come between her eyebrows. You can see her waiting for it to be somebody else’s fault.\n\n“Do I simply stay here?” she says, low, out of the side of her mouth. “What do people do with their hands?”\n\n“You could say please.”\n\n“Please,” says Hua Qing. She says it carefully, with a stop on each side. “I have not used that one since I was crowned. Lü, how do we enter it?”\n\n“I should prefer not to, Majesty,” says Lü.`,
          `You refuse her fourteen times before noon. You refuse as a radish-seller, and a midwife, and a deaf man. She tells the midwife that she could have her exiled, and has to go out and come in again. But by the ninth she’s sat down, uninvited, on the other end of the bucket, and asked you what the shirt has been through; and you’re so taken aback that you begin to tell her.\n\n“Ah,” says the Empress, and she looks at the frayed place on your cuff as though it were the first thing on the subject that anyone had said to her. “I was asking for the cloth.”`,
        ],
        ask: `*Lü has gone to see about a new brush. She’s still on her end of the bucket.* “I shall be a dreadful visitor, villain. I have sent for people all my life. What does one bring, to a door?”`,
        answers: [
          {
            label: "“Something hot, and yourself. No guards.”",
            tone: "righteous",
            reply: `“And if I am recognised?”\n\n“You’ll be recognised. You’ve four hundred pearls on.”\n\n*She looks down. She had really believed that it was a plain robe. After some thought she begins to take them off, beginning at the hem, and you help her; it takes until the lamps are lit, and she hums while she does it, without noticing. The pearls go in the bucket.* “They were very heavy,” *says Hua Qing, surprised.*`,
          },
          {
            label: "“A good excuse for leaving.”",
            tone: "demon",
            reply: `“Is that usual?”\n\n“It’s the kindest thing you can bring. Then they needn’t throw you out.”\n\n*She has Lü draw up a list. He takes the matter very seriously. You see it afterwards, in a fair hand, ruled in red.* ‘One: a kettle. Two: a relative. Three: an uprising in the provinces (not to be used twice in one street).’ *She’s got it folded small inside her glove, and she’s learned it by heart.*`,
          },
          {
            label: "“Nothing. Go empty-handed and admit it.”",
            tone: "neutral",
            reply: `“I have never gone anywhere empty-handed,” *says the Empress.* “There is a man who walks in front of me with a list.”\n\n“Leave him at home.”\n\n*She turns up her two palms on her knees and looks into them. There’s a prick on every finger of the left one. They are the first marks she’s had on her hands for three thousand years, and she’s been wearing them about the court, you’ve noticed, with her sleeves pushed slightly back.*\n\n“They would not look so empty now,” *she says.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "fog_hare_fur", effort: 1, use: "Soles for going quietly" },
        { kind: "resource", key: "glowcap", effort: 2, use: "A light, instead of forty lanterns" },
        { kind: "dish", key: "millet_cakes", qty: 4, use: "In case they ask her in" },
      ],
      beside: { skill: "cooking", minutes: 20 },
      asides: [
        {
          id: "huaqing_u2a",
          line: `One is supposed to remark upon the weather. I had not known. I said to a porter that it was mild, and he said that it would not last, and I said that indeed it would, because I was in charge of it. He had nothing to say to that. How do people go on from there, villain?`,
          replies: [
            { say: "You say, ‘Mustn’t grumble.’", back: `‘Mustn’t grumble.’ *She tries it in three different tones, one of them suited to a declaration of war.* It is remarkable. It means nothing whatever. I can feel how useful it is going to be. I shall say it to the Minister of Punishments.` },
            { say: "Ask after his knees.", back: `I did, in the end. He had two, he said, and one was a villain. He spoke about the other with real affection. We were there for half an hour, and I sat down on his load. It was turnips. Nobody has ever let me sit on a turnip.` },
          ],
        },
        {
          id: "huaqing_u2b",
          line: `I have worn the same robe for four days. The Mistress of the Wardrobe has taken to her bed. I explained to her that I wished to find out what would happen to it. At the elbow, villain. Look. It has begun to go.`,
          replies: [
            { say: "You sound proud.", back: `I have been in ten thousand robes, and I do not believe that I was ever in one long enough for it to know me. *She rubs the thin place with her thumb, very lightly.* This has the shape of my arm in it. When I took it off last night, it went on sitting up.` },
            { say: "It’ll want washing by now.", back: `So I am informed, by everyone, from upwind. I have consented to a basin. I did it myself. I had supposed that one put the robe in first and then the water, and I have learned that it makes very little difference, provided one is prepared to be wet.` },
          ],
        },
      ],
      make: {
        kind: "forage",
        title: "From Door to Door",
        start: `This one, then, with the blue shutter. You will stand a little behind me, villain. If I should say ‘it is Our pleasure’, you are to step on my foot.`,
        mid: [
          `Nobody is in. I can hear them being not in.`,
          `She has asked me to hold the baby. Is that legal?`,
          `You may let go of my foot. I had noticed.`,
          `He says I may have the pocket. Only the pocket!`,
          `Another cup of tea. That is nine.`,
        ],
        splendid: `Twelve doors, and I sat down in nine. *She’s got the heaped basket on her hip, like a girl coming home from the mulberries.* A man fell asleep while he was talking to me. I was so flattered.`,
        fair: `Five pieces, four cups of tea and a kitten. I did not ask for the kitten. I am not sure that the kitten was asked, either.`,
        poor: `They were all extremely kind, and I have come away with a cabbage. *She regards it.* I believe that I asked for it. I lost my nerve, villain, and there it was.`,
      },
      close: {
        place: { art: "realmhall/immortal_citadel_market", name: "The foot of the stair" },
        pages: [
          `She gets better at it. A porter gives her the leather off his shoulder where the yoke goes. A wet-nurse unpicks a bib, and tells her about all six who dribbled on it. The deaf bell-ringer lets her have the lining of his cap, and she asks him, on her fingers, whether he misses the bells; and he tells her that he can feel them in his teeth.\n\nShe doesn’t write any of it down. She says it over to you on the way home, piece by piece, with her thumb on the cloth. She hasn’t got one wrong yet.`,
          `Then there’s Widow Han. She sells hot pears from a tub, at the four-hundredth step. She has on a man’s blue jacket, much too wide in the shoulder, with the cuffs turned back twice.\n\n“That is a fine old piece of hill cotton,” says the Empress. She’s sitting on an upturned crate by now, with juice on her chin. “I am making a quilt. I wondered whether I might ask you for the inside of the cuff.”\n\nWidow Han goes on turning the pears.\n\n“No,” she says.\n\nThe man behind her in the queue makes a sort of peep. All down the steps people stop chewing.`,
          `“It was my husband’s,” says Widow Han. “I’d be glad to oblige you. But it’s his.”\n\nNobody moves. Somewhere above you there’s a clink, as a guard takes hold of something. And the Empress of the Upper Heavens looks up from her crate, with a pear in one hand, and says:\n\n“No. Of course. Thank you.”\n\nShe pays for the pear. She walks as far as the bend in the stair, quite steadily, with you beside her, and there she catches hold of your arm in both hands.\n\n“She said *no* to me,” says Hua Qing. Her eyes are like lamps. “Did you hear her? She looked me in the face, and she kept it! I have never been so... I should like to do something for her, villain. I believe that the thing to do is nothing.”`,
        ],
        ask: `*She’s still got your arm. She looks back round the corner at the steam going up.* “I want to go again tomorrow. I shall not mention the jacket. But then what in the world am I to say?”`,
        answers: [
          {
            label: "“Ask her what his name was.”",
            tone: "righteous",
            reply: `*She does. She is gone two hours. When she comes back up she’s had to be lent a handkerchief, and it’s got pears embroidered on it.*\n\n“Ho,” *she says.* “He was called Ho. He was frightened of geese, and he used to sing to the tub. She does not remember what he looked like from in front, very well, any more. But she knows the back of his neck.” *She sits down on the stair, in the wet.* “Mine used to get ink there,” *says the Empress.* “I had forgotten that.”`,
          },
          {
            label: "“Buy a pear. Complain about the price.”",
            tone: "demon",
            reply: `“It was two coppers. It was entirely reasonable.”\n\n“Complain anyway.”\n\n*You watch from the bend. You can’t hear, but you see the Empress hold up a pear and say something about it, and you see Widow Han’s fists go to her hips. It lasts a quarter of an hour. There’s pointing. People form a ring.*\n\n“She called me a skinflint,” *Hua Qing reports, glowing, with a free pear in each sleeve.* “She has asked whether I will be there tomorrow.”`,
          },
          {
            label: "“Say nothing. Turn the pears for her.”",
            tone: "neutral",
            reply: `*The next day there’s a queue to the three-hundredth step. Widow Han has her feet up on the crate. At the tub there’s a thin, upright woman in grey with her sleeves rolled, turning pears with a pair of tongs, one at a time, as if each of them were on trial.*\n\n“That one is not ready,” *she’s telling a captain of the guard.* “You may wait.”\n\n“She’s slow,” *says Widow Han to you, comfortably.* “But she doesn’t burn them. Ho burned them.”`,
          },
        ],
      },
    },
    {
      title: "Eleven Thousand Left Knees",
      open: {
        place: { art: "realmhall/immortal_citadel_hall", name: "The Cloud Hall, the first hard frost" },
        pages: [
          `There are carts in the forecourt. There’s a line of them, right down to the gate, and Minister Cui of the Ministry of Rites is standing on the top step with his hands clasped over his stomach, waiting to be praised.\n\n“Your Majesty had expressed an interest in cloth,” he says.\n\nHe throws back the first cover himself. It’s full of squares. They’re all the same size, all of them hemmed in red, and packed on edge in bundles of a hundred.\n\n“Eleven thousand,” says Minister Cui. “From every household beneath the stair. In five days! We took the left knee, Majesty. For uniformity.”`,
          `She goes down the steps. She takes off her glove, and lays her bare hand on the top of the bundle, and you see it go still.\n\n“These are warm,” says the Empress.\n\nAnd you look past the carts, then, down the stair. There’s a fine hard frost, and people are going up and down in it about their business, as they always do. A porter. Two women with a basket between them. A string of children, off to the lantern-maker’s. Every one of them has a neat square hole at the left knee, and the knee inside it is blue.`,
          `She lifts one finger.\n\nEverything stops. The oxen stop. The banners hang down. You’ve seen her do it a hundred times to have a little quiet for her tea; you’d forgotten what it is.\n\n“I sat on a turnip,” she says. She isn’t speaking to Cui. “I learned to say ‘please’. I thought that I had got down off that chair.” The finger’s trembling slightly. “I had only to remark upon it. I never gave an order, and there were men at eleven thousand doors with shears.”\n\nNobody breathes. Poor Cui has begun to understand that it isn’t going to be praise.`,
        ],
        ask: `*She lowers her hand, and the wind comes back.* “I could dismiss him. He would thank me for it. Then there would be eleven thousand cold knees and a vacancy.” *She turns to you.* “What would you do, villain?”`,
        answers: [
          {
            label: "“Who cut them can sew them back.”",
            tone: "demon",
            reply: `*A sort of rustle goes through the ministers on the steps.*\n\n“By *hand*, Majesty?” *says Cui faintly.*\n\n“I do not know another way,” *says the Empress.* “I have been told that one begins with a needle.” *She takes the bundle from the top of the cart and puts it into his arms. Then she takes the next one herself.* “It is the end that has the hole in it, Minister. I was as surprised as you are. Lü, have the braziers lit. And send down to say that anybody with a cold knee may come in by the front.”`,
          },
          {
            label: "“Start with the nearest knee.”",
            tone: "righteous",
            reply: `*It’s a porter’s. He has stopped by the gate with his load, wondering whether he’s allowed to go. She walks across the frost to him with the square in her hand, and hunts through forty of them until she has found his. She knows it by the weave.*\n\n“May I?” *she says; and then, remembering,* “You may say no.”\n\n*He thinks it over.* “It is a bit parky,” *he admits.*\n\n*She kneels to do it. Behind you, one after another, with a noise like a wood in the wind, thirty-one ministers of state get down on the ice, because they can’t very well be standing up.*`,
          },
          {
            label: "“Ask Minister Cui if he can sew.”",
            tone: "neutral",
            reply: `*She asks. It takes him three tries to answer.*\n\n“My wife does it, Majesty.” *He swallows.* “She did tell me. She said, ‘Don’t you dare, Cui. It’s freezing.’ I said that it was policy.”\n\n“Then you had better send for her,” *says the Empress,* “and we shall be shown how, you and I.” *He is staring at her.* “I did the same thing with a lamplighter,” *she tells him. It doesn’t come easily.* “In a smaller way. It was his whole coat. Sit down, Cui. You are in good company.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "To back the thinnest knees" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "Thimbles for thirty-one ministers" },
        { kind: "dish", key: "frostplum_stew", qty: 4, use: "Nobody is going home for supper" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "huaqing_u3a",
          line: `It turns out that the Minister of Punishments sews like an angel. He does twenty stitches to the inch. I complimented him, and he went purple and said that his mother had taken in mending. He has been in my council for ninety years. I had him down as a man who was born in a hat.`,
          replies: [
            { say: "Does he mind people knowing?", back: `He minded for about an hour. And then an old woman held up her knee beside his work and called for her sisters to come and look. He has begun to do a small border. Nobody has asked him for a border, villain. I am not going to stop him.` },
            { say: "And how are you getting on?", back: `I am the slowest in the hall. A carter whose knee I had done looked at it from several sides, and he said that it would keep the wind *guessing*. *She’s very careful to repeat it exactly.* I have asked for it to go into the Annals.` },
          ],
        },
        {
          id: "huaqing_u3b",
          line: `There is a child behind the ninth pillar. She has been there two evenings running, with a broom a good deal taller than herself. She does not sweep. She looks at the floor round the seventh, villain, as if she had dropped something, and when I turn my head there is only the broom.`,
          replies: [
            { say: "Have you spoken to her?", back: `I said, ‘Good evening,’ to the pillar. I thought that it was tactful. There was a squeak. *Her hand has gone to her left sleeve, and it stays there.* I am a very alarming thing to have been looking back at one. I shall try leaving a dumpling.` },
            { say: "She’ll have come for the patch.", back: `I know it. *She doesn’t take it out.* I ought to hold it up and say, ‘Is this yours?’ And then she would have it back, and be gone. I find that I am not in such a hurry to be honest as I had supposed. One more evening.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Whose Knee Is Whose",
        start: `They are all mixed. We must have each one back where it came from. Look at the weave, villain. Every village throws its shuttle a little differently, and no two people wear out in the same place.`,
        mid: [
          `That is a kneeler. A gardener, or else very devout.`,
          `This belongs with that. Do you see the slub in it?`,
          `Blue, twice dipped. The far side of the market.`,
          `This has jam upon it. Under ten. Look among the shorts.`,
        ],
        splendid: `All of them? *She walks the length of the tables, touching the piles.* Every knee in the lower city, and not one orphan. You have the eye, villain. My mother would have put you to sorting, and given you an egg.`,
        fair: `There are some forty that I cannot place. We shall have to stand upon the stair, and hold them up, and call out. I am rather looking forward to it.`,
        poor: `This man says that it is a good knee, but that it is his neighbour’s. *She listens gravely.* They have decided to exchange trousers. I should like to have thought of that.`,
      },
      close: {
        pages: [
          `They sew for six nights. The Cloud Hall was built so that a pin might be heard in it, and nobody’s dropped one there in three thousand years. Now there are pins everywhere. Ministers sit cross-legged in rows with their hats off. In front of each sits somebody with a leg stuck out.\n\nFor the first hour on the first night no one says a word. Then an old man remarks to Minister Cui that he has got cold hands. And Cui, with his mouth full of thread, says that it’s the chest, he’s always had it; and the old man tells him what you do about that, with an onion.`,
          {
            by: "3o",
            say: [
              `By midnight it’s as loud as a market. The Minister of Works has been told about a bridge. He’s been told by three separate people, and he’s got it drawn in chalk on the floor with all of them leaning over it. Lü’s going round with a taper, and he has a thimble on. Cui, who wielded the first pair of shears, has done forty-one knees and won’t be relieved. Each time he finishes one he pats it.\n\n“I never saw them,” he tells you. He looks dazed. “I had the *number*, you know. I was very pleased with the number.”`,
              `By midnight it’s as loud as a market. The Minister of Works has been told about a bridge. He’s been told by three separate people, and he’s got it drawn in chalk on the floor with all of them leaning over it. Lü’s going round with a taper, and he has a thimble on. The porter who had the first knee done has come back with his brother’s, and his brother’s wife’s, and has stayed to hold the lamp.\n\n“She asked me if I wanted it,” he keeps telling people. “I could have said no. I nearly did, just to see.”`,
              `By midnight it’s as loud as a market. The Minister of Works has been told about a bridge. He’s been told by three separate people, and he’s got it drawn in chalk on the floor with all of them leaning over it. Lü’s going round with a taper, and he has a thimble on. Madam Cui has taken charge. She’s a small woman with a large pincushion, and she walks along the rows of the Council of State, looking over their shoulders.\n\n“Unpick that,” she says to the Minister of War.`,
            ],
          },
          `The Empress sits under the seventh pillar with a carter’s leg across her lap. Her hair’s coming down. She looks up, for no reason, and stops with the needle in the air.\n\nIt’s the noise. She’s listening to it. She turns her head slowly from one side of the hall to the other, as people do when they’ve come out of doors.\n\n“‘A house full of noise,’” she says. She isn’t speaking to you. After a moment she bends over the knee again, and sews the carter to her sleeve.`,
        ],
        ask: `*It’s past two when Lü comes to you both with the day-book, cough, and brush. He’s got bits of thread all down his front.* “I am unsure how this evening is to be entered, Majesty. There is no heading.”`,
        answers: [
          {
            label: "“Put ‘Drainage’.”",
            tone: "demon",
            reply: `*It’s the heading that her clerks use for the hour she spends with you. All six of them become very busy.*\n\n“It is not inaccurate,” *says Lü, after thought.* “A good deal was said about drains.”\n\n*He writes it. He sands it, and closes the book, and then he remains standing there with the thimble on his finger, an old thin man of six hundred years, looking out over the hall.* “I should not object,” *he says stiffly,* “to its being drainage again tomorrow.”`,
          },
          {
            label: "“Put down everybody’s names.”",
            tone: "righteous",
            reply: `“All of them, Sovereign? There are above nine hundred.”\n\n“He is right,” *says the Empress.* “We have the names of everyone who ever knelt here. I should like to have those who sat.”\n\n*Lü looks at the page, and at the hall. He takes off his hat, which he has never been seen to do, puts it down on the floor, and goes to the first row, and crouches.* “I beg your pardon,” *you hear him say to somebody’s grandmother.* “I ought to have asked you before. How is it spelled?”`,
          },
          {
            label: "“Put ‘Mending’, and leave it at that.”",
            tone: "neutral",
            reply: `*He writes the one word in the middle of the page. It looks well there.*\n\n“It is short,” *says Lü.* “For the record of a reign.”\n\n“I have had longer entries,” *says the Empress,* “and could tell you less about them.” *She tries to give him the pen back, and finds that she’s still sewn to the carter. It’s Lü who gets down on his knees and unpicks her. He has small gold scissors on a chain inside his robe. He’s always had them, it turns out. No one’s ever asked.*`,
          },
        ],
      },
    },
    {
      title: "Eleven Squares",
      open: {
        place: { art: "realmplaces/immortal_citadel_oath_vault", name: "The archive, beneath the oath vault" },
        pages: [
          `The squares have all gone home, and she’s glad of it. She has thirty of her own by now, every one of them asked for. What she wants is something plain to put behind them. “There will be sheeting in the archive,” says the Empress. “There is everything in the archive.”\n\nSo you go down together with one lamp. The shelves run back into the dark. On the lowest, behind the grain rolls, there’s a small camphor chest without a seal. The label’s in an ugly, blotted hand, and one word on it has been crossed out and spelled wrong again.\n\nShe holds the lamp to it. She goes on holding it.\n\n“That is my husband’s writing,” she says. “The first.”`,
          `Wen Jue was an archivist. He stammered, and made terrible tea, and he’s been dead a thousand years. When he died she had his things put away down here, and she never sent for them.\n\n“‘Rags,’” she reads. “‘Eleven. Not to be thron out.’ He never could spell ‘thrown’.”\n\nThey’re folded in paper. The first is striped ticking. There’s an archive tag tied to its corner, with a hole punched, all quite correct. She tips it to the light.\n\n*Cook, second kitchen. Laughs like a door.*`,
          `She makes a sound. She takes out the next. *Bell-ringer. Deaf. I shouted. He gave me it so I would stop.* The next is somebody’s apron. *Laundress. Says I have a button off. I have a button off.* She’s laughing, with the back of her wrist against her mouth, and reading them faster. *Guard, east gate. Didn’t want to. Did.* Two of them have been sewn together, for a trial, along one side. The stitches wander about like hens.\n\nThey’re just like hers. She sees it when you do.\n\nShe puts down the lamp on the shelf. She counts the squares again, slowly, and there are eleven, begged from door to door, and every one has been worn. She does know what they’re for. She’s known since the ticking.`,
          `There’s one more tag in the bottom of the chest. It’s got no cloth on it.\n\n*Owing: Du, sweeper, Verdict Stair. Must ask his wife. Says Thursday.*\n\nShe reads it two or three times. Down here it’s so quiet that you can hear the lamp.\n\n“There was to have been a child,” says Hua Qing. “We were not certain. I had told no one, and I had told him to tell no one. And he went round the kitchens with a bag.” She smooths the tag flat upon her knee. “I was mistaken about the child. I was sorry, for a time, and then I was busy.”`,
        ],
        ask: `*She’s begun to put them back into their paper in the right order. Her hands are perfectly steady, and she has the lid upside down.* “I had thought that this was my own idea,” *she says.*`,
        answers: [
          {
            label: "“He was eleven doors ahead of you.”",
            tone: "demon",
            reply: `“He would be.” *It’s rather a wet voice.* “He was late for everything that I ever asked him to attend. He was late for his own wedding. I waited half an hour on that dais. And he has been down here for a thousand years, *early*.”\n\n*She finds that she’s got the lid the wrong way up. She turns it over. On the inside he’s written the date, and got it wrong, and beneath it, small, as a man might who was only trying his pen:* For somebody.`,
          },
          {
            label: "Hold the lamp, and wait.",
            tone: "righteous",
            reply: `*She doesn’t cry. She sits on the floor of the archive in her outer robe, and takes them all out again. She asks you to read her the tags while she keeps her eyes shut and goes by the feel.*\n\n*You read them to her. She stops you at the laundress.* “That is tent-cloth, not apron. He never knew one cloth from another. She must have told him, and he would not have liked to write it down in front of her.” *And a while later:* “Again, please. The door.”\n\n*You read it again.* Laughs like a door.`,
          },
          {
            label: "“Then it’s a good one. Bring them up.”",
            tone: "neutral",
            reply: `“Into the light?” *She looks at the little parcel.* “They have been safe here.”\n\n“They’ve been *kept* here.”\n\n*She thinks about that. Then she gets to her feet, with your hand under her elbow, and tucks them into her left sleeve, one after the other, where the brown patch is. The sleeve is beginning to be quite a weight. She carries it up two hundred steps with her other arm beneath it, as you’d carry something that was asleep.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "ember_thistle", effort: 2, use: "To dye a thread like his" },
        { kind: "pill", key: "purifyPill", qty: 3, use: "To lift a thousand years’ dust" },
        { kind: "resource", key: "camphor_wood", effort: 1, use: "A new lid that opens easily" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "huaqing_u4a",
          line: `I went to the second kitchen. I told the cook there that a cook of theirs had laughed like a door. They all turned and looked at the same woman. She is four hundred years his junior and no relation. They tell me that there has always been one. It goes with the post.`,
          replies: [
            { say: "Did you hear her do it?", back: `I had to tell her a joke. I know one, about a crane and an abbot’s hat, and it took me some time to get through it. She was silent. And then she went off, villain. Like the great door of a barn. I held on to the table. He had been so *accurate*.` },
            { say: "What’s it like, meeting them?", back: `He used to come home and tell me about people. I would go on signing. I would say, ‘Yes, my dear.’ *She picks the pith out of the thistle stalk, and lays it by.* I am hearing all of it now. It is like getting one’s post a thousand years late.` },
          ],
        },
        {
          id: "huaqing_u4b",
          line: `I looked in the staff rolls. There have been sweepers called Du on the Verdict Stair for as long as there has been a stair. I read as far as the last one. ‘Du, Granny. Lower landing. Rheumatic.’ I shut the book, and put it back, and I walked away from it rather quickly.`,
          replies: [
            { say: "What are you afraid of?", back: `That she will not know what I am talking about. *She winds the red thread round two fingers.* It is a thousand years. Somebody said ‘Thursday’ to a clerk with a bag. I should be a very old woman, asking a perfect stranger about a debt of cloth.` },
            { say: "Is she the one with the grandchild?", back: `They are all somebody’s grandchild, on that stair. *But she has stopped winding.* I had not put it together. The broom is taller than she is. You do not suppose... No. That would be tidy, villain. Things are not so tidy.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Washing Eleven Squares",
        start: `Barely warm, and nothing that bites. I will name what is to go in, and you will put it in as though the water were asleep. If the ticking bleeds, we stop.`,
        mid: [
          `Gently. That is a guard who did not want to.`,
          `The water has gone the colour of tea. His tea.`,
          `Do not wring it. One never wrings a person out.`,
          `Oh... it was yellow. The apron. It was *yellow*.`,
        ],
        splendid: `*They hang in a row along the balustrade, eleven of them, dripping, with the sun coming through.* Look at them all. They might have been given this morning. I believe that I can smell the kitchen.`,
        fair: `The bell-ringer has faded a little. So had he, I dare say. They are clean and they are whole, and I do not want them to look new.`,
        poor: `We have a slight pinkness, throughout. *She holds one up, and to your relief her mouth is twitching.* He did this to my entire wardrobe, once. I was in council in it. I did not know where to look.`,
      },
      close: {
        place: { art: "realmplaces/immortal_citadel_cloud_garden", name: "The cloud garden, evening" },
        pages: [
          `She sews them out of doors, under the mulberries, beside the tall pillar that he once climbed in his slippers. She has the eleven laid out on the grass with her thirty round them. The thread’s the same red as his. She’s taken a good deal of trouble over that.\n\n“I found him at it,” she says. She doesn’t look up. “He was on the back stairs with that bag. I had come from the Tribunal, and they had smiled at me. I knew what they did with anything that I was seen to want. And there he sat, matching ticking. I said to him, ‘An empress does not *beg*, Wen Jue.’”`,
          `The needle goes in, and comes out somewhere unexpected.\n\n“I said it in the voice. You have heard the voice. And he looked up at me, and he did not stammer at all. He said, ‘No. I know. That’s why I thought that I would.’”\n\nA leaf comes down onto the quilt. She moves it off with one finger.\n\n“And then he put it all away, and I heard no more about it. I supposed that I had hurt him. I never asked. I thought about it once or twice a century, generally at night. I was not ashamed of him, villain. I should have liked him to know that. I was so frightened that I could not feel my hands.”`,
          `She’s come to the end of the thread. She bites it. You help her to spread the thing out, a corner each, on the grass, and there it is, forty-one squares, as crooked as a village. You can’t find the place where his stitches stop and hers start.\n\nYou look for it for some time, the two of you, on your hands and knees. You can’t agree. She thinks that it’s by the porter’s shoulder. Then you turn it over, and there’s one of his knots, with a small blot on it, a good foot further on.`,
        ],
        ask: `*She sits back on her heels. The tag’s in her palm; she’s been holding it the whole time.* “‘Says Thursday,’” *she reads.* “It is Tuesday, villain.”`,
        answers: [
          {
            label: "“Then we’ve a day to be nervous in.”",
            tone: "demon",
            reply: `“I do not get nervous.”\n\n“You’ve sewn my cuff to the quilt.”\n\n*She examines it. She has, too, quite firmly, with a good double knot; it’s much the best stitching on the whole of that side.*\n\n“That was not nerves,” *says the Empress of the Upper Heavens with composure.* “That was policy.” *She doesn’t reach for the scissors. She lies down on the grass, on her back, on as much of the quilt as there is, and looks up at the pillar; and as you’re attached, you lie down as well.*`,
          },
          {
            label: "“Will you ask her, or shall I?”",
            tone: "neutral",
            reply: `“I shall ask her. It is my name on the... It is his name.” *She stops.* “It is a bill that was never settled. I am the household.”\n\n*She folds the quilt up, badly. Then she puts it into your arms, which is a thing you’ve not seen her do with it till now, and stands brushing the grass from her knees like any woman at the end of a day out.*\n\n“You might come with me,” *she says.* “You need not say anything. You could step upon my foot.”`,
          },
          {
            label: "“He’d have liked you on that bucket.”",
            tone: "righteous",
            reply: `*It takes her a moment to see what you mean. The Long Gallery, the radish-seller. “What do people do with their hands?”*\n\n“He would have laughed so much,” *she says,* “that he would have had to go and stand in the corridor. He did that. One would hear him out there, trying to be quiet.” *She puts the tag away inside her collar.* “I never once went out to him. I had my papers. I thought, how loud he is.”\n\n*The bell-ringer’s square is under her hand. She pats it, twice, like somebody asking to be let in.*`,
          },
        ],
      },
    },
    {
      title: "The Moth Room",
      open: {
        place: { art: "realmplaces/immortal_citadel_cloud_garden", name: "The silk house, before light" },
        pages: [
          `A quilt has to be filled with something, and she knows with what. She’s known all along. She has merely not mentioned it.\n\n“When one unwinds a cocoon,” says Hua Qing, “there is a grub inside, and one has boiled it. That is silk. I was raised on it. I make no apology.” It’s before dawn. You’re outside the little silk house at the edge of the cloud garden, with the frost creaking. “But a few are let live, to breed from. The moth comes out through the end, and the thread is broken in a thousand places. It is of no use to a weaver. It is only good for stuffing. My mother always said that it was the warmest there is.”`,
          `She has her hand on the latch, and it has been there for a while.\n\n“They come out today,” she says. “On this day I have sent somebody else for three thousand years. There was a girl last year who said that they were sweet.”\n\nBehind the door there’s a very small whirring, like a fan being shaken out in another room. It stops, and starts, and stops.\n\n“They have wings,” says the Empress. “They are white all over. We have fed them and housed them and bred them, for the thread, for so long that there is not one that can fly. No one has told them so. They stand on the tray, and they...” Her shoulders move, under the robe. “I was twenty,” she says. “I had just had the white put on me. I could not stay in the room.”`,
        ],
        ask: `*Her knuckles have gone the same colour as the frost.* “It is a matter of a few baskets. I could perfectly well send a maid.” *She doesn’t let go of the latch.*`,
        answers: [
          {
            label: "“I’ll go in and tell you what I see.”",
            tone: "neutral",
            reply: `*You go in. You leave the door on the jar.*\n\n“They’re small,” *you tell her.* “There’s one on the edge, washing its face. There are two fighting. No. They’re not fighting.”\n\n“No,” *agrees the Empress from outside. A pause.* “What is the first one doing?”\n\n“It’s walking up my sleeve. It’s got enormous eyebrows.”\n\n“They are feelers,” *says Hua Qing, exasperated, much nearer.* “Do hold your arm level, villain, you will have it off.” *And she’s in the room, with her hand held out beneath your elbow.*`,
          },
          {
            label: "Hold out your sleeve for her to take.",
            tone: "righteous",
            reply: `*She looks at it. She takes hold of the cuff, that same frayed place, between finger and thumb. You open the door.*\n\n*It’s warm in there, and it smells of leaves. The trays go up to the roof. And they’re everywhere, hundreds of them, white as salt, creeping over the straw with their wings going and their fat soft bodies staying exactly where they are.*\n\n*She has shut her eyes. You feel it all the way down your sleeve. You wait. After a time she opens one, and then the other one.* “Oh,” *she says.* “I had remembered them as larger.”`,
          },
          {
            label: "“Three thousand years is long enough. Lift it.”",
            tone: "demon",
            reply: `*Nobody else alive could say it to her. She turns her head, and you get the full weight of the look, the one that empties halls.*\n\n“You are extremely sure of yourself,” *says the Empress.*\n\n“It’s a moth.”\n\n*There’s a silence.*\n\n“It is a *moth*,” *she repeats, in quite a different tone. She draws herself up, and lifts the latch, and goes in as she went up the stair on the day that they crowned her, with her neck perfectly straight. She has hold of your thumb.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "dreamshade", effort: 2, use: "Moths like the lamps turned low" },
        { kind: "resource", key: "salamander_skin", effort: 2, use: "A warm floor beneath the trays" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "Twigs, for them to climb" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "huaqing_u5a",
          line: `This one has been on my hand since breakfast. It has no mouth, villain. Did you know that? They come out with none. They have nine days, and not one meal. I used to think that it was the cruellest thing I had ever heard. *She raises her finger, with great caution, to the light.* It does not seem to be hungry.`,
          replies: [
            { say: "What’s it doing with its nine days?", back: `Walking up me. When it gets to the shoulder I put it back at the wrist, and it sets off again. It does not seem to feel that it has been *thwarted*. I have had ambassadors who could have learned from it. I have signed the whole of the salt with the other hand.` },
            { say: "Its wings are going again.", back: `So they are. *She watches the white blur of them.* I could never look at that. I took it for trying. *A long pause, with the small whirr going on in it.* The girl who minds them says that it is how they keep warm. She was surprised that I had to ask.` },
          ],
        },
        {
          id: "huaqing_u5b",
          line: `The dumplings behind the ninth pillar have been going. I leave one each night, on a saucer. This morning the saucer was washed, and there was something in it. A button. It is a bone one, with a chip. I have been paid, villain. I do not know when I have been so careful of a thing.`,
          replies: [
            { say: "She pays her debts, then.", back: `To the crumb. It runs in families. *She has the button on a thread round her neck, under nine layers of state.* I thought that I might leave something larger. And then I thought that she would have to find something larger to pay me with, and I left another dumpling.` },
            { say: "You still have her patch.", back: `I still have her patch. *She doesn’t defend herself.* It is Thursday tomorrow, and I shall go down, and be told whatever there is to be told. I did not say that I was brave. I said that I was going.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Drawing the Floss",
        start: `You take that side, and I this. One slips it over the fingers, and draws, and the other gives way; and then the reverse. It is done in time. My mother sang. I will count, if you prefer it.`,
        mid: [
          `Draw... and give. As if it were breathing between us.`,
          `Thinner. You should be able to see my face through it.`,
          `*She’s humming. She has got as far as the third line.*`,
          `Do not pull, villain. It will come if it is let.`,
        ],
        splendid: `*It lies between your four hands, wide as a bed, and it weighs about as much as a remark.* There. One could put a winter on the other side of that. And we never once lost the beat.`,
        fair: `It is thicker on your side, and it has a hole on mine. If I lay the one across the other, it will be a very fair sort of cloud.`,
        poor: `We have made a rope. *She turns it over. A moth has settled at one end, and appears to be satisfied.* It is an extraordinarily warm rope. We shall tease it out again. There are nine days.`,
      },
      close: {
        place: { art: "realmplaces/immortal_citadel_verdict_stair", name: "The lower landing, Thursday" },
        pages: [
          `On Thursday the Empress of the Upper Heavens goes down four thousand steps on foot in a robe that’s through at the elbow. She has you beside her, and the quilt over her arm, and a tag.\n\nThere’s an old woman on the lower landing. She isn’t sweeping. She’s sitting very upright on the step, with her broom across her lap and her good apron on; and next to her there’s a child of about eight, who has been washed, and is crying without any noise. Everyone calls her Speck.\n\nGranny Du gets up. It takes her some time. It’s plain that she has been getting ready to say something since before it was light.`,
          `“I’ve come to give in my broom, Majesty,” says Granny Du.\n\nHua Qing had her mouth open to speak. She closes it.\n\n“We had one ready for you,” says the old woman. “For the quilt. We’ve had it ready, always. My gran had it from hers. When the Empress starts asking, that’s what we were told, you take ours up, it’s *owed*. And every one of us sews a bit on so it’ll be good. And I’ve sat here all this winter and heard you were at the doors. You did the bell-man. You did the pears.” Her chin’s shaking. “And I couldn’t come up. The child had it. She only took it to see whether it was time yet. She’s lost it. Forty of us had it safe, and she’s *lost* it.”`,
          `The Empress puts her hand in her left sleeve.\n\nShe holds it out on her palm, the brown patch, forty layers thick. Speck stops crying, as if a door had been shut on it, and then starts again, aloud.\n\n“I have had it since the autumn,” says Hua Qing. “I am a thief. I beg your pardon, both of you.” And then, “Who told you that it was owed?”\n\n“Him that asked,” says Granny Du. “The clerk, with the bag. My however-many-greats said he’d have to ask his wife, and she said, of course, you lump. So they had it ready for the Thursday. Only he’d come by on the Wednesday to say not this week.” She gives the rest of it like a lesson got by heart. “‘*Tell your wife another Thursday,*’ he says. ‘*She isn’t cross. She’s only frightened.*’”`,
          `No one says anything. There’s wind in the stair, and a long way up somebody’s bell.\n\n“That’s always gone with it,” says Granny Du. “You’re to say that, when you hand it down. So’s nobody would think hard of you.”\n\nHua Qing sits down on the step. She does it all at once, as though something had been holding her up by the collar and let go. A thousand years. Forty lots of sweepers, one after another, had bowed when she passed, and known.\n\n“He knew,” she says. “He knew what it was.” And then, “You came down here every Thursday?”\n\n“One of us,” says Granny Du. “It’s no trouble. We’re here anyhow.”`,
        ],
        ask: `*Speck has crept up on the other side. She’s got a finger on the patch, and she isn’t quite looking at the Empress.* “Does it go on now?” *she says.*`,
        answers: [
          {
            label: "“You sew it on. You carried it up.”",
            tone: "righteous",
            reply: `*They do it there, on the lower landing, with people going round them. Speck has the needle. She sews as she sweeps, fast, with her tongue out. The Empress of the Upper Heavens holds the edges together.*\n\n“You’re pulling it,” *says Speck.*\n\n“I beg your pardon.”\n\n“S’all right.” *It takes forty stitches, one for each; that was Granny Du’s idea. At the last one there isn’t any thread left to tie, and the four of you look at one another, and Hua Qing pulls out a long black hair.*`,
          },
          {
            label: "“In the very middle, where it’ll be warmest.”",
            tone: "neutral",
            reply: `*It means unpicking the porter, and moving the wet-nurse. Nobody minds. Granny Du says where, and Speck holds the pins in her mouth, and the thing’s laid out over nine steps of the Verdict Stair with people walking carefully round the edge.*\n\n“It stands up,” *says Hua Qing, when it’s done. It does. It’s so much thicker than the rest that you could find it in the dark, like a stone in a stream.*\n\n“That’s so you’ll know where we are,” *says Granny Du.*`,
          },
          {
            label: "“Not until you’ve added yours, Granny.”",
            tone: "demon",
            reply: `*There’s an outraged silence. Then Granny Du lets out a cackle that sends up the pigeons for half a mile.*\n\n“She’s never done hers!” *shrieks Speck.* “She said there wasn’t any rush!”\n\n“I was waiting for a nice bit,” *says Granny Du with dignity. She looks down at herself. She takes the scissors from the Empress, and cuts a square clean out of the front of her good apron. And after that Speck must do one, and she’s only got the one shirt, and it comes out of the tail.* “Forty-two,” *says Hua Qing, counting with her thumb.*`,
          },
        ],
      },
    },
    {
      title: "Two Hours",
      open: {
        place: { art: "realmhall/immortal_citadel_hall", name: "The Cloud Hall, the night before" },
        pages: [
          `The embassy from the Southern Clouds has taken three hundred years to arrange. The last one left in the middle of the anthem because a page had sneezed. There are to be forty drums and a hundred singers. The floor’s been polished by every sweeper on the stair, all day and into the night, until it holds the lamps upside down.\n\nThe treaty’s in a gold box. It is about rain, chiefly.\n\nAnd the Empress is under the seventh pillar on a cushion, in her stockinged feet, with ninety-nine squares in her lap. There is a border still to do. She ought to be asleep. So ought you.`,
          {
            by: "5c",
            say: [
              `“You see what she has done,” says Hua Qing. She’s got her thumb on the brown patch. Speck’s stitches march round it like a troop of ants, dead straight, and the last one is tied off in black hair. “Eight years old. I have asked her to look at my hems.”\n\nShe folds it back and forth. Every square’s got somebody in it. The sweepers go past with their mops, and now and then one of them slows down, and finds a piece he knows, and nods to it.`,
              `“One can find it with one’s eyes shut,” says Hua Qing. She does so. Her hand goes over the ticking and the bib and the bell-ringer’s cap, and comes to rest on the thick place in the middle. “I did it last night in the dark. It is like knowing where the door is.”\n\nShe folds it back and forth. Every square’s got somebody in it. The sweepers go past with their mops, and now and then one of them slows down, and finds a piece he knows, and nods to it.`,
              `“I asked Speck why hers was from the tail,” says Hua Qing. She has her thumb on the brown patch, forty-two deep. “She said, ‘So nobody’d see.’ I told her that it was the best place for most things.”\n\nShe folds it back and forth. Every square’s got somebody in it. The sweepers go past with their mops, and now and then one of them slows down, and finds a piece he knows, and nods to it.`,
            ],
          },
          `“It wants one more,” she says. “A hundred. I know what the last is, and I have not asked for it yet.” She doesn’t say anything further about that. She’s very busy, suddenly, with a knot. “In the meantime it is so nearly finished, villain, and I cannot tell what I am to *do* with it. I could sleep beneath it. I thought that that was what I wanted.”\n\nShe smooths the ninety-nine households over her knees.\n\n“They have all been so kind to me about the elbow,” says the Empress. “It does not seem to be *for* me.”`,
        ],
        ask: `*Down the hall the last of the sweepers are going out. The lamps are being lowered. She threads a needle, first time, without looking.* “Who is it for, do you think?”`,
        answers: [
          {
            label: "“Whoever’s cold when it’s done.”",
            tone: "righteous",
            reply: `“That is not a name.”\n\n“No.”\n\n*She sews for a bit.* “My mother’s had a name upon it,” *she says.* “And then it went to me, and then to a cousin. And by the end I believe that there were hens under it.” *Her mouth’s beginning to go.* “She was very cross. And she went out twice that night, in the snow, to see that they were covered.”\n\n*She gives you the other end of the border.* “Come. You start from there. I want to see you at the corner before the lamps go.”`,
          },
          {
            label: "“You’ll know. You knew the porter’s knee.”",
            tone: "neutral",
            reply: `*She turns that over, looking for the flattery in it. There isn’t any, and she puts it away somewhere.*\n\n“I knew it by the weave,” *she says.* “I should hope to be able to tell a cold person without unpicking him.” *She pushes over the basket of thread to you with her foot. It’s an ice-cold foot; you can feel it through two layers.* “Take the far edge, villain. We will meet at that corner. If you are there first, I shall have you investigated.”`,
          },
          {
            label: "“It’s for you. You’re allowed one thing.”",
            tone: "demon",
            reply: `“I have ten thousand robes and a sky.”\n\n“One *warm* thing.”\n\n*She has a reply ready. You watch her get as far as opening her mouth for it. Instead she looks down, and pulls a corner over her stockinged feet, and sits there, trying it.*\n\n“You are a very persistent man,” *she says after some time. She leaves it where it is.* “I shall consider the application. In the meantime there is a border. You will start from that end; and, villain, no galloping.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "nether_silver", effort: 2, use: "Thread for a border in moonlight" },
        { kind: "resource", key: "gloom_moth_wing", effort: 2, use: "Its dust will hush the lamps" },
        { kind: "scroll", key: "nightVeilTalisman", qty: 1, use: "So that the draughts lose their way" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "huaqing_u6a",
          line: `I have read the treaty. It is a good one, and it is nine hundred lines long, and every one of them has been fought over. There is a clause that settles which of us shall sneeze first. I should like to have met whoever it was that sneezed. He put off the rain for three hundred years.`,
          replies: [
            { say: "What happened to him?", back: `I had to look. ‘Page, aged nine. Dismissed.’ It is in my own hand. *She presses her lips together.* He went home, it says. I hope that there was soup. I hope that they thought it was funny. I expect that nobody told him he was allowed to laugh at it.` },
            { say: "What if somebody sneezes tomorrow?", back: `Then the drums are to strike up at once, to cover it. That is why there are forty. *She considers this, with the needle in the air.* I had been told that they were a mark of esteem. How many of my ceremonies do you suppose are to cover a sneeze?` },
          ],
        },
        {
          id: "huaqing_u6b",
          line: `Speck has swept this floor twice today. She did the whole of the dais on her knees, because I had said that it was slippery. I told her to go home. She said that she was only going to do the corners. I know that voice, villain. I have used it to my physicians.`,
          replies: [
            { say: "I’ll walk her down the stair.", back: `She will tell you that she is not tired. She told me so with her eyes shut. *She’s looking about, behind the pillars, one after another.* Now where has she put herself? The broom is there. I expect that her grandmother came by for her.` },
            { say: "She’s taken to you.", back: `She corrects my stitches. She has given me another button. *She draws the thread through, and it goes where she meant it to.* I asked her what she would like to be. She said, ‘In charge of the ladders.’ I have never heard a clearer statement of policy.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "Two Needles, One Border",
        start: `You from the north corner, and I from the south. There is to be no talking, and no interference with the opposing thread. When I say so. I have not said so. *Villain.*`,
        mid: [
          `That was not a stitch. That was a stride.`,
          `I am ahead. I have no need to look. I looked.`,
          `Elbow! Mind your elbow!`,
          `Ha! *That’s* the bell-ringer’s side. I am past him.`,
        ],
        splendid: `*The needles touch at the corner, tip to tip, with a tick.* The same instant! I will not have it said that I let you. Give me that thread, and we will tie the two of them together.`,
        fair: `I was there first, by a finger’s breadth. *She’s breathless, and has a hairpin hanging down her back.* You may contest it. The matter would come before me.`,
        poor: `You have sewn yourself in. No, hold still, you are part of the hem. *She’s shaking too much to manage the scissors.* A hundred and one! We could simply leave you there. I should have to explain you to the ambassador.`,
      },
      close: {
        pages: [
          `The doors open at the third hour. Forty drummers raise their sticks. The Ambassador of the Southern Clouds comes in with sixty lords behind him, all of them in silver, and starts up the hall. He has a face like a shut gate. The Empress is on the Cloud Throne, in white, with the crown on and every hair in place.\n\nAnd she’s not looking at him. She’s looking at the bottom step.\n\nThere’s a broom lying on it. Speck must have sat down there just for a minute, to do the corner. She’s curled round the foot of the throne with her cheek on the jade and her bare feet tucked up. She’s so grey with dust that everyone had taken her for a shadow. She is fast asleep.`,
          `A guard starts forward. The choirmaster has seen, and gone white, and his arm’s already coming down for the drums, to cover it.\n\nThe Empress lifts one finger.\n\nThe sticks stop in the air. The banners hang. In that enormous quiet you can hear the child breathing through her mouth. Hua Qing gets up. She takes the crown off, because it chimes, and puts it on the seat behind her. She comes down the nine steps in her stockings, with something over her arm. And she kneels on the floor of her own hall, before sixty lords, and tucks ninety-nine households round a sweeper; and she does the feet last, and folds it under, as someone must once have done for her.\n\nThen she turns round, and she puts the finger to her lips.`,
          `It lasts for two hours.\n\nThe Ambassador looks at the child. He looks for so long that his secretary shuts his eyes. Then he sits down on the step and takes off his boots. The treaty of the Southern Clouds is read aloud, all nine hundred lines, in whispers. There’s a disagreement at line forty about hail, and it’s conducted with the eyebrows. Lü goes to and fro with the ink, in his socks, and he slips once, and goes gliding by the whole embassy with an expression of the deepest gravity, and is caught by Minister Cui.\n\nThe hundred singers sit along the wall with their shoes in their laps. Nobody’s told them to. You’ve heard that hall silent before, and it was like the inside of a stone. This is more like a house, with somebody asleep upstairs.`,
        ],
        ask: `*The seals go down like snowflakes. The Ambassador leans across to you, his silver beard almost in your ear.* “Forgive me,” *he breathes.* “We had not been briefed. Is it customary?”`,
        answers: [
          {
            label: "“It’s the first time.”",
            tone: "righteous",
            reply: `*He nods slowly. He takes that in. He looks along the row of his own lords, sixty of them, in their stockings, with their hands folded, gazing at a patchwork quilt going up and down.*\n\n“I have six,” *he whispers.* “Grandchildren. I have been away for a year and a half, over the wording.” *He gets out a handkerchief, and does something with it that he takes care to do without a sound.* “We should like it to be customary,” *says the Ambassador.* “Would you put that in?” *It’s line nine hundred and one.*`,
          },
          {
            label: "“Of course. Didn’t they warn you?”",
            tone: "demon",
            reply: `*A look of horror goes over the shut-gate face. He turns, and has a whispered word with his secretary. The secretary has a whispered word with the lords. After some confusion, a stout duke in the third row takes off his cloak, all silver thread, tiptoes the length of the hall with it, and lays it, with extreme care, over the child’s feet.*\n\n*He tiptoes back. He looks at the Empress to see if he’s done it right.*\n\n*She inclines her head. Her eyes meet yours over the top of his, and she has to turn away, quickly, and look at the clouds.*`,
          },
          {
            label: "“Ask her, when she wakes up.”",
            tone: "neutral",
            reply: `*He does. It’s past noon when Speck sits up. She sees sixty lords. She sees the quilt, and whose knee she’s got her head against. She thinks fast.*\n\n“I was doing the corners,” *she says.*\n\n“And they are excellent corners,” *says the Ambassador of the Southern Clouds, in a voice that’s cracked with whispering. He goes down on one knee, with a noise of old joints.* “Tell me, madam. Does everybody sleep as well as that, in this house?”\n\n*Speck looks up at the Empress.* “She doesn’t,” *says Speck.*`,
          },
        ],
      },
    },
  ],
  evening: {
    title: "The Hundredth",
    place: { art: "realmplaces/immortal_citadel_cloud_garden", name: "Her terrace, above the cloud garden" },
    pages: [
      {
        by: "6c",
        say: [
          `The embassy went home by water, with a clause about naps in it. The thaw has come and gone back on its word. There’s one lamp lit on her terrace and a small stove, and you are asked to come at the hour of the dog, alone. It’s Thursday. It would be.\n\n“The Ambassador has written,” says the Empress. “His six have asked for a quilt. He wants to know whether he may *buy* the pieces. I have sent him three pages.” She pours you some tea. It’s terrible. The set’s chipped, and you’ve never seen her use it with company till now, and she watches until you’ve drunk it.`,
          `The embassy went home by water, still on tiptoe. The thaw has come and gone back on its word. There’s one lamp lit on her terrace and a small stove, and you are asked to come at the hour of the dog, alone. It’s Thursday. It would be.\n\n“The stout duke has written,” says the Empress. “He wishes to know what he ought to bring, next time, for the child’s feet. I have had to tell him that you are a liar.” She pours you some tea. It’s terrible. The set’s chipped, and you’ve never seen her use it with company till now, and she watches until you’ve drunk it.`,
          `The embassy went home by water. The thaw has come and gone back on its word. There’s one lamp lit on her terrace and a small stove, and you are asked to come at the hour of the dog, alone. It’s Thursday. It would be.\n\n“‘She doesn’t,’” says the Empress. “Before sixty lords. I have since been sent nine kinds of pillow, and a poem.” She pours you some tea. It’s terrible. The set’s chipped, and you’ve never seen her use it with company till now, and she watches until you’ve drunk it.`,
        ],
      },
      {
        by: "4o",
        say: [
          `The quilt’s spread over the low table, over your knees and hers. It came back from the wash this morning, and Speck’s had it since, and one or two others; it’s by way of being in circulation. She goes over it for you with her palm. The porter. The bib. *Laughs like a door.* The eleven of his are scattered in among the rest, and she’s sewn the lid’s two words along the hem, in red. *For somebody.*\n\nIn the bottom corner, on your side, there’s a hole. It’s a hand’s breadth across, and the border goes round it neatly. You can see the stove through it.`,
          `The quilt’s spread over the low table, over your knees and hers. It came back from the wash this morning, and Speck’s had it since, and one or two others; it’s by way of being in circulation. “Shut your eyes,” says Hua Qing. She takes your hand and puts it down on one square after another, and makes you tell her which. You get the ticking. You get the bib. You take the guard who didn’t want to for the bell-ringer, and she’s delighted.\n\nThen she puts your hand down on nothing. There’s a hole, in the bottom corner, a hand’s breadth across, and the border goes round it neatly.`,
          `The quilt’s spread over the low table, over your knees and hers. It came back from the wash this morning, and Speck’s had it since, and one or two others; it’s by way of being in circulation. She goes over it for you with her palm. The porter. The bib. The eleven that you carried up out of the dark with her are scattered in among the rest, as bright as any. “They were only *kept*,” she says. “You were quite right. I was extremely annoyed.”\n\nIn the bottom corner, on your side, there’s a hole. It’s a hand’s breadth across, and the border goes round it neatly. You can see the stove through it.`,
        ],
      },
      `“My mother told me the rule for it,” she says. “Ninety-nine from the doors. And one from the maker’s own house, or else it does not know where home is.” She has put her hands in her sleeves. They come out again. “I had ten thousand robes to choose from. I cut a piece out of every one that I liked, and I laid it there, and it looked like something that had been *issued*.”\n\nSnow has begun to come down past the lamp. She doesn’t seem to notice it.\n\n“I have knocked at eighty-seven doors since the autumn. I have been given a kitten. I was called a skinflint. I am no longer afraid of doors,” says Hua Qing. “I have walked past yours, villain, on nine evenings, with a basket.”`,
      `She gets up. She walks to the end of the terrace, and turns round, and comes back; and you see that she is doing it properly, as you taught her to, from the beginning. There’s snow on her hair. She stops in front of you with her two hands hanging empty at her sides.\n\n“Good evening,” says the Empress of the Upper Heavens. “I am making a quilt. I wondered whether I might ask you for a piece of something that you have worn.” It’s nearly steady. “You may say no. I should like you to know that I know it. I should thank you, and I should come and sit down again, and we would talk about the grain.”\n\nHer eyes go to the frayed place on your cuff. She looks away from it at once, so as not to seem to be asking for the cloth.`,
    ],
    ask: `*She waits. She hasn’t put her head on one side. A flake comes down on her eyelashes, and stays there, and she doesn’t lift a finger to stop the snow.*`,
    answers: [
      {
        label: "Hold out the cuff, and the scissors.",
        tone: "righteous",
        reply: `*She has to try twice. It’s a good tough cuff. Then it’s in her palm, a frayed dark scrap with the shape of your wrist in it, and she holds it against her mouth for a moment, as if she were only looking for the end of the thread.*\n\n*She sews it in while you hold the lamp. It’s the straightest seam that she’s ever done. She ties it, and bites it, and sits, with her shoulder along the length of yours, waiting to see what’ll happen.*\n\n“{name},” *she says after a while, as she might report a comet.* “My *feet*.”`,
      },
      {
        label: "“No. Not that one. This one.”",
        tone: "demon",
        reply: `*You see her take the ‘no’. She takes it beautifully. She’s got as far as* “Of course, thank...” *when she sees what you’re doing. You’ve undone your collar. It’s from the inside, over the heart, where the lining has gone thin as paper.*\n\n“That is the best part of it,” *says Hua Qing.*\n\n“That’s why.”\n\n*She can’t see to thread the needle. You do it for her, first time. When it’s in, she lays her palm over it, flat, and leaves it there.* “You did that on purpose,” *she says.* “You let me hear it first.” *And she laughs, with the snow all over her, and pulls the whole hundred households up round the two of you, as far as your ears.*`,
      },
      {
        label: "“If I can ask one of you.”",
        tone: "neutral",
        reply: `“Of me?” *Nobody has put it to her before. She looks down at the grey robe, four months old, through at both elbows.* “I have grown fond of this,” *she says doubtfully.*\n\n“You can say no.”\n\n“I know that I can.” *She thinks. She truly does think about it, and you wait, and the stove ticks.* “Yes,” *says Hua Qing.* “I find that it is yes.”\n\n*You cut one each. Yours goes in the corner. Hers goes on to your cuff, over the hole, in stitches like the track of something small that has stopped being chased. It takes her till midnight. Her feet have found yours beneath the quilt. They’re warm.*`,
      },
    ],
  },
  thing: {
    name: "The Hundred-Door Quilt",
    glyph: "衾",
    look: [
      `A quilt of a hundred households, each square asked for at a door. No two are alike, and nothing about it is straight. It is filled with the floss that moths leave behind when they are let go.`,
      {
        by: "5c",
        say: [
          `A patch as thick as bread, sewn on by a sweeper of eight and tied off with one of the Empress’s hairs.`,
          `In the very middle, a patch as thick as bread. You can find it in the dark.`,
          `A patch as thick as bread, forty-two deep. The last two are an apron and a shirt-tail.`,
        ],
      },
      {
        by: "4o",
        say: [
          `Eleven of the squares are a thousand years old. Along the hem, in red: ‘For somebody.’`,
          `Eleven of the squares are a thousand years old. She knows each of them with her eyes shut.`,
          `Eleven of the squares are a thousand years old, and have been out in the sun.`,
        ],
      },
      {
        by: "eve",
        say: [
          `The hundredth is a frayed black cuff, in the bottom corner, by the feet.`,
          `The hundredth is a scrap of lining, worn thin over somebody’s heart.`,
          `The hundredth is a frayed black cuff. The Sovereign’s sleeve has a grey patch, sewn very badly.`,
        ],
      },
    ],
    lifts: ["hunting", "foraging"],
    art: `A single object, cut out on a plain ground: a thick hand-made patchwork quilt, folded loosely so that many of its squares show, no two alike: striped ticking, a square of worn porter’s leather, faded yellow apron cloth, blue hill cotton, a baby’s bib, a lamplighter’s brown wool, a frayed black cuff in the bottom corner. One brown patch in the middle visibly much thicker than all the rest. Crooked, uneven stitches in red thread; a narrow border in dull silver thread. A little white silk floss escaping at one seam, and one small plump white silk moth resting on the fold. A bone thimble and a threaded needle beside it. Painterly xianxia style, soft warm lamplight on pale jade white, no people, no text.`,
  },
  ends: [
    `Empress Hua Qing made a quilt from the clothes of a hundred households, asking for each piece herself. The Sovereign gave the last, from his cuff, when he was asked. It has been lent to whoever was cold. It is always returned.`,
    `Empress Hua Qing made a quilt from the clothes of a hundred households, asking for each piece herself. The Sovereign, asked for the last, said no, and then gave her a better. She has been heard to laugh at it in council.`,
    `Empress Hua Qing made a quilt from the clothes of a hundred households, asking for each piece herself. For the last she and the Sovereign asked one another. He wore her patch on his cuff at the spring audience, and would not have it unpicked.`,
  ],
  later: [
    {
      who: "huaqing",
      talk: {
        id: "huaqing_ul_lent",
        line: `The quilt is out. It has gone to a bell-founder’s wife, on her third day of a fever. Before that it was on a goat. There is a waiting list, villain, and I am ninth. I looked to see whether there was a provision for empresses. There is not. Speck drew it up.`,
        replies: [
          { say: "You could ask to be moved up.", back: `I could ask. *She moves a piece, and does not look at what she’s done with it.* She would say no. She has a great gift for it. I lie awake on a cold night, and I think about who has got it, and I find that my feet are really not so bad.` },
          { say: "A goat?", back: `She had twins, on the lower landing, in the sleet. I was sent for. I held a lamp. There is hair on the porter’s square that will never come out, and I have told the laundry that if it does, I shall want to know the reason.` },
        ],
      },
    },
    {
      who: "huaqing",
      talk: {
        id: "huaqing_ul_moths",
        line: `One of the moths got off the tray. I was there. It walked to the edge, as they do, and its wings were going, as they do, and it went over. It did not fall, villain. I do not say that it flew. I say that it arrived at the floor *later than it ought*.`,
        replies: [
          { say: "How much later?", back: `I counted two. *She’s holding up her fingers to show you, and has forgotten that there’s a castle in them.* I have told no one. The girl would say that there was a draught. There was. I had opened the window. I open it every year now, on that day, in case.` },
          { say: "What did you do?", back: `I put it back upon the tray. It walked to the edge. *Something is being very firmly kept out of her voice.* We did it seven times. I had the envoy from the Reed Courts in the next room, and I sent to tell him that I was detained by a question of principle.` },
        ],
      },
    },
    {
      who: "huaqing",
      talk: {
        id: "huaqing_ul_jacket",
        line: `Widow Han came up to see me. All four hundred steps, with her bad hip. She put a parcel on my desk. It was the inside of the left cuff. ‘I’ve been thinking about it,’ she said. ‘He’d have liked to be asked twice.’ But I had not asked her twice. I was most careful not to.`,
        replies: [
          { say: "The quilt’s finished, though.", back: `I told her so. She said that she had eyes, and that there was a thin place by the porter. *She presses a thumb to the corner of one eye, briskly.* So we unpicked him, and put Ho in behind. You cannot see it. One has to know. It is a hundred and one.` },
          { say: "What did you say to her?", back: `I said, ‘Thank you.’ And then I said that her pears had been better last week. She told me that I had a nerve. We sat there, two old widows, and went on in that way until it was dark. Lü did not know how to announce the grain.` },
        ],
      },
    },
    {
      who: "shenyi",
      talk: {
        id: "shenyi_ul_quilt",
        line: `Her Majesty came to this one’s door and asked for a piece of something worn. This one brought out her first practice tunic, from when she was twelve. It has blood on the sleeve. She held it for so long that this one thought she’d offended.`,
        replies: [
          { say: "Which part did she take?", back: `The sleeve. *She smooths a sleeve of her own, as if it might be asked for next.* She said, ‘I ought to have stopped them making you go on.’ And this one said that it had been a very good lesson. And she said, ‘No, Shen Yi, it was not.’ We had tea.` },
          { say: "Could you have refused?", back: `This one enquired. She was told yes. *Her back’s perfectly straight, and her eyes are rather bright.* She had never been asked before if she could spare a thing. She found that she could, and it felt quite different from being brave.` },
        ],
      },
    },
    {
      who: "xuanji",
      talk: {
        id: "xuanji_ul_quilt",
        line: `I taught Hua Qing a blind hem, young man. It took a fortnight of letters. She sent me a sample each time, pinned to a page of the state gazette, and I sent it back with the bad bits ringed in plum juice. There were a great many plums that fortnight.`,
        replies: [
          { say: "Is she any better?", back: `Mm. Dreadful. She sews as she rules, one stitch at a time and every one of them a decision. *She refills your cup before you’ve noticed it was empty.* But she’s stopped pulling. I felt it in the last one. It lay down on the table like a cat.` },
          { say: "Did she ask you for a piece?", back: `An apron string. I’d had it a century. I said she could have it, if she’d stay to supper for it. Not a word for three days. Then my own letter came back, with the grammar corrected, and at the bottom a time.` },
        ],
      },
    },
    {
      who: "yemo",
      talk: {
        id: "yemo_ul_quilt",
        line: `Hua Qing came to my gate with a *basket*, villain. My guards thought that it was a siege. She stood there in a robe with holes in it and asked me, nicely, for a bit of something old. I said that I’d nothing old. I’ve nothing over a season. And she just waited.`,
        replies: [
          { say: "What did you give her?", back: `*She’s inspecting her nails, all ten of them.* There may have been a blanket. From before. It may have been about so big. I told her that it was the dog’s. She said, ‘What was the dog’s name?’ and I said mine, before I’d thought. She never blinked. I hate her.` },
          { say: "You’ve seen it finished?", back: `I went and found my bit. It’s between a goat-woman and somebody’s trousers. I sat on the floor with my hand on it, and one of her sweepers told me that I was blocking the way. *Outrage and joy are fighting it out in her face.* Me! ‘Shift up, love.’` },
        ],
      },
    },
  ],
};
