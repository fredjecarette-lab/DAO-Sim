import type { WorkWords } from "./types";

// Han Feng at work beside you: he was passing. He's brought two cups.
export const WORK_TALK_HANFENG: WorkWords = {
  id: "hanfeng",
  threads: [
    {
      id: "hanfeng_mother",
      title: "The oldest recruit",
      parts: [
        {
          line: `Got a problem. New pup’s mother’s turned up. Followed him up the mountain with a bundle. I said, visiting’s on rest days. She says, “I’m not visiting.” And she got in the line, kid. Sixty-one years old. Third from the left.`,
          replies: [
            { say: "What did you do?", back: `What could I do? I said, “Left turn.” She turned left. Better than he did. *He spits out a bit of grit.* I thought, she’ll be gone by noon. That was Monday.` },
            { say: "Send her home, gently.", back: `Tried it. Took my cap off and everything. She looked up at me, she’s about so high, and she says, “Have you eaten?” I’d a whole speech. I’d practised it on a post.` },
            { say: "Let her stay in line.", back: `It’s not a tea party! *He works for a bit, with a good deal of noise.* She did forty press-ups. I counted. I wasn’t counting for her, I was just counting, and she was there.` },
          ],
        },
        {
          line: { by: 0, say: [
            `She’s not gone. That mother. I marched the lot of ’em up to the snow line to shake her off, and I looked round at the top, and there’s two lads being sick and her holding their hair. She’d brought ginger.`,
            `She’s still here. That mother. She’s fed me four nights running. I go in to tell her to pack, and I come out with a bowl. I’ve put on weight, kid. I’ve had to let the belt out.`,
            `She’s up to sixty. That mother. The lads won’t stop before she stops, see, they’re ashamed to. Best squad I’ve got. Half of ’em can’t lift their arms.`,
          ] },
          replies: [
            { say: "What does her boy say?", back: `Won’t look at her. Ears like two lamps. Lad came four hundred li to be a man on his own, and he’s got his mam in the next rank, telling him to tuck his shirt in. I’d want to die. I told him so. Didn’t help.` },
            { say: "Have you asked her why?", back: `Thought I knew. Thought, she can’t let go of him. *He scratches his neck.* Then I saw her with the spear last night. By herself, with nobody by. She wasn’t looking round for any lad.` },
          ],
        },
        {
          line: `Asked her. “Madam, d’you want your boy back?” She laughed. She says, “I’ve wanted to do this since I was nine. I’d the farm, and then I’d him. He was the last thing in the way, bless him, and then he goes and leaves the gate open.”`,
          replies: [
            { say: "So he wasn’t followed.", back: `He was not. He was just in front. *He starts to laugh, down in his boots.* I told the lad. You’ve never seen a face like it. All that shame, and then nowhere to put it. He says, “She never SAID.” I said, did you ever ask?` },
            { say: "Can she fight?", back: `Can she fight. Fifty years of pitching hay. She put Ox on his back, and said, “Up you get, love.” I’ve moved her. Second from the left.` },
          ],
        },
        {
          line: `She passed out this morning. No, passed OUT, with a badge on. Top of the squad. Lad was second. Their names went up on the board, one under the other, and he stood there and read ’em, and he says to the whole yard, “That’s my MOTHER.”`,
          replies: [
            { say: "What did she say?", back: `Told him to tuck his shirt in. *He’s got something in his eye, and he glares at you till you look somewhere else.* It was tucked in. She just wanted to.` },
            { say: "Where will you post her?", back: `North gate. Nights. She asked for it. I said it’s cold up there, and she says, “Is it quiet?” I said it’s the quietest spot on earth. “Ooh,” she says. Forty years, kid. Never had a minute.` },
            { say: "Will there be more of them?", back: `Three so far. And a gran. *He stares off down the road like a man watching weather.* They’ve heard. God help the Heavens, kid, if that lot ever get marching.` },
          ],
        },
      ],
    },
    {
      id: "hanfeng_tooth",
      title: "Nothing wrong with it",
      parts: [
        {
          line: `What’re you looking at? ’S not swollen. I always chew on that side. I’ve been chewing on that side since Tuesday. There’s nothing up with the tooth. What tooth? Shut up and dig.`,
          replies: [
            { say: "Let me see it.", back: `You will not. *He’s backed up against something solid.* I’ve let men get at me with axes. That’s a clean, honest sort of thing. That’s not some fella coming at your FACE with a little hook.` },
            { say: "Have a biscuit.", back: `Not hungry. *He looks at the biscuit with real grief.* What’s in it? Nuts? ...You’re a hard man, kid. There’s a mean streak in you that they never put in the reports.` },
          ],
        },
        {
          line: `Tooth’s fine. I’ve had cloves on it. I’ve had pepper, I’ve had gunpowder, and I’ve had a string on it with the other end round a door. Then I stood there and guarded that door for three hours, so nobody’d open it.`,
          replies: [
            { say: "All night, with the string?", back: `Lu Chen came by. Says, “What are you doing, Senior?” I said sentry duty. He says, “Can I help?” So he stood there as well. *Darkly.* He leaned on the handle once, and I saw my whole childhood.` },
            { say: "You’ve gone the shape of a turnip.", back: `It’s the light. *He turns his other side to you.* That’s my good side. Always has been. I’ll just stand like this till spring.` },
            { say: "I’ll go with you.", back: `Go where? Nobody’s going anywhere. *Quite a long time goes by.* ...Would you, though? Only so far as the door. I’m not saying that I’m going. I’m saying, if I was.` },
          ],
        },
        {
          line: `Went. All right? Sat in the chair and everything. There was a girl in the next one, about seven, having the same done. And she says, “Are you frightened?” And I says, no. And she says, “You’re holding my hand.”`,
          replies: [
            { say: "And were you?", back: `I was. Don’t know when I’d got hold of it. She’d a good grip. *He flexes his fingers.* She says, “It’s all right. You can squeeze.” I’ve been told that by surgeons, kid, and I never believed one of ’em.` },
            { say: "Who went first?", back: `She did! Never made a sound. So then I’d got to, hadn’t I? I’ve been out-braved by generals, and that’s politics. This was the real thing. She’d bows on her shoes.` },
          ],
        },
        {
          line: `Here. Look at that. *He’s opened his palm. There’s a paper twist in it, and in the twist there’s a tooth the size of a die.* Root and all. The girl’s got hers in one too. We swapped addresses. And I’ve had a nut.`,
          replies: [
            { say: "How was the nut?", back: `*He shuts his eyes.* I’d forgot. On BOTH sides, kid. I went right through the bag. I’ve been a miserable old goat since autumn, and it wasn’t character at all. It was a tooth.` },
            { say: "What will you do with it?", back: `She says you put it on a roof and make a wish. So I went up. In the dark, bad knee and all. Couldn’t think of one. Sat there an hour. Good view. *He puts the paper back in his pocket.* I’m keeping it by. In case one comes up.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Tap it first. *Tock.* Hear that? That one’s sulking. Leave it. Go in where it sounds like it wants company.`,
    `Don’t fight the rock, kid. It’s been sat there since before there was anybody to be cross with. Just ask it to move over.`,
    `Stop every hundred. Straighten up. Look at something far off. I know there’s nothing far off down here. Look at it anyway.`,
    `I like it down a hole. One way in, one way out, and I’m sat in front of it.`,
    `That’s a nice bit of vein. You don’t tell ’em so. They get above themselves, and then you’re through to somebody’s cellar.`,
  ],
  crafts: {
    logging: `Watch where it wants to fall, not where you want it to. Works for drunks as well.`,
    foraging: `I’ve eaten that one. That one, too. That one I ate in a siege, and we don’t talk about it.`,
    hunting: `Shh. He’s just over the ridge. He’s had his breakfast, he’s in a good mood. Seems a shame. ...Well, he’s started it now.`,
    fishing: `Best job in the world, this. You sit on your backside, and if anyone asks, it’s work.`,
    cooking: `Fat first, then the onion, then you keep your trap shut and let it get on with it. Everybody pokes. Don’t poke.`,
    alchemy: `Everything I’ve drunk came out of a pot like that, and I never once asked. Smells about right. What’s it do? No. Don’t tell me.`,
    forging: `Hit it like you mean it, and then stop. It’s the stopping they never learn.`,
    farming: `Mother’d have had this lot in rows by breakfast. Bend your knees. Not like that. Like you’re sorry for it.`,
    scribing: `Give us the big brush. The little one makes me feel like I’m threatening it.`,
  },
  find: [
    `Hold up. Don’t shout. *He’s covered it with his cap.* Right. Have a look round. Anybody see that? Good. Now you can shout.`,
    `Heh. Look at you. Twenty years I’ve been kicking stones about, and I never kicked one that did that.`,
    `Well, I’ll be... That’s going on the mantel. Kid, we’ve got to get a mantel.`,
  ],
  level: [
    `There. Felt that, did you? That’s your hands telling your head to go and sit down. ’Bout time.`,
    `You’ve got better. I’m not saying it twice. *A bit later.* You have, though.`,
    `Saw that. Nice and quiet. That’s how you do it. Lads who are any good never look up to see who’s watching. I was watching.`,
  ],
  late: [
    `Go on, sit. I’ve got this side. I’m used to being up. You’re only putting it on.`,
    `This is when they’d come, the bad ones. Hour like this. Nobody’s come. *He sounds almost pleased.* Have the last of the tea.`,
  ],
  early: [
    `You’re up. Good. There’s porridge. I made it. You could shoe a horse with it, but there’s an egg.`,
    `Best bit of the day, this. No one’s made a mess of it yet. Give it ten minutes. There’s forty of ’em coming.`,
  ],
};
