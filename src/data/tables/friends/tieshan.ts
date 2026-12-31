import type { FriendWords } from "./types";

/** Tie Shan: very few words, all of them load-bearing; knocks twice; laughs seldom and all over. This season he is building the gate goats a house. */
export const FRIEND_TIESHAN: FriendWords = {
  id: "tieshan",
  game: "draughts",
  pick: `Draughts. Good. Flat pieces. Hard to snap. I’ve practised picking them up, Sect Master. I use the spoon.`,
  plays: {
    pitch: {
      in: [`In. That’s a tidy hand.`, `Two. Didn’t even wake the goat.`, `Went home, that one. Straight to its bed.`],
      inHers: [`Two? Mine? Leave it in there. I want to look at it.`, `In. I just opened my fingers.`, `Soft throw. Like putting a chick back.`],
      ear: [`Three. Through that? I couldn’t get my eye through that.`, `Hm. Narrow gate. You held it well.`, `Ear. Good. You should have a dumpling for that. I’ve one here.`],
      earHers: [`Ear. *He waits to be told it’s a mistake.* Three.`, `Three. I meant the other side.`, `Did that go through? Don’t move anything. The children won’t believe me.`],
      miss: [`Floor’s all right, Sect Master. I checked.`, `Bit wide. Wind, maybe. We’re indoors. Bit wide.`, `Missed. You’re throwing on an empty stomach.`],
      missHers: [`Missed. Pot’s small. World’s big.`, `Snapped it. Sorry. That was a good arrow.`, `That’s gone in the stew.`],
      plan: [`Vase shifts every go. Look where it is. Not where it was.`, `Go for the mouth. Two’s supper. Three’s a feast. I like supper.`, `Elbow in. Pretend you’re ladling.`],
    },
    draughts: {
      take: [`Took my lad. Fair. He’d stepped out alone.`, `Hm. Gap there. My fault. I should’ve filled it.`, `One gone. We close up. That’s what you do.`],
      takeHers: [`Got one of yours. I’ll keep him warm.`, `Over. I had to, Sect Master. It’s the rule.`],
      chain: [`Two. Three. You went through me like a goat through washing.`, `Whole row. Hm. That’s what a crack does.`],
      chainHers: [`One. Two. *He looks at his own hand.* It kept going.`, `Sorry. There was another one behind him. Sorry.`],
      crown: [`Crowned. He’s come a long way on foot. Sit him down a minute.`, `He can walk home now. That’s all a crown’s for.`],
      crownHers: [`He got there. *He sets the second stone on top with one enormous fingertip.* Hat.`, `Crowned mine. I’ve told him it changes nothing. He’s still on kitchen duty.`],
      plan: [`Go in pairs. One behind the other. Nobody jumps a man who’s got a man at his back.`, `Jump’s there, you’ve got to take it. So look what’s standing behind the bait.`, `Leave your back row home as long as you can. No holes, no crowns. That’s a wall. I know about those.`],
    },
  },
  claims: {
    day: [
      { line: `I won. So sit still. *There’s a length of blue yarn round your head before you can answer.* Measuring. It’s cold on the gate, and you never wear one. I’ve seen your ears.`, pay: ["What’s wrong with my ears?", "I don’t wear hats"], back: `This one’s got ears of its own. The girls picked them. Goat ears. *He winds the yarn up very carefully.* You’ll wear it once, where they can see. After that it’s between you and the wind.` },
      { line: `Prize. You stir, I sit. One watch. Don’t stop or it’ll catch. I’ve never once sat down while a pot was on, Sect Master. I want to find out what it’s like.`, pay: ["Hand me the ladle", "How hard can it be?"], back: `*He lowers himself on to a flour sack and shuts his eyes.* …You’ve slowed down. That’s it. That scrape. It’s nice, from here. I’d no idea it was nice.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "tieshan_g_crimes",
        about: ["yanluo"],
        when: { arc: "b_shield_and_axe" },
        line: `Butcher’s put the goats in his ledger. All nineteen. Name, weight, crimes. There’s one got four pages. Hats, mostly. Last thing at night, Yan Luo reads it out by the gate, and they stand in a row for it.`,
        replies: [
          { say: "Do they look sorry?", back: `One does. *He thinks about her.* She isn’t. She’s chewing. That’s what’s doing it.`, later: `Corner’s gone off the ledger. The butcher’s entered it. “Destruction of evidence.” Yan Luo hummed all through his watch. Never heard him hum.` },
          { say: "What’s the sentence?", back: `Carrots. He cuts them up small. He says the blade must be fit for the task. I saw the carrots, Sect Master. They were all exactly the same.` },
        ],
      },
      {
        id: "tieshan_g_trousers",
        about: ["yanfeiyan"],
        line: `Feiyan says the Grey Ford pot’s his. It’s on a list. I said, no list ever carried it over two rivers. Yan Feiyan said, “Noted.” I know what that means. He’s been round counting my ladles.`,
        replies: [
          { say: "What’s your side of it?", back: `Pot had a hole. I plugged it with my belt buckle. So I walked home holding my trousers up. Eleven days, one hand. Twenty years on, he’s never brought up the trousers. That’s how I know he’s losing.`, later: `Children had a bath in the pot. So that’s that. Me and Feiyan went to look for a new one. He knocks on them now. Wrong knuckle.` },
          { say: "Give it to him, then", back: `Was going to. Had it washed. *He turns his bowl round.* Then I thought, he’d have nothing to come over here and shout about. It’s a long yard, Sect Master, if you’ve no reason to cross it.` },
        ],
      },
      {
        id: "tieshan_g_quiet",
        about: ["duguxue", "yanming"],
        when: { arc: "b_temper_and_edge" },
        line: `Xue doesn’t hit my shield any more. She’s got the sword Yan Ming made her. She’s happy with it. So she comes by the gate and says hello. It’s a good hello. *He glances at the shield.* It’s gone very quiet, that.`,
        replies: [
          { say: "Ask her for one, old times", back: `Can’t ask that. What’d I say? “Hit me”? *He goes over the wording for some while.* …“Hit me, if you’re passing.”`, later: `Told her. “Hit me, if you’re passing.” Dugu Xue hugged me first. Then she put me through the woodpile. Good day. Had the children stack it again, so it’s ready.` },
          { say: "You miss it", back: `Every week for years. You could tell from the dent what sort of week she’d had. Now I’ve got to ask. *He frowns.* She sits on my foot and tells me. It’s better. I still look for the dent.` },
        ],
      },
      {
        id: "tieshan_g_turnip",
        about: ["fengling"],
        when: { flag: ["duan_lie_released"] },
        line: `Feng Ling sent on a letter from the boy. Duan Lie. A page about turnips. Leaves gone curly. He’s drawn one, and it’s got a worried face. I wrote back. “Less water. Sit with them.” He never could sit with things.`,
        replies: [
          { say: "You fed him as a boy", back: `From nine. Till they came and gave him a spear, and he stopped needing bread. *Knock, knock, on the table.* He signed this one “Lie”. Just that. It’s how he used to sign the wall.`, later: `The boy sent me a turnip. Came by ox. Small thing. Bit of a curl. I haven’t cooked it, Sect Master. It’s on the shelf where I can see it.` },
          { say: "What does Feng Ling think?", back: `She wrote on the back. “I can’t shout at a leaf. You do it.” Then she’d put a ribbon in, for one of the small ones. Never says she’s soft. Always the right colour, though.` },
        ],
      },
      {
        id: "tieshan_g_barn",
        about: ["yingxue"],
        line: `Ying Xue’s teaching me to walk quiet. First lesson, she said, “Stop.” I had stopped. She said, “Stop breathing like a barn.” That was a month ago. We’re on to the left foot now.`,
        replies: [
          { say: "Go on. Show me", back: `*He takes three steps. In the next room, something falls off a shelf.* That’s better. That used to be the shelf.`, later: `Got within twenty paces of Ying Xue. She says nobody my size has done that before. I asked who else my size there’d been. She said, “Bear.”` },
          { say: "Why would you want to?", back: `I go round last thing and see the children are covered. They wake up. They think I’m weather. *He looks at his boots.* I’d like to do it once and have nobody know I’d been.` },
        ],
      },
      {
        id: "tieshan_g_horse",
        about: ["baizhan"],
        line: `Bai Zhan told me a new joke. A horse walks into an inn, soaking wet. He got nearly to the end, and he’d forgotten it. So now neither of us knows. It’s been a month. We’ve been round four inns, asking.`,
        replies: [
          { say: "How far did he get?", back: `Innkeeper says, “Why the wet hooves?” And the horse says… *He stares at the wall. The wall is no help.* That’s it. That’s where it stops. I was awake till third watch.`, later: `Found a carter who knew it. The wet horse. He told us the end. We thanked him. Bai Zhan said, after about a mile, “It was better before.” It was.` },
          { say: "Make up your own ending", back: `Bai Zhan tried. “Sorry,” says the horse. *It begins in his shoulders and works down, until the cups are walking about on the table.* That’s all. “Sorry.” He’s just… he’s very polite, Sect Master, for a horse.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `So it’s {realm} now. I went and had a look at the wall. You always should. Whoever built it had left a little seat on the inside, out of the wind. You can trust people who’d think of that.`, replies: [{ say: "Did you try the seat?", back: `It’s small. *He considers his own width with regret.* I sat next to it.` }, { say: "Are the people all right?", back: `Shutters were up when we got there. I put a pot on in the square and looked the other way. By dark there was a line. Somebody’s gran told me it wanted salt. We’ll be fine there.` }] }],
      arrival: [{ line: `Met {who}. Carried the bags up. One of them was heavy, and I got looked at, like I might ask what’s in it. I don’t ask. I just said which stair creaks.`, replies: [{ say: "Did you get any thanks?", back: `Got asked if I’d like to sit down. There was one chair. I said I’d stand. We both looked at the chair. That’s somebody who notices things, Sect Master.` }, { say: "Which stair is it?", back: `Fourth. I leave it. If it creaks at night, I know someone’s up and can’t sleep. Then I happen to be making soup.` }] }],
      wedding: [{ line: `You and {who}. Good. I made the dumplings. Twelve hundred. I put a paper wish inside each one, and I forgot to tell anybody. I think your uncle from the river sect ate nine wishes.`, replies: [{ say: "What did they say?", back: `“Many years.” That’s it. I’m no good at the other sort. So whoever got one got the same, you and the kitchen boy and all. I thought that was right.` }, { say: "You danced, I saw you", back: `Stood. Eight of the little ones danced on my feet. *He’s fighting it, and losing.* {who} came over and asked me for the next one. I said the feet were taken. There was a queue.` }] }],
      office: [{ line: `{who}’s got the seal, then. I’m glad it’s not me. I sit on seals. I sat on one of yours once, Sect Master. I never said. There’s a treaty somewhere with a bit of my trousers on it.`, replies: [{ say: "Which treaty?", back: `The salt one. It’s held up very well. Better than the trousers.` }, { say: "Is it a good choice?", back: `I asked the goat boy, the cook, and the old man who does the lamps. They all said that name before you did. Nobody asks them. You could.` }] }],
      realm: [{ line: `They say you’re at {realm}. I was on the wall. Everything went still. Even the flags. Then all the snow came off all the roofs at once, and I thought, he’ll be hungry.`, replies: [{ say: "I was. How did you know?", back: `Everybody is, after something big. Births. Battles. My sister ate a whole ham. *He pushes the pot over with one finger.* It’s only soup. There’s more.` }, { say: "Was anyone under the snow?", back: `Me. It’s all right. I was looking up. The little ones dug me out. They did it with spoons, and they took their time.` }] }],
      shadow: [{ line: `Heard there was trouble in one of our places. Heard you went and stood there yourself. I know what that’s worth. A man remembers who stood there. He forgets what they said.`, replies: [{ say: "I didn’t say much", back: `No. Doesn’t need it. *He knocks twice on your arm.* You’ve got the build for it now. You didn’t, when I met you. You were all collar.` }, { say: "Was the gate all right?", back: `Off at one hinge. I went down after with some oak. An old woman watched me the whole day. At the end she says, “He’d a kind face, for a villain.” I said yes. I said it’s the ears.` }] }],
      ruling: [{ line: `I heard about your ruling. I’d the door that day. When they came out, one held it for the other. They’d gone in with their fists shut. I’ve done a lot of doors. You don’t see that much.`, replies: [{ say: "Perhaps they were tired", back: `Maybe. I gave them bread. One tore it in two, and then he looked at the other fellow, and swapped the halves so he’d got the small one. That’s not tired.` }, { say: "I wasn’t sure I was right", back: `Good. I’ve served men who were sure. *He leaves it at that, for as long as it takes to butter something.* It was right.` }] }],
    },
    tables: {
      lost: [
        { line: `{who} beat you at {game}. Children told me. They’d got it off the laundry. I said you’d be in for something hot. So. It’s hot.`, replies: [{ say: "Do the children mind?", back: `They’re pleased. One’s bad at sums. She said, “So he’s bad at things too.” She did four sums, after. You should lose more.` }, { say: "What is it?", back: `Leek. *He waits till you’ve got your hands round it.* It’s what I’d have made if you’d won. I just wouldn’t have watched you eat it.` }] },
        { line: `Lost at {game}, did you? To {who}? Hm. Happens. You fall down, you look at the floor a bit. There’s good stuff on floors. I found a button.`, replies: [{ say: "Is that my button?", back: `*He turns it to the light, turns you to the light, and holds the one against the other.* It is. Stand there. I’ve a needle.` }, { say: "That helps, oddly", back: `Does it? I hadn’t got to the point yet. *He goes on looking for it.* …No. That was it. The button.` }] },
      ],
      won: [
        { line: `Heard you won. {game}. Against {who}. That’s good. I’ve saved you the heel of the loaf. Winners get the heel. I made that up just now.`, replies: [{ say: "And what do losers get?", back: `The other heel. *He’s rather struck.* That’s good. That works out. Loaf’s got two.` }, { say: "I prefer the middle", back: `*He looks at you as he might at a crack in a lintel.* …I won’t tell anybody.` }] },
        { line: `{who} says you’re hard to beat at {game}. Says you go quiet, and then it’s over. I said, he does everything like that. Then I thought. No. Not on soup days.`, replies: [{ say: "I like soup days", back: `I know. I’ve started having more of them. There’s nothing in the book against it. I had somebody look.` }, { say: "What else do people say?", back: `That you hum on the stairs. Going down, not up. *He fills your bowl.* I didn’t know that was a secret. Everybody waits for it.` }] },
      ],
    },
    views: {
      yanfeiyan: `He snores to the left. If you know that, you sleep on his right. There’s a lot like that. He won’t have the last of anything, so you have to break it and lose half. He thinks I’m clumsy. I’ve broken a great deal of bread over twenty years, Sect Master. He’s never wondered.`,
      yanluo: `Butcher. He’s got a white cloth he puts on his knees to eat. Folds it after. He sat with one of the small ones when she’d a tooth coming out. She asked if he’d ever pulled anything off. He said, “Never a tooth.” She let him. So gently she didn’t know. He kept the tooth.`,
      duguxue: `Smallest shoulders that ever knocked me over. She comes in like a storm and then she’s got one cold little hand in my sleeve and doesn’t know she’s done it. I don’t say. If I say, it’ll go. She taught the children to climb down off things. Not up. She said anybody can do up.`,
      yanming: `She laughs, and my shield rings. It’s true. Hang it on the wall, and stand her in the room. She took it off me once, for a week, to mend the strap. I didn’t know what to do with my back. It came home with something riveted inside, where I’d see it. Little brass goat.`,
      baizhan: `I rode escort by him when he was a boy with a big hat. He talked, then. Talked all day. Birds, wheels, his brother. Now he says four words and you can hear where the others were. I leave room. I just walk along and leave room. Last month there were nine words.`,
      hanfeng: `He puts his gourd down when there’s a child about. Behind him, like he’s sitting on an egg. He told my lot a story about a brave horse. I know what happened to that horse. He gave it a farm, and a wife. He had them all asleep by the wedding. Me too.`,
      fengling: `She yells from three hills off so you’ll know she’s friendly. She came to see the girls and got down on the ground, armour and all, to be a dragon. Very good dragon. Wouldn’t die. They hit her with a cushion for an hour. She said it was the best siege she ever lost.`,
      xuanji: `She gives me my tea in a ladle. It’s got a flower painted on it. It didn’t have a flower the first time. *He is quiet over that.* She’s got a loose board on her porch. I fixed it. Then I put it back loose. She likes to hear who’s coming.`,
    },
  },
  pastime: {
    kind: "build",
    title: "House for Goats",
    place: "Behind the Spirit Kitchen",
    start: [
      `It’s for the goats. They’re in my bed. Lift that end. Hold it. I’ll swing the mallet. Tap when I’m over the line.`,
      `Never built up before. Only out. This is a roof beam. It’s like a wall, lying down. Bend your knees.`,
      `The sergeant’s watching. The one with the beard. If she sits on it after, it’s good. If she eats it, it’s good too.`,
    ],
    mid: [
      `Up. Bit more. There’s a sparrow. Mind him. There.`,
      `Heavy, isn’t it? Good. Heavy stays.`,
      `Wait for it. Mallet’s coming. No hurry in it.`,
      `Don’t look at her. She knows when you’re nervous.`,
      `Hm. Sweet joint. Listen to that go in.`,
    ],
    splendid: [
      `*He knocks twice on the beam and lays his ear to it, and stays there.* No hollow anywhere. That’ll be standing when we’re not. With goats in it.`,
      `Three beams, three taps. *He takes his cap off to it.* My father would’ve walked round that and not said a word. You’d have been able to tell, though.`,
      `She’s sat on it. First go. *The sergeant folds her legs under her and shuts her eyes.* You don’t know what that means. She never sat on mine.`,
    ],
    fair: [
      `It’s up. It leans a bit. So does the hill. It’ll look straight if you stand where they stand.`,
      `Good. One peg’s proud. I’ll leave it. They like something to scratch on. She’s started already.`,
      `That’s a roof. It’ll do for wet nights. We’ll do the other side when you’ve eaten. You got slow at the end. That’s soup, that.`,
    ],
    poor: [
      `It came down. *He’s holding the whole of it off you with one arm, and he hasn’t raised his voice.* Step out. Then lunch. Then the small one.`,
      `Hm. Goats are laughing. *They are, rather.* Don’t mind them. First wall I ever set fell in a river. I was in it. The river. We go again.`,
    ],
    talks: [
      {
        id: "tieshan_p_hands",
        line: `Your hands are steady on a peg. I watched. *He holds his own out, flat, over the bench, and waits.* My father’s went. He was sixty. I’ll be fifty-one. I look at them most mornings. I’ve not told anyone that. It’s only mornings. By breakfast I’ve got something in them.`,
        replies: [
          { say: "Then we build while they’re good", back: `Hm. *He thinks it through, right down to the footings.* Ten years. That’s a lot of roofs. I’d been counting it the other way up. …There’s the wash house. There’s the bridge. We’d need more pegs.`, later: `Made a list, Sect Master. Roofs. It’s got to thirty. I look at that in the mornings now. Then I go and get the mallet.` },
          { say: "They look steady to me", back: `*He keeps them out there until you’ve really looked, both sides.* They are. Today. Thank you. It’s better with two of us looking.` },
        ],
      },
      {
        id: "tieshan_p_cart",
        line: `I’m saving up. There’s a covered cart, down in the valley. Seats twenty, if they’re small. The girls want to see the sea. I said, what for? They said, to see if it’s true. I’d like to know that myself. Eleven days by road. I’ve got the wheels. I bought them one at a time.`,
        replies: [
          { say: "Let me buy the rest", back: `No. *It’s kindly done, and there is no way round it.* I want to have bought it. You can come, though. You’d have to do the songs. I’ve only got the one, and it sends them to sleep.`, later: `Got the fourth wheel. That’s all of them. So I’ve got four wheels and no cart. I sat in the middle of them for a bit. It was nice.` },
          { say: "What will you do there?", back: `Take my boots off. After that I don’t know. *He smiles down at the peg in his palm.* I’ve never had a plan stop there before. Boots off. That’s the end of the plan.` },
        ],
      },
      {
        id: "tieshan_p_moved",
        line: `I showed the goats. The house. They all went in, turned round once, and came out. Now they’re back in my bed. *He sits down on a trestle, which complains.* There’s one in there. Kid. She was asleep in the straw. She didn’t know the others had left.`,
        replies: [
          { say: "Stay with her a while", back: `Did. Put my head in the door. Then a shoulder. I’m stuck a bit easily, Sect Master. I was in there till morning. When I woke up, they were all in. Every one. On me.`, later: `They’re sleeping in the goat house now. All nineteen. I’ve got my bed to myself. It’s very flat. I’ve put a pillow down each side.` },
          { say: "Put your blanket in there", back: `She’s eaten the middle out. *He holds it up; there he is, framed in it.* I’ll put the edges in. They’ll smell the edges.` },
        ],
      },
    ],
  },
};
