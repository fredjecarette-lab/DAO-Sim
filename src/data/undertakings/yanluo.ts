// Yan Luo's undertaking: a swing for the village, built by a man who only knows one thing with a beam. Kept from his own files:
// the headsman's yard nobody would let him leave, the ledgers, the whetstone, the laugh like a cellar door, the clerks. He is a
// sworn brother.
import type { Undertaking } from "./types";

const ROOM = { art: "halls/shadow_hall_3", name: "His room by the Shadow Hall" };
const GREEN = { art: "halls/grand_gate_3", name: "The village green, below the Gate" };
const NIGHT = { art: "cities/willow_ferry", name: "The green, after dark" };

export const UNDERTAKING_YANLUO: Undertaking = {
  id: "yanluo",
  title: "The Matter of the Swing",
  hook: "Somebody aged seven has petitioned the headsman, and he has found for her",
  place: ROOM,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Things with a Beam",
      open: {
        pages: [
          `Yan Luo has brought a case to breakfast. It’s in a folder. He squares the folder with the edge of the table, and waits until you have finished your egg, since he has views on hearing evidence with the mouth full.\n\n“A petition,” he says. “It was in my box on Monday. I found for the petitioner at once. The merits are beyond dispute.” He turns it round for you. It’s in charcoal, on the wrapper of a fish. TO THE HEADMAN, it says. THE UPPER VILLAGE HAS A SWING AND WE DONT. THIS IS NOT JUSTISS. And beneath that, MAGPIE (7).`,
          `“It is not,” says Yan Luo. “I have sealed it. I have undertaken to supply one before the end of the month. There is a single difficulty.” He glances at the door, and lowers his voice. “What is it for?”\n\nYou explain it. One sits down, and goes out, and comes back. “And at the end?” At the end one gets off. “Where?” Where one got on. He’s writing this down. “Then nothing has been decided,” he says. No. He looks at what he has written for some time. “And they are said to ask for it again,” he says.`,
          `He puts the brush away. “I have seen one, brother. From a wall. My father’s yard overlooked the knacker’s, and the knacker had a bit of grass. I was six. I called down to them, and asked what o’clock it was quiet.” The folder has moved by a hair, and he straightens it. “I went over after dark. They had taken it in, board and ropes. They had seen me looking.”\n\nHe says this as he might say that it had rained. “They were within their rights. So. I have never been on a swing. I have, however, built a good many things with a beam.”`,
        ],
        ask: "“It will bear the weight,” says Yan Luo. “In my line that was never in question. What else does a child require?”",
        answers: [
          { label: "“Colour. Children like red.”", tone: "neutral", reply: `“Red,” he says. A shadow crosses his face; he knows red as other men know their own street. But he takes your word for it. He writes, *Red. All of it?* and you say, being in a generous mood, that you can’t have too much. Later on you’ll remember saying that.` },
          { label: "“Soft ropes. They’ve small hands.”", tone: "righteous", reply: `“Padded,” says Yan Luo at once. “Yes. My father always padded the rope for the old men. It was not in the regulations.” He is pleased. It’s the first point in the whole matter on which he has been able to draw upon experience. You think of asking him not to mention that part to Magpie, and then you see that he’s already making a note of it.` },
          { label: "“A headsman who smiles at them.”", tone: "demon", reply: `He considers the request upon its merits. Then he tries it. The maid, who has just come in for the plates, puts the plates down on the floor and goes out again backwards.\n\n“I shall have it painted red instead,” says Yan Luo. “I understand that that is cheerful.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "mangrove_wood", effort: 1, use: "two posts and a beam" },
        { kind: "resource", key: "flame_lily", effort: 1, use: "red paint, a great deal of it" },
        { kind: "resource", key: "fog_hare_fur", effort: 1, use: "padding for the ropes" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "yanluo_u1a",
          line: `I consulted my clerks on the subject of swings. All twelve had an opinion. Clerk Fu states that it’s best done standing up. Clerk Lan states that Clerk Fu once knocked out both of her front teeth. The hearing took the whole morning.`,
          replies: [
            { say: "And what did you find?", back: `For Clerk Lan, with costs. But she wept with laughing as she gave her evidence, and he fetched her a chair. I have been in the law for three hundred years, brother, and I could not have told you who was the injured party.` },
            { say: "Did you ever ask your father?", back: `For a swing? No. He would have built it. *He looks along the shaft of an arrow.* He would have built it that same night, and sat and waited with me for somebody to come. I did not want him to see that.` },
          ],
        },
        {
          id: "yanluo_u1b",
          line: `This beam will carry nine hundredweight. I asked the petitioner’s age, and allowed for growth. I then allowed for a brother, a dog, and an attempt on the part of the whole upper village to sit on it at once out of spite.`,
          replies: [
            { say: "That’s a well-built swing.", back: `It is a well-built everything. You could hold a coronation from it. *He paces out the footings, with his hands behind him.* One does not wish for a second visit. That is the whole of my father’s teaching.` },
            { say: "She only weighs three stone.", back: `At present. I have known people come back forty years after a matter was closed. *He taps the wood with one knuckle and listens.* Let her find it standing.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Raising the beam",
        start: `Two posts, five feet down. One beam. I have done this in forty-three provinces, and never once by daylight. Kindly pass me the plumb line, and don’t whistle.`,
        mid: [`Plumb. A thing should be upright, whatever is asked of it.`, `People are looking. I have nodded to them. They have gone in.`, `No steps. She does not require steps. I had to stop my hand.`, `More red on that side.`],
        splendid: `It’s true to a hair. I have set up some forty of these, and nobody ever told me that it was handsome. You need not either. I can see it.`,
        fair: `It leans by the width of a coin. I shall know. The petitioner will not. I am told that this is called finishing.`,
        poor: `The left post has a dissenting opinion. We’ve wedged it. It will bear, brother. They always bear. It is the one thing I can promise people.`,
      },
      close: {
        place: GREEN,
        pages: [
          `It’s up by dawn. It’s fine work. There’s one heavy beam upon two posts, all of it a wet and brilliant red, and from the beam two ropes hang down, white-furred for softness. The seat is to come last. First, being a careful man, he means to test the drop.\n\nHe has tied a sack of sand between the ropes, of about the weight of a grown man. He raises it to the height of the beam, and lets it go. *Thud.* He makes a note. *Thud.* It’s at about this point that you become aware of hats.`,
          `The barrows were on their way up to market. They have stopped all along the road, and every hat is off. Nobody speaks. You see a mother turn her child’s face into her apron.\n\nIn the end an old man is pushed to the front. He is Fan, the village headman, and he kneels, chiefly because his legs have settled the matter without him. “My lord,” he says. “If we might know. Who is it for?” Yan Luo is pleased to be asked. You see exactly what is going to happen, and you’re six yards too far away to stop it. “The children,” he says.`,
          `Out on the road a barrow of turnips tips gently over into the ditch, and no one looks round.\n\n“All of them,” Yan Luo adds, so that there should be no ill feeling. He raises his voice, so that it reaches the back. “In turn. I shall see to it myself that it is fair.” And then, remembering what you said about cheerfulness, he gestures to the paint.`,
        ],
        ask: "Four hundred people look from the red beam to the sack of sand; and then, with a terrible hope, at you.",
        answers: [
          { label: "“It’s to PLAY on!”", tone: "righteous", reply: `You call it out as loudly as you can. It carries as far as the last barrow. You watch it being passed back along the road from mouth to mouth, and you can see by their faces what it has turned into by the time it has got to the hedge.\n\nThey thank you. They withdraw, bowing, all four hundred, with never a back turned to you. Yan Luo regards the empty green with quiet satisfaction. “They were very attentive,” he says.` },
          { label: "Leap on the sack and show them", tone: "neutral", reply: `You take a run at it. You fly out over the green astride fourteen stone of sand, with your robes about your ears, and give them the most reassuring smile you have. “You see?” you shout, as you go by. “There’s nothing to it! It’s over in a moment!”\n\nYou hear that sentence properly only once it has left you. A woman lies down among her turnips. “You did that well,” says Yan Luo, catching the rope. “I believe that it has put their minds at rest.”` },
          { label: "“Only the good ones get a turn.”", tone: "demon", reply: `You meant it kindly. You meant it as a joke, in fact. In the silence that follows, four hundred people can be seen going back over their children’s week.\n\n“Mine’s a little devil, sir!” cries a voice from the rear. “Mine bites!” “Mine set light to the priest!” Yan Luo takes it all down. “A most candid village,” he says to you on the way home, moved. “I had expected them to boast.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Two Hundred and Fourteen",
      open: {
        pages: [
          {
            by: "1c",
            say: [
              `It’s known down in the village that they have a word for it up on the mountain, and the word is “play”. People there have begun to lower their voices when they use it, and the innkeeper has taken it off the sign for his skittles.`,
              `It’s known down in the village that the lord of the mountain went first himself, so as to be able to tell them that it doesn’t hurt. They think that it was very handsome of you. They’ve begun a small collection.`,
              `There’s been a wave of crime in the village. Every child under ten has been sent out to steal something, to be on the safe side. The baker has lost all his buns, and a boy called Little Gao has painted a cow.`,
            ],
          },
          `In nine days nobody has set foot on the green. But the box outside Yan Luo’s door has been filled, and emptied, and filled again. They’re in piles on his floor, by street, and you have to walk between them like a stork. “Two hundred and fourteen pleas for mercy,” he says. “Eleven are for the miller, who has not been accused of anything. One is from the miller. He gives short weight. Two ounces in the pound, since his wife died, and he is ready.” He takes up another. “Widow Tan would like it to be her instead of whoever it is. She says that her knees are bad in any case.”\n\nHe turns the lamp up. “I have read petitions all my life, brother. They say, ‘Spare me.’ There isn’t a single person here who asks for himself.”`,
          `“I go down in the evenings,” he says, “and I stand beneath it for a time and look up at the knots. In case someone should come.” He has squared the pile for Weaver’s Lane until its edges would cut you. “No one comes. I have drafted an order that they are to enjoy it. I haven’t sent it. I had a feeling that there might be something wrong with the wording.”`,
        ],
        ask: "“They must all be answered,” says Yan Luo. “What does one say to people who believe that one has come for them?”",
        answers: [
          { label: "“‘It is a swing.’ Post it everywhere.”", tone: "righteous", reply: `“Four words,” says Yan Luo. He tries it over in his mouth. “It is a swing.” It strikes him as bald, but sound. “I’ll have it sealed, so that they know it’s true.” It occurs to you to wonder when a notice under that particular seal was last good news to anybody. But he’s already looking for the wax.` },
          { label: "“Thank them. It’s a good village.”", tone: "neutral", reply: `“Thank them,” he repeats, and sits back. The lamp shows you all of it, street by street, two hundred and fourteen people who had sat down in terror of their lives to put in a word for the man next door. “Yes. It ought to be said. In my experience they never find it out.” He takes a clean sheet, and begins with the miller.` },
          { label: "“Tell them the fish-wrapper’s got first go.”", tone: "demon", reply: `“The petitioner has priority,” he agrees. “That’s sound law.” It has cheered him up to have a point of procedure. He drafts it. *Whereas Magpie (7) has been found to have the better claim, she shall go first, and the rest shall follow.* He reads it through, blots it, and is proud of it. You look at it for a while. You suggest a second draft.` },
        ],
      },
      needs: [
        { kind: "scroll", key: "bountySeal", qty: 2, use: "to post the truth at both ends" },
        { kind: "resource", key: "roc_feather", effort: 2, use: "stuffing for the seat" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "yanluo_u2a",
          line: `The miller has sent up a second letter. He asks whether it could be soon, as he can’t keep his food down. He has put the difference out on his step in sacks, two ounces in the pound, eleven years of it. It’s blocking the lane.`,
          replies: [
            { say: "Tell him he’s forgiven.", back: `By whom? I’m not the injured party. The lane is. *He writes for a while.* I hear that they went round after dark and carried it all back in to him. Nobody has said a word to anyone. He has now written to confess to having too much flour.` },
            { say: "Let him sweat a day.", back: `I did think of it. *The brush stops.* Then I thought that I should be the only person in the matter who enjoyed it. That is generally the sign of a bad sentence.` },
          ],
        },
        {
          id: "yanluo_u2b",
          line: `Here is one with a pie. “From Number Six, for his Honour, hoping he is well.” It’s rhubarb. I can’t determine if it’s evidence or a bribe. Either way I’m not allowed to eat it. It has been on the sill for three days, and I know precisely where it is.`,
          replies: [
            { say: "It’s a pie. Eat it.", back: `The court has eaten a third. *A crumb is on his cuff. He regards it as another man would regard blood.* The court finds that Number Six is hoping that I’m well. I have read it over twice for the catch.` },
            { say: "Return it, with thanks.", back: `Then they’d think that I was angry. I have known a returned pie to empty a street. *He moves it one inch further from him.* You see the kind of difficulty. In the old days nobody baked.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Two hundred and fourteen replies",
        start: `You read them out. I’ll write. Where a man has confessed to something, leave a pause, and I shall look severe for the file.`,
        mid: [`“Nothing is known against you.” That should please him. It should please anybody.`, `This one only wants to know if I take sugar. Why?`, `Not guilty. Not guilty. Too much garlic, but not guilty.`, `How does one end a letter that isn’t a warrant?`],
        splendid: `All of them, and not one blot. I have signed my name two hundred and fourteen times tonight, and everybody lives. I should like to do it again some time.`,
        fair: `Two may have gone to the wrong house. Then two households have been acquitted of each other’s sins. It can only do good.`,
        poor: `I fell back upon the usual form of words toward the end. I believe that I’ve told Widow Tan she has until noon. I’ll go round.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `The notices are up at both ends of the village. IT IS A SWING. Under one of them somebody has written, in a careful hand, *We know, sir.* The seat’s on, a broad oak board with a cushion. You sit in the lee of the wall beside him, in the dark, in case somebody should come.\n\nSomebody does. It’s past the second bell when a small shape drops over the wall and runs across the grass with something between its teeth. It goes up the post like a cat. It gets a leg over the beam, takes the thing out of its mouth, and begins to saw. You start to rise, and Yan Luo’s hand comes down on your arm. He is listening. “That’s a good edge,” he murmurs. “Long strokes. She is letting the knife do it.”`,
          `The first rope falls. He gets up, then, and walks out upon the green. She looks down between her knees at the tallest man in the province with the moon on his collar, and she doesn’t run. “You’re not to,” she says. You can hear her teeth. “I’ve cut it, so you can’t.”\n\n“Can’t what?” says Yan Luo. “Everybody knows! You come every night, and you stand there and look UP at it. And you won’t say who it’s for. And they’ve all wrote you letters for the miller, and I said, who’s wrote one for the headman, then? And Mam said don’t be soft, Magpie.” She digs in her shirt. A bit of paper comes down, turning over and over in the moonlight, and lands on his boot.`,
          `It’s another fish. PLEASE DONT HANG THE HEADMAN, it says. HE IS NOT SO BAD. HE SHOWED ME HOW TO DO KNIVES.\n\nHe reads it as he reads everything, twice through, and then he looks at the back. People have knelt to this man for three hundred years to beg for their fathers and their sons, and once for a horse. You watch him go through every book that he has ever kept, looking for where this one goes. “It’s correctly addressed,” he says finally. It doesn’t come out in quite his usual voice. “I can’t rule on it. I am an interested party.” And he gives it to you.`,
        ],
        ask: "Up on the beam the petitioner wipes her nose on the back of her knife hand. “Go on, then,” she says to you. “Is he let off?”",
        answers: [
          { label: "“He’s let off.”", tone: "righteous", reply: `“In writing,” says Magpie, who has dealt with officials. There’s nothing to lean on, so Yan Luo turns round and bends down, and you write it out on his back. *Let off.* You can feel him breathing through the paper.\n\nShe reads it by the moon, and puts it away in her shirt, and comes down the post. She notices the board, then, and the cushion on it. She stands there with her mouth open. “That’s a SWING,” says Magpie. “Why didn’t you SAY?”` },
          { label: "“What would you do with him?”", tone: "neutral", reply: `She thinks it over, with her heels knocking on the beam. You can see her trying on various things. “He could push,” she decides. “Push whom?” says Yan Luo. “Me,” says Magpie. “For how long?” “Till I say.”\n\n“No term stated,” says Yan Luo. He takes off his gloves and folds them. “I accept the sentence.” He knots the cut rope with a knot that you prefer not to recognise, and at three in the morning on the village green he begins to serve it.` },
          { label: "“Guilty. He’s to hang about here daily.”", tone: "demon", reply: `It takes a dreadful moment to come down. Then Magpie laughs so hard that she goes over backwards off the beam; and Yan Luo, who hasn’t moved quickly in years, is simply there, and has her by the back of the shirt.\n\n“That was a joke,” he says to you severely, with the child dangling from his fist. “In a capital case.” She’s still hiccuping. He seems to have forgotten to put her down. “Every day?” says Yan Luo. “Is that to include holidays?”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "By Daylight",
      open: {
        pages: [
          {
            by: "2c",
            say: [
              `Magpie has shown them the paper. She’s charged a button a look. It’s agreed in the village to be a very good piece of paper, and that she’s to stay well away from that thing.`,
              `He has pushed Magpie every evening for a week, till she says. She told her mother. She was given an egg for it, and put to bed, and told that it was only a bad dream, and that no one was cross with her.`,
              `He’s been there daily, as per sentence, and on the holiday, too. Magpie swings. The village watches it through the cracks in the shutters, and says that they never saw a child so brave.`,
            ],
          },
          `“She has given me her opinion,” says Yan Luo. He’s got the folder with him, but he doesn’t open it. “She says that it’s no use, as she’s only seven, and that everybody thinks I have something over her. It wants a grown person. They have got to see him go up, and see him come down, and get off, and walk home to his dinner. By daylight. On market day.”\n\nHe waits for you to offer. Then he shakes his head before you can. “No. You were good enough to say it, but she was plain on the point. It has to be the headman.”`,
          `“My feet would leave the ground,” says Yan Luo. He tells you this quite calmly, but he’s looking out of the window. “You’ll understand that in my profession that was the end of the matter.”\n\nThere’s an old inkstain on the sill, and he rubs at it with his thumb. “I have been hated by experts, brother. I never minded it. I could always go inside. But to stand up in front of all those people, and sit down upon a *plank*...” He doesn’t finish. You’ve seen him walk into a rebel camp to serve a writ, eating an apple.`,
        ],
        ask: "“Is there a way,” he asks, “of doing it with dignity?”",
        answers: [
          { label: "“None whatever.”", tone: "demon", reply: `“I feared not.” He takes it well. He sits and thinks it through to the bottom, and it seems that there’s a kind of floor there, for his shoulders come down by an inch. “Then I needn’t prepare anything,” he says. “I’d drafted a few remarks.” He tears them across. You catch only the words *without prejudice*.` },
          { label: "“I’ll be standing next to you.”", tone: "righteous", reply: `“You will be laughed at also.” You tell him that you’ve been laughed at by better villages. He nods a few times. “My father used to walk beside them,” he says. “All the way across. There was no need for it. He said that people walk straighter if there’s somebody at the elbow.” He holds out a hand, and you shake it, as if there had been terms.` },
          { label: "“Leave the collar at home.”", tone: "neutral", reply: `His hand goes up to it. It’s high, black and stiff, and nobody living has seen him without it except his barber, who has retired. “They might not know me,” he says. You say that that’s rather the idea. He undoes the first hook, and the second, and sits there with his neck out, blinking a little, like something that’s been taken out of its shell to be looked at. “There’s a draught,” says Yan Luo.` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "new ropes, in place of the cut one" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "a broader board, for grown persons" },
        { kind: "dish", key: "peach_dumplings", qty: 6, use: "for the queue, should there be one" },
      ],
      beside: { skill: "cooking", minutes: 15 },
      asides: [
        {
          id: "yanluo_u3a",
          line: `I practised last night, on a gate. I sat on it, and Clerk Lan moved it to and fro. I did not care for it. Then she stopped, and I found that I had something to say about that as well.`,
          replies: [
            { say: "What did you say?", back: `“Again.” It slipped out. *He crimps a dumpling shut like the flap of an envelope.* Clerk Lan has entered it in the minutes. She’s also asked for the morning off, to go and tell her mother.` },
            { say: "You’re frightened of it.", back: `I am three hundred and thirty years old. *He looks at the dumpling. It’s perfectly square.* Yes. I’d be obliged if you would tell me, on the day, that my collar is straight. I know I shan’t be wearing one.` },
          ],
        },
        {
          id: "yanluo_u3b",
          line: `If a child asks for a second dumpling, does one enquire into the first? I would like to have it settled beforehand. I’ve written “No” here. I’ve been looking at it, and it seems lax.`,
          replies: [
            { say: "Never enquire.", back: `*He rules a line beneath it, twice.* My clerks have been telling me that for years about the biscuits. I thought that it was an attempt to pervert the course of justice. It turns out that it was the biscuits.` },
            { say: "Ask if they’ll share it.", back: `And if they say no? *He considers it at length.* Then they’re honest, and should be given a third, for the example. I begin to see how these places get out of hand.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Something for the queue",
        start: `There may be no queue. We’ll cook for sixty. If nobody comes I shall eat dumplings until the new year, and enter it as a fine.`,
        mid: [`More peach. No one ever repented of peach.`, `Mine are all the same size. Is that wrong? The clerks are laughing.`, `That one burst. I have pardoned it. I have pardoned it internally.`, `What time does market open? I know what time. Say it anyway.`],
        splendid: `They’re very good. I had three, to be certain, and then two more in case I’d been partial. If they will not come for me, then they’ll come for these.`,
        fair: `Sound, on the whole. Those at the back are a little firm. We’ll put them by for people who have come only to complain.`,
        poor: `I have tasted one. It will at least take their minds off the swing. *He straightens his cuffs.* I’m joking, brother. I have been told to begin small.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `At noon on market day, with his neck bare, the headsman sits down on a plank in front of four hundred people. It creaks. His knees come up round his ears. Every hat is off. “Hold tight,” says Magpie, and shoves, and he goes out about a foot, looking straight ahead of him, and comes back. “Higher,” Magpie tells him.\n\nIt’s on the ninth or the tenth that the sound comes out of him. It’s a noise like a cellar door, and half the front row falls over the other half. Then the miller, who has been waiting for three weeks to be put to death, understands what it is. He starts to laugh, and has to be held up. By evening there’s a queue of sixty-three, and a ledger. Forty pushes each. No advocates.`,
          `Then it’s dark, and they’ve all been called in, and you’re collecting up the dishes while Yan Luo wipes down the board. He stops. There’s a boy at the wall. He’s about six, and very clean, in the way of somebody who has been scrubbed for a reason; he’s the night-soil man’s, and you realise that you haven’t seen him all day. He has the walk of a person who’s ready to say that he was only going by.\n\n“I was only going by,” says the boy. He looks at the swing, and then away. “What o’clock is it quiet?”`,
          `Yan Luo doesn’t answer at once. He is still holding the cloth. “It’s quiet now,” he says. He steadies the board with one hand and waits, looking at something else, until he feels the weight of somebody on it. And he pushes. No one counts. It goes on for a good deal longer than forty.\n\n“Do you take it in, nights?” the boy asks him afterwards, from the wall. “No,” says Yan Luo. “It isn’t taken in.” The boy nods and gets a leg over. “There’s a queue at noon,” Yan Luo says after him, rather loudly. “You’ll stand behind the miller. I shall be there. I’m eleventh.”`,
          `The footsteps go off down the lane. That leaves the two of you, and the frogs, and the board still moving a little with nobody on it. Yan Luo looks up the lane, and then down it. He puts the cloth away in his sleeve. He lowers himself on to the plank, takes hold of the ropes as if somebody had handed them to him for safe keeping, and sits there with both feet flat upon the ground.`,
        ],
        ask: "“I’m told that it can be done with no one looking,” he says. “For the file.”",
        answers: [
          { label: "Go round behind him and push", tone: "neutral", reply: `It’s like starting a cart. He goes out, very upright, into the dark, and comes back into your hands, warm and heavy and smelling of peach; and goes out. You can’t see his face from here. It’s possible that that is why he talks.\n\n“They called him in for his supper,” he says, going away. Then, coming back, “The knacker’s boy. He was the only one who looked round.” Out he goes. You push. “I had forgotten that,” says Yan Luo. A bell rings up on the mountain, and neither of you counts it. “Again,” he says.` },
          { label: "“Shove over. It takes nine hundredweight.”", tone: "demon", reply: `“It was not designed for...” He stops, being an honest man. It was. He moves over. There’s a certain amount of elbow. The beam, that could hold up a coronation, doesn’t so much as remark on it, and the Sovereign and the headsman go out together over the wet grass with their four boots in the air.\n\n“If anybody should come,” says Yan Luo. “We’re testing it,” you say. He thinks about this all the way out and back. “I’ll swear to that,” he says.` },
          { label: "Take the first turn, and show him how", tone: "righteous", reply: `He gets up for you with some relief. So he is the one who pushes. He does it as he does everything, gravely and evenly, each the same as the last, and you go up until you can see over the wall to all the small lit windows. “What does one think about?” he asks from underneath you. Nothing much, you say.\n\nIt’s his turn next. You sit in the grass and eat a cold dumpling. He goes to and fro for a long time against the stars, a tall black shape with no collar. “You’re right,” he calls down at last. He sounds astonished. “There’s nothing there at all.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Swing on the Green",
    glyph: "鞦",
    look: [
      `Two posts, a beam, two ropes of grey yak’s wool and a broad board. It’s still very red. It would hold nine hundredweight, or a coronation.`,
      {
        by: "2c",
        say: [
          `There’s a paper pinned to the left post, under glass, a button a look. It says, *Let off.*`,
          `Cut into the back of the board is the sentence: *He is to push. Till I say.* It has not been said yet.`,
          `Cut into the left post, in excellent lettering, is the verdict: *To hang about here daily. Holidays included.*`,
        ],
      },
      `It isn’t taken in at night.`,
    ],
    lifts: ["hunting"],
    art: "Dusk on a small village green in a mountain valley, with thatched and tiled roofs, lit windows and a low stone wall behind. In the middle stands a children’s swing of absurdly solid build: two massive squared posts and one heavy crossbeam, all painted brilliant red, with thick pale wool ropes and a broad wooden board, still swaying slightly. On the wall sits an empty dumpling basket; a black headsman’s collar hangs from a peg on one post. No people. 16:9.",
  },
  ends: [
    "Yan Luo, headsman, gave the lower village a swing, and was the first to be tried on it. The Sovereign stood behind him, after dark, and pushed. He asked for it again. There is no record of how often.",
    "Yan Luo, headsman, gave the lower village a swing. It was tested after dark, by himself and the Sovereign together, with regard to its strength. Yan Luo has sworn to this, and has asked that nobody enquire further.",
    "Yan Luo, headsman, gave the lower village a swing. The Sovereign taught him the use of it by night. He reported that at the top there is nothing there at all, and has gone back several times to make sure.",
  ],
  later: [
    {
      who: "yanluo",
      talk: {
        id: "yanluo_ul_swing",
        line: "The upper village has petitioned me. Theirs has only the one post painted, and it creaks. They say that it is not justice. I find that the word is spelled correctly this time, and I was sorry to see it.",
        replies: [
          { say: "How do you rule?", back: "Against them. They may come down and use ours. They’ll have to stand in the queue, behind a miller, a night-soil man’s son, and me. I have thought about this, brother. It’s the harshest sentence I could devise, and they’ll thank me for it." },
          { say: "And how’s Magpie?", back: "She has asked for a sword. I said no. She has lodged an appeal. *He moves his cup so that it lines up with yours.* I expect to lose it. She has written to you as well. It’s on a haddock." },
        ],
      },
    },
    {
      who: "tieshan",
      talk: {
        id: "tieshan_ul_swing",
        line: "Went down to see the headsman’s swing. Had a look at the footings. Five feet. *A slow nod.* Then I got on it. There were children waiting, so I was quick. Didn’t creak, Sect Master. Most things creak.",
        replies: [
          { say: "How high did you go?", back: "Didn’t. My feet were on the ground. Little girl pushed me anyway. Took a run at it. She said I was the best yet, because I’d stay put while she got her breath." },
          { say: "Did you see Yan Luo there?", back: "Eleventh in the queue. He was reading. The lad in front of him dropped a dumpling, and he gave him his own, and never looked up. I went and stood behind him. Seemed the place to be." },
        ],
      },
    },
  ],
};
