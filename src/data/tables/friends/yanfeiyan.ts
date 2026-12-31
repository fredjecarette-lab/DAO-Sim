import type { FriendWords } from "./types";

/** Yan Feiyan: short reports, everything counted, tenderness by way of rations. This season he is building Fatty Gou a noodle house. */
export const FRIEND_YANFEIYAN: FriendWords = {
  id: "yanfeiyan",
  game: "shogi",
  pick: `Shogi. The only war I know where you catch a man and he gets a new coat. Set them up.`,
  plays: {
    pitch: {
      in: [`In the mouth. Two. Entered in ink, My Lord, not pencil.`, `Clean delivery. That’s how a grain cart ought to arrive.`, `Two to you. I’d have put you on the catapults.`],
      inHers: [`Two for the infantry.`, `In. Did anybody see that? No? Typical.`, `That one went in on its own. I was only standing behind it.`],
      ear: [`Through the ear? Three. I’m going to need a wider column.`, `Threaded it. My Lord, that’s showing off, and I’ll be telling the barracks.`, `Three points. I’d court-martial the vase.`],
      earHers: [`Three! Hold on. Count it again. No, louder.`, `Through the ear. Twenty years of threading my own needles, that is.`, `Well, I’m damned. Somebody ring something.`],
      miss: [`Floor. One arrow, wounded. It’ll march again.`, `Short. Same trouble as every supply train I ever waited for.`, `The rug’s hit, My Lord. The rug’s asking for terms.`],
      missHers: [`Missed. Noted. Not in the book, though.`, `Wide. That’s where the hinge sticks. *He rubs his elbow.*`, `I’ve killed a floorboard. It had a family.`],
      plan: [`Vase has moved a pace since your last. Look at it fresh. Old orders get men lost.`, `If you’re behind, try the ear. If you’re ahead, take the two and go home.`, `Breathe out, then throw. Nobody ever hit anything on a full chest.`],
    },
    shogi: {
      check: [`Check. My king’s in his nightshirt. Give him a moment.`, `You’re through the pickets! Who was on watch? *He looks.* Me. I was on watch.`, `Gate’s breached. Everyone up. Boots after.`],
      checkHers: [`Check, My Lord. Sorry. It’s nothing personal. It’s a bit personal.`, `Your king’s got my lads in his kitchen. Check.`],
      take: [`You’ve got my man. Two meals a day, mind, and he’s poorly in the damp.`, `Prisoner taken. I’ll write to his mother. She’ll be furious with both of us.`, `There goes the left flank. Good lad, he was. He’s yours now. They forget you so quickly.`],
      takeHers: [`Got one. Sit down, son. Eat first, then you’re changing sides.`, `He’s on my roll now. I’ve given him dry socks. You’ve lost him for good, My Lord.`],
      plan: [`Whatever you’ve caught, you can set down on any empty square. Best place for a reserve is where he’s forgotten to look.`, `Don’t send one man at a king alone. Two together. One knocks, one goes round.`, `Before you take that, see what takes you back. Cheap prisoners cost the most. I’ve paid for a few.`],
    },
  },
  claims: {
    day: [
      { line: `Victor inspects. Boots off, My Lord. A man’ll lie to you about his sleep and lie to you about his supper, but I’ve never met a heel that could keep a secret.`, pay: ["They’re perfectly fine", "You first, Marshal"], back: `Hm. Blister. How long have you been walking on that? *He’s already got the tallow out.* I lost a hill once to forty blisters. Hold still. It’s your turn to be the hill.` },
      { line: `I’ve won, so here’s my prize. Tomorrow you call the breakfast roll. All of it, loud. And I’ll stand in the ranks for once and shout “present” with the rest.`, pay: ["All three thousand?", "Give me the list"], back: `All of it, and don’t mumble the farm lads. When you get to my name, leave a gap, My Lord. I’d like to stand there and hear it. Then I’ll fill it.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "yanfeiyan_g_pot",
        about: ["tieshan"],
        line: `There’s an iron pot from Grey Ford. Holds forty. It’s on my roll: one pot, Northern Legion. Tie Shan says it’s his, since he carried it out on his back. So it’s standing in the yard halfway between two kitchens, and nobody’s cooking in it.`,
        replies: [
          { say: "Odd days and even days", back: `Tried that. The month ran out on the twenty-ninth, so he got two odds in a row. *He holds up two wronged fingers.* I lodged a complaint. With him. He lit the stove with it.`, later: `The pot’s settled, My Lord. The small lads took a bath in it, nine of them, with both kitchens watching. Neither of us wants soup out of it now.` },
          { say: "Whose is it, honestly?", back: `There’s a hole he plugged with his own belt buckle. You can read his number, if you put your head in. I’ve put my head in. I didn’t mention that part in my claim.` },
        ],
      },
      {
        id: "yanfeiyan_g_snore",
        about: ["baizhan"],
        when: { arc: "pa_bai_ke_letter" },
        line: `Bai Zhan comes up on the wall of an evening, every tenth day. He brings chestnuts and I bring salt, and there’s no talking. Last time he got up to go, and he said, “My brother snored.” Then he went. I’ve been turning it over since.`,
        replies: [
          { say: "Did he snore at the Gate?", back: `Like a saw. We bunked him by the door, so they’d think we’d timber to spare. *His hand’s over his eyes, and he’s smiling.* I’d kept the lad’s name all these years, and I’d gone and lost the snoring.`, later: `Told Bai Zhan about the saw and the timber. He laughed, once, and then he said, “Another.” So I’m giving him one an evening. I want them to last.` },
          { say: "That was him asking you", back: `Was it? I took it for a statement of fact. *He goes over it again, lips moving.* …He stood there a good while after, with his hat on. I said “Noted.” Gods help me, My Lord. I said “Noted.”` },
        ],
      },
      {
        id: "yanfeiyan_g_onions",
        about: ["qinshuang"],
        when: { flag: ["qin_haoran_released"] },
        line: `Qin Haoran’s written to me. He’s running the grooms’ kitchen at home this winter, and he wants to know how many onions go to forty men. That boy’s spear was meant for my neck. Qin Shuang brought the letter. She says he cries over the chopping.`,
        replies: [
          { say: "What did you tell him?", back: `Twelve, a spoon of vinegar, and feed the lad on night watch before anybody. It ran to four pages. That’s the longest dispatch I ever sent the enemy.`, later: `The Qin boy’s written again. “Fourteen onions, sir. Twelve is mean.” *He reads it out twice.* He’s right, My Lord. I’ve corrected the book.` },
          { say: "You’re not angry with him?", back: `With a boy who’s been handed a spear and shown which way to run? I’ve trained six thousand of those. You’re angry with whoever did the handing. The boy, you find him an apron.` },
        ],
      },
      {
        id: "yanfeiyan_g_socks",
        about: ["lengshuang"],
        line: `Every first snow I send Leng Shuang my numbers. She’s not my queen and she never asked. But we wintered on her border once, so I report. This year it came back, My Lord. One line, in red. “Your column of socks does not add.”`,
        replies: [
          { say: "Does it?", back: `No. I’m eleven short. *The tips of his ears are scarlet.* She’d gone down it. A queen, with a pen, totting up my socks. Nobody’s checked my sums since I was a corporal. I didn’t know where to look.`, later: `There’s come a parcel from the north. No letter in it. Eleven socks, grey, good wool. Not a round dozen. Now that’s a woman who’s read a report.` },
          { say: "I think she was teasing you", back: `Her? In red ink? *He gives it the full weight of his attention.* Then there’s only one honourable reply. I’ll send her the buttons. All of them. By type. She’ll be up till spring.` },
        ],
      },
      {
        id: "yanfeiyan_g_gourd",
        about: ["hanfeng"],
        line: `Han Feng wants his gourd put on my ration roll. As a mouth. I told him wine’s not a ration, and he came back with a doctor’s note. It’s in his own hand. He’s signed it “a doctor”.`,
        replies: [
          { say: "Put the gourd on the roll", back: `*He wets his brush, against every instinct he has.* One gourd. Thirsty. Very well, but it’ll have to parade. I’ll not have a mouth on my books that doesn’t turn out in the morning.`, later: `The gourd paraded, My Lord. Front rank, polished, between two big lads from the coast. Smartest thing on the square. Han Feng was late.` },
          { say: "What’s the complaint?", back: `“Dryness.” That’s all it says. Then he’s drawn a picture, in case I didn’t follow. I’ve had wounded men ask me for less, and with better spelling. He gets the wine. I just want him to know I read it.` },
        ],
      },
      {
        id: "yanfeiyan_g_bowing",
        about: ["luchen"],
        line: `Lu Chen’s taking my new lads for sword drill. He starts by teaching them to bow to the other fellow. There’s two hundred and six of them. It went on till noon, My Lord. Nobody got hit at all, and he said it was the best class he’d ever had.`,
        replies: [
          { say: "Is it any use in a fight?", back: `I asked them that. One big lump says, “Well, sir, now I know his name.” *He scratches his jaw.* I’ve been twenty years in the trade. I’d have liked to know a few of the names sooner.`, later: `That bowing of Lu Chen’s. Two lads fell out over a blanket, squared up, bowed, and by the time they’d straightened they’d forgotten it. It’s going in the manual.` },
          { say: "Teach them to duck instead", back: `I do ducking. Afternoons. By then they’re so polite they duck in order of height. I couldn’t pick a hole in it, My Lord. I’ve never seen a retreat with better manners.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}, My Lord. I sent a man round as soon as the gates were open, to count the ovens. Never mind the walls. You want to know what sort of place you’ve got, you count what’s warm.`, replies: [{ say: "How many were warm?", back: `One in five. It’s one in two this morning. I’d a few carts standing about with nothing to do. Don’t look at the granary book till I’ve tidied it.` }, { say: "And our own losses?", back: `*He turns his cuff over and shows you: a single stroke.* One mule. Sulking. That’s all, My Lord. I’ve been looking at that cuff all day.` }] }],
      arrival: [{ line: `{who}’s on the roll. I’ve put by a bowl, a blanket and a peg for the coat. People can stand being stared at, My Lord. What they can’t stand is not knowing which peg.`, replies: [{ say: "You gave away a good peg", back: `Third from the stove. It was mine. I’ve moved down one. I’m nearer the door there, and I can see who’s come in wet.` }, { say: "Were they frightened of you?", back: `Everybody is, till the soup comes. It’s this face. I’ve found it’s best if I just carry the ladle in front of it.` }] }],
      wedding: [{ line: `You married {who}, and I ran the kitchens. Nine hundred and forty covers, and not a dropped plate. I missed the vows, My Lord. I was behind a door with a tray, listening, and there was onion about.`, replies: [{ say: "It was the onion, was it?", back: `Strong onion. The whole pastry section had it. Fourteen grown men, My Lord, all facing the wall.` }, { say: "You should have sat down", back: `I did, at the end. When they’d all gone. I had the corner off your cake, and I sat in your chair to eat it. It’s a good chair. I wished you both long life in it.` }] }],
      office: [{ line: `So {who}’s got a seal now, and a desk to go with it. I sent round a cushion. The first year of any command’s mostly sitting, and nobody ever warns you about that.`, replies: [{ say: "Any other advice?", back: `Learn the cook’s name before you learn the minister’s. And keep one drawer empty. There’ll come a day when you want to put something in it and not look at it till morning.` }, { say: "Did you want it yourself?", back: `I’ve one job, and it’s got a ladle in it. No, My Lord. Give the seals to people who can sit through a speech.` }] }],
      realm: [{ line: `They tell me you’ve gone up to {realm}. I felt it in the yard. Every spoon in the mess hall stood up on end. We gave them a moment, and then we carried on eating with them.`, replies: [{ say: "Sorry about the spoons", back: `Don’t be. Some of the lads have bent theirs into rings. I’ve told them they’ll be eating soup with their fingers. They say it’s worth it.` }, { say: "Do I look any different?", back: `*He walks all the way round you.* Same boots. Same crease between the eyes. You’ve still not had breakfast. No, My Lord. Pass.` }] }],
      shadow: [{ line: `I hear there was trouble in one of our villages, and that you went down there and saw to it yourself. No escort. I’d my boots on and my hand on the door when they told me it was done.`, replies: [{ say: "It didn’t need an army", back: `No. But we’d have liked the walk. Next time send word, and I’ll come along and hold the coats. I’m not proud. I hold a coat very well.` }, { say: "Were you worried, Marshal?", back: `I counted the big pans. Then I counted them again, by weight. *He looks into his cup.* It’s not worry if you come out of it with a figure.` }] }],
      ruling: [{ line: `I heard how you ruled at the audience. I was at the back. I always go to the back. You can see from the shoulders whether a judgment’s fair, long before the faces have made their minds up.`, replies: [{ say: "How were the shoulders?", back: `They went down, My Lord. All along the row, one after another, like men setting down packs. I’ve only seen it a few times. I stayed till the benches were empty.` }, { say: "Would you have ruled the same?", back: `I’d have fed both sides and kept them there till they were too full to argue. That’s not law. It’s got me through a lot of winters, though.` }] }],
    },
    tables: {
      lost: [
        { line: `Word’s come down the line that {who} had you at {game}, My Lord. The barracks took it hard. One drummer’s asking if he should do something slow.`, replies: [{ say: "Tell him to stand down", back: `Too late. He’s been practising. It’s rather good. I’ll let him do it once, quietly, for the soup.` }, { say: "It was a close game", back: `They’re all close, in the telling. I’ve lost battles by a whisker that you could have driven a hay cart through.` }] },
        { line: `Beaten at {game}, I hear. By {who}. I’ve a remedy for it. It’s a second helping. It’s the same remedy I’ve got for everything, but it does work.`, replies: [{ say: "Fetch two spoons", back: `I’d brought two. *He lays them down side by side, dead level.* I’m an optimist about spoons.` }, { say: "I let that one go", back: `Orderly withdrawal. Of course. I’ve written that sentence so often I’ve a stamp for it.` }] },
      ],
      won: [
        { line: `You beat {who} at {game}. I’ve had it read out at evening parade, between the lost gloves and the weather. There was cheering. Some of it was for the gloves.`, replies: [{ say: "Whose gloves were they?", back: `Mine. I’d been sitting on them. I was careful to look as surprised as everybody else.` }, { say: "You needn’t announce these", back: `I do need to. They’ve had twenty years of other sorts of news, My Lord. Let them have a bit of {game}.` }] },
        { line: `I hear {who} went down to you at {game}. Did you shake hands? Otherwise it’s only a fellow standing up and a fellow sitting down.`, replies: [{ say: "We shook on it", back: `Good. Then it’s in the book. I keep the losers on the same page. It saves turning over.` }, { say: "I was too busy gloating", back: `*He tries to be stern, and it leaks.* Five minutes of gloating. Then handshakes. That’s in the regulations. I’ve just put it there.` }] },
      ],
    },
    views: {
      tieshan: `He’s left-handed. Did you know? He learnt to fight right-handed because the fellow on that side of him was slow. That fellow was me. He never said so. I worked it out years after, watching him butter bread. I’ve not told him I know. I just sit on his other side now.`,
      hanfeng: `He turns up late, he sings flat, and he owes my stores one saddle. And on a bad night there’s a knock, and he’s come to ask me the date. He knows the date, My Lord. He sits down and has an argument with me about what day it is until it’s light.`,
      baizhan: `I can hear him not saying things from the other end of the wall. He’s every right to put that spear through me. Instead he watches how much I put on my own plate, and if it isn’t enough, he stands there. He just stands. I’ve gained half a stone out of pure embarrassment.`,
      lengshuang: `We were on her border with nothing, and her riders came at dawn. I thought, well, that’s us. They’d come to tell us where the ice was thin. Not a word about welcome. Only a line of little flags across the lake, every one of them put in by hand. I kept one.`,
      fengling: `Loudest camp I was ever in, and not one empty bowl. She knows the names of her lads’ dogs. I’d march against that woman if I were ordered to, and I’d lose, and I’d not mind much. Her pay clerk’s an honest man. You can tell everything about a general from the pay clerk.`,
      zhaolinyu: `Sold me eight hundred sacks and charged me for eight hundred. I had them weighed. I’d never seen it done before, My Lord. I went back to say thank you, and she asked me what for. I couldn’t explain it. I bought a rake. I didn’t need a rake.`,
      linyue: `My surgeon’s a hard man, and he stands up when she comes in. She does the wards on her free days. She asked old Bo how long his knee had hurt, and he told her twenty years, and she said, “Oh, I’m sorry I’m late.” He’s had it carved over his bunk.`,
      yingxue: `She doesn’t come in. She’ll stand in the trees by the barracks and wait for me to notice, and I don’t, and then there’s a hare on the step. So I put a bowl out. In the morning it’s been licked clean. Two years we’ve been allies. I believe we’ve said nine words.`,
    },
  },
  pastime: {
    kind: "build",
    title: "The Noodle House",
    place: "Below the barracks, south yard",
    start: [
      `Fatty Gou’s bringing his noodles up from the border, and he’ll want a roof. I’ve timber, pegs, and you. Take that end.`,
      `Frame goes up today. Lift her and hold her there. I’ll swing the mallet round. Tap when it’s over the mark.`,
      `I’ve pulled down a fair few buildings. It turns out they go up as well. Spit on your hands.`,
    ],
    mid: [
      `Hold her there. Up a hair. Hold her.`,
      `Mind your knees, My Lord. The beam doesn’t know who you are.`,
      `That’ll be right over the soup. No pressure.`,
      `Wait for the mallet. Wait. It’s coming round to you.`,
      `Lovely. There’s one end of a noodle house.`,
    ],
    splendid: [
      `Not a gap you could post a letter through. *He walks under it, stops, and takes his helmet off indoors.* I never had a roof I’d helped with, My Lord.`,
      `Every peg home at the first tap. I’ve known siege engineers cry over worse. I’ll carve the date on that one, where the steam won’t get at it.`,
      `Square, level and sound. If Gou complains about this, I’ll make him eat his own soup. He’d like that. I’ll think of something else.`,
    ],
    fair: [
      `She’s up. One peg’s in at a slant, but so’s Gou. They’ll suit each other. Good day’s work, My Lord.`,
      `It wandered a bit while you were holding it. No harm done. I’ll put a shelf there, and people will think we meant it.`,
      `That’ll keep the rain off a bowl. It’s all I ever asked of any roof. We’ll do the next one straighter.`,
    ],
    poor: [
      `Well. It’s down again. Nobody underneath? *He counts the two of you, and then he counts again.* Two. Good. Then it was only practice.`,
      `That beam’s got a grudge. Leave it lying there in the wet tonight and let it think about what it’s done. We’ll have it up tomorrow.`,
    ],
    talks: [
      {
        id: "yanfeiyan_p_sign",
        line: `Gou’s asked me what to put on the sign. I’ve written thirty orders of battle, and I’ve been stuck on this since the new moon. So far I’ve got “Noodles”. The lads say it lacks something. I said, what? It’s got the noodles.`,
        replies: [
          { say: "“Everyone’s Eaten”", back: `*He says it over under his breath, twice.* I’d have to go in and check, every night. I’d have to stand there and see that it was true. …Yes. That’s the one, My Lord. Have you got a brush?`, later: `The sign’s up. “Everyone’s Eaten.” An old fellow came by, read it, and turned round to go home. He thought we’d shut. I’ve added “Come In”.` },
          { say: "“Noodles” is perfect", back: `Thank you. That’s what I told them. You know where you stand with a word like that. Nobody ever marched ten miles for a “Pavilion of Fragrant Threads”.` },
        ],
      },
      {
        id: "yanfeiyan_p_crusts",
        line: `I found crusts in the bins today. Good crusts. These new lads have never been hungry, My Lord, not one day. I went out there to shout at them. I’d got my breath in. And then I thought: that’s it. That’s what winning looks like. It’s in the bin.`,
        replies: [
          { say: "So did you shout?", back: `I let the breath out. A boy asked me if I was ill. I said, “Leave the crusts if you don’t care for them, son,” and then I had to go and stand in the store cupboard.`, later: `About those crusts. I’ve got hens now. Seven. They come running at me every morning like I’m the grain fleet. Nothing’s wasted. I’m very pleased with the hens.` },
          { say: "We could give them to goats", back: `There’s a queue for the goats already. *He leans in.* I kept two crusts back for myself, mind you. I’m not made of stone. They’re the best part, and I’m not explaining that to children.` },
        ],
      },
      {
        id: "yanfeiyan_p_window",
        line: `I’ve put a window in the north wall. It’s in none of the drawings. Whoever’s washing up can see the road from there. If there’s somebody coming along it late, on foot, you’ve time to put the water back on before he’s knocked.`,
        replies: [
          { say: "Who’ll be washing up?", back: `Me. Every tenth night, and feast days. Gou didn’t like a marshal at his sink. I told him I’d been demoted. I haven’t looked forward to anything this much since I got my first spear.`, later: `First night at the sink. Nobody till late, then a pedlar with a wet hat. I had the water boiling. He asked how I knew. I said, “Window.”` },
          { say: "Put a lamp in it as well", back: `A lamp. *He measures the sill with his palm.* I’d thought of seeing them. I never thought about them seeing us. That’s why you’re the lord, and I’m the one with the mallet.` },
        ],
      },
    ],
  },
};
