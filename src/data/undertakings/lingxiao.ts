// Ling Xiao's undertaking: a hive of bees at Riverbend, inspected six times a day. Kept from his own files: the town he burned
// eighty years ago in blossom time and has built again, the four hundred names, the girl who beats him at Go for honey cakes,
// the reports. He is a sworn brother.
import type { Undertaking } from "./types";

const YARD = { art: "halls/martial_arena_3", name: "The drill yard" };
const RIVERBEND = { art: "realmplaces/azure_mist_valley_terraces", name: "Riverbend, the new orchard" };

export const UNDERTAKING_LINGXIAO: Undertaking = {
  id: "lingxiao",
  title: "The Riverbend Garrison",
  hook: "The Marshal wishes to raise forty thousand troops, and hopes you’ll be discreet",
  place: RIVERBEND,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Forty Thousand",
      open: {
        place: YARD,
        pages: [
          `“I should like to raise a force,” says Ling Xiao. He has waited until the recruits were out of earshot. “Forty thousand. To be quartered at Riverbend. No threat to the neighbours.” He’s standing to attention, and there’s a book behind his back.\n\nYou hold out your hand for it. He gives it up as another man would give up a flask. It is called *Bees, for the Beginner.*`,
          `“It’s a question of supply,” he says. “The girl at Riverbend charges a honey cake for a game of Go. Payable in advance. I have played her sixty-one times this year. The honey comes up from the coast, by mule, and she has put up her prices.” He looks straight ahead. “It’d be cheaper to produce it on the spot. I’ve done the figures.”\n\nYou look at the figures. They’re very clear. On the last page, under *Advantages,* he has written out a list; and at the bottom of it, smaller, and in pencil, there’s *They dance.*`,
          `“To tell one another where things are,” says Ling Xiao. His ears have turned red. “It’s in chapter four. The one who’s found something comes home, and dances the direction. And the distance. No orders are given. I commanded for a hundred and fifty years, brother, and I never saw...” He stops, and puts the book away inside his coat.\n\n“I have built them a barracks,” he says. “I would value your opinion of the latrines.”`,
        ],
        ask: "“The men are not to know,” he adds. “They would knit something.”",
        answers: [
          { label: "“Who’s the enemy?”", tone: "demon", reply: `“Wasps,” says Ling Xiao at once. He has given it a good deal of thought. There’s a plan of the approaches. “Also damp. And a type of moth.” He folds it up again along the creases. “It’s the first time that I’ve drawn one of these and felt no doubt at all as to who was in the right.”` },
          { label: "“Tell me about the dancing.”", tone: "righteous", reply: `He glances over at the recruits. They’re busy with a pole. Then the former Marshal of the Cloud Legions puts his hands behind him, takes two steps to the left with a kind of waggle, turns about, and does it again. “Pear blossom,” he says. “Four hundred paces. A little east of the sun.”\n\nThere’s a clatter from the other side of the yard, where somebody has dropped a pole on somebody’s foot. “As you were!” shouts Ling Xiao.` },
          { label: "“You built them latrines?”", tone: "neutral", reply: `“A force of that size,” he begins. You let him go on for a bit. You mention, in the end, that you believe they go outdoors. He takes out the pencil, and strikes something through, and sits looking at the space it leaves.\n\n“That gives me room for a library,” says Ling Xiao. It’s a full minute before you’re sure that he is joking. He isn’t sure either, he tells you. It’s quite a new thing.` },
        ],
      },
      needs: [
        { kind: "resource", key: "camphor_wood", effort: 1, use: "the barracks. Moths dislike it" },
        { kind: "resource", key: "heron_plume", effort: 1, use: "to brush them off without offence" },
        { kind: "dish", key: "still_heart_tea", qty: 2, use: "for the commander. They smell fear" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "lingxiao_u1a",
          line: `The book says that one mustn’t wear dark clothes near them, or smell of horse, or make sudden movements. It says they’ll forgive most things if one is slow. I have read that page to the horse.`,
          replies: [
            { say: "And what did he say?", back: `He ate the index. *He bends to look at a track.* So I’m without anything after “Queens”. I shall have to find out the rest of it in person.` },
            { say: "Are you slow?", back: `I’m practising. I took a quarter of an hour over an egg this morning. The recruits formed up outside the window. They thought that somebody had died.` },
          ],
        },
        {
          id: "lingxiao_u1b",
          line: `We buy the swarm from a Mother Dai, who lives past the ford. She’s ninety, and quite deaf. I wrote to her for terms. She wrote back, “Come at dusk, and be somebody they’d like.” I don’t know what to do about the second part.`,
          replies: [
            { say: "They’ll like you.", back: `On what evidence? *He seems really to want to know.* I’ve had dogs. A dog will take a man’s word for things. I had an idea that these might be more particular.` },
            { say: "Bring her something.", back: `I had thought of socks. *He brings them out. They’re regulation grey, and he has turned over the tops himself.* It’s what I should have wanted most, on any night of my career, past a ford.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "The barracks",
        start: `Dovetails throughout. No nails; they feel the cold of it. There’s a door at the back, for inspections. I intend to know every one of them by sight.`,
        mid: [`Square. Again.`, `The entrance is the width of one thumb. A determined force could hold it against anything.`, `I’ve put a window in. It faces the plum trees.`, `Do they care for red? They can’t see red. I’ve struck it out.`],
        splendid: `It’s sound. I have laid out citadels that I was less sure of. *He puts his ear to it.* It’s empty, naturally. I wanted to know what that was like.`,
        fair: `One joint is proud. I’ve planed it twice, and I shall leave it now. They will fill it in themselves. It says so in chapter six. I envy them the system.`,
        poor: `It rocks. Put a slate under that corner. I’ve quartered men in worse, and had letters from them about it for years. Affectionate, on the whole.`,
      },
      close: {
        pages: [
          `They come at dusk, in a straw skep under a cloth, on Mother Dai’s own knees in the cart. You have set the barracks at the end of the new orchard behind the bakery, where the plum trees stand in two straight lines. She tips up the skep. It pours, brown and roaring, over the board and up the ramp and in at the little door, for a quarter of an hour, and there is Ling Xiao on one knee in the grass with a heron’s feather, saying, “After you. After you. There’s room.”\n\nHe’s been stung three times. He has not mentioned it.`,
          `“Now you’ve got to tell ’em,” shouts Mother Dai, who is very deaf. “Who you are! And the news of the house! Who’s born, and who’s died! They won’t stop where they’re not told things!” You suppose that you’d heard of it, as one has heard of touching wood. She raps upon the lid for him with her knuckle, three times, and stands back.\n\nLing Xiao comes to attention in front of the box. “Ling Xiao,” he says. “Marshal. Retired.” He gives them the weather, and the state of the road. The baker’s chimney has been swept. It’s a good clear report, and the hum goes on under it, quite steadily.`,
          `“And the rest!” bawls Mother Dai. “They can tell when there’s a bit left out!”\n\nHe stands there. It’s almost dark. Behind him, along the street, there are people lighting their lamps, in houses that he helped to roof. You know what bit has been left out. So does the stone by the gate, with its four hundred names. You see his mouth open. Then a door bangs, and the girl comes running out across the grass with her Go board under her arm, wanting to know if they bite; and he shuts it again. “That is all,” says Ling Xiao to the bees.`,
        ],
        ask: "Mother Dai looks up at him, and shakes her head, and pulls her shawl round her. He walks beside you as far as the gate. “It was a full report,” he says.",
        answers: [
          { label: "“It was a very good chimney.”", tone: "demon", reply: `He goes along for some way in silence. “I had meant to go on,” he says. “I’d got as far as the chimney.” There’s a bee on his collar that has come with you. He stops, and takes the feather from his belt, and lifts her off it with as much care as if she’d been a coal; and you both stand in the road and watch until she finds the way back.` },
          { label: "“You could tell them tomorrow.”", tone: "neutral", reply: `“Tomorrow,” he says. He gets out a pencil. You know that notebook; he writes in it what must be done, and rules a line through it when it has been. He writes one word, and puts it away.\n\nAt the ford he says, “She was wearing the socks.” So she was. She’d put them on over her boots. “I thought that was a good sign,” says Ling Xiao.` },
          { label: "“She’s right, you know.”", tone: "righteous", reply: `“Yes.” He doesn’t break step. “The girl was there.” You say that you’d seen. “She thinks that I drive a cart,” says Ling Xiao. “Or that I used to. She has never asked, and I’ve never put her right.” The river’s loud on the stones. “I shall do it. I’d sooner that it was at an hour when nobody comes out to show me her tooth.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Absent Without Leave",
      open: {
        pages: [
          `“Report,” says Ling Xiao. “The garrison has gone.”\n\nHe’s standing beside it with his hat in his hand. The barracks are perfectly in order. The ramp’s been swept, and the little window has been polished, and you can see straight in through it to forty beautiful empty frames. There’s no sign of a struggle. On the sixth day, at about eleven in the morning, they formed up and went over the wall. “All ranks,” he says. “Good order. They took the queen.”`,
          `You ask how often he had been inspecting them. “Six times a day.” He hears it as he says it. “With the door open.” He stands and thinks about that. “I wished to see the dancing.”\n\nThe girl is sitting on the wall. She’s eight, and has a tooth out, and is eating a dried plum. It came from the coast, by mule. “They’ll have got sick of you,” she says, not unkindly. “I would.”`,
          `He walks off a little way down the line of trees, and you go with him. “Nobody ever deserted from me,” says Ling Xiao. “It’s in the record. A hundred and fifty years, nine legions, and not one man. I was proud of it. I had it read out.”\n\nHe bends down a twig, and looks at the buds on it, and lets it go. “I lay awake last night,” he says. “It has occurred to me that they may not have known it was allowed.”`,
        ],
        ask: "He puts his hat on. He’s waiting, you realise, for you to tell him whether to go after them.",
        answers: [
          { label: "“Go and ask them why. Isn’t that your rule?”", tone: "righteous", reply: `“It is.” That does him good; his shoulders go back. “Not to fetch them in. To enquire.” He looks round for something to enquire with. What he takes down from its nail in the end is the honey jar, and a pinch of flour in a twist of paper. “If they send me off, then I shall go,” says Ling Xiao. “I’d only like it to be said to my face.”` },
          { label: "“Let them go. But find out if they’re warm.”", tone: "neutral", reply: `“Yes.” He lets out his breath. “That’s it. It rained on Tuesday.” One can see now what sort of nights he’s been having. “They needn’t know that it was us. We might keep to the hedge.” You tell him that they’re bees. “They knew about the chimney,” says Ling Xiao darkly, and goes to look for the honey.` },
          { label: "“Desertion! Forty thousand! Bring the net!”", tone: "demon", reply: `The girl sits up. Ling Xiao looks at you, and you see it going on behind his face, like a very old gate being got open. “They’ll have a start of us,” he says slowly. “They will have made for the high ground.” “Dogs?” you say. “Flour,” says Ling Xiao. “I have a plan of pursuit.”\n\n“You’re both mad,” says the girl, sliding down off the wall. “Can I hold the flour?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_lotus", effort: 2, use: "a bait that no bee can march past" },
        { kind: "herb", key: "goldmillet", qty: 4, use: "flour, to mark one of them with" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "lingxiao_u2a",
          line: `It’s done like this. One catches a bee at a flower, and dusts her with flour. She goes home. One runs. When she’s out of sight one waits for the next. I have never been in a pursuit before in which the enemy was given breakfast first.`,
          replies: [
            { say: "Can you run, at your age?", back: `Two hundred is no age. *He’s breathing quite hard.* I’ve only ever done it with people behind me. It’s easier. One doesn’t have to look as if one knew where one was going.` },
            { say: "I like this war.", back: `So do I. *He seems to be struck by it.* I’ve got mud on both knees, and I couldn’t tell you which way is north. I must be careful. A man might come to depend upon it.` },
          ],
        },
        {
          id: "lingxiao_u2b",
          line: `I asked at the inn what they’d done for bees in the old days. Nobody could tell me. Everyone in Riverbend is from somewhere else. The oldest family came with the first roof. There isn’t anyone to ask. *He goes on picking.* I hadn’t thought of that when I went in.`,
          replies: [
            { say: "The books may say.", back: `There’s one page. It lists houses, wells, a school bell, and grain, by weight. I drew it up myself. *His hand rests on the grass.* I was considered to be very thorough.` },
            { say: "They’ll be old, too, one day.", back: `Somebody will be asked, “What was it like at first?” *He considers.* And he’ll say, “There was a man who used to run about in the fields with flour on him.” I could live with that. I’d rather hoped to.` },
          ],
        },
      ],
      make: {
        kind: "forage",
        title: "Following one bee",
        start: `There. On the clover, with the white back. That’s ours. When she rises, don’t look at your feet. I’ll be responsible for the ditches.`,
        mid: [`Left! Over the wall. My apologies, madam. Bees.`, `She has stopped. She’s laughing at us. No. She’s washing.`, `Through the sheets. Mind the sheets.`, `I can hear them. Can you hear that?`],
        splendid: `We never once lost her. Two miles, in a dead straight line, and then she flew right in under my nose. I’ve taken cities with worse intelligence. I have never enjoyed it more.`,
        fair: `We lost her at the ford, and again in the washing. The third one waited for us, I think. I believe that she had been sent back to see what was keeping us.`,
        poor: `We’ve followed a white butterfly for an hour, brother. I knew by the second field. You were running so well that I didn’t like to say it.`,
      },
      close: {
        pages: [
          `It brings you back to where you started from. It has been round by the ford, and the hill, and Mistress Hu’s washing, and now it comes in over the bakery roof, and down the double line of plum trees to the far end; and there, on a pole, stands the scarecrow.\n\nYou’d forgotten that. When the orchard was planted he gave them his old plate to hang up in it, the white armour of the Upper Realm, for he had no more use for it, and there were crows. It’s got a turnip on top, with a hat. From inside the breastplate there’s coming a deep, contented sort of note, like a hymn heard through a wall. A bee with flour on her back walks in at the neck.`,
          `“They’re in your *chest*,” says the girl. She’s enchanted. She puts her ear to the steel, and Ling Xiao puts out a hand to stop her, and then doesn’t.\n\n“There never were any here before,” she tells him with her eyes shut, listening. “My grandad knew somebody who came through, when it was the old town. He said that there were so many you could hear Riverbend before you could see it. It was all plums. He says that’s why these ones don’t do anything.” She opens one eye. “They come out all white, and then they just stop. Every year. ’Cause there’s nobody to go round. The bees got burned as well.”`,
          `She runs off then to tell the baker. It’s very quiet, but for the humming. He has sent to three provinces about the soil of this orchard. He told you once that he thought it was the ash. He comes over every spring to see how they’ve done, always in the week after the blossom. Never in it.\n\n“It was in the spring,” says Ling Xiao. “They’d have been out working.” He’s looking at the hole where the neck goes in. “I put down the wells,” he says. “I put down the bell. I’ve said those names over every day for eighty years, brother, and I thought that at any rate the list was finished.”`,
        ],
        ask: "He has taken off his hat again. He doesn’t seem to know that he has. “I don’t even know how one would count them,” he says.",
        answers: [
          { label: "“You needn’t. Write ‘bees’.”", tone: "righteous", reply: `He takes the notebook out. It’s the other one, the one with the worn corners that lives on the left-hand side. He finds the end of the last page. You see the pencil shake, and then stop shaking. He writes it, just as he writes the names, one to a line. *Bees.*\n\nHe looks at it for a while. “It’s the only one that I could ever put back,” says Ling Xiao. He doesn’t rule it through. But he leaves the page open on his knee until the light goes.` },
          { label: "“They came back, though. By themselves.”", tone: "neutral", reply: `“They don’t know,” he says. You say that they had forty beautiful frames, and a window; and they’d the whole of the valley, with a dozen hollow trees in it. You say that they went all round it and came here. He thinks this over with his head bent.\n\nThe one with the flour on her back comes out again at the neck. She walks along the rim of the plate, over the place where the star of the Legions used to be, and turns round twice, and waggles. “Plum trees,” says Ling Xiao, not quite steadily. “No distance at all.”` },
          { label: "“Stand still. There’s one on your ear.”", tone: "demon", reply: `He stands still. He’s good at it. It goes along his ear, and down past his jaw, and stops, and appears to think. You can see his throat move. All at once there’s another, and one on his sleeve; and it comes to you that he smells of honey and flour and two miles of clover, and that they have taken him for something that belongs there.\n\n“What are they doing?” he asks you, without moving his lips. “Inspecting you,” you say. He gives that a little time. “How often,” says Ling Xiao, “do you suppose that they’ll want to?”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The News of the House",
      open: {
        pages: [
          {
            by: "2c",
            say: [
              `He has asked permission to alter the wording of the stone at Riverbend by one line. He asked it of the baker, and the carter, and the priest, and then of the girl. She said that it was about time. It’s been cut, at the bottom, beneath four hundred names, and there’s generally one or two of them sitting on it in the sun.`,
              `He has given up inspecting. He goes over in the evening and sits on the ground with his back against the pole. If they care to come out, he says, then they know where he is. They’ve begun to land on his boots.`,
              `They inspect him daily. He stands for it, with his arms a little out from his sides, at eleven in the morning. The recruits have found out. Nobody has said anything, but a hat with a veil has been left on his bunk, and it is knitted.`,
            ],
          },
          `“They can’t stay there,” he tells you. “I have it from Mother Dai. By midsummer that plate will be too hot to touch. In winter it’ll be ice. They’d die in it.” You suggest that he move them back to the barracks. He shakes his head. “They were offered the barracks. They have chosen their ground. It’s for me to make it fit to hold.”\n\nHe’s got his tools with him in a roll. He lays out his files on the grass in order of size. “It wants opening up at the back,” says Ling Xiao. “With a proper door, and air holes, and straw all round. I should have to cut it.”`,
          `He walks round the thing on the pole. It’s the first time that you’ve seen him look straight at it. “My father was fitted for that,” he says. “They let it out for me. It was made so that nothing should get in.” There’s a dent, low on the left side, and he rubs at it with his thumb. “I gave it away for a scarecrow. I’d thought that I should like to see it be no use to anyone.”\n\nInside it forty thousand are going about their business. “They’ve got honey in it,” says Ling Xiao.`,
        ],
        ask: "He’s holding the saw. “I’ve ordered men to do harder things than this before breakfast,” he says. “Where would you begin?”",
        answers: [
          { label: "“Over the heart. It’s warmest there.”", tone: "righteous", reply: `He lays his palm flat to the steel. “Here,” he says. It’s true; you can feel it, too, when he moves over to make you room, a dry, live heat, like the side of a loaf. “She’ll be just behind there. The queen. They keep it so for her, all winter, by shivering.” He takes a piece of chalk from behind his ear, and draws the door. It’s a good door. It has a curved top.` },
          { label: "“With the star. Get it off.”", tone: "demon", reply: `The star of the Legions has been off for years, but the four rivets are there yet, and the pale place. He sets the chisel to the first of them. It goes with a crack like a knuckle, and every bee in the breastplate falls silent, and then goes on.\n\nFour rivets, and four holes. He bends down to look. They’re the exact width of one bee. “Ventilation,” says Ling Xiao. He sits back on his heels, and his shoulders are shaking, and it takes you a moment to see that he’s laughing.` },
          { label: "“Tell them first. They’ll want warning.”", tone: "neutral", reply: `“Yes. Naturally.” He puts down the saw. He raps on the breastplate, three times, with one knuckle, and you hear them hush. “There will be some noise,” says Ling Xiao. “It’s for your own good.” He stops there. A look of real pain crosses his face. “No. I’ve said that before. Strike that out.” He tries again. “It’ll be cold else, in the winter. That’s why.” The hum comes up. “They prefer it with the reason,” he says.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ash_obsidian", effort: 1, use: "an edge that will cut a marshal’s plate" },
        { kind: "resource", key: "bloodvine", effort: 2, use: "to bind the straw round, for winter" },
        { kind: "dish", key: "millet_cakes", qty: 4, use: "the girl’s fee, in advance" },
      ],
      beside: { skill: "forging", minutes: 15 },
      asides: [
        {
          id: "lingxiao_u3a",
          line: `The smith who made this knew his work. I can’t find a seam. He’d have taken a year over it. I’ve been wondering what else he made. He must sometimes have done a kettle.`,
          replies: [
            { say: "It’s a kettle now, nearly.", back: `*He gives a short snort, and has to begin the stroke again.* I should like to have shown it to him. He’d have been appalled. And then he’d have asked me what I was using for the hinge.` },
            { say: "Does it hurt to cut it?", back: `I thought that it might. *The file goes back and forth.* It’s only steel. It was always only steel. I believe I had been giving it credit for my own opinions.` },
          ],
        },
        {
          id: "lingxiao_u3b",
          line: `The girl asked me today what this was from. The armour. She has walked past it every day since it went up, with a turnip on its head. I said it was mine. She said, “Were you a guard?” I said, “Something of the kind.” That’s twice now that I’ve left a bit out.`,
          replies: [
            { say: "She’s eight.", back: `She takes the centre every game, and she never looks at my corner. *He blows away the filings.* I think that she has known for some time what sort of thing is in the corner. She’s waiting for me to move it.` },
            { say: "Tell the bees first.", back: `For practice? *He weighs it, seriously.* It’s sound. One doesn’t open with the main force. ...Tonight, then. Would you come? You needn’t stand close. Somewhere that I’d know of.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "A door in the back-plate",
        start: `Slow heat, and at arm’s length. They’ll stay at the front if we work at the back. I have given them my word on it, so watch my left hand.`,
        mid: [`Through. That’s daylight. It’s never had that in it.`, `Hinge there. No lock.`, `They’re walking on the hammer. I shall wait.`, `More straw. I was always cold in it.`],
        splendid: `It opens with one finger, and it shuts without a sound. *He does it again.* I wore that for a hundred and fifty years, and I never found out that it only wanted a door.`,
        fair: `It sticks a little on the damp side. A plane will see to it. They have begun to wax round the edge already. They seem to think that it’s theirs to finish.`,
        poor: `I’ve cut it crooked. No matter. I have been round to the front, and asked. Nobody there has complained of the back. It has been so with every army I ever knew.`,
      },
      close: {
        pages: [
          `It’s after dark, and the plums are out. It’s white all the way down both sides, and he has come in it, and hasn’t turned his back. You’re by the wall, where he’d know of you. He raps three times on the breastplate. “Ling Xiao,” he says; and then nothing, for so long that you think he’s done; and then he tells them. The order came at the fourth bell. The wind was from the east. The plums were out. He says “I”, every time. It isn’t loud. You can hear the river through it, and the bees, lower and lower, until they’re hardly louder than breathing.\n\nWhen he has finished he stays there with his head down. “That’s the rest of it,” says Ling Xiao. He waits, like a man listening for a door. And they go on humming. It gets light, and they are still there.`,
          `That was in the spring. This is the hottest week of the summer, and you’ve had a summons. *Come at once,* it says. *Riverbend, south orchard. Not an emergency. L.X.*\n\nHe’s standing beneath the ninth tree on the left with half the town, and nobody’s allowed to touch anything. There are fourteen of them. They are small, and hard, and dark, with a bloom on them like breath on a window. The girl has been given the right of first refusal. She has a new tooth. She reaches up, and bites, and four hundred people watch her chew.\n\n“It’s sour,” says the girl. She spits the stone into her hand and looks at it. Then she puts it in her pocket, and takes another one.`,
          `They’ve all gone in now to their suppers. It’s that hour when the swifts are high up, and the whole orchard ticks with the heat going out of it. There’s straw wound about the old plate up to the neck, like a muffler, and it hums. He has put a bench there. He has cut a plum in two with his knife, very exactly, and has given you the half with the stone.\n\nHe raps three times. He does it each night. “The Weis’ roof is on,” says Ling Xiao. “Mistress Hu has forgiven us the sheets. I told the girl on Thursday. All of it. She said, ‘I know, you talk loud at night,’ and asked me if I wanted black or white.” He thinks. “That’s all.” And then he turns to you. “They’d take it kindly, brother. If you’ve anything to report.”`,
        ],
        ask: "The hum has dropped. You have the distinct impression that forty thousand people have stopped what they were doing.",
        answers: [
          { label: "Tell them something you’ve told nobody", tone: "righteous", reply: `It takes you a while to find the end of it. You say it to the breastplate and not to him, and he looks at the swifts. When you’ve come to the finish you find that you have eaten the plum without noticing, and that your hands are quite steady.\n\nLing Xiao gets up, and raises the straw a little where it had slipped. He doesn’t say anything about it at all. He walks you to the ford in the dusk. He’s got his hand on your shoulder, like a man steering somebody over rough ground, and he forgets to take it away again until the other side.` },
          { label: "“The Marshal has juice on his chin.”", tone: "demon", reply: `There’s a pause. He puts up a hand. It’s true. “That’s not news of the house,” says Ling Xiao. You tell the bees that he has denied it. You tell them about the socks; about the waggle, too, and the egg. You’re under way now. You give them the latrines.\n\n“Brother,” he says. But he’s given up. He is lying back on the bench with one arm across his eyes, and it comes out of him in the end, wheezing, like something that has not been used since he was a boy. The bees don’t mind it. In the bakery a window goes up, and a voice says, “What’s he DOING?” and another one, “It’s only Ling Xiao. He’s laughing.”` },
          { label: "“Nothing to report.”", tone: "neutral", reply: `“Nothing?” says Ling Xiao. You think back over the day: the road, the sour plum, the bench. Nothing, you tell them. Nobody’s ill. It’s going to be fine again tomorrow.\n\nHe sits with that for some time. You see him look for the catch in it, along the edges, as he would with a quiet stretch of wood. Then he leans back until his head touches the straw. “I’ve sent that in, now and then,” he says. “From the frontier. It was never true.” A last bee comes in, late, over the wall. He moves his hat so that she can get by. “Nothing to report,” says Ling Xiao, to see how it goes. He’s asleep before the lamps are out.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Garrison in the Plum Trees",
    glyph: "蜂",
    look: [
      `A marshal’s white breastplate on a pole, wound to the neck in straw, with a small round-topped door in its back. It has a turnip for a head. It hums.`,
      {
        by: "2c",
        say: [
          `On the stone by the gate, beneath the four hundred names, there’s one line more. It says, *Bees.*`,
          `There’s a worn place in the grass, where somebody sits in the evenings with his back against the pole.`,
          `On a nail at the side there hangs a hat with a knitted veil. It’s perfectly useless, and he wears it every day.`,
        ],
      },
      `The first year gave fourteen plums and one pot of honey. He owes the girl for eleven games.`,
    ],
    lifts: ["forging"],
    art: "Golden evening in a young plum orchard, two straight rows of small trees hung with a few dark plums, a rebuilt village with new roofs and a bakery chimney behind. At the end of the row an old suit of white plate armour stands on a pole as a scarecrow, a turnip in a straw hat for its head, thick straw bound round its breastplate like a scarf; bees stream in and out at the neck in the low sun. A plain bench beside it with a halved plum and a Go board. No people. 16:9.",
  },
  ends: [
    "In the south orchard of Riverbend the plum trees bore for the first time in eighty years. The Sovereign had half of one. What the Sovereign said that night is known only to the bees, and they have been asked.",
    "In the south orchard of Riverbend the plum trees bore for the first time in eighty years. Ling Xiao, once Marshal, was heard laughing there after dark, and the Sovereign is understood to have been the cause.",
    "In the south orchard of Riverbend the plum trees bore for the first time in eighty years. There were fourteen. The Sovereign and Ling Xiao, once Marshal, were present, and had nothing else to report.",
  ],
  later: [
    {
      who: "lingxiao",
      talk: {
        id: "lingxiao_ul_bees",
        line: "The garrison has divided. Half of them have left with a new queen, for the priest’s chimney. Chapter nine calls it success. I stood and watched them go over the wall. I found that I had saluted.",
        replies: [
          { say: "You’ll miss them.", back: "I shall see them on feast days. *A pause.* The priest has asked me what he’s to tell them. I said, everything. He looked unwell. I’m going over tomorrow, to stand somewhere that he’ll know of." },
          { say: "And the girl’s honey cakes?", back: "Settled in full. She has changed her terms. It’s now one plum stone a game. She’s planting them. I asked where, and she said, ‘I’m not telling you, you’ll inspect them.’" },
        ],
      },
    },
    {
      who: "yaoling",
      talk: {
        id: "yaoling_ul_bees",
        line: "Sunlight! Ling Xiao walked all the way up to my garden to ask me if bees have a favourite colour! He wrote it down! It’s a sort of blue that people can’t see. He looked and looked at the sky, and then he said, “I’ll take your word for it.”",
        replies: [
          { say: "Did he plant some for them?", back: "A whole bank! He put them in with a RULER. *She claps both hands over her mouth.* But they’ve gone all over the place since, and he hasn’t moved one. He came and told me, Sunlight. He was so proud. He said, “They’re out of line.”" },
          { say: "Were the plums any good?", back: "Oh, no. They were horrid! *She says it with shining eyes.* First ones always are. The tree’s only just remembered how. I had three. They tasted like somebody clearing their throat before they sing." },
        ],
      },
    },
  ],
};
