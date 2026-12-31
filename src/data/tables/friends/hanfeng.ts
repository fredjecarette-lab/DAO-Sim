import type { FriendWords } from "./types";

// Han Feng: “kid”, “heh”, short sentences with the ends worn off. Warmth goes in sideways, usually as food or a complaint. Lately: a
// woodpecker in the gate beam, a donkey on approval, a bed built long enough for him, and a wall he walks with odd company.
export const FRIEND_HANFENG: FriendWords = {
  id: "hanfeng",
  game: "draughts",
  pick: `Draughts. Proper soldier’s game. We used buttons. You could tell who was losing by his trousers.`,
  plays: {
    pitch: {
      in: [`In. Straight as a sergeant. Didn’t think you had it in that sleeve.`, `Two for the kid. I’ll have to stop talking and look.`, `That’ll do. That’d get you a second helping, that would.`],
      inHers: [`In. Forty-five and I can still hit a pot. Mind, I’ve had the practice.`, `Two. Did that with the bad shoulder, too.`, `Heh. That’s how you get a boot off a sleeping corporal.`],
      ear: [`The ear? Get away. Do I owe you money? I feel like I owe you money.`, `Three! Knew an archer could do that. Couldn’t do anything else, poor sod.`, `Well, strike me. Clean through the lug.`],
      earHers: [`Ear. Don’t look so surprised, kid, you’ll hurt my feelings.`, `Three points. I’d like it noted I’m sat in a draught.`, `Straight through the handle. That’s the shot that won me a goat once.`],
      miss: [`Floor’s dead, kid. You got it clean.`, `That one’s deserted. We’ll not chase it. Lad’s got a family.`, `Wide. You threw it like a man posting a letter he’s sorry he wrote.`],
      missHers: [`Bah. Elbow’s gone in to supper without me.`, `Missed. Somebody oiled that arrow. Probably with my supper.`, `That one was for whoever’s down there. He’s welcome.`],
      plan: [`Pot’s shifted since last round. Look first, throw second. Works for ditches and all.`, `Get two on the board before you go fancy. Hungry army doesn’t pick flowers.`, `You’re stood wrong. Weight on the front foot. There. Now I’ve gone and helped you, damn it.`],
    },
    draughts: {
      take: [`There goes a good man. All right. He knew the pay.`, `Have him. He’d been stood there since dinner, asking for it.`, `Ow. That was the lad holding the lantern.`],
      takeHers: [`Over you go. Sorry, son. Nothing personal.`, `Had to take him. That’s the rule, kid, I don’t write ’em.`, `One in the bucket.`],
      chain: [`Two! Straight down the line like a dose of rhubarb!`, `Steady on, that was a whole patrol! I’ve got to write to their mothers!`],
      chainHers: [`Hup. And hup. Not bad for a man with a knee.`, `Two in one go. You left the gate and the barn open, kid.`],
      crown: [`Crowned, eh? He’ll want feeding different now. They always do.`, `So he can go backwards. Wish I’d been given that at his age.`],
      crownHers: [`Look at that. Up from the ranks. Buy him a drink, somebody.`, `He’s a king now. First thing he’ll do is lose his gloves.`],
      plan: [`You’ve got to jump if there’s a jump. So before you move, ask what I’m making you eat.`, `Keep a couple home on your back row. No crowns for me that way. I hate it when folk do that.`, `Edges are safe. Nobody can jump you with your back to a wall. Dull, though. Same as walls.`],
    },
  },
  claims: {
    day: [
      { line: `Loser does my knee. No, not like that, get your hands off. You fetch the hot brick, you put it there, and then you listen to the weather it tells you about. That’s the forfeit.`, pay: ["What does it say?", "One hot brick, Captain"], back: `Rain by the fourth bell, and a cold spell after. *He shuts his eyes and lets his head go back.* It’s wrong about half the time. It’s nice to have somebody to tell, that’s all. Shift it left a bit.` },
      { line: `I’ll have your name on a chit. “Owed to Han Feng, one night’s watch.” I’m not cashing it in. I’ll stick it over the bed. Some nights I’ll look at it and know I could.`, pay: ["Two nights. Signed", "Cash it in, old man"], back: `*He reads it at arm’s length, lips moving, and folds it into four.* Good hand you’ve got. Thirty years I’ve stood other men’s watches. Never had one in the bank.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "hanfeng_g_sabre",
        about: ["luchen"],
        when: { arc: "pa_sabre_black_reed" },
        line: `I nip in of a night and see to that sabre. Lad’d let it rust, he hugs it when his hands are wet. And Lu Chen lies there pretending to be asleep. Worst I’ve ever seen. He snores in words, kid. He goes “snore”.`,
        replies: [
          { say: "Do you let on?", back: `Do I hell. I sit there and tell the blade how he’s coming along. Can’t say it to his face, he’d burst. So I tell the sabre, good and slow, and I watch his ears go red in the dark.`, later: `Went in last night and Lu Chen was properly off. Mouth open. Told the sabre the lot anyway. Said a few things I’d not have risked otherwise.` },
          { say: "You could just praise him.", back: `Could I? *He looks honestly alarmed.* My sergeant praised me once. I was no good for a week. Kept looking behind me for whoever he meant. No, you do it careful, kid. Like feeding a horse off your hand.` },
        ],
      },
      {
        id: "hanfeng_g_spring",
        about: ["shenlian"],
        line: `Shen Lian and me got talking over the stove. Turns out they slung us both out the same spring. Twenty years back. Her down the one mountain, me out the one gate. We worked out we’d likely passed on the road, and both been too sour to look up.`,
        replies: [
          { say: "What would you have said?", back: `“Got any food?” She says she’d have told me to put my tongue out. *He turns his cup round by the rim.* We drank to those two. Miserable pair of sods. Wouldn’t have believed a word of this.`, later: `Shen Lian says she put a coat over a big fella asleep under a cart, that spring. I had a coat, kid. Never knew where I’d got it.` },
          { say: "Same spring, same stove now.", back: `Took the long way round, didn’t we. She’s got a second cup down there and she says it’s for measuring. I’ve never seen her measure a thing with it but me. Heh.` },
        ],
      },
      {
        id: "hanfeng_g_fanman",
        about: ["xiewuyou"],
        when: { unwritten: "hanfeng" },
        line: `I play draughts with Xie Wuyou now. Rest-day evenings. We don’t talk. Twenty years I wanted the neck of whoever touched that order, and it was him, and he’d touched it so I’d live. What d’you say to that? So we play draughts.`,
        replies: [
          { say: "Who wins?", back: `He leaves me one. Every game, one man, hung out to dry. I’ve got to take it, that’s the rule, and I won’t. So I say, “Set ’em up again,” and he does. We’ve not finished one yet.`, later: `Took that man he leaves out, last rest day. Xie Wuyou looked at the gap. Then he fetched the good wine and beat me hollow. First game we ever finished.` },
          { say: "Try saying thank you.", back: `Did. Got as far as “Look here.” He went the colour of paper. Said he’d a pan on. There was no pan, kid. *He rubs the back of his neck.* I reckon we’ll get there. We’re neither of us going anywhere.` },
        ],
      },
      {
        id: "hanfeng_g_kneewrap",
        about: ["ruoxi"],
        line: `Found a knee wrap on my peg. Good wool, stitched like a sail, no note. I’ve asked round. Then Bai Ruoxi comes at me next bout and never touches the left leg. Not once. Looked me dead in the face the whole time as if I’d said something rude.`,
        replies: [
          { say: "Wear it where she can see.", back: `I did. Over the trousers. She walked by, stopped, came back, took it off me, put it on again the right way up, and walked off. Never said a word. I’ve had longer talks with a gatepost, and enjoyed ’em less.`, later: `There’s a second wrap on the peg. Right knee. I’ve nothing wrong with the right knee. I reckon Ruoxi’s planning ahead.` },
          { say: "Going easy on you, is she?", back: `She is not. She broke my good staff over my head the next pass. She’s just got rules. That’s breeding, that is. She’ll knock you flat, but she’ll not do it off your bad side.` },
        ],
      },
      {
        id: "hanfeng_g_wall",
        about: ["huaqian"],
        when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
        line: `Walked the wall last night with Hua Qian. She showed me every way she knows to get in and do for you. Eleven. Eleven, kid! I’d got two of ’em on my list. I’ve been up since dawn with a barrow of bricks.`,
        replies: [
          { say: "All eleven bricked up?", back: `Ten. *He scratches his jaw and looks at the table.* Little window by the woodshed, she goes in and out of that. I’ve oiled the catch. You’d not brick up a swallow, would you.`, later: `Put a hook inside that little window, for a lamp. Hua Qian’s hung a string of garlic on it. That’s either a thank-you or something about my cooking.` },
          { say: "Glad she’s on our side.", back: `I said that to her. She says, “I’m not on a side. I’m on the wall.” So I said, that’ll do, budge up, and gave her half my bread. Quietest watch I’ve had in years, and I never once looked behind me.` },
        ],
      },
      {
        id: "hanfeng_g_forafriend",
        about: ["sutang"],
        line: `I need your advice. I send a pup down to the kitchen of an evening with my gourd and a note, “Tea, for a friend.” Been doing it months. Last night it comes back full, with a note off Su Tang. “Tell your friend he’s had enough jasmine, and to try the smoky.”`,
        replies: [
          { say: "She’s known all along.", back: `Course she has. Told no one, mind, and she’d sell you the time of day. *He shakes his head.* I tried it, the smoky. Tastes like a camp at first light, before anyone’s up. How’d she know that?`, later: `New note with the gourd. “How’s your friend’s knee?” I wrote back he’s fine. Su Tang sent a cushion. For my friend.` },
          { say: "Your friend has good taste.", back: `He’s a hard man, my friend. Got a name to think of. If the pups found out that he’d a favourite leaf, he’d have to go and live in a cave. Heh. He’d take the pot with him.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}, eh? I went round the walls after. Good stone, rotten mortar. And I found their old guard captain sat on a step with his kit packed, waiting to be told to clear off. Know that step, I do.`, replies: [{ say: "What did you tell him?", back: `Told him the north side leaks and I’d want it done by first snow. He looked at me. Then he unpacked. That’s all you’ve got to say to ’em, kid. Give a man a leak.` }, { say: "Keep him on.", back: `Did already. Told him it was your order. You’ve been giving a lot of orders you don’t know about. They’re good ones. You’d like ’em.` }] }],
      arrival: [{ line: `So that’s {who}. I had the gate when they came up. First thing I look for’s whether folk stop on the last step and look back down. {who} did. Means there’s something down there. I didn’t ask.`, replies: [{ say: "And then?", back: `Then I said, “Soup’s on,” same as I say to all of ’em. Same as was said to me. Soup wasn’t on. I had to run round the back and get it on.` }, { say: "You looked back too.", back: `Heh. I walked down again. Got as far as the third bend, and the wind changed, and somebody was frying onions. There’s your grand destiny, kid. Onions.` }] }],
      wedding: [{ line: `I had the door at your wedding. Saw {who} come in, and you with a face like a lad who’s been handed a live bird. Got something in my eye. Both eyes. Bad hall, that, for dust.`, replies: [{ say: "I saw you blow your nose.", back: `That was a signal. To the, er. The other lads. *He digs about for his gourd and does not drink from it.* My mother’d have liked it. She’d have said the wine was thin and cried into it by the bucket.` }, { say: "Any advice, old man?", back: `Never been wed, have I. But I’ve stood outside a lot of doors, and I’ll tell you what the happy ones sound like. Somebody’s always looking for something, and somebody else’s always telling ’em where it is.` }] }],
      office: [{ line: `Heard you’ve sealed {who} in. Good pick. I’ll tell you how I know. I took a crate up to the new office, and {who} got up and grabbed the other end. Didn’t even look what was in it.`, replies: [{ say: "What was in it?", back: `Bricks. I do it to all of ’em. I’ve got the one crate. Been up and down those stairs so often, it’s on the staff.` }, { say: "You’ll look out for them?", back: `I’ve had the door rehung so it doesn’t bang. A bang makes you jump when you’ve a big job and you’re new to it. That’s about my whole knowledge of government.` }] }],
      realm: [{ line: `{realm}. Felt that one in my back teeth. I’d just got the pups down to sleep, all forty, and off you go like a siege. Took three songs and a story to settle ’em. I’m sending you the bill.`, replies: [{ say: "Which story?", back: `The one where the captain falls in the vat. They like the noise I do. *He leans over and thumps your shoulder, once, hard.* You came down in one piece, then. Good. That’s the bit I was singing about.` }, { say: "Sorry, old man.", back: `Don’t be. I’ve served under men who went up in the world, and you could tell, ’cause they stopped shutting the gate after ’em. You still shut it. Wipe your feet and all.` }] }],
      shadow: [{ line: `Went out and settled that lot in the dark yourself, I hear. Good. Now let’s see your hands. Both of ’em. Come on, I’ve got all night and a bowl of warm water.`, replies: [{ say: "Not a scratch, Captain.", back: `Hm. *He turns them over twice under the lamp.* Hm. All right. You’ve still got to sit there a bit, though. It’s for after. A fight goes on for about an hour when it’s done, and nobody ever tells you that.` }, { say: "I’ve skinned a knuckle.", back: `Knew it. Give it here. Skinned ’em on his teeth, did you? Best way. *The cloth is steaming, and he is being absurdly careful.* Next time take me. I’ll hold the coats.` }] }],
      ruling: [{ line: `Had the door at that ruling of yours. You know what I liked? You asked that carter to sit, and then you waited till he had. I’ve seen princes start talking while a man was still looking for the chair.`, replies: [{ say: "It’s only manners.", back: `That’s what I’m saying. He went out taller. He’d lost, and all. You told him no, and he shook my hand at the door like he’d come into money.` }, { say: "Was it the right ruling?", back: `Damned if I know. I was watching his boots. They came in ready to run, and they went out walking. I’d call that right. The rest’s for the clever folk.` }] }],
    },
    tables: {
      lost: [
        { line: `{who} had you at {game}, then. Pups are all talking. I told ’em any commander worth a damn loses a few at home. Keeps the furniture friendly.`, replies: [{ say: "I wasn’t losing on purpose.", back: `Heh. Never said you were. I said it to the pups. You I’ll tell straight: you got licked.` }, { say: "How are the pups taking it?", back: `Two of ’em have put their dumplings on you for next time. So you’d better buck up. They’re growing.` }] },
        { line: `Lost to {who}, did you? Come and sit. I’ve been beaten at {game} by a cook, an abbot’s aunt and a man who was asleep. You’re in good company.`, replies: [{ say: "Asleep?", back: `Snoring. His hand kept moving. I’d three days’ pay on it. I’ve never got to the bottom of that.` }, { say: "Pass the peanuts.", back: `There’s a man who’ll live. Take the big ones. I’ve been saving ’em at the back.` }] },
      ],
      won: [
        { line: `Beat {who} at {game}! About time somebody round here won something. Did you crow? You’re allowed a small crow. Then you help ’em look for their hat.`, replies: [{ say: "I crowed a little.", back: `Good lad. All the way to the gate, was it? I thought I heard a goose.` }, { say: "There was no hat.", back: `There’s always a hat, kid. Might not be a real one. Folk that’ve lost want something to go and look for.` }] },
        { line: `Saw {who} coming away from your table, after the {game}. Laughing. That’s how you tell if it was a decent win. I’ve seen men win a battle and not manage that.`, replies: [{ say: "It was a good game.", back: `Then set it up. Come on. I’ll have some of that. I could do with losing something that doesn’t matter.` }, { say: "Were you spying, old man?", back: `Guarding. Looks the same. You get a stool with guarding.` }] },
      ],
    },
    views: {
      luchen: `I’ve buried better swordsmen, and I never had one I’d less like to bury. He’ll run at anything, that kid. So I taught him to stop and tie his boots first. Ties ’em slow as you like. It’s bought him two breaths a fight. He thinks it’s about boots.`,
      shenlian: `She’s got a tongue like a rasp, and she’s up at all hours with other folks’ coughs. I took her some broth once. She said it was an insult to the bird. Then she wrote down what I’d put in it, and next day she’s giving it to the pups. She’d taken out the salt.`,
      xiewuyou: `Man’s got no weight on him. Eats like he’s paying for it. I used to watch his hands for the knife. Now I just see a fella who sat up one night when he was eighteen, scared stiff, and spelled a word different so a stranger could walk home. I leave him the bench by the fire.`,
      ruoxi: `Never seen anybody practise that hard that wasn’t being chased. I told her that. She did another hour. But she eats with us now. Sits on the end. And if there’s a pup without a seat, the end gets shorter, and she looks at the wall as if the bench did it.`,
      huaqian: `They made her out of a kid, same as they make soldiers, only they started younger and they skipped the part with the songs. She doesn’t know any. I’ve been humming on the wall, nights. Just loud enough. Last week I stopped in the middle, and I heard her do the next bit.`,
      sutang: `She’s got the whole mountain fed and nobody’s caught her sitting. I know a quartermaster when I see one. I’d have given ten good spears for that girl in my old company. I told her so. She said ten spears was about right, and did I want it salted or plain.`,
      mingyue: `Sleeps till noon and plays like she’s got her hand in your coat. I asked her for a marching song, a loud one. She played me the wind on the north wall. That’s all it was. Every lad I ever stood there with. I said that’s no good for marching. She said no, darling, that’s for after.`,
      baizhan: `Now there’s a man who checks his knots. Had him up for a week to show the pups how you load a cart, and he unloaded it four times. Four! They hated him. Then it rained, and theirs was the only dry flour on the road. He never said a thing. He just patted the cart.`,
    },
  },
  pastime: {
    kind: "chop",
    title: "The Winter Pile",
    place: "The woodpile, behind the gate",
    start: [
      `Grab an axe, kid. Winter’s coming, whatever the sky says. Three good logs each. You swing, I’ll stack and find fault.`,
      `Wait till it’s in the notch, then let the axe do it. You’re not cross with the tree. If you are cross, there’s a stump for that.`,
      `Forty pups and one stove. This is what being a commander is. Nobody puts it in the ballads. Mind your toes.`,
    ],
    mid: [
      `Wait for it. Wait. Axe doesn’t care what you want.`,
      `Gets narrower every cut, that notch. So do I, by evening.`,
      `Heels down. You’re not picking apples.`,
      `Hear that? That’s dry. That one’s a good night’s sleep.`,
      `Don’t hit it harder. Hit it later.`,
    ],
    splendid: [
      `Every one clean down the grain. *He strokes the flat of a split log.* That’ll burn till morning. I’ll put it by for the sickroom. That’s not wood, kid, that’s a present.`,
      `Heh! You’ve left me with nothing to say. I’d a whole speech about your elbows. I’ll have to use it on the pups.`,
      `Look at that stack. Straight as a parade. I’ve half a mind not to burn it. I’ll just stand here with my hands behind me and look at it till supper.`,
    ],
    fair: [
      `That’s a fire. Bit of a chewed one in the middle there, but it’ll burn same as the rest. I’ve known officers like that.`,
      `Fair pile. You rushed the one. Everybody rushes the one. It’s when you start thinking about the bath.`,
      `Not bad at all. I’ll do the splinters for kindling. Nothing wasted. That’s how you know I grew up poor.`,
    ],
    poor: [
      `Well, the tree’s all right. Tree’s had a lovely afternoon. *He takes the axe off you and gives you the tea instead.* Sit down before you have somebody’s eye out.`,
      `Kid, I’ve seen beavers do that quicker, and they’d no thumbs. Never mind. We’ll tell ’em it’s for smoking fish.`,
    ],
    talks: [
      {
        id: "hanfeng_p_pecker",
        line: `Hear that? Tock, tock, tock. There’s a woodpecker in my gate beam. Been at it a month. I built that gate to stop an army. I’ve shouted at it. I’ve hung a pan up. It uses the pan, kid. It’s made a better noise ever since.`,
        replies: [
          { say: "Shoot it, then.", back: `Got the bow out. He looked at me. He’s got a little red cap, like the drummer we had. *He scowls up at the beam.* So I’ve put up some soft pine beside it. Not for him. It’s just a post.`, later: `He’s took to the pine post, that bird. And there’s a missus. I’ve got the gate shut soft of a night till they’re done. The whole garrison’s on tiptoe for a pecker.` },
          { say: "He’s knocking to come in.", back: `Heh. Well, he can take his place in the queue. Everybody else I shouted at off that gate’s living here now. I’m not much of a guard, when you look at it that way.` },
        ],
      },
      {
        id: "hanfeng_p_bed",
        line: `Guess what I’m doing with this good plank. Building a bed. My feet’ve hung out over the end of every bed I’ve ever had. Barracks, inns, ditches. Forty-five years of cold toes. I measured it up last night, kid. Me, and then a foot over. Pure waste.`,
        replies: [
          { say: "Why now?", back: `Well. *He runs his thumb along the grain.* You don’t build a bed for a place you’re passing through. A cot you can leave. This thing won’t go out of the door. I’ve checked. I’d have to take the wall down.`, later: `Slept in it. Whole length of me. Woke up in the middle of the night, thought I’d died, my feet were that warm. Lay there till sun-up just wiggling ’em.` },
          { say: "I’ll do the carving.", back: `You carve? What’d you put? No dragons. I’d be up all night. *He thinks it over for some time.* Put a bit of millet. Just a stalk, down by the leg where it doesn’t show. My mother’d know it was there.` },
        ],
      },
      {
        id: "hanfeng_p_donkey",
        line: `I’ve got a donkey on approval. For the wood. Fella wants nine silver, and I’ve got seven, so I’m saving. She bites, she won’t go downhill, and yesterday she sat on a recruit. I’ve not taken to anybody so quick in years.`,
        replies: [
          { say: "I’ll lend you the two.", back: `You won’t. I drank every bit of pay I ever had, kid, for twenty years. This is the first thing I ever saved up for. Two more weeks. I’ve got it in a sock. I get it out and rattle it.`, later: `Nine silver! Counted it into his hand. She’s mine. She bit him goodbye. The pups want to call her Marshal, so there’ll be one round here that nobody argues with.` },
          { say: "Why won’t she go downhill?", back: `Fella says they sold her foal off down that road. So she’ll go up all day long, and she won’t go down. *He pats the axe handle, not looking at you.* I’ve told her we’ll do the wood from the top.` },
        ],
      },
    ],
  },
};
