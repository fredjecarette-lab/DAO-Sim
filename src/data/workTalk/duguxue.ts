import type { WorkWords } from "./types";

// Dugu Xue at work beside you: she has no indoor voice, and there is no indoors.
export const WORK_TALK_DUGUXUE: WorkWords = {
  id: "duguxue",
  threads: [
    {
      id: "duguxue_reports",
      title: "Good. Loud. Bites.",
      parts: [
        {
          line: `Shen Yi says a school’s got to send REPORTS. Home. To the parents. On paper! I did them last night. Nine. “Good.” “Loud.” “Bites.” Took me ten minutes. She read them, and she sat down. What’s wrong with “Bites”?`,
          replies: [
            { say: "Say something they do well.", back: `She does bite WELL. *She hacks at something.* Fine. Fine! Hu, eight years old. “Bites. Hangs on. Doesn’t let go when it hurts. I’d have her beside me on a bad day.” Is that better? It’s not SHORT.` },
            { say: "Nothing. I’d frame it.", back: `HA! That’s what I said! *She’s delighted for about a minute.* Shen Yi says a mother’s going to read it, though. At a table. With her hands all floury. I hadn’t thought of there being a table. Damn.` },
            { say: "Which one’s “Loud”?", back: `Which one d’you THINK? Barrel. You can hear him breathe from the gate. I can always tell where he is. *She slows down.* I like that. I like knowing where he is. Do you put that?` },
          ],
        },
        {
          line: { by: 0, say: [
            `I’ve done them again. Something they do well, you said. I’ve written till my arm hurts. I’ve fought all night and had less wrong with me. And I found out I know what they’re all scared of. All nine. I never sat down and learned that. When did I learn that?`,
            `I did them again. With the table in them. I thought about somebody reading it out, with flour on. I’ve written till my arm hurts. And I know what they’re all scared of, Sovereign. All nine. It just came down the brush. When did I learn that?`,
            `I put it. “I like knowing where he is.” I had to go and run round the wall after. Then I did the other eight. And I know what they’re all scared of, Sovereign. All nine. It just came down the brush. When did I learn that?`,
          ] },
          replies: [
            { say: "While you were teaching them.", back: `I thought I was teaching them to stand UP. *She thinks it over, upside down, because she’s stuck in a bush.* What’s Barrel scared of? Moths. You tell anybody and I’ll have your ears.` },
            { say: "Do you write that down?", back: `NO. By the Tomb, no. You don’t tell people that. I put, “Hold her hand by the well.” They’ll know. If they’re any good they’ll know. *Darkly.* And if they’re not, I’ll walk there.` },
          ],
        },
        {
          line: `Barrel’s dad wrote back. He can’t write, so he’s drawn it. It’s him, and it’s the wife, and it’s five more little barrels, and they’re all holding up the report. *She’s got it in her breastplate.* Then Six came up. She said, “Teacher, where did mine go?” She hasn’t GOT anybody. I’d sent it to the kitchen. I didn’t know where to send it.`,
          replies: [
            { say: "Send it to me.", back: `To you? *She’s gone completely still, which is alarming.* You’d read it. You’d sit at a table. ...There’s four of them, with nobody. You’d have to do four. You’d have to do the VOICE.` },
            { say: "What did you tell her?", back: `I said it’s gone to somebody important. She said, “Who?” I said it’s a SECRET. She went off as if I’d given her a pony. So now I need somebody important. By Thursday. *She looks you up and down.* You’ll do.` },
          ],
        },
        {
          line: `You stuck them up. On the council room wall! I came in about the lances, and there’s “Six. Quick. Folds things. Asks before she cries.” In between a treaty and a map. She came in with me. She stood under it with her hands behind her back, and she read it four times. I didn’t know where to put my FACE.`,
          replies: [
            { say: "What did she say?", back: `She said, “It doesn’t say what I’m bad at.” I said I couldn’t think of anything. And she went away, and she came back with a list. TWELVE THINGS. *She’s laughing, and wiping her nose on her glove.* It was a good list. She’d numbered it.` },
            { say: "I’d like one for the teacher.", back: `For ME? Who’d write that? *You tell her that somebody already has. It’s under the inkstand.* ...Is it short? *She’s gone red to the ears, and she’s walking backwards.* Is it “Bites”? I’m going to go and look at it. I’m not running. This is how I walk.` },
          ],
        },
      ],
    },
    {
      id: "duguxue_ballad",
      title: "The one where I die",
      parts: [
        {
          line: `There’s a song about me. There’s a man in the market selling it on a sheet. A copper! I bought one. I’m seven feet tall, I’ve got lips like a wound, and I die in verse nine. In a RIVER. I don’t even go near rivers.`,
          replies: [
            { say: "How do you die?", back: `For love! I see a prince ride by, and I go all pale, and I walk in with my sword on. *She stamps on a root till it breaks.* It’s a good sword. I’d never get it wet. Whoever wrote that doesn’t know me at ALL.` },
            { say: "Is it a good tune?", back: `...Yes. *With hatred.* It’s really good. I’ve been humming it since dinner. I hummed it at Yan Ming, and she did the low part. We drowned me twice.` },
            { say: "Who wrote it?", back: `“A Gentleman.” That’s all it says. I’m going to find him. I’m not going to HURT him. I’m going to stand in front of him, and I’m going to be five foot eight.` },
          ],
        },
        {
          line: `Found the Gentleman. She’s about sixty and she lives over a fishmonger. She’s blind as a boot. I said, “I’m Dugu Xue.” She said, “No, dear, she’s dead.” And she held out her hand for a copper.`,
          replies: [
            { say: "What did you do?", back: `Gave her a copper. *She’s baffled by it.* Then I said, “I’m not, though,” and she felt my face. All over, with her thumbs. She said, “Oh, that’s a much better nose.” She’s going to change verse two.` },
            { say: "Did you ask about the river?", back: `She says rivers SELL. She did one where the girl goes home and has soup, and she’s still got the whole bundle. She’s using them to wrap fish. *Pause.* I bought it. I bought all of them. It’s a nice song.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I go down there evenings now. The ballad woman. She says, all right, clever, if it’s not a prince and it’s not a river, how DO you go? And I’d got my mouth open, and I hadn’t got one. I’ve always had one, Sovereign. I’d a whole list. I couldn’t think of any I liked.`,
            `I go down there evenings now, and I hum and she does the words. She’s sick of drowning me. She says, all right, clever, so how DO you go? And I’d got my mouth open, and I hadn’t got one. I’ve always had one. I’d a whole list. I couldn’t think of any I liked.`,
            `I go down there evenings now, and I stand there being five foot eight. She says, all right, clever, so how DO you go? And I’d got my mouth open, and I hadn’t got one. I’ve always had one, Sovereign. I’d a whole list. I couldn’t think of any I liked.`,
          ] },
          replies: [
            { say: "Old. In a chair. Shouting.", back: `At WHO? *But she’s got her head on one side.* At you. You’d be in the other chair, and you’d have the good cushion. And I’d say, “That’s MY...” and that’d be it. Ha! *A bit later, gruffly.* Seven verses in that, easy.` },
            { say: "Leave verse nine blank.", back: `She can’t, she says, they’ll want their copper back. *She walks on a bit with her sword over her shoulders.* I liked it, though. When there wasn’t anything there. It was like looking over a wall, and it’s just all grass.` },
          ],
        },
        {
          line: `It’s out. The new one. I heard a boy whistling it up on the bridge. I’m five foot eight, and I’ve got a nose. And in verse nine I go down the market and buy a fish off a blind woman and argue about the price. That’s the END. That’s all that happens! They’re buying it!`,
          replies: [
            { say: "How many’s she sold?", back: `Two hundred! She’s had to get a boy in. People come up to me and say, “Did you get the fish?” Nobody’s ever asked me anything before. They used to cross over. *She’s got to go behind a tree for something.* I’m not. It’s hay. Shut up.` },
            { say: "And did you get the fish?", back: `Got it here. *She has. It’s in her belt, wrapped up in a song about a girl going home to soup.* I beat her down to four coppers and then I gave her six. You’re cooking it. I did all the hard part.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Hit it when it’s yellow. Not orange, YELLOW. You wait for orange, you’re just being rude to it.`,
    `Yan Ming says I hammer like I’m killing a snake. It is a snake. It’s going to be a sword later.`,
    `Give me the heavy one. No, the one you can’t lift. That one. Hello, you.`,
    `I like this. You hit a thing, and it gets BETTER. Nobody told me there was one like that.`,
    `Don’t touch it. It’s hot. It doesn’t look it. It’s black, and it’s just sitting there, WAITING for some idiot. I’ve been engaged to people like that.`,
  ],
  crafts: {
    mining: `Dark. Low roof. One way in. *Her hand’s on your sleeve.* I’m fine. You go in front, and you keep talking. Say anything. Say soup.`,
    logging: `I could do that in one. Stand back. *It takes two.* It had a KNOT. That doesn’t count.`,
    hunting: `I can be quiet. I’ve been quiet since the gate. *A whole hillside of pigeons gets up and leaves.* What? WHAT?`,
    foraging: `Is this one? Is THIS one? I’ve got eleven of these. That’s a stone. I like it, though. I’m keeping it.`,
    fishing: `I’ll stand here. This is as near as I go. You’ve got a rope round you? Good. I’ve got the other end. You didn’t notice, did you?`,
    farming: `So you put it in the ground, and you go AWAY? And you just trust it? *She has stood over it for an hour.* Nothing’s happened. I’m telling you, it’s dead.`,
    alchemy: `Does it blow up? What if you put that in? What if you put it ALL in? You never let me do the interesting ones.`,
    cooking: `I’ve chopped it. There was a table under there. There’s two tables now.`,
    scribing: `One line. One breath, no going back, and if you’re scared it shows. *She looks up, inky and astonished.* Why did nobody SAY it was a sword?`,
  },
  find: [
    `HA! What is it? I don’t care! Hold it UP! Everybody look at that!`,
    `Mine. I saw it. All right, you saw it. I saw you see it. Halves.`,
    `By the Tomb. *She actually whispers it. It can only be heard as far as the road.*`,
  ],
  level: [
    `You’ve got better! Just now! I was watching your feet, and they stopped being stupid!`,
    `That was GOOD. Do it again, and I’ll get in the way, and see if you can still do it.`,
    `You’re going to be horrible at this soon. I mean good. That’s the best thing I say to people.`,
  ],
  late: [
    `Dark’s all right if there’s somebody in it breathing. Keep doing that. Not so neat. Breathe like you’ve got a cold.`,
    `I don’t sleep much. I didn’t mind before. Now I mind if you go. So don’t. There’s a bit of pie.`,
  ],
  early: [
    `You’re UP! Good! I’ve been up for hours! I ran round the mountain! I came by your window twice. You sleep with your mouth open.`,
    `Sun’s not even got its boots on. Look at it. It’s pink. That’s the only time I’m having pink.`,
  ],
};
