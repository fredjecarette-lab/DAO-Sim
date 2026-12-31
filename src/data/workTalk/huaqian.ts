import type { WorkWords } from "./types";

// Hua Qian at work beside you: she doesn’t talk much. She has, however, been handed a baby, and somebody has found her
// hiding places.
export const WORK_TALK_HUAQIAN: WorkWords = {
  id: "huaqian",
  threads: [
    {
      id: "huaqian_baby",
      title: "The cook’s baby",
      parts: [
        {
          line: `Under-cook handed me her baby. ‘Just a moment,’ she said. That was at noon. It’s asleep. She says it’s never slept. Not once. Seven weeks. The whole kitchen came and looked at me.`,
          replies: [
            { say: "What did you do to it?", back: `Nothing. Held it. The way you’d hold something that goes off. *Her arm is still bent, though there’s nothing in it now.* They want me back at supper.` },
            { say: "You must be warm.", back: `Cold hands. Everybody says. It took hold of a finger. Had a good grip. I’ve got out of better holds than that. I didn’t, though.` },
            { say: "Did you like it?", back: `It’s got no hair and it’s bad-tempered. *Three strokes of work go by.* It breathes like it’s been running. I wanted to know what from.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Every night now. The baby. I’ve looked into what I’m doing. It’s nothing. That’s what it likes. Other people hold it and hum and joggle. I was trained to be a wall. It’s been wanting a wall.`,
            `Every night now. The baby. It isn’t the hands, it’s the heart. Mine’s slow. Guild made it slow, forty to the minute, so we’d not be heard in a cupboard. It puts its ear there. And it goes out like a lamp.`,
            `Every night now. The baby. I know what it’s running from. Pots. It’s born in a kitchen. Everything clangs. I’m the only thing in there that doesn’t. So it runs to me. It can’t even walk.`,
          ] },
          replies: [
            { say: "Take me along tonight.", back: `Tried that. Tuesday, when you came by the kitchen. It woke. Mine had gone up to seventy. *She addresses this to the work in hand.* You’re not to come within ten paces of that baby.` },
            { say: "What of your pupils?", back: `Brought it to the lesson. In a sling. Twelve of them round the walls, holding their breath so as not to wake it. Best lesson I’ve ever given. Miao held hers so long she went over.` },
          ],
        },
        {
          line: `The under-cook asked me something. Would I look after it. If anything happened to her. She’d peeled a whole bucket first, to get up to it. I said nothing’s going to happen to her. I said it a bit too quickly. She went white.`,
          replies: [
            { say: "She meant it as an honour.", back: `Wan’er explained. After. It’s a thing people ask each other. *She’s been getting the dirt out of one crack for some time.* I’d thought she was telling me somebody was after her. I’d sat on her roof two nights.` },
            { say: "What did you say in the end?", back: `Said yes. Went back down and said it properly. In the doorway. She’d her arms in the sink. She said, ‘Oh, good,’ and went on washing. As if you’d ask anyone.` },
            { say: "You’d be good at it.", back: `I’d be terrible at it. It would know nine ways into a house and never learn to skip. *A pause.* Miao could teach it to skip. I’d hold the rope.` },
          ],
        },
        {
          line: `Went down last night. It was asleep already. In its basket. By itself, with all the pots going. Under-cook’s so happy she cried. So that’s done. It doesn’t need the wall now. That’s good. I said so. I said, ‘Good.’`,
          replies: [
            { say: "You miss it.", back: `I’ve got my evenings back. *She looks at the evening as if it had been delivered to the wrong house.* I went and stood there anyway. On the outside. Forty to the minute. In case.` },
            { say: "It learned that from you.", back: `Sleep? *She goes on working, slower and slower, until she has stopped.* I never taught anyone that. I’ve taught people the other one. ...Huh. Say it again. No. Don’t. I’ve got it.` },
            { say: "It still knows you.", back: `It does, though. I leaned over. It opened one eye. It looked at me, and it shut it again. That’s how I look at Han Feng. *Very dry, and very pleased.* That’s ‘all clear’.` },
          ],
        },
      ],
    },
    {
      id: "huaqian_found",
      title: "Found you",
      parts: [
        {
          line: `I’ve forty places in this sect. For sitting. Where nobody can see me. Nobody. Beam over the Scripture Hall, east end. Yesterday there was chalk on it. Neat. It said, ‘Found you.’`,
          replies: [
            { say: "One of your pupils.", back: `Checked their hands. No chalk. Miao confessed, though. She’d confess to weather. I had to give her a bun to stop.` },
            { say: "Does it frighten you?", back: `*She takes the question seriously.* First, yes. Cold, down the back. Moved all my knives. Then I sat there again to see how it felt. There wasn’t any dust. Somebody’d wiped it.` },
          ],
        },
        {
          line: `Three more. Bell loft. Behind the big drum. Inside the wall by the herb room. No chalk, now. There’s a biscuit. On a clean cloth. One biscuit in each. I haven’t eaten them. I’ve had them tested.`,
          replies: [
            { say: "And were they poisoned?", back: `Ginger. *She sounds let down.* So it’s someone who can climb, who knows this place better than I do, and thinks I’m thin.` },
            { say: "Leave a biscuit in return.", back: `...Hm. *You can see it go in and find a chair.* Not a biscuit. I can’t bake. I’ll leave what I’m good at. There’s a loose board by that drum. I’ll fix the board.` },
            { say: "Lie in wait.", back: `Did. Nine hours in the drum. Nobody. Came out stiff as a gate, and there was a biscuit on the lid. I’d been IN it. I’ve never been so impressed by anyone in my life.` },
          ],
        },
        {
          line: { by: 1, say: [
            `Ate the ginger one. Then I looked for ginger. Wasn’t the kitchen. It was on a duster. It’s Granny Qiu. She does the beams. She’s SEVENTY. I went up to the bell loft and she was just sitting there, with her shoes off.`,
            `The board got a thank-you. ‘Much safer.’ In chalk. And a cushion. So I stayed on the cushion. And up through the hatch comes Granny Qiu, who does the beams, with a duster in her teeth. She’s SEVENTY.`,
            `Stopped lying in wait. Just sat. Shut my eyes. And somebody sat down next to me. Knees cracked. It was Granny Qiu, who does the beams. She’s SEVENTY. She said, ‘Budge up, dear.’`,
          ] },
          replies: [
            { say: "How long has she known?", back: `Since my first week. ‘You’re in my spots, dear,’ she said. Thirty years she’s been hiding in them. From the Head Steward. He counts the dusters. She’s got a better one than any of mine. She won’t say where.` },
            { say: "How did she get past you?", back: `Asked her that. She said, ‘I hum, dear. Nobody listens to a cleaner humming.’ *She’s had to put the tool down.* She does. I’d heard her. For a YEAR. I’d thought, that’s only Granny Qiu.` },
          ],
        },
        {
          line: `We share now. Granny Qiu and me. She has mornings, I have nights. She’s left me a rota. Yesterday she says, ‘What are you hiding from, dear? I’ve got the Steward.’ I couldn’t think who I’d got.`,
          replies: [
            { say: "What did you tell her?", back: `Said I’d get back to her. *It’s bothering her; she has done the same bit twice.* It used to be a long list. I went along it. They’re dead, or they’re married, or I’ve had soup with them.` },
            { say: "Perhaps you like the view.", back: `You can see your window from the drum. And the kitchen step. And who’s limping. *A while later.* That’s not hiding, then. What’s it called when you do that and it’s nice?` },
            { say: "So come down.", back: `Did. Sat on a bench. In a courtyard. In the middle. For as long as it takes to eat a pear. Four people said good afternoon. *She’s a bit pale about it.* Might do it again. In the autumn.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Wind’s changed. We smell of you. You smell of ink and soup. Anything with a nose thinks there’s a clerk coming.`,
    `Snare’s set. Now we do nothing. This is the part I’m best at.`,
    `Don’t aim where it is. It won’t be there. Same with people. Same with buns, round here.`,
    `That one’s got young. We didn’t see that one. Say it. ‘Didn’t see it.’ Good.`,
    `You’re stepping on the outsides of your feet. I never taught you that. You’ve been watching me walk.`,
    `Three sets of tracks. Fox, hare, Han Feng. The fox was following Han Feng. He’d a pie.`,
  ],
  crafts: {
    foraging: `This one’s a painkiller. This one’s a poison. Same plant. Depends who’s asking and how much they’ve had.`,
    mining: `Dark. Narrow. One way out. I’ve asked for worse rooms. You bring the lamp, I’ll listen to the roof.`,
    cooking: `Not page forty. I’m on page twelve. Eggs. The cook says I’m stirring them like I want them to talk.`,
    alchemy: `Taught to do this backwards. Start with who, then how long. It’s strange to weigh things out so they’ll get up again.`,
    scribing: `Your brush is loud. No, it is. It squeaks on the downstroke. I could draw your signature with my eyes shut. Have done.`,
    farming: `Put it in the ground. Come back later. It’s still there and it’s bigger. I don’t trust it. I’ve come to look every day.`,
    fishing: `Sit still, say nothing, hold a string. I’m being paid in fish to be myself.`,
    logging: `Tree’s going to come down there. *She points at the exact place you’re standing.* I’d have mentioned it. I was waiting to see if you’d look.`,
    forging: `You’re making the edge too pretty. Nobody sees it. Well. One person, once.`,
  },
  find: [
    `Stop. Under your hand. No, don’t snatch. It’s been there four hundred years, it’ll wait while you breathe.`,
    `Hm. That’s worth a village. Put it in your sock. Everybody checks the sleeve.`,
    `You saw that before me. *She gives the thing one look, and you a longer one.* I’d a good two paces on you. Show-off.`,
  ],
  level: [
    `Your hands have gone quiet. Just now. I heard them stop talking about it.`,
    `Better. That’s not a compliment. It’s a measurement. ...It’s a compliment.`,
    `You did it without looking. I’ll have to find something else to correct. Your collar’s crooked.`,
  ],
  late: [
    `Everyone’s asleep. I’ve counted. Two snorers, one talker. It’s just us and the fat cat. I like it at this end of the day.`,
    `Your eyes are red. Stop soon. I’ll carry the heavy one. You can carry the lamp and be decorative.`,
    `Used to start work about now. Always walked in alone. *She moves the lamp nearer to your side.* Pass me that.`,
  ],
  early: [
    `You’re up. So am I. Difference is, you’ve slept. Here. Bun. It’s the first one out, I had it off the tray.`,
    `Frost on the wall. Nobody’s walked on it. Shame to be first. Go on, you do it.`,
  ],
};
