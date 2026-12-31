// Su Tang's undertaking: a cupboard on a rope, to carry the trays up two hundred and twelve stairs. The old smoke-shaft it
// climbs in carries voices as well, in both directions. Kept from her own files: the tea house she grew up in, a lifetime of
// listening at doors, short flat sentences when it matters, and that nobody at the top table ever looked up.
import type { Undertaking } from "./types";

const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The Gate Kitchen" };
const STAIR = { art: "halls/scripture_tower_3", name: "Stair Ninety-One" };

export const UNDERTAKING_SUTANG: Undertaking = {
  id: "sutang",
  title: "The Cupboard That Climbed",
  hook: "Two hundred and twelve stairs, one warm spoon, and a hole in the wall",
  place: KITCHEN,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Two Hundred and Twelve",
      open: {
        pages: [
          `Half of Su Tang is in the kitchen wall. You recognise the boots.\n\n“Hold my feet!” says the wall. “No, don’t pull, hold! It goes all the way UP, Sect Master! I thought it was only a flue!” There’s a slither, and a good deal of soot, and the rest of her arrives in a heap on the flagstones, black to the eyebrows, with a dead starling in one hand and a ribbon that used to be orange.\n\nIt’s the old smoke-shaft, she says, from when the big ovens were down here. It runs up behind the linen room, up behind the Jade Pavilion, and comes out in the elders’ dining room at the very top of the Scripture Tower. She’s been up it with a candle as far as her shoulders would go.`,
          `“It’s two hundred and twelve stairs, that is, by the stairs. I’ve counted. Everyone’s counted. And on Thursday I stood here and watched Ah Mi go up them with the soup for the top table, right, one hand under and one hand over so it wouldn’t slop, and she came down again, and she’d just got her shoe off, and she had to go back up. Because Elder Quan would like the spoon warmed.”\n\nShe wipes her face, which spreads it. “The SPOON. So I thought, what if there was a cupboard. On a rope. You put the soup in the bottom, you haul, and it goes up by itself, ding, and nobody has to have any knees.”`,
          `She has a drawing. It’s on the back of a flour bill, and it’s really quite good. There are wheels in it. “It’s for the girls,” she says. “It’s for their legs, that’s all it is. It’s just for the soup.”\n\nYou’ve known her long enough to notice when she says a thing three times. You ask how big the box is to be. She holds out her hands, about the width of a tureen. Then she moves them apart a bit. Then a bit more, not looking at you, until they’re the width of a smallish woman with her knees drawn up.\n\n“Some soups are big,” says Su Tang.`,
        ],
        ask: "Under the soot she has gone red. “What? What’s that face? Are you helping me, or are you going to stand there having a face?”",
        answers: [
          { label: "“How big is this soup, Su Tang?”", tone: "demon", reply: `“It’s a very, it’s got NOODLES in it!” She swats you with the drawing, and there’s now a black hand on your sleeve. “You can’t ask a girl things like that. That’s worth six cups, that is, and I’m not selling.”\n\nShe folds up the flour bill very small, tucks it away, and gives you a sideways look, half cross and half something else. “I’ll tell you when it works,” she says. “If it works. If you’re nice.”` },
          { label: "Take the next tray up yourself", tone: "righteous", reply: `By the hundredth stair the soup has a skin on it. By the two hundredth, so have you. Elder Quan doesn’t raise his eyes from his book. “Spoon,” he says. Then he does look up, and so do the other three, and a good deal of crockery is dropped.\n\nWhen you get back to the kitchen your knees are shaking. Su Tang looks at them with enormous tenderness. “He sent for the spoon, didn’t he?” she says. She has already drawn in a second wheel.` },
          { label: "“Give me the other end of the rope.”", tone: "neutral", reply: `“Really? I’ve got a whole speech. I’ve got costs.” She gives you the end of the rope anyway, and then doesn’t altogether let go of it, so that for a moment you’re both holding it, with nothing in between but soot.\n\n“You’ll have to be the one at the bottom,” she says. “It wants somebody strong, and it wants somebody who won’t wander off. The second one’s harder to get. I’ve asked about.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "camphor_wood", effort: 1, use: "a box that mice can’t stand" },
        { kind: "resource", key: "roc_feather", effort: 2, use: "quills for wheels that don’t squeak" },
        { kind: "dish", key: "sturgeon_lotus_rolls", qty: 3, use: "the first passengers" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "sutang_u1a",
          line: `Everybody’s got their own stair, Sect Master. Mine’s ninety-one. That’s where you’re too far from the kitchen to be heard, and not near enough the top to be seen. There’s a dip worn in it. It’s not ALL me.`,
          replies: [
            { say: "What did you go there for?", back: `To have a quick cry about soup! It’s always soup. You carry a thing that hot, that carefully, all that way, and somebody says “Put it there”, and they say it to the table.` },
            { say: "Then whose dip is it?", back: `Everyone’s! Forty years of maids! I asked round. We’d every one of us been sitting on the same stair, and not one of us ever met there. *She knocks out a brick rather hard.* We could’ve brought cake.` },
          ],
        },
        {
          id: "sutang_u1b",
          line: `Look what’s come down the shaft! One shoe, a teaspoon, a chicken bone that’s older than we are, and a letter to somebody called Plum. It’s like going through the mountain’s pockets!`,
          replies: [
            { say: "What’s in the letter?", back: `“Dear Plum, meet me by the flour.” That’s the lot! By the FLOUR. *She presses it to her heart, soot and all.* I’ve read it to all the grandmothers in the laundry. Three of them went pink.` },
            { say: "I’ll buy the teaspoon.", back: `You can’t afford it. Old Vinegar stopped two girls’ wages over that spoon. It’s going back up tonight, polished. In his SOUP.` },
            { say: "Who’s Old Vinegar?", back: `Elder Quan! That’s what we call him. That’s what I call him, and it caught on. There’s Old Vinegar, there’s the Turnip, and there’s the Two Teapots, because neither of them pours. *She takes a bow, and hits her head.*` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Hanging the Cupboard",
        start: `Right! You hold the rope, and I’ll hold my breath. If it comes down any faster than it goes up, we were never here.`,
        mid: [`Up a bit. Up. UP. That’s the ceiling.`, `Listen to it not squeaking! Isn’t it lovely?`, `I’m only sitting in it to check the corners.`, `Mind your fingers! I need those for the dumplings!`],
        splendid: `It went up like a PRAYER, Sect Master! I stood a full cup on top, right to the brim, and look, look, I’ve still got a full cup!`,
        fair: `It sticks a bit by the linen room, and then it gives a little hop and carries on. So do I, at the linen room. I think it’s got character.`,
        poor: `Well, it goes up. It’s just that it goes up sideways, and it sort of sings. We’ll only send things with a lid on. We’ll say it’s the style.`,
      },
      close: {
        pages: [
          `The first supper goes up at six. Eleven maids have squeezed into the kitchen to see it, holding on to one another’s sleeves. You haul. The rolls rise solemnly out of the lamplight into the dark, and the rope runs, and a long way overhead there’s a very small *ding*.\n\nAnd that’s all. Nobody has to go anywhere. Ah Mi, who’s eighteen and has both knees strapped, is standing there with her arms still held out in the shape of a tray. She doesn’t seem to know where one puts them. Somebody pushes a chair up behind her. She sits on the front two inches, as if it might be wanted back.`,
          `Then the wall clears its throat.\n\n“*I* say he’ll have to go home,” says the wall. “This boy Lin, from the east terraces. If he can’t pay he can’t pay. Is that a lotus roll?”\n\nEvery spoon in the kitchen stops. It’s Elder Quan. He’s two hundred and twelve stairs away, and he might have his head in the flour bin. “It came out of the cupboard,” says another old voice. “What, by itself?” “Eat it, Quan, before somebody notices.” There’s a sound of chewing. Eleven maids have stuffed their aprons in their mouths.`,
          `Su Tang has crept up to the hatch. She learned her trade at keyholes and through floorboards, and by dusting the same vase for an hour. She once spent a whole winter up a pear tree for half a sentence. And here’s the top table of Cloudpeak coming out of a hole in her own kitchen, for nothing, with its mouth full.\n\nShe’s got both hands clasped under her chin. “It’s everything,” she breathes. “It’s EVERYTHING. That’s four hundred cups a day.” The girls have crowded in behind her, shaking with giggles, and she puts a finger to her lips, and her eyes are like lamps.`,
        ],
        ask: "She turns them on you. “You’re the Sect Master,” she whispers. “You’re supposed to say something. Quick, they’re getting to the money.”",
        answers: [
          { label: "“One night. Then we tell them.”", tone: "righteous", reply: `“One night!” she agrees at once, so readily that you ought to have worried. “One night, and then I’ll go up there myself and I’ll say, Elder, you’ve a hole in your wall. On my honour. Budge up, Ah Mi.”\n\nThe top table goes on from money to lumbago, and from lumbago to whether there was ever a real tiger on the back terrace. It’s past midnight before anyone in the kitchen remembers the washing-up.` },
          { label: "Pull up a stool next to hers", tone: "demon", reply: `She gives you half of her cushion. Somebody passes along a dish of melon seeds. There are thirteen of you in a row in front of a hole in a wall, like people at the opera, and up in the tower four old men are arguing over whether there was ever a real tiger on the back terrace.\n\n“There WAS,” whispers Cook. “It ate my bucket.” Su Tang laughs until she has to lean on you, and leaves her head where it is.` },
          { label: "“What about that boy Lin?”", tone: "neutral", reply: `She stops laughing. “He’s the one who carries the water in for the old porter,” she says slowly. “When he thinks nobody’s looking.”\n\nIn the morning the sect’s bursar finds a boy’s fees on his desk, a full year of them, in small coppers that smell of star anise. There’s no name with it. “I don’t know anything about it,” Su Tang tells you, with a face like a saint on a wall. “They say there’s a lot of it about.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "What Went Up",
      open: {
        pages: [
          { by: "1c", say: [
            `“It WAS going to be one night,” says Su Tang. “But they stopped in the middle!”\n\nIt’s been nine. The kitchen has never been so happy. The Turnip only fancied a bit of ginger, and there it was. Elder Quan mentioned his back, and up went a cushion. The gate roof was mended the day before the elders voted to mend it.`,
            `There are eleven stools in front of the hatch by now, and a rota for the cushion. It’s been nine nights. The kitchen has never been so happy. The Turnip only fancied a bit of ginger, and there it was. Elder Quan mentioned his back, and up went a hot brick in flannel. The gate roof was mended the day before the elders voted to mend it.`,
            `The boy Lin is staying. And since then, over nine nights, a good many other things have quietly put themselves right. The Turnip only fancied a bit of ginger, and there it was. A widow’s rent was found to have been paid. The gate roof was mended the day before the elders voted to mend it.`,
          ] },
          `“They think it’s Providence,” she says. “One of the Teapots has taken up praying.” But she isn’t laughing. She has asked you here in the slack of the afternoon, when the kitchen’s empty, and she’s shelling peas into the wrong bowl, the pods in with the peas.\n\n“Ah Mi’s been crying,” she says. “In here, after we’ve shut. By the stove.”\n\nYou ask how she knows.\n\n“Elder Quan said so. Last night. I’d stopped on by myself, to listen to the end.” She splits a pod with her thumb. “He said, ‘The little one’s crying again.’” She looks round at the hatch. “It goes up, {name}. Of course it goes up. It’s a CHIMNEY.”`,
          `So he’s heard it. He’s heard all of it: Old Vinegar, and the Turnip, and the song about the Teapots. He’s heard Cook be him asking for the spoon. He’s heard who’s sweet on whom, and what’s the matter with everybody’s feet.\n\n“I’ve known four days,” says Su Tang. “I haven’t told them.” All the run has gone out of her voice. “They’d stop talking. In their own kitchen. And they’d want to know when I knew.” Another pod. “I’ve been the one at the door since I was seven. I know what everything’s worth. I never once thought about the people inside.”`,
        ],
        ask: "She sees what she’s been doing with the peas, and stares at them. “They’re all in tonight for the dumplings,” she says. “All eleven. Talking. What do I do?”",
        answers: [
          { label: "“Tell them, before the dumplings.”", tone: "righteous", reply: `She nods too many times. She washes her face. You watch through the yard door as she claps her hands for quiet, and eleven faces come up out of the steam, all of them fond of her.\n\n“I’ve got something to tell you,” says Su Tang. “It’s...” You count four breaths. “There’s more flour in the yard,” she says.\n\nShe comes out to you and sits down on the sack. “Tomorrow,” she says to her boots. “First thing.”` },
          { label: "“Write to him. Ask what he’s heard.”", tone: "neutral", reply: `She puts it under the lid with his soup, in her best hand. *Honoured Elder. Can you hear us?*\n\nThe cupboard goes up. The cupboard comes down. The bowl’s been scraped quite clean, and there’s a slip of paper beneath it, in writing like barbed wire.\n\n*No,* it says.\n\nSu Tang reads it several times. She sits down on the coal. “Oh, he’s lonely,” she says in a tiny voice. “Oh, no. Oh, I didn’t want to KNOW that.”` },
          { label: "“Give him something worth hearing.”", tone: "demon", reply: `So the two of you stand at the hatch and discuss, in carrying voices, what a very fine singer Elder Quan must have been in his youth. You can tell from the throat, says Su Tang. You can always tell from the throat.\n\nThe wall goes extremely quiet. Then, two hundred and twelve stairs up, an old man starts to hum. He hasn’t got a note in him.\n\nShe’s laughing, with her hand over her mouth, and then above the hand her eyes change. “He was just sitting there,” she says. “In the dark. Waiting for us to start.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "glowcap", effort: 1, use: "to see how far it goes" },
        { kind: "pill", key: "ginsengPill", qty: 2, use: "for Ah Mi, who isn’t sleeping" },
        { kind: "dish", key: "frostplum_stew", qty: 2, use: "what you serve before bad news" },
      ],
      beside: { skill: "cooking", minutes: 20 },
      asides: [
        {
          id: "sutang_u2a",
          line: `“The Two Teapots.” I was so pleased with that. I did it with the walk and everything. It went all round the outer court, I’ve heard it off people I’ve never even met. I never pictured their FACES, Sect Master.`,
          replies: [
            { say: "What do they call you?", back: `They don’t. That’s what I was just... I’ve been listening for nine nights, and it’s “the kitchen”. “The kitchen’s late.” “Tell the kitchen.” *She’s chopping a good deal harder than an onion needs.* There’s eleven of us.` },
            { say: "He keeps sending down for soup.", back: `Every night! He’s heard Cook do him with a CUSHION down the back, and he sent word that the broth was “adequate”! I can do magistrates and I can do bandits. I don’t understand old men at all.` },
          ],
        },
        {
          id: "sutang_u2b",
          line: `Ah Mi says it’s the onions. She’s on puddings! I’ve asked her straight and I’ve asked her sideways. I can get a secret out of a tax inspector, and I get “I’m fine, thank you, Miss.” Miss!`,
          replies: [
            { say: "When did she start with “Miss”?", back: `When I got my own key to the storeroom. *She stirs.* I thought it was manners. I went about for a week feeling tall.` },
            { say: "Somebody knows what’s wrong.", back: `Yes! HIM! And I can’t ask him, because then he’d know that I know that he knows. And I can’t ask her, because then she’d know. *She grips her own ribbon at both ends.* I used to think this was FUN.` },
            { say: "Sit with her. Don’t ask.", back: `And do what with my mouth? *But she’s taken down two cups instead of one.* You do that. I’ve seen you do it. You just sit there like a hill until people get on with it.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Dumplings for Eleven",
        start: `Six pleats each, and nobody’s to mention anyone with a beard. You do the pleating, and I’ll do the panicking.`,
        mid: [`That’s five pleats. That’s a man who’s hiding something.`, `Louder with the pans! LOUDER! No reason!`, `Don’t let Cook have a cushion. Take the cushion away.`, `I’m smiling normally. Am I smiling normally?`],
        splendid: `Look at them, like a row of little purses! That’s the best tray we’ve ever done, and I can’t taste a thing. My mouth’s gone dry.`,
        fair: `They’ll do. One’s burst. I know just how it feels. Carry them in, will you, my hands have gone funny.`,
        poor: `They’ve all stuck together. It’s one dumpling. It’s one enormous dumpling with a lot of opinions in it. Oh, let’s just get it over with.`,
      },
      close: {
        pages: [
          `It’s a lovely evening, that’s the worst of it. The lamps are lit and the windows have steamed up. Cook has found a cushion. She does the walk, she does the voice, she wants to know if her spoon has been *properly introduced* to the soup, and somebody’s crying with laughter under the table.\n\nSu Tang’s laughing too, much too loudly. She has had her back against the hatch all night with her arms spread out, like someone hiding a stain.\n\n*Ding.*\n\nNobody sent for the cupboard. It has come down by itself.`,
          `Ah Mi’s nearest. There’s a brown quilt in it, an old man’s, folded square, and a letter on top. She’s only been reading since the spring, and she does everything aloud.\n\n“‘To the young per-son who cries at the second watch,’” reads Ah Mi. “‘Your mother is not going to die. I sent the phy-si-cian to Reed Village on Tuesday. It is damp on the chest, and he has left her what she needs. You had only to ask me for leave. You need not have practised it so many times. It was very well put. Quan.’”\n\nShe has got right to the end before she hears what she’s been saying.`,
          `You can see it go round the table. Each of them stops, and looks at nothing, and goes back over nine nights. Slowly Cook takes the cushion out of the back of her dress.\n\nBut it isn’t the hatch that they look at in the end. “Tang,” says Cook. “You’re not surprised.”\n\nShe could talk her way out of it. You’ve heard her talk her way out of a locked customs house. She opens her mouth, and shuts it again.\n\n“Four days,” says Su Tang. “I’ve known for four days.”\n\nAh Mi folds the letter up as small as it will go. “You let me go on,” she says.`,
        ],
        ask: "Nobody shouts. One after another they untie their aprons and hang them up. Su Tang doesn’t look to you for help, and that’s how you know how bad it is.",
        answers: [
          { label: "Roll up your sleeves for the dishes", tone: "neutral", reply: `There are eleven aprons on the hooks and forty bowls in the sink. You wash. She dries. She doesn’t say a single thing, all the way through the bowls and half the spoons, and you’d never known that there was a clock in this kitchen.\n\n“That one’s still got soup on,” says Su Tang at last. You do it again. She holds the clean bowl against her front with both arms. “I’d have told anybody else’s secret in ten minutes,” she says. “I kept mine for four days. That’s what I’m like. I’d just like you to know.”` },
          { label: "“I knew as well. Be angry with both.”", tone: "righteous", reply: `Cook looks you up and down. She has a cushion in one hand, and she isn’t afraid of anybody alive. “Right,” she says. “Then you’ll get your own breakfast.” And they go, all eleven, and the door shuts very gently.\n\nSu Tang’s staring at you. “You didn’t have to do that. You only knew since the peas!” Her chin has started to go. “They’ll put salt in your tea,” she says, “for weeks,” and she gets hold of the front of your robe and stands there with her forehead on it.` },
          { label: "Shout up the shaft: “Come DOWN here!”", tone: "demon", reply: `It goes up like a cannon. Far overhead something breaks.\n\n“It’s two hundred and twelve stairs,” quavers the wall.\n\n“SO IT IS,” you say.\n\nNobody laughs. But Cook’s mouth goes in at one corner, and Ah Mi stops with her hand on the door. There’s some whispering among the elders. “Would the morning do?” says the wall, humbly. “There’s a rail, I believe. In the mornings one can see the rail.” The girls go up to bed without a word to Su Tang. She starts to pick up the bowls.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "A Lid with Two Handles",
      open: {
        place: STAIR,
        pages: [
          { by: "2c", say: [
            `For three days nobody’s been rude to her. It’s “Yes, Miss” and “No, Miss” and “Shall I leave it there, Miss?” Somebody has nailed a chopping board across the hatch, and the trays go up by the stairs again, and Su Tang’s carrying them. All of them. It’s four times a day, two hundred and twelve each way.\n\nYou find her on stair ninety-one with a tureen between her boots.`,
            `They have put salt in your tea. They’ve put it in hers as well, so you’ve been punished as a pair for three days, and she’s told you quite seriously that it’s the nicest thing anybody ever did for her. Somebody has nailed a chopping board across the hatch. The trays go up by the stairs again, and Su Tang’s carrying them, every one, four times a day.\n\nYou find her on stair ninety-one with a tureen between her boots.`,
            `Elder Quan came down. It took him till noon, with both hands on the rail. He hadn’t set foot in a kitchen for forty years. Eleven maids curtsied, and he said, “Oh, don’t,” and nobody could think what came next, so he went back up, and that took him until supper. Somebody has nailed a chopping board across the hatch. Su Tang’s carrying the trays, every one, four times a day.\n\nYou find her on stair ninety-one with a tureen between her boots.`,
          ] },
          `“I sold people for years,” she says. “Little things. Who’d been where. I always thought it was all right, because it was always true.” She moves over, and you sit down in the dip. “Nobody ever said, would you mind? *I* never said it.”\n\nThe soup steams between you. “And I can’t just brick it up, that’s the thing. Ah Mi’s mum’s sitting up in bed eating congee because of that hole. And him.” She jerks her head at the stairs above. “They’ve eaten up there in dead silence for ten years, those four, did you know that? They’d run out. And then there was us. I took his tea in last night, and he was sitting by the cupboard with his hand on it. ‘They’ve gone very quiet,’ he said. He wasn’t talking to me.”`,
          `She’s got a drawing. It’s on the back of the soup list.\n\n“A lid,” says Su Tang. “Top and bottom. With a bell to it, and a handle each side. If you want to talk, you ring, and if they want to, they open. And if it’s shut it’s shut, and nobody can hear a thing, not if there’s a pig being killed.” She’s run out of breath. “And it’s got to be so good that *I* can’t get through it. I know all of them, Sect Master, I know the cup and the reed and the bit of damp paper. I’m going to make one that I can’t beat.” She wipes her nose on her wrist. “I’ve never tried to keep me OUT before.”`,
        ],
        ask: "She picks up the tureen, and doesn’t go anywhere with it. “They won’t take it from me,” she says. “What do I even say?”",
        answers: [
          { label: "“Say you’re sorry. Then stop talking.”", tone: "righteous", reply: `“Just that? And then just STAND there?” She’s appalled. She has a go at it on the stairs. “I’m sorry, and between you and me...” “No.” “I’m sorry, only you’ve got to see...” “No.” It takes her nine goes.\n\nIn the kitchen she manages it. Nobody says anything. She doesn’t either. It goes on so long that a pot boils over, and Cook reaches past her and turns it down. “Well, don’t stand there,” says Cook. “If you’re making a lid, you’ll want that flour shifted.”` },
          { label: "“Let them try to hear through it.”", tone: "neutral", reply: `She thinks about it, and slowly starts to nod. “They pick,” she says. “They’re the ones who say when it’s done. Not me.”\n\nSo that night there’s a plank on the kitchen table with eleven maids lined up on one side of it, and on the other side Su Tang, saying the worst things she can think of about herself, one after another, in her ordinary voice. “I got that one,” says Ah Mi. “It’s too thin.” She says it to the plank. But it’s the first thing she’s said without a “Miss”.` },
          { label: "“Give them one of yours. A bad one.”", tone: "demon", reply: `You can hear the uproar from the yard. “The New Year GOOSE?” Cook is roaring. “I set TRAPS! Two YEARS I’ve been setting fox traps!”\n\n“It was sitting there!” wails Su Tang. “I only wanted the leg! And then it looked funny with one leg!”\n\nWhen she comes out she’s got a dishcloth on her head, which somebody has thrown. “They’re livid,” she says, and she’s glowing. “Ah Mi called me a greedy pig. She said, ‘Tang, you greedy pig.’ She said Tang.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "wadding, so that nothing gets through" },
        { kind: "resource", key: "void_essence", effort: 1, use: "a pinch of nothing, for the middle" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 2, use: "for four old men who’ve waited" },
      ],
      beside: { skill: "forging", minutes: 25 },
      asides: [
        {
          id: "sutang_u3a",
          line: `I’ve tried it with a cup to the wood. I’ve tried a reed, I’ve tried wet paper, I’ve lain on the floor with my good ear in the gap. Nothing! I’m the best there is, Sect Master, and I can’t hear a THING! *She’s nearly in tears about it. She’s delighted.*`,
          replies: [
            { say: "You’ve put yourself out of work.", back: `Only in one wall. I’ve still got doors. *She rubs her ear, which is scarlet.* They say it’s a poor locksmith that’s never been locked out. ...I don’t think they do say it. I think I just made it up. It’s good, though.` },
            { say: "Try the keyhole.", back: `There ISN’T one! That’s what I’m telling you! I’ve been getting in at keyholes since I was seven years old, and I’ve gone and built a thing with no keyhole. Granny Wu would’ve clipped my ear, and then she’d have ordered two.` },
          ],
        },
        {
          id: "sutang_u3b",
          line: `Elder Quan’s sent down a drawing for the handle. It’s got to be wide enough, he says, for “a person with the rheumatics”. And he’s signed it, Sect Master. He’s signed it “Old Vinegar”.`,
          replies: [
            { say: "Oh, no.", back: `I went and hid in the flour bin. And I was sitting in there, and I thought, he had that brush in his hand, and he thought about it, and he put THAT. It was a joke! I think it might be his first. *She sniffs.* It’s a good one.` },
            { say: "Send him up the cushion.", back: `*Both hands go over her mouth.* THE cushion. With a bow on. Oh, he’d... oh, I’ve got to. If I’m dismissed for it, you’re to say that I’ve been ill.` },
            { say: "What have the others signed?", back: `The Turnip’s drawn a turnip. It’s ever so like him. And the Teapots only sent their regards. *She thinks.* Separately. By the same cupboard. I’m telling you, there’s a story there, and I’m not going to ask. LOOK at me not asking.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "The Lid and Its Bell",
        start: `The bell’s got to be polite, that’s all. Not a gong. It’s got to go “Are you busy?” Can you hit it like that? Hit it like you’re sorry to bother it.`,
        mid: [`That’s “Fire!” I want “Are you busy?”`, `More wool. More. I can still hear my own conscience.`, `Hold it up. Say something rude behind it. ...What did you say? WHAT did you say?`, `Two handles. Same size. I’ve measured with my own hand, twice.`],
        splendid: `*She shuts it, and the whole kitchen goes out like a candle. She opens it, and there’s the kettle.* Oh. Oh, that’s beautiful. That’s the best thing I never heard.`,
        fair: `It’s a tiny bit stiff. You’ve got to mean it. Well, good! You SHOULD have to mean it!`,
        poor: `It’s ugly as a boot, and it clonks. But I’ve had my ear on it for an hour, and all I’ve got is a cold ear. It’s done, Sect Master. It works.`,
      },
      close: {
        pages: [
          `The first night of the lid, nobody rings. The maids go to and fro in front of it, extremely busy. Supper’s cleared. It’s quite dark outside before Ah Mi dries her hands, marches up, opens the kitchen side, and gives the bell one tap.\n\nThere’s a pause, and a scrabbling, as of an old man getting to a cupboard faster than he should.\n\n“Elder Quan?” says Ah Mi. “It’s me. She’s sitting up.”\n\n“Is she eating?”\n\n“Congee.”\n\n“Good,” says the wall. “That’s good.” It seems to be thinking. “We’re having the hotpot. It’s very... The Turnip wants to know if there’s to be a song.” Cook goes purple from the neck up. Then she takes off her apron, and pats her hair, and goes over to the hatch.`,
          `By midnight it’s only you and Su Tang. She’s put out the lamps. She has also, you notice, taken all the shelves out of the cupboard.\n\n“It’s just to check the corners,” she says, and climbs in, and there she is, with her knees round her ears and a candle end in her fist. It’s a perfect fit. It was always going to be. “Go on, then,” says the soup.\n\nYou haul. She goes up out of the light humming under her breath, past the linen room, up behind the Pavilion wall, and then there’s one tug on the rope for stop. The candle’s gone out. Her voice comes down the dark as near as if her mouth were at your ear.\n\n“Can you see me?”\n\n“No.”\n\n“Good,” says Su Tang.`,
          `“There was one of these at the tea house,” says the dark. “For laundry. A basket on a rope. I got in it once for a lark, I was fourteen, and it stuck. About here, I think. All afternoon.” The rope creaks. “You could hear everyone. That’s how I found out that you could. I heard them do the lunches. And I thought, any minute now somebody’s going to say, where’s Tang?”\n\nYou wait.\n\n“And it got dark,” she says. “And somebody said, ‘The tea’s late.’”\n\nShe doesn’t say anything for a bit. “It wasn’t anyone’s fault. They were rushed off their feet. I just thought I’d like to go up in it one more time, with somebody on the other end.”`,
        ],
        ask: "The rope’s warm in your hands. “You’ve gone quiet,” says the dark. “Are you still there?”",
        answers: [
          { label: "“I’ve got you. Both hands.”", tone: "righteous", reply: `Nothing comes down the shaft at all. Then there’s a sniff, a loud one. “Both?” says Su Tang.\n\n“Both.”\n\n“Then who’s got the biscuits?”\n\nShe stays up there for an hour. She tells you the rest of the pear tree, and who Plum was, and one or two things that she says she’ll deny. You don’t let the rope down by an inch. When she’s ready she gives two tugs, and you bring her in, hand over hand, and she steps out on the flagstones, stiff as a chair, and takes hold of both your hands to see the marks.` },
          { label: "Tie off the rope and climb to her", tone: "neutral", reply: `You make it fast with three knots, and go up by the stairs. She can hear you. You can tell, because the humming stops, and then your steps go up beside her on the other side of the plaster, all the way.\n\nAt ninety-one you sit down in the dip, and knock on the wall.\n\nThere’s a silence. Then, about a hand’s breadth from your ear, somebody knocks back. “That’s MY stair,” says Su Tang’s voice, very wobbly. “I know,” you say. You’ve brought the cake. You eat both halves, and describe it to her.` },
          { label: "Shout: “WHERE’S TANG?”", tone: "demon", reply: `It goes up that shaft like a bell. A lid flies open. “Who’s lost?” cries Elder Quan. “TANG?” bellows Cook in the maids’ wing. “Isn’t she in her bed?” Doors are banging on four floors. “Somebody fetch a lamp!” “Has anyone tried the pickle store?” Ah Mi’s running down the stairs calling her name at every landing.\n\nAnd out of the dark, halfway up, comes the sound of Su Tang laughing and crying so hard that the rope jumps in your hands. “I’m HERE!” she yells. “I’m here! I’m in the WALL!”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Climbing Cupboard",
    glyph: "梯",
    look: [
      `A hatch in the wall of the Abode, where the old smoke-shaft runs behind the chimney-breast: a camphor lid, two handles, and a bell that asks if you’re busy. Supper comes up in it. So do notes, and once, by mistake, a hen.`,
      { by: "2c", say: [
        `There’s a row of twelve hooks beside the one in the kitchen now. The twelfth is yours, for when there’s washing-up.`,
        `Your tea has been free of salt since the spring. Now and then there’s one grain on the saucer, to show there’s no ill feeling.`,
        `Elder Quan comes down by the rail on the first of the month, for his dinner. He brings his own spoon, and warms it himself.`,
      ] },
      { by: "3c", say: [
        `The rope’s worn smooth in one place, at the height of your two hands.`,
        `Someone has chalked a small 91 on the plaster, at about the height of an ear.`,
        `If you put your head in and call “Where’s Tang?”, you’ll get between three and nine answers.`,
      ] },
    ],
    lifts: ["cooking"],
    art: "A dumb waiter in a warm old Chinese kitchen wall at night: a camphor-wood cupboard on a rope halfway up its dark brick shaft, the thick padded lid standing open with a round wooden handle and a small brass bell, a steaming covered tureen, two cups and a folded note inside, a bright orange ribbon tied round the rope; eleven aprons on hooks nearby, flour, copper pans, lamplight and steam. Cosy painterly xianxia illustration, no people, 16:9.",
  },
  ends: [
    `Su Tang hung a cupboard in the old smoke-shaft to save the maids’ knees, and found that it carried voices both ways. She built a lid that even she couldn’t hear through. The first time she rode in it, the Sovereign held the rope in both hands for an hour.`,
    `Su Tang hung a cupboard in the old smoke-shaft to save the maids’ knees, and found that it carried voices both ways. She built a lid that even she couldn’t hear through. The first time she rode in it, somebody climbed ninety-one stairs to knock on the wall.`,
    `Su Tang hung a cupboard in the old smoke-shaft to save the maids’ knees, and found that it carried voices both ways. She built a lid that even she couldn’t hear through. The first time she rode in it, the whole tower got out of bed to look for her.`,
  ],
  later: [
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_quan",
        line: `Elder Quan rang down last night, and I thought, here we go, spoon. And he said, “Is Tang there? No, I don’t want anything. I only wondered who was on.” He KNOWS us, Sect Master! By the footsteps!`,
        replies: [
          { say: "What did you tell him?", back: `I said it was me and Ah Mi and the kettle. And he said, “Ah, the kettle,” like it was somebody he’d been at school with. Then he shut his side, ever so gently. I stood there with the bell in my hand like a lemon.` },
          { say: "Do they still call it “the kitchen”?", back: `They’ve got a list up. I saw it when I did the fire. Eleven names, and what we’re each good at. *She has to look at the ceiling.* I’m down as “Tang. Talks. Do not discourage.”` },
        ],
      },
    },
    {
      who: "linyue",
      talk: {
        id: "linyue_ul_lift",
        line: "Su Tang has put a branch of her cupboard through to the infirmary, Senior Brother. It’s for soup. But last night the bell went, and there was nothing in it except a note, and the note said, “Are you still up? Me too.”",
        replies: [
          { say: "What did you send back?", back: "A biscuit. And then she sent half of it back again, and it went on like that until there was only a crumb left, and I didn’t know what to do. So I bandaged it. She’s having it framed." },
          { say: "She used to just walk in.", back: "She still does! But now she rings first, and then she’s through the door before I’ve said yes. *She’s smiling at her own hands.* She told me she’s practising. She said it’s harder than lying." },
        ],
      },
    },
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_ninetyone",
        line: `We’ve put a cushion on stair ninety-one. And a tin, with cake in it. Nobody’s said anything. But you go up there now, and there’s crumbs, and last week I found somebody’s hanky, washed, with “thanks” pinned on.`,
        replies: [
          { say: "Who’s been crying?", back: `I don’t KNOW! And I’m not going to find out! I could. I’d only have to look at the hanky, it’s got initials. I put it straight in the drawer with my eyes shut. Do you know what that cost me? That’s nine cups! In one hanky!` },
          { say: "Save me a slice.", back: `You’ve got one. It’s the wrapped one at the back, it’s got a crown on. It’s not a very good crown. The Turnip thought it was a cow, and he’s been leaving it alone out of respect.` },
        ],
      },
    },
  ],
};
