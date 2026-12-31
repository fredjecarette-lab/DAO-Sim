import type { FriendWords } from "./types";

// Hua Qian in full: two to six words at a time, as if each one cost her. The guild is behind her; now she has a roof, twelve
// pupils who won’t be quiet, a feud over a pot, and is learning in deadly earnest how ordinary people live.
export const FRIEND_HUAQIAN: FriendWords = {
  id: "huaqian",
  game: "four",
  pick: `Stones. Dropped down holes. Four in a line. *She checks the holes for wires.* Clean. Sit.`,
  plays: {
    pitch: {
      in: [`In. Elbow was wrong. Still in. Annoying.`, `Two. You breathed out first. Saw that. Good habit.`, `Hm. Would’ve hired you.`],
      inHers: [`Two. Wasn’t aiming. Was looking at you.`, `In the mouth. Where they talk. Old joke. Guild joke.`, `That one had no poison on it. Checked.`],
      ear: [`The ear. *She walks over. Looks down the shaft.* Do that again. I’ll stand closer.`, `Three. You smiled before it landed. Never do that. Well. Do it here.`, `Narrow. Clean through. I’m not jealous. Slightly.`],
      earHers: [`Ear. Three. Twenty-two years of practice. For a vase.`, `Heard it go in. Shut my eyes for that one.`, `Three. The vase never knew.`],
      miss: [`Floor’s dead. Vase lives.`, `Wide. You thought about it. Don’t think.`, `Missed. I’ll say nothing. I’ll tell the crow.`],
      missHers: [`Dropped short. Somebody sneezed. *Nobody sneezed.*`, `Miss. Hm. Nobody’s hunting me for it. Nice.`, `Floor. Put that down as a warning throw.`],
      plan: [`It moves each round. Don’t throw where it was. People die of that. Vases don’t.`, `Ear pays three, mouth pays two. If you’re behind, go narrow.`, `Look at the lip, not the arrow. Arrow knows where it is.`],
    },
    four: {
      three: [`Three. Saw them line up. Thought they were friends.`, `You’ve one hole left to fill. I’m watching your hand.`],
      threeHers: [`Three down. One to go. Wouldn’t blink.`, `Three of mine. Somewhere in there. Find them. Quick.`],
      block: [`Hm. You put a guard on that door.`, `Blocked. Fine. Plenty of other windows.`],
      blockHers: [`No. That column’s mine now.`, `Shut. Try the next one along.`],
      slip: [`You had it. Four. Right there. You went and looked at the scenery.`, `Could have finished me. Didn’t. Is that a habit with you?`],
      plan: [`Middle column. Most lines run through it. Hold that and the rest is walking.`, `Two ways to win at once. Then one stone can’t stop both. That’s the whole trade.`, `Check what sits on top of your stone. You may be building me a step.`],
    },
  },
  claims: {
    day: [
      {
        line: `Won. So I choose. You carry the buns home. Both baskets. Through the front gate. In daylight. People will wave. You have to wave back. I’ll be on the wall. Enjoying it.`,
        pay: ["I’m good at waving", "Both baskets?"],
        back: `*She’s chosen the heavy ones.* Left hand higher. Smile at the old man. There. Nobody has ever looked less dangerous. I’m keeping that.`,
      },
      {
        line: `My prize. You sit still. Until the candle’s burnt to the pin. No papers. No petitions. I’ll do the listening for both of us.`,
        pay: ["Sitting. Look at me", "What if I get bored?"],
        back: `Your foot’s moving. *She puts her own foot on it.* Better. Bored is good. Bored means nobody’s on the roof but birds.`,
      },
    ],
    night: [
      {
        line: `Guild took a hand from whoever lost. I’ll take yours. *She lays it flat, palm up, and puts the end of her sash in it.* Pull. Slowly. I want to feel it in your wrist.`,
        pay: ["Slowly, then", "My wrist gives me away"],
        back: `There. *Two fingers, just where the vein is.* Like a rabbit. Over a bit of silk. I’m right here, you know. Warmer than silk.`,
      },
      {
        line: `Took off a knife for each round you lost. None left. *She’s frowning at an empty belt.* Didn’t plan for that. So. The belt, then. And you get to see what I wear under it. Look, before I change my mind.`,
        pay: ["Don’t change your mind", "You wore that all evening?"],
        back: `All evening. Where nobody lives to look. *Her ears have gone pink to the tips.* You lived. You’ve looked. Now come round this side of the table and be quiet.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "huaqian_g_jasmine",
        about: ["luchen"],
        when: { arc: "pa_dead_flies_live_contract" },
        line: `Chen Hua opened a lock. By herself. Took her all night. It was the larder. Lu Chen found her asleep in there with a ham. He’s proud. I’m proud. We’re not saying so to each other.`,
        replies: [
          { say: "What did you say to her?", back: `Said a real thief takes the small ham. The big one gets missed. She wrote it down. Lu Chen told her stealing’s wrong and then asked how the ham was. She’ll grow up strange. Good strange.`, later: `Chen Hua’s done the armoury lock. In daylight. Lu Chen shook the lock’s hand. I saw him do it.` },
          { say: "You make a good pair of teachers", back: `He does hearts. I do hinges. *She thinks about that longer than she meant to.* Don’t repeat it. He’d have it embroidered.` },
        ],
      },
      {
        id: "huaqian_g_window",
        about: ["qingxue"],
        line: `The Saintess asked for a lesson. Windows. How to come in by one. She opened it. Climbed in. Closed it. Wiped the sill. Then she left a note for the owner. An apology. For the draught.`,
        replies: [
          { say: "Whose window was it?", back: `Mine. *A pause.* The note’s on my wall. ‘Forgive the intrusion. Su Qingxue.’ Full name. Dated. I’ve been broken into by professionals. Never had one leave an address.`, later: `The Saintess came in by the window again. No note. No wiping. Left one white hair on the latch. She’s learning. Bit sorry about it.` },
          { say: "Would you hire her?", back: `For what? Guests would get up and thank her. *It comes very dry.* She’d be good at going out, though. Never saw anyone leave a room so straight.` },
        ],
      },
      {
        id: "huaqian_g_backwards",
        about: ["xiewuyou"],
        line: `Tea with Xie Wuyou. Good tea. But he won’t turn his back on me. I don’t turn mine on anyone. So when it was over, we both left backwards. Same door. Got stuck.`,
        replies: [
          { say: "How did it end?", back: `He bowed. I bowed. Heads hit. A clerk came round the corner with the soup and saw it all. *Her mouth goes very flat.* The clerk’s been promised a rise by both of us. Separately. He’ll be rich.` },
          { say: "You could just trust him", back: `Do. That’s the trouble. Trust him with my life. Not with the last word. If my back’s turned he gets the last word.`, later: `Turned my back on Xie Wuyou. Tried it. Four steps. He said, ‘Mind the stair.’ There was a stair. Hm.` },
        ],
      },
      {
        id: "huaqian_g_dressmaker",
        about: ["waner"],
        line: `Wan’er sent me a dressmaker. ‘You can’t wear black to a birthday, my little knife.’ He measured me. Found nine blades. Didn’t say a word. Took in the waist round them. Very good man.`,
        replies: [
          { say: "What colour is it?", back: `Red. *She says it like a diagnosis.* You’d see me from the next hill. From the moon. I put it on. Sat in the cupboard in it. For an hour. It has a pocket.`, later: `Wore the red one. Out loud. Across the whole yard. Wan’er cried and blamed the onions. There weren’t any onions.` },
          { say: "Whose birthday?", back: `Mine. Don’t have one. Pavilion never wrote it down. Wan’er said that’s ridiculous, and picked a day out of the air. The ninth. There’s going to be a cake. I’ve been told not to test it.` },
        ],
      },
      {
        id: "huaqian_g_herbs",
        about: ["shenlian"],
        line: `Shen Lian slowed my poison, once. I brought her herbs for it. Kept bringing them. She says her shelves are full. Says I may stop. I don’t know how to visit someone without a herb.`,
        replies: [
          { say: "Just go. Empty-handed", back: `With nothing in them? Both? *She looks at her hands as if they belonged to somebody careless.* What do I say. ‘I’m here.’ And then she says, ‘I can see that.’ And then what.`, later: `Went to Shen Lian with no herb. Stood there. She gave me a pestle. Ground things till dark. So that’s how it’s done.` },
          { say: "She likes the company", back: `She said that. In her way. ‘You’re blocking the light, child.’ But she’d moved the good stool. By the fire. Nobody else uses that stool. I asked the cat.` },
        ],
      },
      {
        id: "huaqian_g_grave",
        about: ["sutang"],
        when: { flag: ["hua_qian_turned"] },
        line: `You’re still dead. Upstairs. I reported it. Remember. Well. Su Tang’s got a grave for you. Behind the drying sheds. She charges two coppers to see it. Three if you want to cry.`,
        replies: [
          { say: "What’s in the grave?", back: `A boot. Not yours. She says it’s the thought. There’s a queue on feast days. Old man brings a stool. I went and stood at the back. Felt responsible. Paid the three.`, later: `Someone’s left plum wine on your grave. Good wine. Su Tang says business has never been better. Don’t walk past it. You’ll spoil it for them.` },
          { say: "Tell her I want a share", back: `Told her. She said the dead can’t sign for things. *Almost admiring.* I’ve killed for smaller sums. Not going to argue with her, though. She’s got a spade.` },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `Heard about {realm}. Yours now. Went ahead and walked the walls. Two bad gates. One good kitchen. Old locks. Someone will try it in the spring. I’ve left my name on the likely roof.`,
          replies: [
            { say: "You walked it alone?", back: `Alone’s quicker. Nobody saw. One dog. We came to an arrangement.`, later: `That realm of yours. Gates are mended. The dog’s on wages.` },
            { say: "Come and see it with me", back: `By the road? With horses? And a flag? *She turns this over like a strange fruit.* Fine. I’ll hold a corner of the flag.` },
          ],
        },
      ],
      arrival: [
        {
          line: `{who}’s moved in. Counted the footsteps. Favours the left. Sleeps badly, first week. They all do here. Too quiet. I leave a floorboard loose outside new doors. So they’ll hear that someone’s about.`,
          replies: [
            { say: "That’s kind of you", back: `It’s a floorboard. *She finds something to look at in the rafters.* Who did it for me? Mine creaked. My first month. I thought it was bad carpentry.` },
            { say: "And what do you make of {who}?", back: `Early. Ask me after soup. You can’t tell with people till they’ve been hungry and somebody’s passed the bowl.`, later: `{who} said good morning to the roof. Didn’t know I was there. Just in case, I think. I said it back. There was a scream.` },
          ],
        },
      ],
      wedding: [
        {
          line: `You married {who}. I was there. Top beam, east side. Good view. Threw rice. Overarm. Sorry about the priest. He’ll see again by the weekend.`,
          replies: [
            { say: "You could have had a chair", back: `Had one. Name on it and all. {who} did that. Didn’t sit. Took the name card, though. It’s in my sleeve. It’s very good handwriting.` },
            { say: "How are you about it?", back: `Fine. Checked. Lay on the roof and checked properly. There’s a sore bit. Small. It goes when you walk in. So. Walk in more.`, later: `Asked {who} what being married’s like. She said it’s mostly finding his socks. I’ve found your socks for years. Nobody gave me rice.` },
          ],
        },
      ],
      office: [
        {
          line: `Gave {who} a seal. Offices have doors. And drawers. And a chair with its back to a window. I moved the chair. Didn’t say. Just moved it. {who} will think the desk came like that.`,
          replies: [
            { say: "Anything else you moved?", back: `Lamp. So there’s no shadow on the paper from outside. And a biscuit tin into reach. That one isn’t security.`, later: `{who} found out about the chair. Left me the biscuit tin on the sill. With biscuits in. Fair trade.` },
            { say: "No one’s after {who}", back: `Not today. Sign enough papers and someone will be. It’s how I used to eat.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}. Felt it through the roof. Tiles hummed. My knives all turned to point at your door. All of them. Like geese. Had to go round and turn them back.`,
          replies: [
            { say: "Did it hurt your ears?", back: `No. It was low. Like somebody big, asleep in the next room. I’ve not slept so well since... I’ve not slept so well.` },
            { say: "Harder to kill now", back: `Much. *She sounds like someone whose garden’s come up.* I redid the sums. Gave up at the second page. Lit the brazier with them.`, later: `Been practising against how strong you are now. Used a cliff instead of you. Cliff lost. You’re still ahead.` },
          ],
        },
      ],
      shadow: [
        {
          line: `You went out and dealt with one of them. Yourself. In your good boots. That’s my work. *Nothing moves in her face.* I had the rope ready. I’d picked the tree.`,
          replies: [
            { say: "I wanted the air", back: `Then take the air. And me. I’ll stay ten steps back. You’ll never know. You always know. Fine. Five steps.`, later: `That rope I’d got ready. Not wasted. It’s a washing line now. Holds four shirts. Two of them are yours.` },
            { say: "Leave a few for you, then?", back: `One in three. That’s fair. I’ll write you a list. Tall ones are mine. They fall better.` },
          ],
        },
      ],
      ruling: [
        {
          line: `Watched you rule on that petition. From behind the banner. The one who lost didn’t look at the door on his way out. Or at you. He looked at his hands. He’ll be all right.`,
          replies: [
            { say: "You can tell from that?", back: `Angry men look at doors. Finished men look at you. Hands means he’s thinking what to do with them tomorrow. Learned it for worse reasons.` },
            { say: "Did I judge it well?", back: `Don’t know law. Knew what the Pavilion would have done. You did the other thing. *She nods, once, to herself.* You usually do.`, later: `The one from your hall. The one who lost. He’s bought a goat. I looked in. It’s a decent goat.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `{who} beat you. At {game}. Heard it from the cook, the cat and two gate guards before I’d got down off the roof. Do you want something done. *She lets you wait.* That was a joke. I do them now.`,
          replies: [
            { say: "It was a very good joke", back: `Practised on the cook. She dropped a tureen. So I slowed it down.` },
            { say: "What sort of something?", back: `Salt in the sugar. Left shoes only. I’ve a list for small crimes now. It’s a nicer list.` },
          ],
        },
        {
          line: `Lost to {who}. Good. You should do that. Man who never loses, people start waiting for it. I used to be paid by people like that.`,
          replies: [
            { say: "So losing’s a disguise?", back: `Best one there is. Wears well. Goes with everything.` },
            { say: "I was trying to win", back: `Oh. *A very long pause.* Then I’m sorry for your loss. Is that how you say it?` },
          ],
        },
      ],
      won: [
        {
          line: `You beat {who} at {game}. I heard you laugh. Two roofs away. Didn’t know what it was at first. Nearly came through the wall.`,
          replies: [
            { say: "Do I laugh so rarely?", back: `Loud, yes. I’ve a tally. Used to scratch attempts on that beam. It’s laughs now. You’re on eleven.` },
            { say: "You’re next, then", back: `Mm. Say it like that again. *She sets out her side without looking at it.* Never been threatened so politely.` },
          ],
        },
        {
          line: `Saw {who} in the corridor. Moving pieces about in the air. With one finger. That’s your doing. {game}, was it?`,
          replies: [
            { say: "Was {who} upset?", back: `Busy. There’s a difference round the eyes. You’ll be hunted by the end of the week. Properly. I approve.` },
            { say: "I’ll offer a second round", back: `Do. I’d want one. I did want one. I came back to your window for a hundred of them.` },
          ],
        },
      ],
    },
    views: {
      linyue: `Lin Yue sewed me up once. Didn’t ask who’d done it. Asked if I’d eaten. She hums when the needle goes in, so you’ll listen to that. I’ve known torturers and I’ve known physicians, and they’ve the same steady hands. Hers are the only ones I’ve ever gone to sleep under.`,
      waner: `Talks. All day. In capitals. Wan’er thinks I’m a tragic heroine. I’m a woman who can’t find her other glove. But she looked at me the first week and wasn’t frightened, and she wasn’t sorry for me either. She just moved up on the bench. You’d be surprised how few people move up.`,
      qingxue: `She used to look at me as if I’d been spilt. Now she brings two towels down to the yard. One’s mine. It’s got a corner folded so I’ll know. Su Qingxue would never call that friendship. She’d call it laundry. I’m all right with laundry.`,
      luchen: `Loud. Kind. Walks into things. If you made a man out of what the guild beat out of us, he’d be Lu Chen. I put flies in his boots to see if he’d get angry. He gave one a funeral. I had to leave. I’d something in my eye. It was the fly’s speech.`,
      hanfeng: `Han Feng’s the only one who hears me come in. Doesn’t look round. Just holds the gourd out sideways, at the height my hand will be. Never got the height wrong. I asked how. He said the draught gets shorter. We’re two old dogs who’ve worked for bad houses. We don’t bark at each other.`,
      shenlian: `Shen Lian. Sharp tongue. Warm kitchen. She told me what was in my blood, and how long, and she didn’t lower her voice to do it. I liked that. People go soft when you’re dying, and then you’re dying and you can’t hear them. She said, ‘Sit down, that’s nonsense, I’ll see about it.’ And she did.`,
      mingyue: `I don’t like bells. Told nobody. Ming Yue heard it. She hears things under things. Next evening she played with the low strings only, and she’d stuffed a stocking down the gong. Never said it was for me. She said the gong had a cold. I sat through the entire concert. Inside the room.`,
      yingxue: `Ying Xue came in out of the snow, sat down across from me, and didn’t speak for an hour. I didn’t either. Then she said, ‘Good talk,’ and she left. She meant it. So did I. We’ve another one booked. She’s bringing dried fish. I may say something about the fish.`,
    },
  },
  pastime: {
    kind: "bow",
    title: "Quiet Feet",
    place: "The pines, at dusk",
    start: [
      `Bow. Not my weapon. Makes a noise after. But it’s supper, and the cook’s bet me I can’t. Come on.`,
      `Forest. Now. While the light’s bad. Walk where I walk. You’re a very loud man, for a sovereign.`,
      `You take the bow. I’ll take the ground. Two of us, one supper. Never hunted with a second. Curious.`,
    ],
    mid: [
      `There. Print. Edge is still sharp. It’s close.`,
      `Next one. Look left. No. My left.`,
      `Long stride. It’s heard you. Told you. Loud.`,
      `Wait for the ring. Don’t chase it. Let it come to the arrow.`,
      `Three prints. That’s a sentence. It says ‘running’.`,
    ],
    splendid: [
      `One arrow. Didn’t feel a thing. That matters to me, now. *She pats the bow, once, like a horse.* The cook owes me a silver spoon.`,
      `You read all three prints before I pointed. I’d a word ready and never used it. Keep it. It was ‘good’.`,
      `Clean. Quick. You let your breath go exactly when I did. I was behind you. I could hear both.`,
    ],
    fair: [
      `Supper. A little scruffy. It went the long way round and so did we. Counts. Pot doesn’t ask how.`,
      `You lost the second print. Stood on it, in fact. Still got there. I’ve known people with worse nights and better boots.`,
      `Second try would’ve been prettier. But we’re eating. I’ve gone hungry on pretty.`,
    ],
    poor: [
      `Gone. It’s over the ridge, telling its wife. *She takes a wrapped bun out of each sleeve.* Always bring buns. Rule two.`,
      `Missed. The tree’s hurt. *She pulls the arrow out and rubs the bark with her thumb.* We’ll have turnips. I’ll tell the cook that it was enormous.`,
    ],
    talks: [
      {
        id: "huaqian_p_chair",
        line: `I’m saving up. For a chair. My own. Never owned something you can’t run with. There’s one at the joiner’s. Pear wood. Low. I go and look at it. He thinks I’m going to rob him.`,
        replies: [
          { say: "I could buy it for you", back: `No. *Very quick.* Want to have paid. In full. Want to carry it up the hill and be tired. Then you can sit in it. After me.`, later: `Got the chair. Carried it myself. Rested on it twice, on the way up. That’s what it’s for. Didn’t know a thing could help you carry itself.` },
          { say: "What makes it that chair?", back: `One arm’s worn. Someone sat in it for years and drummed their fingers. Nobody came for them. They just sat there and got old. I put my hand where theirs was. Fits.` },
        ],
      },
      {
        id: "huaqian_p_pot",
        line: `There’s a war on. Me and the cook. I borrowed her black pot. For a recipe. Page forty, fish with plums. Gave it back clean. She says I scrubbed off thirty years of flavour. I was being polite.`,
        replies: [
          { say: "Apologise to her", back: `Did. Left a new pot on her step. She sent it back with a dent in it. I sent it back without the dent. She’s hidden the ladles. I know where. I’m letting her have that.`, later: `Peace with the cook. She’s let me stir. One direction only. She stood behind me with a spoon the whole time. Most frightened I’ve been all year.` },
          { say: "Was the fish any good?", back: `*She thinks it over with great fairness.* Plums were good. Fish was a mistake that happened to the plums. I ate it all. You don’t leave evidence.` },
        ],
      },
      {
        id: "huaqian_p_pupils",
        line: `Twelve pupils. Behind the Shadow Hall. I teach quiet. One hiccups. Tall girl, Miao. Good hands, good eyes, and then, ‘hic’. I’ve tried fright. I’ve tried water. I dropped out of a cupboard on her. Worse.`,
        replies: [
          { say: "Give her the noisy jobs", back: `There aren’t any... *She stops on the path.* There are. Somebody has to be heard at the front while the rest go round the back. She’d be brilliant. She’d only have to stand there.`, later: `Miao did her first job. Stood at a gate. Hiccuped. Six guards came to look, and one brought her a drink. The rest of us walked in. She got the biggest bun.` },
          { say: "Does it matter so much?", back: `Used to. Guild had a girl who coughed. *She doesn’t finish that one. She holds a branch back for you.* No. It doesn’t matter here. I’ll go and tell her so. She’s probably practising. In the dark, poor thing, holding her nose.` },
        ],
      },
    ],
  },
};
