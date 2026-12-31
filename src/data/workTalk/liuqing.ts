import type { WorkWords } from "./types";

// Liu Qing at work beside you, with her sleeves tied back: someone’s love letters keep coming to the wrong door, and an old
// gentleman at the long table has mistaken her for his daughter.
export const WORK_TALK_LIUQING: WorkWords = {
  id: "liuqing",
  threads: [
    {
      id: "liuqing_letters",
      title: "Dear Miss Qiu",
      parts: [
        {
          line: `I’ve had a love letter, patron. It isn’t for me. It’s for a Miss Qiu, who sells gloves, and the post boy can’t read a hook. ‘Your eyes are like two eyes.’ I’ve been thinking about it all morning. What does one DO with that?`,
          replies: [
            { say: "Send it on to Miss Qiu.", back: `As it is? My dear, it’s got gravy on it. *She has it out again; she’s smoothing the corner flat.* I couldn’t let a man go out like that. I’d stop a stranger in the street, and do up his collar.` },
            { say: "Correct it.", back: `Would that be very wrong? One word. Two. *You notice that there’s red ink on her thumb already.* Shall we say I’ve made a small suggestion about the eyes.` },
            { say: "Keep it. It’s perfect.", back: `Isn’t it? ‘Like two eyes.’ I had three hundred poems off men who’d been to the Academy, and they said almonds. *A hum that goes up and doesn’t come down.* But it’s hers, you know. She ought to have it.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I did up his collar, patron, and I sent it on. And he has written again! To the wrong door again! He’s copied my commas. There’s a whole new paragraph with a moon in it. I’m so proud. I’m a little worried about the moon.`,
            `He’s taken my suggestions, patron. All of them. He writes to the wrong door on purpose now, with a wide margin. ‘Dear Madam, is this better?’ And there’s a moon in it. I’m so proud. I’m a little worried about the moon.`,
            `I sent it on just as it was, patron, with a line to him, to say where it had been. He wrote back to ME. ‘Madam, was it any good?’ He’s asked for lessons. He’s put a moon in it. I’m a little worried about the moon.`,
          ] },
          replies: [
            { say: "Teach him properly.", back: `I’ve been doing it at breakfast. The pause. The unfinished line. He learns so quickly! By Thursday he’d have had ME looking out of a window. He’s an apprentice cooper, patron. He’s nineteen. He’s got ears.` },
            { say: "What does Miss Qiu say?", back: `Nothing. Not a word in a week. I’ve looked in on her shop. I bought four pairs. *She holds up a hand in a truly hideous yellow glove.* She was reading one of his behind the counter, and frowning at it like a bill.` },
          ],
        },
        {
          line: `I’ve done something dreadful. I sat down next to Miss Qiu at the noodle stall. She was crying in her soup. ‘He used to write me such stupid letters,’ she said. ‘And now they’re lovely. So I know that he’s got somebody else.’`,
          replies: [
            { say: "You are the somebody else.", back: `I know! I wanted to get beneath the table! *She’s chopping at the wrong end.* I’ve broken up two marriages and a treaty, patron, in my time, and I was paid for it. I never did it with commas.` },
            { say: "She liked the two eyes.", back: `She’s got it by heart. She recited it to me, with her nose running. And I’d taken it OUT, my dear. I changed it to a pool at evening. I should be locked up.` },
            { say: "Tell her everything.", back: `And have her know that a woman of my trade was in his pocket all along? No. It’s got to be mended from his end. He’s got to be made stupid again. *She sighs.* By Saturday. It took me four years to manage it.` },
          ],
        },
        {
          line: `I told the boy that he was cured, and he mustn’t write to me again. He was so upset that he forgot everything I’d taught him. This one went to the right door. She showed it to me. ‘I like your hands. They’re a bit rough. I made a barrel.’`,
          replies: [
            { say: "What did she answer?", back: `She shut the shop, patron! At noon! She ran down Cooper’s Row in one yellow glove. I’d a very good view, from a doorway. *She’s got the other one on.* She’d dropped it. I shall have to give it back, I suppose.` },
            { say: "“I made a barrel.”", back: `I know. *She puts down what she was doing.* I had eighteen years of men telling me what I was like. Not one ever told me what he’d done that day. I’ve been walking around with that barrel ever since.` },
            { say: "I like your hands, too.", back: `*She looks at them, and there’s mud to the wrist and a blister coming.* ...Say it worse, my dear. No, really. Leave out the voice. *You do.* Oh, there. That one got in.` },
          ],
        },
      ],
    },
    {
      id: "liuqing_father",
      title: "Late home",
      parts: [
        {
          line: `There’s an old gentleman who comes to my long table on market days. Mr Shi. Yesterday I poured for him, and he looked up and said, ‘And what time do you call this?’ He thinks that I’m his daughter, patron. I’m called Little Plum. I’m grounded.`,
          replies: [
            { say: "What did you tell him?", back: `I said, ‘Sorry, Papa.’ It simply fell out. I’ve been a widow, a nun and a Persian, my dear, for money, and I never slipped into anything so quickly in my life.` },
            { say: "You could put him right.", back: `I could. I’d my mouth open to. And he moved over on the bench, and he’d kept me half of his bun. *She has gone after a weed as if it had insulted her.* It was a perfectly ordinary bun.` },
            { say: "What had you done?", back: `I’d been out past the lamps, with no shawl, with that Wen boy. He was furious. *Slowly it’s becoming a smile.* Nobody was ever cross with me for being out in the cold. They only minded if it got on the dress.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Mr Shi again. ‘Sorry, Papa’ has got me into deep water, my dear. I’ve been forgiven. I’m to help him choose a hat. I had the Governor’s wife waiting for a word about a murder. I was in a hat shop until four.`,
            `Mr Shi again. I did try to tell him, my dear. I said, ‘I’m not your Plum, sir.’ He patted my arm. ‘You always say that when you’re sulking.’ So I helped him to choose a hat. The Governor’s wife was kept until four.`,
            `Mr Shi again. We’ve had it out about the Wen boy, my dear. I’ve promised to give him up. I was rather sorry to. Then I helped Papa choose a hat, and the Governor’s wife had to wait until four about her murder.`,
          ] },
          replies: [
            { say: "And is there a real Plum?", back: `That’s what I ought to have asked first. *She works along to the end of the row before she goes on.* I’m supposed to be good at this. I looked everywhere, except at the thing I didn’t want to find.` },
            { say: "You’re fond of him.", back: `He blows on my tea. He forgets that I’m thirty-one, and he blows on it, and hands it over. *She turns her face to the wind.* My own father could count, patron. That’s about all that I remember of him.` },
          ],
        },
        {
          line: `There’s a real one. Plum. Forty-four, she keeps bees up in Cinnabar Valley. She married the Wen boy. Papa said that if she did she needn’t come home, and she hasn’t, for twenty years. I’ve got her address in my glove. I’ve had it there since Tuesday.`,
          replies: [
            { say: "Write to her.", back: `Yes. *She doesn’t move.* And then I’m a woman in a nice dress who pours for him. It’s only a hat and half a bun. I’d not have believed how hard I should hang on to half a bun.` },
            { say: "He’d forgive her now.", back: `He already has. He’s forgiven ME, three times, for exactly that. She ought to have been there. *A short breath.* I’ve been taking delivery of somebody else’s post, haven’t I? I don’t seem to learn.` },
            { say: "You needn’t send it.", back: `You mean that kindly, and it’s what I came out here hoping that you’d say. *She draws the paper out, looks at it, and hands it to you.* So you had better post it, my dear. Go on. Before I’m clever.` },
          ],
        },
        {
          line: `She came. Plum. Big, sunburned, with honey on her cuffs. She stood there, and he looked up and said, ‘Good evening, miss. Have you met my daughter?’ And he meant me, patron. He was so proud. He had hold of my sleeve.`,
          replies: [
            { say: "What did you do?", back: `I said, ‘Papa, this lady’s come a very long way, and she’s cold.’ And I got up. That’s all. She sat down where I’d been. He looked at her for ever so long. Then he broke his bun in half.` },
            { say: "And Plum, what did she say?", back: `She said, ‘I’m late, Dad.’ In front of the entire table. And he said, ‘I should think you are!’ *She has to stop, and look at the sky.* I went and counted the spoons. I’d somebody to see about a murder.` },
            { say: "You gave him up.", back: `I lent him back. They’re both coming on market day, and I’m to be there. She’s decided I’m a cousin. *A hum, and it’s a real one, off the note.* I’ve been told to bring a shawl.` },
          ],
        },
      ],
    },
  ],
  own: [
    `One lets out the line, one looks at something else, and one waits to be told everything. I could have saved Madam Rong a fortune in teaching.`,
    `He’s nibbling. Mm. He’s heard that it’s a trap, and he’s heard that it’s delicious. I do know the type.`,
    `The river doesn’t want me to say anything, my dear. You’ve no idea what a holiday it is.`,
    `I always throw the first one back. I like to see one of us get away with it.`,
    `Take your shoes off, patron. There’s nobody here but a heron, and I’ve got something on the heron.`,
    `I’m not asleep. I’m being mysterious with my eyes shut. ...Was that a bite?`,
  ],
  crafts: {
    foraging: `This one’s for sleep, this one’s for courage, and that one’s a dandelion. I’ve sold all three to the same general.`,
    mining: `In the dark, on my knees, with a hammer. If my old guests could see me, patron, half would weep and the rest would pay double.`,
    hunting: `I can’t shoot, but I can tell you what he’s thinking. He’s thinking about his supper. So am I. It’s been a great bond between us.`,
    cooking: `You’re letting it catch, my dear. Don’t stop on my account. The crust is the only part I’ve ever trusted.`,
    alchemy: `It smells of orchids and bad decisions. I wore that at twenty-two. Don’t get it on your collar, or you’ll be followed home.`,
    scribing: `Such an honest hand. It leans forward a little. Shall I tell you what that means? No. You’d straighten up.`,
    farming: `I’ve dirt beneath every nail, and I gave up a baroness for it. Shall we do the next row? I think these ones like me.`,
    logging: `You take your shirt off for it, and you say that it’s the heat. I’ve heard better stories, patron. I haven’t seen a better one.`,
    forging: `One should strike while it’s hot, they say. In my trade you let it cool, you admired it, and then you mentioned a price.`,
  },
  find: [
    `Oh, my dear. Put your thumb over it and look bored. Now tell me I’m the prettiest thing you’ve found today, and we’ll both know that you’re lying.`,
    `Mm! I know three collectors who would sell their mothers. I’ve met the mothers. Two of them would make a profit.`,
    `Well, look who was hiding. Come along out, darling. We don’t bite. We’re only going to talk about you for weeks.`,
  ],
  level: [
    `You didn’t have to think, that time. I saw it. It went by like a fish beneath a boat.`,
    `Shall we say that you’ve improved? I’d say more, but I’m told that flattery’s what I do for a living.`,
    `There, patron. That’s worth charging for. Do it again, slowly. I wasn’t looking at your hands.`,
  ],
  late: [
    `This is the hour I like. The last guest’s gone, nobody’s being charming, and there’s one lamp. Move up, {name}.`,
    `I ought to tell you to go to bed. Three reasons come to mind. I’ll just hum, shall I, until they’ve gone away.`,
    `My paint came off hours ago. You’ve been looking at the plain one since supper, my dear, and you haven’t said a word about it.`,
  ],
  early: [
    `Don’t speak to me yet, patron. I’m a rumour until nine. Give me your sleeve and walk slowly.`,
    `So this is what it looks like. The mist, and that pinkish business over there. Mm. Does it do it every day?`,
  ],
};
