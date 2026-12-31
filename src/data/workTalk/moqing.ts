import type { WorkWords } from "./types";

// Mo Qing at work beside you: by smell and by ear, and never in a hurry to get to the point.
export const WORK_TALK_MOQING: WorkWords = {
  id: "moqing",
  threads: [
    {
      id: "moqing_obituary",
      title: "The late Mo Qing",
      parts: [
        {
          line: `The Court has sent me my obituary, young master. They keep one ready. It’s been in a drawer for two hundred years, and would I kindly look it over for errors? I had Hu Lin read it to me. I’m dreadfully dull. I fell asleep before I died.`,
          replies: [
            { say: "Put a joke in.", back: `Where? It goes from “venerable” to “lamented” without so much as a window. *He grinds away, thinking.* There’s a comma I might do something with.` },
            { say: "Send it back unread.", back: `Unread! With a note. “Not yet known at this address.” *He has to put down the pestle.* Oh, they’ll be so upset. They’ll have to look it up under etiquette.` },
            { say: "What does it leave out?", back: `Soup. *He says it at once.* Also the hens, and the barrel, and everyone I ever liked. It has got four pages on a comet. I hardly knew that comet.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I put in a joke. After “lamented” I put, “chiefly by the baker, to whom he owes ninepence”. It has come back from the Court with a slip. They’ve paid the baker. They paid him in gold, brother, with an escort. He thinks I’m dead. He has sent a wreath made of buns.`,
              `I sent it back, “Not yet known at this address.” They’ve replied. They beg my pardon for the intrusion, and ask if I’d be so good as to tell them when I expect to be in. It’s got a form with it. There’s a box for the hour.`,
              `I sent them a list of what was missing. Soup, hens, barrel, and thirty-one names. They’ve answered that they have no heading for it. They could do me “Livestock”. So I’m to go down to history, young master, as a man with a great many hens.`,
            ],
          },
          replies: [
            { say: "Who writes these letters?", back: `It’s one hand. A small one, with a cold; the paper’s wrinkled. *He runs his thumb down his own sleeve, as if it were there.* He signs himself Under-Clerk Deng. I don’t believe that anyone has ever written back to him before.` },
            { say: "You’re enjoying this.", back: `Enormously. I’ve read out other people’s ends for five hundred years, with a straight face. Nobody told me that one could argue.` },
          ],
        },
        {
          line: `Under-Clerk Deng has come in person. He’s about twenty. He walked up the ridge with my death in a leather case, and he found me upside down in the flour bin after a spoon. He took off his hat. I’ve never heard a boy so frightened of being too late.`,
          replies: [
            { say: "What did he want?", back: `To ask if it hurt my feelings. *He stirs, slowly.* He does all of them, you know. Every great man in the realm. He has a room with nine hundred drawers in it, and he’s never met one of us. I gave him an egg.` },
            { say: "What was the spoon for?", back: `That’s just what he asked! It was for the egg. He got out his pencil and he wrote it down. *Mo Qing is pink with pleasure.* I’m going to be accurate, brother. As far as the spoon.` },
          ],
        },
        {
          line: `It’s finished. Deng and I did it together. It’s one page. There’s soup on it, really on it; he’s left the stain, and drawn a ring round it, and put “see left”. I said, “Now let’s do yours.” He told me that he hadn’t done anything. So we’ve left him a drawer.`,
          replies: [
            { say: "What does yours say, at the end?", back: `“He is survived by a teapot.” I’m very satisfied with that. I’ve told the teapot. *A tick or two of the fire.* It took it hard. I had to say that there was no date on it.` },
            { say: "Has Deng gone back?", back: `On Thursday. He writes. He’s got as far as putting in one of his own already, “Once climbed a mountain.” I sent back a correction. “Twice.” He’s coming for the noodles.` },
          ],
        },
      ],
    },
    {
      id: "moqing_song",
      title: "The last line",
      parts: [
        {
          line: `Somebody sings below the ridge, at five in the morning. It’s a song about a goat. It’s got four lines to a verse, young master, and he sings three. Then he stops. I’ve been lying there for eleven days, waiting for that goat to come home.`,
          replies: [
            { say: "Shout down and ask.", back: `At five in the morning? In a nightshirt? *He considers.* I’ve got a good voice for it. It used to be said that I could curdle a treaty.` },
            { say: "Make up the ending.", back: `I have. I’ve done forty. In thirty-eight of them the goat comes to a bad end. I hadn’t known that about myself. *He sniffs the pot.* It was a shock.` },
            { say: "Follow him.", back: `A pursuit! By ear, on a wet path, by a man of seven hundred, before breakfast. *He has already begun rolling up his sleeves.* I shall need biscuits.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I shouted. I leaned out at five, and called, “WHAT BECAME OF THE GOAT?” There was a crash. Then a person running. Then a bucket, by itself, for a long way. I’ve heard no singing for three days. I feel terrible, brother. I’ve gone and killed it.`,
              `I tried it out on him. I leaned from the window at five, and when he got to the gap I sang him my fourth line. It was the thirty-ninth, a kind one. There was such a silence. And a voice said, “No, sir, that’s not it.” And then he went on with his bucket!`,
              `I followed him. I got as far as the bent pine. There are two paths there, and he took both of them, by the sound of it. I sat down and ate the biscuits. He came by again at six, going up, and said, “Morning, sir. You’re out early.” I said that I was.`,
            ],
          },
          replies: [
            { say: "So who is it?", back: `He’s got a bucket on each side, and he favours the left foot. The coal or the slops. *He tilts his head, listening to it over again.* Coal. It was a dry sort of rattle. I ought to have known; one never listens to a rattle.` },
            { say: "It’s only a goat, brother.", back: `That’s what they said about the comet. *He’s perfectly solemn, and then he isn’t.* No, but three lines! It’s like a stair with one step gone. One’s foot goes on feeling for it all day.` },
          ],
        },
        {
          line: `It’s Old Ku, with the kitchen coal. I waited for him with a cup of tea. I said, “Why do you stop there?” And he thought about it. He said, “That’s where I get to the door, sir.” Thirty years, brother! It’s exactly three lines from the shed to the kitchen!`,
          replies: [
            { say: "Then what’s the fourth line?", back: `He doesn’t know! *He throws up both hands, and there’s powder everywhere.* His mother sang it carrying water. It was three lines from their well to their step. He’d always supposed that it was how the song went.` },
            { say: "Move the door.", back: `I asked the cook. He said no. I asked if he could move it by one line. *He sighs.* There’s no poetry in that man. It’s all gone into the gravy.` },
          ],
        },
        {
          line: `We’ve settled it. This morning I met Old Ku by the shed, and I took one of the buckets. And when we came to the door we didn’t go in. We went on past it, as far as the pump, singing. Neither of us had any words. We went, “La.”`,
          replies: [
            { say: "And the goat?", back: `She got home. *He’s sure of it.* It was a very good “la”. Ku stood there by the pump with his mouth open for some time. Then he said, “Well, I’m blowed.” We were late with the coal, and breakfast was cold, and I couldn’t explain it to a soul.` },
            { say: "Will you do it tomorrow?", back: `At five. I’m down for the left-hand bucket. *He flexes his fingers, which are black.* Hu Lin has asked why there’s coal on the star charts. I’ve told her it’s a new sort of cloud.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Don’t look at it, sniff. There. It was grass, and now it’s sorry that it was ever grass. That’s when you put in the root.`,
    `I was thrown out of my first alchemy hall. I’d made a pill that did nothing at all. It’s extraordinarily difficult. They hadn’t the wit to be frightened.`,
    `Hear that? It’s gone from a mutter to a grumble. If it clears its throat, brother, get behind something.`,
    `A pinch, the book says. Whose? I’ve known men with hands like shovels. I’ve known a duchess who could pinch you a single grain, and did, at funerals.`,
    `This one’s for sleep. I test them on myself. I’ve never once been able to tell you how it went.`,
    `The cauldron likes you. She doesn’t spit when you’re here. I’m not hurt. I’ve only known her for a century.`,
  ],
  crafts: {
    mining: `It’s ringing hollow, over there by your knee. Either it’s a seam, or we’re about to call on somebody.`,
    logging: `Tell me when it’s going to fall. No, on second thoughts, don’t. ...That was closer than I like. Do let’s have another.`,
    foraging: `Something here smells of pepper and wet dog. I want it. I’ve no idea what it’s for.`,
    hunting: `He’s behind the second bush, and holding his breath. So are you. I’m the only one here who’s breathing, and I feel rather rude.`,
    fishing: `There’s one looking at your hook. He’s been told about hooks. He’s thinking that it can’t be as bad as his uncle said.`,
    farming: `One can hear cabbages, on a warm night. They creak. It’s like sleeping next to a very small ship.`,
    forging: `Two hammers, and a bit of a hiss, and somebody humming who doesn’t know it. That’s you, brother. Don’t stop.`,
    scribing: `I’ll dictate. “Beware of...” Leave a gap there. They can fill it in for themselves. It’ll be far more accurate.`,
    cooking: `A touch more salt. I haven’t tasted it. I heard you being careful.`,
  },
  find: [
    `Stop. What’s that? It went “tink”. Nothing on this mountain goes “tink”. Dig, dig, I didn’t foresee this one at all!`,
    `Oh, that’s old. Put it in my hand. ...Somebody was fond of this. It’s all worn away on the one side.`,
  ],
  level: [
    `You’ve stopped counting under your breath. When did that happen? I was just going to correct you, and there wasn’t anything there.`,
    `I’d been saving up a remark for the day you got that right. I’ve had it for weeks. And now I’ve forgotten it. Well done.`,
  ],
  late: [
    `The owls have changed over. That’s the second shift, he’s got a cold. You ought to be in bed, young master. So should I. Is there any of that left?`,
    `They’re all out tonight. I can feel it on my forehead. Don’t look up yet, finish your row. They’ll wait; they’re paid by the hour.`,
  ],
  early: [
    `You’re early. I know, because the bread isn’t. Stand there a moment, just by the door. It’s about to be worth it.`,
    `Good morning. I’ve told Hu Lin that it’ll be fine all day. She’s gone back for her boots.`,
  ],
};
